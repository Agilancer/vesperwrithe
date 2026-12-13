# The Royal Chapel's art library (13 December 2026)

Castle area 5 (`chapel`, a vaulted chapel of oak, white and blue-grey stone, stained glass, brass, oxblood, lilies, bells and ravens). **258 pieces**: 36 surfaces, 36 parallax strips,
40 ledges, 30 large background objects, 80 scenery, 12 large showpieces and 48 extras. Painted in code (`tools/art/chapel/`), baked to `assets/chapel/<group>/<key>.png` with
`assets/chapel/manifest.json`, **not wired into the game yet**. Every key, size, anchor and use is in the generated **`docs/CHAPEL_CATALOG.md`**. Both critics APPROVED it after three rounds,
judging scale to Straker (64 px), "makes sense and looks real" and ORIGINALITY (it replaces the generic ChatGPT textures of `assets/collections/chapel/`). Usage of each group is as in
`docs/ARMOURY_ART.md` and `docs/CLOISTER_ART.md`.

* **Surfaces may be 64, 128 or 256 square.** The 256 tiles (`effigy_slabs`, `saints_plaster`, `reredos_niches`, `oak_bell_wainscot`, `angel_roof_panels`, `raven_corbel_table`) carry varied figures; the effigies are drawn about 2.3 times life size so heads and hands read; lay them as floor or wall bands, not across a whole room.
* Blue and red are confined to glass; gold sits on brass and fillets, never on the walking row. The glass floor decals are low-saturation light patches, not pickups.
* The ravens in the art are stone or bronze (inert), so they cannot be mistaken for the chapel's enemy birds. A `corona` prop already exists in `deco/chapel.mjs`; this library's hung light is `oil_cup_chain`.
* Some old first-draft painters remain unused in `_plats_a/c/d`, `_surfaces_a..f` (the live ones are `_plats_fix.mjs`, `_surfaces_g.mjs`, swapped in by key).

## Composed rooms
`node tools/art/arealib/mock.mjs chapel <out> scenes` renders `tools/art/chapel/scenes.mjs`: nave, choir, crypt_stair (dark), bell_tower, chantry, vestry. `extras` are not placed by the mock.

## Leftover critic notes (none blocks)
`abbess_tomb` effigy reads a little armour-like (add a wimple fold, drop the sabaton feet); `oil_cup_chain` cups want a flame in each; `spiral_stair` only half reads as a spiral; `rood_beam` crucified figure is thin;
`hammerbeam_bay` trusses stand without a wall; `weeping_angel` face and arm are stiff; faces in `saints_plaster` and `angel_roof_panels` are small; `hood_stop` reads a little like a mask; the other two dark crypt mocks were not reviewed.
