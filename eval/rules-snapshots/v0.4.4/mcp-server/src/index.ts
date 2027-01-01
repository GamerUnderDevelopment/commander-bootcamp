#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { lookup, search, oneLine, rulings, ownText } from "./scryfall.js";
import { loadDeck, saveDeck, DEFAULT_STRUCTURE, type DeckFile } from "./deck.js";
import { checkDeck, formatCheck, briefCheck } from "./check.js";
import { archidektExport, plainExport } from "./export.js";
import { summarizePlaytest } from "./playtest.js";
import { buildStamp } from "./content.js";
import { buildSheet } from "./sheet.js";
import { registerKnowledge, sessionBrief, MODES } from "./knowledge.js";
import { loadProfile, saveProfile, describeProfile, playerStructure, profilePath, PROFILE_PATH, resolveFeatures, FEATURES } from "./profile.js";
import { categoryLinks } from "./links.js";
import { commanderProfile } from "./commander.js";
import { get } from "./scryfall.js";
import { cardTags } from "./tags.js";
import { packageTiers } from "./tiers.js";
import { edhrecCards } from "./edhrec.js";

const server = new McpServer({ name: "mtg-deck-mcp", version: "0.4.4" });
const text = (t: string) => ({ content: [{ type: "text" as const, text: t }] });
const fail = (e: unknown) => ({ content: [{ type: "text" as const, text: `Error: ${e instanceof Error ? e.message : String(e)}` }], isError: true });
const deckPath = z.string().describe("Path to a .deck.json file");

server.registerTool("scryfall_search", {
  title: "Scryfall search",
  description: "Search Scryfall with full query syntax (o:, t:, id<=, mv>=, f:commander, -is:gamechanger). Returns name, cost, type and oracle text, reminder text removed (card_lookup shows the full text). Use it to find synergy cards; look past the first results for fringe picks.",
  inputSchema: { query: z.string(), limit: z.number().int().min(1).max(175).default(25), order: z.enum(["edhrec", "name", "cmc", "released", "usd"]).default("edhrec") },
}, async ({ query, limit, order }) => {
  try {
    const r = await search(query, limit, order);
    return text(r.cards.length ? `${r.total} matches, showing ${r.cards.length}:\n\n${r.cards.map(c => oneLine({ ...c, oracle: ownText(c.oracle).replace(/ {2,}/g, " ").replace(/ +\n/g, "\n").trim() })).join("\n\n")}` : "No cards match.");
  } catch (e) { return fail(e); }
});

server.registerTool("card_lookup", {
  title: "Card lookup",
  description: "Exact oracle text, cost, type, power/toughness, loyalty, color identity and Game Changer status for up to 75+ cards. A double-faced card lists the stats of every face. Always verify a card here before recommending it.",
  inputSchema: { names: z.array(z.string()).min(1) },
}, async ({ names }) => {
  try {
    const { cards, notFound } = await lookup(names);
    const seen = new Set<string>(), out: string[] = [];
    for (const c of cards.values()) if (!seen.has(c.name)) { seen.add(c.name); out.push(`${oneLine(c)}\n  Identity: ${c.colorIdentity.join("") || "C"} · ${c.uri}`); }
    return text(out.join("\n\n") + (notFound.length ? `\n\nNot found: ${notFound.join(", ")}` : ""));
  } catch (e) { return fail(e); }
});

server.registerTool("card_rulings", {
  title: "Card rulings",
  description: "Official rulings for a card, for checking how it interacts (replacement effects, stacking doublers, trigger timing).",
  inputSchema: { name: z.string() },
}, async ({ name }) => {
  try {
    const r = await rulings(name);
    if (!r) return text(`No card found for "${name}".`);
    return text(r.rulings.length ? `${r.name}\n${r.rulings.map(x => `- ${x.date}: ${x.text}`).join("\n")}` : `${r.name} has no rulings.`);
  } catch (e) { return fail(e); }
});

server.registerTool("card_tags", {
  title: "Card oracle tags",
  description: "Drill 3, search drill step 2: every oracle tag (otag) on a flagbearer card, narrowest first, with parent tags and each tag's card count. From Scryfall's oracle-tags bulk file. Use a tag in an otag: query, then narrow it by the deck's shape.",
  inputSchema: { names: z.array(z.string()).min(1).max(10) },
}, async ({ names }) => {
  try {
    const { cards, notFound } = await lookup(names);
    const out: string[] = [];
    for (const n of names) {
      const c = get(cards, n);
      if (!c) continue;
      if (!c.oracleId) { out.push(`${c.name}: no oracle id`); continue; }
      const tags = await cardTags(c.oracleId);
      out.push(`${c.name} (${tags.length} tags, narrowest first):\n${tags.map(t => `- ${t.slug}${t.parents.length ? ` (child of ${t.parents.join(", ")})` : ""}: ${t.count} cards${t.weight ? `, ${t.weight}` : ""}${t.description ? `. ${t.description}` : ""}`).join("\n") || "- none"}`);
    }
    if (notFound.length) out.push(`Not found: ${notFound.join(", ")}`);
    return text(out.join("\n\n") + "\n\nCounts are across all cards. Probe a tag inside the deck's filters before relying on it: !\"<card>\" otag:<tag>.");
  } catch (e) { return fail(e); }
});

