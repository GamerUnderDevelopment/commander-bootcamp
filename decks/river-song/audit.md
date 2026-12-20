# Claims audit: River Song: Spoilers

Auditor: a fresh agent that had not seen the build. Date: 2026-12-18.
Sources: `card_lookup` (all 99 cards plus the 27 considered cards), `card_rulings` (River Song, Torbran, Twinflame Tyrant, Ojer Axonil, Ripples of Potential, Coveted Falcon; Mjolnir has no rulings), `scryfall_search`, `deck_check`, `deck_export`. The deck file was not edited.

Odds use a 99-card library, with 13 cards seen by turn 7 on the play and 14 on the draw.

## Struck (false claims)

1. **Synergy point 2: "In my hands first, the same permanent sets up my bottom draws."** This is also in Field Orders, "Play upkeep scry/surveil permanents yourself first: they set up your bottom draws." It is false for the three surveil permanents. Think Tank, Essence Anchor and Eye of Jace each say "surveil 1": you look at the top card and may put it into the graveyard. That never touches the bottom of the library, which is where Meet in Reverse draws from. Only the scry permanents can put the top card on the bottom, where it becomes the next draw: Geist of the Archives, Mystic Redaction, Eyes Everywhere, Thassa and Castle Vantress.
2. **Opponent Scry/Search Makers packageWhy, the template history entry and the pool label: "Only 3 mandatory singles exist in blue-red at Bracket 2."** A search found 4. Kozilek's Command has the mode "Target player scries X, then draws a card", which a targeted opponent cannot decline. It is in the considered list, cut for its {C}{C} cost. Corrected wording: "4 mandatory singles exist (Field of Ruin, Magmatic Hellkite, Ingenious Mastery, Kozilek's Command); Kozilek's Command was cut because only Sol Ring pays {C}{C} on its own."
3. **winAfterWipe: "The deck runs no creature wipe of its own."** Mjolnir, Hammer of Thor has "{2}{R}, Discard this card: It deals 2 damage to each creature." That is an optional small sweeper. Corrected wording: "No full creature wipe. Mjolnir's discard mode deals 2 to each creature: River survives it once she has one counter (3/3), but the 2-toughness creatures die (Tomik, Bazaar Trader, Spock, Tandem Lookout, Ornithopter, Sunset Strikemaster)."

## Corrected (overstated claims, with corrected wording)

