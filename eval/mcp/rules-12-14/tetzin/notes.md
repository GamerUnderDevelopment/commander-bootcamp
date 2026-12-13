# Tetzin, Gnome Champion: build notes

Bracket 2, built 2026-12-08 through Drills 1 to 9. The sections down to "Faults, gaps and confusing output" describe the deck as it stood before the claims audit; **"After the audit" at the end gives the final deck** and supersedes the earlier numbers where they differ (structure, enabler count, tutor, rocks).

Files: `tetzin.deck.json`, `tetzin.html` (from `deck_sheet`), `tetzin.archidekt.txt` (from `deck_export`), `audit.md` (the fresh agent's report), this file.

## Value sources

Tetzin has three, each needing its own cards:

1. **Front face enter trigger.** Whenever Tetzin or another double-faced artifact I control enters, mill three and I may put an artifact card from among them into my hand. Needs double-faced artifacts, ways to make one enter again, and a deck dense in artifact cards.
2. **Craft with six artifacts {4}.** Needs six spare artifacts on the battlefield or in the graveyard by about turn 5.
3. **The Golden-Gear Colossus.** On entering or attacking, transforms up to one other double-faced artifact and makes two 1/1 Gnome artifact creature tokens. Needs double-faced artifacts with strong back faces, and payoffs for artifact creature tokens.

## Signature ability

The front-face enter trigger. It is fired by a double-faced artifact entering under my control while Tetzin is on the battlefield on her front face: cast from hand, blinked, returned from the graveyard, or returning transformed from its own craft ability. No opponent is involved.

Two limits, both written into the Field Orders:
- A double-faced artifact played before Tetzin mills nothing.
- The trigger stops once Tetzin is crafted into the Colossus.

No Field Manual engine page fits. Exponential spread is ruled out: the Gnome tokens carry no trigger, so growth is two tokens and one free transform per Colossus attack.

## Size of the main engine's pool

Query: `id<=urw f:commander -is:gamechanger (is:transform or is:mdfc) t:artifact`, run 2026-12-08.

- 59 results, one of them Tetzin, so 58 other cards.
- 51 of the 58 enter as an artifact when cast from hand. I counted by reading the type line of each front face in the result list. The 7 that do not: Poppet Stitcher and Tony Stark (creature front), Sidequest: Play Blitzball and Sidequest: Card Collection (enchantment front), and three Invasion battles (they enter as battles).
- 28 of them are in the deck.

The pool easily fills half a 26-card plan pool, so pool size alone would point to the default template.

## Template

**8x8**, because there are three value sources. The Field Manual's rule is "two or more value sources, or a main engine that can't fill half the pool"; the first half applies and the second does not.

Structure: Lands 37, Cheap double-faced artifacts 8, Flip targets 8, Re-entry 8, Mana advantage 9, Card advantage 8, Token payoffs 6, Interaction 10, Protection 5.

- Token payoffs stays at 6 and Protection at 5: sized to the cards worth playing.
- Interaction is 10 because four of its cards are double-faced artifacts that also fire the signature ability.
- Mana is 9: five double-faced artifacts and four cost-reducer creatures. No plain rocks, per the player's profile.
- Lands 37, not 38: a 3-mana commander and an average nonland mana value under 3.
- Finishers are folded into Flip targets and Token payoffs.

## Self-caused signature enablers

**28 cards fire it alone** (each is a double-faced artifact in the 99). `deck_check` prints 39, adding two routes:
- Blink route: 7 blink effects (Displacer Kitten, Abuelo, Phelia, Guardian of Ghirapur, Felidar Guardian, Scrollshift, The Mighty Thor). They can blink Tetzin herself, so they need no second card once she is out.
- Graveyard route: 4 recursion cards (Ratchet, Elder Owyn Lyons, Buried Ruin, Academy Ruins).

Repeatable sources: Abuelo and Displacer Kitten. The floor of 8 is passed on the 28 alone.

From a full library, three milled cards hold at least one artifact about 83% of the time (44 artifact cards in the 99, counted by hand: 28 double-faced, 12 other artifacts, 4 artifact lands).

## Cards that depend on an opponent's action

No card in the plan needs an opponent to act. The cards that touch an opponent's choice:

| Card | The opponent's choice | Can they decline? | What it still does |
|---|---|---|---|
| Path to Exile | "may search" for a basic land | Yes | The exile happens either way; nothing in the deck uses their search |
| Bronze Guardian | Ward {2} on my other artifacts | They may pay | Assume they pay. Still a double striker as big as my artifact count |
| Elder Owyn Lyons | Ward {1} on my artifacts | They may pay | Assume they pay. Still returns an artifact card when it enters or dies |
| Unstable Glyphbridge (back face, Sandswirl Wanderglyph) | Whether to cast spells or attack me | Yes, they choose which | A 5/3 flyer either way |

Cards where I choose, or nobody does: Unstable Glyphbridge's wipe (I pick each player's survivor), Felidar Guardian ("you may"), Generous Gift, Swords to Plowshares, Chalice of Death (target player loses 5 life), Cryptolith Fragment (each player loses 1 life, me included).