server.registerTool("package_tiers", {
  title: "Package tiers by synergy score",
  description: "Feature synergyTiers. Drill 3, scored tiers: run a package query against the deck's synergy points and group the results by score. A card scores 1 for being in the package query plus 1 for each synergy point it matches. Points rank only cards that pass the package's job test: strike a card that doesn't do the job by the target turn (for advantage packages, more than one-for-one) whatever its score. Fill the package from the top tier down, choosing within a tier by how well each card does the package's job; then check the base-only list for a general card strong enough to earn a slot over a low scorer.",
  inputSchema: {
    query: z.string().describe("The package's compound query, with the deck's color, format and bracket filters"),
    path: deckPath.optional().describe("Deck file whose synergy points (synergies with a query) to score against. Marks cards already in the deck"),
    points: z.array(z.object({ label: z.string(), query: z.string() })).optional().describe("Synergy points to use instead of, or before the deck has, saved ones"),
    show: z.number().int().min(5).max(100).optional().describe("Cards listed per tier, default 25"),
  },
}, async (a) => {
  try {
    const deck = a.path ? await loadDeck(resolve(a.path)) : undefined;
    if (!resolveFeatures(await loadProfile(deck?.profile)).synergyTiers) return text("The synergyTiers feature is off for this profile. Switch it on with player_profile features to use scored tiers.");
    const points = a.points ?? (deck?.synergies ?? []).filter(s => s.query).map(s => ({ label: s.label, query: s.query! }));
    if (!points.length) return text("No synergy points with a query. Pass points, or save them on the deck (deck_plan synergies with query).");
    const inDeck = new Set((deck?.cards ?? []).flatMap(c => [c.name, c.name.split(" // ")[0]]).map(n => n.toLowerCase()));
    const mark = (n: string) => inDeck.has(n.toLowerCase()) || inDeck.has(n.split(" // ")[0].toLowerCase()) ? " [in deck]" : "";
    const show = a.show ?? 25;
    const r = await packageTiers(a.query, points);
    const out = [`Package query: ${r.total} cards. Points: ${points.map(p => `${p.label} ${r.counts[p.label]}`).join(", ")}.`];
    for (let s = points.length + 1; s >= 2; s--) {
      const t = (r.tiers.get(s) ?? []).sort((x, y) => x.card.cmc - y.card.cmc);
      out.push(`\n${s} points (${s - 1} of ${points.length} synergy points): ${t.length}`);
      for (const x of t.slice(0, show)) out.push(`- ${x.card.name} ${x.card.manaCost} (${x.card.typeLine}) [${x.hits.join(", ")}]${mark(x.card.name)}`);
      if (t.length > show) out.push(`- ...${t.length - show} more`);
      if (s === points.length + 1 && !t.length) out.push("- none: the full set of points strikes out, which is common");
    }
    out.push(`\n1 point (package only), most played first: ${r.total - [...r.tiers.values()].reduce((n, t) => n + t.length, 0)} or so`);
    for (const c of r.baseOnly.slice(0, show)) out.push(`- ${c.name} ${c.manaCost} (${c.typeLine})${mark(c.name)}`);
    out.push("\nStrike cards that fail the package's job test first (advantage packages: more than one-for-one by the target turn), whatever their score. Then pick from the top tier down; within a tier, prefer enablers with no per-turn cap when payoffs trigger per event, and break even ties by speed (+0.5 instant, +0.25 sorcery, 0 delayed). A pick below the top tier still holding a card that does the job needs a reason, and so does a high scorer kept over a clearly stronger package-only card (deck_plan considered).");
    return text(out.join("\n"));
  } catch (e) { return fail(e); }
});

