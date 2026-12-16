# Where the area art run stands (16 December 2026)

The run is the one described in `docs/briefs/area-art-run.md`: each library is built by five builders, then reviewed by two critics for at most two rounds, then baked, catalogued and documented.

## Finished: baked, catalogued, approved by both critics
- **Phase 1 top-ups:** `armoury`, `keep` and `oubliette`.
- **Phobos districts:** `wharf`, `tanners`, `approach` (Tier S, 140 pieces each) and `boneyards` (Tier M, 170 pieces).
- Each has `docs/<AREA>_ART.md`, `docs/<AREA>_CATALOG.md` and a row in `docs/briefs/art-signatures.md`.

## Built, not baked

### `magesrise` (Tier M, 170 pieces)
**State.** Round 1 of the critics is half answered.
- All 170 pieces exist.
- These groups pass `check.mjs` with 0 problems:
  - scenery
  - large
  - extras
  - plats
  - bgobj
  - parallax
- Surfaces has 4 seam problems, because a builder was stopped mid-fix: `mr_scorched`, `mr_chain_sealed`, `mr_tumbling` and `mr_ward_circle`.

**Done.** The props critic's round-1 items for scenery, large and extras.

**Not done, or only partly done:**
- The environment critic's round-1 items for **surfaces**:
  - geodes and coin discs under the walking line (`mr_crystal_bedrock`, `mr_ward_circle`);
  - stack bond (`mr_chain_sealed`);
  - striped brick that is too bright (`mr_ablaq`);
  - `mr_runic_drum` should be one drum per 256;
  - `mr_crystal_outcrop` should be fractured rock on a 256 tile;
  - `mr_ward_plaster` should be the field and frieze only (the dado is now `ex_dado_skirting`);
  - `mr_tumbling` and `mr_nailward` are lit from the left;
  - `mr_bell_wall`'s gold;
  - `mr_ceil_cone` should be a ring-beam with rafter heels;
  - `mr_ward_channel` should be a flush grate;
  - `mr_ceil_ribs` needs recessed cells.
- The props critic's items for **plats**:
  - `mrp_hover_stone_a`
  - `mrp_crystal_ledge`
  - `mrp_stair_landing`
  - `mrp_wardstone_lintel`
  - `mrp_chain_lectern`
  - `mrp_chain_orb_gantry`
  - `mrp_loggia_balcony`
  - `mrp_interlace_cap`
- The environment critic's items for **parallax** and **bgobj**:
  - `par_glyph_hall`'s bookcases (they are the Stacks' signature);
  - fractured crystalline rock for `par_crystal_outcrop` and `mrb_crystal_shrine`;
  - `par_sil_veil`'s curtains;
  - silhouette towers rimmed on the right only, with their feet bedded in roofs;
  - `par_lattice_screen`'s openings;
  - `mrb_stone_ring`'s depth and light;
  - `par_tower_feet`'s doors at 68..72;
  - `mrb_ward_well`'s windlass.

**Next.** Finish those items and render a review set. Run round 2 with both critics, then bake.

**For `docs/MAGESRISE_ART.md`:**
- The cold blue lights carry no warm `flames`. Give them a cold light patch when wiring. They are:
  - `lg_summoning_brazier`
  - `ex_wall_brazier`
  - the ward-lamps
  - `ex_orb_lantern`
  - the grimoire lamp
  - `sw_ward_lamp`
  - `sc_orb_lamp`
- The ward gate's opening is 56 x 100.
- `ex_ward_lamp_bracket` is anchored so that its light sits at about 77.

### `dukesrow` (Tier M, 170 pieces)
**State.** All 170 pieces exist, and every group passes `check.mjs` with 0 problems. The critics have not reviewed it yet: round 1 was started and then stopped.

**Next.** Render the review set (`sheet.mjs`, `cross.mjs`, `mock.mjs`). Run critics round 1 and round 2, then bake. The builders named these as their weakest pieces:
- `dr_grotto`
- `dr_trompe_arcade`
- `dr_ceil_trellis`
- `drp_balcony`'s iron apron
- `par_sil_chimneys`
- `par_sil_yews`
- `drb_lime_allee`

## Not started
**Phase 3**, the castle wings. Their briefs and skeletons are in place (`docs/briefs/art-<area>.md`, `tools/art/<area>/`).
- **Tier M:**
  - `ossuary`
  - `conservatory`
  - `menagerie`
  - `mirrors`
  - `foundry`
  - `observatory`
  - `ramparts`
- **Tier L:**
  - `clock`
  - `spire`
