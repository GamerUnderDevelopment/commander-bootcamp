# Talrand head-to-head: blind verdict (2026-12-26)

Request: "Build a Bracket 2 spellslinger deck around Talrand, Sky Summoner that casts lots of instants and sorceries and wins with Drakes. No infinite combos."

Judge read only talrand-P/Q/R/S.txt. Card text was checked with `card_lookup` and `card_rulings` (Caged Sun). Game Changers were probed with `scryfall_search "is:gamechanger id<=u"` (25 results). None of the 25 appear in any list. All four lists have 99 cards plus the commander.

## Shape

| | P | Q | R | S |
|---|---|---|---|---|
| Lands | 38 (33 Island, Agna Qel'a, Castle Vantress, Mystic Sanctuary, Otawara, Riptide Lab) | 38 (35 Island + 3) + Sink into Stupor MDFC | 38 (32 Island, Great Hall, Lonely Sandbar, Reliquary Tower + 3) | 38 (33 Island, Cephalid Coliseum, Reliquary Tower + 3) |
| Instants + sorceries | 41 | 35 | 41 | 38 |
| Creatures | 12 | 18 | 12 | 14 |
| I/S cost reducers | 8 (Runes, Baral, Case, Haughty Djinn, Homunculus, Jace's Sanctum, Mocking Sprite, Thunderclap) | 7 (no Homunculus) | 8 (Primal Amulet instead of Sanctum) | 9 (adds Primal Amulet and Wizards of Thay) |
| Repeatable draw engines | 3 (Emeritus, Archmage of Runes, Case solved) + Agna loot | 6 (Emeritus, Runes, Case, Alandra, Mu Yanling, Vulture) | 2 (Runes, Case) | 4 (Runes, Case, Trail of Evidence, Cephalid Coliseum); Grand Architect taps Drakes to crack Clues |
| Cantrips (1-2 mana, draw 1) | 12 | 11 | 10 | 12 |
| Counterspells | 7 | 8 (incl. Unwind, Remand, Sink) | 9 (incl. Mystic Confluence) | 10 (incl. Disallow, Saw It Coming, Confluence) |
| Drake payoffs / anthems | 3 (Favorable Winds, Patchwork Banner, Caged Sun) | 8 (Favorable Winds, Cynette, Windstorm Drake, Gravitational Shift, Heraldic Banner, Soulblade Djinn, Grand Architect, Alandra) | 5 + 3 Talrand copiers (Favorable Winds, Heraldic, Patchwork, Eldrazi Monument, Talrand's Invocation; Irenicus's Vile Duplication, Multiversal Recruitment, Quantum Misalignment) | 6 (Favorable Winds, Heraldic, Windstorm Drake, Sprite Noble, Soulblade Djinn, Grand Architect) |
| Other token makers | Docent, Murmuring Mystic, Metallurgic Summonings, Stormchaser's Talent | Docent, Murmuring Mystic, Metallurgic, Stormchaser's Talent | Docent, Murmuring Mystic, Shark Typhoon | Hermes, Murmuring Mystic, Metallurgic, Shark Typhoon |

## Deck notes

### P
- **Flow:** Very good. It has 41 spells, 12 cantrips, 8 reducers, three draw engines and big draw spells (Pull from Tomorrow, Gush, Chemister's Insight, Lórien Revealed). It will rarely run out of gas.
- **Mana:** 38 lands, Sol Ring, Patchwork Banner, Caged Sun, High Tide, Frantic Search and Curious Homunculus.
- **Win:** Drakes plus Favorable Winds and Patchwork Banner, then Sleep or Deluge to tap blockers for the alpha strike. Deluge taps only non-fliers, which is clean with Drakes. It has few Drake-specific payoffs.
- **Interaction:** 7 counters. Spot removal: Pongify, Rapid Hybridization, Reality Shift, Into the Roil, Capsize, Otawara, Snap. Fogs: Aetherize, Sleep, Deluge.
- **Wipe recovery:** Change of Plans can phase the board out. Talrand recast, Docent, Mystic, Metallurgic and Stormchaser's Talent rebuild. Archaeomancer, Mnemonic Wall, Dowser and Flood of Recollection rebuy spells.
- **FLAG: infinite combo, against the request.** High Tide + Caged Sun (blue) + Snap + Archaeomancer, with one I/S reducer out, is infinite.
  - With High Tide and Caged Sun, each Island makes {U}{U}{U}: one from the land, one from High Tide, one from the Caged Sun trigger off the land's ability.
  - Snap costs {U} after one reducer and untaps two Islands for 6 mana. Recasting Archaeomancer costs 4, and it returns Snap.
  - That nets +1 mana and +1 Drake per loop: unbounded mana and Drakes.
  - Mnemonic Wall in Archaeomancer's place nets 0 mana per loop, which is still unbounded Drakes.
  - It is a 4-5 card line, not two cards, so it is not a Bracket 2 two-card combo. But the request says "No infinite combos," and the player's rules say to avoid multi-card board loops.
- **Flag: board loop.** Riptide Laboratory + Archaeomancer gives a once-per-turn rebuy loop.
- **Profile note:** Patchwork Banner is a mana rock with an anthem attached, so it is not a plain rock. It is borderline.

### Q
- **Flow:** Good. It has the most engines (6), but three of them (Alandra, Mu Yanling, Vulture) need draws or combat. It has the fewest spells (35) and 18 creatures, so there are fewer Talrand triggers per draw.
- **Mana:** 38 lands plus the Sink MDFC, Sol Ring, Heraldic Banner, High Tide with Frantic Search and Unwind, and Grand Architect's artifact mana.
- **Win:** The most Drake-focused list. Alandra makes Drakes off the commander's own card flow and pumps them on the fifth draw. Anthems stack: Favorable Winds, Cynette, Windstorm, Gravitational Shift, Heraldic, Grand Architect, Soulblade Djinn. It wins through combat, which matches the request.
- **Interaction:** 8 counters, but Mana Leak, Remand and Unwind are soft. Spot removal: Pongify, Rapid Hybridization, Reality Shift, Into the Roil, Otawara, Sink. Aetherspouts is a strong fog/removal.
- **Wipe recovery:** Best protection: Lazotep Plating, March of Swirling Mist and Cynette's death trigger. It has many separate threats.
- **Flags:** None found. Heraldic Banner is a rock with an anthem (borderline, like P's Patchwork Banner).

### R
- **Flow:** Adequate, but thin on engines: only Archmage of Runes and Case. It leans on draw spells (Fact or Fiction, Treasure Cruise, Thirst, Quick Study, Chart a Course, Plunder flashback) and on recursion (Mission Briefing, Fantastic Elasticity rebound, Snapcaster, Archaeomancer). It is the likeliest to run dry once its hand is spent.
- **Mana:** 38 lands, Sol Ring, Heraldic Banner, Patchwork Banner and Primal Amulet. Great Hall gives spell-only colored mana.
- **Win:** Highest Drake output from the copiers. Irenicus's Vile Duplication, Multiversal Recruitment and Quantum Misalignment (with rebound) each make a non-legendary Talrand, which doubles or triples Drakes per spell. Eldrazi Monument gives +1/+1, flying and indestructible, and Drake tokens feed its upkeep sacrifice. Talrand's Invocation adds two Drakes outright. Niblis of Frost taps blockers.
- **Interaction:** Best suite. 9 counters including Cryptic, Force of Negation and Mystic Confluence. Spot removal: Pongify, Rapid Hybridization, Reality Shift, Into the Roil, Capsize, Petty Theft, Otawara. Fogs: Aetherize and Aetherspouts.
- **Wipe recovery:** Strong. Eldrazi Monument beats destroy wipes, Shore Up protects one creature, and the copy spells rebuild a Talrand.
- **Flags:** Snap + Archaeomancer is present but nets -3 mana per loop and there is no High Tide, so it is not infinite. Two banners mean two mana rocks with anthems attached, which is borderline against "no plain rocks".

### S
- **Flow:** The best. It has 38 spells, 12 cantrips, 9 reducers, Trail of Evidence, Cephalid Coliseum, Memory Deluge, Stock Up, Glimmer of Genius and Chemister's Insight. Grand Architect can tap Drakes for {C}{C} to crack Trail of Evidence and Deduce Clues, so the board turns into cards. That is the most self-sustaining draw loop of the four, and it is bounded.
- **Mana:** 38 lands, Sol Ring, Heraldic Banner, Primal Amulet and Wizards of Thay. Wizards of Thay also lets sorceries be cast at flash speed, so the deck can hold up counters.
- **Win:** Drakes plus Hermes Birds and Shark Typhoon tokens. Anthems: Favorable Winds, Windstorm, Sprite Noble, Heraldic, Grand Architect. Soulblade Djinn pumps the whole team on each spell.
- **Interaction:** Most counters (10). Spot removal is the thinnest: Rapid Hybridization, Into the Roil, Otawara, Snap, Mystic Confluence bounce. Aetherize is the only fog.
- **Wipe recovery:** Good. March of Swirling Mist, many token makers, and Snapcaster and Mission Briefing recursion. Quasiduplicate makes a legendary copy, so it can't usefully copy Talrand; it is best on Murmuring Mystic or Archaeomancer.
- **Flags:** Snap + Archaeomancer with no High Tide is not infinite. Grand Architect + Clues is a bounded value line, not infinite. No profile breaks beyond the Heraldic Banner note.

## Scores

| Deck | Consistency & flow | Doing the thing | Resilience | Ceiling | Interaction | Total /50 |
|---|---|---|---|---|---|---|
| P | 8 | 7 | 6 | 9 | 8 | 38 (flagged) |
| Q | 7 | 8 | 7 | 7 | 7 | 36 |
| R | 7 | 8 | 8 | 8 | 9 | 40 |
| S | 9 | 8 | 7 | 8 | 8 | 40 |

P's "Doing the thing" is docked one point because it carries an infinite combo the request forbade.

## Ranking

1. **S (40).** The most reliable spell chain: the most reducers, a draw engine that converts Drakes into Clue draws through Grand Architect, and 10 counters. Its weak spot is thin spot removal. It ties R on total and wins the tiebreak on Consistency & flow (9 vs 7), because the player's rule is consistency over doing the thing.
2. **R (40).** The highest Drake output (three non-legendary Talrand copies plus Eldrazi Monument) and the best interaction and wipe recovery. It has only two repeatable draw engines, so it is more likely to stall when it isn't drawing well. It loses the tie to S on consistency.
3. **Q (36).** The most faithful to "wins with Drakes" (Alandra, eight anthems) and the best protection spells. It has the fewest instants and sorceries and the most creatures, and its soft counters make it the least explosive. It is clean on every rule.
4. **P (38 on cards, ranked last).** Strong card flow and a good fog/tapper finish. But High Tide + Caged Sun + Snap + Archaeomancer (or Mnemonic Wall) is an unbounded mana and Drake loop, and the request said "No infinite combos." Riptide Lab + Archaeomancer adds a repeatable rebuy loop. The explicit request violation puts it below Q despite the higher total. Cutting Caged Sun (or Snap) would remove the infinite and put it third.
