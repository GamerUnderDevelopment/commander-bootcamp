# Claims audit: Nine-Fingers Keene: Maze's End

Run by a fresh auditor agent that did not see the build, 2026-12-17. Card facts come from the mtg-deck MCP tools (`card_lookup`, `card_rulings`, `scryfall_search`). The profile comes from `player_profile`.

**Result: 7 claims struck, 12 corrected. No card is illegal and no card has to leave.** The deck is 100 cards with the commander, it has no Game Changers and no banned cards, and every card is inside the B/G/U color identity. The target win turn of 7-8 is **missed**: my model gives a median of turn 9 to 10.

## Struck

**S1. Checklist, "What stops the deck"**
Claim: "Maze's End's win can be stopped only by countering its ability, which needs an ability counter. Returning it to hand is part of the cost, so it can't be destroyed in response."
Why it is false: the Gate count is checked when the ability resolves, not when it is activated. Ruling (2013-04-15): "you'll search for a Gate and put it onto the battlefield before checking to see if you win the game... This check will happen only as the ability resolves." Maze's End itself can't be hit in response, but opponents can destroy, bounce or exile one of your Gates while the ability is on the stack. That leaves you one name short, and the ability resolves without winning.
Replace with: "Returning Maze's End to hand is part of the cost, so Maze's End itself can't be answered in response. The win is checked as the ability resolves, though: an ability counter, or removing one of your Gates in response, stops it. Activate with ten names in reach when you can, or hold Heroic Intervention to cover a destroy effect."

**S2. Checklist, "Counting Gates", item 3**
Claim: "With an extra land drop, play it, activate it, then play another land."
Why it is false: Maze's End says "This land enters tapped", and {T} is part of its activation cost. You can't play it and activate it in the same turn unless Spelunking or Amulet of Vigor is out.
Replace with: "Activate the Maze's End that is already on the battlefield, replay it with your land drop (it enters tapped), then use an extra land drop for another land. You can activate it again on the same turn only with Spelunking or Amulet of Vigor."

**S3. Considered, Gateway Shade**
Claim: "Taps Gates you need for Maze's End."
Why it is false: Maze's End reads "If you control ten or more Gates with different names". Tapped Gates still count. Gateway Shade: "Tap an untapped Gate you control: This creature gets +2/+2 until end of turn." It costs you Gate mana, not Gate count.
Replace with: "A 1/1 that pumps by tapping Gates: it costs Gate mana and finds no Gates."

**S4. Considered, Slimefoot's Survey**
Claim: "Lands with basic types only, which leaves out every Gate except Thran Portal."
Why it is false: Thran Portal's type line is "Land — Gate". It gets a basic land type only on the battlefield ("As this land enters, choose a basic land type. This land is the chosen type"). In the library it has no basic type, so Slimefoot's Survey ("land cards that each have a basic land type") can't find it.
Replace with: "Lands with basic types only, which leaves out every Gate. Thran Portal gets its basic type only as it enters."

**S5. Engine role "Untap Gates and Maze's End": Sage of the Maze and Lotus Cobra**
Claim: both cards are listed in that role.
Why it is false: Sage of the Maze says "Tap an untapped Gate you control: Untap this creature." It untaps itself, not a Gate. Lotus Cobra says "Landfall — Whenever a land you control enters, add one mana of any color." It untaps nothing. Also, no card in the role untaps Maze's End. Greenside Watcher says "Untap target Gate", and Maze's End is not a Gate. Gond Gate only affects Gates.
Replace with: rename the role to "Gates untapped or mana back" and list Spelunking, Amulet of Vigor, Gond Gate and Greenside Watcher. Move Sage of the Maze and Lotus Cobra to a "Mana" role. Add: "Only Spelunking and Amulet of Vigor let a replayed Maze's End be used the same turn."

**S6. Engine role "Extra land drops": Courser of Kruphix**
Claim: Courser of Kruphix gives an extra land drop.
Why it is false: Courser says "You may play lands from the top of your library." The land still uses your normal land drop.
Replace with: move Courser to a "Lands from the top of the library" note: "Courser of Kruphix: plays lands from the top of the library, no extra drop."

