# Claims audit: Splinter 8x8 (Best Ninjas, Foot Finish)

Fresh-agent audit, 2026-12-18. The auditor did not see the build. Card text, rulings and
Game Changer status checked with `card_lookup`, `card_rulings` and `scryfall_search` on
2026-12-18. The sim scripts are in
`<scratchpad>/audit-splinter8/`
(`sim.py`, `ablate.py`, `swaps.py`).

## Struck (false claims)

1. **Dokuchi Silencer note: "Discard a creature (e.g. a Foot-made extra) to destroy a
   creature or planeswalker; doubled."** The card says "you may discard a creature card".
   Foot Assault makes tokens on the battlefield, not cards in hand, so it can't feed this.
   Each doubled instance needs its own creature card from hand. Suggested wording: "Discard a
   creature card from hand to destroy a creature or planeswalker of the player hit; doubled,
   but each instance costs its own creature card."
2. **Signature enablers: Satoru, the Infiltrator counted as working alone** (signature.enablers,
   and deck_check's "5 cards work alone"). The trigger has an intervening if: "if none of them
   were cast or no mana was spent to cast them". Casting Satoru for {U}{B} fires nothing. It
   draws only when another nontoken creature enters uncast (ninjutsu, Karai's
   return-to-battlefield). Move it to `conditional` (needs a ninjutsu entry).
3. **packageWhy Card advantage: "4 non-Ninja draw engines; most card advantage comes from
   Infiltrator, Oroku, Moon-Circuit and Yuriko in the Ninja packages."** Oroku Saki and
   Moon-Circuit Hacker are Ninjas, and they sit in the Card advantage slot itself, not in the
   Ninja packages. Two of the four are Ninjas. Suggested wording: "4 cards: two Ninja draw
   triggers (Oroku, Moon-Circuit), April's Clues and Kaito, Cunning Infiltrator's loot; the
   rest comes from Infiltrator and Yuriko."

## Corrected (overstated or misleading claims)

1. **Checklist and Mirror Entity note: "Never activate for X=0 (everything dies)."** True as a
   rules fact (Mirror Entity ruling: X=0 makes your creatures 0/0 and they go to the
   graveyard). As a play order it's wrong, because X=0 is a free mass sacrifice outlet for the
   drain backup. The Cruel Celebrant ruling says that when it dies at the same time as other
   creatures, "its ability triggers for each of them". Zulaport's and Bastion's
   "whenever ... dies" work the same way. After combat, X=0 drains each opponent
   (Celebrant + Zulaport + Bastion) = up to 3 per creature you control, with no Phyrexian
   Altar needed. The X=0 activation also makes everything a Ninja. Whether Splinter doubles
   those death triggers when he dies in the same event is **not confirmed**. Teysa Karlov's
   rulings apply her effect to creatures that die with her, but Splinter has no such ruling,
   so count it undoubled. Suggested wording: "Never X=0 *unless* it's the drain finish: with
   Celebrant/Zulaport/Bastion out, X=0 after combat drains each opponent 1 per drainer per
   creature."
2. **winPlan.primary: "Nine tokens plus three attackers at X=4 is 48 damage, 16 per
   opponent."** The arithmetic holds: 12 bodies x 4 = 48, and Foot tokens attack each
   opponent. But 16 of 40 is not a kill. It needs three Foot permanents (Foot plus two squad
   payments = 7 mana on an earlier turn) plus 4 more for X. It also understates Anointed
   Procession, which **doubles the squad copies too**: they're tokens, so "If an effect would
   create one or more tokens ... twice that many". With Procession out first, Foot plus two
   squad payments is 5 Foot permanents, each making 2 tokens per opponent, so 30 tokens per
   attack. Splinter's doubling adds draws, Treasures and Yuriko drains, not combat damage.
   Suggested wording: "...is 48 damage, 16 per opponent: about 40% of the table, so it
   usually takes two Foot attacks or Procession (which also doubles squad copies)."
3. **synergyPoints: "Mirror Entity makes every creature a Ninja for the turn, so drainers and
   non-Ninja attackers double too."** Only creatures on the battlefield when the activation
   resolves are affected (CR 611.2c, rules/trigger-doublers rule 3). Non-Ninja attackers gain
   something only if they have triggers (Hoard Robber, Celebrant, Zulaport). Suggested
   wording: "...makes every creature *on the battlefield when it resolves* a Ninja..."
4. **synergyPoints: "Endless Foot Assault tokens are Ninjas: each hit feeds Infiltrator,
   Yuriko and Thief, doubled."** Infiltrator and Yuriko trigger per Ninja. Prosperous Thief
   triggers "one or more ... deal combat damage to a player": once per player, not per token.
   Suggested wording: "each token hit feeds Infiltrator and Yuriko; Thief gets one trigger per
   opponent hit."
5. **Signature: "5 cards work alone" (enablers list).** Recount: only **Moonsnare
   Specialist** fires outright ("up to one target creature"). Turncoat Kunoichi needs an
   opponent's creature to target. Elektra needs an opponent's creature with power 3 or less.
   Satoru Umezawa needs a ninjutsu activation. Satoru, the Infiltrator: see Struck 2. That's
   1 outright and 4 conditional.
6. **Grand Abolisher note: "Opponents can't respond on your turn."** The card stops spells and
   abilities of artifacts, creatures and enchantments. Land abilities (channel lands, Maze of
   Ith style lands), planeswalker abilities and triggered abilities still work. Suggested
   wording: "Opponents can't cast spells or activate artifact, creature or enchantment
   abilities on your turn."
7. **Satoru Umezawa note: "doubled look-at-three on the first ninjutsu each turn."** The
   ability "triggers only once each turn". No ruling available through the tools confirms
   that Splinter's additional instance gets past that limit. Count one look per turn until a
   ruling confirms two.
8. **packageWhy Evasive openers: "8 plus Ornithopter gives one in the opening 7 about 60% of
   the time."** Hypergeometric for 9 cards in 7 of 99 is **50%**. Counting Thousand-Faced
   Shadow (a {U} flyer) as a tenth gives about 53%.
9. **packageWhy Mana: "about 8 counting Thief, Altar, Cloud and Orochi"**, and the history line
   "Prosperous Thief, Phyrexian Altar, Cloud of Faeries and Orochi's Treasures also ramp".
   Cloud of Faeries untaps up to two lands for a 2-mana spell, so it nets zero; it doesn't
   ramp. Orochi is already one of the 4 listed Mana cards, so it is counted twice. The real
   count is about 6.
10. **packageWhy Removal Ninjas: "doubled enter triggers make each a two-for-one."** Only
    Moonsnare, Kunoichi and Elektra have enter triggers. Throat Slitter, Mistblade and Dokuchi
    need an unblocked hit (Dokuchi also needs two creature cards to discard), and Kaito, Bane
    of Nightmares has no doubled removal at all. Suggested wording: "three enter triggers and
    three hit triggers, each doubled; Kaito stuns."
11. **packageWhy Protection: "3 plus Akroma's Will and Teferi's Veil: one wipe answer by the
    alpha turn."** Five cards in 14 seen is 54%, so about half of games, not reliably. Akroma's
    Will and Flawless Maneuver stop only destroy and damage wipes. Veil covers only creatures
    that were declared attackers. With the 4 counterspells it's 9 cards and 76%. Say "about
    half, three quarters counting counters".
12. **packageWhy Pillowfort: "one tax effect by turn 6 in about half of games."** Teferi's Veil
    is not a tax. With 4 tax effects (Prison, Propaganda, Sphere, Muse) in 13 cards it's 44%:
    "a bit under half".
13. **Engine roles.** "Class token maker (wipe-proof)" lists Anointed Procession, which is a
    doubler, not a maker. "Grants the class" lists Changeling Outcast and Mothdust Changeling,
    which are class members, not granters. Mirror Entity is the only granter.
14. **Turtle Lair note: "Any color for Ninja spells."** That's accurate, but ninjutsu is an
    activated ability, not a spell, so Lair's colored mana **can't pay ninjutsu costs**. It
    pays only for casting Ninjas and for sneak, which is a cast. Add "(not ninjutsu)".
15. **Considered: Rime Chill "costs up to 7".** Vivid makes it cost {1} less per color among
    your permanents. In this three-color deck it usually costs 4. The cut still stands on
    Kaito's -2.

## Confirmed

- Splinter: "If a triggered ability of a Ninja creature you control triggers, that ability
  triggers an additional time." Choices are made per instance (ruling 2026-01-27). Ninja-ness
  granted by another effect counts (Elite Arcanist example in the ruling).
- Endless Foot Assault isn't doubled by Splinter (it's an enchantment). Squad makes copies.
  Each copy makes one token per opponent "tapped and attacking", for every opponent, not only
  the ones attacked (ruling). The tokens were never declared attackers (ruling). Wipe-proof.
  "Whenever you attack" needs at least one declared attacker, so the afterWipe line ("any
  attack, even a single recast opener") is right.
- Anointed Procession doubles Foot tokens: 6 per copy per attack with 3 opponents. It also
  doubles Treasures, Clues, Illusions and Naga copies.
- Mirror Entity: base X/X plus all creature types, until end of turn. The checklist order is
  right: drainers out *before* activating, and activate after the Foot tokens enter and
  blockers are declared.
- Akroma's Will: both modes if you control a commander as you cast it (any commander,
  ruling). Double strike makes combat-damage triggers fire in both damage steps, and Splinter
  doubles each, so 4 per hit (rules/combat-damage-triggers rule 2). Bonus not noted: protection
  from each color also means colored creatures can't block, which is near-unblockable.
