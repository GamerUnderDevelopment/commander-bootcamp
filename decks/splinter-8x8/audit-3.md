# Claims audit 3: Splinter 8x8, eight-package restructure (2026-12-18)

Fresh auditor; had not seen the build. Scope: the restructure into eight packages
(no card changes), the `also` tags, `packageWhy`, the eight `pool` queries, and the
six new `considered` entries. Earlier findings in audit.md and audit-2.md were not
re-checked. Every card fact was checked with `card_lookup` / `card_rulings`; every
query was run with `scryfall_search` on 2026-12-18.

Package sizes check out: 10 + 5 + 5 + 16 + 5 + 7 + 6 + 8 + 37 lands = 99, matching
`structure`.

Odds: hypergeometric, 99-card library, at least one copy in 11 cards (turn 4) and
14 cards (turn 7):

| Cards in package | Turn 4 | Turn 7 |
|---|---|---|
| 5 | 45.2% | 54.1% |
| 6 | 51.6% | 61.0% |
| 7 | 57.4% | 66.8% |
| 8 | 62.5% | 71.9% |
| 9 | 67.0% | 76.2% |
| 10 | 71.0% | 79.9% |
| 16 | 87.2% | 93.0% |

Every odds figure in `packageWhy` matches this table (CA 71/80, Mana 45, Board 54,
Interaction 87, Ninja/Token 54 and about 70 with 8, Amplifiers 67, Protection 61 and
about 80 with 10, Evasion 62). None struck on arithmetic.

## Struck

1. **Card Advantage packageWhy: "plus Higure ... as also".** Higure's hit trigger is
   "search your library for a Ninja card ... put it into your hand": a tutor. The
   agreed definition excludes tutors. Remove Higure from the Card Advantage count and
   `also` (see Misplaced 2).
2. **Board Advantage packageWhy: "After a wipe, Foot Assault, Procession and Lightning
   Greaves rebuild fastest."** Only Foot Assault makes bodies after a wipe. Procession
   only doubles tokens that something else makes, and Greaves gives haste and makes no
   bodies. Suggested replacement: "After a wipe, Foot Assault rebuilds (doubled by
   Procession); Greaves lets a recast creature attack at once."

## Corrected

1. **Card Advantage packageWhy: "Oroku and Moon-Circuit draw 2 on their own hit."**
   Oroku: yes. Moon-Circuit Hacker: "you may draw a card. If you do, discard a card
   unless this creature entered this turn." It draws 2 only on the turn it ninjutsus in.
   After that, each hit loots twice for no extra cards.
2. **Card Advantage count.** Kaito, Cunning Infiltrator's only card effect is its +1
   "Draw a card, then discard a card", which is a loot (selection). Without Kaito CI the
   main package is 9 real card-advantage cards: 67% by turn 4 and 76% by turn 7.
   Counting Karai's return-to-hand as well gives 10 (71% / 80%), so the printed numbers
   hold only if Karai, not Kaito, is the tenth card.
3. **Mana packageWhy: "Sol Ring +2 from turn 1."** It costs {1} and taps for {C}{C}:
   net +1 on turn 1 and +2 on each later turn. (The card note already says this.)
4. **Mana packageWhy: "Ornithopter +1 from turn 2."** Ornithopter of Paradise is an
   artifact creature with a {T} mana ability. Cast on turn 2, it has summoning sickness
   and first makes mana on turn 3.
5. **Board Advantage packageWhy: "Thousand-Faced Shadow and Mirror Room copy the best
   creature."** Thousand-Faced Shadow copies "another target attacking creature", and
   only when it enters from your hand while attacking. Mirror Room copies any creature
   you control. Say "TFS copies the best attacker".
6. **Protection packageWhy: "Grand Abolisher (no responses on your turn)."** This
   repeats wording that audit 1 already corrected in the card note. The Oracle text says
   opponents can't cast spells or activate abilities of artifacts, creatures or
   enchantments during your turn. Land abilities, loyalty abilities and triggers still
   work.
