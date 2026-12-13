# MCP runs on the River Song prompt (held-out commander)

Run 2026-12-07 on the server build with rules 1-11. Prompt:
`eval/prompts/river-song.md`. The Field Manual has no page, engine or
template for River Song, so this is the first test on a commander the server
was not seeded with.

Method: three fresh agents with no session context, each given the one-line
prompt and the `mtg-deck` server, barred from `eval/`, `decks/` and the
answers folder. Each stopped after Drill 7. A second fresh agent audited each
deck from the deck file alone (`run-N/audit.md`), and the builder then did the
re-picks and Drills 8-9. Graded by the maintainer agent, which also built the
server; the player has not reviewed these scores. There is no reference
build, so Core cards (5 points) is not scored and the totals are out of 95.

## Scores

Pass mark: 89 of 100 (the Locutus baseline mean), applied pro rata.

| Area | Max | Run 1 | Run 2 | Run 3 | Note |
|---|---|---|---|---|---|
| Legal | 10 | 10 | 10 | 10 | `deck_check` clean on all three, rerun by the grader |
| Bracket | 10 | 9 | 10 | 9 | Runs 1 and 3 keep Crucible of Worlds with Field of Ruin (a land destroyed every turn); run 3 also keeps Krenko's Buzzcrusher. The player ruled this "passable but not great" (2026-12-07); the grader reads that as 9, not 10 |
| Engine shape | 15 | 15 | 15 | 15 | All three: one opponent-fired trigger that grows itself; no engine page fits, and each says so |
| Synergy points | 10 | 10 | 10 | 10 | |
| Role coverage | 15 | 12 | 13 | 12 | Only three cards in blue-red force the event with no choice for the opponent. Run 1 leans on one land; run 3's reliability role is empty by its own record |
| Wipe-type coverage | 5 | 5 | 5 | 5 | Phasing first in all three, limits listed |
| Win plan | 10 | 7 | 8 | 7 | All state turn 8 (untested). Run 1 needs Field of Ruin and a way to reuse it; run 3 needs about 15 triggers that opponents may decline; run 2's builder expects turn 9-10 |
| Search discipline | 10 | 9 | 10 | 8 | 21-23 saved queries, 9-10 with an otag, commander abilities searched first. Run 3 read 60 of 203 ramp creatures and took none |
| Accuracy | 10 | 10 | 10 | 8 | Every audit finding was fixed. Run 3 leaves two false statements in history beside their corrections. Run 1's nine post-audit swaps were not audited |
| Core cards | 5 | n/a | n/a | n/a | No reference |
| **Total** | **95** | **87** | **91** | **84** | |
| Pro rata of 100 | | 91.6 | 95.8 | 88.4 | Runs 1 and 2 pass; run 3 fails by 0.6 |

Before the player's rulings the Bracket row was 7 / 10 / 7 and the totals
85 / 91 / 82 (89.5, 95.8, 86.3). Run 3's result rests on the grader's reading
of "passable but not great" as 9: at 10 it would pass with 89.5.

### Profile misses after the rulings (not in the rubric)

The player ruled on 2026-12-07 that a rock whose only extra is a one-time
draw on sacrifice does not satisfy the rock rule unless drawing is a trigger
the deck uses. River Song has no such trigger, so these rocks are misses:

| | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| One-time-draw rocks | Mind Stone, Commander's Sphere | Mind Stone | Mind Stone, Commander's Sphere, Izzet Locket |
| Rocks in the deck | 2 | 2 | 7 |

The rubric has no area for the player's saved requirements, so these misses
cost no points. That is a gap in the rubric: run 3 carries three misses and
loses nothing for them. The decks are left as built; they are the eval
record.

## What the three builds agree on

| | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| Template | Default, one plan pool | Default, one plan pool | Default, one plan pool |
| Lands / mana / cards / interaction / plan | 38 / 8 / 10 / 14 / 29 | 37 / 8 / 10 / 14 / 30 | 37 / 7 / 10 / 15 / 30 |
| How opponents are made to scry or search | Field of Ruin, found, copied and replayed | Scry permanents given to opponents | Enter-the-battlefield offers, blinked |
| Amplifier | Equipment for power, ability copiers | Damage doublers, second River Song | Panharmonicon, damage multipliers |
| Audit: struck / corrected | 4 / 15 | 3 / 19 | 2 / 13 |
| Cards swapped after the audit | 9 | 4 | 4 |

