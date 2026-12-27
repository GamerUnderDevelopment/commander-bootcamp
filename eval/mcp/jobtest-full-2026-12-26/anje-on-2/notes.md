# Anje Falkenrath: Madness Drain (profile test-jobtest-on, Bracket 2)

Built 2026-12-26 with mtg-deck 0.4.0, jobTest on. The player was unavailable, so every sign-off below is a proposal I made in its place.

## Proposals in place of sign-off
- **Bracket 2**, as the request asked. No Game Changers (Jeska's Will was cut because it is one). No infinite combos: every discard payoff is finite and depends on cards in hand. No tutors: Cool but Rude was cut because level 3 is a generic tutor.
- **Win plan**: discard drain. Two or more "whenever you discard" payoffs are on the battlefield while Anje chain-loots through madness cards. Backup: madness burn and drain. After the deck's own wipe: enchantment, artifact and Vehicle payoffs. Target turn 8 (untested).
- **Template**: 8x8 style. Lands 38 / Mana 8 / Card advantage 10 / Madness 16 / Discard payoffs 11 / Interaction 10 / Protection 6. Reason: there are two value sources, and the madness cards and the discard payoffs have 0% overlap.
- **Mana profile**: consistency. The lands are untapped duals, fetches and channel lands. The three MDFCs were swapped for basics because deck_check does not count them toward the 38-land minimum.

## Job test decisions
- **Cut**: Unexpected Windfall (4 mana for 2 Treasures nets no mana, and nets no cards on a non-madness discard), Rummaging Goblin and Charging Strifeknight (loots are card-neutral), Collector's Vault (-1 mana per activation), Overeager Apprentice (nets 0 mana), Skirge Familiar (trades a card for one mana and costs 5), Currency Converter (card-neutral loot).
- **Kept, borderline**: Big Score. It nets a card only when the discard is a madness card, which is the deck's plan, and it is the one instant-speed discard outlet. Under a strict count (spell plus discard for two cards) it is card-neutral.
- **Kept**: Bog Witch (nets +2 mana) and Ultimate Green Goblin (a Treasure every upkeep). Both pass the mana test and both also discard.

## Other fixes
- Lightning Greaves was cut. Its shroud stops Mithril Coat, Darksteel Plate, Bladed Battle-Fan and Stolen Stark Tech from attaching to Anje (Standing Orders 4.8). Stolen Stark Tech took its place.

## deck_check warnings that remain
- "No answer to destroy/exile/-X/-X/sacrifice wipes." The check counts only team-wide answers. Protection for Anje herself is covered: indestructible (Mithril Coat, Darksteel Plate, Battle-Fan, Stark Tech) against destroy, and phasing (U.S.S. Defiant, Talon Gates of Madara) against every wipe type. Rakdos has no counterspells. The Field Orders say all of this.
- The signature chance reads 42% by turn 3. The check counts the casting cost of the madness cards, but a madness card only has to be in hand to untap Anje: it does not need to be castable. 16 madness cards in 99 give about 83% to hold one in 10 cards seen.
- Claims audit: not run here. A fresh agent does it.
