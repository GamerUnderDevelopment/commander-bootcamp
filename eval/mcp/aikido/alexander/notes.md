# Alexander, Ship's Fool: aikido build notes (MCP agent, 2026-12-13)

Deck file: `alexander.deck.json`. Sheet: `alexander.html`. Drills 1-7 done by this agent; Drill 8 audit by a fresh agent (`audit.md`), and its fixes are in "After the audit" at the end.

## Commander check (Drill 1)

`card_lookup`: {3}{R}{W} 3/5, vigilance, haste. "{T}: Each player reveals the top card of their library, then draws a card. Alexander deals X damage to a random opponent, where X is the greatest mana value among cards revealed this way." Not a Game Changer (confirmed with `!"Alexander, Ship's Fool" -is:gamechanger f:commander`). Rulings: the revealed card is normally the card drawn; {X} counts as 0.

The player's description holds: the tap has no timing restriction, so it works at instant speed, and every player draws. One addition: X counts every player's revealed card, ours included, and the target is random, so we control the size of the hit, never who takes it.

## Decisions

- **Bracket 2, consistency mana profile, Archidekt export** from the profile. The player wrote "all other decisions are yours", so I made the win plan and template calls myself and did not stop for sign-off. The alternatives are on record in the deck file.
- **Value sources (Drill 2):** two halves of one ability, 0% overlap between their queries.
  1. Damage half: needs re-stackers (put a known card from hand on top) and payloads (high-mana-value cards).
  2. Draw half: needs payoffs for opponents' draws, especially off-turn and second-card-in-a-turn draws.
- **Engine:** no Field Manual page fits. I called it stacked-top burn: one hit per activation, sized by the stacked card. It grows linearly with extra activations and amplifiers.
- **Template: 8x8, ten packages, 37 lands.** I chose it over the default because there are two value sources and the player asked for four aikido attributes that need their own cards. Sizes: Re-stackers 8, Payloads 8, Extra activations 6, Amplifiers 3, Draw payoffs 7, Pillowfort 8, Retaliation 6, Interaction 7, Protection 4, Mana 5. Each size has a reason in `packageWhy`. I went to 37 lands instead of 38 because Alexander and the draw payoffs supply extra draws and most payloads are held in hand, not cast.
- **Lands:** 15 nonbasic plus 13 Plains and 9 Mountain. White is about 64% of the colored pips.
  - No fetch lands: their shuffle scrambles a stacked card (Standing Orders 4.8), and with only two typed duals they would fix little.
  - Three utility lands: Hall of Heliod's Generosity (re-stacker), Mikokoro (table draw), Reliquary Tower.

## Signature ability and its chance

- **Defined as:** Alexander's tap with a stacked payload. A re-stacker puts a 6+ mana-value card from hand on top, and then Alexander reveals it.
- **Recorded as a two-part route:**
  - Re-stackers that work from hand (6): Penance, Hidden Retreat, Scroll Rack, Leashling, Brainstone, Conch Horn. These are all such cards in RW; Conch Horn replaced Palantir of Orthanc to raise the count.
  - Payloads of 6+ (11): Draco 16; Blazing Archon, Searing Wind, Gallifrey Falls // No More and Blasphemous Act 9; City on Fire 8; Approach and Gisela 7; Fiery Emancipation, Leashling and Archon of Coronation 6.
- **Chance:** `deck_check` gives **42% by turn 5**, under the 80% target. This is the limit of the color pair: RW has no more hand-to-top cards.
- **Repeatable enablers:** Penance, Hidden Retreat and Scroll Rack. Once one lands, the same payload goes back on top for every activation, because you draw the card you stacked.
- **Conditional, not counted:** Reinforcements (creature payload in our graveyard), Hall of Heliod's Generosity (enchantment payload in our graveyard), Sensei's Divining Top (reorders the top three only).
- **Without a re-stacker,** Alexander still fires every turn unstacked. X is the highest of four revealed cards, and this deck's eleven 6+ cards raise our share of that.

## The four aikido attributes, in red-white

1. **Non-threatening presence.**
   - Alexander is a 3/5 that never attacks and gives everyone a card. The deck holds its payloads in hand instead of casting them.
   - Few big creatures come down early: the early plays are Ghostly Prison, Penance, Tataru Taru and Knight of the White Orchid.
   - One deterrent and one engine is the shape the intel page describes.