- Teferi's Veil triggers on "attacks". Foot tokens and ninjutsu or sneak entries were never
  declared, so they don't phase out (confirmed by the Foot and ninjutsu rulings). The phasing
  trigger happens after combat damage (ruling), so creatures dealt lethal combat damage aren't
  saved.
- Sphere of Safety counts enchantments you control: Foot token copies, Bastion, Procession,
  Veil, Prison, Propaganda and Mirror Room all count.
- Prosperous Thief and Orochi Soul-Reaver: "one or more ... deal combat damage to a player"
  triggers once per player hit, then doubled. Thief: 2 Treasures per opponent per combat
  (Rogues count). Orochi: 2 Treasures and 2 manifests per opponent hit, from any creature.
  Ninjutsu entries attack the same player as the returned creature (ruling): plan the
  spread at declare attackers.
- Satoru, the Infiltrator: ninjutsu entries aren't cast, so it draws (doubled). Sneak is a
  cast with mana, so it doesn't. Tokens don't count ("nontoken").
- Higure: a tutor for Ninja cards only, on its own combat damage, doubled to two searches. It
  is thematic under the profile. {2}: target Ninja can't be blocked.
- Flawless Maneuver: free if you control a commander; team indestructible.
- Phyrexian Altar with the drainers: Celebrant and Zulaport ("this creature or another")
  drain each opponent 1 per death, Bastion 1. Under an active Entity, Celebrant and Zulaport
  are Ninjas, so 2 each. Bastion stays 1, since it's an enchantment. Not a loop: every death
  uses up a creature.
