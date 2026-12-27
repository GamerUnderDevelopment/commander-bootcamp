# CLAUDE.md: maintainer primer

Read at the start of every Claude Code session in this repo. This file is for
**you, the agent maintaining the repository**. It is distinct from
`RULES.md` (Standing Orders), which governs the deck-building agent the MCP
serves, and from `field-manual/`, which is that agent's knowledge.

Read in this order before doing any work:
1. `DESIGN.md`: decisions so far and the build order
2. `RULES.md`
3. `field-manual/index.md` and the last entries of `field-manual/log.md`
4. `eval/README.md` if the task touches the MCP's behavior

## What this repo is

Commander Bootcamp: an MCP server plus a knowledge base that teach Magic:
The Gathering players to build and command their own Commander decks. The
server lives in `mcp-server/` (moved in from `../mtg-deck-mcp` on 2026-12-06).
Build it with `npm ci && npm run build` in `mcp-server/`; `.mcp.json`
registers the build as the `mtg-deck` server.

The server reads a **copy** of `RULES.md` and `field-manual/`, made by
`npm run build`. After editing either, rebuild, run `npm run smoke-test`, and
restart the session so the running server picks the change up. A new
Field Manual folder is not served until it is added to the allowlist in
`mcp-server/scripts/sync-content.mjs` and in `mcp-server/test/smoke.mjs`.
`get_build_context` parses the Drills from `RULES.md` section 10: keep the
`### Drill N. Title`, `Orders:` and `Read:` lines in that shape.

## Non-negotiable rules

**Log every file change.** Any turn that edits the Field Manual adds a dated
entry to `field-manual/log.md`: what changed and why. Keep entries short; when
the log passes ~40 entries, roll the oldest into a dated summary paragraph.

**Verify card facts before writing them.** Use the `mtg-deck` MCP tools
(`card_lookup`, `card_rulings`, `scryfall_search`) for every card text, cost,
Game Changer status and rules interaction you put in the Field Manual. Never
write card text from memory.

**Verify otag names by probing.** Before a page names an `otag:`, run it
(`!"<exemplar>" otag:<tag>` must return the exemplar) and record the result
count and date.

**Strike unconfirmed claims.** If a rules claim or pattern doesn't hold up,
remove it. No "probably" notes.

**Cross-link both ways.** A new page links to related pages, and those pages
link back. Update `field-manual/index.md` (one line per page) whenever a page
is added.

**Pattern pages are search filters, not checklists.** Each states its status,
confirming instances, contrast cases, and what to check new material against.
A finding that neither fulfills nor breaks a pattern doesn't need a note.

**Every build ends with a fresh-agent claims audit.** Every build ends with a
claims audit by a fresh agent that has not seen the build. The player has
authorized this agent for every build; spawn it without asking. A self-check
does not satisfy Drill 8. `deck_check` reports a build without one as an
error.

Exception (player-approved 2026-12-26): test builds measured only by script
under `eval/METHODOLOGY.md` may skip the audit. Their notes.md must say
"Test only, not audited", they are never handed to the player as a deck, and
the missing-audit error in their `deck_check` is expected. Any test deck a
judge scores is audited first.

**Keep raw sources raw.** Files in `raw/` are never edited. Summaries and
extractions go in the Field Manual with a link back to the source.

**Personal data stays out of the public layer.** Deck state, game logs and
pod-specific notes live in deck files or `eval/`, not in `field-manual/`
pages that ship with the MCP.

## Eval discipline

Any change to `RULES.md`, the Drills, or the MCP's prompts should be followed
by a run on `eval/prompts/` and a score against `eval/README.md`'s rubric.
Record scores in `eval/baseline/scores.md` or a sibling file. Compare rules versions
the way `eval/README.md` "Comparing rules versions" says: held-out
commanders, two builds per version. Bump the mtg-deck version for any change
that alters how decks are built and snapshot it in `eval/rules-snapshots/`. The player keeps
the original claude.ai reference session open for side-by-side comparison;
when scores and the player's judgment disagree, fix the rubric.

## Commits

Commit or push only when the player asks.
