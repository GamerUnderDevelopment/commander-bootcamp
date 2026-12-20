# Blind verdict: four Nashi, Searcher in the Dark lists (W / X / Y / Z)

Request: Bracket 2 Nashi, keep Nashi small, discard theme using own spare cards, some pillowfort.
Profile: no rocks besides Sol Ring, win T7-8, thematic tutors only, no multi-card board loops, consistent mana.

All card text was checked with `card_lookup` (2026-12-19). Nashi: menace; on combat damage to a player you mill that many,
take any legendary and/or enchantment cards, +1/+1 counter if you take none. No card in any list was flagged as a Game Changer.
Collective Restraint counts basic land *types*: a U/B deck caps at X = 2, so it works as a second Propaganda.

## 1. Takeable share (legendary or enchantment, lands included, out of 99)

| Deck | Takeable | of which lands | P(at least 1 take), mill 1 | mill 2 | mill 3 |
|---|---|---|---|---|---|
| W | 57 | 12 | 57.6% | 82.3% | 92.7% |
| X | 40 | 2 | 40.4% | 64.7% | 79.3% |
| Y | 62 | 13 | 62.6% | 86.3% | 95.0% |
| Z | 64 | 12 | 64.6% | 87.7% | 95.8% |

(Hypergeometric over the 99; a real library is smaller but the ratio is the same.)
X is the clear outlier: it runs 20 basics and almost no legendary lands, so a 2-damage hit whiffs about 1 time in 3.

## 2. If Nashi is removed early and often

- **W**: the best backup flow. Phyrexian Arena, Black Market Connections, Erebos, Arguel's Blood Fast, Castle Locthwain,
  Oath of Jace, five tap-looters (Jace, Kitsa, Rona, Vohar, Seven of Nine), Psychic Frog, The Destined Thief (any creature connecting),
  Kaito. **Ballad of the Black Flag** mills 3 three times and takes a historic card each time: a Nashi substitute that needs no combat.
  Teval's Judgment + Fang trigger off Currency Converter. Protection: Teferi's Veil, Vanishing, Lazotep Plating, U.S.S. Defiant, My Precious.
- **X**: deep card flow (Arena, Black Market, Castle Locthwain, Bident of Thassa, Sleeper's Robe, Zephyr Boots, Sanctum of Calm Waters,
  Collector's Vault, four looters, Teferi's Ageless Insight doubling the loot draws). Doesn't miss Nashi much, mostly because Nashi gives it little anyway.
- **Y**: **Candlekeep Sage** draws whenever Nashi enters or leaves, so removal turns into card advantage. Call of the Ring (upkeep tempt,
  pay 2 life to draw), Arena, Erebos, Arguel's, Black Market, four looters, Destined Thief, Kaito, Moonstone/Teval's/Fang off discards.
  No Castle Locthwain, no Ballad. Protection: Teferi's Veil, Vanishing, Lazotep, U.S.S. Defiant, My Precious, Bilbo's Ring.