server.registerTool("edhrec_check", {
  title: "EDHREC safety net",
  description: "Feature edhrecSafetyNet. After the packages are filled: list cards with high commander-specific EDHREC synergy that the deck leaves out, for review only. Never add a card because it is listed: it must come back from its package's query, pass the job test and beat a pick on the job. Never use it for lands. Strongest use: expensive cards the cost bar would cut, and cards that loop with the commander (check the bracket). EDHREC's endpoint is unofficial; if it fails, build without it.",
  inputSchema: {
    path: deckPath.describe("Deck file; its commander and cards are read"),
    minSynergy: z.number().min(0).max(1).optional().describe("Synergy threshold, default 0.3 (inclusion with this commander minus inclusion in decks of its colors)"),
  },
}, async (a) => {
  try {
    const deck = await loadDeck(resolve(a.path));
    if (!resolveFeatures(await loadProfile(deck.profile)).edhrecSafetyNet) return text("The edhrecSafetyNet feature is off for this deck's profile. Switch it on with player_profile features to use this check.");
    const min = a.minSynergy ?? 0.3;
    const { cards: ed, decks, cached } = await edhrecCards(deck.commander[0]);
    const have = new Set(deck.cards.flatMap(c => [c.name, c.name.split(" // ")[0]]).map(n => n.toLowerCase()));
    const cand = ed.filter(c => c.synergy >= min && !have.has(c.name.toLowerCase()) && !have.has(c.name.split(" // ")[0].toLowerCase()));
    const { cards } = cand.length ? await lookup(cand.map(c => c.name)) : { cards: new Map() };
    const rows = cand.map(c => ({ e: c, card: get(cards, c.name) })).filter(r => r.card && !/\bLand\b/.test(r.card.typeLine.split("//")[0]))
      .sort((x, y) => y.e.synergy - x.e.synergy);
    const line = (r: typeof rows[number]) => `- ${r.card!.name} ${r.card!.manaCost} (${r.card!.typeLine}): synergy ${r.e.synergy.toFixed(2)}, in ${(r.e.inclusion * 100).toFixed(0)}% of decks${r.card!.gameChanger ? " [GAME CHANGER]" : ""}`;
    const hi = rows.filter(r => r.card!.cmc >= 4), lo = rows.filter(r => r.card!.cmc < 4);
    const out = [`EDHREC, ${deck.commander[0]}: ${decks} decks${cached ? " (cached)" : ""}. Cards at synergy ${min} or more that this deck leaves out: ${rows.length}. Review only; nothing here is added automatically.`];
    out.push(`\n4 mana or more (the cost bar may have cut these; check for loops with the commander and the bracket): ${hi.length}`, ...hi.map(line));
    out.push(`\nUnder 4 mana: ${lo.length}`, ...lo.map(line));
    out.push(deck.commander.length > 1 ? `\nOnly ${deck.commander[0]}'s page was read; partner pages differ.` : "");
    return text(out.filter(Boolean).join("\n"));
  } catch (e) { return fail(e); }
});

server.registerTool("deck_new", {
  title: "New deck file",
  description: "Drill 1: create the deck file, so later drills can save to it. Bracket and sheet look default to the player profile. Structure: the player's saved one if they set one, otherwise the default template. Pass the win plan from step 4.",
  inputSchema: {
    path: deckPath, name: z.string(), commander: z.array(z.string()).min(1).max(2), bracket: z.number().int().min(1).max(5).optional(),
    winPrimary: z.string().optional(), winTurn: z.number().int().optional(), winBackup: z.string().optional(), winPieces: z.array(z.string()).optional(),
    structure: z.record(z.string(), z.number()).optional(), description: z.string().optional(),
    profile: z.string().optional().describe("The player profile to build under: omit for the player's own, 'default' for the rules-only profile (building for someone with no saved preferences), or a saved profile's name"),
  },
}, async (a) => {
  try {
    const prof = await loadProfile(a.profile);
    const { cards, notFound } = await lookup(a.commander);
    if (notFound.length) return text(`Not created. Commander not found: ${notFound.join(", ")}`);
    const deck: DeckFile = {
      name: a.name, commander: a.commander.map(n => get(cards, n)?.name ?? n), bracket: a.bracket ?? prof.bracket ?? 2, description: a.description,
      ...(a.profile && a.profile !== "personal" ? { profile: a.profile } : {}),
      builtWith: { ...(await buildStamp()), date: today(), features: resolveFeatures(prof) },
      structure: a.structure ?? playerStructure(prof) ?? { ...DEFAULT_STRUCTURE },
      winPlan: { primary: a.winPrimary, turn: a.winTurn, backup: a.winBackup, pieces: a.winPieces ?? [] },
      cards: [], maybeboard: [], history: [{ date: today(), title: "Deck created", why: a.winPrimary ? `Win plan: ${a.winPrimary}` : undefined }],
      ...(prof.sheet?.palette ? { palette: prof.sheet.palette } : {}), ...(prof.sheet?.topbar ? { topbar: prof.sheet.topbar } : {}),
    };
    await saveDeck(resolve(a.path), deck);
    return text(`Created ${resolve(a.path)} at Bracket ${deck.bracket}, built with mtg-deck ${deck.builtWith!.version} (content ${deck.builtWith!.content}).${a.winPrimary ? "" : " No win plan yet: step 4 comes before filling slots."}`);
  } catch (e) { return fail(e); }
});

