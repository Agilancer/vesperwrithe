# The Barracks Ward's art library (14 December 2026)

Area 7 in game order (`barracks`, Phobos district 5, level 3: the soldiers' quarter: scrubbed cool slate-grey stone in an even stretcher-and-header bond, pale scrubbed-deal stables and barrack boards, pale warm-grey lime-wash officers' houses, pale yellow stock-brick cookhouse, beaten gravel yards ruled with chalk lines and boot arcs, regimental colours in dull red and slate on poles).
**258 pieces**: 36 surfaces, 36 parallax strips, 40 ledges (10 chain-hung), 30 large background objects (barrack blocks, mess hall, stables, officers' houses, parade gate, towers), 80 scenery, 12 large showpieces and 48 extras. Painted in code (`tools/art/barracks/`), baked to `assets/barracks/<group>/<key>.png` with `assets/barracks/manifest.json`,
**not wired into the game yet**. Every key, size, anchor and use is in the generated **`docs/BARRACKS_CATALOG.md`**. Both critics APPROVED it after three rounds, judging scale to Straker (64 px) first (the owner's rule: doors and houses), then "makes sense and looks real" and ORIGINALITY (it replaces the generic ChatGPT set `assets/collections/barracks*`).
Brief and SCALE table: `docs/briefs/art-barracks.md`; group usage as in `docs/ROOKERIES_ART.md` and `docs/CINDER_ART.md`.

## Scale (measured by the critics against Straker; the true review scale is 2.0 sheet px per world px)
Ordinary doorway openings **42 wide x 72 tall inside the jambs** (frames only; leaves from `tools/art/door.mjs`, the `studded` kind; a 1 px light reveal line inside every jamb and lintel keeps the opening unambiguous); mess hall double door 70 x 72; carriage-house yard door 76 x 72; gatehouse inner arch 64 x 76; **parade gate passage 79 x 108** (large piece and bgobj); ground storeys 88-96, upper 80-88; gallery deck undersides >= 88 (92-93 measured); windows 26 x 34 with frame (opening 22 x 30; parallax 24 x 32); stair rise and run 16 on stringers; troughs 22-23; barrels 38; benches 20-21; mess table 32; sentry boxes ~90; hung quintain sandbag/bell/hooks/lamps >= 90-91; flagstaff colours well above head height; hanging wall pieces' lowest edge 90 (sundial 94, hay hatch 88); parallax doors 68-96 wide x >= 68 tall.

## IMPORTANT: wall-piece anchors
The baker crops transparent rows, so lifted wall pieces carry an `anchor` (`lifted()`): all wall scenery except `sc_w_notice_board`; extras `ex_bracket_lamp` and `ex_stable_lantern` (lift 42), `ex_mess_window_glow`; two extras use NEGATIVE lifts: `ex_boot_kick_marks` (baked anchor [12, -16]) and `ex_rain_streak_sill` (anchor [12, 14]): confirm both land near the floor in the game. `sheet.mjs` and `mock.mjs` ignore anchors.

## Notes
* Soldiers, guards and knights are foes: no figures, helmets (the `HM` ramp is used only for tin and slate colour), armour stands, weapon racks, anvils, ribbed fire baskets or grills. Lights: hooded lanterns on posts (flame ~93-101), rush-light holders, a plain iron cresset (open bowl), dim window panes with an amber 2x2 ember (`E.gold`) and warmth from `flames` points.
* Palette: the `PHOBOS` ramps fail `check.mjs`; slate is `E.stone/iron/marble`, lime-wash a pale warm grey from `ZOMBIE.bone/fleshB` + `E.marble`, deal from gambeson/ragB/bark, brick a pale yellow stock brick with lime mortar.
* Renamed keys: `sc_f_stave_stack` -> `sc_f_faggot_stack`; chain-hung ledges export `chain = E.iron`; `sheet.mjs` still draws its default bronze chain.
* Four parallax strips (`par_curtain_gate`, `par_punish_yard`, `par_midden_yard`, `par_guard_row`) had walls that never drew (a wrong argument order): fixed.

## Composed rooms
`node tools/art/arealib/mock.mjs barracks <out> scenes`: barrack_block_front, mess_hall_front, stables_front, parade_gate, drill_yard, guardroom_night (dark).

## Leftover critic notes (none blocks)
`bk_gate_ruts` is two-tone blocks with faint ruts (single colour + sunk grooves would be better); `bk_clay_parade` smooth mauve-brown; `par_sil_butts` plain; far silhouettes still flat masses; `bk_sentry_post` is an open box (not a doorway); `bk_farrier_leanto` large dark bay with tiny props; ember panes tiny and dim at distance; chain colour on `bkp_chain_*` to confirm in baked art; bell frames may echo an earlier library's.
