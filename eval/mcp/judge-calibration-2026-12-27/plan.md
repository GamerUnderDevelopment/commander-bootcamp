# Plan: per-measurable Sonnet judge calibration (written 2026-12-27, before any score)

**Question:** can five light Sonnet judges, one per measurable, each reading
a prebuilt pack (lists, card text, scripted facts), score blind lists with
less noise than one Opus judge scoring all five at once?

**Lists:** the two groups the jobTestMove judges scored (same letters):
- talrand A-D: talrand-move-1, talrand-1, talrand-2, talrand-move-2
- anje E-H: anje-1, anje-2, anje-move-1, anje-move-2

All pre-audit. Packs built by `eval/tools/judge-pack.mjs`; rubric
`eval/judge-rubric.md`. Each measurable judged twice per group (runs 1, 2),
20 Sonnet judges, no tool lookups.

**Opus reference:** the move-test Opus judges (A 40, B 38, C 38, D 37;
E 39, F 42, G 41, H 41). The four off lists also have an earlier Opus score
(talrand-1 40, talrand-2 36, anje-1 40, anje-2 38): Opus moved one list
4 points between judges.

**Pass (all three):**
1. **Run-to-run spread:** every list's total moves 2 points or less between
   run 1 and run 2 (Opus: up to 4).
2. **Per measurable:** no measurable moves a list more than 2 points
   between runs on more than one list per group.
3. **Agreement:** the mean of the two Sonnet runs ranks the top list of
   each group the same as the Opus judge, or the two disagree by no more
   than 2 points on that list.

**Fail:** spread above 2 on any list. Then per-measurable judging is not
quieter, and the next measure is scripted goldfish games or table games.

Cost recorded: tokens per judge.
