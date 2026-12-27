# Talrand, Sky Summoner — Bracket 2 spellslinger (profile test-jobtest-on, build 2)

Built 2026-12-26 with mtg-deck 0.4.0, jobTest on. Player unavailable: every sign-off below is a proposal made in place of sign-off.

## Proposals in place of sign-off
- Bracket 2 (from the request). No Game Changers, no two-card infinites.
- Commander: Talrand, Sky Summoner (only card that fits).
- Win plan: Drake air force, 8+ Drakes plus an anthem, turn 8 (untested). Backup: Murmuring Mystic, Docent of Perfection, Talrand's Invocation, and nonlegendary Talrand copies.
- Template: default 38/10/10/15/26. One value source; its feeders fill the plan pool. Mana profile Consistency (from the saved profile). No budget given.

## Job test decisions (jobTest on)
- Frantic Search: fails Mana advantage (nets 0 mana, 0 cards). Moved to Plan as a free Drake.
- Brainstorm: fails Card advantage (nets 0 cards). Kept in Plan as 1-mana fuel.
- Stern Lesson: cut from Card advantage, nets 0 cards.
- Words of Wisdom: cut, nets +1 but draws a card for each opponent too.
- Arcane Signet: cut. A plain rock is barred by the profile.
- Primal Amulet: kept in Mana advantage, but it is the slowest pick. It pays back after about 4 spells (around turn 7), then flips into an untapped land.
- Chart a Course: kept. It nets +1 only if you attacked, so cast it after combat.
- Thirst for Discovery: kept. It nets +1 when you discard a basic Island (the deck runs 32).

## Other cuts
- Sea Gate Restoration and Sink into Stupor: MDFCs count as spells against the profile's 38-land minimum. Swapped for Islands.
- Ghostly Flicker: it loops with Archaeomancer, and the request bars infinite combos.
- Rite of Replication and Cackling Counterpart: a copy of Talrand stays legendary.

## Loop check
- No flicker effects. Archaeomancer with Fantastic Elasticity is not infinite: cast from hand, Elasticity is exiled by rebound, so Archaeomancer cannot regrow it that turn (at most one cycle per turn, about 7 mana). Snap with Archaeomancer loses mana each cycle, even with a Primal Wellspring copy (audit 2026-12-26).
- Capsize and Mystic Speculation with buyback are mana sinks, not loops.

## Claims audit
Run 2026-12-26 by a fresh agent: 1 struck, 8 corrected. See audit.md.
