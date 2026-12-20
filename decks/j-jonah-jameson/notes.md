# J. Jonah Jameson, Bracket 2: build notes (2026-12-13)

Files: `jameson.deck.json`, `jameson.html` (sheet). Stopped after Drill 7; the claims audit (Drill 8) is still to run.
The player couldn't be asked anything during the build, so every sign-off below was decided by me from the saved profile. The rejected alternatives are listed so you can choose.

## Commander (Drill 1)
J. Jonah Jameson {2}{R}, 2/2 Legendary Human Citizen, mono-red. Verified with card_lookup and card_rulings:
"When J. Jonah Jameson enters, suspect up to one target creature." / "Whenever a creature you control with menace attacks, create a Treasure token."
Only one card matched the name (`"Jameson" is:commander` returned 1). He is not flagged as a Game Changer.

## Value sources and engine (Drill 2)
| Source | Own query | Shared with main engine query |
|---|---|---|
| Treasure trigger (main engine) | `keyword:menace or otag:gives-menace` | n/a |
| ETB suspect | `keyword:suspect or o:suspect` (8) | 62%, so not separate |
| Treasure output (payoffs) | `otag:synergy-treasure` (20) | 5% |

- **Engine:** no engine page fits. Each menace attacker makes one Treasure per combat. Treasures don't carry the trigger, so the engine grows with board width and with the number of combats, not exponentially. Treasures pay for more menace bodies after combat.
- **Rules that drive the build:**
  - The trigger checks menace when attackers are declared. "Whenever you attack" and "whenever this attacks" menace grants are too late. This is the same timing as the Raid Bombardment ruling, where the condition is checked when the ability triggers.
  - Tokens that enter already attacking were never declared as attackers, so they make no Treasure (rulings on Shock Brigade and Kari Zev).
  - An extra combat declares attackers again, so the trigger fires again.

## Template (Drill 5): SIGN-OFF ITEM
- **Chosen:** default template, one plan pool, moved to fit the curve: 36 lands / 9 mana / 10 card advantage / 12 interaction / 32 plan.
- **Why the default and not the 8x8:**
  - deck_check counts two separate value sources, but the second (Treasure payoffs) is the after-step of the same ability, not a separate commander ability.
  - The main engine's feeders (109 non-GC menace creatures, 58 tagged menace grants) fill the pool many times over.
- **Why the numbers moved:**
  - The commander costs 3, and JJJ himself makes mana.
  - Every mana card is a body or a Treasure maker, because the profile bans plain rocks.
  - Mono-red removal is mostly creature burn, so interaction drops to 12 and the deck races instead.
- **Rejected alternatives:**
  - (a) 8x8 with packages: menace bodies, menace grants, Treasure converters, extra combats, mana, card advantage, removal, protection.
  - (b) Unmodified default 38/10/10/15/26.

## Signature ability (Drill 6)
- **Ability:** "Whenever a creature you control with menace attacks, create a Treasure." The fired-by date is set to turn 3.
- **Enablers:** 33 cards fire it with no choice left to an opponent:
  - JJJ suspecting himself
  - 22 menace creatures
  - Auras and Equipment: Beatstick, Sticky Fingers, Billy Club, Convenient Target, Headsplitter
  - Goblin War Drums, Ferocification, Gorilla War Cry, Demoralize, Frillscare Mentor
  - Origin of the Hidden Ones, Daily Bugle Building
- **Chance:** deck_check gives **99%** of holding one by turn 3 (10 cards seen). In practice it fires on turn 3 when a 1-2 drop with menace is out before JJJ. JJJ alone fires it from turn 4 if he suspects himself.
- **Repeatable:** Goblin War Drums (static team menace) and Daily Bugle Building (menace on JJJ every turn).
- Unproven until a goldfish game logs it (Drill 10).

## Win plan (Drill 4): SIGN-OFF ITEM
- **Primary:** a wide menace alpha.
  - Team menace from Goblin War Drums, or from Gorilla War Cry or Demoralize cast in the beginning of combat.
  - An extra combat repeats the attack and the Treasures: Karlach, Relentless Assault, Seize the Day, World at War, Great Train Heist or Raphael.
  - Reckless Fireweaver and Ingenious Artillerist deal 1 damage to each opponent per Treasure.
- **Backup:** Treasure burn that doesn't need hits.
  - Attack triggers still make Treasures through blockers.
  - Pingers: Fireweaver, Artillerist, Hedron Detonator.
  - Smaug deals damage equal to the Treasure count.
  - Broadside Bombardiers boasts a Treasure for 2.
  - Alchemist's Talent level 3.
