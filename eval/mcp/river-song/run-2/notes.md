# River Song, Bracket 2: build notes (run 2)

Date: 2026-12-07. Deck file: `river-song.deck.json`. Briefing: `river-song.html`.
Status: Drills 1-9 done. The fresh-agent claims audit (`audit.md`) is recorded, `deck_check` shows no errors or warnings, and the export is in `river-song.archidekt.txt`. The sections below describe the build as it stood before the audit; "After the audit" at the end lists what changed (four swaps, and Palantír of Orthanc is no longer treated as a gift).

## Commander

River Song, {1}{U}{R}, Legendary Creature, Human Time Lord Rogue, 2/2. Identity blue-red. Only one card has this name, so there was no choice to make.

- Meet in Reverse: you draw cards from the bottom of your library rather than the top.
- Spoilers: whenever an opponent scries, surveils, or searches their library, put a +1/+1 counter on River Song, then she deals damage equal to her power to that player.

## Engine

No engine page fits (the only one, exponential spread, needs a created permanent that carries the trigger). Shape, in one sentence: one commander trigger that opponents' actions fire and that grows by a counter each time, so the deck's job is to force the triggering event on opponents.

Almost no blue-red card makes an opponent scry or search outright (7 cards word an opponent's scry; 20 word another player's search, mostly land destruction with an optional basic). So the engine is built from two halves:

