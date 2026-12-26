# Claims audit: Krenko's Tin Street Rally (krenko-030a)

2026-12-26. I am a fresh agent and had not seen the build. Blind: I read nothing
under `decks/` or other `eval/` folders. I checked every card in the deck and
every considered card I name below with `card_lookup`. I also used
`card_rulings` (Krenko, Two-Handed Axe, Talon Gates of Madara, Hexplate
Wallbreaker, Karlach, Eldrazi Monument) and `scryfall_search` (team phasing,
turn-3 haste options).

**Summary: 2 struck, 25 corrected.** No card's only reason was struck, so no
slot needs a replacement. The biggest finding is the signature count: by turn
3 it drops from 14 enablers (80%) to 5 (42%).

## Struck

1. **Signature: the five extra-combat cards counted as turn-3 enablers.**
   These are Karlach, Hexplate Wallbreaker, Relentless Assault, Seize the Day
   and Great Train Heist. None gives haste. Each only repeats an attack that
   is already happening, so none lets Krenko attack on the turn he lands. They
   are off the enabler list. Each keeps its Extra Combats slot reason, which
   holds.
2. **notes.md: "under the 80% target looks like a rounding edge".** This is
   moot because the recount is 42%.

## Corrected

Signature and Field Orders:
1. **Haste cards counted for turn 3.** This covers Swiftfoot Boots, Lavaspur
   Boots, Hero's Heirloom, Rising of the Day, Goblin Warchief and Goblin
   Chieftain. On three lands each needs a fourth mana on turn 3: Krenko costs
   {2}{R}, plus an equip cost of {1} or {2}, or a 3-mana haste card cast the
   turn before. So they give haste from turn 4 and on recasts.
   - Sol Ring and Skirk Prospector were not listed, but each casts Krenko on
     turn 2. Prospector does it on two lands by sacrificing itself for {R}.
     Krenko then attacks on turn 3.
   - Signature enablers are now: **Sol Ring, Skirk Prospector, Goblin
     Motivator, Arena of Glory, Hall of the Bandit Lord**.
   - Arena of Glory works on turn 3: pay {R} from another land, exert Arena
     for {R}{R}, then the third land gives 3 mana with haste.
   - Hall of the Bandit Lord enters tapped, so play it on turn 1 or 2.
2. **Checklist, turn 3: "haste from Lavaspur Boots or Swiftfoot Boots".**
   Rewritten as in item 1.
3. **Checklist: Karlach and Hexplate Wallbreaker "everything untaps".** Only
   the attacking creatures untap. With both out you get two extra combats but
   only one untap, so Krenko attacks twice, not three times. Per the Hexplate
   ruling, there is no main phase between combats, so no equips or sorceries.
4. **Checklist: equip in a set order "then Two-Handed Axe".** The equip order
   doesn't change the Axe math. The Axe doubles Krenko's power as its trigger
   resolves (ruling), so all static power already counts.
5. **Checklist: Delayed Blast Fireball "cast it later for 5".** The 5 is
   damage. The foretold cast costs {4}{R}{R}.
6. **Checklist: "small damage sweepers (Pyroclasm, Blasphemous Act)".**
   Blasphemous Act deals 13, which kills Krenko too.
7. **Checklist: War Drums "doesn't stop red or colorless blockers".** Menace
   isn't tied to color: it needs two blockers of any color. The color point
   holds only for Commander's Plate.
8. **"No team phasing outside Game Changers"** (packageWhy Protection, Field
   Orders, notes.md). No red or colorless card phases out a whole team at
   all. `id<=R f:commander otag:phasing` returns 6 cards, none team-wide.

Card notes and package reasons:
9. **Skullclamp, "a 1/1 token dies at once".** That holds only while no lord
   or Eldrazi Monument is out. With Chieftain, Bandit Lord, Rundvelt,
   Trashmaster or Monument out, a token has toughness 2 or more and survives
   +1/-1.
10. **Impact Tremors, "drains 5".** It deals 5 damage to each opponent; you
    gain no life.
