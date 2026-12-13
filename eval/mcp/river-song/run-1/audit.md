CLAIMS AUDIT: River Song: Spoilers (c:\Users\codyl\Projects\commander-bootcamp\eval\mcp\river-song\run-1\river-song.deck.json)

Fresh agent; read only the deck file. No files edited. Nothing in the deck is a rules error that breaks the plan, but one claim is false, about a dozen need a condition or cost added, and three items cannot be confirmed with the tools.

## 1. STRUCK (false or unconfirmable)

1. **"five utility lands already remove lands and an artifact"** and **"three land-swap spells in the Plan pool (Cleansing Wildfire, Geomancer's Gambit, Price of Freedom)"**: history, "Template changed". False as counted.
   - Only four utility lands destroy a land: Field of Ruin, Demolition Field, Ghost Quarter, Volatile Fault.
   - No land destroys an artifact. Otawara returns a nonland permanent to hand; the artifact removal is Price of Freedom, a spell.
   - The Plan pool has four land-swap spells (Sundering Eruption is the fourth) plus two creatures (Magmatic Hellkite, Krenko's Buzzcrusher).
   - No single card is attached, but this is the stated reason for Interaction 15 -> 14.
2. **"turn": 8** (winPlan; deck_check prints "turn 8 (untested)"): unconfirmed. The arithmetic can get there (see Confirmed), but only with Field of Ruin plus a way to reuse it, and the deck has one Field of Ruin and no tutors. The other two forcers an opponent cannot decline (Magmatic Hellkite, Ingenious Mastery) each hit one opponent once.
3. **"no two-card infinite combo found by reading the list"** (Table talk): unconfirmed by tool, as the line itself admits. My own read of all 85 card texts found none: no untap effects, Crucible is capped by land drops, and the copiers each tap.
4. **Bracket 2 "no mass land destruction"**: not a false claim, but unconfirmed as a pass.
   - The deck has 11 land-destruction effects, plus Crucible of Worlds and Petrified Field to reuse them and three copiers.
   - Krenko's Buzzcrusher destroys up to one nonbasic land per player in one trigger (up to three opponents' lands). That is the same effect From the Ashes was cut for ("mass land destruction... even though each land may be replaced by a basic"), at one per player.
   - The tools hold no definition of the Bracket 2 line (Standing Order 6 only says "no mass land destruction"), so the player has to rule on Buzzcrusher and on the Crucible plus Field of Ruin loop.

## 2. CORRECTED (overstated, or missing a condition or cost)

1. **"The deck's two sweepers are chosen to leave River Song"** (afterWipe; history repeats "two sweepers that leave River Song"). There is a third mass-damage effect: Mjölnir's "{2}{R}, Discard this card: It deals 2 damage to each creature", which kills a bare 2/2 River Song. The two named sweepers leave her only on a condition: Wave Goodbye needs a +1/+1 counter on her, and Avengers Disassembled needs toughness 4 or more (or skip its damage mode; it is "choose one or both"). Cards: Mjölnir, Wave Goodbye, Avengers Disassembled.
2. **"Field of Ruin, Magmatic Hellkite and Ingenious Mastery still work"** (What to play around) and **"opponents cannot decline"** (Sequencing). Field of Ruin and Hellkite need a target nonbasic land an opponent controls; with none, they force nothing. Demolition Field and Volatile Fault have the same limit. Cards: Field of Ruin, Magmatic Hellkite.
3. **Field of Ruin note: "each player searches for a basic. Three Spoilers triggers."** Leaves out the cost: the basic enters untapped, so the two opponents who lost nothing each gain a land on every activation (so do you). "Three" assumes three opponents.
4. **Otawara: "She loses her counters and her Equipment stays behind unattached"** (Protection by wipe type). Also true and omitted: her Auras (Curiosity, Ophidian Eye, Aqueous Form) go to the graveyard. The channel costs {3}{U}, less {1} per legendary creature you control ({2}{U} with her out).
5. **Table talk: "the deck swaps nonbasic lands for basics one at a time."** Krenko's Buzzcrusher does up to three at once (one per opponent). Magmatic Hellkite's replacement basic enters tapped with a stun counter. Ghost Quarter, Cleansing Wildfire, Geomancer's Gambit, Sundering Eruption and Avengers Disassembled can hit basic lands too.
6. **Deliberate: "Instant Preordain."** It costs {1}{U}; Preordain costs {U}.
7. **Ophidian Eye: "Curiosity with flash."** It costs {2}{U}; Curiosity costs {U}.
8. **Mind Stone: "sacrifice for a card later."** The draw costs {1}, tap and sacrifice. (Commander's Sphere's "at no mana" is correct.)
9. **Price of Freedom: "destroys an artifact or land."** Only one an opponent controls.
10. **"13 two-color or any-color sources"** (history, lands). Scalding Tarn makes no mana, so 12 lands produce coloured mana. Of those, the Pathway makes one colour per game and Exotic Orchard depends on opponents' lands. **"the check lands"**: there is one check land (Sulfur Falls); Riverpyre Verge is a different condition.
11. **"Hold Hero's Blade until just before her if you can"** (Sequencing). The Blade must already be on the battlefield when she enters, so it is cast on turn 2, which competes with "Turns 1-2: a mana creature or rock". The attach is "you may" and also triggers for any other legendary creature you control.
12. **Wave Goodbye checklist list** ("your own mana creatures, Lwaxana Troi, Echo, Adric and Solphim"). Incomplete: it also returns Roaming Throne, Twinflame Tyrant, Magmatic Hellkite, Hired Giant, Buzzcrusher, Danny Pink, Tandem Lookout, Faerie Mastermind, and Wan Shi Tong if cast for X=0.
13. **Psychogenic Probe "hits you too" list.** Add: Cleansing Wildfire, Geomancer's Gambit, Ghost Quarter, Sundering Eruption or Avengers Disassembled aimed at your own land, and Chaos Warp on your own permanent.
14. **"cheap recasts (3 mana)"** (synergy point). 3 plus {2} per earlier cast from the command zone; the afterWipe text says this correctly.
15. **Curiosity and Ophidian Eye notes say "draw".** Both are "you may draw". Tandem Lookout's is mandatory, as the checklist says.

