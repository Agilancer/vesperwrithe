# The Rookeries' art library (14 December 2026)

Area 6 in game order (`rookeries`, Phobos district 4, level 2: the crowded slum of leaning tenements: silvered board-and-batten over lath, lime-wash flaking to lath, tarpaper and mossed shingle, tin patches, rooftop walkways, plank and rope bridges, washing lines, pigeon lofts, cisterns, lashed poles).
**258 pieces**: 36 surfaces, 36 parallax strips, 40 ledges (10 rope-hung), 30 large background objects (tenement fronts, shacks, lofts, towers), 80 scenery, 12 large showpieces and 48 extras. Painted in code (`tools/art/rookeries/`), baked to `assets/rookeries/<group>/<key>.png` with `assets/rookeries/manifest.json`,
**not wired into the game yet**. Every key, size, anchor and use is in the generated **`docs/ROOKERIES_CATALOG.md`**. Both critics APPROVED it after two rounds, judging scale to Straker (64 px) first (the owner's rule: doors and houses), then "makes sense and looks real" and ORIGINALITY (it replaces the generic ChatGPT set `assets/collections/rookeries*`).
Brief and SCALE table: `docs/briefs/art-rookeries.md`; group usage as in `docs/CINDER_ART.md` and `docs/CHAINMARKET_ART.md`.

## Scale (measured by the critics against Straker)
Doorway openings 41-44 wide x 69-75 tall (dark part 69-72 plus the shaded foot) in bgobj, 40 x 70 in parallax; door frames in extras 42-44 x 72 (timber, corbel, batten, limewash; leaves from `tools/art/door.mjs`, the `batten` kind); outer frames about 54 wide; ground storeys 94-100 where a gallery deck above needs an 88 underside, upper 84-88; windows 26 x 34 with frame (opening 22 x 30); stair rise and run 16 on timber stringers; washing hems, lamps, hung pieces >= 90 (hems 94-105); rain butt ~41; barrels 38; crates 28; hand cart bed 30; rope-bridge decks and rooftop walks <= 48 tall.

## IMPORTANT: wall-piece anchors
The baker crops transparent rows, so every wall piece except `sc_w_notice_board` carries an `anchor` via `lifted()` (anchor y = h + (foot - 48)): lamp/sign/kettle/herb/basket foot 90, washing hook 94, vane 96, windows/shutters 40, hatch 56, pigeon coop 52, downpipe 4, pump 0, rungs 14; extras `wall_bracket_lamp` [13, 82], `window_glow` [13, 38]. `sheet.mjs` and `mock.mjs` ignore anchors: check placement in the game. The sheets also draw their default bronze chain over the hung ledges: the library's `chain` export is hemp grey-tan.

## Notes
* Crows, ravens and bats are foes, so there are no black birds: pigeons only, small and grey, on lofts and coops (`sc_f_pigeon_crate`, `sc_w_pigeon_coop`, `lg_pigeon_loft`, `rk_loft_front`, `rk_dovecote_tower`). Washing is flat sheets and shirts on lines tied to posts, never hooded shapes.
* Lit panes are plain dark panes with a 2 x 2 dim amber ember; warmth comes from `flames` points. No ribbed fire baskets: the light on a post is `ex_rush_holder_post`.
* Renamed keys: `ex_fire_basket` -> `ex_rush_holder_post`; `rk_flags_dirt` -> `rk_plank_mud_lane` (scenes updated); `sc_f_cook_tripod` -> `sc_f_cook_crossbar`; `sc_f_stone_trough` -> `sc_f_plank_trough`.
* Palette: `check.mjs` only accepts ENV/ZOMBIE/HERO ramps, so the silvered boards are `E.bark` + `ZOMBIE.gambeson/fleshB`; lime-wash is the gambeson ramp (beige); brick is `E.hall` + lime mortar.

## Composed rooms
`node tools/art/arealib/mock.mjs rookeries <out> scenes`: tenement_front, laundry_yard, rooftop_walk, stair_tower, pigeon_loft_roof, lantern_alley_night (dark).

## Leftover critic notes (none blocks)
`par_sil_washing` plain boxes; `par_alley_mouth` left building a flat pink brick slab; `rk_brick_breast` / `rk_nogging` bright orange-red; `rk_rag_rug` loud purple; `rk_stair_outside` reads as a lattice; the mock stair tower flights are dark; `rk_shingle_walk` regular; felt surfaces dark; the rooftop_walk's far coping ends in the open (no link to the rope-anchor bridge); rooflines on far silhouettes still box-like.
