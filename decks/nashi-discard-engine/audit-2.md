# Second claims audit: Nashi, discard engine

Run 2026-12-16 by a fresh agent that had not seen the build. It covers the final list, with priority on the five cards the first audit never saw. Every card in the 99, and every card in the considered list, was looked up. Findings were written before the first audit was opened. See the comparison at the end.

Result: 3 claims struck, 17 corrected. No card is illegal, and no card has to leave because of a false claim.

## Struck

**S1. History, "Deck created".** "With Faith of the Devoted or Monument to Endurance out, each discard costs each opponent 2 to 3 life."
False for Monument: "Whenever you discard a card, choose one that hasn't been chosen this turn", and only one of its three modes drains.
Replace with: "With Faith of the Devoted out, each discard can cost each opponent 2 life for {1}. Monument to Endurance adds 3 life once per turn."

**S2. Synergy points, third line.** "Once a payoff is out, a discard is never only a loss."
False. Faith and Drake Haven do nothing unless you "pay {1}". Dying to Serve "triggers only once each turn". A fourth discard in a turn gets nothing from Monument.
Replace with: "With a payoff out, most discards pay: a flier, a Zombie, a drain, or a card you can still play with Moonstone. Faith and Drake Haven need {1} each time, and Monument and Dying to Serve run out within a turn."

**S3. Games entry.** "Feast of Sanity was drawn turn 5."
It was never drawn. Nashi milled it on turn 5 and took it. It was later discarded to Scuttletide on turn 9.
Replace with: "Nashi took Feast of Sanity on turn 5. It was never cast, and was discarded to Scuttletide on turn 9."

## Corrected

**C1. Card note, Teferi's Veil.** "Protection at no mana: Nashi phases out at end of combat."
True only on a turn Nashi attacks: "Whenever a creature you control attacks, it phases out at end of combat." There is no cover on the turn Nashi is cast or recast, on a turn Nashi stays home, or before combat ends. The ruling adds that creatures dealt lethal damage in combat aren't saved. The note also leaves out that the Veil switches off your other attackers.
Replace with: "Protects Nashi on opponents' turns, but only after Nashi attacks. No cover on the turn Nashi is cast, or during your own combat. Attached Auras and Equipment phase out too, so an enchantment wipe on an opponent's turn misses them. Every other attacker leaves too, until your next untap: keep Bloodletter, Archfiend, Moonstone, Tinybones and The Raven Man home if you need them after combat."

**C2. Checklist, "What wrecks this deck".** "With the Veil out, save your counterspells for enchantment wipes instead of removal aimed at Nashi."
Too broad, for the reason in C1.
Replace with: "With the Veil out and Nashi phased out, save your counterspells for enchantment wipes. On your own turn, and on the turn Nashi is cast, removal still works."

**C3. Checklist, Veil casting order.** "Cast Auras on Nashi and Gray Merchant before combat... The Meathook Massacre is better after combat."
All true, but it misses the most expensive mistake. If Bloodletter attacks, it phases out too, and discards in your second main phase are no longer doubled. A phased-out Nashi costs Gray Merchant only one {B}, plus any black Aura attached.
Add: "Keep Bloodletter home with the Veil out, or drain before combat ends. After combat, The Meathook Massacre also gets no drain from the creatures it missed."

**C4. Card note and swap reason, Rona.** "Untaps whenever you cast a legendary spell, on any turn."
The card allows it, but nothing in this deck does it. None of the 13 other legendary spells in the 99 has flash, and neither does Nashi.
Replace with: "Untaps whenever you cast a legendary spell: 13 others in the deck, plus Nashi, all on your own turn. On opponents' turns Rona gives one discard."

**C5. Checklist, "Tap Rona before you cast a legendary spell".**
Good advice, but not the only way. The untap is a trigger, and a ruling says it resolves before the spell. You can cast first, then tap Rona while the trigger waits.
Replace with: "Tap Rona before you cast a legendary spell, or in response to the untap trigger. Legendary lands don't untap Rona. The turn Rona arrives, an untap does nothing."

