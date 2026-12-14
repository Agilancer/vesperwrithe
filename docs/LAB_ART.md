# The Alchemist's Laboratory art library (14 December 2026)

Castle area 7 (`lab`: copper, verdigris and soot-black brick, furnace glow, cold reagent glass, chalk sigils, obsidian). **258 pieces**: 36 surfaces, 36 parallax strips, 40 ledges,
30 large background objects, 80 scenery, 12 large showpieces and 48 extras. Painted in code (`tools/art/lab/`), baked to `assets/lab/<group>/<key>.png` with `assets/lab/manifest.json`,
**not wired into the game yet**. Every key, size, anchor and use is in the generated **`docs/LAB_CATALOG.md`**. Both critics APPROVED it after three rounds, judging scale to Straker (64 px),
"makes sense and looks real" and ORIGINALITY (it replaces the generic ChatGPT textures of `assets/collections/lab/`). Usage of each group is as in `docs/ARMOURY_ART.md` and `docs/CLOISTER_ART.md`.

* **Surfaces may be 64, 128 or 256 square** (manifest has w and h). Patterned walls (`soot_brick_chalk`, `zodiac_copper_sheets`) and floors (`chalk_circle_slate`) are 256 hero tiles with one motif each: lay them beside plain tiles, not edge to edge.
* Copper and bronze are loud on the master ramps: use copper as wall-sized masses (boiler, still, cistern), never on a walking line. Glass and liquids sit below ledge walking rows.
* `homunculus_tank` holds a small grey-pink preserved figure, deliberately inert so it cannot be read as an enemy. Fire glow is baked only inside furnace mouths; `{flames}` marks where the game's flames go (`brazier_coals` is a muffle stove, key kept).
* Existing game props for the lab live in `tools/art/deco/lab.mjs`; this library avoids duplicating them.

## Composed rooms
`node tools/art/arealib/mock.mjs lab <out> scenes` renders `tools/art/lab/scenes.mjs`: still_room, athanor_hall, glassblower, specimen_cellar, obsidian_cavern (dark), study_nook.

## Leftover critic notes (none blocks)
`boot_prints` is still faint; `death_mask` gold slightly bright; `brazier_coals` key should be `muffle_stove`; `firebrick_glaze` flow repeats every 128 px; `copper_nosed` stair is loud; `pipe_riser` valve and `mop_bucket` mop head vague;
`thermo_board` reads a little like a ladder; `reagent_plaster_drips` runs look vine-like; the two dark cavern variants were not reviewed.
