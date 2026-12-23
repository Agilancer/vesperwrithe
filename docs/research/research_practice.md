# What designers and close critics say: encounters, platforming, numbers, world structure
Research for Vesperwrithe, 23 December 2026. Nothing in the repository was edited.

## 0. READ THIS FIRST: how far to trust it

**No article was opened.** This session's network settings block outside sites. Eight page fetches were tried on
yachtclubgames.com, critpoints.net and deepnight.net; all failed, and I stopped there. Everything marked **[S]** comes from
about 63 web searches, each of which returns a machine-written extract of the page, not the page. So:
- **[S]** = the search extract for that URL says this. The page itself was NOT read. Words in quotation marks are the
  wording the extract relayed; check them at the page before quoting them to anyone.
- **[S, forum]** = as above, and the page is player talk, a fan wiki or a small blog. Weak evidence.
- **[C]** = read directly in this repository's code (a quick look, no exhaustive audit).
- **[I]** = my inference or proposal. All tile layouts and tick counts in sections 1 and 2 are [I] unless marked: the source
  gives the principle, I fitted it to our hero. They need playtesting.
- **[R]** = from general knowledge, not looked up or confirmed this session.

**Asked for and NOT found**: the Ori GDC talks (one Q&A extract only), Rain World, Axiom Verge, Guacamelee, Salt and Sanctuary, "Sequelitis",
"Learn to jump", Retronauts, measured wind-up frames for any named metroidvania, enemies-per-screen counts for any shipped
game, The Lost Crown's pit penalty, Metroid Dread's damage numbers. For Celeste's GDC talk, Boss Keys and the Tropical Freeze
video I have second-hand summaries only. Castlevania itself I kept short, on the NES games; the GBA and DS games were not covered.

**To read the pages properly** the session's network settings must allow: www.yachtclubgames.com, old.yachtclubgames.com,
critpoints.net, www.gamedeveloper.com, www.anatomyofgames.com, deepnight.net, threadreaderapp.com, maddymakesgames.com.
Most worth reading first: Yacht Club deep dives 2/5 and 5/5; Anatomy of Games on Castlevania 1 and 3; Critpoints on enemies.

### Our hero in the units used below [C], sums [I]
- Runs 2 px a tick (7.5 tiles a second); crosses a 640 px view in 320 ticks (5.3 s). Ticks are 60 a second.
- Jump: 5.5 up against 0.215 gravity = 70 px high (4.4 tiles), 51 ticks in the air, 102 px long (6.4 tiles) at a run.
- Coyote time 6 ticks, jump buffer 7, strike and dodge buffer 6, 5 px of head-corner correction. This is already in
  Celeste's class: coyote time there is commonly given as 6 frames, though sources disagree (one says 5) [S, blogs]
  https://sharik.fr/game-feel/blog/en/coyote-time-godot/ . The controls are not where the challenge should come from.
- **Knockback**: a light hit on the ground is a short stagger (1.5 px a tick, dying away over 11 ticks: under half a tile). A heavy hit (22% of life
  or more), or ANY hit in the air, throws him: 2.3 px a tick sideways and 3.1 up, about 29 ticks, **about 66 px = 4 tiles**.
- Untouchable after a hit: 55 ticks (light), 80 (thrown), 90 (set back from a pit).
- A pit costs **12 less his defence, never under 1**, and sets him back on his last SOLID footing (one-way ledges do not count).
- Touching a foe costs 0.6 of its attack unless its kind says otherwise, and in the air it throws him like any hit.
- Tells: I saw calls for a glint of 10 ticks and a heavy tell of 20 to 26 in `src/foes.js`. I did not trace how much of each clip's own
  wind-up comes on top. Worth measuring kind by kind against section 3.
- HARD: foe damage x1.3, one blow takes at most 30% of life; garrison density 2.7 foes a screen.
- **I found almost no live hazards**: one floor that gives way a room, one cracked floor, grapple rings, water, lava, pits.
  Nothing that swings, presses, turns, carries or vents. Most of section 2 needs a small set of new hazard engines.

---
## 1. ENCOUNTER PATTERNS (24)
Roles: *Wall* (blocks, shielded or slow), *Lancer* (long reach in a lane), *Archer* (ranged, holds a perch), *Lobber* (arcs over
cover), *Flyer* (weaves or dives), *Hopper* (erratic, small), *Fodder* (walks, dies fast), *Summoner* (must be reached).

The ruling idea: Celia Wagar holds that blocking the player is a platformer enemy's most important task. The best ones move
well to block, are harder to get PAST than to fight, combine with others, and leave a way through without damage [S]
https://critpoints.net/2016/10/28/what-makes-an-enemy-well-designed/ . Classic Castlevania's depth comes from arrangements that
force you into enemies in ways that match their movement [S] https://critpoints.net/2015/10/22/classicvania-overview/

1. **The Lone Introduction.** One new foe on 12+ flat tiles, wall behind him, nothing else on screen; exit past him.
   *Fun*: he is solved, not survived. *Fails*: first met mid-crowd. A new type needs its own introduction outside a complex
   fight [S] https://www.gamedeveloper.com/design/the-art-and-science-of-pacing-and-sequencing-combat-encounters (extract cites
   a companion article on the same site).
