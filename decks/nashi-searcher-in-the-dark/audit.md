# Claims audit: Nashi, Searcher in the Dark

Fresh-agent audit, 2026-12-15 (Drill 8). Only `nashi.deck.json` was read from the build. Card text from `card_lookup`, rulings from `card_rulings`. Nashi, Genji Glove, Super State, Teval's Judgment and Vanishing have no rulings, so claims about them rest on card text and the general rules.

## Struck claims (false)

1. **"Chance of firing by turn 3: 84%, 16 enablers work alone, target 80% met" (signature, `byTurn: 3`).** Three of the 16 can't fire on turn 3 from a turn-2 Nashi without extra mana:
   - Minas Morgul, Dark Fortress: enters tapped, then {3}{B} plus its own tap, so five mana sources.
   - Thassa, God of the Sea: {2}{U} to cast, then {1}{U} to activate. Turn 4.
   - Krydle of Baldur's Gate: {U}{B} to cast, then {2} on the attack. Turn 4.

   That leaves 13 cards: 77% in 10 cards seen. K-9 also has to be cast on turn 1 (its ability needs {T}, and turn 2 belongs to Nashi), which makes the real figure about 76.7%. **The 80% target is missed on turn 3.** It is met on turn 4: 15 cards (all but Minas Morgul), 85% in 11 cards seen.
   These are chances of holding an enabler. They do not include having the right lands.
2. **"The Shrines and Polluted Cistern are noncreature enchantments and survive The Meathook Massacre, Phyrexian Scriptures and One Ring" (`afterWipe`).** False for one Shrine: Go-Shintai of Hidden Cruelty is a 2/2 enchantment creature. Scriptures destroys it and Meathook kills it at X = 2 or more. It survives One Ring because it is legendary. The other four Shrines and Cistern do survive all three.
3. **Urborg "a Swamp that Nashi can find", Tolaria "an Island that Nashi can find".** Both are plain "Legendary Land" with no basic land type. They do not turn on Drowned Catacomb or Gloomlake Verge, and Polluted Delta can't fetch them. Say "untapped black source" and "untapped blue source". (Oboro's "legendary Island source" has the same problem. With Urborg, Tomb of Yawgmoth out, every land is a Swamp.)
4. **Haunted One in the role "Reliability (pays even if blocked)".** When Nashi is blocked he gets +2/+0 and undying, but no cards, mana or damage to a player. It belongs in Power, where it is already listed. Only Sword of the Animist and Bitterthorn pay when blocked.

## Corrected claims (partly true)

1. **Super State "turns the last two kills into one turn" (`primary`, Field Orders).** The spread damage is ordinary damage to life totals, not commander damage. At 11 power, one hit puts 11 commander damage on one player and takes 11 life from each other opponent. Correct text: "Super State kills a second player in the same turn only if that player's life is already at or below the damage. Attached for four hits of 10 or more, it alone takes a 40-life player to zero." Genji Glove's half of the claim is **confirmed**: at 11 power, two double-strike combats deal 22 commander damage to each of two players (not with Teferi's Veil out).
2. **Swan Song: "gives a 2/2 flier that can block a flying Nashi".** Not alone. Nashi has menace, so the Bird needs a second creature that can also block a flier. It can't block him at all under "can't be blocked".
3. **Creeping Peeper: "enchantment spells only, which is most of the deck".** 41 of the 99 cards are enchantments: 41 of the 62 nonland cards. Say "two-thirds of the nonland cards". The mana also unlocks doors (Dim Oubliette). It can't cast Nashi or Equipment.
4. **Phyrexian Scriptures and One Ring: "one-sided wipe".** Neither is strictly one-sided.
   - Scriptures destroys all nonartifact creatures, yours included (the note says so itself). Opponents' artifact creatures live.
   - One Ring destroys your nonlegendary creatures too. Opponents' commanders and other legends live.
   - Correct text: "spares Nashi".
5. **Field Orders, list of your own creatures that die to those wipes.** Incomplete.
   - Both also destroy Creeping Peeper and the Germ token.
   - Scriptures also destroys Krydle, Basim and Go-Shintai (and Nashi without chapter I).
   - K-9 and H.E.R.B.I.E. survive both. Thassa is indestructible.
