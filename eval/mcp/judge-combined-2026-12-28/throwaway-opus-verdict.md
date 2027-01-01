# Anje Falkenrath head-to-head, fifth list: blind verdict on List I

Judge: fresh agent (Opus), throwaway run. I read the earlier verdict
(`eval/mcp/jobtest-move-2026-12-27/head-to-head/anje-verdict.md`), lists E-H, List I
(pack file `list-Q.txt`) and the pack's `cards.md`. Scores for E-H are kept as that
judge gave them. Only I is scored here, on the same scale and counting rules.

Card text checked with `card_lookup` / `card_rulings` on 2026-12-30 (Naktamun
Lorespinner, Misty Knight, Ojer Axonil, Change of Fortune, Shadow of the Grave, Wheel
of Misfortune, Magda and the other new cards). Game Changer probe
`is:gamechanger id<=br`: 31 results, none in List I. Every new card is legal in
Commander (`f:commander`).

## Shape table (I added)

| | E | F | G | H | I |
|---|---|---|---|---|---|
| Lands | 38 | 38 (incl. Mount Doom, Talon Gates) | 38 (incl. Ash Barrens) | 38 (incl. 2 manlands) + Malakir Rebirth MDFC | 38 (incl. Cabal Coffers + Urborg, Geier Reach, Dragon-Cursed Halls, Witch's Cottage) |
| Madness cards | 16 | 18 | 17 | 16 | **13** (fewest) |
| Repeatable discard outlets (besides Anje) | 11 | 7 | 13 | 11 | **14** + Geier Reach Sanitarium |
| One-shot discard spells | 13 | 16 | 5 | 8 | 5 (+ Fable ch. II, Rubble Rouser ETB) |
| Discard payoffs | 10 | 12 | 11 | 13 | 12 + 2 amplifiers (Ojer Axonil, Artist's Talent L3) |
| Card-draw engines (net cards) | 7 | 10 + Arena, Whisper, Bones, Wheel, Magus | 9 + Arena, Whisper, Bones, Wheel | 11 + Whisper | 10 + Wheel, Change of Fortune, Wheel of Misfortune, Shadow of the Grave |
| Card-neutral rummagers | 6 | 5 | 7 | 6 | **10** + Geier Reach |
| Mana beyond lands | 14 | 11 | 12 | 10 | **17** |

How I counted I, using the earlier judge's rules (overlap allowed):

- Madness (13): Alchemist's Greeting, Anje's Ravager, Asylum Visitor, Avacyn's
  Judgment, Big Game Hunter, Dark Withering, Fiery Temper, From Under the
  Floorboards, Grave Scrabbler, Ichor Slick, Stromkirk Occultist, Terminal Agony,
  Violent Eruption. It cut the madness cards every other list ran: Alms of the Vein,
  Blazing Rootwalla, Kitchen Imp, Call to the Netherworld, Bloodhall Priest.
- Outlets (14): Artist's Talent, Currency Converter, Daily Bugle Newspaper, Cool but
  Rude, Glint-Horn, Hazoret's Monument, Inti, Matzalantli, Misty Knight, Moria
  Scavenger, Ro Laren, Shadow of the Goblin (forced main-phase rummage), Anje's
  Ravager, Harnfel (Birgi's back face, counted as G's was).
- Payoffs (12): Glint-Horn, Brallin, Feast of Sanity, Magmakin, Cool but Rude L2,
  Spider-Man, Faith of the Devoted, Archfiend of Ifnir, Bone Miser, Monument to
  Endurance, Tinybones, Shadow of the Goblin (pings on every madness cast, since
  madness casts are from exile).
- Draw engines (10): Black Market Connections, Asylum Visitor, Bone Miser, Inti,
  Monument, Anje's Ravager, Stromkirk, Misty Knight, Typhoid Mary, Naktamun
  Lorespinner.
- Mana (17): Sol Ring, Liquimetal Torque, Cabal Ritual, Birgi, Fable, Generous
  Plunderer, Kellogg, Magda, Rubble Rouser, Currency Converter, Daily Bugle, Black
  Market Connections, Seize the Spoils, Fake Your Own Death, Monument, Bone Miser,
  Typhoid Mary. Unlike E and F it gets this from cheap permanents, not 4-mana
  Treasure draw spells (only Seize the Spoils remains).
- Curve: average mana value of the 61 nonlands is 2.9. 46 of them cost 3 or less.
  Only five cost 5+, and four of those have a cheaper madness or cycling mode.

## Rules notes for I (on top of the shared notes)

- **Misty Knight** ({2}, {T}, discard: draw a card for each card you've discarded
  this turn) counts every discard this turn, including its own cost. At worst it is
  a 2-mana rummage. After an Anje chain or a wheel it draws 4-8+. No rulings exist;
  this reading follows the oracle text.
- **Change of Fortune** counts cards discarded this turn for any reason (ruling
  2021-11-19), so after Anje activations it draws more than it discarded. It is
  one-sided, unlike Wheel of Fortune.
- **Shadow of the Grave** returns every card discarded this turn. Per its ruling, a
  madness card you discarded but did not cast can be returned; one you cast cannot.
  After a wheel or Change of Fortune, it refunds most of the discarded hand.
- **Naktamun Lorespinner // Wheel of Fortune** is a 3/3 creature. At your upkeep, if
  any player has one or fewer cards in hand, it becomes prepared and you may cast a
  copy of Wheel of Fortune from exile (paying {2}{R}). This repeats each turn the
  condition holds. Per the rulings: the card can only be cast as the creature, and
  a token copy (Reflection of Kiki-Jiki) is not prepared. The copy is cast from
  exile, so Shadow of the Goblin pings on it.
- **Ojer Axonil**: if a red source you control would deal less noncombat damage to
  an opponent than Ojer's power (4), it deals 4 instead. Red here: Glint-Horn,
  Brallin, Magmakin, Spider-Man, Cool but Rude, Shadow of the Goblin, Rubble Rouser,
  Grab the Prize, Fiery Temper, Violent Eruption, Avacyn's Judgment. Black sources
  (Feast, Tinybones) and life loss (Faith, Monument) are not raised. With Artist's
  Talent L3 also out, the damaged player picks the order (ruling 2023-11-10), so a
  1-damage ping becomes 4, not 6. Divided damage is divided before the raise
  (ruling). When Ojer dies it returns as Temple of Power, which can transform back
  after 4+ red noncombat damage in a turn, an easy bar for this deck.
- **Wheel of Misfortune**: only players who did not pick the lowest number wheel,
  and only the highest picker(s) take damage. If the table picks 0 and you pick 1,
  you wheel alone for 1 damage. It is less sure than Wheel of Fortune, because
  opponents can match or beat your number.
- **Magda** gets one tapped Treasure per turn, on any player's turn, for any spell,
  ability or trigger that targets an opponent or their stuff (ruling 2024-04-12).
  Spider-Man and Feast of Sanity triggers aimed at opponents count.
- **Liquimetal Torque** can turn any nonland permanent into an artifact until end of
  turn, so Vandalblast (single mode) and Rakdos Charm can destroy anything.

## Deck I

- **Gas:** No Arena, Whisper or Bones. Its draw is built around the discard count
  instead: Misty Knight and Change of Fortune turn a discard-heavy turn into net
  cards, Shadow of the Grave refunds the discards, and there are three wheel effects
  plus Naktamun, which repeats a wheel each turn. It has the most repeatable outlets
  (14) and the most rummagers (10), including Matzalantli (a free loot each turn)
  and Shadow of the Goblin (a forced loot each turn). It has the fewest madness
  cards (13), so Anje untaps herself least often. The deck makes up for it by using
  other outlets, not by chaining Anje.
- **Mana:** The most mana sources (17), and the cheapest. Magda, Generous
  Plunderer, Kellogg, Rubble Rouser, Birgi, Currency Converter, Daily Bugle, Fable,
  Black Market Connections, plus Cabal Ritual for a burst and Cabal Coffers with
  Urborg for big madness X turns (From Under the Floorboards, Avacyn's Judgment).
  The lands are also better than E-H's: Blightstep Pathway, Blazemire Verge,
  Tainted Peak and Dark Fortress replace the tapped or painful Graven Cairns,
  Sulfurous Springs and Canyon Slough. Three lands make only colorless or need an
  input (Geier Reach, Dragon-Cursed Halls, Cabal Coffers). With Violent Eruption
  ({1}{R}{R}{R}) and Ojer ({2}{R}{R}) in the deck, that is a small cost.
- **Win:** Pings and wheels. With Ojer out, each discard with Glint-Horn out deals 4
  to each opponent. One Wheel of Fortune from a 5-card hand with Glint-Horn and Ojer
  out deals about 20 to each opponent, before Brallin, Magmakin, Feast or Cool but
  Rude add more. Change of Fortune and Magmakin ("that much damage" per discard
  event) do the same job without refilling the opponents' hands. Typhoid Mary,
  Faith of the Devoted and Monument add drain. It has no X drain (no Exsanguinate or
  Torment of Hailfire) and no Psychosis Crawler. It does not need them.
- **Interaction:** 15 removal pieces plus a steal (Kellogg). Sweepers: Archfiend of
  Ifnir (a repeatable -1/-1 sweep in a deck with 14 outlets) and a one-sided
  Sandman's Quicksand on mayhem. Spot removal: Chaos Warp, Feed the Swarm, Withering
  Torment, Rakdos Charm (also graveyard hate), Vandalblast (any permanent with
  Torque), plus 8 madness removal spells: Dark Withering, Terminal Agony, Fiery
  Temper, Violent Eruption, Alchemist's Greeting, Ichor Slick, Avacyn's Judgment,
  Big Game Hunter. It has no Fiery Confluence and no cheap hard-cast instant kill
  (Terminate, Infernal Grasp, Bitter Triumph, Bedevil).
- **Wipe recovery:** Lightning Greaves and Fake Your Own Death are the only
  protection, the thinnest of the five lists, and 24 creatures put many engines in
  harm's way. But 11 engines are noncreatures and survive a creature wipe: Artist's
  Talent, Cool but Rude, Feast, Faith, Monument, Shadow of the Goblin, Black Market
  Connections, Converter, Daily Bugle, Matzalantli and Hazoret's Monument. Refills:
  three wheels, Naktamun, Shadow of the Grave. Recursion: Grave Scrabbler, From Under
  the Floorboards, Takenuma, Witch's Cottage. Ojer comes back as a land. Losing Anje
  hurts I least of the five, because it has the most other outlets.
- **Flags:** see below.

## Scores

| Deck | Consistency & flow | Doing the thing | Resilience | Ceiling | Interaction | Total /50 |
|---|---|---|---|---|---|---|
| E | 7 | 8 | 7 | 8 | 9 | 39 |
| F | 9 | 8 | 8 | 9 | 8 | 42 |
| G | 8 | 9 | 8 | 9 | 7 | 41 |
| H | 7 | 9 | 8 | 8 | 9 | 41 |
| **I** | **9** | **8** | **8** | **10** | **8** | **43** |

- **Consistency & flow 9.** It has the most mana, the most outlets, the lowest
  curve, and draw that grows with the discard count (Misty Knight, Change of
  Fortune, Shadow of the Grave, repeat wheels). It does not score 10 because three
  of its four big refills are symmetrical wheels that also refill opponents, it has
  no steady upkeep draw like Arena, and the madness count is low.
- **Doing the thing 8.** The discard engine is the deepest of the five. But the
  commander's own loop (madness discard, untap, draw) has the fewest madness cards
  (13 against 16-18), so Anje untaps herself less often than in any other list. The
  deck discards a lot, but much of it through outlets other than Anje.
- **Resilience 8.** It has thin protection (two pieces) and many creature engines,
  but the most noncreature engines and the best refills. It is equal to F, which
  traded more protection for fewer refills.
- **Ceiling 10.** It has the highest damage per discard of the five. Ojer raises
  every red 1-2 damage ping to 4 per opponent, and Artist's Talent L3 is a second
  amplifier. Misty Knight and Change of Fortune turn an Anje chain into a full new
  hand, and Naktamun gives a wheel every turn. Glint-Horn + Ojer + any wheel is a
  three-card kill from parts the deck draws into naturally.
- **Interaction 8.** It has two sweepers, and Archfiend of Ifnir is very strong
  here. It also has wide spot removal that hits creatures, artifacts, enchantments
  and graveyards, and it doubles as Anje fuel. Points off for no Fiery Confluence
  and no cheap hard-cast instant creature kill. Above G (no sweeper), below E and H.

## Ranking with I

1. **I (43).** It does what F does (flow without running out), with more mana, a
   lower curve and more outlets. Its draw rewards the discard count instead of just
   drawing more. Its top end (Ojer, Naktamun, Misty Knight) is the strongest of the
   five. Weak spots: the fewest madness cards, so Anje untaps less often; the
   thinnest protection; and a second mana rock.
2. F (42). 3. G (41). 4. H (41). 5. E (39). (Order and tie-break as given.)

## Cards in I that are in none of E-H

Nonland (17):

| Card | Role | Verdict vs what E-H ran in that role |
|---|---|---|
| Misty Knight, Hero for Hire | outlet + draw engine | **Clear upgrade, the best new card.** It is a 2-drop rummager like Rummaging Goblin (G) or Mishra (E), but it draws one card per discard this turn. After an Anje chain or a wheel it draws 4-8+. No other list has a card that turns the discard count into cards. Weak point: a 3/1 body with no haste (Greaves helps). |
| Naktamun Lorespinner // Wheel of Fortune | repeat wheel | **Upgrade.** It is F's Magus of the Wheel, but it repeats every upkeep that any player has 1 or fewer cards, without Kiki. That is easy in an Anje deck. Watch it at Bracket 2 (see flags). |
| Ojer Axonil, Deepest Might | damage amplifier | **Upgrade, the biggest damage jump.** Every red 1-ping becomes 4 per opponent, stronger than Artist's Talent L3's +2 (G). It comes back as a land when it dies. It does not help black or life-loss payoffs. |
| Change of Fortune | one-sided wheel | **Upgrade over Read the Bones / Night's Whisper here.** After a few Anje activations it draws more than a wheel and does not refill opponents. Each card discarded is a separate trigger for Glint-Horn, Brallin, Feast and Spider-Man. |
| Shadow of the Grave | card recovery | **Upgrade, a strong pick.** A 2-mana instant that, after a wheel, Change of Fortune or Anje chain, returns every non-madness discard. Better here than Call to the Netherworld (E-H). |
| Matzalantli, the Great Door | free looter / mana | **Upgrade.** A loot every turn for no mana. It can flip to The Core, which taps for X once four permanent types are in the graveyard (lands, creatures, artifacts, enchantments all get discarded here). |
| Hazoret's Monument | outlet + cost reducer | **Good.** 18 red creatures cost 1 less, and each creature cast (madness creatures too) is a rummage. No E-H list had a rummage that triggers off casting creatures. It does nothing on turns you cast no creature. |
| Rubble Rouser | mana + ping | **Good.** ETB rummage, then taps for R and 1 damage to each opponent (4 with Ojer). Small tension: it exiles graveyard cards that Shadow of the Grave, Takenuma, Witch's Cottage and Cabal Ritual's threshold want. |
| Magda, the Hoardmaster | mana | **Fair.** A 2-mana Treasure each turn the deck targets an opponent, which is most turns. It is a fragile 2/2. It is about level with Generous Plunderer and worse for this deck than G's Bog Witch. |
| Typhoid Mary, Fractured | value attacker | **Fair.** After any discard you pick Treasure, a card, or drain 2, but only when a 3/3 attacks. It is not madness, and it took the slot of a madness creature (Kitchen Imp, Bloodhall Priest). |
| Kellogg, Dangerous Mind | mana + steal | **Weak.** It must attack to make Treasure, the steal costs five Treasures, and it does nothing with discard. It is the weakest new creature. |
| Daily Bugle Newspaper | rummage + Treasure | **Even.** Same text as Collector's Vault (E-G). It is a rename, not a change. |
| Wheel of Misfortune | wheel | **Fair.** Usually you can wheel alone for 1 damage, which is better than it reads. But opponents can deny it by matching your number, so it is less sure than Wheel of Fortune. It is the third wheel, and the least reliable. |
| Withering Torment | spot removal | **Even.** A 3-mana instant for a creature or enchantment. It hits more than Terminate (E, G, H) but costs a mana more. |
| Ichor Slick | madness removal | **Even.** Small (-3/-3), but it is madness and cycling, so it untaps Anje and triggers Archfiend of Ifnir and Faith of the Devoted. Similar to Murderous Compulsion (F, G). |
| Cabal Ritual | burst mana | **Weak.** It spends a card for one turn of mana in a deck that already has 17 sources. Threshold is reachable, but madness cards go to exile, not the graveyard. |
| Liquimetal Torque | mana rock | **Weak-to-fair, and flagged.** E-H used Sol Ring as their only rock. Its upside is turning any permanent into an artifact for Vandalblast or Rakdos Charm, which is real but narrow. |

Lands (9 new): Blightstep Pathway, Blazemire Verge, Tainted Peak and Dark Fortress
are untapped duals. They are upgrades over E-H's Graven Cairns, Sulfurous Springs
and Canyon Slough (Urborg turns Tainted Peak on all the time). Cabal Coffers +
Urborg is a real mana engine for madness X spells. It is not infinite, but Urborg
also gives opponents Swamps. Witch's Cottage is a Swamp with creature recursion, a
good pick. Geier Reach Sanitarium is an instant-speed outlet that also loots for
everyone: fine. Dragon-Cursed Halls is colorless and only matters on combat damage:
weak, the one land I would cut.

## Flags

- **Game Changers:** none (probe 31 results, no match).
- **Two-card infinites / free loops:** none. Misty Knight + Anje, Change of Fortune +
  Shadow of the Grave, and Coffers + Urborg are all bounded by taps, mana or cards in
  hand. Reflection of Kiki-Jiki can copy Big Game Hunter (repeat removal of a
  power-4+ creature each turn), Rubble Rouser or Glint-Horn. Those are bounded too.
  It cannot copy Naktamun usefully, because the token is not prepared and dies at
  end step.
- **Repeat-wheel engine:** Naktamun Lorespinner gives a Wheel of Fortune every turn
  from one card. It is the same concern as F's Kiki + Magus, and stronger, because
  it needs no second card. With Glint-Horn + Ojer, or with Magmakin, one wheel can
  take a whole table from 20 to near 0. That is not a loop, but at Bracket 2 it is
  the fastest finisher of the five lists. Watch it under "avoid multi-card board
  loops" and for pod feel.
- **Plain mana rocks:** Sol Ring and Liquimetal Torque. Torque is the only second
  rock in any of the five lists.
- **Generic tutors:** only the shared Cool but Rude level 3.
- **Lands:** 38, not under the floor. Three lands that make only colorless or need
  an input (Geier Reach, Dragon-Cursed Halls, Cabal Coffers).
- **Name check for the player:** Naktamun's prepare spell is named Wheel of Fortune,
  and the list also runs Wheel of Fortune. Its card name is Naktamun Lorespinner, and
  the rulings say it can only be cast as the creature, so I read the pair as
  singleton-legal. I found no ruling that settles it directly; confirm with the
  deck site.

## Response to the builder

Re-checked on 2026-12-30 with `card_lookup` for Dragon-Cursed Halls (it has no
rulings), Kellogg, Cabal Ritual, Liquimetal Torque, Withering Torment, Ichor Slick
and Vandalblast. For point 4 I also read the player profile's requirements
(`player_profile`).

1. **Dragon-Cursed Halls: unchanged (weak).** The text is "{1}, {T}: Until end of
   turn, target creature gains 'Whenever this creature deals combat damage to a
   player, create a Treasure token.'" One activation costs the land's own mana plus
   {1}. It targets one creature, and that creature gets one Treasure per
   combat-damage hit. That spends 2 mana this turn for 1 Treasure next turn, unless
   the creature has double strike or connects more than once, and nothing in List I
   does. It stores mana but loses some along the way, so it is not ramp. Next to an
   untapped dual, it is the land I would still cut.
2. **Kellogg: changed, weak to fair.** The builder is right on the numbers. Haste
   plus "whenever Kellogg attacks, create a Treasure" refunds 1 the turn he lands
   and makes 1 every turn after. First strike on a 3/2 means he kills a 3-toughness
   blocker before it can hit back. So he is a hasty Treasure creature that attacks
   well, and the Treasures also feed Magda's dragon and his own steal. What still
   holds him back: he does nothing with discard, and he only pays off when attacking
   is safe. Fair, not weak.
3. **Cabal Ritual: changed, weak to fair-to-good.** Threshold needs 7 cards in your
   graveyard. Five fetches, cast instants and sorceries, and every non-madness
   discard from 14 outlets fill it, so turn 6-7 is realistic. (Madness cards you
   cast go to exile, and Rubble Rouser eats graveyard cards, so it is not
   guaranteed.) At threshold it is {1}{B} for {B}{B}{B}{B}{B} at instant speed: +3
   net. Faith of the Devoted asks {1} per discard for "each opponent loses 2 life",
   so five black mana during a discard chain is up to 10 life from each opponent.
   That feeds the win. I undersold it as one-turn mana. It still costs a card.
4. **Liquimetal Torque: partly changed. The synergies are real, but the profile
   flag stays.** Checked against Magda's ruling, Torque's second ability aimed at an
   opponent's permanent is a crime, so it makes a tapped Treasure. But both of
   Torque's abilities need {T}, so the crime turns this turn's {C} into a Treasure
   for later. It is not extra mana. It also only helps on a turn with no other crime
   (Magda triggers once per turn), and this deck commits crimes most turns anyway.
   The Vandalblast and Rakdos Charm trick (any nonland permanent becomes an artifact
   until end of turn) is real, and it is the strongest argument. Profile rule: "No
   mana rocks that don't otherwise assist the plan: ramp must draw, trigger the
   commander, or feed the win." Torque does not draw, trigger Anje or feed the win.
   Its extra is removal access, which supports the deck but is none of those three.
   So by the letter of the rule it is still a flagged rock. Whether removal counts
   as "otherwise assist the plan" is the player's call, since it is the player's
   rule. If you rule that it counts, record it the way Mind Stone and Sol Ring were
   recorded.
5. **Withering Torment vs Ichor Slick: changed for Withering Torment, even to
   upgrade.** I had rated each card against what E-H ran in its role (Terminate,
   Murderous Compulsion), not against each other. On the head-to-head the builder
   is right. Withering Torment is a 3-mana instant that destroys any creature or an
   enchantment. Ichor Slick is -3/-3 at sorcery speed for {2}{B}, or {3}{B} on
   madness. E-H's only enchantment answers were Feed the Swarm (sorcery) and Chaos
   Warp. An instant enchantment answer in black-red is a real gain. Ichor Slick stays
   "even": it earns its slot as Anje fuel (madness plus cycling, which triggers
   Archfiend of Ifnir and Faith), not as removal. Between the two, Ichor Slick is the
   one to cut.
6. **"Doing the thing": changed, 8 to 9.** anje-verdict.md does not quote the
   request word for word. Its definition of the job is: "discard, untap and draw
   again without running out." The untap is the means. The thing is a steady stream
   of discards that pays off without the hand running dry. Each discard triggers
   Glint-Horn, Brallin, Feast, Spider-Man, Faith and the rest, whatever the outlet.
   That judge's own scores agree: F has the most madness (18) and got 8, while G
   (discards into mana, best damage per discard) and H (most payoffs) got 9. My knock
   weighed madness count more than that judge ever did. List I makes more discards
   per turn (14 outlets), has the most payoffs plus two amplifiers, and refills best
   (Misty Knight, Change of Fortune, Shadow of the Grave, wheels). So it does the
   thing better, not worse. It is a 9, not a 10, because Anje's untap is still the
   cheapest outlet in the deck. With 13 madness cards, more of I's discards cost mana
   (Misty Knight, Converter, Bugle at {2}) than in a 16-18 madness list.

No other score moves. The Kellogg, Cabal Ritual and Withering Torment upgrades
confirm the existing Consistency 9 and Interaction 8 rather than raise them.

### Revised scores

| Deck | Consistency & flow | Doing the thing | Resilience | Ceiling | Interaction | Total /50 |
|---|---|---|---|---|---|---|
| E | 7 | 8 | 7 | 8 | 9 | 39 |
| F | 9 | 8 | 8 | 9 | 8 | 42 |
| G | 8 | 9 | 8 | 9 | 7 | 41 |
| H | 7 | 9 | 8 | 8 | 9 | 41 |
| **I** | **9** | **9** | **8** | **10** | **8** | **44** |

Rank unchanged: I 44, F 42, G 41, H 41, E 39.

### Follow-up: replacements for Dragon-Cursed Halls and Kellogg

Card text and rulings re-checked 2026-12-30 with `card_lookup` / `card_rulings`.

**Land slot (for Dragon-Cursed Halls).**

- **Top pick: Mount Doom.** It reads "{T}, Pay 1 life: Add {B} or {R}", so it is
  an untapped source of either color, which the Halls was not. It also gives two
  things this list lacks:
  - A mana sink in the drain plan: "{1}{B}{R}, {T}: Mount Doom deals 1 damage to
    each opponent." It is a colorless land, so Ojer does not raise it, but Artist's
    Talent L3 does (any source you control), making it 3 to each opponent.
  - A wipe: "{5}{B}{R}, {T}, Sacrifice Mount Doom and a legendary artifact: Choose
    up to two creatures, then destroy the rest." List I has three legendary
    artifacts to feed it: Matzalantli, Hazoret's Monument, and Harnfel (Birgi's
    back face). The chosen creatures are not targeted (ruling), so you keep Anje
    plus one engine. That covers the missing Fiery Confluence.
  - Costs: 1 life per mana tap, and the wipe is a once-a-game, 7-mana sorcery.
- **Alternative 1: Sokenzan, Crucible of Defiance.** "{T}: Add {R}", untapped,
  with no condition. Its channel ability ("{3}{R}, Discard this card: Create two 1/1
  colorless Spirit creature tokens. They gain haste until end of turn. This ability
  costs {1} less to activate for each legendary creature you control") is a discard
  that triggers every payoff and counts for Misty Knight and Change of Fortune. With
  Anje plus any of Misty, Ro Laren, Inti, Spider-Man, Brallin, Tinybones, Typhoid
  Mary, Magda or Birgi out, it costs {1}-{2}. It makes only red, and red is the
  color the deck already has more of (8 Mountains).
- **Alternative 2: Canyon Slough.** Land — Swamp Mountain, so every fetch in the
  list finds it, and it counts as a Swamp for Cabal Coffers and Witch's Cottage.
  "Cycling {2}" turns a spare late land into a discard that also draws a card.
  Archfiend of Ifnir and Faith both trigger on cycling, and Bone Miser adds {B}{B}
  for a discarded land. Its downside: "This land enters tapped."

**Ramp slot (for Kellogg).**

- **Top pick: Enterprising Scallywag.** It reads: "At the beginning of your end
  step, if you descended this turn, create a Treasure token." You descend when a
  permanent card goes to your graveyard from anywhere (ruling). In this list that
  happens most turns: discarded lands, creatures and artifacts, plus five fetches.
  It does not have to attack or survive combat, which Kellogg does. It costs
  {1}{R}, or just {R} with Hazoret's Monument out ("Red creature spells you cast
  cost {1} less"), and casting it triggers the Monument's rummage. What it is
  missing: Kellogg's evasion-free 3-power first striker body and the late steal.
  Madness cards you cast go to exile, not the graveyard, so they do not count as
  descending. A pure-madness turn gives nothing.
- **Alternative 1: Ultimate Green Goblin.** "At the beginning of your upkeep,
  discard a card, then create a Treasure token." That is a free discard every
  turn: it triggers Glint-Horn (4 to each opponent with Ojer), Faith, Feast and
  Monument, and adds to Misty Knight's count. It also makes a Treasure and is a 5/4
  for 3. If you discard it, Mayhem {2}{B/R} lets you recast it from the graveyard.
  The cost: the discard is forced and replaces no card, so it is hand-negative
  under your proposed rule unless you pitch a land to Bone Miser or a madness card.
  Mayhem is not madness, so it does not untap Anje. It is stronger than Scallywag
  when the board is set, and worse when your hand is thin.
- **Alternative 2: Bog Witch.** "{B}, {T}, Discard a card: Add {B}{B}{B}", +2 mana
  per use and a discard trigger each time. The earlier judge rated it G's best fit.
  It also replaces no card (hand-negative), so it is best when paired with Misty
  Knight or Shadow of the Grave on a big turn.
- **From the maybeboard, not recommended:**
  - Sarkhan, Fireblood: its mana "+1" is "Spend this mana only to cast Dragon
    spells", and the list has none (Magda's Dragon is a token made by an ability).
  - Locke: a random mill, and a Treasure only on a milled land.
  - Diamond Pick-Axe: needs an attacker and equip {2}.
  - Battle Hymn: a one-shot ritual that costs a card.
  - Big Score: card-neutral and mana-neutral at 4 mana, a good draw spell but not a
    ramp upgrade.
- **Should Kellogg stay?** Only if you want the body. Scallywag clearly beats him as
  ramp in this list: cheaper, no attack needed, and it fires off the discards the
  deck already makes. I would swap.

**Liquimetal Torque ruling.** Noted. It does not change these picks. Mount Doom's
wipe needs a legendary artifact, and Torque is not legendary, so the two do not
interact. If Torque is ever cut, Mount Doom covers part of the "answer what red
can't" job, but only for creatures.

### Follow-up: Prosper and Vault 21 for the Kellogg slot

Checked 2026-12-30 with `card_lookup` / `card_rulings`.

- **Prosper, Tome-Bound** {2}{B}{R}, 1/4 deathtouch. It has two abilities. "At the
  beginning of your end step, exile the top card of your library. Until the end of
  your next turn, you may play that card." And "Whenever you play a card from exile,
  create a Treasure token." The ruling says the second one counts any card played
  from exile, not only Prosper's own.
- **Vault 21: House Gambit** {1}{R} Saga. Chapters I and II: "Discard a card, then
  draw a card." Chapter III: "Reveal up to five nonland cards from your hand. For
  each of those cards that has the same mana value as another card revealed this
  way, create a Treasure token." The ruling says an X card counts as mana value 0.

**Testing the builder's numbers.**

- **Kellogg, about 1 mana on turn 3: correct.** One Treasure the turn he lands if
  he can attack, then one per attack after that. He pays back his 3 mana after 3
  attacks. On the net-exchange view he costs a card and returns a body plus mana,
  with no card back.
- **Prosper, X mana plus an impulse: correct, and the builder undersells it.**
  Madness casts are from exile, so each one makes a Treasure. That is true on any
  player's turn, and Anje and Moria can discard at instant speed. Other cards also
  play from exile and make Treasure with him: his own impulse card (lands too),
  Inti's exiled cards and Stromkirk's hits. Every one of those plays also pings
  with Shadow of the Goblin.
  - I would not count Naktamun's Wheel. The Treasure ability says "a card", and
    what Naktamun casts is a copy, which is not a card.
  - Once he is set up, a typical turn cycle gives +1 card (the impulse) and about
    1-3 Treasures: 1 from the impulse play, 0-2 from madness casts and Inti plays.
    Wheel and Anje-chain turns give more.
  - He pays back his 4 mana in about two turns. He is the only one of the four that
    is hand-positive: +1 card every turn he lives.
  - Costs: 4 mana, in a curve that already has 7 four-drops, and the impulse card
    is lost if you can't play it by the end of your next turn.
- **Vault 21: chapter by chapter, correct.** Cast on turn 2, chapter I rummages at
  once, chapter II on turn 3, and chapter III on turn 4.
  - Both rummages are free and card-neutral. They trigger every discard payoff and
    count for Misty Knight.
  - Chapter III depends on hand size, and an Anje deck's hand runs small. List I's
    curve has 18 two-drops and 28 three-drops, so pairs are likely. With 3 nonland
    cards in hand, expect 2-3 Treasures; with 2, it is 0 or 2; with 1 or 0, nothing.
    The builder's 1-3 is fair, and wheel turns can push it to 4-5.
  - On net it costs a card (the Saga) for two filtered draws and 1-3 Treasures,
    then it is gone. It returns its 2 mana by turn 4 and nothing after that.
  - Pluses: it is an enchantment, so it survives a creature wipe. When it is
    sacrificed it is a permanent card going to the graveyard, which turns on
    Scallywag the same turn.
- **Enterprising Scallywag**, for comparison: {1}{R}, or {R} with Hazoret's
  Monument out. It makes a Treasure at each of your end steps if a permanent card
  went to your graveyard that turn. It pays back in two turns (one with the
  Monument). It is card-neutral and needs no attack.

**Ranking for the slot.**

1. **Prosper.** He is the only hand-positive option (+1 card a turn), and he turns
   the deck's madness casts and exile plays into Treasure, often 2+ a turn cycle.
   That is the best fit for a list whose main weakness was running low on cards.
   His cost: he is a 4-drop, not early ramp.
2. **Enterprising Scallywag.** The best early ramp. It costs 1-2 mana, fires most
   turns without attacking, and keeps paying all game. It is card-neutral.
3. **Vault 21.** Two free rummages that fuel payoffs and Misty, plus 1-3 Treasures,
   for 2 mana. It is a one-shot that is gone by turn 4 and pays nothing after.
4. **Kellogg.** He has to attack to make mana, does nothing with discard, and his
   payback is the slowest of the four.

If the curve can take one more 4-drop, put Prosper in Kellogg's slot. If you want
the slot to stay early ramp, put in Scallywag. Either one beats Kellogg.

**Kellogg with Pip-Boy 3000 (two slots).** Checked: Pip-Boy 3000 is a {1}
Equipment, equip {2}. Its text: "Whenever equipped creature attacks, choose one —
Draw a card, then discard a card; Put a +1/+1 counter on that creature; Untap up to
two target lands." It has no rulings. The builder is right that the two fit
together. Kellogg has haste and first strike, so he can wear it and attack the turn
he lands and survive most blocks.

- Per attack, the pair makes about 3 mana (Kellogg's Treasure plus two untapped
  lands), or 1 mana plus a free rummage that triggers the payoffs.
- It costs 6 mana over two cards (3 + 1 + equip 2). Using the untap mode, it pays
  back in about two attacks.
- It is card-neutral at best, and all of it rides on one 3/2 that has to keep
  attacking.

Against the same two slots and the same 6 mana, Prosper + Scallywag do more. Their
yield is about 2-4 mana plus +1 card per turn cycle, none of it needs an attack,
and it is split across two bodies, so one removal spell does not take out both.
Per slot, the Kellogg + Pip-Boy pair rates about like Scallywag. That is fine, but
below Prosper, and it is the only option on this list that needs two cards to work.
**Not worth two slots in List I.** If you want Pip-Boy anyway, it is a better
single slot on a creature that already wants to attack: Glint-Horn (haste; its own
rummage only works while attacking) or Typhoid Mary. That way it does not need
Kellogg.

Ranking for the slot is unchanged: Prosper, Scallywag, Vault 21, Kellogg (the
Kellogg + Pip-Boy pair would sit level with Scallywag per slot).
