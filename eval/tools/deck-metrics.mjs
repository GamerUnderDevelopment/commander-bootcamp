// Scripted deck metrics for eval/METHODOLOGY.md section 4.
// Usage (from the repo root, after `npm run build` in mcp-server/):
//   node eval/tools/deck-metrics.mjs [--group name=path,path ...] deck.deck.json ...
// Reads card text through the server's lookup (disk cache first). Prints one
// table per deck set, and nonland overlap within each --group.
// The readers are text heuristics: each metric lists the cards it counted so
// a person can check it. Change a reader only between tests, never during one.
import { pathToFileURL, fileURLToPath } from "node:url";
import { dirname, resolve, basename } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const dist = p => import(pathToFileURL(resolve(root, "mcp-server/dist", p)).href);
const { lookup, get, ownText } = await dist("scryfall.js");
const { loadDeck, qty, BASICS } = await dist("deck.js");
const { checkDeck, isRock, tutorFinds, wipeAnswers } = await dist("check.js");

const LAND_MIN = 38;
const front = c => c.typeLine.split(" // ")[0];
const text = c => ownText(c.oracle).replace(/\s+/g, " ");
// One ability per oracle line; reminder text dropped.
const abilities = c => ownText(c.oracle).split("\n").map(l => l.replace(/\s+/g, " ").trim()).filter(Boolean)
  .reduce((out, l) => (/^\u2022/.test(l) && out.length ? (out[out.length - 1] += " " + l, out) : (out.push(l), out)), []);
// An ability that can happen more than once: a trigger, an activated or loyalty ability, or a lasting "you may play" window.
const REPEAT = /\b(whenever|at the beginning of|each (upkeep|turn|end step))\b|^[^"]*?(\{[^}]+\}|\bsacrifice\b|\bpay\b|\btap\b|\bdiscard\b|^[+\u2212-]\d+|^0)[^.":]*:/i;
const DRAWS = /\bdraws? (a|one|two|three|four|five|x|that many|cards equal|\w+ cards)\b|\binvestigate\b|\bexile the top\b[^]*\byou may (play|cast)\b|\binto your hand\b|\bconjure\b|\bbecome the monarch\b|\btake the initiative\b/i;
const MANY = /\bdraws? (two|three|four|five|x|that many|cards equal|\w+ cards)\b|draw a card for each|for each [^.]*draw|\bexile the top (two|three|four|five|x|\w+ cards)\b|look at the top (two|three|four|five|six|seven|x)\b[^]*into your hand[^.]*(and|then)|reveal the top (two|three|four|five|six|seven|x)\b[^]*into your hand|investigate (twice|two|three|x|for each)|\bbecome the monarch\b|\btake the initiative\b/i;

// Card advantage: does the card net cards (an engine or two-plus cards), or only replace itself?
const NUM = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, x: 2 };
// Cards an ability draws minus cards it discards or puts back: a looter or Brainstorm nets nothing.
function netOf(a, extraCost) {
  const d = a.match(/\bdraws? (a|an|one|two|three|four|five|x)\b/i);
  if (!d) return null;
  let n = NUM[d[1].toLowerCase()] - extraCost;
  a = a.replace(/\bwhenever (you|a player|an opponent) discards? [^,]*,/gi, "");
  for (const m of a.matchAll(/\b(?:then )?discards? (a|an|one|two|three|four|five|x)\b|\bput (a|an|one|two|three|four|five|x) cards? from your hand (?:on|onto|on the bottom|on top)/gi)) n -= NUM[(m[1] ?? m[2]).toLowerCase()];
  return n;
}
function cardAdvantage(c) {
  const all = abilities(c);
  const extraCost = all.some(a => /\badditional cost[^.]*\bdiscard (a|one) card/i.test(a)) ? 1 : 0;
  const ab = all.filter(a => DRAWS.test(a));
  if (!ab.length) return "none";
  // An ability that nets no cards is filtering, however often it repeats.
  const nets = a => { const n = netOf(a, extraCost); return n === null ? (REPEAT.test(a) || MANY.test(a)) : (n >= 2 || (n >= 1 && REPEAT.test(a))); };
  if (ab.some(nets)) return "nets";
  if (/\b(Saga|Class)\b/.test(front(c))) return "nets";
  return "one-for-one";
}

