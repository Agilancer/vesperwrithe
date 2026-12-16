# The Bone Yards' art library (16 December 2026)

Phobos district `boneyards` is level 3, with 10 rooms, and it gives `ph_charnel`. It is the city's great burial ground: rows on rows of the dead under turf and clay, walled in KNAPPED FLINT. Among the rows stand:
- flint mortuary chapels and charnel houses;
- the Ashwardens' columbarium and pyre houses with louvred stacks;
- lych-gates and the Lantern Watch's watch-houses;
- the mausoleums of the rich;
- ancient yews propped on crutches.

It is OPEN-AIR, EARTH, FLINT, YEW, ASH and LIME. It is not the castle's Ossuary, which is underground bone architecture. Moonlight comes from the upper right. The only warmth is in the Watch's lanterns and a pyre's embers.

**170 pieces (Tier M)**:
- 22 parallax strips;
- 25 surfaces: 11 walls, 8 floors, 6 ceilings;
- 18 ledges, 5 of them chain-hung;
- 13 large background objects;
- 60 scenery;
- 9 large showpieces;
- 23 extras.

Where things are:
- The pieces are painted in code in `tools/art/boneyards/` and baked to `assets/boneyards/<group>/<key>.png`, with `assets/boneyards/manifest.json`. **They are not wired into the game yet.**
- Every key, size and use is in the generated **`docs/BONEYARDS_CATALOG.md`**.
- The brief is `docs/briefs/art-boneyards.md`; the run's rules are in `docs/briefs/area-art-run.md`.

Both critics (`docs/briefs/area-art-critics.md`) approved it in round 2 of 2, with no FIX NOW left. Round 1 sent back 15 items from each critic, chiefly:
- skulls used as ornament;
- red-brick pyre walls (the Cinder's);
- a flint chequer (Bellmourn's);
- props brighter than Straker;
- V-pointed corbels under ledges.

## What makes it the Bone Yards (and not the Ossuary, Bellmourn or the Cinder Quarter)
* **Knapped flint**: coursed (`by_flint_coursed`) and galleted (`by_flint_galleted`), laced with tile in the pyre walls.
* **Flushwork**: lancet and hourglass-roundel panels in freestone strip (`by_flushwork_panels`). It is never a chequer, which is Bellmourn's.
* **Earth, not stone, holds the dead**: grave earth with one coffin whose lid has fallen in (`by_grave_earth`, a 256 tile), sunken graves and fresh clay. The dead show only as bones in the clay (`sx_turned_bones`). Skulls are never ornament: the charnel shelves hold coffins under palls.
* **Pyres**: pyre beds under flint hoods (`par_pyre_interior`), ash and charcoal over fired-clay slabs (`by_pyre_bed`), and cold split timber (`lg_pyre_stack`). There is no red brick.
* **One wind, from the right**: every plume widens into puffs and drifts left (`par_ash_yard`, `par_sil_pyre_smoke`, `byb_pyre_house`).
* **One Watch lantern**: `watchLantern` in `_large_kit.mjs` is used by four keys (`sw_watch_lantern`, `sc_watch_lantern`, `ex_crook_lantern`, `lg_watch_post`).
* **Grave markers that are not the castle's headstones**: bedhead boards, roofed crosses, iron crosses, grave rails and slate scrolls.
* **Lych-gates and yews**: the lych-gate beam is 94 px over the floor (`by_lychgate_frame`, 128). The yews are dense domes and columns, with crutches (`ex_yew_crutch`).

## Scale (measured by the critics against Straker, 64 px)
- **Doorways**: true 72 x 42 on `byb_charnel_house`, `byb_dead_house` and `byb_bier_house`. `ex_door_frame_flint` is 42 clear, springing at about 76, crown 80.
- **`lg_watch_box`**: 76 clear inside (sill 8, crown 84). `lg_bier_herse`'s pall top is at 50 to 52.
- **Seats**: `sf_mourning_bench` has its seat at 18 and an open back. The coffin stools are 18 to 19; the folded pall on one adds 2.
- **Flames**: every flame sits 77 to 97 px over the floor. Front-layer pieces are 35 px tall at most.
- **Brightness**: the pale stone sits a step under Straker everywhere (prop means 55 to 70, p90 about 105). Every bgobj's p90 is 84 or less.

## Placement notes
* Wall scenery that sits higher than the default 48 carries an `anchor`. `sheet.mjs` and `mock.mjs` ignore it.
* Surface sizes:
  - 256: `by_flushwork_panels`, `by_ledger_tablets`, `by_grave_earth`, `by_memento_frieze` and `by_pyre_wall`, so that each shows one motif per 256 px.
  - 64: `by_ceil_lych_slates`.
  - Everything else: 128.
* Ceilings keep their subject in the bottom 32 rows, which is all the room painter shows of a ceiling.
* The five chain-hung ledges are `byp_chain_watch_gantry`, `byp_chain_lid_hoist`, `byp_chain_coffin_cradle`, `byp_chain_grave_boards` and `byp_chain_spoil_skip`.
* Dark ledges carry a lit row 0 (131 to 160), so the walking line reads against the flint.
* `ex_lettered_lintel` and the bench's back rail carry only nicks and tooling marks, which are not legible at 1x.

## Leftover critic notes (none blocks)
- **Fields**: `by_memento_frieze` and `by_flushwork_panels` share `by_flint_coursed`'s field. Only their feature bands differ.
- **`by_ceil_smoke_hood`**: an even soot-black brick close to the Cinder's clinker. Rebuild it in flint with tile lacing, like the `par_pyre_interior` hoods.
- **`by_turf_rows`**: still has camouflage blobs and post-like shafts in the visible band.
- **`by_yew_litter`**: its root is a perfect sine.
- **`by_pyre_wall`**:
  - The rake scores read as tally marks (the Oubliette's), so scatter them.
  - The soot gradient restarts at the 256 wrap.
- **Repeats**:
  - `par_sil_elms`' twigs are a 1 px scribble.
  - `par_columbarium`'s urns float in the openings.
  - `by_ceil_yew_canopy` and `by_yew_mass` share one spray.
- **`byp_chain_watch_gantry`**: its lantern shows only on the centre tile of odd-length runs.
- **`byp_memento_cornice`**: the crossed spade and mattock read as a pale X. Give the spade a D-grip.
- **Small fixes**: `ex_lime_streaks` needs lower contrast and ragged ends. `sc_herb_bunches`' rosemary should go toward silver-green.
