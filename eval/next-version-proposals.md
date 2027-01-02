# Proposals for the next rules version

A holding list of changes under discussion. Nothing here is in RULES.md, the
Field Manual or the server yet. When the player calls a new version, pick from
this list, make the changes together, bump the version, snapshot it, and test
it against the last version on a held-out commander (eval/README.md,
"Comparing rules versions").

Current version: 0.4.0 (eval/rules-snapshots/v0.4.0).

**0.4.0 rebase (2026-12-26).** The rules text went back to 0.1.1. Everything
below marked "adopted" in 0.3.0 is now off: it returns only behind a feature
switch that wins its own held-out test (eval/README.md, "Testing one
switch"). First up: `jobTest`.

**Status after 0.3.0 (2026-12-19).** Adopted: 2 (as the `mvSecondPass`
feature), 3, 4 (`landsMin` in the profile; the player's is 38), 5 (no change
needed), 7, 9 (coverage check), and from 1 the loop check and EDHREC safety
net. Moved to the deterministic track: 1 and 6. Still open: 8 (tool fixes), 11 (Interaction coverage, added 2026-12-20),
10, and the compound-query test (`compoundQueries` feature, off until a test
shows it does no harm).

## 1. Score cards with a script (moved)

Moved to [deterministic-spec.md](deterministic-spec.md), section A
(2026-12-19). 0.3.0 kept these pieces: the commander loop check, the EDHREC
safety net (`edhrecSafetyNet` feature, with section A's guardrails: never
lands, review only) and the mana-value bar.

## 2. Read pools by mana value, with a rising bar

The player builds by hand with searches sorted by mana value ascending, not
by EDHREC rank (2026-12-19), with a bar that rises with cost:
- 2 mana or less: effective cards; engines preferred.
- 3 mana: highly efficient or an engine (Black Market Connections {2}{B}: a
  Treasure, card or body every turn; Dying to Serve {2}{B}: a Zombie per
  discard, once a turn).
- 4 or more: directly drives the win or a big swing (Feast of Sanity {3}{B}:
  every discard becomes damage and life).

Since builders read only a slice of each pool (section 1), the sort order
decides the slice: EDHREC order shows popular cards first whatever they cost;
mana value order makes expensive cards earn their way in.

Dina evidence (2026-12-19): the judge's ranking follows the count of nonland
cards at 4+ mana exactly: 011a 12 (1st), 022a 16 (2nd), 011b 17 (3rd), 022b 20
(4th); mean nonland mana value 2.79, 2.81, 2.89, 2.97. Four decks, one judge.

The bar is usually met through synergy (player, 2026-12-19): high-cost cards
the player runs turn up in narrow synergy queries (Feast of Sanity lands in
discard plus drain). So the funnel can check the bar: the more a card costs,
the narrower the funnel level it must survive.
- 2 mana or less: any level, including the bare package query.
- 3 mana: at least one synergy point, or an engine.
- 4 or more: a level with two or more synergy points, or a named win or swing.
The job test still applies on top.

**Safeguard: key high-cost cards (player, 2026-12-19).** The depth rule alone
would cut Exquisite Blood ({4}{B}: "Whenever an opponent loses life, you gain
that much life."): against dina-022a's four synergy points it matches only one
(`otag:repeatable-lifegain`, probed 2026-12-19), yet at Bracket 3 it is the
deck's best card. Two checks, both run before the bar:
1. Commander loop check, from the commander's own text: its output (Dina:
   each opponent loses life) and its input (you gain life). A card that
   triggers on the output and produces the input closes a loop with the
   commander (Exquisite Blood, Bloodthirsty Conqueror). It skips the bar and
   goes to review at any cost: at Bracket 2 a two-card loop with the commander
   is excluded and named to the player; at Bracket 3 it is a key card.
2. EDHREC synergy: a card above a synergy threshold (0.3 to start) that fails
   the bar is shown for review, never added automatically. Exquisite Blood:
   synergy 0.37, in 40% of 9,846 Dina decks, level with Sanguine Bond.

   Dina trial of the net (2026-12-19): 14 nonland cards at 4+ mana have
   synergy 0.20 or more. Seven were run by at least one build (Sanguine Bond,
   Moldervine Reclamation and Enduring Tenacity by all four). Two are the
   Bracket 2 loops every builder rightly excluded (Exquisite Blood,
   Bloodthirsty Conqueror): the net flags them for review, as it should. Five
   no build ran, four worth review:
   - Revenge of Ravens ({3}{B}): each creature attacking you drains its
     controller 1 and gains you 1, so every attack fires Dina. A punisher,
     not a deterrent (Pillowfort rule), but a life-gain source here.
   - Well of Lost Dreams ({4}): pay up to the life gained, draw that many.
   - Aetherflux Reservoir ({4}): gains life on every spell (each fires Dina)
     and pays 50 life for 50 damage.
   - Gray Merchant of Asphodel ({3}{B}{B}): one-shot drain by devotion to
     black, smaller in two colors.

Proposal: the funnel script lists each level by mana value ascending; the job
test applies the bar (a 4+ card must name the win or swing it drives); add the
bar to the player's profile as a curve requirement, and decide whether the
default profile gets a milder version.

## 3. Color-keyed cost reducers belong in mono-color decks

Player observation (2026-12-19): reducers keyed to one color are better in
mono-color decks than in multicolor ones. Nashi build B (Dimir) ran both:
Sapphire Medallion ("Blue spells you cast cost {1} less") discounts 27 of its
63 nonland spells (43%), Jet Medallion 28 (44%). In a mono-color deck the
same card discounts nearly every colored spell, about twice the value. The
blind Nashi judge had already suggested cutting both from B.

Proposal: in Mana Advantage, value a color-keyed reducer by the share of the
deck's nonland spells it discounts (gold spells count for each of their
colors). In two or more colors, prefer reducers keyed to what the deck is
built around (a card type or theme, such as enchantment or legendary spells
for Nashi) over one color.