- **After a wipe:** Treasures are artifacts and survive creature wipes. Alchemist's Talent (an enchantment) plus Fiery Confluence's "2 to each opponent" mode is the noncreature path.
- **Win turn: turn 8 (untested).** This is inside the player's 7-8 target and on the Bracket 2 floor of 8. How I got it, as a goldfish estimate:
  - Turn 1-2: menace drops. Turn 3: JJJ, first Treasure.
  - Turn 4: Drums or a pinger, about 3 Treasures a turn.
  - Turn 5-6: Karlach or an extra-combat spell doubles the Treasures and damage.
  - Against 3 × 40 life with blockers and removal, the table falls around turn 8. Nothing has been goldfished yet.
- **Rejected alternatives:**
  - (a) **Aggravated Assault loop.** With 5+ menace attackers, each combat's Treasures pay {3}{R}{R} for the next combat. It is open-ended and reads as a de facto infinite at Bracket 2. Left out; the player may allow it.
  - (b) Alchemist's Talent Treasure-storm as primary: slower, turn 9+.
  - (c) Commander damage. JJJ is a 2/2, so this was never viable.

## Other decisions normally the player's
- **Bracket 2** (profile default). No Game Changers; deck_check raised none.
- No two-card infinites found. Pairs I checked:
  - Fable of the Mirror-Breaker's Reflection: none of the usual partner creatures are in the deck.
  - Karlach adds a combat only on the first combat each turn.
  - Raphael adds a combat only on the first hit each turn.
- No tutors.
- No land destruction.
- **Mana profile:** consistency.
  - 32 Mountains plus 4 untapped utility lands: Daily Bugle Building, Talon Gates of Madara, Sokenzan and Fountainport.
  - No land enters tapped.
- **Budget:** not set, so no budget limit was applied.
  - Fable of the Mirror-Breaker and Goldspan Dragon are the expensive cards.
  - If there is a budget, swap them for Diamond Pick-Axe and Bonehoard Dracosaur, or for cheaper menace bodies.
- **Swiftfoot Boots instead of Lightning Greaves:** Greaves' shroud would stop the deck's own Auras, Equipment and Daily Bugle Building from targeting JJJ.

## Known weaknesses (for the auditor and the player)
- **Wipe protection is thin.** Mono-red has no team phasing, indestructible or counterspells outside Game Changers.
  - Only U.S.S. Defiant and Talon Gates of Madara phase out one creature each. deck_check warns about this; the Field Orders say so.
  - The deck answers wipes with resilience instead: banked Treasures, a held hand, and refill.
- **Enchantments:** only Chaos Warp and Wild Magic Surge can answer them.
- Suspected creatures can't block, so JJJ's ETB costs a blocker.

## Server faults and Drill ambiguities
1. **Signature chance ignored the command zone.**
   - Fault: with only JJJ listed as an enabler, deck_check first reported 100% (0 cards seen), then 34%, 17% and 11% as the deck filled. It treats the commander as a library card, although he is always available from the command zone.
   - What I did: listed every enabler. The 99% figure comes from the 99 cards, not from JJJ.
2. **Star Athlete flagged as optional.**
   - Fault: deck_check calls it "optional for the opponent" because of the "may" in its attack trigger, but its menace, the part that fires JJJ, is not optional.
   - What I did: kept it with a card note and a Field Orders line.
3. **Talon Gates of Madara not read as wipe protection.**
   - Fault: deck_check's wipe-answer reader doesn't count it, though it phases out a creature at instant speed ({4} from hand), the same effect as U.S.S. Defiant.
   - Fault: Defiant itself is listed as a "limited answer, not counted", so the warning "no answer to destroy/exile/-X/-X/sacrifice" stays on.
   - What I did: recorded both in the engine role "Protection by wipe type" and in the Field Orders wipe matrix.
4. **Ambiguity: is a commander ability's output a value source?**
   - Drill 2 defines a value source as "each commander ability". JJJ's Treasure payoffs belong to the same ability as the main engine but share only 5% of its query, so the server counts two sources and points to the 8x8.
   - What I did: listed it as a third entry for transparency, kept the default template, and recorded the reason in structureWhy.
5. **Drill order: queries saved late.**
   - Drill 3 says save queries "before any package search", but the Drill 2 overlap test already needs the queries run.
   - What I did: ran them in Drill 2 and saved all 15 with deck_plan (pool) during Drill 3-4. Saving was later than the searches.
6. **Game Changer status isn't printed by card_lookup.**
   - card_lookup's description says it shows Game Changer status, but it printed none for any card.
   - What I did: relied on `-is:gamechanger` in every pool query and on deck_check, which raised no Game Changer error.
7. **otag syntax quirk.** `otag:impulse-draw` combined with `t:permanent` returned "No cards match", although the tag alone returns 185. Possibly a search fault. What I did: ran the tag alone and read the results.
8. **Raid Bombardment used as an analogy.** No ruling on JJJ addresses menace gained after attackers are declared, so I relied on the Raid Bombardment ruling. The auditor should confirm it.

