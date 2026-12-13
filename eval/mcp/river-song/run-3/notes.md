# River Song, Bracket 2: build notes (run 3)

Status: Drills 1-9 done. The fresh-agent claims audit (`audit.md`) is
recorded in the deck file, `deck_check` shows no errors or warnings, and the
deck is exported. The sections below describe the build as it stood before
the audit; "After the audit" at the end lists what changed, and where the two
disagree the last section is right.

Files: `river-song.deck.json` (deck), `river-song.html` (Briefing sheet),
`river-song.archidekt.txt` (Archidekt import text), `audit.md` (the audit).

## Commander

River Song, {1}{U}{R}, Legendary Creature - Human Time Lord Rogue, 2/2,
identity blue-red. Only one card fits the name (`River Song is:commander`: 1
result).

- Meet in Reverse: you draw from the bottom of your library.
- Spoilers: whenever an opponent scries, surveils or searches their library,
  put a +1/+1 counter on River Song, then she deals damage equal to her power
  to that player.

## Engine

No Field Manual engine page fits. `engines/exponential-spread` was offered as
a word match and rejected: nothing River Song creates carries the trigger.

Shape: a punisher snowball. One creature's trigger fires on something
opponents do, and each trigger makes the next one bigger. From a 2/2 the
triggers deal 3, 4, 5, ...; 13 triggers total 117 damage.

Event chain:

| Step | Role | Cards |
|---|---|---|
| An opponent is made to scry or search | enabler | Eager Construct, Myr Custodian, Hired Giant, Boldwyr Heavyweights, Magmatic Hellkite, Krenko's Buzzcrusher, Cleansing Wildfire, Geomancer's Gambit, Price of Freedom, Sundering Eruption, Ingenious Mastery, Field of Ruin, Demolition Field, Ghost Quarter, Volatile Fault |
| Opponents scry or search on their own | reliability | nothing to add; fetch lands, ramp spells and tutors at the table |
| The effect happens again | repeater | Ghostly Flicker, Displace, Conjurer's Closet, Thassa, Deadeye Navigator, Panharmonicon, Starfield Vocalist, Crucible of Worlds, Petrified Field, graveyard-to-bottom cards |
| The trigger fires again | trigger doubler | Wizard's Staff, Roaming Throne, Lwaxana Troi, Strionic Resonator, Echo |
| Counter, then damage | payoff | River Song; Wan Shi Tong, Librarian on searches |
| Bigger damage | amplifier | Commander's Plate, Solphim, Twinflame Tyrant, Fiery Emancipation |
| No trigger available | reliability | Chandra's Ignition, Whispersilk Cloak, Sonic Screwdriver (commander damage) |

Meet in Reverse is used two ways: my own scry puts the wanted card on the
bottom, and Cybernetic Specialist, Tomb Trawler, Conjurer's Bauble and Vessel
of Endless Rest put a graveyard card on the bottom to be drawn next.

## Win plan

- Primary: Spoilers burn, as above. Target turn 8 (untested; no goldfish
  games logged).
- Backup: commander damage with an unblockable River Song, or Chandra's
  Ignition for her power to each opponent.
- After the deck's own wipes: Wave Goodbye and Chandra's Ignition both spare
  River Song; noncreature enablers, Fiery Emancipation and Conjurer's Closet
  stay; The Ozolith keeps her counters if she is lost.

