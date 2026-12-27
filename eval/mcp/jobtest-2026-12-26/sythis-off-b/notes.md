# Sythis, Harvest's Hand: Bracket 2 enchantress (build B, profile test-jobtest-off)

Built 2026-12-26 with mtg-deck 0.4.0 (features: jobTest off, compoundQueries off,
synergyTiers off, edhrecSafetyNet off, mvSecondPass off). Player unavailable:
every sign-off below is a **proposal in place of sign-off**.

## Proposals in place of sign-off

- **Commander**: Sythis, Harvest's Hand (only card matching the name). GW, MV 2, not a Game Changer.
- **Bracket**: 2 (from the request; profile has none set). No Game Changers (Serra's Sanctum excluded as one), no two-card infinites.
- **Win plan**: enchantment-cast token army in the air (Sigil of the Empty Throne, Hallowed Haunting,
  Archon of Sun's Grace, Ajani's Chosen, Court of Grace, Ghostly Dancers, Historian's Boon) closed by
  anthems (Boon of the Spirit Realm, Dictate of Heliod, Celestial Ancient, True Conviction). Turn 8 (untested).
  Backup: Starfield of Nyx / Opalescence animate the enchantments; Destiny Spinner animates a land.
  After our own wipe / a creature wipe: Sigil, Hallowed Haunting, Court of Grace rebuild; Starfield returns an enchantment each upkeep.
  Alternatives offered, not chosen: Sphere of Safety pillowfort stall.
- **Template**: default 38/10/10/15/26. Two value sources were listed (draw; 1 life). The lifegain one
  shares ~25% with the enchantment query, so by the overlap test it is separate, but it is 1 life a cast
  and the request is draw + enchantment win; kept as a side payoff (Heliod, Dawn of Hope, Cleric Class)
  inside one plan pool. Reason saved in structureWhy.
- **Lands**: 38 (profile minimum), Consistency profile: shock/dual/pathway/fetches, no tapped lands without a job
  (Sunpetal Grove and Canopy Vista are conditional).
- **Tutor**: Sterling Grove, kept as thematic (finds an enchantment in an enchantment deck); deck_check reads it
  as generic. Name it to the table.

## Engine

No Field Manual engine page fits. Shape: each enchantment cast draws a card that finds the next
enchantment; linear per cast, self-refilling. 45 enchantment spells in the 99; 8 extra enchantresses stack on the same cast.

## Signature

Signature-turn chance (deck_check): 99% by turn 3 (33 of 45 enablers cost 3 or less).
Unproven until a goldfish logs it.

## Open items / unsure

- Sterling Grove thematic vs generic tutor (profile: tutors generally avoided).
- 45% of opening hands have fewer than 3 lands at 38 lands; the land Auras need a land to enchant.
- Opalescence is symmetric and turns our O-Ring effects into creatures that, if they die, release what they exiled.
- Greater Auramancy / Sterling Grove give Sythis shroud, blocking our own Auras on her.
- No goldfish games yet; win turn 8 is an estimate.
- Claims audit not run here (fresh agent does it).
