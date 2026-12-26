# Claims audit: Krenko's Tin Street Muster (krenko-030b), 2026-12-26

Fresh agent that had not seen the build. Every card text was checked with `card_lookup`. Rulings were checked with `card_rulings` for Krenko, Two-Handed Axe, Fable/Reflection, U.S.S. Defiant, Karlach and Quest for the Goblin Lord.

**Summary: 2 struck, 18 corrected. No card's only reason was struck, so no swaps or replacements are needed.**

## Struck
1. **Signature count.** The build counted Karlach, Hexplate Wallbreaker, Relentless Assault, Seize the Day and Great Train Heist as enablers (15 cards, 82%, target met). None of them lets a just-cast Krenko attack, because an extra combat does not remove summoning sickness. They only repeat an attack that already happens. Recount: 10 haste enablers, **67% by turn 3 (target 80%, missed)**. These cards remain repeat triggers.
   - Even the 10 overstate turn 3. With three lands, only Hall of the Bandit Lord and Arena of Glory can be used alongside a 3-mana Krenko without acceleration. Warchief, Chieftain and Rising (3 mana each), Boots (plus equip), Hanweir Battlements ({R} more) and Steward (4 mana) give haste from turn 4.
2. **Quest for the Goblin Lord: "Krenko's first wave usually completes it."** An unpumped Krenko's first attack makes 2 Goblins (1 power + 1 counter). The quest usually finishes on his second wave, or sooner with a lord or Goblin makers out.

## Corrected
1. **Trigger ordering (checklist).** Two parts were wrong. Hexplate Wallbreaker's trigger changes no power, and Castle Embereth is an activated ability, not a trigger. Correct order: put Krenko's trigger on the stack first, then Two-Handed Axe, then Shared Animosity, then General Kreat on top. They resolve Kreat (its attacking token counts for Animosity), then Animosity, then the Axe doubling, then Krenko. Rules relied on:
   - CR 603.3b: the controller orders their own simultaneous triggers, and the last one put on the stack resolves first.
   - Two-Handed Axe ruling: the doubling is +X/+0, with X taken as the trigger resolves.
2. **Two-Handed Axe and Shared Animosity notes.** Animosity must resolve before the Axe as well as before Krenko.
3. **"Krenko on turn 3" with a haste source (checklist).** Only Hall and Arena work on three lands. The others need an earlier turn or extra mana.
4. **General Kreat.** It makes one attacking token per combat in which Goblins attack, not one per Goblin.
5. **Purphoros.** "Creature wipes miss it" is only true below devotion 5. This deck has many {R}{R} permanents, so Purphoros is often a creature. Indestructible covers destroy and damage, not exile, bounce or -X/-X.
6. **Chaos Warp.** "Enchantments red can't otherwise touch" is wrong: Wild Magic Surge also hits enchantments.
7. **Wild Magic Surge.** It hits only a permanent an opponent controls.
8. **Goblin Trashmaster.** It is limited by Goblins to sacrifice, not by tokens.
9. **Goblin Chirurgeon (Field Orders).** It needs no mana, only a Goblin to sacrifice.
10. **War Drums / Legion Loyalist (Field Orders).** Loyalist stops creature tokens from blocking at all. Only menace depends on double blocks. Nontoken creatures still block.
11. **U.S.S. Defiant (Field Orders).** It phases out one target creature (plus itself and attachments), not "the creatures".
12. **Drain alternate.** Each Goblin entering deals 1-4 to each opponent (Tremors 1 + Purphoros 2 + Kreat 1), not 1-3.
13. **Krenko's Power package reason.** The chance of one by turn 5 (11 cards seen) is about 67%, not 60%.
14. **Combat Celebrant (considered).** The loop with Reflection of Kiki-Jiki costs {1} per Reflection activation, so it is not a pure two-card infinite. It is still unbounded with Krenko's tokens plus Skirk Prospector or Treasures. The exclusion stands.
15. **Aggravated Assault (considered).** The loop pieces are Skirk Prospector, or Howlsquad Heavy at max speed (creatures the Assault untaps). Brightstone Ritual and Three Tree City pay only once.
16. **Goblin Matron (considered and notes.md).** The profile accepts thematic tutors, and Matron is one. Its cut stands on the one-for-one reason only.
17. **Goblin King (considered).** Mountainwalk works against any opponent who controls a Mountain, not only red decks. The card also pumps opponents' Goblins.
18. **Strength-Testing Hammer (considered).** The Axe is certain, and larger on average once Krenko's power is 4 or more (Hammer averages 3.5). "Past the third attack" was imprecise.

## Confirmed (highlights)
- **Krenko's trigger.** If Krenko leaves with his trigger on the stack, he makes tokens equal to his last-known power and gets no counter (ruling 2019-05-03). New tokens are not attacking.
- **Coat of Arms.** It is symmetrical, and with 10 Goblins each gets +9/+9.
- **Skullclamp.** A clamped token under one lord is 3/1 and survives.
- **Karlach.** It gives no extra main phase (ruling).
- **U.S.S. Defiant.** Counters and attachments stay through phasing (ruling).
- **Ruby Medallion.** It discounts 47 of 61 nonland spells (77%, about three quarters), so it qualifies under the two-thirds rule.
- **Herald's Horn.** It covers about a third of the spells.
- **Lands.** 33 red sources and 5 colorless lands. Hall of the Bandit Lord is the only land that always enters tapped.
- **Token doublers.** None in red: `otag:token-doubler` returned 0, and a text search for token-creation replacements found none that double.

## Bracket 2 findings
- No Game Changers.
- **No two-card infinite** among Krenko and the 99:
  - Reflection of Kiki-Jiki has no untapper in the deck.
  - Skirk Prospector has nothing that untaps it or recurs it.
  - Krenko, Mob Boss has no repeatable untap. Karlach and Hexplate untap attackers only in the first combat.
- **No multi-card board loop.** Karlach and Hexplate work in the first combat only. Relentless Assault and Great Train Heist are one-shots. Seize the Day is one-shot plus one flashback. Aggravated Assault and Combat Celebrant were rightly excluded.

## Profile checklist
- **Mana rocks: met.**
  - Sol Ring is exempt.
  - Heraldic Banner (name red) gives Krenko +1/+0, so he makes one more Goblin per attack. That feeds the win as the requirement words it.
  - Nothing else is a rock: Vanquisher's Banner, Idol of Oblivion, Ruby Medallion and Coat of Arms have no mana ability.
- **Target win turn 7-8: met on paper.** The plan targets turn 8 but is untested; there is no goldfish game.
- **Tutors avoided: met.** There are none in the 99.
- **Bracket 2 land destruction (by hand): met.** There is no repeatable land destruction. Only one-shot Wild Magic Surge and Chaos Warp can hit a land.
- **Multi-card board loops (by hand): met.** See the bracket findings above.
- **Mana profile consistency: met.** Only one land always enters tapped, and it has a job (Hall of the Bandit Lord: haste).
- **Export format archidekt: met with caveat.** export.txt is in Archidekt format, but it was written by hand from deck_export's returned text because the tool wrote no file.

**Profile misses: none.** The miss to tell the player about is outside the profile: the signature is now 67% by turn 3, under the 80% target.
