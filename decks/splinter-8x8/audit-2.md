# Claims audit 2: Splinter 8x8, pillowfort out (2026-12-18)

Fresh agent; had not seen the build. Scope: the "Pillowfort out, evasion and haste in" change (OUT Ghostly Prison, Propaganda, Sphere of Safety, Windborn Muse, Great Teacher's Decree, Cloud of Faeries; IN Midnight Pathlighter, Keeper of Keys, Lightning Greaves, Swiftfoot Boots, Triton Shorestalker, Wispdrinker Vampire; Teferi's Veil moved to Protection). Card text and rulings were checked with `card_lookup`, `card_rulings` and `scryfall_search` on 2026-12-18. `deck_check` passes: 100 cards, all slot counts match, color identity BUW, no Game Changers.

## Struck

None. No claim about the new cards is false enough to remove. The items below are wrong in detail and need rewording.

## Corrected

1. **Keeper of Keys card note**: "while you're the monarch, your creatures can't be blocked each turn."
   Field Orders: "Keeper of Keys: you're unblockable only while you're the monarch".
   The card reads "At the beginning of your upkeep, if you're the monarch, creatures you control can't be blocked this turn." The rulings say it checks as your upkeep begins, and again on resolution. So: (a) nothing happens the turn you cast Keeper; the first unblockable turn is your next turn, if you're still the monarch at that upkeep; (b) once it resolves, the whole team is unblockable for that turn, including creatures that enter later (the ruling covers Foot tokens and ninjutsu entries); losing the monarch later in that turn does not undo it; (c) "you're unblockable" should say "your creatures". The monarch passes when a creature deals combat damage to you; that creature's controller takes it. That part of the note is correct.
   Suggested text: "Monarch on entry (a card each end step). At your upkeep, if you're still the monarch, your creatures can't be blocked that turn. Nothing the turn you cast it. A creature that deals combat damage to you takes the monarch for its controller."

2. **Protection packageWhy**: "4 plus Akroma's Will and Lightning Greaves (shroud on Splinter): a wipe answer by turn 7 in about half of games".
   Lightning Greaves does not answer a wipe: shroud stops targeted removal only. It also works against the one answer to every wipe type: Clever Concealment targets, so it can't phase out a Splinter wearing Greaves. Phasing out the Greaves alone doesn't phase out the creature. Greaves can't be moved off at instant speed, because equip is sorcery-speed. Grand Abolisher only stops wipes cast on your turn. The odds hold without Greaves: 4 plus Akroma's Will (5 cards) is about 55% by turn 7 (14 cards seen), and about 76% with the 4 counterspells.
   Suggested text: "4 plus Akroma's Will: a wipe answer by turn 7 in about half of games, three quarters counting the 4 counterspells. Greaves protects Splinter from targeted removal, not from wipes, and blocks Clever Concealment from saving him; Greaves' equip {0} rebuilds fastest after a wipe."
   Add to Field Orders, Protection and haste: "If a wipe is likely and you're holding Clever Concealment, move Greaves off Splinter on your turn."

3. **Evasion and haste packageWhy**: "team-wide evasion (Midnight Pathlighter, Keeper of Keys) and haste equipment ... one of these by turn 7 in about 46% of games".
   46% is right for any 1 of the 4 cards (`deck_check` agrees). But haste doesn't get a blocked attacker through, and the packageWhy names blocked attackers as the bottleneck. Only the two team-evasion cards fix that: about 26% to see one by turn 7. Suggested addition: "(26% for Pathlighter or Keeper alone; the equipment adds haste, not evasion)."

4. **Engine role "Evasion to start ninjutsu"** lists Lightning Greaves and Swiftfoot Boots. Haste is not evasion. Either rename the role "Evasion and haste to start ninjutsu" or move the equipment to a "Haste (post-wipe restart)" role.

5. **Lightning Greaves card note**: "don't put it on a creature that needs Splinter's {1}{U}, Higure, Rogue's Passage or Clever Concealment."
   The list leaves out Turtle Lair ("{3}, {T}: Target Ninja or Turtle can't be blocked"); the Field Orders version includes it. Add Turtle Lair to the note.

6. **Mirror Entity X=0 finish vs Kaito's emblem** (Foot alpha Field Orders: "**X=0 kills your board**"; Mirror Entity note: "X=0 kills your creatures"). This came up while checking Tetsuko against Kaito and Entity. Mirror Entity gives all creature types and sets base P/T. The ruling says effects that raise P/T still apply on top of the new base. So with a Kaito, Bane of Nightmares +1 emblem ("Ninjas you control get +1/+1"), every creature is a Ninja and becomes 1/1, and **nothing dies**. If Kaito has made an emblem, the X=0 drain wave is off; use Phyrexian Altar instead. Add one line to Field Orders and to the Mirror Entity note.

