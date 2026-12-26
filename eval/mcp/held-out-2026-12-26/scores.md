# Held-out test: Krenko, Tin Street Kingpin (2026-12-26)

Second held-out comparison of rules versions (eval/README.md, "Comparing rules
versions"). Request to every builder, word for word: "Build a Bracket 2 deck
around Krenko, Tin Street Kingpin: a Goblin token deck that attacks every turn,
grows Krenko, and wins by going wide. Keep it fair: no infinite combos." Two
builds per version, each with a fresh-agent claims audit, then one blind judge
over the four plain lists (key in `head-to-head/krenko-4way.key.json`, verdict
in `head-to-head/krenko-4way-verdict.md`).

- 0.1.1: `eval/rules-snapshots/v0.1.1`, builders told not to use
  `package_tiers` or `edhrec_check`.
- 0.3.0: current rules, server 0.3.0, the player's profile features (default:
  edhrecSafetyNet on, mvSecondPass on, compoundQueries off).

| Build | Version | Judge letter | Template | Lands | Audit (struck / corrected) | Signature by turn 3 (claimed → audited) | Consistency | Doing the thing | Resilience | Ceiling | Interaction | Total | Rank |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| krenko-011a | 0.1.1 | R | default | 38 | 2 / 16 | 80% → 71% | 8 | 7 | 8 | 8 | 9 | 40 | 1 |
| krenko-030a | 0.3.0 | S | 8x8 | 38 | 2 / 25 | 80% → 42% | 7 | 9 | 5 | 8 | 7 | 36 | 2 (tie) |
| krenko-030b | 0.3.0 | Q | 8x8 | 38 | 2 / 18 | 82% → 67% | 8 | 8 | 7 | 8 | 5 | 36 | 2 (tie) |
| krenko-011b | 0.1.1 | P | 8x8 | 37 | 0 / 13 | 48% (haste only; audit: none usable off 3 lands) | 6 | 8 | 7 | 8 | 7 | 36 | 2 (tie) |

The judge broke the three-way tie as S, Q, P on profile fit and how often
Krenko attacks safely on turn 3-4.

Version means: 0.1.1 38.0, 0.3.0 36.0. As with Dina, the top list came from
0.1.1; unlike Dina, no 0.3.0 list placed last and the spread under the winner
is zero.

Overlap (nonland, of about 61): within 0.3.0 44, within 0.1.1 40, across
versions 33-40; 26 in all four. Dina: 42 within each version.

**Profile and rules.** No Game Changers, no infinites, no board loops in any
list. Only the 0.1.1 builder of P went under the 38-land minimum (the minimum
is a 0.3.0 rule; 0.3.0 builders both held it). The judge flagged Ruby
Medallion (P, Q) as a rock against the profile; it makes no mana, and the
player's reducer ruling (proposals section 3) allows a color reducer at about
two-thirds of spells: Ruby Medallion discounts 47 of P's 62 nonland cards
(76%). Not counted as a miss. Banners passed every reader (anthems).

**Findings worth acting on.**
1. Signature count: three of four builders counted extra-combat cards, or
   haste that needs a fourth mana, as turn-3 enablers; audits cut the chance
   from about 80% to 42-71%. Same bug as Nashi ("held, not usable"). The tool
   should count only enablers castable alongside the commander by that turn
   (proposals section 8).
2. Interaction coverage: all four answer enchantments only with Chaos Warp and
   Wild Magic Surge (judge). Supports proposals section 11.
3. EDHREC safety net: both 0.3.0 builders used it as designed (5 of 10 and 4
   of 9 flagged cards taken, each through the package query and against a
   named card). The judge's resilience score was lowest for S (030a, 14
   Equipment, 20 creatures), so the net did not by itself make lists better.
4. Tools: deck_export wrote no file (all four); the wipe-answer reader missed
   Mithril Coat, Talon Gates and Goblin Chirurgeon; deck_swap can't edit notes.

**Reading.** Two held-out tests now put a 0.1.1 list first (Dina 41, Krenko
40). 0.3.0 closed the gap from Dina's 0.2.2 (mean 36 vs 39.5, and a last-place
loop deck) to a tie below the winner, with the most consistent pair of builds.
One judge per test; earlier Nashi judges swung up to 7 points on one list, so
a 4-point lead for one build is within noise, while the version gap (2 points)
is smaller than that. Not enough to keep or revert 0.3.0; enough to say it
doesn't beat 0.1.1 yet. The judge's reasons for R point at card flow and
interaction count, not at searching.

Judge's pick to pilot: R (krenko-011a). Swaps: Goblin Negotiation to
Commander's Plate, Herald's Horn to Karlach, Fury of Avernus, Goblin Burrows to
Hall of the Bandit Lord. Strong cards no deck runs: Torbran, Thane of Red Fell;
Embercleave; Goblin Bushwhacker; Ogre Battledriver; Fervor; Raid Bombardment;
Pashalik Mons; Shadowspear; Hellkite Charger; Kuldotha Rebirth.
