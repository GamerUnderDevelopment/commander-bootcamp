# Claims audit: Tetzin, Gnome Champion

Audited 2026-12-08 by a fresh agent from `tetzin.deck.json` alone. Every card
fact below was checked with `card_lookup` (all 62 nonland cards, the nonbasic
lands, and the 48 considered cards) and `card_rulings` (Tetzin, Unstable
Glyphbridge, Urza's Saga, Ratchet, Sunbird Standard, The Enigma Jewel, Clever
Concealment, Chalice of Life, Dowsing Device, Cryogen Relic). `deck_check`
was run on the file.

**Totals: 4 struck, 12 corrected.**

`deck_check` result: one ERROR (no claims audit recorded, which this report
answers), 100/100 cards, all slot counts on target, colour identity RUW, no
card in the deck is flagged Game Changer.

## Struck

**S1. Urza's Saga card note.**
Claim: "It finds The Enigma Jewel, Oteclan Landmark, Waterlogged Hulk, Thraben Gargoyle or Dire Flail, each a double-faced artifact that fires Tetzin as it enters."
Wrong for four of the five. Urza's Saga ruling (2021-06-18): "you can find only a card with actual mana cost {0} or {1}, not mana value 0 or 1. For example, you couldn't find a card with mana cost {U}". The Enigma Jewel costs {U}, Oteclan Landmark {W}, Waterlogged Hulk {U}, Dire Flail {R}. Only Thraben Gargoyle ({1}) qualifies. The artifact lands have no mana cost and cannot be found either.
Correct statement: chapter III finds Thraben Gargoyle and nothing else in this deck.
This claim was part of the card's reason for its slot, so Drill 8 requires a re-pick decision.

**S2. Field Orders, "Tell the table".**
Claim: "**Tutor:** Urza's Saga, chapter III, finds an artifact with mana cost {0} or {1} (The Enigma Jewel, Oteclan Landmark, Waterlogged Hulk, Thraben Gargoyle, Dire Flail). Thematic: every target is a double-faced artifact."
Same error as S1. The only target is Thraben Gargoyle. "Every target" is one card.

**S3. Considered list, Salvation Engine.**
Claim: "Crew 6 before it does anything."
Wrong. Salvation Engine has a static line, "Other artifact creatures you control get +2/+2", that works without crewing. Only the attack trigger needs crew 6. It was filed under Re-entry and cut, but it is a third +2/+2 anthem for the Token payoffs package (see Template).

**S4. History, "Template changed".**
Claim: "Packages are sized to the cards that exist: Token payoffs stays at 6 and Protection at 5"
The deck's own saved queries contradict it: the anthem and artifact-count query records 60 results and the phasing query 30. Those two packages are short because Interaction took 10 slots and Mana 9, not because the cards do not exist. S3 is a concrete example of an anthem that exists and was left out.

## Corrected

