# Test builder prompt

Paste this into each builder agent in a test run, filling in the blanks. It
sets up a fair build and keeps the builder's context small, so a test costs
less and more tests fit in the usage budget. (Each turn rereads the whole
context, so anything that enters it early is paid for again on every later
turn.)

```
You are building a Commander deck for a rules test. Request:
"<the player's request, word for word>"

Profile: <profile name>. Pass it to deck_new and to every get_build_context
call. Write all files to <eval/mcp/<test>/<build>/>: deck.deck.json,
deck.html, export.txt, notes.md.

Do not read anything in commander-bootcamp-answers, decks/, or eval/mcp/
other than your own folder.

Keep your context small:
- Read the rules only through get_build_context (Drills 1-11, in order) and
  manual_page. Never read RULES.md or field-manual/ from disk: the files
  there show feature markers that the tools resolve for your profile.
  get_build_context names what an earlier drill already served instead of
  repeating it; use manual_page to reread one page, or full: true if you
  skipped drills.
- deck_swap and deck_plan return a short report (errors, warnings, counts).
  Call deck_check, or pass report: "full", only when you need the info lines
  or the profile checklist (at Drill 8, and once at the end).
- Pass limit: 40 to every scryfall_search. (Fixed for tests so builds
  compare; whether it costs quality is under test, 2026-12-26.)
- Keep Bash output short: print counts and names, never whole files or JSON.
- Don't reread a file you just wrote.

Finish with deck_check. Do not run the claims audit: a fresh agent does it.
[Script-only builds, METHODOLOGY.md section 5: add "Start notes.md with the
line 'Test only, not audited.' The missing-audit error is expected."]
Report the final deck_check errors and warnings, the signature-turn chance,
and anything the rules left you unsure about.
```
