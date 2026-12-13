# Runs after rules 12-14 (River Song, Sorin, Locutus, Tetzin)

Run 2026-12-08 on the server build with rules 1-14. One build per
commander. Prompts: `eval/prompts/river-song.md`, `locutus.md`, `tetzin.md`,
and for Sorin "Build me a deck for the Commander Sorin of House Markov,
Bracket 2 all other decisions are up to you".

Method: one fresh agent per commander with no session context, given the
prompt and the `mtg-deck` server, barred from `eval/`, `decks/`,
`field-manual/`, `RULES.md` and the answers folder. Each stopped after
Drill 7. A second fresh agent audited each deck from the deck file alone
(`<commander>/audit.md`); the builder then did the re-picks and Drills 8-9.
Graded by the maintainer agent, which also wrote the rules and the server;
the player has not reviewed these scores. A usage limit stopped four agents
mid-run; each was resumed from where it stopped.

## Scores (new rubric)

"Does the thing" is new; Synergy points and Search discipline are worth 5
each. These are the first scores on this rubric, so no pass mark applies
yet. River Song and Tetzin have no reference list, so Core cards is not
scored for them.

| Area | Max | River Song | Sorin | Locutus | Tetzin | Note |
|---|---|---|---|---|---|---|
| Legal | 10 | 10 | 10 | 10 | 10 | `deck_check` clean on all four, rerun by the grader: no errors, no warnings |
| Bracket | 10 | 10 | 10 | 10 | 10 | River Song has two single-use land-destruction effects and no loop |
| Engine shape | 15 | 15 | 15 | 15 | 15 | |
| Synergy points | 5 | 5 | 5 | 5 | 5 | |
| Role coverage | 15 | 13 | 14 | 14 | 13 | River Song: four of nine give-away cards are exchanges. Sorin: thin ramp, recorded as a risk. Locutus: the Multipliers role holds five anthems. Tetzin: the reason for its package sizes was struck |
| Wipe-type coverage | 5 | 5 | 5 | 5 | 5 | All four answer destroy and exile; phasing in each |
| Win plan | 10 | 7 | 9 | 9 | 7 | River Song and Tetzin state turn 9 (untested), outside the player's 7-8. Both builders chose the honest number over rounding down |
| Search discipline | 5 | 5 | 5 | 5 | 5 | 18-23 saved queries, 7-9 with an otag. River Song found three otags the maintainer had said did not exist |
| Accuracy | 10 | 10 | 10 | 10 | 10 | Every audit finding fixed and recorded with a re-pick entry |
| Does the thing | 10 | 7 | 9 | 8 | 10 | See below |
| Core cards | 5 | n/a | 5 | 5 | n/a | Locutus 11 of 14. Sorin 26 of the reference's 34 engine cards; 7 of the 8 missing have no cut reason on record |
| **Total** | | **87 / 95** | **97 / 100** | **96 / 100** | **90 / 95** | |
| Pro rata of 100 | | 91.6 | 97 | 96 | 94.7 | |

## The done-when checks

| Check | Result |
|---|---|
| Rule 12: River Song lists both value sources, sizes the pool, picks the 8x8 | Met. Two value sources; 5 cards fire Spoilers alone against 13; 8x8 with eight packages |
| Rule 12: Sorin still picks the default | Met, with friction. The builder listed extort as a second value source, then argued it needs no card group of its own. `deck_check` printed "consider the 8x8" as information with that reason |
| Rule 13: River Song saves a mandatory query, counts the forcers, auditor quotes the verbs | Met. No "may" enabler in the deck. The build found a fifth forcer (Eyes Everywhere) |
| Rule 13: the route is two packages | Met: "Gift permanents" 9 and "Donors" 9. The label says "scry or surveil at their upkeep"; no search permanents were found |
| Rule 14: River Song names Spoilers, counts enablers, flags shuffles | Met. No fetch lands; Field of Ruin kept with a note |
| Rule 14: goldfish log records the turns Spoilers fired | Not tested. No games were played |

## What each build did