2. **Stand Your Ground.** The second meeting: same foe, a 3-tile pit 3 tiles BEHIND the hero, so retreat has a price. Yacht Club's
   Tadvolt frog is first met with a pit directly behind you, then raised so it cannot chase you and you can practise [S]
   https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-2-5/ . *Fails*: if his shove is over 4 tiles.
3. **The One Right Move.** Low lintel over a pit, foe on the far lip; the lintel rules out the lazy jump, so only the taught move
   works. Yacht Club hangs an overhang so nobody tries to jump the Grapps, and warns that a slightly wider pit makes even a perfect
   move fall short [S] (same URL). *Fails*: by a single tile. Test every one by hand. *Roles*: Wall or stationary foe.
4. **Stair Under Siege.** Lobber under an overhang at a stair's foot, hero comes down: fight up his arc, drop past, or use a
   sub-weapon that falls to him. This is Castlevania III's early skeleton: he blocks the stair, tosses bones up, and leaves the
   risky jump over him open [S] https://critpoints.net/2016/07/25/castlevania-3-level-design-counter-analysis/ .
   *Fun*: three answers. *Fails*: if the stair is the only place to stand and he is out of every weapon's reach.
5. **The Infamous Hallway.** Lancer or axe-thrower on the floor (low and high throws) with a weaving Flyer crossing at jump height,
   in a corridor 5 to 6 tiles high. Castlevania stage 14's Axe Knights with Medusa Heads are called the most infuriating
   combination imaginable [S] https://www.anatomyofgames.com/2012/08/07/2d-castlevania-stages-13-15/ . *Fun*: each foe removes
   the other's easy answer. *Use once*, late, with a font close by. *Fails*: as filler, or with two throwers.
6. **Weavers Over the Gap.** Flyers on a readable sine path cross three 4-tile gaps with solid islands of 4 tiles. Castlevania
   introduces the heads on a flat section first, then over pits, then as a last exam [S, blog]
   https://twentiethcenturygamer.wordpress.com/2021/10/ ; Kotaku calls the set-piece perfect action design because it
   yields to caution and knowledge [S] https://kotaku.com/the-perfect-moves-of-an-asshole-video-game-bad-guy-5888474 .
   *House rule*: foes do not stream here. Use a fixed flock of 3 to 5 circling on a loop, never an endless spawn.
   *Fails*: over a dear pit. A mid-air hit throws him 4 tiles, so he pays twice (blow, then toll).
7. **Predictable Beside Unpredictable.** One slow, certain foe (Wall) with one erratic one (Hopper), 10 tiles of floor, one 3-tile
   dais. *Fun*: a steady beat to work around. *Fails*: two erratic foes. Anatomy of Games calls fleamen erratic and the worst of
   the early foes [S] (its Castlevania 1 series, https://www.anatomyofgames.com/2012/08/04/2d-castlevania-stages-04-06/ and the two after;
   the extract did not say which page; the pairing rule is [I]).
8. **Bait the Line.** Foe wakes just outside sword reach, so the hero can step in, draw the swing, step out and punish. In Hollow
   Knight enemies begin attacks at about the edge of the Knight's reach, which makes them baitable [S]
   https://threadreaderapp.com/thread/1368351708678516745.html (one of several threads by Jason de Heras; the extract pooled them). *Ours*: wake at reach + 1 to 2 tiles, 8 clear tiles to
   back into. *Fails*: at a doorway or with an Archer behind him.
9. **Same Body, One Change.** A row of rooms where each foe is the last plus one tweak (faster, longer, then blocks). Hollow Knight's
   husks share base behaviour and change charge speed, distance and reach; the Husk Warrior adds blocking [S] (same thread).
   *Fun*: skill carries over. *Fails*: when the tweak cannot be seen in the silhouette.
10. **Fodder on a Bad Floor.** Harmless walkers on 4-tile ledges that must be jumped to. Hollow Knight's Crawlid has no attack at
    all; its placement on platforms supplies the challenge [S] (same thread). *Fun*: cheap foes made interesting by ground.
    *Fails*: if a walker turns at the exact landing spot. Give each ledge 2 free tiles.
11. **Wave with a Soft Landing.** Three or four of one weak kind, each slightly better placed, the LAST the easiest. Akira Kitamura's
    Mega Man rule: groups of three or four, difficulty tuned by terrain, last one easier so players feel they improved [S]
    https://www.nintendolife.com/news/2016/02/mega_mans_creator_outlines_the_rules_used_to_shape_one_of_the_most_brutal_games_ever_made
    and https://shmuplations.com/megaman/ . *Fails*: ending on the spike.
12. **Archer's Gallery.** Archer on a balcony 5 tiles up, 14 tiles off; cover (pillar bases, a tomb) every 5 tiles; a stair behind
    leads up to him. Enemies on higher ground make the player cover more ground to reach them [S]
    https://www.gamedeveloper.com/design/engaging-level-design-for-combat---pt-3 . *Fun*: a small journey under fire with a
    deserved kill. *Fails*: no route up, or shots from off screen.
13. **Off-Axis Foes.** Foes diagonally above or below the sword line, so the hero must move, crouch, dive or use another weapon. Noted
    of Mega Man 10 [S] https://critical-gaming.squarespace.com/blog/2010/8/21/mega-man-10-review.html . *Fun*: gives arcs and dives a
    job. *Fails*: every foe off-axis: pure delay.
