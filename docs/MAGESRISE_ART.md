# Mages' Rise art library (16 December 2026)

Phobos district `magesrise` is level 4. It has 10 rooms and gives `ph_wards`. It is the mages' district on a rise of the city:
- slender WARDED TOWERS with conical caps of lozenge slate and notched ward-ring crowns;
- a loggia, colleges and ward-gates;
- standing WARD-STONES cut with glyphs that glow a faint cold violet.

The rise itself is a crystal outcrop, with violet and blue prisms breaking out of fractured rock under the towers. The Rise's guard wear royal blue. The Chain Duke's ochre padlocked chains hang across its gates and bells, because the Wardwright sold him the wards.

It is not a laboratory (the Lab), a library (the Stacks) or an observatory. It is WARDS: glyph stone, brass ward-nails, interlace screens, ward-bells and crystal. Moonlight comes from the upper right. The only other light is the wards' faint violet and a few cold blue lamps.

**170 pieces (Tier M)**:
- 22 parallax strips;
- 25 surfaces (11 walls, 8 floors, 6 ceilings);
- 18 ledges, 5 of them chain-hung;
- 13 large background objects;
- 60 scenery;
- 9 large showpieces;
- 23 extras.

Where things are:
- The pieces are painted in code in `tools/art/magesrise/`.
- They are baked to `assets/magesrise/<group>/<key>.png`, with `assets/magesrise/manifest.json`.
- **They are not wired into the game yet.**
- Every key, size and use is in the generated **`docs/MAGESRISE_CATALOG.md`**.
- The brief is `docs/briefs/art-magesrise.md`; the run's rules are in `docs/briefs/area-art-run.md`.

