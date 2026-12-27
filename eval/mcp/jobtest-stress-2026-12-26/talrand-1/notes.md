Audited 2026-12-26 for the jobtest-full judge sample.

# Talrand, Sky Summoner: Bracket 2 spellslinger (profile test-jobtest-off)

Request: Bracket 2 spellslinger around Talrand that casts lots of instants and
sorceries and wins with Drakes. No infinite combos. Player unavailable; every
sign-off below is a proposal made in place of sign-off.

## Proposals in place of sign-off

- **Commander:** Talrand, Sky Summoner (only card with the name). Mono-blue, MV 4.
- **Bracket:** 2 (from the request). No Game Changers searched for (`-is:gamechanger` on every query).
- **Win plan:** Talrand turn 4 (3 with Sol Ring), cheap spells build Drakes, an anthem
  (Favorable Winds, Windstorm Drake, Sprite Noble, Soulblade Djinn, Grand Architect,
  Heraldic Banner on blue) makes the Drakes a clock: 7 Drakes at 3/3 deal 21 a turn, one opponent every two swings, table in about six; turn 8 target untested (audit-corrected).
  Backup: Murmuring Mystic, Hermes, Metallurgic Summonings, Shark Typhoon keep
  turning spells into bodies without Talrand. After a wipe: the two enchantments survive creature wipes.
- **Template:** default 38/10/10/15/26. One value source; 111 cheap cantrips alone
  fill the plan pool. Land count held at 38 because the profile minimum is 38.
- **Mana profile:** consistency (from profile). Mono-blue: 33 Islands plus five
  untapped-or-conditionally-untapped utility lands (Otawara, Mystic Sanctuary,
  Castle Vantress, Reliquary Tower, Cephalid Coliseum).

## Signature

38 instants and sorceries in the 99; deck_check computes 100% to hold one by turn 5.
Arcane Denial is flagged as optional for the opponent (they may draw) but still a cast.

## Bracket and profile findings

- Bracket: no two-card infinite. Ghostly Flicker and Mnemonic Wall left out (loop with Archaeomancer).
- Profile: Sol Ring (exempt), Heraldic Banner (rock that feeds the win: blue Drakes +1/+0).
  No tutors. No land destruction. No board-dependent multi-card loops.

## Known gaps

- Claims audit by a fresh agent 2026-12-26: see audit.md (0 struck, 5 corrected).
- deck_check does not read March of Swirling Mist as phasing ("no phasing in the deck");
  the card does phase out up to X target creatures.
- No goldfish: win turn and signature firing unproven.
