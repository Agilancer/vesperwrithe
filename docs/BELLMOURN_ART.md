# Bellmourn's art library (14 December 2026)

Area 1 in game order (`bellmourn`, the starting market town: timber-and-plaster and stone houses, slate, tile and thatch roofs, shop signs, lanterns, the Tolling Bell inn, the smithy yard, the cathedral porch, the east gatehouse). **258 pieces**:
36 surfaces, 36 parallax strips, 40 ledges (10 chain-hung), 30 large background objects (house and shop facades), 80 scenery, 12 large showpieces and 48 extras. Painted in code (`tools/art/bellmourn/`),
baked to `assets/bellmourn/<group>/<key>.png` with `assets/bellmourn/manifest.json`, **not wired into the game yet**. Every key, size, anchor and use is in the generated **`docs/BELLMOURN_CATALOG.md`**.
Both critics APPROVED it after two rounds, judging scale to Straker (64 px) FIRST (the owner's rule: houses and doors especially), then "makes sense and looks real" and ORIGINALITY (it replaces the generic ChatGPT set `assets/collections/bellmourn*`).
Usage of each group is as in `docs/ARMOURY_ART.md` and `docs/CLOISTER_ART.md`; the brief and its SCALE table are in `docs/briefs/art-bellmourn.md`.

## Scale table (measured by the critics against Straker)
doorway 72 px tall x 40-44 wide (frames 80-84 / 54 wide; double door 64-76); ground storey 88-96, upper ~84; house window ~26x34, sill ~40; shop window 40-56 wide; awning valance bottom 90-95; hanging signs bottom >= 90 (measured 94-97);
chimney 14-20 wide; well kerb ~32; cart bed ~27-36; barrel 32-38; market table at his belt (34); gatehouse passage ~108 tall x 79 wide; cathedral porch door 92 (pointed). Nothing hangs below ~98 px over the floor.

* Houses are flat side-on facades he walks in front of; **doorways are frames with a dark opening and no leaf**: the door leaves come from `tools/art/door.mjs` / `src/doors.js`. Trim pieces (`door_frame_oak`, `jamb_quoins`, `lintel_*`, `door_head_arch`, `porch_hood`, `shutter_pair`, `window_frame_leaded`) are separate images: align them to the 42 px opening.
* Parallax houses are drawn at 0.95 scale so even distant doorways are at least 68 px (he can pass them).
* Surfaces: 64/128/256 seamless (`tf_brace_panels`, `cartrut_cobbles` are 256). Lit windows are warm panes with no spill baked in; `{img, flames}` pieces mark the lamp points.

## Composed rooms
`node tools/art/arealib/mock.mjs bellmourn <out> scenes`: inn_front, smithy_yard, market_square, residential_lane, cathedral_porch, east_gatehouse (dark/night).

## Leftover critic notes (none blocks)
`gatehouse_east` towers could drop to 220; the upper floors of `timber_terrace` and `jetty_arcade` are low and flat; `hill_cottages` terrain is plain; silhouette strips are low-contrast (`sil_crooked_row`, `sil_cart_horse`, `sil_storks` crude); `clay_pantile` is the muddiest surface;
`plank_shutter_oxblood` is saturated; ten chain-hung ledges mostly share one chain (two now use iron bar / rope); `dormer` cheeks have no slope; `tool_rack` blades should face the wall; `hopscotch`, `horse_dung`, `cobble_weeds` are faint decals; dark gatehouse variants not reviewed.