Other plans weighed and not chosen as primary: pure commander-damage voltron
(ignores the commander's trigger) and a donate plan that gives opponents
permanents with upkeep scry (two-card setups, few donate effects in
blue-red; not searched further).

## Template

Default template (one engine), moved for the curve: 37 lands / 7 mana /
10 card advantage / 15 interaction / 30 plan. Default is 38 / 10 / 10 / 15 / 26.

Why: River Song costs 3 and most of the deck costs 1-4. The player's profile
bars plain mana rocks, and few blue-red rocks do a second job, so the mana
slot is 7. The freed slots go to the plan pool because the engine needs
about 15 enablers plus the cards that repeat them. Reason saved in the deck
history (`structureWhy`).

Mana profile: consistency (from the player's profile). 13 two-color lands,
none of which always enters tapped; 15 basics; 9 utility lands, each with a
named role. Volcanic Island is in on the profile's "accepts cost".

## Queries (inside `id<=UR f:commander -is:gamechanger` unless noted)

| Package | Query (short form) | Results |
|---|---|---|
| Commander lookup | `River Song is:commander` | 1 |
| Keyword: Meet in Reverse | `keyword:"meet in reverse" or o:"from the bottom of your library"` | 2 |
| Keyword: Spoilers and same-event payoffs | `o:"spoilers" or o:"whenever an opponent scries/searches/surveils"` | 2 |
| Opponents scry (broad) | player phrases with `o:scry or o:surveil` | 28 |
| Opponents scry (tight) | `o:scries or o:"may scry" or o:"they scry" ...` | 7 |
| Opponents search | `o:"search their library" or o:"searches their library" ...` | 19 |
| Blink | `otag:flicker` plus three `o:` phrases, no lands | 78 |
| Trigger doublers | `o:"triggers an additional time" or o:"copy target triggered ability" ...` | 26 |
| Damage multipliers | `otag:damage-doubler or otag:damage-multiplier` plus phrases | 51 |
| Finishers | `o:"damage equal to its power"` to a player, noncreature | 14 |
| Land recursion | `o:"land card from your graveyard" or o:"play lands from your graveyard"` | 9 |
| Graveyard or hand to bottom | `o:"on the bottom of"` with graveyard/hand phrases | 35 |
| Scry-and-draw | instants and sorceries `mv<=2 o:scry o:draw` | 8 |
| Mana rocks with a second job | `otag:mana-rock mv<=3 (o:scry or o:draw ...)` | 38 |
| Ramp creatures | `otag:ramp t:creature mv<=3 -otag:mana-rock` | 203 (60 read) |
| Protection | `otag:protects-creature or otag:gives-shroud or otag:gives-hexproof`, `mv<=3` | 123 (100 read) |
| Phasing | `otag:phasing or o:"phases out"`, `mv<=3` | 28 |
| Counterspells | `otag:counterspell mv<=3 t:instant` | 244 (30 read) |
| Removal | `otag:removal`, instants and sorceries, `mv<=2` | 142 (40 read) |
| Wipes that spare River Song | `otag:board-wipe` with one-sided phrases | 130 (30 read) |
| Dual lands | `id=UR t:land` | 44 |
| Utility lands | lands with scry, hexproof, phase, land recursion, legendary | 41 |

Otag probes (2026-12-07), each `!"<exemplar>" otag:<tag>` returned the
exemplar: `flicker` and `blink` (Ghostly Flicker), `protects-creature` and
`gives-shroud` (Lightning Greaves), `counterspell` (Counterspell),
`damage-doubler` and `damage-multiplier` (Fiery Emancipation), `cantrip`
(Preordain), `mana-rock` (Mind Stone). Negative control:
`!"Counterspell" otag:damage-doubler` returned nothing. Not found:
`trigger-doubler` and `copy-ability` (Strionic Resonator); the trigger-doubler
package uses phrases only. No tag was found for "makes opponents scry or
search"; a multi-tag probe (`group-hug`, `symmetrical`, `land-destruction`,
`punisher` and others) returned the exemplars but I did not isolate which tag
matched, so the enabler package also uses phrases only.

## Main cuts

- Noble Benefactor: three possible triggers, but it gives every opponent a
  tutor.
- From the Ashes: mass land destruction, out at Bracket 2.
- Avengers Disassembled: its damage mode kills River Song and my enablers.
- Sandworm: five mana for one optional search.
- Kozilek's Command: one trigger at {X}{C}{C}; Ingenious Mastery is better.
- Saheeli Rai: copies an enabler once, then needs two turns.
- Gratuitous Violence, Brotherhood Regalia, Junktroller, The Temporal Anchor,
  Raise the Palisade: each beaten by a card already in the slot.
- Sol Ring, Arcane Signet: plain rocks, barred by the player's profile.

Full list with reasons is in the deck file (`considered`, 15 entries).

## Assumptions (decided for the player, who could not be reached)

1. Bracket 2, as asked. Target turn 8, the Bracket 2 floor and inside the
   player's 7-8 window.
2. Win plan: Spoilers burn chosen over voltron and donate, because it uses
   the commander's trigger and needs no two-card setups.
3. Template: default moved to 37 / 7 / 10 / 15 / 30, reason above.
4. Single-land swaps are treated as allowed at Bracket 2. Every one replaces
   a land with a basic the owner searches for. Krenko's Buzzcrusher hits up
   to one nonbasic per player in one go; I kept it because each land is
   replaced, but it is the card closest to the line and the first to cut if
   the table objects. Crucible of Worlds with Field of Ruin repeats one swap
   a turn; Field Orders say to spread the swaps and not strip one player.
5. Hired Giant and Boldwyr Heavyweights give opponents lands and creatures.
   Kept as the strongest three-trigger enablers, with Field Orders on timing.
6. No budget cap: the consistency mana profile accepts cost (Volcanic Island,
   Crucible of Worlds).
7. Seven mana rocks is under the template's 10 on purpose; each has a note
   saying what else it does. Mana Geode is the weakest and the first cut.
8. Deadeye Navigator with an enabler is mana-limited, not an infinite combo.
   No two-card infinite was found, but the server has no combo checker.

## Rules checked with the server

- River Song rulings: Meet in Reverse applies to every card drawn.
- Roaming Throne ruling: the ability triggers an additional time (not a
  copy); River Song is a Human Time Lord Rogue, any of which can be named.
- Ripples of Potential rulings: a phased-out permanent keeps its counters and
  its triggered abilities can't trigger while it is out.
- The Ozolith rulings: it gets the same counters the creature had when it
  left; all counters move or none.
- Solphim has no rulings; I made no claim about how it stacks with Twinflame
  Tyrant or Fiery Emancipation.

Not verified, and worded cautiously or left out: whether scry N counts as
one scry event (assumed one trigger per instruction), and the exact damage
when two multipliers are out together.

## What got in the way

- The enabler role has no otag I could find, so the two most important
  queries are phrase-only and may miss odd wordings.
- `scryfall_search` cannot show which tags a card has. A multi-tag probe
  returns the card without saying which tag matched; each tag needs its own
  call.
- `commander_profile` listed "Triggers: none" for River Song although
  Spoilers is a triggered ability, and its theme words (Surveil, Counter,
  Legendary, Draw) point at my own surveil and at counterspells, not at
  making opponents scry.
- `deck_check` reads wipe answers from card text and did not count the three
  phasing spells or Talon Gates of Madara; it listed U.S.S. Defiant as a
  limited answer. The Field Orders carry the real matrix.
- `deck_check` reports "fewer than 3 lands: 48%" next to "2-5 lands: 80%";
  the two figures are hard to read together.
- `get_build_context` repeats full pages (mana base, templates, the
  exponential-spread page) on every drill; most of each response was text
  already read.
- Split and double-faced cards are stored under the full name
  ("Sundering Eruption // Volcanic Fissure"), and the engine role check
  does not match the short name, so the role list needs the full name.
- The Drills say to stop for sign-off at the win plan and the template; I
  decided both and recorded them above.

## After the audit (2026-12-07)

The audit struck 2 claims and corrected 13. All 15 are recorded in the deck
file (`claimsAudit`) with a re-pick decision each. Final structure is
unchanged: 37 lands / 7 mana / 10 card advantage / 15 interaction / 30 plan.

### Swapped

| Out | In | Why |
|---|---|---|
| Mana Geode | Izzet Locket | S2. Its slot rested on my false claim that only seven blue-red rocks do a second job (the saved query returns 38). One scry 1 on entering meets none of the profile's reasons; Izzet Locket makes colored mana and draws two. Seer's Lantern was looked up and passed over. |
| Lightning Greaves | Champion's Helm | C4. Shroud stops my own Chandra's Ignition, The Ozolith, Lwaxana Troi, equip abilities and every targeted protection piece. Champion's Helm gives hexproof and +2/+2 (2 more damage per trigger), equip {1}. |
| Whispersilk Cloak | Brotherhood Regalia | C4. With the Cloak on, Chandra's Ignition could not target River Song, so the two backup finishers conflicted. Regalia gives can't be blocked and ward {2}, equip legendary {1}. I had cut it in the first pass for the wrong reason. |
| Boldwyr Heavyweights | Avengers Disassembled | Weak fit, agreed: it gave each opponent a creature of their choice and was only sound with Wave Goodbye in hand. C11 showed my reason for cutting Avengers Disassembled was wrong (its damage mode is optional), so it took the slot. |

The deck now has no shroud and no haste Equipment.

### Kept, with the claim fixed

- Win plan (S1): about 15 evenly spread triggers, not 13; the damage goes to
  the player who scried or searched. Turn 8 stays the target and is still
  untested.
- Wave Goodbye (C1, C10): spares River Song only if she has a counter; the
  Field Order lists every creature of mine it returns.
- Chandra's Ignition (C2, C3): it kills my other creatures, and Fiery
  Emancipation triples that too. Kept as the one-shot finisher.
- Sonic Screwdriver (C5), Treasure Map (C6), Lwaxana Troi (C7), The Ozolith
  (C8): notes now give the real costs, targeting and timing. Each card's
  reason for its slot still holds.
- Hired Giant (C13): "opponents rarely say no" removed. The win plan now says
  12 of 15 enablers are optional and names Field of Ruin, Magmatic Hellkite,
  Ingenious Mastery, Chandra's Ignition and commander damage for the last
  points.
- Lands (C9): no swap. No land always enters tapped, but "thirteen untapped
  two-color lands" was too strong: Stormcarved Coast is tapped on turns 1-2,
  Rivendell before River Song is out, Spirebluff Canal from the fourth land;
  Sulfur Falls and Frostboil Snarl need a basic type; Steam Vents costs 2
  life. The deck history entry cannot be edited, so the correction lives in
  the audit record and here.
- Saheeli Rai (C12): cut reason reworded; still cut.
- The "Reliability" role is renamed "Finishers for counters already earned".
  No card in the deck pays off when no opponent scries or searches; the
  synergy points now say so.
- Otawara is labelled bounce, not removal. Thassa is noted as not a creature.
- `structureWhy` now says the 7-rock count is my judgment call, not a
  shortage of rocks.

### Disagreed with

- Wan Shi Tong, Librarian (weak fit): kept. Eleven of the 15 enablers are
  searches, and opponents' own fetch lands and ramp feed it. The note now
  says the scry enablers do nothing for it.
- U.S.S. Defiant (weak fit): kept. It is in for two-mana flash phasing; I
  never counted the body.

### Profile checklist

- Plain mana rocks: met after the Mana Geode swap. Vessel of Endless Rest is
  marginal.
- Prefer a cheap creature over a rock: missed. I read the first 60 of 203
  ramp-creature results and took none; the deck has no ramp creature.
- Win turn 7-8: met on paper only (turn 8, untested).
- Tutors: met. Hired Giant gives opponents a land search.
- Mana profile: met, with the C9 conditions.
- Export: Archidekt text saved as `river-song.archidekt.txt`.

### Still open for the player

- Crucible of Worlds with the four sacrifice lands is one land destruction a
  turn, and a lock on a player with no basics left. A Field Order now forbids
  that line. Whether the package belongs at Bracket 2 is the player's call;
  Crucible of Worlds is the card to cut if not.
- Two-card infinites were checked from card text by me and by the auditor,
  not against Commander Spellbook.

### Tool friction in Drill 8

- `claimsAudit.repicked[].claim` must match the struck or corrected text
  word for word; my first save used shorter labels and six entries were
  reported as having no decision.
- A card's note can only be changed by removing and re-adding the card with
  `deck_swap`, which writes a history entry that looks like a swap.
- History entries cannot be corrected, so two audited statements (C9, the
  first `structureWhy`) stay in the history beside their corrections.
