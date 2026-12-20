# Nashi, Searcher in the Dark: head-to-head, round 3 (Bracket 2)

Card text was checked with `card_lookup` and `card_rulings` (mtg-deck MCP) on 2026-12-18. Neither deck has a Game Changer: I compared both lists against `is:gamechanger id<=ub` (40 cards) and found no overlap. Mana Confluence, Liliana of the Veil and Sol Ring are not Game Changers.

**Nashi's text:** {U}{B}, 2/2 menace. When Nashi deals combat damage to a player, you mill that many cards and may put any **legendary and/or enchantment** cards from among them into your hand. If you take nothing, Nashi gets a +1/+1 counter. Legendary lands count, and so do legendary artifacts and creatures.

## Key numbers

| | Deck A | Deck B |
|---|---|---|
| Lands / extra mana sources | 37 / 8 (Sol Ring, Azcanta, BMC, Teval's, HERBIE, Page, Sword of the Animist, Bitterthorn) | 37 / 3 (Sol Ring, BMC, Bone Miser at 5 mana) |
| Cards Nashi can take (of 99) | ~64 (52 nonland + 12 legendary lands) | ~49 (46 nonland + 3 legendary lands) |
| Chance a 2-damage hit takes at least one card | ~88% | ~75% |
| Evasion castable and usable on turn 3 (Nashi out on turn 2) | 14 (13 Auras costing 1-2 mana, plus Shizo) | ~9 (Destined Thief, Thassa, Gossip's Talent L2, Arbiter, Wesley, My Precious and Rogue's Passage only work from turn 4-5) |
| Evasion that survives Nashi dying | Cover of Darkness, Shizo, Minas Morgul | Key to the City, Thassa, Sword Coast Sailor, Gossip's Talent, Destined Thief, Silent Arbiter, Kaito, Rogue's Passage, Shizo |
| Repeatable discard outlets | 8 | 13 (counting Key, Kaito, Security Bypass, Zephyr Boots and Call of the Ring) |
| Discard payoffs | 8 (+2 enchantress drains) | 11 |
| True pillowfort (tax, cap, stop or stun) | 2 (Propaganda, Collective Restraint). No Mercy kills the attacker only after it hits you, so it does not meet the strict test | 6 (Propaganda, Collective Restraint, War Tax, Silent Arbiter, Crawlspace, Lulu) |
| Protection for Nashi | Teferi's Veil, Otawara, 4 counters (Arcane Denial, Swan Song, Offer, Ertai) | Teferi's Veil, Vanishing, Swiftfoot Boots, Lazotep Plating, My Precious, Otawara, Counterspell |

## Axis 1: Consistency and flow. **Winner: A (narrow)**

- **Mana:** A has 8 extra mana sources against B's 3. B's only real ramp is Sol Ring and Black Market Connections, yet its curve is heavy at 4 mana: Feast, Chariot, Collective Restraint, One Ring, Silent Arbiter, Wesley, Teferi's Ageless Insight and Bident, with Archfiend and Bone Miser at 5. B will often reach turn 4 with three things it wants to cast and mana for one.
- **Early turns:** A's evasion is almost all 1-2 mana Auras, so the plan of Nashi on turn 2 and an attack on turn 3 comes together much more often. Several of B's enablers can't fire on the turn they arrive. The Destined Thief needs to tap, Thassa needs {1}{U} on top of its cost, and Gossip's Talent needs its level-up.
- **Dead draws:** A has a few (Page, Bitterthorn, Balemurk Leech, an early Animate Dead with no target). B has more. Writ of Passage turns off once Nashi grows, and she grows on about one hit in four. Ghost of Ramirez is shut off by B's own Silent Arbiter, and Crawlspace barely deters.
- **Effects opponents can't decline:** both decks lean on unconditional effects. In B, Wesley's soft counter can be paid around, and Liliana's +1 hits B as well. A's Geier Reach loots everyone, but it is a choice A makes.
- **Recovery after Nashi is removed:** **B is better here.** A's evasion is mostly Auras, so a removal spell is a 2-for-1 and the recast has to rebuild. B keeps Key, Thassa, Sailor, Gossip's Talent and Arbiter, and has five ways to protect Nashi. A's payoffs are enchantments and survive a creature wipe, and so do most of B's.
- Overall, A's smoother mana and cheaper connections outweigh B's resilience.

## Axis 2: Doing the thing. **Winner: B (narrow)**

- **Connecting and taking:** A is clearly ahead. Its library is about 65% takeable, helped by 12 legendary lands, Urborg and Tolaria among them, so a 2-damage hit takes something about 88% of the time against B's 75%. A also gets more connections on turn 3. A's +1/+1 Auras push Nashi to 3 power, which mills more and costs A nothing. In B, power growth breaks Writ of Passage.
- **Turning discards into value:** B is clearly ahead. Its outlets do two jobs: **Key to the City** is both evasion and an outlet, and so are **Kaito, Cunning Infiltrator**, Security Bypass and Zephyr Boots. **Psychic Frog** discards any number of cards for no mana. The payoffs that need no mana are **Feast of Sanity** (1 damage to any target per discard), **Cryptcaller Chariot** (a Zombie per card discarded), Mysterio's Mirage, Dying to Serve and Oskar. Teferi's Ageless Insight turns every loot into draw two, discard one. Most of A's payoffs need {1} per discard (Faith, Drake Haven), and so do most of its outlets: Unfulfilled Desires costs {1} and 1 life, Scuttletide {1}, Compulsion {1}{U}. Zombie Infestation is A's only free repeatable outlet.
- **Which half works alone:** B's outlets carry themselves without a payoff. Key makes Nashi unblockable, Frog is a threat and Kaito is a walker. A's best outlets are good looters on their own, but A's doublers (Bloodletter, Wound Reflection) only matter once the drain is running.
- The player's main ask was a discard theme that uses their own spare cards. B converts spare cards with less mana and more redundancy, and that slightly outweighs A's better hit rate.

## Axis 3: Ceiling. **Winner: A**

- **A has multipliers.** Bloodletter of Aclazotz doubles all life loss on A's turn, and Wound Reflection repeats each turn's loss at end step. Polluted Cistern drains per card type Nashi mills. Tinybones deals 1 to each opponent on *every* discard event, and Unfulfilled Desires creates one event per activation, which is better than A's own note says. With Bloodletter out and 6 mana into Unfulfilled Desires, three discards are worth roughly Faith 12 + Tinybones 6 + Monument 6 = **24 to each opponent**, before Wound Reflection doubles it. Gray Merchant returned by Animate Dead, Necromancy or Scarab God, plus Scarab God's upkeep drain, add finishers that also work on their own.
- **B goes wide but has no multiplier.** Frog with Feast and Chariot turns a 7-card hand into 7 targeted damage and 7 tapped Zombies. Add 3 from Monument and 2 from Faith per available mana, and Call of the Ring deals 3 to each opponent per hit after the fourth temptation. That is a strong turn, but Feast's damage is single-target, and Silent Arbiter keeps B's own token army from attacking together.
- A's best turn ends the game. B's best turn sets up the next one.

## Five best unique cards

**Deck A**
1. **Unfulfilled Desires:** an instant-speed outlet that works on every player's turn, which keeps Monument and Dying to Serve firing.
2. **Bloodletter of Aclazotz:** doubles everything A does on its own turn, combat included.
3. **Wound Reflection:** doubles every turn's loss, and Nashi can take it.
4. **Tinybones, Pocket Nuisance:** 1 damage to each opponent per discard event, for no mana.
5. **Zombie Infestation:** a free, repeatable outlet that leaves bodies.
   (The legendary-land package belongs here too: 12 lands Nashi can take.)

**Deck B**
1. **Key to the City:** evasion and an outlet in one card, with a draw on every untap.
2. **Psychic Frog:** an unlimited free outlet that becomes a threat on its own.
3. **Feast of Sanity:** a payoff on every discard with no mana cost.
4. **Silent Arbiter:** true pillowfort, and it makes menace Nashi unblockable.
5. **Kaito, Cunning Infiltrator:** a repeatable unblockable effect plus a loot, and it grows when Nashi connects.
   (Cryptcaller Chariot narrowly misses the list.)

## Five weakest picks

**Deck A**
1. **Page, Loose Leaf:** a 2-mana colorless dork whose grandeur ability needs a second copy.
2. **Bitterthorn, Nissa's Animus:** 3 mana plus a {3} equip for a basic per attack.
3. **Balemurk Leech:** 1 drain per enchantment, and Nashi can't take it.
4. **In Bolas's Clutches:** 6 mana in a deck whose curve should stay low.
5. **Minas Morgul, Dark Fortress:** enters tapped, and its 4-mana evasion duplicates the cheap Auras.

**Deck B**
1. **Writ of Passage:** stops working as soon as Nashi misses once and grows.
2. **Ghost of Ramirez DePietro:** can't attack alongside Nashi under B's own Silent Arbiter, and needs its own hit.
3. **Call the Bloodline:** a 1/1 once per turn for {1}, the weakest outlet in the list.
4. **Bone Miser:** 5 mana, filed as "ramp".
5. **Bident of Thassa:** 4 mana for a draw the deck already gets from Key, Zephyr Boots and Destined Thief.

## Strong in-color non-Game-Changer cards both decks left out

- **Containment Construct** ({2}): every discard can be exiled and played that turn. It works alone with any outlet.
- **Smuggler's Copter** ({2}): a 3/3 flier that loots on attack or block, crewed by any token.
- **Kitsa, Otterball Elite** ({1}{U}): a legendary looter (Nashi can take it) with no mana cost to activate.
- **Curator of Mysteries:** a 4/4 flier that scries on every discard and cycles for {U}.
- **Talisman of Dominance / Arcane Signet:** A should run them. B's profile excludes plain rocks, but B is the deck short on mana.
- Each deck should borrow from the other: A wants **Key to the City**, **Psychic Frog**, **Feast of Sanity**, **Silent Arbiter** and **Thassa**. B wants **Unfulfilled Desires**, **Tinybones** and **Zombie Infestation**.

## Overall verdict: **A slightly better** (scale: A clearly / **A slightly** / even / B slightly / B clearly)

A wins Consistency and Ceiling, and B narrowly wins Doing the thing. A reaches turn 3 with mana and evasion more often, takes a card from nearly nine hits in ten, and its multipliers end games. B converts spare cards better and is the only deck that honours the pillowfort brief: six true deterrents against A's two.

**I'd rather pilot A**, after one fix: swap Page, Bitterthorn and In Bolas's Clutches for Silent Arbiter, Key to the City and Psychic Frog. That covers its two gaps, pillowfort and free outlets, without touching what already works. B's problems (thin ramp, 4-drop clog, the Writ and Arbiter anti-synergies) are harder to fix within its own slot structure.