2. **Disincentive to attack.**
   - Attack taxes: Ghostly Prison, Norn's Annex, Archangel of Tithes, Baird, Windborn Muse, Sphere of Safety.
   - Basilisk Collar on Alexander makes him a deathtouch vigilance blocker.
   - Archon of Coronation: while we are the monarch, damage doesn't make us lose life.
   - Also deterring: Blazing Archon (creatures can't attack you), Gisela (halves damage to us), Trouble in Pairs (draws when someone attacks us with two or more).
3. **Retaliation.**
   - Instants: Deflecting Palm, Comeuppance.
   - Blockers that redirect damage: Brash Taunter, Boros Reckoner.
   - Elesh Norn: the attacker loses 2 unless they pay {1}.
   - Court of Ire deals 7 each upkeep while we are the monarch.
   - Irencrag Pyromancer: 3 to any target.
   - Penance prevents one red or black hit each time it re-stacks.
4. **A reason to keep me around.**
   - Every Alexander activation draws each player a card.
   - Mikokoro: {2}, each player draws.
   - Gleaming Splendor: {2}{W}, two target players each draw (a deal you can offer).
   - Your Temple Is Under Attack: deal mode, you and an opponent each draw two.
   - Tataru Taru's entry offers an opponent a card.

## Win plan and the honest turn

- **Primary:** stacked hits from behind the fort.
  - Extra activations: Drumbellower gives one per opponent turn; Thousand-Year Elixir, Magewright's Stone, Illusionist's Bracers, Village Bell-Ringer and Reveille Squad also add hits.
  - Amplifiers: Torbran +2, Twinflame Tyrant and Gisela double, Fiery Emancipation and City on Fire triple.
- **Backup:** Approach of the Second Sun (Alexander's draws dig to the second cast), Court of Ire, and the draw punishers (Razorkin Needlehead, Scrawling Crawler).
- **After our own wipe** (Blasphemous Act; Gallifrey Falls kills small creatures): Approach, Court of Ire, Penance and Scroll Rack survive. Alexander comes back with haste.
- **Win turn: 12 (untested).**
  - How I got it: Alexander lands on turn 5. Before a re-stacker arrives, unstacked hits average about 5. Once stacking starts (42% of games by turn 5, more each turn after), hits are 9-16, one a round without Drumbellower.
  - Adding Court of Ire, Razorkin and retaliation, that is roughly 20 damage a round to a random target from about turn 7. Killing three players at 40 life takes until about turn 12.
  - Random targeting wastes some damage on overkill. Opponents hitting each other will shorten real games.
  - It is a hand estimate with no goldfish behind it.
- **Profile target of turn 7-8:** missed, and the player explicitly accepted a slower deliberate win. Smallest change toward turn 10 (estimate): swap Reinforcements and Brash Taunter for Marvin, Murderous Mimic and Ro Laren. Turn 7-8 isn't reachable without leaving the aikido shell.

## Bracket 2 checks

- No Game Changers: every query used `-is:gamechanger`, and `deck_check` flagged none.
- No tutors: Knight of the White Orchid, Loyal Warhound, Archaeomancer's Map and Solemn Simulacrum fetch lands only.
- No land destruction and no extra turns.
- Repercussion left out: with Blasphemous Act it is the two-card table kill the intel page names.
- Suspicious pairs checked by hand, none loops:
  - Alexander with Illusionist's Bracers, Thousand-Year Elixir, Magewright's Stone or Village Bell-Ringer: each untaps or copies once per mana or per card.
  - Penance with Draco: the stacking costs nothing, but each hit needs a fresh untap.

## Server faults and Drill ambiguities (what I did instead)

1. **`card_lookup` never prints Game Changer status**, though its description says it does. I confirmed with `-is:gamechanger` searches: every pool query had it, and the commander was probed separately.
2. **`deck_check` lists Elesh Norn // The Argent Etchings among "the deck's own wipes".** That comes from the back face's chapter III, but the deck never transforms her (it would need three creatures sacrificed). I kept the card with a note saying never to transform her and left the false positive in place.
3. **Package chances were computed on the partial deck size mid-build.** After 33 cards they printed 100% for 8-card packages. I wrote the `packageWhy` numbers only after the deck reached 100 and used `deck_check`'s final figures.
4. **`deck_swap` can't edit a card's note in place.** I removed and re-added Clever Concealment to fix a muddled note, which leaves an extra swap entry in the history.
5. **Drill ambiguity: the signature model assumes a trigger the opponent enables.** Alexander's ability is an activated ability he fires alone every turn, so "enablers that fire it alone" was empty by definition. I redefined the signature as the stacked version and recorded it as a two-part route plus conditionals. The 42% figure measures stacking, not activation.
6. **Drill ambiguity: Drills 4 and 5 say to stop for sign-off,** but the player wrote "All other decisions are yours". I decided both, recorded alternatives (retaliation drain, big-flier finish) under `winAlternates`, and said so here.
7. **Profile vs. task conflict:** the profile targets turn 7-8, but the task explicitly allows a slower deliberate win. The task outranks the profile (Standing Orders 2). `deck_check` still marks the target MISSED. I named the smallest change rather than rounding down.
8. **Drill 6, "Only list cards you actually looked up":** the considered-and-cut entries were read from `scryfall_search` results, which include full oracle text, not each from `card_lookup`. Cards I never saw in a result are not listed.
9. **Opening-hand land odds:** `deck_check` reports 48% of hands with fewer than 3 lands at 37 lands. I kept 37 because of the extra draws, but the auditor should weigh it; 38 lands (cut Reinforcements) is the fallback.
10. **Penance has no official rulings.** All claims about it rest on its oracle text only: the cost is a card from hand to the top of the library, and the prevention applies to a red or black source of your choice.

## After the audit (Drill 8, 2026-12-13)

The fresh auditor's report is `audit.md`: 3 claims struck, 12 corrected. Every struck or corrected claim was fixed in the deck file. Where this file says otherwise above, this section wins: the sections above record the pre-audit state.

### Swaps (deck_swap; the cut cards go to the maybeboard)

- **Hidden Retreat out, Marvin, Murderous Mimic in.** Its ruling says it targets only instant or sorcery spells, so it can't prevent Alexander's ability damage and can't re-stack for him. Marvin copies Alexander's activated ability, so he is a second tapper.
- **Reveille Squad out, Brave the Sands in.** The Squad untaps only when an opponent chooses to attack us, which this fort discourages. Brave the Sands gives vigilance and an extra block, so Alexander can block more than one attacker.
- **Boros Reckoner out, Michiko Konda in.** `card_rulings` confirms the loop: the Reckoner triggers even on lethal damage, and "any target" includes itself. With City on Fire or Fiery Emancipation plus an indestructible effect (Flawless Maneuver), the damage grows without bound, which is not Bracket 2. Michiko keeps a retaliation slot without the loop.

### Notes rewritten (removed and re-added; deck_swap can't edit a note)

- **Penance:** re-stacks before every activation.
- **Leashling:** refiled as a payload only, because it was counted twice. It is a conditional re-stacker: it must be cast first and leaves the battlefield when it re-stacks.
- **Trouble in Pairs:** now in draw payoffs only, not also pillowfort. It punishes but does not prevent attacks.
- **Tataru Taru:** opponents may decline the card, so it is a side enabler.
- **Sphere of Safety:** the tax counts our enchantments; the note now names them.
- **Approach of the Second Sun:** only unstacked activations dig toward the second cast. Re-stacking draws the stacked card back, and Brainstone, Conch Horn, Reinforcements and Hall push Approach deeper.
- **Court of Ire:** moved from Retaliation to a 1-card Backup clock package. It is an upkeep clock, not retaliation.
- **Chaos Warp:** never aim it at our own permanent.

### Structure

| Package | Before | After |
|---|---|---|
| Re-stackers | 8 | 6 |
| Payloads | 8 | 9 |
| Pillowfort | 8 | 9 |
| Retaliation | 6 | 5 |
| Backup clock | none | 1 |

Lands stay at 37.

### Signature chance

**42% became 31% by turn 5.** The unconditional hand-to-top re-stackers are now 4: Penance, Scroll Rack, Brainstone and Conch Horn. Payloads of mana value 6 or more are 11.

Conditional enablers are listed but not counted: Leashling, Reinforcements, Hall of Heliod's Generosity and Sensei's Divining Top.

Repeatable enablers:
- Penance, for every activation.
- Scroll Rack, once per untap. With Drumbellower's extra activations, only Penance keeps up.

### Win turn: 12 became 14 (untested)

The arithmetic assumes 120 opponent life and one random opponent per hit.

1. **Unstacked phase:** Alexander lands on turn 5 and hits unstacked for about 5. That is about 15 damage by turn 7.
2. **Stacked phase:** the stacked route is assembled in about half of games by turn 8, at a typical payload of 9. One hit a round would need about 15 rounds, which is far too slow.
3. **With an extra-activation card:** 61% of games see one by turn 7. That is about 23 damage a round from turn 9, which reaches 120 at about turn 13.
4. **Overkill:** random targeting wastes damage on players who are already low, which adds about a turn. That gives turn 14.

Range:
- With Drumbellower or a doubler: turn 11-12.
- With neither: turn 17 or later.
- Court of Ire (7 a turn while we are the monarch, to a chosen target) closes out the player the random hits left low.

Torbran's ordering ruling: with a doubler, the damaged opponent chooses the order the replacements apply, so a hit is 2X+2, not 2(X+2).

**Smallest change for the player to choose:** Ro Laren and Angrath's Marauders in, Reinforcements and Sensei's Divining Top out. That moves the deck toward turn 12. It is not applied; it's the player's call.

### Records

- **claimsAudit:** recorded with `deck_plan`. The profile checklist marks the turn 7-8 target missed with the smallest change named. Everything else is met: mana rocks, tutors, land destruction, mana profile and export.
- **deck_check:** no errors and no warnings. The INFO notes are:
  - 48% of opening hands have fewer than 3 lands.
  - Elesh Norn's back face is listed as an own wipe; this is fault 2 above.
  - No goldfish game is logged yet.
- **Files:**
  - `alexander.html` was re-rendered.
  - `alexander.archidekt.txt` was written by hand from `deck_export`'s archidekt output.

### Faults found in this pass

11. **deck_export only returns text; it doesn't write a file.** I wrote `alexander.archidekt.txt` myself.
12. **My Drill 1-7 build counted Leashling as both a re-stacker and a payload.** Nothing in `deck_check` caught it. The auditor did. The signature route now lists it as a payload only.
