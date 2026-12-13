# Claims audit: River Song, Spoilers Aikido (Drill 8, fresh agent)

Auditor: a fresh agent that had not seen the build. It read only `river-song.deck.json`. Every card was checked with `card_lookup` on 2026-12-13, plus `card_rulings` for River Song, Curse of Bloodletting, Paradox Haze, Coveted Falcon and March of Swirling Mist. It also ran `deck_check` and one `scryfall_search` to look for replacement gift permanents.

Totals: **6 struck, 16 corrected.**

## Struck claims (false)

1. **March of Swirling Mist: "can be cast for free by exiling blue cards."** The card says "costs {2} less to cast for each card exiled". The ruling adds: "you can't reduce the mana it costs to less than {U} this way." Its minimum cost is {U}. Strike "free".
2. **Checklist, Turns 1-3: "Turn 2: ... a cheap gift permanent (Think Tank, Eyes Everywhere, Geist)."** All three cost {2}{U}, which is mana value 3. The deck has no 1-mana ramp, so none of them can be cast on turn 2. The only gift permanent you can cast by turn 2 is Eye of Jace ({1}).
3. **Engine role: "Protection for River's counters (she is the only damage source)."** The deck has other damage sources: Prophetic Bolt (4), Crackle with Power, Prismari Command (2), Generous Plunderer's attack trigger, and a gifted Eye of Jace's 2 to each opponent (that one hits you too). River is the only *repeatable, growing* source. Rewrite it to say that.
4. **Synergy point: "Gifts double as the aikido 'reason to keep me around': the opponent gets card selection ... and River gets a trigger."** A gift permanent gives its holder scry 1 or surveil 1, and costs them n+2 damage, growing, on every one of their upkeeps. Once a player has read River Song, that is a reason to kill River and to remove the gift. It is not a reason to keep you around. The real "keep me around" cards are Struggle for Project Purity (Brotherhood), Kami of the Crescent Moon, Mikokoro, Red Death's draw, Arcane Denial, the Treasure gifts (An Offer You Can't Refuse, Generous Plunderer, Prismari Command, Ingenious Mastery) and Dowsing Dagger's Plants.
5. **Deflecting Swat: "Free while you control a commander (any commander on the battlefield)."** The card says "If you control a commander". An opponent's commander on the battlefield does not count. Strike the parenthetical. River, while you control her, does count.
6. **packageWhy, Give-aways: "these 7 are every one that moves a noncreature gift permanent."** The deck's own `considered` list holds other cards that move noncreature permanents: Shifting Grift (an exchange), Trade the Helm (artifact/creature, so it moves Eye of Jace, Essence Anchor and Palantír) and Avarice Totem (moves only itself). What holds is narrower: these are the outright, mandatory give-aways in blue-red, plus the two exchanges that were picked.

## Corrected claims (partly true, with the correct text)

1. **Paradox Haze: "they get a second upkeep each turn."** The card says "At the beginning of enchanted player's first upkeep **each turn**". Only the active player has an upkeep, so this fires on the enchanted player's own turns only. Correct to: "an extra upkeep on each of *their* turns." The note's other claim holds: upkeep gifts trigger twice and Palantír, an end-step trigger, does not.
2. **Ingenious Mastery: "Mandatory trigger" (card note), "(a trigger)" (checklist).** The scry is not a trigger. It happens as the spell resolves: "an opponent creates two Treasure tokens and they scry 2". It is mandatory, and you choose the opponent. Spoilers then triggers from that scry.
3. **Checklist: "While a gift permanent is still yours, use its scry to put a card you want on the BOTTOM."** This works only for the scry permanents: Geist of the Archives, Eyes Everywhere, Mystic Redaction and Netherese Puzzle-Ward. Eye of Jace, Think Tank, Search for Azcanta and Essence Anchor *surveil*. Surveil only looks at the top card, which you never draw under Meet in Reverse, and it can only put that card in the graveyard. For you, those four have no setup value.
4. **Checklist: "Turn 4: the first gift."** Each gift permanent outside Eye of Jace costs 3 or more, Donate and Harmless Offering cost 3, and River comes down on turn 3. A turn-4 gift needs one of two lines:
   - Eye of Jace on turn 1 or 2, then Donate or Harmless Offering on turn 4.
   - Bazaar Trader on turn 2 plus an artifact or creature gift, which actually allows a gift on turn 3.

   Every other hand makes its first gift on turn 5 or later (a 3-mana gift on turn 4, the give-away on turn 5). Coveted Falcon needs {3} face down and then {1}{U}, and a gift already on your side of the battlefield.
