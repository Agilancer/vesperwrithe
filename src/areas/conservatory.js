// Thorn Conservatory, room by room: the castle's glasshouses, over the Armoury, gone to briar. He comes into it up the
// stove flue (the Wall Kick's) from the hoarding into the stoke-hole under the houses, and it is read as the gardeners
// worked it: the stoke-hole and its boiler, the mains shaft over it, the great palm house in two tiers (the gallery at
// its eaves, the beds under it), the dome's lantern over the palm house, the long range of the vinery and the orchid
// house, the potting shed, the seed loft, the sunk propagating pit, the fernery grotto under the frame yard, the
// bell-house tower, and the briar-swallowed house where Mother Nettle is rooted. On the east side the stove house, the
// thorn walk, the water tower and its cistern, the pump house and the root cellar, and the head gardener's bothy over
// the cistern.
// Its ways up are iron stairs that turn at landings (each its own shape), the stove house's flue (the Wall Kick's), and
// the grapple's rings hung in the mains shaft: the iron rings of the old mains run from the stoke-hole up through the
// range to the font beside the lord. Before he has the Briar Grapple they are only rings he falls past (three falls
// down from that font to the stoke-hole, the short way home); with it they are the short way back up. Rules:
// docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Art: docs/CONSERVATORY_ART.md, CONSERVATORY_CATALOG.md
// (assets/conservatory/).
import { TILE, ROOMS } from '../rooms.js';
import { buildRoom, shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';
import { stairKit } from '../stairs.js';
import { stormSky } from '../castlesky.js';

const IRON = ['#dfe1dc', '#b8bec8', '#9198aa', '#525670', '#25253e'];   // white-painted cast iron, flaking to the grey under it
const DEAL = ['#b3824a', '#8a5a30', '#653c22', '#45271a', '#2b1814'];   // deal staging and duckboards
const BRICK = ['#b85c22', '#92401c', '#6a2818', '#461a16', '#2a1014'];  // the stoke-hole's flue brick
const ROCK = ['#8f98b5', '#6a7095', '#4c4f76', '#353558', '#24223f'];   // Pulhamite rockwork, cool cement
const POST = ['#25253e', '#b8bec8', '#9198aa', '#25253e'], LIP = 'cvp_lattice_girder';
const C = (K, floor = 'cv_quarry_basket', ceil = 'cv_ceil_glass_roof', fill = 'cv_flue_wall', tones = IRON) => K.skin(fill, floor, ceil, 2, 0.28).fog('#06121a').tone(0.7, tones);
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = 'cvp_pipe_catwalk') => { r.pl[x0 + ',' + (r.h - 2)] = kind; };
// the grapple's rings over a hatch, its middle at column cx (a tile edge: the hatch's six columns either side of it)
const ring = (r, cx, ...ys) => { for (const y of ys) r.rings.push({ x: Math.round(cx * TILE), y: y * TILE }); };
// A stair (src/stairs.js plans it: flights that turn back at landings) from the floor of row f up to row `to`, inside
// columns lo..hi, its last flight landing where ok(column, direction) says. Returns its head { c, d, y }.
const KITS = new WeakMap(), sk = (r) => { let s = KITS.get(r); if (!s) KITS.set(r, (s = stairKit(r))); return s; };
function stair(r, f, to, lo, hi, ok, o = {}) {
  const S = sk(r), q = S.plan(f, f - to, lo, hi, ok, { flights: [2, 3, 1, 4], nmin: 4, nmax: 12, ...o });
  if (!q) { (r.unstaired = r.unstaired || []).push(`${f}->${to} in ${lo}..${hi}`); return null; }
  return S.build(q, { post: (x, y0, y1) => (r.poles = r.poles || []).push({ x: x * TILE + 6, y0: y0 * TILE + 6, y1: y1 * TILE, c: POST }) });
}
// up to a hatch six wide from x0 in the vault: a stair from the floor of row f to the hatch's lip at row 2
function hatchUp(r, K, x0, f, lo, hi, o) {
  K.air(x0, 0, x0 + 5, 1);
  const e = stair(r, f, 2, lo, hi, (c) => c >= x0 + 1 && c <= x0 + 4, o);
  if (e) K.plat(Math.max(x0, Math.min(e.c, e.c + e.d)), Math.min(x0 + 5, Math.max(e.c, e.c + e.d)), 2, LIP);
  return e;
}
// a smooth flue six wide from x0 under a hatch in the vault, its sooted brick cheeks down to row y: nothing to stand on
// in it, so only the Wall Kick climbs it (he jumps into its mouth from the floor under it and kicks from cheek to cheek)
const flue = (K, x0, y) => K.solid(x0 - 2, 2, x0 - 1, y).solid(x0 + 6, 2, x0 + 7, y).wall('cv_flue_wall', x0, 0, x0 + 5, y, 0.62);

// the glasshouses that stand open to the night behind their iron: how high the view is set in the sky, and where its moon hangs
const OPEN = { conservatory_4j: { up: 90, moon: { fx: 0.62, y: 108 } }, conservatory_4k: { up: 20, moon: { fx: 0.4, y: 110 } }, conservatory_4l: { up: 90, moon: { fx: 0.44, y: 104 } }, conservatory_4n: { up: 20, moon: { fx: 0.76, y: 120 } }, conservatory_4o: { up: 20, moon: { fx: 0.55, y: 96 } }, conservatory_4q: { up: 60, moon: { fx: 0.62, y: 92 } }, conservatory_4r: { up: 60, moon: { fx: 0.34, y: 84 } }, conservatory_4v: { up: 40, moon: { fx: 0.72, y: 90 } }, conservatory_4w: { up: 200, moon: { fx: 0.5, y: 44 } }, conservatory_4x: { up: 130, moon: { fx: 0.34, y: 84 } }, conservatory_51: { up: 110, moon: { fx: 0.5, y: 112 } }, conservatory_50: { up: 130, moon: { fx: 0.4, y: 84 } }, conservatory_52: { up: 20, moon: { fx: 0.5, y: 120 } }, conservatory_a9: { up: 20, moon: { fx: 0.5, y: 100 } }, conservatory_ag: { up: 20, moon: { fx: 0.5, y: 110 } } };

