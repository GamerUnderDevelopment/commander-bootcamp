# Krenko, Tin Street Kingpin: build notes (rules v0.1.1 snapshot)

Built 2026-12-26 from `eval/rules-snapshots/v0.1.1` only (RULES.md and its field-manual read from disk; no `get_build_context`/manual tools, no `package_tiers`/`edhrec_check`). The build stamp in deck.deck.json was set by hand to 0.1.1/snapshot.

## Decisions (proposals in place of player sign-off)
- **Commander:** Krenko, Tin Street Kingpin ({2}{R}, mono-red, not a Game Changer). Only one card has that name.
- **Bracket 2** (profile default and the request). No Game Changers (verified card by card), no two-card infinites, no extra turns, no land destruction.
- **Template: default 38 / 10 / 10 / 15 / 26.** One value source: Krenko has a single ability, and power growth and Goblin payoffs both feed that one trigger. The Goblin pool query returns 118 cards in mono-red, so the plan pool fills easily. The numbers stay at the default because Krenko costs 3 and the profile's land minimum is 38.
- **Mana profile:** Consistency (from the profile). 29 Mountains plus 9 utility lands. Only 4 colorless lands because of the many RR costs. Only Den of the Bugbear can enter tapped, and it has a job.
- **Win plan (proposal, primary of two offered):** Krenko attacks every turn. Lords, equipment and attack pumps raise his power, so each attack makes more tokens. The wide Goblin board, with lords and Shared Animosity, kills on the turn-7-8 swing. Purphoros, Impact Tremors and General Kreat burn each opponent for every token that enters. The alternative I considered and did not pick was a pure burn plan around Purphoros/Impact Tremors/Goblin Bombardment. It is kept as the backup instead.
- **Target turn: 8 (untested).** That is the Bracket 2 floor and inside the profile's 7-8 target. No goldfish games yet.
- **Win after a wipe:** the deck runs no wipe that kills its own creatures (Mizzium Mortars overload and Delayed Blast Fireball hit only opponents). Against an opponent's wipe, Purphoros, Impact Tremors and Goblin Bombardment stay on the battlefield, and one recast Krenko attack refills the board.
- **Tutors:** Goblin Matron only. It is thematic (finds a Goblin card) and allowed by the profile. Tell the table.
- **Rocks:** Sol Ring only, which the profile exempts. Herald's Horn and Urza's Incubator reduce costs and don't tap for mana.
- **Loops:** none. Aggravated Assault was cut under the profile (it becomes a board loop with attack Treasures). Combat Celebrant was cut because it loops with Reflection of Kiki-Jiki and Treasure. Kiki-Jiki, Mirror Breaker and Goblin Recruiter were cut. Seize the Day gives one extra combat per cast. Nothing in the deck untaps Reflection or Krenko, Mob Boss repeatedly.

## Role sizes (inside the 26-card plan pool plus the other slots)
Haste for Krenko 11, power amplifiers 19, trigger multipliers 3 (Roaming Throne, Strionic Resonator, Seize the Day), token-entry payoffs 4, extra token sources 10, death payoffs and sac outlets 6, protection for Krenko 6.

## Signature
Krenko's attack trigger. deck_check gives an **80% chance by turn 3** from 14 single-card enablers (haste plus trigger multipliers). It still prints "under the 80% target", so the exact figure is probably just below 80% and rounds up. I raised it from 77% by swapping Goblin Instigator for Hammer of Purphoros. The repeatable enablers are on record: Krenko fires it himself every turn from turn 4, and Roaming Throne and Strionic Resonator repeat it. It is unproven until a goldfish game logs it.

## Warnings left standing
- "No answer to destroy or exile wipes" / "No answer to -X/-X or sacrifice wipes". These come from the v0.1.1 wipe-types page, so I did not ignore them. Mono-red has no team phasing or counterspells. Mithril Coat (indestructible: destroy) and U.S.S. Defiant (phasing: every wipe type) protect Krenko only, and the checker does not count protection that covers one creature. The Field Orders say this, and the deck's real answer is the rebuild from noncreature burn engines.
- Missing claims audit: left for the maintainer's fresh-agent audit, as instructed.

## Newer-server warnings ignored
None appeared on the final check (no synergy-point query, 8x8, package-query, synergy-score, advantage-unit or rules-feature warnings were printed). The land minimum (38) is met anyway. The INFO lines about opening-hand land odds and saved-query counts were read and left as is.

## Rules claims for the auditor to check
- Trigger ordering: Field Orders tell the player to put Krenko's trigger on the stack first so Two-Handed Axe or Shared Animosity resolves before it. That rests on Comprehensive Rules 603.3b (you order your own simultaneous triggers), not on a card ruling. The Axe ruling says the doubling uses power "as the triggered ability resolves". The Krenko ruling says the tokens aren't attacking.
- Roaming Throne (naming Goblin) makes Krenko's trigger trigger an additional time (Roaming Throne ruling: each instance resolves separately).

## Tool notes
- `deck_export` returned the Archidekt text but did not write a file, so I wrote export.txt from its output.
- Guessed otag names `pump-team`, `token-ping` and `haste-granter` returned nothing. I used `card_tags` to find the real ones (`impact-effect`, `gives-haste`, `power-boost-to-all`, `anthem`, `copy-ability`, `extra-combat-phase`). The `token-doubler` probe on Anointed Procession was the positive control.
- `deck_swap` has no note-edit option. I fixed the Goblin Matron note and two considered entries by editing deck.deck.json directly.
