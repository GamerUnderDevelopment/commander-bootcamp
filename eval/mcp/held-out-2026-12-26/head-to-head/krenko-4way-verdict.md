# Blind verdict: Krenko, Tin Street Kingpin, four decks (P / Q / R / S)

Judged on 2026-12-26 from the four list files alone. All card text was checked with `mtg-deck` card_lookup / card_rulings. `is:gamechanger id<=r` returns 17 cards, and none of them appear in any of the four lists.

Krenko ruling that matters: the tokens from his trigger are **not attacking** (attackers are already declared), so extra combats are what let the tokens join in. If Krenko leaves the battlefield in response, the trigger still uses his last known power.

Every attack trigger (Two-Handed Axe, Shared Animosity, Legion Warboss mentor, Most Valuable Slayer, Roar of Resistance) can be stacked to resolve *before* Krenko's trigger. Instant pumps (Trumpet Blast, Burn Bright, Castle Embereth, Goblin Burrows, Purphoros) can be used while his trigger is on the stack. All of them therefore count as growing Krenko's power before the tokens are made.

## Shape

| | P | Q | R | S |
|---|---|---|---|---|
| Lands | **37** (30 Mountain + 7) | 38 | 38 | 38 |
| Creatures | 26 | 26 | 25 | 20 |
| Equipment | 7 | 9 | 9 | 14 |
| Extra-combat cards | 5 | 5 | 2 | 5 |
| Trigger copiers | 0 | Kiki (no Krenko) | Roaming Throne, Strionic Resonator, Kiki | Kiki |

## 1. Krenko attacking early and safely

**Haste on the turn he is cast** (only cards that work alongside a 3-mana Krenko on that turn):
- **Turn 3:** Arena of Glory (R into it, exert for RR with haste, plus one land; in Q, R and S), Hall of the Bandit Lord (Q, S), and Goblin Motivator played earlier (S).
- **Static haste already on the board:** Goblin Chieftain, Goblin Warchief and Howlsquad Heavy (Krenko is a Goblin), Smellerbee, Rising of the Day, Hammer of Purphoros (R), Bloodsworn Steward (Q).
- **Turn 4 or 5:** Hanweir Battlements (needs 5 lands), Lavaspur Boots (5 mana from scratch), Swiftfoot Boots (4 mana if already on the board), Battle Cry Goblin (R, 5 mana).
- P has no turn-3 haste land. Q and S have two, R has one, and S also has Motivator.