const ROOM = {
  // ARRIVE, REST. The Stoke-hole: under the houses, where the stokers fed the great boiler that heated every range. The
  // flue he kicked up opens by the font; the boiler is still warm. Over it, in the vault, the mouth of the mains shaft,
  // with the iron rings the mains were slung from hanging under it: nothing climbs that, yet. Nothing waits here.
  conservatory_4i(r, K) {
    C(K, 'cv_pipe_trench', 'cv_ceil_purlins', 'cv_flue_wall', BRICK); K.air(1, 2, 38, 22);
    K.wall('cv_flue_wall', 0, 0, 39, 24, 0.7).band('par_boiler_room', 1, 38, 23, { dim: 0.45 });
    K.prop('large/lg_hotwater_boiler', 26, 23).prop('sf_coke_heap', 13, 23).prop('sw_altitude_gauge', 18, 17).prop('sw_six_thermo', 21.5, 16).prop('sw_riser_valve', 33, 23)
      .prop('extras/ex_stove_scorch', 9, 14).prop('extras/ex_water_stain', 31, 10).prop('sx_moss_lumps', 17, 23, { layer: 'front' }).prop('sf_crock_heap', 22, 23, { dim: 0.1 });
    K.hang('extras/ex_stoker_lantern', 10, 2).hang('sc_pipe_loop', 31, 2);
    K.candles(23, 10, 34);
    K.ent('save', 6, 23, { id: r.id }).ent('chest', 24, 23, { item: 'gold', id: r.id });
    ring(r, 20, 14, 7, 1);
  },
  // SET PIECE, A HALL IN TWO TIERS, the wing's hub. The Palm House: the great glass house, its beds on the floor (the
  // broken palm that burst the roof stands in the middle one), the cast-iron gallery round the eaves on its columns, the
  // iron stair up through a well in the gallery, and over the gallery the stair on up into the dome's lantern. The
  // stoke-hole's door and the thorn walk's open on the beds; the stove house's on the gallery. A mantis among the palms
  // on the gallery, the first; the creepers hang from the iron, and one of the beds bites.
  conservatory_4j(r, K) {
    C(K, 'cv_quarry_basket', 'cv_ceil_glass_roof', 'cv_flue_wall'); K.air(1, 2, 78, 47);
    K.solid(1, 23, 14, 24).plat(15, 70, 23, 'cvp_gallery_scroll').solid(71, 23, 78, 24);   // the gallery at the eaves: stone at its ends (the stove house's door on the east one), iron between
    K.solid(40, 44, 50, 47);   // the great bed on its brick plinth, four courses high
    // the iron stair from the beds to the gallery: east to a landing on its post by the bed, back west up through a well
    // in the gallery
    K.up(24, 47, 12).plat(36, 39, 36, LIP).down(23, 23, 13).pole(39.1, 37, 48, POST);
    // over the west end, a dog-leg up to the lantern's hatch: west to a landing on the end wall, back east under the hatch
    K.down(5, 13, 10).plat(1, 4, 13, LIP).up(5, 12, 11).air(12, 0, 17, 1).plat(16, 17, 2, LIP);
        K.wall('cv_glazing', 0, 0, 79, 49, 0.7).band('par_palm_nave', 1, 78, 48, { dim: 0.42 }).band('par_far_glass', 1, 78, 23, { dim: 0.45 });
    K.prop('bgobj/cvb_broken_palm', 45, 44, { dim: 0.2 }).prop('bgobj/cvb_fountain', 62, 48, { dim: 0.25 }).prop('sf_fan_palm', 42.5, 44).prop('sf_banana', 48, 44).prop('sf_cycad', 18, 48).prop('sf_papyrus_tub', 12, 48).prop('sf_aspidistra', 66, 48)
      .prop('sf_spider_stand', 30, 23).prop('sf_bromeliad_log', 56, 23).prop('sx_croziers', 44, 44, { layer: 'front' }).prop('extras/ex_frond_drift', 20, 48).prop('extras/ex_glasshouse_lamp', 4, 40)
      .prop('extras/ex_glasshouse_lamp', 75, 15).prop('extras/ex_condensation_runs', 50, 28).prop('sw_wheel_light', 40, 10);
    K.hang('sc_tie_boss', 40, 2).hang('sc_rise_lamp', 56, 2).hang('sc_fern_basket', 16, 24).hang('sc_hung_pan', 70, 24);
    K.candles(48, 6, 70); K.candles(23, 34, 62);
    K.foe('mantis', 44, 23);   // on the gallery among the palms, alone: the first
    K.foe('creeper', 36, 2).foe('creeper', 64, 24).foe('centipede', 58, 48);
    K.sentry('flytrap', 45.5, 44);   // in the great bed
    r.debut = 'mantis';
    r.calm = [[1, 30, 12, 48], [66, 30, 78, 48], [66, 2, 78, 23], [10, 2, 30, 23]];   // the stoke-hole's door, the thorn walk's, the stove house's, the lantern's hatch
  },
  // The Thorn Walk: three screens of the old pleached walk along the foot of the stove house, roofed in rafters the
  // briar has had; the nettle bed in the middle of it. Its west end is under the stove house's flue (a smooth well:
  // fallen down from the stove house, climbed only by the Wall Kick); its east end is a dead end, the old boiler stack's
  // pier standing off the end wall with something left on its head (the kick again, up the chimney between). The first
  // time he walks it, a walking yew stands at the end, warded by the briar crowns: break them, then cut it down.
  conservatory_4k(r, K) {
    C(K, 'cv_root_heave', 'cv_ceil_briar_rafters', 'cv_flue_wall', DEAL); K.air(1, 2, 118, 22);
    flue(K, 17, 13);
    K.solid(56, 21, 70, 22);   // the nettle bed: two courses of edging, hopped
    K.solid(106, 6, 108, 22);   // the boiler stack's pier; between it and the end wall, the chimney
    K.wall('cv_briar_burst', 0, 0, 119, 24, 0.7).band('par_briar_corridor', 25, 105, 23, { dim: 0.45 }).band('par_nettle_bed', 56, 70, 21, { dim: 0.5 }).wall('cv_flue_wall', 109, 2, 118, 22, 0.66);
    K.prop('bgobj/cvb_thorn_arch', 40, 23, { dim: 0.25 }).prop('sw_briar_fan', 30, 16).prop('sf_bramble_clump', 76, 23).prop('sf_briar_staging', 88, 23).prop('sx_briar_low', 26, 23, { layer: 'front' })
      .prop('sx_nettles', 60, 21, { layer: 'front' }).prop('sx_nettles', 67, 21, { layer: 'front' }).prop('extras/ex_cane_rising', 100, 14).prop('extras/ex_cane_branch', 72, 10).prop('extras/ex_cane_snapped', 47, 8)
      .prop('sf_nettle_clump', 63, 21).prop('extras/ex_flue_pier', 107, 6, { dim: 0.1 });
    K.hang('sc_briar_bar', 60, 2).hang('sc_briar_bar', 92, 2, { flip: true });
    K.candles(23, 10, 100);
    K.ent('chest', 107, 6, { item: 'gold', id: r.id, far: true });   // on the pier's head: the Wall Kick's
    K.foe('bramble', 44, 23).foe('bramble', 80, 23).foe('thistle', 64, 12).foe('centipede', 94, 23).foe('moth', 72, 8);
    K.sentry('flytrap', 52, 23);
    r.calm = [[1, 2, 10, 23], [11, 2, 28, 23]];   // the palm house's door; under the flue, where he comes down it
    r.scen = { type: 'sigils', title: 'THE BRIAR CROWNS', text: 'THE OLD BRIAR CROWNS WARD THE WALKING YEW AT THE END OF THE WALK. BREAK THEM, THEN CUT IT DOWN.', note: 'BREAK THE BRIAR CROWNS', killNote: 'CUT DOWN THE YEW', won: 'THE WALK IS CLEAR',
      mark: { kind: 'treant' }, spots: [P(98, 23)], stones: [P(36, 23), P(63, 21), P(84, 23)], ref: 'scenery/sf_briar_stump', hp: 3, guard: [at('bramble', 92, 23)], pool: ['bramble', 'thistle', 'bramble'], points: [P(48, 23), P(76, 23), P(100, 23)], max: 2, every: 170 };
  },
  // The Stove House: the hot house of the east side, where the tender things were kept over the flues. The stove's
  // chimney up the back wall, the hot-bed on its brick walls, the banana. In the floor, the trap down the flue to the
  // thorn walk. The newts that came up the flues live in the hot-bed's pit, walled in brick: the first of them.
  conservatory_4n(r, K) {
    C(K, 'cv_pipe_trench', 'cv_ceil_purlins', 'cv_flue_wall', BRICK); K.air(1, 2, 38, 22);
    K.solid(26, 20, 26, 22).solid(35, 20, 35, 22);   // the hot-bed's brick walls, its tan pit between them
    trap(r, 17, 'cvp_flue_top');
    K.wall('cv_flue_wall', 0, 0, 39, 24, 0.7).band('par_stove_house', 1, 38, 23, { dim: 0.45 });
    K.prop('bgobj/cvb_stove_chimney', 10, 23, { dim: 0.3 }).prop('large/lg_propagation_case', 10, 23).prop('sf_banana', 24, 23).prop('sf_coke_heap', 5, 23, { dim: 0.1 }).prop('sw_pipe_run', 30, 15)
      .prop('sw_altitude_gauge', 13, 17).prop('extras/ex_stove_scorch', 22, 8).prop('sx_moss_lumps', 12, 23, { layer: 'front' });
    K.hang('extras/ex_stoker_lantern', 30, 2);
    K.candles(23, 4, 34);
    K.foe('firenewt', 30, 23);   // in the hot-bed's pit, alone: the first (its coals break on the brick)
    r.debut = 'firenewt';
  },
  // A SHAFT, three storeys. The Water Tower: the sectional iron tank on its battered piers in the middle of it, the
  // deck at the tank's foot and the deck at its rim, an iron stair up each storey. The stove house's door at the foot;
  // at the head the pump house's and the spirit passage to the Ramparts. High over the rim deck, on the tank's top,
  // a shelf nothing he has yet reaches. Wasps nest in the iron; a frill spitter keeps the middle deck, the first.
  conservatory_4x(r, K) {
    C(K, 'cv_duckboards', 'cv_ceil_purlins', 'cv_flue_wall', IRON); K.air(1, 2, 38, 72);
    K.solid(1, 48, 6, 49).plat(7, 32, 48, 'cvp_pipe_catwalk').solid(33, 48, 38, 49);   // the deck at the tank's foot
    K.solid(1, 23, 6, 24).plat(7, 32, 23, 'cvp_cistern_rim').solid(33, 23, 38, 24);   // the deck at its rim, the doors on its stone ends
    const ends = (c, d) => (d < 0 && c === 6) || (d > 0 && c === 33);
    stair(r, 73, 48, 2, 37, ends, { well: true, keep: [[1, 64, 7, 72]], flights: [2], nmax: 13 });
    stair(r, 48, 23, 2, 37, ends, { well: true, flights: [3, 2] });
    K.plat(17, 22, 11, 'cvp_slate_shelf');   // the shelf on the tank's top: a perch for later
    K.wall('cv_algae_glass', 0, 0, 39, 74, 0.7).band('par_sil_water_tower', 1, 38, 72, { dim: 0.4 }).band('par_glass_range', 1, 38, 47, { dim: 0.45 }).band('par_far_glass', 1, 38, 22, { dim: 0.46 });
    K.prop('bgobj/cvb_water_tower', 20, 73, { dim: 0.25 }).prop('sf_standpipe', 34, 73).prop('sf_lead_tank', 8, 48).prop('extras/ex_gutter_downpipe', 36, 73, { dim: 0.1 }).prop('extras/ex_rust_weep_bolt', 12, 60)
      .prop('extras/ex_algae_streaks', 30, 36).prop('sw_hose_coil', 4, 18).prop('extras/ex_standpipe_column', 33, 48, { dim: 0.1 });
    K.hang('sc_tie_boss', 20, 2).hang('sc_pipe_loop', 32, 24);
    K.candles(73, 12, 28); K.candles(48, 24); K.candles(23, 6, 33);
    K.ent('chest', 19, 11, { item: 'arms', id: r.id, far: true });
    K.foe('frillspitter', 24, 48);   // on the middle deck, alone: the first
    K.foe('wasp', 10, 60).foe('wasp', 30, 34).foe('wasp', 14, 14);
    r.debut = 'frillspitter';
    r.calm = [[1, 56, 10, 73], [1, 2, 10, 23], [29, 2, 38, 23]];   // the stove house's door; the pump house's; the spirit passage
  },
  // The Pump House: the slate cistern and the pump that filled the water tower from it, the head of the cistern's mains.
  // In the floor the trap down to the root cellar. Toads in the wet, a lily in the drain.
  conservatory_4y(r, K) {
    C(K, 'cv_glass_tiles', 'cv_ceil_purlins', 'cv_flue_wall'); K.air(1, 2, 38, 22);
    trap(r, 17, 'cvp_cistern_rim');
    K.solid(27, 20, 27, 22).solid(33, 20, 33, 22);   // the slate cistern's ends, the toads' wet between them
    K.wall('cv_algae_glass', 0, 0, 39, 24, 0.7).band('par_glass_range', 1, 38, 23, { dim: 0.45 });
    K.prop('large/lg_cistern_pump', 24, 23).prop('sf_syringe_pail', 12, 23).prop('sf_hose_reel', 14.5, 23, { dim: 0.1 }).prop('sw_hose_coil', 14, 16).prop('extras/ex_algae_streaks', 6, 12).prop('extras/ex_wiped_glass', 24, 9);
    K.hang('sc_pipe_loop', 9, 2);
    K.candles(23, 4, 24);
    K.ent('chest', 21, 23, { item: 'gold', id: r.id });
    K.foe('lashtoad', 29, 23).foe('lashtoad', 30, 23);   // in the cistern (the east one kept out of the doorway's pocket)
    K.sentry('snapper', 9.5, 23);
    r.calm = [[1, 2, 26, 23], [34, 2, 38, 23]];   // nothing on the floor outside the cistern
  },
  // A wrong turn that pays. The Root Cellar: the forcing cellar under the pump house, its soil dark and deep, one stair
  // up to the trap. The old forcing bed's brick lid is cracked through: the Grave Dive breaks it. The moles have had the
  // soil.
  conservatory_4z(r, K) {
    C(K, 'cv_compost_shards', 'cv_ceil_briar_rafters', 'cv_pot_bank', DEAL); K.air(1, 2, 38, 22);
    K.air(17, 0, 22, 1).down(18, 2, 21).plat(17, 17, 2, LIP);   // one flight down the cellar wall from the trap
    K.solid(3, 18, 12, 22).air(4, 19, 11, 22); r.crack = { x0: 4, y0: 18, x1: 11, y1: 18 }; for (let x = 4; x <= 11; x++) r.bm[18 * r.w + x] = 4;   // the forcing bed: its lid the dive's
    K.wall('cv_pot_bank', 0, 0, 39, 24, 0.7).band('par_potting_range', 13, 38, 23, { dim: 0.48 });
    K.prop('sf_rhubarb_forcer', 7.5, 18).prop('sf_long_toms', 34, 23).prop('sf_loam_sack', 14, 23).prop('extras/ex_soil_spill', 26, 23).prop('sx_pot_shards', 30, 23, { layer: 'front' });
    K.candles(23, 36);
    K.ent('chest', 8, 23, { item: 'arms', id: r.id, far: true });
    K.foe('mole', 31, 23).foe('sporepod', 35, 23).foe('spider', 8, 2);
  },
  // The Cistern: two storeys of slate tank under the iron walk that crosses it, between the lantern's door and the pump
  // house's; the stair up the far wall to the bothy's trap. The water is deep and black; what lies at the bottom of it
  // lies there until he can swim.
  conservatory_4r(r, K) {
    C(K, 'cv_duckboards', 'cv_ceil_purlins', 'cv_flue_wall', IRON); K.air(1, 2, 38, 47);
    K.solid(1, 23, 7, 24).solid(32, 23, 38, 24).plat(8, 31, 23, 'cvp_cistern_rim');   // the rims at the doors and the iron walk between
    K.solid(1, 25, 3, 47).solid(36, 25, 38, 47);
    r.liquids.push({ kind: 'water', look: 'deep', x0: 4, y0: 26, x1: 35, y1: 47 });   // its surface three rows under the walk: a view shows only 4 to 5 rows below his feet, and it must read from the walk
    hatchUp(r, K, 17, 23, 16, 37, { keep: [[32, 17, 38, 22]], flights: [3], nmax: 9 });
    K.wall('cv_algae_glass', 0, 0, 39, 49, 0.7).wall('cv_pulhamite', 4, 25, 35, 47, 0.6).band('par_glass_range', 1, 38, 22, { dim: 0.45 });
    K.prop('extras/ex_algae_streaks', 6, 14).prop('extras/ex_condensation_runs', 30, 12).prop('extras/ex_rust_weep_bolt', 20, 27).prop('sf_carboy', 5.5, 23);
    K.hang('sc_hung_pan', 34, 2);
    K.candles(23, 3, 36);
    K.ent('chest', 20, 48, { item: 'arms', id: r.id, far: true });   // at the bottom of the tank: Tidebreath's
    K.foe('lashtoad', 14, 23).foe('lashtoad', 22, 23).foe('spider', 26, 2);
    r.calm = [[1, 2, 13, 23], [26, 2, 38, 23]];   // the lantern's door; the pump house's door
  },
  // A SHAFT. The Dome Lantern: the palm house's lantern, the ring of its ribs round a stair that climbs from the
  // palm house's hatch to the ring walk, where the vinery's door and the cistern's open either side. Moths at the glass.
  conservatory_4l(r, K) {
    C(K, 'cv_glass_tiles', 'cv_ceil_lantern_ridge', 'cv_flue_wall'); K.air(1, 2, 38, 47);
    K.solid(1, 23, 6, 24).plat(7, 32, 23, LIP).solid(33, 23, 38, 24);   // the ring walk at the lantern's foot, its stone ends at the doors
    stair(r, 48, 23, 2, 37, (c, d) => (d < 0 && c === 6) || (d > 0 && c === 33), { well: true, keep: [[10, 38, 19, 47]], flights: [2, 3] });
    K.wall('cv_glazing', 0, 0, 39, 49, 0.7).band('par_sil_dome', 1, 38, 47, { dim: 0.4 }).band('par_far_glass', 1, 38, 22, { dim: 0.45 });
    K.prop('sw_wheel_light', 20, 12).prop('extras/ex_ridge_cresting', 20, 4).prop('extras/ex_lattice_pier', 4, 48, { dim: 0.1 }).prop('extras/ex_lattice_pier', 35, 48, { dim: 0.1 }).prop('sf_glazing_lights', 34, 23)
      .prop('extras/ex_pane_crack', 9, 32);
    K.hang('sc_tie_boss', 20, 2).hang('sc_rise_lamp', 8, 24);
    K.candles(48, 4, 35); K.candles(23, 12, 28);
    K.foe('moth', 6, 36).foe('moth', 33, 33).foe('spider', 30, 2);
    r.calm = [[10, 30, 29, 48], [1, 2, 9, 23], [30, 2, 38, 23]];
  },
  // DEVELOP, the long range. The Vinery and the Orchid House under one run of glass: west, the vinery's rods on the
  // limewashed wall and the grapple's cell beyond them; east, the staging where the orchids were grown and the Wardian
  // cases. Three ways down in its floor: the seed loft's trap, the mains shaft's (a fall to the potting shed's level),
  // and over it all, in the roof, the font's trap and the mains' rings under it. A cage ape loose among the staging, the
  // first. The first time he comes, the thorn's things come for the last Wardian case: keep it.
  conservatory_4o(r, K) {
    C(K, 'cv_glass_tiles', 'cv_ceil_briar_rafters', 'cv_flue_wall', DEAL); K.air(1, 2, 118, 22);
    K.plat(62, 80, 19, 'cvp_staging_top');   // the orchid staging
    trap(r, 44, 'cvp_staging_top'); trap(r, 97);
    ring(r, 29, 14, 7, 1);   // under the font's trap: the grapple's
    K.wall('cv_torn_trellis', 0, 0, 119, 24, 0.7).wall('cv_wardian_shelves', 56, 2, 118, 22, 0.66).band('par_vinery', 1, 55, 23, { dim: 0.45 }).band('par_orchid_house', 56, 118, 23, { dim: 0.45 });
    K.prop('bgobj/cvb_vinery', 14, 23, { dim: 0.25 }).prop('large/lg_wardian_case', 92, 23).prop('sf_hessian_rolls', 37, 23).prop('sf_tip_barrow', 54, 23).prop('sw_shade_roll', 70, 10).prop('sw_cactus_pot', 86, 14)
      .prop('extras/ex_algae_streaks', 110, 12).prop('extras/ex_flaking_paint', 22, 8).prop('sf_cane_pipe', 4, 23).prop('extras/ex_glasshouse_lamp', 33, 14).prop('extras/ex_glasshouse_lamp', 105, 14);
    K.hang('sc_fern_basket', 66, 2).hang('sc_hung_pan', 84, 2).hang('sc_seedling_shelf', 50, 2);
    K.candles(23, 8, 60, 112); K.candles(19, 72);
    K.foe('ape', 74, 23);   // among the staging, alone: the first
    K.foe('moth', 64, 10).foe('mantis', 86, 23);
    r.debut = 'ape';
    r.calm = [[1, 2, 10, 23], [20, 2, 37, 23], [36, 2, 57, 23], [104, 2, 118, 23]];   // the grapple's door; under the font's trap; the loft's trap; the lantern's door
    r.scen = { type: 'ward', title: 'THE LAST CASE', text: 'THE THORN WANTS THE LAST WARDIAN CASE AND THE FERNS IN IT. KEEP THEM OFF IT.', note: 'KEEP THE WARDIAN CASE', won: 'THE CASE IS KEPT', lost: 'THE CASE IS BROKEN',
      keep: { x: P(70, 23)[0], y: 23 * TILE, ref: 'large/lg_wardian_case', hp: 14 },
      waves: [[at('mantis', 58, 23), at('centipede', 86, 23)], [at('centipede', 60, 23), at('mantis', 84, 23), at('mantis', 88, 23)], [at('mantis', 58, 23), at('centipede', 86, 23)]] };   // from both ends of the staging; the last the smallest
  },
  // The Mains Shaft: where the heating mains rise from the stoke-hole to the range, two storeys of sooted brick, the
  // rings they were slung from hanging up the middle of it. Fallen down from the range; climbed only on the Briar
  // Grapple. Its foot is the potting shed's door, and the trap down to the stoke-hole.
  conservatory_4m(r, K) {
    C(K, 'cv_pipe_trench', 'cv_ceil_purlins', 'cv_flue_wall', BRICK); K.air(1, 2, 38, 47);
    trap(r, 17, 'cvp_pipe_catwalk');
    ring(r, 20, 36, 27, 18, 9, 1);
    K.wall('cv_flue_wall', 0, 0, 39, 49, 0.7).band('par_boiler_room', 1, 38, 48, { dim: 0.45 });
    K.prop('sw_riser_valve', 31, 48).prop('sw_riser_valve', 9, 48).prop('sf_pipe_stack', 31, 48, { dim: 0.1 }).prop('extras/ex_pipe_flange_run', 28, 48).prop('extras/ex_flue_pier', 5, 48).prop('extras/ex_flue_pier', 36, 48)
      .prop('extras/ex_stove_scorch', 8, 30).prop('extras/ex_water_stain', 32, 20).prop('sw_altitude_gauge', 26, 41);
    K.hang('sc_pipe_loop', 31, 2).hang('extras/ex_stoker_lantern', 8, 2);
    K.candles(48, 12, 34);
    K.foe('spider', 5, 2).foe('spider', 34, 2).foe('moth', 34, 28);
    r.calm = [[1, 30, 12, 48], [12, 2, 28, 48]];   // the potting shed's door; the fall from the range
  },
  // The Potting Shed: tarred boarding, the bench under the window, pots by the hundred, the stair up to the seed loft's
  // trap. A seed gourd on the pot shelf over the west door; the roller that kept the pots has gone up to the loft.
  conservatory_4p(r, K) {
    C(K, 'cv_compost_shards', 'cv_ceil_briar_rafters', 'cv_pot_bank', DEAL); K.air(1, 2, 38, 22);
    hatchUp(r, K, 17, 23, 7, 32, { keep: [[1, 17, 6, 22], [33, 17, 38, 22]], flights: [2], nmax: 13 });
    K.wall('cv_pot_bank', 0, 0, 39, 24, 0.7).band('par_potting_range', 1, 38, 23, { dim: 0.45 });
    K.prop('large/lg_potting_bench', 30, 23).prop('sf_long_toms', 6, 23).prop('sf_riddle_heap', 12, 23).prop('sw_grafting_case', 34, 13).prop('sf_besom_trug', 35, 23, { dim: 0.1 }).prop('extras/ex_soil_spill', 24, 23);
    K.hang('sc_hung_pan', 9, 2);
    K.candles(23, 3, 22);
    K.plat(2, 7, 15, 'cvp_slate_shelf');   // the pot shelf over the west door
    K.sentry('seedspitter', 2.5, 15);   // on the pot shelf, out of the hatch's line; its roller has gone up to the loft
    r.calm = [[1, 2, 38, 23]];   // the rest of the shed is the doors' and the stair's
  },
  // The Seed Loft: over the potting shed and the propagating pit, the store of the seed and the shading: the cabinet of
  // drawers, the racks of packets, heads hung to dry. Two traps in its floor (the pit's a chute: he falls into it; the
  // potting shed's has its stair); one long flight up the east end, under the eaves, to the range's trap. A bombardier
  // in the sacks, the first.
  conservatory_4s(r, K) {
    C(K, 'cv_duckboards', 'cv_ceil_shade_blinds', 'cv_flue_wall', DEAL); K.air(1, 2, 78, 22);
    trap(r, 17, 'cvp_staging_top'); trap(r, 57, 'cvp_staging_top');
    K.air(44, 0, 49, 1).down(46, 2, 21).plat(44, 45, 2, LIP);   // one long flight up the loft's east end, west under the eaves into the range's trap
    K.wall('cv_staging_wall', 0, 0, 79, 24, 0.7).band('par_seed_store', 1, 78, 23, { dim: 0.45 });
    K.prop('large/lg_seed_cabinet', 7, 23).prop('sw_seed_rack', 28, 16).prop('sf_loam_sack', 36, 23).prop('sf_seed_trays', 53, 23).prop('sf_hessian_rolls', 75, 23, { dim: 0.1 }).prop('sf_riddle_heap', 27, 23)
      .prop('sw_glazier_shelf', 72, 14);
    K.hang('sc_seedling_shelf', 31, 2).hang('sc_hung_pan', 12, 2);
    K.candles(23, 3, 38);
    K.foe('bombardier', 33, 23);   // in the sacks, alone: the first
    K.foe('spider', 72, 2).foe('roller', 12, 23);   // the potting shed's roller, at its dung by the chute
    r.debut = 'bombardier';
    r.calm = [[10, 2, 78, 23]];   // the chute's trap, the bombardier's sacks, the potting shed's trap, the range's stair and the loft's east end
  },
  // The Propagating Pit: the sunk house where seed was brought on, its hot-beds a storey under the walks. The walks at
  // its doors (the potting shed's, the frame yard's) and the iron bridge between them over the pit; a stair down into
  // it to the fernery's door. The seed chute from the loft drops onto the bridge. The first time he crosses it, the old
  // jars in the pit have seeded and the brambles come out of them: break every jar.
  conservatory_4q(r, K) {
    C(K, 'cv_compost_shards', 'cv_ceil_glass_roof', 'cv_flue_wall', DEAL); K.air(1, 2, 38, 47);
    K.solid(1, 23, 9, 24).solid(30, 23, 38, 24).plat(10, 29, 23, LIP);   // the walks at the doors and the bridge between
    stair(r, 48, 23, 10, 37, (c, d) => (d < 0 && c === 9) || (d > 0 && c === 30), { well: true, keep: [[1, 40, 6, 47]], flights: [2], nmax: 13 });
    K.wall('cv_staging_wall', 0, 0, 39, 49, 0.7).band('par_potting_range', 1, 38, 48, { dim: 0.42 }).band('par_glass_range', 1, 38, 22, { dim: 0.45 });
    K.prop('large/lg_propagation_case', 20, 48).prop('sf_briar_jar', 33, 48).prop('sf_seed_trays', 5, 23).prop('sf_glazing_lights', 35, 23).prop('extras/ex_soil_spill', 12, 48).prop('sx_pot_shards', 28, 48, { layer: 'front' });
    K.hang('sc_seedling_shelf', 20, 2);
    K.candles(48, 8, 30); K.candles(23, 4, 34);
    K.foe('shroom', 26, 48).foe('centipede', 31, 48).foe('creeper', 20, 24);
    r.calm = [[1, 30, 10, 48], [1, 2, 10, 23], [29, 2, 38, 23], [10, 2, 29, 23]];
    r.scen = { type: 'nests', title: 'THE SEEDED JARS', text: 'THE OLD JARS IN THE PIT HAVE SEEDED, AND THE BRAMBLES COME OUT OF THEM. BREAK EVERY JAR.', note: 'BREAK THE JARS', lastTitle: 'THE PIT\'S KEEPER', lastNote: 'PUT DOWN THE SHAMBLING CAP', won: 'THE PIT IS STILL', zone: [1, 2, 38, 48],
      nests: [P(22, 48), P(28, 48), P(34, 48)], ref: 'scenery/sf_briar_jar', broke: 'scenery/sx_pot_shards', hp: 4, pool: ['bramble'], brood: 2, every: 150, max: 5, last: at('shroom', 20, 48) };
  },
  // The Fernery: a grotto of Pulhamite rock under the frame yard, ferns in its pockets, the tree fern under the arch;
  // the rock stair up to the yard's trap. A secret cell behind the west rock. Something spotted lies in the ferns under the stair,
  // the first of them.
  conservatory_4t(r, K) {
    C(K, 'cv_gravel_moss', 'cv_ceil_glass_roof', 'cv_pulhamite', ROCK); K.air(1, 2, 38, 22).solid(1, 2, 7, 6).solid(32, 2, 38, 5);
    hatchUp(r, K, 17, 23, 8, 31, { keep: [[1, 17, 6, 22], [33, 17, 38, 22]], flights: [3, 2] });
    K.wall('cv_pulhamite', 0, 0, 39, 24, 0.7).band('par_fernery', 1, 38, 23, { dim: 0.45 });
    K.prop('bgobj/cvb_fernery_arch', 12, 23, { dim: 0.2 }).prop('bgobj/cvb_tree_fern', 30, 23, { dim: 0.25 }).prop('large/lg_fern_stand', 34, 23).prop('sf_fern_pan', 9, 23).prop('sx_croziers', 25, 23, { layer: 'front' })
      .prop('sf_bromeliad_log', 15, 23).prop('extras/ex_joint_moss', 20, 23);
    K.hang('sc_fern_basket', 24, 2);
    K.candles(23, 4, 36);
    K.foe('cat', 9, 23);   // in the ferns by the west rock, out of the doorway's pocket, alone: the first (east door 4.7 s; the gaoled c2 door is late, 3 s)
    K.foe('creeper', 26, 2).foe('shroom', 27, 23);   // east of the stair, clear of the hatch's way down
    r.debut = 'cat';
    r.calm = [[1, 2, 38, 23]];   // nothing else stands in the grotto
  },
  // The Head Gardener's Bothy: his long low office over the cistern, duckboards, the seed cabinet, his desk up on the
  // stove-flue's floor and the seed shelf over it (a perch). Up the trap from the cistern; west the font's door; east
  // the dark's door. A veil chameleon among his things, the first.
  conservatory_4u(r, K) {
    C(K, 'cv_duckboards', 'cv_ceil_briar_rafters', 'cv_flue_wall', DEAL); K.air(1, 2, 78, 22);
    trap(r, 17, 'cvp_kerb_coping');
    K.solid(36, 21, 47, 22).plat(50, 58, 17, 'cvp_gallery_scroll');   // the desk floor over the flue, two courses; the seed shelf
    K.wall('cv_flue_wall', 0, 0, 79, 24, 0.7).band('par_gardener_office', 1, 78, 23, { dim: 0.45 });
    K.prop('large/lg_seed_cabinet', 31, 23).prop('large/lg_potting_bench', 42, 21).prop('sw_seed_rack', 63, 18).prop('sw_grafting_case', 28, 15)
      .prop('sf_spider_stand', 67, 23).prop('sf_aspidistra', 8, 23).prop('sx_pot_shards', 54, 23, { layer: 'front' });
    K.hang('sc_hung_pan', 26, 2);
    K.candles(23, 12, 70); K.candles(21, 39);
    K.ent('sign', 46, 21, { text: 'THE BRIAR IS IN THE PALM HOUSE AGAIN. KEEP THE STOVES LIT AND THE WARDIAN CASES SHUT.' });
    K.foe('chameleon', 56, 23);   // among his things, alone: the first
    K.foe('mantis', 40, 21).foe('moth', 62, 9);
    r.debut = 'chameleon';
    r.calm = [[1, 2, 10, 23], [9, 2, 31, 23], [69, 2, 78, 23]];   // the font's door; over the cistern's trap; the dark's door
  },
  // OPEN AIR. The Frame Yard: the cold frames on their brick kerbs under a roof long gone, the night over them, the
  // garden wall; the iron stair up the bell-house's foot to its trap. West, the door to the Clockwork Tower; in the
  // gravel the trap down to the fernery. A stag beetle among the frames, the first; thistledown on the air.
  conservatory_4v(r, K) {
    K.skin('cv_nettle_bramble', 'cv_gravel_moss', 'cv_ceil_broken_sky', 2, 0.26).tone(0.7, BRICK); r.outdoor = true; K.air(1, 2, 78, 22);
    trap(r, 57, 'cvp_kerb_coping');
    K.solid(30, 19, 46, 22).solid(47, 21, 50, 22);   // the cold-frame terrace on its brick kerbs, a step at its east end
    K.down(20, 2, 17).plat(18, 19, 2, LIP);   // one long iron flight off the terrace up the bell-house's flank, and through its floor
    K.par('par_sil_castle', 0.06, 140).par('par_sil_water_tower', 0.14, 90).par('par_sil_roofs', 0.26, 40, { ground: '#0d0e28' });
    K.wall('cv_torn_trellis', 0, 12, 79, 24, 0.7).band('par_nettle_bed', 1, 78, 23, { dim: 0.45 });
    K.prop('bgobj/cvb_bell_house', 20, 23, { dim: 0.3 }).prop('bgobj/cvb_cold_frames', 64, 23, { dim: 0.25 }).prop('sf_cold_frame', 40, 19).prop('sf_cold_frame', 70, 23).prop('sx_nettles', 34, 19, { layer: 'front' })
      .prop('sf_nettle_clump', 64, 23).prop('sx_fallen_bar', 30, 23, { layer: 'front' }).prop('sf_tip_barrow', 72, 23, { dim: 0.1 }).prop('sx_glass_shards', 52, 23, { layer: 'front' });
    K.candles(23, 8, 74);
    K.foe('stag', 42, 19);   // on the terrace among the frames, alone: the first
    K.foe('thistle', 32, 10).foe('thistle', 40, 4);
    r.debut = 'stag';
    r.calm = [[1, 2, 10, 23], [10, 2, 30, 23], [50, 2, 70, 23], [69, 2, 78, 23]];   // the clock's door; under the bell-house's trap; the fernery's; the pit's door
  },
  // A SHAFT, four storeys. The Bell-House: the glazed ventilating tower over the frame yard, its louvres and the frost
  // bell at the top. Its decks are iron; each storey's stair is its own (a dog-leg, one long flight, three short ones).
  // From its foot a secret cell; from its middle deck the door onto the approach's floor where the font is; from its
  // top the door onto the approach itself. A pit monitor on the decks, the first; wasps in the louvres.
  conservatory_4w(r, K) {
    C(K, 'cv_glass_tiles', 'cv_ceil_lantern_ridge', 'cv_flue_wall'); K.air(1, 2, 38, 97);
    K.plat(1, 38, 73, 'cvp_gallery_scroll').plat(1, 38, 48, 'cvp_pipe_catwalk').plat(1, 32, 23, LIP).solid(33, 23, 38, 24);   // the decks; the approach's door on the top one's stone end
    // from the yard's trap: a short dog-leg on the west wall; then one long flight back west over the lower deck; then one
    // long flight east from the head of it, the stair's well cut through the deck over each
    K.down(4, 87, 11).plat(1, 3, 87, LIP).up(4, 86, 14);
    K.down(4, 48, 25).up(4, 47, 25);
    K.wall('cv_glazing', 0, 0, 39, 99, 0.7).band('par_nettle_bed', 1, 38, 98, { dim: 0.42 }).band('par_sil_water_tower', 1, 38, 72, { dim: 0.4 }).band('par_glass_range', 1, 38, 47, { dim: 0.45 }).band('par_sil_roofs', 1, 38, 22, { dim: 0.45 });
    K.prop('sw_stoker_bell', 20, 12).prop('sf_hose_reel', 6, 98).prop('sf_pipe_stack', 30, 98, { dim: 0.1 }).prop('sf_glazing_lights', 5, 73).prop('sw_shade_roll', 20, 64).prop('extras/ex_ridge_cresting', 20, 30)
      .prop('extras/ex_leaf_column', 2, 98, { dim: 0.1 }).prop('extras/ex_leaf_column', 37, 73, { dim: 0.1 }).prop('extras/ex_algae_streaks', 34, 84).prop('extras/ex_glasshouse_lamp', 4, 40);
    K.hang('sc_rise_lamp', 30, 2).hang('sc_hung_pan', 10, 74).hang('sc_pipe_loop', 28, 49);
    K.candles(98, 10, 28); K.candles(73, 30); K.candles(48, 6); K.candles(23, 6, 30);
    K.foe('monitor', 14, 73);   // on the lower deck, alone: the first
    K.foe('wasp', 26, 58).foe('wasp', 10, 34).foe('wasp', 30, 64);
    r.debut = 'monitor';
    r.calm = [[10, 80, 30, 98], [29, 80, 38, 98], [1, 2, 38, 23]];   // the yard's trap; the secret's door; the top storey, the approach's door's
  },
  // THE CALM BEFORE THE LORD. The Approach: three storeys of the last glass before her house, the Mother-of-thorns grown
  // round a fallen roof light on its floor, the font's door beside it; the bell-house's door on its west wall. From that
  // door THE GRAND STAIR goes straight on east to the dread door: a flight up off the middle floor onto its stone pier,
  // the half-landing on its iron column, the flight on up through the well of the gallery before the door (the
  // wayring's door at the gallery's west end). Under the bell-house's door, through its floor, the old stair down to the
  // font. Nothing lives here.
  conservatory_50(r, K) {
    C(K, 'cv_quarry_basket', 'cv_ceil_broken_sky', 'cv_flue_wall'); K.air(1, 2, 38, 72);
    K.plat(1, 32, 48, 'cvp_gallery_scroll').solid(33, 48, 38, 49);   // the middle floor, the bell-house's door at its west end
    K.solid(1, 23, 7, 24).plat(8, 29, 23, 'cvp_gallery_scroll').solid(35, 23, 38, 24);   // the gallery (the wayring's door at its west end), its well, the dread door's sill
    K.solid(9, 44, 10, 47).up(5, 47, 12).plat(17, 22, 36, LIP).up(22, 35, 13).pole(19.5, 37, 48, POST);   // the grand stair: pier, flight, half-landing on its column, flight
    K.down(5, 60, 13).plat(1, 4, 60, LIP).up(5, 59, 12);   // down to the font: from under the bell-house's door west to a landing, back east to the floor
    K.wall('cv_briar_burst', 0, 0, 39, 74, 0.7).band('par_briar_corridor', 1, 38, 72, { dim: 0.42 }).band('par_sil_briar_roof', 1, 38, 47, { dim: 0.42 }).band('par_sil_gable', 1, 38, 22, { dim: 0.45 });
    K.prop('large/lg_thorn_mother', 20, 73).prop('extras/ex_cane_rising', 6, 66).prop('extras/ex_cane_branch', 30, 38).prop('extras/ex_cane_snapped', 24, 10).prop('extras/ex_briar_column', 2, 73, { dim: 0.1 })
      .prop('extras/ex_briar_column', 37, 48, { dim: 0.1 }).prop('sx_briar_low', 30, 73, { layer: 'front' });
    K.hang('sc_briar_bar', 20, 2);
    K.candles(73, 9, 31); K.candles(48, 4, 35); K.candles(23, 4, 35);
    r.noGarrison = true;
  },
};
// The small rooms the plan fills itself (the stove flue of the kick and the spirit passage, a font, the wayring, the
// relics' cells, the secrets, Mother Nettle's glasshouse): their own layout, in the conservatory's glass and brick.
const DRESS = {
  vest: (K) => C(K, 'cv_pipe_trench', 'cv_ceil_purlins', 'cv_flue_wall', BRICK).wall('cv_flue_wall', 0, 0, K.W - 1, K.H - 1, 0.7).band('par_boiler_room', 1, K.W - 2, K.H - 2, { dim: 0.45 })
    .prop('sf_coke_heap', 8, K.H - 2).prop('sw_riser_valve', K.W - 9, K.H - 2).prop('extras/ex_stove_scorch', 10, K.H - 12),
  save: (K) => C(K, 'cv_quarry_basket', 'cv_ceil_glass_roof', 'cv_flue_wall').wall('cv_wardian_shelves', 0, 0, 39, 24, 0.7).band('par_orchid_house', 1, 38, 23, { dim: 0.45 })
    .prop('extras/ex_leaf_column', 9, 23, { dim: 0.1 }).prop('extras/ex_leaf_column', 30, 23, { dim: 0.1 }).prop('sf_aspidistra', 5.5, 23),
  warp: (K) => C(K, 'cv_glass_tiles', 'cv_ceil_lantern_ridge', 'cv_flue_wall').wall('cv_glazing', 0, 0, 39, 24, 0.7).band('par_far_glass', 1, 38, 23, { dim: 0.45 })
    .prop('extras/ex_lattice_pier', 9, 23, { dim: 0.1 }).prop('extras/ex_lattice_pier', 30, 23, { dim: 0.1 }),
  relic: (K) => C(K, 'cv_quarry_basket', 'cv_ceil_glass_roof', 'cv_flue_wall').wall('cv_fret_spandrel', 0, 0, 39, 24, 0.7).band('par_palm_nave', 1, 38, 23, { dim: 0.42 })
    .prop('sf_fan_palm', 7, 23).prop('sf_fan_palm', 32, 23, { flip: true }).hang('sc_tie_boss', 20, 2),
  secret: (K) => C(K, 'cv_compost_shards', 'cv_ceil_briar_rafters', 'cv_pot_bank', DEAL).wall('cv_pot_bank', 0, 0, 39, 24, 0.78).prop('sf_crock_heap', 20, 23).prop('extras/ex_algae_streaks', 6, 10),
  boss: (K) => C(K, 'cv_root_heave', 'cv_ceil_broken_sky', 'cv_flue_wall').wall('cv_briar_burst', 0, 0, K.W - 1, K.H - 1, 0.72).band('par_palm_nave', 1, K.W - 2, K.H - 2, { dim: 0.46 }).platKind('cvp_gallery_scroll')
    .prop('extras/ex_briar_column', 7, K.H - 2, { dim: 0.1 }).prop('extras/ex_briar_column', K.W - 8, K.H - 2, { dim: 0.1 }).hang('sc_tie_boss', K.W / 2, 2),
};

