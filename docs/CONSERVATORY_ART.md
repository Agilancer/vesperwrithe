# The Thorn Conservatory's art library (16 December 2026)

Castle Velscour wing `conservatory` (castle area 11, sphere 3; Briar Grapple; its boss Mother Nettle is not drawn here).

The castle's great glasshouses:
- cast-iron and glass halls once painted white, now flaking to rust;
- plain horticultural panes in several greens, cracked, fogged by condensation and furred with algae;
- panes smashed where BRIAR has burst through;
- brick flues and iron hot-water pipes that still half work;
- terracotta everywhere;
- potting sheds with slatted staging, a fernery of Pulhamite rockwork, and Wardian cases.

Over all of it is the THORN: black-red briar canes with hooked thorns, nettles and bramble. Cold green light comes through the glass from the upper right. The only warmth is in the stove's fire door and a few lamps.

**170 pieces (Tier M)**:
- 22 parallax strips;
- 25 surfaces: 11 walls, 8 floors, 6 ceilings;
- 18 ledges, 5 of them chain-hung;
- 13 large background objects;
- 60 scenery;
- 9 large showpieces;
- 23 extras.

The pieces are painted in code in `tools/art/conservatory/` and baked to `assets/conservatory/<group>/<key>.png`, with `assets/conservatory/manifest.json`. **They are not wired into the game yet.** Every key, size and use is in the generated **`docs/CONSERVATORY_CATALOG.md`**. The brief is `docs/briefs/art-conservatory.md`.

## Review status: the critics have not yet reported
The library is built and passes every automated check:
- `check.mjs` reports 0 problems and 0 scale flags in every group;
- `islands.mjs conservatory` reports 0.

The critics' round 1 was stopped before it reported, when the owner asked for the merge. **Run both rounds when the run resumes.** The round-1 sheets are rendered by the commands in `docs/briefs/area-art-run.md`. Things the critics must check:
- `lg_thorn_mother` is a briar mass round a fallen roof light. It must never read as a figure or as the boss.
- No hip or thorn reads as blood or as a hazard on a walking row.
- No piece twins `tools/art/deco/conservatory.mjs`, Dukes' Row's topiary, the Woods, the Cloister's roses and ivy, or the Chapel's stained glass.

## What makes it the Conservatory
* **White iron and plain green glass.** Glazing bars 4 px wide with putty, panes 14–20 px in several greens, condensation runs, and a few cracked panes. Lit pane edges are thin `ENV.moon` lines.
* **The thorn over everything.** Black-red canes with hooked thorns burst through glass, trellis, staging and rafters. The hips are small and dull, and never on a walking row.
* **Heat in brick and iron.** Flues in 8 px brick courses, hot-water pipes, valves and gauges, and a boiler whose firebox is lit.
* **Landmarks drawn one way across strip and bgobj.** The palm-house dome, campanile stove chimney, water tower, bell-house, gable house, palms, tree fern and briar.
* **One moon, one Velscour.** The moon is only in `par_far_glass`.

## Scale and light
- **Doors:**
  - `ex_iron_door_frame` is 42 clear, 72 to the springing.
  - The parallax doors are 72 x 42 or taller.
- **Tall pieces, on purpose:**
  - `cvb_bell_house` is 118 x 310 and `cvb_stove_chimney` 232 x 352.
  - `sf_banana` is 106, `sf_fan_palm` 92 and `lg_wardian_case` 97 with its stand.
- **Lit pieces** (`flames`): `lg_hotwater_boiler` (the firebox), `ex_glasshouse_lamp` (about 78 over the floor), `ex_stoker_lantern` and `sc_rise_lamp`.
- **The bell device** is on `lg_briar_arch_gate`, `sw_stoker_bell` and `sc_rise_lamp`'s counterweight.
- **Chain-hung ledges** (`chain: true`): `cvp_chain_planter_trough`, `cvp_chain_slatted_cradle`, `cvp_chain_blind_roller`, `cvp_chain_glazier_plank` and `cvp_chain_glass_crate`.
- **Brightness:**
  - Every back wall has a mean of 64 or less and a p90 of 84 or less.
  - Every prop is within a mean of 80 and a p90 of 130.
  - Every parallax strip is within a mean of 45 and a p90 of 77.
- **Wall pieces with anchors:** `sw_riser_valve` and `sw_briar_fan` rise from the floor, `sw_pipe_run` sits at foot 12 and `sw_shade_roll` at foot 86.

## Known weak spots (the builders' own; for round 1)
- **Parallax and bgobj:**
  - `par_orchid_house` and `par_briar_corridor` have glazing grids close to the nave's.
  - `par_vinery`'s wall is flat.
  - `par_fernery`'s cascade is thin.
  - `cvb_broken_palm` reads like a pergola.
  - The tree-fern trunks are a little orange.
- **Surfaces and ledges:**
  - `cvp_fernery_shelf`'s rock masses read as pots.
  - `cvp_briar_beam`'s cane is regular.
  - `cv_nettle_bramble` and `cv_torn_trellis` are busy.
- **Scenery:**
  - `sf_hessian_rolls`, `sf_fallen_column`, `sf_cold_frame` and `sf_lead_tank` each could read as something else.
  - `sw_glazier_shelf`, `sw_seed_rack` and `sx_nettles` are weak.
- **Large pieces and extras:**
  - `lg_thorn_mother` is very dark (mean 27), with regular arches.
  - `ex_water_stain`, `ex_stove_scorch` and `ex_flaking_paint` are weak.
  - Most of the iron is the same flaking white.
