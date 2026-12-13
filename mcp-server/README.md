# Commander Bootcamp MCP server

An MCP server for building Commander decks with Claude. It has two halves:

- **Knowledge, read-only.** The Standing Orders (`RULES.md`) and the Field Manual, bundled at build time. The server can read them and cannot change them.
- **Workshop.** Scryfall lookups, deck files, checks, the deck sheet, exports and playtest summaries.

It looks up every card on Scryfall rather than trusting memory. It keeps your deck in a plain JSON file, checks it against your structure and bracket, and records every swap with a reason.

## The Drills

The process is the eleven Drills in section 10 of the Standing Orders. They live in `RULES.md`, not in code; the server serves them one at a time through `get_build_context`, with the Standing Orders each drill cites and the Field Manual pages it names.

| Drill | What happens | Tools |
|---|---|---|
| 1 | Identify the commander | `card_lookup` |
| 2 | Name the engine and the roles it needs | `commander_profile`, `deck_plan` (engine) |
| 3 | Build the card pool, one role at a time | `scryfall_search`, `deck_plan` (pool) |
| 4 | Set the win plan and target turn | `deck_plan` (win plan) |
| 5 | Choose the template and confirm requirements | `player_profile` |
| 6 | Fill the deck | `deck_new`, `deck_swap`, `deck_plan` (considered) |
| 7 | Write the Briefing and Field Orders | `deck_plan` (fieldOrders), `deck_sheet`, `scryfall_links` |
| 8 | Check the deck and audit its claims | `deck_check`, `deck_plan` (claimsAudit) |
| 9 | Export | `deck_export` |
| 10 | Debrief | `playtest_summary`, `deck_log_game` |
| 11 | Tune | `deck_swap` |

There are four prompts. Each takes a `mode`: `cadet` (the default, explains its reasoning) or `officer` (orders only).

- **`start_session`** loads the Standing Orders and the Field Manual index.
- **`build_deck`** runs Drills 1 to 9. It stops at Drill 4 so you can pick the win plan, and at Drill 5 to confirm the template.
- **`tune_deck`** runs Drill 8.
- **`review_playtest`** runs Drills 10 and 11.

## Knowledge tools

All four are read-only.

- **`get_build_context`** takes a drill number and, optionally, the commander. It returns the drill, the player's saved profile (read from the local profile file on every call, never bundled), the Standing Orders it cites, the pages it names in full, the commander's live card text, and the rule and engine pages that share wording with that text.
- **`manual_list`**, **`manual_page`** and **`manual_search`** list, read and search the pages.

The bundle is built by `npm run sync-content` from an allowlist: `RULES.md`, `field-manual/index.md` and the pages in `field-manual/drills`, `rules`, `roles`, `engines`, `templates` and `intel`. Nothing else in the repo is copied. `npm run smoke-test` fails if a bundled page falls outside that list or if a knowledge tool could write.

## Notes on tools

- **`deck_check`** checks:
  - size, slot targets, color identity, legality and singleton
  - Game Changers, extra turns, mass land denial and tutors
  - your target win turn against the bracket floor
  - opening-hand land odds
  - whether the win pieces are in the deck and whether there's a backup win
  - that an engine is named and each of its roles has a card in the deck, including the roles its Field Manual page asks for
  - which wipe types the deck's protection answers, read from card text: destroy, exile, -X/-X and sacrifice
  - that every package has a saved query, and that at least one query uses an otag
  - that every package has considered-and-cut entries
  - that Field Orders are recorded
  - that a claims audit by a fresh agent is recorded: a missing audit or a self-check is an error, and so is a struck or corrected claim with no re-pick decision
  - that every keyword on the commander appears in a saved query
  - that the win plan names a path that works after the deck's own creature wipes
  - a profile checklist for the Drill 8 audit: each saved requirement, with every mana rock and its note (a noncreature artifact whose own text taps for mana; Treasure makers don't count), every tutor and its note (land searches don't count; the note says thematic or generic), and the target turn against the profile's; a requirement it can't read is printed as "Not recognized; check by hand", the mana profile and the export format; the audit record must mark each one met or missed
