# Dina, Soul Steeper: build notes (v0.1.1 snapshot rules)

Builder told to use only `eval/rules-snapshots/v0.1.1/` (RULES.md and field-manual). No
`get_build_context`, `manual_*` or `package_tiers` calls. Build stamp edited by hand to 0.1.1.
Profile: personal (Bracket 2 default, Consistency mana, target win turn 7-8, archidekt export).

## Decisions and proposals in place of sign-off

The player was unavailable, so the builder made each sign-off decision as a proposal.

- **Commander**: Dina, Soul Steeper ({B}{G}, 1/3, not a Game Changer). Only one card fits the name.
- **Bracket**: 2 (profile default). No Game Changers, no tutors, no two-card infinites.
- **Value sources (Drill 2)**: (1) "Whenever you gain life, each opponent loses 1 life".
  (2) "{1}, Sacrifice another creature: +X/+0". Overlap test: the sacrifice source's
  death-payoff query (81 cards in BG) shares 27% with the life-gain query, which is under half,
  so it counts as separate.
- **Template**: 8x8, following Drill 5 (two separate value sources). This is a judgment call
  worth flagging. The life-gain pool alone (655 cards in `otag:repeatable-lifegain`) would fill
  a default plan pool many times over, and the two sources feed each other heavily: death drains
  gain life. A reviewer could reasonably prefer the default template here.
- **Structure**: 37 lands, then Life-gain sources 9, Death drains 8, Sac fodder & outlets 10,
  Drain amplifiers 6, Mana 9, Card advantage 8, Removal 9, Protection 3. Each package's reason
  is in `packageWhy`. Three lands double as sac outlets (High Market, Phyrexian Tower, Miren) and
  Plaza of Heroes doubles as protection.
- **Win plan (chosen of three proposals)**: an aristocrats drain. Each sacrifice fires a death
  drain, and that drain's life gain fires Dina. Repeatable fodder (Pest Rescuer, Ophiomancer,
  Tendershoot Dryad, Chatterfang) and extra pingers (Marauding Blight-Priest, Starscape Cleric,
  Epicure, South Wind Avatar, Sanguine Bond, Enduring Tenacity) make up the rest.
  - Backup: Dina's sacrifice pump for commander damage, plus lifelink fliers.
  - After a wipe: enchantment and artifact drains survive (Bastion, Cauldron, Funeral Room,
    Sanguine Bond, Meathook), backed by Awakening Hall and Liliana.
  - Rejected: B, Food value with only Sanguine Bond effects as finishers. C, Dina voltron
    (she has no evasion).
- **Target turn**: 8 (untested). This is at the Bracket 2 floor of 8 and inside the profile's
  7-8. No goldfish has been run, so the signature ability is unproven (Drill 10).
- **Loop check**: Exquisite Blood and Bloodthirsty Conqueror each form a two-card infinite with
  Dina, so both were excluded. No other pair in the deck loops. The altars were left out to stay
  away from multi-card loop shells, which the profile avoids.

## Signature

`deck_check` counts 17 cards that fire Dina with only Dina's own outlet, and puts the chance of
holding one by turn 2 at **83%** (target 80%: met). The repeatable enabler is Pest Rescuer.
(Audit: Essenceknit Scholar's Pest gains life when it attacks, not when it dies, so it counts
only by attacking, a turn after it enters.)
Three cards are listed as conditional and not counted: Meathook, Essence Warden and Scavenging
Ooze. Some cards are counted in neither list: Prosperous Innkeeper, Virulent Emissary,
Greenhouse Propagator, Witch's Oven, Vraan, Cauldron and South Wind Avatar all need a second
creature of ours.

## deck_check warnings ignored or left standing

- "Packages with more than one saved query: Drain amplifiers. Combine into one compound query":
  ignored. The v0.1.1 rules don't ask for one query per package. The second query is a loop
  check, not a package search.
- "No synergy point has a Scryfall filter ... fill each package from the top of package_tiers":
  ignored. Synergy-point queries and package_tiers come from the newer rules.
- "No answer to exile wipes" and "No answer to -X/-X or sacrifice wipes": these stand. The v0.1.1
  wipe page asks for at least one phasing or bounce answer for sacrifice wipes, and the
  Field Orders say so. U.S.S. Defiant phases Dina out, which covers all four wipe types, but it
  protects only one creature. The tool lists it as "limited" and doesn't count it. The deck's
  main answer is sacrificing in response, which turns any wipe into drains. The enchantment
  drains survive creature wipes. Golgari has almost no team phasing.
- "No claims audit recorded" (ERROR): expected. The maintainer runs the fresh-agent audit after
  this build. `claimsAudit` is left empty for that audit.

## Profile checklist (builder's pre-audit read; the auditor confirms)

| Requirement | Status | Why |
|---|---|---|
| Mana rocks | met | Sol Ring is the only rock and is exempt. Witch's Oven is a Food maker, not a rock. Gilded Goose and Tireless Provisioner are creatures. |
| Target win turn 7-8 | met on paper | Turn 8 (untested). |
| Tutors | met | None. Sakura-Tribe Elder, Wood Elves, the fetches and Prismatic Vista find lands only. |
| Land destruction | met | None in the deck. |
| Multi-card loops | met | None known. The finish is a non-looping sacrifice turn. |
| Mana profile | met | Consistency: untapped duals, fetches, Pathway. Deathcap Glade enters tapped early and Blooming Marsh late; Woodland Cemetery (no Swamp or Forest yet), Necroblossom Snarl (no Swamp or Forest card to reveal) and Overgrown Tomb (unless you pay 2 life) can also enter tapped. No land always enters tapped. (Corrected by the claims audit, see audit.md.) |
| Export format | met | archidekt (export.txt). |

## Tool notes

- `deck_export` returns text and does not write a file. export.txt was written by hand from its
  output.
- `deck_new` stamped mtg-deck 0.2.2. The stamp was replaced by hand as instructed.
- `card_lookup` shows no Game Changer flag on any card, and the searches used
  `-is:gamechanger`. Toxic Deluge appeared in a `-is:gamechanger` search. It was not used.
- No tool errors.
