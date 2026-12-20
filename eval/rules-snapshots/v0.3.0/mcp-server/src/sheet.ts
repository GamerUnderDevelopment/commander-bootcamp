import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { type DeckFile, qty, turnLabel } from "./deck.js";
import { lookup, get, search } from "./scryfall.js";
import { archidektExport } from "./export.js";
import { categoryLinks, scryfallUrl } from "./links.js";

/** Sheet tags the server defines itself, by label, so a loose pattern in a deck file can't inflate the count.
 *  "Gains life" counts cards that gain life: "you gain" (not as a trigger condition), "gain(s) N life", lifelink and extort. */
const TAG_PRESETS: { label: RegExp; pattern: string }[] = [
  { label: /^gains? life$/i, pattern: String.raw`(?<!whenever )\byou (may )?gain\b(?! control)|\bgains? (\d+|X|that much) life\b|\blifelink\b|\bextort\b` },
];

/** The Star Trek console look is only for commanders printed in the Star Trek sets (Standing Orders 8.4). */
async function sheetTheme(commanders: string[]): Promise<"house" | "trek"> {
  for (const n of commanders) {
    const r = await search(`!"${n.split(" // ")[0]}" (e:trk or e:trc)`, 1).catch(() => ({ total: 0 }));
    if (r.total > 0) return "trek";
  }
  return "house";
}

const TPL_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "templates");

/** Build a self-contained HTML deck sheet. Card text is fetched fresh from Scryfall. */
export async function buildSheet(deck: DeckFile): Promise<{ html: string; notFound: string[] }> {
  const names = [...deck.commander, ...deck.cards.map(c => c.name), ...(deck.maybeboard ?? []).map(m => m.name)];
  const { cards, notFound } = await lookup(names);
  const row = (name: string, slot: string, extra: Record<string, unknown> = {}) => {
    const c = get(cards, name);
    return {
      n: c?.name ?? name, m: c?.manaCost ?? "", v: Math.floor(c?.cmc ?? 0), t: c?.typeLine ?? "Unknown",
      o: c?.oracle ?? "(not found on Scryfall)", u: c?.uri ?? `https://scryfall.com/search?q=${encodeURIComponent(`!"${name}"`)}`,
      c: slot, ...extra,
    };
  };
  const identity = new Set<string>();
  deck.commander.forEach(n => get(cards, n)?.colorIdentity.forEach(x => identity.add(x)));
  const data = [
    ...deck.commander.map(n => row(n, "Commander")),
    ...deck.cards.map(dc => row(dc.name, dc.slot, { q: qty(dc), also: dc.also?.join(", "), note: dc.note })),
    ...(deck.maybeboard ?? []).map(m => row(m.name, "Maybeboard", { opt: m.note })),
  ];
  const theme = await sheetTheme(deck.commander);
  const meta = {
    title: deck.name, description: deck.description, bracket: deck.bracket, topbar: deck.topbar,
    commander: deck.commander, structure: deck.structure, identity: [..."WUBRG"].filter(k => identity.has(k)),
    winPlan: deck.winPlan, turnLabel: turnLabel(deck), checklist: deck.checklist, history: deck.history,
    // Reminder text is stripped for preset tags, so a Food token's "you gain 3 life" doesn't count.
    synergies: deck.synergies?.map(s => { const p = TAG_PRESETS.find(t => t.label.test(s.label.trim())); return p ? { ...s, pattern: p.pattern, strip: true } : s; }),
    palette: deck.palette, theme,
    export: archidektExport(deck),
    links: Object.fromEntries(categoryLinks(deck, true).map(l => [l.category, l.url])),
    synergyPoints: deck.synergyPoints, pool: (deck.pool ?? []).map(x => ({ ...x, url: scryfallUrl(x.query) })), games: deck.games,
    template: deck.template,
    // A package with several saved queries links to their union.
    poolLinks: Object.fromEntries([...new Set((deck.pool ?? []).map(q => q.slot).filter((s): s is string => !!s))]
      .map(s => [s, scryfallUrl((deck.pool ?? []).filter(q => q.slot === s).map(q => `(${q.query})`).join(" or "))])),
    fetched: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
  };
  const [css, body] = await Promise.all([readFile(join(TPL_DIR, "head.css"), "utf8"), readFile(join(TPL_DIR, "body.html"), "utf8")]);
  // Escape "</" so card text can never close the script tag.
  const js = (x: unknown) => JSON.stringify(x).replace(/<\//g, "<\\/");
  const html = `<!DOCTYPE html>
<html lang="en" class="theme-${theme}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${deck.name.replace(/[<&]/g, "")} deck sheet</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Barlow:wght@400;500;600&display=swap" rel="stylesheet">
<style>${css}</style>
</head>
<body>
${body.replace("__DATA__", () => js(data)).replace("__META__", () => js(meta))}
</body>
</html>
`;
  return { html, notFound };
}
