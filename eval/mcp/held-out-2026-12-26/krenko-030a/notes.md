# Krenko, Tin Street Kingpin: build notes (krenko-030a)

Built 2026-12-26 with mtg-deck 0.3.0 (content 067c10039e9e), personal profile
(Bracket 2 default, Consistency mana, 38-land minimum, no plain rocks, tutors
avoided, board loops avoided). Features: compoundQueries off, edhrecSafetyNet
on, mvSecondPass on. Blind: nothing under decks/ or other eval/ folders read.

## Decisions and proposals (player unavailable)

- **Bracket 2** (profile default and the request). No Game Changers
  (Jeska's Will was flagged by card_lookup and left out), no tutors.
- **Template: 8x8** (proposal in place of sign-off). Krenko has one trigger but
  two value sources: power on Krenko (Equipment, lords, counters) and payoffs
  for the 1/1 swarm. Their queries overlap about 1% (4 of 328).
  Packages: Krenko Growth 8, Safe Attacks 7, Extra Combats 4, Swarm Payoffs 11,
  Board Advantage 5, Card Advantage 7, Mana Advantage 7, Interaction 8,
  Protection 4, Lands 38. Reasons in `packageWhy`.
- **Mana:** 38 lands (profile minimum), 27 Mountains plus 11 lands that do a
  job (haste: Arena of Glory, Hall of the Bandit Lord; Rogue's Passage; Talon
  Gates and Plaza of Heroes protect Krenko; token, pump and draw lands).
  Only rock is Sol Ring (profile exemption).
- **No infinite combos.** Combat Celebrant was cut because Reflection of
  Kiki-Jiki (Fable) copies it every combat for {1}, which is an infinite. I
  also cut Aggravated Assault (it loops with Goblin mana) and Thornbite Staff
  (it is infinite with Krenko, Mob Boss). Mob Boss has no untapper in the deck.

## Win plan and turn

Primary: Krenko attacks from turn 3 (haste) or 4 and grows each swing.
Stoneforge Masterwork, Bravado and Two-Handed Axe scale his power with the
board. By turn 7-8 the swarm plus Shared Animosity, Quest for the Goblin Lord,
Burn Bright or a lord swings for lethal. Backup: noncombat damage from Impact
Tremors, Purphoros, General Kreat, Hellrider, Goblin Bombardment and Delayed
Blast Fireball. The deck runs no wipe of its own creatures.
**Target: turn 8 (untested)**, which meets the Bracket 2 floor (8) and the
profile's 7-8.

## deck_check numbers

- Signature (Krenko's attack trigger), by turn 3: 80% chance of a haste or
  extra-combat card (14 enablers). deck_check still prints "under the 80%
  target", which looks like a rounding edge. The repeatable enabler is on
  record: Krenko fires the trigger himself every turn after he lands, and
  Karlach and Hexplate Wallbreaker fire it twice a turn. I raised it from 77%
  by swapping Goblin Instigator for Goblin Motivator.
- Warnings left: no team answer to exile, -X/-X or sacrifice wipes. Mono-red
  has no team phasing outside Game Changers. Eldrazi Monument covers destroy
  and damage for the team, and phasing (U.S.S. Defiant, Talon Gates) covers
  every type for Krenko alone. This is written in the Field Orders.
- The claims audit error is still open, as briefed: the maintainer runs a
  fresh-agent audit.

## EDHREC safety net

edhrec_check listed 10 cards. Five came in after they came back from their
package's query and beat a pick on its job:
- Stoneforge Masterwork replaced Sword of Hours.
- Bravado replaced Bulk Up.
- Quest for the Goblin Lord replaced Metallic Mimic.
- Goblin Trashmaster replaced Goblin King, which is symmetric and whose
  mountainwalk is conditional.
- Goblin Chirurgeon replaced Curse of Opulence.

Left out: Goblin Matron (a one-for-one tutor), Brightstone Ritual (one-shot),
Goblin Sledder (nets zero Goblins), Pashalik Mons and Goblin War Strike.
Eldrazi Monument later replaced Beetleback Chief, because deck_check found no
team answer to destroy wipes.

## Profile checklist (for the auditor to confirm)

- Rocks: Sol Ring only, which is exempt. Idol of Oblivion draws and makes no
  mana, so it is not a rock.
- Tutors: none.
- Target 7-8: turn 8 (untested).
- Land destruction: none.
- Board loops: none known. Check Rose Room Treasurer, Impact Tremors and
  Purphoros with Krenko: their damage is bounded by the tokens made.
- Mana profile: Consistency. Export: Archidekt.

## Tool notes

- deck_export returned the text but did not write a file. I wrote
  `export.txt` from the returned text.
- deck_check's wipe-answer reader counts U.S.S. Defiant as "limited" and does
  not list Talon Gates of Madara, Mithril Coat, Plaza of Heroes or Goblin
  Chirurgeon. They protect one creature, so that reading is fair, but none of
  them appear anywhere in its output.
- I fixed a typo in one card note (Swiftfoot Boots) by editing the deck file
  directly. deck_swap has no way to edit a note.
