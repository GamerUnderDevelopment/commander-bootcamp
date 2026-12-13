# Claims audit: Locutus of Borg: Resistance Is Futile

Auditor: fresh agent, 2026-12-08. Source: `locutus.deck.json` only. Every card
in the deck (and every card in `considered`) was read with `card_lookup`;
rulings were pulled with `card_rulings` for the cards whose claims turn on
timing or counting. `deck_check` was run on the file.

`deck_check` result: one ERROR (no claims audit recorded; this report is that
audit). 100/100 cards, all slot counts on target, color identity BUW, no Game
Changer flagged by `card_lookup` on any card in the deck.

Totals: **5 struck, 17 corrected.**

## Struck

Claims that are false as written.

**S1. synergyPoints:** "Lifelink is on Locutus alone."
False. Gold-Forged Thopteryx reads "Flying, lifelink" (the deck's own card
note says "Carrier: flying, lifelink"). Correct statement: lifelink is on
Locutus and Gold-Forged Thopteryx; Bio-Asset Allocator also gains 1 life per
attacking artifact creature. The conclusion (no life-gain payoffs are run)
still stands.

**S2. checklist, "Your own wipes and bracket notes":** "Lifelink is on Locutus
only until One or Akroma's Will."
False for the same reason as S1. Correct: Locutus and Gold-Forged Thopteryx
have lifelink from the start; One, Borg Evolved and Akroma's Will (second
mode) give it to the team.

**S3. history, "Template changed":** "8 card-advantage cards, because six plan
cards also draw on the hit trigger"
False. None of the 31 cards in the Plan slot draws a card on combat damage.
The Plan cards that trigger on the hit make tokens (Antagonist Incorporator,
Jurati, Sharding Sphinx). The four cards that draw on the hit (Thopter Spy
Network, Co-Option Adjutant, Research Thief, Enduring Curiosity) are already
counted inside the 8 Card advantage slots. This was the recorded reason for
moving Card advantage from 10 to 8, so that number has no standing reason.

**S4. history, "Template changed":** "the deck's nonland cards average under 3
mana"
False by printed mana value. The 62 nonland cards total 193 mana value:
average 3.11 (3.13 with the commander). It drops under 3 (169/59 = 2.86) only
if Urza, Chief Artificer (7), Thought Monitor (7) and Organic Extinction (10)
are left out for their affinity and improvise reductions. This was a recorded
reason for 37 lands.

**S5. considered, Ojer Taq:** "the deck's curve stops at 5 except for One"
False. Sharding Sphinx costs {4}{U}{U} (6, no reduction), Urza, Chief
Artificer and Thought Monitor cost 7 before affinity, Organic Extinction 10
before improvise.

## Corrected

Claims that are overstated or missing a condition.

**C1. winPlan.afterWipe:** "Thopter Spy Network (a flying Thopter each upkeep
while you control an artifact)" listed as a rebuild source after an opponent's
wipe.
Ruling (2015-06-22): the ability "won't trigger at all unless you control an
artifact as your upkeep begins". After a creature wipe the deck's only
noncreature artifact is Retrofitter Foundry; every other artifact is a
creature or a token. Blinkmoth Nexus is an artifact only until end of the turn
it was animated. Correct: the Network rebuilds only if Retrofitter Foundry
survived or you recast an artifact on the turn before; otherwise the first
Thopter comes a full turn cycle late.

**C2. card note, Thopter Spy Network:** "A flying Thopter each upkeep if you
control an artifact"
Card: "At the beginning of your upkeep". One Thopter per turn cycle, not one
per player's upkeep (contrast Illustrious Wanderglyph, which does say "each
upkeep"). The second half of the note (draws once per damage step per player)
is confirmed by the same ruling.

**C3. winPlan.afterWipe:** "Elspeth, Storm Slayer (+1 makes a Soldier, doubled
by her own static ability)"
True as rules (two Soldiers), overstated as a rebuild. The token is "a 1/1
white Soldier creature token": not an artifact, so it does not get Locutus's
trigger, and it dies to both of the deck's own wipes. Correct: her +1 makes
chump blockers and planeswalker defense, not carriers.

**C4. winPlan.afterWipe:** "they cost Sai, Whirler Rogue, Mondrak, Urza and
Guardian of Faith if those are out"
Incomplete. They also cost the creature half of Enduring Curiosity (the card
note and checklist do list it) and every Soldier token from Elspeth's +1.

