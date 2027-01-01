// Headless smoke test: starts the built server over stdio and checks the real protocol surface.
// Run with `npm run smoke-test` after `npm run build`. It makes a handful of Scryfall requests (deck checks, a lookup, two sheets).

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { promises as fs } from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// Mirrors the allowlist in scripts/sync-content.mjs, and is kept separate on purpose: if the two drift
// apart, this test fails instead of a new file being published quietly.
const ALLOWED = [/^RULES\.md$/, /^field-manual\/index\.md$/, /^field-manual\/(drills|rules|roles|engines|templates|intel)\/[^/]+\.md$/];
const KNOWLEDGE_TOOLS = ["get_build_context", "manual_list", "manual_page", "manual_search"];
const WORKSHOP_TOOLS = ["card_lookup", "card_rulings", "card_tags", "commander_profile", "deck_check", "deck_export", "deck_log_game", "deck_new", "deck_plan", "deck_sheet", "deck_swap", "edhrec_check", "package_tiers", "player_profile", "playtest_summary", "scryfall_links", "scryfall_search"];
const MUTATION_WORDS = ["write", "edit", "update", "delete", "append", "create", "modify", "patch", "remove", "set_", "ingest"];

let failures = 0;
function check(name, ok, detail) {
  console.log(`[${ok ? "PASS" : "FAIL"}] ${name}${detail ? " — " + detail : ""}`);
  if (!ok) failures++;
}
const textOf = r => r.content?.[0]?.text ?? "";

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...await walk(p)); else out.push(p);
  }
  return out;
}

// A throwaway Scryfall cache, so the test runs live and never touches the real one.
const CACHE_DIR = path.join(os.tmpdir(), `mtg-deck-smoke-cache-${process.pid}`);
const client = new Client({ name: "smoke-test", version: "0.0.0" });
await client.connect(new StdioClientTransport({ command: process.execPath, args: [path.join(ROOT, "dist", "index.js")], stderr: "pipe",
  // A fixture profile, so the test neither reads nor depends on the player's real one.
  env: { ...process.env, MTG_DECK_CACHE_DIR: CACHE_DIR, MTG_DECK_PROFILE: path.join(ROOT, "test", "fixtures", "profile.json") } }));

// --- The bundle: nothing outside the allowlist, nothing unlisted on disk.
const manifest = JSON.parse(await fs.readFile(path.join(ROOT, "data", "index.json"), "utf8"));
const offenders = manifest.pages.filter(p => !ALLOWED.some(re => re.test(p.sourcePath)));
check("every bundled page comes from the allowlist", offenders.length === 0, offenders.map(o => o.sourcePath).join(", "));
const onDisk = (await walk(path.join(ROOT, "data", "content"))).map(f => path.relative(path.join(ROOT, "data", "content"), f).split(path.sep).join("/").replace(/\.md$/, "")).sort();
check("data/content holds exactly the pages in the manifest", JSON.stringify(onDisk) === JSON.stringify(manifest.pages.map(p => p.id).sort()), `${onDisk.length} files, ${manifest.pages.length} pages`);
check("maintainer and personal files are not bundled", !manifest.pages.some(p => /SCHEMA|log\.md|eval\/|raw\/|CLAUDE|DESIGN/.test(p.sourcePath)));

// --- The knowledge half cannot write.
for (const f of ["content.ts", "knowledge.ts"]) {
  const src = await fs.readFile(path.join(ROOT, "src", f), "utf8");
  check(`src/${f} imports no file-writing function`, !/\b(writeFile|appendFile|mkdir|rm|unlink|rename|copyFile|createWriteStream)\b/.test(src));
}
const { tools } = await client.listTools();
const names = tools.map(t => t.name).sort();
check("tools/list is exactly the expected set", JSON.stringify(names) === JSON.stringify([...KNOWLEDGE_TOOLS, ...WORKSHOP_TOOLS].sort()), names.join(", "));
const knowledge = tools.filter(t => KNOWLEDGE_TOOLS.includes(t.name));
check("every knowledge tool is annotated readOnlyHint", knowledge.length === KNOWLEDGE_TOOLS.length && knowledge.every(t => t.annotations?.readOnlyHint === true));
const suspicious = knowledge.filter(t => MUTATION_WORDS.some(w => t.name.toLowerCase().includes(w)));
check("no knowledge tool name suggests a write", suspicious.length === 0, suspicious.map(t => t.name).join(", "));
check("no knowledge tool takes a file path", knowledge.every(t => !Object.keys(t.inputSchema?.properties ?? {}).some(k => k !== "profile" && /path|file|out/i.test(k))));

// --- Pages.
const list = textOf(await client.callTool({ name: "manual_list", arguments: {} }));
check("manual_list lists every page", list.split("\n").length === manifest.pages.length, `${list.split("\n").length} lines`);
const rules = textOf(await client.callTool({ name: "manual_page", arguments: { id: "RULES" } }));
check("manual_page(RULES) returns the Standing Orders with the Drills", rules.includes("# Standing Orders") && rules.includes("### Drill 11."));
check("manual_page accepts a repo-style path", textOf(await client.callTool({ name: "manual_page", arguments: { id: "field-manual/rules/wipe-types-and-protection.md" } })).includes("Phasing"));
check("manual_page with an unknown id is a clean error", (await client.callTool({ name: "manual_page", arguments: { id: "nope" } })).isError === true);
const search = textOf(await client.callTool({ name: "manual_search", arguments: { query: "phasing sacrifice" } }));
check("manual_search finds the wipe-types page", search.includes("rules/wipe-types-and-protection"));

