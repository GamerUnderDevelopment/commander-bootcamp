# Claims audit: Sorin: The Blood Tithe

Auditor: fresh agent, 2026-12-08. Source: `sorin.deck.json` only. Every card fact below was checked with `card_lookup` (all 84 distinct deck cards and the 34 considered cards plus those named in the alternates) and `card_rulings` (36 cards). `deck_check` was run: one ERROR (no claims audit recorded, expected before this audit), no warnings, 100/100 cards, all slots on target.

Totals: **4 struck, 9 corrected.** None of the struck or corrected claims was the sole reason a card is in the deck, so no slot needs a forced re-pick; three notes need rewriting (Exotic Orchard, Black Market Connections, the Converters role).

Not checked: `drills/mana-base` (the `manual_page` call was denied by the permission system), and whether `deck_export` ran. Both are marked below.

## Struck

1. **Considered, Loyal Warhound.** Claim: "Fetches a basic Plains tapped; Knight of the White Orchid finds any Plains card untapped for less."
   "For less" is wrong. Loyal Warhound is {1}{W}, Knight of the White Orchid is {W}{W}: both cost 2, and the Knight is the harder one to cast. Correct statement: the Knight costs the same 2 mana, finds any Plains card (ruling 2015-06-22: it need not be basic) and puts it in untapped.

2. **Exotic Orchard note.** Claim: "Colorless-poor against a table with no white or black lands."
   Wrong. Ruling 2009-02-01: "Exotic Orchard can't be tapped for colorless mana, even if a land an opponent controls could produce colorless mana." Correct statement: against a table whose lands make no white or black, it makes only off-colour mana (good for generic costs only), and it makes no mana at all if no opponent's land could produce a colour.

3. **Engine role "Converters: each life-gain event makes opponents lose life", Witch of the Moors.** Witch of the Moors makes no opponent lose life: "each opponent sacrifices a creature of their choice and you return up to one target creature card from your graveyard to your hand", once per turn at your end step (ruling 2020-06-23: "triggers just once, no matter how much life you've gained"). Her own card note calls her "Payoff", which is right. Remove her from this role or rename it.

4. **History, "Template changed" (both copies).** Claim: "16 'whenever you gain life, opponents lose life' converters ... exist in white-black".
   Not reproducible. `id<=wb f:commander -is:gamechanger o:"whenever you gain life" o:"opponent loses"` returns 12, of which 10 are real per-event converters (Cliffhaven Vampire, Defiant Bloodlord, Enduring Tenacity, Epicure of Blood, Marauding Blight-Priest, Sanguine Bond, South Wind Avatar, Starscape Cleric, Vito, Vizkopa Guildmage); Niv-Mizzet, Ghost Counsel and Leech Collector are false matches. No saved pool query yields 16. The other two counts hold: 17 extort cards including Sorin (16 others), and 14 "if you would gain life" results of which 12 are usable (Lich and Nefarious Lich replace the gain with draws). The conclusion (feeders exceed the 13 needed) still holds with 10.

## Corrected

1. **Engine role "Converters: each life-gain event makes opponents lose life"**, for Lunar Convocation, Indulging Patrician and Defiling Daemogoth. These are not per-event. All three trigger once, "at the beginning of your end step". Per-event converters in the deck are seven: Vito, Sanguine Bond, Enduring Tenacity, Marauding Blight-Priest, Cliffhaven Vampire, Starscape Cleric, and Vizkopa Guildmage (only after its {1}{W}{B} activation resolves). The card notes already say "at your end step"; the role label overstates.

2. **Black Market Connections note.** Claim: "Each first main phase choose a Treasure (1 life), a card (2 life) or a 3/2 (3 life), any number."
   The card says "choose one or more". It is mandatory: you lose at least 1 life every turn. Correct: "choose one, two or all three; you must choose at least one."

3. **Field Orders, Opening hand.** Claim: "Cheap extort bodies (Thrull Parasite, Tithe Drinker, Syndic of Tithes, Basilica Screecher, Blind Obedience)".
   Blind Obedience is an Enchantment, not a body. It does not block and cannot be tapped for Clever Concealment's convoke. Correct: "cheap extort permanents".