**C1. Win plan, afterWipe.**
Claim: "Cast it while Tetzin is on her front face: she is a 2/2, so she is my chosen survivor"
Overstated. Tetzin is an artifact creature, so every anthem in the deck raises her power above 2: Tempered Steel and Urza, Prince of Kroog (+2/+2), Illustrious Wanderglyph (+2/+2 with the city's blessing), Master of Etherium and Chief of the Foundry (+1/+1), Cosmium Kiln (+1/+1). Sentinel Sarah Lyons is worse: Unstable Glyphbridge is itself an artifact entering under my control, so her "+2/+2 as long as an artifact entered this turn" is on when the Glyphbridge trigger resolves. The same afterWipe text names Tempered Steel as a piece that is on the battlefield after the wipe; with it out Tetzin is a 4/4 and is destroyed.
Correct statement: Tetzin survives only if I control no anthem (and not Sarah Lyons) when the trigger resolves. Otherwise she dies, goes to the command zone and costs {2} more.

**C2. Unstable Glyphbridge card note.**
Claim: "Tetzin's front face survives as my pick, the Colossus does not."
Same correction as C1.

**C3. Field Orders, "What to play around".**
Claim: "I must keep one creature with power 2 or less if I have one; Tetzin's front face is a 2/2."
The first half is right (ruling 2023-11-10: "you must choose a creature with power 2 or less to save if you can"). The second half needs the C1 condition. Also add: I must make the same choice for each opponent, so each opponent keeps a small creature if they have one.

**C4. Win plan, afterWipe.**
Claim: "the artifact creatures it destroys go to my graveyard as craft material"
Only cards do. The Gnomes, Gnome Soldier, Golems, Thopters, Drones and Constructs are tokens and cease to exist. Most of the board this deck builds is tokens, so the wipe leaves far less craft material than the sentence suggests.

**C5. Sunbird Standard card note.**
Claim: "Its own craft {5} exiling colored cards makes a flyer of up to 5/5."
5/5 is the card's ceiling (ruling), not this deck's. Sunbird Effigy counts colours among the exiled cards, and a red-blue-white deck holds three colours. Correct: up to 3/3, and it taps for up to three mana.

**C6. The Mighty Thor, Jane Foster card note.**
Claim: "Draws when an Equipment enters (Dire Flail only)."
A crafted Dire Blunderbuss and a crafted Sovereign's Macuahuitl (back of Idol of the Deep King) also enter as Equipment. Correct: three sources, two of them only by crafting.

**C7. Chalice of Life card note.**
Claim: "Its 1 life a turn also converts Ratchet."
True, but Ratchet returns an "artifact card with mana value less than or equal to the amount of life you gained this turn". On 1 life that is mana value 0 or 1 only: an artifact land, Oteclan Landmark, Waterlogged Hulk, Thraben Gargoyle, Dire Flail or The Enigma Jewel. Ratchet's own lifelink (2 power) and Clay-Fired Bricks (2 life) reach mana value 2. Nothing in the deck reliably gains 3 or more, so Ratchet does not return Chalice of Life, The Everflowing Well, Thousand Moons Smithy or Master's Guide-Mural.

**C8. History, "Drill 6: lands".**
Claim: "none of which has to enter tapped in a multiplayer game except the fastlands late"
Sulfur Falls, Glacial Fortress and Clifftop Retreat each enter "tapped unless you control" one of two basic land types. They enter tapped on turn 1 and whenever my other lands are fastlands, painlands, artifact lands or utility lands. The shocklands enter untapped only for 2 life.

**C9. Counterspell card note.**
Claim: "Counters any spell: the answer to every wipe type, including sacrifice and -X/-X."
It answers a wipe of any type only when the wipe is a spell that can be countered. The Field Orders line already says so ("Does not stop: a wipe from an ability or a land, or a spell that can't be countered"); the card note should match.

**C10. Signature route "Return a double-faced artifact from the graveyard" and engine role "Re-entry: blink, graveyard return, craft-return".**
Claim (route label and its "Artifact recursion" part): "Ratchet, Field Medic // Ratchet, Rescue Racer", "Elder Owyn Lyons", "Buried Ruin", "Academy Ruins".
Only Ratchet returns a card to the battlefield, and Ratchet is already in the list of enablers that work alone, so it is counted twice. Elder Owyn Lyons and Buried Ruin return the card to hand; it fires Tetzin only when I pay to cast it again. Academy Ruins puts it on top of the library; it has to be drawn or milled into hand and then cast. See Signature enablers for the recount.

**C11. Field Orders, "Protection by wipe type".**
Claim: "**Abuelo, Ancestral Echo (blink until the next end step):** in response to a wipe, saves one other creature or artifact of any wipe type."
True of the card, but two limits belong on the line: a Colossus saved this way returns as Tetzin's front face (it was exiled and returns front face up, as the deck says elsewhere), and a token exiled this way does not come back.

**C12. Considered list, Fomori Vault.**
Claim: "A fifth colorless land in a three-color deck"
The deck already runs five lands whose free tap is {C}: Darksteel Citadel, Urza's Saga, Buried Ruin, Academy Ruins and The Mycosynth Gardens. Fomori Vault would be the sixth.

## Claims checked and found correct

Not exhaustive; these are the ones most likely to be doubted.

- "44 artifact cards in the 99" and "about five triggers in six find an artifact": recounted 44; the chance that three cards from a full library hold no artifact is 55/99 x 54/98 x 53/97 = 16.7%.
- "58 other double-faced artifacts in colors, 51 of which enter as an artifact from hand": the saved query returns 59 including Tetzin. Seven cannot enter as an artifact from hand (three Invasions, Poppet Stitcher, two Sidequests, Tony Stark).
- "Never flip Sunbird Standard: Sunbird Effigy is 0/0 with nothing used to craft it and dies." Holds (craft rulings on "used to craft").
- The Enigma Jewel: "{C}{C} pays only for abilities: it covers half of Tetzin's {4} craft cost". Holds; ruling: "Craft abilities are activated abilities."
- Cryogen Relic: "exiling it to pay for craft still draws". Holds on card text ("enters or leaves the battlefield"). Ichor Wellspring does not draw when exiled. Holds.
- Clever Concealment: "Phased-out permanents do not leave and re-enter, so it does not fire Tetzin." Holds (ruling 2023-02-04).
- "Blinking the Colossus returns it as Tetzin's front face", and all seven blink cards can target Tetzin or the Colossus. Holds. Every one of them says "up to one" or "may", so none forces the reset.
- "A craft card that returns transformed ENTERS the battlefield". Holds on the craft reminder text ("Return this card transformed").
- "A flip is not an enter", Treasure Map flipped gives no Treasures, Clay-Fired Bricks flipped gives the +1/+1 only. Hold.
- Chalice of Life "needs 50 life". Holds (ruling: Commander starting life is 40).
- "Aurora is not an artifact." Holds. Follow-on the deck does not state: once flipped, the Colossus can no longer target it, so that flip is one-way. The same is true of Sanctum of the Sun, The Core, Treasure Cove, Gold-Forge Garrison, Geode Grotto and Tecutlan.
- Fastlands "Enters tapped as the fourth land or later." Holds.
- Teferi's Protection is a Game Changer. Confirmed by lookup (the deck's note said it had not looked).
- Primal Amulet: "the deck has nine" instants and sorceries. Recounted nine.

