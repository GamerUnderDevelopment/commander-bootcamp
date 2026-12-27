# Sythis 4-way blind verdict (K, L, M, N)

Judge: blind, fresh agent, 2026-12-26. I read only deck-K/L/M/N.txt. I checked card text with
`card_lookup` (about 100 cards across the four lists). I probed Game Changer status with
`scryfall_search "is:gamechanger id<=gw"`, which returned 29 cards. None of the 29 appears in any list. Sylvan
Library, Mirari's Wake, Court of Grace and Opalescence are not Game Changers.

Request: "Build a Bracket 2 enchantress deck around Sythis, Harvest's Hand that draws off
enchantments and wins with them. No infinite combos."

## Shape

| | K | L | M | N |
|---|---|---|---|---|
| Cards (99 + commander) | 99 | 99 | 99 | 99 |
| Lands | 38 | 38 | 38 | 38 |
| Enchantments (incl. ench creatures, Auras) | 41 | 44 | 39 | 45 |
| Creatures (incl. ench creatures) | 21 | 19 | 26 | 20 |
| Enchantresses / draw engines (besides Sythis) | 7 | 10 (incl. Femeref, Kor Spiritdancer) | 8 | 8 |
| Cantrip enchantments (ETB draw) | 4 (Abundant Growth, Angelic Gift, Feather of Flight, Kenrith's) + Sylvan Library | 6 (Angelic Gift, Bonds of Mortality, Chosen by Heliod, Frog Tongue, Karametra's Favor, Kenrith's) | 2 (Kenrith's, Spelunking) | 1 (Spelunking) + Dawn of Hope |
| Token makers (incl. copy effects) | 8 | 9 | 10 | 12 |
| Cost reducers | 1 (Herald) | 3 (Herald, Jukai, Starfield Mystic) | 2 (Jukai, Starfield Mystic) | 3 (Herald, Jukai, Starfield Mystic) |
| Enchantment share of spells (reducer check, 2/3 = 67%) | 67% | 72% | 64% (borderline) | 74% |
| Non-land mana | Sol Ring, 5 land Auras, Sanctum Weaver, Dryad, Mirari's Wake | Sol Ring, 4 land Auras, Karametra's Favor, Sanctum Weaver, Mirari's Wake, Spelunking, Krosan Verge | Sol Ring, 5 land Auras, Sanctum Weaver, Dryad, Courser, Spelunking, Krosan Verge | Sol Ring, 5 land Auras, Sanctum Weaver, Spelunking |
| Spot removal | 12 | 12 | 11 | 11 |
| Mass recursion | Replenish, Calix Destiny's Hand -7 | none | Replenish, Calix Destiny's Hand -7 | none |
| Self-shroud piece | Sterling Grove | Greater Auramancy | none | Greater Auramancy + Sterling Grove |

## Deck by deck

### K
- **Early draw:** Sythis plus 7 engines (Argothian, Verduran, Mesa, Satyr, Presence, Eidolon,
  Setessan). The deck has about 19 enchantments at 2 mana or less, including four cantrip Auras and Rancor. Rancor returns to
  hand when it dies, so recasting it draws again under Sythis. Sylvan Library adds selection. Draws reliably from turn 2.
- **Mana:** This deck has the most ramp: Utopia Sprawl, Wild Growth, Fertile Ground, Overgrowth, Sanctum Weaver,
  Dryad, Sol Ring, and Mirari's Wake as a late doubler. Abundant Growth fixes colors. It has only one reducer (Herald).
- **Win:** Its wins are flexible: Sigil of the Empty Throne, Hallowed Haunting, Archon, Ajani's Chosen,
  Historian's Boon, and the counter package (Cathars' Crusade + Hardened Scales, Celestial Ancient,
  Generous Visitor, Gavony). Calix, Guided by Fate and Ondu copy Sigil or anthems. Ancestral Mask,
  Ethereal Armor and Rancor give a Voltron backup.
- **Interaction:** 12 pieces: Swords, Boseiju channel, Banishing Light, O-Ring, Cast Out (flash),
  Chains, Sheltered, Ossification, Grasp of Fate, Elspeth Conquers Death, Kenrith's, Song of the Dryads.
- **Wipe recovery:** The best of the four. Replenish, Calix Destiny's Hand -7, Starfield of Nyx, Auramancer,
  Ghostly Dancers, Hall of Heliod's Generosity and Kami of Transience all rebuild. Protection: Heroic Intervention, Clever
  Concealment, and Privileged Position. Privileged Position grants hexproof, which does not block your own targeting.
