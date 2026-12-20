// The Drowned Aqueduct, room by room: the castle's water works under the Laboratory. The High Arcade brings the water in
// from the west on its arches; the Distributing Basin parts it; the Lock and the Sluice Tower lift it east to the Great
// Sluice, where the Leviathan keeps the channel that turns the Foundry's works; what overflows falls through the lower
// halls: the Overflow Shaft, the Great Cistern, the Drowned Well, the Mill Race, the culvert and the pump cistern.
// How it is crossed: channels waded at height, deep water below. Before the Tidebreath he keeps to the high road (decks,
// bridges and gangways over the water; deep water only puts him back on the stone he last stood on) and goes round the
// Lock by the Great Cistern's bridge; with it he takes the low road: under the lock wall (the short way home from the
// Sluice Tower), through the drowned culvert, down into the basin, the cistern and the well, and down the drowned stair
// to the Foundry. Rules: docs/LEVEL_DESIGN.md, docs/WORLD_DIRECTIVE.md. Art: docs/AQUEDUCT_ART.md, AQUEDUCT_CATALOG.md.
import { TILE } from '../rooms.js';
import { buildRoom, shellOf, cutLinks, GATES } from '../castle.js';
import { kit } from '../areakit.js';
import { stairKit } from '../stairs.js';

const STONE = ['#b9c4d6', '#8f98b5', '#6a7095', '#353558', '#24223f'];   // the open flights' treads and stringers: wet stone
const OAK = ['#2b1814', '#8a5a30', '#653c22', '#2b1814'], CHAIN = ['#3a4560', '#141828'], LIP = 'tiered_cornice';
const A = (K, floor = 'slime_setts', ceil = 'vault_ribs_drip', fill = 'coursed_rubble_through') => K.skin(fill, floor, ceil, 2, 0.28).fog('#080b14').tone(0.7, STONE);
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = 'truss_grating') => { r.pl[x0 + ',' + (r.h - 2)] = kind; };
// water over tiles x0..x1, rows y0 (its surface) to y1; `wade` marks a channel's shallows, walked through
const pool = (r, x0, y0, x1, y1, o = {}) => { r.air(x0, y0, x1, y1); r.liquids.push({ kind: 'water', x0, y0, x1, y1, ...o }); };
const wade = (r, x0, x1, y) => pool(r, x0, y, x1, y, { wade: true });
const hung = (K, x0, x1, y, kind, top = 2) => K.pole(x0 + 0.1, top, y, CHAIN).pole(x1 + 0.4, top, y, CHAIN).plat(x0, x1, y, kind);
// a wall the Reading Glass shows for what it is
const fake = (r, x0, y0, x1, y1) => { r.bars.push({ kind: 'fake', x0, y0, x1, y1, ...GATES.fake }); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) r.bm[y * r.w + x] = 2; };
// A stair (src/stairs.js plans it: flights that turn back at landings) from the floor of row f up to row `to`, inside
// columns lo..hi, its last flight landing where ok(column, direction) says. Returns its head { c, d, y }.
const KITS = new WeakMap(), sk = (r) => { let s = KITS.get(r); if (!s) KITS.set(r, (s = stairKit(r))); return s; };
function stair(r, f, to, lo, hi, ok, o = {}) {
  const S = sk(r), q = S.plan(f, f - to, lo, hi, ok, { flights: [2, 3, 1, 4], nmin: 4, nmax: 12, ...o });
  if (!q) { (r.unstaired = r.unstaired || []).push(`${f}->${to} in ${lo}..${hi}`); return null; }
  return S.build(q, { post: (x, y0, y1) => (r.poles = r.poles || []).push({ x: x * TILE + 6, y0: y0 * TILE + 6, y1: y1 * TILE, c: OAK }) });
}
// up to a hatch six wide from x0 in the vault: a stair from the floor of row f to the hatch's lip at row 2
function hatchUp(r, K, x0, f, lo, hi, o) {
  K.air(x0, 0, x0 + 5, 1);
  const e = stair(r, f, 2, lo, hi, (c) => c >= x0 + 1 && c <= x0 + 4, o);
  if (e) K.plat(Math.max(x0, Math.min(e.c, e.c + e.d)), Math.min(x0 + 5, Math.max(e.c, e.c + e.d)), 2, LIP);
  return e;
}