server.registerTool("deck_plan", {
  title: "Set deck plan",
  description: "Drills 2-8: save the deck's plan to its file: synergy points, the engine and its roles, pool queries (each with the slot it feeds), the win plan, considered-and-cut, Field Orders and the claims audit. Only the fields you pass change; list fields replace the old list.",
  inputSchema: {
    report: z.enum(["brief", "full"]).default("brief").describe("brief: errors, warnings and slot counts (default, saves context); full: the whole deck_check report"),
    path: deckPath,
    synergyPoints: z.array(z.string()).optional(),
    structure: z.record(z.string(), z.number()).optional().describe("Drill 5: the template as slot name to card count; replaces the old structure. Default template: the five default slots, with the plan cards in one Plan pool. 8x8: Lands plus one slot per package"),
    packageWhy: z.record(z.string(), z.string()).optional().describe("Drill 5, 8x8 and custom templates: the reason for each package's size, by slot name. Size it from what the deck needs to see, e.g. '4 anthems: one by turn 7 in about half of games'. Merged into the saved reasons"),
    structureWhy: z.string().optional().describe("Drill 5: why the structure departs from the player's saved one or, when the player has set none, from the template's numbers (e.g. the commander's curve). Written to the deck history"),
    template: z.enum(["default", "8x8", "custom"]).optional().describe("Drill 5: default = one plan pool; 8x8 = one package per theme, each sized to the cards that exist. Pick 8x8 when the commander has two or more value sources, or the main engine's direct feeders can't fill about half the plan pool"),
    valueSources: z.array(z.object({ source: z.string().describe("The commander ability or face, e.g. 'Meet in Reverse: draws from the bottom'"), needs: z.string().describe("The cards it needs to pay off"), query: z.string().optional().describe("The saved query for this source's own cards"), shared: z.number().min(0).max(100).optional().describe("Percent of that query's results the main engine's query also returns. 50 or more means it is not a separate source") })).optional().describe("Drill 2: each commander ability (or face) that needs its own cards to pay off. List these before naming an engine"),
    signature: z.object({ ability: z.string().describe("The commander ability the deck is built to repeat"), firedBy: z.string().describe("What makes it fire"),
      enablers: z.array(z.string()).describe("Cards that fire it by themselves, with no choice for an opponent. A card that says an opponent 'may' does not belong here"),
      routes: z.array(z.object({ label: z.string(), parts: z.array(z.object({ label: z.string(), cards: z.array(z.string()) })).min(2) })).optional().describe("Ways that need one card from each part, e.g. parts 'Permanents that make their controller scry, surveil or search' and 'Ways to give a permanent to an opponent'. A route counts as its smallest part"),
      conditional: z.array(z.object({ card: z.string(), needs: z.string().describe("What it needs that the opponent may not have, e.g. 'an exchange: needs an artifact on their board'") })).optional().describe("Enablers that need something on the opponent's side. Listed, never counted. An exchange belongs here, not in a route"),
      fromHand: z.boolean().optional().describe("The enablers fire from the hand without being cast (the commander triggers on a discard or cycle), so their costs are not checked. Default: true when the commander's text says 'whenever you discard' or 'whenever you cycle'"),
      byTurn: z.number().int().optional().describe("The turn the signature should have fired by. Default: the commander's mana value"),
      repeatable: z.string().optional().describe("A repeatable enabler (a permanent that fires it every turn) the deck can find, when the chance is under 80%") }).optional().describe("Drills 2 and 6: the signature ability and the cards that make it happen without an opponent's consent"),
    pool: z.array(z.object({ label: z.string(), query: z.string(), slot: z.string().optional().describe("The deck slot this query feeds") })).optional(),
    engine: z.object({ name: z.string(), page: z.string().optional().describe("Field Manual engine page id, e.g. engines/exponential-spread"), roles: z.array(z.object({ role: z.string(), cards: z.array(z.string()) })) }).optional().describe("Drill 2: the engine shape and the cards filling each role"),
    considered: z.array(z.object({ name: z.string(), slot: z.string(), why: z.string() })).optional().describe("Drill 6: cards looked at and left out, per slot. Only list cards you actually looked up."),
    fieldOrders: z.array(z.object({ title: z.string(), items: z.array(z.string()) })).optional().describe("Drill 7: the pilot checklist. **bold** is supported."),
    claimsAudit: z.object({ date: z.string(), by: z.string().optional().describe("Who ran it. Must record a fresh agent that had not seen the build, e.g. 'Fresh agent that had not seen the build'. A self-check fails deck_check."), struck: z.array(z.string()).optional(), corrected: z.array(z.string()).optional().describe("Claims the audit found overstated and rewrote"),
      repicked: z.array(z.object({ claim: z.string().describe("The struck or corrected claim, as written in struck/corrected"), card: z.string().optional(), decision: z.enum(["kept", "swapped", "no card"]).describe("kept with a new reason, swapped, or 'no card' when the claim was not a card's reason for its slot"), reason: z.string() })).optional().describe("One entry per struck or corrected claim"),
      notes: z.string().optional(), profile: z.array(z.string()).optional().describe("Each item of the profile checklist, marked met or missed, e.g. 'Mana rocks: missed, Sol Ring is a plain rock'") }).optional().describe("Drill 8: record of the independent claims audit and the profile checklist"),
    winPrimary: z.string().optional(), winTurn: z.number().int().optional(), winBackup: z.string().optional(),
    winAfterWipe: z.string().optional().describe("Drill 4: the win path that works after the deck's own creature wipe (a noncreature finisher, a planeswalker or an enchantment engine)"),
    winAlternates: z.array(z.string()).optional(), winPieces: z.array(z.string()).optional(),
    synergies: z.array(z.object({ label: z.string(), pattern: z.string().describe("Regex. For a tag labelled 'Gains life' the sheet uses its own pattern and ignores this one"), field: z.enum(["o", "t", "n", "to"]).optional(), minMv: z.number().optional(), help: z.string().optional(),
      query: z.string().optional().describe("Drill 3: the synergy point as a Scryfall filter, e.g. 't:enchantment' or 'otag:gives-evasion'. Define it by what makes the commander better, not by what is loosely related. package_tiers and deck_check score cards with it") })).optional().describe("Synergy points: the sheet's theme tags, and with a query each, the filters package_tiers scores against. Match a phrase, never a bare word like 'gain'"),
  },
}, async (a) => {
  try {
    const p = resolve(a.path), deck = await loadDeck(p);
    if (a.synergyPoints) deck.synergyPoints = a.synergyPoints;
    if (a.structure) deck.structure = a.structure;
    if (a.structureWhy) (deck.history ??= []).unshift({ date: today(), title: "Template changed", why: a.structureWhy });
    if (a.template) deck.template = a.template;
    if (a.valueSources) deck.valueSources = a.valueSources;
    if (a.signature) deck.signature = a.signature;
    if (a.packageWhy) deck.packageWhy = { ...deck.packageWhy, ...a.packageWhy };
    if (a.pool) deck.pool = a.pool;
    if (a.synergies) deck.synergies = a.synergies;
    if (a.engine) deck.engine = a.engine;
    if (a.considered) deck.considered = a.considered;
    if (a.fieldOrders) deck.checklist = a.fieldOrders;
    if (a.claimsAudit) deck.claimsAudit = a.claimsAudit;
    const w = (deck.winPlan ??= {});
    if (a.winPrimary !== undefined) w.primary = a.winPrimary;
    if (a.winTurn !== undefined) w.turn = a.winTurn;
    if (a.winBackup !== undefined) w.backup = a.winBackup;
    if (a.winAfterWipe !== undefined) w.afterWipe = a.winAfterWipe;
    if (a.winAlternates) w.alternates = a.winAlternates;
    if (a.winPieces) {
      const { cards, notFound } = await lookup(a.winPieces);
      if (notFound.length) return text(`Not saved. Win pieces not found: ${notFound.join(", ")}`);
      w.pieces = a.winPieces.map(n => get(cards, n)?.name ?? n);
    }
    await saveDeck(p, deck);
    const pr = await checkDeck(deck);
    return text(`Saved plan for ${deck.name}.\n\n${a.report === "full" ? formatCheck(pr) : briefCheck(pr)}`);
  } catch (e) { return fail(e); }
});

