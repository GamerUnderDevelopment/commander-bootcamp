# Dina, Soul Steeper: build notes (held-out 2026-12-19, dina-022a)

Built with mtg-deck 0.2.2 under the personal profile (Bracket 2 default, consistency mana, Archidekt export). Blind: no decks/, eval/ (other than this folder) or answers read.

## Decisions
- **Commander**: one card fits the name (Dina, Soul Steeper {B}{G}, BG, not a Game Changer).
- **Value sources (Drill 2)**: (1) "Whenever you gain life, each opponent loses 1 life" (otag:repeatable-lifegain, 655 in BG); (2) "{1}, Sacrifice another creature" fodder (otag:repeatable-creature-tokens, 532), which shares 42 cards (8%) with the gain query: separate. So **8x8**.
- **Key rules fact** (Dina rulings): her drain is 1 per life-gain *event*, whatever the amount; each lifelink creature's damage is its own event. The deck therefore favours many small events (soul-warden effects, death drains, Pests) over big single gains.
- **Packages**: Lands 37 / Life-gain engines 11 / Death drains 8 / Drain payoffs 7 / Fodder 6 / Card Advantage 8 / Mana Advantage 8 / Interaction 10 / Protection 4. Sizes and reasons are in packageWhy. One compound query per package, every filed card verified to come back from it.
- **Scored tiers**: four synergy points (gains life repeatedly, drains on life gain, makes creature fodder, pays off a creature dying). Top-tier cards cut on the job test (Gourmand's Talent, Valentin, Pestilent Cauldron, Jerren, Kalitas, Eccentric Pestfinder, Tivash) are in considered. Low scorers kept over higher ones have reasons: Bloodletter of Aclazotz (doubles every loss on your turn), Guardian Project, Tireless Tracker.
- **Lands scored too**: The Shire (Food each turn, untapped with Dina), High Market (sacrifice for a gain event), Phyrexian Tower, Jungle Hollow (tapped, but its gain fires Dina), Talon Gates (phasing), Boseiju (removal).

## Proposals in place of sign-off (player unavailable)
- Bracket 2 (profile default). Excluded **Exquisite Blood** and **Bloodthirsty Conqueror**: each is a two-card infinite with Dina. No other two-card loops found; no multi-card board loops in the deck.
- Template 8x8 (above). Structure 37 lands (2-drop commander, 3 one-mana dorks (Llanowar Elves, Elvish Mystic, Gilded Goose), Prosperous Innkeeper at 2, plus Sol Ring); recorded in structureWhy.
- Win plan (below), target turn 8 (untested).
- Mana profile: consistency, from the profile.
- Tutors: none. Land searches only (Nature's Lore, fetches). Mana rocks: Sol Ring only (profile exemption, noted on the card).

## Win plan
- **Primary**: drain out. Each Pest or token Dina sacrifices for {1} gains (Pest text, death drains), each gain fires Dina; Vito, Sanguine Bond, Marauding Blight-Priest, Starscape Cleric, South Wind Avatar convert again; Bloodletter doubles all loss on your turn.
- **Backup**: death drains and second converters work without Dina; Savra edicts; Pests with Blight Mound menace.
- **After own wipe (Meathook)**: enchantment/artifact drains (Meathook, Bastion, Funeral Room, Cauldron, Grave Venerations, Sanguine Bond, Moldervine, Enduring Tenacity's return) survive and fire on every death.
- **Target turn**: 8 (untested), at the Bracket 2 floor and inside the profile's 7-8. Not goldfished.

## deck_check
- Signature: 36 cards fire it alone; 99% chance of holding one by turn 2 (9 cards seen). Target 80%: met. Unproven until a goldfish logs it.
- Package chances by turn 7: Life-gain 83%, Death drains 72%, Drain payoffs 67%, Fodder 61%, CA 72%, MA 72%, Interaction 80%, Protection 46%.
- Only error left: no claims audit (to be run by the maintainer's fresh agent).

## Tool problems
- deck_check's wipe-answer reader reports "exile: none, -X/-X: none, sacrifice: none". It misses Talon Gates of Madara (a land that phases a creature out; covers every type) and Feign Death / Malakir Rebirth (return after dying: destroy, -X/-X, sacrifice). The two warnings stand for that reason; the Field Orders give the matrix.
- deck_plan `considered` treats every entry as a cut: reasons for keeping a low scorer (Bloodletter, Guardian Project, Tireless Tracker) raised "listed as cut but in the deck", so those reasons were moved onto the higher scorers they beat.
- Opening hands with fewer than 3 lands: 48% at 37 lands (normal for that count); three one-mana dorks, Prosperous Innkeeper, Sol Ring and Malakir Rebirth (MDFC) offset it.
