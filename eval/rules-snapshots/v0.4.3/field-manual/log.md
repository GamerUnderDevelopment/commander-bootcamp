# Field Manual log

Newest first. One short entry per change; roll the oldest into a dated
summary once this passes ~40 entries.

## 2026-12-26

- RULES.md, drills/search-drill.md, drills/mana-base.md, templates/8x8.md:
  restored to their 0.1.1 text. Kept every knowledge page added since
  (tag registry probes, trigger-doublers, trigger-multiplier, the
  combat-damage-triggers correction). Every later rule comes back behind its
  own feature switch, off by default. First one: the job test (Drill 6,
  `jobTest`). Why: in two held-out tests (Dina, Krenko), 0.1.1 built the top
  list and the higher average, and 0.3.0 took about 60% longer to build.
  Version 0.4.0.

## 2026-12-19

- RULES.md Drill 3 and section 8.1, drills/search-drill.md,
  drills/mana-base.md, templates/8x8.md: fill packages by reading the pool
  and judging each card on its job. Synergy points describe a card, they
  don't rank it. Added a mana-value second pass with a rising bar, a
  commander loop check, an EDHREC safety net for missed cards, an otag
  coverage check, and a land minimum from the profile. Compound
  one-query-per-package text now sits behind a rules feature that is off by
  default. Why: in the Dina held-out test, 0.1.1's judgment builds (mean
  39.5) beat 0.2.2's scored builds (mean 36), and a scripted funnel did
  worse than both. Version 0.3.0.
- RULES.md Drill 3, drills/search-drill.md: match an enabler's limit to its
  payoffs (no per-turn cap for per-event payoffs; passive per-event value
  like Currency Converter is a payoff); speed as a tiebreak worth +0.5
  instant / +0.25 sorcery / 0 delayed; a life tax is not a deterrent, No
  Mercy is (deterrent query 25 to 27 cards). Why: player review of the 0.2.0
  Nashi build's playtests. Version 0.2.2.
- RULES.md Drill 3, drills/search-drill.md, package_tiers text: the job
  test comes before synergy points. A card that doesn't do its package's job
  by the target turn is out whatever its score. Why: Candlekeep Sage made
  the 0.2.0 Nashi build on points and drew nothing in the player's game.
  Version 0.2.1.
