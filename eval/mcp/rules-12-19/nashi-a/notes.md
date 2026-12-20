# Nashi, Keeper of Spare Cards: build notes (2026-12-19)

Request: Bracket 2 Nashi, Searcher in the Dark; keep Nashi small, discard theme using own spare cards, some pillowfort. Player unavailable: every sign-off below is my proposal.

## Proposals in place of sign-off
- **Bracket:** 2 (request and profile agree). No Game Changers (all package queries carry `-is:gamechanger`), no two-card combos found, no extra turns, no land destruction.
- **Template:** 8x8. Nashi has one commander value source, but the player named two side themes that need their own cards (own-card discard: 92 payoffs in Dimir, 25% shared with the legendary/enchantment pool; deterrent pillowfort). Legendary/enchantment density runs through every package as a synergy point instead of being a package.
- **Structure:** Lands 37 / Nashi Connect 9 / Discard Outlets 7 / Discard Payoffs 9 / Pillowfort 6 / Card Advantage 8 / Mana Advantage 8 / Interaction 10 / Protection 5. Each size's reason is in `packageWhy`.
- **Mana profile:** Consistency (from the profile). 12 legendary lands; Minas Morgul is the one land that always enters tapped (job: gives Nashi shadow).
- **Win plan:** discard drain (Faith of the Devoted, Feast of Sanity, Tinybones, Pocket Nuisance, Monument to Endurance) behind deterrents. **Turn 9 (untested).** Backup: discard tokens (Drake Haven, Dying to Serve, Mysterio's Mirage, The Raven Man) with an unblockable Nashi. After a wipe: the drain payoffs are enchantments plus an artifact.
- **Win-turn miss:** turn 9 misses the profile's 7-8 (and sits one over the Bracket 2 floor of 8). I first wrote turn 8, then counted: about 12 life a turn per opponent once the engine is up around turn 6, so roughly three turns to take 40 (audit correction 2026-12-19: three turns at 12 is 36, so turn 9 needs about 4 extra damage from Nashi, tokens, Feast or Syr Konrad; the pure engine count is turn 10). Smallest change to try: cut Vow of Torment and Into the Roil for Archfiend of Ifnir and Swarm, Being of Bees (more fliers off discards from turn 5), or accept turn 9 as the cost of pillowfort.

## Key decisions
- "Keep Nashi small" read as: Nashi stays a 2/2 that takes cards instead of growing. So no pump: Cultist of the Absolute, Demonic Embrace, Strength of Lunacy, Sword of the Animist, Goldvein Pick and Proft's Eidetic Memory were cut for growing her. Writ of Passage (power 2 or less) and Thieves' Tools (3 or less) reward keeping her small.
- Take rate: about 57 of 99 cards are legendary or enchantment (45 spells and 12 lands), so a 2-card mill holds a take about 82% of the time (hand arithmetic, not from a tool).
- Signature enablers: 15 evasion cards (deck_check: 82% to hold one by turn 3). Audit correction (2026-12-19): only 9 of them can make the turn-3 hit with three lands (Thassa, The Destined Thief, Thieves' Tools, My Precious, Rogue's Passage and Minas Morgul need more mana or a turn), so a turn-3 hit is about 63%; all 15 are live from turn 5. byTurn is 3, not the default 2, because Nashi can't attack the turn she is cast (no haste), so turn 3 is her first possible hit.
- After the first fill deck_check showed the enabler chance at 63%. I cut Scuttletide and Call the Bloodline (outlets are plentiful through cross-filed cards) for Cloak of Mists and Sword Coast Sailor.
- Pillowfort holds deterrents only. Punishers were left out, and so was Crawlspace (it caps attackers at two, which does nothing against a table that attacks with one or two creatures).
- Sivitri's -3 is a tutor by type, but the deck runs no Dragons, so it finds nothing. Its -7 is the deck's only self-wipe; the after-wipe path is the enchantment drain.
- Kaito Shizuki was cut because its -7 emblem is a generic creature tutor, which the profile avoids.

## Profile checklist (my reading; the auditor marks it)
- Mana rocks: Sol Ring only, exempt. Monument to Endurance and Currency Converter have no mana abilities, so they are not rocks.
- Target win turn 7-8: **missed** (turn 9, untested). Smallest change named above.
- Tutors: Sivitri's -3 finds nothing in this deck. No other tutors.
- Land destruction: none.
- Multi-card loops: none known.
- Export: Archidekt, written to export.txt.

## Tool problems
- deck_check's wipe-answer line credits only Counterspell and Teferi's Veil. It does not count Vanishing ({U}{U}: phase out) and counts U.S.S. Defiant as "limited", though both phase Nashi out against every wipe type.
- deck_swap cannot edit a card's note. I fixed three notes and two Field Orders lines by editing deck.deck.json directly (the Field Orders are stored under `checklist`).
- Arguel's Blood Fast was missing from the Card Advantage query because its back face is a land (`-t:land` excluded it). Fixed with `(-t:land or t:enchantment)`.
- package_tiers gave Vow of Torment the "Gives evasion" point for menace it gives an opponent's creature. The score is inflated, not a real Nashi connector.
- I did not run get_build_context; I read RULES.md and the Field Manual from disk, as instructed.

## Not done (by instruction)
- The fresh-agent claims audit (Drill 8). deck_check still reports it as an error until the maintainer's audit is recorded.
- No goldfish games, so the win turn and the signature are both untested.
