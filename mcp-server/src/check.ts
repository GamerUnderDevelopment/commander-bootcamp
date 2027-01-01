import { type DeckFile, qty, turnLabel, BASICS, BRACKET_TURN_FLOOR, BRACKET_NAME, DEFAULT_STRUCTURE, SIGNATURE_CHANCE } from "./deck.js";
import { lookup, get, ownText, search, type Card } from "./scryfall.js";
import { engineRoles, buildStamp } from "./content.js";
import { loadProfile, type Profile, playerStructure, resolveFeatures } from "./profile.js";
import { cardScores } from "./tiers.js";

export interface CheckResult { errors: string[]; warnings: string[]; info: string[]; profile: string[] }

const front = (c: Card) => c.typeLine.split(" // ")[0];

/** A mana rock: a noncreature artifact whose own text taps for mana. Reminder text is ignored, so a card that only
 *  makes Treasure is not a rock, and mana creatures never are. */
export function isRock(c: Card): boolean {
  return /\bArtifact\b/.test(front(c)) && !/\b(Creature|Land)\b/.test(front(c)) && /\{T\}[^.\n:]*: Add /.test(ownText(c.oracle.split("\n//\n")[0]));
}

const LAND_WORDS = /\b(basic|land|plains|island|swamp|mountain|forest)\b/i;
const BROAD_TYPES = /\b(creature|artifact|enchantment|instant|sorcery|planeswalker|permanent|legendary|nonland|noncreature)\b/i;

/** What a card searches the library for, land searches left out. Empty when the card is not a tutor.
 *  broad = it reads as a generic tutor: it finds any card, or two or more card types (Enlightened Tutor,
 *  Mystical Tutor), or one card type that isn't the deck's theme. One type that makes up at least half the
 *  deck's nonland cards is thematic (Sterling Grove in an enchantment deck; player ruling 2026-12-26).
 *  Without `deck`, a single card type reads as broad. */
export function tutorFinds(c: Card, deck?: Card[]): { finds: string; broad: boolean }[] {
  if (/\bLand\b/.test(front(c))) return [];
  const out: { finds: string; broad: boolean }[] = [];
  const nonland = deck?.filter(d => !/\bLand\b/.test(front(d))) ?? [];
  const share = (t: string) => nonland.length ? nonland.filter(d => new RegExp(`\\b${t}\\b`, "i").test(front(d))).length / nonland.length : 0;
  for (const m of ownText(c.oracle).matchAll(/search your library (?:and\/or graveyard )?for ([^.]*?)\bcards?\b( named)?/gi)) {
    const finds = m[1].trim();
    if (LAND_WORDS.test(finds)) continue;
    const kind = finds.replace(/^(a|an|up to \w+|one|two|three|X|any number of)\b/i, "").trim();
    const types = [...kind.matchAll(new RegExp(BROAD_TYPES.source, "gi"))].map(x => x[1].toLowerCase());
    const single = types.length === 1 && !/\b(non\w+|legendary|permanent)\b/i.test(types[0]) ? types[0] : null;
    const broad = !m[2] && (kind === "" || (types.length > 0 && !(single && share(single) >= 0.5)));
    out.push({ finds: m[2] ? `${finds} card named...` : `${finds} card`, broad });
  }
  return out;
}