// --- get_build_context.
const drills = [...rules.matchAll(/^### Drill (\d+)\. /gm)].map(m => Number(m[1]));
check("the Standing Orders define Drills 1-11 in order", JSON.stringify(drills) === JSON.stringify([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]));
for (const step of drills) {
  const r = await client.callTool({ name: "get_build_context", arguments: { step } });
  const t = textOf(r);
  check(`get_build_context(${step}) returns the drill with no missing order or page`, !r.isError && t.startsWith(`# Build context: Drill ${step}.`) && t.includes("## Standing Orders that apply") && !t.includes("is not in the Field Manual"));
  if (step === 1) check(`get_build_context(1) carries the player profile`, ["## Player profile", "Mana profile: basics", "Export format: plain", "Target win turn 7-8", "No mana rocks"].every(s => t.includes(s)));
  else check(`get_build_context(${step}) points back to the profile instead of repeating it`, t.includes("## Player profile") && t.includes("As served with Drill 1") && !t.includes("Export format: plain"));
}
const full8 = textOf(await client.callTool({ name: "get_build_context", arguments: { step: 8, full: true } }));
check("get_build_context full: true repeats the profile on a later drill", ["Mana profile: basics", "Export format: plain", "No mana rocks"].every(s => full8.includes(s)));
const two = textOf(await client.callTool({ name: "get_build_context", arguments: { step: 2 } }));
const three = textOf(await client.callTool({ name: "get_build_context", arguments: { step: 3 } }));
const pagesOf = t => [...t.matchAll(/<page id="([^"]+)">/g)].map(m => m[1]);
check("a later drill names pages an earlier drill served instead of repeating them",
  !pagesOf(three).some(p => pagesOf(two).includes(p)) || three.includes("served with an earlier drill"));
const eight = textOf(await client.callTool({ name: "get_build_context", arguments: { step: 8 } }));
check("Drill 8 tells the auditor to go through the profile checklist", /profile\s+checklist/.test(eight) && eight.includes("export format"));
const threeFull = textOf(await client.callTool({ name: "get_build_context", arguments: { step: 3, full: true } }));
check("Drill 3 (full) carries the search drill, the event chain and the tag registry in full",
  ["<page id=\"drills/search-drill\">", "<page id=\"drills/event-chain\">", "<page id=\"roles/tag-registry\">", "4.3 **Use the search drill**"].every(s => threeFull.includes(s)));
check("Drill 3 serves the search drill in full", three.includes("<page id=\"drills/search-drill\">"));
check("Drill 3 does not repeat its Orders and Read lines in the body", !/^(Orders|Read):/m.test(three));
check("get_build_context rejects a drill that doesn't exist", (await client.callTool({ name: "get_build_context", arguments: { step: 12 } })).isError === true);

// --- Prompts: the mode is locked to cadet or officer.
const { prompts } = await client.listPrompts();
check("prompts are registered", ["start_session", "build_deck", "tune_deck", "review_playtest"].every(n => prompts.some(p => p.name === n)), prompts.map(p => p.name).join(", "));
const promptText = async args => (await client.getPrompt(args)).messages[0]?.content?.text ?? "";
const dflt = await promptText({ name: "start_session" });
check("start_session defaults to cadet and embeds the Standing Orders and the index", dflt.startsWith("MODE: cadet") && dflt.includes("# Standing Orders") && dflt.includes("# Field Manual index"));
check("start_session honors officer", (await promptText({ name: "start_session", arguments: { mode: "officer" } })).startsWith("MODE: officer"));
let rejected = false;
try { await client.getPrompt({ name: "start_session", arguments: { mode: "admiral" } }); } catch { rejected = true; }
check("start_session rejects any other mode", rejected);
check("build_deck embeds the Standing Orders", (await promptText({ name: "build_deck", arguments: { commander: "Locutus of Borg" } })).includes("### Drill 1."));
const { resources } = await client.listResources();
check("the Standing Orders are a resource", resources.some(r => r.uri === "bootcamp://standing-orders"));

// --- deck_check: the drill checks fire on a deck built without them.
const dc = textOf(await client.callTool({ name: "deck_check", arguments: { path: path.join(ROOT, "examples", "picard.deck.json") } }));
{
  const fs = await import("node:fs"), os = await import("node:os");
  const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "swap-")), "t.deck.json");
  fs.copyFileSync(path.join(ROOT, "examples", "picard.deck.json"), tmp);
  const before = JSON.parse(fs.readFileSync(tmp, "utf8")).cards, first = before.find(c => !/^lands?$/i.test(c.slot));
  const mv = textOf(await client.callTool({ name: "deck_swap", arguments: { path: tmp, add: [{ name: first.name, slot: "Moved here" }], title: "t", why: "t" } }));
  const after = JSON.parse(fs.readFileSync(tmp, "utf8")).cards;
  check("deck_swap moves a card already in the deck instead of adding a second copy", after.length === before.length && after.filter(c => c.name === first.name).length === 1 && after.find(c => c.name === first.name).slot === "Moved here" && /Moved:/.test(mv), mv);
  await client.callTool({ name: "deck_swap", arguments: { path: tmp, add: [{ name: "Fable of the Mirror-Breaker", slot: "Plan" }], title: "t", why: "t" } });
  const out = textOf(await client.callTool({ name: "deck_swap", arguments: { path: tmp, remove: ["Fable of the Mirror-Breaker"], title: "t", why: "t" } }));
  check("deck_swap removes a double-faced card by its front-face name", /Out: Fable of the Mirror-Breaker/.test(out) && !/Not in deck/.test(out), out);
}
check("deck_check flags a deck with no engine and no considered-and-cut list",
  ["No engine named", "No considered-and-cut list", "Wipe answers read from card text", "Limited answers, not counted"].every(s => dc.includes(s)), dc.split("\n").filter(l => /engine|Wipe|considered|quer/i.test(l)).join(" / "));
