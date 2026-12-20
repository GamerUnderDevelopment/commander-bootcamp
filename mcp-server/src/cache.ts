// Disk cache for Scryfall results: cards for a week, search results for a day.
// Saves time and Scryfall rate limit across restarts and parallel builders; it does not change what tools return.
// Cards are stored once by name; a cached search keeps only the names it matched and is rebuilt from the card cache.
// Several server processes (parallel eval builders) share the files, so each write re-reads and merges first,
// then replaces the file atomically. Set MTG_DECK_CACHE=off to bypass; delete the cache folder to clear it.
import { readFileSync, writeFileSync, renameSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { Card } from "./scryfall.js";

const DIR = process.env.MTG_DECK_CACHE_DIR ?? fileURLToPath(new URL("../cache/", import.meta.url));
const CARDS_FILE = DIR + "/cards.json";
const SEARCH_FILE = DIR + "/searches.json";
export const CARD_TTL_MS = 7 * 24 * 3600_000;
export const SEARCH_TTL_MS = 24 * 3600_000;
export const enabled = () => (process.env.MTG_DECK_CACHE ?? "on").toLowerCase() !== "off";

interface CardEntry { at: number; card: Card }
/** names: every card matched so far, in order; total: Scryfall's total for the query. */
interface SearchEntry { at: number; total: number; names: string[] }
interface CardStore { cards: Record<string, CardEntry>; alias: Record<string, string> }

const key = (n: string) => n.toLowerCase().trim();
let cards: CardStore | null = null;
let searches: Record<string, SearchEntry> | null = null;
const dirty = { cards: false, searches: false };

function readJson<T>(file: string, empty: T): T {
  try { return JSON.parse(readFileSync(file, "utf8")) as T; } catch { return empty; }
}

function loadCards(): CardStore {
  if (!cards) {
    const now = Date.now();
    const raw = readJson<CardStore>(CARDS_FILE, { cards: {}, alias: {} });
    cards = { cards: {}, alias: {} };
    for (const [k, e] of Object.entries(raw.cards ?? {})) if (now - e.at < CARD_TTL_MS) cards.cards[k] = e;
    for (const [a, k] of Object.entries(raw.alias ?? {})) if (cards.cards[k]) cards.alias[a] = k;
  }
  return cards;
}

function loadSearches(): Record<string, SearchEntry> {
  if (!searches) {
    const now = Date.now();
    searches = {};
    for (const [q, e] of Object.entries(readJson<Record<string, SearchEntry>>(SEARCH_FILE, {})))
      if (now - e.at < SEARCH_TTL_MS) searches[q] = e;
  }
  return searches;
}

/** A cached card by any name it was looked up under (full name, front face, or a fuzzy spelling). */
export function getCard(name: string): Card | undefined {
  if (!enabled()) return undefined;
  const s = loadCards(), k = key(name);
  const e = s.cards[s.alias[k] ?? k];
  return e && Date.now() - e.at < CARD_TTL_MS ? e.card : undefined;
}

/** Store a card under its full name, its front face, and any extra names it was asked for by. */
export function putCard(card: Card, ...aliases: string[]): void {
  if (!enabled()) return;
  const s = loadCards(), k = key(card.name);
  s.cards[k] = { at: Date.now(), card };
  for (const a of [card.name.split(" // ")[0], ...aliases]) if (key(a) !== k) s.alias[key(a)] = k;
  dirty.cards = true;
}

const searchKey = (q: string, order: string) => `${order}|${q.trim()}`;

/** A cached search that covers `limit` cards, rebuilt from the card cache; undefined if any card has expired. */
export function getSearch(q: string, order: string, limit: number): { total: number; cards: Card[] } | undefined {
  if (!enabled()) return undefined;
  const e = loadSearches()[searchKey(q, order)];
  if (!e || Date.now() - e.at >= SEARCH_TTL_MS) return undefined;
  if (e.names.length < Math.min(limit, e.total)) return undefined;
  const out: Card[] = [];
  for (const n of e.names.slice(0, limit)) {
    const c = getCard(n);
    if (!c) return undefined;
    out.push(c);
  }
  return { total: e.total, cards: out };
}

export function putSearch(q: string, order: string, total: number, found: Card[]): void {
  if (!enabled()) return;
  for (const c of found) putCard(c);
  const s = loadSearches(), k = searchKey(q, order), prev = s[k];
  // Keep the longer list if an earlier call in the window already paged further.
  if (prev && Date.now() - prev.at < SEARCH_TTL_MS && prev.names.length > found.length) return;
  s[k] = { at: Date.now(), total, names: found.map(c => c.name) };
  dirty.searches = true;
}

/** Save pending changes: merge with what other processes wrote (newest entry wins), then replace the file atomically.
 * Called at the end of each lookup and search, because a killed server process (Windows) runs no exit handlers. */
export function flush(): void {
  try {
    mkdirSync(DIR, { recursive: true });
    if (dirty.cards && cards) {
      const disk = readJson<CardStore>(CARDS_FILE, { cards: {}, alias: {} });
      for (const [k, e] of Object.entries(disk.cards ?? {})) if (!cards.cards[k] || cards.cards[k].at < e.at) cards.cards[k] = e;
      for (const [a, k] of Object.entries(disk.alias ?? {})) cards.alias[a] ??= k;
      atomicWrite(CARDS_FILE, JSON.stringify(cards));
      dirty.cards = false;
    }
    if (dirty.searches && searches) {
      const disk = readJson<Record<string, SearchEntry>>(SEARCH_FILE, {});
      for (const [k, e] of Object.entries(disk)) if (!searches[k] || searches[k].at < e.at) searches[k] = e;
      atomicWrite(SEARCH_FILE, JSON.stringify(searches));
      dirty.searches = false;
    }
  } catch { /* the cache is an optimization; a failed write never fails a tool call */ }
}

function atomicWrite(file: string, text: string) {
  const tmp = `${file}.${process.pid}.tmp`;
  writeFileSync(tmp, text);
  renameSync(tmp, file);
}

process.on("exit", flush);

export function stats(): { cards: number; searches: number; dir: string; enabled: boolean } {
  return { cards: Object.keys(loadCards().cards).length, searches: Object.keys(loadSearches()).length, dir: DIR, enabled: enabled() };
}
