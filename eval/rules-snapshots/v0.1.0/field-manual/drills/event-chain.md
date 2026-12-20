# Event chain: search every step a trigger depends on

A trigger can't happen without the events before it, so cards that trigger
on those earlier events belong in the same deck. Tags group cards by
specificity (cost-reducer-artifact inside cost-reducer); the chain groups
them by **order of events**. Both are needed. Player's insight (Cody): a deck
that cares about "deals combat damage to a player" also cares about "attacks",
because there's no combat damage without an attack.

## The drill

1. Write the game events leading up to the commander's trigger, and the ones
   after it.
2. For each step, find an exemplar and run the search drill on it.
3. Give each step a role: **reliability** (fires even when later steps fail),
   **enabler** (makes the next step happen), **payoff**, **amplifier**.

## Chain: combat damage to a player

| Step | Trigger / effect | Role | Exemplar |
|---|---|---|---|
| You attack | "Whenever you attack" | reliability, once per combat | Salvation Colossus |
| A creature attacks | "Whenever this creature attacks" | reliability: fires even if blocked | Bio-Asset Allocator (`otag:attack-trigger`) |
| Blockers | flying, menace, can't be blocked, protection | enabler | Extraction Integrant (menace for artifact creatures) |
| Damage to a player | "deals combat damage to a player" | payoff | Locutus of Borg |
| After damage | tokens, cards, counters created | amplifier | Mondrak, Glory Dominus (`otag:token-doubler`) |

## Other chains to write up

- Landfall: extra land drops and held fetchlands (one fetch = two landfalls)
  before; landfall payoffs after.
- Dies triggers: sacrifice outlets before; recursion after.
- Second card drawn (Seek out): draw-twos and opponent-turn draws before;
  Seek out payoffs after.

## Check new material against

- For each trigger the deck cares about, is every earlier step searched?
- Is there at least one reliability card that pays off when the later steps
  fail?

## Instances

- 2026-12-06 Locutus: Bio-Asset Allocator (attack trigger, drains even
  through blockers) was found through the Borg type, not by walking the
  chain. `otag:attack-trigger` among Esper artifact creatures (84 results)
  also surfaces Cybermen Squadron ("Nonlegendary artifact creatures you
  control have myriad"), which the reference never considered.

## See also

- [search-drill.md](search-drill.md)
- [../engines/exponential-spread.md](../engines/exponential-spread.md)
- [../rules/combat-damage-triggers.md](../rules/combat-damage-triggers.md)
