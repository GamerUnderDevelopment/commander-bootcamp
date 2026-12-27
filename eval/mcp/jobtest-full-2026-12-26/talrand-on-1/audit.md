# Claims audit: Talrand's Drake Storm (talrand-on-1)

2026-12-26. Fresh agent that had not seen the build. Profile test-jobtest-on, Bracket 2.

**3 struck, 5 corrected.** 2 swaps: Snap -> Remand, Frantic Search -> Curate.

## Struck
- notes.md bracket proposal: "Archaeomancer or Mnemonic Wall with Snap or Capsize costs 4-11 mana per loop and nets nothing." With High Tide and Caged Sun (blue) out, each Island tap adds {U}{U}{U} (the land, Caged Sun's trigger off the land's ability, and High Tide's separate trigger). Snap (2) untaps two Islands for 6, and Archaeomancer (4) returns Snap. That nets 0 per loop, or +1 with any reducer. Mnemonic Wall or Shipwreck Dowser (5) also nets 0 with one reducer. The result is unbounded Drakes. The Capsize loops do net nothing.
- notes.md: "High Tide with Frantic Search ... does not loop." With Archaeomancer out and one reducer, Frantic Search costs {1}{U} and untaps three Islands for 6, under High Tide or under Caged Sun alone. Archaeomancer (4) returns it. The loop nets 0 or better until the library runs out.
- Field Orders: "Gitaxian Probe, Snap, Frantic Search and Gush cost no net mana." Snap and Frantic Search are the untappers in the loops above. Both are cut, and the line now names only Probe and Gush.

## Corrected
- Signature figure. Cryptic Command was listed as conditional, but it is castable alone (tap all + draw needs no target), so it moves to the enablers. Curate replaces Frantic Search and Remand (conditional) replaces Snap.
- Deluge "clears ground blockers". Ground creatures can't block Drakes anyway. Deluge taps only reach blockers and leaves flying blockers untapped. Its real use is tapping attackers on an opponent's turn. Kept with a new note, and the win plan was rewritten.
- Change of Plans "the answer to every wipe type". It saves only the X creatures it targets, costs X+2, and can't answer split second. The Drake its own cast makes is not a target. Against destroy, exile, -X/-X, sacrifice, damage and bounce wipes it does work. Kept with a new note. deck_check's "no phasing in the deck" is a gap in the check, not in the deck.
- structureWhy "almost every plan card ... can interact (cantrips with modes, Capsize)". The cantrips don't interact, and Capsize is in Interaction. Only Sleep, Deluge and Aetherize in the Plan pool interact.
- Riptide Laboratory "saves Talrand from any wipe": corrected to any wipe without split second.

## Signature figure
Cards that fire Talrand alone: **25 claimed -> 26 audited** (15 conditional, none counted twice; 41 instants and sorceries in all).

## Bracket and profile
- Bracket (Standing Orders 6): no Game Changers and no two-card infinite. The loops need 4-5 cards and a board, so they don't break the Bracket 2 rule.
- Profile: the multi-card loops item was **missed** as built. The request also said no infinite combos. The two swaps fix it: no spell left in the deck returns mana. Every other profile item is met. The export is stale: rerun deck_export (archidekt) after the swaps.
