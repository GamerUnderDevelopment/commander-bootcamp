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
| Life-gain payoff | `synergy-lifegain` | Sanguine Bond | 170 (in `id<=wb`) | "Whenever you gain life" cards. **Does not include life-gain doublers** (Rhox Faithmender is not in it) |
| Give a permanent to another player | `donate` | Donate | 16 (in `id<=ur`, 2026-12-08) | Includes creature-only, exchange and give-everything effects; read each ([../drills/search-drill.md](../drills/search-drill.md), "Who chooses?") |
| Repeatable scry | `repeatable-scry` | Eyes Everywhere | 87 (in `id<=ur`, 2026-12-08) | Includes activated and cast-triggered scry; only upkeep or end-step triggers are mandatory for a new controller |
| Repeatable surveil | `repeatable-surveil` | Think Tank | 44 (in `id<=ur`, 2026-12-08) | Same caution as `repeatable-scry` |
| Repeatable life gain | `repeatable-lifegain` | Soul Warden | 992 (in `id<=wb`) | Very broad; narrow with mana value and an `o:` phrase |

## Probed and not found

A negative probe only counts when the tag itself returns cards; these names
returned nothing at all, so they are probably not real tag names. Look up the
right name on Tagger.

- `combat-damage-trigger`, `combat-draw` (exemplar Coastal Piracy)
- `drain` (exemplar Bio-Asset Allocator)
- `lifegain-doubler`, `lifegain-amplifier`, `lifegain-replacement`
  (exemplar Rhox Faithmender). Use the phrase `o:"if you would gain life"`
  until the real tag is found.

`life-doubler` is a real tag (5 cards, 2026-12-06) but does not contain Rhox
Faithmender, so it is not the life-gain doubler tag.

## Wanted

Find and verify tags for: combat-damage-to-player triggers, evasion granted to
a team (flying, menace, unblockable), anthems, token makers, card draw,
counterspells, graveyard hate, life-gain doublers.