- **`deck_swap`** moves cut cards to the maybeboard and adds a dated history entry with your reason.
- **`deck_sheet`** writes a self-contained HTML sheet. It shows:
  - the win plan, with the target turn against the bracket floor, marked "(untested)" until three games are logged
  - synergy points and pool queries, linked to Scryfall
  - curve, pips, land sources, slots and synergy coverage
  - the deck list, with a Scryfall link per category
  - the checklist, games, history and the Archidekt export
  - The default look is a neutral layout. Commanders printed in the Star Trek sets get the Star Trek console look; a deck's `palette` changes colors only.
- **`card_lookup`** prints power, toughness and loyalty, for every face of a double-faced card.
- **`player_profile`** leaves `structure` unset until the player gives numbers ("Structure: not set (template default applies)"); `deck_check` then compares the deck with the default template and wants a reason for any change, and against a structure the player set it warns on every departure. It is saved to `~/.mtg-deck-mcp/profile.json`. Set `MTG_DECK_PROFILE` to save it somewhere else.

## Install

You need Node 20 or newer.

```bash
git clone https://github.com/GamerUnderDevelopment/commander-bootcamp
cd commander-bootcamp/mcp-server
npm install
npm run build
```

**Claude Code:**

```bash
claude mcp add mtg-deck -- node /absolute/path/to/commander-bootcamp/mcp-server/dist/index.js
```

**Claude Desktop:** edit `claude_desktop_config.json` (Settings → Developer → Edit Config):

```json
{
  "mcpServers": {
    "mtg-deck": { "command": "node", "args": ["/absolute/path/to/commander-bootcamp/mcp-server/dist/index.js"] }
  }
}
```

Once it's published to npm, both can use `npx -y mtg-deck-mcp` instead of a local path.

## Deck file

See `examples/picard.deck.json` for a full example. Card text is never stored in the file. It is fetched fresh from Scryfall every time, so errata and new rulings are always current.

```jsonc
{
  "name": "Deck name",
  "commander": ["Commander Name"],          // two entries for partners
  "bracket": 2,
  "description": "One-line pitch shown on the sheet",
  "structure": { "Lands": 38, "Mana advantage": 10, "Card advantage": 10, "Interaction": 15, "Plan": 26 },
  "synergyPoints": ["What the commander rewards, in plain words"],
  "engine": { "name": "…", "page": "engines/exponential-spread", "roles": [{ "role": "Multipliers", "cards": ["Card A"] }] },
  "pool": [{ "label": "Seek out payoffs", "slot": "Plan", "query": "id<=WUR f:commander -is:gamechanger o:\"second card each turn\"" }],
  "considered": [{ "name": "Some Card", "slot": "Plan", "why": "why it lost" }],
  "claimsAudit": { "date": "…", "by": "fresh agent", "struck": ["claim that didn't hold"] },
  "winPlan": { "primary": "…", "turn": 8, "backup": "…", "alternates": ["…"], "pieces": ["Card A", "Card B"] },
  "games": [{ "date": "…", "result": "2nd of 4", "notes": "…" }],
  "cards": [{ "name": "Sol Ring", "slot": "Mana advantage", "also": ["Card advantage"], "note": "optional" },
            { "name": "Island", "slot": "Lands", "qty": 3 }],
  "maybeboard": [{ "name": "Some Card", "note": "why it's here" }],
  "history": [{ "date": "…", "title": "…", "why": "…", "in": [], "out": [] }],
  "checklist": [{ "title": "Seek out", "items": ["Use **bold** for emphasis"] }],
  "synergies": [{ "label": "Draws", "pattern": "draws? (a|two) card", "field": "o", "minMv": 0, "help": "…" }],
  "palette": { "or": "#33c3ff" },           // optional CSS variable overrides for the sheet
  "topbar": "LCARS 47 · FEDERATION FLEET"
}
```

For `synergies`, `field` can be `o` (oracle text), `t` (type line), `n` (name) or `to` (type line, then oracle). Patterns are case-insensitive and multiline.

## Notes

- Scryfall asks for a User-Agent header and requests spaced at least 50 to 100 ms apart. This client spaces requests by 120 ms, retries on 429, batches 75 cards per lookup and caches results for the session.
- The bracket checks are heuristics. Two-card combos are not detected, so check suspicious pairs on [Commander Spellbook](https://commanderspellbook.com).
- The sheet loads its fonts from Google Fonts. Without a connection it falls back to system fonts.

MIT licensed. Card data © Wizards of the Coast, via Scryfall.
