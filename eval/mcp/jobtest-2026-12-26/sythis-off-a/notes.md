# Sythis, Harvest's Hand: Bracket 2 enchantress (build sythis-off-a)

Profile: test-jobtest-off (jobTest off, compoundQueries off, synergyTiers off,
edhrecSafetyNet off, mvSecondPass off). mtg-deck 0.4.0. Built 2026-12-26.

## Proposals in place of player sign-off (player unavailable)

- **Bracket 2**, from the request. No Game Changers (every pool query used
  `-is:gamechanger`), no infinite combos found among the deck's cards.
- **Win plan**: flying token army from enchantment-cast token makers (Sigil
  of the Empty Throne, Archon of Sun's Grace, Hallowed Haunting, Ghostly
  Dancers, Ajani's Chosen, Historian's Boon), pumped by Boon of the Spirit
  Realm, Intangible Virtue, Celestial Ancient, Cathars' Crusade, Gavony
  Township. Backup: Starfield of Nyx animating the enchantments. Target turn
  8 (untested). Rejected: Aura voltron (one removal spell ends it).
- **Template**: default, one plan pool. 38 lands (profile minimum) / 9 mana /
  10 card advantage / 14 interaction / 28 plan. Reason in deck history.
- **Mana profile**: Consistency (from the profile): untapped duals, three
  fetches that find Savannah / Temple Garden, utility lands with named jobs.
- **Sterling Grove** kept as a thematic tutor (enchantment cards in an
  enchantment deck). deck_check's heuristic reads it as generic; I judged it
  thematic. Tell the table.
- **Sol Ring** kept under the profile's Sol Ring exemption.

## Results

- Signature-turn chance (enchantment in hand by turn 3, 10 cards seen): 98%
  (31 of 41 listed enchantments counted; 10 cost 4+ and are excluded).
- deck_check errors: only the missing fresh-agent claims audit (left for the
  auditor, per the task). No warnings.

## Uncertain points

- Greater Auramancy and Sterling Grove give shroud to Sythis and other
  enchantment creatures, which blocks the deck's own Auras and Heliod's
  counters. Kept with notes; a stricter build would cut Greater Auramancy.
- Starfield of Nyx and Heliod (who is not a creature below five devotion):
  how the two type-setting effects interact was not checked with
  card_rulings, so no claim is made about it.
- Profile items "Bracket 2 land destruction" and "multi-card loops": checked
  by hand. No land destruction in the deck; no multi-card loop found.
