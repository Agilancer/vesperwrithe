# Vesperwrithe — notes for Claude

A 2D pixel-art action RPG in plain browser JavaScript (ES modules, no build step, no dependencies).
The game must keep running on phones (iPhone Safari is the strictest) and with Bluetooth controllers.

- **Art is baked, never hand-edited.** Change the painters in `tools/art/` and run `node tools/bake.mjs`;
  commit the regenerated `assets/`. Follow `docs/ART_BIBLE.md` (master ramps only, one light, no rotated or
  scaled bitmaps, no single-pixel noise).
- Room layers are cut into strips at most 1024 px wide. Keep any single image under 2048 px on a side.
- Rooms live in `src/rooms.js`; the same grid drives collision and the room painter.
- Test with `node tools/shot.mjs "<query>" <out> "<script>"` (serve first: `python tools/serve.py 8410`).
  It must report `no console errors`. Check a phone-sized run too: `... 844 390` with `touch=1`.
- Nothing from the old 3D game comes back, in code, art or layout. The title screen is pixel art drawn on the game
  canvas (`src/title.js`).
- Places must make sense: he walks THROUGH doors and gates (side-on, never past a gate painted on a wall), nothing
  hangs at head height, weapons are swung the way their kind is swung, the dead only claw up out of earth.
- The hero is Jamie: man bun at the back of the crown, buzzed undercut, purple scarf. Keep him that way.
