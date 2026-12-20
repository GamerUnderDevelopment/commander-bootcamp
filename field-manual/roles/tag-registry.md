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
| Phasing | `phasing` | Clever Concealment (and Teferi's Veil) | 61 (2026-12-18) | Phasing answers every wipe type ([../rules/wipe-types-and-protection.md](../rules/wipe-types-and-protection.md)) |
| Removal | `removal` | Swords to Plowshares (and Throat Slitter, 2026-12-18) | 3297 (2026-12-18) | Very broad; narrow with type/mana value |
| Attack trigger | `attack-trigger` | Bio-Asset Allocator | 84 (artifact creatures only) | Reliability step of the combat chain |
| Life-gain payoff | `synergy-lifegain` | Sanguine Bond | 170 (in `id<=wb`) | "Whenever you gain life" cards. **Does not include life-gain doublers** (Rhox Faithmender is not in it) |
| Give a permanent to another player | `donate` | Donate | 16 (in `id<=ur`, 2026-12-08) | Includes creature-only, exchange and give-everything effects; read each ([../drills/search-drill.md](../drills/search-drill.md), "Who chooses?") |
| Repeatable scry | `repeatable-scry` | Eyes Everywhere | 87 (in `id<=ur`, 2026-12-08) | Includes activated and cast-triggered scry; only upkeep or end-step triggers are mandatory for a new controller |
| Repeatable surveil | `repeatable-surveil` | Think Tank | 44 (in `id<=ur`, 2026-12-08) | Same caution as `repeatable-scry` |
| Card advantage | `card-advantage` | Ingenious Infiltrator | 3521 (2026-12-18) | Very broad; narrow by the deck's shape (`t:ninja`, "combat damage to a player"). Includes loots; read for extra cards |
| Card draw | `draw` | Ingenious Infiltrator | 2739 (2026-12-18) | OR with `card-advantage` |
| Repeatable token maker | `repeatable-token-generator` | Moonblade Shinobi | 909 (2026-12-18) | `token-creation` and `token-generator` are not tag names |
| Sacrifice outlet | `sacrifice-outlet` | Phyrexian Altar | 817 (2026-12-18) | Narrow with `t:artifact or t:enchantment` for wipe-proof outlets |
| Death trigger | `death-trigger` | Zulaport Cutthroat | 982 (2026-12-18) | Add `o:"each opponent loses"` for drainers |
| Team indestructible | `gives-indestructible` | Flawless Maneuver | 183 (2026-12-18) | |
| Gives hexproof | `gives-hexproof` | Swiftfoot Boots | 95 (2026-12-18) | |
| Counterspell | `counterspell` | Counterspell | 471 (2026-12-18) | |
| Evasion (on the card) | `evasion` | Slither Blade | 3899 (2026-12-18) | Includes protection, trample, conditional flying; too broad alone |
| Gives evasion | `gives-evasion` | (Akroma's Will in results) | 843 (2026-12-18) | Includes protection-granters (Swords, Commander's Plate); narrow by type |
| Gives unblockable | `gives-unblockable` | Midnight Pathlighter | 153 (2026-12-18) | Includes "protection from creatures" cards that `o:"can't be blocked"` misses |
| Anthem | `anthem` | not probed on an exemplar | 310 (2026-12-18) | Does **not** contain Mirror Entity; use `o:` for X/X and overrun effects |
| Combat damage to a player trigger | `saboteur` | Moonblade Shinobi | 556 (2026-12-18) | Child `gives-saboteur` (Ingenious Infiltrator) grants the trigger to others |
| Draw on damage to an opponent | `curiosity` | Ingenious Infiltrator | not counted | Child of `draw` |
| Repeatable Treasure maker | `repeatable-treasures` | Prosperous Thief | 68 (2026-12-18) | |
| Ramp from combat | `combat-ramp` | Prosperous Thief | 49 (2026-12-18) | Child of `ramp` |
| Removes any nonland permanent | `removal-nonland` | Anguished Unmaking | 304 (2026-12-18) | Child of every `removal-<type>` tag |
| Removes enchantments | `removal-enchantment` | Get Lost, Feed the Swarm | 635 (2026-12-18) | |
| Artifact or enchantment removal | `disenchant-naturalize` | Thorin's Last Stand | 62 (2026-12-18) | |
| Removes planeswalkers | `removal-planeswalker` | Get Lost | 731 (2026-12-18) | |
| Returns cards from the graveyard | `recursion` | Animate Dead, Bloodghast | 2284, all colors (2026-12-18) | Wide: a synergy point for decks that move cards out of the graveyard |
| Returns cards to hand from the graveyard | `regrowth` | Raise Dead | 681, all colors (2026-12-18) | |
| Lets you cast from the graveyard | `cast-from-graveyard` | | 149, all colors (2026-12-18) | Gitrog, Horror of Zhava is not in it |
| Discard outlet | `discard-outlet` | Gamble | 1342, all colors (2026-12-18) | |
| Pays off your own discards | `discard-matters` | Waste Not | 204, all colors (2026-12-18) | Waste Not is not in `self-discard-matters` (170) |
| Pillowfort | `pillowfort` | Propaganda | 23 in Dimir (2026-12-18) | Holds punishers too (Hissing Miasma, Blood Reckoning): exclude by text |
| Taxes attacks | `tax-attack` | Propaganda | 12 in Dimir (2026-12-18) | Holds Hissing Miasma, a punisher |
| Removes creatures | `removal-creature` | Get Lost, Throat Slitter | 2997 (2026-12-18) | Creature-only is too narrow for an Interaction package alone: OR it with the nonland, enchantment and artifact tags |
| Repeatable removal | `repeatable-removal` | Throat Slitter | 775 (2026-12-18) | |
| Bounce on entering | `man-o-war` | Moonsnare Specialist | 87 (2026-12-18) | |
| Death drain | `blood-artist-ability` | Zulaport Cutthroat | 32 (2026-12-18) | Narrower than `death-trigger` |
| Grants all creature types | `gives-changeling` | Mirror Entity | 9 (2026-12-18) | |
| Team pump | `power-boost-to-all` | Mirror Entity, Thorin's Last Stand | 628 (2026-12-18) | Use instead of `anthem` for overruns and X pumps |
| Repeatable life gain | `repeatable-lifegain` | Soul Warden | 992 (in `id<=wb`) | Very broad; narrow with mana value and an `o:` phrase |

## Probed and not found

A negative probe only counts when the tag itself returns cards; these names
returned nothing at all, so they are probably not real tag names. Look up the
right name on Tagger.

- `treasure-generator`, `repeatable-treasure-maker`, `token-creation`,
  `aristocrat`, `drain`, `pump-team`, `mass-pump` (all 0 results, 2026-12-18;
  the real names, from `card_tags`, are in the table)

- `combat-damage-trigger`, `combat-draw` (exemplar Coastal Piracy)
- `drain` (exemplar Bio-Asset Allocator)
- `lifegain-doubler`, `lifegain-amplifier`, `lifegain-replacement`
  (exemplar Rhox Faithmender). Use the phrase `o:"if you would gain life"`
  until the real tag is found.

`life-doubler` is a real tag (5 cards, 2026-12-06) but does not contain Rhox
Faithmender, so it is not the life-gain doubler tag.

## Wanted

Find and verify tags for: graveyard hate, life-gain doublers.
Use `card_tags` on a flagbearer to list its real tags instead of guessing
(2026-12-18).