**C6. Checklist, the recast rule.** "Recasting Nashi costs {2} more each time... Cast Nashi last that turn, unless the cast would untap a tapped Rona."
The tax counts only casts from the command zone. Nashi bounced by Otawara costs {U}{B}, as on turn 7 of the goldfish. "Last" is also wrong in four more cases: you want to put an Aura on Nashi; you are about to play Rivendell or Barad-dûr, which enter untapped only with a legendary creature; or you are about to channel Otawara or Takenuma, which cost {1} less for each one.
Replace with: "**Recasting Nashi** costs {2} more for each earlier cast from the command zone. From your hand it costs {U}{B}. Nashi can't attack that turn. With payoffs out and cards in hand, leave Nashi and spend the mana on discards. If you do recast, discard Smoke Shroud first, and cast Nashi before Auras, Rivendell, Barad-dûr or a channel."

**C7. Checklist, creature wipes.** "Nashi, the Auras on Nashi and the tokens go. Your other enchantments stay."
Hour of Reckoning says "destroy all nontoken creatures", and the goldfish's tokens survived it. Grim Guardian is an enchantment and a creature, so it dies. So does Overlord once it is a creature. Animate Dead and Necromancy go with the creature they hold.
Replace with: "Nashi, the Auras on Nashi, Page, Rona and usually the tokens go (Hour of Reckoning spares tokens). Grim Guardian, a full Overlord, and Animate Dead or Necromancy with a creature go too. Other enchantments stay."

**C8. Checklist, which counterspell stops which wipe.** "All three stop an enchantment-wipe sorcery."
True, and true of an instant such as Back to Nature, but incomplete.
Add: "Bane of Progress is a creature: only Arcane Denial counters it. Nevinyrral's Disk and Oblivion Stone are artifacts: Arcane Denial or An Offer You Can't Refuse, and only while they are being cast. Once they are on the battlefield, no counterspell here stops them."

**C9. Card note, Arcane Denial.** "Counters any spell, creature spells included."
It can't stop abilities, as the swap entry says but the card note doesn't. Uncounterable spells such as Supreme Verdict also get through.
Add: "Not abilities, and not a spell that can't be countered. Otawara or the Veil is the answer there."

**C10. Win plan, afterWipe.** It lists Unfulfilled Desires, Zombie Infestation and Compulsion as outlets that survive, and leaves out Scuttletide and Geier Reach Sanitarium. It also counts Wound Reflection as drain, but that only repeats life already lost.
Replace the list with: "Faith of the Devoted, Monument to Endurance, Feast of Sanity and Sanctum of Stone Fangs keep draining and Wound Reflection doubles them. Unfulfilled Desires, Scuttletide, Zombie Infestation, Compulsion and Geier Reach Sanitarium keep discarding."

**C11. Synergy points, first line.** "A 2-power hit finds about 1.2 cards."
Stale. 64 of 99 gives 2 x 64/99 = 1.29. notes.md already says 1.3.
Replace "1.2" with "1.3".

**C12. Creeping Peeper, in the considered list and notes.md.** "Its mana only casts enchantments."
The card also lets it "unlock a door", and Dim Oubliette is a door in this deck. The conclusion stands: it can't pay for outlets or payoffs.
Replace with: "Its mana casts enchantments or unlocks Dim Oubliette, but can't pay for outlets or payoffs."

**C13. Card note, Search for Azcanta.** "The land also digs for a noncreature card."
The card says "noncreature, nonland card".

**C14. Card note, Tinybones.** "Entering makes each opponent discard a card once."
Incomplete. Those discards trigger Tinybones itself.
Replace with: "Entering makes each opponent discard, which is 3 damage to each opponent at a full table if all three have a card."

**C15. Card note, Page, Loose Leaf.** It leaves out what went wrong in the goldfish.
Add: "It is a creature: it can't tap the turn it is cast, and it dies to creature wipes. Its colorless mana can't cast the {U} Auras."

**C16. Games entry, misplays and estimate.** "Two misplays with Page" is incomplete, and "could have won a turn earlier" can be firmer. See the goldfish section for both.

**C17. Considered list, Court of Ambition.** "Each opponent loses 3 life unless they discard a card."
You become the monarch when it enters, and then it is 6 life unless they discard two cards.
Replace with: "Each opponent loses 3 life unless they discard, or 6 unless they discard two while you are the monarch."

Small wording fixes: Takenuma returns the creature to your **hand**. Gray Merchant counts black symbols in **mana costs**, and a locked Room door doesn't count.

## The five new cards

**Sanctum of Stone Fangs, for Bone Miser: the claims hold.** One drain on each of your turns, found by Nashi, and it untaps Rona. X does stay 1: the Shapeshifter tokens are every creature type, and Shrine is an enchantment type. It is slow: about 8 life per opponent if cast on turn 2 and the game ends on turn 10, 1 or 2 if cast late. The swap cost a free discard payoff that needed no mana, and a Zombie body for The Scarab God. The reason for cutting Bone Miser checks out: each activation sees about 1.5 cards, and 37% lands return enough {B}{B} to keep going.

