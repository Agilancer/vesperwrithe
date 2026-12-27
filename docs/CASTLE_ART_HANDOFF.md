# Handoff: the level art of Castle Velscour, from the last area backwards

Written 22 December 2026 for a second Claude, on another account, joining the work. Read Parts 1 to 6 before you touch
anything. Part 7 is the owner's art directive, word for word. Part 8 is a small kit of scripts you can lift out of this file.

## 0. The job in one minute

- **The game:** Vesperwrithe, a 2D pixel-art action RPG in plain browser JavaScript. No build step. Repository:
  `https://github.com/Agilancer/vesperwrithe`, branch `main`. Follow `CLAUDE.md` at its root; it overrides your habits.
- **The task:** completely redo the level art (rooms, architecture, objects, backgrounds, parallax, textures, light, live
  air) one area at a time, relay the rooms wherever that makes the place cooler or clearer, then push, PR and merge each area.
- **Your end:** you start at the LAST area of the castle, the Throne Spire, and work BACKWARDS.
- **The other Claude's end:** it has done everything from the woods to Dukes' Row, is finishing the Castle Approach, and
  then goes FORWARDS: the Vesper Road, the Grand Entrance, the Library, the Marble Cloister, the Undercroft, the Royal Chapel and on.
- **You stop where you meet.** Section 2 says how to claim an area so that two of us never paint the same one.

### Your order

| # | Area id | Name | Rooms | Lord's arena (painted, see section 6) | Its borders with other areas |
|---|---|---|---|---|---|
| 1 | `spire` | The Throne Spire | 25 | `spire_a3` | keep |
| 2 | `keep` | The Castle Keep | 28 | `keep_9l` | cloister, spire |
| 3 | `oubliette` | The Oubliette | 27 | `oubliette_91` | ossuary, undercroft, chapel |
| 4 | `ramparts` | Outer Ramparts | 32 | `ramparts_8h` | menagerie, conservatory |
| 5 | `observatory` | Frozen Observatory | 31 | `observatory_7t` | stacks, clock |
| 6 | `clock` | Clockwork Tower | 30 | `clock_78` | conservatory, observatory, lab |
| 7 | `foundry` | The Foundry | 30 | `foundry_6o` | aqueduct, mirrors, armoury |
| 8 | `mirrors` | Gallery of Mirrors | 26 | `mirrors_66` | menagerie, foundry |
| 9 | `menagerie` | The Menagerie | 30 | `menagerie_5m` | armoury, ramparts, mirrors |
| 10 | `conservatory` | Thorn Conservatory | 30 | `conservatory_51` | armoury, clock, ramparts |
| 11 | `armoury` | The Armoury | 24 | `armoury_4f` | lab, foundry, menagerie, conservatory |
| 12 | `ossuary` | Ossuary Catacombs | 27 | `ossuary_3y` | stacks, oubliette, aqueduct |
| 13 | `aqueduct` | Drowned Aqueduct | 29 | `aqueduct_3f` | lab, ossuary, foundry |
| 14 | `lab` | Alchemist's Laboratory | 27 | `lab_2u` | stacks, aqueduct, armoury, clock |
| 15 | `stacks` | The Long Library | 26 | `stacks_28` | chapel, library, ossuary, observatory, lab |
| 16 | `chapel` | Royal Chapel | 31 | `chapel_1p` | cloister, stacks, oubliette |
| 17 | `undercroft` | The Undercroft | 28 | `undercroft_13` | cloister, oubliette |
| 18 | `cloister` | Marble Cloister | 28 | `cloister_h` | hall, chapel, undercroft, keep |

The counts were read from the game on 22 December and include the arena.

## 1. What the owner has asked for

In the owner's own words. These stand until the owner says otherwise.

1. The first request: "completely re-do all the art assets ... No enemies, just the level building stuff like world objects,
   backgrounds, textures, parallax backgrounds, etc. and make sure it looks AMAZING! Show me screenshots as you complete big
   chunks of it."
2. The one in force now: "start working on everything beyond the woods, and once you're past phobo's gate, you have full
   liberty to change any aspect of the area, enemy placement, etc. if you want to rearrange areas to make things cooler and
   make more sense, do it. ... CONTINUE TO FOLLOW THE DIRECTIVE ALWAYS. Try to make the transitions between areas smoother,
   especially when vertical. I hate that there's stairs that end and then I have to jump to get to the next screen, etc. Be
   sure to commit often, and push PR and merge after every area completes. Don't worry about re-doing the enemies, they are
   being taken care of in another session. Vibe, mood, scenarios, whatever you want to change, add, etc. do it. There's also
   another session taking care of boss fights, so don't worry about those either."
3. "Be sure to use particle effects wherever they might look cool!"
4. For you: start on the last parts of the castle and work backwards.

What the owner has corrected or said they like. Treat these as rules:

- **Not everything has to be gruesome.** The mood is grimdark gothic, but horror is not a goal in itself.
- **A remake keeps the spirit of the original:** a similar feel, much better drawn, not an exact replica. For a famous object
  (a statue, a skeleton in its cage, a throne) put the old picture beside yours and keep its design. The owner once sent a
  redone skeleton back three times because it no longer looked like the original.
- **Watch the size of things.** Redone chests were sent back as "way too big". Always judge beside the hero.
- **Show before and after at exact pixels,** never shrunk or blurred. A scaled-down film reads as blurry, and the owner notices.
- **Don't pause to ask.** Keep going, and say a few plain words now and then. Use a handful of agents at most, but never skip
  the two critics.
- **The hero changes in `main` now and then.** Never redraw him. Fetch `main` before every area and before every PR.
- **Paid generators** (Tripo, Meshy, Blender's `generate_3d` and the like) are never to be used without the owner's explicit
  yes for that exact call. This work needs none of them.

### Not yours to change

- Any enemy's or knight's art, the lords, their fights and the SHAPE of their arenas (floor, ledges, what a fight draws for
  itself). The arenas' pictures were painted at the owner's word on 23 December 2026 (section 6). You may move ordinary foes
  about in the rooms you relay.
- The hero. Bellmourn's folk. The Capstan Bull and his room.
- What the game needs from an area: the relic it `gives`, the `gate` it is entered by, its lord, its fonts, wayrings and vessels
  (`AREAS` and `PASSAGES` in `src/castle.js`). You may move them. You may not lose one or make it reachable too soon.
- The Throne Spire's end: Velscour's arena, `src/ending.js`, and the secret start by the throne room (`src/secrets.js`).
- Heraldry: Velscour's V may be on his own ground, gold on blood red or on black, never on blue. Nothing of Tessariel's (name,
  blue and gold, flame, oaths) appears in the castle. See `docs/HERALDRY.md`.
- `src/roomedits.js`: never by hand.

## 2. Working beside the other Claude

- **Claim before you start.** Run `git fetch` and look for a remote branch named `<area>-remake`. If there is one, somebody has
  that area. If not, make yours from fresh `main` and push it at once, with an empty commit if need be. That branch is the claim.
  The names ending `-remake` that are already merged (`wharf-remake`, `tanners-remake` ...) are finished work, not claims.
- **When we get close** (from about the armoury down), check the remote branches before each new area and never take the one next
  to a claimed area without looking at the doors and hatches the two share.
- **Your own worktree.** Several sessions share the main checkout and it holds other people's unsaved files. Never edit in it,
  never switch its branch. Use `git worktree add <your folder> -b spire-remake origin/main`, or your own clone.
- Never use bare `git stash` or `git stash pop`: the stash is shared by every worktree. Make a WIP commit instead.
- Never use `git add -A`. Stage named paths, so nobody else's half-made files go in.
- **Ports.** The other Claude serves on 8437, 8438 and 8483. Use 8500 and up, and check that a port serves *your* files before
  you believe a picture from it (hash a file you have just changed). Stop only servers you started.
- **Shared code is shared.** `tools/art/mason.mjs`, `town_light.mjs`, `woods_works.mjs`, `town_build.mjs`, `src/cityair.js`,
  `src/wardair.js`, `src/nightsky.js` and `src/world.js` serve every finished area. Add a new option that is off by default;
  never change what an existing call does. Your own pieces go in your own files.
- **Merge conflicts to expect:** `assets/art.json` is one long line, so merge it by keys with `mj.mjs` (Part 8).
  `assets/whole.json` is one line a room and usually merges by itself. `src/stairplans.js` is generated: take either side and
  run `node tools/bake_stairs.mjs --write`.
- **Borders.** A door or hatch between two areas is one opening seen from two rooms. Keep the row and column where it meets a
  neighbour that is not yours, or change both sides in the same PR and say so in it.

## 3. How a finished area is made

The eleven districts of Phobos are the worked examples. Look first at `src/areas/dukesrow.js` with `tools/art/phobos/dukes.mjs`
and `mansion.mjs` (grand interiors, nearest to a castle), then `src/areas/magesrise.js` with `mages.mjs` and `wardwork.mjs`
(magic, live light), then `src/areas/approach.js` with `approach.mjs` and `crag.mjs` (monumental stone, open sky).
PRs #638 to #648 show what an area's change looks like.

**No area of the castle proper has been painted this way yet.** You are the first, so expect a snag or two in the first room,
and prove the whole path with one room before you paint twenty.

There are three parts to an area:

1. **The layout**, `src/areas/<area>.js`: one function a room, drawn on a grid of 16 px tiles with `kit(r)` (`src/areakit.js`):
   air, solid, one-way ledges, flights, chests, foes, fonts, scenarios. The castle's areas already have one, laid out by hand on
   a plan the generator grew. An area's own changes to that plan go in its `plan<Area>` function (`PLANS` in
   `src/areas/index.js`). Laying a whole plan by hand (`HANDS`) is wired only for the city, in `src/phobos.js`.
2. **The painting**, a module of its own (put yours in `tools/art/castle/<area>.mjs`): it exports `has(room)` and
   `paint(room)`, and is listed in `PAINTERS` in `tools/art/rooms.mjs`. It paints the room as ONE picture at bake time: the wall
   behind, the masonry he stands on, and a front layer. Light comes from lamps you place, so every room is lit as a place.
3. **The live air**, listed by the painter and drawn by the game (`src/cityair.js`, `src/wardair.js`): smoke, sparks, drips,
   mist, moths, falling water, motes, held stones and so on.

`node tools/bake_rooms.mjs <area or room id>` bakes to `assets/rooms/<area>/` and `assets/whole.json`. The game then shows that
picture **in place of** the old pieces of the area's library, so take those pieces out of the layout as you go. Do not delete the
old library (`assets/<area>/`): the room editor offers its pieces, and a lord's module may still draw one. `--dry --png <dir>` bakes to a folder only, for trials. Never run
two real bakes at once in one checkout.

