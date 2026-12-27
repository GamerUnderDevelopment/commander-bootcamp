# Anje Falkenrath: Madness Drain (anje-move-1)

Audited 2026-12-27 for the jobtest-move judge sample. Built 2026-12-27 under profile `test-jobtest-move`
(jobTest on, jobTestMove on), mtg-deck 0.4.3. The claims audit is left to a
fresh agent; deck_check's missing-audit error is expected until then.

Request: "Build a Bracket 2 madness deck around Anje Falkenrath that discards
for value and wins by draining or burning the table. No infinite combos."

## Proposals made in place of player sign-off

The player was unavailable; each call below is a proposal, not a sign-off.

- **Bracket:** 2 (from the request). No Game Changers (Jeska's Will rejected).
- **Win plan:** discard-payoff burn. Anje chain-loots madness cards; two or
  more payoffs (Glint-Horn Buccaneer, Magmakin Artillerist, Feast of Sanity,
  Cool but Rude, Faith of the Devoted, Brallin, Monument to Endurance) turn
  each discard into table damage. Backup: Exsanguinate and Avacyn's Judgment
  for madness X. After a creature wipe: the enchantment and artifact payoffs
  keep working. Target turn 8 (untested).
- **Template:** 8x8, two value sources (madness untap; loot into discard
  payoffs) that share almost no cards. Lands 38 / Madness 17 / Discard
  payoffs 11 / Discard outlets 7 / Card advantage 6 / Mana 6 / Interaction 9 /
  Protection and recursion 5.
- **Mana profile:** consistency (from profile): duals, fetches, two
  channel lands and two cycling lands that are also discard outlets; one land
  that always enters tapped (Canyon Slough, which cycles).
- **House rule from the request:** no infinite combos. Library of Leng left
  out. (Audit: it would not loop with Anje; Leng ignores discards paid as a cost.)
- **Cool but Rude kept** although level 3 is a generic tutor (profile miss).
  It is played for level 2 (2 damage to each opponent per discard).

## Job test and "Move before you cut"

- Big Score: Card advantage -> Discard outlets (card-neutral draw, net -2 mana after the
  Treasures; job: instant-speed discard outlet).
- Unexpected Windfall: Card advantage -> Discard outlets (same reason).
- Fable of the Mirror-Breaker: Card advantage -> Discard outlets (chapter II
  discard), then cut as the weakest outlet.
- Surly Badgersaur: Mana -> Interaction (Treasure only on land discards; job:
  fights on each noncreature discard).
- Black Market Connections: Card advantage -> Mana (Treasure each turn).
- Cut by the job test: Green Goblin, Nemesis (fails Mana, no plan job).
- Cut by ranking: Fable of the Mirror-Breaker, Thrill of Possibility,
  Tinybones, Pocket Nuisance (for Artist's Talent).

## deck_check at the end

- ERROR: no claims audit (expected, test only).
- WARNING: wipe answers read from card text: none for destroy, exile, -X/-X,
  sacrifice. U.S.S. Defiant (phases Anje out) is listed as a limited answer;
  Feign Death and Undying Malice (death returns) are not counted. Field
  Orders give the wipe-type matrix.
- Signature: madness card in hand by turn 3, 86% (17 enablers), met.
- Profile: Sol Ring exempt; win turn met; Cool but Rude a generic-tutor miss.

## Open questions

- Whether death-return spells (Feign Death, Undying Malice) should count as
  wipe answers; deck_check does not count them.
- Whether a card that passes its package's job (Black Market Connections)
  may be moved between advantage packages; moved here for slot balance.
