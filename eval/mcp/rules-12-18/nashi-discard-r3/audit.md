# Claims audit: Nashi, Discard in the Dark (nashi-discard-r3)

Auditor: fresh agent, has not seen the build. Date: 2026-12-18.
Sources: `card_lookup`, `card_rulings`, `scryfall_search`, `deck_check`, `get_build_context` step 8, `manual_page drills/mana-base`. Every card in the 99 and every considered-and-cut card was looked up.

**Struck: 3. Corrected: 13.**

---

## Struck (false claims)

1. **Ghost of Ramirez DePietro note: "Nashi's milled non-takeables count."** False in practice. Ghost and Nashi deal combat damage at the same time, so both triggers go on the stack together. Ghost's trigger chooses its target ("choose up to one target card in a graveyard that was discarded or put there from a library this turn") when it goes on the stack, before Nashi's mill trigger resolves. The cards Nashi mills from that hit aren't in the graveyard yet. Also, the deck's own Silent Arbiter ("No more than one creature can attack each combat") stops Ghost and Nashi attacking together. Ghost can return cards discarded earlier that turn, or milled by Sinister Concoction, Takenuma or One Ring chapter I. Strike the clause.
2. **Rogue Class as a signature enabler** (conditional list: "level 2 menace only: opponent needs fewer than two untapped blockers"; also listed in the engine's "Connectors" role and filed in the Nashi Connect package). Level 2 gives "Creatures you control have menace." Nashi already has menace, so Rogue Class adds no evasion to her at all. It isn't even a conditional enabler. Strike it from `signature.conditional` and from the Connectors role. The considered list cuts Alien Symbiosis and Criminal Past for the same reason ("menace Nashi already has"). Rogue Class's real job is card advantage (exile and play opponents' cards), so its Nashi Connect slot needs a new reason or a re-pick.
3. **Card Advantage packageWhy: "payoffs Monument, Oskar, Moonstone-type cards add more."** The deck has no Moonstone card or anything like one. Strike "Moonstone-type cards".

## Corrected (overstated claims)