## Win plan against the deck's own wipe

The deck has one wipe, Unstable Glyphbridge, and it fires only when cast.
The named path does survive it: Chalice of Life, Thousand Moons Smithy,
Master's Guide-Mural and Tempered Steel are noncreature permanents and the
wipe destroys only creatures. Two limits:

1. Tetzin herself survives only with no anthem out (C1). If she dies, the
   Colossus needs her recast at {2} more, then {4} and six artifacts.
2. The six artifacts for that craft must come from noncreature artifacts on
   the battlefield and artifact cards in the graveyard; tokens destroyed by
   the wipe leave nothing (C4).

Chalice of Death alone is 5 life a turn at one player, about 24 turns for a
table of three at 40 life. It is a supplement, not a finish.

## Opponent-dependent cards

No card's slot role needs an opponent's consent. The cards whose text
involves an opponent's action or choice:

| Card | Verb quoted | Can the opponent decline? | Does the deck lean on it? |
|---|---|---|---|
| Path to Exile | "Its controller may search their library for a basic land card" | Yes | No. The note says so; correct. |
| Bronze Guardian | "counter it unless that player pays {2}" | Yes, by paying | No. Recorded as a tax, not as wipe protection. |
| Elder Owyn Lyons | "counter it unless that player pays {1}" | Yes, by paying | No. Same. |
| Spring-Loaded Sawblades | "deals 5 damage to target tapped creature an opponent controls" | Partly. An opponent who does not attack or tap offers no target. | Removal role only. Braided Net and Lodestone Needle can tap the creature for me. It fires Tetzin whether or not it has a target. |
| Sandswirl Wanderglyph (back face) | "Whenever an opponent casts a spell during their turn" / "Each opponent who attacked you" | Yes. They can attack first or cast after combat. | No. |
| Cryptolith Fragment (own transform) | "if each player has 10 or less life" | Not a choice, but not in my control | No. The plan flips it with the Colossus. |
| Swords to Plowshares | "Its controller gains life equal to its power" | No | No. |
| Generous Gift | "Its controller creates a 3/3 green Elephant creature token" | No | No. |