**Keeping him alive and connecting:**
- P: Swiftfoot, Champion's Helm, Commander's Plate, Unstable Molecule Suit, U.S.S. Defiant, Deflecting Swat, Goblin War Drums, Rogue's Passage, Most Valuable Slayer (first strike), Untimely Malfunction (can't block). Good.
- Q: Swiftfoot, Helm, Plate, Mithril Coat, Defiant, Goblin Chirurgeon, War Drums, Legion Loyalist (first strike, trample, can't be blocked by tokens), Rogue's Passage. Good.
- R: Swiftfoot, Helm, Mithril Coat, Defiant, Hexing Squelcher (ward: pay 2 life), Lavaspur (ward 1), Rogue's Passage. No Plate and no War Drums, so it is the thinnest.
- S: Swiftfoot, Plate, Mithril Coat, Brotherhood Regalia (unblockable, ward 2), Plaza of Heroes, Talon Gates, Defiant, Chirurgeon, War Drums, Sticky Fingers, Eldrazi Monument, Hero's Heirloom (trample). By far the best.

**Growing his power before the trigger resolves:**
- P is the purest "grow Krenko" list:
  - Brambleguard Captain (+2 at combat), Most Valuable Slayer, Trumpet Blast, Roar of Resistance, Konda's Banner (+2/+2 on Krenko himself, per its rulings)
  - Plate, Helm, Molecule Suit, Two-Handed Axe, Shared Animosity, Rising of the Day, Heraldic Banner and Patchwork Banner
  - Lords: Goblin King, Chieftain, Trashmaster, Hobgoblin Bandit Lord, Rundvelt Hordemaster, Dropkick Bomber
- S has the biggest single jumps: Blackblade Reforged (+1 per land for 3 to equip), Andúril (+3, plus two attacking Spirits), Plate, Heirloom, Stoneforge Masterwork, Bravado and Burn Bright, on top of the shared lords and pumps.
- Q has Stoneforge Masterwork, Bravado, Bloodsworn Steward, Coat of Arms, Quest for the Goblin Lord and Plate.
- R relies on lords, Icon of Ancestry, Goblin Burrows and Two-Handed Axe, and makes up for it with Roaming Throne, which makes Krenko's trigger happen twice.

## 2. Wide-board payoffs

All four run Impact Tremors, Purphoros, General Kreat, Goblin Bombardment, Siege-Gang Commander, Hobgoblin Bandit Lord, Shared Animosity and Krenko, Mob Boss.

- P adds Court of Embereth, Trumpet Blast, Roar of Resistance and Castle Embereth.
- Q adds Hellrider, Coat of Arms, Siege-Gang Lieutenant, Quest for the Goblin Lord and Stadium Headliner.
- R adds Muxus, Battle Cry Goblin and Hordeling Outburst.
- S adds Hellrider, Siege-Gang Lieutenant, Arms Dealer, Rose Room Treasurer, Outpost Siege, Burn Bright and Quest.

Each deck has several payoffs that win on their own: Tremors, Purphoros, Kreat, Hellrider and Bombardment.

## 3. Mana, curve and card flow

- **P:** Sol Ring, Ruby Medallion, Heraldic Banner, Patchwork Banner, Skirk Prospector and Warchief. It has no treasure and only 37 lands.
  - Card flow: Skullclamp, Idol of Oblivion, Tome of Legends, Smellerbee, Vanquisher's Banner, War Room, Matron and Ringleader.
  - It is the thinnest refuel, and the hand runs out by around turn 6.
- **Q:** Sol Ring, Ruby Medallion, Heraldic Banner, Diamond Pick-Axe, Brightstone Ritual, Captain Lannery Storm, Professional Face-Breaker, Unexpected Windfall, Great Train Heist, Three Tree City and Howlsquad's top-speed ability.
  - Card flow: Skullclamp, Idol, Tome, Fable, Windfall, Moria Marauder, Face-Breaker, Smellerbee, Vanquisher's, Ringleader and Fountainport. Good.
- **R:** Sol Ring, Urza's Incubator, Herald's Horn, Sword of the Animist, Pick-Axe, Three Tree City and Howlsquad.
  - Card flow: Skullclamp, Idol, Tome, Vanquisher's, Icon of Ancestry, Herald's Horn, Fable, Moria Marauder, Face-Breaker, Saw, Smellerbee, Matron, Ringleader and Muxus. The best flow of the four.
- **S:** Sol Ring, Pick-Axe, Goldvein Pick, Rose Room Treasurer, Sticky Fingers, Face-Breaker, Windfall and Warchief.
  - Card flow: Skullclamp, Idol, Fable, Outpost Siege, Moria Marauder, Windfall, Fountainport and War Room.
  - With 14 Equipment, equip costs compete with casting creatures, and only 20 creatures carry the Equipment. That is the most likely deck to clog.

## 4. Resilience and interaction

**If Krenko dies or the board is wiped:**
- P and Q recover best: 26 creatures, Krenko Mob Boss, Rabblemaster or Warboss, and Beetleback. P also has Court of Embereth, and Q has Coat of Arms and Kiki.
- R is close behind, with Muxus, Hordeling Outburst, Matron and Ringleader to rebuild.
- S is the most Krenko-dependent: 20 creatures and no Beetleback, Rabblemaster or Howlsquad. Much of its power sits on Equipment that needs a body.

**Interaction:**
- **P (about 11):** Abrade, Blazing Volley, Chaos Warp, Deflecting Swat, Untimely Malfunction, Vandalblast, Warping Wail (P runs 5 colorless sources), Wild Magic Surge, Volley Veteran and Trashmaster.
- **Q (about 8):** Abrade, Chaos Warp, Lightning Bolt, Wild Magic Surge, Gempalm Incinerator, Stadium Headliner, Volley Veteran and Trashmaster. No Vandalblast, no sweeper and no stack interaction. The weakest.
- **R (about 12):** Abrade, Chaos Warp, Delayed Blast Fireball and Mizzium Mortars overload (both hit only the opponents' side), Bolt, Goblin Negotiation, Untimely Malfunction, Vandalblast, Wild Magic Surge, Volley Veteran, Trashmaster and Hexing Squelcher. The best.
- **S (about 9):** Abrade, Chaos Warp, Delayed Blast Fireball, Bolt, Vandalblast, Wild Magic Surge, Arms Dealer, Goblin Cratermaker and Trashmaster.

Enchantment answers are only Chaos Warp and Wild Magic Surge in every deck. That is the shared red weakness.

## 5. Ceiling

- **P:** Relentless Assault, Seize the Day (with flashback), Karlach, Hexplate Wallbreaker and World at War (rebound). The most extra combats.
- **Q and S:** Relentless, Seize, Karlach, Hexplate and Great Train Heist, plus Reflection of Kiki-Jiki. Kiki cannot copy Krenko, who is legendary.
- **R:** Only Seize and Hexplate for extra combats. Roaming Throne (naming Goblin) doubles Krenko's trigger and every other Goblin trigger. Strionic Resonator copies a trigger once.

## 6. Rules problems

- **No Game Changers in any deck.**
- **No two-card infinite in any deck.** I checked Kiki against every nonlegendary creature in Q, R and S: none untaps Kiki or flickers. Krenko Mob Boss has no untapper anywhere. Skirk Prospector, Howlsquad, Three Tree City and Brightstone Ritual make finite mana only.
- **No multi-card board loop.**
  - R's Kiki plus Goblin Matron repeats a Goblin tutor each turn (1 mana per turn). That is a value engine, not a loop, and it is a thematic tutor.
- **Rocks:**
  - **Ruby Medallion (P, Q)** only reduces costs, so it breaks the "no rocks except Sol Ring" preference. This is a minor flag.
  - Heraldic Banner and Patchwork Banner are rocks that are also anthems, so they feed the plan.
  - Urza's Incubator and Herald's Horn (R) are Goblin cost reducers. Herald's Horn also draws. Neither makes mana, so I do not flag them.
- **P has 37 lands**, under the preferred 38.
- Rabblemaster (P, R) forces Goblin tokens into bad attacks. This is a play note, not a rules break.

## Scores (1-10)

| Deck | Consistency & flow | Doing the thing | Resilience | Ceiling | Interaction | Total |
|---|---|---|---|---|---|---|
| **R** | 8 | 7 | 8 | 8 | 9 | **40** |
| **S** | 7 | 9 | 5 | 8 | 7 | **36** |
| **Q** | 8 | 8 | 7 | 8 | 5 | **36** |
| **P** | 6 | 8 | 7 | 8 | 7 | **36** |

## Ranking: R > S > Q > P

1. **R:** It has the best card flow and the best interaction, with two sweepers that hit only the opponents. It has turn-3 haste from Arena, and Roaming Throne doubles Krenko's growth. It meets every profile rule (38 lands, no pure rocks). Its weak spot is protecting Krenko in combat.
2. **S:** Krenko attacks soonest and most safely here, and he grows biggest. But it has 20 creatures and 14 Equipment, so it is fragile if Krenko is answered and can clog on equip costs. No rules flags.
3. **Q:** The best haste and treasure mana, with a deep extra-combat package. It has the weakest interaction (no artifact sweeper, no stack answers) and runs Ruby Medallion.
4. **P:** The purest "grow Krenko" list, with the most extra combats. It has no turn-3 haste land, only 37 lands, Ruby Medallion and the thinnest refuel.

The ties at 36 were broken by fit to the player's profile (rule flags), then by how often Krenko attacks safely on turn 3 or 4.

## Which I would pilot: R, with 3 swaps

1. **-Goblin Negotiation, +Commander's Plate.** +3/+3 on Krenko for an equip cost of 3, plus protection from four colors. This covers R's weakest area.
2. **-Herald's Horn, +Karlach, Fury of Avernus.** A third extra combat. The tokens Krenko made in the first combat get to attack, and the attackers get first strike.
3. **-Goblin Burrows, +Hall of the Bandit Lord.** A land for a land, keeping 38. It is a second turn-3 haste land.

## Strong in-color, non-Game-Changer cards none of the decks run

- **Torbran, Thane of Red Fell:** +2 to every red source's damage to opponents. Tokens, Impact Tremors, Purphoros, Kreat and Bombardment all get bigger.
- **Embercleave:** flash during combat. +1/+1 before Krenko's trigger resolves, plus double strike and trample.
- **Goblin Bushwhacker (kicked):** +1/+0 and haste for the whole team, Krenko included.
- **Ogre Battledriver:** +2/+0 and haste for each token and each Goblin that enters.
- **Fervor:** another haste enchantment for 3 mana.
- **Raid Bombardment:** 1 damage per attacker with power 2 or less.
- **Pashalik Mons:** 1 damage per Goblin death, which pairs with every sacrifice outlet.
- **Shadowspear:** 1 mana, gives Krenko trample and lifelink, and switches off opposing hexproof and indestructible.
- **Hellkite Charger:** expensive, but a repeatable extra combat with haste.
- **Kuldotha Rebirth:** cheap, sacrifices a spent Treasure for 3 Goblins.
- Fiery Emancipation is strong but goes past the Bracket 2 feel. Chandra's Ignition is left out because it also hits your own board.
