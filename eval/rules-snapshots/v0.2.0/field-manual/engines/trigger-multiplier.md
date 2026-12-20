# Engine: class trigger multiplier

A commander that makes every triggered ability of one class of creature
trigger an additional time. The commander makes no value on its own; it
multiplies the triggers the class already has. So the deck's strength is the
**quality of the class's triggers**, not the number of class members.

## Status

Candidate (one deck, two goldfish games, 2026-12-18). Needs a second
commander to confirm.

## Example

**Splinter, Radical Rat**: "If a triggered ability of a Ninja creature you
control triggers, that ability triggers an additional time." (Verified
2026-12-18.) Other commanders with this shape, verified with
`is:commander o:"triggers an additional time"` on 2026-12-18 (21 results):
Katara, the Fearless (Ally), Chief of the Wilds (Wolf), Clara Oswald
(Doctor), Bifur, Melodic Rider (Dwarf, once storied), Delney, Streetwise
Lookout (power 2 or less). Event doublers such as Teysa Karlov or Isshin
double one event for every permanent; they are not this engine.

## Choosing class members

- **Rank members by their trigger.** A member with only a static ability
  (lords, cost reducers) gets nothing from the commander. Splinter's
  lords Silver-Fur Master and Splinter, Hamato Yoshi are plain beaters here.
- **Triggers that count the class beat triggers that count the card.**
  Ingenious Infiltrator ("Whenever a Ninja you control deals combat damage
  to a player, draw a card") draws 2 per Ninja hit under Splinter. Ninja of
  the Deep Hours draws 2 only when it hits itself. The gap grows with board
  size.
- **Per-player and double-strike triggers multiply again.** See
  [../rules/trigger-doublers.md](../rules/trigger-doublers.md).

## Finisher shapes to search for

The class's own triggers make value. They rarely close the game, so search
for finishers separately at Drill 4:

| Shape | Why | Search (verified 2026-12-18) | Splinter example |
|---|---|---|---|
| Noncreature maker of class tokens | refills the class every turn, survives creature wipes | `-t:creature o:"Ninja creature token" f:commander` (5 results) | Endless Foot Assault (squad) |
| Grants the class to everything | turns a wide board into the class for one big turn | `o:"all creature types" o:"creatures you control" f:commander` (3 results) | Mirror Entity |
| Mass double strike | every combat-damage trigger fires twice, then doubled | | Akroma's Will |
| Off-combat drain on bodies | wins through blockers and pillowfort | death drains such as Cruel Celebrant | Cruel Celebrant, Zulaport Cutthroat |

Swap "Ninja" for the commander's class in the first search.

## Contrast cases

- **Splinter, Naga spread build (2026-12-17)**: chose cards for one
  engine card's plan (copies of Mist-Syndicate Naga) instead of for trigger
  quality. Lords and weak class members filled slots.
- **Exponential spread** ([exponential-spread.md](exponential-spread.md)):
  the commander grants the trigger. Here the class must already have it.

## Check new material against

- How many class members in the list have no triggered ability? About a
  third or more means filler that the commander does nothing for.
- Did the Drill 4 options include "keep the best class cards and add a
  separate finisher package", or only engines from the same pool?
- Do two or more playtests explode and then fail to finish? Swap filler for
  a finisher package; don't rebuild the engine.

## Instances

- 2026-12-18 Splinter Naga build, two goldfish games: Prosperous Thief and
  Moonblade turns exploded, but neither game finished. The player found the
  cause: lords and weak Ninjas. The rebuild became the Splinter 8x8 deck.

## See also

- [../rules/trigger-doublers.md](../rules/trigger-doublers.md)
- [../rules/combat-damage-triggers.md](../rules/combat-damage-triggers.md)
- [exponential-spread.md](exponential-spread.md)
- [../templates/8x8.md](../templates/8x8.md)