Nashi example (player, 2026-12-19): Cloud Key ({3}: choose artifact,
creature, enchantment, instant or sorcery; spells of that type cost {1} less)
naming enchantment discounts 34 of build B's 63 nonland spells (54%) and 41 of
62 in the player's deck (66%), against 43-44% for either Medallion. It costs
one more mana, and Nashi can't take it (an artifact, not legendary), the same
as the Medallions. The share is a property of the deck, not the card: the
denser the theme, the better a type-keyed reducer gets, so `deck_check` should
compute it per deck (count by front face; type line of each spell).

**Threshold against a rock (player, 2026-12-19): reducers beat rocks only with
an extreme concentration of one type or color.** A rock adds 1 mana every
turn and pays for anything, activated abilities included (Unfulfilled
Desires' {1} loot, Dina's {1} sacrifice). A reducer saves 1 per qualifying
spell: more than a rock on a turn with two, nothing on a turn with none, and
never on abilities. At about 1.5 spells cast a turn mid-game, it needs about
two-thirds of the deck's spells to qualify just to break even, more to make up
for abilities. Measured: Medallions in Nashi B 43-44% (short), Cloud Key on
enchantment 54% in B (short) and 66% in the player's deck (about even). A
no-rocks profile makes reducers look like the natural substitute; this
threshold keeps them from getting in on that alone. Proposal: `deck_check`
flags a reducer whose share is under two-thirds, and the builder records why
it beats a non-rock mana source (a mana creature, Treasure maker, ritual).

## 4. Minimum 38 lands as a profile preference

Player (2026-12-19): "I almost never go less than 38", especially with the
no-rocks preference. The builds went lower: Nashi build B 36 (the player
stalled on lands in both logged games), all four Dina builds 37. The rules
steer there: templates/index.md gives "37 lands and 7-8 mana for a 2-drop
commander", and the mana base drill sets the count "from the curve and ramp,
not from habit". Under a no-rocks profile the ramp term shrinks, so the count
should rise.

Proposal: a land minimum in the player profile (personal profile: 38), read
by `deck_check` as a requirement; the mana base drill's curve calculation can
raise the count but not go below the profile's minimum. The default profile
keeps the drill's own count.

Related evidence: with no rocks, the player's Nashi games with Black Market
Connections (a Treasure each turn by choice) and Currency Converter (a
Treasure when an exiled land returns) "almost always had treasures available
for extra mana". That supports 0.2.0's rule to fill Mana Advantage from
Treasure makers and other non-rock sources.

## 5. Rock rule check (2026-12-19, settled)

Asked whether the no-rocks preference fits these decks: it does. Golgari has
155 mana creatures at 2 mana or less (1-mana elves that double as Dina's
fodder). Dimir's unrestricted mana creatures are mostly 2-mana artifact
creatures, but Nashi's 2-mana slot is full of engine pieces instead (free tap
looters Vohar, Kitsa, Rona; uncapped outlets Psychic Frog, Compulsion,
Scuttletide, Zombie Infestation), which the rule prefers over a rock. No change.

## 6. Weighted synergy points (moved)

Moved to [deterministic-spec.md](deterministic-spec.md), section B.

## 7. Deterrents: attack caps only matter against wide boards