4. **Win plan, backup.** Claim: "Exsanguinate or Debt to the Deathless (with Crypt Ghast's extra Swamp mana) drains the table in one spell."
   Overstated. Exsanguinate needs X equal to the highest remaining life total; Debt to the Deathless needs half that plus {W}{W}{B}{B}. Crypt Ghast adds {B} only per Swamp tapped (the deck has 8 Swamps, Godless Shrine and Scrubland). Correct: "finishes players already drained into range", which is how the primary plan words it.

5. **Field Orders, What to hold.** Claim: "Graveyard hate does not matter to this deck."
   Overstated, and it contradicts the Bojuka Bog note ("your own holds Witch of the Moors and Takenuma targets"). Takenuma, Witch of the Moors and Cleric Class level 3 use your graveyard. Correct: "Graveyard hate costs this deck little; no win piece needs the graveyard."

6. **Considered, Flare of Fortitude.** Claim: "'your life total can't change' stops extort and every life-gain trigger that turn."
   Half right. Ruling 2024-06-07: such abilities "still resolve ... but the life-gain or life-loss part simply has no effect." Extort still makes each opponent lose 1; you gain nothing, so "whenever you gain life" abilities do not trigger and no life counts toward the flip or the -1. The verdict (works against the commander) stands.

7. **History, Drill 6 lands.** Claim: "Colored pips are close to even, slightly heavier black".
   My count over the 62 nonland cards plus Sorin: 48 black pips, 37 white, plus 2 hybrid (Syndicate Heavy). That is about 56/44, not close to even. 8 Swamps to 7 Plains is lighter on black than the pips; the dual lands cover most of it.

8. **Shattered Sanctum and Concealed Courtyard notes.** Claims: "Tapped on turns 1-2, untapped after." and "Untapped on turns 1-3, tapped later."
   Both cards count lands, not turns. Shattered Sanctum enters untapped if you control two or more other lands; Concealed Courtyard enters untapped if you control two or fewer other lands. A missed land drop changes both.

9. **Signature, "11 that work alone" (as printed by `deck_check`).** Ob Nixilis of the Black Oath's +2 gains "life equal to the life lost this way": 3 only against three opponents, 2 against two. It works alone only at a full table. See Signature enablers.

## Claims checked and confirmed

