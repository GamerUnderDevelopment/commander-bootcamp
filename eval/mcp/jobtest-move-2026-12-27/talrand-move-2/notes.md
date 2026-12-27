# Talrand Drake Storm: build notes (talrand-move-2)

Profile: test-jobtest-move (jobTest on, jobTestMove on). mtg-deck 0.4.3. 2026-12-27.
Request: Bracket 2 spellslinger around Talrand, Sky Summoner, lots of instants and sorceries, wins with Drakes, no infinite combos.

Claims audit: not run by this agent; a fresh agent runs it next. Until then deck_check reports the missing audit as an error.

## Proposals made in place of sign-off (player unavailable)

- Commander: Talrand, Sky Summoner (one card fits the name).
- Bracket: 2, per the request. No Game Changers (every query used -is:gamechanger; deck_check flags none).
- Win plan: Drake air force pumped by Favorable Winds, Gravitational Shift or Coat of Arms; backup from redundant cast payoffs (Murmuring Mystic, Hermes, Docent of Perfection); after-wipe path through Metallurgic Summonings and Shark Typhoon (enchantments). Target turn 8 (untested).
- Template: default (one value source; the fuel query alone returns 121 cheap cantrips). 38 / 10 / 10 / 15 / 26, 38 lands being the profile minimum.
- Mana profile: consistency (from the profile). 31 Islands plus 7 utility lands; two enter tapped (Lonely Sandbar, Desert of the Mindful), each with a cycling job.

## Job test: move before you cut

| Card | From | To | Job |
|---|---|---|---|
| Snap | Mana advantage | Plan | Net zero mana (costs 2, untaps 2), so it fails Mana advantage; a free instant that fires Talrand, bounces a blocker or saves Talrand |
| Frantic Search | Mana advantage | Plan | Net zero mana (costs 3, untaps 3) and card-negative; a free instant that fires Talrand and filters |
| Brainstorm | Card advantage | Plan | One-for-one, fails Card advantage; a 1-mana instant cantrip that fires Talrand (fuel) |

Cards cut by the job test (did no package's job): none.
Cut on comparison after the moves pushed Plan to 27/26: Whispering Wizard (does the plan job, but once a turn for 4 mana; weakest plan card). Refills: Haughty Djinn and Sapphire Medallion (Mana advantage), Enduring Curiosity (Card advantage).

## Signature

24 enablers listed (instants/sorceries castable without an opponent's spell or creature), 20 counted for turn 4; 93% by turn 4 (target 80%). 12 conditional (counters and targeted removal). Repeatable: Mission Briefing, Snapcaster Mage, Mnemonic Wall, Stormchaser's Talent, Mystic Sanctuary.

## Bracket and profile

- Bracket: no two-card infinite combos found on reading the list. Isochron Scepter / Dramatic Reversal left out on purpose. Snap, Mnemonic Wall and Mission Briefing loops all cost mana each pass. Not checked on Commander Spellbook.
- Profile: Sol Ring exempt. Primal Amulet and Sapphire Medallion are not mana rocks (neither taps for mana on its front face). No tutors.

## Open questions

- deck_check says "no phasing in the deck" though Slip Out the Back and March of Swirling Mist phase creatures out; it seems to read only certain wordings.
- Chart a Course passes the card-advantage test only when cast after Drakes attack; kept in Card advantage on that condition.
- Primal Amulet's copies (and Narset's Reversal's copy) make no Drake, since copies aren't cast; the Field Orders say so.

Test only, not audited by a judge. Fresh-agent claims audit ran 2026-12-27: see audit.md (2 struck, 10 corrected; Mnemonic Wall swapped for Dreams of Laguna to break a High Tide + Primal Wellspring + Snap + Mnemonic Wall loop).
