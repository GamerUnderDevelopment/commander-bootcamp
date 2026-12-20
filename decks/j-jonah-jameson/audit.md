# Claims audit: J. Jonah Jameson, Menace Treasure (Drill 8)

Fresh-agent audit, 2026-12-13. Source read: `jameson.deck.json` only. Every
card text below is from `card_lookup`; rulings from `card_rulings`; Game
Changer status from `scryfall_search is:gamechanger`.

Commander text: "When J. Jonah Jameson enters, suspect up to one target
creature. Whenever a creature you control with menace attacks, create a
Treasure token."

Totals: **1 struck, 13 corrected**, everything else confirmed.

## Struck claims (false)

1. **Chaos Warp note: "including enchantments red can't otherwise touch."**
   False for this deck: Wild Magic Surge reads "Destroy target permanent an
   opponent controls", which hits enchantments. Chaos Warp is the second
   any-permanent answer, not the only one. (Not the card's reason for being
   in the deck; repick: no card.)

## Corrected claims (partly true)

1. **Menace timing: "'Whenever you attack' / 'whenever this creature attacks'
   menace grants (Pyreheart Wolf, Battlesong Berserker, Frontier Warmonger)
   come too late"** (synergyPoints, signature.firedBy, considered: Pyreheart
   Wolf, Battlesong Berserker). True for the **first** combat only. All three
   grant menace "until end of turn", so in any **extra combat** that turn the
   creatures already have menace when attackers are declared again and JJJ
   triggers for each. Pyreheart Wolf gives the whole team menace for every
   later combat. Correct text: "Attack-trigger menace grants miss the first
   combat's Treasures but fire JJJ in every additional combat that turn."
   The deck runs six extra-combat cards, so the Pyreheart Wolf cut reason is
   overstated (see Re-pick).
2. **Relentless Assault note and checklist: "spend first-combat Treasures
   on more creatures/equips"** in the extra main phase. Creatures cast then
   are summoning-sick and cannot attack in the extra combat unless they have
   haste (Broadside Bombardiers, Smaug, Goldspan, Captain Lannery Storm,
   Frantic Scapegoat, blitzed Mayhem Patrol/Star Athlete, Ferocification's
   target, Sokenzan Spirits). Equips and Auras on creatures that attacked
   (and are untapped) do count. Same correction applies to the Seize the Day
   / World at War checklist line.
3. **Win plan primary: "an extra combat (... Seize the Day ...) declares
   attackers again for a second round of Treasures."** Seize the Day reads
   "Untap target creature": only one creature (plus vigilance/new hasty ones)
   attacks again. Karlach, Relentless Assault, World at War, Great Train
   Heist (mode 1) and Raphael untap the team; Seize the Day does not.
4. **Alchemist's Talent (win plan alternate): "level 3 needs {4}{R} on top
   of the 4-mana Class."** Levels must be gained in order (ruling: "You
   can't activate the second level ability... unless that Class is level
   2"). Level 3 costs {3}{R} + {1}{R} + {4}{R} = 11 mana total. Its two
   Treasures enter **tapped**.
5. **Alchemist's Talent in the "Treasure multipliers" role.** It does not
   multiply Treasure creation: it makes two once, and level 2 doubles the
   mana each Treasure makes. Its level 2 is the same granted ability as
   Goldspan Dragon's; the two do not stack.
6. **Galvanizing Tenor: "goads blockers away."** Goad forces attacks only
   (rulings); goaded creatures can still block in the combat Tenor attacks
   in. Correct text: "Goaded creatures must attack another player on their
   controller's turn and, without vigilance, are then tapped on your next
   turn." X = opponents you attacked this turn.
7. **Fiery Confluence / checklist: "1-damage mode hits your own X/1s
   (Whelp, tokens)."** It also kills **Ingenious Artillerist (3/1), a win
   piece**, plus Goldhound, Burnout Bashtronaut, Frantic Scapegoat, Deranged
   Whelp, Headsplitter's Assassin (2/1 equipped), Origin Assassins, Rats,
   Sokenzan Spirits.
8. **Wild Magic Surge: "a replacement of the same type."** The replacement
   only "shares a card type" (an artifact creature can be replaced by any
   artifact or any creature), is random, and is mandatory. It can be better
   than what you destroyed.