Both critics (`docs/briefs/area-art-critics.md`) approved it in round 2 of 2.
- Round 1 sent back 15 FIX NOW items from each critic. The main ones were:
  - book-presses (the Stacks' signature);
  - rock drawn like the Oubliette's;
  - geodes and a gold disc under the walking line that read as pickups;
  - glyphs that read as letters;
  - the Lab's spirit tripod;
  - a chest look-alike.
- In round 2 the props critic's last blocker was three ledges whose art leaked into their repeating frames. The lead checked that fix before the bake.

## What makes it the Rise (and not the Lab, the Stacks, the Approach or the Oubliette)
* **Ablaq**: banded stone in pale courses 13 to 15 px tall and dark courses 7 to 8 px, with blocks 32 to 64 long.
  - Walls: `mr_ablaq` (mean 49, kept under the floors' lit tops).
  - Strips: `par_rise_stair`, `par_scorched_walk`, `par_ablaq_hall`.
  - Showpieces: `mrb_twin_gate`'s horseshoe arch and `ex_ablaq_door_frame`.
* **Ward-glyphs**: carved marks that are never letters. The "<", ">" and f-like runes were replaced. The glow is a 1 to 2 step lift in the cut (`ENV.glassV`), never a halo.
* **Fractured crystal crag**: angular rock masses with prisms breaking out of the joints, radiating in groups (`par_crystal_outcrop`, `mrb_crystal_shrine`, `mr_crystal_outcrop`). There are no sine strata (the Oubliette's) and no geodes under the walking line.
* **Towers**: one design across strip and bgobj. Each has a lozenge-slate cone, a notched ward-ring crown, an ablaq body, and slits that climb with the stair (`mrb_stair_tower`). Silhouettes are rimmed on the right and top only, and stand bedded in a mass of roofs.
* **Ward-bells and the Duke's chain**: the bells are silenced with a padlocked chain (`sw_silenced_bell`, `lg_ward_bell_frame`). The grimoire lies open under the Duke's padlocked chain (`lg_chained_grimoire`).
* **Not a library**: `par_glyph_hall` has ward-niches and glyph panels, with no bookcases.

## Lights: cold, and carrying no `flames`
No piece in the Rise carries `flames`: the manifest has none. The engine turns `flames` into WARM lights, and every light here is cold. When wiring rooms, give the blue lamps and braziers a cold light patch instead:
- `lg_summoning_brazier`
- `ex_wall_brazier`
- `ex_orb_lantern`
- `ex_ward_lamp_bracket`
- `sw_ward_lamp`
- `sc_orb_lamp`
- the grimoire's lamp

`sf_lamp_pillar` is unlit.

## Scale (measured by the critics against Straker, 64 px)
- **Gates and doors**:
  - `lg_ward_gate`'s opening is 56 x 100, a warded gate and not a doorway.
  - `ex_ablaq_door_frame` is exactly 42 x 72, as are the bgobj doors.
  - `par_tower_feet`'s doors are 72 tall.
- **Furniture**:
  - `sf_college_bench`'s seat is at 18.
  - `lg_chained_grimoire`'s slope is 37 to 40.
  - `lg_scrying_basin`'s rim is at 36.
  - `sf_grimoire_weight`'s books are 19 to 22 wide.
- **Poles**: `sf_sigil_post` is 109 tall, its boards at 88 and 94. `sf_blue_standard` is 110 (a 3 m pole).
- **Hung pieces**: `sc_crotal_rope` is 96 and `sc_banner_pole` 84, for vaults of 192 and 180.
- **Feet**: `sw_mantle_peg`'s foot is at 8 (the cloak hangs nearly to the floor), and `sw_crystal_breach`'s at 14.
- **Ward lamp**: `ex_ward_lamp_bracket` is anchored so its light sits at about 77.
- **Brightness**: Straker is the brightest thing in every mock room. Every prop and ledge body has a mean of 80 or less and a p90 of 130 or less. Every bgobj's p90 is 89 or less.

## Placement notes
* Wall scenery that sits higher than the default 48 carries an `anchor`. `sheet.mjs` and `mock.mjs` ignore it.
* Surface sizes:
  - 256: `mr_runic_drum` (one drum per 256), `mr_scorched` (one ringed scar per 256), `mr_crystal_outcrop`, `mr_ward_plaster`, `mr_chain_sealed`, `mr_bell_wall` and `mr_voussoir`.
  - 64: `mr_slate_skin`, `mr_tumbling`, `mr_plinth_flags`, `mr_loggia_paving`, `mr_crystal_gravel`, and the ceilings other than `mr_ceil_orb_vault`.
  - All the rest are 128.
* `mr_ward_plaster` tiles only its stencilled field and frieze. Its dado and skirting are `ex_dado_skirting` (rail at 36 to 40, plinth 8), to be laid along the foot of the wall.
* The five chain-hung ledges are:
  - `mrp_chain_bell_gallery`
  - `mrp_chain_orb_gantry` (its orb hangs from the centre frame, so it shows on odd-length runs)
  - `mrp_chain_gate_bar`
  - `mrp_chain_lectern`
  - `mrp_chain_cradle`
* The hover stones (`mrp_hover_stone_a`, `_b`) read as held by the ward: a glow ring under each block touches its soffit.
* `mr_tumbling` is close to the Chapel's tumbling blocks because the brief asks for it. It is lit from the right, with p90 117.

## Leftover critic notes (none blocks)
- **`par_sil_veil`**: the curtains are brightest at the top. An aurora's brightest edge is at the bottom, so invert the fade and use 2 to 3 px bars.
- **Glyph panels** in `par_glyph_hall` and `par_ablaq_hall` read close to a table of text. Dull them to glassV 1 to 2 and wear away a third of the strokes.
- **`mrb_stone_ring`**: a brass bar between two stones has no purpose.
- **`mr_crystal_gravel`**: still has 1-row magenta dashes. `mr_ceil_orb_vault`'s orbs read a little like relics.
- **Repeated door heads**: the tympanum-and-glyph-lintel head recurs on five bgobj towers. 1 px intrados arcs remain in `par_ablaq_hall` and `par_glyph_hall`.
- **`sf_brass_marker`**: leans toward a small grave marker; a drum shape would be safer. `sf_chained_coffer`'s chains read a little yellow.
