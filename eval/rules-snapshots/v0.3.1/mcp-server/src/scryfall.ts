// Minimal Scryfall client: polite headers, request spacing, 429 back-off, batched lookups, disk cache (cache.ts).
// Scryfall API rules (https://scryfall.com/docs/api/rate-limits, read 2026-12-06): send a User-Agent and an
// Accept header; /cards/search, /cards/named, /cards/random and /cards/collection allow 2 requests per second;
// a 429 limits access for 30 seconds, and continued overload can get the application banned.

import { getCard, putCard, getSearch, putSearch, flush } from "./cache.js";

const API = "https://api.scryfall.com";
export const UA = "commander-bootcamp/0.1 (+https://github.com/GamerUnderDevelopment/commander-bootcamp)";
const MIN_GAP_MS = 550;
const LOCKOUT_MS = 31_000;

export interface Card {
  name: string;
  manaCost: string;
  cmc: number;
  typeLine: string;
  oracle: string;
  colorIdentity: string[];
  gameChanger: boolean;
  commanderLegal: string;
  power?: string;
  toughness?: string;
  loyalty?: string;
  /** Scryfall's keyword list for the whole card, both faces. */
  keywords: string[];
  /** Every face of a multi-faced card with its own stats. Empty for single-faced cards. */
  faces: { name: string; typeLine: string; power?: string; toughness?: string; loyalty?: string; defense?: string }[];
  uri: string;
  layout: string;
  /** Scryfall's oracle_id: the key for oracle tags. */
  oracleId?: string;
}

let last = 0;
const key = (n: string) => n.toLowerCase().trim();

const sleep = (ms: number) => new Promise<void>(r => setTimeout(r, ms));
let queue: Promise<unknown> = Promise.resolve();

/** One request at a time, in order, so tool calls made in parallel still respect the spacing. */
function call(path: string, init?: RequestInit): Promise<any> {
  const run = queue.then(() => request(path, init));
  queue = run.catch(() => undefined);
  return run;
}

async function request(path: string, init?: RequestInit): Promise<any> {
  for (let attempt = 0; attempt < 3; attempt++) {
    const wait = last + MIN_GAP_MS - Date.now();
    if (wait > 0) await sleep(wait);
    last = Date.now();
    const res = await fetch(API + path, {
      ...init,
      headers: { "User-Agent": UA, Accept: "application/json", "Content-Type": "application/json", ...(init?.headers || {}) },
    });
    if (res.status === 429) {
      // Wait out the whole lockout: retrying inside it keeps the client limited.
      const retryAfter = Number(res.headers.get("retry-after"));
      await sleep(retryAfter > 0 ? retryAfter * 1000 + 500 : LOCKOUT_MS);
      last = Date.now();
      continue;
    }
    const body = await res.json();
    if (!res.ok && res.status !== 404) throw new Error(`Scryfall ${res.status}: ${body?.details ?? res.statusText}`);
    return body;
  }
  throw new Error("Scryfall rate limit: too many retries");
}

export function normalize(c: any): Card {
  const faces: any[] = c.card_faces ?? [];
  const oracle = c.oracle_text ?? faces.map(f => `${f.name}: ${f.oracle_text ?? ""}`).join("\n//\n");
  const manaCost = c.mana_cost ?? faces.map(f => f.mana_cost).filter(Boolean).join(" // ");
  return {
    name: c.name,
    manaCost: manaCost ?? "",
    cmc: c.cmc ?? 0,
    typeLine: c.type_line ?? faces.map(f => f.type_line).join(" // "),
    oracle,
    colorIdentity: c.color_identity ?? [],
    gameChanger: !!c.game_changer,
    commanderLegal: c.legalities?.commander ?? "unknown",
    power: c.power ?? faces[0]?.power,
    toughness: c.toughness ?? faces[0]?.toughness,
    loyalty: c.loyalty ?? undefined,
    keywords: c.keywords ?? [],
    faces: faces.map(f => ({ name: f.name, typeLine: f.type_line ?? "", power: f.power, toughness: f.toughness, loyalty: f.loyalty, defense: f.defense })),
    uri: String(c.scryfall_uri ?? "").split("?")[0],
    layout: c.layout,
    oracleId: c.oracle_id ?? faces[0]?.oracle_id,
  };
}

