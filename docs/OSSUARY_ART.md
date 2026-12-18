# The Ossuary Catacombs' art library (18 December 2026)

Castle Velscour wing `ossuary` (castle area 9, sphere 2; its boss is the Bone Colossus, which is not drawn here).

The castle's catacombs, reached through the Long Library's cracked floor and a grate from the Drowned Aqueduct:
- galleries cut by pick into warm golden-brown TUFA;
- tiers of LOCULI, sealed with tiles or broken open, and ARCOSOLIA at the turnings;
- soot-black lamp niches;
- deeper in, the monks' architecture of BONE: walls of long-bone shafts and ends, skull bands, vertebra garlands, bone chandeliers, arms laid in bone, a bone chapel;
- pilgrims' scratched marks and faded vine-and-dove frescoes.

It is underground: no sky, no moon, no Colossus. Warm oil lamps burn in the niches, and cold moonlight falls as a thin dither down the lucernaria (only `par_sil_lucernarium` and `par_sil_grate` show it). Nothing else is lit.

**175 pieces (Tier M, 170 plus 5 added in review)**:
- 22 parallax strips;
- 27 surfaces: walls, floors and ceilings (`os_tufa_pick_b` and `os_bone_ends_b` are second keys of the main walls, with matching edges);
- 18 ledges, 5 of them chain-hung;
- 13 large background objects;
- 60 scenery;
- 9 large showpieces;
- 26 extras (`ex_open_loculus_a`, `ex_open_loculus_b` and `ex_lucernarium_mouth` were added in review).

The pieces are painted in code in `tools/art/ossuary/` and baked to `assets/ossuary/<group>/<key>.png`, with `assets/ossuary/manifest.json`. **They are not wired into the game yet.** Every key, size and use is in the generated **`docs/OSSUARY_CATALOG.md`**. The brief is `docs/briefs/art-ossuary.md`.

## Review status: three critic rounds, done
The two critics (`docs/briefs/area-art-critics.md`) said REVISE in all three rounds; three rounds is the limit, so the library is finished with the list below. Round 1 sent back 15 FIX NOW items each, and every one was made. The chief ones were:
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

Round 2 (17 December) found the round-1 grille coffer, gallows, shoring deck and bone cage still open, eight strips sharing one base fill, one arcosolium drawing stamped in nine pieces, stamped skulls, slate-blue stone against the warm tufa, ledge stubs like table legs and cornices lost against their walls. All were fixed: each gallery strip now has its own wall and ramp, the arcosolia differ, stone is warm peperino, ledges stand on tapered rock-cut corbels, and the cornices are darker than the walls.

Round 3 (18 December) left five faults a player would see, and all five were fixed after it, without a fourth round: `par_pilgrim_chapel`'s camouflage plaster and blood-like dado, `osb_skull_pyramid`'s cannonball triangle, the unreadable `sf_lion_foot`, a hairline every 128 px in `os_ceil_bone_coffers`, and the polka-dot repeat of `os_tufa_pick`.

## Left for the next iteration (the critics' own list)
- `os_tufa_pick`'s pick gouges still line up faintly every 128 px. Alternate it with `os_tufa_pick_b`, but lay `_b` singly, never in a run (its blocked opening is a stamped feature).
- Plaster losses are flat blobs in `os_ceil_stars` (its tufa islands also repeat every 128), `os_fresco_faded` and `os_vertebra_garland`.
- Four strip pairs still share 16–21% of their pixels (arms_wall with bone_rows, loculi with fresco, nave with arms, nave with bone_rows); the compositions differ, so it does not show in a pan.
- `lg_arcosolium`'s red orant lunette is the same drawing as a cell of `osb_arcosolium_chapel`.
- `ex_lucernarium_mouth` reads as a lampshade; it wants a short cold dither tongue below it.
- `sf_ossuary_box`'s slid lid reads as a barrel lying on it.
- `par_crossing` and `par_lamp_corridor` are regular block grids (the corridor's purple and ochre read as a checkerboard); `par_shored_gallery`'s lagging boards are all one width; `par_sil_crypt`'s piers have no lit edge; `par_flooded`'s lime threads read as cords.
- `osb_lucernarium`'s stair reads as crossed stringers; `osb_fresco_apse`'s unlit lamps should be clay brown.
- Hidden in play: `os_floor_channel` and `os_floor_fall` stamp every 64 px below the walking band; `os_ceil_stars` has a cornice band that stripes when stacked.

## What makes it the Ossuary (and not the Bone Yards or the Oubliette)
* **Warm pick-cut tufa, never flint or brick.** Benches of staggered gouges in rock beds that run through the tile edges, with a shadowed upper lip and a lit lower lip (`os_tufa_pick`, 42/68). The tufa's saturated orange step is muted to brown.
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
  - bgobj: `osb_bone_altar_wall` and `osb_pilgrim_shrine` (one lamp in a niche 74 px up).
  - No glow is baked into any piece: the lamp niches, `osp_lamp_niche_shelf` and `osb_fresco_apse`'s lamps are cold and sooted.
- **Chain-hung ledges** (`chain: true`): `osp_chain_corona`, `osp_chain_lowering_board`, `osp_chain_bier`, `osp_chain_lamp_gantry` and `osp_chain_bone_basket`.
- **Checks:** `check.mjs` reports 0 problems in every group, `islands.mjs ossuary` reports 0, and `review.mjs value ossuary all` reports 0 over the yardstick.