## 3. CONFIRMED

- **Commander text.** River Song {1}{U}{R}, Human Time Lord Rogue 2/2. Meet in Reverse and Spoilers are as the deck describes; the counter goes on first, so the first trigger from a bare 2/2 deals 3. Ruling: all your draws come from the bottom.
- **Bottom setup.** Preordain and Deliberate (scry 2, then draw) and Serum Visions (draw, then scry 2) work as noted; Aqueous Form is "can't be blocked" plus scry 1 on attack.
- **Trigger doublers.** Wizard's Staff (equip {3}; she is not a Wizard), Roaming Throne (Human, Time Lord or Rogue) and Lwaxana Troi (only while tapped) each add a trigger. Lithoform Engine's ruling confirms they do not apply to a copied trigger.
- **Copiers.** Strionic Resonator copies triggers only; Echo copies abilities from creature sources only (not Field of Ruin); Lithoform Engine, Adric and Peter Parker's Camera (three counters) copy both.
- **Copying Field of Ruin.** The copy resolves first (Lithoform ruling), and if the original's target is gone nobody searches (Field of Ruin ruling). The "pick a different land" order is correct.
- **Damage doublers.** Mjölnir doubles all damage she deals, and she is "worthy" (legendary, red, non-Villain) for equip {1}. Solphim doubles noncombat damage only. Twinflame Tyrant doubles all damage to opponents and their permanents. Neither Solphim nor the Tyrant doubles Avengers Disassembled against your own creatures.
- **Amplifiers.** Blackblade Reforged, Commander's Plate (protection from white, black and green for a blue-red identity), Luxior (each Spoilers counter is +2 power), Hero's Blade +3/+2 and Champion's Helm are all as noted.
- **Forcers.** Mandatory: Field of Ruin, Magmatic Hellkite, Ingenious Mastery (ruling: you choose the opponent on resolution). Every other forcer says "may search". Hired Giant gives any land, untapped.
- **Payoffs.** Wan Shi Tong, Psychogenic Probe, Danny Pink and Tandem Lookout are as noted. The Roaming Throne line is right that Tandem Lookout, Generous Plunderer and Danny Pink are Humans.
- **Win-plan arithmetic.** I assumed three opponents at 40 life, and River Song with Commander's Plate (5 power) and Wizard's Staff.
  - One Field of Ruin gives six triggers, dealing 6, 7, 8, 9, 10 and 11 (51 total).
  - A second gives 12 through 17 (87 more).
  - Split two triggers per opponent per activation, that is 46 to each: all three dead after two activations.
  - Mana fits River Song on turn 3, Plate on 4, Staff on 5, Field plus Crucible on 6, and the replay on 7.
  - With a damage doubler instead (Mjölnir), it takes three activations (totals 54, 60, 66).
  - Backup: 21 commander damage; evasion from Brotherhood Regalia, Aqueous Form, Winged Boots and Sundering Eruption is confirmed.
