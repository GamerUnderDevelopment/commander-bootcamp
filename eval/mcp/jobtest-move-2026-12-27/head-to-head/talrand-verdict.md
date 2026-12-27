# Talrand head-to-head: blind verdict

Judge: fresh agent, blind to how the lists were built. Only the four lists were read.
Card text was checked with `card_lookup` / `card_rulings` (mtg-deck MCP), 2026-12-27.
Game Changer probe: `is:gamechanger id<=u` returned 25 cards. None of them appear in any list
(Mystic Remora, Cryptic Command, Narset's Reversal and Disallow are not Game Changers). All four lists have 100 cards.

## Shape

| | A | B | C | D |
|---|---|---|---|---|
| Lands | 38 | 38 | 38 (+ Sink into Stupor MDFC) | 38 (+ Sink MDFC, Primal Wellspring) |
| Instants + sorceries | 37 | 38 | 35 | 36 |
| Creatures | 17 | 14 | 18 | 13 |
| Other nonland permanents | 7 | 9 | 8 | 12 |
| Cost reducers | 9 (8 I/S + Sapphire Medallion) | 9 (8 + Primal Amulet) | 7 | 9 (7 + Primal Amulet + Medallion) |
| Card-draw engines | 5 (Emeritus, Archmage of Runes, Case, Kindred Discovery, Vulture) | 3 (Archmage of Runes, Case, Trail of Evidence) | 5 (Emeritus, Archmage of Runes, Case, Vulture, Mu Yanling) | 6 (Emeritus, Archmage of Runes, Case, Kindred Discovery, Enduring Curiosity, Mystic Remora) |
| Cantrips | 12 | 13 | 13 | 13 |
| Big refuel spells | Dig, FoF, Deluge, Cruise, Pull, Stock Up, Distant Melody, Crescendo | FoF, Deluge, Stock Up, Thirst, Glimmer, Behold, Chemister's, Deep Analysis | FoF, Behold, Glimmer, Deep Analysis, Quick Study | FoF, Cruise, Deep Analysis, Distant Melody, Three Steps |
| Counterspells | 8 | 10 | 7 (+Sink) | 6 (+Sink, Reversal) |
| Spot / mass removal | 4 + Otawara | 2 + Snap, Otawara, Aetherize | 5 + Otawara, Aetherspouts | 6 incl. Curse of the Swine + Snap, Otawara, Aetherize |
| Drake anthems | 5 (Favorable Winds, Windstorm Drake, Sprite Noble, Cynette, Konda's Banner) | 6 (Winds, Windstorm, Sprite Noble, Soulblade Djinn, Grand Architect, Heraldic Banner) | 8 (Winds, Windstorm, Cynette, Grand Architect, Grav Shift, Heraldic Banner, Soulblade, Alandra) | 3 (Winds, Gravitational Shift, Coat of Arms, which is symmetric) |
| Other Drake payoffs | Kindred Discovery, Distant Melody, Crescendo, Vulture | none | Alandra (2nd Drake maker), Vulture, Mu Yanling | Kindred Discovery, Distant Melody, Enduring Curiosity |
| Backup token makers | Murmuring Mystic, Hermes, Docent | Mystic, Hermes, Metallurgic Summonings, Shark Typhoon | Mystic, Docent, Alandra, Summonings, Stormchaser's Talent | Mystic, Hermes, Docent, Summonings, Shark, Talent |

## Deck A

- **Flow:** the most refuel. It has 12 cantrips, 8 I/S reducers, Emeritus, Archmage of Runes and Case of the Ransacked Lab as engines, and the deepest set of big draw spells (Dig, Treasure Cruise, Memory Deluge, Pull from Tomorrow). Kindred Discovery naming Drake draws on every Talrand trigger and every attack. Distant Melody and Harmonized Crescendo, which convoke off Drakes, turn a wide board into a new hand. It is the least likely of the four to run out of gas.
- **Mana:** 38 lands, Sol Ring, and Sapphire Medallion (58 of 61 nonland cards are blue, so it passes the two-thirds rule). Curious Homunculus is a ramp creature that flips into a reducer. High Tide is used for big turns.
- **Win:** Drakes with Favorable Winds, Windstorm Drake and Sprite Noble. Konda's Banner on Talrand gives every blue creature +1/+1, plus another +1/+1 to Merfolk and Wizards. Vulture adds a counter and a card whenever flyers connect. Hall of Storm Giants and Rogue's Passage close games. A turn 7-8 kill is realistic.
- **Interaction:** 8 counters (Swan Song, An Offer You Can't Refuse, Remand, Mystic Confluence and others), plus Pongify, Rapid Hybridization, Reality Shift, Into the Roil and Otawara. That is a solid mix.
- **Wipe recovery:** good. March of Swirling Mist and Change of Plans phase the board out at instant speed, and Slip Out the Back saves Talrand. Three other token makers rebuild. Snapcaster, Mission Briefing, Archaeomancer, Sphinx of Forgotten Lore and Mystic Sanctuary bring back spells.
- **Flags:** none. It has no Snap or other self-bounce, so Archaeomancer cannot repeat. No tutors.

## Deck B

- **Flow:** strong but less engine-backed. It has 13 cantrips, 9 reducers (including Primal Amulet and Wizards of Thay), and many spells that can be cast twice (Chemister's Insight jump-start, Deep Analysis and Dreams of Laguna flashback, Behold and Saw It Coming foretell). It has only three draw engines, and Trail of Evidence's Clues cost mana. Reliquary Tower and Cephalid Coliseum smooth the hand.
- **Mana:** 38 lands, Sol Ring and Heraldic Banner. Grand Architect's colorless mana only casts artifacts.
- **Win:** the widest token base. Besides Talrand it has Murmuring Mystic, Hermes, Metallurgic Summonings and Shark Typhoon (which makes tokens and can also be cycled). Its 6 anthems include Soulblade Djinn (+1/+1 on each noncreature spell) and Grand Architect. Wizards of Thay's myriad and its flash for sorceries let it play at instant speed.
- **Interaction:** the most counters (10, including Disallow, Cryptic Command and Saw It Coming). Permanent answers are thin: only Rapid Hybridization is a hard answer. Everything else is a bounce (Into the Roil, Snap, Cryptic, Confluence, Otawara, Aetherize).
- **Wipe recovery:** good through Summonings, Shark and the backup token makers. The only phase-out is March of Swirling Mist.
- **Flags:**
  1. Quasiduplicate on Archaeomancer is a repeatable board loop. The token's enter-the-battlefield trigger works (Quasiduplicate ruling 2018-10-05), and Quasiduplicate is already in the graveyard by then. Each pass costs UU with reducers and nets a Drake, a 1/2 token and a draw with Archmage of Runes. It costs mana each time, so it is not free or infinite, but it is the kind of multi-card board loop the profile says to avoid.
  2. Heraldic Banner taps for mana, so it is a mana rock with an anthem attached. It is not a plain rock, but it is borderline under the rocks rule.
  3. Snap plus Archaeomancer loses 3 mana per pass without High Tide, so it is not a loop.

## Deck C

- **Flow:** good early, thinner late. It has 13 cantrips, including Sleight of Hand and Deliberate, and 5 engines. Alandra turns a second draw each turn into a second Drake. Mu Yanling and Vulture draw off flying damage. But it has the fewest reducers (7), the fewest instants and sorceries (35), and its refuel tops out at FoF, Glimmer, Behold, Quick Study and Deep Analysis. There is no Dig, Cruise or Deluge. A long game can stall.
- **Mana:** 35 Islands plus Castle, Mystic Sanctuary and Otawara, with Sink into Stupor as a spare land. Sol Ring, Heraldic Banner and High Tide. Unwind refunds 3 lands.
- **Win:** the most Drake-focused. It has 8 anthems or pumps: Gravitational Shift (+2/+0 to all flyers), Alandra's fifth-draw pump for Drakes, Soulblade Djinn, Grand Architect, Cynette, Windstorm Drake, Favorable Winds and Heraldic Banner. It hits hard by turn 7-8 once Talrand sticks.
- **Interaction:** 7 counters plus Sink, and the best spot removal (Pongify, Rapid Hybridization, Reality Shift, Into the Roil, Otawara). Aetherspouts stops a big attack.
- **Wipe recovery:** the best recursion (Archaeomancer, Shipwreck Dowser, Snapcaster, Mission Briefing, Stormchaser's Talent level 2, Mystic Sanctuary). Lazotep Plating and March protect the board. Alandra, Docent, Summonings and Stormchaser's Talent rebuild it.
- **Flags:** Heraldic Banner (as in B). Gravitational Shift also pumps opponents' flyers. There is no Snap or other self-bounce, so Archaeomancer and Dowser do not loop. Unwind plus High Tide is a single burst, not a loop.

## Deck D

- **Flow:** the most engines (6). Enduring Curiosity and Kindred Discovery draw off the board, and Mystic Remora draws off opponents. Mystic Remora's upkeep cost grows each turn, and 12 non-creature permanents of mixed quality (Coat of Arms, Gravitational Shift, Primal Amulet, Medallion, Remora, Talent and others) dilute the spell count to 36. It has 13 cantrips, Agna Qel'a's loot and two cycling lands, so it rarely runs dry.
- **Mana:** 38 lands with 2 cycling lands, Sol Ring, and Sapphire Medallion (57 of 61 nonland cards are blue, so it passes). Primal Amulet flips into Primal Wellspring.
- **Win:** the weakest Drake support. It has no Windstorm Drake or Sprite Noble, and Coat of Arms also pumps opponents' tribal boards. Its damage is spread across Sharks, Constructs, Otters, Birds and Wizards. It wins by volume rather than with a focused Drake plan.
- **Interaction:** 6 counters plus Narset's Reversal and Sink. It has the most removal, including Curse of the Swine, which exiles X creatures, plus Pongify, Reality Shift, Rapid Hybridization, Snap and Aetherize.
- **Wipe recovery:** good through Enduring Curiosity (which returns as an enchantment when it dies), Summonings, Shark Typhoon, Stormchaser's Talent, Mnemonic Wall, Snapcaster and Mission Briefing. March and Slip Out the Back protect it.
- **Flags (serious):** D can make infinite Drakes and mana.
  - **Pieces:** High Tide resolved twice (High Tide copied by Narset's Reversal or Primal Wellspring, or recast with Mission Briefing), Snap, Mnemonic Wall, and an I/S reducer or Sapphire Medallion.
  - **One pass:** Snap costs U and untaps two Islands that now tap for UUU each, so it gains 6. Mnemonic Wall costs 4 with Medallion (5 without) and returns Snap, and Snap then bounces the Wall. The net is +1 or 0 mana per pass, so the loop repeats for free.
  - **Payoff:** each pass makes a Talrand Drake and draws with Emeritus or Archmage of Runes.
  - **Why it matters:** it takes 4-5 cards, so it is not a two-card Bracket 2 violation. It does break the request's "No infinite combos" and the profile's ban on board loops.
  - **Lesser flags:** Coat of Arms and Gravitational Shift are symmetric. Even with one High Tide, Snap plus Mnemonic Wall is a near-loop that loses only 1 mana per pass.

## Scores

| Deck | Consistency & flow | Doing the thing | Resilience | Ceiling | Interaction | Total /50 |
|---|---|---|---|---|---|---|
| A | 9 | 8 | 8 | 7 | 8 | **40** |
| B | 8 | 8 | 7 | 8 | 7 | **38** |
| C | 7 | 9 | 8 | 7 | 7 | **38** |
| D | 7 | 6 | 8 | 8* | 8 | **37** |

*D's ceiling is scored without the infinite loop, which the request forbids. Counted, the loop would raise D's ceiling, but it would also disqualify the deck under "No infinite combos".

## Ranking

1. **A (40).** It best fits "consistency over doing the thing". It has the deepest refuel, Medallion is legal and nearly every spell gets the discount, and it has real Drake card payoffs (Kindred Discovery, Distant Melody, Crescendo, Vulture). It also has instant-speed protection against wipes and balanced interaction. It is the only list with no rules or profile flags.
2. **B (38).** It casts the most spells and has the strongest counter suite and the widest token base. It drops because it has only three real draw engines and almost no permanent removal. It also carries a repeatable Quasiduplicate + Archaeomancer loop (mana-limited) and a Heraldic Banner mana rock.
3. **C (38).** It is the most Drake-focused and has the best spell recursion. Alandra is a strong second Drake engine, and the anthem count is high. It has the fewest instants, sorceries and reducers and the thinnest late-game refuel, so it is the likeliest of the top three to run out of gas.
4. **D (37).** It has the most engines and removal, but too many non-spell permanents and weak Drake support. It also contains an infinite Drake and mana loop (High Tide twice, Snap, Mnemonic Wall, reducer) that the request rules out.

**Tie-break (B vs C, both 38):** I broke it in this order: profile flags, then Consistency & flow, then Doing the thing. Both carry a Heraldic Banner flag. B's Quasiduplicate loop is mana-limited and opt-in, so it is a smaller problem than an infinite loop. B wins on Consistency & flow (8 to 7), which the profile ranks above doing the thing: it has more spells, more reducers and more refuel. C's lead in Doing the thing (9 to 8) does not outweigh that.
