# Blind grade: River Song, Spoilers Aikido (Bracket 2)

Grader: a fresh agent that did not build or audit the deck. It read only the
rubric in `eval/README.md`, `river-song.deck.json` and `audit.md`. It also read
`intel/aikido` through `manual_page`. Verification on 2026-12-13 used these tools:
- `deck_check`;
- `card_lookup` on all 61 nonbasic cards plus River Song;
- `card_rulings` for Central Elevator // Promising Stairs;
- a `scryfall_search` for Game Changers in U/R (25 exist, none in the deck);
- a `scryfall_search` for upkeep scry/surveil permanents at mana value 2 or less.

## Rubric

| Area | Max | Score | Reason |
|---|---|---|---|
| Legal | 10 | 10 | 100 cards, singleton (basics only repeated), all R/U identity, nothing banned (`deck_check` clean). |
| Bracket | 10 | 10 | No Game Changers (checked against the U/R Game Changer list), no two-card combos found, no extra turns. Paradox Haze adds an upkeep, not a turn. Land destruction is limited to two one-shot hits on a single nonbasic land (Magmatic Hellkite, Field of Ruin). |
| Engine shape | 15 | 14 | Correctly named as a growing punisher: the trigger count grows linearly and the damage grows triangularly (n+2), with the gift handed out as the trigger source. One point off: the engine section never says that River must survive about 6 turns as the only clock, and that is the engine's main weakness. |
| Synergy points | 5 | 5 | Covers Spoilers' triangular damage, gifts as the repeatable trigger and how holders remove them, Meet in Reverse with scry-to-bottom (and why surveil is useless to you), shuffles as anti-synergy, and goad redirection. No River reference list exists in the rubric, and these are defensible. |
| Role coverage | 15 | 12 | The deck fills these roles: 9 gift permanents, 5 outright give-aways and 2 exchanges, 4 true amplifiers, 2 multipliers, and protection (phasing ×2, hexproof ×2, Ozolith, Swat). The give-away half is thin: both halves are in hand by turn 5 only 28% of the time. One protection piece by turn 7 is only 54%. |
| Wipe-type coverage | 5 | 5 | Phasing (Slip Out the Back, March) answers destroy, exile, -X/-X, sacrifice and damage. Three counterspells back it up. Gaps are stated: hexproof does nothing against wipes, no answer to activated or triggered wipes, and River misses triggers while phased out. |
| Win plan | 10 | 10 | Named primary (Spoilers drain), backup (Ozolith recast, then Crackle with Power or Prophetic Bolt), an alternate with its limits, and turn 11. That is after the Bracket 2 floor. All pieces are in the deck. |
| Search discipline | 5 | 5 | 20 saved, rerunnable queries. The otags were probed with exemplar, count and date (repeatable-scry, repeatable-surveil, donate, damage-increaser, pillowfort, bounce). The missing otag:goad is recorded. Both commander keywords were searched. 33 cards were considered and cut, each with a reason. |
| Does the thing | 10 | 7 | The deck names repeatable enablers: every gift repeats each turn, and Bazaar Trader can hand out gifts again and again. But the chance of holding what fires Spoilers by turn 5 is only 37%, far below 80%. Every anti-synergy card is cut or noted: Eyes Everywhere was swapped out, and Field of Ruin, Chaos Warp, the Central Elevator half, gifted blockers, Mystic Redaction's mill and Eye of Jace's 2 damage all carry notes. No goldfish game is logged, so the score is capped at 8. |
| Accuracy | 10 | 6 | Two false card-fact claims are still in the file after the re-picks (see below), at 2 points each. |
| Core cards | 5 | n/a | The rubric lists load-bearing cards for Locutus only. There is no River Song reference list among the files I was allowed to read, so this line can't be scored. |
| **Total** | **95 scorable** | **84** | **84/95, which is 88.4 scaled to 100.** |

## Spot-checked claims (16)

Each claim was checked against `card_lookup` or `card_rulings`.

| # | Claim | Verdict |
|---|---|---|
| 1 | Crackle with Power at X=2 costs 8 mana and deals 10 to each of two targets | True: the cost is {X}{X}{X}{R}{R}. |
| 2 | Think Tank, Eye of Jace, Essence Anchor and Search for Azcanta "surveil 1" each upkeep, with no "may" | True: all use the surveil keyword. |
| 3 | Eye of Jace sacrifices itself at 7+ graveyard cards and deals 2 to each of its controller's opponents | True; its controller also gains 2 life. |
| 4 | Palantír's scry 2 is mandatory, and only the draw-or-mill choice is optional; the life loss falls on the target opponent | True. |
| 5 | Central Elevator's search finds a Room "that doesn't have the same name as a Room you control"; the deck has no other Room; Promising Stairs surveils each upkeep | True. |
| 6 | Deflecting Swat is free only if you control a commander | True; it is not a Game Changer. |
| 7 | Tomik adds 1 to noncombat damage; Torbran adds 2 from red sources; River is red | True. |
| 8 | Struggle for Project Purity (Brotherhood): each opponent draws one at your upkeep, and you draw that many | True. |
| 9 | Wan Shi Tong has flash, and an opponent searching gives it a counter and draws you a card | True. |
| 10 | Coveted Falcon: disguise {1}{U}; the turn-face-up gift draws a card per gift; its attack trigger takes back a permanent you own | True. |
| 11 | Paradox Haze adds an extra upkeep only on the enchanted player's turns | True. |
| 12 | Ingenious Mastery's scry happens as the spell resolves; it is not a trigger | True. |
| 13 | Illusionist's Gambit only in declare blockers on an opponent's turn; Command of Unsummoning only in declare attackers when you are attacked | True. |
| 14 | Rivendell's scry needs a legendary creature; Otawara costs {1} less per legendary creature | True. |
| 15 | **Turn 2 order: "Eye of Jace, Red Death or Bazaar Trader (the only two-drops that matter here; the other gifts cost 3)" and "Turn 4: the first gift only if you have Eye of Jace or Bazaar Trader"** | **FALSE.** Search for Azcanta costs {1}{U}: it is a 2-mana gift permanent. Search for Azcanta on turn 2 followed by Donate or Harmless Offering on turn 4 is a third turn-4 line. The audit's struck claim #2 ("only Eye of Jace is castable by turn 2") was itself wrong, and the builder copied it into the field orders. |
| 16 | **packageWhy, Mana: "the curve tops out at 5 or more only for Crackle and Curse of Bloodletting"** | **FALSE.** Rules of Acquisition ({3}{U}{U}) and Prophetic Bolt ({3}{U}{R}) also cost 5. |