11. **Krenko, Mob Boss, and the Bracket notes: "no untapper in the deck".**
    Seize the Day (untap target creature) and Great Train Heist (untap all
    your creatures) each untap him once. That is one more activation, not a
    loop. There is no repeatable untapper.
12. **Goblin Warchief, "about a quarter of the deck".** There are 15 other
    Goblin cards. That is a quarter of the nonland cards, or 15% of the 99.
    Fable's front face is not a Goblin spell.
13. **Win plan backup: Hellrider "pings every opponent".** It deals 1 damage
    to the player each attacker attacks, not to every opponent.
14. **packageWhy Interaction.** Goblin Cratermaker was listed as a repeatable
    Goblin sacrifice outlet, but it sacrifices itself, so it is one-shot.
    Vandalblast is a sorcery, not an instant. Arms Dealer is the only
    repeatable outlet.
15. **packageWhy Mana Advantage, "7 non-rock sources".** The 7 include Sol
    Ring, so 6 are non-rock.

Considered and cut:
16. **Champion's Helm.** The reason said Boots and Regalia "cost less to
    equip". All three equip for {1}. Boots and Regalia cost {2} to cast
    against the Helm's {3}.
17. **Metallic Mimic, "only tokens".** Any Goblin that enters after it gets a
    counter, token or cast. Krenko gets one only if recast.
18. **Bulk Up, "one-shot".** It has flashback {4}{R}{R}.
19. **Thornbite Staff, "infinite with Krenko, Mob Boss".** The loop also
    needs a creature to die. The deck has four free sacrifice outlets
    (Goblin Bombardment, Skirk Prospector, Goblin Trashmaster, Goblin
    Chirurgeon). That makes it a three-card loop, which is a profile matter,
    not a bracket one.
20. **Aggravated Assault, "loops with Brightstone Ritual".** Brightstone
    Ritual is a one-shot ritual and can't loop. In this deck the loop comes
    from Skirk Prospector sacrificing Krenko's tokens to pay {3}{R}{R}.
    Howlsquad Heavy at max speed would also do it.
21. **Beetleback Chief, "three 1/1s".** It is a 2/2 plus two 1/1 tokens.
22. **Goblin Ringleader, "about 20 Goblin cards".** There are 16 in the 99,
    which averages about 0.65 Goblins per four cards revealed.
23. **Herald's Horn, "a quarter of the deck".** It is a quarter of the nonland
    cards.

notes.md:
24. **"80% ... (14 enablers)" by turn 3.** It is 5 enablers and 42%.
25. **Thornbite Staff "infinite with Mob Boss".** It needs a sacrifice outlet
    too.

## Confirmed (highlights)

- **Two-Handed Axe ordering.** Put Krenko's trigger on the stack first and
  the Axe's on top, and power P makes 2P+1 Goblins. Rules relied on:
  - 603.3b: you order your own simultaneous triggers.
  - 608.1: the last trigger put on the stack resolves first.
  - 608.2h with the Axe ruling: "X is that creature's power as the triggered
    ability resolves". Krenko then reads his power when his own trigger
    resolves (his rulings).
- Krenko's tokens are not attacking and can't attack that combat, even with
  haste (ruling).
- All of these notes are correct as written: Andúril makes two tapped and
  attacking Spirits on a legendary creature, Hero's Heirloom, Lavaspur Boots,
  Commander's Plate, Brotherhood Regalia (ward {2} can be paid), Swiftfoot
  Boots (hexproof, not shroud), Sticky Fingers, Rising of the Day, Stoneforge
  Masterwork, Bravado, Quest for the Goblin Lord, Shared Animosity (ten
  attackers hit for 10 each), Purphoros, Roar of Resistance (symmetric
  trigger), Goblin Bombardment, Rose Room Treasurer, General Kreat,
  Siege-Gang Lieutenant, Legion Warboss, Moria Marauder, Rundvelt,
  Idol of Oblivion (not a rock), Mithril Coat, U.S.S. Defiant and Goblin
  Chirurgeon.
