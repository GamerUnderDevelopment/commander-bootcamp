# Krenko, Tin Street Kingpin: blind 4-way verdict (W / X / Y / Z)

Judge: fresh agent, blind to how the decks were built. I read only deck-W/X/Y/Z.txt.
Card text was checked with `card_lookup` / `card_rulings` on 2026-12-26.
Game Changer probe: `is:gamechanger id<=R` (17 results). None of those cards are in any list.

Key rulings that shape the evaluation (Krenko, Tin Street Kingpin rulings, 2019-05-03):
- The tokens Krenko makes are **not attacking** and can't attack this combat, even with haste. So extra combats (with haste) are what turn Krenko's trigger into damage on the same turn.
- If Krenko leaves the battlefield in response, you still get tokens equal to his last known power.
- Firebender Ascension (2025-10-02 rulings): the copy resolves before the original. On a Krenko trigger, the copy adds a counter and makes tokens, then the original adds a counter and makes even more tokens.

## Shape

| | W | X | Y | Z |
|---|---|---|---|---|
| Lands | 38 | 38 | 38 | **37** |
| Creatures (Purphoros counted, Defiant not) | 28 | 26 (+Reflection of Kiki-Jiki) | 23 | 27 |
| Equipment | 11 | 9 | 9 | 8 |
| Extra combats | 2 (Karlach, Hexplate Wallbreaker) | 1 (Seize the Day, flashback = 2 uses) | 3 (Combat Celebrant, Relentless Assault, Seize the Day) | 5 (Karlach, Hexplate, Relentless Assault, Seize the Day, World at War w/ rebound) |
| Trigger copiers | 1 (Firebender Ascension) | 2 (Roaming Throne, Strionic Resonator) | 0 | 0 |
| Mana artifacts beyond Sol Ring | 0 | Urza's Incubator, Herald's Horn (reducers) | Patchwork Banner, Herald's Horn | Patchwork Banner, Heraldic Banner, Ruby Medallion |

## Deck by deck

### W
- **Krenko attacking early and safely:** haste from Goblin Chieftain, Goblin Warchief, Howlsquad Heavy, Smellerbee, Swiftfoot Boots, Ring of Valkas, Arena of Glory and Hall of the Bandit Lord. Protection from Swiftfoot, Champion's Helm (hexproof on a legend), Mithril Coat (flash, indestructible), Unstable Molecule Suit (equip commander {2}), U.S.S. Defiant (flash phase-out), Talon Gates of Madara (phase-out) and Untimely Malfunction (redirect). This is the deepest Krenko-protection package of the four.
- **Card flow:** Skullclamp, Smellerbee (discard your hand, then draw one card per attacker), Laelia, Light Up the Stage, Reckless Impulse, Wrenn's Resolve, Inspired Tinkering, Outpost Siege, Dark-Dweller Oracle, Professional Face-Breaker, Pip-Boy loot, War Room and Rundvelt Hordemaster. The flow is strong and spread across many cards.
- **Interaction:** Abrade, Chaos Warp, Fiery Confluence, Lightning Bolt, Untimely Malfunction, Vandalblast, Volley Veteran, Goblin Trashmaster, plus Goblin Bombardment and Siege-Gang pings. This is adequate. The only sweeper is Fiery Confluence's 1-damage mode.
- **Wipe recovery:** Mithril Coat and Defiant both have flash and save Krenko. Molecule Suit, Eldrazi Monument, Squee (recast from the graveyard), Rundvelt, Sokenzan and Siege-Gang refill the board. The recovery is good.
- **Closers:** Impact Tremors, Purphoros, General Kreat and Terror of the Peaks (which hits hard alongside Krenko token bursts), Shared Animosity and Goblin War Drums.
- **Flags:** no rules breaks. Eldrazi Monument's upkeep sacrifice is a real cost, but tokens cover it. Hall of the Bandit Lord enters tapped and costs life. There are only 2 extra combats.