// Mana advantage: a lasting mana source, land ramp, or a repeating reducer nets mana; a ritual or one Treasure is one-for-one.
const ADDS = /\badds?\b[^.]*(\{|mana)/i;
function manaAdvantage(c) {
  const permanent = !/\b(Instant|Sorcery)\b/.test(front(c)), ab = abilities(c), t = ab.join(" ");
  if (/search your library for [^.]*\b(land|plains|island|swamp|mountain|forest|basic)/i.test(t) && /onto the battlefield/i.test(t)) return "nets";
  if (/\bput (a|an|up to \w+) [^.]*land card[^.]* onto the battlefield/i.test(t)) return "nets";
  if (permanent && ab.some(a => ADDS.test(a) && (REPEAT.test(a) || /\{T\}|enchanted land|tapped for mana/i.test(a)))) return "nets";
  if (permanent && /\bcosts? (\{\d\} )?less to cast\b|\bcost \{\d\} less\b/i.test(t)) return "nets";
  if (/\bcreate[^.]*\bTreasure\b/i.test(t)) return ab.some(a => /Treasure/.test(a) && REPEAT.test(a)) ? "nets" : "one-for-one";
  if (ADDS.test(t)) return "one-for-one";
  if (permanent && /\buntap target land\b|\bplay an additional land\b|\bextra land\b/i.test(t)) return "nets";
  return "none";
}

// Interaction: which permanent types (and the stack) the card can remove from opponents.
const TYPES = ["creature", "artifact", "enchantment", "planeswalker", "land"];
function interactionTypes(c) {
  const t = text(c), hit = new Set();
  for (const m of t.matchAll(/\b(destroy|exile|return|put|tuck)\b ((?:target|each|all|up to \w+ target|another target)[^.]*?)(?:\.|$)/gi)) {
    const phrase = m[2];
    if (/\byou control\b/i.test(phrase) && !/\b(an opponent|opponents?) controls?\b/i.test(phrase)) continue;
    if (m[1].toLowerCase() === "return" && !/owner's hand|owners' hands/i.test(m[0])) continue;
    if (m[1].toLowerCase() === "put" && !/library|bottom|top/i.test(m[0])) continue;
    if (/\b(nonland )?permanents?\b/i.test(phrase)) ["creature", "artifact", "enchantment", "planeswalker"].forEach(x => hit.add(x));
    for (const x of TYPES) if (new RegExp(`\\b${x}s?\\b`, "i").test(phrase) && !new RegExp(`\\bnon-?${x}`, "i").test(phrase)) hit.add(x);
    if (/\bcard\b/i.test(phrase) && !/\bpermanent\b/i.test(phrase)) ["creature", "artifact", "enchantment", "planeswalker", "land"].forEach(x => hit.delete(x));
  }
  if (/\bdeals? [^.]*damage to (any target|target creature|target planeswalker|each creature|target creature or planeswalker)/i.test(t)) { hit.add("creature"); if (/any target|planeswalker/i.test(t)) hit.add("planeswalker"); }
  if (/\bfights?\b|\bdeals damage equal to its power to (target|another target)/i.test(t)) hit.add("creature");
  if (/\bcounter target\b/i.test(t)) hit.add("stack");
  if (/\btarget creature gets -\d+\/-\d+|creatures? your opponents control gets? -/i.test(t)) hit.add("creature");
  if (/\benchant (creature|permanent|artifact)\b/i.test(t) && /\bcan't (attack|block)|activated abilities can't be activated|loses all abilities/i.test(t)) hit.add(/artifact/i.test(t) ? "artifact" : "creature");
  hit.delete("land");
  return [...hit];
}

// Self-shroud: a card that gives the deck's own permanents shroud, beside cards that target the deck's own things.
const shroudGiver = c => /\b(other )?(permanents|enchantments|creatures|enchanted creatures|enchantment creatures)( and [^.]*?)? you control (have|gain) shroud\b|\byou control have shroud|other permanents you control have shroud/i.test(text(c));
const ownTargeter = c => /\bAura\b/.test(front(c)) && /\benchant (creature|permanent|enchantment)\b/i.test(text(c))
  || /\btarget (creature|permanent|enchantment|artifact|nonland permanent)s? you (control|own)\b|\btarget (creature|permanent)s? or \w+ you control/i.test(text(c));

async function metrics(path) {
  const deck = await loadDeck(path);
  const names = deck.cards.map(c => c.name);
  const { cards } = await lookup([...new Set(names)]);
  const card = n => get(cards, n);
  const commander = new Set(deck.commander);
  const rows = deck.cards.filter(c => !commander.has(c.name));
  const nonland = rows.filter(r => { const c = card(r.name); return c && !/\bLand\b/.test(front(c)); });
  const lands = rows.filter(r => { const c = card(r.name); return c && /\bLand\b/.test(front(c)); }).reduce((s, r) => s + qty(r), 0);
  const mv = nonland.map(r => card(r.name).cmc);
  const curve = [0, 1, 2, 3, 4, 5, 6].map(n => mv.filter(x => (n === 6 ? x >= 6 : x === n)).length);

  // 8x8 builds name the two advantage slots their own way ("Mana", "Hand refill"): read them as the core slots.
  const ALIAS = { "card advantage": /^(card advantage|hand refill|card draw|draw)$/i, "mana advantage": /^(mana advantage|mana|ramp)$/i };
  const slot = s => rows.filter(r => (ALIAS[s.toLowerCase()] ?? new RegExp(`^${s}$`, "i")).test((r.slot ?? "").trim())).map(r => card(r.name)).filter(Boolean);
  const caOne = slot("Card advantage").filter(c => cardAdvantage(c) !== "nets").map(c => c.name);
  const maOne = slot("Mana advantage").filter(c => manaAdvantage(c) !== "nets").map(c => c.name);

  const deckCa = nonland.filter(r => cardAdvantage(card(r.name)) === "nets").length;
  const deckMa = nonland.filter(r => manaAdvantage(card(r.name)) === "nets").length;
  const cover = Object.fromEntries(["creature", "artifact", "enchantment", "planeswalker", "stack"].map(k => [k, []]));
  for (const r of nonland) for (const k of interactionTypes(card(r.name))) cover[k].push(r.name);

  const givers = nonland.map(r => card(r.name)).filter(shroudGiver).map(c => c.name);
  const targeters = givers.length ? nonland.map(r => card(r.name)).filter(c => ownTargeter(c) && !givers.includes(c.name)).map(c => c.name) : [];

  const all = [...commander].map(card).concat(rows.map(r => card(r.name))).filter(Boolean);
  const breaks = [];
  if (lands < LAND_MIN) breaks.push(`${lands} lands`);
  for (const c of all) {
    if (c.gameChanger) breaks.push(`Game Changer ${c.name}`);
    if (isRock(c) && c.name !== "Sol Ring") breaks.push(`rock ${c.name}`);
    if (tutorFinds(c, all).some(f => f.broad)) breaks.push(`broad tutor ${c.name}`);
  }
  const wipeTypes = new Set(nonland.flatMap(r => wipeAnswers(card(r.name)).types));

  const chk = await checkDeck(deck);
  const sigLine = chk.info.concat(chk.warnings).find(l => /^Signature ability/.test(l)) ?? "";
  const sig = sigLine.match(/by turn (\d+)[^:]*: (?:at least )?(\d+)%/);

  return {
    deck: basename(dirname(path)), path, nonland: new Set(nonland.map(r => r.name)),
    lands, avgMv: mv.length ? (mv.reduce((a, b) => a + b, 0) / mv.length).toFixed(2) : "-", curve: curve.join("/"),
    caSlot: slot("Card advantage").length, caOne, deckCa, deckMa, maSlot: slot("Mana advantage").length, maOne,
    cover, wipeTypes: [...wipeTypes].join(", ") || "none", givers, targeters, breaks,
    signature: sig ? `${sig[2]}% by t${sig[1]}` : "n/a",
    errors: chk.errors.length, warnings: chk.warnings.length,
  };
}

// --- CLI
const args = process.argv.slice(2), groups = [], paths = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--group") { const [n, ps] = args[++i].split("="); groups.push({ name: n, paths: ps.split(",").map(p => resolve(p)) }); }
  else paths.push(resolve(args[i]));
}
const allPaths = [...new Set([...paths, ...groups.flatMap(g => g.paths)])];
const res = new Map();
for (const p of allPaths) res.set(p, await metrics(p));

