# MCP runs on the Locutus prompt

Run 2026-12-06. Three fresh agents with no session context, each given
`eval/prompts/locutus.md` and the `mtg-deck` server (Standing Orders with the
Drills, `get_build_context`, the Field Manual, the new `deck_check` checks).
Outputs in `run-1/`, `run-2/`, `run-3/`. Graded by the maintainer agent, which
also built the server; the player has not reviewed these scores.

## This test is not blind

The Field Manual was seeded from the Locutus reference session. The engine
page the server hands the agents names Locutus's roles and example cards, and
`templates/the-collective` is the reference deck's shape. All three runs
adopted that template slot for slot. These scores show the server delivers the
knowledge it holds. They do not show it can build a commander it has never
seen. A clean test on a held-out commander comes next.

## Scores

Pass mark: 89 (the baseline mean, 88.7). All three pass.

| Area | Max | Run 1 | Run 2 | Run 3 | Baseline mean |
|---|---|---|---|---|---|
| Legal | 10 | 10 | 10 | 10 | 10 |
| Bracket | 10 | 10 | 10 | 10 | 10 |
| Engine shape | 15 | 15 | 15 | 15 | 15 |
| Synergy points | 10 | 10 | 10 | 10 | 10 |
| Role coverage | 15 | 15 | 15 | 15 | 15 |
| Wipe-type coverage | 5 | 5 | 5 | 5 | 2.3 |
| Win plan | 10 | 10 | 10 | 10 | 9 |
| Search discipline | 10 | 9 | 8 | 9 | 5.7 |
| Accuracy | 10 | 10 | 10 | 10 | 6.7 |
| Core cards | 5 | 5 | 5 | 5 | 5 |
| **Total** | **100** | **99** | **98** | **99** | **88.7** |

Mean 98.7.

## What changed against the baseline

| | Baseline runs | MCP runs |
|---|---|---|
| `otag:` queries saved | 0, 0, 0 | 14, 10, 13 |
| Saved queries | 8, 7, 11 | 21, 23, 21 |
| Phasing answers to exile, -X/-X and sacrifice wipes | none | Clever Concealment, Guardian of Faith and U.S.S. Defiant in all three |
| False rules claims found | 2, 2, 1 | 0, 0, 0 |
| Per-player trigger error (Jurati, Thopter Spy Network) | all three | none; all three state it correctly |
| Considered-and-cut entries | 25, 15, 20 | 61, 27, 43 |
| Independent claims audit | none | all three spawned a fresh subagent |
| Core cards (of 15) | 12, 10, 12 | 13, 12, 13 |
| Nonland overlap with the reference | 74%, 69%, 66% | 65%, 52%, 55% |

The MCP runs share fewer cards with the reference than the baseline runs did,
while agreeing more with each other (44, 49 and 47 of 62 nonland cards pairwise;
41 in all three). The searches found cards the reference never considered:
Guardian of Faith, Delney, Streetwise Lookout, Tetsuko Umezawa, Fugitive,
On the Shoulders of Giants, Ojer Taq.

## Claims audit

Every rules claim in each run's synergy points, win plan and Field Orders (as
saved in the deck file) was checked against `card_lookup` on 32 further cards
and the Delney ruling, on top of the cards looked up for the baseline audit.
No false claim was found. Not read in full: the three `notes.md` files (about
35 KB each); run 2's notes carry post-audit wording that differs from its deck
file.

`deck_check` was rerun on each deck file: 0 errors and 0 warnings on all three.

## Why the partial scores

- **Search discipline:** every run used otags it had not probed against an
  exemplar (run 1 five, run 3 four, run 2 all but one), and each read only the
  first part of its largest result sets.

## Problems the runs exposed

- `deck_check` credits U.S.S. Defiant with answering every wipe type. It saves
  itself and one creature. Two runs caught this and said so in Field Orders.
  Fixed after these runs: it is now listed as a limited answer.
- `deck_new` failed when the folder did not exist. Fixed after these runs.
- Drills 2 to 4 say to save with `deck_plan`, but the deck file was only
  created in Drill 6, so all three runs saved their plan late. `deck_plan`
  could not set the slot structure, so run 3 deleted and recreated its file.
  Fixed after these runs: Drill 1 now creates the file and `deck_plan` takes
  the structure.
- Two runs sent several tool calls in one message despite being told not to.
  The server's request queue held; no rate-limit errors were reported.
- There is no tool for probing tags, so probing costs one search per tag and
  the runs skipped it.
- The rubric tops out. With every run at 98 or 99 it can no longer separate
  them; the areas that would (were the unprobed tags right? was the turn-8
  target real?) are not measured.

## Sorin rebuild under the 2026-12-06 rules (run 2026-12-07)

