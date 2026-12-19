# The Gallowswood's art library (14 December 2026)

Area 2 in game order (`woods`, the long forest trek east of Bellmourn: Long Road, old oakwood, the fallen giant, the river with a broken bridge and ferry, the mill, the poachers' camp, the barrow, Gallows Hill; dark oak, fir and birch, moss, lichen, mist-blue, amber only at lanterns and windows).
**259 pieces**: 36 surfaces, 36 parallax strips, 40 ledges (10 rope-hung), 30 large background objects, 81 scenery, 12 large showpieces and 48 extras. Painted in code (`tools/art/woods/`; the old room painter stays `tools/art/woods.mjs`),
baked to `assets/woods/<group>/<key>.png` with `assets/woods/manifest.json`, **not wired into the game yet**. Every key, size, anchor and use is in the generated **`docs/WOODS_CATALOG.md`**.
Both critics APPROVED it after three rounds, judging scale to Straker (64 px) first (the owner's rule), then "makes sense and looks real" and ORIGINALITY (it replaces the generic ChatGPT set `assets/collections/woods*`). Usage of each group is as in `docs/ARMOURY_ART.md`, `docs/CLOISTER_ART.md` and `docs/BELLMOURN_ART.md`; brief and SCALE table: `docs/briefs/art-woods.md`.

## Scale and rules
* **Doorways are BARE** (the woods have no door leaves, `CLAUDE.md`): cabins, lodge, hut, mill and ruin show an open dark doorway 42 wide x 72 tall with a frame and doorstone; the door-frame extras (`cabin_frame_log`, `cabin_frame_plank`, `mill_door_frame`, `root_arch_frame`) have 42-44 x 72 openings. `barrow_door` 42 x 72.
* Signpost and gibbet boards hang at 74-88 px or more over the floor; hung pieces clear 98 px; bridge rails 36-38; fences 30-40; barrels 32-38; well kerb 30; trunks 24-64 wide.
* **Hung ledges** have an iron eye plate on their top row where the game's rope tile runs in (`plats.mjs` exports `chain = E.wood`, so they hang on rope); the sheet tool draws a bronze chain instead.
* Nothing inert reads as a foe: no black birds (crows are foes here), no wolves, the gibbet crows were removed, `bird_cage` is empty, `hung_game` is hares and a pheasant, `dropped_lantern` is snuffed. The ledge walking rows are bark, wood, stone or turf; dark logs have lighter moss top rims.
* Renamed keys: `crow_cage` → `bird_cage`, `hung_deer` → `hung_game`; added `torch_stake` (so scenery is 81). Fire pieces return `{img, flames}`; `wisp_stake` has a cold glass jar but the game would draw its warm flame at the `flames` point (tint or skip it).

## Composed rooms
`node tools/art/arealib/mock.mjs woods <out> scenes`: woods_edge, oakwood_giant, broken_bridge, mill_race, poachers_camp, barrow_night (dark).

## Leftover critic notes (none blocks)
Fixed in the Phase 2A pass: `river_stone_mill_wall` and `lichen_boulder_face` are rebuilt with dark crevices, upper-left bevels and no speckle; `pine_needles` is layered bough-tip clusters over calm duff; `stair_root_steps` and `stair_mud_board_steps` have a 2 px moonlit rim on every tread; the hares in `hung_game` have ears; `wisp_stake` glows cold (ice ramp) and has lost its `flames` point; the near trees (`great_oak_hollow`, `old_willow_pool`, `split_elm`, `twin_birch`) have jagged leaf crowns with rim pixels, at the same sizes; `mill_whole` pours a 12–14 px race over the wheel; the far hut (`stump_clearing`), mill (`mill_pond`) and heron (`reed_heron`) are one step brighter and keylined.
Still open: the engine has no cold light kind, so the wisp jar does not throw light; the mill foam does not move (library pieces have one frame); crevices use bark[1] `#15101a`, not the `#140d1f` ink, which is off the ramps and would fail `check.mjs`; the woods parallax rim stays upper-right like the rest of the woods library; far leaf masses stay soft (the jagged crowns are only on the near trees, as they made the far strips noisy); `split_elm` is 363 px (at the limit); `giant_stump_lookout` and `wolf_den_boulder` keys are not renamed; the barrow opening was measured ~46 x 69 by one critic (builder: 42 x 72); the dark barrow variants are not reviewed.
