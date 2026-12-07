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
existing server lives at `../mtg-deck-mcp` and is to be moved in (DESIGN.md,
build order step 3).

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

**Keep raw sources raw.** Files in `raw/` are never edited. Summaries and
extractions go in the Field Manual with a link back to the source.

**Personal data stays out of the public layer.** Deck state, game logs and
pod-specific notes live in deck files or `eval/`, not in `field-manual/`
pages that ship with the MCP.

## Eval discipline

Any change to `RULES.md`, the Drills, or the MCP's prompts should be followed
by a run on `eval/prompts/` and a score against `eval/README.md`'s rubric.
Record scores in `eval/baseline/scores.md` or a sibling file. The player keeps
the original claude.ai reference session open for side-by-side comparison;
when scores and the player's judgment disagree, fix the rubric.

## Commits

Commit or push only when the player asks.
