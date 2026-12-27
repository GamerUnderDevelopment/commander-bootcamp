# Claims audit: Anje Falkenrath Madness Burn (profile test-jobtest-on)

2026-12-26. Fresh agent that had not seen the build. Every claim checked against card_lookup and card_rulings.

**1 struck, 11 corrected.** No swaps; every affected card kept (reasons in deck.deck.json claimsAudit.repicked).

## Signature figure

Anje's loot repeated by madness untaps, by turn 3: **35% (deck_check, 4 counted) → 84% audited (16 enablers)**.
Anje's text and ruling: the untap triggers on discarding a madness card, whether or not it is cast, so it needs no
mana. All 16 madness cards (12 Madness, Hell Mongrel, Terminal Agony, Dark Withering, Big Game Hunter) fire it;
16 in 99 with ten cards seen is 84%. The builder's flag holds, except the builder's figure was ~83%.

## Struck

- Tinybones and Geier Reach Sanitarium notes: "Geier Reach fires Tinybones once per player". Tinybones has no
  rulings; one trigger per player for a simultaneous each-player discard can't be confirmed with the tools.

## Corrected

- Win plan "each discard hits every opponent": true only for Glint-Horn, Magmakin, Tinybones, Brallin and Faith
  (pay {1}). Feast of Sanity and Spider-Man hit one target ("any target"); Monument drains 3 once per turn.
- Firestorm and win backup "fires each payoff X times": per-card payoffs fire X times; Magmakin and Spider-Man
  ("one or more cards") fire once for X; Tinybones and Monument once.
- Anje's Ravager "fires every discard payoff once per card": same rule.
- Shadow of the Grave "returns every discarded card": per ruling, a madness card that was cast is not returned;
  cards exiled by Construct, Moonstone or Theorist are gone.
- Brass's Tunnel-Grinder "flips into a red land": needs three turns in which you descended, one bore counter each.
- Monument to Endurance "Treasure, a card and 3 drain": each mode once per turn; all three need three discards.
- packageWhy Madness "15 madness cards": 16 (Hell Mongrel); 84%.
- packageWhy Discard payoffs "11 per-discard payoffs": 7 are; 9 counting Monument and Psychosis Crawler. One by
  turn 5 about 70%, two by turn 7 about 37% (was "most games" / "about half").
- notes.md "Bone Miser draws per noncreature discard": noncreature, nonland; a land gives {B}{B}.
- Field Orders: Faith of the Devoted as a turn 1-2 play costs {2}{B}, so turn 2 only off Sol Ring.
- Signature figure 35% → 84% (above).

## Confirmed (kept)

- Mithril Coat answers destroy and damage wipes (flash, attaches to a legendary creature, indestructible);
  deck_check doesn't read it. Exile, -X/-X and sacrifice wipes have no answer; the warning stands, and the Field
  Orders say so.
- The win path survives the deck's own wipes (Blasphemous Act, Mount Doom): enchantment/artifact payoffs and spells.
- Bracket 2: no Game Changers, no two-card infinite combo, no land destruction, no extra turns.
- Opponent-action roles: none. Geier Reach makes every player discard, and they can't decline.
- Cards against the commander's text: none. Blasphemous Act and a triple 1-damage Fiery Confluence kill Anje
  unless Mithril Coat is on her.

## Profile checklist

All met: mana rocks (Sol Ring exempt; Murmuring Volume is a discard outlet that untaps Anje and fires payoffs),
win turn 8 (untested), no tutors, no land destruction, no board-dependent loops, consistency mana base (Canyon
Slough is the only land that always enters tapped), archidekt export.
