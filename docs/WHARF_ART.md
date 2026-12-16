# The Drowned Wharf's art library (16 December 2026)

Phobos district `wharf` (level 3, 6 rooms; it gives `ph_sluice`): the river quarter under the water-gate, half drowned when the great
sluice was shut. Everything is WATER-WORKED TIMBER and TIDE: tarred, caulked, clenched, lashed, salted, barnacled, weeded, silted; dim
and cold, the moon upper right on wet tar, warmth only in a few ship's lanterns and a tar-kettle fire.
**140 pieces (Tier S)**: 18 parallax strips, 22 surfaces, 14 ledges (4 chain-hung), 10 large background objects, 48 scenery, 7 large
showpieces and 21 extras. Painted in code (`tools/art/wharf/`), baked to `assets/wharf/<group>/<key>.png` with
`assets/wharf/manifest.json`, **not wired into the game yet**. Every key, size, anchor and use is in the generated
**`docs/WHARF_CATALOG.md`**. Brief: `docs/briefs/art-wharf.md`; the run's rules: `docs/briefs/area-art-run.md`.
Both critics (`docs/briefs/area-art-critics.md`) APPROVED it in round 2 of 2, after round 1 sent back 15 + 15 FIX NOW items.

## What makes it the Wharf (and not the Aqueduct, the Rookeries or the Woods)
* **The great sluice wheel** is ONE design in three layers (`GW` in `_bgobj_kit.mjs`): `wb_sluice_wheel` (268 across), the wheel in
  `par_sluice_house` and the close rim in `par_sil_wheel_rim`. It is a LIFTING wheel, not a waterwheel: tar-dark timber, an iron tyre
  with a grooved rim and an endless hauling chain, a ratchet ring and pawl at the hub, a drum winding the two gate chains to the leaf.
* Surfaces are hull and quay timber: clinker strakes sweeping in a sheer with roves and oakum, hull ribs with scarfed futtocks, piles
  below the tide, a square-hewn log crib, an iron-strapped sluice frame, a fendered quay with dog-bone cramps, a net wall in a real
  knotted lattice, tabby, wrack, mussel beds; floors of deck, black silt with eel burrows, oyster midden, slipway, shingle, drowned
  boards under a skin of water, eelgrass.
* Timber ledges carry a cold moon line on row 0 (`ENV.cloud` 3..4), `wood[4]` under it and a dark `bark[1]` lip: it is what makes them
  read against the district's brown timber (`wetTop` in `_plats_kit.mjs`).

## Scale (measured by the critics against Straker, 64 px)
Warehouse doors 72 x 42 inside the jambs (frames only: `ex_knee_door_frame` is 92 x 84 with ship's knees outside the opening); capstan
bars 34..39; bollard 32 (a mooring post); crab pots 14..18; oar rack 109; harpoon rack 85; skiff 150 long; the barge is a short lighter
with its waterline painted (place it at a water edge); crane bale clears at 91; ship's lanterns put their flame 70+ over the floor
(`sw_ship_lantern` about 80, the barge's pole lantern 72); the boat shelter's lantern is unlit on purpose.

## Placement notes
* Wall pieces that sit higher than the default 48 carry an `anchor` (as in the Barracks and the Cinder Quarter); `sheet.mjs` and
  `mock.mjs` ignore it, the game uses it (`sw_cleat_hank` foot 66, `sw_net_pegs` foot 40, the lanterns).
* `whp_barge_gunwale` is held up by the water: give it water under it. `whp_mooring_dolphin` is 26 deep and ends at the tide line.
* All surfaces are 128 x 128; ceilings keep their detail in the bottom 32 rows (all the room painter shows of a ceiling).
* `wb_drowned_house` and `par_drowned_row` lean by whole-row shifts (no rotation), sunk in slumped silt to the first-floor sills.

## Leftover critic notes (none blocks)
`wh_wrack_curtain` fronds still read a little like roots; `sf_cork_floats` is small and quiet; `sf_rudder` reads only with its tiller;
the silt mounds are plain dark masses; the ratchet teeth barely show in the far silhouette; `par_sil_masts` is very faint.
