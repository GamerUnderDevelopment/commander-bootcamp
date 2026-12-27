Test only, not audited.

# Anje Falkenrath: Madness Drain (Bracket 2), profile test-jobtest-move

Built 2026-12-27 with mtg-deck 0.4.3 (jobTest on, jobTestMove on). The player was unavailable, so each sign-off below is a proposal I made in their place.

## Sign-offs I made for the player (proposals)

- **Bracket:** 2, as the request asked. No Game Changers, no two-card infinite combos. Anje's untap needs a fresh madness card for each untap, so the chain always ends.
- **Commander:** Anje Falkenrath. Only one card has that name.
- **Win plan:** discard drain. Payoffs that fire on every discard (Glint-Horn Buccaneer, Brallin, Feast of Sanity, Cool but Rude, Magmakin Artillerist, Monument to Endurance, Faith of the Devoted, Spider-Man New Champion, Tinybones Pocket Nuisance) plus Anje's rummage chain and wheels. Backup: X drain and burn (Exsanguinate, Comet Storm, Fateful Showdown, Wound Reflection, madness burn). Target turn 8 (untested). Other plans looked at and turned down: madness Vampire beatdown, and reanimating discarded big creatures.
- **Template:** 8x8. The two value sources (the rummage, which needs discard payoffs, and the madness untap, which needs madness cards) shared 0% of their query results. Lands 38 (profile minimum). After the job test: Madness 12, Discard payoffs 9, Hand refill 7, Discard outlets 10, Mana 3, Interaction 10, Protection 5, Finishers 5.
- **Mana profile:** Consistency (from the profile): shock land, pain land, check lands, fetches. Only Graven Cairns needs a filter payment; no land always enters tapped.
- **Tutor:** I kept Cool but Rude. Its level 3 is a generic tutor, which the profile marks as a miss. The card is here for its level 2 payoff (2 damage to each opponent per discard). The Field Orders say never to take level 3. The player should decide whether to swap it.

## Job test: moved before cutting

| Card | From | To | Job it does there |
|---|---|---|---|
| Collector's Vault | Mana | Discard outlets | Rummages every turn: fires each discard payoff and the madness untap |
| Big Score | Mana | Discard outlets | Discards as an extra cost at instant speed (fires the payoffs; a madness card discarded to it untaps Anje) |
| Unexpected Windfall | Mana | Discard outlets | Same as Big Score |
| Pirate's Pillage | Mana | Discard outlets | Discards as an extra cost (sorcery speed) |
| Seize the Spoils | Mana | Discard outlets | Discards as an extra cost (sorcery speed) |
| Fateful Showdown | Hand refill | Finishers | Burn equal to hand size plus a mass discard that fires every payoff |

All five Mana cards spend more mana than they return, so they failed Mana's job (net mana). Fateful Showdown nets minus one card, so it failed Hand refill's job (net cards).

## Job test: cut

- Professional Face-Breaker (Mana): it makes Treasure only on combat damage, and this deck seldom attacks. It does no plan package's job.
- Pirate's Pillage (moved to Discard outlets, then cut as that package's weakest card): a 4-mana sorcery, while Big Score and Unexpected Windfall do the same at instant speed.

Replacements: Skirge Familiar went to Mana (each discard adds {B}). Phyrexian Arena went to Hand refill.

Other change: Lightning Greaves out, Champion's Helm in. The shroud would stop the other Equipment from attaching to Anje.

## Open questions

- Is 3 Mana cards plus Treasures from the outlets enough to land Anje on turn 3 and payoffs on turns 4-6? Not goldfished.
- Tibalt's Trickery is flagged as optional for the opponent ("may cast" the replacement), which is correct. It is still the deck's only counterspell. Talon Gates of Madara (instant-speed phasing for {4}) is the only answer to exile and sacrifice wipes, and deck_check reads only Tibalt's Trickery as a wipe answer.
- The win turn has not been goldfished, and the signature has not been logged firing.