## Decisions made in the player's place

The player could not be reached. Each of these would normally stop for sign-off.

- **Commander card.** Only one card fits the name. No choice needed.
- **Bracket 2.** Given in the request; the profile has none saved.
- **Win plan.** Three were weighed: (a) craft the Colossus and win with Gnome tokens under an anthem; (b) big mana through Sanctum of the Sun and The Core; (c) Vehicles and Transformers. Chose (a): it uses all three value sources and needs no cards outside the artifact theme.
- **Win turn recorded as 9, not 8.** My rough count, not goldfished, puts the first opponent out on turn 8 and the table on turn 9. The profile asks for 7-8, so `deck_check` marks that requirement MISSED. I recorded the estimate I believe instead of the one that passes.
- **Template 8x8** and its numbers, as above.
- **Mana profile: Consistency,** read from the saved profile. That means original dual lands (Volcanic Island, Tundra, Plateau), shocklands, checklands, painlands, fastlands and the two-or-more-opponents lands. No budget is saved, and the profile's table says Consistency accepts cost, so I set no price cap.
- **One tutor kept: Urza's Saga.** Its chapter III finds an artifact costing {0} or {1}; every target in the deck is a double-faced artifact, so I judged it thematic. Named in the Field Orders so the table can be told. Generic artifact tutors (Goblin Engineer, Scour for Scrap, Tezzeret the Seeker, Inventors' Fair) were left out.
- **One wipe: Unstable Glyphbridge.** It destroys my own creatures too. The win path after it is recorded (`winAfterWipe`).
- **House rules:** none set, none assumed.
- **Urza, Lord High Artificer left out** as too much mana for Bracket 2 next to Sanctum of the Sun and The Core. A judgment call the player may reverse.

## Things I got wrong and fixed during the build

- The Mycosynth Gardens note first named copy targets and outcomes I had not checked. Rewritten to card text only.
- Academy Ruins note first called Tetzin's mill a risk to the card put on top. It is the reverse: her trigger mills it and may put it in hand.
- Field Orders first said Scrollshift dodges a wipe. It returns the permanent at once, so it does not. Corrected; Abuelo's delayed return is the blink that does.
- Field Orders first called The Enigma Jewel a poor flip without saying its back face keeps the line that copies activated abilities. Corrected.

## Not verified

- **Two-card loops.** I read the blink cards against each other and against the big-mana lands and found none. Commander Spellbook was not checked: no web access in this run.
- **Win turn.** No goldfish games.
- **Saved keyword queries.** The saved vigilance and trample queries are `keyword:vigilance t:artifact` and `keyword:trample t:artifact`. I ran one narrower combined query (adding `o:"creatures you control" or o:"artifacts you control"`, 6 results) and took nothing from it. The broader saved forms were not read in full.
- **Sheet theme tags.** I wrote four regex patterns for the sheet and did not open the HTML to check what they match.
- **Teferi's Protection** is in the considered list on the strength of the Field Manual's wipe page, not a lookup.

## Faults, gaps and confusing output in the server

