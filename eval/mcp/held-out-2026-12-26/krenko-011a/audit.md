# Claims audit: Krenko's Tin Street Mob (Drill 8, rules v0.1.1)

Fresh agent that had not seen the build, 2026-12-26. Every card in the deck, the 23 considered cards and the win-plan and Field Orders text were checked with `card_lookup`, and with `card_rulings` where needed (Krenko, Two-Handed Axe, Roaming Throne, Shared Animosity, Purphoros, Mithril Coat, Strionic Resonator, Howlsquad Heavy). Game Changers were checked against `is:gamechanger id<=r` (17 cards, none in the deck).

**Summary: 2 struck, 16 corrected.** No card's only reason was struck, so no slot needs a replacement. Corrections were applied to deck.deck.json (card notes, win plan, checklist, considered, signature) and recorded in `claimsAudit`. notes.md was not edited; its corrected lines are listed below.

## Struck

1. notes.md, Signature: "the exact figure is probably just below 80% and rounds up". This is a "probably" note, and the recount below makes it moot.
2. Goblin Recruiter (considered): "a known combo enabler in Goblin decks". The note names no combo and none was verified. The cut stands on "broad tutor".

## Corrected

1. **Purphoros**: "usually not a creature (devotion under 5)". Krenko (R), Purphoros (R) and one RR lord already make 4 devotion, so one more red permanent turns it into a 6/5. Indestructible stops destroy wipes only. Exile, -X/-X and bounce wipes take it while it is a creature. The same fix went into the win plan backup, afterWipe and the protection checklist.
2. **Win plan backup**: "Krenko recast plus one attack refills the board". A recast Krenko is a 1/2 with no counters, so his first attack makes 2 tokens (3 with Rising of the Day).
3. **Win plan and Sequencing**: "turn 3 with haste" from the listed sources. With three lands, only Arena of Glory gives same-turn haste. Its {R}, {T} and exert give {R}{R}, so Mountain plus Mountain plus Arena casts Krenko with haste. The other haste sources cost 3 themselves, or cost Krenko plus an equip, which is 4 or more mana. Sol Ring ramp is the other route.
4. **Sol Ring**: "turn-2 Krenko with haste from Lavaspur Boots". Casting the Boots, equipping them and casting Krenko costs 5 mana, and turn 2 with Sol Ring gives 4. Turn-2 haste works only with Arena of Glory as the second land.
5. **Signature enablers**: the build counted 14 enablers (80%). The real count is 11. Roaming Throne, Strionic Resonator and Seize the Day repeat an attack but cannot make one happen, so they now sit under repeatable. With 11 enablers the chance is **71% by turn 3**, under the 80% target. Krenko himself is on record as the repeatable enabler.
6. **Krenko, Mob Boss and Fable**: "no untapper in the deck". Seize the Day untaps target creature, once per cast and once more with flashback. There is still no repeatable untap, so no loop.
7. **Fable / Reflection of Kiki-Jiki**: "copies nonlegendary Goblins". It copies any other nonlegendary creature you control. Copying Goblin Matron repeats the tutor every turn, and the table should hear about that.
8. **Skullclamp** (note and checklist): "a 1/1 token dies at once". That holds only with no lord out. Lords make the tokens 2/2 or bigger, and then they survive the Clamp.
9. **Shared Animosity**: "per other attacking Goblin". The real text is per other attacking creature that shares a creature type, which gives the same result for an all-Goblin attack.
10. **Howlsquad Heavy**: "speed rises once per turn when an opponent loses life". Speed rises only on your turn (per the ruling, the trigger cares about life loss during your turn). Max speed is 4.
11. **Mithril Coat**: "attaches as it enters". An enters trigger attaches it to a target legendary creature you control (per the ruling, it doesn't enter attached).
12. **Arena of Glory**: "Exert: {R}{R}". The cost is {R}, {T} and exert, for {R}{R}: one extra mana.
13. **Skirk Prospector**: "saves tokens from exile or theft". Sacrificing gets mana from those tokens, but they still leave.
14. **Aggravated Assault** (cut reason): "board loop with attack Treasures". The real loop is with Howlsquad Heavy at max speed and five or more Goblins. Heavy taps for {R} per Goblin, which pays the {3}{R}{R}, and Assault untaps it. The Treasure makers (Pick-Axe, Fable token, Face-Breaker) give about 3 a combat, which is not enough alone. It stays cut.
15. **Mines of Moria** (cut reason): "needs a graveyard this deck doesn't fill". Each use costs {3}{R} and exiles three graveyard cards, and the deck fills its graveyard slowly.
16. **notes.md**: "Only Den of the Bugbear can enter tapped". Dwarven Mine enters tapped until three other Mountains are out, which means turns 1-3. Castle Embereth and Arena of Glory enter tapped with no Mountain out.

## Confirmed (main ones)

- **Trigger ordering** (Two-Handed Axe, Shared Animosity before Krenko). Confirmed by CR 603.3b: you put your own simultaneous triggers on the stack in any order. Under CR 405.5 the last one added resolves first. So put Krenko's trigger on the stack first and the pump resolves first. The Axe ruling says the doubling uses power as the ability resolves. Krenko counts his power when his trigger resolves (the Krenko ruling uses his last known power if he leaves). Axe first gives 2P+1 tokens and Krenko first gives P+1. Activating Goblin Burrows, Castle Embereth or Battle Cry Goblin with the trigger on the stack works for the same reason.
- **Krenko's tokens** are not attacking (Krenko ruling) and enter untapped.
- **Roaming Throne naming Goblin** makes Krenko trigger twice, and each instance resolves separately (Roaming Throne ruling).
- **Strionic Resonator** copies the trigger, and the copy's choices are made when it resolves.
- **Mizzium Mortars overload and Delayed Blast Fireball are one-sided.** Fireball deals 5 when cast from exile.
- **Combat Celebrant with Reflection of Kiki-Jiki** is an unbounded combat loop, given {1} per copy from attack Treasures. Cutting Celebrant is correct.
- Every other card note matches the card text.

## Bracket findings (rules)

- No Game Changers, no extra turns, no land destruction.
- **No two-card infinites.** Pairs checked:
  - Reflection with any untapper: none in the deck.
  - Krenko, Mob Boss with an untapper: none.
  - Howlsquad Heavy with an untap-all: none.
  - Goblin Bombardment with free recursion: none.
  - Seize the Day is a one-shot untap.
- **No three-or-more-card board loop found in the 99.**

## Auditor brief items

- **Opponent-dependent roles:** none. Chaos Warp and Wild Magic Surge put a permanent onto the opponent's battlefield, but those are side effects with no "may" in the opponent's hands. Professional Face-Breaker and Moria Marauder need combat damage to a player, which blocks can stop on a narrow attack but not on a wide one.
- **Package sizes:** the default template is used and no package has a size reason to check. The role counts in notes.md match deck_check.
- **Cards against Krenko's text:** none. Goblin Rabblemaster forces Krenko and the tokens to attack, which Krenko wants anyway, and the cost of losing blockers is noted. Dropkick Bomber's sacrifice clause carries "never on Krenko". Lightning Greaves (shroud) was rightly cut under 4.8.

## Profile checklist (from deck_check)

| Item | Result |
|---|---|
| No mana rocks that don't assist the plan | **Met.** Sol Ring is the only rock and it is exempt. Its note names turn-2 Krenko (corrected). Herald's Horn, Urza's Incubator and Idol of Oblivion don't tap for mana. |
| Target win turn 7-8 | **Met on paper.** The target is turn 8, untested, with no goldfish game. |
| Tutors avoided, thematic allowed | **Met.** Goblin Matron is thematic (a Goblin card is the theme). Sword of the Animist is a land search. Reflection copying Matron repeats it: tell the table. |
| Bracket 2 land destruction | **Met.** None. Wild Magic Surge can hit one land once, with no loop. |
| Multi-card board loops avoided | **Met.** None in the deck. Aggravated Assault, Combat Celebrant, Kiki-Jiki and Goblin Recruiter are cut. |
| Mana profile: consistency | **Met, with a note.** 34 red sources and 4 colorless lands, each with a job. Den of the Bugbear has a job. Dwarven Mine enters tapped on turns 1-3, so hold it until three other Mountains are out. |
| Export format: archidekt | **Met.** export.txt is in Archidekt format. |

**Misses: none.** One target is missed outside the profile: the signature chance is 71% by turn 3 after the recount, under the 80% target. A repeatable enabler is on record, so deck_check accepts it. If the player wants 80%, the auditor suggests swapping a weak plan card for another single-card haste source. Fervor, already considered, is the cheapest exact fit. Arena of Glory is the only same-turn haste on turn 3, so the 80% figure measures holding a haste source, not attacking on turn 3.

Standing warnings (wipe answers) are unchanged. The Field Orders already say that the rebuild is the deck's answer.
