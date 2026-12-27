# Claims audit: Anje Falkenrath madness drain (anje-2)

2026-12-26, by a fresh agent that had not seen the build. Profile test-jobtest-off, Bracket 2.

**2 struck, 8 corrected.** One swap: Lightning Greaves out, Malakir Rebirth in.

## Struck
- After-wipe plan: "Megrim-style enchantments keep converting discards into damage." Megrim was considered and cut, and no other enchantment like it is in the deck. Re-pick: no card.
- Considered list: Darksteel Plate "duplicates Mithril Coat's indestructible at a higher equip." Plate's equip is {2} and Coat's is {3}. The real difference is that Coat has flash and attaches with its enter trigger. Re-pick: no card. Mithril Coat keeps its slot.

## Corrected
- Win plan: "every loot pings each opponent 1-3." Feast of Sanity and Spider-Man each hit one target, not each opponent. Psychosis Crawler triggers on the draw. Monument to Endurance's 3-point drain happens once a turn.
- From Under the Floorboards, "blockers while looting": the Zombies enter tapped and can't block until after your next untap step. Kept, with a new note.
- Lightning Greaves, "shroud blocks our own equip": the shroud also stops Mithril Coat's enter trigger and Talon Gates' phase-out from targeting Anje, which switches off both wipe answers. Anje already has haste. **Swapped** for Malakir Rebirth ({B} instant: Anje returns after a destroy, damage, -X/-X or sacrifice wipe; it can also be played as a land).
- Madness package: "about 2.5 in a 14-card turn-4 sample." Turn 4 on the draw sees 11 cards, so about 2.0, with at least one in about 90% of games.
- Discard payoffs package: "one is out by turn 5 in about 85%." All 11 payoffs in the 12 cards seen: about 78%. Only 8 of the 11 deal damage: about 66%.
- Mana advantage package: "8 treasure-making discard spells and Sol Ring." The 8 cards include Sol Ring: 4 discard spells that make Treasure, plus Collector's Vault, Black Market Connections and Charming Scoundrel.
- Card advantage package: "loot-and-draw spells that also discard." Night's Whisper, Read the Bones and Phyrexian Arena only draw.
- Field Orders, turn 3, "keep {R} or {B} open": without Sol Ring, Anje takes all three lands. Only the {0} madness cards can be cast that turn.

## Checked and upheld (builder's flags)
- Mithril Coat: flash, and its enter trigger attaches it to Anje (card_rulings). It answers destroy wipes and damage sweeps.
- Talon Gates of Madara: its {4} ability from hand works at instant speed. On entering it phases Anje out, along with her equipment, against any wipe type.
- Cool but Rude: level 2 deals 2 damage to each opponent on every discard. Level 3 is optional and would be a generic tutor.
- Greaves' shroud does block its own equip on Anje. The audit widened this claim (see Corrected).

## Signature figure
Untap Anje on a madness discard: **claimed 18 enablers, fires by turn 4 → audited 18 enablers.** deck_check counts 15 (85% by turn 4). The 3 it drops for cost still fire the untap, because the untap needs only the discard, not the madness cost. None needs an opponent's choice, and none is counted twice.

## Bracket findings
None: no Game Changers, infinite combos, extra turns or mass land destruction.

## Profile findings
- Tutors: **MISSED**. Cool but Rude level 3 is a generic tutor. The player decides whether to keep it or swap it.
- Rocks: met (Sol Ring only, which is exempt). Win turn 8: met. No land destruction: met. No multi-card loops: met. Mana profile consistency: met. Archidekt export: met, re-exported after the swap.

## Other
- Opponent-dependent: Asylum Visitor (opponents can avoid it by keeping cards in hand). Curse of Fool's Wisdom (draw-step draws can't be declined).
- Cards that work against the plan: Big Game Hunter's forced trigger can kill your own 4-power creature. Psychosis Crawler wants a full hand, while Bloodhall Priest and Asylum Visitor want an empty one.