1. **`is:dfc` counts reversible printings.** My first pool search, `is:dfc t:artifact`, returned 70 cards; 11 were reversible cards such as "Sol Ring // Sol Ring", "Blightsteel Colossus // Blightsteel Colossus" and "Smuggler's Copter // Smuggler's Copter". These are not double-faced cards in the rules and do not fire Tetzin. `(is:transform or is:mdfc)` gives 59. Nothing in the Field Manual warns of this.
2. **`commander_profile` printed "Triggers: none"** for a commander with a triggered ability on each face. Its starter queries were single words (Legendary, Sorcery, Exile, Token, Graveyard); none searched "double-faced" or "transform", the words the deck is built on.
3. **`deck_check` says "no tutors in the deck"** with Urza's Saga in it, although its card note begins "Tutor, thematic". The tutor check seems to skip lands.
4. **`deck_check` counts 11 "mana rocks".** Seven are double-faced artifacts whose back face is a land (Thousand Moons Smithy, Treasure Map, Azor's Gateway, Matzalantli, The Everflowing Well, Brass's Tunnel-Grinder, Dowsing Device). It reads the back face's mana ability as the card's. Foreboding Statue, which does tap for mana on its front, is not listed.
5. **`card_lookup` prints no Game Changer line** for a card that is not one, so "not a Game Changer" and "status not reported" look the same. I confirmed with `-is:gamechanger` in every pool query and two `is:gamechanger` probes on named cards.
6. **The signature count is labelled oddly.** "Self-caused enablers: 39 (28 that work alone...)" adds the routes to the single cards, though the route's double-faced artifacts are the same 28 cards.
7. **`deck_plan` requires `signature.enablers` at Drill 2,** when the drill says to count them at Drill 6. I saved an empty list and got an under-the-floor warning for four drills.
8. **`deck_swap` cannot edit a card's note.** Fixing a note means removing and re-adding the card, which writes two history entries that look like card changes.
9. **The template rule pulls two ways for this commander:** a pool that fills (default) and three value sources (8x8). The page resolves it with "or", but the Sorin and Grist examples read as if a full pool settles it.
10. **Profile target against bracket floor.** Drill 4 gives turn 8 as the Bracket 2 floor and the profile asks for 7-8. Nothing says what to record when the honest estimate is 9; the miss shows only in the profile checklist, not as a warning.
11. **"Opening hands with 2-5 lands: 80%. With fewer than 3 lands: 48%."** The two figures overlap and no threshold says whether 48% is a problem at 37 lands.
12. **"Pages that share wording with this commander"** returned combat-damage triggers and replacement ordering for Tetzin. Neither applies.
13. **`get_build_context` repeats whole pages.** The search drill came back in full at Drill 3 after I had fetched it, and the templates index at Drills 2 and 5.
14. **The wipe-answer reader misses delayed blinks.** Abuelo, Ancestral Echo saves one permanent from any wipe and is not listed, even under "limited answers".

## After the audit

The fresh-agent audit (`audit.md`) struck 4 claims and corrected 12. I re-checked its card facts before acting: the Urza's Saga ruling (2021-06-18) and Salvation Engine's text both read as the audit says. All 16 are recorded in the deck file with one re-pick decision each.

### Final deck

- **Structure:** Lands 37, Cheap double-faced artifacts 8, Flip targets 8, Re-entry 8, Mana advantage 7, Card advantage 8, Token payoffs 7, Interaction 10, Protection 6.
- **Signature enablers:** 26 cards fire the trigger alone (was 28; two double-faced rocks left). `deck_check` prints 35: the 26, plus 7 blinks, plus 2 cards that return a double-faced artifact to hand to be cast again.
- **Artifact cards in the 99:** 43, so about 82% of triggers from a full library find one.
- **Tutors:** none.
- **Mana rocks by the Drill 8 definition:** two, The Enigma Jewel and Cryptolith Fragment.
- **`deck_check`:** no errors, no warnings. The profile checklist still shows the win-turn target as missed (turn 9, untested).

### Swaps

| Out | In | Why |
|---|---|---|
| Urza's Saga | Mountain (third) | S1/S2. Chapter III finds only a card with actual mana cost {0} or {1}. In this deck that is Thraben Gargoyle alone, not the five cards I listed. A colorless land that sacrifices itself for one 2/2 defender was not worth it. The Mountain adds a red source and a basic type for the checklands. |
| Sunbird Standard | Salvation Engine | C5 and S3. Sunbird Effigy is at most 3/3 in three colors, and the Colossus must never flip it. Salvation Engine had been cut on a false reason ("Crew 6 before it does anything"): its +2/+2 for other artifact creatures needs no crew. As a Vehicle it survives the deck's own wipe. |
| Eye of Ojer Taq | Galadriel's Dismissal | S4. Protection was short by my choice, not for lack of cards. I re-ran the phasing search; kicked, Galadriel's Dismissal phases out every creature I control. Eye of Ojer Taq was a plain rock after one trigger, which the profile does not want. |

