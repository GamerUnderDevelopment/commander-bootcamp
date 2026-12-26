# Claims audit: Krenko, Tin Street Kingpin (v0.1.1 build B)

**0 struck, 13 corrected.** Done 2026-12-26 by a fresh agent that had not seen the build, under the v0.1.1 rules (Drill 8). Every card in the 99, every considered card, and the commander were checked with `card_lookup`. Rulings were checked with `card_rulings` for Krenko, Konda's Banner, Shared Animosity, Two-Handed Axe, Roar of Resistance, U.S.S. Defiant, Karlach and Skullclamp. The overlap counts (390 / 348 / 4 shared) and the otag probes (Goblin Chieftain in `otag:typal-goblin`, Relentless Assault in `otag:extra-combat-phase`) were rerun with `scryfall_search` and match. The package-size odds were recomputed and match.

## Corrected (applied to deck.deck.json unless marked notes.md)

1. **Turn-3 haste.** Original claim: "Turn 3: Krenko. If you hold a haste source, he attacks that turn." The same claim appears in `signature.repeatable`, in the win plan ("from turn 3-4") and in notes.md. Correction: every haste source costs mana on top of Krenko's {2}{R}. Chieftain, Warchief, Howlsquad and Rising cost 3 each. Boots needs {2} plus equip {1}. Battlements needs {R} and has to tap itself. So none can be paid alongside Krenko on turn 3 off three lands. On curve Krenko first attacks on turn 4. He attacks on turn 3 only after Sol Ring lets him land on turn 2. The 48% "by turn 3" figure overstates it. The six cards stay: they give haste on later turns and recasts.
2. **Krenko, Mob Boss.** Original claim: "Nothing in the deck untaps it." Correction: Seize the Day untaps target creature. If Mob Boss attacked, Karlach, Hexplate Wallbreaker, Relentless Assault and World at War also untap it. Each gives one extra activation, none repeats, so there is still no loop.
3. **Skullclamp.** Original claim: "Each token you clamp dies and draws two." Correction: that is true only while the token has 1 toughness. Any +1/+1 lord (the deck has 6) or Konda's, Patchwork or Vanquisher's Banner keeps a clamped token alive. You then have to sacrifice it (Bombardment, Prospector, Siege-Gang) to draw.
4. **Ruby Medallion.** Original claim: "Nearly every spell in the deck is red." Correction: 47 of the 62 nonland cards are red. The 15 colorless cards get no discount.
5. **Konda's Banner** is symmetrical. "Creatures that share a color / creature type" also pumps opponents' red creatures and Goblins.
6. **Goblin Rabblemaster.** Original claim: "tokens can't stay home to block on your turn." Correction: forced attackers stay tapped through the opponents' turns, so they can't block then.
7. **Goblin King.** It also gives opponents' Goblins mountainwalk. With 30 Mountains you can't block them.
8. **Chaos Warp.** Original claim: "the owner may flip a permanent into play." Correction: it is not optional. They reveal the top card and must put it onto the battlefield if it is a permanent card.
9. **Lightning Greaves (considered).** Untimely Malfunction does not target Krenko. The cut still stands on the real list of the deck's targets on Krenko: the equips, Brambleguard, Most Valuable Slayer, Warboss mentor, Seize the Day, Defiant, Battlements, Rogue's Passage and Sweeping Cleave.
10. **Aggravated Assault (considered, and notes.md).** It is more than a board loop that "pays for itself each combat". With Howlsquad Heavy at max speed and 5+ Goblins, those two cards loop unbounded combats inside one main phase. That would be a bracket question, not only a profile one. The exclusion stands.
11. **Interaction & protection packageWhy.** Original claim: "covering each wipe type." Correction: Krenko is covered against every wipe type (Defiant). The board is covered only against sorcery wipes (Warping Wail).
12. **Deflecting Swat checklist line.** Swat is not limited to single-target spells: it may change all targets. Only Untimely Malfunction needs a single target.
13. **notes.md.** Original claim: "Den of the Bugbear is the only land that can enter tapped." Correction: Castle Embereth also enters tapped without a Mountain. This is harmless with 30 Mountains. notes.md itself was not edited.