14. **The Moving Front.** Hero enters low; when half the first knot is down, a second foe comes down the stair behind or above. Shifting
    the front mid-fight stops camping [S] (Engaging Level Design pt 3, above). *Fails*: arriving within 6 tiles of his back.
15. **Two Zones, One Hall.** Tight side aisle (3 to 4 tiles high) and open nave (10+ high) side by side: Lancer owns the aisle, Flyers
    the nave. Dividing an arena into zones that feel different, some foes hidden at first view [S]
    https://www.gamedeveloper.com/design/engaging-level-design-for-combat---pt-2 . *Fails*: one zone plainly best.
16. **No Shooting from the Door.** Foes keep to territory (dais, bridge span, choir) and will not queue at the threshold; an Archer or
    Lobber makes the doorway a bad place to stay. The "Door Problem" article: retreat to a doorway makes a dull shooting gallery;
    leash enemies to islands so the player must attack [S] https://www.gamedeveloper.com/design/the-door-problem-of-combat-design
17. **Overlapping Ground.** Three foes whose danger zones differ (one low sweep, one overhead arc, one straight shot) and overlap, leaving a
    shifting safe tile. Praised in Dead Cells [S] https://critpoints.net/2020/04/30/dead-cells-review/ . *Limit*: two attacking at
    once. *Fails*: zones that cover everything at the same time.
18. **The Drifter and the Press.** A slow ghost drifting in at an angle while the hero waits for a masonry press. Castlevania stage 6:
    ghosts must be dealt with quickly or they knock you into the falling ceilings [S]
    https://www.anatomyofgames.com/2012/08/04/2d-castlevania-stages-04-06/ . *Fun*: waiting stops being free. *Fails*: ghost
    that cannot be killed in 2 to 3 hits.
19. **Dangerous-Looking, Actually Fair.** A big foe set 6+ tiles back from the lip, looming but unable to reach the landing. Castlevania III
    block 6-0D is praised for the impression of more danger than exists [S]
    https://www.anatomyofgames.com/2013/01/13/anatomy-of-castlevania-iii-block-6-0a-to-6-0d/ . *Fun*: nerve, then relief.
20. **Break the Expected Edge.** After several rooms with foes at pit edges, set them well back, so the player who leaps to strike early
    lands wrong-footed. Castlevania III block 7 does this [S]
    https://www.anatomyofgames.com/2013/01/14/anatomy-of-castlevania-iii-block-7-0a-to-7-0c/ (its purpose is my reading [I]).
21. **Hoist by Their Own Trap.** Spikes, press or chandelier the hero can turn on foes: lure, launch or parry them in. The Lost Crown has an
    achievement for five kills by environmental hazards, and its guides describe throwing archers into spikes [S]
    https://www.playstationtrophies.org/game/prince-of-persia-the-lost-crown/trophy/deadly-trap.html . *Fails*: foes that
    wander into it unaided. The hero should be the cause.
22. **The Breather.** One long-known Fodder, alone, straight after a hard room, with candles. Shovel Knight's beetles keep appearing all
    level as a breather between harder encounters [S] https://medium.com/@benedictfritz/dissecting-the-game-hazard-design-in-shovel-knight-4dfcbe46b758
23. **The Caller Behind the Wall.** Summoner on a high tribune, a Wall in the lane, 2 weak risen a call at most; a second route
    (gallery, slide duct) reaches the Summoner directly. *Fun*: target choice. *Fails*: endless adds, or no second route. [I; built
    on complementary types, pacing article in 1]
24. **The Quiet, Then the Turn.** Two empty screens, dressing that says something died here, then ONE hard foe with full room. Dead
    Space 2 leaves about fifteen minutes without a necromorph and the tension comes from that [S]
    https://www.gamedeveloper.com/design/level-design-patterns-in-2d-games (Pace Breaking; example from a related article in the
    same extract). *Fails*: if quiet rooms are also samey rooms.

**Density**: Dead Cells ties monster count to walkable combat ground. Its worked example is 250 combat tiles at one per five = 50; more
dangerous kinds count for more tiles, and some may not share a platform [S]
https://deepnight.net/tutorial/the-level-design-of-dead-cells-a-hybrid-approach/ . An example, not a shipped figure. The useful
part is the METHOD: budget by standable tiles and by danger, and never by picture width.

**Foes against the arsenal**: Thomas Mahler of Moon Studios called getting the enemies right the hardest part of Will of the Wisps, because each had
to be a fair challenge against every weapon and spell, and was tuned one by one [S]
https://www.gamedeveloper.com/design/q-a-designing-the-gorgeous-metroidvania-i-ori-and-the-will-of-the-wisps-i- . With 1122 weapons here [C], test each
pattern with a fast, a long and a slow weapon at least [I].

---
## 2. PLATFORMING PATTERNS JUSTIFIED BY ARCHITECTURE (24)