## Signature enablers

Ability: "Whenever Tetzin or another double-faced artifact you control
enters, mill three cards. You may put an artifact card from among them into
your hand." Front face only.

**Enablers that work alone: 28. Confirmed.** All 28 are double-faced cards
whose front face is an artifact (8 cheap, 8 flip targets, 5 in Mana, 2 in
Card advantage, 4 in Interaction, Ratchet). Each fires the trigger by
entering; no opponent is involved. Ratchet cast converted with More Than
Meets the Eye also enters as an artifact.

**Blink route: 7. Confirmed.** Tetzin is a legal target for all seven and
her own entry fires the trigger, so the route does not need its second
package. Each is self-caused:

- Abuelo, Ancestral Echo: {1}{W}{U}, repeatable, returns at the next end step.
- Displacer Kitten: needs me to cast a noncreature spell.
- Phelia, Exuberant Shepherd; The Mighty Thor, Jane Foster: need me to attack with them. The trigger is on attack, so a blocker does not stop it.
- Guardian of Ghirapur, Felidar Guardian: once, on entering.
- Scrollshift: once.

**Graveyard route: recorded as 4, recounted as 2.**

- Ratchet is already one of the 28. Counting it here counts it twice. Remove it.
- Academy Ruins puts the card on top of the library. It does not make anything enter. Remove it.
- Elder Owyn Lyons and Buried Ruin return the card to hand. Each buys one more cast of a double-faced artifact, paid for by me, with no opponent involved. Count 2.
- The second package (5 cards) is larger than the first in either count, so the route counts as its recursion cards.

**Recount: 28 + 7 + 2 = 37, not 39.** Still dense: 35 cards fire the trigger
directly. The enabler count is sound; only the bookkeeping is off.

Not listed but real: Urza's Saga chapter III puts Thraben Gargoyle onto the
battlefield, which fires Tetzin. It adds no new enabler (the Gargoyle is
already counted).

## Anti-synergy

Cards and lines that work against Tetzin's own text or the Colossus:

1. **Unstable Glyphbridge against the deck's anthems.** Not noted in the file. See C1. The wipe's stated safety (Tetzin as the survivor) fails whenever the deck's own payoff cards are out, and Sentinel Sarah Lyons is switched on by the Glyphbridge entering.
2. **Tetzin's own craft.** It ends the mill trigger (noted) and exiles six artifacts. Exiling from the battlefield shrinks Master of Etherium, Bronze Guardian, the Gnome Soldier and Construct tokens, Sentinel Sarah Lyons's damage and Braided Quipu's draw. Exiling from the graveyard shrinks The Core (noted) and also works against The Everflowing Well's descend 8, Watertight Gondola's descend 8 and Matzalantli's four-permanent-types condition (not noted).
3. **The seven blink cards against the Colossus.** Noted in the file. All are optional, so this is a play warning, not a forced loss. Abuelo's protection line needs the same warning (C11).
4. **Dowsing Device.** Its transform is mandatory ("Then transform this artifact if you control four or more artifacts") and in this deck comes within a turn or two. Geode Grotto is not an artifact: it stops counting for craft and artifact counts (noted) and the Colossus cannot flip it back. The front face's haste trigger, the one line that would help a Colossus with no haste, is gone by the time the Colossus arrives.
5. **Back faces the Colossus should not flip.** Sunbird Standard (dies), Eye of Ojer Taq, Saheeli's Lattice, The Enigma Jewel, Clay-Fired Bricks, Treasure Map. All noted. The Colossus says "up to one", so nothing is forced. Six of the 27 double-faced artifacts get little or nothing from the commander's back face.
6. **Tetzin's mill against the non-artifact win pieces.** Noted: Tempered Steel, Urza, Prince of Kroog, Sentinel Sarah Lyons and all nine instants are lost if milled, and nothing returns them. 55 of the 99 are not artifacts.
7. **Shuffles against Academy Ruins.** Noted: Clay-Fired Bricks and Urza's Saga chapter III.
8. **Competing craft costs.** Each "craft with artifact" on another card exiles an artifact Tetzin's own craft wants. The Field Orders cover which cards not to exile but not this competition.

