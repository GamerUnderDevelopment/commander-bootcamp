Test only, not audited.

# Talrand, Sky Summoner: Bracket 2 spellslinger (talrand-move-3)

Profile: test-jobtest-move (jobTest on, jobTestMove on). mtg-deck 0.4.3. Built 2026-12-27.
The player was unavailable: every sign-off below is a **proposal made in place of sign-off**.

## Sign-off calls (proposals made in place of sign-off)

- **Commander**: Talrand, Sky Summoner (only card with that name). Mono-blue, MV 4.
- **Bracket**: 2, as the request says. No Game Changers, no two-card infinites. Combo check by hand: no Dramatic Reversal (Isochron Scepter), no Ghostly Flicker (Archaeomancer / Mnemonic Wall); High Tide + Snap / Frantic Search net mana but do not loop. No multi-card board loops either.
- **Win plan**: Drake air force pumped by flier anthems (Favorable Winds, Windstorm Drake, Patchwork Banner naming Drake, Sprite Noble, Cynette). Backup: Murmuring Mystic, Metallurgic Summonings, Docent of Perfection make fliers/tokens without Talrand. After a wipe: Metallurgic Summonings (enchantment) plus a Talrand recast. Target turn 8 (untested), inside the profile's 7-8 and at the Bracket 2 floor.
- **Template**: default, 38 / 10 / 10 / 15 / 26. One value source; its feeders fill the pool many times over. 38 lands is the profile minimum.
- **Mana profile**: consistency (from the profile). 31 Islands plus 7 utility lands; tapped lands with a job only (Lonely Sandbar cycles, Hall of Storm Giants is a manland). Castle Vantress and Mystic Sanctuary enter untapped with Islands.
- **House rules**: none beyond the profile.

## Move before you cut (job test)

| Card | From | To | Job |
|---|---|---|---|
| Frantic Search | Mana advantage | Plan | Failed mana (costs 3, untaps 3: net 0) and card (net -1). In the plan it fires Talrand at no net mana and filters. |
| Brainstorm | Card advantage | Plan | Card-neutral (draw 3, put back 2). Plan's cantrip fuel role: a 1-mana Drake. |
| Thirst for Knowledge | Card advantage | Plan | Card-neutral with 3 artifacts. Fires Talrand; judged against the plan's cantrips, then cut (see below). |
| Archmage of Runes | Mana advantage | Card advantage | 5 mana for a 1-mana discount is a weak mana job by turn 8; it draws on every instant/sorcery, more than one-for-one. |
| Deduce | Card advantage | Plan | Passes the card job (card plus Clue) but ranked last of 11 passing cards; moved to the plan's cantrip role, not cut. |

## Cut by the job test

- **Thirst for Knowledge**: failed the card job, moved to Plan, lost to the 1-mana cantrips there (3 mana, card-neutral). In the maybeboard.

No other card was cut by the job test. Considered-and-cut for other reasons is in the deck file (21 entries).

## Signature

29 instants/sorceries fire Talrand alone; 8 counters/reactive spells listed as conditional. deck_check: 99% chance by turn 5. Repeatable: Isochron Scepter.

## Unsure

- Counterspells counted as conditional enablers (they need a spell to target). The rules don't say whether "an opponent casts a spell" counts as the opponent's choice.
- deck_check says "no phasing in the deck", but Slip Out the Back phases one creature out. It reads that as single-target, so it doesn't count as wipe protection for the board. That reading is fair for Drakes but undersells it for Talrand.
- deck_check flagged Arcane Denial as "optional for the opponent" in the Protection role (the opponent "may draw"). The counter itself is not optional.
- 45% of opening hands have fewer than 3 lands at 38 lands. Cheap cantrips should smooth that, but no goldfish has been played to check it.
- Patchwork Banner is a rock kept under the profile because its note names its job (a Drake anthem). Sol Ring is exempt.
