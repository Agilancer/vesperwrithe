# The Long Library's art library (13 December 2026)

Castle area 6 (`stacks`, the library of the castle: dark oak shelving, leather, brass, parchment, green-glass lamps and amber light, ladders, globes, star charts).
**258 pieces**: 36 surfaces, 36 parallax strips, 40 ledges, 30 large background objects, 80 scenery, 12 large showpieces and 48 extras. Painted in code (`tools/art/stacks/`),
baked to `assets/stacks/<group>/<key>.png` with `assets/stacks/manifest.json`, **not wired into the game yet**. Every key, size, anchor and use is in the generated
**`docs/STACKS_CATALOG.md`**. Both critics APPROVED it after three rounds, judging scale to Straker (64 px), "makes sense and looks real", and ORIGINALITY (it replaces the
generic ChatGPT textures of `assets/collections/stacks/`). Usage of every group is as in `docs/ARMOURY_ART.md` and `docs/CLOISTER_ART.md`.

* **Surfaces are 64, 128 or 256 square** (the manifest has w and h). The book-spine walls (`spines_folios`, `spines_octavos`, `spines_ladder_rail`, `glass_cases`) are 256 tiles with different shelves, so they do not stamp.
* Ledges that carry books keep the walking line on the plank, never the spines. Lamp pools are per-lamp patches (see `candlePools` in `tools/art/env.mjs`), not baked into rooms.
* Extras: 24 decals, 12 trim pieces, 6 columns, 6 light fixtures (`{img, flames}`).

## Composed rooms
`node tools/art/arealib/mock.mjs stacks <out> scenes` renders `tools/art/stacks/scenes.mjs`: gallery_bay, map_room, card_hall, press_room, reading_dome, spiral_gallery.

## Leftover critic notes (none blocks)
`scholar_brazier` has a tan block beside the bowl that could be clearer as a lid; the top balustrade of `spiral_stair` is bare pickets; `bell_post` could use a base plate and second brace so it does not read as a gibbet;
`hourglass_frame` sand reads as two tones; `lead_light_sill` is the most saturated ledge face (check against the wall in game); `lamp_hang` has no flame inside the glass; `compass_inlay` reads a little like wheels;
`sil_gallery` has faint staircase lines; `bust_row` faces are plain.
