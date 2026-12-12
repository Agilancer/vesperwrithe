# Vesperwrithe — notes for Claude

A 2D pixel-art action RPG in plain browser JavaScript (ES modules, no build step, no dependencies). The one vendored
library is three.js (`src/vendor/three.min.js`, loaded on demand), used only to turn the doors on their hinges (`src/doors.js`).
The game must keep running on phones (iPhone Safari is the strictest) and with Bluetooth controllers.

- **Art is baked, never hand-edited.** Change the painters in `tools/art/` and run `node tools/bake.mjs`;
  commit the regenerated `assets/`. Follow `docs/ART_BIBLE.md` (master ramps only, one light, no rotated or
  scaled bitmaps, no single-pixel noise).
- The hero's animations can be re-keyed by hand in the animator (`tools/animator/`, see `docs/ANIMATOR.md`). A `.json`
  with `"format": "vesperwrithe-hero-anim"` is a save from it: apply it with `node tools/anim_import.mjs <file>`, then
  bake, test and commit `tools/art/hero_poses.mjs` with `assets/`.
- Room layers are cut into strips at most 1024 px wide. Keep any single image under 2048 px on a side.
- Rooms live in `src/rooms.js`; the same grid drives collision and the room painter.
- Test with `node tools/shot.mjs "<query>" <out> "<script>"` (serve first: `python tools/serve.py 8410`).
  It must report `no console errors`. Check a phone-sized run too: `... 844 390` with `touch=1`.
- Nothing from the old 3D game comes back, in code, art or layout. The title screen is pixel art drawn on the game
  canvas (`src/title.js`).
- Every built doorway holds a door (`src/doorkinds.js` says which kind; `src/doors.js` swings it; pictures painted by
  `tools/art/door.mjs`). SHUT, a door is only ever its edge: a flat 2D side view. It becomes a 3D slab (three.js)
  only while it swings, and it swings only when he WALKS INTO it (never when he just faces it); it shuts behind him.
  It hangs on the room-side face of its post and opens into the room, never covering its own jamb. Generated rooms
  get their doors by themselves (kind by theme, the dread door before a boss); give a hand-made doorway a
  `leaf: { hinge, top, kind?, out?, frame? }` in its `r.door(...)` and leave its leaf off the room painter. Only open
  air (`bare`, `leaf: false`, the woods) has none. A new kind is a painter in `tools/art/door.mjs` plus a line in
  `KINDS`. Candle light is a per-candle patch,
  never baked into the room: use `candlePools` in `tools/art/env.mjs` for a new room's candles.
- Places must make sense: he walks THROUGH doors and gates (side-on, never past a gate painted on a wall), nothing
  hangs at head height, weapons are swung the way their kind is swung, the dead only claw up out of earth.
- The hero is Straker ("Lord Straker" where it reads naturally; Jamie is a townsman of Bellmourn): a small man bun
  at the back of the crown, buzzed undercut, dark-brown hair, stubble, a man's build (square shoulders, a flat chest,
  a coat that falls straight), a slim purple scarf at the neck. Keep him that way.