Player feedback (Nashi round 3 game): Crawlspace is not a card unless someone
goes wide. Caps ("no more than two creatures can attack") deter only go-wide
decks; taxes and stops deter everyone. Proposal: rank caps below taxes and
stops in the Pillowfort package unless the pod is known to go wide.

## 8. Tool fixes owed

- ~~`deck_check` signature chance counts holding an enabler, not using it in
  time.~~ Fixed in 0.3.1 (2026-12-26): solo enablers count only if they can be
  paid for by the signature turn with one land a turn and the commander cast on
  curve (cast cost, plus equip cost on that turn); the rest are listed as not
  counted. Extra-combat cards without haste are flagged as repeaters. Checked
  against the Krenko audits (all four agree) and both Nashi lists. Known gap:
  lands are not cost-checked, so a land enabler with an activation cost
  (Hanweir Battlements) still counts.
- `deck_check` wipe-answer reader also misses Mithril Coat, Goblin Chirurgeon
  (regeneration) and Talon Gates (Krenko test, 2026-12-26).
- `deck_export` writes no file (all four Krenko builders); `deck_swap` can't
  edit a card note.
- `deck_check` wipe-answer reader misses Vanishing, Talon Gates of Madara
  (phasing), Feign Death and Malakir Rebirth (die and return), and calls U.S.S.
  Defiant limited.
- `deck_check` per-package chances count cards borrowed from other packages,
  which inflates them mid-build.
- `considered` treats every entry as a cut, so it can't hold the reason for a
  kept low-tier pick (two Dina builders worked around it).
- ~~`deck_swap`: duplicates entries (basic land qty, re-adds); can't edit a card
  note or a card's `also` packages.~~ Fixed in 0.4.4: adding a card already
  in the deck moves it and updates its note and `also`; adding with qty
  raises the count; front-face names match double-faced cards.
- `deck_export` returns text without writing the file (two Dina builders).
- Sivitri, Dragon Master flagged as a tutor though it finds only Dragons.
- `-t:land` drops spells whose back face is a land (Arguel's Blood Fast).
- `package_tiers` scored Vow of Torment as "Gives evasion" (it gives menace to
  an opponent's creature).
- `card_lookup` shows Game Changer status only when true.
- Smoke check for `deck_check` synergy scores on a full deck.
- Multi-card board loops are "check by hand" in `deck_check`, and a 0.2.2
  builder missed one: Dina + Pitiless Plunderer + Peregrin Took + Cauldron
  Familiar (each sacrifice makes a Treasure for the next {1} and a Food to
  return Familiar; dina-022b audit, card text verified 2026-12-19). Proposal:
  flag recursion that a death trigger pays for (a creature returned by a
  token or resource that a death or token creation makes).

## 9. Harvest an otag's wordings to find untagged cards

The player's method from building by hand (2026-12-19): search an otag, note
every oracle wording that makes it up, then query those wordings with `o:` to
find cards the tag misses. 0.2.2 leans on otags with `o:` only as a fallback;
0.1.1 leaned on `o:` alone. This uses each to check the other.

**Trial (Dina, 2026-12-19).** `otag:repeatable-lifegain` (probed: returns
Essence Warden) holds 655 Golgari cards, the same pool the builders searched.
A script pulled every tagged card and counted the trigger wordings before a
life gain ("whenever this creature attacks" 10, "at the beginning of your
upkeep" 8, "at the beginning of your end step" 8, "whenever a creature you
control dies" 5, and so on). The wordings as one `o:` query, minus the otag,
returned 24 cards. Most are rightly untagged one-shots, but three gain life on
every creature death for a turn and none of the four Dina builds ran or
considered them:
- Death Frenzy ({3}{B}{G}): all creatures -2/-2; whenever a creature dies this
  turn, you gain 1 life. Dina (1/3) survives it, and each death drains each
  opponent 1.
- Ruinous Waterbending ({1}{B}{B}): -2/-2 to all; with waterbend paid, the
  same per-death gain.
- Root Manipulation ({3}{B}{G}): your creatures gain "whenever this creature
  attacks, you gain 1 life" for the turn.

Query used: `id<=BG f:commander -is:gamechanger (o:whenever or o:"at the
beginning") (o:/you gain (\d+|x|that much|one|two|three) life/ or o:"gain life
equal") -otag:repeatable-lifegain`.

**Proposal.**
1. Probe the otag against a flagbearer (as now).
2. Harvest: pull every tagged card in the deck's colors and list the wording
   permutations (trigger head plus effect). A script can do this; the trial
   script is `eval/tools/otag-harvest.py` (usage: `python -I
   otag-harvest.py "<base query>" <otag> out.json`) and would move into the
   server as a tool.
3. Run the wordings as `o:` minus the otag and read the untagged results.
4. The package query becomes the otag OR the wordings worth keeping.

**Payoff side (same day).** `otag:lifegain-matters` (parent of
`lifegain-to-damage`, which holds Marauding Blight-Priest) has 102 Golgari
cards. Its condition wordings: "whenever you gain life" 37, "if you gained
life this turn" 20, "if you would gain life" 4, "whenever you gain life for
the first time each turn" 3, "as long as you gained life this turn" 3, "if
you gained N or more life this turn" 2, plus singles ("during your turn",
"gained or lost life"). Searched as `o:` minus the tag, they return only 2
cards (Pest Rescuer, Needlebite Trap): this tag is near-complete. The harvest's
yield depends on the tag; it is cheap enough to run on every package query
as a coverage check, and the wording counts show which conditions dominate
(unconditional "whenever" over "if you gained life this turn"). Script:
`eval/tools/otag-harvest-payoffs.py`.

Lifelink grants are a second wording the trial didn't cover (damage, not
"gain life" text); harvest those from their own tag.

## 11. Interaction must cover each permanent type

**Problem (real table, 2026-12-20).** Both Nashi decks met opposing
enchantments (Gossamer Chains, With Great Power... on an indestructible
creature) with almost nothing to remove them: the player's deck had In Bolas's
Clutches (6 mana) and Otawara's bounce; build B had Feed the Swarm and Otawara.
Blue-black's flexible answers exist (Withering Torment, Feed the Swarm, Into
the Roil, Ashiok, Nightmare Muse), so this was a building miss, not a color
limit.