**C5. card note, Battle of Wolf 359:** "Kills your own Sai, Whirler Rogue,
Mondrak, Urza, Guardian of Faith and Enduring Curiosity's creature half."
Conditional on X. Card: "-X/-X ... where X is the number of artifact creatures
you control." Whirler Rogue and Guardian of Faith (toughness 2) die at X>=2,
Enduring Curiosity (3) at X>=3, Sai and Mondrak (4) at X>=4, Urza (5) at X>=5.
The same condition limits what it kills on the other side of the table. An
indestructible counter on Mondrak does not help against -X/-X.

**C6. card notes, Battle of Wolf 359 and Organic Extinction:** "One-sided
wipe"
Both say "nonartifact creatures", with no reference to controller. They spare
opponents' artifact creatures too, and Battle of Wolf 359 spares anything with
toughness above X. Correct: one-sided against non-artifact decks only.

**C7. checklist:** "Battle of Wolf 359 counts your artifact creatures when it
resolves: X is the size of your board."
First half confirmed (ruling 2026-10-07: X is calculated once, as it
resolves). Second half overstated: X is the number of artifact creatures you
control, not your board. Nonartifact creatures, noncreature artifacts and an
unanimated Blinkmoth Nexus do not count.

**C8. card note, Hope of Ghirapur:** "(shuts off a wipe)"
Overstated. Rulings (2017-02-09): the ability can't be used in response to a
spell, and the player "may still activate abilities, play lands, and cast
creature spells." Correct: it stops one player's instant, sorcery, artifact,
enchantment and planeswalker spells until your next turn, only if Hope dealt
that player combat damage this turn, only if activated before the wipe is
cast. The other two opponents are unaffected.

**C9. winPlan.backup:** "Cyberman Patrol makes every block cost the defender 3
life"
Afflict triggers "Whenever a creature with afflict 3 becomes blocked": once
per blocked attacker, not once per blocker. With the deck's own menace
granters a legal block takes two creatures and still costs 3, not 6. (The
checklist wording, "a blocked artifact creature costs the defender 3 life", is
right.) The backup sentence "With a wide board these end the game through
blockers" holds for Bio-Asset Allocator alone; Cyberman Patrol does nothing
unless the opponent chooses to block.

**C10. checklist, "What to hold":** "After a wipe, two carriers in hand and
Locutus in the command zone restart the engine in one turn."
Overstated. Carriers cast that turn cannot attack that turn (only Gingerbrute
has haste), and Locutus from the command zone costs {2} more for each earlier
cast. Correct: recast on one turn, first hits on the next.

**C11. history, "Drill 6: lands":** "none of which must enter tapped on turns
1-3 at a four-player table"
Not true of the checklands. Glacial Fortress, Drowned Catacomb and Isolated
Chapel each read "enters tapped unless you control a [basic type]": as the
turn-1 land they always enter tapped, and on turns 2-3 they need one of 9-10
typed lands already out (Glacial Fortress 10, the other two 9 each).
Shocklands enter untapped only for 2 life.

**C12. history, "Drill 6: lands":** "eight mana creatures"
Five tap for mana (Ornithopter of Paradise, Steelswarm Operator, Oaken Siren,
Gold Myr, H.E.R.B.I.E.); three are cost reducers for artifact spells only
(Etherium Sculptor, Voyager Quickwelder, Foundry Inspector). The reducers do
nothing for the 15 nonartifact interaction spells. Two of the five mana
creatures (Operator, Siren) make restricted mana.

**C13. card note, Otawara, Soaring City:** "Removal, or bounce Locutus..."
The channel ability returns the target "to its owner's hand". It is a bounce,
not removal. The no-commander-tax half holds (tax applies to casts from the
command zone).

**C14. checklist, wipe types:** "None of them stops a wipe that comes from a
creature entering or from an activated ability."
Counterspell reads "Counter target spell": it can counter the creature spell
itself. Correct: Dovin's Veto, Swan Song and An Offer You Can't Refuse can't
stop a creature-borne wipe; Counterspell can, while the creature is on the
stack. None stops an activated ability.

**C15. engine role "Multipliers":** lists Tempered Steel, Master of Etherium,
Locutus, the One Who Speaks, Steel Overseer and Skorpekh Lord.
Those five are anthems: they add damage, not tokens or triggers. Cards that
make more of the class per trigger: Mondrak, Anointed Procession, Elspeth,
Stridehangar Automaton, Primary Unimatrix Adjunct and One, Borg Evolved. The
role has 6 multipliers and 5 anthems, not 11 multipliers.

