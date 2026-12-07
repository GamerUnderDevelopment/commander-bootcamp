# Locutus of Borg — Borg Collective (Bracket 2)

## Which Locutus and why
Scryfall shows two legal Locutus commanders:
- **Locutus of Borg** {1}{W}{U}{B}, 3/3 lifelink. Artifact creatures you control have "Whenever this creature deals combat damage to a player, create a 1/1 colorless Borg artifact creature token."
- **Locutus, the One Who Speaks** {W}{B}, 1/1. Artifact creature anthem, plus discard for 2 damage.

I chose **Locutus of Borg**. It's the only one that's an engine: it gives three colors, a repeatable trigger on every artifact creature, and lifelink. The One Who Speaks is a two-mana anthem, so I put it in the 99 instead.

## Synergy points
1. **Every connecting artifact creature makes another artifact creature.** The board grows each combat, so the deck wants many cheap artifact creatures and ways to get them through blockers (flying, menace, unblockable, protection).
2. **Stack more "on combat damage" effects on top of Locutus.** Co-Option Adjutant (draw), Hive Mind Coprocessor (draw), Antagonist Incorporator (more Borgs), Sharding Sphinx (Thopters), Research Thief, Thopter Spy Network, Jurati (token copy), Bident and Enduring Curiosity. Each attacker that connects can trigger three to five of these at once.
3. **Double strike doubles the trigger.** Primary Unimatrix Adjunct, One, Borg Evolved and Akroma's Will give double strike. That means two combat-damage steps and two Locutus triggers per attacker.
4. **Token doublers.** Anointed Procession, Mondrak and Stridehangar Automaton multiply every Borg and Thopter.
5. **Anthems turn 1/1 Borgs into a real clock.** Master of Etherium, Chief of the Foundry, Iron Man, Skorpekh Lord, The Borg Queen, Locutus OWS and Class-4 Tactical Cube.
6. **One-sided wraths.** Phyrexian Scriptures and Organic Extinction destroy nonartifact creatures, and nearly all of our creatures are artifacts. Age of Ultron does the same against one creature per opponent.
7. **Lifelink from Locutus, and from One** pays for the life costs of Hive Mind, Anguished Unmaking, shocks and fetches.

## Scryfall queries run (verbatim)
1. `name:Locutus is:commander`: finds both Locutus commanders.
2. `id<=WUB f:commander -is:gamechanger o:"artifact creatures you control" (o:flying or o:"can't be blocked" or o:"+1/+1" or o:menace)`: anthems and evasion for the team.
3. `id<=WUB f:commander -is:gamechanger (t:borg or o:assimilate or o:"Borg artifact")`: the Star Trek Borg pool.
4. `id<=WUB f:commander -is:gamechanger (o:"twice that many" or o:"triggers an additional time") (o:token or o:"deals combat damage")`: token and trigger doublers.
5. `id<=WUB f:commander -is:gamechanger (o:"thopter" or o:"servo" or o:"myr" or o:"construct") o:create t:creature`: other artifact-token makers.
6. `id<=WUB f:commander -is:gamechanger o:"creature you control deals combat damage to a player" o:draw`: draw engines tied to connecting.
7. `id<=WUB f:commander -is:gamechanger t:instant (o:"creatures you control gain" or o:"permanents you control gain") (o:indestructible or o:hexproof or o:"phase out" or o:protection)`: board protection.
8. `id<=WUB f:commander -is:gamechanger (o:"destroy all" or o:"exile all") o:nonartifact`: one-sided wraths.

(commander_profile was also run on Locutus of Borg to get the trigger list.)

## Win plan, backup, target turn
- **Primary:** Make a wide artifact board (turns 2-5), add one anthem and one evasion source, then attack each turn. Each connection makes more Borgs and draws cards, so the board snowballs. The finisher turn uses One, Borg Evolved, Primary Unimatrix Adjunct or Akroma's Will (double strike + flying) with any anthem. Ten or more attackers at 2-3 power with double strike kill a table.
- **Backup 1:** Drain. Bio-Asset Allocator makes each artifact attacker drain every opponent for 1, whether or not it's blocked. Myr Battlesphere deals direct damage.
- **Backup 2:** Control the board. One-sided wraths (Scriptures, Organic Extinction) clear blockers. The Borg Queen and Age of Ultron take or remove threats, and the card engines refill the hand.
- **Target win turn: 8**, with turn 7 possible when a double-strike piece lands on a wide board. This fits the pod (Bracket 2, turn-7 finishes happen) without moving into Bracket 3 speed.

