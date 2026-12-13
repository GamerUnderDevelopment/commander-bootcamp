# Claims audit: Tetzin, Gnome Champion (tetzin.deck.json)

Auditor: fresh agent that did not see the build. Read only the deck file. Every card fact below was checked with `card_lookup` and `card_rulings` on 2026-12-09. `deck_check` was run on the file: one error, "No claims audit recorded", which this audit is meant to clear once `deck_plan` records it. There are no other errors.

Totals: **3 struck, 10 corrected.**

## Struck

1. **Sunfall note:** "a Tetzin trigger if Tetzin survives, which it won't unless phased out". The "unless phased out" exception is wrong. A phased-out permanent is treated as though it doesn't exist, so its triggered abilities can't trigger. Sunfall is a sorcery, so you cast it on your own turn, and anything you phased out with Clever Concealment stays out until your next turn. Tetzin is exiled or phased out either way, so **Sunfall never fires Tetzin**. Correct statement: "Sunfall's Incubator never fires Tetzin: Tetzin is exiled or phased out when the token is made."
2. **Chaos Warp note:** "its owner may flip a permanent into play". Card text: "If it's a permanent card, they put it onto the battlefield." Nobody chooses: if the revealed card is a permanent card, it goes onto the battlefield. Correct statement: "its owner reveals the top card and must put it onto the battlefield if it is a permanent card."
3. **Dire Flail note:** "sacrifice an artifact (a spent Treasure or Gnome)". A Treasure is sacrificed as part of spending its mana, so a "spent Treasure" no longer exists and can't be sacrificed. Correct statement: "sacrifice an unused Treasure, a Gnome or another spare artifact. Dire Blunderbuss then deals damage equal to the equipped creature's power to target creature."

## Corrected

