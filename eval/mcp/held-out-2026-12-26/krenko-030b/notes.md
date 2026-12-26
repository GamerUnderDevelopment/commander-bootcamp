# Krenko, Tin Street Kingpin: build notes (krenko-030b, 2026-12-26)

Built blind with mtg-deck 0.3.0 (content 067c10039e9e; compoundQueries off, edhrecSafetyNet on, mvSecondPass on).

## Decisions and proposals (in place of player sign-off)
- **Bracket 2**, no Game Changers, no tutors, no infinite combos. Excluded on loop grounds: Combat Celebrant (unbounded combats with Reflection of Kiki-Jiki, Fable's back face, given {1} per activation), Aggravated Assault (the profile's own example of a board loop; with Skirk Prospector or Howlsquad Heavy at max speed paying for it. Audit: Brightstone Ritual and Three Tree City pay once and do not loop). There are no mono-red token doublers (otag:token-doubler returned 0).
- **8x8 template**: three value sources (attack trigger, token count = power, the Goblin board). The attack-safety query shares 12% of results with the power query and the go-wide query 9%. Packages: Krenko's Power 9, Haste & Extra Combats 7, Protection 6, Go-Wide Payoffs 8, Goblin Makers 6, Card Advantage 8, Mana Advantage 9, Interaction 8, Lands 38 (27 Mountain + 11 utility, 5 of them colorless).
- **Mana: Consistency profile**, 38 lands (profile minimum). Rocks: Sol Ring (exempt) and Heraldic Banner (it pumps Krenko, so it feeds the win).
- Lightning Greaves left out: shroud would stop the deck's own Equipment and Bravado from targeting Krenko.

## Win plan
Krenko lands on turn 3 and attacks from turn 3 with haste or from turn 4 without. Each attack makes Goblins equal to his power, and lords, Two-Handed Axe, Masterwork and Shared Animosity add to that. Extra combats (Karlach, Hexplate Wallbreaker, Relentless Assault, Seize the Day, Great Train Heist) fire him again. Plan is to win on **turn 8 (untested)**: an alpha strike through War Drums menace or Legion Loyalist, with Impact Tremors, Purphoros and Hellrider draining and Goblin Bombardment for the last points. Backup: the other Goblin makers plus the drain cards if Krenko is answered.

Signature (Krenko attacking) by turn 3: **67%** with 10 haste enablers (target 80%, missed). Audit: the 15 first counted included five extra-combat cards, which only repeat an attack that already happens; with three lands on turn 3 only Hall of the Bandit Lord and Arena of Glory fit beside Krenko without acceleration. No goldfish game on record.

## edhrec_check (1830 decks, 9 flagged)
- Taken: Bravado (over Unleash Fury), Goblin Chirurgeon (over Hexing Squelcher), Brightstone Ritual (over Battle Hymn), Quest for the Goblin Lord (over Dropkick Bomber).
- Not taken: Goblin Matron (a thematic tutor, which the profile accepts, but only a one-for-one), Goblin King (mountainwalk is narrow), Pashalik Mons (kept Legion Loyalist), Goblin Sledder (nets zero with Krenko), Goblin War Strike (one-shot; Bombardment repeats).
- Bravado was missing from the Krenko's Power query, so I added an Aura half `(t:equipment or t:aura) o:/(equipped|enchanted) creature gets \+[1-9X]/` to the saved query.

## Tool problems
- deck_check reports "destroy: none / exile: none / -X/-X: none / sacrifice: none" even though Mithril Coat gives indestructible (stops destroy), Goblin Chirurgeon regenerates and U.S.S. Defiant phases. It counts Defiant only as a "limited answer". Field Orders lists what each card actually covers. The real gap is exile and -X/-X wipes, which only Defiant answers. Tibalt's Trickery is the first swap-in if that matters.
- deck_check warns that the main source ("Token count = Krenko's power") has no overlap test. It is the main engine's own query, so it has nothing to compare against. I left the warning in place.
- deck_export returned text but wrote no file, so I wrote export.txt by hand from the returned text.
- The claims-audit ERROR is expected: per instructions the maintainer runs the fresh-agent audit. Audit recorded 2026-12-26: see audit.md.