1. **Primary win plan: "turn each spare card into life loss for every opponent."** Only Faith of the Devoted hits every opponent per discard (you may pay {1}: each opponent loses 2). Monument to Endurance's "Each opponent loses 3 life" is one mode, usable once a turn. Feast of Sanity deals 1 damage to *one* target. Corrected: "Faith of the Devoted drains each opponent 2 per discard ({1} each); Monument to Endurance makes each opponent lose 3 once a turn; Feast of Sanity deals 1 damage to one target per discard."
2. **Backup plan: "Drake Haven, Dying to Serve, Mysterio's Mirage, Cryptcaller Chariot and Scuttletide build a board."** The deck's own Silent Arbiter lets only one creature attack each combat, so a token board can't attack together while it is out. Scuttletide's Crabs are 0/3 (1/4 with delirium) blockers, not attackers. Dying to Serve and Cryptcaller Chariot tokens enter tapped. Corrected: "...build a board, which attacks only once Silent Arbiter is gone. Under Arbiter the tokens are one blocker per combat and the Ring drain is the backup."
3. **Signature: "X = Nashi's power, kept at 2". Field Orders: "a take means no +1/+1 counter, so Nashi stays at power 2".** Nashi gets a counter on every mill that turns up no legendary or enchantment card. Security Bypass's connive ("If they discarded a nonland card, they put a +1/+1 counter on this creature") puts a counter on her for every nonland discard. Corrected: "Nashi starts at power 2. Whiffed mills and Security Bypass connives on nonland cards add counters. Past power 2, Writ of Passage stops working; past 3, Gossip's Talent does too."
4. **Signature byTurn 4 / "13 cards work alone".** Rogue's Passage needs "{4}, {T}", which is five lands' worth of mana, so it can't work on turn 4 without Sol Ring. Corrected: "Rogue's Passage is an enabler from turn 5 (turn 4 with Sol Ring)."
5. **Silent Arbiter note ("tokens defend") and Field Orders ("keep tokens home as blockers").** Arbiter also says "No more than one creature can block each combat," and that applies to you too. Corrected: "only one of your creatures can block each combat, so a wide token board blocks one attacker per combat."
6. **Wesley Crusher note: "soft counter, bounce, unblockable or wheel two."** The last mode is "Target player draws two cards, then discards two cards", a draw-two-discard-two, not a wheel. The bounce works only on "creature with mana value 2 or less", and the counter is "unless its controller pays {2}". Corrected: "Flash, choose two: counter a noncreature spell unless they pay {2}, bounce a creature with mana value 2 or less, make Nashi unblockable, or draw two then discard two (two discard triggers)."
7. **Oskar note: "Cast each discarded nonland card from the graveyard."** The text is "you may cast it from your graveyard", and you still pay its mana cost. Corrected: "You may cast each discarded nonland card from the graveyard, paying its cost."
8. **Archfiend of Ifnir note: "also a pillowfort effect."** It doesn't stop or tax attacks. Corrected: "Each discard or cycle of another card puts a -1/-1 counter on every opposing creature, which kills small attackers over time; a one-sided wipe in slow motion, not pillowfort."
9. **Sanctum of Calm Waters note: "draw X, discard 1."** X is "the number of Shrines you control," and it is the deck's only Shrine. Corrected: "may draw 1 and discard 1 each first main phase."
10. **Field Orders, Opening: "Turn 1-2: a land, an outlet (Vohar, Jace, Psychic Frog, Scuttletide) or Aqueous Form/Writ of Passage. Nashi on turn 2."** All four outlets cost 2, so none can be cast on turn 1, and on turn 2 one competes with Nashi. Aqueous Form and Writ are Auras with "Enchant creature", so they need Nashi on the battlefield first. Corrected: "Turn 1: land (Sol Ring if drawn). Turn 2: Nashi. Turn 3: an Aura (Aqueous Form or Writ of Passage) plus a 2-mana outlet, then attack."
11. **Kaito Shizuki as a "dedicated repeatable outlet"** (Discard Outlets packageWhy counts him among the 9; his note says the discard "is the outlet"). His +1 is "Draw a card. Then discard a card unless you attacked this turn." The deck attacks with Nashi every turn it can, so on those turns his +1 draws with no discard. His "also Protection" covers only himself ("if Kaito entered this turn, he phases out"), not Nashi. Corrected: "Card advantage; a discard outlet only on turns Nashi doesn't attack. Protects only himself." The package is effectively 8 dedicated outlets plus the 4 filed in Connect.
12. **Considered list, Circular Logic: "a counter the opponent can pay through."** It says "unless its controller pays {1} for each card in your graveyard," and this deck fills its graveyard fast with mills, loots and discards. Its madness {U} also makes it a discard payoff. Corrected: "Soft early, close to a hard counter by midgame; cut for Thassa on signature chance." The cut can stand, but the reason was understated.
13. **Considered list, Curse of Fool's Wisdom: "6 mana, one opponent."** It has "Madness {3}{B}", which a discard deck casts for 4. Corrected: "4 mana by madness (6 hard-cast); drains only one opponent's draws."

## Confirmed (brief)

