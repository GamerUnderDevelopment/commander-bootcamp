# Rules versions

Each version of the rules (RULES.md, the Field Manual and the server source)
that a test compares is frozen here. Never edit a snapshot; restore one by
copying it back. `deck_new` stamps every new deck with `builtWith`: the
mtg-deck version and a hash of the content it served. `deck_check` prints the
stamp and says when the running server's rules differ.

Bump `version` in `mcp-server/package.json` (and the server name line in
`src/index.ts`) for any change to RULES.md, the Field Manual or the server
that changes how decks are built, then snapshot the new version here.

| Version | Snapshot | Content hash | What it is |
|---|---|---|---|
| 0.1.0 | `v0.1.0/` | none (before stamps) | Commit 29e674c, 2026-12-13. Card finding: one query per commander keyword and per role, exemplar otag plus `o:` fallback; default or 8x8 template by judgment. |
| 0.1.1 | `v0.1.1/` | none (before stamps) | The Dec 14 rules, rebuilt 2026-12-19 from 0.1.0 plus the 12-14 log entries: three-plus-card board loops allowed at Bracket 2 (name them), rocks and tutors are profile findings, auditor reports bracket and profile separately, builder verifies audit corrections, rules/attack-trigger-conditions.md. Card finding unchanged from 0.1.0. Built the player's Nashi decks on 12-15 (stamped 0.1.x). Server-side profiles are in the current tools, not this snapshot's source; tell a 0.1.1 builder not to use `package_tiers`. |
| 0.2.0-pre | not frozen | none | 12-18 states on the way to 0.2.0 (Nashi rounds 2 and 3). |
| 0.2.0 | `v0.2.0/` | 691006c0b68d | 2026-12-19. 8x8 with one compound query per package, advantage-beyond-one-for-one units, scored synergy tiers (`package_tiers`), deterrents vs punishers, Mana Advantage sized from the curve, lands scored against synergy points, build stamps. |
| 0.2.1 | `v0.2.1/` | c882ad76e22d | 2026-12-19. 0.2.0 plus the job test before synergy points: a card that fails its package's job is out whatever its score (Candlekeep Sage). |
| 0.2.2 | `v0.2.2/` | c7f88141a56a | 2026-12-19. 0.2.1 plus: match an enabler's limit to its payoffs, speed tiebreak (+0.5 / +0.25 / 0), life taxes are not deterrents and No Mercy is. |
| 0.3.0 | `v0.3.0/` | 067c10039e9e | 2026-12-19. Back to judgment: fill each package by reading the pool and judging every card on its job. Synergy points describe a card but don't rank it. Keeps 0.2.x's job test, enabler limits and deterrent rules. Adds a commander loop check, an otag coverage check and a land minimum from the profile. Rules features (profile `features`, stamped on each deck): `edhrecSafetyNet` on (`edhrec_check` lists high-synergy cards the deck skipped), `mvSecondPass` on (re-read the pool by mana value with a rising bar), `compoundQueries` off (one compound query per package). |
| 0.3.1 | `v0.3.1/` | 067c10039e9e | 2026-12-26. 0.3.0 rules unchanged; `deck_check` counts a signature enabler only if the deck can pay for it by the signature turn (one land a turn, commander cast on curve, equip cost included) and flags extra-combat cards that give no haste. Fixes the most common audit correction (Nashi, Krenko). |
| 0.4.0 | `v0.4.0/` | 640b49119ecc | 2026-12-26. Rebase: RULES.md and the procedure pages (search drill, mana base, 8x8) are 0.1.1's text again; knowledge pages added since are kept, and so are the tools (0.3.1 signature count, cache, stamps, audit checks, profile land minimum). Every rule from 0.2.0-0.3.0 returns only behind its own feature switch, all off by default: `jobTest` (text restored, Drill 6), `synergyTiers` (`package_tiers`, synergy scores), `edhrecSafetyNet`, `compoundQueries`, `mvSecondPass` (text not restored yet). With every switch off, builders get 0.1.1's procedure. Why: 0.1.1 won both held-out tests (Dina, Krenko). |
| 0.4.1 | `v0.4.1/` | 640b49119ecc | 2026-12-26. Tool change only: deck_check reads a one-card-type tutor as thematic when that type is at least half the deck's nonland cards (player ruling: Sterling Grove in an enchantment deck); any-card and two-type tutors stay generic. |
| 0.4.2 | `v0.4.2/` | 640b49119ecc | 2026-12-27. Tool change only. deck_check warns of a repeatable loop: a creature that returns an instant or sorcery when it enters, a spell that bounces it and untaps lands (Snap), and land boosters or cost reducers that make each pass break even (talrand-on-1: Archaeomancer, Snap, High Tide, Caged Sun). The signature count skips mana costs when the commander triggers on a discard or cycle, or `signature.fromHand` is set (Anje: 35% read as 84%). |
| 0.4.3 | `v0.4.3/` | 96a5be46aabf | 2026-12-27. New switch `jobTestMove`, off by default: with `jobTest` on, a card that fails its advantage package's job but does a plan package's job moves there instead of being cut (Drill 6). Default builds are unchanged. |
| 0.4.4 | `v0.4.4/` | 96a5be46aabf | 2026-12-27. Tool change only. The loop check also reads a repeatable spell copier copying the untap spell (Primal Wellspring, Swarm Intelligence), a one-shot copy or recast of High Tide (Narset's Reversal, Mission Briefing), and flicker loops (Peregrine Drake, Ghostly Flicker, Mnemonic Wall). deck_swap moves a card already in the deck instead of adding a second copy, raises a counted card's qty, and matches a double-faced card by its front-face name. |

## Rules features

From 0.3.0, a rule under test can sit behind a feature flag instead of a new
version. RULES.md and Field Manual text wrapped in
`<!-- feature:name -->...<!-- /feature:name -->` is served only when the
feature is on; `<!-- feature:!name -->` serves text only when it is off.
Defaults are in `mcp-server/src/profile.ts` (`FEATURES`). A profile overrides
them with `player_profile features`. `deck_new` stamps the features a deck
was built with, and `deck_check` prints them. To test a feature, build the
same commander twice with only that flag changed. From 0.4.0 the protocol is
one switch per held-out test: two builds with it on, two with it off
(eval/README.md, "Testing one switch").
