# Claims audit: Splinter, Radical Rat, Ninja Tribal (Naga spread)

Fresh-agent audit (Drill 8), 2026-12-17. Auditor did not see the build session.
Card text and rulings checked with the mtg-deck MCP (`card_lookup`,
`card_rulings`, `scryfall_search`); legality with `deck_check`.
Simulation scripts: `<scratchpad>/audit-splinter\sim.py`.

## Result

Every card note, the win plan, Field Orders (checklist), engine roles, signature,
synergy points and considered reasons were checked. **3 claims struck** (false) and
**13 corrected** (overstated or incomplete). The deck is legal for Bracket 2: 100 cards,
singleton, W/U/B identity, no banned cards, no Game Changers, and no two-card
infinite combo found. Its one tutor is Higure, the Still Wind, a thematic Ninja tutor
the profile allows. The main problem is speed, not rules. The profile wants a win on
turn 7-8. The build says turn 11. My goldfish gives a median of turn 10 with no
blockers and turn 13 when only evasive creatures connect. Mist-Syndicate Naga is in
hand or on the battlefield by the end of turn 5 in only 14-19% of games. No small swap
I tested closes the gap (see Win turn).

## Struck

**S1. Mockingbird needs X=2, not X=3.**
Where: Mockingbird card note ("X=3 (4 mana): a flying copy of a Naga") and Field
Orders, "The Naga engine" ("Mockingbird needs X=3").
Why: Oracle text: "enter as a copy of any creature on the battlefield with mana value
less than or equal to the amount of mana spent to cast this creature". Ruling
2024-07-26: "Mockingbird's second ability counts all mana spent to cast Mockingbird,
not just mana spent on {X}." Mist-Syndicate Naga has mana value 3. With X=2 you spend
{2}{U}, which is 3 mana.
Replacement: "X=2 (3 mana total): a flying copy of a Naga. A flying 3/1 still gets
Tetsuko's unblockability."