**C16. engine role "Cheap carriers" (27 cards):**
20 are artifact creatures at 2 mana or less (matches the checklist's "20").
Sai (3 mana, itself not a carrier), Borg Incursion (3), Whirler Rogue (4),
Thopter Spy Network (4, first Thopter on turn 5 at the earliest) and
Illustrious Wanderglyph (5) are carrier makers, not bodies for turns 1-3.

**C17. card note, Jurati, Cordial Queen:** "copies an artifact token (a Borg,
or a bigger Construct)"
Missing a condition. Card: "create a token that's a copy of target artifact
token you control". It needs an artifact token already on the battlefield when
the trigger goes on the stack; the Borgs made by the same hit are not there
yet. On the first hit with no token out, Jurati does nothing. (From card text;
no card ruling covers it.)

## Opponent-dependent cards

| Card | Verb quoted | Can the opponent decline? |
|---|---|---|
| Locutus of Borg and every stacked hit trigger (Antagonist Incorporator, Co-Option Adjutant, Sharding Sphinx, Research Thief, Jurati, Thopter Spy Network, Enduring Curiosity) | "deals combat damage to a player" | Yes, by blocking, if they have a legal blocker. |
| Esper Sentinel | "draw a card unless that player pays {X}" | Yes. Ruling: the payment is the opponent's choice. The note already says so. |
| Cyberman Patrol | "Whenever a creature with afflict 3 becomes blocked, defending player loses 3 life" | Yes: they decline by not blocking, and then take the hit. Either way you get something. |
| Extraction Integrant (second clause) | "Whenever a creature blocks this creature" | Yes, by not blocking. |
| Menace from Extraction Integrant, Skorpekh Lord, Urza, One | menace | An opponent with two blockers blocks. The file says this. |
| Flying carriers, Elspeth's 0, Akroma's Will first mode | "flying" | An opponent with a flier or reach blocks. Swan Song hands one opponent a 2/2 flier. |
| Signal Pest | "can't be blocked except by creatures with flying or reach" | Same as flying. |
| Gingerbrute | "can't be blocked this turn except by creatures with haste" | Only with a haste creature. Close to no choice. |
| Whirler Rogue | "Target creature can't be blocked this turn" | No. Must be used before blockers (ruling 2015-06-22). |
| Borg Incursion | "protection from the color of your choice" | Yes, with blockers of any other color or colorless. |
| Hope of Ghirapur | "target player who was dealt combat damage by Hope of Ghirapur this turn" | Yes: block the 1/1 flier and the ability has no target. |
| Bio-Asset Allocator | "Whenever this creature attacks, each opponent loses 1 life" | No. |
| Collective Override | "for each attacking creature" | No. |
| Illustrious Wanderglyph | "At the beginning of each upkeep" | No. |
| Exotic Orchard | "any color that a land an opponent controls could produce" | Not a choice, but depends on their lands; can fail to make a needed color. |
| Sea of Clouds, Morphic Pool, Vault of Champions | "unless you have two or more opponents" | Not a choice; tapped once the table is down to one opponent. |

The Reliability role (Bio-Asset Allocator, Cyberman Patrol, Collective
Override) holds two cards that leave no choice. Cyberman Patrol is the one
that needs the opponent to block.

## Signature enablers

The file lists 17. Each needs Locutus on the battlefield.

Where the rule is unclear: Locutus's trigger is fired by combat damage, and
the only thing an opponent does to stop it is declare a block. Standing Order
4.9 says to count only cards that leave the opponent no choice. It does not
say whether "they could block if they hold the right blocker" counts as a
choice. The file's `firedBy` picks the lenient reading and says so. Counts
under each reading:

**Reading A, strict (no legal block possible):** 0 cards do it alone.
- Whirler Rogue removes the block outright, but its cost is "Tap two untapped
  artifacts you control" and it arrives with exactly two artifacts (its
  Thopters). Making an artifact creature unblockable needs a third artifact:
  a two-package route whose smaller package is 1. It saves one attacker per
  two artifacts tapped. The file's "only Whirler Rogue's ability removes the
  block outright" is right but omits this.
- Gingerbrute: blockable only by haste creatures, for {1}. Near-certain.
- Akroma's Will with both modes: flying plus protection from each color
  leaves only colorless fliers or reach creatures as blockers (ruling: colorless
  is not a color). Needs bodies.