**Why each build missed them.**
- Player's deck (0.1.x): the Interaction query was "removal *on*
  enchantments" (`t:enchantment otag:removal`), a Nashi synergy filter on the
  card's own type. Enchantment-type removal in blue-black is almost all
  creature-only (Auras, Oubliette), so the filter that made the cards takeable
  also removed every answer *to* enchantments. Withering Torment was never in a
  pool. The builder knew (In Bolas's Clutches note: "the one lasting answer to an
  artifact or enchantment") but nothing asked it to fix that.
- Build B (0.2.0): the pool included `otag:removal-enchantment`, and Withering
  Torment and Feed the Swarm were in it. Synergy scoring then ranked
  creature-only enchantment removal (Bind the Monster, Imprisoned in the Moon,
  Sinister Concoction: 2 points each) above flexible instants (Withering
  Torment: 1 point). Feed the Swarm made it in on its own note.
- Both: the rules count Interaction slots and the chance of drawing one by
  turn 7. Nothing asks what the package can answer. Protection already has the
  matching check ("choose protection by wipe type"); Interaction has none.
  The general lesson: a synergy filter applied to a support package can silently
  remove a whole job from it.

**Proposal.** After filling Interaction, list how many cards answer each
permanent type an opponent can win with (creature, artifact, enchantment,
planeswalker) and how many stop a spell (counters). Flag any type with fewer
than 2 answers and record the reason or the fix. Synergy filters on a support
package are a preference, never a filter: always read the unfiltered pool for
the types the filtered one misses. `deck_check` could print the counts from
card text, the way it already reads wipe answers.

**Applied by hand (2026-12-20).** Player's deck: Withering Torment and Feed the
Swarm for Witness Protection and Nowhere to Run. Build B: Withering Torment for
Infernal Grasp.

## 10. Open questions

- How many judgment inputs can be standardized before the script (a library of
  synergy-point filters by archetype, such as life gain, sacrifice, discard)?
- Should the speed tiebreak be computed by the script or left to the builder?
  Reading speed from text is hard (activated abilities, flash, Sagas).

## 12. Signature target for commanders whose trigger works alone (2026-12-26)

Krenko attacks and triggers by himself from turn 4 every game, so the 80% by
turn 3 target measures only early haste: the 0.4.0 Krenko builders reported
19% and 35% (audited 10% and 28%) for decks the judge ranked 1st and 3rd.
Proposal: when the commander fires its own signature with no enabler, the
default byTurn is the turn after it is cast, and haste sources are counted as
"earlier" routes, not as the target. Tool fix (section 8): deck_check counted
Battle Cry Goblin as a turn-3 enabler; activated haste costs mana on top of
the commander (same gap as Hanweir Battlements).

## 13. Findings from the Sythis job-test run (2026-12-26)

- Tool fix: raise deck_check's self-shroud flag (Greater Auramancy, Sterling
  Grove with the deck's own targeted cards) from info to warning. Three of
  four builders kept the conflict; audits and the judge marked it down.
- Fixed in 0.4.1 (player ruling): a tutor for one card type is thematic
  when that type is at least half the deck's nonland cards (Sterling Grove
  in an enchantment deck). Any-card tutors and two-type tutors (Demonic,
  Enlightened, Mystical) stay generic.
