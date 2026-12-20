# Claims audit: Dina, Soul Steeper (dina-022a)

Fresh agent that had not seen the build, 2026-12-19. Card text and rulings checked with `card_lookup` / `card_rulings` for all 99, the commander and the 54 considered cards.

**Summary: 1 struck, 9 corrected.** No card's only reason was struck; no swaps needed. Bracket findings: none. Profile misses: none.

## Struck
1. Fodder packageWhy: "Beast-free Food makers add more bodies". Food makers create artifacts, not creatures. Removed. No card (it was a package-size reason; the rest of the reason still supports 6).

## Corrected
1. **Sanguinary Priest (considered)**: "gains nothing per death; one lifelink event" was wrong. Its lifelink covers the Blood Chalice ping (lifelink applies to all damage the source deals, not only combat: see the Sorin, Vengeful Bloodlord ruling on +2 ability damage). Each other creature of yours dying therefore gains 1, which is one Dina trigger. Cut reason rewritten to "4 mana for the job the 2-mana death drains do". **Suggestion:** it was cut for a false reason, so it is the first card to try back in, alongside Venerated Stormsinger, if a death drain underperforms. Not swapped by the auditor.
2. Tippy-Toe note and Card Advantage packageWhy: draws only "at the beginning of **your** end step" if you gained life, not on any turn. Kept.
3. Card Advantage packageWhy: Midnight Reaper draws per **nontoken** death only (the card note already said so). Kept.
4. Life-gain engines packageWhy: about 75% by turn 4 (11 of 99, 11 cards seen), not about 70%.
5. Drain payoffs packageWhy: about 67% by turn 7, not about 60%.
6. Interaction packageWhy: about 1.5 answers by turn 8 (10 of 99, 15 cards seen), not about 2. The size is kept; the player should know the lower figure.
7. Win plan afterWipe: only Food **already** made feeds Sanguine Bond. Tireless Provisioner (3/2) dies to The Meathook Massacre at X of 2 or more, and Witch's Oven needs a new creature to sacrifice. Provisioner keeps its slot (it is there for Mana Advantage).
8. signature.repeatable: Pest Rescuer makes a Pest only while you control no Pest token. Tendershoot Dryad's Saprolings fire Dina only with a gain source, a death drain or Slimefoot out.
9. notes.md: "four one-mana dorks" should be three (Llanowar Elves, Elvish Mystic, Gilded Goose) plus Prosperous Innkeeper at 2. structureWhy's "4 one-drop or two-drop mana creatures" is right.

## Confirmed (main points)
- Dina rulings: 1 life per gain event, whatever the amount; each lifelink creature's combat damage is its own event.
- Bracket 2: Exquisite Blood and Bloodthirsty Conqueror ("whenever an opponent loses life, you gain that much life") each loop infinitely with Dina. Both are correctly excluded. No other two-card infinite with Dina or within the 99. The recursion (Feign Death, Malakir Rebirth, Enduring Tenacity, Cauldron of Essence, Awakening Hall) is one-shot or costs mana each time.
- Card notes confirmed: Skullclamp/Leyline (a 1/1 token becomes 1/2, then 2/1 with the clamp), Arnyn (Saprolings stop qualifying at 3/3), Savra (a black-green Pest triggers both abilities), Ayara (Pests are black), Nadier's Nightblade (any token leaving), Bloodletter (only on your turn), Mortality Spear ({B}{G} after a gain), The Shire (untapped with a legendary creature), Boseiju ({1} cheaper per legendary creature), Talon Gates ({4} from hand at instant speed; its ETB phasing beats every wipe type), Nature's Lore and fetches (find Bayou and Overgrown Tomb), Meathook (X of 2 or less spares Dina, toughness 3).
- Protection-by-wipe-type matrix in Field Orders: correct. deck_check's two wipe warnings stand because its reader misses Talon Gates and the dies-and-returns spells.
- Opponent-dependent cards: Essence Warden's gains from opponents' creatures are a bonus. Savra's edict lets opponents choose which creature they sacrifice. The monarch from Grave Venerations can be taken in combat. Meathook's gain needs an opponent's creature to die; it is listed as conditional.
- Signature recount: 36 enablers, none counted twice, no give-aways. Meathook, Murderous Rider and Tippy-Toe are correctly listed as conditional.
- Package sizes match their reasons once the corrections above are applied.
- No card in the deck works against Dina's text. Meathook at X of 3 or more kills her, as its note says.
- Considered-card reasons checked for all 54. Only Sanguinary Priest's was wrong.

## Profile checklist
| Item | Result |
|---|---|
| Mana rocks | Met. Sol Ring is the only rock and is exempt (ruling 2026-12-14); its note says so. Witch's Oven and Skullclamp are not rocks. |
| Target win turn 7-8 | Met on paper. The target is turn 8, untested, with no goldfish logged. |
| Tutors avoided | Met. No tutors; Nature's Lore and three fetches are land searches. |
| Bracket 2 land destruction (by hand) | Met. Assassin's Trophy, Beast Within and Boseiju can each hit one land once; there is no repeatable loop. |
| Multi-card board loops (by hand) | Met. None found. |
| Mana profile: consistency | Met. The base is a shock, an original dual, a Pathway, a check land, a snarl, a slow land, a Stadium, a pain land, a filter and three fetches. The one always-tapped land (Jungle Hollow) has a job: its gain fires Dina. The three colorless utility lands each name a role. |
| Export: archidekt | Met. export.txt is in Archidekt format. |