- **After-wipe path.**
  - Wave Goodbye: she stays with one or more +1/+1 counters; otherwise she returns to hand and recasts with no tax.
  - Avengers Disassembled: 3 damage; she survives at toughness 4 or more, which two counters, Plate (5), Helm (4), Hero's Blade (4) or Blackblade give.
  - Neither touches noncreature permanents, so the Equipment, Crucible, Strionic Resonator, Lithoform Engine, Peter Parker's Camera and Psychogenic Probe stay.
  - Only the Probe does anything without her, so the path is "recast River Song".
- **Protection matrix.** Phasing keeps her counters, Equipment and Auras, and she returns in your untap step (rulings on Slip Out the Back, Talon Gates, U.S.S. Defiant). Talon Gates' {4} ability works from hand at instant speed. Mithril Coat and Plaza of Heroes stop destroy and damage only. Hexproof and ward stop no wipe. The counterspell limits are as stated. Recasting from hand after Otawara pays no tax (Field Manual page).
- **Bracket.** No card is on the Game Changer list (checked against the 25 blue-red-legal Game Changers). No extra-turn cards. No tutors: the only searches of your own are Scalding Tarn (Island or Mountain card), Solemn Simulacrum, Demolition Field and Field of Ruin.
- **Considered and cut.** All 20 reasons match card text, including Kozilek's Command (nine {C} sources counted), Teferi's Puzzle Box and Valakut Awakening with Meet in Reverse, Rings of Brighthearth, Whispersilk Cloak, and the costs of Fiery Emancipation and Gratuitous Violence.
- **Counts.** 100 cards; 38 / 8 / 10 / 14 / 29; 17 basics; six mana creatures and two rocks.

## 4. PROFILE

- **Mana rocks: met by the letter, thin in spirit.** Two rocks, both with notes.
  - Mind Stone: note true apart from the missing {1}. It "draws" only by sacrificing itself; "pays equip costs and the copy abilities" is true of any mana and is not a plan reason.
  - Commander's Sphere: note true. Same one-time draw, at no mana.
  - Neither triggers the commander or feeds the win. Both pass on "it draws"; the player should say whether a one-shot cash-in counts. The other six mana cards are creatures or a Treasure maker, as the profile prefers.
- **Target win turn 7-8: met on paper, unconfirmed.** The deck states turn 8, untested. The best draw kills on turn 7, but it rests on a single Field of Ruin with no tutors.
- **Tutors avoided: met.** No tutors; land searches only.
- **Mana profile (consistency): met, with a caveat.** No land always enters tapped; duals are original, shock, pain, check, fast, Pathway and Verge, with a fetch. The caveat: five lands make only colourless (Field of Ruin, Demolition Field, Ghost Quarter, Volatile Fault, Petrified Field), Talon Gates needs {1} for colour, Plaza of Heroes' colour is restricted, and Scalding Tarn makes none. That is eight of 38 lands not giving free coloured mana in a deck with UU and RR costs.
- **Export format (archidekt): unconfirmed.** The deck file has no record that deck_export ran, and I was barred from reading the folder.
- **Claims audit: this report.** deck_check still shows the "no claims audit recorded" error until it is recorded with deck_plan.

## 5. WEAK FITS

- **Freya Crescent** (Mana advantage): her mana pays only for Equipment spells and equip costs. It cannot cast River Song, which is the reason Palladium Myr was cut.
- **Solemn Simulacrum** (Mana advantage): four mana of ramp for a three-mana commander; it is also a self-search that takes 2 from Psychogenic Probe.
- **Hired Giant** (Forcer): optional, and every opponent who accepts gets any land, untapped.
- **Krenko's Buzzcrusher** (Forcer): optional searches, and the bracket question above.
- **The ten "may search" forcers as a group**: once she is large, they are land destruction that triggers nothing. Only three forcers are mandatory.
- **Swiftfoot Boots and Champion's Helm** in the "Commander protection by wipe type" role: by the deck's own words they stop no wipe. Brotherhood Regalia and Winged Boots are tagged Protection for ward only.
- **Wave Goodbye** (Wipe): returns about 20 of the deck's own creatures.
- **Cleansing Wildfire, Geomancer's Gambit, Price of Freedom** tagged Removal: land removal only (Price of Freedom also hits an artifact).
- **Mind Stone and Commander's Sphere**: see Profile.
- **Faerie Mastermind** (Card advantage): depends on opponents drawing extra; no tie to the engine.

## 6. Counts

- Cards looked up: 105 names (commander, 61 nonland cards, 23 land names, 20 considered).
- Rulings fetched: 28 cards, of which 5 had none (Mjölnir, Solphim, Wave Goodbye, Avengers Disassembled, Echo).
- Also run: get_build_context step 8, deck_check, one Game Changer search, and three Field Manual pages (mana-base, wipe-types-and-protection, commander-tax-and-bounce).