## Template rationale
This is a custom six-package version of the player's 8x8 idea, not the default 38/10/10/15/26 split.
- **36 lands + 11 mana pieces:** The curve tops out at 7. Three artifact cost reducers (Etherium Sculptor, Foundry Inspector, Type-03 Borg Vessel), affinity (Urza) and improvise (Organic Extinction) make the effective curve lower, so 36 lands is enough.
- **10 card advantage:** All of it is tied to combat damage or tokens, so it also advances the plan.
- **12 interaction:** 7 spot removal, 2 counters, 3 one-sided wraths. That's fewer than the default 15 because the 6 protection pieces also defend the board.
- **6 protection:** A go-wide deck loses to wraths, so this is separate from interaction. Two of them are free or cheap while Locutus is out.
- **14 token engines + 10 anthems/evasion = 24 "plan" cards.** Many cards here also count as artifact creatures for Locutus. The engines and anthems are split evenly so that draws give both bodies and a way to make them matter.

## Pilot checklist (each claim verified)
- **Locutus grants the trigger to every artifact creature you control, including tokens it made.** The new Borgs aren't attacking, because they're created after damage. (Card text.)
- **Double strike gives two Locutus triggers per unblocked attacker.** There's a first-strike damage step and a regular damage step, and damage is dealt in each (CR 702.4b via mtg.wiki). Primary Unimatrix Adjunct ruling: if the Adjunct leaves after first-strike damage, the others lose double strike and don't deal second-step damage. **Protect the Adjunct through combat.**
- **Jurati triggers once per damage step** ("one or more artifact creatures ... deal combat damage"), not once per creature. It copies a token's original characteristics, not counters or anthems. (Card text + Jurati rulings.)
- **Whirler Rogue can tap summoning-sick artifacts**, including fresh Borg tokens, to make Locutus unblockable. Do it *before* blocks; activating after a block doesn't unblock it. (Whirler Rogue rulings.)
- **Stridehangar + Anointed Procession:** you choose the order. Apply Stridehangar first, then Anointed, to get double the tokens plus two Thopters. (Stridehangar ruling.)
- **Flawless Maneuver, Akroma's Will and Collective Override only check that you control *a* commander as you cast them.** It can be any commander, and losing it mid-cast doesn't matter. Without one: Maneuver costs 3, and Will and Override give one mode. (Rulings for each.)
- **Akroma's Will "protection from each color" doesn't cover colorless.** Colorless artifact blockers and removal still work against you. (Akroma's Will ruling.)
- **Organic Extinction and Phyrexian Scriptures kill your nonartifact creatures:** Mondrak, Sai, Whirler Rogue, Urza Chief Artificer, Enduring Curiosity (it returns as an enchantment). Use Scriptures chapter I to make Mondrak or Sai an artifact first. (Card text.)
- **Class-4 Tactical Cube** needs 7 charge counters from station (tap another creature, as a sorcery) before it's a creature and an anthem. Tapping a creature to station uses that creature's power. (Cube rulings.)
- **Skullclamp on a 1/1 Borg** (+1/-1) kills it right away and draws 2. Each re-equip costs 1. (Card text.)
- **Mulligan for** 2-4 lands plus a rock or a 2-drop artifact creature. Locutus on turn 3-4 is the curve.

## Assumptions
- Bracket 2 is the target, because it's the pod's general bracket. I checked every card with card_lookup. The only Game Changers it flagged (Teferi's Protection, Smothering Tithe) are excluded. The deck has no mass land denial, no extra turns, no two-card infinite combos, and no tutors beyond fetchlands and a basic-land search.
- "No budget limit" ("buy once, cry once"), so fetches, shocks and fast lands are included.
- **Heads-up:** this deck sits at the upper edge of Bracket 2 (strong synergy, efficient removal). If it runs over the table, swap Primary Unimatrix Adjunct and Skullclamp for Command Subadjunct and Reconnaissance Mission to tone it down.
- The template is my own, based on the 8x8 Theory. Category labels are my functional classification. Some cards overlap roles.
