# The Thorn Conservatory's art library (18 December 2026)

Castle Velscour wing `conservatory` (castle area 11, sphere 3; Briar Grapple; its boss Mother Nettle is not drawn here).

The castle's great glasshouses:
- cast-iron and glass halls once painted white, now flaking to rust;
- plain horticultural panes in several greens, cracked, fogged by condensation and furred with algae;
- panes smashed where BRIAR has burst through;
- brick flues and iron hot-water pipes that still half work;
- terracotta everywhere;
- potting sheds with slatted staging, a fernery of Pulhamite rockwork, and Wardian cases.

Over all of it is the THORN: black-red briar canes with hooked thorns, nettles and bramble. Cold green light comes through the glass from the upper right. The only warmth is in the stove's fire door and a few lamps.

**174 pieces (Tier M, 170 plus 4 extra decals)**:
- 22 parallax strips;
- 25 surfaces: 11 walls, 8 floors, 6 ceilings;
- 18 ledges, 5 of them chain-hung;
- 13 large background objects;
- 60 scenery;
- 9 large showpieces;
- 27 extras (four of them, `ex_cane_rising`, `ex_cane_branch`, `ex_cane_snapped` and `ex_wiped_glass`, were added in review so the fills could lose their baked canes).

The pieces are painted in code in `tools/art/conservatory/` and baked to `assets/conservatory/<group>/<key>.png`, with `assets/conservatory/manifest.json`. **They are not wired into the game yet.** Every key, size and use is in the generated **`docs/CONSERVATORY_CATALOG.md`**. The brief is `docs/briefs/art-conservatory.md`.

## Review status: approved by both critics in round 3
The library passes every automated check: `check.mjs` reports 0 problems and 0 scale flags in every group, `islands.mjs conservatory` reports 0, and `review.mjs value conservatory all` reports 0 over the yardstick.

The two critics (`docs/briefs/area-art-critics.md`) said REVISE in round 1 and round 2 and APPROVE in round 3 (18 December 2026). The rounds fixed:
- **Round 1:** briar canes stamped as constant arcs; floors drawn in plan; one brick under five strips; stamped bays; two moons and two Velscours; silhouettes all at one value; ledge supports ending in air; pieces that read as other things (`sc_tie_boss` as a skull, the raffia as hanged figures, `sf_lead_tank` as the chest).
- **Round 2:** shapes baked into fills that showed as stamps on a tall wall (`cv_pulhamite`, `cv_flue_wall`'s soot door, `cv_torn_trellis`, `cv_briar_burst`, the two cane ceilings), `cv_glazing`'s hatched ferns, `cv_gravel_moss`'s slab, and the supports of `cvp_briar_beam` and `cvp_gallery_scroll`.

## Left for the next iteration (the critics' own list)
- `cv_flue_wall`'s tile has a darker damp-and-soot band at its foot, so a tall wall shows a band of old brick every 256 px. A separate foot key (`cv_flue_wall_foot`) would fix it.
- `cv_torn_trellis`'s missing panel and `cv_pulhamite`'s fault line up every 256 px; a second key of each would let rooms alternate.
- The padstones under `cvp_briar_beam`'s posts end in air.
- `ex_water_stain` and `ex_stove_scorch` carry their own brick joints; snap them to `cv_flue_wall`'s courses when placing them.
- The soft blobs in the floors' deep fill line up at the screen foot.
- `ex_flaking_paint`'s ring, `cvb_fernery_arch`'s faceting and the hoops in `par_briar_corridor` could be finer.

## What makes it the Conservatory
* **White iron and plain green glass.** Glazing bars 4 px wide with putty, panes 14–20 px in several greens, condensation runs, and a few cracked panes. Lit pane edges are thin `ENV.moon` lines.
* **The thorn over everything.** Black-red canes with hooked thorns burst through glass, trellis, staging and rafters. The hips are small and dull, and never on a walking row.
* **Heat in brick and iron.** Flues in 8 px brick courses, hot-water pipes, valves and gauges, and a boiler whose firebox is lit.
* **Landmarks drawn one way across strip and bgobj.** The palm-house dome, campanile stove chimney, water tower, bell-house, gable house, palms, tree fern and briar.
* **No moon, one Velscour.** Moonlight comes through the glass, but no moon is drawn; the castle is only in `par_sil_castle`.

## Scale and light
- **Doors:**
  - `ex_iron_door_frame` is 42 clear, 73 to the springing.
  - The parallax doors are 72 x 42 or taller.
- **Tall pieces, on purpose:**
  - `cvb_bell_house` is 118 x 310 and `cvb_stove_chimney` 232 x 352.
  - `sf_banana` is 106, `sf_fan_palm` 92 and `lg_wardian_case` 97 with its stand.
- **Lit pieces** (`flames`): `lg_hotwater_boiler` (the firebox), `ex_glasshouse_lamp` (about 78 over the floor), `ex_stoker_lantern` and `sc_rise_lamp`.
- **The bell device** is on `lg_briar_arch_gate`, `sw_stoker_bell` and `sc_rise_lamp`'s counterweight.
- **Chain-hung ledges** (`chain: true`): `cvp_chain_planter_trough`, `cvp_chain_slatted_cradle`, `cvp_chain_blind_roller`, `cvp_chain_glazier_plank` and `cvp_chain_glass_crate`.
- **Brightness:** every piece is within its yardstick (`review.mjs value conservatory all`): back walls and strips a mean of 65 and a p90 of 110, props and ledges 80 and 130.
- **Wall pieces with anchors:** `sw_riser_valve` and `sw_briar_fan` rise from the floor, `sw_pipe_run` sits at foot 12 and `sw_shade_roll` at foot 86.
