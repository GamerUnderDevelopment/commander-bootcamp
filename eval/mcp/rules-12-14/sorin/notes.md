# Sorin of House Markov, Bracket 2: build notes

Built 2026-12-08 through the `mtg-deck` MCP only, Drills 1 to 7, then `deck_check`.
Drill 8 (fresh-agent claims audit) and Drill 9 (export) are not done yet, by instruction.

Files in this folder: `sorin.deck.json`, `sorin.html`, this file.

## Value sources and signature ability

Value sources saved (two listed, one that needs its own cards):

1. Life gained this turn. The front face flips at the start of the postcombat
   main phase if I gained 3 or more life that turn; the back face's -1 deals
   damage equal to the life gained this turn. Needs: self-caused life gain on
   my own turn, converters that tax each life-gain event, amplifiers.
2. Extort, on both faces. Listed because it is a separate ability, but it
   needs no card group of its own: it is the main feeder of source 1.

Signature ability: Sorin flips to Sorin, Ravenous Neonate, whose -1 deals
damage equal to the life gained this turn. Fired by gaining 3 or more life on
my own turn before the postcombat main phase begins.

Engine: "life-gain drain". Linear, once per turn; what Sorin makes does not
carry the trigger, so `engines/exponential-spread` does not fit and no engine
page was matched.

## Size of the main engine's pool, and how it was counted

Counted inside `id<=wb f:commander -is:gamechanger`, from the saved queries:

- `keyword:extort`: 17 results, 16 besides Sorin.
- Converters ("whenever you gain life" or an end-step check, opponents lose
  life): 16, counted by reading the 170 results of
  `otag:synergy-lifegain or o:"whenever you gain life"` (Vito, Sanguine Bond,
  Enduring Tenacity, Marauding Blight-Priest, Starscape Cleric, Cliffhaven
  Vampire, South Wind Avatar, Epicure of Blood, Defiant Bloodlord, Vizkopa
  Guildmage, Lunar Convocation, Indulging Patrician, Defiling Daemogoth,
  Astarion, Gollum, Midnight Snack).
- Amplifiers, `o:"if you would gain life"`: 14 results, 12 usable (Lich and
  Nefarious Lich replace the gain with draws).

That is 44 direct feeders against the 13 needed (half of a 26-card plan
pool). The hand count of converters is mine and could be off by one or two;
it does not change the result.

## Template and why

Default template, one plan pool, numbers moved to
**37 lands / 8 mana / 10 card advantage / 15 interaction / 29 plan**.

- Default because there is one value source that needs its own cards and its
  feeders fill the pool several times over.
- Moved from 38/10/10/15/26 because the commander costs 2, the 62 nonland
  cards average 3.0 mana, and the player's profile rules out plain mana
  rocks. One land and two mana slots became plan cards.
- The player has no saved structure, so no player preference was overridden.
- Role labels (source, converter, amplifier, extort) are in card notes and
  in the engine roles; none is a slot with a target.

## Cards that depend on an opponent, and whether they can decline

No card in the signature route needs an opponent to act. The cards below
touch opponents in some way:

| Card | What it needs | Can the opponent decline? |
|---|---|---|
| Sorin's extort and the nine other extort cards | Opponents exist | No. "Each opponent loses 1 life". The gain shrinks as opponents leave the game (3, 2, 1). |
| Ob Nixilis of the Black Oath, Exsanguinate, Debt to the Deathless, Gray Merchant | Opponents exist | No. Same scaling with the number of opponents. |
| Witch of the Moors | "each opponent sacrifices a creature of their choice" | No. They choose which creature, not whether. Nothing happens to a player with no creatures. |
| Kaya's Guile | "Each opponent sacrifices a creature of their choice" | No. Same as above. I count it as an enabler only for its gain-4 mode. |
| Knight of the White Orchid, Claim Jumper | "if an opponent controls more lands than you" | Not a choice, but a condition that may be false (for example when I am the first player). Each note says what the card is when it fails. The "may" in both is mine. |
| Lotho, Corrupt Shirriff | "a player casts their second spell each turn" | An opponent can avoid casting two spells, but my own second spell triggers it, so it does not rely on them. |
| Exotic Orchard | Colors an opponent's lands could make | Not a choice; a table condition. |
| Vault of Champions | Two or more opponents | Not a choice. |
| Dawn's Truce | Gift a card | My choice ("you may promise"), not the opponent's. |
| Swords to Plowshares | Controller gains life | No choice. |
| Blind Obedience | Opponents' artifacts and creatures enter tapped | No choice. |
| Vito, Sanguine Bond, Enduring Tenacity | "target opponent" | No choice, but hexproof on a player stops the targeting. |

