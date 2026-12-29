# Vesperwrithe — notes for Claude

A 2D pixel-art action RPG in plain browser JavaScript (ES modules, no build step, no dependencies). The one vendored
library is three.js (`src/vendor/three.min.js`, loaded on demand), used only to turn the doors on their hinges (`src/doors.js`).
The game must keep running on phones (iPhone Safari is the strictest) and with Bluetooth controllers.

- **Art is baked, never hand-edited.** Change the painters in `tools/art/` and run `node tools/bake.mjs`;
  commit the regenerated `assets/`. Follow `docs/ART_BIBLE.md` (master ramps only, one light, no rotated or
  scaled bitmaps, no single-pixel noise).
- For enemy art read [the Gallowswood handoff](docs/ENEMY_ART_HANDOFF.md) before editing a shared painter.
  Compare the baked atlases with `node tools/check_enemy_art.mjs <base-revision> <kind> ...` before review
  (`<kind>.<clip>` for one clip, `shot:<name>` for a missile in an atlas's `shots` table;
  `tools/check_enemy_art_added.mjs` when kinds gain clips: every old clip must stay pixel-identical).
- **The knights** (all thirty-five that are not lords) are painted by `tools/art/foes/panoply/`, on bones of their own: solid
  forms on the hero's depth-buffered rasteriser, arms in 3D, plumes, capes, tabards, banners and chains simulated through
  each clip, and smears and hurt boxes swept from the weapon's own path. The older `_<knight>.mjs` painters and the plate rig's
  sets in the handoff are history for them. A clip is keyed in a man's pixels (a standing hip is 34) and grown by the suit's
  `k`; `rig.mjs` keeps weapons out of the floor, the off hand on the haft and flat feet still. Look with
  `node tools/panoply_sheets.mjs line|clips <out.png> <kind> ...` (no bake needed); `node tools/check_panoply.mjs` must report
  0 faults. How to build anything that belongs in this world is `docs/VESPERWRITHE_DIRECTIVE.md`.
- **Every person's face is built the way Straker's is** (the owner's order, given three times; a new character is not done without it): brow, eye, nose, mouth and
  jaw in his columns, laid out with `visage()` (`tools/art/foes/redo/_visage.mjs`, foes) or `HEADS` (`tools/art/folk/heads.mjs`, townsfolk and castle folk), never
  drawn from nothing; what makes somebody himself is what is ON the skull. The rule whole is "Faces" in `docs/ART_BIBLE.md`. Put the head beside his at 6x before it is
  baked, and tell the critics to hold it to that; `node tools/check_faces.mjs` must report 0 faults (a new kind goes in one of its three lists: a face, a covered face, or none to build).
- The hero's animations can be re-keyed by hand in the animator (`tools/animator/`, see `docs/ANIMATOR.md`). A `.json`
  with `"format": "vesperwrithe-hero-anim"` is a save from it: apply it with `node tools/anim_import.mjs <file>`, then
  bake, test and commit `tools/art/hero_poses.mjs` with `assets/`.
- Any room can be edited by hand in the room editor (`edit/`, online at https://agilancer.github.io/vesperwrithe/edit/, see
  `docs/ROOM_EDITOR.md`), on its keys 1, 2, 3 (never `/` or `'`): what stands in it (library pieces from any area, its set
  pieces, furnishings and the area's props, the foes' places and the seed's, chests and other things, the landmark plate's standards, windows, niche and
  pillars, the ways through: barriers,
  rings, a floor that gives way, a cracked floor, water and lava), its collision (ledge kinds, stair stuff, whole flights, barriers: unseen walls painted anywhere), and
  its background (wall regions, bands, the layers behind, fog, skin, plate). Its Publish button, or `node tools/room_import.mjs <file>` for a saved .json, writes
  into `src/roomedits.js`, which is laid over each room after its code builds it. Never edit that file by hand, and
  remember an edited room's lists, grid and look come from there, not from its area file. `node tools/check_rooms.mjs`
  opens every room in the game and the editor and must report every room clean (it also holds every foe a room's design
  stands out of a doorway's safe pocket: 150 px along the floor from a door in an end wall).
- **Memory is short and pictures get refused** (`docs/MEMORY.md`: the rules, do not take them out). The owner plays on an
  Xbox in the Edge app, where an app gets 1 GB, the browser included. Ask for every picture through `askPic` (`src/assets.js`), paint rooms
  through `paintRoom`, and give any new cache of pictures, canvases or sound a bound and a place in `enterRoom`'s sweep
  (`sweepKit`, `trimArt`). After adding art, music or a cache run `node tools/mem_walk.mjs all 2`: what is held must level
  off, not climb (`FAIL=6` refuses pictures); and `node tools/mem_soak.mjs walk 60`, which plays and
  shows what the browser itself holds: the page's column must level off too. Never draw an `<img>` that comes and goes (Chromium keeps 512 MB of
  them): `askPic` hands over an `ImageBitmap`, with no `naturalWidth` or `complete`. A music track that loops must end in silence (it is streamed).
  The short measures (`LEAN`) hold in every Chromium: never hang one on what a browser calls itself. `?report` on the address shows where the game last fell over (`src/blackbox.js`).
- Room layers are cut into strips at most 1024 px wide. Keep any single image under 2048 px on a side.
- Rooms live in `src/rooms.js`; the same grid drives collision and the room painter.
- Look at the hero before and after a change with `node tools/hero_sheets.mjs <out dir> [<checkout of the old revision>]`
  (poses over real rooms, every swing with its weapon, smear, hurt box and blow box, both facings; it also reports any
  blade below the floor). His poses are keyed in the old figure's numbers (a standing hip is 31.5; `HIP_K` in
  `tools/art/hero.mjs` lifts them). The foes that borrow his swings use a snapshot of them
  (`tools/art/humanoid_anims.json`), so re-keying him does not move theirs.
- Test with `node tools/shot.mjs "<query>" <out> "<script>"` (serve first: `python tools/serve.py 8410`).
  It must report `no console errors`. Check a phone-sized run too: `... 844 390` with `touch=1`.
