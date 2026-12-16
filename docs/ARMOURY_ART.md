# The Armoury's art library: what exists and how to use it (13 December 2026)

Castle area 10 (`armoury`, the garrison's hall and forge; boss: the Twin Castellans). 145 required pieces plus extras, painted in code
(`tools/art/armoury/`), baked to `assets/armoury/<group>/<key>.png` with `assets/armoury/manifest.json`, **not wired into the game yet**.
Every key, size, anchor and use is in the generated table **`docs/ARMOURY_CATALOG.md`**. Both critics (a 30-year environment veteran and a
30-year props/readability veteran) APPROVED it after three rounds, judging scale to Straker (64 px) and "makes sense and looks real".

## The groups
| group | count | file | how to use |
|---|---|---|---|
| parallax | 30 | `parallax/<key>.png`, 512 wide, 160 to 256 tall | scrolling bands, wrap left-right. 20 are opaque back-walls: bottom edge on the floor line, tile in x with a slower scroll than the room. The rest are silhouettes (alpha above): put them behind the opaque band, slower still. Masonry in them is 8 px courses or finer. |
| surfaces | 30 | `surfaces/<key>.png`, 64 x 64, tile both ways | manifest `kind`: `wall`, `floor`, `ceiling`, `stair`. Walls are 8 px courses (the castle's norm); every stair texture has one 16 px rise (four to the tile). |
| plats | 30 | `plats/<key>.png` = eight 16 px-wide frames in a row: `l m a c r s l2 r2` | the row's top is the walking line. Lay a run of n tiles: n=1 `s`; else `l`, then `m`/`a` alternating, `r` last, and for odd n of 3+ the middle tile is `c` (`layPlat` in `tools/art/plats.mjs` is the reference). Manifest `h` = height; `chain: true` kinds hang from the vault on a chain pair (draw `chainTile()` upward from each end) and need `ceil(h/16)` rows of air under them. |
| bgobj | 30 | `bgobj/<key>.png`, cropped to its pixels, anchor = bottom centre | monumental background objects (a siege tower is 4.8 Strakers). Draw in the back layer behind the room's props; manifest `strakers` says the height. `swordchandelier` hangs: its lowest tip must be at least 96 px over the floor. Several are under 100 px tall (bombard, ballista, anvilblock, bellows, shotpyramids): they were padded in the painter, the bake crops. |
| scenery | 50 | `scenery/<key>.png` + manifest | hand-scale props. `at`: `floor` (stand on the floor, anchor bottom centre), `wall` (foot 32 to 96 px over the floor, default 48; the engine uses 2 to 6 rows), `ceil` (hangs from the vault, anchor top centre; the engine keeps 96 px clear under it). `layer: 'front'` is drawn over Straker and is at most 40 px. `flames: [[x, y]]` marks where a live flame (the game's own) goes. Polearm stands are 76 to 104 px tall. |
| large | **5 required** (50 exist) | `large/<key>.png` + manifest | showpiece set pieces. The five that passed both rounds as the headline set: `forge_hearth`, `great_ballista`, `rack_two_storey`, `siege_ram`, `plate_niche` (plus `quintain_yard`). The other 44 are extras from an earlier miscount (the owner asked for 5, not 50); they received round-1 fixes only and may be pruned or used freely, but only the headline set is critic-approved. |
| extras | 22 (top-up, 16 December 2026) | `extras/<key>.png` + manifest | the run's tiered extras: 10 decals laid flat on a wall or floor (`ex_forge_scorch`, `ex_quench_stains`, `ex_spark_fan`, `ex_rust_bloom`, `ex_soot_licks`, `ex_whetstone_grit`, `ex_sledge_drag`, `ex_cracked_flag`, `ex_lamp_oil_stain`, `ex_chalk_pattern`), 6 trims (`ex_iron_door_frame`, `ex_oak_lintel`, `ex_iron_skirting`, `ex_plate_end_cap`, `ex_oak_corbel`, `ex_boss_newel`), 4 columns and piers (`ex_spear_collar_post`, `ex_bell_column`, `ex_shield_pier`, `ex_armour_peg_post`) and 2 lights (`ex_forge_torch`, `ex_crane_cresset`, with `flames`). The earlier pieces were left as they were. |

## Layering a room (see the six composed rooms)
`node tools/art/arealib/mock.mjs armoury <outDir> scenes` renders `tools/art/armoury/scenes.mjs`: forge_hall, drill_yard, arms_gallery,
siege_store, barracks, battlement, each at the game's real 640 x 360 proportions with Straker standing in it. Order back to front: wall
surface (darker than anything touchable), parallax bands, ceiling surface, bgobj, floor surface, ledges (a jump reaches about 90 px:
place ledges 56 to 88 px over the floor or another ledge), props, hero. The mock dims back layers; the game's own back layer should too
("the back wall stays two or three steps darker than anything you can touch").

## Scale to Straker (the owner's rule; the numbers the art was built to)
64 px tall, 26 wide; a tile 16; a doorway 72 x 44; the back wall in 8 px courses; a table top 34 to 40; a lance about 104 to 130; a
shield 22 to 26; an anvil 32 long. `node tools/art/arealib/sheet.mjs armoury <group> <out>` draws him beside every piece at true size,
`node tools/art/arealib/check.mjs armoury all` checks seams, ramps and SCALE flags.

## Wiring it into the game (not done; for whoever builds the area)
1. Load `assets/armoury/manifest.json`; per group, the PNGs are separate files (like `assets/backdrops/undercroft_*.png`), or add them to
   `tools/bake.mjs` as atlases (`deco_armoury` already exists with 25 older props: new scenery can join it via `tools/art/deco/armoury.mjs`
   `decoPack`, keys `k`, `at`, `layer`, `flame`).
2. Ledges: `tools/art/plats.mjs` and `tools/art/tiles.mjs` bakeTheme take kinds from `tools/art/plats/<area>.mjs` (`export default () => kinds`,
   `export const chain`); `tools/art/armoury/plats.mjs` has exactly that shape, so copy or re-export it to `tools/art/plats/armoury.mjs`
   and the generated rooms will pick the kinds up as for the Undercroft.
3. Parallax/backdrops: see the end of `docs/UNDERCROFT_ART.md` for how backdrops can be drawn behind a room's `back` layer.

## Leftover critic notes (none blocks)
`tapestries` and `knight_frieze` cycle across the 512 join; `barrack_rafters` A-frames read as pylons; `hanging_curtain` has thin chains;
`tower_skyline` and `bell_turrets` are near twins; `bellowsboard`'s leather folds are faint at game scale; `drill_yard`'s cobble motif
repeats every 64 px (quietly); `iron_grilles` flames are the most saturated pixels on a far layer; `horsebarding`'s croupiere reads as a ball.
