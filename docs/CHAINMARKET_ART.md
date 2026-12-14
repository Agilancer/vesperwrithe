# The Chainmarket's art library (14 December 2026)

Area 4 in game order (`chainmarket`, Phobos district 2, level 2: the market quarter: one cool limestone family with pale quoins, barred shutters, brass scales and guild fittings, chain festoons and padlocks, striped awnings, the curfew bell, the Chain Duke's green-and-grey colours).
**259 pieces**: 36 surfaces, 36 parallax strips, 40 ledges (10 chain/bracket-hung), 30 large background objects (shopfronts and halls), 81 scenery, 12 large showpieces and 48 extras. Painted in code (`tools/art/chainmarket/`), baked to `assets/chainmarket/<group>/<key>.png` with `assets/chainmarket/manifest.json`,
**not wired into the game yet**. Every key, size, anchor and use is in the generated **`docs/CHAINMARKET_CATALOG.md`**. Both critics APPROVED it after two rounds, judging scale to Straker (64 px) first (the owner's rule: shopfronts and doors), then "makes sense and looks real" and ORIGINALITY (it replaces the generic ChatGPT set `assets/collections/chainmarket*`).
Brief and SCALE table: `docs/briefs/art-chainmarket.md`; group usage as in `docs/BELLMOURN_ART.md` and `docs/BARBICAN_ART.md`.

## Scale (measured by the critics against Straker)
Shop/house/guildhall/bell-house doorways: opening 72-73 tall x 41-44 wide inside the jambs (frames only; leaves from `tools/art/door.mjs`); double doors 69-70 x 72; chain_gate centre arch ~100 x 71 (a gate), posterns 46 x 72; duke_gate 44 x 72; parallax doors 66-75 tall; storeys 88-96 ground, 80 upper; window panes 26-28; stall counters 34-40; barrels 32-38; crates 26-28; cart bed 30; well kerb ~32; awning and sign bottoms 88-103; wall lights/signs/bell lowest edge 92-94 (see anchor note).

## IMPORTANT: wall-piece anchors
The baker crops transparent rows (`tools/art/arealib/bake.mjs`), so padding under a wall piece is lost. Seven padded wall pieces (`sc_w_guild_sign`, `sc_w_guild_board`, `sc_w_scales_sign`, `sc_w_bell`, `sc_w_lantern`, `sc_w_hood_lamp`, `sc_w_chain_eye`, plus `sc_w_clock`) therefore carry an `anchor` in the manifest that lifts them. `sheet.mjs` and `mock.mjs` ignore the anchor, so reviews of those pieces showed the unlifted padding: **check the baked placement in the game**. The same applies to any earlier library that relied on padding for a wall piece's height (check their `anchor` values in the manifests).

## Notes
* The scenery width cap (72) keeps the hand cart and barrow small (bed 30, 72 long); the lamp post is 110.
* Replaced keys: `cmp_well_kerb`, `cmp_stair_landing`, `cmp_awning_frame`, `cmp_chain_awning_roll`, `cmp_chain_cargo_deck` became `cmp_counting_board`, `cmp_lintel_guild_plate`, `cmp_locked_shutter_bench`, `cmp_chain_bale_scale_pan`, `cmp_chain_weight_platform`; `cm_weighhouse_tile` -> `cm_standard_rule_wall`; `sc_f_padlock_key` is now a rusted padlock in straw. `cmp_stall_roof`, `cmp_cart_top`, `cmp_wagon_bed` still resemble Bellmourn/Barbican forms.
* The iron cresset is a stave basket on a pole (judged not a barbecue). The bell icon survives on `sc_w_plaque` and the milestone only.

## Composed rooms
`node tools/art/arealib/mock.mjs chainmarket <out> scenes`: shop_lane, stall_row, money_changer, guild_porch, curfew_gate, lantern_lane_night (dark).

## Leftover critic notes (none blocks)
`cm_arcade_pinned`, `cm_chain_eyes_stone`, `cm_drafted_marked` read as flat graph paper (vary courses/blocks; `cm_standard_rule_wall` is the model); `cm_setts_stretcher` is plain stretcher pavers; `par_arcade_lane`, `par_market_hall` still evenly spaced; `par_wet_slate`/`par_chimney_smoke`/`par_hill_lane` share rhythm;
the hand cart is short; `chain_gate` posterns 46 (target 42-44); `stall_rope` trestle is empty; lantern_gatepost/belltower_lamp bright; `cm_crowstep_stone` faint; `cm_stair_loft_rope` dark.
