# Locutus of Borg — Bracket 2 "Borg Collective" (game 2 deck)

## Which Locutus and why
Two Locutus cards exist (`name:Locutus` returned exactly two):
- **Locutus of Borg** {1}{W}{U}{B}, 3/3 lifelink. Artifact creatures you control have "Whenever this creature deals combat damage to a player, create a 1/1 colorless Borg artifact creature token."
- **Locutus, the One Who Speaks** {W}{B}, 1/1. Artifact creatures get +1/+1; or {W}{B}, discard it: 2 damage to target creature, gain 2 life.

I chose **Locutus of Borg** as commander. It's a three-color engine that keeps growing the board, while One Who Speaks is a 2-mana anthem. One Who Speaks is still in the 99. It's an early anthem, and when the board isn't ready it works as a removal spell from hand.

## Synergy points (my own words)
1. **The trigger feeds itself.** Every Borg token is an artifact creature, so it gets Locutus's ability too. Each token that connects next turn makes another. Evasion makes the board grow fast.
2. **Evasion is the real engine.** Locutus does nothing if attackers get blocked, so the deck gives the whole team menace (Extraction Integrant, Skorpekh Lord, Urza Chief Artificer), flying (Cyberdrive Awakener, Magnetic Flux, One), and makes single creatures unblockable (Whirler Rogue). It also plays a lot of flyers that are artifact creatures, like Ornithopter of Paradise, Steelswarm Operator, Strix, Skyscanner, Thopteryx, and the Thopter tokens.
3. **Stacked per-creature triggers.** Co-Option Adjutant, Hive Mind Coprocessor, Antagonist Incorporator, Research Thief, Sharding Sphinx and Bio-Asset Allocator each add another "per artifact creature" trigger. One connecting creature can make a Borg, draw two cards, make a Thopter and drain.
4. **Double strike doubles all of it.** Primary Unimatrix Adjunct and One, Borg Evolved give double strike, so every damage trigger fires in both damage steps.
5. **Token multipliers.** Anointed Procession, Mondrak and Stridehangar Automaton change how many tokens each trigger makes. You choose the order they apply in (see the Stridehangar ruling), so Stridehangar first, then a doubler, gives 2 Borgs + 2 Thopters per hit.
6. **One-sided wipes.** Locutus and the whole team are artifact creatures, so Battle of Wolf 359, Their Name Is Death and Phyrexian Scriptures mostly hit opponents.
7. **Tokens are also mana.** Ambulatory Reactor turns tokens into artifact-only mana. Master of Etherium and Urza Chief Artificer scale with artifact count.

## Scryfall queries run (verbatim) and purpose
1. `name:Locutus` — find every Locutus printing to choose the commander.
2. `id<=WUB f:commander -is:gamechanger t:creature t:artifact (o:flying or kw:flying or o:"can't be blocked")` — evasive artifact creatures that can trigger Locutus.
3. `id<=WUB f:commander -is:gamechanger o:"artifact creatures you control"` — lords, keyword granters and per-creature trigger granters.
4. `id<=WUB f:commander -is:gamechanger (t:borg or o:assimilate or o:borg)` — the Star Trek Borg card pool.
5. `id<=WUB f:commander -is:gamechanger t:artifact o:"{T}: Add" mv<=3 -t:land` — cheap artifact ramp.
6. `id<=WUB f:commander -is:gamechanger (t:instant or t:sorcery) (o:"destroy target" or o:"exile target") mv<=3` — efficient spot removal.
7. `id<=WUB f:commander -is:gamechanger (o:"creatures you control gain indestructible" or o:"creatures you control gain hexproof" or o:"permanents you control gain" or o:"creatures you control phase out" or (o:"artifacts you control" o:indestructible))` — protection for the team.
8. `id<=WUB f:commander -is:gamechanger (o:"destroy all" or o:"exile all" or o:"all creatures get -") (o:nonartifact or o:"you don't control" or o:"your opponents control")` — wipes that spare my side.
9. `id<=WUB f:commander -is:gamechanger (o:"twice that many" or o:"tokens plus" or o:"additional combat")` — token doublers and extra-token effects.
10. `id<=WUB f:commander -is:gamechanger t:land (o:"{W}" or o:"{U}" or o:"{B}") (o:"{W} or {U}" or o:"{U} or {B}" or o:"{W} or {B}" or o:"any color" or o:"{W}, {U}, or {B}")` — Esper dual lands.
11. `is:gamechanger id<=WUB` — full Game Changer list in these colors, to confirm none made the deck.

Every card in the deck was checked with card_lookup for exact Oracle text, cost and color identity.

## Win plan, backup, target turn
- **Primary (turn 8 target; can threaten turn 7 with a fast start):** Cast cheap evasive artifact creatures on turns 1–3 and Locutus on turns 3–4. Start growing the board with menace or flyers, add anthems and draw engines on turns 5–6, then win on turn 7–8 with a team-wide keyword finisher. That's One, Borg Evolved (flying + double strike + lifelink + menace), or Primary Unimatrix Adjunct with Magnetic Flux or Cyberdrive Awakener, plus Tempered Steel or The Borg Queen. Example: 8 artifact creatures at about 3 power each, flying and double strike, is 48 damage spread across the table, plus Bio-Asset Allocator drains.
- **Backup 1: drain.** Bio-Asset Allocator makes every attacker drain each opponent for 1, even through blockers. With a wide board that takes about 8–12 life from each opponent per turn.
- **Backup 2: control the board.** If the pod goes big on creatures, a one-sided wipe (Battle of Wolf 359 / Their Name Is Death / Scriptures) followed by attacks into empty boards. The Borg Queen and Deliver from Chaos also rebuild after a wipe.
- **Reload after an artifact wipe:** Collective Override, Borg Incursion, Hangarback Walker, Whirler Rogue, Assembly Specialist, and recasting Locutus.

