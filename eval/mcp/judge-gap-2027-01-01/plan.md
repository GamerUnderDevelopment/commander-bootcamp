# Plan: quality-gap test (2027-01-01)

Claim to test: an Opus judge on `eval/judge-rubric-v3.md` can order Anje
lists of known, built-in quality.

Lists (blind letters in key.json):
- strong: the player's combined list (player 15/15).
- base: F / anje-2 (player 13/15).
- mid: base with 10 swaps: cuts Magmakin Artillerist, Wheel of Fortune,
  Magus of the Wheel, Black Market Connections, Phyrexian Arena, Fiery
  Confluence, Feast of Sanity, Inti, Seasoned Pyromancer, Chaos Warp for
  on-theme but weaker, top-heavy or hand-negative cards (Heir of Falkenrath,
  Voldaren Pariah, Twins of Maurer Estate, Reckless Wurm, Markov Dreadknight,
  Gorgon Recluse, Ichor Slick, Insolent Neonate, Stensia Masquerade,
  Falkenrath Gorger).
- weak: mid with 15 more swaps: cuts Glint-Horn, Cool but Rude, Brallin,
  Spider-Man, Psychosis Crawler, Monument to Endurance, Bone Miser, Night's
  Whisper, Read the Bones, Cathartic Reunion, Thrill of Possibility, Big
  Score, Unexpected Windfall, Terminal Agony, Vandalblast for Incorrigible
  Youths, Necrogoyf, Skirge Familiar, Ravenous Bloodseeker, Goblin Lore,
  Fling, Bone Splinters, Shivan Dragon, Gonti, Archfiend of Despair, Demon of
  Catastrophes, Hollow One, Burning Inquiry, Wild Guess, Obelisk of Urd.
  Leaves 2 discard payoffs (Archfiend of Ifnir, Containment Construct).
- control: a second copy of base under another letter.

All 100 cards, B/R legal, 38 lands, no Game Changers (deck_check 0.4.4).
Test only, not audited.

Predictions, written before the run:
1. Totals order weak < mid < base <= strong, each step strict except
   base <= strong.
2. The two copies of base get identical scores on every measurable.

Disproved if: weak isn't strictly last, mid isn't strictly below base, or
the copies differ on any measurable. A tie anywhere in weak < mid < base
counts as a failure: the 3-point scale may not resolve it, which is itself
the finding.
