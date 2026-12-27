// Knowledge half of the server: read-only tools over the Standing Orders and the Field Manual.
// The Field Manual is changed in the repo, never through these tools.
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { CATEGORIES, listPages, pageMeta, pageText, searchPages, drills, orderText, pagesMatching } from "./content.js";
import { lookup, get, oneLine } from "./scryfall.js";
import { loadProfile, describeProfile, resolveFeatures } from "./profile.js";

const text = (t: string) => ({ content: [{ type: "text" as const, text: t }] });
const fail = (e: unknown) => ({ content: [{ type: "text" as const, text: `Error: ${e instanceof Error ? e.message : String(e)}` }], isError: true });
const readOnly = { readOnlyHint: true, destructiveHint: false, idempotentHint: true };

export const MODES = ["cadet", "officer"] as const;
export type Mode = (typeof MODES)[number];

/** The opening text for a session: the mode, the Standing Orders in full and the Field Manual index. */
export async function sessionBrief(mode: Mode = "cadet"): Promise<string> {
  return [
    `MODE: ${mode}`,
    mode === "cadet"
      ? "Cadet mode (Standing Orders 8.3): explain the reasoning behind each choice and invite the player to try the search drill themselves."
      : "Officer mode (Standing Orders 8.3): give orders, lists and checks only.",
    "Before each drill, call get_build_context with its number and the commander.",
    "---",
    await pageText("RULES"),
    "---",
    await pageText("index"),
  ].join("\n\n");
}

/** One drill with the Standing Orders it cites, the pages it names and the pages that match the commander. */
export async function buildContext(step: number, commander: string[] = [], profileName?: string, full = false): Promise<string> {
  const profile = await loadProfile(profileName);
  const features = resolveFeatures(profile);
  const all = await drills(features);
  const drill = all.find(d => d.step === step);
  if (!drill) throw new Error(`No Drill ${step}. Drills run from 1 to ${all.length}.`);
  const out: string[] = [`# Build context: Drill ${drill.step}. ${drill.title}`, drill.body];
  // Drills run in order, so what an earlier drill served is named here, not repeated (saves the builder's context).
  const earlier = full ? [] : all.filter(d => d.step < step);
  const servedOrders = new Set(earlier.flatMap(d => d.orders));
  const servedPages = new Set(earlier.flatMap(d => d.read));

  // The profile rides along with the first drill, so it arrives whether or not the agent asks for it.
  if (!full && step > 1) out.push(`## Player profile\n\nAs served with Drill 1 (reread it with player_profile; deck_check prints its checklist). It outranks the Field Manual (Standing Orders 2).`);
  else out.push(`## Player profile\n\nThe player's saved preferences. They outrank the Field Manual (Standing Orders 2); say so when a choice departs from one.\n\n${Object.keys(profile).length ? describeProfile(profile, profileName) : "No profile saved. Ask the player for bracket, mana profile and requirements, and save them with player_profile.\n" + describeProfile(profile)}`);

  const newOrders = drill.orders.filter(r => !servedOrders.has(r)), oldOrders = drill.orders.filter(r => servedOrders.has(r));
  const orders = (await Promise.all(newOrders.map(r => orderText(r, features)))).filter(Boolean) as string[];
  if (orders.length || oldOrders.length) out.push(`## Standing Orders that apply\n\n${orders.join("\n\n")}${oldOrders.length ? `${orders.length ? "\n\n" : ""}Also apply, served with an earlier drill: ${oldOrders.join(", ")}.` : ""}`);

  const included = new Set<string>();
  const page = async (id: string) => {
    const meta = await pageMeta(id);
    if (!meta) return `(Page "${id}" is named by this drill but is not in the Field Manual.)`;
    included.add(meta.id);
    return `<page id="${meta.id}">\n${(await pageText(meta.id, features)).trim()}\n</page>`;
  };
  const newReads = drill.read.filter(r => !servedPages.has(r)), oldReads = drill.read.filter(r => servedPages.has(r));
  oldReads.forEach(r => included.add(r));
  if (drill.read.length) out.push(`## Field Manual pages for this drill\n\n${(await Promise.all(newReads.map(page))).join("\n\n")}${oldReads.length ? `${newReads.length ? "\n\n" : ""}Also apply, served with an earlier drill (manual_page to reread): ${oldReads.join(", ")}.` : ""}`);

  if (commander.length) {
    const { cards, notFound } = await lookup(commander);
    const found = commander.map(n => get(cards, n)).filter(c => c !== undefined);
    if (found.length) {
      out.push(`## Commander (live card text)\n\n${found.map(oneLine).join("\n\n")}`);
      const matches = await pagesMatching(found.map(c => `${c.typeLine}\n${c.oracle}`).join("\n"), included);
      // Served in full up to Drill 3 (where the pool is built); later drills name them.
      if (matches.length && (full || step <= 3)) out.push(`## Pages that share wording with this commander\n\nMatched by words, so read them as candidates.\n\n${(await Promise.all(matches.map(m => page(m.id)))).join("\n\n")}`);
      else if (matches.length) { matches.forEach(m => included.add(m.id)); out.push(`## Pages that share wording with this commander\n\nServed in full with Drills 1-3 (manual_page to reread): ${matches.map(m => m.id).join(", ")}.`); }
    }
    if (notFound.length) out.push(`Commander not found on Scryfall: ${notFound.join(", ")}`);
  }

  const rest = (await listPages()).filter(p => !included.has(p.id) && p.category !== "orders" && p.category !== "index");
  if (rest.length && !full && step > 1) out.push(`## Other pages\n\n${rest.length} more pages, listed with Drill 1 (manual_list to see them again).`);
  else if (rest.length) out.push(`## Other pages (fetch with manual_page)\n\n${rest.map(p => `- ${p.id}: ${p.description || p.title}`).join("\n")}`);
  const next = all.find(d => d.step === step + 1);
  out.push(next ? `Next: Drill ${next.step}. ${next.title}` : "This is the last drill.");
  return out.join("\n\n");
}

