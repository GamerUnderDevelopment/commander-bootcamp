# River Song, Bracket 2: build notes

Built 2026-12-08 through the `mtg-deck` tools only, Drills 1 to 7, then `deck_check`.
Drill 8 (claims audit) and Drill 9 (export) are not done: a separate fresh agent audits the deck.

Files in this folder: `river-song.deck.json`, `river-song.html` (from `deck_sheet`), `notes.md`.

## Value sources and signature ability

Value sources (two):

1. **Meet in Reverse**: "You draw cards from the bottom of your library rather than the top." It needs cards that put chosen cards on the bottom, draws that cash them in, and no shuffles of my own library.
2. **Spoilers**: "Whenever an opponent scries, surveils, or searches their library, put a +1/+1 counter on River Song. Then River Song deals damage to that player equal to its power." It needs cards that make an opponent scry, surveil or search with no choice, plus power, damage doubling and protection for River Song.

Signature ability: **Spoilers**, fired when an opponent scries, surveils or searches their library.

Shape: no engine page fits. It is a punisher that grows with each trigger: the Nth trigger on a bare River Song deals 2 + N. What it creates (a counter, damage) does not carry the trigger, so it is not exponential spread.

## Size of the main engine's pool, and how I counted it

Filters: `id<=ur f:commander -is:gamechanger`, run 2026-12-08.

- **Cards that fire Spoilers by themselves: 5.** The phrase query for "its controller searches", "each player searches", "target player scries", "they scry" and the same verbs for surveil and for each/target opponent returned 4: Field of Ruin, Magmatic Hellkite, Ingenious Mastery, Kozilek's Command. Two regex cross-checks found no other mandatory card. I add Eyes Everywhere, which has a mandatory upkeep scry and an ability that hands itself to an opponent.
- 5 is far short of half a 26-card plan pool (13).
- **Two-card route.** Permanents with an unconditional scry or surveil trigger at a fixed step: about 15 (from `otag:repeatable-scry or otag:repeatable-surveil` with a beginning-of-step phrase, 23 results, read one by one). Ways to give a permanent away: `otag:donate` returned 16, of which 6 are unconditional; the "exchange control" query returned 30, about 10 usable.
- The 21 cards that say "may search" or "may scry" were counted as zero.

## Template and why

**8x8**, 37 lands plus eight packages:

| Package | Cards |
|---|---|
| Single-card enablers | 2 (Field of Ruin is a third, filed under Lands) |
| Gift permanents | 9 |
| Donors | 9 |
| Amplifiers | 8 |
| Card advantage (the Meet in Reverse package) | 10 |
| Protection | 7 |
| Interaction | 10 |
| Mana advantage | 7 |

Why: two value sources, and the main engine's direct feeders (5) cannot fill half a plan pool. The route that fires Spoilers takes two cards, so each half is its own package with its own count. Packages are sized to the cards that exist, so the single-card package stays at 2. Lands 37 and mana 7 because the commander costs 3 and most of the deck costs 1 to 3.

## Cards that depend on an opponent's action: can the opponent decline?

Single cards:

- **Field of Ruin**: "Each player searches". No. Fires once for each opponent. It makes me search and shuffle too.
- **Magmatic Hellkite**: "Its controller searches". No. It needs an opponent with a nonbasic land to target.
- **Ingenious Mastery**: "an opponent creates two Treasure tokens and they scry 2". No, when I pay the {2}{U} alternative cost. I choose the opponent. Cast for X it gives no scry.
- **Eyes Everywhere**: "At the beginning of your upkeep, scry 1". No, once an opponent controls it. Its new controller can pay {5}{U} to swap it back for one of my permanents, which ends it.

Gift permanents, all "At the beginning of your upkeep, scry 1" or "surveil 1" with no "may". The opponent cannot decline the trigger. They can still remove the permanent, and some gifts end by themselves:

