# Claims audit: Dina, Soul Steeper (Golgari life drain), v0.1.1 rules

Fresh agent that had not seen the build, 2026-12-19. Every nonland card, every utility land,
every considered card and the combo candidates were checked with `card_lookup`; rulings
pulled for Dina, Chatterfang and Vein Ripper.

**Summary: 0 struck, 10 corrected.** No card's only reason was struck; no replacement needed.

## Corrected

1. **Backup win plan**: "fliers with lifelink (Vampire Nighthawk, Falkenrath Noble, Vein Ripper)".
   Only Vampire Nighthawk has lifelink. Falkenrath Noble and Vein Ripper are fliers whose gain
   comes only from creatures dying. (No card: win-plan wording.)
2. **Primary win plan**: Chatterfang listed among fodder that "supplies bodies every upkeep".
   Chatterfang makes no tokens itself; it adds a Squirrel whenever another token is created
   (rulings: all token kinds, Food and Treasure included). (No card.)
3. **Liliana, Dreadhorde General**: "Draws on every creature death". Only creatures you control.
   Kept.
4. **South Wind Avatar**: "Gains life equal to each dying creature's toughness". Only *another
   creature you control* dying; not its own death, not opponents' creatures. Kept.
5. **Wood Elves**: "Untapped Forest (Overgrown Tomb counts)". Overgrown Tomb still enters tapped
   unless you pay 2 life. Kept.
6. **Sol Ring**: "turn-2-3 Dina plus a drain on the same turn". {C}{C} can't pay the {B} of
   Blood Artist, Zulaport, Bloodwitch or Vraan. Turn 2 with Sol Ring is Dina plus a colorless play
   (Dina's {1} outlet, Witch's Oven, Skullclamp); Dina plus a drain is turn 3. Kept: its slot
   reason is the profile's Sol Ring exemption.
7. **Signature enabler Essenceknit Scholar** (counted as a Pest maker). Its Pest reads
   "Whenever this token attacks, you gain 1 life", not a death trigger. Sacrificing it to Dina
   gains nothing; it fires Dina only by attacking, a turn after entering. Still self-sufficient,
   so the 17-enabler count and 83% stand. Kept (slot reason is card draw, which is true).
8. **notes.md mana profile**: "Only Deathcap Glade enters tapped early". Woodland Cemetery (no
   Swamp/Forest yet), Necroblossom Snarl (no Swamp/Forest card to reveal) and Overgrown Tomb
   (unless 2 life) can also enter tapped early. None always enters tapped, so the Consistency
   profile is still met. (No card.)
9. **Drain amplifiers package reason and synergy point**: "each doubles the drain per life-gain
   event". Each extra pinger adds 1 from each opponent per event; Sanguine Bond and Enduring
   Tenacity add the amount gained from one target opponent. (No card.)
10. **Considered: Sephiroth, Fabled SOLDIER**: "drains like Vengeful Bloodwitch". Sephiroth
    triggers on any *other* creature dying, opponents' included (broader than Bloodwitch, but not
    its own death). The cut still stands on mana value and the emblem condition. (No card.)

Also fixed: Vein Ripper's note had a garbled em dash after "Ward" (encoding damage).

## Confirmed (highlights)

- Dina: {B}{G} 1/3; triggers once per life-gain event, 1 from each opponent (rulings). Not a
  Game Changer. Dina + Zulaport + Marauding Blight-Priest = 3 from each opponent per sacrifice.
- All death drains (Blood Artist, Zulaport, Bloodwitch, Bastion, Cauldron, Falkenrath, Vein
  Ripper, Vraan), all extra pingers, all life-gain sources, fodder and outlets read as noted.
- Vein Ripper triggers for its own death too (ruling). Meathook X>=3 kills Dina (1/3).
- Protection notes (Heroic Intervention, U.S.S. Defiant phasing, Plaza of Heroes, Awakening Hall
  {6}{B}{B}) and the wipe matrix are correct.
- All other considered-and-cut reasons checked out against card text.

## Combo / bracket check

- Exquisite Blood and Bloodthirsty Conqueror ("whenever an opponent loses life, you gain that
  much life") each loop infinitely with Dina: correctly excluded at Bracket 2.
- No two-card infinite in the 100: no card in the deck gains life on an opponent's life loss.
  Chatterfang with Witch's Oven, Gilded Goose or Skullclamp is capped by tapping or mana.
- Bracket findings: none (no Game Changers, no non-land tutors, no two-card combo).

## Drill 8 brief items

- Opponent-dependent role cards: only the three listed conditionals (The Meathook Massacre gain
  needs an opponent's creature to die; Essence Warden; Scavenging Ooze). No "may" give-aways.
- Enabler recount: 17, none counted twice (Essenceknit by attacking only, see 7).
- Package sizes match their reasons (deck_check by turn 7: 76/72/80/61/76/72/76/37; removal about
  69% by turn 5).
- Card working against the commander: The Meathook Massacre at X>=3 kills Dina; already in the
  Field Orders.
- Win after the deck's own wipes (Meathook, Liliana -4): Bastion, Cauldron, Funeral Room,
  Sanguine Bond and Meathook survive. Confirmed.

## Profile checklist

| Item | Result | Why |
|---|---|---|
| Mana rocks | met | Sol Ring only, exempt (ruled 2026-12-14). Oven, Skullclamp, Cauldron, U.S.S. Defiant don't tap for mana. |
| Target win turn 7-8 | met (on paper) | Turn 8, untested; no goldfish logged. |
| Tutors | met | Land searches only (Sakura-Tribe Elder, Wood Elves, fetches, Prismatic Vista). |
| Bracket 2 land destruction (by hand) | met | No repeatable LD; Assassin's Trophy / Beast Within hit a land once at most. |
| Multi-card loops (by hand) | met | No altars, no life-loss-to-gain cards; the finish stops when fodder runs out. |
| Mana profile: Consistency | met | No land always enters tapped; utility lands name their roles. Watch item: four colorless-leaning utility lands against BBB costs. |
| Export format: archidekt | met | export.txt is in Archidekt format. |

No profile misses.

Warnings left standing (from newer rules or already explained in notes.md): no exile or
-X/-X/sacrifice wipe answer beyond U.S.S. Defiant and sacrificing in response; one-query-per-
package and synergy-point queries come from newer rules.
