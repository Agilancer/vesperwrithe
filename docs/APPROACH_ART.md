# The Castle Approach's art library (16 December 2026)

Phobos district `approach` is the last district: level 5, 8 rooms, leading to `phobos_castlegate` and the Vesper Road. It is the switchback road up the castle's crag to the Castle Gate.
- The road is cut into the crag's own black COLUMNAR BASALT and held up at every turn by CYCLOPEAN retaining walls of huge unmortared many-sided blocks.
- It is Velscour's road: blood-red banners on tall poles, his two FLAME HORNS on shields and pavises, guard posts, crossbow galleries, toll bars, milestones, empty gibbets and wayside bell-shrines.
- Wind-bent black thorn grows in the cracks.
- Everything is HEWN, PILED, BANNERED and GUARDED. Cold moonlight comes from the upper right; the only warmth is in braziers and guard lanterns.

**140 pieces (Tier S)**: 18 parallax strips, 22 surfaces (10 walls, 7 floors, 5 ceilings), 14 ledges (4 chain-hung), 10 large
background objects, 48 scenery, 7 large showpieces and 21 extras.
- Painted in code in `tools/art/approach/`.
- Baked to `assets/approach/<group>/<key>.png`, with `assets/approach/manifest.json`.
- **Not wired into the game yet.**
- Every key, size and use is in the generated **`docs/APPROACH_CATALOG.md`**.
- Brief: `docs/briefs/art-approach.md`. The run's rules: `docs/briefs/area-art-run.md`.

Both critics (`docs/briefs/area-art-critics.md`) approved it in round 2 of 2.
- Round 1 sent back 15 FIX NOW items each, and Critic A's included the Barbican's slate ashlar, which was shared by half the buildings.
- Critic A's round-2 approval came after two last blockers were fixed and checked by the lead before the bake: `ap_ceil_niche_lintels` (dark rock-faced slabs, mean 29) and `par_toll_terrace` (cyclopean, not ashlar).

## What makes it the Approach (and not the Barbican, the Oubliette or the Cinder Quarter)
* **Two stones that read apart.**
  - Columnar basalt in six-sided prisms: lit right facet, random cross joints, fallen segments. It is used in `ap_basalt_columns`, `ap_column_heads`, `par_basalt_crag` and `app_prism_stubs`.
  - Cyclopean polygonal blocks in a warmer grey, fitted dry.
  - The gate's own stone is BLACK ROCK-FACED: bosses with a lit top-right edge and a cast shadow, in courses alternating 12 and 20 px (`rockface` in `_bgobj_kit.mjs`). It is used on the gate, the toll house, the towers and the shrine.
  - There is no slate-blue drafted ashlar anywhere: that is the Barbican's.
* **The Lion-Gate relieving triangle** over the gate lintel (`apb_castle_gate`, `par_outer_barbican`) is the district's architecture.
* **One moon, one castle**: the moon is only in `par_velscour_storm`, and the castle is one design (`par_sil_velscour`'s) in the far layers only. The storm heads have their anvils on top and rain shafts below.
* **Velscour's livery**: blood red (`ENV.carpet`) on banners, pavises and valances, always with the black flame horns. It sits high on cloth or on boards, never as red dots on the road.
* **One toll bar**: `lg_toll_bar` and the bar in `par_toll_terrace` are both a tarred square beam bound in iron, standing OPEN at 35 degrees with its counterweight down. There are no paint stripes.

## Scale (measured by the critics against Straker, 64 px)
- **Gates and doorways**: the barbican gate opening is 64 x 100 (a far gate); the guard-road doorways are 64 x 40; `ex_gate_passage_frame` is a 42 x 72 opening with its head at 84.
- **Towers**: `apb_pinnacle_watch` is 5.6 Strakers tall and sits on a corbelled plinth over the prism heads; `apb_crossbow_tower` is 5.5, its hoarding pavises 46 to 47 tall.
- **Pavises**: about 46 everywhere; the deck pavises are 42, on `app_pavise_deck` (h 48).
- **Lifting gear**: the crane's man-cage is 40 x 77 with a floor; `lg_toll_bar` is 198 x 150.
- **Floor pieces**: `sf_banner_pole` is 110 (a 3 m pole); `sf_cairn` is 53 including its stick and rag; `sf_lamp_pillar`'s flame is at about 72.
- **`lg_windlass_crossbow`**: its bow arms are drawn flat to the viewer.
- **Milestones**: they have square or gabled heads (never round), so they do not read as headstones.

## Placement notes
* Wall scenery that sits higher than the default 48 carries an `anchor`, set with `lift(item, foot)` in `_scenery_kit2.mjs`. `sheet.mjs` and `mock.mjs` ignore it.
* The tall background objects (323 to 360 px) overdraw a ceiling: use them only in open-air rooms.
* Surface sizes:
  - Most surfaces are 128 square.
  - `ap_spiked_parapet`, `ap_banner_wall`, `ap_pavise_wall` and `ap_ceil_niche_lintels` are 256, so that each repeats one motif per 256 px.
  - `ap_road_setts_ribbed`, `ap_scree_grit`, `ap_trestle_deck`, `ap_ceil_overhang` and `ap_ceil_gallery_planks` are 64.
  - Ceilings keep their subject in the bottom 32 rows, which is all the room painter shows of a ceiling.
  - Floors keep theirs in the top 32 px.
* The four chain-hung ledges are `app_chain_bridge_leaf`, `app_chain_hoist_cage`, `app_chain_banner_gallery` and `app_chain_gibbet_floor`. The gibbet is always empty.
* Timber ledges carry the Wharf's cool sheen on row 0 over a lit row 1, so the walking line reads against the dark crag.

## Leftover critic notes (none blocks)
- **Accepted, keep an eye on**:
  - `ap_trestle_deck`'s X-braced bents were judged distinct from the Barracks' braced framing.
  - The herringbone backing of `ap_revetment_arches` differs from the Armoury's, the Cloister's and Bellmourn's in scale and colour.
- **Still plain**: `par_gate_curtain`'s lower band is plain slabs (do not add drafted margins, which are the Barbican's), and `app_guard_pier` reads plainer than the cyclopean walls.
- **`sf_prism_trough`**: now squared and faceted, but still a quiet piece.
- **Red near the floor**: two reds sit low on purpose. `sw_saddle_rack`'s cloth is at 32 to 48, and the toll rest-post board is at about 30. Both are boards or cloth on the back wall, not dots on the road.