### X
- **Krenko attacking early and safely:** haste from Chieftain, Warchief, Howlsquad, Smellerbee, Hammer of Purphoros, Rising of the Day, Swiftfoot, Lavaspur Boots, Arena and Hanweir Battlements. Protection from Swiftfoot, Lavaspur (ward 1), Champion's Helm, Mithril Coat, Defiant, Hexing Squelcher (ward: pay 2 life on everything) and Untimely Malfunction.
- **Card flow:** Skullclamp, Smellerbee, Saw, Idol of Oblivion, Fable chapter II, Goblin Ringleader, Goblin Matron (thematic tutor), Herald's Horn, Icon of Ancestry, Moria Marauder, Face-Breaker, Rundvelt and Muxus. This has the highest Goblin density of the four, and it shows.
- **Interaction:** Abrade, Chaos Warp, Lightning Bolt, Mizzium Mortars (overload is one-sided), Delayed Blast Fireball (one-sided), Wild Magic Surge, Goblin Negotiation, Untimely Malfunction, Vandalblast, Volley Veteran and Trashmaster. This is the best interaction suite, with two one-sided sweepers.
- **Wipe recovery:** Mithril Coat, Defiant, Rundvelt, Sokenzan, Muxus refill and Idol. Medium.
- **Doing the thing:** Roaming Throne (Goblin) doubles Krenko's attack trigger, and Strionic Resonator copies it. But the deck has only one extra-combat card, so most Krenko tokens attack next turn instead of this one. Goblin Rabblemaster forces the small Goblins to attack every combat, which can throw tokens away.
- **Flags:** **Urza's Incubator** is a pure cost reducer for Goblin creature spells. Only about 22 of the deck's 61 nonland cards are Goblin creatures (about 36%), so it fails the "about two-thirds of spells get the discount" exemption. Herald's Horn is the same kind of reducer, though it also draws cards, so it is a softer flag. Reflection of Kiki-Jiki has no untapper in the list, so there is no infinite loop (checked).

### Y
- **Krenko attacking early and safely:** Bloodsworn Steward (commander +2/+2 and haste), Chieftain, Warchief, Howlsquad, Rising of the Day, Swiftfoot, Hanweir and Arena. Protection from Swiftfoot, Commander's Plate, Mithril Coat, Unstable Molecule Suit and Defiant. Opal Palace and Forge of Heroes add +1/+1 counters to a recast Krenko, which is a nice touch.
- **Card flow:** Skullclamp, Big Score, Unexpected Windfall, Tome of Legends, Idol of Oblivion, Inti, Chandra (+1 card or 2 damage), Outpost Siege, Crown of Gondor (monarch), Herald's Horn, Face-Breaker and Rundvelt. Good.
- **Interaction:** Abrade, Chaos Warp, Fiery Confluence, Lightning Bolt, Massive Raid, Outnumber, Mizzium Mortars, Vandalblast, Chandra -3, Volley Veteran and Trashmaster. Good.
- **Wipe recovery:** Mithril Coat, Suit, Plate, Defiant, Hordeling Outburst, Krenko's Command, plus Opal Palace on the recast. Medium.
- **Doing the thing:** 3 extra combats, and Pennon Blade and Crown of Gondor scale with board width. However, it runs only 23 creatures and about 16 Goblins besides Krenko, which weakens Rundvelt, Herald's Horn, Vanquisher's Banner and Shared Animosity.
- **Flags:** **Patchwork Banner** is a mana rock with an anthem attached, so it breaks the "no plain mana rocks" rule at the margin. Herald's Horn has a weak discount base here (about 16 Goblin creatures).

