# Result: per-measurable Sonnet judge calibration (2026-12-27)

Plan: [plan.md](plan.md), written before any score. 20 Sonnet judges (5
measurables x 2 groups x 2 runs), each reading only its pack
(`talrand/`, `anje/`: lists, `cards.md`, `facts.md`) and
[../../judge-rubric.md](../../judge-rubric.md).

| List | Build | Sonnet run 1 | run 2 | spread | Sonnet mean | Opus (move test) | Opus (earlier) |
|---|---|---|---|---|---|---|---|
| A | talrand-move-1 | 36 | 35 | 1 | 35.5 | 40 (1st) | – |
| B | talrand-1 | 35 | 37 | 2 | 36.0 | 38 | 40 |
| C | talrand-2 | 37 | 37 | 0 | 37.0 | 38 | 36 |
| D | talrand-move-2 | 42 | 40 | 2 | 41.0 (1st) | 37 (last: loop) | – |
| E | anje-1 | 37 | 36 | 1 | 36.5 | 39 | 40 |
| F | anje-2 | 37 | 36 | 1 | 36.5 | 42 (1st) | 38 |
| G | anje-move-1 | 38 | 38 | 0 | 38.0 (1st) | 41 | – |
| H | anje-move-2 | 39 | 36 | 3 | 37.5 | 41 | – |

Per-measurable scores are in each `<measurable>-run<N>.md`; no measurable
moved a list by more than 2 points between runs (most moved 0 or 1).

## Against the pass conditions

1. **Run-to-run spread ≤ 2 on every list:** 7 of 8 lists; H moved 3
   (ceiling 8 → 6). **Failed** on one list.
2. **No measurable moves a list more than 2 points on more than one list:**
   none moved more than 2. **Passed.**
3. **Agreement with Opus on each group's top list:** Talrand: Opus's top
   (A, 40) is Sonnet's last (35.5); Sonnet's top (D) is the list Opus
   ranked last for an unlimited-Drakes loop. Anje: Opus's top (F, 42) is
   Sonnet's joint last (36.5). **Failed** in both groups.

**Verdict: failed.** Sonnet per-measurable judges are steadier run to run
than one Opus judge (largest spread 3 against Opus's 4, and every single
measurable within 2), but their totals sit in a narrow 35-41 band and they
rank differently from Opus.

## Why it failed, as far as the files show

- **No judge caught D's loop.** The facts sheet's loop line said "none
  (it reads Snap-style bounce-and-untap loops only)"; D's loop runs on
  High Tide copies, which the check misses. Judges read the line as a
  clean bill: "no two-card infinite or free loop noticed". A scripted
  fact that is silent reads as a fact that clears the deck. Fix: drop a
  check's "none" from the pack, or say plainly what it did not look for.
- **Narrow measurables reward breadth.** D scored highest on consistency,
  ceiling and interaction because it runs the most draw engines and
  removal; the Opus judge marked it down as a whole deck (12 noncreature
  permanents, no Drake payoffs, the loop). One-measurable judges don't see
  the trade-offs between measurables.
- **Score compression:** every Sonnet score is 6-9, so a total moves in a
  band of a few points and small differences decide the rank.

## What this means for measuring rules

- Repeatable is not the same as right: Sonnet agreed with itself and not
  with Opus. Which of the two matches the player is unknown; the only
  ground truth so far is the player's own play and blind reviews.
- Next options, cheapest first: (a) the player blind-ranks the same eight
  lists (or a subset) to say which judge tracks their judgment; (b)
  scripted goldfish games; (c) table games.

## Cost

20 Sonnet judges, 53.6k-62.9k tokens each, about 1.17M in all, about 25
seconds each. One Opus four-list judge is about 75-90k.
