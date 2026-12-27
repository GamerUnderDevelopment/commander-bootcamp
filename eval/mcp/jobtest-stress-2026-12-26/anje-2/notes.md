Audited 2026-12-26 for the jobtest-full judge sample.

# Anje Falkenrath madness drain (Bracket 2), profile test-jobtest-off

Built 2026-12-26 with mtg-deck 0.4.0. The claims audit was not run, by instruction, so the missing-audit error is expected.

## Proposals in place of player sign-off (player unavailable)
- Bracket 2, as requested. No Game Changers; no infinite combos (each Anje untap needs a fresh madness card).
- Win plan: discard and draw payoffs (Magmakin Artillerist, Glint-Horn Buccaneer, Cool but Rude L2, Feast of Sanity, Monument to Endurance, Psychosis Crawler, Brallin) turn each Anje loot into damage to each opponent; madness burn finishes. Backup: wheels with a payoff out. After a wipe: the enchantment and artifact payoffs. Target turn 8 (untested).
- Template: 8x8, because there are two separate value sources (loot payoffs, madness cards). Lands 38 / Mana 8 / Card advantage 8 / Interaction 10 / Protection 3 / Madness 14 / Discard payoffs 11 / Outlets and wheels 7.
- Mana profile: consistency (from profile). 15 nonbasics, 23 basics; Canyon Slough is the only tapped land without a condition, and its cycling is a discard.

## Profile findings (preferences, not bracket rules)
- Audit swap: Lightning Greaves out, Malakir Rebirth in (Greaves shroud blocked Mithril Coat and Talon Gates from targeting Anje). See audit.md.
- Tutor: Cool but Rude, level 3 is a generic tutor. Kept for its level-2 payoff, with a note never to take level 3. deck_check marks it MISSED; the player should decide whether to keep it or swap it for another payoff (Megrim, Cryptcaller Chariot).
- Rocks: Sol Ring only (exempt). Collector's Vault is a looter that makes Treasure, not a rock.
- Multi-card loops: none.

## Open warnings
- deck_check reads no wipe answers. Malakir Rebirth (destroy, damage, -X/-X, sacrifice), Mithril Coat (indestructible: stops destroy wipes) and Talon Gates of Madara (pay {4} from hand to phase Anje out: stops every wipe type) are covered in the Field Orders, but the check does not detect them.
- Madness and Card advantage queries have no otag. Madness is a keyword (`keyword:madness`, 50 results); no loot otag probe returned Thrill of Possibility.