### Kept with a new reason

- **Unstable Glyphbridge** (C1 to C3). I had said Tetzin survives it as my pick. She does only when nothing raises her power above 2, and every anthem in the deck does, as does Sentinel Sarah Lyons, whose bonus the Glyphbridge itself switches on. Kept as a reset for when I am behind, when no anthem is likely to be out, and as a double-faced artifact. The card note, the Field Orders and the after-wipe plan now state the condition, and say each opponent keeps a small creature too.
- **The Mighty Thor, Chalice of Life, Counterspell, Abuelo** (C6, C7, C9, C11). Their slot reasons held; the overstated side claims were rewritten.

### Other changes

- After-wipe plan (C4): tokens leave nothing in the graveyard, so only destroyed artifact creature cards become craft material.
- Graveyard route (C10): now holds Elder Owyn Lyons and Buried Ruin only and is labelled "return to hand and cast again". Ratchet was double-counted; Academy Ruins makes nothing enter.
- Lands (C8): the claim that only the fastlands can enter tapped was wrong. The checklands enter tapped without a basic land type in play and the shocklands cost 2 life. The correction is in the structure reason.
- Template reason (S4): the line "sized to the cards that exist" is gone. It also now says craft fuel has no package of its own.
- Considered list: Salvation Engine removed (it is in the deck); Goblin Engineer's and Fomori Vault's reasons corrected; Urza's Saga, Sunbird Standard, Eye of Ojer Taq and three phasing cards from the second search added.
- Field Orders: added one-way flips (a back face that is not an artifact cannot be flipped back), the competition between craft costs, Dowsing Device's forced transform, Ratchet's limits, and a "Mana flips" line that says what the big mana pays for.
- Chalice of Death is described as a supplement, not a finish.

### Where I did not follow the audit

Nothing in the audit was wrong on the facts. Three places where I went a different way from what it suggested:

- **Matzalantli, the Great Door stays.** The audit calls it the weakest flip target, and I agree; the note now says so. It still fires Tetzin for 3 and loots artifacts into the graveyard every turn. It is the first card I would cut for a tested replacement.
- **The checklands stay.** The audit marks the mana profile "not confirmed" and points at tapped checklands. They are among the Consistency profile's own example lands in the mana-base page, so I kept them and recorded the limits for the player.
- **The win turn stays at 9, untested.** The audit says, fairly, that the number has nothing behind it. I cannot goldfish in this run, so the win plan now says it must be goldfished before it is relied on.

### New server faults

15. **`deck_swap` removal needs the full double-faced name.** `remove: ["Sunbird Standard"]` answered "Not in deck" while the same call's additions went through, leaving 102 cards. Adding by the short name works. I had to remove by "Sunbird Standard // Sunbird Effigy" in a second call.
16. **`deck_swap` does not merge a basic land.** Adding one Mountain to a deck with 2x Mountain made a second entry (the export printed "2x Mountain" and "1x Mountain"). Removing "Mountain" then removed the 2x entry, not one copy. It took three calls to reach one 3x entry.
17. **Removed cards skip the maybeboard unevenly.** Urza's Saga went to the maybeboard and appears in the export; Sunbird Standard and Eye of Ojer Taq did not, because they shared a call with note rewrites where I had turned the maybeboard off. The flag is per call, not per card.
18. **`deck_export` returns text and writes no file.** I wrote `tetzin.archidekt.txt` by copying its output.
19. **The wipe-answer reader does not see Galadriel's Dismissal** (kicked, it phases out every creature I control), though it reads Clever Concealment.
20. **`deck_check` still says "no tutors"** in the same words whether Urza's Saga is in the deck or not, so the line cannot be trusted either way.
21. **History entries cannot be corrected.** The struck claims S4 and C8 sit in history entries; the only fix is a newer entry that contradicts them.