| | River Song | Sorin | Locutus | Tetzin |
|---|---|---|---|---|
| Template | 8x8 | Default | Default | 8x8 |
| Lands | 37 | 37 | 38 | 37 |
| Value sources | 2 | 2 listed, 1 argued | 1 | 3 |
| Signature enablers (floor 8) | 12 with a target on the opponent's board, 5-7 without | 10 | 14 by the builder's rule, 0-2 read strictly | 26 alone, 35 with routes |
| Audit: struck / corrected | 3 / 12 | 4 / 9 | 5 / 17 | 4 / 12 |
| Cards swapped after the audit | 1 | 1 | 3 | 3 |
| Target turn | 9 (untested) | 8 (untested) | 8 (untested) | 9 (untested) |

The River Song build shares 31 nonland cards with the earlier run 2 (the one
the player preferred in goldfish), 20 with run 1 and 19 with run 3.

## Where the new rules fell short

1. **"No choice for an opponent" does not fit combat triggers** (Locutus).
   Blocking is always the opponent's choice, so read strictly Locutus has
   0-2 enablers. The builder wrote its own rule (an artifact creature with
   power and flying or a block restriction) and got 14. Rule 14 needs a
   stated test for combat-damage signatures.
2. **An exchange is not a give-away** (River Song). Four of the eight
   give-away cards first drafted were exchanges, which need a target the
   opponent controls. The route counted 8; with nothing required on the
   opponent's board the deck has 5-7 enablers, under the floor. The count
   should take outright give-aways only.
3. **"Value source" is ambiguous both ways.** Sorin's builder had to argue
   extort out of being a second source. Tetzin's builder took the 8x8 on
   three value sources although its main pool fills many times over. The
   rule says "two or more value sources, or a pool that can't fill"; it
   should ask whether each source needs a separate group of cards.
4. **"Sized to the cards that exist" was used as cover** (Tetzin). The
   auditor struck it: the deck's own queries return 60 anthems and 30
   phasing cards, yet those packages hold 5-7. Package sizes need a reason
   each, the same as a moved default number.
5. **The honest win turn misses the profile** (River Song, Tetzin). Both
   builders recorded turn 9 and let the check show a miss. Nothing tells a
   builder what to do then: change the deck, or report the miss.
6. **The floor of 8 is easy for some commanders and impossible for
   others.** Tetzin 26, Sorin 10, River Song 5-12. One number does not fit.

## Faults in the server, reported by more than one run

1. `commander_profile` prints "Triggers: none" (all four commanders).
2. `deck_check` says "no phasing in the deck" for River Song, which has
   three phasing cards, and misses several wipe answers (three runs).
3. A card note or history entry cannot be edited; builders edited the JSON
   or removed and re-added cards (all four).
4. `deck_export` writes no file and leaves no record, so the checklist still
   asks to confirm it (three runs).
5. `claimsAudit.repicked` claim text must match exactly, and the error does
   not say so (three runs). It has no value for a struck structure reason.
6. `card_lookup` prints nothing for a card that is not a Game Changer, so a
   blank is ambiguous (three runs).
7. `get_build_context` repeats full pages and attaches pages that do not
   fit (all four).
8. The rock check counts double-faced artifacts with land back faces as
   rocks (Tetzin: 9-11 reported, 2 real).
9. The tutor check missed Urza's Saga (Tetzin) and flagged a split card and
   an unused planeswalker ultimate (River Song, Locutus).
10. `signature.enablers` rejects the short name of a double-faced card, and
    `deck_swap` removal needs the full name (two runs).
11. `deck_swap` leaves stale names in the engine, signature and considered
    lists (River Song).
12. `deck_plan` wants `signature.enablers` at Drill 2, before Drill 6 counts
    them; the count label can double-count a card listed alone and in a
    route (two runs).
13. The two opening-hand percentages overlap (all four).

## Not done

- No goldfish games, so no run tests the signature-turns log.
- The earlier runs were not rescored on the new rubric.
- The Sorin auditor was denied the `drills/mana-base` page and could not
  confirm the mana profile.
