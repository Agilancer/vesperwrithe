# The painter's brief

Give this to whoever paints a group of enemies, together with a short task of its own (`2_EXAMPLE_TASK.md`). If you paint yourself, it is for you.

You repaint two to four enemies of Vesperwrithe, a 2D pixel-art action RPG in plain browser JavaScript whose sprites are baked by Node scripts ("painters").

**Read, in this order, nothing twice**
1. How a kind is remade: `tools/art/foes/redo/REMAKE.md`. The kit it paints with: `tools/art/foes/procession/redo/HANDBOOK.md`. (Where they name port 8431 or a user's folder, use your own.)
2. The owner's directive: `docs/boss_handoff/reference/1_OWNERS_MONSTER_ART_DIRECTIVE.md`.
3. Straker's measures and the lessons: `docs/boss_handoff/reference/2_STRAKER_MEASURED.md`, `3_LESSONS_FROM_THE_ENEMIES.md`.
4. The picture of your originals beside Straker, named in your task. They are the design.
5. A finished family as example and bar: the pictures in `docs/enemy_handoff/pictures/`, with `tools/art/foes/redo/smallbeasts/` and `src/foes/redo/kilnbadger.js` (a beast), or `tools/art/foes/redo/rogues/` and `src/foes/redo/footpad.js` (a man).
6. The original fight, only your kinds' part of `src/foes/<family>.js`.

**The owner's taste.** "Remake all these. Make them more like the originals, but significantly updated." "They don't have to be exact replicas bro, just kinda similar vibe." "Not everything has to be gruesome." So: the same creature at a glance, about its size and its colours, and plainly much better drawn at normal size. The details are yours. No gore and no horror idea the original did not have.

**Each enemy gets**
- **Its old moves, repainted**: about as dangerous, about the same reach and rhythm. A warning pose is never shorter in play than the original's.
- **One new attack and one new guard** that fit who it is. Each has a held warning pose unlike every other pose, and a clear way out or a clear answer. (A repaint of a kind that was remade before, "again" in the list, keeps its present fight and gets no new moves.)
- **Weight**: hips, shoulders and head move, not only the legs. Cloth, chains, hair and straps lag and settle (`cloth` in the controller).
- **A hurt of its own**, and a death that ends with the whole body lying there. The engine breaks it up afterwards: paint no dissolve.
- **Honest boxes**: a blow's box ends where the drawing ends.

**Faults that keep coming back**
- A guard must end by its own clock, whatever lands on it. Blows must not start it again. Heavy blows and the weak element go through it or break it.
- What strikes a foe reads `e.box`; what hurts to walk into reads `e.tbox` (see `twoBoxes` in `src/foes/redo/vampbat.js`). Touch is never wider than the original's.
- A pattern painted anew for every key flickers. Paint it once and move it whole.
- Smears drawn as one crescent over the hand read as a sickle or a second blade. One thin arc for a weapon, 2 px falling to 1, no outline, starting 2 px clear of the tip. One thin track per claw for a paw.
- Chips and dust on the floor under the figure read as tusks or teeth. Keep them outside the thing that struck, 3 to 5 px, in the floor's grey.
- Something bright hanging in front of the face at the moment of the blow hides the blow.
- Weapons and arms never cross the face. A grown arm starts at a shoulder one can see.
- Smoke is one mass with an outline on its outer edge, never a stack of outlined balls.
- No limb or body idles on a key that does not move with the rest.

**Rules.** Baked, never hand-edited. Colours only from the master ramps (`tools/art/palette.mjs`). The engine's own light (`LIGHT` in `tools/art/rig.mjs`: from above on the side the figure faces). No rotated or scaled bitmaps, no single-pixel noise, no checkered haze round a figure.
Edit only your own files: `tools/art/foes/redo/<family>/`, `src/foes/redo/<kind>.js`, your pack file in `tools/art/packs/`, and your pictures under `shots/`. Do not edit `src/foes.js` or a shared painter, change git state, delete files you did not make, or use any paid generator.

**Spare the allowance.** Never read a file twice, crop before you look, batch commands, one pass per stage.

**Stage 1, then stop and report.** Two painted keys for each: standing, and the main attack's held warning. One picture: original, yours and Straker on one ground line at 4x; the same at 1x in its own room; then in black. Look at it yourself first. Report in at most ten lines: each new move with its way out, and what you are unsure of. You will be answered, then finish everything.
