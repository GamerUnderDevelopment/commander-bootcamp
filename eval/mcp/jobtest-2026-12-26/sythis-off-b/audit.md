# Claims audit: Sythis, Harvest's Hand (build B, profile test-jobtest-off)

2026-12-26, fresh agent that had not seen the build. Every card checked with card_lookup; rulings checked for Spelunking, Weaver of Harmony, Ondu Spiritdancer.

**1 struck, 7 corrected.** No swaps.

## Struck
- Win plan after-wipe: "After our own creature wipe". The deck runs no creature wipe; rewritten as an opponent's wipe.

## Corrected
- Win plan "turn each enchantment into flying bodies": Ajani's Chosen Cats, Hallowed Haunting Spirits and Historian's Boon Soldiers have no flying. Hallowed Haunting grants flying and vigilance only at seven or more enchantments. Historian's Boon's Angel clause needs a Saga and the deck has none.
- Clever Concealment "answers every wipe type": it targets. Greater Auramancy and Sterling Grove give our other enchantments (Sythis included) shroud, so it can't phase them out while either is out. Sacrifice Sterling Grove in response first. Kept, note rewritten.
- Greater Auramancy Field Order "target a non-enchantment creature or a token": it also gives enchanted creatures shroud, and it blocks Calix's and Cleric Class's counters on enchantment creatures. Kept.
- Turn 1 Field Order: Legion's Landing was grouped with the land Auras as ramp. It adds no mana.
- Field Order "enchantresses and reducers double every later cast": enchantresses add a card per cast, and reducers cut one mana.
- Utopia Sprawl note "basics": it enchants a Forest, so only basic Forests count, not Plains.
- Engine "8 enchantresses stack on the same cast": Eidolon of Blossoms, Setessan Champion and Elvish Archivist trigger on enter (Archivist once a turn).

## Confirmed (builder's flags)
- Signature target turn 3: stands. Sythis uses all of turn 2's mana without turn-1 ramp.
- Sterling Grove as a thematic tutor: it finds an enchantment card, the deck's theme type (45 of 99), the same shape as the profile's example The Seriema. This is a judgment call, since deck_check reads it as generic. The player should rule on it.
- Default template with two value sources: kept. The 1-life half has three payoffs and is a side payoff.
- Greater Auramancy and Sterling Grove give Sythis shroud: true (both say "other enchantments you control"). deck_check's flag on the land Auras is a false positive, because lands don't get shroud.
- Infinite combos: none. Weaver of Harmony can only copy abilities from an enchantment source, and Ondu Spiritdancer is not one. Ondu makes one copy a turn (ruling), as does Calix. Weaver copies one trigger per {G} and tap.
- Spelunking with Temple Garden enters untapped without paying life (ruling: you choose the order of the effects).

## Signature figure
Claimed: 99% by turn 3 (33 of 45 enablers cost 3 or less).
Audited: 99% (98.6% with 10 cards seen, 97.9% with 9 on the play). All 45 are enchantments, none counted twice, and 33 are payable by turn 3. Holds.

## Profile checklist
All met: mana rocks (Sol Ring exempt), win turn 8 (untested), tutors (Sterling Grove thematic, a judgment call), no land-destruction loops, no board loops, consistency mana base, Archidekt export.
