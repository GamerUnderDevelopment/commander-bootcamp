# Plan: jobTest stress test (written 2026-12-26, before any build)

**Rule under test:** `jobTest` (RULES.md Drill 6, gated): a card that doesn't
do its package's job is out; an advantage package must net more than
one-for-one.

**Outcome the rule is supposed to produce:** fewer cards in the Card
advantage and Mana advantage packages that only replace themselves
(cantrips, looters, one-shot Treasure or rituals).

**What would disprove it (that it is needed at all):** builds made with
jobTest **off** average **1.0 or fewer** such cards per deck across the two
advantage packages, on commanders whose pools are full of them. Then the
rule has nothing to fix under 0.4.x and stays off for good.

**If the builds average more than 1.0:** the rule is not disproved; run the
full on/off test under METHODOLOGY.md on these commanders.

**Stress commanders** (held out, not Game Changers, checked 2026-12-26):
- Talrand, Sky Summoner (mono U): every instant or sorcery makes a Drake, so
  cantrips (Opt, Consider, Brainstorm) are natural picks.
- Anje Falkenrath (BR): a looter herself; madness and discard pools are full
  of looters and rummagers.

No control commander: this test asks only whether the problem exists, not
whether the rule changes scores. The Sythis and Krenko 0.4.0 builds (0-2 per
deck) are the comparison.

**Builds:** 3 per commander, profile `test-jobtest-off`, server 0.4.0 code
(the running server; 0.4.1 changed only the tutor reader), builder prompt
`eval/builder-prompt.md` with the script-only line. No audits, no judge.

**Metric:** `eval/tools/deck-metrics.mjs`, card-advantage reader as of
2026-12-26 (draws minus discards and put-backs; a looter or Brainstorm nets
nothing). Counted: cards in the Card advantage and Mana advantage slots that
don't net. Recorded alongside, not counted against the rule: which flagged
cards also serve the commander's plan (a looter in a discard deck).
