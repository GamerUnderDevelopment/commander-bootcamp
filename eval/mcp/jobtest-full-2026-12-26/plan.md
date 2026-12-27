# Plan: jobTest full on/off test (written 2026-12-26, before any "on" build)

**Rule under test:** `jobTest` (RULES.md Drill 6, gated).

**Outcome the rule is supposed to produce:** advantage packages that net
cards and mana, so decks run out of gas less often, with no loss in how
well the deck does its thing.

**Builds:**
- "Off": the six stress builds (`../jobtest-stress-2026-12-26/`), reused
  under METHODOLOGY.md section 6: same rules, server code (0.4.0), builder
  prompt and profile apart from the switch.
- "On": six new builds, 3 per commander, profile `test-jobtest-on`, same
  request and prompt.

**Judged sample (fixed now, not chosen after seeing decks):** per
commander, builds 1 and 2 of each arm (talrand-1, talrand-2,
talrand-on-1, talrand-on-2; anje-1, anje-2, anje-on-1, anje-on-2). Each
gets a fresh-agent audit; then one blind judge per commander over its four
lists, as they stood before audit swaps. Builds 3 are script only.

**Judge-noise margin:** 2 points (the Krenko re-judge moved a list 2
points). No fixed reference list this time: noted as a departure from
METHODOLOGY.md section 5, to save usage.

**What would disprove the rule (any one is enough):**
1. **It doesn't do its job:** "on" builds average fewer than 2.0 fewer
   non-netting advantage cards per deck than "off" (off averages 5.7, so
   "on" must reach 3.7 or lower), by `eval/tools/deck-metrics.mjs` as of
   2026-12-26.
2. **It costs quality:** the judged "on" mean, over both commanders, is
   more than 2 points below the judged "off" mean.
3. **It lowers the floor:** the lowest judged "on" score is below the
   lowest judged "off" score.
4. **It costs usage:** "on" builders average more than 20% more tokens.

**Survived:** none of 1-4 holds. It then goes on by default at the next
version bump. **Inconclusive:** reported if 2 or 3 is within 1 point of
its threshold.

Recorded alongside, not counted: which cut cards served the plan (looters
as discard outlets, cantrips that make Drakes), and whether "on" builders
read the job test as excluding them.
