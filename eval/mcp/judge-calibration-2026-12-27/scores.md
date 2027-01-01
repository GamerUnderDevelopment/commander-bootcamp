# Result: per-measurable Sonnet judge calibration (2026-12-27)

Plan: [plan.md](plan.md), written before any score. 20 Sonnet judges (5
measurables x 2 groups x 2 runs), each reading only its pack
(`talrand/`, `anje/`: lists, `cards.md`, `facts.md`) and
[../../judge-rubric.md](../../judge-rubric.md).

| List | Build | Sonnet run 1 | run 2 | spread | Sonnet mean | Opus (move test) | Opus (earlier) |
|---|---|---|---|---|---|---|---|
| A | talrand-move-1 | 36 | 35 | 1 | 35.5 | 40 (1st) | – |
| B | talrand-1 | 35 | 37 | 2 | 36.0 | 38 | 40 |
| C | talrand-2 | 37 | 37 | 0 | 37.0 | 38 | 36 |
| D | talrand-move-2 | 42 | 40 | 2 | 41.0 (1st) | 37 (last: loop) | – |
| E | anje-1 | 37 | 36 | 1 | 36.5 | 39 | 40 |
| F | anje-2 | 37 | 36 | 1 | 36.5 | 42 (1st) | 38 |
| G | anje-move-1 | 38 | 38 | 0 | 38.0 (1st) | 41 | – |
| H | anje-move-2 | 39 | 36 | 3 | 37.5 | 41 | – |

Per-measurable scores are in each `<measurable>-run<N>.md`; no measurable
moved a list by more than 2 points between runs (most moved 0 or 1).

## Against the pass conditions

1. **Run-to-run spread ≤ 2 on every list:** 7 of 8 lists; H moved 3
   (ceiling 8 → 6). **Failed** on one list.
2. **No measurable moves a list more than 2 points on more than one list:**
   none moved more than 2. **Passed.**
3. **Agreement with Opus on each group's top list:** Talrand: Opus's top
   (A, 40) is Sonnet's last (35.5); Sonnet's top (D) is the list Opus
   ranked last for an unlimited-Drakes loop. Anje: Opus's top (F, 42) is
   Sonnet's joint last (36.5). **Failed** in both groups.

**Verdict: failed.** Sonnet per-measurable judges are steadier run to run
than one Opus judge (largest spread 3 against Opus's 4, and every single
measurable within 2), but their totals sit in a narrow 35-41 band and they
rank differently from Opus.

## Why it failed, as far as the files show

- **No judge caught D's loop.** The facts sheet's loop line said "none
  (it reads Snap-style bounce-and-untap loops only)"; D's loop runs on
  High Tide copies, which the check misses. Judges read the line as a
  clean bill: "no two-card infinite or free loop noticed". A scripted
  fact that is silent reads as a fact that clears the deck. Fix: drop a
  check's "none" from the pack, or say plainly what it did not look for.
- **Narrow measurables reward breadth.** D scored highest on consistency,
  ceiling and interaction because it runs the most draw engines and
  removal; the Opus judge marked it down as a whole deck (12 noncreature
  permanents, no Drake payoffs, the loop). One-measurable judges don't see
  the trade-offs between measurables.
- **Score compression:** every Sonnet score is 6-9, so a total moves in a
  band of a few points and small differences decide the rank.

## What this means for measuring rules

- Repeatable is not the same as right: Sonnet agreed with itself and not
  with Opus. Which of the two matches the player is unknown; the only
  ground truth so far is the player's own play and blind reviews.
- Next options, cheapest first: (a) the player blind-ranks the same eight
  lists (or a subset) to say which judge tracks their judgment; (b)
  scripted goldfish games; (c) table games.

## Cost

20 Sonnet judges, 53.6k-62.9k tokens each, about 1.17M in all, about 25
seconds each. One Opus four-list judge is about 75-90k.

## Player's blind ranking: Talrand (2026-12-27)

| List | Build | Con | Thing | Res | Ceil | Inter | Player | Opus | Sonnet avg |
|---|---|---|---|---|---|---|---|---|---|
| A | talrand-move-1 | 9 | 9 | 9 | 9 | 8 | **44 (1st)** | 40 (1st) | 35.5 (4th) |
| C | talrand-2 (off) | 6 | 9 | 9 | 9 | 8 | 41 (2nd) | 38 (2nd=) | 37.0 (2nd) |
| D | talrand-move-2 | 9 | 9 | 6 | 6 | 9 | 39 (3rd) | 37 (4th, loop) | 41.0 (1st) |
| B | talrand-1 (off) | 6 | 6 | 6 | 9 | 8 | 35 (4th) | 38 (2nd=) | 36.0 (3rd) |

