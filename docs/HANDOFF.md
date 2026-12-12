# Vesperwrithe handoff

Written 11 December 2026, at the merge of the 2D rebuild (branch `pixel-rebirth`). Read this first if you are
picking the project up, human or Claude.

## 1. Where things stand

Vesperwrithe was a 3D game. It was gutted to its title screen and rebuilt as an original 2D pixel-art action
RPG in the tradition of the late-90s gothic exploration platformers. Nothing from the 3D game remains except
`src/title.js`, `src/title.css` and `assets/ui/logo.webp`. The repository went from about 2 GB of 3D assets to
about half a megabyte of baked pixel art.

**What is playable now: the first slice.**

| | |
|---|---|
| Areas | The Vesper Road (forest track, graveyard, broken bridge, chapel terrace, drawbridge, gate) and the Grand Entrance (two-storey hall, great stair, gallery, undercroft, chandelier ledges, the cracked Passing Bell) |
| Hero | Jamie, about 64 px: man bun at the back of the crown, buzzed undercut, stubble, long dark coat with gold hem, oxblood boots, simulated purple scarf. About 34 animations (idle, run and run start, turns, skid, jump / apex / fall / pre-land, three landings, crouch in and out, backdash hop, hurt, flinch, death in the air then on the ground, and slash / heavy / thrust / stab each standing, airborne and crouching) |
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
  `?weapon=` equip one thing for a test. Gear never changes how Jamie is drawn.
* The library (`library()` in `src/rooms.js`, painted by `tools/art/library.mjs`) opens off the hall gallery's east
  door. Its librarian is an `npc` entity (`who: 'librarian'`, art in the `npc` atlas). Up at his desk opens the shop
  (`src/shop.js` for stock, prices and the deal; `openShop` / `updateShop` / `drawShop` in `src/ui.js`). Prices come
  from one `worth()` for the whole castle; he pays 40 %. Selling takes a second press. Sold things go on `save.shelf`.
* Jamie's hair is dark brown (`HERO.hair` and `HERO.buzz` in `tools/art/palette.mjs`), no longer ginger.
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
* **Doors swing in 3D.** Every doorway with `leaf: { hinge, top }` (src/rooms.js) holds an oak leaf that is a slab
  rendered with three.js (`src/vendor/three.min.js`, r187, bundled and minified once with esbuild, about 130 KB
  gzipped, imported only when the game boots). `src/doors.js` keeps the room on the picture plane z = 0 seen from
  `DCAM` = 330 px, so a shut leaf, square to the picture and hung on its near edge, is a wedge in perspective. It
  creaks open as he walks up to it (he is held at a shut leaf), lies flat over the doorway while he passes, and the
  door he comes out of slams shut behind him (dust, a small shake). Faces come from `tools/art/door.mjs` (`door`
  atlas, four light bands each); textures are sampled nearest and colour management is off, so the pixels stay in
  the palette. Without WebGL a door is drawn flat. The painted leaves in the room art are gone.
* **Candle light is not baked into the rooms any more.** `candlePools` (tools/art/env.mjs) lights each candle's
  pool on its own and bakes it as a patch (`pools` atlas, `rooms[id].pools`), drawn over the back and tiles layers
  only while that candle stands (`drawPools` in src/enemies.js). Pools, the runtime glow discs (`drawLights` in
  src/fx.js, now odd-sized with the checker keyed to the world grid) and soot are centred on the flame.
* A ledge must never sit under a solid ceiling closer than his height (54 px): he cannot land on it and it traps
  him. The undercroft's way up was rebuilt for this reason.

* The road gate is passed THROUGH: a front-layer near jamb hides him as he steps off the drawbridge, and the
  portcullis hangs out of its slot in the gateway head with solid points (tile 145,6). Never paint a gate on a back wall.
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
  `ttap:B` for jump attack dash menu, `stick:dx,dy` / `stick:off` for the thumb stick (CSS pixels from where
  the thumb lands), and `tapat:x,y` (logical pixels) for the pause book.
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
* `icon.mjs`: the game's icon, one 32×32 picture (Jamie's head in profile against the moon, the castle's
  spires behind) written to `assets/icon/` as the 32 px favicon and whole-pixel blow-ups for the home screen
  (180, 192, 512). `index.html` links them and `assets/manifest.webmanifest` (it lives in `assets/` because
  Pages only publishes `index.html`, `src` and `assets`). Preview: `node tools/art/icon.mjs [outDir]`.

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
* Baked light pools stay lit after a candle is broken.
* Stair treads sit up to 4 px off the collision ramp.
* The thrust lunge moves the sprite but not the hurt box.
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

* Jamie keeps his man bun at the back of the crown, the buzzed undercut, and the long **purple** scarf.
* Lots of blood, gore and severed limbs when enemies die.
* Detailed sprites at about 64 px for the hero; award-level pixel art that nobody would take for filler.
* Controllers over Bluetooth (Xbox, PlayStation, 8BitDo Micro) on desktop and phone, always.
* The map is the genre's classic grid of screens. The final boss is the Dark Lord Velscour, in his throne
  room at the top of the tower above the keep of Castle Velscour.
* Everything original: no copied characters, sprites, maps or music.
