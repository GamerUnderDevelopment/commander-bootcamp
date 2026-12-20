# Claims audit: Tetzin, Gnome Champion - Golden Gears (Bracket 2)

Auditor: fresh agent, had not seen the build. Date: 2026-12-18.
Sources: deck.deck.json only, plus the `mtg-deck` tools (card_lookup on all 98
named cards and the 21 considered cards, card_rulings for Tetzin, Corruption of
Towashi, Norn's Inquisitor, Goldbug, Thopter Spy Network, Unstable Glyphbridge,
Eye of Ojer Taq; manual pages rules/wipe-types-and-protection and
drills/mana-base; deck_check).

**Counts: 156 verified, 1 struck, 7 corrected.**

## Verified (156)

- **Card notes (64).** Plan: Tempered Steel, Urza, Master of Etherium, Chief of
  the Foundry, Craterclaw Colossus (haste; on entering, trample and +X/+0, X =
  artifacts), Akroma's Will (both modes with a commander; indestructible does
  not stop exile or sacrifice), Thousand Moons Smithy, Master's Guide-Mural
  (Manufactory: {T} Golem if an artifact entered this turn, Gnomes count),
  Inverted Iceberg, Oteclan Landmark, Dire Flail, Clay-Fired Bricks (Kiln Gnomes
  are an enter trigger, not given by an in-place transform), Thraben Gargoyle,
  Crystal Fragments, Goldbug, Arcee, Ratchet (returns the artifact to the
  battlefield tapped), Toralf's Hammer (recastable {1}{R}, so each recast fires
  Tetzin again), Chrome Host Seedshark's note, Norn's Inquisitor, Marauding
  Dreadship, Sai, Efficient Construction, Third Path Iconoclast, Saheeli.
  Mana: Etherium Sculptor, Enthusiastic Mechanaut, Voyager Quickwelder, Foundry
  Inspector, Chief Engineer, Eye of Ojer Taq (Apex Observatory's type is chosen
  "as it enters" from exiled craft cards: none when flipped in place), Sunbird
  Standard (Effigy */* = colors among crafted cards = 0, dies), Foreboding
  Statue. Card advantage: Everflowing Well, Saheeli's Lattice (Raptor power 0),
  Brass's Tunnel-Grinder, Braided Net, Mysterious Tome, Ballad of the Black
  Flag, Corruption of Towashi (ruling: converting counts as transforming),
  Eyes of Gitaxias, Reckoner Bankbuster, Thopter Spy Network (ruling: at most
  once per combat damage step per player). Interaction: Generous Gift, Chaos
  Warp, Get Lost, Prismari Command, Rip Apart, Sunder the Gateway, Excise the
  Imperfect (Incubator goes to the target's controller), Spring-Loaded
  Sawblades, Lodestone Needle, Clever Concealment, Flawless Maneuver, Boros
  Charm, Idol of the Deep King (Macuahuitl's attach is an enter trigger).
  Lands: Flooded Strand, the three Bridges (artifact, indestructible, enter
  tapped), Raugrin Triome (tapped, cycling {3}), Seat of the Synod, Great
  Furnace, Ancient Den.
- **Synergy points (6).** Tetzin trigger text; craft counts graveyard cards and
  tokens; craft ends the front-face trigger; Colossus transforms in place (not
  entering), so back-face enter triggers do not fire; never flip Sunbird / Eye;
  Gnome, Thopter, Golem, Servo, Soldier tokens are all artifact creatures.
- **Signature enablers (31).** 29 of the 30 listed enablers are double-faced
  artifacts or make an Incubator when they enter/resolve (Incubator tokens are
  transforming double-faced tokens per the Corruption of Towashi / Norn's
  Inquisitor rulings). Both conditionals (Halvar, Toralf: only the Equipment
  face is an artifact) are correct.
- **Engine (6).** Engine description, and roles: cheap double-faced artifacts,
  Incubator makers, Colossus transform targets, anthems/finishers, protection
  by wipe type.
- **Win plan (3).** Primary (Colossus 6/6 vigilance trample, two Gnomes on
  enter and attack, turn 8 marked untested), backup, alternate (Barracks:
  artifact/creature spells cast with its mana make a Gnome Soldier).
- **Field Orders (21).** Sequencing 6/6 (craft is sorcery speed, {4}, six other
  artifacts from permanents and/or graveyard); Never flip 4/4; What to hold 4/4
  (Clever Concealment is the only exile/-X/-X/sacrifice answer: confirmed
  against the wipe-types matrix); Protection vs. wipe type 3/4 (Concealment,
  indestructible trio, Inspirit at 8+); Play around 4/4.
- **Considered and cut (21).** All 21 reasons match card text (e.g. Sunfall
  exiles all creatures and incubates; Phyrexian Awakening {2}{W} incubate 4;
  Tony Stark front face is not an artifact; Golden Guardian 4-mana defender
  needing a fight and death; Cryptolith Fragment enters tapped and drains all
  players; Assimilate Essence incubates only if they pay; Anim Pakal needs
  non-Gnome attackers; Guardian of Faith phases creatures only; Dawn's Truce
  indestructible only with the gift).
- **Structure/template (2).** Slot counts 37/10/10/15/27 confirmed by
  deck_check; four artifact cost reducers is correct; White is the heaviest
  color (about 32 W pips vs 26 U vs 17 R). Mana-advantage history reason
  (double-faced rocks fire Tetzin, Sol Ring exempt) holds.
- **Bracket (2).** No Game Changers; no two-card infinite combos found.

## Struck (1)

1. **Sol Ring note: "speeds Tetzin to turn 2".** Tetzin costs {U}{R}{W}
   (card_lookup): three colored pips. Sol Ring makes {C}{C}, which cannot pay
   any of them, so Sol Ring never casts Tetzin a turn early. It does speed
   craft's {4} and the colorless/generic costs. Keep "nets +1 mana on turn 1;
   helps pay craft's {4}".

## Corrected (7)

1. **Unstable Glyphbridge sparing Tetzin** (Glyphbridge note, winAfterWipe,
   Protection vs. wipe type item, Sunfall cut reason). Glyphbridge spares a
   creature with **power 2 or less**; Tetzin is 2/2 only with no anthem. Under
   Tempered Steel or Urza (+2/+2), Master of Etherium or Chief of the Foundry
   (+1/+1), or Cosmium Kiln, Tetzin's power is 3+ and it cannot be chosen
   (ruling: you must choose a creature with power 2 or less if you can). Also,
   the sparing only applies to your own Glyphbridge, not an opponent's wipe.
   Correct wording: "Choose Tetzin only if its power is 2 or less at
   resolution (no anthems out); after an opponent's wipe, recast Tetzin from
   the command zone."
2. **Halvar, God of Battle // Sword of the Realms note: "Halvar gives equipped
   creatures double strike."** That is the God face, which is not an artifact
   and does not fire Tetzin; if you cast the Sword to fire Tetzin you do not
   get Halvar. Correct wording: "Cast as Sword of the Realms ({1}{W}): +2/+0,
   vigilance, return the creature to hand when it dies. The double-strike God
   face is a separate, non-artifact cast."
3. **Chrome Host Seedshark as a signature enabler.** It is a creature spell
   with no enter trigger; it makes an Incubator only when you later cast a
   noncreature spell. It does not fire Tetzin by itself. Move it to
   conditional ("needs a noncreature spell cast after it"); the signature
   count becomes 29 alone.
4. **Treasure Map: "Mana rock".** Treasure Map has no mana ability: {1},{T}:
   scry 1 and a landmark counter. Mana arrives only after three activations
   (three Treasures, then Treasure Cove {T}: {C}). Correct wording: "Slow
   Treasure maker that fires Tetzin; three activations make three Treasures,
   then Treasure Cove trades Treasures for cards."
5. **Inspirit, Flagship Vessel: "puts +1/+1 or charge counters on an artifact
   each combat".** That is a 1+ station ability: it needs at least one charge
   counter on Inspirit first (Station: tap another creature, sorcery speed).
   The 8+ protection covers only *other* artifacts, not Inspirit itself or
   non-artifact creatures. Correct wording: "Once stationed (1+ charge),
   each combat it puts a +1/+1 counter or two charge counters on another
   artifact; at 8+ other artifacts have hexproof and indestructible."
6. **Engine role "Craft fuel (artifact tokens on cast)" includes Thopter Spy
   Network.** Spy Network makes its Thopter at upkeep (if you control an
   artifact), not on cast. Correct the role to "artifact tokens on cast or
   each upkeep".
7. **Lands history: "untapped duals ... the only tapped lands are the bridges
   and Raugrin Triome".** Shocks enter tapped unless you pay 2 life; checklands
   (Glacial Fortress, Sulfur Falls, Clifftop Retreat) enter tapped without the
   right basic type; fastlands (Seachrome Coast, Spirebluff Canal, Inspiring
   Vantage) enter tapped with three or more other lands. Correct wording:
   "the only lands that always enter tapped are the three Bridges and Raugrin
   Triome; shocks, checks and fastlands are conditionally untapped."

## Profile checklist

| Item | Status |
|---|---|
| No mana rocks that don't assist the plan | **Met.** Sol Ring exempt; Eye of Ojer Taq and Sunbird Standard are double-faced and fire Tetzin (notes say so); Treasure Map also fires Tetzin and draws via Cove. |
| Target win turn 7-8 | **Met** (turn 8, marked untested). |
| Tutors avoided | **Met.** No tutors; Clay-Fired Bricks is a basic-Plains land fetch. |
| Bracket 2 land destruction | **Met.** None in the deck. |
| Multi-card loops that need a board | **Met.** None found (Toralf's Hammer recast and Mysterious Tome flips cost mana each time; Corruption draws once a turn). |
| Mana profile: consistency | **Met.** Shocks, fetches, checks, pains, fastlands, Pathways; the four always-tapped lands each name a job (indestructible artifact for craft; cycling). |
| Export format: archidekt | **Missed / unconfirmed.** Nothing in the deck file records a deck_export run. |

## Bracket findings

- No Game Changers (deck_check raises no Game Changer flag; card_lookup shows
  none).
- No two-card infinite combos found. Checked pairs: Saheeli -2 copies, Urza's
  {6} token copy, Sai's sacrifice-draw, Ratchet's recursion, Toralf's Hammer
  recast, Mysterious Tome + Corruption of Towashi: all finite.
- No land destruction, no extra-turn cards, no mass land denial.
- deck_check still errors on "no claims audit recorded" (this file is the
  audit; record it in the deck) and notes no goldfish game on record.
