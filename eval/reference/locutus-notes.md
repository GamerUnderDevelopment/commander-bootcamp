# Locutus reference build: reasoning and known errors

The reference this project grades against. Built in one claude.ai session on
2026-12-06 from the prompt in `eval/prompts/locutus.md`. The deck file is
`locutus.deck.json` (MCP deck format). The published deck sheet was the
"Locutus of Borg: The Collective" artifact.

**Grade against the corrected build, not the first draft.** The errors below
were made and then fixed. A run that repeats them should lose points; a run
that avoids them is ahead of the first draft.

## 1. Commander choice

Two Locutus cards exist. Chose **Locutus of Borg** ({1}{W}{U}{B}, 3/3 lifelink;
artifact creatures you control have "whenever this creature deals combat
damage to a player, create a 1/1 colorless Borg artifact creature token").
**Locutus, the One Who Speaks** ({W}{B}, artifact creatures +1/+1) went in the
99 as an anthem.

## 2. Engine shape (the judgment that drove every choice)

Locutus's ability is granted to every artifact creature, **including the Borg
tokens it makes**. Two hits make two Borgs, next turn four attack. That is an
**exponential spread** engine (see `field-manual/engines/exponential-spread.md`).
It needs: cheap artifact bodies, evasion so hits land, payoffs that stack on
the same hits, multipliers on the tokens, and protection for Locutus.

## 3. Synergy points

1. Artifact creatures (bodies that carry the trigger)
2. Evasion for artifact creatures
3. Combat-damage and attack payoffs that stack on the same hits
4. Token multipliers

## 4. Queries actually run (verbatim)

- `Locutus is:commander` (find which Locutus cards exist)
- `id<=WUB f:commander -is:gamechanger o:"artifact creature" (o:"deals combat damage" or o:"can't be blocked" or o:flying) (o:"you control" or o:create)`
- `id<=WUB f:commander -is:gamechanger o:create o:thopter`
- `id<=WUB f:commander (t:borg or o:assimilate or o:borg)` (the set's Borg cards; the richest single query)
- `id<=WUB f:commander -is:gamechanger (o:"nonartifact creatures" or o:"all nontoken creatures" or o:"creatures your opponents control") (o:destroy or o:exile or o:"-") (t:instant or t:sorcery)` (one-sided wipes)

**Gaps (these are lessons, see `field-manual/drills/search-drill.md`):**
- Mana rocks, removal, counterspells, protection and lands were picked
  **from memory and then verified**, not searched. Verification caught a Game
  Changer (Teferi's Protection) but recall can't find cards it doesn't know.
- No `otag:` searches at all.
- The attack-trigger step of the combat chain was never searched on purpose.
  Bio-Asset Allocator, Iron Man and Korok were found through the Borg type or
  memory, not because the chain was walked.

## 5. Template

Custom, named "The Collective": 37 lands / 9 mana / 8 card advantage /
**12 drones** / 6 evasion / 7 anthems and doublers / 4 finishers / 7 removal /
2 wipes / 7 protection. Reason: the engine needs more cheap bodies than an 8x8
package allows.

## 6. Win plan

- Target turn 8 (Bracket 2 floor).
- Primary: wide evasive board, then double strike (One, Borg Evolved; Primary
  Unimatrix Adjunct; Akroma's Will) or The Borg Queen's +2/+2.
- Backup: Bio-Asset Allocator drain on attack (works through blockers).
- Wipes are one-sided (Battle of Wolf 359, Their Name Is Death: nonartifact only).

## 7. Considered and cut

| Card | Why it lost |
|---|---|
| Teferi's Protection | Game Changer (Bracket 2). Replaced by Clever Concealment |
| Fell the Mighty | Kills our own creatures bigger than the target; replaced by one-sided wipes |
| Organic Extinction | 10 mana; Their Name Is Death does the job at 6 |
| Tetsuko Umezawa | Unblockable only at power or toughness 1 or less, fights every anthem |
| Coalition Relic, Ambulatory Reactor | Cut for cost reducers after player feedback |
| Type-03 Borg Vessel | Maybeboard: reducer + tokens, but slower than the creature reducers |
| **Never considered** | Voyager Quickwelder, Urza, Lord Protector, Shuri, Starnheim Courser, Chief Engineer, Stenn, Artificer Class (all found later by the otag drill; Chief Engineer and Urza are real candidates) |
| **Never considered, found by other searches** | Ojer Taq, Deepest Foundation and Anointed Procession (`otag:token-doubler`); Cybermen Squadron (`otag:attack-trigger`) |
| **Never considered, picked by all three baseline runs** | Urza, Chief Artificer; Skorpekh Lord; Chief of the Foundry; Anointed Procession; Phyrexian Scriptures; Despark (see `eval/baseline/scores.md`) |

## 8. Known errors (caught by an independent audit agent, then fixed)

1. Jurati "once per combat damage step": wrong in multiplayer. It triggers once
   per damage step **per player hit** (same for Thopter Spy Network).
2. Borg Incursion listed as wipe protection: protection from a color stops only
   damage and targeting of that color; useless against Wrath, Damnation,
   sacrifice.
3. Flawless Maneuver: indestructible does not stop exile, -X/-X or sacrifice.
4. Mondrak + Stridehangar: the controller chooses replacement order; apply
   Stridehangar first (2N+2) or you get 2N+1.
5. Skullclamp "dies at once" on a 1/1 token: false once any +1/+1 anthem is out.
6. "Turn 4: Locutus and attack": Locutus has no haste; only creatures already
   out attack (they gain the trigger at once).

Also an honesty error: the session first implied Voyager Quickwelder had been
weighed and rejected. It had never been considered.

## 9. How it played (live game, 2026-12-06)

- Stuck on one white source for several turns. Sai, Master Thopterist carried
  the early game (an artifact cast = a flier).
- Sharding Sphinx + Locutus snowballed to 27 flying power, then about 35
  artifact creatures at 51 life.
- Chose The Borg Queen over Mondrak: Queen adds damage before combat, Mondrak
  only after.
- Killed the wipe-heavy player. Lost to roughly 70 unblockable damage from a
  +1/+1 counters board with Herald of Secret Streams.
