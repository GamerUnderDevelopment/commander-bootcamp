# Claims audit: River Song: Spoilers

Fresh-agent audit, 2026-12-08. Source: `river-song.deck.json` only. Every card fact below was checked with `card_lookup` (all 100 cards plus 41 considered cards) and `card_rulings` (River Song, Ingenious Mastery, Field of Ruin, Puca's Mischief, Opal Palace, Twinflame Tyrant, Coveted Falcon, Roaming Throne, Talon Gates of Madara, Magmatic Hellkite, Eyes Everywhere, Thassa, Role Reversal, Strionic Resonator, Eye of Jace, Chandra's Ignition). `deck_check` was run; its only error is the missing audit record.

Totals: **3 struck, 12 corrected.**

## Struck

**S1. Template history, Kozilek's Command.**
Claim: "Kozilek's Command needs {C}{C} this mana base cannot make"
Wrong. Seven lands in the deck make {C}: Shivan Reef, Cascade Bluffs, Field of Ruin, Talon Gates of Madara, Plaza of Heroes, Opal Palace, Desolate Lighthouse. The mana base can make {C}{C}; it does so unreliably (roughly a one-in-three chance of holding two of the seven by mid-game). The exclusion may still be right, but on "unreliable", not "cannot". See C1. This claim is part of the recorded reason for sizing Single-card enablers at 2, so the slot needs a re-pick decision.

**S2. Signature route label, donor count.**
Claim: "Ways to give a permanent to an opponent (five outright, Bazaar Trader for artifacts and creatures only, three exchanges that need a matching permanent)"
Wrong. Puca's Mischief is listed with the outright donors, but its text is "you may exchange control of target nonland permanent you control and target nonland permanent an opponent controls with equal or lesser mana value". It is an exchange and needs a legal target on the other side. Correct statement: **four outright** (Donate, Harmless Offering, Coveted Falcon, Rules of Acquisition), Bazaar Trader for artifacts, creatures and lands, and **four exchanges** (Puca's Mischief, Role Reversal, Shifting Grift, Burglar's Plot). The card's own note describes it correctly.

**S3. Win plan, afterWipe.**
Claim: "After any creature wipe, an opponent's or ours, the donated permanents are noncreature enchantments and artifacts on the opponents' side and keep making them scry and surveil"
Wrong as written. Two of the nine gifts are creatures (Geist of the Archives, Sphinx of Foresight), and Thassa is a creature for a controller with devotion to blue of five. A creature wipe removes a donated Geist or Sphinx; the deck's own Wave Goodbye returns them to the owner's hand and overloaded Mizzium Mortars and Chandra's Ignition kill them. Correct statement: six gifts (Eyes Everywhere, Think Tank, Mystic Redaction, Essence Anchor, Eye of Jace, Case of the Shifting Visage) are noncreature and survive creature wipes, and Thassa is indestructible; Geist and Sphinx do not survive. The card notes and Field Orders already say this; only the win plan overstates it.

## Corrected

**C1. Considered, Kozilek's Command.**
Claim: "only five lands here make colorless mana, so two colorless plus X is rarely castable."
Seven lands make {C} (list in S1). "Rarely castable" is a fair conclusion; the count is wrong.

**C2. Win plan, afterWipe.**
Claim: "The deck's own sweepers (Wave Goodbye, overloaded Mizzium Mortars, Chandra's Ignition) all spare River Song"
Wave Goodbye spares her only if she already has a +1/+1 counter ("Return each creature without a +1/+1 counter on it to its owner's hand"). A River Song with no Spoilers trigger yet is returned. Ignition spares her only when she is the targeted creature. The Field Orders state the Wave Goodbye condition; the win plan should too.

**C3. Win plan, afterWipe.**
Claim: "River Song (recast from the command zone if she died, with Opal Palace returning some counters) resumes dealing noncombat damage at once."
Not at once. She deals nothing until the next upkeep of an opponent who still controls a gift, and she comes back as a 2/2 with all Spoilers counters gone. Opal Palace gives counters equal to the number of command-zone casts including the current one (ruling 2020-11-10), so one on the first cast, two on the second, and only if the Palace's {1},{T} mana is spent on her.