/** Look up many cards by exact name (front-face names work for double-faced cards). Returns found cards and misses. */
export async function lookup(names: string[]): Promise<{ cards: Map<string, Card>; notFound: string[] }> {
  const cards = new Map<string, Card>();
  const todo = [...new Set(names.map(n => n.trim()).filter(Boolean))].filter(n => {
    const hit = getCard(n);
    if (hit) cards.set(key(n), hit);
    return !hit;
  });
  const notFound: string[] = [];
  for (let i = 0; i < todo.length; i += 75) {
    const chunk = todo.slice(i, i + 75);
    const body = await call("/cards/collection", {
      method: "POST",
      body: JSON.stringify({ identifiers: chunk.map(name => ({ name })) }),
    });
    for (const raw of body.data ?? []) {
      const card = normalize(raw);
      putCard(card);
      const front = card.name.split(" // ")[0];
      cards.set(key(card.name), card);
      cards.set(key(front), card);
    }
    for (const nf of body.not_found ?? []) notFound.push(nf.name);
  }
  // Fuzzy fallback for misses (typos, punctuation).
  const stillMissing: string[] = [];
  for (const n of notFound) {
    const body = await call(`/cards/named?fuzzy=${encodeURIComponent(n)}`);
    if (body?.object === "card") {
      const card = normalize(body);
      putCard(card, n);
      cards.set(key(n), card);
    } else stillMissing.push(n);
  }
  flush();
  return { cards, notFound: stillMissing };
}

export function get(cards: Map<string, Card>, name: string): Card | undefined {
  return cards.get(key(name)) ?? cards.get(key(name.split(" // ")[0]));
}

/** Scryfall full-text search. Returns up to `limit` cards in EDHREC order by default. */
export async function search(q: string, limit = 25, order = "edhrec"): Promise<{ total: number; cards: Card[] }> {
  const hit = getSearch(q, order, limit);
  if (hit) return hit;
  const body = await call(`/cards/search?order=${encodeURIComponent(order)}&q=${encodeURIComponent(q)}`);
  if (body?.object === "error") return { total: 0, cards: [] };
  const out: Card[] = (body.data ?? []).map(normalize);
  let next = body.has_more ? body.next_page : null;
  while (next && out.length < limit) {
    const page = await call(String(next).replace(API, ""));
    out.push(...(page.data ?? []).map(normalize));
    next = page.has_more ? page.next_page : null;
  }
  const total = body.total_cards ?? out.length;
  putSearch(q, order, total, out);
  flush();
  return { total, cards: out.slice(0, limit) };
}

/** Power/toughness, loyalty and defense as text. Empty when the card or face has none. */
export function stats(c: { power?: string; toughness?: string; loyalty?: string; defense?: string }): string {
  return [c.power != null ? `${c.power}/${c.toughness}` : "", c.loyalty != null ? `Loyalty ${c.loyalty}` : "", c.defense != null ? `Defense ${c.defense}` : ""].filter(Boolean).join(", ");
}

/** Oracle text without reminder text, so a token's reminder ("{T}, Sacrifice this token: Add...") is not read as the card's own ability. */
export const ownText = (oracle: string) => oracle.replace(/\([^)]*\)/g, "");

export function oneLine(c: Card): string {
  // A multi-faced card lists every face's stats on its own line; a single face shows them after the type.
  const pt = !c.faces.length && stats(c) ? ` ${stats(c)}` : "";
  const faceLine = c.faces.length ? `\n  Faces: ${c.faces.map(f => `${f.name} (${f.typeLine})${stats(f) ? ` ${stats(f)}` : ""}`).join(" // ")}` : "";
  const flags = [c.gameChanger ? "GAME CHANGER" : "", c.commanderLegal !== "legal" ? `commander:${c.commanderLegal}` : ""].filter(Boolean).join(", ");
  return `${c.name} ${c.manaCost} — ${c.typeLine}${pt}${flags ? ` [${flags}]` : ""}${faceLine}\n  ${c.oracle.replace(/\n/g, "\n  ")}`;
}

/** Official rulings for one card (exact name, falling back to fuzzy). */
export async function rulings(name: string): Promise<{ name: string; rulings: { date: string; text: string }[] } | null> {
  let card = await call(`/cards/named?exact=${encodeURIComponent(name)}`);
  if (card?.object === "error") card = await call(`/cards/named?fuzzy=${encodeURIComponent(name)}`);
  if (card?.object === "error" || !card?.rulings_uri) return null;
  const r = await call(String(card.rulings_uri).replace(API, ""));
  return { name: card.name, rulings: (r.data ?? []).map((x: any) => ({ date: x.published_at, text: x.comment })) };
}
