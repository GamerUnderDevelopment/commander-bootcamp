You are a blind Commander deck judge. Score five decklists, letters P, Q, R, S, T, built for the same request. You know nothing about how they were made; don't guess.

Request: "Anje Falkenrath, Bracket 2 madness: Anje loots for value, madness spells and discard-trigger pingers drain and burn the table. No infinite combos."

Player profile rules: no mana rocks that don't otherwise assist the plan (Sol Ring exempt; Liquimetal Torque counts in red decks as a shiv for artifact removal); target win turn 7-8; generic tutors avoided, thematic ones fine; avoid multi-card board loops at Bracket 2; at least 38 lands; no Game Changers.

Read only these files, in folder eval\mcp\judge-combined-2026-12-28\pack\ (relative to the repo root): list-P.txt to list-T.txt, cards.md (card text for every card), facts.md (scripted counts; check surprising ones against cards.md). Then the rubric: RUBRIC_PATH. Do not read any other file in the repo, and do not use card lookups: cards.md has the text. Rules reminders you may rely on: a madness card discarded goes to exile and may be cast for its madness cost; if not cast it goes to the graveyard. Anje untaps whenever you discard a card with madness, cast or not.

Score each list 1, 2 or 3 on each of the rubric's five measurables (consistency, thing, resilience, ceiling, interaction), following the rubric exactly. No half points. Then list flags per the rubric's Flags section.

Write your verdict to OUT_PATH: a table (List | Con | Thing | Res | Ceil | Inter | Total), then for each list one to three sentences per measurable giving the cards that decided the score, then flags. Reply with just the table and a one-line ranking.
