# The Bell Foundry's art library (18 December 2026)

Castle Velscour wing `foundry` (castle area 14, sphere 4; Ember Ward; its boss the Forge Tyrant is not drawn here).

The castle's BELL FOUNDRY is reached by a flooded trough from the Aqueduct, with an iron seal to the Mirrors and a spirit gate to the Armoury.
The castle's bells were cast here, so its bell device is born here, and BELLS are the wing's motif by right: in the pit, on the tuning lathe, cracked and scrapped, as patterns and hung in frames. It is built of:
- reverberatory furnaces of pale buff FIREBRICK, glazed by heat;
- casting pits lined with LOAM, and moulds swept with strickle boards turning on spindles;
- travelling cranes of oak and iron, and crucible ladles;
- a pattern shop and a tuning lathe;
- heaps of moulding sand, and bronze in pigs and in scrap.

Heat is LOCAL: molten bronze appears only in a ladle, a runner or a furnace mouth. Otherwise the room is dim, lit by moonlight from high vents to the upper right.
It is neither the Cinder Quarter (black clinker, slag, ribbed cast iron) nor the Armoury (a weapons forge, iron plate).

**172 pieces (Tier M, plus two extras the critics asked for):**
- 22 parallax strips;
- 25 surfaces: 11 walls, 8 floors and 6 ceilings;
- 18 ledges, 5 of them chain-hung;
- 13 large background objects;
- 60 scenery pieces;
- 9 large showpieces;
- 25 extras.

The pieces are painted in code in `tools/art/foundry/` and baked to `assets/foundry/<group>/<key>.png`, with `assets/foundry/manifest.json`. **They are not wired into the game yet.** Every key, size and use is in the generated **`docs/FOUNDRY_CATALOG.md`**. The brief is `docs/briefs/art-foundry.md`.

## Review status: three critic rounds, approved with one layout rule
The library passes every automated check:
- `check.mjs` reports 0 problems and 0 scale flags in every group;
- `islands.mjs foundry` reports 0;
- `review.mjs value foundry all` reports 0 over the yardstick.

Both critics (`docs/briefs/area-art-critics.md`) said REVISE in rounds 1 and 2. In round 3 (18 December 2026) every earlier item had landed and both named the same last fault: a repeat in `fo_scrap_bronze`. It is contained by the layout rule below, the fix both critics offered; with that rule, both say the library ships.

The rounds fixed these:
- **Round 1:**
  - one generic running-bond brick under nine pieces. Each now has its own bond: an English-bond vault with soot-glazed rowlock rings, a doorless Flemish-bond furnace bank with buckstays, limewashed louvres, rubble behind the crane beams, a corbelled smoke hood, and weatherboarding behind the crane timber;
  - the glaze drawn as brown bars on olive brick, and fire doors stacked every 128 px up the furnace wall. The doors moved to `ex_fire_doors`, laid once;
  - the crane timber and bell-frame oak forming a grid at 128 px;
  - identical labelled bronze panels;
  - pattern racks that read as spikes and bottles;
  - plain strata in the sand and loam walls;
  - one ledge support layout recoloured seven times, plus fangs pointing down on two ledges (the gantry read as a crusher);
  - silhouette strips of one flat value with no lit rim;
  - smoke drawn as rows of puffs or tubes;
  - a great stack that twinned the furnace's stack;
  - three large pieces that twinned background objects (the lathe, the test frame, the strickle);
  - a lone 20 px flame that read as a candle;
  - props and decals that read as other things: a spade, a kettle, pots, a log, a lump, dynamite, a chalice, icicles on a shelf, bats, gold bars, a ziggurat and a pyramid;
  - three iron props sharing up to 28% of their pixels.
- **Round 2:**
  - the rammed sand still banding every 128 px;
  - `fo_scrap_bronze` reading as coursed brick;
  - the loam's fallen patches forming a lattice. One is kept, and the rest moved to the new `ex_render_fall`;
  - a cooling bench left with no support;
  - the new plume painter drawing a dotted, marquee-like ring round every plume;
  - the tuning lathe's bell turned mouth-down, against the brief.

## Layout rules
- **`fo_scrap_bronze`:** its bell crown and two lip sherds sit at one place in each 256 x 128 tile, so a wide run grids them.
  - Lay it only in stretches at most 256 px wide and 128 px tall, so that one crown is on screen.
  - A larger run alternates with `fo_bronze_panels` or `fo_firebrick_glaze`, or a large piece or bgobj covers every second copy.
  - It is never a full-room fill. The rule is also in its title in the manifest.
