# Attack triggers: a condition is checked once, when attackers are declared

"Whenever a creature you control with [quality] attacks" checks the quality
at the moment attackers are declared. A quality gained after that (from
another attack trigger) is too late for that combat. A quality that lasts
"until end of turn" is still there in every later combat that turn.

## Rules basis (verified 2026-12-14)

- **Raid Bombardment** ruling (2018-12-07): "The power of the attacking
  creature is checked only when the ability triggers." The condition is read
  once, at the trigger.
- **Pyreheart Wolf**: "Whenever this creature attacks, creatures you control
  gain menace until end of turn." Its menace arrives after attackers are
  declared, so it misses that combat's checks, and it lasts until end of turn.

## Instance: J. Jonah Jameson (2026-12-13 and 2026-12-14)

Jameson: "Whenever a creature you control with menace attacks, create a
Treasure token."

- **Fires in the first combat:** static menace (Goblin War Drums: "Creatures
  you control have menace") and beginning-of-combat grants (Ferocification's
  menace mode).
- **Misses the first combat, fires in every later one that turn:** Pyreheart
  Wolf, Frontier Warmonger, Inquisitorial Rosette. In a deck with extra
  combats they work like a second War Drums on those turns.

Two Jameson builds left these cards out on "too late". Both audits struck
that reason. Judge an until-end-of-turn grant by how many combats the deck
takes per turn, not by the first combat alone.

## Check new material against

- Any "whenever a creature with X attacks" commander (menace, flying, power
  2 or less): sort its granters into before attackers / after attackers, and
  count the after group only if the deck takes extra combats.
- A creature that enters attacking was never declared as an attacker, so it
  never fires "whenever ... attacks" that combat (Kari Zev, Skyship Raider
  ruling, 2017-02-09: Ragavan "was never declared as an attacking creature").
  It can fire it in a later combat, if it is still on the battlefield and
  untapped.

Related: [combat-damage-triggers](combat-damage-triggers.md).
