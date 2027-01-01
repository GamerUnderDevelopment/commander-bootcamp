# Result: jobTestMove test (2026-12-27)

Plan: [plan.md](plan.md), written before any build. "Off" builds are the
stress builds in [../jobtest-stress-2026-12-26/](../jobtest-stress-2026-12-26/);
judges scored pre-audit lists ([pre-audit/](pre-audit/) and
[../jobtest-full-2026-12-26/pre-audit/](../jobtest-full-2026-12-26/pre-audit/)).
Keys and verdicts in [head-to-head/](head-to-head/).

## Judged sample (fresh judges, both arms in one scoring)

| Build | Arm | Letter | Total | Rank | Audit (struck / corrected) | Audit swaps |
|---|---|---|---|---|---|---|
| talrand-move-1 | move | A | 40 | 1 | 1 / 7 | none |
| talrand-1 | off | B | 38 | 2 | 0 / 5 | none |
| talrand-2 | off | C | 38 | 3 | 0 / 8 | none |
| talrand-move-2 | move | D | 37 | 4 (loop) | 2 / 10 | Mnemonic Wall → Dreams of Laguna |
| anje-2 | off | F | 42 | 1 | 2 / 8 | Lightning Greaves → Malakir Rebirth |
| anje-move-1 | move | G | 41 | 2 | 1 / 8 | none |
| anje-move-2 | move | H | 41 | 3 | 2 / 9 | none |
| anje-1 | off | E | 39 | 4 | 1 / 8 | none |

Same off lists as the full test, new judges: talrand-1 40 → 38, talrand-2
36 → 38, anje-1 40 → 39, anje-2 38 → 42. Judge noise is up to 4 points.

## Against the disproof conditions

1. **Advantage packages net** (move must average 3.7 or fewer non-netting
   advantage cards): move 2.67 (Talrand 4, 3, 5; Anje 0, 3, 1), off 5.67.
   **Not met.** Reader change before scoring: 8x8 builds name their
   advantage slots "Mana" and "Hand refill"; the script now reads them as
   the core slots (off counts unchanged).
2. **Whole-deck cards that net cards** (move must not average fewer than
   off): move 11.33 (Talrand 11, 10, 9; Anje 15, 11, 12), off 11.83
   (Talrand 11, 12, 12; Anje 10, 17, 9). **Met, by half a card.** The plan
   set no margin here; it is read as written. The loss is on Talrand
   (10.0 vs 11.7); Anje gained (12.7 vs 12.0).
3. **Quality** (move mean more than 2 below off): move 39.75, off 39.25.
   **Not met.**
4. **Floor** (lowest move more than 2 below lowest off): move 37, off 38.
   **Not met**, within 1 point of the threshold (inconclusive by the plan).
5. **Usage** (move more than 20% more tokens): move 173.9k per build, off
   153.8k, +13%. **Not met.**

**Verdict: disproved on condition 2 as written, by half a card; judged
quality is level.** jobTestMove stays off. Read honestly, the test shows no
measurable gain or loss from moving over plain cutting or over no job
test: every judged mean across the three arms sits within 1 point
(off 38.5-39.25, on 38.25, move 39.75), inside judge noise.

## What the test showed (recorded alongside)

- Builders moved what the rule names: Frantic Search, Snap, Brainstorm,
  Deduce to Talrand's plan; Big Score, Unexpected Windfall, Thrill of
  Possibility, Collector's Vault, Pirate's Pillage, Seize the Spoils to
  Anje's outlets. One build moved a card that passed its job (Black
  Market Connections) for slot balance; none moved a card with no job.
- Builders asked how to resize packages after a move; there is no rule.
- **Loops:** the 0.4.2 check flagged Archaeomancer + Snap + High Tide +
  Sapphire Medallion in talrand-move-1 at build time, and the builder cut
  Snap. talrand-move-2 has a loop the check misses: a second High Tide
  resolution (Narset's Reversal, Primal Wellspring or Mission Briefing)
  or a Wellspring copy of Snap makes Snap + Mnemonic Wall mana-positive.
  Caught by its audit and the judge. Proposal: extend the check to
  copies and repeat High Tide. Done in 0.4.4: it now flags pre-audit
  talrand-move-2 (High Tide twice via Mission Briefing, Sapphire
  Medallion), and talrand-move-3 (script only, not judged): Archaeomancer,
  Snap, High Tide and Mission Briefing break even, so Snap's Talrand
  trigger repeats for free. That builder's hand check said no loop.
- Checker gaps every builder hit: phasing cards not read as wipe answers
  (Slip Out the Back, March of Swirling Mist, Change of Plans, Talon
  Gates, U.S.S. Defiant partial), return-on-death spells (Feign Death,
  Undying Malice), Cool but Rude's optional level 3.
- deck_swap: moving a card to a new slot adds a duplicate unless it is
  removed in the same call; a front-face name doesn't match a
  double-faced card.

## Cost

Builders 155.5k / 155.2k / 158.6k (Talrand), 199.5k / 193.0k / 181.7k
(Anje); audits 87-104k; judges 76k and 89k. About 1.6M tokens.
