# Switch test: jobTest, Sythis, Harvest's Hand (2026-12-26)

First single-switch test on 0.4.0 (eval/README.md, "Testing one switch").
Request to every builder, word for word: "Build a Bracket 2 enchantress deck
around Sythis, Harvest's Hand that draws off enchantments and wins with them.
No infinite combos." Profiles `test-jobtest-on` / `test-jobtest-off` (copies of
the player's profile, only `jobTest` differs). Builders given
`eval/builder-prompt.md`. Fresh-agent audits, then one blind judge over the
four lists as they stood after audit (key `head-to-head/sythis-4way.key.json`,
verdict `head-to-head/sythis-4way-verdict.md`).

| Build | jobTest | Letter | Audit (struck / corrected) | Audit swaps | Signature by turn 3 | Cons. | Thing | Resil. | Ceiling | Interact. | Total | Rank |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| sythis-off-a | off | K | 3 / 10 | Greater Auramancy → Privileged Position | 98% → 98% | 9 | 9 | 8 | 9 | 8 | 43 | 1 |
| sythis-on-b | on | L | 2 / 8 | none | 98% → 98% | 9 | 9 | 5 | 8 | 7 | 38 | 2 |
| sythis-on-a | on | M | 1 / 3 | none | 98% → 98% | 7 | 7 | 9 | 7 | 8 | 38 | 3 |
| sythis-off-b | off | N | 1 / 7 | none | 99% → 99% | 7 | 8 | 5 | 9 | 7 | 36 | 4 |

Means: jobTest on 38.0, off 39.5. **Verdict: inconclusive; jobTest stays
off.** Two builds a side, a 1.5-point gap inside judge noise (the Krenko
re-judge moved a list 2 points; the off builds were 7 apart), and Sythis
barely tests the rule. To be retested under eval/METHODOLOGY.md on stress
commanders with weak-draw pools. Builds on took 5.1 and 6.0
minutes, off 5.6 and 5.5: no time difference.

What the job test did and didn't change:
- "On" builds drew fewer audit findings (3 struck / 11 corrected vs 4 / 17),
  and on-a was the only list with no self-shroud piece. The judge scored it
  most resilient (9) but lowest on consistency: 26 creatures, 39
  enchantments, so it draws least off Sythis.
- The win came from off-a, and partly from its audit: the auditor swapped out
  Greater Auramancy, the self-shroud flaw the judge marked down in L and N.
  Without that swap K would likely have scored a point or two lower on
  resilience; the result is still not a job-test win.
- Spread within each arm (5 off, 0 on) is as large as between arms.

Shared findings across arms (rules gaps, not switch effects):
- Every builder moved the signature byTurn from 2 to 3 (Sythis fires on the
  next enchantment cast, so turn 2 reads 25%). Same gap as Krenko
  (proposals section 12).
- Three of four builders claimed Sol Ring casts Sythis plus an enchantment on
  turn 2 (colorless mana; every enchantment has a colored pip).
- Greater Auramancy / Sterling Grove shroud blocking the deck's own Clever
  Concealment, Calix and Auras: caught by audits and the judge, kept by three
  of four builders. deck_check flags it only at info level.
- Sterling Grove: builders split on thematic vs generic tutor; deck_check
  reads it as generic, auditors and the judge as thematic.
- Starfield of Nyx as wipe recovery: animated enchantments die to the wipe
  (caught in three audits).