Rank agreement with the player (Spearman): Opus 0.65, Sonnet -0.40. Opus
gets the top two right and swaps B and D; Sonnet puts the player's best
list last and the player's third first. The player marked D's ceiling down
("real close to a stall") but didn't count the loop. The player did not flag D's loop either (only the 0.4.4 check did).

Player notes worth testing as rules:
- Terrain Generator is in none of the four lists: mono-color ramp land
  usable on opponents' turns while holding up counters.
- Grand Architect without a clue or investigate engine is out of place;
  mana spent cracking Clues is mana not spent on Drakes.
- Cycling lands are weak when the deck would rather spend that mana on a
  cantrip.
- Shipwreck Dowser and Mnemonic Wall read as overcosted Archaeomancers.
- Mu Yanling vs same-cost enchantments: the body is a removal liability.
- Rogue's Passage is suspect. B reads "like an 8x8 variant not built as one".
- Good picks named: Alandra, Sky Dreamer; Aetherspouts; Aetherize;
  Gravitational Shift; Reliquary Tower; Three Steps Ahead; Curse of the Swine.

Per measurable, player vs Sonnet average (Con / Thing / Res / Ceil / Inter):

| List | Player | Sonnet |
|---|---|---|
| A | 9 / 9 / 9 / 9 / 8 | 8 / 7.5 / 7 / 7 / 6 |
| B | 6 / 6 / 6 / 9 / 8 | 7 / 7.5 / 7 / 7 / 7.5 |
| C | 6 / 9 / 9 / 9 / 8 | 7 / 8.5 / 6.5 / 8 / 7 |
| D | 9 / 9 / 6 / 6 / 9 | 9 / 8 / 7.5 / 8.5 / 8 |

Consistency agrees (D and A on top, B and C below). Ceiling and resilience
are where Sonnet goes wrong: it gives D the best ceiling (player: 6) and A
the lowest interaction (player: 8). The player scores almost only 6 or 9;
Sonnet stays in 6-9 with half steps, so its totals bunch together.

## On the player's 1-3 scale (2026-12-27)

The player found 1-10 hard to use and proposed 1-3 per measurable: 1
doesn't meet the need, 2 meets it, 3 exceeds it. The player rescored the
Talrand group (interaction: A is a 2, no sweeper; resilience: only A is a 3).
Sonnet's scores are converted 1-5 → 1, 6-7 → 2, 8-10 → 3.

| List | Player (Con/Thing/Res/Ceil/Inter) | Player | Sonnet run 1 | Sonnet run 2 |
|---|---|---|---|---|
| A | 3 / 3 / 3 / 3 / 2 | **14** | 12 | 11 |
| C | 2 / 3 / 2 / 3 / 3 | 13 | 12 | 12 |
| D | 3 / 3 / 2 / 2 / 3 | 13 | 15 | 14 |
| B | 2 / 2 / 2 / 3 / 3 | 12 | 10 | 12 |

Sonnet matches the player on 13 of 20 scores in each run, and itself on 16
of 20 between runs. It still puts D first and A third. On this scale the
player has C and D tied, so the order the judges must match is A, then C/D,
then B. The rubric (`eval/judge-rubric.md`) now uses 1-3; interaction needs
a sweeper for a 3.

Opus (jobTestMove head-to-head, one run, one judge for all five) on the same
conversion:

| List | Opus (Con/Thing/Res/Ceil/Inter) | Opus | Player |
|---|---|---|---|
| A | 3 / 3 / 3 / 2 / 3 | 14 | 14 |
| B | 3 / 3 / 2 / 3 / 2 | 13 | 12 |
| D | 2 / 2 / 3 / 3* / 3 | 13 | 13 |
| C | 2 / 3 / 3 / 2 / 2 | 12 | 13 |

*Scored without the loop. Opus matches the player on 8 of 20 scores
(Sonnet: 13 of 20), but gets the top list right and Sonnet doesn't. Opus
reverses the player on B and C, and on D's consistency, thing, resilience
and ceiling. Neither judge reads the measurables the way the player does;
Opus's better total order may be luck in a four-list group.

## Player's blind scores: Anje, 1-3 scale (after goldfishing)

| List | Con | Thing | Res | Ceil | Inter | Total |
|---|---|---|---|---|---|---|
| E | 3 | 3 | 3 | 3 | 2 | 14 |
| F | 2 | 2 | 3 | 3 | 3 | 13 |
| G | 3 | 3 | 3 | 3 | 2 | 14 |
| H | 3 | 3 | 2 | 3 | 3 | 14 |