export function registerKnowledge(server: McpServer): void {
  server.registerTool("get_build_context", {
    title: "Build context for a drill",
    description: "Call this before starting each drill, in order. Returns the drill's instructions, the Standing Orders it cites, the Field Manual pages it names in full, and, when a commander is given, its live card text and the rule and engine pages that match it. Drill 1 also carries the player's profile and the page list. Anything an earlier drill already served is named, not repeated: pass full: true to get it again (e.g. after skipping drills).",
    inputSchema: { step: z.number().int().min(1).max(11).describe("Drill number, 1-11"), commander: z.array(z.string()).max(2).optional().describe("Commander name(s)"), profile: z.string().optional().describe("The profile the deck is built under: omit for the player's own, 'default', or a saved name. Use the same one as deck_new"), full: z.boolean().optional().describe("Repeat everything earlier drills served (profile, Standing Orders, pages)") },
    annotations: readOnly,
  }, async ({ step, commander, profile, full }) => {
    try { return text(await buildContext(step, commander, profile, full)); } catch (e) { return fail(e); }
  });

  server.registerTool("manual_list", {
    title: "List Field Manual pages",
    description: "One line per page of the Standing Orders and the Field Manual: id, title and summary. Filter by category.",
    inputSchema: { category: z.enum(CATEGORIES).optional() },
    annotations: readOnly,
  }, async ({ category }) => {
    try {
      const pages = await listPages(category);
      return text(pages.length ? pages.map(p => `${p.id} [${p.category}] ${p.title}${p.description ? `: ${p.description}` : ""}`).join("\n") : "No pages.");
    } catch (e) { return fail(e); }
  });

  server.registerTool("manual_page", {
    title: "Read a Field Manual page",
    description: "Full text of one page by id, e.g. rules/wipe-types-and-protection, drills/search-drill, or RULES for the Standing Orders.",
    inputSchema: { id: z.string() },
    annotations: readOnly,
  }, async ({ id }) => {
    try { return text(await pageText(id)); } catch (e) { return fail(e); }
  });

  server.registerTool("manual_search", {
    title: "Search the Field Manual",
    description: "Find pages by words (a card name, a mechanic, a wipe type). Returns page ids with a snippet; read the page with manual_page.",
    inputSchema: { query: z.string(), limit: z.number().int().min(1).max(20).default(8) },
    annotations: readOnly,
  }, async ({ query, limit }) => {
    try {
      const hits = await searchPages(query, limit);
      return text(hits.length ? hits.map(h => `${h.id} [${h.category}] ${h.title}\n  ${h.snippet}`).join("\n\n") : "No pages match.");
    } catch (e) { return fail(e); }
  });

  server.registerResource("standing-orders", "bootcamp://standing-orders", { title: "Standing Orders and the Drills", mimeType: "text/markdown" },
    async (uri) => ({ contents: [{ uri: uri.href, text: await pageText("RULES") }] }));

  server.registerPrompt("start_session", {
    title: "Start a Bootcamp session",
    description: "Load the Standing Orders and the Field Manual index in cadet mode (teaching) or officer mode (orders only).",
    argsSchema: { mode: z.enum(MODES).optional().describe("cadet (default) or officer") },
  }, async ({ mode }) => ({
    messages: [{ role: "user", content: { type: "text", text: `${await sessionBrief(mode ?? "cadet")}\n\n---\nRead the Standing Orders above, then ask me what we're working on.` } }],
  }));
}