6. **Scriptures chapter I and Teferi's Veil.** Missing conflict: chapter I targets, and a phased-out Nashi can't be targeted. With the Veil out, cast Scriptures before combat. Chapter I's +1/+1 counter also turns off Haunted One's undying.
7. **One Ring: "pick a small Ring-bearer".** Incomplete.
   - The Ring's first ability also says the Ring-bearer "is legendary and can't be blocked by creatures with greater power". That is conditional evasion for a small Nashi.
   - It also lets a nonlegendary Ring-bearer (for example Entity Tracker) survive chapter II.
   - Chapter I is a mill, so it triggers Polluted Cistern and can hit Kozilek.
8. **Kozilek, "leave him there" / "in hand or on the battlefield, nothing resets your library".**
   - His trigger is "put into a graveyard from anywhere". It has already triggered when Nashi mills him, so the shuffle happens even if you take him into hand. Leave him because he then goes back into the library and can reset it again.
   - On the battlefield he still resets the library when he dies.
   - The shuffle also takes Smoke Shroud, Demonic Embrace and any creature you wanted for Dim Oubliette or Takenuma.
9. **Library warning: "you lose if you must draw from an empty one".** True, but it doesn't name the deck's own forced draws. Combat Research's draw and Security Bypass's connive are mandatory and trigger on the same hit as Nashi's mill. Put the draw on the stack last so it resolves before the mill. With double strike the second hit can force a draw from a library the first hit emptied. Curious Obsession says "may". Phyrexian Arena, Honden and the draw step are mandatory too.
10. **"Keep hands with two or three lands including blue."** Nashi costs {U}{B}. Keep hands that make both colors by turn 2.
11. **Counterspell: "answers every wipe type".** Only wipes cast as spells, as the Field Orders already say. Not abilities (a Saga chapter, an activated wipe).
12. **"Constellation creatures" drain (`primary`).** The draining creatures are Grim Guardian (constellation) and Balemurk Leech (eerie). Doomwake Giant has constellation but doesn't drain. Grim Guardian, Leech and Cistern cause life loss only; only the Shrines (and Soul Enervation) also gain you life.
13. **Northern Air Temple "scales with five Shrines".** Only its enter trigger scales. After that it is 1 life per Shrine entering. Stone Fangs is the one that scales every turn.
14. **"Every legendary card in the 99 is a hit, including ... Equipment".** Only legendary Equipment. Genji Glove and Helm of the Gods are misses (their card notes say so).
15. **Thassa: "an enchantment until blue devotion reaches five".** She is always an enchantment; she isn't a *creature* until then. Nashi and his Auras count toward her devotion, so Teferi's Veil or Vanishing can switch her off.
16. **Minas Morgul: "turn 5 or later".** True on lands alone. Sol Ring or a mana creature makes it earlier. The counter is lost if Nashi leaves the battlefield, so "permanent" means while he stays.
17. **H.E.R.B.I.E.: surveils "on turns you cast a noncreature spell".** Only if you cast it before combat: the ability checks at the beginning of combat.
18. **Haunted One, undying.** Missing condition: leave Nashi in the graveyard when he dies. If you move him to the command zone, undying can't return him.

## Confirmed (brief)

- **Evasion notes:** all 11 Auras, K-9 (ward only while untapped), Krydle, Shizo (fear plus menace), The Black Gate and Wrecking Ball Arm as conditional.
- **Minas Morgul:** "A permanent with a shadow counter on it has shadow" (ruling).
- **Aqueous Form:** the scry resolves before damage, so it does set up the mill.
- **Smoke Shroud:** works from the graveyard; Nashi is a Ninja.
- **No attachment conflicts.** Nothing in the 99 gives shroud or "can't be enchanted". Combat Research's ward and Plaza's hexproof don't stop your own Auras.
- **Teferi's Veil:** phases Nashi out after damage resolves (ruling), back before your untap. It does cost Genji Glove's second combat and post-combat Auras.
- **Vanishing:** phasing answers all five wipe types, and attachments phase with him (Oubliette ruling).
- **Vigilance against Haunted One**, and **Super State against Wrecking Ball Arm** (latest timestamp sets base power).
- **Genji Glove:** two triggers per combat, one extra combat, no loop ("first combat phase of the turn").
- **Excalibur** cost reduction, Blackblade, Helm, Auramancer's Guise (counts itself), Eldrazi Conscription.
- **Polluted Cistern** counts every card type milled, including cards you then take. **Teval's Judgment** triggers on the pick, a new mode each time in a turn. **Soul Enervation** needs a creature card.
- **The Irencrag:** stops making mana once changed, indefinitely (ruling).
- **Entity Tracker** as the closest enchantress: a search found only one other blue-black creature that draws on enchantments entering (Shoal Kraken, which also discards).
- **Protection:** Mithril Coat, Plaza of Heroes and Otawara notes, including no commander tax from hand.
- **Interaction:** Witness Protection, Imprisoned in the Moon, Eaten by Piranhas, Nowhere to Run, Oubliette, An Offer You Can't Refuse, In Bolas's Clutches.
- **Wrecking Ball Arm** alternate: three hits of 7 is 21.
- **The `considered` reasons**, except the two "simulated" ones (Wound Reflection, Syr Konrad), which can't be checked from the deck file.

