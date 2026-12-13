# Locutus: The Collective (Bracket 2), build notes

Built 2026-12-06 through the `mtg-deck` tools, Drills 1-9, cadet mode. Deck file: `locutus.deck.json` in this folder. Every card in the list was checked with `card_lookup`; every rules line in the Field Orders went through an independent audit (section 10).

You were not reachable during the build, so the four decisions that normally wait for your sign-off (commander, win plan, template, bracket) are mine. They are listed in section 9 with reasons. Overrule any of them and I will rebuild from that point.

## 1. Commander

**Locutus of Borg** {1}{W}{U}{B}, Legendary Artifact Creature, Borg, 3/3, lifelink.
"Artifact creatures you control have 'Whenever this creature deals combat damage to a player, create a 1/1 colorless Borg artifact creature token.'"
Colour identity white-blue-black. Not a Game Changer.

Two cards answer to "Locutus". The other is **Locutus, the One Who Speaks** ({W}{B}, 1/1, "Artifact creatures you control get +1/+1", discard for 2 damage). I chose Locutus of Borg: it is the three-colour engine card, and the other is an anthem with no engine. The One Who Speaks is also left out of the 99 because +1/+1 makes Borgs 2/2 and turns off Tetsuko (section 3).

## 2. The engine and its roles

**Exponential spread** (Field Manual page `engines/exponential-spread`). Locutus rewards each artifact creature that connects with a new artifact creature, and the new one carries the same trigger. Two hits this turn mean four attackers next turn. Growth depends on the number of bodies that connect, not on their size.

Event chain for "deals combat damage to a player", and what the deck plays at each step:

| Step | Role | Cards |
|---|---|---|
| A creature attacks | reliability: pays even when blocked | Bio-Asset Allocator, Collective Override, Throne of the God-Pharaoh |
| Blockers | enabler | Tetsuko, On the Shoulders of Giants, Extraction Integrant, Skorpekh Lord, Urza, Borg Scout Sphere, Delney |
| Damage to a player | payoff | Locutus, Antagonist Incorporator, Co-Option Adjutant, Reconnaissance Mission, Curiosity Crafter, Thopter Spy Network, Jurati |
| After damage (tokens made) | amplifier | Mondrak, Anointed Procession, Ojer Taq, Stridehangar Automaton, Pactdoll Terror, Idol of Oblivion |

The six roles the engine page asks for:

| Role | Cards |
|---|---|
| Cheap carriers | Network Disruptor, Federation Probe, Silver Raven, Swooping Lookout, Hope of Ghirapur, Vault Skirge, Malcator's Watcher, Assembly Specialist, Baleful Strix, Steelswarm Operator, Etherium Sculptor, Sai, Skrelv's Hive, Conquest Mission, Thopter Spy Network |
| Evasion for the class | Tetsuko Umezawa, On the Shoulders of Giants, Extraction Integrant, Skorpekh Lord, Urza Chief Artificer, Borg Scout Sphere, Delney, One Borg Evolved, Akroma's Will |
| Stacked payoffs on the same trigger | Antagonist Incorporator, Co-Option Adjutant, Reconnaissance Mission, Curiosity Crafter, Thopter Spy Network, Jurati |
| Multipliers | Mondrak, Anointed Procession, Ojer Taq, Stridehangar Automaton, Delney, Primary Unimatrix Adjunct, One, Akroma's Will |
| Reliability | Bio-Asset Allocator, Pactdoll Terror, Throne of the God-Pharaoh, Collective Override, Idol of Oblivion, Losheel |
| Protection by wipe type | Clever Concealment, Guardian of Faith, U.S.S. Defiant, Talon Gates of Madara, Flawless Maneuver, Akroma's Will, Dovin's Veto, Negate, Otawara |

## 3. Synergy points