7. **Considered, Donatello, Turtle Techie: "one card on entry ... a one-shot."**
   Donatello is a Mutant Ninja Turtle, so Splinter doubles its enter trigger: 2 cards if
   you control an artifact. April also gives a Clue. It is still a hard-cast 4-mana
   one-shot (no ninjutsu or sneak), so the cut can stand, but the reason undersells it.
8. **Considered, Mockingbird: "Copy effect from the Naga build; cut with that plan."**
   Mockingbird was never in this deck. It was in the separate `decks/splinter-ninjas`
   build. Reword to "from the splinter-ninjas Naga build; not carried over."
9. **Considered, Ninja's Blades.** The mechanics are right: the equipped creature is a
   Ninja, so the loot-and-drain trigger it grants is doubled. Two things are missing.
   The loot is selection, not card advantage (see Misplaced 7). The reason also omits
   Job select: it makes a 1/1 Hero token and attaches to it (rulings 2025-06-06), so the
   card brings its own 2/2 Ninja body. That body also triggers April and Wispdrinker.

Verified as written: Invasion of Kamigawa (it stuns on entry; Rooftop Saboteurs is a
flying Ninja that draws on hitting a player or battle; it must be defeated first) and
Phantasmal Image ("When this creature becomes the target of a spell or ability,
sacrifice it": Splinter's own {1}{U} counts).

## Misplaced cards

Under the agreed definitions (CA = extra cards, not selection or tutors; Mana = mana
beyond a land a turn; Board = bodies beyond one per card, not Treasures or Clues):

1. **Kaito, Cunning Infiltrator: main Card Advantage.** Its +1 is a loot (selection).
   It belongs in Ninja/Token Generation for its −2 2/1 Ninja token, with `also` Board
   Advantage. Its +1 unblockable is evasion, but the Evasion query doesn't return
   planeswalkers.
2. **Higure, the Still Wind: `also` Card Advantage.** It is a tutor, which the
   definition excludes. Keeping it as main Ninja/Token Generation is borderline: it
   finds Ninja cards but makes no bodies. Acceptable as "Ninja density" if the player
   agrees.
3. **Fallen Shinobi: `also` Interaction.** The query returns it only because "exiles
   the top two cards" matches `o:exile` for a Ninja. That exile hits the opponent's
   library, not a permanent. Not interaction; drop the tag.
4. **Bastion of Remembrance: `also` Board Advantage.** It makes one 1/1, so one body per
   card, not beyond. The query returns it on `o:"create a 1/1"` with `t:enchantment`.
   Drop the tag.
5. **Takenuma, Abandoned Mire: `also` Board Advantage.** The channel returns a creature
   card to your hand. That is Card Advantage, not Board. Also, every pool query has
   `-t:land`, so no query can return a land. The land `also` tags (Turtle Lair, Otawara,
   Eiganjo, Rogue's Passage, Takenuma) break the rule "also = the other package queries
   that return it". Either drop `-t:land` where it matters or note that land tags are
   by hand.
6. **Mirror Room // Fractured Realm: main Board Advantage.** Mirror Room makes one token
   copy, which is one body per card. The card's bigger effect is Fractured Realm, a
   7-mana trigger doubler, which is a Ninja Amplifier job. The Amplifiers query doesn't
   catch it (no "triggers an additional time" clause). Borderline: keep it in Board
   Advantage only if you count a copy of a Ninja as more than one body.
7. **Considered entries: Ninja's Blades in Card Advantage** (a loot is selection;
   better in Ninja/Token Generation for the Hero-turned-Ninja body). **Mockingbird and
   Phantasmal Image in Board Advantage**: each is a single creature that enters as a
   copy, so one body per card.

Missing tags (cards that do a package's job but lack the `also`; not misplacements):
- Black Market Connections should also have Card Advantage and Board Advantage (draw
  mode, changeling token).
- Orochi Soul-Reaver should also have Board Advantage (a manifest per player hit,
  doubled).
- Kaito, Bane of Nightmares should also have Interaction (−2 stun). The Interaction
  query misses it because his type line is Planeswalker, not Ninja.
- Spectral Sailor and Faerie Mastermind should also have Card Advantage (repeatable
  draw).

## Query results

| Package | Matches | Returns all assigned deck cards? | Verdict |
|---|---|---|---|
| Card Advantage | 224 | Yes: all 10 plus Higure and Karai | Usable but noisy (Swords, Vehicles, Ancient Silver Dragon). Higure gets in through `o:"into your hand"` from a tutor. |
| Mana Advantage | 528 | Yes: all 5 plus Phyrexian Altar | Too broad. The `t:artifact` and `mv<=2` arms pull in every rock and Signet (which the profile's rock rule forbids anyway) plus Path to Exile via otag:ramp. It misses ninjutsu/sneak cost reducers (Silver-Fur Master isn't returned). |
| Board Advantage | 189 | Yes: all 5 plus Foot, Naga, Bastion | Noisy: the `t:enchantment` arm returns off-theme enchantments (Mechanized Production, Forge Anew). Bastion is a false positive. |
| Interaction | 2,060 noncreature alone | Yes: all 16. Also returns Fallen Shinobi (false positive) | Far too broad to use as a pool; `otag:removal mv<=4` includes wipes and Aetherflux Reservoir. Misses Kaito, Bane of Nightmares. |
| Ninja/Token Generation | 53 | Yes: all 5 plus Kaito CI, BMC, Mirror Entity | Good size and on-theme. |
| Ninja Amplifiers | 531 | Yes: all 7 plus Thorin's Last Stand | Too broad: `o:"creatures you control get +"` returns every tribal lord. Misses Fractured Realm. |
| Protection | 164 | Yes: all 6 | Usable but noisy: `o:shroud` and `o:"phase out"` also return Oubliette, Void Winnower and opponent-phasing removal. |
| Evasion | 502 | Yes: all 8 plus TFS, Changeling Outcast, Ornithopter | Too broad, and it returns anti-synergy: defenders (Fog Bank, Flumph) and Hushbringer, which stops enter triggers. Add `-o:defender -!Hushbringer`. |

## Suggestions

Each card is in color, not a Game Changer, and was returned by that package's query
(at most 3 per package):

- **Card Advantage:** Enduring Curiosity (draws on any creature hit, including
  non-Ninja openers; comes back as an enchantment when it dies), Reconnaissance Mission
  (the same draw, with cycling), Bident of Thassa.
- **Mana Advantage:** Rev, Tithe Extractor (a Rogue for Thief; Treasure plus a stolen
  card per player hit), Orcrist, Goblin-cleaver (name Ninja: a Treasure per Ninja,
  Foot tokens included), Goldvein Pick (cheap Treasure equipment). All pass the rock
  rule because none is a mana rock.
- **Board Advantage:** Renewed Solidarity (name Ninja: +1/+0, and at end step copies
  each Ninja token that entered this turn, so the Foot tokens double), Court of Grace
  (monarch, which also turns on Keeper of Keys, plus a flyer each upkeep), Caretaker's
  Talent.
- **Interaction:** Deadly Rollick (free with a commander, like Flawless Maneuver), Path
  to Exile, An Offer You Can't Refuse.
- **Ninja/Token Generation:** Foot Chopper (a 1/1 flying Ninja token for 2 that can
  cash in for cards), Irregular Cohort (two changeling bodies), Flock Impostor (flash
  flying changeling).
- **Ninja Amplifiers:** Corpse Knight (drains on every creature entering, any power),
  Elas il-Kor, Sadistic Pilgrim (a 2-mana death drain), Funeral Room // Awakening Hall
  (a wipe-proof drain on an enchantment).
- **Protection:** Selfless Spirit (a 2-drop flyer that also starts ninjutsu; sacrifice
  for team indestructible), Voice of Victory (opponents can't cast spells on your turn,
  for 2), Guardian of Faith (already held from audit 2).
- **Evasion:** Invisible Stalker (a hexproof unblockable Rogue for Thief), Baleful Strix
  (flying, draws a card), Shoreline Looter (an unblockable Rogue).
