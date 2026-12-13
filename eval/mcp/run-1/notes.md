# Locutus of Borg: The Collective

Game 2 deck, built 2026-12-06 in cadet mode. Deck file: `locutus.deck.json` in this folder.

You were not reachable during the build, so every decision the Standing Orders reserve for you is listed under **Assumptions** with my reason. Change any of them and I will rebuild from that point.

## 1. Commander

Two cards answer to "Locutus":

| Card | Cost | Text (fetched live) |
|---|---|---|
| **Locutus of Borg** | {1}{W}{U}{B}, Legendary Artifact Creature, Borg 3/3 | Lifelink. Artifact creatures you control have "Whenever this creature deals combat damage to a player, create a 1/1 colorless Borg artifact creature token." |
| Locutus, the One Who Speaks | {W}{B}, Legendary Artifact Creature, Borg 1/1 | Artifact creatures you control get +1/+1. {W}{B}, Discard this card: It deals 2 damage to target creature. You gain 2 life. |

I chose **Locutus of Borg**. He is the build-around: three colors, and his tokens carry his own trigger. The other Locutus is a two-mana anthem and is in the 99. Color identity is white-blue-black. Neither card is a Game Changer.

## 2. The engine

**Exponential spread** (Field Manual page `engines/exponential-spread`). Locutus rewards each artifact creature that deals combat damage to a player, and the reward is another artifact creature with the same trigger. Two hits make two Borg, and next turn four attack. Growth is per hit, so it compounds with board size.

Event chain for the one trigger the deck cares about:

| Step | What fires | Role | In the deck |
|---|---|---|---|
| You attack | attack triggers, blocked or not | reliability | Bio-Asset Allocator, Signal Pest (battle cry), Collective Override |
| Blockers | flying, menace | enabler | Extraction Integrant, Skorpekh Lord, Urza, Chief Artificer, Borg Scout Sphere, On the Shoulders of Giants, Cyberdrive Awakener |
| Damage to a player | Locutus and stacked payoffs | payoff | Antagonist Incorporator, Co-Option Adjutant, Research Thief, Hive Mind Coprocessor, Bident of Thassa, Thopter Spy Network, Jurati |
| Tokens created | doublers and add-one | amplifier | Mondrak, Anointed Procession, Stridehangar Automaton |

Roles and the cards filling them:

- **Cheap carriers (17):** Ornithopter, Signal Pest, Federation Probe, Collation Trimatrix, Assembly Specialist, Tenacious Drone, Vault Skirge, Gold-Forged Thopteryx, Baleful Strix, Hangarback Walker, Etherium Sculptor, Ornithopter of Paradise, Sai, Conquest Mission, Mirrodin Besieged, Urza's Saga, Mirrex
- **Evasion for the class (8):** Extraction Integrant, Skorpekh Lord, Urza, Chief Artificer, Borg Scout Sphere, On the Shoulders of Giants, Cyberdrive Awakener, One, Borg Evolved, Akroma's Will
- **Stacked payoffs on the same trigger (7):** Antagonist Incorporator, Co-Option Adjutant, Research Thief, Hive Mind Coprocessor, Bident of Thassa, Thopter Spy Network, Jurati, Cordial Queen
- **Multipliers (8):** Mondrak, Anointed Procession, Stridehangar Automaton, Primary Unimatrix Adjunct, One, Borg Evolved, Tempered Steel, Locutus, the One Who Speaks, The Borg Queen
- **Reliability (3):** Bio-Asset Allocator, Signal Pest, Collective Override
- **Protection by wipe type (11):** Clever Concealment, Guardian of Faith, U.S.S. Defiant, Talon Gates of Madara, Otawara, Flawless Maneuver, Akroma's Will, Counterspell, Dovin's Veto, Negate, Gold-Forged Thopteryx

## 3. Synergy points

1. The Borg tokens are artifact creatures, so they carry Locutus's trigger.
2. The trigger is per creature. Many small evasive artifact creatures beat one large one. Double strike gives two damage steps, so each creature's trigger fires twice.
3. Tokens made by combat damage arrive after damage and cannot attack in that combat.
4. Locutus needs no haste. Artifact creatures already out have his ability the moment he resolves.
5. **A 0-power creature deals no damage and makes no Borg.** Ornithopter, Signal Pest and Ornithopter of Paradise need an anthem first.
6. Some payoffs are per creature (Antagonist Incorporator, Co-Option Adjutant, Research Thief, Hive Mind Coprocessor, Bident of Thassa). Jurati and Thopter Spy Network say "one or more", which is once per damage step for each player hit. Spread your attackers.

## 4. Win plan

