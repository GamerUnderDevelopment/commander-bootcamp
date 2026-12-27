# Talrand, Sky Summoner: Bracket 2 Drake spellslinger (talrand-move-1)

Test build, profile `test-jobtest-move` (jobTest on, jobTestMove on), mtg-deck 0.4.3, 2026-12-27.
Claims audit not run by this builder: a fresh agent runs it (instructed).

Request: "Build a Bracket 2 spellslinger deck around Talrand, Sky Summoner that casts lots of
instants and sorceries and wins with Drakes. No infinite combos."

## Proposals made in place of sign-off (player unavailable)

- **Commander**: Talrand, Sky Summoner (one card fits the name). Mono-blue, MV 4, not a Game Changer.
- **Bracket**: 2 (request and profile default). No Game Changers (all pool queries use `-is:gamechanger`).
- **Win plan**: Drake air force, turn 8 (untested), within the profile's 7-8 target.
  Backup: Murmuring Mystic / Docent / Hermes rebuild fliers; Kindred Discovery, Distant Melody refuel.
  Alternates proposed and not chosen: mill (Exhibition Tidecaller), big X-spell finish.
- **Template**: default, 38 / 10 / 10 / 15 / 26. One value source; the cast-trigger pool fills the plan
  many times over. Numbers unchanged (4-drop commander, profile land minimum 38).
- **Mana profile**: consistency (from the profile). 33 Islands + 5 untapped-or-conditional utility lands;
  Hall of Storm Giants enters tapped late (job: 7/7 manland), Castle Vantress untapped with an Island.
- **House rules**: none beyond the profile; "no infinite combos" from the request.

## Job test and Move before you cut

| Card | From | To | Job |
|---|---|---|---|
| Frantic Search | Mana advantage | Plan | Nets 0 mana (cost 3, untaps 3) and -1 card, so it fails both advantage packages; it fires Talrand's signature for no net mana (a free Drake) and filters the hand. |

Curious Homunculus filled the vacated Mana advantage slot; Peek (weakest Plan cantrip) left to keep
Plan at 26. Peek was a room cut, not a job-test failure (it fires the signature).

Cards the job test cut outright: none. Every other Mana advantage card nets mana by turn 8
(Sol Ring; seven instant/sorcery or blue-spell reducers; High Tide; Homunculus), and every Card
advantage card nets more than one card.

## Other cuts

- Snap: deck_check found Archaeomancer + Snap + High Tide + a reducer loops for net 0 mana, making
  unbounded Drakes. Cut for the request's "no infinite combos"; Pongify took the slot.

## Signature

27 of 30 listed enablers counted for turn 5: 98% (target 80%, met). Treasure Cruise, Dig Through Time
and Harmonized Crescendo are listed but not counted (cost too much by turn 5). Seven counterspells
are listed as conditional (need a spell on the stack).

## Final deck_check

- Error: no claims audit recorded (expected, a fresh agent audits).
- Warnings: none.
- Info worth checking: the checker says "no phasing in the deck", though March of Swirling Mist,
  Change of Plans and Slip Out the Back all phase creatures out (card text verified). Its wipe-answer
  line lists only counterspells.
- Opening hands with fewer than 3 lands: 45%; the cantrip density is the reason 38 lands is kept.

## Profile checklist (builder's read; auditor to confirm)

- Mana rocks: met. Sol Ring exempt; Sapphire Medallion is a cost reducer with no mana ability (note says
  what it does for the plan).
- Target win turn 7-8: turn 8 (untested).
- Tutors: none.
- Land destruction: none.
- Multi-card board loops: the one found (Snap loop) was cut. No Ghostly Flicker, Peregrine Drake,
  Palinchron or Dramatic Reversal.
- Mana profile consistency: followed. Export: archidekt (export.txt).
