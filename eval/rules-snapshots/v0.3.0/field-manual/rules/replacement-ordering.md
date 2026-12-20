# Replacement effects: order matters

When two replacement effects modify the same event, the affected player (for
your tokens: you) chooses the order. The order can change the result.

## Token example (verified 2026-12-06)

- **Mondrak, Glory Dominus**: "If one or more tokens would be created under
  your control, twice that many of those tokens are created instead."
- **Stridehangar Automaton**: "If one or more artifact tokens would be created
  under your control, those tokens plus an additional 1/1 colorless Thopter
  artifact creature token with flying are created instead."

Creating N artifact tokens:
- Stridehangar first, then Mondrak: (N + 1) × 2 = **2N + 2**
- Mondrak first, then Stridehangar: 2N + 1 = **2N + 1**

Always apply the add-one effect before the doubler.

## Life-gain example (verified 2026-12-07)

- **Angel of Vitality**: "If you would gain life, you gain that much life plus
  1 instead." Its rulings: applies once per life-gain event.
- **Boon Reflection**: "If you would gain life, you gain twice that much life
  instead." Its rulings: multiple copies are cumulative.

It's your life gain, so you are the affected player and choose the order.
Gaining 1 life:
- Angel first, then Boon Reflection: (1 + 1) × 2 = **4**
- Boon Reflection first, then Angel: 1 × 2 + 1 = **3**

Same rule as the tokens: add first, then double. Card rulings don't restate
this ordering rule, so audits cite this page for it, not card_rulings.

## Check new material against

- Any time a deck runs an add-N and a multiply effect on the same event, does
  the checklist say which to apply first?

## Instances

- 2026-12-07 Sorin v2 builds: one audit struck the +1-then-double advice as
  unverified because no card ruling states it; this page is the source.
- 2026-12-06 Locutus audit: first sheet claimed Mondrak doubles the extra
  Thopter without stating the order; corrected.
