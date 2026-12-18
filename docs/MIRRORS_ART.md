# The Gallery of Mirrors' art library (18 December 2026)

Castle Velscour wing `mirrors` (castle area 13, sphere 4; Shade Step; its boss the Reflection is not drawn here).

A long state gallery walled in MIRRORS, reached over a crumbling bridge from the Menagerie and by an iron seal from the Foundry:
- silvered glass in bays between pilasters, foxed, clouded and cracked in stars;
- a mirror maze of partitions;
- mirrors veiled in black crape;
- smoked-glass mosaics;
- black lacquer and SILVER leaf (never gilt);
- etched Venetian borders.

The rule of the place: a mirror shows a DIM, INVERTED, COOLER ghost of the room (a darker band, the shapes flipped), never the hero and never a bright copy. Moonlight comes from the upper right through tall windows.

**170 pieces (Tier M)**:
- 22 parallax strips;
- 25 surfaces: 11 walls, 8 floors, 6 ceilings;
- 18 ledges, 5 of them chain-hung;
- 13 large background objects;
- 60 scenery;
- 9 large showpieces;
- 23 extras.

The pieces are painted in code in `tools/art/mirrors/` and baked to `assets/mirrors/<group>/<key>.png`, with `assets/mirrors/manifest.json`. **They are not wired into the game yet.** Every key, size and use is in the generated **`docs/MIRRORS_CATALOG.md`**. The brief is `docs/briefs/art-mirrors.md`.

## Review status: three critic rounds, approved with one layout rule
The library passes every automated check:
- `check.mjs` reports 0 problems and 0 scale flags in every group;
- `islands.mjs mirrors` reports 0;
- `review.mjs value mirrors all` reports 0 over the yardstick.

Both critics (`docs/briefs/area-art-critics.md`) said REVISE in rounds 1 and 2. In round 3 (18 December 2026) Critic 1 said APPROVE. Critic 2 approved everything but `mi_bay_broken`, which closes with the layout rule below (one of the two fixes Critic 2 offered).

The rounds fixed these:
- **Round 1:**
  - the wing's silver, black and glass buried under brown, mustard and plum fills (Dukes' Row's plum, the Keep's gilt);
  - glints marching diagonally and stars stamped in every plate;
  - friezes repeating every 128 px up the wall;
  - walking lines that read as a steel rail and a mustard picket;
  - four ledges on one support drawing that ended in air;
  - warm silhouettes with no lit rim, and rows of identical arches;
  - pieces that read as other things: greenhouse glazing, pinstripe, bark, pyramid studs, lit windows, a tray, a grater, a curtain, a clock, a disco ball, a set square, a spider, roots, a cannon, a syringe and a ruined chimney.
- **Round 2:**
  - a second curtain rod hung under the first hem on a tall wall;
  - the bay walls' ghosts forming rows of dark windows every 128 px;
  - a stamped pale zone in the mosaic;
  - floating shard-like losses in `par_silvering_shop`.

## Layout rules
- **`mi_bay_broken` is a variant of `mi_bay_wall`.** It shares the bay wall's grid and edges. Lay it only as single 128 px tiles inside `mi_bay_wall` runs: at most two per 512 px, at irregular x, never side by side. Its lost plate sits at the same height in every tile.
- **`mi_veiled_crape` is folds only.** Its rod and rings belong to the room: hang it under `mip_crape_cornice` or `ex_mirror_cornice`.

## Left for the next iteration (the critics' own list)
- **Surfaces:**
  - `mi_veiled_crape`'s glass slit sits at the same height in every 128 px tile.
  - `mi_floor_bridge_masonry` repeats two chips.
  - `mi_floor_glass_boards`' shards lie in the joist void, not on the boards.
  - `mi_floor_glass_block`'s body is empty.
  - `mi_ceil_smoked_lantern` reads as a jail grille.
  - `mi_ceil_mirror_coffers` repeats a door-like panel and an eye-like crack every 128 px.
- **Ledges:**
  - `mip_console_table`'s brackets share the cornice's console silhouette.
  - `mip_window_seat`'s cushion is the most saturated thing on any ledge.
- **Background objects:**
  - `mib_lowered_chandelier`'s round drops read faintly as grapes.
  - `mib_maze_corner`'s reflection reads as scrawl.
- **Parallax:**
  - `par_portrait_backs`' canvas reads as wood.
  - `par_sil_hung_frames`' thin frames go busy over the colonnade.
  - `par_mirror_maze`'s partitions stand at a near-even pitch.
- **Props:**
  - `sw_turned_portrait` reads as a dark painting.
  - `sw_bell_pull`'s crossbar can read as a sword hilt.
  - `lg_catoptric_cabinet`'s nested frames read as "PI".
  - `sf_sheeted_frames` is the brightest prop (72/115).
  - Check the tilted frames of `sw_crooked_frame` and `par_broken_gallery` for doubled pixels.

## What makes it the Gallery of Mirrors
* **Silver, black lacquer and glass.** Lacquer is `ENV.deep` / `HERO.iron`, silver `HERO.steel`, masonry `ENV.stone`. Brown appears only on raw timber.
* **The ghost, not the hero.** Every mirror carries a darker, flipped, cooler band of the room, with at most two glint groups per tile, each inside one plate.
* **Bays that stack.** The bay walls (`mi_bay_wall`, 128 x 256) have three plates per bay on their own fillet heights, with one ghost band per bay at a different height in each bay.
* **One Velscour, no moon.** `par_sil_castle` is the Approach's single design, imported read-only.
* **The bell device.** `mip_frame_top` carries a 12 px bell; it appears on `sw_bell_plaque` and `mib_glass_bell` too.

## Scale and light
- **Doors:** `ex_door_frame` frames a 42 x 72 opening.
- **Tall pieces, on purpose:** the bgobj landmarks run up to 5.2 Strakers (`mib_great_mirror` 168 x 332, `mib_lowered_chandelier` 208 x 320). `lg_cheval_glass` is 72.
- **Lit pieces** (`flames`), each flame about 73–93 px over the floor, or hung:
  - wall: `sw_bras`, `ex_mirror_sconce`;
  - hung: `sc_bowl_lamp`, `sc_gas_pendant`, `ex_crystal_lantern`;
  - floor: `lg_candle_stand`, `ex_floor_candelabrum` (one candle unlit);
  - console: `lg_girandole_console`.
  - No glow is baked into any piece.
- **Chain-hung ledges** (`chain: true`, `ENV.iron`): `mip_chain_chandelier_ring`, `mip_chain_hung_frame`, `mip_chain_glass_shelf`, `mip_chain_lantern_gallery` and `mip_chain_bridge_segment`.