- **Think Tank, Mystic Redaction, Geist of the Archives, Essence Anchor, Sphinx of Foresight, Thassa, God of the Sea**: cannot decline.
- **Eye of Jace**: cannot decline, but it sacrifices itself when its controller has seven cards in their graveyard.
- **Case of the Shifting Visage**: cannot decline. It never stops surveilling, but once solved it helps its controller.

One rules point I did not find a ruling for and leave to the auditor: a scry or surveil with an empty library. It does not matter in normal play.

Donors. None needs the opponent's consent, but three need something on the opponent's board:

- **Donate, Harmless Offering, Coveted Falcon, Rules of Acquisition**: outright, the opponent has no say.
- **Puca's Mischief**: the "may" is mine. It needs an opponent's nonland permanent with mana value equal to or less than the gift's.
- **Bazaar Trader**: outright, but only artifacts, creatures and lands (four gifts qualify: Geist of the Archives, Sphinx of Foresight, Essence Anchor, Eye of Jace).
- **Role Reversal, Shifting Grift, Bilbo's Burglar's Plot**: exchanges. The opponent cannot decline, but the spell has no legal target unless they control a permanent of the gift's type.

Optional enablers in the deck: none. Every "may" card went to considered-and-cut (Demolition Field, Ghost Quarter, Volatile Fault, Cleansing Wildfire, Myr Custodian, Eager Construct, Noble Benefactor, Stardew Valley).

Not an enabler, but a payoff that depends on opponents: **Wan Shi Tong, Librarian** draws when an opponent searches. In this deck only Field of Ruin and Magmatic Hellkite force that.

## Count of self-caused signature enablers

**12**, as `deck_check` prints it: 4 that work alone (Magmatic Hellkite, Ingenious Mastery, Field of Ruin, Eyes Everywhere) plus the route, counted as its smaller half: 8 gift permanents against 9 donors, so 8. The floor is 8.

Stricter counts, for the auditor:

- If the three exchange donors are treated as dead, donors fall to 6 and the total is 10.
- If Bazaar Trader is also dropped because it cannot give enchantments, donors are 5 and the total is 9.

## Decisions I made in the player's place

