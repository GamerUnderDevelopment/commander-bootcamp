import { type DeckFile, qty } from "./deck.js";

/** Archidekt import text: "1x Name [Category,Secondary]". Commander gets {top}; maybeboard is kept out of deck count and price. */
export function archidektExport(deck: DeckFile): string {
  const slots = Object.keys(deck.structure);
  const lines: string[] = deck.commander.map(n => `1x ${n} [Commander{top}]`);
  const order = [...slots.filter(s => s !== "Lands"), "Lands", ...new Set(deck.cards.map(c => c.slot).filter(s => !slots.includes(s)))];
  for (const slot of order) {
    for (const c of deck.cards.filter(x => x.slot === slot)) {
      const extra = (c.also ?? []).filter(a => slots.includes(a) && a !== slot);
      lines.push(`${qty(c)}x ${c.name} [${[slot, ...extra].join(",")}]`);
    }
  }
  for (const m of deck.maybeboard ?? []) lines.push(`1x ${m.name} [Maybeboard{noDeck}{noPrice}]`);
  return lines.join("\n");
}

/** Plain "1 Name" list most sites and TTS importers accept. */
export function plainExport(deck: DeckFile): string {
  return [...deck.commander.map(n => `1 ${n}`), ...deck.cards.map(c => `${qty(c)} ${c.name}`)].join("\n");
}
