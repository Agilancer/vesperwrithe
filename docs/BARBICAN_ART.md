# The Barbican's art library (14 December 2026)

Area 3 in game order (`barbican`, Phobos district 1, level 1: the city's outer fortified gate-works behind the huge city gates: soot-dark dressed granite in distinct bonds, portcullis grids, winch drums and chains, pale-oak guard-post timber, toll booths, pennant poles, machicolations, red-and-slate banners).
**258 pieces**: 36 surfaces, 36 parallax strips, 40 ledges (10 chain/bracket-hung), 30 large background objects, 80 scenery, 12 large showpieces and 48 extras. Painted in code (`tools/art/barbican/`), baked to `assets/barbican/<group>/<key>.png` with `assets/barbican/manifest.json`,
**not wired into the game yet**. Every key, size, anchor and use is in the generated **`docs/BARBICAN_CATALOG.md`**. Both critics APPROVED it after three rounds, judging scale to Straker (64 px) first (the owner's rule: gates and doors), then "makes sense and looks real" and ORIGINALITY (it replaces the generic ChatGPT set `assets/collections/barbican*`).
Brief and SCALE table: `docs/briefs/art-barbican.md`; group usage as in `docs/ARMOURY_ART.md` and `docs/BELLMOURN_ART.md`.

## Scale (measured by the critics against Straker)
Ordinary doorways: frames only (leaves come from `tools/art/door.mjs`), openings 72-76 tall x 42-43 wide inside the jambs (extras frames 42-44 x 72). Gate passage 108 x 79; lowered portcullis grid 100-104; stair rise 16; merlons ~24 x 16 with 14 crenels; corbels ~10 x 13; barrels 38; crate 28; toll table 35-36 and toll bar arm ~47; cart bed ~32; hung banners, lamps and signs >= 88-98 above the floor (nothing at head height).
The cause of an early low-door finding: stoop steps painted over the bottom of an opening (`doorway()` in `_bgobj_kit.mjs` now puts steps outside the jambs).

## Notes
* Replaced/renamed keys: `bb_fan_setts` -> `bb_carriageway_setts`; `tripod_brazier` -> `fire_basket`; `brazier_post` -> `fire_buckets`; `halberd_rack` -> `halberd_lean`; `spear_stand` -> `spear_bundle`; `anvil_block` -> `bending_stump`. Braziers are iron fire baskets (flames come from the game's `flames` points; embers only baked). Far-layer beacons are dim embers.
* Old superseded painters remain as dead code in `_surfaces_a..f.mjs` and `_plats_a.mjs` (the live ones are `_surfaces_g.mjs` and the `redo()` block in `_plats_a.mjs`).
* Hung ledges have eye plates where the game's chain runs in (`plats.mjs` exports `chain = E.iron`).

## Composed rooms
`node tools/art/arealib/mock.mjs barbican <out> scenes`: gate_passage, toll_yard, winch_house, wall_walk, barracks_post, portcullis_chamber_night (dark).

## Leftover critic notes (none blocks)
`par_stair_wall` reads as a stepped plateau; `par_curtain_walk` buttress boxes faint; rubble through-stones slightly bright; whitewash a flat pale mass; machicolation corbels still read slightly as teeth at strip scale; drain grate tiles once per 128 px; toll_yard booth eave ~100 (target 96); portcullis_raised shows the grid in a slot (bars visible); eight corbelled ledges share a form; the lamp-post glass is dim; dark chamber variants not all reviewed.