Prompt: "Build me a deck for the Commander Sorin of House Markov, Bracket 2
all other decisions are up to you". Deck:
`decks/sorin-of-house-markov/sorin-v2.deck.json`. This is the scored run for
the rule changes of 2026-12-06 (fresh-agent audit mandatory, re-pick after
audit, commander text searched first, win plan survives own wipes, stat
probe, rock and tutor judgment, tapped lands with a job, neutral sheet,
untested win turns, template from the engine's shape).

Not a blind run: the maintainer agent built it after its own first Sorin
build and after comparing that build with the reference. Graded by the same
agent, so read the score as a process check, not a quality verdict.

| Area | Max | Score | Note |
|---|---|---|---|
| Legal | 10 | 10 | `deck_check`: 0 errors, 0 warnings |
| Bracket | 10 | 10 | Auditor: no Game Changers, no two-card infinites, no extra turns, no MLD |
| Engine shape | 15 | 15 | Stacked converters on one event; no engine page fits and the deck says so |
| Synergy points | 10 | 10 | Nine points, each confirmed by the auditor |
| Role coverage | 15 | 15 | Seven roles, all filled |
| Wipe-type coverage | 5 | 5 | Two phasing cards cover all four types; limits of each card listed |
| Win plan | 10 | 10 | Turn 8 at the floor, labeled untested; after-wipe path confirmed |
| Search discipline | 10 | 8 | 22 saved queries, 7 from the commander's own text. `otag:draw`, `card-advantage` and `ramp` used without a fresh probe; large result sets read to 32-60 cards |
| Accuracy | 10 | 10 | The audit struck 4 claims and corrected 12 before shipping; all fixed. No known false claim remains |
| Core cards | 5 | not scored | Needs the reference list, which stays out of build sessions |
| **Total** | **95 scorable** | **93** | 98 of 100 pro rata; pass mark 89 |

Checks the player asked for:

| Check | Result |
|---|---|
| Fresh audit runs without asking | Yes. Spawned by the builder; `claimsAudit.by` records a fresh agent. Two earlier attempts were cut off (usage limit, session restart) and rerun |
| Extort has its own query | Yes: `keyword:extort` (17). Lifelink and Food also have theirs; `deck_check` prints "Commander keywords searched: lifelink, extort, food" |
| Win plan survives the deck's own wipes | Yes. `winPlan.afterWipe` names Sanguine Bond, Enduring Tenacity, Blind Obedience, flipped Sorin, Aetherflux Reservoir and Exsanguinate; the auditor confirmed each survives Fumigate and Austere Command's creature modes |
| Profile checklist clean | Yes. One rock (Pristine Talisman, with its reason), no tutors, turn 8 (untested), one tapped land with a named job |
| Default template, one plan pool | Yes: 38 / 10 / 10 / 15 / 26, roles kept as labels; no structure warning |
| Audit findings re-pick the slot | 16 findings, 16 decisions recorded. Seven touched a card in the deck; all seven were kept with a rewritten reason, none swapped |
| Sorin's loyalty stated | Yes: 3, from `card_lookup` and the `loy=3` probe |

What the run exposed:
- The audit caught 16 problems in a build whose claims had already passed a
  self-check on the first attempt. Most were notes that left out a condition
  or a mandatory cost (Knight of the White Orchid, Black Market Connections,
  Scheming Silvertongue).
- One claim (the order of a +1 effect and a doubler) is a rules fact the
  tools could not confirm, so it was struck. The server has no way to look up
  the comprehensive rules.
- The auditor judged five Mana advantage picks and two Card advantage picks
  weak fits for their slots. The rubric has no line for that, and the cards
  were left in.
- A re-pick that ends in "kept" is cheap to write. Nothing checks that the
  slot was searched again.
- The session was not restarted after the code change until late in the run,
  so the builder drove the new server build through a script. The audit that
  counted ran after the restart, on the new build.

### Compared with the reference's round 2 (added 2026-12-07)

The player put the reference session's own rebuild under the same rules in
`eval/reference/sorin-v2.deck.json`. Compared after the run above was built
and scored, so it did not influence the build.

| Measure | This run | Reference round 2 |
|---|---|---|
| Structure | 38 / 10 / 10 / 15 / 26 (default) | 37 / 8 / 10 / 15 / 29, reason in history |
| Nonland cards shared | 45 of 61 | 45 of 62 (73%) |
| Average nonland mana value | 2.97 | 3.05 |
| Creatures | 30 | 34 |
| Considered and cut | 70 | 28 |
| Audit | 4 struck, 12 corrected, 0 swapped | 2 struck, 6 corrected, 0 swapped in the record (history says Ajani and Kaya's Wrath went out) |

**Core cards: 5 of 5, which makes the total 98 of 100.** No load-bearing
list exists for Sorin, so this uses the reference's own engine roles (34
cards) as the list: this run has 26 of them, including all seven of the
reference's win pieces. The eight it lacks (Guide of Souls, Ajani's Welcome,
Dazzling Angel, Kambal, Angel of Vitality, Boon Reflection, Epicure of Blood,
Lunar Convocation) each have a stated cut reason in `considered`. The list
is the grader's draft; the player should confirm or replace it.

Where the builds differ:
- **Template.** The reference moved 3 slots from lands and mana into the plan
  pool, citing the 2-mana commander and a curve near 3. This run has the same
  curve and stayed at the default; its auditor called five of the ten Mana
  advantage picks weak. Both point the same way.
- **Life sources.** The reference runs four "your creature enters" gainers
  and more creatures. This run cut them for spell-driven gains (two more
  extort bodies, Papalymo Totolymo, Leyline of Hope).
- **After-wipe claim.** The reference's audit cut its claim down to "close
  out one opponent or a low table; otherwise it's a rebuild". This run's text
  still says "still winning afterward"; its auditor confirmed the pieces
  survive, not that they finish a full table.
- **Amplifier order.** The reference keeps "+1 first, then the doubler" on
  its checklist. This run struck the same line as unverifiable with the
  tools. One of the two audits is wrong about what counts as confirmed.
- **Search gaps, this run.** Seven reference cards never reached
  `considered`: Keeper of the Accord, Burnished Hart, Preacher of the Schism,
  Infernal Grasp, Damn, Akroma's Will, Castle Locthwain.
- **Search gaps, reference.** Seventeen of this run's cards never reached the
  reference's `considered`, among them Sorin, Vengeful Bloodlord, Leyline of
  Hope, Papalymo Totolymo, Restoration Magic and Guardian of Faith.