- **Card notes confirmed against text:** Aqueous Form, Cloak of Mists, Writ of Passage (forecast in upkeep only, power 2 or less), Sword Coast Sailor (ruling: compares the defending player's life with your other opponents', so someone always qualifies), Security Bypass, Key to the City, Kaito, Cunning Infiltrator, Gossip's Talent (level 2, power 3 or less), The Destined Thief, Rogue Class's own card note, Tiger Shark, Scuttletide, Call the Bloodline, Vohar, Jace, Psychic Frog, Rona, Faith of the Devoted, Monument to Endurance (ruling: a fourth discard in a turn does nothing), Feast of Sanity's card note, Drake Haven, Dying to Serve, Mysterio's Mirage, Cryptcaller Chariot, Thassa, War Tax, Propaganda, Collective Restraint (X = 2 with Islands and Swamps), Lulu, Crawlspace, Call of the Ring (rulings: you must choose a Ring-bearer each temptation, and re-choosing Nashi triggers the pay-2-life draw), Teval's Judgment, Fang, Erebos, Teferi's Ageless Insight, Bident, Sol Ring, Black Market Connections, Bone Miser, Sinister Concoction, Liliana of the Veil, Oath of Liliana, The Meathook Massacre (true while Nashi is 2/2; with counters X must reach her toughness), One Ring to Rule Them All (chapter II spares legendary Nashi), Jill/Shiva, Imprisoned in the Moon, Feed the Swarm, Big Game Hunter (madness B), Teferi's Veil (ruling: triggers after combat damage, so she is phased out for the rest of your turn and all opponents' turns), Vanishing, My Precious, Swiftfoot Boots, Lazotep Plating, Fetid Pools (cycling is a discard and triggers Faith, Drake Haven and Archfiend), Shizo, Otawara and Takenuma (channel's "Discard this card" is a discard), Rogue's Passage.
- **winAfterWipe:** holds. Meathook only gives -X/-X to creatures, so Faith, Feast and Monument survive. Noncreature outlets survive too: Scuttletide, Call the Bloodline, Key to the City, Sanctum, both Kaitos, Liliana. One Ring's chapter II reads "Destroy all nonlegendary creatures", so Nashi survives it. A path survives the deck's own wipes.
- **Backup Ring drain:** Call of the Ring tempts each upkeep. The Ring's fourth ability makes each opponent lose 3 when the Ring-bearer deals combat damage to a player. The conditional entry for Call of the Ring (power 2 or less blockers, two needed against menace) is accurate.
- **Signature enablers recount:** the 13 listed are Aqueous Form, Cloak of Mists, Writ of Passage, Sword Coast Sailor, Security Bypass, Key to the City, Kaito Cunning Infiltrator, Gossip's Talent, The Destined Thief, Thassa, My Precious, Rogue's Passage and Wesley. Each makes Nashi unblockable with no opponent choice. None is counted twice, and none is an exchange. Caveats: Writ of Passage depends on Nashi's power, so it is board-dependent (see correction 3). Rogue's Passage is late (correction 4). Shizo (fear) and Jill (flip first) are correctly listed as conditional. If Writ were moved to conditional, 12 cards give about 78% by turn 4 (11 cards seen), under the 80% target. See Silent Arbiter under Other observations for the 13th.
- **Package sizes against their reasons:**
  - Nashi Connect 11: deck_check says 81% by turn 4 for the 13 enablers. Met, apart from the Rogue Class slot (struck 2).
  - Discard Outlets 9: 9 cards with 11 seen gives about 67% by turn 4; counting the Connect outlets (13), about 81%. "Most games" holds, but Kaito Shizuki is weak as an outlet (correction 11).
  - Discard Payoffs 10: two or more by turn 7 (14 seen) is about 44%, about 50% counting Bone Miser. "About half" holds.
  - Pillowfort 6: the saved query returns exactly 25 results, and about six are true deterrents (Propaganda, Collective Restraint, War Tax, Silent Arbiter, Crawlspace, Lulu). One by turn 6 is about 57%. Holds.
  - Card Advantage 6: holds apart from the struck clause.
  - Mana Advantage 3: holds. Bone Miser makes mana only on a land discard.
  - Interaction 12: covers creatures, enchantments (Feed the Swarm), planeswalkers (Imprisoned, Jill, Otawara) and spells (Counterspell, Wesley). Holds.
  - Protection 5: phasing (Teferi's Veil, Vanishing) answers every wipe type; hexproof covers targeted removal only. Holds.
- **Considered and cut:** every other reason matches card text: Evie Frye, Leonardo, Eye of Nidhogg, Criminal Past, Rousing Read, Alien Symbiosis, Ghostly Wings, Zephyr Boots, Skeleton Key, Key to the Side-Door, Whispersilk Cloak, Cloak of Invisibility, Aboshan's Desire, Agent of the Shadow Thieves, Cloudform, Teferi Master of Time, Spectral Cloak, Robe of Mirrors, Kitsa, Compulsion, Jacob Hauken, Bilbo, The Ancient One, Malcolm, Thrór's Map, Necromancer's Stockpile, Jace Reawakened, Customs Depot, Trade Routes, Currency Converter, Strength of Lunacy, Midnight Oil, Gibbering Descent, Mystic Redaction, the three Vows, Energy Field, Web of Inertia, Koskun Falls, Flooded Woodlands, Ensnaring Bridge, Fealty to the Realm, Dissipation Field, Sivitri, Along the Crooked Way, Syr Konrad, Necrodominance (skip draw and graveyard exile confirmed), Court of Ambition, Gran-Gran, Hazoret's Monument, The Celestus, Sibsig Ceremony, Page, The Irencrag, Witch-king, Sheoldred, Etrata, Sothera, Go-Shintai (two Shrines with Sanctum, so toughness 2 or less), Torment of Scarabs, Jin-Gitaxias, Go for the Throat, Murderous Compulsion, Sadistic Slash.
- **Field Orders confirmed:** Faith needs {1} per discard. Monument's modes are once a turn each. Madness and channel are discards. The War Tax timing, the Teferi's Veil limit (no help against instant removal during your combat), Vanishing, Swiftfoot Boots and Lazotep Plating are described correctly, as is the Meathook and One Ring line.

### Roles that depend on an opponent's action

| Card | Verb (quoted) | Can they decline? |
|---|---|---|
| Propaganda | "can't attack you unless their controller pays {2}" | Yes: they pay and attack |
| Collective Restraint | "can't attack you unless their controller pays {X}" | Yes: they pay (X = 2 here) |
| War Tax | "can't attack unless their controller pays {X}" | Yes: they pay |
| Crawlspace | "No more than two creatures can attack you" | No |
| Silent Arbiter | "No more than one creature can attack each combat" | No |
| Lulu | "choose target creature attacking you. Put a stun counter" | No (you choose) |
| Oath of Liliana | "each opponent sacrifices a creature of their choice" | No, but they pick which |
| Liliana of the Veil −2 | "Target player sacrifices a creature" | No, but they pick which |
| Liliana of the Veil +1 | "Each player discards a card" | No, but they pick which |
| Wesley Crusher (counter mode) | "Counter target noncreature spell unless its controller pays {2}" | Yes: they pay {2} |
| Bident of Thassa | "Creatures your opponents control attack this turn if able" | No |

The three tax cards are soft deterrents: an opponent with spare mana declines them by paying. Crawlspace, Silent Arbiter and Lulu are the hard ones.

## Bracket findings (Bracket 2 rules)

- **Game Changers:** none. deck_check flagged none, and `is:gamechanger` against the likeliest names (Psychic Frog, Liliana of the Veil, Underground Sea, Teferi's Ageless Insight, Bident, Erebos, Archfiend, Kaito Shizuki, Meathook, Oskar, Silent Arbiter, Counterspell, Sol Ring, Propaganda and others) returned no matches.
- **Two-card infinite combos:** none found. Pairs checked: Psychic Frog with Feast, Monument or Archfiend (each discard costs a card, so it stops when the hand is empty); Oskar with Rona (Rona untaps per legendary spell, but each loop needs a card and mana); Jill/Shiva (the Saga resets itself every three turns, one card and not infinite); Teferi's Ageless Insight with the looters (net card gain, finite).
- **Extra turns:** none (Teferi, Master of Time was considered and cut).
- **Mass land destruction:** none. Shiva chapter III only taps opponents' lands.

## Profile checklist (personal profile)

| Item | Status | Why |
|---|---|---|
| No plain mana rocks (Sol Ring exempt) | **Met** | Sol Ring is the only rock and is exempt by the 2026-12-14 ruling. Its note names the reason. Treasure makers (Black Market Connections, Teval's Judgment, Monument) are not rocks. |
| Target win turn 7-8 | **Missed** | Win plan targets turn 9 (untested). The Field Orders name a smallest change (swap Bident and Crawlspace for two drain payoffs); the player chooses. |
| Tutors avoided (thematic OK) | **Missed** | Kaito Shizuki's −7 emblem: "search your library for a blue or black creature card, put it onto the battlefield". Generic. The note admits it and says it is rarely reached. No other tutors. Thrór's Map, a basic-land search, was cut and isn't a tutor anyway. |
| Land destruction loops (check by hand) | **Met** | No land destruction in the deck. |
| Multi-card loops that need a board (check by hand) | **Met** | None found. The drain runs one discard per card, with no self-paying loop. |
| Mana profile: consistency | **Met** | Original dual, shock, fetches, Pathway, check, pain, Verge and Morphic Pool (untapped with two or more opponents). Fetid Pools is the only land that always enters tapped, and it has a named job (cycling as a discard). Sunken Hollow and Choked Estuary are conditional. |
| Export format: archidekt | **Missed / not on record** | The build folder has no Archidekt export (only the deck file and notes). Run deck_export in archidekt format (Drill 9). |

## Other observations

- **Uncounted enabler: Silent Arbiter.** "No more than one creature can block each combat", and Nashi has menace (needs two or more blockers), so with Arbiter out no player can legally block her. No opponent choice. It is filed only in Pillowfort and counted nowhere in the signature, so listing it as an enabler double-counts nothing. It would offset moving Writ of Passage to conditional.
- **Cards that work against the commander or her setup:**
  - Security Bypass: connive counters grow Nashi past Writ of Passage's power-2 check and, after two, past Gossip's Talent's power-3 check. The deck's own rule is to keep her small. Keep it with a note (discard lands to it when possible, since a land discard adds no counter), or re-pick.
  - The Meathook Massacre: X of 2 or more kills Nashi. The deck notes it already.
  - Fetch lands (5): each shuffle undoes the Aqueous Form and Thassa scry that sets up Nashi's next mill. Minor; crack fetches before scrying.
  - Silent Arbiter: stops Nashi attacking alongside Ghost, The Destined Thief (itself unblockable) or tokens. On balance it helps Nashi (menace interaction above).
- **One Ring chapter II destroys the deck's own Silent Arbiter**, Psychic Frog, Archfiend, Bone Miser, Big Game Hunter and all tokens (all nonlegendary). Plan the Saga around the pillowfort.
- **Vohar's drain rider** ("If you discarded an instant or sorcery card") has few targets: Infernal Grasp, Feed the Swarm, Counterspell and Lazotep Plating. He is mostly a plain looter here. His note isn't false.
- **The Death of Gwen Stacy cut reason** ("chapter II is a choice for each player") is true but leaves out chapter I, "Destroy target creature", which is unconditional removal. The reason is incomplete, not false.
- **History line** "Connect went to 11 and Interaction to 12 to lift the signature chance": the Thassa-for-Circular Logic swap *lowered* Interaction, and Wesley is the only Interaction card that is an enabler. The wording suggests Interaction was raised for the signature. Worth rewording.
- **Repeatable list** omits Sword Coast Sailor, Gossip's Talent and Kaito +1, which also repeat every turn. An understatement, no fix needed.
- deck_check still reports **ERROR: no claims audit recorded** until the builder records this audit with `deck_plan` (`claimsAudit`).