**Cards that depend on an opponent.** Few. Nashi's trigger needs an unblocked hit; stopping it costs a blocker or a spell. Annihilator 2: "defending player sacrifices two permanents", no option to decline, but they choose which. Ward {1}: the opponent may pay.

## Recount

Front-face and combined characteristics. The only double-faced hit is the Room, an enchantment on both halves. Clearwater Pathway is not legendary.

| Slot | Cards | Hits | Misses |
|---|---|---|---|
| Plan | 33 | 30 | Genji Glove, Helm of the Gods, Balemurk Leech |
| Mana advantage | 8 | 6 | Sol Ring, Creeping Peeper |
| Card advantage | 7 | 6 | Entity Tracker |
| Interaction | 14 | 11 | Counterspell, Swan Song, An Offer You Can't Refuse |
| Lands | 37 | 12 | 13 nonlegendary nonbasics, 12 basics |
| **Total** | **99** | **65 (65.7%)** | 34 |

- Enchantments: 41 (23 Plan, 2 Mana, 5 Card, 11 Interaction). The other 24 hits are legendary only.
- Expected cards found:

| Damage | All hits | Nonland hits | Chance of finding nothing |
|---|---|---|---|
| 2 (bare Nashi with Aqueous Form or Cloak) | 1.31 | 1.07 | 11.6% |
| **3** | **1.97** | **1.61** | **3.8%** |
| 5 | 3.28 | 2.68 | 0.4% |

- "About 2 cards from a 3-power hit" is **confirmed**. About 0.4 of those are lands, so it is about 1.6 spells. The older history entry's "about 2 cards on the first hit" is only true at 3 power.
- "30 of the 33 plan cards" is confirmed. The pool of 2443 is confirmed.
- Structure: the 7 freed slots (1 land, 2 mana, 3 card, 1 interaction) are confirmed. The superseded entry's "12 freed slots" and "29 of the 33" are wrong; the newest entry corrects both.

**Self-decking.** Killing three players with commander damage mills at least 63 cards, 66 at six hits of 11. By turn 9, 16 cards are drawn normally, so 83 remain before the mill and about 17 after it, less all extra draws. The reset matters, and it works as claimed apart from correction 8. Kozilek is the only reset. He is drawn naturally by turn 9 in 16% of games, and then must be discarded to work.

**Win turn 9.** I ran a rough simulation (6,000 games, no blockers once evasion is out, no removal, colors ignored):

| By turn | Table dead | First player dead |
|---|---|---|
| 6 | 1% | 53% |
| 7 | 11% | 77% |
| 8 | 43% | 87% |
| 9 | 74% | 92% |
| 10 | 88% | 95% |

Median table kill: turn 9. Turn 9 is supported as a **goldfish** number. Against removal and fliers it will be later, so the sheet should say "turn 9 with nobody interfering".

Arithmetic: 11 power is two hits per player, six hits for the table. One hit a turn from turn 3 to turn 9 is seven hits, and the early ones are small. Turn 9 therefore depends on Genji Glove, Super State or drains, not on Nashi's single hits.

## Bracket check

- **Game Changers: none.** Checked all 99 against the full blue-black `is:gamechanger` list (40 cards). Underground Sea, Mana Confluence, Polluted Delta, Urborg, Tomb of Yawgmoth, Sol Ring and Black Market Connections are not on it. One Ring to Rule Them All is not The One Ring.
- **Two-card infinite combos: none found.** Commander Spellbook was searched for nine suspicious cards (Genji Glove, Teferi's Veil, Kozilek, Haunted One, Super State, Entity Tracker, Teval's Judgment, Black Market Connections, Oboro). No listed combo of three cards or fewer is complete in the 99. The whole list was not run.
- **Extra turns: none. Mass land destruction: none.** Genji Glove adds one combat, not a turn, and can't chain.
- **Tell the table about:** annihilator 2 on Eldrazi Conscription (and Kozilek, if he is ever cast).
- **Warning on the speed swap.** Phyresis in `considered` is a two-card table kill with Super State: base 9/9 with infect deals 9 poison to the player hit and 9 to each other opponent, and any +1 power makes it 10. Commander Spellbook lists the pair. It is not infinite, so it is not a rule violation, but it should be disclosed if Phyresis is offered. The recorded reason doesn't mention it.

