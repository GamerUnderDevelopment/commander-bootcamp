# Claims audit: Nashi, Searcher in the Dark: Spare Cards

Auditor: fresh agent that had not seen the build. Date: 2026-12-18.
Sources: `card_lookup`, `card_rulings`, `scryfall_search`, `deck_check`, `get_build_context` (step 8). Only the deck file was read directly.
Probabilities: hypergeometric on a 99-card library. Turn N counts 7 + N cards on the draw and 6 + N on the play; both are given where it matters.

## Struck claims

1. **Tamiyo Meets the Story Circle note:** "choose zero if you want to keep mayhem targets". Mayhem works only "if you discarded it this turn" (Sadistic Slash, Sandman's Quicksand). Chapter III resolves after your draw step on a later turn than chapter II's discards, so no mayhem card in the graveyard can still be cast by then. Strike the mayhem reason. The advice to choose zero or few targets still holds for Jace's five-card flip and for Vohar's sacrifice ability.
2. **Synergy point 4, for two of its five cards:** madness and mayhem interaction "is cheap to cast when it is the card being discarded". False for Sandman's Quicksand: mayhem {3}{B} (4 mana) costs more than the hard cast {1}{B}{B} (3 mana); you pay it to get the one-sided mode. False for Murderous Compulsion: madness {1}{B} equals its hard cost; it gains only instant timing. It is true for Circular Logic ({U} vs {2}{U}), Big Game Hunter ({B} vs {1}{B}{B}) and Sadistic Slash ({1}{B} vs {3}{B}).
3. **Interaction packageWhy:** "2 answers by turn 6 in most games". With 11 cards, P(2 or more in 13 seen) is about 44%; with Otawara counted (12) it is about 50%. Not "most games".

## Corrected claims

| # | Where | Claim | Corrected wording |
|---|---|---|---|
| 1 | packageWhy Nashi Connect; history "Cut the tutor" | "11 cards plus 2 lands (14 enablers counting My Precious): about 78%", and "lifting the signature chance over 80%" | 15 enablers: 11 in the slot, plus Rogue's Passage, Access Tunnel, Escape Tunnel and My Precious. deck_check gives 82% to hold one in 10 cards, but only about 10 can be used on turn 3 with Nashi cast on turn 2: Sailor, Aqueous Form, Cloak, Writ, Security Bypass, Key, Thieves' Tools (with its Treasure), Regalia, Kaito and Escape Tunnel. That is about 67% for a usable enabler by turn 3. Gossip's Talent (4 mana to reach level 2), Silent Arbiter (4), My Precious (3 plus equip 2), Rogue's Passage ({4} plus itself) and Access Tunnel ({3} plus itself) come online on turn 4-5 or later. |
| 2 | packageWhy Discard Outlets | "an outlet by turn 3 in about 9 of 10 games" | 16 outlets (10 plus Key, Kaito, 2 channel lands and 2 cycling lands): about 81% (play) to 84% (draw) by turn 3, so about 8 in 10. The channel lands cost {2}{U} / {2}{B} with Nashi out, so on turn 3 they use all your mana. |
| 3 | packageWhy Discard Payoffs | "one payoff by turn 4 in about 85% of games and two by turn 7" | 12 payoffs: about 74-78% by turn 4. Two by turn 7 (14 cards seen) is about 54% from draws alone. Nashi's hits raise it, since 8 payoffs are enchantments or legendary. |
| 4 | packageWhy Pillowfort | "one by turn 4 in about 75% of games, two by turn 8" | 9 cards (10 with Silent Arbiter): about 63-67% by turn 4. Two by turn 8 is about 41% from draws (higher with Nashi's hits, since all 9 are enchantment or legendary). The "8 of them enchantments" count is correct; Lulu is legendary, so all 9 can be taken. |
| 5 | packageWhy Card Advantage | lists Compulsion as card advantage; "about 6 extra cards by turn 7" | Compulsion's discard ability is card-neutral filtering; only its sacrifice ability nets a card. Key to the City needs {2} per draw. Tamiyo's Clues need {2} each. "About 6 extra cards" is an unverified estimate: label it as one. |
| 6 | packageWhy Protection; Teferi's Veil note; Field Orders (Pillowfort and protection) | "Nashi phases out after each combat, so sorcery-speed wipes miss it" | Teferi's Veil phases out only a creature that attacked, at end of combat, until your next untap step. It covers Nashi through opponents' turns after a turn Nashi attacked. It does not cover Nashi on a turn it did not attack, or before end of combat. |
| 7 | Field Orders, "Keep Nashi at 2 power" | "Writ of Passage, Thieves' Tools, Access Tunnel, Escape Tunnel and Gossip's Talent all check power" | Only Writ of Passage and Escape Tunnel need power 2 or less. Thieves' Tools, Access Tunnel and Gossip's Talent L2 still work at 3. One counter (from a missed hit or a nonland connive) costs only two enablers. |
| 8 | Synergy point 3 | "Payoffs that trigger on any discard (Faith, Feast, Monument, Tinybones)" | Faith of the Devoted, Feast of Sanity and Monument to Endurance trigger only when **you** discard; only Tinybones triggers on any player's discard. They work on other players' turns only through instant-speed outlets. |
| 9 | Win plan, backup | "Token air force: Drake Haven, Mysterio's Mirage, The Raven Man, Dying to Serve and Cryptcaller Chariot"; "Archnemesis drains 2 per attack" | Only the Drakes and the Raven Man's Birds fly. Mirage's 3/3 Illusions, the Zombies from Dying to Serve and Chariot, and Chariot itself (menace) are ground bodies, and the Zombies enter tapped. Silent Arbiter, if it is out, limits you to one attacker per combat, which caps this plan. Archnemesis drains 2 only when you attack the enchanted player; that can clash with Sword Coast Sailor, which wants Nashi to attack the highest-life opponent. |
| 10 | Moonstone, Harsh Mistress note | "Replay what you discard until end of your next turn: the discard costs no card" | You may exile the discarded card and play it until the end of your next turn, still paying its mana cost. A land needs a land drop. Madness cards are discarded into exile, so Moonstone never sees them. Moonstone and Currency Converter compete to exile the same discard. A mayhem card exiled this way can no longer use mayhem. |
| 11 | Field Orders, running the engine | "mayhem cards (Sadistic Slash, Sandman's Quicksand) are cast from the graveyard the turn you discard them" | True, but Sandman's Quicksand is a sorcery, and the mayhem ruling says timing rules still apply. Discard it during your own main phase with the stack empty. Only Sadistic Slash can be cast on opponents' turns. |
| 12 | Hissing Miasma, Blood Reckoning notes | "Each attacker drains 1" | "Its controller loses 1 life": no life gain. Only Revenge of Ravens drains (lose 1, gain 1). |
| 13 | Polluted Delta note | "Shuffles the library: harmless" | Nashi's mill doesn't care about order, but a shuffle undoes Aqueous Form's scry and Gossip's Talent's surveil. Crack Delta (and Escape Tunnel's fetch mode) before setting up the top. |
| 14 | structureWhy | "ten looters/rummagers" | Six loot or rummage outlets (Compulsion, Vohar, Rona, Kitsa, Jace, Currency Converter), plus Kaito's +1. Scuttletide, Call the Bloodline and Psychic Frog are discard-for-value outlets, and Tamiyo is a one-shot discard. |
| 15 | Archnemesis note; Field Orders | "Moves to whoever attacks you" | "You may attach it" to a player who attacks you: your choice, not automatic. |
| 16 | Considered: Oskar, Rubbish Reclaimer | "Strong but 5 mana" | Costs {1} less for each different mana value among cards in your graveyard, so in this deck it is often 2-3 mana. Cut it on other grounds. |
| 17 | Considered: Dihada's Ploy | "One-shot loot" | Has jump-start, so it can be cast twice. It is still not a permanent outlet. |
| 18 | Considered: Syr Konrad | "Only creature cards entering the graveyard count" | It also triggers on any other creature dying, tokens included, and on creature cards leaving your graveyard. The deck's Zombie, Drake and Bird tokens would feed it. The cut stands on curve and fit, not on this reason. |
| 19 | Considered: Koskun Falls | "needs an untapped creature tapped each upkeep, which fights Nashi attacking" | It needs any untapped creature you control tapped each upkeep, or you sacrifice it. It fights Nashi only when Nashi is your sole creature. |

## Confirmed claims (brief)

- Card notes checked against oracle text and true: Faith of the Devoted, Monument to Endurance (modes once each per turn; a fourth discard does nothing, per its ruling), Feast of Sanity, Tinybones, Drake Haven, Dying to Serve, Mysterio's Mirage, Archfiend of Ifnir, The Raven Man, Bone Miser, Cryptcaller Chariot (its tokens enter tapped and can crew only from the next turn), Compulsion (instant-speed outlet), Scuttletide, Call the Bloodline, Vohar, Rona, Kitsa, Jace, Currency Converter, Psychic Frog.
- Connect notes are true: Sword Coast Sailor works from the 99 and grants its trigger to "commander creatures you own"; ties count, because no opponent may have more life. Also true: Aqueous Form, Cloak of Mists, Writ of Passage (forecast from hand in upkeep), Security Bypass (connive adds a counter only on a nonland discard), Key to the City, Thieves' Tools, Brotherhood Regalia (equip legendary {1}), Gossip's Talent L2, Kaito, and Silent Arbiter (one blocker against menace means Nashi can't be blocked; it also limits your own attacks to one). Rogue's Passage, Access Tunnel and Escape Tunnel are true as written.
- Pillowfort: Propaganda; Collective Restraint at X = 2 (Island and Swamp types; the shocks and duals carry both); 2 + 2 = 4 per attacker when stacked. Marchesa's Decree, Revenge of Ravens, Lulu and Cunning Rhetoric are true as written.
- Phyrexian Arena, Black Market Connections (it is actually "one or more" modes, at your first main phase), Erebos. Sol Ring note: on turn 1 you tap the land for it and have {C}{C} left, so it nets one extra mana.
- Interaction notes: Imprisoned in the Moon, Feed the Swarm (creature or enchantment an opponent controls), Murderous Compulsion (madness gives instant timing), Sadistic Slash (mayhem {1}{B}), Circular Logic (madness {U}), Big Game Hunter (madness {B}), Sandman's Quicksand (a hard cast gives all creatures -2/-2, so it kills the 2/2 Nashi).
- Protection: Vanishing ({U}{U}, phasing beats destroy, exile, -X/-X and sacrifice); Reality Ripple (instant phasing); Swiftfoot Boots (hexproof, not shroud, so your own Auras still attach; no help against wipes); Lazotep Plating; My Precious (hexproof, can't be blocked, equip {2} and 2 life).
- Lands: Fetid Pools (cycling {2}), Barren Moor (cycling {B}), Otawara and Takenuma (channel costs {1} less per legendary creature you control).
- Synergy point 1: the deck has 41 enchantment or legendary cards (29 enchantments, 10 legendary nonland, 2 legendary lands). 1 - (58/99)(57/98) is about 66%, so "about 2-in-3" per 2-card mill is true. Synergy points 2 and 6 are confirmed. Synergy point 5 is confirmed as card text; it depends on opponents attacking (see below).
- Win plan, primary: the card math holds. Monument drains 3 per opponent once per turn, so a discard on each of four turns drains each opponent 12 a round in a four-player pod. Faith drains 2 per discard if you pay {1}. Feast deals 1 to a single target, not each opponent.
- After a wipe: holds. Faith, Feast (enchantments) and Monument (artifact) are noncreature, and so are the outlets Compulsion, Scuttletide and Call the Bloodline, plus the cycling and channel lands. A hard-cast Sandman's Quicksand kills Nashi, Tinybones, Raven Man, Vohar, Jace, Psychic Frog and all 2/2 tokens, but the drain engine keeps running.
- Signature byTurn 3: correct; Nashi has no haste and costs {U}{B}.
- Considered-and-cut reasons confirmed: Ensnaring Bridge, Sivitri (−3 is a Dragon tutor, −7 destroys all non-Dragon creatures), Web of Inertia (opponent "may" exile), Slip Out the Back (+1/+1 counter), Collector's Vault (pay 2, get 1 Treasure), Cultist of the Absolute, Aether Tunnel, Liliana's Caress, Containment Construct ("this turn" only), Court of Locthwain, Biting Rain, Ichor Slick, Broken Concentration.
- Field Orders on cycling and channel lands, Mysterio's Mirage at your end step, Dying to Serve once per turn, Faith and Drake Haven at {1} each, and "never hard-cast Quicksand": all true.

## Opponent-choice check

| Card | Role | Verb | Can they decline? |
|---|---|---|---|
| Marchesa's Decree | Pillowfort / "adds to the drain" | "Whenever a creature **attacks** you" | Yes: they can simply not attack you. It deters; don't count it as drain. |
| Revenge of Ravens | Pillowfort / drain | "Whenever a creature **attacks** you" | Yes, same. |
| Hissing Miasma | Pillowfort / drain | "Whenever a creature **attacks** you" | Yes, same. |
| Blood Reckoning | Pillowfort | "Whenever a creature **attacks** you" | Yes, same. |
| Lulu, Stern Guardian | Pillowfort | "Whenever an opponent **attacks** you" | Yes, same (no attack means no stun needed). |
| Cunning Rhetoric | Pillowfort / Card Advantage | "Whenever an opponent **attacks** you" | Yes. Its card advantage exists only if they attack you. |
| Archnemesis | Pillowfort / Card Advantage / backup drain | "Whenever a player **attacks** you, you **may** attach" | Moving it depends on their attack, which they can decline. The drain ("whenever **you attack** enchanted player") is your action. |
| Propaganda, Collective Restraint | Pillowfort | "can't attack you **unless their controller pays**" | Yes, they may pay. Intended. |
| Circular Logic | Interaction | "Counter target spell **unless its controller pays** {1} for each card in your graveyard" | Yes, if they have the mana (deck_check also flags it as a limited answer). |
| Marchesa's monarch | Card Advantage | Monarch passes on combat damage to you | Opponents choose whether to take it. |
| Tinybones ("including opponents' discards") | Payoff | ETB "each opponent **discards**" (forced); otherwise "whenever a player discards" | The ETB is forced. Later opponent discards are their choice or chance; count only your own. |
| The Raven Man | Payoff | "if **a player** discarded"; {3}{B},{T}: "each opponent **discards**" (forced) | Fine: your own discards fire it. |

No signature enabler depends on an opponent's choice. Sword Coast Sailor depends on life totals (opponents could gain life to shift who is highest; Erebos stops that), not on consent. The synergy point that pillowfort punishers "add to the drain" relies on cards opponents can decline: treat them as deterrents, not damage.

## Signature recount

Listed enablers: 15. Duplicates: none. Key to the City, Kaito and My Precious each appear once, though they sit in two slots.

| Enabler | Counts | Self-conditions (none need an opponent's consent) |
|---|---|---|
| Sword Coast Sailor | yes, repeatable | Nashi must attack the opponent with the most life (ties OK) |
| Aqueous Form | yes, repeatable | none |
| Cloak of Mists | yes, repeatable | none |
| Writ of Passage | yes, repeatable | power 2 or less |
| Security Bypass | yes, repeatable | Nashi attacks alone; its connive can push Nashi to 3 |
| Key to the City | yes, repeatable | needs a card to discard |
| Thieves' Tools | yes, repeatable | power 3 or less; 4 mana to cast and equip (the Treasure helps) |
| Brotherhood Regalia | yes, repeatable | 3 mana to cast and equip on Nashi |
| Gossip's Talent | yes, repeatable | power 3 or less; needs level 2 (4 mana total), so not by turn 3 |
| Kaito, Cunning Infiltrator | yes, repeatable | 3 mana; +1 each turn |
| My Precious | yes, repeatable | 5 mana to cast and equip; not by turn 3 |
| Silent Arbiter | yes, repeatable | relies on Nashi's menace; 4 mana; not by turn 3 |
| Rogue's Passage | yes, repeatable | {4} plus itself; not by turn 3 |
| Access Tunnel | yes, repeatable | power 3 or less; {3} plus itself; not by turn 3 |
| Escape Tunnel | yes, one-shot | power 2 or less; sacrifices itself |

Count: 15 valid enablers, 0 conditional on an opponent. deck_check: 82% to hold one in 10 cards. Usable by turn 3: 10 cards, about 67%. The repeatable-enabler note (Sword Coast Sailor, Key to the City) is true but understates it: 14 of the 15 are repeatable permanents.

## Package sizes

| Package | Size | Recorded reason | Check | Verdict |
|---|---|---|---|---|
| Nashi Connect | 11 (+4 counted) | 78% by turn 3 | 15 cards: 82% to hold one; usable by turn 3: about 67% | Corrected (count and chance) |
| Discard Outlets | 10 (+6) | 9 of 10 by turn 3 | 16 cards: 81-84% | Overstated; size adequate |
| Discard Payoffs | 12 | 85% by turn 4; two by turn 7 | 74-78%; two by turn 7 about 54% from draws | Overstated; Nashi hits help |
| Pillowfort | 9 (+Arbiter) | 75% by turn 4; two by turn 8 | 63-67%; two by turn 8 about 41% | Overstated |
| Card Advantage | 3 (+many "also") | about 6 extra cards by turn 7 | Estimate only; Compulsion is card-neutral | Unverified estimate |
| Mana Advantage | 1 | Sol Ring plus Treasure makers; the curve tops at 5 | True (Archfiend and Bone Miser are the 5s) | Confirmed |
| Interaction | 11 | 2 by turn 6 in most games | About 44% (50% with Otawara) | Struck |
| Protection | 6 | chosen by wipe type | Types correct; Teferi's Veil covers Nashi only after it attacked | Corrected |

## Anti-synergy with commander

- **Security Bypass:** its connive puts a +1/+1 counter on Nashi after a nonland discard, which switches off Writ of Passage and Escape Tunnel (the deck already notes this; discard lands).
- **Sandman's Quicksand (hard cast):** kills Nashi (already noted).
- **Polluted Delta and Escape Tunnel's fetch mode:** a shuffle undoes the Aqueous Form scry and Gossip's Talent surveil that set up Nashi's mill. Minor; crack them first.
- **Nashi's own counter clause:** after a hit that takes nothing (about 34% of hits), Nashi is 3/3, which turns off Writ and Escape Tunnel.
- **Sword Coast Sailor vs Archnemesis:** the two can point Nashi at different opponents. This is not against Nashi's text, but it forces a choice between connecting and draining.
- **Silent Arbiter vs the backup token plan:** one attacker per combat. Not against Nashi.

No card in the list undoes Nashi's mill-and-take. The deck avoids graveyard shufflers; Tamiyo's chapter III is "up to three" targets, so you can choose zero.

## Bracket findings (Bracket 2 rules)

- Game Changers: none. Checked against `is:gamechanger id<=ub` (40 results, none in the list); deck_check flags none.
- Two-card infinite combos: none found. Checked: Rona + Moonstone (Rona untaps per legendary spell, but each replay costs mana and Monument's Treasure is once a turn); Bone Miser + discard outlets (a land discard adds {B}{B}, but no outlet untaps for free); Key to the City (no untapper in the list); Currency Converter + Monument (once per turn). None loop.
- Extra turns: none.
- Mass land destruction: none. Imprisoned in the Moon can hit one land.

## Profile checklist

| Item | Verdict | Reason |
|---|---|---|
| No mana rocks that don't assist the plan (Sol Ring exempt) | **Met** | Sol Ring is the only rock and is exempt; its note gives a plan reason. Monument, Key to the City, Currency Converter and Thieves' Tools don't tap for mana themselves, so they are not rocks. |
| Target win turn 7-8 | **Met (untested)** | The deck targets turn 8; no goldfish game on record. The payoff-density numbers (about 54% for two payoffs by turn 7) make turn 8 optimistic without Nashi hits. |
| Tutors generally avoided; thematic OK; land fetches not tutors | **Met** | No tutors: Sivitri was cut. Polluted Delta and Escape Tunnel search for lands only. Takenuma returns from the graveyard, which is not a library tutor. |
| Bracket 2 land destruction: avoid leaning on repeatable loops | **Met** | No land destruction loop; Imprisoned in the Moon is a single, optional land answer. |
| Multi-card loops that need a board: avoid | **Met** | No loops found (see bracket checks). Monument's once-per-turn modes and Faith's {1} cost keep the drain linear. |
| Mana profile: consistency | **Met** | 16 nonbasic lands: mostly untapped or conditionally untapped U/B duals, Command Tower, a fetch, 2 cycling and 2 channel lands, plus 19 basics. Three colorless utility lands (Rogue's Passage, Access Tunnel, Escape Tunnel) are a small cost. Not checked against the mana-base drill page (out of auditor scope). |
| Export format: archidekt | **Not verifiable / open** | The audit did not run deck_export; the builder must confirm the export ran in archidekt format. |
