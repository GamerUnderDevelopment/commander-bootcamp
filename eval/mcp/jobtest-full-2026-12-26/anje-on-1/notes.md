# Anje Falkenrath madness burn: build notes (profile test-jobtest-on)

Request: Bracket 2 madness deck around Anje Falkenrath that discards for value and
wins by draining or burning the table. No infinite combos.

The player was not available. Each sign-off below is a **proposal made in place of sign-off**.

## Proposals made in place of sign-off

- **Commander**: Anje Falkenrath ({1}{B}{R}, BR). Only one card has that name.
- **Bracket**: 2, as requested. No Game Changers were flagged. No two-card infinite combo was found
  (pairs checked by hand: Anje + Containment Construct and Anje + Shadow of the Grave are not loops,
  because madness exiles the card and the hand runs out).
- **Win plan**: discard-trigger drain. Per-discard payoffs (Glint-Horn Buccaneer, Magmakin Artillerist,
  Faith of the Devoted, Feast of Sanity, Tinybones, Brallin, Spider-Man, Monument to Endurance) plus
  Anje's madness untaps. Backup: Exsanguinate, Firestorm, Psychosis Crawler, Ro Laren and Fiery Confluence.
  The path that still works after a wipe is the enchantment and artifact payoffs. Target turn 8 (untested).
  Rejected alternatives: reanimator, and Vampire madness aggro.
- **Template**: 8x8. The two value sources (madness cards and whenever-you-discard payoffs) share 0% of
  their search results. Lands 38 (the profile minimum) / Madness 12 / Discard payoffs 11 / Discard outlets 8 /
  Card advantage 7 / Mana advantage 9 / Removal 9 / Wipes and protection 5.
- **Mana profile**: consistency (from the profile). Canyon Slough is the only land that always enters tapped,
  and it has a job: its cycling feeds Faith of the Devoted and Archfiend of Ifnir.

## Job test decisions (jobTest on)

- **Cut before adding, Mana advantage**: Big Score, Unexpected Windfall and Seize the Spoils (each costs more
  mana than the Treasures it makes) and Collector's Vault ({2},T for one Treasure). None of them nets mana.
- **Cut before adding, Card advantage**: Fable of the Mirror-Breaker (its card part is a rummage, so it is
  card-neutral), Laughing Mad (card-neutral until its 4-mana flashback) and Currency Converter (a neutral loot).
- **Kept for the job test**: every Card advantage card nets cards off discards. Bone Miser draws a card per
  noncreature discard. Inti, Moonstone and Containment Construct each make the discarded or exiled card playable.
  Conspiracy Theorist lets you cast a discarded nonland card. Shadow of the Grave returns every card discarded
  that turn. Tunnel-Grinder draws one more than it discards. Every Mana advantage card nets mana repeatedly:
  Skirge Familiar, Bog Witch, Rubble Rouser, Ultimate Green Goblin, Black Market Connections, Monument to
  Endurance (Treasure mode), Birgi (refunds R per spell) and Murmuring Volume. Sol Ring is exempt under the profile.

## Profile checklist (self-read; the claims audit is still to be run by a fresh agent)

- Mana rocks: Sol Ring is exempt. Murmuring Volume is noted as a discard outlet, so it feeds the plan. Met.
- Target win turn 7-8: turn 8 (untested). Met on paper.
- Tutors: Cool but Rude's level 3 is a generic tutor. deck_check flagged it MISSED, so it was cut for
  Firestorm. No tutor is left. Met.
- Land destruction: none. Met.
- Multi-card loops that need a board: none found. Met.
- Export format: archidekt (export.txt). Met.

## Standing warnings

- deck_check reads no wipe answer of any type. Mithril Coat gives indestructible, which covers destroy and
  damage wipes, but the check does not read it. Exile, -X/-X and sacrifice wipes have no answer in these colors
  at this pick. The Field Orders give the plan: noncreature payoffs survive creature wipes, and recast Anje.
- The signature chance is reported as 35% by turn 3. deck_check counts only madness cards with mana value 2 or
  less, because it treats them as cards to cast. Anje's untap fires on the discard itself and needs no mana,
  so all 16 madness cards fire it once Anje is out. The strict count is 16 in 99 cards with 10 seen, roughly
  83%. This is a disagreement between the tool's model and the card text. Flagged for the auditor.
- The claims audit has not been recorded (an error in deck_check). Per the task, a fresh agent runs it.