- A `//` comment goes at the END of its line: set in the middle it takes the code after it along. `node tools/check_comments.mjs` must report 0 faults.
- Nothing from the old 3D game comes back, in code, art or layout. The title screen is pixel art drawn on the game
  canvas (`src/title.js` the name, the bell and the journeys; `src/titlescene.js` the picture behind them): the owner's logo
  (`tools/art/title/source.png`, brought onto the master ramps by `tools/art/title.mjs` into `assets/title/`; never redraw its
  lettering) before Velscour (`tools/art/title/lord.mjs`), the sun he put out hung between his horns, Phobos burning at his
  breast, Straker on the crag at the left (the game's own head and coat, `tools/art/title/straker.mjs`), and Velscour's banner with the new V at the right. No
  castle behind the name. It waits for any button ("Press any button to start", the bell tolls, the name breaks up and his face
  comes out of the dark) before it shows the journeys. His eyes blink; he looks straight out, then to one side, then to the other, and now and then mutters something
  (`src/glower.js`: his looks, his timing, every line he has, by page; five heads painted in `tools/art/title/lord.mjs`, `POSES`; a new line is
  swagger first and then the laugh, 66 letters at most, about what is on the screen and nobody who is not, and `tools/test_lore.mjs` reads them all; the order is a
  shuffled pack the browser keeps, the slip hangs to the right of him between his jaw and his banner, and he is heard as loud as in a cutscene: `wake` in `src/audio.js`
  asks the browser for sound before anything is pressed). The fire, smoke and sparks are live (`src/blaze.js`:
  shapes read off the clock, nothing baked and no list of particles; they stand still when the system asks for less motion).
  Bake with `node tools/art/title.mjs assets/title`.
- Every built doorway holds a door, and every area has a kind and a doorway of its own (`src/doorkinds.js` says which; `src/doors.js`
  swings it; skins and doorways painted by `tools/art/doors/`, put together by `tools/art/door.mjs`, baked alone by
  `node tools/bake_doors.mjs`). SHUT, a door is only ever its edge: a flat 2D side view. It becomes a 3D solid (three.js), built from the
  relief its skin was painted from, only while it swings, and it swings only when he WALKS INTO it (never when he just faces it); it then stands open while he stays by it, and shuts when he walks back away from it or once he is through.
  It hangs on the room-side face of its post, hinged on the wall at the BACK of the doorway, and opens into the room
  toward him (its free edge swings out at him), never covering its own jamb; no door swings away into its passage. Generated rooms
  get their doors by themselves (kind by theme, the dread door before a boss); give a hand-made doorway a
  `leaf: { hinge, top, kind?, D? }` in its `r.door(...)` and leave its leaf off the room painter. Only open
  air (`bare`, `leaf: false`, the woods) has none. A new kind is a leaf in `tools/art/doors/leaves.mjs`, a doorway in `frames.mjs` and a line in
  `KINDS`. In every skin u = 0 is the hinge side: hinges at the jamb, lock and handle at the free edge; one that bears the V or words is
  `leaf(name, fn, true)`, and gets a second skin for the other end of a room. A door stands a head over him (a generated one is 30 x 72, `GEN`), and the floor it opens onto is its own: no stair foot, ledge,
  candle, chest or furniture where the leaf comes to rest, painted into the room or stood in it, and no lamp against its crown (36 px out from the end wall, 44 over the leaf). A crown is never cut by a ceiling: `LOW` in `frames.mjs` is its low one. `node tools/check_doors.mjs` must report 0 faults; see
  any room's doors with `node tools/door_sheets.mjs <out dir> <room id> ...` (`SWING=1` for the swing close to). Candle light is a per-candle patch,
  never baked into the room: use `candlePools` in `tools/art/env.mjs` for a new room's candles.
- Places must make sense: he walks THROUGH doors and gates (side-on, never past a gate painted on a wall), nothing
  hangs at head height, weapons are swung the way their kind is swung, the dead only claw up out of earth.
- The hero is Straker ("Lord Straker" where it reads naturally; Jamie is a townsman of Bellmourn): a small man bun
  at the back of the crown, buzzed undercut, dark-brown hair, stubble, a man's build (square shoulders, a flat chest,
  a coat that falls straight), a slim purple scarf at the neck. Keep him that way.
  There is no wind in the castle (the owner's): standing still his coat hangs plumb and his scarf lies down his back; both trail only
  from his own moving (`WEIGHT` in `tools/art/straker/cloth.mjs`, `airOf` and `turnTails` in `src/scarf.js`). His boots have a flat sole. The same goes for all he wears: what a coat or a
  scarf sheds falls straight unless he is moving, a feathered end hangs still, and hobnails run the whole sole (`nails` in `src/coat.js`).
- **Level work follows `docs/WORLD_DIRECTIVE.md`** (the owner's standing brief: one interconnected world, loops and short
  ways back, architecture as the way through, its own two critics, three rounds at most). See an area whole with
  `node tools/areamap.mjs <area> <out dir>`. A designed district may change the plan (`PLANS`, `SIDES`, `HANDS` in
  `src/areas/index.js`).
- **Areas are being rebuilt by hand, in the order he meets them** (`docs/LEVEL_DESIGN.md` has the rules; the Marble
  Cloister, `src/areas/cloister.js`, is the worked example). The city's districts are rebuilt the same way (the Barbican, `src/areas/barbican.js`; a district laid out whole by hand, plan and all, is the Barracks or the Bone Yards, `src/areas/boneyards.js`; `node tools/check_phobos.mjs` must report 0 too). "The critics" means the two review-only reviewers in `docs/CRITICS.md`
  (a 30-year pixel-art veteran and a young hit-making designer): two rounds at most, then PR and merge the area. A designed area registers in `src/areas/index.js`; its rooms
  are laid out with `kit(r)` and painted from the area's own library (`assets/<area>/`, `src/areakit.js`), parallax
  behind. Look at a whole room with `node tools/overview.mjs <room id> <out.png>`; `node tools/check_castle.mjs` must
  report 0 rooms with a way he cannot reach.
- **Each district's landmark plate** (`assets/landmarks/<district>.png`: the centrepiece, two wall bays, a pier and two
  hangings that `src/landmarks.js` sets against the back wall) is being repainted with the atelier
  (`tools/art/panels/_atelier.mjs`: masonry stone by stone, moulded niches, cloth in folds, leaded glass, the boss forge's
  sculpting), never from flat circles, stars and polygons. The Keep (`tools/art/panels/keep.mjs`) is the worked example and
  the only one done; a panel with `panel.atelier = true` owns its plate's cells. Bake with
  `node tools/art/commissions.mjs <district>`, look with `node tools/art/panels/_sheet.mjs <district> <out dir> [old.png]`.