/** The player's profile as a checklist for the Drill 8 audit. Each line says what to confirm and what the deck shows. */
export function profileChecklist(deck: DeckFile, cards: Card[], p: Profile): string[] {
  const out: string[] = [];
  if (!Object.keys(p).length) return ["No profile saved. Ask the player for bracket, mana profile and requirements (player_profile)."];
  const noteOf = (name: string) => deck.cards.find(dc => dc.name === name || dc.name.split(" // ")[0] === name.split(" // ")[0])?.note?.trim();
  for (const r of p.requirements ?? []) {
    const facts: string[] = [];
    if (/mana rock|\brocks?\b/i.test(r)) {
      // A rock the requirement itself exempts by name (e.g. "Sol Ring is exempt") needs no note.
      const exempt = (c: Card) => new RegExp(`${c.name.split(" // ")[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} is exempt`, "i").test(r);
      for (const c of cards.filter(c => isRock(c) && exempt(c))) facts.push(`rock ${c.name}: exempt by the requirement`);
      const rocks = cards.filter(c => isRock(c) && !exempt(c));
      if (!rocks.length) facts.push("no mana rocks in the deck");
      else {
        facts.push(`mana rocks in the deck (${rocks.length}); each needs a note naming what it does for the plan: draws, triggers the commander or an engine, feeds the win, or the named target it ramps into. A one-time draw on sacrifice counts only when the note names the deck trigger that drawing sets off`);
        for (const c of rocks) {
          const n = noteOf(c.name);
          // The rock sacrifices itself to draw. "Sacrifice a Treasure: draw" is repeatable and does not match.
          const self = c.name.split(" // ")[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          const oneDraw = new RegExp(`sacrifice (this \\w+|${self})[^.:]*: draw (a|one|two) cards?\\b`, "i").test(ownText(c.oracle));
          facts.push(!n ? `rock ${c.name}: MISSED, no note` : `rock ${c.name}: "${n}"${oneDraw ? " (its only draw is one-time, on sacrifice: a miss unless the note names a deck trigger that drawing sets off)" : ""}`);
        }
      }
    }
    const turn = r.match(/win turn\s*(\d+)(?:\s*[-–]\s*(\d+))?/i);
    if (turn) {
      const lo = Number(turn[1]), hi = Number(turn[2] ?? turn[1]), t = deck.winPlan?.turn;
      facts.push(t == null ? "the deck has no target turn" : `the deck targets ${turnLabel(deck)}: ${t >= lo && t <= hi ? "met" : "MISSED. Do not round the turn down, and do not only report the miss: name the smallest change that would close the gap (e.g. two more cheap ramp pieces, one more finisher) and let the player choose (Drill 4)"}`);
    }
    if (/tutor/i.test(r)) {
      const tutors = cards.filter(c => tutorFinds(c, cards).length);
      if (!tutors.length) facts.push("no tutors in the deck (land searches are not tutors)");
      for (const c of tutors) {
        const t = tutorFinds(c, cards), n = noteOf(c.name);
        const shape = `finds ${t.map(x => x.finds).join(" and ")}; ${t.some(x => x.broad) ? "reads as generic" : "a narrow type"}`;
        if (!n || !/\b(thematic|generic)\b/i.test(n)) facts.push(`tutor ${c.name} (${shape}): MISSED, the note must say thematic (what it finds and why that is the deck's theme) or generic`);
        else facts.push(`tutor ${c.name} (${shape}): "${n}"${/\bgeneric\b/i.test(n) && !/\bthematic\b/i.test(n) ? " MISSED, a generic tutor" : ""}`);
      }
    }
    out.push(facts.length ? `Requirement: ${r} [${facts.join("; ")}]` : `Not recognized; check by hand: ${r}`);
  }
  if (p.bracket != null && deck.bracket != null && p.bracket !== deck.bracket) out.push(`Bracket: profile says ${p.bracket}, the deck is ${deck.bracket}. Confirm the player chose this.`);
  out.push(p.manaProfile ? `Mana profile: ${p.manaProfile}. Confirm the lands follow drills/mana-base for this profile.` : "Mana profile: not set. Ask the player (cost, consistency or basics).");
  out.push(`Export format: ${p.exportFormat ?? "archidekt"}. Confirm deck_export ran in this format.`);
  return out;
}

/** Validate a deck: card existence, legality, color identity, size, slot targets, bracket flags and the win plan. */
export async function checkDeck(deck: DeckFile): Promise<CheckResult> {
  const errors: string[] = [], warnings: string[] = [], info: string[] = [];
  const names = [...deck.commander, ...deck.cards.map(c => c.name)];
  const { cards, notFound } = await lookup(names);
  for (const n of notFound) errors.push(`Not found on Scryfall: "${n}"`);

  // Commander color identity.
  const identity = new Set<string>();
  for (const n of deck.commander) {
    const c = get(cards, n);
    c?.colorIdentity.forEach(x => identity.add(x));
    if (c && !/Legendary/.test(c.typeLine) && !/can be your commander/i.test(c.oracle)) warnings.push(`${c.name} may not be a legal commander.`);
  }
  const stamp = await buildStamp().catch(() => undefined);
  if (deck.builtWith) {
    const b = deck.builtWith;
    info.push(`Built with mtg-deck ${b.version} (content ${b.content}, ${b.date})${b.features ? `, features ${Object.entries(b.features).map(([k, v]) => `${k} ${v ? "on" : "off"}`).join(", ")}` : ""}${b.note ? `: ${b.note}` : ""}.${stamp && (stamp.version !== b.version || stamp.content !== b.content) ? ` This server is ${stamp.version} (content ${stamp.content}); rules have changed since the build.` : ""}`);
  } else info.push(`No build version recorded (deck made before versioning). This server is ${stamp?.version ?? "unknown"} (content ${stamp?.content ?? "unknown"}).`);
  info.push(`Color identity: ${[...identity].join("") || "colorless"}`);

  // Size.
  const total = deck.commander.length + deck.cards.reduce((a, c) => a + qty(c), 0);
  (total === 100 ? info : errors).push(`Deck size: ${total} / 100`);

  // Per card.
  const seen = new Map<string, number>();
  const bracket = deck.bracket ?? 2;
  const tutors: string[] = [], extraTurns: string[] = [], mld: string[] = [], gc: string[] = [];
  for (const dc of deck.cards) {
    const c = get(cards, dc.name);
    if (!c) continue;
    seen.set(c.name, (seen.get(c.name) ?? 0) + qty(dc));
    if (c.commanderLegal !== "legal") errors.push(`${c.name} is ${c.commanderLegal} in Commander.`);
    const off = c.colorIdentity.filter(x => !identity.has(x));
    if (off.length) errors.push(`${c.name} is outside the commander's color identity (${off.join("")}).`);
    if (c.gameChanger) gc.push(c.name);
    if (tutorFinds(c).length) tutors.push(c.name);
    if (/take an extra turn|extra turn after this one/i.test(c.oracle)) extraTurns.push(c.name);
    if (/destroy all lands|each player sacrifices (all|\w+) lands/i.test(c.oracle)) mld.push(c.name);
  }
  for (const [n, k] of seen) if (k > 1 && !BASICS.has(n) && !/any number of cards named/i.test(get(cards, n)?.oracle ?? "")) errors.push(`${n} appears ${k} times (singleton).`);

  // Bracket guidance (heuristic; read the official bracket article for edge cases).
  if (gc.length) (bracket <= 2 ? errors : bracket === 3 && gc.length > 3 ? errors : info).push(`Game Changers (${gc.length}): ${gc.join(", ")}${bracket <= 2 ? " — not allowed at Bracket 1–2" : bracket === 3 ? " — Bracket 3 allows up to three" : ""}`);
  if (extraTurns.length && bracket <= 3) warnings.push(`Extra-turn cards: ${extraTurns.join(", ")} (Bracket ${bracket} discourages chaining extra turns).`);
  if (mld.length && bracket <= 3) errors.push(`Mass land denial: ${mld.join(", ")}`);
  if (tutors.length) (bracket <= 2 && tutors.length > 2 ? warnings : info).push(`Tutors (${tutors.length}): ${tutors.join(", ")}`);
  info.push("Two-card infinite combos are not checked automatically. Check suspicious pairs on Commander Spellbook.");

  // Slots.
  const counts: Record<string, number> = {};
  for (const c of deck.cards) counts[c.slot] = (counts[c.slot] ?? 0) + qty(c);
  for (const [slot, target] of Object.entries(deck.structure)) {
    const have = counts[slot] ?? 0;
    const line = `${slot}: ${have} / ${target}`;
    (have === target ? info : warnings).push(line);
  }
  for (const slot of Object.keys(counts)) if (!(slot in deck.structure)) warnings.push(`Slot "${slot}" has ${counts[slot]} cards but no target in structure.`);

  // Opening-hand odds (hypergeometric, 99-card library with the commander out).
  const lands = deck.cards.filter(c => /^lands?$/i.test(c.slot)).reduce((a, c) => a + qty(c), 0);
  const lib = deck.cards.reduce((a, c) => a + qty(c), 0);
  if (lib >= 7) {
    const p = (k: number) => choose(lands, k) * choose(lib - lands, 7 - k) / choose(lib, 7);
    const good = [2, 3, 4, 5].reduce((a, k) => a + p(k), 0);
    const under3 = [0, 1, 2].reduce((a, k) => a + p(k), 0);
    info.push(`Opening hands with 2-5 lands: ${(good * 100).toFixed(0)}%. With fewer than 3 lands: ${(under3 * 100).toFixed(0)}%.`);
  }
  // Win plan: start from the end.
  const floor = BRACKET_TURN_FLOOR[bracket];
  if (deck.winPlan?.primary && deck.winPlan.turn == null) warnings.push(`No winPlan.turn. Set the turn you expect to win from: Bracket ${bracket} (${BRACKET_NAME[bracket]}) games should last at least ${floor} turns.`);
  if (deck.winPlan?.turn != null && floor && deck.winPlan.turn < floor) {
    const fits = Object.entries(BRACKET_TURN_FLOOR).filter(([, f]) => deck.winPlan!.turn! >= f).map(([b]) => Number(b)).sort((a, b) => a - b)[0];
    warnings.push(`Target win turn ${deck.winPlan.turn} is earlier than the Bracket ${bracket} floor of ${floor}. The deck plays like Bracket ${fits ?? 5} (${BRACKET_NAME[fits ?? 5]}).`);
  }
  if (!deck.winPlan?.primary) warnings.push("No winPlan.primary. Decide how the deck ends the game before filling slots.");
  else {
    info.push(`Win plan${deck.winPlan.turn != null ? ` (${turnLabel(deck)})` : ""}: ${deck.winPlan.primary}${deck.winPlan.backup ? ` | Backup: ${deck.winPlan.backup}` : ""}${deck.winPlan.alternates?.length ? ` | Alternates: ${deck.winPlan.alternates.join("; ")}` : ""}`);
    if (!deck.winPlan.backup && !deck.winPlan.alternates?.length) warnings.push("No backup or alternate win. Step 4b: what wins if the main pieces are answered?");
    const inDeck = new Set(deck.cards.map(c => c.name.toLowerCase()).concat(deck.commander.map(c => c.toLowerCase())));
    const missing = (deck.winPlan.pieces ?? []).filter(p => !inDeck.has(p.toLowerCase()));
    if (missing.length) warnings.push(`Win-plan pieces not in the deck: ${missing.join(", ")}`);
    if ((deck.winPlan.pieces ?? []).length < 2) warnings.push("Fewer than two win-plan pieces listed. One removal spell could stop the plan.");
  }

  const deckCards = deck.cards.map(dc => get(cards, dc.name)).filter(c => c !== undefined);
  const commanders = deck.commander.map(n => get(cards, n)).filter(c => c !== undefined);
  const saved = await loadProfile(deck.profile);
  const features = resolveFeatures(saved);
  await checkDrills(deck, deckCards, commanders, errors, warnings, info, features);
  // Land minimum from the profile: the mana base drill may raise the count, never go below it.
  if (saved.landsMin != null) {
    const lands = deck.cards.filter(dc => { const c = get(cards, dc.name); return c && /\bLand\b/.test(c.typeLine.split("//")[0]); }).reduce((a, c) => a + qty(c), 0);
    (lands >= saved.landsMin ? info : warnings).push(`Lands: ${lands}, profile minimum ${saved.landsMin}${lands < saved.landsMin ? ". Add lands up to the minimum (mana base drill)." : "."}`);
  }
  if (deck.profile) info.push(`Built under the "${deck.profile}" profile; the checklist below reads that profile, not the personal one.`);
  // Drill 5: a structure the player set wins, and any departure is a warning. With none set, the
  // template's numbers apply and may move for the curve, with a reason in the history.
  const set = playerStructure(saved);
  const want: Record<string, number> = set ?? DEFAULT_STRUCTURE;
  const keys = [...new Set([...Object.keys(want), ...Object.keys(deck.structure)])];
  const diff = keys.filter(k => want[k] !== deck.structure[k]).map(k => `${k} ${want[k] ?? "none"} -> ${deck.structure[k] ?? "none"}`);
  const why = (deck.history ?? []).find(h => /template|structure/i.test(h.title) && h.why?.trim());
  const tpl = deck.template ?? "default";
  if (tpl !== "default" && !set) {
    // An 8x8 or custom build has its own packages; the default's numbers do not apply to it.
    const packs = Object.entries(deck.structure).filter(([k]) => !/^lands?$/i.test(k));
    const line = `Template: ${tpl}, ${packs.length} packages (${packs.map(([k, v]) => `${k} ${v}`).join(" / ")}), Lands ${deck.structure.Lands ?? "none"}`;
    if (why) info.push(`${line}. Reason on record: ${why.why}`);
    else warnings.push(`${line}. The deck history gives no reason for the template. Drill 5: record why (deck_plan structureWhy).`);
  } else if (diff.length) {
    const line = `Structure differs from ${set ? "the structure the player saved" : "the default template"} (${Object.entries(want).map(([k, v]) => `${k} ${v}`).join(" / ")}): ${diff.join("; ")}`;
    if (set) warnings.push(`${line}. The player's saved structure wins (Standing Orders 2); tell the player about this departure. ${why ? `Reason on record: ${why.why}` : "The deck history gives no reason; record one (deck_plan structureWhy)."}`);
    else if (why) info.push(`${line}. The player has not set a structure, so the template's numbers may move. Reason on record: ${why.why}`);
    else warnings.push(`${line}. The deck history gives no reason. Drill 5: record why the numbers moved (deck_plan structureWhy).`);
  }
  const profile = profileChecklist(deck, deckCards, saved);
  if (deck.claimsAudit && !deck.claimsAudit.profile) warnings.push("The claims audit does not record the profile checklist. Drill 8: mark each profile item met or missed (deck_plan claimsAudit.profile).");
  return { errors, warnings, info, profile };
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

type WipeType = "destroy" | "exile" | "-X/-X" | "sacrifice";
const ALL_WIPES: WipeType[] = ["destroy", "exile", "-X/-X", "sacrifice"];

/** What a card answers, read from its text. Follows rules/wipe-types-and-protection in the Field Manual.
 *  partial = the text limits it: a counter the opponent can pay through, or indestructible for only some permanents. */
export function wipeAnswers(c: Card): { types: WipeType[]; partial: boolean } {
  const o = c.oracle;
  const phase = o.match(/[^.\n]*you control[^.]*\bphases? out\b/i);
  if (phase) return { types: ALL_WIPES, partial: /\b(up to one|target creature|another target|one target)\b/i.test(phase[0]) };
  const counter = o.match(/\bcounter target (spell|noncreature spell|instant or sorcery spell|sorcery spell)\b([^.]*)/i);
  if (counter) return { types: ALL_WIPES, partial: /\bunless\b/i.test(counter[2]) };
  const ind = o.match(/\b((?:other |attacking |nontoken )*)(creatures|permanents|artifacts|artifact creatures) you control\b[^.]*\b(gain|gains|have|has)\b[^.]*\bindestructible\b/i);
  if (ind) return { types: ["destroy"], partial: ind[1] !== "" || !/^(creatures|permanents)$/i.test(ind[2]) || /\d\+ \|/.test(o) };
  return { types: [], partial: false };
}

/** Checks that fail when a drill's judgment was skipped: engine roles, wipe types, saved queries, considered-and-cut, the audit. */
/** A wipe that also kills the deck's own creatures: "destroy all creatures", "all creatures get -3/-3", "each player sacrifices". */
export function isOwnWipe(c: Card): boolean {
  const o = ownText(c.oracle);
  return /\b(destroy|exile) all (other )?(nonland |nontoken )?(creatures|permanents)\b(?! (your opponents|you don't) control)/i.test(o)
    || /\ball creatures get [-−]\d/i.test(o) || /\beach player sacrifices [^.]*\bcreatures?\b/i.test(o);
}

/** The opponent chooses whether the action happens: "its controller may search", "each opponent may scry". */
/** Mana symbols in a cost string, generic numbers included ({2}{R} = 3; X counts 0). */
function costOf(cost: string): number {
  return [...cost.matchAll(/\{([^}]+)\}/g)].reduce((n, [, sym]) => n + (/^\d+$/.test(sym) ? Number(sym) : /^[xX]$/.test(sym) ? 0 : 1), 0);
}

/** The cheapest equip cost on an Equipment card, or 0. */
export function equipCost(c: Card): number {
  if (!/\bEquipment\b/.test(c.typeLine)) return 0;
  const costs = [...ownText(c.oracle).matchAll(/\bEquip\b[^{\n]*?((?:\{[^}]+\})+)/g)].map(m => costOf(m[1]));
  return costs.length ? Math.min(...costs) : 0;
}

/**
 * Drill 6: can this enabler be paid for by turn `turn`, with one land a turn and the commander cast on curve (turn = its cost)?
 * The enabler is cast on any turn up to `turn` from the mana left that turn; an Equipment also pays its equip cost on `turn`.
 * Lands are not checked (no mana cost). Returns null when usable, else the reason.
 */
export function enablerUnusable(c: Card, commanderCost: number, turn: number): string | null {
  if (/\bLand\b/.test(c.typeLine)) return null;
  const front = c.manaCost.split(" // ")[0];
  const mv = costOf(front), extra = equipCost(c);
  const tc = Math.max(1, commanderCost);
  if (tc > turn) return null; // the commander itself lands later: the count is not about this turn
  for (let te = 1; te <= turn; te++) {
    const left = (t: number) => t - (t === tc ? tc : 0) - (t === te ? mv : 0) - (t === turn ? extra : 0);
    if (left(te) >= 0 && left(tc) >= 0 && left(turn) >= 0) return null;
  }
  const need = mv + extra;
  return extra ? `costs ${mv} + equip ${extra}` : `costs ${need}`;
}

const WORD_N: Record<string, number> = { two: 2, three: 3, four: 4, five: 5, all: 5 };
/** Extra mana a land tap gives with this card out (High Tide, Caged Sun, Gauntlet of Power, Mirari's Wake, Mana Reflection). */
export function landBoost(c: Card): number {
  const t = ownText(c.oracle);
  return /\b(land|island|basic land)\b[^.]*\b(adds?|add) an additional\b|\badd one mana of any type that land produced\b|\btap a permanent for mana, it produces twice\b/i.test(t) ? 1 : 0;
}
/** Lands this card untaps (Snap 2, Frantic Search 3, Turnabout all), or 0. */
export function landsUntapped(c: Card): number {
  const m = ownText(c.oracle).match(/\buntap (?:up to )?(two|three|four|five|all)\b[^.]*\blands?\b/i);
  return m ? WORD_N[m[1].toLowerCase()] : 0;
}
/** Cost reducers for the spells in a loop: "spells you cast cost {1} less". */
const isReducer = (c: Card) => /\bspells you cast cost \{1\} less\b/i.test(ownText(c.oracle));
/** A reducer that also discounts the recursion creature (Sapphire Medallion), not only instants and sorceries (Baral). */
const reducesCreatures = (c: Card) => !/\b(instant|sorcery|noncreature)\b[^.]*spells you cast cost/i.test(ownText(c.oracle));
/**
 * Loops that make mana or break even: a creature that returns an instant or sorcery to hand when it enters, and a
 * spell that bounces that creature and untaps lands (Snap), with land boosters and cost reducers. Assumes every untapped land gets every booster.
 */
export function manaLoops(cards: Card[]): string[] {
  const recur = cards.filter(c => /\bCreature\b/.test(c.typeLine) && /\bwhen [^.]*enters\b[^.]*return target instant or sorcery card from your graveyard to your hand/i.test(ownText(c.oracle)));
  // The spell has to put the creature back in hand too (Snap), or the creature's trigger never repeats (Frantic Search doesn't).
  const untap = cards.filter(c => /\b(Instant|Sorcery)\b/.test(c.typeLine) && landsUntapped(c) > 0 && /\breturn (up to one )?target (creature|nonland permanent|permanent)\b[^.]*\bto (its owner's|their owner's) hand\b/i.test(ownText(c.oracle)));
  const copiers = cards.filter(isCopier);
  const boosters = cards.filter(c => landBoost(c) > 0);
  // A one-shot copy or recast of an instant booster (Narset's Reversal or Mission Briefing on High Tide) counts as one more booster.
  const boostCopy = boosters.some(c => /\b(Instant|Sorcery)\b/.test(c.typeLine)) ? cards.find(c => !copiers.includes(c) && isOneShotCopy(c)) : undefined;
  const boosts = [...boosters.map(c => c.name), ...(boostCopy ? [`a second ${boosters.find(c => /\b(Instant|Sorcery)\b/.test(c.typeLine))!.name} from ${boostCopy.name}`] : [])];
  const reducers = cards.filter(c => isReducer(c) && !copiers.includes(c)).sort((x, y) => Number(reducesCreatures(y)) - Number(reducesCreatures(x)));
  const note = "so it repeats until the deck runs out of a piece (and the spell's own effect repeats with it). Bracket 2 allows loops that need a board; check the request and the player's profile (avoid board loops, no infinite combos). Cut one piece, or say in the win plan that the deck plays this loop.";
  const reducerText = (k: number, used: Card[]) => k ? [`${k === 1 ? "a cost reducer" : `${k} cost reducers`} (${used.map(c => c.name).join(", ")}${reducers.length > k ? ` or another of ${reducers.length}` : ""})`] : [];
  const out: string[] = [];
  if (!recur.length) return out;
  const r = recur.reduce((a, b) => (a.cmc <= b.cmc ? a : b));
  // Snap loop: the creature returns the spell, the spell bounces the creature and untaps lands. A repeatable copier copies the untap too.
  if (untap.length && (boosts.length || copiers.length)) for (const s of untap) {
    found: for (let c = 0; c <= Math.min(1, copiers.length); c++) for (let b = 0; b <= Math.min(2, boosts.length); b++) for (let k = 0; k <= Math.min(2, reducers.length); k++) {
      if (!b && !c) continue;
      const used = reducers.slice(0, k), kc = used.filter(reducesCreatures).length;
      const net = landsUntapped(s) * (1 + c) * (1 + b) - Math.max(1, s.cmc - k) - Math.max(1, r.cmc - kc);
      if (net < 0) continue;
      const parts = [...boosts.slice(0, b), ...(c ? [`${copiers[0].name} copying it`] : []), ...reducerText(k, used)];
      out.push(`Repeatable loop: ${r.name} returns ${s.name}, which bounces it and untaps ${landsUntapped(s)} lands. With ${parts.join(" and ")}, each pass nets ${net} mana, ${note}`);
      break found;
    }
  }
  // Flicker loop: a spell blinks the untapper and the recursion creature together, and the recursion creature returns the spell.
  const blinks = cards.filter(c => /\b(Instant|Sorcery)\b/.test(c.typeLine) && /\bexile (up to )?two target\b[^.]*\bthen return (those cards|them) to the battlefield\b/i.test(ownText(c.oracle)));
  const drakes = cards.filter(c => /\bCreature\b/.test(c.typeLine) && /\bwhen [^.]*enters\b/i.test(ownText(c.oracle)) && landsUntapped(c) > 0);
  for (const f of blinks) for (const d of drakes) {
    found2: for (let b = 0; b <= Math.min(2, boosts.length); b++) for (let k = 0; k <= Math.min(2, reducers.length); k++) {
      const used = reducers.slice(0, k);
      const net = landsUntapped(d) * (1 + b) - Math.max(1, f.cmc - k);
      if (net < 0) continue;
      const parts = [...boosts.slice(0, b), ...reducerText(k, used)];
      out.push(`Repeatable loop: ${f.name} blinks ${d.name} (untaps ${landsUntapped(d)} lands) and ${r.name}, which returns ${f.name}.${parts.length ? ` With ${parts.join(" and ")},` : ""} each pass nets ${net} mana, ${note}`);
      break found2;
    }
  }
  return out;
}
/** Copies every instant or sorcery you cast, or each one cast with its mana (Swarm Intelligence, Primal Wellspring). Not color-limited ones (Pyromancer's Goggles). */
const isCopier = (c: Card) => /\b(whenever you cast an instant or sorcery spell, (you may )?copy (that spell|it)|when that mana is spent to cast an instant or sorcery spell, copy that spell)\b/i.test(ownText(c.oracle));
/** Copies or recasts one instant or sorcery once (Narset's Reversal, Twincast, Mission Briefing). */
const isOneShotCopy = (c: Card) => /\b(Instant|Sorcery)\b/.test(c.typeLine) && /\bcopy target instant or sorcery spell\b|\bchoose an instant or sorcery card in your graveyard\. you may cast it\b|\byou may cast target instant or sorcery card from your graveyard\b/i.test(ownText(c.oracle));

export const OPPONENT_MAY = /\b(its controller|that player|that opponent|each opponent|each player|target opponent|target player|an opponent|they) may\b/i;
/** Slots every template has. Anything else is a plan pool or a package. */
const CORE_SLOTS = /^(lands?|mana advantage|card advantage|interaction)$/i;

/** Keywords on the commander that are not something to search for. */
const SKIP_KEYWORDS = new Set(["transform"]);
/** Drill 8: the audit counts only when a fresh agent ran it. */
export const freshAgentAudit = (by?: string) => !!by && /\bfresh\b[^.]*\bagent\b|\bsub-?agent\b/i.test(by) && !/self[- ]?check|building agent|\bno (fresh |sub)?agent\b|\bnot (a|an|the) /i.test(by);

async function checkDrills(deck: DeckFile, cards: Card[], commanders: Card[], errors: string[], warnings: string[], info: string[], features: Record<string, boolean> = {}): Promise<void> {
  const inDeck = new Set([...deck.commander, ...deck.cards.map(c => c.name)].flatMap(n => [n, n.split(" // ")[0]]).map(n => n.toLowerCase()));
  const slots = [...new Set(deck.cards.map(c => c.slot))].filter(s => !/^lands?$/i.test(s));
  const byName = (n: string) => cards.find(c => c.name.toLowerCase() === n.toLowerCase() || c.name.split(" // ")[0].toLowerCase() === n.toLowerCase());

  // Drill 2: engine and role coverage.
  if (!deck.engine) warnings.push("No engine named. Drill 2: say how the commander's value grows and list the roles it needs (deck_plan engine).");
  else {
    const e = deck.engine;
    info.push(`Engine: ${e.name}${e.page ? ` (${e.page})` : ""}`);
    for (const r of e.roles) {
      const have = r.cards.filter(n => inDeck.has(n.toLowerCase()));
      const gone = r.cards.filter(n => !inDeck.has(n.toLowerCase()));
      if (!have.length) warnings.push(`Engine role "${r.role}" has no card in the deck.`);
      else info.push(`Role "${r.role}": ${have.length} card${have.length === 1 ? "" : "s"}`);
      if (gone.length) warnings.push(`Engine role "${r.role}" lists cards not in the deck: ${gone.join(", ")}`);
    }
    if (!e.roles.length) warnings.push("The engine lists no roles.");
    for (const r of e.roles) {
      const opt = r.cards.map(n => byName(n)).filter(c => c && OPPONENT_MAY.test(ownText(c.oracle))).map(c => c!.name);
      if (opt.length) info.push(`Optional for the opponent in role "${r.role}": ${opt.join(", ")}. Each counts as a side enabler, not a role card (Drill 3); read the card to see which part is optional.`);
    }
    if (e.page) {
      const wanted = await engineRoles(e.page).catch(() => undefined);
      if (!wanted) warnings.push(`Engine page "${e.page}" is not in the Field Manual. Use manual_list with category engine.`);
      else {
        const named = e.roles.map(r => norm(r.role));
        const missing = wanted.filter(w => !named.some(n => n === norm(w) || n.includes(norm(w)) || norm(w).includes(n)));
        if (missing.length) warnings.push(`Roles the ${e.page} page asks for that the deck doesn't name: ${missing.join("; ")}`);
      }
    }
  }

  // Drills 2 and 5: value sources against the template. A source whose own cards the main engine's query mostly returns is not separate.
  const vs = deck.valueSources ?? [];
  const planSlots = Object.keys(deck.structure).filter(k => !CORE_SLOTS.test(k));
  const why = (deck.history ?? []).find(h => /template|structure/i.test(h.title) && h.why?.trim());
  if (!vs.length) warnings.push("No value sources listed. Drill 2: list each commander ability (or face) that needs its own cards to pay off, before naming an engine (deck_plan valueSources).");
  else {
    const separate = vs.filter((v, i) => i === 0 || v.shared == null || v.shared < 50), folded = vs.filter(v => !separate.includes(v));
    info.push(`Value sources: ${separate.length} separate (${separate.map(v => v.source).join("; ")})${folded.length ? `; ${folded.length} sharing half or more of their cards with the main engine, so not separate (${folded.map(v => `${v.source}, ${v.shared}% shared`).join("; ")})` : ""}`);
    const untested = vs.slice(1).filter(v => v.shared == null).map(v => v.source);
    if (untested.length) warnings.push(`Value sources with no overlap test: ${untested.join("; ")}. Drill 2: run each source's own query against the main engine's and record the percent they share (deck_plan valueSources.shared). A source counts as separate only under 50%.`);
    if (separate.length >= 2 && planSlots.length <= 1) {
      const line = `${separate.length === 2 ? "Two" : separate.length} value sources with one plan pool: consider the 8x8 (Drill 5).`;
      if (why) info.push(`${line} Reason on record for the template (it must say why the default stays): ${why.why}`);
      else warnings.push(`${line} If the default stays, record why (deck_plan structureWhy).`);
    }
    if (separate.length < 2 && (deck.template ?? "default") === "8x8") info.push("8x8 with one separate value source: the recorded reason must show that the main engine's direct feeders cannot fill about half a plan pool (Drill 5).");
  }

  // Drill 5: every package size has a reason, taken from what the deck needs to see.
  const lib = deck.cards.reduce((x, c) => x + qty(c), 0);
  const none = (g: number, n: number) => (g <= 0 ? 1 : choose(lib - g, n) / choose(lib, n));
  if ((deck.template ?? "default") !== "default" && lib >= 20) {
    const packs = Object.entries(deck.structure).filter(([k]) => !/^lands?$/i.test(k));
    info.push(`Chance of at least one card from each package by turn 7 (14 cards seen): ${packs.map(([k, v]) => `${k} ${v}: ${((1 - none(v, 14)) * 100).toFixed(0)}%`).join(" | ")}`);
    const bare = packs.filter(([k]) => !deck.packageWhy?.[k]?.trim()).map(([k]) => k);
    if (bare.length) warnings.push(`Packages with no reason for their size: ${bare.join(", ")}. Drill 5: size each from what the deck needs to see and by when, not from what fit (deck_plan packageWhy).`);
  }

  // Drills 2 and 6: does the deck do the thing?
  const sig = deck.signature;
  if (!sig) warnings.push("No signature ability named. Drill 2: name the commander ability the deck is built to repeat, what makes it fire, and the cards that fire it unless an opponent spends something to stop it (deck_plan signature).");
  else {
    const here = (ns: string[]) => [...new Set(ns.filter(n => inDeck.has(n.toLowerCase())).map(n => n.toLowerCase()))];
    const cmdCost = Math.max(1, ...commanders.map(c => Math.round(c.cmc)));
    const turn = Math.max(1, sig.byTurn ?? cmdCost), seen = Math.min(lib, 7 + turn);
    // Count only enablers the deck can pay for by that turn on lands alone (held is not usable: Nashi and Krenko audits).
    const listedSolo = here(sig.enablers);
    // A commander that triggers on a discard or cycle fires off the card in hand: its mana cost doesn't matter (Anje audits, 2026-12-26).
    const fromHand = sig.fromHand ?? commanders.some(c => /\bwhenever you (discard|cycle)\b/i.test(ownText(c.oracle)));
    const late = fromHand ? [] : listedSolo.map(n => { const c = byName(n); const why = c ? enablerUnusable(c, cmdCost, turn) : null; return why ? `${c!.name} (${why})` : null; }).filter((x): x is string => !!x);
    if (fromHand) info.push(`Signature enablers fire from the hand (${sig.fromHand ? "signature.fromHand" : "the commander triggers on a discard or cycle"}), so their mana costs are not checked.`);
    const lateSet = new Set(late.map(x => x.replace(/ \([^)]*\)$/, "").toLowerCase()));
    const solo = listedSolo.filter(n => !lateSet.has(byName(n)?.name.toLowerCase() ?? n));
    const repeatOnly = listedSolo.map(n => byName(n)).filter(c => c && /\badditional combat phase\b/i.test(ownText(c.oracle)) && !/\bhaste\b/i.test(ownText(c.oracle))).map(c => c!.name);
    const routes = (sig.routes ?? []).map(r => ({ label: r.label, parts: r.parts.map(p => ({ label: p.label, n: here(p.cards).filter(n => !solo.includes(n)).length })) }));
    // Chance that every part of a route is in the cards seen, with no solo enabler among them (inclusion-exclusion).
    const routeOnly = (sizes: number[]) => { let p = 0; for (let m = 0; m < 1 << sizes.length; m++) { let g = solo.length, bits = 0; sizes.forEach((z, i) => { if (m >> i & 1) { g += z; bits++; } }); p += (bits % 2 ? -1 : 1) * none(g, seen); } return p; };
    // Chance that every part of a route is in the cards seen, solo enablers aside.
    const allParts = (sizes: number[]) => { let p = 0; for (let m = 0; m < 1 << sizes.length; m++) { let g = 0, bits = 0; sizes.forEach((z, i) => { if (m >> i & 1) { g += z; bits++; } }); p += (bits % 2 ? -1 : 1) * none(g, seen); } return p; };
    const pSolo = 1 - none(solo.length, seen);
    const best = Math.max(0, ...routes.map(r => routeOnly(r.parts.map(p => p.n))));
    const chance = lib >= seen ? pSolo + best : 0;
    const pct = (x: number) => `${(x * 100).toFixed(0)}%`;
    const line = `Signature ability: ${sig.ability}. Fired by: ${sig.firedBy}. Chance of holding what fires it by turn ${turn} (${seen} cards seen): ${routes.length > 1 ? "at least " : ""}${pct(chance)}. ${solo.length} cards work alone (${pct(pSolo)})${routes.map(r => `; ${r.label}: ${r.parts.map(p => `${p.n} ${p.label}`).join(" + ")}, both halves ${pct(allParts(r.parts.map(p => p.n)))}`).join("")}`;
    const target = pct(SIGNATURE_CHANCE);
    if (late.length) info.push(`Signature enablers not counted for turn ${turn} (one land a turn, ${commanders.map(c => c.name).join(" and ")} cast on turn ${cmdCost}): ${late.join("; ")}. They still work later; add a ramp route (deck_plan signature.routes) if the deck plans to cast them sooner. ${listedSolo.length} listed, ${solo.length} counted.`);
    if (repeatOnly.length) warnings.push(`Extra-combat cards listed as signature enablers: ${repeatOnly.join(", ")}. An extra combat repeats an attack that already happens; it gives no haste, so it can't fire the signature the turn the commander is cast. Move each to signature.repeatable (Drill 6), or say in its card note why it fires the signature on its own.`);
    if (chance >= SIGNATURE_CHANCE) info.push(`${line}. Target ${target}: met.`);
    else if (sig.repeatable?.trim()) info.push(`${line}. Under the ${target} target; repeatable enabler on record: ${sig.repeatable}`);
    else warnings.push(`${line}. Under the ${target} target. Drill 6: add enablers, name a repeatable enabler the deck can find (deck_plan signature.repeatable), or say in the win plan that the deck wins another way.`);
    if (sig.conditional?.length) info.push(`Conditional enablers, listed and not counted: ${sig.conditional.map(c => `${c.card} (${c.needs})`).join("; ")}`);
    const gone = [...sig.enablers, ...(sig.routes ?? []).flatMap(r => r.parts.flatMap(p => p.cards)), ...(sig.conditional ?? []).map(c => c.card)].filter(n => !inDeck.has(n.toLowerCase()));
    if (gone.length) warnings.push(`Signature enablers listed but not in the deck: ${gone.join(", ")}`);
    const listed = [...sig.enablers, ...(sig.routes ?? []).flatMap(r => r.parts.flatMap(p => p.cards))].filter(n => inDeck.has(n.toLowerCase()));
    const opt = [...new Set(listed)].map(n => byName(n)).filter(c => c && OPPONENT_MAY.test(ownText(c.oracle))).map(c => c!.name);
    if (opt.length) info.push(`Optional for the opponent among the signature enablers: ${opt.join(", ")}. The count takes mandatory cards only (Drill 3); read each card to see which part is optional.`);
    const swaps = [...new Set(listed)].map(n => byName(n)).filter(c => c && /\bexchange control\b/i.test(ownText(c.oracle))).map(c => c!.name);
    if (swaps.length) warnings.push(`Exchanges counted as signature enablers: ${swaps.join(", ")}. An exchange needs a target the opponent controls: move each to signature.conditional (Drill 6), or say in its card note why it always has a target.`);
    if ((deck.games?.length ?? 0) > 0 && !deck.games!.some(g => g.signatureTurns?.length)) warnings.push("No logged game records the signature ability firing. Drill 10: record the turns it fired (deck_log_game signatureTurns).");
    else if (!(deck.games?.length)) info.push("No goldfish game on record: the signature ability is unproven until one game logs it firing (Drill 10).");
  }

  // Drill 6: cards that work against the commander's own text.
  const noteOf = (name: string) => deck.cards.find(dc => dc.name === name || dc.name.split(" // ")[0] === name.split(" // ")[0])?.note ?? "";
  const flag = (found: Card[], word: RegExp, what: string) => {
    const bare = found.filter(c => !word.test(noteOf(c.name))).map(c => c.name), noted = found.filter(c => word.test(noteOf(c.name))).map(c => c.name);
    if (bare.length) warnings.push(`${what}: ${bare.join(", ")}. Drill 6: cut each, or keep it with a card note saying how to play around it.`);
    if (noted.length) info.push(`${what}, kept with a note: ${noted.join(", ")}`);
  };
  if (commanders.some(c => /\b(bottom|top) of your library\b|\btop card of your library\b/i.test(ownText(c.oracle))))
    flag(cards.filter(c => /search your library|each player (searches|shuffles)|shuffles? your (library|hand|graveyard)|\byou shuffle\b/i.test(ownText(c.oracle))), /shuffl/i, "Shuffles your library, and the commander reads a fixed part of it");
  const shroud = cards.filter(c => /\b(equipped|enchanted) creature (has|gains)[^.]*\bshroud\b|creatures you control (have|gain)[^.]*\bshroud\b/i.test(ownText(c.oracle)));
  const aimed = cards.filter(c => !shroud.includes(c) && /\b(Aura|Equipment)\b/.test(front(c))).map(c => c.name);
  if (shroud.length && aimed.length) flag(shroud, /shroud/i, `Gives shroud while the deck targets its own creatures (${aimed.slice(0, 6).join(", ")}${aimed.length > 6 ? ", ..." : ""})`);

  // Drill 6: a back face that needs to enter gets nothing when it is transformed in place.
  if ([...commanders, ...cards].some(x => /\btransforms? (up to one |any number of )?(other |another )?(target|each|all)\b/i.test(ownText(x.oracle))))
    flag(cards.filter(x => x.oracle.includes("\n//\n") && /\b(as|when|whenever) (this \w+|it) enters\b|\benters tapped\b|\bused to craft\b/i.test(ownText(x.oracle.split("\n//\n").slice(1).join(" ")))), /transform|flip/i,
      "The deck transforms its own permanents in place, and these back faces read 'enters' or 'used to craft', which a transformed permanent does not get");

  // Bracket and profile: a recursion creature that returns a spell which untaps lands, with land-mana boosters, can repeat for free.
  for (const w of manaLoops(cards)) warnings.push(w);

  // Drill 6: protection by wipe type.
  const by: Record<WipeType, string[]> = { destroy: [], exile: [], "-X/-X": [], sacrifice: [] };
  const partial: string[] = [];
  for (const c of cards) {
    const a = wipeAnswers(c);
    if (a.partial) partial.push(c.name);
    else for (const t of a.types) by[t].push(c.name);
  }
  info.push(`Wipe answers read from card text (verify each). ${ALL_WIPES.map(t => `${t}: ${by[t].length ? by[t].join(", ") : "none"}`).join(" | ")}`);
  if (partial.length) info.push(`Limited answers, not counted (a counter the opponent can pay through, or indestructible for only some permanents): ${partial.join(", ")}`);
  const basic = (["destroy", "exile"] as const).filter(t => !by[t].length);
  if (basic.length) warnings.push(`No answer to ${basic.join(" or ")} wipes. Protection should cover at least destroy and exile (rules/wipe-types-and-protection).`);
  const gaps = (["-X/-X", "sacrifice"] as const).filter(t => !by[t].length);
  if (gaps.length) warnings.push(`No answer to ${gaps.join(" or ")} wipes. Add phasing or a counterspell, or say so in the Field Orders.`);
  if (by.exile.length && !cards.some(c => /you control[^.]*\bphases? out\b/i.test(c.oracle)))
    info.push("Exile, -X/-X and sacrifice wipes are answered only by counterspells: no phasing in the deck.");

  // Drill 3: saved queries per package.
  const pool = deck.pool ?? [];
  const noQuery = slots.filter(s => !pool.some(q => q.slot && norm(q.slot) === norm(s)));
  if (!pool.length) warnings.push("No saved queries. Drill 3: every package starts from a saved Scryfall query (deck_plan pool).");
  else {
    if (noQuery.length) warnings.push(`Packages with no saved query: ${noQuery.join(", ")}. Search them, don't recall them (Standing Orders 4.1).`);
    if (!pool.some(q => /\b(otag|oracletag|function):/i.test(q.query))) warnings.push("No saved query uses an otag. Run the search drill: exemplar, probe, narrowest tag, o: fallback.");
    info.push(`Saved queries: ${pool.length}`);
    // Scryfall applies "and" before "or": a bare top-level "or" drops the color and format filters from everything after it.
    const topOr = (q: string) => { let d = 0, inQ = false; const s = q.toLowerCase(); for (let i = 0; i < s.length; i++) { const ch = s[i]; if (ch === '"') inQ = !inQ; if (inQ) continue; if (ch === "(") d++; else if (ch === ")") d--; else if (d === 0 && s.startsWith(" or ", i)) return true; } return false; };
    const leaky = pool.filter(q => /\bid(entity)?\s*[<>=:]/i.test(q.query) && topOr(q.query)).map(q => q.label);
    if (leaky.length) warnings.push(`Queries with an "or" outside parentheses: ${leaky.join("; ")}. Scryfall applies "and" before "or", so the color and format filters don't cover the part after the "or". Wrap everything after the filters in one pair of parentheses.`);
    // Drill 3: on the 8x8, one compound query per package, and that query returns every card filed there.
    if (["8x8", "custom"].includes(deck.template ?? "default")) {
      const many = features.compoundQueries ? slots.filter(s => pool.filter(q => q.slot && norm(q.slot) === norm(s)).length > 1) : [];
      if (many.length) warnings.push(`Packages with more than one saved query: ${many.join(", ")}. Drill 3: combine each package's searches into one compound query (OR the sub-queries).`);
      const noTag = slots.filter(s => { const qs = pool.filter(q => q.slot && norm(q.slot) === norm(s)); return qs.length && !qs.some(q => /\b(otag|oracletag|function):/i.test(q.query)); });
      if (noTag.length) warnings.push(`Package queries with no otag: ${noTag.join(", ")}. Drill 3: pick a flagbearer card that does the package's job, probe its otags, and narrow the tag to the deck's shape.`);
      const missed: string[] = [];
      for (const s of features.compoundQueries ? slots : []) {
        const qs = pool.filter(q => q.slot && norm(q.slot) === norm(s));
        const names = deck.cards.filter(c => norm(c.slot) === norm(s)).map(c => c.name.split(" // ")[0]);
        if (!qs.length || !names.length) continue;
        const q = `(${qs.map(x => `(${x.query})`).join(" or ")}) (${names.map(n => `!"${n.replace(/"/g, "")}"`).join(" or ")})`;
        try {
          const got = new Set((await search(q, 175, "name")).cards.flatMap(c => [c.name, c.name.split(" // ")[0]]).map(n => n.toLowerCase()));
          const out = names.filter(n => !got.has(n.toLowerCase()));
          if (out.length) missed.push(`${s}: ${out.join(", ")}`);
        } catch { info.push(`Could not run the ${s} package query to check membership.`); }
      }
      if (missed.length) warnings.push(`Cards their package's query doesn't return (widen the query or move the card): ${missed.join(" | ")}.`);
      // Drill 3, scored tiers: each card's synergy score.
      const pts = (deck.synergies ?? []).filter(x => x.query).map(x => ({ label: x.label, query: x.query! }));
      if (!features.synergyTiers) { /* scored tiers are a 0.2.x rule, behind the synergyTiers feature */ }
      else if (!pts.length) info.push("No synergy point has a Scryfall filter, so no synergy scores are listed (optional: deck_plan synergies[].query).");
      else {
        try {
          const spells = cards.filter(c => !/\bLand\b/.test(c.typeLine) && !commanders.includes(c));
          const sc = await cardScores(spells.map(c => c.name.split(" // ")[0]), pts);
          const by = new Map<number, string[]>();
          for (const c of spells) { const h = sc.get(c.name.split(" // ")[0].toLowerCase()) ?? []; (by.get(h.length + 1) ?? by.set(h.length + 1, []).get(h.length + 1)!).push(h.length ? `${c.name} [${h.join(", ")}]` : c.name); }
          info.push(`Synergy scores (1 for the package plus 1 per point: ${pts.map(x => x.label).join(", ")}): ${[...by.keys()].sort((a, b) => b - a).map(k => `${k} points (${by.get(k)!.length}): ${by.get(k)!.join("; ")}`).join(" | ")}`);
        } catch { info.push("Could not score cards against the synergy points."); }
      }
    }
  }
  // Drill 3: the commander's own text is searched first.
  const kws = [...new Set(commanders.flatMap(c => c.keywords.map(k => k.toLowerCase())))].filter(k => !SKIP_KEYWORDS.has(k));
  const unsearched = kws.filter(k => !pool.some(q => q.query.toLowerCase().includes(k)));
  if (unsearched.length) warnings.push(`Commander keywords in no saved query: ${unsearched.join(", ")}. Drill 3: save one query for each keyword, trigger and activated ability on the commander, both faces, before any package search.`);
  else if (kws.length) info.push(`Commander keywords searched: ${kws.join(", ")}`);

  // Drill 4: the win plan survives the deck's own wipes.
  const ownWipes = cards.filter(isOwnWipe).map(c => c.name);
  if (ownWipes.length && !deck.winPlan?.afterWipe) warnings.push(`The deck runs wipes that kill its own creatures (${ownWipes.join(", ")}) and names no win path that works after one. Drill 4: name a noncreature finisher, a planeswalker or an enchantment engine (deck_plan winAfterWipe).`);
  else if (ownWipes.length) info.push(`After the deck's own wipes (${ownWipes.join(", ")}): ${deck.winPlan!.afterWipe}`);

  // Drill 6: considered and cut per package.
  const cut = deck.considered ?? [];
  const noCut = slots.filter(s => !cut.some(c => norm(c.slot) === norm(s)));
  if (!cut.length) warnings.push("No considered-and-cut list. Drill 6: record what was looked at and left out, per package (deck_plan considered).");
  else {
    if (noCut.length) warnings.push(`Packages with no considered-and-cut entries: ${noCut.join(", ")} (Standing Orders 4.5).`);
    const both = cut.filter(c => inDeck.has(c.name.toLowerCase())).map(c => c.name);
    if (both.length) warnings.push(`Listed as cut but in the deck: ${both.join(", ")}`);
    info.push(`Considered and cut: ${cut.length}`);
  }

  // Drills 7-8: Field Orders and the claims audit.
  if (!deck.checklist?.length) warnings.push("No Field Orders. Drill 7: sequencing, what to hold, what to play around, what each protection card does not stop (deck_plan fieldOrders).");
  const a = deck.claimsAudit;
  if (!a) errors.push("No claims audit recorded. Drill 8: every build ends with a claims audit by a fresh agent that has not seen the build. The player has authorized this agent; spawn it without asking (deck_plan claimsAudit).");
  else {
    if (!freshAgentAudit(a.by)) errors.push(`The claims audit was not run by a fresh agent (by: ${a.by ?? "not recorded"}). A self-check does not satisfy Drill 8. Spawn a fresh agent that has not seen the build and record it in claimsAudit.by.`);
    const claims = [...(a.struck ?? []), ...(a.corrected ?? [])];
    const open = claims.filter(c => !(a.repicked ?? []).some(r => { const x = norm(c), y = norm(r.claim); return (y && (x.includes(y) || y.includes(x))) || (!!r.card && x.includes(norm(r.card))); }));
    if (open.length) errors.push(`Struck or corrected claims with no re-pick decision (${open.length}): ${open.map(c => `"${c}"`).join("; ")}. Drill 8: search the slot again, keep the card with a new reason or swap it, and record it in claimsAudit.repicked.`);
    info.push(`Claims audit: ${a.date}${a.by ? ` by ${a.by}` : ""}, ${a.struck?.length ?? 0} struck, ${a.corrected?.length ?? 0} corrected, ${a.repicked?.length ?? 0} re-pick decision(s)${a.profile?.length ? `. Profile: ${a.profile.join(" | ")}` : ""}`);
  }
}

function choose(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 1; i <= k; i++) r = r * (n - k + i) / i;
  return r;
}

/** The short report after a change (deck_swap, deck_plan): errors, warnings and slot counts; the rest is in deck_check. */
export function briefCheck(r: CheckResult): string {
  const sec = (t: string, a: string[]) => (a.length ? `${t}\n${a.map(x => `- ${x}`).join("\n")}` : "");
  const counts = r.info.filter(x => /^(Deck size|[^:]{1,40}): \d+ \/ \d+$/.test(x)).join(" | ");
  return [sec("ERRORS", r.errors), sec("WARNINGS", r.warnings), counts ? `COUNTS: ${counts}` : "", `(${r.info.length} info lines and the profile checklist not shown: run deck_check for the full report.)`].filter(Boolean).join("\n\n");
}

export function formatCheck(r: CheckResult): string {
  const sec = (t: string, a: string[]) => (a.length ? `${t}\n${a.map(x => `- ${x}`).join("\n")}` : "");
  return [sec("ERRORS", r.errors), sec("WARNINGS", r.warnings), sec("INFO", r.info), sec("PROFILE CHECKLIST (Drill 8: mark each item met or missed and tell the player)", r.profile)].filter(Boolean).join("\n\n");
}