server.registerTool("deck_swap", {
  title: "Swap cards",
  description: "Add and remove cards in a deck file. Cut cards go to the maybeboard, and a dated history entry records the reason. Adding a card already in the deck moves it to the given slot and updates its note and also packages; adding one with qty raises its count.",
  inputSchema: {
    path: deckPath,
    add: z.array(z.object({ name: z.string(), slot: z.string(), qty: z.number().int().optional(), also: z.array(z.string()).optional(), note: z.string().optional().describe("Shown on the sheet. Required for a mana rock (what it does for the plan) and for a tutor (thematic or generic, and what it finds)") })).default([]),
    remove: z.array(z.string()).default([]),
    title: z.string().describe("Short name for this change"), why: z.string().describe("Reason for the change"),
    keepInMaybeboard: z.boolean().default(true),
    report: z.enum(["brief", "full"]).default("brief").describe("brief: errors, warnings and slot counts (default, saves context); full: the whole deck_check report"),
  },
}, async ({ path, add, remove, title, why, keepInMaybeboard, report }) => {
  try {
    const p = resolve(path), deck = await loadDeck(p);
    const { cards, notFound } = await lookup(add.map(a => a.name));
    if (notFound.length) return text(`Not changed. Not found on Scryfall: ${notFound.join(", ")}`);
    const removed: string[] = [], missing: string[] = [], moved: string[] = [];
    const same = (full: string, given: string) => { const f = full.toLowerCase(), g = given.toLowerCase(); return f === g || f.split(" // ")[0] === g || g.split(" // ")[0] === f; };
    for (const r of remove) {
      const i = deck.cards.findIndex(c => same(c.name, r));
      if (i < 0) { missing.push(r); continue; }
      const [c] = deck.cards.splice(i, 1);
      removed.push(c.name);
      if (keepInMaybeboard) (deck.maybeboard ??= []).push({ name: c.name, note: `Cut: ${title}` });
    }
    const named = add.map(a => ({ ...a, name: [...cards.values()].find(c => same(c.name, a.name))?.name ?? a.name }));
    // A card already in the deck moves to its new slot instead of being added twice.
    const added: typeof named = [];
    for (const a of named) {
      const have = deck.cards.find(c => same(c.name, a.name));
      if (have && a.qty) { have.qty = (have.qty ?? 1) + a.qty; moved.push(`${have.name} (now ${have.qty})`); }
      else if (have) { Object.assign(have, a, { name: have.name }); moved.push(`${have.name} (now ${a.slot})`); }
      else added.push(a);
    }
    deck.cards.push(...added);
    deck.maybeboard = (deck.maybeboard ?? []).filter(m => !added.some(a => a.name === m.name));
    (deck.history ??= []).unshift({ date: today(), title, why, in: added.map(a => a.name), out: removed, ...(moved.length ? { moved } : {}) });
    await saveDeck(p, deck);
    const r = await checkDeck(deck);
    return text(`In: ${added.map(a => a.name).join(", ") || "none"}\nOut: ${removed.join(", ") || "none"}${moved.length ? `\nMoved: ${moved.join(", ")}` : ""}${missing.length ? `\nNot in deck: ${missing.join(", ")}` : ""}\n\n${report === "full" ? formatCheck(r) : briefCheck(r)}`);
  } catch (e) { return fail(e); }
});

