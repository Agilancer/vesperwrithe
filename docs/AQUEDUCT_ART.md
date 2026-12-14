# The Aqueduct's art library (14 December 2026)

Castle area 8 (`aqueduct`: wet grey-blue stone, moss, lime crust and rust, oak and iron works; water drawn as flat bands and falling threads, never gradients). **260 pieces**: 36 surfaces, 36 parallax strips,
42 ledges (12 chain-hung), 30 large background objects, 80 scenery, 12 large showpieces and 48 extras. Painted in code (`tools/art/aqueduct/`), baked to `assets/aqueduct/<group>/<key>.png` with
`assets/aqueduct/manifest.json`, **not wired into the game yet**. Every key, size, anchor and use is in the generated **`docs/AQUEDUCT_CATALOG.md`**. Both critics APPROVED it after two rounds, judging scale to Straker
(64 px), "makes sense and looks real" and ORIGINALITY (it replaces the generic ChatGPT textures of `assets/collections/aqueduct/`). Usage of each group is as in `docs/ARMOURY_ART.md` and `docs/CLOISTER_ART.md`.

* **Surfaces may be 64, 128 or 256 square** (manifest has w and h). `tide_ashlar` (256) is the one plain ashlar; the others use different construction (voussoir rings, opus incertum, through-slabs, stretcher courses). `sluice_wheel_medallion` is a 256 hero floor: lay it beside plain flags.
* Water stays in basins, channels or against walls; the pools are dull banded blue with thin teal glints (never flat teal blocks). Walking rows of ledges are stone, oak, iron or wet timber, with water and foam below them.
* The ledge count is 42 (not 40): `rope_sling_deck` and `pulley_block_deck` were added for chain-hung variety. Mount wall pieces at least 48 px up; the tallest (56 to 74 px) belong on the back layer, not in his path.
* Dark parallax silhouettes sit about 12% lighter than the ground; judge them over a lit wall.

## Composed rooms
`node tools/art/arealib/mock.mjs aqueduct <out> scenes` renders `tools/art/aqueduct/scenes.mjs`: arcade_channel, sluice_room, waterwheel_race, lock_chamber, drowned_culvert (dark), pump_cistern.

## Leftover critic notes (none blocks)
`tufa_pitted` repeats a pit group on a short period; `slime_film_sill` drips are regular; `river_god_fountain` crown is blocky and the urn weak; `cormorant_post` wants a beak hook; `lime_lump` and `lime_crust` are pale heaps (do not place on a walking line);
`channel_brick_stretcher` is busy at 64 px; superseded painters remain as dead code in `_surfaces_a..c.mjs`; the rope_sling_deck and pulley_block_deck ledges were not opened by Critic B; the two other dark culvert variants were not reviewed.
