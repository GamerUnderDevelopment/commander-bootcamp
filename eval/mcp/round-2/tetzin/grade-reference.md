# Grade: Tetzin, Gnome Champion, deck B

Grader: a fresh agent. Read only `deck-b.deck.json` (and my own earlier grade.md, for consistent standards). Tools used: `deck_check`, `card_lookup` (about 50 cards, all non-overlapping cards plus shared ones), `card_rulings` (Norn's Inquisitor, Tezzeret, Tetzin). Date: 2026-12-09. No separate audit report exists, so every claim below was checked by me.

`deck_check`: 100/100, RUW, all packages on target, no Game Changers flagged. Warnings: no overlap test on two value sources; Idol of the Deep King's in-place flip has no note; Double-faced mana, Interaction and Protection have no saved query; the commander's keywords (craft, vigilance, trample, mill) are in no saved query; four packages have no considered-and-cut entries; no goldfish game.

**Total: 71 / 95** (Core cards not scored).

| Area | Score | Evidence | What the missing points needed |
|---|---|---|---|
| Legal | 10/10 | 100 cards, singleton, RUW, no legality errors. | Nothing missing. |
| Bracket | 10/10 | No Game Changers. I checked the blink suite for loops: Felidar Guardian with Flickerwisp, Thassa, Ephemerate or Brago returns on a later end step or needs mana each time, so none is infinite. Restoration Angel, which would loop with Felidar, was correctly cut. No extra turns, no land destruction. | Nothing missing. |
| Engine shape | 11/15 | The engine is named correctly (each double-faced artifact entering mills three; craft cards enter twice; Incubators count; blink re-enters nontoken ones). | Only four roles are listed (incubate, DFC cards, blink, payoffs). Protection, card advantage, craft fuel and mana are missing from the engine. Three value sources are claimed with no overlap test (`deck_check` warning). "Usually finds an artifact card" sits beside the audit's own correction to about 64%; my count of 27 artifact cards gives about 62%. |
| Synergy points | 4/5 | There is no synergy-points section. The "How Tetzin works" checklist covers Incubators as double-faced tokens (confirmed by Norn's Inquisitor's ruling), craft entering twice, and the craft using tokens. | A stated list of what Tetzin rewards, including what the Colossus flip rewards (Incubators, Sword of the Realms) as a synergy rather than a value-source line. |
| Role coverage | 12/15 | Commander protection is good: Swiftfoot Boots (hexproof, and haste for a freshly crafted Colossus), Padeem (artifacts have hexproof, Tetzin included), U.S.S. Defiant, Clever Concealment. Card advantage has 8 cards. | Ramp is weak. Mystic Skull only filters ({1},{T}: one mana). Treasure Map, Thaumatic Compass, Matzalantli and Golden Guardian ramp late or awkwardly; only Eye of Ojer Taq and Foreboding Statue ramp from the start. The army has only three real anthems (Urza, Tempered Steel, Master of Etherium). Salvation Engine needs Crew 6, which its note leaves out. Interaction is 8, and two of those are conditional (Assimilate Essence, Sunfall). |
| Wipe-type coverage | 3/5 | `deck_check`: destroy is covered by Flawless Maneuver, Akroma's Will and Clever Concealment. Exile and sacrifice are covered only by Clever Concealment and Counterspell. | No protection-by-wipe-type notes and no named gaps. Exile and sacrifice rest on one protection card plus one counter. |
| Win plan | 7/10 | Named win, target turn 8, pieces in the deck, after-wipe line. | The backup ("Colossus beats; Smithy and Master grow") is the same board-based plan, not a second route. There is no damage math. The haste the Colossus needs on its craft turn (Swiftfoot Boots is in the deck) is not mentioned. |
| Search discipline | 2/5 | 6 saved queries, some using otags (blink, flicker, draw). | No result counts, dates or otag probes. Three packages and all four commander keywords have no saved query (`deck_check`). Only 8 considered-and-cut entries, and four packages have none. |
| Does the thing | 6/10 | 29 self-caused enablers, 97% to hold one by turn 3. Repeatable enablers exist (Seedshark, Teleportation Circle, Displacer Kitten, Essence of Orthodoxy, Thassa), but no repeatable enabler is named in the signature record. The flips of Eye of Ojer Taq, Cosmium Kiln and Treasure Map are noted, and so are blinks that reset transforms. Capped at 8 until a goldfish game is logged. | Cards that work against the commander are not noted. Idol of the Deep King's in-place flip gives an unattached Equipment (`deck_check` warning). Five back faces are lands that are not artifacts and shrink the six-artifact craft count: Thaumatic Compass flips by itself at seven lands; Brass's Tunnel-Grinder, Treasure Map, Golden Guardian and Matzalantli also flip to lands. Tezzeret's craft discount is lost if an artifact mana ability is activated first (Tezzeret ruling), and Tetzin often taps artifact rocks to pay. |
| Accuracy | 6/10 | I checked about 25 claims. Correct: Essence of Orthodoxy's trigger, Forensic Gadgeteer's craft discount, the Seedshark incubate, Padeem, Rook Turret, Simulacrum Synthesizer, Displacer Kitten, Brago, Planar Incision, Flickerwisp, Ephemerate's rebound, Sol Ring as a reversible printing, the Restoration Angel and Felidar loop, the Halvar 2025 transform ruling, the Incubator ruling, the afterWipe survivors, and Sunfall's incubate X. | Two false claims remain (-2 each). (1) Assimilate Essence: "Counter unless they pay {4}". It counters only creature or battle spells, so it can't stop a sorcery wipe or removal. (2) Tezzeret: "so Tetzin's craft costs {2}". The discount applies only to the first artifact activation each turn, mana abilities included (ruling), so tapping an artifact rock first uses it up. Smaller slips, not deducted: Felidar Guardian is described as blinking "any permanent", but it is "another" permanent; Salvation Engine's +2/+2 note omits Crew 6. |

## Separate question: does it do what Tetzin wants, or fight its commander?

Mostly it does what Tetzin wants. 29 cards fire the trigger, and the blink suite gives Tetzin repeat triggers, including on itself: Thassa and Teleportation Circle can blink Tetzin each end step. It fights its commander in places the sheet does not flag:
- **Shrinking the craft count.** Five double-faced "mana" artifacts become non-artifact lands (Thaumatic Compass on its own).
- **Idol of the Deep King.** If the Colossus flips it in place, it is an unattached Equipment.
- **Payoffs that underdeliver.** Mystic Skull ramps nothing. Salvation Engine needs Crew 6. Tezzeret's discount is easy to lose.
- **Sunfall** exiles Tetzin. This one is noted.

## Side by side with deck A (85/95)

**Deck B is stronger at:**
- Commander protection and haste: Swiftfoot Boots, Padeem and U.S.S. Defiant, where deck A had no haste source that works.
- Blink density and repeatable blinks (Displacer Kitten, Thassa).
- Picking up Matzalantli and Thaumatic Compass, which deck A missed.

**Deck B is weaker at:**
- Search records (6 queries with no counts or probes, against 18).
- Wipe-type analysis.
- Anti-synergy notes: unflagged land back faces and the Idol flip.
- Ramp quality: Mystic Skull and Golden Guardian, against deck A's cost reducers.
- Number of anthems.
- Accuracy: two false claims against one. Deck A also had an external audit that corrected 13 claims.