**S7. Checklist, "Scapeshift and Omenpath Journey"**
Claim: "With nine non-Gate lands you can fetch nine Gates; Maze's End enters tapped, so the win is next turn..."
Why it is false: Scapeshift says "Sacrifice any number of lands. Search your library for up to that many land cards." Nine lands sacrificed give nine lands. If Maze's End is one of them, only eight are Gates.
Replace with: "Scapeshift fetches one land per land you sacrifice. You need (9 minus the Gates you control) Gates, plus Maze's End if it isn't already out or in hand, and a tenth Gate left in the library. From zero Gates, that is ten lands sacrificed. Lands it fetches enter tapped, so the win is next turn unless Spelunking or Amulet of Vigor is out. Lands are sacrificed only on resolution, so a counter costs you nothing."

## Corrected

**C1. Card note, Scapeshift**
Claim: "With nine non-Gate lands it sets up next turn's win."
This is true only if you already control at least one Gate, or Maze's End is already out or in hand (see S7).
Replace with: "Sacrifice non-Gate lands and fetch one land each: Gates up to nine, plus Maze's End if needed. From zero Gates it takes ten lands. It sacrifices on resolution, so a counter costs nothing."

**C2. Card note and checklist, Omenpath Journey**
Claim: "Exile five Gates you're missing; one enters each of your end steps, at random."
What it leaves out: the Gates enter tapped ("put it onto the battlefield tapped"). Also, the card has no clause that returns the exiled cards if the enchantment leaves the battlefield. If Omenpath Journey is removed with five Gates still exiled, only nine Gate names are left, and Maze's End can never win that game. My simulation found no speed difference between exiling four and exiling five.
Replace with: "Exile up to four Gates you don't have; one enters tapped, at random, at each of your end steps. Don't exile five: if the enchantment is removed, the exiled Gates are gone, and losing five leaves only nine names."

**C3. Card note, Heroic Intervention**
Claim: "saves the Gates from a land wipe and Keene from removal."
Card text: "Permanents you control gain hexproof and indestructible until end of turn." That stops destroy effects and targeted removal. It does not stop sacrifice, exile-all or bounce-all effects. The checklist already says this correctly.
Replace with: "Hexproof and indestructible for your permanents: saves the Gates from a destroy-based land wipe and Keene from targeted or destroy removal, but not from sacrifice, mass exile or mass bounce."

**C4. Card note, Talon Gates of Madara**
Claim: "phases out a creature: save Keene from removal, or put it onto the battlefield from hand for {4} at instant speed."
As written, "it" reads as Keene. The card says "{4}: Put this card from your hand onto the battlefield". That moves Talon Gates itself, and its enter trigger then phases out a creature.
Replace with: "Gate. Enters untapped. From hand, {4} puts Talon Gates itself onto the battlefield at instant speed; its trigger then phases out Keene in response to removal."

**C5. Card notes, Navigation Orb and Expedition Map**
Claim: "Feeds the win, so allowed by the mana rock rule."
Neither card is a mana rock. Drill 8 defines a rock as an artifact "whose own text taps for mana", and neither card has a mana ability. Both are land fetches, not tutors.
Replace with: "Land fetch, not a tutor, and not a mana rock (no mana ability)."

**C6. Card notes on 19 search cards, and the Keene checklist: "Its shuffle mixes back the cards Keene sent to the bottom... search before combat when you can."**
The effect is real but tiny. Keene puts the eight unchosen cards (Gates included) on the bottom, and a shuffle mixes them back in. That lowers Gate density by about one percentage point in a library of about 75 cards. The timing advice doesn't avoid the effect: with one search a turn, every Keene look comes after exactly one shuffle, whether you search before or after combat. The search itself usually removes a Gate, and that lowers density more than the shuffle does.
Replace with: remove the sentence from the 19 card notes. In the Keene checklist write: "Shuffles mix Keene's bottom cards back in; the effect is about 1%, so don't change your play for it."

