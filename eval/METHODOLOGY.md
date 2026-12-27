# Testing methodology

How a rule or switch earns its place in the default rules. Agreed with the
player on 2026-12-26 after the Sythis job-test run, where two builds a side
could not tell a 1.5-point difference from noise
([mcp/jobtest-2026-12-26/scores.md](mcp/jobtest-2026-12-26/scores.md)).

The principle: **try to disprove the rule, not to confirm it.** A rule goes
in only after a test that could have shown it fails, and it didn't fail.

## 1. Write the test down before building

Before any build, write `eval/mcp/<test>/plan.md` with:

1. **The outcome the rule is supposed to produce.** One sentence on what
   changes in the decks or games if the rule works. Example: "jobTest keeps
   one-for-one cards out of advantage packages, so the deck runs out of
   cards less often."
2. **What would disprove it.** The observations that would show the rule
   doesn't produce that outcome, or costs more than it gives. Write each one
   as a threshold on a metric from section 4. Example:
   - "on" builds have as many one-for-one advantage cards as "off" builds
     (within 1 per deck on average), **or**
   - the judge average for "on" is more than the judge-noise margin below
     "off", **or**
   - the lowest "on" score is no higher than the lowest "off" score, **or**
   - "on" builds cost over 20% more tokens.
3. **What a pass looks like.** None of the disproof conditions holds, on the
   stress commanders and on the control.

Set the thresholds before seeing any deck. If a threshold looks wrong after
the results are in, record why, but the test still counts against the rule.
Any change waits for the next test.

## 2. Pick commanders that could break the rule

- **Stress commanders (2-3):** held-out commanders where the problem the
  rule fixes should show up most. If the rule can't make a difference on
  them, it can't anywhere. For jobTest that means commanders whose draw
  pool is full of weak one-for-ones (looting, discard, cantrip creatures).
- **Control commander (1):** one where the rule should not matter. If the
  rule moves scores here, that is noise or a side effect, and it widens the
  margin a real result has to beat.
- Every commander must be held out (not built before: see the used list in
  [README.md](README.md)) and not a Game Changer.

## 3. Sample size

- **About 10 builds per side per rule,** spread across the commanders. For
  example, 3 stress commanders × 3 builds plus 1 control build per side.
- Builds run in parallel and take about 6 minutes each, so usage is the
  limit, not time. Section 6 covers how to keep usage down.
- Same request, profile (differing only in the switch under test), builder
  prompt ([builder-prompt.md](builder-prompt.md)) and server version for
  every build in a test. Rules text doesn't change mid-test.

## 4. Metrics

**Scripted metrics, on every deck** (cheap, run from the deck files):
- one-for-one cards in the card- and mana-advantage packages;
- Interaction coverage by permanent type (creature, artifact, enchantment,
  planeswalker, stack);
- self-conflicts, such as self-shroud versus the deck's own targeted cards;
- profile breaks (land minimum, rocks, tutors, loops, Game Changers);
- land count and curve;
- the signature chance as deck_check counts it;
- nonland overlap between builds of the same arm and commander, as a
  measure of how consistently the rules pick cards;
- cost: tokens, tool calls, minutes (in [test-runs.csv](test-runs.csv)).

**Judge scores, on a sample:** the five-category score out of 50
([README.md](README.md) rubric).

The script is [tools/deck-metrics.mjs](tools/deck-metrics.mjs) (run from the
repo root after building the server; `--group name=a,b` adds overlap). Its
readers are text heuristics and list every card they count, so check the
names before trusting a number. Known gaps (2026-12-26): a discard or
sacrifice cost is not subtracted from cards drawn; "you may play" windows
from your graveyard read as no draw; the self-shroud reader lists every card
that targets your own things, not only the ones the shroud blocks. Change a
reader only between tests.

## 5. Audits and judges

- **Audit only decks that are judged.** A fresh-agent audit costs about
  100k tokens. Every deck shown to a judge is audited first. The other decks
  are measured by script only, under the exception in CLAUDE.md: their
  notes.md says "Test only, not audited", they never go to the player as a
  deck, and their deck_check missing-audit error is expected.
- **Judge in groups of four, with a fixed reference list.** Each group
  includes the same audited reference list for that commander. The spread
  of the reference's scores across groups is the **judge-noise margin**: a
  difference between arms smaller than that margin is noise.
- Judges see plain lists only, lettered at random, with the key kept apart.
- Judge decks as they were built. If an audit swaps cards, judge the
  pre-audit list, or judge both and say which one counts in plan.md. (In the
  Sythis run an audit swap helped the top list.)

## 6. Keeping usage down

- Builders follow [builder-prompt.md](builder-prompt.md): rules come only
  from the tools, reports are short, searches are capped at 40, Bash output
  is kept short.
- Audit and judge only the sample (section 5).
- Metrics come from scripts, not agents.
- Reuse earlier builds as the "off" side when the rules, server version
  and builder prompt are the same. Only the "on" side needs new builds.
- Stop early when a disproof condition is already met. A rule that fails on
  the first stress commander doesn't need the other two.

## 7. Recording the result

Write `eval/mcp/<test>/scores.md` with:
- the plan's disproof conditions and which ones held;
- a verdict: **disproved** (stays off), **survived** (may go on by default)
  or **inconclusive** (too close to tell; stays off, and the note says what
  test would settle it);
- per-deck metrics and judge scores;
- the cost.

Add one row per agent to [test-runs.csv](test-runs.csv), and a line under
"Results so far" in [README.md](README.md). A rule that survives goes on by
default in the next version bump, with a snapshot in
[rules-snapshots/](rules-snapshots/).
