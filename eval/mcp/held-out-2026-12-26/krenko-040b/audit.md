# Krenko 040b: Drill 8 claims audit

2026-12-26. Fresh agent that had not seen the build.

**2 struck, 8 corrected.** No swaps.

**Signature figure:** 35% by turn 3 (4 cards counted) → **28%** (3 cards: Sol Ring, Hall of the Bandit Lord, Arena of Glory). Krenko still attacks unaided on turn 4 in every game.

## Struck

1. Turn-3 signature enablers. Goblin Chieftain, Goblin Warchief, Rising of the Day and Howlsquad Heavy cost 3. Swiftfoot Boots and Ring of Valkas cost 2 plus equip 1. Battle Cry Goblin needs {1}{R} on top of Krenko. Smellerbee and Goblin War Party cost 4. With one land a turn, none of them can make Krenko attack on turn 3. Only Sol Ring (Krenko on turn 2), Hall of the Bandit Lord and Arena of Glory can. deck_check also counted Battle Cry Goblin by mistake. Kept: each one gives repeatable haste when Krenko is recast and has another job. Move them to `signature.repeatable`.
2. Eldrazi Monument: "you must sacrifice him or the Monument". You sacrifice the Monument only if you can't sacrifice a creature. If Krenko is your only creature, Krenko must go. Kept as the finisher.

## Corrected

1. Signature figure: 35% → 28% (1 - C(96,10)/C(99,10)).
2. firedBy says "turn 2 with Sol Ring". Sol Ring puts Krenko out on turn 2, and he attacks on turn 3. A turn-2 attack also needs Arena of Glory.
3. Structure reason: "19 Goblin lords/kindred". The query returns 16 mono-red cards, and only 6 of them are +1/+1 lords. The template choice still holds.
4. War Room: drawing costs {3}, {T} and 1 life, not just 1 life.
5. Purphoros: it survives creature wipes only while your devotion to red is under five. Once it is a creature, exile, bounce and -X/-X wipes take it.
6. Karlach: first strike lasts until end of turn, so it carries into the extra combat.
7. Goblin King: it also gives opponents' Goblins +1/+1 and mountainwalk. With 29 Mountains in this deck, their Goblins are unblockable against you.
8. Rundvelt Hordemaster: you can cast the exiled card only if it is a Goblin creature card.

## Checked and holding

- Shared Animosity and Pip-Boy 3000 trigger ordering. Both trigger on attack, and you order them above Krenko's trigger. Krenko's ruling says the token count uses his power when the trigger resolves.
- Talon Gates of Madara and U.S.S. Defiant phase out Krenko (with his equipment) against any wipe type. They never protect the tokens. Talon Gates' {4} ability works from hand with no timing restriction.
- Firebender Ascension copies resolve first (ruling).
- No Game Changers, no two-card infinite combos, no land destruction, no tutors.
- No role depends on an opponent's choice.
- Profile checklist: all items met.
