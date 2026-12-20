# Held-out test: Dina, Soul Steeper (2026-12-19)

First held-out comparison of rules versions (eval/README.md, "Comparing rules
versions"). Dina appears nowhere in either version's rules. Request to every
builder, word for word: "Dina, Soul Steeper, Golgari life gain/drain". Two
builds per version, each with a fresh-agent claims audit, then one blind judge
over the four plain lists (key in `head-to-head/dina-4way.key.json`, verdict in
`head-to-head/dina-4way-verdict.md`).

- 0.1.1: the Dec 14 rules (`eval/rules-snapshots/v0.1.1`), builders told not
  to use `package_tiers`.
- 0.2.2: current rules (`eval/rules-snapshots/v0.2.2`), server 0.2.2.

| Build | Version | Judge letter | Template | Audit (struck / corrected) | Profile misses | Consistency | Gain into drain | Resilience | Ceiling | Interaction | Total | Rank |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| dina-011a | 0.1.1 | Z | 8x8 | 0 / 10 | none | 9 | 9 | 6 | 9 | 8 | 41 | 1 |
| dina-022a | 0.2.2 | W | 8x8 | 1 / 9 | none | 7 | 8 | 8 | 8 | 8 | 39 | 2 |
| dina-011b | 0.1.1 | X | default | 2 / 12 | none | 8 | 7 | 8 | 6 | 9 | 38 | 3 |
| dina-022b | 0.2.2 | Y | 8x8 | 0 / 14 | board loops (two) | 6 | 8 | 6 | 7 | 6 | 33 | 4 |

Version means: 0.1.1 39.5, 0.2.2 36.0. Without the loop deck: 0.1.1 39.5,
0.2.2 39 (one build).

Overlap (nonland, of 62): within 0.1.1 42, within 0.2.2 42, across versions
34-38; 27 in all four.

Search vs selection (saved queries rerun 2026-12-19): nonland pools of 4,188
(011a), 3,431 (011b), 4,209 (022a) and 6,152 (022b) cards. Of the cards one
build ran and another didn't, 85-96% were in the other build's pool; only 1-5
per pair came from outside it. The builds differ by what they picked from
pools that size, not by what their searches could find, within and across
versions alike. Both versions used otags (0.1.0 already called for an
exemplar otag with an `o:` fallback).

**Loops in dina-022b** (card text verified 2026-12-19):
1. Dina + Pitiless Plunderer + Peregrin Took + Cauldron Familiar (audit).
2. Dina + Pitiless Plunderer + Gourmand's Talent + Cauldron Familiar, made
   infinite by Prize Pig (judge). Gourmand's Talent makes the Treasure a Food on
   your turn; Prize Pig untaps after 3 life gained to pay Dina's {1}.

The builder's notes said "no board loops"; the profile forbids them.

**Reading.** On a commander neither version has seen, 0.2.2 did not beat 0.1.1:
the best list came from 0.1.1, and the worst from 0.2.2, mostly for the loops.
The middle two are within judge noise (earlier Nashi judges swung up to 7
points on the same list). One judge, four builds: not enough to call a winner,
but enough to say the 0.2.x changes have not shown a gain outside Nashi, where
the rules carry Nashi examples.

Judge's pick to pilot: Z (dina-011a). Swaps it suggested: U.S.S. Defiant to
Vito, Thorn of the Dusk Rose; Vampire Nighthawk to Grave Venerations;
Essenceknit Scholar to Bitterblossom. Strong cards no deck runs: Poison-Tip
Archer, Mirkwood Bats, Syr Konrad the Grim, Kokusho the Evening Star, Pawn of
Ulamog, Sifter of Skulls; Death Frenzy (found by the otag-harvest trial, see
eval/next-version-proposals.md).