1. **Signature enablers and the engine role "Forced single events (no opponent choice)": Field of Ruin and Magmatic Hellkite.** The search itself cannot be declined: Field of Ruin says "Each player searches" and Hellkite says "Its controller searches." Both cards, though, need "target nonbasic land an opponent controls." Without one, Field cannot be activated and Hellkite's trigger has no target. That is something on the opponent's side, so by the deck's own rule these two are conditional. Only Ingenious Mastery is unconditional ("they scry 2", which cannot be declined). Corrected wording: "Unconditional: Ingenious Mastery. Needs an opponent's nonbasic land (almost always present in Commander): Field of Ruin, Magmatic Hellkite." Moving them lowers the counted turn-5 odds from 48%.
2. **Field Orders: "Field of Ruin: Target a nonbasic of the player you most want to hit."** Every player searches, so every opponent takes a trigger whichever land is targeted. The target only decides whose land is destroyed. Corrected: "Target the nonbasic you most want gone; every opponent searches, and is hit, either way."
3. **Repeatable claims for Eye of Jace (signature.repeatable, the engine role, the Opponent Scry/Search Makers role).** Eye of Jace says "Then if there are seven or more cards in your graveyard, sacrifice this artifact." Once a donated Eye's controller has 7 or more cards in their graveyard, it fires one last time and leaves. Corrected: "Eye of Jace repeats only until its controller's graveyard reaches 7 cards."
4. **Ripples of Potential: "Proliferate River, then phase her out: answers every wipe type."** This claim is in the card note, the Protection packageWhy and Field Orders. Ripples can only phase out "permanents you control that had a counter put on them this way." Proliferate adds counters only where counters already exist, so a fresh River with no counters cannot be phased out. Corrected: "Answers every wipe type once River has at least one +1/+1 counter; Slip Out the Back works on a fresh River. While phased out (until your next turn) River misses Spoilers triggers."
5. **Protection packageWhy: "Boots/Greaves/Helm cover spot removal ... Want one by turn 5 in about 80% of games."** Lightning Greaves was cut. With 7 cards, the odds of one by turn 5 are 57-61%, or 63-67% counting Plaza of Heroes. Corrected: "Boots/Helm (hexproof) and Mithril Coat (destroy only) cover spot removal; one by turn 5 in about 60% of games."
6. **Opponent Scry/Search Makers packageWhy: "about 2 seen by turn 7."** The 9 cards (8 plus Field of Ruin) give about 1.2 expected by turn 7. At least one shows up in 73-76% of games, and at least one of the 6 upkeep permanents in 58-61%. Corrected: "about 1 seen by turn 7 (at least one in ~75% of games; an upkeep permanent in ~60%)."
7. **Give-Aways packageWhy: "About 1 seen by turn 7 in roughly 60% of games."** With 5 cards the figure is 51-54%. Corrected: "at least one by turn 7 in about half of games."
8. **Interaction packageWhy: answers "cover any permanent type, including enchantments and artifacts."** By text this holds. But only Chaos Warp ("shuffles it into their library") and Wild Magic Surge ("Destroy target permanent an opponent controls") remove an enchantment for good, and both give the owner a replacement permanent. The other five enchantment answers are bounce: Into the Roil, Petty Theft, Venser, Prismari Charm and Otawara. Corrected: "Permanent enchantment removal: 2 (Chaos Warp, Wild Magic Surge), both of which hand the owner a replacement; 5 more bounce enchantments for tempo."
9. **Mana Advantage packageWhy, "four Treasure/mana engines", and structureWhy, "four Treasure makers".** Smaug (a Treasure every upkeep) and Vivi (mana every turn) repeat. Big Score and Unexpected Windfall make two Treasures once each. Vivi makes no Treasure. Corrected: "two repeatable mana engines (Smaug, Vivi) and two one-shot Treasure spells (Big Score, Unexpected Windfall)."
10. **Wan Shi Tong note: "shares River's trigger."** Wan Shi Tong triggers only on "Whenever an opponent searches their library." It does not trigger on scry or surveil, so donated upkeep permanents and Ingenious Mastery draw nothing from it. Field of Ruin, Magmatic Hellkite and opponents' fetches do. Corrected: "Draws on opponent searches (Field of Ruin, Hellkite, opponents' fetches and tutors), not on scry or surveil."
11. **winAfterWipe: "donated enchantments ... keep triggering from the opponents' side."** Their upkeep scry or surveil keeps happening, but Spoilers is River's ability, so nothing happens while River is in the graveyard or command zone. Corrected: "the donated enchantments keep forcing scry/surveil, which pays off again as soon as River is recast."
12. **Geist of the Archives note: "Bazaar Trader and Wrong Turn-style effects can give it away."** The deck has no Wrong Turn-style effect, since Wrong Turn was cut. Note also that donating Geist hands an opponent a 0/4 defender blocker, which River gets past only through Thassa or Regalia. Corrected: "Creature (and artifact-free) donate target for Bazaar Trader; gives the opponent a 0/4 blocker."
13. **signature.repeatable: "Bazaar Trader re-donates an artifact or creature each turn."** It gives away a different artifact, creature or land you control each turn. It cannot take back what it gave. Corrected: "Bazaar Trader donates one more artifact or creature each turn."
14. **Considered list, Krenko's Buzzcrusher: "it also destroys your own nonbasic."** The card says "for each player, destroy up to one nonbasic land that player controls." You may choose none of your own. The cut is still right, on "may search" alone.
15. **Considered list, Thor, Asgard's Avenger: "Only +1; Tomik gives +1 for 2 mana."** Tomik adds +1 to noncombat damage only. Thor adds +1 to combat damage too and is a 4/4 flier. The cut is defensible on mana cost, but the two cards are not equivalent.
16. **Backup plan: fliers "amplified by Torbran."** Torbran applies to red sources only, so it does not apply to Wan Shi Tong (blue). Twinflame Tyrant and Fiery Emancipation do apply to all four fliers.

## Confirmed (brief)