## Template

**Value sources: follow from the commander's text.** The three recorded
sources are the three abilities printed on the card: the front-face enter
trigger, craft with six artifacts, and the Colossus's transform-and-tokens
trigger. The "needs" lines are accurate readings.

**Template reason: holds in its main claim, fails in one sentence.** "8x8
chosen because Tetzin has three value sources ... each needing its own
cards" stands, and the pool figures (58 and 51) are confirmed. The sentence
on package sizes is struck (S4).

**Package sizes.**

- Token payoffs 6: short by choice, not by supply. The deck's query shows 60 candidates, and Salvation Engine was cut on a false reason (S3). The win plan depends on "one anthem"; six cards carry it, one of which (Sentinel Sarah Lyons) is conditional and one (Illustrious Wanderglyph) needs ten permanents.
- Protection 5: short by choice. Two of the five (Bronze Guardian, Elder Owyn Lyons) are ward taxes that the deck itself says stop no wipe, so real wipe protection is Clever Concealment, U.S.S. Defiant (one creature) and Flawless Maneuver (creatures, destroy only), plus Counterspell from Interaction.
- Interaction 10 and Mana 9: the recorded reasons hold (four and five double-faced artifacts respectively; counts confirmed).
- The second value source, craft fuel, has no package of its own. It is an engine role of 13 cards spread across other packages and the lands. That is workable, but the reason "each needing its own cards" is not what the deck does.

**Cards that are close to filling a slot.**

- **Sunbird Standard** and **Eye of Ojer Taq** (Mana advantage). Each is a three-mana rock whose only tie to the plan is one Tetzin trigger on entering. Both carry a "do not flip" warning, so they give the Colossus nothing. Sunbird's own craft tops out at 3/3 here (C5). These read as the eighth and ninth cards of a nine-card package.
- **Matzalantli, the Great Door** and **Azor's Gateway** (Flip targets). Their back faces only make large amounts of mana. The win plan's alternates say the big-mana plan was "Considered and not chosen" because it "needs X-cost finishers the deck would have to make room for", yet the Field Orders list Sanctum of the Sun among the best flips. The deck's sinks for that mana are Urza, Prince of Kroog's {6}, Gold-Forge Garrison's {4}, Braided Quipu and craft costs. Matzalantli is the weaker of the two: craft empties the graveyard The Core counts, and it is absent from the deck's own best-flips list.
- **Urza's Saga** (Lands). With S1 struck, its tutor finds one 2/2 defender. It keeps chapter II's Constructs. Re-pick decision needed.
- **Saheeli's Lattice.** The note is honest that it never crafts. It holds its slot as a two-mana enabler that draws; acceptable.
- **Dire Flail.** A one-mana enabler with a weak front face. Acceptable as the cheapest way to fire the trigger; not a Saga target (S1).

## Profile checklist

