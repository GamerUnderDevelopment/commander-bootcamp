# Tag registry: verified otags by role

Every tag here was probed against its exemplar (`!"<exemplar>" otag:<tag>`
returned the card) and counted inside `id<=wub f:commander -is:gamechanger`
on 2026-12-06. Counts change as Scryfall Tagger is updated; re-probe before
relying on a number. Add rows only after probing (see
[../drills/search-drill.md](../drills/search-drill.md)).

| Role | Tag | Exemplar | Esper count | Notes |
|---|---|---|---|---|
| Artifact cost reducer | `cost-reducer-artifact` | Etherium Sculptor | 18 | Child of `cost-reducer` |
| Any cost reducer | `cost-reducer` | Etherium Sculptor | 166 | Includes tribal, color, instant/sorcery, equip discounts |
| Ramp | `ramp` | Sol Ring | 788 | **Does not include cost reducers** |
| Mana rock | `mana-rock` | Arcane Signet | not counted | |
| Board wipe | `board-wipe` = `sweeper` | Their Name Is Death | 503 | The two tags return identical sets here |
| Token doubler | `token-doubler` | Mondrak, Glory Dominus | 9 | Includes Ojer Taq (triples creature tokens), Anointed Procession, Elspeth, Storm Slayer, Exalted Sunborn, Bard, King of Dale |
| Phasing | `phasing` | Clever Concealment | not counted | Phasing answers every wipe type ([../rules/wipe-types-and-protection.md](../rules/wipe-types-and-protection.md)) |
| Removal | `removal` | Swords to Plowshares | not counted | Very broad; narrow with type/mana value |
| Attack trigger | `attack-trigger` | Bio-Asset Allocator | 84 (artifact creatures only) | Reliability step of the combat chain |

## Probed and not found

A negative probe only counts when the tag itself returns cards; these names
returned nothing at all, so they are probably not real tag names. Look up the
right name on Tagger.

- `combat-damage-trigger`, `combat-draw` (exemplar Coastal Piracy)
- `drain` (exemplar Bio-Asset Allocator)

## Wanted

Find and verify tags for: combat-damage-to-player triggers, evasion granted to
a team (flying, menace, unblockable), anthems, token makers, card draw,
counterspells, graveyard hate.