- Gifts: permanents that make their controller scry or surveil every turn (Geist of the Archives, Think Tank, Mystic Redaction, Essence Anchor, Burning Prophet, Dragon's Rage Channeler, Artificer's Assistant, Palantír of Orthanc).
- Donors: cards that hand a gift to an opponent (Bazaar Trader, Donate, Harmless Offering, Coveted Falcon, Rules of Acquisition, Role Reversal, Puca's Mischief, Wrong Turn).

The gifts are not dead before they are given: with Meet in Reverse, a card you scry to the bottom is your next draw, so each upkeep scry is card choice for you.

Other roles: direct forcers (Field of Ruin, Magmatic Hellkite, Ingenious Mastery, plus optional-search land removal), amplifiers (Roaming Throne, Wizard's Staff, Spark Double, Sakashima of a Thousand Faces, Gratuitous Violence, Twinflame Tyrant), payoffs on the same damage (Curiosity, Ophidian Eye, Tandem Lookout, Wan Shi Tong), evasion, protection that keeps the counters (phasing), finishers.

Event chain for Spoilers:

| Step | Event | Role | Cards |
|---|---|---|---|
| A gift reaches an opponent | control change | enabler | Bazaar Trader, Donate, Coveted Falcon |
| Opponent's upkeep or spell | they scry or surveil | enabler, repeats every turn | Geist of the Archives, Think Tank, Burning Prophet |
| Opponent searches | forced or optional search | enabler | Field of Ruin, Magmatic Hellkite |
| Opponents search by themselves | their own fetches and tutors | reliability | Wan Shi Tong also pays here |
| Trigger | counter, then damage | payoff | River Song |
| Trigger count | additional triggers | amplifier | Roaming Throne, Wizard's Staff |
| Damage | doubled | amplifier | Gratuitous Violence, Twinflame Tyrant |
| Damage to an opponent | draw | payoff | Curiosity, Ophidian Eye, Tandem Lookout |
| Large River Song | unblockable attacks, power to damage | finisher | Brotherhood Regalia, Chandra's Ignition, Soul's Fire |

## Win plan

Primary: River Song in play, two or three gifts under opponents' control, one amplifier. Each opponent's upkeep adds a counter and deals her power to that player. She finishes with unblockable attacks; Chandra's Ignition or Soul's Fire turns her power into the last points.

Backup: gifts stay with opponents when River Song dies, so a recast resumes at once; a second River Song (Spark Double, Sakashima); Wan Shi Tong; Crackle with Power.

After a wipe: the deck's own sweepers (Wave Goodbye, Chandra's Ignition) leave River Song in play once she has a counter. Against opponents' wipes, the noncreature gifts (Think Tank, Mystic Redaction, Essence Anchor, Palantír of Orthanc) keep working and Crackle with Power needs no creature.

Target: turn 8 (untested). Bracket 2 floor is 8; the profile asks for 7-8. My own estimate is that three opponents at 40 life is a lot of damage for this engine, and turn 9-10 is likely in many games. Nothing has been goldfished.

Two plans looked at and rejected: replaying Field of Ruin every turn with land recursion (repeated land destruction, above Bracket 2 in spirit), and a pump or infect voltron build (ignores Spoilers; a poison kill would come in under the floor).

## Template

Default template, one Plan pool, because the deck has one engine. Numbers moved from 38 / 10 / 10 / 15 / 26 to 37 lands / 8 mana / 10 card advantage / 14 interaction / 30 plan.

- Lands 37, mana 8: commander costs 3 and most of the deck costs 1-3. The profile bars plain rocks, and only 8 mana cards cleared that bar (5 mana creatures, 3 rocks that draw or feed the win).
- Interaction 14: Chandra's Ignition and Soul's Fire are interaction that sits in Plan.
- Plan 30: the engine needs a gift and a donor together, plus an amplifier, so the pool needs redundancy.

Mana profile: Consistency (from the player profile). No land always enters tapped. No fetchlands, on purpose: a shuffle undoes cards scried to the bottom. Blue sources 25, red 20; the nonland cards are blue-heavy.

## Queries run (base filter `id<=ur f:commander -is:gamechanger`)

| Purpose | Query (short form) | Results |
|---|---|---|
| Commander keywords | `keyword/o:"meet in reverse"` or `"spoilers"` | 1 |
| Opponent scry/surveil, subject-restricted | player/opponent phrases with `o:scry` or `o:surveil` | 55, mostly noise |
| Opponent scry/surveil, by wording | `o:"scries"`, `o:"may scry"`, `o:"they scry"` and similar | 7 |
| Another player searches, subject-restricted | player phrases with `o:"search their library"` | 19 |
| Another player searches, by wording | `o:"searches their library"` and variants | 20 |
| Donors by wording | `o:"gains control of"` with `o:"you control"` | 13 |
| Donors by tag | `otag:donate or otag:gives-control or otag:give-control` | 16 |
| Gifts | noninstant permanents with a recurring trigger and scry/surveil | 55 |
| Exchange control | `o:"exchange control"` | 30 |
| Trigger doublers | `o:"triggers an additional time"` or copy triggered ability | 26 |
| Damage doublers | `otag:damage-doubler` | 32 |
| Clones past the legend rule | `otag:clone` with `o:"isn't legendary"` or `o:"legend rule"`, mv<=5 | 3 |
| Counter doublers | additional/doubled +1/+1 counter phrases | 23 |
| Bottom of library | `o:"bottom of your library"` with hand/graveyard phrases | 26 |
| Evasion and protection attachments | equipment/aura mv<=3, can't be blocked/hexproof/shroud/ward | 68 |
| Phasing | `otag:phasing` | 42 (40 shown) |
| Finishers | `o:"deals damage equal to its power to"`, double power, mv<=5 | 71 (50 read) |
| Mana | `otag:ramp mv<=3`, creatures or rocks with a second job | 293 (90 read) |
| Scry-then-draw spells | instants/sorceries mv<=4 with scry and draw | 28 |
| Draw engines | `otag:card-advantage` permanents mv<=4 | 451 (70 read) |
| Counterspells | `otag:counterspell mv<=3 t:instant` | 244 (45 read) |
| Removal | `otag:removal mv<=4` | 744 (60 read) |
| Wipes | `otag:board-wipe mv<=6`, one-sided or bounce | 233 (50 read) |
| Lands | untapped blue-red or any-color lands | 97 (70 read) |

Tag probes (2026-12-07): `!"Gratuitous Violence" otag:damage-doubler` returned it (so did `otag:damage-multiplier`); `!"Spark Double" otag:clone` returned it; `!"Spark Double" otag:legend-rule-bypass` returned nothing; `!"Donate" otag:donate` returned it; `!"Whispersilk Cloak" otag:gives-evasion` returned it. `otag:phasing`, `ramp`, `removal`, `board-wipe` are from the tag registry.

## Main cuts and why

- Eyes Everywhere: once an opponent holds it, they can pay {5}{U} to exchange it for River Song.
- Mindwhisker: given away, its threshold clause gives River Song -1/-0.
- Eye of Jace: sacrifices itself and then damages its controller's opponents, you included.
- Valakut Awakening: with Meet in Reverse you draw back the cards you just put on the bottom.
- Whispersilk Cloak, Lightning Greaves: shroud stops the deck's own Curiosity, Slip Out the Back, Soul's Fire, Chandra's Ignition, Thassa and K-9 from targeting River Song.
- Myr Custodian, Eager Construct: opponents "may" scry and will decline.
- Boldwyr Heavyweights, Noble Benefactor: three triggers, but one hands out free creatures and the other is a tutor for the whole table.
- Crucible of Worlds, Krenko's Buzzcrusher: land destruction on repeat or three lands at once; too close to mass land destruction for Bracket 2.
- Kozilek's Command: a real "target player scries X", but {C}{C}.
- Arcane Signet, Izzet Signet: plain rocks, barred by the profile.
- Strionic Resonator, Lwaxana Troi, Deepglow Skate, Uncivil Unrest: weaker than the amplifiers kept.

The full list (26 cards) is in the deck file under considered.

## Assumptions (decisions the Standing Orders say to put to the player)

1. Bracket 2: stated by the player. No budget given; with the Consistency mana profile I assumed no budget cap (Volcanic Island and Steam Vents are in).
2. Commander: only one River Song exists.
3. Win plan: I chose the gift-and-donor plan over the two alternatives above. Reason: it is the only plan that uses Spoilers every turn without leaning on repeated land destruction.
4. Template: default with the numbers moved as recorded. Reason: one engine; commander at 3 mana.
5. Target turn 8 (untested): the earliest the bracket floor allows and inside the profile's 7-8.
6. Land destruction: I kept single-target land removal that replaces the land with a basic, and left out land recursion and multi-land effects. The table should still be told the deck does this.
7. Hired Giant ramps every opponent who accepts. Kept as a three-trigger play; a fair cut if the pod dislikes it.
8. Commander damage: I count only River Song's combat damage toward 21. The server has no page or ruling on whether Spoilers damage counts, so the Field Orders make no claim about it beyond that.
9. Mode: officer-style Field Orders (orders and checks), since the player could not be asked.

## Checks made on rules claims

`card_rulings` read for: River Song, Ingenious Mastery (you choose the opponent), Roaming Throne (additional trigger, additive), Wizard's Staff (additional trigger), Spark Double (copies no counters, adds one), Sakashima of a Thousand Faces, Slip Out the Back, Ripples of Potential and Talon Gates of Madara (phasing keeps counters and attachments; triggers can't fire while phased out), Coveted Falcon (disguise costs), Tandem Lookout, Twinflame Tyrant, Chandra's Ignition (the creature is the source), Bazaar Trader (no duration). Gratuitous Violence has no rulings.