| Item | Verdict | Why |
|---|---|---|
| No mana rocks that don't otherwise assist the plan | **Met, with a weak pair** | `deck_check` lists 11 because it reads back faces. By the Drill 8 definition (a noncreature artifact whose own text taps for mana) there are four: Cryptolith Fragment, The Enigma Jewel, Eye of Ojer Taq, Sunbird Standard. Foreboding Statue is a creature; Treasure Map makes Treasures; the rest tap for mana only as lands on their back face. Each of the four has a note naming the commander trigger ("fires Tetzin"), which the profile accepts. Cryptolith Fragment also feeds the win and The Enigma Jewel pays for craft. Eye of Ojer Taq and Sunbird Standard meet the letter only: one trigger each, then a plain rock. The profile prefers a cheap creature over a plain rock; the four cost-reducer bodies follow that, these two do not. Tell the player. |
| Target win turn 7-8 | **Missed** | The deck records turn 9, untested, and says so in the win plan. The miss is stated honestly and not rounded down. The count is a rough estimate with no goldfish behind it. |
| Tutors avoided; thematic acceptable | **Met, but the record is wrong** | `deck_check` prints "no tutors in the deck"; that is not right. Urza's Saga chapter III is a tutor and the deck sorts it as thematic. The sorting rests on a false target list (S1, S2). Corrected, it finds exactly one card, Thraben Gargoyle, which is a double-faced artifact, so it is still narrow and on theme. The note and the "Tell the table" line must be rewritten. Clay-Fired Bricks finds a basic Plains: a land search, not a tutor. Correct. No other card in the deck searches a library (Path to Exile's search is the opponent's). |
| Bracket 2 land destruction (not recognized; checked by hand) | **Met** | No repeatable land destruction. Generous Gift can destroy one land once. Buried Ruin sacrifices itself. Nothing loops either. |
| Mana profile: consistency | **Not confirmed** | Checked against card text only; the mana-base page was outside this audit's reading. Facts for the player: 37 lands; five tap only for {C} without help (Darksteel Citadel, Urza's Saga, Buried Ruin, Academy Ruins, The Mycosynth Gardens) in a deck whose commander costs {U}{R}{W}; three checklands and three fastlands can enter tapped (C8); `deck_check` reports 48% of opening hands with fewer than three lands. |
| Export format: archidekt | **Not confirmed** | The deck file holds no record that `deck_export` ran. Drill 9 is still to do. |
| Bracket 2 | **Met as far as checked** | No card in the deck is flagged Game Changer. No extra turns, no mass land destruction. No two-card loop found by reading the blink cards against each other; Commander Spellbook was not checked (no web access), as the deck also says. |

## Other findings

1. **Re-pick decisions owed (Drill 8).** S1/S2: Urza's Saga, whose target list was its reason. C1 to C3: Unstable Glyphbridge, whose safety for Tetzin was part of its reason. C5: Sunbird Standard. S3: Salvation Engine deserves a second look for Token payoffs. Each needs a `claimsAudit.repicked` entry.
2. **"Poor flips" and "Best flips" are sound,** with one addition: flips into a non-artifact back face are one-way (see the Aurora line above). The Field Orders line "The trigger says up to one and can flip a card back" is true only for back faces that are still artifacts (Chalice of Death, Barracks of the Thousand, The Myriad Pools, Master's Manufactory and the other artifact back faces).
3. **Ratchet is close to a one-shot.** It converts on life gain and converts back only when a nontoken artifact of mine goes to the graveyard from the battlefield. Craft exiles, so it does not convert it back.
4. **Goblin Engineer's considered note** says it "Searches the library for any artifact". True, but it puts the card into the graveyard, not the hand. In this deck that is craft fuel and a Ratchet or Buried Ruin target. The tutor verdict stands under the profile; the note should say what the card does.
5. **The win turn is unsupported either way.** "first opponent out on turn 8, the table on turn 9" is labelled a rough count. Nothing in the file shows the count. It should be goldfished before the player is told a number.
6. **`deck_check` readings that are off:** 11 rocks (four by the definition), "no tutors in the deck" (one), 39 enablers (37). None changes a verdict, but the tool output should not be quoted to the player as is.
