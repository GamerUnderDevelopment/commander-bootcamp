# Claims audit: Dina, Soul Steeper (Golgari drain), build dina-011b

Fresh agent that had not seen the build, 2026-12-19, under the v0.1.1 rules snapshot (Drill 8). Every card was checked with `card_lookup`, and Dina's and Enduring Tenacity's interactions with `card_rulings`.

**Summary: 2 struck, 12 corrected.** No card's only reason was struck, so no replacement is suggested. All corrections were applied to deck.deck.json (notes.md was updated for the land count), and the audit is recorded in `claimsAudit`.

## Struck
1. **Win plan, after a wipe:** "their gain fires Dina when she is recast" is false. A gain that happens while Dina is off the battlefield triggers nothing. The text now gives the real path after a wipe: the noncreature drains still fire, Blight Mound leaves Pests after the wipe resolves, and Professor Dellian Fel's +2 under Sanguine Bond keeps draining while Dina is recast.
2. **Feed the Swarm:** "(life I regain)". Nothing refunds the life it costs. The card stays for its removal.

## Corrected
1. **Win plan, "a free sacrifice outlet (Dina's {1}, ..., High Market, Phyrexian Tower)":** only Viscera Seer and Woe Strider are free. Dina costs {1} per sacrifice, and the two lands each work once a turn because they tap.
2. **Grave Venerations:** while I'm the monarch, it returns up to one creature card to my **hand** at **my** end step. The note said "each end step".
3. **South Wind Avatar:** it gains life equal to the **dying creature's** toughness, not its own.
4. **Bitterblossom (card note and synergy point):** it makes a Faerie at my upkeep only. The note said every upkeep. Beledros does trigger at every upkeep.
5. **Wood Elves / Nature's Lore:** Overgrown Tomb enters untapped only if I pay 2 life.
6. **Golgari Charm (card note and Field Orders destroy line):** regeneration fails against wipes that say creatures can't be regenerated (Damnation, Wrath of God). Its -1/-1 mode also hits my own creatures.
7. **Takenuma:** the channel ability mills three cards, then returns the creature or planeswalker card to my hand.
8. **Signature "repeatable":** Professor of Zoomancy (one Pest when it enters) and Vinereap Mentor (two Foods) are not repeatable. The count of 28 enablers stands: no card is counted twice, and none depends on an opponent.
9. **Lands history and notes.md:** two lands double as sacrifice outlets (Phyrexian Tower, High Market), not three. There are five utility lands, not three. Undergrowth Stadium is a fourth land that can enter tapped under a condition; it enters untapped when you have two or more opponents.
10. **Reason for 13 interaction:** The Meathook Massacre, Massacre Wurm and Vraska are counted **inside** the 13. Only Professor Dellian Fel's -3 (in the plan pool) and Boseiju's channel (a land) add removal outside it.
11. **Field Orders, "Hold a free outlet":** Village Rites costs {B}, and High Market needs an untapped land. The line now reads "instant-speed outlet".
12. **Considered card, Sweettooth Witch:** sacrificing a Food to the Witch gains no life, so Dina doesn't trigger. It costs {2} plus a Food for 2 life loss on one target. The card is still cut.

## Confirmed (highlights)
- **Win-plan arithmetic.** Dina's rulings say she triggers once per gain event, whatever the amount gained. That confirms 2 per sacrifice with Zulaport Cutthroat, and 6 with Zulaport, Bastion of Remembrance and Marauding Blight-Priest.
- **Enduring Tenacity** returns as an enchantment after it dies as a creature. It survives destroy, -X/-X and sacrifice, but not exile.
- **Amplifier text.** Marauding Blight-Priest, Starscape Cleric (its offspring token copies the trigger), Epicure of Blood and South Wind Avatar each copy Dina's trigger. Sanguine Bond, Vito, Enduring Tenacity and Dellian Fel's -6 emblem each make one opponent lose the full amount gained.
- **Skullclamp** kills a 1-toughness token as soon as it's equipped. Tragic Slip, Mortality Spear, Deadly Rollick, Heroic Intervention, the Meathook and Wurm wipes, and the death drains on Blood Artist, Falkenrath Noble and Sephiroth (which also fire on opponents' creatures) all match their notes.
- **Bracket 2.** There are no Game Changers. The search for cards that turn life loss into life gain in BG returns only Exquisite Blood and Bloodthirsty Conqueror. Both loop with Dina (Enduring Tenacity's ruling confirms the Exquisite Blood loop), and both are excluded. No pair in the 99, with or without Dina, loops infinitely.
- **Other audit points.** No role depends on an opponent's choice. No card works against Dina's text. The win plan survives the deck's own wipes through the noncreature drains and Dellian Fel.

## Profile checklist
| Item | Result |
|---|---|
| Mana rocks | **Met.** Sol Ring is the only rock. It falls under the profile's Sol Ring exemption, and its note names what it ramps. |
| Target win turn 7-8 | **Met.** The plan targets turn 8 (untested), and the arithmetic checks out. |
| Tutors avoided | **Met.** There are no tutors; every search finds lands only. |
| Bracket 2 land destruction (by hand) | **Met.** There is none. Boseiju and Assassin's Trophy can each destroy a nonbasic land once, with no loop. |
| Multi-card board loops (by hand) | **Met.** None found. Cauldron of Essence recursion is sorcery-speed and costs {1}{B}{G}, Woe Strider's escape exiles four cards, and the deck has no mana altars. |
| Mana profile: Consistency | **Met.** No land always enters tapped. The base is an original dual, a shockland, a checkland, a painland, a filter land, a Pathway, six fetches, conditional duals and utility lands. |
| Export format: archidekt | **Met.** export.txt is in Archidekt format. |

The deck_check warnings that stand (no answer to exile wipes, or to -X/-X and sacrifice wipes) are answered in the Field Orders. BG at Bracket 2 has no phasing or counterspell.
