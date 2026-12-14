# The Cinder Quarter's art library (14 December 2026)

Area 5 in game order (`cinder`, Phobos district 3, level 2: the smelting and ash district: soot-black clinker brick in one cool plum family, blistered vitrified brick, slag blocks, charred beams, ribbed cast iron, banded chimney stacks, furnace mouths whose glow comes only from the game's `flames` points, ash drifts, coal wagons).
**258 pieces** (scenery 80): 36 surfaces, 36 parallax strips, 40 ledges (10 chain-hung), 30 large background objects (workshop fronts, halls, stacks, tenements), 80 scenery, 12 large showpieces and 48 extras. Painted in code (`tools/art/cinder/`), baked to `assets/cinder/<group>/<key>.png` with `assets/cinder/manifest.json`,
**not wired into the game yet**. Every key, size, anchor and use is in the generated **`docs/CINDER_CATALOG.md`**. Both critics APPROVED it after three rounds, judging scale to Straker (64 px) first (the owner's rule: workshop doors), then "makes sense and looks real" and ORIGINALITY (it replaces the generic ChatGPT set `assets/collections/cinder*`).
Brief and SCALE table: `docs/briefs/art-cinder.md`; group usage as in `docs/CHAINMARKET_ART.md` and `docs/BARBICAN_ART.md`.

## Scale (measured by the critics against Straker)
Ordinary workshop/house doorways: opening 72-75 tall x 42-44 wide inside the jambs (frames only; leaves from `tools/art/door.mjs`, the brief names the `iron` kind); cart door 68 x 72; double door 70; parallax doors 69-78 tall; iron/brick/arch door-frame extras 42 x 72 at every row; stoops outside the jambs, no plinth across any opening; anvil face 34 (swage block 34 on a stump); trough 22-24; barrels 32-38; crates ~28; wagon bed rail 36, wheels 30; forge hood lowest edge 90; lamps/signs/hung weights >= 90; floor cresset 39-44.

## IMPORTANT: wall-piece anchors
The baker crops transparent rows, so lifted wall pieces carry an `anchor` (`lifted(item, foot)` in the scenery kit sets `anchor = [w/2, h + (foot - 48)]`): flue hood, cage lamp, bell sign and lintel board (feet 90-96), basket bracket (90), ring chain (90), louvre vent (80), tally board and mark plaque (52-60), oculus, drain spout, tuyere, wall bellows, hook scoop, bricked window, slit trio, iron patch; extras `wall_bracket_lamp`, `ember_window_pane`, `furnace_mouth_plate`. `sheet.mjs` and `mock.mjs` ignore the anchor: check placement in the game.

## Notes
* Heat: interiors dark red-brown; embers are dim 2-3 px groups; glow only via `flames` points on furnace mouths, the smithy hearth, wall lamps and the ajar coke oven. Baked panes (`sc_w_window_bricked`, `sc_w_slit_trio`, ember panes) carry a small dim baked ember.
* The ChatGPT-era `PHOBOS.ash`/`ARMS.obsidian` ramps fail `check.mjs`: the library stays on ENV/ZOMBIE/HERO.
* Chain-hung ledges export `chain = IR` (iron); the sheet tool still draws its default bronze chain.
* Keys replaced: `cip_crucible_shelf` -> `cip_ingot_mould_rack`; `sc_f_crucible_rack` dropped (added `sc_f_clay_bin`); `sc_f_swage_block` redrawn; `ex_fire_basket_stake` is a 44 px floor cresset.

## Composed rooms
`node tools/art/arealib/mock.mjs cinder <out> scenes`: smelter_hall_front, casting_floor, forge_bay, coal_wagon_yard, stove_lane, furnace_alley_night (dark).

## Leftover critic notes (none blocks)
`ci_spalled_render` is a lavender flat (outside the plum range); `ci_ash_drift` is blue wave bands; `ci_brick_on_edge` is fine; `sc_f_tool_lean` leans toward a cabinet; `sc_f_coal_sacks`/`ash_sacks` read slightly as small casks; `cip_rib_walkway` Y-brackets taper to narrow feet; `cip_ash_crest` a little pale;
`lg_forge_bay` anvil face ~40 in the large piece (34 measured by the builder), hood ~89-90; `sc_f_coal_cart` ~69 long (72 cap); the loft loading door in `ci_loft_workshop` (40 x 56 upper floor) is intentional; ten parallax strips share a brick-facade feel, now varied by building.
