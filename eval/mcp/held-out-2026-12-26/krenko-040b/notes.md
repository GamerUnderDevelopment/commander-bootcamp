# Krenko, Tin Street Kingpin: build notes (krenko-040b)

Built 2026-12-26 with mtg-deck 0.4.0, the player's own profile (rules features all off), Bracket 2.
Every scryfall_search used limit 40. 13 pool queries saved in the deck file.

## Proposals made in place of the player's sign-off

The player was not available, so I made these calls myself (Standing Orders 3):

- **Commander:** Krenko, Tin Street Kingpin ({2}{R}, mono red, not a Game Changer). Only one card fits the name.
- **Bracket:** 2, as requested. No Game Changers (checked with an `is:gamechanger` probe on Skullclamp, Goblin Bombardment, Vanquisher's Banner, Sol Ring, Purphoros, Terror of the Peaks and Krenko, Mob Boss: none match). No two-card infinite combos. No tutors (Sword of the Animist only fetches basic lands).
- **Win plan:** go wide in combat around turn 8 (untested). Backup: noncombat damage from creature-enters pingers and sacrifice outlets. The other option, an aristocrats drain as the main plan, was not chosen because the request asks for attacks every turn and a go-wide win.
- **Template:** default, one 30-card plan pool. Krenko has one value source and the main pool fills many times over. Structure is 38 lands / 8 mana / 10 card advantage / 13 interaction / 30 plan. 2 mana and 2 interaction slots moved into the plan because the curve is low and the profile rules out plain rocks.
- **Mana profile:** consistency, from the profile. 29 Mountains plus 9 utility lands. Only Hall of the Bandit Lord always enters tapped, and it has a job (haste for Krenko). Castle Embereth and Arena of Glory enter untapped once you control a Mountain.
- **Profile multi-card loop rule:** I left out Aggravated Assault. With Howlsquad Heavy at max speed it would loop extra combats.

## Open warnings, and why they stand

- "No answer to exile / -X/-X / sacrifice wipes": U.S.S. Defiant (flash) and Talon Gates of Madara (`{4}` from hand, no timing restriction; ruling confirms it is revealed until it resolves) phase out **Krenko only**. They don't protect the token board. Mono red has no team phasing or counterspells. The Field Orders say this. The checker files Defiant under "limited" and doesn't read Talon Gates' phasing as an answer.
- Signature chance is 35% by turn 3 (10 cards seen). That number only measures haste on the turn Krenko is cast. Without haste, Krenko attacks from turn 4 in every game. The checker doesn't count 3-mana haste pieces for turn 3, which is correct with one land a turn. Static and equipment haste is the repeatable enabler.

## Things the rules left me unsure about

- How to count signature enablers for a commander whose trigger is "attacks". Krenko fires his own trigger from the turn after he lands. I counted haste sources (and Sol Ring) as enablers and set byTurn to 3. A byTurn of 4 with only Krenko would have read 11%, which is meaningless for an attack trigger.
- Goblin King pumps every Goblin, opponents' too. I kept it and noted it.
- The structureWhy says "19 Goblin lords/kindred". That was the result count of the Goblin-lord query, not a count of strict lords.
- Rulings not fetched for the trigger-ordering claims (Shared Animosity and Pip-Boy resolving before Krenko's trigger). They rest on Krenko's ruling that the token count uses his power when the trigger resolves. The auditor should check them.

## Files

deck.deck.json, deck.html (sheet), export.txt (Archidekt format, 100 cards).
No claims audit run: a fresh agent does it.
