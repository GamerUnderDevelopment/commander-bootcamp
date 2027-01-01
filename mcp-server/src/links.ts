// Step 7: Scryfall links per category, so the player can review each slot as a visual grid.
import { type DeckFile } from "./deck.js";

export const scryfallUrl = (q: string) => `https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=${encodeURIComponent(q)}`;
const exact = (n: string) => `!"${n.split(" // ")[0].replace(/"/g, "")}"`;

export function categoryLinks(deck: DeckFile, includeLands = false): { category: string; count: number; url: string }[] {
  const groups = new Map<string, string[]>();
  groups.set("Commander", deck.commander);
  for (const c of deck.cards) {
    if (/^lands?$/i.test(c.slot) && !includeLands) continue;
    groups.set(c.slot, [...(groups.get(c.slot) ?? []), c.name]);
  }
  if (deck.maybeboard?.length) groups.set("Maybeboard", deck.maybeboard.map(m => m.name));
  if (deck.winPlan?.pieces?.length) groups.set("Win plan pieces", deck.winPlan.pieces);
  return [...groups].map(([category, names]) => ({ category, count: names.length, url: scryfallUrl([...new Set(names)].map(exact).join(" or ")) }));
}
