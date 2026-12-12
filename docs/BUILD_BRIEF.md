# Build brief for the castle's foes, bosses, arms and spells

The owner's brief: hundreds of new and unique monsters that fit their areas (the genre's classics are the
reference: armoured knights that throw axes in arcs, snake-haired heads that come in waves across the screen,
skeletons that throw bones and fall apart, and so on), a huge unique boss fight for every area with an arena made
for that boss, 800 unique weapons across the weapon types plus armour, rings and other equipment, 30 spells with
spectacular effects. Every batch passes three veteran critics (pixel art, animation, character and enemy design)
before it merges.

**Original work only.** Use the genre's archetypes freely, but every name, design, sprite and pattern must be this
game's own. Copying any existing game's sprites, character designs, names or distinctive layouts is not allowed.

## Rules that are never broken (from CLAUDE.md and docs/ART_BIBLE.md: read both first)

* Art is baked, never hand-edited: painters in `tools/art/`, baked by `node tools/bake_packs.mjs [filter]` (packs only,
  fast) or `node tools/bake.mjs` (everything). Master ramps only (`tools/art/palette.mjs`), one light (upper left),
  no rotated or scaled bitmaps (draw every angle and every size on the grid; mirroring is fine), no single-pixel
  noise, selective outlines, readable silhouettes at 1x on a phone. The only transparency is dithering
  (`veil()` in src/assets.js): no alpha blending.
* New ramps: append them at the END of `tools/art/palette.mjs` in one export block named for your part
  (for example `export const FOES_DEAD = { ... }`), hue-shifted like the rest. Do not edit existing ramps.
* Every image at most 2048 px on a side; prefer atlases of at most 1024 x 1024 (phones). Frames are trimmed.
* Places must make sense: the dead only claw up out of earth (only `spawn: 'earth'` on earth floors; elsewhere they
  walk in or are already there), nothing hangs at head height, weapons are swung the way their kind is swung,
  doors and gates are walked through side-on.
* The hero is Straker (a small man bun at the back of the crown, buzzed undercut, purple scarf). He is 54 px tall, jumps about
  70 px (about 130 with the second jump). One map cell (one screen) is 30 x 17 tiles of 16 px (480 x 272).
* Phones (iPhone Safari is the strictest) and Bluetooth controllers must keep working. No per-frame allocations in hot
  loops, no huge canvases, nothing that needs a keyboard.

## How the game is put together (read these files)

* `src/foes.js`: the foe core. Its header is the FAMILY MODULE contract: kinds, stats at depth 0, spawn modes,
  weak / resist, and `F`, the helpers a family uses (walk, jump, fly, strike, shoot missiles, spawn others, anims).
* `src/foes/<family>.js`: one module per family (stubs now). `src/foes/index.js` registers them; kind ids must be
  unique across every family. The castle builder (`src/castle.js`) puts an area's kinds in its rooms automatically
  from each kind's `areas`, a few kinds to a room; flying kinds also go up shafts; `spawn: 'place'` kinds are set in
  rooms as sentries.
* `src/bosses/index.js`: the BOSS MODULE contract and the ARENA builder (`arena(r, A)`), and the fixed arena sizes
  (SHAPES, in map cells). `src/bosses/<area>.js` are stubs. A boss sleeps until its arena's portcullis falls (or,
  for the road and the hall, until he walks into its `field`), shows its life bar, and on death opens the arena.
* `tools/bake_packs.mjs`: how a family's painter (`tools/art/foes/<family>.mjs`), a boss's painter
  (`tools/art/bosses/<area>.mjs`) or another pack (`tools/art/packs/<name>.mjs`) is baked into a lazy atlas.
* `tools/art/px.mjs` (Img, Atlas, ramps), `tools/art/rig.mjs` (skeletal rigs rasterised straight onto the grid with
  banded ramp shading and selective outline: how the hero and the risen dead are animated), `tools/art/zombie.mjs`
  (a whole family done this way: rig, poses, timing, meta), `tools/art/hero.mjs` (the hero and his weapons),
  `tools/art/env.mjs`, `tools/art/tiles.mjs` (the 18 area tilesets).
* `src/state.js` (WEAPONS, saves), `src/gear.js` (armour, cloaks, boots, rings, spells, familiars), `src/magic.js`
  (equipment sums, casting, things in flight, loot), `src/player.js`, `src/enemies.js`, `src/ui.js` (pause book).

Areas, their depth (lv) and look, in castle order: road and hall (lv 0, hand-made: `src/rooms.js`), cloister 0
(white marble arcades), undercroft 1 (larders, barrels, earth), chapel 2 (stained glass, pews), stacks 3 (endless
shelves), lab 4 (verdigris, retorts), aqueduct 5 (water, sluices), ossuary 6 (bone niches, earth), armoury 7 (racks,
banners), conservatory 8 (glasshouse, earth, thorns), menagerie 9 (cages, earth), mirrors 10 (gilt, red damask,
mirrors), foundry 11 (iron, lava), clock 12 (brass gears), observatory 13 (ice, stars, telescopes), ramparts 14
(night sky, battlements, outdoors), oubliette 15 (every room dark), keep 16 (red stone, banners), spire 17
(violet, the Dark Lord). The contact sheet of every tileset: run `node tools/art/tiles_preview.mjs`.

## Testing

```
python3 tools/serve.py 8410 &                                      # once
node tools/bake_packs.mjs foe_bones                                # bake just your pack
node tools/shot.mjs "room=ossuary_0&abil=all" /tmp/x/s "wait:60 shot" 960 540    # must say: no console errors
node tools/shot.mjs "room=ossuary_0&abil=all&touch=1" /tmp/x/p "wait:60 shot" 844 390   # a phone
node tools/check_castle.mjs                                        # every way in every room still reachable
```

`&room=<id>` starts in any room (`node -e` over ROOMS lists them: ids look like `chapel_42`; boss arenas have
`kind === 'boss'`), `&abil=all` grants every relic, `&x=&y=` (tiles) places him. A `shot.mjs` step list is split
on spaces, so put any test code in a module file in the repo root and run `eval:import('/my_test.js')` (the module
can import `/src/foes.js` and call `F.spawn(kind, x, y, { lv })` to stage a foe beside him). Delete such files
before committing. Look at every screenshot you take; check desktop and phone.

## Delivering

* Work only in the files your part owns. Do not edit `src/foes.js`, `src/foes/index.js`, `src/bosses/index.js`,
  `src/enemies.js` or `src/castle.js` unless your part says so; if the core truly lacks something, add the smallest
  additive change, mark it `// core:` and list it in your report.
* Do not commit `assets/`: the lead re-bakes everything once after merging every part. Commit your source (painters,
  modules, docs) on your worktree's branch, with this at the end of the commit message:

  ```
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01WkKtUDSpQWAhw8wAxJL628
  ```
* Leave a contact sheet of everything you made (every frame of every animation, at 2x or 3x, labelled) and a few
  in-game screenshots (desktop and phone) in `/tmp/claude-0/s/590596291414/scratchpad/<your part>/`. The critics
  judge from those and from the game.
* Report: what you made (counts), the files, any `// core:` changes, what you could not finish.