server.registerTool("deck_check", {
  title: "Check deck",
  description: "Validate a deck file: 100 cards, slot targets, color identity, legality, singleton, Game Changers, bracket flags, the win plan and its pieces, the drill records and the player's profile checklist. A build with no fresh-agent claims audit is an ERROR.",
  inputSchema: { path: deckPath },
}, async ({ path }) => {
  try { return text(formatCheck(await checkDeck(await loadDeck(resolve(path))))); } catch (e) { return fail(e); }
});

server.registerTool("deck_sheet", {
  title: "Deck sheet",
  description: "Render a self-contained HTML deck sheet (curve with an interaction toggle, pips, land sources, slots, synergy coverage, win plan, filterable list, checklist, history, Archidekt export). Writes the file next to the deck unless out is given.",
  inputSchema: { path: deckPath, out: z.string().optional() },
}, async ({ path, out }) => {
  try {
    const p = resolve(path), deck = await loadDeck(p);
    const { html, notFound } = await buildSheet(deck);
    const dest = resolve(out ?? p.replace(/(\.deck)?\.json$/i, "") + ".html");
    await writeFile(dest, html, "utf8");
    return text(`Wrote ${dest} (${Math.round(html.length / 1024)} KB).${notFound.length ? ` Not found: ${notFound.join(", ")}` : ""}`);
  } catch (e) { return fail(e); }
});

server.registerTool("deck_export", {
  title: "Export deck",
  description: "Step 9: export a deck file as Archidekt import text (with categories and maybeboard) or a plain 1-per-line list.",
  inputSchema: { path: deckPath, format: z.enum(["archidekt", "plain"]).optional().describe("Defaults to the player profile, then archidekt") },
}, async ({ path, format }) => {
  try {
    const d = await loadDeck(resolve(path)), f = format ?? (await loadProfile(d.profile)).exportFormat ?? "archidekt";
    return text(f === "plain" ? plainExport(d) : archidektExport(d));
  } catch (e) { return fail(e); }
});