9. **Fable / Reflection of Kiki-Jiki: "copies a menace attacker (copy ...
   makes a Treasure)."** True for keyword menace if copied before attackers
   are declared; Reflection copies **nonlegendary** creatures only, and
   "Being suspected isn't a copiable value" (JJJ / Frantic Scapegoat
   rulings): a copy of a suspected creature has no menace.
10. **Convenient Target: "returns to hand for {2}{R}."** Only from the
    graveyard ("Return this card from your graveyard to your hand").
11. **Win turn 8.** Untested and optimistic for a table kill; see Recount.
    It needs roughly seven specific pieces at once.
12. **afterWipe: Alchemist's Talent level 3 + Fiery Confluence + refill
    "is the noncreature path."** It is a grind, not a kill path: 11 mana of
    Class investment, then each spell paid with Treasure mana deals its mana
    value to each opponent; Fiery Confluence adds 6 each once. Against 40
    life per opponent this is many turns. Treasures do survive creature
    wipes (confirmed).
13. **Signature enablers / deck_check "33 cards work alone."** Frillscare
    Mentor is conditional: its counter needs a "non-Human creature you
    control", and JJJ (Human Citizen) and Mentor itself (Human Warrior) are
    not eligible; 10 other creatures in the deck are Human. Headsplitter and
    Origin of the Hidden Ones are delayed (token is summoning-sick; chapter
    II comes a turn later). See Recount.

## Confirmed (brief)

- Commander: JJJ can target himself with his ETB; suspected = menace + can't
  block; suspecting again does nothing (rulings). Alone he fires the
  trigger from turn 4; with a turn-1/2 menace creature, on turn 3.
- Trigger timing: condition checked as attackers are declared (consistent
  with the Raid Bombardment ruling). Static grants (Goblin War Drums,
  Equipment, Auras, suspect), Ferocification's beginning-of-combat trigger,
  Gorilla War Cry ("only during combat before blockers are declared"; ruling:
  any combat phase) and Demoralize (instant) cast in beginning of combat,
  and Daily Bugle Building's Smear Campaign (sorcery speed, legendary only)
  all apply before declaration.
- Ragavan (Kari Zev ruling: "never declared as an attacking creature"),
  Origin chapter III tokens and mobilize tokens (Shock Brigade ruling) make
  no Treasure.
- Karlach: no main phase between combats (ruling); same for Great Train
  Heist mode 1 (ruling) and Raphael.
- Reckless Fireweaver: 1 per artifact to each opponent. Ingenious
  Artillerist: "that much" per batch, so separate JJJ triggers are separate
  batches. Academy Manufactor: N tokens become N of each (ruling); with
  Xorn applied first, 2 Clue + 2 Food + 2 Treasure per trigger.
- All other card notes match card text: Goblin War Drums, Smaug, Burnout
  Bashtronaut, Frantic Scapegoat, Deranged Whelp, Kari Zev, Mayhem Patrol,
  Broadside Bombardiers (2 + MV 0 = 2), Vincent, Star Athlete (opponent
  "may sacrifice"; flagged optional correctly), Redcap Gutter-Dweller,
  Person of Interest, Edgewall Pack, Ghost-Spider (attack trigger, through
  blockers, defending player only), Raphael, Ogre Chitterlord, Ferocification,
  Gorilla War Cry, Demoralize, Billy Club, Frillscare Mentor's activated
  ability, Headsplitter, Origin chapter I, Goldhound, Generous Plunderer,
  Qo'noS Quartermaster, Captain Lannery Storm, Xorn, Beamtown Beatstick,
  Goldspan, Professional Face-Breaker, Lightning, Heroes for Hire, Light Up
  the Stage, Inspired Tinkering, Tectonic Giant, Outpost Siege (Khans),
  Hedron Detonator (target opponent), Sticky Fingers, Abrade, Untimely
  Malfunction, Mizzium Mortars overload {3}{R}{R}{R}, Fiery Confluence 3x2,
  Hell to Pay, Sokenzan, Fountainport, Daily Bugle Building.
- Protection: U.S.S. Defiant (flash, phases itself + up to one creature you
  control), Talon Gates ({4} from hand, no timing restriction; ETB phases
  out up to one target creature), Swiftfoot Boots (hexproof, not shroud,
  stops no wipe). Phasing beats destroy, exile, -X/-X, damage and sacrifice
  for the phased creature only; Auras/Equipment phase with it (rulings).
  The wipe matrix's statement that nothing saves the whole board is
  accurate. No land enters tapped.