5. **Synergy point and win plan: "~13 triggers spread over the table deal ~117" / "About 13-15 triggers ... kill the table."** The arithmetic is right: the sum of (n+2) for n = 1 to 13 is 117. But the table has 120 life (3 x 40), so 13 triggers kill no one on their own. With no overkill the minimum is 14 triggers (133). Spread over three players with overkill, 15 is realistic (150). Write it as 14-15 unamplified triggers, fewer with Torbran or Fated Firepower out.
6. **Synergy point: "they cannot decline it."** True of the scry or surveil: no gift says "may". But opponents can remove the source:
   - destroy or bounce the gift (a bounce goes to *your* hand, since you own it);
   - transform Search for Azcanta ("you may transform") once they have 7+ cards in graveyard;
   - Eye of Jace sacrifices itself at 7+;
   - Eyes Everywhere lets its holder pay {5}{U} and exchange it away (see Anti-synergy).
7. **Win plan primary: "River ... finishes a weakened player in combat behind Swiftfoot Boots/Champion's Helm."** Hexproof stops targeting only; it gives no evasion. River has no evasion, and the deck hands opponents blockers:
   - Geist of the Archives (0/4);
   - Dowsing Dagger's two 0/2 Plants;
   - Swan Song's 2/2 flying Bird;
   - Essence Anchor's Zombies;
   - Vow of Flight, which grows an opponent's creature to +2/+2 and still lets it block.

   The commander-damage alternate has the same problem.
8. **Checklist: "A good draw ... can finish around turn 8."** One gift per turn from turn 4 gives 1+2+3+4+5 = 15 triggers by the end of the turn-8 cycle. That needs 5 gifts out by turn 8, from 9 gift permanents and 5 outright give-aways: a rare draw. A turn-8 finish also needs an amplifier, such as Torbran (+2 a hit) or Curse of Bloodletting. Turn 10 is the good-draw case, not the median. With a gift every other turn starting on turn 5, you reach about 12 triggers by turn 10 and about 16 by turn 11.
9. **packageWhy, Give-aways: "Bazaar Trader repeats every turn, so one copy of it carries the route."** Bazaar Trader can repeat, but each tap needs a fresh artifact or creature gift. There are 4 in the deck: Eye of Jace, Geist, Essence Anchor and Palantír. Each one given away is gone, so the route is capped by how many of those four you draw. It also needs a turn to lose summoning sickness.
10. **Engine role label: "Give-aways (outright donate effects)" lists Puca's Mischief and Role Reversal.** Both are exchanges. Puca's Mischief says "you may exchange ... with equal or lesser mana value". Role Reversal needs "two target permanents that share a permanent type". The signature section already lists both as conditional, so fix the label to "outright give-aways and exchanges".
11. **Engine role: "Mandatory single-card triggers" lists Magmatic Hellkite and Field of Ruin as if they were unconditional.** Each needs an opponent's nonbasic land to target, and the signature section lists both as conditional. Neither is a trigger in the case of Field of Ruin: it is an activated ability.
12. **packageWhy, Spoilers boosters: "one amplifier by about turn 7 (~70% with 9)."** Only 4 of the 9 boosters amplify damage: Torbran, Tomik, Fated Firepower and Curse of Bloodletting. That gives 46% to see one by turn 7 (14 cards seen). Counting Paradox Haze and Strionic Resonator as multipliers makes 6, for 61%. The figure of 76% for "any of the 9" includes Ingenious Mastery, Magmatic Hellkite and Crackle, which are not amplifiers.
13. **packageWhy, Aikido: "~75% with 9 in 12 cards."** Hypergeometric over 99 cards gives 70%. The 9-card gift package figure ("about 70%") is right.
14. **Curse of Bloodletting / "Curse of Bloodletting x2 on one player."** The ruling: "If multiple effects modify how damage will be dealt to the enchanted player, that player chooses the order." With Torbran, Tomik or Fated Firepower out, the cursed opponent doubles first and adds after. A power-P hit with Torbran comes to 2P+2, not 2P+4.
15. **The Ozolith: "Keeps the clock through any removal" (note).** The counters come back only if The Ozolith itself is still on the battlefield, River is recast before your combat (with commander tax), and you target her at the beginning of combat ("you may move all counters ... onto target creature"). It does nothing if River's counters are removed while she stays. The checklist already says so; the note overstates. A wipe that also destroys artifacts can take The Ozolith with her.
16. **Lulu, Stern Guardian: "Whenever an opponent attacks you, stun one attacker."** The text is accurate: "choose target creature attacking you. Put a stun counter". But the stun counter only stops that creature's *next untap*. It does not remove it from this combat, so the damage still lands. It is a light deterrent, not a blocker.