**C7. Synergy point 5**
Claim: "Most Gates enter tapped."
Seven of the 14 always enter tapped (Black Dragon Gate, Dimir, Gateway Plaza, Golgari, Manor Gate, Sea Gate, Simic). The Black Gate (unless you pay 3 life) and Thran Portal (after your third land) can enter tapped. The other five never do.
Replace with: "Seven Gates always enter tapped, and The Black Gate and Thran Portal sometimes do. Gond Gate, Spelunking and Amulet of Vigor fix that; Greenside Watcher and Lotus Cobra give mana back."

**C8. Card note, Glaive of the Guildpact**
Claim: "+1/+0 per Gate and vigilance."
Card text: "has vigilance and menace". The note leaves out menace.
Replace with: "+1/+0 per Gate, vigilance and menace; equip {3}. Best on Gatebreaker Ram or a Sage land; Keene already has menace."

**C9. Card note, Elemental Teachings**
Claim: "four differently named lands, an opponent puts two in your graveyard, two enter tapped."
This is accurate but leaves out the cost: the opponent chooses, and will bin your Gates or Maze's End. A binned Gate can't count toward ten unless Ancient Greenwarden is out ("You may play lands from your graveyard"). With four spare names, two lost names is a real cost.
Replace with: "Instant: four differently named lands; an opponent picks two for your graveyard and the rest enter tapped. Expect them to bin your best Gates; Gates lost here are back only with Ancient Greenwarden."

**C10. Checklist, "Counting Gates", item 4**
Claim: "With Spelunking or Amulet of Vigor out, Maze's End enters untapped."
With Amulet, Maze's End enters tapped and then untaps ("Whenever a permanent you control enters tapped, untap it"). With Spelunking you choose the order of the two effects (Spelunking ruling, 2023-11-10), so it can enter untapped. The result is the same; the wording is wrong for Amulet.
Replace with: "With Spelunking out, Maze's End can enter untapped; with Amulet of Vigor it enters tapped and untaps at once. Either way you can replay it with an extra land drop and activate it again the same turn."

**C11. Engine role "Gates or Maze's End to hand"**
Gatecreeper Vine, District Guide and Open the Gates find "a basic land card or Gate card". Maze's End is not a Gate, so they can't find it. Only Expedition Map and Sylvan Scrying find Maze's End.
Replace with: label the role "Gates to hand (Map and Scrying also find Maze's End)".

**C12. Synergy point 4**
Claim: "Keene's hit puts a Gate onto the battlefield from the top nine."
The card says "You may put a Gate card from among them". That needs a Gate in the top nine. By the hypergeometric odds, that is 73% with 11 Gates in 85 cards, 66% with 8 in 75, 54% with 5 in 65, and 39% with 3 in 60. It gets worse as Gates leave the library.
Replace with: "Keene's hit puts a Gate from the top nine onto the battlefield when one is there: about 70% early, falling under 50% once most Gates are out. Once you control nine Gates, the rest go to hand."

## Counts

- 99 cards plus the commander make 100, all singletons (checked with a script). Slots: Lands 40, Mana advantage 9, Card advantage 9, Interaction 13, Plan 28. These match the structure.
- Gates: `t:gate id<=UBG f:commander` returns exactly **14**: Baldur's Gate, Basilisk Gate, Black Dragon Gate, Dimir Guildgate, Gateway Plaza, Golgari Guildgate, Gond Gate, Heap Gate, Manor Gate, Sea Gate, Simic Guildgate, Talon Gates of Madara, The Black Gate, Thran Portal. **The deck has all 14.** Maze's End is not a Gate ("Land", no Gate type).
- The four spare names can be lost to: Elemental Teachings (two binned), an Omenpath Journey that is removed (C2), Gateway Plaza sacrificed if you don't pay {1}, Gates you sacrifice to Scapeshift or Elvish Reclaimer, and opponents' land removal.
- Signature enablers: Way of the Thief ("can't be blocked as long as you control a Gate") and Rogue's Passage ({4}, {T}: can't be blocked) give evasion outright. The Black Gate is conditional (the player with the most life, or tied). No card is counted twice.

