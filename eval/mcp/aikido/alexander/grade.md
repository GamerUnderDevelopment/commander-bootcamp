# Blind grade: Alexander, Ship's Fool: Aikido (Bracket 2)

Grader: a fresh agent that did not build or audit the deck. Date: 2026-12-13.
Read: `eval/README.md` (rubric), `alexander.deck.json`, `audit.md`. Verified with `deck_check`,
`card_lookup` (66 cards: every nonland and the utility lands), `scryfall_search` (Game Changer probe)
and `manual_page intel/aikido`.

## Rubric

| Area | Max | Score | Reason |
|---|---|---|---|
| Legal | 10 | 10 | `deck_check`: 100/100, RW identity, singleton, no legality errors. |
| Bracket | 10 | 10 | No Game Changers (probe of 40 names returned none), no tutors (land fetches only), no extra turns, no MLD; no loop found (see below); the 3-card Blasphemous Act + Brash Taunter burst is disclosed to the table. |
| Engine shape | 15 | 15 | Named correctly as linear stacked-top burn: one hit per activation, sized by the stacked card, scaled by extra activations and amplifiers, not compounding. Two value sources (damage half, draw half) identified. |
| Synergy points | 5 | 5 | Five defensible points (stack-then-tap, draw back the stacked card, off-turn draw payoffs, vigilance + instant-speed tap + Drumbellower, fort steers attacks away). No reference list exists for this commander. |
| Role coverage | 15 | 12 | Extra activations (6), amplifiers (5 effective), draw payoffs (9), fort (9), protection for Alexander all filled. Re-stackers, the limiting role, are thin: only 4 unconditional hand-to-top cards (61% by turn 7 counting 6; 31% signature by turn 5). |
| Wipe-type coverage | 5 | 5 | Destroy (Flawless Maneuver, Your Temple), exile / -X/-X / sacrifice / damage (Clever Concealment, No More), targeted (Swiftfoot Boots); gaps (counterspells, bounce) named. |
| Win plan | 10 | 9 | Named win, two backups (Court of Ire, Approach), pieces all in the deck, turn 14 stated and labeled untested, after any bracket floor. -1: the round-damage arithmetic is loose (see request fit). |
| Search discipline | 5 | 5 | 17 saved, rerunnable queries with counts and dates; otag probes with exemplars (repeatable-scry, pillowfort, removal, phasing, ramp); 61 considered-and-cut with reasons. |
| Does the thing | 10 | 8 | Signature 31% by turn 5 (under 80%), but Penance is a named repeatable enabler on record, and Alexander fires unstacked regardless. Anti-synergy noted (shufflers, Chaos Warp, Top's {T}, Approach vs re-stacking, own wipes). Capped at 8: no goldfish game logged. |
| Accuracy | 10 | 6 | Two false claims remain (Marvin summoning sickness; Sphere's enchantment count). See below. |
| Core cards | 5 | 5 | No load-bearing reference list exists for Alexander; scored on stated reasons (every cut and swap has one). Not truly gradeable. |
| **Total** | **100** | **90** | Passes the 89 mark (which is the old-rubric Locutus mean). |

## Spot-checked claims (24 checked against oracle text)

True:
1. Drumbellower: tap on our turn after the draw step and in each opponent's end step = 4 hits a round, untapped for every opponent's combat. Correct (untaps in each other player's untap step).
2. "Without Drumbellower tap in the end step of the player before you": he untaps in our untap step, blocks all round. Correct.
3. Smuggler's Share: tap Alexander in response to its end-step trigger; the count is read on resolution. Correct.
4. Illusionist's Bracers: copy resolves first, re-stack with Penance between. Correct.
5. Penance: cost is a card from hand to top, rider only stops black/red sources. Correct.
6. Leashling: one re-stack per {6} cast, returns itself, can't stack itself. Correct.
7. Tataru Taru: one tapped Treasure a turn from any activation; ETB draw is "may". Correct.
8. Torbran + doubler: affected player chooses order, so 2X+2. Correct.
9. Gallifrey Falls: 4 to each creature, Alexander (5 toughness) survives, dying creatures exiled; mana value 9. Correct.
10. Draco costs 12 with Plains + Mountain types. Correct.
11. Archon of Coronation: no life loss while monarch, a connecting creature takes the monarchy. Correct.
12. Elesh Norn: opponent may pay {1}; back face chapter III destroys our non-Phyrexian nonartifact permanents. Correct.
13. Swiftfoot Boots is hexproof, so Collar and Bracers can still equip. Correct.
14. Clever Concealment phasing stops destroy, exile, -X/-X, sacrifice, damage; convoke note correct.
15. Flawless Maneuver free while we control a commander. Correct.
16. Court of Ire: our upkeep only, 7 if monarch, any target. Correct.
17. Irencrag Pyromancer routes to a second draw (Alexander + Smuggler's Share or Trouble in Pairs on an opponent's turn). Correct.
18. Knight, Warhound, Map, Solemn all shuffle; Chaos Warp on our own permanent shuffles our library. Correct.
19. Brave the Sands + Collar: Alexander blocks two with deathtouch. Correct.
20. Blasphemous Act + Brash Taunter: 13 to one target opponent. Correct.
21. Payload mana values (Searing Wind 9, Blazing Archon 9, Blasphemous Act 9, Approach 7, Gisela 7, City on Fire 8, Fiery Emancipation 6). Correct.

Still false after the re-picks:
- **Marvin, Murderous Mimic (card note and field order).** "Summoning sick for {T} the turn it arrives" / "tap Marvin in the same end step as Alexander (not the turn Marvin arrives, unless Thousand-Year Elixir is out)". Marvin is cast at sorcery speed on our turn, so it is still summoning sick in every opponent's end step that round: it can't use {T} until our next turn begins (it must be controlled continuously since the start of our most recent turn). Read literally, the order tells the pilot to tap Marvin in opponents' end steps right after casting him, which is illegal. (-2)
- **Sphere of Safety note: "The deck has 11 enchantment cards."** It has 10: Penance, Ghostly Prison, Sphere of Safety, Brave the Sands, Gleaming Splendor, Smuggler's Share, Trouble in Pairs, Court of Ire, City on Fire, Fiery Emancipation (Norn's Annex is an artifact; Elesh Norn's front face is a creature). Brave the Sands replaced Hidden Retreat, so the count did not grow. (-2)

Stale, not deducted: Hall of Heliod's Generosity's note calls it "a ninth re-stacker"; after the re-picks it is the seventh. The "about 23 a round from turn 9" estimate leaves out Razorkin's pings on opponents' own draw steps (3 more a round), so it is an estimate, not a false rule.

## Bracket 2, checked independently

- Game Changers: none (`is:gamechanger` probe over the deck's likeliest suspects returned 0; `deck_check` flags none).
- Tutors, extra turns, MLD: none. Land fetches only. Trouble in Pairs skips opponents' extra turns (not an extra turn for us).
- Loops: none found. Checked: Elixir / Magewright's Stone / Village Bell-Ringer / Drumbellower + Alexander (each untap costs mana or happens once per step); Marvin + Bracers (copy, finite); Marvin + Leashling's borrowed ability (re-stack that bounces Marvin, recast for {2}: finite); Gleaming Splendor + Tataru + Rom and Leeta (once-per-turn or second-card-only triggers, net mana negative); Scrawling Crawler + Razorkin (finite); Brash Taunter fight (needs another target creature, finite). Boros Reckoner, the one self-targeting loop, is gone.
- Bursts to disclose: Blasphemous Act + Brash Taunter (13; with City on Fire or Fiery Emancipation 39 to Taunter, then tripled again: about 117 to one opponent). Finite, disclosed to the table ("more with City on Fire"). A stacked Draco through a tripler is 48 to a random opponent; that is in-plan, not a combo.
- Verdict: **Bracket 2 holds.**

## Request fit (outside the rubric)

| Attribute | Verdict | Cards and why |
|---|---|---|
| Non-threatening presence | **Weak** | Alexander's table draw reads friendly, but the plan is 9-16 random damage per tap (48 with a tripler), plus visible Torbran/Twinflame/City on Fire and draw punishers (Razorkin, Scrawling Crawler) that turn the gift into damage. The intel page asks for "one deterrent and one value engine"; this deck becomes the table's clock by turn 8-10. The field orders mitigate (hold payloads, don't attack, point at others). |
| Disincentive to attack | **Strong** | Ghostly Prison, Norn's Annex, Archangel of Tithes, Baird, Windborn Muse, Sphere of Safety, Basilisk Collar + Brave the Sands on a 3/5 vigilance Alexander, Blazing Archon if cast, Gisela's halving. Monarch sources (Court, Archon of Coronation) cut against it, and the orders say so. |
| Retaliation | **Adequate** | Deflecting Palm, Comeuppance (kills attackers, no drain), Brash Taunter, Michiko Konda, Elesh Norn (payable). Five cards, all waiting on an opponent's attack; no repeatable redirect of the Harsh Justice kind. |
| Reason to keep me around | **Adequate** | Every Alexander tap gives each player a card; Gleaming Splendor's {2}{W} two-player draw, Your Temple's Strike a Deal, Mikokoro. No monarch handout or shared mana. Undercut by Razorkin and Scrawling Crawler charging life for the same draws. |

**Field orders: hold up / use Alexander / don't answer: met, in plain turns.** Turns 1-4 and turn 5 on are separate sections. Hold up: {R}{W} for Deflecting Palm, {3}{W} for Comeuppance, free Flawless Maneuver, a stackable card for Penance, {2} for Mikokoro. Alexander: block through every combat, tap once a round in the end step of the player before you, or every end step with Drumbellower, stack first. Don't answer: creatures attacking others; answer only fort-breakers, removal aimed at Penance or the fort, and a player one turn from winning. One flaw: the Marvin line (above) tells the pilot to tap a summoning-sick creature.

**Win turn: honest.** Turn 14 is stated, labeled untested, the 7-8 profile miss is reported with the smallest change (Ro Laren, Angrath's Marauders), and the sheet admits 7-8 needs leaving the aikido shell. The arithmetic is rough in both directions: the per-round damage leaves out Razorkin's draw-step pings, while the assembly odds (31% by turn 5, about half by turn 8) are optimistic about holding a re-stacker. A real range of turn 13-17 fits the numbers; 14 is a fair midpoint, not a rounded-down one.