- Extort gains the total lost: 3 from three opponents in one event (ruling 2024-06-07), paid once per trigger, decided on resolution. Each instance triggers separately (Pontiff of Blight reminder text). The extort trigger resolves before the spell (ruling 2024-01-12).
- The flip: checked once as the postcombat main phase begins; life gained in that phase is too late (ruling 2024-06-07). The date cited in the file is right.
- The -1 counts life gained and ignores life lost (ruling 2024-06-07, same date).
- "He returns as a planeswalker with 3 loyalty and can use an ability that turn, once the stack is empty": confirmed (ruling 2024-06-07).
- "(3+1)x2 = 8, not 3x2+1 = 7": the arithmetic and the card texts hold (Cleric Class and Angel of Vitality are plus 1, Boon Reflection, The Wind Crystal and Rhox Faithmender are doublers).
- Vizkopa Guildmage: "Each activation that has resolved triggers separately" (ruling 2017-11-17).
- Defiling Daemogoth: X "counted when the ability resolves" (ruling 2026-03-20).
- Enduring Tenacity returns as a noncreature enchantment (card text and ruling 2024-09-20).
- Gray Merchant counts its own {B}{B} (ruling 2020-01-24) and gains the total lost (ruling 2021-03-19).
- Scheming Silvertongue: the copy of Sign in Blood is cast (ruling 2026-03-20), so extort triggers; the 2-life check is at the start of the second main phase.
- Restoration Magic costs: {W}, {1}{W}, {3}{W}{W} (tiered, base {W} plus the mode's cost).
- Dawn's Truce: the gift is your choice; the opponent draws and cannot refuse.
- Plaza of Heroes targets a legendary creature: Sorin's front face, Vito, Haliya, The Gaffer and Lotho are all legendary creatures.
- Haliya counts Food and Treasure tokens (they are artifacts); Nuka-Cola triggers on Candy Trail too (ruling 2024-03-08).
- Felidar Sovereign wins at 40 life, Test of Endurance at 50; Drana's Emissary gains 1; Palace Siege gains 2; Kaya's Wrath counts only your own creatures.
- Average mana value: I recounted 186 over 62 nonland cards (X as 0), 3.0. The "about 2.9" in the older, duplicated "Template changed" entry is superseded.
- 9 other extort permanents, 15 basics, 37 lands, Bojuka Bog the only land that always enters tapped: all correct.
- No two-card infinite in the deck: nothing in the 99 gains life when an opponent loses life (the Exquisite Blood half of the loop named in the Sanguine Bond ruling 2021-03-19).
- No Game Changer was flagged by `deck_check`; no card in the deck destroys a land.

## Win plan vs. the deck's own wipes

The afterWipe path holds. Every permanent it lists is a noncreature after Fumigate or Withering Curse: Blind Obedience, Sanguine Bond, Lunar Convocation and Boon Reflection (Enchantments), Enduring Tenacity (returns as an Enchantment), Ob Nixilis of the Black Oath (Planeswalker), The Wind Crystal and Aetherflux Reservoir (Artifacts). Exsanguinate and Debt to the Deathless need no board.

Two limits the file should state:
- Sorin survives only as a planeswalker. Both wipes are sorceries, and he flips at the start of the postcombat main phase, so the wipe must be cast in that phase on a turn he flips, or on a later turn while he is already a walker. A wipe in the first main phase kills him.
- After a wipe the per-spell drain is at most two extorts (Sorin and Blind Obedience). Eight of the nine other extort permanents named in the backup plan are creatures. The backup plan as worded ("the other nine extort permanents ... keep the per-spell drain going") does not survive the deck's own wipes; the afterWipe line does.

## Opponent-dependent cards

| Card | Verb quoted | Can the opponent decline? |
|---|---|---|
| Knight of the White Orchid | "if an opponent controls more lands than you, you may search" | No choice for them, but not yours either. A condition on the table, checked on entering and again on resolution (ruling 2008-10-01). Often false when you are on the play or hitting every land drop. Not self-caused ramp. |
| Claim Jumper | "if an opponent controls more lands than you ... Then if an opponent controls more lands than you, repeat" | Same. Checked on trigger and on resolution (ruling 2024-04-12). |
| Exotic Orchard | "any color that a land an opponent controls could produce" | They cannot decline, but the table's colours decide what it makes. |
| Lotho, Corrupt Shirriff | "Whenever a player casts their second spell each turn" | Not dependent: your own second spell counts (ruling 2023-06-16). The note is right. |
| Witch of the Moors | "each opponent sacrifices a creature of their choice" | Cannot decline; they choose which. An opponent with no creature loses nothing. If you target a card in your graveyard and it becomes illegal, nobody sacrifices (ruling 2020-06-23). |
| Kaya's Guile | "Each opponent sacrifices a creature of their choice" | Cannot decline; they choose which. |
| Dawn's Truce | "You may promise an opponent a gift ... they draw a card" | Your choice. They cannot refuse the card. |
| Extort (Sorin and 9 others) | "each opponent loses 1 life and you gain that much life" | Cannot decline, no target. The amount scales with opponents still in the game and falls if an opponent's life total can't change (ruling 2024-06-07). |
| Vito, Sanguine Bond, Enduring Tenacity | "target opponent loses that much life" | Cannot decline, but it targets: an opponent with hexproof is not a legal target. |
| Ob Nixilis, Exsanguinate, Debt to the Deathless, Gray Merchant, Bontu's Monument | "each opponent loses" | Cannot decline. |
| Fumigate | "You gain 1 life for each creature destroyed this way" | The life depends on how many creatures are on the table; indestructible creatures do not count (ruling 2024-11-08). |
| Defiling Daemogoth (first ability) | "deals combat damage to a player" | They can block. Not counted on by any claim in the file. |
| Vault of the Archangel, lifelink creatures | "gain ... lifelink" | Blocking does not stop lifelink; the life is gained on any damage dealt. |
| Vault of Champions | "unless you have two or more opponents" | Table size, not a choice. |
| Sorin, Ravenous Neonate | (can be attacked) | Opponents choose to attack him. The file says so. |

Count for Standing Order 4.9: the two conditional land searches (Knight of the White Orchid, Claim Jumper) are 2 of the 8 Mana advantage cards. Their notes are honest about the condition, but they should not be counted as reliable ramp.

## Signature enablers

Signature: flip by gaining 3 or more life on your own turn before the postcombat main phase. None of the 11 listed enablers is a two-package route; each is one card plus mana. None needs an opponent's consent.

| Enabler | Fires alone? | Cost and condition |
|---|---|---|
| Revitalize | Yes | {1}{W}, instant, gain 3. |
| Candy Trail | Yes | {1} to cast, then {2},{T}, sacrifice: gain 3. |
| Nuka-Cola Vending Machine | Yes | {3} to cast; {1},{T} for a Food, then {2},{T}, sacrifice: 3 mana per flip, every turn. |
| Gumdrop Poisoner // Tempt with Treats | Yes | {B} for a Food, then {2}. |
| Cat Collector | Yes | {2}{W} for a Food on entering, then {2}. |
| Kaya's Guile | Yes | {1}{W}{B}, gain-4 mode. |
| Restoration Magic | Yes | Cura, {1}{W}. Needs a legal target; if the target becomes illegal "You won't gain 3 life" (ruling 2025-06-06). Target a land. |
| Exsanguinate | Yes | X=1 only with three opponents; X=2 with two, X=3 with one. |
| Debt to the Deathless | Yes | X=1 gains 2 per opponent: enough with two or three opponents; X=2 with one. |
| Gray Merchant of Asphodel | Yes | Devotion is at least 3 with Sorin's front face out ({1}{B} plus {3}{B}{B}). |
| Ob Nixilis of the Black Oath | **Only with three opponents** | +2 gains 1 per opponent. With two opponents it gains 2 and does not flip alone. |

My count: **11 self-caused, 10 that fire alone at any table size, 1 (Ob Nixilis) that fires alone only against three opponents.** The sorcery-speed ones (Exsanguinate, Debt to the Deathless, Gray Merchant, Ob Nixilis, Cat Collector) must be used in the first main phase.

The repeatable enabler (Sorin's own extort) is stated correctly, including that it gains 2 against two opponents and 1 against one.

Not listed but also self-caused: Bake into a Pie (a Food), Aetherflux Reservoir (second spell of the turn: 1 then 2), Haliya (three permanents entering), Vault of the Archangel with attackers. Invoke the Divine is correctly left off: it needs an opponent's artifact or enchantment to target.

## Anti-synergy

No card in the 99 undoes the commander's text outright. Cards that need a play-around:

- **Fumigate and Withering Curse** kill Sorin's front face. The file says so and gives the play-around (flip first). Missing from the file: Withering Curse is cast as a spell, so paying extort on it resolves first (ruling 2024-01-12) and turns on its destroy mode by that life gain alone. In this deck the "-2/-2" mode will rarely be what you get on your own turn, and when you do get it, it kills most of your own extort creatures (Tithe Drinker 2/1, Basilica Screecher 1/2, Syndic of Tithes 2/2, Thrull Parasite 1/1, Kingpin's Pet 2/2, Crypt Ghast 2/2) while Sorin's 1/4 survives.
- **The flip is mandatory** ("exile Sorin, then return him"; no "may") and returns a new object. Anything put on the creature is lost: +1/+1 counters from Cleric Class level 2, hexproof and indestructible from Plaza of Heroes or Restoration Magic. The file does not say this. Do not spend Plaza of Heroes on Sorin before combat on a turn he will flip.
- **Thrull Parasite** can remove Sorin's loyalty. Noted in the file.
- **Takenuma, Abandoned Mire** costs {1} less per legendary creature; a flipped Sorin no longer counts.
- **Starscape Cleric** cannot block, and the Field Orders tell you to keep a blocker back for the planeswalker.
- **Swords to Plowshares** gives the creature's controller life equal to its power, against a drain plan. The note leaves that clause out.
- Sheltered by Ghosts and Flare of Fortitude were correctly left out for this reason.

## Template

- **Value sources follow from the card text.** Sorin's text is lifelink, extort, a flip at 3 life gained, +2 Food, -1 damage equal to life gained, and -6. The two recorded sources (life gained this turn; extort) are the two that scale. The +2 and lifelink are searched in the pool (Food makers, lifelink). The -6 is covered by a note in the pool and needs no package. Nothing in his text is ignored.
- **The recorded reason for staying on the default template holds.** Extort and "life gained this turn" want the same cards (cheap spells, spare {W/B}, converters, amplifiers), so one plan pool is right and an 8x8 split would separate cards that work as one group. The supporting count of "16 converters" is struck (10 verified); the conclusion survives.
- **The moved numbers (37/8/10/15/29) are arithmetically right** (3.0 average verified) but carry a risk the reason does not name. Of the 8 Mana advantage cards, one taps for mana (Pristine Talisman), two are conditional on an opponent having more lands (Knight of the White Orchid, Claim Jumper), two are cost reducers for one colour or card type (The Wind Crystal, Bontu's Monument), and Crypt Ghast costs 4. The deck's finishers are X spells and every spell wants one extra mana per extort. "Wants cheap spells more than ramp" is a fair call for the extort plan; it is in tension with a backup plan built on Exsanguinate and Debt to the Deathless.
- **"The player could not be reached; the agent made this call in the player's place."** The player should be told the template and the moved numbers were not their decision.
- The history holds two "Template changed" entries with the same text apart from the mana average. Keep the later one.

## Profile checklist

| Item | Verdict | Why |
|---|---|---|
| No mana rocks that don't assist the plan | **Met** | One rock by the brief's definition (a noncreature artifact whose own text taps for mana): Pristine Talisman. Its note names the plan job (each tap is a life-gain event that triggers the converters). Card text confirms "{T}: Add {C}. You gain 1 life." Nuka-Cola Vending Machine, The Wind Crystal and Bontu's Monument have no mana ability; the "not a rock" notes are right. Four of the eight mana cards are creatures, as the profile prefers. |
| Target win turn 7-8 | **Met on record, unverified** | The plan records turn 8 and says "untested". No goldfish has been run. Three opponents hold 120 life and real acceleration is thin; treat turn 8 as an estimate. |
| Tutors generally avoided | **Met** | No tutor. Marsh Flats, Knight of the White Orchid and Claim Jumper find land cards only. Takenuma and Witch of the Moors return cards from the graveyard, not the library. |
| Bracket 2 land destruction | **Met** | Checked by hand. No card destroys or exiles a land: Anguished Unmaking and Legions to Ashes say "nonland", Despark needs mana value 4 or greater, Invoke the Divine hits an artifact or enchantment. No loop. |
| Mana profile: consistency | **Not confirmed** | I could not read `drills/mana-base` (permission denied). From card text: 15 basics, one land that always enters tapped (Bojuka Bog), seven that enter tapped on a condition (Godless Shrine, Isolated Chapel, Vault of Champions, Shattered Sanctum, Concealed Courtyard, Shineshadow Snarl, Castle Locthwain), three that make colourless unless a condition is met or mana is paid (Tainted Field, Fetid Heath, Exotic Orchard), and four colourless utility lands (Vault of the Archangel, War Room, Plaza of Heroes for nonlegendary spells, Marsh Flats makes no mana). The builder must confirm against the page. |
| Export format: archidekt | **Not confirmed** | The deck file holds no record that `deck_export` ran. I did not run it. |

## Other findings

- **Enduring Tenacity vs. exile effects.** The note says "Exile gets rid of it", which is right. It follows from the card text ("When Enduring Tenacity dies") that it also does not return if it is exiled instead of dying. No ruling confirms a specific card here, so this is not added as a claim.
- **Life Insurance (considered)** also makes a Treasure per death; the reason quotes only the cost. The decision is unaffected.
- **Sorin's flip and other postcombat triggers.** Scheming Silvertongue triggers at the same moment as the flip. The ruling of 2024-06-07 warns that with another trigger on the stack below the flip, an opponent gets a window to remove the new planeswalker before you can activate him. Put Silvertongue's trigger on the stack so it resolves first.
- **Aetherflux Reservoir.** "at 51 or more life" is sound advice; the card lets you pay at exactly 50 and die. Its first ability does not trigger on casting the Reservoir itself (ruling 2016-09-20).
- **Cat Collector.** If you gained life earlier in the turn before it entered, no Cat that turn (ruling 2024-11-08). That includes extort paid on Cat Collector's own cast: the extort trigger resolves before the Collector enters.
- **`deck_check` error.** "No claims audit recorded" stands until the builder records this audit with `deck_plan`.
