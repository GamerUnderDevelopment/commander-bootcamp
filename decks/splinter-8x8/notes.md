# Splinter 8x8: Best Ninjas, Foot Finish

Separate rebuild of [the first Splinter deck](../splinter-ninjas/notes.md), built 2026-12-18 at Bracket 2 on the 8x8 template. The player's idea: Splinter is a value engine, so run only Ninjas whose triggers are worth doubling, add a tempo/evasion shell (pillowfort was cut after review), and finish with Endless Foot Assault plus Mirror Entity.

## Plan

- **Engine:** every Ninja trigger happens twice. Ingenious Infiltrator, Yuriko, Prosperous Thief and Orochi trigger for the whole team (Thief and Orochi once per player hit).
- **Primary finish:** Endless Foot Assault with squad sends a 1/1 Ninja at each opponent every attack (Splinter does not double the enchantment; Anointed Procession doubles the copies and tokens). Mirror Entity makes the team X/X Ninjas before damage.
- **Backups:** death drain (Cruel Celebrant, Zulaport, Bastion), with Mirror Entity X=0 after combat as a mass sacrifice; Akroma's Will (four triggers per Ninja hit); Yuriko drains.
- **After a wipe:** Foot Assault, Procession and Bastion are enchantments and rebuild on the next attack.

## Tell the table

Higure, the Still Wind is the only tutor (Ninja cards only).

## Simulation

| Who | Setup | Median kill | By turn 8 |
|---|---|---|---|
| Builder | rough goldfish | 11 | ~15% |
| Auditor | no blockers | 9 | 36-38% |
| Auditor | only evasive attackers connect | 15 | 3-4% |

Yuriko is the engine: without her, kills by turn 8 drop from 38% to 22%. Win turn recorded as 11; the profile's 7-8 is missed.

## Audit (2026-12-18)

Fresh auditor: 3 struck, 16 corrected, none rejected. Swap applied: Black Market Connections for Hoard Robber. Declined: Coat of Arms (symmetric 5-mana pump, small gain) and Arcane Adaptation/Maskwood Nexus (would make Higure a tutor for any creature). Full report: [audit.md](audit.md).

## Evasion swap (2026-12-18)

Pillowfort out (Ghostly Prison, Propaganda, Sphere of Safety, Windborn Muse) with Great Teacher's Decree and Cloud of Faeries; in: Midnight Pathlighter, Keeper of Keys, Lightning Greaves, Swiftfoot Boots, Triton Shorestalker, Wispdrinker Vampire. Second fresh audit ([audit-2.md](audit-2.md)): nothing struck, 9 corrected. Sim: evasive-only median 15 -> 12 (8-9% by turn 8); no blockers 9-10 (32-34% by turn 8).

## Eight packages (2026-12-18)

Restructured into the player's package model; no card changes. Each package is one compound Scryfall query (saved as the deck's pool; the sheet's "Scryfall" link on each package heading opens it), and a card's extra categories are the other package queries that return it. The three general packages count advantage beyond one-for-one: Card Advantage in extra cards, Mana Advantage in mana beyond a land a turn, Board Advantage in extra bodies.

| Package | Cards | One by turn 7 |
|---|---|---|
| Card Advantage | 9 | 76% |
| Mana Advantage | 5 | 54% |
| Board Advantage | 5 | 54% |
| Interaction | 16 | 93% |
| Ninja/Token Generation | 6 | 61% |
| Ninja Amplifiers | 7 | 67% |
| Protection | 6 | 61% |
| Evasion | 8 | 72% |

The compound Card Advantage query found three cards the old queries missed, offered and not added: Ninja's Blades, Invasion of Kamigawa // Rooftop Saboteurs, Donatello, Turtle Techie.

Third fresh audit ([audit-3.md](audit-3.md)): 2 struck, 9 corrected, 7 misplaced tags, all applied. Kaito, Cunning Infiltrator moved to Ninja/Token Generation (its +1 is a loot, not card advantage); Higure's Card Advantage tag removed (a tutor).

## Games

None yet.
