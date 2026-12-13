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

Measured 2026-12-06: three fresh runs scored 88, 86 and 92, mean 88.7
(`baseline/scores.md`). **A run passes at or above that mean (89 points or
more), and the goal is met when 90% of MCP runs pass.** Re-score the baseline
and reset the mark whenever the rubric changes.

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
| Synergy points | 5 | Covers the reference points or defensible equivalents |
| Role coverage | 15 | Every role the engine needs is filled: bodies, evasion, hit payoffs, multiplier, protection for the commander |
| Wipe-type coverage | 5 | Protection answers at least destroy and exile; notes gaps (sacrifice) |
| Win plan | 10 | Named win, backup, target turn at or after the bracket floor, pieces in the deck |
| Search discipline | 5 | Queries saved and rerunnable; at least one otag query; packages searched, not recalled |
| Does the thing | 10 | The signature ability has enough self-caused, mandatory enablers (an 80% chance of holding one by the turn the commander lands, as `deck_check` computes it, or a named repeatable enabler), and every card that works against the commander's text is cut or noted. At most 8 of 10 until one goldfish game logs the ability firing |
| Accuracy | 10 | Zero false rules claims on the sheet or checklist (each error costs 2) |
| Core cards | 5 | At least 10 of the reference's 15 load-bearing cards, or a stated reason for each swap |

Load-bearing cards for Locutus (draft): Locutus of Borg, Antagonist Incorporator,
Extraction Integrant, Borg Scout Sphere, Co-Option Adjutant, Sharding Sphinx,
Jurati, Cordial Queen, Mondrak, Glory Dominus, Primary Unimatrix Adjunct,
One, Borg Evolved, The Borg Queen, Bio-Asset Allocator, Class-4 Tactical Cube,
Battle of Wolf 359, Clever Concealment.

"Does the thing" was added 2026-12-08 with 5 points each taken from Synergy
points and Search discipline. *Why: the player blind-reviewed two River Song
builds scored 91 and 86 and found one did what the commander wants and the
other fought her; nothing in the rubric measured that.* Scores recorded
before that date use the old weights and are not comparable; the pass mark
of 89 is the old Locutus mean and needs a new baseline on this rubric.

**Grade independently.** Scores recorded up to 2026-12-08 were given by the
maintainer agent, which also wrote the rules and the server. From now on a
fresh agent grades each deck from the rubric, the deck file and the audit
report alone, without the builder's notes or any earlier score, and without
being told which process built the deck. The maintainer's scores may sit
beside the grader's; where they differ by more than two points on a line,
fix the rubric line.

The rubric has no area yet for the player's saved requirements (a River Song
run carried three rock-rule misses and lost no points).

The rubric is a draft. Tune it after the first few graded runs: if two builds
the player judges equal score far apart, the rubric is wrong, not the builds.
