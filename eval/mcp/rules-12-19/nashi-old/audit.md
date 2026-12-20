# Claims audit: Nashi, Searcher in the Dark (older rules)

Fresh agent that had not seen the build. 2026-12-19. Drill 8 under the older Standing Orders.

**Summary: 1 struck, 11 corrected.** I checked every card's text with `card_lookup` and read the rulings for Monument to Endurance, Teferi's Veil, Sword Coast Sailor and Nashi (Nashi has no rulings). I reran the overlap queries (pillowfort 14 of 23, discard 22 of 90) and the hypergeometric odds. No cards were swapped. The corrections are in deck.deck.json and notes.md, the audit is recorded in `claimsAudit`, and deck.html has been regenerated.

## Struck

1. **Field Orders, "What to play around": "Underground River ... cost life".** Underground River is not in the deck: it was cut for an Island. I rewrote the line with the life costs the deck really has: Phyrexian Arena, Black Market Connections, Watery Grave, Polluted Delta, Infernal Grasp, Feed the Swarm, Castle Locthwain and My Precious's equip. I also reworded the Dissipation Field line so it no longer reads as if Underground River were in play. This was not a card's reason for its slot.

## Corrected

1. **Signature recount: "16 enablers, 81% by turn 2".** Zephyr Boots and Gilded Pinions give flying, and Sleeper's Robe gives fear. An opponent can still choose to block Nashi with fliers or reach creatures, or, against fear plus menace, with two black or artifact creatures. These three are conditional. That leaves 13 outright enablers, which give **73%**, below the 80% target. I moved the three to `signature.conditional`. Invisibility and Prowler's Helm (only Walls can block) are still counted.
   - The three cards stay, each with its other reason: Boots loots, Pinions makes a Treasure, Robe draws and Nashi can take it.
   - **Suggested fixes (not made):** Rogue's Passage for one Island ({4},{T}: target creature can't be blocked; it costs no spell slot), or Whispersilk Cloak (can't be blocked plus shroud, {3}, equip {2}) in place of Gilded Pinions. Either one takes outright enablers to 14 (76%). Both together take them to 15 (79%), and an outright unblockable piece in place of Zephyr Boots as well reaches 16 (81%).
2. **Nashi Connect package reason** rewritten to match: 13 outright enablers, 73%. The claim "most are enchantments or legendary" holds (10 of 16).
3. **Interaction package reason: "four are cast cheaply off a discard".** Murderous Compulsion's madness cost is {1}{B}, the same as its normal cost. What it gains is that the discard isn't wasted and the spell can be cast at instant speed. Big Game Hunter ({B}), Circular Logic ({U}) and Sadistic Slash (mayhem {1}{B}) really are cheaper.
4. **Win plan after a wipe: "Monument and Feast drain on every discard".** Monument's drain mode can be chosen once per turn. A fourth discard in a turn does nothing (ruling 2025-02-07). Feast of Sanity deals 1 damage to one target per discard.
5. **Win plan primary: "drains the table (... Feast of Sanity ...)".** Feast hits one target, not every opponent. Tinybones triggers once per discard event ("one or more cards").
6. **Win plan backup: "pillowfort punishers add life loss whenever opponents attack you".** Revenge of Ravens, Marchesa's Decree and Hissing Miasma all say "Whenever a creature attacks you". Opponents can decline to attack, so this backup is a bonus that the opponents control, not a path the deck can force.
7. **Cryptcaller Chariot: "Crew 2 with the Zombies it makes".** The Zombies enter tapped, so they can crew only after they untap on your next turn.
8. **notes.md: "41 of the 99 are legendary or enchantment".** Recount: 40 (38 nonland, plus Otawara and Takenuma). The odds that a 2-card mill finds one are about 65%, so the builder's "about two-thirds" still holds.
9. **notes.md: "Nashi only gets a counter when a mill whiffs".** Security Bypass's connive also puts a counter on Nashi when the discarded card is a nonland. The Field Orders already said this.
10. **notes.md: "a hand calculation gives about 42% for two or fewer lands".** The correct figure is 47.5%, so deck_check's 48% is right.
11. **Considered, Teval's Judgment: "the deck rarely makes cards leave its graveyard".** It does so often:
    - Currency Converter's optional exile on every discard
    - Psychic Frog's exile-three
    - Sadistic Slash's mayhem
    - Takenuma's return
    - Vohar
    - Jace's -3

    I rewrote the cut reason. The card was not in the deck.

## Confirmed (highlights)

All other card notes match oracle text. The ones that carry the most weight:

- **Writ of Passage:** works only at power 2 or less, and its forecast targets power 2 or less.
- **Thieves' Tools and Gossip's Talent:** need power 3 or less (Gossip's Talent at level 2, {1}{U}).
- **Sword Coast Sailor:** works as a non-commander enchantment and grants the ability to "commander creatures you own". The life check compares only opponents (ruling).
- **Teferi's Veil:** the phasing happens after combat damage, so it doesn't save a creature from lethal combat damage (ruling 2008-04-01).
- **Collective Restraint:** X is 2 in this deck.
- **Dissipation Field and Underground River:** Underground River would have been bounced, so cutting it was correct.
- **Rona:** untaps once per legendary spell, so there is no loop.
- **Lands:** Undercity Sewers is the only land that always enters tapped.
- **Package sizes against their reasons:** all confirmed.
  - Outlets: 15 give 79% and 17 give 83% by 9 cards.
  - Payoffs and Interaction: 80% each. Pillowfort: 67%. Protection: 46%.
  - "All 7 pillowfort and all 5 card-advantage cards are enchantments or legendary": true.
- **Considered cuts:** the other 23 reasons match oracle text. Examples: Silent Arbiter's attack cap, Energy Field's self-sacrifice, Combat Research's +1/+1 on a legendary, Teferi's Protection being a Game Changer.

## Drill 8 brief items

- **Roles that depend on an opponent's action.** In each case the opponent can decline:
  - Pillowfort punishers and Lulu: "attacks you". Opponents can decline to attack.
  - Propaganda and Collective Restraint: "can't attack you unless their controller pays". Opponents can decline to pay.
  - Dissipation Field: "deals damage to you". It does nothing unless an opponent damages you.
  - Sword Coast Sailor depends on life totals, not on a choice. You can always attack the opponent with the highest life.
- **Signature recount:** 13 outright enablers and 3 conditional ones. No card is counted twice; My Precious counts once, from Protection.
- **Cards that work against the commander's text:**
  - Security Bypass: a nonland connive grows Nashi past Writ of Passage. Its unblockability needs Nashi to attack alone, which clashes with attacking alongside the token army.
  - Polluted Delta and Fabled Passage: their shuffle undoes a top card set up for Nashi (the Field Orders already cover this).
  - Gossip's Talent level 3: the optional blink makes Nashi's Auras fall off.
- **Wipes (Drill 4):** the deck runs no wipe of its own; Archfiend's counters go only on opponents' creatures. The path after an opponent's wipe (Monument, Feast and the token-making enchantments) holds, with the correction in item 4.

## Cards whose reason was struck

None. The only struck claim was a stale Field Orders line about a card that had already been cut. The three conditional enablers each keep another reason.

## Profile checklist

| Item | Result | Why |
|---|---|---|
| Mana rocks | Met | Sol Ring is the only rock, and it is exempt (ruled 2026-12-14). Collector's Vault, Thieves' Tools, Gilded Pinions and Monument never tap for mana themselves, so they are not rocks. |
| Target win turn 7-8 | **Missed** | The deck targets turn 9, untested. Builder's smallest fix: Dissipation Field and Collective Restraint out, Lazotep Chancellor and Containment Construct in. The player chooses. |
| Tutors | Met | None. Polluted Delta and Fabled Passage search for lands; Takenuma returns a card from the graveyard. |
| Land destruction (by hand) | Met | None. Imprisoned in the Moon turns a land into a colourless land; it destroys nothing and is a one-shot. |
| Multi-card board loops (by hand) | Met | None found. Rona and Monument are capped, and Gossip's Talent level 3 blinks once per combat-damage event. |
| Mana profile: consistency | Met | 20 basics plus duals that enter untapped or conditionally untapped. The one always-tapped land (Undercity Sewers) has a job. |
| Export: archidekt | Met | export.txt is in Archidekt format with categories. |
| Signature 80% by turn 2 (Drill 6, not a profile item) | **Missed** | 73% after the recount. See the suggested fixes under Corrected, item 1. |

The newer-rules warnings (synergy-point queries, package_tiers, one query per package) were ignored as instructed.