Player notes:
- E: very consistent and fun. Missing Withering Torment (enchantment
  removal) and Teval's Judgment (draws on the first madness discard each
  turn). The Moment reads as a pricier Ratchet Bomb. No original dual land.
- F: draw-kill fallback, but some pieces are slow and overpriced (Curse of
  Fool's Wisdom, Psychosis Crawler). Still no Teval's Judgment. Grab the
  Prize and Vandalblast are strong picks. Wheels are the biggest gain, for
  refilling the hand more than for the discard. Charming Scoundrel is a
  weak one-time effect next to Mishra (absent). Turn 8 win, stacked drain.
- G: standouts Faith of the Devoted (missing from the other lists), Ro
  Laren (another rummager), Deadly Rollick (free exile removal), Artist's
  Talent (also missing elsewhere). U.S.S. Defiant protects Anje, but this
  deck doesn't mind losing her. Ramp package unclear until played. Turn 7:
  Faith of the Devoted with Black Market Connections sped it up.
- H: many cards missing from the others (Sandman's Quicksand, Tinybones,
  Shadow of the Goblin, Generous Plunderer). Land package is rough;
  manlands are historically weak in Commander. Its two reanimation cards
  suggest a Tinybones reanimator line with discard punishers. Not sold on
  the play-from-exile theme. Turn 8 by Exsanguinate.

Cards the player named as missing that are in none of the four lists:
Teval's Judgment, Withering Torment (Talrand: Terrain Generator in none).

### Judges against the player (Anje, 1-3; key E anje-1, F anje-2, G anje-move-1, H anje-move-2)

| List | Player | Opus | Sonnet run 1 | Sonnet run 2 |
|---|---|---|---|---|
| E | 3/3/3/3/2 = 14 | 2/3/2/3/3 = 13 | 2/3/2/3/3 = 13 | 2/3/2/2/3 = 12 |
| F | 2/2/3/3/3 = 13 | 3/3/3/3/3 = 15 | 3/3/2/3/2 = 13 | 3/2/2/3/2 = 12 |
| G | 3/3/3/3/2 = 14 | 3/3/3/3/2 = 14 | 2/2/3/3/2 = 12 | 2/3/2/3/2 = 12 |
| H | 3/3/2/3/3 = 14 | 2/3/3/3/3 = 14 | 2/3/2/3/3 = 13 | 2/3/2/2/3 = 12 |

Scores matching the player: Opus 13 of 20, Sonnet 10 and 9. Opus and
Sonnet run 1 match each other on 15 of 20, more than either matches the
player. Both judges score E's consistency 2 and interaction 3, and F's
consistency 3; the player scores the reverse. Totals don't separate: the
player has three lists at 14, and Sonnet run 2 gives all four 12. Opus
ranks F first; the player ranks it last.

Both groups (40 scores): Opus matches the player on 21, Sonnet on 23 and
22. Neither judge is close enough to replace the player. The judges agree
with each other where they disagree with the player, which points at the
rubric's anchors, not the model: the judges score what the anchors say,
and the player scores something the anchors don't capture (cost and
efficiency of each piece, missing staples, whether a card's job matters in
this deck).

Player follow-ups (2026-12-28):
- Several of the eight lists would have worked as 8x8s, and all of them
  were successful takes on the concept.
- Teval's Judgment withdrawn as a miss: the player had confused madness
  (discard into exile) with mayhem. Because madness casts come from exile,
  H's cast-from-exile payoffs are a stronger pick than the player first
  scored, and the goldfish likely missed triggers with Nico Minoru out.
- Next: the player builds a combined Anje list from E-H for a blind
  five-list judge run.
- External check (player, 2026-12-28, corrected): commandertemplate.com
  rates E "B2 - Mid" (lower consistency, higher speed) and F, G, H
  "B2 - Low", though F has the highest consistency and total score. The
  player suspects the bracket label weights speed heavily. On consistency
  the site agrees with both judges (F above E), the reverse of the
  player's (E 3, F 2); on total it agrees with Opus (F first).
- commandertemplate.com puts E's speed down to more mana at the low end of
  the curve. The player: E felt more streamlined, with fewer backup plans
  but a more direct route to the win; its cheap rummage "just churned
  constantly", which is what Anje wants most.

Rubric proposals from this (not applied, to test with the combined list):
1. Consistency: in a deck whose plan is discarding (madness, discard
   payoffs), a cheap repeatable loot counts as card flow, not card-neutral.
2. Doing the thing and ceiling reward "several redundant routes" and "more
   than one finisher". The player rates a focused deck higher: many cards
   doing the one route beats several routes. Reward redundancy within the
   plan, not the number of plans.
