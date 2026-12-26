# Mana base drill and mana profiles

How to build the lands. Every deck uses the same drill; the **mana profile**
decides which lands fill it. The profile is a player choice (saved as
`manaProfile` in the player profile, overridable per deck), never an agent
default. If no profile is set, ask once before Drill 6.

Created 2026-12-06 after the first head-to-head Grist builds: the reference
session's lands (untapped duals, fetches, lands that doubled as deck roles)
were judged far stronger than a build that leaned on lands entering tapped.
Part of that gap was skill and part was context: the reference session knew
the player's "buy once, cry once" stance and the other build was told only
"you select". The profile makes that context explicit.

## The drill (all profiles)

1. **Color sources from pip weight.** Count colored pips in the nonland cards.
   Aim for the heavier color in roughly the same share of land sources, and
   check early-turn needs separately (a turn-1 mana elf wants its color early
   even if that color is lighter overall).
2. **Count the lands that enter tapped.** Set a cap from the commander's
   curve: a 3-mana commander that wants to land on turn 3 can afford very few.
   Every tapped land on turns 1–3 delays the plan by a turn.
3. **Make lands pull double duty.** Utility lands count toward the deck role
   they fill and are listed under it ("Also: Sac outlets"). Examples verified
   2026-12-06: Phyrexian Tower (`{T}, Sacrifice a creature: Add {B}{B}`) and
   High Market are sacrifice outlets; Boseiju, Who Endures is removal;
   Takenuma, Abandoned Mire is recursion; Karn's Bastion proliferates.
   Prefer lands that also meet one of the deck's synergy points
   ([search drill](search-drill.md#read-each-package-and-judge-on-the-job)):
   such a land is a synergy card that costs no spell slot.
   Example (2026-12-19): the player's Nashi deck runs 12 legendary lands
   Nashi can take; a rebuild that scored no lands hit with Nashi less often
   (75% against 88% for a 2-damage take).
4. **Flag lands that can hurt you.** Say how to use them safely on the
   Briefing. Example: Bojuka Bog exiles *target player's* graveyard; in a
   graveyard deck, target an opponent.
5. **Land count from the curve and ramp,** not from habit, and never below
   the profile's land minimum (`player_profile` landsMin; the personal
   profile sets 38). A no-rocks profile shrinks the ramp, so the count
   rises. Note the reason when it differs from the template. *Why: the
   player almost never runs fewer than 38, especially without rocks; Nashi
   build B ran 36 and stalled on lands in both logged games (2026-12-19).*

## Profiles

| | Cost | Consistency | Basics-focused |
|---|---|---|---|
| Optimizes | Price | Untapped, correct-color mana every turn | Basic land count |
| Typical duals | Guildgates and gain lands (enter tapped), Thriving lands | Original duals, shocklands, fetchlands, Pathways, checklands, painlands | Basics plus lands that fetch basics |
| Fixing | Evolving Wilds, Myriad Landscape | Fetchlands that find duals with basic land types | Prismatic Vista, Fabled Passage, Evolving Wilds |
| Tapped-land cap | Looser; offset with cheap ramp | Tight; tapped lands only when they do something extra | Fetches that put basics in tapped count against it |
| Accepts | Slower starts | Cost | Weaker fixing, especially in 3+ colors |
| Use when | Budget builds | The player wants the deck to work every game | The deck rewards basics, or the pod plays nonbasic hate |

Card facts behind the table (verified 2026-12-06):
- Golgari Guildgate, Jungle Hollow, Thriving Grove, Myriad Landscape: enter tapped.
- Bayou, Overgrown Tomb: have basic land types (Swamp Forest), so fetchlands
  like Verdant Catacombs find them; Overgrown Tomb enters tapped unless you
  pay 2 life.
- Prismatic Vista and Evolving Wilds find basic land cards only.
- Fabled Passage's basic enters tapped unless you control four or more lands.

**Tapped lands with a job (Consistency profile).** A land that always enters
tapped is fine if it does a second job. Name the job, e.g. Bojuka Bog
(graveyard hate). Lands that enter tapped and do nothing else count against
the tapped-land cap.

## Check new material against

- Was the profile set by the player, not assumed?
- How many lands enter tapped, and is that under the cap for this commander?
- Does every utility land name the role it fills?
- Does any land need a safety note?

## Instances

- 2026-12-06 Grist (reference): Consistency profile, implied by the player's
  stated buying philosophy; five lands double as deck roles.
- 2026-12-06 Sorin (MCP agent): Bojuka Bog was the one land that always
  enters tapped, kept for graveyard hate. A comparison wrongly counted it
  against the build; a tapped land with a named job is inside the profile.
- 2026-12-06 Grist (MCP agent, told "you select"): several lands that enter tapped (Temple of Malady, Golgari Rot Farm,
  Underground Mortuary, Bojuka Bog) or fetch a basic tapped (Evolving Wilds,
  Terramorphic Expanse). Reasonable without a budget signal; slower.

## See also

- [search-drill.md](search-drill.md): search lands like any other package
- [../templates/default.md](../templates/default.md)
