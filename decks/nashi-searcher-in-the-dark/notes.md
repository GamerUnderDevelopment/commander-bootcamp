# Nashi, Searcher in the Dark: build notes

Built 2026-12-15 under the player's own profile, Bracket 2, Drills 1-8. No real goldfish has been played.

**Two cards and several claims changed after the claims audit. [After the audit](#after-the-audit) has the final numbers and replaces anything above it that disagrees.**

Request: "Let's do a Nashi, Searcher in the Dark. Feels like an enchantress in u/b which is pretty unique."

## Where the idea and the card differ

- An enchantress draws when you **cast** an enchantment. Nashi pays when he **deals combat damage**: he mills that many cards and you take the enchantments and legendary cards.
- So his power is the card draw, and a blocked Nashi draws nothing. The deck has to be an evasive, hard-hitting Nashi first.
- Legendary cards count as much as enchantments, including lands and Equipment. 12 of the lands are legendary for that reason.
- The enchantress part lives in what the found cards do when they enter: Entity Tracker, Grim Guardian, Balemurk Leech, Doomwake Giant and five Shrines. Entity Tracker is the only general "draw when an enchantment enters" card in the deck, and the closest match I found in blue-black.

## Numbers

| Question | Answer | How |
|---|---|---|
| Cards Nashi can take | 65 of 99 (65.7%) | Counted by type: 31 nonlegendary enchantments, 10 legendary enchantments, 24 other legendary cards (12 of them lands) |
| First hit, 3 damage | About 2.0 cards: 1.2 enchantments and 1.0 legendary, overlapping by 0.3 | 3 x 65/99, 41/99 and 34/99 |
| That hit finds at least one card | 96% | Hypergeometric |
| Later hits | 4 damage: 2.7 cards. 6: 4.1. 9: 5.9 | Simulation averages for turns 4, 5 and 6 |
| Holding an evasion source by turn 3 | 84% | 16 sources, 10 cards seen, no mulligans |
| Holding one that is usable on turn 3 | 77% | 13 sources: 11 Auras, K-9, Shizo |
| Win turn | 9 | Simulation, below |

The 84% counts Krydle, Thassa and Minas Morgul, which are too slow to help on turn 3 if Nashi came down on turn 2. 77% is the honest turn-3 number and is under the 80% target. Menace and an early empty board also let him connect, and neither figure counts that. K-9, Krydle, Thassa and Shizo are repeatable.

The Black Gate and Wrecking Ball Arm depend on the opponent, so they are listed as conditional and not counted.

## Win turn

I wrote a Python simulation: 8,000 games, three opponents at 40 life, the final list. Colors, sequencing and blocking are simplified, and Nashi always connects once he has evasion. It is not a goldfish, so the deck file says "untested".

| | By T7 | By T8 | By T9 | By T10 | Median |
|---|---|---|---|---|---|
| Nobody interferes | 8% | 34% | 76% | 95% | 9 |
| 15% chance each turn cycle of losing Nashi | not recorded | 21% | 46% | 68% | 10 |

The first player dies around turn 6-7. The profile asks for turn 7-8, so this is a **miss**. The reason is structural: one attacker kills about one player a turn.

Changes tested to close the gap (undisturbed, baseline 34% by turn 8):

| Change | By T8 |
|---|---|
| Phyresis for Auramancer's Guise | 40% |
| The Soul Stone and Page, Loose Leaf for Phyrexian Arena and In Bolas's Clutches | 38% |
| Those two ramp cards, plus Fireshrieker for Doomwake Giant | 40% |
| Phyresis plus both ramp cards | 44% |

None moves the median off turn 9. Phyresis is the best single-card change.

## Template

Default template, one plan pool: Lands 37 / Mana 8 / Card advantage 7 / Interaction 14 / Plan 33.

- **Value sources: one.** Nashi has one paying ability, and the pool of nonland enchantments and legends is 2,443 cards.
- **Moved from 38/10/10/15/26.** Nashi costs 2 and the evasion Auras cost 1-3, so lands and mana drop. His hits are the main card advantage. The 7 freed slots went to the plan.

Plan pool by job. A card can do two jobs, but is counted once here:

- Evasion 14: 11 Auras, K-9, Krydle, Thassa
- Power 9: Helm of the Gods, Blackblade Reforged, Wrecking Ball Arm, Excalibur, Super State, Eldrazi Conscription, Haunted One, Auramancer's Guise, Genji Glove
- Enchantment, Shrine and mill payoffs 6: Grim Guardian, Balemurk Leech, Doomwake Giant, Polluted Cistern, Sanctum of Stone Fangs, Northern Air Temple
- Protection 3: Teferi's Veil, Vanishing, Mithril Coat
- Library reset 1: Kozilek, Butcher of Truth. The mill is mandatory, and about 14% of simulated games decked without him.

## Calls made in place of a sign-off

**Win plan (Drill 4).** Chosen: evasive Nashi with big power, finished by Genji Glove or Super State, with Shrine and constellation drain as the backup. Rejected:

- Pure constellation and Shrine drain. Closest to a classic enchantress, but only 8 Shrines were available in these colors, most payoffs deal 1 at a time, and Nashi would barely matter.
- Infect with Phyresis. Faster, but left out for how it feels at a Bracket 2 table. This is the player's call.
- Reanimator with Animate Dead effects. It pulls slots away from Nashi's damage.

**Template (Drill 5).** Rejected: 8x8 (see ambiguity 4), and the default numbers unchanged.

**Win turn.** Recorded 9, not rounded to 8.

**Budget.** None was given. Underground Sea, Tolaria and Urborg follow the consistency mana profile. Basics can replace them at a small cost: Tolaria and Urborg are also cards Nashi can take.

## Tell the table

- No Game Changers flagged, no tutors, no mass land destruction, no extra turns. Reading the list turned up no two-card infinite combo. It has not been checked against Commander Spellbook.
- Eldrazi Conscription gives Nashi annihilator 2. Kozilek has annihilator 4, but he is here as a library reset.
- Genji Glove gives one extra combat a turn. It does not loop.

## Corrections to the saved history

History entries can't be edited through the tools, so two old ones still show errors:

- "29 of the 33 are enchantments or legendary" should be **30**. The misses are Genji Glove, Helm of the Gods and Balemurk Leech.
- "The 12 freed slots" should be **7**. The newer template entry is right.

## Server faults

1. **`commander_profile` printed "Triggers: none".** Nashi's text has "Whenever Nashi deals combat damage to a player". My guess is that the short name isn't matched. I read the trigger by hand.
2. **`commander_profile` suggested the theme word "Counter".** It comes from his +1/+1 counter and returned counterspell noise. I wrote my own queries.
3. **`get_build_context` matched only `engines/exponential-spread`.** That page needs many permanents carrying the trigger, and only Nashi has this one. `rules/combat-damage-triggers` was listed only among the other pages, so I fetched it myself.
4. **`deck_check` reads wipe answers incompletely.** It misses Vanishing, Mithril Coat, Plaza of Heroes, Otawara and Swan Song. It lists An Offer You Can't Refuse without saying it can't stop creature spells, and Teferi's Veil without saying Nashi must have attacked. The Field Orders carry the hand-checked version.
5. **`deck_check` doesn't notice clashes or self-decking.** It missed Genji Glove against Teferi's Veil, and the mandatory mill. I covered both in the card notes and Field Orders.
6. **`deck_check` says "mana rocks in the deck (1)"** next to Sol Ring, then also lists The Irencrag. The count is unclear. I treated Sol Ring as exempt and gave The Irencrag a reason.
7. **The signature chance ignores when a card is usable.** It counts Minas Morgul (turn 5 or later) toward turn 3. I worked out 77% separately.

## Drill ambiguities

1. **Drill 2, overlap test.** The result depends on how the query is scoped. Evasion and power Auras overlap the main pool 100%; the same search over all card types overlaps 37% (221 of 599), under the 50% line. The Drill also doesn't say whether two needs of one ability are two sources. I ruled one source, because it is one ability and the deck fills the need from cards Nashi can take.
2. **Drill 6, signature target.** It says "by the turn the commander lands", but a combat damage trigger can't fire then. I used turn 3.
3. **Drill 5, default template.** It doesn't say whether protection is Plan or Interaction. I put it in Plan.
4. **Drill 5, 8x8.** On the 37% reading, 8x8 would be defensible. I kept the default for the reason in item 1.
5. **Drill 4, closing the gap.** It asks for the smallest change that closes it. No small change did, so I reported the tested numbers.

## Not proven

- The simulation is mine and simplified. Only a logged goldfish (Drill 10) tests the win turn.
- `otag:evasion` returned nothing for Aqueous Form, with no control search run. I used `otag:gives-unblockable` and `otag:gives-evasion`, which did return their test cards.

## After the audit

A fresh agent checked the deck (`audit.md`): 4 claims struck, 18 corrected. I checked all 22 against card text and rulings and applied all of them. The deck file holds one decision per claim.

### Swaps

| Out | In | Why |
|---|---|---|
| Krydle of Baldur's Gate | Rune of Flight | Krydle can't help a turn-2 Nashi until turn 4, then costs {2} a turn. The Rune works on turn 3, draws a card, and can sit on an Equipment so it stays when Nashi leaves. The loss is repeatable evasion on a body |
| Curious Obsession | Sleeper's Robe | The same optional draw on a hit, plus fear. It costs one more mana and loses +1/+1 |

Stratus Walk was the other choice for Krydle's slot. Nashi could then block only fliers, and it can't go on Equipment. Haunted One stays for its power: replacing it did not improve the simulated win turn.

### Final numbers

| | Before | After |
|---|---|---|
| Evasion usable on turn 3 from a turn-2 Nashi | 13 cards, 77% (the sheet wrongly said 84%) | **15 cards, 82%** |
| Evasion by turn 4, adding Thassa | 15 cards, 85% | 16 cards, 87% |
| Cards Nashi can take | 65 of 99 | 65 of 99, now 42 enchantments and 33 legendary, 10 of them both |

The 82% is the chance of holding the card, not of also having the right mana. K-9 counts only if cast on turn 1, which rounds to the same 82%. Thassa, Minas Morgul, The Black Gate, Wrecking Ball Arm and One Ring are listed as late or conditional.

### Win turn: still 9, still a miss

Simulation re-run on the final list, 20,000 games, same simplifications as before:

| | By T7 | By T8 | By T9 | By T10 | Median |
|---|---|---|---|---|---|
| Nobody interferes | 7% | 33% | 75% | 95% | 9 |
| 15% chance each turn cycle of losing Nashi | 5% | 19% | 45% | 68% | 10 |

The swaps did not make the deck faster. They make the turn-3 hit more reliable, which the simulation can't show: it lets every turn-3 attack connect. The auditor's own simulation also gave a median of 9, with 43% by turn 8.

Speed options re-tested against the final list's 33% by turn 8. None moves the median:

| Change | By T8 |
|---|---|
| Phyresis for Auramancer's Guise | 38% |
| The Soul Stone and Page, Loose Leaf for Phyrexian Arena and In Bolas's Clutches | 36% |
| Those two, plus Fireshrieker for Doomwake Giant | 38% |
| Phyresis plus both ramp cards | 41% |

**Warning on Phyresis:** with Super State it can kill the whole table from one hit. Super State's extra damage comes from Nashi, so it has infect too: 9 poison to every opponent, and any +1 power makes it 10. It is not an infinite combo, so it doesn't break Bracket 2, but the table should hear about it first.

Without Kozilek, 12% of simulated games decked.

### Claims that were wrong above or on the first sheet

- **Super State** does not kill the last two players together on its own. Its spread damage is not commander damage, so it finishes only players whose life is already that low. Genji Glove at 11 power can kill two players in one turn.
- **After a wipe**, four Shrines and Polluted Cistern survive. Go-Shintai is a creature and can die. The wipes also kill the deck's own small creatures, so "one-sided" is gone.
- **Kozilek** shuffles the graveyard back even if Nashi takes him into hand. Leave him so he goes back too.
- **Forced draws** from Combat Research and Security Bypass come on the same hit as the mill, so they should resolve first. I added the forced draws the audit didn't list: Entity Tracker, Basim, The Spirit Oasis, Cartouche of Knowledge and Rune of Flight.
- **Urborg, Tolaria and Oboro** have no basic land types. Saying basics can replace the first two was right; calling them a Swamp and an Island was not.
- **Haunted One** gives nothing when Nashi is blocked. Undying also fails if he has a +1/+1 counter or goes to the command zone.

### Audit points I did not follow as written

None of the 22 findings was rejected. One side remark was: "Nothing returns Genji or Helm" once milled. Kozilek's shuffle puts them back into the library.

### Still open

- The auditor has not seen the two swaps or the rewritten Field Orders.
- `deck_check` has no errors or warnings. Its checklist still reports the win turn as missed, and its wipe-answer list is still incomplete (server fault 4).
- No tool edits a card note without a swap, so I changed the notes, one synergy point and the `considered` list directly in `nashi.deck.json`.
- `nashi.archidekt.txt` is the `deck_export` output. The two cut cards are in it as maybeboard.