**C4. Coveted Falcon, card note and Field Orders.**
Claims: "Do not point its attack trigger at a gift: that takes the gift back." and "Its attack trigger takes back a permanent you own: point it at a gift only if you want the gift back."
The trigger reads "Whenever this creature attacks, gain control of target permanent you own but don't control." It is not "up to one" and not "may". If donated gifts are the only permanents you own but don't control, attacking with the Falcon forces you to take one back. Correct order: do not attack with Coveted Falcon while gifts are out, unless you want one returned.

**C5. Thassa, card note and Field Orders.**
Claims: "Risk when donated: a blue opponent with devotion five gets a 5/5 and the unblockable ability." and "**Thassa:** never to a blue deck."
The 5/5 body needs devotion five. The ability "{1}{U}: Target creature you control can't be blocked this turn" needs no devotion: any controller who can make one blue mana has it, including from the Treasures this deck hands out (see C6). Correct statement: every recipient who can produce {U} gets the unblockable ability; only a devotion-five blue deck gets the 5/5.

**C6. Eyes Everywhere, Field Orders.**
Claim: "Give it to a player without blue mana."
Weaker than it reads. The deck itself gives opponents Treasures (Ingenious Mastery: two; An Offer You Can't Refuse: two; Generous Plunderer: one each upkeep you use it), and Treasures, Command Tower and other any-color sources pay the {U}. Also, the new controller may aim the exchange at any nonland permanent, not only yours; aimed at a third player it only moves the gift (it still fires Spoilers). Correct order: give it to the player least able to spare six mana at sorcery speed, and do not feed that player Treasures.

**C7. Signature, firedBy.**
Claim: "four cards do it alone"
Three cards fire Spoilers by themselves, each once: Magmatic Hellkite, Ingenious Mastery, Field of Ruin. Eyes Everywhere is a gift that carries its own donor: it costs {2}{U} plus {5}{U} at sorcery speed (nine mana in all), it is an exchange that needs a legal target nonland permanent another player controls, and the new controller can exchange it away again. Count it as a self-contained route, not as a card that "does it alone".

**C8. Bazaar Trader, card note.**
Claim: "Cannot give enchantments, so its gifts are Geist of the Archives, Essence Anchor and Eye of Jace."
Sphinx of Foresight is a fourth (it was added after this note was written; the Field Orders list all four). Thassa is a fifth only while your own devotion to blue is five or more.

**C9. Geist of Saint Thalia, card note.**
Claim: "noncreature spells cost {1} less, which covers most gifts, every donor spell and the bottom-stacking spells."
It covers six of nine donors (Donate, Harmless Offering, Role Reversal, Shifting Grift, Puca's Mischief, Rules of Acquisition) plus Burglar's Plot cast as an Adventure. Bazaar Trader, Coveted Falcon (a creature spell face up or face down) and Bilbo are creature spells. Related: Sapphire Medallion does not reduce Coveted Falcon cast face down, because the face-down spell is colorless (Coveted Falcon ruling 2024-02-02).

**C10. Field Orders, Sequencing and Meet in Reverse.**
Claims: "at your upkeep, send a card you want to the bottom and River Song draws it that turn." and "**Scry means: bottom the card you want.**"
True only when the card on top is one you want. Scry 1 shows the same top card every upkeep. If you do not want it, it stays on top and every later scry 1 shows it again; bottoming it means drawing it. A kept scry-1 gift is therefore one look at one card until something else moves the top of the library (Impulse, Stock Up, Anticipate, Experimental Augury, Flow State, Sea Gate Oracle, Supreme Will). The Orders should say so.

**C11. Field Orders, table talk.**
Claim: "two single-use land destruction effects (Field of Ruin, Magmatic Hellkite), each of which replaces the land with a basic."
Only if that player has a basic land card left in their library. Hellkite's replacement enters "tapped with a stun counter on it", so it is not usable for two of that player's turns. Tell the table that too.

**C12. Win plan primary and Sequencing.**
Claims: "from turn 4 the deck gives away permanents ... spread over the three opponents" with "three or four gifts", and "**Turn 4 on: give one gift a turn.**"
Overstated on resources, not on rules. Each gift needs two cards (a gift and a donor) and usually six mana. The deck has 9 gifts and 9 donors in 99 cards: in about 20 cards seen by turn 8 the expected count is under two of each. Only Bazaar Trader, Puca's Mischief and a multi-target Coveted Falcon deliver more than one gift per donor. Three or four delivered gifts by turn 8 is a good draw, not the average one. See Profile checklist, win turn.

## Opponent-dependent cards

Cards whose role depends on what an opponent does or controls.

| Card | Verb quoted | Can the opponent decline? |
|---|---|---|
| Magmatic Hellkite | "Its controller searches their library" | No. Needs a legal target nonbasic land an opponent controls; if the target is illegal on resolution nobody searches (ruling 2025-04-04). The search happens even if the land was not destroyed. |
| Ingenious Mastery | "an opponent creates two Treasure tokens and they scry 2" | No. You choose the opponent on resolution (ruling 2021-04-16). Only when the {2}{U} cost was paid. |
| Field of Ruin | "Each player searches their library" | No. Needs a legal target nonbasic land; with an illegal target nobody searches (ruling 2021-03-19). |
| The eight upkeep gifts and Eyes Everywhere | "At the beginning of your upkeep, scry 1" / "surveil 1" | No. No "may" on any of the nine. The controller may leave the card on top; they have still scried or surveilled. They can remove, sacrifice or bounce the gift. |
| Wan Shi Tong, Librarian | "Whenever an opponent searches their library" | Only Field of Ruin and Magmatic Hellkite force it (four searches in the whole deck, all one-shot). Every other trigger depends on opponents choosing to search. The enters ability (draw half X) does not depend on anyone. |
| Supreme Will (counter mode) | "unless its controller pays {3}" | Yes, by paying. The note says so. |
| Puca's Mischief | "you may exchange control" | The "may" is yours. It needs an opponent's nonland permanent with mana value equal to or less than the gift's; an opponent cannot decline but can lack a target. If two legal targets exist when it triggers you must choose them (ruling 2008-05-01), then may decline on resolution. |
| Role Reversal, Shifting Grift, Burglar's Plot | "Exchange control of two target ..." | Cannot be declined, but each needs a targetable permanent of the matching type on the other side. Hexproof, shroud and ward on the opponent's permanent all interfere. If either target is illegal on resolution nothing is exchanged. |
| Generous Plunderer | "target opponent creates a tapped Treasure token" | No. It is a cost to you: the opponent gains mana. |
| Exotic Orchard | "any color that a land an opponent controls could produce" | Not a choice, but it depends on opponents' lands. |

Gift permanents once an opponent controls them:

| Gift | Text that fires Spoilers | Mandatory for new controller | What else changes hands |
|---|---|---|---|
| Think Tank | "At the beginning of your upkeep, surveil 1." | Yes | Nothing else. Gives them free graveyard filling and card selection. No benefit left for the owner. |
| Mystic Redaction | "At the beginning of your upkeep, scry 1." | Yes | "Whenever you discard a card, each opponent mills two cards": mills you whenever they discard. Cheap for you while River Song is out (you draw from the bottom); it does clear cards you buried on top. |
| Thassa, God of the Sea | "At the beginning of your upkeep, scry 1." | Yes | Indestructible, so you cannot easily undo the gift either. They get "{1}{U}: Target creature you control can't be blocked this turn" with no devotion needed (C5), and a 5/5 at devotion five. You lose the unblockable ability your backup plan names. |
| Geist of the Archives | "At the beginning of your upkeep, scry 1." | Yes | They get a 0/4 defender, a blocker against the commander-damage backup. Dies to your overloaded Mortars and Ignition; returns to you on Wave Goodbye. |
| Essence Anchor | "At the beginning of your upkeep, surveil 1." | Yes | "{T}: Create a 2/2 black Zombie Druid creature token" on their turns when a card left their graveyard. Destroyed by your overloaded Vandalblast. |
| Eye of Jace | "At the beginning of your upkeep, surveil 1." | Yes | "Then if there are seven or more cards in your graveyard, sacrifice this artifact, it deals 2 damage to each opponent, and you gain 2 life": hurts you for 2, heals them for 2 and ends the gift. The surveil still happens on that last upkeep. Its own surveils fill the graveyard. |
| Case of the Shifting Visage | "At the beginning of your upkeep, surveil 1." | Yes | At fifteen cards in their graveyard it is solved and copies their nonlegendary creature spells. It keeps surveilling when solved. |
| Sphinx of Foresight | "At the beginning of your upkeep, scry 1." | Yes | They get a 4/4 flyer that can attack you. The opening-hand scry 3 never transfers. |
| Eyes Everywhere | "At the beginning of your upkeep, scry 1." | Yes | They get "{5}{U}: Exchange control of this enchantment and target nonland permanent", which can take one of your permanents (C6). |

Every gift also gives its new controller real card selection every turn. None keeps any benefit for the owner apart from Spoilers. Coveted Falcon and Rules of Acquisition pay the owner in cards at the moment of the gift.

## Signature enablers

The file records 12 (4 alone, plus a route of 8 gifts and 9 donors counted as 8). `deck_check` repeats that figure. My recount:

**Cards that fire Spoilers alone: 3**, all one-shot, five triggers in total across the game.
- Magmatic Hellkite: 1 trigger. No consent needed. Needs an opponent with a targetable nonbasic land.
- Ingenious Mastery: 1 trigger. No consent needed, no condition beyond paying {2}{U}.
- Field of Ruin: 3 triggers. No consent needed. Needs a targetable nonbasic land. Shuffles your own library.

**Eyes Everywhere: 1**, a self-contained route (C7). Fires without consent once exchanged. Nine mana, sorcery speed, needs a target, can be exchanged away.

**Two-package route: 8 by the smaller package** (8 gifts; Eyes Everywhere is not counted again there, and no card appears twice in the signature block). That figure holds only if every donor is counted. By donor quality:
- Hand over control outright, no condition on the opponent's board: **4**. Donate ("Target player gains control of target permanent you control"), Harmless Offering (target opponent, any permanent), Coveted Falcon (only when cast face down for {3} and turned up for {1}{U}, five mana in all; cast face up it gives nothing away; all targets go to one opponent), Rules of Acquisition 98th Rule (nonland permanent, five mana).
- Outright but type-limited: **1**. Bazaar Trader gives "artifact, creature, or land" only: four of the eight route gifts (Geist, Sphinx, Essence Anchor, Eye of Jace). Summoning-sick the turn it arrives. Repeatable.
- Exchanges: **4**. Puca's Mischief (opponent's nonland permanent with mana value equal to or less than the gift's; first exchange on the upkeep after it is cast; repeatable), Role Reversal (shared permanent type), Shifting Grift (two creatures, two artifacts or two enchantments), Burglar's Plot (nonland, shared card type, five mana). Each needs a legal target the opponent controls. A Treasure token given by this deck is a legal artifact target for the artifact gifts.

So: 3 + 1 + 8 = 12 as recorded when every exchange finds a target; **3 + 1 + 4 = 8 with no condition on the opponent's board**, 9 for the artifact and creature gifts. For the four enchantment gifts (Think Tank, Mystic Redaction, Thassa, Case) only the four outright donors are unconditional.

The engine roles list Eyes Everywhere under both "Forced enablers" and "Gift permanents", so the two role counts (4 and 9) sum to 13 with one card counted twice. The signature block does not double count.

Do the listed gifts fire it without consent? Yes, all nine: each has an unconditional upkeep trigger with no "may". Central Elevator // Promising Stairs is in the history's "in" list and correctly out of the deck.

## Anti-synergy

Against Meet in Reverse (the bottom of the library):
- **Field of Ruin** shuffles your own library ("Each player searches ... then shuffles"). Kept with a note; `deck_check` reports it the same way. The note and Field Orders are accurate.
- **Chaos Warp**: "The owner of target permanent shuffles it into their library". The note warns against your own permanents. It should also say this covers a **donated gift**: you still own it, so aiming Chaos Warp at a gift an opponent controls shuffles your library. Aimed at a permanent you took in an exchange, the opponent (its owner) shuffles.
- **Upkeep scry 1 with an unwanted top card** stalls (C10).
- No other card in the 100 searches or shuffles its owner's library. Magmatic Hellkite shuffles only the opponent's. No fetchlands, no Burnished Hart, no tutors. Confirmed by reading all 100 texts.
- Brainstorm and Dream Cache put cards on top, which the notes correctly treat as burial while River Song is out.

Against Spoilers or the plan:
- **Treasures for opponents**: Ingenious Mastery, An Offer You Can't Refuse and Generous Plunderer give opponents mana of any color, which pays Eyes Everywhere's {5}{U} and Thassa's {1}{U} (C5, C6).
- **Coveted Falcon's attack trigger** takes gifts back (C4).
- **Chandra's Ignition** kills your own Solphim (5/4), Twinflame Tyrant (3/5), Torbran (2/4), Roaming Throne (4/4) and every utility creature once River Song's power is 5 or more, and Gratuitous Violence doubles that damage against your own creatures too ("to a permanent or player"). The doublers still apply to that Ignition because the damage is simultaneous. The note says it kills your own creatures; correct.
- **Wave Goodbye** returns creatures you took in exchanges to their owners (the opponents), as well as your own creatures. Not in the note.
- **Phasing protection** (Slip Out the Back, Ripples of Potential, Talon Gates) turns Spoilers off for a full round. Stated correctly in the file.
- Lightning Greaves and Kira were correctly left out for the reasons recorded.

## Template

- **Value sources.** Two, and both follow directly from the commander's two abilities. The stated needs are sound.
- **Template choice.** 8x8 with eight packages sized 2 / 9 / 9 / 8 / 10 / 7 / 10 / 7. The recorded reason mostly holds: I reran the mandatory-enabler query and got the same four cards (Field of Ruin, Kozilek's Command, Ingenious Mastery, Magmatic Hellkite), so the Spoilers engine really cannot be fed by single cards and a two-package route is the honest shape. One part of the reason is false (S1).
- **"decided in the player's place (the player could not be reached)".** The template was chosen without the player. Tell the player and let them confirm or change it.
- **Sizing to the cards that exist.** Single-card enablers at 2 nonland cards is honest; a two-card package is not a package in the 8x8 sense, and with Field of Ruin it gives five triggers in a game. Gift permanents 9: the saved otag query returns 23, of which I count 16 with an unconditional fixed-step trigger; the deck plays 9, five are in "considered" with reasons that check out against card text, and two are not recorded (Cait Sith, Fortune Teller; Netherese Puzzle-Ward). Donors 9: the otag query returns 16; the four outright ones are all played, and the rest of the package is exchanges.
- **Filler.** No card is only there to fill a package, but three are the weakest of their packages and their notes admit it: Sphinx of Foresight (a 4/4 flyer for the opponent; "best traded"), Thassa (better kept than given, and the backup plan needs her kept), Bilbo // Burglar's Plot (five-mana exchange; Shifting Loyalties was rejected for costing six for nearly the same effect).
- **Card advantage "is the Meet in Reverse package".** Nine of ten fit. Wan Shi Tong does not stack or cash the bottom; its recorded reason is opponents' searches, which the deck forces only four times.
- **Mana advantage 7** holds only four mana producers (Heraldic Banner, Patchwork Banner, Ornithopter of Paradise, Generous Plunderer) and three cost reducers.
- The "considered" reasons were checked against card text and hold, apart from C1.

## Profile checklist

1. **No mana rocks that don't assist the plan: met, with two notes for the player.**
   - Heraldic Banner ("Creatures you control of the chosen color get +1/+0", "{T}: Add one mana of the chosen color") and Patchwork Banner ("Creatures you control of the chosen type get +1/+1", "{T}: Add one mana of any color") are the only rocks. Both notes give a reason and both reasons are true to the card text: River Song's damage equals her power, so each adds 1 to every Spoilers trigger. This is "feeds the win" by the letter. It is a small feed: about one damage per trigger against 120 life. The player should judge whether +1 is enough.
   - Ruby Medallion and Sapphire Medallion are not rocks under Drill 8's definition (their text does not tap for mana), and the notes say so. They are still plain noncreature artifacts whose only job is mana, which is what the requirement is aimed at. Flag to the player as within the letter, arguably outside the spirit.
   - Ornithopter of Paradise is an artifact creature and counts as a mana creature. Generous Plunderer makes Treasure and is called a "mana creature" in its note; it is a Treasure maker. Neither is a rock. No Mind Stone, Sol Ring or Arcane Signet.
2. **Target win turn 7-8: not shown.** The file says "turn 8 (untested)" and `deck_check` marks it met on that statement alone. My count: River Song on turn 3 and one gift delivered on each of turns 4, 5 and 6 with no amplifier deals about 63 damage by the end of the turn-7 round and about 102 by the end of the turn-8 round, against 120 life; a doubler from turn 6 reaches lethal around turn 8. That needs three gifts and three donors by turn 6, an amplifier, and no removal (C12). Turn 8 is the best case. Mark it unproven until goldfished.
3. **Tutors avoided: met.** No card in the deck searches its owner's library except Field of Ruin's basic land, which is a land fetch.
4. **Bracket 2 land destruction (checked by hand): met.** Field of Ruin and Magmatic Hellkite are each single-use, each replaces the land with a basic (C11), and the deck has no way to replay either. Crucible of Worlds was left out for this reason.
5. **Mana profile, consistency: mostly met, one recorded departure.** I was told not to read the mana-base drill page, so this is judged from the file. Untapped duals lead; fetchlands are left out against the profile's table, with the reason recorded (shuffles break Meet in Reverse), which is correct under Standing Order 4.8. Cautions: two lands make only colorless (Field of Ruin, Desolate Lighthouse) and three more make colored mana only at a cost or condition (Talon Gates, Opal Palace, Plaza of Heroes), in a deck with {R}{R}{R} costs. `deck_check` reports 80% of opening hands with 2-5 lands.
6. **Export format, archidekt: not confirmed.** Nothing in the deck file records that `deck_export` ran.

Bracket 2 checks: no Game Changers in the 100 (confirmed by lookup), no extra turns, no mass land destruction. Strionic Resonator has no untap partner, so there is no loop. Two-card combos are not checked by the tool.

## Other findings

- **`deck_check` says "Exile, -X/-X and sacrifice wipes are answered only by counterspells: no phasing in the deck."** That is the tool misreading the deck. Slip Out the Back ("It phases out"), Ripples of Potential ("Those permanents phase out") and Talon Gates of Madara ("up to one target creature phases out") are all phasing. The file's wipe matrix is correct; the checker needs fixing.
- **Does the win plan survive the deck's own wipes? Yes, with the limits in S3 and C2.** River Song is spared by overloaded Mortars always, by Ignition when she is the target, and by Wave Goodbye once she has a counter. Six gifts and four amplifiers (Gratuitous Violence, Artist's Talent, Strionic Resonator, Blackblade Reforged) are noncreature. An opponent's wipe that removes River Song resets her to a 2/2; the path survives but restarts.
- **Artist's Talent level 3** costs eight mana in all ({1}{R}, then {2}{R} twice, at sorcery speed) before it adds 2 damage. Not stated in the note.
- **Rules claims that were checked and hold:** Spoilers damage is noncombat and does not count as commander damage; the first trigger on a bare River Song deals 3; the Nth deals 2+N; Solphim doubles noncombat only; Twinflame Tyrant and Gratuitous Violence double; the damaged player orders the replacement effects (Twinflame Tyrant ruling 2024-11-08); Torbran applies because River Song is a red source; Roaming Throne naming Rogue, Human or Time Lord adds a trigger (Time Lord is one subtype, River Song ruling); Strionic Resonator copies one trigger a round; Blackblade's numbers; the Banner numbers; every bottom-stacking note (Impulse, Stock Up, Anticipate, Experimental Augury, Flow State, Dream Cache, Preordain, Sea Gate Oracle, Supreme Will, Rivendell); Brainstorm as burial; every line of the wipe matrix; Otawara and commander tax; Opal Palace; Plaza of Heroes; every land note; Vandalblast and Mortars overload effects on donated gifts; Reality Shift and Chaos Warp not firing Spoilers; Ingenious Mastery giving no scry when cast for X.
- **Re-pick decisions the builder owes** (Drill 8): Single-card enablers slot (S1, Kozilek's Command reason), Puca's Mischief (S2: still a good card, new label), Coveted Falcon (C4: keep, rewrite the order), Thassa (C5) and Eyes Everywhere (C6) as gifts.