- RULES.md Drill 3, templates/8x8.md, drills/mana-base.md,
  drills/search-drill.md: size Mana Advantage from the curve, not the
  profile (player ruling after Nashi round 3 clogged with 3 sources under
  no-rocks; 645 non-rock Dimir mana cards). Score lands against the synergy
  points (the player's 12 legendary lands for Nashi).

## 2026-12-18

- drills/search-drill.md and RULES.md Drill 3: deterrents vs punishers
  (player ruling: only deterrents stop attacks), with a Dimir deterrent
  query; Nashi's graveyard point must catch cards leaving the graveyard
  (Teval's Judgment is in no recursion tag). Tag registry: pillowfort and
  tax-attack both hold punishers.

- drills/search-drill.md: new section "Score each package by synergy
  tiers", the player's hand method; check line and Nashi instance. New
  `package_tiers` tool and per-card synergy scores in `deck_check`. RULES.md
  Drill 3 fills every package, general ones included, from the top tier.
  Why: the new Nashi build applied Nashi's filter only to its signature
  packages and came out 43% takeable against 63%.
- roles/tag-registry.md: recursion, regrowth, cast-from-graveyard,
  discard-outlet, discard-matters, probed on exemplars (all-color counts).
- templates/8x8.md: points to synergy tiers for filling packages.

- roles/tag-registry.md: 14 rows from `card_tags` on flagbearers, with Esper
  counts (saboteur, repeatable-treasures, combat-ramp, the removal family,
  man-o-war, blood-artist-ability, gives-changeling, power-boost-to-all).
  Note: creature-only removal is too narrow for an Interaction package.

- drills/search-drill.md step 2 and roles/tag-registry.md: tags now come from
  the new `card_tags` tool (Scryfall oracle-tags bulk file, cached weekly),
  not guessed names. RULES.md Drill 3 names the tool.

- drills/search-drill.md: flagbearer step names the narrowing step and the
  `and`-before-`or` trap; notes that the MCP can't read Tagger, so guessed
  tag names are probed. Splinter Evasion query replaces the Card Advantage
  example. RULES.md Drill 3: every package query carries an otag.
- roles/tag-registry.md: 12 tags probed on flagbearers with Esper counts
  (card-advantage, draw, repeatable-token-generator, sacrifice-outlet,
  death-trigger, gives-indestructible, gives-hexproof, counterspell,
  evasion, gives-evasion, gives-unblockable, anthem); 7 names that don't
  exist.

- templates/8x8.md: packages, units and queries. The three advantage
  packages count advantage beyond one-for-one (extra cards, mana beyond a
  land a turn, extra bodies); each package is one compound query; Splinter
  8x8 sizes. The player set the model.
- drills/search-drill.md: new section "Compact each package to one query",
  a check line, and the Splinter instance. Matching rules in RULES.md
  Drills 3 and 5 and Order 8.1.

- engines/trigger-multiplier.md: new candidate page from the Splinter
  discussion (pick class members by trigger quality, finisher shapes with
  verified searches, the "explodes but doesn't finish" tuning signal).
- rules/trigger-doublers.md: new page (only class creatures' triggers are
  doubled; Endless Foot Assault isn't; granted types count per Splinter
  ruling; CR 611.2c; stacking with per-player and double strike).
  Cross-linked from combat-damage-triggers, exponential-spread, 8x8, index.
- rules/combat-damage-triggers.md: added an instance. The maintainer counted
  Prosperous Thief "once per step" in a Splinter goldfish review, which breaks
  rule 3 (once per player hit). The player corrected it. Rule unchanged.

## 2026-12-14

- rules/attack-trigger-conditions.md: new page. Attack-trigger conditions
  are checked once (Raid Bombardment ruling); until-end-of-turn menace
  counts in later combats (Pyreheart Wolf text); enters-attacking never
  fires "attacks" (Kari Zev ruling). Two Jameson builds made the same
  timing error. Linked from combat-damage-triggers and index.
- RULES.md 6: loops that need three or more cards and a board (Aggravated
  Assault with J. Jonah Jameson) don't break Bracket 2; name them to the
  table. Playing them is a profile preference. Rocks and tutors are profile
  findings, never bracket findings. Player ruling.
- RULES.md Drill 8: the builder verifies each audit correction with the
  tools before applying it (an aikido audit struck a true claim); the
  auditor reports bracket and profile findings separately.
- Server: named profiles. `profiles/default.json` ships the rules-only
  profile (Aggravated-style loops allowed, tell the table); deck files
  record the profile they were built under. Personal profile: Sol Ring
  exempt from the rock rule; board loops avoided.

## 2026-12-09

- drills/search-drill.md: Incubator tokens added as the token-maker example
  (a double-faced artifact token, so incubate fires Tetzin). Confirmed by the
  player and by `t:incubator is:token`.

## 2026-12-08
- templates/index.md, templates/8x8.md, drills/search-drill.md (after the
  four eval builds and the reference agent's feedback): value sources are
  tested by search overlap; every package size needs a reason from what the
  deck needs to see; exchanges are conditional, not give-aways; new section
  on searching for token makers. Tetzin added as an instance. Back-face
  facts (Apex Observatory, Sunbird Effigy, Cosmium Kiln) looked up before
  they went into the Standing Orders.

- templates/index.md, templates/8x8.md: the template is now picked from the
  commander's value sources and the size of the main engine's pool, not from
  one engine name. Why: all six River Song builds took the default with one
  plan pool and each built around a different group of cards; the player
  expected the 8x8. River Song added as an instance and as a starting package
  list.
- drills/search-drill.md: new step "Who chooses?" with the River Song
  example (mandatory forcers 4, give-away cards 6, both probed 2026-12-08;
  every card in the verb table looked up). Why: builds counted "may search"
  cards as forcing a search. A two-card route is two packages, labeled by
  everything it covers.
- Cross-links added between the search drill and templates/index.
- drills/search-drill.md, roles/tag-registry.md: struck the claim that no
  otag exists for giving a permanent away. `donate` (16), `repeatable-scry`
  (87) and `repeatable-surveil` (44) probed against Donate, Eyes Everywhere
  and Think Tank in `id<=ur`. Eyes Everywhere added as a fifth card that
  works alone. Why: the River Song eval build found the tags and the card.

## 2026-12-07
- rules/replacement-ordering.md: added a life-gain example (Angel of Vitality
  with Boon Reflection: 1 becomes (1+1)x2 = 4), rulings checked today. An MCP
  audit had struck this ordering as unverified; audits cite this page.

## 2026-12-06 (night)
- drills/search-drill.md: added "Search the commander's own text first" and
  "Probe a stat" (loy=, pow=, tou=, mv= on an exact name; Sorin probes run
  today). From the Sorin head-to-head: one build skipped the extort query,
  the other couldn't state Sorin's loyalty.
- drills/mana-base.md: a land that always enters tapped is fine in the
  Consistency profile when it does a named second job (Bojuka Bog).
- Added templates/index.md: name the engine, then pick the template (default
  with one plan pool for one engine, 8x8 for several themes, the saved
  structure wins). Linked from default, 8x8, the-collective and the index.
  From the Sorin builds, which both left the default without saying so.
- roles/tag-registry.md: added synergy-lifegain (Sanguine Bond, 170 in
  id<=wb) and repeatable-lifegain (Soul Warden, 992), probed today; four
  three guessed doubler tag names recorded as not found; life-doubler exists
  but is a different thing.
- RULES.md (bundled): fresh-agent audit mandatory and pre-authorized (5.3,
  Drill 8), audit findings re-pick the slot, commander text searched first
  (Drill 3), win plan survives the deck's own wipes and untested win turns
  are labeled (Drill 4), rock and tutor judgment (Drill 8), neutral default
  sheet (8.4).

## 2026-12-07
- templates/index.md and RULES.md Drill 5 (bundled): a structure counts as
  the player's only when the player gave the numbers. Unset, the template's
  numbers apply and move for the commander's curve with a recorded reason.
  The profile now prints "Structure: not set (template default applies)".
  From the Sorin rebuild, which stayed at 38/10 for a 2-mana commander.

## 2026-12-06 (evening)
- Added drills/mana-base.md: the land drill (pip-weighted sources, tapped-land cap,
  lands that double as roles, safety notes) and three player-selected mana
  profiles. Prompted by the head-to-head Grist builds; card facts verified.
- Linked it from search-drill.md, RULES.md Drill 5 and Drill 6, and the player
  profile (`manaProfile`).

## 2026-12-06
- Seeded from the claude.ai reference session (Picard and Locutus builds,
  two live games, Aikido research). Pages: SCHEMA, index, drills/search-drill,
  drills/event-chain, rules/* (5), roles/tag-registry, engines/exponential-spread,
  templates/* (3), intel/aikido, intel/wipe-heavy-control.
- Verified otags by probing: cost-reducer-artifact, cost-reducer, ramp,
  mana-rock, board-wipe (= sweeper), token-doubler, phasing, removal,
  attack-trigger. A combat-damage-trigger tag name was not found; find it on
  Tagger before adding it.
