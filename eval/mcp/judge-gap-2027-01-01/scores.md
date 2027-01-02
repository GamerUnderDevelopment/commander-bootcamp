# Result: quality-gap test (2027-01-01)

Plan: plan.md. One Opus judge, rubric v3, blind pack (key.json).

| List | Role | Con | Thing | Res | Ceil | Inter | Total |
|---|---|---|---|---|---|---|---|
| X | weak | 1 | 1 | 2 | 1 | 1 | 6 |
| V | mid | 2 | 2 | 2 | 2 | 2 | 10 |
| W | base (control copy) | 3 | 3 | 3 | 3 | 3 | 15 |
| Z | base | 3 | 3 | 3 | 3 | 3 | 15 |
| Y | strong (player's) | 3 | 3 | 3 | 3 | 3 | 15 |

- Prediction 1 (weak < mid < base <= strong, strict where required): passed,
  with wide steps (6, 10, 15).
- Prediction 2 (the copies score the same): passed on every measurable. The
  judge noticed they were identical, so this checks less than a hidden copy
  would.
- Not disproved: the judge separates clearly weak, mid and good lists.
- Limit: it can't separate good lists. Base F (player 13) and the player's
  list (15) both get 15. On a 1-3 scale, good lists sit at the ceiling.
- Use: a gate that catches bad builds, not a ranker among good ones. Ranking
  good builds still needs the player or playtests (goldfish design).
- Cost: about 80k tokens.