**Damage**
- Spoilers damage is dealt by River, a red source you control. Torbran (+2, combat and noncombat), Mechanized Warfare (+1, "red or artifact source"), Twinflame Tyrant (x2) and Fiery Emancipation (x3) all apply to Spoilers damage and to combat damage. Solphim (x2), Tomik (+1) and Ojer Axonil apply to noncombat damage only, which covers Spoilers but not combat.
- Mjolnir's "Double all damage equipped creature would deal" doubles Spoilers and combat damage. River is legendary, red (U/R), a Human Time Lord Rogue and not a Villain, so "Equip worthy {1}" applies.
- Who orders replacement effects: the Torbran, Twinflame and Ojer rulings say the player being dealt damage orders them. The Field Orders line "Opponents order damage replacements ... count the lower total" is correct: with Torbran and Mjolnir the opponent picks 2P+2.
- Ojer Axonil: a power-3 Spoilers hit becomes 4. With Torbran out, the opponent can order Torbran first (3+2=5, no longer under 4), so Ojer adds nothing.
- Champion's Helm (+2/+2, hexproof on a legendary), Combat Research (+1/+1, ward {1}, draw on combat damage), Experimental Augury and Tezzeret's Gambit (proliferate), and Slip Out the Back (+1/+1 counter, phase out).

**Opponent-dependent roles: the verb, and whether the opponent can decline**
- Think Tank "surveil 1", Essence Anchor "surveil 1", Eye of Jace "surveil 1", Geist "scry 1", Mystic Redaction "scry 1", Eyes Everywhere "scry 1": each says "At the beginning of your upkeep", which is mandatory for its controller. The opponent cannot decline.
- Field of Ruin "Each player searches", Magmatic Hellkite "Its controller searches" and Ingenious Mastery "they scry 2": the opponent cannot decline. Field and Hellkite need a target, see Corrected 1.
- Give-aways, all outright with no opponent consent: Donate "Target player gains control", Harmless Offering "Target opponent gains control", Bazaar Trader (artifact, creature or land only), Rules of Acquisition 98th Rule ("If they do" is not a choice for them), and Coveted Falcon (must be cast face down for {3}, then turned up for {1}{U}).
- Ward on Regalia and Combat Research is a tax the opponent can pay, which the deck file states correctly.

**Signature recount**
- Enablers (Field of Ruin, Hellkite, Ingenious Mastery): see Corrected 1.
- Route: 5 permanents and 5 give-aways. Every give-away is outright and none is an exchange. No card is counted twice, and the enablers do not overlap the route.
- Eyes Everywhere is listed as conditional and counted nowhere. That is conservative, since donating it works like Think Tank. Its exchange "{5}{U}: Exchange control of this enchantment and target nonland permanent" does need an opponent's permanent.
- The 48% turn-5 figure reproduces on the draw (44% on the play).
- Bazaar Trader cannot give Think Tank or Mystic Redaction (enchantments), as Field Orders says.

**Package sizes against slot counts**
- All match: Scry/Search Makers 8 (6 upkeep permanents, Hellkite, Mastery), Give-Aways 5, Damage Amplifiers 8, Bottom-Stackers 6, Card Advantage 8, Mana Advantage 7, Interaction 13, Protection 7, Lands 37 (16 nonbasic, 11 Island, 10 Mountain). Total 99 plus the commander.
- Damage Amplifiers "one by turn 6 in ~70%": 66-69%, confirmed.
- Bottom-Stackers "control of the next 2-4 draws": confirmed.
- Give-Aways "16 donate-tagged" is confirmed. "Every outright give-away in blue-red" holds: the rest of the pool gives only itself (Humble Defector, the Jinxed cards, Avarice Amulet, Chaos Lord), gives everything (Sky Swallower), is temporary (Domineering Will, Assault Suit), is optional (Stardew Valley), or is creature-only (Wrong Turn).
- Not verified: "33 one-sided amplifiers" and "0% overlap between value-source queries".