Strict count: 0, or 1-3 near-certain.

**Reading B, the file's (an artifact creature with power 1+ and evasion, or
team flying):**

| Enabler | Fires alone? | Note |
|---|---|---|
| Hope of Ghirapur | yes | 1/1 flier |
| Gold-Forged Thopteryx | yes | 1/3 flier |
| Baleful Strix | yes | 1/1 flier |
| Steelswarm Operator | yes | 1/1 flier; attacking means not tapping for mana |
| Oaken Siren | yes | 1/2 flier, vigilance |
| H.E.R.B.I.E., Lovable Robot | yes | 1/1 flier; attack or tap for mana |
| Thought Monitor | yes | 2/2 flier |
| Research Thief | yes | 3/3 flier |
| Sharding Sphinx | yes | 4/4 flier |
| Gingerbrute | yes | see above |
| Whirler Rogue | yes | as a maker of two 1/1 flying Thopters |
| Retrofitter Foundry | yes | Servo, then Thopter; needs {2} then {1} and an untap or a turn |
| One, Borg Evolved | yes | itself a 3/3 with flying and double strike |
| Blinkmoth Nexus | yes | 1/1 flier for {1}; must have been controlled since the turn began |
| Thopter Spy Network | no | needs another artifact at your upkeep (C1); the Thopter made in upkeep cannot attack until your next turn |
| Elspeth, Storm Slayer | no | her 0 gives flying to creatures already out; her own tokens are nonartifact |
| Akroma's Will | no | needs artifact creatures already out |

