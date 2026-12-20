# Dina, Soul Steeper: build notes (held-out run, 2026-12-19)

Request: "Dina, Soul Steeper, Golgari life gain/drain". Personal profile, Bracket 2 (profile default),
Consistency mana profile, Archidekt export. Built with mtg-deck 0.2.2 (content c7f88141a56a).
Blind: no decks/, no other eval/ folders read.

## Proposals in place of player sign-off

- **Bracket 2**: profile default, not changed.
- **Template: 8x8.** Drill 2's overlap test: life-gain source query (`otag:repeatable-lifegain`,
  655 cards) and the sacrifice source query (`(otag:death-trigger or otag:repeatable-token-generator)
  t:creature`, 946 cards) share 108 cards (11%), so the sacrifice ability counts as a second value
  source. Life gain alone would also fill a default plan pool, so this was close; the 8x8 was taken
  because it gives the fodder and the drain amplifiers fixed shares. 37 lands (2-drop commander, low
  curve, 9 mana-advantage cards).
- **Win plan**: drain out with Dina plus extra copies of her trigger and amount converters; backup is
  aristocrats death drains; after a wipe, the noncreature drains (Sanguine Bond, Bastion, Funeral Room,
  Cauldron of Essence, Moldervine, Enduring Tenacity as an enchantment) and Awakening Hall.
  **Target turn 8 (untested)**, at the Bracket 2 floor and inside the profile's 7-8.

## Packages (99 cards)

Lands 37 | Life gain sources 11 | Drain amplifiers 7 | Death payoffs 8 | Board advantage 8 |
Card advantage 8 | Mana advantage 9 | Interaction 9 | Protection 2.
Every card comes back from its own package's compound query (checked with name filters).

## Key decisions

- Synergy points: Gains life (`otag:repeatable-lifegain`), Makes creature tokens, Pays off deaths,
  Pays off life gain. Note the "Gains life" point nearly equals the Life gain package itself, so it
  adds a point to almost every card in that package. It still separates cards in the other packages.
- **Bracket findings (rules):** Exquisite Blood and Bloodthirsty Conqueror each form a two-card infinite
  with Dina (opponent loses life -> you gain -> Dina drains). Both are excluded, and the Drain amplifiers
  query filters out "whenever an opponent loses life". No tutors. No land destruction. No Game Changers.
- **Profile findings (preferences):** Sol Ring is the only rock (exempt by the profile). Cauldron Familiar
  plus Witch's Oven repeats only once a turn, because the Oven taps. *Audit correction:* there is a board
  loop. Dina + Pitiless Plunderer + Peregrin Took (or Tippy-Toe) + Cauldron Familiar repeats without end:
  each Treasure from Plunderer arrives with a Food, the Treasure pays Dina's {1} and the Food returns
  Familiar, and each return drains. Not a two-card combo, but a profile miss (multi-card loops avoided at
  Bracket 2).
- Swaps during the build: Nadier's Nightblade in for Falkenrath Noble (also fires on Food and Treasure
  tokens leaving); Savra in for Feed the Swarm (Savra is a repeatable edict and gain engine; Pests are
  black and green, so they trigger both of its abilities).
- Interaction picks below the top tier: Assassin's Trophy, Infernal Grasp and Putrefy scored 1 point.
  They were kept over higher scorers (Gumdrop Poisoner, Nightmare's Thirst, Cavalier of Night, Seize the
  Soul, Invasion of Ulgrotha) because they are cheap, unconditional instants. The reasons for the cards
  left out are in `considered`. deck_check flags a considered entry for any card still in the deck, so
  the reasons for these three are recorded here.
- Anti-synergy notes: Valentin and Kalitas exile opposing nontoken creatures instead of letting them
  die. That turns off Blood Artist, Sephiroth and Meathook's gain for those creatures; it is written on
  the cards and in the Field Orders. Meathook's -X/-X hits the deck's own board too. Dina does not read
  the library, so fetches and Sakura-Tribe Elder are no problem.
- The two wipe warnings stand: Golgari has no mass phasing, and its only in-color counter that can stop a
  wipe is Dash Hopes, which any player can turn off by paying 5 life (audit correction: "no phasing and no
  counterspells" overstated it). The Field Orders give the
  answer for each wipe type: Heroic Intervention for destroy, death payoffs plus Awakening Hall for
  -X/-X and sacrifice, and the noncreature drains for exile.

## deck_check

- Signature (Dina's drain): 20 cards fire it alone. Chance by turn 2 (9 cards seen): **88%**, target 80% met.
  *Audit correction:* the 88% counts enablers of any cost. Few can fire it on turn 2 itself (turn-1
  Essence Warden then Dina; Tamiyo's Safekeeping or a Llanowar/Goose start with Dina plus a 1-drop), so
  the first drain usually comes on turn 3.
  Repeatable: Gilded Goose, Tireless Provisioner, Pest Rescuer, Professor Dellian Fel.
- Package chances by turn 7: life gain 83%, amplifiers 67%, death payoffs 72%, board 72%, card 72%,
  mana 76%, interaction 76%, protection 26%.
- Only error: no claims audit. Left for the maintainer's fresh-agent audit, as instructed.
- Opening hands with fewer than 3 lands: 48% (37 lands). Two 1-mana dorks plus Goose make up for it.

## Tool notes

- `deck_check` package chances count a card's `also` packages too (Drain amplifiers read 96% while
  other packages were half-filled, then 67% once the deck was full). The first packageWhy figures, done
  by hand, were replaced with the tool's final numbers.
- `deck_swap` has no way to edit a card's `also` list in place. Fixing two wrong `also` entries
  (Witch's Oven, Cauldron Familiar) needed a remove and re-add.
- `considered` cannot hold a reason for a pick that is in the deck (it warns "listed as cut but in the
  deck"), though Drill 3 asks for a reason for every pick taken below a tier. Those reasons are written
  above instead.
- No tool errors.