- Lightning Greaves cut reason (shroud vs own Auras/Equipment/Smear Campaign)
  is correct.

## Recount

**Signature enablers (33 listed, none counted twice):**
- Outright, menace keyword creatures (18): Goldhound, Generous Plunderer,
  Qo'noS Quartermaster, Professional Face-Breaker, Lightning, Burnout
  Bashtronaut, Deranged Whelp, Kari Zev, Mayhem Patrol, Broadside
  Bombardiers, Vincent, Star Athlete (menace is mandatory; only its attack
  trigger is optional), Redcap Gutter-Dweller, Galvanizing Tenor, Edgewall
  Pack, Ghost-Spider, Raphael, Ogre Chitterlord.
- Outright, self-suspect (3): JJJ, Frantic Scapegoat, Person of Interest.
- Grants that need any creature (8): Goblin War Drums, Convenient Target,
  Ferocification, Gorilla War Cry (one-shot), Demoralize (one-shot),
  Beamtown Beatstick, Sticky Fingers, Daredevil's Billy Club.
- Grant limited to legendary creatures (1): Daily Bugle Building.
- Delayed (2): Headsplitter, Origin of the Hidden Ones.
- Conditional (1): Frillscare Mentor (non-Human target only).
- Outright total 30 (21 bodies + 9 grants incl. DBB); 33 with delayed and
  conditional. The 80% by-turn-3 target is still met comfortably.

**Win-turn arithmetic (120 total opponent life, 40 each):**
- Each JJJ Treasure with Fireweaver = 1 to each opponent (3 total). With
  Fireweaver + Artillerist = 2 each. Add Xorn = 4 each. Manufactor + Xorn +
  both = 12 each per attacker.
- Typical strong turn 8: JJJ + 5 menace attackers (~13 power), War Drums,
  Fireweaver, one team-untapping extra combat: 12 Treasures = 12 to each
  opponent (36 total) + ~8 unblocked combat damage per combat into one
  opponent (menace still loses to double blocks) ≈ 52 of 120. Not a kill.
- Add Artillerist: 24 each + combat ≈ 88 of 120. Still not a kill.
- Add Xorn (or Manufactor): 48 each from pings alone: table kill.
- So the turn-8 kill needs JJJ + team menace + ~6 attackers + a team extra
  combat + both converters + a multiplier (≈7 specific pieces, the two
  converters being a 1/3 and a 3/1). Realistic: one opponent dies turn 8,
  table turn 9-10. Removal on Fireweaver/Artillerist, or a sweeper, pushes
  it further. Record the turn as "8 (needs both converters + multiplier);
  9-10 typical" until a goldfish shows otherwise.