## Confirmed (brief)

- **River Song** text: the nth Spoilers trigger deals n+2 while she keeps her counters (counter first, then damage). Meet in Reverse applies to every draw.
- **Gift permanents:** mandatory upkeep or end-step scry/surveil on every one: Eye of Jace, Search for Azcanta, Think Tank, Mystic Redaction, Geist, Essence Anchor, Netherese Puzzle-Ward (one scry event = one trigger), Eyes Everywhere and Palantír.
  - Palantír's "scry 2" is mandatory, and only the draw-or-mill choice is optional. `deck_check`'s "optional for the opponent" flag does not remove its Spoilers trigger, so it stays counted.
  - Eye of Jace's self-sacrifice deals 2 to its controller's opponents, you included.
  - Mystic Redaction mills you 2 from the top.
  - Geist of the Archives has defender.
  - Bazaar Trader moves artifacts, creatures and lands only.
- **Give-aways:** Donate, Harmless Offering, Coveted Falcon and Rules of Acquisition are outright give-aways. Coveted Falcon's attack trigger is mandatory when it has a legal target. Rules of Acquisition draws three "if they do".
- **Boosters:** Torbran (River is red; combat and Spoilers +2), Tomik (noncombat +1), Fated Firepower (flash, +fire counters), Strionic Resonator and Return the Favor (copy the Spoilers trigger) and Crackle with Power (X=2 is 8 mana, 10 to each of two targets).
- **Protection:** Swiftfoot Boots (hexproof, not shroud), Champion's Helm (legendary gives hexproof), and Slip Out the Back (counter then phase out; River misses triggers while phased).
- **Goad and deterrence:** Propaganda, Red Death, Jeering Homunculus ("you may", your choice), Bloodthirsty Blade, Disrupt Decorum ("creatures cast after are not goaded"), Curse of Verbosity, Curse of Opulence, Vow of Flight.
- **Retaliation and interaction:**
  - Aetherize returns *all* attackers, not only those attacking you.
  - Command of Unsummoning: only in declare attackers, and only if you were attacked.
  - Illusionist's Gambit: declare blockers, opponent's turn only.
  - An Offer You Can't Refuse, Arcane Denial ("may draw up to two"), Swan Song, Return the Favor.
  - Into the Roil: returns a gift to its owner, which is you.
  - Chaos Warp: the owner shuffles.
  - Prismari Command.
- **Card advantage and utility lands:** Impulse, Anticipate, Stock Up, Prophetic Bolt, Struggle for Project Purity, Kami, Wan Shi Tong (flash), Rivendell, Castle Vantress, Mikokoro, Otawara (1 cheaper per legendary creature, so more than {1} with Lulu, Red Death, Torbran, Tomik, Kami or Wan Shi Tong out) and Field of Ruin ("Each player searches", which shuffles you).
- **Mana:** Ornithopter of Paradise, Generous Plunderer (the opponent gets a tapped Treasure), Patron of the Arts, Dowsing Dagger.
- **After a wipe:** the deck has no creature wipe of its own. Phasing covers destroy, exile, -X/-X, sacrifice and damage wipes. `deck_check`'s line "no phasing in the deck" is a tool false negative: Slip Out the Back and March of Swirling Mist both phase out.
- **Profile:**
  - No mana rocks (Strionic Resonator, The Ozolith, Palantír and Eye of Jace make no mana): met.
  - No tutors: met.
  - Land destruction is one-shot only (Magmatic Hellkite, Field of Ruin; no Crucible loop): met.
  - Target win turn 7-8: MISSED. The deck targets turn 10, and the player accepted a slower win if it is on purpose. On the arithmetic above, turn 10 is itself the good-draw case.
  - Consistency mana base with no fetches: met.
  - Archidekt export: not verifiable from the deck file.