| | Plan |
|---|---|
| **Primary** | Wide evasive alpha: 12 or more artifact creatures with team flying or menace, then a team anthem (Tempered Steel, The Borg Queen) or double strike (Primary Unimatrix Adjunct, One, Borg Evolved, Akroma's Will), swung over turns 8 to 9. |
| **Backup** | Bio-Asset Allocator. Each attacking artifact creature drains each opponent for 1 on attack, blocked or not. |
| **Target turn** | 8. Bracket 2's expected minimum game length is 8, so this sits on the floor, not under it. |
| **Win pieces** | Tempered Steel, The Borg Queen, One, Borg Evolved, Primary Unimatrix Adjunct, Akroma's Will, Bio-Asset Allocator |

The three plans I weighed:

- **A. Wide evasive alpha (chosen).** Several interchangeable closers, so removal on one does not stop the kill.
- **B. Double-strike burst.** Hold One, Borg Evolved or Akroma's Will until the board is 8 wide, then one swing. Faster, but all-in on one card. The pieces are in the deck, so this line is available when the table is tapped out.
- **C. Cybermen Squadron myriad.** Seven mana. Cut; the top-end slot went to One, Borg Evolved.

The turn-8 target is an estimate. I did not goldfish the deck.

## 5. Template

**The Collective** (Field Manual `templates/the-collective`), a custom shape for exponential-spread engines:

37 lands / 9 mana / 8 card advantage / 12 drones / 6 evasion / 7 anthems and doublers / 4 finishers / 7 removal / 2 one-sided wipes / 7 protection = 99, plus Locutus.

Why not your two usual shapes:

- **Default (38/10/10/15/26):** one 26-card "plan" bucket hides whether each engine role is filled. This engine fails if any one of carriers, evasion or protection is thin.
- **8x8:** eight cards is too few for cheap carriers. The engine needs bodies on turns 1 to 3, and I wanted 12.

Mana is 9 instead of 10 because six of the nine are two-mana or less and four are artifact creatures that also carry the trigger. Lands are 37 with a low curve; `deck_check` reports 80% of opening hands hold 2 to 5 lands.

## 6. The 99 by package

**Mana (9):** Sol Ring, Arcane Signet, Talisman of Progress, Talisman of Hierarchy, Talisman of Dominance, Etherium Sculptor, Voyager Quickwelder, Ornithopter of Paradise, Foundry Inspector

**Card advantage (8):** Thopter Spy Network, Co-Option Adjutant, Research Thief, Hive Mind Coprocessor, Collective Override, Baleful Strix, Collation Trimatrix, Bident of Thassa

**Drones (12):** Ornithopter, Signal Pest, Federation Probe, Assembly Specialist, Antagonist Incorporator, Tenacious Drone, Vault Skirge, Gold-Forged Thopteryx, Hangarback Walker, Sai, Master Thopterist, Conquest Mission, Mirrodin Besieged

**Evasion (6):** Extraction Integrant, Skorpekh Lord, Borg Scout Sphere, On the Shoulders of Giants, Urza, Chief Artificer, Cyberdrive Awakener

**Anthems and doublers (7):** Tempered Steel, Primary Unimatrix Adjunct, Mondrak, Glory Dominus, Anointed Procession, Stridehangar Automaton, Jurati, Cordial Queen, Locutus, the One Who Speaks

**Finishers (4):** One, Borg Evolved, The Borg Queen, Bio-Asset Allocator, Akroma's Will

**Removal (7):** Swords to Plowshares, Path to Exile, Anguished Unmaking, Generous Gift, Dispatch, Void Rend, Deliver from Chaos

**One-sided wipes (2):** Their Name Is Death, Battle of Wolf 359

**Protection (7):** Clever Concealment, U.S.S. Defiant, Mirror Migrant, Guardian of Faith, Flawless Maneuver, Counterspell, Dovin's Veto, Negate

**Lands (37):** Command Tower, Exotic Orchard, City of Brass, Mana Confluence, Spire of Industry, Hallowed Fountain, Watery Grave, Godless Shrine, Tundra, Underground Sea, Scrubland, Sea of Clouds, Morphic Pool, Vault of Champions, Glacial Fortress, Drowned Catacomb, Isolated Chapel, Adarkar Wastes, Underground River, Caves of Koilos, Seachrome Coast, Concealed Courtyard, Darkslick Shores, Otawara, Soaring City, Eiganjo, Seat of the Empire, Seat of the Synod, Ancient Den, Vault of Whispers, Darksteel Citadel, Mirrex, Urza's Saga, Talon Gates of Madara, 2 Plains, 2 Island, 1 Swamp

Per-package Scryfall grids (from `scryfall_links`):

- Finishers: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22One%2C%20Borg%20Evolved%22%20or%20!%22The%20Borg%20Queen%22%20or%20!%22Bio-Asset%20Allocator%22%20or%20!%22Akroma's%20Will%22
- Anthems and doublers: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Tempered%20Steel%22%20or%20!%22Primary%20Unimatrix%20Adjunct%22%20or%20!%22Mondrak%2C%20Glory%20Dominus%22%20or%20!%22Anointed%20Procession%22%20or%20!%22Stridehangar%20Automaton%22%20or%20!%22Jurati%2C%20Cordial%20Queen%22%20or%20!%22Locutus%2C%20the%20One%20Who%20Speaks%22
- Drones: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Ornithopter%22%20or%20!%22Signal%20Pest%22%20or%20!%22Federation%20Probe%22%20or%20!%22Assembly%20Specialist%22%20or%20!%22Antagonist%20Incorporator%22%20or%20!%22Tenacious%20Drone%22%20or%20!%22Vault%20Skirge%22%20or%20!%22Gold-Forged%20Thopteryx%22%20or%20!%22Hangarback%20Walker%22%20or%20!%22Sai%2C%20Master%20Thopterist%22%20or%20!%22Conquest%20Mission%22%20or%20!%22Mirrodin%20Besieged%22
- Evasion: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Extraction%20Integrant%22%20or%20!%22Skorpekh%20Lord%22%20or%20!%22Borg%20Scout%20Sphere%22%20or%20!%22On%20the%20Shoulders%20of%20Giants%22%20or%20!%22Urza%2C%20Chief%20Artificer%22%20or%20!%22Cyberdrive%20Awakener%22
- Mana: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Sol%20Ring%22%20or%20!%22Arcane%20Signet%22%20or%20!%22Talisman%20of%20Progress%22%20or%20!%22Talisman%20of%20Hierarchy%22%20or%20!%22Talisman%20of%20Dominance%22%20or%20!%22Etherium%20Sculptor%22%20or%20!%22Voyager%20Quickwelder%22%20or%20!%22Ornithopter%20of%20Paradise%22%20or%20!%22Foundry%20Inspector%22
- Card advantage: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Thopter%20Spy%20Network%22%20or%20!%22Co-Option%20Adjutant%22%20or%20!%22Research%20Thief%22%20or%20!%22Hive%20Mind%20Coprocessor%22%20or%20!%22Collective%20Override%22%20or%20!%22Baleful%20Strix%22%20or%20!%22Collation%20Trimatrix%22%20or%20!%22Bident%20of%20Thassa%22
- Removal: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Swords%20to%20Plowshares%22%20or%20!%22Path%20to%20Exile%22%20or%20!%22Anguished%20Unmaking%22%20or%20!%22Generous%20Gift%22%20or%20!%22Dispatch%22%20or%20!%22Void%20Rend%22%20or%20!%22Deliver%20from%20Chaos%22
- One-sided wipes: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Their%20Name%20Is%20Death%22%20or%20!%22Battle%20of%20Wolf%20359%22
- Protection: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Clever%20Concealment%22%20or%20!%22U.S.S.%20Defiant%2C%20Mirror%20Migrant%22%20or%20!%22Guardian%20of%20Faith%22%20or%20!%22Flawless%20Maneuver%22%20or%20!%22Counterspell%22%20or%20!%22Dovin's%20Veto%22%20or%20!%22Negate%22

## 7. Every Scryfall query I ran, verbatim

All 22, in the order run. Filters for real searches: `id<=wub f:commander -is:gamechanger`.

| # | Feeds | Query |
|---|---|---|
| 1 | Commander | `locutus` |
| 2 | Drones (tag probe) | `!"Sai, Master Thopterist" (otag:repeatable-token-generator or otag:token-generator or otag:repeatable-creature-tokens or otag:synergy-artifact)` |
| 3 | Drones (tag probe) | `!"Sai, Master Thopterist" otag:repeatable-creature-tokens` |
| 4 | Drones | `id<=wub f:commander -is:gamechanger otag:repeatable-creature-tokens (o:thopter or o:"artifact creature token" or o:servo or o:myr or o:construct) mv<=4` |
| 5 | Drones, all packages | `id<=wub f:commander -is:gamechanger (t:borg or o:borg)` |
| 6 | Evasion (tag probe) | `!"Extraction Integrant" otag:gives-menace` |
| 7 | Evasion | `id<=wub f:commander -is:gamechanger (otag:gives-menace or otag:gives-flying or otag:gives-evasion or otag:gives-unblockable) (o:"artifact creatures you control" or o:"creatures you control have" or o:"creatures you control gain" or o:"creatures you control can't be blocked" or o:"each creature you control")` |
| 8 | Payoffs, card advantage | `id<=wub f:commander -is:gamechanger (o:"artifact creatures you control deal combat damage" or o:"creatures you control deal combat damage to a player" or o:"creature you control deals combat damage to a player" or (o:"artifact creatures you control have" o:"combat damage to a player"))` |
| 9 | Doublers | `id<=wub f:commander -is:gamechanger (otag:token-doubler or o:"twice that many of those tokens" or o:"those tokens plus")` |
| 10 | Reliability (broad pass) | `id<=wub f:commander -is:gamechanger ((otag:attack-trigger t:artifact) or o:"whenever you attack" or (o:"artifact creatures you control have" o:attacks)) mv<=6` |
| 11 | Reliability | `id<=wub f:commander -is:gamechanger otag:attack-trigger t:artifact t:creature mv<=5 -t:vehicle` |
| 12 | Drones | `id<=wub f:commander -is:gamechanger t:artifact t:creature mv<=2 (kw:flying or o:"can't be blocked" or kw:menace or o:"create a" or kw:shadow or kw:skulk)` |
| 13 | Mana | `id<=wub f:commander -is:gamechanger (otag:cost-reducer-artifact OR o:"artifact spells you cast cost")` |
| 14 | Mana | `id<=wub f:commander -is:gamechanger otag:mana-rock mv<=2` |
| 15 | Protection | `id<=wub f:commander -is:gamechanger (otag:phasing or o:"phase out" or o:"phases out") (o:"you control" or o:"it and") mv<=4` |
| 16 | Protection | `id<=wub f:commander -is:gamechanger (t:instant or o:flash) ((o:"you control gain indestructible" or o:"you control have indestructible" or o:"permanents you control gain hexproof and indestructible" or o:"artifacts you control gain") or (otag:counterspell mv<=2))` |
| 17 | One-sided wipes | `id<=wub f:commander -is:gamechanger otag:board-wipe (o:nonartifact or o:"you don't control" or o:"your opponents control")` |
| 18 | Removal | `id<=wub f:commander -is:gamechanger otag:removal mv<=3 (t:instant or t:artifact or o:flash) (o:"target nonland permanent" or o:"target permanent" or o:"target creature" or o:"target artifact")` |
| 19 | Card advantage | `id<=wub f:commander -is:gamechanger otag:card-advantage o:artifact mv<=4 (o:"draw a card" or o:"draw two cards" or o:"draw cards") -o:"sacrifice"` |
| 20 | Lands | `id<=wub f:commander -is:gamechanger t:land (id=wu or id=ub or id=wb or id=wub or o:"any color") -o:"enters tapped" -t:basic` |
| 21 | Lands | `id<=wub f:commander -is:gamechanger t:land ((id>=wu or id>=ub or id>=wb) (o:"enters tapped unless" or o:"pay 2 life" or t:plains or t:island or t:swamp) or (id<=wub t:legendary o:channel) or o:"artifact creature" or o:"artifact land" or (t:artifact t:land))` |
| 22 | Finishers, anthems (second pass) | `id<=wub f:commander -is:gamechanger (o:"artifact creatures you control get" or o:"artifact creatures you control have" or o:"for each artifact you control" o:"creatures you control get" or o:"artifact creatures you control gain")` |

What the queries did and did not establish:

- Query 10 returned 269 results and only 175 were shown, and the output was too large to read in full. I narrowed it to query 11 and read all 66 of that. Non-artifact "whenever you attack" cards were not reviewed.
- Queries 14, 16, 18, 19 and 20 returned more matches than were shown (56, 179, 458, 131 and 125 matches; 40, 60, 45, 50 and 90 shown). I picked from what was shown, sorted by EDHREC rank.
- Tags I probed against an exemplar: `repeatable-creature-tokens` (Sai) and `gives-menace` (Extraction Integrant). Tags taken from the Field Manual registry: `cost-reducer-artifact`, `token-doubler`, `attack-trigger`, `board-wipe`, `mana-rock`, `phasing`, `removal`. Tags I used without a probe: `gives-flying`, `gives-evasion`, `gives-unblockable`, `card-advantage`, `counterspell`. Each query using them also has `o:` phrases, and each returned on-topic cards, but I cannot say those five tag names are all real.
- Query 2 was a combined probe and does not show which of its four tags matched; query 3 settled it.

**Try the drill yourself:** pick an exemplar that does one job (Extraction Integrant for team menace), run `!"Extraction Integrant" otag:gives-menace`, and if it comes back, drop the tag into `id<=wub f:commander -is:gamechanger`. A good next probe is a tag for "deals combat damage to a player" payoffs; the registry lists it as wanted and I fell back on `o:` phrases in query 8.

## 8. Considered and cut

Only cards whose text I read in a search result or lookup.

**Drones**
- Type-03 Borg Vessel: was in the first fill, then cut. Its Borg-per-spell line sits after the 7+ station symbol, so it needs 7 charge counters. Below that it is a four-mana cost reducer. It is on the maybeboard.
- Network Disruptor: lost the one-mana flyer slot to Federation Probe, whose +1/+1 mode can make a 0-power carrier deal damage for a turn.
- Stratagem Emulator: three mana and only pays when it dies.
- Efficient Construction: Sai's trigger for four mana.
- Retrofitter Foundry: needs mana every turn.
- Maturation Chamber: slow; charge first, then {4} at sorcery speed.
- Myr Sire: Tenacious Drone does the same with 2 power.

**Evasion**
- Organic Avulsion Unit: {2} every turn for menace the deck has from three static sources.
- Magnetic Flux: one turn of flying.
- Workshop Elders: seven mana.
- Borg Cube: team flying only at 12 charge counters.
- Borg Incursion: one color of protection is narrow, and it is not wipe protection.
- Akroma's Memorial: seven mana.

**Anthems and doublers**
- Ojer Taq, Deepest Foundation: triples creature tokens at six mana. Cut to keep the deck at a Bracket 2 pace. First card in if you want more power.
- Exalted Sunborn, Elspeth, Storm Slayer: third and fourth doublers. Two plus Stridehangar is enough at this bracket.
- Class-4 Tactical Cube: its +1/+1 needs 7 charge counters.
- Master of Etherium, Chief of the Foundry: +1/+1 at three mana; Locutus, the One Who Speaks does it for two.
- Iron Man, Modern Marvel: lost the slot to Primary Unimatrix Adjunct.
- Supplementation Node: counters grow slowly next to a flat +2/+2.
- Urza, Prince of Kroog: +2/+2 at four mana on a nonartifact body.
- Borg Queen, Perfection Manifest: six mana for +2/+0.

**Finishers**
- Cybermen Squadron: a real alternate plan, but seven mana.
- Korok, Liberated Rage: at most +3/+3 and only when Korok attacks.
- Moonshaker Cavalry: eight mana.
- Virulent Silencer: counts only nontoken artifact creatures.

**Card advantage**
- Reconnaissance Mission: same trigger as Bident of Thassa, which is also an artifact.
- Enduring Curiosity: fourth copy of draw-per-hit.
- Sharding Sphinx: six mana.
- Losheel, Clockwork Scholar: one card per turn at most.
- Vedalken Archmage: draws on cast; token Borg are not cast.
- Reclamation Specialist: sacrifices the carriers.

**Mana**
- Fellwar Stone: the ninth slot went to an artifact creature.
- Mind Stone: colorless only.
- Springleaf Drum, Chief Engineer, Ambulatory Reactor: tap creatures that should attack.
- Cloud Key: Foundry Inspector does the same job on a body.
- Urza, Lord Protector: not an artifact creature; three reducers already in.
- Mox Opal: fast mana beyond Sol Ring is above the Bracket 2 pace.

**Removal**
- Stroke of Midnight: overlaps Generous Gift.
- Despark: cannot hit mana value 3 or less.
- Infernal Grasp: creature-only destroy.

**One-sided wipes**
- Join the Collective: seven mana and destroys our artifact creatures too.
- Organic Extinction: ten mana.
- Winds of Abandon: overloaded, each opponent may fetch a basic land per creature exiled.
- Crystalline Entity: eight mana.

**Protection**
- Teferi's Protection: **Game Changer**, not allowed at Bracket 2.
- Teferi's Veil: attackers phase out at end of combat, leaving none home to block.
- Unbreakable Formation: indestructible only; Flawless Maneuver is free.
- Swan Song: only enchantment, instant and sorcery spells.
- An Offer You Can't Refuse: gives the opponent two Treasures.
- Cryptothrall: hexproof does not stop wipes.
- Death Is Irrelevant: eight mana, indestructible only.
- Haystack: one creature per activation.

**Lands**
- Inkmoth Nexus: an infect kill is off-plan.
- Glimmervoid: sacrificed if a wipe leaves no artifacts.
- Plaza of Heroes: colored mana depends on legendary cards.
- Raffine's Tower: enters tapped.
- Cavern of Souls: one creature type; ours are spread out.

## 9. Field Orders

### Opening hand and turns 1 to 3
- Keep 2 to 4 lands with at least one play costing 2 or less. A two-land hand needs a mana rock or a cost reducer.
- Turns 1 to 2: carriers and rocks. **Flyers first** (Federation Probe, Vault Skirge, Gold-Forged Thopteryx, Baleful Strix).
- A two-mana rock on turn 2 lets you cast **Locutus on turn 3**. Without one, turn 4.
- **Ornithopter, Signal Pest and Ornithopter of Paradise have 0 power.** They make no Borg until an anthem is out (Locutus, the One Who Speaks; Tempered Steel; The Borg Queen; Skorpekh Lord for the others).

### Sequencing with Locutus
- Cast Locutus **before combat**, then attack with artifact creatures that were already out. He does not need to attack himself.
- Tokens made by combat damage **cannot attack this combat**.
- Locutus's trigger and the stacked payoffs (Antagonist Incorporator, Co-Option Adjutant, Research Thief, Hive Mind Coprocessor, Bident of Thassa) are **per creature**. Jurati and Thopter Spy Network trigger **once per damage step for each player hit**, so send attackers at every opponent you can connect with.
- Antagonist Incorporator is a second, separate trigger: keep {1} open per attacker you expect to connect.
- **Stridehangar Automaton before the doubler.** You choose the order: add the Thopter first, then double. N tokens become 2N+2 instead of 2N+1.
- Station costs an attack: it taps another untapped creature at sorcery speed. **Borg Scout Sphere** needs 6 charge counters for team flying; tap creatures with total power 6 (Locutus alone gives 3). **U.S.S. Defiant** is here for its enter trigger: leave it unstationed, because below 8 counters it is not a creature and creature wipes miss it.
- Cast artifacts after Sai, Mirrodin Besieged (choose Mirran) or Conquest Mission is out. The first two trigger when you cast an artifact spell; Conquest Mission triggers when a nontoken artifact enters, which includes the artifact lands.
- Collective Override is cast **after attackers are declared**. With Locutus on the battlefield choose both modes: a Borg and a card for each attacking creature.

### Closing the game (target: turn 8 or later)
- Primary: a wide board with team flying or menace, then an anthem or double strike.
- Double strike means two combat damage steps: every hit trigger fires in each. Tokens from the first step still do not join the attack.
- Akroma's Will with Locutus out: choose both modes. Use it as the finisher when the table is tapped out, or hold it as a destroy-wipe answer.
- Backup: **Bio-Asset Allocator**. Each attacking artifact creature drains each opponent for 1 on attack, blocked or not. Double strike does not double it.
- Bracket 2 expects games to reach turn 8. If you could kill one player on turn 6, spread the damage instead; the engine grows either way.

### What to hold
- From the turn your board is worth wiping, hold **one phasing effect or one counterspell** and the mana for it.
- **Clever Concealment has convoke.** After you attack, your attackers are tapped, but Borg tokens created that combat are untapped and can pay for it on an opponent's turn.
- Flawless Maneuver is free while Locutus is on the battlefield. If he is in the command zone it costs {2}{W}.
- Hold a doubler or an anthem in hand when you are already the biggest board. A second wave after a wipe matters more than a faster first one.
- Once you have five lands, keep Otawara in hand instead of playing it: channel it to return Locutus to hand in response to a wipe, then recast him from hand with no commander tax.

### Wipe types: what each protection card stops and does not stop

| Protection | Destroy | Exile | -X/-X | Sacrifice | Does not stop |
|---|---|---|---|---|---|
| Clever Concealment (phasing, any number of nonland permanents) | yes | yes | yes | yes | a wipe cast after your permanents return on your next turn |
| Guardian of Faith (phasing, other creatures) | yes | yes | yes | yes | anything aimed at itself or at noncreature permanents (Tempered Steel, Anointed Procession, Bident, rocks) |
| U.S.S. Defiant (phasing, itself and one creature) | one creature | one creature | one creature | one creature | the rest of the board |
| Talon Gates of Madara ({4} from hand, one creature) | one creature | one creature | one creature | one creature | the rest of the board |
| Otawara (bounce) | Locutus only | Locutus only | Locutus only | Locutus only | the rest of the board |
| Flawless Maneuver, Akroma's Will (indestructible) | yes | **no** | **no** | **no** | exile, -X/-X, sacrifice |
| Counterspell | yes | yes | yes | yes | wipes from abilities |
| Dovin's Veto, Negate | yes | yes | yes | yes | creature spells whose enter trigger is the wipe; wipes from abilities |
| Ward {2} (Gold-Forged Thopteryx, One, Borg Evolved) | no | no | no | no | any wipe; it only taxes targeted removal |

- Phased-out permanents return during your untap step and can attack that turn. While they are gone they cannot block, and their static abilities are off: if Locutus phases out alone, the creatures left behind lose his trigger until he returns.

### Play around
- **Your own wipes hit your nonartifact creatures**: Sai, Mondrak, Urza, Chief Artificer and Guardian of Faith die to Their Name Is Death and shrink under Battle of Wolf 359. Cast the wipe first, then those creatures.
- Battle of Wolf 359 counts your artifact creatures when it resolves. Indestructible does not save a nonartifact creature from -X/-X.
- Opposing flyers and reach block your Thopters. Menace and flying together beat a single flying blocker.
- A compounding board is the table's first wipe target. Do not empty your hand onto a board that is already winning.
- Life total: City of Brass, Mana Confluence, the three painlands, the Talismans, Vault Skirge's Phyrexian mana, Anguished Unmaking, Hive Mind Coprocessor and Collation Trimatrix all cost life. Locutus's lifelink only counts damage he deals himself.

### Tell the table (Bracket 2)
- No Game Changers.
- No two-card infinite combo that I found. I checked pairs by reading card text, not against Commander Spellbook.
- One tutor: **Urza's Saga** chapter III finds an artifact with mana cost {0} or {1} (Sol Ring, Ornithopter, Signal Pest).
- Two token doublers and one add-one effect. The deck can make very large boards; the target is a turn-8 finish.

## 10. Claims audit

An independent subagent that had not seen the build checked 38 numbered rules claims against `card_lookup` and `card_rulings` only. **All 38 held; nothing was struck.**

Eight verdicts rest on general rules knowledge, not on text the auditor fetched: 0 damage is not dealt; tokens made by damage cannot attack that combat; "one or more" triggers fire once per damage step per player; double strike fires hit triggers twice; attack triggers ignore blocks; no commander tax from hand; indestructible does not stop exile, -X/-X or sacrifice; counterspells do not counter abilities. The "one or more" rule is backed by the Thopter Spy Network ruling I fetched; the Jurati rulings do not address it.

Details the auditor added, now reflected above where they matter:
- Bident of Thassa's draw is optional.
- Station needs an untapped creature.
- Conquest Mission makes two Borg once it has six or more quest counters.
- A Mondrak with an indestructible counter survives Their Name Is Death.
- Collation Trimatrix's draw also needs three untapped artifact creatures.

One error I caught myself before the audit: Type-03 Borg Vessel's token line only works at 7+ charge counters. I had filed it as a cheap token maker. It was cut for Mirrodin Besieged.

## 11. Assumptions made in your absence

| Decision | What I assumed | Why |
|---|---|---|
| Commander | Locutus of Borg, not Locutus, the One Who Speaks | The first is the engine; the second is a support card. |
| Bracket | 2 | Your pod's stated bracket. Your prompt said "none of the limits", which I read as freedom over budget and template, not permission to outgun the pod in game 2. |
| Power within Bracket 2 | No Game Changers, no Mox Opal, no Ojer Taq, two doublers | Your pod sees turn-7 finishes. I targeted turn 8 so the deck is on the bracket floor. Ojer Taq and Exalted Sunborn are the first two cards in if you want more. |
| Budget | None | "Buy once, cry once." Original dual lands are in. |
| Win plan | Plan A, wide evasive alpha | Most resilient to single removal. |
| Template | The Collective (custom) | Reasons in section 5. |
| House rules | None | None were in your context. |
| Tutors | Urza's Saga is acceptable | Tutors are allowed at Bracket 2; it is named for the table. |
| Export format | Archidekt text | No format was in your context; it is the tool's default. |

Things I did not do:

- **No goldfish.** The turn-8 target and the "Locutus on turn 3" line are untested.
- **No Commander Spellbook check** for infinite combos.
- **No Briefing sheet.** `deck_sheet` was off limits for this run, so this file stands in for it.
- **Most lands were not looked up one by one.** I read their text in search results 20 and 21 and looked up six individually. `deck_check` reported no legality or color-identity errors.
- **No price check.** I did not total the list.

## 12. Export (Archidekt)

```
1x Locutus of Borg [Commander{top}]
1x Sol Ring [Mana]
1x Arcane Signet [Mana]
1x Talisman of Progress [Mana]
1x Talisman of Hierarchy [Mana]
1x Talisman of Dominance [Mana]
1x Etherium Sculptor [Mana]
1x Voyager Quickwelder [Mana]
1x Ornithopter of Paradise [Mana]
1x Foundry Inspector [Mana]
1x Thopter Spy Network [Card Advantage]
1x Co-Option Adjutant [Card Advantage]
1x Research Thief [Card Advantage]
1x Hive Mind Coprocessor [Card Advantage]
1x Collective Override [Card Advantage]
1x Baleful Strix [Card Advantage]
1x Collation Trimatrix [Card Advantage]
1x Bident of Thassa [Card Advantage]
1x Ornithopter [Drones]
1x Signal Pest [Drones]
1x Federation Probe [Drones]
1x Assembly Specialist [Drones]
1x Antagonist Incorporator [Drones]
1x Tenacious Drone [Drones]
1x Vault Skirge [Drones]
1x Gold-Forged Thopteryx [Drones,Protection]
1x Hangarback Walker [Drones]
1x Sai, Master Thopterist [Drones]
1x Conquest Mission [Drones]
1x Mirrodin Besieged [Drones]
1x Extraction Integrant [Evasion]
1x Skorpekh Lord [Evasion]
1x Borg Scout Sphere [Evasion,Card Advantage]
1x On the Shoulders of Giants [Evasion]
1x Urza, Chief Artificer [Evasion]
1x Cyberdrive Awakener [Evasion]
1x Tempered Steel [Anthems & Doublers]
1x Primary Unimatrix Adjunct [Anthems & Doublers]
1x Mondrak, Glory Dominus [Anthems & Doublers]
1x Anointed Procession [Anthems & Doublers]
1x Stridehangar Automaton [Anthems & Doublers]
1x Jurati, Cordial Queen [Anthems & Doublers]
1x Locutus, the One Who Speaks [Anthems & Doublers]
1x One, Borg Evolved [Finishers]
1x The Borg Queen [Finishers]
1x Bio-Asset Allocator [Finishers]
1x Akroma's Will [Finishers,Protection]
1x Swords to Plowshares [Removal]
1x Path to Exile [Removal]
1x Anguished Unmaking [Removal]
1x Generous Gift [Removal]
1x Dispatch [Removal]
1x Void Rend [Removal]
1x Deliver from Chaos [Removal]
1x Their Name Is Death [One-sided Wipes]
1x Battle of Wolf 359 [One-sided Wipes]
1x Clever Concealment [Protection]
1x U.S.S. Defiant, Mirror Migrant [Protection]
1x Guardian of Faith [Protection]
1x Flawless Maneuver [Protection]
1x Counterspell [Protection]
1x Dovin's Veto [Protection]
1x Negate [Protection]
1x Command Tower [Lands]
1x Exotic Orchard [Lands]
1x City of Brass [Lands]
1x Mana Confluence [Lands]
1x Spire of Industry [Lands]
1x Hallowed Fountain [Lands]
1x Watery Grave [Lands]
1x Godless Shrine [Lands]
1x Tundra [Lands]
1x Underground Sea [Lands]
1x Scrubland [Lands]
1x Sea of Clouds [Lands]
1x Morphic Pool [Lands]
1x Vault of Champions [Lands]
1x Glacial Fortress [Lands]
1x Drowned Catacomb [Lands]
1x Isolated Chapel [Lands]
1x Adarkar Wastes [Lands]
1x Underground River [Lands]
1x Caves of Koilos [Lands]
1x Seachrome Coast [Lands]
1x Concealed Courtyard [Lands]
1x Darkslick Shores [Lands]
1x Otawara, Soaring City [Lands,Protection]
1x Eiganjo, Seat of the Empire [Lands,Removal]
1x Seat of the Synod [Lands]
1x Ancient Den [Lands]
1x Vault of Whispers [Lands]
1x Darksteel Citadel [Lands]
1x Mirrex [Lands]
1x Urza's Saga [Lands,Drones]
1x Talon Gates of Madara [Lands,Protection]
2x Plains [Lands]
2x Island [Lands]
1x Swamp [Lands]
1x Type-03 Borg Vessel [Maybeboard{noDeck}{noPrice}]
```

## 13. Final `deck_check` output (full text)

```
INFO
- Color identity: BUW
- Deck size: 100 / 100
- Two-card infinite combos are not checked automatically. Check suspicious pairs on Commander Spellbook.
- Lands: 37 / 37
- Mana: 9 / 9
- Card Advantage: 8 / 8
- Drones: 12 / 12
- Evasion: 6 / 6
- Anthems & Doublers: 7 / 7
- Finishers: 4 / 4
- Removal: 7 / 7
- One-sided Wipes: 2 / 2
- Protection: 7 / 7
- Opening hands with 2-5 lands: 80%. With fewer than 3 lands: 48%.
- Win plan (turn 8+): Wide evasive alpha: 12+ artifact creatures with team flying or menace, pumped by a team anthem (Tempered Steel, The Borg Queen) or given double strike (One, Borg Evolved; Primary Unimatrix Adjunct; Akroma's Will), swung across the table over turns 8-9. | Backup: Bio-Asset Allocator: every attacking artifact creature drains each opponent for 1 on attack, blocked or not. Works when the table has blockers or fog effects that stop combat damage. | Alternates: Plan B (not chosen as primary): double-strike burst. Hold One, Borg Evolved or Akroma's Will until the board is 8+ wide, then one swing with two damage steps. Faster but all-in on one card.; Plan C (considered, cut): Cybermen Squadron myriad. Seven mana, and the top-end slot went to One, Borg Evolved.
- Engine: Exponential spread (engines/exponential-spread)
- Role "Cheap carriers": 17 cards
- Role "Evasion for the class": 8 cards
- Role "Stacked payoffs on the same trigger": 7 cards
- Role "Multipliers": 8 cards
- Role "Reliability": 3 cards
- Role "Protection by wipe type": 11 cards
- Wipe answers read from card text (verify each). destroy: Akroma's Will, Clever Concealment, U.S.S. Defiant, Mirror Migrant, Guardian of Faith, Flawless Maneuver, Counterspell, Dovin's Veto, Negate | exile: Clever Concealment, U.S.S. Defiant, Mirror Migrant, Guardian of Faith, Counterspell, Dovin's Veto, Negate | -X/-X: Clever Concealment, U.S.S. Defiant, Mirror Migrant, Guardian of Faith, Counterspell, Dovin's Veto, Negate | sacrifice: Clever Concealment, U.S.S. Defiant, Mirror Migrant, Guardian of Faith, Counterspell, Dovin's Veto, Negate
- Saved queries: 21
- Considered and cut: 61
- Claims audit: 2026-12-06 by Fresh subagent with no view of the build; it used only card_lookup and card_rulings
```

Zero errors, zero warnings. Two INFO lines need your attention:

- "With fewer than 3 lands: 48%" of opening hands. Six of the nine mana cards cost 2 or less, which is why I stayed at 37 lands. If you mulligan too often in testing, swap Cyberdrive Awakener for a 38th land.
- The wipe-answer line lists U.S.S. Defiant next to Clever Concealment. The tool reads card text; Defiant saves one creature, not the board. The matrix in section 9 is the accurate version.