1. **Bracket 2**: stated in the request; confirmed against the profile default.
2. **Commander**: only one card is named River Song; no choice needed.
3. **Win plan** (Drill 4 says propose two or three and stop). I weighed three: Spoilers burn through donated permanents, commander damage with a large unblockable River Song, and a land-destruction search plan. I chose Spoilers burn as primary, commander damage as backup, Chandra's Ignition as an alternate finisher. Reason: the player's last River Song review preferred the build that fired Spoilers, and the land-destruction plan has only two mandatory cards and runs against the profile's land-destruction ruling.
4. **Target turn 8 (untested)**: the Bracket 2 floor is 8 and the profile asks for 7 to 8. No goldfish games have been logged.
5. **Template 8x8** and its package sizes (Drill 5 says stop for sign-off). Reason above.
6. **Mana profile**: Consistency, read from the saved profile; I did not ask again.
7. **No fetchlands**, although the Consistency profile lists them. Their shuffle scrambles the bottom River Song draws from (Standing Orders 4.8). This departs from the profile's usual land set and the player should hear it.
8. **Volcanic Island is in the list.** The profile accepts cost; no budget is saved. A basic Island replaces it with little loss.
9. **No Sol Ring, Arcane Signet or Mind Stone.** The profile rules out plain rocks. The two rocks kept (Heraldic Banner, Patchwork Banner) both raise River Song's power, which raises every Spoilers hit.
10. **No Crucible of Worlds loop** with Field of Ruin: the profile calls it passable but not great. Field of Ruin and Magmatic Hellkite are single uses.
11. **Sweepers chosen to spare River Song** (Wave Goodbye, overloaded Mizzium Mortars, Chandra's Ignition), so the win path after the deck's own wipes is the same path.
12. **Central Elevator // Promising Stairs was added, then cut** for Sphinx of Foresight, because the other door searches and shuffles my library and `deck_check` read the card as a tutor.
13. **Briefing mode**: officer style (orders and lists), since the player could not be asked.
14. I did not change the saved profile.

## Anti-synergy with the commander (Standing Orders 4.8)

- Kept with a note: **Field of Ruin** (shuffles my library), **Chaos Warp** (shuffles if aimed at my own permanent).
- Cut for it: Valakut Awakening (River Song draws back the cards it bottoms), Scalding Tarn and every fetchland, Burnished Hart, Lightning Greaves (shroud), Kira, Great Glass-Spinner, Mindwhisker (shrinks River Song once donated), Central Elevator.
- Turned to advantage: Brainstorm and Dream Cache put cards on top of the library, where River Song never draws them.

## Faults, gaps and confusing output in the server

1. **`deck_check` does not see phasing.** It prints "Exile, -X/-X and sacrifice wipes are answered only by counterspells: no phasing in the deck", but the deck has Slip Out the Back ("It phases out"), Ripples of Potential ("Those permanents phase out") and Talon Gates of Madara ("up to one target creature phases out"). The wipe-answer reader also lists nothing for Mithril Coat ("Equipped creature has indestructible") or Plaza of Heroes under destroy.
2. **`commander_profile` prints "Triggers: none"** for River Song, though Spoilers is a "Whenever" trigger. Abilities behind an ability word seem to be missed.
3. **`commander_profile` treats the ability words as keywords** and suggests `keyword:"meet in reverse"` and `keyword:"spoilers"`. Each returns only River Song. `deck_check` still requires them to be saved, so two saved queries carry no information.
4. **`commander_profile` theme words are noise here**: "Counter", "Legendary" and "Draw" produce queries of thousands of cards, and "Surveil" points at my own surveil rather than the opponent's.
5. **The search drill says no otag exists for donors** ("Both queries are phrase-only; no otag was found for either job"). `otag:donate` exists (probed with Donate, 16 results in blue-red), and `otag:repeatable-scry` and `otag:repeatable-surveil` exist for the gift permanents (probed with Thassa and Think Tank). The tag registry has none of them, nor `damage-doubler`, `damage-multiplier` or `counterspell`, all of which probed true.
6. **`card_lookup` prints nothing when a card is not a Game Changer.** It prints "[GAME CHANGER]" for Cyclonic Rift and Rhystic Study, so a blank means "no", but I had to look up two known Game Changers to learn that.
7. **The search drill's mandatory list misses Eyes Everywhere**, a single card that both scries each upkeep and gives itself away. The phrase queries cannot find it because the two halves are separate sentences.
8. **Slot names in saved queries must match structure slot names exactly, and nothing says so.** I saved queries under "Mana" and "Bottom setup and draw" and `deck_check` warned "Packages with no saved query: Mana advantage, Card advantage" until I renamed them. `deck_plan` replaces the whole pool list, so fixing two labels meant resending all 23 queries. The same applies to Field Orders: one corrected line meant resending every section.
9. **Engine roles saved in Drill 2 with empty card lists produce six warnings on every later call** until Drill 6, and each `deck_plan` and `deck_swap` call reprints the full check (several thousand words). The useful lines are hard to find in it.
10. **A split card is judged as a whole.** Central Elevator // Promising Stairs was flagged as a tutor and a shuffle though only the Promising Stairs door would ever be unlocked. A card note did clear the shuffle flag but not the tutor miss.
11. **`get_build_context` repeats the exponential-spread engine page on four drills** as a "page that shares wording with this commander". It does not fit River Song, and the match appears to be on common words.
12. **Drill 7 says to "give the player the per-package links from `scryfall_links`"**, but nothing stores them in the deck file. I ran the tool; the links exist only in that tool result, and I did not check whether the sheet carries them.
13. **`deck_check` cannot check two-card combos** and says so. I checked by reading: Strionic Resonator has no untap partner in the deck, Field of Ruin has no recursion, and no extra-turn card is in the list.
14. **The Drill 5 text tells me to adjust "the template's numbers" for the curve, but the 8x8 page gives no numbers** beyond "about eight cards each" and the Picard example. `deck_check` accepted my structure without comparing it to anything.
15. **`deck_check` shows "Opening hands with 2-5 lands: 80%. With fewer than 3 lands: 48%"** as plain info with no guidance on what is acceptable for 37 lands. I could not tell whether 48% is a problem.
16. **The profile requirement on land destruction is "Not recognized; check by hand".** By hand: met. Two single-use effects, no loop.

## After the audit

The fresh-agent audit (`audit.md`) struck 3 claims and corrected 12. The sections above are the phase 1 record and are left as written; where they differ from this section, this section is current. In particular the enabler count, decision 4 (target turn) and decision 11 (sweepers) are superseded.

### What I changed

- **One card swap** (below). Everything else was wording: card notes, the signature record, the win plan, Field Orders and the considered list.
- **Kozilek's Command (S1, C1).** I had written that the mana base cannot make {C}{C}. Seven lands make {C} (Shivan Reef, Cascade Bluffs, Field of Ruin, Talon Gates of Madara, Plaza of Heroes, Opal Palace, Desolate Lighthouse). I reran the mandatory-enabler query, got the same four cards, and kept it out on a new reason: castable but unreliable, and not worth more colorless lands in a deck with triple-red costs. Single-card enablers stays at 2.
- **Donor count (S2).** Puca's Mischief is an exchange, not an outright gift. The route label now reads: four outright for any gift (Donate, Harmless Offering, Coveted Falcon, Rules of Acquisition), two outright for some types (Bazaar Trader for artifacts and creatures, Wrong Turn for creatures), three exchanges (Puca's Mischief, Role Reversal, Shifting Grift).
- **After a wipe (S3, C2, C3).** Rewritten. Six gifts are noncreature and Thassa is indestructible; Geist of the Archives and Sphinx of Foresight die. Wave Goodbye spares River Song only if she has a +1/+1 counter, and Chandra's Ignition only when she is the target. A recast River Song is a 2/2 and does nothing until the next upkeep of an opponent who still holds a gift. Opal Palace gives one counter per cast from the command zone, the current cast included.
- **Coveted Falcon (C4).** Its attack trigger is not optional. The order is now: do not attack with it while gifts are out.
- **Thassa (C5).** Any recipient with {U} gets the unblockable ability. She is now "keep, or give last".
- **Eyes Everywhere (C6, C7).** Moved out of the single-card enablers into its own route. Advice is now: give it to the player least able to spare six mana, and send that player no Treasures.
- **Bazaar Trader (C8), Geist of Saint Thalia (C9).** Notes corrected: the Trader can give four gifts including Sphinx of Foresight; the Geist discounts seven of the nine donors.
- **Field Orders (C10, C11, C12).** A kept scry-1 gift is one look at one card, not a way to pick draws. A destroyed land is replaced only if that player has a basic left, and the Hellkite's basic enters tapped with a stun counter. "One gift a turn from turn 4" is gone.
- **Target turn moved from 8 to 9 (untested), turn 8 as the best case.** The audit said the turn 7 to 8 claim was not shown. I went further than it asked: each delivered gift takes two cards and usually six mana, so I could not honestly keep turn 8 as the target. **This misses the profile's "target win turn 7-8"** and `deck_check` prints it as MISSED. The player should decide whether to accept that or rebuild toward a faster plan. No goldfish games are logged either way.
- **Considered list**: added Bilbo, Luckwearer // Burglar's Plot, Cait Sith, Fortune Teller and Netherese Puzzle-Ward (the audit found the last two unrecorded; both give their new controller real value), and removed Wrong Turn.
- Also noted on the cards, from the audit's side remarks: Chaos Warp on a donated gift shuffles my library, since I own it; Wave Goodbye returns exchanged creatures to opponents; Artist's Talent's third level costs eight mana in all; Wan Shi Tong's search trigger is forced only by Field of Ruin (three opponents) and Magmatic Hellkite.

