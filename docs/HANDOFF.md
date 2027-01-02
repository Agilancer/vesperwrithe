# Vesperwrithe handoff

Written 11 December 2026, at the merge of the 2D rebuild (branch `pixel-rebirth`). Read this first if you are
picking the project up, human or Claude.

## Player guidance and the horned V · 1 January 2027

The title and the book share **Enemy Attack Cue**, saved per device and initially off. Keep a monster's voice, its attack,
the glint drawn at the weapon and the time allowed for dodging independent of this setting. Use `attackCue` for the advance
sound only. Keep music, story sounds and Straker's own sounds independent too.

Ten red books replace the opening lessons. Read or close with Up. Other actions put the book down and take effect on that tick.
Repaint the four frames with `node tools/art/lectern.mjs`. In the Gallowswood, `woods_0` starts its optional crossing at
column 86 and ends at 115. Go right by the branches. The wings mark the endpoints, the prize is a gold map corner.
`src/ui.js` reserves a fixed row below status and makes room for Straker when he jumps. The winged scenario heading gives
the objective, then yields to the live count. Keep new scenario types in `objective` and run `node tools/check_guidance.mjs`.

An approaching wave prefers connected ground. The first Barbican ambush used to leave spearmen at the support at columns
66–67 or on the platform above the cart. The extra check in `valve` looks for a blocked walker, telegraphs its return
and moves that same foe if still stuck. Its life, the number left, the captain mark and the safe arrival distance are preserved.

The six cuts of the title V now feed the shared painters and Bull's raw grid. See `node tools/v_marks.mjs`. Keep steel
on cloth, relief on stone and the small points of the hand-made soldier pins. Rebuild the affected phases, Hunter's Book,
doors, landmarks, arena sheets, moving beasts, clockwork, death sheets and room layers together. Keep the dimensions and offsets of each animated cloth strip with its room.

### Two visual reviews

In round one both reviewers requested revisions. The designer flagged the duplicate scenario strips, the book behind
the lodge rail and shield readability. The veteran flagged touch-screen overlap, reading under attack and the tiny mark on
the Gatewarden. We raised the book, paused simulation for reading, shortened the text, kept the heading clear of jumps,
moved the crest inside the rim and switched the Barracks, Keep and Banner Knight cloth to steel. Both approved the second
set of gameplay and sprite captures, including the phone jump apex. Applied after that review without a third round
were the designer's optional-challenge label and the move of the weapons book onto level ground, tested from the left.

## 0. LIVE STATUS: the big expansion, in progress (read this first)

### What the outside review asked for, second part · 29 December 2026
Three touches the reviewer asked for and two things the critics had left over from the first part:
- **The Castle Gate counts his lords** (`src/gatestones.js`; the band is painted into `approach_2` by `castleGate` in `tools/art/phobos/approach.mjs`, the cups' places are `STONES` in `src/phobos.js`, what is lit and moves is the pack `gatestones`,
  `node tools/art/packs/gatestones.mjs`): eleven iron cups over the passage, a bolt after the seventh. A light leaves him for each lord he has felled, in his own order, from the moment he comes in; seven draw the bolt and the grid goes up. The guard before it stands to and lets them all go up, says his say (one for each count, `SAYS`) and only then levels his spear (`e.stay` in
  `src/foes.js`: a foe told to stand and wait); struck first, he says it all the same. At eleven the stone king opens his eyes and the view goes up to show it (`G.gaze`, `src/world.js`). Only a count is ever shown: no lord who still stands is named. `save.gateLit`, `save.gateSaid`. From behind, by a name that begins beyond it, or in a trial it is up already.
- **The Cathedral Hound's rope frays** at the first cut and stays frayed till it is cut again or rehung (`frayed` in `tools/art/bosses/_hound_kit.mjs`, `rope` in `src/bosses/hound.js`); once it has parted a stub hangs on his collar. Every older frame of his is pixel-identical.
- **The Larder Butcher's first chop nicks a ham's hook** (`nick`, `SWING` in `src/bosses/undercroft.js`): ham, hook and chain swing for good, leaning in four painted poses, and his next chop past it shears it off: he shows the way himself. His first chop is kept until a ham is in its way, and his hook leaves the best placed of them alone till then. Every kind of weapon can cut any ham down off one leap now (`FOOT`).
- **"Strike now" has a shape of its own** (`openMark` in `src/bosses/openings.js`): a gold ring come apart in two halves that draw in as the time runs out, in place of the four-pointed glint, which now only ever means a blow is coming. The knights of the vigil and Caldris have it too, and so do the two bells that are to be struck while they are held (the Hound's and the Hollow Abbess's). After three blows
  a lord's hide has turned he is told once what to wait for.
- **Settings from the title**: a key on the journeys page opens the book's own page (`drawSettingsPage` with `m.home`), and Velscour has four things to say about it.
- A sign's words no longer write over somebody who is speaking (`G.msg.lord`). `boss_undercroft` was missing from `REMADE` in `tools/bake_packs.mjs`, so baking the Butcher spoilt his sheet; it is there now.
- **The critics** passed it after two rounds. Left: a Butcher fought against the east wall, beyond the end of his rail, never shows the loose ham; the lords' own slips still hang over their boots where the view is low (the guard's shows the cure: `G.msg.floor`).

### What the outside review asked for, first part · 29 December 2026
An outside player reviewed the game; the owner chose what to act on. Done here:
- **The ending is written like a rest** (`writeJourney` in `src/state.js`): a death after it can no longer lose the crown, the Second Night or Velscour's fall; journeys finished before this are mended as they are opened. What Velscour has already
  shown him is kept with the journey (`save.velseen`), not till the page is closed. A journey that cannot be read shows as **a torn page** and is never offered as an empty one.
- **A second Heartfont in the Gallowswood**, at the carriers' halt before the broken bridge (`woods_5`; `halt`, `parapet`, `crookW` in `tools/art/woods_built.mjs`). The room's grindylow moved to the third gap, out of reach of the font.
- **Bows, guns, spells and arts count in a lord's opening** and may finish him; familiars never may (`his` in `src/bosses/openings.js`, `pet` in `src/foes.js`; `node tools/check_openings.mjs`).
- **Sir Odran and Caldris fight back** (numbers and rules only, not a pixel): Odran goes by the shared opening rule (`odran()` in `src/foes/procession.js`), a masher dies at 24 s where he won in 5.5, and the one who cannot die takes 41 s and 1.8 lives; Caldris's guard takes 40% and shows it in grey, a masher
  wins in 13 s for half his life where it was 6.5 s for a tenth.
- **A Settings page** (music, effects, screen shake: `src/settings.js`); the four boss songs dealt out again by lord (`BOSS_SETS`: the Procession's eight are asked for by their own id, for they stand in other areas' rooms).
- **On a phone**: the wake-up slip, the rest's banner, the font's warning and the prompts of fonts and way rings all hang under his feet, between the pad and the keys (`floor` on a `G.msg` or `G.banner`, `foot` on a `G.prompt`). The map draws itself as large as still
  shows all he knows, and arrows on its edges say where it runs on (under a finger they are keys that slide it); its key names only the marks in view.
- **`tools/mem_walk.mjs` measured nothing** since a death began to go back to the last rest: it stood in the inn all the way. It walks again (76 rooms, 267 MB at most, level).
- **Two critics looked twice.** Left for the owner: the red ring of the hug answer can close while an opening is still lit (the shared recipe of all the approved lords); a death in the first five rooms of the wood still walks back through the whole town (ten rooms to the new font); a lord's words on a slip lie over his boots.

### The bosses made again · 22 to 26 December 2026: the main lords are done
The owner's order: every lord who is not a knight redone one at a time, art, animation, fight and room, a pull request each, to the owner's monster art directive.
**All 24 main lords are done**; the last was the Gaoler of the Oubliette (#802).
- **Where to read**: `docs/BOSS_HANDOFF.md` (who is done with their pull requests, who is left, how one is made, the commands, the traps, what each still owes), `docs/BOSS_OVERHAUL.md` (every lord's fight and numbers), and the tools in
  `docs/boss_handoff/workbench/` (its README; copy them into `shots/`).
- **And the seven lesser lords of the Black Procession**, each with his ordinary room repainted round him (the owner's answer of 26 December, and the go). The Cathedral Hound (#804), The Last Procession (#806), Throne Without a King (#809), The Siege Bride (#811), The Bell Diver (#815), The Unburied Giant (#817) and Maestro Malrec (#819). Every lord who is not a knight has now been redone; nobody is next.
- **Never touched**: the knights and the seven knight lords, Caldris, Sir Odran, the Capstan Bull and his room (their art; the numbers of Caldris and Sir Odran were changed on 29 December 2026, by the owner's word).
- **Owed**: small repairs made after the critics' last look at most lords (a list in the boss handoff, section 2); on a phone the shared life bar covers the heads of the tallest lords; nothing has been tried on a real phone, an Xbox or a pad, or listened to.

### The five old test failures · 26 December 2026
`check_glutton`, `check_wake`, `check_portents`, `check_carnage` (and `--vespers`) and `test_weapon_slots` pass again, and must go on passing. Nearly all of it was the checks being older than the game:
- **The art checks** painted a sheet by themselves and missed what the bake does to it afterwards. They now go through the bake itself, `tools/_asbaked.mjs`, and compare every living kind's pictures
  with the shipped ones pixel for pixel. No art was wrong.
- **`check_carnage`** lets a foe that lies under the ground or the water, and a lord who has not yet woken, come up first and strikes him then; knows that the bell-ringer and the Other Straker shed nothing and that
  an Illusionist's decoy is paper; and strikes the Hollow Champion a heavy blow (he parries three light ones in ten).
- **One fault in the game**: the Abbot of Rime stood half in the pier of `ramparts_7y` (its yard had been built up since). He has the open floor at tile 30 now, and the javelineer who stood there is by the pier.
- **Left as it is**: 28 family sheets still carry the old drawings of kinds remade since (a kind baked alone leaves its family's sheet alone); a whole bake would drop them. The five fliers of `redo/portent1` share one table of
  colours (`learn` in `_sails.mjs`), so baked together the Rosary Finch comes out a pixel or two different from baked alone; the one shipped was baked alone.

### The Heartfont, and the Pilgrims' Court in Bellmourn · 24 December 2026
The owner's order: the save point done again from nothing and significantly cooler, by the same art directive as the doors; and the first one set by the
teleporter in Bellmourn, in a place made for the two of them, a little way down the street.
- **What it is now**: a heart of blood-glass, mended with gold, that beats over a font whose blood climbs UP to it. Its guard is shut till he comes near and then opens: the
  castle's iron ribs (in a chapel of its own in the rest rooms), the city's gauntlet, the woods' briar, Bellmourn's leaves. He rests: his blood goes across to it, it holds a beat, it burns, the
  signs are written round its lip, the blood comes home and the rose window of his oath opens behind him. The one that holds his place (`save.heart`) stays full and lit.
- **The Pilgrims' Court**: the market is 25 tiles longer (145); between the smith's end and the first stall stand the footings and one broken gable of an old pilgrims' chapel, the way ring
  under open sky, the font in the arch that still stands. The font that was in the inn's yard is gone. What was east of it moved 400 px, in the ending's morning (`src/dawn.js`) too.
- **How it is built**: CLAUDE.md, "The Heartfont". Two critics looked at it (art; pixel craft and code), and what they asked was done.
- Small moves made for it: `ramparts_8d`'s chest stands under its stair; the undercroft's rest rooms have their middle bay centred on the font and no carving over it; `barbican_f`'s font
  stands in its niche, where the altar and a banner were.

### The gameplay overhaul · 23 to 24 December 2026
The owner's order: far more fun, truly challenging, platforming a bigger part of it, never a cluster of foes at a way in, no big room empty, every
fight fun, better and more scenarios. The rules are `docs/GAMEPLAY_BIBLE.md`, the study behind them `docs/research/`; what was changed is
`docs/GAMEPLAY_OVERHAUL.md`; how each part is built is in CLAUDE.md (the gameplay bible, the Heel, how hard it is, the encounter book, the gins).
What could come next is `docs/WISHLIST.md` (the owner chooses). Three critics looked at it (the world, the encounters, the fights). All three said REVISE
the last time they looked; what they asked was then done but for the list below, and none has looked again since. Still owed:
- From the world critic: aqueduct_3c has no machine; casks could roll off undercroft_10's west step; the gatehouses dukesrow_1, dukesrow_4 and ossuary_a5 are plain walks
  (approach_4, which he also named, is NOT to be changed: it is Sir Odran's arena. approach_6 and aqueduct_2w were the arenas of two of the Procession's lesser lords as well, and have since been painted round them, with his yes: The Unburied Giant and The Bell Diver); ramparts_82 and ramparts_8g have no
  machine; ramparts_89 got its wind and brood, but no hole in its road (a trap and a weapon rack are in the way).
- Eleven kinds that came up now and then in the old random fill stand in no room now: Broodmother, Gallowshade, Woodwraith (the Gallowswood), Red Notary, Gorehide, Wax Vicar, Twin Regent,
  Bat Cloud, Sump Puddle, Strangler Creeper, Puffball. Told to the owner; they come back when the owner says so.
- The tests that failed before the overhaul (`check_glutton`, `check_wake`, `check_carnage`, `check_portents`, `test_weapon_slots`) were mended on 26 December 2026: see "The five old test failures" above. They must pass now.
- From the encounter critic: undercroft_10, the last room before its lord, is still too light (every foe added there stood too near a way in and was taken out again).
- **Next, agreed with the owner**: mend the rooms in these two lists, then let the critics look once more, at what changed only.
- Small things: painted buckets hang behind the live ones (undercroft_w, ossuary_3q, keep_98); some far prizes can be had by dropping through a deck
  (mirrors_61, clock_6t, observatory_7c, observatory_7e, ramparts_87); `gibbetkey` can stand idle; a slime cannot pass a one-way floor.
- Foes' fights: the kinds the bots still flag, and why, are in `docs/research/foe_worklist.md`. Judged by bots, traces and one critic, not by a hand on a pad.
- The scenarios were played to a win and a loss by a bot that cannot climb.
- Not measured on a real Xbox or iPhone. The memory walk levels off (434 MB at most in a browser that keeps everything).

### The title screen, and Velscour's new V · 23 December 2026
The owner's order: the title much cooler and the game as it is now; a new V for Velscour after the one in the `bm` repository, on the
title first; and a handoff for the rest of the V's. Then, as it went: Straker must not look bearded, the fire and smoke must be
alive, Velscour's eyes must blink; and last, he must look forward, then to one side, then to the other, and now and then mutter something smart.
- **What it is now**: Velscour stands up behind the owner's name with the sun he put out between his horns, Phobos burning before him,
  Straker on the crag, his banner on the other. A button tolls the bell, the name breaks and falls, his eyes open and his face is
  held bare for a moment, and the journeys come up under him with him looking over the panel. Choosing one lets the
  morning's gold into the ring, and his face goes dark. The old rule stands: no castle behind the name.
- **He looks about him and mutters** (`src/glower.js`): straight out for three to five seconds, a second or two to one side, the same to the other, and
  back. The first mutter comes two and a half to six and a half seconds into the title (sooner on a journey's own page, where nobody stays), then every seven to twenty-one, by chance: he turns to what he is talking about, his
  mouth goes with the letters, his voice is the scenes' own, as loud as there, with the music drawn down under it. The lines go by the page and by the journey under the cursor (`LINES`), dealt from a
  shuffled pack the browser keeps, so none comes twice till all are said, on this visit or the next. *Army of Darkness*, the owner's word: swagger first, then the laugh, and (24 December
  2026, the owner's second order) cooler, and plain to somebody who has never played: the sun, the fire, the bell, the button, the man with the sword, and nobody who is not on the screen.
  The slip hangs to the right of him, between his jaw and his banner, never under his chin. A browser lets no page sound before something is pressed on it unless it knows the page
  well: `wake` (`src/audio.js`) asks once the title is ready, and any key, touch or controller button wakes it otherwise; until then he moves his mouth in silence. A button hushes him. With less motion asked for he keeps still and the line is there whole; the phone's name page has no room for one.
- **Where**: `src/titlescene.js` (the picture), `src/blaze.js` (live fire, smoke, sparks: read off the clock, no store of particles,
  still when the system asks for less motion), `src/title.js` (name, bell, pages); painters `tools/art/title/lord.mjs` (Velscour, on the
  forge of the prologue's face), `scene.mjs` (sky, ring, city, crags, banner), `straker.mjs`. Bake: `node tools/art/title.mjs assets/title`.
- **The V** now uses the horned title design on every shared carrier. See [the handoff](VELSCOUR_V_HANDOFF.md).
- **The critics**, four rounds on the picture and two on his turning head and the mutters: both approved it at 9.5.
- **Left over**: Straker's brow and eye can still pass for spectacles at phone size (his brow is a shade browner here than in the game; his head is the
  owner's, so no more was done); the lit gables by the left fire are evenly spaced; the 47 px V's ring has a few loose thorns; while a journey is taken up one
  flame can stand very tall and a rag of another hang torn; at 1280x720 his slip on the smaller pages has no room for his name.
  Not tested on a real Xbox or iPhone, and the sound was not judged by ear.

### The Wayrings, the map they are used by, and the surveyor's charts · 22 December 2026
The owner's order: the teleporter made cooler, only the platform he stands on and **nothing standing behind it**; a glow with
particles while he chooses, then a storm that swirls up round him till he blinks out, and the reverse where he lands; the list
of names replaced by a copy of the game map on which LEFT / RIGHT goes to the next ring; the room's picture in a frame; and
maps bought and found that show unexplored rooms in another colour. How it is built is in CLAUDE.md (the Wayrings, the
surveyor's charts). Also done for it: the hoop over the castle's platforms, the stones beside the town's and the Gallowswood's
arch are gone, and in eight ring rooms whatever stood up behind the platform was moved aside or left out (`barbican_e`, `_g`,
`cinder_j`, `chainmarket_g`, `dukesrow_k`, `_l`, `magesrise_g`, `_i`). Two rounds with the critics: the designer passed it,
the art veteran's one hold (those rooms) was then met. Left over, in their order:
- Rings of one area whose rooms look alike (eleven pairs: `aqueduct_bf` / `_dr`, `clock_cn` / `_co`, `foundry_ch` / `_ci`,
  `observatory_cu` / `_cv`, `ramparts_d2` / `_d3` and others) have pictures that look alike: give each room a landmark of its own as
  its area is painted whole, then bake the pictures again. `barbican_e` is a plain wall and wants one too.
- The two new Cloister ring rooms have the garth's arcade and its great window behind the platform (another session's
  design, merged the same day): the owner has not said whether that is too much.
- The map: a one-cell room is hidden under its own mark; YOU can cover a ring's mark; the legend lies over the map's corner;
  the small whole-world map shows bare bars where little has been walked.
- The room pictures are made small by rule: the seated king in the Castle Approach and the Garret's mantel candles want a
  touch by hand. Every chart has the same icon.
- The book's legend does not say that a hollow ring is asleep (the ring map's does).

### Empty rooms and the crash at Velscour's door, on the Xbox · 21 December 2026
The owner plays in the Edge app on an Xbox Series X; rooms sometimes came up empty and the throne room sometimes crashed.
The game never let go of an area's pictures or music, and a picture or canvas refused once was lost for good. Now what is
behind him is let go at every door, refused art is asked for again, a room that could not be painted is tried again, and
canvases the browser drops are repainted. The rules, the figures and `tools/mem_walk.mjs` are in `docs/MEMORY.md`: keep to
them in anything that loads or caches. **Not yet confirmed on the console itself**: the owner's next session there will tell.

### Pickups on a slim tab at the top edge · 20 December 2026
The owner's: a weapon, harness, spell or familiar picked up is no longer a 48 px card across the room. `found()` queues
it on `G.get` (its own channel, so it never waits behind a room name or LEVEL UP in `G.banner`), and `drawFound` in
`src/ui.js` drops a 24 px tab from the very top edge into the gap between the HUD's last slot and the minimap: the icon
in a small well, the name in the display face and the one fact that matters (attack and its ▲▼ against the weapon in
hand, mana and power, the first gifts, the draughts carried). Where the gap is narrow the facts go first, then the name
is set in the reading face, then on two lines of it. Relic notices (`openGot`) are unchanged.

### The last four castle wings laid out by hand · 20 December 2026 (merged into `claude/tender-wozniak-ihg1oh`)
Codex painted their libraries (`docs/WING_ART_DIRECTIVE.md`, `docs/WING_ART_HANDOFF.md`); the Clockwork Tower
(`src/areas/clock.js`), the Frozen Observatory (`observatory.js`), the Outer Ramparts (`ramparts.js`) and the Throne
Spire (`spire.js`) are laid out the Cloister's way from them and passed by both critics; their `galleries.js` entries and
the `watchColours` table's ramparts lines are gone. Every way in was traced standing still at 60 HP (first blow 4 s or
later), and each debut is met alone and then again in the next room with a known kind.
* **`tools/check_castle.mjs` models the Slide and the Briar Grapple** with the relics he holds when he first comes to an
  area (`SPHERES`): a gap two rows high slides, and rings chain as `src/player.js` swings them. The Ramparts put both on
  the main way (the winch house's portcullis in 84, the breach in 7z's walk with rings over it).
* **A scenario seals a room's own floor holes** (`r.holes`, `[x0, x1]` in `src/scenario.js`) as it does its hatches, with
  the same red bar; 7z's breach is shut while its ward runs.
* **The Spire's worn floor band** (`sp_worn`, `tools/art/spire/_surfaces_c.mjs`) is a step darker, and its traps are the
  library's iron truss (`spp_bridge`), not the tileset's red-striped plank.
* **Left over, the Clockwork Tower**: 6t's deck over the lower flight's head carries him to the upper flight's foot; 77's
  first flight reads ledge and has a step-ladder prop beside it; 75 stacks the 13/12 pair twice (with 74 and 77); 6t and
  72 share a 25-step flight.
* **The Frozen Observatory**: he first arrives at 7o by the Clockwork Tower's false wall (sphere 5); 7p's grotto flight
  reads ledge; 7n's two storeys climb alike and 7m's flight stands over 7i's; 7d's ward runs about 50 s at level 1; the
  illusionist and gazehead mix repeats in 7o, 7q and 7b.
* **The Outer Ramparts**: 88's hoarding flight reads ledge (the walk runs on under it); the optional Wall Kick flue in 7x
  was not built; 84's portcullis borrows the Barbican's grid (`barbican:surfaces/bb_portcullis_grid`).
* **The Throne Spire**: 9t's two flights and the ones to and from 9q's trap read ledge (loop ways); dq and dp are two fonts
  side by side; on a phone the dread door over 9v shows only from the dais; 9t's walked toll leaves about 130 ticks of the
  hour.

### Six castle wings laid out by hand · 20 December 2026 (merged into `claude/tender-wozniak-ihg1oh`)
The Thorn Conservatory (`src/areas/conservatory.js`), the Menagerie (`menagerie.js`), the Gallery of Mirrors
(`mirrors.js`), the Foundry (`foundry.js`), the Oubliette (`oubliette.js`) and the Castle Keep (`keep.js`), each laid out the Cloister's way (`kit(r)`,
the area's own library, `DESIGNED` and `PLANS` in `src/areas/index.js`, its `galleries.js` entries gone) and passed by
both critics. Every way in was traced standing still at 60 HP after the garrison filled the room (first blow 4 s or
later); foes were moved and `r.calm` boxes widened, never thinned.
* **Before the Lantern the Oubliette can be read in the dark**: in a dark room every lit candle, torch, lamp and brazier
  in `G.lights` opens a small pool round its flame (40 px, a brazier 56; `darkPools` in `src/main.js`), and the wing hangs
  a light by each doorway, at the foot and head of every flight and beside each trap (`lamps()`), except between the
  Lantern's veil and its door.
* **Left over, the Conservatory**: 4o is still three screens on one floor and 4k three flat screens with the garden hump
  its only change of level; 50's lower way to bz keeps a two-flight zig-zag; 4v's lip from 4w is the closest call (4.3 s).
* **The Menagerie**: Vargan wakes about 3.1 s after Straker comes off the gantry into 5k and can take 51 of 60 HP in a
  blow (his module's numbers: a beat before he strikes from that door is for the boss overhaul); 5c is three flat screens
  of railing bays; the 13/12 switchback repeats in 5e, 5j and 5f; the pit has nothing living in it; 56 W, 58 E and 59 W
  stand 4 rows up (a step below each would turn its stair back into a ledge, so they need replanning).
* **The Mirrors**: 5w holds 7 foes against its count of 9 (its calm boxes leave no fair floor for more); 5w and the fly
  tower 61 are both four-flight shafts in the same x band; 5z runs about 3.7 screens on one floor (a dais at x 94); 5x is
  two flat screens of glass bays.
* **The Foundry**: 6d and 6h share one flight at the same x with 6g between; the toll in 6j may set its trickle about
  7 tiles from him; the closest calls are 6f's doors and 6h east (4.75 s).
* **The Castle Keep**: its turret stairs turn at landings four tiles deep (`turnW`/`turnE`), so no flight crosses
  another, and every flight on the way to the Seneschal is walked onto; doors off the main way stand on corbels a hop
  from a flight. Left over: from 98's lower floor the way back to 97 is a drop through the landing onto the door's step
  (not one of the wing's ways back); 96's flight to the wayring's deck reads ledge; 9c's grand stair (51,47) reads ledge;
  the 11/10 turn repeats in 96, 9e and 9i; the battlement walk and the leads are six screens with one change of level.
* **The Oubliette**: 8p's top storey wants one thing to do; its debuts, scenarios and the pacing to the Gaoler were judged
  before the pools went in and want one more look in play.

### The Armoury, foe sets 4 and 5, baked stair plans, the bake drift · 20 December 2026 (merged into `claude/tender-wozniak-ihg1oh`)
* **The Armoury, laid out by hand** (`src/areas/armoury.js`; both critics approved in round 2). The Forge (4c) is its own
  room: a low smithy under the charcoal loft and a hearth hall open to the roof, one long bridge flight between them. The
  landmark plate's chapel-lancet bays are off in every Armoury room but the lords' arena (mode 9 in `src/districts.js`).
  Every way in was traced standing still at 60 HP after the garrison filled the room; foes were moved, never thinned, with
  `r.calm` boxes by the doors. Left over: 41's stair is still the stamped 11/10 switchback (48 and 43's east end are close
  copies of it); the range (43) has no butts at its end and its walkway is one level; 4b's east door (7.2 s) and 4c's west
  door (5.2 s) are the shortest safe ways in, so add nothing nearer them; 46's west door at row 48 has a halberdier 3
  tiles in (about 5 s); 45's one rack stands under the hatch from 47.
* **Foe sets 4 and 5** (`docs/ENEMY_ART_HANDOFF.md`, last two sections): Mandrake, Pitcher Plant, Seed Gourd, Cloud Jelly,
  Dust Devil, Bell Automaton, Pendulum Walker, Clockwork Owl, then Dress Form, Jack-in-the-box, Mirror, Chandelier,
  Starwisp and Comet. Both critics approved each set; timing is unchanged. That finishes the triage of every non-boss kind
  beside Straker. A dying owl or a chandelier killed hanging now falls to the floor (`owlFall` in
  `src/foes/constructs.js`, `AI.chandelier.dieThink` in `src/foes/mimics.js`). Left over: the cloud jelly's tentacles run
  near-parallel; the owl's two dive frames are near-twins; the mirror's walk only rocks 1 px; the comet's mane never
  pitches with its climb; the chandelier's lunge skids its planted feet. `foe_constructs` is 2047 wide: re-pack it
  before adding a frame.
* **Baked stair plans** (`src/stairplans.js`, written by `node tools/bake_stairs.mjs --write`): a room reads its planned
  flights instead of searching, so the room-entry stall is gone (desktop worst first entry 125 ms to 17 ms; at 4x CPU,
  entries over 50 ms 204 to 3). After changing a room or the planner, re-bake the table; `node tools/bake_stairs.mjs`
  must report 0 faults.
* **The bake drift**: a fresh `node tools/bake.mjs` had been rewriting the hero, his cloth map, `hall_tiles_1` and the
  pools, and deleting `boss_tanners`. `tools/bake_packs.mjs` took `boss_tanners2` for a split of `boss_tanners`; an atlas
  owned by a foe, boss or deco painter is now never dropped. The rest were real changes never re-baked (the atlas
  packer's new order; the hall's sword altar). Left over: `hero.png` and `hero_cloth.png` are 2048 x 2621, over the
  2048 rule (they were 2046 x 2659 before): the hero atlas wants splitting into two pages.

### The stair layout pass, the Ossuary and foe set 3 · 20 December 2026 (merged into `claude/tender-wozniak-ihg1oh`)
* **Stairs, game-wide** (three critic rounds; `tools/check_stairs.mjs`, `src/stairs.js`, `src/plates.js`). Flights are
  trial-walked with the room's doorways in place, kept off figure bands, closed by newel piers at open ends; a **deck**
  head (`deckHead`, `src/rooms.js`: a flight's head in a floor doored at both ends) is walked straight across and left by
  holding DOWN, so tower decks stay whole. Rooms bare of a showpiece that had one: 64 to 9. Left over:
  - 272 plans in 217 rooms are the planner's fallback (`r.unlog`; check_stairs lists them): `flightAt` reads a first
    flight that rises from a hall floor and runs on 5+ tiles to a wall or door as a ledge by rule.
  - Ladders of ledges still standing: barbican_i, rookeries_1, tanners_6 (six-wide hatch shafts), chainmarket_b (crates
    hopped three rows at a time), dukesrow_e (no floor under it). conservatory_4t has no showpiece room.
  - Heads one row short: menagerie_58, ossuary_3h, armoury_40, conservatory_4t, aqueduct_2z. The stacks_1x east balcony
    is reached only by a running jump. keep_96 and keep_98 read as one tower. 19 bands in 9 rooms are crossed by flights
    over plain glass (allowed). keep_97's pier cap wants a newel (`src/stairart.js`).
  - Entering a room used to stall in the stair planner's search; the baked plans (above) fixed it.
* **The Ossuary Catacombs, laid out by hand** (`src/areas/ossuary.js`, both critics approved in round 2): read top to
  bottom from the Grave Dive, the deep rooms each in their own section, the Long Store looped to a font, no windows
  underground. Left over: 3t's last flight to the lord's door is a ledge (move the door off its foot to make it a
  bridge); the Crossing's fill is 7 because its calm boxes leave little floor; 3q's west door is the quickest way in (4 s).
* **Foe set 3** (`docs/ENEMY_ART_HANDOFF.md`, last section): Skull Pillar, Barrow Centipede, Vertebral Wyrm, Vault Drip,
  lamprey, storm eel, Furnace Walker, bombard, turret and Ember Bat, both critics approved, timing unchanged. Left over:
  the centipede's reared bend (link spacing comes from the game's `body()`), the pillar's reused recoil frames.

### Mages' Rise and the Castle Approach, laid out by hand · 20 December 2026 (merged into `claude/tender-wozniak-ihg1oh`)
Both districts were approved by the two critics in round 3 and merged (`src/areas/magesrise.js`, `src/areas/approach.js`;
`HANDS`, `SIDES` and `DESIGNED` in `src/areas/index.js`; their old patches gone from `galleries.js`). No district is on
`check_scen`'s list of those that keep no scenarios any more. What each critic left for whoever comes next:
* **Mages' Rise.** The yard's blanks are cut as a walked stair both ways and the yard's Bell Tower door is on the floor,
  so the critical path no longer crosses the yard (the Great Stair and the Bell Tower climb differently, so that is
  allowed). The yard's sky is still the generic `par_sil_bridges`, not the broken High Bridge (no such silhouette in the
  library). The Avenue (`magesrise_d`) has no terraces yet. The quarry's west half (x 1-25, rows 2-40) is bare wall. On a
  phone (844 x 390) the Hall's east chest (x 74.5, row 14) is above the frame from the reading gallery's end. The Court's
  blinker at (110,23) is about 9 tiles from the east door (its blink waits): add `blinker` to the garrison's `FAST` if
  more teleporters come. The Bell Tower's east door (39,86) has an adept at the edge of its 9-tile pocket.
* **The Castle Approach.** The wall walk (`approach_e`) is one flat run of three screens: a rise onto a tower roof would
  break it. The viaduct gap in `approach_c` wants a parapet. The knot of about eight at f's pavise rack is heavy but
  within `HARD`. The quarry (`approach_a`) keeps no scenario; the passage (`approach_3`) is the rest before the Captain.
  The hub font's pier bowman reaches a newcomer in about 4 s (a sentry changed nothing). The flame-horn banner pylon in
  `approach_f` waves (its `SPECS` line uses the `post` and `pleated` options of `src/flags.js`).
* **Dukes' Row** (merged earlier the same day). The scaldpot portent (`src/portent_sites.js`) in `dukesrow_b` stands at
  (27,23), 3.5 tiles from the gardeners' trap at x 30.5: move it about 8 tiles off. In `dukesrow_c` the garden front's
  pilasters and string course stop at x 78 (carry them to the areaway at x 106, or end the house with a quoin), and the
  under-walk (x 1-92, rows 51-72) is 92 tiles of bare bossage that wants piers and drains. In `dukesrow_7` the flights off
  the doored decks are ledges (four hops on the short way). There is no coach road (the chair hall stands in for the
  coach house). Only `dukesrow_4` draws plate pieces; the plate's bays and pier are painted but unused by the fit table.
* **For every switchback stair** (engine): turning back at a landing after coming down takes him back up the flight he
  came down; holding the same way walks him off the landing.

### Flags in the wind · 20 December 2026 (merged into `claude/tender-wozniak-ihg1oh`, approved in round 3)

Out of doors every flag, banner and pennant waves; indoors they hang still (`openAir` in `src/flags.js`).
- **How a flag is found.** A piece of an area library: a line in `SPECS` (which pixels are cloth: `fly`, `hang`,
  `string`; `over` and `keep` boxes for a staff or halyard). A painter that bakes cloth into a tileset picture or a
  room baked whole (Bellmourn, the Gate of Phobos) paints it twice, with and without (`CLOTH.bare`); the bake cuts out
  what differs (`tools/art/cloth.mjs`: holes inside a piece filled, `checkCloth` stops the bake if anything else moved).
  Skyline pennants are found in the landmark plate itself and clipped out round small patches.
- **How it is built.** `src/wave.js` is the swing as whole-px shifts (pure numbers); `src/flags.js` reads the cloth once
  (its rings, family, broad tones, devices, pleats) and builds the frames a cell at a time in idle time (from the game's
  loop where there is no idle callback, as on Safari), cached to a 24 MB budget. A banner swings about a lean downwind:
  its hem a px every frame from -1 to +2 (+3 from 60 rows), a px further in a gust, its top fifth still; rows carrying a
  device move as one; an edge against a staff stays put; tails follow a frame behind. A flag under 30 px has one step
  at a time.
- **Folds.** A step down the broad colour's master ramp, never below the outline ink. A one-tone banner (and a room baked
  whole): one crease a frame at most, inset 2 px, no lit row (a bevel on every step read as a stack of boxes). Others:
  two dark rows on each step, a lit row only in a tone the painting has. Pleated cloth: no fold; a row's step breaks
  only on a pleat's shadow, one pleat further each row.
- **Checks.** `node tools/check_flags.mjs` (and the bake): no frame equal to the one before it, never as painted twice
  running, no held hem, one fold band a frame on a one-tone cloth. The game warns in the console for a strip that breaks
  it. `node tools/flag_sheets.mjs <out> all pieces` films every flag: frames at x3 and x1, play, and a row-offset table.
- **Costs** (phone page, CPU slowed 4x): a frame within 0.1-0.7 ms of still; idle slices at most ~19 ms (~5 ms real).
- **Left:** the Barracks banners' colours are off the master ramps (a fault of the painted art; they fold in their own
  family); no timing on a real phone; `deco_ramparts:pennon`, the dimmed variants and the other wind direction were not
  filmed.

### The Drowned Aqueduct, rebuilt by hand · 20 December 2026 (merged into `claude/tender-wozniak-ihg1oh`)
* **The plan** (`src/areas/aqueduct.js`, `planAqueduct`): in from the Laboratory's grate to the Header Tank (font), down
  to the Distributing Basin (the hub: keepers' walk, terrace, cellar). West, the High Arcade (four screens, two tiers, the
  bailiff's lamps) and the Overflow Shaft down to the Eel Weir, the Pump Cistern and the culvert; east, the Sluice
  Gallery, the Lock, the Great Cistern (the set piece: the bridge, its fallen span's three stones, the barge) and the
  Sluice Tower up to the Keeper's Stair and the lord. Loops round the hub, the arcade's grating into the shaft, the
  cistern's east stair into the Lock (the way round before the Tidebreath).
* **Tidebreath**: before it he keeps to the high road (deep water puts him back on his last stone); with it he takes
  the low road: under the lock wall (the short way home from the tower), the swim under the cistern's bridge, the
  drowned well and the culvert's drowned barrel (a loop: cistern, well, culvert, mill race), and down the drowned
  stair to the Foundry. Chests at the bottom of the well and in the silt pay the swimmer.
* **Scenarios** (three, none side by side): 2z snuff "The Bailiff's Lamps" (zone on the deck), 33 vigil "The Valves
  Burst" (zone east of the race's grating), 37 ambush "The Cistern Stirs" (zone on the bridge). Every spawn within 24
  tiles of its zone. A chest the room means him to see from afar takes `glint: true` (`src/enemies.js` sparks it).
* **Fit table**: `commissions.aqueduct[8]` in `src/districts.js` keeps the landmark plate out of water, off drains and
  stairs. `node tools/landmark_fit.mjs <district>` shows what each cell's pieces stand in and which modes stand clear;
  `node tools/foe_spots.mjs <room> ...` lists every foe a room stands (fill and portent too) with the nearest way in.
  Arrivals were measured by starting him in the next room, walking him through the real door (`tools/shot.mjs`
  steps), standing 6 s and reading `G.save.hp` (set `G.save.scen[room] = 1` first to measure a won room).
* **Left over**: 37's west flight reads as a ledge (the deck runs on under it to the 39 door), so the way up to 31
  needs a jump at its foot; 31's east knot lands one blow at about 6 s on a door arrival; 2y's ledge at row 15 over
  the basin; 2w (the vestibule) not hand-built; `tools/check_castle.mjs` skips the chest check in rooms with no N link
  (it reads `r.kit` before the room is built; built first, only the old `cloister_d` chest at 3,24 fails).

### The deep dive, second batch · 20 December 2026 (branch `claude/tender-wozniak-ihg1oh`)

The owner's three directives (world and levels, monster art, environment art) are being worked through by parallel
agents, each in a worktree, each pass judged by that directive's two critics for at most three rounds. The lead runs
the critics (review-only agents), merges their notes into one list for the builder, and merges a branch when both
approve. Merged in this batch, beside the art audit below:

- **Scenarios and tracking marks** (the owner: "tracking arrows for the scenarios pointing to where the goals are and/or
  the enemies you need to kill, especially if they are off screen ... a bunch of new scenarios"). Seven new kinds beside
  ambush, vigil and snuff: hunt, kindle, toll, ward, nests, sigils, flight (`src/scenario.js`, its header lists them).
  `src/marks.js` marks what is left: a barb over a thing in sight, a dart with a count at the view's edge for what is
  not, gold for what to do and red for what to kill, the main target a double dart; they keep clear of him, of world
  bars, of the notice and of every touch key. A late finish keeps the first win's item and loses only the bonus; a
  lost ward is relit by hand and pays coin only; trickle foes drop nothing and each run has a spawn budget.
  Scenario foes are awake from their first tick (`F.aware` in `src/foes.js`, which every family's wake test calls)
  and take a catch-up step out of his sight, so a far spawn arrives. `node tools/check_scen.mjs` (0 faults): at most
  four an area, never two sealed rooms side by side (five old pairs are listed exceptions, waiting for their areas'
  rebuilds), none in a district still being rebuilt. Critics (encounter design; UI and readability): approved in round 3.
  Left: the old three kinds still pay a draught where the new pay an item; prizes come from the room's depth, not
  authored; "the thief" (a fleeing main target) is the next kind worth making; bottom-edge darts sit in the thumb band
  on a phone; gold hollow cardinal darts are 1 px lines.
- **Foe set 1 finished, set 2 merged** (19 kinds off the old primitives: see `docs/ENEMY_ART_HANDOFF.md`, last two
  sections). Set 2: Vault Spider, Rot Carpet, Flying Folio, Eagle Lectern, Longcase Clock, Armoire, Spark Coil, Ribcage
  Cur, Gazing Ooze, Bloated Head; both critics approved in round 3. `tools/check_enemy_art.mjs` takes `shot:<name>`
  for a missile in an atlas's `shots` table. Left: the floor spider's forelegs arc like a comb; the ooze's wind-up lean.
- **Landmark plates**: Mages' Rise (the chained bell) and Dukes' Row (the Duke in effigy with his shears) repainted
  with the atelier, each approved in round 3; the Rise's library took its leftover notes. Pieces are laid at full
  strength now, so a plate's free level top rows must stay at or under its district's ledge tones (the Dukes' Row
  panel's check: no level top row over DR[3] of 12 px or more). Keep-out heights for walkways are in the panels' reports
  (shrine 65-90 and 190-215 px above the floor; bays 70-80, 150-165, 198-220; no ledge butted on a pier).
- **Garrison** (`src/garrison.js`): wider pockets that move the fill and never thin it (1112 foes in 190 rooms kept),
  air and ceiling pocket tests, `r.debut` (a kind the design shows him first: the fill leaves it out and keeps clear)
  and `r.calm` (boxes the fill keeps quiet), a floor hatch's mouth kept like a doorway (foes within 8 tiles of one:
  124 to 37), every landing of a switchback stair found.

Everything named above has merged.

Things the critics found that are true of the whole game, for whoever builds next:
- `check_castle` allows 4-row jumps, so it cannot see a stair that is not walkable. A flight's head with floor at its
  own level on BOTH sides cuts that floor in two (he is always carried down); a flight a floor runs on under reads as a
  ledge and must be jumped onto. Ask `flightAt` what a flight reads as before calling a climb walked.
- A foe a room's design names as a spawn is multiplied by the garrison; a debut must be a sentry or named in `r.debut`.
- Nothing within 8 to 10 tiles of any way in, floor hatches included; measure his HP over six seconds standing still
  at each door.
- A painted door, gate or stair he cannot take must be shut, boarded or dimmed; a prop at dim 0.1 reads as ground.

### The art audit: skies, halos, strips, the gate and the plates · 20 December 2026 (merged with the batch above)

Foreground and background art were audited at the play camera and reviewed by both critics over three rounds. What changed:
- **Flat night skies; halos at run time.** The moons' discs and 2 px rims are baked (`tools/art/woods_distance.mjs`). Their
  halos are the night itself lifted up its own ramp (`src/moon.js`: lifted once, cut through two discs, one scratch canvas
  per frame, two master rungs over the palest band). `moonShows()` hangs neither disc nor halo where the far roofs would hide
  half of it (`drawKitSky` and the woods' sky in `src/world.js`). A kit room's moon stays whole under the top of the view and
  over the strips' and the skyline's rooflines (`roofline()`, `skylineRoof()` in `src/landmarks.js`). `SMOKE_SKY` lists the
  districts that take the smoke moon. No strip bakes a moon of its own.
- **Haze rules.** Over masonry, haze is a whole-step lift under one edge that waves in 2 px steps (`hz`). Wisps are only in
  open sky: 2 px thick, tapered, of varied lengths. There is no checker and no 1 px line over stone.
- **Strips.** Repainted: the Chainmarket's far square and stall fringe, the Barbican's drum march and inner braziers, the
  woods' mists (lightest at the top, the trees' feet still showing), and the eight district kits.
- **The Gate of Phobos** (`tools/art/phobos/gate.mjs`): blocks at least 3 px wide, the drum's bands on its joints, 3 px
  string courses.
- **Plates at full strength.** `furnish()` lays the pieces whole (a secret room keeps its 0.68 veil). `lay()` shows each
  wall bay once a room (a plate whose two bays are one picture shows it once; a pier stands in for a second), grand stairs
  alternate their bays by floor, and a swapped-in bay cuts no lancet. `LOWCAPS` in `tools/art/commissions.mjs` lays the
  measured plates' cap rows a rung or two lower.
- **Measured with:** a furnish census (every room's pieces, bays, alpha and cuts, with a stubbed canvas). The plate-brightness
  measure renders a room with and without its pieces (`tools/overview.mjs`) and compares each piece's lit top edges of 16 px
  or more against the p90 of the walked tops. The halo bench (per-frame ms in the page). Palette and sliver counts were
  scripted with PIL.

Leftovers, logged:
- The road watchers' flat wings cross the moon at 960x540: for the road plate's atelier repaint.
- cinder_h's forge: its fire reads as organ pipes, and its stepped plinth reads as climbable.
- par_drum_march's drum bodies are nearly identical. par_far_square's windows are all the same.
- oubliette_8w's floor (luma 88) is darker than its own fittings: fix the floor's lip, not the plate.
- keep_93's pier caps read 178 (250 px up, on the left), over its floor's 152: the Keep is an approved atelier plate.
- The gate's damp stones and the braziers' missing glow on the walls round them.
- The rule: if an unrepainted plate reads too loud, step its cells down a ramp rung. Never bring back the alpha veil.

### Every stair looked at, and drawn as something built · 20 December 2026 (branch `claude/tender-wozniak-ihg1oh`)

The owner: "take a deep look at all the stairs in the game too, make sure they look right". `node tools/stair_sheets.mjs
<out dir> [area | room,room | all]` cuts every stair (565 of them, 1,462 flights in 376 rooms) out of its rendered room with
Straker at its foot and packs them into sheets per area (+ `stairs.json`). What it showed in the hand-built rooms: pale grey
sawtooth flights on a thin band, in stone tones even in timber rooms; treads drawn 4 px above where his feet are set (so a
standing man sank into them); a scaffold pole every five columns running down through any flight under it; the landings
`unladder()` laid as planks on iron brackets in mid-air; and one zigzag stamp in nearly every room.

**`src/stairart.js`** (called by `composeKit` in `src/areakit.js` once a strip) now draws every flight of a hand-built room:
- one stuff a stair: stone (dressed steps, step ends a step lighter than a 20 px string, a joint on the inner corners),
  timber (plank treads with nosing shadows, a string with grain and 2x2 bolt heads) or iron (open-riser chequer plates on a
  riveted flat bar; an iron room's flight laid on solid ground is masonry), chosen by area (`AREA`) and the room's floor;
  tones from the tileset's tread frame where the tileset lays the treads, else sampled from the room's masonry or boards
  (`rampFrom`, by luminance quantile; blue pixels between boards are skipped), constants snapped to one whole master ramp
  (`snapRamp`). A look is cached only once its art has loaded.
- treads on the tileset's rows (12 and 4 of a slope tile), so his feet stand on them (`treadDy` in `src/world.js`).
- carried: a panelled spandrel (raking recessed panels, a plinth) under a flight of 3 to 9 tiles that stands on a floor
  (all of it under a `bridge`, only the part he cannot stand under beneath a `ledge`; never over a piece, a door, a window or
  a band of glass); a stone pier or a braced timber post every five tiles under a longer flight where the floor is in reach,
  else a bolted wall plate (timber) or the flight's shadow on the wall (stone); `r.stairLands` landings as slabs on stepped
  corbels (stone), boards on a braced post or end-grain beam ends (timber), plates on hanger rods (iron). unladder's
  scaffold poles under those landings are no longer drawn.
- railed: a balustrade of vase balusters on a marble house's grand flights, a plain rail on its towers, a blackened-iron
  bar on rough stone, banisters in timber, a bar rail in iron; newels at foot and landing with the rail run into their
  faces; a flight above hides a rail (it runs on behind); a rail ends on a stop-newel only at masonry, a ledge, the vault or
  a band hung under the vault; no rail on a stair cut in solid ground, none shorter than four steps.
- `src/craft.js` no longer draws its own stringer for a hand-built room's new flights; grown rooms keep their own carpeted
  flights with rails (they already matched the Grand Entrance) and are not drawn by `stairart.js`.

- values pinned to the room: whatever stuff a stair takes its hue from, its step ends sit two steps over the wall's middle
  tone, its string a step under them, its lit arris no brighter than the floor's own lit edge (and never past ~150).
- piers are 16 px with a moulded impost; spandrels, piers and posts keep off pieces, doors, glass bands and the landmark
  plate's shrine and window bays (`furnish()` in `src/landmarks.js` records `r._plates` as it lays them).

Cost: about 8 to 16 ms a room when it is composed (fillStyle set only on change). Two critics (art director, technical
artist), three rounds: REVISE, REVISE, REVISE (each round narrower; round 3: "close", rails, supports, timber and the
Stacks all fixed). Their round-3 items were applied after the last round and NOT re-reviewed: value control (the sampled
tones swung stairs from near-white in the Barracks to invisible in the Bone Yards), piers in set pieces and as stilts,
rails reaching for a withheld newel, plate windows under spandrels, wall bands stripping a tower's rails.
Left, honestly: where a room piece stands at a flight's foot the rail now starts over the first tread instead of running
into the piece's face (cloister_6 3,60/13); a hung band no longer stops a rail, so a rail can pass in front of a truss at
the very top of a tower; marble balusters are thin at 1x; grown rooms keep their own flights (`src/craft.js`), only
their layout faults are fixed. Nobody has played the new stairs with a pad (shots, sheets and the checkers only).
Layout faults (flights across windows, niches, wheels and each other; floating ledges pierced by flights; poles through
flights; one zigzag form everywhere) are a separate pass.

### The first set of foes off the old primitives · 20 December 2026 (same branch)

The monster directive's triage (all 331 kinds beside Straker at 1x and 2x, ranked by need and by how early he meets
them) put nine kinds first: the Cellar Slime, Carrion Grub, Shambling Cap, Walking Candelabrum, Chattering Skull, Ink
Blot, Quicksilver, Acid Jelly and Bubbling Ooze. They are redrawn on their old rigs with `tools/art/foes/_craft.mjs`
(splines, outlines blown up as a membrane so any outline gets a clean dome, one light in hard bands of one ramp). Clips,
frames, durations, hit frames, boxes, events and release points are unchanged (`node tools/check_enemy_art.mjs 7d35ba3
slime grub chatterskull candelabrum inkblot quicksilver bubbler acidjelly shroom`); the whole account is the last
section of `docs/ENEMY_ART_HANDOFF.md`. Two critics (pixel art and anatomy; animation and rigging): round 1 REVISE
(answered here), round 2 REVISE with three items each (the ink blot's base in the air and its drop, the ooze sparkle, the
candelabrum's knop, the grub's death curl, the cap's second walking frame, the skull carried forward on its leap inside
its unchanged box), answered in a third and last round (merged: the Bubbling Ooze blows a bubble of film and lets it
go). The second set of ten is merged too: see the batch above.

**A full `node tools/bake.mjs` does not come back clean; commit only what you meant to change.** It rewrites:
- `assets/sprites/hero.png` and `hero_cloth.png`: re-packed by the shelf backfill that #505/#506 added to `Atlas.build`
  (`tools/art/px.mjs`). All 1,713 frames are pixel-identical; only their places in the sheet move. The hero sheet is
  2046 x 2659 as committed (2048 x 2621 re-packed), over the 2048-px rule either way; it has been since the six
  contextual animations (78c6e04).
- `assets/rooms/hall_tiles_1.png` and `assets/sprites/pools.png`: the old room painter would paint a plank shelf on
  brackets for the Grand Entrance's platform at tiles 84-88, row 24. That platform is the altar under the chest, which
  is drawn as a piece, so the committed strip (no shelf) is right. Teach the painter to skip it before re-baking these.

### Harder, thicker, and stairs for ladders · 19 December 2026 (branch `claude/nice-clarke-f9in8n`)

The owner's order: the game is far too easy, a lot more foes at every turn and a bit more damage; no straight jumping
up platforms to go up a level; make it prettier. Bosses were another session's and were not touched.

**How hard (`HARD` in `src/state.js`).** An ordinary foe's blow x1.3; one blow may take 30% of his life (it was 25%);
a third may strike at once when five are awake within 300 px; a kill is worth x0.8 (there are more of them); a grown
room's zone holds x1.6 the foes (x1.25 in the woods and on the road), stood in uneven knots (`makeSlots` in
`src/enemies.js`), no kind most of a zone, 190 px clear of a doorway (124 in a one-screen room) and clear of hatches and
flights. A hand-built room keeps the foes its design names and gets a standing garrison behind them
(`src/garrison.js`, `DENSITY` 2.7 a screen): its own kinds (and the area's rank and file where it names fewer than
three), in knots of one to three, bowmen and casters on the short high ledges, fliers over open floor, no kind above two
fifths of a room, clear of doors (8 tiles, 6 in a one-screen room, 14 for the quick kinds), hatches, floor traps, flights,
fonts, wayrings, chests and a mini-lord's ground. Counts: the hand-built areas went from about 0.5 foes a screen to 1.2
to 2.0 (433 placed foes became 1073); a grown zone's places from about 1300 to about 2400 (deck zones in the stair
towers included). A font or wayring closet
and a lord's arena get none. The garrison is part of what a room's code builds, so the room editor shows and can move it.

**Stairs (`src/stairs.js`).** `stairKit(r).plan / build` plan open flights that turn back at landings. `buildRoom`
uses it: a shaft is a stair tower (a one-way deck at every door level; three seeded forms: tight, broad half-landings, a
flight with two steps fallen away; every other storey opens a side chamber off its deck), a vault hatch is reached by a dog-leg stair on a post, a mezzanine's opening is decked
flush and every other bay has a dog-leg up through it (half the double halls keep the one long flight), the dive vestibule
has a stair to a landing under its cracked floor, the loose-shelves bay is a loft with a flight, the loose-ledges bay a
footbridge. `unladder(r)` runs over every finished room (hand-built ones too) and rebuilds any chain of three or more
short ledges (two under a hatch) as a stair from the built floor under it to its top ledge, as tight to the old footprint
as fits: 145 stairs in 128 rooms. It never takes a ledge that holds a thing or a foe, that a flight lands on or stands
on, or that is the only way on to another ledge; it builds one stair a climb and never crosses a flight. Rooms with a ladder of ledges went from 308 to a few dozen (below). `src/craft.js`
draws every grown-room flight with a stringer, a capped rail on balusters and newels, and gives the new flights of a
hand-built room a stringer in the area's tones; `src/landmarks.js` and the feature placer move windows, standards and
figures clear of stairs and lofts. `check_castle`, `check_phobos`, `check_woods`, `check_doors` all report 0.

**The two critics of the world directive** (three rounds, each on stitched maps, room overviews and play shots of the
Barbican, Bone Yards, Cloister, Aqueduct, Keep and Mages' Rise): REVISE, REVISE; in round 3 the world and level designer
APPROVED and the composition specialist held a narrow REVISE ("the structure is sound now; four leftovers remain"). One
small change after round 3 was not reviewed: foes may stand three tiles from a vessel or relic (they were kept eleven off).

**Left, honestly (the critics' last lists and my own):**
- Ladders of ledges that stay: a lord's arena (not ours to touch); ledges that are things (the lab's scale pans `lab_2j`,
  the cinder slag pans `cinder_f`, the menagerie cage roofs, `boneyards_c`'s chain hoists, `chainmarket_a`'s cage floor,
  `rookeries_8`, `tanners_6`'s pit lids); shafts too narrow for a stair with head room (the secret `barbican_i`, the
  Chainmarket hoist wells `chainmarket_k/l`, `tanners_6`'s ladder through a thick floor: each wants a wider shaft or a
  hoist, by hand); `cloister_4`'s lower scaffold hop (rows 32/29/26), `cloister_6`'s bracket under its hatch, `keep_9l`'s
  bracket shelves; some two-rung hops to a hatch where the last four steps cannot lie inside it; the Grand Entrance
  (the owner's room), the woods' boughs, Bellmourn's cathedral.
- Sameness: the plank-landing zigzag is the one form in every turret (the Bone Yards' 5 to 9, a and e are neighbours);
  the keep has four stair towers side by side; `magesrise_2`'s stair stands free under open sky. Two of the Bone Yards
  rooms want a different way up by hand (a stair along the wall, a ramped terrace).
- Stairs across showpieces: a grown tower's stair stands in front of its rose window or crown niche (`keep_96`,
  `keep_97`, `keep_98`, `magesrise_9`, `aqueduct_36`): moving the window sliced it, so it was put back; the stair planner
  should instead be told the window's bay. A loft still crosses `aqueduct_2z`'s second wheel and `magesrise_7`'s orrery
  (those are painted by the landmark sheet, which the room builder cannot see); `cloister_5`'s stair stands across its
  turret's porthole and fountain; `barbican_b`'s flight crosses a banner on a long thin post.
- Small construction faults: a design's pole runs behind a new flight in `cloister_f` (col 17) and `cloister_4`
  (col 22); `cloister_8`'s two upper flights turn on ledges with no pier; `aqueduct_37` and half the double halls keep
  the one 24-step flight (a mid-landing would help).
- Rooms left without foes on purpose: a font or wayring closet, and the approach to a lord that its design left empty
  (`cloister_f`, `boneyards_e`). The owner asked for foes at every turn; if he wants those two manned as well, drop the
  approach rule at the head of `garrison()`. Thin still: `keep_94` (the grand stair, a mimic only), `keep_9m`,
  `magesrise_8`, `aqueduct_35`, `barbican_4`; `magesrise_6` has three casters nine tiles inside its west door.
- A hatch stair lands on a two-tile lip in the hatch and the room above is entered by a jump from it, as before.
- Nobody PLAYED the game through with the pad: the checkers, shots (desktop and phone, `no console errors`), scripted
  climbs with real key input (`aqueduct_39`, `barbican_3`) and a few telemetry rooms only. The balance numbers are a
  first cut from arithmetic, not from play: watch the first districts and say if it is now too much or still too little.
- "Prettier" beyond the stairs: a survey of every area at the play camera found the hand-built areas in good order, and
  no asset was repainted this pass. The grown wings are still boxes of 40 x 25 cells; only rebuilding them by hand
  (the standing plan above) changes that.

### His harness on him: coats, boots and the Outfit page · 19 December 2026 (branch `claude/zen-noether-rmcdv5`)

Every body armour (66) has a coat and every pair of boots (60, five of them new: `boots51`-`boots55`, made by `more: 5`
in `src/kit.js` so nothing older changed) has its own boots, made from the piece's parts and tier (`src/coat.js`); the
air's part (motes, the light at his feet, the Bell-struck's rings, the trail's colours, what is SHOWN) is
`src/coatfx.js`. The book has an Outfit page (`drawOutfit` in `src/ui.js`); the old "keep the purple scarf" box is gone
(a save that had it ticked comes back with `outfit.scarf = 'own'`). The hero atlas is pixel-identical; the bake adds
`assets/sprites/hero_cloth.png` and two palette groups (FOLK, GARRISON) to `art.json`.

The critics (two rounds): the designer APPROVED; the veteran's last four items were applied unreviewed (trails as solid
ruled echoes, the floor light only while he stands, tidy rivets and dull shoulders on the early brigandines and the
Hooded Gambeson, the page's sockets and label). Left for a later pass:
- keep his effects down while a foe's tell is on screen (only hit-stun does it now);
- the preview figures in the Outfit niche are life size (nothing is scaled in this game), so they fill its lower third;
- 44 px rows on a phone would leave three rows; the page keeps the Equipment page's 16 px rows;
- a trail of its own shape per theme (they all rule the same echo, in their own colours);
- the cloth map is 600 KB; it could be quantised.
### The room editor · 19 December 2026

Online at **https://agilancer.github.io/vesperwrithe/edit/** (locally http://localhost:8410/edit/). It moves, adds
and removes what stands in a room (library pieces from any area, foes, chests and other things, the layers behind) and
publishes straight into the game through GitHub, or by `node tools/room_import.mjs`. The edits live in
`src/roomedits.js`, laid over each room after its code builds it, so **an edited room's lists come from there, not from
its area file**. Library pieces can be set in every room, the grown ones included. Everything about it, including how it is built and
what could come next, is in `docs/ROOM_EDITOR.md` (PRs #323, #324, #325).

### World building, in play order · 18 December 2026 (branch `claude/awesome-hawking-r1erm8`)

The owner's order: a once over on every area after the woods, then build the undone areas by hand in the order he meets
them, only where the art library is finished, to `docs/WORLD_DIRECTIVE.md`; push and merge after each area.

**The once over (done).** The five hand-built castle wings had never been before the directive's own two critics
(world designer, composition specialist). Each got ONE round (ten reviews, all REVISE) and the fixes below; this was a
once over, not the three-round loop, so no second round was run. The five city districts built to the directive
(Barbican, Chainmarket, Cinder, Rookeries, Barracks) were approved in their own rounds and were not reviewed again;
their leftovers further down still stand.

*Engine:* a castle wing may now change the plan like a district (`PLANS[area]({ relink, join })`, called at the end of
the castle's `layout()`). `tools/check_castle.mjs` knows a drop-only hatch (`drop`) and a `far` thing, as the city's does.

- **Cloister**: drop from the Processional's fallen bays into the Lower Ambulatory; the tower's foot drops to the Great
  Cloister (short way back); a cornice walk with a second chest over the Great Cloister; a slide under a screen to the
  chest by the buried head; the east stair's top flight is bell frames now; the slide's relic cell has its own dressing;
  foes out of five arrival pockets; floating pieces stood on poles.
- **Undercroft**: four new doors close its loops (x↔ar, s↔l, m↔t, r↔v); a bin-top gallery with a chest in q; foes out of
  three arrival pockets.
- **Chapel**: three new doors (1n↔1l, 19↔1c, 1d↔1b); the chorister out of the ambush's second wave.
- **Long Library**: three new ways (23↔26, a hatch 22↑21, 1x↔23); 26's climbs brought within a jump and given supports
  and two chests; 1x's empty east half is a balcony with a chest; the trunk that looked like a chest IS a chest.
- **Laboratory**: the Herb Loft's lower floor opens on a balcony over the Great Work, reached along three hung gantries;
  the Pulley Shaft is six pans a single jump apart (it was three, six and seven rows apart); chests in 2i, 2q, 2s;
  foes out of two arrival pockets.

**Left undone from that round, honestly:**
- every wing: the vice is still the same stamp at the same column in most rooms; several pairs of rooms are near twins
  (cloister_e/6 in part, undercroft w/y, chapel 1m/18 and 17/1o, stacks 23/21, lab 2m's mirrored halves).
- Cloister: no slide crawl in cloister_2's west passage (it is a through way); the Warden's arena (cloister_h) still
  has mirrored floating shelves (the boss module owns it); turrets c9 and cc stand free in the garden.
- Undercroft: m's lowest storey is a solid wedge; s is flat for ninety tiles (no tun-top gangway); w's top cell is
  solid; 11's two ledges float; ab is a flat 120 tiles.
- Chapel: the hellcoil still stands in chapel_15's vestibule (the owner placed it; a critic wants it down the nave);
  1e's glass bands read as balconies; 1k's top cell is solid; 1c is eight six-row hops; 1p's boss room is bare; no roof
  hatch from 1i.
- Long Library: 1z (the globe room) is flat; 21 and 23's beams were not re-hung; 28's shelves have no chains;
  portrait_row repeats in 20, 25, 27.
- Laboratory: the Drains (2i) do NOT open into the Flue (2f): the furnace's ovens stand on both sides of that wall at
  different heights, so the loop the critic asked for needs the furnace rebuilt; no hatch 2m→2k; the stepped plinth
  still repeats (2n, 2o, 2h); 2h has no upper gangway; 2d has one foe; the chest asked for in 2r was not placed.
- Changed rooms were looked at in overview and three in the play camera (one on a phone), all `no console errors`;
  nobody PLAYED them through with the pad.

**The Bone Yards (done, `src/areas/boneyards.js`, plan `layBoneyards`).** Laid out whole by hand: 12 designed rooms and
the lord's side rooms (23 rooms in all). Lych Row (hub, 2) under the charnel house; the Yew Walk (6) to the Charnel Gate's
lodge (3); under them the Bone-Hole (7, font i), the Old Crypt (8, snuff) and the two-level Charnel Range (9, ambush);
the Sunken Way (a) down the east wall to the postern yard (5); over them the Terrace of Mausolea (b, vigil), the Pyre House
(c), the Bell Tower (d), the Warden's lodge (e, font k) and his yard (f). The Yew Walk's tiers are sheer on the west, so
the road to the lord is hub, down to the Range, the Sunken Way up to the gate's lodge, back west onto the tiers, the
Terrace, the tower. Short ways back: the tiers' face and the tower's foot drop into Lych Row; the Warden's strongroom
drops to the wayring h over the gatehouse. The Charnel Gate (to the Mages' Rise) and the postern (to the Barracks) are
seen long before the key. The directive's two critics: REVISE, REVISE, then both APPROVE in round 3. `check_phobos` 0;
every room shot desktop, three on a phone, `no console errors`.
*Left, honestly:* nobody played it through with the pad (shots, the checkers and one telemetry run only); the Range's
north-east sky has no high destination; after the first trip there is no lasting way UP from Lych Row to the Terrace
(wayring j and the Sunken Way are the way back); stepping west off the Sunken Way's top tier onto the flight's foot at
(33,60) may drop him a tier at a run (a jump recovers; a critic read it from the code, it was not played); the
necromancer and skullknight debut in rooms shared with boneguards; the Sunken Way is the plainest room; the lord's yard
(f) wears a heavy flint back wall over his module's own art; hub name on the map is now "Lych Row".

**The Drowned Wharf (done, `src/areas/wharf.js`, plan `layWharf`).** Laid out whole by hand (21 rooms). In by the low
road to the Fish Quay (hub, 2), the crane loft (5) over it to the Chainmarket's low gate and the quay's wayring. The road
to the lord: east over the Barge Basin (6: deep water crossed on moored barges and two dolphins), the Water-Gate Tower
(8) at its middle floor, down its stair to the Drowned Row (9, a vigil on its deck), the well at the Row's west end down
to the Sluice Stair (3, font i beside it), east to the lord's silt (d). Optional: the Net Lofts (7, snuff) over the
basin; under the quay its piles (a, font g) and the Silt Sump (b); the Row's sunk west end and the font's shelf in the
sump are only ever dropped to (signed), so the under-route returns to the hub and never reaches the lord. Short way
back: the lord's strongroom opens on the far wayring (h), whose ladder climbs to the sluice culvert (c) and the tower's
foot; a leaf of the sluice bars the culvert until `ph_sluice`. The two critics: REVISE, REVISE, both APPROVE in round 3.
`check_phobos` 0, `check_castle` 0; every room shot desktop, two on a phone, `no console errors`. New: a scenario may
carry `zone: [x0, y0, x1, y1]` (tiles) and is then sprung only inside it (`src/scenario.js`).
*Left, honestly:* nobody played it through with the pad (shots, checkers, telemetry only; the last small fixes after
round 3 were checked by the checkers and shots, not by the critics). The Row's scenario is a vigil, not the ambush first
built, because a foe knocked into a reach could have held an ambush's doors shut; a fall to the sunk end mid-vigil waits
out the bell behind a locked door. One thread only leads to the lord (6, 8, 9, 3). No font east of the basin before the
vigil: dying in the Row is about a minute's walk back from font g. The tower's climb (rows 45 to 27) is still a ladder
of chained shelves, and its stair passes close under the row-48 catwalk (his head crosses the grating). The piles'
fendered piers read as walls at the play camera though he walks past them. The Net Lofts' west half is flat; the Silt
Sump is three cells of flat silt with no waded pool (the checker cannot model wading). The tower-foot guard defends
only the barred culvert. The frost-mage on the tower gallery idled 52% in telemetry. The lord's stagings stood 6 and 9
rows up, out of a 4-row jump: crate steps were added in the arena's dressing, his module was not touched.

**The Tanners' Steps (done, `src/areas/tanners.js`, plan `layTanners`).** Laid out whole by hand (22 rooms). In from
the Wharf's lock (its wayring west of the gatehouse) to Skein Lane (hub, 2), the head of the hill. Under its west hatch
the Great Steps (4, 2x2: two flights down the hillside, the tanners' store under the middle terrace); under its east
hatch the drying lofts (5, snuff), which open on the Steps' head and, by a flap, on the room before the Dukes' gate
(3, wayring h). The road to the lord: down the Steps, west along the Dye Culvert (6: waded channels, the outfall
housing, font g at its end), then either the middle flap onto the dyers' cellar's skein rack or the far flap into the
Woad Pits (9: deep liquor crossed on chained lids) and in by the cellar's door; the cellar (a, ambush), the Watch's
guard room (b, quiet, font i), the Dye Works yard (d). Optional: the bark mill (7) and lime yard (8) over the culvert,
a loop by two ladders; the pits' long west pit. Way on: the strongroom opens on the Watch's back stair (c), up behind
a grille (`ph_quiet`) to the flap by the Dukes' gate. The two critics: REVISE, REVISE, both APPROVE in round 3.
`check_phobos` 0, `check_castle` 0; every room shot desktop, three on a phone, `no console errors`. The hub names on
the map are now "Skein Lane" and (Wharf) "The Fish Quay".
*Left, honestly:* nobody played it through with the pad (shots, checkers, one telemetry run; the small fixes after
round 3 were not seen by the critics). The pits' liquor is drawn as water (the only liquid there is), so they are woad
pits; their long west pit asks 5-tile leaps with a 2-row rise, tight and unplayed. The lime yard is flat and its kiln
is only a backdrop (a painted stair and stage with no collision, dimmed); the culvert's kiln and mill backdrops also
paint stairs beside real ladders. The back stair (c) is one long flight in a 1x2 shaft. The mill has no window on the
Steps. On the short road no font lies between the Wharf and font i (font g is at the culvert's far end); both
wayrings are at the head of the hill. The cellar's resident witch stands 6 tiles from secret k's door. On a phone the
flask and cast keys cover him as he comes in by an east door (system-wide). A watchman's cry can call a redspear in.

**Areas to build next, in play order, libraries finished:** Mages' Rise,
Dukes' Row, Castle Approach; then the castle's aqueduct, ossuary, armoury, conservatory, menagerie, mirrors, foundry,
oubliette, keep. NOT observatory, ramparts, clock, spire (libraries unfinished).

### Words on the screen, pickup cards, the draught in play · 18 December 2026
- A reading face (`read` in `src/font.js`: mixed case, with `sentence()` / `titled()` to set the game's capital strings);
  signs and warnings are slips hung in the world over the thing read; pickups go through `found()` onto a card (kind,
  name, three facts weighed against the weapon in hand, where to equip it); item stories, shop talk, balloons, relic
  sub lines and scenario objectives are in the reading face.
- A draught is drunk in play (`quaff()`: Q / R / H, the left bumper, the flask key over CAST), no longer from the book.
  The left bumper used to be a second dodge: dodge is now B / Circle and the left trigger only.
- Two critic rounds, both approved. Left over for a later pass: the townsfolk balloon and the `↑ TRADE` / `↑ OPEN`
  prompt are still square boxes (make them the slip's family, with a speaker's name); segment ticks through the green
  owed-life segment; the touch stick still covers Straker at a room's left edge (older than this pass); relic text does
  not name the device's button; the warp chooser and the boss's life bar in `src/main.js` are still plain veils.

### Boss victory, the soul orb, relics and the city's machines · 18 December 2026

* *Victory cue.* Every boss room preloads `crowned_in_stone` (the `victory` track; `musicPreload`/`musicRelease` in
  `src/audio.js` keep it out of the cache eviction). At the kill the area music cuts and the cue starts at once; the
  area theme crossfades back in over its last seconds (`score()` in `src/main.js`).
* *The soul orb* (`src/soulorb.js`). It rises out of the dead boss, bursts (two rings, stars, sparks), then sinks to hover
  on the floor clear of the corpse. When he touches it the motes burst out, spiral and come back into him, and he gains
  one to three levels' worth of XP. The portcullis holds until then (`orbHolds()`, `updateBar` in `src/enemies.js`).
* *Relics he picks up* open a notice plate (`openGot`/`drawGot` in `src/ui.js`) that says what it is and does. ENTER,
  START or the touch button opens the book's new **Relics** page on it. The page is a grid of all 24 slots: city keys
  first, then the castle's relics; unfound ones are "?" sockets. It shows the description (`LOOK`), what the relic does,
  HOW (with the device's own keys) and where it was found (`src/relics.js`).
* *The winch and the sluice are machines now, not items* (`MECH` in `src/relics.js`, `updateMech`/`drawMech` in
  `src/enemies.js`, art `tools/art/packs/relics.mjs`, atlas `relics`).
  * He presses UP by the machine and hauls it two-handed (heavy_stand f2 to f3).
  * The winch takes three pumps of its lever, then its catch slams and the chain into the ceiling runs. It is drawn
    in layers (trestle, ratchet wheel, lever, pawl). Each pump turns the wheel and the pawl clicks over a tooth. When the
    catch trips, the pawl is thrown off and the wheel spins back as the chain runs out (`e.rot` in `src/enemies.js`).
  * The headstock takes three pulls of a sixth of a turn. A red spoke shows how far it has gone, and the threaded stem
    and its red collar climb out of the gearbox.
  * Then a plate says what it opened. UP by a done machine repeats that.
* *Critics, round 1 (the one round asked for):* both said REVISE. Their notes were applied without a second round, among
  them:
  * the order of the messages;
  * a local touch flash in place of the full-screen white;
  * rings and 2 px motes;
  * the machines redrawn (it was a ship's helm before) and given two hands;
  * the Relics grid;
  * 44 pt plate buttons on phones, with the touch pad and the area banner hidden under the plate;
  * the icons that failed at size.

### Castle wing art libraries · 18 December 2026

The Thorn Conservatory's library is done: 174 pieces, both critics approved in round 3 (`docs/CONSERVATORY_ART.md`).
The quality directive the wings are built to is `docs/briefs/env-art-directive.md`; `node tools/art/arealib/review.mjs`
renders a review pack (`pack <area> <dir>`: sheets, 5x5 tiling at 1x with greyscale, parallax pans, mocks, value checks).
The Ossuary (175 pieces, `docs/OSSUARY_ART.md`), the Menagerie (170, `docs/MENAGERIE_ART.md`), the Gallery of Mirrors (170, `docs/MIRRORS_ART.md`) and the Bell Foundry (172, `docs/FOUNDRY_ART.md`) are done too. Still to finish, in this order: observatory (part-built, unbaked), then
ramparts, clock, spire. Live state: `docs/briefs/area-art-status.md`.

### Foes that move and fight with real rigs · 16 December 2026

After the AI overhaul (PR #272): every walking kind (~200) got baked `jump` and `land`, the dead `climb` / `fall` / `brace`,
and new drawn fight moves (hop-thrust, guard-breaks, the great knight's breather, hop-back cast, lycan dash and rising claw,
wolf feint, hollow plate shoulder-check). Foes climb, jump gaps, drop and use one-way floors to reach him
(`tools/check_foe_nav.mjs`: 13 of 210 kinds stop on some course, all by design). Critics, round 2: veteran APPROVE,
designer REVISE. Their notes were applied except: clumping is still ~10-20% in woods_0 and ossuary_3m (target < 5%; a
waiting ring for foes without a turn was tried and made it worse); the dead's damage was left (the 25% cap fired because a
fresh level-1 save was set in an ossuary room). Long robes still reach the floor in their air frames. The saw cart barely
changes shape when it jumps. Telemetry varies a lot from run to run: compare several runs, never one.

### Level art to the environmental directive · 15-16 December 2026

The owner's brief for this pass was a 2D environmental art directive: paint in passes (silhouette, structure, light,
material, age, detail); seamless fills with variants and overlays against repetition; platforms whose walking surface
is their collision; one light logic per area; check at 1x and 4x, tiled, and beside Straker; and two concurrent critics
(an art director and an environmental technical artist), up to three rounds, kept alive between rounds. Done, in play
order:

- **The Gallowswood** (all its art made again from nothing in December 2026; the painters of #247 and the pass after it are
  gone, in git's history only). `tools/art/woods.mjs` puts the atlases together: `tiles_woods` (what every stretch
  shares), `tiles_woods1..6` (a stretch's own), `tiles_woodsc` (the crypt and the setts). The painters: `woods_forge.mjs`
  (limbs and roots along a line, stone, leaves in sprays, light), `woods_species.mjs` (ten kinds of tree) and
  `woods_grove.mjs` (each stretch's boles, limbs, crowns, canopy), `woods_soil.mjs` (fills of 512 px, turfs, cut faces,
  the sod over a brow, the inner corner `nook`), `woods_lay.mjs` (what lies and grows on the ground, stones, banks),
  `woods_built.mjs` and `woods_works.mjs` (carpentry, buildings, statues), `woods_water.mjs`, `woods_air.mjs`,
  `woods_vista.mjs` (every parallax layer, the near strip). Bake with `node tools/bake_woods.mjs tiles|sky`.
  How it is laid: a tree is a foot, lengths of one bole, a crown, one knot, and no two near each other take the same
  (`far` in `k.tree`); a bough is a limb painted for the reach it has (`REACH`, the same table in `src/woods.js` and
  `woods_grove.mjs`); a tree at a lip sends a root over it (`lip`, `brow`); buried stones never repeat in a view (`pick`
  in `dress`); the near strip sinks out of his way while he is down on a river's bed (`r.wsunk`). The gibbet's man and
  its cages (`woods_bones.mjs`) are the first game's, pixel for pixel: the owner wants them so, never redraw them.
- **Bellmourn** (both critics APPROVED in round 3; the art director's one condition, no pool under the floor line, applied). New `tools/art/bm_mat.mjs`, the town's materials, on only while `paintTown` runs
  (`MODE.town`, so the props other areas borrow are untouched): modelled coursed and dressed stone (clustered steps,
  fresh blocks, worn corners, spalls; each stone's middle and colour kept in `MODE.cen`, so lamps light whole stones
  and nothing treats a painted-over pixel as stone), limewash modelled panel by panel (`panels()`: recess, relime,
  splash only on the lowest storey, soot indoors via `P.indoor`/`P.soot`, tannin, flakes, cracks), setts over a bedding
  course and packed made ground, slates and clay tiles, rain streaks, weathering where the building makes it
  (`weather()`), rising damp. Three light keys in `bm_kit.mjs`: the moon (`moonRim`, `castShade` queued and laid off
  the decks, reveals), lamps (`ENV.lampstone`; pools judged per stone, warm and capped) and fire (`ENV.firestone`,
  `ENV.fireplaster`; stone by a fire stays stone). New ramps in palette.mjs (lampstone, firestone, fireplaster, and the
  half-step limewash limeH, creamH); `node tools/check_town_palette.mjs` proves every baked town pixel (strips, sky,
  light-atlas frames) is on the palette. The gate's perspective curtain is gone (a far tower and a stepped ruin; the
  drum tower rebuilt round). `tools/bake.mjs` now deletes a strip's file when the strip comes out empty.
  The town paints in about 0.9 s (0.3 s before); strip sizes, so GPU memory, unchanged.
- **Bellmourn's leftovers** (the pass after, from main 3185f66). The props' stone: the well's drum laid by the angle
  round it and registered as stone (`markStone()` in bm_mat.mjs, so lamps light whole stones of it); the Heartfont's
  plinth and steps (each tread's nosing lit its whole length), its stele (coursed), and the Wayring's dais and kerbs
  in town use `blockT()` in shrines.mjs (only the gates atlas frames `save_town` and `warp_town_*` change; the
  castle's are byte-identical); the bell monument's steps dressed and its cap in three stones. `ENV.lampstone`
  re-picked toward amber. The window spill is the sill and three rows under it (`spill()`), no stamp down the wall.
  The fire's heart takes the fire ramp on stone, so the lodge's arch ring reads orange-gold, and the arc under its
  mantel is gone. The ashlar's stepped blocks cut to about one in twenty (the cathedral's tower face). Clay is laid as
  pantiles (`pantiles()`: an S across each tile, the rolls lined up as ribs, a shadow under each course, the upper
  courses lightening tile by tile), not as slates in clay colours. The made ground's stones take heights of their own,
  so no bed line runs on. The gate's far tower has quoins, a string course and a second loop. The lodge stair is worn
  by hands and feet (the rail polished at its head and foot, the newels' knobs, the treads' middles). Collision: the
  market cart's bed is exactly its platform (no goods above it, two lengths of cloth folded over its side: `cart()`
  `o.flat`, `o.drape`), the straw lies in the floor's top rows, the smithy's log pile tops out on its platform's line;
  every platform's and the street's top row is on its line in all six rooms (the cart's wheel and shaft and the bales
  stand on the street). Both critics APPROVED in the first round; their notes were applied. Left: the forge does not
  light the smith's sprite (runtime, not level art); the lamp pools on the inn's upper limewash read as soft
  half-discs at 1x, and the one on the pale gatehouse pier by the lamp (inC) as a hard-edged half-disc (light it stone
  by stone); `weather()` and the streaks judge bare stone when called, so a room that paints over a wall after them
  should move them into `finish()`.
- **The Tolling Bell's great chamber** (`bellmourn_lodge`, 16 December; the owner: "I like the layout with the stairs,
  but I don't like all the barn crap. This is a sophisticated man.", then "re-do the entire room" to the environmental
  art directive). The grid is untouched (gallery, stair, hearth, door). `paintLodge` sets out a gothic gentleman's
  chamber from `tools/art/bm_chamber.mjs`: wall posts and arch braces (pierced spandrels) divide the wall into bays;
  crimson damask (a lozenge medallion cut to each bay, a braid at head and foot) over a carved lozenge band, fielded
  panels and a linenfold dado in bog oak (the bark ramp, so warm-oak furniture stands off it); two windows in dressed
  stone with intersecting tracery, both masks over one town picture (`townView`: the moon, the cathedral's scaffolded
  tower, the houses across the street); a warm stone chimney breast to the ceiling and a chimneypiece at his scale
  (`HEARTH`: 54 x 40 under a depressed arch, the bell on its keystone; `src/hearths.js` lodge fire lowered to match;
  the fender and firedogs are on the tiles layer so the fire burns behind them); a tester bed; arched bookcases with a
  reading man's things; a brass corona, sconces and mantel candlesticks (baked flames: `P.lights`); a writing table,
  a longcase clock, a globe, his trunks, his hat and sword by the door;
  Castle Velscour in oils, his forebear over the mantel, the chart of the Long Road. Light: `lampPool` is the one
  rule for every candle (a cut octagon and a small heart; on the damask judged by the quarter lozenge of the weave);
  cold moon bars fall from each window light; shade is laid in hard bands and follows the braces under the cornice.
  The map on the stair wall is a chart of the Long Road on vellum between two rollers (`roadMap`: Bellmourn, the
  Gallowswood, Phobos, Castle Velscour ringed in red). The longcase clock has a glazed door; its pendulum is the
  game's (`drawPendulum` in src/hearths.js, called from src/main.js after the candle pools; geometry in
  `LODGE_CLOCK`, src/town.js, which src/hearths.js must not import: the town's import graph is circular with it).
  Three breakable candles on the ground floor and one by the bed (src/town.js). **Both critics (art director,
  environmental technical artist) APPROVED in round 2 of 3**; their optional notes were applied unreviewed. Left: on a
  phone the D-pad covers the hearth's west jamb (a HUD matter); the damask's light still shows a 6 px tooth along
  the weave; the room's title is still "The Tolling Bell" (it reads as the inn's best chamber).

### The world directive pass · 15 December 2026 (branch `claude/friendly-einstein-ntzuos`)

The owner's new standing brief for level work is **`docs/WORLD_DIRECTIVE.md`** (one interconnected place, architecture as
traversal, loops and short ways back, doors at height, measured movement, two concurrent critics, three rounds). It sits
over `docs/LEVEL_DESIGN.md`. The owner's order was: a once-over of the areas already rebuilt by hand, then a full
overhaul, in play order, of the rest; **stop at the first area without a revised Claude art library (the Bone Yards)**.
Done this session, in play order: the Gallowswood (once-over), the Barbican, the Chainmarket, the Cinder Quarter, the
Rookeries. **Not started: Barracks Ward (it has its library: it is next), then the Bone Yards wait for art.** The castle's
hand-built areas (Cloister, Undercroft, Chapel, Long Library, Laboratory) have NOT had their directive once-over yet.

What a later session needs to know:

- **Tools.** `node tools/areamap.mjs <area | room,room> <dir> [scale]` writes every room's overview and `_map.png`, the
  rooms stitched where they stand on the map (run it AFTER the last code change: a stale map misled both critics once).
  The critics' shared brief is in `docs/WORLD_DIRECTIVE.md`; each is a `general-purpose` subagent given the map, every
  overview, play shots and the links list, and answers `VERDICT` plus numbered items. Keep one pair per area and send
  rounds 2 and 3 to the same agents.
- **The plan can be changed by hand** (`src/areas/index.js`): `PLANS[area]({ relink, join })` runs once the city has grown
  (`relink(a, b, { fa, fb, hx })`: a door's floor row on each side, a hatch's column; `join(a, ax, ay, b, bx, by, o)`: a
  new way between touching rooms, `o.drop` a way only fallen through, `o.apartA/B` a way into a part of a room not joined
  to the rest, `o.more` a second way between the same cells). `SIDES[area]` pins a designed district's save, warp and
  secret rooms to cells. `HANDS[area]` lays a district's whole plan by hand instead of growing it (the Rookeries).
  `tools/check_phobos.mjs` knows `drop`, `apart` and an entity marked `far` (a perch for a later ability).
- **A real bug fixed: Phobos differed between node and the browser.** Its side rooms were placed through a sort with a
  random comparator; the checker walked a city nobody played, and overviews showed doors on the wrong walls. It is the
  seeded shuffle now (`shuffled` in `src/castle.js`): **the side rooms of the districts not yet designed moved** (old
  saves standing in one fall back to the room's door). `src/arms.js` still has two such sorts (weapon specials): the
  same class of bug, not touched.
- **Key-gated short ways back** use the lords' own keys as `phobos` bars inside a room: the Chainmarket's hoist well
  (arcade, two vaults, the Duke's gate) behind a curfew grille; the Cinder's strongroom into the coal loft behind a
  cellar grille. Generated rooms entered by a door above their floor get a landing and stair (`steps` in cinder.js).
- **Rules the critics enforced** (apply before review): no chimney of hatches in one column; every climb in 3-row steps;
  he needs 4 clear rows to stand or walk (a slab's underside 5 rows over a floor); no hatch under a stair flight; no foe
  within 8 tiles of a door, a hatch or a ladder foot; props that read as ground are dimmed to 0.4 or more; do not repeat
  "one flight to a slab with a three-rung ladder" (it stands in barbican 5, 6, 9, b and chainmarket 6, 7: add no more);
  neighbouring rooms' door rows should meet.

Per area (verdicts and what is left):

- **The Gallowswood** (one round, both REVISE, fixes applied, not re-reviewed: a once-over). A high road through the
  crowns of the Barrows over the ford; climbs in threes; the Sallowrun's stones varied; rewards at the head of every
  climb; the Heartfont in a dell (and since 29 December 2026 a second at the broken bridge, `woods_5`) and the Wayring on a knoll; an ambush at the last toll bar. Left: the mill at woods_5 is
  still backdrop (ledges on its broken wall); woods_7 is one flat screen; the sett and the crypt are one flat box each;
  Bellmourn's roofs could join into one run; woods_4 and woods_8 share a silhouette.
- **The Barbican** (three rounds, both APPROVE). Left: `barbican_d` to `cinder_2` back way and `chainmarket_g` to the
  gatehouse hatch (check the seals first); barbican_i's gaol shaft is seven staggered planks; the h to i hatch lets Mist
  alone take both prizes (intended, confirm); the sally arch behind the postern pit is an arch on a wall; door rows that
  do not meet their neighbour (6/3, 4/9, 4/g).
- **The Chainmarket** (three rounds, both APPROVE). Left: g, i, j are thin; 8 and the hoist well are both timber tiers;
  door rows that do not meet (2/6 upper, 3/barracks_1, 7/j): give the Barracks gatehouse a landing when it is built.
- **The Cinder Quarter** (three rounds, both APPROVE). Left: the hub's two ways up arrive within 15 tiles of each other
  in cinder_a (moving the hatch means rebuilding the chandlery stair); cinder_b is a flat floor with one block, cinder_a
  one bank and one foe (hang a second level on the pithead frame and the flue hood); cinder_n's shelf floats nine rows
  up unsupported (it is the generator's `high` secret); cinder_6's ridge could take an upper line over the sheds; three
  lock-in scenarios on one spine (8, e, 6); cinder_4 is two screens of empty vault; cinder_g's furnace mouth sits inside
  the bank; the yard's floor x1-20 is bare. **Keep true: nothing that reads as a way up under x18-23 in cinder_7** (the
  slide secret drops in there), nor under any `drop` link.
- **The Rookeries** (`src/areas/rookeries.js`; its whole plan is laid by hand in `layRookeries`; three rounds, both
  APPROVE). The Washing Galleries (hub, roofs), the Well Court (2 x 2: two tenements round a light-well; vigil), the
  Rope Walks (ambush) over Mud Lane (snuff) joined by a stair tower and two hatches, the Dovecote Tower (1 x 3: lofts,
  doors at lane, roofs and ridge), the Roof King on the ridge with a drop from his strongroom to the Low Road Gate,
  the Pigeon Lofts, two cellars (a font; a hide he can win at once), three hides and a perch for later abilities. The
  bruiser debuts alone in the court. Left: open sky is painted under the gatehouse, font and arena (rope walks x40-158,
  lofts x1-79: only the spans under the hub and the strongroom are capped); the hub's rope ladder and the court's door
  arrive on the same landing of the rope walks; the rope walks' third yard repeats the second; the tower's roofs floor
  (row 37) is a corridor between two facing doors, its west half-floor and loft 28 are empty; cellars d, f, h share one
  template and c's arch is a walk-through dip; the vigil has no point in the attic (add `P(8,23)`); the court's top
  chest stands 2 tiles from a stair head; the lofts have no upper line but the gantry. The watchman at the Low Road Gate
  calls a second by his cry: that is his kind's own behaviour, not a second fixed place. Nobody has played it by hand.

- **Barracks Ward** (`src/areas/barracks.js`; its whole plan is laid by hand in `layBarracks`; merged after the pass
  above, on its own branch `claude/barracks-ward-*` because the first branch had merged; world critic APPROVE in round 2,
  gameplay critic APPROVE in round 3 with one last line applied). The Drill Yard (hub; ambush; the first Iron Ward
  swordsman), the Long Barrack Room and the Mess Hall (the first standard-bearer) over it, the Curtain Walk (vigil) and
  the Bell Tower up to the Charnel Postern, the Stables (the first Iron Ward halberd) to the Parade Gate, the General's
  Stair to his door and the parade ground, the Quartermaster's Stores (snuff; the first knight-captain) and the Powder
  Cellar behind a grille Varkoth's seal opens. Four loops and the post-seal return. The Chainmarket's tally gallery now
  comes in on a landing of the curfew gatehouse (row 11 both sides). Left: the bell tower's door to secret l is at row
  17 on the tower's side and row 23 inside l; the gatehouse's 21-row ladder stands free in the roadway (a pier or frame
  behind it); the mess hall has one foe and an empty east half; the tower's lower east chamber is bare but for a chest;
  the stable bays' painted ladders look climbable; the masons' scaffold on the Curtain Walk leads to nothing; the yard's
  west 40 tiles are flat; a guardroom on free cell (-11,2) would close an eastern loop; secret m hangs over the Curtain
  Walk's open sky; the hanged man is not placed here (he needs a low ceiling). Nobody has played it by hand.
- **Next: the Bone Yards have no revised Claude art library; the owner said to stop there.** After that order is
  lifted: the six remaining Phobos districts need libraries first; the castle's five hand-built areas need their
  directive once-over.

### Straker's overhaul · 15 December 2026 (branch `claude/nifty-thompson-6fesvn`)

The hero was repainted, re-keyed and his controller tightened. Both of this task's critics approved (the animation critic
in its second round, the art critic in its third and last). What a later session needs to know:

- **The figure.** Still 64 px (a doorway clears exactly that) and the original head. A pixel went from the trunk to the
  legs; poses are still keyed in the old numbers (`HIP_K` in `tools/art/hero.mjs`). The coat is longer, open below the
  belt and flared; per-pose fields `cwid`, `clen`, `panFA` gather, stretch and steer its three skirts (fall, dive,
  backdash use them). The scabbard lies along the back skirt in every pose.
- **Animations.** New: `slide`, `dive`, `grapple` (its `hf` is the hand on the briar), `castCrouch`, `castAir`, `castRun`
  (the run cycle with the casting arms; the game lays a cast over whatever his legs do: `p.over` in `src/player.js`).
  Re-keyed in code: heavy, thrust, stab, whip (eight frames, a `streak` frame at the snap), throw, shoot, bow (`bowFar`: the
  bow in the lead hand). **Slash and crush are still the owner's animator saves** (`tools/art/hero_poses.mjs`), untouched.
- **Smears and boxes.** A blow lands only where its smear is whole. Heads keep clear of the floor (`floorPad`, and `wh`:
  the angles great axes and great hammers are held at). Shots leave at the height of the hand (`src/magic.js` `loose`),
  about 6 px higher than before when standing.
- **Controller** (`src/player.js`, numbers at its head): air drag 0.88, a 5-tick pivot with no step back, backdash out of
  a delivered ground blow, crouch / jump / strike out of the backdash from tick 12, cooldown 18, six-tick buffers for
  strike / dodge / cast, a hit under 22% of his life only staggers him, a pit sets him back on his feet, the Spire Leap
  is DOWN then UP with the jump, cancel windows heavy 26 / thrust 16 / whip 15. Camera: a 20 px deadzone before the
  look-ahead flips, and a crouch held 24 ticks eases the view 56 px down (`src/world.js`).
- **The foes keep their old swings**: `tools/art/humanoid_anims.json` is a snapshot of his attack keys from before this
  work, read by `tools/art/humanoid.mjs`. Hand them his new ones only with a review of every pack that borrows them.
- **Checking him**: `node tools/hero_sheets.mjs <out> [<checkout of an older revision>]`.

Open, from the critics' last notes (none blocks):
- The scarf's tails are as thick as his forearm and 40 px long (both critics); on the backdash they cross his chest and
  on the slide they lie behind him like a third leg. Width and length are the owner's design and were left alone.
- Slash and crush (the owner's keys): crush in the air still strikes on f5-f6 while the mace is lifting; slash crouched
  and in the air have a third hit frame the standing one lacks.
- The crouch's hurt box is 34 px under a 44 px figure (his head is outside it); kept because rooms are built round it.
- The dive's coat is mostly the two darkest tones (it is carried by its gold tip on a dark wall); the crouch's pooled hem
  ends in a square gold bar; two plunge afterimages still overlap into one cloud; the shooting trunk is three-quarter,
  not full profile; on the heavy blow the point stops a few pixels over the stone (angles are quantised).
- Not tried on a physical gamepad (it feeds the same actions as keys and touch).

### Gallowswood enemy art · 14 December 2026

[Enemy art handoff for Claude Fable and Opus](ENEMY_ART_HANDOFF.md) records the 20 kind IDs in route order, the eight excluded studies, painter locations, critique history and a reproducible regression command. The new drawings use existing pose tracks and combat events. Review a family at its packed origin after polish. Check the shared boss painter before committing. Both critics approved on pass three. The comparison reel uses baked clips, with live room testing still outstanding.

### 0.A The level rebuild, area by area (14 December 2026): engine in, the Marble Cloister done

The owner's order: the areas were "a couple of platforms and a ladder of staggered ledges"; rebuild each area that has a
finished Claude art library by hand, in the order he meets them, two critics (a 30-year pixel-art veteran, a young
hit-making designer), at most two rounds, then a PR and a merge, then the next. **Rules: `docs/LEVEL_DESIGN.md`.**

* **Engine (all areas).** Foes stand in fixed places (`makeSlots` / `updateSlots` in `src/enemies.js`): held still off
  screen (`sleeping` in `src/world.js`), back only on re-entry or after 30 s with their place off screen; zones still say
  what lives where, a designed room names each place (`K.foe`). Scenarios (`src/scenario.js`): `ambush`, `vigil`,
  `snuff`; first visit and 1 in 15 after; doors and hatches lock and glow red; a notice (`G.note`) says what to do.
  Generated rooms get a seeded ambush about one in seven (not yet played area by area).
* **Designed rooms.** `src/areas/index.js` registers an area's builder; `src/areakit.js` has `kit(r)` (the layout
  tools), `composeKit` (paints a room from `assets/<area>/` pieces, loaded as rooms want them) and `drawKitSky` (the
  parallax). `cutLinks` in `src/castle.js` cuts the plan's doorways and hatches. Open stairs are slope tiles with
  nothing under them. `node tools/overview.mjs <room> <out.png>` shows a whole room with its foes' places.
* **The Marble Cloister** (`src/areas/cloister.js`): 17 rooms by hand, the font / wayring / relic / secret rooms and the
  Warden's arena re-skinned (`DRESS`). Scenarios: the Great Garth (ambush), the Tomb Walk (ward of candles), the
  Chapter House (vigil), the Sunken Garden (the Walking Yew, before the Slide).
* **Critics.** Round 1: both REVISE. Round 2 (the last allowed): the designer APPROVED; the veteran asked for two more
  fixes (one moon to a room, a leftover slab in the Well Shaft), both made after his review and not re-reviewed.
* **Left for a later pass (the critics' next-iteration notes):** the Warden's arena galleries are a mirrored four-step
  pair a side (two long galleries each would fight better; it is the boss module's own `arena`); the Long Gallery's
  niche strip repeats about fifty statues and its colossus is cut by the balcony; the chairs on the Chapter House tiers
  and its bracket pair; the font, wayring, relic and secret rooms are bare beyond their shrine; the turret winders are
  one stamp in seven rooms (break one or two); three stair shafts (6, e, f) and bats in five rooms; crows stand on the
  Leads' landings; the Garth's chest bough wants a limb under it; a bigger reward when a scenario repeats; the bone
  bowman's bow 4 to 6 px longer and clear of the ribs; the crow one step more rim. The Gardener's Store wants a loft.
  Nobody has played the area by hand: the scenarios' numbers (vigil 35 s, wave sizes, the Yew at 2.2x life) are untuned.
* **The Undercroft** (`src/areas/undercroft.js`, 14 December): 19 rooms by hand, the rest re-skinned; no sky, far vaults
  in parallax behind the Great Cellar. Scenarios: the Rat Run (three waves and the Rat King), the Great Cellar (vigil),
  the Long Cellar (black tapers), the Buttery (ambush). The last font stands in the Butcher's Walk itself (the plan had
  no cell for a save room beside it); the Butcher's arena has one chain-hung gallery a side. Both critics APPROVED in
  round 2. Left for later: the turret winders read as drawer fronts and are one stamp in ten rooms; the shaft's cask ramp
  is a bare brick wedge; the Coal Hole and the gaol passage are plain; the Long Cellar's floor is flat for 60 tiles;
  switchback flights are nearly the area's only way up; the relic wants a plinth; back walls share the masonry's
  herringbone. Rat, mold, dusk bat and slime were redrawn (the slime's last two fade frames have no highlight).
* **Open stairs (all areas).** No button climbs a flight any more. `flightAt` (`src/rooms.js`) reads every open flight
  as a *bridge* (the only way between two places: walked onto by itself), a *ledge* (a way runs on under it, or its
  foot is by a door or a thing: walked under, jumped onto like a one-way platform; since 26 December 2026 DOWN + jump drops through no stair) or a
  *landing* (switchbacks: climbed from the foot; the flight he just came down, `p.cameDown`, is walked under to the
  next). `floorAt(.., noOver, skip, land)` in `src/world.js` and the grounded branch of `src/player.js` carry it out;
  the reach checkers walk a bridge the same way. Stairs built solid underneath are walked as before. On a stair he and
  the foes glide along the ramp and settle onto the tread when they stop.
* **The plan is now the same on every engine.** `castle.js` shuffled its font, wayring and secret rooms with a
  random-comparator sort, which node and each browser order differently: the checker had been walking a castle nobody
  played. It is a seeded shuffle now, so **those small rooms moved** (old saves standing in one fall back to the room's
  door). The checker also walks to every chest, relic and shrine of a designed room.
* **The Gallowswood pass (14 December, owner's order; both critics judged its six points fixed).** Werewolves: the
  breeches tabs, cord and the whelp's ochre patches are gone, muzzles longer. Ghouls are three builds (squat mire ghoul
  in mud grey-brown, stooped lank ghast, low root-gnawer). Rogues' faces and weapons read; the grindylow is a teal water
  thing; the Gallowshade a grey hanged man. Trees stand whole on their ground (narrow and sloping root flares: `tkB3`,
  `alderF`, `roots` ext/fall in `src/woods.js`); bank roots are one picture a face; the fallen oak has an upturned root
  plate. **The Grey Ford (woods_9) is one river**: shallows, a dry bar at each lip, one channel whose bed shelves down,
  crossed by the landing-stage stub, the raft and a fallen pine. Left for later: the shelf cannot be seen under the water
  (lighten the first bed rows); the root plate wants earth between its roots; the bank roots are one tuft at one size;
  the moon differs in size from room to room; woods_8's rock faces read as stacked blocks; the sett's root curtain.
* **Water (all areas).** Deep water takes him only once he is in over the waist (28 px); from the knee it slows him
  hard and says the bed is shelving away; a ford's shallows barely slow him; the view goes back with him on a reset.
* **Footing (all foes).** `F.step` in `src/foes.js` is the one step every family takes (`F.walk` and each family's
  `stepBy` call it): a kerb or single step is walked up, a bank of two rows walked down, wide bodies tested at their
  middle. The risen dead's `canStep` / `moveZ` in `src/enemies.js` follow the same numbers.
* **The Royal Chapel** (`src/areas/chapel.js`, 14 December): 21 rooms by hand, the rest re-skinned. The Nave is 3 x 2
  (a gallery over each end, flights to a rood loft, the high altar, a rose window; the vigil "the Mass of the Dead");
  the Leads are under the sky; the Charnel Shaft is ossuary shelves and drops, the Clerestory Turret an open newel stair.
  Scenarios: the Nave (vigil), the Ossuary Chantry (ambush), the Abbess's Crypt (taper ward), the Leads (gargoyles).
  The last font stands in the Abbess's Walk; her arena has one tribune gallery a side. **No gold on the walking row**:
  floors are grey marble or flags, and `K.tone(dim, tones, true)` gives an area plain stone treads and a pale arris in
  place of the tileset's brass nosing and fillet. Both critics APPROVED in round 2. Left for later: the tumbling-block
  floor is loud (keep it for the Nave and the boss, or calm it); the top of the Abbess's arena and of her crypt is bare;
  tomb bays and the gargoyle parapet repeat; the vice turret is one stamp in ten rooms; the relic wants a plinth; the
  Leads' two ridges are twins. Winding sheet, cultist, chorister and portrait were redrawn to the critics' notes.
* **The Long Library** (`src/areas/stacks.js`, 14 December): 17 rooms by hand, the rest re-skinned. Its masonry is
  shelved spines (he stands on bookcases); upper floors are iron gallery decks; every stair-well is an open iron cage
  (`spiral()`: rods drawn with `K.pole(x, y0, y1, tones)`), the Iron Spiral hub one cage two storeys tall. Set pieces:
  the Catalogue Hall, the Great Reading Room (staggered hung lamp beams; vigil), the Index (ambush), the Celestial Stacks
  (the orrery's arms and rings; the Reading Glass's wardens), the Iron Tiers (four decks, four ways up), the Long Stacks
  (night-lamp ward). A font stands on the Catalogue Hall's west gallery and another in the Archivist's Stair; his arena
  has two hung shelves at two heights. Both critics APPROVED in round 2. Left for later: three portrait faces repeat;
  hung ledges in the Iron Tiers, the boss hall and the orrery's arms want visible brackets or arms; the hub's winders
  still read as rungs (curve the treads); the seal vestibule is two screens for one seal; rooms 20 and 25 share a
  skeleton. Chair, phantom scribe, lamplighter and folio were redrawn (viewed as first frames only).
* **The Alchemist's Laboratory** (`src/areas/lab.js`): 19 designed rooms; ways up are oven banks (`ovens`), loft ladders (`hatch`), open flights and chained pans (`hung`); vigil in the Great Work (2g), ambush in the Vat Hall (2h), snuff in the glass shop (2m); each foe debuts alone (gremlin 2c, jelly 2d, alchemist 2e, imp 2f, coil 2l, retort imp 2n, bubbler 2o, golem 2r). Both critics approved in round 2. Left over: the designer critic wants a moving lift (no engine for it; the owner's call); the gallery's splat tile was swapped for lead sheet unreviewed. Nobody has played it by hand.
* **The Barbican of Phobos** (`src/areas/barbican.js`; `buildPhobos` in `src/phobos.js` hands a district to `DESIGNED[area](r, buildInside)` when one exists): the yard under the night sky, the gate tower (passage 5, guardroom 8, murder room 7, winch loft 6, wall-walk 3 with a font before the Capstan Bull), the sally stair (b, cistern a, postern 9 and 4), the toll house 2. Ambush in the yard, vigil in the toll house, snuff in the cistern. Roofed rooms use `back()` (stone over a far strip's sky). The way into a hatch must stand under the hatch opening (`head`), every step 3 rows. The Bull lays its own galleries; the arena is only dressed. Both critics approved in round 2. Left over: the low boss galleries' brackets hang near head height; the toll house's tally wall repeats; nobody has played it by hand.
* **The Chainmarket** (`src/areas/chainmarket.js`): the square (ambush "The Curfew Bell"), the bell tower (d bell house, c ringers' gallery, b clock weights, a belfry, 5 roofs to the Cinder gate), 6 arcade, 3 weigh house, 9 counting house (snuff), 8 strongroom (vigil), 7 tally cellar, 4 the Duke's gate (quiet). Debuts: bravo 6, blinker 3, roof-runner c. The Chain Duke's arena is his own; its decks are only chained and dressed. Both critics approved in round 2; their last notes (iron uneven clock weights, 3 px chains, gatehouse mid-wall dressing) were applied unreviewed. Nobody has played it by hand. A district must not reuse another district's room forms line for line (the designer critic's first note here).
* **The Cinder Quarter** (`src/areas/cinder.js`): the ash yard round the gutted chandlery (hub; its iron stair up the shell to the pithead), Stove Lane west to east (a pithead, 9 smithy, 8 casting floor with a vigil, 7 quench house, 5 stack foot), the Great Stack climbed through g furnace room, f skip shaft (chain ladder), e gutted floors (snuff), d dampers, c coal loft, b flue bridge, out onto 6 the Slag Ridge (roofs street, ambush "The Pennyless"), down its trap to 3 the bridge foot (font; Bone Yards east) and the Burnt Chandler west. Debuts: burnt and ash-risen in the yard, pitch-thrower a, fire adept 8, roof-runner 5. Outdoor backdrops are the silhouette strips (`par_chimney_pots`, `par_smoke_plumes`, `par_pennyless_roofs`, `par_rail_trestle`); the strips with their own painted sky and moon double the moon. It passes `check_phobos` (0 failing) and the smoke runs have no console errors. **NOT REVIEWED BY THE CRITICS**: round 1 was cut off by a usage limit and the owner asked to wrap the area up as it stands.
* **NEXT TIME FABLE STARTS BUILDING LEVELS, COME BACK FIRST AND DO MORE CRITICAL REVIEWS** (the owner's order; the critics are described in `docs/CRITICS.md`). In this order: (1) the Cinder Quarter, two full rounds, fix and merge; (2) a second look at what went in unreviewed: the last notes on the Laboratory, the Barbican (low boss-gallery brackets at head height, the toll house's repeating tally wall) and the Chainmarket (iron clock weights, chain, gatehouse wall), and the Cloister and Gallowswood items listed above. Only then go on with the next area.
* **Next areas, in the order he meets them:** Rookeries, Barracks Ward, then the rest of Phobos (Bone Yards, Drowned Wharf, Tanners' Steps, Mages' Rise, Dukes' Row, the Castle Approach) where their art libraries exist; then the castle's Aqueduct, Armoury, Oubliette, Keep.

Updated 13 December 2026. This section is the running log for the expansion now being built by a team of agents.
If you are picking up from another account, everything you need is here, in `docs/briefs/`, and on the branches
listed below.

**Latest (13 December 2026): Bellmourn's people and town rebuilt, a new save point and warp, the foe rework begun.**
- **Villagers.** The twelve townsfolk and the smith stand on the hero's own skeleton now (`tools/art/folkrig.mjs`: `B0`,
  `solve`, `drawLeg`, `drawArm`, `drawTorso` + `planes`, `drawWrap`, `drawNeck`, `headSet`): his proportions, his
  three-quarter view, heads hand-pixelled on his 10 x 11 skull (`tools/art/folk_heads.mjs`). Costumes and clips are
  in `folk_people.mjs`, the smith in `folk_smith.mjs` / `folk_smith_clips.mjs` (his hand targets follow `SMITHY` in
  `src/town.js`; the anvil's face is 28 px up). Preview: `node tools/art/folk_preview.mjs out.png [who] [clip=...]`.
  The owner's brief stands over the critics on two points: Homunculus keeps his pink scarf, Jamie his hood and beard.
- **Town art.** All six rooms repainted at the hero's scale (doors 72 px, storeys 80 to 96): `tools/art/bellmourn.mjs`
  with the kit `bm_kit.mjs` and `bm_props.mjs`. Lamplight is warm and clipped to the plane it stands on (`glow` in
  the kit). Nothing shorter than a man is on the front layer.
- **The Heartfont and the Wayring** (`src/shrines.js`, art `tools/art/shrines.mjs`, in the `gates` atlas). The save
  point is a shard of blood-glass over a stone font: resting draws his blood into it and back (`G.rite`, saved at the
  flare). The warp is a rune-cut dais he stands ON (`daisLift` in the player's draw); it carries him in a column of
  cold light (`startWarp` / `arriveWarp`, `p.gone`). Castle rest and way rooms get an apse and a hung halo; Bellmourn
  has its own stele and way-stones; the woods and Phobos use the plain pieces. (All of this is history: the Wayring was made again on 22 December, the Heartfont on 24 December.)
- **Humanoid foes: begun, not done.** The owner wants every human-shaped foe redrawn on the hero's body and in his
  style, with weapon swings taken from his one-handed sword (`slash_*`) and mace (`crush_*`). The kit is ready:
  `tools/art/humanoid.mjs` `heroAnim(name)` hands his keyed frames to the folk rig (`heroIK`). The brief is
  `docs/briefs/humanoid-foes-rework.md`. Five agents were started, one per rig (`_phobos`, `_folk`, `_garrison` /
  knights, `_dead` + `zombie.mjs`, `_elements` bipeds), and all five stopped on the usage limit before changing
  anything: run them two at a time. Humanoid bosses and the castle's librarian (his head is too big) are not started.
- The owner's two critics now are a 30-year pixel-art and animation veteran and a young hit-making metroidvania
  designer; both must approve before a merge.

**Undercroft art added (14 December 2026): 10 backdrops, 10 props, 10 platforms.** Full manifest, file names, what each
is good for and how to wire the backdrops: **`docs/UNDERCROFT_ART.md`** (read it before building the area). Props and
ledge kinds are baked into the existing `deco_undercroft` and `tiles_undercroft` atlases and appear in generated
Undercroft rooms by themselves; the ten 640 x 360 backdrops are baked to `assets/backdrops/undercroft_*.png` and are
**not wired in yet**. The scene kit `tools/art/undercroft_kit.mjs` is reusable for other areas' backdrops.

### 0.00 Area art libraries (13 December 2026): Armoury, Keep, Oubliette: ALL THREE DONE AND APPROVED
Three areas have a 145-piece art library each (30 parallax strips, 30 seamless surfaces, 30 ledges, 30 large background objects, 50 scenery, 5 large
scenery showpieces; the owner first wrote 50 large by a typo and meant 5; the Armoury keeps the 50 it had) sized to Straker (64 px) and approved by
two critics for scale AND for "makes sense and looks real". **Nothing is wired into the game yet.** Start with:
* `docs/ARMOURY_ART.md`, `docs/KEEP_ART.md`, `docs/OUBLIETTE_ART.md` (what exists, how to use it, how to wire it, leftover critic notes) and the generated tables
  `docs/<AREA>_CATALOG.md`. Baked pieces: `assets/<area>/<group>/<key>.png` and `assets/<area>/manifest.json`.
* Tools (shared, `tools/art/arealib/`): `check.mjs <area> <group|all>` (seams, ramps, SCALE flags), `sheet.mjs <area> <group> <out>` (contact sheets with Straker
  at true size; `ZOOM=2 TAG=_2x`), `mock.mjs <area> <out> 1,2,3 | scenes` (rooms at game proportions; dark areas also as played), `bake.mjs <area>`, `catalog.mjs <area>`.
* Process: `docs/briefs/area-art-builders.md` (builder rules, scale table, pitfalls), `docs/briefs/area-art-critics.md` (the two critics' rubric and format),
  `docs/briefs/art-keep.md`, `docs/briefs/art-oubliette.md` (area briefs). A new area copies `tools/art/<area>/index.mjs` and follows them.
* LESSONS: ten agents at once, and even two or three, exhausted the usage window; run ONE or TWO at a time, write each part to disk as it works, commit often. A builder's
  "done" is not proof: have a critic look at the pictures (twice a fixer reported a fix that the critic found still wrong). Two writers on the same files clobber each other.
* The Armoury is the first of the three; the Keep and the Oubliette were drawn by a random draw over the game's areas.

### 0.000 Library pass 2 (13 December 2026): Cloister and Undercroft done; originality rule; larger counts
The owner found that ChatGPT's collections (`assets/collections/<area>/`, about 41 areas) are generator patterns shared across areas and recoloured (the same ashlar grid, brick,
cobbles, fish scales, planks, grilles). The remedy so far: **each area gets a hand-designed library**, judged by two critics for scale to Straker, makes sense and looks real, and
ORIGINALITY. Done and merged: Armoury, Keep, Oubliette (145 pieces each), **Cloister, Undercroft, Chapel, Stacks, Lab, Aqueduct (258 each, 260 for the Aqueduct) and Bellmourn (258)**. Docs: `docs/CLOISTER_ART.md`, `docs/UNDERCROFT_LIBRARY.md`, `docs/CHAPEL_ART.md`, `docs/STACKS_ART.md`, `docs/LAB_ART.md`, `docs/AQUEDUCT_ART.md`, `docs/BELLMOURN_ART.md`, catalogs `docs/*_CATALOG.md`.
* **New counts (owner's choice, erring on too many):** surfaces 36, parallax 36, ledges 40, background objects 30, scenery 80, large 12, extras 48 (24 decals, 12 trim, 6 columns, 6 light fixtures). The earlier three areas (145 each) need their extras and the larger counts in a later pass.
* **Surfaces may be 64, 128 or 256 square** (check.mjs allows up to 256); a 64 px tile makes stamps. **`docs/briefs/art-signatures.md`** lists each area's visual signature: update it for every new area and keep areas distinct.
* **Owner's order (14 December): work in the order the areas are MET IN THE GAME** (Bellmourn, the Gallowswood woods, the Phobos districts, then the castle areas by `k` in `src/castle.js`: ossuary k9, conservatory 11, menagerie 12, mirrors 13, foundry 14, clock 15, observatory 16, ramparts 17, spire 20); scale everything to Straker, houses and doors above all. Done in that order so far: Bellmourn, the Gallowswood woods, the Barbican, the Chainmarket, the Cinder Quarter, the Rookeries and the Barracks Ward (`docs/BELLMOURN_ART.md`, `docs/WOODS_ART.md`, `docs/BARBICAN_ART.md`, `docs/CHAINMARKET_ART.md`, `docs/CINDER_ART.md`, `docs/ROOKERIES_ART.md`, `docs/BARRACKS_ART.md`). **Baker note: it crops transparent rows, so wall pieces padded for height need an `anchor`; sheet.mjs/mock.mjs ignore it.** Next: the remaining Phobos districts ( rookeries, barracks, boneyards, wharf, tanners, magesrise, dukesrow, approach) (`src/phobos.js` DISTRICTS, `docs/briefs/phobos-city-districts-and-layout.md`), then ossuary. Remaining castle areas without a library: ossuary, conservatory, menagerie, mirrors, foundry, clock, observatory, ramparts, spire (then Phobos, the woods, Bellmourn, the road and hall). Per area: write `docs/briefs/art-<area>.md`, copy `tools/art/cloister/index.mjs` as the skeleton (stubs for the 7 groups + scenes), build with three or four builders, run both critics (briefs in `docs/briefs/`), fix, then docs + catalog. Two areas per PR.
* Process lessons: critics repeatedly caught generic grids, stamps, floating parts, mannequin statues, wine that reads as blood; builders over-report "fixed", so critics must open every sheet; reuse agents instead of spawning fresh ones; 3 to 4 agents at once is about the limit before the usage window trips.

### 0.0 The area-by-area rework (the owner's standing order, 13 December 2026)

Rework every area in the order the player meets it: design, textures, assets, foes. **Per area: one review by the two
critics, at most one round of fixes from it, then a PR to `main` and a merge, and on to the next area.** What the
critics still want after that round is written here, per area, for a later pass. The critics are a 30-year pixel-art
and animation veteran and a young hit-making metroidvania designer (run as review-only agents on screenshots and
contact sheets, asked for a `FIX NOW` list of at most eight items and a `NEXT ITERATION` list). Human-shaped foes go
onto the hero's body and swings as their area comes up (`docs/briefs/humanoid-foes-rework.md`). Run at most two
workers at a time: five at once exhausted the usage window before any of them had changed a file.

| # | Area | State |
|---|---|---|
| 1 | Bellmourn (town, villagers, save point, warp) | **Merged** (PR #38), both critics approved |
| 2 | The Gallowswood (16 rooms; rogues, ghouls, lycans, merfolk, the hanged shade) | **Merged** (PR #39), and its one fix round after it (both critics had said REVISE; their fix-now lists were done and not re-reviewed) |
| 3 | The Gate of Phobos and the eleven districts (foes: cutpurses, magi, city dead, soldiery, lords; 11 bosses) | Not started |
| 4 | The Vesper Road, the Grand Entrance (the three risen dead, the Sexton, the Gatewarden) | Not started |
| 5+ | The castle's eighteen areas, cloister to spire, with their foes and bosses; the library and its librarian | Not started |

#### The enemy rework, group by group (the owner's order of 13 December; it paused the area order above)

Every enemy model is being redrawn one group at a time: the two critics review, fixes follow until both approve or
three iterations have passed, then a PR and a merge, then the next group. The owner is shown before-and-after sheets.

| Group | State |
|---|---|
| 1. The Pack (`beasts`: 12 kinds on `tools/art/foes/_beast_quad.mjs`) and the werewolves (`lycans`: own rig `_lycan_rig.mjs`, heads `_lycan_heads.mjs`) | **Merged** (PR #43) at iteration 2: the young critic approved all fifteen, the veteran thirteen. Iteration 3 was started and stopped by the owner; see the notes below |
| First boss, out of turn: the Capstan Bull (`src/bosses/barbican.js`, `tools/art/bosses/barbican.mjs`) | **Both critics approved** after one fix round |
| Still to do | bats, insects, plants, slimes, bones, spectres, heads, gaol, mimics, knights, servants, constructs, casters, deep, drakes, demons, frost, sky, ghouls, rogues, merfolk, wisps, cutpurses, magi, citydead, soldiery, lords, the three risen dead, then the other bosses |

#### Next iteration: the Pack and the werewolves
- **The veteran's two open blockers (not fixed):** the Cave Bear's held attack tell (frames 2-3): its raised paws sit on
  the skull and read as ears; lift both forearms clear (wrists 6 px above the crown, 4-6 px forward of the brow), splay
  the near paw's claws, the far paw a step darker with a lit rim, a notch of background between paw and skull. The
  werewolves' low poses (crouch, land, the bite's lunge, the run; the whelp's idle, crouch, land, howl) look cut off
  flat at the ground line, and the Moonhowler's chain is cut: raise the root in those keys or fix the frame canvas, and
  prove it in play. Unmerged work on both may still sit on local branches `worktree-agent-a4fd363354511f8a7` (beasts)
  and `worktree-agent-ac3fe5f9a69c4a672` (lycans) if the container survives; otherwise redo it from this note.
- Moonhowler: he reads navy, not black (one ramp step toward neutral near-black, a thin cold rim); the white-ringed eye
  reads slightly panda; his larger head was enlarged from the lycan's by script and wants hand-cleaning; the howl's
  torso is a frontal ball; a bush hid his legs at the ford.
- Lycan: the rake's arc starts behind the head (start it at the claw); the cloth tabs are the highest-contrast thing on
  him. Whelp: at 1x it tangles (dark far limbs, light near limbs, one flat darker cloth shape, the head 2 px larger).
- Mastiff: neither critic could find his chain in play: confirm it draws, lighter links. Leopard: swipe frame 2 hides
  the paw behind the head (drop the head 2 px, extend the foreleg 5-6 px, a larger arc), the ear 1 px taller.
- Run frames 6-7 on wolf, hound, twin dog and leopard are still a tight bundle; a faint torso seam on the wolf; the
  ape's arcs are thin kinked lines; the rat king's bone wants knuckle ends; the boar wants a lighter bristle highlight;
  hound, rat king and rat merge when stacked in the menagerie (spawn spacing). The wolf's bite lands about 25% later
  than it did (15 ticks against 12).

#### Next iteration: the Capstan Bull
- **Nobody has fought him by hand.** A scripted bot cleared him in 87 to 117 s in five of eight fights and died in three
  with him on 4 to 15% life, mostly to tosses that began while it was mid-swing. If people die the same way: lengthen
  the phase-two toss tell by about 6 ticks or its rest from 14 to about 22, or cut the low-life charge chain to two. Do
  not cut his damage or raise his life (448 at his depth).
- The gallery buck under a quarter life and the stone that lands on him have no test of their own. Sound unchecked.
- The lit lash chain blinks between frames and its red wants checking against the master ramps: hold it for the tell.
- The death is quiet for a first boss (let the capstan chain run out or the bridge drop). The gallery is free rest in
  phase one. Walk wants a counter-bob, the gallop one more stretched frame, the turn slides 96 px in one frame, the
  yoke's boss reads as a cog.
- His atlas is 2048 x 1733 px, exactly on the limit: trim frames or split the fury layer before adding anything.

#### Next iteration: Bellmourn (the critics' leftover notes; the level art's own are under "Level art to the environmental directive" at the top)
- The Wayring stands in front of the tower door and reads as a trough at rest in town: move it a few tiles, keep its
  runes faintly lit, thin its rim. A small door lantern throws warm light across it; only cold light should live there.
- (Done, 24 December 2026: the town's Heartfont stands in the Pilgrims' Court.) The red shutters behind
  its stele read as banners: make them banners or recolour them. During the rite Straker's back overlaps the lamp-post.
- The HUD's level badge is still a gold bell; decide whether the bell stays as the town's emblem only.
- Smith: no visible fist on the tongs' reins in idle and walk; the tongs do not swing with the arm; he stands on top of
  Straker when they talk (add a minimum talk distance). Smithy east half wants one more authored object; the forge
  fire is small for its hood (the fire is drawn at run time, src/folk.js).
- Lily is the stiffest figure (one more step of knee break, a silver line at hem and cuff against her dark stall).
  Malakor's gesture is the smallest in the cast (have him lift the hung lantern or a ware).
- The belfry bell is barely hero-height for the town's namesake (about 1.5x, which means rebuilding its frame). The
  cathedral's lowest scaffold plank is at chest height: raise it or drop it to a step.

#### Next iteration: the Gallowswood (the critics' leftover notes)
- Lycans: lengthen the muzzle, enlarge the ears, add a brow shadow (the head reads bear or cat); the grey lycan 15%
  broader in the shoulder, jaws open at idle, a less plank-like tail, a proper howl telegraph; the run curls into a
  ball: stretch it into a gallop.
- Ghouls are three palette swaps: give each its own head, posture and one behaviour; one a low grab. The mire ghoul and
  the grindylow are both green and get confused where they meet: shift a hue or keep ghouls from the pools.
- The Gallowshade reads as a purple-headed man in a blue coat: desaturate, cant a broken neck, trail a rope stub
  upward, hollow eyes, hang him higher, a larger noose; keep him off the early stretches so Gallows Hill introduces
  him. In woods_1 he appeared white-grey, unlike his sheet: check.
- Rogues: a second death pose; the hedge-knife's blade is small.
- The scarecrow is 2.4 men tall (about 95 px is right), the wayside cross too monumental (about 160 px).
- Birches are identical ruler-straight poles (lean, taper, forks); the birch leaf clouds, the far hill bands and some
  moonbeams are large checker dithers (use solid clusters and hard bands).
- The moon's size and place jump between rooms: plan one arc that sinks and reddens eastward, size constant.
- The hanging tree's nooses drop from off screen (show the bough and trunk); the gibbet's ladder looks climbable (break
  its rungs or make it climbable); the Heartfont's stone ring reads as three scattered stones (close the ring).
- The coppice bush repeats through two stretches (variants); the oakwood pool has a hard rectangular bank (a reed or
  root lip); the blight's causeway does not show wading depth from deep water; the crypt is bland (arches, niches);
  the sett is unchanged and plain.
- woods_4 and the east of woods_8 still read as staircases of slopes: re-plan the profiles.
- The critics never saw the fallen bridge, the mill or the barrow clearly: review them next time.
- From the fix round itself: the raised plank in woods_9 can no longer be reached by a plain jump and leads nowhere
  (remove it or put something on it); at woods_end the milestone or a lamp pier stands in front of part of Phobos's lit
  gate arch; the lycans' cocked claw sits above the head rather than behind the shoulder; the grindylow's coil and the
  weir warden's throw were only checked on sheets (the roster's dry test room does not move river kinds); the whelp's
  pale rim is hidden under its hackles.

**Before that (12 December 2026, later):** the owner cut every area by 75% (the castle was about three times Symphony of
the Night; now it is a quarter of that, still bigger than SotN) and everything went to `main` (PRs #30 to #33). The
journey is whole from end to end: `bellmourn_lodge` -> `bellmourn_gate` -> `woods_0` .. `woods_end` -> `phobos_gate`
-> the districts -> the Castle Approach -> `road` -> `hall` -> the castle. Since then:
- The Gate of Phobos has its great gate leaf, and both critics approved it.
- The last three Phobos bosses were built by agents and put through the two critics. The Wardwright (magesrise) and
  Duke Ormolu (dukesrow) passed and are merged (PR #34); the Lantern Provost (tanners) passed both critics in round 2 and is merged. All 11 Phobos lords are done.
- The Gallowswood passed both critics after a revision (trunks, canopy, ground, water, boughs, set-piece ambushes, a
  sense of travel) and a polish pass: its own moon kept clear of the leaves, seeded pebbles, a depth fade in the
  rivers, bark streaks, the city sliding in at woods_end, a lamp by each high relic.
- Open items fixed:
  - Bulwark stops missiles;
  - the boss camera frames the crown;
  - the boss bar is at the top;
  - the Reflection's echo is on screen;
  - the lunge hurt box;
  - Janus icicles, the Mask's ribbons, the falcon's stoop, the sleet sprite's wings, Hell Knight and Pit Gargoyle
    contrast.

The owner's compute budget is low: they report usage, and at 98% the work stops, wraps up, and goes to `main` by PR.

### 0.1 What the owner has asked for (all still standing)

* **The castle**, bigger than Symphony of the Night but NOT three times it (the owner cut every area by 75%: each
  grows 43 cells in a 10 x 7 box, about 500 rooms over 1,000 screens; Phobos's districts were cut with it): 18 areas, hundreds of unique foes suited to each area
  (SotN archetypes as reference only: axe knights, medusa-like flying heads, skeletons; all designs original), a huge
  unique boss with its own arena per area, single-screen save rooms and teleport rooms (fast travel), the library
  deep in the castle, with the librarian (shop), saves and warps marked on the map, and abilities placed so the
  castle opens non-linearly with backtracking.
* **800 unique weapons** across all weapon types, plus armour, rings and other gear. **30 spells** with spectacular
  effects. Use critic agents on all of it.
* **Three save files** on the title screen, with a name entry for each new save. (Done earlier.)
* **The hero is now Straker** ("Lord Straker"), not Jamie. (Done: a man's build, a bun half the size, a close wrap
  at the neck; every pose, timing, anchor, hand point and hit box is unchanged.)
* **"Capes" become "scarves"**, each with its own colour, pattern and texture, plus a checkbox in the inventory to
  keep the default purple. (Done: arms and armour.)
* **Auto-equip:** never auto-equip except into an empty slot, and never the familiar slot. (Done.)
* **The new start: the town of Bellmourn.** Its shops are run by friendly NPCs: all of Velscour's main-town
  characters (from the read-only `Agilancer/velscour` repo), redrawn in this game's 2D style, definitely
  Homunculus, Lily, Jamie and Stevie. Homunculus works an outdoor smithy outside his house: he hammers on an
  anvil, moves metal to and from the forge with tongs, and quenches it in a trough that throws up lots of steam
  (his animations in the `Agilancer/bm` repo are the reference). He wears a pink scarf like Straker's but
  shorter. The town has a save point and the first teleporter before the right-hand gate.
* **The woods:** a long trek east from Bellmourn's gate through dense forest, with werewolves, zombies,
  rogues and thieves, bats, ghouls and ghosts. Several rivers have merfolk (SotN fishmen as reference). A save
  and a teleport stand at the end, before HUGE city gates.
* **City State Phobos**, the last big area before the castle: big, with multiple wings built from the bm repo's
  lore (districts, enemies, building styles), saves and teleporters in logical spots, and a boss in each main
  district.
* **At least 20 extra background and foreground props for every area**, so each place feels rich.
* Pickups throughout the game that support metroidvania backtracking, especially in the castle. Use the same
  animation techniques everywhere.
* The owner's working pattern: when a batch is ready, **push, open a PR and merge it** (they have said so
  explicitly each time), then keep going. Keep this log current in case work has to move to another account.

### 0.2 Branches and how the work flows

* `main` deploys to GitHub Pages.
* Integration branch: `claude/empty-hands-17970162828424`. Agents' work is merged into it, then it goes to `main`
  by PR. After each merge to main, restart it from `origin/main`.
* Each agent works in a git worktree, `.claude/worktrees/agent-<id>`, on branch `worktree-agent-<id>`. **These live
  only in the session's container.** They are not pushed. If the container is lost, so is unmerged agent work; the
  brief in `docs/briefs/` is enough to redo it.
* The shared rules every agent follows are in `docs/briefs/common.md`: seams, the view and grid, testing, git. Each
  agent's own brief is `docs/briefs/<part>.md`. Paths in them under `/tmp/claude-0/...scratchpad` were the old
  session's scratch space (contact sheets and screenshots); they will not exist for you.
* Agents commit to their own branch, merge the integration branch in before reporting, and often leave `assets/`
  uncommitted. After merging an agent, run `node tools/bake.mjs`, then commit `assets/`.

### 0.3 Status of each part

| Part | Agent id | Status |
|---|---|---|
| Spells: 30, spectacular | aedf53abf022e2dc4 | **Merged, second pass done.** Stone Fist, Tremor, Bulwark, Leech, Tailwind, Frost Shard, Vesper Light and Halo Ward rebuilt big; spellPower grows 6% a level. Leech scaled up (orb r 11, gorged r 19); Bulwark slabs now stop foes' missiles (slabCatch in src/spellfx.js); Stone Fist runs off the top of a phone view |
| Arms and armour: 800 weapons, 350 harness, scarves, purple box, auto-equip rule, shop API `itemsBy` | ad052f0b6576b6fb4 | **Merged.** Polish left: the bow's hands sit close together, thrown arms and pistols are small, and swiftness shows as a decimal |
| Hero: Straker, less feminine | ae1c67acd0cfa464b | **Merged.** Small high bun, stubble, square jaw, flat buttoned coat, thinner neck wrap; anchors and animations proved identical. New saves are named STRAKER; old JAMIE saves keep their name |
| Bellmourn: town, NPCs, Homunculus's smithy | a05ce2fa2eb35d3ca | **Merged (integration branch only).** Six rooms (src/town.js, art tools/art/bellmourn.mjs), 13 folk with idle/gesture/talk (src/folk.js, src/vendors.js), Homunculus's full forge cycle with steam, vendor shops via itemsBy, save and first warp at the inn, new games start in `bellmourn_lodge` with 150 gold. On main since the woods merged: the gate's east door leads into `woods_0`. Polish: Homunculus slighter than his burly Velscour sprite; smith's walk stiff; Stevie's mail reads as a shirt |
| Woods: trek, rivers, merfolk | ab5ceebf90d7ed06b | **Done (12 Dec), both critics approved round 2.** The Gallowswood, 16 rooms `woods_0`..`woods_end` (src/woods.js, art tools/art/woods.mjs, sky layers, `drawFore` trunks), crossable with nothing, `node tools/check_woods.mjs`. Foes: lycans, ghouls, rogues (footpad, hedge-knife, **waylayer** (was `snatcher`, clashed with Phobos's Cutpurse), poacher), merfolk, wisps (the woods' hanged shade is **gallowshade**). Merfolk work in the rivers (they wait `under` and come up onto the bank at him; the roster's 0-moved is only because it stands them on dry floor). The HUGE gates: the Gate of Phobos (`phobos_gate`, tools/art/phobos/gate.mjs) now has the city's great gate leaf swung back against the passage wall, hung from the gateway's stop, and something to do (a chest under the gibbet, a sign at the moat, a Lantern Watchman in the passage); through the two critics. Critic revision of the woods art done: tapered near boles lost in the crowns, three crown shapes at two sizes, ground dressed per room (`r.fillF`, `r.over`: tufts, roots, stones, a soil shadow under the turf), rivers in solid depth bands with the moon's streak (look 'woods', src/enemies.js), mossy stepping stones, thick leafy boughs, per-room sky (`wsky`: mist thickening, the glow of Phobos in the last rooms), a lycan pack perched in woods_6's boughs, a Moonhowler lv 2 at woods_8's ford, chests in sight under the first deep water of woods_5 and woods_9. Left to do: more rivers |
| Phobos: districts and layout | ad528eb402a10f20e | **Merged, unfinished (stopped mid-rewrite of the gate painter, tools/art/phobos/gate.mjs).** Eleven districts, gatehouses, keys, streets, skyline (src/phobos.js, tools/art/phobos/), `node tools/check_phobos.mjs`: 11 of 11 lords fall, the Castle Gate wants 7. Cut with the castle: district `target`s are a fifth of the first ones (613 screens to 285). Left: finish the gate painter's right half, street `lot`/`door` features (STYLE keys added), critic pass |
| Phobos foes: thieves, mages, soldiers, city dead, lords | ac0070dc0e2c787c6 | **Merged.** 46 kinds with district rosters (286 kinds in all, every id and name unique). The district builder must place `garrotter` (doorways) and `wallarcher` (wall-walks); earth kinds need non-edge zones; the hanged man needs a ceiling within 260 px. Lore: the Pennyless, Quiet Watch and Ashwardens are Straker's friends; foes are the Lantern Watch, the Chain Duke's men and Varkoth's Iron Ward |
| Phobos bosses 1: barbican, cinder, rookeries, chainmarket, wharf, tanners | a666f85a25b367f64 | **All merged and wired:** the Capstan Bull (barbican), the Burnt Chandler (cinder), the Plague Rook (rookeries), the Chain Duke (chainmarket); each fought and killed in the roster. Shared kit src/bosses/_phobos.js, tools/art/bosses/_phobos.mjs. **The Slough Hermit (wharf) is now done too, and passed both critics after three rounds** (src/bosses/wharf.js: Thrust, Slam with floor waves, Grab at the planking, the hull splits at half life and it hurls planks; fought and killed in the roster). **Done 12 Dec:** the Lantern Provost (tanners: a bill and a lantern on the tannery steps; the rush with its lane in dust, the reap, a stride-in chop, the Signal that tips the lime vats, held at 35% until the drench; passed both critics after two rounds) |
| Phobos bosses 2: boneyards, barracks, magesrise, dukesrow, approach | ad2f65c770dea49a4 | **Two merged and wired:** the Gate Captain (approach) and General Varkoth (barracks); core hooks for arena set pieces (`own` feats in src/world.js). **The Row Warden (boneyards) is now done** (src/bosses/boneyards.js: chop, flung clods, the Call that brings hands and a risen man up out of the rows; at half life the lantern is dashed, he leaps and the landing upheaves the earth; passed both critics after two rounds). **Done 12 Dec:** the Wardwright (magesrise: a mage in a ring of warding stones that he flings as Volley and Lattice, a Seal, a Repulse, and in phase 2 an Eye beam; the stones come home before he casts again; the unwarded window takes +50%, marked by a pale-violet number; passed both critics after three rounds) and Duke Ormolu (dukesrow: snips, a lunge that always drives 72-280 px, hounds whistled up from their plinths, marked by a gold chevron clear of the touch buttons, the purse in phase 2, and a bare skull with fire in the eyehole after the rage; passed both critics after two rounds) |
| Castle foes A: bones, spectres, heads, gaol, mimics | a19b39555353faa2c | **Merged.** 60 kinds (ids `inkshade` and `putto` renamed to avoid clashes). Fixed 12 Dec: the Weeping Mask's ribbons are twisted silk; the Janus Head's icicles stay on through the turn |
| Castle foes B: knights, servants, constructs, casters | a8aaff47cadada20a | **Merged.** 56 kinds (14 per family). Polish left: black steel reads dark, the crossbow is small. foe_knights atlas is 1023x1684 (under the 2048 limit) |
| Castle foes C: bats, beasts, insects, plants, slimes | a9972219771abca75 | **Merged.** 61 kinds; bats, wolves, boars, moths, wasps, ticks, centipedes and forest plants also list area `woods`. Low foes have hit boxes at least 20 px tall. Ceiling spawns now look 360 px up for a vault (src/foes.js). Its quadruped rig in tools/art/foes/beasts.mjs suits werewolves |
| Castle foes D: deep, drakes, demons, frost, sky | a2059fb743b8361ec | **Merged.** 63 kinds. All 240 castle kinds now have unique ids and names; look-alikes (gargoyle, harpy, crow, headsman) are kept to different areas. Fixed: the chain fiend's chains are drawn as links, rings and bars (the sleet sprite's wings repainted as pale glass behind it; the falcon stoop was cut off at the cell foot, fixed; the hell knight and pit gargoyle ramps were lifted for contrast) |
| Castle bosses 1: road, hall, cloister, undercroft, chapel | ab996d72faa779e7c | **Merged.** The Sexton (road), the Gatewarden (hall), the Marble Warden, the Larder Butcher, the Hollow Abbess. The undercroft's east racks now zig-zag (wall, out, wall) against the west stair, so it no longer shares the cloister's ledges |
| Castle bosses 2: stacks, lab, aqueduct, ossuary, armoury | afe2ee25655cc00e3 | **Merged.** The Last Archivist, the Homunculus Choir, the Sluice Leviathan, the Bone Colossus, the Twin Castellans. Open: a boss fight's camera now lifts to frame the boss's crown (`e.tall`, or `tall` on a boss module; camera() in src/world.js) as far as he stays in view, which brings the Castellans' helms in on a phone; the Colossus stands in a pit and its skull is as high as the top galleries by design: a phone frames the hero and the hands, and the galleries are the way up to the skull; the Choir's death shards were checked frame by frame (12 Dec): they fall and settle on the floor |
| Castle bosses 3: conservatory, menagerie, mirrors, foundry, clock | ac673728442c4ca32 | **Merged.** Mother Nettle, the Chimera, the Reflection, the Forge Tyrant, the Pendulum Knight. Fixed: the Reflection's echo now comes out of an on-screen glass; the boss life bar now sits under the head of the screen, off the floor |
| Castle bosses 4: observatory, ramparts, oubliette, keep, spire | ab0276082da1d49ec | **Merged.** The Starless Seer, the Rampart Wyvern, the Gaoler (carries his own light in the dark: `darkPools` in src/main.js), the Three Heralds then the Black Seneschal, and Velscour (three phases, colossus of black glass). All 18 castle bosses are in |
| Castle props 1: cloister to conservatory, 20+ per area | a5b378b6922948623 | **Merged.** 219 props (22 to 26 per area); kit takes `{ img, flames }` and `lift`; furnishings reserve only their own frame plus a tile. Props are lit from the upper right, as the castle tiles are |
| Castle props 2: menagerie to spire, 20+ per area | a42b7e050c12904e0 | **Merged.** 207 props (22 to 25 per area), shared brushes in tools/art/deco/_craft.mjs; wall props now find a floor under a floor prop |

All agents stopped at once on a usage limit; each is resumed with SendMessage to its id ("continue from where you
stopped"). From a new account the ids will not exist: start a fresh agent with the brief in `docs/briefs/` and tell it
what is already merged (the commit log of the integration branch shows it).

### 0.4 Engine pieces built for the expansion (merged)

* **Castle cells are 40x25 tiles** (`CW`, `CH`, `FL = CH-2` the floor row, in `src/castle.js`). Room geometry in
  `buildRoom` is all relative to these. `node tools/check_castle.mjs` proves every room, relic and vessel reachable
  in ability order (nine spheres, 18 areas, 17 relics, 51 vessels). **Size (the owner's cut, 75%):** each area's `target`
  is 43 cells in a 10 x 7 `box` (was 172 in 18 x 14), so about 500 rooms over 1,000 screens. The Library is placed by
  `placeLibrary()` right after the stacks grow, before their neighbours crowd round. Do not grow the areas back.
* **Places registry:** `addPlace({ id, name, order, lv, k, boss, build, land })` in `src/castle.js` registers a new
  land or district (woods, Bellmourn, Phobos districts); `roomLv(r)` gives a room's level (`r.lv` or its area's);
  castle areas are levels 6 and up (`CASTLE_LV`), the road and hall are level 5, the library takes the stacks' level.
  A place can supply its own `build(room)` instead of the castle's `buildRoom`.
* **Fixed seam room ids:** `bellmourn_gate` leads to `woods_0` … `woods_end`, which leads to `phobos_gate` …
  `phobos_castlegate`, which leads to `road` at its west end. Map boxes: Bellmourn x -76..-67, y 0..1; Woods
  x -66..-39, y -4..6; Phobos x -36..-1, y -14..14; the castle x 0..73, y -11..11. Phobos district ids: barbican, cinder, rookeries,
  chainmarket, wharf, tanners, boneyards, barracks, magesrise, dukesrow, approach (and optional sewers).
* **Area props:** `tools/art/deco/<theme>.mjs` lists props with `{ k, at: floor|wall|ceil, layer: back|front,
  paint, weight, flame, ox, oy }` through `decoPack` in `tools/art/deco/_kit.mjs`. They bake to a lazy atlas,
  `deco_<theme>`, and `placeDeco` in `src/world.js` places them deterministically as each room is composed, clear of
  doors, liquids and entities; candle flames on props become lights.
* **Lazy atlases:** `tools/bake_packs.mjs` bakes `tools/art/foes/` to `foe_<family>`, `bosses/` to `boss_<area>`,
  `deco/` to `deco_<theme>` and `packs/` to their own names; `need(name)` loads one at run time.
* **Stub foe families** for the new lands (src/foes/: lycans, ghouls, rogues, merfolk, wisps; cutpurses, magi,
  citydead, soldiery, lords) and **stub boss modules** for the 11 Phobos districts, ready to be filled in.
* **Boss test hook:** `?arena=<boss id>` builds a boss's arena on its own; `PORT=<p> node tools/roster.mjs <out>
  [families|all|none] [bosses|all|none]` draws contact sheets of foes and bosses.
* **Warps and saves anywhere:** a room with a `warp` entity registers its stone; map pins show save, warp and shop
  entities in any room. The map's title follows `room.land` / `AREA[area].land` (`landOf` in src/ui.js), and the chart, corner map and
  EXPLORED % show only the land he is in.
* **Spells:** `src/spells.js` (the table), `src/spellfx.js` (runtime), art in `tools/art/packs/spells*.mjs`.
* **Arms:** `src/arms.js`, `src/kit.js`, `tools/check_arms.mjs` (the uniqueness check); equipment page with ten
  slots, sorting and the purple-scarf box; `itemsBy()` in `src/shop.js` for vendors; `tierAt(level)` sets drops.

### 0.5 Integration checklist (after every agent merge)

1. `git merge --no-edit worktree-agent-<id>`, resolve conflicts keeping both sides.
2. `node tools/bake.mjs` (also runs bake_packs), then `node tools/check_castle.mjs` and `node tools/check_arms.mjs`,
   plus any check the agent added (woods, Phobos).
3. `python tools/serve.py 8410`; shots on desktop and phone (`... 844 390` with `touch=1`), with `no console errors`.
4. Commit (assets too) and push the integration branch.
5. At the end of a batch: open a PR to `main` and merge it, then restart the integration branch from `origin/main`.

Still to do at the end: a balance pass (castle areas are levels 6 to 23 and foes scale hp by 1+0.55..0.6 per level, atk by 1+0.24 per level in `fst()` in src/foes.js; check the hero's expected level on arrival at each area against that), a critic pass over every new part; update README, CASTLE_PLAN and the rest of this file for
Straker, Bellmourn, the woods and Phobos; the hero line in CLAUDE.md now names Straker. Jamie is now one of the Bellmourn NPCs.

## 1. Where things stand

Vesperwrithe was a 3D game. It was gutted to its title screen and rebuilt as an original 2D pixel-art action
RPG in the tradition of the late-90s gothic exploration platformers. Nothing from the 3D game remains except
`src/title.js`, `src/title.css` and `assets/ui/logo.webp`. The repository went from about 2 GB of 3D assets to
about half a megabyte of baked pixel art.

**What is playable now: the first slice.**

| | |
|---|---|
| Areas | The Vesper Road (forest track, graveyard, broken bridge, chapel terrace, drawbridge, gate) and the Grand Entrance (two-storey hall, great stair, gallery, undercroft, chandelier ledges, the cracked Passing Bell) |
| Hero | Straker ("Lord Straker"), about 64 px: a man's build, a small man bun at the back of the crown, buzzed undercut, stubble, long dark coat with gold hem, oxblood boots, simulated purple scarf. About 34 animations (idle, run and run start, turns, skid, jump / apex / fall / pre-land, three landings, crouch in and out, backdash hop, hurt, flinch, death in the air then on the ground, and slash / heavy / thrust / stab each standing, airborne and crouching) |
| Weapons | Six (shortsword, sabre, mace, rapier, claymore, dagger) in four classes, carried in hand, each with its own hilt, single-frame smear and icon |
| Enemies | Three risen dead with separate skeletons, walks, attacks and wounds: Gravewalker, Mourner, Gate Corpse. They claw up through the floor inside spawn zones |
| Gore | Kills are keyed to the weapon class: heavy hits and crits cleave everything apart, slashes take a head or an arm, thrusts and stabs leave the body whole with a spurt. Pieces tumble, rest and pool |
| RPG | Life, mana, experience and levels, strength / constitution / luck, crits, gold, Vesper Draughts, chests with weapons, one relic (the Raven Step), a save in `localStorage` (see `src/state.js`: written at doors, pickups, levels, relics, every five seconds on safe footing and when the page is hidden; resumes at the last safe footing; validated on load) |
| UI | Framed HUD, dither-wiped banners, a three-page pause book (status with portrait, arms, castle map), death screen |
| Input | Keyboard, gamepads (Xbox, PlayStation, Switch Pro, 8BitDo including the Micro in S or D mode, MFi) on desktop and phone, and pixel-art touch controls |
| Sound | Every effect and two pieces of music are synthesised in `src/audio.js`. Nothing has been listened to by a person yet: see section 7 |

**What is not built.** The owner's full brief is in `docs/CASTLE_PLAN.md`: a castle about three times the size
of the genre's benchmark, 20 areas, 100 enemies, 16 bosses, 800 pieces of gear, a dozen or more traversal
abilities, with the Dark Lord Velscour in the throne room at the top of the tower above the keep. The slice
is roughly two of twenty areas, three of a hundred enemies, six of eight hundred items, no bosses and no
abilities beyond the backdash and the first relic, the Raven Step (added after this handoff was written). Section 8 gives the order to build the rest.

**Changes since this handoff was written** (read these before trusting the sections below):

* His hands are empty until he strikes: the weapon is drawn only during an attack (`paint()` in `src/player.js`; the
  bake emits no weapon angle for other animations). The two-handed carry (`_L`) is gone. The mace has its own `crush_*`
  animation, chosen by `anim` on the art's weapon entry.
* One-handed swords and maces (`slash_*`, `crush_*`) wind up over the shoulder, whip over the top and HOLD the
  extreme with the arm at full stretch and the weapon straight out level; the claymore (`heavy_*`) is a two-handed
  overhead chop. The blade always comes out of the thumb side of the fist; see "How a blade sits in the fist" and
  "The one-handed swing" in `docs/ART_BIBLE.md`.
* Blade lengths (from the grip): dagger 21, shortsword 33, mace 34 (head at 29), sabre 39, rapier 45, claymore 56;
  whips 64 / 70 / 76. The floor-safe angle buckets `wa` / `wm` / `wl` are 34 / 45 / 56 (`src/player.js` picks by
  `reach`). The backdash is called the dodge wherever a player reads it, and hops about 55 px. A new game starts
  with no spell; Ember is sold by the librarian and can drop.
* Gear, spells and familiars: the tables are `src/gear.js`, the behaviour is `src/magic.js`, the art is
  `tools/art/gear.mjs` (icons, spell effects, boomerangs, the pistol ball) and `tools/art/familiars.mjs`.
  The save holds `items`, `spells`, `fams` and `eq` (armour, cloak, boots, ring1, ring2, spell, fam); the weapon is
  still `equip`. Whips (`whip_*`, the lash is painted per frame by the hero bake), boomerangs (`throw_*`) and pistols
  (`shoot_*`) are weapon classes; the last two leave the hand through `loose()`. A ninth input action, `spell`, casts.
  The dead drop things he does not own yet (`loot()`); `?all` in the address gives everything, `?spell=`, `?fam=` and
  `?weapon=` equip one thing for a test. Gear never changes how Straker is drawn (bar the colours of his scarf).
* The library (`library()` in `src/rooms.js`, painted by `tools/art/castle/library.mjs`) opens off the hall gallery's east
  door. Its librarian is an `npc` entity (`who: 'librarian'`, art in the `npc` atlas). Up at his desk opens the shop
  (`src/shop.js` for stock, prices and the deal; `openShop` / `updateShop` / `drawShop` in `src/ui.js`). Prices come
  from one `worth()` for the whole castle; he pays 40 %. Selling takes a second press. Sold things go on `save.shelf`.
* Straker's hair is dark brown (`HERO.hair` and `HERO.buzz` in `tools/art/palette.mjs`), no longer ginger.
* The camera is zoomed out: the world is drawn on its own canvas (`#world`) one whole-pixel scale coarser than the HUD,
  so it shows about a third more each way (1920x1080: world 640x360 x3 under a 480x270 x4 HUD; an 844x390 phone:
  630x290 x4 under 504x232 x5). The HUD, the book and the touch controls keep their old size. World code measures the
  screen with `G.ww` / `G.wh`; HUD code with `G.vw` / `G.vh`; something pinned to the world but drawn on the HUD maps
  through `G.view` (`wx`, `wy`, `k`; see the prompt in `drawHud`). A room shorter than the view is centred between bands
  of night, or drawn one scale finer if the bands would be deep (`fitWorld()` in `main.js`). New rooms should be at
  least 25 tiles (400 px) tall so they fill the screen.
* **Boss fights get a wider view.** Mark an arena room `wide: true`, or set `G.boss` while a boss fights (it is
  cleared on every room change): the screen closes, the world steps out one more scale (1920x1080: 960x540 x2) and
  opens again; it steps back in when the flag clears. Nothing sets it yet, because no boss exists. Test with
  `eval:window.__game.G.boss={}` in `tools/shot.mjs`; `DPR=3` in its environment runs it at a phone's pixel ratio.
* **Doors: 2D when shut, 3D when they swing.** Every built doorway in the game holds a leaf (about 1,100 of them).
  `src/doorkinds.js` is the one place that says which: thirty-four kinds, one made for every area (its name is the area's),
  the great door on the road, the gate of Bellmourn and the lords' `dread` door, each with its thickness, weight and
  sounds. A generated room (castle, Phobos) gets a leaf in every doorway by itself, 30 x 72 under the arch's lintel (`GEN`:
  a door stands a head over a 64 px man; the wall is still cut four tiles high),
  hung on the room-side face of the jamb, its kind from the room's theme (`THEME`); the way into a boss's arena is
  the `dread` door on both sides (inside, it hangs on its jamb like any other; the portcullis drops in the doorway
  itself, behind it, and the door is held shut while the portcullis is down). A hand-made room places its own with `leaf: { hinge, top, kind?, D? }`. One
  door is the same kind seen from both of its rooms (`kindOf`). Only open air has none: `bare`, `leaf: false`, the
  woods (`NO_DOORS`).
  The behaviour follows the genre's PlayStation benchmark, whose shut door is a plain edge-on sprite that is
  swapped for polygons only while it moves. `src/doors.js`: SHUT, the leaf is its `shut` picture, its edge T px wide and what
  stands off its two faces, drawn in 2D; nothing 3D is on screen. It opens only to a man WALKING INTO it (moving or pushing at it, from either
  side, within `NEAR` px plus a lead for his speed), never to one who merely faces it; he is held at it until it
  is `PASS` degrees open, so a heavy door costs a few ticks of push. Swinging, it is a three.js solid
  (`src/vendor/three.min.js`, r187, about 130 KB gzipped, imported when the game boots) built from the relief its skin
  was painted from (`solid`): straps, rings and mouldings stand off it on both faces, panels sink into it, a cage's bars
  are rods with daylight between them. The edge narrows and the
  face unfolds beside it, foreshortened. OPEN, it is its `face` picture, flat, in 2D; he walks through in front of
  it and the door he comes out of shuts the moment he is clear of it (slam, dust, a small shake by weight). The
  eye that sees a leaf stands in front of that leaf's own hinge (`DCAM` = 200 px, level with the door's middle),
  not at the middle of the screen: that is why a shut door shows no face at any scroll.
  `hinge` is the face of the post the leaf hangs on; the leaf stays on the swing side of it at every angle, so the
  post and lintel are never covered. Every door is hinged on the wall at the BACK of its doorway and opens INTO the
  room, toward him: its free edge swings out at him and round, and it lies on the room's back wall. In three.js the
  pivot stands D back from the picture plane when shut and comes up to it as the leaf opens (z = -D cos a), so the
  shut edge and the open face both sit in the plane at one texel to a pixel. There are no exceptions: the old
  `out: true` (swing away into the doorway's recess) is gone.
  Every area has a doorway of its own as well (`FRAMES`): jamb, lintel and half a crown, a picture the game lays over the
  plain arch the room was baked with (`doorway` in `src/doors.js`; none where the room lays its own stone, `r.ownArch`).
  Under a low ceiling a crown is never cut through: the doorway has its low crown (`LOW` in `tools/art/doors/frames.mjs`),
  and right under the masonry its lintel alone. On the jamb are the plates the leaf's hinges turn on.
  They are painted by `tools/art/doors/` (`kit.mjs` the joinery and ironwork, `leaves.mjs` the skins, `frames.mjs` the
  doorways) and put together by `tools/art/door.mjs`: u = 0 is always the hinge side. A leaf at the other end of a room is
  turned about, except one that bears the V or words, which is baked a second time (`<key>~`) so it is never read backwards.
  `node tools/bake_doors.mjs` bakes the doors alone, each kind and size any doorway asks for; preview with
  `node tools/art/door.mjs out.png [kind ...]`. Without WebGL a door snaps from shut to open.
  **A door needs its floor.** The leaf comes to rest flat on the back wall from its hinge to `hinge + dir * D`, so
  that stretch of floor is the door's: no stair foot, ledge, candle, chest or piece of furniture stands on it, there
  is floor under all of it, and the ceiling clears the lintel. `node tools/check_doors.mjs` reads every doorway of
  every room against this (size, solid, floor, thing, prop, pair), its crown (cut by nothing), the lights painted into the
  room (none against a crown or where a leaf rests: `lamp`), and every baked leaf (its hinges at the jamb, its lock at the free edge, its second skin), and must report 0 faults; `-v` lists them.
  The lantern on its bracket by each door of six areas is `doorLamps` in `tools/art/castle/clock.mjs` (`LAMPS=1` on a bake
  says which doorways have none and why). Left over: in about eighty rooms a small painted thing (a barrel, a crate, hay, a
  bench) stands against the wall where a leaf comes to rest, and the open door stands in front of it. It reads as depth, so
  they were let be; no check sees painted furniture, so look with `door_sheets` when you lay a room out.
  `node tools/door_sheets.mjs <out dir> <room> ...` photographs each door of a room as the game draws it: shut with
  Straker beside it, swinging, open, and Straker in the doorway (`SWING=1`: six angles of the swing, close to). A candle set in a door's way is stood clear of it
  when the room is built, and a generated set piece there is left out (`clearSwings` in `src/doorkinds.js`); a
  doorway over a drop (the kick shaft) gets a sill; under a ceiling lower than the arch's crown the arch is left
  off and the lintel carries the masonry (`doorArch` in `src/areakit.js`). Everything else is the designer's to move.
* **Candle light is not baked into the rooms any more.** `candlePools` (tools/art/env.mjs) lights each candle's
  pool on its own and bakes it as a patch (`pools` atlas, `rooms[id].pools`), drawn over the back and tiles layers
  only while that candle stands (`drawPools` in src/enemies.js). Pools, the runtime glow discs (`drawLights` in
  src/fx.js, now odd-sized with the checker keyed to the world grid) and soot are centred on the flame.
* A ledge must never sit under a solid ceiling closer than his height (54 px): he cannot land on it and it traps
  him. The undercroft's way up was rebuilt for this reason.

* The road gate is passed THROUGH: a front-layer near jamb hides him as he steps off the drawbridge, and the
  portcullis hangs out of its slot in the gateway head with solid points (tile 145,6). Never paint a gate on a back wall.
* (**Its picture was replaced on 23 December 2026**: see the head of this file. What follows is how the logo is made, which still holds, and the fog it had.)
  **The title screen was remade round the owner's logo** (gold blackletter under a cracked bell in black ironwork):
  `tools/art/title.mjs` reads `tools/art/title/source.png`, keys out the paper, brings it down to two sizes and sets
  every pixel on the gold, iron or plum ramp (the bell's crack and the rule's stones are keyed by hand), and paints the
  cold glow and the fog banks; `src/title.js` loads `assets/title/*.png` itself, before `art.json`. No castle. The page
  opens on the name alone ("Press any button to start": any key, pad button or tap; `sfx('toll')`), then the journeys
  under the smaller logo; under a finger the name-entry page drops the logo for keys a thumb can hit. Two critic
  rounds, both approved in the second; their last notes (the left bank off the V, the crack as one forked line, the
  name plate widened, the tagline a step brighter) were applied unreviewed. Not judged from stills: the toll's sound
  and the turn's timing. The fog was then repainted twice. The first repaint (owner: "cooler and more realistic") showed each density field
  as an ordered screen, and the owner threw it out: screened fog over a dithered glow is static. It is now the same
  density fields painted as hard-edged bands of tone (scraps under a cluster dropped, no dither), still baked twice
  (night tones and a `_lit` moon-teal twin laid through `fog_mask`, so fog brightens as it drifts through the light).
  The fog is solid, so the flank banks stand clear of the letters. On a screen too short for three journeys and the
  hint, the journeys close up and the hint gives way. Not put to the critics. A title shot needs its own script (`tools/shot.mjs` skips the title with `play=new`).
* The title screen is no longer the 3D game's. `src/title.js` draws it on the game canvas in the game's pixels;
  `src/title.css` and `assets/ui/logo.webp` are gone. Nothing of the 3D game remains.
* The castle entrance is a side-on cut through the gatehouse: drawbridge, gate tower, the gateway's throat with
  the raised portcullis overhead, the gate passage, the hall's door. Doors are walked through (`walkThrough` in
  `main.js`): the game takes his feet, the screen closes, and he walks out of the matching door.
* Run speed is 2 px a tick and the loop snaps frame time to whole steps, so scrolling is even.
* The slash is an overhead cut with a low follow-through; at a run the weapon trails behind him.
* Only earth zones raise the dead from the ground. Zones marked `from: 'edge'` (stone floors) send them walking in
  from off screen. Zone sizes were cut by about a third.
* The two lowest footings in the Grand Entrance are stone brackets; chandeliers start a storey higher.

## 2. Running, testing, publishing

```
python tools/serve.py 8410            # http://localhost:8410   (--lan prints a phone address)
node tools/bake.mjs                   # regenerate assets/ from the painters
node tools/shot.mjs "<query>" <out-prefix> "<script>" [w] [h]     # headless playtest (needs the server)
```

* `tools/shot.mjs` drives the real game in headless Chrome one tick at a time. Query: `room=hall|road`,
  `x=<tile>&y=<tile>`, `weapon=<id>` (also grants every weapon), `touch=1`. Script steps: `wait:N`
  `down:A` `up:A` `tap:A` `shot` `eval:<js>` with actions left right up down jump attack dash menu. It must
  finish with `no console errors`. Ignore lines about `accounts.google.com` or the agent proxy: that is
  Chrome phoning home in the sandbox.
  With `touch=1` it can also press the touch controls with real fingers (several at once): `tdown:B` `tup:B`
  `ttap:B` for jump attack attack2 dash spell potion menu, `dpad:<way>` / `dpad:off` for the D-pad (left right
  up down upleft upright downleft downright; `stick:dx,dy` is a thumb that many CSS pixels from its middle),
  `tapat:x,y` (logical pixels) for the pause book, and `drag:x,y>x,y` to carry a control in the touch layout
  editor (the book's Controls page).
  It looks for Playwright under `/opt/node-tools` or `/opt/npm-tools` (else wherever `playwright` resolves)
  and Chrome at `/usr/bin/google-chrome` or `/opt/pw-browsers/chromium`; the list is at the top of the file.
* `window.__game` exposes `{ G, ART, step, stop }` for tests. `?play=new` skips the title, `?paddebug`
  shows the raw gamepad readout.
* Sprite previews: `node tools/art/hero.mjs <anim-prefix> <cols> [weaponId] [hall|night]` and
  `node tools/art/zombie.mjs <walker|mourner|guard|base|heads> [anim] [scale]`. Environment variables for
  the hero sheet are read at the bottom of `hero.mjs` (`OUT`, `CW`, `CH`, `OX`, `SC`, `FR`, `HITS`).
* Publishing: `.github/workflows/pages.yml` copies `index.html`, `src/` and `assets/` to GitHub Pages on
  every push to `main`. There is no build step. https://agilancer.github.io/vesperwrithe/

## 3. How the game is put together

Plain ES modules, no dependencies, one fixed 60 Hz update loop, and two canvases whose pixels are logical screens,
each scaled by a whole number of device pixels: the world (`#world`, about 640 x 360, `G.ww` x `G.wh`) and over it
the HUD, book, touch controls and title (`#view`, about 480 x 270, `G.vw` x `G.vh`). Both follow the window's aspect.

| File | What it holds |
|---|---|
| `src/main.js` | Boot, title hand-off, `resize()` (whole-pixel scaling, safe areas), the loop, room changes, the draw order |
| `src/state.js` | The shared `G` object, tuning tables (`WEAPONS`, `ZOMBIES`, `DRAUGHT`), the save |
| `src/rooms.js` | Room layouts built with a small `Room` builder: collision grid (solid, one-way ledge, up-stair, down-stair), entities, doors, spawn zones, map cells. **Shared with the art bake**, so art and footing cannot drift apart |
| `src/world.js` | Collision queries (`floorAt`, `wallAt`), camera, parallax sky, room layer drawing |
| `src/player.js` | Movement, attacks, hit boxes, scarf simulation, afterimages, levelling |
| `src/enemies.js` | Zombies (spawn zones, per-kind behaviour), candles, chests, braziers, seals, drops |
| `src/fx.js` | Blood, gibs, stains, impacts, numbers, the weapon-keyed kill (`gore`), flame glows |
| `src/ui.js`, `src/font.js` | HUD, banners, pause book, map, death screen, touch controls, two pixel typefaces. All UI art is drawn at runtime onto cached canvases from palette constants |
| `src/input.js` | Keyboard, gamepad (standard and non-standard mappings, hat and axis d-pads), touch |
| `src/audio.js` | Synthesised effects and a small step sequencer for the music |
| `src/assets.js` | Loader, frame drawing (with mirrored and tinted atlas copies), ordered-dither helpers |

**Draw order** (`render()` in `main.js`): sky and parallax, back wall, wall stains, tiles, flame glows, props,
ground stains, gibs, drops, enemies, hero (scarf, body, weapon, smear), effects and numbers, front layer, HUD.
Glows sit behind actors on purpose. There are no alpha blends anywhere: fades, banners and afterimages are
ordered-dither patterns in palette colours.

**Collision** is a tile grid with 45-degree stair tiles. Bodies are tested against walls with the lowest 14 px
left out so ramps work, and snapped to `floorAt` under their centre. Stairs are drawn as 8 px steps over the
ramp. A fall below the room costs life and returns the hero to the last safe footing.

## 4. How the art is made

No image model and no drawing program is involved. `tools/art/` is a pixel studio in code and
`node tools/bake.mjs` writes its output to `assets/` (atlases as PNG, metadata in `assets/art.json`, room
layers cut into strips of at most 1024 px).

* `px.mjs`: RGBA image class, primitives, ramps, ordered dither, `grid()` for hand-pixelled character grids,
  the atlas packer, a dependency-free PNG writer.
* `palette.mjs`: the master ramps (`HERO`, `ZOMBIE`, `ENV` and effects). Every colour in the game comes from
  here. Ramps shift hue as they climb.
* `rig.mjs`: poses a skeleton and rasterises each part straight onto the grid at the angle needed, with banded
  ramp shading from one light, separation lines on the shadow side and a selective outline. Nothing is ever
  rotated or scaled as a bitmap.
* `hero.mjs`, `zombie.mjs`: designs, hand-pixelled heads, hands and feet (several angles each, picked by
  pose), every animation as keys with per-frame durations, weapons and smears, gibs.
* `env.mjs`, `road.mjs`, `hall.mjs`: three masonry materials, hand-placed hero stones, baked light pools
  around every flame, arches, stairs, earth strata and buried props, authored trees, the sky and the far
  castle; each room painted whole from its collision grid into `back`, `tiles` and `front` layers.
* `props.mjs`: flames, candle stand, brazier, chest, coin, flask, weapon icons, blood, impacts, bat.
* `icon.mjs`: the game's icon, one 32×32 picture (Straker's head in profile against the moon, the castle's
  spires behind) written to `assets/icon/` as the 32 px favicon and whole-pixel blow-ups for the home screen
  (180, 192, 512). `index.html` links them and `assets/manifest.webmanifest` (it lives in `assets/` because
  Pages only publishes `index.html`, `src` and `assets`). Preview: `node tools/art/icon.mjs [outDir]`.

**The castle foes' grade and finishing pass (12 December).** The 240 castle foes were painted with ramps darker
and flatter than the first three risen dead, so they sank into the back wall. Two things now bring them to the
same look, and both run in the bake, so no painter's drawing was touched:

* `grade()` at the foot of `palette.mjs` re-seats every `FOES_*` ramp in the zombies' value window (a darkest tone
  that reads above the outline, a bright top) and shifts its hue as it climbs (plum or night blue shadows, warm or
  moon teal lights). Ramps that are light themselves (fire, ghost light, glass, slime) and the hollows (`marrow`,
  `ink`, `sting`) are left as written. A new foe ramp is graded like the rest; name it so `_GLOW` matches if it
  must not be.
* `tools/art/foes/_polish.mjs` runs on each foe atlas in `bake_packs.mjs`: it settles body dither into bands,
  removes lone pixels, widens a kind's bands when it uses only two or three steps of a ramp, and carries the
  lightest band a step up on the upper front. `NOPOLISH=1 node tools/bake_packs.mjs foe_` bakes without it.

Neither changes a frame's size, anchor or timing: `assets/art.json` came out byte for byte the same. Bosses are not
graded. Not yet seen in the running game (the session that made it had no browser): play a few castle rooms.

`docs/ART_BIBLE.md` holds the research and the binding rules (master ramps only, one light, hard bands, no
single-pixel noise, nothing rotated or scaled, readability first, the castle's bell device).

**Contracts between the bake and the game** (`assets/art.json`):

* `atlases.hero.anims[name] = { frames, dur, loop, sc, sh, hd, wa, wm, wl, ey }` and
  `atlases.hero.weapons[id] = { cls, reach, frames, trails, hit }`. The comment at the top of
  `src/player.js` documents each field. `hit[anim][frame]` is the blade's box measured from the feet.
* `atlases.zombie.kinds[kind][anim] = { frames, dur, loop, ... }` plus `gibs`.
* `atlases.props`: `anims` (flame, fire, coin, mound, dust, impacts) and single frames (`candlestand`,
  `brazier`, `chest_0/1`, `vial`, `icon_<weaponId>`, `splat_*`, `wallsplat_*`, `seal`, `bat`).
* `rooms[id] = { w, h, layers: { back, tiles, front }, lights }` and `sky`.

## 5. How to add things

* **A room.** Add a function in `src/rooms.js` (collision, `ent`, `door`, `zone`, `mapX/Y/W/H`), write a
  painter beside `road.mjs` / `hall.mjs` that returns `{ back, tiles, front, lights }`, register it in
  `tools/bake.mjs`, add parallax for its theme in `drawSky`, bake. Keep rooms under about 3000 px wide.
* **A weapon.** Add it to `WEAPONS` in `tools/art/hero.mjs` (class, reach, how it is drawn) and to `WEAPONS`
  in `src/state.js` (name, attack, text), bake. The icon and smear come from the same definition.
* **An enemy.** Follow `zombie.mjs`: a skeleton, hand-pixelled head / hands / feet, keyed animations with
  durations, baked root motion so feet stay planted; behaviour in `src/enemies.js`; stats in `ZOMBIES`.
  New enemy families should get their own file and their own update function, not more branches in the
  zombie code.
* **An ability.** Add it to `RELICS` in `src/state.js`, bake a `relic_<id>` sprite in `props.mjs`, place it
  with `r.ent('relic', x, y, { abil: '<id>' })`, and test `G.save.abil.<id>` where the move lives in
  `updatePlayer`. A seal with `needs: '<id>'` is gone once that relic is held. The first one is built: the
  Raven Step (a second jump in the air), on the far side of the Grand Entrance's ground floor. It opens the
  ringer's perch above the balcony, where the rapier now lies.

## 6. The critic process, and what the critics said

The owner asked for three critics with thirty years' experience each (pixel art and environments; animation;
character and enemy design) to gate the work. They are run as review agents that look at sprite sheets and
gameplay screenshots and write a verdict, scores and ranked issues with concrete fixes. Four fix streams with
strict file ownership (environments; hero; enemies and gore; UI and runtime) then work the issues in parallel.

| | Round 1 | Round 2 |
|---|---|---|
| Environments | 4 | 7 |
| Sprite craft | 5.5 | 7.5 |
| Readability | 5.5 | 7 |
| HUD and menu | 3.5 | 8.5 |
| Hero design | 4 | 7.5 |
| Enemy design and variety | 3 | 7 |
| Weapons and smears | 4 | 7.5 |
| Gore and effects | 4 | 7 |
| Pickups and icons | 4 | 7.5 |
| Locomotion | 5 | 7.5 |
| Attacks | 4 | 8.5 |
| Reactions and death | 3 | 8 |
| Enemy animation | 4 | 7 |
| Secondary motion | 5 | 8 |

Both rounds ended REVISE from all three; round 2 was "narrowly". A third, focused fix pass then addressed
the items they said blocked a sign-off (section 7 lists what it did). **The critics have not re-scored after
that third pass**, at the owner's instruction to finish and merge. Treat the slice as "round 2 plus fixes",
not as passed.

Lessons for the next person running this loop:

* It works. Round 1 was a competent procedural first pass; the critics' insistence on hand-authored set
  pieces, separate enemy skeletons and keyed animation is what changed its character.
* Four parallel fix streams exhaust a 5-hour usage window in well under an hour, and a cut-off stream leaves
  half-edited files. Tell every stream to work in checkpoints that keep the bake and the game running.
  Resuming a stream that already holds a very large context is far more expensive than starting a fresh,
  narrowly scoped one that reads the critic's file.
* Give each stream exact file ownership and forbid commits; one integrator bakes, tests and commits.

## 7. Known issues and open critic items

**Arms and familiars, the second pass (20 December 2026), left open** (see `docs/ARMS.md`):

* The Bone Hound familiar is still small beside him (about 24 x 16; the veteran asked for knee height). The other
  creatures were not redrawn either; the moon's rim (`rimOf` in `src/familiars.js`) is what cuts them out of the wall.
* The book shows a weapon as its 16 px icon; the veteran asked for it at twice the size in the page's free half.
* Two names of the first forging speak of another affliction than the arm carries (Rimecrack burns, Cindersliver
  bleeds): the first forging's names are fixed. Second-forging names were corrected in `upgrade()`.
* The other weapon still waits for the whole of a swing (the owner's two-weapon rule); its press is now kept until then.
* Fists have no mechanic of their own (the designer suggested a third-jab cross). A weapon out on a Gyre can still be swung.
* Flying blades all hang at the same place behind his shoulder.
* From the critics' last round, none blocking: the rings a familiar sends out (bless, ward, cry) are drawn wholly in front
  of him; Nova's first two frames read as a bullseye at his hip; The Last Watch has the plainest head of the sworn
  blades; a smite's number can still land on a fresh hit's; a stone dagger holds one ordinary foe about three quarters of
  the time; thrown knives and stars at their 12-tick cancel match a sword from range; the flail's head does not lag its
  handle; `tools/check_arms.mjs` has no floor for a head's size against its haft.

**Boss victory, relics and machines (18 December 2026), left open:**

* No camera pan to the gates a machine opens.
* A city key's "WILL OPEN" text does not change once the gate is open.
* The music is not ducked under the plate.
* The corpse's runes do not dim when the soul leaves.
* The gold +N on the orb's XP is unlabelled.
* The machines' round-1 fixes were never shown to the critics again.

**The third fix pass (after critic round 2) was cut short at the owner's instruction to merge.** What it did:

* *Hero: finished and reported.* Coat ramp lifted one step with a lit chest plane, near sleeve and leading
  skirt edge and designed fold masses; a jump with push-off, lead-knee breakdown and a held rise; slash and
  heavy cuts that square the chest and lean in; long blades carried on the shoulder two-handed (`_L`
  variants of idle, run, turn, stop, jump, apex, fall, land, crouch, dash); a six-frame rotating `deathAir`;
  the scarf settles on spawn; afterimages are two dark blue ghosts. Still open there: the chest turn on the
  slash is subtle, hurt and flinch stay one-handed, the dead scarf tail is a rigid bar.
* *UI: finished.* Flame glows are a small amber checker hugging each flame, the death screen closes with two
  solid bands instead of a dot mesh, touch controls show from the start on touch devices, the status
  portrait holds the equipped weapon.
* *Enemies and blood: stopped part-way, not reported, not reviewed.* What is in the tree runs clean. Visible
  in play: the Gravewalker is grave-green with darker rags, the Gate Corpse has an iron helm and a halberd
  stub. Not confirmed: the Mourner's hair over the face and its severed head, the headless rest poses in the
  whole-body deaths, the Mourner's gliding walk, per-kind death / hurt / rise timing, the density of airborne
  blood, and a distinct thrust kill. Check each against `critic_design_r2` and `critic_anim_r2` items below.
* *Environments: stopped part-way, not reported, not reviewed.* The far castle was reworked (lighter, with
  form, visible as a whole). Not confirmed: the rim light agreeing with the moon in every view, cast light
  that still reads as decals (the stripe on the gallery column, window shafts clipped at the dado, notched
  candle pools, the drum tower's banding), and the near drawbridge chain crossing the hero's chest.

The critics' round-2 blocking items, for whoever runs the next review:

1. Pixel art: flame glow speckle (fixed), castle crag and rim light (partly), hero coat too dark (fixed),
   cast light as decals (open), overlays over the hero: chain, afterimage, death mesh (two of three fixed).
2. Design: Gravewalker palette (fixed), Mourner's face (unconfirmed), Gate Corpse helm, haft and legs
   (helm and haft fixed, legs unconfirmed), hero contrast and smear posture (mostly fixed), blood as red
   rain (unconfirmed).
3. Animation: headless corpses (unconfirmed), jump rise (fixed), Mourner walk (unconfirmed), one
   performance across three skeletons (unconfirmed), claymore weight (fixed).

Also open:

* **Nobody has heard the game.** Effects and music are synthesised and were only checked for errors. They
  need a listening pass on real speakers and a phone.
* **Not tested on a real iPhone or with real controllers.** Scaling, safe areas, touch and the gamepad code
  were exercised in headless Chrome and by mocked pads only. `?paddebug` exists for the first real test.
* Candle light pools go out with their candle (fixed: drawPools in src/enemies.js skips a broken candle's patch).
* Stair treads: collision stays a smooth 45-degree ramp, but the hero is drawn standing on the painted tread under him (treadDy in src/world.js; `r.treads` is the tread phase, 4 for composed rooms, 0 for the baked hall and road). Walking foes get the same (drawFoes in src/foes.js); bosses and the old zombie roster are left on the ramp.
* The thrust lunge now carries the hurt box forward with the shoulders (hbox in src/player.js).
* The bat sprite is baked but unused. Tumbling heads are constructed at eight angles rather than pixelled.
* Missing hero animations the animation critic listed for later: second combo cut, air down-cut, stair
  climb, sheathe, chest-open and pickup beats, a level-up beat.
* The area design follows the genre's classic opening (road, drawbridge, a hall where the dead rise). The
  castle's own identity is the bell device: keep building on it.

## 8. What to build next, in order

1. **Listen and play on real hardware**, then fix what that turns up (section 7).
2. **Engine for a whole castle**: ability flags and gates (done: `RELICS`, the Raven Step), save rooms, warp rooms, a merchant, sub-weapons
   and spells on mana, many-room transitions, the full castle map with save and warp marks, bestiary and
   item ledger, a boss framework (phases, tells, arena locks, a life bar).
3. **Gear system**: weapon classes beyond the four here, armour, helms, capes, rings, with drawn icons and
   blade sprites; hand-named pieces expanded by material and enchantment tiers towards the 800.
4. **Areas in batches of three or four**, each with its enemies, boss, music and ability, following
   `docs/CASTLE_PLAN.md`, each batch through the critic loop before it merges. The Marble Cloister, the
   Undercroft and the Royal Chapel come first; the Raven Step and the Black Iron Sigil open the two sealed
   ways already in the Grand Entrance.

## 9. Standing rules from the owner

* Straker keeps his small man bun at the back of the crown, the buzzed undercut, the stubbled square jaw, a man's
  build (`drawTorso` in `tools/art/hero.mjs`: no pinched waist, no curve on the chest) and the long **purple** scarf
  with its slim wrap at the neck (`drawWrap`, painted only in `HERO.scarf`, which the game recolours for other scarves).
* Lots of blood, gore and severed limbs when enemies die.
* Detailed sprites at about 64 px for the hero; award-level pixel art that nobody would take for filler.
* Controllers over Bluetooth (Xbox, PlayStation, 8BitDo Micro) on desktop and phone, always.
* The map is the genre's classic grid of screens. The final boss is the Dark Lord Velscour, in his throne
  room at the top of the tower above the keep of Castle Velscour.
* Everything original: no copied characters, sprites, maps or music.

## Area art collections by ChatGPT

ChatGPT added the following optional collections to this repository. They are baked with the game's JavaScript pixel tools. Existing room layouts, collision and startup loading are unchanged. Claude can use the PNG and JSON pairs directly or move selected pieces into the active area painters.

### Using and extending a collection

* Run `node tools/bake_collections.mjs oubliette --export` from the root. Substitute any collection ID below, or omit the ID to check all collections together. The optional export writes individual PNGs and a contact sheet under `export/<id>/`. Commit the source and both files in `assets/collections/`. The normal game bake does not regenerate this supplemental directory.
* Each JSON uses atlas pixel coordinates and a src relative to assets. Look up the frame by name, crop its x, y, w, h, and subtract ox, oy from the desired anchor. For runtime loading, register the JSON under a distinct lazy key in the atlas table before calling need. Keep the existing tiles and deco keys intact. For static rooms, use the painter outputs directly before slicing room layers.
* Repeat a single 128 × 128 wall on both axes with nearest sampling. Make a pattern from the cropped frame only. Keep phase in world coordinates across strips. In generated rooms put the selected untrimmed wall in the theme atlas and set r.backF to its name. Preserve openings, light masks and sky.
* Props use center bottom for floor and wall, center top for ceil. Feed the selected entries to decoPack with the area's current props. Leave space for Straker, keep overhead pieces six tiles above the floor and protect doors, pickups and save points.
* Ledges use zero-based q indices in the order listed below. The six suffixes l, m, a, c, r, s follow cutPlat and layPlat in tools/art/plats.mjs. Five-tile PNGs are examples. Row 0 is the walking line, 16 pixels per tile. Keep the deep clearance in rows, provide chainTile for suspended runs and preserve existing q indices by appending kinds before baking. Use the room grid for collision.
* The first ten Oubliette pieces per category come from pitWalls, pitProps and pitLedges in tools/art/collections. Other pieces use paint.mjs and the area's profile JSON. Start with the silhouette and the local material. The nine hex rows describe a nine-pixel-wide device, high bit on the left. The eight profile samples shape mouldings and vessels. Add new structural drawing cases when a new shape is needed. Keep upper-right rim lights, grouped chips and plum occlusion. Change the support structure before the trim. Never enlarge a small sprite to fill a bigger opening.
* Inspect at 1x beside Straker, then at 3x for seams. Check a two-by-two wall repeat and ledge lengths 1, 2, 3 and 5. The collection bake checks palette, alpha, duplicate pixels, dimensions and walk lines through 24 tiles. After placing in rooms, run the normal bake and tools/shot.mjs on desktop and touch. Check darkness, approach from below, and overlap with moving objects.

### The Oubliette (`oubliette`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/oubliette.png` and `oubliette.json`. Source profile in `tools/art/collections/oubliette.json`. Pair cold iron rings with blunt locking bars. Let the chain hang in open air and collect green seepage under the stone.

* Walls — weeping, basalt, lacing, riveted, floodline, grates, oldBond, blindArcade, tally, vaultSeal, shackle_clinker, shackle_tracery, shackle_diamonds, shackle_pilasters, shackle_studs, shackle_trellis, shackle_scales, shackle_courses, shackle_festoon, shackle_mosaic
* Props — wardKeys (wall), curfew (wall), saintsCage (wall), outflow (floor), ragBell (wall), stolenGrain (floor), balance (ceil), lastTransit (floor), cisternTap (wall), rollCall (floor), shackle_shrine (floor), shackle_pennon (wall), shackle_crest (wall), shackle_lectern (floor), shackle_pendulum (ceil), shackle_frieze (wall), shackle_triptych (wall), shackle_pier (floor), shackle_vessel (floor), shackle_chimes (ceil)
* Ledges q0–q19 — drawbridge, sluice, ossuary, winch, spillway, gallows, vault, tollbell, portcullis, seepstone, shackle_corbel, shackle_inlay, shackle_ribs, shackle_chains, shackle_seal, shackle_balusters, shackle_apron, shackle_bridge, shackle_vault, shackle_pendants

### Marble Cloister (`cloister`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/cloister.png` and `cloister.json`. Source profile in `tools/art/collections/cloister.json`. Plant ivy in the joints of the marble and let the trefoil open into the empty space between columns.

* Walls — trefoil_rubble, trefoil_glazed, trefoil_lacing, trefoil_rivets, trefoil_weir, trefoil_grates, trefoil_lattice, trefoil_choir, trefoil_memory, trefoil_seals, trefoil_clinker, trefoil_tracery, trefoil_diamonds, trefoil_pilasters, trefoil_studs, trefoil_trellis, trefoil_scales, trefoil_courses, trefoil_festoon, trefoil_mosaic
* Props — trefoil_standard (wall), trefoil_reliquary (floor), trefoil_fallenColumnBay (wall), trefoil_tombBay (floor), trefoil_steleBay (wall), trefoil_balance (ceil), trefoil_brokenStatueBay (floor), trefoil_coffer (floor), trefoil_sundialBay (wall), trefoil_canopy (ceil), trefoil_lionBay (floor), trefoil_pennon (wall), trefoil_crest (wall), trefoil_urnLidBay (floor), trefoil_pendulum (ceil), trefoil_lilyTroughBay (floor), trefoil_topiaryBay (floor), trefoil_pier (floor), trefoil_birdbathBay (floor), trefoil_chimes (ceil)
* Ledges q0–q19 — trefoil_console, trefoil_fretwork, trefoil_scallop, trefoil_cradle, trefoil_comb, trefoil_keystone, trefoil_arcade, trefoil_tassel, trefoil_beams, trefoil_lattice, trefoil_corbel, trefoil_inlay, trefoil_ribs, trefoil_chains, trefoil_seal, trefoil_balusters, trefoil_apron, trefoil_bridge, trefoil_vault, trefoil_pendants

### The Undercroft (`undercroft`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/undercroft.png` and `undercroft.json`. Source profile in `tools/art/collections/undercroft.json`. Set wide hoops around oak staves. Let the weight of the stores show in short stone feet.

* Walls — cask_rubble, cask_glazed, cask_lacing, cask_rivets, cask_weir, cask_grates, cask_lattice, cask_choir, cask_memory, cask_seals, cask_clinker, cask_tracery, cask_diamonds, cask_pilasters, cask_studs, cask_trellis, cask_scales, cask_courses, cask_festoon, cask_mosaic
* Props — cask_standard (wall), cask_reliquary (floor), cask_blockBay (wall), cask_caskTapBay (floor), cask_oilJarsBay (wall), cask_balance (ceil), cask_kegBay (floor), cask_coffer (floor), cask_kegStackBay (wall), cask_canopy (ceil), cask_cartBay (floor), cask_pennon (wall), cask_crest (wall), cask_sackOpenBay (floor), cask_pendulum (ceil), cask_saltBinBay (floor), cask_rootCrateBay (floor), cask_pier (floor), cask_cheeseRackBay (floor), cask_chimes (ceil)
* Ledges q0–q19 — cask_console, cask_fretwork, cask_scallop, cask_cradle, cask_comb, cask_keystone, cask_arcade, cask_tassel, cask_beams, cask_lattice, cask_corbel, cask_inlay, cask_ribs, cask_chains, cask_seal, cask_balusters, cask_apron, cask_bridge, cask_vault, cask_pendants

### Royal Chapel (`chapel`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/chapel.png` and `chapel.json`. Source profile in `tools/art/collections/chapel.json`. Carry the lily from the altar to the hem of the choir cloth. Save the gold for narrow edges against wine red.

* Walls — lily_rubble, lily_glazed, lily_lacing, lily_rivets, lily_weir, lily_grates, lily_lattice, lily_choir, lily_memory, lily_seals, lily_clinker, lily_tracery, lily_diamonds, lily_pilasters, lily_studs, lily_trellis, lily_scales, lily_courses, lily_festoon, lily_mosaic
* Props — lily_standard (wall), lily_reliquary (floor), lily_gloryBay (wall), lily_prieDieuBay (floor), lily_hymnBoardBay (wall), lily_balance (ceil), lily_reliquaryBay (floor), lily_coffer (floor), lily_fontBay (wall), lily_canopy (ceil), lily_triptychBay (floor), lily_pennon (wall), lily_crest (wall), lily_poorBoxBay (floor), lily_pendulum (ceil), lily_brassBay (floor), lily_organBay (floor), lily_pier (floor), lily_vestChestBay (floor), lily_chimes (ceil)
* Ledges q0–q19 — lily_console, lily_fretwork, lily_scallop, lily_cradle, lily_comb, lily_keystone, lily_arcade, lily_tassel, lily_beams, lily_lattice, lily_corbel, lily_inlay, lily_ribs, lily_chains, lily_seal, lily_balusters, lily_apron, lily_bridge, lily_vault, lily_pendants

### The Long Library (`stacks`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/stacks.png` and `stacks.json`. Source profile in `tools/art/collections/stacks.json`. Use gilded page edges and staggered oak shelves. Break the straight lines with a spread volume.

* Walls — codex_rubble, codex_glazed, codex_lacing, codex_rivets, codex_weir, codex_grates, codex_lattice, codex_choir, codex_memory, codex_seals, codex_clinker, codex_tracery, codex_diamonds, codex_pilasters, codex_studs, codex_trellis, codex_scales, codex_courses, codex_festoon, codex_mosaic
* Props — codex_standard (wall), codex_reliquary (floor), codex_chairBay (wall), codex_tallPileBay (floor), codex_planChestBay (wall), codex_balance (ceil), codex_trolleyBay (floor), codex_coffer (floor), codex_cardCabinetBay (wall), codex_canopy (ceil), codex_scrollRackBay (floor), codex_pennon (wall), codex_crest (wall), codex_stepsBay (floor), codex_pendulum (ceil), codex_bookCrateBay (floor), codex_armillaryBay (floor), codex_pier (floor), codex_deskBay (floor), codex_chimes (ceil)
* Ledges q0–q19 — codex_console, codex_fretwork, codex_scallop, codex_cradle, codex_comb, codex_keystone, codex_arcade, codex_tassel, codex_beams, codex_lattice, codex_corbel, codex_inlay, codex_ribs, codex_chains, codex_seal, codex_balusters, codex_apron, codex_bridge, codex_vault, codex_pendants

### Alchemist's Laboratory (`lab`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/lab.png` and `lab.json`. Source profile in `tools/art/collections/lab.json`. Keep the retort neck thin. Leave one clear band between the meniscus and the metal neck.

* Walls — retort_rubble, retort_glazed, retort_lacing, retort_rivets, retort_weir, retort_grates, retort_lattice, retort_choir, retort_memory, retort_seals, retort_clinker, retort_tracery, retort_diamonds, retort_pilasters, retort_studs, retort_trellis, retort_scales, retort_courses, retort_festoon, retort_mosaic
* Props — retort_standard (wall), retort_reliquary (floor), retort_crystalBay (wall), retort_specimenJarBay (floor), retort_homunculusBay (wall), retort_balance (ceil), retort_jarClusterBay (floor), retort_coffer (floor), retort_bellowsBay (wall), retort_canopy (ceil), retort_reagentChestBay (floor), retort_pennon (wall), retort_crest (wall), retort_balanceBay (floor), retort_pendulum (ceil), retort_slateBay (floor), retort_carboyBay (floor), retort_pier (floor), retort_mortarBay (floor), retort_chimes (ceil)
* Ledges q0–q19 — retort_console, retort_fretwork, retort_scallop, retort_cradle, retort_comb, retort_keystone, retort_arcade, retort_tassel, retort_beams, retort_lattice, retort_corbel, retort_inlay, retort_ribs, retort_chains, retort_seal, retort_balusters, retort_apron, retort_bridge, retort_vault, retort_pendants

### Drowned Aqueduct (`aqueduct`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/aqueduct.png` and `aqueduct.json`. Source profile in `tools/art/collections/aqueduct.json`. Carry three falling threads down an arch. Break their reflection into short bands above the water.

* Walls — cascade_rubble, cascade_glazed, cascade_lacing, cascade_rivets, cascade_weir, cascade_grates, cascade_lattice, cascade_choir, cascade_memory, cascade_seals, cascade_clinker, cascade_tracery, cascade_diamonds, cascade_pilasters, cascade_studs, cascade_trellis, cascade_scales, cascade_courses, cascade_festoon, cascade_mosaic
* Props — cascade_standard (wall), cascade_reliquary (floor), cascade_netPoleBay (wall), cascade_sluiceGateBay (floor), cascade_reedsBay (wall), cascade_balance (ceil), cascade_pumpBay (floor), cascade_coffer (floor), cascade_bollardBay (wall), cascade_canopy (ceil), cascade_anchorBay (floor), cascade_pennon (wall), cascade_crest (wall), cascade_eelTrapsBay (floor), cascade_pendulum (ceil), cascade_riverGodBay (floor), cascade_mossyBarrelBay (floor), cascade_pier (floor), cascade_mossRockBay (floor), cascade_chimes (ceil)
* Ledges q0–q19 — cascade_console, cascade_fretwork, cascade_scallop, cascade_cradle, cascade_comb, cascade_keystone, cascade_arcade, cascade_tassel, cascade_beams, cascade_lattice, cascade_corbel, cascade_inlay, cascade_ribs, cascade_chains, cascade_seal, cascade_balusters, cascade_apron, cascade_bridge, cascade_vault, cascade_pendants

### Ossuary Catacombs (`ossuary`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/ossuary.png` and `ossuary.json`. Source profile in `tools/art/collections/ossuary.json`. Hollow out both sockets and leave the jaw narrow. Keep the bone one step below Straker’s face.

* Walls — deathmask_rubble, deathmask_glazed, deathmask_lacing, deathmask_rivets, deathmask_weir, deathmask_grates, deathmask_lattice, deathmask_choir, deathmask_memory, deathmask_seals, deathmask_clinker, deathmask_tracery, deathmask_diamonds, deathmask_pilasters, deathmask_studs, deathmask_trellis, deathmask_scales, deathmask_courses, deathmask_festoon, deathmask_mosaic
* Props — deathmask_standard (wall), deathmask_reliquary (floor), deathmask_charnelCartBay (wall), deathmask_coffinTrestlesBay (floor), deathmask_spadeMoundBay (wall), deathmask_balance (ceil), deathmask_coffinStackBay (floor), deathmask_coffer (floor), deathmask_femurBundleBay (wall), deathmask_canopy (ceil), deathmask_bierBay (floor), deathmask_pennon (wall), deathmask_crest (wall), deathmask_urnsBay (floor), deathmask_pendulum (ceil), deathmask_headstonesBay (floor), deathmask_bellPostBay (floor), deathmask_pier (floor), deathmask_ossuaryBoxesBay (floor), deathmask_chimes (ceil)
* Ledges q0–q19 — deathmask_console, deathmask_fretwork, deathmask_scallop, deathmask_cradle, deathmask_comb, deathmask_keystone, deathmask_arcade, deathmask_tassel, deathmask_beams, deathmask_lattice, deathmask_corbel, deathmask_inlay, deathmask_ribs, deathmask_chains, deathmask_seal, deathmask_balusters, deathmask_apron, deathmask_bridge, deathmask_vault, deathmask_pendants

### The Armoury (`armoury`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/armoury.png` and `armoury.json`. Source profile in `tools/art/collections/armoury.json`. Set the heater shield point down and carry its ribs into riveted steel. Use scarlet cloth between plates.

* Walls — heater_rubble, heater_glazed, heater_lacing, heater_rivets, heater_weir, heater_grates, heater_lattice, heater_choir, heater_memory, heater_seals, heater_clinker, heater_tracery, heater_diamonds, heater_pilasters, heater_studs, heater_trellis, heater_scales, heater_courses, heater_festoon, heater_mosaic
* Props — heater_standard (wall), heater_reliquary (floor), heater_shotPileBay (wall), heater_mailStandBay (floor), heater_armourerBenchBay (wall), heater_balance (ceil), heater_crossbowRackBay (floor), heater_coffer (floor), heater_boltCrateBay (wall), heater_canopy (ceil), heater_shieldStackBay (floor), heater_pennon (wall), heater_crest (wall), heater_ballistaBay (floor), heater_pendulum (ceil), heater_armsChestBay (floor), heater_anvilBay (floor), heater_pier (floor), heater_quenchTubBay (floor), heater_chimes (ceil)
* Ledges q0–q19 — heater_console, heater_fretwork, heater_scallop, heater_cradle, heater_comb, heater_keystone, heater_arcade, heater_tassel, heater_beams, heater_lattice, heater_corbel, heater_inlay, heater_ribs, heater_chains, heater_seal, heater_balusters, heater_apron, heater_bridge, heater_vault, heater_pendants

### Thorn Conservatory (`conservatory`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/conservatory.png` and `conservatory.json`. Source profile in `tools/art/collections/conservatory.json`. Branch the leaf clusters outwards and turn the bud back toward the glass roof. Leave holes between the leaves.

* Walls — bud_rubble, bud_glazed, bud_lacing, bud_rivets, bud_weir, bud_grates, bud_lattice, bud_choir, bud_memory, bud_seals, bud_clinker, bud_tracery, bud_diamonds, bud_pilasters, bud_studs, bud_trellis, bud_scales, bud_courses, bud_festoon, bud_mosaic
* Props — bud_standard (wall), bud_reliquary (floor), bud_sundewBay (wall), bud_agavePotBay (floor), bud_pottingBenchBay (wall), bud_balance (ceil), bud_tallUrnIvyBay (floor), bud_coffer (floor), bud_clochesBay (wall), bud_canopy (ceil), bud_flytrapBay (floor), bud_pennon (wall), bud_crest (wall), bud_bellJarBay (floor), bud_pendulum (ceil), bud_orangeTreeBay (floor), bud_wateringCanBay (floor), bud_pier (floor), bud_wheelbarrowBay (floor), bud_chimes (ceil)
* Ledges q0–q19 — bud_console, bud_fretwork, bud_scallop, bud_cradle, bud_comb, bud_keystone, bud_arcade, bud_tassel, bud_beams, bud_lattice, bud_corbel, bud_inlay, bud_ribs, bud_chains, bud_seal, bud_balusters, bud_apron, bud_bridge, bud_vault, bud_pendants

### The Menagerie (`menagerie`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/menagerie.png` and `menagerie.json`. Source profile in `tools/art/collections/menagerie.json`. Keep the four toes separate on the cage signs. Space the oak uprights for a glimpse of the pen beyond.

* Walls — paw_rubble, paw_glazed, paw_lacing, paw_rivets, paw_weir, paw_grates, paw_lattice, paw_choir, paw_memory, paw_seals, paw_clinker, paw_tracery, paw_diamonds, paw_pilasters, paw_studs, paw_trellis, paw_scales, paw_courses, paw_festoon, paw_mosaic
* Props — paw_standard (wall), paw_reliquary (floor), paw_slopBay (wall), paw_kennelBay (floor), paw_hornSkullBay (wall), paw_balance (ceil), paw_baleBay (floor), paw_coffer (floor), paw_bucketBay (wall), paw_canopy (ceil), paw_nestBay (floor), paw_pennon (wall), paw_crest (wall), paw_blockBay (floor), paw_pendulum (ceil), paw_whipsBay (floor), paw_sacksBay (floor), paw_pier (floor), paw_bonesBay (floor), paw_chimes (ceil)
* Ledges q0–q19 — paw_console, paw_fretwork, paw_scallop, paw_cradle, paw_comb, paw_keystone, paw_arcade, paw_tassel, paw_beams, paw_lattice, paw_corbel, paw_inlay, paw_ribs, paw_chains, paw_seal, paw_balusters, paw_apron, paw_bridge, paw_vault, paw_pendants

### Gallery of Mirrors (`mirrors`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/mirrors.png` and `mirrors.json`. Source profile in `tools/art/collections/mirrors.json`. Use a broken diagonal reflection inside each faceted bezel. Preserve dark glass beside the glint.

* Walls — facet_rubble, facet_glazed, facet_lacing, facet_rivets, facet_weir, facet_grates, facet_lattice, facet_choir, facet_memory, facet_seals, facet_clinker, facet_tracery, facet_diamonds, facet_pilasters, facet_studs, facet_trellis, facet_scales, facet_courses, facet_festoon, facet_mosaic
* Props — facet_standard (wall), facet_reliquary (floor), facet_masksBay (wall), facet_stanchionsBay (floor), facet_ovalBay (wall), facet_balance (ceil), facet_chaiseBay (floor), facet_coffer (floor), facet_vaseBay (wall), facet_canopy (ceil), facet_portraitBay (floor), facet_pennon (wall), facet_crest (wall), facet_fallenBay (floor), facet_pendulum (ceil), facet_emptyFrameBay (floor), facet_vanityBay (floor), facet_pier (floor), facet_sunburstBay (floor), facet_chimes (ceil)
* Ledges q0–q19 — facet_console, facet_fretwork, facet_scallop, facet_cradle, facet_comb, facet_keystone, facet_arcade, facet_tassel, facet_beams, facet_lattice, facet_corbel, facet_inlay, facet_ribs, facet_chains, facet_seal, facet_balusters, facet_apron, facet_bridge, facet_vault, facet_pendants

### The Foundry (`foundry`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/foundry.png` and `foundry.json`. Source profile in `tools/art/collections/foundry.json`. Raise heat curls from a blunt crucible. Use the ember ramp sparingly on the iron supports.

* Walls — crucible_rubble, crucible_glazed, crucible_lacing, crucible_rivets, crucible_weir, crucible_grates, crucible_lattice, crucible_choir, crucible_memory, crucible_seals, crucible_clinker, crucible_tracery, crucible_diamonds, crucible_pilasters, crucible_studs, crucible_trellis, crucible_scales, crucible_courses, crucible_festoon, crucible_mosaic
* Props — crucible_standard (wall), crucible_reliquary (floor), crucible_grindstoneBay (wall), crucible_mouldsBay (floor), crucible_quenchBay (wall), crucible_balance (ceil), crucible_pigsBay (floor), crucible_coffer (floor), crucible_slagBay (wall), crucible_canopy (ceil), crucible_rackBay (floor), crucible_pennon (wall), crucible_crest (wall), crucible_coalBay (floor), crucible_pendulum (ceil), crucible_crucibleBay (floor), crucible_barrowBay (floor), crucible_pier (floor), crucible_bellBay (floor), crucible_chimes (ceil)
* Ledges q0–q19 — crucible_console, crucible_fretwork, crucible_scallop, crucible_cradle, crucible_comb, crucible_keystone, crucible_arcade, crucible_tassel, crucible_beams, crucible_lattice, crucible_corbel, crucible_inlay, crucible_ribs, crucible_chains, crucible_seal, crucible_balusters, crucible_apron, crucible_bridge, crucible_vault, crucible_pendants

### Clockwork Tower (`clock`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/clock.png` and `clock.json`. Source profile in `tools/art/collections/clock.json`. Keep the pin hole open and stagger the gear teeth. Tie the hanging weights to the supporting shaft.

* Walls — ratchet_rubble, ratchet_glazed, ratchet_lacing, ratchet_rivets, ratchet_weir, ratchet_grates, ratchet_lattice, ratchet_choir, ratchet_memory, ratchet_seals, ratchet_clinker, ratchet_tracery, ratchet_diamonds, ratchet_pilasters, ratchet_studs, ratchet_trellis, ratchet_scales, ratchet_courses, ratchet_festoon, ratchet_mosaic
* Props — ratchet_standard (wall), ratchet_reliquary (floor), ratchet_winderBay (wall), ratchet_bigGearBay (floor), ratchet_hourglassBay (wall), ratchet_balance (ceil), ratchet_gearStackBay (floor), ratchet_coffer (floor), ratchet_weightsBay (wall), ratchet_canopy (ceil), ratchet_cogCrateBay (floor), ratchet_pennon (wall), ratchet_crest (wall), ratchet_springBay (floor), ratchet_pendulum (ceil), ratchet_dialBay (floor), ratchet_oilBay (floor), ratchet_pier (floor), ratchet_benchBay (floor), ratchet_chimes (ceil)
* Ledges q0–q19 — ratchet_console, ratchet_fretwork, ratchet_scallop, ratchet_cradle, ratchet_comb, ratchet_keystone, ratchet_arcade, ratchet_tassel, ratchet_beams, ratchet_lattice, ratchet_corbel, ratchet_inlay, ratchet_ribs, ratchet_chains, ratchet_seal, ratchet_balusters, ratchet_apron, ratchet_bridge, ratchet_vault, ratchet_pendants

### Frozen Observatory (`observatory`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/observatory.png` and `observatory.json`. Source profile in `tools/art/collections/observatory.json`. Let long ice splinters interrupt the quiet blue rings. Align the polar points to the vertical.

* Walls — polaris_rubble, polaris_glazed, polaris_lacing, polaris_rivets, polaris_weir, polaris_grates, polaris_lattice, polaris_choir, polaris_memory, polaris_seals, polaris_clinker, polaris_tracery, polaris_diamonds, polaris_pilasters, polaris_studs, polaris_trellis, polaris_scales, polaris_courses, polaris_festoon, polaris_mosaic
* Props — polaris_standard (wall), polaris_reliquary (floor), polaris_buttBay (wall), polaris_armillaryBay (floor), polaris_lecternBay (wall), polaris_balance (ceil), polaris_refractorBay (floor), polaris_coffer (floor), polaris_frostUrnBay (wall), polaris_canopy (ceil), polaris_lensesBay (floor), polaris_pennon (wall), polaris_crest (wall), polaris_quadrantBay (floor), polaris_pendulum (ceil), polaris_starChartBay (floor), polaris_chairBay (floor), polaris_pier (floor), polaris_booksBay (floor), polaris_chimes (ceil)
* Ledges q0–q19 — polaris_console, polaris_fretwork, polaris_scallop, polaris_cradle, polaris_comb, polaris_keystone, polaris_arcade, polaris_tassel, polaris_beams, polaris_lattice, polaris_corbel, polaris_inlay, polaris_ribs, polaris_chains, polaris_seal, polaris_balusters, polaris_apron, polaris_bridge, polaris_vault, polaris_pendants

### Outer Ramparts (`ramparts`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/ramparts.png` and `ramparts.json`. Source profile in `tools/art/collections/ramparts.json`. Use a broken parapet silhouette against the sky. Keep the pennants narrow enough to show the openings.

* Walls — merlon_rubble, merlon_glazed, merlon_lacing, merlon_rivets, merlon_weir, merlon_grates, merlon_lattice, merlon_choir, merlon_memory, merlon_seals, merlon_clinker, merlon_tracery, merlon_diamonds, merlon_pilasters, merlon_studs, merlon_trellis, merlon_scales, merlon_courses, merlon_festoon, merlon_mosaic
* Props — merlon_standard (wall), merlon_reliquary (floor), merlon_arbalestBay (wall), merlon_arrowsBay (floor), merlon_rainButtBay (wall), merlon_balance (ceil), merlon_shotBay (floor), merlon_coffer (floor), merlon_stakesBay (wall), merlon_canopy (ceil), merlon_shieldsBay (floor), merlon_pennon (wall), merlon_crest (wall), merlon_boltsBay (floor), merlon_pendulum (ceil), merlon_weedsBay (floor), merlon_merlonBay (floor), merlon_pier (floor), merlon_alarmBay (floor), merlon_chimes (ceil)
* Ledges q0–q19 — merlon_console, merlon_fretwork, merlon_scallop, merlon_cradle, merlon_comb, merlon_keystone, merlon_arcade, merlon_tassel, merlon_beams, merlon_lattice, merlon_corbel, merlon_inlay, merlon_ribs, merlon_chains, merlon_seal, merlon_balusters, merlon_apron, merlon_bridge, merlon_vault, merlon_pendants

### The Castle Keep (`keep`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/keep.png` and `keep.json`. Source profile in `tools/art/collections/keep.json`. Set three crown tips against oxblood. Repeat the band in the lintel and keep the central jewel clear.

* Walls — coronet_rubble, coronet_glazed, coronet_lacing, coronet_rivets, coronet_weir, coronet_grates, coronet_lattice, coronet_choir, coronet_memory, coronet_seals, coronet_clinker, coronet_tracery, coronet_diamonds, coronet_pilasters, coronet_studs, coronet_trellis, coronet_scales, coronet_courses, coronet_festoon, coronet_mosaic
* Props — coronet_standard (wall), coronet_reliquary (floor), coronet_trophyBay (wall), coronet_benchBay (floor), coronet_stagBay (wall), coronet_balance (ceil), coronet_lecternBay (floor), coronet_coffer (floor), coronet_caskBay (wall), coronet_canopy (ceil), coronet_wolfBay (floor), coronet_pennon (wall), coronet_crest (wall), coronet_paviseBay (floor), coronet_pendulum (ceil), coronet_lordBay (floor), coronet_chessBay (floor), coronet_pier (floor), coronet_feastBay (floor), coronet_chimes (ceil)
* Ledges q0–q19 — coronet_console, coronet_fretwork, coronet_scallop, coronet_cradle, coronet_comb, coronet_keystone, coronet_arcade, coronet_tassel, coronet_beams, coronet_lattice, coronet_corbel, coronet_inlay, coronet_ribs, coronet_chains, coronet_seal, coronet_balusters, coronet_apron, coronet_bridge, coronet_vault, coronet_pendants

### The Throne Spire (`spire`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/spire.png` and `spire.json`. Source profile in `tools/art/collections/spire.json`. Frame a dark disc above a blood red point. Leave the upper crescent open around the empty throne.

* Walls — eclipse_rubble, eclipse_glazed, eclipse_lacing, eclipse_rivets, eclipse_weir, eclipse_grates, eclipse_lattice, eclipse_choir, eclipse_memory, eclipse_seals, eclipse_clinker, eclipse_tracery, eclipse_diamonds, eclipse_pilasters, eclipse_studs, eclipse_trellis, eclipse_scales, eclipse_courses, eclipse_festoon, eclipse_mosaic
* Props — eclipse_standard (wall), eclipse_reliquary (floor), eclipse_swagBay (wall), eclipse_fontBay (floor), eclipse_demonSkullBay (wall), eclipse_balance (ceil), eclipse_gargoyleBay (floor), eclipse_coffer (floor), eclipse_urnBay (wall), eclipse_canopy (ceil), eclipse_sigilShieldBay (floor), eclipse_pennon (wall), eclipse_crest (wall), eclipse_hourglassBay (floor), eclipse_pendulum (ceil), eclipse_petalsBay (floor), eclipse_rosesBay (floor), eclipse_pier (floor), eclipse_portraitBay (floor), eclipse_chimes (ceil)
* Ledges q0–q19 — eclipse_console, eclipse_fretwork, eclipse_scallop, eclipse_cradle, eclipse_comb, eclipse_keystone, eclipse_arcade, eclipse_tassel, eclipse_beams, eclipse_lattice, eclipse_corbel, eclipse_inlay, eclipse_ribs, eclipse_chains, eclipse_seal, eclipse_balusters, eclipse_apron, eclipse_bridge, eclipse_vault, eclipse_pendants

### Integrating new areas

For the city and woods, start in `tools/art/collections/local.mjs`. The physical objects come from the Bellmourn and woods toolkits. In `scenes.mjs`, furnish builds alcoves around local objects from the existing area painters. Some related areas deliberately borrow furnishings using the source field. These collections share construction patterns across districts. For more variety draw a new trade object or support in its working pose before adding the district mark.

For a selected lazy pack, add the following inside `tools/bake.mjs` before the final write to art.json and run the game bake. Change the example ID to the area being placed. The existing loader keeps the PNG off the startup path.

```js
const id = 'barbican'
data.atlases['collection_' + id] = JSON.parse(fs.readFileSync('assets/collections/' + id + '.json', 'utf8'))
```

In the room renderer wait for `need('collection_barbican')` to return true before calling `draw(ctx, 'collection_barbican', 'portcullis_post', x, y)`. Redraw cached scenery when loading finishes. For platform use, append selected kinds to the area's existing painter before cutPlat, taking the run functions from paintSet followed by furnish. Keep existing ledges and their metadata. Gallowswood uses woods1 through woods6 for stretches and woods_sett and woods_crypt for secret rooms. Bellmourn is one town collection. The Gate of Phobos, Road, Grand Entrance and Library each have their own set.

### The Barbican (`barbican`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/barbican.png` and `barbican.json`. Source profile in `tools/art/collections/barbican.json`. Follow the gate slots with upright silver bars. Keep arches heavy where the winch would sit.

* Walls — portcullis_rubble, portcullis_glazed, portcullis_lacing, portcullis_rivets, portcullis_weir, portcullis_grates, portcullis_lattice, portcullis_choir, portcullis_memory, portcullis_seals, portcullis_clinker, portcullis_tracery, portcullis_diamonds, portcullis_pilasters, portcullis_studs, portcullis_trellis, portcullis_scales, portcullis_courses, portcullis_festoon, portcullis_mosaic
* Props — portcullis_post (floor), portcullis_pack (floor), portcullis_sign (wall), portcullis_feat0Bay (floor), portcullis_cartouche (wall), portcullis_axle (floor), portcullis_feat1Bay (floor), portcullis_store (floor), portcullis_feat2Bay (wall), portcullis_stakes (floor), portcullis_shrine (floor), portcullis_sheaves (floor), portcullis_perch (floor), portcullis_feat4Bay (floor), portcullis_fence (floor), portcullis_frieze (wall), portcullis_feat5Bay (floor), portcullis_toll (floor), portcullis_vessel (floor), portcullis_burden (floor)
* Ledges q0–q19 — portcullis_console, portcullis_fretwork, portcullis_scallop, portcullis_cradle, portcullis_comb, portcullis_keystone, portcullis_arcade, portcullis_tassel, portcullis_beams, portcullis_lattice, portcullis_corbel, portcullis_inlay, portcullis_ribs, portcullis_chains, portcullis_seal, portcullis_balusters, portcullis_apron, portcullis_bridge, portcullis_vault, portcullis_pendants

### The Chainmarket (`chainmarket`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/chainmarket.png` and `chainmarket.json`. Source profile in `tools/art/collections/chainmarket.json`. Set the trade pulley above the stall. Keep its rope channels readable against the canvas.

* Walls — pulley_rubble, pulley_glazed, pulley_lacing, pulley_rivets, pulley_weir, pulley_grates, pulley_lattice, pulley_choir, pulley_memory, pulley_seals, pulley_clinker, pulley_tracery, pulley_diamonds, pulley_pilasters, pulley_studs, pulley_trellis, pulley_scales, pulley_courses, pulley_festoon, pulley_mosaic
* Props — pulley_post (floor), pulley_pack (floor), pulley_sign (wall), pulley_feat0Bay (floor), pulley_cartouche (wall), pulley_axle (floor), pulley_feat1Bay (floor), pulley_store (floor), pulley_feat2Bay (wall), pulley_stakes (floor), pulley_shrine (floor), pulley_sheaves (floor), pulley_perch (floor), pulley_feat4Bay (floor), pulley_fence (floor), pulley_frieze (wall), pulley_feat5Bay (floor), pulley_toll (floor), pulley_vessel (floor), pulley_burden (floor)
* Ledges q0–q19 — pulley_console, pulley_fretwork, pulley_scallop, pulley_cradle, pulley_comb, pulley_keystone, pulley_arcade, pulley_tassel, pulley_beams, pulley_lattice, pulley_corbel, pulley_inlay, pulley_ribs, pulley_chains, pulley_seal, pulley_balusters, pulley_apron, pulley_bridge, pulley_vault, pulley_pendants

### The Cinder Quarter (`cinder`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/cinder.png` and `cinder.json`. Source profile in `tools/art/collections/cinder.json`. Break the burnt edges into leaning tongues of soot. Group the embers where the masonry meets the flue.

* Walls — forge_rubble, forge_glazed, forge_lacing, forge_rivets, forge_weir, forge_grates, forge_lattice, forge_choir, forge_memory, forge_seals, forge_clinker, forge_tracery, forge_diamonds, forge_pilasters, forge_studs, forge_trellis, forge_scales, forge_courses, forge_festoon, forge_mosaic
* Props — forge_post (floor), forge_pack (floor), forge_sign (wall), forge_feat0Bay (floor), forge_cartouche (wall), forge_axle (floor), forge_feat1Bay (floor), forge_store (floor), forge_feat2Bay (wall), forge_stakes (floor), forge_shrine (floor), forge_sheaves (floor), forge_perch (floor), forge_feat4Bay (floor), forge_fence (floor), forge_frieze (wall), forge_feat5Bay (floor), forge_toll (floor), forge_vessel (floor), forge_burden (floor)
* Ledges q0–q19 — forge_console, forge_fretwork, forge_scallop, forge_cradle, forge_comb, forge_keystone, forge_arcade, forge_tassel, forge_beams, forge_lattice, forge_corbel, forge_inlay, forge_ribs, forge_chains, forge_seal, forge_balusters, forge_apron, forge_bridge, forge_vault, forge_pendants

### The Rookeries (`rookeries`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/rookeries.png` and `rookeries.json`. Source profile in `tools/art/collections/rookeries.json`. Use hooked beaks and crossed timber braces. Let bright scraps of washing overlap the plaster.

* Walls — rook_rubble, rook_glazed, rook_lacing, rook_rivets, rook_weir, rook_grates, rook_lattice, rook_choir, rook_memory, rook_seals, rook_clinker, rook_tracery, rook_diamonds, rook_pilasters, rook_studs, rook_trellis, rook_scales, rook_courses, rook_festoon, rook_mosaic
* Props — rook_post (floor), rook_pack (floor), rook_sign (wall), rook_feat0Bay (floor), rook_cartouche (wall), rook_axle (floor), rook_feat1Bay (floor), rook_store (floor), rook_feat2Bay (wall), rook_stakes (floor), rook_shrine (floor), rook_sheaves (floor), rook_perch (floor), rook_feat4Bay (floor), rook_fence (floor), rook_frieze (wall), rook_feat5Bay (floor), rook_toll (floor), rook_vessel (floor), rook_burden (floor)
* Ledges q0–q19 — rook_console, rook_fretwork, rook_scallop, rook_cradle, rook_comb, rook_keystone, rook_arcade, rook_tassel, rook_beams, rook_lattice, rook_corbel, rook_inlay, rook_ribs, rook_chains, rook_seal, rook_balusters, rook_apron, rook_bridge, rook_vault, rook_pendants

### Barracks Ward (`barracks`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/barracks.png` and `barracks.json`. Source profile in `tools/art/collections/barracks.json`. Cut the double chevron into the red cloth. Align the sill joints to the cadence of the parade ground.

* Walls — chevron_rubble, chevron_glazed, chevron_lacing, chevron_rivets, chevron_weir, chevron_grates, chevron_lattice, chevron_choir, chevron_memory, chevron_seals, chevron_clinker, chevron_tracery, chevron_diamonds, chevron_pilasters, chevron_studs, chevron_trellis, chevron_scales, chevron_courses, chevron_festoon, chevron_mosaic
* Props — chevron_post (floor), chevron_pack (floor), chevron_sign (wall), chevron_feat0Bay (floor), chevron_cartouche (wall), chevron_axle (floor), chevron_feat1Bay (floor), chevron_store (floor), chevron_feat2Bay (wall), chevron_stakes (floor), chevron_shrine (floor), chevron_sheaves (floor), chevron_perch (floor), chevron_feat4Bay (floor), chevron_fence (floor), chevron_frieze (wall), chevron_feat5Bay (floor), chevron_toll (floor), chevron_vessel (floor), chevron_burden (floor)
* Ledges q0–q19 — chevron_console, chevron_fretwork, chevron_scallop, chevron_cradle, chevron_comb, chevron_keystone, chevron_arcade, chevron_tassel, chevron_beams, chevron_lattice, chevron_corbel, chevron_inlay, chevron_ribs, chevron_chains, chevron_seal, chevron_balusters, chevron_apron, chevron_bridge, chevron_vault, chevron_pendants

### The Bone Yards (`boneyards`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/boneyards.png` and `boneyards.json`. Source profile in `tools/art/collections/boneyards.json`. Pin pale shrouds under the grave marker and carve the recesses a step darker than bone.

* Walls — grave_rubble, grave_glazed, grave_lacing, grave_rivets, grave_weir, grave_grates, grave_lattice, grave_choir, grave_memory, grave_seals, grave_clinker, grave_tracery, grave_diamonds, grave_pilasters, grave_studs, grave_trellis, grave_scales, grave_courses, grave_festoon, grave_mosaic
* Props — grave_post (floor), grave_pack (floor), grave_sign (wall), grave_feat0Bay (floor), grave_cartouche (wall), grave_axle (floor), grave_feat1Bay (floor), grave_store (floor), grave_feat2Bay (wall), grave_stakes (floor), grave_shrine (floor), grave_sheaves (floor), grave_perch (floor), grave_feat4Bay (floor), grave_fence (floor), grave_frieze (wall), grave_feat5Bay (floor), grave_toll (floor), grave_vessel (floor), grave_burden (floor)
* Ledges q0–q19 — grave_console, grave_fretwork, grave_scallop, grave_cradle, grave_comb, grave_keystone, grave_arcade, grave_tassel, grave_beams, grave_lattice, grave_corbel, grave_inlay, grave_ribs, grave_chains, grave_seal, grave_balusters, grave_apron, grave_bridge, grave_vault, grave_pendants

### The Drowned Wharf (`wharf`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/wharf.png` and `wharf.json`. Source profile in `tools/art/collections/wharf.json`. Put the flukes over damp planks. Stain the lower joints where the waterline crosses the quay.

* Walls — anchor_rubble, anchor_glazed, anchor_lacing, anchor_rivets, anchor_weir, anchor_grates, anchor_lattice, anchor_choir, anchor_memory, anchor_seals, anchor_clinker, anchor_tracery, anchor_diamonds, anchor_pilasters, anchor_studs, anchor_trellis, anchor_scales, anchor_courses, anchor_festoon, anchor_mosaic
* Props — anchor_post (floor), anchor_pack (floor), anchor_sign (wall), anchor_feat0Bay (floor), anchor_cartouche (wall), anchor_axle (floor), anchor_feat1Bay (floor), anchor_store (floor), anchor_feat2Bay (wall), anchor_stakes (floor), anchor_shrine (floor), anchor_sheaves (floor), anchor_perch (floor), anchor_feat4Bay (floor), anchor_fence (floor), anchor_frieze (wall), anchor_feat5Bay (floor), anchor_toll (floor), anchor_vessel (floor), anchor_burden (floor)
* Ledges q0–q19 — anchor_console, anchor_fretwork, anchor_scallop, anchor_cradle, anchor_comb, anchor_keystone, anchor_arcade, anchor_tassel, anchor_beams, anchor_lattice, anchor_corbel, anchor_inlay, anchor_ribs, anchor_chains, anchor_seal, anchor_balusters, anchor_apron, anchor_bridge, anchor_vault, anchor_pendants

### Tanners' Steps (`tanners`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/tanners.png` and `tanners.json`. Source profile in `tools/art/collections/tanners.json`. Stretch a hide between the pegs. Keep its center slack and pull the four corners taut.

* Walls — hide_rubble, hide_glazed, hide_lacing, hide_rivets, hide_weir, hide_grates, hide_lattice, hide_choir, hide_memory, hide_seals, hide_clinker, hide_tracery, hide_diamonds, hide_pilasters, hide_studs, hide_trellis, hide_scales, hide_courses, hide_festoon, hide_mosaic
* Props — hide_post (floor), hide_pack (floor), hide_sign (wall), hide_feat0Bay (floor), hide_cartouche (wall), hide_axle (floor), hide_feat1Bay (floor), hide_store (floor), hide_feat2Bay (wall), hide_stakes (floor), hide_shrine (floor), hide_sheaves (floor), hide_perch (floor), hide_feat4Bay (floor), hide_fence (floor), hide_frieze (wall), hide_feat5Bay (floor), hide_toll (floor), hide_vessel (floor), hide_burden (floor)
* Ledges q0–q19 — hide_console, hide_fretwork, hide_scallop, hide_cradle, hide_comb, hide_keystone, hide_arcade, hide_tassel, hide_beams, hide_lattice, hide_corbel, hide_inlay, hide_ribs, hide_chains, hide_seal, hide_balusters, hide_apron, hide_bridge, hide_vault, hide_pendants

### Mages' Rise (`magesrise`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/magesrise.png` and `magesrise.json`. Source profile in `tools/art/collections/magesrise.json`. Cut the descending rune into cool marble. Keep the central violet line unbroken.

* Walls — rune_rubble, rune_glazed, rune_lacing, rune_rivets, rune_weir, rune_grates, rune_lattice, rune_choir, rune_memory, rune_seals, rune_clinker, rune_tracery, rune_diamonds, rune_pilasters, rune_studs, rune_trellis, rune_scales, rune_courses, rune_festoon, rune_mosaic
* Props — rune_post (floor), rune_pack (floor), rune_sign (wall), rune_feat0Bay (floor), rune_cartouche (wall), rune_axle (floor), rune_feat1Bay (floor), rune_store (floor), rune_feat2Bay (wall), rune_stakes (floor), rune_shrine (floor), rune_sheaves (floor), rune_perch (floor), rune_feat4Bay (floor), rune_fence (floor), rune_frieze (wall), rune_triptych (wall), rune_toll (floor), rune_vessel (floor), rune_burden (floor)
* Ledges q0–q19 — rune_console, rune_fretwork, rune_scallop, rune_cradle, rune_comb, rune_keystone, rune_arcade, rune_tassel, rune_beams, rune_lattice, rune_corbel, rune_inlay, rune_ribs, rune_chains, rune_seal, rune_balusters, rune_apron, rune_bridge, rune_vault, rune_pendants

### Dukes' Row (`dukesrow`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/dukesrow.png` and `dukesrow.json`. Source profile in `tools/art/collections/dukesrow.json`. Fan out the gilded feathers. Keep dark green cloth behind the carved tips.

* Walls — peacock_rubble, peacock_glazed, peacock_lacing, peacock_rivets, peacock_weir, peacock_grates, peacock_lattice, peacock_choir, peacock_memory, peacock_seals, peacock_clinker, peacock_tracery, peacock_diamonds, peacock_pilasters, peacock_studs, peacock_trellis, peacock_scales, peacock_courses, peacock_festoon, peacock_mosaic
* Props — peacock_post (floor), peacock_pack (floor), peacock_sign (wall), peacock_feat0Bay (floor), peacock_cartouche (wall), peacock_axle (floor), peacock_feat1Bay (floor), peacock_store (floor), peacock_feat2Bay (wall), peacock_stakes (floor), peacock_shrine (floor), peacock_sheaves (floor), peacock_perch (floor), peacock_feat4Bay (floor), peacock_fence (floor), peacock_frieze (wall), peacock_triptych (wall), peacock_toll (floor), peacock_vessel (floor), peacock_burden (floor)
* Ledges q0–q19 — peacock_console, peacock_fretwork, peacock_scallop, peacock_cradle, peacock_comb, peacock_keystone, peacock_arcade, peacock_tassel, peacock_beams, peacock_lattice, peacock_corbel, peacock_inlay, peacock_ribs, peacock_chains, peacock_seal, peacock_balusters, peacock_apron, peacock_bridge, peacock_vault, peacock_pendants

### The Castle Approach (`approach`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/approach.png` and `approach.json`. Source profile in `tools/art/collections/approach.json`. Pair the two turrets around the central passage. Leave the gate mouth dark so it reads as a heraldic device.

* Walls — citadel_rubble, citadel_glazed, citadel_lacing, citadel_rivets, citadel_weir, citadel_grates, citadel_lattice, citadel_choir, citadel_memory, citadel_seals, citadel_clinker, citadel_tracery, citadel_diamonds, citadel_pilasters, citadel_studs, citadel_trellis, citadel_scales, citadel_courses, citadel_festoon, citadel_mosaic
* Props — citadel_post (floor), citadel_pack (floor), citadel_sign (wall), citadel_feat0Bay (floor), citadel_cartouche (wall), citadel_axle (floor), citadel_feat1Bay (floor), citadel_store (floor), citadel_feat2Bay (wall), citadel_stakes (floor), citadel_shrine (floor), citadel_sheaves (floor), citadel_perch (floor), citadel_feat4Bay (floor), citadel_fence (floor), citadel_frieze (wall), citadel_feat5Bay (floor), citadel_toll (floor), citadel_vessel (floor), citadel_burden (floor)
* Ledges q0–q19 — citadel_console, citadel_fretwork, citadel_scallop, citadel_cradle, citadel_comb, citadel_keystone, citadel_arcade, citadel_tassel, citadel_beams, citadel_lattice, citadel_corbel, citadel_inlay, citadel_ribs, citadel_chains, citadel_seal, citadel_balusters, citadel_apron, citadel_bridge, citadel_vault, citadel_pendants

### The Gate of Phobos (`phobos_gate`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/phobos_gate.png` and `phobos_gate.json`. Source profile in `tools/art/collections/phobos_gate.json`. Put the watchful eye above the lintel. Leave room for the actual moving gate and its shadow.

* Walls — watch_rubble, watch_glazed, watch_lacing, watch_rivets, watch_weir, watch_grates, watch_lattice, watch_choir, watch_memory, watch_seals, watch_clinker, watch_tracery, watch_diamonds, watch_pilasters, watch_studs, watch_trellis, watch_scales, watch_courses, watch_festoon, watch_mosaic
* Props — watch_post (floor), watch_pack (floor), watch_sign (wall), watch_feat0Bay (floor), watch_cartouche (wall), watch_axle (floor), watch_feat1Bay (floor), watch_store (floor), watch_feat2Bay (wall), watch_stakes (floor), watch_shrine (floor), watch_sheaves (floor), watch_perch (floor), watch_feat4Bay (floor), watch_fence (floor), watch_frieze (wall), watch_feat5Bay (floor), watch_toll (floor), watch_vessel (floor), watch_burden (floor)
* Ledges q0–q19 — watch_console, watch_fretwork, watch_scallop, watch_cradle, watch_comb, watch_keystone, watch_arcade, watch_tassel, watch_beams, watch_lattice, watch_corbel, watch_inlay, watch_ribs, watch_chains, watch_seal, watch_balusters, watch_apron, watch_bridge, watch_vault, watch_pendants

### Bellmourn (`bellmourn`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/bellmourn.png` and `bellmourn.json`. Source profile in `tools/art/collections/bellmourn.json`. Echo the small town bell on workshop fittings. Use weathered timber and a narrow verdigris border.

* Walls — vespers_rubble, vespers_glazed, vespers_lacing, vespers_rivets, vespers_weir, vespers_grates, vespers_lattice, vespers_choir, vespers_memory, vespers_seals, vespers_clinker, vespers_tracery, vespers_diamonds, vespers_pilasters, vespers_studs, vespers_trellis, vespers_scales, vespers_courses, vespers_festoon, vespers_mosaic
* Props — vespers_post (floor), vespers_pack (floor), vespers_blockBay (wall), vespers_caskTapBay (floor), vespers_oilJarsBay (wall), vespers_axle (floor), vespers_kegBay (floor), vespers_store (floor), vespers_kegStackBay (wall), vespers_stakes (floor), vespers_cartBay (floor), vespers_sheaves (floor), vespers_perch (floor), vespers_sackOpenBay (floor), vespers_fence (floor), vespers_saltBinBay (floor), vespers_rootCrateBay (floor), vespers_toll (floor), vespers_cheeseRackBay (floor), vespers_burden (floor)
* Ledges q0–q19 — vespers_console, vespers_fretwork, vespers_scallop, vespers_cradle, vespers_comb, vespers_keystone, vespers_arcade, vespers_tassel, vespers_beams, vespers_lattice, vespers_corbel, vespers_inlay, vespers_ribs, vespers_chains, vespers_seal, vespers_balusters, vespers_apron, vespers_bridge, vespers_vault, vespers_pendants

### The Vesper Road (`road`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/road.png` and `road.json`. Source profile in `tools/art/collections/road.json`. Set the road crow above split oak. Keep silhouettes low beside the drawbridge and leave the horizon clear.

* Walls — crow_rubble, crow_glazed, crow_lacing, crow_rivets, crow_weir, crow_grates, crow_lattice, crow_choir, crow_memory, crow_seals, crow_clinker, crow_tracery, crow_diamonds, crow_pilasters, crow_studs, crow_trellis, crow_scales, crow_courses, crow_festoon, crow_mosaic
* Props — crow_post (floor), crow_pack (floor), crow_arbalestBay (wall), crow_arrowsBay (floor), crow_rainButtBay (wall), crow_axle (floor), crow_shotBay (floor), crow_store (floor), crow_stakesBay (wall), crow_stakes (floor), crow_shieldsBay (floor), crow_sheaves (floor), crow_perch (floor), crow_boltsBay (floor), crow_fence (floor), crow_weedsBay (floor), crow_merlonBay (floor), crow_toll (floor), crow_alarmBay (floor), crow_burden (floor)
* Ledges q0–q19 — crow_console, crow_fretwork, crow_scallop, crow_cradle, crow_comb, crow_keystone, crow_arcade, crow_tassel, crow_beams, crow_lattice, crow_corbel, crow_inlay, crow_ribs, crow_chains, crow_seal, crow_balusters, crow_apron, crow_bridge, crow_vault, crow_pendants

### The Grand Entrance (`hall`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/hall.png` and `hall.json`. Source profile in `tools/art/collections/hall.json`. Echo the crack in the entrance bell through the gold device. Let deep wine cloth fall between the ribs.

* Walls — fracture_rubble, fracture_glazed, fracture_lacing, fracture_rivets, fracture_weir, fracture_grates, fracture_lattice, fracture_choir, fracture_memory, fracture_seals, fracture_clinker, fracture_tracery, fracture_diamonds, fracture_pilasters, fracture_studs, fracture_trellis, fracture_scales, fracture_courses, fracture_festoon, fracture_mosaic
* Props — fracture_standard (wall), fracture_reliquary (floor), fracture_gloryBay (wall), fracture_prieDieuBay (floor), fracture_hymnBoardBay (wall), fracture_balance (ceil), fracture_reliquaryBay (floor), fracture_coffer (floor), fracture_fontBay (wall), fracture_canopy (ceil), fracture_triptychBay (floor), fracture_pennon (wall), fracture_crest (wall), fracture_poorBoxBay (floor), fracture_pendulum (ceil), fracture_brassBay (floor), fracture_organBay (floor), fracture_pier (floor), fracture_vestChestBay (floor), fracture_chimes (ceil)
* Ledges q0–q19 — fracture_console, fracture_fretwork, fracture_scallop, fracture_cradle, fracture_comb, fracture_keystone, fracture_arcade, fracture_tassel, fracture_beams, fracture_lattice, fracture_corbel, fracture_inlay, fracture_ribs, fracture_chains, fracture_seal, fracture_balusters, fracture_apron, fracture_bridge, fracture_vault, fracture_pendants

### The Library (`library`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/library.png` and `library.json`. Source profile in `tools/art/collections/library.json`. Follow the lean of a cut quill in the desk details. Reserve the green glass for the librarian’s side.

* Walls — quill_rubble, quill_glazed, quill_lacing, quill_rivets, quill_weir, quill_grates, quill_lattice, quill_choir, quill_memory, quill_seals, quill_clinker, quill_tracery, quill_diamonds, quill_pilasters, quill_studs, quill_trellis, quill_scales, quill_courses, quill_festoon, quill_mosaic
* Props — quill_standard (wall), quill_reliquary (floor), quill_chairBay (wall), quill_tallPileBay (floor), quill_planChestBay (wall), quill_balance (ceil), quill_trolleyBay (floor), quill_coffer (floor), quill_cardCabinetBay (wall), quill_canopy (ceil), quill_scrollRackBay (floor), quill_pennon (wall), quill_crest (wall), quill_stepsBay (floor), quill_pendulum (ceil), quill_bookCrateBay (floor), quill_armillaryBay (floor), quill_pier (floor), quill_deskBay (floor), quill_chimes (ceil)
* Ledges q0–q19 — quill_console, quill_fretwork, quill_scallop, quill_cradle, quill_comb, quill_keystone, quill_arcade, quill_tassel, quill_beams, quill_lattice, quill_corbel, quill_inlay, quill_ribs, quill_chains, quill_seal, quill_balusters, quill_apron, quill_bridge, quill_vault, quill_pendants

### Gallowswood — Long Road (`woods1`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/woods1.png` and `woods1.json`. Source profile in `tools/art/collections/woods1.json`. Use thin ears of wheat and hazel at the last field edge. Keep low trackside pieces below the horizon.

* Walls — wheat_rubble, wheat_glazed, wheat_lacing, wheat_rivets, wheat_weir, wheat_grates, wheat_lattice, wheat_choir, wheat_memory, wheat_seals, wheat_clinker, wheat_tracery, wheat_diamonds, wheat_pilasters, wheat_studs, wheat_trellis, wheat_scales, wheat_courses, wheat_festoon, wheat_mosaic
* Props — wheat_post (floor), wheat_pack (floor), wheat_copse (floor), wheat_fall (floor), wheat_cairn (floor), wheat_axle (floor), wheat_steps (floor), wheat_store (floor), wheat_ruin (floor), wheat_stakes (floor), wheat_milestone (floor), wheat_sheaves (floor), wheat_perch (floor), wheat_fork (floor), wheat_fence (floor), wheat_arch (floor), wheat_thicket (floor), wheat_toll (floor), wheat_roots (floor), wheat_burden (floor)
* Ledges q0–q19 — wheat_console, wheat_fretwork, wheat_scallop, wheat_cradle, wheat_comb, wheat_keystone, wheat_arcade, wheat_tassel, wheat_beams, wheat_lattice, wheat_corbel, wheat_inlay, wheat_ribs, wheat_chains, wheat_seal, wheat_balusters, wheat_apron, wheat_bridge, wheat_vault, wheat_pendants

### Gallowswood — Old Oakwood (`woods2`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/woods2.png` and `woods2.json`. Source profile in `tools/art/collections/woods2.json`. Center the acorn under a broad cap. Let the root lines buckle near the fallen giant.

* Walls — acorn_rubble, acorn_glazed, acorn_lacing, acorn_rivets, acorn_weir, acorn_grates, acorn_lattice, acorn_choir, acorn_memory, acorn_seals, acorn_clinker, acorn_tracery, acorn_diamonds, acorn_pilasters, acorn_studs, acorn_trellis, acorn_scales, acorn_courses, acorn_festoon, acorn_mosaic
* Props — acorn_post (floor), acorn_pack (floor), acorn_copse (floor), acorn_fall (floor), acorn_cairn (floor), acorn_axle (floor), acorn_steps (floor), acorn_store (floor), acorn_ruin (floor), acorn_stakes (floor), acorn_milestone (floor), acorn_sheaves (floor), acorn_perch (floor), acorn_fork (floor), acorn_fence (floor), acorn_arch (floor), acorn_thicket (floor), acorn_toll (floor), acorn_roots (floor), acorn_burden (floor)
* Ledges q0–q19 — acorn_console, acorn_fretwork, acorn_scallop, acorn_cradle, acorn_comb, acorn_keystone, acorn_arcade, acorn_tassel, acorn_beams, acorn_lattice, acorn_corbel, acorn_inlay, acorn_ribs, acorn_chains, acorn_seal, acorn_balusters, acorn_apron, acorn_bridge, acorn_vault, acorn_pendants

### Gallowswood — Rootfall Hollow (`woods3`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/woods3.png` and `woods3.json`. Source profile in `tools/art/collections/woods3.json`. Trail willow switches over the Sallowrun and keep the bridges rough and uneven underneath.

* Walls — willow_rubble, willow_glazed, willow_lacing, willow_rivets, willow_weir, willow_grates, willow_lattice, willow_choir, willow_memory, willow_seals, willow_clinker, willow_tracery, willow_diamonds, willow_pilasters, willow_studs, willow_trellis, willow_scales, willow_courses, willow_festoon, willow_mosaic
* Props — willow_post (floor), willow_pack (floor), willow_copse (floor), willow_fall (floor), willow_cairn (floor), willow_axle (floor), willow_steps (floor), willow_store (floor), willow_ruin (floor), willow_stakes (floor), willow_milestone (floor), willow_sheaves (floor), willow_perch (floor), willow_fork (floor), willow_fence (floor), willow_arch (floor), willow_thicket (floor), willow_toll (floor), willow_roots (floor), willow_burden (floor)
* Ledges q0–q19 — willow_console, willow_fretwork, willow_scallop, willow_cradle, willow_comb, willow_keystone, willow_arcade, willow_tassel, willow_beams, willow_lattice, willow_corbel, willow_inlay, willow_ribs, willow_chains, willow_seal, willow_balusters, willow_apron, willow_bridge, willow_vault, willow_pendants

### Gallowswood — Gallows Hill (`woods4`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/woods4.png` and `woods4.json`. Source profile in `tools/art/collections/woods4.json`. Suspend the rope loop in open air. Use the dark grain of the gallows oak at the crossroads.

* Walls — noose_rubble, noose_glazed, noose_lacing, noose_rivets, noose_weir, noose_grates, noose_lattice, noose_choir, noose_memory, noose_seals, noose_clinker, noose_tracery, noose_diamonds, noose_pilasters, noose_studs, noose_trellis, noose_scales, noose_courses, noose_festoon, noose_mosaic
* Props — noose_post (floor), noose_pack (floor), noose_copse (floor), noose_fall (floor), noose_cairn (floor), noose_axle (floor), noose_steps (floor), noose_store (floor), noose_ruin (floor), noose_stakes (floor), noose_milestone (floor), noose_sheaves (floor), noose_perch (floor), noose_fork (floor), noose_fence (floor), noose_arch (floor), noose_thicket (floor), noose_toll (floor), noose_roots (floor), noose_burden (floor)
* Ledges q0–q19 — noose_console, noose_fretwork, noose_scallop, noose_cradle, noose_comb, noose_keystone, noose_arcade, noose_tassel, noose_beams, noose_lattice, noose_corbel, noose_inlay, noose_ribs, noose_chains, noose_seal, noose_balusters, noose_apron, noose_bridge, noose_vault, noose_pendants

### Gallowswood — Barrows (`woods5`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/woods5.png` and `woods5.json`. Source profile in `tools/art/collections/woods5.json`. Layer yew boughs above pale wet stones. Keep lichen off the brightest edge of the ford.

* Walls — yew_rubble, yew_glazed, yew_lacing, yew_rivets, yew_weir, yew_grates, yew_lattice, yew_choir, yew_memory, yew_seals, yew_clinker, yew_tracery, yew_diamonds, yew_pilasters, yew_studs, yew_trellis, yew_scales, yew_courses, yew_festoon, yew_mosaic
* Props — yew_post (floor), yew_pack (floor), yew_copse (floor), yew_fall (floor), yew_cairn (floor), yew_axle (floor), yew_steps (floor), yew_store (floor), yew_ruin (floor), yew_stakes (floor), yew_milestone (floor), yew_sheaves (floor), yew_perch (floor), yew_fork (floor), yew_fence (floor), yew_arch (floor), yew_thicket (floor), yew_toll (floor), yew_roots (floor), yew_burden (floor)
* Ledges q0–q19 — yew_console, yew_fretwork, yew_scallop, yew_cradle, yew_comb, yew_keystone, yew_arcade, yew_tassel, yew_beams, yew_lattice, yew_corbel, yew_inlay, yew_ribs, yew_chains, yew_seal, yew_balusters, yew_apron, yew_bridge, yew_vault, yew_pendants

### Gallowswood — Blighted Wood (`woods6`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/woods6.png` and `woods6.json`. Source profile in `tools/art/collections/woods6.json`. Leave broken thorn forks above the charcoal. Restrict heat to a few exposed edges of the clamps.

* Walls — thorn_rubble, thorn_glazed, thorn_lacing, thorn_rivets, thorn_weir, thorn_grates, thorn_lattice, thorn_choir, thorn_memory, thorn_seals, thorn_clinker, thorn_tracery, thorn_diamonds, thorn_pilasters, thorn_studs, thorn_trellis, thorn_scales, thorn_courses, thorn_festoon, thorn_mosaic
* Props — thorn_post (floor), thorn_pack (floor), thorn_copse (floor), thorn_fall (floor), thorn_cairn (floor), thorn_axle (floor), thorn_steps (floor), thorn_store (floor), thorn_ruin (floor), thorn_stakes (floor), thorn_milestone (floor), thorn_sheaves (floor), thorn_perch (floor), thorn_fork (floor), thorn_fence (floor), thorn_arch (floor), thorn_thicket (floor), thorn_toll (floor), thorn_roots (floor), thorn_burden (floor)
* Ledges q0–q19 — thorn_console, thorn_fretwork, thorn_scallop, thorn_cradle, thorn_comb, thorn_keystone, thorn_arcade, thorn_tassel, thorn_beams, thorn_lattice, thorn_corbel, thorn_inlay, thorn_ribs, thorn_chains, thorn_seal, thorn_balusters, thorn_apron, thorn_bridge, thorn_vault, thorn_pendants

### Gallowswood — Root Sett (`woods_sett`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/woods_sett.png` and `woods_sett.json`. Source profile in `tools/art/collections/woods_sett.json`. Curl roots around the black burrow opening. Keep the earth ledges thick enough to read beneath low ceilings.

* Walls — burrow_rubble, burrow_glazed, burrow_lacing, burrow_rivets, burrow_weir, burrow_grates, burrow_lattice, burrow_choir, burrow_memory, burrow_seals, burrow_clinker, burrow_tracery, burrow_diamonds, burrow_pilasters, burrow_studs, burrow_trellis, burrow_scales, burrow_courses, burrow_festoon, burrow_mosaic
* Props — burrow_post (floor), burrow_pack (floor), burrow_copse (floor), burrow_fall (floor), burrow_cairn (floor), burrow_axle (floor), burrow_steps (floor), burrow_store (floor), burrow_ruin (floor), burrow_stakes (floor), burrow_milestone (floor), burrow_sheaves (floor), burrow_perch (floor), burrow_fork (floor), burrow_fence (floor), burrow_arch (floor), burrow_thicket (floor), burrow_toll (floor), burrow_roots (floor), burrow_burden (floor)
* Ledges q0–q19 — burrow_console, burrow_fretwork, burrow_scallop, burrow_cradle, burrow_comb, burrow_keystone, burrow_arcade, burrow_tassel, burrow_beams, burrow_lattice, burrow_corbel, burrow_inlay, burrow_ribs, burrow_chains, burrow_seal, burrow_balusters, burrow_apron, burrow_bridge, burrow_vault, burrow_pendants

### Gallowswood — Barrow Crypt (`woods_crypt`)

ChatGPT added 20 walls, 20 scenery pieces and 20 modular ledges in `assets/collections/woods_crypt.png` and `woods_crypt.json`. Source profile in `tools/art/collections/woods_crypt.json`. Center the old lintel under the barrow. Let the dark iron slot break the pale stone course.

* Walls — barrow_rubble, barrow_glazed, barrow_lacing, barrow_rivets, barrow_weir, barrow_grates, barrow_lattice, barrow_choir, barrow_memory, barrow_seals, barrow_clinker, barrow_tracery, barrow_diamonds, barrow_pilasters, barrow_studs, barrow_trellis, barrow_scales, barrow_courses, barrow_festoon, barrow_mosaic
* Props — barrow_post (floor), barrow_pack (floor), barrow_copse (floor), barrow_fall (floor), barrow_cairn (floor), barrow_axle (floor), barrow_steps (floor), barrow_store (floor), barrow_ruin (floor), barrow_stakes (floor), barrow_milestone (floor), barrow_sheaves (floor), barrow_perch (floor), barrow_fork (floor), barrow_fence (floor), barrow_arch (floor), barrow_thicket (floor), barrow_toll (floor), barrow_roots (floor), barrow_burden (floor)
* Ledges q0–q19 — barrow_console, barrow_fretwork, barrow_scallop, barrow_cradle, barrow_comb, barrow_keystone, barrow_arcade, barrow_tassel, barrow_beams, barrow_lattice, barrow_corbel, barrow_inlay, barrow_ribs, barrow_chains, barrow_seal, barrow_balusters, barrow_apron, barrow_bridge, barrow_vault, barrow_pendants

### ChatGPT material revision — oubliette

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/oubliette/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_gaol.mjs and node tools/bake_collections.mjs oubliette. The texture critic approved after corrections to seams, wear, highlights and emblem density. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — quarry-ashlar, kiln-brick, dry-fieldstone, shale-courses, cyclopean-basalt, spalled-limewash, canal-moss, ossuary-niches, wet-slate, vault-brick, oak-stockade, split-lagging, bell-foundry-iron, rusted-lap-iron, prison-grating, flagstone-paving, river-sett, fractured-bedrock, rootbound-spoil, flooded-stone
* Scenery — Mess-trolley, Night-stool, Gaol-cot, Empty-ration-tins, Rat-run, Sump-pump, Plaited-mat, Wax-vigil, Turnkey-chair, Midden-tub, Hand-mill, Lye-jars, Boot-scraper, Washing-block, Coal-scuttle, Chain-spool, Corked-brine, Crushed-helm, Drain-brush-stand, Broken-stool, Scrivener-box, Prisoner-sandals, Crows-perch, Fallen-masonry, Inspection-lamp, Winding-drum, Cistern-lip, Abandoned-bedding, Ledger-safe, Charity-bowl
* Hangings — Sentence-writs, Laundry-cord, Visitors-hatch, Iron-knocker, Drain-mouth, Penance-sash, Confiscated-circlet, Masons-plumb, Last-meal-shelf, Bone-rosary, Keeper-mask, Scratched-calendar, Pigeon-roost, Hooded-sconce, Water-gauge, Disused-speaking-tube, Grave-tablet, Cloak-peg, Oil-rack, Turnkey-board, Bell-cluster, Counterweight, Suspended-grate, Lift-cage, Frayed-rope-coil, Gaoler-sign, Stray-chains, Ragged-canopy, Pulley-block, Sluice-valve, Mould-roots, Ossuary-basket, Vault-web, Bronze-censer, Cold-chandelier, Ladder-remnant, Chains-of-office, Net-of-stones, Twin-drain, Alarm-board
* LargeScenery — Condemned-lift, Triple-bunks, Gaoler-bureau, Infirmary-alcove, Treadwheel-crane, Barred-intake, Charnel-wagon, Salt-meat-stores, Pillory-dais, Mortuary-vault, Twin-cask-rack, Sump-engine, Watch-desk-and-docket, Stair-to-nowhere, Sluice-cistern, Laundry-gantry, Ratcatcher-hutch, Votive-tomb, Gibbet-court, Guardroom-hearth, Contraband-stall, Spiral-hoist-steps, Broken-portcullis, Bell-frame, Woodworkers-shed
* LargeBackground — East-cell-gallery, Blackwater-spillway, Penitents-rose, Chain-ferry, Dry-cistern-stair, Hanging-court, Cistern-skyline, Mortuary-colonnade, Waterwheel-chamber, Drowned-windows, Flue-forest, Collapsed-bridge, Gaol-tribunal, Spiral-well, Sluice-inspection-deck, Castle-foundations, Lost-dormitory, Floodgate-gears, Vault-ribs, Low-ceiling-hoist, Gaol-chapel-apse, Underground-quay, Rift-under-the-roots, Execution-bell-tower, The-last-passage

### ChatGPT material revision — cloister

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/cloister/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs cloister and node tools/bake_collections.mjs cloister. Single texture critique addressed in the verdigris-lead treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — trefoil-ashlar, trefoil-flags, trefoil-slabs, trefoil-moss, trefoil-rubble, trefoil-cobbles, trefoil-render, trefoil-slate, trefoil-tiles, trefoil-curtain, trefoil-bark, trefoil-timber, trefoil-leaves, trefoil-roots, trefoil-water, trefoil-seep, trefoil-glass, trefoil-brick, trefoil-roof, trefoil-panels
* Scenery — trefoil-plinth-1, trefoil-stall-2, trefoil-frame-3, trefoil-cart-4, trefoil-alcove-5, trefoil-steps-6, trefoil-shrine-7, trefoil-bench-8, trefoil-cache-9, trefoil-marker-10, trefoil-plinth-11, trefoil-stall-12, trefoil-frame-13, trefoil-cart-14, trefoil-alcove-15, trefoil-steps-16, trefoil-shrine-17, trefoil-bench-18, trefoil-cache-19, trefoil-marker-20, trefoil-plinth-21, trefoil-stall-22, trefoil-frame-23, trefoil-cart-24, trefoil-alcove-25, trefoil-steps-26, trefoil-shrine-27, trefoil-bench-28, trefoil-cache-29, trefoil-marker-30
* Hangings — trefoil-swag-1, trefoil-sign-2, trefoil-pendant-3, trefoil-standard-4, trefoil-shelf-5, trefoil-wheel-6, trefoil-screen-7, trefoil-triptych-8, trefoil-shutter-9, trefoil-chime-10, trefoil-swag-11, trefoil-sign-12, trefoil-pendant-13, trefoil-standard-14, trefoil-shelf-15, trefoil-wheel-16, trefoil-screen-17, trefoil-triptych-18, trefoil-shutter-19, trefoil-chime-20, trefoil-swag-21, trefoil-sign-22, trefoil-pendant-23, trefoil-standard-24, trefoil-shelf-25, trefoil-wheel-26, trefoil-screen-27, trefoil-triptych-28, trefoil-shutter-29, trefoil-chime-30, trefoil-swag-31, trefoil-sign-32, trefoil-pendant-33, trefoil-standard-34, trefoil-shelf-35, trefoil-wheel-36, trefoil-screen-37, trefoil-triptych-38, trefoil-shutter-39, trefoil-chime-40
* LargeScenery — trefoil-gallery-1, trefoil-pavilion-2, trefoil-crossing-3, trefoil-tower-4, trefoil-court-5, trefoil-gallery-6, trefoil-pavilion-7, trefoil-crossing-8, trefoil-tower-9, trefoil-court-10, trefoil-gallery-11, trefoil-pavilion-12, trefoil-crossing-13, trefoil-tower-14, trefoil-court-15, trefoil-gallery-16, trefoil-pavilion-17, trefoil-crossing-18, trefoil-tower-19, trefoil-court-20, trefoil-gallery-21, trefoil-pavilion-22, trefoil-crossing-23, trefoil-tower-24, trefoil-court-25
* LargeBackground — trefoil-gallery-1, trefoil-pavilion-2, trefoil-crossing-3, trefoil-tower-4, trefoil-court-5, trefoil-gallery-6, trefoil-pavilion-7, trefoil-crossing-8, trefoil-tower-9, trefoil-court-10, trefoil-gallery-11, trefoil-pavilion-12, trefoil-crossing-13, trefoil-tower-14, trefoil-court-15, trefoil-gallery-16, trefoil-pavilion-17, trefoil-crossing-18, trefoil-tower-19, trefoil-court-20, trefoil-gallery-21, trefoil-pavilion-22, trefoil-crossing-23, trefoil-tower-24, trefoil-court-25

### ChatGPT material revision — undercroft

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/undercroft/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs undercroft and node tools/bake_collections.mjs undercroft. Single texture critique addressed in the soot-folds treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — cask-ashlar, cask-slabs, cask-flags, cask-brick, cask-rubble, cask-cobbles, cask-slate, cask-salt, cask-render, cask-seep, cask-bedrock, cask-grille, cask-staves, cask-boards, cask-curtain, cask-plate, cask-tiles, cask-shards, cask-loam, cask-water
* Scenery — cask-plinth-1, cask-stall-2, cask-frame-3, cask-cart-4, cask-alcove-5, cask-steps-6, cask-shrine-7, cask-bench-8, cask-cache-9, cask-marker-10, cask-plinth-11, cask-stall-12, cask-frame-13, cask-cart-14, cask-alcove-15, cask-steps-16, cask-shrine-17, cask-bench-18, cask-cache-19, cask-marker-20, cask-plinth-21, cask-stall-22, cask-frame-23, cask-cart-24, cask-alcove-25, cask-steps-26, cask-shrine-27, cask-bench-28, cask-cache-29, cask-marker-30
* Hangings — cask-swag-1, cask-sign-2, cask-pendant-3, cask-standard-4, cask-shelf-5, cask-wheel-6, cask-screen-7, cask-triptych-8, cask-shutter-9, cask-chime-10, cask-swag-11, cask-sign-12, cask-pendant-13, cask-standard-14, cask-shelf-15, cask-wheel-16, cask-screen-17, cask-triptych-18, cask-shutter-19, cask-chime-20, cask-swag-21, cask-sign-22, cask-pendant-23, cask-standard-24, cask-shelf-25, cask-wheel-26, cask-screen-27, cask-triptych-28, cask-shutter-29, cask-chime-30, cask-swag-31, cask-sign-32, cask-pendant-33, cask-standard-34, cask-shelf-35, cask-wheel-36, cask-screen-37, cask-triptych-38, cask-shutter-39, cask-chime-40
* LargeScenery — cask-gallery-1, cask-pavilion-2, cask-crossing-3, cask-tower-4, cask-court-5, cask-gallery-6, cask-pavilion-7, cask-crossing-8, cask-tower-9, cask-court-10, cask-gallery-11, cask-pavilion-12, cask-crossing-13, cask-tower-14, cask-court-15, cask-gallery-16, cask-pavilion-17, cask-crossing-18, cask-tower-19, cask-court-20, cask-gallery-21, cask-pavilion-22, cask-crossing-23, cask-tower-24, cask-court-25
* LargeBackground — cask-gallery-1, cask-pavilion-2, cask-crossing-3, cask-tower-4, cask-court-5, cask-gallery-6, cask-pavilion-7, cask-crossing-8, cask-tower-9, cask-court-10, cask-gallery-11, cask-pavilion-12, cask-crossing-13, cask-tower-14, cask-court-15, cask-gallery-16, cask-pavilion-17, cask-crossing-18, cask-tower-19, cask-court-20, cask-gallery-21, cask-pavilion-22, cask-crossing-23, cask-tower-24, cask-court-25

### ChatGPT material revision — chapel

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/chapel/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs chapel and node tools/bake_collections.mjs chapel. Single texture critique addressed in the amber-lancet treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — lily-ashlar, lily-slabs, lily-flags, lily-brick, lily-tiles, lily-roof, lily-render, lily-panels, lily-boards, lily-timber, lily-curtain, lily-glass, lily-plate, lily-scales, lily-cobbles, lily-slate, lily-salt, lily-bedoutcrop, lily-grille, lily-shards
* Scenery — lily-plinth-1, lily-stall-2, lily-frame-3, lily-cart-4, lily-alcove-5, lily-steps-6, lily-shrine-7, lily-bench-8, lily-cache-9, lily-marker-10, lily-plinth-11, lily-stall-12, lily-frame-13, lily-cart-14, lily-alcove-15, lily-steps-16, lily-shrine-17, lily-bench-18, lily-cache-19, lily-marker-20, lily-plinth-21, lily-stall-22, lily-frame-23, lily-cart-24, lily-alcove-25, lily-steps-26, lily-shrine-27, lily-bench-28, lily-cache-29, lily-marker-30
* Hangings — lily-swag-1, lily-sign-2, lily-pendant-3, lily-standard-4, lily-shelf-5, lily-wheel-6, lily-screen-7, lily-triptych-8, lily-shutter-9, lily-chime-10, lily-swag-11, lily-sign-12, lily-pendant-13, lily-standard-14, lily-shelf-15, lily-wheel-16, lily-screen-17, lily-triptych-18, lily-shutter-19, lily-chime-20, lily-swag-21, lily-sign-22, lily-pendant-23, lily-standard-24, lily-shelf-25, lily-wheel-26, lily-screen-27, lily-triptych-28, lily-shutter-29, lily-chime-30, lily-swag-31, lily-sign-32, lily-pendant-33, lily-standard-34, lily-shelf-35, lily-wheel-36, lily-screen-37, lily-triptych-38, lily-shutter-39, lily-chime-40
* LargeScenery — lily-gallery-1, lily-pavilion-2, lily-crossing-3, lily-tower-4, lily-court-5, lily-gallery-6, lily-pavilion-7, lily-crossing-8, lily-tower-9, lily-court-10, lily-gallery-11, lily-pavilion-12, lily-crossing-13, lily-tower-14, lily-court-15, lily-gallery-16, lily-pavilion-17, lily-crossing-18, lily-tower-19, lily-court-20, lily-gallery-21, lily-pavilion-22, lily-crossing-23, lily-tower-24, lily-court-25
* LargeBackground — lily-gallery-1, lily-pavilion-2, lily-crossing-3, lily-tower-4, lily-court-5, lily-gallery-6, lily-pavilion-7, lily-crossing-8, lily-tower-9, lily-court-10, lily-gallery-11, lily-pavilion-12, lily-crossing-13, lily-tower-14, lily-court-15, lily-gallery-16, lily-pavilion-17, lily-crossing-18, lily-tower-19, lily-court-20, lily-gallery-21, lily-pavilion-22, lily-crossing-23, lily-tower-24, lily-court-25

### ChatGPT material revision — stacks

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/stacks/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs stacks and node tools/bake_collections.mjs stacks. Single texture critique addressed in the dusty-folios treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — codex-ashlar, codex-slabs, codex-flags, codex-brick, codex-tiles, codex-roof, codex-render, codex-panels, codex-boards, codex-timber, codex-curtain, codex-glass, codex-plate, codex-scales, codex-cobbles, codex-slate, codex-salt, codex-books, codex-grille, codex-shards
* Scenery — codex-plinth-1, codex-stall-2, codex-frame-3, codex-cart-4, codex-alcove-5, codex-steps-6, codex-shrine-7, codex-bench-8, codex-cache-9, codex-marker-10, codex-plinth-11, codex-stall-12, codex-frame-13, codex-cart-14, codex-alcove-15, codex-steps-16, codex-shrine-17, codex-bench-18, codex-cache-19, codex-marker-20, codex-plinth-21, codex-stall-22, codex-frame-23, codex-cart-24, codex-alcove-25, codex-steps-26, codex-shrine-27, codex-bench-28, codex-cache-29, codex-marker-30
* Hangings — codex-swag-1, codex-sign-2, codex-pendant-3, codex-standard-4, codex-shelf-5, codex-wheel-6, codex-screen-7, codex-triptych-8, codex-shutter-9, codex-chime-10, codex-swag-11, codex-sign-12, codex-pendant-13, codex-standard-14, codex-shelf-15, codex-wheel-16, codex-screen-17, codex-triptych-18, codex-shutter-19, codex-chime-20, codex-swag-21, codex-sign-22, codex-pendant-23, codex-standard-24, codex-shelf-25, codex-wheel-26, codex-screen-27, codex-triptych-28, codex-shutter-29, codex-chime-30, codex-swag-31, codex-sign-32, codex-pendant-33, codex-standard-34, codex-shelf-35, codex-wheel-36, codex-screen-37, codex-triptych-38, codex-shutter-39, codex-chime-40
* LargeScenery — codex-gallery-1, codex-pavilion-2, codex-crossing-3, codex-tower-4, codex-court-5, codex-gallery-6, codex-pavilion-7, codex-crossing-8, codex-tower-9, codex-court-10, codex-gallery-11, codex-pavilion-12, codex-crossing-13, codex-tower-14, codex-court-15, codex-gallery-16, codex-pavilion-17, codex-crossing-18, codex-tower-19, codex-court-20, codex-gallery-21, codex-pavilion-22, codex-crossing-23, codex-tower-24, codex-court-25
* LargeBackground — codex-gallery-1, codex-pavilion-2, codex-crossing-3, codex-tower-4, codex-court-5, codex-gallery-6, codex-pavilion-7, codex-crossing-8, codex-tower-9, codex-court-10, codex-gallery-11, codex-pavilion-12, codex-crossing-13, codex-tower-14, codex-court-15, codex-gallery-16, codex-pavilion-17, codex-crossing-18, codex-tower-19, codex-court-20, codex-gallery-21, codex-pavilion-22, codex-crossing-23, codex-tower-24, codex-court-25

### ChatGPT material revision — lab

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/lab/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs lab and node tools/bake_collections.mjs lab. Single texture critique addressed in the reagent-glass treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — retort-plate, retort-grille, retort-staves, retort-boards, retort-timber, retort-panels, retort-scales, retort-brick, retort-ashlar, retort-slabs, retort-flags, retort-cobbles, retort-slate, retort-ore, retort-bedrock, retort-seep, retort-salt, retort-glass, retort-rubble, retort-shards
* Scenery — retort-plinth-1, retort-stall-2, retort-frame-3, retort-cart-4, retort-alcove-5, retort-steps-6, retort-shrine-7, retort-bench-8, retort-cache-9, retort-marker-10, retort-plinth-11, retort-stall-12, retort-frame-13, retort-cart-14, retort-alcove-15, retort-steps-16, retort-shrine-17, retort-bench-18, retort-cache-19, retort-marker-20, retort-plinth-21, retort-stall-22, retort-frame-23, retort-cart-24, retort-alcove-25, retort-steps-26, retort-shrine-27, retort-bench-28, retort-cache-29, retort-marker-30
* Hangings — retort-swag-1, retort-sign-2, retort-pendant-3, retort-standard-4, retort-shelf-5, retort-wheel-6, retort-screen-7, retort-triptych-8, retort-shutter-9, retort-chime-10, retort-swag-11, retort-sign-12, retort-pendant-13, retort-standard-14, retort-shelf-15, retort-wheel-16, retort-screen-17, retort-triptych-18, retort-shutter-19, retort-chime-20, retort-swag-21, retort-sign-22, retort-pendant-23, retort-standard-24, retort-shelf-25, retort-wheel-26, retort-screen-27, retort-triptych-28, retort-shutter-29, retort-chime-30, retort-swag-31, retort-sign-32, retort-pendant-33, retort-standard-34, retort-shelf-35, retort-wheel-36, retort-screen-37, retort-triptych-38, retort-shutter-39, retort-chime-40
* LargeScenery — retort-gallery-1, retort-pavilion-2, retort-crossing-3, retort-tower-4, retort-court-5, retort-gallery-6, retort-pavilion-7, retort-crossing-8, retort-tower-9, retort-court-10, retort-gallery-11, retort-pavilion-12, retort-crossing-13, retort-tower-14, retort-court-15, retort-gallery-16, retort-pavilion-17, retort-crossing-18, retort-tower-19, retort-court-20, retort-gallery-21, retort-pavilion-22, retort-crossing-23, retort-tower-24, retort-court-25
* LargeBackground — retort-gallery-1, retort-pavilion-2, retort-crossing-3, retort-tower-4, retort-court-5, retort-gallery-6, retort-pavilion-7, retort-crossing-8, retort-tower-9, retort-court-10, retort-gallery-11, retort-pavilion-12, retort-crossing-13, retort-tower-14, retort-court-15, retort-gallery-16, retort-pavilion-17, retort-crossing-18, retort-tower-19, retort-court-20, retort-gallery-21, retort-pavilion-22, retort-crossing-23, retort-tower-24, retort-court-25

### ChatGPT material revision — aqueduct

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/aqueduct/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs aqueduct and node tools/bake_collections.mjs aqueduct. Single texture critique addressed in the mineral-line treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — cascade-plate, cascade-grille, cascade-staves, cascade-boards, cascade-timber, cascade-panels, cascade-scales, cascade-brick, cascade-ashlar, cascade-slabs, cascade-flags, cascade-cobbles, cascade-slate, cascade-ore, cascade-bedrock, cascade-seep, cascade-salt, cascade-glass, cascade-water, cascade-shards
* Scenery — cascade-plinth-1, cascade-stall-2, cascade-frame-3, cascade-cart-4, cascade-alcove-5, cascade-steps-6, cascade-shrine-7, cascade-bench-8, cascade-cache-9, cascade-marker-10, cascade-plinth-11, cascade-stall-12, cascade-frame-13, cascade-cart-14, cascade-alcove-15, cascade-steps-16, cascade-shrine-17, cascade-bench-18, cascade-cache-19, cascade-marker-20, cascade-plinth-21, cascade-stall-22, cascade-frame-23, cascade-cart-24, cascade-alcove-25, cascade-steps-26, cascade-shrine-27, cascade-bench-28, cascade-cache-29, cascade-marker-30
* Hangings — cascade-swag-1, cascade-sign-2, cascade-pendant-3, cascade-standard-4, cascade-shelf-5, cascade-wheel-6, cascade-screen-7, cascade-triptych-8, cascade-shutter-9, cascade-chime-10, cascade-swag-11, cascade-sign-12, cascade-pendant-13, cascade-standard-14, cascade-shelf-15, cascade-wheel-16, cascade-screen-17, cascade-triptych-18, cascade-shutter-19, cascade-chime-20, cascade-swag-21, cascade-sign-22, cascade-pendant-23, cascade-standard-24, cascade-shelf-25, cascade-wheel-26, cascade-screen-27, cascade-triptych-28, cascade-shutter-29, cascade-chime-30, cascade-swag-31, cascade-sign-32, cascade-pendant-33, cascade-standard-34, cascade-shelf-35, cascade-wheel-36, cascade-screen-37, cascade-triptych-38, cascade-shutter-39, cascade-chime-40
* LargeScenery — cascade-gallery-1, cascade-pavilion-2, cascade-crossing-3, cascade-tower-4, cascade-court-5, cascade-gallery-6, cascade-pavilion-7, cascade-crossing-8, cascade-tower-9, cascade-court-10, cascade-gallery-11, cascade-pavilion-12, cascade-crossing-13, cascade-tower-14, cascade-court-15, cascade-gallery-16, cascade-pavilion-17, cascade-crossing-18, cascade-tower-19, cascade-court-20, cascade-gallery-21, cascade-pavilion-22, cascade-crossing-23, cascade-tower-24, cascade-court-25
* LargeBackground — cascade-gallery-1, cascade-pavilion-2, cascade-crossing-3, cascade-tower-4, cascade-court-5, cascade-gallery-6, cascade-pavilion-7, cascade-crossing-8, cascade-tower-9, cascade-court-10, cascade-gallery-11, cascade-pavilion-12, cascade-crossing-13, cascade-tower-14, cascade-court-15, cascade-gallery-16, cascade-pavilion-17, cascade-crossing-18, cascade-tower-19, cascade-court-20, cascade-gallery-21, cascade-pavilion-22, cascade-crossing-23, cascade-tower-24, cascade-court-25

### ChatGPT material revision — ossuary

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/ossuary/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs ossuary and node tools/bake_collections.mjs ossuary. Single texture critique addressed in the burial-slabs treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — deathmask-ashlar, deathmask-slabs, deathmask-flags, deathmask-brick, deathmask-rubble, deathmask-cobbles, deathmask-slate, deathmask-salt, deathmask-render, deathmask-seep, deathmask-bedrock, deathmask-grille, deathmask-staves, deathmask-boards, deathmask-curtain, deathmask-plate, deathmask-tiles, deathmask-shards, deathmask-loam, deathmask-water
* Scenery — deathmask-plinth-1, deathmask-stall-2, deathmask-frame-3, deathmask-cart-4, deathmask-alcove-5, deathmask-steps-6, deathmask-shrine-7, deathmask-bench-8, deathmask-cache-9, deathmask-marker-10, deathmask-plinth-11, deathmask-stall-12, deathmask-frame-13, deathmask-cart-14, deathmask-alcove-15, deathmask-steps-16, deathmask-shrine-17, deathmask-bench-18, deathmask-cache-19, deathmask-marker-20, deathmask-plinth-21, deathmask-stall-22, deathmask-frame-23, deathmask-cart-24, deathmask-alcove-25, deathmask-steps-26, deathmask-shrine-27, deathmask-bench-28, deathmask-cache-29, deathmask-marker-30
* Hangings — deathmask-swag-1, deathmask-sign-2, deathmask-pendant-3, deathmask-standard-4, deathmask-shelf-5, deathmask-wheel-6, deathmask-screen-7, deathmask-triptych-8, deathmask-shutter-9, deathmask-chime-10, deathmask-swag-11, deathmask-sign-12, deathmask-pendant-13, deathmask-standard-14, deathmask-shelf-15, deathmask-wheel-16, deathmask-screen-17, deathmask-triptych-18, deathmask-shutter-19, deathmask-chime-20, deathmask-swag-21, deathmask-sign-22, deathmask-pendant-23, deathmask-standard-24, deathmask-shelf-25, deathmask-wheel-26, deathmask-screen-27, deathmask-triptych-28, deathmask-shutter-29, deathmask-chime-30, deathmask-swag-31, deathmask-sign-32, deathmask-pendant-33, deathmask-standard-34, deathmask-shelf-35, deathmask-wheel-36, deathmask-screen-37, deathmask-triptych-38, deathmask-shutter-39, deathmask-chime-40
* LargeScenery — deathmask-gallery-1, deathmask-pavilion-2, deathmask-crossing-3, deathmask-tower-4, deathmask-court-5, deathmask-gallery-6, deathmask-pavilion-7, deathmask-crossing-8, deathmask-tower-9, deathmask-court-10, deathmask-gallery-11, deathmask-pavilion-12, deathmask-crossing-13, deathmask-tower-14, deathmask-court-15, deathmask-gallery-16, deathmask-pavilion-17, deathmask-crossing-18, deathmask-tower-19, deathmask-court-20, deathmask-gallery-21, deathmask-pavilion-22, deathmask-crossing-23, deathmask-tower-24, deathmask-court-25
* LargeBackground — deathmask-gallery-1, deathmask-pavilion-2, deathmask-crossing-3, deathmask-tower-4, deathmask-court-5, deathmask-gallery-6, deathmask-pavilion-7, deathmask-crossing-8, deathmask-tower-9, deathmask-court-10, deathmask-gallery-11, deathmask-pavilion-12, deathmask-crossing-13, deathmask-tower-14, deathmask-court-15, deathmask-gallery-16, deathmask-pavilion-17, deathmask-crossing-18, deathmask-tower-19, deathmask-court-20, deathmask-gallery-21, deathmask-pavilion-22, deathmask-crossing-23, deathmask-tower-24, deathmask-court-25

### ChatGPT material revision — armoury

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/armoury/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs armoury and node tools/bake_collections.mjs armoury. Single texture critique addressed in the studded-steel treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — heater-plate, heater-grille, heater-staves, heater-boards, heater-timber, heater-panels, heater-scales, heater-brick, heater-ashlar, heater-slabs, heater-flags, heater-cobbles, heater-slate, heater-ore, heater-bedrock, heater-seep, heater-salt, heater-glass, heater-rubble, heater-shards
* Scenery — heater-plinth-1, heater-stall-2, heater-frame-3, heater-cart-4, heater-alcove-5, heater-steps-6, heater-shrine-7, heater-bench-8, heater-cache-9, heater-marker-10, heater-plinth-11, heater-stall-12, heater-frame-13, heater-cart-14, heater-alcove-15, heater-steps-16, heater-shrine-17, heater-bench-18, heater-cache-19, heater-marker-20, heater-plinth-21, heater-stall-22, heater-frame-23, heater-cart-24, heater-alcove-25, heater-steps-26, heater-shrine-27, heater-bench-28, heater-cache-29, heater-marker-30
* Hangings — heater-swag-1, heater-sign-2, heater-pendant-3, heater-standard-4, heater-shelf-5, heater-wheel-6, heater-screen-7, heater-triptych-8, heater-shutter-9, heater-chime-10, heater-swag-11, heater-sign-12, heater-pendant-13, heater-standard-14, heater-shelf-15, heater-wheel-16, heater-screen-17, heater-triptych-18, heater-shutter-19, heater-chime-20, heater-swag-21, heater-sign-22, heater-pendant-23, heater-standard-24, heater-shelf-25, heater-wheel-26, heater-screen-27, heater-triptych-28, heater-shutter-29, heater-chime-30, heater-swag-31, heater-sign-32, heater-pendant-33, heater-standard-34, heater-shelf-35, heater-wheel-36, heater-screen-37, heater-triptych-38, heater-shutter-39, heater-chime-40
* LargeScenery — heater-gallery-1, heater-pavilion-2, heater-crossing-3, heater-tower-4, heater-court-5, heater-gallery-6, heater-pavilion-7, heater-crossing-8, heater-tower-9, heater-court-10, heater-gallery-11, heater-pavilion-12, heater-crossing-13, heater-tower-14, heater-court-15, heater-gallery-16, heater-pavilion-17, heater-crossing-18, heater-tower-19, heater-court-20, heater-gallery-21, heater-pavilion-22, heater-crossing-23, heater-tower-24, heater-court-25
* LargeBackground — heater-gallery-1, heater-pavilion-2, heater-crossing-3, heater-tower-4, heater-court-5, heater-gallery-6, heater-pavilion-7, heater-crossing-8, heater-tower-9, heater-court-10, heater-gallery-11, heater-pavilion-12, heater-crossing-13, heater-tower-14, heater-court-15, heater-gallery-16, heater-pavilion-17, heater-crossing-18, heater-tower-19, heater-court-20, heater-gallery-21, heater-pavilion-22, heater-crossing-23, heater-tower-24, heater-court-25

### ChatGPT material revision — conservatory

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/conservatory/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs conservatory and node tools/bake_collections.mjs conservatory. Single texture critique addressed in the hooked-leaves treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — bud-ashlar, bud-flags, bud-slabs, bud-moss, bud-rubble, bud-cobbles, bud-render, bud-slate, bud-tiles, bud-curtain, bud-bark, bud-timber, bud-leaves, bud-roots, bud-water, bud-seep, bud-glass, bud-brick, bud-roof, bud-panels
* Scenery — bud-plinth-1, bud-stall-2, bud-frame-3, bud-cart-4, bud-alcove-5, bud-steps-6, bud-shrine-7, bud-bench-8, bud-cache-9, bud-marker-10, bud-plinth-11, bud-stall-12, bud-frame-13, bud-cart-14, bud-alcove-15, bud-steps-16, bud-shrine-17, bud-bench-18, bud-cache-19, bud-marker-20, bud-plinth-21, bud-stall-22, bud-frame-23, bud-cart-24, bud-alcove-25, bud-steps-26, bud-shrine-27, bud-bench-28, bud-cache-29, bud-marker-30
* Hangings — bud-swag-1, bud-sign-2, bud-pendant-3, bud-standard-4, bud-shelf-5, bud-wheel-6, bud-screen-7, bud-triptych-8, bud-shutter-9, bud-chime-10, bud-swag-11, bud-sign-12, bud-pendant-13, bud-standard-14, bud-shelf-15, bud-wheel-16, bud-screen-17, bud-triptych-18, bud-shutter-19, bud-chime-20, bud-swag-21, bud-sign-22, bud-pendant-23, bud-standard-24, bud-shelf-25, bud-wheel-26, bud-screen-27, bud-triptych-28, bud-shutter-29, bud-chime-30, bud-swag-31, bud-sign-32, bud-pendant-33, bud-standard-34, bud-shelf-35, bud-wheel-36, bud-screen-37, bud-triptych-38, bud-shutter-39, bud-chime-40
* LargeScenery — bud-gallery-1, bud-pavilion-2, bud-crossing-3, bud-tower-4, bud-court-5, bud-gallery-6, bud-pavilion-7, bud-crossing-8, bud-tower-9, bud-court-10, bud-gallery-11, bud-pavilion-12, bud-crossing-13, bud-tower-14, bud-court-15, bud-gallery-16, bud-pavilion-17, bud-crossing-18, bud-tower-19, bud-court-20, bud-gallery-21, bud-pavilion-22, bud-crossing-23, bud-tower-24, bud-court-25
* LargeBackground — bud-gallery-1, bud-pavilion-2, bud-crossing-3, bud-tower-4, bud-court-5, bud-gallery-6, bud-pavilion-7, bud-crossing-8, bud-tower-9, bud-court-10, bud-gallery-11, bud-pavilion-12, bud-crossing-13, bud-tower-14, bud-court-15, bud-gallery-16, bud-pavilion-17, bud-crossing-18, bud-tower-19, bud-court-20, bud-gallery-21, bud-pavilion-22, bud-crossing-23, bud-tower-24, bud-court-25

### ChatGPT material revision — menagerie

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/menagerie/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs menagerie and node tools/bake_collections.mjs menagerie. Single texture critique addressed in the cage-mesh treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — paw-ashlar, paw-flags, paw-slabs, paw-moss, paw-rubble, paw-cobbles, paw-render, paw-slate, paw-tiles, paw-curtain, paw-bark, paw-timber, paw-leaves, paw-roots, paw-water, paw-seep, paw-glass, paw-brick, paw-roof, paw-panels
* Scenery — paw-plinth-1, paw-stall-2, paw-frame-3, paw-cart-4, paw-alcove-5, paw-steps-6, paw-shrine-7, paw-bench-8, paw-cache-9, paw-marker-10, paw-plinth-11, paw-stall-12, paw-frame-13, paw-cart-14, paw-alcove-15, paw-steps-16, paw-shrine-17, paw-bench-18, paw-cache-19, paw-marker-20, paw-plinth-21, paw-stall-22, paw-frame-23, paw-cart-24, paw-alcove-25, paw-steps-26, paw-shrine-27, paw-bench-28, paw-cache-29, paw-marker-30
* Hangings — paw-swag-1, paw-sign-2, paw-pendant-3, paw-standard-4, paw-shelf-5, paw-wheel-6, paw-screen-7, paw-triptych-8, paw-shutter-9, paw-chime-10, paw-swag-11, paw-sign-12, paw-pendant-13, paw-standard-14, paw-shelf-15, paw-wheel-16, paw-screen-17, paw-triptych-18, paw-shutter-19, paw-chime-20, paw-swag-21, paw-sign-22, paw-pendant-23, paw-standard-24, paw-shelf-25, paw-wheel-26, paw-screen-27, paw-triptych-28, paw-shutter-29, paw-chime-30, paw-swag-31, paw-sign-32, paw-pendant-33, paw-standard-34, paw-shelf-35, paw-wheel-36, paw-screen-37, paw-triptych-38, paw-shutter-39, paw-chime-40
* LargeScenery — paw-gallery-1, paw-pavilion-2, paw-crossing-3, paw-tower-4, paw-court-5, paw-gallery-6, paw-pavilion-7, paw-crossing-8, paw-tower-9, paw-court-10, paw-gallery-11, paw-pavilion-12, paw-crossing-13, paw-tower-14, paw-court-15, paw-gallery-16, paw-pavilion-17, paw-crossing-18, paw-tower-19, paw-court-20, paw-gallery-21, paw-pavilion-22, paw-crossing-23, paw-tower-24, paw-court-25
* LargeBackground — paw-gallery-1, paw-pavilion-2, paw-crossing-3, paw-tower-4, paw-court-5, paw-gallery-6, paw-pavilion-7, paw-crossing-8, paw-tower-9, paw-court-10, paw-gallery-11, paw-pavilion-12, paw-crossing-13, paw-tower-14, paw-court-15, paw-gallery-16, paw-pavilion-17, paw-crossing-18, paw-tower-19, paw-court-20, paw-gallery-21, paw-pavilion-22, paw-crossing-23, paw-tower-24, paw-court-25

### ChatGPT material revision — mirrors

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/mirrors/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs mirrors and node tools/bake_collections.mjs mirrors. Single texture critique addressed in the silver-tarnish treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — facet-ashlar, facet-slabs, facet-flags, facet-brick, facet-tiles, facet-roof, facet-render, facet-panels, facet-boards, facet-timber, facet-curtain, facet-ice, facet-plate, facet-scales, facet-cobbles, facet-slate, facet-salt, facet-glass, facet-grille, facet-shards
* Scenery — facet-plinth-1, facet-stall-2, facet-frame-3, facet-cart-4, facet-alcove-5, facet-steps-6, facet-shrine-7, facet-bench-8, facet-cache-9, facet-marker-10, facet-plinth-11, facet-stall-12, facet-frame-13, facet-cart-14, facet-alcove-15, facet-steps-16, facet-shrine-17, facet-bench-18, facet-cache-19, facet-marker-20, facet-plinth-21, facet-stall-22, facet-frame-23, facet-cart-24, facet-alcove-25, facet-steps-26, facet-shrine-27, facet-bench-28, facet-cache-29, facet-marker-30
* Hangings — facet-swag-1, facet-sign-2, facet-pendant-3, facet-standard-4, facet-shelf-5, facet-wheel-6, facet-screen-7, facet-triptych-8, facet-shutter-9, facet-chime-10, facet-swag-11, facet-sign-12, facet-pendant-13, facet-standard-14, facet-shelf-15, facet-wheel-16, facet-screen-17, facet-triptych-18, facet-shutter-19, facet-chime-20, facet-swag-21, facet-sign-22, facet-pendant-23, facet-standard-24, facet-shelf-25, facet-wheel-26, facet-screen-27, facet-triptych-28, facet-shutter-29, facet-chime-30, facet-swag-31, facet-sign-32, facet-pendant-33, facet-standard-34, facet-shelf-35, facet-wheel-36, facet-screen-37, facet-triptych-38, facet-shutter-39, facet-chime-40
* LargeScenery — facet-gallery-1, facet-pavilion-2, facet-crossing-3, facet-tower-4, facet-court-5, facet-gallery-6, facet-pavilion-7, facet-crossing-8, facet-tower-9, facet-court-10, facet-gallery-11, facet-pavilion-12, facet-crossing-13, facet-tower-14, facet-court-15, facet-gallery-16, facet-pavilion-17, facet-crossing-18, facet-tower-19, facet-court-20, facet-gallery-21, facet-pavilion-22, facet-crossing-23, facet-tower-24, facet-court-25
* LargeBackground — facet-gallery-1, facet-pavilion-2, facet-crossing-3, facet-tower-4, facet-court-5, facet-gallery-6, facet-pavilion-7, facet-crossing-8, facet-tower-9, facet-court-10, facet-gallery-11, facet-pavilion-12, facet-crossing-13, facet-tower-14, facet-court-15, facet-gallery-16, facet-pavilion-17, facet-crossing-18, facet-tower-19, facet-court-20, facet-gallery-21, facet-pavilion-22, facet-crossing-23, facet-tower-24, facet-court-25

### ChatGPT material revision — foundry

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/foundry/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs foundry and node tools/bake_collections.mjs foundry. Single texture critique addressed in the cooling-plates treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — crucible-plate, crucible-grille, crucible-staves, crucible-boards, crucible-timber, crucible-panels, crucible-scales, crucible-brick, crucible-ashlar, crucible-slabs, crucible-flags, crucible-cobbles, crucible-slate, crucible-ore, crucible-bedrock, crucible-seep, crucible-salt, crucible-lava, crucible-rubble, crucible-shards
* Scenery — crucible-plinth-1, crucible-stall-2, crucible-frame-3, crucible-cart-4, crucible-alcove-5, crucible-steps-6, crucible-shrine-7, crucible-bench-8, crucible-cache-9, crucible-marker-10, crucible-plinth-11, crucible-stall-12, crucible-frame-13, crucible-cart-14, crucible-alcove-15, crucible-steps-16, crucible-shrine-17, crucible-bench-18, crucible-cache-19, crucible-marker-20, crucible-plinth-21, crucible-stall-22, crucible-frame-23, crucible-cart-24, crucible-alcove-25, crucible-steps-26, crucible-shrine-27, crucible-bench-28, crucible-cache-29, crucible-marker-30
* Hangings — crucible-swag-1, crucible-sign-2, crucible-pendant-3, crucible-standard-4, crucible-shelf-5, crucible-wheel-6, crucible-screen-7, crucible-triptych-8, crucible-shutter-9, crucible-chime-10, crucible-swag-11, crucible-sign-12, crucible-pendant-13, crucible-standard-14, crucible-shelf-15, crucible-wheel-16, crucible-screen-17, crucible-triptych-18, crucible-shutter-19, crucible-chime-20, crucible-swag-21, crucible-sign-22, crucible-pendant-23, crucible-standard-24, crucible-shelf-25, crucible-wheel-26, crucible-screen-27, crucible-triptych-28, crucible-shutter-29, crucible-chime-30, crucible-swag-31, crucible-sign-32, crucible-pendant-33, crucible-standard-34, crucible-shelf-35, crucible-wheel-36, crucible-screen-37, crucible-triptych-38, crucible-shutter-39, crucible-chime-40
* LargeScenery — crucible-gallery-1, crucible-pavilion-2, crucible-crossing-3, crucible-tower-4, crucible-court-5, crucible-gallery-6, crucible-pavilion-7, crucible-crossing-8, crucible-tower-9, crucible-court-10, crucible-gallery-11, crucible-pavilion-12, crucible-crossing-13, crucible-tower-14, crucible-court-15, crucible-gallery-16, crucible-pavilion-17, crucible-crossing-18, crucible-tower-19, crucible-court-20, crucible-gallery-21, crucible-pavilion-22, crucible-crossing-23, crucible-tower-24, crucible-court-25
* LargeBackground — crucible-gallery-1, crucible-pavilion-2, crucible-crossing-3, crucible-tower-4, crucible-court-5, crucible-gallery-6, crucible-pavilion-7, crucible-crossing-8, crucible-tower-9, crucible-court-10, crucible-gallery-11, crucible-pavilion-12, crucible-crossing-13, crucible-tower-14, crucible-court-15, crucible-gallery-16, crucible-pavilion-17, crucible-crossing-18, crucible-tower-19, crucible-court-20, crucible-gallery-21, crucible-pavilion-22, crucible-crossing-23, crucible-tower-24, crucible-court-25

### ChatGPT material revision — clock

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/clock/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs clock and node tools/bake_collections.mjs clock. Single texture critique addressed in the brass-dial treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — ratchet-plate, ratchet-grille, ratchet-staves, ratchet-boards, ratchet-timber, ratchet-panels, ratchet-scales, ratchet-brick, ratchet-ashlar, ratchet-slabs, ratchet-flags, ratchet-cobbles, ratchet-slate, ratchet-ore, ratchet-bedrock, ratchet-seep, ratchet-salt, ratchet-glass, ratchet-rubble, ratchet-shards
* Scenery — ratchet-plinth-1, ratchet-stall-2, ratchet-frame-3, ratchet-cart-4, ratchet-alcove-5, ratchet-steps-6, ratchet-shrine-7, ratchet-bench-8, ratchet-cache-9, ratchet-marker-10, ratchet-plinth-11, ratchet-stall-12, ratchet-frame-13, ratchet-cart-14, ratchet-alcove-15, ratchet-steps-16, ratchet-shrine-17, ratchet-bench-18, ratchet-cache-19, ratchet-marker-20, ratchet-plinth-21, ratchet-stall-22, ratchet-frame-23, ratchet-cart-24, ratchet-alcove-25, ratchet-steps-26, ratchet-shrine-27, ratchet-bench-28, ratchet-cache-29, ratchet-marker-30
* Hangings — ratchet-swag-1, ratchet-sign-2, ratchet-pendant-3, ratchet-standard-4, ratchet-shelf-5, ratchet-wheel-6, ratchet-screen-7, ratchet-triptych-8, ratchet-shutter-9, ratchet-chime-10, ratchet-swag-11, ratchet-sign-12, ratchet-pendant-13, ratchet-standard-14, ratchet-shelf-15, ratchet-wheel-16, ratchet-screen-17, ratchet-triptych-18, ratchet-shutter-19, ratchet-chime-20, ratchet-swag-21, ratchet-sign-22, ratchet-pendant-23, ratchet-standard-24, ratchet-shelf-25, ratchet-wheel-26, ratchet-screen-27, ratchet-triptych-28, ratchet-shutter-29, ratchet-chime-30, ratchet-swag-31, ratchet-sign-32, ratchet-pendant-33, ratchet-standard-34, ratchet-shelf-35, ratchet-wheel-36, ratchet-screen-37, ratchet-triptych-38, ratchet-shutter-39, ratchet-chime-40
* LargeScenery — ratchet-gallery-1, ratchet-pavilion-2, ratchet-crossing-3, ratchet-tower-4, ratchet-court-5, ratchet-gallery-6, ratchet-pavilion-7, ratchet-crossing-8, ratchet-tower-9, ratchet-court-10, ratchet-gallery-11, ratchet-pavilion-12, ratchet-crossing-13, ratchet-tower-14, ratchet-court-15, ratchet-gallery-16, ratchet-pavilion-17, ratchet-crossing-18, ratchet-tower-19, ratchet-court-20, ratchet-gallery-21, ratchet-pavilion-22, ratchet-crossing-23, ratchet-tower-24, ratchet-court-25
* LargeBackground — ratchet-gallery-1, ratchet-pavilion-2, ratchet-crossing-3, ratchet-tower-4, ratchet-court-5, ratchet-gallery-6, ratchet-pavilion-7, ratchet-crossing-8, ratchet-tower-9, ratchet-court-10, ratchet-gallery-11, ratchet-pavilion-12, ratchet-crossing-13, ratchet-tower-14, ratchet-court-15, ratchet-gallery-16, ratchet-pavilion-17, ratchet-crossing-18, ratchet-tower-19, ratchet-court-20, ratchet-gallery-21, ratchet-pavilion-22, ratchet-crossing-23, ratchet-tower-24, ratchet-court-25

### ChatGPT material revision — observatory

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/observatory/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs observatory and node tools/bake_collections.mjs observatory. Single texture critique addressed in the meridian treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — polaris-ashlar, polaris-slabs, polaris-flags, polaris-frost, polaris-tiles, polaris-roof, polaris-render, polaris-panels, polaris-boards, polaris-timber, polaris-curtain, polaris-glass, polaris-plate, polaris-scales, polaris-cobbles, polaris-slate, polaris-salt, polaris-ice, polaris-grille, polaris-shards
* Scenery — polaris-plinth-1, polaris-stall-2, polaris-frame-3, polaris-cart-4, polaris-alcove-5, polaris-steps-6, polaris-shrine-7, polaris-bench-8, polaris-cache-9, polaris-marker-10, polaris-plinth-11, polaris-stall-12, polaris-frame-13, polaris-cart-14, polaris-alcove-15, polaris-steps-16, polaris-shrine-17, polaris-bench-18, polaris-cache-19, polaris-marker-20, polaris-plinth-21, polaris-stall-22, polaris-frame-23, polaris-cart-24, polaris-alcove-25, polaris-steps-26, polaris-shrine-27, polaris-bench-28, polaris-cache-29, polaris-marker-30
* Hangings — polaris-swag-1, polaris-sign-2, polaris-pendant-3, polaris-standard-4, polaris-shelf-5, polaris-wheel-6, polaris-screen-7, polaris-triptych-8, polaris-shutter-9, polaris-chime-10, polaris-swag-11, polaris-sign-12, polaris-pendant-13, polaris-standard-14, polaris-shelf-15, polaris-wheel-16, polaris-screen-17, polaris-triptych-18, polaris-shutter-19, polaris-chime-20, polaris-swag-21, polaris-sign-22, polaris-pendant-23, polaris-standard-24, polaris-shelf-25, polaris-wheel-26, polaris-screen-27, polaris-triptych-28, polaris-shutter-29, polaris-chime-30, polaris-swag-31, polaris-sign-32, polaris-pendant-33, polaris-standard-34, polaris-shelf-35, polaris-wheel-36, polaris-screen-37, polaris-triptych-38, polaris-shutter-39, polaris-chime-40
* LargeScenery — polaris-gallery-1, polaris-pavilion-2, polaris-crossing-3, polaris-tower-4, polaris-court-5, polaris-gallery-6, polaris-pavilion-7, polaris-crossing-8, polaris-tower-9, polaris-court-10, polaris-gallery-11, polaris-pavilion-12, polaris-crossing-13, polaris-tower-14, polaris-court-15, polaris-gallery-16, polaris-pavilion-17, polaris-crossing-18, polaris-tower-19, polaris-court-20, polaris-gallery-21, polaris-pavilion-22, polaris-crossing-23, polaris-tower-24, polaris-court-25
* LargeBackground — polaris-gallery-1, polaris-pavilion-2, polaris-crossing-3, polaris-tower-4, polaris-court-5, polaris-gallery-6, polaris-pavilion-7, polaris-crossing-8, polaris-tower-9, polaris-court-10, polaris-gallery-11, polaris-pavilion-12, polaris-crossing-13, polaris-tower-14, polaris-court-15, polaris-gallery-16, polaris-pavilion-17, polaris-crossing-18, polaris-tower-19, polaris-court-20, polaris-gallery-21, polaris-pavilion-22, polaris-crossing-23, polaris-tower-24, polaris-court-25

### ChatGPT material revision — ramparts

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/ramparts/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs ramparts and node tools/bake_collections.mjs ramparts. Single texture critique addressed in the chipped-courses treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — merlon-ashlar, merlon-slabs, merlon-flags, merlon-brick, merlon-render, merlon-boards, merlon-timber, merlon-staves, merlon-panels, merlon-roof, merlon-scales, merlon-cobbles, merlon-rubble, merlon-moss, merlon-curtain, merlon-grille, merlon-plate, merlon-glass, merlon-reeds, merlon-slate
* Scenery — merlon-plinth-1, merlon-stall-2, merlon-frame-3, merlon-cart-4, merlon-alcove-5, merlon-steps-6, merlon-shrine-7, merlon-bench-8, merlon-cache-9, merlon-marker-10, merlon-plinth-11, merlon-stall-12, merlon-frame-13, merlon-cart-14, merlon-alcove-15, merlon-steps-16, merlon-shrine-17, merlon-bench-18, merlon-cache-19, merlon-marker-20, merlon-plinth-21, merlon-stall-22, merlon-frame-23, merlon-cart-24, merlon-alcove-25, merlon-steps-26, merlon-shrine-27, merlon-bench-28, merlon-cache-29, merlon-marker-30
* Hangings — merlon-swag-1, merlon-sign-2, merlon-pendant-3, merlon-standard-4, merlon-shelf-5, merlon-wheel-6, merlon-screen-7, merlon-triptych-8, merlon-shutter-9, merlon-chime-10, merlon-swag-11, merlon-sign-12, merlon-pendant-13, merlon-standard-14, merlon-shelf-15, merlon-wheel-16, merlon-screen-17, merlon-triptych-18, merlon-shutter-19, merlon-chime-20, merlon-swag-21, merlon-sign-22, merlon-pendant-23, merlon-standard-24, merlon-shelf-25, merlon-wheel-26, merlon-screen-27, merlon-triptych-28, merlon-shutter-29, merlon-chime-30, merlon-swag-31, merlon-sign-32, merlon-pendant-33, merlon-standard-34, merlon-shelf-35, merlon-wheel-36, merlon-screen-37, merlon-triptych-38, merlon-shutter-39, merlon-chime-40
* LargeScenery — merlon-gallery-1, merlon-pavilion-2, merlon-crossing-3, merlon-tower-4, merlon-court-5, merlon-gallery-6, merlon-pavilion-7, merlon-crossing-8, merlon-tower-9, merlon-court-10, merlon-gallery-11, merlon-pavilion-12, merlon-crossing-13, merlon-tower-14, merlon-court-15, merlon-gallery-16, merlon-pavilion-17, merlon-crossing-18, merlon-tower-19, merlon-court-20, merlon-gallery-21, merlon-pavilion-22, merlon-crossing-23, merlon-tower-24, merlon-court-25
* LargeBackground — merlon-gallery-1, merlon-pavilion-2, merlon-crossing-3, merlon-tower-4, merlon-court-5, merlon-gallery-6, merlon-pavilion-7, merlon-crossing-8, merlon-tower-9, merlon-court-10, merlon-gallery-11, merlon-pavilion-12, merlon-crossing-13, merlon-tower-14, merlon-court-15, merlon-gallery-16, merlon-pavilion-17, merlon-crossing-18, merlon-tower-19, merlon-court-20, merlon-gallery-21, merlon-pavilion-22, merlon-crossing-23, merlon-tower-24, merlon-court-25

### ChatGPT material revision — keep

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/keep/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs keep and node tools/bake_collections.mjs keep. Single texture critique addressed in the oxblood-stone treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — coronet-ashlar, coronet-slabs, coronet-flags, coronet-brick, coronet-tiles, coronet-roof, coronet-render, coronet-panels, coronet-boards, coronet-timber, coronet-curtain, coronet-glass, coronet-plate, coronet-scales, coronet-cobbles, coronet-slate, coronet-salt, coronet-bedoutcrop, coronet-grille, coronet-shards
* Scenery — coronet-plinth-1, coronet-stall-2, coronet-frame-3, coronet-cart-4, coronet-alcove-5, coronet-steps-6, coronet-shrine-7, coronet-bench-8, coronet-cache-9, coronet-marker-10, coronet-plinth-11, coronet-stall-12, coronet-frame-13, coronet-cart-14, coronet-alcove-15, coronet-steps-16, coronet-shrine-17, coronet-bench-18, coronet-cache-19, coronet-marker-20, coronet-plinth-21, coronet-stall-22, coronet-frame-23, coronet-cart-24, coronet-alcove-25, coronet-steps-26, coronet-shrine-27, coronet-bench-28, coronet-cache-29, coronet-marker-30
* Hangings — coronet-swag-1, coronet-sign-2, coronet-pendant-3, coronet-standard-4, coronet-shelf-5, coronet-wheel-6, coronet-screen-7, coronet-triptych-8, coronet-shutter-9, coronet-chime-10, coronet-swag-11, coronet-sign-12, coronet-pendant-13, coronet-standard-14, coronet-shelf-15, coronet-wheel-16, coronet-screen-17, coronet-triptych-18, coronet-shutter-19, coronet-chime-20, coronet-swag-21, coronet-sign-22, coronet-pendant-23, coronet-standard-24, coronet-shelf-25, coronet-wheel-26, coronet-screen-27, coronet-triptych-28, coronet-shutter-29, coronet-chime-30, coronet-swag-31, coronet-sign-32, coronet-pendant-33, coronet-standard-34, coronet-shelf-35, coronet-wheel-36, coronet-screen-37, coronet-triptych-38, coronet-shutter-39, coronet-chime-40
* LargeScenery — coronet-gallery-1, coronet-pavilion-2, coronet-crossing-3, coronet-tower-4, coronet-court-5, coronet-gallery-6, coronet-pavilion-7, coronet-crossing-8, coronet-tower-9, coronet-court-10, coronet-gallery-11, coronet-pavilion-12, coronet-crossing-13, coronet-tower-14, coronet-court-15, coronet-gallery-16, coronet-pavilion-17, coronet-crossing-18, coronet-tower-19, coronet-court-20, coronet-gallery-21, coronet-pavilion-22, coronet-crossing-23, coronet-tower-24, coronet-court-25
* LargeBackground — coronet-gallery-1, coronet-pavilion-2, coronet-crossing-3, coronet-tower-4, coronet-court-5, coronet-gallery-6, coronet-pavilion-7, coronet-crossing-8, coronet-tower-9, coronet-court-10, coronet-gallery-11, coronet-pavilion-12, coronet-crossing-13, coronet-tower-14, coronet-court-15, coronet-gallery-16, coronet-pavilion-17, coronet-crossing-18, coronet-tower-19, coronet-court-20, coronet-gallery-21, coronet-pavilion-22, coronet-crossing-23, coronet-tower-24, coronet-court-25

### ChatGPT material revision — spire

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/spire/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs spire and node tools/bake_collections.mjs spire. Single texture critique addressed in the upright-ribs treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — eclipse-ashlar, eclipse-slabs, eclipse-flags, eclipse-brick, eclipse-tiles, eclipse-roof, eclipse-render, eclipse-panels, eclipse-boards, eclipse-timber, eclipse-curtain, eclipse-glass, eclipse-plate, eclipse-scales, eclipse-cobbles, eclipse-slate, eclipse-salt, eclipse-bedoutcrop, eclipse-grille, eclipse-shards
* Scenery — eclipse-plinth-1, eclipse-stall-2, eclipse-frame-3, eclipse-cart-4, eclipse-alcove-5, eclipse-steps-6, eclipse-shrine-7, eclipse-bench-8, eclipse-cache-9, eclipse-marker-10, eclipse-plinth-11, eclipse-stall-12, eclipse-frame-13, eclipse-cart-14, eclipse-alcove-15, eclipse-steps-16, eclipse-shrine-17, eclipse-bench-18, eclipse-cache-19, eclipse-marker-20, eclipse-plinth-21, eclipse-stall-22, eclipse-frame-23, eclipse-cart-24, eclipse-alcove-25, eclipse-steps-26, eclipse-shrine-27, eclipse-bench-28, eclipse-cache-29, eclipse-marker-30
* Hangings — eclipse-swag-1, eclipse-sign-2, eclipse-pendant-3, eclipse-standard-4, eclipse-shelf-5, eclipse-wheel-6, eclipse-screen-7, eclipse-triptych-8, eclipse-shutter-9, eclipse-chime-10, eclipse-swag-11, eclipse-sign-12, eclipse-pendant-13, eclipse-standard-14, eclipse-shelf-15, eclipse-wheel-16, eclipse-screen-17, eclipse-triptych-18, eclipse-shutter-19, eclipse-chime-20, eclipse-swag-21, eclipse-sign-22, eclipse-pendant-23, eclipse-standard-24, eclipse-shelf-25, eclipse-wheel-26, eclipse-screen-27, eclipse-triptych-28, eclipse-shutter-29, eclipse-chime-30, eclipse-swag-31, eclipse-sign-32, eclipse-pendant-33, eclipse-standard-34, eclipse-shelf-35, eclipse-wheel-36, eclipse-screen-37, eclipse-triptych-38, eclipse-shutter-39, eclipse-chime-40
* LargeScenery — eclipse-gallery-1, eclipse-pavilion-2, eclipse-crossing-3, eclipse-tower-4, eclipse-court-5, eclipse-gallery-6, eclipse-pavilion-7, eclipse-crossing-8, eclipse-tower-9, eclipse-court-10, eclipse-gallery-11, eclipse-pavilion-12, eclipse-crossing-13, eclipse-tower-14, eclipse-court-15, eclipse-gallery-16, eclipse-pavilion-17, eclipse-crossing-18, eclipse-tower-19, eclipse-court-20, eclipse-gallery-21, eclipse-pavilion-22, eclipse-crossing-23, eclipse-tower-24, eclipse-court-25
* LargeBackground — eclipse-gallery-1, eclipse-pavilion-2, eclipse-crossing-3, eclipse-tower-4, eclipse-court-5, eclipse-gallery-6, eclipse-pavilion-7, eclipse-crossing-8, eclipse-tower-9, eclipse-court-10, eclipse-gallery-11, eclipse-pavilion-12, eclipse-crossing-13, eclipse-tower-14, eclipse-court-15, eclipse-gallery-16, eclipse-pavilion-17, eclipse-crossing-18, eclipse-tower-19, eclipse-court-20, eclipse-gallery-21, eclipse-pavilion-22, eclipse-crossing-23, eclipse-tower-24, eclipse-court-25

### ChatGPT material revision — barbican

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/barbican/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs barbican and node tools/bake_collections.mjs barbican. Single texture critique addressed in the portcullis treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — portcullis-ashlar, portcullis-slabs, portcullis-flags, portcullis-brick, portcullis-render, portcullis-boards, portcullis-timber, portcullis-staves, portcullis-panels, portcullis-roof, portcullis-scales, portcullis-cobbles, portcullis-rubble, portcullis-moss, portcullis-curtain, portcullis-grille, portcullis-plate, portcullis-glass, portcullis-reeds, portcullis-slate
* Scenery — portcullis-plinth-1, portcullis-stall-2, portcullis-frame-3, portcullis-cart-4, portcullis-alcove-5, portcullis-steps-6, portcullis-shrine-7, portcullis-bench-8, portcullis-cache-9, portcullis-marker-10, portcullis-plinth-11, portcullis-stall-12, portcullis-frame-13, portcullis-cart-14, portcullis-alcove-15, portcullis-steps-16, portcullis-shrine-17, portcullis-bench-18, portcullis-cache-19, portcullis-marker-20, portcullis-plinth-21, portcullis-stall-22, portcullis-frame-23, portcullis-cart-24, portcullis-alcove-25, portcullis-steps-26, portcullis-shrine-27, portcullis-bench-28, portcullis-cache-29, portcullis-marker-30
* Hangings — portcullis-swag-1, portcullis-sign-2, portcullis-pendant-3, portcullis-standard-4, portcullis-shelf-5, portcullis-wheel-6, portcullis-screen-7, portcullis-triptych-8, portcullis-shutter-9, portcullis-chime-10, portcullis-swag-11, portcullis-sign-12, portcullis-pendant-13, portcullis-standard-14, portcullis-shelf-15, portcullis-wheel-16, portcullis-screen-17, portcullis-triptych-18, portcullis-shutter-19, portcullis-chime-20, portcullis-swag-21, portcullis-sign-22, portcullis-pendant-23, portcullis-standard-24, portcullis-shelf-25, portcullis-wheel-26, portcullis-screen-27, portcullis-triptych-28, portcullis-shutter-29, portcullis-chime-30, portcullis-swag-31, portcullis-sign-32, portcullis-pendant-33, portcullis-standard-34, portcullis-shelf-35, portcullis-wheel-36, portcullis-screen-37, portcullis-triptych-38, portcullis-shutter-39, portcullis-chime-40
* LargeScenery — portcullis-gallery-1, portcullis-pavilion-2, portcullis-crossing-3, portcullis-tower-4, portcullis-court-5, portcullis-gallery-6, portcullis-pavilion-7, portcullis-crossing-8, portcullis-tower-9, portcullis-court-10, portcullis-gallery-11, portcullis-pavilion-12, portcullis-crossing-13, portcullis-tower-14, portcullis-court-15, portcullis-gallery-16, portcullis-pavilion-17, portcullis-crossing-18, portcullis-tower-19, portcullis-court-20, portcullis-gallery-21, portcullis-pavilion-22, portcullis-crossing-23, portcullis-tower-24, portcullis-court-25
* LargeBackground — portcullis-gallery-1, portcullis-pavilion-2, portcullis-crossing-3, portcullis-tower-4, portcullis-court-5, portcullis-gallery-6, portcullis-pavilion-7, portcullis-crossing-8, portcullis-tower-9, portcullis-court-10, portcullis-gallery-11, portcullis-pavilion-12, portcullis-crossing-13, portcullis-tower-14, portcullis-court-15, portcullis-gallery-16, portcullis-pavilion-17, portcullis-crossing-18, portcullis-tower-19, portcullis-court-20, portcullis-gallery-21, portcullis-pavilion-22, portcullis-crossing-23, portcullis-tower-24, portcullis-court-25

### ChatGPT material revision — chainmarket

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/chainmarket/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs chainmarket and node tools/bake_collections.mjs chainmarket. Single texture critique addressed in the awning-stripes treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — pulley-ashlar, pulley-slabs, pulley-flags, pulley-brick, pulley-render, pulley-boards, pulley-timber, pulley-staves, pulley-panels, pulley-roof, pulley-scales, pulley-cobbles, pulley-rubble, pulley-moss, pulley-curtain, pulley-grille, pulley-plate, pulley-glass, pulley-reeds, pulley-slate
* Scenery — pulley-plinth-1, pulley-stall-2, pulley-frame-3, pulley-cart-4, pulley-alcove-5, pulley-steps-6, pulley-shrine-7, pulley-bench-8, pulley-cache-9, pulley-marker-10, pulley-plinth-11, pulley-stall-12, pulley-frame-13, pulley-cart-14, pulley-alcove-15, pulley-steps-16, pulley-shrine-17, pulley-bench-18, pulley-cache-19, pulley-marker-20, pulley-plinth-21, pulley-stall-22, pulley-frame-23, pulley-cart-24, pulley-alcove-25, pulley-steps-26, pulley-shrine-27, pulley-bench-28, pulley-cache-29, pulley-marker-30
* Hangings — pulley-swag-1, pulley-sign-2, pulley-pendant-3, pulley-standard-4, pulley-shelf-5, pulley-wheel-6, pulley-screen-7, pulley-triptych-8, pulley-shutter-9, pulley-chime-10, pulley-swag-11, pulley-sign-12, pulley-pendant-13, pulley-standard-14, pulley-shelf-15, pulley-wheel-16, pulley-screen-17, pulley-triptych-18, pulley-shutter-19, pulley-chime-20, pulley-swag-21, pulley-sign-22, pulley-pendant-23, pulley-standard-24, pulley-shelf-25, pulley-wheel-26, pulley-screen-27, pulley-triptych-28, pulley-shutter-29, pulley-chime-30, pulley-swag-31, pulley-sign-32, pulley-pendant-33, pulley-standard-34, pulley-shelf-35, pulley-wheel-36, pulley-screen-37, pulley-triptych-38, pulley-shutter-39, pulley-chime-40
* LargeScenery — pulley-gallery-1, pulley-pavilion-2, pulley-crossing-3, pulley-tower-4, pulley-court-5, pulley-gallery-6, pulley-pavilion-7, pulley-crossing-8, pulley-tower-9, pulley-court-10, pulley-gallery-11, pulley-pavilion-12, pulley-crossing-13, pulley-tower-14, pulley-court-15, pulley-gallery-16, pulley-pavilion-17, pulley-crossing-18, pulley-tower-19, pulley-court-20, pulley-gallery-21, pulley-pavilion-22, pulley-crossing-23, pulley-tower-24, pulley-court-25
* LargeBackground — pulley-gallery-1, pulley-pavilion-2, pulley-crossing-3, pulley-tower-4, pulley-court-5, pulley-gallery-6, pulley-pavilion-7, pulley-crossing-8, pulley-tower-9, pulley-court-10, pulley-gallery-11, pulley-pavilion-12, pulley-crossing-13, pulley-tower-14, pulley-court-15, pulley-gallery-16, pulley-pavilion-17, pulley-crossing-18, pulley-tower-19, pulley-court-20, pulley-gallery-21, pulley-pavilion-22, pulley-crossing-23, pulley-tower-24, pulley-court-25

### ChatGPT material revision — cinder

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/cinder/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs cinder and node tools/bake_collections.mjs cinder. Single texture critique addressed in the ember-soot treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — forge-ashlar, forge-slabs, forge-flags, forge-brick, forge-render, forge-boards, forge-timber, forge-staves, forge-panels, forge-roof, forge-scales, forge-cobbles, forge-rubble, forge-moss, forge-curtain, forge-grille, forge-plate, forge-lava, forge-reeds, forge-slate
* Scenery — forge-plinth-1, forge-stall-2, forge-frame-3, forge-cart-4, forge-alcove-5, forge-steps-6, forge-shrine-7, forge-bench-8, forge-cache-9, forge-marker-10, forge-plinth-11, forge-stall-12, forge-frame-13, forge-cart-14, forge-alcove-15, forge-steps-16, forge-shrine-17, forge-bench-18, forge-cache-19, forge-marker-20, forge-plinth-21, forge-stall-22, forge-frame-23, forge-cart-24, forge-alcove-25, forge-steps-26, forge-shrine-27, forge-bench-28, forge-cache-29, forge-marker-30
* Hangings — forge-swag-1, forge-sign-2, forge-pendant-3, forge-standard-4, forge-shelf-5, forge-wheel-6, forge-screen-7, forge-triptych-8, forge-shutter-9, forge-chime-10, forge-swag-11, forge-sign-12, forge-pendant-13, forge-standard-14, forge-shelf-15, forge-wheel-16, forge-screen-17, forge-triptych-18, forge-shutter-19, forge-chime-20, forge-swag-21, forge-sign-22, forge-pendant-23, forge-standard-24, forge-shelf-25, forge-wheel-26, forge-screen-27, forge-triptych-28, forge-shutter-29, forge-chime-30, forge-swag-31, forge-sign-32, forge-pendant-33, forge-standard-34, forge-shelf-35, forge-wheel-36, forge-screen-37, forge-triptych-38, forge-shutter-39, forge-chime-40
* LargeScenery — forge-gallery-1, forge-pavilion-2, forge-crossing-3, forge-tower-4, forge-court-5, forge-gallery-6, forge-pavilion-7, forge-crossing-8, forge-tower-9, forge-court-10, forge-gallery-11, forge-pavilion-12, forge-crossing-13, forge-tower-14, forge-court-15, forge-gallery-16, forge-pavilion-17, forge-crossing-18, forge-tower-19, forge-court-20, forge-gallery-21, forge-pavilion-22, forge-crossing-23, forge-tower-24, forge-court-25
* LargeBackground — forge-gallery-1, forge-pavilion-2, forge-crossing-3, forge-tower-4, forge-court-5, forge-gallery-6, forge-pavilion-7, forge-crossing-8, forge-tower-9, forge-court-10, forge-gallery-11, forge-pavilion-12, forge-crossing-13, forge-tower-14, forge-court-15, forge-gallery-16, forge-pavilion-17, forge-crossing-18, forge-tower-19, forge-court-20, forge-gallery-21, forge-pavilion-22, forge-crossing-23, forge-tower-24, forge-court-25

### ChatGPT material revision — rookeries

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/rookeries/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs rookeries and node tools/bake_collections.mjs rookeries. Single texture critique addressed in the exposed-lath treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — rook-ashlar, rook-slabs, rook-flags, rook-brick, rook-render, rook-boards, rook-timber, rook-staves, rook-panels, rook-roof, rook-scales, rook-cobbles, rook-rubble, rook-moss, rook-curtain, rook-grille, rook-plate, rook-glass, rook-reeds, rook-slate
* Scenery — rook-plinth-1, rook-stall-2, rook-frame-3, rook-cart-4, rook-alcove-5, rook-steps-6, rook-shrine-7, rook-bench-8, rook-cache-9, rook-marker-10, rook-plinth-11, rook-stall-12, rook-frame-13, rook-cart-14, rook-alcove-15, rook-steps-16, rook-shrine-17, rook-bench-18, rook-cache-19, rook-marker-20, rook-plinth-21, rook-stall-22, rook-frame-23, rook-cart-24, rook-alcove-25, rook-steps-26, rook-shrine-27, rook-bench-28, rook-cache-29, rook-marker-30
* Hangings — rook-swag-1, rook-sign-2, rook-pendant-3, rook-standard-4, rook-shelf-5, rook-wheel-6, rook-screen-7, rook-triptych-8, rook-shutter-9, rook-chime-10, rook-swag-11, rook-sign-12, rook-pendant-13, rook-standard-14, rook-shelf-15, rook-wheel-16, rook-screen-17, rook-triptych-18, rook-shutter-19, rook-chime-20, rook-swag-21, rook-sign-22, rook-pendant-23, rook-standard-24, rook-shelf-25, rook-wheel-26, rook-screen-27, rook-triptych-28, rook-shutter-29, rook-chime-30, rook-swag-31, rook-sign-32, rook-pendant-33, rook-standard-34, rook-shelf-35, rook-wheel-36, rook-screen-37, rook-triptych-38, rook-shutter-39, rook-chime-40
* LargeScenery — rook-gallery-1, rook-pavilion-2, rook-crossing-3, rook-tower-4, rook-court-5, rook-gallery-6, rook-pavilion-7, rook-crossing-8, rook-tower-9, rook-court-10, rook-gallery-11, rook-pavilion-12, rook-crossing-13, rook-tower-14, rook-court-15, rook-gallery-16, rook-pavilion-17, rook-crossing-18, rook-tower-19, rook-court-20, rook-gallery-21, rook-pavilion-22, rook-crossing-23, rook-tower-24, rook-court-25
* LargeBackground — rook-gallery-1, rook-pavilion-2, rook-crossing-3, rook-tower-4, rook-court-5, rook-gallery-6, rook-pavilion-7, rook-crossing-8, rook-tower-9, rook-court-10, rook-gallery-11, rook-pavilion-12, rook-crossing-13, rook-tower-14, rook-court-15, rook-gallery-16, rook-pavilion-17, rook-crossing-18, rook-tower-19, rook-court-20, rook-gallery-21, rook-pavilion-22, rook-crossing-23, rook-tower-24, rook-court-25

### ChatGPT material revision — barracks

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/barracks/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs barracks and node tools/bake_collections.mjs barracks. Single texture critique addressed in the boot-scuffs treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — chevron-ashlar, chevron-slabs, chevron-flags, chevron-brick, chevron-render, chevron-boards, chevron-timber, chevron-staves, chevron-panels, chevron-roof, chevron-scales, chevron-cobbles, chevron-rubble, chevron-moss, chevron-curtain, chevron-grille, chevron-plate, chevron-glass, chevron-reeds, chevron-slate
* Scenery — chevron-plinth-1, chevron-stall-2, chevron-frame-3, chevron-cart-4, chevron-alcove-5, chevron-steps-6, chevron-shrine-7, chevron-bench-8, chevron-cache-9, chevron-marker-10, chevron-plinth-11, chevron-stall-12, chevron-frame-13, chevron-cart-14, chevron-alcove-15, chevron-steps-16, chevron-shrine-17, chevron-bench-18, chevron-cache-19, chevron-marker-20, chevron-plinth-21, chevron-stall-22, chevron-frame-23, chevron-cart-24, chevron-alcove-25, chevron-steps-26, chevron-shrine-27, chevron-bench-28, chevron-cache-29, chevron-marker-30
* Hangings — chevron-swag-1, chevron-sign-2, chevron-pendant-3, chevron-standard-4, chevron-shelf-5, chevron-wheel-6, chevron-screen-7, chevron-triptych-8, chevron-shutter-9, chevron-chime-10, chevron-swag-11, chevron-sign-12, chevron-pendant-13, chevron-standard-14, chevron-shelf-15, chevron-wheel-16, chevron-screen-17, chevron-triptych-18, chevron-shutter-19, chevron-chime-20, chevron-swag-21, chevron-sign-22, chevron-pendant-23, chevron-standard-24, chevron-shelf-25, chevron-wheel-26, chevron-screen-27, chevron-triptych-28, chevron-shutter-29, chevron-chime-30, chevron-swag-31, chevron-sign-32, chevron-pendant-33, chevron-standard-34, chevron-shelf-35, chevron-wheel-36, chevron-screen-37, chevron-triptych-38, chevron-shutter-39, chevron-chime-40
* LargeScenery — chevron-gallery-1, chevron-pavilion-2, chevron-crossing-3, chevron-tower-4, chevron-court-5, chevron-gallery-6, chevron-pavilion-7, chevron-crossing-8, chevron-tower-9, chevron-court-10, chevron-gallery-11, chevron-pavilion-12, chevron-crossing-13, chevron-tower-14, chevron-court-15, chevron-gallery-16, chevron-pavilion-17, chevron-crossing-18, chevron-tower-19, chevron-court-20, chevron-gallery-21, chevron-pavilion-22, chevron-crossing-23, chevron-tower-24, chevron-court-25
* LargeBackground — chevron-gallery-1, chevron-pavilion-2, chevron-crossing-3, chevron-tower-4, chevron-court-5, chevron-gallery-6, chevron-pavilion-7, chevron-crossing-8, chevron-tower-9, chevron-court-10, chevron-gallery-11, chevron-pavilion-12, chevron-crossing-13, chevron-tower-14, chevron-court-15, chevron-gallery-16, chevron-pavilion-17, chevron-crossing-18, chevron-tower-19, chevron-court-20, chevron-gallery-21, chevron-pavilion-22, chevron-crossing-23, chevron-tower-24, chevron-court-25

### ChatGPT material revision — boneyards

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/boneyards/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs boneyards and node tools/bake_collections.mjs boneyards. Single texture critique addressed in the bone-soil treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — grave-ashlar, grave-slabs, grave-flags, grave-brick, grave-rubble, grave-cobbles, grave-slate, grave-salt, grave-render, grave-seep, grave-bedrock, grave-grille, grave-staves, grave-boards, grave-curtain, grave-plate, grave-tiles, grave-shards, grave-loam, grave-water
* Scenery — grave-plinth-1, grave-stall-2, grave-frame-3, grave-cart-4, grave-alcove-5, grave-steps-6, grave-shrine-7, grave-bench-8, grave-cache-9, grave-marker-10, grave-plinth-11, grave-stall-12, grave-frame-13, grave-cart-14, grave-alcove-15, grave-steps-16, grave-shrine-17, grave-bench-18, grave-cache-19, grave-marker-20, grave-plinth-21, grave-stall-22, grave-frame-23, grave-cart-24, grave-alcove-25, grave-steps-26, grave-shrine-27, grave-bench-28, grave-cache-29, grave-marker-30
* Hangings — grave-swag-1, grave-sign-2, grave-pendant-3, grave-standard-4, grave-shelf-5, grave-wheel-6, grave-screen-7, grave-triptych-8, grave-shutter-9, grave-chime-10, grave-swag-11, grave-sign-12, grave-pendant-13, grave-standard-14, grave-shelf-15, grave-wheel-16, grave-screen-17, grave-triptych-18, grave-shutter-19, grave-chime-20, grave-swag-21, grave-sign-22, grave-pendant-23, grave-standard-24, grave-shelf-25, grave-wheel-26, grave-screen-27, grave-triptych-28, grave-shutter-29, grave-chime-30, grave-swag-31, grave-sign-32, grave-pendant-33, grave-standard-34, grave-shelf-35, grave-wheel-36, grave-screen-37, grave-triptych-38, grave-shutter-39, grave-chime-40
* LargeScenery — grave-gallery-1, grave-pavilion-2, grave-crossing-3, grave-tower-4, grave-court-5, grave-gallery-6, grave-pavilion-7, grave-crossing-8, grave-tower-9, grave-court-10, grave-gallery-11, grave-pavilion-12, grave-crossing-13, grave-tower-14, grave-court-15, grave-gallery-16, grave-pavilion-17, grave-crossing-18, grave-tower-19, grave-court-20, grave-gallery-21, grave-pavilion-22, grave-crossing-23, grave-tower-24, grave-court-25
* LargeBackground — grave-gallery-1, grave-pavilion-2, grave-crossing-3, grave-tower-4, grave-court-5, grave-gallery-6, grave-pavilion-7, grave-crossing-8, grave-tower-9, grave-court-10, grave-gallery-11, grave-pavilion-12, grave-crossing-13, grave-tower-14, grave-court-15, grave-gallery-16, grave-pavilion-17, grave-crossing-18, grave-tower-19, grave-court-20, grave-gallery-21, grave-pavilion-22, grave-crossing-23, grave-tower-24, grave-court-25

### ChatGPT material revision — wharf

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/wharf/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs wharf and node tools/bake_collections.mjs wharf. Single texture critique addressed in the dock-stain treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — anchor-ashlar, anchor-slabs, anchor-flags, anchor-brick, anchor-render, anchor-boards, anchor-timber, anchor-staves, anchor-panels, anchor-roof, anchor-scales, anchor-cobbles, anchor-rubble, anchor-moss, anchor-curtain, anchor-grille, anchor-plate, anchor-glass, anchor-water, anchor-slate
* Scenery — anchor-plinth-1, anchor-stall-2, anchor-frame-3, anchor-cart-4, anchor-alcove-5, anchor-steps-6, anchor-shrine-7, anchor-bench-8, anchor-cache-9, anchor-marker-10, anchor-plinth-11, anchor-stall-12, anchor-frame-13, anchor-cart-14, anchor-alcove-15, anchor-steps-16, anchor-shrine-17, anchor-bench-18, anchor-cache-19, anchor-marker-20, anchor-plinth-21, anchor-stall-22, anchor-frame-23, anchor-cart-24, anchor-alcove-25, anchor-steps-26, anchor-shrine-27, anchor-bench-28, anchor-cache-29, anchor-marker-30
* Hangings — anchor-swag-1, anchor-sign-2, anchor-pendant-3, anchor-standard-4, anchor-shelf-5, anchor-wheel-6, anchor-screen-7, anchor-triptych-8, anchor-shutter-9, anchor-chime-10, anchor-swag-11, anchor-sign-12, anchor-pendant-13, anchor-standard-14, anchor-shelf-15, anchor-wheel-16, anchor-screen-17, anchor-triptych-18, anchor-shutter-19, anchor-chime-20, anchor-swag-21, anchor-sign-22, anchor-pendant-23, anchor-standard-24, anchor-shelf-25, anchor-wheel-26, anchor-screen-27, anchor-triptych-28, anchor-shutter-29, anchor-chime-30, anchor-swag-31, anchor-sign-32, anchor-pendant-33, anchor-standard-34, anchor-shelf-35, anchor-wheel-36, anchor-screen-37, anchor-triptych-38, anchor-shutter-39, anchor-chime-40
* LargeScenery — anchor-gallery-1, anchor-pavilion-2, anchor-crossing-3, anchor-tower-4, anchor-court-5, anchor-gallery-6, anchor-pavilion-7, anchor-crossing-8, anchor-tower-9, anchor-court-10, anchor-gallery-11, anchor-pavilion-12, anchor-crossing-13, anchor-tower-14, anchor-court-15, anchor-gallery-16, anchor-pavilion-17, anchor-crossing-18, anchor-tower-19, anchor-court-20, anchor-gallery-21, anchor-pavilion-22, anchor-crossing-23, anchor-tower-24, anchor-court-25
* LargeBackground — anchor-gallery-1, anchor-pavilion-2, anchor-crossing-3, anchor-tower-4, anchor-court-5, anchor-gallery-6, anchor-pavilion-7, anchor-crossing-8, anchor-tower-9, anchor-court-10, anchor-gallery-11, anchor-pavilion-12, anchor-crossing-13, anchor-tower-14, anchor-court-15, anchor-gallery-16, anchor-pavilion-17, anchor-crossing-18, anchor-tower-19, anchor-court-20, anchor-gallery-21, anchor-pavilion-22, anchor-crossing-23, anchor-tower-24, anchor-court-25

### ChatGPT material revision — tanners

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/tanners/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs tanners and node tools/bake_collections.mjs tanners. Single texture critique addressed in the stitched-hide treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — hide-ashlar, hide-slabs, hide-flags, hide-brick, hide-render, hide-boards, hide-timber, hide-staves, hide-panels, hide-roof, hide-scales, hide-cobbles, hide-rubble, hide-moss, hide-curtain, hide-grille, hide-plate, hide-glass, hide-reeds, hide-slate
* Scenery — hide-plinth-1, hide-stall-2, hide-frame-3, hide-cart-4, hide-alcove-5, hide-steps-6, hide-shrine-7, hide-bench-8, hide-cache-9, hide-marker-10, hide-plinth-11, hide-stall-12, hide-frame-13, hide-cart-14, hide-alcove-15, hide-steps-16, hide-shrine-17, hide-bench-18, hide-cache-19, hide-marker-20, hide-plinth-21, hide-stall-22, hide-frame-23, hide-cart-24, hide-alcove-25, hide-steps-26, hide-shrine-27, hide-bench-28, hide-cache-29, hide-marker-30
* Hangings — hide-swag-1, hide-sign-2, hide-pendant-3, hide-standard-4, hide-shelf-5, hide-wheel-6, hide-screen-7, hide-triptych-8, hide-shutter-9, hide-chime-10, hide-swag-11, hide-sign-12, hide-pendant-13, hide-standard-14, hide-shelf-15, hide-wheel-16, hide-screen-17, hide-triptych-18, hide-shutter-19, hide-chime-20, hide-swag-21, hide-sign-22, hide-pendant-23, hide-standard-24, hide-shelf-25, hide-wheel-26, hide-screen-27, hide-triptych-28, hide-shutter-29, hide-chime-30, hide-swag-31, hide-sign-32, hide-pendant-33, hide-standard-34, hide-shelf-35, hide-wheel-36, hide-screen-37, hide-triptych-38, hide-shutter-39, hide-chime-40
* LargeScenery — hide-gallery-1, hide-pavilion-2, hide-crossing-3, hide-tower-4, hide-court-5, hide-gallery-6, hide-pavilion-7, hide-crossing-8, hide-tower-9, hide-court-10, hide-gallery-11, hide-pavilion-12, hide-crossing-13, hide-tower-14, hide-court-15, hide-gallery-16, hide-pavilion-17, hide-crossing-18, hide-tower-19, hide-court-20, hide-gallery-21, hide-pavilion-22, hide-crossing-23, hide-tower-24, hide-court-25
* LargeBackground — hide-gallery-1, hide-pavilion-2, hide-crossing-3, hide-tower-4, hide-court-5, hide-gallery-6, hide-pavilion-7, hide-crossing-8, hide-tower-9, hide-court-10, hide-gallery-11, hide-pavilion-12, hide-crossing-13, hide-tower-14, hide-court-15, hide-gallery-16, hide-pavilion-17, hide-crossing-18, hide-tower-19, hide-court-20, hide-gallery-21, hide-pavilion-22, hide-crossing-23, hide-tower-24, hide-court-25

### ChatGPT material revision — magesrise

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/magesrise/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs magesrise and node tools/bake_collections.mjs magesrise. Single texture critique addressed in the cyan-spines treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — rune-ashlar, rune-slabs, rune-flags, rune-brick, rune-tiles, rune-roof, rune-render, rune-panels, rune-boards, rune-timber, rune-curtain, rune-glass, rune-plate, rune-scales, rune-cobbles, rune-slate, rune-salt, rune-books, rune-grille, rune-shards
* Scenery — rune-plinth-1, rune-stall-2, rune-frame-3, rune-cart-4, rune-alcove-5, rune-steps-6, rune-shrine-7, rune-bench-8, rune-cache-9, rune-marker-10, rune-plinth-11, rune-stall-12, rune-frame-13, rune-cart-14, rune-alcove-15, rune-steps-16, rune-shrine-17, rune-bench-18, rune-cache-19, rune-marker-20, rune-plinth-21, rune-stall-22, rune-frame-23, rune-cart-24, rune-alcove-25, rune-steps-26, rune-shrine-27, rune-bench-28, rune-cache-29, rune-marker-30
* Hangings — rune-swag-1, rune-sign-2, rune-pendant-3, rune-standard-4, rune-shelf-5, rune-wheel-6, rune-screen-7, rune-triptych-8, rune-shutter-9, rune-chime-10, rune-swag-11, rune-sign-12, rune-pendant-13, rune-standard-14, rune-shelf-15, rune-wheel-16, rune-screen-17, rune-triptych-18, rune-shutter-19, rune-chime-20, rune-swag-21, rune-sign-22, rune-pendant-23, rune-standard-24, rune-shelf-25, rune-wheel-26, rune-screen-27, rune-triptych-28, rune-shutter-29, rune-chime-30, rune-swag-31, rune-sign-32, rune-pendant-33, rune-standard-34, rune-shelf-35, rune-wheel-36, rune-screen-37, rune-triptych-38, rune-shutter-39, rune-chime-40
* LargeScenery — rune-gallery-1, rune-pavilion-2, rune-crossing-3, rune-tower-4, rune-court-5, rune-gallery-6, rune-pavilion-7, rune-crossing-8, rune-tower-9, rune-court-10, rune-gallery-11, rune-pavilion-12, rune-crossing-13, rune-tower-14, rune-court-15, rune-gallery-16, rune-pavilion-17, rune-crossing-18, rune-tower-19, rune-court-20, rune-gallery-21, rune-pavilion-22, rune-crossing-23, rune-tower-24, rune-court-25
* LargeBackground — rune-gallery-1, rune-pavilion-2, rune-crossing-3, rune-tower-4, rune-court-5, rune-gallery-6, rune-pavilion-7, rune-crossing-8, rune-tower-9, rune-court-10, rune-gallery-11, rune-pavilion-12, rune-crossing-13, rune-tower-14, rune-court-15, rune-gallery-16, rune-pavilion-17, rune-crossing-18, rune-tower-19, rune-court-20, rune-gallery-21, rune-pavilion-22, rune-crossing-23, rune-tower-24, rune-court-25

### ChatGPT material revision — dukesrow

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/dukesrow/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs dukesrow and node tools/bake_collections.mjs dukesrow. Single texture critique addressed in the gilt-bevel treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — peacock-ashlar, peacock-slabs, peacock-flags, peacock-brick, peacock-tiles, peacock-roof, peacock-render, peacock-panels, peacock-boards, peacock-timber, peacock-curtain, peacock-glass, peacock-plate, peacock-scales, peacock-cobbles, peacock-slate, peacock-salt, peacock-bedoutcrop, peacock-grille, peacock-shards
* Scenery — peacock-plinth-1, peacock-stall-2, peacock-frame-3, peacock-cart-4, peacock-alcove-5, peacock-steps-6, peacock-shrine-7, peacock-bench-8, peacock-cache-9, peacock-marker-10, peacock-plinth-11, peacock-stall-12, peacock-frame-13, peacock-cart-14, peacock-alcove-15, peacock-steps-16, peacock-shrine-17, peacock-bench-18, peacock-cache-19, peacock-marker-20, peacock-plinth-21, peacock-stall-22, peacock-frame-23, peacock-cart-24, peacock-alcove-25, peacock-steps-26, peacock-shrine-27, peacock-bench-28, peacock-cache-29, peacock-marker-30
* Hangings — peacock-swag-1, peacock-sign-2, peacock-pendant-3, peacock-standard-4, peacock-shelf-5, peacock-wheel-6, peacock-screen-7, peacock-triptych-8, peacock-shutter-9, peacock-chime-10, peacock-swag-11, peacock-sign-12, peacock-pendant-13, peacock-standard-14, peacock-shelf-15, peacock-wheel-16, peacock-screen-17, peacock-triptych-18, peacock-shutter-19, peacock-chime-20, peacock-swag-21, peacock-sign-22, peacock-pendant-23, peacock-standard-24, peacock-shelf-25, peacock-wheel-26, peacock-screen-27, peacock-triptych-28, peacock-shutter-29, peacock-chime-30, peacock-swag-31, peacock-sign-32, peacock-pendant-33, peacock-standard-34, peacock-shelf-35, peacock-wheel-36, peacock-screen-37, peacock-triptych-38, peacock-shutter-39, peacock-chime-40
* LargeScenery — peacock-gallery-1, peacock-pavilion-2, peacock-crossing-3, peacock-tower-4, peacock-court-5, peacock-gallery-6, peacock-pavilion-7, peacock-crossing-8, peacock-tower-9, peacock-court-10, peacock-gallery-11, peacock-pavilion-12, peacock-crossing-13, peacock-tower-14, peacock-court-15, peacock-gallery-16, peacock-pavilion-17, peacock-crossing-18, peacock-tower-19, peacock-court-20, peacock-gallery-21, peacock-pavilion-22, peacock-crossing-23, peacock-tower-24, peacock-court-25
* LargeBackground — peacock-gallery-1, peacock-pavilion-2, peacock-crossing-3, peacock-tower-4, peacock-court-5, peacock-gallery-6, peacock-pavilion-7, peacock-crossing-8, peacock-tower-9, peacock-court-10, peacock-gallery-11, peacock-pavilion-12, peacock-crossing-13, peacock-tower-14, peacock-court-15, peacock-gallery-16, peacock-pavilion-17, peacock-crossing-18, peacock-tower-19, peacock-court-20, peacock-gallery-21, peacock-pavilion-22, peacock-crossing-23, peacock-tower-24, peacock-court-25

### ChatGPT material revision — approach

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/approach/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs approach and node tools/bake_collections.mjs approach. Single texture critique addressed in the wheel-ruts treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — citadel-ashlar, citadel-slabs, citadel-flags, citadel-brick, citadel-render, citadel-boards, citadel-timber, citadel-staves, citadel-panels, citadel-roof, citadel-scales, citadel-cobbles, citadel-rubble, citadel-moss, citadel-curtain, citadel-grille, citadel-plate, citadel-glass, citadel-reeds, citadel-slate
* Scenery — citadel-plinth-1, citadel-stall-2, citadel-frame-3, citadel-cart-4, citadel-alcove-5, citadel-steps-6, citadel-shrine-7, citadel-bench-8, citadel-cache-9, citadel-marker-10, citadel-plinth-11, citadel-stall-12, citadel-frame-13, citadel-cart-14, citadel-alcove-15, citadel-steps-16, citadel-shrine-17, citadel-bench-18, citadel-cache-19, citadel-marker-20, citadel-plinth-21, citadel-stall-22, citadel-frame-23, citadel-cart-24, citadel-alcove-25, citadel-steps-26, citadel-shrine-27, citadel-bench-28, citadel-cache-29, citadel-marker-30
* Hangings — citadel-swag-1, citadel-sign-2, citadel-pendant-3, citadel-standard-4, citadel-shelf-5, citadel-wheel-6, citadel-screen-7, citadel-triptych-8, citadel-shutter-9, citadel-chime-10, citadel-swag-11, citadel-sign-12, citadel-pendant-13, citadel-standard-14, citadel-shelf-15, citadel-wheel-16, citadel-screen-17, citadel-triptych-18, citadel-shutter-19, citadel-chime-20, citadel-swag-21, citadel-sign-22, citadel-pendant-23, citadel-standard-24, citadel-shelf-25, citadel-wheel-26, citadel-screen-27, citadel-triptych-28, citadel-shutter-29, citadel-chime-30, citadel-swag-31, citadel-sign-32, citadel-pendant-33, citadel-standard-34, citadel-shelf-35, citadel-wheel-36, citadel-screen-37, citadel-triptych-38, citadel-shutter-39, citadel-chime-40
* LargeScenery — citadel-gallery-1, citadel-pavilion-2, citadel-crossing-3, citadel-tower-4, citadel-court-5, citadel-gallery-6, citadel-pavilion-7, citadel-crossing-8, citadel-tower-9, citadel-court-10, citadel-gallery-11, citadel-pavilion-12, citadel-crossing-13, citadel-tower-14, citadel-court-15, citadel-gallery-16, citadel-pavilion-17, citadel-crossing-18, citadel-tower-19, citadel-court-20, citadel-gallery-21, citadel-pavilion-22, citadel-crossing-23, citadel-tower-24, citadel-court-25
* LargeBackground — citadel-gallery-1, citadel-pavilion-2, citadel-crossing-3, citadel-tower-4, citadel-court-5, citadel-gallery-6, citadel-pavilion-7, citadel-crossing-8, citadel-tower-9, citadel-court-10, citadel-gallery-11, citadel-pavilion-12, citadel-crossing-13, citadel-tower-14, citadel-court-15, citadel-gallery-16, citadel-pavilion-17, citadel-crossing-18, citadel-tower-19, citadel-court-20, citadel-gallery-21, citadel-pavilion-22, citadel-crossing-23, citadel-tower-24, citadel-court-25

### ChatGPT material revision — phobos_gate

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/phobos_gate/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs phobos_gate and node tools/bake_collections.mjs phobos_gate. Single texture critique addressed in the gate-brace treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — watch-ashlar, watch-slabs, watch-flags, watch-brick, watch-render, watch-boards, watch-timber, watch-staves, watch-panels, watch-roof, watch-scales, watch-cobbles, watch-rubble, watch-moss, watch-curtain, watch-grille, watch-plate, watch-glass, watch-reeds, watch-slate
* Scenery — watch-plinth-1, watch-stall-2, watch-frame-3, watch-cart-4, watch-alcove-5, watch-steps-6, watch-shrine-7, watch-bench-8, watch-cache-9, watch-marker-10, watch-plinth-11, watch-stall-12, watch-frame-13, watch-cart-14, watch-alcove-15, watch-steps-16, watch-shrine-17, watch-bench-18, watch-cache-19, watch-marker-20, watch-plinth-21, watch-stall-22, watch-frame-23, watch-cart-24, watch-alcove-25, watch-steps-26, watch-shrine-27, watch-bench-28, watch-cache-29, watch-marker-30
* Hangings — watch-swag-1, watch-sign-2, watch-pendant-3, watch-standard-4, watch-shelf-5, watch-wheel-6, watch-screen-7, watch-triptych-8, watch-shutter-9, watch-chime-10, watch-swag-11, watch-sign-12, watch-pendant-13, watch-standard-14, watch-shelf-15, watch-wheel-16, watch-screen-17, watch-triptych-18, watch-shutter-19, watch-chime-20, watch-swag-21, watch-sign-22, watch-pendant-23, watch-standard-24, watch-shelf-25, watch-wheel-26, watch-screen-27, watch-triptych-28, watch-shutter-29, watch-chime-30, watch-swag-31, watch-sign-32, watch-pendant-33, watch-standard-34, watch-shelf-35, watch-wheel-36, watch-screen-37, watch-triptych-38, watch-shutter-39, watch-chime-40
* LargeScenery — watch-gallery-1, watch-pavilion-2, watch-crossing-3, watch-tower-4, watch-court-5, watch-gallery-6, watch-pavilion-7, watch-crossing-8, watch-tower-9, watch-court-10, watch-gallery-11, watch-pavilion-12, watch-crossing-13, watch-tower-14, watch-court-15, watch-gallery-16, watch-pavilion-17, watch-crossing-18, watch-tower-19, watch-court-20, watch-gallery-21, watch-pavilion-22, watch-crossing-23, watch-tower-24, watch-court-25
* LargeBackground — watch-gallery-1, watch-pavilion-2, watch-crossing-3, watch-tower-4, watch-court-5, watch-gallery-6, watch-pavilion-7, watch-crossing-8, watch-tower-9, watch-court-10, watch-gallery-11, watch-pavilion-12, watch-crossing-13, watch-tower-14, watch-court-15, watch-gallery-16, watch-pavilion-17, watch-crossing-18, watch-tower-19, watch-court-20, watch-gallery-21, watch-pavilion-22, watch-crossing-23, watch-tower-24, watch-court-25

### ChatGPT material revision — bellmourn

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/bellmourn/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs bellmourn and node tools/bake_collections.mjs bellmourn. Single texture critique addressed in the bronze-runoff treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — vespers-ashlar, vespers-slabs, vespers-flags, vespers-brick, vespers-render, vespers-boards, vespers-timber, vespers-staves, vespers-panels, vespers-roof, vespers-scales, vespers-cobbles, vespers-rubble, vespers-moss, vespers-curtain, vespers-grille, vespers-plate, vespers-glass, vespers-reeds, vespers-slate
* Scenery — vespers-plinth-1, vespers-stall-2, vespers-frame-3, vespers-cart-4, vespers-alcove-5, vespers-steps-6, vespers-shrine-7, vespers-bench-8, vespers-cache-9, vespers-marker-10, vespers-plinth-11, vespers-stall-12, vespers-frame-13, vespers-cart-14, vespers-alcove-15, vespers-steps-16, vespers-shrine-17, vespers-bench-18, vespers-cache-19, vespers-marker-20, vespers-plinth-21, vespers-stall-22, vespers-frame-23, vespers-cart-24, vespers-alcove-25, vespers-steps-26, vespers-shrine-27, vespers-bench-28, vespers-cache-29, vespers-marker-30
* Hangings — vespers-swag-1, vespers-sign-2, vespers-pendant-3, vespers-standard-4, vespers-shelf-5, vespers-wheel-6, vespers-screen-7, vespers-triptych-8, vespers-shutter-9, vespers-chime-10, vespers-swag-11, vespers-sign-12, vespers-pendant-13, vespers-standard-14, vespers-shelf-15, vespers-wheel-16, vespers-screen-17, vespers-triptych-18, vespers-shutter-19, vespers-chime-20, vespers-swag-21, vespers-sign-22, vespers-pendant-23, vespers-standard-24, vespers-shelf-25, vespers-wheel-26, vespers-screen-27, vespers-triptych-28, vespers-shutter-29, vespers-chime-30, vespers-swag-31, vespers-sign-32, vespers-pendant-33, vespers-standard-34, vespers-shelf-35, vespers-wheel-36, vespers-screen-37, vespers-triptych-38, vespers-shutter-39, vespers-chime-40
* LargeScenery — vespers-gallery-1, vespers-pavilion-2, vespers-crossing-3, vespers-tower-4, vespers-court-5, vespers-gallery-6, vespers-pavilion-7, vespers-crossing-8, vespers-tower-9, vespers-court-10, vespers-gallery-11, vespers-pavilion-12, vespers-crossing-13, vespers-tower-14, vespers-court-15, vespers-gallery-16, vespers-pavilion-17, vespers-crossing-18, vespers-tower-19, vespers-court-20, vespers-gallery-21, vespers-pavilion-22, vespers-crossing-23, vespers-tower-24, vespers-court-25
* LargeBackground — vespers-gallery-1, vespers-pavilion-2, vespers-crossing-3, vespers-tower-4, vespers-court-5, vespers-gallery-6, vespers-pavilion-7, vespers-crossing-8, vespers-tower-9, vespers-court-10, vespers-gallery-11, vespers-pavilion-12, vespers-crossing-13, vespers-tower-14, vespers-court-15, vespers-gallery-16, vespers-pavilion-17, vespers-crossing-18, vespers-tower-19, vespers-court-20, vespers-gallery-21, vespers-pavilion-22, vespers-crossing-23, vespers-tower-24, vespers-court-25

### ChatGPT material revision — road

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/road/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs road and node tools/bake_collections.mjs road. Single texture critique addressed in the muddy-gravel treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — crow-roots, crow-loam, crow-leaves, crow-thicket, crow-bark, crow-timber, crow-boards, crow-outcrop, crow-bedoutcrop, crow-water, crow-moss, crow-cobbles, crow-reeds, crow-sand, crow-shards, crow-slate, crow-seep, crow-rubble, crow-staves, crow-flags
* Scenery — crow-plinth-1, crow-stall-2, crow-frame-3, crow-cart-4, crow-alcove-5, crow-steps-6, crow-shrine-7, crow-bench-8, crow-cache-9, crow-marker-10, crow-plinth-11, crow-stall-12, crow-frame-13, crow-cart-14, crow-alcove-15, crow-steps-16, crow-shrine-17, crow-bench-18, crow-cache-19, crow-marker-20, crow-plinth-21, crow-stall-22, crow-frame-23, crow-cart-24, crow-alcove-25, crow-steps-26, crow-shrine-27, crow-bench-28, crow-cache-29, crow-marker-30
* Hangings — crow-swag-1, crow-sign-2, crow-pendant-3, crow-standard-4, crow-shelf-5, crow-wheel-6, crow-screen-7, crow-triptych-8, crow-shutter-9, crow-chime-10, crow-swag-11, crow-sign-12, crow-pendant-13, crow-standard-14, crow-shelf-15, crow-wheel-16, crow-screen-17, crow-triptych-18, crow-shutter-19, crow-chime-20, crow-swag-21, crow-sign-22, crow-pendant-23, crow-standard-24, crow-shelf-25, crow-wheel-26, crow-screen-27, crow-triptych-28, crow-shutter-29, crow-chime-30, crow-swag-31, crow-sign-32, crow-pendant-33, crow-standard-34, crow-shelf-35, crow-wheel-36, crow-screen-37, crow-triptych-38, crow-shutter-39, crow-chime-40
* LargeScenery — crow-gallery-1, crow-pavilion-2, crow-crossing-3, crow-tower-4, crow-court-5, crow-gallery-6, crow-pavilion-7, crow-crossing-8, crow-tower-9, crow-court-10, crow-gallery-11, crow-pavilion-12, crow-crossing-13, crow-tower-14, crow-court-15, crow-gallery-16, crow-pavilion-17, crow-crossing-18, crow-tower-19, crow-court-20, crow-gallery-21, crow-pavilion-22, crow-crossing-23, crow-tower-24, crow-court-25
* LargeBackground — crow-gallery-1, crow-pavilion-2, crow-crossing-3, crow-tower-4, crow-court-5, crow-gallery-6, crow-pavilion-7, crow-crossing-8, crow-tower-9, crow-court-10, crow-gallery-11, crow-pavilion-12, crow-crossing-13, crow-tower-14, crow-court-15, crow-gallery-16, crow-pavilion-17, crow-crossing-18, crow-tower-19, crow-court-20, crow-gallery-21, crow-pavilion-22, crow-crossing-23, crow-tower-24, crow-court-25

### ChatGPT material revision — hall

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/hall/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs hall and node tools/bake_collections.mjs hall. Single texture critique addressed in the gold-border treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — fracture-ashlar, fracture-slabs, fracture-flags, fracture-brick, fracture-tiles, fracture-roof, fracture-render, fracture-panels, fracture-boards, fracture-timber, fracture-curtain, fracture-glass, fracture-plate, fracture-scales, fracture-cobbles, fracture-slate, fracture-salt, fracture-bedoutcrop, fracture-grille, fracture-shards
* Scenery — fracture-plinth-1, fracture-stall-2, fracture-frame-3, fracture-cart-4, fracture-alcove-5, fracture-steps-6, fracture-shrine-7, fracture-bench-8, fracture-cache-9, fracture-marker-10, fracture-plinth-11, fracture-stall-12, fracture-frame-13, fracture-cart-14, fracture-alcove-15, fracture-steps-16, fracture-shrine-17, fracture-bench-18, fracture-cache-19, fracture-marker-20, fracture-plinth-21, fracture-stall-22, fracture-frame-23, fracture-cart-24, fracture-alcove-25, fracture-steps-26, fracture-shrine-27, fracture-bench-28, fracture-cache-29, fracture-marker-30
* Hangings — fracture-swag-1, fracture-sign-2, fracture-pendant-3, fracture-standard-4, fracture-shelf-5, fracture-wheel-6, fracture-screen-7, fracture-triptych-8, fracture-shutter-9, fracture-chime-10, fracture-swag-11, fracture-sign-12, fracture-pendant-13, fracture-standard-14, fracture-shelf-15, fracture-wheel-16, fracture-screen-17, fracture-triptych-18, fracture-shutter-19, fracture-chime-20, fracture-swag-21, fracture-sign-22, fracture-pendant-23, fracture-standard-24, fracture-shelf-25, fracture-wheel-26, fracture-screen-27, fracture-triptych-28, fracture-shutter-29, fracture-chime-30, fracture-swag-31, fracture-sign-32, fracture-pendant-33, fracture-standard-34, fracture-shelf-35, fracture-wheel-36, fracture-screen-37, fracture-triptych-38, fracture-shutter-39, fracture-chime-40
* LargeScenery — fracture-gallery-1, fracture-pavilion-2, fracture-crossing-3, fracture-tower-4, fracture-court-5, fracture-gallery-6, fracture-pavilion-7, fracture-crossing-8, fracture-tower-9, fracture-court-10, fracture-gallery-11, fracture-pavilion-12, fracture-crossing-13, fracture-tower-14, fracture-court-15, fracture-gallery-16, fracture-pavilion-17, fracture-crossing-18, fracture-tower-19, fracture-court-20, fracture-gallery-21, fracture-pavilion-22, fracture-crossing-23, fracture-tower-24, fracture-court-25
* LargeBackground — fracture-gallery-1, fracture-pavilion-2, fracture-crossing-3, fracture-tower-4, fracture-court-5, fracture-gallery-6, fracture-pavilion-7, fracture-crossing-8, fracture-tower-9, fracture-court-10, fracture-gallery-11, fracture-pavilion-12, fracture-crossing-13, fracture-tower-14, fracture-court-15, fracture-gallery-16, fracture-pavilion-17, fracture-crossing-18, fracture-tower-19, fracture-court-20, fracture-gallery-21, fracture-pavilion-22, fracture-crossing-23, fracture-tower-24, fracture-court-25

### ChatGPT material revision — library

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/library/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs library and node tools/bake_collections.mjs library. Single texture critique addressed in the parchment treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — quill-ashlar, quill-slabs, quill-flags, quill-brick, quill-tiles, quill-roof, quill-render, quill-panels, quill-boards, quill-timber, quill-curtain, quill-glass, quill-plate, quill-scales, quill-cobbles, quill-slate, quill-salt, quill-books, quill-grille, quill-shards
* Scenery — quill-plinth-1, quill-stall-2, quill-frame-3, quill-cart-4, quill-alcove-5, quill-steps-6, quill-shrine-7, quill-bench-8, quill-cache-9, quill-marker-10, quill-plinth-11, quill-stall-12, quill-frame-13, quill-cart-14, quill-alcove-15, quill-steps-16, quill-shrine-17, quill-bench-18, quill-cache-19, quill-marker-20, quill-plinth-21, quill-stall-22, quill-frame-23, quill-cart-24, quill-alcove-25, quill-steps-26, quill-shrine-27, quill-bench-28, quill-cache-29, quill-marker-30
* Hangings — quill-swag-1, quill-sign-2, quill-pendant-3, quill-standard-4, quill-shelf-5, quill-wheel-6, quill-screen-7, quill-triptych-8, quill-shutter-9, quill-chime-10, quill-swag-11, quill-sign-12, quill-pendant-13, quill-standard-14, quill-shelf-15, quill-wheel-16, quill-screen-17, quill-triptych-18, quill-shutter-19, quill-chime-20, quill-swag-21, quill-sign-22, quill-pendant-23, quill-standard-24, quill-shelf-25, quill-wheel-26, quill-screen-27, quill-triptych-28, quill-shutter-29, quill-chime-30, quill-swag-31, quill-sign-32, quill-pendant-33, quill-standard-34, quill-shelf-35, quill-wheel-36, quill-screen-37, quill-triptych-38, quill-shutter-39, quill-chime-40
* LargeScenery — quill-gallery-1, quill-pavilion-2, quill-crossing-3, quill-tower-4, quill-court-5, quill-gallery-6, quill-pavilion-7, quill-crossing-8, quill-tower-9, quill-court-10, quill-gallery-11, quill-pavilion-12, quill-crossing-13, quill-tower-14, quill-court-15, quill-gallery-16, quill-pavilion-17, quill-crossing-18, quill-tower-19, quill-court-20, quill-gallery-21, quill-pavilion-22, quill-crossing-23, quill-tower-24, quill-court-25
* LargeBackground — quill-gallery-1, quill-pavilion-2, quill-crossing-3, quill-tower-4, quill-court-5, quill-gallery-6, quill-pavilion-7, quill-crossing-8, quill-tower-9, quill-court-10, quill-gallery-11, quill-pavilion-12, quill-crossing-13, quill-tower-14, quill-court-15, quill-gallery-16, quill-pavilion-17, quill-crossing-18, quill-tower-19, quill-court-20, quill-gallery-21, quill-pavilion-22, quill-crossing-23, quill-tower-24, quill-court-25

### ChatGPT material revision — woods1

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/woods1/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs woods1 and node tools/bake_collections.mjs woods1. Single texture critique addressed in the bent-grain treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — wheat-roots, wheat-loam, wheat-leaves, wheat-thicket, wheat-bark, wheat-timber, wheat-boards, wheat-outcrop, wheat-bedoutcrop, wheat-water, wheat-moss, wheat-cobbles, wheat-reeds, wheat-sand, wheat-shards, wheat-slate, wheat-seep, wheat-rubble, wheat-staves, wheat-flags
* Scenery — wheat-plinth-1, wheat-stall-2, wheat-frame-3, wheat-cart-4, wheat-alcove-5, wheat-steps-6, wheat-shrine-7, wheat-bench-8, wheat-cache-9, wheat-marker-10, wheat-plinth-11, wheat-stall-12, wheat-frame-13, wheat-cart-14, wheat-alcove-15, wheat-steps-16, wheat-shrine-17, wheat-bench-18, wheat-cache-19, wheat-marker-20, wheat-plinth-21, wheat-stall-22, wheat-frame-23, wheat-cart-24, wheat-alcove-25, wheat-steps-26, wheat-shrine-27, wheat-bench-28, wheat-cache-29, wheat-marker-30
* Hangings — wheat-swag-1, wheat-sign-2, wheat-pendant-3, wheat-standard-4, wheat-shelf-5, wheat-wheel-6, wheat-screen-7, wheat-triptych-8, wheat-shutter-9, wheat-chime-10, wheat-swag-11, wheat-sign-12, wheat-pendant-13, wheat-standard-14, wheat-shelf-15, wheat-wheel-16, wheat-screen-17, wheat-triptych-18, wheat-shutter-19, wheat-chime-20, wheat-swag-21, wheat-sign-22, wheat-pendant-23, wheat-standard-24, wheat-shelf-25, wheat-wheel-26, wheat-screen-27, wheat-triptych-28, wheat-shutter-29, wheat-chime-30, wheat-swag-31, wheat-sign-32, wheat-pendant-33, wheat-standard-34, wheat-shelf-35, wheat-wheel-36, wheat-screen-37, wheat-triptych-38, wheat-shutter-39, wheat-chime-40
* LargeScenery — wheat-gallery-1, wheat-pavilion-2, wheat-crossing-3, wheat-tower-4, wheat-court-5, wheat-gallery-6, wheat-pavilion-7, wheat-crossing-8, wheat-tower-9, wheat-court-10, wheat-gallery-11, wheat-pavilion-12, wheat-crossing-13, wheat-tower-14, wheat-court-15, wheat-gallery-16, wheat-pavilion-17, wheat-crossing-18, wheat-tower-19, wheat-court-20, wheat-gallery-21, wheat-pavilion-22, wheat-crossing-23, wheat-tower-24, wheat-court-25
* LargeBackground — wheat-gallery-1, wheat-pavilion-2, wheat-crossing-3, wheat-tower-4, wheat-court-5, wheat-gallery-6, wheat-pavilion-7, wheat-crossing-8, wheat-tower-9, wheat-court-10, wheat-gallery-11, wheat-pavilion-12, wheat-crossing-13, wheat-tower-14, wheat-court-15, wheat-gallery-16, wheat-pavilion-17, wheat-crossing-18, wheat-tower-19, wheat-court-20, wheat-gallery-21, wheat-pavilion-22, wheat-crossing-23, wheat-tower-24, wheat-court-25

### ChatGPT material revision — woods2

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/woods2/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs woods2 and node tools/bake_collections.mjs woods2. Single texture critique addressed in the split-oak treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — acorn-roots, acorn-loam, acorn-leaves, acorn-thicket, acorn-bark, acorn-timber, acorn-boards, acorn-outcrop, acorn-bedoutcrop, acorn-water, acorn-moss, acorn-cobbles, acorn-reeds, acorn-sand, acorn-shards, acorn-slate, acorn-seep, acorn-rubble, acorn-staves, acorn-flags
* Scenery — acorn-plinth-1, acorn-stall-2, acorn-frame-3, acorn-cart-4, acorn-alcove-5, acorn-steps-6, acorn-shrine-7, acorn-bench-8, acorn-cache-9, acorn-marker-10, acorn-plinth-11, acorn-stall-12, acorn-frame-13, acorn-cart-14, acorn-alcove-15, acorn-steps-16, acorn-shrine-17, acorn-bench-18, acorn-cache-19, acorn-marker-20, acorn-plinth-21, acorn-stall-22, acorn-frame-23, acorn-cart-24, acorn-alcove-25, acorn-steps-26, acorn-shrine-27, acorn-bench-28, acorn-cache-29, acorn-marker-30
* Hangings — acorn-swag-1, acorn-sign-2, acorn-pendant-3, acorn-standard-4, acorn-shelf-5, acorn-wheel-6, acorn-screen-7, acorn-triptych-8, acorn-shutter-9, acorn-chime-10, acorn-swag-11, acorn-sign-12, acorn-pendant-13, acorn-standard-14, acorn-shelf-15, acorn-wheel-16, acorn-screen-17, acorn-triptych-18, acorn-shutter-19, acorn-chime-20, acorn-swag-21, acorn-sign-22, acorn-pendant-23, acorn-standard-24, acorn-shelf-25, acorn-wheel-26, acorn-screen-27, acorn-triptych-28, acorn-shutter-29, acorn-chime-30, acorn-swag-31, acorn-sign-32, acorn-pendant-33, acorn-standard-34, acorn-shelf-35, acorn-wheel-36, acorn-screen-37, acorn-triptych-38, acorn-shutter-39, acorn-chime-40
* LargeScenery — acorn-gallery-1, acorn-pavilion-2, acorn-crossing-3, acorn-tower-4, acorn-court-5, acorn-gallery-6, acorn-pavilion-7, acorn-crossing-8, acorn-tower-9, acorn-court-10, acorn-gallery-11, acorn-pavilion-12, acorn-crossing-13, acorn-tower-14, acorn-court-15, acorn-gallery-16, acorn-pavilion-17, acorn-crossing-18, acorn-tower-19, acorn-court-20, acorn-gallery-21, acorn-pavilion-22, acorn-crossing-23, acorn-tower-24, acorn-court-25
* LargeBackground — acorn-gallery-1, acorn-pavilion-2, acorn-crossing-3, acorn-tower-4, acorn-court-5, acorn-gallery-6, acorn-pavilion-7, acorn-crossing-8, acorn-tower-9, acorn-court-10, acorn-gallery-11, acorn-pavilion-12, acorn-crossing-13, acorn-tower-14, acorn-court-15, acorn-gallery-16, acorn-pavilion-17, acorn-crossing-18, acorn-tower-19, acorn-court-20, acorn-gallery-21, acorn-pavilion-22, acorn-crossing-23, acorn-tower-24, acorn-court-25

### ChatGPT material revision — woods3

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/woods3/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs woods3 and node tools/bake_collections.mjs woods3. Single texture critique addressed in the forked-roots treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — willow-roots, willow-loam, willow-leaves, willow-thicket, willow-bark, willow-timber, willow-boards, willow-outcrop, willow-bedoutcrop, willow-water, willow-moss, willow-cobbles, willow-reeds, willow-sand, willow-shards, willow-slate, willow-seep, willow-rubble, willow-salt, willow-flags
* Scenery — willow-plinth-1, willow-stall-2, willow-frame-3, willow-cart-4, willow-alcove-5, willow-steps-6, willow-shrine-7, willow-bench-8, willow-cache-9, willow-marker-10, willow-plinth-11, willow-stall-12, willow-frame-13, willow-cart-14, willow-alcove-15, willow-steps-16, willow-shrine-17, willow-bench-18, willow-cache-19, willow-marker-20, willow-plinth-21, willow-stall-22, willow-frame-23, willow-cart-24, willow-alcove-25, willow-steps-26, willow-shrine-27, willow-bench-28, willow-cache-29, willow-marker-30
* Hangings — willow-swag-1, willow-sign-2, willow-pendant-3, willow-standard-4, willow-shelf-5, willow-wheel-6, willow-screen-7, willow-triptych-8, willow-shutter-9, willow-chime-10, willow-swag-11, willow-sign-12, willow-pendant-13, willow-standard-14, willow-shelf-15, willow-wheel-16, willow-screen-17, willow-triptych-18, willow-shutter-19, willow-chime-20, willow-swag-21, willow-sign-22, willow-pendant-23, willow-standard-24, willow-shelf-25, willow-wheel-26, willow-screen-27, willow-triptych-28, willow-shutter-29, willow-chime-30, willow-swag-31, willow-sign-32, willow-pendant-33, willow-standard-34, willow-shelf-35, willow-wheel-36, willow-screen-37, willow-triptych-38, willow-shutter-39, willow-chime-40
* LargeScenery — willow-gallery-1, willow-pavilion-2, willow-crossing-3, willow-tower-4, willow-court-5, willow-gallery-6, willow-pavilion-7, willow-crossing-8, willow-tower-9, willow-court-10, willow-gallery-11, willow-pavilion-12, willow-crossing-13, willow-tower-14, willow-court-15, willow-gallery-16, willow-pavilion-17, willow-crossing-18, willow-tower-19, willow-court-20, willow-gallery-21, willow-pavilion-22, willow-crossing-23, willow-tower-24, willow-court-25
* LargeBackground — willow-gallery-1, willow-pavilion-2, willow-crossing-3, willow-tower-4, willow-court-5, willow-gallery-6, willow-pavilion-7, willow-crossing-8, willow-tower-9, willow-court-10, willow-gallery-11, willow-pavilion-12, willow-crossing-13, willow-tower-14, willow-court-15, willow-gallery-16, willow-pavilion-17, willow-crossing-18, willow-tower-19, willow-court-20, willow-gallery-21, willow-pavilion-22, willow-crossing-23, willow-tower-24, willow-court-25

### ChatGPT material revision — woods4

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/woods4/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs woods4 and node tools/bake_collections.mjs woods4. Single texture critique addressed in the twisted-rope treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — noose-roots, noose-loam, noose-leaves, noose-thicket, noose-bark, noose-timber, noose-boards, noose-outcrop, noose-bedoutcrop, noose-water, noose-moss, noose-cobbles, noose-reeds, noose-sand, noose-shards, noose-slate, noose-seep, noose-rubble, noose-staves, noose-flags
* Scenery — noose-plinth-1, noose-stall-2, noose-frame-3, noose-cart-4, noose-alcove-5, noose-steps-6, noose-shrine-7, noose-bench-8, noose-cache-9, noose-marker-10, noose-plinth-11, noose-stall-12, noose-frame-13, noose-cart-14, noose-alcove-15, noose-steps-16, noose-shrine-17, noose-bench-18, noose-cache-19, noose-marker-20, noose-plinth-21, noose-stall-22, noose-frame-23, noose-cart-24, noose-alcove-25, noose-steps-26, noose-shrine-27, noose-bench-28, noose-cache-29, noose-marker-30
* Hangings — noose-swag-1, noose-sign-2, noose-pendant-3, noose-standard-4, noose-shelf-5, noose-wheel-6, noose-screen-7, noose-triptych-8, noose-shutter-9, noose-chime-10, noose-swag-11, noose-sign-12, noose-pendant-13, noose-standard-14, noose-shelf-15, noose-wheel-16, noose-screen-17, noose-triptych-18, noose-shutter-19, noose-chime-20, noose-swag-21, noose-sign-22, noose-pendant-23, noose-standard-24, noose-shelf-25, noose-wheel-26, noose-screen-27, noose-triptych-28, noose-shutter-29, noose-chime-30, noose-swag-31, noose-sign-32, noose-pendant-33, noose-standard-34, noose-shelf-35, noose-wheel-36, noose-screen-37, noose-triptych-38, noose-shutter-39, noose-chime-40
* LargeScenery — noose-gallery-1, noose-pavilion-2, noose-crossing-3, noose-tower-4, noose-court-5, noose-gallery-6, noose-pavilion-7, noose-crossing-8, noose-tower-9, noose-court-10, noose-gallery-11, noose-pavilion-12, noose-crossing-13, noose-tower-14, noose-court-15, noose-gallery-16, noose-pavilion-17, noose-crossing-18, noose-tower-19, noose-court-20, noose-gallery-21, noose-pavilion-22, noose-crossing-23, noose-tower-24, noose-court-25
* LargeBackground — noose-gallery-1, noose-pavilion-2, noose-crossing-3, noose-tower-4, noose-court-5, noose-gallery-6, noose-pavilion-7, noose-crossing-8, noose-tower-9, noose-court-10, noose-gallery-11, noose-pavilion-12, noose-crossing-13, noose-tower-14, noose-court-15, noose-gallery-16, noose-pavilion-17, noose-crossing-18, noose-tower-19, noose-court-20, noose-gallery-21, noose-pavilion-22, noose-crossing-23, noose-tower-24, noose-court-25

### ChatGPT material revision — woods5

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/woods5/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs woods5 and node tools/bake_collections.mjs woods5. Single texture critique addressed in the yew-spray treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — yew-roots, yew-loam, yew-leaves, yew-thicket, yew-bark, yew-timber, yew-boards, yew-outcrop, yew-bedoutcrop, yew-water, yew-moss, yew-cobbles, yew-reeds, yew-sand, yew-shards, yew-slate, yew-seep, yew-rubble, yew-staves, yew-flags
* Scenery — yew-plinth-1, yew-stall-2, yew-frame-3, yew-cart-4, yew-alcove-5, yew-steps-6, yew-shrine-7, yew-bench-8, yew-cache-9, yew-marker-10, yew-plinth-11, yew-stall-12, yew-frame-13, yew-cart-14, yew-alcove-15, yew-steps-16, yew-shrine-17, yew-bench-18, yew-cache-19, yew-marker-20, yew-plinth-21, yew-stall-22, yew-frame-23, yew-cart-24, yew-alcove-25, yew-steps-26, yew-shrine-27, yew-bench-28, yew-cache-29, yew-marker-30
* Hangings — yew-swag-1, yew-sign-2, yew-pendant-3, yew-standard-4, yew-shelf-5, yew-wheel-6, yew-screen-7, yew-triptych-8, yew-shutter-9, yew-chime-10, yew-swag-11, yew-sign-12, yew-pendant-13, yew-standard-14, yew-shelf-15, yew-wheel-16, yew-screen-17, yew-triptych-18, yew-shutter-19, yew-chime-20, yew-swag-21, yew-sign-22, yew-pendant-23, yew-standard-24, yew-shelf-25, yew-wheel-26, yew-screen-27, yew-triptych-28, yew-shutter-29, yew-chime-30, yew-swag-31, yew-sign-32, yew-pendant-33, yew-standard-34, yew-shelf-35, yew-wheel-36, yew-screen-37, yew-triptych-38, yew-shutter-39, yew-chime-40
* LargeScenery — yew-gallery-1, yew-pavilion-2, yew-crossing-3, yew-tower-4, yew-court-5, yew-gallery-6, yew-pavilion-7, yew-crossing-8, yew-tower-9, yew-court-10, yew-gallery-11, yew-pavilion-12, yew-crossing-13, yew-tower-14, yew-court-15, yew-gallery-16, yew-pavilion-17, yew-crossing-18, yew-tower-19, yew-court-20, yew-gallery-21, yew-pavilion-22, yew-crossing-23, yew-tower-24, yew-court-25
* LargeBackground — yew-gallery-1, yew-pavilion-2, yew-crossing-3, yew-tower-4, yew-court-5, yew-gallery-6, yew-pavilion-7, yew-crossing-8, yew-tower-9, yew-court-10, yew-gallery-11, yew-pavilion-12, yew-crossing-13, yew-tower-14, yew-court-15, yew-gallery-16, yew-pavilion-17, yew-crossing-18, yew-tower-19, yew-court-20, yew-gallery-21, yew-pavilion-22, yew-crossing-23, yew-tower-24, yew-court-25

### ChatGPT material revision — woods6

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/woods6/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs woods6 and node tools/bake_collections.mjs woods6. Single texture critique addressed in the charred-thorn treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — thorn-roots, thorn-loam, thorn-leaves, thorn-thicket, thorn-bark, thorn-timber, thorn-boards, thorn-outcrop, thorn-bedoutcrop, thorn-water, thorn-moss, thorn-cobbles, thorn-reeds, thorn-sand, thorn-shards, thorn-slate, thorn-seep, thorn-rubble, thorn-staves, thorn-flags
* Scenery — thorn-plinth-1, thorn-stall-2, thorn-frame-3, thorn-cart-4, thorn-alcove-5, thorn-steps-6, thorn-shrine-7, thorn-bench-8, thorn-cache-9, thorn-marker-10, thorn-plinth-11, thorn-stall-12, thorn-frame-13, thorn-cart-14, thorn-alcove-15, thorn-steps-16, thorn-shrine-17, thorn-bench-18, thorn-cache-19, thorn-marker-20, thorn-plinth-21, thorn-stall-22, thorn-frame-23, thorn-cart-24, thorn-alcove-25, thorn-steps-26, thorn-shrine-27, thorn-bench-28, thorn-cache-29, thorn-marker-30
* Hangings — thorn-swag-1, thorn-sign-2, thorn-pendant-3, thorn-standard-4, thorn-shelf-5, thorn-wheel-6, thorn-screen-7, thorn-triptych-8, thorn-shutter-9, thorn-chime-10, thorn-swag-11, thorn-sign-12, thorn-pendant-13, thorn-standard-14, thorn-shelf-15, thorn-wheel-16, thorn-screen-17, thorn-triptych-18, thorn-shutter-19, thorn-chime-20, thorn-swag-21, thorn-sign-22, thorn-pendant-23, thorn-standard-24, thorn-shelf-25, thorn-wheel-26, thorn-screen-27, thorn-triptych-28, thorn-shutter-29, thorn-chime-30, thorn-swag-31, thorn-sign-32, thorn-pendant-33, thorn-standard-34, thorn-shelf-35, thorn-wheel-36, thorn-screen-37, thorn-triptych-38, thorn-shutter-39, thorn-chime-40
* LargeScenery — thorn-gallery-1, thorn-pavilion-2, thorn-crossing-3, thorn-tower-4, thorn-court-5, thorn-gallery-6, thorn-pavilion-7, thorn-crossing-8, thorn-tower-9, thorn-court-10, thorn-gallery-11, thorn-pavilion-12, thorn-crossing-13, thorn-tower-14, thorn-court-15, thorn-gallery-16, thorn-pavilion-17, thorn-crossing-18, thorn-tower-19, thorn-court-20, thorn-gallery-21, thorn-pavilion-22, thorn-crossing-23, thorn-tower-24, thorn-court-25
* LargeBackground — thorn-gallery-1, thorn-pavilion-2, thorn-crossing-3, thorn-tower-4, thorn-court-5, thorn-gallery-6, thorn-pavilion-7, thorn-crossing-8, thorn-tower-9, thorn-court-10, thorn-gallery-11, thorn-pavilion-12, thorn-crossing-13, thorn-tower-14, thorn-court-15, thorn-gallery-16, thorn-pavilion-17, thorn-crossing-18, thorn-tower-19, thorn-court-20, thorn-gallery-21, thorn-pavilion-22, thorn-crossing-23, thorn-tower-24, thorn-court-25

### ChatGPT material revision — woods_sett

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/woods_sett/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs woods_sett and node tools/bake_collections.mjs woods_sett. Single texture critique addressed in the sett-pebbles treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — burrow-roots, burrow-loam, burrow-leaves, burrow-thicket, burrow-bark, burrow-timber, burrow-boards, burrow-outcrop, burrow-bedoutcrop, burrow-water, burrow-moss, burrow-cobbles, burrow-reeds, burrow-sand, burrow-shards, burrow-slate, burrow-seep, burrow-rubble, burrow-staves, burrow-flags
* Scenery — burrow-plinth-1, burrow-stall-2, burrow-frame-3, burrow-cart-4, burrow-alcove-5, burrow-steps-6, burrow-shrine-7, burrow-bench-8, burrow-cache-9, burrow-marker-10, burrow-plinth-11, burrow-stall-12, burrow-frame-13, burrow-cart-14, burrow-alcove-15, burrow-steps-16, burrow-shrine-17, burrow-bench-18, burrow-cache-19, burrow-marker-20, burrow-plinth-21, burrow-stall-22, burrow-frame-23, burrow-cart-24, burrow-alcove-25, burrow-steps-26, burrow-shrine-27, burrow-bench-28, burrow-cache-29, burrow-marker-30
* Hangings — burrow-swag-1, burrow-sign-2, burrow-pendant-3, burrow-standard-4, burrow-shelf-5, burrow-wheel-6, burrow-screen-7, burrow-triptych-8, burrow-shutter-9, burrow-chime-10, burrow-swag-11, burrow-sign-12, burrow-pendant-13, burrow-standard-14, burrow-shelf-15, burrow-wheel-16, burrow-screen-17, burrow-triptych-18, burrow-shutter-19, burrow-chime-20, burrow-swag-21, burrow-sign-22, burrow-pendant-23, burrow-standard-24, burrow-shelf-25, burrow-wheel-26, burrow-screen-27, burrow-triptych-28, burrow-shutter-29, burrow-chime-30, burrow-swag-31, burrow-sign-32, burrow-pendant-33, burrow-standard-34, burrow-shelf-35, burrow-wheel-36, burrow-screen-37, burrow-triptych-38, burrow-shutter-39, burrow-chime-40
* LargeScenery — burrow-gallery-1, burrow-pavilion-2, burrow-crossing-3, burrow-tower-4, burrow-court-5, burrow-gallery-6, burrow-pavilion-7, burrow-crossing-8, burrow-tower-9, burrow-court-10, burrow-gallery-11, burrow-pavilion-12, burrow-crossing-13, burrow-tower-14, burrow-court-15, burrow-gallery-16, burrow-pavilion-17, burrow-crossing-18, burrow-tower-19, burrow-court-20, burrow-gallery-21, burrow-pavilion-22, burrow-crossing-23, burrow-tower-24, burrow-court-25
* LargeBackground — burrow-gallery-1, burrow-pavilion-2, burrow-crossing-3, burrow-tower-4, burrow-court-5, burrow-gallery-6, burrow-pavilion-7, burrow-crossing-8, burrow-tower-9, burrow-court-10, burrow-gallery-11, burrow-pavilion-12, burrow-crossing-13, burrow-tower-14, burrow-court-15, burrow-gallery-16, burrow-pavilion-17, burrow-crossing-18, burrow-tower-19, burrow-court-20, burrow-gallery-21, burrow-pavilion-22, burrow-crossing-23, burrow-tower-24, burrow-court-25

### ChatGPT material revision — woods_crypt

This entry supersedes the earlier wall list. ChatGPT replaced 20 repeats and added 30 props, 40 hangings, 25 large scenes and 25 background layers. The 20 far versions are alternate values. See assets/collections/woods_crypt/index.json for anchors and suggested scroll factors. Each Atlas JSON references its adjacent PNG. Register selected lazy packs with the directory prefix before need(), preserving existing collision and keeping decorative surfaces behind play. Rebuild with node tools/bake_district.mjs woods_crypt and node tools/bake_collections.mjs woods_crypt. Single texture critique addressed in the tomb-blocks treatment. Shared modular structures use local furnishings and ramps. Check placement in play before enabling. Claude should build wear around actual joints, keep bright crests rare and compare dark planes against Straker at 1x.

* walls — barrow-roots, barrow-loam, barrow-leaves, barrow-thicket, barrow-bark, barrow-timber, barrow-boards, barrow-outcrop, barrow-bedoutcrop, barrow-water, barrow-moss, barrow-cobbles, barrow-reeds, barrow-sand, barrow-shards, barrow-slate, barrow-seep, barrow-rubble, barrow-staves, barrow-flags
* Scenery — barrow-plinth-1, barrow-stall-2, barrow-frame-3, barrow-cart-4, barrow-alcove-5, barrow-steps-6, barrow-shrine-7, barrow-bench-8, barrow-cache-9, barrow-marker-10, barrow-plinth-11, barrow-stall-12, barrow-frame-13, barrow-cart-14, barrow-alcove-15, barrow-steps-16, barrow-shrine-17, barrow-bench-18, barrow-cache-19, barrow-marker-20, barrow-plinth-21, barrow-stall-22, barrow-frame-23, barrow-cart-24, barrow-alcove-25, barrow-steps-26, barrow-shrine-27, barrow-bench-28, barrow-cache-29, barrow-marker-30
* Hangings — barrow-swag-1, barrow-sign-2, barrow-pendant-3, barrow-standard-4, barrow-shelf-5, barrow-wheel-6, barrow-screen-7, barrow-triptych-8, barrow-shutter-9, barrow-chime-10, barrow-swag-11, barrow-sign-12, barrow-pendant-13, barrow-standard-14, barrow-shelf-15, barrow-wheel-16, barrow-screen-17, barrow-triptych-18, barrow-shutter-19, barrow-chime-20, barrow-swag-21, barrow-sign-22, barrow-pendant-23, barrow-standard-24, barrow-shelf-25, barrow-wheel-26, barrow-screen-27, barrow-triptych-28, barrow-shutter-29, barrow-chime-30, barrow-swag-31, barrow-sign-32, barrow-pendant-33, barrow-standard-34, barrow-shelf-35, barrow-wheel-36, barrow-screen-37, barrow-triptych-38, barrow-shutter-39, barrow-chime-40
* LargeScenery — barrow-gallery-1, barrow-pavilion-2, barrow-crossing-3, barrow-tower-4, barrow-court-5, barrow-gallery-6, barrow-pavilion-7, barrow-crossing-8, barrow-tower-9, barrow-court-10, barrow-gallery-11, barrow-pavilion-12, barrow-crossing-13, barrow-tower-14, barrow-court-15, barrow-gallery-16, barrow-pavilion-17, barrow-crossing-18, barrow-tower-19, barrow-court-20, barrow-gallery-21, barrow-pavilion-22, barrow-crossing-23, barrow-tower-24, barrow-court-25
* LargeBackground — barrow-gallery-1, barrow-pavilion-2, barrow-crossing-3, barrow-tower-4, barrow-court-5, barrow-gallery-6, barrow-pavilion-7, barrow-crossing-8, barrow-tower-9, barrow-court-10, barrow-gallery-11, barrow-pavilion-12, barrow-crossing-13, barrow-tower-14, barrow-court-15, barrow-gallery-16, barrow-pavilion-17, barrow-crossing-18, barrow-tower-19, barrow-court-20, barrow-gallery-21, barrow-pavilion-22, barrow-crossing-23, barrow-tower-24, barrow-court-25

## ChatGPT full collection review

This review applies only to the optional packs under `assets/collections/`. Use the separate area libraries and their signature guide for new room art. Their catalogs and counts are independent of these sets.

The review covers the regular and low-value repeats, scenery, wall and ceiling hangings, large foreground and parallax art, earlier props and platform runs. These are opt-in assets. Retain clear silhouettes at 1x, connect loads to the supporting structure and leave space for Straker. Keep the gameplay grid independent of decorative ledges. Use tools/bake_gaol.mjs for Oubliette and tools/bake_district.mjs <id> elsewhere. Refresh the base collection with tools/bake_collections.mjs <id> when its props, surfaces or ledges change.

* **oubliette** — ChatGPT strengthened both spiral staircases with metal spindles and collars and reduced the dormitory wall contrast. Keep the wall behind the stair darker than the stringer.
* **cloister** — ChatGPT review. Pulled foliage clear of the statuary, reduced canopy coverage and rolled the copper shingle edges. Leave the arch openings clear.
* **undercroft** — ChatGPT review. Braced the ladder cart, added sacks to the bed and carried the shelf uprights to the floor. Place the cart on a level surface.
* **chapel** — ChatGPT review. Suspended the loaded shelves from paired chains with a continuous top rail. Align that rail with a ceiling beam.
* **stacks** — ChatGPT review. Added a mezzanine and access ladder to the tall stacks. Keep the ladder face visible.
* **lab** — ChatGPT review. Confined green mineral glints to fissures in dark obsidian. Use the subdued version behind bright effects.
* **aqueduct** — ChatGPT review. Cleared furniture from the spillway and built a stone trough with metal end caps. Set its feet at the waterline.
* **ossuary** — ChatGPT review. Replaced the high-value wall field with recessed staggered slabs and narrowed the bone shelves. Retain a darker joint below each bevel.
* **armoury** — ChatGPT review. Reworked panels as hammered iron plates with hinge straps and paired rivets. Match adjacent plate seams on a 64 px grid.
* **conservatory** — ChatGPT review. Opened the canopy around diagonal greenhouse braces and cut narrow diamond panes for the roof. Let the glass show through.
* **menagerie** — ChatGPT review. Opened the canopy and added barred pens with paired crossrails. Leave the cage openings visible behind the foreground props.
* **mirrors** — ChatGPT review. Divided silver panes with iron bars and a slim diagonal reflection. Keep distant glass dimmer than pickups.
* **foundry** — ChatGPT review. Suspended wheel girders from paired chains between the flues. Keep the bearing beam visible.
* **clock** — ChatGPT review. Linked the drive wheels and mounted the gear train on iron posts. Keep the lower gears above the floor.
* **observatory** — ChatGPT review. Set star points and a brass sight line into the blue charts. Reserve the bright instrument for the foreground.
* **ramparts** — ChatGPT review. Seated merlons on a continuous sill and trimmed the stepped pennants. Align the stair profile with the wall.
* **keep** — ChatGPT review. Framed the crown in gilt over a dark field and subdued the tiled wall. Keep the crown clear of props.
* **spire** — ChatGPT review. Raised the roof peaks and flanked narrow standards with weighted chains. Allow extra space above the finial.
* **barbican** — ChatGPT review. Set a crossbarred grille beneath the crest and squared off the ledge brackets. Keep the walking edge clear.
* **chainmarket** — ChatGPT review. Hung balanced scales from the sign and seated the parapet blocks on timber. Leave space below the pans.
* **cinder** — ChatGPT review. Built a recessed kiln mouth and a tiered cooling rack. Reserve ember highlights for the hot edges.
* **rookeries** — ChatGPT review. Hung crow perches from pairs of chains and supported the upper blocks. Leave the perch clear.
* **barracks** — ChatGPT review. Worked double chevrons into the standards and braced the equipment stand. Keep the heraldry visible.
* **boneyards** — ChatGPT review. Mounted the skull racks on iron uprights and quieted distant ivory. Place the brighter shelves in front.
* **wharf** — ChatGPT review. Replaced overhead water streams with slung cables and cleats. Align the cargo hoist with the dock.
* **tanners** — ChatGPT review. Stretched a shaped hide between laced uprights and grounded the masonry. Place the frame at wall height.
* **magesrise** — ChatGPT review. Set a diamond rune across divided violet glass. Use the dimmer panes at depth.
* **dukesrow** — ChatGPT review. Worked local heraldry into the central medallion. Keep the cloth clear of the floor.
* **approach** — ChatGPT review. Replaced bright glass with dark stone and red mineral veins. Keep the masonry behind the standards.
* **phobos_gate** — ChatGPT review. Added a barred gate with iron crossrails and cleared props from its threshold. Keep the opening visible.
* **bellmourn** — ChatGPT review. Dimmed bright shelf squares and strapped cargo into the rack. Keep the bells above the cargo.
* **road** — ChatGPT review. Added a timber waymarker and seated the lintel on three capped posts. Leave the crosspiece visible.
* **hall** — ChatGPT review. Replaced the empty hoop with a rayed sun and central seal. Frame the central aisle with the dim variant.
* **library** — ChatGPT review. Carried the bookcase sides to the floor and lowered distant gilt. Keep the uprights visible.
* **woods1** — ChatGPT review. Added wheat ears along the bank and seated the lintel on capped posts. Keep the field edge open.
* **woods2** — ChatGPT review. Spread broad oak crowns over forked trunks and stacked cut logs along alternating banks. Allow room for the canopy.
* **woods3** — ChatGPT review. Lowered willow fronds toward a rippled waterline and planted reeds along the bank. Align ripples with the water.
* **woods4** — ChatGPT review. Hung a loop beneath the braced crosspiece and stripped foliage from the forked trees. Leave space around the loop.
* **woods5** — ChatGPT review. Broke up the dark grove with birch trunks and marked the walkable edge in jade. Keep the pale trunks behind the ledges.
* **woods6** — ChatGPT review. Replaced green trim with ash and branched the bare thorns into hooked tips. Reserve ember accents for the fittings.
* **woods_sett** — ChatGPT review. Built turf burrows with arched entrances and roots at the side posts. Keep openings clear of loose props.
* **woods_crypt** — ChatGPT review. Recessed the skull into a grave marker and gave the crypt a stone lintel and pilasters. Use the dark branch layer in the distance.

## ChatGPT collection extensions

See the [collection handoff and area ledger](COLLECTIONS_EXTENSION.md) for the new strips, surfaces, platforms, backgrounds, scenery and extras. The ledger is updated with each area merge. These remain optional under assets/collections, separate from the area art libraries.