- **Z**: the weakest. About 11 Auras meant for Nashi (Aqueous Form, Aether Tunnel, Arcane Flight, Cloak of Mists, Cartouche, Dragon Wings,
  Rune of Flight, Rousing Read, Smoke Shroud, Wingspan Stride, Sleeper's Robe). The cantrip ones (Cartouche, Rune, Rousing Read) refund a card
  and Wingspan Stride can bounce itself, but a removal spell on a suited-up Nashi is a 2-for-1. Backup: Search for Azcanta, Overlord of the Floodpits,
  Unfulfilled Desires, Black Market, Moonstone/Teval's. The enchantment drain pieces (Grim Guardian, Balemurk Leech, Sanctum of Stone Fangs) work without her. No Arena.

## 3. Extra mana and curve

| Deck | Extra mana sources | Nonland avg MV | Curve 1/2/3/4/5/6 | Profile note |
|---|---|---|---|---|
| W | Sol Ring, Page (taps for C), Jhoira's Familiar (historic -1), Treasures from Black Market / Thieves' Tools / Prosperous Thief / Monument / Teval's, Bone Miser (land discard = BB), Ballad ch. IV | 2.61 | 6/24/23/6/3/0 | Page + Jhoira's push against "Sol Ring only" |
| X | Sol Ring, Collector's Vault (repeatable Treasure), Gilded Pinions, Thieves' Tools, Black Market, Monument, Bone Miser | 2.58 | 6/28/16/10/2/0 | Collector's Vault is a rock in practice |
| Y | Sol Ring, **Jet + Sapphire Medallion**, Black Market, Monument, Bone Miser, Teval's | 2.56 | 6/26/23/6/2/0 | Two Medallions are the plainest breach of "no rocks but Sol Ring" |
| Z | Sol Ring, Page, H.E.R.B.I.E. (dork), Sword of the Animist, Bitterthorn (land per attack), Black Market, Monument, Teval's | 2.65 | 7/28/15/6/4/2 | Page + H.E.R.B.I.E. are artifact mana pieces; Animist/Bitterthorn are fine (they need attacks) |

None of them clogs: every list sits at about 2.6 with 36-37 lands. X has the most 4-drops (10). Z's 6-drops (In Bolas's Clutches, Wound Reflection) are payoffs, not glue.
Mana bases: W and Y run deep dual packages. Y adds colorless or slow lands (Abstergo, Grey Havens, Geier Reach, Valgavoth's Lair tapped). X runs 20 basics plus Castles (consistent but few takes). Z adds Mana Confluence and the blank legendary Urborg / Tolaria lands, which are there to be taken.

## 4. Discard engine

| | W | X | Y | Z |
|---|---|---|---|---|
| Free outlets | Psychic Frog, Key to the City, Liliana +1, Sinister Concoction, Jace / Kitsa / Rona / Vohar taps | Psychic Frog, Key, Jace / Kitsa / Rona / Vohar | Key, Liliana +1, Sinister Concoction, Jace / Kitsa / Rona / Vohar | Zombie Infestation (2 cards), Rona, Vohar |
| Cheap outlets | Compulsion, Currency Converter, Geier Reach, Kaito +1, Security Bypass, Destined Thief, Seven of Nine, Oath of Jace, Tamiyo II | Compulsion, Converter, Collector's Vault, Call the Bloodline, Scuttletide, Kaito, Zephyr Boots, Security Bypass, Sanctum of Calm Waters | Compulsion, Converter, Geier Reach, Scuttletide, Kaito, Security Bypass, Destined Thief, Tamiyo II | Compulsion, Scuttletide, Unfulfilled Desires, Geier Reach, Overlord, Rousing Read |
| No-mana payoffs, can fire more than once a turn | Feast of Sanity, Tinybones, Bone Miser, Monument (3 modes), Syr Konrad (creature discards) | Feast, Tinybones, Bone Miser, Monument, **Archfiend of Ifnir**, Cryptcaller Chariot | Feast, Tinybones, Bone Miser, Monument, Archfiend, Moonstone | Tinybones, Monument, Archfiend, Moonstone |
| Once-a-turn / paid | Dying to Serve, Mysterio's Mirage, Raven Man, Teval's + Fang via Converter, Faith ({1}), Drake Haven ({1}) | Dying to Serve, Mirage, Raven Man, Drake Haven ({1}) | Dying to Serve, Mirage, Raven Man, Teval's + Fang via Converter / Moonstone, Faith, Drake Haven | Dying to Serve, Raven Man, Teval's via Moonstone, Faith, Drake Haven |
| Madness / mayhem | Circular Logic, Murderous Compulsion, Sadistic Slash | same + Big Game Hunter | none | none |

W, X and Y all run the full engine. Y's Moonstone plus Currency Converter feeding Teval's Judgment and Fang is the best value chain. Z is the thinnest: no Feast, no Bone Miser, no Mirage, no Jace or Kitsa, and its outlets lean on a payment or on two-card Zombie Infestation.

## 5. Pillowfort

| Deck | Real deterrents | Punishers | Notes |
|---|---|---|---|
| W | Propaganda, Collective Restraint, Lulu (stun), Sivitri +1 (2 life each), Vow of Torment, Fealty to the Realm (stolen creature can't attack you), Tamiyo ch. I (minor) = **6-7** | none | Fealty makes you the monarch, which draws attacks |
| X | Propaganda, Collective Restraint, Lulu, Dissipation Field (bounces anything that hits you) = **4** | Hissing Miasma, Marchesa's Decree, Revenge of Ravens = **3** | Decree's monarch is a lightning rod |
| Y | Propaganda, Collective Restraint, Lulu, Sivitri +1, Vow of Torment, Vow of Malice, Tamiyo ch. I = **7**; plus Silent Arbiter (cap of one attacker) | none | Arbiter only matters against go-wide boards; it doesn't hurt Nashi, who attacks alone (and Security Bypass / Bilbo's Ring want that) |
| Z | Propaganda, Collective Restraint, No Mercy = **3** | none (Bloodletter / Wound Reflection are offence) | Teferi's Veil protects Nashi, not you |

## 6. Ceiling (multipliers)

- **W**: Feast + Tinybones + Monument fire on every discard and stack per card. Syr Konrad adds a point on creature discards. No true doubler.
- **X**: Archfiend of Ifnir turns each discard into a one-sided -1/-1 sweep. Teferi's Ageless Insight doubles every non-draw-step draw, which doubles the looters.
- **Y**: Archfiend; Moonstone recasts the cards you discard; Teval's gives up to 3 modes a turn; Candlekeep Sage plus Gossip's Talent L3 blinks Nashi for a draw after each hit.
- **Z**: the real multiplier package. Bloodletter of Aclazotz doubles life loss on your turn, and Wound Reflection doubles it again at end step. Polluted Cistern drains on every Nashi mill. Gray Merchant, Grim Guardian, Balemurk Leech, Sanctum of Stone Fangs and Meathook all feed it. Scarab God and Animate Dead / Necromancy add reach.

## Scores (1-10)

| Deck | Consistency & flow | Doing the thing | Resilience to Nashi removal | Ceiling | Pillowfort | Total |
|---|---|---|---|---|---|---|
| W | 8 | 8 | 9 | 6 | 7 | **38** |
| X | 7 | 5 | 8 | 7 | 7 | **34** |
| Y | 7 | 9 | 8 | 7 | 8 | **39** |
| Z | 7 | 7 | 5 | 9 | 4 | **32** |

## Ranking

1. **Y**: the best answer to the brief. It has the highest takeable share among the full-engine decks (62, 86% on a 2-card hit) and the full discard engine plus the Moonstone / Converter / Teval's / Fang chain. Its pillowfort is the deepest (Propaganda, Restraint, Lulu, Sivitri, two Vows, Silent Arbiter), and Candlekeep Sage turns removal on Nashi into cards. Docked for the two Medallions (against the rock rule), a single counterspell and colorless-heavy utility lands.
2. **W**: close behind and the cleanest fit to the profile. It has the best removal and counter suite, the best backup flow (Arena, Locthwain, Ballad of the Black Flag, Psychic Frog) and a full engine. It has 5 fewer takeable cards than Y and a slightly softer pillowfort, and Page and Jhoira's Familiar bend the rock rule a little.
3. **X**: excellent card flow and the only real punisher layer, but it fails the commander. With 40 takeable cards Nashi whiffs about 35% of the time on 2 damage, so she ends up as a growing beater, not an engine. Collector's Vault acts as a rock.
4. **Z**: the highest ceiling (Bloodletter + Wound Reflection + drain enchantments) and the best take odds. But it has drifted from "discard theme" into aura-voltron and enchantment drain. The discard engine is thin, removal on Nashi punishes it the hardest, pillowfort is three cards, and Page and H.E.R.B.I.E. break the mana-rock rule.

## Pilot pick: Y, with 3 swaps

1. **Jet Medallion -> Ballad of the Black Flag.** Removes a rock-rule breach and adds a takeable Saga that takes historic cards without Nashi (+1 takeable).
2. **Sapphire Medallion -> Psychic Frog.** Removes the second breach. Adds a free, repeatable outlet that also draws in combat.
3. **The Grey Havens -> Castle Locthwain.** Grey Havens is mostly a colorless land. Locthwain enters untapped off any Swamp and is a land that draws when Nashi is gone (-1 takeable; net takeable stays at 62).

## Strong cards none of the four run (all verified)

- **Containment Construct** (2, artifact creature): a second Moonstone at half the cost. Discarded cards become playable, and the exile triggers Teval's Judgment and Fang.
- **The Reality Chip** (1U, legendary, takeable): play lands and spells off the top once attached. Card flow that doesn't need Nashi to connect.
- **Ingenious Infiltrator** (2UB Ninja, ninjutsu UB): draws whenever a Ninja connects, and Nashi is a Ninja.
- **Crawlspace** (3): a two-attacker cap. Only worth it in go-wide pods, the same caveat as Silent Arbiter.
- Checked and rejected: **Waste Not** triggers only on *opponents'* discards, so it does nothing for an own-cards discard theme.
