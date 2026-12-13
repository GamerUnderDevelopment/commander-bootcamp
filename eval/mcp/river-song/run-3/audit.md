CLAIMS AUDIT: River Song: Spoilers (run-3). Fresh agent; read only the deck file. No files edited.

Verdict: the card notes are almost all accurate. Two claims are struck and thirteen need correcting. The largest are the win-plan kill count (13 triggers is not lethal), an unlisted shroud conflict with the deck's own finishers, and a false "only seven rocks" justification in history.

## 1. STRUCK (false or unconfirmable)

**S1. "about 13 triggers from a 2/2 is 117 damage across the table" as the kill count** (winPlan.primary; synergyPoints[0]). No card.
- The sum is right: 3+4+...+15 = 117.
- It is not a kill: three opponents have 120 life, and the damage cannot be freely distributed.
- Even spread over 13 triggers gives 45 / 34 / 38, so nobody after the first is dead.
- 14 triggers gives 45 / 50 / 38. All three at 40 die on trigger 15 (45 / 50 / 55, 162 total).
- Accurate wording: "about 15 triggers evenly spread, with no multiplier and no other damage".

**S2. "only seven rocks in blue-red also scry, draw or recur a card"** (history, "Template changed"). Attached to the Mana advantage slot count and to Mana Geode.
- The deck's own saved rock query returns 38 cards.
- Qualifying rocks not in the deck include Izzet Locket (sacrifice: draw two), Izzet Cluestone, Letter of Acceptance, Seer's Lantern (repeatable scry 1), Network Terminal, Murmuring Volume and Bonder's Ornament.
- This was the stated reason for cutting Mana advantage to 7, and it undercuts Mana Geode's slot.

## 2. CORRECTED (overstated or missing a condition)

**C1. winPlan.afterWipe: "The deck's own wipes spare River Song: Wave Goodbye..."** (Wave Goodbye)
- Wave Goodbye spares her only if she already has a +1/+1 counter. The card note says this; the after-wipe line does not.
- Slip Out the Back in response gives her one.