**Card notes confirmed**
- Bottom-stackers: Impulse, Stock Up, Experimental Augury, Supreme Will, Prophetic Bolt, Spock, Fathom Trawl and Castle Vantress.
- Card draw: Curiosity and Ophidian Eye ("you may draw"), and Tandem Lookout (soulbond, draws on damage to an opponent).
- Thassa ({1}{U} unblockable, and its scry is a real bottom-setter), Brotherhood Regalia (ward {2}, unblockable, equip legendary {1}), Mithril Coat (flash, attaches to a legendary on entering, indestructible), Swiftfoot Boots, and Plaza of Heroes.
- Sol Ring turn-2 River, Ornithopter, Sunset Strikemaster, Smaug.
- Field of Ruin and Scalding Tarn shuffle the library.
- Field Orders "Watch out" items: the donated Eye of Jace hits you for 2, and do not donate Thassa.

**Considered-and-cut reasons confirmed against text**
- Arjun and Mindmoil (a no-op under Meet in Reverse), Tomorrow, Cleansing Wildfire, Ghost Quarter and Volatile Fault ("may search"), Kozilek's Command (cost), Mindwhisker (threshold gives your creatures -1/-0 in an opponent's hands), Sphinx of Foresight, Case of the Shifting Visage, Wrong Turn, Stardew Valley, Sky Swallower.
- Dictate of the Twin Gods and Furnace of Rath (symmetric), Hawkeye, Coastal Piracy, Teferi's Veil (phased out during opponents' turns), Professional Face-Breaker, Arcane Signet, Reality Shift, Resculpt, Cryptic Command, Mana Leak, Lightning Greaves (shroud blocks your own Auras and equip).

**Cards that work against River Song (Meet in Reverse draws from the bottom)**
- Only Scalding Tarn and Field of Ruin. They shuffle away a stacked bottom, and the deck file flags both.
- The surveil permanents and Prismari Charm's surveil are neutral, not harmful: they touch only the top.
- A donated Mystic Redaction mills you from the top, which is harmless.
- Fact or Fiction and other top-reveal effects are neutral.
- No card in the 99 conflicts with the commander's text beyond the two shufflers.

**Win plan against the deck's own wipes**
- The primary plan (River with counters and evasion) survives Mjolnir's 2-damage sweeper once River is 3/3. That sweeper is the deck's only creature sweeper.

**Tool note for the maintainer**
- `deck_check` reports "no phasing in the deck" although Ripples of Potential and Slip Out the Back both phase River out. The text parser missed "phase out" / "phases out".

## Bracket findings (Bracket 2)

- **Game Changers:** none. `deck_check` flagged none.
- **Two-card infinite combos:** none found. The pairs checked were Vivi with spells, Bazaar Trader with Coveted Falcon (take back and re-donate, at most once a turn) and the damage doublers. None of them loops.
- **Mass land destruction:** none. Field of Ruin (single use, sacrificed) and Magmatic Hellkite (one enters-the-battlefield trigger) each destroy one nonbasic and give a basic back.
- **Chained extra turns:** none.
- Bracket 2: **met**.

## Profile checklist

- **No plain mana rocks except Sol Ring: met.** Sol Ring is the only rock. Ornithopter of Paradise is an artifact creature, a flying mana creature. Arcane Signet was cut for this rule.
- **Target win turn 7-8: missed.** The deck states turn 9, untested. The alternates name the smallest change: two more 2-mana mana creatures (cut Fact or Fiction and Pongify). The player chooses.
- **Tutors avoided except thematic: met.** The deck has no tutors. Scalding Tarn is a land fetch.
- **Do not lean on repeatable land destruction: met.** Field of Ruin and Hellkite are one-shots, and the deck has nothing that recurs them (no Crucible-style effect).
- **Avoid multi-card board loops: met.** None found.
- **Consistency mana base: met.** The deck runs 37 lands, mostly untapped duals (Volcanic Island, Steam Vents, Spirebluff, Riverglide, Fiery Islet, Shivan Reef, Riverpyre Verge, Cascade Bluffs) and a single fetch. Minor caveats: Castle Vantress and Sulfur Falls enter untapped only if you control an Island or Mountain; Exotic Orchard depends on the opponents' lands; Torbran needs RRR, against 10 Mountains plus the duals.
- **Archidekt export: met.** `deck_export` (archidekt) ran cleanly, with categories and the maybeboard (Lightning Greaves).
