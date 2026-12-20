# Dina, Soul Steeper (Golgari gain/drain): build notes

Built 2026-12-19 from `eval/rules-snapshots/v0.1.1` only (RULES.md and field-manual from that snapshot). Blind: no other Dina builds, no `decks/`, and nothing else under `eval/` was read. The build stamp in deck.deck.json was set by hand to 0.1.1 / snapshot.

## Proposals made in place of player sign-off (player unavailable)
- **Bracket:** 2 (profile default). No Game Changers. Neither `card_lookup` nor the `-is:gamechanger` searches flagged any card.
- **Commander:** Dina, Soul Steeper. Only one card has that name.
- **Win plan (proposed: A, aristocrats drain):** a free sacrifice outlet, repeatable fodder, death-trigger drains and Dina's text copied by amplifiers. Two alternatives were saved and not chosen: a Food/Soul Warden go-wide deck finishing with Sanguine Bond, and Dina commander damage.
- **Template:** default, adjusted to 37 lands / 9 mana / 10 card advantage / 13 interaction / 30 plan. The overlap test returned two value sources (the sacrifice ability shares 10% with the life-gain query). I kept one plan pool anyway, because the sacrifice ability works like extort: any creature feeds it, so it needs no cards of its own. Its job here is to turn creatures into death triggers that gain life. The reason is in `structureWhy`.
- **Mana profile:** Consistency (from the profile). The lands are untapped duals, Bayou and Overgrown Tomb, six fetches that find those two lands, and five utility lands (Phyrexian Tower and High Market as sacrifice outlets, Takenuma, Urborg, Boseiju). Overgrown Tomb, Woodland Cemetery, Deathcap Glade and Undergrowth Stadium can each enter tapped, but only under a condition. *(Corrected by the claims audit, 2026-12-19: was "three utility lands" and omitted Undergrowth Stadium.)*
- **House rules:** none beyond the profile. There are no tutors. Sol Ring is the only rock and is kept under the profile's Sol Ring exemption.

## Bracket screen
- Excluded because each makes a two-card infinite with Dina: Exquisite Blood and Bloodthirsty Conqueror ("whenever an opponent loses life, you gain that much life"). The search for lose-then-gain cards in BG returned only these two.
- I found no multi-card board loop. Every sacrifice costs a card, a token or mana. The deck has no free mana altars (Ashnod's and Phyrexian Altar were considered and cut).

## Win plan and turn
- Primary: sacrifice chains. With Zulaport Cutthroat out, one sacrifice costs each opponent 2. With Zulaport, Bastion of Remembrance and Marauding Blight-Priest out, it costs each opponent 6.
- Backup: Sanguine Bond, Vito or Enduring Tenacity, fed by repeatable life gain. Massacre Wurm and The Meathook Massacre give a burst.
- After a wipe: drains on noncreature permanents (Bastion, Cauldron, Funeral Room, Grave Venerations, Sanguine Bond, Moldervine) and Professor Dellian Fel.
- Target: **turn 8 (untested)**, inside the profile's 7-8 and at the Bracket 2 floor of 8.

## deck_check
- Signature chance by turn 2: 96% (28 enablers). Target 80%: met.
- Error: no claims audit. Left for the maintainer's fresh-agent audit, as instructed.
- Warnings that stand: no answer to exile wipes, and none to -X/-X or sacrifice wipes. BG at Bracket 2 has no phasing or counterspell (searched). The Field Orders cover it: sacrifice in response with a free outlet, keep the drains on noncreature permanents, and rebuild after recasting Dina.
- Warnings from the newer server that the v0.1.1 rules don't ask for: none appeared in this run. No synergy-score, 8x8-package, advantage-unit or one-query-per-package warnings came up. The "two value sources with one plan pool" note is a v0.1.1 rule, and it has its reason on record.
- Profile checklist (for the auditor to mark): rocks met (Sol Ring exempt). Win turn met (8, untested). Tutors met (none). Land destruction: none in the deck. Multi-card board loops: none found. Mana profile: Consistency. Export: archidekt.

## Tool notes
- `deck_plan` flagged Greenhouse Propagator as "listed as cut but in the deck". I had filed a considered entry explaining that it moved slots. I removed that entry by editing the JSON.
- I fixed the Enduring Tenacity card note by editing the JSON (it survives one wipe that isn't exile). `deck_swap` has no edit-note mode.
- `deck_export` returned the text but wrote no file, so I wrote export.txt from its output.
- `card_lookup` shows Game Changer status only when a card is one. No card showed it.