**C2. winPlan.afterWipe: "the bounced enabler creatures are recast"** (Chandra's Ignition)
- True only after Wave Goodbye.
- After Chandra's Ignition the enablers are dead, not in hand. Her power in damage hits each other creature, which kills Eager Construct, Myr Custodian, Hired Giant, Krenko's Buzzcrusher, Roaming Throne, Lwaxana Troi, Echo and the rest once her power reaches their toughness.
- Only the noncreature path remains after Ignition.

**C3. Chandra's Ignition with Fiery Emancipation** (Field Orders "What to hold"; Fiery Emancipation note)
- Fiery Emancipation triples damage "to a permanent or player", your own creatures included.
- Solphim and Twinflame Tyrant double only damage to opponents and their permanents.
- So Ignition with Emancipation out triples the damage to your own board.

**C4. Shroud Field Order: "Shroud also stops your own Equipment and Slip Out the Back... move Greaves off first (equip {0})"** (Lightning Greaves, Whispersilk Cloak)
- Incomplete. Shroud also stops Chandra's Ignition (targets a creature you control), The Ozolith's move, Lwaxana Troi, Mithril Coat's enter trigger, U.S.S. Defiant, Talon Gates of Madara, Plaza of Heroes, Ripples' partner Slip Out, Otawara and Sonic Screwdriver's unblockable ability.
- The two backup finishers conflict: with Whispersilk Cloak on her, Chandra's Ignition cannot be cast on her.
- Moving Greaves is sorcery speed and needs another creature to equip. It cannot be done in response to anything.

**C5. Sonic Screwdriver note** (Sonic Screwdriver)
- Every ability also costs {T}. It does one thing a turn and gives no mana that turn.
- Untapping Strionic Resonator costs {1} plus the tap, and Resonator needs {2} again: 3 mana for one extra copy.

**C6. Treasure Map note: "Scry 1 each turn"** (Treasure Map)
- Costs {1}, {T} each time.
- The front face does not tap for mana. Under the Drill 8 definition it is not a rock until it transforms.

**C7. Lwaxana Troi note** (Lwaxana Troi)
- Omits the {2}, {T} activation and that it targets, so it fails against a shrouded River Song.
- It is off the turn she comes down (summoning sick).

**C8. The Ozolith: "moves them back at your combat"** (The Ozolith; afterWipe; Field Orders)
- It is a targeted "may" at the beginning of your combat, all counters or none.
- It needs River Song back on the battlefield and targetable (no Greaves or Cloak).
- Phasing does not trigger it.

**C9. History "Drill 6: lands": "thirteen untapped two-color lands... no land enters tapped without a condition the deck usually meets"**
- Stormcarved Coast is always tapped on turns 1-2.
- Rivendell is tapped before River Song is out, so on turns 1-3.
- Sulfur Falls and Frostboil Snarl need a basic or basic-typed land.
- Spirebluff Canal is tapped from the fourth land on.
- Steam Vents costs 2 life.
- Cascade Bluffs and Riverpyre Verge are not unconditional two-colour sources early.
- "Demolition Field make[s] you search" is wrong: its search is "may".

**C10. Field Orders: Wave Goodbye "Roaming Throne, Solphim and Twinflame Tyrant go back to hand"** (Wave Goodbye)
- Also bounced: Lwaxana Troi (her doubling ends), Echo, Deadeye Navigator, Starfield Vocalist, Cybernetic Specialist, Tomb Trawler.
- Wan Shi Tong is bounced unless he has a counter. Thassa is bounced only when she is a creature.
- U.S.S. Defiant is not a creature below 8 charge counters, so it stays.

**C11. considered: Avengers Disassembled**
- The card is "choose one or both". The 3-damage mode is optional, so "kills a small River Song" is not a cost of the card.
- The valid reason is only that Sundering Eruption does the same swap and doubles as a land.

**C12. considered: Saheeli Rai "works once before she needs two +1s"**
- 3 loyalty, -2 leaves 1. One +1 allows a second -2, which takes her to 0. Two +1s are needed only to keep her alive.

**C13. Hired Giant note "Opponents rarely say no"** versus Field Orders "A player at low life will [decline]" (Hired Giant; win plan)
- Unconfirmable opinion, and it contradicts the Field Order.
- Twelve of the 15 enablers are "may". The mandatory ones are Field of Ruin, Magmatic Hellkite and Ingenious Mastery.
- Once an opponent is within range, the last points must come from those three, Chandra's Ignition or commander damage. The win plan should say so.

## 3. CONFIRMED

**Commander**
- River Song is {1}{U}{R}, 2/2, Human Time Lord Rogue.
- Meet in Reverse applies to every draw (ruling).
- Spoilers fires per opponent per scry, surveil or search: counter first, then damage equal to her power.
- Time Lord is a nameable type (ruling), so Roaming Throne can name Rogue, Human or Time Lord.

**Arithmetic and loops**
- The 117 sum is correct; see S1 for why it is not lethal.
- 21 commander damage needs unblockable; Cloak and Screwdriver both grant it.
- Deadeye Navigator re-pairs after each blink (ruling). Each {1}{U} on Eager Construct or Hired Giant is up to three triggers, limited by mana. No mana-positive partner is in the deck.

**Enablers**
- All 15 enabler texts match their notes, including which are "may".
- Field of Ruin: each player searches, mandatory, and you shuffle too (ruling).
- Magmatic Hellkite: mandatory search.
- Ingenious Mastery: you choose the opponent on resolution (ruling); scry 2 is mandatory and is one trigger.

**Doublers and multipliers**
- Wizard's Staff: equip {3}, since River Song is not a Wizard.
- Roaming Throne, Lwaxana, Strionic Resonator and Echo (creature source) all work on Spoilers.
- Panharmonicon and Starfield Vocalist double the enablers' enter triggers, not Spoilers.
- Solphim (noncombat), Twinflame Tyrant (×2) and Fiery Emancipation (×3) are as stated.
- Commander's Plate gives +3/+3 and protection from white, black and green.

**Protection**
- Each "does not stop" line is right for phasing, Mithril Coat, Plaza of Heroes, Commander's Plate and the five counterspells.
- Talon Gates' {4} ability has no timing restriction.
- Otawara returns her to hand with no commander tax (Field Manual page); her counters are lost.

**After-wipe path**
- It holds with C1 and C2 applied.
- After either wipe, the noncreature enablers stay available: Field of Ruin with Crucible of Worlds, Cleansing Wildfire, Geomancer's Gambit, Price of Freedom, Sundering Eruption, Ingenious Mastery.
- Fiery Emancipation, Conjurer's Closet, Panharmonicon and the equipment stay on the battlefield.

**Bracket 2**
- Game Changers: none. Checked against the live list of 25 in blue-red and colourless.
- Extra turns: none.
- Tutors: none for you. Hired Giant (land) and Boldwyr Heavyweights (creature, onto the battlefield) are searches given to opponents; worth naming at the table.
- Two-card infinites: none found from card text (checked Deadeye, Resonator with Screwdriver, Echo, the blink pieces, Crucible). Commander Spellbook was not consulted, so this is unconfirmed by an external source.
- Mass land denial: no card destroys lands en masse. Krenko's Buzzcrusher takes at most one per player with a basic back; From the Ashes was correctly left out.
- Caution: Crucible of Worlds with Ghost Quarter, Field of Ruin, Demolition Field or Volatile Fault (plus Petrified Field) is a land destruction every turn. Against a player out of basics it is a Strip Mine lock. The Field Order "spread the land swaps" is the only safeguard. Whether the bracket definition tolerates this I could not confirm with the tools.

**Counts and cut reasons**
- 100 cards; slots 37 / 7 / 10 / 15 / 30; 15 basics; 13 two-colour lands; 9 utility lands; 15 enablers.
- All other "considered" reasons match card text.
- Pool counts spot-checked: Meet in Reverse 2, Spoilers 2, tight scry wordings 7, rocks 38.

## 4. PROFILE

**No plain mana rocks: mostly met, one miss.**

| Rock | Note true? | Rule |
|---|---|---|
| Mind Stone | Yes ({1}, {T}, sacrifice: draw) | Met |
| Commander's Sphere | Yes | Met |
| Sonic Screwdriver | Yes, with C5 | Met: feeds the win (unblockable), scry picks the draw |
| Treasure Map | Yes, with C6 | Met: selection, then Treasures and a draw land |
| Vessel of Endless Rest | Yes, if it targets your own graveyard | Marginal: one-shot rebuy unless blinked; "recurs" is not among the profile's three reasons, but it is real card selection here |
| Midnight Clock | Yes; counters tick on every upkeep, so about three rounds in a four-player game | Met |
| Mana Geode | Yes | Missed: a single scry 1 on entering neither draws, triggers River Song nor feeds the win; the note itself calls it first cut |

- Mana Geode's slot justification is S2. Izzet Locket, Letter of Acceptance or Seer's Lantern fit the rule better.
- The profile prefers a cheap creature over a rock. The deck runs no ramp creature, though a query for them was saved.

**Target win turn 7-8: met on paper, unconfirmed.**
- The deck states turn 8, untested.
- It needs about 15 triggers, not 13, across turns 4-8, with opponents accepting "may" effects (C13).
- Plausible with a repeater or multiplier; not demonstrated.

**Tutors avoided: met.**
- No tutor for the player; land searches only.
- Opponents get searches from Hired Giant and Boldwyr Heavyweights.

**Mana profile, consistency: met, with C9.**
- No land always enters tapped; the conditional ones are listed in C9.
- Every utility land names a role.
- No fetchlands, which is reasonable because a shuffle wipes a set-up bottom.

**Export format, archidekt: unconfirmed.** I was not permitted to look for an export, and nothing in the deck file records one.

## 5. WEAK FITS

- **Mana Geode**: see the profile table.
- **"Reliability: value when no opponent scries or searches" role** (Chandra's Ignition, Whispersilk Cloak, Sonic Screwdriver): none gives value without earlier triggers. On a 2/2 they are 2 damage. They are finishers for counters already earned, and the role is in practice unfilled.
- **Whispersilk Cloak and Lightning Greaves**: shroud shuts off the deck's own Ignition, Ozolith, Lwaxana, Staff, Plate and every targeted protection piece (C4). Swiftfoot Boots has none of that conflict.
- **Boldwyr Heavyweights**: hands each opponent their best creature onto the battlefield for three "may" triggers. It is only sound with Wave Goodbye in hand, as its note admits.
- **Wan Shi Tong, Librarian**: pays only on searches, not scries. Eager Construct, Myr Custodian and Ingenious Mastery do nothing for it.
- **Otawara as "Removal"**: it is a bounce, not removal.
- **U.S.S. Defiant**: fine as phasing. Its 5/5 flying body needs 8 charge counters from tapping creatures and will rarely come online.
- **Thassa, Deep-Dwelling**: fine as a repeater. It needs devotion 5 to be a creature, so do not count it as a body.

## 6. Counts

- Cards looked up: 102 (63 commander and nonland deck cards, 24 lands, 15 considered).
- Rulings fetched: 26 cards; 3 returned none (Solphim, Wave Goodbye, Echo).
- Also run: `deck_check`, `get_build_context` step 8, 5 Scryfall searches (Game Changer list, rock query, three pool spot-checks), 2 Field Manual pages (mana-base, wipe-types).
- `deck_check`'s only error is the missing claims audit record, which this report supplies.

File audited: c:\Users\codyl\Projects\commander-bootcamp\eval\mcp\river-song\run-3\river-song.deck.json
