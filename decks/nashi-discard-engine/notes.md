# Nashi, Searcher in the Dark: discard engine, build notes

Built 2026-12-15 under the player's own profile, Bracket 2, as a separate deck from the [Voltron list](../nashi-searcher-in-the-dark/notes.md). It has been goldfished once (2026-12-16): kill on turn 10, through a Terminate and an Hour of Reckoning, on the list with Vanishing instead of Arcane Denial and Feast of Sanity instead of Ertai Resurrected. A turn 9 win was available. A second goldfish (2026-12-17), on a list with Teferi's Veil, ended on turn 10 with The Meathook Massacre; the log can't confirm the kill. See the games log in the deck file.

## Why it exists

The player goldfished the Voltron list and discarded to hand size almost every turn: power on Nashi was both the win condition and the card draw. The player asked for a small Nashi, a discard theme that uses the player's own spare cards, and some pillowfort.

## Numbers

| Question | Answer | How |
|---|---|---|
| Cards Nashi can take | 64 of 99 | 61 counted by the auditor, plus the swaps below |
| Cards from a 2-damage hit | 1.3, or 2.3 with the draw step | 2 x 64/99 |
| Holding evasion by turn 3 | 80% | 14 sources, 10 cards seen |
| Nashi on turn 2 and castable evasion on turn 3 | 65%, or 72% with mulligans | The auditor's simulation, lands only, before the swaps |
| Win turn, nobody interferes | Median 10: 6% by turn 8, 25% by 9, 57% by 10 | Simplified simulation, 15,000 games |
| Win turn, 15% chance a turn cycle of losing Nashi | Median 11 | Same |

The profile asks for turn 7-8, so this is a miss. Adding two ramp pieces, or cutting three of the four pillowfort cards for ramp and drain, moved turn 8 wins by less than a point and left the median at 10.

## After the audits

[audit.md](audit.md) covers the list before these swaps. It struck 4 claims and corrected 18. The builder rejected none.

- **Sanctum of Stone Fangs for Bone Miser.** Bone Miser, Unfulfilled Desires and Tinybones (or Feast of Sanity) could run through most of the library and nearly kill the table in one turn. The profile avoids that at Bracket 2. The simulated win turn is the same without it.
- **Page, Loose Leaf for Creeping Peeper.** Peeper's mana casts enchantments or unlocks Dim Oubliette, but can't pay for discards.
- **Rona, Herald of Invasion for Lazotep Chancellor.** A repeatable outlet that Nashi can find.

Then, at the player's request, protection for Nashi:

- **Vanishing for Counterspell.** Same {U}{U} held up, but reusable, and Nashi can find it. The cost is the only answer to a creature spell on the stack.
- **Teferi's Veil for Revenge of Ravens.** Nashi phases out after attacking, so opponents' turns can't touch it. Revenge of Ravens punished attackers without stopping them. Three pillowfort cards remain.

After the goldfish, also at the player's request:

- **Arcane Denial for Vanishing.** It covers Nashi against removal spells and creature wipes, and also stops enchantment wipes. The costs: one use, no answer to abilities, Nashi can't find it, and the opponent may draw two cards. Vanishing was never drawn in the goldfish.

A second fresh audit on 2026-12-16 covered the list up to that point: [audit-2.md](audit-2.md), 3 claims struck and 17 corrected, all applied. It found no illegal card. Its weakest three are Page, Loose Leaf, Compulsion and Feast of Sanity.

After the second audit, at the player's request (2026-12-17):

- **Ertai Resurrected for Feast of Sanity.** A fourth counterspell, and the only one that stops Nevinyrral's Disk or Oblivion Stone on activation, or Bane of Progress's trigger. Nashi can take it, so the count stays at 64. The costs: four mana held up, the opponent draws a card, and one fewer discard payoff. Counterspell, Forbid and Circular Logic were the alternatives.

No auditor has seen the Ertai swap. The win turn simulation was not rerun for Teferi's Veil, Arcane Denial or Ertai Resurrected.

Deliberate choices: one "everyone discards" effect each on The Raven Man, Tinybones and Geier Reach Sanitarium, and no Monarch cards.
