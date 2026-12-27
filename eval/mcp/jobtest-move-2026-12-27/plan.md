# Plan: jobTestMove test (written 2026-12-27, before any build)

**Rule under test:** `jobTestMove` (RULES.md Drill 6, gated, 0.4.3), with
`jobTest` on. A card that fails its advantage package's job but does a plan
package's job moves there instead of being cut.

**Outcome the rule is supposed to produce:** keep the job test's gain
(advantage packages that net cards and mana) without losing the
card-neutral cards the plan runs on, so the deck has more cards that net
something overall and doesn't run out of gas.

**Builds:**
- "Off": the six stress builds (`../jobtest-stress-2026-12-26/`), reused
  under METHODOLOGY.md section 6. The server changed since (0.4.0 to 0.4.3:
  tutor reader, loop warning, discard-signature count), but default builds
  get the same rules text, so the reuse stands; noted as a departure.
- "Move": six new builds, 3 per commander, profile `test-jobtest-move`,
  same requests and builder prompt.

**Judged sample (fixed now):** per commander, builds 1 and 2 of each arm
(talrand-1, talrand-2, talrand-move-1, talrand-move-2; anje-1, anje-2,
anje-move-1, anje-move-2), pre-audit lists, one fresh blind judge per
commander. Move builds 1-2 get a fresh-agent audit; builds 3 are script
only. Judge-noise margin: 2 points.

**What would disprove the rule (any one is enough):**
1. **Advantage packages don't net:** "move" builds average more than 3.7
   non-netting cards in the advantage slots (the job test's result; off
   5.7), by `eval/tools/deck-metrics.mjs` as of 2026-12-27.
2. **Moving loses what the plan runs on:** "move" builds average fewer
   whole-deck cards that net cards than "off" (off: Talrand 11.7, Anje
   12.0), the same script.
3. **It costs quality:** the judged "move" mean is more than 2 points
   below the judged "off" mean in the same judge's scoring.
4. **It lowers the floor:** the lowest judged "move" list is more than 2
   points below the lowest judged "off" list in the same judge's scoring.
5. **It costs usage:** "move" builders average more than 20% more tokens
   than "off" (off: 153.8k).

**Survived:** none of 1-5 holds. Inconclusive if 3 or 4 is within 1 point
of its threshold.

Recorded alongside: which cards were moved and to which package, and
whether any "move" build moved a card with no plan job to keep it.