export function buildConservatory(r) {
  r.noPlate = true;   // every room is painted whole (tools/art/castle/conservatory.mjs)
  if (OPEN[r.id]) { r.outdoor = true; r.wsky = stormSky({ near: false, ...OPEN[r.id] }); }
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  buildRoom(r); if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}

// a way between a and b only ever fallen through (no way up is built under it)
const drop = (a, b) => { for (const [p, q] of [[a, b], [b, a]]) ROOMS[p].links.filter((l) => l.to === q && (l.dir === 'N' || l.dir === 'S')).forEach((l) => { l.drop = true; }); };
// The Conservatory's own changes to the castle's plan. The falls: the stoke-hole's mains shaft and the range's trap
// into it (the grapple's way up, with the font's trap over the range: three falls from beside the lord to the stoke-hole),
// the stove house's flue into the thorn walk (the Wall Kick's way up), the seed loft's chute into the propagating pit.
// And the new ways: the font's trap into the range, the range's trap down to the seed loft (the loop back up from the
// potting shed).
export function planConservatory({ relink, join }) {
  const C = (s) => 'conservatory_' + s;
  drop(C('4i'), C('4m')); drop(C('4m'), C('4o')); drop(C('4k'), C('4n')); drop(C('4q'), C('4s'));
  relink(C('4j'), C('4l'), { hx: 12 });
  join(C('bz'), 55, -8, C('4o'), 55, -7, { hx: 26, drop: true });
  join(C('4o'), 56, -7, C('4s'), 56, -6, { hx: 4 });
}
