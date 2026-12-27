# Result: jobTest full on/off test (2026-12-26)

Plan: [plan.md](plan.md), written before any "on" build. "Off" builds are
the stress builds in [../jobtest-stress-2026-12-26/](../jobtest-stress-2026-12-26/).
Judges scored pre-audit lists ([pre-audit/](pre-audit/)); keys and verdicts
in [head-to-head/](head-to-head/).

## Judged sample

| Build | jobTest | Letter | Total | Rank | Audit (struck / corrected) | Audit swaps |
|---|---|---|---|---|---|---|
| talrand-1 | off | S | 40 | 1 | 0 / 5 | none |
| talrand-on-2 | on | R | 40 | 2 | 1 / 8 | none |
| talrand-2 | off | Q | 36 | 3 | 0 / 8 | none |
| talrand-on-1 | on | P | 38 | 4 (ranked last: infinite loop) | 3 / 5 | Snap → Remand, Frantic Search → Curate |
| anje-on-1 | on | T | 40 | 1 | 1 / 11 | none |
| anje-1 | off | W | 40 | 2 | 1 / 8 | none |
| anje-2 | off | U | 38 | 3 | 2 / 8 | Lightning Greaves → Malakir Rebirth |
| anje-on-2 | on | V | 35 | 4 | 1 / 11 | none |

## Against the disproof conditions

1. **Doing its job** (needs "on" at least 2.0 fewer non-netting advantage
   cards per deck): off 5.67 (Talrand 3.0, Anje 8.3), on 3.67 (Talrand 4.3,
   Anje 3.0). Exactly 2.0 fewer: **not met, on the boundary.** The whole
   gain is on Anje; on Talrand "on" builds had more. Whole-deck count of
   cards that net cards: Talrand off 11/12/12, on 11/6/10; Anje off
   10/17/9, on 11/11/20. Reader caveat: cantrips that also make a Clue or
   have flashback (Deduce, Dreams of Laguna) read as one-for-one.
2. **Quality** (on mean more than 2 below off): on 38.25, off 38.5. **Not met.**
3. **Floor** (lowest on below lowest off): on 35 (anje-on-2), off 36
   (talrand-2). **Met by 1 point**, which the plan marks inconclusive (within
   1 point of the threshold, and inside the 2-point judge noise).
4. **Usage** (on more than 20% more tokens): on about 169.6k per build, off
   153.8k, +10%. **Not met.** (anje-on-1 is a lower bound: it was resumed
   after a usage limit.)

**Verdict: inconclusive. jobTest stays off.** No condition clearly disproves
it, and nothing shows it helps: judged means are equal.

## What the test showed (recorded alongside, not scored)

- **Strict job test hurts a deck whose plan is card-neutral cards.** The
  lowest list, anje-on-2 (V), cut the rummagers (Rummaging Goblin,
  Charging Strifeknight, Currency Converter); the judge's main fault with it
  was "no card-neutral rummagers besides Anje". The player said the same of
  Unfulfilled Desires in Nashi. The best Anje list (anje-on-1, T) kept
  repeatable discard outlets that also make mana (Bog Witch, Skirge
  Familiar). Builders who moved such cards to a plan package instead of
  cutting them (all three Talrand "on" builds, anje-on-3) did not lose them.
- **One "on" build broke the profile:** talrand-on-1 added Caged Sun (job
  test: helps only us, unlike Gauntlet of Power), which with High Tide, Snap
  and Archaeomancer makes unlimited Drakes (Snap bounces Archaeomancer and
  untaps two Islands for 6 mana; recasting both costs 6). Caught by both its
  audit and the judge. Correction (2026-12-27): the audit also said Frantic
  Search loops with Archaeomancer; it doesn't, since nothing puts
  Archaeomancer back in hand. The Frantic Search → Curate swap was not
  needed. deck_check 0.4.2 now warns of this loop shape; a scan of all 74
  saved decks finds it only in this list.
- Candidate refinement for a later test: a card that fails its advantage
  package's job but serves the plan (a looter in a discard deck, a cantrip
  that triggers the commander) moves to the plan package instead of being
  cut. Test it as its own switch.

## Cost

Builders (on): 162,832 / 157,441 / 142,490 / 200,478+ / 174,799 / 179,565
tokens. Audits about 85-105k each, judges 74k and 80k. Total for this test
about 2.0M tokens beyond the reused stress builds.
