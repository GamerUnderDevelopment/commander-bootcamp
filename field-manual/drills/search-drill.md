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

## Query anatomy

| Piece | Job |
|---|---|
| `id<=WUB` | within the commander's color identity |
| `f:commander` | legal in Commander |
| `-is:gamechanger` | Bracket 1–2 |
| `otag:...` | function, as tagged by people (catches odd wordings) |
| `o:"..."` | exact rules-text phrase (catches untagged new cards) |
| `order=cmc` | read by curve; look past the first page |

## Check new material against

- Did every package start from a saved query, not memory?
- Was the tag probed against an exemplar, with a positive control?
- Is there an `o:` fallback for untagged new cards?

## Instances

- 2026-12-06 Locutus: reference build used no otags; reducers from memory
  missed Voyager Quickwelder, Urza, Lord Protector, Shuri, Starnheim Courser,
  Chief Engineer, Stenn and Artificer Class.
- 2026-12-06 Locutus: `otag:token-doubler` (9 results in Esper) found Ojer Taq,
  Deepest Foundation (triples creature tokens), Elspeth, Storm Slayer,
  Exalted Sunborn and Anointed Procession; the reference had only Mondrak.

## See also

- [event-chain.md](event-chain.md): search each step of a trigger's chain
- [../roles/tag-registry.md](../roles/tag-registry.md)
