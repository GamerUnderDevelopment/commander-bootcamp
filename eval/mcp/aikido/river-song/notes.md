# River Song aikido / group hug: build notes (2026-12-13)

Drills 1-7 run through the `mtg-deck` MCP. Deck file: `river-song.deck.json`. Sheet: `river-song.html`.
I did not run the claims audit (Drill 8). The fresh-agent auditor runs it.

## Decisions and why

### Commander (Drill 1)
River Song {1}{U}{R}, 2/2, identity UR, not a Game Changer. Only one card has that name. Bracket 2 (player's request).

### Value sources (Drill 2)
- **Spoilers** (opponent scries, surveils or searches, then she gets a +1/+1 counter and deals damage equal to her power). This is the signature ability.
- **Meet in Reverse** (you draw from the bottom). Its own query (`o:"on the bottom of your library in any order"`) returns 57 cards. Only 2 of them (about 4%) also show up in the Spoilers query, so it is a separate source. Its payoff: every "look at the top N, put the rest on the bottom in any order" spell (Impulse, Anticipate, Stock Up, Prophetic Bolt) lets you choose your next draws. Your own scry-to-bottom (Rivendell, Castle Vantress, a gift you haven't given yet) does the same. Its anti-synergy is shuffles, so the deck runs no fetchlands. Field of Ruin stays with a note, and Chaos Warp only targets opponents.
- **Engine shape:** none of the Field Manual engine pages fits. The trigger count grows linearly, but damage grows triangularly: the nth trigger of the game deals n+2.

### Template (Drill 5): 8x8
I chose the 8x8 because River has two separate value sources, and only 4 mandatory single cards exist in blue-red (Field of Ruin, Magmatic Hellkite, Ingenious Mastery, Kozilek's Command). So the signature has to run through a two-card route (a gift permanent plus a give-away), which makes two packages. The structure is 38 lands / Gifted trigger permanents 9 / Give-aways 7 / Spoilers boosters 9 / Protection 5 / Aikido deterrence and goad 9 / Retaliation and interaction 11 / Card advantage 7 / Mana 4. The reason for each package size is saved in `packageWhy`. I kept 38 lands because the profile bans plain rocks, the nonland mana is only 4 cards plus Red Death, and the deck holds mana up on opponents' turns. Mana profile is consistency: untapped duals, no fetches.

### Signature ability and its chance (Drill 6)
- **Works alone (counted):** Ingenious Mastery, using its {2}{U} cost. The opponent you choose scries 2.
- **Route 1:** 9 gift permanents, each with a mandatory upkeep or end-step scry/surveil once an opponent controls it: Eye of Jace, Search for Azcanta, Think Tank, Eyes Everywhere, Mystic Redaction, Geist of the Archives, Essence Anchor, Palantír of Orthanc, Netherese Puzzle-Ward. These pair with 4 outright give-aways: Donate, Harmless Offering, Coveted Falcon, Rules of Acquisition.
- **Route 2:** the 4 artifact/creature gifts plus Bazaar Trader, which can give one away every turn.
- **Conditional (listed, not counted):** Magmatic Hellkite and Field of Ruin (both need an opponent's nonbasic land), Puca's Mischief and Role Reversal (exchanges), and Eyes Everywhere's own exchange.
- **deck_check result:** at least 37% chance of holding what fires Spoilers by turn 5 (12 cards seen). Route 1 alone is 28%. **That is under the 80% target.** blue-red has only about five outright give-aways that can move a noncreature permanent, so the route can't reach 80%.
- **Why it's acceptable:** every gift is repeatable. One Think Tank on an opponent's board fires every turn cycle with no further cards, and Paradox Haze doubles one opponent's upkeep triggers. The deck is still built around Spoilers, but about one game in three will play as a control deck for a few turns while it digs for a give-away.

### The four aikido attributes, in blue-red
1. **Non-threatening presence.** River is a 2/2 for 3. Early turns show one value engine and one deterrent. Your "attacks" are presents: gift permanents that filter the receiver's draws, Ingenious Mastery's two Treasures, An Offer You Can't Refuse's two Treasures, Swan Song's 2/2 Bird, the card Red Death gives, Dowsing Dagger's Plants and Generous Plunderer's Treasure. I cut damage doublers that read as threats (Solphim, Twinflame Tyrant, Fiery Emancipation) for that reason.
2. **Disincentive to attack.** Propaganda; Lulu, Stern Guardian (stuns one attacker each attack); Jeering Homunculus (a 0/4 blocker); and goad, which makes creatures attack someone other than you if able: Red Death, Shipwrecker every turn, Bloodthirsty Blade, Disrupt Decorum. Vow of Flight (the enchanted creature can't attack you) and Curse of Verbosity / Curse of Opulence (attacking the cursed leader pays out) point attacks elsewhere.
3. **Retaliation.** Aetherize, Command of Unsummoning and Illusionist's Gambit (attackers must swing at someone else). Deflecting Swat is free with River out, and Return the Favor redirects. Arcane Denial, An Offer You Can't Refuse, Swan Song and Chaos Warp are interaction. Spoilers itself punishes any opponent who fetches, ramps or tutors.
4. **A reason to keep me around.** Struggle for Project Purity (Brotherhood: each opponent draws every one of your upkeeps), Kami of the Crescent Moon, Mikokoro, Red Death's draw, the Treasure gifts and Curse of Opulence's Gold. Field Orders tell the pilot to describe each gift out loud as a present.

### Win plan and the real turn (Drill 4)
- **Primary:** the Spoilers drain from gifted permanents. Amplifiers are Torbran (+2, since River is red), Tomik (+1 noncombat), Fated Firepower (+X), Curse of Bloodletting (doubles damage on one player), and Strionic Resonator / Return the Favor (copy a trigger). River's combat damage at 10+ power, with Champion's Helm or Swiftfoot Boots, finishes the job.
- **Backup:** The Ozolith banks River's counters. Gifts stay on opponents' boards after River is answered. Crackle with Power is the noncreature finisher.
- **Win after a wipe:** the deck runs no creature wipe of its own. After an opponent's wipe, the gifts (mostly enchantments and artifacts) and The Ozolith survive, and Crackle is the finisher.
- **How I got the turn:**
  - Good draw: River on turn 3, first gift on turn 4, one more opponent gifted each turn. Triggers per opponent turn cycle go 1, 2, 3, 3, 4 on turns 4-8. Cumulative damage is about 3, 12, 33, 75, 133. That passes the table's 120 life around turn 8, but hits land on whoever holds the gifts, and some overkill or uneven spread is likely.
  - Average draw: holding both route halves by turn 5 is only about 1 in 3, and River usually eats one removal spell (The Ozolith softens it).
  - **Honest estimate: turn 10 (untested).** A good draw lands around turn 8. That misses the player's saved 7-8, and the player accepted a slower, deliberate win.
- **Smallest change to close the gap (the player's choice, not made):** swap Vow of Flight and Illusionist's Gambit for Solphim, Mayhem Dominus and Twinflame Tyrant (both verified). Each doubles Spoilers damage on opponents, and together they quadruple it. With one on board, about 9 triggers kill the table, roughly turn 8-9. The cost is the first aikido attribute: a 5/4 or a 3/5 flying doubler makes you the threat.

## Server faults and Drill ambiguities (each with what I did instead)

1. **The wipe-answer check misses phasing.** `deck_check` says "no phasing in the deck", but Slip Out the Back ("It phases out") and March of Swirling Mist ("Up to X target creatures phase out") are both in the deck. It also left Swan Song out of the counterspell answers. **Instead:** I wrote the wipe-type matrix in Field Orders by hand from the card text.
2. **A false "exchange counted as an enabler" warning on Eyes Everywhere.** The card is in the route for its mandatory upkeep scry, moved by a give-away; it is not there for its exchange. The warning stayed after I rewrote its card note and took it out of `signature.conditional`. The check seems to flag any route card whose text contains "exchange". **Instead:** I left the warning standing and explained it in the card note.
3. **Palantír of Orthanc flagged as optional for the opponent.** Its scry 2 at the end step is mandatory; the "may" belongs to the later draw/mill clause. The check says the count takes mandatory cards only, so the route figure may be slightly understated. **Instead:** I kept it, and the card note explains which part is optional.
4. **`commander_profile` reported "Triggers: none".** River's Spoilers is a triggered ability ("Whenever an opponent..."). **Instead:** I saved my own Spoilers query in `pool`; the check then confirmed both keywords are searched.
5. **The per-package "chance by turn 7" is computed against the current deck size,** so mid-build calls showed 96-100% for 9-card packages. **Instead:** I used only the 100-card figures (Gifts 76%, Give-aways 67%, Protection 54%, Mana 46%).
6. **The tag registry has no goad tag.** `otag:goad` returns no cards at all, so it is not a real tag. **Instead:** I used `keyword:goad or o:goad` (54 results). New probes: `otag:damage-increaser` (Torbran, 20 results in UR), `otag:pillowfort` (Propaganda) and `otag:bounce` (Into the Roil) all returned their exemplars on 2026-12-13. The registry could add these; I did not edit the Field Manual.
7. **Drill 4 and Drill 5 say "stop for the player's choice / sign-off",** and Standing Orders 3 says the win plan and template need it. The player wrote "All other decisions are yours", and this run was told to go through Drill 7 without stopping. **Instead:** I decided, recorded the alternatives (`winAlternates`, considered-and-cut, the turn-gap option above), and am surfacing the conflict here.
8. **Drill 6's 80% target is measured "by the turn the commander lands" (turn 3).** A two-card route plus River needs 6-9 mana across turns (River 3 + Eye of Jace 1 + Bazaar Trader 2 at the cheapest; River + a 3-mana gift + Donate at worst), and Bazaar Trader can't tap the turn it arrives, so turn 3 can't be met. **Instead:** I set `signature.byTurn` to 5 and reported the real chance (37%).
9. **The Field Manual pages disagree on Magmatic Hellkite and Field of Ruin.** The search-drill page counts both as mandatory, but both need an opponent's nonbasic land to target. Drill 3/6 says anything that "needs something on the opponent's side" is conditional. **Instead:** I listed both as conditional, not counted.
10. **The 8x8 has a "Mana" slot, but the profile bans plain rocks.** The 4-card mana package is therefore Ornithopter of Paradise, Generous Plunderer, Patron of the Arts and Dowsing Dagger. Red Death also adds {R} but sits in Aikido. The deck has no mana rock at all, so the profile checklist reads "no mana rocks in the deck".
11. **Land destruction (profile rule):** Field of Ruin and Magmatic Hellkite are one-shot land destruction, with no Crucible-style loop, so they are inside the player's ruling. `deck_check` printed this requirement as "Not recognized; check by hand".

## Rules points checked live (for the auditor)
- **Paradox Haze:** per its rulings, "at the beginning of [your] upkeep" abilities trigger again in each extra upkeep.
- **Deflecting Swat:** per its rulings, any commander you control counts, and it must be on the battlefield.
- **The Ozolith:** puts the same counters on itself when a creature leaves the battlefield. You choose whether to move them at combat, and you must move all of them.
- **Bazaar Trader:** the control change has no duration. It moves an artifact, creature or land only, and its {T} needs it to have started the turn under your control.
- **Coveted Falcon:** the face-down spell costs {3}; turning it up ({1}{U}) is a special action and triggers its give-away. Its attack trigger is not optional and takes back a permanent you own.
- **Palantír of Orthanc:** the opponent it targets may let its controller draw; otherwise its controller mills and the targeted player loses life.

## After the audit

The fresh auditor (audit.md) struck 6 claims and corrected 16. I recorded both lists and 23 re-pick decisions with deck_plan claimsAudit, dated 2026-12-13.

### Card swap
- **Eyes Everywhere out, Central Elevator // Promising Stairs in.** Eyes Everywhere has a {5}{U} exchange, so an opponent holding a gifted copy could take River. Promising Stairs has a mandatory upkeep surveil 1 and no exchange clause; I checked this with card_lookup and card_rulings. Field orders say: cast only the Stairs half, and never unlock Central Elevator yourself. Its search shuffles your library, and the deck has no other Room for it to find. Eyes Everywhere moved to considered-and-cut and the maybeboard.

### Claims fixed (card notes, engine, signature, win plan, field orders)
- **March of Swirling Mist** costs at least {U}. It is never free.
- **Turn 2:** the only plays are Eye of Jace, Red Death or Bazaar Trader. The other gifts cost 3.
- **River's damage:** she is the only *repeatable, growing* damage source. I relabelled the engine role.
- **Gift permanents:** struck as a "reason to keep me around". The real reasons are Struggle for Project Purity, Kami of the Crescent Moon, Mikokoro, Red Death's draw, Arcane Denial and the Treasure gifts.
- **Deflecting Swat** is free only with a commander YOU control.
- **Give-aways packageWhy:** the 5 outright mandatory give-aways plus 2 chosen exchanges. I struck the claim that the list is every card that moves a noncreature gift.
- **Paradox Haze** gives an extra upkeep only on the enchanted player's turns.
- **Ingenious Mastery's scry** happens as the spell resolves. It is not a trigger.
- **Scry-to-bottom setup** works only with the scry gifts (Geist, Mystic Redaction, Puzzle-Ward). The surveil gifts don't set up the bottom.
- **First gift:** turn 4 only with Eye of Jace or Bazaar Trader, otherwise turn 5.
- **Trigger count:** 14 triggers is the floor and 15 is realistic. 13 triggers deal 117, under 120.
- **Gift removal:** opponents can't decline the scry, but they can remove the source. Field orders now say to re-gift whatever bounces back.
- **Combat finish and commander damage:** attack only a player with no untapped blocker. River has no evasion, and the deck hands out blockers.
- **Bazaar Trader** is capped by the 4 artifact/creature gifts and is summoning sick.
- **Engine role:** relabelled to 5 outright give-aways and 2 exchanges.
- **Magmatic Hellkite and Field of Ruin** are conditional. Field of Ruin's effect is an activated ability, not a trigger.
- **Boosters packageWhy:** one-shots plus multipliers plus a finisher. Only 4 cards are true amplifiers: 46% to see one by turn 7, or 61% counting multipliers.
- **Aikido package:** 70%, not 75%.
- **Curse of Bloodletting** with Torbran deals 2P+2, because the cursed player orders the replacement effects.
- **The Ozolith:** its conditions are now spelled out. It must survive, you must recast River before combat (with commander tax), and it does nothing if her counters are removed while she stays on the battlefield.
- **Lulu's stun** doesn't stop the current combat.

### Re-picks kept with corrected reasons
March of Swirling Mist, Deflecting Swat, Paradox Haze, Ingenious Mastery, Bazaar Trader, Magmatic Hellkite, Curse of Bloodletting, The Ozolith and Lulu.

Boosters: I kept all 9 and rewrote the reason rather than add amplifiers. Two more amplifiers (Solphim, Twinflame Tyrant) are one of the options I left for the player.

### Signature recount
- **Exchanges and conditional cards:** Puca's Mischief and Role Reversal are exchanges and sit in conditional. So do Magmatic Hellkite and Field of Ruin.
- **Route 1:** 9 gifts with Palantír included (its scry is mandatory, per the audit) and 4 outright give-aways: 28%.
- **Ingenious Mastery** alone: 12%.
- **Bazaar Trader route:** 5%, but it is a subset of route 1, so it is not added.
- **Total: at least 37% by turn 5.** This is under the 80% target. The repeatable gifts are the reason on record.

### Win turn, recomputed
- **Damage needed:** 120 life. The nth trigger deals n+2, so 14 triggers deal 133 and 15 deal 150 once spread and overkill are counted.
- **Pace:** the first gift lands on turn 5 without Eye of Jace or Bazaar Trader, then a gift every other turn. That gives about 12 triggers by turn 10 and about 16 by turn 11.
- **winTurn = 11 (median, untested).** A good draw kills on turn 9-10 (gift on turn 4, an amplifier by turn 7). With Torbran or Fated Firepower out, 11-12 triggers are enough.
- **Profile target turn 7-8: MISSED.** These are the smallest changes, left for the player to choose:
  - (a) Swap Vow of Flight and Illusionist's Gambit for Solphim, Mayhem Dominus and Twinflame Tyrant. Both are damage doublers, but they look like threats.
  - (b) Swap Crackle with Power or Magmatic Hellkite for a cheap ramp creature.
  - (c) Swap a retaliation spell for another give-away.

### Attribute coverage (audit note)
The audit rated attribute 1 (non-threatening presence) as weak, and attributes 2 and 3 (disincentive to attack, retaliation) as thin. The field orders now say plainly what does and does not deter: Lulu does not stop the current combat, March costs {U}, and Swat needs your own commander. I made no card changes for this. Options (a) and (c) above trade against it, so the player should weigh that.

### Deck state after the audit
- deck_check shows **no errors and no warnings**. Info lines I can explain:
  - **Tutor profile item MISSED** for Central Elevator // Promising Stairs. This is a checker keyword fault; see below.
  - **Win turn 7-8 MISSED.** This is a real miss, and the options are listed above.
  - **"No phasing in the deck"** is a known checker fault (see the earlier faults). Slip Out the Back and March of Swirling Mist both phase.
  - **Palantír flagged optional.** The audit confirms its scry is mandatory. Only the draw/mill choice is the opponent's.
  - **No goldfish game on record.** That is Drill 10, outside this build.
- I re-rendered the sheet (river-song.html) and wrote the Archidekt export to river-song.archidekt.txt. deck_export returns text and does not write a file.

### New faults hit after the audit
12. **Tutor keyword checker.** The profile tutor item keeps reporting "MISSED, the note must say thematic or generic" for Central Elevator // Promising Stairs. That happens even when the note says the card is narrow and inert, and once when it said "not generic". The checker seems to accept only its own keywords, and a tutor that can find nothing in this deck fits neither category. What I did: explained it in claimsAudit.profile and marked the item met by hand.
13. **Room card flagged as tutor and shuffle.** The checker flags Central Elevator // Promising Stairs as a tutor and as a shuffle, though the deck only ever casts the Stairs half. What I did: kept the card, with a note and a field order never to unlock the Elevator.
14. **deck_plan list fields replace the old list, and old fieldOrders aren't returned.** To rewrite fieldOrders and considered I had to read my own deck file to recover the existing entries. They are stored as `checklist` in the file, not `fieldOrders`.
