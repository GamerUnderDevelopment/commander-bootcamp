# Claims audit: River Song: Spoilers (run-2)

Fresh-agent audit, 2026-12-07. Read only `river-song.deck.json`. Sources: `card_lookup`, `card_rulings`, `scryfall_search`, `deck_check`, `get_build_context` step 8, manual pages `drills/mana-base` and `rules/wipe-types-and-protection`. No file other than this report was written.

Overall: the deck's core rules claims hold. Three claims are struck, nineteen are corrected (mostly missing conditions or costs), and no card's reason for being in the deck was struck outright. The profile has one item I could not confirm (export) and two rocks that pass only on the letter of the rule.

## 1. STRUCK (false or cannot be confirmed)

1. **"a poison kill would land under the Bracket 2 floor of turn 8"** (winPlan.alternates, Plan C). No card attached. Nothing in the tools or in Standing Order 6 states a turn floor for Bracket 2; the Standing Order lists only Game Changers, two-card infinites, chained extra turns and mass land destruction. Unconfirmed. The rest of the rejection ("ignores Spoilers") stands on its own.
2. **"Interaction drops by one because two sweepers (Chandra's Ignition, and the finishers Soul's Fire and Crackle with Power as removal) sit in the Plan pool"** (history, the earlier "Template changed" entry). Cards: Chandra's Ignition, Soul's Fire, Crackle with Power. Only one sweeper is named. Soul's Fire hits one target and Crackle with Power hits up to X targets; neither is a sweeper. The later "Template changed" entry words it correctly (Ignition a sweeper, Soul's Fire removal), so this entry is superseded and wrong.
3. **"it costs {C}{C} and the deck has too few colorless sources"** (considered, Kozilek's Command). The cost is right ({X}{C}{C}). The reason does not hold as written: nine cards in the deck tap for {C} (Shivan Reef, Cascade Bluffs, Talon Gates of Madara, Field of Ruin, Demolition Field, Ghost Quarter, Volatile Fault, Mind Stone, H.E.R.B.I.E.). Whether nine is "too few" for a double-colorless cost was not shown. Either give the count and the argument, or re-judge the card: "Target player scries X, then draws a card" is one of the few true forcers.

Not testable with the tools, so neither confirmed nor struck: the build-process claims in history and pool labels ("only 8 mana cards cleared that bar", "each beat the weakest alternative found by the saved queries", the result counts on the saved queries).

## 2. CORRECTED (overstated, or missing a condition or cost)

1. **Win plan, primary: "Each opponent's upkeep adds a counter and deals her power to that player."** Only an opponent who controls a gift triggers it, and only gifts worded "at the beginning of your upkeep" (Geist of the Archives, Think Tank, Mystic Redaction, Essence Anchor). Palantír of Orthanc triggers at its controller's end step; Burning Prophet, Dragon's Rage Channeler and Artificer's Assistant trigger only when their controller casts the right kind of spell. Accurate: "Each upkeep of an opponent who holds an upkeep gift adds a counter and deals her power to that player."
2. **Win plan, backup: "recast her and the triggers resume at once."** Cards: River Song. The triggers resume at the next gift-holder's upkeep, she comes back as a 2/2 with no counters, and each recast from the command zone costs {2} more.
3. **Win plan, backup: "a second River Song from Spark Double or Sakashima carries her own counters."** Both cards must copy a River Song that is on the battlefield when they enter (Spark Double: "a creature or planeswalker you control"; Sakashima: "another creature you control"). Neither helps once River Song is already gone. Rulings: neither copies counters. Spark Double enters with one +1/+1 counter (a 3/3); Sakashima enters as a 2/2 with none.
4. **Spark Double note: "with one extra counter."** Accurate: "enters with one +1/+1 counter; it does not copy River Song's counters" (Spark Double ruling, 2019-05-03).
5. **Win plan, backup: "Crackle with Power finishes players already chipped down."** Cost left out: {X}{X}{X}{R}{R}. X=1 is 5 mana for 5 damage to one target, X=2 is 8 mana for 10 each to two, X=3 is 11 mana. The deck has 37 lands and 8 mana cards.
6. **Chandra's Ignition note: "Kills your own other creatures too"; Field Orders: "It also kills your own other creatures and any creature gifts."** It deals damage equal to River Song's power to each other creature; a creature dies only if that damage reaches its toughness. Worth saying outright: it will normally kill the deck's own amplifier creatures (Roaming Throne 4/4, Twinflame Tyrant 3/5), Bazaar Trader, Tandem Lookout and the mana creatures. Twinflame Tyrant does not double damage to your own creatures; Gratuitous Violence does.
7. **The Emperor of Palamecia note: "Mana creature for noncreature spells: gifts, donors, equipment, protection."** Its mana can be spent "only to cast a noncreature spell". It cannot pay for the creature gifts (Geist of the Archives, Burning Prophet, Dragon's Rage Channeler, Artificer's Assistant), the creature donors (Bazaar Trader, Coveted Falcon, including face down), any equip cost, or any activated ability (Thassa, K-9, Sonic Screwdriver, Talon Gates, Otawara's channel). It casts the Equipment but does not attach it.
8. **Palantír of Orthanc note: "End step scry 2, then a card or damage."** It is loss of life, not damage: "that player loses life equal to the total mana value of those cards" (so no damage doubler applies). The Field Orders line already says "life loss". Also left out: the ability targets an opponent of its controller, so once given away it can be pointed at you, with a growing influence count; and "scry 2" is one scry, so one Spoilers trigger.
9. **Puca's Mischief note: "Each upkeep, may exchange..."** It triggers only at the beginning of your own upkeep. Ruling (2008-05-01): if two legal targets exist you must choose them, though the exchange itself is optional.
10. **Synergy point 4: "Mandatory searches trigger Spoilers too: Field of Ruin (each player searches), Magmatic Hellkite, and the 'may search' land removal (Demolition Field, Ghost Quarter, Volatile Fault, Price of Freedom, Hired Giant)."** The sentence files optional searches under "mandatory". Only Field of Ruin and Magmatic Hellkite force a search. Hired Giant is not removal, and Price of Freedom is not limited to lands. Accurate: "Searches trigger Spoilers too. Forced: Field of Ruin, Magmatic Hellkite. Optional for the opponent: Demolition Field, Ghost Quarter, Volatile Fault, Price of Freedom, Hired Giant."
11. **Engine role "Direct forcers (make opponents scry or search)."** Of the eight, only Field of Ruin, Magmatic Hellkite and Ingenious Mastery force the event. The other five are "may search". The Field Orders say this; the role title does not.
12. **Bracket note: "The deck destroys single nonbasic lands and replaces them with basics (Field of Ruin, Demolition Field, Ghost Quarter, Volatile Fault, Magmatic Hellkite, Price of Freedom)."** Ghost Quarter ("target land") and Price of Freedom ("target artifact or land an opponent controls") can hit basic lands. The replacement is optional for the opponent on four of the six and needs a basic left in their library. Magmatic Hellkite's replacement basic enters tapped with a stun counter; Price of Freedom's enters tapped.
13. **Field Orders, sequencing: the enchantments "need Donate, Harmless Offering, Coveted Falcon, Rules of Acquisition, Role Reversal or Puca's Mischief."** Role Reversal exchanges two permanents that share a permanent type, so it moves Think Tank or Mystic Redaction only if an opponent controls an enchantment to swap for. Puca's Mischief needs an opponent's nonland permanent with equal or lesser mana value (3 or less for those two).
14. **Preordain note: "cards you put on the bottom are the ones you draw."** Preordain draws one card, so you draw one of them: the bottom-most (you choose the order, per the Thassa scry ruling).
15. **Essence Anchor note** (and the "A gift is a real card for the opponent" line). Left out: the opponent also gets "{T}: Create a 2/2 black Zombie Druid creature token", usable on their turn if a card left their graveyard that turn.
16. **Hired Giant note: "Each other player may search for a land. Ramps opponents who accept."** Left out: it is any land card, not a basic, and it enters untapped.
17. **Field Orders, protection: Winged Boots, Brotherhood Regalia, K-9 "stop or tax targeted removal."** Ward only taxes. Only Swiftfoot Boots' hexproof stops. Winged Boots' own note says "Stops targeted removal only"; accurate: "taxes it by {4}". K-9 loses its ward the turn you tap it for the can't-be-blocked ability (text: "As long as K-9 is untapped").
18. **Considered, Uncivil Unrest: "Gratuitous Violence covers River Song with or without counters."** True, but the gap is small: Spoilers puts the counter on before the damage, so River Song has a counter for every Spoilers hit. Both cards cost five mana. The difference only matters for combat damage before her first trigger.
19. **Considered, Case of the Shifting Visage: "an opponent who solves it copies their creature spells."** Nonlegendary creature spells only, and solving needs fifteen or more cards in their graveyard.

## 3. CONFIRMED

- **Commander text.** River Song {1}{U}{R}, 2/2 Human Time Lord Rogue. Meet in Reverse draws from the bottom for every draw (ruling 2023-10-13). Spoilers: the counter comes first, then damage equal to her power, so the first trigger from a 2/2 deals 3. Time Lord is a single creature type and can be named (rulings), so Roaming Throne naming Time Lord works.
- **Control change.** Bazaar Trader's effect has no duration and takes artifacts, creatures and lands only (ruling 2010-03-01), so it cannot give Think Tank or Mystic Redaction. The list of what it can give in the Field Orders is right. "At the beginning of your upkeep" on a gift means its new controller scries or surveils. Donate, Harmless Offering, Wrong Turn, Rules of Acquisition (both modes) and Coveted Falcon ({3} face down, {1}{U} to turn up, one opponent, a card per permanent) read as stated.
- **Legend rule.** Spark Double's copy is not legendary. Sakashima switches the legend rule off for you; if Sakashima leaves, the rule applies again at once (ruling 2020-11-10).
- **Amplifiers stack.** Roaming Throne and Wizard's Staff each add one more trigger (three in total with both), and neither copies the trigger (rulings). Gratuitous Violence doubles all damage from your creatures; Twinflame Tyrant doubles damage to opponents and their permanents; together they multiply by four. Wizard's Staff equips to River Song for {3}; she is not a Wizard.
- **Curiosity effects.** Curiosity and Ophidian Eye trigger on any damage, not only combat (ruling 2011-09-22), and are optional. Tandem Lookout's draw is mandatory.
- **Ingenious Mastery.** For {2}{U} you draw three; you choose the opponent as it resolves (ruling 2021-04-16); they make two Treasures and scry 2.
- **Win-plan arithmetic.** Each trigger deals 2 plus the number of triggers so far, so n triggers deal 2n + n(n+1)/2 in total: quadratic, as the engine line says. Worked goldfish with no opposing interaction: Bazaar Trader turn 2, River Song turn 3, one gift given each turn from turn 4, Roaming Throne turn 6. That deals about 25 to 34 to each of three gift-holders by the end of turn cycle 7, and the table dies during turn cycle 8 with one unblockable attack or Soul's Fire on the last player. Turn 8 is reachable on a near-ideal draw and is marked untested in the file. Only combat damage counts toward 21, as the Field Orders say.
- **After-wipe path, against the deck's own wipes.**
  - Wave Goodbye: River Song stays once she has a counter. Spark Double's copy stays (it enters with a counter). Wan Shi Tong stays if X was 1 or more. Roaming Throne, Twinflame Tyrant, Bazaar Trader, Tandem Lookout, K-9, Coveted Falcon, Magmatic Hellkite, Hired Giant, the mana creatures and a Sakashima copy with no counter go to their owners' hands. Creature gifts under opponents return to your hand, since you own them. Think Tank, Mystic Redaction, Essence Anchor and Palantír of Orthanc are untouched. The path holds.
  - Chandra's Ignition: River Song is the target and takes no damage. Noncreature gifts are untouched. Creature gifts and your own other creatures take her power in damage. The path holds.
- **Opponents' wipes.** Phasing keeps counters and attachments, and she returns at your untap step (rulings on Slip Out the Back, Ripples of Potential, U.S.S. Defiant, Talon Gates). Ripples of Potential needs a counter already on her. Talon Gates' {4} ability has no timing restriction. Otawara's bounce means a recast with no tax but no counters. Counterspell, Negate and An Offer You Can't Refuse read as stated.
- **Bracket 2.**
  - Game Changers: none. No card in the deck carries the flag, and none is on the 25-card list returned by `is:gamechanger id<=ur`.
  - Extra turns: none.
  - Tutors: none for you. The only searches are opponents' land searches.
  - Mass land denial: none. There are six single-target land-destruction effects, none hits more than one land, and there is no land recursion in the list. Tell the table about the six.
  - Two-card infinites: none found by reading card text (Sonic Screwdriver's untap makes no net mana with any rock here; the Curiosity effects have no draw-to-damage partner). Not checked against Commander Spellbook: no web access. That part is unconfirmed.
- **Considered-and-cut reasons that hold.** Eyes Everywhere ({5}{U} exchange can take River Song), Mindwhisker, Eye of Jace, Sphinx of Foresight, Myr Custodian, Eager Construct, Boldwyr Heavyweights, Noble Benefactor, Krenko's Buzzcrusher, Crucible of Worlds, Cleansing Wildfire, Strionic Resonator, Lwaxana Troi, Deepglow Skate, Whispersilk Cloak and Lightning Greaves (shroud does block every card listed), Valakut Awakening, Opt, Mystic Remora, Arcane Signet, Izzet Signet, Arcane Denial, Rapid Hybridization.
- **History.** "Most of the deck costs 1 to 3": 48 of 62 nonland cards. "No land that always enters tapped": true. Bazaar Trader as the cheapest repeatable donor: true among spells in the donor query at mana value 2 or less.

## 4. PROFILE

- **No mana rocks that don't assist the plan.** Three rocks.
  - Sonic Screwdriver: **met.** The note is true ({3},{T}: can't be blocked; {2},{T}: scry 1) and it feeds the win.
  - Commander's Sphere: **met on the letter, marginal.** The note is true (sacrifice, no mana, draw a card). It is a one-time draw on an otherwise plain rock, and the deck names nothing it ramps into.
  - Mind Stone: **met on the letter, marginal.** The note is true ({1},{T}, sacrifice: draw a card). Same reservation.
  - The player should hear that two of the three rocks pass only as "it draws once", which is thin against a rule that prefers a cheap creature. The other five mana cards are creatures.
- **Target win turn 7-8: met as a target.** The deck states turn 8, untested. The arithmetic supports turn 8 on a near-ideal draw with no interaction; expect later in real games.
- **Tutors generally avoided: met.** No tutor in the deck. Hired Giant lets each opponent search for any land.
- **Mana profile, consistency: met, with notes.**
  - No land always enters tapped. Conditionally tapped: Steam Vents (2 life), Sulfur Falls, Training Center, Stormcarved Coast (tapped on turns 1-2), Spirebluff Canal (tapped from the fourth land).
  - No fetchlands, a stated departure from the profile's usual lands; the reason given (shuffling undoes scry-to-bottom) holds.
  - Every utility land names its role.
  - Four lands make only colorless and are sacrificed to do their job (Field of Ruin, Demolition Field, Ghost Quarter, Volatile Fault). About 20 red sources carry Gratuitous Violence's {R}{R}{R}.
  - `deck_check` reports 48% of opening hands with fewer than three lands.
- **Export format, archidekt: unconfirmed.** I was not allowed to look for an export file and the deck file does not record one.
- **Claims audit: missed until this report is recorded.** `deck_check` shows it as its one error.

## 5. WEAK FITS

- **Hired Giant** (Forcer). Optional for opponents, and each one who accepts gets any land untapped. Once River Song is large they decline and it is a 4/4 for four.
- **Demolition Field, Ghost Quarter, Volatile Fault, Price of Freedom** (Forcers). They force nothing; they are land or artifact removal with a possible trigger.
- **Wan Shi Tong, Librarian** (Payoff). Triggers on searches only, not scry or surveil, and the deck has two forced searches. Mostly an X-spell that draws half X.
- **The Emperor of Palamecia** (Mana advantage). Cannot pay for creatures, equip costs or abilities, which covers much of the Plan pool.
- **Commander's Sphere, Mind Stone** (Mana advantage). See Profile.
- **Crackle with Power** (Finisher). Too expensive for this mana to hit more than one or two players.
- **Palantír of Orthanc** (Gift). Hands an opponent a draw-or-drain engine they can aim at you; scry 2 is still one trigger.
- **Burning Prophet, Dragon's Rage Channeler, Artificer's Assistant** (Gifts). The opponent decides how often they trigger, by what they cast. Artificer's Assistant needs historic spells.
- **Wrong Turn** (Donor). One-shot and creatures only, so it moves just the four creature gifts.
- **Role Reversal** (Donor). Needs an opponent's permanent of the same type and hands you something back; closer to removal than donation.
- **Winged Boots** (Evasion). Flying, not unblockable.
- **Roaming Throne, Twinflame Tyrant** (Amplifiers) alongside Chandra's Ignition and Wave Goodbye: the deck's own sweepers remove two of its six amplifiers.

## 6. Counts

- Cards looked up: 110 (River Song, 83 other card names in the deck, 26 in `considered`).
- Rulings fetched: 29 cards. Three had none (Gratuitous Violence, Wave Goodbye, Sonic Screwdriver).
- Other: one Game Changer list search, one donor search, two manual pages.