- Wrath of God and Damnation both say the creatures can't be regenerated.
- Talon Gates of Madara: {4} from hand at instant speed, and you reveal it
  until the ability resolves (ruling). Phasing takes Krenko's Equipment
  with him.
- Eldrazi Monument is sacrificed only if you control no creature (ruling).
- All lands match their notes.
- The commander-damage alternate holds: Blackblade or the Axe reaches 21 in
  three to four swings.
- Combat Celebrant with Reflection of Kiki-Jiki: {1} per combat for
  unlimited combats. It was rightly cut.

## Bracket 2 combo check

Bracket findings are rules. None:
- **No Game Changers.** Every card was checked; only Jeska's Will, which was
  left out, is flagged.
- **No two-card infinite.**
  - Reflection of Kiki-Jiki copies only nonlegendary creatures. None of the
    deck's creatures untaps it or makes extra combats when it enters or
    attacks.
  - Krenko, Mob Boss has only one-shot untappers.
  - Karlach and Hexplate Wallbreaker trigger only in the first combat.
- **No extra turns** and **no mass land destruction**.

**Multi-card board loops:** none in the deck. Rose Room Treasurer, Impact
Tremors, Purphoros, Kreat, Hellrider, Skullclamp and Bombardment are all
bounded by the tokens made.

## Drill 8 brief items

- **Opponent-dependent roles.** None. Brotherhood Regalia's and Lavaspur
  Boots' ward is "counter it unless that player pays": the opponent can pay
  through, which the Field Orders already say. No signature enabler needs an
  opponent's choice.
- **Recount.** Done above: 5 enablers, none counted twice.
- **Package sizes against their reasons.** Two were corrected: Interaction
  and Mana Advantage. Safe Attacks lists 7 "elsewhere" cards for a stated 8.
  The 8th is Eldrazi Monument (flying), so the count holds.
- **Works against the commander.** Skullclamp works against the Goblin lords
  (see correction 9). Nothing works against Krenko's own text.

## Suggestions for the builder (not swapped)

The signature chance by turn 3 is now 42%, under the 80% target. The
repeatable enabler is on record, and Krenko attacks unaided from the turn
after he lands. If the builder wants turn-3 attacks back, these cheap haste
cards fire on three lands. I checked each with `scryfall_search`:
- **Torch Courier** ({R} Goblin): sacrifice it to give Krenko haste.
- **Samut, Hazoret's Champion** ({1}{R}): team haste.
- **Generator Servant** ({1}{R}): sacrifice it for {C}{C} that gives a
  creature haste.
- **Axgard Cavalry** ({1}{R}): {T} to give a creature haste.
- **Crashing Drawbridge** ({2}): {T} to give the team haste.
- **Lightning Greaves** (equip {0}) also works on turn 3, but it was cut for
  shroud.

The weakest candidates to cut would be single-job cards. That choice is the
builder's.

## Profile checklist

These are profile findings (preferences), separate from the bracket
findings:
- **Mana rocks: met.** Sol Ring is the only rock and it is exempt. Its note
  now names turn-2 Krenko. Idol of Oblivion draws instead of making mana,
  and Treasure makers are not rocks.
- **Target win turn 7-8: met.** The plan targets turn 8, untested; there is
  no goldfish game on record.
- **Tutors avoided: met.** No card searches the library. The exile-top
  effects (Rundvelt, Outpost Siege, Marauder, Face-Breaker) are not tutors.
- **Land destruction (by hand): met.** There is no repeatable land
  destruction. Wild Magic Surge and Chaos Warp can hit one land once, and its
  owner gets a replacement.
- **Multi-card board loops (by hand): met.** None are in the deck.
  Aggravated Assault, Thornbite Staff and Combat Celebrant were left out.
- **Mana profile Consistency: met.** 27 Mountains plus 11 utility lands.
  Hall of the Bandit Lord always enters tapped and Den of the Bugbear and
  Dwarven Mine sometimes do, and each names its job. Arena of Glory and
  Castle Embereth enter untapped when you control a Mountain.
- **Export Archidekt: met.** `export.txt` is in Archidekt syntax.

No profile item was missed.