7. **Deck description** (stale): "a tempo, pillowfort and evasion shell". Pillowfort is gone; change it to "tempo, evasion and haste shell". notes.md line 3 says the same thing ("tempo/pillowfort/evasion shell").

8. **Saved pool** (stale): the "Attack taxes" query still points at slot "Pillowfort", which no longer exists. Remove the query or retarget it.

9. **Archidekt export** (stale): splinter-8x8.archidekt.txt still lists Ghostly Prison, Propaganda, Sphere of Safety, Windborn Muse [Pillowfort] and Teferi's Veil [Pillowfort,Protection]. Re-run `deck_export`.

## Confirmed

- **Ninjutsu returns a shrouded or hexproof attacker.** In the ninjutsu reminder text (e.g. on Kaito, Bane of Nightmares and Prosperous Thief), "Return an unblocked attacker you control to hand" comes before the colon and doesn't say "target". It is a cost, so shroud and hexproof don't stop it. The equipment stays on the battlefield, unattached; re-equip Greaves for {0} in main phase 2.
- **Greaves: equip {0} at sorcery speed.** Equip is sorcery-speed (Swiftfoot Boots' reminder text says so; the rule applies to all equip). Ruling: one Greaves can't give haste to two new creatures in one turn. If it leaves a creature before that creature attacks, the creature can't attack. So "cast a creature, equip, attack, then ninjutsu" works for one creature per turn. The synergy point "Lightning Greaves' equip {0} gives a recast creature haste to restart ninjutsu" is correct.
- **Greaves on Splinter.** Splinter's doubling is a static ability that targets nothing, so shroud costs it nothing. Shroud does stop his own "{1}{U}: Target Ninja" from targeting him, and blocks Higure ("{2}: Target Ninja creature"), Rogue's Passage ("Target creature"), Turtle Lair ("Target Ninja or Turtle") and Clever Concealment ("target nonland permanents"). All five target.
- **Swiftfoot Boots note**: hexproof only stops opponents' targeting, so Splinter's {1}{U} still works; Equip {1}. Correct.
- **Midnight Pathlighter note**: "can't be blocked except by legendary creatures" covers every Foot token and doesn't care about size, so Kaito's emblem and Mirror Entity don't turn it off. Correct. Caveat: opposing legendary creatures, usually commanders, can still block. The sim assumes none do.
- **Wispdrinker Vampire note and synergy point**: "Whenever another creature you control with power 2 or less enters, each opponent loses 1 life". The ruling says power is checked only as the creature enters. Foot tokens (1/1, tapped and attacking) trigger it. Anointed Procession's extra tokens each enter separately, so each one triggers. Moonblade Illusions and Orochi manifests also trigger it. Not covered: Mist-Syndicate Naga copies (3/1), Black Market Connections changelings (3/2), and Foot tokens under two Kaito emblems (3/3; one emblem makes them 2/2, which still counts). Not a Ninja, so Splinter doubles it only while Mirror Entity is active, and Foot tokens enter before you'd activate Entity.
- **Triton Shorestalker note**: unblockable 1-drop, Merfolk Rogue; Prosperous Thief triggers on "Ninja or Rogue creatures". Correct.
- **Tetsuko considered reason**: "Creatures you control with power or toughness 1 or less can't be blocked." Kaito's emblem makes Ninjas, Foot tokens included, 2/2 or bigger, and Mirror Entity at X≥2 raises everything, so Tetsuko stops working on the creatures that matter. It still covers 1-power non-Ninjas, but those openers are already evasive. Ruling: a creature already blocked stays blocked if its power drops later. Correct.
- **Keeper of Keys, monarch**: becomes monarch on entry; draws at the monarch's end step; "Whenever a creature deals combat damage to the monarch, its controller becomes the monarch" (ruling). The "Combat damage to you passes the monarch" part is correct (see Corrected 1 for the timing).
- **Teferi's Veil, Field Orders**: it triggers on "Whenever a creature you control attacks"; Foot tokens enter attacking and are never declared, so they don't phase out. Correct. Two additions for the same reason: Ninjas put in with ninjutsu weren't declared either and don't phase out, and creatures dealt lethal combat damage die first (ruling: the trigger comes after damage). Splinter is protected only if he attacked.
- **Clever Concealment** answers destroy, exile, -X/-X and sacrifice wipes (phasing). **Flawless Maneuver** is free with a commander out and stops destroy only. **Grand Abolisher's** text is quoted correctly.
- **Considered**: Tormented Soul and Mist-Cloaked Herald are not Rogues (Spirit; Merfolk Warrior). Correct.
- **Structure**: the counts add to 99 and match the cards in each slot.

## Bracket and profile

- **Game Changers**: none. All 6 new cards, plus the suggested swaps below, pass `-is:gamechanger`; `deck_check` flags none in the list.
- **Two-card infinite combos**: none found among the new cards or between them and the existing list. Wispdrinker drains once per creature entry and has no loop partner; nothing in the list untaps or recurs creatures for free. Mirror Entity + Phyrexian Altar + drainers is a one-shot finish, not a loop. Keeper's monarch and Pathlighter's venture are not combo pieces.
- **Profile**: Lightning Greaves and Swiftfoot Boots are not mana rocks. Tutors are unchanged (Higure only). No land destruction. The target win turn of 7-8 is still **missed** (sim below).
- **claimsAudit field**: points at audit.md. Update it to cite this file.

## Simulation

Scripts: <scratchpad>/audit-splinter8b/ (sim_old.py is the earlier audit's sim; sim_new.py adds the new cards; sim_swaps.py tests the swaps). Goldfish, 3 opponents at 40, 4000 games, draw on turn 1, one free mulligan. New mechanics modeled:
- Pathlighter: team unblockable while on the battlefield, assuming no legendary blockers.
- Keeper: team unblockable from the upkeep after it lands, plus a monarch draw each end step; no opponent takes the monarch.
- Greaves/Boots: haste on one new creature per turn, {0}/{1}.
- Wispdrinker: drains 1 per power-2-or-less entry, including blocked Foot tokens.
- Triton: unblockable 1-drop.

Evasive-only mode: a creature connects only if it flies, is unblockable, enters by ninjutsu, or Pathlighter/Keeper (or a precombat Akroma's Will) is active. The old list was re-run in the same sim with Black Market Connections for Hoard Robber.

| List | Mode | Median kill turn | By turn 8 | By turn 10 |
|---|---|---|---|---|
| Earlier audit (recorded) | no blockers | 9 | 36-38% | n/a |
| Old list, this sim | no blockers | 9 | 36-37% | 66-67% |
| **New list** | **no blockers** | **9-10** | **32-34%** | **66%** |
| Earlier audit (recorded) | evasive-only | 15 | 3-4% | n/a |
| Old list, this sim | evasive-only | 14-15 | 4-5% | 15-18% |
| **New list** | **evasive-only** | **12** | **8-9%** | **28-31%** |

Ranges cover the Mirror Entity X=0 option on/off and Akroma's Will counted or not counted as team evasion.

How to read it:
- With no blockers the new list is about 3 points slower by turn 8. Great Teacher's Decree's pump left, and the equipment and evasion cards add little when nothing blocks.
- Against blockers the new list is clearly better: median 15 to 12, and it kills by turn 10 about twice as often.
- The goldfish can't measure the main value of Greaves and Boots (rebuilding after a wipe, protecting Splinter).
- It also no longer counts the pillowfort's defensive value.
- The target turn of 7-8 is still missed under both models.

## Suggested swaps

1. **Teferi's Veil -> Guardian of Faith** ({1}{W}{W} Creature, Flash, Vigilance, 3/2: "When this creature enters, any number of other target creatures you control phase out"). Not a Game Changer; W, within BUW.
   - Veil protects only creatures that were declared as attackers and survived combat damage. That leaves out Foot tokens, ninjutsu entries and a Splinter who stayed home.
   - Guardian phases out any of your creatures at instant speed in response to a wipe, Foot tokens and ninjutsu'd Ninjas included. It also leaves a 3-power body behind.
   - Like Clever Concealment, it targets, so it can't save a Splinter wearing Greaves (see Corrected 2).
   - It doesn't change the goldfish numbers; this swap is for protection.
2. **Optional: Swiftfoot Boots -> Levitation** ({2}{U}{U} Enchantment: "Creatures you control have flying"). Not a Game Changer; U.
   - In the evasive-only sim: by turn 10 rises from 30% to 35%, by turn 8 from 8% to 10%, and the median holds at 12 (no-blockers mode unchanged).
   - Foot tokens enter with flying. It's an enchantment, so it survives creature wipes like the rest of the finisher.
   - Flyers and reach creatures can still block.
   - The player asked for both equipment pieces, so this is optional. Its gain (about 5 points) is real but small.
   - Also tested: **Eldrazi Monument** for Teferi's Veil. Not recommended. It gained only about 3 points against blockers, cost about 2 points with no blockers, and its +1/+1 also turns off the Mirror Entity X=0 finish.
