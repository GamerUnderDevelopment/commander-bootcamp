# Aikido round (2026-12-13)

Prompts: `eval/prompts/river-song-aikido.md`, `eval/prompts/alexander-aikido.md`.
Method: fresh builder (Drills 1-7), fresh auditor (deck file only), builder
re-picks, fresh blind grader (rubric, deck file, audit only). Rules and server
as of the round-2 Tetzin run. No goldfish games.

## Scores (blind graders)

Core cards is left out for both: there is no reference list for either
commander. The Alexander grader gave it 5/5 anyway; it is removed here so the
two totals compare.

| Area | River Song | Alexander |
|---|---|---|
| Legal | 10 | 10 |
| Bracket | 10 | 10 |
| Engine shape | 14 | 15 |
| Synergy points | 5 | 5 |
| Role coverage | 12 | 12 |
| Wipe-type coverage | 5 | 5 |
| Win plan | 10 | 9 |
| Search discipline | 5 | 5 |
| Does the thing | 7 | 8 |
| Accuracy | 6 | 6 |
| **Total / 95** | **84** | **85** |
| Pro rata / 100 | 88.4 | 89.5 |

## Request fit (outside the rubric)

| Attribute | River Song | Alexander |
|---|---|---|
| Non-threatening presence | Weak | Weak |
| Disincentive to attack | Adequate | Strong |
| Retaliation | Adequate | Adequate |
| Reason to keep me around | Strong | Adequate |
| Field orders answer the asked questions in plain turns | Yes | Yes (one illegal Marvin tap) |
| Stated win turn honest | Yes, turn 11 | Yes, turn 14 |
| Signature chance by turn 5 | 37% | 31% |

Both graders rated non-threatening presence weak for the same reason: a
commander whose engine damages opponents every round can't look harmless once
the table reads it.

## Audit numbers

| | Struck | Corrected | Swaps |
|---|---|---|---|
| River Song | 6 | 16 | 1 (Eyes Everywhere: opponents could exchange for River) |
| Alexander | 3 | 12 | 3 (Hidden Retreat, Reveille Squad, Boros Reckoner: infinite damage loop, confirmed by rulings) |

## False claims left after the re-picks

- River: field orders miss Search for Azcanta as a 2-mana turn-2 gift. **The
  audit introduced this**: it struck a correct claim and the builder copied the
  error. Mana package note misses two 5-drops.
- Alexander: Marvin can't tap in opponents' end steps the round he arrives
  (summoning sick). Sphere of Safety counts 11 enchantments; the deck has 10.

## Findings for the rules and server

1. Builders apply audit corrections without checking them. Add: verify each
   correction with the tools before applying it (Drill 8).
2. search-drill.md calls Magmatic Hellkite and Field of Ruin mandatory forcers;
   both need an opponent's nonbasic land. Conditional.
3. The 80% signature target is measured by the commander's turn; a two-card
   route can't meet it. Both builders measured by turn 5.
4. Activated-ability commanders (Alexander) don't fit the signature model.
5. deck_check: phasing reader misses Slip Out the Back and March of Swirling
   Mist; Palantír of Orthanc flagged optional though its scry is mandatory;
   Elesh Norn's back face counted as an own wipe; tutor item rejects notes
   without its keywords; package odds computed on an unfinished deck; no
   check for a card counted in two packages.
6. card_lookup doesn't print Game Changer status. deck_export writes no file.
   deck_swap can't edit a note. commander_profile prints "Triggers: none" for
   River. deck_plan list fields replace the whole list.
7. Tag registry candidates: otag:damage-increaser, otag:pillowfort,
   otag:bounce (probed by the builder). otag:goad does not exist.
8. Drills 4 and 5 "stop for sign-off" conflict with "all other decisions are
   yours"; both builders decided and recorded alternatives.

## Fixes after grading (2026-12-13)

The four false claims the graders found are fixed in both deck files, each
verified with card_lookup: Search for Azcanta added as a turn-2 gift line;
Rules of Acquisition and Prophetic Bolt added to the 5+ list; Marvin's note
and field order now say he is summoning sick in opponents' end steps the round
he is cast; Sphere of Safety counts 10 enchantment cards. Hall of Heliod's
Generosity's note now says seventh re-stacker. Scores above are from before
these fixes. Both decks copied to decks/river-song-aikido/ and
decks/alexander-ships-fool/.
