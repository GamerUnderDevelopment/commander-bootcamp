// Drill 3, scored tiers: a package query plus the deck's synergy points.
// A card scores 1 for being in the package query and 1 more for each synergy point's filter it matches.
// Running the base once and base+point once per point gives the same scores as cutting points one
// at a time, then in pairs, down to the bare query: n+1 searches instead of 2^n.
import { search, type Card } from "./scryfall.js";

export interface Point { label: string; query: string }
export interface Scored { card: Card; hits: string[] }

const key = (n: string) => n.toLowerCase();

export async function packageTiers(base: string, points: Point[], perPoint = 700, baseShown = 60) {
  const b = await search(base, baseShown);
  const found = new Map<string, Scored>();
  const counts: Record<string, number> = {};
  for (const p of points) {
    const r = await search(`(${base}) (${p.query})`, perPoint);
    counts[p.label] = r.total;
    for (const c of r.cards) {
      const s = found.get(key(c.name)) ?? { card: c, hits: [] };
      s.hits.push(p.label);
      found.set(key(c.name), s);
    }
  }
  const tiers = new Map<number, Scored[]>();
  for (const s of found.values()) {
    const score = s.hits.length + 1;
    (tiers.get(score) ?? tiers.set(score, []).get(score)!).push(s);
  }
  const baseOnly = b.cards.filter(c => !found.has(key(c.name)));
  return { total: b.total, counts, tiers, baseOnly };
}

/** Synergy points each named card matches: one search per point over the deck's own names, 15 names a search (longer queries come back truncated, as unclosed parentheses). */
export async function cardScores(names: string[], points: Point[]): Promise<Map<string, string[]>> {
  const out = new Map<string, string[]>(names.map(n => [key(n), []]));
  const list = names.map(n => `!"${n.replace(/"/g, "")}"`);
  for (const p of points) {
    for (let i = 0; i < list.length; i += 15) {
      const r = await search(`(${p.query}) (${list.slice(i, i + 15).join(" or ")})`, 175, "name");
      for (const c of r.cards) for (const n of new Set([c.name, c.name.split(" // ")[0]])) { const h = out.get(key(n)); if (h && !h.includes(p.label)) h.push(p.label); }
    }
  }
  return out;
}
