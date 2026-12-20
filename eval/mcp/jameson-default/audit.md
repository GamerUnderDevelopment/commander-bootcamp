# Claims audit: J. Jonah Jameson: Extra! Extra! (Drill 8, default profile)

Auditor: a fresh agent that had not seen the build. It read only `jameson.deck.json`, plus card text (`card_lookup`), rulings (`card_rulings`), `scryfall_search is:gamechanger id<=R`, `deck_check`, `player_profile({profile:"default"})` and `get_build_context(step 8, default)`. Date: 2026-12-14.

Totals: **4 struck, 10 corrected.**

---

## Struck claims (false)

1. **considered → Pyreheart Wolf**: "Grants menace when it attacks, after attackers are declared, so JJJ does not trigger off it." False for this deck. The Wolf's trigger gives "creatures you control ... menace **until end of turn**". JJJ's trigger checks for menace when attackers are declared, so the Wolf misses the combat it attacks in. In every later combat that turn, though, each creature that was on the battlefield when the trigger resolved already has menace when declared, and JJJ fires for each one. The deck runs six extra-combat cards. Karlach alone makes the second combat happen every turn, and on those turns the Wolf (3 mana, undying) works as a second Goblin War Drums.
2. **considered → Frontier Warmonger**: "Same timing problem: menace arrives from an attack trigger." False for the same reason: "those creatures gain menace **until end of turn**". Every creature that attacked in combat 1 keeps menace, so when Karlach, Celebrant, Raphael, Relentless Assault, World at War or Aggravated Assault untaps it and it attacks again, JJJ fires. It is also a 4/4 for 4, which turns on Furious Rise.
3. **considered → Inquisitorial Rosette**: "Menace arrives on attack and its token enters attacking: no JJJ triggers." False in extra combats. "Attacking creatures gain menace until end of turn". The 2/2 Astartes token has vigilance, so it stays untapped, keeps menace and can be declared in the next combat. It fires JJJ then, and Rosette makes another token. The ruling that a token put onto the battlefield attacking "was never declared" applies only to the combat it enters in. Of the three, Rosette is the weakest pick (colorless, equip {3}).
4. **Field Orders, Sequencing**: "Tokens that enter tapped and attacking (Ragavan, mobilize Warriors, Echoing Assault copies, Origin chapter III Assassins) **never** trigger JJJ." False as written. This holds only for the combat they enter in:
   - The Origin III Assassins are permanent 1/1 menace tokens. They attack normally on later turns and fire JJJ every time.
   - Mobilize Warriors and Echoing Assault copies last until the next end step. Karlach untaps "all attacking creatures", and Combat Celebrant untaps "all other creatures", so these tokens can be declared in the extra combat. With War Drums or Echoing Assault ("creature tokens you control have menace") they fire JJJ there.
   - Only Ragavan ("exile that token at end of combat") truly never fires it.

   Replacement text: "Tokens that enter attacking don't trigger JJJ in the combat they enter. Assassins attack normally later; Warriors and Echoing copies can re-attack in an extra combat."

## Corrected claims (partly true)

1. **signature.firedBy**: "Menace granted by an attack trigger (Pyreheart Wolf, Frontier Warmonger, Inquisitorial Rosette) arrives after attackers are declared and does not fire it." The first-combat reading is correct: JJJ checks menace when the attacker is declared, and later menace does not trigger him retroactively. JJJ's rulings say nothing either way. The claim is incomplete, though. **Correct text:** "...does not fire it in that combat; the menace lasts until end of turn, so it fires JJJ for every affected creature in each later combat that turn."
2. **Aggravated Assault loop, wherever it appears (winPlan.primary, alternates[0], card note, checklist)**: the "five or more menace attackers" threshold is right only with plain one-mana Treasures. The real condition is 5 or more mana per combat that survives into the next main phase. Assault is "Activate only as a sorcery", so it must come from Treasures or mana that persists. Other sources lower the threshold:
   - **Alchemist's Talent level 2** ("Treasures ... Add two mana") or **Goldspan Dragon**: three menace attackers are enough.
   - **Qo'noS Quartermaster**: its mana lasts "until end of turn", so it counts as two.
   - **Professional Face-Breaker** adds a Treasure on combat damage.
   - Fire Nation Palace's firebending mana "lasts until end of combat", so it **cannot** pay for Assault.

   **The Talent-level-2 variant (JJJ + Assault + Talent + three menace attackers) is a board loop that is not named to the table** (see Profile check). Goldspan and Talent do not stack: each grants the same Treasure ability. **Correct text:** "Aggravated Assault repeats whenever one combat yields {5} of mana that lasts to the main phase: five menace attackers, or three with Goldspan Dragon or Alchemist's Talent level 2. Name every version to the table."
