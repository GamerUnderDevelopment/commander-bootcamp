# Locutus of Borg — "Resistance Is Futile" (Bracket 2)

## Which Locutus and why
Scryfall has two: **Locutus of Borg** ({1}{W}{U}{B}, 3/3 lifelink, gives every artifact creature "whenever this creature deals combat damage to a player, create a 1/1 colorless Borg artifact creature token") and **Locutus, the One Who Speaks** ({W}{B} 1/1, artifact creature anthem). Locutus of Borg is the commander: it is the engine, it covers all three Esper colors, and the second Locutus slots into the 99 as a cheap anthem/removal card.

## Synergy points (my own words)
1. **Each hit makes a body.** Every artifact creature that connects makes a Borg token, and that token is an artifact creature too, so it gets the same trigger next turn. The board grows each turn as long as creatures get through.
2. **Evasion is the multiplier.** The deck only grows if creatures connect, so it runs team flying (Cyberdrive Awakener, Borg Scout Sphere, One), team menace (Skorpekh Lord, Extraction Integrant, Urza Chief Artificer, Organic Avulsion Unit), plus targeted unblockability (Whirler Rogue, Rogue's Passage).
3. **Doubling per hit.** Double strike (Primary Unimatrix Adjunct, One, Akroma's Will) means two combat damage steps and two triggers per creature. Mondrak/Anointed Procession double each token. Stridehangar adds a Thopter to each token event. Jurati, Sharding Sphinx and Antagonist Incorporator add more per-hit triggers.
4. **Anthems make 1/1 tokens real.** Tempered Steel, Urza Prince, Master of Etherium, Chief, Iron Man, Unctus, the second Locutus and Steel Overseer all pump artifact creatures, which covers every Borg/Thopter token.
5. **Hits draw cards.** Co-Option Adjutant and Hive Mind Coprocessor give each artifact creature a draw-on-damage trigger. Thopter Spy Network, Elegy Acolyte and Locker Room draw once per combat. Skullclamp and Collation Trimatrix turn extra tokens into cards.
6. **One-sided sweepers.** Our threats are artifact creatures, so Organic Extinction and Phyrexian Scriptures ("destroy all nonartifact creatures") wipe opponents' boards and mostly leave ours alone.
7. **Lifelink buffer.** Locutus has lifelink, and One gives the whole team lifelink. That pays for Hive Mind, pain lands and Anguished Unmaking.

## Scryfall queries run (verbatim)
- `name:Locutus`: find both Locutus cards and choose the commander.
- `id<=WUB f:commander -is:gamechanger o:"create" o:"artifact creature token" (o:flying or o:thopter)`: pool of artifact-creature token makers, especially evasive ones.
- `id<=WUB f:commander -is:gamechanger (o:"artifact creatures you control get" or o:"artifact creatures you control have" or o:"each artifact creature you control")`: anthems and team-wide keyword granters for artifact creatures.
- `id<=WUB f:commander -is:gamechanger (t:borg or o:assimilate)`: the Star Trek Borg support package.
- `id<=WUB f:commander -is:gamechanger (o:"destroy all nonartifact" or o:"exile all nonartifact" or o:"each nonartifact creature")`: one-sided board wipes.
- `id<=WUB f:commander -is:gamechanger (o:"artifacts you control have" or o:"artifact creatures you control gain") (o:hexproof or o:indestructible or o:shroud or o:"phase out" or o:protection)`: protection for the artifact team.
- `id<=WUB f:commander -is:gamechanger (o:"creatures you control deal combat damage to a player" or o:"one or more creatures you control deal combat damage") (o:draw or o:create)`: combat-damage payoffs for card draw.

(I also used commander_profile on Locutus of Borg to get starter pools. Every card in the 100 was checked with card_lookup, and none is flagged as a Game Changer.)

## Win plan, backup, target turn
- **Target win turn: 7.** That matches the pod's "turn-7 finishes are not uncommon".
- **Primary:** On turns 1–3, play cheap artifact bodies and rocks, then Locutus on turn 3–4. Add an evasion piece and an anthem, attack with fliers or menace creatures, and each hit adds a token and a card. By turn 6–7, One, Borg Evolved, Primary Unimatrix Adjunct or Akroma's Will (with Locutus out) gives the team double strike plus evasion. With an anthem out, a board of 8+ artifact creatures kills a table.
- **Backup 1 (Locutus gets removed):** Most of the trigger is redundant. Sharding Sphinx, Antagonist Incorporator and Jurati keep making tokens off hits, and Co-Option/Hive Mind keep drawing. Recast Locutus when it makes sense. Flawless Maneuver is free as long as any commander is on the battlefield.
- **Backup 2 (creature-heavy opponents stall the ground):** Organic Extinction or Phyrexian Scriptures clears nonartifact blockers, then swing. The Best of Both Worlds steals the best blocker and turns it into a Borg.
- **Backup 3 (board wipe incoming):** Hold Counterspell or Access Denied. Flawless Maneuver and Akroma's Will (indestructible mode) answer destroy-wipes. Tenacious Drone and Hangarback leave bodies behind.

## Template: "Collective Matrix" (custom)
36 lands / 10 Ramp / 10 Card Advantage / 12 Interaction / 4 Protection / 8 Evasion / 9 Anthems / 10 Token Engines / 1 Commander = 100.
- Starts from the player's default shape (38/10/10/15/26). I cut 2 lands because the curve is low (lots of 2–4 drops, Etherium Sculptor and improvise/affinity discounts) and there are 10 rocks/mana bodies.
- Interaction is 12, not 15. Two of the 12 are one-sided sweepers that count for several targets, and 4 dedicated protection spells cover what the other 3 slots would do.
- The default's 26 "plan" slots are split into three role packages (Evasion / Anthems / Token Engines), similar in spirit to 8x8. A Locutus deck needs all three: if it can't connect, has small bodies, or makes no extra tokens, it stalls.
- The mana base is premium (original duals, shocks, fetches, fast/check/slow lands, Raffine's Tower) per "buy once, cry once". There are 12 basics to fetch.

## Pilot checklist (each rules claim verified)
1. **Locutus works with double strike.** The trigger is "whenever this creature deals combat damage to a player". A double striker deals combat damage in both the first-strike and regular damage steps, so it triggers twice. Supported by the Thopter Spy Network ruling (2015-06-22: double strike lets a combat-damage trigger fire "once in each combat damage step"). Locutus of Borg itself has no rulings, so I'm relying on the same rule applied to its text.
2. **Don't lose double strike mid-combat.** If Primary Unimatrix Adjunct leaves after first-strike damage, your creatures won't deal regular damage (Primary Unimatrix Adjunct ruling 2026-10-07). Protect it or attack with One/Akroma's Will as backup.
3. **Stack token replacements in the right order.** With Stridehangar plus Mondrak or Anointed Procession, apply Stridehangar first and then the doubler. You get double the tokens plus 2 Thopters instead of 1 (Stridehangar ruling 2025-02-07, which uses Anointed Procession as its example. Mondrak's text is the same kind of "twice that many" replacement).
4. **Jurati copies the token's original version.** Counters and anthem boosts don't carry over. Target your best token, such as an Ultron 2/2 Robot or an Urza Construct (which scales with your artifact count) (Jurati rulings 2026-10-07).
5. **Flawless Maneuver is free if any commander is on the battlefield,** even an opponent's (Flawless Maneuver ruling 2020-04-17). Akroma's Will gets both modes the same way (Akroma's Will ruling 2020-11-10). Its protection is from colors only, so colorless sources still hit (ruling 2025-11-17).
6. **Organic Extinction / Phyrexian Scriptures kill your own nonartifact creatures:** Whirler Rogue, Elegy Acolyte, Padeem, Mondrak and both Urzas. Card text: "Destroy all nonartifact creatures." Use Scriptures chapter I to make Mondrak or Urza an artifact first (card text: "That creature becomes an artifact in addition to its other types").
7. **Borg Scout Sphere is not a creature until it has 6 charge counters.** Station by tapping a creature with power ≥1 at sorcery speed. It can attack the turn it gets enough counters if it was on the battlefield since the start of the turn (Borg Scout Sphere rulings 2026-10-07).
8. **Skullclamp only kills X/1s.** Card text: "+1/-1". With Tempered Steel out, Borg tokens are 3/3 and won't die. Clamp before playing anthems, or clamp the Tenacious Drone (it dies and leaves a token behind).
9. **Thopter Spy Network needs an artifact on the battlefield at upkeep** (intervening-if, ruling 2015-06-22). Every rock counts.
10. **Etherium Sculptor discounts artifact spells only.** Card text: "Artifact spells you cast cost {1} less to cast."

## Assumptions
- Bracket 2 because the pod is generally Bracket 2. That means no Game Changers, no 2-card infinite combos, no mass land denial and no extra-turn chains. I checked for these: Retrofitter Foundry and Hugh were left out partly to avoid loopy mana-sink lines.
- The original dual lands and fetches are allowed because the player has no budget cap and Bracket rules don't limit land quality. If the pod objects, swap them for Irrigated Farmland/Fetid Pools/Scoured Barrens-type lands.
- Win turn 7 assumes an average draw with Locutus on turn 4 and one evasion piece. Turn 6 is possible with Sol Ring.
- Skullclamp is not a Game Changer (card_lookup confirms) and fits Bracket 2. Remove it if the pod treats it as an unwritten Game Changer.