### Cards swapped

- **Out: Bilbo, Luckwearer // Burglar's Plot.** A five-mana exchange that needs a matching permanent on the other side; the audit named it the weakest donor.
- **In: Wrong Turn.** I reran the donor search (`otag:donate` plus the "gains control of target" phrases, 14 results). It was the only outright donor not already in the deck. Three mana, instant, gives a creature with no condition, so it delivers Geist of the Archives or Sphinx of Foresight, or Thassa only while she is a creature. Looked up with `card_lookup` and `card_rulings` before adding.

Final structure, unchanged: Lands 37, Single-card enablers 2, Gift permanents 9, Donors 9, Amplifiers 8, Card advantage 10, Protection 7, Interaction 10, Mana advantage 7.

### Enabler count after the audit

- **With every target available: 12.** Three single cards (Magmatic Hellkite, Ingenious Mastery, Field of Ruin), Eyes Everywhere as its own route (1), and 8 gifts against 9 donors (8). This is the number `deck_check` prints.
- **With nothing required on the opponents' board: 5.** Ingenious Mastery plus the four outright donors. For the four artifact and creature gifts, Bazaar Trader and Wrong Turn add two more: 7.
- The strict count is **under the floor of 8**. The audit raised this for the exchange donors only. I applied the same test to Field of Ruin and Magmatic Hellkite (each needs a nonbasic land to hit) and to Eyes Everywhere (needs a nonland permanent to trade for). At a four-player table those targets are nearly always there, but the deck depends on them, and the record says so.