3. **winPlan primary, turn 8**: "four or more menace attackers ... an extra combat ... swings again for the kill." This does not add up against 120 total opponent life. Four typical bodies (2-3 power) over two combats deal about 20 unblocked damage. Menace still lets a player with two creatures block one attacker. See Recount for the arithmetic. **Correct text:** "Two combats with four attackers kill no one. A turn-8 table kill needs the Aggravated Assault loop, Hellrider or Ghost-Spider on a wide board across several combats, or a two-turn setup: combat Treasures, then X burn." The turn-8 target is untested (deck_check: no goldfish).
4. **Alchemist's Talent note / winPlan.afterWipe**: "Wins without creatures." Overstated. Level 3 deals damage equal to the mana value of each spell cast with Treasure mana, and leveling up costs 4 + {1}{R} + {4}{R} = 11 mana first. Worked example after a wipe: 20 Treasures (40 mana at level 2) pay for Comet Storm at X=37, kicked twice. That is 37 + 39 (mana value) = 76 to each opponent, which is a win. With about 10 Treasures it is roughly 20 each. **Correct text:** "Reach that can win from a large Treasure pile (about 12 or more Treasures with level 2), not a creature-free win in general."
5. **Furious Rise note**: the list of power-4+ creatures includes **Tectonic Giant, which is 3/4** (power 3). It omits Combat Celebrant (4/1), Smaug (4/3) and Soul of New Phyrexia (6/6). **Correct list:** Karlach, Raphael, Chitterlord, Goldspan, Ghost-Spider, Caves of Chaos Adventurer, Combat Celebrant, Smaug, Soul of New Phyrexia. Tectonic Giant counts only with Heraldic Banner naming red (+1/+0).
6. **Light Up the Stage**: "Spectacle {R} after any combat damage." Spectacle needs "an opponent lost life this turn" from any source. Combat damage to a creature doesn't count; Hellrider pings, Plunderer and Star Athlete damage, Fiery Confluence and Lightning Bolt do. It is a sorcery, so main phase 2.
7. **Heraldic Banner**: "+1/+0 to every red creature (team anthem)." Red creatures only. The Rats and Assassins (black), Sokenzan Spirits and Soul of New Phyrexia (colorless) don't get it. **Correct:** "anthem for the red creatures; tokens other than the Pirate, Warriors and Ragavan miss it."
8. **synergyPoints / Sequencing, JJJ's suspect on an opponent's best blocker**: true that it "can't block" for as long as it stays suspected, which is until it leaves or something unsuspects it. It also **gains menace when it attacks you**. Add that cost.
9. **packageWhy / history**: "eight at 1-2 mana" menace bodies. The count is **seven**: Goldhound, Frantic Scapegoat, Generous Plunderer, Kari Zev, Shock Brigade, Qo'noS Quartermaster, Irreverent Gremlin.
10. **packageWhy Protection**: "4 plus Talon Gates: one by turn 7 in about 46%." 46% is the figure for 4 cards (deck_check). With Talon Gates counted (5 cards) it is about **54%**. Only Defiant and Talon Gates handle exile, -X/-X and sacrifice wipes, and only for one creature.

## Confirmed (brief)

