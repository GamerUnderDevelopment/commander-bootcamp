# Runs after the package-query rules (2026-12-18)

Rules tested: one compound query per 8x8 package, built from a flagbearer's
otags (`card_tags`); the three advantage packages count advantage beyond
one-for-one; Interaction covers every permanent type. Server build with
`card_tags`; the "or outside parentheses" warning was added after the
server started, so these builds didn't see it.

Builds: Tetzin and River Song, one fresh builder each, each with its own
fresh auditor (`<commander>/audit.md`). Alexander aikido, Locutus and River
Song aikido were started and stopped by a usage limit; they are paused, not
scored. Grist's prompt is in the answers folder and was not run.

## Blind head-to-head on card selection

A fresh judge got the rules-12-14 build and this run's build for the same
commander, labeled A and B at random, history and audit records stripped,
and judged selection only. Reports in `head-to-head/`.

| Commander | Verdict (unblinded) | New build wins | Old build wins |
|---|---|---|---|
| Tetzin (default template both runs) | **New slightly better** | Interaction (6 enchantment answers vs 2), ramp, draw, feeder reliability | Protection, anthem count, blink re-triggers (its best blink piece, Displacer Kitten, is now a Game Changer) |
| River Song (8x8 both runs) | **Old slightly better** | Draw (Curiosity, Ophidian Eye, Tandem Lookout), ramp (Sol Ring, Vivi), interaction | Give-aways 9 vs 5, opponent scry/search makers 8 vs 6, bottom-stacking, compounding triggers |

## Reading

- The new rules improved the general packages in both decks.
- River Song's loss is in the engine packages. Three of the four give-aways
  the judge credited to the old build are exchanges (Puca's Mischief,
  Shifting Grift, Role Reversal), which Drill 3 counts as conditional; the
  new builder excluded them as the rule says. The judge and the rule
  disagree, and rules-12-14 grading docked the old build for the same
  exchanges. The new build also sized Give-Aways at 5, the smallest package.
- Neither River Song build answers enchantments for good beyond Chaos Warp
  (and Wild Magic Surge in the new one).
- No rubric scores were given this run; the rubric has no selection line.

## Player's judgment (2026-12-18)

The player read the River Song result the other way: consistency went up.
Their rule: when two packages rely on each other, favor the one that is
stronger without the other. Scry and surveil makers work alone; gifts with
nothing to give are dead cards. Now in RULES.md Drill 3.
Fewer gifts, with exchanges left out, makes the route somewhat harder to
assemble but less likely to leave the pilot holding a gift and nothing to
gift (or the reverse). The judge counted each half of the two-card route
on its own and rewarded raw counts. Per the eval rules, the grader's
instructions were fixed, not the build: see "Judging selection" in
`eval/README.md`. On that reading the River Song head-to-head is closer
to even, and both runs favor the new rules.

## Nashi discard: blind head-to-head (2026-12-18)

The player's current deck (`decks/nashi-discard-engine`, two goldfish games
ending turn 10) against a fresh build under today's rules, judged on three
axes. Report: `head-to-head/nashi-verdict.md`.

| Axis | Winner | Why |
|---|---|---|
| Consistency and flow | New build | All 15 evasion pieces stop blocks outright; evasion that stays when Nashi dies; 6 protection pieces |
| Doing the thing | Current deck, narrowly | 63% of the deck is takeable vs 43%; a 2-power hit nets 1.3 cards vs 0.87; better outlets |
| Ceiling | Current deck, clearly | Bloodletter of Aclazotz with Wound Reflection; Gray Merchant recursion; Scarab God |

**Overall: current deck slightly better; the judge would rather pilot it.**
This is the second commander where today's rules raised consistency and
lost doing the thing (River Song was the first). Nashi supplies her own
card advantage, so the player's commander-consistency idea predicts the
current deck's lean is right. The goldfish of the new build is pending as
the second check before that rule is written.

### Nashi goldfish of the rules-12-18 build (2026-12-18)

Player's goldfish: drain kill turn 10, the same as both logged games of the
current deck. Nashi connected on turns 4, 5 and 7-10 and took 11 cards. The
player liked the denser discard engine: an opening hand of The Raven Man,
Call the Bloodline and Dying to Serve, plus Feast of Sanity off the first
hit, was "in business immediately". On reflection the player kept Lulu (a stun
costs the attacker a turn) and faulted the black punishers instead (1 life
per attacker deters nothing). The build also lost Teval's Judgment, which
the current deck runs. Nashi whiffed more, so fewer natural discards; the
player judged that fine, since discard payoffs mostly trigger once a turn. Read against the blind verdict: the
new build's flow matched the current deck on kill turn and was not worse at
doing the thing in this game, so the verdict's "current deck narrowly" on
that axis is not confirmed by one goldfish. The ceiling gap (Bloodletter
with Wound Reflection) is not something one goldfish tests.

## Nashi round 3: scored synergy tiers (2026-12-18)

Build: `nashi-discard-r3/`, same blind request, rules with scored tiers,
deterrents-not-punishers and the leaves-graveyard point. Blind judge
against the player's current deck (A = current, B = round 3):
`head-to-head/nashi-r3-verdict.md`.

| Axis | Round 2 vs current | Round 3 vs current |
|---|---|---|
| Consistency and flow | Round 2 | Current, narrowly (8 mana sources vs 3; 4-drop clog) |
| Doing the thing | Current, narrowly | **Round 3, narrowly** (free outlets, no-mana payoffs) |
| Ceiling | Current, clearly | Current (Bloodletter + Wound Reflection, Tinybones) |
| Pillowfort (deterrents only) | n/a | Round 3: 6 vs 2 |
| Overall | Current slightly | Current slightly |

Takeable share (legendary or enchantment, lands included): current 65%,
round 2 41%, round 3 49%. Teval's Judgment, Ghost of Ramirez DePietro and
Oskar now found. Tiers fixed the doing-the-thing loss; the new gap is
mana: Mana Advantage was sized at 3, and the profile's no-rocks rule left
it short. Both decks still miss Containment Construct, Kitsa (cut to a
lower-tier reason) and Curator of Mysteries. Judge's swaps for the current
deck: Page, Bitterthorn, In Bolas's Clutches out; Silent Arbiter, Key to
the City, Psychic Frog in.

### Nashi round 3: player game (2026-12-19)

4-player game against AI opponents with the round 3 list. Every Nashi hit
whiffed, and Crawlspace was dead: an attack cap only matters against a
go-wide opponent. Not yet turned into a rule; held until the variance test
(`../rules-12-19/`) shows whether the current rules beat the committed ones.
