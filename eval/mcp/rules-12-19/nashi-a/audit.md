# Drill 8 claims audit: Nashi, Keeper of Spare Cards (2026-12-19)

Auditor: fresh agent that had not seen the build (blind: no decks/ or other eval/ folders read). Every card in the 100 and all 57 considered cards were checked with `card_lookup`; rulings pulled for Nashi, Teval's Judgment, Fang, Sword Coast Sailor, Ballad of the Black Flag, Currency Converter, Psychic Frog and Murderous Compulsion. Odds recomputed with hypergeometric math (99-card library).

**Summary: 0 struck, 11 corrected.** No card lost its only reason, so no replacement is needed.

## Corrected

1. **Win plan arithmetic.** "12 a turn per opponent, so 40 life falls over roughly three turns." Three turns at 12 is 36. Turn 9 from a turn-6 engine needs about 4 extra damage (Nashi, tokens, Feast, Syr Konrad); the pure engine count is turn 10. Also "enchantment and legendary payoffs" listed Monument to Endurance, which is a plain artifact. Fixed in winPlan.primary and notes.md.
2. **Signature timing (Nashi Connect packageWhy, notes.md).** 82% is the chance to *hold* one of 15 enablers by turn 3. With Nashi cast on turn 2 and three lands on turn 3, only 9 can make the turn-3 hit: Key to the City, Kaito, Writ of Passage, Aqueous Form, Cloak of Mists, Sword Coast Sailor, Security Bypass, Shizo, The Black Gate. That's about 63%. Thassa ({2}{U} then {1}{U}), The Destined Thief (summoning sick for its {T} ability), Thieves' Tools (cast plus equip {2}), My Precious ({3} plus equip {2}), Rogue's Passage ({4},{T}) and Minas Morgul ({3}{B},{T}, enters tapped) fire from turn 4-5.
3. **Field Orders, turn 3 line.** It listed Thassa and The Destined Thief as turn-3 enablers. Neither can make the hit on the turn it is cast. Rewritten.
4. **Discard Payoffs packageWhy.** Two of the 10 payoffs by turn 8 (15 cards) is about 47%, not 60%. The line also still named the turn-8 drain; the plan says turn 9.
5. **Interaction packageWhy.** 11 answers (10 plus Otawara): about 71% by turn 4 and 83% by turn 7 (the build said 65% and 80%; understated).
6. **Card Advantage packageWhy.** 82% for any of the 15 by turn 4. Oath of Jace and Tamiyo are one-shots, so "repeatable" covers 13 cards, about 77%.
7. **Mana Advantage packageWhy.** "8 non-rock sources (Sol Ring exempt)": the 8 includes Sol Ring, so it's 7 non-rock plus Sol Ring. One of the 8 by turn 4 is about 59%.
8. **Collective Restraint note.** "basics supply both" is wrong: a basic supplies only its own type. Watery Grave, Underground Sea and Sunken Hollow carry both types, and Urborg makes every land a Swamp. X tops out at 2.
9. **Syr Konrad note.** It also pings for each creature card milled (put into a graveyard from anywhere but the battlefield, which includes Nashi's own mill) and when another creature dies. Nashi only takes *legendary* creature cards, so only those trigger its leaves-graveyard clause.
10. **Sol Ring note.** Its mana is colorless, so on turn 2 it adds only a colorless-cost piece (Key to the City, Currency Converter, Page) next to Nashi. It can't add a colored looter or Aura.
11. **Considered: Oskar.** It isn't a flat 5 mana. It costs {3}{U}{B} minus {1} for each different mana value in your graveyard. The cut still stands.

## Confirmed (highlights)

- All card notes not listed above match the oracle text: Faith, Feast, Tinybones (once per discard event), Monument (no mana ability), Drake Haven, Dying to Serve, Mysterio's Mirage, The Raven Man, Key to the City, Thassa, Kaito, Security Bypass (a nonland connive discard adds a counter), Writ, Aqueous Form, Cloak, Sword Coast Sailor (Nashi counts as a commander creature you own, and you can always attack the opponent with the most life), all looters, Compulsion, Currency Converter, Psychic Frog, the pillowfort, the draw engines, Bone Miser, Teval's, the interaction, the protection and all the legendary lands.
- Take rate: 45 nonland plus 12 land cards are legendary or enchantment (recounted: 57/99), and a 2-card mill holds at least one 82% of the time.
- Jhoira's Familiar "about half": 31 of 63 nonland spells are historic.
- Discard Outlets: 19 sources, 83-89% by 8-10 cards (claimed about 85%). Pillowfort 61% and Protection 61% by turn 7 match.
- Query counts: 92 discard payoffs and 18 leaves-graveyard payoffs in Dimir (rerun 2026-12-19).
- Madness discards still count as discards for Faith, Feast, Tinybones and the rest (Murderous Compulsion ruling 2022-12-08).
- Nashi's take leaving the graveyard (which fires Teval's, Fang and Syr Konrad): there is no official ruling, but it follows from the text. Mill puts the cards into the graveyard, and Nashi then moves them to your hand. Fang triggers once per turn (ruling).
- After a wipe: Faith, Feast (enchantments) and Monument (artifact) survive Sivitri's -7 and other creature wipes, and keep running off Key, Currency Converter, Compulsion and the channel lands. The win path survives the deck's own wipe.
- All 57 considered-and-cut reasons checked; only Oskar needed a fix.

