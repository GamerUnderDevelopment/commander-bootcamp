# Plan: combined Anje list, two rubrics (2026-12-28)

## Question

Do the judges read Anje decks the way the player does, and do two rubric
changes (`eval/judge-rubric-proposed.md`) close the gap?

## Setup

- Lists: E-H from the jobTestMove test plus the player's combined list,
  shuffled under five new blind letters. Judges see only the lists, card
  text and facts packs (`eval/tools/judge-pack.mjs`).
- Judges: fresh Opus and fresh Sonnet, one judge per model scoring all five
  measurables on the 1-3 scale. Each runs twice: once with
  `judge-rubric.md` (current), once with `judge-rubric-proposed.md`.
  Four judge runs in all.
- Reference: the player's scores for E-H (`judge-calibration-2026-12-27`)
  and for the combined list, scored before seeing any judge output.
- The combined list passes `deck_check` (100 cards, identity, legality,
  loop check) before judging. It is the player's list, not a build, so no
  claims audit.

## Predictions and disproof (written before any judge runs)

The judges read what the player reads if, with the current rubric:
1. Both models rank the combined list first or tied first.

The proposed rubric helps if, for each model:
2. It matches the player's 25 scores (five lists x five measurables) on at
   least 3 more scores than the current rubric does, and
3. It doesn't get there by raising only the combined list: with the
   combined list removed, it still matches at least 2 more of E-H's 20.

Disproved: the rubric changes are not adopted if 2 or 3 fails for both
models. If 1 fails with the current rubric and passes with the proposed
one, that counts for the proposal.

## Cost

About 0.5M tokens across the four judge runs.