server.registerTool("playtest_summary", {
  title: "Playtest summary",
  description: "Turn-by-turn summary of an Archidekt playtester log (JSON): opening hand, draws, plays, commander casts, counters, graveyard and opponent cards.",
  inputSchema: { path: z.string().optional().describe("Path to the log file"), json: z.string().optional().describe("Or the log JSON itself") },
}, async ({ path, json }) => {
  try {
    const raw = json ?? (path ? await readFile(resolve(path), "utf8") : undefined);
    if (!raw) return text("Give either path or json.");
    return text(summarizePlaytest(raw));
  } catch (e) { return fail(e); }
});


server.registerTool("player_profile", {
  title: "Player profile",
  description: `Step 5: read or update the player's saved preferences (bracket, structure, export format, mana profile, requirements, sheet look). Stored at ${PROFILE_PATH}. Call with no changes to read it. Lists replace the saved list. Pass profile to read or change another one: 'default' (rules only, ships with the server) or a saved name.`,
  inputSchema: {
    profile: z.string().optional().describe("Which profile: omit for the player's own, 'default', or a saved name (created on first save)"),
    name: z.string().optional(), bracket: z.number().int().min(1).max(5).optional(),
    structure: z.record(z.string(), z.number()).optional().describe("Only when the player gives the numbers. Never save a template's default here: a saved structure blocks Drill 5's curve adjustment. Pass {} to clear it"),
    exportFormat: z.enum(["archidekt", "plain"]).optional(),
    manaProfile: z.enum(["cost", "consistency", "basics"]).optional().describe("Land philosophy; see field-manual/drills/mana-base.md"),
    requirements: z.array(z.string()).optional(), notes: z.array(z.string()).optional(),
    palette: z.record(z.string(), z.string()).optional(), topbar: z.string().optional(),
    landsMin: z.number().int().min(30).max(45).optional().describe("Fewest lands a deck may run; the mana base drill can raise the count, never go below it"),
    features: z.record(z.string(), z.boolean()).optional().describe(`Rules features to switch on or off for this profile (merged into the saved ones): ${Object.entries(FEATURES).map(([k, f]) => `${k} (default ${f.default ? "on" : "off"}): ${f.what}`).join("; ")}`),
  },
}, async (a) => {
  try {
    const p = await loadProfile(a.profile);
    const changed = Object.entries(a).some(([k, v]) => k !== "profile" && v !== undefined);
    if (changed) {
      for (const k of ["name", "bracket", "structure", "exportFormat", "manaProfile", "requirements", "notes", "landsMin"] as const) if (a[k] !== undefined) (p as any)[k] = a[k];
      if (a.features) {
        const unknown = Object.keys(a.features).filter(k => !(k in FEATURES));
        if (unknown.length) return text(`Not saved. Unknown features: ${unknown.join(", ")}. Known: ${Object.keys(FEATURES).join(", ")}.`);
        p.features = { ...p.features, ...a.features };
      }
      if (p.structure && !Object.keys(p.structure).length) delete p.structure;
      if (a.palette || a.topbar) p.sheet = { ...p.sheet, ...(a.palette ? { palette: a.palette } : {}), ...(a.topbar ? { topbar: a.topbar } : {}) };
      await saveProfile(p, a.profile);
    }
    if (!Object.keys(p).length && a.profile && a.profile !== "personal") return text(`No profile named "${a.profile}" at ${profilePath(a.profile)}. Save one by passing profile with the fields to set.`);
    return text(`${changed ? "Saved. " : ""}${describeProfile(p, a.profile)}`);
  } catch (e) { return fail(e); }
});

server.registerTool("commander_profile", {
  title: "Commander profile",
  description: "Steps 1-2: look up the commander(s), list triggers, static and activated abilities and themes, and suggest starter Scryfall pool queries with links.",
  inputSchema: { commander: z.array(z.string()).min(1).max(2) },
}, async ({ commander }) => {
  try {
    const { cards, notFound } = await lookup(commander);
    if (notFound.length) return text(`Not found: ${notFound.join(", ")}`);
    return text(commanderProfile(commander.map(n => get(cards, n)!).filter(Boolean)));
  } catch (e) { return fail(e); }
});