**The cure for floating-platform nonsense is Team Cherry's**: they start from a concept of the space, not platforms in a void. William Pellen: once you
think "it's a cavern with a lake on the left or it's a ruined tower", the small-scale design becomes much easier [S; the extract pooled several interviews and did
not name the page: https://www.acmi.net.au/stories-and-ideas/from-ludum-dare-to-pharloom/ ,
https://mundogamer.community/en/articles/understand-how-team-cherry-created-the-world-of-hollow-knight or
https://sourcegaming.info/2025/04/09/straight-from-the-source-team-cherry/ ]. So: name the machine or the
ruin first, then ask how a man crosses it.

**Teaching form for every one** (Hayashida's kishotenketsu as reported): introduce where failure is harmless, develop with stakes, twist, bring together
[S] https://en.wikipedia.org/wiki/Koichi_Hayashida ; Mark Brown: taught, developed, twisted and thrown away in about five minutes
[S] https://kotaku.com/what-made-super-mario-3d-world-so-great-1691916400 . Tropical Freeze instead brings several ideas to a
level and combines them [S] https://mynintendonews.com/2017/06/16/game-makers-toolkit-delves-into-the-level-design-of-donkey-kong-country/ .
For us [I]: one machine an area, taught in its first third, crossed with that area's signature foe in the second, combined
with an older machine in the last.

**House rules these must obey** [C, from CLAUDE.md and docs]: no ladder of ledges; what hangs must hang from something; nothing hangs at head height
or within 96 px of a floor, so **swinging things go over gaps and shafts, never over a walk**; no turned bitmaps (paint
each angle, as the drawbridge leaf is); jumps 3 to 4 up and at most 6 across.

Swing periods follow from our own gravity, T = 2 pi sqrt(L/g): a 4-tile chain 108 ticks, 6 tiles 133, 10 tiles 171. All numbers in the list are [I].

| # | Pattern (where) | Layout | Timing (ticks) | Teach -> twist | Pair with |
|---|---|---|---|---|---|
| 1 | **Swinging censer** (chapel crossing) | Censer on 10-tile chain over a 5-tile open crypt; 5-tile lips | Period 171; lane clear about half of it | See it swing past from safety -> two out of step -> strike it to widen its swing | Archer in the far tribune |
| 2 | **Clock pendulums** (clock tower) | Bob as a foothold over a 9-tile well; stops at each end of its swing | 133 to 171; board at the end, when it hangs still | One over a net-like lower walk -> two in opposite phase | Weavers (Castlevania III's clock tower sets Medusa Heads beside its pendulums) |
| 3 | **Great gears** (clock, mill, foundry) | Teeth 3 tiles wide as turning footholds, gear 10 tiles across | One tooth past per 60; surface at most 1 px a tick | Ride one up -> step to one turning the other way | Hopper on the static ledge above |
| 4 | **Waterwheel** (aqueduct) | 5-tile radius, 8 paddles, river below; ride over the top | Turn 600 (0.84 px a tick) | Ride with it -> climb against it -> stop it at the sluice for a shortcut | Lancer on the wheel-house gallery |
| 5 | **Masonry press / falling vault** (ruin, foundry) | 3 or 4 blocks, each 4 tiles wide, 3-tile safe bays between | Rest 90, shudder and dust 30, fall 8, hold 40, rise 60 | One alone -> three in a wave -> lure a foe under | Slow ghost (encounter 18) |
| 6 | **Floor that gives way** (ossuary, attic) | 6 to 10 tiles of cracked joists over a lower room, not a pit | Creak 30, falls, back after 150 | One tile over a 2-tile drop -> a run -> falling is the way to a secret | Fodder whose weight breaks it first |
| 7 | **Chandelier run** (ballroom, great hall) | 3 chandeliers 6 tiles apart, rims 4 tiles wide, chained to a real vault | Dips 6 px on landing, sways 108; no fall | Over a walkable floor -> over a fight -> one with a cut chain drops after 45 | Archers level with him |
| 8 | **Drop the chandelier** | Winch or chain to strike on a gallery, knot of foes under it | Falls 20 after the blow, shadow first | Seen fallen on bones -> used on a Wall no sword breaks | Wall |
| 9 | **Tolling bell** (belfry) | Bell frame climbed by its beams; the ring pushes him off exposed beams | Toll each 240; rope and wheel move 40 before | One toll heard safe -> cross between tolls -> his own strike rings it and stuns | Bats: scattered by the toll |
| 10 | **Hoist and counterweight** (chain market, quarry) | Two cages; stand on one, the other rises | 1 to 1.25 px a tick; 20 tiles in 4 to 5 s | Ride up -> hop cage to cage midway | Flyers at two set heights |
| 11 | **Ascent under attack** (lift) | Lift 8 tiles wide in a shaft with landings | 2 landings, 1 to 2 foes each; 15 s in all | Empty ride down first -> the same ride up with foes | Hopper, then Lancer |
| 12 | **Steam vents** (under-works, baths) | Vents in a pipe gallery every 6 tiles | Hiss 30, on 45, off 90 | One -> staggered -> a vent that lifts him to a ledge | Lancer with a long lane |
| 13 | **Conveyor / ore belt** (foundry) | 10-tile belts, 3-tile gaps, hopper mouth at the end | 0.75 px a tick against his 2 | With it -> against it -> belts that turn round with a lever | Fodder carried toward him |
| 14 | **Broken cornice walk** (outer walls) | Gaps of 3, 4, 5 tiles along one string course, a lower walk under | None: pure rhythm | Low stakes -> narrower stones | Gargoyle that wakes on the 3rd jump |
| 15 | **Flying buttresses** (cathedral roof) | Up one slope, leap 5 to the next pier, slide down | None; gusts only out of doors: warn 30, blow 60 | Climb -> slide and leap -> the high pinnacle line for a chest | Harpies crossing the leap |
| 16 | **Wall kick flue** (chimney, well) | Two faces 4 tiles apart, 14 high, a rest niche at 7 | Soot falls every 120, cue 25 | Dry flue -> soot -> a lit hearth below as the chase | Bat in the niche |
| 17 | **Slide duct** (drain, dumbwaiter) | 2-tile gap, 6 long, grate or blade at the mouth | Blade 90 down, 60 up | Under one -> slide then jump at once | Fodder behind: driven into it |
| 18 | **Dive shaft** (cistern, cracked crypts) | Dive through floor after floor, landing on skulls or caps for lift | None | One cracked floor -> aim between ledges of spikes | Foe on the slab: dive hits both |
| 19 | **Grapple nave** (roof trusses) | Rings on real beams 8 to 9 tiles apart over a void | Release at the end of the swing | Ring over floor -> ring to ring -> a Flyer as the second "ring" | Flyer |
| 20 | **Rising water / flooding cistern** | Vertical room, sluice opens, water lifts rafts | 0.4 px a tick, he climbs far faster | Seen draining -> flooding with foes on landings | Lobber above |
| 21 | **Bridge that is being broken** (rampart) | 24 tiles; engine stones knock out spans behind him | Shadow 45 before each stone; loses 4 tiles a hit | One stone at a distance -> run, one jump a second | One Wall at mid-span |
| 22 | **Bookcase and shelf canyon** (library) | Real stacks 8 high with 4-tile aisles; tops and rolling ladder | Ladder rolls 1.5 px a tick when struck | Climb the stair -> cross the tops -> push a stack over as a bridge | Flying books from set shelves |
| 23 | **Sails or dock cranes** (mill, wharf) | 4 arms, 10-tile radius, deck at the hub | Turn 720; each arm level about 60 | Ride one arm -> change arm at the top | Archer on the hub |
| 24 | **Fallen giant** (bone yards) | A colossus's ribs as arches 4 to 5 tiles apart, spine as high road, organs' hollow as low road | None; ribs settle 30 after the first landing | High road or low -> one rib breaks | Ground kinds low, Flyers high |

**Sources for the kinds of hazard**: moving cogs, hooks carried along a pulley, gears dropping from the top, swinging from chandelier to chandelier
(Super Castlevania IV) [S] https://www.hardcoregaming101.net/cvbackup/stages/scv4.htm ; pendulums with Medusa Heads [S]
https://www.anatomyofgames.com/2013/01/08/anatomy-of-castlevania-iii-block-2-01-to-2-06/ ; three collapsing ceilings at the START of the
stage so a death costs little [S] (stages 04-06, above); moving platforms over open pits as the required road [S] (same); hopping
between rocks as terrain gives way in an avalanche (Tropical Freeze) [S]
https://blog.hyperx.com/article/999/donkey-kong-country-tropical-freeze-deserves-a-second-chance-on-switch ; spikes against walls up
to a whole room of spinning maces (The Lost Crown) [S] https://www.thesixthaxis.com/2023/12/13/prince-of-persia-the-lost-crown-preview/ (URL likely);
an escape in which the pursuer smashes a wall and so shows the way [S]
https://godisageek.com/ori-and-the-will-of-the-wisps-complete-boss-guide-kwolok-escape/ .

### Rules that keep it enjoyable
- **Never ask for the full jump.** Specter Knight can clear 5 tiles, yet Yacht Club avoids building gaps that wide; a challenge asks 3 or 4, and what
  is not meant to be jumped sits 7 or 8 away, so the eye is never in doubt [S]
  https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-5-of-5/ . *Ours [I]*: ask 3 to 5, keep 6 for optional
  treasure, and leave 9 or more where a jump is not meant.
- **Keep one spacing within a room.** Safe parts on 3s, dangerous parts on 4s [S] (same URL).
- **Thin footing reads as danger** when most footing is thick [S] (same URL). Save it for that.
- **Strip the exam.** In the last set-up of a room everything but the tested move is taken away [S] (same series, part not named).
- **Every room a small story**, remembered as a story and not as inputs; longer rooms cost more on failure, which raises their weight [S]
  https://primedpixel.co.uk/blog/essays/lessons-ive-learnt-from-celestes-level-design/ and https://gamedesign.gg/watch/designing-celeste/
- **Don't make him wait.** Yacht Club avoids timed platforms that make players wait and watches "gameplay per tile" [S]
  https://old.yachtclubgames.com/2020/06/valuing-players-time/ ; Castlevania III's block 7 is faulted for tedious waiting [S]
  https://www.anatomyofgames.com/2013/01/23/anatomy-of-castlevania-iii-block-7-01-to-7-07/ . *Ours [I]*: no cycle over 180 ticks
  without a second route, and a man who arrives at a run should meet an open window.
- **Blend the two halves.** The Lost Crown was called the best 2D platforming since Celeste, with gentle checkpoints, yet a review still faulted it
  for rarely blending platforming and combat [S] https://www.slantmagazine.com/games/prince-of-persia-the-lost-crown-review/ and
  https://www.metacritic.com/game/prince-of-persia-the-lost-crown/ (extract does not say which review said which). That gap is our opening.
- **But never make a killable foe the only way over.** Solar Ash's team: foes shape behaviour in platforming, but as core parts they can
  leave the player stuck [S] https://www.gamedeveloper.com/design/toppling-giants-behind-solar-ash-s-sweeping-combat
- **Harder lines are optional and pay better** (The Lost Crown's producer) [S]
  https://gamicsoft.com/en/article/7XWGYzdUzqgM/we-wanted-to-let-players-freely-express-themselves-interview-with-the-producer-of-prince-of-persia-the-lost-crown

---
## 3. NUMBERS

| Subject | What was found | Suggested here [I] |
|---|---|---|
| Reaction to a sight | About 0.25 s = 15 frames; wind-up should be longer. No official figure exists [S, small blogs; one of https://gamedesignking.com/tricks/enemy-telegraphs/ , https://codingquests.io/labs/attack-telegraphs , https://bugnet.io/blog/how-to-design-enemy-attack-telegraphs ] | Never under 18 ticks |
| Extra for phones | Thumbs need 100 to 150 ms more; one developer settled on 450 to 700 ms for lethal blows [S, devlog] https://autorun666.itch.io/swarmwave/devlog/1872815/designing-readable-boss-attack-telegraphs-for-mobile-desktop-survivors | Light 22 to 28, heavy 36 to 48, screen-wide 50 to 60 |
| Live part of a fast swing | 2 to 4 frames in Dark Souls 3's fast attacks [S] https://www.gamedeveloper.com/blogs/anatomy-of-an-enemy-attack-in-dark-souls-3 | 3 to 6; rest after it 30 to 50 so there is a turn to strike |
| Untouchable after a hit | Hollow Knight about 1.3 s, about 1.7 with Stalwart Shell; sources disagree [S, fan guides] https://olagg.io/en/novedades/guia-completa-localizacion-de-todos-los-amuletos-en-hollow-knight ; the wiki says only ~35% longer https://hollowknight.wiki/w/Stalwart_Shell | Ours 0.92 and 1.33 s: sound. Lengthen the light one to 65 if 3+ foes a screen chain him |
| Share of life a hit, Castlevania NES | Of 16: 2, then 3, then 4 by stage, the same for every foe; 8, 6, then 4 hits to die [S] https://strategywiki.org/wiki/Castlevania/Gameplay (another guide puts the steps at other stages) | 12% early, 19% middle, 25% late: a proven curve |
| Hollow Knight | Starts with 5 masks [S] https://hollowknight.wiki.fextralife.com/The_Knight ; at 1 mask a hit = 20% | See below |
| Silksong | The loudest complaint: many ordinary foes take 2 masks, and so does mere touch [S] https://www.techradar.com/gaming/hollow-knight-silksong-has-barely-been-out-for-a-day-and-players-are-already-complaining-about-its-difficulty-level-i-feel-like-theyre-really-overusing-double-damage . Of 5 masks [R] that is 40% | Fodder 8 to 12%, soldier 13 to 18%, heavy TOLD blow 22 to 28%, touch half a soldier's blow. The 30% cap is right |
| Hits to kill | Wandering Husk 15 life against a nail of 5 = 3 hits; Husk Sentry 25 = 5 [S, wiki] https://hollowknight.wiki/w/Damage_Values_and_Enemy_Health_(Hollow_Knight) | Fodder 1 to 2, soldier 3 to 4, wall or elite 5 to 7, never over 8 outside a named foe |
| Attackers at once | At most 2 of a squad in contact [S] https://media.gdcvault.com/gdc07/slides/S3736i1.pdf ; God of War hands out tokens, bigger foes take more [S] https://media.gdcvault.com/gdc2019/presentations/Sheth_Mihir_EvolvingCombat.pdf ; slots rotate, weighed by creature [S] https://www.gameaipro.com/GameAIPro/GameAIPro_Chapter28_Beyond_the_Kung-Fu_Circle_A_Flexible_System_for_Managing_NPC_Attacks.pdf | Two melee and two ranged is already the norm. Let a heavy take both melee tokens |
| Pace of attacks | Main attacker every 3 to 6 s [S; the extract does not say which of two gamedeveloper.com melee articles] | 2 to 4 s for one foe alone, since ours are smaller fights |
| Foes a screen | No measured count found. Dead Cells' example: one per five combat tiles | 2.7 average is fair, but vary: 0 to 1 in rests, 2 to 3 normal, 5 to 6 in set pieces. Same average, far better rhythm |
| Kinds at once | Too many types at once overwhelm; pair ones that complement [S] (pacing article) | 2, sometimes 3 |
| Rest between saves | Blasphemous: about one altar an area zone, never more than 7 screens apart [S] https://www.gamedeveloper.com/design/how-i-blasphemous-i-level-design-iterates-on-classic-metroidvanias | 2 to 4 minutes; boss runback under 30 s with no forced fight |
| Runback complaints | Silksong's benches said to be 4+ rooms from bosses [S, forum; anecdote] https://www.neogaf.com/threads/silksong-players-complain-about-high-difficulty-steam-scores-fall-easy-mode-mod-gets-popular.1688007/ | Font beside the arena (already the house rule) |
| Celeste | Checkpoint about every screen, each chunk under a minute [S, blog; this or https://medium.com/@josephdiamond115/the-award-winning-level-design-in-celeste-c2acb315bf79 ] https://medium.com/@nelltov/celeste-a-master-class-in-level-design-and-player-motivation-8a4c4842869d | Required gauntlet 20 to 45 s, solid island each 6 to 10 s |
| Optional gauntlet | Path of Pain: players report 40 minutes to 4 hours; the fight at its end that can lose it all is resented [S, forum] https://steamcommunity.com/app/367520/discussions/0/1480982971174486814 | 60 to 90 s, 3 set-back points, no fight after the last |
| Level size | About 26 rooms and 6 secret ones a level, from Mega Man's 25 [S] https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-1-5/ | About one room in five hidden or optional |
| Pit penalty | Hollow Knight: spikes and acid cost 1 and set you back on the last safe spot [S, fan wiki] https://tvtropes.org/pmwiki/pmwiki.php/VideoGame/HollowKnight | See below |

### Two findings about our own pits [C facts, I advice]
1. **The toll fades to nothing.** 12 less defence is about 10 of the starting 60 life (a sixth), but once defence reaches 11 a pit costs about 1. Make it a share of his whole life that armour does not lower: 10% for falls, 12 to 15% for spikes or
   machines. Then platforming stays tense all game and is never fatal by surprise.
2. **Set-back is only onto solid masonry**, so a long run over one-way ledges, chandeliers or gears sends him back to its start. Good for a
   20-second run, cruel for a 60-second one. Every gauntlet needs a solid pier, buttress or landing each 6 to 10 seconds.

### Knockback near a drop [I, from the 4-tile throw]
- Heavy hitters stand 5+ tiles from any lip, or the drop leads to a lower room instead of a pit.
- Lighter foes may stand at a lip if their blow is a stagger and he can see them before he jumps.
- A blow that knocks him in, plus the toll, should not pass the 30% cap together.
- After a set-back no foe may be mid-swing at that spot. Nine Sols is faulted for respawning players into a running attack [S, forum]
  https://steamcommunity.com/app/1809540/negativereviews/?browsefilter=toprated . Our 90 ticks of safety cover this.
- Blasphemous was marked down for instant-death spikes that enemies can knock you into with no recovery [S]
  https://twinfinite.net/reviews/blasphemous-review-castlevania-souls/ ; PC Gamer adds that dying to a pit has no catharsis, since you
  cannot kill it [S] https://www.pcgamer.com/blasphemous-review/ . **No instant deaths.**

---
## 4. THE WORST SINS, AND THE CURE
1. **Bloat.** Players ask whether modern metroidvanias are far too large, and call forced returns padding [S, forum]
   https://www.resetera.com/threads/anyone-else-feel-that-modern-metroidvanias-are-way-too-large.498585/page-3 ; one critic calls Symphony itself
   "a bloated mess" of features [S] https://www.heypoorplayer.com/2017/03/10/second-opinion-symphony-of-the-night-is-a-bloated-mess/ . *Cure*: cut or
   merge any room with no verb of its own. Animal Well's maker left out at least twice as many rooms as shipped [S]
   https://www.pcgamer.com/games/action/animal-wells-solo-dev-casually-reveals-that-the-breakout-metroidvania-left-at-least-twice-as-many-rooms-that-are-in-the-game-on-the-cutting-room-floor/
2. **Samey corridors.** Even Symphony is criticised for long hallways and repetition [S, forum; one of
   several ResetEra threads] https://www.resetera.com/threads/replaying-symphony-of-the-night-and-i-see-problems-now.81746/ ;
   Bloodstained's early build for empty rooms with a couple of raised platforms and walking left to right [S]
   https://www.pcgamer.com/bloodstained-ritual-of-the-night-isnt-much-of-a-game-yet/ . *Cure*: each corridor gets one floor change, one
   ceiling change, and one choice of high or low road every two screens.
3. **Reskinned areas.** Bloodstained areas called the same with a new coat of paint [S, player review] https://gamefaqs.gamespot.com/pc/158361-bloodstained-ritual-of-the-night/reviews/168483 .
   *Cure*: one machine and one movement idea an area owns alone.
4. **Haphazard enemy placement** (same game) [S, forum] https://www.resetera.com/threads/bloodstained-ritual-of-the-night-what-did-you-think.452119/ .
   *Cure*: every foe has a written reason: which lane, lip, stair or sightline he holds. If moving him 5 tiles changes nothing, he is filler.
5. **Contact damage that punishes the innocent.** A defender finds it consistent, but resents being hurt by a boss leaping backwards or staggered
   into you [S, forum] https://steamcommunity.com/app/367520/discussions/0/1732089092453980452 . *Cure*: no touch damage from a foe that is
   staggered, turning, dying, landing from a hop or retreating; elsewhere half a blow.
6. **Double damage from ordinary foes** (Silksong, above). *Cure*: big damage only from a told, slow, avoidable blow.
7. **Sponges.** Toughness without new decisions; eight foes with one attack are not eight with three [S] (pacing article). *Cure*: raise danger by
   placement, partner or one new move before raising life.
8. **Runbacks.** *Cure*: font by the arena, shortcut opened on the first approach.
9. **Knocked into instant death** (Blasphemous). *Cure*: set-back toll, 5-tile rule.
10. **Empty backtracking.** Going back is only bad when nothing new faces you [S, URL likely] https://www.nintendojo.com/features/editorials/the-backtracking-metroidvania-paradox .
    *Cure*: a returning road is crossed a new way, holds a new foe set or opens a loop. Blasphemous's team would not force it, and added lifts
    and teleports to avoid long detours [S] (its article, above).
11. **The unavoidable foe.** A Met on a platform reached only by a tight jump leaves no way to dodge [S, forum] https://gamefaqs.gamespot.com/boards/228477-mega-man-11/76843775 .
    *Cure*: every landing has 2 free tiles, or the foe can be struck from the take-off.
12. **A sudden change of genre.** White Palace is called out of place by some players, loved by others [S, forum] (Path of Pain threads). *Cure*: a little
    real platforming in EVERY area, so the hard one is an exam and not a surprise.
13. **Waiting as difficulty** (Castlevania III block 7). *Cure*: machines that are open on arrival, or a foe to fight while they turn.
14. **Hazards bolted onto boss rooms** (Nine Sols complaint) [S, user review] https://www.metacritic.com/game/nine-sols/ . *Cure*: in an arena the hazard
    must be usable by both sides.
15. **Foes too slow for the hero.** Team Cherry raised base enemies because Hornet is faster: "the base level enemy had to be more complicated, more
    intelligent" [S] https://www.pcgamer.com/games/action/team-cherry-explains-silksong-is-more-lethal-because-players-are-too-hornet-is-inherently-faster-and-more-skillful-than-the-knight-the-base-level-enemy-had-to-be-more-complicated-more-intelligent/ .
    *Cure*: as our hero gains double jump, wall kick and grapple, later foes must hold AIR as well as ground. Do not copy the tuning: the first patch eased
    some early bosses.

---
## 5. WORLD STRUCTURE
- **Planned, not over-planned.** Hollow Knight dropped random maps for a deliberate one built largely on intuition; it began more linear and gained
  links as it grew [S] https://www.gamedeveloper.com/design/how-the-i-hollow-knight-i-devs-mapped-out-their-metroidvania- and
  https://gamefaqs.gamespot.com/boards/204582-hollow-knight/76738632 (summary of the team's question session). *Ours*: after an area is laid, add one link that was not in the plan.
- **Open slowly.** Super Metroid holds you in small sections before the map opens [S, thread on Boss Keys] https://www.resetera.com/threads/the-world-design-of-super-metroid-boss-keys.66203/ .
  Blasphemous starts nearly linear to teach, then offers three ways, two of them valid, one harder [S].
- **Alternate the axis.** In Super Metroid horizontal areas connect to vertical ones and back [S] https://www.gamedeveloper.com/design/looking-back-at-the-level-design-triumphs-of-i-super-metroid-i- (URL likely, extract unclear).
- **Steer without words**: one-way shafts, and rooms you can enter but not leave the same way [S] https://www.gamedeveloper.com/design/the-invisible-hand-of-super-metroid
- **Draw the graph.** Boss Keys charts put each lock under its key; the shape shows whether a world is a line or a tree [S]
  https://github.com/enduring-game-standard/maps-notation/issues/5 . If ours is a line for more than 4 areas, add a fork [I].
- **Alternate hard and easy rooms** between gates, with places to rest [S] https://www.gamedeveloper.com/design/zen-and-the-art-of-retro-level-design-in-kudzu-
- **After a boss, let him go straight where he wants** (Blasphemous) [S].
- **Watch real players**: the routes and shortcuts you think best are not the ones they take (Blasphemous) [S].
- **Six patterns to check a room against**: guidance, foreshadowing, safe zone, layering, branching, pace breaking [S]
  https://www.gamedeveloper.com/design/level-design-patterns-in-2d-games
- **Symphony's strength** is clarity and consistency: areas are thematically distinct [S]
  https://www.gamedeveloper.com/design/economy-and-thematic-structure-symphony-of-the-night-s-level-design

---
## 6. DESIGN COMMANDMENTS
1. Name the building or machine first; then ask how a man crosses it.
2. One room, one verb. If it has none, cut it or merge it.
3. Every foe holds a lane, a lip, a stair or a sightline. If moving him changes nothing, he goes.
4. Make a foe harder to pass than to kill, and always leave a clean way past.
5. New foe alone; then with ground; then with a partner; then the exam.
6. Pair opposites: slow with quick, low with high, near with far.
7. Two kinds, sometimes three; two may strike at once.
8. End a wave on its easiest foe.
9. Vary the count: empty, two, six, one. An even spread is noise.
10. Raise danger by placement before damage, and by damage before life.
11. Nothing strikes in under 18 ticks; what hurts most is told longest.
12. A blow takes 10 to 25% of life, and a touch costs half.
13. Fodder dies in two, a soldier in four.
14. Ask for 3 to 5 tiles; keep 6 for treasure; what is not a jump should not look like one.
15. Give every landing two free tiles.
16. Heavy hitters stand five tiles from a drop.
17. A fall costs a tenth of his life and a few seconds, never the run.
18. Solid ground every 6 to 10 seconds of climbing.
19. No waiting: a machine is open on arrival, or there is a fight while it turns.
20. Each area owns one machine: taught safe, crossed with its foe, combined, retired.
21. What can crush him can crush them.
22. Some platforming everywhere, the cruel kind only for treasure.
23. After the hard room a quiet one; after the climb a view.
24. The way back is never the same road twice.
25. A font near the lord, no fight between them.
