// EDHREC safety net (feature edhrecSafetyNet): commander-specific synergy flags strong cards a build left
// out, for the builder to review. It never adds cards and never suggests lands (player rulings, 2026-12-19:
// EDHREC's average decks fail; use it as a yardstick, not a source).
// EDHREC has no official API. This reads the JSON its own site loads, which is undocumented and can change:
// one fetch per commander, cached for a week, sending only the commander's name.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { PROFILE_PATH } from "./profile.js";

export interface EdhrecCard { name: string; inclusion: number; synergy: number; decks: number }

const CACHE_DIR = join(dirname(PROFILE_PATH), "edhrec");
const WEEK = 7 * 24 * 3600 * 1000;

export function commanderSlug(name: string): string {
  return name.split(" // ")[0].normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** Every non-land card on the commander's EDHREC page, with inclusion (share of its decks) and synergy. */
export async function edhrecCards(commander: string): Promise<{ cards: EdhrecCard[]; decks: number; cached: boolean }> {
  const slug = commanderSlug(commander);
  const file = join(CACHE_DIR, `${slug}.json`);
  let raw: any, cached = false;
  try {
    const c = JSON.parse(await readFile(file, "utf8"));
    if (Date.now() - c.fetched < WEEK) { raw = c.data; cached = true; }
  } catch { /* no cache */ }
  if (!raw) {
    const res = await fetch(`https://json.edhrec.com/pages/commanders/${slug}.json`, { headers: { "User-Agent": "deck-tool/1.0", Accept: "application/json" } });
    if (!res.ok) throw new Error(`EDHREC returned ${res.status} for "${slug}". The page may not exist, or the unofficial endpoint changed; build without the safety net.`);
    raw = await res.json();
    await mkdir(CACHE_DIR, { recursive: true });
    await writeFile(file, JSON.stringify({ fetched: Date.now(), data: raw }), "utf8");
  }
  const lists: any[] = raw?.container?.json_dict?.cardlists ?? [];
  const out = new Map<string, EdhrecCard>();
  let decks = 0;
  for (const l of lists) {
    if (/lands/i.test(l.header ?? "")) continue;
    for (const v of l.cardviews ?? []) {
      const pot = v.potential_decks || 0;
      decks = Math.max(decks, pot);
      if (!out.has(v.name)) out.set(v.name, { name: v.name, inclusion: pot ? v.num_decks / pot : 0, synergy: v.synergy ?? 0, decks: v.num_decks ?? 0 });
    }
  }
  return { cards: [...out.values()], decks, cached };
}
