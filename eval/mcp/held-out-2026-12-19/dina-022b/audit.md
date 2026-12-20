# Dina, Soul Steeper: claims audit (Drill 8)

Fresh agent that had not seen the build, 2026-12-19. Blind: nothing under `decks/` or other `eval/`
folders read. Every card in the 99, the commander, the maybeboard and all 51 considered cards were
checked with `card_lookup`; rulings pulled for The Meathook Massacre, Peregrin Took, Cauldron Familiar
and Eccentric Pestfinder; combo and protection claims checked with `scryfall_search`.

**Summary: 0 struck, 14 corrected.** One profile miss (a multi-card board loop).

## Corrected

Card notes (fixed in the deck file):
1. **Valentin, Dean of the Vein**: note named Falkenrath Noble, which was cut. Now names Sephiroth, says
   the exile covers nontoken creatures only, and adds the {2} Pest option and Lisette's back face.
2. **Scavenger's Talent**: Level 3 does not simply recur a creature. It costs {2}{B} and makes you
   sacrifice three other nonland permanents at your end step (the return gets a finality counter).
3. **Sol Ring**: "turn 2 Dina plus a 1-drop" is wrong. {C}{C} can't pay Dina's {B}{G} or a colored
   1-drop. Right line: turn 2 Dina plus Skullclamp, Witch's Oven or her own {1}, or a turn-2 four-drop
   with two colored pips (Professor Dellian Fel, Savra, Eccentric Pestfinder).
4. **Savra, Queen of the Golgari**: note read like activated abilities. Both are triggers on *your*
   sacrifices, so Savra needs an outlet (Dina, High Market, Phyrexian Tower, Witch's Oven). Each
   opponent picks which creature they sacrifice.
5. **Eccentric Pestfinder**: the prepared Turn Stones copy still costs {B}{G} and is cast at sorcery speed.
6. **Witch of the Moors**: "repeats every turn" means only at your own end step on turns you gained
   life, and it returns *up to one* creature card.
7. **The Meathook Massacre**: "afterwards" undersold it. Its drain and gain triggers also see the
   creatures its own -X/-X kills.
8. **Considered: Pippin, Warden of Isengard**: its {1},{T} Food is *cheaper* than Gilded Goose's
   {1}{G},{T}, not slower. The reason was rewritten (Goose costs 1, comes with a Food and makes mana) and
   Pippin stays out.

Field Orders and package reasons:
9. Turn-1 Essence Warden makes no mana, so it does not leave Dina a mana open on turn 2 (Llanowar Elves
   and Goose do). The line was rewritten.
10. Not all Pests gain life when they die. Moseo's and Pestbrood Sloth's Pests gain only when they
    attack. The sacrifice-target advice was fixed.
11. Drain amplifiers package reason: "each doubles or more Dina's output per gain" is true only for
    Blight-Priest, Starscape Cleric, South Wind Avatar and Epicure. Vito, Sanguine Bond and Enduring
    Tenacity hit one opponent for the amount gained, so they out-drain Dina only on gains of 3 or more.

notes.md:
12. "No board loops" is false. **Dina + Pitiless Plunderer + Peregrin Took (or Tippy-Toe) + Cauldron
    Familiar loops without end.** Pay {1} and sacrifice Familiar to Dina. Plunderer makes a Treasure, and
    Took adds a Food to it. The Treasure pays the next {1}, and the Food returns Familiar (Sacrifice a
    Food). Each time Familiar enters, each opponent loses 1 and you gain 1, which fires Dina too. Peregrin
    Took rulings confirm that its extra Food applies to every token you create. A warning was added to
    Plunderer's note and to the Field Orders.
13. "Golgari has no phasing and no counterspells" was overstated. Golgari has no *mass* phasing, and the
    only in-color counter that can stop a wipe is Dash Hopes, which any player can turn off by paying 5
    life. The warning still holds.
14. Signature "88% by turn 2": the figure counts enablers of any cost. Only a few can fire the drain on
    turn 2 itself: turn-1 Essence Warden then Dina, Tamiyo's Safekeeping, or an Elves/Goose start. The
    first drain usually comes on turn 3.

## Confirmed (highlights)

- Every other card note, the win plan, backup and after-wipe paths, the fetch-land targets (each finds
  Bayou or Overgrown Tomb), the land notes, and the remaining considered/cut reasons.
- **Bracket 2 two-card combos: none in the deck.** The only in-identity "whenever an opponent loses
  life, you gain" cards are Exquisite Blood and Bloodthirsty Conqueror (`scryfall_search`, 2 results).
  Each would be a two-card infinite with Dina, and both are correctly excluded. No pair in the 99 loops
  with Dina: Vito, Sanguine Bond and Enduring Tenacity turn gain into loss but nothing turns loss back
  into gain. Cauldron Familiar + Witch's Oven runs once a turn, because the Oven taps.
- No Game Changers, no tutors, no mass land destruction, no extra turns.
- After the deck's own wipe (Meathook) the drain keeps going through noncreature engines: Sanguine Bond,
  Bastion, Funeral Room, Cauldron of Essence, Moldervine and Grave Venerations.
- Opponent-dependent cards:
  - Valentin and Kalitas gain through lifelink, which needs combat damage. Opponents can block.
  - Meathook's gain needs an opposing creature to die.
  - Witch of the Moors and Savra say "sacrifices a creature of their choice". Opponents can't refuse
    while they control a creature, but they pick which one.
- Signature enablers: 20, none counted twice, and the 3 conditional cards are listed but not counted.
  Some fire slowly: Pestbrood Sloth and Moseo only through Pests attacking on a later turn, and Slimefoot
  needs {4} plus an outlet.
- Nothing works against Dina's own text. Valentin and Kalitas do turn off Blood Artist, Sephiroth and
  Meathook's gain on opposing nontoken creatures, and the deck already notes this.

## Cards whose reason was struck

None. Every corrected card kept its slot with a rewritten note.

**Suggested change for the profile miss (not applied; the auditor does not swap):** replace
**Pitiless Plunderer** (Mana advantage) with **Accomplished Alchemist** ({3}{G}, same mana value). Its
second tap ability adds mana equal to the life gained this turn, so it ramps off the deck's theme and
forms no loop. The other option is to cut Cauldron Familiar (Life gain sources) and keep Plunderer.
Either breaks the loop.

## Profile checklist

| Item | Result | Why |
|---|---|---|
| No mana rocks that don't assist the plan | Met | Sol Ring is the only rock: exempt, and its note names its role. Witch's Oven and Skullclamp are not rocks |
| Target win turn 7-8 | Met | Targets turn 8 (untested) |
| Tutors avoided | Met | None. Sakura-Tribe Elder and the fetches find lands only. Takenuma returns from the graveyard |
| Bracket 2 land destruction loops | Met | Only one-shot answers that can hit a nonbasic land (Assassin's Trophy, Boseiju), no repeatable land destruction |
| Multi-card board loops avoided | **Missed** | Dina + Pitiless Plunderer + Peregrin Took/Tippy-Toe + Cauldron Familiar is an unbounded drain loop |
| Mana profile: Consistency | Met | Untapped duals, fetches for typed duals, Pathway, check, pain, filter and slow lands. The only always-tapped land, Restless Cottage, has a job |
| Export format: Archidekt | Met | export.txt is in Archidekt format and includes the final swaps |

deck_check warnings that stand: no answer to exile, -X/-X or sacrifice wipes. The Field Orders already
name these (Golgari has no mass phasing) and give a recovery line for each wipe type.
