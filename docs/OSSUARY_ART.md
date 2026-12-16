# The Ossuary Catacombs' art library (16 December 2026)

Castle Velscour wing `ossuary` (castle area 9, sphere 2; its boss is the Bone Colossus, which is not drawn here).

The castle's catacombs, reached through the Long Library's cracked floor and a grate from the Drowned Aqueduct:
- galleries cut by pick into warm golden-brown TUFA;
- tiers of LOCULI, sealed with tiles or broken open, and ARCOSOLIA at the turnings;
- soot-black lamp niches;
- deeper in, the monks' architecture of BONE: walls of long-bone shafts and ends, skull bands, vertebra garlands, bone chandeliers, arms laid in bone, a bone chapel;
- pilgrims' scratched marks and faded vine-and-dove frescoes.

It is underground: no sky, no moon, no Colossus. Warm oil lamps burn in the niches, and cold moonlight falls in slanting two-band beams down the lucernaria. Nothing else is lit.

**170 pieces (Tier M)**:
- 22 parallax strips;
- 25 surfaces: walls, floors and ceilings;
- 18 ledges, 5 of them chain-hung;
- 13 large background objects;
- 60 scenery;
- 9 large showpieces;
- 23 extras.

The pieces are painted in code in `tools/art/ossuary/` and baked to `assets/ossuary/<group>/<key>.png`, with `assets/ossuary/manifest.json`. **They are not wired into the game yet.** Every key, size and use is in the generated **`docs/OSSUARY_CATALOG.md`**. The brief is `docs/briefs/art-ossuary.md`.

## Review status: round 2 still to run
Round 1 of the critics (`docs/briefs/area-art-critics.md`) sent back 15 FIX NOW items each, and every one was made. The chief ones were:
- **Too bright or the wrong texture:**
  - a wicker-like hatch on walls as bright as the floors;
  - a "sea of skulls" (a skull band every 24–40 px);
  - bone that read as pebbles or flint;
  - a signinum floor brighter than Straker.
- **Lettering:** graffiti and tabulae that read as letters.
- **Pieces that read as something else:**
  - a night-sky ceiling;
  - an iron-grille coffer;
  - loculi the size of bricks in nine strips;
  - background objects pasted in as rectangles;
  - a hilltop village in two silhouettes;
  - a gallows in the collapsed gallery.
- **Props:**
  - a shoring deck on posts ending in the air;
  - an Oubliette-like iron cage;
  - vertebrae that read as coins;
  - skulls with lit eyes;
  - a door 2 px too narrow;
  - a lion foot like a boot, a root crack like a jellyfish, a chasse like a dovecote;
  - soot licks that read as blades.

Round 2 was stopped before it reported, when the owner asked for the merge. **Run it first when the run resumes.** The round-2 sheets are rendered by the commands in `docs/briefs/area-art-run.md`.

## What makes it the Ossuary (and not the Bone Yards or the Oubliette)
* **Warm pick-cut tufa, never flint or brick.** Staggered 4–8 px gouge clusters, with a shadowed upper lip and a lit lower lip (`os_tufa_pick`, 41/68). The tufa's saturated orange step is muted to brown.
* **Bone as walling in 8 px courses.** Long-bone shafts laid lengthwise alternate with courses of paired-condyle ends (ivory crowns, plum hollows, no lavender). There is at most one skull band per piece, and every bone piece has its own layout.
* **Loculi at true size.** 40–60 x 18 px in tiers about 23 px apart: in `os_loculi_tiers` and `par_loculi_gallery`, and sheared along a crack in `par_collapsed`. Nowhere else.
* **Marks, never letters.** Pilgrims' graffiti and tabulae are worn stroke clusters, crosses, anchors and palms.
* **The bell device.** A waisted bell sits in the bone arms (`osb_bone_arms`). The bell-cote has raking long-bone rafters under a skull finial.

## Scale and light
- **Fit and reach:**
  - `ex_bone_arch_door` is 42 clear up to 74.
  - `osb_bone_portal`'s opening is about 44 x 78.
  - `osb_bone_well`'s kerb is 32, with the drum at 56.
  - `sf_bone_chair`'s seat is at 18.
- **Lamps:** clay lamps share one 9 px profile lamp. Every wall flame burns 74–88 over the floor and every hung one at 104 or more, so none reads as the game's candle.
- **Lit pieces** (`flames`):
  - scenery: `sf_lamp_tree`, `sf_bone_lamp`, `sw_bone_niche`, `sw_lamp_arm`, `sc_smoke_bell`, `sc_bone_corona` and `sc_dove_lamp`;
  - large: `lg_bone_chandelier` and `lg_shoring_frame`;
  - extras: `ex_lamp_bracket` and `ex_bone_lamp_holder`;
  - bgobj: `osb_bone_altar_wall`, `osb_pilgrim_shrine` and `osb_fresco_apse`;
  - the lamp-niche glows in the parallax strips.
- **Chain-hung ledges** (`chain: true`): `osp_chain_corona`, `osp_chain_lowering_board`, `osp_chain_bier`, `osp_chain_lamp_gantry` and `osp_chain_bone_basket`.
- **Checks:** `check.mjs` reports 0 problems in every group. `islands.mjs ossuary` reports 0. Every ledge body has a mean of 75 or less and a p90 of 130 or less.

## Known weak spots (the builders' own; for round 2)
- `osp_sarcophagus_row`'s marble reads cool blue against the tufa.
- The stars of `os_ceil_stars` barely show.
- `par_fresco_gallery` and `par_pilgrim_chapel` average 55–56.
- The full loculi rows of `par_loculi_gallery` still read a little like tiles.
- `sf_lion_foot` looks a little like a pedestal.
- `sf_register_lectern`'s book is thin.
