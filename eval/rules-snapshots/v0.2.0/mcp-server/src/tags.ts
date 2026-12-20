// Oracle tags (otags) from Scryfall's daily bulk file. Tagger has no public API; the bulk file is the supported route
// (https://scryfall.com/docs/api/bulk-data, oracle_tags). Cached on disk and refreshed when older than a week.
import { gunzipSync } from "node:zlib";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { UA } from "./scryfall.js";

const CACHE = fileURLToPath(new URL("../cache/oracle-tags.jsonl.gz", import.meta.url));
const MAX_AGE_MS = 7 * 24 * 3600 * 1000;

export interface TagInfo { slug: string; parents: string[]; weight?: string; count: number; description?: string }
let index: { byCard: Map<string, { id: string; weight?: string }[]>; tags: Map<string, { slug: string; parents: string[]; count: number; description?: string }> } | null = null;

async function download(): Promise<Buffer> {
  const head = { "User-Agent": UA, Accept: "application/json" };
  const list = await (await fetch("https://api.scryfall.com/bulk-data", { headers: head })).json();
  const entry = (list.data ?? []).find((b: any) => b.type === "oracle_tags");
  const url = entry?.jsonl_download_uri ?? entry?.download_uri;
  if (!url) throw new Error("Scryfall bulk data lists no oracle_tags file");
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`Oracle tags download failed: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await mkdir(fileURLToPath(new URL("../cache/", import.meta.url)), { recursive: true });
  await writeFile(CACHE, buf);
  return buf;
}

async function load() {
  if (index) return index;
  let buf: Buffer;
  try {
    const s = await stat(CACHE);
    buf = Date.now() - s.mtimeMs < MAX_AGE_MS ? await readFile(CACHE) : await download();
  } catch { buf = await download(); }
  const byCard = new Map<string, { id: string; weight?: string }[]>();
  const tags = new Map<string, { slug: string; parents: string[]; count: number; description?: string }>();
  for (const line of gunzipSync(buf).toString("utf8").split("\n")) {
    if (!line.trim()) continue;
    const o = JSON.parse(line);
    if (o.type && o.type !== "oracle") continue;
    tags.set(o.id, { slug: o.slug, parents: o.parent_ids ?? [], count: (o.taggings ?? []).length, description: o.description });
    for (const t of o.taggings ?? []) {
      const list = byCard.get(t.oracle_id) ?? [];
      list.push({ id: o.id, weight: t.weight });
      byCard.set(t.oracle_id, list);
    }
  }
  index = { byCard, tags };
  return index;
}

/** Every oracle tag on a card, with parent tags by slug and the number of cards each tag holds (all formats, all colors). */
export async function cardTags(oracleId: string): Promise<TagInfo[]> {
  const { byCard, tags } = await load();
  return (byCard.get(oracleId) ?? []).map(({ id, weight }) => {
    const t = tags.get(id)!;
    return { slug: t.slug, parents: t.parents.map(p => tags.get(p)?.slug ?? "?"), weight, count: t.count, description: t.description };
  }).sort((a, b) => a.count - b.count);
}