const ROOM = {
  // The Header Tank: ARRIVE. The first room past the inlet grate, and a rest: the font on its dais under the river
  // god's mask, the inlet water waded across the flags to the drain at the west end, which falls to the basin below.
  aqueduct_2x(r, K) {
    A(K, 'drain_slot_slabs', 'brick_barrel_seep', 'tide_ashlar'); K.air(1, 2, 38, 22).solid(1, 2, 10, 9);
    K.up(11, 22, 2, 22).solid(13, 21, 22, 22).down(23, 21, 2, 22); wade(r, 25, 33, 22); wade(r, 8, 10, 22); trap(r, 2);
    K.wall('tide_ashlar', 0, 0, 39, 24, 0.7).band('inlet_grille', 11, 38, 23, { dim: 0.45 });
    K.prop('large/cistern_ladder', 30, 23, { dim: 0.1 }).prop('water_god_mask', 17.5, 16).prop('stone_lantern', 14, 21).prop('extras/wet_prints', 35, 23).prop('silt_fan', 5, 23).prop('extras/moss_bloom', 4, 12)
      .hang('vault_leak', 30, 2).hang('dripstone_cluster', 6, 10);
    K.candles(21, 15, 21);
    K.ent('save', 17.5, 21, { id: r.id });
  },
  // The Distributing Basin: HUB. Two storeys round the great basin. He comes down from the header tank onto the keepers'
  // walk under the vault; the walk's stair comes down to the basin terrace, where the High Arcade's door opens west over
  // the basin and its plank walk; a stairwell at the east end goes down to the sluice cellar, the weir door west and the
  // drain down into the Lock. Gill-wretches have the terrace: the first of the drowned, alone.
  aqueduct_2y(r, K) {
    A(K, 'channel_flags_trough', 'vault_ribs_drip', 'tide_ashlar'); K.air(1, 2, 78, 47);
    K.solid(1, 23, 63, 24).solid(1, 48, 78, 49);
    // the basin, sunk in the terrace and hung down into the cellar: a plank walk across it, something bright at the bottom
    K.solid(8, 23, 28, 30); pool(r, 9, 24, 27, 28); K.air(9, 23, 27, 23).plat(9, 27, 23, 'plank_walk');
    // the keepers' walk under the vault, its stair down to the terrace; the stairwell to the cellar
    K.air(31, 0, 36, 1).air(42, 0, 47, 1);
    stair(r, 23, 6, 29, 56, (c) => c >= 34 && c <= 46, { flights: [2, 3] });
    K.plat(30, 48, 6, 'truss_grating').plat(33, 34, 2, LIP).plat(44, 45, 2, LIP);
    stair(r, 48, 23, 62, 78, (c, d) => d < 0 && c === 63, { flights: [2, 3] });
    K.up(30, 47, 3, 47).solid(33, 45, 46, 47).down(47, 45, 3, 47); wade(r, 6, 26, 47); trap(r, 57);   // the cellar: the settling sill, the outfall trough under the basin
    K.wall('weep_throughslabs', 0, 0, 79, 24, 0.7).wall('slime_film_sill', 0, 25, 79, 49, 0.72).band('fountain_spouts', 1, 78, 23, { dim: 0.45 }).band('culvert_pipes', 1, 78, 48, { dim: 0.45 });
    K.prop('bgobj/fountain_head', 18, 23, { dim: 0.15 }).prop('bgobj/lead_pipe_stack', 40, 45, { dim: 0.2 }).prop('gauge_staff', 56, 23).prop('coiled_rope', 6, 23).prop('valve_stub', 50, 48).prop('sandbag_stack', 72, 48).prop('drowned_barrel', 24, 29, { dim: 0.2 })
      .prop('extras/water_run', 4, 17).prop('extras/tide_band', 50, 16).prop('lead_pipe_run', 22, 40).prop('crank_gearbox', 66, 40).prop('extras/foam_edge', 18, 24);
    K.hang('extras/lamp_chain', 12, 2).hang('extras/lamp_chain', 58, 2).hang('dangling_weed', 40, 25).hang('dripstone_cluster', 20, 31);
    K.candles(23, 52, 60); K.candles(48, 4, 28, 52);
    K.ent('chest', 18, 29, { item: 'gold', id: r.id });
    K.foe('gillwretch', 56, 23).foe('gillwretch', 40, 45).foe('duskbat', 46, 25);
  },
  // The Channel Head: a dead end over the basin that pays. Where the arcade's channel was let in: the stop-planks in
  // their trough, a stone weir to climb, and on the great sluice's head beam, a chest. The cold light at its west door
  // is a spirit gate (the closet beyond). A lashtongue toad, alone.
  aqueduct_32(r, K) {
    A(K, 'channel_flags_trough', 'timber_beam_deck', 'channel_brick_stretcher'); K.air(1, 2, 78, 22).solid(1, 2, 8, 8).solid(66, 2, 78, 7);
    wade(r, 10, 38, 22); K.solid(40, 19, 44, 22).plat(48, 56, 15, 'sluice_head'); wade(r, 46, 64, 22); trap(r, 71);
    K.wall('sluice_planking', 0, 0, 79, 24, 0.72).band('sluice_wall', 1, 78, 23, { dim: 0.45 });
    K.prop('large/great_sluice', 52, 23).prop('bgobj/windlass_chain', 24, 23, { dim: 0.2 }).prop('plank_stack', 32, 23).prop('sluice_board', 14, 23).prop('hand_windlass', 63, 23).prop('extras/weed_fringe', 42, 19).prop('iron_ring_staple', 62, 15).prop('cleat_rail', 30, 15)
      .hang('hurricane_lamp', 22, 9).hang('pulley_block', 34, 2);
    K.candles(23, 6, 74);
    K.ent('chest', 52, 15, { item: 'arms', id: r.id });
    K.foe('lashtoad', 30, 23).foe('lashtoad', 58, 23);
  },
  // The High Arcade: the aqueduct itself, four screens of it. The channel runs on its deck at the height of the vault's
  // springing, waded in two reaches; under the deck the arches stand in the reservoir (a chest in the silt for one who
  // can breathe there). Halfway along the deck dips to the overflow grating, a stair down to it and up the far side; the
  // grating drops into the Overflow Shaft. The west end climbs to the inlet. Merrow spearmen hold the deck, a bosun the
  // far end. The first time he walks it, the bailiff's lamps are warded.
  aqueduct_2z(r, K) {
    A(K, 'channel_flags_trough', 'vault_ribs_drip', 'tide_ashlar'); K.air(1, 2, 158, 22).solid(1, 15, 158, 16);
    for (const [a, b] of [[4, 47], [74, 157]]) pool(r, a, 18, b, 22);
    for (const x of [4, 18, 32, 46, 74, 88, 102, 116, 130, 144]) K.solid(x, 17, x + 1, 22);
    K.solid(1, 17, 3, 22).solid(47, 17, 50, 22).solid(71, 17, 74, 22);
    K.air(51, 15, 72, 16).down(51, 15, 8).up(65, 22, 8); trap(r, 59);   // the dip to the overflow grating
    wade(r, 24, 44, 14); wade(r, 92, 122, 14); K.up(128, 14, 3, 14).solid(131, 12, 138, 14).down(139, 12, 3, 14);   // the weir that holds the channel's head
    for (const x of [26, 95]) { K.air(x, 15, x + 5, 16).plat(x, x + 5, 15, 'rusted_girder'); }   // the bailiff's gratings, over the reservoir
    hatchUp(r, K, 17, 15, 3, 40);
    K.wall('tide_ashlar', 0, 0, 159, 16, 0.7).wall('voussoir_rings', 0, 17, 159, 24, 0.62).wall('rusted_grating_water', 51, 17, 70, 24, 0.66).band('arcade_channel', 1, 158, 15, { dim: 0.45 });
    for (const x of [11, 25, 39, 81, 95, 109, 123, 137, 151]) K.prop('extras/col_drowned', x, 23, { dim: 0.25 });
    K.prop('cormorant_post', 100, 15).prop('gauge_staff', 146, 15).prop('mooring_stub', 78, 15).prop('net_heap', 120, 15).prop('cork_buoy', 36, 15).prop('extras/lip_wet', 49, 15).prop('extras/lip_wet', 73, 15, { flip: true })
      .prop('drowned_barrel', 26, 23, { dim: 0.2 }).prop('boat_ribs', 135, 23, { dim: 0.2 }).prop('extras/drain_slot', 61.5, 23).prop('tide_scale_board', 62, 19).prop('extras/moss_fringe', 26, 17).prop('extras/moss_fringe', 112, 17);
    for (const x of [30, 70, 110, 150]) K.hang('hurricane_lamp', x, 2);
    K.candles(15, 12, 48, 84, 106, 125, 152);
    K.ent('chest', 98, 23, { item: 'gold', id: r.id });
    K.foe('merrow', 38, 15).foe('merrow', 118, 15).foe('bosun', 8, 15).foe('duskbat', 90, 2);
    r.scen = { type: 'snuff', title: "THE BAILIFF'S LAMPS", text: 'A WARD BURNS ON THE ARCADE LAMPS. PUT OUT EVERY ONE.', pool: ['gillwretch', 'gillwretch', 'duskbat'], points: [P(28, 15), P(84, 15), P(112, 15), P(140, 15)], max: 4, every: 100 };
  },
  // The West Inlet: the culvert mouth the castle's water first came in by, and the second way into the wing: west, the
  // grated passage to the Ossuary; east, the gaol gate of a closet; down, the drain to the arcade. A tide priest, alone.
  // Up on the shelf over the Ossuary door, a niche walled up with a false course.
  aqueduct_35(r, K) {
    A(K, 'silt_pebble_bed', 'brick_barrel_seep', 'barnacle_stone'); K.air(1, 2, 38, 22).solid(1, 2, 9, 11).solid(1, 16, 9, 17).solid(31, 2, 38, 6);
    fake(r, 9, 12, 9, 15); trap(r, 17); wade(r, 12, 16, 22); wade(r, 23, 27, 22);
    K.wall('barnacle_stone', 0, 0, 39, 24, 0.72).band('tunnel_mouth', 10, 38, 23, { dim: 0.45 });
    K.prop('bgobj/culvert_mouth', 20, 23, { dim: 0.15 }).prop('fallen_voussoir', 30, 23).prop('flotsam_tangle', 9, 23).prop('extras/silt_line', 20, 23).prop('extras/weed_fringe', 5, 18).prop('weeping_crack', 34, 16)
      .hang('root_hang_ceil', 26, 2);
    K.candles(23, 28); K.candles(16, 4);
    K.ent('chest', 4, 16, { item: 'gold', id: r.id });
    K.foe('tidepriest', 30, 23);
  },
  // The Settling Tank: the weir room under the basin's west door. A long shallow tank waded across to the drain in its
  // floor; sluice crabs in the silt, alone. A low culvert at the west end only a slide gets under.
  aqueduct_30(r, K) {
    A(K, 'silt_pebble_bed', 'lime_stalactite_crust', 'lime_travertine'); K.air(1, 2, 38, 22).solid(4, 2, 9, 20).solid(1, 2, 3, 11);
    wade(r, 10, 34, 22); trap(r, 17);
    K.wall('lime_travertine', 0, 0, 39, 24, 0.72).band('weir_falls', 10, 38, 23, { dim: 0.45 });
    K.prop('large/weir_cascade', 24, 23, { dim: 0.1 }).prop('silt_sack', 33, 23).prop('crab_pot', 12, 23).prop('mud_heap', 28, 23).prop('extras/lime_fringe', 6, 21).prop('lime_flowstone', 2, 19)
      .hang('lime_curtain', 22, 2);
    K.candles(23, 36);
    K.ent('chest', 2, 23, { item: 'gold', id: r.id, far: true });
    K.foe('sluicecrab', 11, 23).foe('sluicecrab', 29, 23);
  },
  // The Sluice Gallery: DEVELOP. The lower sluices: the great sluice stands on its stone sill in the middle, the floor
  // either side a trough. West, the valve house; east, the Lock; up, the settling tank; down through the grating, the
  // Great Cistern's bridge. A merrow spearman on the sill, gill-wretches in the troughs.
  aqueduct_31(r, K) {
    A(K, 'channel_flags_trough', 'timber_beam_deck', 'channel_brick_stretcher'); K.air(1, 2, 78, 22);
    K.up(30, 22, 3, 22).solid(33, 20, 46, 22).down(47, 20, 3, 22); wade(r, 52, 72, 22); trap(r, 57);
    hatchUp(r, K, 17, 23, 3, 29, { keep: [[1, 17, 4, 22]], flights: [3] });
    K.wall('channel_brick_stretcher', 0, 0, 79, 24, 0.7).band('sluice_wall', 1, 78, 23, { dim: 0.45 });
    K.prop('large/great_sluice', 40, 20).prop('hand_windlass', 26, 23).prop('sandbag_stack', 6, 23).prop('valve_wheel_wall', 52, 16).prop('plank_stack', 74, 23).prop('extras/rust_streak', 64, 14).prop('extras/tide_band', 66, 18)
      .hang('pulley_block', 40, 2).hang('hurricane_lamp', 64, 2);
    K.candles(23, 10, 50, 74);
    K.foe('merrow', 40, 20).foe('gillwretch', 70, 23).foe('gillwretch', 8, 23);
  },
  // The Lock: TWIST. Two pounds and the lock wall between them, down from the vault into the water: the way east goes
  // under it, and only one who breathes water goes that way. From the basin he comes down into the west pound; the
  // tower stair, the wayring and the way up from the cistern's bridge are in the east pound. Lampreys in the west pound.
  aqueduct_3a(r, K) {
    A(K, 'slime_setts', 'lime_stalactite_crust', 'barnacle_stone'); K.air(1, 2, 78, 22);
    pool(r, 26, 19, 53, 22); K.solid(25, 19, 25, 22).solid(54, 19, 54, 22).solid(38, 2, 41, 18).up(21, 22, 4, 22).down(55, 19, 4, 22);   // the pounds, a ramp up each kerb
    hatchUp(r, K, 17, 23, 2, 20, { keep: [[1, 17, 4, 22]], flights: [3] }); hatchUp(r, K, 57, 23, 59, 77, { keep: [[74, 17, 78, 22], [64, 19, 69, 22]] }); trap(r, 64, 'hung_grating');
    K.wall('barnacle_stone', 0, 0, 79, 24, 0.7).band('lock_chamber', 1, 78, 23, { dim: 0.45 });
    K.prop('bgobj/lock_gates', 40, 23, { dim: 0.2 }).prop('sluice_board', 39.5, 18, { layer: 'mid' }).prop('sluice_board', 39.5, 13, { layer: 'mid' }).prop('sluice_board', 39.5, 8, { layer: 'mid' })
      .prop('gauge_staff', 25, 19).prop('mooring_stub', 22, 23).prop('coiled_rope', 58, 23).prop('tide_scale_board', 54, 15).prop('extras/foam_edge', 32, 19).prop('extras/foam_edge', 47, 19).prop('cleat_rail', 10, 15)
      .hang('hurricane_lamp', 30, 2).hang('hurricane_lamp', 50, 2);
    K.candles(23, 6, 72);
    K.foe('lamprey', 8, 23);   // the east pound is his way up from the cistern: nothing waits on its grating
  },
  // The Great Cistern: SET PIECE, the wing's great hall, two storeys. A bridge on its piers carries the high road across
  // the cistern from the sluice gallery's grating; its middle span is down, a plank walk laid over the gap and the old
  // stair going down from the broken end into the water, to the wreck of a barge on the cistern floor and a chest by it.
  // At the east end a trestle walk to the landing (the closet of the high ledge), a stair up to the Lock's east pound
  // and a stair down to the quay of the font. The first time he stands on the bridge, the cistern gives up what lives
  // in it.
  aqueduct_37(r, K) {
    A(K, 'channel_flags_trough', 'vault_ribs_drip', 'segmental_ripple'); K.air(1, 2, 118, 47);
    pool(r, 1, 30, 96, 47); K.solid(1, 23, 100, 24).air(52, 23, 71, 24);
    for (const x of [24, 48, 72]) K.solid(x, 25, x + 3, 47);
    stair(r, 48, 23, 52, 71, (c, d) => (d < 0 && c === 51) || (d > 0 && c === 72), { flights: [2, 3] });   // the middle span is down: a stair into the cistern from its broken end
    K.plat(52, 71, 23, 'plank_walk');
    K.solid(97, 25, 100, 47).solid(101, 40, 118, 47).solid(113, 23, 118, 24);
    stair(r, 40, 23, 101, 112, (c, d) => d > 0 && c === 113, { flights: [2, 3] });
    K.plat(101, 112, 23, 'trestle_bridge');
    hatchUp(r, K, 17, 23, 2, 44, { keep: [[1, 17, 4, 22]], flights: [3] }); hatchUp(r, K, 104, 23, 92, 117, { keep: [[114, 17, 118, 22]] });
    hung(K, 30, 36, 15, 'lantern_beam');
    K.wall('segmental_ripple', 0, 0, 119, 24, 0.7).wall('tufa_pitted', 0, 25, 119, 49, 0.7).band('double_arcade', 1, 118, 23, { dim: 0.45 }).band('cistern_hall', 1, 118, 48, { dim: 0.48 });
    for (const x of [12, 36, 60, 85]) K.prop('extras/col_drowned', x, 48, { dim: 0.2 });
    K.prop('large/derelict_barge', 37, 48, { dim: 0.1 }).prop('bgobj/drowned_statue', 86, 48, { dim: 0.15 }).prop('cormorant_post', 90, 23).prop('net_heap', 30, 23).prop('extras/rope_rail', 60, 23).prop('stone_lantern', 116, 40)
      .prop('extras/tide_band', 24, 29).prop('extras/tide_band', 72, 29).prop('mooring_stub', 106, 40).prop('extras/moss_fringe', 12, 25).prop('extras/moss_fringe', 60, 25);
    for (const x of [12, 36, 84]) K.hang('extras/lamp_chain', x, 2);
    K.candles(23, 8, 40, 66, 94); K.candles(40, 104);
    K.ent('chest', 62, 48, { item: 'arms', id: r.id }).ent('chest', 33, 15, { item: 'gold', id: r.id });
    K.foe('bosun', 90, 23).foe('merrow', 40, 23).foe('merrow', 76, 23).foe('gillwretch', 80, 23).foe('gillwretch', 28, 23);
    r.scen = { type: 'ambush', title: 'THE CISTERN STIRS', text: 'THE DOORS ARE SEALED. SLAY WHAT CLIMBS OUT OF THE CISTERN.',
      waves: [[at('gillwretch', 34, 23), at('gillwretch', 58, 23), at('gillwretch', 84, 23)], [at('merrow', 44, 23), at('gillwretch', 70, 23), at('gillwretch', 90, 23), at('merrow', 108, 40)], [at('gillwretch', 54, 23), at('gillwretch', 78, 23)]] };
  },
  // The Drowned Well: a dead end that pays the one who can breathe water. The well stands full from its middle storey
  // down: from the landing under the old crane he sees the stair turn down into it, and something at the bottom.
  aqueduct_39(r, K) {
    A(K, 'silt_pebble_bed', 'root_pierced_vault', 'tufa_pitted'); K.air(1, 2, 38, 72);
    pool(r, 1, 30, 38, 72); K.solid(22, 23, 38, 24).solid(26, 48, 38, 49);
    // the drowned stair: two flights turning at a corbelled landing, on down to a landing on a post, to the shelf, then
    // two more to the floor of the well
    K.up(13, 31, 9).plat(1, 12, 32, 'mossy_corbel').down(13, 32, 9).plat(22, 25, 41, 'pier_cap').pole(23, 42, 48, OAK).down(26, 41, 7);
    K.up(14, 59, 12).plat(1, 13, 60, 'mossy_corbel').down(14, 60, 13);
    K.wall('tufa_pitted', 0, 0, 39, 74, 0.72).band('lime_vault', 1, 38, 23, { dim: 0.45 }).band('drowned_gallery', 1, 38, 48, { dim: 0.5 }).band('mossy_ashlar', 1, 38, 73, { dim: 0.5 });
    K.prop('large/crane_over_shaft', 28, 23).prop('bgobj/root_curtain', 12, 16.5, { dim: 0.3 }).prop('silted_amphora', 14, 73, { dim: 0.2 }).prop('anchor_chain_heap', 26, 73, { dim: 0.2 })
      .hang('root_hang_ceil', 10, 2).hang('dripstone_cluster', 31, 2);
    K.candles(23, 25, 33);
    K.ent('chest', 8, 73, { item: 'arms', id: r.id });
    K.foe('cistocto', 14, 2).foe('duskbat', 30, 2);
  },
  // The Sluice Tower: SHAFT, the way up to the lord. The great sluice's windlass and its chains, two storeys of them,
  // and a stair round them from the Lock's east pound to the keeper's door. Storm eels swim the damp air of it.
  aqueduct_3c(r, K) {
    A(K, 'rusted_grating_water', 'girder_jack_arches', 'channel_brick_stretcher'); K.air(1, 2, 38, 47).solid(24, 23, 38, 24);
    stair(r, 48, 23, 2, 30, (c, d) => d > 0 && c === 24, { flights: [2, 3] }); trap(r, 17);
    K.wall('rusted_plate', 0, 0, 39, 49, 0.72).band('sluice_wall', 1, 38, 23, { dim: 0.45 }).band('iron_trusses', 1, 38, 48, { dim: 0.45 });
    K.prop('bgobj/windlass_chain', 30, 48, { dim: 0.2 }).prop('bgobj/iron_crane', 31, 23, { dim: 0.25 }).prop('crank_gearbox', 6, 40).prop('lead_pipe_run', 34, 15).prop('extras/rivet_band', 10, 30).prop('extras/rust_streak', 28, 34)
      .hang('pulley_block', 33, 25).hang('hook_and_rope', 8, 2);
    K.candles(48, 30, 36); K.candles(23, 28);
    K.foe('stormeel', 20, 36).foe('stormeel', 14, 12).foe('duskbat', 30, 2);
  },
  // The Sluice-Keeper's Stair: the calm before the lord. Nothing lives here: the font beside his door, the old keeper's
  // gauge, a statue gone green; a beam across the stairwell, and the stair down it into the water, where the way to the
  // Foundry lies drowned.
  aqueduct_3d(r, K) {
    A(K, 'sluice_wheel_medallion', 'vault_ribs_drip', 'tide_ashlar'); K.air(1, 2, 38, 47).solid(1, 23, 13, 24).solid(25, 23, 38, 24);
    pool(r, 1, 36, 38, 47);
    stair(r, 48, 23, 13, 26, (c, d) => (d < 0 && c === 13) || (d > 0 && c === 25), { flights: [2, 3] });
    K.plat(14, 24, 23, 'lock_beam');
    K.wall('spout_reliefs', 0, 0, 39, 24, 0.68).wall('barnacle_stone', 0, 25, 39, 49, 0.72).band('three_threads', 1, 38, 23, { dim: 0.45 }).band('drowned_gallery', 1, 38, 48, { dim: 0.5 });
    K.prop('bgobj/drowned_statue', 8.5, 23, { dim: 0.1 }).prop('bgobj/tide_gauge', 20, 48, { dim: 0.2 }).prop('stone_lantern', 33, 23).prop('cormorant_post', 27, 23).prop('water_god_mask', 30, 17).prop('extras/tide_band', 20, 35)
      .hang('extras/lamp_chain', 20, 2);
    K.candles(23, 11, 25);
    K.ent('save', 30, 23, { id: r.id });
  },
  // The Valve House: a low room of pipes and handwheels between the sluice gallery and the overflow shaft, the mill
  // race's grating in its floor. Under the cracked slab of the old valve pit there is still something. A cistern octopus
  // clings to the pipes.
  aqueduct_33(r, K) {
    A(K, 'drain_slot_slabs', 'girder_jack_arches', 'rusted_plate'); K.air(1, 2, 38, 22).solid(1, 2, 38, 6);
    K.solid(5, 18, 14, 22).air(6, 19, 13, 22).solid(15, 20, 16, 22); r.crack = { x0: 7, y0: 18, x1: 12, y1: 18 }; for (let x = 7; x <= 12; x++) r.bm[18 * r.w + x] = 4;
    trap(r, 17);
    K.wall('rusted_plate', 0, 0, 39, 24, 0.72).band('pump_room', 15, 38, 23, { dim: 0.45 });
    K.prop('valve_stub', 30, 23).prop('lead_pipe_run', 22, 14).prop('extras/post_pipes', 33, 23).prop('valve_wheel_wall', 10, 12).prop('pipe_section', 26, 23).prop('extras/bolt_halo', 15, 10)
      .hang('pulley_block', 10, 7);
    K.candles(23, 24);
    K.ent('chest', 9, 23, { item: 'arms', id: r.id, far: true });
    K.foe('cistocto', 26, 7).foe('lamprey', 30, 23);
  },
  // The Overflow Shaft: the west wing's hub, three storeys. What the arcade does not carry falls down it from the grating
  // in the vault. A deck at each door: the valve house east, the font west a storey lower, the eel weir's grating at the
  // foot; stairs turn back up the well between them. The first time through, the overflow brings the vigil.
  aqueduct_34(r, K) {
    A(K, 'rusted_grating_water', 'vault_ribs_drip', 'weep_throughslabs'); K.air(1, 2, 38, 72);
    K.solid(1, 48, 13, 49).up(14, 47, 8).solid(22, 40, 38, 41);
    stair(r, 73, 48, 2, 30, (c, d) => d < 0 && c === 13, { flights: [2, 3], keep: [[17, 70, 22, 72], [1, 42, 4, 47]] });
    hatchUp(r, K, 19, 40, 2, 37, { flights: [3, 4, 2], keep: [[34, 34, 38, 39]] });
    trap(r, 17);
    K.wall('weep_throughslabs', 0, 0, 39, 74, 0.7).band('mossy_ashlar', 1, 38, 23, { dim: 0.45 }).band('culvert_pipes', 1, 38, 48, { dim: 0.45 }).band('weir_falls', 1, 38, 73, { dim: 0.45 });
    K.prop('bgobj/standpipe_tower', 31, 73, { dim: 0.25 }).prop('iron_rungs', 36, 30).prop('extras/water_run', 20, 10).prop('extras/water_run', 22, 34).prop('scupper', 4, 40).prop('sandbag_stack', 8, 48).prop('extras/foam_edge', 28, 73)
      .hang('vault_leak', 21, 2);
    K.candles(48, 6); K.candles(40, 30); K.candles(73, 4, 34);
    K.foe('batswarm', 20, 60).foe('stormeel', 24, 30); K.sentry('bellhermit', 28, 40);
    r.scen = { type: 'vigil', title: 'THE OVERFLOW', text: 'THE DOORS ARE SEALED. STAY ALIVE UNTIL THE OVERFLOW RUNS DRY.', time: 1900, pool: ['gillwretch', 'duskbat', 'merrow', 'duskbat'], points: [P(6, 48), P(30, 40), P(10, 73), P(30, 73), P(20, 26)], max: 4, every: 80 };
  },
  // The Eel Weir: a stake weir of withy hurdles across a shallow cut, under the shaft's grating. West, the pump cistern;
  // down through the weir's own grating, the culvert's west end and the deep wayring. Lampreys in the cut.
  aqueduct_36(r, K) {
    A(K, 'stepping_stones', 'root_pierced_vault', 'opus_incertum_lime'); K.air(1, 2, 38, 22).solid(30, 2, 38, 8);
    wade(r, 4, 36, 22); trap(r, 10, 'trap_lid');
    hatchUp(r, K, 17, 23, 16, 34, { keep: [[1, 17, 4, 22]], flights: [3] });
    K.wall('reed_mats', 0, 0, 39, 24, 0.72).band('reed_cut', 1, 38, 23, { dim: 0.45 });
    K.prop('large/eel_weir', 27, 23).prop('bulrush_stand', 35, 23).prop('fishing_creel', 6, 23).prop('net_on_pegs', 6, 16).prop('extras/glow_weed', 30, 23).prop('reed_blades_front', 24, 23)
      .hang('net_hang', 10, 2);
    K.candles(23, 2);
    K.foe('lamprey', 28, 23).foe('lamprey', 33, 23);
  },
  // The Pump Cistern: a dead end that pays twice. The beam engine that lifted the cistern stands on its floor, the tank
  // beside it full to the brim (something at the bottom); a gallery over the tank keeps the engineer's chest. A barnacle
  // knight stands his watch by the engine; a tide priest on the gallery.
  aqueduct_3b(r, K) {
    A(K, 'drain_slot_slabs', 'girder_jack_arches', 'lime_travertine'); K.air(1, 2, 38, 47).solid(1, 23, 20, 24);
    pool(r, 1, 41, 14, 47); K.solid(15, 41, 15, 47);
    stair(r, 48, 23, 16, 37, (c, d) => d < 0 && c === 20, { flights: [2, 3], keep: [[34, 42, 38, 47]] });
    K.wall('lime_travertine', 0, 0, 39, 49, 0.72).band('cistern_hall', 1, 38, 23, { dim: 0.45 }).band('pump_room', 16, 38, 48, { dim: 0.45 });
    K.prop('large/pump_engine', 27, 48).prop('bgobj/pump_beam', 10, 23, { dim: 0.25 }).prop('clay_pipe_stack', 33, 48).prop('pitch_kettle', 16, 23).prop('extras/lime_fringe', 8, 25).prop('bailiff_stool', 12, 23)
      .hang('hurricane_lamp', 26, 2).hang('guano_roost', 30, 25);
    K.candles(23, 18); K.candles(48, 20);
    K.ent('chest', 4, 23, { item: 'arms', id: r.id }).ent('chest', 7, 48, { item: 'gold', id: r.id });
    K.foe('barnacleknight', 24, 48).foe('tidepriest', 10, 23);
  },
  // The Mill Race: the overflow drives a waterwheel down here. He drops in from the valve house onto the miller's floor
  // over the wheel pit; a stair goes down beside the launder to the tail race and the grating into the culvert.
  // A lure angler in the race, alone.
  aqueduct_38(r, K) {
    A(K, 'planks_half_sunk', 'timber_beam_deck', 'channel_brick_stretcher'); K.air(1, 2, 38, 47).solid(1, 23, 24, 24);
    hatchUp(r, K, 17, 23, 2, 24, { flights: [3] });
    stair(r, 48, 23, 22, 38, (c, d) => d < 0 && c === 24, { flights: [2, 3] });
    wade(r, 1, 26, 47); trap(r, 28);
    K.wall('channel_brick_stretcher', 0, 0, 39, 49, 0.72).band('mill_race', 1, 38, 23, { dim: 0.45 }).band('tunnel_mouth', 1, 38, 48, { dim: 0.45 });
    K.prop('bgobj/waterwheel', 14, 48, { dim: 0.2 }).prop('bgobj/millrace_chute', 12, 23, { dim: 0.25 }).prop('plank_stack', 6, 23).prop('mallet_and_wedges', 20, 23).prop('extras/plank_edge', 12, 25)
      .hang('dangling_weed', 10, 25);
    K.candles(23, 4); K.candles(48, 36);
    K.foe('angler', 14, 48).foe('gillwretch', 6, 23);
  },
  // The Drowned Culvert: the bottom of the wing. A barrel culvert whose middle has sunk, the vault dipped into the water
  // there: its east end (down from the mill race, a chest for the trouble) and its west end (down from the eel weir, the
  // door to the deep wayring) are one way only to one who swims under the dip.
  aqueduct_3e(r, K) {
    A(K, 'silt_pebble_bed', 'brick_barrel_seep', 'tufa_pitted'); K.air(1, 2, 78, 22).solid(1, 16, 25, 22).solid(55, 16, 78, 22);
    pool(r, 26, 16, 54, 22); K.solid(36, 2, 44, 18);
    hatchUp(r, K, 10, 16, 2, 24, { keep: [[1, 10, 4, 15]] }); hatchUp(r, K, 68, 16, 56, 77);
    K.wall('tufa_pitted', 0, 0, 79, 24, 0.72).band('culvert_pipes', 1, 78, 16, { dim: 0.45 });
    K.prop('bgobj/culvert_mouth', 40, 23, { dim: 0.25 }).prop('extras/glow_weed', 22, 16).prop('extras/glow_weed', 58, 16).prop('weed_stone', 30, 23, { dim: 0.2 }).prop('flotsam_tangle', 64, 16).prop('extras/lip_wet', 24, 16)
      .hang('root_hang_ceil', 50, 2).hang('dangling_weed', 30, 2);
    K.candles(16, 4, 76);
    K.ent('chest', 74, 16, { item: 'arms', id: r.id });
    K.foe('puddle', 22, 16).foe('lamprey', 62, 16);
  },
};
// The small rooms the plan fills itself (the inlet's grate, a font, a wayring, the Tidebreath's cell, a closet, the
// Leviathan's channel): their own layout, in the aqueduct's stone.
const DRESS = {
  vest: (K) => A(K, 'rusted_grating_water', 'girder_jack_arches', 'channel_brick_stretcher').wall('sluice_planking', 0, 0, K.W - 1, K.H - 1, 0.72).band('inlet_grille', 1, K.W - 2, 23, { dim: 0.45 }),
  save: (K) => A(K, 'sluice_wheel_medallion', 'vault_ribs_drip', 'tide_ashlar').wall('spout_reliefs', 0, 0, 39, 24, 0.7).band('fountain_spouts', 1, 38, 23, { dim: 0.45 }).prop('water_god_mask', 19.5, 15).prop('stone_lantern', 8, 23).prop('stone_lantern', 31, 23, { flip: true }),
  warp: (K) => A(K, 'stepping_stones', 'lime_stalactite_crust', 'tufa_pitted').wall('tufa_pitted', 0, 0, 39, 24, 0.72).band('lime_vault', 1, 38, 23, { dim: 0.45 }).prop('extras/glow_weed', 9, 23).prop('extras/glow_weed', 30, 23).hang('dripstone_cluster', 20, 2),
  relic: (K) => A(K, 'sluice_wheel_medallion', 'vault_ribs_drip', 'tide_ashlar').wall('segmental_ripple', 0, 0, 39, 24, 0.7).band('three_threads', 1, 38, 23, { dim: 0.42 })
    .prop('extras/col_barnacled', 8, 23).prop('extras/col_barnacled', 31, 23).prop('water_god_mask', 19.5, 14).hang('extras/lamp_chain', 12, 2).hang('extras/lamp_chain', 27, 2),
  secret: (K) => A(K, 'silt_pebble_bed', 'root_pierced_vault', 'opus_incertum_lime').wall('weep_throughslabs', 0, 0, 39, 24, 0.78).prop('drowned_barrel', 20, 23).prop('extras/moss_bloom', 6, 8).hang('root_hang_ceil', 14, 2),
  boss: (K) => A(K, 'channel_flags_trough', 'vault_ribs_drip', 'tide_ashlar').wall('barnacle_stone', 0, 0, K.W - 1, K.H - 1, 0.72).band('sluice_wall', 1, K.W - 2, K.H - 2, { dim: 0.46 }).platKind('pier_cap')
    .prop('bgobj/great_sluice', 9, K.H - 2, { dim: 0.3 }).prop('bgobj/great_sluice', K.W - 9, K.H - 2, { dim: 0.3, flip: true }).prop('extras/cresset_basket', 12, K.H - 10).prop('extras/cresset_basket', K.W - 12, K.H - 10)
    .hang('extras/lamp_chain', 30, 2).hang('extras/lamp_chain', K.W / 2, 2).hang('extras/lamp_chain', K.W - 30, 2),
};