**S2. Foot Elite's +1/+0 does not switch Tetsuko off on a Naga.**
Where: Field Orders, "The Naga engine" ("Anything that pumps a Naga (Spark Double's
counter, Foot Elite's +1/+0, ...) switches that off for the pumped creature"), and the
Foot Elite note ("The +1/+0 switches Tetsuko off on the creature it pumps").
Why: Tetsuko: "Creatures you control with power **or** toughness 1 or less can't be
blocked." Foot Elite gives "+1/+0", so a 3/1 Naga becomes 4/1 and its toughness is
still 1. The trigger resolves in the declare attackers step, before blocks. The pump
only removes Tetsuko's evasion from a creature whose toughness is 2 or more and whose
power goes from 1 to 2: Yuriko (1/3), Dark Leo & Shredder (1/3), Inkrise Infiltrator
(1/2), Walker of Secret Ways (1/2).
Replacement (Field Orders): "Anything that raises a Naga's toughness (Spark Double's
counter, Kaito, Bane of Nightmares's +1/+1 emblem) switches that off. Foot Elite's
+1/+0 does not: a 4/1 Naga is still unblockable." Replacement (Foot Elite note): "The
+1/+0 is safe on Nagas and other X/1s. On 1/X creatures such as Yuriko or Dark Leo it
switches Tetsuko off."

**S3. Faerie Seer is not a signature enabler.**
Where: `signature.enablers`.
Why: Faerie Seer is a "Creature — Faerie Wizard". Splinter: "If a triggered ability
of a **Ninja creature** you control triggers...". The deck's own note on Faerie Seer
says "not a Ninja, so once."
Replacement: remove it from `signature.enablers`. It stays in its other roles (evasive
body, digging).

## Corrected

**C1. Tetsuko covers about a third of the enablers, not "most".**
Where: Tetsuko note ("...Endless Foot Assault tokens, most enablers").
Why: Of the 27 listed signature enablers, 10 have power or toughness 1 or less: Naga,
Thousand-Faced Shadow, Faerie Seer, Yuriko, Dark Leo, Mistblade, Walker, Dokuchi,
Moon-Circuit Hacker and Oroku Saki. The other 17 have power and toughness of 2 or more
(for example April O'Neil, Kunoichi Trainee 2/2, Ingenious Infiltrator 2/3, Moonblade
3/2 and Higure 3/4).
Replacement: "...and about a third of the Ninja enablers (the X/1 and 1/X ones)."

**C2. Phantasmal Image: Splinter's own ability kills it, and Naga copies made from it
carry the weakness.**
Where: Field Orders, "Protection" ("Phantasmal Image copies die the moment anything
targets them, including your own Foot Elite or Kaito's +1"). Also the primary win
plan, which counts Phantasmal Image as an extra Naga.
Why: The Image has "When this creature becomes the target of a spell or ability,
sacrifice it." Splinter's "{1}{U}: Target Ninja can't be blocked", Higure's "{2}:
Target Ninja creature..." and Turtle Lair all target. Ruling 2017-03-14: "The Illusion
creature type and the triggered ability ... are both copiable values." So every token
an Image-Naga makes is also an Illusion that is sacrificed when targeted.
Replacement: add "...and Splinter's own {1}{U}, Higure's {2} and Turtle Lair. Every
token an Image-Naga makes has the same weakness: give that line evasion with Tetsuko,
not with targeted abilities."

**C3. Moonsnare Specialist by ninjutsu can't get a blocked attacker through.**
Where: Moonsnare note ("bouncing two creatures (blockers, or your own to save them)").
Why: Ninjutsu can be activated only after blockers are declared (Moonsnare ruling
2022-02-18). By then blocks are locked in. Removing a blocker does not make the
attacker it blocked unblocked (CR 506.4). The Tetsuko ruling shows the same rule:
"Once a creature you control has been blocked, changing its power to 1 or less won't
cause it to become unblocked." The tools hold no ruling that states the general rule
outright.
Replacement: "bouncing two creatures (an opponent's best permanents, or your own to
save them). Hard-cast it before combat to clear blockers."

**C4. After a wipe, Endless Foot Assault needs you to attack first.**
Where: `winPlan.afterWipe` ("Endless Foot Assault ... makes attacking Ninja tokens
whenever you attack").
Why: The trigger is "Whenever you attack". On an empty board you have nothing to
attack with, so it makes nothing until a creature (Splinter, or a recast body) can
attack.
Replacement: "...makes attacking Ninja tokens once you have one creature to attack
with."

**C5. Arcane Denial: the caster may draw up to two, next upkeep, and you draw one.**
Where: Arcane Denial note ("the caster draws two").
Why: Oracle text: "Its controller may draw up to two cards at the beginning of the
next turn's upkeep. You draw a card at the beginning of the next turn's upkeep."
Replacement: "Stops a wipe of any type; its caster may draw up to two next upkeep and
you draw one."

**C6. Sakashima's Student can't copy the creature it returns.**
Where: Sakashima's Student note and Field Orders ("Sakashima's Student ninjutsus in as
a Naga copy").
Why: Ruling 2012-06-01: "Because you return the unblocked attacking creature to its
owner's hand while activating the ninjutsu ability, you can't have Sakashima's Student
enter as a copy of that creature."
Replacement: "...as a copy of a Naga that stays on the battlefield. Return a different
unblocked attacker."

**C7. Dokuchi Silencer needs one creature discard per kill.**
Where: Dokuchi note ("you may discard a creature card to destroy ... twice").
Why: Each instance reads "you may discard a creature card. When you do, destroy...".
Under Splinter's ruling, choices are made separately for each instance. Two kills cost
two creature cards.
Replacement: "Hit, twice: discard a creature card to destroy a creature or
planeswalker that player controls (two discards for two kills)."

**C8. Three Tree Mascot and Cloud of Faeries add no net mana.**
Where: the "Mana advantage" slot (6 cards) and the structure reason.
Why: Three Tree Mascot: "{1}: Add one mana of any color. Activate only once each
turn." It filters color but adds no mana. Cloud of Faeries costs {1}{U} and "untap up
to two lands", which makes it free but adds nothing. That leaves 4 cards that add
mana: Sol Ring, Ornithopter of Paradise, Prosperous Thief and Orochi Soul-Reaver.
Replacement: count these two as fixing/free bodies, not mana advantage, or replace
one with a creature that makes mana (see Weakest three: Hoard Robber).

**C9. Dark Leo & Shredder's halving runs against the plan choice, and it fires only
on Dark Leo's own hit.**
Where: Considered list (Shredder, Shadow Master: "the player chose the Naga plan
without the halving finishers"), Dark Leo note, Field Orders "Finishing" ("each hit
halves that player's life twice"), and the backup plan ("halves a player's life twice
per hit").
Why: Dark Leo: "Whenever Dark Leo & Shredder deal combat damage to a player, create a
1/1 black Ninja creature token. Then if you control five or more Ninjas, that player
loses half their life, rounded up." The halving triggers only when Dark Leo itself
connects, not when any Ninja does. The deck keeps a halving finisher while it gives
"no halving finishers" as the reason to cut Shredder, Shadow Master. The note admits
this, but the considered reason contradicts it.
Replacement: "When Dark Leo connects with five or more Ninjas, that player loses half
their life twice." Then either cut Dark Leo, or reword the Shredder reason as "one
halving card (Dark Leo) is the limit".

**C10. Scalding Tarn and Misty Rainforest find three of the four shocks/duals, not
Godless Shrine.**
Where: Scalding Tarn note ("Underground Sea, Tundra, the shocks").
Why: Scalding Tarn searches for "an Island or Mountain card". Misty Rainforest
searches for "a Forest or Island card". Godless Shrine is a Plains Swamp.
Replacement: "...Underground Sea, Tundra, Watery Grave, Hallowed Fountain."

**C11. Token doublers have no triggers to double.**
Where: Field Orders, "Splinter's doubling" ("...and the token doublers are not Ninjas:
their triggers happen once").
Why: Anointed Procession, Mondrak and Exalted Sunborn each read "If ... would be
created ..., twice that many ... instead." That is a replacement effect, not a
triggered ability. They double every token, including Naga copies, whatever Splinter
does.
Replacement: "...April O'Neil, Live on the Scene, Endless Foot Assault and Teferi's
Veil are not Ninjas: their triggers happen once. The token doublers are replacement
effects and apply to every token you create."

**C12. No changeling in the deck has a trigger to double.**
Where: synergy point 4 ("changeling enter triggers double too").
Why: The deck's changelings are Changeling Outcast, Mothdust Changeling and Three Tree
Mascot. None has a triggered ability (oracle text checked).
Replacement: "Changelings are Ninjas: Changeling Outcast is a 1-mana unblockable
Ninja, and every changeling counts for Yuriko, Ingenious Infiltrator and Dark Leo's
five-Ninja check."

**C13. Small count and enabler slips.**
- The considered reason for Cackling Counterpart says "seven clone effects already do
  that". The engine role "Extra carriers" lists eight. Replacement: "eight copy effects".
- Walker of Secret Ways is listed in `signature.enablers`. Its only trigger is "look
  at that player's hand". It does fire, but the value it adds is the activated
  ability, which Splinter doesn't touch. Replacement: keep it, but note "trigger is
  minor; listed for the reuse ability", or drop it from enablers.

## Profile checklist

| Requirement | Status | Reason |
|---|---|---|
| No mana rocks that don't assist the plan (Sol Ring exempt) | **Met** | The only rock is Sol Ring (exempt). The other mana pieces are creatures: Ornithopter (flying body to ninjutsu off) and two Ninjas that make Treasure. See C8: two "mana" cards add no net mana. |
| Target win turn 7-8 | **Missed** | The build says turn 11 (untested). My goldfish median is turn 10 with no blockers and turn 13 with evasive-only damage (see Win turn). |
| Tutors generally avoided; thematic allowed | **Met** | One tutor, Higure, the Still Wind, which finds only a "Ninja card". Fetch lands are not tutors (ruled 2026-12-07). Kaito Shizuki's generic -7 emblem tutor was already cut. |
| Bracket 2 land destruction | **Met** | No land destruction in the deck. |
| Avoid multi-card loops that need a board | **Met** | Naga + Splinter + Tetsuko grows the board exponentially, but it is not a loop and not infinite. No board-loop finisher. |
| Mana profile: consistency | **Met** | Original duals, shocks, fetches, checklands, fastlands (Seachrome Coast, Darkslick Shores, Concealed Courtyard), painlands and Command Tower. No land that always enters tapped. The channel lands and Turtle Lair name their roles. Glasspool Shore enters tapped but sits in the Plan slot as a modal card. |
| Export format: archidekt | **Missed (pending)** | `decks/splinter-ninjas/` has no export file and `history` records no `deck_export` run. Run `deck_export` in archidekt format before the Briefing. |

## Win turn

**Model** (`sim.py`, 4,000 games per run, seed 1):
- Three opponents at 40 life who never interact. The deck plays its first land on turn
  1 and draws from turn 2 (on the play).
- Mulligan: the first one is free. Keep 2-5 lands, otherwise go down to 6 or 5.
- Each turn: play a land (Glasspool as a land only if no other land is in hand). Cast
  Splinter as soon as 3 mana is available. Hold mana for the best ninjutsu or sneak in
  hand if an evasive attacker is ready (Naga, then Thousand-Faced Shadow (only with a
  Naga attacking), Yuriko, Ingenious, Higure, Dark Leo...). Then cast by a priority
  list: Sol Ring, Tetsuko, Ornithopter, Cloud, doublers, Pathlighter, clones (only if
  there is something worth copying), payoffs, cheap bodies, then the rest.
- Splinter doubles every Ninja trigger. Naga hits make 2 copies (times 2 per doubler).
  Thousand-Faced Shadow makes 2 attacking Naga copies. Yuriko reveals and drains twice
  per Ninja hit. Ingenious draws 2 per Ninja hit. Dark Leo makes tokens and halves at 5
  Ninjas. Moonblade, Endless Foot Assault, Thief, Orochi, Higure (tutors Naga first),
  the Kaitos, Satoru draw, and Fractured Realm (at 7 spare mana) are all modeled.
  Interaction cards are dead in a goldfish.
- Damage focus-fires the lowest-life opponent. Yuriko's drain hits all of them.
- **Model A:** no blockers; every attacker connects.
- **Model B:** only evasive creatures connect. That means fliers, "can't be blocked",
  power or toughness 1 or less with Tetsuko, everything with Midnight Pathlighter, one
  creature from Kaito's +1, and Ninjas made unblockable with spare mana through
  Splinter's {1}{U} (Nagas first).

| | Median win turn | Win by turn 8 | Win by turn 10 | No win by turn 16 |
|---|---|---|---|---|
| Model A (no blockers) | **10** | 32.4% | 62.8% | 5.1% |
| Model B (evasive only) | **13** | 5.0% | 21.9% | 20.2% |

**Mist-Syndicate Naga by turn 5** (in hand or on the battlefield at the end of turn 5,
counting Higure tutors and mulligans): **19.0%** (A) and **14.4%** (B). Natural odds
without tutors or mulligans are 11.1% on the play (11 cards seen) and 12.1% on the
draw.

**How much the plan depends on the Naga:**
- Naga forced into the opening hand: A median 7 (81.8% by turn 8). B median 12.
- Naga and Tetsuko both forced: B median 9 (41.2% by turn 8).
- Naga removed from the deck: A median 10 (21.0% by turn 8). B median 13.

So the Naga plan is fast when the one Naga shows up. It shows up early in fewer than
one game in five. The rest of the time the deck wins with the backup (Yuriko drain,
Dark Leo, beatdown). Taking out Yuriko drops A's turn-8 rate to 21.7%; taking out Dark
Leo drops it to 23.8%.

**Smallest change.** No swap of 1-4 cards I tested closes the gap to turn 7-8:
- The three replacements below: A 32.6% by turn 8, median 10. B 5.1%, median 13.
- Cutting four 5-6 drops for 1-2 mana evasive bodies: A 32.2%, median 10.
- Levitation for Walker (team evasion): B median 12, 26.0% by turn 10.
- 36 lands plus Spectral Sailor: no change.

The gap is structural. The plan has one carrier (Mist-Syndicate Naga is the only Ninja
whose hit copies itself; `scryfall_search` confirms) and one card that finds it
(Higure, the only Ninja tutor in W/U/B). The smallest change that actually helps is
more team evasion (Pathlighter in the opening hand gives B a median of 10), and it
still does not reach 8. The player has to choose:
- (a) record the honest win turn as 10-11 and keep the plan,
- (b) add a finisher that doesn't need the Naga (the player declined the halving
  finishers), or
- (c) accept Dark Leo as that finisher on purpose and say so in the plan.

## Opening hands

`deck_check`'s 48% is correct. Hypergeometric for 7 cards from 99 with 37 lands: fewer
than 3 lands is 47.5%, 2-5 lands is 80.4%, and fewer than 2 lands is 18.6%. A 7-card
hand averages 2.6 lands at 37, so "fewer than 3" is the wrong alarm. The figure to
watch is fewer than 2 lands, at 18.6%.

The curve: the 62 nonland cards have an average printed mana value of 2.87, with 7
one-drops, 19 two-drops, 17 three-drops, 14 four-drops, 4 five-drops and 1 six-drop.
Most Ninjas come in for 1-3 mana through ninjutsu. Splinter costs 3, Splinter's {1}{U}
is a mana sink every turn, and Fractured Realm wants 7 mana.

At 37 lands, 3 lands by turn 3 on the play happens 72.7% of the time; at 36 it is
70.4%. **37 is right for this curve.** 36 would also do, given Glasspool Mimic doubles
as a land and Sol Ring, but it bought nothing in the simulation. Keep 37 and keep the
Field Orders' "two or more lands" mulligan rule.

## Weakest three and replacements

All three replacements were checked with `card_lookup`. Each is in color, legal in
Commander, and not a Game Changer (each one came back from a `-is:gamechanger
f:commander` search).

1. **Walker of Secret Ways → Spectral Sailor.** Walker's hit trigger only looks at a
   hand, it costs 2 to ninjutsu as a 1/2, and its reuse trick costs {1}{U} plus another
   ninjutsu. Spectral Sailor ({U}, 1/1, flash, flying, "{3}{U}: Draw a card") is a turn-1
   evasive body to ninjutsu the Naga off and a mana sink late.
2. **Shark Shredder, Killer Clone → Faerie Mastermind.** Shark Shredder is a 4-mana
   4/4 with no evasion (sneak costs 5), and its trigger needs a creature in an
   opponent's graveyard. It does nothing for the Naga plan. Faerie Mastermind
   ({1}{U}, 2/1, flash, flying) is a 2-mana evasive body that draws cards. Its toughness
   of 1 also gets Tetsuko's evasion.
3. **Three Tree Mascot → Hoard Robber.** Mascot adds no net mana (C8) and is a ground
   2/1. Hoard Robber ({1}{B}, 1/3 Rogue: "Whenever this creature deals combat damage to
   a player, create a Treasure token") has power 1, so Tetsuko makes it unblockable.
   It makes real mana, and as a Rogue it also triggers Prosperous Thief ("Ninja or
   Rogue creatures"). That makes it a creature that "feeds the win", which the profile
   prefers.

## Checked and fine

- Splinter's text, and the rule that it doubles only Ninja creatures' triggers. Each
  instance chooses targets separately (Splinter ruling 2026-01-27).
- Mist-Syndicate Naga: two copies per hit under Splinter. Every copy has the trigger
  (ruling 2019-06-14). Copies attack next turn. The 1, 3, 9, 27 growth with Tetsuko holds.
- Thousand-Faced Shadow: the trigger needs it to enter from hand while attacking.
  Ninjutsu satisfies that. Under Splinter it makes two attacking token copies, and
  targets are chosen per instance. No ruling contradicts the deck's claim that the
  tokens arrive after blocks and deal damage; the tools hold no ruling that states
  the unblocked status outright. Casting it for {U} gives a 1-mana flier.
- Spark Double: the copy isn't legendary, and that exception is copiable (ruling). A
  Naga copy is 4/2, so it loses Tetsuko. The deck says this correctly.
- Legend rule for Phantasmal Image and Sakashima's Student copying a legendary creature.
- Mirror Room + Fractured Realm with Splinter: Ninja triggers fire three times. This
  matches the stacking ruling on Roaming Throne (two "additional time" effects give
  three triggers). Mirror Room's token copy is correct.
- Token doublers with doubled triggers: Anointed Procession gives four copies per Naga
  hit. Two doublers multiply (Procession ruling: "four times").
- Tetsuko's text, and the claim that anthems and toughness pumps switch it off (Spark
  Double, Kaito, Bane of Nightmares's emblem, Silver-Fur Master, Splinter, Hamato Yoshi).
- Satoru, the Infiltrator: ninjutsu, Karai's sneak return and Shark Shredder's steal
  all draw (twice). Sneak is a cast with mana, so it doesn't draw. Its ruling on mana
  spent for additional costs is consistent.
- Teferi's Veil: attackers phase out at end of combat, after damage (ruling 2008-04-01),
  until your untap step. It doesn't cover creatures that didn't attack, including Naga
  copies made that turn. The Field Orders say so.
- Clever Concealment: phasing beats destroy, exile, -X/-X and sacrifice. Convoke is correct.
- Yuriko, Ingenious Infiltrator, Ninja of the Deep Hours, Moon-Circuit Hacker, Oroku
  Saki, Fallen Shinobi, Prosperous Thief and Orochi Soul-Reaver: text and doubled
  counts are correct.
- Mistblade, Throat Slitter, Karai, Elektra, Turncoat Kunoichi (sneak makes the exile
  permanent), Moonblade, Higure (Ninja cards only; Tetsuko is not one), Satoru
  Umezawa (once each turn; grants ninjutsu {2}{U}{B}).
- Kaito, Bane of Nightmares (ninjutsu {1}{U}{B}; the +1 emblem pumps Ninjas) and
  Kaito, Cunning Infiltrator (+1 unblockable and loot, -2 makes a 2/1 Ninja).
- Exalted Sunborn warp {1}{W}: exiled at the next end step, recastable later.
- April O'Neil, Live on the Scene: a Clue for each Mutant, Ninja or Turtle that
  enters. Not doubled.
- Ninjutsu and sneak timing: both happen after blockers. The creature enters attacking
  but was never declared as an attacker (rulings).
- Removal and counter notes (Swords, Infernal Grasp, Go for the Throat, Anguished
  Unmaking, Feed the Swarm, Get Lost, Counterspell, Disallow, Three Steps Ahead spree
  costs). The channel lands. Turtle Lair. Note: Turtle Lair's colored mana pays for
  Ninja *spells* (sneak is fine) but not for ninjutsu, which is an activated ability.
- Considered reasons: costs and text confirmed for Silver-Fur Master, Splinter, Hamato
  Yoshi, Impostor Syndrome, Ojer Taq, Cackling Counterpart, Quasiduplicate, Mirror
  Image, Omni-Changeling, Fated Infatuation, Keeper of Keys, Levitation, Hushbringer,
  Kaito Shizuki (generic -7 tutor), Nashi, Krang & Shredder, Ninja's Blades,
  Okiba-Gang Shinobi, Silver Myr, Mana Leak and Universal Automaton.
- Legality (`deck_check`): 100/100, BUW identity, singleton, no Game Changer or
  banned-card flags. Tutors: Higure only.
