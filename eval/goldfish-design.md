# Design: scripted goldfish games (draft, 2026-12-27)

Status: design only, nothing built. Why: model judges disagree with each
other (Sonnet calibration failed, 2026-12-27) and cost about 1.2M tokens per
eight-list round. A script that plays each list solo many times costs no
model tokens, gives the same answer every run with a fixed seed, and can run
on all ~10 builds per side that `METHODOLOGY.md` asks for.

## What it should answer

Consistency and ceiling, the two measurables that are about the deck playing
itself. It cannot judge resilience or interaction against real opponents;
those stay with the judge, the player and table games.

Per list, over N games (1,000 to start) on the play, with a London mulligan
policy:

| Metric | Meaning |
|---|---|
| Land drops made by turn 4 / 6 | Mana base check |
| Mana spent by turn 6 / 8 | How much the deck actually uses what it makes |
| Dead turns to turn 8 | Turns with mana up and nothing castable |
| Empty-hand turn | First turn the hand is 0-1 cards (gas check) |
| Engine online turn | Commander plus the plan's engine pieces on the battlefield (from `deck.engine` roles) |
| Win pieces by target turn | Share of games with the win plan's pieces in hand or play (`deck.win`) |

Each reports a median and a 10th-90th percentile spread, so a deck that wins
big sometimes and stalls often looks different from a steady one.

## Two ways to build it

**A. Our own abstract simulator (Node, in `eval/tools/`).** Cards are reduced
to a few effects read by the same text readers `deck_check` uses: land and the
colors it makes, mana source (amount, tapped or not, ramp land fetch), one-shot
draw, repeatable draw per turn, cost reducer, plan piece, win piece. A greedy
policy plays a land, then casts the most expensive castable spells, engines
first. Every card the readers can't classify is played as a vanilla spell, and
the report says how many there were.

- For: fast, deterministic, small (about 400-600 lines), and uses our readers,
  so a reader fix improves both `deck_check` and the sim.
- Against: it skips most of the game. Triggers (Talrand Drakes, Anje madness),
  combat, life totals and loops are not modeled unless we add each one. Its
  numbers are close to what `deck_check`'s probability lines already estimate,
  plus curve and sequencing.

**B. Forge's headless simulation mode.** Forge is an open-source MTG rules
engine with an AI player, and the project documents a command-line `sim` mode
that plays decks against each other. If it supports Commander pods, it plays
real games with every card's real text, opponents included, at no model cost.

- For: full rules, real opponents (fixed control decks), win rate and win turn
  as the measure, the closest thing to table games.
- Against: needs Java and a Forge install; decks are converted to `.dck`;
  Forge's AI plays poorly, so results measure "deck piloted by a weak player";
  card coverage and Commander support in `sim` mode are **unverified**.

## Recommendation

Check B first: a 30-minute spike to install Forge, confirm `sim` runs a
Commander game, convert one list, and time 10 games. If it works, B answers
the real question (does the deck win) and A isn't needed. If it doesn't, build
A, scoped to the metrics table above and nothing more.

## How we'd know it works (disproof first)

Same rules as the judge calibration. It is disproved as a measure if:

1. Two runs of 1,000 games with different seeds move any list's median by
   more than one turn or its share metrics by more than 5 points.
2. On the eight calibration lists it ranks either group against the player's
   blind ranking with fewer than 2 of the 4 places right, or ranks a list the
   player calls unplayable in the top two.
3. (B only) more than 5% of a list's cards are unsupported in Forge.

Controls: the player's own Nashi build and an EDHREC average list for each
commander run alongside every test, so a change in the sim shows up there
before it is read as a change in the builds.

## Open questions for the player

- Is a weak-AI win rate (B) useful to you, or do you trust solo numbers (A)
  more?
- What target turn should "win pieces by target turn" use when a request
  doesn't name one? The profile says 7-8.