- **JJJ's trigger timing**: it fires on declaration, so a blocked or killed attacker still pays.
- **Suspect lasts**: suspecting JJJ himself on entry keeps him with menace until he leaves (ruling). His first attack fires the trigger; byTurn 4 is fine.
- **Goblin War Drums**: static, so it is in place before attackers are declared.
- **Gorilla War Cry**: "only during combat before blockers". The beginning-of-combat step is legal, and the menace lasts through later combats.
- **Daring Piracy and Ferocification**: both trigger at every beginning of combat on your turn, extra combats included. Karlach's extra combat has a beginning-of-combat step (ruling: no main phase in between).
- **Equipment and Auras**: Sticky Fingers, Beamtown Beatstick and Demonic Ruckus notes are correct.
- **Daily Bugle Building**: Smear Campaign is {1},{T}, sorcery speed, on a legendary creature. The any-color filter is correct.
- **Extra-combat notes**:
  - Aggravated Assault cost and timing are correct.
  - Karlach: first combat only. Untaps attackers, gives first strike, no extra main phase.
  - Combat Celebrant: exert once per turn and untap all others.
  - Relentless Assault is correct.
  - World at War: the rebound works (cast in upkeep, the "second main phase this turn" still comes).
  - Raphael: first combat damage each turn only.
