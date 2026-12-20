# Nashi discard (round 3) build notes

Player request: Bracket 2 Nashi, Searcher in the Dark; keep Nashi small, discard theme using own spare cards, some pillowfort. Player unavailable: every sign-off point below is my proposal.

## Drill 1
- Nashi {U}{B}, 2/2 menace, UB, not a Game Changer. One card fits the name.
- Deck file: deck.deck.json, Bracket 2 (profile default).

## Drill 2
- Value sources: (1) Nashi's hit (mill, take legendary/enchantment cards); (2) hand overflow / discard (player's direction).
- Overlap test: discard query (otag:discard-outlet or otag:discard-matters) 736 cards; 189 of them legendary or enchantment = 26%. Separate source.
- Signature: Nashi combat-damage trigger. byTurn 4 (cast turn 2, evasion turn 3, hit turn 3-4).
- Engine: no Field Manual page fits. Shape: Nashi's takes refill the hand; outlets turn spare cards into drain/bodies/cards; pillowfort buys the turns. Linear, not compounding.
- Event chain: attack -> blockers (evasion: Auras, Key to the City, Thassa, Ring) -> damage -> mill 2 -> takes leave the graveyard (Teval's Judgment, Fang) -> hand overflow -> discard outlets -> payoffs.
- Synergy points (from the Field Manual's Nashi guidance): Enchantment, Legendary, Gives evasion, Leaves graveyard, Discard.

## Drill 3 probes (2026-12-18)
- Key to the City: NOT in otag:discard-outlet (probe returned no match), so the discard point has an o:"discard a card" fallback.
- Gamble in otag:discard-outlet (positive control), Waste Not in otag:discard-matters, Aqueous Form in otag:gives-unblockable, Propaganda in otag:tax-attack / pillowfort: all confirmed.
- Teval's Judgment tag: leaves-graveyard-trigger (card_tags). Leaves-graveyard query: 18 results in Dimir.
- Psychic Frog tag: free-discard-outlet (69 cards all colors).
- The Ring emblem text verified via scryfall_search (t:emblem include:extras): level 4 = each opponent loses 3 when Ring-bearer deals combat damage to a player.
- package_tiers pool sizes: Connect 323, Outlets 296, Payoffs 88, Pillowfort 25, Card Advantage 522, Mana 384, Interaction 2571, Protection 162.

## Drill 4 (proposal)
- A (chosen): discard drain (Faith of the Devoted, Monument to Endurance, Feast of Sanity) behind pillowfort; Nashi refills the hand.
- B: token army from discard payoffs as primary.
- C: Voltron Nashi (rejected by the brief).
- Backup: Call of the Ring Ring-bearer Nashi (3 life loss per opponent per hit after four temptations) plus discard tokens.
- After own wipe: enchantment/artifact drains survive Meathook; One Ring spares legendary Nashi.
- Turn 9 (untested), misses profile 7-8. Smallest change offered: two more drain payoffs in place of Bident of Thassa and Crawlspace.

## Drill 5 (proposal)
- 8x8, 37 lands. Connect 11, Outlets 9, Payoffs 10, Pillowfort 6, Card Advantage 6, Mana Advantage 3, Interaction 12, Protection 5.
- Mana profile: consistency (from profile). One land always enters tapped (Fetid Pools, job: cycling triggers payoffs).

## Drill 6
- Signature chance 75% -> swapped Circular Logic for Thassa -> 81% (13 enablers).
- Sivitri swapped for War Tax (no tutor, enchantment).
- Kaito Shizuki kept: his -7 emblem is a generic tutor (profile miss, noted on the card).
- Picks below the top tier, with reasons, are in the deck's considered list.

## Tool notes
- deck_check printed "Could not score cards against the synergy points" on every run, so no per-card score list was available from deck_check (package_tiers scoring worked).
- deck_check's wipe-answer reader does not list Vanishing (phasing on activation).

## Drill 8-9
- Fresh-agent audit (audit.md): 3 struck, 13 corrected. Re-pick: Rogue Class -> Zephyr Boots (Nashi already has menace). Silent Arbiter added as an enabler (one blocker can't block menace); Writ of Passage moved to conditional. Signature 83% by turn 4 (14 enablers).
- deck_check: no errors. Profile misses: win turn 9 vs 7-8; Kaito Shizuki -7 generic tutor.
- deck_sheet -> deck.html; deck_export (archidekt) -> export.txt.