## Recount

**Opponent-action verbs** (can they decline?):

| Card | Verb | Decline? |
|---|---|---|
| Eye of Jace, Think Tank, Essence Anchor, Search for Azcanta | "surveil 1" (upkeep) | No, but they can remove the card; Azcanta "may transform" at 7+ |
| Geist, Eyes Everywhere, Mystic Redaction | "scry 1" (upkeep) | No |
| Netherese Puzzle-Ward | "roll a d4. Scry X" | No |
| Palantír of Orthanc | "scry 2" (end step); "target opponent may have you draw" | Scry: no. Draw/mill: yes |
| Ingenious Mastery | "they scry 2" | No |
| Magmatic Hellkite | "Its controller searches" | No (needs a nonbasic land) |
| Field of Ruin | "Each player searches" | No (needs a nonbasic land) |
| Donate / Harmless Offering / Coveted Falcon / Rules of Acquisition / Bazaar Trader | "gains control" | No |
| Puca's Mischief | "you may exchange" | Your choice; needs a lower-MV target |
| Role Reversal / Eyes Everywhere ability | "Exchange control" | Needs a target |
| Red Death | "That player draws a card" | No |
| Struggle (Brotherhood), Kami, Mikokoro | "draws" | No |
| Propaganda | "unless their controller pays {2}" | Yes, by paying |
| Goad (Red Death, Homunculus, Blade, Decorum) | "attacks each combat if able and attacks a player other than you if able" | No, but they pick the other player |
| Curses of Verbosity / Opulence / Bloodletting | depend on others choosing to attack | Yes, fully optional |
| Wan Shi Tong; opponent fetches and tutors | "searches" by their choice | Yes; correctly not counted |

**Signature enablers:**
- **Works alone:** 1 (Ingenious Mastery). Correct.
- **Outright give-aways:** 5 unique.
  - Route 1: Donate, Harmless Offering, Coveted Falcon, Rules of Acquisition (4).
  - Route 2: Bazaar Trader (1), limited to artifacts and creatures.

  No card is counted twice between the give-away lists.
- **Gift permanents:** 9. All are mandatory, Palantír included.
  - Route 2's 4 (Eye of Jace, Geist, Essence Anchor, Palantír) are a subset of route 1's 9. That is fine for alternative routes, but don't add the two routes' percentages together.
