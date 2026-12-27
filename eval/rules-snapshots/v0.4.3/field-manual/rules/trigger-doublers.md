# Trigger doublers: what gets doubled

Rules for commanders that make a class's triggered abilities trigger an
additional time. Created 2026-12-18 after the Splinter, Radical Rat
discussion, where a Ninja-making enchantment was nearly counted as doubled
and a per-player trigger was miscounted.

1. **Only the class's own triggered abilities are doubled.** Splinter
   doubles "a triggered ability of a Ninja creature you control". Endless
   Foot Assault ("Whenever you attack, for each opponent, create a 1/1 black
   Ninja creature token...") is an enchantment, so its trigger is not
   doubled, even though it makes Ninjas. Squad copies multiply it instead:
   each copy makes one token per opponent.
2. **Anything that grants the class counts.** Splinter's ruling (2026-01-27)
   covers a creature that "entered as a Ninja due to another effect": its
   trigger is doubled. Mirror Entity ("{X}: Until end of turn, creatures you
   control have base power and toughness X/X and gain all creature types")
   makes every creature you control a Ninja that turn, and changelings are
   always members.
3. **An effect from a resolved ability changes only the creatures already on
   the battlefield** (CR 611.2c). Put the drainers out before activating
   Mirror Entity.
4. **Choices are made separately for each instance** (Splinter ruling):
   two targets for a doubled removal trigger.
5. **Doubled triggers stack with per-player and per-step counting.** A
   "one or more ... deal combat damage to a player" trigger fires once per
   player hit, then twice under the doubler: 3 Prosperous Thieves hitting 3
   opponents make 18 Treasures. Double strike fires hit triggers in each
   damage step, so each hit triggers 4 times (Akroma's Will). See
   [combat-damage-triggers.md](combat-damage-triggers.md).

## Check new material against

- Is the trigger on a class creature, or on an enchantment, artifact or
  equipment that only makes or equips class creatures?
- Does a plan count a granted-class creature that entered after the grant
  resolved?
- Are per-player hit triggers counted once per player and then doubled?

## Instances

- 2026-12-18 Splinter goldfish review: the maintainer counted Prosperous
  Thief once per step. The player corrected it to once per player hit.
- 2026-12-18 Splinter 8x8 planning: Endless Foot Assault checked as not
  doubled before it was given the finisher slot.

## See also

- [combat-damage-triggers.md](combat-damage-triggers.md)
- [replacement-ordering.md](replacement-ordering.md)
- [../engines/trigger-multiplier.md](../engines/trigger-multiplier.md)
