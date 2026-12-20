# Splinter, Radical Rat: Ninja Tribal (Naga spread)

Built 2026-12-17. Bracket 2, default template (Lands 37 / Mana 6 / Card advantage 10 / Interaction 15 / Plan 31), Esper. The player chose the win plan ("Naga spread") and the template.

Files: `splinter.deck.json` (source of truth), `splinter.html` (sheet), `splinter.archidekt.txt` (import text), `audit.md` (fresh-agent claims audit).

## Plan

- **Splinter** makes every Ninja creature's triggered ability trigger twice, and {1}{U} makes a Ninja unblockable.
- **Primary:** Mist-Syndicate Naga. Each hit makes two token copies that carry the same trigger; Tetsuko Umezawa makes every 3/1 Naga unblockable, so it roughly triples each turn. Eight copy effects become extra Nagas once one is out; three token doublers double each copy.
- **Backup:** Ninja value beatdown with Yuriko (two reveal-and-drains per Ninja hit), Ingenious Infiltrator (two draws per hit) and token makers. Dark Leo & Shredder halves a player's life twice when it connects with five Ninjas out: the player passed on halving finishers, so it stays only on their call.
- **Weak point:** Naga is the only self-copying Ninja and appears by turn 5 in only 14-19% of games.

## Tell the table

- Tutor: Higure, the Still Wind (Ninja cards only). Kaito Shizuki (generic -7 tutor) was cut.
- The Naga board grows exponentially once it starts; it is not a loop or infinite.

## Simulation

Builder: median turn 12. Auditor: median 10 with no blockers, 13 when only evasive creatures connect (32% / 5% by turn 8). With the Naga in the opening hand: median 7. Target 7-8 missed; no 1-4 card swap tested closes it. Recorded turn 11 (untested).

## Audit

Fresh agent, 2026-12-17: 3 struck, 13 corrected, none rejected, all applied. Swaps after audit: Walker of Secret Ways, Shark Shredder and Three Tree Mascot out; Spectral Sailor, Faerie Mastermind and Hoard Robber in (suggested and verified by the auditor).

## Games

- **2026-12-18 goldfish, stopped turn 11, no win.** The Naga never showed up, so this was the backup Ninja beatdown through five simulated removal spells and wipes (Boros Charm, Reforge the Soul, Bedevil, Crux of Fate, Battle of Bywater). Splinter doubled triggers on turns 7, 8 and 10.
  - **Treasure count:** Prosperous Thief triggers once per player hit, doubled by Splinter, so 3 Thieves hitting 3 opponents make 18. Turn 7 (2 Thieves, 2 players, 8 Treasures) was right. Turn 8 had 2 Thieves in combat, so 12 at most, and about 50 were logged. Remember to sacrifice Treasures when you spend them. Turn 9's line is still affordable with the right count.
  - **Finding:** Thief plus copy effects (Mockingbird, Glasspool Mimic) is a Treasure engine that scales with players hit: 2 per Thief per opponent under Splinter, so spread the attacks.
  - **Good plays:** ninjutsu returned Splinter, which was then recast from hand at no tax. Mothdust survived Crux as a changeling Dragon. Takenuma's channel cost 1 less with Splinter out.
  - **Small misses:** no land drop on turn 2 with Caves and Eiganjo in hand. Mockingbird needed 3 mana, not 4, to copy a 3-mana Thief.
