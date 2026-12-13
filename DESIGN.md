# Commander Bootcamp: design decisions

Written 2026-12-06 at the end of the claude.ai session that built the Picard
and Locutus decks, as a handoff to Claude Code. Every decision here was made
with the player (Cody). Change them deliberately, and log why.

## What this project is

**A bootcamp that teaches players to be the commander of their deck.** The
double meaning is the point: the format is Commander, and the player should
come out able to command their own deck.

It is not "an agent that builds decks for you." The agent builds *with* the
player and shows its work, so the player learns:

- how to find cards (Scryfall search, otags, exemplar cards)
- why each card is in the deck, and what it does not do
- how to read their own playtests and real games

## Where learning happens: before and after games, never during

In-game coaching is out. Pods frown on it (the session's live coaching only
worked because the player was remote). Learning happens in:

1. **Build**: the agent proposes, every choice with a reason.
2. **Challenge**: the player pushes back; the agent checks the idea against
   card text and adopts it or explains why not (the cost-reducer exchange is
   the model).
3. **Goldfish**: test runs, worked through with the agent.
4. **Debrief**: after real games, from the player's notes or logs.
5. **Repeat**: every change goes in the deck history with its reason.

The pilot checklist ("Field Orders") is pre-game study, not a table aid.

## Naming scheme

| Piece | Name |
|---|---|
| Project | Commander Bootcamp |
| Knowledge base (`field-manual/`) | Field Manual |
| `RULES.md` | Standing Orders |
| The 11-step process | Drills |
| Deck sheet | Briefing |
| Pilot checklist | Field Orders |
| Playtest/game review | Debrief |
| Opponent profiles | Intel |
| Eval harness (`eval/`) | Inspection |
| Session modes | Cadet (more teaching) / Officer (just orders) |

Keep the agent-facing rules plain and serious; the voice is for the README
and the player-facing output.

## Goals

1. **Parity**: the MCP, run by whatever model the player connects, matches
   the reference session's quality 90% of the time on the same prompts.
   Measured by `eval/`, against a baseline of fresh reference-model runs.
   Decided 2026-12-06: a run passes at or above the baseline mean (88.7 of
   100 on the rubric); parity is 90% of MCP runs passing.
2. **Compounding knowledge**: a Karpathy-style LLM wiki (the Field Manual)
   so rules, patterns and lessons are learned once and reused, instead of
   rediscovered every session.

## Why the old MCP (`mtg-deck-mcp`) fell short

From comparing its method with what the reference session actually did:

1. Pool queries came from keywords ("Keyword: Legendary"), not **roles**
   (multiplier, evasion, hit payoff, cost reducer, protection by wipe type).
2. The method asked for judgment ("name what the commander rewards") without
   giving any. Engine shapes need reference pages.
3. Rules knowledge died with each session.
4. No independent review. An audit agent caught six false claims on the
   Locutus sheet; `deck_check` only checks counts and legality.
5. Fixed slot structure (38/10/10/15/26) couldn't express 8x8 or custom
   templates.
6. Playtest lessons didn't flow back into the next build.

The MCP doesn't think; the model does. Tools can't make a weaker model
reason well. They can **put judgment into pages the model reads at the right
step**, and **add checks that fail when it skips that judgment**.

## Architecture

Modeled on the player's wrestling-booking-agent repo, with its lessons.

- **`RULES.md` (Standing Orders)**: governs agent behavior; wins any conflict
  with the Field Manual. The 11-step Drills live here, not in code.
- **`CLAUDE.md`**: instructions for the *maintainer* agent (Claude Code).
- **`field-manual/`**: the knowledge base. Atomic pages, not a numbered
  curriculum: `drills/`, `rules/`, `roles/`, `engines/`, `templates/`,
  `intel/`. `SCHEMA.md` governs page shape; `index.md` is one line per page;
  `log.md` records changes.
- **`raw/`**: immutable sources (transcripts, primers). Never edited.
- **`eval/`**: prompts, reference builds, baselines, rubric.
- **MCP server** (from `mtg-deck-mcp`, to be moved in): two halves.
  - **Knowledge, read-only**: built from an allowlisted copy of
    `RULES.md` + `field-manual/` (copy the wrestling repo's `sync-content.ts`
    allowlist pattern and its smoke test asserting no write tools and no
    files outside the allowlist).
  - **Workshop**: the existing deck tools (deck files, swaps, sheet, export,
    playtest summary). Personal deck state stays out of the public Field Manual.
- **Field Manual updates happen in the repo, through Claude Code**, not
  through MCP tools. The published server only reads it. (An earlier idea of
  a `wiki_ingest` tool was dropped for this reason.)

### Planned MCP additions

- `get_build_context(commander, step)`: one composed call returning the
  Standing Orders for that step, the matching Field Manual pages and relevant
  rules gotchas (the wrestling repo's `get_segment_ingredients` pattern).
- `tag_probe(exemplar, tags, filters)`: which otags contain the exemplar card,
  and the result count for each within the filters (search drill steps 3-4).
  Open question: is there a sanctioned way to read a card's tags from
  Scryfall Tagger? Check before scraping anything.
- Checks in `deck_check`: role coverage per engine, wipe-type coverage,
  saved queries per package, a considered-and-cut list per package.
- A claims-audit step: a fresh agent verifies every rules claim on the
  Briefing and Field Orders against card text and rulings.
- A session prompt with a locked `mode` argument: `cadet` | `officer`.

## Standing practices adopted this session

See `RULES.md` for the full wording. In short: search before recalling;
verify every card; probe tags from an exemplar; walk the event chain; show
considered-and-cut; strike unverified rules claims; use the player's stated
results (kill turn etc.), never ones inferred from logs.

## What to copy from the wrestling project, and what not to

Copy: the RULES/CLAUDE/wiki split; pattern pages with status, instances,
contrast cases, and checks; standing rules that cite the mistake behind them;
"strike unconfirmed conjecture"; the read-only allowlisted MCP with a smoke
test; a composed retrieval tool; a session prompt with a locked mode argument;
worked examples as references.

Avoid: a single ever-growing context log (theirs reached ~460 KB) and a fat
index (~79 KB). Keep indexes to one line per page and roll old log entries
into dated summaries.

## Build order

1. Field Manual seeds (done in this handoff) and `RULES.md`.
2. Baselines: measure fresh reference-model runs (`eval/baseline/`). Done
   2026-12-06: mean 88.7.
3. Move `mtg-deck-mcp` in (done 2026-12-06: `mcp-server/`, original `src/`
   from `mtg-deck-mcp.zip`). Added the same day: the read-only knowledge half
   (`scripts/sync-content.mjs` allowlist, `manual_*` tools, smoke test),
   `get_build_context`, the Drills in `RULES.md` section 10 in place of the
   hard-coded method, the `start_session` prompt with a locked `mode`, and the
   `deck_check` drill checks. Still to do: `tag_probe`.
   Added 2026-12-06 after the Sorin head-to-head: the fresh-agent audit is
   mandatory and a missing one is a `deck_check` error; struck or corrected
   claims need a re-pick decision; `commander_profile` leads with one query
   per real keyword on the commander and `deck_check` warns when one is in
   no saved query; the win plan must name a path that survives the deck's
   own wipes; `card_lookup` prints stats for every face; rocks and tutors
   are detected from the card's own text and judged from the card note; the
   sheet defaults to a neutral layout; untested win turns are labeled.
4. Run the MCP on `eval/prompts/`, score against the rubric, iterate.
5. Name check before any public release: `npm view commander-bootcamp`, GitHub search.

The reference claude.ai session stays open during development for side-by-side
comparison.