1. The Borg tokens are artifact creatures, so they carry Locutus's trigger. That is what makes growth compound.
2. The trigger needs damage, not size. A 1/1 that connects is worth as much as a 5/5. The deck runs many cheap evasive bodies and skips 0-power carriers, which deal no damage and make no Borg.
3. Evasion for the whole class beats anthems: Tetsuko (power or toughness 1 or less can't be blocked), On the Shoulders of Giants (historic creatures fly, and artifacts are historic), menace from Extraction Integrant, Skorpekh Lord and Urza, flying from a stationed Borg Scout Sphere.
4. **Stay small.** Delney makes abilities of creatures with power 2 or less trigger an additional time, so a 1/1 Borg's hit makes two Borgs. This is why the deck plays no permanent +2 anthem (Tempered Steel was cut for exactly this).
5. Stacked payoffs sit on the same hit: a card (Co-Option Adjutant, Reconnaissance Mission, Curiosity Crafter) and another Borg for {1} (Antagonist Incorporator).
6. Multipliers: Mondrak and Anointed Procession double tokens, Ojer Taq triples creature tokens, Stridehangar adds a Thopter to each token event, double strike gives two damage steps.
7. Reliability when hits fail: Bio-Asset Allocator, Pactdoll Terror, Throne of the God-Pharaoh; Thopter Spy Network and Skrelv's Hive make a body every upkeep.
8. Lifelink on Locutus, Vault Skirge and One pays for the painlands, Talismans and Skrelv's Hive.

## 4. Win plan

- **Primary:** combat with a compounding artifact swarm. Evasive 1/1 artifact creatures each make a Borg per hit, doublers and double strike multiply the hits, and One, Borg Evolved or Akroma's Will (both modes with Locutus out) turns the swarm lethal across the table.
- **Backup (needs no combat damage):** Bio-Asset Allocator drains each opponent 1 per attacking artifact creature, blocked or not. Pactdoll Terror drains each opponent 1 per artifact that enters, tokens included. Throne of the God-Pharaoh drains each opponent for each tapped creature you control at your end step.
- **Pieces:** Locutus of Borg, One Borg Evolved, Akroma's Will, Primary Unimatrix Adjunct, Mondrak, Bio-Asset Allocator, Pactdoll Terror, Throne of the God-Pharaoh.
- **Target turn: 8.** The Bracket 2 floor is turn 8. Your pod sees turn-7 finishes, so turn 8 keeps the deck inside the bracket and competitive at your table. This number is a target, not a test result: the deck has not been goldfished. If it kills on turn 6 for you, take out Delney or Ojer Taq first.
- **Not a plan:** poison. Only Skrelv's Hive and Mirrex make toxic Mites.

Two other plans I weighed and did not choose:
- *Big-anthem beatdown* (Tempered Steel, the Borg Queens, Class-4 Tactical Cube). Fewer, larger hits. It gives up Tetsuko and Delney and makes fewer Borgs per turn.
- *Myriad* (Cybermen Squadron). Each nonlegendary artifact creature attacks every opponent. The strongest single card the searches found, but 7 mana. It is the first card in if games run long.

## 5. Template

**The Collective** (Field Manual `templates/the-collective`), a custom shape for exponential-spread engines:

| Slot | Count | Why |
|---|---|---|
| Lands | 37 | 9 mana cards and a low curve; 6 utility lands double as engine or protection cards |
| Mana | 9 | 6 two-mana-or-less rocks for a turn-3 Locutus, 3 artifact creatures that also carry the trigger |
| Card Advantage | 8 | draw stacked on the hit trigger, plus draw that works without hits |
| Drones | 12 | the engine needs more cheap carriers than an 8-card package allows |
| Evasion | 6 | the trigger needs hits |
| Multipliers | 7 | doublers, trigger doubler, double strike |
| Finishers | 4 | one combat closer, three drains |
| Removal | 7 | cheap, instant |
| One-Sided Wipes | 2 | both spare artifact creatures |
| Protection | 7 | chosen by wipe type: 3 phasing, 2 indestructible, 2 counterspells |

Why not your two usual shapes: the default's single 26-card "plan" bucket hides whether each of the six engine roles is filled, and 8x8 caps the carrier package at about eight when this engine wants twelve or more. You said either template or an invented one was fine.

Try it yourself: pick one exemplar for a role (say Tetsuko for "evasion for small creatures"), run `!"Tetsuko Umezawa, Fugitive" otag:<tag>` for a few tag guesses, and see what the tag that returns her brings back inside `id<=wub f:commander -is:gamechanger`. I probed only one evasion tag by exemplar (`gives-flying`); `gives-menace` and `gives-evasion` were used in an OR without their own probes, so that query is a good one for you to tighten.

## 6. Decklist (100)

**Commander:** Locutus of Borg

**Mana (9):** Sol Ring, Arcane Signet, Talisman of Progress, Talisman of Hierarchy, Talisman of Dominance, Fellwar Stone, Etherium Sculptor, Voyager Quickwelder, Steelswarm Operator

**Card Advantage (8):** Co-Option Adjutant, Thopter Spy Network, Reconnaissance Mission, Curiosity Crafter, Idol of Oblivion, Collective Override, Baleful Strix, Losheel Clockwork Scholar

**Drones (12):** Network Disruptor, Federation Probe, Silver Raven, Swooping Lookout, Hope of Ghirapur, Vault Skirge, Malcator's Watcher, Assembly Specialist, Antagonist Incorporator, Sai Master Thopterist, Skrelv's Hive, Conquest Mission

**Evasion (6):** Tetsuko Umezawa Fugitive, Extraction Integrant, Skorpekh Lord, Borg Scout Sphere, On the Shoulders of Giants, Urza Chief Artificer

**Multipliers (7):** Mondrak Glory Dominus, Anointed Procession, Ojer Taq Deepest Foundation, Delney Streetwise Lookout, Primary Unimatrix Adjunct, Jurati Cordial Queen, Stridehangar Automaton

**Finishers (4):** One Borg Evolved, Bio-Asset Allocator, Pactdoll Terror, Throne of the God-Pharaoh

**Removal (7):** Swords to Plowshares, Dispatch, Infernal Grasp, Anguished Unmaking, Generous Gift, Void Rend, Deliver from Chaos

**One-Sided Wipes (2):** Their Name Is Death, Battle of Wolf 359

**Protection (7):** Clever Concealment, Guardian of Faith, U.S.S. Defiant Mirror Migrant, Flawless Maneuver, Akroma's Will, Dovin's Veto, Negate

**Lands (37):** Command Tower, Exotic Orchard, Arcane Sanctum, Raffine's Tower, Watery Grave, Hallowed Fountain, Godless Shrine, Glacial Fortress, Isolated Chapel, Drowned Catacomb, Caves of Koilos, Underground River, Adarkar Wastes, Morphic Pool, Sea of Clouds, Vault of Champions, Seachrome Coast, Concealed Courtyard, Darkslick Shores, Spire of Industry, Otawara Soaring City, Urza's Saga, Inventors' Fair, Mirrex, Darksteel Citadel, Talon Gates of Madara, 5 Plains, 3 Island, 3 Swamp

**Tutors (tell the table):** Urza's Saga (chapter III finds an artifact with mana cost {0} or {1}) and Inventors' Fair (any artifact).
**Bracket 2 check:** no Game Changers (Teferi's Protection was looked up, flagged, and left out), no extra turns, no mass land destruction. Five suspicious pairs were checked for loops by the auditor and none loops. Commander Spellbook was not consulted.

### Archidekt import text

```
1x Locutus of Borg [Commander{top}]
1x Sol Ring [Mana]
1x Arcane Signet [Mana]
1x Talisman of Progress [Mana]
1x Talisman of Hierarchy [Mana]
1x Talisman of Dominance [Mana]
1x Fellwar Stone [Mana]
1x Etherium Sculptor [Mana]
1x Voyager Quickwelder [Mana]
1x Steelswarm Operator [Mana]
1x Co-Option Adjutant [Card Advantage]
1x Thopter Spy Network [Card Advantage]
1x Reconnaissance Mission [Card Advantage]
1x Curiosity Crafter [Card Advantage]
1x Idol of Oblivion [Card Advantage]
1x Collective Override [Card Advantage]
1x Baleful Strix [Card Advantage]
1x Losheel, Clockwork Scholar [Card Advantage]
1x Network Disruptor [Drones]
1x Federation Probe [Drones]
1x Silver Raven [Drones]
1x Swooping Lookout [Drones]
1x Hope of Ghirapur [Drones]
1x Vault Skirge [Drones]
1x Malcator's Watcher [Drones]
1x Assembly Specialist [Drones]
1x Antagonist Incorporator [Drones]
1x Sai, Master Thopterist [Drones]
1x Skrelv's Hive [Drones]
1x Conquest Mission [Drones]
1x Tetsuko Umezawa, Fugitive [Evasion]
1x Extraction Integrant [Evasion]
1x Skorpekh Lord [Evasion]
1x Borg Scout Sphere [Evasion]
1x On the Shoulders of Giants [Evasion]
1x Urza, Chief Artificer [Evasion]
1x Mondrak, Glory Dominus [Multipliers]
1x Anointed Procession [Multipliers]
1x Ojer Taq, Deepest Foundation // Temple of Civilization [Multipliers]
1x Delney, Streetwise Lookout [Multipliers]
1x Primary Unimatrix Adjunct [Multipliers]
1x Jurati, Cordial Queen [Multipliers]
1x Stridehangar Automaton [Multipliers]
1x One, Borg Evolved [Finishers]
1x Bio-Asset Allocator [Finishers]
1x Pactdoll Terror [Finishers]
1x Throne of the God-Pharaoh [Finishers]
1x Swords to Plowshares [Removal]
1x Dispatch [Removal]
1x Infernal Grasp [Removal]
1x Anguished Unmaking [Removal]
1x Generous Gift [Removal]
1x Void Rend [Removal]
1x Deliver from Chaos [Removal]
1x Their Name Is Death [One-Sided Wipes]
1x Battle of Wolf 359 [One-Sided Wipes]
1x Clever Concealment [Protection]
1x Guardian of Faith [Protection]
1x U.S.S. Defiant, Mirror Migrant [Protection]
1x Flawless Maneuver [Protection]
1x Akroma's Will [Protection]
1x Dovin's Veto [Protection]
1x Negate [Protection]
1x Command Tower [Lands]
1x Exotic Orchard [Lands]
1x Arcane Sanctum [Lands]
1x Raffine's Tower [Lands]
1x Watery Grave [Lands]
1x Hallowed Fountain [Lands]
1x Godless Shrine [Lands]
1x Glacial Fortress [Lands]
1x Isolated Chapel [Lands]
1x Drowned Catacomb [Lands]
1x Caves of Koilos [Lands]
1x Underground River [Lands]
1x Adarkar Wastes [Lands]
1x Morphic Pool [Lands]
1x Sea of Clouds [Lands]
1x Vault of Champions [Lands]
1x Seachrome Coast [Lands]
1x Concealed Courtyard [Lands]
1x Darkslick Shores [Lands]
1x Spire of Industry [Lands]
1x Otawara, Soaring City [Lands]
1x Urza's Saga [Lands]
1x Inventors' Fair [Lands]
1x Mirrex [Lands]
1x Darksteel Citadel [Lands]
1x Talon Gates of Madara [Lands]
5x Plains [Lands]
3x Island [Lands]
3x Swamp [Lands]
```

### Per-package Scryfall links

- Commander: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Locutus%20of%20Borg%22
- Finishers: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22One%2C%20Borg%20Evolved%22%20or%20!%22Bio-Asset%20Allocator%22%20or%20!%22Pactdoll%20Terror%22%20or%20!%22Throne%20of%20the%20God-Pharaoh%22
- Multipliers: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Mondrak%2C%20Glory%20Dominus%22%20or%20!%22Anointed%20Procession%22%20or%20!%22Ojer%20Taq%2C%20Deepest%20Foundation%22%20or%20!%22Delney%2C%20Streetwise%20Lookout%22%20or%20!%22Primary%20Unimatrix%20Adjunct%22%20or%20!%22Jurati%2C%20Cordial%20Queen%22%20or%20!%22Stridehangar%20Automaton%22
- Drones: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Network%20Disruptor%22%20or%20!%22Federation%20Probe%22%20or%20!%22Silver%20Raven%22%20or%20!%22Swooping%20Lookout%22%20or%20!%22Hope%20of%20Ghirapur%22%20or%20!%22Vault%20Skirge%22%20or%20!%22Malcator's%20Watcher%22%20or%20!%22Assembly%20Specialist%22%20or%20!%22Antagonist%20Incorporator%22%20or%20!%22Sai%2C%20Master%20Thopterist%22%20or%20!%22Skrelv's%20Hive%22%20or%20!%22Conquest%20Mission%22
- Evasion: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Tetsuko%20Umezawa%2C%20Fugitive%22%20or%20!%22Extraction%20Integrant%22%20or%20!%22Skorpekh%20Lord%22%20or%20!%22Borg%20Scout%20Sphere%22%20or%20!%22On%20the%20Shoulders%20of%20Giants%22%20or%20!%22Urza%2C%20Chief%20Artificer%22
- Mana: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Sol%20Ring%22%20or%20!%22Arcane%20Signet%22%20or%20!%22Talisman%20of%20Progress%22%20or%20!%22Talisman%20of%20Hierarchy%22%20or%20!%22Talisman%20of%20Dominance%22%20or%20!%22Fellwar%20Stone%22%20or%20!%22Etherium%20Sculptor%22%20or%20!%22Voyager%20Quickwelder%22%20or%20!%22Steelswarm%20Operator%22
- Card Advantage: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Co-Option%20Adjutant%22%20or%20!%22Thopter%20Spy%20Network%22%20or%20!%22Reconnaissance%20Mission%22%20or%20!%22Curiosity%20Crafter%22%20or%20!%22Idol%20of%20Oblivion%22%20or%20!%22Collective%20Override%22%20or%20!%22Baleful%20Strix%22%20or%20!%22Losheel%2C%20Clockwork%20Scholar%22
- Removal: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Swords%20to%20Plowshares%22%20or%20!%22Dispatch%22%20or%20!%22Infernal%20Grasp%22%20or%20!%22Anguished%20Unmaking%22%20or%20!%22Generous%20Gift%22%20or%20!%22Void%20Rend%22%20or%20!%22Deliver%20from%20Chaos%22
- One-Sided Wipes: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Their%20Name%20Is%20Death%22%20or%20!%22Battle%20of%20Wolf%20359%22
- Protection: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Clever%20Concealment%22%20or%20!%22Guardian%20of%20Faith%22%20or%20!%22U.S.S.%20Defiant%2C%20Mirror%20Migrant%22%20or%20!%22Flawless%20Maneuver%22%20or%20!%22Akroma's%20Will%22%20or%20!%22Dovin's%20Veto%22%20or%20!%22Negate%22
- Win plan pieces: https://scryfall.com/search?as=grid&unique=cards&order=cmc&q=!%22Locutus%20of%20Borg%22%20or%20!%22One%2C%20Borg%20Evolved%22%20or%20!%22Akroma's%20Will%22%20or%20!%22Primary%20Unimatrix%20Adjunct%22%20or%20!%22Mondrak%2C%20Glory%20Dominus%22%20or%20!%22Bio-Asset%20Allocator%22%20or%20!%22Pactdoll%20Terror%22%20or%20!%22Throne%20of%20the%20God-Pharaoh%22

## 7. Every Scryfall query I ran, verbatim

All 23 are saved in the deck file with the slot each feeds. Order is the order run.

1. Commander name check: `locutus`
2. Borg type (Drones and more): `id<=wub f:commander -is:gamechanger (t:borg or o:borg)`
3. Team payoffs on combat damage (Card Advantage): `id<=wub f:commander -is:gamechanger o:"combat damage to a player" (o:"creatures you control" or o:"one or more" or o:"a creature you control") -o:"this creature deals combat damage to a player, "`
4. Artifact-creature lords (Evasion): `id<=wub f:commander -is:gamechanger (o:"artifact creatures you control have" or o:"artifact creatures you control get" or o:"artifact creatures you control gain" or o:"artifact creatures you control can't be blocked" or o:"nonlegendary artifact creatures you control") -t:borg`
5. Tag probe (returned the exemplar): `!"Cyberdrive Awakener" otag:gives-flying`
6. Team evasion by tag (Evasion): `id<=wub f:commander -is:gamechanger (otag:gives-flying or otag:gives-menace or otag:gives-evasion) (o:"creatures you control" or o:"each creature you control") -o:"target creature"`
7. Token doublers (Multipliers): `id<=wub f:commander -is:gamechanger (otag:token-doubler or o:"twice that many of those tokens" or o:"those tokens plus")`
8. Cheap artifact creature token makers (Drones): `id<=wub f:commander -is:gamechanger mv<=3 o:"artifact creature token" (o:create) -t:borg`
9. Cheap evasive artifact creatures (Drones): `id<=wub f:commander -is:gamechanger t:artifact t:creature mv<=2 (kw:flying or o:"can't be blocked" or kw:menace or kw:shadow or kw:skulk or kw:fear or kw:intimidate)`
10. Attack triggers (Finishers, reliability): `id<=wub f:commander -is:gamechanger ((otag:attack-trigger t:artifact) or o:"whenever you attack" or o:"whenever one or more artifact creatures you control attack" or o:"whenever an artifact creature you control attacks") (o:artifact or o:token or o:"each opponent") mv<=5`
11. Artifact cost reducers (Mana): `id<=wub f:commander -is:gamechanger (otag:cost-reducer-artifact OR o:"artifact spells you cast cost")`
12. Two-mana rocks (Mana): `id<=wub f:commander -is:gamechanger otag:mana-rock mv<=2`
13. Phasing (Protection): `id<=wub f:commander -is:gamechanger (otag:phasing or o:"phase out" or o:"phases out") (o:"you control") mv<=5`
14. Instant team indestructible/hexproof (Protection): `id<=wub f:commander -is:gamechanger (t:instant or o:flash) (o:"creatures you control gain indestructible" or o:"permanents you control gain" or o:"artifacts you control gain" or o:"artifacts you control have indestructible" or o:"artifacts you control gain indestructible") mv<=4`
15. One-sided wipes: `id<=wub f:commander -is:gamechanger otag:board-wipe (o:nonartifact or o:"non-artifact" or o:"nontoken" or o:"your opponents control" or o:"you don't control" or o:"other creatures")`
16. Cheap instant removal: `id<=wub f:commander -is:gamechanger otag:removal t:instant mv<=3 (o:"target creature" or o:"target nonland permanent" or o:"target permanent" or o:"target artifact" or o:"target spell")`
17. Counterspells (Protection): `id<=wub f:commander -is:gamechanger t:instant o:"counter target" mv<=3 (o:"noncreature spell" or o:"counter target spell")`
18. Artifact and token draw (Card Advantage): `id<=wub f:commander -is:gamechanger otag:card-advantage (o:"artifact" or o:"token") o:draw mv<=4 -t:land`
19. Finisher pass 1, pump and double strike: `id<=wub f:commander -is:gamechanger (o:"creatures you control get +" or o:"creatures you control gain double strike" or o:"artifact creatures you control get +") (o:"until end of turn" or o:"for each") (t:instant or t:sorcery or o:flash or t:artifact) mv<=6`
20. Utility lands: `id<=wub f:commander -is:gamechanger t:land (o:artifact or o:"phase" or o:"can't be blocked" or o:"creature token" or o:"indestructible") -o:"enters tapped"`
21. Multicolour land cycles: `id<=wub id>=2 f:commander -is:gamechanger t:land (is:shockland or is:fastland or is:painland or is:checkland or is:triland or is:tricycleland or is:filterland or is:bondland or is:canopyland or is:slowland)`
22. Finisher pass 2, drain and scaling damage (run in Drill 4): `id<=wub f:commander -is:gamechanger (o:"each opponent loses" or o:"damage to each opponent" or o:"gets +1/+1 for each" or o:"get +1/+1 for each" or o:"+X/+X") (o:"artifacts you control" or o:"artifact you control" or o:"creatures you control" or o:"attacking creature") mv<=6 -t:land`
23. Any-colour lands: `id<=wub f:commander -is:gamechanger t:land (o:"commander's color identity" or o:"any color that a land an opponent controls could produce" or o:"any type that a land an opponent")`

What these searches did not do, so you know the gaps:
- Only `gives-flying` was probed against an exemplar. `gives-menace`, `gives-evasion`, `card-advantage`, `phasing`, `mana-rock`, `removal`, `board-wipe`, `token-doubler`, `attack-trigger` and `cost-reducer-artifact` were used on the tag registry's word or on a guess, without my own probe. Query 6 returned evasion cards, but I cannot tell which of its three tags did the work.
- Several queries returned more results than I read: removal showed 40 of 359, counterspells 25 of 175, card draw 70 of 415, one-sided wipes 60 of 94, mana rocks 40 of 56, lords 26 of 26. Picks in the truncated packages come from the top of the EDHREC order.
- Skullclamp and Sharding Sphinx were looked up by name, not found by a query.

## 8. Considered and cut

| Slot | Card | Why it is out |
|---|---|---|
| Commander | Locutus, the One Who Speaks | The other "Locutus". Two colours, an anthem, no engine; its +1/+1 makes Borgs 2/2 and turns off Tetsuko |
| Finishers | Cybermen Squadron | Myriad for every nonlegendary artifact creature; 7 mana. First card back in |
| Finishers | Plated Onslaught | Adds damage only; One and Akroma's Will add evasion and a second damage step |
| Finishers | Within Range | Bio-Asset Allocator hits every opponent for every attacker and is an artifact creature |
| Finishers | Cyberman Patrol | Afflict 3 punishes blocks; the deck would rather not be blocked |
| Multipliers | Sharding Sphinx | 6 mana; Antagonist Incorporator does a similar job for 2 |
| Multipliers | Renewed Solidarity | One chosen creature type only; Stridehangar works on every artifact token |
| Multipliers | Tempered Steel | Borgs become 3/3: turns off Tetsuko and Delney |
| Multipliers | Exalted Sunborn | 5-mana doubler; the slot went to Delney at 3 |
| Multipliers | Elspeth, Storm Slayer | 5-mana doubler; Anointed Procession is cheaper |
| Evasion | Cyberdrive Awakener | 6 mana; On the Shoulders of Giants gives flying for 3 |
| Drones | Class-4 Tactical Cube | 4 mana for two Borgs; its stationed +1/+1 turns off Tetsuko |
| Drones | Signal Pest | 0 power, no hit trigger |
| Mana | Type-03 Borg Vessel | 4-mana reducer; the 2-mana reducers are artifact creatures |
| Mana | Ornithopter of Paradise | 0 power; Steelswarm Operator is a 1/1 flier that makes mana |
| Mana | Urza, Lord Protector | Not an artifact creature |
| Mana | Chief Engineer | Convoke taps the creatures that should attack |
| Card Advantage | Skullclamp | Kills the bodies the engine wants alive |
| Card Advantage | Hive Mind Coprocessor | 5 mana and 1 life per card; Co-Option Adjutant is 4 and free |
| Card Advantage | Bident of Thassa | Same draw as Reconnaissance Mission, which can cycle |
| Removal | Path to Exile | Gives a land; Dispatch has no drawback with three artifacts |
| One-Sided Wipes | Organic Extinction | 10 mana; improvise taps the attackers |
| Protection | Teferi's Protection | Game Changer, not allowed at Bracket 2 |
| Protection | Teferi's Veil | Leaves no blockers, misses tokens made that combat |
| Protection | Counterspell | UU in a white-heavy three-colour base |
| Protection | Emergency Regeneration | Covers destroy only, already covered twice |
| Lands | Rogue's Passage | Evasion for one body, not for the class |

## 9. Assumptions made in your absence

1. **Commander: Locutus of Borg**, not Locutus, the One Who Speaks. Reason in section 1.
2. **Bracket 2**, from your pod context. No Game Changers.
3. **No budget limit**, from "buy once, cry once". Shocklands, Urza's Saga, Mondrak and Anointed Procession are in.
4. **Win plan: swarm combat with a drain backup, target turn 8.** Chosen over big-anthem beatdown and myriad (section 4). Turn 8 is the bracket floor; I did not aim at turn 7 even though your pod sees it.
5. **Template: The Collective.** You offered either template or a new one.
6. **No house rules assumed.**
7. **Export format: Archidekt.** No saved profile was read, so this is the tool default.
8. **Unknown opponents.** Protection is spread across wipe types because the Field Manual records a wipe-heavy deck at your table; nothing else about the pod was assumed.
9. Drill 2's plan was saved to the deck file at Drill 6, because the file does not exist until `deck_new`.
10. Drill 5 asks for `player_profile` and Drill 7 for `deck_sheet`. Both were off limits for this run. The prompt's player context stood in for the profile, and no Briefing sheet was rendered: these notes are the Briefing.

## 10. Field Orders

Auditor's wording notes are folded in here, so a few lines read slightly differently from the copy saved in the deck file.

**Opening hand and turns 1-3**
- Keep hands with 2-4 lands that make white plus one other colour, and at least one carrier or rock. Locutus needs W, U and B by turn 3-4.
- A rock on turn 2 means Locutus on turn 3.
- Etherium Sculptor or Voyager Quickwelder takes {1} off Locutus: he costs {W}{U}{B}. A second reducer saves nothing more on him.
- A creature that deals 0 damage makes no Borg.

**Sequencing with Locutus**
- Cast Locutus before combat. Artifact creatures already out have his ability at once and make Borgs that same attack. Locutus himself can't attack the turn he arrives.
- Borgs made by combat damage do not attack in that combat. Count next turn's attackers.
- With double strike, each unblocked artifact creature hits in two damage steps and triggers twice. Borgs made in the first step are not attacking.
- Antagonist Incorporator's extra Borg costs {1} per trigger. Leave mana open before attacking.
- Second main phase: tap new Borgs to station Borg Scout Sphere (one counter per power, sorcery speed). At 6 it is a creature and artifact creatures fly.
- Idol of Oblivion: tap it on any turn you made a token.

**The size rule**
- Tetsuko: power or toughness 1 or less can't be blocked. A 1/1 Borg qualifies; so does a 2/1 Borg under Skorpekh Lord.
- Delney: abilities of creatures with power 2 or less trigger an additional time. A Borg's hit makes two Borgs. Locutus, Co-Option Adjutant and Jurati are 3/3 and are not doubled.
- Delney also doubles the granted draw and the granted drain on the small creatures that carry them.
- Delney checks power when the ability triggers. Pump a creature above 2 before damage and the extra trigger is lost.

**Token math**
- You choose the order of your own replacement effects. Apply Stridehangar Automaton first. With one doubler, N tokens become 2N + 2 (the other order gives 2N + 1).
- Ojer Taq triples creature tokens only. After Stridehangar, the doubler and Ojer Taq can go in either order: 6N + 6.
- Jurati and Thopter Spy Network trigger once per player dealt damage per damage step, not per creature. Hit all three opponents for three triggers. Jurati needs an artifact token to copy. (Thopter Spy Network has a ruling on this; Jurati has the same wording but no ruling of its own.)
- Reconnaissance Mission and Curiosity Crafter trigger per creature that connects (Crafter: tokens only).

**Closing the game (target turn 8)**
- Main line: evasive board plus One, Borg Evolved, or Akroma's Will with Locutus out (both modes).
- Backup: Bio-Asset Allocator, Pactdoll Terror, Throne of the God-Pharaoh.
- Throne counts tapped creatures, however they became tapped (attacking, station, convoke). Vigilance from One or Akroma's Will leaves attackers untapped.
- Collective Override with Locutus out, after attackers are declared: a Borg and a card for each attacking creature, any player's. Those Borgs are not attacking.

**What to hold**
- One phasing spell or one counterspell from the moment the board is worth a wipe (about six artifact creatures).
- Flawless Maneuver is free only while you control a commander. Otherwise {2}{W}.
- Akroma's Will gives both modes only while you control a commander.
- Clever Concealment has convoke: untapped creatures pay for it, summoning-sick ones included. Tapped attackers can't, so after an all-out attack keep {2}{W}{W} or untapped tokens.
- Hope of Ghirapur: after it damages the player most likely to wipe, sacrifice it. That player can't cast noncreature spells until your next turn.
- Don't empty your hand into a table holding wipes. Skrelv's Hive, Conquest Mission, Thopter Spy Network, Anointed Procession and On the Shoulders of Giants are enchantments and rebuild after a creature wipe.

**Wipe types: what each protection card stops**

| Card | Destroy | Exile | -X/-X | Sacrifice | Does not stop / cost |
|---|---|---|---|---|---|
| Clever Concealment (phasing, any number of your nonland permanents) | yes | yes | yes | yes | A counterspell on it. Phased-out creatures can't block and return at your next turn |
| Guardian of Faith (phasing, other creatures) | yes | yes | yes | yes | Noncreature artifacts and enchantments; Guardian itself stays behind |
| U.S.S. Defiant (phasing) | one creature | one creature | one creature | one creature | Saves itself and one creature only. Pick Mondrak or Delney |
| Talon Gates of Madara (phasing) | one creature | one creature | one creature | one creature | Its {4} put-from-hand ability has no sorcery-speed limit on the card |
| Flawless Maneuver, Akroma's Will (indestructible) | yes | no | no | no | Exile, -X/-X, sacrifice |
| Dovin's Veto, Negate | yes | yes | yes | yes | Only noncreature spells. Not a creature's enter trigger, an activated ability, or an uncounterable spell |
| Otawara (bounce Locutus) | Locutus | Locutus | Locutus | Locutus | Channel {3}{U}, {1} less per legendary creature you control. Recast from hand pays no tax |

- Ojer Taq returns tapped as a land when it dies. Exile does not bring it back.
- Your own wipes spare artifact creatures only. Their Name Is Death and Battle of Wolf 359 also hit your Sai, Tetsuko, Delney, Mondrak, Ojer Taq, Losheel, Curiosity Crafter, Guardian of Faith and Urza.

**Tell the table**
- Tutors: Urza's Saga (finds Sol Ring or Hope of Ghirapur; Throne costs {2} and can't be found) and Inventors' Fair.
- No Game Changers, no extra turns, no mass land destruction.
- Mites have toxic 1. Say so when the first one connects.

## 11. Claims audit

Run by a fresh subagent that had not seen the build and had only `card_lookup` and `card_rulings`. It was independent. 42 claims checked, 42 hold, none struck. Its notes, already folded into section 10:
- Stridehangar first is what matters; the doubler and Ojer Taq can follow in either order.
- Jurati's once-per-player-per-step count rests on the Thopter Spy Network ruling and identical wording, not on a Jurati ruling.
- Throne counts creatures tapped by any means.
- Collective Override counts every attacking creature, not only yours.
- Ojer Taq returns tapped.
- That summoning-sick creatures can pay for station rests on the general rule (the cost has no tap symbol), not on a fetched ruling.
- Loop check on Pactdoll Terror + Conquest Mission, Sai + Conquest Mission, Delney + Jurati, Mondrak + Jurati, Stridehangar + Anointed Procession: none loops.

## 12. What has not been tested

- The deck has not been goldfished or played. Turn 8 is a target.
- The opening-hand line in the check below says 48% of hands have fewer than 3 lands. Two-landers with a rock or a one-drop are keepable here, but that number is worth watching in your first games. If it bites, the first swap is a 38th land for Federation Probe.
- Two-card infinite combos were checked by reading, on five pairs. Commander Spellbook was not consulted.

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
- Multipliers: 7 / 7
- Finishers: 4 / 4
- Removal: 7 / 7
- One-Sided Wipes: 2 / 2
- Protection: 7 / 7
- Opening hands with 2-5 lands: 80%. With fewer than 3 lands: 48%.
- Win plan (turn 8+): Combat with a compounding artifact swarm: evasive 1/1 artifact creatures each make a Borg per hit under Locutus, token doublers and double strike multiply the hits, and One, Borg Evolved or Akroma's Will turns the swarm into lethal across the table. | Backup: Life loss that needs no combat damage: Bio-Asset Allocator drains 1 per attacking artifact creature even through blockers, Pactdoll Terror drains 1 per artifact that enters (every Borg token), and Throne of the God-Pharaoh drains for each tapped creature at your end step. | Alternates: Poison is not a plan here: only Skrelv's Hive and Mirrex make toxic Mites. Treat poison counters as incidental.; If the table is all fliers and wide boards, switch to the drain line: Bio-Asset Allocator plus Throne of the God-Pharaoh needs attacks, not hits.
- Engine: Exponential spread (engines/exponential-spread)
- Role "Cheap carriers": 15 cards
- Role "Evasion for the class": 9 cards
- Role "Stacked payoffs on the same trigger": 6 cards
- Role "Multipliers": 8 cards
- Role "Reliability (value when hits fail)": 6 cards
- Role "Protection by wipe type": 9 cards
- Wipe answers read from card text (verify each). destroy: Clever Concealment, Guardian of Faith, U.S.S. Defiant, Mirror Migrant, Flawless Maneuver, Akroma's Will, Dovin's Veto, Negate | exile: Clever Concealment, Guardian of Faith, U.S.S. Defiant, Mirror Migrant, Dovin's Veto, Negate | -X/-X: Clever Concealment, Guardian of Faith, U.S.S. Defiant, Mirror Migrant, Dovin's Veto, Negate | sacrifice: Clever Concealment, Guardian of Faith, U.S.S. Defiant, Mirror Migrant, Dovin's Veto, Negate
- Saved queries: 23
- Considered and cut: 27
- Claims audit: 2026-12-06 by Fresh subagent that had not seen the build; card_lookup and card_rulings only, no files
```

0 errors, 0 warnings. The check lists U.S.S. Defiant as an answer to every wipe type; it saves one creature, not the board (section 10).
