# Search drill: from an exemplar card to a saved query

How to find every card that does a job, instead of the cards you happen to
remember. This is the player's own method (Cody), written down after the
Locutus build picked cost reducers from memory and missed seven of them.

## The drill

1. **Pick an exemplar.** A card that does the job and nothing else.
   Etherium Sculptor ({1}{U}, "Artifact spells you cast cost {1} less to
   cast") is a clean exemplar for artifact cost reduction. Urza, Lord
   Protector is not: it also discounts instants and sorceries and drags in
   extra tags.
2. **List its tags.** Read the exemplar's function tags on Scryfall Tagger.
   (Tags don't appear in normal card lookups.)
3. **Probe each candidate tag** against the exemplar:
   `!"Etherium Sculptor" otag:<tag>`. If the card doesn't come back, the tag
   doesn't apply, however much its name suggests it should.
   *Positive control:* a probe that returns nothing only counts if the tag
   itself returns cards in a broad search. Otherwise you may have a misspelled
   tag or a tool error.
4. **Climb the ladder.** Count each tag that contains the exemplar inside
   your real filters, narrowest to widest. Use the **narrowest tag that still
   matches the intent**. Skim the parent once for a sibling worth adding with
   `OR`.
5. **Check against known cards.** Every card you already know belongs should
   appear. If one is missing, add a tight `o:` phrase as a fallback; new cards
   can sit untagged for a while.
6. **Save it**: exemplar, chosen tag, parent, fallback phrase, count, date.
   Put the query on the deck's Briefing so the player can rerun it, and add
   new tags to `../roles/tag-registry.md`.

## Worked example: cost reducers for an Esper artifact deck (2026-12-06)

Filters: `id<=wub f:commander -is:gamechanger`

| Tag | Contains Etherium Sculptor? | Results |
|---|---|---|
| `otag:cost-reducer-artifact` | yes | 18 |
| `otag:cost-reducer` (parent) | yes | 166 |
| `otag:ramp` | **no** | 788 |

- Reducers are **not** tagged `ramp`, even though players think of them that
  way. Assuming otherwise misses every one.
- The parent adds tribal, color, instant/sorcery and equip discounts: noise
  for this deck.
- The narrow tag found what phrase searches missed: Chief Engineer
  (artifact spells have convoke), Stenn, Paranoid Partisan, Artificer Class,
  Cloud Key (odd wording), Võx (undaunted).

Final query:

```
id<=wub f:commander -is:gamechanger
(otag:cost-reducer-artifact OR o:"artifact spells you cast cost")
```

Keep the broad sweep (`o:"cost {1} less"`, 96 results here) as a **separate
review pass**, not inside the main query, so the noise is skimmed on purpose.

## Search the commander's own text first

Before any package search, save one query for each keyword, trigger and
activated ability on the commander, including both faces of a double-faced
card. Use the `commander_profile` suggestions as the starting point, then
run the drill above on each one.

Example (2026-12-06): Sorin of House Markov has lifelink and extort on the
front face. `id<=wb f:commander keyword:extort` returns 17 cards; a build
that skips it treats Sorin as a plain life-gain commander.

## Who chooses?

When a package depends on another player doing something (searching,
scrying, surveilling, drawing, sacrificing, attacking, casting), read each
card's verb before counting it:

- **No choice** ("searches", "scries", "sacrifices"): the card counts toward
  the package.
- **Their choice** ("may", "unless", "chooses", an opponent picking between
  modes): the card is an optional enabler. Assume they decline whenever
  declining hurts you. If it stays in the deck, its note says what it still
  does when they decline.

Save the mandatory query separately and note its count.

An exchange is not a give-away: it needs a target the opponent controls.
Count only outright give-aways toward the route and list exchanges as
conditional, with what they need.

A permanent that makes **its controller** act is mandatory once an opponent
controls it. That route takes two cards, so it is two packages with two
queries and two counts: the permanents, and the ways to give one away. Label
the first package by everything it covers (for River Song: "Permanents that
make their controller scry, surveil or search", not "scry permanents").

Example (2026-12-08): River Song, blue-red, Bracket 2. Her Spoilers ability
triggers whenever an opponent scries, surveils or searches their library.

| Query (inside `id<=ur f:commander -is:gamechanger`) | Results |
|---|---|
| Mandatory: `o:"its controller searches" or o:"each player searches" or o:"target player scries" or o:"they scry"` (plus the same verbs for "each opponent", "target opponent", "that player" and surveil) | 4: Field of Ruin, Magmatic Hellkite, Kozilek's Command, Ingenious Mastery |
| Give a permanent away: `otag:donate` (exemplar Donate, probed) | 16 |
| Permanents that make their controller scry: `otag:repeatable-scry` (exemplar Eyes Everywhere, probed) | 87 |
| Permanents that make their controller surveil: `otag:repeatable-surveil` (exemplar Think Tank, probed) | 44 |

The mandatory query is phrase-only: no otag was found for "an opponent
scries or searches". Read every result, because the tags are broad:

- Kozilek's Command needs two colorless mana and a chosen mode, and
  Ingenious Mastery scries only when its alternative cost is paid.
- `otag:donate` includes cards that give away only creatures (Wrong Turn),
  only Horses (Bill Ferny, Bree Swindler), everything you control (Sky
  Swallower), or that exchange and so need a target the opponent controls.
- The scry and surveil tags include activated abilities and "whenever you
  cast" triggers. Only a trigger that happens without its controller's
  choice (Think Tank, Eyes Everywhere: "At the beginning of your upkeep")
  is mandatory for the opponent who receives it.
- Eyes Everywhere is a fifth card that works alone: it scries each upkeep
  and can exchange itself for a nonland permanent for {5}{U}. The phrase
  query misses it because its text never names an opponent.

*Correction, 2026-12-08: this page first said no otag existed for giving a
permanent away, from a phrase search that found 6 cards. A fresh-agent build
probed the three tags above. The claim was struck.*

| Card | Verb | Counts? |
|---|---|---|
| Field of Ruin | "Each player searches" | yes (it also shuffles your own library) |
| Magmatic Hellkite | "Its controller searches" | yes |
| Cleansing Wildfire, Price of Freedom, Ghost Quarter | "Its controller may search" | optional |
| Volatile Fault | "That player may search" | optional |
| Krenko's Buzzcrusher | "its controller may search" | optional |
| Myr Custodian | "each opponent may scry 1" | optional |
| Eager Construct | "each player may scry 1" | optional |
| Think Tank | "At the beginning of your upkeep, surveil 1" | yes, once an opponent controls it |
| Eyes Everywhere | "At the beginning of your upkeep, scry 1" | yes, once an opponent controls it; it can exchange itself |

## Search for token makers

When an ability names a kind of permanent, a search for cards of that kind
never returns the cards that **create tokens** of that kind. Run a second
query on the token's name or the keyword that makes it, and check with
`card_rulings` that the token counts before relying on it.

Example (2026-12-09): Tetzin, Gnome Champion fires on a double-faced
artifact entering. The Incubator token is one: `t:incubator is:token` returns
"Incubator // Phyrexian", a Token Artifact that transforms into a Token
Artifact Creature. Every card with incubate (`o:incubate`, 17 in `id<=wur`)
is a Tetzin enabler; a search for double-faced artifact cards returns none
of them. Confirmed by the player and by the token search.

## Probe a stat

To confirm a number `card_lookup` doesn't show, search the exact name with
the stat filter: `!"Card Name" loy=3`. A match confirms it; no match means
it's wrong. Works for `loy=`, `pow=`, `tou=`, `mv=`.

Example (probed 2026-12-06): Sorin, Ravenous Neonate's 3 loyalty.

| Probe | Result |
|---|---|
| `!"Sorin of House Markov" loy=3` | 1 match: confirmed |
| `!"Sorin of House Markov" loy=4` | no match |
| `!"Sorin of House Markov" pow=1` | 1 match (front face, a 1/4) |
| `!"Sorin of House Markov" mv=3` | no match (the card costs {1}{B}) |

Either face's name works for a double-faced card. `card_lookup` now prints
power, toughness and loyalty for every face, so the probe is the fallback for
anything it still leaves out.

## Query anatomy

| Piece | Job |
|---|---|
| `id<=WUB` | within the commander's color identity |
| `f:commander` | legal in Commander |
| `-is:gamechanger` | Bracket 1–2 |
| `otag:...` | function, as tagged by people (catches odd wordings) |
| `keyword:...` | a keyword ability on the card (extort, lifelink) |
| `loy=`, `pow=`, `tou=`, `mv=` | stat probes on an exact name |
| `o:"..."` | exact rules-text phrase (catches untagged new cards) |
| `order=cmc` | read by curve; look past the first page |

## Check new material against

- Does every keyword, trigger and ability on the commander have its own
  saved query?
- Did every package start from a saved query, not memory?
- Was the tag probed against an exemplar, with a positive control?
- Is there an `o:` fallback for untagged new cards?
- If a package needs an opponent to act, was each card's verb read, and is
  the mandatory count saved apart from the optional cards?
- Is a two-card route saved as two packages, each labeled by everything it
  covers?

## Instances

- 2026-12-06 Locutus: reference build used no otags; reducers from memory
  missed Voyager Quickwelder, Urza, Lord Protector, Shuri, Starnheim Courser,
  Chief Engineer, Stenn and Artificer Class.
- 2026-12-06 Locutus: `otag:token-doubler` (9 results in Esper) found Ojer Taq,
  Deepest Foundation (triples creature tokens), Elspeth, Storm Slayer,
  Exalted Sunborn and Anointed Procession; the reference had only Mondrak.
- 2026-12-07 River Song: two reference builds, and the first drafts of the
  builds here, used land destruction that offers a basic land as a way to
  make opponents search. The audits found 8 of 10 of those cards say "may
  search". The search matched the word "search" and never asked who chooses.

## See also

- [event-chain.md](event-chain.md): search each step of a trigger's chain
- [mana-base.md](mana-base.md): lands are a package too; the mana profile decides which
- [../templates/index.md](../templates/index.md): a two-card route is two packages, which points to the 8x8
- [../roles/tag-registry.md](../roles/tag-registry.md)
