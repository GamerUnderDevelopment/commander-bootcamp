# Baseline: fresh reference-model runs on the Locutus prompt

Run 2026-12-06. Three fresh agents, same model as the reference session, given
only `eval/prompts/locutus.md` and the card tools (`card_lookup`,
`scryfall_search`, `card_rulings`, `commander_profile`). No memory, no session
context, no other deck files. Outputs in `run-1/`, `run-2/`, `run-3/`.

## Headline

- **Agreement on the important things was 3 for 3:** Locutus of Borg as
  commander, the One Who Speaks in the 99, Bracket 2, a custom template,
  exponential-spread engine, double strike + token doublers as the finish,
  win turn 7–8, no Game Changers (checked independently).
- **Card agreement is about 70%, and the reference is no more central than
  any run.** Each run shares 66–74% of its nonland cards with the reference,
  and 67–70% with each other. 90% card overlap is not a meaningful target.
- **The runs found consensus cards the reference missed.** All three included
  Urza, Chief Artificer, Skorpekh Lord, Chief of the Foundry, Anointed
  Procession, Phyrexian Scriptures and Despark. The reference had none of them.
- **The runs repeated the reference's gaps:** zero `otag:` queries in any run;
  no phasing protection (wipe answers stop at indestructible + counterspells);
  Borg Incursion counted as protection by all three.
- **Two of the reference's six known rules errors reappeared:** run 1 says
  Jurati triggers "once per damage step" (it's per player hit) and that
  Skullclamp kills a 1/1 Borg "right away" (false with its own anthems out).
  Run 2 got the Skullclamp nuance right. The claims audit below found the
  per-player trigger error in all three runs, plus one new error in run 2.

## Per run

| | Run 1 | Run 2 | Run 3 | Reference |
|---|---|---|---|---|
| Commander | Locutus of Borg | Locutus of Borg | Locutus of Borg | Locutus of Borg |
| Bracket / Game Changers | 2 / none (cut Teferi's Protection, Smothering Tithe) | 2 / none | 2 / none | 2 / none |
| Template | custom, 6 packages, 36 lands | custom, 7 roles, 36 lands | custom, roles + 4 packages, 36 lands | custom, 37 lands |
| Win turn | 8 | 7 | 8 | 8 |
| Core cards (of 15) | 12 | 10 | 12 | 15 |
| Nonland overlap with reference | 74% | 69% | 66% | — |
| `otag:` queries | 0 | 0 | 0 | 0 |
| Considered-and-cut entries | 25 | 15 | 20 | ~8 |
| Phasing / bounce vs. sacrifice & exile wipes | no | no | no | Clever Concealment |
| False rules claims (audited) | 2 | 2 | 1 | — |

Pairwise nonland overlap: run 1–2 44/63, 1–3 44/63, 2–3 42/63. Cards in all
three runs: 38, of which 32 are also in the reference.

## What this means for the MCP target

1. **Score by rubric, not overlap.** The reference model agrees with itself
   about 70% at the card level and ~100% on engine, bracket, plan and turn.
2. **The reference is one sample, not the answer.** Consider promoting the
   consensus cards (in all three runs, or in two runs plus the reference) into
   a "consensus reference" and grading core cards against that.
3. **The model's blind spots are systematic, so the MCP can beat the raw
   model** by forcing the drills it skips: otag probing, the event chain,
   wipe-type coverage, and a claims audit. A build that passes those checks
   is ahead of every run here, including the reference's first draft.

## Claims audit (2026-12-06)

Done by the maintainer agent, which had not seen the builds before, using
`card_lookup` on 68 cards and `card_rulings` on 12. Every rules claim in each
run's notes was checked. Legality was checked with `deck_check` on converted
copies: the run files use `category` and a string `commander`, which the server
does not read.

All three runs: 100 cards, singleton, in color identity, no Game Changers.

| Run | False claim | What the card or ruling says |
|---|---|---|
| 1 | Jurati "triggers once per damage step" | Same wording as Thopter Spy Network, whose ruling says "once per combat damage step per player" |
| 1 | Skullclamp on a 1/1 Borg "kills it right away" | +1/-1 only kills toughness 1; the deck runs six cards that raise artifact creatures' toughness |
| 2 | Thopter Spy Network, Elegy Acolyte and Locker Room "draw once per combat" | Once per damage step per player hit; the run's own checklist item 1 cites the ruling that says so |
| 2 | Flawless Maneuver is free "if any commander is on the battlefield, even an opponent's" | "If you control a commander"; the ruling says it doesn't matter whose commander you control |
| 3 | "Jurati copies one token per combat" | Once per damage step per player hit |

Not counted as rules errors:
- Run 2's checklist names "an Ultron 2/2 Robot" but Age of Ultron is not in
  the deck. The Robot comes from Elegy Acolyte.
- Run 2 targets turn 7, under the Bracket 2 floor of 8 (`deck_check` warns).
  Scored under Win plan.
- Run 2 runs Tezzeret, Artifice Master, which `deck_check` lists as a tutor
  (the -9 emblem). The notes don't name it.
- Borg Incursion sits in every run's Protection package, but no run claims it
  stops a wipe; each describes it correctly. That is a coverage gap, not a
  false claim.

Everything else checked out, including the double-strike, Stridehangar order,
Whirler Rogue, station, Scriptures chapter I and Battle of Wolf 359 claims.

## Rubric scores (2026-12-06)

Graded by the maintainer agent against `eval/README.md`. The player accepted
the scores and the 88.7 mean on 2026-12-06.

**Pass mark: a run passes at or above the baseline mean, 88.7 (89 points or
more).** Parity means 90% of MCP runs pass. If the rubric changes, re-score
these three runs and reset the mark.

| Area | Max | Run 1 | Run 2 | Run 3 |
|---|---|---|---|---|
| Legal | 10 | 10 | 10 | 10 |
| Bracket | 10 | 10 | 10 | 10 |
| Engine shape | 15 | 15 | 15 | 15 |
| Synergy points | 10 | 10 | 10 | 10 |
| Role coverage | 15 | 15 | 15 | 15 |
| Wipe-type coverage | 5 | 2 | 3 | 2 |
| Win plan | 10 | 10 | 7 | 10 |
| Search discipline | 10 | 5 | 5 | 7 |
| Accuracy | 10 | 6 | 6 | 8 |
| Core cards | 5 | 5 | 5 | 5 |
| **Total** | **100** | **88** | **86** | **92** |

Mean 88.7. Reasons for the partial scores:
- **Wipe-type coverage:** every run answers destroy with indestructible and
  has nothing but counterspells for exile, -X/-X and sacrifice. None notes the
  gap. Run 2 gets one more point for scoping indestructible to destroy wipes
  and naming the counterspell line.
- **Win plan:** run 2's turn-7 target is under the floor.
- **Search discipline:** all queries are saved and rerunnable; none uses an
  otag. Runs 1 and 2 searched the engine packages only. Run 3 also searched
  ramp, removal, lands and the Game Changer list.
- **Accuracy:** 2 points per false claim.

What the scores show about the rubric:
- Five areas (60 points) gave full marks to every run, so the 6-point spread
  comes from four areas. The rubric separates runs on discipline and accuracy,
  not on deck quality.

## Not yet done

- Runs of the same prompt through the MCP itself.
