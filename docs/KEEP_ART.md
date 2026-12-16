# The Castle Keep's art library: what exists and how to use it (13 December 2026)

Castle area 19 (`keep`, the lesser lords' halls; bosses: the Three Heralds, then the Black Seneschal). **145 pieces**: 30 parallax strips, 30 surfaces,
30 ledges, 30 large background objects, 50 scenery and **5 large showpieces**, painted in code (`tools/art/keep/`), baked to
`assets/keep/<group>/<key>.png` with `assets/keep/manifest.json`. **Not wired into the game yet.** Every key, size, anchor and use is in the generated
**`docs/KEEP_CATALOG.md`**. Both critics (a 30-year environment veteran and a 30-year props/readability veteran) APPROVED it after two rounds plus
a narrow third check, judging scale to Straker (64 px) and "makes sense and looks real". Usage of every group is exactly as in `docs/ARMOURY_ART.md`
(parallax bands, 64 px surfaces, ledge frames `l m a c r s l2 r2`, bgobj/scenery/large anchors and `at`/`layer`/`flames`): read that first, then this.

## Voice of the Keep
Candle-warm hall stone (`E.hall`) in 8 px courses, oxblood cloth (`E.carpet`), restrained gilt (`E.gold`), black iron, oak; heraldry with the bell device; an infernal
court underneath (hounds, atlas demons, gargoyles). It is lit: warm flames against plum shadow. Walking rows of ledges are oak, stone or black iron; gold and red
stay below the walking row.

## The five large showpieces (`large/`)
`state_bed` (canopied bed, 1.8 Strakers), `great_hearth` (hooded hearth with spit, fowl, cauldron, crane; 3.1; has flames), `refectory_table` (feast laid, two benches, high chair
under a cloth of estate; 1.7; flames), `gallery_screen` (carved oak screen under a minstrels' gallery; the doorway is 44 x 72 with a dim far wall and a half-open leaf; 2.4; flames), `war_table` (map,
model siege, plan chest; 1.8; flame).

## The top-up (16 December 2026): five more showpieces and 22 extras
Large, now ten: `lg_buffet_of_state` (a stepped buffet dressed with plate), `lg_armorial_overmantel` (a wall piece: the lord's arms
with a bell charge between carved pilasters), `lg_minstrels_dais` (a chamber organ, a harp, a music stand on a low dais),
`lg_tapestry_loom` (a high-warp loom with a hunt half woven), `lg_lords_harness` (his armour on its stand, a helm on a chest).
Extras, `extras/<key>.png`: 10 decals (`ex_limewash_patch`, `ex_wine_stain`, `ex_sconce_scorch`, `ex_portrait_ghost`, `ex_cracked_tile`,
`ex_smoke_licks`, `ex_hound_scratches`, `ex_tapestry_dust`, `ex_water_stain`, `ex_runner_end`), 6 trims (`ex_door_frame_oak`: a frame
only, 42 x 72 inside; `ex_linenfold_end`, `ex_egg_dart_cornice`, `ex_picture_rail`, `ex_heraldic_corbel`, `ex_hound_newel`), 4 columns
(`ex_pier_banner`, `ex_oak_post_antlers`, `ex_marble_bell_column`, `ex_hood_springer`) and 2 lights (`ex_torch_bracket`, and
`ex_lamp_corona`: bronze oil lamps on an iron hoop, never candles, hung from the vault). The first 145 pieces were left as they were.

## Composed rooms (recipes)
`node tools/art/arealib/mock.mjs keep <outDir> scenes` renders `tools/art/keep/scenes.mjs`: great_hall, solar, war_room, kitchen, trophy_hall, gallery, each at 640 x 360 with Straker standing in
it. They show which wall/floor/ceiling/parallax/background-object/ledge/prop combinations were judged to work.

## Notes for the builder of the area
* Chandeliers (`ring_chandelier`, `antler_chandelier`) hang: keep the lowest tip at least 96 px over the floor.
* `wall_torch` and `cresset` carry a baked flame (they are real fire in the picture, not breakable candle objects); `oil_lamp`, `bell_lamp` and the large pieces also carry `flames`.
* Front-layer scenery (`dog_bowl`, `firewood`, `log_basket`, `footstool`, `dice_stool`, `hearth_boots`, `foot_warmer`) is at most 40 px: do not stand it where it covers his legs.
* `oriel_bay` hangs from a pendant corbel; mount it so the corbel meets a wall or pier.

## Leftover critic notes (none blocks)
`limewash_damp`, `red_lacquer` and `linenfold` repeat every 64 px (variants inside the tile); `tapestry_stone` shows four identical stags in a grid; `heraldic_tile`, `lozenge_parquet` busy;
`flags_straw` wisps repeat; `gargoyle_row` blocky; `ledger_wall` repeats its shelf rows; `siege_model` tiny; `oriel_bay` pane squiggles read as noise; `hound_pair` joins could be smoother;
`kettle_drums` wants a stand rim; the kitchen bell-board is a wall of near-identical lockers; the walking-row of `corona_deck` pendants are rounded drops, accepted.
