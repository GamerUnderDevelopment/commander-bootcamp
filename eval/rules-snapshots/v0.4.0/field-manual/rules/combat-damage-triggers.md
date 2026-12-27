# Combat-damage triggers: timing and counting

Rules that decide how many times "deals combat damage to a player" pays off.
Created from the Locutus audit (2026-12-06), which caught two of these wrong.

1. **Tokens made by combat damage can't attack that combat.** They arrive
   after damage, including in the first-strike damage step.
2. **Double strike fires hit triggers twice:** once in each damage step.
   (Primary Unimatrix Adjunct, One, Borg Evolved, Akroma's Will.)
3. **"Whenever one or more creatures deal combat damage to a player"
   triggers once per damage step per player hit**, not once per step. Hitting
   three opponents is three triggers (six with double strike). Applies to
   Jurati, Cordial Queen and Thopter Spy Network (ruling on Thopter Spy
   Network).
4. **Attack triggers fire once per attack, even through blockers,** and
   double strike does not double them (Bio-Asset Allocator).
5. A commander without haste gives its granted abilities immediately: cast
   Locutus, then attack with the artifact creatures already out.

## Check new material against

- Does any checklist line count hit triggers "once per step" in multiplayer?
- Does a plan assume tokens from this combat can attack this combat?

## Instances

- 2026-12-06 Locutus audit: claims 3 and 5 were wrong on the first sheet.
- 2026-12-18 Splinter goldfish review: rule 3 miscounted again, as once per step, for Prosperous Thief. The player caught it: 3 Thieves under a trigger doubler hitting 3 opponents make 18 Treasures, not 6.

## See also

- [attack-trigger-conditions.md](attack-trigger-conditions.md): an attack trigger checks its condition once; until-end-of-turn grants count in later combats
- [trigger-doublers.md](trigger-doublers.md): a class trigger doubler doubles per-player hit triggers again
- [../drills/event-chain.md](../drills/event-chain.md)
- [../engines/exponential-spread.md](../engines/exponential-spread.md)