const list = a => (a.length ? `${a.length} (${a.join(", ")})` : "0");
for (const m of res.values()) {
  console.log(`\n## ${m.deck}`);
  console.log(`- Lands ${m.lands} | avg MV ${m.avgMv} | curve 0/1/2/3/4/5/6+ ${m.curve} | signature ${m.signature} | deck_check ${m.errors} errors, ${m.warnings} warnings`);
  console.log(`- Card advantage not netting cards: ${list(m.caOne)} of ${m.caSlot}`);
  console.log(`- Mana advantage not netting mana: ${list(m.maOne)} of ${m.maSlot}`);
  console.log(`- Whole deck (any slot): ${m.deckCa} cards net cards, ${m.deckMa} net mana`);
  console.log(`- Removal by type: ${Object.entries(m.cover).map(([k, v]) => `${k} ${v.length}`).join(" | ")}`);
  console.log(`- Wipe answers: ${m.wipeTypes}`);
  console.log(`- Self-shroud: ${m.givers.length ? `${m.givers.join(", ")} vs ${list(m.targeters)} own-targeting cards` : "none"}`);
  console.log(`- Profile breaks: ${m.breaks.length ? m.breaks.join("; ") : "none"}`);
}
for (const g of groups) {
  const ms = g.paths.map(p => res.get(p));
  const pairs = [];
  for (let i = 0; i < ms.length; i++) for (let j = i + 1; j < ms.length; j++)
    pairs.push(`${ms[i].deck} & ${ms[j].deck}: ${[...ms[i].nonland].filter(n => ms[j].nonland.has(n)).length}`);
  console.log(`\n## Overlap, ${g.name} (nonland cards shared)\n- ${pairs.join("\n- ")}`);
}