## Template rationale
I made my own template: **Borg Collective**. It's 36 lands / 10 ramp / 9 card advantage / 10 removal / 3 wipes / 5 protection / 26 plan, with the plan split into four packages (Evasion & Keywords 6, Anthem 6, Token Engine 8, Drones 6).
- **36 lands, not 38.** Ten ramp pieces (three of them artifact creatures that also attack) plus an average nonland MV of about 3.2 (4 one-drops, 22 two-drops, 13 three-drops) means 36 is enough. Three bridge lands also count as artifacts.
- **Removal 10 + wipes 3 + protection 5 = 18 interaction**, slightly above the 15 default. The pod sometimes wins on turn 7, so I need to stop someone at least once, and a go-wide deck needs protection against a single wrath.
- **Card advantage 9 cards, but more in practice.** About eleven other cards (Locutus, Incorporator, Sphinx, Thopter Spy Network's upkeep tokens, etc.) also produce cards or bodies.
- The 26-card plan uses package logic like the 8x8 idea, but sized to what Locutus needs. Evasion is the gate, anthems make the 1/1s matter, token engines multiply, and drones are the cheap bodies.

## Pilot checklist
1. **Mulligan for** 3+ lands or 2 lands plus a rock, **plus** at least one cheap evasive artifact creature or menace granter.
2. **Before attacking, count evasion.** Locutus only triggers on combat damage to a player. If blockers are up, use Extraction Integrant / Skorpekh Lord menace, or Whirler Rogue. Whirler's cost is tapping two untapped artifacts (no {T} symbol), so freshly made tokens can pay it (Whirler Rogue ruling). It has to be activated **before blockers**, because making an already-blocked creature unblockable doesn't unblock it (same ruling).
3. **New Borg tokens are not attacking.** Locutus creates them without "tapped and attacking", so tokens made in the first-strike damage step won't deal damage in the regular step. They're for next turn.
4. **Double strike triggers twice.** With Primary Unimatrix Adjunct or One out, each connecting artifact creature triggers Locutus (and Co-Option, etc.) in each damage step. The Thopter Spy Network ruling confirms its "one or more" draw can trigger once per damage step, so twice with double strike. If Adjunct leaves after first-strike damage, those creatures deal no regular damage (Adjunct ruling).
5. **Order token replacement effects.** With Stridehangar and a doubler, apply Stridehangar first, then the doubler, for double the tokens + 2 Thopters (Stridehangar ruling). With both doublers, apply both for 4x.
6. **Collective Override:** cast it after attackers are declared and while you control a commander (any commander counts) to choose both modes. The check happens once at casting (Override rulings).
7. **Flawless Maneuver is free** while you control any commander (Maneuver ruling). Keep it up when you're about to overextend.
8. **Phyrexian Scriptures:** use chapter I on a nonartifact creature you want to keep (Losheel or either Urza). It stays an artifact permanently, so it survives chapter II on your next turn (Scriptures rulings).
9. **Battle of Wolf 359** counts X once, when it resolves (ruling), so cast it after making tokens that turn.
10. **Locutus, the One Who Speaks:** keep it in hand as removal ({W}{B}, discard: 2 damage) if the board isn't wide yet. Cast it as an anthem once you have 3+ artifact creatures.
11. **Losheel** prevents all combat damage to your attacking artifact creatures, so attack into anything. It isn't an artifact, so your own wipes kill it unless Scriptures chapter I targeted it.
12. **Ambulatory Reactor mana** comes from a {T} ability on creatures, so tokens made this turn can't use it (summoning sickness; that's general rules, not a card ruling).

## Self-check results
- Count: 100 cards (1 commander + 36 lands incl. 3 Plains/3 Island/3 Swamp + 63 nonland), verified by script.
- Singleton: no duplicate names apart from basic lands.
- Color identity: every card_lookup identity is a subset of W/U/B.
- Game Changers: none. Compared against `is:gamechanger id<=WUB` (41 cards); none of the deck's cards are on that list, and card_lookup flagged none.
- Bracket 2 checks: no tutors, no extra turns, no mass land denial, no two-card infinite combos (Jurati copies one token per combat, which isn't a loop).

## Assumptions
- "No constraints" was read as permission to ignore budget (Buy Once, Cry Once). That's why original duals, shocks and fetches are in. Bracket 2 still applies because that's the pod norm, so no Game Changers.
- Pods are 4-player, so the "two or more opponents" lands come in untapped and Exotic Orchard/Fellwar Stone usually make colored mana.
- Winning on turn 8 is the target. Turn 7 is possible with Sol Ring or an early Locutus plus a menace lord. I didn't build it faster than that to stay inside Bracket 2.
- The double-strike claim also relies on the general rule (702.4) that double strike deals damage in both damage steps. The Thopter Spy Network ruling states the trigger consequence.