14 work alone, 3 are two-package routes. `deck_check` prints "17 (17 that
work alone)": that figure is wrong, it is 14. Counting each route as its
smaller package, team flying (Elspeth, Akroma's Will) adds 2 and Thopter Spy
Network adds 1, for 17 in total; if each route counts once, 16. Either way the
count is sufficient under reading B.

Inconsistency: Sai is excluded because it "needs a second artifact spell", but
Thopter Spy Network, which needs a second artifact, is included.

No listed enabler fires the trigger without the opponent's consent in the
strict sense. All 17 can be answered by a flier or reach creature except
Whirler Rogue's ability and, nearly, Gingerbrute and a two-mode Akroma's Will.

## Anti-synergy

Cards read against the commander's text ("Artifact creatures you control
have ...").

- **Elspeth, Storm Slayer (+1):** white nonartifact Soldiers. No trigger, and
  they die to the deck's own wipes (C3). Her doubler and 0 are fine.
- **Sai, Whirler Rogue, Mondrak, Urza, Guardian of Faith, Enduring
  Curiosity:** six nonartifact creatures that never carry the trigger and die
  to the deck's own two wipes. The file names all six. Mondrak is also a win
  piece.
- **Tap costs that take attackers out of combat:** Steel Overseer ({T}),
  the mana creatures without vigilance (Ornithopter of Paradise, Steelswarm
  Operator, Gold Myr, H.E.R.B.I.E.), Whirler Rogue (two artifacts, nearly
  always creatures here), improvise on Organic Extinction, convoke on Clever
  Concealment. Whirler Rogue and convoke can use creatures that came in this
  turn (rulings), which softens it. The checklist covers Organic Extinction;
  it does not mention the mana creatures.
- **Sacrifice costs:** Hope of Ghirapur (itself), Sai ("Sacrifice two
  artifacts"), Mondrak ("Sacrifice two other artifacts and/or creatures"),
  Retrofitter Foundry (trades a carrier for a better one). All optional.
- **Blockers handed to opponents:** Swan Song (2/2 flier, noted), Generous
  Gift (3/3), Stroke of Midnight (1/1).
- **Jurati on the first hit** has no target (C17).
- Nothing in the deck stops or undoes the granted trigger itself. No card
  removes artifact status or prevents your own combat damage.

## Template

- **Value sources: one, the granted hit trigger.** Follows from the card:
  Locutus has two lines, lifelink and the grant. Lifelink is on him and one
  other card and no payoff is run, so treating it as a side benefit holds
  (with S1 corrected).
- **Default template over The Collective.** The recorded reason is that one
  value source with a deep feeder pool does not need fixed role slots. The
  pool counts check out today: the saved queries return 298 and 117. The
  "need of 13" cannot be checked from the file.
- **The moved numbers.** Four reasons are given; two fail.
  - 37 lands "because nonland cards average under 3 mana": struck (S4), 3.11.
  - 8 mana cards "because all eight are artifact creatures": true; but three
    are reducers, not mana (C12).
  - 8 card-advantage cards "because six plan cards also draw": struck (S3).
    Of the 8, four draw only on a hit, Esper Sentinel draws only if an
    opponent declines to pay, and three draw unconditionally (Baleful Strix 1,
    Thought Monitor 2, Collective Override per attacker). When hits are
    blocked or after a wipe the deck has little draw. Takenuma is tagged as a
    ninth.
  - Plan 31: follows only if the two cuts above stand.
  Per Drill 8, the Card advantage count and the land count need a new reason
  or a re-pick.
- The template was "Decided in the player's place". The player should be told.

## Profile checklist

- **No mana rocks that don't assist the plan: MET.** No noncreature artifact
  in the deck taps for mana. The only noncreature artifact is Retrofitter
  Foundry, which makes tokens. All five mana sources are artifact creatures.
- **Target win turn 7-8: MET on paper, unproven.** The file says turn 8 and
  marks it "an estimate, untested". Three opponents is 120 life; no goldfish
  is recorded.
- **Tutors generally avoided: MET.** The only library searches are Flooded
  Strand, Polluted Delta and Marsh Flats, which find land cards. Tezzeret,
  Artifice Master was cut for his emblem. Takenuma returns a card from the
  graveyard, not the library.
- **Bracket 2 land destruction (checked by hand): MET.** Generous Gift can
  destroy a land once; nothing recurs it and there is no loop.
- **Mana profile, consistency: MET by card text, with one correction.** 32
  nonbasic lands and 5 basics; duals, shocks, fetches, fast lands, pain lands,
  bond lands and checklands. The checklands can enter tapped early (C11). I
  was told not to read the Field Manual, so this is not checked against
  drills/mana-base line by line.
- **Export format, archidekt: NOT CONFIRMED.** The deck file holds no record
  that `deck_export` ran. Treat as missed until it is run.

Bracket: no Game Changer in the deck. Two-card infinite combos are not tested
by `deck_check` and I did not test them; the file says the same.

## Other findings

- **Win plan and the deck's own wipes: holds.** Eight of the nine win pieces
  are artifact creatures, enchantments, a planeswalker or an instant. Only
  Mondrak dies, and the file says so. The primary path (artifact swarm) and
  the backup (Bio-Asset Allocator, Cyberman Patrol) both survive Battle of
  Wolf 359 and Organic Extinction.
- **The backup is one card.** Bio-Asset Allocator is the only backup piece
  that needs nothing from an opponent, it costs 5, and the deck has no way to
  find it. The file admits this in `alternates`.
- **After an opponent's wipe** the true carrier rebuild is Retrofitter
  Foundry, Blinkmoth Nexus, Locutus recast with tax, and cards in hand.
  Anointed Procession and Tempered Steel survive but make nothing. Thopter Spy
  Network and Elspeth are weaker than stated (C1, C3).
- **Primary plan wording:** "One doubler, anthem or double-strike card turns
  the compounding board into lethal combat damage across the table" is a
  forecast, not a rules claim, and is untested. A token doubler adds no damage
  on the turn it lands.
- **Confirmed and worth keeping:** double strike fires hit triggers twice and
  first-step tokens do not join combat; Jurati and Thopter Spy Network trigger
  once per damage step per player (ruling); two doublers give four times the
  tokens (Anointed Procession ruling); Stridehangar before a doubler gives
  2N + 2 (Stridehangar ruling 2025-02-07 states it outright); Steelswarm
  Operator and Oaken Siren can pay for Locutus and not for Counterspell;
  Collective Override and Flawless Maneuver need any commander you control;
  Glacial Fortress's "10 lands" count; "20 artifact creatures costing 0-2".
- **Considered list:** Class-4 Tactical Cube's reason says "the lookup does
  not show whether its +1/+1 line needs 7 charge counters". That is an
  unresolved doubt left on the record; the lookup prints the anthem line under
  the "7+" bar. The other reasons match card text, apart from S5.
- **Talon Gates of Madara:** "{4}: Put this card from your hand onto the
  battlefield" has no timing limit in its text, and "up to one target
  creature phases out" on entering. Claim holds. Playing it as a normal land
  drop also triggers the phase-out; the target is optional.
- **Deliver from Chaos** makes no Borgs when it exiles a token (mana value 0).
  The note does not say so.
