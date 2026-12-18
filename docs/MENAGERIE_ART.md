# The Menagerie's art library (18 December 2026)

Castle Velscour wing `menagerie` (castle area 12, sphere 4; Wolf's Stride; its boss the Chimera is not drawn here).

The Dark Lord's beast-house, reached across a ring chasm from the Armoury. Once a show:
- a RING with a striped kerb and tiers of benches under a dull red and ochre BIG-TOP on a king pole;
- beast wagons with painted panels and a tamer's pedestal.

Behind the show is the working house:
- rows of CAGES with heavy round bars set in stone;
- bear pits walled in boulders;
- an aviary under knotted netting;
- kennel runs, keepers' tack walls and feeding cranes.

A faded FRESCO of exotic beasts runs round the old hall. Everything is clawed, gnawed, chained and strawed. Lamplight and a high window's moonlight come from the upper right.

**170 pieces (Tier M)**:
- 22 parallax strips;
- 25 surfaces: 11 walls, 8 floors, 6 ceilings;
- 18 ledges, 5 of them chain-hung;
- 13 large background objects;
- 60 scenery;
- 9 large showpieces;
- 23 extras.

The pieces are painted in code in `tools/art/menagerie/` and baked to `assets/menagerie/<group>/<key>.png`, with `assets/menagerie/manifest.json`. **They are not wired into the game yet.** Every key, size and use is in the generated **`docs/MENAGERIE_CATALOG.md`**. The brief is `docs/briefs/art-menagerie.md`.

## Review status: approved by both critics in round 3
The library passes every automated check:
- `check.mjs` reports 0 problems and 0 scale flags in every group;
- `islands.mjs menagerie` reports 0;
- `review.mjs value menagerie all` reports 0 over the yardstick.

The two critics (`docs/briefs/area-art-critics.md`) said REVISE in rounds 1 and 2 and APPROVE in round 3 (18 December 2026). The rounds fixed:
- **Round 1:**
  - the 13 held ledges were one drawing recoloured on stubs that ended in air;
  - one purple brick under four walls;
  - claw furrows that read as vents;
  - banded walls repeating every 128 px up the wall;
  - a crisp fresco and wallpaper tack and trophy walls;
  - chain-link aviary netting;
  - a stockade like the Woods palisade;
  - near silhouettes tangled in 1 px lines, with no lit rim;
  - a black-hole aviary dome;
  - a chimera drawn differently on every piece;
  - gold chains;
  - pieces that read as other things (a bench yoke, an anvil salt lick, handcuff hobbles, boot hooves, a skull in the limewash, a candle keystone, a torii shed post).
- **Round 2:**
  - a tonal line where claw_grit stacks over the banded walls;
  - green hay in `par_hayloft`;
  - `ex_gnaw_marks` as a drip stain.

## Left for the next iteration (the critics' own list)
- **Ledges:** `mnp_cage_roof`, `mnp_perch_beam`, `mnp_stockade_walk` and `mnp_trapeze_stand` end in short footed posts that read as table legs when the ledge floats. `mnp_keeper_gallery`'s wall-plate bracket is the model to follow.
- **Silhouettes:**
  - The silhouette rims are spaced single pixels; a continuous 1 px line, or 3–6 px runs, would read better.
  - `par_sil_trapeze`'s guy lines still cross `par_sil_gantry_cranes`.
  - `par_sil_giraffe_house` (mean 13) must stay the farthest strip, and wants taller doors.
- **Surfaces:**
  - `mn_ceil_hayloft`'s hay is khaki-olive and reads as shrubs; warm it toward `par_hayloft`'s tan.
  - `mn_ceil_bigtop` is the loudest band in a room.
  - `mn_wall_kennel_bays`' limewash starts on one straight course line.
  - `mn_floor_slurry_gutter` and `mn_floor_straw_flags` look alike.
  - The banded walls share 9.3% of their pixels with `mn_wall_claw_grit` (their top rows are claw_grit's, so it stacks above them without a seam). Re-measure after any edit.
- **Props:**
  - `ex_limewash_peel` is a featureless cloud.
  - `sf_salt_lick` is stone-grey.
  - `ex_shed_post` could read as a gibbet on its own.
  - `sf_horn_stand` reads as a telescope.
  - `sw_lead_board`'s loop reads as a noose.
  - `lg_trapeze_rig`'s torn net hole reads as a blot.
  - `ex_feathers` and `ex_scratch_old` are faint.
  - `sf_show_ball` may read as a pickup.
  - `sf_snake_basket` sits at a p90 of 129.
- **Technical:**
  - `ex_gnaw_marks` has an opaque wood backing with a straight east edge, so on timber of another tone it shows as a rectangle.
  - The 1 px aviary meshes may shimmer at non-integer phone scales.

## What makes it the Menagerie
* **Clawed gritstone.** Pecked gritstone courses (`mn_wall_claw_grit`, 256) with faint scratch sets. The heavy claw sets are decals (`ex_claw_rake`, `ex_claw_gouge`).
* **Banded walls that stack.** `mn_wall_kennel_bays`, `mn_wall_fresco`, `mn_wall_cage_row`, `mn_wall_tack` and `mn_wall_trophy_studs` are 256 tall, with their band low. Their top rows are claw_grit's own, so a claw_grit tile above them continues the wall without a seam.
* **One chimera.** A lion side-on, a goat's head rising from its back and a serpent tail ending in a head. It is the one design (`chimera()` in `_bgobj_kit.mjs`) on the banner, the gate relief, the wagon panels and `sw_chimera_shield`, always dull, and never the boss.
* **Knotted net, round bars, iron chains.** The aviary is knotted, sagging net, never chain-link. Cage bars are 4 px in three values. Chains are `ENV.iron`.
* **One Velscour, no moon.** The castle is only in `par_sil_castle` (the Approach's design).

## Scale and light
- **Doors:** `ex_cage_house_door` is 42 clear, and its arch springs at 72.
- **Tall pieces, on purpose:**
  - the bgobj landmarks run up to 5.2 Strakers (`mnb_birdcage_tower` 106 x 334, `mnb_bell_tower` 176 x 322);
  - `sf_loft_ladder` is 100, `sf_lamp_post` 94 and `sc_cage_tackle` 89.
- **Lit pieces** (`flames`):
  - `sf_lamp_post` and `sw_swing_lamp`: flames about 78 px over the floor;
  - `ex_keeper_lantern`: about 80;
  - `ex_ring_cresset`: 112;
  - `sc_ring_lantern`: hung high.
  - No glow is baked into any piece.
- **Chain-hung ledges** (`chain: true`): `mnp_chain_cage_floor`, `mnp_chain_trapeze_board`, `mnp_chain_feed_cradle`, `mnp_chain_lift` and `mnp_chain_birdcage_gallery`.
- **The bell device:** `lg_bell_post` and `mnb_bell_tower`.
