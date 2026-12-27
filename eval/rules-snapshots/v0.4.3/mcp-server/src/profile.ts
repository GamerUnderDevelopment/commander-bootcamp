// Step 5: the player's preferred templates and requirements, saved once and reused for every deck.
// Profiles are chosen by name. "personal" (or no name) is the player's own file. "default" ships
// with the server and holds only rules-level rulings, for building for someone with no saved
// preferences. Any other name is a saved profile next to the personal one (profiles/<name>.json).
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { homedir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export interface Profile {
  name?: string;
  bracket?: number;
  /** Set only when the player gives numbers. Unset means the chosen template's numbers apply and may move for the curve. */
  structure?: Record<string, number>;
  exportFormat?: "archidekt" | "plain";
  /** Land philosophy (field-manual/drills/mana-base.md). Ask the player if unset. */
  manaProfile?: "cost" | "consistency" | "basics";
  /** Hard rules every deck must follow, e.g. "No Game Changers", "Historic mana rocks are fine". */
  requirements?: string[];
  /** Sheet look: CSS variable overrides and the top bar text. */
  sheet?: { palette?: Record<string, string>; topbar?: string };
  notes?: string[];
  /** Fewest lands a deck may run; the mana base drill may raise the count but not go below it. */
  landsMin?: number;
  /** Rules features switched on or off for this player (FEATURES). Unset ones take their default. */
  features?: Record<string, boolean>;
}

/** Rules features that can be switched per profile, so a rule can be tested on and off. RULES.md and the
 *  Field Manual mark gated text with <!-- feature:name --> ... <!-- /feature:name --> (shown when on) and
 *  <!-- feature:!name --> ... <!-- /feature:!name --> (shown when off). */
export const FEATURES: Record<string, { default: boolean; what: string }> = {
  // 0.4.0: the rules text is 0.1.1's; every later rule returns behind its own switch, off until a held-out test keeps it.
  jobTest: { default: false, what: "Drill 6: a card that doesn't do its package's job by the target turn is out, however many synergies it touches (advantage packages need more than one-for-one)" },
  jobTestMove: { default: false, what: "Drill 6, with jobTest: a card that fails its advantage package's job but does a plan package's job (signature, engine role, the outlet or cantrip the plan runs on) moves there instead of being cut" },
  compoundQueries: { default: false, what: "One compound Scryfall query per package, saved and checked by deck_check (organizes the sheet; off until a test shows it doesn't hurt picks)" },
  synergyTiers: { default: false, what: "package_tiers and deck_check's synergy-score line: score cards 1 per synergy point they match (0.2.x; ranked picks lost the Dina test)" },
  edhrecSafetyNet: { default: false, what: "edhrec_check: commander-specific EDHREC synergy flags strong cards a build left out, for review only (never adds cards, never lands)" },
  mvSecondPass: { default: false, what: "Read each package pool a second time sorted by mana value ascending, with the rising cost bar (rules text not yet restored in 0.4.0)" },
};

export function resolveFeatures(p: Profile): Record<string, boolean> {
  return Object.fromEntries(Object.entries(FEATURES).map(([k, f]) => [k, p.features?.[k] ?? f.default]));
}

export const PROFILE_PATH = process.env.MTG_DECK_PROFILE ?? join(homedir(), ".mtg-deck-mcp", "profile.json");
export const DEFAULT_PROFILE_PATH = process.env.MTG_DECK_DEFAULT_PROFILE ?? fileURLToPath(new URL("../profiles/default.json", import.meta.url));

/** Which file a profile name reads from. */
export function profilePath(name?: string): string {
  if (!name || name === "personal") return PROFILE_PATH;
  if (name === "default") return DEFAULT_PROFILE_PATH;
  if (!/^[a-z0-9][a-z0-9-]*$/i.test(name)) throw new Error(`Profile names use letters, digits and hyphens: "${name}"`);
  return join(dirname(PROFILE_PATH), "profiles", `${name}.json`);
}

/** The label a profile is described by. */
export function profileLabel(name?: string): string {
  return !name || name === "personal" ? "personal" : name;
}

export async function loadProfile(name?: string): Promise<Profile> {
  try { return JSON.parse(await readFile(profilePath(name), "utf8")); } catch { return {}; }
}

export async function saveProfile(p: Profile, name?: string): Promise<void> {
  const file = profilePath(name);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(p, null, 2) + "\n", "utf8");
}

/** The structure the player saved, or undefined. An empty object counts as unset. */
export function playerStructure(p: Profile): Record<string, number> | undefined {
  return p.structure && Object.keys(p.structure).length ? p.structure : undefined;
}

export function describeProfile(p: Profile, name?: string): string {
  const s = playerStructure(p);
  return [
    `Profile: ${profileLabel(name)}`,
    p.name ? `Player: ${p.name}` : "",
    `Bracket: ${p.bracket ?? "not set (default 2)"}`,
    s ? `Structure (set by the player): ${Object.entries(s).map(([k, v]) => `${k} ${v}`).join(" / ")}` : "Structure: not set (template default applies)",
    `Export format: ${p.exportFormat ?? "archidekt"}`,
    `Mana profile: ${p.manaProfile ?? "not set (ask the player: cost, consistency or basics)"}`,
    p.requirements?.length ? `Requirements:\n${p.requirements.map(r => `- ${r}`).join("\n")}` : "Requirements: none saved",
    `Land minimum: ${p.landsMin ?? "not set (the mana base drill's count applies)"}`,
    `Rules features: ${Object.entries(resolveFeatures(p)).map(([k, v]) => `${k} ${v ? "on" : "off"}`).join(", ")}`,
    p.sheet ? `Sheet: ${JSON.stringify(p.sheet)}` : "",
    p.notes?.length ? `Notes:\n${p.notes.map(r => `- ${r}`).join("\n")}` : "",
  ].filter(Boolean).join("\n");
}