1. **Sunbird Standard note and Field Orders:** "Sunbird Effigy with no exiled cards is 0/0 and dies" (the Field Orders repeat it). This is overstated. Sunbird Effigy is an artifact creature, so Tempered Steel, Master of Etherium, Chief of the Foundry, Unctus, Cosmium Kiln or Illustrious Wanderglyph (once you have the city's blessing) keep it alive. With no colors among the exiled cards it adds no mana, and the rulings say tokens used to craft it count for nothing. Correct statement: "flipped in place with no anthem out, it is 0/0 and dies. With an anthem it lives as a flying, vigilant, hasty body that makes no mana."
2. **Emry note:** "so Tetzin's milled artifacts come back and fire it again". Only double-faced artifacts fire Tetzin. Emry's ability also costs {T}, so it can't be used the turn Emry arrives, and you still pay the card's full cost. Correct statement: "recast one milled artifact a turn. A recast double-faced artifact fires Tetzin again."
3. **Ratchet note:** "gaining life ... lets it convert and return an artifact card from graveyard to battlefield". This leaves out the cap. Card text: "artifact card with mana value less than or equal to the amount of life you gained this turn", returned tapped. Clay-Fired Bricks gains 2 life, so it can only return an artifact with mana value 2 or less. Once Ratchet converts it loses this trigger until it converts back as Rescue Racer.
4. **Thousand Moons Smithy note:** "as big as your artifacts plus creatures". Card text: "the number of artifacts and/or creatures you control". An artifact creature counts once, not twice. The note also leaves out that flipping the Smithy into Barracks of the Thousand requires tapping five untapped artifacts and/or creatures at the start of your first main phase.
5. **Waterlogged Hulk note:** "craft with an Island (Tundra, Volcanic, shocks count) returns an unblockable 4/4 vehicle". Only two of the three shock lands are Islands: Hallowed Fountain and Steam Vents count, Sacred Foundry (Mountain Plains) does not. Crafting from the battlefield exiles one of your own lands. Watertight Gondola has crew 1 and can't be blocked only while eight or more permanent cards are in your graveyard (Descend 8).
6. **Win plan backup:** "Emry, Teleportation Circle and Academy Ruins bring double-faced artifacts back". Teleportation Circle only blinks an artifact or creature already on the battlefield; it returns nothing from the graveyard. Academy Ruins puts an artifact on top of your library, not onto the battlefield. Only Emry recasts from the graveyard, and Ratchet returns one artifact with a mana value cap.
7. **Foreboding Statue and Treasure Map notes:** both call the card a "Mana rock". Under the profile's definition, a rock is a noncreature artifact whose own text taps for mana. Foreboding Statue is an artifact creature, so it is a mana creature. Treasure Map doesn't tap for mana: it makes three Treasures after three activations at {1} each. Neither card hurts the profile, but the labels are wrong.
8. **Lands package reason:** "37 lands plus 8 mana pieces is 45 sources, about 5.5 mana sources in a 12-card turn-5 hand". Four of the eight mana pieces are cost reducers (Etherium Sculptor, Enthusiastic Mechanaut, Voyager Quickwelder, Foundry Inspector), and they make no mana. Treasure Map makes mana only after three activations. Real sources are 37 lands plus Foreboding Statue, Eye of Ojer Taq and Sunbird Standard, about 40, or about 4.8 in a 12-card hand. The reducers do lower Tetzin's own cost, since it is an artifact spell. 37 lands may still hold, but not for the stated reason.
9. **DFC artifacts package reason:** "12 is the count that keeps one cheap (1-3 mana) carrier in hand by turn 4 in about 80% of games". Only 10 of the 12 cost 1-3: Thousand Moons Smithy costs 4 and Master's Guide-Mural costs 5. The odds of holding one of those 10 by turn 4 are about 67% on the play (10 cards seen) and 71% on the draw. Even counting all 12 cards it is 74-78%, not 80%.
10. **Army payoffs package reason:** "about 70% by turn 8". The hypergeometric odds for 6 cards in 99, 15 cards seen, are about 64%. The turn-7 figure of about 61% checks out (deck_check: 61%). The eight anthem-like cards together come to about 72% by turn 7, a little under the stated 75%.

**Flagged Field Orders line (craft and the command zone).** "if asked whether to move Tetzin to the command zone when the craft exiles it, decline, or it will not return transformed." **This holds.** Tetzin's rulings and the other rulings I could reach (Command Beacon, Teleportation Circle, Hide on the Ceiling, Abuelo) don't cover the commander zone change. The governing rule is CR 903.9a. When a commander is put into exile, its owner *may* move it to the command zone the next time state-based actions are checked. That happens while the craft ability is still on the stack, after its cost has exiled Tetzin. If the owner moves it, the craft ability can't find the card in exile, and Tetzin stays in the command zone untransformed. If the owner declines, Tetzin returns as The Golden-Gear Colossus. I checked this against CR 903.9a from rules knowledge; no tool exposes the rule text. Recommendation: replace "Unverified rule for the auditor" with a citation of CR 903.9a. If the project needs a tool source for every rules claim, the player should confirm the rule text. The same choice applies when Abuelo, Guardian of Ghirapur, Teleportation Circle or Hide on the Ceiling exile Tetzin until a later step: decline, or Tetzin won't come back. Ghostly Flicker is different: Tetzin returns during the spell's resolution, before state-based actions are checked, so no choice comes up. After Sunfall, take the command zone.

**Other claims checked and found accurate:** the Halvar/Sword note ("2025 rules: all double-faced cards can transform"). Halvar's 2021 ruling says modal double-faced cards can't transform, but Tetzin's own ruling says "Due to a 2025 rules change, all double-faced cards and transforming tokens can transform." Also accurate: the Apex Observatory no-op flip (nothing was exiled to craft it, and it doesn't "enter", so no type is chosen), the Cosmium Kiln, Sovereign's Macuahuitl and Treasure Map in-place flip warnings, Teleportation Circle's token and front-face claims, and Hide on the Ceiling returning cards front face up. Every protection-by-wipe-type line matches card text.

## Opponent-dependent cards

