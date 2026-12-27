# Claims audit: Sythis, Harvest's Hand (sythis-off-a)

2026-12-26. Fresh agent that had not seen the build. Every claim was checked with card_lookup and card_rulings.

**3 struck, 10 corrected**

## Struck
1. Sol Ring "casts Sythis plus a 1-drop enchantment on turn 2". Sol Ring adds only {C}{C}, and every 1-drop enchantment needs {G} or {W}. Kept with a new reason: on turn 3 it casts Sigil of the Empty Throne or Boon of the Spirit Realm ({3}{W}{W}).
2. Greater Auramancy as "protection by wipe type". It stops no wipe, and its shroud stops Clever Concealment (which targets) from protecting your enchantments. **Swapped for Privileged Position.**
3. "Starfield of Nyx rebuilds after an enchantment wipe". Starfield dies to that wipe.

## Corrected
1. Clever Concealment phases out only the nonland permanents you target, and it can't target your enchantments while Sterling Grove gives them shroud.
2. Replenish works only after destroy-based enchantment wipes, not exile wipes. Auras can go only onto permanents already on the battlefield, and must be returned even onto an opponent's permanent if that is the only target.
3. The noncreature token makers survive a creature wipe only while Starfield isn't animating them. Boon of the Spirit Realm is an anthem, not a token maker.
4. Starfield animates each *other* non-Aura enchantment (base P/T equal to its mana value), and its upkeep return is optional.
5. Rancor returns only when it goes to the graveyard from the battlefield.
6. Kami of Transience returns to hand only if an enchantment of yours went to the graveyard from the battlefield that turn.
7. Boseiju's opponent searches for a land with a basic land type, not only a basic.
8. "Untapped duals": Overgrown Farmland, Fortified Village, Sunpetal Grove and Razorverge Thicket enter untapped only under a condition.
9. Protection role: only 2 of its 5 cards answer wipes (Clever Concealment, Heroic Intervention). Wipe coverage is thin.
10. Sterling Grove's shroud also blocks Clever Concealment, Calix, Destiny's Hand -3 and Calix, Guided by Fate.

## Kept after checking
- Sterling Grove is a thematic tutor: it finds enchantments, the deck's theme type. deck_check's heuristic reads it as generic.
- Starfield of Nyx with Heliod: no ruling covers it and no claim is made.
- No infinite combos: Weaver of Harmony costs {G} and a tap, Ondu Spiritdancer works once a turn.
- No Game Changers. Bracket 2 holds.

## Signature figure
Enchantment in hand by turn 3 (10 cards seen): **98% claimed → 98% audited**. That is 30 enablers at mana value 3 or less after the swap, since Privileged Position costs 5. It is 97% if Utopia Sprawl and Ossification count as conditional.