**Package sizes vs reasons:** extra combats 6 (reason "six extra-combat
cards already" holds, but Seize the Day is a one-creature extra combat);
protection 3 covering one creature each (deck says so); converters 8.

## Bracket check (Bracket 2)

- **Game Changers: none.** `is:gamechanger id<=R` returns 15 cards (Ancient
  Tomb, The One Ring, Jeska's Will, Mana Vault, Chrome Mox, Gamble, Mox
  Diamond, Underworld Breach, Field of the Dead, Grim Monolith, Lion's Eye
  Diamond, Glacial Chasm, Mishra's Workshop, Tabernacle, Panoptic Mirror);
  none is in the deck. Explicit probe of Fable of the Mirror-Breaker,
  Goldspan Dragon, Bonehoard Dracosaur (with Jeska's Will as positive
  control) returned only Jeska's Will. A second probe of 16 other suspects
  (Smaug, Alchemist's Talent, Academy Manufactor, Xorn, Chaos Warp, Fiery
  Confluence, Karlach, Raphael, etc.) returned none.
- **Tutors: none.** No library search in the deck (Headsplitter creates a
  token; no land fetches either).
- **Extra turns: none.** **Mass land destruction: none** (Vandalblast
  overload is artifacts you don't control). Land-destruction profile item:
  met (no land destruction at all).
- **Loops: none found.** Every extra combat is one-shot or once per turn:
  Karlach ("if it's the first combat phase"), Raphael ("for the first time
  each turn"), Great Train Heist (one cast), Relentless Assault, Seize the
  Day (cast + one flashback, then exiled), World at War (one rebound).
  Nothing in the deck lets Treasures rebuy or reactivate an extra combat
  (Aggravated Assault is correctly absent). Reflection of Kiki-Jiki copies
  only nonlegendary creatures, so it cannot copy Karlach or Raphael, and no
  untapper for it is in the deck. Xorn + Academy Manufactor is a finite
  multiplier. Theoretical max is about seven combats in one turn with every
  card, finite.
- Stacked extra combats with Treasure pings can still end a game from a
  modest board; worth a pre-game mention to the table, not a bracket breach.

## Anti-synergy (cards working against JJJ or each other)

- **Fiery Confluence mode 1** kills Ingenious Artillerist and the X/1 menace
  bodies and tokens (see Corrected 7).
- **Frillscare Mentor** can't target JJJ or itself; 10 other deck creatures
  are Human.
- **Frantic Scapegoat** passing suspect moves menace rather than adding it:
  net zero Treasures unless the new creature is the better attacker.
- **Reflection of Kiki-Jiki**: copies of suspected creatures are not
  suspected (no menace); legendary creatures can't be copied.
- **Goldspan Dragon + Alchemist's Talent level 2**: same granted ability,
  no stacking.
- **Generous Plunderer** ramps the targeted opponent (tapped Treasure).
- **JJJ self-suspect / Convenient Target / Person of Interest / Scapegoat**:
  suspected creatures can't block; the deck has few blockers left after a
  self-suspect turn (acknowledged in the checklist).
- **Relentless Assault / Seize the Day**: new creatures cast in the extra
  main phase can't join the extra combat without haste.
- **Gorilla War Cry / Demoralize** also give opponents' creatures menace
  until end of turn; harmless on your own turn.
- Three lands (Daily Bugle Building, Talon Gates, Fountainport) make only
  colorless untapped; acceptable with 32 Mountains.

## Re-pick suggestions

One entry per struck/corrected claim:
1. Chaos Warp (struck note): keep; new reason "second any-permanent answer,
   no target restriction (hits your own if needed)". Repick: no card.
2. Attack-trigger menace timing: re-open the Pyreheart Wolf cut. It turns
   every extra combat into a full-team Treasure round and has undying. Candidate
   swap for Seize the Day (item 3).
3. Seize the Day: weakest extra combat (one creature). Candidates verified
   by `scryfall_search` (non-GC, one-shot, untap the team): **Overpowering
   Attack** (freerunning {2}{R} after JJJ, Vincent or an Assassin token deals
   combat damage; untaps all creatures that attacked), **Own the Day**
   ({1}{R}{R} after attacking all three opponents). Or Pyreheart Wolf.
4-5. Alchemist's Talent: keep with corrected note (two tapped Treasures,
   mana doubler, level 3 = 11 mana total); move it out of "Treasure
   multipliers" to mana advantage. Repick: no card.
6. Galvanizing Tenor: keep as a 4-mana 4/3 menace body; rewrite note.
7. Fiery Confluence: keep; checklist must name Artillerist as a casualty.
8. Wild Magic Surge: keep; rewrite note.
9. Fable: keep; add the suspected-copy and nonlegendary caveats.
10. Convenient Target: keep; note says "from graveyard".
11. Win turn: no card; restate the turn per the Recount and confirm with a
    goldfish (Drill 10).
12. afterWipe: no card; describe it as a grind, or name Pyreheart
    Wolf/Treasure refill + JJJ recast as the realistic recovery.
13. Frillscare Mentor: keep as conditional enabler and +1/+1 Treasure sink;
    mark it conditional in the enabler list.

## Profile checklist

- No plain mana rocks: **met.** No noncreature artifact that taps for mana
  (Goldhound is an artifact creature; U.S.S. Defiant and Equipment don't
  tap for mana).
- Target win turn 7-8: **partly met / at risk.** Turn 8 needs ~7 pieces;
  typical is 9-10 (see Recount). Untested.
- Tutors avoided: **met** (none).
- Bracket 2 land destruction: **met** (none).
- Mana profile consistency: **met** (36 untapped lands, 33 red sources).
- Export format archidekt: **not verifiable from the deck file**; confirm
  `deck_export` ran.
