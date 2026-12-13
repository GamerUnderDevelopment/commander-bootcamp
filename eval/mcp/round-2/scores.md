# Round 2: Tetzin after the reference agent's fixes (run 2026-12-09)

One build, on the rules as changed 2026-12-08 (value sources by search
overlap, package-size reasons, exchanges as conditional, an 80% enabler
chance in place of the floor of 8, token makers, back faces, the win-turn
miss rule, goldfish cap). Prompt: `eval/prompts/tetzin.md`.

Method: a fresh builder stopped after Drill 7; a fresh auditor read the deck
file alone (`tetzin/audit.md`); the builder did the re-picks and Drills 8-9.
A third fresh agent graded the deck blind from the rubric, the deck file and
the audit (`tetzin/grade.md`). It was not told who built the deck. This is
the first score in the repo not given by the maintainer agent.

## Result

| | Yesterday's build (`rules-12-14/tetzin`) | This build |
|---|---|---|
| Graded by | Maintainer agent | Fresh blind grader |
| Score | 90 / 95 | 85 / 95 |
| Shared nonland cards with the reference (by front face) | 30 of 62 (48%) | 36 of 62 (58%) |
| Shared nonbasic lands with the reference | 13 | 20 |
| Incubate cards | 0 | 7, all of the reference's package |
| Target turn | 9 (misses the profile) | 8 (untested) |
| Signature chance by turn 3 | not computed then; 96% now | 98% |
| Audit: struck / corrected | 4 / 12 | 3 / 10 |
| Cards swapped after the audit | 3 | 0 |

The two scores are not comparable: different graders, and the "Does the
thing" cap now applies. The grader was stricter on every judgment line.

## The grader's scores

| Area | Score | Points lost for |
|---|---|---|
| Legal | 10/10 | |
| Bracket | 10/10 | |
| Engine shape | 14/15 | Craft called a value source though it is a one-time cost |
| Synergy points | 5/5 | |
| Role coverage | 13/15 | 6 anthems carry the win (61% to hold one by turn 7); thin ramp; Dowsing Device cannot give the Colossus haste once it is a land |
| Wipe-type coverage | 5/5 | |
| Win plan | 8/10 | No damage math for turn 8; the backup rebuilds the same army |
| Search discipline | 4/5 | Six enablers in the deck's own saved query neither picked nor listed as considered |
| Does the thing | 8/10 | Capped until a goldfish game logs the trigger |
| Accuracy | 8/10 | One false claim left: Harvest Hand "fires Tetzin when cast" (it fires on entering) |

The grader's verdict on the question the player asked: the deck does what
Tetzin wants, from turn 3 on. Its weakness is closing the game, not fighting
the commander.

## What the fixes did

- **Token makers:** worked. The builder found incubate from the tools and
  confirmed the token type; the 7-card package closed most of the overlap gain.
- **Win-turn miss:** the build reached turn 8 instead of recording 9. The
  grader expects games to run past 8 more often than the sheet says.
- **Package-size reasons:** written for every package, and the auditor
  corrected three of their numbers. The check is doing its job.
- **Value-source overlap test:** kept craft as a second source (2% shared).
  The builder and the grader both question it: craft fodder and engine cards
  are the same double-faced artifacts, and craft is a one-time cost. The test
  compares query results, not what each source needs.
- **Remaining gap to the reference:** mostly blink (the reference has 9
  re-entry cards, this build 5).

## Open for the player

- The Field Orders tell the pilot to leave Tetzin in exile when her own
  craft exiles her (citing CR 903.9a). No tool can show rule text, so the
  claim is unverified; the builder kept it because leaving it out loses the
  Colossus.

## The reference's Tetzin, graded by the same agent (added 2026-12-09)

The same grader scored the reference deck (`eval/reference/tetzin.deck.json`),
copied to a neutral path and named "deck B" so nothing said where it came
from. Report: `tetzin/grade-reference.md`.

| Area | Reference (B) | This build (A) |
|---|---|---|
| Legal | 10 | 10 |
| Bracket | 10 | 10 |
| Engine shape | 11 | 14 |
| Synergy points | 4 | 5 |
| Role coverage | 12 | 13 |
| Wipe-type coverage | 3 | 5 |
| Win plan | 7 | 8 |
| Search discipline | 2 | 5 |
| Does the thing | 6 | 8 |
| Accuracy | 6 | 8 |
| **Total (of 95)** | **71** | **85** |

Read with care:
- Not fully blind: the grader had just graded A, and the request said a
  second deck would be compared.
- The rubric rewards records this server is built to produce (saved
  queries with counts, wipe-type notes, considered-and-cut). About 8 of the
  14-point gap is record-keeping (Search discipline 3, Wipe-type coverage 2,
  Engine shape partly). On the deck itself (role coverage, win plan, does
  the thing) the gap is 4 points.
- B had no separate audit report; A's audit fixed 13 claims before grading.

Where the grader found B stronger: protection for the commander and a way to
give the crafted Colossus haste (Swiftfoot Boots, Padeem, U.S.S. Defiant),
more repeatable blink (Displacer Kitten, Thassa), and two enablers A's
search returned but never weighed (Matzalantli, Thaumatic Compass).
