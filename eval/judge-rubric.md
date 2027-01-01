# Per-measurable judge rubric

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

How well the deck does what the request asks (the commander's plan and the
named win route), counting only cards that do it without an opponent's
help.

- **1:** The commander's plan is a side note; most cards do generic things,
  and the named win route needs pieces the deck rarely assembles.
- **2:** Most cards serve the plan, and the win route is real, but it needs
  two or three specific pieces together and has little redundancy.
- **3:** Nearly every nonland card serves the plan; several redundant
  routes to the requested win exist by the target turn.

## resilience: Resilience

How well the deck survives removal on its key pieces and board wipes of
each kind (destroy, exile, -X/-X, sacrifice, bounce), and how fast it
rebuilds.

- **1:** One wipe or removal on the commander ends the plan; nothing
  protects or rebuilds.
- **2:** Has some protection or recursion, but it covers only some wipe
  types or needs the right card at the right time.
- **3:** Answers or dodges most wipe types, keeps engines off the
  battlefield or in redundancy, and rebuilds within a turn or two.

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
reach of each answer (targeted, mass, repeatable).

- **1:** A few answers that cover one or two permanent types.
- **2:** About 8-10 answers covering most permanent types, few of them
  flexible or repeatable.
- **3:** At least one sweeper (a deck with strong single-target answers
  but no sweeper is a 2), plus flexible answers for every permanent type and
  the stack, some
  repeatable, at a cost the deck can pay while doing its plan.

## Flags

Every judge also lists rule or profile breaks it sees in its measurable
(Game Changer, a two-card infinite, a free loop the request rules out, a
plain mana rock, a generic tutor, under 38 lands). A flag doesn't change
another judge's score; the scorer records flags beside the totals.