server.registerTool("scryfall_links", {
  title: "Scryfall links by category",
  description: "Step 7: one Scryfall grid link per deck category (plus maybeboard and win-plan pieces) so the player can review each slot visually.",
  inputSchema: { path: deckPath, includeLands: z.boolean().default(false) },
}, async ({ path, includeLands }) => {
  try {
    const links = categoryLinks(await loadDeck(resolve(path)), includeLands);
    return text(links.map(l => `${l.category} (${l.count}): ${l.url}`).join("\n"));
  } catch (e) { return fail(e); }
});

server.registerTool("deck_log_game", {
  title: "Log a game",
  description: "Step 10: record a playtest or real game in the deck file (result and lessons) so tuning has a history to work from.",
  inputSchema: { path: deckPath, result: z.string().describe("e.g. 'Won turn 9', '2nd of 4', 'Goldfish: kill turn 8'"), notes: z.string().optional(), date: z.string().optional(),
    signatureTurns: z.array(z.number().int()).optional().describe("Turns on which the deck's own cards fired the signature ability. Pass [] when it never fired: the game is recorded as off-plan") },
}, async ({ path, result, notes, date, signatureTurns }) => {
  try {
    const p = resolve(path), deck = await loadDeck(p);
    (deck.games ??= []).unshift({ date: date ?? today(), result, notes, ...(signatureTurns ? { signatureTurns } : {}) });
    await saveDeck(p, deck);
    return text(`Logged. ${deck.games.length} game${deck.games.length === 1 ? "" : "s"} on record:\n${deck.games.slice(0, 5).map(g => `- ${g.date}: ${g.result}${g.signatureTurns ? (g.signatureTurns.length ? ` [signature ability fired on turn${g.signatureTurns.length === 1 ? "" : "s"} ${g.signatureTurns.join(", ")}]` : " [off-plan: the signature ability never fired]") : ""}${g.notes ? ` — ${g.notes}` : ""}`).join("\n")}${deck.signature && !signatureTurns ? "\nNot recorded: the turns the signature ability fired (signatureTurns). Ask the player." : ""}`);
  } catch (e) { return fail(e); }
});

registerKnowledge(server);

const prompt = async (mode: (typeof MODES)[number] | undefined, task: string) => ({
  messages: [{ role: "user" as const, content: { type: "text" as const, text: `${await sessionBrief(mode ?? "cadet")}

---
${task}` } }],
});

server.registerPrompt("build_deck", {
  title: "Build a Commander deck",
  description: "Run Drills 1-9 from commander to export, stopping for the player's decisions.",
  argsSchema: { commander: z.string(), deck: z.string().optional().describe("Path for the new deck file"), notes: z.string().optional(), mode: z.enum(MODES).optional().describe("cadet (default) or officer") },
}, ({ commander, deck, notes, mode }) => prompt(mode, `Build a Commander deck for ${commander}.${notes ? ` Notes: ${notes}` : ""} Save it to ${deck ?? "./<commander-slug>.deck.json"}.

Run the Drills in order, starting with player_profile. Call get_build_context before each drill and read what it returns. Stop for my choice at Drill 4 (two or three win plans, each with a target turn and a backup) and at Drill 5 (template and requirements). Then run Drills 6-9.`));

server.registerPrompt("tune_deck", {
  title: "Check and tune a deck",
  description: "Drill 8 on an existing deck: checks, claims audit and proposed swaps.",
  argsSchema: { deck: z.string().describe("Path to the deck file"), mode: z.enum(MODES).optional().describe("cadet (default) or officer") },
}, ({ deck, mode }) => prompt(mode, `Run Drill 8 on ${deck}. Call get_build_context for Drill 8 first. Run player_profile, deck_check and deck_sheet. Report what deck_check flagged, then the curve, color sources against pips, and whether the win pieces can be found by the target turn. Propose swaps with reasons and verified card text. Apply them with deck_swap only after I agree.`));

server.registerPrompt("review_playtest", {
  title: "Debrief a game",
  description: "Drills 10-11: review a game against the win plan, log it, and suggest swaps.",
  argsSchema: { deck: z.string().describe("Path to the deck file"), log: z.string().optional().describe("Path to the playtest log, if there is one"), result: z.string().optional().describe("What happened, in the player's words"), mode: z.enum(MODES).optional().describe("cadet (default) or officer") },
}, ({ deck, log, result, mode }) => prompt(mode, `Debrief my game with ${deck}. Call get_build_context for Drill 10 first.${result ? ` My result: ${result}.` : " Ask me what happened before reading any log."}${log ? ` Then run playtest_summary on ${log}.` : ""} Run deck_check. Name the decision point that mattered and the line that would have done better. Log the game with deck_log_game. For swaps, follow Drill 11: verify card text first, give a reason for each, and apply them with deck_swap after I agree.`));

function today() { return new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }); }

await server.connect(new StdioServerTransport());
