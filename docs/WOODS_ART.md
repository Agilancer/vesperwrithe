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
`river_stone_mill_wall` and `lichen_boulder_face` are the weakest surfaces; `pine_needles` is busy; `stair_root_steps` and `stair_mud_board_steps` are dark; `hung_game` lacks ears; `split_elm` is 363 px (at the limit); `giant_stump_lookout` and `wolf_den_boulder` keys are not renamed;
canopy leaf masses are still a little blobby; far silhouettes (hut, mill, heron) are low-contrast; the mill waterfall is a few pixels; barrow opening measured ~46 x 69 by one critic (builder: 42 x 72); dark barrow variants not reviewed.

## The trees the game stands (reworked 15 December 2026)
The trees in the rooms (`tools/art/woods_trees.mjs`, baked into `tiles_woods1..6`; the boughs and leaf sprays in `tools/art/woods.mjs`)
are painted with the tree kit **`tools/art/woods_flora.mjs`**: `limb` (a spline, every pixel lit by the limb's own turning surface,
grain along it, moss on top, torn pale ends, twigs), `bole` (a cylinder in four bands with a bark per species: oak plates and
cross-checks, alder fissures, willow braids, yew flutes and flakes, birch lenticels over a black foot, char alligator checks;
furrows flow round burrs), `rootFlare` (toes that arch into the ground, `ext` and `fall` as before) and `leafMass` (lobes shaded
as one form first, then bunch by bunch: each bunch takes its band from where its heart sits, so band edges follow bunch
outlines; a lit crescent, a dark lip hung over the bunch below, separation lines between lobes, no lone pixels, tips hung under).
* Each species is its own design: the open-grown oak (limbs crooked out low, ivy up the shaded side; the oldest stag-headed with
  dead antler limbs, a hollow and brackets; the wood-edge oak lopsided towards the field), coppiced hazel, laid hawthorn hedge,
  two-stemmed alder, weeping willow (a dome, curtains of withies), pollard, wind-shorn thorn, the dead hanging tree (bark gone in
  sheets, a lightning scar, no birds: crows are foes here), silver birch, ancient many-stemmed yew, burnt pine (snapped,
  splintered, a fire scar), the blight's dead willow.
* **Climbing trunks** repeat their bark every 96 px: round v covers rows 32v.. of the cycle, and `src/woods.js` stacks round
  `(n + foot) % 3`, so no seam shows. A tree whose crown is in the room ends in that crown (its last round hidden in the
  leaves) unless a bough above wants the trunk (`plantNow`). The lookout's crowns (`free`) have no trunk of their own.
* **Boughs**: three middle rounds (`pmv0..2`, `src/world.js` takes them in turn), moss and moon on the walking row.
* Not touched: the root plate of the fallen giant, the far trees in the sky layers (`woods_sky.mjs`), the library under
  `tools/art/woods/`.