- **Shroud conflict:** Sterling Grove gives your other enchantments shroud. While it is out, you cannot put
  Auras (Ethereal Armor, Rancor, Ancestral Mask, Chains, Sheltered) on enchantment creatures, and that
  includes Sythis. Clever Concealment cannot phase your enchantments. Heliod and Calix, Guided by Fate cannot
  put counters on enchantments or enchantment creatures. The conflict is soft, because Grove can be sacrificed for {1} at instant speed
  (it tutors to the top).
- **Flags:** No Game Changers, no two-card infinites, no non-thematic tutors (Grove only finds
  enchantments). Boseiju can hit a nonbasic land, but it gives the owner a basic, so it is not land destruction. Weaver of Harmony copies
  enchantment triggers (Starfield, Sigil). That makes big turns but no loop.

### L
- **Early draw:** This deck has the most draw density: 10 engines and 6 cantrip Auras. Femeref plus Seal of Cleansing or Primordium
  draws when a Seal is sacrificed. Kor Spiritdancer draws off Auras. Three reducers. This is the most reliable early
  draw of the four.
- **Mana:** Good. Four land Auras, Sanctum Weaver, Karametra's Favor, Sol Ring, Spelunking, Krosan
  Verge, Mirari's Wake.
- **Win:** Sigil, Hallowed Haunting, Archon, Ajani's Chosen, Celestial Ancient, Cathars' Crusade,
  and Anointed Procession, which doubles every token maker. Court of Grace, Wedding Announcement, Boon of the Spirit
  Realm, Intangible Virtue, Gavony. The ceiling is high.
- **Interaction:** 12 pieces, but almost all at sorcery speed. Cast Out is the only instant-speed answer, and the deck has no Swords. The two Seals
  give it artifact and enchantment hate.
- **Wipe recovery:** Weak. It has no Replenish and no Calix. Starfield of Nyx and Hall of Heliod's Generosity are the only
  recursion. Sphere of Safety and Heroic Intervention defend the board.
- **Shroud conflict (serious):** Greater Auramancy gives your other enchantments and your enchanted creatures
  shroud, and it cannot be sacrificed. The conflicts:
  - Kor Spiritdancer can never take a second Aura, so it cannot grow.
  - Rancor and Ethereal Armor cannot stack onto a creature that is already enchanted.
  - No Aura can go on Sythis or any enchantment creature (Eidolon, Spinner, Weaver, Jukai, Calix).
  - Clever Concealment can phase out almost nothing.
  - Calix, Guided by Fate cannot target enchantment creatures.

  This cuts directly against the deck's own Aura package.
- **Flags:** No Game Changers or infinites. Reducers are legal at 72%.

### M
- **Early draw:** Sythis plus 8 engines, but only about 13 cheap enchantments and 2 cantrips. With 26
  creatures, the deck draws less per turn than K or L. Two reducers (Jukai, Starfield Mystic).
- **Mana:** Strong and varied. Five land Auras, Sanctum Weaver, Dryad, Courser, Spelunking,
  Krosan Verge. No Command Tower (minor).
- **Win:** Go-wide tokens (Sigil, Hallowed Haunting, Archon, Ajani's Chosen, Ghostly Dancers,
  Psemilla, Historian's Boon, Wedding Announcement) with anthems (Boon, Spear of Heliod, Celestial
  Ancient, Gavony, Eidolon of Countless Battles). Fewer big multipliers than K or L.
- **Interaction:** 11 spot removal including Swords and Boseiju. Ghostly Prison and Sphere of
  Safety slow attackers.
- **Wipe recovery:** The best protection and recovery suite: Replenish, Calix Destiny's Hand, Starfield, Kami,
  Enduring Innocence, Ghostly Dancers and Hall, plus Flawless Maneuver (free with a commander out), Heroic
  Intervention, and Clever Concealment, which works because the deck has no self-shroud.
- **Flags:** No Game Changers or infinites. At 39 of 61 spells (64%), enchantments sit just under two-thirds while the deck runs two reducers.
  That is close to the reducer threshold. Count it as acceptable but flag it.

### N
- **Early draw:** Sythis plus 8 engines, but only one real cantrip. Dawn of Hope turns Sythis's
  lifegain into card draw, at {2} per card. The curve is top-heavy, with many payoffs at 4-6 mana (Court of Grace,
  Opalescence, Hallowed Haunting, Archon, Historian's Boon, Dictate, Sigil, Boon, Starfield,
  Sphere, Celestial-style finishers, True Conviction at 6). Draw is less reliable than in K or L.
