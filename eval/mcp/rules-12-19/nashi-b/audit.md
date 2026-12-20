# Claims audit: Nashi, Discard and Pillowfort (Drill 8)

Fresh agent that had not seen the build, 2026-12-19. Every card in the 99, the
lands, and 60+ of the 71 considered cards were checked with `card_lookup`;
rulings via `card_rulings` (Call of the Ring, Silent Arbiter, Nashi, Teval's
Judgment; the Ring emblem text via the "The Ring" emblem card).

**Summary: 1 struck, 18 corrected. No card's only reason was struck; no swaps needed.**

## Struck
1. **Key to the City**: "Minamo can untap it for a second draw." Minamo,
   School at Water's Edge untaps target *legendary* permanent; Key to the City
   is not legendary. Struck from the note. Key keeps its slot (outlet, Nashi
   unblockable, draw on untap).

## Corrected
1. **My Precious // Allure of Power**: Allure's extra cost is sacrificing any creature, not only a token.
2. **Rona**: "about half this deck is legendary" is wrong. It is 24 of 63 nonland cards (about 38%), plus Nashi. Legendary lands are played, not cast.
3. **Jet Medallion**: discounts only the *black* removal. Bind the Monster, Imprisoned in the Moon and Counterspell are blue.
4. **Black Market Connections**: you choose one *or more* modes each first main phase, not one.
5. **Win plan afterWipe / Interaction reason**: "the deck's one wipe, Meathook" is wrong. **Sivitri's -7 destroys all non-Dragon creatures, Nashi included.** The noncreature drains survive it.
6. **Win plan backup**: Scuttletide's Crabs are 0/3 (1/4 with delirium). They block; they are not a clock.
7. **Signature / Nashi Connect reason**: 82% by turn 3 is the chance to *hold* an enabler. With Nashi on turn 2 and three lands on turn 3, only 8 of the 15 make her unblockable that turn (Aqueous Form, Aether Tunnel, Sword Coast Sailor, Security Bypass, Brotherhood Regalia, Key to the City, Kaito, The Black Gate), **about 59%**. The rest need more mana or a turn: Thassa and Gossip's Talent need 4-5 mana, My Precious 5, Bilbo's Ring 7, Silent Arbiter 4, and Minas Morgul 5 plus a land that entered tapped. The Destined Thief's tap ability has to wait a turn.
8. **Discard Payoffs reason**: "every payoff makes a body or drains" is wrong. Moonstone and Archfiend of Ifnir do neither.
9. **Pillowfort reason**: the token payoffs block, but Raven Man's Birds can't block.
10. **Field Orders, turn 1-2**: every looter costs 2, so on turn 2 you cast a looter *or* Nashi, not both, unless Sol Ring came down on turn 1.
11. **Field Orders, Collective Restraint**: Urborg alone gives only Swamp (X=1). Urborg needs an Island beside it. A dual with both types does the job alone.
12. **Considered, Library of Leng**: leave-graveyard payoffs do *not* trigger, because the card never reaches the graveyard. It also applies only to discards caused by effects, not to discard costs (Compulsion, Key, Scuttletide).
13. **Considered, Prosperous Thief**: Nashi is a Rat **Ninja** Wizard. Cast normally, Thief makes a Treasure on every Nashi hit, so the ninjutsu objection doesn't apply.
14. **Considered, Hard Cover**: the creature can still attack. It loots or attacks, not both.
15. **Considered, Swiftfoot Boots**: grants hexproof *and* haste.
16. **notes.md**: 49 of 63 nonland cards are legendary or enchantment (62 of 99), not 48 (61).
17. **notes.md**: two lands always enter tapped (Minas Morgul, Valgavoth's Lair), not three. Barad-dûr, The Black Gate (unless you pay 3 life), Sunken Hollow, Darkslick Shores and Drowned Catacomb enter tapped on a condition.
18. **History structureWhy**: "Mana Advantage adds 6 cards (13 counting side jobs)" should be 9 (6 plus Currency Converter, Teval's Judgment, Monument). Left in the history text and corrected here.

Also added to notes (omissions, not counted): The Black Gate enters tapped unless you pay 3 life; Raven Man's Birds can't block.

## Confirmed (highlights)
- **Silent Arbiter plus menace makes Nashi unblockable.** Menace needs two or more blockers and Arbiter allows only one per combat. card_rulings has no ruling; this follows from the two texts.
- Ring emblem: level 1 legendary and can't be blocked by greater power; level 2 loot on attack; level 4 each opponent loses 3 when the Ring-bearer connects. You must choose a creature if you control one. Cast on turn 3, the Ring reaches level 4 at the turn-7 upkeep.
- Faith of the Devoted, Tinybones ("whenever a player discards"), Monument to Endurance (each mode once a turn), Feast of Sanity, Teval's Judgment, Fang: all as written.
- Mill odds: about 86% to take a card at 2 power and 95% at 3 (62 of 99 cards are takeable).
- Kefnet's and Bontu's Monument counts (8 blue and 9 black creature spells, counting Nashi) are correct.
- Sapphire Medallion: 28 of 63 nonland spells are blue, plus Nashi. "About half" holds.
- Kaito Shizuki's emblem is a generic tutor (any blue or black creature card), so cutting it was correct.

## Cards to reconsider (no swap made)
- No card lost its only reason.
- **Prosperous Thief** (considered, not in the deck): the cut reason was half wrong. It makes a Treasure on each Nashi hit. It is still not legendary or enchantment, so it lowers Nashi's hit rate. Worth a second look if the deck needs mana for the turn 7-8 target.
- **Sivitri**: the +1 tax is a fair reason to keep it, but the pilot must know the -7 kills Nashi. Never use it while she is the clock.

## Drill 8 brief items
- **Choices the opponent controls:** Propaganda and Collective Restraint say creatures "can't attack you unless their controller pays", so attackers can pay through. Sivitri's +1 can be paid through with 2 life. Oath of Liliana lets each opponent sacrifice "a creature of their choice". Lulu (stun), Silent Arbiter, both Vows and Liliana's +1 give no choice.
- **Signature recount:** 15 enablers, none counted twice. Call of the Ring and Shizo are correctly conditional. Sword Coast Sailor and The Black Gate need Nashi to attack the player with the most life, which is the pilot's choice.
- **Package sizes against their reasons:** they hold, apart from corrections 7-9 and the turn-3 caveat.
- **Cards that work against Nashi's text:** Sivitri's -7 and Meathook at X of 2 or more kill her. A Vow on Nashi grows her, and so does a nonland discard from Security Bypass's connive. Abstergo exiles every graveyard. Tamiyo chapter III can shuffle away up to three graveyard cards (optional; you can choose zero).
- **Bracket findings (Standing Orders 6):** no Game Changers (checked against is:gamechanger), no extra turns, no mass land destruction, no two-card infinite found. Sivitri is the only tutor flag, and it has no target.

## Profile checklist
| Item | Result | Why |
|---|---|---|
| Mana rocks | **met** | Only Sol Ring (exempt; its note names the ramp target). The Medallions have no mana ability. Page is a creature. Currency Converter and Monument make Treasure. |
| Win turn 7-8 | **MISSED** | Targets turn 9, untested. Smallest change on record: Sivitri and Candlekeep Sage out, Arcane Signet and Talisman of Dominance in, each noted as ramping Faith plus an outlet on turn 3. Player decides. |
| Tutors avoided | **met** | Sivitri's -3 finds only Dragons and the 99 has none. Kaito Shizuki was cut. |
| B2 land destruction | **met** | None. Imprisoned in the Moon destroys nothing. |
| Multi-card loops | **met** | None found. Minamo and Rona untaps are once per turn or once per cast. |
| Mana profile: Consistency | **met** | Untapped duals. The two always-tapped lands have second jobs. Several more enter tapped on a condition (correction 17). |
| Export: archidekt | **met** | export.txt is in Archidekt category format. |