## Struck

None.

## Cards whose only reason was struck

None. No swaps suggested. Every corrected card keeps its slot with the note rewritten (see `claimsAudit.repicked`). The one weakened reason worth watching is Skullclamp, "the deck's main refill": it fights the 6 lords and 3 anthem banners. If goldfish games show it stalling, re-search the Card advantage slot for a draw piece that doesn't need 1-toughness tokens.

## Confirmed (highlights)

- **Trigger ordering.** Krenko, Shared Animosity, Two-Handed Axe, Most Valuable Slayer, Legion Warboss's mentor and Roar of Resistance all trigger when attackers are declared. Under CR 603.3b the active player puts their triggers on the stack in any order. The last one put on resolves first (CR 405.5 / 608.1). So putting Krenko's trigger on first makes it resolve last, and it counts his pumped power. Axe ruling: "double" means +X/+0 at resolution. Krenko ruling: his tokens aren't attacking.
- **Trumpet Blast, Castle Embereth, Purphoros.** Each can be used while Krenko's trigger is on the stack.
- **U.S.S. Defiant.** Equipment phases out with Krenko. He phases in at your untap step and can attack (ruling). It is not a creature without 8 charge counters (ruling).
- **Combats.** Karlach gives no extra main phase (ruling). Karlach and Hexplate work only in the first combat.
- **Lords.** All six +1/+1 lords say "other Goblins", so they pump Krenko. Goblin Warchief is a discount and haste, not a pump.
- **Win plan after a wipe.** The deck has no wipe of its own (Blazing Volley hits only opponents' creatures). Impact Tremors, Purphoros (indestructible, not a creature below 5 devotion), Court of Embereth and Bombardment survive creature wipes.
- **Opponent-dependent roles.** Court of Embereth's damage needs you to stay monarch. Opponents take it by dealing combat damage to you, with no consent step either way. Deflecting Swat and Untimely Malfunction's redirect need an opponent's targeted spell. No signature enabler needs an opponent's action, and none is counted twice.

## Bracket findings (Standing Orders 6)

None. There are no Game Changers (Jeska's Will is one and is correctly left out), no extra turns and no mass land destruction. There is no two-card infinite: Krenko with each of the 99 and the suspicious pairs (Howlsquad with each untapper, Mob Boss with each untapper, Karlach with Hexplate, Skullclamp with Mogg War Marshal, Bombardment with each token maker) are all finite. There is no multi-card board loop in the 99. Thornbite Staff (Mob Boss + Staff + free outlet: unbounded) and Aggravated Assault (see 10) are correctly left out.

## Profile checklist

| Item | Result | Why |
|---|---|---|
| Mana rocks assist the plan | met | Sol Ring is exempt. Heraldic Banner (red: Krenko +1/+0, so one more Goblin per attack) and Patchwork Banner (Goblin: +1/+1, the same) feed the commander's trigger, and their notes say so. Ruby Medallion, Idol, Tome and Vanquisher's Banner have no mana ability. |
| Target win turn 7-8 | met (on paper) | Turn 8, untested. No goldfish yet. |
| Tutors generally avoided | met | Goblin Matron only, thematic (a Goblin card). Ringleader reveals; it doesn't search. |
| Bracket 2 land destruction | met | None. |
| Multi-card board loops avoided | met | None in the 99 (see above). |
| Mana profile: Consistency | met | 30 Mountains + 7 utility lands. Only Den of the Bugbear (Goblin manland job) and Castle Embereth (without a Mountain) can enter tapped. 33 red sources. |
| Export: Archidekt | met | export.txt is in Archidekt format. deck_export didn't write the file, so the builder saved its text. |

No profile misses.