## After the audit (2026-12-13)
The audit is in `audit.md`: 1 claim struck, 13 corrected. Before applying anything I checked each item with card_lookup and card_rulings. Every correction held up, so I rejected none. The audit is recorded with deck_plan (claimsAudit), and deck_check now reports no errors.

### Swaps
- **Seize the Day → Own the Day.**
  - Seize the Day reads "Untap target creature", so its extra combat is a one-creature Treasure round.
  - Own the Day untaps every creature that attacked. It costs {1}{R}{R} if you attacked all three opponents ({4}{R}{R} at full price).
  - I passed on Overpowering Attack: its freerunning cost needs combat damage from an Assassin or the commander.
- **Frillscare Mentor → Pyreheart Wolf.**
  - Mentor's counter needs a non-Human creature, and JJJ, Mentor and 10 other creatures in the deck are Human.
  - The Wolf's team menace lasts until end of turn. It makes no Treasures in the first combat, but every extra combat that turn becomes a full-team Treasure round. It also has undying.
  - The Wolf is listed as a conditional enabler (extra combats only), so it is not counted in the signature chance.

### Notes and claims rewritten
- **Chaos Warp:** the claim that it was the only enchantment answer is struck. Wild Magic Surge also destroys any permanent an opponent controls.
- **Menace timing:**
  - Attack-trigger grants (Pyreheart Wolf, Battlesong Berserker, Frontier Warmonger) miss the first combat but fire JJJ in every extra combat.
  - Fixed in the synergy points, the signature's fired-by text and the cut reasons.
- **Relentless Assault, World at War, Own the Day:** creatures cast in the extra main phase are summoning-sick. Only equips, Auras and hasty creatures help that combat. Fixed in the card notes and Field Orders.
- **Alchemist's Talent:**
  - Its two Treasures enter tapped.
  - Level 3 is reached only through level 2, so it costs 11 mana in all.
  - It doubles each Treasure's mana rather than making more Treasures, and it does the same thing as Goldspan Dragon, so the two don't stack. It moved to a new "Treasure mana doublers" role alongside Goldspan.
- **Galvanizing Tenor:** goad does not stop the goaded creatures from blocking.
- **Fiery Confluence:** mode 1 kills Ingenious Artillerist and the deck's other X/1s.
- **Wild Magic Surge:** the replacement only has to share a card type, it is random, and the opponent must put it onto the battlefield.
- **Fable / Reflection of Kiki-Jiki:** it copies nonlegendary creatures only. A copy of a suspected creature isn't suspected, so it has no menace.
- **Convenient Target:** it returns to hand only from the graveyard.
- **Signature enablers:** Headsplitter and Origin of the Hidden Ones are delayed and now listed as conditional. Outright enablers number 30, and the chance by turn 3 is 98%.
- **After a wipe:** rewritten as a grind over several turns, not a kill path.

### Win turn
- **Now turn 9 (untested)**, which misses the player's 7-8 target.
- The audit's arithmetic: a kill on turn 8 needs JJJ, team menace, about 6 attackers, an extra combat that untaps the team, both converters (Fireweaver and Artillerist) and a multiplier (Xorn or Manufactor). Typically one opponent dies on turn 8 and the table on turns 9-10.
- I record 9, not 8: removal on either converter pushes it later, and nothing has been goldfished.

### Smallest changes that could close the gap (player's choice; none applied)
1. **Allow Aggravated Assault**, in place of Edgewall Pack.
   - Once 5 or more menace creatures attack, each combat's Treasures pay for the next.
   - It is open-ended, which is why I rejected it at Bracket 2. If the table accepts it, it is a one-card change that turns a good turn 7-8 into a kill.
2. **More extra combats:** swap Edgewall Pack and Galvanizing Tenor for Overpowering Attack and Combat Celebrant, taking extra combats from 6 to 8.
   - A team extra combat then shows up more often by turns 7-8. This is a smaller gain than option 1.
3. Both options are untested. Goldfish 3 games (Drill 10) before choosing.

### Remaining deck_check warnings, explained
- **"No answer to destroy/exile/-X/-X/sacrifice wipes."**
  - Mono-red has no team phasing, team indestructible or counterspells outside the Game Changer list.
  - U.S.S. Defiant and Talon Gates each phase out one creature. deck_check does not count Talon Gates, and calls Defiant "limited".
  - The Field Orders say plainly that nothing saves the whole board.
- **"Two value sources with one plan pool."** The reason is on record in structureWhy (see Drill 5 above).
- Pyreheart Wolf sits in the engine role "Menace grants that apply before attackers are declared". That is true only in extra combats; its signature entry marks it conditional.

### Server faults found in this round
- deck_swap would not remove "Fable of the Mirror-Breaker" by its front-face name ("Not in deck"). It needed the full name, "Fable of the Mirror-Breaker // Reflection of Kiki-Jiki".
- deck_swap has no way to edit a card's note. To fix notes I removed the card (without keeping it in the maybeboard) and added it back.