- **Conditional, correctly listed:** Magmatic Hellkite, Field of Ruin, Puca's Mischief and Role Reversal. Eyes Everywhere's own exchange is correctly uncounted. Wan Shi Tong is a payoff, not an enabler.
- **Package vs. role mismatch:** the "Give-aways 7" package holds 5 outright cards and 2 exchanges, which is fine as a package. The engine role label calls all 7 "outright", which is wrong (corrected #10).
- **Chance by turn 5 (12 cards seen):**
  - Gift plus outright give-away: 33%.
  - Anything that fires the signature: 37% (`deck_check`).
  - The record's `byTurn: 5` sits far below the 80% target. The checklist's "about 1-in-3" is honest.

## Attribute coverage (intel/aikido)

1. **Non-threatening presence: weakly covered.** The engine damages each opponent on every one of their upkeeps, with growing numbers, and the plan aims River at commander damage. Magmatic Hellkite (a 4/5 flier that destroys a land) and Torbran read as threats. The gifts are "presents" that cost the receiver life. Expect the table to name River as the threat by the time she reaches 6-8 power, around turns 6-7. Coveted Falcon dumps several gifts on ONE player, which points that player at you.
2. **Disincentive to attack: covered, but thin.**
   - Propaganda is the only tax effect.
   - Goad redirects attackers: Red Death, Homunculus, Blade, Disrupt Decorum.
   - Vow of Flight covers one creature.
   - Curses of Verbosity and Opulence give attackers a reason to go elsewhere.
   - Lulu's stun applies after the fact.
   - Blockers are few, because the best one (Geist) is meant to be given away.
3. **Retaliation: covered as defense and redirection, not as punishment.**
   - Aetherize, Command of Unsummoning and Illusionist's Gambit blunt or redirect an attack.
   - Deflecting Swat and Return the Favor redirect spells.
   - Nothing punishes the attacker in life or cards. Lulu's stun comes closest.
4. **Reason to keep you around: covered by Struggle, Kami, Mikokoro, Red Death, Arcane Denial and the Treasure gifts.** The gift permanents do *not* cover it (struck #4).

## Anti-synergy (with River's text and the plan)

- **Eyes Everywhere, gifted:** its holder can pay {5}{U} at sorcery speed to "Exchange control of this enchantment and target nonland permanent". That target can be River Song or another of your permanents. Opponents can get blue mana from the Treasures this deck hands out. River under an opponent's control triggers on *your* scries: Rivendell, Castle Vantress, Field of Ruin's search. Hexproof from Swiftfoot Boots or Champion's Helm prevents it. The card note does not mention this.
- **Field of Ruin and Chaos Warp:** both shuffle your library, which undoes your stacked bottom. Field of Ruin makes you search; Chaos Warp makes the owner shuffle, so it hits you when it targets your own permanent or one of your gifts. Both carry notes.
- **Surveil gifts while you hold them:** Eye of Jace, Think Tank, Search for Azcanta and Essence Anchor surveil the top card, which Meet in Reverse never draws. They give you no setup (corrected #3).
- **Gifted blockers:** Geist, Dowsing Dagger's Plants, Swan Song's Bird, Essence Anchor's Zombies and Vow of Flight's creature can all block River. They undercut the commander-damage alternate and the "combat finish".
- **Gifted Mystic Redaction:** it mills you 2 per discard by its holder. That is harmless while your library is deep, but it shrinks the library and eventually reaches your stacked bottom.
- **Gifted Eye of Jace:** it deals 2 to you when it sacrifices itself.
- **Curse of Bloodletting with additive amplifiers:** the cursed player picks the order and minimizes the damage (corrected #14).
- **Phasing protection** (Slip Out the Back, March of Swirling Mist): River misses every Spoilers trigger while phased out. The deck notes this.
- **Paradox Haze:** it also doubles the enchanted opponent's *own* upkeep triggers, not only your gifts.

## Re-pick suggestions

- **Eyes Everywhere:** the claim it is in the deck for (its upkeep scry) holds. Keep it, and add a note: give it only to a player who can't make {5}{U}, and keep hexproof on River once it is gifted. Possible swap: **Central Elevator // Promising Stairs**. Promising Stairs has a mandatory "At the beginning of your upkeep, surveil 1". If the opponent unlocks Central Elevator, they *search*, which is another trigger. It has no built-in exchange. Verify the Room rules for gifting before adopting it.
- **Win turn 7-8 (profile miss):** the smallest change is a third repeatable route.
  - Swap a slower booster (Crackle with Power at 8 mana, or Magmatic Hellkite) for a cheap ramp piece so the first gift lands on turn 4.
  - Or swap one retaliation spell for a second outright give-away.

  Let the player choose. Also restate the target as "turn 10 on good draws, turn 11-12 median".
- **Spoilers boosters:** if the package's reason is "one amplifier by turn 7", it needs 2-3 more true amplifiers (Solphim, Twinflame Tyrant and Fiery Emancipation are in `considered`). Otherwise rewrite the reason to "one-shots plus amplifiers" and drop the 70% figure.
- **Deflecting Swat, March of Swirling Mist, Paradox Haze, Ingenious Mastery, Lulu, The Ozolith, Curse of Bloodletting:** keep all of them and rewrite their notes as above.
- **Turn-2 checklist line and "first gift turn 4":** no card change. Rewrite as "turn 2: Bazaar Trader, Red Death, Eye of Jace; first gift on turn 4 only with Eye of Jace or Bazaar Trader, otherwise turn 5".