Do NOT run a full `node tools/bake.mjs`, or do not commit all it writes: it also rewrites other sessions' unfinished foes.

### The painter's tools

- `new Mason(room, { floor, ceil, stair, under, rail, plat, wall, trim, near, ch, cl, moon, ... })`: builds the masonry from the
  room's own grid, so paint and collision cannot part. `B.K` is the canvas for the wall behind. Order inside a room: lamps, wall
  and pieces on `K`, `B.dusk(...)`, `B.back()`, then statues, goods and banners, then `B.masonry()` and `B.done({ air })`.
- On `K` you build surfaces with a height and a material, never shading by hand: `K.slab(shape, material, { z, bev, h, t })`,
  `K.field(box, inside, height, material)`, `K.timber(x0, y0, x1, y1, width, material)`, `K.stones(inside, box, material, {...})`,
  `K.glow`, `K.erase`, `K.tint`, and `K.after.push((I) => ...)` for pixels set by hand at the end.
- Ready pieces: `vault`, `bay`, `pier`, `arch`, `ring`, `chain`, `quoins` (`mason.mjs`); furniture and goods (`town_goods.mjs`,
  `town_yards.mjs`); hearths, racks, engines (`phobos/barbican.mjs`); glass, gilding, great rooms (`phobos/mansion.mjs`); tombs,
  angels, bones (`phobos/graveyard.mjs`); wards, crystals, an orrery (`phobos/wardwork.mjs`); banners and shields
  (`heraldry.mjs`); statue knights (`panels/_statue.mjs`). Reuse how they are built. Do not just recolour them: every area
  needs shapes of its own.
- Lamps: `B.torch(x, y)`, `B.lamp(x, y, o)`, or `P.lamps.push({ x, y, z, r, k, key })` with key 1 amber, 2 fire, 3 cold.
  A flame the game animates is `P.lights.push({ x, y, lamp })`: 1 lantern, 2 torch or brazier, 3 stub, 4 green, 5 blue ward
  lamp, 6 blue bowl.
- Skies: a room open to the air takes `r.wsky`, a list of layers (`phobosSky` in `src/nightsky.js` is the example). A room
  painted whole with no `wsky` has plain black behind it.

### Measurements that have been learnt the hard way

