# The Marble Cloister's art library (13 December 2026)

Castle area 3 (`cloister`, a roofless garden court of white and grey veined marble gone to ruin; boss: the Marble Warden). **258 pieces**: 36 surfaces, 36 parallax strips,
40 ledges, 30 large background objects, 80 scenery, 12 large showpieces and 48 extras (decals, trim, columns, light fixtures). Painted in code (`tools/art/cloister/`),
baked to `assets/cloister/<group>/<key>.png` with `assets/cloister/manifest.json`, **not wired into the game yet**. Every key, size, anchor and use is in the generated
**`docs/CLOISTER_CATALOG.md`**. Both critics APPROVED it after four rounds, judging scale to Straker (64 px), "makes sense and looks real", and ORIGINALITY (it replaces
the generic ChatGPT textures of `assets/collections/cloister/`, which were generator patterns shared across areas).
Usage of every group is as in `docs/ARMOURY_ART.md`; the differences:
* **Surfaces may be 64, 128 or 256 square** (the manifest has w and h). The marble slabs are 128; `compass_rose_inlay` and `bell_medallion_floor` are 256 hero floors with ONE medallion each on plain flags (lay them with plain flags beside them, do not tile them edge to edge across a long room: alternate with `flags_grass` or `gravel_moss`).
* **extras** (`assets/cloister/extras/`): 24 decals (cracks, ivy, moss, petals, weeps, cobwebs...), 12 trim pieces (ledge caps, skirting, arch frame, springer, newel, corbel...), 6 columns (100 to 130 px, `at: floor`), 6 light fixtures with flames (pitch torch, brazier, lantern, candle sconce, garden lamp, votive tray). Same format as scenery (`at`, `layer`, `anchor`, `flames`).
* 12 large showpieces: knight_sarcophagus, tiered_fountain, niche_statue, pergola_bench, windlass_well, arcade_bay, bronze_aviary, garden_pulpit, lily_pool, canopy_tomb, calvary_cross, bellcote_shrine.

## Signature (what makes it its own)
Marble of many kinds (Carrara, giallo, serpentine, rose, black Belgian, travertine) with long veins that cross joints; trefoil and quatrefoil tracery; ivy, roses, lilies, wisteria; bronze; statues; fountains; moonlight.

## Composed rooms
`node tools/art/arealib/mock.mjs cloister <out> scenes` renders `tools/art/cloister/scenes.mjs`: garden_walk, chapter_court, mausoleum, pergola, well_court, bell_gable.

## Notes
* Wisteria racemes and hanging lanterns keep their lowest tips at 90 px or more over the floor (nothing at head height).
* Torches are wrapped pitch heads on bronze brackets; candles stand in holders; flames come from the game, `{flames}` marks where.
* The statues are stone-grey and stiff but read as sculpture; `bigStatue` in `tools/art/cloister/_bgobj_kit.mjs` is the figure painter.

## Leftover critic notes (none blocks)
`giallo_slabs` veins slightly hair-like; the muse's forearm is a straight rod; `canopy_tomb`'s lady is faint at 1x against the dark vault; `knight_sarcophagus` wants a thin outline under the figure;
`inscription_lintel` 3-tile cut garbled (5-tile reads MEMENTO VIVERE); `sack`/`stair_rose_flight` and `wisteria_pergola` racemes repeat; `star_lozenge_vault` gold moons bright; `brazier_coals` flame is the game's own and brighter than the hero.
