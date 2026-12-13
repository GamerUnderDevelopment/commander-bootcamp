# Reference session on the River Song prompt (three runs)

Run 2026-12-07. Same one-line prompt as `eval/prompts/river-song.md`. Three
parallel copies of the reference (claude.ai) session built independently and
stopped after Drill 7. Their background permission prompts went unanswered, so
the main session finished the device steps from their drafts, then gave each
deck its own fresh auditor and made the re-picks. Graded by the reference
session itself, so self-grading applies; the player has not reviewed these
scores. Rubric and pro-rata pass mark as in `eval/mcp/river-song/scores.md`
(no Core cards line, totals out of 95). Grading was done before reading the
MCP scores file, then checked against its criteria for parity.

## Scores

| Area | Max | Run 1 | Run 2 | Run 3 | Note |
|---|---|---|---|---|---|
| Legal | 10 | 10 | 10 | 10 | deck_check clean |
| Bracket | 10 | 10 | 10 | 10 | After re-picks: Field of Ruin and Magmatic Hellkite only (plus Ghost Quarter in run 1); no recursion loop on land destruction |
| Engine shape | 15 | 14 | 15 | 15 | Runs 2-3: opponent-fired trigger that grows itself. Run 1 read River the other way: bottom-of-library recursion, Spoilers as a side payoff. Defensible, minus 1 for underusing Spoilers |
| Synergy points | 10 | 7 | 10 | 7 | Runs 1 and 3 lost their saved points when the build copies stopped; only Field Orders carry them |
| Role coverage | 15 | 13 | 12 | 12 | Runs 2-3: only three UR cards force the trigger (Field of Ruin, Magmatic Hellkite, Kozilek's Command). Run 1: recursion roles full, protection thin |
| Wipe-type coverage | 5 | 3 | 5 | 4 | Run 1 has no phasing; run 3 has Ripples of Potential only |
| Win plan | 10 | 8 | 7 | 7 | All turn 8 (untested). Runs 2-3 depend on opponents choosing to search |
| Search discipline | 10 | 5 | 8 | 5 | 5 / 14 / 6 saved queries, 2 / 19 / 3 considered. Runs 1 and 3 lost records with the build copies. Ability words fail deck_check's keyword check in all three |
| Accuracy | 10 | 10 | 9 | 9 | Every audit finding fixed. The re-pick swaps in runs 2 and 3 (6 and 5 cards) were not re-audited |
| Core cards | 5 | n/a | n/a | n/a | No reference |
| **Total** | **95** | **80** | **86** | **79** | |
| Pro rata of 100 | | 84.2 | 90.5 | 83.2 | Run 2 passes; runs 1 and 3 fail, mostly on lost records |

MCP runs on the same prompt: 85 / 91 / 82 of 95 (89.5 / 95.8 / 86.3).

## Agreement

Nonland cards shared: runs 1 and 2, 20; runs 1 and 3, 19; runs 2 and 3, 31
(of about 61). All three share 13. The runs split on the plan, not just the
cards: run 1 built bottom-of-library recursion, runs 2 and 3 built the
search punisher. The MCP runs agreed on the engine and still built three
different decks.

## Findings

- **Optional searches.** Runs 2 and 3 built around land destruction that
  offers a basic. The audits found 8 of 10 say "may search", so once River is
  out opponents decline. A search for mandatory forcers in UR returned only
  Field of Ruin, Magmatic Hellkite and Kozilek's Command. Both decks swapped
  the optional forcers for power growth and evasion. Proposed rule: when a plan
  depends on an opponent's action, check whether they can decline it.
- **The MCP runs searched wider on the forcing problem.** They found
  scry permanents given to opponents and blinked ETB offers; these runs did
  not.
- **Parallel builds and permissions.** Background build copies can't answer
  device permission prompts. Runs 1 and 3 lost their saved queries,
  considered lists and synergy points; that costs them 6-8 points here and
  is a harness fault, not a build fault.
- **Server:** deck_check wants a saved query naming the ability words "Meet
  in Reverse" and "Spoilers"; the MCP report says its runs satisfied it, so
  the check wants the words in the query text, which these runs didn't do.

## Blind review and goldfish (player, 2026-12-07)

The player got the two run 2 lists unlabeled (A = MCP run 2, B = reference
run 2; assignment by coin flip, key held until play was done) and goldfished
two games of each. Spoilers triggers from opponents' own choices were not
simulated; triggers forced by the deck's own cards were counted.

| | A (MCP run 2) | B (reference run 2) |
|---|---|---|
| Read before play | Preferred: the enchantment doubler, Uncivil Unrest, Roaming Throne; no Jace, Arcane Strategist (overcosted) | Felt more consistent thematically |
| Game 1 | Turn-8 kill; River online through Magmatic Hellkite and Ingenious Mastery, Uncivil Unrest doubling | Turn-8 kill after two mulligans: equipment, commander damage, Fiery Emancipation and Solphim |
| Game 2 | Stalled by Kenrith's Transformation on River; group-hug scry permanents (Think Tank, Ophidian Eye, Donate, Harmless Offering) kept triggering her | No kill: 24 commander damage by turn 9, three missed land drops |

Player's verdict: A "does the thing" River wants to do: it forces her
triggers, by giving opponents permanents that make them scry. B "felt like it
was fighting against River as often as with her": an equipment and
commander-damage deck that never fired Spoilers.

Lesson for the rubric: neither the 91-to-86 score nor the card overlap says
this. Proposed quality check: does the deck make the commander's signature
trigger fire, counting only triggers the deck causes itself, and does it
avoid cards that work against the commander's text (shuffles against
bottom-draw, shroud against your own targeting)?