- **Spring-Loaded Sawblades:** "deals 5 damage to target **tapped** creature an opponent controls." The opponent can decline: they don't attack, attack only with vigilance creatures, or leave nothing tapped. Without a tapped target the removal does nothing, though the artifact still enters and fires Tetzin. Count it as a Tetzin enabler that sometimes removes a creature, not as reliable removal. The Field Orders already say to hold it until after an opponent's attack.
- **Win plan combat:** "swing ... for lethal across three opponents". Opponents choose their blocks. What forces them to spend something: the Colossus has trample; fliers (Chrome Host Seedshark, Enthusiastic Mechanaut, Sai's Thopters, Guardian of Ghirapur, Abuelo, Oteclan Levitator, which also gives flying to another attacker) need a flier or reach creature to block; Watertight Gondola can't be blocked at Descend 8. The Colossus's attack trigger fires even when it is blocked. Plain Gnomes and Phyrexians can be chump-blocked.
- No card in the deck lets an opponent decline with "may". Swords to Plowshares, Generous Gift and Get Lost hand the opponent life or tokens, but they make no choice. Chaos Warp's outcome is random, not chosen (see Struck 2).

## Signature enablers

The ability, checked against live card text: "Whenever Tetzin or another double-faced artifact you control enters, mill three cards. You may put an artifact card from among them into your hand."

Recount of the 30 listed enablers: no card appears twice, and every one fires Tetzin when it enters under your control. **30 holds.**

- **Transforming double-faced artifact cards (21):** Oteclan Landmark, Clay-Fired Bricks, Dire Flail, Waterlogged Hulk, Dowsing Device, Harvest Hand, Arcee, Ratchet, Thousand Moons Smithy, Master's Guide-Mural, Foreboding Statue, Eye of Ojer Taq, Sunbird Standard, Treasure Map, The Everflowing Well, Braided Net, Inverted Iceberg, Brass's Tunnel-Grinder, Spring-Loaded Sawblades, Idol of the Deep King, Lodestone Needle. Arcee and Ratchet still fire it when cast converted: per their rulings they enter back face up, and the back face is an artifact Vehicle, so a double-faced artifact still enters. Harvest Hand fires a second time when it dies and returns transformed.
- **Modal double-faced cards cast as the artifact face (2):** Halvar (Sword of the Realms) and Toralf (Toralf's Hammer). They fire Tetzin only if cast as the back face. That is your choice, so they count outright.
- **Incubate makers (7):** Sunder the Gateway, Eyes of Gitaxias, Phyrexian Awakening, Corruption of Towashi, Norn's Inquisitor, Progenitor Exarch, Marauding Dreadship. Corruption of Towashi's rulings confirm Incubator tokens are "transforming double-faced permanents", and Tetzin's ruling covers "transforming tokens". Both of Sunder's modes incubate, so it needs no target. Progenitor Exarch fires Tetzin only with X of 1 or more (cost {X}{X}{W}, so at least 3 mana); at X=0 it makes nothing.
- **Exchanges:** none.
- **Correctly left out:** Sunfall (Tetzin is gone when its Incubator is made; see Struck 1) and Chrome Host Seedshark (repeatable, but needs a noncreature spell).
- **Token makers (task item 4):** only the Incubator is a double-faced artifact token. Gnomes (from the Colossus, Cosmium Kiln and Wanderglyph), Gnome Soldiers, Thopters, Golems, Treasures, Maps and Elephants are not double-faced and don't fire Tetzin. The deck file says the same in its engine line and pool notes. Urza's copy-token claim was struck by the builder. Nothing in the file needs fixing here.
- **Odds:** with 30 working alone, deck_check gives 98% by turn 3. My hypergeometric check also gives 98%.

## Anti-synergy

- **Sunfall** exiles Tetzin or the Colossus, Urza, Master of Etherium, Chief of the Foundry, Unctus, Wanderglyph, Seedshark, Emry and every crafted creature. It is listed as a **win piece**, but it is a reset that sets back three of the other four win pieces. The note's timing advice ("Cast before you rebuild") is right. Recommendation: take Sunfall off `winPlan.pieces`.
- **Colossus flips in place:** the deck file already warns about Eye of Ojer Taq (Apex Observatory does nothing), Sunbird Standard (dies without an anthem; see Corrected 1), Clay-Fired Bricks (no Gnomes), Idol (does not attach) and Treasure Map (no Treasures, and it becomes Treasure Cove, a land that is not an artifact). All verified. The trigger says "up to one", so the player can always skip a bad flip.
- **Back faces that stop being artifacts.** These shrink Tetzin's six-artifact craft count and Master of Etherium:
  - Dowsing Device transforms on its own into Geode Grotto (a land, not an artifact) the moment you control four artifacts. In this deck that happens almost at once, so its haste-and-power ability rarely lasts more than a turn.
  - Brass's Tunnel-Grinder becomes Tecutlan (a land, not an artifact).
  - Treasure Map becomes Treasure Cove (a land).
  - A Colossus flip turns Sword of the Realms or Toralf's Hammer into a God that is not an artifact.

  The Everflowing Well and Thousand Moons Smithy become artifact lands, so they stay artifacts.
- **Blinks reset transformed cards:** Teleportation Circle, Abuelo, Guardian of Ghirapur, Ghostly Flicker and Hide on the Ceiling return every double-faced card front face up. Blinking the Colossus, Forsaken Thresher or a crafted card undoes the transform. The Field Orders cover the Colossus case.
- **Waterlogged Hulk's craft** exiles one of your own lands when paid from the battlefield.
- **Fetch lands and Clay-Fired Bricks** shuffle the library, which wastes a scry from Oteclan or Treasure Map; the Field Orders cover this. The shuffles don't hurt Tetzin, because its mill reads whatever is on top.

## Template and packages

- **Value sources and overlap test:** The test holds as recorded. The engine query shares 100% with itself. The craft's artifact-token query shares 2% with it, so the craft counts as a separate source. The Colossus back face shares 100%, so it is not separate, and deck_check agrees. One caveat: the six-artifact craft is a one-time conversion cost, not a repeating source of value. The 8x8 choice is defensible because the craft's needs (artifact count, token makers) call for different searches. But calling it a "value source" stretches the term.
- **Template:** 8x8, 8 packages (12/7/5/6/7/8/10/7), 37 lands, commander = 100. The sizes are consistent with the template.

| Package | Recorded reason | Verdict |
|---|---|---|
| Lands 37 | 45 sources | Corrected: about 40 real sources (see Corrected 8) |
| DFC artifacts 12 | cheap carrier by turn 4 in about 80% | Corrected: 67-71% (see Corrected 9). Odds for all 30 enablers hold. |
| Incubate 7 | about 2 in 3 by turn 7 | Holds (67%) |
| Re-entry 5 | about half by turn 7 | Holds (54%) |
| Army payoffs 6 | 60% by turn 7, 70% by turn 8 | Turn 7 holds. Turn 8 corrected to 64%. |
| Card advantage 7 | about 2 in 3 by turn 7; 4 are double-faced artifacts | Odds hold (67%), and 4 is correct |
| Mana advantage 8 | about 60% by turn 3 | Holds (59%). Two "rocks" are mislabeled (see Corrected 7). |
| Interaction 10 | about 80% and 1.4 on average | Holds (80%, 1.41). Sunfall also incubates, but never fires Tetzin. |
| Protection 7 | about 2 in 3 by turn 7 | Holds (67%). Guardian of Faith covers creatures only, and Hide on the Ceiling only X cards at X+1 mana. The note says so. |

**Cards there mainly to fill a package:**
- **Inverted Iceberg** in Card advantage: "mill a card, then draw a card" is card-neutral; it only replaces itself. It earns its slot as a Tetzin enabler and craft card, not as card advantage, so the Card advantage package really has 6 sources of card advantage.
- **Braided Net** is card advantage only after a {1}{U} craft plus a {3}{U} activation. That is acceptable but slow.
- **Treasure Map** in Mana advantage pays off only after three turns of activations. Its real job is firing Tetzin.

No card in the deck does nothing for its package.

## Profile checklist

| Item | Verdict | Why |
|---|---|---|
| No plain mana rocks | **Met** | By the profile's definition the deck has two rocks: Eye of Ojer Taq and Sunbird Standard. Both notes name a plan reason ("fires Tetzin (double-faced artifact)"), which is "triggers the commander". Artifacts the check may not count: Foreboding Statue is a mana creature, not a rock, and it also fires Tetzin. Treasure Map makes Treasures and doesn't tap for mana. The artifact lands (Seat of the Synod, Great Furnace, Ancient Den) and the land back faces (The Myriad Pools, Barracks of the Thousand, Geode Grotto, Tecutlan, Treasure Cove) are lands. Sunbird Effigy's back face is a creature. None of these is a plain rock. |
| Target win turn 7-8 | **Met on paper, unproven** | The deck states turn 8 (untested). A crafted Colossus is a new object and can't attack the turn it is crafted unless something gives it haste. Possible sources are Dowsing Device's trigger (the Colossus entering counts as an artifact entering) or Geode Grotto's {2}{R} ability. A turn-7 craft therefore swings on turn 8 at the earliest. No goldfish game is on record (deck_check). |
| Tutors avoided, thematic ones allowed | **Met** | Clay-Fired Bricks searches for a basic Plains (a land, not a tutor), and fetch lands are not tutors. Tetzin's "mill three, take an artifact" doesn't search the library. No other card searches. |
| Bracket 2 land destruction (checked by hand) | **Met** | No repeatable land destruction. Generous Gift and Chaos Warp can hit a land once each, which is ordinary removal. No Crucible-style loop. No Game Changers were flagged, and I found no two-card infinite combos: Displacer Kitten was cut, and Toralf's Hammer needs mana for every loop. |
| Mana profile: consistency | **Met** | 23 nonbasic lands, mostly untapped duals: original duals, shock lands, fetches, pathways, check lands and fast lands. The only land that always enters tapped is Raugrin Triome, kept for a stated reason. The fast lands enter tapped from your fourth land on. I couldn't check this against drills/mana-base because it is out of scope for this audit. |
| Export format: archidekt | **Missed (not done yet)** | Nothing in the file shows `deck_export` was run in Archidekt format. Run it before the deck ships. |

## Other findings

- **Summoning sickness on the Colossus.** "craft and swing turns 7-8" needs haste for any same-turn swing (see the profile checklist). Add a Field Orders line: "the crafted Colossus is a new object; give it haste with Dowsing Device or Geode Grotto, or swing next turn."
- **The Sunfall Incubator** can be a 0-counter Incubator (Sunfall ruling: incubate 0 if nothing was exiled). Its Phyrexian would then be 0/0 and die without Tempered Steel or another anthem.
- **The after-wipe path survives:** Incubators that haven't flipped and Tempered Steel (an enchantment) survive Sunfall, and Phyrexians are artifact creatures, so they get Tempered Steel's +2/+2. Tetzin must be recast with commander tax and crafted again, which pushes the win turn back by several turns.
- **Interaction package reason:** "one incubates". Sunder the Gateway and Sunfall both incubate, but only Sunder's Incubator fires Tetzin.
- **Toralf's Hammer loop:** the full cycle costs about 6 mana ({1}{R} to cast, {1}{R} to equip, {1}{R} to activate), and the equipped creature must be able to tap. The note's "slow" is accurate.
- **deck_check error:** "No claims audit recorded". Record this audit with `deck_plan` (`claimsAudit` with `corrected`, `repicked` and `profile`). Re-pick review for struck or corrected claims that were a card's reason for being in the deck: Sunbird Standard, Emry, Ratchet, Waterlogged Hulk and Chaos Warp all keep their slots on their other text; only their notes need rewriting.
