# Anje Falkenrath: Madness Burn (anje-move-2)

Audited 2026-12-27 for the jobtest-move judge sample. Built 2026-12-27 under profile `test-jobtest-move`
(jobTest on, jobTestMove on), mtg-deck 0.4.3. Request: "Build a Bracket 2
madness deck around Anje Falkenrath that discards for value and wins by
draining or burning the table. No infinite combos."

## Sign-off calls (proposals made in place of sign-off; player unavailable)

- **Commander:** Anje Falkenrath. Only one card has that name.
- **Bracket:** 2, from the request and the profile default. No Game Changers.
  No two-card infinite found: the madness recursion (Call to the Netherworld,
  Grave Scrabbler, Takenuma) returns cards to hand and costs mana or a card
  each time. Nothing loops.
- **Win plan:** pinger table. Two or three "whenever you discard" or "cast
  from exile" payoffs go down, then Anje chains madness discards. Backup:
  madness burn to face and Exsanguinate or Fiery Confluence. After the deck's
  own wipes, the noncreature payoffs keep draining. Target turn 8 (untested).
  Rejected: Vampire madness aggro, and a draw-punisher plan.
- **Template:** 8x8 with 38 lands. There are two value sources: madness untap
  (50 cards) and any-discard payoffs (64 cards), with 0-2% overlap. I split
  card flow into Card advantage (an advantage package) and Discard outlets
  (a plan package).
- **Mana profile:** Consistency, read from the profile. Canyon Slough is the
  only land that always enters tapped. Its job: cycling counts as a discard.
- **Budget:** none given. Badlands and the fetchlands follow the
  Consistency profile.

## Job test and moves (Move before you cut)

| Card | From | To | Job |
|---|---|---|---|
| Big Score | Mana | Discard outlets | Fails net mana (4 in, 2 Treasures out). Instant discard outlet that feeds the payoffs and madness |
| Unexpected Windfall | Mana | Discard outlets | Fails net mana. Instant discard outlet |
| Thrill of Possibility | Card advantage | Discard outlets | One-for-one. Instant discard outlet that lets madness cards be cast at instant speed |

After the moves, Discard outlets held 7 cards for 6 slots. I cut Unexpected
Windfall for size, not for failing the job test: it does Big Score's job at
{2}{R}{R}. It is in the maybeboard. The job test cut no card for failing
every package's job.

## Open items

- The deck_check warnings about no wipe answers stand. Its text reader finds
  no answers, but Mithril Coat answers destroy, and Malakir Rebirth and
  Undying Malice answer destroy, -X/-X and sacrifice. The deck runs no exile answer (the audit found BR options: Tibalt's Trickery, U.S.S. Defiant, Mirror Migrant), and the Field Orders say so.
- The Madness query has no otag. keyword:madness is exact.
- Cool but Rude is a generic tutor at level 3. Its note says never to level
  it to 3, but the checker still marks the tutor requirement missed.
- No goldfish game yet, so the signature ability is unproven.
