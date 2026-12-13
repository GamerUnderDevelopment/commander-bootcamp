# Claims audit: Alexander, Ship's Fool: Aikido (Drill 8)

Auditor: a fresh agent that had not seen the build. Date: 2026-12-13.
Sources: `alexander.deck.json` only, plus `get_build_context` (step 8), `deck_check`,
`card_lookup` (every nonland card and the utility and dual lands), `card_rulings` (Alexander,
Hidden Retreat, Penance, Scroll Rack, Leashling, Gallifrey Falls // No More, Torbran,
Illusionist's Bracers, Tataru Taru, Archon of Coronation) and `scryfall_search`
(Game Changer probe, re-stacker probe).

Commander text: "{T}: Each player reveals the top card of their library, then draws a card.
Alexander deals X damage to a random opponent, where X is the greatest mana value among cards
revealed this way." Ruling: the revealed card is almost always the card drawn.

Totals: **3 struck, 12 corrected.**

---

## Struck claims (false)

1. **Hidden Retreat is a "free, instant-speed re-stacker" / "second Penance"** (card note; win plan
   primary; synergyPoints 1; signature route; `repeatable`; checklist "Penance and Hidden Retreat
   cost nothing").
   Text: "Put a card from your hand on top of your library: Prevent all damage that would be dealt
   by **target instant or sorcery spell** this turn." Ruling (2004-10-04): "This can be used on
   instant or sorcery spells on the stack, but not on abilities." It can't be activated without a
   legal target, so it re-stacks only while some instant or sorcery spell is on the stack. Alexander's
   tap is an ability, so it is never a target. Hidden Retreat is a conditional enabler, not a route
   card and not a repeatable one.
2. **Sphere of Safety: "the deck runs about a dozen" enchantments.** The deck has 10 enchantment
   cards: Penance, Hidden Retreat, Ghostly Prison, Sphere of Safety, Gleaming Splendor, Smuggler's
   Share, Trouble in Pairs, Court of Ire, City on Fire, Fiery Emancipation. Elesh Norn's
   front face is a creature. Two of the ten (City on Fire, Fiery Emancipation) are held in hand as
   payloads, so X on the battlefield is realistically 2-4.
3. **Court of Ire as Retaliation** (slot; alternate "turn opponents' attacks into damage"). Text:
   "At the beginning of your upkeep, this enchantment deals 2 damage to any target. If you're the
   monarch, it deals 7 damage instead." Nothing in it responds to being attacked. It is a proactive
   clock, and the monarchy it grants is a reason for opponents to attack us, so it works against
   the Disincentive attribute.

## Corrected claims (partly true)

1. **Leashling: "re-stacks for free and returns to hand. A 3/3 blocker and a 6-mana-value payload
   itself."** The activation costs no mana, but it returns Leashling to hand, so you get one re-stack
   per 6-mana cast ({6}), and the 3/3 blocker leaves the battlefield as it re-stacks. It can't stack
   itself; it is on the battlefield when the cost is paid. Correct text: "One re-stack per cast
   (6 mana each time). While in hand it is a 6-mana-value payload, while on the battlefield a 3/3
   blocker; activating it ends the blocker role."
2. **Tataru Taru: "every Alexander activation on our turn or a third player's turn qualifies".**
   This understates it. Text: "Whenever an opponent draws a card, if it isn't that player's turn,
   create a tapped Treasure token. This ability triggers only once each turn." In a 4-player pod,
   every Alexander activation on any turn has at least two opponents drawing off their own turn:
   one tapped Treasure a turn from any activation. The ETB opponent draw is "may" (opponent can decline).
3. **Penance as Pillowfort / Disincentive: "prevents one hit from a red or black source each
   activation."** True as text, but it only covers a black or red source of your choice. Green, white,
   blue and colorless attackers are untouched, and each prevention costs a card from hand. It is a
   re-stacker with a minor rider, not a deterrent. Drop it from the Pillowfort count in packageWhy.
4. **Trouble in Pairs as Pillowfort.** Text: "Whenever an opponent attacks you with two or more
   creatures, draws their second card each turn, or casts their second spell each turn, you draw a
   card" (plus extra turns are skipped). It taxes nothing; it rewards us after the attack. File it as
   a draw payoff with a mild retaliation flavor, not pillowfort.
5. **Approach of the Second Sun backup: "Alexander's extra draws dig to it".** Only unstacked
   activations dig. A stacked activation puts a card on top and draws it back: net zero. Brainstone
   (two cards back), Conch Horn (one back), Reinforcements (up to three on top) and Hall of
   Heliod's Generosity each push Approach **deeper** than seventh. The backup and the primary plan
   compete for the same activations.
6. **Win plan: "Each activation hits a random opponent for the payload's mana value".** X is the
   greatest mana value among **all players'** revealed cards, so the payload sets a floor; an
   opponent's revealed card can raise it. Correct: "for at least the payload's mana value."
7. **Alternate "Retaliation drain" (Court of Ire, Brash Taunter, Boros Reckoner, Comeuppance,
   Deflecting Palm "turn opponents' attacks into damage").** Comeuppance deals prevented **creature**
   damage to "that creature", not to its controller; only noncreature damage goes to the controller.
   So against attacks it kills attackers but drains no one. Court of Ire is not attack-driven (struck
   #3). Players are damaged only by Deflecting Palm (to the source's controller), Brash Taunter
   (target opponent) and Boros Reckoner (any target).
8. **Reveille Squad as Extra activation.** Text: "Whenever one or more creatures attack you, if this
   creature is untapped, you **may** untap all creatures you control." It untaps Alexander only when an
   opponent chooses to attack us, which the eight-card fort exists to prevent. The checklist line is
   rules-accurate (the trigger resolves in declare attackers, before blocks). But as an activation
   source it fires at the opponent's discretion and rarely by design. It is a Disincentive card
   (surprise blockers), not a reliable extra activation.
9. **Signature: "Chance of holding what fires it by turn 5: 42%"** (and checklist "about 42% of
   games"). See Recount: about **29%**.
10. **`repeatable`: "Penance, Hidden Retreat and Scroll Rack are permanents that re-stack every
    activation."** Only Penance (free, a card from hand) and Scroll Rack ({1}, {T}, so once per
    untap: once a round unless untapped) re-stack every activation. Hidden Retreat needs a spell on
    the stack (struck #1). With Drumbellower, four activations a round outrun Scroll Rack. Only
    Penance keeps up.
11. **Win turn "turn 12": "stacked hits run 9-16 ... one a round without Drumbellower and up to four
    with it".** The rate is right (Drumbellower: tap on our turn after the draw step and in each
    opponent's end step; he untaps in each other player's untap step, so 4 a round, untapped for each
    opponent's combat). The arithmetic doesn't support turn 12 without help (see Recount): Draco alone
    needs 9 hits, one a round, so a turn 12 win requires Drumbellower or a doubler.
12. **Court of Ire: "each upkeep 2 damage ... or 7 while we are monarch"** (card note, afterWipe "7 a
    turn"). It is **your** upkeep only: 7 once per round while monarch, at any target (not
    random, so it can finish a chosen player).

## Confirmed (brief)

- **Re-stackers.** Penance: repeatable, free, from hand. Scroll Rack: {1},{T}, exile any number from
  hand, take that many from top, put exiled ones on top in any order; not a draw (ruling), so it
  does not feed draw payoffs. Brainstone: one-shot, {2},{T}, sacrifice, draw 3, put 2 from hand on top
  in any order. Conch Horn: one-shot, {1},{T}, sacrifice, draw 2, put 1 from hand on top. Sensei's
  Divining Top: {1} reorders the top three; the {T} warning (Top, mana value 1, goes on top) is
  correct. Reinforcements: up to three creature cards from graveyard on top, one-shot. Hall of
  Heliod's Generosity: {1}{W},{T}, an enchantment card from graveyard on top, repeatable.
- The history claim "Conch Horn is the sixth and last RW card that puts a card from hand on top"
  holds: the probe (`o:"from your hand on top of your library"` and variants, id<=rw, no Game
  Changers) returns exactly Brainstone, Penance, Hidden Retreat, Conch Horn and Leashling, plus Scroll
  Rack by its exile wording.
- **Payload mana values:** Draco 16 (costs 12 with Plains + Mountain, correct), Blazing Archon 9,
  Searing Wind 9 (10 to any target), Gallifrey Falls // No More 9 off the stack (6+3, rulings),
  Blasphemous Act 9, Approach 7, Gisela 7, City on Fire 8, Fiery Emancipation 6, Leashling 6, Archon
  of Coronation 6. All correct.
- Gallifrey Falls: 4 to each creature, Alexander (5 toughness) survives. The fused ruling is quoted
  correctly: our targeted creatures are dealt 4 then phase out, even with less than 4 toughness.
  Note: casting both halves costs {4}{R}{R}+{2}{W} = 9 mana, and fuse works only from hand.
- Blasphemous Act kills Alexander; Flawless Maneuver first (free while we control a commander) saves
  the team. Elesh Norn's back face chapter III destroys our nonartifact non-Phyrexian permanents:
  the "never transform" warning is correct.
- Extra activations: Drumbellower, Thousand-Year Elixir ({1},{T} untap target creature),
  Magewright's Stone ({1},{T}, creature with a {T} ability), Village Bell-Ringer (flash, ETB untap
  all), Illusionist's Bracers (copy resolves first; re-stack between copy and original is correct;
  equip {3}).
- Amplifiers: Torbran +2 to a red source (Alexander is red-white, so red), Twinflame Tyrant doubles
  (3/5 flier), Gisela doubles and prevents half rounded up, City on Fire and Fiery Emancipation triple
  (both also triple our sources' damage to our own permanents and to us).
- Draw payoffs: Gleaming Splendor, Smuggler's Share (respond to its end-step trigger), Razorkin
  Needlehead (1 per opponent draw, so 3 per activation), Scrawling Crawler, Irencrag Pyromancer (both
  routes to a second draw check out), Rom and Leeta, Mikokoro.
- Pillowfort: Ghostly Prison {2}, Norn's Annex ({W/P}, payable with 2 life), Archangel of Tithes {1}
  while untapped, Baird {1} (2/4 vigilance), Windborn Muse {2}, Blazing Archon (absolute, if cast).
  Basilisk Collar on Alexander: deathtouch and lifelink on all his damage, including the tap hit.
  Archon of Coronation: correct, including the commander-damage and monarchy rulings.
- Retaliation: Deflecting Palm, Brash Taunter (to target opponent, {2}{R},{T} fight), Boros Reckoner
  (any target), Elesh Norn (front face; "loses 2 life unless they pay {1}").
- Protection: Flawless Maneuver, Your Temple Is Under Attack (indestructible: destroy and damage
  only), Clever Concealment (phasing of nonland permanents, convoke note correct), Swiftfoot Boots
  (hexproof, not shroud; our equipment can still target).
- Lands: Spectator Seating untapped with two or more opponents; Mikokoro "each player draws"; Reliquary
  Tower. Path to Exile shuffles its controller's library, not ours.
- **Bracket 2:** no Game Changers (probe of Sensei's Divining Top, Scroll Rack, Gisela, Fiery
  Emancipation, Elesh Norn, Court of Ire, Draco, Approach, City on Fire and others returned none). No
  tutors (Knight, Warhound, Archaeomancer's Map and Solemn fetch Plains or basics only). No two-card
  infinite: checked Top+Alexander, Top+Scroll Rack, Elixir/Magewright's Stone/Bell-Ringer/Drumbellower
  + Alexander (each untap costs mana or a card, or is once per step), Bracers+Elixir,
  Blasphemous Act+Elesh Norn (no interaction: Norn triggers on opponents' sources), Brash Taunter +
  Boros Reckoner fight (finite). Repercussion was correctly cut.
  **Flag for the table (not a two-card combo):** Boros Reckoner + City on Fire or Fiery Emancipation +
  an indestructible effect (Flawless Maneuver is free with Alexander out). Reckoner can target itself
  ("any target"); each self-hit is tripled and retriggers (1, 3, 9, 27...), so the damage pointed at
  one opponent can be made arbitrarily large. Derived from card text, three cards. Also Blasphemous
  Act + Brash Taunter is a 13-damage burst to one opponent (39 with City on Fire, then tripled again
  on Taunter's hit). Not infinite, but name both to the table at Bracket 2.

## Recount

**Signature route.** Outright hand-to-top re-stackers castable early: Penance, Scroll Rack,
Brainstone, Conch Horn = **4** (2 repeatable). Move to conditional: Hidden Retreat (needs an
instant/sorcery spell on the stack) and Leashling (needs a 6-mana cast first; it was also counted
twice, as both re-stacker and payload). Payloads of 6+ held in hand: Draco, Blazing Archon,
Searing Wind, Gallifrey Falls // No More, Blasphemous Act, Approach, Gisela, City on Fire, Fiery
Emancipation, Archon of Coronation = **10** (Leashling counted once, here).
Hypergeometric, 99-card library, 12 cards seen by turn 5:
- at least one of 4 re-stackers: 1 − C(87,4)/C(99,4) ≈ **40.9%**
- at least one of 10 payloads: ≈ **74.3%**
- both: 1 − 0.591 − 0.257 + 0.142 ≈ **29%** (recorded: 42%). Only Penance or Scroll Rack make it
  repeat: those two alone ≈ 22% by turn 5.

**Win turn.** 120 life across three opponents. A dead opponent is no longer an opponent, so random
targeting wastes only overkill, not whole hits. Hits needed per opponent (40 life):
- Draco 16 alone: 3 each, **9 hits**. With Torbran: 18, still 3 each. With Twinflame or Gisela: 32,
  2 each, **6 hits**. Both with a doubler: the damaged opponent chooses the order (Torbran ruling),
  so 16×2+2 = 34, still 2 each.
- A 9-mana-value payload alone: 5 each, **15 hits**; with a doubler 18, 3 each, 9 hits.
- One activation a round (no Drumbellower), first stacked hit about turn 6: Draco alone ends about
  turn 14; a 9 alone about turn 20. **Turn 12 needs Drumbellower (4 a round; Draco about 3 rounds
  after assembly) or a doubler plus Draco.** Court of Ire (7 a round, aimed), Razorkin (3 per
  activation) and Basilisk Collar life shorten it. Turn 12 is plausible only with a third piece, at
  about 29% to hold the first two by turn 5. Keep it labeled untested.

**Package sizes vs reasons.** Re-stackers 8: the 72% by turn 7 counts all eight; only 4 are early
unconditional hand-to-top cards. Pillowfort "plus Penance, Trouble in Pairs filed elsewhere":
remove both (corrected #3, #4). Retaliation 6: really 4 that respond to attacks (Palm, Comeuppance,
Taunter, Reckoner) plus Elesh Norn (opponent may pay {1}); Court of Ire is not one. Extra activations
6: Reveille Squad is opponent-dependent, so 5 reliable. Amplifiers: 5 effective (with Gisela and City
on Fire) is accurate.

**Cards that depend on an opponent's action (verb, can they decline?).**
- Tataru Taru ETB: "target opponent **may** draw": yes, they can decline. Static: "whenever an
  opponent draws ... if it isn't that player's turn": Alexander forces it, no.
- Elesh Norn: "loses 2 life **unless they pay {1}**": yes, by paying {1}.
- Norn's Annex / Ghostly Prison / Windborn / Baird / Archangel / Sphere: "can't attack you **unless
  their controller pays**": they choose; Annex payable in life.
- Trouble in Pairs "attacks you with two or more" / "casts their second spell": their choice. "Draws
  their second card": forced by Alexander on their turn, no.
- Reveille Squad, Deflecting Palm, Comeuppance, Brash Taunter, Boros Reckoner: need them to attack
  or deal damage to us: their choice.
- Gleaming Splendor, Smuggler's Share, Razorkin, Scrawling Crawler: forced by Alexander or Mikokoro,
  no.

## Attribute coverage (intel/aikido)

1. **Non-threatening presence: partial.** Alexander hands every player a card (and Gleaming Splendor,
   Mikokoro, Your Temple's deal mode), which reads friendly. But each tap deals 9-16+ to a **random**
   opponent, so the deck hits whoever the die picks, including a player the table wants alive.
   The draw punishers (Razorkin, Scrawling Crawler) turn the gift into damage. Visible City on
   Fire, Fiery Emancipation, Twinflame or Torbran mark us as the threat. The checklist's "don't
   cast payloads" helps; nothing makes the random hit look harmless.
2. **Disincentive: covered.** Ghostly Prison, Windborn Muse, Baird, Archangel of Tithes, Sphere of
   Safety, Norn's Annex (life-payable), Basilisk Collar on a 3/5 vigilance Alexander, Blazing Archon
   if cast, plus Gisela halving. Penance and Trouble in Pairs don't belong here. Monarch sources
   (Court of Ire, Archon of Coronation) pull attacks toward us.
3. **Retaliation: covered, thinner than filed.** Deflecting Palm, Comeuppance (kills attackers, no
   drain), Brash Taunter, Boros Reckoner, Elesh Norn (payable). Court of Ire is not retaliation.
4. **Reason to keep me around: covered.** Alexander's table draw on every activation, Gleaming
   Splendor's {2}{W} two-player draw, Your Temple's Strike a Deal, Mikokoro. Tension: the same draws
   cost opponents life with Razorkin and Scrawling Crawler.

## Anti-synergy with Alexander's text

- **Shuffles that scramble a stacked top:** Loyal Warhound (search is mandatory when an opponent has
  more lands), Knight of the White Orchid ("may"), Archaeomancer's Map, Solemn Simulacrum ("may").
  Chaos Warp shuffles our library if aimed at our own permanent. The deck's notes cover the first
  four; add Chaos Warp.
- **Random targeting:** Alexander can't aim. The plan steers the size of the hit, not the target: it
  can't finish a chosen player or spare an ally. Court of Ire, Searing Wind, Brash Taunter and
  Irencrag Pyromancer are the deck's aimed damage.
- **Approach of the Second Sun vs re-stacking:** every re-stack and one-shot top-setter keeps Approach
  from rising (corrected #5).
- **Sensei's Divining Top {T}:** puts mana value 1 on top (noted).
- **Leashling:** re-stacking removes our own blocker (corrected #1).
- **Own wipes:** Blasphemous Act kills Alexander; Gallifrey Falls exiles Drumbellower (2/1), Tataru
  (0/3), Razorkin, Irencrag (0/4), Baird (2/4), Boros Reckoner and the mana creatures, so it can
  dismantle the extra-activation and payoff packages it was meant to protect, unless it is fused
  with No More.
- **Symmetric draw:** each tap gives three opponents a card; only the payoffs make it asymmetric.
- **Monarchy (Court of Ire, Archon of Coronation):** monarchy invites attacks, against the
  fort-and-blocker posture.

## Re-pick suggestions

- **Hidden Retreat** (struck #1): cut or keep as a conditional instant-speed re-stacker (only
  during an instant/sorcery spell). Best swap: Marvin, Murderous Mimic (second copy of the tap
  ability for {2}; colorless, so no Torbran; summoning-sick without Thousand-Year Elixir), already the
  build's first alternate.
- **Reveille Squad** (corrected #8): its untap waits on an attack the fort prevents. Swap for Marvin
  if Hidden Retreat stays, or Brave the Sands (extra blocks for a Collar-equipped Alexander).
- **Court of Ire** (struck #3): keep as the aimed backup clock but refile it out of Retaliation.
  Fill Retaliation with Michiko Konda, Truth Seeker (attacker's controller sacrifices) or another
  attack-triggered punisher.
- **Sphere of Safety** (struck #2): with X about 2-4 it is a weaker Ghostly Prison. Keep with a
  corrected note, or swap for Archon of Absolution (flying, {1} tax, a body).
- **Leashling** (corrected #1): keep as a payload with an honest note, out of the re-stacker route.
- **Penance / Trouble in Pairs** (corrected #3, #4): keep both; rewrite the slot reasons.
- **Boros Reckoner** (Bracket flag): tell the table about the Reckoner + City on Fire/Fiery
  Emancipation + indestructible loop, or swap Reckoner for a retaliation card with a fixed target.
  Spitemare has the same "any target" self-loop, so it is no fix.
- **Win turn:** to move toward turn 10, the smallest change is a second repeatable re-stacker or
  untapper rather than more payloads. Marvin (above) and Ro Laren (2 to each opponent on our
  second draw each turn, which Alexander on our turn supplies) match the build's own suggestion.

## Profile checklist

- No unhelpful mana rocks: **met.** No card in the deck taps for mana as a noncreature artifact
  (Scroll Rack, Top, Brainstone, Conch Horn, Elixir, Magewright's Stone and Map do not).
- Target win turn 7-8: **missed** (turn 12, untested). The player's request for this deck allows
  a slower win on purpose. Report the miss anyway, with the smallest change above.
- Tutors avoided: **met** (land fetches only).
- Land destruction: **met** (none in the deck).
- Mana profile consistency: **met** (untapped or conditionally untapped duals, no taplands except
  Sundown Pass/Radiant Summit's conditions; no fetches).
- Export format archidekt: **not verifiable** by the auditor (no export artifact read).