- Drill text: "Sol Ring gets the commander out a turn early" is false for a
  commander with only colored pips (three of four Sythis builders wrote it).
- Signature byTurn default: see section 12; every Sythis builder moved it.

## 14. Checker gaps from the jobTest stress builds (2026-12-26)

- ~~Signature count for discard-triggered commanders: deck_check drops
  madness cards whose cast cost is over the turn, but Anje fires when the
  card is discarded, not cast.~~ Fixed in 0.4.2 (`signature.fromHand`,
  auto for "whenever you discard / cycle").
- ~~Repeatable mana loops are not checked.~~ Fixed in 0.4.2: deck_check
  warns when a recursion creature, a spell that bounces it and untaps lands,
  and boosters or reducers break even. 0.4.4 adds spell copiers (Primal
  Wellspring), a copied or recast High Tide (Narset's Reversal, Mission
  Briefing) and flicker loops (Peregrine Drake, Ghostly Flicker). Not
  covered: loops that make no mana, and loops through other untappers
  (Deadeye Navigator, Cloud of Faeries).
- Wipe readers miss Talon Gates of Madara (phasing from hand), Mithril Coat
  and Darksteel Plate (indestructible), The Moment and March of Swirling
  Mist (phasing). Extends the section 8 item.
- Cool but Rude reads as a generic tutor by its level 3; a Class level the
  deck never takes should not count. Decide how a level-gated tutor reads.

## 15. Findings from the player's combined Anje list (2026-12-30)

Source: the player's combined list from E-H (`mcp/judge-combined-2026-12-28/`,
`missed-cards.md`). Not yet tested.

1. **The missed cards are mostly hand-positive.** Many of the 26 cards no
   build ran (Misty Knight, Hero for Hire; Change of Fortune; Wheel of
   Misfortune; Typhoid Mary, Fractured; Naktamun Lorespinner; Shadow of the
   Grave) take the hand positive. That was the builds' biggest defect: a
   discard deck runs out of cards. Proposal: when the plan spends cards
   (discard, sacrifice, storm), card advantage searches look first for
   cards that net cards, and the build records how many it has.
   The same defect shows in other slots: builds picked removal and other
   cards whose discard is a cost that draws nothing back (Lightning Axe
   style), so each one shrinks the hand. In a discard deck the discard
   triggers payoffs, but the hand is still one card down. Proposal: judge
   each card by its net exchange, not its hand count alone. Count every
   card it spends (itself plus any discard) against everything it gains
   (cards drawn, opponents' cards it removes, permanents it leaves). A
   discard cost is fine when the gain is big: "discard a card, wipe the
   opponents' board" beats "discard a card, draw a card, kill one
   creature" (player, 2026-12-30). A discard cost that buys a one-for-one
   is the trap.
2. **On-theme isn't enough: compare against what the same mana buys.**
   Builds ran synergy cards that were good years ago, like Blazing
   Rootwalla (madness, but a 1/1 with firebreathing for 1). For 1 mana the
   deck could cast Currency Converter or pay to drain for 2 with Faith of
   the Devoted. Proposal: before a synergy card is kept, name the best
   alternative at the same mana value doing the deck's job; keep the
   synergy card only if it beats that alternative, not just because it
   matches the theme. This is the player's mana-value-ascending habit
   (section 2) applied to every theme card.

## 16. Resilience readers count protection only (2027-01-01)

`deck_check`'s wipe-answer reader (`wipeAnswers` in check.ts) counts only
deck-wide protection: phasing, counterspells and mass indestructible. It
reported "none" for every wipe type on the player's combined Anje list, which
the player scores resilience 3. Single-creature saves (Fake Your Own Death,
Darksteel Plate, The Moment) aren't counted, by design, and rebuilding isn't
read at all: recursion, a cheap or hasty commander, die-and-return creatures
(Ojer Axonil), and several cards doing the same job. The player's definition
(2026-12-31): protection and redundancy/rebuild count equally; protection
weighs more only when a piece can't be replaced. Proposal: add a rebuild
line next to the wipe-answer line (recursion pieces, commander cost and
haste, die-and-return permanents) and soften the "No answer to ... wipes"
warnings when the rebuild side is strong. Not a rules change until the v3
judge run (judge-combined-2026-12-28/plan-v3.md) says whether the rubric
change helps.
