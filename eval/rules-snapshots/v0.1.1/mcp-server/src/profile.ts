// Step 5: the player's preferred templates and requirements, saved once and reused for every deck.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { homedir } from "node:os";
import { join, dirname } from "node:path";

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

export async function loadProfile(): Promise<Profile> {
  try { return JSON.parse(await readFile(PROFILE_PATH, "utf8")); } catch { return {}; }
}

export async function saveProfile(p: Profile): Promise<void> {
  await mkdir(dirname(PROFILE_PATH), { recursive: true });
  await writeFile(PROFILE_PATH, JSON.stringify(p, null, 2) + "\n", "utf8");
}

/** The structure the player saved, or undefined. An empty object counts as unset. */
export function playerStructure(p: Profile): Record<string, number> | undefined {
  return p.structure && Object.keys(p.structure).length ? p.structure : undefined;
}

export function describeProfile(p: Profile): string {
  const s = playerStructure(p);
  return [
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
