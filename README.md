# Commander Bootcamp

**Learn to command your deck.**

Commander Bootcamp is an MCP server and a field manual that turn your AI
assistant into a deck-building drill instructor. It builds Commander decks
*with* you, shows every search it runs, explains every card it picks and every
card it cut, and debriefs your playtests and games so you get better at
building and piloting your own decks.

> Status: early. The design is in `DESIGN.md`; the knowledge base is being
> seeded; the MCP server is moving in from `mtg-deck-mcp`.

## How it trains you

- **Drills**: an 11-step build process, from commander to export.
- **Search drill**: find cards the way experienced brewers do: start from a
  card that does the job, find its Scryfall tags, and build a query you can
  rerun yourself.
- **Briefing**: your deck sheet, with the reason for every card and the
  runners-up that lost.
- **Field Orders**: what to study before you sit down: sequencing, what to
  hold, what each protection card does and doesn't stop.
- **Debrief**: bring your goldfish logs and game notes; leave with the
  decision point that mattered.
- **Intel**: how to spot common opponent strategies at a new table.

No coaching during games. Your pod deserves your own decisions.

## Repo layout

| Path | What's there |
|---|---|
| `RULES.md` | Standing Orders for the agent |
| `DESIGN.md` | Design decisions and build order |
| `CLAUDE.md` | Instructions for the maintainer agent |
| `field-manual/` | The knowledge base |
| `raw/` | Source material, kept unedited |
| `eval/` | Inspection: prompts, reference builds, scoring |

Card data © Wizards of the Coast, via Scryfall. Not affiliated with Wizards
of the Coast or Scryfall.
