# Nashi, Searcher in the Dark: build notes (older rules)

Request: "Bracket 2 Nashi, Searcher in the Dark; keep Nashi small, discard theme using own spare cards, some pillowfort."
Rules followed: the older Standing Orders and Field Manual from the scratchpad copy only. The player was unavailable, so each sign-off point below is my proposal, not a ruling.

## Decisions

- **Bracket 2** (from the request). No Game Changers, no tutors, no two-card combos, no land destruction. No pairs that loop: Rona untaps once per legendary spell and Monument's modes are capped per turn.
- **Template: 8x8** (proposal). Drill 2's overlap test: the discard theme's own query returns 90 cards and only 22 (24%) are legendary or enchantment, so it is a separate value source from Nashi's mill. Pillowfort shares 61% (14 of 23) and is not separate, but the player asked for it, so it gets a package.
- **Structure** (proposal): Lands 37 / Nashi Connect 13 / Discard Outlets 9 / Discard Payoffs 10 / Pillowfort 7 / Card Advantage 5 / Mana 4 / Interaction 10 / Protection 4. Counting second roles: 16 signature enablers, 17 discard outlets (channel lands, looting Equipment, Sanctum, Collector's Vault).
- **How I read "keep Nashi small":** Nashi is a 2/2 card finder, not a Voltron threat. The evasion that rewards a small Nashi (Writ of Passage at power 2 or less; Thieves' Tools and Gossip's Talent at 3 or less) goes in, and cards that grow him were cut (Aether Tunnel, Combat Research, Slip Out the Back). Nashi gets a counter when a mill whiffs (and from Security Bypass's connive on a nonland discard), so the deck is dense in legendary and enchantment cards: 40 of the 99 (38 nonland plus two legendary lands; audit recount 2026-12-19), which gives about 65% odds that a 2-card mill finds one. Aqueous Form's scry on attack, Castle Vantress and Gossip's Talent set up the top card before damage.
- **Mana profile: consistency** (from the profile). Untapped duals; Undercity Sewers is the only land that always enters tapped (its job: surveil). Underground River was cut because Dissipation Field would bounce it (its ping is damage from a permanent).
- **Mana rocks:** only Sol Ring, which the profile exempts. Collector's Vault, Monument to Endurance and the Treasure Equipment never tap for mana, so they are not rocks.

## Win plan (proposal)

- **Primary:** a discard engine behind pillowfort. Nashi and the looters keep the hand full. Each discard makes tokens (Drake Haven, Dying to Serve, Mysterio's Mirage, Cryptcaller Chariot, The Raven Man) and drains the table (Monument to Endurance, Feast of Sanity, Tinybones). Attack taxes and punishers keep opponents off you.
- **Backup:** Archfiend of Ifnir's -1/-1 counters on each discard, plus unblockable Nashi, fliers and pillowfort life loss.
- **After a wipe:** the deck runs no wipe that kills its own creatures. After an opponent's wipe, Monument and Feast keep draining and the enchantment token makers rebuild.
- **Target: turn 9 (untested).** This misses the profile's 7-8. Proposal for the smallest change that could close it: cut Dissipation Field and Collective Restraint (pure defence) for two 2-mana discard payoffs (Lazotep Chancellor, Containment Construct). The board would start a turn earlier, at the cost of the pillowfort the player asked for. I have **not** made this swap: the player should choose.
- **Signature chance:** deck_check printed 81% for 16 enablers, but the audit (2026-12-19) moved the three flying/fear pieces (Zephyr Boots, Gilded Pinions, Sleeper's Robe) to conditional: 13 outright enablers give 73% by turn 2 (9 cards seen), below the 80% target. Unproven until a goldfish game logs Nashi connecting.

## Profile checklist (my own reading; the auditor marks it)

- Mana rocks: met (Sol Ring only, exempt).
- Target win turn 7-8: **missed** (turn 9, untested). Proposal above.
- Tutors: met (none).
- Land destruction: met (none).
- Multi-card board loops: met (none).
- Export: archidekt (export.txt).

## deck_check warnings ignored (newer rules)

- "No synergy point has a Scryfall filter ... fill each package from the top of package_tiers." The older rules have no synergy-point queries and no package_tiers.
- Earlier in the build: "Packages with more than one saved query: combine each package's searches into one compound query." The older rules don't ask for this. I moved the commander-keyword queries to a "Commander text" slot instead of merging them.
- The ERROR "No claims audit recorded" stands on purpose: the maintainer runs the fresh-agent audit (Drill 8).

## Tool problems

- `deck_swap` with `add: Island qty 11` when 10 Islands were already in the deck added a second Island entry of 11 (110 cards). A later swap that removed "Island" took out only one of the two entries. I fixed it by editing deck.deck.json by hand to keep one entry of 11. The history keeps both swap entries.
- `card_lookup` shows Game Changer status only when it is true (Teferi's Protection showed `[GAME CHANGER]`). I read no tag on a card as "not a Game Changer".
- deck_check's figure of "fewer than 3 lands: 48%" for 37 lands looks high, and a hand calculation agrees: 47.5% for two or fewer lands in 7 cards (audit 2026-12-19; an earlier hand figure of 42% was wrong).
