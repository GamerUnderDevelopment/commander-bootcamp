# Engine: exponential spread

A commander that grants a value trigger to a class of permanents, where the
value it creates is **more of that class**. Each new permanent carries the
trigger, so the engine compounds turn over turn.

## Status

Confirmed (one live game, three blind baseline builds that all named it).

## Example

**Locutus of Borg**: "Artifact creatures you control have 'Whenever this
creature deals combat damage to a player, create a 1/1 colorless Borg artifact
creature token.'" The Borg tokens are artifact creatures, so they get the same
ability. Two hits make two Borgs; next turn four attack.

## Roles the engine needs

| Role | Why | Locutus examples |
|---|---|---|
| Cheap carriers | the engine needs bodies on turns 1–3 | 1–2 mana artifact creatures, Thopter makers |
| Evasion for the class | the trigger needs hits | Borg Scout Sphere, Extraction Integrant, Skorpekh Lord, Urza, Chief Artificer (menace) |
| Stacked payoffs on the same trigger | each hit does more | Co-Option Adjutant (draw), Antagonist Incorporator (another Borg), Sharding Sphinx (Thopter) |
| Multipliers | more of the class per trigger | Mondrak, Anointed Procession, Ojer Taq; double strike (two damage steps) |
| Reliability | value when hits fail | attack triggers: Bio-Asset Allocator |
| Protection by wipe type | one wipe resets the whole curve | phasing (Clever Concealment) over indestructible |

## Contrast cases

- **Jean-Luc Picard, Luminary (Seek out)**: once per turn per player, so value
  scales with turns, not with board size. Linear, not exponential.
- A token deck whose tokens **don't** carry the trigger grows linearly.

## Check new material against

- Does the created permanent carry the trigger? If not, it isn't this engine.
- Are all six roles filled?
- Is the deck exposed to one wipe? (A compounding board is the best wipe
  target at the table.)

## Instances

- 2026-12-06 Locutus, live game 2: from one white source and Sai, reached 27
  flying power, then ~35 artifact creatures. Killed the wipe-heavy player;
  lost to an unblockable counters board.

## See also

- [trigger-multiplier.md](trigger-multiplier.md): the commander multiplies triggers the class already has
- [../drills/event-chain.md](../drills/event-chain.md)
- [../rules/combat-damage-triggers.md](../rules/combat-damage-triggers.md)
- [../rules/replacement-ordering.md](../rules/replacement-ordering.md)
