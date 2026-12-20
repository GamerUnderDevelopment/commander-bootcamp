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
    p.sheet ? `Sheet: ${JSON.stringify(p.sheet)}` : "",
    p.notes?.length ? `Notes:\n${p.notes.map(r => `- ${r}`).join("\n")}` : "",
  ].filter(Boolean).join("\n");
}