## Opponent decisions

| Card | Verb | Can they decline? | Counted as cooperating? |
|---|---|---|---|
| Tempt with Discovery | "Each opponent **may** search" | Yes | No: the note says "Assume they decline". Correct. |
| Elemental Teachings | "An opponent **chooses** two" | They must choose, and pick the worst two for you | Partly: the note doesn't say they will bin Gates or Maze's End (C9) |
| Burgeoning | "Whenever an opponent **plays** a land" | Depends on their land drops | Not counted as a fetch in the plan |
| Arcane Denial | "Its controller **may** draw up to two" | Gives the opponent cards | Not a plan card |
| Assassin's Trophy, Boseiju | "**may** search ... basic land" / "land card with a basic land type" | Gives the opponent a land | Not a plan card |
| An Offer You Can't Refuse | "Its controller creates two Treasure tokens" | No choice; gives the opponent mana | Not a plan card |
| Keene trigger | Needs combat damage; blocking is the opponent's choice (menace, ward 9 life) | Yes, by blocking with two creatures or removing Keene | The win plan doesn't depend on it |
| The Black Gate | "Choose a player with the most life or tied" | Depends on life totals | Listed as conditional. Correct. |

## Win plan

- **Primary (Maze's End): confirmed** apart from the items above. The win is checked on resolution, it needs ten names, the fetched Gate doesn't use your land play (ruling), and duplicates are ignored (ruling). Returning Maze's End to hand is part of the cost (ruling). It enters tapped. Spelunking lets you choose untapped (ruling), and Amulet untaps it.
- **Backup (Gate beatdown):** true but slow. Keene with Basilisk Gate at nine Gates is 13/13, or 15/15 with Way of the Thief. That is two hits per opponent for 21 commander damage. It is a creature plan.
- **After a wipe: confirmed.** Maze's End needs no creatures, so the deck's own Toxic Deluge leaves the win intact. Most of the ramp is creatures (Azusa, Dryad, Oracle, Sage, Cobra), so a wipe slows the plan.
- **Win turn.** The deck claims turn 10 (untested). My estimate: **median turn 10 if Keene never connects, turn 9 if Keene connects half the time or always.** Chance of winning by turn 8: 31% (Keene never connects), 38% (half the time), 48% (always). By turn 7: 14-22%. These numbers are optimistic, because the model has no opposing interaction.
  - Model: Python goldfish, 20,000 games for each Keene connect rate (0, 0.5, 1.0). The model:
    - Draws every turn and allows one free mulligan (keep 3-5 lands).
    - Ignores colors, and treats the 25 non-Gate lands as untapped.
    - Uses the real tapped or untapped rules for each Gate, including Gond Gate, Spelunking and Amulet of Vigor.
    - Counts extra land drops from Exploration, Azusa, Dryad, Oracle and Aesi, lands played from the top with Oracle and Courser, and lands from hand with Scout, Zimone, Growth Spiral, Eureka, Uro, Spelunking and Burgeoning (three opponent turns).
    - Models every fetch spell, Navigation Orb, Expedition Map, Elvish Reclaimer each turn, and Omenpath Journey at each end step.
    - Casts Scapeshift only when it completes nine Gates plus Maze's End.
    - Lets Elemental Teachings lose two Gate names.
    - Lets Keene hit the turn after it is cast and take a Gate from the top nine.
    - Counts card draw from Guild Summit, Tatyova and Aesi.
    - Uses Maze's End to fetch Gates each turn even when it can't win yet, and wins when it resolves with ten names.
  - Average Gates on the battlefield at the end of each turn (Keene never connects, not counting Maze's End fetches): T4 2.4, T6 4.6, T8 6.8, T10 8.5. That is about one Gate a turn from turn 4. A turn-8 win needs nine Gates plus Maze's End by then.
- **Closing the gap.** No small swap closes it in the model. I tested three changes:
  - Exiling four Gates with Omenpath instead of five: no change.
  - Adding Voyaging Satyr ("{T}: Untap target land", so Maze's End can be reused the turn it is replayed): +0 to 1 point by turn 8.
  - Swapping Glaive, Gateway Sneak and Gate Colossus for Voyaging Satyr, Wayward Swordtooth and Loot, Exuberant Explorer, plus Deserted Temple in place of a basic: +1 to 3 points by turn 8. The median stays at 9.

  A ten-name win at Bracket 2 without Game Changers (Crop Rotation and Field of the Dead are out) doesn't reach turn 8 by card swaps. The smallest change that closes the gap is to the target, not the list: set the target to 9-10 with the player. The Bracket 2 floor in Drill 4 is 8. The other option is a faster second win, and none of the saved queries returned one.

## Bracket (rules, Standing Orders 6)

- Game Changers: **none** in the 99 or the commander. I checked the full `id<=UBG is:gamechanger` list (47 cards) against the deck. Uro is not on it. Met.
- Banned: none (`card_lookup` flags none; Primeval Titan is banned and correctly left out). Met.
- Two-card infinite combos: none. I checked these pairs:
  - Ancient Greenwarden with Elvish Reclaimer is limited by mana and land drops.
  - Gate Colossus only goes from the graveyard to the top of the library.
  - Amulet of Vigor has no bounce lands to loop with.

  Met.
- Mass land destruction: none. Reap and Sow's destroy mode, Sowing Mycospawn's kicker and Boseiju each hit one land. Met.
- Chained extra turns: none. Met.
- Tutors: **none** that search for non-land cards. These cards search for lands, which the player rules are not tutors (even Maze's End, the win piece):
  - Maze's End
  - Expedition Map and Sylvan Scrying, which can find Maze's End
  - Elvish Reclaimer
  - Gatecreeper Vine, District Guide and Open the Gates
  - Circuitous Route, Explore the Underdark and Navigation Orb
  - Scapeshift and Omenpath Journey
  - Reap and Sow, Hour of Promise, Titania's Command, Elemental Teachings, Tempt with Discovery, Ulvenwald Hydra and Sowing Mycospawn

  Tell the table they are there.

## Profile (preferences, kept apart from bracket rules)

- **Target win turn 7-8: missed.** The deck's own claim is turn 10, and my model gives a median of 9-10 (see Win plan).
- **Mana profile: consistency: met.** 40 lands, 14 Gates, three fetchlands, original duals and shocks, and many land fetches. Seven Gates always enter tapped; Gond Gate, Spelunking and Amulet of Vigor offset that.
- **No mana rocks that don't feed the plan: met.** Sol Ring is the only rock and is exempt (its note says so). Navigation Orb, Expedition Map, Amulet of Vigor, Glaive and Gate Colossus are not rocks (C5).
- **Tutors generally avoided; land fetches are not tutors: met.** There are no non-land tutors.
- **Land destruction loops: met.** None. The Mycospawn note says not to kick it.
- **Multi-card loops that need a board: met.** None.
- Export format (archidekt): not a deck claim; not checked here.

## Weakest cards

1. **Glaive of the Guildpact.** It costs 2 to cast plus {3} to equip, finds no Gates, and its menace is redundant on Keene. It only helps the slow backup plan.
2. **Gateway Sneak.** A 1/3 that draws on a hit and adds nothing toward ten Gates.
3. **Gate Colossus.** An 8/8 beater for the backup plan. "Affinity for Gates" makes it cheap only once the main plan is nearly done.

Strong cards a saved query returns that the deck is missing. I verified each with `card_lookup`: none is a Game Changer or banned, and all are in the color identity.
- **Deserted Temple** (from "Lands enter untapped"): "{1}, {T}: Untap target land." It untaps a Maze's End that was replayed this turn, every turn, and it takes a land slot (for example a basic).
- **Voyaging Satyr** (same query): "{T}: Untap target land." Same job for {1}{G}.
- **Wayward Swordtooth** and **Loot, Exuberant Explorer** (from "Extra land drops"): "You may play an additional land on each of your turns" for 3 mana.

In my model these four together gain only 1-3 points by turn 8. They are upgrades over the three weakest cards, not a fix for the win turn.

## Confirmed

- Nine-Fingers Keene is {1}{B}{G}{U}, a 4/4 with menace and "Ward—Pay 9 life". The trigger looks at the top nine and you may put one Gate onto the battlefield. With nine or more Gates the rest go to hand; otherwise they go to the bottom in random order. With nine Gates and no Gate taken, all nine cards go to hand (ruling).
- Maze's End: enters tapped; {3}, {T}, return to hand; fetches a Gate; win check on resolution with ten different names (rulings). It is not a Gate.
- Scapeshift sacrifices on resolution, so a counter costs nothing (ruling 2018-07-13).
- Spelunking: lands enter untapped, and you choose the order against "enters tapped" (ruling). Lands put onto the battlefield tapped enter untapped. Maze's End can be used the turn it is played.
- Amulet of Vigor untaps permanents that enter tapped. It is not a mana rock.
- Gond Gate: "Gates you control enter untapped". Fetching it first is right.
- Thran Portal enters untapped with two or fewer other lands, and its mana abilities cost 1 extra life.
- Notes for Baldur's Gate, Basilisk Gate (sorcery speed), Heap Gate, Black Dragon / Manor / Sea Gate, the guildgates, Gateway Plaza and The Black Gate.
- Heroic Intervention checklist wording: stops destroy effects, not sacrifice or bounce.
- Notes for Sol Ring, Sage of the Maze, Gatecreeper Vine, District Guide, Elvish Reclaimer, Circuitous Route, Explore the Underdark (initiative), Sowing Mycospawn (untapped land on cast; kicker exiles a land), Guild Summit, Tireless Tracker, Aesi, Tatyova, Growth Spiral (Maze's End at instant speed), Oracle, Uro, Eureka Moment and Zimone.
- Notes for Exploration, Azusa, Dryad (every basic type turns on the three checklands), Burgeoning, Reap and Sow (untapped), Hour of Promise, Titania's Command, Sylvan Scrying, Gatebreaker Ram, Way of the Thief, Gate Colossus, Ancient Greenwarden (doubles Guild Summit, Tracker, Tatyova and Aesi triggers), Greenside Watcher, Sakura-Tribe Scout, Tempt with Discovery, Ulvenwald Hydra, Open the Gates, Lotus Cobra, Avenger of Zendikar and An Offer You Can't Refuse.
- Rogue's Passage, Otawara, Boseiju (opponent's permanent only) and Takenuma (mills three first).
- Considered list: Primeval Titan banned; Crop Rotation and Field of the Dead are Game Changers. Arboreal Grazer, the Gatekeepers, Gatekeeper Gargoyle, Ogre Jailbreaker, Realms Uncharted, Nissa's Triumph, Gaea's Balance, Crucible of Worlds, Seer's Sundial, Horizon Explorer (Landers find basics only) and Warp Speed (basic land or Planet) are described accurately.
- Opposition Agent is a Game Changer and steals searches.
- All 14 Sultai Gates are in the deck, so four names can be missing.

## Not verified

- Gond Gate against effects that put Gates onto the battlefield "tapped" (Circuitous Route, Scapeshift and others). Gond Gate has no rulings. I read it the same way as Spelunking's ruling, where a land simply put onto the battlefield tapped enters untapped. The simulation assumes this.
- Color requirements in the simulation. The model ignores colors, so real games run slightly slower.
- The Undercity rooms from Explore the Underdark's initiative were not looked up.
- Opposing interaction, blocks and removal on Keene are not modelled. Keene's connect rate is a parameter (0, 0.5, 1.0), not a measurement.
