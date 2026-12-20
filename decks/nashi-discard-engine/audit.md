# Claims audit: Nashi discard engine

December 15, 2026. Fresh agent that had not seen the build. Every card text was fetched with `card_lookup`; rulings were fetched where timing matters. Nashi, Cover of Darkness, Moonstone, Teval's Judgment, Tinybones, Dying to Serve and Zombie Infestation have no published rulings, so those verdicts rest on card text.

## Struck (false)

**S1. Gray Merchant note: "most of your enchantments count."** Only 19 of the 41 enchantments have {B} in their cost; 22 are blue only, including 11 of the 12 evasion Auras. Devotion counts "each {B} in the mana costs of permanents you control". Replace with: "Drains for your black devotion. About half of your enchantments (19 of 41) count; the evasion Auras are blue, except Sleeper's Robe, and don't." "For the same drain" should be "for a drain equal to your devotion at that moment".

**S2. winPlan.primary and the 'Deck created' history entry: "With Faith of the Devoted or Monument to Endurance out, each discard costs each opponent 2 to 3 life."** False for Monument: "choose one that hasn't been chosen this turn". Only one discard per turn drains 3, the next two draw a card and make a Treasure, and the ruling says a fourth trigger "is removed from the stack with no effect". Faith also needs {1} per discard. Replace with: "With Faith of the Devoted out, each discard can cost each opponent 2 life for {1}. Monument to Endurance adds 3 life once per turn, on any player's turn."

**S3. The Scarab God: "Drains each opponent 1 per Zombie every upkeep" (note) and "drains 1 per Zombie each upkeep" (winPlan.backup).** The text is "At the beginning of **your** upkeep". At a four-player table that is one drain a round, not four. Replace with "on your upkeep".

**S4. considered, Syr Konrad: "Pays for creature cards only, and the deck has few."** Konrad also triggers "whenever another creature dies", which includes tokens and opponents' creatures. The deck has 16 creature cards in the 99. Replace with: "Five mana. Pays for creature cards and dying creatures, but not for the enchantments and lands this deck mostly discards."

## Corrected (overstated or incomplete)

**C1. Zombie Infestation: "Each card triggers the payoffs separately."** True for Faith, Monument, Drake Haven, Feast of Sanity, Bone Miser, Lazotep Chancellor, Archfiend and Moonstone. Not for Tinybones ("one or more cards": 1 damage for the pair), Dying to Serve ("one or more", once each turn) or The Raven Man (once per end step). Add: "except Tinybones, Dying to Serve and The Raven Man, which count the pair once."

**C2. Closing the game: "every spare card through Faith or Monument."** Monument drains once per turn (S2). Use: "every spare card through Faith, plus one Monument drain." Also worth adding: Bloodletter and Wound Reflection multiply together. On your turn a drain of X becomes 2X, then Wound Reflection's 2X is doubled to 4X: 6X in total.

**C3. "Over seven cards at end of turn is fine. Discarding to hand size triggers the payoffs" and "Wound Reflection works every turn."** The first is right (Drake Haven and Faith rulings: triggers go on the stack, players get priority, another cleanup step follows). But cleanup comes after the end step, so Wound Reflection misses that life loss: "If Wound Reflection's ability resolves, then an opponent loses life later in the same turn, that life loss is never counted." Bloodletter still doubles it, because it is still your turn. Change "It is too late for The Raven Man" to "It is too late for The Raven Man and Wound Reflection. With Wound Reflection out, discard before the end step." Cards discarded to hand size together also count once for Tinybones and Dying to Serve.

**C4. "Nashi can't take Monument to Endurance, Bone Miser, ... or Archfiend of Ifnir."** All eight named cards are correct, but five nonland cards are missing: Sol Ring, Creeping Peeper, Counterspell, Swan Song, An Offer You Can't Refuse. The counterspells matter most: the answers to an enchantment wipe must be drawn. Add them, plus "or any nonlegendary land".

**C5. "Nearly every outlet and payoff is an enchantment or a legend."** Outlets: 7 of 7. Discard payoffs: 7 of 11 (not Monument, Bone Miser, Lazotep Chancellor, Archfiend). Three of the six winPlan pieces (Monument, Bloodletter, Gray Merchant) can't be found. Use: "Every outlet and most payoffs (7 of 11) are enchantments or legends."

