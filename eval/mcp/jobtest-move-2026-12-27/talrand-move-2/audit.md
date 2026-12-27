# Claims audit: talrand-move-2 (Talrand, Sky Summoner)

2026-12-27. Fresh agent that had not seen the build. Every claim checked against card_lookup and card_rulings.

**2 struck, 10 corrected.** One swap: Mnemonic Wall out, Dreams of Laguna in.

## Struck

1. "Snap, Mnemonic Wall and Mission Briefing loops all cost mana each pass." False for Snap + Mnemonic Wall. Under High Tide with Primal Wellspring flipped, Snap paid with Wellspring mana is copied. The copy is not cast, so it makes no Drake, but it still untaps two lands. Original and copy untap Wellspring plus three Islands, which makes 7 mana. That pays Snap {1}{U} plus Mnemonic Wall {4}{U} exactly, and Sapphire Medallion or any instant reducer makes each pass mana-positive. The result is unbounded Drakes, draws and mana, which a Bracket 2, no-infinite deck can't have. Mission Briefing exiles the spell it recasts, so it has no loop. Re-pick: **swapped** Mnemonic Wall for Dreams of Laguna, an instant cantrip with flashback that keeps the "one card, two casts" job. No other repeatable returner is in the deck.
2. "Repeatable: Mission Briefing, Stormchaser's Talent, Mystic Sanctuary." Each works once. Briefing exiles the spell, Talent's return is a one-time level-2 trigger, and Sanctuary's is an enters trigger with no land bounce in the deck. Snapcaster Mage repeats only if it is bounced. Re-pick: kept, because the card notes claim only a one-time rebuy, which is true.

## Corrected

1. Win plan "5-6 Drakes lethal across turns 7-8" is overstated. With Favorable Winds or Gravitational Shift, 6 Drakes hit for 18-24 a swing against 120 pod life. Coat of Arms, which is not a flyer anthem, makes 6 Drakes 7/7s that hit for 42 a swing.
2. Backup and after-wipe "keep making flyers": Metallurgic Summonings' Constructs and Docent's pre-flip Wizards have no flying.
3. Gravitational Shift "opponents' ground blockers shrink": ground creatures can't block Drakes anyway. The -2/-0 hits opponents' ground attackers and the deck's own ground creatures, Talrand included.
4. "Copies (Primal Wellspring, Narset's Reversal, Three Steps Ahead) make no Drake": true for the two spell copies. Three Steps Ahead is itself cast, so it makes a Drake, and its copy mode on a Drake makes a Drake token.
5. Field Orders "Mana Leak answers any wipe spell": the caster can pay {3}.
6. Snap and Frantic Search "net zero mana": true on their own. With any of the 8 instant reducers each one nets mana, and much more under High Tide. The job-test move to Plan stands.
7. Sink into Stupor "bounces a spell or permanent": it bounces only one an opponent controls, so it can't save Talrand.
8. High Tide affects every player's Islands, not just yours.
9. deck_check's "no phasing in the deck" is a checker miss. Slip Out the Back (one creature) and March of Swirling Mist (up to X) both phase creatures out.
10. Chart a Course: confirmed, it is card advantage only if you attacked this turn. It stays in Card advantage, cast after combat.

## Signature figure

Claimed: 24 listed, 20 counted, 93% by turn 4.
Audited: 25 listed, 21 counted (Dreams of Laguna added), 94% by turn 4 per deck_check. Without the swap the 20 counted hold at 93%. All 21 fire without an opponent's spell or creature. The conditional list is conservative: Pongify and Rapid Hybridization can target your own creature.

## Bracket findings

- One unbounded multi-card loop (High Tide + Primal Wellspring + Snap + Mnemonic Wall). Fixed by the swap.
- No Game Changers flagged. No two-card infinites found on reading the list. Commander Spellbook was not checked.

## Profile findings

- Mana rocks: met. Sol Ring is exempt. Primal Amulet and Sapphire Medallion don't tap for mana.
- Win turn 7-8: met on paper. Lethal by turn 8 leans on Coat of Arms.
- Tutors: met, the deck has none.
- Land destruction: met, the deck has none.
- Multi-card loops: missed before the audit, met after the swap.
- Mana profile (consistency): met.
- Export: archidekt, regenerated after the swap.

## Opponent-dependent cards

- Mystic Remora: "unless that player pays {4}". Each opponent can pay to deny the draw.
- Fact or Fiction: "An opponent separates". They choose the split but can't decline.

## Cards against the commander

None work against Talrand's text. Swan Song gives opponents flying blockers. Coat of Arms and Gravitational Shift also pump opponents' creatures.