### Where I disagreed with the audit

- **No card fact.** I checked each one it relied on with `card_lookup` and `card_rulings` (Shivan Reef, Cascade Bluffs, Puca's Mischief, Coveted Falcon, Opal Palace, Magmatic Hellkite, Wrong Turn) and all held.
- **Medallions.** The audit calls Ruby and Sapphire Medallion "arguably outside the spirit" of the rock rule. I kept both. They make no mana, and the route's cost is the deck's real limit (a gift plus a donor, usually six mana), which is what they cut. This is a judgment call the player should make; the profile record carries the audit's caveat.
- **Thassa.** The audit's correction could be read as a reason to cut her. I kept her as a card to hold rather than give.

### New server faults

17. **`claimsAudit.repicked` matches claims by text, and the error does not say how.** My first save used short claim labels ("C5. Thassa: ..."). Eleven matched and four were reported as "no re-pick decision". Resending with the full struck and corrected strings cleared it. The error should say the claim must be copied exactly, or the entries should match by index.
18. **A card note can be edited only by removing and re-adding the card** with `deck_swap`, which fills the deck history with swaps that never happened.
19. **`deck_swap` leaves the old name in engine roles, the signature and the considered list.** After the Bilbo swap `deck_check` warned three times, and each list had to be resent whole.
20. **`deck_export` returns text only**; it has no output path, unlike `deck_sheet`. I saved the file by hand, so the saved export is a copy and not the tool's own output.
21. **`deck_check` accepted "turn 8 (untested)" as meeting the win-turn requirement** on the statement alone (the audit noticed this). It reads the number, not any evidence for it.
22. **A signature route may list the same card in both parts** (Eyes Everywhere) and counts it as 1 with no comment.
23. **The "no phasing in the deck" line (fault 1) is still printed** in the final check. I treat it as a tool misread, as the audit does, not as a finding about the deck.
24. **The audit record counts re-pick entries, not claims** ("16 re-pick decision(s)" for 15 claims, because S2 has two cards). Harmless, but the number looks wrong next to "3 struck, 12 corrected".
