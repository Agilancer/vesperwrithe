# Level layout and enemy placement in seven Castlevania games

Research for Vesperwrithe, 23 December 2026. Principles only: no map, name or design here is to be copied.

## 0. What this rests on (read this first)

**No web page was opened.** The session's network policy blocked every site I tried (critpoints.net, aztez.com,
doshmanziari.substack.com, popmatters.com, www.4gamer.net by WebFetch; strategywiki.org and castlevania.fandom.com by
curl). I stopped trying hosts after that. What I had instead:

| Mark | Meaning | Trust |
|---|---|---|
| **[S]** | I read this in source code or a data table, in a public GitHub repository, and give the file | High |
| **[S-calc]** | I calculated it from [S] | High for the arithmetic |
| **[W]** | A web search tool's summary of that page. I did not read the page. Quotes are the summary's | Medium to low |
| **[I]** | My inference | Argue with it |

Repositories read (commit):
- SotN decompilation, https://github.com/Xeeynamo/sotn-decomp (`de8c858`), called `sotn/` below. AGPL: facts and numbers only, no code to be taken.
- DSVEdit, https://github.com/LagoLunatic/DSVEdit (`d252b04`): editor for HoD, AoS, DoS, PoR, OoE. Its `docs/lists/* Enemies.txt` say which dials the original designers had on each foe.
- DSVRandom, https://github.com/LagoLunatic/DSVRandom (`9083d02`): enemy randomiser for DoS, PoR, OoE. `randomizers/enemy_randomizer.rb` is one modder's working list of what makes a placement unfair or broken. It is not Konami's own rule set.
- SotN randomiser, https://github.com/3snowp7im/SotN-Randomizer (`614d129`): enemy levels (`src/enemies.js`), weapon stats (`src/stats.js`).
- CotM randomiser, https://github.com/calm-palm/cotm-randomizer (`40a797b`): notes only, of little use.

**Not found:** the text of Igarashi's GDC 2014 talk (https://archive.org/details/GDC2014Igarashi and
https://www.gdcvault.com/play/1020822 hold it), Mark Brown's SotN episode, any Critpoints level analysis, HG101 text,
enemy ATK tables for SotN, room dimensions for the handheld games, save counts for the handheld games.
Coverage is therefore uneven: SotN is strong, CotM / DoS / OoE partial, AoS / PoR / HoD thin and mostly opinion.

---

## 1. Room vocabulary

### 1.1 One SotN area measured whole (Alchemy Laboratory, the second area)

Room bounds from `sotn/src/saturn/stage_02/strooms.c`, foes from `sthlaydt.c`, ids checked against the PlayStation
header `src/st/nz0/nz0.h`. This is the **Saturn** build; I assume the PlayStation room plan is the same [I].
A "screen" is one map cell. 23 rooms (loading and transition rooms left out), 71 screens. **[S-calc]**

| Shape (w x h) | Rooms | |
|---|---|---|
| 1x1 | 7 | save, relic, pickup, link rooms |
| 2x1 | 3 | short corridor |
| 3x1, 4x1 | 2 | long corridor |
| 1x2, 1x3 | 4 | short shaft |
| 1x5, 1x7 | 2 | tall shaft (the 1x7 is a lift) |
| 2x2, 2x3, 3x2, 4x2 | 5 | halls |

- Median room: **2 screens**. Nothing is wider than 4. Corridors are 5 of 23 rooms, shafts 6, halls 5, single cells 7.
- Only **8 of 23 rooms hold placed foes** (a boss would not show in this table). Breathers outnumber fights in room count, though the fought rooms are the big ones (36 of 71 screens).
- The area owns its own machines: spiked floors on buttons, a pushable box, a cannon and lever that opens a wall, a lift worked by a button, a secret wall and a secret floor (entity list in `nz0.h`) [S].

### 1.2 How the areas differ

