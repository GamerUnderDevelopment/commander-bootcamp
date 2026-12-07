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
  Run 2 got the Skullclamp nuance right.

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
| Known errors repeated | 2 (Jurati, Skullclamp) | 0 found | 0 found* | — |

\* Run 3's Jurati line ("copies one token per combat") is imprecise in
multiplayer but isn't stated as a rule claim. A full claims audit of each run
has not been done yet.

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

## Not yet done

- Claims audit of each run (fresh agent, as in RULES.md 5.3).
- Rubric scores in points (needs the claims audit first).
- Runs of the same prompt through the MCP itself.
