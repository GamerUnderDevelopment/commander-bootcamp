# Cards that should have surfaced

Cards the player named as missing from builds, with the builds they were
missing from. Each one is traced to the query that should have found it
(or the reason none would) before any search rule changes. Card text was
checked with `card_lookup` on the date given.

| Card | Commander | Missing from | Player's reason | Trace |
|---|---|---|---|---|
| Terrain Generator | Talrand | all 4 (jobTestMove A-D) | Mono-color ramp land, usable on opponents' turns while holding up counters | not traced |
| Withering Torment | Anje | all 4 (E-H) | Cheap enchantment and creature removal ({2}{B} instant) | not traced |
| Faith of the Devoted | Anje | E, F (in G, H) | Drain per discard; sped G to a turn-7 win | not traced |
| Artist's Talent | Anje | E, F, H (in G) | Rummage on noncreature casts, then a cost reducer | not traced |
| Unfulfilled Desires | Nashi | round 3 builds (2026-12-19) | Free-standing looter with no once-per-turn limit | not traced |

## Anje combined list (player, 2026-12-30): in none of E-H

The player's combined list (`mcp/judge-combined-2026-12-28/`) runs 26 cards
that none of the four builds ran, by the player's category. The player
called Misty Knight, Hero for Hire "an insane miss". Updated for the final list
(2026-12-30): Prosper, Tome-Bound replaced Kellogg; Mount Doom (run by F)
replaced Dragon-Cursed Halls. Not traced yet.

| Player's category | Cards |
|---|---|
| Card Advantage | Change of Fortune, Misty Knight, Hero for Hire, Naktamun Lorespinner, Shadow of the Grave, Typhoid Mary, Fractured, Wheel of Misfortune |
| Damage Amplifier | Ojer Axonil, Deepest Might |
| Discard Generator | Hazoret's Monument, Matzalantli, the Great Door |
| Draw | Daily Bugle Newspaper |
| Ramp | Cabal Ritual, Liquimetal Torque, Prosper, Tome-Bound, Rubble Rouser |
| Removal | Ichor Slick, Withering Torment |
| Land | Blazemire Verge, Blightstep Pathway, Cabal Coffers, Dark Fortress, Geier Reach Sanitarium, Tainted Peak, Urborg, Tomb of Yawgmoth, Witch's Cottage |

Withering Torment also appears in the table above. Counts are for the first version of the list: of its 86 distinct cards (99
with basics), 30 were in all four builds, 30 in one to three, 26 in none.

**Not a miss: Teval's Judgment (checked 2026-12-28).** The player had mixed up madness and mayhem and withdrew it. Text check: it triggers "whenever one or more
cards leave your graveyard". A madness card is discarded into exile, not
the graveyard, so madness discards don't trigger it. It does trigger on
non-madness discards that are later flashed back, reanimated or eaten
(Grave Scrabbler, Moria Scavenger, From Under the Floorboards). Whether that
is enough for Anje is the player's call.

Sources: `mcp/judge-calibration-2026-12-27/scores.md` (Talrand, Anje),
Nashi notes in `mcp/rules-12-19/`.