const errorsOf = t => (t.startsWith("ERRORS") ? t.split("\n\nWARNINGS")[0] : "");
check("a deck with no claims audit fails: the miss is under ERRORS, above WARNINGS", errorsOf(dc).includes("No claims audit recorded"), errorsOf(dc));
check("deck_check prints the profile checklist: rocks, win turn, tutors, mana profile, export format",
  ["PROFILE CHECKLIST", "mana rocks in the deck (", "the deck targets turn", "tutor ", "Mana profile: basics", "Export format: plain"].every(s => dc.includes(s)), dc.split("PROFILE CHECKLIST")[1]?.split("\n").slice(1).join(" / "));
check("an untested win turn is labeled", /the deck targets turn \d+ \(untested\)/.test(dc));
check("Captain Jean-Luc Picard is listed as a thematic tutor", /tutor Captain Jean-Luc Picard \(finds a Spacecraft card; a narrow type\): "Thematic tutor/.test(dc));
check("a requirement the check can't read is printed, not dropped", dc.includes("Not recognized; check by hand: Keep the pet cards from the last list"));

// --- Rocks, tutors, the audit and the sheet, on a small deck written for the test.
const tmp = await fs.mkdtemp(path.join((await import("node:os")).tmpdir(), "mtg-smoke-"));
const sorin = {
  name: "Smoke", commander: ["Sorin of House Markov"], bracket: 2, structure: { Lands: 1, Plan: 6 },
  winPlan: { primary: "Drain", turn: 8, pieces: ["Sanguine Bond", "Pristine Talisman"] },
  pool: [{ label: "Extort", query: "id<=wb keyword:extort", slot: "Plan" }],
  synergies: [{ label: "Gains life", pattern: "gain" }],
  cards: [
    { name: "Pristine Talisman", slot: "Plan", note: "Each tap is a life-gain event" }, { name: "Nuka-Cola Vending Machine", slot: "Plan" },
    { name: "Knight of the White Orchid", slot: "Plan" }, { name: "Archaeomancer's Map", slot: "Plan" }, { name: "Sanguine Bond", slot: "Plan" },
    { name: "Fumigate", slot: "Plan" }, { name: "Plains", slot: "Lands" },
  ],
  claimsAudit: { date: "2026-12-06", by: "Building agent, self-check", struck: ["Fumigate gains life before it destroys"], profile: [] },
};
const deckFile = path.join(tmp, "smoke.deck.json");
const run = async deck => { await fs.writeFile(deckFile, JSON.stringify(deck)); return textOf(await client.callTool({ name: "deck_check", arguments: { path: deckFile } })); };
const self = await run(sorin);
check("the only rock is Pristine Talisman, with its note; a Treasure maker is not a rock", self.includes('mana rocks in the deck (1)') && self.includes('rock Pristine Talisman: "Each tap is a life-gain event"') && !self.includes("rock Nuka-Cola"), self.split("PROFILE CHECKLIST")[1]);
{
  const ck = await import(new URL("../dist/check.js", import.meta.url).href);
  const sc = await import(new URL("../dist/scryfall.js", import.meta.url).href);
  const { cards: tc } = await sc.lookup(["Sterling Grove", "Enlightened Tutor", "Demonic Tutor", "Sythis, Harvest's Hand", "Ghostly Prison", "Rancor", "Llanowar Elves", "Swords to Plowshares"]);
  const g = n => sc.get(tc, n);
  const ench = [g("Ghostly Prison"), g("Rancor"), g("Sterling Grove"), g("Llanowar Elves")];
  const spells = [g("Llanowar Elves"), g("Swords to Plowshares"), g("Demonic Tutor"), g("Sterling Grove")];
  check("Sterling Grove reads as thematic in a deck that is mostly enchantments", ck.tutorFinds(g("Sterling Grove"), ench).every(t => !t.broad));
  check("Sterling Grove reads as generic where enchantments are under half the deck", ck.tutorFinds(g("Sterling Grove"), spells).some(t => t.broad));
  check("Enlightened Tutor (two card types) and Demonic Tutor (any card) read as generic in an enchantment deck",
    ck.tutorFinds(g("Enlightened Tutor"), ench).some(t => t.broad) && ck.tutorFinds(g("Demonic Tutor"), ench).some(t => t.broad));
}
check("land searches are not tutors", self.includes("no tutors in the deck") && !/Tutors \(\d/.test(self));
const stone = await run({ ...sorin, cards: [...sorin.cards, { name: "Mind Stone", slot: "Plan", note: "Draws a card later" }, { name: "Treasure Map // Treasure Cove", slot: "Plan", note: "Scries" }] });
check("a rock that sacrifices itself for a one-time draw is flagged; other rocks are not",
  /rock Mind Stone: "Draws a card later" \(its only draw is one-time/.test(stone) && !/rock Pristine Talisman: "[^"]*" \(/.test(stone) && !/rock Treasure Map[^"]*"Scries" \(/.test(stone), stone.split("PROFILE CHECKLIST")[1]);
check("a self-check audit is an error", errorsOf(self).includes("A self-check does not satisfy Drill 8"));
check("a struck claim with no re-pick decision is an error", errorsOf(self).includes("no re-pick decision (1)"));
check("commander keywords missing from the saved queries are flagged", /Commander keywords in no saved query: lifelink/.test(self) && !/no saved query:[^\n]*extort/.test(self));
check("the deck's own wipe needs a win path that survives it", self.includes("The deck runs wipes that kill its own creatures (Fumigate)"));
check("with no structure set by the player, a departure from the default template is printed, with a warning when the history gives no reason", /Structure differs from the default template \(Lands 38[^\n]*Plan 26 -> 6[^\n]*The deck history gives no reason/.test(self));
const reasoned = await run({ ...sorin, history: [{ date: "2026-12-06", title: "Template changed", why: "A seven-card test deck" }] });
const warningsOf = t => t.split("\n\nWARNINGS")[1]?.split(/\n\n[A-Z ]+\n/)[0] ?? "";
check("a recorded reason turns the structure warning into a note", reasoned.includes("Reason on record: A seven-card test deck") && !reasoned.includes("The deck history gives no reason") && !warningsOf(reasoned).includes("Structure differs"), warningsOf(reasoned));
const curve = { Lands: 37, "Mana advantage": 8, "Card advantage": 10, Interaction: 15, Plan: 29 };
const movedDeck = { ...sorin, structure: curve, history: [{ date: "2026-12-07", title: "Template changed", why: "Sorin costs 2 and the curve averages 3.0" }] };
const moved = await run(movedDeck);
check("a 2-drop commander can move to 37 lands and 8 mana with a reason and no structure warning", moved.includes("Lands 38 -> 37; Mana advantage 10 -> 8") && moved.includes("Reason on record: Sorin costs 2") && !warningsOf(moved).includes("Structure differs"), warningsOf(moved));
// --- Rules 12-14: value sources, the template, who chooses, and whether the deck does the thing.
check("a deck with no value sources or signature ability is told to name them", warningsOf(self).includes("No value sources listed") && warningsOf(self).includes("No signature ability named"));
const oneSource = await run({ ...movedDeck, valueSources: [{ source: "Lifelink and extort", needs: "life gain" }] });
check("one value source with the default template gets no 8x8 warning", oneSource.includes("Value sources: 1 separate") && !oneSource.includes("consider the 8x8"));
const folded = await run({ ...movedDeck, valueSources: [{ source: "Life gained this turn", needs: "life gain" }, { source: "Extort", needs: "any spell", shared: 80 }] });
check("a second value source that shares half or more of its cards with the main engine is not separate", /Value sources: 1 separate[^\n]*Extort, 80% shared/.test(folded) && !folded.includes("consider the 8x8") && !folded.includes("no overlap test"), folded);
const untested = await run({ ...movedDeck, valueSources: [{ source: "Life gained this turn", needs: "life gain" }, { source: "Extort", needs: "any spell" }] });
check("a second value source with no overlap test is flagged", warningsOf(untested).includes("Value sources with no overlap test: Extort"));
const river = {
  name: "Smoke River", commander: ["River Song"], bracket: 2, structure: { Lands: 2, Plan: 8 },
  winPlan: { primary: "Spoilers damage", turn: 8, pieces: ["Field of Ruin", "Magmatic Hellkite"] },
  valueSources: [{ source: "Meet in Reverse", needs: "bottom-of-library setup" }, { source: "Spoilers", needs: "opponents who scry, surveil or search" }],
  signature: { ability: "Spoilers", firedBy: "an opponent scries, surveils or searches", enablers: ["Field of Ruin", "Magmatic Hellkite", "Cleansing Wildfire"],
    routes: [{ label: "Given away", parts: [{ label: "permanents that make their controller scry, surveil or search", cards: ["Think Tank"] }, { label: "ways to give a permanent away", cards: ["Donate", "Harmless Offering"] }] }] },
  cards: [
    { name: "Island", slot: "Lands", qty: 89 }, { name: "Field of Ruin", slot: "Lands" }, { name: "Scalding Tarn", slot: "Lands", note: "Shuffles: crack it before setting up the bottom" },
    { name: "Magmatic Hellkite", slot: "Plan" }, { name: "Cleansing Wildfire", slot: "Plan" }, { name: "Think Tank", slot: "Plan" }, { name: "Donate", slot: "Plan" },
    { name: "Harmless Offering", slot: "Plan" }, { name: "Lightning Greaves", slot: "Plan" }, { name: "Ophidian Eye", slot: "Plan" }, { name: "Burnished Hart", slot: "Plan" },
  ],
};
const rv = await run(river), rvW = warningsOf(rv);
check("two value sources with one plan pool: consider the 8x8", rvW.includes("Two value sources with one plan pool: consider the 8x8 (Drill 5)"), rvW);
check("the signature check prints the chance of holding an enabler by the commander's turn and warns under the target",
  /Chance of holding what fires it by turn 3 \(10 cards seen\): \d+%\. 2 cards work alone \(\d+%\); Given away: 1 [^+]*\+ 2 [^,]*, both halves \d+%\. Under the 80% target/.test(rvW), rvW);
check("an enabler the deck can't pay for by the signature turn is listed and not counted",
  /Signature enablers not counted for turn 3[^\n]*Magmatic Hellkite \(costs 4\)[^\n]*3 listed, 2 counted/.test(rv), rv);
check("a card the opponent may decline is flagged among the signature enablers", /Optional for the opponent among the signature enablers: Cleansing Wildfire\./.test(rv), rv);
check("shuffles are flagged against a commander that draws from the bottom, unless the card note covers it",
  /Shuffles your library[^\n]*: Field of Ruin, Burnished Hart\./.test(rvW) && /kept with a note: Scalding Tarn/.test(rv) && !/Shuffles your library[^\n]*Donate/.test(rv), rv);
check("shroud is flagged when the deck targets its own creatures", /Gives shroud while the deck targets its own creatures \(Ophidian Eye\): Lightning Greaves/.test(rvW), rvW);
check("a commander that reads no part of the library gets no shuffle flag", !self.includes("Shuffles your library"));
const packs = { Lands: 2, "Permanents that make their controller scry, surveil or search": 1, "Ways to give a permanent away": 2, "Single-card forcers": 2, Protection: 3 };
const slotOf = { "Think Tank": 1, Donate: 2, "Harmless Offering": 2, "Magmatic Hellkite": 3, "Cleansing Wildfire": 3 };
const rvBare = await run({ ...river, template: "8x8", structure: packs, cards: river.cards.map(c => c.slot === "Lands" ? c : { ...c, slot: Object.keys(packs)[slotOf[c.name] ?? 4] }) });
check("an 8x8 package with no reason for its size is flagged, with each package's chance by turn 7", warningsOf(rvBare).includes("Packages with no reason for their size") && /Chance of at least one card from each package by turn 7 \(14 cards seen\)/.test(rvBare), rvBare);
const rv8 = await run({ ...river, template: "8x8", structure: packs, packageWhy: Object.fromEntries(Object.keys(packs).slice(1).map(k => [k, "Test reason"])), signature: { ...river.signature, repeatable: "Field of Ruin with a way to replay it" },
  history: [{ date: "2026-12-08", title: "Template changed", why: "Two value sources; four mandatory forcers cannot fill half a plan pool" }],
  cards: river.cards.map(c => c.slot === "Lands" ? c : { ...c, slot: Object.keys(packs)[slotOf[c.name] ?? 4] }) });
check("an 8x8 build is not measured against the default template, and a repeatable source lifts the floor warning",
  /Template: 8x8, 4 packages[^\n]*Reason on record: Two value sources/.test(rv8) && !rv8.includes("Structure differs") && !rv8.includes("consider the 8x8") && /Under the 80% target; repeatable enabler on record/.test(rv8) && !warningsOf(rv8).includes("Under the 80% target") && !rv8.includes("Packages with no reason"), rv8);
await client.callTool({ name: "player_profile", arguments: { profile: "smoke-compound", features: { compoundQueries: true } } });
const rvPool = await run({ ...river, profile: "smoke-compound", template: "8x8", structure: packs, packageWhy: Object.fromEntries(Object.keys(packs).slice(1).map(k => [k, "Test reason"])),
  cards: river.cards.map(c => c.slot === "Lands" ? c : { ...c, slot: Object.keys(packs)[slotOf[c.name] ?? 4] }),
  pool: [{ label: "Give away", query: "o:\"gain control\" o:\"target opponent\"", slot: "Ways to give a permanent away" }, { label: "Donate", query: "!Donate", slot: "Ways to give a permanent away" },
    { label: "Forcers", query: "id<=ur f:commander o:\"search their library\" or o:\"each opponent scries\"", slot: "Single-card forcers" }, { label: "Think", query: "!\"Think Tank\"", slot: "Permanents that make their controller scry, surveil or search" }] });
check("an 8x8 package with two queries is told to combine them, and a card its package query misses is named",
  /more than one saved query: Ways to give a permanent away/.test(warningsOf(rvPool)) && /package's query doesn't return[^\n]*Single-card forcers: Magmatic Hellkite/.test(warningsOf(rvPool)) && !/doesn't return[^\n]*Think Tank/.test(rvPool) && /Package queries with no otag: [^\n]*Single-card forcers/.test(warningsOf(rvPool)) && /an "or" outside parentheses: Forcers/.test(warningsOf(rvPool)), warningsOf(rvPool));
await fs.rm(path.join(ROOT, "test", "fixtures", "profiles", "smoke-compound.json"), { force: true });
const rvPoolOff = await run({ ...river, template: "8x8", structure: packs, cards: river.cards.map(c => c.slot === "Lands" ? c : { ...c, slot: Object.keys(packs)[slotOf[c.name] ?? 4] }),
  pool: [{ label: "Give away", query: "o:\"gain control\"", slot: "Ways to give a permanent away" }, { label: "Donate", query: "!Donate", slot: "Ways to give a permanent away" }] });
check("with compoundQueries off (the default), two queries in one package draw no warning", !/more than one saved query/.test(rvPoolOff), warningsOf(rvPoolOff));
const tetzin = await run({ name: "Smoke Tetzin", commander: ["Tetzin, Gnome Champion // The Golden-Gear Colossus"], bracket: 2, structure: { Lands: 1, Plan: 3 },
  cards: [{ name: "Island", slot: "Lands" }, { name: "Sunbird Standard // Sunbird Effigy", slot: "Plan" }, { name: "Clay-Fired Bricks // Cosmium Kiln", slot: "Plan", note: "Never flip with the Colossus: craft it" }, { name: "Puca's Mischief", slot: "Plan" }],
  signature: { ability: "Enter trigger", firedBy: "a double-faced artifact enters", enablers: ["Sunbird Standard", "Puca's Mischief"] } });
check("a back face that needs to enter is flagged when the deck transforms permanents in place, unless the note covers it",
  /back faces read 'enters' or 'used to craft'[^\n]*: Sunbird Standard \/\/ Sunbird Effigy\./.test(warningsOf(tetzin)) && /kept with a note: Clay-Fired Bricks/.test(tetzin), tetzin);
check("an exchange listed as a signature enabler is flagged, and a short name of a two-faced card is accepted",
  /Exchanges counted as signature enablers: Puca's Mischief/.test(warningsOf(tetzin)) && !tetzin.includes("listed but not in the deck"), tetzin);
check("a two-faced artifact with a mana back face is not a rock by its back face alone", !/rock Clay-Fired Bricks/.test(tetzin));
const logged = textOf(await client.callTool({ name: "deck_log_game", arguments: { path: deckFile, result: "Goldfish: kill turn 9", signatureTurns: [] } }));
check("deck_log_game records a game where the signature ability never fired as off-plan", logged.includes("off-plan: the signature ability never fired"), logged);

const prof = textOf(await client.callTool({ name: "player_profile", arguments: {} }));
check("player_profile prints an unset structure as not set", prof.includes("Structure: not set (template default applies)"), prof);
check("get_build_context shows the structure as not set", threeFull.includes("Structure: not set (template default applies)"));
const fresh = await run({ ...sorin, winPlan: { ...sorin.winPlan, afterWipe: "Sanguine Bond is an enchantment" },
  pool: [...sorin.pool, { label: "Lifelink", query: "id<=wb keyword:lifelink", slot: "Plan" }, { label: "Food", query: "id<=wb o:food", slot: "Plan" }],
  claimsAudit: { ...sorin.claimsAudit, by: "Fresh agent that had not seen the build", repicked: [{ claim: "Fumigate gains life before it destroys", card: "Fumigate", decision: "kept", reason: "Still the cheapest wipe that gains life" }] } });
check("a fresh-agent audit with re-pick decisions passes", !/claims audit|re-pick decision \(/i.test(errorsOf(fresh)) && fresh.includes("1 re-pick decision(s)") && fresh.includes("After the deck's own wipes (Fumigate)") && fresh.includes("Commander keywords searched"), errorsOf(fresh));
const look = textOf(await client.callTool({ name: "card_lookup", arguments: { names: ["Sorin of House Markov", "Pristine Talisman"] } }));
const tagsOut = textOf(await client.callTool({ name: "card_tags", arguments: { names: ["Prosperous Thief"] } }));
check("card_tags lists a flagbearer's oracle tags with parents and counts", /- repeatable-treasures[^\n]*: \d+ cards/.test(tagsOut) && /combat-ramp \(child of ramp\)/.test(tagsOut), tagsOut.slice(0, 400));
const tiersDeck0 = () => path.join(tmp, "brief.deck.json");
await client.callTool({ name: "deck_new", arguments: { path: path.join(tmp, "brief.deck.json"), name: "Brief", commander: ["Sorin of House Markov"] } });
// --- Context savers: short reports after a change, no reminder text in searches.
{
  const swapOut = textOf(await client.callTool({ name: "deck_swap", arguments: { path: tiersDeck0(), add: [{ name: "Swamp", slot: "Lands" }], title: "smoke", why: "brief report check" } }));
  check("deck_swap returns the brief report by default", swapOut.includes("run deck_check for the full report") && !/^INFO$/m.test(swapOut) && !swapOut.includes("PROFILE CHECKLIST"), swapOut.slice(0, 300));
  const srch = textOf(await client.callTool({ name: "scryfall_search", arguments: { query: '!"Ninja of the Deep Hours"', limit: 1 } }));
  const full = textOf(await client.callTool({ name: "card_lookup", arguments: { names: ["Ninja of the Deep Hours"] } }));
  check("scryfall_search drops reminder text; card_lookup keeps it", srch.includes("Ninjutsu {1}{U}") && !srch.includes("Return an unblocked attacker") && full.includes("Return an unblocked attacker"), srch);
}
const tiersOff = textOf(await client.callTool({ name: "package_tiers", arguments: { query: "t:enchantment", points: [{ label: "Legendary", query: "t:legendary" }] } }));
check("package_tiers is off unless the profile switches synergyTiers on", tiersOff.includes("synergyTiers feature is off"), tiersOff);
await client.callTool({ name: "player_profile", arguments: { profile: "smoke-tiers", features: { synergyTiers: true } } });
const tiersDeck = path.join(tmp, "tiers.deck.json");
await client.callTool({ name: "deck_new", arguments: { path: tiersDeck, name: "Tiers", commander: ["Sorin of House Markov"], profile: "smoke-tiers" } });
const tiersOut = textOf(await client.callTool({ name: "package_tiers", arguments: { path: tiersDeck, query: 'id<=UB f:commander -is:gamechanger -t:land otag:card-advantage', points: [{ label: "Enchantment", query: "t:enchantment" }, { label: "Legendary", query: "t:legendary" }], show: 5 } }));
await fs.rm(path.join(ROOT, "test", "fixtures", "profiles", "smoke-tiers.json"), { force: true });
check("package_tiers groups a package query by synergy score, top tier first, then package-only cards", /3 points \(2 of 2 synergy points\): \d+/.test(tiersOut) && /\[Enchantment, Legendary\]|\[Legendary, Enchantment\]/.test(tiersOut) && tiersOut.indexOf("3 points") < tiersOut.indexOf("2 points") && /1 point \(package only\)/.test(tiersOut), tiersOut.slice(0, 500));
check("card_lookup shows loyalty and power/toughness for both faces", look.includes("Sorin, Ravenous Neonate (Legendary Planeswalker — Sorin) Loyalty 3") && look.includes("Sorin of House Markov (Legendary Creature — Human Noble) 1/4"), look.split("\n").slice(0, 3).join(" / "));
const sheetOf = async (p, out) => { await client.callTool({ name: "deck_sheet", arguments: { path: p, out } }); return fs.readFile(out, "utf8"); };
const house = await sheetOf(deckFile, path.join(tmp, "house.html"));
check("the default sheet is the house layout", house.includes('class="theme-house"') && house.includes('"turnLabel":"turn 8 (untested)"'));
check("the Gains life tag uses the server's pattern, not a bare 'gain'", house.includes('"label":"Gains life"') && house.includes("lifelink") && !house.includes('"pattern":"gain"'));
const trek = await sheetOf(path.join(ROOT, "examples", "picard.deck.json"), path.join(tmp, "trek.html"));
check("a Star Trek commander gets the Star Trek look", trek.includes('class="theme-trek"'));

// --- Named profiles: the shipped rules-only default, and a saved one.
const def = textOf(await client.callTool({ name: "player_profile", arguments: { profile: "default" } }));
check("player_profile reads the shipped default profile", def.includes("Profile: default") && def.includes("Default (rules only)") && def.includes("Aggravated Assault") && !/rock|tutor/i.test(def.split("Notes:")[0]), def);
const defCtx = textOf(await client.callTool({ name: "get_build_context", arguments: { step: 1, profile: "default" } }));
check("get_build_context carries the named profile, not the personal one", defCtx.includes("Profile: default") && !defCtx.includes("Target win turn 7-8"));
const defDeck = path.join(tmp, "default.deck.json");
await client.callTool({ name: "deck_new", arguments: { path: defDeck, name: "Default", commander: ["Sorin of House Markov"], profile: "default" } });
check("deck_new records the profile in the deck file", JSON.parse(await fs.readFile(defDeck, "utf8")).profile === "default");
{
  const bw = JSON.parse(await fs.readFile(defDeck, "utf8")).builtWith;
  const pkg = JSON.parse(await fs.readFile(new URL("../package.json", import.meta.url), "utf8"));
  check("deck_new stamps the rules version and content hash", bw?.version === pkg.version && /^[0-9a-f]{12}$/.test(bw?.content ?? ""));
  check("deck_new stamps the rules features, all off by default in 0.4.0", bw?.features && Object.values(bw.features).every(v => v === false) && "jobTest" in bw.features);
}
{
  // Feature gates: the job test is off by default (0.4.0), so its Drill 6 paragraph is not served.
  const d6 = textOf(await client.callTool({ name: "get_build_context", arguments: { step: 6 } }));
  check("feature gates hide text for features that are off, and drop the markers", d6.includes("Does the deck do the thing?") && !d6.includes("The job test comes first") && !d6.includes("<!-- feature:"), d6.slice(0, 300));
  const bad = textOf(await client.callTool({ name: "player_profile", arguments: { profile: "smoke-features", features: { noSuchFeature: true } } }));
  check("player_profile rejects unknown features", bad.includes("Unknown features"), bad);
  const ok = textOf(await client.callTool({ name: "player_profile", arguments: { profile: "smoke-features", landsMin: 38, features: { jobTest: true } } }));
  check("player_profile saves a land minimum and feature switches", ok.includes("Land minimum: 38") && ok.includes("jobTest on"), ok);
  const ctx = textOf(await client.callTool({ name: "get_build_context", arguments: { step: 6, profile: "smoke-features" } }));
  check("get_build_context serves gated text for the profile's features", ctx.includes("The job test comes first") && !ctx.includes("<!-- feature:"), ctx.slice(0, 300));
  check("jobTestMove's paragraph stays off when only jobTest is on", !ctx.includes("Move before you cut"));
  await fs.rm(path.join(ROOT, "test", "fixtures", "profiles", "smoke-features.json"), { force: true });
}
const defCheck = textOf(await client.callTool({ name: "deck_check", arguments: { path: defDeck } }));
check("deck_check reads the deck's own profile", defCheck.includes('Built under the "default" profile') && defCheck.includes("Aggravated Assault") && !defCheck.includes("Target win turn 7-8"), defCheck.split("PROFILE CHECKLIST")[1]);
const solDir = path.join(ROOT, "test", "fixtures", "profiles");
await client.callTool({ name: "player_profile", arguments: { profile: "smoke-sol", requirements: ["No mana rocks without a reason. Sol Ring is exempt in most cases"] } });
const sol = await run({ ...sorin, profile: "smoke-sol", cards: [...sorin.cards, { name: "Sol Ring", slot: "Plan" }] });
check("a rock the requirement exempts by name needs no note", sol.includes("rock Sol Ring: exempt by the requirement") && !sol.includes("rock Sol Ring: MISSED"), sol.split("PROFILE CHECKLIST")[1]);
await fs.rm(solDir, { recursive: true, force: true });
await client.close();

// --- Signature enablers count only when the deck can pay for them by the signature turn (one land a turn).
{
  const { enablerUnusable } = await import(new URL("../dist/check.js", import.meta.url).href);
  const { lookup, get } = await import(new URL("../dist/scryfall.js", import.meta.url).href);
  const { cards: sigCards } = await lookup(["Swiftfoot Boots", "Aqueous Form", "Arena of Glory", "Relentless Assault"]);
  const u = n => enablerUnusable(get(sigCards, n), 3, 3);
  check("an equipment that needs cast plus equip beside a 3-mana commander on turn 3 is not counted", /equip 1/.test(u("Swiftfoot Boots") ?? ""), u("Swiftfoot Boots"));
  check("a land enabler is not cost-checked, and a 1-mana Aura beside a 2-mana commander on turn 3 counts", u("Arena of Glory") === null && enablerUnusable(get(sigCards, "Aqueous Form"), 2, 3) === null);
  check("a 4-mana extra-combat spell is not counted for turn 3", /costs 4/.test(u("Relentless Assault") ?? ""), u("Relentless Assault"));
}

// --- Repeatable loops (Talrand audit 2026-12-26) and discard-triggered signatures (Anje audits 2026-12-26).
{
  const ck = await import(new URL("../dist/check.js", import.meta.url).href);
  const { lookup, get } = await import(new URL("../dist/scryfall.js", import.meta.url).href);
  const { cards: lc } = await lookup(["Archaeomancer", "Snap", "Frantic Search", "High Tide", "Caged Sun", "Baral, Chief of Compliance", "Gauntlet of Power", "Anje Falkenrath", "Fiery Temper", "Fireblast", "Sapphire Medallion", "Mnemonic Wall", "Primal Amulet", "Narset's Reversal", "Peregrine Drake", "Ghostly Flicker", "Pyromancer's Goggles"]);
  const g = n => get(lc, n);
  const loops = cs => ck.manaLoops(cs.map(g));
  check("Archaeomancer + Snap + High Tide + Caged Sun is a loop", loops(["Archaeomancer", "Snap", "High Tide", "Caged Sun"]).some(w => /returns Snap/.test(w) && /High Tide and Caged Sun/.test(w)), loops(["Archaeomancer", "Snap", "High Tide", "Caged Sun"]));
  check("Frantic Search never loops with Archaeomancer: nothing puts Archaeomancer back in hand", !loops(["Archaeomancer", "Frantic Search", "High Tide", "Caged Sun", "Baral, Chief of Compliance"]).length);
  check("Snap + Archaeomancer with Caged Sun alone loops only with a reducer that also discounts Archaeomancer", !loops(["Archaeomancer", "Snap", "Caged Sun", "Baral, Chief of Compliance"]).length && loops(["Archaeomancer", "Snap", "Caged Sun", "Sapphire Medallion"]).length === 1);
  check("Archaeomancer + Snap with one booster and no reducer loses mana: no warning", !loops(["Archaeomancer", "Snap", "Gauntlet of Power"]).length);
  check("Primal Wellspring copying Snap with High Tide loops through Mnemonic Wall", loops(["Mnemonic Wall", "Snap", "High Tide", "Primal Amulet // Primal Wellspring"]).some(w => /copying it/.test(w)), loops(["Mnemonic Wall", "Snap", "High Tide", "Primal Amulet // Primal Wellspring"]));
  check("Narset's Reversal on High Tide counts as a second booster", loops(["Archaeomancer", "Snap", "High Tide", "Narset's Reversal"]).some(w => /second High Tide from Narset's Reversal/.test(w)), loops(["Archaeomancer", "Snap", "High Tide", "Narset's Reversal"]));
  check("Peregrine Drake + Ghostly Flicker + Mnemonic Wall is a flicker loop", loops(["Peregrine Drake", "Ghostly Flicker", "Mnemonic Wall"]).some(w => /blinks Peregrine Drake/.test(w)));
  check("Pyromancer's Goggles copies only red spells: no loop with Snap", !loops(["Archaeomancer", "Snap", "Pyromancer's Goggles"]).length);
  const deck = { commander: ["Anje Falkenrath"], cards: [{ name: "Anje Falkenrath", slot: "Commander" }, { name: "Fiery Temper", slot: "Madness" }, { name: "Mountain", slot: "Lands", qty: 40 }], structure: { Madness: 1, Lands: 40 },
    signature: { ability: "Anje untaps", firedBy: "discarding a madness card", enablers: ["Fiery Temper"], byTurn: 1 } };
  const r = await ck.checkDeck(deck);
  const all = [...r.errors, ...r.warnings, ...r.info].join("\n");
  check("a discard-triggered commander's enablers are not cost-checked", /fire from the hand/.test(all) && !/not counted for turn/.test(all), all.split("\n").filter(l => /ignature/.test(l)));
}

// --- The disk cache: the first server saved what it fetched; a second server process reads it back.
const cacheCards = JSON.parse(await fs.readFile(path.join(CACHE_DIR, "cards.json"), "utf8").catch(() => "{}"));
const cachedSol = cacheCards.cards?.["sol ring"];
check("lookups are saved to the disk cache with their full text", Object.keys(cacheCards.cards ?? {}).length > 10 && /Add \{C\}\{C\}/.test(cachedSol?.card?.oracle ?? ""), `${Object.keys(cacheCards.cards ?? {}).length} cards`);
const searchCache = JSON.parse(await fs.readFile(path.join(CACHE_DIR, "searches.json"), "utf8").catch(() => "{}"));
check("searches are saved as card names only", Object.keys(searchCache).length > 0 && Object.values(searchCache).every(e => Array.isArray(e.names) && typeof e.names[0] !== "object"), `${Object.keys(searchCache).length} searches`);
cacheCards.cards["smoke cache card"] = { at: Date.now(), card: { ...cachedSol.card, name: "Smoke Cache Card", oracle: "Planted in the cache by the smoke test." } };
await fs.writeFile(path.join(CACHE_DIR, "cards.json"), JSON.stringify(cacheCards));

// --- A profile whose structure the player set: any departure warns, reason or not.
const client2 = new Client({ name: "smoke-test-structure", version: "0.0.0" });
await client2.connect(new StdioClientTransport({ command: process.execPath, args: [path.join(ROOT, "dist", "index.js")], stderr: "pipe",
  env: { ...process.env, MTG_DECK_CACHE_DIR: CACHE_DIR, MTG_DECK_PROFILE: path.join(ROOT, "test", "fixtures", "profile-structure.json") } }));
await fs.writeFile(deckFile, JSON.stringify(movedDeck));
const setCheck = textOf(await client2.callTool({ name: "deck_check", arguments: { path: deckFile } }));
check("a structure the player set still warns on a departure, even with a reason", /Structure differs from the structure the player saved[^\n]*Lands 38 -> 37[^\n]*Reason on record/.test(warningsOf(setCheck)), warningsOf(setCheck));
const setProf = textOf(await client2.callTool({ name: "player_profile", arguments: {} }));
check("player_profile prints a structure the player set", setProf.includes("Structure (set by the player): Lands 38"), setProf);
const planted = textOf(await client2.callTool({ name: "card_lookup", arguments: { names: ["Smoke Cache Card"] } }));
check("a new server process answers lookups from the disk cache", planted.includes("Planted in the cache by the smoke test."), planted.slice(0, 200));
await client2.close();
await fs.rm(tmp, { recursive: true, force: true });
await fs.rm(CACHE_DIR, { recursive: true, force: true });
console.log(`\n${failures === 0 ? "All checks passed." : `${failures} check(s) FAILED.`}`);
process.exit(failures === 0 ? 0 : 1);