**C6. "The Scarab God counts every Zombie: ..."** The list leaves out the Zombie Druid from Teval's Judgment and the 4/4 Zombie copies The Scarab God makes. The rest is right. The Scarab God itself is a God, not a Zombie.

**C7. Creature wipes: "the noncreature enchantments stay. There is no protection for Nashi here."** The Auras on Nashi (12 of the 14 evasion sources) go to the graveyard with it, and a creature held by Animate Dead or Necromancy costs you that Aura too. The second sentence contradicts the Otawara item below it. Use: "Nashi, its Auras and the tokens go; your other enchantments stay. The only outs are Otawara and a counterspell."

**C8. "A discard is never only a loss."** Only with a payoff already on the battlefield. An outlet alone gives a Zombie, a Crab or a replacement card, and cleanup discards give nothing. Add "once a payoff is out".

**C9. Black Market Connections: "Skip modes when your life is low."** It says "choose one or more", so you can't skip all of them. The minimum is 1 life each turn. Add that.

**C10. Tinybones: "1 damage to each opponent whenever any player discards."** It is once per player per discard event ("one or more cards"). The upside is not mentioned: Geier Reach Sanitarium with Tinybones makes every player discard, so at a full table it deals 4 damage to each opponent for {2}. Tinybones' own entry triggers itself once per opponent who discards.

**C11. Teval's Judgment.** Right about Nashi, Moonstone and reanimation, but incomplete: one trigger per group of cards, three modes per turn, and only **your** graveyard. Reanimating from an opponent's graveyard doesn't trigger it.

**C12. considered, Court of Ambition: "attacks every hand each turn."** Opponents may decline: "loses 3 life **unless they discard** a card" (6 life or two cards if you are the monarch). It triggers on your upkeep. Use: "makes each opponent choose between life and cards on your upkeep".

**C13. Backup plan: "in the air once Wonder is in the graveyard."** Also needs an Island. The card note says so; the plan doesn't. Eight lands have the type (6 Island, Underground Sea, Watery Grave), and Polluted Delta, Sword of the Animist and Bitterthorn can fetch one. Drakes and Birds fly already.

**C14. Overlord of the Floodpits: "then becomes a 5/3 flier."** Cast for impending, it has four time counters and loses one at each of your end steps: cast on turn 3, it first attacks on turn 7. Add the delay.

**C15. Security Bypass.** "Can't be blocked while attacking alone" is right, but that works against the backup plan and against putting Sword of the Animist on a Drake or Zombie. If anything attacks with Nashi, it has only menace. Say so in the note.

**C16. winPlan.afterWipe.** True after The Meathook Massacre if a payoff and an outlet were already out (see "After a wipe"). It says nothing of enchantment wipes, which break it. Add: "An enchantment wipe ends it: only Monument, the creatures that aren't enchantments, Vohar, Geier Reach Sanitarium, cycling and channel remain."

**C17. Bone Miser: "Refunds every discard."** Correct but understated; see the chains under Bracket. The {B}{B} also disappears at the end of the step or phase, and can't pay for the same activation that discarded the land (ruling). The draw is not optional.

**C18. Cover of Darkness: "name Zombie ... or Rat."** Both work. Wizard also covers Nashi, plus Vohar, The Raven Man, Bone Miser and Lazotep Chancellor. It gives fear to opponents' creatures of that type too.

## Confirmed highlights

- All 14 evasion notes match their card text. Smoke Shroud returns for a recast Nashi (Ninja).
- Dragon Wings: cycling is a discard and triggers the payoffs once. No creature in the deck has mana value 6 or more; the highest is 5. An opponent's creature that you reanimate could meet it.
- The Raven Man: one Bird per end step, for any player's discard, and cleanup is too late.
- Bloodletter doubles only during your turn. Wound Reflection works at every end step.
- Polluted Cistern counts cards Nashi then takes, ignores discards, and also sees surveil and Takenuma's mill.
- Necromancy cast at instant speed loses the creature at the next cleanup step. Animate Dead works as described.
- Moonstone works on lands (using your land drop) and, at cleanup, lasts through your next turn. You still pay costs.
- Collective Restraint: {2} with Island and Swamp types, {0} with neither, cumulative with Propaganda. Urborg, Tomb of Yawgmoth supplies Swamp.
- Oubliette must target a creature, yours if it is the only one. Nowhere to Run turns off hexproof and ward. In Bolas's Clutches is the only lasting answer to a plain artifact or enchantment.
- All three counterspells stop an enchantment-wipe sorcery. Only Counterspell stops a creature that does it.
- Eleven unpumped Nashi hits for 21 commander damage: correct.

