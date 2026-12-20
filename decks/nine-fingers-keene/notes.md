# Nine-Fingers Keene: Maze's End

Built 2026-12-17 on request ("nine fingers keene with a gate win-con, go go go"). Bracket 2, default template, B/G/U. Not yet signed off by the player: the win-con (Maze's End), the bracket and the template were chosen by the builder.

Files: `keene.deck.json` (source of truth), `keene.html` (sheet), `keene.archidekt.txt` (import text), `audit.md` (fresh-agent claims audit).

## Plan

- **Primary win:** Maze's End with ten differently named Gates. The deck runs all 14 Gates legal in UBG. Ramp that puts lands onto the battlefield (Scapeshift, Hour of Promise, Reap and Sow, Titania's Command, Elemental Teachings, Tempt with Discovery, Open the Gates) plus extra land drops (Azusa, Dryad, Burgeoning, Exploration, Loot) assemble the Gates; Spelunking and Amulet of Vigor let a fresh Maze's End activate the turn it lands.
- **Backup:** Keene with Basilisk Gate (and Rogue's Passage / Way of the Thief for evasion) for commander damage.
- **Keene's role:** finds a Gate in the top nine about 70% of the time early, under 50% late.
- **Weak point:** the win is checked on resolution, so removing one Gate in response stops it. Hold Heroic Intervention or keep an eleventh name in reach.

## Land searches to tell the table about

Expedition Map, Sylvan Scrying, Elemental Teachings, Scapeshift, Hour of Promise, Reap and Sow, Titania's Command, Tempt with Discovery, Circuitous Route, Explore the Underdark, Open the Gates, Gatecreeper Vine, District Guide, Elvish Reclaimer, Navigation Orb, Sowing Mycospawn, Ulvenwald Hydra, Maze's End itself. They search for lands only; none fetch spells. No Game Changers.

## Simulation

Goldfish sims (builder and auditor, separately): median win turn 9-10, about 22-48% by turn 8 depending on assumptions. The 7-8 target is **missed**, and no swap found closes the gap. The auditor's suggestion: agree a 9-10 target with the player instead. Untested at a real table.

## Audit

Fresh agent, 2026-12-17 (`audit.md`): 7 claims struck, 12 corrected, none rejected, all applied. No illegal cards, no banned cards, 100 cards. Upgrade swaps applied after the audit: Glaive of the Guildpact, Gateway Sneak, Gate Colossus and the Swamp out; Voyaging Satyr, Wayward Swordtooth, Loot, Exuberant Explorer and Deserted Temple in. The swapped-in cards were checked by me, not re-audited.

## Games

- 2026-12-17 goldfish (Archidekt): Maze's End win on turn 7. Keene connected on turns 5 and 6. Omenpath Journey's random end-step pick happened to return Maze's End (2 in 5 by then). One harmless rules miss: Drowned Catacomb as a second land drop on your own turn (Burgeoning works only on opponents' turns). One game; the sims' median of 9-10 still stands until more games are logged.