- **Outer Wall:** "mostly one vertical block". **Caverns:** "largely three horizontal and three vertical rooms". Smaller spaces are hung on dramatically primary ones, and this is the castle's rule. The Royal Chapel is praised for "visual lucidness of layout" [W: https://www.gamedeveloper.com/design/economy-and-thematic-structure-symphony-of-the-night-s-level-design]
- **Marble Gallery:** a clock room between two halls [W: same search, https://castlevania.fandom.com/wiki/Marble_Gallery]
- **Royal Chapel:** one long staircase is the main hazard, then bell towers up to the boss [W: https://strategywiki.org/wiki/Castlevania:_Symphony_of_the_Night/Royal_Chapel]
- **Clock Tower (SotN):** gears of four kinds, a pendulum on a chain, spikes, a bridge that breaks under you, a gear puzzle that opens a room [S: `sotn/src/st/nz1/nz1.h`]
- **Clock Tower (AoS):** small vertical rooms full of gears, platforms and spiked walls; on entry exactly one usable path [W: https://strategywiki.org/wiki/Castlevania:_Aria_of_Sorrow/Clock_Tower and related guides]
- **Machine Tower (CotM):** moving platforms and gears lead to ledges where archers stand; the save room is just past the first moving platform [W: https://strategywiki.org/wiki/Castlevania:_Circle_of_the_Moon/Machine_Tower]
- **HoD** cut irregular rooms to four, two of them based on SotN rooms [W: gamedeveloper article above]. Critics tie its weak castle to sameness (section 4.3).
- **PoR** lets one room turn gravity over, and uses cogs, a train and outdoor rooms with no ceiling [S: `enemy_randomizer.rb`].

**[I]** Each remembered area has one dominant direction (a wall climbed, a stair climbed, a cavern descended, a gallery
crossed) and one machine of its own. The areas people cannot recall have neither.

---

## 2. Enemy placement

### 2.1 Density and mix, SotN Alchemy Laboratory **[S-calc]**

| Room | Foes | Per screen | Kinds | Reading [I] |
|---|---|---|---|---|
| 4x1 corridor | 4 Bloody Zombies | 1.0 | 1 | flat floor, one slow kind |
| 1x5 shaft | 2 Spittle Bones | 0.4 | 1 | a climb with something dripping from above |
| 2x2 hall | 2 Axe Knights, 1 Spittle Bone | 0.75 | 2 | the shaft's pest joins a guard |
| 2x3 hall | 5 Axe Knights, 3 Spittle Bones | **1.33** | 2 | same pair at full strength: the area's exam |
| 3x2 hall | 3 Bone Scimitars, 1 Axe Knight, 2 Blood Skeletons | 1.0 | 3 | undying foes beside a machine |
| 3x1 corridor | 2 Bone Scimitars, 1 Skeleton, 1 Blood Skeleton | **1.33** | 3 | swordsmen on the floor, bone-thrower above them |
| 2x3 hall | 2 Bone Scimitars, 1 Bloody Zombie | 0.5 | 2 | all on the bottom floor |
| 1x2 link | 1 Skeleton | 0.5 | 1 | |

31 foes in all: **0.44 a screen over the area, 0.86 in fought rooms, never more than 1.33. One to three kinds a room, six in the area.**

- **Spacing is uneven on purpose.** Corridor zombies stand at x = 210, 340, 640, 1000: gaps of 130, 300, 360 px. Pair, breath, single, single. Aria is criticised for the opposite: "too many hallways ... with like 3 enemies placed equidistant from one another" [W: https://www.resetera.com/threads/castlevania-aria-of-sorrow.54112/].
- **Floor plus above.** In the 3x1 corridor the swordsmen stand at y=188 (x=220 and 440); the bone-thrower stands between them 80 px higher (x=360, y=108). You are thrown at while you duel.
- **Climbs alternate sides.** The five Axe Knights of the 2x3 hall stand at (160,672), (480,672), (240,320), (80,176), (410,128): each level puts them somewhere new.
- **The first foe is rarely at the door.** 210, 200 and 220 px in for the three corridor-like rooms; the 2x3 hall has one at 80 px.
- At 1.5 px a frame a 256 px screen takes 2.8 s to walk, so 1 foe a screen is one decision about every 3 seconds [S-calc].

**Upper limit.** DoS has "two big rooms with about 25 enemies", one in the Dark Chapel (`00-04-15`), one in Subterranean Hell (`00-06-17`), treated as exceptions [S: `enemy_randomizer.rb`, sector names from `dos_constants.rb`]. The same file counts six or more foes as "lots".

### 2.2 What each kind asks of the player

**Medusa Heads (SotN)** [S: `sotn/src/st/e_medusa_head.h`; S-calc]
- Enter from the screen edge **at the player's own height**, at 1.125 px a frame (he walks 1.5).
- The wave is 40 px tall and 72 px long, one cycle in 64 frames (1.07 s). His jump rises 72 px and lasts 58 frames. One jump is about one wave: that match is why it works [I].
- Near the left edge they come from the right. In mid-screen three in four come from in front. They rarely arrive from behind.
- The spawner has 8 settings: one head every 48, 80, 128 or 192 frames, 4 to 32 alive at most, a petrifying one with a chance of 0, 1/8, 1/2 or always. It runs only inside a set band of the room's height.
- The Reverse Clock Tower drops the fairness: random height, random side.
- Used in two areas of the first castle (Outer Wall, Clock Tower) and three of the second. Kotaku notes the original's "nests" each add one twist, or a second enemy [W: https://kotaku.com/the-perfect-moves-of-an-asshole-video-game-bad-guy-5888474].
- SotN's Clock Tower ladder: a shaft with heads alone, then two shafts with heads, gears and harpies [W: https://strategywiki.org/wiki/Castlevania:_Symphony_of_the_Night/Clock_Tower]. **Learn it bare, then with a machine, then with a hunter.**

**Axe Knight** holds range: walks away when he is nearer than 96 px, comes on beyond 80 to 88, at 0.19 px a frame [S: `entity_axe_knight.h`]. A slow wall. Works where he cannot be walked round: corridors and landings [I].

**Spear Guard** patrols, wakes when he is within 32 px of its own height, then holds 100 to 120 px [S: `e_spear_guard.h`]. It guards **a floor**, so it belongs on a storey you must cross, not in an open hall [I].

**Skelerang** starts inside 128 to 144 px and reacts inside 80 [S: `e_skelerang.h`]. In DoS it can lean against a wall and then notices more slowly: a foe you may surprise [S: `DoS Enemies.txt`].

**Bone Pillar / Fish Head** are stacked in any number (the dial is height) [S: AoS, PoR, OoE lists]. SotN's chapel stair puts Corner Guards and double pillars on the flight; one head is an unbreakable spike ball that rolls **down the stairs**. Guards "move slower when going up" [W: StrategyWiki, https://portforward.com/games/walkthroughs/Castlevania-Symphony-of-the-Night/Royal-Chapel.htm]. The stair turns a turret into a moving hazard.

**Fleamen** arrive once, 1 to 5 together, not endlessly [S: DoS and PoR lists]. HoD drops them from the ceiling [S: `HoD Enemies.txt` 64]. OoE and AoS have a bird that carries them in [S: Altair]. Always an event, never scenery.

**Bats** hang from the nearest ceiling singly, or fly in from the sides on a timer [S: DoS, OoE lists].

**Zombies / Ghouls / Mud Men:** DoS spawns one every 64 frames up to a cap; OoE's default is 4 at once within 128 px of the spawner [S]. Slow bodies with a **cap and a territory**.

**Gunmen (PoR)** come as a rank of three, outer two kneeling, middle standing, swapping places [S: `PoR Enemies.txt` 33]. One kind that is a formation by itself.

**Pieces that assemble.** OoE's Axe Knight can start as a heap that rises when you come near; gargoyles can be live or pure decoration [S: `OoE Enemies.txt` 08, 4A]. Set dressing that is sometimes a foe is a cheap scare, if the player has met both.

**The core test:** a good foe should be as dangerous to avoid as to fight; most later situations fail to challenge or block an aggressive player [W: https://aztez.com/blog/2013/11/26/enemy-study-castlevania-dawn-of-sorrow/].

### 2.3 Rosters, SotN first castle

Kinds from each stage header (`sotn/src/st/<stage>/<stage>.h`), levels from `SotN-Randomizer/src/enemies.js` [S].
The headers are not fully named, so counts are "at least".

| Area | Kinds | Levels | Notes |
|---|---|---|---|
| Alchemy Laboratory | 6 | 2-4 | the six include the undying Blood Skeleton, listed as level 0 |
| Outer Wall | 9 | 7-12 | Medusa 7-8 under Spear Guard 10, Armor Lord 12 |
| Royal Chapel | 10 | 5-15 | Skelerang 5 kept beside Hunting Girl 15 |
| Clock Tower | 10 | 7-20 | Medusa 7 to Cloaked Knight 20 |
| Colosseum | 13 | 3-19 | all duellists |
| Catacombs | 11 | 0-23 | Hellfire Beast 23 |

- **New kinds arrive with every area, and one or two old weak kinds stay on as harassers.** A level 7 Medusa Head beside a level 20 knight is not filler: it breaks your footing while the knight does the damage [I].
- **Elites stand alone.** The Clock Tower has "a lone Cloaked Knight above", with a life and a heart upgrade on either side [W: StrategyWiki Clock Tower]. Hard foe, visible prize, nothing else in the room.
- **Bosses return as common foes:** AoS's Creaking Skull [W: https://www.vgmuseum.com/mrp/NewCV/stage-aos.htm].
- **Second-visit change:** the SotN entrance exists as two stages; wargs, zombies and mermen first, then heavy melee kinds (Blade, Gurkha, Hammer, Owl Knight) [S: `no3.h`, `np3.h`].

### 2.4 Fairness rules a modder had to write down **[S: `enemy_randomizer.rb`]**

1. No foe within **64 px** of a side door, 96 px below a door overhead, 128 px above one underfoot.
2. A charger needs **256 px** from a door: Tin Man is "so fast that the damage would be unavoidable".
3. No gunman with a line of sight to a door, and none in rooms wider than 3 screens: they "can shoot from offscreen, which can be unfair".
4. Spawners per room are capped; none above a drop.
5. Swinging foes do not share a room with cogs you stand on.
6. Rolling or crawling giants need 96 px of floor each side.
7. A room's difficulty is budgeted as the **sum of its foes' attack**, and no single foe may exceed the original room's strongest by more than a set factor (1.1 on Casual).

---

## 3. Damage and hits to kill

### 3.1 Two formulas, two games

| Game | Damage he takes | Effect |
|---|---|---|
| SotN | `attack - DEF`, least 1. Weak ×2, resist ÷2, poison ×2 [S: `sotn/src/dra/5D5BC.c`] | Each point of armour removes a point from **every** hit. Once DEF passes attack, every blow is 1. **The late game must collapse** |
| CotM | `STR² / (10 × DEF)`, least 1, ×4 if frozen or stoned [W: https://castlevania.fandom.com/wiki/In-Game_Formula, https://gamefaqs.gamespot.com/gba/449471-castlevania-circle-of-the-moon/faqs/69188] | Armour never zeroes anything; a foe twice as strong hits four times as hard |

SotN's own hits work the same way (attack minus DEF, least 1), and weapon attack below STR adds all STR, above it only half [S]. A great weapon plus armour therefore compounds. Critics agree on the result: the Crissaegrim (four hits a swing, no recovery, usable while moving) "makes the rest of the game very easy" [W: https://guides.gamercorner.net/sotn/weapons/crissaegrim, https://www.cbr.com/castlevania-symphony-of-the-night-best-weapons/]. At DEF 100 or more a hit that does no real damage does not even stagger him [S].

### 3.2 Numbers

**SotN, hits to kill early** [S-calc from `src/stats.js`; HP from W: https://www.castlevaniacrypt.com/sotn-enemies/]. STR 6 with a Short Sword is attack 8, foe DEF ignored:
Zombie HP 1 = **1 hit**, Bone Scimitar 18 = **3**, Bloody Zombie 24 = **3**, Warg 32 = **4**. He starts at about 70 HP. Spikes carry attack 15, about a fifth of that [S: `e_spikes.h`]: a toll, not a death.

**SotN knockback grows with the wound** [S]: a hit that takes half his full life or more throws him; a blow whose raw attack is at least 2% of his full life knocks him up and back (4 px a frame up); less is a flinch.

**CotM, damage per touch** [S-calc from the formula; STR from W: https://gamefaqs.gamespot.com/gba/449471-castlevania-circle-of-the-moon/faqs/48483 and the Medusa entry from the CotM search]. I could not confirm his starting DEF, so three are shown:

| Foe (HP / STR) | DEF 100 | DEF 200 | DEF 300 |
|---|---|---|---|
| Skeleton Bomber (20 / 50) | 2.5 | 1.2 | 0.8 |
| Skeleton (25 / 65) | 4 | 2 | 1.4 |
| Medusa Head (6 / 120) | 14 | 7 | 5 |
| Zombie Thief (120 / 185) | 34 | 17 | 11 |
| Wight (110 / 235) | 55 | 28 | 18 |

Medusa Head: dies to one blow, hits like a heavy. That is a glass cannon used as a hazard [I].

**DoS** [W: castlevania.fandom.com `The_Dark_Chapel/Enemy_Data`, `Demon_Guest_House/Enemy_Data`], HP / ATK: Peeping Eye 15 / 8, Mini Devil 20 / 25, Skelerang 32 / 29, Catoblepas 70 / 26, Great Armor 115 / 45. Nuisances and guards do similar damage; what sets the elite apart is **4 to 6 times the life and 1.5 to 2 times the hit**.

**OoE** [W: https://castlevania.neoseeker.com/wiki/Bestiary_(Order_of_Ecclesia), fandom data pages], HP: Zombie 9, Skeleton 12, Nominon 16 (ATK 12), Merman 17, Bone Scimitar 17, Axe Knight 23, Fishhead 50; later Yeti 166, Lizardman 180, Werewolf 184, Devil 444. If Shanoa has about 100 HP at the start (**not confirmed**), an early hit is about an eighth of her life.

### 3.3 Why OoE and CotM are the hard ones

- **OoE:** strong foes hit for around 100 while a Potion heals 50, and the shop limits you to nine; resisted attacks do much less, so the right weapon type is the skill [W: https://worthplaying.com/article/2008/11/9/reviews/56473-nds-review-castlevania-order-of-ecclesia/, nintendoworldreport.com/review/17075, wcrobinson.org]. It "regulates your power level" strictly [W: https://metroidvaniareview.com/castlevania-order-of-ecclesia/]. PopMatters finds it fair because the player keeps every tool and may change approach after a death [W: https://popmatters.com/128116-transparent-difficulty-in-order-of-ecclesia-2496168936.html]. Its critics say foes are **damage sponges**, difficulty without clever design [W: resetera, gamefaqs threads below].
- **CotM:** the squared formula, thin healing and status effects (the Underground Gallery is hard because most foes there poison) [W: GameFAQs guides]. Complaint: normal foes take many hits and the game "EXPECTS you to grind" [W: https://indiegamerchick.com/2025/02/07/circlegetsthesquare/ and Backloggd].
- **Too easy:** HoD, "a cakewalk" [W: Metacritic user reviews, nerdbacon.com, goombastomp.com]. SotN late, for the reason in 3.1. Igarashi meant SotN to break the series' hard reputation, a game "anyone could play" [W: https://shmuplations.com/kojiigarashi/].
- **Uneven:** AoS, "probably died less than five times before reaching the clock tower, which was the first area with truly challenging rooms" [W: https://myswordisunbelievablydull.wordpress.com/2012/09/17/aarpg-castlevania-aria-of-sorrow-review/].

---

## 4. Platforming

### 4.1 His reach against the hazards (SotN) **[S-calc]**
Walk 1.5 px a frame; jump rises 72 px (4.5 tiles) and lasts 58 frames; about 87 px across (5.4 tiles); gravity halves for a moment at the top, giving time to aim. When hit he is thrown back at up to 2.5 px a frame.
**[I]** A leap of 4 tiles or more leaves about one tile to spare, so any knockback turns it into a fall. That is where a Medusa Head hurts, and where a second hazard is cruel.

### 4.2 Where jumping matters
- **Clock towers carry it.** AoS's is "the one area which consistently features environmental challenges and hazards, with enemy placement that causes the player to stop and figure out what to do" [W: the 2012 AARPG review search]. The compliment is also the criticism of every other area.
- **Spikes stand in few places:** four of SotN's first-castle areas (chapel, Olrox's, catacombs, clock tower), behind an armour that lets you break them [S]. The gate is damage, so a bold player can pay it.
- **OoE:** the channel's spikes are crossed with the magnet glyph [W: sephirosuy and vhayste guides]. The new move is taught by a hazard that needs it.
- **CotM's Machine Tower:** archers on ledges beside the lifts; the advice is to jump, draw the shot, then strike [W]. The platform sets the clock, the archer sets the question.
- **Foes and machines are combined with care:** see rule 5 in 2.4.

### 4.3 What players dislike, and the lesson

| Complaint | Game | Lesson |
|---|---|---|
| "repeats the same enemy formation 3-4 times" along corridors; half the areas recolour earlier ones; "a corridor you walk towards the end" [W: https://www.resetera.com/threads/lttp-order-of-ecclesia-a-disappointing-game.1246956/, https://gamefaqs.gamespot.com/boards/945837-castlevania-order-of-ecclesia/79482836] | OoE | Use a formation once, then change one thing |
| Three foes at equal distances | AoS | Vary gap, height and kind |
| Last four paintings reuse the first four; "long boring hallways"; few obstacles that need the partner or powers [W: https://www.vgmuseum.com/mrp/cv-por/rev-por.htm, 1upvscpu.com, Steam MetroidvaniaReview] | PoR | Reuse the kit, never the plan; build for the powers he has |
| Second castle a near copy, too few warps, gates that are locked doors rather than powers [W: https://www.resetera.com/threads/why-is-harmony-of-dissonance-mostly-considered-the-weakest-exploration-castlevania.608079/ and reviews] | HoD | Make returns shorter each time; gate with abilities |
| "a ton of annoying backtracking and not nearly enough fast-travel tunnels"; dead ends with small rewards [W: IndieGamerChick, Backloggd] | CotM | A dead end must pay, or loop |
| Exploration "just leads to shortcuts"; no life upgrades; last two areas feel "cut-and-pasted"; scarce saves [W: https://www.dcgameblog.com/2008/10/castlevania_dawn_of_sorrow_is/, GameFAQs, Backloggd] | DoS | Keep one real reward a branch; the finale needs the most care |
| Enemy placement worsens in the inverted castle [W: Backloggd] | SotN | Place foes for the room as it is now |

Two complaints named in the brief, **CotM's double-tap dash** and **knockback into pits**, did not turn up in any source. I believe the dash complaint is common, but have no citation.

---

## 5. Pacing

- **Saves, SotN** [W: StrategyWiki area pages, map coordinates]: Alchemy Laboratory 3, Caverns 3, Marble Gallery 2, Outer Wall 2, Colosseum 2. In the laboratory that is one per ~24 screens [S-calc]. On the Outer Wall the two saves are 11 rows apart with the warp between them.
- **Warps:** five in the whole first castle (six on Saturn), each marked by its own animal [W: same].
- **Save before the test:** the chapel's is just inside its entrance, before the great stair; the Machine Tower's just after the first moving platform; PoR's Nest of Evil has one by its door [W].
- **Pure combat is kept optional.** The Nest of Evil is 7 levels of 6 rooms, each level ending in a boss, unlocked late, with top rewards [W: https://castlevania.fandom.com/wiki/Nest_of_Evil]; CotM's Battle Arena is the ancestor. The punishing room exists, off the main road.
- **Breathers are plentiful:** 15 of 23 laboratory rooms hold no placed foe [S].
- **Rewards beside danger:** upgrades flank the lone Cloaked Knight; CotM puts an MP upgrade behind a breakable wall, guarded by a Heat Shade [W].
- **Secrets have a grammar:** SotN has breakable walls, false floors, hit-the-gear and push-the-box puzzles, each with one tell of its own per area [S: stage headers; "one tell" is I].
- **Replay over length:** Igarashi preferred a game played many ways over many days to a hard one finished in a few [W: 1997 Konami Magazine, fan translation, https://www.tumblr.com/thearkhound/183722238953/1997-castlevania-symphony-of-the-night-interview].
- **Plan the outside first:** a full map was drawn from the castle's exterior, then ideas given to each area by how the game should flow [W: Unreal Engine / Red Bull Bloodstained interviews; the summary does not say which].
- **Prove the fight:** a boss's own designer must beat it unhurt, with only a dagger [W: https://kotaku.com/bloodstaineds-designers-had-to-prove-bosses-could-be-be-1836667028].

---

## 6. 25 rules we should apply

Numbers are SotN's, in its pixels. Scale to our hero's jump and screen before use.

1. Give each area one dominant direction and one machine it owns. (1.1, 1.2)
2. Keep most rooms to 1-4 screens; let only a few be great halls or tall shafts. (1.1)
3. Aim for about 1 foe a screen in fought rooms and keep anything past 1.5 for named set pieces. (2.1)
4. Let one to three kinds share a room, never more without a reason. (2.1)
5. Leave a good share of rooms without a fight, so the next one lands. (1.1, 5)
6. Never space foes evenly: group, gap, single. (2.1 against AoS)
7. Never repeat a formation; change height, order, partner or floor each time. (4.3, OoE)
8. Debut a kind alone on flat floor, then on a climb, then with a partner, then with the area's machine. (2.1, 2.2)
9. End each area with an exam room that uses its own pair at full strength. (2.1)
10. Pair a floor foe with one above and between: a duel under fire. (2.1)
11. On a climb, move the foe to a different side each storey. (2.1)
12. Put stair foes where the stair helps them: things that roll, drop or throw down it. (2.2)
13. Put range-holders (axe, spear) where they cannot be walked round: corridors, landings, bridges. (2.2)
14. Match a flier's wave to the jump, so one good jump clears one wave. (2.2)
15. Bring harassers in from in front and at his height, not from behind at random. (2.2)
16. Give every spawner a cap, a rhythm and a territory; make swarms arrive once, as an event. (2.2)
17. Keep one weak old harasser beside the new elite. (2.3)
18. Let an elite hold a room alone, with its prize in sight. (2.3)
19. Make every foe as costly to run past as to fight, or move it. (2.2)
20. Keep doors clear: 64 px for walkers, 256 px for chargers, no shooter with a line to the door. (2.4)
21. Budget each room by the sum of its foes' attack, and cap the strongest single foe. (2.4)
22. Never use plain subtraction for armour; use a ratio, so armour helps but never zeroes a blow. (3.1)
23. Make it hard by damage and position, not by life: common foes 1-4 hits, elites 4-6 times a nuisance's life. (3.2, 3.3)
24. Make jumping matter in every area, not only the clock tower: a leap, a hazard that taxes a slip, and at most one foe contesting it. (4.1, 4.2)
25. Save just before the test, shorten every return, and pay every dead end. (4.3, 5)

### Where these meet the project's own standing rules
- The owner's `HARD` setting and `garrison()` add foes and must not be thinned. Rules 3 and 5 should shape **where** the extra ones stand (knots and gaps, named rooms), not cut them.
- "Do not bring back streaming zones": rule 16's endless spawners are allowed only for a boss. A Medusa-like flier would need fixed places, or the owner's word.
- Rule 20's 64 px is **looser** than the project's 150 px door pocket. Keep 150; the charger's 256 px is the useful addition.
- "A way up is a stair, never a ladder of ledges": rule 24's leaps belong across gaps, machines and broken floors, not in stacked ledges.

### Worth reading if the hosts are allowed
gamedeveloper.com (SotN structure essay, Igarashi's advice), aztez.com (the per-enemy study), 4gamer.net and
famitsu.com (GDC talk), strategywiki.org and castlevania.fandom.com (per-room enemies, ATK tables), gamefaqs.gamespot.com
(CotM and OoE bestiaries), popmatters.com, shmuplations.com.
