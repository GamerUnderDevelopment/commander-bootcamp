# Choosing a template

Pick the template from the commander's value sources, not from one engine
name.

1. **List the value sources.** A value source is each commander ability, or
   face, that needs its own cards to pay off. Test each with a search: a
   source is separate only if the main engine's query returns under half of
   that source's own results. Extort on Sorin fails: any spell feeds it.
2. **Size the main engine's pool.** Run its core search and count the cards
   that feed it directly. If they can't fill about half the plan pool (13 of
   26), the deck's value is spread across themes.
3. **Pick:**
   - **One value source and a pool that fills** (Sorin: gain life, convert
     it to drain; Grist: fill the graveyard): use the [default](default.md)
     template, 38 lands / 10 mana / 10 card advantage / 15 interaction /
     26 plan. The plan cards are ONE pool, judged together by how well each
     feeds the engine. Don't split the plan pool into sub-packages with
     their own targets.
   - **Two or more value sources, or a main engine that can't fill half the
     pool** (River Song; Picard: charge counters, Spacecraft, crew,
     Officers): use the [8x8](8x8.md), one package per group of cards.
     Choose the packages that fire the commander's signature ability first,
     and give each package's size a reason from what the deck needs to see.
4. **Disagreement is a signal.** If drafts or parallel builds name different
   engines for the same commander, treat it as multi-theme and say so in the
   recorded reason.

A route that takes two cards (a permanent, and a way to give it to an
opponent) is two packages, each with its own count. See "Who chooses?" in
the [search drill](../drills/search-drill.md).

- **If the player saved a structure, it wins** (Standing Orders 2). If not,
  use the template's numbers and adjust them for the commander's curve with a
  recorded reason.

[The Collective](the-collective.md) is a custom shape for a spread engine
that needs a 12-card package the standard shapes don't have.

## Adjusting the default

The profile reads "Structure: not set (template default applies)" until the
player gives numbers. The template's numbers are the server's default, not a
player preference: never save them into the profile.

With no saved structure, the numbers move to fit the commander's curve, e.g.
37 lands and 7-8 mana for a 2-drop commander with a 3.0 average mana value.
Record each change and its reason in the deck history (`deck_plan` takes
`structureWhy`). `deck_check` prints any difference from the template and
warns when the history gives no reason for it. Against a structure the
player set, it warns on every departure, reason or not.

## Roles inside the plan pool

Track roles (sources, converters, amplifiers) as labels for the auditor, not
as slots to fill. A card earns its place by beating the weakest card in the
pool, not by filling a bucket.

## Check new material against

- Were the value sources listed before the template was picked, and was the
  main engine's pool counted?
- With two or more value sources and one plan pool, does the history say why
  the default stays?
- Did the player set a structure? If so the build matches it. If not, were
  the template's numbers checked against the commander's curve, and does the
  history give the reason for any change?
- Is any plan card there only because its bucket had room?

## Instances

- 2026-12-06 Sorin, two builds: both left the default for 10-11 package slots
  without saying so. The totals were sound, but small buckets let in weak
  picks: one build's 6-card "Lifegain payoffs" bucket held combat cards that
  the deck's own wipes destroy.
- 2026-12-06 Sorin rebuild: default shape, one 26-card plan pool, roles kept
  as labels.
- 2026-12-07 Sorin rebuild against the reference's: the build stayed at
  38 lands / 10 mana for a 2-mana commander because the default numbers read
  as the player's saved choice. The reference moved to 37 / 8 / 29 with a
  recorded reason; this build's auditor called five of its ten mana picks
  weak.
- 2026-12-07 River Song, six builds (three here, three in the reference):
  all used the default with one plan pool, because this page said "name the
  engine first" and River Song has one trigger. Each build then filled the
  pool around a different group of cards, and the three builds here shared
  17 nonland cards of about 62. The player chose River Song expecting the
  8x8. This contrasts with the Sorin instances above: one pool held there
  because Sorin's engine fills it.
- 2026-12-08 Tetzin, one build: took the 8x8 on three value sources though
  its main pool (58 double-faced artifacts) fills many times over, and its
  package sizes had no reason that survived the audit. The overlap test and
  the per-package reason were added for this.

## See also

- [default.md](default.md), [8x8.md](8x8.md), [the-collective.md](the-collective.md)
- [../drills/mana-base.md](../drills/mana-base.md): the land count comes from the curve and ramp
- [../drills/search-drill.md](../drills/search-drill.md): "Who chooses?" and two-card routes
