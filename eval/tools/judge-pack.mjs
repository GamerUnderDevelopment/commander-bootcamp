// Build a blind judging pack for eval/METHODOLOGY.md section 5 (per-measurable judges).
// Usage (from the repo root, after `npm run build` in mcp-server/):
//   node eval/tools/judge-pack.mjs <out-dir> A=path/to/deck.deck.json B=... C=... D=...
// Writes into <out-dir>:
//   list-A.txt ...   the decklist under its letter (commander first)
//   cards.md         the text of every card in the lists, once, sorted by name
//   facts.md         slot-independent scripted facts per letter (deck-metrics.mjs)
// Judges read only these files: no card lookups, so less context and no
// misremembered card text. Facts that read the builder's own slots or claims
// (advantage-slot counts, the signature figure) are left out, since they could
// tell a judge which rules built the deck.
import { pathToFileURL, fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { mkdir, writeFile } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const dist = p => import(pathToFileURL(resolve(root, "mcp-server/dist", p)).href);
const { lookup, get, ownText } = await dist("scryfall.js");
const { loadDeck, qty } = await dist("deck.js");
const { manaLoops } = await dist("check.js");

const [out, ...pairs] = process.argv.slice(2);
if (!out || !pairs.length) { console.error("usage: judge-pack.mjs <out-dir> A=deck.json B=deck.json ..."); process.exit(1); }
await mkdir(out, { recursive: true });

const KEEP = /^- (Lands |Whole deck|Removal by type|Wipe answers|Self-shroud|Profile breaks)/;
const names = new Set();
const facts = [];
for (const pair of pairs) {
  const [letter, path] = pair.split("=");
  const deck = await loadDeck(resolve(path));
  const cmd = deck.commander;
  const rows = deck.cards.filter(c => !cmd.includes(c.name));
  rows.forEach(r => names.add(r.name)); cmd.forEach(n => names.add(n));
  const list = [...cmd.map(n => `Commander: 1 ${n}`), "", ...rows.map(r => `${qty(r)} ${r.name}`).sort((a, b) => a.replace(/^\d+ /, "").localeCompare(b.replace(/^\d+ /, "")))];
  await writeFile(resolve(out, `list-${letter}.txt`), list.join("\n") + "\n");
  const { stdout } = await promisify(execFile)(process.execPath, [resolve(root, "eval/tools/deck-metrics.mjs"), resolve(path)], { maxBuffer: 1 << 24 });
  const kept = stdout.split("\n").filter(l => KEEP.test(l))
    .map(l => l.replace(/\s*\|\s*signature [^|]*/, "").replace(/\s*\|\s*deck_check.*$/, ""));
  const { cards: dc } = await lookup(deck.cards.map(c => c.name));
  const loops = manaLoops(deck.cards.map(c => get(dc, c.name)).filter(Boolean));
  kept.push(`- Free loops found by deck_check: ${loops.length ? loops.map(l => l.replace(/\. With /, " with ").replace(/, so it repeats.*$/, "")).join("; ") : "none (it reads Snap-style bounce-and-untap loops only)"}`);
  facts.push(`## ${letter}\n${kept.join("\n")}`);
}
const { cards } = await lookup([...names]);
const entries = [...names].sort().map(n => {
  const c = get(cards, n);
  if (!c) return `### ${n}\n(card text not found)`;
  return `### ${c.name} ${c.manaCost}\n${c.typeLine}\n${ownText(c.oracle).trim()}`;
});
await writeFile(resolve(out, "cards.md"), `# Card text (${entries.length} cards, reminder text removed)\n\n${entries.join("\n\n")}\n`);
await writeFile(resolve(out, "facts.md"), `# Scripted facts\n\nCounted by text heuristics (eval/tools/deck-metrics.mjs); each line names what it counted, so check a surprising one against cards.md.\n\n${facts.join("\n\n")}\n`);
console.log(`${pairs.length} lists, ${entries.length} cards -> ${out}`);
