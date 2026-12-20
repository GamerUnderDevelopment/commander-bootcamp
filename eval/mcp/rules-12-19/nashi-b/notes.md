# Nashi, Searcher in the Dark: Bracket 2, discard and pillowfort (build notes)

Request: "Bracket 2 Nashi, Searcher in the Dark; keep Nashi small, discard theme
using own spare cards, some pillowfort." Built under the personal profile
(Consistency mana, target win turn 7-8, no plain rocks, tutors avoided).
The player was unavailable, so every sign-off below is my proposal.

## Proposals in place of sign-off
- **Bracket 2**, as asked and as the profile default. No Game Changers (deck_check clean).
- **Template: 8x8.** Nashi has one commander value source, but the player's two
  themes need their own cards: the discard query overlaps Nashi's connect query
  by 3%, and pillowfort overlaps it by 16%. Structure: 36 lands / Connect 10 /
  Outlets 10 / Payoffs 10 / Pillowfort 7 / Card Advantage 7 / Mana Advantage 6 /
  Interaction 9 / Protection 4. Reasons are saved in `packageWhy` and `structureWhy`.
- **Win plan:** discard drain behind deterrents. Faith of the Devoted, Tinybones,
  Monument to Endurance and Feast of Sanity drain on discards, and Call of the
  Ring at level 4 adds 3 life loss to each opponent per Nashi hit. Backup: token
  bodies from the discard payoffs. Win after a wipe: the noncreature drain
  enchantments and artifacts, plus the Ring emblem.
- **Target turn 9 (untested).** That misses the saved 7-8. The smallest change
  I'd propose: swap Sivitri and Candlekeep Sage for Arcane Signet and Talisman
  of Dominance, each noted as ramping Faith plus an outlet on turn 3. The player
  decides, because both are rocks under the profile rule.
- **"Keep Nashi small"** is read as: Nashi should take a card on every hit, not
  grow. So every package prefers legendary or enchantment cards. 49 of 63 nonland
  cards and 13 of 36 lands are legendary or enchantment, 62 of 99 in all
  (audit recount; the build said 48 and 61). A
  2-damage hit takes at least one card about 85% of the time, and about 95% at
  3 power (Aether Tunnel). The +1/+1-counter clause was deliberately not
  searched for payoffs.

## Key decisions
- Pillowfort holds **deterrents only** (Propaganda, Collective Restraint, Lulu,
  Silent Arbiter, Sivitri, two Vows). Punishers (Hissing Miasma style) are excluded
  by the query, Archfiend of Ifnir is filed as a payoff rather than a deterrent,
  and Crawlspace was not taken.
- Silent Arbiter's "no more than one creature can block" plus Nashi's menace means
  nobody can block her. That comes from reading both texts together; card_rulings
  has no ruling for Silent Arbiter. Audit: confirmed. Menace means she can't be
  blocked except by two or more creatures, and Silent Arbiter allows only one
  blocker per combat, so no legal block exists.
- Leave-graveyard payoffs (Teval's Judgment, Fang) fire on every Nashi pick, and
  on Currency Converter and Moonstone exiling discards.
- Cut for anti-synergy: Energy Field (sacrificed when a card goes to your
  graveyard), Necrodominance (exiles the milled cards before Nashi can take them),
  Ensnaring Bridge (the discard plan empties your hand, which shuts Nashi off too).
- Kaito Shizuki was cut because his -7 emblem is a generic tutor. Sivitri's -3
  searches only for Dragons, and the deck has none: noted as never used.
  Audit: Sivitri's -7 destroys all non-Dragon creatures, Nashi included, so the
  deck has two wipes, not one.
- Mana Advantage went from 4 to 6 (two Medallions, which reduce costs and are not
  rocks) after deck_check showed 46% by turn 7. Swiftfoot Boots and Hero's
  Downfall made room.

## deck_check
- Signature (Nashi connects): 15 enablers that work alone, so **82% to hold one
  by turn 3** (target 80%: met). Call of the Ring and Shizo are listed as
  conditional. Audit: only 8 of the 15 can make Nashi unblockable on turn 3
  itself with three lands (Aqueous Form, Aether Tunnel, Sword Coast Sailor,
  Security Bypass, Brotherhood Regalia, Key to the City, Kaito, The Black Gate),
  about 59%; the rest need more mana or a turn.
- Package chance by turn 7: Connect, Outlets, Payoffs 80%; Interaction 76%;
  Pillowfort and Card Advantage 67%; Mana Advantage 61%; Protection 46% (plus
  Counterspell and Bilbo's Ring filed elsewhere).
- The only error is the missing fresh-agent claims audit, which the maintainer runs.

## Profile checklist (for the auditor)
- Mana rocks: only Sol Ring (exempt by the requirement). The Medallions, Page
  (a creature) and Currency Converter have no mana ability of their own.
- Win turn 7-8: **missed** (turn 9, untested). The proposal is above.
- Tutors: Sivitri's Dragon search has no target in this deck. No other tutors.
- Land destruction: none. Multi-card loops: none found (Rona untaps on legendary
  casts, but that is not a loop).
- Mana profile Consistency: untapped duals. Two lands always enter tapped
  (Minas Morgul, Valgavoth's Lair), each with a second job. Audit: more enter
  tapped on a condition: Barad-dûr without a legendary creature, The Black Gate
  unless you pay 3 life, Sunken Hollow with fewer than two basics, Darkslick
  Shores with three or more other lands, Drowned Catacomb without an Island or
  Swamp. Morphic Pool is untapped in multiplayer.
- Export: archidekt.

## Tool problems
- Re-adding a card with deck_swap to change its note created a duplicate copy
  (Sivitri appeared twice). Removing it took out one copy and kept the newer note.
- `-t:land` in a package query drops double-faced spells with a land back
  (Arguel's Blood Fast), so the Card Advantage query leaves it off.
- The considered list can't be edited one entry at a time; I removed a kept card
  (Valgavoth's Lair) by editing the deck JSON directly.
- deck_check's wipe-answer reader doesn't count Vanishing ({U}{U}: phase out) and
  lists U.S.S. Defiant as a limited answer.
- card_rulings has no rulings for Silent Arbiter or Tinybones. I removed the
  per-player Tinybones damage count from the notes because I couldn't verify it.
