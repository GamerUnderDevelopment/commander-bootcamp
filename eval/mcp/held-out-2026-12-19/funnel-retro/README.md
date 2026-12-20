# Funnel scoring retro test (2026-12-19)

Script: `eval/tools/funnel.py` (not part of the rules or server). Input: each
build's saved synergy points, package queries and sizes. Scores 1 + synergy
points + EDHREC synergy bonus (capped at 1); cost bar (2 or less any, 3 needs a
point, 4+ needs two or EDHREC synergy >= 0.3); commander loop check excluded at
Bracket 2; no-rocks profile; ties by EDHREC inclusion then mana value. No job
test. Lands untouched.

| | script on 022a | script on 022b | real builds |
|---|---|---|---|
| shared with judge's winner (011a) | 15 | 10 | 34-38 |
| shared with 27-card core | 13 | 8 | 27 |
| on Dina's EDHREC page, of 62 | 28 | 16 | 33-45 |
| two runs agreeing | 36 | | 42 (builders) |

Result: worse than the builders on every measure. Without a job test, synergy
count chose multi-theme cards over cards that do the job (Interaction filled
with incidental-removal creatures and Aetherflux Reservoir; Card Advantage
with Glass-Cast Heart and Mask of Griselbrand). Different saved inputs made two
deterministic runs agree less than two builders. Held up: the loop check
(exactly Exquisite Blood and Bloodthirsty Conqueror) and the cost bar.

Outputs: `funnel-022a.json`, `funnel-022b.json`.
