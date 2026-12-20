// Knowledge half, read-only: the Standing Orders and the Field Manual as bundled into data/ by
// scripts/sync-content.mjs. Nothing in src/ writes to data/, and nothing here reads the repo itself.
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { loadProfile, resolveFeatures } from "./profile.js";

const DATA_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "data");

export type Category = "orders" | "index" | "drill" | "rule" | "role" | "engine" | "template" | "intel";
export const CATEGORIES = ["orders", "index", "drill", "rule", "role", "engine", "template", "intel"] as const;

export interface PageMeta { id: string; title: string; category: Category; sourcePath: string; description: string; wordCount: number }
interface Manifest { generatedAt: string; version?: string; contentHash?: string; pageCount: number; pages: PageMeta[] }

let manifest: Manifest | undefined;
const texts = new Map<string, string>();

async function loadManifest(): Promise<Manifest> {
  if (manifest) return manifest;
  try {
    manifest = JSON.parse(await readFile(join(DATA_DIR, "index.json"), "utf8")) as Manifest;
  } catch {
    throw new Error(`No content bundle in ${DATA_DIR}. Run "npm run build" in mcp-server/ (it runs sync-content first).`);
  }
  return manifest;
}

/** The rules version this server serves: package version plus a hash of the synced content. */
export async function buildStamp(): Promise<{ version: string; content: string }> {
  const m = await loadManifest();
  return { version: m.version ?? "unknown", content: m.contentHash ?? "unknown" };
}

export async function listPages(category?: Category): Promise<PageMeta[]> {
  const { pages } = await loadManifest();
  return category ? pages.filter(p => p.category === category) : pages;
}

/** Accepts "rules/wipe-types-and-protection", with or without ".md" or a leading "field-manual/". */
export async function pageMeta(id: string): Promise<PageMeta | undefined> {
  const want = id.trim().replace(/\\/g, "/").replace(/^field-manual\//, "").replace(/\.md$/i, "");
  return (await loadManifest()).pages.find(p => p.id.toLowerCase() === want.toLowerCase());
}

/** Drop text gated to features that are off (see FEATURES in profile.ts), and the markers themselves. */
export function gateText(t: string, features: Record<string, boolean>): string {
  return t.replace(/<!-- feature:(!?)([\w-]+) -->\n?([\s\S]*?)<!-- \/feature:\1\2 -->\n?/g,
    (_m, neg: string, name: string, body: string) => ((features[name] ?? false) !== (neg === "!")) ? body : "");
}

/** Page text with feature gates applied: the given features, or the personal profile's. */
export async function pageText(id: string, features?: Record<string, boolean>): Promise<string> {
  const meta = await pageMeta(id);
  if (!meta) throw new Error(`No page "${id}". Use manual_list to see the page ids.`);
  let t = texts.get(meta.id);
  if (t === undefined) { t = await readFile(join(DATA_DIR, "content", `${meta.id}.md`), "utf8"); texts.set(meta.id, t); }
  return gateText(t, features ?? resolveFeatures(await loadProfile()));
}

export interface SearchHit { id: string; title: string; category: Category; score: number; snippet: string }

/** Case-insensitive term count over title and body; title matches weigh five times as much. */
export async function searchPages(query: string, limit = 8): Promise<SearchHit[]> {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const hits: SearchHit[] = [];
  for (const meta of await listPages()) {
    const body = await pageText(meta.id), lower = body.toLowerCase(), titleLower = meta.title.toLowerCase();
    let score = 0, first = -1;
    for (const term of terms) {
      score += (titleLower.split(term).length - 1) * 5 + (lower.split(term).length - 1);
      const i = lower.indexOf(term);
      if (i >= 0 && (first < 0 || i < first)) first = i;
    }
    if (!score) continue;
    const start = Math.max(0, first - 80), end = Math.min(body.length, first + 200);
    hits.push({ id: meta.id, title: meta.title, category: meta.category, score, snippet: (start > 0 ? "..." : "") + body.slice(start, end).replace(/\s+/g, " ").trim() + (end < body.length ? "..." : "") });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}

export interface Drill { step: number; title: string; body: string; orders: string[]; read: string[] }

/** The Drills, parsed from section 10 of the Standing Orders: "### Drill N. Title", then "Orders:" and "Read:" lines. */
export async function drills(features?: Record<string, boolean>): Promise<Drill[]> {
  const rules = await pageText("RULES", features);
  const out: Drill[] = [];
  for (const part of rules.split(/^### Drill /m).slice(1)) {
    const head = part.match(/^(\d+)\.\s+(.+)\n/);
    if (!head) continue;
    const rest = part.slice(head[0].length).split(/^(?:## |---\s*$)/m)[0];
    const list = (label: string) => (rest.match(new RegExp(`^${label}:\\s*(.+)$`, "m"))?.[1] ?? "").split(",").map(s => s.trim()).filter(Boolean);
    out.push({ step: Number(head[1]), title: head[2].trim(), body: rest.replace(/^(Orders|Read):.*$/gm, "").trim(), orders: list("Orders"), read: list("Read") });
  }
  return out;
}

/** The text of one Standing Order: "4.3" is that numbered paragraph, "6" is the whole of section 6. */
export async function orderText(ref: string, features?: Record<string, boolean>): Promise<string | undefined> {
  const rules = await pageText("RULES", features);
  const esc = ref.replace(/\./g, "\\.");
  if (ref.includes(".")) return rules.match(new RegExp(`^${esc} [\\s\\S]*?(?=\\n\\s*\\n|$(?![\\s\\S]))`, "m"))?.[0].trim();
  const m = rules.match(new RegExp(`^## ${esc}\\. (.+)\\n([\\s\\S]*?)(?=^## |^---\\s*$)`, "m"));
  return m ? `${ref}. ${m[1].trim()}\n${m[2].trim()}` : undefined;
}

/** Role names from an engine page: the first column of the table under "## Roles the engine needs". */
export async function engineRoles(id: string): Promise<string[] | undefined> {
  const meta = await pageMeta(id.includes("/") ? id : `engines/${id}`);
  if (!meta || meta.category !== "engine") return undefined;
  const section = (await pageText(meta.id)).split(/^## Roles the engine needs\s*$/m)[1]?.split(/^## /m)[0];
  if (!section) return [];
  return section.split("\n").filter(l => l.trim().startsWith("|")).slice(2).map(l => l.split("|")[1].trim()).filter(Boolean);
}

const STOP = new Set("whenever where there their these those which under until other another control controls target player players creature creatures permanent permanents card cards spell spells would instead about equal number first second being cast casts costs mana enters battlefield legendary beginning owner hand library graveyard turn turns each".split(" "));

/** Rule and engine pages that share the most distinctive words with a card's text. A filter to read by, not a ruling. */
export async function pagesMatching(cardText: string, exclude: Set<string>, limit = 3): Promise<PageMeta[]> {
  const words = [...new Set(cardText.toLowerCase().match(/[a-z][a-z'-]{4,}/g) ?? [])].filter(w => !STOP.has(w));
  const scored: { meta: PageMeta; score: number }[] = [];
  for (const meta of await listPages()) {
    if ((meta.category !== "rule" && meta.category !== "engine") || exclude.has(meta.id)) continue;
    const lower = (await pageText(meta.id)).toLowerCase();
    const score = words.filter(w => lower.includes(w)).length;
    if (score >= 4) scored.push({ meta, score });
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map(s => s.meta);
}