- **`fo_furnace_bank` is doorless.** Its fire doors are `ex_fire_doors`: lay it once at the foot of a bank run, on a course boundary of the bank.
- **`fo_loam_pit` keeps one small fall.** Place more with `ex_render_fall` at irregular x.

## Left for the next iteration (the critics' own list)
- **Surfaces:**
  - `fo_scrap_bronze`: move the crown and sherds into extras decals placed at irregular x, so the fill is pigs only.
  - `fo_loam_pit`: two crazing zones read faintly as dark stars at 5 x 5.
  - `fo_firebrick_glaze`: the runs still lean red, like rust; give them a cooler core.
  - `fo_vent_louvres`: the limewash patches are cloud-shaped; give them brush-straight edges.
  - `fo_floor_pit_cover`: very dark (17/17), the pit void under the planks.
  - `fo_floor_ingot_bed`: the moulds sit at a near-even pitch and read as a frieze in a mock.
- **Large and scenery:** `lg_strickle_core` shares 11.3% of its pixels with `sw_strickle` and 10.3% with `lg_moulding_bench` (outline and one wood tone); bring both under 10%.
- **Extras:**
  - `ex_verdigris_bolt` still reads slightly as a drip curtain.
  - `ex_soot_fan`'s dark core reads as a small opening.
  - `ex_chalk_drawing` reads tan-cream at the value limit.
- **Parallax:**
  - The plain wall of `par_sand_store` has one window and could take more.
  - `par_sil_castle` sits at 16, one over the far step.

## What makes it the Bell Foundry
* **Pale firebrick, loam, sand and BRONZE.** Firebrick is buff (`ENV.lampstone`, `ENV.creamH` lit faces), glazed by heat; loam and sand are `ZOMBIE.dirt` / `ENV.earth`; bronze is `ENV.bronze`, with verdigris in streaks from the shoulder, never patches. Iron appears only in ties, doors and cranes.
* **Bells everywhere, each its own.** The casting pit (`fob_casting_pit`, the wing's best story), the tuning lathes (`fob_lathe_house`: a hand wheel and bevel gears; `lg_tuning_lathe`: a treadle and flywheel; both mouth-up), the test frames (`fob_test_frame`: a gallows; `lg_test_bell_frame`: a low A-trestle with a rope wheel), the cracked and scrapped bells, and the strickles cut to a bell's half-profile.
* **Torn smoke.** One `plume()` painter: a column that rises, bends, widens and tears, with a solid tinted edge, its lit rim on top and dither only in the thinning tail.
* **One Velscour, no moon.** `par_sil_castle` is the Approach's single design, imported read-only. The silhouette strips step far, middle and near (16, 20–25, 29–35), each with a continuous lit rim on the upper right.

## Scale and light
- **Doors:** `ex_furnace_doorway` (70 x 104) frames an opening he walks through, with its arch springing at 72. The fire doors in `ex_fire_doors` are furnace-sized, at waist height.
- **Tall pieces, on purpose:** the bgobj landmarks run up to about 5.4 Strakers (`fob_reverb_furnace` 354 x 344, `fob_great_stack` 209 x 340, `fob_founders_arch` 194 x 337, `fob_casting_pit` 390 x 335).
- **Lit pieces** (`flames`). Heat sits only in a mouth, a ladle or a grate, and no glow is baked into any piece:
  - `fob_reverb_furnace`: a door lifted on the bath;
  - `lg_crucible_furnace`, `lg_crucible_ladle` and `lg_pouring_basin`: molten bronze;
  - `lg_strickle_core`: a 14 px ember grate in a low arch, flames about 8 px over the floor;
  - `sf_lantern_post`, `sf_drying_devil`, `sw_crusie`, `ex_pitch_torch` and `ex_drying_brazier`: coals in a half-basket on wall straps.
- **Chain-hung ledges** (`chain: true`, `ENV.iron`): `fop_ladle_bail`, `fop_pattern_board`, `fop_charging_bucket`, `fop_bell_yoke` and `fop_slung_plank`. Every wall ledge stands on its own support: brackets, corbels, piers, wall plates or a boarded front.
