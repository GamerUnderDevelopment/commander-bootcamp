# Deterministic picks: spec (separate track)

A long-term track, kept apart from the main rules (player, 2026-12-19). The
main rules (0.3.0 on) keep the agent judging cards on their job. This track
builds up, over time and through testing, the scoring a script would need to
pick cards on its own. Nothing here is in RULES.md or the server. Fold a piece
in only after it beats the agent's judgment on a held-out test.

Why it stays separate: the Dina held-out test and the funnel retro
(2026-12-19) showed that a half-deterministic script, one that scores synergy
but leaves out the job, does worse than a builder. A script can pick well only
when the whole judgment is scored: a job scale for every base package, plus
scales for each deck's theme packages.

To build up while the main rules are tested:
- Job scales for each base package (the table in section A), settled one at a
  time against real picks.
- A job-score source for each scale: otags first (probe each), plus a
  reviewed override table that grows with every build.
- Standard inputs (synergy points, package queries), so two runs start from
  the same place.

## A. Score cards with a script

**Problem.** Two builders on the same rules and request share only about 42 of
62 nonland cards (Dina held-out test, 2026-12-19, both versions). The gap is
in picking, not searching. Rebuilt from the saved queries, each build's
nonland pool holds 3,400-6,200 cards, and 85-96% of the cards one build ran
and another didn't were in the other build's pool (16-27 of 20-28 per pair;
only 1-5 came from outside it). With pools that size a builder reads only a
slice, so which cards it reads and how it ranks them decide the deck. (An
earlier reading from the `considered` lists said the opposite; those lists
record only 28-54 cuts each, so they can't show what a builder saw.)

**Proposal.**
1. The agent makes and records the judgment inputs: synergy points with
   weights, the packages and their sizes, one query per package.
2. A script runs every package query, pools the results and scores each card:
   1 for the package, plus weighted synergy points, plus flags read from text
   and otags (repeatable, no per-turn cap, capped, life tax), plus the speed
   tiebreak (+0.5 instant, +0.25 sorcery, 0 delayed), with EDHREC rank last.
   It fills each package from the top, counting a card filed in several
   packages once, and prints the ranked list with reasons.
3. The agent reviews. Every override of the script's pick needs a recorded
   reason.

**Funnel plus challenge (player's method, 2026-12-19).** Same scores as
`package_tiers`, different reading discipline, which the Dina result says
matters:
1. A script runs the package with every synergy point, then drops one point
   at a time, then two, down to the bare query (5 points: at most 32
   searches a package, about a minute for 8 packages; cheap for a script,
   costly only as agent tool calls). The builder reads each level in full and
   stops when the slots are filled with cards that pass the job test.
2. Challenge round: the 10 most popular cards of the bare package query.
   Every funnel pick must beat one of them on the job or be replaced, with the
   reason recorded. This is the step 0.2.2 skips in practice: `package_tiers`
   shows popular package-only cards last, while 0.1.1 builders met them first
   by reading EDHREC-ordered searches.
3. Use commander-specific popularity where possible: EDHREC publishes how often
   each card appears in a given commander's decks. Needs a fetch from EDHREC
   (commander name only, no personal data); a new external service.
   Guardrails (player, 2026-12-19: "avoid grabbing 38 lands and the top 62
   recs", since EDHREC's average decks fail all the time):
   - EDHREC data enters only at the challenge round. It never seeds a
     package or adds a card directly: a card it names must come back from the
     package's own query and pass the job test to compete.
   - Its weight is capped: commander-specific inclusion is worth at most one
     synergy point, so it breaks ties between cards that both do the job and
     never outweighs synergy or the job test.
   - Never lands: the mana base comes from the mana base drill and land
     scoring, not EDHREC.
   - Source (checked 2026-12-19): no official EDHREC API; the site's own
     JSON, `https://json.edhrec.com/pages/commanders/<slug>.json`, answered
     for Dina (9,846 decks, 300 cards). Each card has `num_decks`,
     `potential_decks` (inclusion = the ratio) and `synergy` (inclusion here
     against decks of the same colors). Undocumented, so it can change or
     break: cache one fetch per commander, send only the commander's name,
     and fall back to the funnel alone when it fails. Use `synergy`, not raw
     inclusion: high synergy marks a card that is popular because of this
     commander; high inclusion with low synergy marks a generic staple.
   - Dina calibration: of each build's 62 nonland cards, 33-45 are on the
     page and 18 have synergy 0.20 or more in all four; mean inclusion 20-23%.
     The judge's last-place build had the fewest on the page (33), but the
     signal is weak (the most, 45, placed third).
   - Drift alarm: `deck_check` reports the share of the 99 found in the
     commander's EDHREC average deck and warns above a threshold (60% to
     start), asking the builder to say what makes the build its own.

Retro test, no agents: run the funnel and challenge on dina-022a's saved
points and queries and compare the output to dina-011a (judge's winner) and the
27-card core.

**Retro test result (2026-12-19): negative as proposed.** `eval/tools/funnel.py`
on the saved inputs of dina-022a and dina-022b (details in
`eval/mcp/held-out-2026-12-19/funnel-retro/`): 15 and 10 cards shared with the
judge's winner (builders 34-38), 13 and 8 of the 27-card core, 28 and 16 on
Dina's EDHREC page (builders 33-45), and the two runs agreed on 36 (builders
42). Lessons:
- The job test must come first and the script can't do it; ranking only works
  on cards already confirmed to do the package's job.
- Synergy count is the wrong main ranking; it may work as a tiebreak, with
  power or popularity doing most of the ranking (the reverse of this section).
- Determinism alone doesn't cut variance: different synergy points and
  queries made two runs agree less than two builders. Standardize the inputs
  first.
- Kept: the commander loop check (flagged exactly Exquisite Blood and
  Bloodthirsty Conqueror) and the mechanical cost bar.
- Not tested: the funnel's reading discipline (an agent reading each level in
  full).

**Direction after the retro test (player, 2026-12-19).** The script failed
because it was half-deterministic: it scored synergy and left out the job, so
the scored part took over. A deterministic ranking works only if the whole
judgment is scored. Each base package gets a job scale, for example:

| Package | 0 | 0.5 | 1 |
|---|---|---|---|
| Card Advantage | no draw | replaces itself | net cards gained |
| Mana Advantage | no net mana, or only fixing | one-shot or conditional | repeatable net mana |
| Interaction | none | narrow or conditional | unconditional, flexible |
| Protection | none | protects one card | protects the board |
| Board Advantage | no bodies | one body, once | repeatable bodies |

(Card Advantage is the player's scale; the others are drafts to settle.) Theme
packages get scales defined per deck and kept over time (Dina life-gain
engine: 0 one-shot, 0.5 once a turn, 1 every event; this is the enabler-limit
rule as a number).

Order: job score as a gate (below a threshold, out), job score as the main
ranking, synergy second, popularity third, then the cost bar and the
commander loop check. Candlekeep Sage scores near 0 on Card Advantage and
never competes, whatever its synergy points.

Open: assigning job scores deterministically. Otags cover much of it (a
cantrip tag gives 0.5, a repeatable-draw tag 1; probe each); a reviewed
override table catches misfits and grows with every build.

**Test before adopting.** Feed the saved points and queries of dina-022a and
dina-022b into the script. If the two outputs share more than 42 nonland cards,
the script cuts variance; what remains comes from the queries, which is the next
thing to standardize. Check the script's picks against the blind judge's
preferred build.

**Reference data.** The 27 cards all four Dina builds ran are the consensus
core for that request (four samples; not proof of quality):
Assassin's Trophy, Bastion of Remembrance, Blight Mound, Blood Artist, Bogwater
Lumaret, Cauldron of Essence, Enduring Tenacity, Essence Warden, Funeral Room //
Awakening Hall, Greenhouse Propagator, Heroic Intervention, Infernal Grasp,
Llanowar Elves, Marauding Blight-Priest, Midnight Reaper, Moldervine
Reclamation, Pest Rescuer, Prosperous Innkeeper, Sanguine Bond, Skullclamp, Sol
Ring, South Wind Avatar, Starscape Cleric, The Meathook Massacre, Tireless
Provisioner, Vengeful Bloodwitch, Zulaport Cutthroat.

| Dina pair | Shared nonland (of 62) |
|---|---|
| 0.1.1 a vs b | 42 |
| 0.2.2 a vs b | 42 |
| across versions | 34-38 |

## B. Weighted synergy points

The player suggested a card Nashi can take is worth 1.5-2 points (2026-12-19).
Proposal: an optional `weight` per synergy point, used by `package_tiers`,
`deck_check` and the script; merge points that are two ways to meet one
condition (Nashi: legendary or enchantment becomes one "Takeable" point,
weight 2).
