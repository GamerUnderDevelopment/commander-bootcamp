# Locutus of Borg: The Collective (game 2 deck)

Built 2026-12-06, cadet mode, Bracket 2. Deck file: `locutus.deck.json` in this folder.

You were not reachable during the build, so every decision the Standing Orders reserve for you (win plan, template, bracket) was made for you and is listed under [Assumptions](#assumptions). Change any of them and I will rebuild from that point.

## 1. Commander

**Locutus of Borg** {1}{W}{U}{B}, Legendary Artifact Creature (Borg) 3/3. Verified text:

> Lifelink
> Artifact creatures you control have "Whenever this creature deals combat damage to a player, create a 1/1 colorless Borg artifact creature token."

Color identity WUB, mana value 4, not a Game Changer. Only one card carries this name, so there was no choice to make. (A different card, Locutus, the One Who Speaks, turned up in the Borg search; it is a two-mana anthem, not the commander you asked for.)

## 2. The engine: exponential spread

The Borg tokens are artifact creatures, so each one carries the same trigger. Two hits make two Borgs, and next turn four attack. Value grows with board size, not with turns. This matches the Field Manual page `engines/exponential-spread`.

The engine needs six roles. These drove every search:

| Role | Why | Cards in the deck |
|---|---|---|
| Cheap carriers | bodies on turns 1-3 | Ornithopter, Memnite, Signal Pest, Gingerbrute, Network Disruptor, Assembly Specialist, Gold-Forged Thopteryx, Baleful Strix, Etherium Sculptor, Steelswarm Operator, Ornithopter of Paradise, Sai, Master Thopterist, Conquest Mission, Type-03 Borg Vessel |
| Evasion for the class | the trigger needs hits | Extraction Integrant, Skorpekh Lord, Borg Scout Sphere, On the Shoulders of Giants, Tetsuko Umezawa, Fugitive, Urza, Chief Artificer, One, Borg Evolved |
| Stacked payoffs on the same trigger | each hit does more | Co-Option Adjutant, Research Thief, Bident of Thassa, Thopter Spy Network, Sharding Sphinx, Antagonist Incorporator, Jurati, Cordial Queen |
| Multipliers | more per trigger | Mondrak, Glory Dominus, Anointed Procession, Delney, Streetwise Lookout, Stridehangar Automaton, Primary Unimatrix Adjunct, Akroma's Will, One, Borg Evolved |
| Reliability | value when hits fail | Bio-Asset Allocator, Collective Override, Signal Pest |
| Protection by wipe type | one wipe resets the curve | Clever Concealment, Guardian of Faith, U.S.S. Defiant, Mirror Migrant, Flawless Maneuver, Akroma's Will, Counterspell, Dovin's Veto, An Offer You Can't Refuse, Otawara, Soaring City |

### Event chain

| Step | Role | What the deck plays there |
|---|---|---|
| A creature attacks | reliability: pays even if blocked | Bio-Asset Allocator, Signal Pest (battle cry), Collective Override |
| Blockers | enabler | menace, flying, can't be blocked (the Evasion row above) |
| Combat damage to a player | payoff | Locutus, plus the stacked payoffs |
| Tokens created | amplifier | Mondrak, Anointed Procession, Stridehangar Automaton |

## 3. Synergy points

1. Every Borg token carries Locutus's trigger, so the board compounds each combat.
2. Evasion for the whole class is worth more than raw power: menace (Extraction Integrant, Skorpekh Lord, Urza), flying (On the Shoulders of Giants, Borg Scout Sphere at 6+), can't be blocked (Tetsuko, for creatures with power or toughness 1 or less).
3. Other hit triggers stack on the same damage. Co-Option Adjutant, Research Thief and Bident of Thassa draw per creature. Sharding Sphinx and Antagonist Incorporator make a second token per creature. Thopter Spy Network triggers once per opponent hit per damage step; Jurati has the same wording.
4. **The find of this build:** power boosts here are +X/+0 on purpose (Chrome Dome, Skorpekh Lord, Signal Pest, Borg Queen, Perfection Manifest). A 1/1 Borg keeps toughness 1, so Tetsuko still makes it unblockable. The usual artifact anthems (Tempered Steel, +2/+2) would switch Tetsuko off, which is why they were cut.
5. Delney, Streetwise Lookout makes triggered abilities of creatures with power 2 or less trigger an additional time: a 1/1 Borg's hit makes two Borgs.
6. Tokens made by combat damage cannot attack in that combat. Double strike gives two damage steps and so two hit triggers per creature.
7. Six engine pieces are noncreature permanents that creature wipes miss.

## 4. Win plan

Three plans were weighed. I chose the first.

| Plan | How it ends the game | Verdict |
|---|---|---|
| **A. Spread, then swing wide** | Hold an evasive board by turns 6-7, then attack all three opponents with a power boost and double strike | **Chosen.** Uses every role the engine already needs |
| B. Drain through blockers | Bio-Asset Allocator: every attacking artifact creature drains each opponent 1 | **Backup.** Ignores blockers, but leans on one five-mana creature |
| C. Poison | Mirrex Mites, Virulent Silencer | Rejected. Virulent Silencer counts nontoken artifact creatures only, so it does not scale with Borg tokens |

- **Pieces:** Locutus of Borg, Extraction Integrant, On the Shoulders of Giants, Primary Unimatrix Adjunct, Akroma's Will, One, Borg Evolved, Borg Queen, Perfection Manifest, Bio-Asset Allocator.
- **Target turn: 8.** The Bracket 2 floor is turn 8, so this sits on the floor and not under it. Your pod sees turn-7 finishes, so the deck will not be the fastest at the table.
- **Bracket 2 checks:** no Game Changers (Teferi's Protection was looked up, flagged, and left out), no extra turns, no land destruction. No two-card infinite combo was found among the deck's cards; this is my judgment and the auditor's, and was not checked on Commander Spellbook.
- **Tutors to tell the table:** Urza's Saga (an artifact with mana cost {0} or {1}) and Inventors' Fair (any artifact).

## 5. Template: The Collective

37 lands / 9 mana / 8 card advantage / 12 drones / 6 evasion / 7 multipliers / 4 finishers / 7 removal / 2 one-sided wipes / 7 protection, plus the commander.

Why this one and not your two usual shapes:

- **Default (38/10/10/15/26)** hides the engine's roles inside one 26-card "plan" bucket. You could not see at a glance whether evasion or carriers were short.
- **8x8** caps each package at about eight. This engine needs more cheap carriers than that: 12 in the Drones slot, 14 counting mana creatures.
- **The Collective** is the Field Manual's custom template for exponential-spread engines. One slot per role means `deck_check` tells you which role is short.

37 lands with nine mana sources; the commander costs four. `deck_check` gives 80% of opening hands 2-5 lands.

## 6. The deck (100 cards)

**Commander (1):** Locutus of Borg

**Mana (9):** Sol Ring, Arcane Signet, Talisman of Progress, Talisman of Dominance, Talisman of Hierarchy, Etherium Sculptor, Ornithopter of Paradise, Steelswarm Operator, Voyager Quickwelder

**Card advantage (8):** Thopter Spy Network, Co-Option Adjutant, Research Thief, Baleful Strix, Idol of Oblivion, Bident of Thassa, Losheel, Clockwork Scholar, Collective Override

**Drones (12):** Ornithopter, Memnite, Signal Pest, Gingerbrute, Network Disruptor, Assembly Specialist, Antagonist Incorporator, Gold-Forged Thopteryx, Sai, Master Thopterist, Conquest Mission, Type-03 Borg Vessel, Sharding Sphinx

**Evasion (6):** Extraction Integrant, Skorpekh Lord, Borg Scout Sphere, On the Shoulders of Giants, Tetsuko Umezawa, Fugitive, Urza, Chief Artificer

**Multipliers (7):** Mondrak, Glory Dominus, Anointed Procession, Delney, Streetwise Lookout, Primary Unimatrix Adjunct, Jurati, Cordial Queen, Stridehangar Automaton, Chrome Dome

**Finishers (4):** Bio-Asset Allocator, Akroma's Will, One, Borg Evolved, Borg Queen, Perfection Manifest

**Removal (7):** Swords to Plowshares, Path to Exile, Dispatch, Anguished Unmaking, Generous Gift, Void Rend, Deliver from Chaos

**Wipes (2):** Their Name Is Death, Battle of Wolf 359

**Protection (7):** Clever Concealment, Guardian of Faith, U.S.S. Defiant, Mirror Migrant, Flawless Maneuver, Dovin's Veto, Counterspell, An Offer You Can't Refuse

**Lands (37):** Command Tower, Exotic Orchard, Hallowed Fountain, Watery Grave, Godless Shrine, Tundra, Underground Sea, Scrubland, Flooded Strand, Polluted Delta, Marsh Flats, Sea of Clouds, Morphic Pool, Vault of Champions, Adarkar Wastes, Underground River, Caves of Koilos, Glacial Fortress, Drowned Catacomb, Isolated Chapel, Seat of the Synod, Ancient Den, Vault of Whispers, Darksteel Citadel, Mirrex, Otawara, Soaring City, Urza's Saga, Inventors' Fair, City of Brass, Mana Confluence, Raffine's Tower, 2 Plains, 2 Island, 2 Swamp

Every card above was verified with `card_lookup` (text, cost, color identity, Game Changer status). No budget limit was applied, per "buy once, cry once": the list includes Tundra, Underground Sea, Scrubland and three fetchlands.

### Mana math

- Locutus costs {1}{W}{U}{B}: four mana, one of each color. A two-mana rock on turn 2 casts him on turn 3.
- Urza, Chief Artificer costs {3}{W}{U}{B} with affinity for artifact creatures: {1} less for each artifact creature you control, down to {W}{U}{B} with three.
- Etherium Sculptor, Voyager Quickwelder and Type-03 Borg Vessel each make artifact spells cost {1} less.
- Steelswarm Operator's mana can only cast artifact spells (or, as {U}{U}, pay for abilities of artifact sources). It does not help cast Sai, Tetsuko, Mondrak, Delney or the instants.
- Clever Concealment has convoke: each creature you tap pays for {1} or one mana of that creature's color. Colorless Borg tokens pay only the generic {2}; you still need {W}{W} from lands, rocks or white creatures.
- Flawless Maneuver costs nothing while you control Locutus.
- Otawara's channel costs {3}{U}, {1} less for each legendary creature you control.

## 7. Every Scryfall query, verbatim

Base filter for all pool queries: `id<=wub f:commander -is:gamechanger`. Counts are from 2026-12-06.

| # | Feeds | Query | Results |
|---|---|---|---|
| 1 | Drones | `id<=wub f:commander -is:gamechanger t:artifact t:creature mv<=2` | 298 |
| 2 | tag probe | `!"Sai, Master Thopterist" (otag:repeatable-token-generator OR otag:repeatable-creature-tokens OR otag:token-generator)` | 1 (Sai) |
| 3 | Drones | `id<=wub f:commander -is:gamechanger otag:repeatable-creature-tokens o:artifact o:"creature token" mv<=5` | 116 |
| 4 | Drones | `id<=wub f:commander -is:gamechanger (t:borg OR o:borg)` | 45 |
| 5 | Evasion | `id<=wub f:commander -is:gamechanger (o:"artifact creatures you control have" OR o:"artifact creatures you control gain" OR o:"creatures you control have flying" OR o:"creatures you control have menace" OR o:"creatures you control can't be blocked" OR o:"creatures you control gain flying")` | 59 |
| 6 | tag probe | `!"Levitation" otag:gives-flying` | 1 (Levitation) |
| 7 | Evasion | `id<=wub f:commander -is:gamechanger (otag:gives-flying OR otag:gives-menace OR otag:gives-unblockable) (o:"artifact creatures" OR o:"creatures you control" OR o:historic) -o:"target creature" mv<=5` | 52 |
| 8 | Card advantage, payoffs | `id<=wub f:commander -is:gamechanger (o:"artifact creatures you control deal combat damage" OR o:"creatures you control deal combat damage to a player" OR o:"creature you control deals combat damage to a player") mv<=5` | 37 |
| 9 | Multipliers | `id<=wub f:commander -is:gamechanger (otag:token-doubler OR o:"twice that many of those tokens" OR o:"triggers an additional time")` | 29 |
| 10 | Reliability | `id<=wub f:commander -is:gamechanger (o:"whenever you attack" OR o:"whenever one or more creatures you control attack" OR o:"whenever a creature you control attacks" OR (otag:attack-trigger t:artifact t:creature o:"artifact")) mv<=5` | 116 |
| 11 | Finishers (second pass) | `id<=wub f:commander -is:gamechanger (o:"artifact creatures you control get" OR o:"creatures you control get +" OR o:"for each artifact you control" OR o:"each opponent loses") (o:"artifact" ) mv>=3 mv<=7 -t:land` | 61 |
| 12 | Mana | `id<=wub f:commander -is:gamechanger (otag:cost-reducer-artifact OR o:"artifact spells you cast cost")` | 18 |
| 13 | Mana | `id<=wub f:commander -is:gamechanger otag:mana-rock mv<=2` | 56 |
| 14 | Card advantage | `id<=wub f:commander -is:gamechanger otag:card-advantage o:artifact -t:land mv<=4` | 405 |
| 15 | Removal | `id<=wub f:commander -is:gamechanger otag:removal (t:instant OR t:sorcery OR t:artifact) mv<=3 -otag:board-wipe` | 905 |
| 16 | Wipes | `id<=wub f:commander -is:gamechanger otag:board-wipe (o:nonartifact OR o:"non-artifact" OR o:"don't control" OR o:"your opponents control") mv<=6` | 46 |
| 17 | Protection | `id<=wub f:commander -is:gamechanger (otag:phasing OR o:"phase out" OR o:"phases out") (o:"you control" OR o:"permanents") mv<=5` | 18 |
| 18 | Protection | `id<=wub f:commander -is:gamechanger (o:"permanents you control gain" OR o:"creatures you control gain indestructible" OR o:"artifacts you control gain" OR o:"artifacts you control have" OR o:"creatures you control gain hexproof") (o:indestructible OR o:hexproof) mv<=4` | 29 |
| 19 | Protection | `id<=wub f:commander -is:gamechanger otag:counterspell t:instant mv<=3` | 257 |
| 20 | Lands | `id<=wub f:commander -is:gamechanger t:land -t:basic (id:wu OR id:ub OR id:wb OR id:wub OR o:"any color") -o:"enters tapped." ` | 467 |
| 21 | Lands | `id<=wub f:commander -is:gamechanger t:land -t:basic ((t:plains t:island) OR (t:island t:swamp) OR (t:plains t:swamp) OR t:artifact OR t:sphere)` | 54 |

Honest limits of the search work:

- **Not every result was read.** Query 1 showed 120 of 298, query 3 showed 70 of 116, query 10 showed 45 of 116, query 14 showed 40 of 405, query 15 showed 30 of 905, query 19 showed 15 of 257, query 20 showed 60 of 467. The rest were read in full. Cards past those cut-offs were not considered.
- **Two tag probes only.** `gives-flying` is confirmed on Levitation. Query 2 confirmed that at least one of three token-maker tags holds Sai, but not which; query 3 then returned 116 cards on `repeatable-creature-tokens`, so that tag is real. `gives-menace` and `gives-unblockable` were used without their own probe; query 7 returned menace and can't-be-blocked cards, which suggests they work, but I did not confirm them one by one. `token-doubler`, `cost-reducer-artifact`, `mana-rock`, `board-wipe`, `phasing`, `removal` and `attack-trigger` come from the Field Manual's tag registry. `card-advantage` and `counterspell` returned sensible cards but were not probed against an exemplar.
- **Sharding Sphinx** did not appear in query 8 (its wording is "an artifact creature you control deals"); I took it from the engine page's examples and verified it by lookup. The o: fallback in query 8 should gain that phrase.
- Most land choices beyond the two land queries' visible results were confirmed by `card_lookup` rather than found by search.

### Try the drill yourself

Tetsuko and Delney both came out of the tag-plus-phrase searches (queries 7 and 9), not from memory. If you want to test the method: pick Tetsuko as the exemplar, probe `!"Tetsuko Umezawa, Fugitive" otag:gives-unblockable`, and see whether a narrower tag exists for "small creatures can't be blocked". The Field Manual still lists team evasion and combat-damage triggers as tags it wants found.

## 8. Considered and cut, per package

Each card below was read in a search result or looked up. Nothing is listed that I did not look at.

**Drones**
- Hope of Ghirapur: flying 1-drop, but legendary with a one-shot effect; Network Disruptor and Signal Pest do more.
- Tenacious Drone: second body only after it dies; Assembly Specialist gives both at once.
- Stratagem Emulator: three mana, pays off only on death.
- Hangarback Walker: slow to grow; the deck wants attackers by turn 3.
- Efficient Construction: Sai's effect for one more mana.
- Maturation Chamber: {4} and a tap each time.
- Class-4 Tactical Cube: its +1/+1 raises toughness and turns off Tetsuko for the tokens.
- Thousand Moons Smithy: one large token, not several carriers.

**Evasion**
- Cyberdrive Awakener: six mana for the flying On the Shoulders of Giants gives for three.
- Levitation: four mana, same reason.
- Organic Avulsion Unit: menace costs {2} every turn.
- Magnetic Flux: one turn only.
- Rogue Class: menace arrives at five mana total.
- Cybermen Squadron: seven mana; myriad copies are exiled at end of combat.
- Cyberman Patrol: afflict punishes blocks but does not produce hits.
- Rogue's Passage (land): one creature for {4}.

**Multipliers**
- Exalted Sunborn: third doubler at five mana.
- Ojer Taq, Deepest Foundation: six mana, win-more with two doublers already in.
- Elspeth, Storm Slayer: five-mana doubler that must be defended; her +1/+1 counters also turn off Tetsuko.
- Roaming Throne: naming Borg doubles Borg triggers only, not Thopters or other artifact creatures; Delney is cheaper.
- Tempered Steel: +2/+2 makes tokens 3/3, so Tetsuko and Delney both stop applying.
- Supplementation Node: +1/+1 counters grow creatures out of Tetsuko and Delney.

**Finishers**
- Within Range: strong attack-trigger drain, but Bio-Asset Allocator already fills the role on an artifact body. First card back in if the drain backup proves too thin.
- The Borg Queen: seven mana and +2/+2; Borg Queen, Perfection Manifest costs six and keeps toughness at 1.
- Virulent Silencer: counts nontoken artifact creatures only.
- Urza, Prince of Kroog: +2/+2 anthem clashes with Tetsuko and Delney.

**Mana**
- Foundry Inspector: third cost reducer; two are enough alongside five rocks.
- Chief Engineer: convoke taps the creatures that should be attacking.
- Urza, Lord Protector: not an artifact creature; Voyager Quickwelder carries the trigger.
- Fellwar Stone: colors depend on opponents.
- Mox Opal: left out to keep the opening at Bracket 2 pace.

**Card advantage**
- Reconnaissance Mission: same text as Bident of Thassa, which is also an artifact.
- Hive Mind Coprocessor: five mana and a life per card.
- Uthros Research Craft: needs stationing before it draws.
- Enduring Curiosity: not an artifact; Research Thief has flash and carries the trigger.

**Removal**
- Infernal Grasp: creature-only; four of the seven chosen hit any permanent type.
- Despark: misses cheap problem permanents.

**Wipes**
- Phyrexian Scriptures: arrives a turn late and telegraphs itself.
- Winds of Abandon: overload ramps every opponent.

**Protection**
- Teferi's Protection: Game Changer, not allowed at Bracket 2.
- Dawn's Truce: hexproof and indestructible do not stop exile, -X/-X or sacrifice wipes.
- Emergency Regeneration: indestructible only; Flawless Maneuver is free.
- Borg Incursion: protection from one color is not wipe protection.

## 9. Field Orders (pilot checklist)

### Sequencing
- **Turns 1-3: carriers and mana.** Play artifact creatures and a rock. A two-mana rock on turn 2 casts Locutus on turn 3.
- **Cast Locutus before combat**, then attack with artifact creatures that were already out: they have his ability as soon as he resolves. Locutus himself has no haste.
- **Evasion before multipliers.** A doubler with no hits doubles nothing. Extraction Integrant, On the Shoulders of Giants or Tetsuko first; Mondrak or Anointed Procession after.
- **Spread your attacks.** Thopter Spy Network triggers once per opponent hit in each damage step (ruling on the card). Jurati has the same wording and needs an artifact token to target. Hitting three players beats piling onto one.
- **Borgs made this combat cannot attack this combat.** Count next turn's attackers, not this turn's.
- **Borg Scout Sphere** gives flying only at 6 or more charge counters. Station is sorcery speed and taps the creature that stations, so plan the turn you give up those attackers.
- **Token order:** with Stridehangar Automaton and a doubler, apply Stridehangar first: (N + 1) x 2 tokens instead of 2N + 1. Stridehangar applies only when the tokens being created are artifact tokens.

### Sizes that matter
- **Tetsuko:** power or toughness 1 or less can't be blocked. Chrome Dome, Skorpekh Lord, Signal Pest and Borg Queen, Perfection Manifest add power only, so 1/1 tokens stay unblockable. Locutus (3/3) is not covered.
- **Delney** adds a trigger only for creatures with power 2 or less at the moment the ability triggers. One +1/+0 boost keeps a 1/1 token at 2. Borg Queen, Perfection Manifest alone (+2/+0), or Chrome Dome plus Skorpekh Lord together, takes tokens to power 3 and Delney stops adding a trigger for them.
- **Delney's blocking clause** covers only your creatures with power 2 or less, and stops only blockers with power 3 or greater.
- **Menace** needs two blockers; against a wide board it is weaker than flying or Tetsuko. Stack two kinds of evasion before the alpha turn.

### What to hold
- **Hold Clever Concealment or Guardian of Faith** once you have five or more creatures.
- **Flawless Maneuver is free while Locutus is on the battlefield.** You can tap out and still have it.
- **Akroma's Will:** with Locutus out choose both modes. Save it for the kill turn unless a destroy wipe forces it.
- **Research Thief has flash:** cast it at an opponent's end step, or before blockers on your turn.
- **Collective Override** is cast after attackers are declared: with Locutus out, one Borg and one card for each attacking creature. The new Borgs are not attacking.
- **Don't overextend into a wipe-heavy table.** Keep two or three carriers in hand; the engine rebuilds from Locutus plus two bodies.

### Protection: the wipe-type matrix

| Card | Destroy | Exile | -X/-X | Sacrifice | What it does NOT do |
|---|---|---|---|---|---|
| Clever Concealment (phasing) | yes | yes | yes | yes | Phased-out creatures can't attack or block, so your life total is open until your next turn |
| Guardian of Faith (phasing) | yes | yes | yes | yes | Other creatures only: not itself, not noncreature artifacts or enchantments |
| U.S.S. Defiant, Mirror Migrant (phasing) | yes | yes | yes | yes | Itself and one creature only. If its target is illegal on resolution, nothing phases out |
| Flawless Maneuver (indestructible) | yes | **no** | **no** | **no** | Stops destroy and damage only |
| Akroma's Will, mode 2 (indestructible) | yes | **no** | **no** | **no** | Same |
| Counterspell | yes | yes | yes | yes | Only if the wipe is a spell |
| Dovin's Veto, An Offer You Can't Refuse | yes | yes | yes | yes | Noncreature spells only; not a wipe from an ability or a creature |
| Otawara, Soaring City (bounce) | yes | yes | yes | yes | Saves one permanent (Locutus); the rest of the board is lost |

- **Otawara:** commander tax applies only to casts from the command zone, so the recast from hand costs four.
- **Gold-Forged Thopteryx** gives legendary permanents ward {2}: that taxes targeted removal and does nothing against a wipe.
- **Creature wipes miss these:** On the Shoulders of Giants, Anointed Procession, Conquest Mission, Thopter Spy Network, Bident of Thassa, Idol of Oblivion. Type-03 Borg Vessel and Borg Scout Sphere are not creatures until stationed, but they are still artifacts.

### Play around
- **Your own wipes hit your own nonartifact creatures:** Sai, Tetsuko, Urza, Mondrak, Delney, Losheel and Guardian of Faith die to Their Name Is Death, and Battle of Wolf 359 shrinks them too.
- **Artifact removal** hits most of this deck, including four artifact lands.
- **Flying blockers** stop a flying-only board; menace or Tetsuko gets past them.
- **Tell the table the tutors:** Urza's Saga and Inventors' Fair.

## 10. Claims audit

An independent subagent with a fresh context, which had not seen the build, checked 31 rules claims against `card_lookup` (42 cards) and `card_rulings` (8 cards).

- **No claim failed.** Nothing was struck.
- **Four were reworded** and the Field Orders above carry the corrected wording: the Jurati per-player trigger (the ruling exists on Thopter Spy Network; Jurati shares the wording but has no ruling of its own), the Delney power check (Borg Queen alone takes tokens to power 3), Delney's blocking clause, and U.S.S. Defiant's illegal-target case.
- **These rest on general game rules or Field Manual pages, not on tool output:** the granted ability working at once; combat-made tokens not attacking that combat; indestructible not stopping exile, -X/-X or sacrifice; commander tax applying only to command-zone casts.

## 11. Assumptions made in your absence {#assumptions}

| Decision | What I chose | Why |
|---|---|---|
| Bracket | 2 | Your pod's stated bracket. "No limits" was read as no budget or template limits, not as permission to leave the pod's bracket |
| Budget | none | "Buy once, cry once"; no budget limit for this build |
| Win plan | A (spread, then swing wide), backup B (Allocator drain), target turn 8 | Uses the roles the engine already needs; turn 8 is the Bracket 2 floor |
| Template | The Collective | The engine needs more carriers than 8x8 allows and clearer roles than the default shows |
| House rules | none assumed | None were in the request |
| Export format | Archidekt | The tool's default; no format was stated |
| Game-1 report | not used | You said you would report Picard's game 1; nothing had arrived, so nothing was tuned against it |

Other things you should know:

- **No goldfish or playtest was run.** The turn-8 target is a plan, not a measured result.
- **The Briefing sheet was not rendered.** `deck_sheet` and `player_profile` were off limits for this run; this file stands in for the sheet, and the context in your request stood in for the profile.
- **One process slip:** during the fill, four `deck_swap` calls and a `deck_check` went out in one message instead of one at a time. They ran in order and the file is correct. The auditor made the same slip once with three rulings calls.
- **The deck file was created twice.** The first copy, made in Drill 2 to hold the plan, used the default structure; it was deleted and recreated with The Collective's slots, and the plan was saved again.

## 12. Per-package Scryfall links

- Commander: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Locutus%20of%20Borg%22
- Finishers: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Bio-Asset%20Allocator%22%20or%20!%22Akroma's%20Will%22%20or%20!%22One%2C%20Borg%20Evolved%22%20or%20!%22Borg%20Queen%2C%20Perfection%20Manifest%22
- Drones: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Ornithopter%22%20or%20!%22Memnite%22%20or%20!%22Signal%20Pest%22%20or%20!%22Gingerbrute%22%20or%20!%22Network%20Disruptor%22%20or%20!%22Assembly%20Specialist%22%20or%20!%22Antagonist%20Incorporator%22%20or%20!%22Gold-Forged%20Thopteryx%22%20or%20!%22Sai%2C%20Master%20Thopterist%22%20or%20!%22Conquest%20Mission%22%20or%20!%22Type-03%20Borg%20Vessel%22%20or%20!%22Sharding%20Sphinx%22
- Evasion: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Extraction%20Integrant%22%20or%20!%22Skorpekh%20Lord%22%20or%20!%22Borg%20Scout%20Sphere%22%20or%20!%22On%20the%20Shoulders%20of%20Giants%22%20or%20!%22Tetsuko%20Umezawa%2C%20Fugitive%22%20or%20!%22Urza%2C%20Chief%20Artificer%22
- Multipliers: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Mondrak%2C%20Glory%20Dominus%22%20or%20!%22Anointed%20Procession%22%20or%20!%22Delney%2C%20Streetwise%20Lookout%22%20or%20!%22Primary%20Unimatrix%20Adjunct%22%20or%20!%22Jurati%2C%20Cordial%20Queen%22%20or%20!%22Stridehangar%20Automaton%22%20or%20!%22Chrome%20Dome%22
- Mana: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Sol%20Ring%22%20or%20!%22Arcane%20Signet%22%20or%20!%22Talisman%20of%20Progress%22%20or%20!%22Talisman%20of%20Dominance%22%20or%20!%22Talisman%20of%20Hierarchy%22%20or%20!%22Etherium%20Sculptor%22%20or%20!%22Ornithopter%20of%20Paradise%22%20or%20!%22Steelswarm%20Operator%22%20or%20!%22Voyager%20Quickwelder%22
- Card advantage: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Thopter%20Spy%20Network%22%20or%20!%22Co-Option%20Adjutant%22%20or%20!%22Research%20Thief%22%20or%20!%22Baleful%20Strix%22%20or%20!%22Idol%20of%20Oblivion%22%20or%20!%22Bident%20of%20Thassa%22%20or%20!%22Losheel%2C%20Clockwork%20Scholar%22%20or%20!%22Collective%20Override%22
- Removal: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Swords%20to%20Plowshares%22%20or%20!%22Path%20to%20Exile%22%20or%20!%22Dispatch%22%20or%20!%22Anguished%20Unmaking%22%20or%20!%22Generous%20Gift%22%20or%20!%22Void%20Rend%22%20or%20!%22Deliver%20from%20Chaos%22
- Wipes: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Their%20Name%20Is%20Death%22%20or%20!%22Battle%20of%20Wolf%20359%22
- Protection: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Clever%20Concealment%22%20or%20!%22Guardian%20of%20Faith%22%20or%20!%22U.S.S.%20Defiant%2C%20Mirror%20Migrant%22%20or%20!%22Flawless%20Maneuver%22%20or%20!%22Dovin's%20Veto%22%20or%20!%22Counterspell%22%20or%20!%22An%20Offer%20You%20Can't%20Refuse%22
- Win plan pieces: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Locutus%20of%20Borg%22%20or%20!%22Extraction%20Integrant%22%20or%20!%22On%20the%20Shoulders%20of%20Giants%22%20or%20!%22Primary%20Unimatrix%20Adjunct%22%20or%20!%22Akroma's%20Will%22%20or%20!%22One%2C%20Borg%20Evolved%22%20or%20!%22Borg%20Queen%2C%20Perfection%20Manifest%22%20or%20!%22Bio-Asset%20Allocator%22

## 13. Export (Archidekt import text)

```
1x Locutus of Borg [Commander{top}]
1x Sol Ring [Mana]
1x Arcane Signet [Mana]
1x Talisman of Progress [Mana]
1x Talisman of Dominance [Mana]
1x Talisman of Hierarchy [Mana]
1x Etherium Sculptor [Mana]
1x Ornithopter of Paradise [Mana]
1x Steelswarm Operator [Mana]
1x Voyager Quickwelder [Mana]
1x Thopter Spy Network [Card advantage]
1x Co-Option Adjutant [Card advantage]
1x Research Thief [Card advantage]
1x Baleful Strix [Card advantage]
1x Idol of Oblivion [Card advantage]
1x Bident of Thassa [Card advantage]
1x Losheel, Clockwork Scholar [Card advantage]
1x Collective Override [Card advantage,Drones]
1x Ornithopter [Drones]
1x Memnite [Drones]
1x Signal Pest [Drones]
1x Gingerbrute [Drones]
1x Network Disruptor [Drones]
1x Assembly Specialist [Drones]
1x Antagonist Incorporator [Drones,Multipliers]
1x Gold-Forged Thopteryx [Drones,Protection]
1x Sai, Master Thopterist [Drones]
1x Conquest Mission [Drones]
1x Type-03 Borg Vessel [Drones,Mana]
1x Sharding Sphinx [Drones,Multipliers]
1x Extraction Integrant [Evasion]
1x Skorpekh Lord [Evasion]
1x Borg Scout Sphere [Evasion,Card advantage]
1x On the Shoulders of Giants [Evasion]
1x Tetsuko Umezawa, Fugitive [Evasion]
1x Urza, Chief Artificer [Evasion]
1x Mondrak, Glory Dominus [Multipliers]
1x Anointed Procession [Multipliers]
1x Delney, Streetwise Lookout [Multipliers,Evasion]
1x Primary Unimatrix Adjunct [Multipliers]
1x Jurati, Cordial Queen [Multipliers]
1x Stridehangar Automaton [Multipliers]
1x Chrome Dome [Multipliers]
1x Bio-Asset Allocator [Finishers]
1x Akroma's Will [Finishers,Protection]
1x One, Borg Evolved [Finishers]
1x Borg Queen, Perfection Manifest [Finishers]
1x Swords to Plowshares [Removal]
1x Path to Exile [Removal]
1x Dispatch [Removal]
1x Anguished Unmaking [Removal]
1x Generous Gift [Removal]
1x Void Rend [Removal]
1x Deliver from Chaos [Removal,Drones]
1x Their Name Is Death [Wipes]
1x Battle of Wolf 359 [Wipes]
1x Clever Concealment [Protection]
1x Guardian of Faith [Protection]
1x U.S.S. Defiant, Mirror Migrant [Protection]
1x Flawless Maneuver [Protection]
1x Dovin's Veto [Protection]
1x Counterspell [Protection]
1x An Offer You Can't Refuse [Protection]
1x Command Tower [Lands]
1x Exotic Orchard [Lands]
1x Hallowed Fountain [Lands]
1x Watery Grave [Lands]
1x Godless Shrine [Lands]
1x Tundra [Lands]
1x Underground Sea [Lands]
1x Scrubland [Lands]
1x Flooded Strand [Lands]
1x Polluted Delta [Lands]
1x Marsh Flats [Lands]
1x Sea of Clouds [Lands]
1x Morphic Pool [Lands]
1x Vault of Champions [Lands]
1x Adarkar Wastes [Lands]
1x Underground River [Lands]
1x Caves of Koilos [Lands]
1x Glacial Fortress [Lands]
1x Drowned Catacomb [Lands]
1x Isolated Chapel [Lands]
1x Seat of the Synod [Lands]
1x Ancient Den [Lands]
1x Vault of Whispers [Lands]
1x Darksteel Citadel [Lands]
1x Mirrex [Lands]
1x Otawara, Soaring City [Lands]
1x Urza's Saga [Lands]
1x Inventors' Fair [Lands]
1x City of Brass [Lands]
1x Mana Confluence [Lands]
1x Raffine's Tower [Lands]
2x Plains [Lands]
2x Island [Lands]
2x Swamp [Lands]
```

## 14. Final `deck_check` output (full text)

No errors and no warnings. The output is INFO lines only.

```
INFO
- Color identity: BUW
- Deck size: 100 / 100
- Two-card infinite combos are not checked automatically. Check suspicious pairs on Commander Spellbook.
- Lands: 37 / 37
- Mana: 9 / 9
- Card advantage: 8 / 8
- Drones: 12 / 12
- Evasion: 6 / 6
- Multipliers: 7 / 7
- Finishers: 4 / 4
- Removal: 7 / 7
- Wipes: 2 / 2
- Protection: 7 / 7
- Opening hands with 2-5 lands: 80%. With fewer than 3 lands: 48%.
- Win plan (turn 8+): Spread, then swing wide: by turn 6-7 hold a board of evasive artifact creatures (menace, flying or can't be blocked), then on turn 8 attack all three opponents with a power boost (Borg Queen, Perfection Manifest; Chrome Dome; Skorpekh Lord; Signal Pest) and double strike (Primary Unimatrix Adjunct, One, Borg Evolved or Akroma's Will). | Backup: Drain through blockers: Bio-Asset Allocator gives every artifact creature 'Whenever this creature attacks, each opponent loses 1 life and you gain 1 life', which pays on attack even when the hits are blocked. | Alternates: Considered, not chosen as primary: a pure drain plan (Bio-Asset Allocator plus Within Range). It ignores blockers but leans on one five-mana creature; kept as the backup with Allocator alone.; Considered, not chosen: a poison plan (Mirrex Mites, Virulent Silencer). Virulent Silencer counts only nontoken artifact creatures, so it does not scale with the Borg tokens.
- Engine: Exponential spread (engines/exponential-spread)
- Role "Cheap carriers": 14 cards
- Role "Evasion for the class": 7 cards
- Role "Stacked payoffs on the same trigger": 7 cards
- Role "Multipliers": 7 cards
- Role "Reliability": 3 cards
- Role "Protection by wipe type": 9 cards
- Wipe answers read from card text (verify each). destroy: Akroma's Will, Clever Concealment, Guardian of Faith, U.S.S. Defiant, Mirror Migrant, Flawless Maneuver, Dovin's Veto, Counterspell, An Offer You Can't Refuse | exile: Clever Concealment, Guardian of Faith, U.S.S. Defiant, Mirror Migrant, Dovin's Veto, Counterspell, An Offer You Can't Refuse | -X/-X: Clever Concealment, Guardian of Faith, U.S.S. Defiant, Mirror Migrant, Dovin's Veto, Counterspell, An Offer You Can't Refuse | sacrifice: Clever Concealment, Guardian of Faith, U.S.S. Defiant, Mirror Migrant, Dovin's Veto, Counterspell, An Offer You Can't Refuse
- Saved queries: 21
- Considered and cut: 43
- Claims audit: 2026-12-06 by Independent subagent (fresh context, had not seen the build), using card_lookup on 42 cards and card_rulings on 8
```

Two INFO lines worth your attention:

- **"With fewer than 3 lands: 48%"** of opening hands. The nine mana sources and five zero- or one-mana carriers soften this, but mulligan one-landers.
- **Two-card combos are not checked by the tool.** I found none; confirm on Commander Spellbook if your pod is strict.