**Page, Loose Leaf, for Creeping Peeper: true, but weak.** Nashi finds it, its mana pays for discards, and it untaps Rona. The swap cost blue mana in a deck with 20 or so blue enchantments. With Grandeur unusable, Page is a 0/2 that taps for {C}.

**Rona, for Lazotep Chancellor: the best of the five.** A free discard every turn, found by Nashi, and 13 other legendary spells plus Nashi untap it. It dropped Bloodletter into the graveyard on turn 4 of the goldfish, which set up the kill. C4 and C5 fix the wording. The swap cost a growing Zombie Army.

**Teferi's Veil, for Revenge of Ravens: useful, but oversold.** It doesn't conflict with Nashi. Combat damage comes before "end of combat", so Nashi's trigger, Security Bypass and Sleeper's Robe all resolve first. What it does to the rest:

| Card | With the Veil out |
|---|---|
| Nashi and attached Auras | Safe on opponents' turns, enchantment wipes included |
| Sword of the Animist, Bitterthorn | The land search is an attack trigger, so it works. The Equipment leaves with the creature, so it can't be moved after combat |
| Bloodletter | If it attacks, no doubling after combat |
| Archfiend, Moonstone, Tinybones | If they attack, their triggers are off after combat and on opponents' turns |
| The Raven Man | If he attacks, no Bird at any end step until your next turn |
| Rona, Vohar, The Scarab God | If they attack, no activations on opponents' turns |
| Drakes, Zombies, Crabs, Germ | Tokens come back, by current rulings, and dodge wipes. None can block |
| The Scarab God's upkeep drain | Unaffected: Zombies return before your upkeep |
| Security Bypass | Unaffected |
| Gray Merchant | Attackers don't count for devotion after combat |

The swap cost the only pillowfort card that drained attackers. The Veil also leaves you with no attackers to block, so it leans on the three pillowfort cards that remain.

**Arcane Denial, for Vanishing (and before it, Counterspell): the claims hold.** It is the only counterspell here that stops a creature spell, so it restores what the Counterspell swap gave up. It is easier to cast than Counterspell and replaces itself. Costs not recorded: none beyond abilities and uncounterable spells (C9). The opponent "may draw up to two cards", so it can leave them a card ahead.

## The goldfish entry

**Facts that match the log:** Loran on Sol Ring (turn 3), Terminate answered by Otawara (turn 6), Hour of Reckoning (turn 8), six hits for 3, ten cards taken, one discard to hand size (Vohar, turn 5, with Faith paid from Tolaria), Faith on turn 4, Monument on 6, Scuttletide on 7, Bloodletter discarded by Rona on turn 4, seven unused lands on turn 10. Otawara's cost was legal at {U}: Nashi, Rona and Page were all in play. Nashi's recast on turn 9 used the right amount, four mana, though one came from Page.

**Page:** both misplays are confirmed. Page's mana on turn 6 paid for one Faith trigger (2 life each) that wasn't legal. Page's mana on turns 9 and 10 wasn't legal either, because Page should have died. The turn 10 kill stands without any of it.

**Drain to each opponent:**

