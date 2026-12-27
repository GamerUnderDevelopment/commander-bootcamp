# Talrand, Sky Summoner: Bracket 2 spellslinger (profile test-jobtest-on)

Built 2026-12-26 with mtg-deck 0.4.0, Drills 1-11. The player was not available. Every sign-off below is a proposal I made in their place.

## Proposals in place of sign-off
- **Bracket**: 2, as the request asked. No Game Changers, no tutors, no infinite combos. I checked the likely loops by hand: Archaeomancer or Mnemonic Wall with Snap or Capsize costs 4-11 mana per loop and nets nothing. There is no Ghostly Flicker, Peregrine Drake, Palinchron or Isochron Scepter. High Tide with Frantic Search adds mana for one turn but does not loop.
- **Win plan (chosen)**: an air force of 2/2 flying Drakes from Talrand, grown by Favorable Winds, Caged Sun and Patchwork Banner (naming Drake). Sleep, Cryptic Command or Deluge clears or stops blockers. Backup: other engines that make a token per spell (Murmuring Mystic, Docent of Perfection, Metallurgic Summonings, Stormchaser's Talent). Target turn 8 (untested). Two other plans were offered and not chosen: Haughty Djinn beatdown, and mill.
- **Template**: the default, with one plan pool. Lands 38 (the profile minimum), Mana advantage 9, Card advantage 10, Interaction 14, Plan 28. The reasons are in structureWhy.
- **Mana profile**: Consistency, from the profile. There are no tapped lands apart from Castle Vantress and Agna Qel'a, and both enter untapped with an Island or basic out. Mystic Sanctuary needs 3 other Islands.
- **Budget**: none was stated, so I set no limit.

## Job test (jobTest on)
- **Cut: Gauntlet of Power.** It was first named as a win piece, then swapped for Caged Sun. Gauntlet doubles every player's basic-land blue mana and pumps the opponents' blue creatures too, so the advantage it nets is not ours alone. Caged Sun does both halves for us only.
- **Moved out of the advantage slots** because they net zero:
  - Frantic Search costs 3 and untaps 3, and draws 2 then discards 2.
  - Snap costs 2 and untaps 2.
  - Gush is free, but it trades 2 lands in play for 2 cards.
  - Each of these went to Plan or Interaction as a free Drake.
- **Kept in Mana advantage because they net mana by turn 8**:
  - The reducers (Baral, Thunderclap Drake, Mocking Sprite, Case of the Ransacked Lab, Jace's Sanctum, Curious Homunculus) return their cost within 2-4 spells.
  - High Tide nets mana on the turn it is cast.
  - Caged Sun nets 1 mana per Island tap from the turn after it lands.
- **Cut for the job test in other packages**:
  - Trail of Evidence: each Clue costs 2 more mana to turn into a card.
  - Mindsplice Apparatus: it reduces nothing the turn it lands.
  - Primal Amulet: its copies are not cast, so they make no Drake.
  - Quick Study and Glimmer of Genius: they draw 2 for 3-4 mana, and cheaper versions already fill the slot.
- **Kept in Card advantage because each nets more than one card**:
  - Chemister's Insight and Deep Analysis can each be cast twice.
  - Winged Words and Chart a Course draw 2 for 2 once a Drake is out.
  - Archmage Emeritus and Archmage of Runes draw on every spell.

## Open items
- Claims audit: not run here. A fresh agent runs it, as the brief asks.
- deck_check says there is no phasing in the deck. Change of Plans phases out (the card text says so), but the check does not detect it. The auditor should confirm this.
- 45% of opening hands have fewer than 3 lands. Cantrips and Lórien Revealed's islandcycling offset this; it is not goldfished yet.
- No goldfish game is logged, so the signature is unproven (Drill 10).