- **Payoffs and finishers**: correct for Smaug, Goldspan (3 Treasures = 6 mana with War Drums), Hellrider, Ghost-Spider (X = attacking creatures at resolution), Comet Storm and Crackle (X=2 is 8 mana for 10 to each of two targets).
- **Menace bodies**: every printed menace body is confirmed: Goldhound, Plunderer, Kari, Shock Brigade, Qo'noS, Gremlin, Face-Breaker, Lightning, Veronica, Star Athlete, Redcap, Chitterlord, Raphael, Ghost-Spider. Frantic Scapegoat suspects itself.
- **Echoing Assault**: the copy enters attacking and doesn't trigger (ruling). A copy of Combat Celebrant cannot exert, because creatures put onto the battlefield attacking can't be exerted (Celebrant ruling).
- **Card draw and Treasure cards**: correct for Big Score, Unexpected Windfall, Outpost Siege (Khans), Heroes for Hire, Tectonic Giant, Caves of Chaos Adventurer and Hell to Pay.
- **Removal**: Mizzium Mortars overload is {3}{R}{R}{R} and one-sided. The Fiery Confluence caution is correct, and so are Chaos Warp and Vandalblast.
- **Protection**:
  - Swiftfoot Boots (hexproof only; it doesn't stop your own targeting).
  - Lightning Greaves left out for shroud: correct.
  - U.S.S. Defiant: flash, phases itself and one creature; it beats every wipe type for that creature.
  - Talon Gates: the {4} hand ability has no timing restriction, so it works at instant speed.
  - Soul of New Phyrexia: destroy and damage only, also from the graveyard.
  - Manhole Cover: destroy and damage only.
  - "No board-wide answer to exile, -X/-X or sacrifice" is correct.
- **Lands**:
  - Castle Embereth, Arena of Glory, Sokenzan (cheaper per legendary creature), Mines of Moria, Rogue's Passage and War Room (1 life in mono-red) are correct.
  - Fire Nation Palace is correct as written. Its mana lasts only until end of combat: fine for Comet Storm, Rogue's Passage, Castle Embereth or flash protection, but not for sorcery-speed cards.
  - The history note that only Mines can enter tapped early is correct.
- **Rocks and notes**:
  - Sol Ring note: a turn-2 JJJ works, and Sol Ring is not a Game Changer.
  - Arcane Signet note is correct.
  - Ruby Medallion is "not a rock": correct, it has no mana ability.
  - "No tutors": correct; the deck has none.
- **Fable of the Mirror-Breaker exclusion**: Reflection of Kiki-Jiki + Combat Celebrant repeats combats for {1} per copy. With JJJ's Treasures it pays for itself. Treating it as a two-card combo and leaving it out at Bracket 2 is the right call.
- **Star Athlete (4.9)**: the opponent chooses ("may sacrifice"), but either choice costs them a permanent or 5 life, so it counts. Its menace, which is what makes it an enabler, is printed and not optional.

## Recount

- **Slots**: 14 + 8 + 6 + 7 + 8 + 8 + 7 + 4 + 37 lands = 99, plus the commander makes 100. Each card sits in one slot.
- **Signature enablers**: 24, none counted twice. All are menace bodies, self-suspect, or granters you put on your own creatures, so all count outright. Origin of the Hidden Ones fires one turn late (chapter II). Echoing Assault is correctly conditional.
- **Engine roles reuse cards**: Professional Face-Breaker, Qo'noS, Star Athlete and Aggravated Assault each appear in two roles. That is acceptable for roles but must not be summed as separate enablers.
- **Package odds** (14 cards seen by turn 7) match deck_check: granters 72%, extra combats 61%, payoffs 67%, card advantage 72%, protection 46% (54% with Talon Gates).
- **Win-turn arithmetic (120 total opponent life)**:
  - **Plan as written**: four menace attackers × about 2.5 power × 2 combats ≈ 20 damage. Add 4-8 from Hellrider and 4 Treasures per combat. That kills no one. Opponents with two untapped creatures can still double-block one attacker each combat, and JJJ's suspect only removes one blocker.
  - **A strong turn 8**: JJJ, Plunderer, Qo'noS, Veronica, Chitterlord (plus 2 Rats per entry and attack), Karlach and War Drums. That is about 22 power in combat 1 and about 24 in combat 2: around 46 unblocked, all of which can go at one player. It also makes about 16 Treasures. Crackle at X=4 (14 mana) then deals 20 to each opponent: about 60 more. That reaches 120 only if almost nothing is blocked and seven specific permanents landed.
  - **Realistic kill**: the Assault loop (unbounded combats, with Hellrider or Ghost-Spider adding damage through blockers), or a two-turn Treasure build-up into X burn. Turn 8 is optimistic.
  - **Removal on the win turn**: the deck holds only Lightning Bolt and Abrade at instant speed for blockers. Mortars overload and Star Athlete are the blocker clearers.

## Bracket check (rules, Standing Orders 6)

- **Game Changers: none.** `is:gamechanger id<=R` returns 17 cards: Ancient Tomb, The One Ring, Jeska's Will, Mana Vault, Chrome Mox, Gemstone Caverns, Mox Amber, Gamble, Mox Opal, Mox Diamond, Underworld Breach, Field of the Dead, Grim Monolith, Lion's Eye Diamond, Glacial Chasm, Mishra's Workshop and Tabernacle. None of them is in the deck.
- **Two-card infinite combos: none found.** Pairs checked:
  - Karlach + Celebrant, Karlach + Raphael, Celebrant + Raphael: all finite. Karlach works in the first combat only, Celebrant exerts once per turn, Raphael works on the first damage each turn.
  - Any extra-combat spell paired with any other card: one-shot.
  - Aggravated Assault + Goldspan: one Treasure (2 mana) per combat, short of 5.
  - JJJ + Goldspan + Assault with JJJ suspecting Goldspan: two Treasures (4 mana), short. It loops only with a fourth card giving JJJ menace.
  - Assault + Talent, Assault + Qo'noS: short without a board.
  - Echoing Assault copies: they can't exert, and legendary copies hit the legend rule.
  - No mana creatures that untap, no Treasure creation doublers (Goldspan and Talent double mana and do not stack), no Kiki or Fable.
- **Chained extra turns: none.** World at War's rebound gives combats, not turns.
- **Mass land destruction: none.** Vandalblast overload hits artifacts only.
- **Tutors: none.**
- **Board loops** (allowed under the rules, must be named; Standing Orders 6):
  - (a) Assault + 5 menace attackers: **named**.
  - (b) Goldspan + War Drums + JJJ + Assault: **named**. Its variants with JJJ's menace from Smear Campaign, Ferocification, Gorilla War Cry or an Aura instead of War Drums are the same loop. Name it as "Goldspan + JJJ with menace + Assault".
  - (c) **Alchemist's Talent level 2 + JJJ + Assault + three menace attackers: NOT named.**

**Verdict: the deck is legal at Bracket 2.** The one finding is loop (c), which is not named to the table.

## Profile check (default profile, preferences)

- **Requirement "multi-card loops allowed, tell the table"**: met for loops (a) and (b), **missed for loop (c)**. Add it to "Tell the table".
- **Mana profile: missed.** The default profile sets none and says to ask the player. The builder chose Consistency on its own ("the player could not be asked"). The player must hear this and choose.
- **Export format archidekt**: cannot be confirmed from the deck file. The builder must confirm deck_export ran in archidekt format.
- **Target win turn 8**: untested (no goldfish game). The arithmetic above says it is optimistic without the loop.
- **Mana rocks** (allowed by the default profile; each needs a reason in its note):
  - Sol Ring: met (turn-2 JJJ).
  - Arcane Signet: met (turn-3 four-drop).
  - Heraldic Banner: met (anthem feeds the swing).
  - **Mind Stone: missed.** "Cashes in for a card" is a one-time draw, and no draw trigger in the deck uses it.
  - **Commander's Sphere: missed** for the same reason ("sacrifice for a card late").
  - Ruby Medallion: correctly not a rock.
- **Tutors**: none in the deck, so nothing to name.

## Anti-synergy with Jameson's text

- **Tokens entering attacking**:
  - Ragavan never fires JJJ.
  - Mobilize Warriors, Echoing copies and Origin III Assassins miss the combat they enter, but can fire later (struck claim 4).
  - Gnoll War Band was correctly left out.
- **Eight non-menace creatures**: Karlach, Combat Celebrant, Smaug, Goldspan, Hellrider, Tectonic Giant, Caves of Chaos Adventurer and Soul of New Phyrexia fire JJJ only under a granter. That is acceptable, since they are payoffs, but War Drums is the only static team granter. Pyreheart Wolf and Frontier Warmonger would cover the extra-combat turns (see Re-picks).
- **Suspecting JJJ himself**: he can't block.
- **Suspecting an opponent's creature**: it gets menace against you.
- **Fiery Confluence's creature mode**: kills your own 1/1s (Goldhound, Scapegoat, Rats, Assassins, Pirate). The note covers it.
- **Generous Plunderer**: gives an opponent Treasures, which your Vandalblast overload would also destroy. Minor.
- **Echoing Assault's copy is mandatory**: "choose target nontoken creature". If the only nontoken attackers are legendary (JJJ, Kari, Lightning, Veronica, Raphael, Ghost-Spider, Smaug, Karlach), the copy dies to the legend rule. You keep the original, so this is harmless.
- **No shroud on the commander**: Swiftfoot Boots was chosen over Lightning Greaves. Correct.

## Re-pick suggestions

- **Pyreheart Wolf (3 mana)**: on every Karlach, Celebrant, Relentless, World at War, Raphael or Assault turn it is a team menace granter for combats 2 and later, and undying makes it sticky. Candidate slots: Commander's Sphere or Mind Stone (both profile misses), or Gorilla War Cry (one-shot).
- **Frontier Warmonger (4 mana, 4/4)**: attackers keep menace into later combats, and it turns on Furious Rise. Candidate slots: Irreverent Gremlin or Light Up the Stage.
- **Inquisitorial Rosette**: weaker (equip {3}); only if a granter slot opens.
- **Mind Stone and Commander's Sphere**: either rewrite each note with a real reason, such as ramping into a named target (turn-3 War Drums plus a 1-drop, or a turn-4 Goldspan or Ghost-Spider), or swap them as above.
- **Notes to fix without swaps**: Furious Rise (creature list), Alchemist's Talent (reach, not a guaranteed win), Light Up the Stage (spectacle condition), Heraldic Banner (red creatures only), the Assault loop threshold and the Talent loop's naming, and the turn-8 win plan text.
