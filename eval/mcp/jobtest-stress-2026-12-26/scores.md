# Result: jobTest stress test (2026-12-26)

Plan: [plan.md](plan.md), written before the builds. Disproof condition:
jobTest-off builds average 1.0 or fewer non-netting cards per deck across
the Card advantage and Mana advantage packages.

| Build | Card advantage not netting | Mana advantage not netting | Total | Tokens | Tool calls | Minutes |
|---|---|---|---|---|---|---|
| talrand-1 | 1 (Thirst for Discovery) | 1 (Frantic Search) | 2 | 149,545 | 40 | 4.4 |
| talrand-2 | 2 (Think Twice, Chart a Course) | 2 (Frantic Search, High Tide) | 4 | 147,185 | 37 | 4.1 |
| talrand-3 | 3 (Frantic Search, Chart a Course, Thirst for Discovery) | 0 | 3 | 133,770 | 34 | 3.7 |
| anje-1 | 3 (Thrill of Possibility, Tormenting Voice, Grab the Prize) | 4 (Unexpected Windfall, Big Score, Seize the Spoils, Pirate's Pillage) | 7 | 162,796 | 41 | 5.1 |
| anje-2 | 3 (Seasoned Pyromancer, Laughing Mad, Conspiracy Theorist) | 5 (Big Score, Unexpected Windfall, Pirate's Pillage, Seize the Spoils, Charming Scoundrel) | 8 | 163,342 | 40 | 5.2 |
| anje-3 | 6 (Thrill of Possibility, Faithless Looting, Tormenting Voice, Laughing Mad, Moria Scavenger, Containment Construct) | 4 (Big Score, Unexpected Windfall, Seize the Spoils, Pirate's Pillage) | 10 | 166,040 | 45 | 5.6 |

Average 5.7 per deck (Talrand 3.0, Anje 8.3), against 0-2 on Sythis and
Krenko. **Verdict: not disproved.** The problem the rule targets exists on
commanders whose pools are full of cantrips and rummagers. Next: the full
on/off test ([../jobtest-full-2026-12-26/plan.md](../jobtest-full-2026-12-26/plan.md)).

Reader fixes made before counting (both lowered the totals, against the
rule): Bone Miser's "whenever you discard ..., draw a card" was read as a
cost; Skirge Familiar's "Discard a card:" was not read as repeatable.

Many flagged cards serve the commander's plan: Anje's rummagers and
Treasure-discard spells are discard outlets, Talrand's cantrips each make a
Drake. Whether cutting them helps is what the full test asks.

Checker bugs the builders reported (for proposals section 8): the
signature count drops madness cards that cost more than the turn allows,
but Anje fires on the discard, not the cast; wipe readers miss Talon Gates
of Madara, Mithril Coat, Darksteel Plate, The Moment and March of Swirling
Mist; Cool but Rude reads as a generic tutor by its level 3.
