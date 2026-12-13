# The Undercroft's art library (13 December 2026)

Castle area 4 (`undercroft`, the vintner's cellars and larders; boss: the Larder Butcher). **258 pieces**: 36 surfaces, 36 parallax strips, 40 ledges, 30 large background
objects, 80 scenery, 12 large showpieces and 48 extras (decals, trim, columns, light fixtures), painted in code (`tools/art/undercroft/`), baked to
`assets/undercroft/<group>/<key>.png` with `assets/undercroft/manifest.json`, **not wired into the game yet**. Every key, size, anchor and use is in the generated
**`docs/UNDERCROFT_CATALOG.md`**. Both critics APPROVED it after three rounds (scale to Straker 64 px, makes sense and looks real, ORIGINALITY: it replaces the generic ChatGPT
textures of `assets/collections/undercroft/`). Usage of every group is as in `docs/ARMOURY_ART.md` and `docs/CLOISTER_ART.md` (surfaces may be 64, 128 or 256 square; extras are scenery-format).
It sits beside the older Undercroft art (`docs/UNDERCROFT_ART.md`: 10 ledges, 10 props, ten 640 x 360 backdrops, already in the game or baked): none of the new pieces duplicates those.

## Signature
Brick barrel vaults, oak casks with hoops and staves, sacking, hams, cheeses, wine-dark purple-brown (wine is never red: it reads as blood), black iron, candle pools in holders.
The twelve large showpieces: vintner_desk, great_tun, butcher_block, wine_alcove, cheese_press, cooper_bench, larder_wall, bread_oven, smoke_rack, bottling_table, larder_cage, vat_stair.

## Composed rooms
`node tools/art/arealib/mock.mjs undercroft <out> scenes` renders `tools/art/undercroft/scenes.mjs`: wine_cellar, larder, cooperage, press_room, bakehouse, cistern_stair.

## Notes
* `butcher_block`'s hung meat clears 90 px over the floor; keep other hung stores and `chain_hoist`-type pieces at 80 px or more.
* `pricket_stand` was renamed `dip_cross` (a cooper's chandelier). Torches are wrapped pitch heads; candles stand in holders.
* The three plaster surfaces (`wine_plaster`, `soot_limewash`, `lath_plaster`) share a flat lilac plaster ground with trowel arcs; they are seam-free but plain, and their stain or patches repeat every 128 px.

## Leftover critic notes (none blocks)
`cooper_tools` is a cluttered hung blob; `large/smoke_rack`'s lower yellow shapes read a little like bottles; `plats/cistern_coping` 5-tile cut has an odd gap; `crate_wall` bottles are small; `edge_brick` herringbone is fine-grained like knitted cloth; the three plaster surfaces are plain (see Notes).