### Z
- **Krenko attacking early and safely:** Chieftain, Warchief, Howlsquad, Smellerbee, Swiftfoot, Roar of Resistance (tokens only) and Hanweir. Protection from Swiftfoot, Champion's Helm, Commander's Plate, Unstable Molecule Suit, Defiant, Deflecting Swat (free with a commander out), Untimely Malfunction and Warping Wail.
- **Card flow:** Skullclamp, Smellerbee, Tome of Legends, Idol of Oblivion, Ringleader, Matron, Court of Embereth (monarch), War Room, Face-Breaker and Rundvelt. This is the thinnest flow of the four, with no impulse draw spells.
- **Interaction:** Abrade, Blazing Volley, Chaos Warp, Deflecting Swat, Untimely Malfunction, Vandalblast, Warping Wail, Volley Veteran and Trashmaster. It has no cheap burn for creatures with more than 1 toughness, so this is the weakest suite.
- **Wipe recovery:** Suit, Plate, Defiant, Swat, Rundvelt, Searslicer Goblin and Court. Medium-low.
- **Doing the thing:** the most extra combats (5, with World at War rebounding), plus Konda's Banner on Krenko (+2/+2 to red Goblins), Two-Handed Axe, Brambleguard Captain and Most Valuable Slayer. This has the highest damage ceiling.
- **Flags:** **37 lands breaks the 38-land floor.** It also runs **Patchwork Banner and Heraldic Banner**, two mana rocks with an anthem attached, which breaks the "no plain rocks" rule at the margin. Ruby Medallion passes the cost-reducer test: about 47 of 62 nonland cards are red (about 76%). Warping Wail needs {C}, and the deck has only 5 colorless sources (Sol Ring, Command Beacon, Hanweir, Rogue's Passage, War Room).

## Scores

| Deck | Consistency & flow | Doing the thing | Resilience | Ceiling | Interaction | Total /50 |
|---|---|---|---|---|---|---|
| W | 8 | 8 | 9 | 8 | 7 | **40** |
| X | 8 | 7 | 7 | 7 | 9 | **38** |
| Y | 7 | 8 | 7 | 7 | 8 | **37** |
| Z | 6 | 9 | 6 | 9 | 6 | **36** |

## Ranking

1. **W (40).** It meets every profile rule. It has the best Krenko protection, with two flash answers to a wipe (Mithril Coat, Defiant) plus Talon Gates. Its many draw sources keep it refuelled through turns 7-8. Firebender Ascension doubles the Krenko trigger once it is charged, and Karlach and Hexplate turn fresh tokens into attackers. It gives up some sweeper interaction and runs only 2 extra combats, but it is the most consistent at "attack every turn and grow Krenko."
2. **X (38).** This is the best Goblin engine: Matron, Ringleader, Muxus, Herald's Horn and Icon. It also has the best removal, with two one-sided sweepers. It loses points because one extra combat means Krenko's tokens usually attack a turn late, and Rabblemaster's forced attacks can waste them. Urza's Incubator is a profile break: it is a type reducer with about 36% coverage, short of the two-thirds bar.
3. **Y (37).** It has good haste and protection for the commander (Bloodsworn Steward, Plate, Coat, Suit), 3 extra combats and solid removal. With only 23 creatures, its Goblin-payoff cards underperform, and Patchwork Banner is a marginal rock flag.
4. **Z (36).** It has the highest ceiling (5 extra combats, Konda's Banner) but the thinnest card flow, the weakest removal, only 37 lands, and two anthem rocks. It is the most likely to "do the thing" big, and the least likely to do it reliably. That is the wrong trade under "consistency over doing the thing."

**Ties:** none on total. Y beat Z by 1 point, and I confirmed the order with the profile's consistency-first rule: Z has a hard rule break (lands) on top of its rock flags.

## What I would pilot

**W**, with these swaps (all replacement cards checked via `card_lookup`):
1. Eldrazi Monument -> **Seize the Day**: it untaps Krenko and adds a combat, with flashback. It replaces an upkeep sacrifice tax.
2. Hall of the Bandit Lord -> **Hanweir Battlements**: it enters untapped and grants haste for {R}, without the life cost.
3. Ring of Valkas -> **Goblin Ringleader**: haste plus card advantage, and the deck already has plenty of haste.
