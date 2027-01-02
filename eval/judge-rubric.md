# Per-measurable judge rubric

v3, standard since 2027-01-01: the player's thing (the win plan), resilience
(protection and redundancy equal) and color-relative interaction anchors.
Passed the quality-gap test (mcp/judge-gap-2027-01-01): it separates weak,
mid and good builds, but scores every good build 15, so use it as a gate,
not a ranker. `judge-rubric-v3.md` is the copy the test runs read.

One judge scores one measurable across a group of four blind lists. Each
judge reads only its judging pack (`list-*.txt`, `cards.md`, `facts.md`, made
by `eval/tools/judge-pack.mjs`) and this section of the rubric. A deck's
total is the sum of the five judges' scores (out of 15). Why: a single judge
weighing all five at once moved one list 4 points between runs
(jobTest tests, 2026-12-26/27); see `eval/METHODOLOGY.md` section 5.

Every measurable is judged against the request and the player's profile
rules given in the judge prompt. Score each deck 1, 2 or 3 (the player's
scale, 2026-12-27): 1 doesn't meet the deck's need in this measurable, 2
meets it, 3 exceeds it. No half points. When unsure between two scores, pick
the lower one and say what would raise it. (Until 2026-12-27 this rubric used
1-10 with anchors at 3, 6 and 9; those anchors are now 1, 2 and 3.)
Read the card text in `cards.md`; never rely on memory of a card. Facts in
`facts.md` are counted by text heuristics: check a surprising one against
`cards.md`.

## consistency: Consistency & flow

How reliably the deck keeps doing something useful every turn from turn 2
to the win turn: enough lands and early plays, and card flow that keeps the
hand full (engines that net cards, not one-for-ones) so it doesn't run out
of gas.

- **1:** Often stalls: few plays under 3 mana, or the card flow is mostly
  one-for-ones and one-shot draws, so a normal game empties the hand by
  turn 6.
- **2:** Plays on curve most games and has a few repeatable draw sources,
  but loses them to one removal spell or a wipe and then runs dry.
- **3:** Plays every turn, and several repeatable, mostly independent
  sources of cards (and mana) keep the hand full through the win turn.

## thing: Doing the thing

How well the deck carries out its win plan. The thing is the win plan, not
the commander (player, 2027-01-01): the commander's synergies shape the plan,
but the plan is how the deck actually ends the game (for example, "loot and
discard into pingers and drains until the table is dead"). Score whether the
deck's cards move it toward that win, counting only cards that do it without
an opponent's help. Don't score by how many cards carry the theme's keyword
(madness, tokens, +1/+1 counters): a card without the keyword that feeds the
win plan, such as draw that keeps the discard engine fed or ramp that pays
for the payoffs, serves the thing; a keyword card that doesn't move the deck
toward winning doesn't.

- **1:** The win plan is a side note; most cards do generic things, and the
  win needs pieces the deck rarely assembles.
- **2:** Most cards serve the win plan and the win is real, but it needs two
  or three specific pieces together and has little redundancy.
- **3:** Nearly every nonland card moves the deck toward its win, and each
  job the win plan needs (engine, fuel, payoff, finisher) has several cards
  doing it by the target turn.

## resilience: Resilience

How well the deck keeps its plan going through removal and wipes.
Protection (pieces that keep key cards alive) and redundancy (other cards
doing the same job, and how fast the deck rebuilds) count equally: a deck
can earn a 3 with either, or with a mix of both. The exception is a plan
built on a piece nothing else in the colors can replace (a commander whose
ability is the whole deck, a one-of engine with no substitutes): there
redundancy isn't available, so judge mainly how well that piece is
protected. Count the
commander as part of the rebuild: a cheap commander is cheap to recast, a
hasty one can wait in the command zone and come down on the lethal turn, and
cards that repeat the commander's job mean losing it doesn't stop the plan.

- **1:** One wipe or removal on the commander ends the plan; little
  protection, few other cards doing the same job, nothing that rebuilds.
- **2:** Some protection or redundancy, but losing a key piece or a wipe
  still costs several turns, or recovery needs one specific card.
- **3:** Key pieces are covered, by protection, by several cards doing each
  key job (engine, payoff, commander's role) with a cheap or safely held
  commander, or by both, and the deck is back on plan within a turn or two
  after a wipe.

## ceiling: Ceiling

How strong the deck's best realistic draws are within the request: how fast
and how decisively it can win when it draws well. Free or infinite loops
the request rules out don't count toward the ceiling.

- **1:** Even its best draws win slowly (turn 10+) or need opponents to do
  nothing.
- **2:** Good draws win around the target turn against a table that
  interacts some.
- **3:** Good draws win at or before the target turn through interaction,
  with more than one finisher.

## interaction: Interaction

How well the deck answers what opponents do: creatures, artifacts,
enchantments, planeswalkers, spells on the stack, graveyards, and the
reach of each answer (targeted, mass, repeatable). Score against what the
deck's colors can do (player, 2026-12-31): a color pair without a kind of
answer (e.g. B/R has no counterspells and no one-sided "farewell" wipes)
isn't marked down for lacking it; judge how well the deck uses the best
answers its colors have.

- **1:** A few answers that cover one or two permanent types.
- **2:** About 8-10 answers covering most permanent types, few of them
  flexible or repeatable.
- **3:** At least one sweeper the colors allow (a deck with strong
  single-target answers but no sweeper is a 2), plus flexible answers for
  every permanent type its colors can answer, some repeatable, at a cost the
  deck can pay while doing its plan. A stack answer counts only where the
  colors have one.


## Flags

Every judge also lists rule or profile breaks it sees in its measurable
(Game Changer, a two-card infinite, a free loop the request rules out, a
plain mana rock, a generic tutor, under 38 lands). A flag doesn't change
another judge's score; the scorer records flags beside the totals.
