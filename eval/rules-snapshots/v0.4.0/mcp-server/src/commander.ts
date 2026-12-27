// Step 2: pull the synergy points out of a commander's text and suggest starting Scryfall queries.
import { type Card, oneLine, ownText } from "./scryfall.js";
import { scryfallUrl } from "./links.js";

const KEYWORDS = ["Flying","Deathtouch","Lifelink","Haste","Vigilance","Trample","Ward","Flash","Proliferate","Convoke","Cascade","Landfall","Seek out","Station","Food","Treasure","Clue","Blood","Energy","Experience","Mill","Surveil","Scry","Investigate","Venture","Initiative","Monarch","Sacrifice","Discard","Cycling","Equip","Aura","Saga","Vehicle","Spacecraft","Token","Counter","+1/+1 counter","Legendary","Historic","Artifact","Enchantment","Instant","Sorcery","Graveyard","Exile","Attack","Dies","Enters","Lifegain","Draw"];

export function commanderProfile(cards: Card[]): string {
  const identity = [...new Set(cards.flatMap(c => c.colorIdentity))];
  const id = [..."WUBRG"].filter(k => identity.includes(k)).join("") || "C";
  const oracle = cards.map(c => c.oracle).join("\n");
  // Reminder text is dropped so a keyword's reminder (extort's "Whenever you cast a spell") isn't listed as a trigger; repeats across faces are merged.
  const triggers = [...new Set([...ownText(oracle).matchAll(/(Whenever|When|At the beginning of)[^,.]*[,.]/g)].map(m => m[0].replace(/[,.]$/, "")))];
  const statics = oracle.split("\n").filter(l => /^(As long as|Each|Other|Creatures you control|Spells you cast|You may|If)/.test(l));
  // Face names prefix each face's text ("Name: text"); strip them so they don't read as abilities. Loyalty abilities count.
  const faceNames = cards.flatMap(c => c.faces.map(f => f.name));
  const activated = oracle.split("\n").map(l => { const n = faceNames.find(x => l.startsWith(x + ": ")); return n ? l.slice(n.length + 2) : l; }).filter(l => /^[^—]*:\s/.test(l) && !/^\(/.test(l));
  const words = KEYWORDS.filter(k => new RegExp(`\\b${k.replace(/[+/]/g, "\\$&")}`, "i").test(oracle + " " + cards.map(c => c.typeLine).join(" ")));
  const base = `id<=${id} f:commander`;
  const q: { label: string; query: string }[] = [];
  // Drill 3: one query for each real keyword on the commander, both faces, before anything else.
  for (const k of [...new Set(cards.flatMap(c => c.keywords))].filter(k => k.toLowerCase() !== "transform"))
    q.push({ label: `Commander keyword: ${k}`, query: `${base} (keyword:"${k.toLowerCase()}" or o:"${k.toLowerCase()}")` });
  for (const t of triggers.slice(0, 6)) {
    // Keep the words verbatim so Scryfall's phrase match works; drop leading pronouns and stop before "you".
    let w = t.replace(/^(Whenever|When|At the beginning of)\s+/i, "").replace(/^((you|another|other|a|an|one or more|each)\s+)+/i, "").toLowerCase().split(/\s+/).slice(0, 3);
    if (w.length === 3 && /^you/.test(w[2])) w = w.slice(0, 2);
    const core = w.join(" ");
    if (core) q.push({ label: `Feeds: ${t}`, query: `${base} o:"${core}"` });
  }
  for (const w of words.filter(w => !cards.some(c => c.keywords.some(k => k.toLowerCase() === w.toLowerCase()))).slice(0, 6)) q.push({ label: `Theme word: ${w}`, query: `${base} (o:"${w.toLowerCase()}" or t:"${w.toLowerCase()}")` });
  q.push({ label: "Copies or doubles triggers", query: `${base} (o:"triggers an additional time" or o:"copy target triggered ability")` });
  q.push({ label: "Protects the commander", query: `${base} (o:hexproof or o:indestructible or o:"phase out") o:"creature you control"` });
  return [
    cards.map(oneLine).join("\n\n"),
    `Color identity: ${id}`,
    triggers.length ? `Triggers:\n${triggers.map(t => `- ${t}`).join("\n")}` : "Triggers: none",
    statics.length ? `Static effects:\n${statics.map(t => `- ${t}`).join("\n")}` : "",
    activated.length ? `Activated abilities:\n${activated.map(t => `- ${t}`).join("\n")}` : "",
    `Keywords and themes spotted: ${words.join(", ") || "none"}`,
    `Starter pool queries (refine them; add -is:gamechanger for Bracket 1-2):\n${q.map(x => `- ${x.label}\n  ${x.query}\n  ${scryfallUrl(x.query)}`).join("\n")}`,
    "Next: save one query for each keyword, trigger and activated ability above with deck_plan (pool) before any package search (Drill 3), then write the synergy points in your own words. The theme words are a heuristic, not a ruling.",
  ].filter(Boolean).join("\n\n");
}