## Actions that depend on an opponent

| Card | Verb | Can they decline? |
|---|---|---|
| Nashi, Security Bypass, Sleeper's Robe | "deals combat damage to a player" / "an opponent" | Only by blocking. Unblockable: no. Flying or fear plus menace: needs two legal blockers |
| Propaganda, Collective Restraint | "can't attack you **unless** their controller **pays**" | Yes: pay, or attack someone else |
| Revenge of Ravens | "whenever a creature **attacks** you" | They can choose not to attack; once they attack, the life loss is forced |
| No Mercy | "whenever a creature **deals damage** to you" | They can choose not to attack; then it is forced |
| The Raven Man (tap), Tinybones (enters) | "each opponent **discards**" | No, unless the hand is empty. They choose the card |
| Geier Reach Sanitarium | "each player **draws** a card, then **discards**" | No. They get a card first |
| Counterspell, Swan Song, An Offer You Can't Refuse | "**counter** target ... spell" | No, but they must cast something |
| The Meathook Massacre (life gain) | "a creature an opponent controls **dies**" | Not a choice |

The self-discard payoffs need nothing from opponents.

**What the pillowfort stops.** Propaganda and Collective Restraint are the only two that prevent attacks, and only until the attacker pays: {2} each, {4} per creature together. Revenge of Ravens prevents nothing. No Mercy kills a creature after the damage, not if it is indestructible. None stops spells, drains, noncombat damage from noncreature sources, or attacks on others. The field orders say this correctly.

## Cards that work against Nashi or each other

- Security Bypass against any second attacker (C15).
- Wound Reflection and The Raven Man against discarding to hand size (C3).
- The Meathook Massacre kills Nashi and drops its Auras. No Mercy also destroys your own creature if it damages you (ruling); nothing here normally does.
- Moonstone's exile against Wonder, reanimation and Search for Azcanta. It is a "may", and the note warns of it. An exiled card you don't play is gone.
- Eaten by Piranhas makes the creature **black**, so it can block Nashi through fear (Sleeper's Robe, Cover of Darkness, Shizo). Witness Protection doesn't. Not mentioned in the file.
- Swan Song's Bird can block a flying Nashi, though menace asks for two blockers.
- Power on Nashi, which the plan says to avoid, still comes with 8 cards (+1 each: Aether Tunnel, Arcane Flight, Wingspan Stride, Smoke Shroud, Cartouche, Rousing Read, Sword, Bitterthorn) and Security Bypass's counters.
- Mandatory clauses: Nashi's mill, Bone Miser's draw, Monument's last unused mode (the draw, if it is left), Black Market Connections' minimum of one mode, Oubliette's target. The draws and the mill matter when the library is short.

## After a wipe

**The Meathook Massacre:** the claim holds. Faith, Monument, Feast and Wound Reflection stay, as do Unfulfilled Desires, Infestation and Compulsion. It needs both halves on the table beforehand, and runs on the cards in hand plus the draw step until Nashi is recast with a new evasion source. The creature payoffs (Bone Miser, Tinybones, Raven Man, Chancellor, Moonstone, Bloodletter, Grim Guardian, Leech) go. **Archfiend of Ifnir** touches only opponents' creatures.

**Enchantment wipes:** lose all outlets except Vohar, Geier, cycling and channel, all noncreature payoffs except Monument, the pillowfort, and Grim Guardian and Overlord. Animate Dead and Necromancy leave and their creatures are sacrificed. Opponents get back what the removal Auras, Oubliette and In Bolas's Clutches held.

## Counts

- Deck: 100 cards, 37 lands.
- **Nashi can take 61 of the 99:** 49 nonland (41 enchantments and 8 other legends) and 12 legendary lands. Double-faced cards: Search for Azcanta and Polluted Cistern count, Clearwater Pathway doesn't.
- **Can't take: 13 nonland cards** (Wonder, Monument, Bone Miser, Lazotep Chancellor, Balemurk Leech, Bloodletter, Gray Merchant, Sol Ring, Creeping Peeper, Archfiend, Counterspell, Swan Song, An Offer You Can't Refuse) and 25 nonlegendary lands.
- **Cards per 2-damage hit:** 2 x 61/99 = 1.23, of which 0.99 nonland. With the draw step, 2.23. The file's figures are right.
- **Evasion:** 14, none counted twice, Wonder and Minas Morgul rightly left out. All cost 3 mana or less, and Shizo needs one other black source. Security Bypass's condition is met on turn 3. Sleeper's Robe, Cover of Darkness and Shizo give fear, which black or artifact creatures can block.
- **By turn 3 (10 cards seen):** 79.9%, shown as 80%, a hair under the target. That is the chance of holding one. My simulation (lands only, 60,000 hands) gives 65% for Nashi on turn 2 and castable evasion on turn 3 with no mulligans, 72% when hands outside 2 to 5 lands are sent back.
- **Roles:** outlets 7, discard payoffs 11. Correct as listed.