| Turn | Sources | That turn | Total |
|---|---|---|---|
| 5 | Faith 2 | 2 | 2 |
| 6 | Faith 2 (Page's illegal mana), Monument 3 | 5 | 7 |
| 7 | Faith 2, Monument 3 | 5 | 12 |
| 8 | Faith 4, Monument 3, Grim Guardian 2 | 9 | 21 |
| 9 | Faith 4, Monument 3 | 7 | 28 |
| 10 | Faith 2 and Monument 3, doubled | 10 | 38 |

Nashi's six hits add 18 combat damage, split between opponents.

Assumptions: three opponents at 40 life with no life gain or other damage. Faith payments come from which mana was tapped. Monument's trigger isn't optional, so where the log shows neither a drawn card nor a Treasure for a discard, the drain mode was chosen. On turn 6 that was Otawara's discard.

**Was the turn 9 line legal and lethal? Yes.**
- Mana, without Page: nine untapped lands (Minas Morgul and the fetched Swamp enter tapped) plus the Treasure from turn 8, so 10.
- Necromancy on Bloodletter costs 3, leaving 7. Bloodletter had been in the graveyard since turn 4, and cast in your main phase it stays.
- Hand to discard: Feast of Sanity, Unfulfilled Desires, The Meathook Massacre, The Scarab God. Minas Morgul is the land drop.
- Each discard costs {1} for Scuttletide and {1} for Faith. Monument gives 1 mana back once, so 8 mana pays for four discards.
- Drain: 4 x 2 x 2 = 16 from Faith, plus 3 x 2 = 6 from Monument. **22 to each opponent.**
- Before that turn each opponent had lost 21, or 19 without the illegal turn 6 payment. They stood at 19 to 21, so 22 kills all three without counting Nashi's 15 combat damage.

If Otawara's Monument trigger was in fact missed, they stood at 24 and the line also needs each opponent to have taken one Nashi hit.

**What the entry missed:**
1. **Turn 8 was the bigger chance.** Nashi's hit put Animate Dead in hand with Bloodletter already in the graveyard. Animate Dead (2) on Bloodletter instead of Grim Guardian and The Scarab God leaves 7 mana plus a Treasure: four discards and Monument for 22 each, not 9. That leaves every opponent at 6 (8 without Page's illegal turn 6 mana) before combat damage. Turn 9 finishes even after Hour of Reckoning.
2. **Rona was never tapped on turn 5.** A free discard was skipped.
3. **Turn 7 wasted an untap.** Nashi was cast while Rona was still untapped. Tapping first would have given a third discard that turn.
4. **Turn 10's Necromancy came after Nashi's attack.** Cast before combat, it would have doubled that hit to 6.

Suggested replacement for the estimate: "Necromancy on Bloodletter on turn 9, with no Nashi recast and no Unfulfilled Desires, drains 22 each from at most 21 life: a turn 9 win. Animate Dead on Bloodletter on turn 8 was stronger still."

This game was played on the list with Vanishing, before Arcane Denial came in. notes.md should say so.

## Counts

- **99 cards plus the commander.** Lands 37, mana 8, card advantage 6, interaction 15, plan 33. Matches the recorded structure.
- **The export matches the deck file**, card for card, with the six cuts on the maybeboard.
- **Nashi can take 64 of 99**, as notes.md says. The 35 it can't: 25 nonlegendary lands, three counterspells, Sol Ring, Monument, Bloodletter, Leech, Gray Merchant, Wonder and Archfiend. The checklist's list is complete.
- **Evasion by turn 3: 14 sources, none counted twice, 79.9% in 10 cards.** Wonder and Minas Morgul are correctly conditional. Two are softer: Cover of Darkness and Sleeper's Robe give fear, not "can't be blocked", and so does Shizo. With menace, stopping Nashi then takes two black or artifact blockers.
- **Nashi on turn 2 and castable evasion on turn 3:** my own simulation on the final list gives 66%, and 71% with one free mulligan of hands with 0-1 or 6-7 lands. That supports the recorded 65% and 72%.
- **Slot sizes match their reasons.** Two labels are loose: Sanctum of Stone Fangs sits under "Doublers and finishers" but is a steady drain, and Teferi's Veil and Arcane Denial are in no engine role. A "Protection" role would fit them.

## Opponent decisions

| Card | The verb | Can they decline? |
|---|---|---|
| Nashi | "deals combat damage to a player" | Only by blocking or removing Nashi |
| Cover, Robe, Shizo | "can't be blocked except by artifact creatures and/or black creatures" | Only with the right blockers |
| Propaganda, Collective Restraint | "can't attack you unless their controller pays" | They can pay |
| No Mercy | "Whenever a creature deals damage to you, destroy it" | Not after the damage |
| Tinybones, The Raven Man | "each opponent discards a card" | No |
| Geier Reach Sanitarium | "Each player draws a card, then discards a card" | No |
| Arcane Denial | "may draw up to two cards" | Yes, but that only helps you |
| Swan Song, An Offer | "creates" | No |

No win piece depends on an opponent's choice.

## Win plan

**It survives the deck's own wipes.** Archfiend hits only opponents. The Meathook Massacre kills creatures, and Faith or Monument with any enchantment outlet carries on.

**It is badly exposed to an enchantment wipe.** What survives one is Monument (3 life a turn) with Rona, Vohar or Geier as outlets, plus Bloodletter, Gray Merchant and The Scarab God. That is a much slower game. The only prevention is three counterspells. The chance of seeing at least one in 15 cards (turn 8, no extra draws) is 39%, and the mana has to be up. The Arcane Denial swap kept that number at three where Vanishing had made it two. A phased-out Nashi now keeps its Auras through one.

