// One-way content build step: copies the Standing Orders and the Field Manual from the repo into this
// package's data/ directory and writes data/index.json. This is the only code that reads the repo; the
// server reads data/ and has no way to write to it.
//
// ALLOWLIST, NOT BLOCKLIST. Only the entries named below are copied. A new file in the repo root, in
// eval/, raw/ or anywhere else is not published until someone adds it here on purpose. test/smoke.mjs
// keeps its own copy of the allowlist and fails if a synced page falls outside it.
//
// Not copied: field-manual/SCHEMA.md and field-manual/log.md (maintainer documents), eval/ and raw/
// (personal deck state, game logs, raw sources), CLAUDE.md and DESIGN.md (maintainer documents).

import { promises as fs } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PACKAGE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPO_ROOT = path.resolve(PACKAGE_ROOT, "..");
const DATA_DIR = path.join(PACKAGE_ROOT, "data");
const CONTENT_DIR = path.join(DATA_DIR, "content");

/** Single files: [path in repo, page id, category]. */
const FILES = [
  ["RULES.md", "RULES", "orders"],
  ["field-manual/index.md", "index", "index"],
];
/** Folders of pages: [folder in repo, category]. Every .md file directly inside is a page. */
const FOLDERS = [
  ["field-manual/drills", "drill"],
  ["field-manual/rules", "rule"],
  ["field-manual/roles", "role"],
  ["field-manual/engines", "engine"],
  ["field-manual/templates", "template"],
  ["field-manual/intel", "intel"],
];

const title = (text, fallback) => text.match(/^#\s+(.+?)\s*$/m)?.[1].trim() ?? fallback;

function description(text) {
  let sawHeading = false;
  const out = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (line.startsWith("#")) { if (out.length) break; sawHeading = true; continue; }
    if (!sawHeading) continue;
    if (!line) { if (out.length) break; continue; }
    out.push(line);
  }
  const plain = out.join(" ").replace(/[*_`]/g, "");
  return plain.length > 240 ? plain.slice(0, 237) + "..." : plain;
}

async function add(pages, sourcePath, id, category) {
  const text = (await fs.readFile(path.join(REPO_ROOT, sourcePath), "utf8")).replace(/\r\n/g, "\n");
  const dest = path.join(CONTENT_DIR, `${id}.md`);
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await fs.writeFile(dest, text, "utf8");
  pages.push({ id, title: title(text, id), category, sourcePath, description: description(text), wordCount: text.match(/\S+/g)?.length ?? 0 });
}

await fs.rm(DATA_DIR, { recursive: true, force: true });
await fs.mkdir(CONTENT_DIR, { recursive: true });
const pages = [];
for (const [sourcePath, id, category] of FILES) await add(pages, sourcePath, id, category);
for (const [folder, category] of FOLDERS) {
  const names = (await fs.readdir(path.join(REPO_ROOT, folder), { withFileTypes: true }))
    .filter(e => e.isFile() && e.name.toLowerCase().endsWith(".md")).map(e => e.name).sort();
  for (const name of names) await add(pages, `${folder}/${name}`, `${path.basename(folder)}/${name.replace(/\.md$/i, "")}`, category);
}
pages.sort((a, b) => a.id.localeCompare(b.id));
// Version stamp: the package version plus a hash of every synced page, so a deck file can name the exact
// rules it was built under even when someone forgot to bump the version.
const hash = createHash("sha256");
for (const p of pages) hash.update(p.id + "\n" + await fs.readFile(path.join(CONTENT_DIR, `${p.id}.md`), "utf8") + "\n");
const { version } = JSON.parse(await fs.readFile(path.join(PACKAGE_ROOT, "package.json"), "utf8"));
const contentHash = hash.digest("hex").slice(0, 12);
await fs.writeFile(path.join(DATA_DIR, "index.json"), JSON.stringify({ generatedAt: new Date().toISOString(), version, contentHash, pageCount: pages.length, pages }, null, 2) + "\n", "utf8");
console.log(`Synced ${pages.length} pages into data/ (version ${version}, content ${contentHash}).`);