- **Size everything against him** (the owner's, after a kitchen came out twice his size): he is 64 px, so 35 px are a metre. Tables
  28 to 34 px high, chairs 38, plates 10, jars 8 to 13, books 9 to 15, hams 22, hung coats 48 to 56, long-case clocks 75 to 90. A room
  may be grand; the things in it may not. Paste his figure into each room's picture and look before you call it done;
  `small(K, cx, f, s)` in `tools/art/mason.mjs` paints a piece at another size without scaling a pixel.
- Tile 16 px. The view is 640 x 360. The hero is 64 to 66 px tall. One map cell is 40 x 25 tiles, 640 x 400 px, and its floor is
  usually row 23 (y 368). A door is at least 66 high and 30 wide.
- He jumps 4 tiles up and about 6 across. A step he needs is never more than 3 or 4 up.
- Foes stand at least 150 px along the floor from a door in an end wall.
- Where a door's leaf comes to rest there is no stair foot, ledge, candle, chest or painted goods.
- Every step of a stair needs 4 clear tiles over it. Lamps on the wall where he walks hang at least 84 px over the floor.
- No image over 2048 px a side; room strips are at most 1024 wide (the baker does this). The owner plays on an Xbox with 1 GB for
  the whole browser: read `docs/MEMORY.md` before adding any cache.
- Colours come from the master ramps only (`assets/art.json`, `tools/art/palette.mjs`), in hard bands. No gradients, no blur, no
  single-pixel noise, no picture turned or scaled.

### Stairs that run through (the owner's strongest wish)

A stair must carry him from one screen into the next with no jump at the top. It runs up under the hatch, on through the vault,
and comes up flush in the floor of the room above. With a hatch whose first column is `hx`, in the room below:

- a flight climbing west: `flight(K, hx + 22, 22, 21, -1)`, its lip `lip(K, hx, hx + 1)`; it comes up flush at column `hx - 2`;
- a flight climbing east: `flight(K, hx - 17, 22, 21, 1)`, its lip `lip(K, hx + 4, hx + 5)`; it comes up flush at column `hx + 7`.

(`flight` and `lip` are the two small helpers at the top of `src/areas/dukesrow.js`.) Keep the floor whole beside the head, and
build nothing over it. After any change of layout run `node tools/bake_stairs.mjs --write`, which must report 0 faults, and then
walk every one with `through.mjs`. `node tools/bake_stairs.mjs --hatches` lists the ways up that still have no stair, and why.
Some castle stairs that did run through clipped his head on a corner: `ossuary_3h`, `ossuary_3o`, `armoury_40` and perhaps
`menagerie_5g` (the last walks clean now; under the magazine's broken slab the stair
is clean but still ends three tiles below the floor it was cut from; the Armoury's store and forge, which had no way up but a jump, have a stair each). A trap he only falls through needs no stair.

## 4. The loop for one area

1. `git fetch`; branch `<area>-remake` from `origin/main`; push it as the claim. Film the OLD area first (Part 8, `film.mjs`), the
   same spots you will film again. You cannot get honest "before" pictures later.
2. Read the area's file header, its `docs/<AREA>_ART.md` and `_CATALOG.md`, its lines in `src/lore.js`, and look at it whole:
   `node tools/areamap.mjs <area> <out dir>`. Search the code for each room id before you rename or remove a room: lore, stair
   plans, room edits, scenarios and secrets call rooms by name.
3. Write its vocabulary down in the painter's header: who built it, what for, of what stuff, which shapes, which light, what moves
   in the air, how far gone it is. It must not be mistaken for any other area.
4. Relay the rooms: one purpose and one set piece each, loops and short ways back, stairs that run through. Give ledges something
   real to be. Rules: `docs/WORLD_DIRECTIVE.md`, `docs/LEVEL_DESIGN.md`.
5. Paint one representative room to the finished standard, look at it at 1x, 2x and 4x beside the hero, and only then the rest.
   Commit often.
6. Film the area and look at every film yourself before any critic does. Floating brackets, chains to nothing, lamps on stairs,
   goods cut by an arch and rods that stop short are the faults that come up every time.
7. **Two critics at once,** each its own review-only agent, given real films: a Senior Pixel Art and Environmental Art Director,
   and a Senior Environmental Technical Artist. Ask for a verdict first, then at most ten to fourteen ranked faults with room,
   coordinates and the fix. Mend, then send back only what changed. Stop when both approve or after three rounds, and put what is
   left in the PR honestly.
8. Run every check in section 5.
9. Before and after sheets at exact pixels to the owner (`ba2.py`).
10. Merge fresh `origin/main` in, re-run the stairs table and the checks, push, open the PR, squash merge. Then the next area,
    from fresh `main`.

## 5. What must pass before a merge

Serve first: `python tools/serve.py 8500`. `checks.sh` (Part 8) runs the quick ones side by side.

| Command | Must say |
|---|---|
| `node tools/check_castle.mjs` | 0 rooms with a way he cannot reach |
| `node tools/check_phobos.mjs` | 0 (only to show you broke nothing there) |
| `node tools/check_doors.mjs` | 0 faults |
| `node tools/check_rooms.mjs <area>`, then all of it once before the merge | every room opens clean |
| `node tools/bake_stairs.mjs` | 0 faults |
| `node tools/check_scen.mjs` | 0 faults (three known pairs of sealed rooms are listed: `stacks_21/22`, `lab_2g/2m`, `boneyards_8/9`) |
| `node tools/check_vigil.mjs` | no fault |
| `node tools/check_hung.mjs <area>` | 0 for your area. It cannot see chains you *paint*; look at those yourself |
| `node tools/test_lore.mjs` | 0 faults |
| `node tools/check_flags.mjs` | passes, if any cloth is out of doors |
| `node tools/mem_walk.mjs all 2` | what is held levels off; the most held was 422 MB |
| `node tools/shot.mjs "play=new&abil=all&room=<id>" <out> "wait:120 shot" 1280 720` | `no console errors` |
| the same with `&touch=1` and `844 390` | the same, on a phone |
| `python miss.py` (Part 8) | `0 missing`: every picture the game names is in git |

`kinds.mjs` reports 8 missing rooms; they were missing before this work began.

Stage by name: your area file, your painter files, `tools/art/rooms.mjs`, `src/stairplans.js`, `assets/rooms/<area>/`,
`assets/whole.json`, and any new `assets/sky/*.png` with `assets/art.json`. End commit messages with the attribution your own
session gives you.

## 6. Where things stand, 22 December 2026

- **Merged:** Gallowswood #618, Bellmourn #623, Gate of Phobos #625, ways between rooms #626, Barbican #630 and #631, Chainmarket
  #633, Cinder Quarter #634, Rookeries #635 and #637, Barracks #638, Bone Yards #640, Drowned Wharf #642, Tanners' Steps #644,
  Mages' Rise #646, Dukes' Row #648.
  The Castle Approach #652.
- **The lords' arenas** (23 December 2026, the owner's: "repaint all the boss rooms to fit the theme of each boss"): all eighteen that
  were still laid from the old libraries, each painted whole round its own lord. Each is the first method of its area's painter
  (`barracks_e` and `approach_1` in `tools/art/phobos/`, the rest in `tools/art/castle/`), with the great pieces in `lairwork.mjs` and
  `lairstone.mjs`. No grid, fight or lord was changed. Before you change one: read the header of `src/bosses/<area>.js` for what the
  fight draws for itself (teeth, cages, pendulums, pours, rising water) and leave those places clear; keep whatever is NOT stood on
  dark, thin and well off the height of the real ledges (the critics' chief finding); the floor's first and last 46 px stay bare. In a
  room 50 rows high only what lies below about y 400 is seen. A fight that lays a piece of the room back over its lord takes it with
  `layerBit` (`src/layerbit.js`), which reads packed layers. Capstan Bull's room and Velscour's were not touched.
  **Since then** (24 and 25 December) the lords themselves have been made again, all but the Gaoler, and stand in these rooms as they were painted. Four of the pictures were changed a little for them, so that the lord stands
  out: the Colossus's pit (`ossuary_3y`), the Archivist's desk (`stacks_28`), Mother Nettle's back wall (`conservatory_51`) and the Leviathan's channel (`aqueduct_3f`). The Reflection's standing mirrors (`mirrors_66`) are live pieces of his own now, silver
  where they were gold.
- **Done by the other Claude:** the Vesper Road, the Grand Entrance, the Library, the Marble Cloister (`tools/art/castle/cloister.mjs`, its
  kit in `marble.mjs`) and the Undercroft (`tools/art/castle/undercroft.mjs`, its casks, bins, drains, ice and lanterns in `cellars.mjs`, its far
  vaults in `cellar_deep.mjs`). The Royal Chapel is done too (`tools/art/castle/chapel.mjs`,
  its altars, screens, bells and coloured light in `church.mjs`, the church and crypt beyond in `church_far.mjs`), and the Long Library
  (`tools/art/castle/stacks.mjs`; its furniture `stackwork.mjs`: oak piers and roofs, panelling, card cases, desks and green lamps, clocks,
  charts, portraits, the painted heavens, the orrery, the binders' tools, iron columns; the stacks beyond `stacks_far.mjs`), and the
  Alchemist's Laboratory (`tools/art/castle/lab.mjs`; its kit `labwork.mjs`: stills and their worms, vats, boilers, carboys, tanks and what
  is in them, furnaces, gauges, pipes and wheels, blown glass, jack arches, geodes; the works beyond `lab_far.mjs`), and the
  Drowned Aqueduct (`tools/art/castle/aqueduct.mjs`; its kit `waterwork.mjs`: arcades of long and short stones, cornices, columns, river gods,
  shell basins, weirs and sheets of water, sluices, mains and hand wheels, windlasses, drums and cranes, conduits, lime, mosaics; the works
  and the gorge beyond `aqueduct_far.mjs`; the turning wheel `aqueduct_wheel.mjs`), and the Ossuary
  Catacombs (`tools/art/castle/ossuary.mjs`; its kit `graves.mjs`: tufa dressed with a pick, tiers of tombs, painted arches and the figures on them,
  bronze lamps, moon shafts, bone-boxes on their racks, and for the deep half vaults, piers, apses, cordwood, garlands, crowns and arms of bone; the
  galleries and vaults beyond `ossuary_far.mjs`). The Armoury, which that account had claimed next, was painted by
  the second Claude at the owner's word (23 December 2026; below).
- **Learnt in the Ossuary:** a floor the Grave Dive breaks (`r.crack`) must be PAINTED cracked in a room painted whole, nothing else shows it (`G.rotten`);
  what is seen in the hole is the back layer, so paint the stair under it there too (`G.oldHead`, `c.lit`). A wall of many small light things (skulls) has to give
  up its own contrast or he is lost in front of it (`bones`' `soft`), and lamps on it want a wide reach; pale figures on a painted wall need a dark ground.
  Only what he can stand on has the pale lip: a course, cornice or shelf of the wall is in the wall's tones with a dark top. A painting on plaster keeps its
  coat whole about every figure (`REACH`, `keepOf`). A moonbeam is one shaft from a hole to the floor (`moonbar`, `P.shaft`), never a row of lamps.
- **Learnt in the Drowned Aqueduct:** deep water is painted at the bake (`drown()` in `waterwork.mjs`, a liquid's `look: 'deep'`) and only its face, silt,
  bubbles and fish are live (`src/deepwater.js`); light thrown up on a wall by water is `air.caustics`; a fall that goes down BEHIND the floors he walks on
  is `air.behind`, one before them `air.falls`; anything that turns is a sheet of pictures painted one by one, registered as a lazy sky
  (`SKIES`), named in the room's `wsky.also` and run by `air.turns`. `heads.mjs`-style walks up a second stair beside a head read as faults: look first.
- **Learnt in the Laboratory:** an area may have live lights of its own left over from the old art in `src/accents.js` (flasks, steam, glints at fixed
  places): take out its rooms' lines or they are drawn over the new picture; a coloured lamp (green, red) paints only the ramps that have been told how
  they take it (`greens`, `reds` in `town_light.mjs`): register a new material there; a small vault or a secret room is laid with `low()`; a hall with
  `hall(B, xs, top, floor, What)`, a line a bay; move the surveyor's stand (`src/charts.js`) when a floor under it goes (`node tools/chart_spots.mjs`).
- **Learnt in the Long Library:** `bays()` in `stacks.mjs` takes a line of plain words a bay (`{ case }`, `{ cards }`, `{ way }`, `{ pan }`), so a long
  room is laid out in a sentence; scatter stars and the like with `rng(seed)`, never with `hash(i, ...)`, which rules them into slanting lines;
  a flight's rail is lifted clear of the piers it passes with `lift` in the mason's options; keep desks, chairs and lamps off the planks of a
  hatch and out of the way of a flight's foot; a new stair may stand where a sentry of the Red Vigil stood (`node tools/check_vigil.mjs`).
- **Changed in the Royal Chapel for a lord** (26 December 2026): the narthex, `chapel_15`, was painted round the Cathedral Hound: the great window broken open on the garth, his bed, claws, paw prints and the pegs, in `tools/art/castle/houndwork.mjs`
  (`burst` a hole with nothing left hanging on nothing, `fallen` stones that lie one by one, `bed`, `paw`, `pegs`, `splinters`, `hassock`, `heap`, `shoe`). Its moon is a veiled one of its own (`cg_moon`, `o.moon` of `garthSky`).
- **Changed in the Ossuary for a lord** (26 December 2026): the nave, `ossuary_3v`, was painted round The Last Procession: kings in their niches with their arms over them, painted walls of men carrying a bier, and a great niche in the middle, in `tools/art/castle/cortegework.mjs`. A wall painting stands behind a lord in his own colours: sink it well under him (0.6 and 1.3 of a step here), and look at the two together before it is called done.
- **Changed in the Throne Spire for a lord** (27 December 2026): the hall before the throne door, `spire_9n` (`vest` in `spire.mjs`), was painted round Throne Without a King: nine kings in ten frames, a cloth of estate with the ghost of the chair on it, the step, the shoes and the bitten carpet, in `tools/art/castle/thronework.mjs`. The first of it had a cloth as red as the lord's velvet, and he was lost before it: what hangs behind a lord wants another colour than his, and long quiet folds.
- **Changed in the Ramparts for a lord** (27 December 2026): the hall with the breach, `ramparts_7v` (`posternFoot` in `ramparts.mjs`), was painted round The Siege Bride: the altar, the priest, the guests, the cake, the board, the garland, the targets and the presents, in `tools/art/castle/bridework.mjs`. The first guests were grey and square and read as gravestones: a coat wants shoulders, sleeves, a belt and a colour, and a helmet its own light.
- **Changed in the Drowned Aqueduct for a lord** (27 December 2026): the inlet passage, `aqueduct_2w`, was painted round The Bell Diver as the salvage men's landing: shear-legs and a pulley over the water in the arches, the rope to the windlass and three men at it, a rack of diving suits, a bench of bells, a slate with the count, five drains in the floor and the chalk lines where his rope ends, in `tools/art/castle/divework.mjs`. The first timber was as warm as his canvas and cut him up: what stands behind a lord is darker and colder than he is (`TIM`, `TIMP`), and people in the background are sunk by a third to a half (`dim`).
- **Changed on the Approach for a lord** (27 December 2026): the right part of the warded gate's room, `approach_6`, was painted round The Unburied Giant: the two iron knights are gone, and there is the brick wall that he was shut in with, a drain arch as wide as the bay, a hole with a sun drawn round it, two shelves of odd shoes, scratched figures and a tally, in `tools/art/phobos/giantwork.mjs` (`wallWork(K, open)`: 0 the wall up, 1 down, 2 down and lying there; only the first is baked into the room, the others are his kit's). An opening wants the thickness of its wall (`SOFFIT`), brick ends at a broken edge (`inner`), and courses, very dark, in what is behind (`lined`): a hole of one flat tone is a sheet of paper.
- **Changed in the Mirror Wing for a lord** (27 December 2026): the room at the east end of the bridge, `mirrors_5o`, was painted as the court theatre round Maestro Malrec: a proscenium with the two masks and Velscour's V, a painted night with a castle, a sun and a sea sawn out of board, boxes with a deal court in them, a playbill with nine names, and footlights in shells along the lip of the stage, in `tools/art/castle/theatre.mjs`. The curtain is his (`_malrec_kit.mjs`), and hangs where the arch is painted (`ARCH`, `STAGE` in `src/bosses/malrec.js`): change one, change both. The first sun was the brightest gold in the room and the king's crown went out in front of it: scenery is two steps under the gold of whoever plays before it.
- **Learnt in the Royal Chapel:** lay a tall room as bays (`bays(B, xs, floor, What)` in `chapel.mjs`): one line a bay, open, glass or wall, and the piers,
  ribs and coloured light follow; a window throws its own colours down the wall (`B.wins`; `B.keep` spares the furniture under it); cloth or a
  painted field on a wall needs the stones erased first; a far strip's top fades to the plain dark behind it, or a room three screens deep shows
  where it ends; the `w` of a strip in `assets/art.json` must be its picture's own width, or the old night shows through the gaps.
- **Learnt in the Undercroft, for any room:** give every front wall of a room one run of courses (`lay: [0, 0, K.w, K.h]` in `stones()`): two
  panels that each start their own have a straight seam where they meet, and lamplight stops along it. Hung lanterns must not shade the wall
  behind them (`K.zs` in `town_light.mjs`: the heights before they were hung). Flights that turn under a hatch, decks and water across a floor
  are laid with `src/areas/stairkit.js`. Falling water is a painted sheet that scrolls (`sheetOf` in `src/cityair.js`).
- **Done from the far end by the second Claude:** the Throne Spire, branch `spire-remake` (`tools/art/castle/spire.mjs`; its stone, trim,
  windows, niches and lamps are `spirework.mjs`, laid on the Approach's own stuffs in `phobos/crag.mjs`; its great pieces `spireparts.mjs`).
  And the Castle Keep, branch `keep-remake` (`tools/art/castle/keep.mjs`, a great household's own pieces in `keepparts.mjs`).
  **Within doors they are the hall's house:** any room made with `mk()` in `spirework.mjs` is cut from `fabric.mjs`'s plum stone, with its
  clustered piers, blue windows, wainscot, chandeliers and brass, unless it has the moon over it (`moon: 1`) or asks not to (`house: 0`);
  out of doors it stays the Approach's blue-black. `within(fn)` paints something indoor inside an outdoor room, `recut(I, y0)` turns a
  picture's basalt to plum below a row, `heels()` puts a lintel and corbels under any wall that stops over his head (by itself), and moonlight
  falls under every window by itself (a window high over its floor lights only its own sill). `front()` faces a raised floor (`run`: the floor
  it stands on, whose courses then go on beneath it; `pitch`: tall blind arches for a deep one), `runner()` lays the red carpet up a flight,
  `blind()` is a window of the same tracery that never had glass, for a bare wall, `hoop()` a band that goes round a shaft; `trap()`, `grate()`
  and `sagging()` (`keepparts.mjs`) show a floor that is not a floor. The stair rails of these rooms go up after all the masonry
  (`railLast` in `mason.mjs`), so no arch or pier takes a piece out of one. The Throne Spire's rooms within doors have since been cut from the
  same stone (branch `spire-indoors`); its roofs and its open rooms stay blue-black.
  And the Oubliette, branch `oubliette-remake` (`tools/art/castle/oubliette.mjs`; the gaol's own pieces `gaol.mjs`: cells, cages, the
  treadwheel, drums and headframes, the scales, living rock with its fungus, marks scratched and drawn on walls by hand, the shelves of what
  was taken off each man; the tiers of cells seen beyond its arches `gaol_deep.mjs`). It is built on `cellars.mjs`, so that it meets the
  Undercroft without a seam. **Its dark** is `src/gloom.js`: one sheet over the view with soft pools let into it wherever the painter lit
  something (`air.glow`, filled by `glows()`), never quite black, so a dark room's pictures are seen; a room without `air.glow` keeps the old
  dark. `beams` in `src/cityair.js` may lean the other way and take a colour.
  And the Outer Ramparts, branch `ramparts-remake` (`tools/art/castle/ramparts.mjs`: blue-black out on the walls, plum within the towers; the
  wall's own architecture `wallworks.mjs`: embrasures, the hoarding, `breach()`, the crane, the cresset, the nest; its gear and its trades
  `wallgear.mjs`: engines at their ports and wrecked, sheaves by the shelf, the fletcher's and the cooper's work, harpoons, inked charts on
  parchment, stage numbers, the scars of a fallen stair, drum towers toned stone by stone, crates, `wet()` for floors in the rain). **Its sky**
  is `wallSky` in `src/castlesky.js`: the wall running off round the crag and the storm's own cloud (`ramparts_sky.mjs`), lightning, the city
  burning below. `rain` takes a slant and `heavy`; `gale` and `beast` (`src/stormair.js`) are the wind through a breach and the Wyvern
  going over. `own()` in `wallgear.mjs` makes a stuff that firelight lightens and never turns ochre (steel, a sill). A lamp with `free: 1`
  does not stand in its own light. Left over, wished for and not done: bolt bundles points-out in the store, more to tell d4 from d6.
  And the Frozen Observatory, branch `observatory-remake` (`tools/art/castle/observatory.mjs`: the house's plum stone with the cold let in; ice
  `icework.mjs`: `falls()` a frozen fall in lobes, `encase()` a thing locked in a block, `turnIce()` a whole room of it, `hoar()` moonlight's
  rime on the walls from the sills and corners, mounds, drifts, icicles; the astronomers' instruments `skywork.mjs`: the great telescope, the
  armillary, the orrery, the star clock, globes, the domes, charts by `skySheet()`: a comet, the moons, the stars; one kind of sheet a room).
  **A lamp the cold has put out** is `cold()`; fewer than half of its sconces burn, so the lit ones count. **Its sky** is `clearSky` in
  `src/castlesky.js` (a clear night over a sea of cloud, the northern lights moving in it, towers standing up through the cloud), and its
  windows' beams take the lights' green now and then (`aurora`, `src/starair.js`). Left over: the false wall in the instrument gallery still
  goes in white stipple when it is opened (`src/enemies.js`, everywhere the same).
  **A cracked floor in any room painted whole** now opens when it is broken (`openFloor` in `src/world.js`): before, its picture stayed and he
  fell through it (the Keep's buttery had this too; the Aqueduct's will not). Paint the wall behind such a floor, in the back layer.
  And the Clockwork Tower, branch `clock-remake` (`tools/art/castle/clock.mjs`: the house's plum stone, its deep bays in navy (`deep`), and the
  castle's great clock standing in it, **running**). What stands still is `clockparts.mjs` (the iron bed, stays and arms, the great dial from
  behind, pin barrels, the clavier, regulators, bells in their oak, weights near to, the furnace's taps, presses, pipes); what goes is drawn by
  `clockwork.mjs`, baked into the packs `clockair` and `clockgreat` (`tools/art/packs/clockair.mjs`), and only LISTED by a room (`works`, its
  kinds in the head of `src/clockair.js`), which runs it all on one beat of a second, behind the floors and stairs and before the wall. A train
  is laid by `chainOf(x, y, wheel, [[wheel, how much lower, side], ...])`: the teeth meet and the ways they turn are worked out. Give every wheel
  a stay behind it, every rod and chain a slot in the boards it passes (`slot`), and keep flames and glass clear of all of it. A lantern hangs on
  a bracket by every door in an end wall (`doorLamps`). Seen from behind, a dial's numerals and its hands go the other way round.
  And the Foundry, branch `foundry-remake` (`tools/art/castle/foundry.mjs`: the house's plum stone and navy depths, with the works set in
  them in brick, iron, loam and oak). A bell is made in the order he walks it: struck up in loam, dried, bricked in, let down in a pit, poured,
  broken out, tuned, tried. What stands still is `foundrywork.mjs` (furnaces, ovens barred and on a sill so they never read as doors, stacks, hoods
  and the `thimble` a flue leaves by, bells whole, broken and in the mould, flasks, sweeps and `gauge`s, a `rack` of one trade's tools, the iron
  `channel`). What moves is `src/foundryair.js` over the pack `foundryair` (`B.fd`: the great wheel, shafts, belts, bellows, tilt hammer, pan mill,
  the crane's ladle, pours, the launder's spill). A lava liquid with `look: 'melt'` is drawn there too: the metal that kills is white from bank to
  bank, boils and has an iron kerb; metal that does not kill runs behind a black lip and goes down to red. `soften` in `foundry.mjs`: a fire lights
  stone as a lamp does and only what is close to it orange.
  And the Gallery of Mirrors, branch `mirrors-remake` (`tools/art/castle/mirrors.mjs`, its pieces in `mirrorwork.mjs`). A glass is painted dim and
  shows the far side of the room by `see` (a pier with its sconce, a dark window, a gilt frame and the glass in that), never bright windows, or it
  reads as one; it hangs low enough to hold him (its foot 40 to 60 px over the floor). `mirror(..., { kind })` lists it in `B.gl` for
  `src/glassair.js`, which puts him in it: as he is, half a second late, the wrong way about, turning its head to him when he stands still, or
  again and again further in; what hangs in front of a glass is cut out of him (`veil`). The same file keeps the shadow behind the smoked panes,
  the sitters' eyes, his own portrait, the camera obscura's sky and the stage's flats. A ring of candles is for what holds him; a light that is only
  a light is a `bag` of crystal.
  And the Menagerie, branch `menagerie-remake` (`tools/art/castle/menagerie.mjs`; its gear in `beastwork.mjs`, its animals in `beasts.mjs`). A
  beast is a few rounded limbs (`flesh`: `[x0, y0, r0, x1, y1, r1, how far forward]`), so a new one is a line of them, a pose is a number, `cast`
  makes the same beast in stone or bronze, `carved` in painted wood, and `sil` gives its shape for a playbill, a fresco or a name board. Those
  that live are listed by the room (`B.bz`, `live()`) and kept by `src/beastair.js` over the pack `beastair`: the tiger walks, owls and hounds look
  up at him, the python goes the length of her house. What is caged is seen through the gaps of its bars (`B.bc`: `bars()`, or `clipOf()` for an
  arch of net). A beast on his floor always has bars before it, so it is never taken for a foe. Trees stand BEHIND the net (z -70), no branch lies
  level (it reads as a way up) and none crosses a grapple ring (`avoid`). Windows carry the king's beasts (`MARKS` in `menagerie.mjs`), and
  working rooms have an iron `grille` in place of blue glass.
  And the Conservatory, branch `conservatory-remake`, the last of this half (`tools/art/castle/conservatory.mjs`; its plants in `flora.mjs`, its
  iron and gear in `glasswork.mjs`). A glasshouse is `W.glaze(B, [[middle, foot, width, height, how round], ...])`: the plum wall cut away to the
  live night, a margin of coloured panes round it, green bronze bars and a fan of them in its head; the room is in `OPEN` in its area file, its
  rain is `air.rain` with `out`, and nothing dark may be laid behind the glass. Plants are lines of numbers: `blade` and `frond` make the fern, the
  palm, the banana and the agave, `mass` whatever is clipped or let go. The briar (`L.briar`) is one plant through every house: thin it is a red cane,
  past 8 px it is old wood ridged along its length; keep it off floors, hatches and rings, and never let a level length of it look like a ledge.
  What moves is `src/leafair.js` over the pack `leafair` (moonflowers that open to him, flytraps, the beam engine, butterflies, petals, fireflies,
  bees), listed by `live()`. A short cream line on a shelf's outer
  edge is the mason's own: he lifts that edge a step, and lamplit stone is already at its last tone. `edges` here takes it back to one step over
  the stone beside it; the other areas still have a few, 5 to 11 px long. With it the far half was done, and only the Armoury lay between the two.
  And the Armoury, branch `armoury-remake`: with it **every area of the castle is painted** (`tools/art/castle/armoury.mjs`; its arms in
  `armswork.mjs`). Steel in ranks: `W.bay(K, x0, x1, top, foot, kind)` gives a bay of the vault to one kind of arms, with a gap where one was taken and
  not brought back; `W.suit` stands the knights' own figures up empty (a niche's a step darker and `mute`, so a foe reads before it); `W.crate` is
  the rack the living one is built like; `W.manual` paints a drill in red on plaster (the Wall Kick's, over its relic). One wheel of swords in the
  whole area, in the Arms Gallery: elsewhere a captured standard (`taken`) or the clean shape one left (`ghost`). Blue rails up an iron wall mean the
  Wall Kick. The Forge is dead until its scenario is won (`won` on its hearths, `air.cold` for hammer, bellows and ladle in `src/foundryair.js`).
  The light that runs down the blades as he passes, and the two sparks in a visor behind his back, are `src/armsair.js`. Read a room's doors only after `r.at(0, 0)`
  has built it.
- **Untested so far, and to be told to the owner as such:** real frame times on an Xbox and an iPhone.

What the castle is, so the Spire belongs to the same place as the road that leads to it: from the Approach it stands as a square
keep with two great stone horns for a crown, three tall windows that are never dark, and thin blue-grey towers joined by bridges.
The city burns below it and a storm stands over it. The Spire is the top of that.

### If the owner asks where you are

Say plainly what is done, what is not, and what was not checked. Give counts from the game, not from memory.

## 7. The owner's directive, word for word

This governs every area. (The same text is in `docs/ENVIRONMENT_ART_DIRECTIVE.md`.)

### 2D ENVIRONMENTAL ASSET CREATION & ART QUALITY DIRECTIVE

Approach this assignment as a veteran pixel artist, environmental
concept artist, architectural illustrator, and JavaScript technical
artist specializing in exceptionally detailed, atmospheric, premium
2D Metroidvania games.

Your objective is to create stunning, individually recognizable,
professionally illustrated environmental assets that faithfully
maintain the established artistic identity of Vesperwrithe and the
Velscour universe.

Study the existing art reference library, approved artwork, style
guides, environmental art handoffs, rendering techniques, and the
highest-quality assets currently in the repository before beginning.

Use the strongest existing artwork as your minimum quality benchmark.

ARTISTIC DIRECTION

- Preserve the established grimdark, gothic, hand-pixelled aesthetic.
- Maintain consistent pixel density, perspective, proportions,
  outlines, lighting direction, contrast, and palette conventions.
- Favor richly illustrated, atmospheric, structurally believable
  artwork with strong artistic character.
- Combine dramatic silhouettes, intricate craftsmanship, architectural
  depth, weathered materials, and environmental storytelling.
- Create deliberate visual hierarchy using large primary shapes,
  medium structural details, and carefully controlled fine details.
- Give every asset a recognizable identity and artistic purpose.
- Preserve areas of visual rest so intricate details remain readable.
- Avoid generic procedural geometry, simplistic shapes, excessive
  symmetry, flat surfaces, random pixel noise, and repetitive patterns.
- Avoid smooth vector graphics, excessive gradients, artificial blur,
  and rendering techniques that conflict with the game's pixel art.
- Never sacrifice the established art style for increased detail.

SCALE & PROPORTIONS

- Use the main playable character as the definitive physical scale
  and proportion reference for environmental artwork.
- Render representative assets alongside the player at actual gameplay
  resolution during development.
- Ensure doors, windows, staircases, railings, furniture, architectural
  features, and decorative objects have believable relative dimensions.
- Consider how inhabitants would physically interact with structures
  and objects.
- Monumental architecture should feel intentionally enormous while
  retaining appropriately scaled individual construction details.
- Maintain consistent material scale between neighboring assets.
  Bricks, wooden boards, chains, masonry blocks, and decorative elements
  should belong to the same physical world.
- Account for atmospheric perspective and distance when establishing
  the apparent scale of background scenery.
- Preserve consistent pixel density across large and small assets.

JAVASCRIPT PIXEL ART CONSTRUCTION

Treat JavaScript as a precision illustration instrument.

Use the existing artwork generation pipeline to construct deliberately
designed pixel art through combinations of:

- Hand-authored pixel clusters.
- Indexed pixel masks.
- Custom polygon contours.
- Irregular architectural profiles.
- Curved and tapered structural elements.
- Material-specific drawing functions.
- Layered surface treatments.
- Selective directional highlights.
- Contact shadows and ambient occlusion.
- Controlled dithering.
- Deterministic procedural variation.
- Individually authored decorative motifs.
- Carefully placed damage and weathering.

Construct complex assets in deliberate artistic passes.

1. SILHOUETTE
   Establish a distinctive and immediately recognizable outer shape.

2. PRIMARY STRUCTURE
   Construct the underlying physical form, architecture, proportions,
   supporting elements, and major material divisions.

3. SECONDARY FORMS
   Introduce depth through recesses, projections, overlapping surfaces,
   framing, structural transitions, and smaller architectural features.

4. LIGHTING & VOLUME
   Establish directional lighting, shadow masses, turning planes,
   reflected light, and contact shadows.

5. MATERIAL DEFINITION
   Introduce carefully authored surface characteristics that communicate
   the actual material.

6. AGE & ENVIRONMENT
   Add believable wear, damage, staining, vegetation, deterioration,
   and evidence of the surrounding environment.

7. SELECTIVE DETAIL
   Add focal highlights, intricate ornamentation, small imperfections,
   and distinctive storytelling elements.

8. PIXEL CLEANUP
   Eliminate accidental noise, poor contours, awkward intersections,
   excessive banding, and unnecessary isolated pixels.

Primitive geometry may establish the underlying structure. Refine it
until the finished artwork appears individually illustrated.

Never assume that additional mathematical complexity automatically
produces better artwork.

SEAMLESS & REPEATING TEXTURE CREATION

Create genuinely seamless, richly detailed material textures that
remain visually convincing across extensive surfaces.

Every repeating texture must be specifically designed for its intended
tiling directions.

- Ensure mathematically compatible opposite boundaries.
- Continue material shapes, outlines, cracks, grain, shading, and
  structural features naturally across tile boundaries.
- Generate boundary-crossing features using wrapped coordinates or
  equivalent periodic construction techniques.
- Avoid visible edges, artificial dark borders, frames, and isolated
  rectangular patches.
- Maintain consistent lighting and material scale across tile seams.
- Avoid relying on mirroring to disguise poorly constructed edges.
- Avoid recognizable repeating diagonal patterns, evenly spaced
  features, identical cracks, and regularly distributed damage.
- Do not place distinctive focal objects directly into frequently
  repeating base textures.
- Keep repeating materials visually interesting without allowing
  individual motifs to reveal the repetition immediately.

Construct texture variation at THREE distinct scales:

MACRO SCALE
Large differences in structural composition, material condition,
value distribution, geological formation, masonry arrangement, and
environmental exposure.

MESO SCALE
Individual stones, boards, bricks, panels, fractures, seams, grain
formations, and overlapping material structures.

MICRO SCALE
Small chips, highlights, pores, scratches, fine grain, and carefully
authored pixel clusters.

All three scales should work together.

A texture composed entirely of microscopic surface noise will appear
flat and artificial regardless of its complexity.

ANTI-REPETITION TECHNIQUES

Where supported by the existing rendering system, create families
of compatible assets instead of depending on a single repeating tile.

Consider creating:

- Multiple genuinely distinct base texture variants.
- Edge-compatible randomized tiles.
- Wang tiles or equivalent compatible tile systems.
- Larger multi-tile material compositions.
- Horizontal and vertical transition pieces.
- Interior and exterior corner variants.
- Damaged and undamaged sections.
- Recessed and protruding sections.
- Alternate masonry arrangements.
- Partial transparent overlays.
- Material interruption pieces.
- Larger decorative surface features.
- Region-specific weathering overlays.
- Material-to-material transition textures.

Separate frequently repeated foundational material from distinctive
features such as large cracks, carved faces, symbols, missing bricks,
roots, structural damage, and elaborate ornamentation.

Allow these features to appear independently and at irregular
intervals.

Use stable seeded variation and spatially coherent distribution.

Weathering should follow believable environmental conditions.
Moisture collects near foundations, cracks spread from structural
weaknesses, exposed edges erode, and vegetation grows where conditions
support it.

Avoid distributing every type of detail uniformly across a surface.

Simply changing colors, mirroring, rotating, or resizing the same
underlying artwork does not qualify as meaningful variation.

MATERIAL-SPECIFIC ART DIRECTION

STONE & MASONRY

- Construct individual stones with intentional irregularity.
- Vary block dimensions, shape, depth, edge damage, and alignment.
- Create recessed mortar, chipped corners, overlapping planes,
  structural fractures, and selective mineral discoloration.
- Give stonework believable mass and construction logic.
- Distinguish rough fieldstone, polished marble, carved masonry,
  ancient brickwork, and naturally formed rock.

WOOD

- Establish grain direction appropriate to each structural component.
- Include knots, splits, worn fibers, uneven edges, joinery,
  overlapping boards, and selective hardware.
- Vary plank widths and individual board characteristics.
- Preserve believable construction and load-bearing relationships.

METAL

- Establish plate thickness, overlapping construction, recesses,
  rivets, joints, and structural reinforcement.
- Use controlled sharp reflections and dark recessed surfaces.
- Differentiate iron, steel, bronze, copper, brass, and precious metals.
- Place corrosion, tarnish, oxidation, and wear according to exposure.

NATURAL ROCK & EARTH

- Construct overlapping geological formations with recognizable
  fracture directions, strata, shelves, and irregular silhouettes.
- Use large angular planes before introducing smaller surface details.
- Avoid arrangements that resemble piles of identical stones.
- Create believable transitions between exposed rock, soil, roots,
  vegetation, and constructed architecture.

VEGETATION & TREES

- Establish believable branch hierarchies, growth direction,
  tapering trunks, root systems, and overlapping foliage masses.
- Group leaves into intentionally designed clusters.
- Vary silhouette density, age, damage, and species characteristics.
- Avoid repeating identical trees, leaf stamps, and branch structures.
- Distinguish foreground vegetation from distant forest silhouettes.

FABRIC & BANNERS

- Establish suspension points, gravity, fabric weight, folds,
  tension, overlapping layers, and torn edges.
- Design unique heraldry, embroidery, ornamental borders, and
  decorative patterns appropriate to the location.
- Maintain readability at gameplay resolution.

GLASS & WINDOWS

- Construct believable frames, recesses, mullions, tracery,
  individual panes, and supporting architecture.
- Use restrained transmitted light and colored reflections.
- Create distinctive stained-glass illustrations and motifs where
  appropriate to the established lore.

ORGANIC & SUPERNATURAL MATERIALS

- Establish recognizable growth patterns and anatomical structures.
- Use controlled asymmetry, internal layering, surface tension,
  unnatural formations, and carefully restrained emissive accents.
- Give supernatural materials their own consistent visual language.
- Avoid relying exclusively on glow effects to communicate magic.

PARALLAX BACKGROUND CREATION

Design parallax backgrounds as expansive, deliberately illustrated
panoramic environments with convincing depth and atmospheric scale.

Plan each background as a cohesive composition before separating it
into independently scrolling layers.

Every layer should contribute unique visual information.

Consider the following depth structure where appropriate:

LAYER 1 — DISTANT SKY & ATMOSPHERE

- Expansive skies, distant atmospheric color, cloud masses,
  celestial features, storms, and subtle environmental illumination.
- Slow or stationary movement.
- Broad, carefully controlled value transitions.

LAYER 2 — EXTREME DISTANCE

- Distant mountain ranges, immense castle silhouettes, remote cities,
  colossal structures, and geological formations.
- Simplified detail with atmospheric color compression.
- Strong recognizable silhouettes and monumental scale.

LAYER 3 — DISTANT ARCHITECTURE & TERRAIN

- Towers, rooftops, distant forests, bridges, cliffs, ruined buildings,
  and recognizable architectural landmarks.
- Increased structural definition and overlapping depth.

LAYER 4 — MIDDLE DISTANCE

- Detailed neighboring buildings, courtyards, galleries, trees,
  machinery, ruins, windows, and structural features.
- More pronounced material definition and dimensional lighting.

LAYER 5 — NEAR BACKGROUND

- Detailed walls, architectural recesses, interior structures,
  hanging decorations, vegetation, supporting beams, and scenery
  directly behind the gameplay plane.
- Maintain sufficient contrast separation from interactive elements.

LAYER 6 — FOREGROUND FRAMING

- Selective near-camera pillars, roots, arches, chains, foliage,
  silhouettes, and architectural framing.
- Preserve visibility of the player, enemies, hazards, and traversal
  surfaces throughout camera movement.

Adapt the layer count and content to the actual location and engine.

PARALLAX QUALITY REQUIREMENTS

- Give each layer a distinct silhouette, visual density, contrast,
  apparent distance, color treatment, and scrolling behavior.
- Establish consistent perspective and architectural relationships
  between all layers.
- Use atmospheric perspective to communicate enormous distances.
- Avoid stacking recolored copies of the same background.
- Avoid endless rows of identical towers, trees, windows, or columns.
- Create meaningful changes in skyline height, negative space,
  composition, depth, and architectural density.
- Construct distant areas with implied streets, courtyards, entrances,
  connecting structures, and believable geographical relationships.
- Maintain interesting compositions throughout the entire scrolling
  range.
- Create extended panoramic artwork or compatible large background
  sections when a short repeating strip would be obvious.
- Use independently placed landmark assets to interrupt repetition.
- Ensure repeating background layers join seamlessly wherever required.
- Account for horizontal and vertical camera movement, extreme camera
  positions, supported aspect ratios, and parallax displacement.
- Prevent exposed canvas boundaries, empty gaps, disconnected
  architecture, visible looping seams, and pixel shimmer.

Backgrounds should suggest an enormous living world extending far
beyond the playable environment.

SCENERY & ARCHITECTURAL ASSETS

Create complete, individually illustrated scenery pieces that level
designers can place directly into environments.

Depending on the assignment, these may include:

- Complete buildings and architectural facades.
- Towers, spires, turrets, and rooftops.
- Grand arches and elaborate entrances.
- Buttresses, pillars, and structural supports.
- Balconies, galleries, bridges, and elevated walkways.
- Staircases and connecting structures.
- Statues, monuments, fountains, and memorials.
- Altars, shrines, tombs, and sarcophagi.
- Furniture, machinery, shelving, and workstations.
- Trees, root systems, vegetation, and rock formations.
- Ruins, collapsed architecture, rubble, and damaged structures.
- Wall hangings, paintings, banners, chains, and lighting fixtures.

For every scenery asset:

- Establish a distinctive silhouette and clear physical purpose.
- Construct the complete object with believable thickness and depth.
- Include supporting structures, attachment points, foundations,
  joints, transitions, and finishing details.
- Maintain the established side-view perspective.
- Provide clean transparent boundaries where appropriate.
- Preserve complete silhouettes without accidental cropping.
- Establish consistent placement origins and ground alignment.
- Ensure the object can be placed naturally within the environment.
- Create meaningful structural differences between variants.
- Avoid producing collections of nearly identical props.

For major architectural pieces, approach each asset as an individual
environmental illustration.

Include carefully constructed rooflines, recessed openings, projecting
ledges, ornamental framing, overlapping masonry, depth transitions,
and region-specific architectural features.

PLATFORMS & TERRAIN ASSETS

- Construct platforms as complete physical structures.
- Clearly define the walkable surface, front face, structural body,
  underside, ends, and supporting elements.
- Create visually compatible left ends, center sections, right ends,
  corners, transitions, and complete standalone platform variations.
- Ensure extendable platform sections connect seamlessly.
- Design short, medium, and long structures with appropriate
  architectural differences.
- Integrate brackets, corbels, roots, hanging chains, wooden supports,
  masonry reinforcement, or geological formations where appropriate.
- Preserve precise alignment between visible walking surfaces and
  the intended collision plane.
- Give platforms unmistakable gameplay readability.
- Keep decorative protrusions from creating misleading walkable edges.
- Avoid platforms that resemble thin rectangular texture strips.
- Ensure visual variety remains convincing when multiple platforms
  appear together in the same room.

AREA-SPECIFIC ARTISTIC IDENTITY

Before creating an area's assets, establish a concise artistic
vocabulary for that location.

Determine its:

- Dominant architectural style.
- Historical purpose and inhabitants.
- Primary and secondary construction materials.
- Characteristic silhouettes.
- Color palette and lighting temperature.
- Decorative motifs and symbolism.
- Environmental conditions.
- State of preservation or deterioration.
- Distinctive atmospheric elements.
- Relationship to surrounding areas and established lore.

Use these characteristics consistently throughout its asset library.

Every area should possess an immediately recognizable identity while
remaining visually cohesive with the rest of the game.

Avoid recycling the same underlying architectural designs across
different areas with simple palette changes.

LIGHTING, SHADING & ATMOSPHERE

- Study and preserve the game's established lighting conventions.
- Create convincing dimensionality through deliberate light and
  shadow placement.
- Use contact shadows beneath overhangs, inside recesses, around
  structural intersections, and between overlapping materials.
- Apply selective rim lighting and reflected color where appropriate.
- Preserve rich dark values without losing structural readability.
- Reserve the brightest highlights for meaningful focal features.
- Maintain a clear distinction between background and gameplay art.
- Use controlled hue shifting between illuminated and shadowed planes.
- Keep environmentally specific lighting compatible with surrounding
  assets.
- Avoid baking large localized lighting effects into frequently
  repeating textures.
- Separate optional illumination overlays from reusable base artwork
  where supported by the existing pipeline.

ENVIRONMENTAL ANIMATION

Where appropriate and supported, create subtle animated asset elements
that make the environment feel alive.

Consider:

- Wind-driven banners and hanging cloth.
- Individual foliage and branch movement.
- Flickering lanterns and firelight.
- Drifting atmospheric layers.
- Waterfalls, flowing water, and surface ripples.
- Dripping moisture.
- Embers, dust, ash, and falling leaves.
- Hanging chains and suspended objects.
- Distant environmental activity.
- Mechanical movement and rotating machinery.
- Subtle supernatural material movement.

Use believable pivots, deformation, overlapping motion, varied timing,
and independent phase offsets.

Avoid synchronized movement and repetitive mechanical oscillation.
Preserve the stability of surrounding static pixel artwork.

VISUAL VALIDATION

ALWAYS render and visually inspect actual generated artwork.

Never evaluate artistic quality exclusively from JavaScript source
code, successful generation, or technical asset dimensions.

Perform the following visual checks where applicable:

1. INDIVIDUAL ASSET REVIEW
   Inspect each asset at native resolution and approximately 4x
   nearest-neighbor magnification.

2. TEXTURE REPETITION REVIEW
   Render every seamless texture in at least a 5x5 repeating grid.
   Inspect for seams, visible periodic patterns, repeated damage,
   unintended stripes, and obvious tile boundaries.

3. MATERIAL COMBINATION REVIEW
   Render compatible variants, transitions, corners, and overlays
   together to verify visual continuity.

4. PARALLAX REVIEW
   Render all background layers together and inspect actual scrolling
   across representative camera positions and supported directions.

5. SCALE REVIEW
   Render representative assets beside the main playable character
   at identical gameplay scale.

6. ENVIRONMENTAL COMPOSITION REVIEW
   Assemble representative test scenes using completed assets.
   Verify that the collection creates visually convincing,
   richly detailed environments without obvious repetition.

7. SILHOUETTE & VALUE REVIEW
   Inspect silhouettes and grayscale compositions to identify weak
   forms, excessive visual noise, and insufficient depth separation.

8. COMPARISON REVIEW
   When improving existing artwork, provide matched original and
   revised comparisons using identical scale and lighting.

MANDATORY TWO-CRITIC REVIEW

Use TWO independent specialist critics working concurrently.

CRITIC 1 — SENIOR PIXEL ART & ENVIRONMENTAL ART DIRECTOR

Evaluate:

- Artistic craftsmanship.
- Pixel placement and cluster quality.
- Architectural believability.
- Silhouette strength.
- Material definition.
- Shading and dimensionality.
- Scale and proportions.
- Originality and environmental storytelling.
- Palette discipline.
- Consistency with the established game artwork.
- Overall professional visual quality.

Identify anything that looks cheaply generated, overly geometric,
generic, unfinished, visually noisy, flat, or insufficiently detailed.

CRITIC 2 — SENIOR ENVIRONMENTAL TECHNICAL ARTIST

Evaluate:

- Texture seamlessness.
- Visible repetition across large surfaces.
- Material transition compatibility.
- Independent asset usability.
- Parallax depth and scrolling continuity.
- Layer separation.
- Perspective consistency.
- Placement origins and attachment points.
- Platform readability.
- Character and environmental scale relationships.
- Animation stability.
- Runtime rendering efficiency.

Identify anything that exposes the underlying generation process,
breaks visual continuity, creates obvious repetition, or reduces
the believability of the completed environment.

Both critics must inspect actual rendered artwork.

Require specific, actionable feedback identifying visible problems
and practical artistic corrections.

Implement the feedback and repeat until both critics approve or
three review rounds have been completed.

Stop reviewing approved artwork. Re-review only affected assets and
their relevant combinations.

Report any remaining deficiencies honestly.

COMPUTE & PERFORMANCE EFFICIENCY

- Cache style references, palette measurements, original renders,
  asset dimensions, and reusable artistic decisions.
- Inspect representative thumbnails before requesting detailed crops.
- Use compact contact sheets for visual reviews.
- Develop a representative set of assets first to establish the
  artistic standard before expanding a large collection.
- Reuse proven construction techniques while preserving individual
  artistic identity.
- Generate only affected assets during revisions.
- Run critics concurrently and avoid redundant reviews.
- Use deterministic seeded generation to preserve visual stability.
- Pre-render complex static artwork during asset generation.
- Preserve existing atlas conventions, transparency requirements,
  rendering compatibility, and mobile performance.
- Avoid expensive per-frame procedural artwork generation.
- Avoid excessive texture memory consumption and unnecessary atlas
  expansion.
- Spend compute on visible artistic improvements.
- Avoid unrelated infrastructure, excessive documentation, and
  unnecessary modifications outside the requested assignment.

FINAL QUALITY STANDARD

The finished assets should possess the craftsmanship, richness,
atmosphere, and visual sophistication of a premium, meticulously
hand-illustrated gothic Metroidvania.

Every individual object should withstand close inspection.

Every repeating texture should remain convincing across a large wall.

Every parallax background should create a breathtaking sense of depth.

Every architectural structure should feel physically believable.

Every environment should possess a memorable artistic identity.

The underlying JavaScript generation techniques should be virtually
invisible to the player.

A player looking at the finished environment should believe that
professional pixel artists spent considerable time individually
illustrating its architecture, materials, scenery, and atmosphere.

Make the artwork exceptional, distinctive, intricate, atmospheric,
and unmistakably part of the Velscour universe.

## 8. The kit

The scripts the finished areas were checked with. Run them from the root of your checkout. Those that open a browser need
Playwright: set `NODE_PATH` to the `node_modules` folder that holds it (`npm root -g` prints it). The Python ones need Pillow.
To lift them all out of this file into a folder outside the repository:

```bash
python -c "import re,sys,pathlib; t=open('docs/CASTLE_ART_HANDOFF.md',encoding='utf8').read(); o=pathlib.Path(sys.argv[1]); o.mkdir(parents=True,exist_ok=True); [(o/n).write_text(b,encoding='utf8',newline='') for n,b in re.findall(r'<!-- kit: (\S+) -->\n~~~\w*\n(.*?)~~~\n',t,re.S)]" <folder>
```


**film.mjs**: `node film.mjs <out dir> <port> "<room>@<col>,<row>;<col>,<row>" ...`: 1280 x 720 films of the game (each room pixel doubled), foes and HUD out of the way. Column and row are tiles, the row being the floor he stands on.

<!-- kit: film.mjs -->
~~~mjs
// film.mjs <outdir> <port> <spec...>  spec: room@x[,y][:w x h]  -> game view PNG with foes gone and no HUD
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const req = createRequire(process.env.NODE_PATH.replace(/[\/]*$/, '/')), { chromium } = req('playwright');
const [out, port, ...specs] = process.argv.slice(2); mkdirSync(out, { recursive: true });
const by = {}; for (const s of specs) { const [room, xs] = s.split('@'); (by[room] ||= []).push(...xs.split(';')); }
const b = await chromium.launch({ args: ['--no-sandbox', '--mute-audio'] });
const rooms = Object.keys(by); let i = 0;
const work = async () => { while (i < rooms.length) { const room = rooms[i++];
  const page = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = [];
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); }); page.on('pageerror', (e) => errs.push(String(e))); page.on('response', (r) => { if (r.status() >= 400 && !/favicon/.test(r.url())) errs.push(r.status() + ' ' + r.url()); });
  await page.goto(`http://127.0.0.1:${port}/index.html?play=new&abil=all&room=${room}`); await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 30000 });
  await page.evaluate(() => window.__game.stop());
  for (let k = 0; k < 30; k++) { await page.evaluate(() => window.__game.step(3)); await page.waitForTimeout(70); }
  for (const xs of by[room]) { const [x, y] = xs.split(',').map(Number);
    await page.evaluate(async ([x, y]) => { const { G, step } = window.__game, r = G.room, T = 16; let ty = y;
      if (!Number.isFinite(ty)) ty = r.surf ? r.surf[x] - (r.slope?.[x] ? 1 : 0) : 20;
      const p = G.player; p.x = x * T + 8; p.y = ty * T; p.vx = p.vy = 0; p.invuln = 9999; p.hp = p.maxhp || p.hp;
      const clr = () => { for (const k of ['foes', 'enemies', 'slots', 'shots', 'waves']) if (Array.isArray(G[k])) G[k].length = 0; if (G.scen) G.scen = null; G.msg = null; G.banner = null; };
      clr(); step(1); clr();
      for (let i = 0; i < 40; i++) { clr(); step(1); } clr(); step(1);
      document.getElementById('view').style.visibility = 'hidden';
    }, [x, y]);
    await page.screenshot({ path: `${out}/${room}_${String(x).padStart(3, '0')}${Number.isFinite(y) ? '_' + y : ''}.png` });
  }
  console.log(room, errs.length ? 'ERRORS ' + errs.slice(0, 4).join(' | ') : 'ok'); await page.close(); } };
await Promise.all([work(), work(), work(), work()]); await b.close();
~~~


**crop.py**: `python crop.py out.png pic.png:x0,y0,x1,y1[*zoom] ... + ...`: crops side by side, `+` starts a new row.

<!-- kit: crop.py -->
~~~py
# crop.py out.png pic:x0,y0,x1,y1[*k] ...  : crops stacked left to right in rows (| starts a new row)
import sys
from PIL import Image
rows=[[]]
for a in sys.argv[2:]:
    if a=='+': rows.append([]); continue
    p,b=a.rsplit(':',1); k=1
    if '*' in b: b,k=b.split('*'); k=int(k)
    im=Image.open(p if p.endswith('.png') else sys.path[0]+'/'+p+'.png').convert('RGBA'); bg=Image.new('RGBA',im.size,(40,30,60,255)); bg.alpha_composite(im); im=bg.crop(tuple(int(v) for v in b.split(',')))
    if k>1: im=im.resize((im.width*k,im.height*k),Image.NEAREST)
    rows[-1].append(im)
W=max(sum(i.width+6 for i in r) for r in rows if r); H=sum(max(i.height for i in r)+6 for r in rows if r)
o=Image.new('RGB',(W,H),(0,0,0)); y=0
for r in rows:
    if not r: continue
    x=0
    for i in r: o.paste(i.convert('RGB'),(x,y)); x+=i.width+6
    y+=max(i.height for i in r)+6
o.save(sys.argv[1]); print(o.size)
~~~


**contact.py**: `python contact.py out.png <columns> film.png ...`: films at the room's own pixels on one sheet, for a first look only.

<!-- kit: contact.py -->
~~~py
# contact.py out.png cols film... : films at half (their own room pixels), side by side
import sys
from PIL import Image
o,c=sys.argv[1],int(sys.argv[2]); L=[Image.open(p).convert('RGB') for p in sys.argv[3:]]; L=[i.resize((i.width//2,i.height//2),0) for i in L]
w,h=L[0].size; r=-(-len(L)//c); I=Image.new('RGB',(c*(w+4),r*(h+4)))
for n,i in enumerate(L): I.paste(i,((n%c)*(w+4),(n//c)*(h+4)))
I.save(o)
~~~


**ba2.py**: `python ba2.py out.png before.png after.png ...`: before over after, exact pixels. Windows (it uses Arial).

<!-- kit: ba2.py -->
~~~py
# ba2.py out.png before.png after.png [before after ...]  exact pixels
import sys
from PIL import Image, ImageDraw, ImageFont
out=sys.argv[1]; q=sys.argv[2:]; w,h,L=1280,720,24; S=Image.new('RGB',(w,(h+L)*len(q)),(16,14,24)); d=ImageDraw.Draw(S); f=ImageFont.truetype('arialbd.ttf',16)
for k,n in enumerate(q):
    im=Image.open(n).convert('RGB'); assert im.size==(w,h),n; y=k*(h+L); d.text((8,y+3),'AFTER' if k%2 else 'BEFORE',fill=(220,210,190),font=f); S.paste(im,(0,y+L))
S.save(out)
~~~


**sky1.mjs**: `node sky1.mjs <name>`: bakes one sky strip listed in `SKIES` (`tools/art/phobos/skyline.mjs`) and its line in `assets/art.json`.

<!-- kit: sky1.mjs -->
~~~mjs
// bakes one sky strip of the city alone: node sky1.mjs <name>
import { pathToFileURL } from 'node:url'; import fs from 'node:fs'; const R = pathToFileURL(process.cwd() + '/').href, n = process.argv[2]; const { SKIES } = await import(R + 'tools/art/phobos/skyline.mjs'); const I = SKIES[n](); I.save(`assets/sky/${n}.png`); const f = 'assets/art.json', raw = fs.readFileSync(f, 'utf8'), J = JSON.parse(raw), S = {}; for (const [k, v] of Object.entries(J.sky)) { S[k] = v; if (k === 'ph_graves') S[n] = { src: `sky/${n}.png`, w: I.w, h: I.h, lazy: true }; } J.sky = S; fs.writeFileSync(f, JSON.stringify(J) + (raw.endsWith('\n') ? '\n' : '')); console.log(n, I.w, I.h, raw.length, JSON.stringify(J).length);
~~~


**through.mjs**: `node through.mjs <port> <area>`: walks every through-stair of an area up and down with the arrow keys alone.

<!-- kit: through.mjs -->
~~~mjs
// through.mjs <port> <area>: every hatch of the area with a stair through it, walked up from the foot of its flight and down
// again with the arrow keys alone (no jump); prints each that does not end in the right room
import { createRequire } from 'node:module'; const { chromium } = createRequire(process.env.NODE_PATH.replace(/[\/]*$/, '/'))('playwright'); const [port, area] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--no-sandbox', '--mute-audio'] }), open = async (room = area + '_1') => { const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); await p.goto(`http://127.0.0.1:${port}/index.html?play=new&abil=all&room=${room}`); await p.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 30000 }); await p.evaluate(() => window.__game.stop()); return p; };
const p0 = await open(), jobs = await p0.evaluate(async (area) => { const { ROOMS } = await import('./src/rooms.js'), { THROUGH } = await import('./src/stairplans.js'), out = []; for (const r of Object.values(ROOMS)) { if (r.area !== area) continue; r.at(0, 0); const W = r.w; for (const [hx, top] of [...new Set(r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx + '|' + l.to))].map((s) => s.split('|'))) { const x0 = +hx; let f = null; for (let x = x0 - 2; x < x0 + 9; x++) for (const [t, d] of [[3, 1], [4, -1]]) if (r.g[x] === t || r.g[W + x] === t) { let y = r.g[x] === t ? 0 : 1, X = x; while (y + 1 < r.h && r.g[(y + 1) * W + X - d] === t) { y++; X -= d; } f = { x: X, y, d }; } out.push({ room: r.id, top, x0, f }); } } return out; }, area);
const G1 = (q) => q.map((j) => j), run = async (p, j) => { if (!j.f) return `${j.room} -> ${j.top}: no flight`; const r = await p.evaluate(async (j) => { const { G, step } = window.__game, K = (k, on) => dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code: k, key: k })), clr = () => { for (const k of ['foes', 'enemies', 'slots', 'shots', 'waves']) if (Array.isArray(G[k])) G[k].length = 0; if (G.scen) G.scen = null; G.player.invuln = 9999; }; const tick = async (n, k, until) => { let i = 0; for (; i < n; i++) { clr(); step(1); if (i % 30 === 29) await new Promise((r) => setTimeout(r, 4)); if (until && until()) break; } return i; };
    await tick(30); const P = G.player, up = j.f.d > 0 ? 'ArrowRight' : 'ArrowLeft', dn = j.f.d > 0 ? 'ArrowLeft' : 'ArrowRight'; P.x = (j.f.x - j.f.d) * 16 + 8 - j.f.d * 8; P.y = (j.f.y + 1) * 16; P.vx = P.vy = 0; await tick(20); K(up, 1); K('ArrowUp', 1); await tick(420, 0, () => G.roomId === j.top); const u = [G.roomId, Math.round(P.x / 16), Math.round(P.y / 16)]; K('ArrowUp', 0); await tick(26); K(up, 0); await tick(24); const on = [G.roomId, Math.round(P.x / 16), Math.round(P.y / 16)]; const hx = u[1] + j.f.d * (u[2] - on[2]) + (j.f.d < 0 ? 1 : 0); K(dn, 1); await tick(200, 0, () => Math.abs(P.x / 16 - hx) < 1.6 || (P.x / 16 - hx) * j.f.d < 0); K('ArrowDown', 1); await tick(420, 0, () => G.roomId === j.room); const d = [G.roomId, Math.round(P.x / 16), Math.round(P.y / 16)]; K(dn, 0); K('ArrowDown', 0); await tick(20); return { u, on, d }; }, j); const ok = r.u[0] === j.top && r.d[0] === j.room; return `${ok ? 'ok ' : 'NOT'} ${j.room} (${j.x0}, ${j.f.d > 0 ? 'east' : 'west'}) -> ${j.top}: ${JSON.stringify(r)}`; };
let i = 0; const work = async () => { while (i < jobs.length) { const j = jobs[i++]; if (!j.f) { console.log(`${j.room} -> ${j.top}: no flight (a trap)`); continue; } const p = await open(j.room); try { console.log(await run(p, j)); await p.close(); } catch (e) { console.log('ERR', j.room, String(e).slice(0, 200)); } } }; await p0.close(); await Promise.all([work(), work(), work()]); await b.close();
~~~


**heads.mjs**: `node heads.mjs <port> <area>_`: the heads of the flights, walked across and down. (`dukesrow_b (35,23)` is a false alarm.)

<!-- kit: heads.mjs -->
~~~mjs
// heads.mjs <port> <room id prefix ...>: every stair head flush in a floor that runs both ways, walked across east and west with
// the arrows alone (he must stay on the floor), then gone down with DOWN held (he must get down it)
import { createRequire } from 'node:module'; const { chromium } = createRequire(process.env.NODE_PATH.replace(/[\/]*$/, '/'))('playwright'); const [port, ...pre] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--no-sandbox', '--mute-audio'] }), open = async (room) => { const p = await b.newPage({ viewport: { width: 640, height: 360 } }); await p.goto(`http://127.0.0.1:${port}/index.html?play=new&abil=all&room=${room}`); await p.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 30000 }); await p.evaluate(() => window.__game.stop()); return p; };
const p0 = await open('barbican_1'), jobs = await p0.evaluate(async (pre) => { const { ROOMS, deckHead } = await import('./src/rooms.js'), out = []; for (const r of Object.values(ROOMS)) { if (!pre.some((q) => r.id.startsWith(q))) continue; r.at(0, 0); for (let y = 0; y < r.h; y++) for (let x = 0; x < r.w; x++) { const t = r.at(x, y); if ((t === 3 || t === 4) && deckHead(r, x, y)) out.push({ room: r.id, x, y, d: t === 3 ? 1 : -1 }); } } return out; }, pre);
const run = (p, j) => p.evaluate(async (j) => { const { G, step } = window.__game, K = (k, on) => dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code: k, key: k })), clr = () => { for (const k of ['foes', 'enemies', 'slots', 'shots', 'waves']) if (Array.isArray(G[k])) G[k].length = 0; if (G.scen) G.scen = null; G.player.invuln = 9999; }, tick = async (n, until) => { for (let i = 0; i < n; i++) { clr(); step(1); if (i % 30 === 29) await new Promise((r) => setTimeout(r, 4)); if (until && until()) return i; } return n; };
  await tick(20); const P = G.player, put = async (tx) => { P.x = tx * 16 + 8; P.y = j.y * 16; P.vx = P.vy = 0; await tick(12); }, W = {}; const room = (k) => { for (let n = 1; n < 5; n++) { const t = G.room.at(j.x + k * n, j.y); if (!(t === 1 || t === 2 || t === 5) || G.room.at(j.x + k * n, j.y - 1) === 1 || G.room.at(j.x + k * n, j.y - 2) === 1 || G.room.at(j.x + k * n, j.y - 3) === 1) return n - 1; } return 4; };
  const e = room(1), w = room(-1); for (const [n, a, z, k] of [['E', -w, e, 'ArrowRight'], ['W', e, -w, 'ArrowLeft']]) { await put(j.x + a); K(k, 1); await tick(120, () => (P.x / 16 - 0.5 - j.x - z) * Math.sign(z - a) >= 0 || P.y > j.y * 16 + 12); K(k, 0); W[n] = Math.round(P.y - j.y * 16); }
  await put(j.x + (j.d > 0 ? Math.min(1, e) : -Math.min(1, w))); K('ArrowDown', 1); await tick(200, () => P.y > j.y * 16 + 40 || G.roomId !== j.room); K('ArrowDown', 0); W.down = G.roomId !== j.room ? G.roomId : Math.round(P.y - j.y * 16); return W; }, j);
let i = 0, bad = 0; await p0.close(); await Promise.all([0, 1, 2].map(async () => { let p = null; while (i < jobs.length) { const j = jobs[i++]; try { p = await open(j.room); const r = await run(p, j), ok = Math.abs(r.E) < 3 && Math.abs(r.W) < 3 && (typeof r.down === 'string' || r.down > 20); if (!ok) bad++; console.log(ok ? 'ok ' : 'NOT', j.room, `(${j.x},${j.y})`, j.d > 0 ? 'up east' : 'up west', JSON.stringify(r)); await p.close(); } catch (e) { bad++; console.log('ERR', j.room, String(e).slice(0, 200)); } } })); console.log(`${jobs.length} heads, ${bad} bad`); await b.close();
~~~


**kinds.mjs**: `node kinds.mjs`: fonts, wayrings and relics that a relaid room has lost.

<!-- kit: kinds.mjs -->
~~~mjs
// every room that should hold a save, a warp or a relic and does not
import { pathToFileURL } from 'node:url'; const b = pathToFileURL(process.cwd() + '/src/').href; const { ROOMS } = await import(b + 'rooms.js'); await import(b + 'castle.js'); await import(b + 'phobos.js');
let n = 0, bad = 0; for (const r of Object.values(ROOMS)) { if (!['save', 'warp', 'relic'].includes(r.kind)) continue; n++; r.at(0, 0); if (!r.ents.some((e) => e.type === r.kind || (r.kind === 'save' && /save|font/.test(e.type)) || (r.kind === 'warp' && /warp|ring/.test(e.type)))) { bad++; console.log('MISSING', r.id, r.kind, r.ents.map((e) => e.type).join(' ')); } } console.log(n, 'rooms,', bad, 'missing'); process.exit(0);
~~~


**miss.py**: `python miss.py`: pictures the game names that git does not hold.

<!-- kit: miss.py -->
~~~py
# every picture whole.json and art.json name that git does not track
import json,subprocess,re
T=set(subprocess.run(['git','ls-files','assets'],capture_output=True,text=True).stdout.split('\n')); n=0
for f in ('assets/whole.json','assets/art.json'):
    for s in set(re.findall(r'"([\w/\-]+\.png)"',open(f,encoding='utf8').read())):
        if 'assets/'+s not in T: print(f,s); n+=1
print(n,'missing')
~~~


**mj.mjs**: `node mj.mjs base.json ours.json theirs.json out.json`: merges `assets/art.json` by keys. Get the three with `git show :1:assets/art.json > base.json`, `:2:` ours, `:3:` theirs.

<!-- kit: mj.mjs -->
~~~mjs
// three-way merge of art.json by keys: node mj.mjs base ours theirs out
import fs from 'node:fs'; const [b, o, t, out] = process.argv.slice(2); const J = (f) => JSON.parse(fs.readFileSync(f, 'utf8')); const eq = (a, c) => JSON.stringify(a) === JSON.stringify(c), ob = (x) => x && typeof x === 'object' && !Array.isArray(x); const log = [];
function m(B, O, T, p) { if (eq(O, T) || eq(B, O)) return T; if (eq(B, T)) { log.push('ours ' + p); return O; } if (ob(O) && ob(T)) { const R = {}; for (const k of new Set([...Object.keys(T), ...Object.keys(O)])) { const v = m(B?.[k], O[k], T[k], p + '/' + k); if (v !== undefined) R[k] = v; } return R; } log.push('BOTH ' + p); return T; }
const raw = fs.readFileSync(t, 'utf8'), R = m(J(b), J(o), J(t), ''); console.log(log.slice(0, 20).join('\n'), log.length); if (JSON.stringify(J(t)) !== raw.trimEnd()) console.log('format differs'); fs.writeFileSync(out, JSON.stringify(R) + (raw.endsWith('\n') ? '\n' : ''));
~~~


**checks.sh**: `bash checks.sh <area> "new&abil=all&room=<id>" "new&abil=all&room=<id>"`: the quick checks, side by side. Set `KIT` to the folder of these scripts and `PORT` to your server.

<!-- kit: checks.sh -->
~~~sh
# checks.sh <area> <view room> <phone room>: every quick check of a district, in parts run side by side; prints each one's exit code and what it says last
A=$1; O="$KIT/chk"; rm -rf "$O"; mkdir -p "$O"
c() { local f=$1; shift; "$@" > $O/$f 2>&1; echo $? > $O/$f.code; }
( c doors node tools/check_doors.mjs; c scen node tools/check_scen.mjs; c vigil node tools/check_vigil.mjs ) &
( c phobos node tools/check_phobos.mjs; c castle node tools/check_castle.mjs; c stairs node tools/bake_stairs.mjs; c kinds node "$KIT/kinds.mjs" ) &
( c hung node tools/check_hung.mjs $A; c lore node tools/test_lore.mjs; c flags node tools/check_flags.mjs; c heads node "$KIT/heads.mjs" $PORT ${A}_ ) &
( c rooms node tools/check_rooms.mjs $A ) &
( c shot1 node tools/shot.mjs "play=$2" $O/v "wait:120 shot" 1280 720; c shot2 node tools/shot.mjs "play=$3&touch=1" $O/p "wait:120 shot" 844 390 ) &
wait; for f in doors scen vigil phobos castle stairs kinds hung lore flags heads rooms shot1 shot2; do echo "== $f [exit $(cat $O/$f.code)]: $(tail -2 $O/$f | tr '\n' ' ' | cut -c1-220)"; grep -iE "without the|cannot reach|out of reach|MISSING ${A}_|no way|FAIL" $O/$f | head -5 | sed 's/^/     !! /'; done; python "$KIT/miss.py"
~~~
