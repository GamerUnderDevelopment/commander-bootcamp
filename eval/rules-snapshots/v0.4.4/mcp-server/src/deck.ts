import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";

/** A deck file. Card text is never stored here; it is always fetched fresh from Scryfall. */
export interface DeckFile {
  name: string;
  commander: string[];
  bracket?: number;
  /** The player profile the deck is built under: "default", a saved name, or unset for the personal one. */
  profile?: string;
  /** The rules version that built the deck, stamped by deck_new: mtg-deck version and content hash. */
  builtWith?: { version: string; content: string; date: string; note?: string; features?: Record<string, boolean> };
  theme?: string;
  description?: string;
  /** Target counts per slot. "Lands" is required. The commander is counted separately. */
  structure: Record<string, number>;
  /** Step 2: what the commander rewards (triggers, keywords, card types). */
  synergyPoints?: string[];
  /** Step 3 and 4b: saved Scryfall queries that define the card pool. */
  pool?: { label: string; query: string; slot?: string }[];
  /** Drill 2: the engine shape and the cards that fill each role it needs. page is an engines/ page id. */
  engine?: { name: string; page?: string; roles: { role: string; cards: string[] }[] };
  /** Drill 5: which template the structure follows. Unset = default. With "8x8" or "custom" the slots are the deck's own packages. */
  template?: "default" | "8x8" | "custom";
  /** Drill 2: each commander ability (or face) that needs its own cards to pay off. */
  valueSources?: { source: string; needs: string; /** The saved query for this source's own cards. */ query?: string; /** Percent of that query's results the main engine's query also returns. 50 or more = not a separate source. */ shared?: number }[];
  /** Drill 5: why each package has its size, by slot name: what the deck needs to see and by when. */
  packageWhy?: Record<string, string>;
  /** Drill 2: the commander ability the deck is built to repeat, and the cards that make it happen without an opponent's consent.
   *  enablers = cards that fire it alone. routes = ways that need one card from each part (e.g. a permanent and a way to give it away). */
  signature?: { ability: string; firedBy: string; enablers: string[]; routes?: { label: string; parts: { label: string; cards: string[] }[] }[]; /** Enablers that need something the opponent may not have (an exchange needs a target on their board). Listed, not counted. */ conditional?: { card: string; needs: string }[]; /** The enablers fire from the hand, uncast (a discard or cycle trigger): their mana costs are not checked. Default: true when the commander says "whenever you discard" or "cycle". */ fromHand?: boolean; /** The turn the signature should have fired by. Default: the commander's mana value. */ byTurn?: number; /** A repeatable source the deck can find, when the count is under the floor. */ repeatable?: string };
  /** Drill 6: cards looked at and left out, per slot, with the reason. */
  considered?: { name: string; slot: string; why: string }[];
  /** Drill 8: the independent check of every rules claim on the Briefing and Field Orders. */
  claimsAudit?: {
    date: string;
    /** Who ran it. Drill 8 needs a fresh agent that has not seen the build; a self-check fails deck_check. */
    by?: string;
    struck?: string[];
    /** Claims the audit found overstated and rewrote. */
    corrected?: string[];
    /** One entry per struck or corrected claim: the slot was searched again and the card kept with a new reason, or swapped.
     *  "no card" = the claim was not any card's reason for being in the deck. */
    repicked?: { claim: string; card?: string; decision: "kept" | "swapped" | "no card"; reason: string }[];
    notes?: string;
    /** Each profile item, marked met or missed. */
    profile?: string[];
  };
  /** Step 4: how the deck ends the game. turn = the turn you expect to win from (4a). */
  winPlan?: { primary?: string; turn?: number; backup?: string; alternates?: string[]; pieces?: string[]; /** Drill 4: the win path that still works after the deck's own creature wipe. */ afterWipe?: string };
  /** Steps 10-11: game results and what they taught. */
  games?: { date: string; result: string; notes?: string; /** Turns on which the deck's own cards fired the signature ability. Empty = the game was won or lost off-plan. */ signatureTurns?: number[] }[];
  cards: DeckCard[];
  maybeboard?: { name: string; note?: string }[];
  history?: { date: string; title: string; why?: string; in?: string[]; out?: string[]; moved?: string[] }[];
  /** Pilot notes. Wrap words in **double asterisks** for bold. */
  checklist?: { title: string; items: string[] }[];
  /** Theme tags for the sheet: a case-insensitive, multiline regex tested against oracle text (field "o"),
   *  type line ("t"), name ("n") or type line + newline + oracle ("to"). minMv filters by mana value. */
  synergies?: { label: string; pattern: string; field?: "o" | "t" | "n" | "to"; minMv?: number; help?: string;
    /** Drill 3: the Scryfall filter for this synergy point, used by package_tiers and deck_check's synergy scores. */
    query?: string }[];
  /** CSS variable overrides for the sheet, e.g. { "or": "#33c3ff" }. */
  palette?: Record<string, string>;
  topbar?: string;
}

export interface DeckCard {
  name: string;
  slot: string;
  qty?: number;
  also?: string[];
  note?: string;
}

/** Earliest turn a game is expected to end, per the October 2025 Commander Brackets update. */
export const BRACKET_TURN_FLOOR: Record<number, number> = { 1: 9, 2: 8, 3: 6, 4: 4, 5: 1 };
export const BRACKET_NAME: Record<number, string> = { 1: "Exhibition", 2: "Core", 3: "Upgraded", 4: "Optimized", 5: "cEDH" };

export const DEFAULT_STRUCTURE = { Lands: 38, "Mana advantage": 10, "Card advantage": 10, Interaction: 15, Plan: 26 };
/** Drill 6: the chance of holding a signature enabler by the turn the commander lands, below which the deck's plan is called something else. */
export const SIGNATURE_CHANCE = 0.8;

export async function loadDeck(path: string): Promise<DeckFile> {
  const deck = JSON.parse(await readFile(path, "utf8")) as DeckFile;
  if (!deck.commander?.length) throw new Error("Deck file needs a commander array.");
  if (!Array.isArray(deck.cards)) throw new Error("Deck file needs a cards array.");
  deck.structure ??= { ...DEFAULT_STRUCTURE };
  return deck;
}

export async function saveDeck(path: string, deck: DeckFile): Promise<void> {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, JSON.stringify(deck, null, 2) + "\n", "utf8");
}

export const qty = (c: DeckCard) => c.qty ?? 1;

/** Games on record before a win turn stops being an estimate (Drill 4). */
export const TESTED_GAMES = 3;
/** "turn 8 (untested)" until enough games are logged with deck_log_game. */
export function turnLabel(deck: DeckFile): string {
  const t = deck.winPlan?.turn;
  if (t == null) return "";
  return `turn ${t}${(deck.games?.length ?? 0) >= TESTED_GAMES ? "" : " (untested)"}`;
}

export function allNames(deck: DeckFile): string[] {
  return [...deck.commander, ...deck.cards.map(c => c.name), ...(deck.maybeboard ?? []).map(m => m.name)];
}

export const BASICS = new Set(["Plains", "Island", "Swamp", "Mountain", "Forest", "Wastes"]);