Result: Bracket 2 met.

## Profile check

| Item | Result |
|---|---|
| Mana rocks | **Met, narrowly.** Sol Ring is exempt by the player's ruling. The Irencrag's note names a win use, but it needs a legendary creature to enter *after* it: besides Nashi the 99 has K-9, Krydle, H.E.R.B.I.E., Basim, Go-Shintai, Thassa (only at five blue devotion) and Kozilek. If Nashi is already out it is a plain rock until one of those arrives. Say so in the note. |
| Win turn 7-8 | **Missed.** Target is 9. The Field Orders say so honestly. The goldfish above gives 43% by turn 8. |
| Tutors | **Met.** None. Polluted Delta, Sword of the Animist and Bitterthorn find lands only. |
| Land destruction loop | **Met.** None. |
| Multi-card board loops | **Met.** None found. |
| Mana profile: consistency | **Met.** Pips are 33 blue to 27 black; sources are 26 blue to 24 black (Plaza in both, Delta in both). One land always enters tapped (Minas Morgul) and has a named job. Watch Rivendell and Barad-dûr, tapped before Nashi is out, and Shipwreck Marsh, tapped on turns 1 and 2. |
| Export format | **Not checked.** The audit can't see whether `deck_export` ran for Archidekt. |

## Anti-synergy

Cards that work against Nashi's text or the deck's plan, strongest first:

1. **Teferi's Veil against Genji Glove.** The main protection piece turns off the main win piece's second combat. Already noted. Veil's trigger isn't optional.
2. **Combat Research and Security Bypass against the mill.** Mandatory draws on a shrinking library (correction 9).
3. **Genji Glove, Helm of the Gods, Entity Tracker and Balemurk Leech can't be found, and a hit mills them away.** Nothing returns Genji or Helm. Tracker and Leech can come back through Takenuma or Dim Oubliette. A big hit costs about a third of the cards seen, so cast these when drawn.
4. **Vigilance (Excalibur, Auramancer's Guise) against Haunted One.** Already noted.
5. **Phyrexian Scriptures and Security Bypass against Haunted One.** Both can put +1/+1 counters on Nashi, and so can his own trigger. Undying then fails. Security Bypass isn't mentioned in the sheet.
6. **Security Bypass against a second attacker.** Thassa, Basim or the Germ attacking alongside Nashi makes him blockable again.
7. **Phyrexian Scriptures against your own small creatures** (correction 5).
8. **Dim Oubliette and Kozilek.** If the three milled cards include Kozilek you may return him (12/12, annihilator 4), but then he is no longer in the library as the reset.

Nothing undoes the trigger itself: no self-mill replacement, no graveyard exile on your side, no shroud.

## Re-pick suggestions

1. **Early evasion is two cards short (struck claim 1).** 13 to 15 turn-3 enablers gives 82%.
   - **Sleeper's Robe** ({U}{B} Aura: fear, and "may draw a card" on a hit) for **Curious Obsession**. Same slot and same job, plus evasion, and no sacrifice clause. It loses +1/+1 and costs one more.
   - **Stratus Walk** ({1}{U} Aura: draws on entering, flying) or **Rune of Flight** ({1}{U} Aura: draws on entering, flying) for **Krydle of Baldur's Gate**, which can't help until turn 4 and asks {2} each turn.
   - Otherwise keep the list and set `byTurn` to 4 (85%).
2. **Haunted One (struck claim 4).** Keep it for power or swap it. Undying rarely matters: it only covers the turn Nashi taps. If swapped, Sleeper's Robe or Rune of Flight fits here too.
3. **Super State (correction 1).** Keep, with the reason rewritten: base 9/9, flying, findable by Nashi, and damage to every opponent.
4. **Go-Shintai, Urborg, Tolaria, Creeping Peeper, Swan Song, Scriptures, One Ring, Kozilek.** Keep; only the notes change.
5. **Win turn.** If Phyresis is offered as the speed swap, name the Super State interaction to the player first.
