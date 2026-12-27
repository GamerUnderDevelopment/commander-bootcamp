Test only, not audited.

# Anje Falkenrath madness drain (profile test-jobtest-on, Bracket 2)

Built 2026-12-26 with mtg-deck 0.4.0, jobTest on. Player not available: every
sign-off below is a proposal in place of sign-off.

## Proposals in place of sign-off

- **Bracket**: 2, from the request. No Game Changers, no infinite combos.
- **Win plan**: discard-payoff drain (Glint-Horn Buccaneer, Magmakin
  Artillerist, Feast of Sanity, Cool but Rude, Monument to Endurance, Brallin)
  fed by Anje loots chained through madness untaps, closed by a wheel.
  Backup: madness burn (Fiery Temper, Avacyn's Judgment, Violent Eruption,
  Alms of the Vein). After a wipe: the enchantment and artifact payoffs keep
  working. Target turn 8 (untested).
- **Template**: 8x8. Two value sources with 0% overlap (madness cards vs
  "whenever you discard" payoffs). Lands 38 (profile minimum), Madness 14,
  Discard payoffs 9, Card advantage 8, Mana advantage 7, Interaction 8,
  Protection 5, Wheels 5, Discard outlets 5.
- **Mana profile**: consistency (from the profile): untapped duals, fetches,
  one tapped land with a job (Canyon Slough, cycling).

## Job test decisions

- Cut **Captain Lannery Storm** (Mana advantage): Treasure only when a 2/2
  attacks; it won't attack safely by the target turn.
- Left out as mana advantage: Seize the Spoils, Pirate's Pillage, Big Score,
  Unexpected Windfall, Collector's Vault (none nets mana). Big Score and
  Unexpected Windfall kept, filed as Discard outlets instead.
- Left out as card advantage: Thrill of Possibility, Cathartic Reunion and
  Fable of the Mirror-Breaker (card-neutral). Thrill kept as a Discard outlet.

## Other changes

- Lightning Greaves out, Champion's Helm in: Greaves' shroud stops the deck's
  other Equipment from being equipped to Anje.
- Cool but Rude: level 3 is a generic tutor; the note says stop at level 2.

## Open items

- No goldfish games: signature and turn 8 unproven.
- Claims audit not run (test instruction); deck_check reports it as an error.
