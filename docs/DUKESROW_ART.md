# Dukes' Row's art library (16 December 2026)

Phobos district `dukesrow` is level 4, with 11 rooms. It gives `ph_gilded`.

It is the rich quarter, where the dukes keep their mansions and walled gardens for Velscour while the city starves:
- honey-ochre STUCCO fronts with painted quoins and gilt fillets;
- VERMICULATED rustication;
- gilded wrought iron;
- clipped TOPIARY;
- pleached limes and espaliered pears;
- pebble-mosaic walks, gazebos, sundials and coach houses;
- grand stairs.

Everything is GILDED, CLIPPED, PAINTED or POLISHED, and a little neglected now: moss in the gilt, an unclipped sprig. The livery is grey with gold. Moonlight comes from the upper right. The warmth is in a few lit mansion windows and the coach lamps.

**170 pieces (Tier M)**:
- 22 parallax strips;
- 25 surfaces: 11 walls, 8 floors, 6 ceilings;
- 18 ledges, 5 of them chain-hung;
- 13 large background objects;
- 60 scenery;
- 9 large showpieces;
- 23 extras.

The pieces are painted in code in `tools/art/dukesrow/` and baked to `assets/dukesrow/<group>/<key>.png`, with `assets/dukesrow/manifest.json`. **They are not wired into the game yet.** Every key, size and use is in the generated **`docs/DUKESROW_CATALOG.md`**. The brief is `docs/briefs/art-dukesrow.md`; the run's rules are in `docs/briefs/area-art-run.md`.

Both critics (`docs/briefs/area-art-critics.md`) approved it in round 2 of 2. Round 1 sent back 15 FIX NOW items each. The chief ones were:
- back walls brighter than Straker;
- a painted moon repeating on the ceiling;
- the Cloister's trompe arcade and topiary skyline;
- the Barbican's slate ashlar on the stair hall;
- five hanging ledges missing `chain: true`;
- coin-like gilt under the walking line.

The environment critic's last blocker in round 2 was `dr_yew_niche`, which read as weatherboard. The lead checked the fix before the bake.

## What makes it Dukes' Row (and not the Cloister, the Keep or the Conservatory)
* **Honey stucco and rustication, each its own construction.**
  - Painted quoins: `dr_stucco_quoins`.
  - Vermiculation as a dense maze of 2 px channels round lit ribs: `dr_vermiculated`.
  - Banded bossage: `dr_bossage`.
  - There is no white marble, which is the Cloister's.
* **Clipped, not wild.**
  - Yew in tight 2 to 3 px clusters, with one lit crest per tier: `dr_yew_niche`.
  - Pleached limes in leaf clusters over trained branches: `dr_ceil_pleached`, `drb_lime_allee`.
  - Pear espaliers, never ivy: `dr_espalier`.
  - The Duke's topiary: hounds on plinths, a tiered lead, spirals, cones and finials. Each has stray sprigs and a lit rim.
* **Gilt kept dull.** `ENV.gold` 1 to 3, with one glint at most and no gold 5 anywhere. There is never a gold dot, disc or mask on a walking row. The grotto masks are gold 1 to 2.
* **Grey with gold livery.** The Duke's key sits under a coronet on hatchments and the cartouche. A small key on the banner keeps it clear of the Gilded Key pickup.
* **One wind, from the right.** Smoke breaks into puffs drifting left, and the trees lean left.
* **One moon, one Velscour.** The moon is only in `par_roofline_moon` and the castle only in `par_sil_velscour`. The painted-sky ceiling `dr_ceil_painted_sky` is a dimmed day sky with no moon.
* **Landmarks drawn one way across strip and bgobj**: the dovecote, belvedere, clock turret and orangery bay.

## Scale (measured by the critics against Straker, 64 px)
- **Doorways and stairs**:
  - The door pediment `ex_door_pediment` and `drb_dovecote` are exactly 42 x 72.
  - `drb_horseshoe_stair` opens 58 px between piers at each flight head.
  - `par_stair_hall`'s rail is open at each flight head.
- **Seats**:
  - fauteuil 18;
  - daybed 17;
  - porter's chair 17;
  - exedra 17.5;
  - tabouret 20.
- **Garden pieces**:
  - `lg_sundial` has its dial at 39 and stands 48 overall. That is under the large group's 64 px minimum, and it is the check's one scale flag, made on purpose at the props critic's request.
  - `lg_garden_urn` is 74.
  - `drb_duke_statue` is larger than life (1.5x) on purpose.
- **Lights**:
  - Wall lamps hang at 88.
  - `ex_lantern_crook` is anchored with its lowest edge at 88.
  - `sc_crystal_lustre` is a ceiling piece with its lowest edge at 96.
- **Brightness**:
  - No prop or ledge body is over a mean of 78 or a p90 of 129.
  - Every back wall has a mean of 65 or less and a p90 of 110 or less. The exception is `dr_boiserie`, at 67/114, which was praised and kept.
- **No numerals**: no clock face has numerals, and the sundial has hour lines only.

## Placement notes
* Lit pieces carry `flames`, and these are the district's only warm lights:
  - `sw_coach_lamp`, `sw_lantern_arm` and `sw_girandole`;
  - `sc_hall_lantern` and `sc_chandelier`;
  - `lg_coach_lamps` (one lamp lit, one cold);
  - `ex_lamp_column`, `ex_candle_sconce` and `ex_lantern_crook`.
* Wall scenery that sits higher than the default 48 carries an `anchor`. `sheet.mjs` and `mock.mjs` ignore it.
* Surface sizes: `dr_stucco_quoins`, `dr_yew_niche`, `dr_railing_screen` and `dr_trompe_arcade` are 256. Every other surface is 128. `dr_railing_screen`'s bars stop at their finials about 110 px over the plinth, with dark yew above.
* The five chain-hung ledges are `drp_chain_swing`, `drp_chain_gallery`, `drp_chain_light_gantry`, `drp_chain_sedan` and `drp_chain_gate_bar`.
* Every ledge was laid from its frames at runs of 1 to 7, and nothing floats (`islands.mjs dukesrow` reports 0).

## Leftover critic notes (none blocks)
- **`drp_pergola_beam`**: a run of three reads a little like a trestle table. End the wall plates in scrolled tails 4 to 6 px above the bottom row.
- **`drp_balcony`**: its apron still carries single gilt pixels.
- **`drp_gazebo_cornice`**: its walking line is 91. Lift row 0 to about 120.
- **Topiary in hedge rooms**: the topiary is close in value to the hedge strips. Give it a lit rim on the hedge side.
- **`ex_boiserie_dado`**: the shell in its middle panel reads a little like a lock.