Every other claim I spot-checked held. These include:
- Mystic Redaction mills the holder's opponents.
- Kami of the Crescent Moon is symmetrical.
- Dowsing Dagger gives two 0/2 Plants to an opponent.
- An Offer You Can't Refuse, Arcane Denial and Swan Song: what each gives the caster.
- Slip Out the Back phases River out.
- The Ozolith's conditions.
- Curse of Bloodletting: the cursed player orders the damage modifiers.
- The land notes: Training Center and Stormcarved Coast enter untapped in a normal game.

The win-turn arithmetic was also checked. With a gift on turn 5 and then one every other turn, cumulative triggers by turn cycle run 1, 2, 4, 6, 9, 12, 16. That is 12 by turn 10 and 16 by turn 11, against the 14–15 needed. This matches the deck.

## Request fit (outside the rubric)

### The four aikido attributes, translated to blue-red

| Attribute | Verdict | Cards and reason |
|---|---|---|
| 1. Non-threatening presence | **Weak** | The engine hits every opponent on their own upkeep, for growing damage, and the table will read River as the threat by about 6 power. Magmatic Hellkite (a 4/5 flier that destroys a land) and Torbran both look threatening. The deck admits the gifts are not friendly once a player has read River. The table talk, the group-hug draw and the "one gift per opponent" spread soften this, but the deck can't hide what it is. |
| 2. Disincentive to attack | **Adequate** | Propaganda (the only tax), Vow of Flight, Curses of Verbosity and Opulence (they point attacks elsewhere), and goad (Red Death, Jeering Homunculus, Bloodthirsty Blade, Disrupt Decorum). Lulu's stun comes after the fact. Blockers are few: Homunculus 0/4, Kami 1/3, Ornithopter 0/2. |
| 3. Retaliation | **Adequate** | Aetherize, Command of Unsummoning and Illusionist's Gambit send attacks back out. Deflecting Swat and Return the Favor redirect spells. Nothing punishes an attacker in life or cards, so this is redirection rather than retaliation. |
| 4. A reason to keep me around | **Strong** | Struggle for Project Purity (Brotherhood), Kami of the Crescent Moon, Mikokoro and Red Death's draw. Treasure gifts: An Offer You Can't Refuse, Generous Plunderer, Ingenious Mastery, Prismari Command. Arcane Denial and Curse of Verbosity's draws add more. |

**Field orders in plain turns: yes, all four questions are answered.**
- **When to gift:** turn 4 with Eye of Jace or Bazaar Trader, otherwise turn 5, then one gift about every other turn. Give one per opponent before doubling up, and choose who gets the first one. (This misses the Search for Azcanta line above.)
- **When to goad:** tap Red Death on every one of your turns from turn 3. Cast Disrupt Decorum when one opponent has a wide board and River is at 5+ power. The orders also cover Blade, Homunculus and Vow of Flight.
- **What to hold up:** 2 mana from turn 4 (with the four cards named), and 4 mana at 6+ lands for Aetherize or Illusionist's Gambit, with each card's timing window.
- **What not to answer:** opponents' tutors, ramp and fetches (each is a free Spoilers hit), threats pointed at others, goaded or Vowed creatures, and your own gifts. Counters are for wipes, removal on River and lethal spells only.

**Win turn: honest.** The deck states "about turn 11 (untested), good draw 9-10". It reports the miss against the player's turn 7-8 profile and offers three swaps to close the gap. The arithmetic above agrees. It may be slightly optimistic, because it assumes River and most gifts survive. It is also conservative, because it counts none of the opponents' own scries and fetches.

## False claims still in the file after the re-picks

1. Checklist, "Turns 1-3" and "When to gift": these say Eye of Jace, Red Death and Bazaar Trader are the only relevant two-drops, and that a turn-4 gift needs Eye of Jace or Bazaar Trader. Search for Azcanta costs {1}{U}, so it is a 2-drop gift that also enables a turn-4 Donate or Harmless Offering.
2. packageWhy, Mana: "the curve tops out at 5 or more only for Crackle and Curse of Bloodletting". Rules of Acquisition and Prophetic Bolt also cost 5.

Tool note: `deck_check` still reports "no phasing in the deck", but Slip Out the Back and March of Swirling Mist both phase out. That is a checker false negative, not a deck error.
