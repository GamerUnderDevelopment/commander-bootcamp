Test only, not audited.

# Anje Falkenrath: Madness Burn (profile test-jobtest-off, Bracket 2)

Built 2026-12-26 with mtg-deck 0.4.0. Player unavailable: every sign-off below is a proposal made by the builder in place of sign-off.

## Proposals in place of sign-off
- Bracket: 2 (from the request). No Game Changers; no two-card infinite (Anje untaps only on madness discards, one untap per madness card, so every chain is finite).
- Win plan: discard-ping drain. Payoffs (Glint-Horn Buccaneer, Magmakin Artillerist, Feast of Sanity, Cool but Rude L2, Faith of the Devoted, Monument to Endurance, Tinybones Pocket Nuisance, Spider-Man New Champion, Brallin, Unstable Amulet) turn each Anje rummage into 1-3 damage per opponent; madness burn goes face. Backup: Exsanguinate, Torment of Hailfire, Firestorm, evasive madness creatures. After a creature wipe: enchantment/artifact payoffs keep pinging from discard spells. Turn 8 (untested).
- Template: 8x8 (two value sources, 0% query overlap). Lands 38 / Mana 8 / Card advantage 9 / Madness 17 / Discard payoffs 12 / Interaction 9 / Protection 6.
- Mana profile: consistency (from profile): duals, shock, fetch, painland, checklands; no tapped lands without a job.
- Tutor: Cool but Rude Level 3 is a generic tutor; the deck plays it to Level 2 only (profile avoids tutors).

## Slots
- Mana advantage (8): Sol Ring, Big Score, Unexpected Windfall, Seize the Spoils, Pirate's Pillage, Bog Witch, Skirge Familiar, Collector's Vault.
- Card advantage (9): Cathartic Reunion, Thrill of Possibility, Faithless Looting, Tormenting Voice, Laughing Mad, Reforge the Soul, Bone Miser, Moria Scavenger, Containment Construct.

## Standing warnings (not fixed, with reason)
- "No answer to destroy or exile wipes" and "No answer to -X/-X or sacrifice wipes": the checker counted none. U.S.S. Defiant is listed as a "limited answer"; Talon Gates of Madara (phasing), Darksteel Plate (indestructible) and the death-return spells (Undying Malice, Fake Your Own Death, Malakir Rebirth) are not counted. Field Orders give the per-wipe-type coverage. Black-red has little phasing and no real counterspells at Bracket 2.

## Observations for the test
- Signature chance reads 42% by turn 3 (5 of 17 enablers counted). The check drops madness cards whose hard-cast cost exceeds 3, but a madness card fires Anje by being discarded, not cast, so all 17 work from hand on turn 3. The check's cost filter looks wrong for madness/discard signatures.
- Profile checklist flagged Cool but Rude as a tutor (Level 3 search); fixed with a card note.
- Claims audit not run (instructed); the missing-audit error is expected.
- Final deck_check still marks the tutor item MISSED for Cool but Rude even with the "Level 2 only" note: the card stays as a payoff, and the miss stands for the player to rule on (proposal: keep, never level to 3).
- Hand-checked profile items: no land destruction in the deck; no multi-card board loops.
