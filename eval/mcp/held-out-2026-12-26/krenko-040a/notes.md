# Krenko, Tin Street Kingpin: build notes (krenko-040a)

mtg-deck 0.4.0 (content 640b49119ecc), player's own profile (rules features all off), 2026-12-26.
Every scryfall_search used limit 40 (test condition).

## Proposals in place of sign-off (player unavailable)

- **Bracket:** 2 (the profile default). No Game Changers (every pool query used `-is:gamechanger`), no two-card infinite combo found, no extra turns, no land destruction.
- **Commander:** only one card matches the name, so there was nothing to choose.
- **Win plan (Drill 4):** three were considered and A was chosen.
  - A (chosen): Krenko attacks every turn and grows. Power equipment (Pennon Blade, Crown of Gondor, Commander's Plate, Suit, Orcrist, Pick-Axe) means more tokens per attack. Lords keep the tokens alive, and Shared Animosity, an entwined Goblin War Party or Castle Embereth swings for lethal on turn 8 (untested).
  - B (backup): token-enter damage (Impact Tremors, Purphoros, General Kreat, Witty Roastmaster) plus sacrifice damage (Goblin Bombardment, Pashalik Mons, Siege-Gang Commander).
  - C (alternate): an extra-combat turn (Relentless Assault, Seize the Day, Combat Celebrant, Hexplate Wallbreaker) gives Krenko a second trigger.
- **Template (Drill 5):** 8x8. The Drill 2 overlap test found two value sources with 0% overlap: power on Krenko, and the Goblin tokens. Lands are 38 (the profile minimum) and the mana profile is consistency: 30 Mountains plus 8 utility lands, only one of which (Den of the Bugbear) can enter tapped. Interaction is 9, not 15, because mono-red has no team protection and no real counterspells.

## Bracket findings (rules)

- None. The pairs I checked for loops:
  - Combat Celebrant with Reflection of Kiki-Jiki is an infinite-combat combo. I cut Fable of the Mirror-Breaker for this reason.
  - Krenko, Mob Boss is a combo with Thornbite Staff. The Staff is not in the deck.
  - Goblin Bombardment with Pashalik Mons is not a loop, because Mons's token ability costs 4 mana each time.

## Profile findings (preferences)

- **Rocks:** Sol Ring is exempt. Patchwork Banner is the only other rock: it is a Goblin anthem that also taps for mana, and its card note says so. Unexpected Windfall and Big Score make Treasure, which does not count as a rock.
- **Tutors:** none.
- **Multi-card board loops:** none. I left out Aggravated Assault because the profile avoids it.
- **Land destruction:** none.
- **Win turn:** turn 8 (untested). This meets the 7-8 target.

## Open items and doubts

- **Signature chance is 19% by turn 3.** deck_check counts only haste enablers that can be paid for by turn 3: Hanweir Battlements and Arena of Glory. Krenko fires the trigger by himself every turn from turn 4 with no help, and that is recorded as the repeatable enabler. The 80% target doesn't fit a commander whose trigger is just "attacks". I left byTurn at the default of 3 instead of moving it to make the number look better.
- **The wipe-answer warnings stand.** U.S.S. Defiant phases out only Krenko, and Mithril Coat and Unstable Molecule Suit protect only him. Red has no team protection at Bracket 2. The Field Orders give the plan for a wipe: phase Krenko out, sacrifice the doomed tokens to Goblin Bombardment, and rebuild.
- **The deck carries many Equipment:** 11 counting Skullclamp and Hexplate Wallbreaker. Krenko can't wear them all, so mana for equip costs may be the bottleneck.
- **Inti stack order:** you choose the order of Inti's attack trigger and Krenko's (both are yours). Inti's ruling says its +1/+1 counter comes from a reflexive trigger made while Inti's trigger resolves. That trigger goes on the stack above Krenko's and resolves first, so Krenko makes one more token. The fresh audit should confirm this.
- **Not done:** no goldfish games and no claims audit. A fresh agent runs the audit.
