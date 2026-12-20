# Rules variance test: Nashi (2026-12-19)

Same request as Nashi round 3 ("Bracket 2 Nashi, Searcher in the Dark; keep
Nashi small, discard theme using own spare cards, some pillowfort"). Two builds
under the current rules (`nashi-a`, `nashi-b`), one under the committed rules
of 2026-12-13 (`nashi-old`, rules in `../../rules-snapshots/v0.1.0/`).
Each had a fresh-agent claims audit. One blind judge ranked all three plus the
player's deck (`decks/nashi-discard-engine`) as plain card lists.

Bias: the current rules carry Nashi examples learned from the player's deck
(Teval's Judgment, legendary lands, punishers vs deterrents). The old rules
carry none. A current-rules win here is not proof the rules generalize.

| | Takeable /99 | 2-card take | Consistency | Doing the thing | Nashi removed | Ceiling | Pillowfort | Total | Rank |
|---|---|---|---|---|---|---|---|---|---|
| B (current) | 62 | 86% | 7 | 9 | 8 | 7 | 8 | 39 | 1 |
| A (current) | 57 | 82% | 8 | 8 | 9 | 6 | 7 | 38 | 2 |
| Old rules | 40 | 65% | 7 | 5 | 8 | 7 | 7 | 34 | 3 |
| Player's deck | 64 | 88% | 7 | 7 | 5 | 9 | 4 | 32 | 4 |

Run-to-run: A and B share 47 of ~62 nonland cards; old shares 37-39 with them;
every build shares 19-24 with the player's deck.

Audits: old 1 struck / 11 corrected; A 0 / 11; B 1 / 18. All three miss the
7-8 win target (turn 9; A's engine counts to 10). deck_check's signature
chance counts holding an enabler, not using it on time: both current-rules
audits found about 60% for a turn-3 hit against the reported 82%.

Judge disagreement: the two earlier judges ranked the player's deck slightly
first (against round 2 and round 3); this one ranked it last, reading it as
aura voltron with 3 deterrents. Judge-to-judge noise on the player's deck is
large.

Verdict: `head-to-head/nashi-4way-verdict.md` (key: W=A, X=old, Y=B, Z=player).

Labels: "old rules" are the card-finding rules from before the 12-18 overhaul
(commit 29e674c; the 12-14 changes touched timing, brackets, audits and
profiles, not card finding). The player's deck was built 12-15 under those
same card-finding rules (default template), then edited by the player over
12-16/17. So old vs player is one fresh build against one hand-tuned build
from the same rules; they share only ~20 nonland cards.