- Cruel Celebrant and Zulaport become Ninjas under Mirror Entity only if they were on the
  battlefield when it resolved. Zulaport is a Rogue (Thief triggers off it).
- Ingenious Infiltrator: per Ninja hit, so 2 cards per Ninja including Foot tokens. Yuriko: 2
  reveals per Ninja hit, each opponent loses the revealed card's mana value. Mirror Room //
  Fractured Realm has MV 10 in the library (Room ruling: combined characteristics), a big
  Yuriko reveal.
- Fallen Shinobi (4 cards, doubled), Moonblade (2 Illusions), Naga (2 copies), Karai (2
  returns; to the battlefield if sneak was paid), Thousand-Faced Shadow (2 copies, from-hand
  entry while attacking), Throat Slitter, Mistblade (ninjutsu {U}), Moonsnare, Kunoichi
  (permanent exile if sneaked), Elektra, Oroku (draw 2 and lose 2), Moon-Circuit: text and
  doubled counts are right.
- Fractured Realm stacks with Splinter. Two "additional time" effects give three triggers
  (Roaming Throne ruling, same wording). It also doubles enchantment triggers (Foot, Bastion).
- Kaito, Bane of Nightmares (ninjutsu planeswalker, -2 stun, 0 draws per opponent who lost
  life). Kaito, Cunning Infiltrator (counter per creature hit, +1 unblockable and loot, -2 2/1
  Ninja). April (a Clue per Mutant/Ninja/Turtle entering; not doubled, she isn't a Ninja).
- Channel lands cost {1} less per legendary creature: Splinter counts.
- Clever Concealment phases out any number of nonland permanents, which answers destroy,
  exile, -X/-X and sacrifice wipes.
- Considered reasons: Deep Hours, Silver-Fur Master, Hamato Yoshi (static), Krang & Shredder
  (6 MV), Ninja of the Hand (power-up is activated), Undead Hand Ninja, Tetsuko (power or
  toughness 1 or less), Dark Leo & Shredder and Shredder (halving), Make a Stand, Inspired
  Charge, Blood Artist (target player), Ashnod's Altar (colorless), Volatile Claws (red),
  Pitiless Plunderer (4 MV), Dead Drop, Teferi's Protection (Game Changer), Kaito Shizuki
  (-7 creature-tutor emblem), Norn's Annex (artifact tax): all correct.
- packageWhy numbers that hold: Value Ninjas 11 in the top 12 = 78% ("about 80%"); Removal 7
  by turn 7 = 67%; Finisher 11 by turn 7 = 83%; Interaction 9+7+1+2 = 19.

## Bracket and profile

**Bracket 2 findings (rules):**
- Game Changers: none. Checked the 48 Game Changers with identity within W/U/B; none are in the
  list. Grand Abolisher, Propaganda, Akroma's Will, Fallen Shinobi and Phyrexian Altar are not
  Game Changers.
- Two-card infinites: none found. Pairs checked: Phyrexian Altar with Celebrant, Zulaport,
  Bastion, Karai or Mirror Entity (every sacrifice uses up a creature, no recursion loop).
  Mirror Entity with Altar (finite). Karai's return needs combat damage. Cloud of Faeries
  isn't a Ninja, so Splinter doesn't double its untap. Even with Fractured Realm (Cloud
  untaps 4) plus Moonsnare bouncing Cloud and itself, the loop costs 6 and makes 4, so it's
  net negative. Naga copies grow exponentially but only one step per combat. That's not a loop.
- No extra turns, no mass land destruction.

**Profile findings (preferences):**
- Rocks: Sol Ring is exempt. Phyrexian Altar is a sac outlet that feeds the drain, which
  assists the plan. **Met.**
- Tutors: Higure (Ninja cards only) is thematic. **Met.** Tell the table.
- Multi-card board loops: none. **Met.**
- Target win turn 7-8: the deck records turn 11. **Missed.** See Simulation: the gap is
  structural, not one card.
- deck_check also reports the engine page `engines/trigger-multiplier` as missing from the
  served Field Manual. The file exists in the repo, so the build probably needs
  `npm run build` and restarting. That's a maintenance item, not a claim.

## Simulation

**Method** (`sim.py`): 4,000 goldfish games per configuration, 3 opponents at 40, draw on
turn 1, one free mulligan for hands outside 2-5 lands. Greedy play order: Sol Ring, Splinter on
turn 2-3, evasive 1-2 drops, Procession, Foot Assault with all affordable squad payments
(Procession doubles squad copies), drainers, Mirror Entity, Decree when wide. In combat, Foot
tokens are created, then ninjutsu or sneak in priority order (Yuriko, Infiltrator, Thief, Naga,
Moonblade, Thousand-Faced Shadow, Higure, ...), returning the weakest non-trigger attacker.
Then the best of {nothing, Akroma's Will} x {Entity X = all remaining mana} is picked. Splinter
doubling is modelled for Infiltrator, Yuriko (real mana values from the list), Thief, Orochi,
Hoard Robber under Entity, Moonblade, Naga, Oroku, Higure, Satoru x2 and Thousand-Faced Shadow.
After combat: Altar sacrifice-all if lethal, and Entity X=0 drain if lethal. Interaction,
pillowfort and protection are dead cards in a goldfish.
- **open**: no blockers, everything attacks.
- **evasive**: every non-evasive attacker is blocked. Only flyers, unblockables, ninjutsu or
  sneak entries and Splinter-unblockable Ninjas ({1}{U}) connect. Foot tokens are blocked and
  die (feeding the drains).

| Variant | Median kill turn | by T7 | by T8 | by T10 | by T12 |
|---|---|---|---|---|---|
| open | 9 | 20% | 36-38% | 65-67% | 83% |
| evasive | 15 | 1% | 3-4% | 14% | 28-30% |

The builder's median of about 11 with about 15% by turn 8 falls between the two variants, which
is consistent with my numbers. Turn 11 is a fair record for a table with some blockers.

**What drives the result** (`ablate.py`, each card replaced by a dead card):
- **Yuriko is the engine.** Without her: open, by-T8 falls from 38% to 22%. Evasive, the median
  goes past turn 16 (by T10 falls from 15% to 4%). Her doubled drains on every Ninja hit,
  including Foot tokens, do most of the killing.
- Foot plus Entity together: open by-T10 falls from 66% to 56%, evasive from 15% to 11%. They
  matter but aren't the main kill. Each alone is worth only 2-5 points.
- The drain group (Celebrant, Zulaport, Bastion, Altar): evasive by-T10 falls from 15% to 11%.
  It's the best route through blockers, because blocked Foot tokens dying feeds it.
- Procession and Akroma's Will each change under 1 point (they need too many other pieces).
- The X=0 drain play adds about 1 point (Celebrant, Zulaport and Entity are rarely all out).
- Speed is capped by roughly 22 cards that do nothing in a goldfish (9 interaction, 5
  pillowfort, 3 protection, and so on). That's the tempo-control choice the player made, and
  why turn 7-8 is out of reach without changing the package sizes.

## Suggested swaps

All checked with `card_lookup`: legal in Commander, not Game Changers, within W/U/B. Sim deltas
are from `swaps.py` (4,000 games, X=0 allowed).

1. **Great Teacher's Decree -> Coat of Arms** ({5} artifact: "Each creature gets +1/+1 for each
   other creature on the battlefield that shares at least one creature type with it"). Every
   Foot token, changeling and Ninja shares Ninja, so 9 Foot tokens plus 4 Ninjas make each one
   +12. This was the best single swap: open by-T8 38% to 40%, by-T10 67% to 69%; evasive by-T10
   14% to 16%, median 15 to 14. It's symmetric: warn about opposing tribal boards.
2. **Sphere of Safety -> Arcane Adaptation** ({2}{U} enchantment, name Ninja: "Creatures you
   control are the chosen type", in every zone). A permanent Mirror Entity type grant. It
   removes the activation-timing problem: Celebrant, Zulaport, Hoard Robber, Illusions,
   manifests and anything entering later are Ninjas, so all their triggers double every turn.
   It's still an enchantment for the Foot wipe-proof shell. Caveats: Higure then finds *any*
   creature card (a generic creature tutor, so tell the profile and the table), and Cloud of
   Faeries becomes a Ninja (untap 4; still not a loop, see Bracket). Sim: neutral to +1 point
   alone (the sim credits only drains and hit triggers). Maskwood Nexus ({4}, every creature
   type, plus a {3},{T} changeling maker) is the colorless alternative.
3. **Hoard Robber -> Black Market Connections** ({2}{B} enchantment: each first main phase,
   Treasure and/or draw and/or a 3/2 changeling token). Profile-legal ramp: it draws and makes
   Ninja/Rogue bodies, so it passes the rocks rule. Life is the cost. Sim: evasive by-T10 14% to
   16%, open neutral.
4. **No card: the Mirror Entity X=0 drain** (Corrected 1). Change the checklist so the deck
   can use it.

Swaps 1-3 together: open median 9, by-T8 40%, by-T10 70%; evasive median 14, by-T10 19%. **No
four-card change gets the median to turn 7-8.** That would need moving about 4-6 slots from
pillowfort and interaction into cheap evasive bodies and ramp, which changes the tempo-control
identity. Present it to the player as a choice (Drill 4): keep the shell and record turn 10-11,
or shift package sizes toward speed.