export function buildAqueduct(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  buildRoom(r); if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}
// The aqueduct's own changes to the castle's plan. Its hatches moved to where its rooms want them (the header tank's
// drain onto the keepers' walk, the channel head's grating, the mill race's tail, the arcade's overflow); its doors at
// the heights of what they open on (the arcade's deck, the overflow shaft's east deck, the font's quay, the culvert's
// west end). And three new ways: the Great Cistern's east stair up into the Lock's east pound (the way round the lock
// before the Tidebreath), the arcade's overflow grating into the Overflow Shaft (the west wing's loop), and the eel
// weir's grating into the culvert's west end.
export function planAqueduct({ relink, join }) {
  relink('aqueduct_2y', 'aqueduct_2x', { hx: 2 }); relink('aqueduct_2y', 'aqueduct_32', { hx: 31 }); relink('aqueduct_2y', 'aqueduct_2z', { fb: 15 });
  relink('aqueduct_37', 'aqueduct_bg', { fa: 15 }); relink('aqueduct_33', 'aqueduct_34', { fb: 15 }); relink('aqueduct_3e', 'aqueduct_bf', { fa: 16 }); relink('aqueduct_38', 'aqueduct_3e', { hx: 28 });
  join('aqueduct_37', 49, 8, 'aqueduct_3a', 49, 7, { hx: 24 });
  join('aqueduct_2z', 44, 5, 'aqueduct_34', 44, 6, { hx: 19 });
  join('aqueduct_36', 44, 9, 'aqueduct_3e', 44, 10, { hx: 10 });
}