- **Rooms painted whole** (the city's districts as they are remade, the Barbican the worked example): a room in the `ROOM` map of
  its area's painter (`tools/art/phobos/<area>.mjs`, listed in `tools/art/rooms.mjs`) is one picture a layer, laid by the mason
  (`tools/art/mason.mjs`): he reads the grid, so floors, stairs, wells, ledges and doorways are drawn where they are stood on, and
  the painter adds walls, vaults, furniture, lamps and what burns. No skin, props or landmark plate are laid in such a room
  (`r.noPlate`); its candles and things stay live. Bake with `node tools/bake_rooms.mjs [area|room ...]` (`--png <dir>` for whole
  pictures); re-bake a room whenever its grid changes, or its picture no longer meets its footing. The way under a floor's stair is
  a `well`. The city's own sky is `phobosSky` (`src/nightsky.js`, pictures `tools/art/phobos/skyline.mjs`).
- **Heraldry** (`docs/HERALDRY.md`: the rules, and the table of what is still to bear it): this is Velscour's castle and
  his V is on it. The mark, and every shield, banner, standard, seal, relief and tabard that carries it, is painted from
  `tools/art/heraldry.mjs` (the V set by hand at 7 to 47 px, never scaled; the left stroke the lit one; gold on blood red,
  gold on black, blood on black for war; never gold on blue; look: `node tools/art/heraldry.mjs <out dir>`). A statue is a
  statue knight (`statueKnight` in `tools/art/panels/_statue.mjs`: this game's horned knights in stone, iron or bronze on
  a real plinth, the shield cut in the statue's own stuff), never a figure of flat fills. Velscour's ground only: no V in
  Bellmourn or the Gallowswood. **He has a new V** (the owner's, 23 December 2026: two horned blades, steel on blood red,
  `tools/art/heraldry_horned.mjs`): so far only the title screen bears it, and the rest are to be changed an area at a time, when
  the owner asks, by `docs/VELSCOUR_V_HANDOFF.md` (examples, sizes, what to bake); `node tools/v_marks.mjs` lists every one left.
- **The lords are being overhauled one by one** (`docs/BOSS_OVERHAUL.md`: the owner's brief, the loop, the roster and each
  lord's own mechanic; the Marble Warden is the worked example). **The lords who are not knights were made again from 22 December 2026**
  (`docs/BOSS_HANDOFF.md`: who is done (everyone: the seven lesser lords of the Black Procession too; the Cathedral Hound, `src/bosses/hound.js`, is their worked example, room and all, and The Last Procession, `src/bosses/procession.js`, of a lord who is several figures at once, and Throne Without a King, `src/bosses/throne.js`, of one who gets hold of Straker, and The Siege Bride, `src/bosses/bride.js`, of one with a veil and a hollow gown, and The Bell Diver, `src/bosses/diver.js`, of one with somebody else inside him, and The Unburied Giant, `src/bosses/giant.js`, of one who is a pair of hands and then a face as big as the wall, and Maestro Malrec, `src/bosses/malrec.js`, of a puppet on six strings and then the man who worked it), how, and what they still owe): solid figures on `tools/art/bosses/_solid.mjs` and `_figure.mjs`, one to three atlases a lord,
  his bones, keys and loose pieces in `_<name>.mjs`, `_<name>_clips.mjs`, `_<name>_kit.mjs` (the Wyvern's are the newest example); bake one sheet, film a move with its boxes and play the bots with `docs/boss_handoff/workbench/`
  (copy it into `shots/`, read its README). An older boss painter builds its figure with the forge
  (`tools/art/bosses/_forge.mjs`: snapped part frames, forms modelled from their silhouettes, trim, drapery, weapons
  piece by piece, the crescent smear, the moon rim), or, for the seven lords who are knights (`barracks`, `approach`, `clock`,
  `hall`, `armoury`, `cloister`, `keep`), on the knights' own rig through `tools/art/bosses/_panoply.mjs`, and is judged from `node tools/boss_sheets.mjs <out dir> <area>
  [<base revision>]`, which films the real fight and lays out the lineup, the arena, every frame with its boxes, and
  each move's playback. Bake one boss with `node tools/bake_packs.mjs boss_<area>`. Balance is measured with `node tools/lord_bots.mjs <area>`
  (a masher, a hopper, wall-parked mashers and a crude reader play the practice fight; serve first). Every lord's arena is painted whole round its lord (`docs/CASTLE_ART_HANDOFF.md`, section 6, before you change one). The Capstan Bull (`barbican`) was made
  again at the owner's order, room and all, and his look is not to be changed; practice does not open his room (`?play=new&room=barbican_c`,
  walk left). A lord's walk is shown by the way he goes (`walkT` in `src/foes.js`: its cycle runs on his stride, read off its soles by `strideOf` in `src/assets.js`), and a
  walk's painter lifts each foot on its way FORWARD; see whether a planted foot slides with `node tools/foot_slip.mjs lords|hero|foes`.
- **Gameplay follows `docs/GAMEPLAY_BIBLE.md`** (the owner's order, 21 December 2026: "far more fun, actually challenging", no cluster at a way in, no big
  room empty or with one foe, platforming in the building's own logic): the ten laws, the numbers, the encounters by name, the gins, what a good fight is. The research behind it is `docs/research/`.
- **The Heel** (down + jump in the air, his from the start; `heel` in `src/player.js`, `heelHit` in `src/enemies.js`, clip `heel` in `tools/art/straker/moves.mjs`): a diving kick that springs him off
  whatever it strikes and gives him his second jump back. Half a blow, less each time off the same foe without touching the ground. A re-keyed clip alone is baked with `REKEY=<clip> node tools/bake_stride.mjs`.
- **How hard it is** is `HARD` in `src/state.js`: what an ordinary foe's blow is multiplied by, the most one blow may take, how much of the
  book's experience a foe gives, when a third may strike at once. A blow goes through armour by `wound(atk, def)` (never less than a share), foes keep up with
  him by `depthOf(lv)`, a tough one's life is bent by `toughness(hp, lv)`, a draught gives `DRAUGHT`'s share of his life. A lord's numbers stay his module's own. The whole journey in figures:
  `node tools/balance.mjs` (no browser); a lord against a plain masher who cannot die: `node tools/lord_bots.mjs <area> ram 1` (he should take the masher's life more than once and a half, and last 40 to 110 seconds).
- **The encounter book** (`src/encounters/<area>.js`, laid over each room by `src/encounters/index.js`): every room has a line: `why` (the one thing to do there), its foes by tile, its
  `gins`, and `grid(r, K)` for a change to its floors. `garrison()` (`src/garrison.js`) fills only a room with no line. `node tools/check_muster.mjs [area]` must report 0 faults
  (nobody in his face at any way in, no big room empty or with one, two to four kinds, no copied neighbours, everyone standing where his kind can). See a room as letters with
  `node tools/room_map.mjs <room>`. A change to a room's grid is baked again (`bake_rooms`, `bake_stairs --write`).
  The main way must jump: `node tools/room_flow.mjs [area]` (a leap on the road he would take in at least a third of an area's fighting rooms) must report 0 faults.
  **The Rootmaw** (the great centipede asleep in Rootfall Hollow, `woods_4`, `src/foes/rootmaw.js`) is the owner's favourite: he is never taken out, and the hollow is his alone (`node tools/check_rootmaw.mjs`; `named: true` in a
  kind's stats keeps its life from being bent by `toughness`). A lord who waits on open ground (`BOSSES[id].field`: Caldris, the Procession's eight great ones, the road's, the hall's, the alpha) has that floor whole and to himself: anyone else
  who stands there gets `{ after: '<his id>' }`. `check_muster` holds both; after a change to a room run its old checks too (`check_sallowrun`, `check_procession`, `check_vigil`).
  Painted goods he can stand on (a coach's roof, a table, a tomb's lid) are listed in `src/encounters/goods.js`, in tiles, and painted to those very tiles (`tools/art/goods.mjs` has chests and squared stone): change one, change both. What stands in the way
  is `K.own(x0, y0, x1, y1)` in the room's `grid`: solid, with no masonry laid over it.
  A gap is never cut under a painted pier, hearth, shelf or candle: look at the baked room. What was changed and why: `docs/GAMEPLAY_OVERHAUL.md`.
- **The gins** (`src/gins.js`, its header lists the kinds and their numbers; `src/gindefs.js` what they are; pictures `tools/art/packs/gins.mjs`, `node tools/bake_packs.mjs gins`): what moves by itself, to
  ride (`lift swing wheel scale slab pane bounce bed`), to mind (`bob jet spikes stakes press darts roll`), to be moved by (`belt draught gust`) and to use (`drop`: cut a lamp down on them; `bell`: struck, kicked or shot at, it stuns every foe
  its gold ring passes and shakes lamps loose: `src/toll.js`, which holds the Bell-ringer's red ring too; pictures `node tools/art/packs/bells.mjs`; `flier`: a fat rook or gull, or a paper sky lantern, that bears one kick of the Heel and is
  never the only way: `node tools/check_fliers.mjs` crosses each and must report 0 faults; pictures `node tools/art/packs/fliers.mjs`). A `lift` with `raft` and `hull` is a river barge (`node tools/art/packs/barges.mjs`), and one with `stops: [rows]` and `call: <column>` a car he works by its lever (`src/lever.js`, `node tools/art/packs/cars.mjs`).
  `orrery` and a `press` with a `look` (`'beam'`, `'hammer'`) are the castle's great machines (`src/machines.js`, `node tools/art/packs/machines.mjs`).
  A `lift` with `ferry: 1` goes where the Ferryman poles it (`src/foes/redo/ferryman.js`), and by itself once he is gone. `back` is the Living Stair's own back, and is never put in a room by hand. A foe with `{ again: 1 }` in the encounter book is there from his second visit.
  `engine`: a ballista he mans (`src/engines.js`, `node tools/art/packs/engines.mjs`), with `breach`, a bad wall only its bolt brings down (cut the hole in the grid: it is stopped up when he comes in). A foe with
  `opt: { veil: 1 }` in the encounter book is in the glass before he is in the room (`src/veil.js`): only in a room whose picture has glass (`air.glass`). Each area owns one.
  `node tools/check_gins.mjs` must report 0 faults, and `node tools/check_rides.mjs [area|room] [-v]` (every ride leapt at with his own body, no browser: can he get on it, and where does it let him off); ride one with `node tools/gin_room.mjs <room> <out.png> "<route>"`.
- **The Hanging Gardens** (`src/areas/gardens.js`, painted by `tools/art/phobos/gardens.mjs` with `gardenkit.mjs`; the far lawns `gardens_far.mjs`): the platforming area, a place of the city that is no district: it has no lord and no
  gate, and comes from `EXTRAS` in `src/phobos.js`, which any later place of its sort goes into. Its machine is the **bed** (`bed` in `src/gindefs.js`, `swayBed` in `src/gins.js`): a lawn on long chains that goes toward the end he stands
  at, farther each time he walks it to and fro. Its pictures are a lazy pack of their own: `node tools/art/phobos/gardenbeds.mjs`. `node tools/check_beds.mjs [area|room] [-v]` leaps every one with his own body and must report 0 faults. Its
  prize is the Springheel Irons (`ph_spring`: jump held as the Heel lands throws him half as high again).
- **The Drowned Quarter** (`src/areas/sunken.js`, painted by `tools/art/phobos/sunken.mjs` with `sunkenkit.mjs`, in `EXTRAS` too): the lowest streets of the city under water. It has one water, at one height, in every room (`src/tidelaw.js` the figures,
  `src/tide.js` the breath, the wheels and what the tide moves: `sluice punt weir stream dbell`), high or gone out (`save.ebb`). A room it leaves is painted twice, dry and drowned (`P.wet`, by `sunken()`): what is lit stays lit, and weed hangs or stands by it
  (`W.weed` asks for it; `rooted` finds it an edge to grow from). A foe that is there at one tide only: `{ opt: { tide: 'hi' } }` in the encounter book. `node tools/check_tide.mjs [-v]` walks it all at both tides on one breath and must report 0 faults (it also
  fails a prize he can have without turning the tide); pictures of its machines `node tools/art/packs/tideworks.mjs`. Its prize is the Skimming Irons (`ph_skim`: the Heel springs off water).
- **The Whispering Mines** (`src/areas/mines.js`, painted by `tools/art/phobos/mines.mjs` with `minekit.mjs`, in `EXTRAS` too): the silver workings under the Gallowswood's last toll (the pit-head in `woods_end`) and the city's wall (the grille in `rookeries_2`). Its machines are
  `src/minework.js` (header: `cart lintel rubble roof wick rot rack man pithead drawbar`; a rail's figures alone are `src/raillaw.js`; pictures `node tools/art/packs/minework.mjs`). A `cart`'s line is a `path` of tiles, `'leap'` a gap it jumps, `forks` a set of points; the painter lays
  rails and trestles from the same line. A room with `dark(r)` is painted lamplit throughout (`done(B, { dark: 1, air: { glow: [] } })`) and darkened live; its foes go by light (`src/davy.js`: a tap of DOWN covers his lamp). `node tools/check_mines.mjs [-v]` rides, breaks and climbs all of it and must report
  0 faults. A `drawbar` is a plank door barred on one side (`side` says which: a way home, never the way on). Its prize, on the great wheel's shelf at the head of the man-engine (`mines_7`), is the Breaker Irons (`ph_break`: the Heel goes through `rot`, and through the cracked floors the castle keeps for its own diving relic).
- **The Carnival of Ash** (`src/areas/carnival.js`, painted by `tools/art/phobos/carnival.mjs` and `carnival_b.mjs` with `carnivalkit.mjs`, in `EXTRAS` too): a burnt travelling fair, comic and eerie and never gruesome, between the city's west wall (`cinder_2`) and the hunter's lookout in the wood (`woods_lookout`). Its machines are
  `src/fairwork.js` (header: `rope horses cannon striker booth masks`; their figures alone are `src/fairlaw.js`), with a `wheel` of `look: 'great'`, a `cart` and `lintel` of `look: 'ghost'`, a `drawbar` of `look: 'stile'` (the way out) or `by: 'bell'` (raised by the strongman's bell), a `swing` of `look: 'bar'` or `'lamp'` and a `bounce` of
  `stuff: 'drum'`; pictures `node tools/art/packs/fairwork.mjs`. In a room with `r.ball` a mask makes him a guest till he strikes. A `booth` plays its room's scenario again for a stake. `node tools/check_fair.mjs [-v]` rides, rings, fires and crosses all of it with his own body and must report 0 faults. Nothing of canvas out of doors is a flag:
  hang no pennants there unless they wave. Its prize is the Tumbler's Sash (`ph_tumble`: the dodge in the air, once a leap, the way he holds).
- **The Inverted Keep** (`src/areas/inverted.js`, in `EXTRAS` too): the castle's great rooms as they lie in the water under the Drowned Aqueduct, by a grate in `aqueduct_3e` that opens when the journey has been to its end. A room's picture is the castle's
  own: `OTHER` says of which room it is the reflection, and `tools/art/castle/inverted.mjs` runs that room's painter with everything turned over (`TURN`, `layTurned` in `tools/art/mason.mjs`), then lays this room's floors and stairs the right way up; so a change to a castle room that
  has a reflection is baked twice (`node tools/bake_rooms.mjs inverted_<n>`). A painter's line that must not be turned asks `TURN.on`. Its machines are `src/turnwork.js` (header: `glass loose stander`; figures alone `src/turnlaw.js`; pictures `node tools/art/packs/turnwork.mjs`);
  `node tools/check_turn.mjs [-v]` strikes, rides and leans on all of them with his own body and must report 0 faults. On the throne is **the Other Straker** (`src/foes/redo/other.js`: whatever he does is done again a moment after), painted from the hero's own frames: bake him again whenever the
  hero is baked (`node tools/art/foes/redo/other/_bake.mjs`). Its prize is `ph_twin` (his blows land twice: `twin` in `src/techs.js`). The city's gates, keys and relics' icons are baked alone by `node tools/art/phobos/gates.mjs`: a new `ph_` relic needs its icon there (`check_phobos` says so).
- **A way up is a stair, never a ladder of ledges** (the owner's: "no straight jumping up platforms to go up a level"). A hand-built room's
  flights are drawn by `src/stairart.js` (their stuff, string, rail, newels, spandrel, piers, landings); see every stair with
  `node tools/stair_sheets.mjs <out dir> [area|rooms|all]`.
  `src/stairs.js` plans open flights that turn back at landings: `buildRoom` uses it for shafts (stair towers),
  hatches, mezzanines and the dive vestibule, and `unladder()` rebuilds any chain of three or more short ledges in a
  finished room (a turret's winders, a plank ladder) as a stair, as tight to the old footprint as fits. A new room's
  `vice()` or `ladder()` is turned into a stair by that pass: lay the hatch's lip and let it. Keep Gallowswood climbs on
  their branches (`keepLadders` in `src/woods.js`). The pass also skips set pieces and boss arenas.
  Run `node tools/check_woods.mjs` to verify every branch still supports the player and can be SEEN: he walks across the
  front of a tree's bole, so a limb is rooted on its face (`limbPic` in `tools/art/woods_grove.mjs`: `ROOT`), its mossy lit back
  runs unbroken from end to end of the way, and nothing (leaves, reeds, a higher limb's foot) is laid over it. A bough of a new
  length or root needs its entry in both `REACH` tables and a bake (`node tools/bake_woods.mjs tiles`).
  The planner's choices are baked into `src/stairplans.js` (a room reads them when it is built instead of searching,
  which stalled its entry): after changing a room or the planner, run `node tools/bake_stairs.mjs --write` and commit
  the table; `node tools/bake_stairs.mjs` must report 0 faults.
- **Foes stand in fixed places** (`makeSlots` in `src/enemies.js`): held still off screen, back only when the room is
  entered again or after thirty seconds off screen. Do not bring back streaming zones (only a boss calls the dead up).
- **Foes fight through the choreography layer** on `F` in `src/foes.js` (its header lists it): attack tokens (two melee,
  two ranged at once), soft spacing and flanking, `navStep` (hops ledges, jumps gaps, drops to him), `weave` footsies on
  cooldown, manoeuvres (`hopBack`, `vault`, `lunge`, `disengage`), tells (`telegraph`: glint, crimson heavy, ground rune),
  `leadAim`, afterimages, and the hit-streak escape. A new kind gets these by using them; marked blows get their tell by
  themselves. Every walking kind has `jump` (crouch, rising, falling) and `land` clips the core plays on its hops, drops
  and vaults; the risen dead have `climb` and `fall`. `node tools/check_foe_nav.mjs [kinds|all]` sets each kind before a
  kerb, a step, a drop, a gap and a one-way floor and says which it cannot get past (FILM=<prefix> TRACE=<course> films it). Whether a kind comes at a man who stands still: `node tools/foe_pressure.mjs <kind,...>`. Measure a fight with `node tools/combat_telemetry.mjs "<room>@<kind>,<kind>;<room>..." [ticks]` (idle,
  stuck and clump shares), and set foes beside him in a shot with `spawn:<kind>@<dx>,...`.
- **Words on the screen** (`src/font.js`, `src/ui.js`): three faces. `text` (plain capitals) is for figures, labels and
  the book's tables; `title` (the blackletter) for names; `read` (mixed case, 11 px pitch) for anything that is READ: a
  sign, a notice, what someone says, an item's story. Game strings stay in capitals; `sentence()` sets them as prose
  (add a new proper name to `NAMES` / `PHRASES`), `titled()` as a name. A sign or warning (`G.msg = { text, t: 0, x, y }`)
  is a slip hung in the world over the thing read, never a box across the foot of the screen (his feet and a phone's
  thumbs are there); with a foe near it goes under his feet or to the head of the screen. Things found go through
  `found()` (`src/magic.js`) onto a slim tab that drops from the very top edge, in the gap between the HUD and the
  minimap (`G.get`, one at a time, never over the room); never set a pickup into `G.banner`.
- **His harness shows on him** (`src/coat.js`, `src/coatfx.js`): every body armour repaints his coat and every pair of
  boots his boots, and never his shape: only the pixels of the coat's, gold's, lining's and boot leather's own ramps are
  repainted, from the cloth map the bake writes beside the hero (`assets/sprites/hero_cloth.png`, `CLOTH` in
  `tools/art/hero.mjs`: which piece, how far along, how far across), so patterns ride the cloth. A look is MADE from the
  piece's `parts` (shape = pattern, metal = ramp, trim, detail) and its tier: dull at the gate, bordered by the middle,
  alive from tier 15 (a cloth that moves, a light at his feet, shaped motes, ruled echoes of his pose for a trail; a touch
  of it from tier 12 and on rare pieces). Master ramps only (`GROUP.name` of the palette in `assets/art.json`); a mote is
  a shape of three to six pixels, never one; nothing is shed while he reels. See them all with
  `node tools/outfit_sheets.mjs <out dir>`, try one with `?coat=<armour id>&boots=<boots id>`. The **Outfit** page of the
  book shows another owned scarf, coat or pair of boots in place of the worn one (its look alone: `save.outfit`,
  `shownId()`), and keeps the air quiet if asked (`outfit.fx`).
- **The wardrobe** (`docs/COATS.md`): 126 coats, 120 pairs of boots and 136 scarves. `src/kit.js` forges them: the first
  forging never changes (ids, names, parts, gifts), a SECOND forging (`FORGE2`) adds sixty to a slot from its own seed,
  tiers 0-17 again. Complexity is the tier: plain at the gate, bordered and fitted in the middle, living at the end. Every
  set has a `LIVERY` (cloth, second, metal, hide, mark, air) its coat, scarf and boots all wear, and a ladder gives each
  set a piece of each early, in the middle and late, so a set can be worn whole at any depth. A scarf's painter is
  `src/scarf.js` (pure: its cut, pattern, cloth and living ends; never its physics, never his own purple).
  `node tools/check_kit.mjs` must report 0 faults. Look with `node tools/outfit_sheets.mjs <out dir>
  coats|boots|scarves|sets [<checkout of the old revision>]` (old against new over the Grand Entrance and the Library,
  1x and 4x; `sets` shows every set worn whole).
- **Flags out of doors wave** (`src/flags.js`; indoors they hang still): a flag piece of an area library needs a line in
  its `SPECS` (which pixels are cloth: fly, hang or string); a painter that bakes a flag or banner out of doors into a room
  or a tileset picture leaves its cloth out while `CLOTH.bare` is set (`tools/art/cloth.mjs`), and the bake cuts it out
  (`checkCloth` stops the bake if anything else in the picture moved). How a cloth swings is `src/wave.js`: a banner about
  a lean downwind, its hem never plumb for long (a px every frame, crossing zero), its top fifth still; rows painted with a
  device shift as one; an edge that meets a staff stays put. A banner's fold is its broad colour's next step DOWN its
  master ramp (`GROUP.name` in `assets/art.json`; a cloth off the ramps uses its own family), two rows where the shift
  steps, never below its outline ink, with a lit row a step up only where the painting has that tone. A cloth of ONE broad
  tone (and a room baked whole) folds once a frame at most: the lowest step clear of the tails and of a device's rows, a
  crease 2 px in from each edge, thinned to one row over its last 3 px to leeward, no lit row, under 8% of the cloth (a
  bevel on every step reads as a stack of boxes). Pleated cloth gets no fold, its steps break on the pleats' shadow
  instead; never shade devices, rims or outlines. No frame may equal the one before it or hang as painted twice running:
  `node tools/check_flags.mjs` (and the bake) must pass, and the game warns in the console for a strip that breaks it. Film them with `node tools/flag_sheets.mjs <out dir> all` (or room ids;
  `pieces` for every library piece): each flag's frames at x3 and x1, its play, and its shifts frame by frame.
- **Fire and air**: a hearth, furnace, kiln or forge mouth burns live (`propFires` and `bandFires` in `src/hearths.js`,
  from the picture's origin): its painter paints the logs, coals and irons but no flames, and anything that stands in
  front of the fire is a piece of its own laid after it (the keep's `great_hearth_irons`). What hangs in an area's air
  (embers, dust, rime, spores, violet cinders) is `src/drift.js`: specks of three to five pixels, 28 rectangles a frame at
  most, none when the system asks for less motion. A room's foes hold still and harmless for 18 ticks as he comes in
  (`G.graceT`).
- **The Gallowswood's air** is its own (`src/woodair.js`, its header lists it stretch by stretch): leaves that settle on the ground or go off
  down the river, fireflies and their light on the water, corpse-lights that draw off from him, crows, fish, moths, sparks and smoke, ash and
  embers. One small pool for what falls or is kicked up, the rest read off the clock; a speck is a shape, nothing crosses the ground's cut
  face, nothing is drawn when the system asks for less motion, and it stays under 200 rectangles a frame (a tenth of a millisecond).
  The smoke over the burning city is live too (`src/plumes.js`: billows climbing behind its roofs, painted size by size in
  `tools/art/smoke.mjs`); give another far fire its smoke with a `plumes` layer in a sky's list.
- **Bellmourn** is painted as one relief a room (`tools/art/bellmourn.mjs` lays the six rooms out; `town_build`, `town_street`,
  `town_goods`, `town_yards`, `town_minster`, `town_lodge` and `town_court` hold the pieces (`node tools/bake_town.mjs <room>` bakes one alone, in seconds; the ending's morning too: `bake_dawn.mjs rooms`); `town_light.mjs` lights them by the moon
  and by `P.lamps`): stones, timbers and slates are laid as surfaces with a height, never shaded by hand. A lamp is a `P.lamps`
  entry for the light on the walls and a `P.lights` one for its flame (`lamp: 1` a lantern's, behind its glass; `2` a brazier's). Its
  sky is `r.wsky` in `src/town.js` (pictures: `town_sky.mjs`), and what lives in it (smoke, bats, moths, leaves, stall wares, mist and
  the inn's horse, `HABIT`) is `src/townair.js`, off when the system asks for less motion. `node tools/check_town_palette.mjs` must pass.
- **A draught is drunk in play, never from the book**: `quaff()` in `src/ui.js` (Q / R / H, the left bumper on every pad,
  the flask key on touch). It is a swallow: the life arrives over half a second, he walks slower, a hit spills the rest.
- **Scenarios** (`src/scenario.js`, `r.scen`; kinds in its header): ambush, vigil, snuff, hunt, kindle, toll, ward, nests,
  sigils, flight, and the twelve small games of `src/scengames.js`: duel, procession, keystone, souls, tide, lost, shadow, wager,
  thief, dance, breath, volley. First visit and one in fifteen after (one he lost comes again on his next three visits); doors
  lock red, a notice says what to do, `src/marks.js` marks what is left (on screen and at the edge). Everything that comes out is told
  first and never within 150 px of him; failing costs the prize, never the journey. Which room has which: its area's own `r.scen`, changed
  by `src/scenbook.js` (never in `src/areas/`). Never two sealed rooms side by side, two to four an area, no kind twice running:
  `node tools/check_scen.mjs` (`--plan`: which rooms are free) must report 0 faults. `node tools/scen_play.mjs <kind|all|kind@room,...> [win|lose|both]`
  (serve first; `SHOTS=<dir>`) plays each to a win and a loss with a small bot, and all must end as they should.
  Their music is ten songs (`SCEN_SONGS` in `src/audio.js`), any song for any kind, dealt from a shuffled pack kept in the browser: none again till
  all ten have been heard (`dealScenSong`). The owner's rule: never tie a song to a kind.
- **Whatever hangs, hangs from something**: a rod, chain or pole (`K.pole`) must meet a floor, a ledge, the ceiling, another
  rod or the room's top at its head (or stand on a floor at its foot). `node tools/check_hung.mjs [room id prefix]` lists
  every one that does not; it must report 0 for an area before its PR.
- **Open stairs** (slope tiles with nothing built under them) need no button. `flightAt` in `src/rooms.js` reads each
  flight from the room: a *bridge* (the way between two places: a short way past its foot ends at a wall or a drop) is
  walked onto by itself; a *ledge* (a way runs on under it, or it leads to a door or a thing) is walked under and jumped
  onto like a one-way platform (but DOWN + jump never drops him through a stair of any kind: `check_flights` holds it); a *landing* (switchback flights) is climbed from its foot,
  and the flight he just came down is walked under to the next one. A *deck* head (`deckHead`: flush in a floor that runs
  on past it and back over its second step) is walked straight across along that floor; he goes down it by holding DOWN
  within two tiles of its head (a small gold mark shows it) and up it from its foot as ever. Never stop a flight short of its floor or stand
  a step at its foot.
- `node tools/check_flights.mjs` walks every stair in the game from foot to head and must report 0 faults: lay a `well` BEFORE the `flight` that comes up through it, or it wipes out the top step.
- **Rooms run into one another**: the flight under a hatch goes on through the vault and comes up flush in the floor of the
  room over it (`throughHatches` in `src/stairs.js`; which hatches is `THROUGH` in `src/stairplans.js`, baked by
  `tools/bake_stairs.mjs --write`; `--hatches` lists those that still cannot and why: something built over the head, or
  no whole floor beside it), and the view scrolls with him through hatches and doors alike (`passInto`, `drawSlide` in
  `src/main.js`), never a black screen. A new way up is laid so its flight can run through.
- **Arms and familiars** (`docs/ARMS.md`): 1122 weapons built by the grammar in `src/arms.js` (the first forging stays
  byte-identical; `build2` the second; `upgrade` gives every one an affliction and most an art; `NAMED` the 57 signature
  arms, `GIFT` their gifts; `unbind` the 22 sworn blades as weapons), twelve afflictions (`src/afflict.js`) that MEET (a
  blow of one on a foe holding another: scald, ignite, conduct, sunder, purge, wildfire, miasma), nineteen UP+STRIKE arts
  (`src/techs.js`). Familiars level to 50 and learn their moves as they grow (`src/famkin.js`, `src/familiars.js`); the
  sworn blades are weapons that fight on their own, drawn at his forty angles (the `famarms` pack), and one grown to
  level 50 gives him itself to wield (`oath_<id>`, never found or sold). How hard a weapon hits is `src/heft.js`: its
  attack as its kind hits (`K`), and strength weighed by how long its swing takes, so each kind stands at its `PLACE`
  against a sword in damage a second (`node tools/weapon_dps.mjs` measures them; `fit` refits `K`). `node tools/check_arms.mjs` and
  `node tools/test_weapon_slots.mjs` must pass; what each spell does for its mana and its time is `node tools/spell_dps.mjs [level] [int]`; look with `tools/arms_sheets.mjs`, `tools/arts_sheets.mjs` and
  `tools/fam_sheets.mjs`.
- **The folk of Bellmourn** (`src/folk.js`; painted by `tools/art/folk_people.mjs` on the hero's own skeleton, look with
  `node tools/art/folk_preview.mjs <out.png> [who ...] [clip=walk|all]`): each strolls a beat before his own stall or post
  (`BEAT`, the baked `walk` clip) and stops for Lord Straker. Stevie has brown curls and hazel-green eyes, Lily Belle straight brown hair and bright icy blue eyes (the owner's: keep them, at any size). A trader's greeting is `hello` in `src/vendors.js`; what
  everyone goes on to say is `CHATTER` in `src/townlines.js` (`node tools/check_town_lines.mjs` must report 0 faults).
  A balloon hangs where it was said, over the TRADE prompt, and nothing moves it. The town's way ring stands in the
  Pilgrims' Court in the market (`COURT` in `src/town.js`) and is awake from the first morning (`newSave`), the first Heartfont beside it. A stall's name board is `name` in its `stall(...)`.
- **The Wayrings** are a platform he stands ON and nothing else (the owner's: no ring, arch, hoop or veil behind him; keep
  what stands behind one in a room clear of him too). Painted by `tools/art/wayring.mjs` (packs `wayring`, `_town`, `_woods`,
  `wayfx`), drawn by `src/wayring.js`: it rises under him and glows while he chooses, the storm swirls up round him and he
  blinks out, and it all runs backwards where he lands (the rites are `startWarp` / `arriveWarp` in `src/shrines.js`; any
  button hurries the first, and walks him off out of the second). A ring is awake (`save.warps`) once he has STOOD on it, not
  when he enters its room. The map he chooses on is `src/waychart.js` over the book's own `drawMap`: LEFT / RIGHT the next
  ring that way (either alone comes to them all: `go`, `AGAIN`), UP / DOWN the nearest, and beside it a picture of the ring's
  room (`assets/ringviews.png`). Those pictures are baked: after changing a room with a ring in it run
  `node tools/bake_ringviews.mjs` (serve first); `node tools/check_ringviews.mjs` must report 0 faults.
- **The Heartfont** (his save point, ent `save`; `src/heartfont.js` draws and wakes it, the resting rite's clock is in `src/shrines.js`): a heart of blood-glass that
  beats over a font whose blood goes UP to it, in a guard that is shut till he comes (`NEAR`) and then OPENS. The heart is one, the font and guard are the land's own (`fontLand`): the castle's iron
  ribs, the city's gauntlet, the woods' briar, Bellmourn's cover of leaves. Painted by `tools/art/heartfont.mjs` (packs `heartfont`, `_city`, `_woods`, `_town`, `bloodglass`; look:
  `node tools/art/heartfont.mjs <out.png>`, `APSE=<png>` for the castle's chapel, which stands only in rooms of kind `save`). The heart that holds his place (`save.heart`) stays full, its signs lit and its guard
  ajar. It takes 132 x 148 px clear, and he stands 54 px to one side of it to rest: no chest, candle or stair foot nearer than that. Bellmourn's stands in the **Pilgrims' Court** with the way ring
  (`tools/art/town_court.mjs`): behind the ring only low footings, roofs down the hill and sky.
- **What is kept when he dies**: a rest writes the whole journey (`save.checkpoint`) and a death goes back to it; only `deaths`, `time`, `saved` and what Velscour has shown him (`velseen`) carry over (`deathSave`, `src/state.js`). The ending is written like a rest (`writeJourney`), so nothing after it can lose the crown.
  A journey that cannot be read is shown on the title as **a torn page** (`tornSave`) and is written over only if he chooses to erase it. `node tools/test_heartfont.mjs` holds all of it.
- **The surveyor's charts** (`src/charts.js`): one an area, sold by Malakor and Master Aldric Pell (three at a time) and one
  each on Ansgar Pike's easel in thirty rooms (`node tools/chart_spots.mjs` checks where they stand). A chart draws its area's
  rooms on every map in gold until he has walked them (`charted`, `CHART` and `SKY` colours); secret rooms are left off.
- **Staggering** (`src/stagger.js`, its header has the rules and numbers): every kind with `armour: true` and most lords have a gold bar that his blows, heavy ones and last-moment dodges fill; full, they reel (`e.shk`). A lord with a
  break of his own goes in `OWN`; a family with a state machine of its own gives a `staggered(e, F, on)`. `node tools/foe_duel.mjs all --stagger --dry` must report 0 faults.
- **A lord's opening** (`src/bosses/openings.js`): most lords are only hurt in full while OPEN (`e.openT`), which is shown by a gold ring come apart in two halves over him, drawing in as the time runs out (`openMark`: the one sign for "strike now", used for nothing else; the four-pointed glint means a blow is COMING). `his(a)` says what counts there and may take the last of him: a swing, a shot or a spell of Straker's own. `own(a)`, the
  blade alone, is what a guard, a curtain or a bell asks for. A familiar, a burn or an echo only chips, and a familiar never takes ANY lord's last point (`pet` in `src/foes.js`). `node tools/check_openings.mjs [areas]` (serve first) tries each on every such lord and must report 0 faults.
- **Settings** (`src/settings.js`; the book's Settings page, and the same page from the title's journeys): music, effects and screen shake, kept on the device and not in the journey. A new shake goes through `G.shake`, which `jolt()` scales; a new sound through `sfx` or the music's own bus.
- **The Castle Gate's stones** (`src/gatestones.js`; room `approach_2`): a cup in the band over the passage for every lord of the city (`STONES` in `src/phobos.js`), lit in the order he felled them, a bolt that lifts at seven. Its pictures are the pack `gatestones` (`node tools/art/packs/gatestones.mjs`); the
  empty cups are painted into the room, so move `STONES` and bake `node tools/bake_rooms.mjs approach_2` too. It may only ever show HOW MANY are lit, never who still stands.
- **Barred ways** (`src/barred.js`): a lock on every map where he has met a gate he cannot pass, gold once he has what it wants, gone once he is through (`save.barred`). What bars a room is read from
  the room (`r.gate`, `r.ph`, `r.bars`, a `seal`, `r.crack`, `WOODS_SECRETS`): a new kind of gate needs its line in `NEEDS` (`src/castle.js`), nothing else.
- **The ending** (`src/ending.js`): once Velscour has fallen in the Throne Spire's arena, his soul is taken and the room
  has been quiet two seconds, the world closes into the title's night: the tale (a few lines of prose), the ledger (the
  journey in figures), the credits (the owner's words, `CARDS`: cards that come up out of the dark and go back into it
  between film bars, embers and shafts of light), whose last two are the dedication to Stevie the Stronger and Lily Belle and the picture of the two of them with Straker (`tools/art/family.mjs`, pack
  `family`: grey till the sun comes up in it; MENU skips to these two and only then past them; try `?ending=family`), and a choice to walk on or go back to the title; between the tale and the ledger comes the morning after (`src/dawn.js`). It plays once a
  journey and marks the save `cleared` (a crown on the title). Try it with `?play=new&ending` (`ending=credits` for the cards).
- **The tale** (`src/lore.js`): the story stage (`storyStage`, 0 to 5 as the lords fall), the plaques he reads with UP
  (`PLAQUES`, each placed by the rule of `tools/lore_spots.mjs`), what the townsfolk and Master Aldric Pell say as the
  tale goes on (`STAGE_LINES`, `KIN`, `PELL`, each once a journey through `save.loreSeen`), the lords' words (`BOSS_LINES`,
  never the Capstan Bull's) and the book's Codex page (`save.codex`). **The V and T rule**: nothing of Tessariel's (her
  name, her blue and gold, the flame, her oaths) is written or said on Velscour's ground, Phobos or the castle; only
  Bellmourn keeps her. `node tools/test_lore.mjs` must report 0 faults.
- **The Gate of Phobos's drawbridge** (`src/gatescene.js`; its pictures are the `gatescene` pack, `tools/art/packs/gatescene.mjs`):
  the leaf is a thing of its own, painted at every angle (no turned bitmap), hung on two chains from the gatehouse and hinged
  on the stone pier (`GATE.leaf`, `GATE.pier` in `src/phobos.js`). Until he has crossed it (`save.gate`) it stands on end and
  its tiles are air. When he comes to the brink with Caldris dead or gone, the scene plays (`SCRIPT`): Velscour's sending (a
  head in scan lines over the moat, its jaw and brow moved by what he says), the two of them at each other, the leaf slipping
  a notch whenever he shouts, the sending torn apart and the leaf let fall. Any button hurries a line, MENU skips to the
  fall. Each speaker has a voice (`speak` in `src/audio.js`). The camera tilts between the speakers where the view is low.
  Nothing stands at the head of the bridge: the landmark plate's centrepiece is not set in that room.
- **Velscour and how the journey ends** (`docs/VELSCOUR.md`: the plan, his moves, the physics he quotes, what is owed to Straker and
  Stevie the Stronger): the last fight is FIVE bodies, a life each (`src/bosses/spire.js` the shell, `src/bosses/velscour/` a module a
  body, an atlas a body), each bigger than the last because somebody has called him small. The talk is films: `src/cine.js` runs one
  (its header has the steps), `src/throne.js` holds the throne room's, `src/keepgate.js` the castle gate's (once a journey, `save.keep`),
  `src/dawn.js` the morning after in Bellmourn (two rooms by day that are never saved to the journey: `passing`). Any button hurries a
  line, MENU skips. Try them: `?practice=spire` (`&film=0` with no talk), `?play=new&room=road`, `?play=new&ending=dawn` or
  `ending=sting`. Bellmourn by day is baked by `node tools/bake_dawn.mjs`.
- **The cutscenes** (`docs/CUTSCENES.md`: the owner's brief, what is done and what is not, every scene, how to build one; keep it up to
  date in the commit that changes a scene): a new journey from the title opens with the prologue (`src/prologue.js`: Velscour's sending
  tells Straker's story over a lantern's pictures, the `prologue` pack; `?play=new&prologue` or `&prologue=<chapter>`). Velscour's
  projector, head and full figure, is `src/sending.js`, for any scene. Look at a film whole with `node tools/film_sheets.mjs <out.png> "<query>"`.
- **The castle's scenes** (`src/castlescenes.js`, scripts in `src/scenes/`; `docs/CUTSCENES.md`: every one of the eighty, who the people are, what
  runs through them): short talks in the rooms as they are, castle and city, once a journey each: Velscour's projector, the rival Lord Ormolu from his boast to his death,
  the wanderers, foes who talk before they fight, and eight of the lords, Caldris first (a held lord wakes when the talk is over: `lord: 1`). In the city Velscour is only ever the head. Never said before the throne room: that Velscour is small ("it is the lens"). Try one with
  `?play=new&scene=<id>` (`&from=-1` from the east; a plain `?play=new` has none), see it with `node tools/film_sheets.mjs <out.png> "scene=<id>"`;
  `node tools/check_scenes.mjs` must report 0 faults, and be run again after a change to a room that holds one. Their people: `tools/art/castle_people.mjs`, their faces built on Straker's own skull (`tools/art/folk/heads_castle.mjs`; keep them so), their things `tools/art/scene_props.mjs`,
  baked by `node tools/bake_packs.mjs castlefolk`.
- **The Hunter's Book and the gold corners** (`src/hunt.js`, `src/feats.js`; their heads have the rules and the prizes). The book's data and portraits (`src/huntbook.js`, `assets/hunt/`) are made from the foes and their atlases by
  `node tools/bake_hunt.mjs`: run it again when a kind is added, repainted, renamed or moved to another area (`--check` must report 0 faults). Every kill goes through `G.deeds` (`src/foes.js`, `src/enemies.js`). A corner is CLEAN (every foe of the
  room down, not a blow taken) or ALOFT (from one winged post to the other, never a foot on the floor): where the posts stand is `src/featrooms.js`, laid by `node tools/check_feats.mjs --write` for the rooms in its `ROOMS_ALOFT`;
  after a change to one of those rooms' grids `node tools/check_feats.mjs` must report 0 faults.
- **The Trials** (`src/trials.js`, its head has the rules; on a journey's own page on the title once he has felled two lords or come to the end of a place): the lords again, one after another on one life, each grown as he has (`src/match.js`), and a race
  through each place against the ghost of his own best run. Played on a COPY of the journey (`G.practice`, `G.trial`): nothing in one may write to the save, and nothing that talks or springs (scenarios, films, the ending) may start in one.
  The races' roads are `src/races.js`, made by `node tools/bake_races.mjs` (`--check` must report 0 faults; run it again after a change to the rooms of a main way).
- **The Second Night** (`src/night.js`, its head has the rules and the numbers; begun on a finished journey's own page on the title, into an empty one, and again after that): he keeps what he is and carries, loses the relics, and everyone is as strong
  against him as the first time and a little over (`save.night`, `G.night`; null in a trial). Who stands where is `src/nightcast.js`, made from the encounter book by `node tools/bake_night.mjs` (`--check` must report 0 faults; run it again after a change to a room's foes or a new kind);
  one of a company may be SWORN (flames over its head: two gold, one blue, three red). The lords' new words are its `LINES`, the opening film `again()` in `src/prologue.js`. Try it: `?play=new&name=666&night`.
- **Secrets** (`src/secrets.js`): a name typed for a new journey may start it otherwise (`SECRETS`, one function of the
  fresh save each). `666` starts him on the warp stone nearest Velscour's throne room with every stone, relic, vessel
  and screen of the map, good arms and harness of that depth, and about the level he would have reached, every lord
  still alive. Try one with `?play=new&name=666`.
