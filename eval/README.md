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

## Judging selection (blind head-to-head)

Added 2026-12-18. To compare card selection, a fresh judge gets two builds
of the same commander labeled A and B at random, with history and audit
records stripped, and judges picks group by group. Give the judge these
rules with the files:
- **When two packages rely on each other, favor the half that works
  alone.** Don't reward raw counts on the dependent half: a card that does
  nothing without its partner is a dead draw. River Song: scry and surveil
  permanents work on their own; a gift with nothing to give is dead. *Why: the judge rated the old
  River Song build better for having 9 give-aways to 5; the player read the
  new build as more consistent, because the extra gifts left the pilot
  holding a gift with nothing to gift (2026-12-18).*
- **Exchanges are conditional enablers** (Drill 3): they need a target the
  opponent controls. Don't count them as give-aways.
- **Count only effects an opponent can't decline** as reliable.

The rubric has no selection line yet; record head-to-head verdicts beside
the scores until one is added.

The rubric is a draft. Tune it after the first few graded runs: if two builds
the player judges equal score far apart, the rubric is wrong, not the builds.

## Comparing rules versions (2026-12-19)

A rule change stays only if it wins a comparison run this way. Set after the
Nashi tuning rounds, where single builds, a hand-tuned deck as baseline and a
commander the rules had been tuned on made results hard to read.

1. **Name versions, not "old" and "new".** Every result names the rules
   version (`builtWith` in the deck file; table in
   [rules-snapshots/](rules-snapshots/README.md)).
2. **Held-out commanders only.** Test on a commander that no page of RULES.md
   or the Field Manual names. A commander whose lessons were written into the
   rules is burned for comparisons: Nashi, Splinter, River Song, Tetzin,
   Sorin, Grist, J. Jonah Jameson, Alexander, Locutus, Keene, Dina, Krenko.
3. **Two builds per version.** One build can't separate the rules from run
   noise; two Nashi builds under 0.2.0 shared about 3/4 of their nonland
   cards.
4. **Same request, blind builders, one blind judge** ranking every list
   together as plain card lists under random labels. Each build gets its own
   fresh-agent audit first.
5. **Hand-tuned decks are a reference, not a baseline.** A player's deck shows
   what good looks like; versions are judged against each other.
6. **Record** builds, audits, the key and the verdict under
   `eval/mcp/<date>/`, with scores in that folder's `scores.md`.

## Testing one switch (2026-12-26)

From 2026-12-26 tests follow [METHODOLOGY.md](METHODOLOGY.md): try to disprove
the rule, about 10 builds a side, stress and control commanders, scripted
metrics. The steps below are the earlier two-builds-a-side protocol.

From 0.4.0, rules are 0.1.1's procedure plus switches (rules-snapshots/README.md,
"Rules features"). A rule comes back only by winning a test of its switch alone:

1. Pick a held-out commander and one switch.
2. Four builders, same request: two with the switch on (a named profile with
   only that feature on), two with it off (the same profile, feature off).
   Builders read the rules through `get_build_context` and `manual_page`, which
   serve gated text; the raw files on disk still show the markers.
   Give each builder [builder-prompt.md](builder-prompt.md), which also keeps
   its context small.
3. Fresh-agent audits, one blind judge, record as in "Comparing rules versions",
   plus a row per agent in `test-runs.csv`.
4. Keep the switch on by default only if the "on" builds win on average and
   don't cost much more time. Otherwise leave it off and record why.

Order, by evidence from real games first: `jobTest`; Interaction coverage
(proposals section 11, text to write); enabler limits; deterrents vs
punishers; the commander loop check; then the 0.2.x-0.3.0 search rules
(`synergyTiers`, `edhrecSafetyNet`, `mvSecondPass`, `compoundQueries`).

Results so far:
- 2026-12-26, `jobTest` on Sythis: on 38.0, off 39.5. **Inconclusive**:
  two builds a side, inside judge noise, and Sythis barely tests the rule
  (nearly every enchantment draws). Stays off until it is retested under
  [METHODOLOGY.md](METHODOLOGY.md) (`mcp/jobtest-2026-12-26/scores.md`).
- 2026-12-26, `jobTest` stress (Talrand, Anje, off only): 5.7 non-netting
  advantage cards per deck; the problem exists. Not disproved
  (`mcp/jobtest-stress-2026-12-26/scores.md`).
- 2026-12-26, `jobTest` full on/off (Talrand, Anje, 6 builds a side): judged
  on 38.25, off 38.5; on had 2.0 fewer non-netting cards (all on Anje).
  **Inconclusive, stays off.** A strict job test cut Anje's rummagers and
  produced the lowest list; next candidate is a variant that moves
  plan-serving cards instead of cutting them
  (`mcp/jobtest-full-2026-12-26/scores.md`).
- 2026-12-27, `jobTestMove` (Talrand, Anje, 3 move builds a side against
  the off builds): judged move 39.75, off 39.25; advantage slots cleaner
  (2.7 non-netting vs 5.7) but half a card fewer whole-deck draw cards, so
  **disproved as written** on that condition. All three arms (off, jobTest,
  move) judge within 1 point: no measurable effect either way. Stays off
  (`mcp/jobtest-move-2026-12-27/scores.md`).
- 2026-12-27, judge calibration: five Sonnet judges per group, one per
  measurable, with prebuilt packs (`tools/judge-pack.mjs`,
  `judge-rubric.md`). Steadier run to run (largest spread 3 vs Opus's 4)
  but ranked both groups' top lists differently from Opus and missed a
  loop the pack's facts line called "none". **Failed** the plan; not used
  for scoring (`mcp/judge-calibration-2026-12-27/scores.md`).
