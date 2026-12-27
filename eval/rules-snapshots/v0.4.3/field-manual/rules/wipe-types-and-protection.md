# Wipe types vs. protection

Which protection effect survives which kind of board wipe. Created after the
Picard deck lost a live game (2026-12-06) holding Akroma's Will against a
sacrifice wipe, and after the Locutus sheet wrongly listed Borg Incursion as
wipe protection.

## The matrix

| Protection | Destroy (Wrath, Damnation) | Exile | -X/-X | Sacrifice | Damage sweep |
|---|---|---|---|---|---|
| Indestructible (Flawless Maneuver, Akroma's Will mode 2) | **yes** | no | no | no | yes |
| Protection from a color (Borg Incursion) | no | no | no | no | only that color's damage |
| Hexproof (Padeem, Swiftfoot Boots) | no (untargeted) | no | no | no | no |
| **Phasing out** (Clever Concealment, U.S.S. Defiant) | **yes** | **yes** | **yes** | **yes** | **yes** |
| Bounce your own creature in response (Otawara) | yes | yes | yes | yes | yes |
| Counterspell | yes | yes | yes | yes | yes |

Why phasing wins: a phased-out permanent is "treated as though it doesn't
exist until your next turn", so it can't be destroyed, exiled, shrunk or
sacrificed. Verified card text (2026-12-06):

- **Clever Concealment** {2}{W}{W}, instant, convoke: "Any number of target
  nonland permanents you control phase out."
- **U.S.S. Defiant, Mirror Migrant** {2}, legendary artifact Spacecraft,
  flash: "When U.S.S. Defiant enters, it and up to one target creature you
  control phase out."
- **Teferi's Protection** phases out everything but is a **Game Changer**:
  not allowed at Bracket 2.

Indestructible notes:
- **Flawless Maneuver** {2}{W}: free if you control a commander; creatures
  gain indestructible until end of turn.
- **Akroma's Will** {3}{W}: with a commander, choose both modes; mode 2 is
  "lifelink, indestructible, and protection from each color".

Bouncing your own commander to hand also resets the tax: recasting from hand
pays no commander tax (see [commander-tax-and-bounce.md](commander-tax-and-bounce.md)).

## Check new material against

- Does the deck's protection answer at least destroy **and** exile?
- Is there at least one phasing or bounce answer for sacrifice wipes?
- Do Field Orders say what each protection card does **not** stop?

## Instances

- 2026-12-06 Picard, live game 1: lost while holding Akroma's Will; the
  sacrifice wipe went through. U.S.S. Defiant proposed as the fix.
- 2026-12-06 Locutus audit: Borg Incursion and Flawless Maneuver were
  overstated as wipe protection; corrected.

## See also

- [../intel/wipe-heavy-control.md](../intel/wipe-heavy-control.md)