## Bracket

- Game Changers: none (checked against the current list of 40 in these colors).
- Two-card infinite combos: none found.
- Mass land destruction: none. Extra turns: none.
- **Result: no Bracket 2 violation.**

Combo check: web searches turned up no Commander Spellbook entry for these pairs, but the searches were not conclusive. The reasoning from card text is that nothing returns discarded cards to the library or repeatedly to hand, and Monument and Teval's Judgment stop at three uses a turn, so each chain ends with the library or your life.

**Tell the player: Bone Miser chains.** They are finite, but can act like a combo:

1. **Unfulfilled Desires + Bone Miser + Tinybones.** Discarding a land returns {B}{B}, which pays for two more activations; discarding a spell draws a card. From six cards in hand and 2 mana, my simplified simulation usually went on until a 40-life player was down to 1 life (median 39 activations). With Tinybones that is about 39 damage to each opponent in one turn. With Feast of Sanity each activation costs no net life, and the chain is limited by the library (about 48 damage, any targets).
2. **Bone Miser with eight or more cards at cleanup.** Discard a spell, draw, and the next cleanup step asks for another discard. That averages about 8 free discards a turn, each worth 1 damage from Tinybones or Feast.
3. **Zombie Infestation + Bone Miser.** No mana: each pair of spells makes a Zombie and draws two.
4. **Bloodletter + Wound Reflection.** Not infinite, but a drain of 7 on your turn becomes 42 (C2).

## Profile

| Item | Result |
|---|---|
| No plain mana rocks | **Met.** Sol Ring is exempt. H.E.R.B.I.E. is a legendary creature that surveils; Sword and Bitterthorn are Equipment that fetch lands |
| Target win turn 7-8 | **Missed.** The deck says turn 10, simulated. I didn't reproduce that figure, and no real game is on record |
| Generic tutors avoided | **Met.** Only land searches |
| No land-destruction loop | **Met.** Nothing destroys lands |
| No multi-card board loops | **Met to the letter, with a warning.** No infinite loop, but chain 1 above is a three-card near-kill. The player should decide. Bone Miser is the one card to cut if it is unwelcome |
| Untapped-first consistency mana | **Met.** Details below |
| Export format archidekt | **Not verified.** The deck file doesn't record an export |

**Mana.** Only Minas Morgul always enters tapped, and lasting evasion is its job. Shipwreck Marsh is tapped on turns 1 and 2; Rivendell and Barad-dur until you control a legend; Darkslick Shores from the fourth land; Drowned Catacomb without an Island or Swamp. Watery Grave costs 2 life, and Morphic Pool is untapped with two or more opponents. Blue sources: 23. Black sources: 25. Geier Reach Sanitarium is the only colorless land. An untapped turn-2 Nashi on lands alone: 83% with no mulligans, 92% when hands outside 2 to 5 lands are sent back.

## Weakest cards

1. **Creeping Peeper.** Nashi can't find it, it competes with Nashi on turn 2, and its mana can't pay for outlets, payoffs, equipping or creatures that aren't enchantments.
2. **Lazotep Chancellor.** Nashi can't find it. It costs {1} per discard for one ground body that a single removal spell answers, and counts as only one more Zombie for The Scarab God.
3. **Revenge of Ravens.** Four mana in a defensive slot that prevents no attack; 1 life per attacker rarely changes a decision.
