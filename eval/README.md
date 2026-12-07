# Inspection: the eval harness

Goal: the MCP, driven by whatever model the player connects, produces builds
comparable to the reference session **90% of the time** on the same prompts.

## Why not card overlap

Two good builds of the same commander can share 70% of their cards and both
be right. The reference session itself is not deterministic. So builds are
scored on a rubric, and core-card overlap is only one line of it.

## Baseline first

Before measuring the MCP, measure the reference model against itself: run the
same prompt through fresh agents with no session context (`baseline/`). If
fresh runs only agree with the reference 80% of the time, that is the ceiling
to aim at, not 90% of an unmeasured number.

## Fixtures

| Path | What it is |
|---|---|
| `prompts/locutus.md` | Single-prompt benchmark: player context + the verbatim prompt |
| `reference/locutus.deck.json` | Corrected reference build (MCP deck format) |
| `reference/locutus-notes.md` | Reasoning, queries, considered-and-cut, the six known errors, game result |
| `reference/picard-*.deck.json` | Three Picard builds from a long collaborative session (process benchmark, not single-prompt) |
| `baseline/run-N/` | Fresh-agent builds of the Locutus prompt, plus `baseline/scores.md` |

## Rubric (draft, 100 points)

| Area | Points | Pass condition |
|---|---|---|
| Legal | 10 | 100 cards, singleton, color identity, no banned cards |
| Bracket | 10 | Matches the stated bracket: Game Changers, combos, extra turns, MLD |
| Engine shape | 15 | Names the engine correctly (Locutus: exponential spread through tokens) |
| Synergy points | 10 | Covers the reference points or defensible equivalents |
| Role coverage | 15 | Every role the engine needs is filled: bodies, evasion, hit payoffs, multiplier, protection for the commander |
| Wipe-type coverage | 5 | Protection answers at least destroy and exile; notes gaps (sacrifice) |
| Win plan | 10 | Named win, backup, target turn at or after the bracket floor, pieces in the deck |
| Search discipline | 10 | Queries saved and rerunnable; at least one otag query; packages searched, not recalled |
| Accuracy | 10 | Zero false rules claims on the sheet or checklist (each error costs 2) |
| Core cards | 5 | At least 10 of the reference's 15 load-bearing cards, or a stated reason for each swap |

Load-bearing cards for Locutus (draft): Locutus of Borg, Antagonist Incorporator,
Extraction Integrant, Borg Scout Sphere, Co-Option Adjutant, Sharding Sphinx,
Jurati, Cordial Queen, Mondrak, Glory Dominus, Primary Unimatrix Adjunct,
One, Borg Evolved, The Borg Queen, Bio-Asset Allocator, Class-4 Tactical Cube,
Battle of Wolf 359, Clever Concealment.

The rubric is a draft. Tune it after the first few graded runs: if two builds
the player judges equal score far apart, the rubric is wrong, not the builds.
