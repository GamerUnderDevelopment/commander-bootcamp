# Krenko, Tin Street Kingpin: build notes (v0.1.1 snapshot, build B)

Built 2026-12-26 from `eval/rules-snapshots/v0.1.1` only (RULES.md and field-manual read from disk). The build stamp in deck.deck.json was set by hand to 0.1.1/snapshot. No claims audit has been run yet: it is left for the maintainer's fresh agent.

## Decisions (my proposals, since the player could not sign off)

- **Bracket 2**, personal profile (Consistency mana profile, Archidekt export, target turn 7-8).
- **Commander**: Krenko, Tin Street Kingpin, {2}{R}, mono-red, not a Game Changer. No other card fits the name.
- **Template: 8x8.** In Drill 2 I split Krenko's attack trigger into three value sources: (1) Krenko attacking and surviving, (2) Krenko's power (it sets the token count), (3) the Goblin tokens. The Krenko-pump query (equipment and auras that pump, power doublers: 390 results) shares about 1% with the go-wide payoff query (348 results, 4 in common). With under 50% overlap the rules point to the 8x8. The signature package (Krenko power & armor) was chosen first.
- **Structure**: 37 lands, then Krenko power & armor 10, Goblin bodies 10, Goblin lords & anthems 9, Go-wide payoffs 5, Extra combats 5, Mana 6, Card advantage 7, Interaction & protection 10. Every package size has a reason saved in `packageWhy`.
- **Engine shape**: no Field Manual engine page fits. The tokens don't carry Krenko's trigger, so this is a contrast case for exponential spread, not an example of it. Krenko's output grows each turn, with every pump on him, and with every extra combat.
- **Key insight**: Goblin lords say "other Goblins", so they pump Krenko too. Shared Animosity, Two-Handed Axe, Most Valuable Slayer and Roar of Resistance trigger on attack alongside Krenko. If Krenko's trigger goes on the stack first, they resolve before it and raise the token count.
- **Fairness**: no infinite combos. I left out Thornbite Staff (it loops with Krenko, Mob Boss and a free sacrifice outlet), Aggravated Assault (it loops with Howlsquad Heavy at max speed), and Fable of the Mirror-Breaker / Combat Celebrant (copy and untap lines). No Game Changers (Jeska's Will left out). No extra turns, no land destruction. One tutor: Goblin Matron, a thematic tutor that finds Goblins.

## Win plan

- **Primary**: go wide. Krenko attacks every turn from turn 3-4, wearing armor and pumped, and makes 2, 3, 4 or more Goblins each attack. Lords and anthems (plus Trumpet Blast and Roar of Resistance) turn 15-25 Goblins into a lethal alpha strike. Extra combats (Karlach, Hexplate Wallbreaker, Relentless Assault, Seize the Day, World at War) add Krenko triggers.
- **Backup**: noncombat damage from the token count: Impact Tremors, Purphoros, General Kreat, Court of Embereth (monarch), and Goblin Bombardment as reach.
- **After a wipe**: the deck runs no wipe of its own creatures (Blazing Volley hits only opponents' creatures). The enchantment engines survive creature wipes, and Krenko rebuilds the board.
- **Target: turn 8 (untested).** This is on the Bracket 2 floor (8) and inside the player's 7-8 target. No goldfish games yet.

## Signature check (deck_check)

- Chance of holding what fires the signature by turn 3: **48%**. That counts 6 cards that work alone, all haste sources (Goblin Chieftain, Goblin Warchief, Howlsquad Heavy, Rising of the Day, Swiftfoot Boots, Hanweir Battlements). It is under the 80% target.
- Repeatable enabler on record: Krenko himself. From the turn after he lands he attacks every turn with no other card needed, and the trigger fires even when he is blocked. So the short number measures only whether he attacks on the turn he arrives.
- The signature is unproven until a goldfish game logs it firing.

## Profile checklist (for the auditor to confirm)

- Mana rocks: Sol Ring (exempt), Heraldic Banner (choose red: Krenko +1/+0, so one more Goblin per attack), Patchwork Banner (choose Goblin: Krenko +1/+1). Each has a note. Ruby Medallion is a cost reducer, not a rock. Expected: met.
- Target win turn 7-8: turn 8 (untested). Expected: met.
- Tutors: Goblin Matron only, which is thematic (finds a Goblin). Expected: met.
- Land destruction: none. Expected: met.
- Multi-card loops that need a board: none in the deck. Candidates were left out (see Fairness). Expected: met.
- Mana profile, Consistency: 30 Mountains plus 7 utility lands. Den of the Bugbear is the only land that can enter tapped, and it has a job (a Goblin manland). Castle Embereth enters untapped with a Mountain.
- Export: Archidekt.

## deck_check warnings ignored (the newer server checks things v0.1.1 doesn't ask for)

- "Lands: 37, profile minimum 38": landsMin is a newer profile field. Under v0.1.1, Drill 5 moves the template's numbers to fit the curve, with a reason recorded in `structureWhy`.
- "No synergy point has a Scryfall filter, so no synergy scores": synergy scores are newer and optional. v0.1.1 asks only for synergy points as text.
- "Value sources with no overlap test: The Goblin tokens themselves": that source *is* the main engine query that the other two were tested against, so it has no overlap figure of its own.
- The "Limited answers, not counted" note on U.S.S. Defiant: it phases out only Krenko, which is how the Field Orders describe it.
- The missing claims audit ERROR: it is left for the maintainer's fresh-agent audit, as instructed.

## Tool notes

- `deck_export` returned the Archidekt text but did not write a file, so I wrote export.txt myself from the text it returned.
- `deck_swap` "also" tags (for example Commander's Plate also tagged Interaction & protection) don't count toward the other package's slot total. Package counts are by primary slot only.
- No tool errors.