- **Mana:** Adequate. Five land Auras, Sanctum Weaver, Sol Ring, Spelunking, three reducers. It has the least
  ramp beyond reducers.
- **Win:** The highest raw ceiling. Twelve token makers (including Court of Grace, Legion's Landing,
  Dawn of Hope), stacked anthems (Anthem of Champions, Intangible Virtue, Dictate of Heliod with flash,
  Spear, Wedding Festivity, Boon), and True Conviction for double strike and lifelink. Opalescence plus Starfield
  turns every non-Aura enchantment into a body.
- **Interaction:** 11 pieces, with Aang's Iceberg and Cast Out at flash speed. No Swords and no Boseiju.
- **Wipe recovery:** Weak. It has no Replenish and no Calix. Starfield, Hall, Ghostly Dancers and Cleric
  Class level 3 return one card each. Opalescence makes every non-Aura enchantment a creature, so a creature wipe also
  kills Banishing Light, O-Ring, Cast Out and Grasp of Fate, which returns the opponents' exiled cards. It
  also animates the opponents' enchantments.
- **Shroud conflict (serious):** The deck runs both Greater Auramancy and Sterling Grove, which is redundant.
  - Clever Concealment can phase out almost nothing.
  - Heliod cannot put counters on enchantments.
  - Cleric Class level 2 and Calix cannot target any creature that Opalescence has animated, or any enchantment creature.
  - Ethereal Armor, Chains and Sheltered cannot go on enchantment creatures or on creatures that already carry an Aura.
- **Flags:** No Game Changers or infinites. Heliod, Cleric Class and Dawn of Hope make a strong lifegain chain,
  but it is not a loop.

## Scores

| Deck | Consistency & flow | Doing the thing | Resilience | Ceiling | Interaction | Total /50 |
|---|---|---|---|---|---|---|
| K | 9 | 9 | 8 | 9 | 8 | **43** |
| L | 9 | 9 | 5 | 8 | 7 | **38** |
| M | 7 | 7 | 9 | 7 | 8 | **38** |
| N | 7 | 8 | 5 | 9 | 7 | **36** |

## Ranking

1. **K (43).** This list best meets the request and the player's priorities. It has cheap fuel and the deepest ramp,
   it is the only list that pairs Sylvan Library with a full engine suite, and it has several distinct win axes (Sigil,
   counters, Calix copies, Voltron). It also has the best mix of instant-speed answers and mass recursion. Its one
   flaw is Sterling Grove's shroud against its own Auras and Clever Concealment. That flaw is soft, because Grove can be
   sacrificed at instant speed.
2. **L (38).** It has the most card draw per enchantment cast: 10 engines, 6 cantrip Auras, Femeref with the Seals,
   and three reducers. Anointed Procession gives it a real ceiling. But Greater Auramancy undermines its own Aura
   package (Kor Spiritdancer, Rancor, Ethereal Armor) and Clever Concealment. With no Replenish or Calix,
   one wipe sets it back badly.
3. **M (38).** This is the most resilient list: Replenish, Calix, Flawless Maneuver and Ghostly Prison, with no
   self-shroud. Its interaction is clean. But at 26 creatures and only 39 enchantments it draws the least off
   enchantments, and its payoffs are flatter. It plays more like creature tokens with an enchantment
   subtheme. Its reducer share (64%) sits at the edge of the player's rule.
4. **N (36).** This list has the highest ceiling, with Opalescence, True Conviction, stacked anthems and Court of Grace. But it is
   top-heavy and light on cantrips, and it runs two redundant self-shroud pieces that conflict with its own
   targeted cards. Opalescence leaves its removal enchantments open to creature wipes. Its ceiling comes at the cost of consistency.

**Tie-break (L vs M, both 38):** I used the player's stated priority, "consistency over doing the thing", so
Consistency & flow decided first. L scored 9 against M's 7, so L ranks second. M wins on Resilience, but the profile puts
consistency first.

## Which I would pilot

**K**, with three swaps:
1. **Sterling Grove -> Flawless Maneuver.** This removes the self-shroud conflict with Sythis Auras, Heliod,
   Calix and Clever Concealment. Flawless Maneuver is free with a commander out, and Privileged Position already gives hexproof.
2. **Sentinel's Eyes -> Sphere of Safety.** This swaps the weakest Aura for a pressure brake that scales with
   enchantment count.
3. **Hardened Scales -> Jukai Naturalist.** This adds a second reducer that is also an enchantment creature with lifelink.
   The enchantment share stays about 67%, which meets the reducer rule.