Loops checked by reading the cards: Roaming Throne with Wizard's Staff (three triggers, finite), clones with doublers (finite). No tutors, no extra turns, no Game Changers flagged by `deck_check`.

## What got in the way

- `commander_profile` printed "Triggers: none" for River Song. Spoilers is a "Whenever" trigger behind an ability word, and the tool missed it. Its theme words (Counter, Legendary, Draw) were noise; the useful queries came from reading the card.
- `deck_check`'s wipe answers list only the three counterspells and file U.S.S. Defiant under "limited answers, not counted". The Field Manual's own matrix says phasing answers every wipe type. Slip Out the Back, Ripples of Potential and Talon Gates of Madara are not recognized at all.
- There is no way to list a card's otags from the server, so tag names are guesses to probe. `gives-control` / `give-control` were never confirmed separately from `donate`. A probe with several tags joined by `or` does not say which tag matched.
- `card_lookup` prints nothing about Game Changer status when a card is not one, so "not a Game Changer" is inferred from silence and from `-is:gamechanger` searches.
- No Field Manual page covers commander damage, forced-trigger commanders, or donating permanents. The engine had to be described from scratch.
- Drills 4 and 5 say to stop for the player's choice. With the player unreachable I decided and recorded it above.
- `deck_swap` and `deck_plan` print the whole check after every call, which is long while the deck is half filled. A card note can only be changed by removing and re-adding the card.
- The lands query missed Steam Vents, Volcanic Island and Otawara (their mana text is reminder text or single-color); I looked them up by name after reading the mana-base page's list of land types.

## After the audit

The auditor (a fresh agent that read only the deck file) struck 3 claims and corrected 19. None was a card's whole reason for its slot, but several showed a weaker card than I had described, and I swapped four.

Final structure: 37 lands / 8 mana / 10 card advantage / 14 interaction / 30 plan (unchanged). Mana is now 6 creatures and 2 rocks.

### Swapped

