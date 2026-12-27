# Claims audit: anje-move-2

2026-12-27, fresh agent that had not seen the build.

2 struck, 9 corrected

## Struck
- Field Orders (Protection by wipe type) and notes.md: 'black-red has no phasing or counterspell at this cost' / 'no exile answer at this cost'. False: Tibalt's Trickery {1}{R} counters any spell, Dash Hopes {B}{B} counters a spell unless a player pays 5 life, U.S.S. Defiant, Mirror Migrant {2} has flash and phases out itself and a creature. The deck runs none of them.
- packageWhy 'Card flow' (7 extra outlets and refuel): no such package in the structure; it was split into Card advantage and Discard outlets.

## Corrected
- Win plan: 'each discard and each madness cast drains every opponent'. Feast of Sanity hits one target and Passionate Archaeologist one opponent.
- Win plan: '4-6 discards with two payoffs deals roughly 8-15 to each opponent' was not computed. Computed: Glint-Horn plus Brallin deal 2 per discard (8-12), Glint-Horn plus Cool but Rude level 2 deal 3 (12-18). A 4-6 discard chain needs 3-5 madness cards in hand (untested).
- Discard payoffs package: 'about two seen by turn 7 (16 cards)'. Turn 7 is 13-14 cards: about 1.5 expected.
- Card advantage package: 'one by turn 5 in about two thirds of games'. 6 cards in 11-12 seen: 52-55%.
- Discard outlets package: 'one by turn 5 in about two thirds of games'. 52-55%.
- Removal package: '6 madness removal spells'. There are 7. 'About two by turn 7' holds (1.8-2.0).
- Mana package: 'makes Treasure each turn' and 'enough to cast Anje on 3 and pay madness costs the same turn'. Currency Converter and Fable don't make mana every turn. One piece is in hand by turn 2 in only 50-55% of games.
- Monument to Endurance note: 'Rock'. It has no mana ability, so it is not a rock. Its plan reason holds.
- Den of the Bugbear and Hive of the Eye Tyrant notes: 'tapped after the third land'. They enter tapped when you control two or more other lands, so the third land and later enter tapped.

## Signature figure

Signature enablers (madness cards that untap Anje): 16 claimed → 16 audited (84% by turn 3, target 80%).

## Re-picks

- no card. Field Orders claim, not a card's reason. Rewritten to say the deck runs no exile answer, and to name Tibalt's Trickery and U.S.S. Defiant as options.
- no card. Stale entry removed. Card advantage and Discard outlets carry their own reasons.
- no card. Feast and Archaeologist still deal damage off discards and casts from exile. Wording fixed.
- no card. Replaced with computed per-pair figures.
- no card. Package size kept. 83% to see at least one by turn 7, and loots dig for more.
- no card. Figure rewritten; size kept.
- no card. Figure rewritten; size kept.
- no card. Count fixed to 7.
- Currency Converter: kept. Rummage outlet ({2},{T}: draw then discard) that fires payoffs and madness. Discarded lands become Treasure. Not counted as ramp every turn.
- Monument to Endurance: kept. Not a rock, but each turn it turns discards into a card, a Treasure and 3 life loss to each opponent. Note rewritten.
- Den of the Bugbear: kept. Manlands for the Consistency profile; only the tapped condition was reworded.
No swaps.

## Profile checklist
- Mana rocks: met. Sol Ring is the only rock and is exempt (it puts Anje out on turn 2). Monument to Endurance, Currency Converter and Unstable Amulet have no mana ability, so they are not rocks.
- Target win turn 7-8: met on paper (turn 8, untested). No goldfish game yet.
- Tutors: MISSED. Cool but Rude level 3 is a generic tutor (it searches for any card). It is kept for level 2 (2 damage to each opponent per discard, verified), and the note says never to level it to 3. The player decides whether that is acceptable.
- Bracket 2 land destruction loops: met. The deck has no land destruction.
- Multi-card loops that need a board: met. Nothing repeats for free. Call to the Netherworld returns only black creature cards (not itself, a sorcery). Grave Scrabbler needs {1}{B} and a madness discard, and can't return itself while it is on the battlefield. Takenuma is one-shot ({3}{B}, the land is discarded).
- Mana profile consistency: met. Duals, fetches, Badlands, Blood Crypt and Graven Cairns; Canyon Slough is the only land that always enters tapped.
- Export format archidekt: met. export.txt uses the Archidekt '1x Name [Category]' format.

## Confirmed
Confirmed and kept: cast-from-exile payoffs (Nico Minoru, Shadow of the Goblin, Unstable Amulet, Passionate Archaeologist) trigger on madness casts, since madness casts the card from exile. Archaeologist uses the spell's mana value from its printed cost, and it works only while Anje is on the battlefield. Mithril Coat stops destroy and damage only. Malakir Rebirth and Undying Malice return Anje after destroy, -X/-X, damage or sacrifice, not exile (Undying Malice returns her tapped). Cool but Rude level 2 verified. Madness 84% by turn 3 (target 80%). Protection 4: 44-46% by turn 7 ('about half' holds). Value-source counts 50 and 64 confirmed. Opponent-dependent roles: none (Faith of the Devoted's 'may pay' is the pilot's choice). Cards against the commander's text: Containment Construct, Moonstone, Conspiracy Theorist and Currency Converter can't use madness discards, which go to exile, not the graveyard. The Field Orders already say so. Bracket findings: no Game Changers, no infinite combos, no extra turns, no mass land destruction. Bracket 2 holds. Signature enablers: 16 claimed, 16 audited (all have madness, including Biting Rain in Wipes).