## Brief items

- **Opponent-dependent cards.** Propaganda and Collective Restraint say "can't attack you unless their controller pays": they can pay through. Sivitri's +1 ("pays 2 life") can be paid through too. Lulu's stun, Tinybones' ETB "each opponent discards", Liliana's +1 and Geier Reach give no choice. Oath of Liliana forces a sacrifice, but the opponent picks which creature. Fealty to the Realm and Vow of Torment need an opposing creature to enchant.
- **Signature recount.** 15 distinct enablers, none counted twice, no give-aways or exchanges. Shizo (fear) and The Black Gate (only the life leader's creatures can't block) are partial evasion. Only 9 fire on turn 3 (see correction 2).
- **Package sizes against their reasons.** These hold except where corrected (Payoffs: two-by-turn-8 is 47%. If that matters, Archfiend of Ifnir or Swarm, Being of Bees is the natural 10th).
- **Cards that work against Nashi's text.** Security Bypass grows her on a nonland connive discard (managed by discarding a land). Sivitri's -7 destroys Nashi.
- **Bracket findings (separate from the profile).** None. No Game Changers, extra turns, mass land destruction or two-card combos found.

## Cards whose reason was struck

None.

## Profile checklist

- **Mana rocks: met.** Sol Ring is the only rock and is exempt; its note gives the reason. Monument, Currency Converter, Key to the City and U.S.S. Defiant have no mana ability. Page is a mana creature, not a rock.
- **Target win turn 7-8: MISSED.** The deck says turn 9 (untested), and the engine count alone gives turn 10. Smallest change on record: cut Vow of Torment and Into the Roil for Archfiend of Ifnir and Swarm, Being of Bees, or accept turn 9-10 as the price of pillowfort. The player chooses.
- **Tutors avoided: met.** Sivitri's -3 searches for a Dragon card, and the deck has none, so it never tutors. Its note sorts it as narrow, not thematic, never used. Ballad, Takenuma and Nashi take from milled cards; none of them searches.
- **Bracket 2 land destruction (by hand): met.** None.
- **Multi-card loops (by hand): met.** None found. Minamo untapping a looter and Oboro returning itself are bounded, not loops.
- **Mana profile, Consistency: met.** Untapped duals (original dual, shock, fetch, Pathway, check, slow and verge lands). Minas Morgul is the only land that always enters tapped, and it has a job (shadow for Nashi). The others that can enter tapped do so only conditionally.
- **Export, Archidekt: met.** export.txt in Archidekt format sits beside the deck.