No optional ("may", "unless") enabler is in the deck.

## Count of self-caused signature enablers

**11 in the 99**, each of which gains 3 or more life by itself on my turn
before the postcombat main phase, with no opponent's choice:

Revitalize, Candy Trail, Nuka-Cola Vending Machine, Gumdrop Poisoner (its
Tempt with Treats half makes a Food), Cat Collector (Food), Kaya's Guile
(gain 4 mode), Restoration Magic ({1}{W} mode), Exsanguinate, Debt to the
Deathless, Gray Merchant of Asphodel, Ob Nixilis of the Black Oath.

Plus the repeatable source: Sorin's own extort. Any one spell cast before the
postcombat main phase with {W/B} paid gains 3 against three opponents.

Caveats I want the auditor to check:

- Exsanguinate, Debt, Gray Merchant, Ob Nixilis and extort reach 3 only
  while there are enough opponents (or enough X or devotion). With one
  opponent left, Ob Nixilis gains 1.
- Food cards need {2} more to turn the Food into life.
- Left out on purpose: Bake into a Pie and Invoke the Divine (need a legal
  target), Fumigate (depends on the board), Aetherflux Reservoir (needs two
  spells), the other extort permanents (they need a spell and are redundant
  with Sorin's own extort), lifelink attackers.

## Decisions made in the player's place

The player could not be reached. Every sign-off point in the Drills was
decided by me:

1. **Commander** (Drill 1): only one card fits the name; no choice needed.
2. **Bracket**: 2, from the request. No Game Changers, no tutors, no extra
   turns, no land destruction, no two-card infinite. Exquisite Blood left out
   because it loops with Sanguine Bond, Vito and Enduring Tenacity.
3. **Win plan** (Drill 4): three plans proposed, one chosen.
   - Chosen: extort drain, with Sorin's -1 aimed at the leader and
     Exsanguinate, Debt to the Deathless or Gray Merchant to finish.
   - Rejected: go-tall life-gain combat (dies to the deck's own wipes,
     ignores extort and the -1).
   - Rejected: life-total wins such as Felidar Sovereign (not a Bracket 2
     pattern, ignores Sorin).
4. **Target turn**: 8 (untested). The Bracket 2 floor is 8 and the profile
   asks for 7 to 8.
5. **Template and structure** (Drill 5): default, 37/8/10/15/29, reason
   above.
6. **Mana profile**: consistency, read from the saved profile, not asked.
7. **Budget**: none stated; I assumed none, consistent with the consistency
   profile (Scrubland, Godless Shrine, Marsh Flats are in).
8. **House rules**: none set, none added.
9. **Mode** (Standing Order 8.3): not stated. Field Orders are written as
   orders with a short reason each.
10. **Pristine Talisman** kept as the only mana rock, on the reading that a
    repeatable 1-life gain that triggers the converters every turn meets the
    profile's "trigger the commander or feed the win". The player may rule
    otherwise.
11. **Two wipes that hit my own board** (Fumigate, Withering Curse) kept,
    with a win path after them recorded (`winAfterWipe`).
12. **Warnings**: none left standing besides the expected missing audit.
13. The player's saved profile was read only, never changed.

## Unverified or soft points

- Win turn 8 is an estimate; no goldfish games were logged.
- Two-card combos were checked by reading the list for loops, not on
  Commander Spellbook (no tool for it).
- The add-one-before-doubler ordering rests on the manual page
  `rules/replacement-ordering`, not on a card ruling.
- "Scheming Silvertongue's copy of Sign in Blood triggers extort" rests on
  its ruling that the copy is cast from exile.
- The claim that Sorin returns with 3 loyalty rests on the printed loyalty
  shown by `card_lookup`.
- Land cards were verified by `card_lookup` except Marsh Flats, which was
  looked up in the nonland batch. Every deck card was looked up at least once.

## Faults, gaps and confusing output in the server

1. **Name matching for two-faced cards in `signature.enablers`.** I saved
   "Gumdrop Poisoner" and `deck_check` warned "Signature enablers listed but
   not in the deck: Gumdrop Poisoner", because the deck stores it as
   "Gumdrop Poisoner // Tempt with Treats". The engine-role and win-piece
   lists accept the short name. I had to resave with the full name.
2. **`card_lookup` never showed Game Changer status** for any of about 90
   cards, though its description says it returns it. I cannot tell "not a
   Game Changer" from "field missing". I relied on `-is:gamechanger` in the
   searches and on `deck_check` raising nothing.
3. **Value-source count versus the template page.** `templates/index` and
   Drill 5 both name Sorin as the one-value-source example, but Drill 2's
   wording ("each commander ability, or face") leads to listing extort
   separately. Listing two then draws the "consider the 8x8" line, which
   stays in the INFO block even after a reason is recorded. It reads like an
   open warning.
4. **`get_build_context` repeats large pages.** Steps 1 to 3 each returned
   the full wipe-types, exponential-spread and combat-damage pages "matched
   by words", none of which apply to this commander's engine. Step 2 matched
   the exponential-spread page to a commander it does not describe.
5. **`deck_plan` and `deck_swap` return the whole check every call**,
   including the full win plan and the structure reason twice. A one-line
   field change costs several thousand characters of output.
6. **`commander_profile` reports "Triggers: none"** for Sorin, though the
   front face has a beginning-of-postcombat-main trigger and extort is a
   triggered ability. Its theme words (Token, Counter, Legendary, Exile) are
   noise here; "Counter" comes from "lifelink counter".
7. **`commander_profile` gives no query for the -1 or the flip condition**
   ("life you gained this turn"), which is the ability the deck is built on.
   Drill 3 asks for one query per ability; I wrote those myself.
8. **Mana-rock detection** counted one rock (Pristine Talisman), which is
   right, but nothing in the output says how The Wind Crystal, Bontu's
   Monument and Nuka-Cola Vending Machine were classed. I noted "not a rock"
   on each by hand.
9. **The enabler count has no definition for scaling effects.** "Fires it by
   itself" is unclear for cards whose life gain depends on the number of
   opponents (extort, Ob Nixilis, Gray Merchant) or on paying a further cost
   (Food). `deck_check` printed "11 (11 that work alone)" without testing
   anything.
10. **No tool checks two-card infinites**; `deck_check` says to use Commander
    Spellbook, and web access was not allowed in this run.
11. **`scryfall_search` output has no Game Changer flag and no color
    identity**, so a search result alone does not satisfy Standing Order 4.2.
12. **`deck_sheet` gave no summary of what it rendered** beyond the file
    size, so I could not confirm from its output that the synergy tags
    matched any cards.
13. **Opening-hand line**: "Opening hands with 2-5 lands: 80%. With fewer
    than 3 lands: 48%" mixes two overlapping ranges with no target, so it is
    not clear whether 48% is acceptable.
14. **`considered` says "only list cards you actually looked up"**, but does
    not say whether a card read in `scryfall_search` output counts. Most of
    my 34 entries were read in search results, not in `card_lookup`.

## After the audit

Added 2026-12-08, after the fresh-agent audit in `audit.md` (4 struck, 9
corrected). The sections above are the pre-audit record; where they differ,
this section is current. In particular: the enabler count is now **10**, the
converter count is **10 verified**, and Exotic Orchard is out.

### What changed

- **Swap: Exotic Orchard out, a ninth Swamp in.** The audit struck my note
  (the land cannot make colorless, and can make off-color mana or none) and
  corrected my pip count to 48 black, 37 white. I re-read the two saved land
  queries and judged a basic Swamp the better land for a deck that is 56
  percent black: it also doubles under Crypt Ghast and turns on Tainted Field
  and Castle Locthwain. Basics are now 9 Swamps and 7 Plains. Swamp was
  already looked up. No other card entered the deck.
- **Enablers: 11 to 10.** Ob Nixilis of the Black Oath removed from the list
  (3 life only against three opponents). He keeps his slot as a noncreature
  drain that survives the wipes.
- **Engine roles.** "Converters" split into "Per-event converters" (Vito,
  Sanguine Bond, Enduring Tenacity, Marauding Blight-Priest, Cliffhaven
  Vampire, Starscape Cleric, Vizkopa Guildmage) and "End-step payoffs"
  (Lunar Convocation, Indulging Patrician, Defiling Daemogoth, Witch of the
  Moors). All eleven cards keep their slots.
- **Notes rewritten** on Black Market Connections (at least one mode is
  mandatory), Shattered Sanctum and Concealed Courtyard (they count lands,
  not turns), Swords to Plowshares (its controller gains life).
- **Win plan.** The backup no longer says the X spells drain the table in one
  spell, and says outright that it does not survive the deck's own wipes.
  The after-wipe line now says Sorin survives only as a walker, that the
  wipe must be cast in the postcombat main phase, and that drain after a
  wipe is at most two extorts.
- **Field Orders.** "Extort bodies" became "extort permanents"; the
  graveyard-hate line was softened; added the audit's play-arounds: the flip
  is mandatory and strips counters and protection, Silvertongue's trigger
  ordering, extort on Withering Curse turns on its destroy mode, Cat
  Collector's first-gain timing, Starscape Cleric cannot block, Restoration
  Magic gains nothing if its target becomes illegal, the two conditional
  land searches are not reliable ramp.
- **Considered list.** Loyal Warhound and Flare of Fortitude reasons
  rewritten; Life Insurance now mentions its Treasure; Exotic Orchard added
  as cut.
- **structureWhy** now cites 10 verified converters and names the ramp risk.
- Extort resolving before its spell was rechecked by me with `card_rulings`
  on Blind Obedience, and Cat Collector's timing on its own rulings.

### Where I disagreed with the audit

- "No slot needs a forced re-pick." I swapped Exotic Orchard anyway. Its job
  was reliable colored mana and the corrected facts say it is not reliable.
- Ramp. The audit says the thin mana is in tension with the X-spell backup.
  I agree it is a risk and recorded it, but changed no cards: the profile
  bars plain rocks, the plan spends its spare mana on extort, and the X
  spells are now described as finishers, not one-spell kills. Goldfish games
  should settle it; if the deck stalls, the first change is a ninth mana
  card for Witch of the Moors or Rhox Faithmender.
- Mana profile "not confirmed". The auditor could not read the page. I had
  it from Drill 5 and marked the item met: one always-tapped land with a
  job, and duals of the kinds the page lists. Seven lands can still enter
  tapped on a condition; the page sets no number for that.
- Everything else I accepted as written.

### Final state

37 lands / 8 mana / 10 card advantage / 15 interaction / 29 plan, 100
cards. `deck_check`: no errors, no warnings. Export saved as
`sorin.archidekt.txt`; sheet re-rendered to `sorin.html`.

### New server faults

15. **`claimsAudit.repicked` matches claims by exact string.** My first save
    used shortened claim text for two entries and `deck_check` raised an
    ERROR, "Struck or corrected claims with no re-pick decision (2)". Other
    shortened entries passed, so the match is neither exact nor documented.
    The whole audit object had to be sent again.
16. **No way to edit a card note.** `deck_swap` has no update. I removed and
    re-added four cards to change notes, which writes a history entry that
    reads like a swap.
17. **History cannot be corrected.** Two struck or corrected claims live in
    history entries ("Template changed", "Drill 6 lands"). `deck_plan` only
    appends, so the wrong text stays in the file and on the sheet beside the
    fix. There are now three "Template changed" entries.
18. **List fields replace wholesale.** Fixing two considered-and-cut reasons
    meant resending all 35; fixing five Field Orders lines meant resending
    all seven sections.
19. **`deck_export` returns text and writes no file**, and takes no output
    path, unlike `deck_sheet`. I copied the text into the file by hand.
20. **The profile checklist block still prints "Confirm deck_export ran"**
    and "Confirm the lands follow drills/mana-base" after the audit records
    both as met. Nothing in the deck file records that an export ran.
21. **The auditor was denied `manual_page` for `drills/mana-base`**, so one
    checklist item could not be audited by the fresh agent.
22. **`deck_swap` with remove and add of the same basic** printed "In: Swamp
    ... Out: ... Swamp" with no quantities, so the 8-to-9 change is not
    visible in the tool's own output.