## Bracket

- Game Changers: none.
- Two-card infinite combos: none found. Monument and Teval's Judgment each give one Treasure a turn, so neither loops with an outlet.
- Mass land denial: none. Extra turns: none.
- Tutors: none. Polluted Delta, Sword of the Animist and Bitterthorn search for lands only.

**Name to the table, not a violation:** Bloodletter, Wound Reflection and Gray Merchant. Those three alone give devotion 6: 12 life on resolution, then 24 at the end step, so 36 to each opponent. One more black symbol makes it 42. With Bloodletter and Wound Reflection both out, any 7 points of drain on your turn kills from 40. It isn't a loop, it costs 15 mana over several turns, and Nashi can find only Wound Reflection.

## Profile

| Item | Result | Reason |
|---|---|---|
| No plain mana rocks | Met | Sol Ring is exempt. Page and H.E.R.B.I.E. are creatures, and Sword and Bitterthorn are Equipment. Page meets the letter only: the profile prefers "a cheap creature that adds board or card advantage", and Page adds neither |
| Target win turn 7-8 | **Missed** | The plan says 10, and the one goldfish won on 10. That game could have won on 9. notes.md says two ramp pieces, or fewer pillowfort cards, don't move the median |
| Generic tutors avoided | Met | Land searches only |
| Land destruction loop (by hand) | Met | No card in the deck destroys a land |
| Multi-card loops that need a board (by hand) | Met | No loop found. Bloodletter, Wound Reflection and Gray Merchant are a burst, not a loop. The player cut Bone Miser for a similar near-kill, so ask about this one too |
| Mana profile: consistency | Met | Untapped duals first. Only Minas Morgul always enters tapped, and lasting evasion is its reason |
| Export format: archidekt | Met | The file exists and matches the deck |

## Weakest cards

1. **Page, Loose Leaf.** One colorless mana from a 0/2 that can't tap the turn it lands and dies to every creature wipe. It can't help cast a {U} Aura on turn 3.
2. **Compulsion.** {1}{U} for each discard, or three mana with Faith. Every other outlet is cheaper: Scuttletide and Unfulfilled Desires cost {1}, and Rona, Vohar and Zombie Infestation cost nothing.
3. **Feast of Sanity.** Four mana for 1 damage to one target per discard, where Faith takes 2 from each opponent for three mana. In the goldfish the player held it four turns and then discarded it.

Teferi's Veil is next. It does nothing on a turn Nashi doesn't attack, and the new recast rule often leaves Nashi in the command zone.

## Confirmed

- Every evasion, removal, pillowfort and land note not listed above matches its card text.
- Bloodletter plus Wound Reflection: 7 becomes 14, then 28 more at the end step, 42 in all.
- Hand-size discards trigger the payoffs, can be paid for, and come too late for The Raven Man and Wound Reflection.
- "Hold Necromancy or Animate Dead for Bloodletter" is legal and sound. Nashi can't take Bloodletter, so a mill leaves it in the graveyard. Necromancy must be cast in your own main phase, or it is sacrificed at cleanup.
- Overlord cast for impending on turn 3 first attacks on turn 7.
- The Scarab God's Zombie list is complete. Rona, Page and the Crabs aren't Zombies.
- Wizard covers Nashi, Rona, Vohar and The Raven Man.
- Otawara returns Nashi to hand in response to a wipe, and the Auras go to the graveyard.

## Not verified

- The win turn simulation (median 10 or 11, and the ramp tests). No script or data is in the folder, and it predates Teferi's Veil and Arcane Denial.
- Two-card infinites were checked from card text, not against Commander Spellbook.
- The goldfish log has no life totals, so the drain table is a reconstruction.

## Compared with the first audit

**Still open from the first audit:**
- S1 here was its S2. The win plan was fixed, the "Deck created" history entry was not.
- S2 here was its C8. The added "once a payoff is out" wasn't enough.
- C14: it already said Tinybones' entry triggers itself. The note wasn't changed.
- C17 was its C12. The rewrite left out the monarch half.
- C10: it already listed more outlets that survive a wipe.
- `claimsAudit.notes` in the deck file still says three swaps were unaudited. There were five.

**New:** S3, C1 to C9, C11 to C13, C15 and C16, and the turn 8 line. Nothing in the first audit is contradicted.