| Out | In | Why |
|---|---|---|
| The Emperor of Palamecia | Manakin | The Emperor's mana casts noncreature spells only. It cannot cast River Song, any of the 20 other creatures, or pay equip and ability costs. My note overstated it. |
| Commander's Sphere | Alloy Myr | The auditor judged the Sphere to pass the rock rule only on the letter (one card, once). The profile prefers a creature; the Myr gives the same any-color mana for the same cost. |
| Hired Giant | Case of the Shifting Visage | The Giant's search is optional, finds any land and puts it in untapped. It ramps the table and stops working once River Song is big. The Case is a fifth upkeep gift, which triggers every turn with no choice for its holder. I had cut it over a risk I overstated (its holder needs fifteen cards in the graveyard, and it copies nonlegendary creature spells only). |
| Twinflame Tyrant | Uncivil Unrest | The deck's own Chandra's Ignition and Wave Goodbye remove the Tyrant. Uncivil Unrest is an enchantment and doubles River Song's damage whenever she has a +1/+1 counter, which she always has when Spoilers deals damage. Riot also lets a recast River Song enter with a counter. My reason for cutting it was thin, as the auditor said. |

### Kept, with the reason restated

- Spark Double, Sakashima of a Thousand Faces: not recovery cards. They need River Song in play and copy no counters. Kept as amplifiers (a second trigger on every event) and as insurance if the first copy is removed later.
- Crackle with Power: expensive (8 mana for 10 damage to each of two targets). I re-ran the finisher query; Gravitic Punch needs River Song in play and Comet Storm does less at the same mana. It stays as the one finisher that needs no creature.
- Chandra's Ignition: reason unchanged. The Field Orders now name the creatures of mine it kills.
- Palantír of Orthanc: kept as card advantage for my own end step only. The Gift label is gone and the Field Orders say not to give it away, because its holder can aim it at me.
- Puca's Mischief, Role Reversal: conditions added (own upkeep only; needs a matching opponent permanent). Both still move gifts and take something back.
- Essence Anchor, Preordain, Winged Boots, K-9: notes corrected, reasons hold.
- Kozilek's Command: re-judged and still cut, now with the count. Nine sources make colorless, four of them lands the deck sacrifices, and the forced scry also gives that opponent a card.

### Weak fits I did not act on

- Wan Shi Tong, Librarian: the auditor is right that it only cares about searches and the deck forces few. I kept it because it is the one card that pays for searches opponents make unprompted, and it is a flash card-draw spell when they don't. Untested; first card I would cut after real games.
- Wrong Turn: one-shot and creatures only, but it is an instant and can also move an attacker to another opponent.
- Burning Prophet, Dragon's Rage Channeler, Artificer's Assistant: their holder decides how often they trigger. Kept because they cost 1-2, Bazaar Trader can give them, and the first two are selection or pressure for me before that. They now sit in their own role, and the Field Orders say to give upkeep gifts first.
- Roaming Throne: my own sweepers remove it. Kept as the cheapest unconditional trigger doubler; Wizard's Staff is the noncreature copy of the effect.
- Demolition Field, Ghost Quarter, Volatile Fault, Price of Freedom: agreed that they force nothing. Kept as land and artifact removal, relabelled "Optional search".
- Mind Stone: the thinnest pick against the rock rule (it draws once). Kept as the only 2-mana accelerant that is not a creature my sweepers remove. The player should hear this.

### Where I disagreed with the auditor

- Struck claim 1 said nothing in the tools gives Bracket 2 a turn floor. Drill 4 in the Standing Orders does ("2 Core 8"). I still removed the sentence, because I never showed when a poison build would kill.

### Other fixes

- Win plan, backup and after-wipe text rewritten with the conditions and costs the auditor listed.
- "Direct forcers" split into "Forced scry or search" (3 cards) and "Optional search" (4 cards); gifts split into upkeep gifts (5) and cast-trigger gifts (3).
- Bracket note now says Ghost Quarter and Price of Freedom can hit basic lands and which replacement basics enter tapped.
- The wrong history sentence about "two sweepers" was corrected in place.

### Still open

- Two-card infinite combos were checked by reading card text only; Commander Spellbook was not checked (no web access).
- Turn 8 is untested. The auditor's arithmetic reaches it only on a near-ideal draw with no interaction.

### Tool friction in this round

- `deck_swap` did not match "The Emperor of Palamecia" to the double-faced card's stored name; it needed the full "A // B" name, and the deck sat at 101 cards until a second call.
- `deck_check` matches each `repicked.claim` to the `corrected` text exactly. Two shortened claims were reported as having no re-pick decision.
- Card notes and history text can't be edited through the server; I edited the deck file directly for nine notes and one history sentence.
