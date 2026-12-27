Audited 2026-12-26 for the jobtest-full judge sample.

# Anje Falkenrath: Madness Burn (profile test-jobtest-off, Bracket 2)

Built 2026-12-26 with mtg-deck 0.4.0, features jobTest off. The player was not
available; every sign-off below is a proposal made in place of sign-off.

## Proposals in place of sign-off

- **Bracket:** 2, as requested. No Game Changers, no two-card infinite combos
  (every Anje untap needs a fresh madness card).
- **Win plan (Drill 4):** primary is pinging the table with discard payoffs
  (Glint-Horn Buccaneer, Magmakin Artillerist, Brallin, Feast of Sanity,
  Cool but Rude level 2, Monument to Endurance, Spider-Man) while madness
  discards untap Anje. Backup: X drains and burn (Exsanguinate, Torment of
  Hailfire, Fiery Confluence, Avacyn's Judgment by madness), with Wound
  Reflection doubling a big turn. Target turn 8 (untested).
- **Template (Drill 5):** 8x8. Two value sources (loot payoffs, madness
  untap) with 0% overlap between their queries. 38 lands (profile minimum) /
  Madness 12 / Discard payoffs 8 / Outlets 6 / Card advantage 7 /
  Mana advantage 8 / Interaction 10 / Protection 4 / Finishers 6.
- **Mana profile:** Consistency (from profile): shock, pain, check, slow
  lands, five fetches, two channel lands, Castle Locthwain. No land always
  enters tapped.

## Open findings for the player

- **Profile miss (tutor):** Cool but Rude level 3 is a generic tutor. Kept
  because its level 2 is one of only seven "whenever you discard" damage
  payoffs in B/R; the card note says to stop at level 2. Player call.
- **Signature chance 35% by turn 3** (target 80%). deck_check counts only
  madness cards castable by turn 3, but the signature fires on the discard,
  not the cast. Anje is the repeatable enabler.
- **Wipe-answer warnings:** deck_check reads "none" for every wipe type, but
  The Moment phases Anje out (all wipe types) and Darksteel Plate gives
  indestructible (destroy). The checker does not appear to read either.
- No goldfish game logged (Drill 10 not run). No claims audit (as instructed).