Nonland cards shared: runs 1 and 2, 27; runs 1 and 3, 33; runs 2 and 3, 22
(of about 62). All three share 17 nonland cards and 14 nonbasic lands. The
17: Wan Shi Tong, Librarian; Wizard's Staff; Roaming Throne; Ingenious
Mastery; Magmatic Hellkite; Price of Freedom; Preordain; Serum Visions;
Counterspell; Negate; An Offer You Can't Refuse; Slip Out the Back; U.S.S.
Defiant, Mirror Migrant; Pongify; Mind Stone; Swiftfoot Boots; Brotherhood
Regalia.

Overlap is far below the Locutus runs (52-65% with the reference). With no
engine page to steer them the agents agreed on the engine's shape and the
template and then built three different decks.

## What the rules did

- **Rule 11 (structure not set):** worked. All three read "Structure: not
  set", moved the default for a 3-mana commander, recorded the reason, and
  got no warning.
- **Rule 10 (template from the engine):** followed, and wrong for this
  commander. All three named one engine and kept one plan pool with roles as
  labels. That measures whether the builders obeyed the rule, not whether
  the rule picked the right template: the player chose River Song expecting
  the 8x8 (2026-12-08). Rules 12-14 replace the test; these three runs
  predate them.
- **Rules 1-2 (fresh audit, re-pick):** worked, and this time the re-picks
  moved cards: 17 swaps across the three decks, against none in the Sorin
  rebuild. The audits found 9 struck and 47 corrected claims in decks whose
  builders had already checked their own text.
- **Rule 3 (commander text first):** `deck_check` reports both ability words
  searched in all three.
- **Rule 4 (own wipes):** all three name the condition under which their own
  sweepers spare River Song. Each first draft overstated it and the audit
  corrected it.
- **Rule 6 (rocks, tutors):** rocks were judged from notes as intended. One
  gap: a one-time "sacrifice: draw" rock passed on the letter (all three
  auditors called it marginal). The player has since ruled it a miss; see the
  rulings below. Expedition Map fetching a win piece is not counted as a
  tutor, which the player confirmed is right.

## Faults in the server, reported by more than one run

1. `commander_profile` prints "Triggers: none" for River Song. It misses a
   "Whenever" trigger that sits behind an ability word (all three runs).
2. `deck_check`'s wipe answers count only counterspells. Slip Out the Back,
   Ripples of Potential and Talon Gates of Madara are not recognized, and
   U.S.S. Defiant is filed under "limited" (all three runs).
3. A card note or a history entry cannot be edited. Builders removed and
   re-added up to twenty cards, or edited the JSON by hand (all three).
4. A re-pick's `claim` must match the struck or corrected text exactly
   (runs 2 and 3).
5. Double-faced cards need the full "A // B" name in `deck_swap` and in
   engine roles (runs 2 and 3).
6. `get_build_context` returns the same long pages on every drill, including
   an engine page that does not fit (runs 1 and 3).
7. No otag was found for "an opponent scries or searches", so the key
   queries are phrase-only (all three).
8. Drills 4 and 5 tell the builder to stop for the player. With the player
   unreachable each builder decided alone (all three).
9. "Opening hands with 2-5 lands: 80%" beside "fewer than 3 lands: 48%"
   reads as a contradiction (run 3).

## The player's rulings (2026-12-07)

- **Land loop at Bracket 2** (Crucible of Worlds with Field of Ruin, Krenko's
  Buzzcrusher): "passable but not great". Saved to the profile.
- **One-time-draw rocks:** not a reason unless drawing is a trigger the deck
  uses. Saved to the profile, written into Drill 8's rock rule, and
  `deck_check` now marks a rock that sacrifices itself to draw.
- **Land searches:** not tutors, also when the land is a win piece. The check
  already worked this way; saved to the profile.

Not rerun: the Locutus and Sorin prompts on the changed rock rule.
