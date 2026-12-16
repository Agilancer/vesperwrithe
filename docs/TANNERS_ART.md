# Tanners' Steps' art library (16 December 2026)

Phobos district `tanners` (level 4, 8 rooms; it gives `ph_quiet`) is the steep quarter where the hill climbs in terraces: lanes are
flights of steps between retaining walls, and on every terrace there is a tannery or a dye works. Everything is SOAKED, SCRAPED,
STRETCHED, DYED or STAINED: rubble and lime, wet oak and tanbark, hides in every state, skeins in dull madder, woad and weld. Dye runs
down every wall from the terrace above. The moon is upper right; the only warmth is in the Lantern Watch's lanterns and the boiler fires.

**140 pieces (Tier S)**: 18 parallax strips, 22 surfaces (10 walls, 7 floors, 5 ceilings), 14 ledges (4 chain-hung), 10 large
background objects, 48 scenery, 7 large showpieces and 21 extras.
- Painted in code (`tools/art/tanners/`) and baked to `assets/tanners/<group>/<key>.png`, with `assets/tanners/manifest.json`.
- **Not wired into the game yet.**
- Every key, size and use is in the generated **`docs/TANNERS_CATALOG.md`**.
- Brief: `docs/briefs/art-tanners.md`. The run's rules: `docs/briefs/area-art-run.md`.

Both critics (`docs/briefs/area-art-critics.md`) approved it in round 2 of 2. Round 1 sent back about 15 FIX NOW items each.
- **Critic B (props)** approved outright.
- **Critic A (environments)** approved on one condition: the steam blooms of `tn_ceil_steam_vault` were near-white heaps along a course line, and had to be dimmed and hung below the joint. That was done (peak luma 88, three blooms of different widths per tile) and checked by the lead before the bake.

## What makes it the Steps (and not the Undercroft, the Barracks, Bellmourn or the Woods)
* **The weep-holes bleed dye.** `tn_terrace_rubble` is the district's signature: a retaining wall whose weep-holes run madder and
  woad. The ledge `tnp_terrace_coping` and the strips `par_terraces`, `par_hide_frames` and `par_culvert` carry the same idea, terrace
  above terrace, each face with its flight.
* **The louvred drying loft** is one design: full-bay oak slats at one pitch, a lit top edge, a dark gap, and hides glimpsed behind. It appears in `tn_loft_louvres`, `tnb_drying_loft`, `par_loft_row` and `par_sil_lofts`, the last with gables.
* **Hides are hides**: shanks, a neck, an uneven belly edge, the pale flesh side where they fold. They never hang by a point with
  splayed limbs (a hanged figure) and never hump over a beam (a standing animal).
* **The masonry is its own**: rubble and slab-lined pits, with brick only in the boiler settings (Flemish bond). The lime-wash is
  dark and dye-stained, never pale and peeling at the plinth (that is the Barracks' and Bellmourn's).
* **The dyes are kept dull, and none is ever blood**:
  - Madder uses `ENV.carpetPool` 0..2: never `ENV.carpet`, which is the blood ramp, and never the top step, which goes magenta.
  - Woad uses `ENV.glass` / `ENV.pool`, and weld uses `ZOMBIE.ragB` / `ENV.gold` 0..1.
  - No red sits within 12 px of a walking line. Plain `ENV.carpet` is left only on the Watch's oxblood lantern and board.

## Scale (measured by the critics against Straker, 64 px)
- **Steps:** 16 px rises.
- **`tnb_steps_gate`:** its piers stop at the impost, about 97 px over the highest tread, and the treads run clear under the arch.
- **Tall background objects:** the drying loft is 269 tall and the cistern tower 314.
- **Bark mill:** the runner stone is 72 across, tooled stone with a square iron eye.
- **`lg_tanning_pits`:** the pits are sunk. The near coping is 12 over the floor and the far rim 16, with the liquor lying level 2 px under the rim.
- **Small pieces:** the strop is 26 long, and the ceiling hides and skein hanks are 28 to 32 long.
- **Lanterns:**
  - The Watch's crook lantern (`ex_crook_lantern`) has its lowest edge at 88 and its flame at about 97.
  - It is about 1.4 times the wall lantern, so the two do not read as twins.
- **`sw_waste_spout`:** it stands on the floor, 72 tall. Its plum stain stays on the shoe, at least 13 px up.

## Placement notes
* All surfaces are 128 x 128.
  - A ceiling shows only its bottom 32 rows in the room painter. Each ceiling here is one full picture with its subject whole in that band, so no row repeats as a stamp.
  - A floor shows its top 32 px.
* Wall extras set their `anchor` with `lift(item, foot)` in `_extras_kit.mjs`, as in the Wharf. `sheet.mjs` and `mock.mjs` ignore it.
* `par_culvert`'s railing breaks between two newels over the stair head; set a room's flight at that gap.
* The four chain-hung ledges are `tnp_hoist_cradle`, `tnp_pit_lid`, `tnp_drying_pole_rack` and `tnp_lantern_gantry`. The engine draws
  their chains with its own sprite.

## Leftover critic notes (none blocks)
- The steam blooms under `tn_ceil_steam_vault` are now dim and hung correctly, but they still repeat evenly from tile to tile.
- The joist ends of `tn_ceil_watch_beams` read a little like crenellation.
- `lg_tanning_pits` is quiet now that it is sunk.
- The pelt heap on `lg_fleshing_beam` is plain.
- `sc_bark_bundle` can read as a nest.
- Seven of the ten background objects started in the same brown rubble. Four were moved to grey stone, boards and dark lime-wash; more variety would help.
