// The Drowned Aqueduct, room by room: the castle's water works under the Laboratory. The High Arcade brings the water in
// from the west on its arches; the Distributing Basin parts it; the Lock and the Sluice Tower lift it east to the Great
// Sluice, where the Leviathan keeps the channel that turns the Foundry's works; what overflows falls through the lower
// halls: the Overflow Shaft, the Great Cistern, the Drowned Well, the Mill Race, the culvert and the pump cistern.
// How it is crossed: channels waded at height, deep water below. Before the Tidebreath he keeps to the high road (decks,
// bridges and gangways over the water; deep water only puts him back on the stone he last stood on) and goes round the
// Lock by the Great Cistern's bridge; with it he takes the low road: under the lock wall (the short way home from the
// Sluice Tower), the swim under the cistern's bridge, the drowned well and the drowned barrel of the culvert (a loop:
// cistern, well, culvert, mill race), and down the drowned stair to the Foundry. Rules: docs/LEVEL_DESIGN.md,
// docs/WORLD_DIRECTIVE.md. Art: docs/AQUEDUCT_ART.md, AQUEDUCT_CATALOG.md.
import { TILE, ROOMS } from '../rooms.js';
import { buildRoom, shellOf, cutLinks, GATES, place, link, AREA } from '../castle.js';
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
// shallows sunk one row into a floor whose top is row y: a step down into them at x0 - 1 and up out of them at x1 + 1
// (either may be left to a wall: wall0 / wall1)
const cut = (r, K, x0, x1, y, o = {}) => { pool(r, x0, y, x1, y, { wade: true }); if (!o.wall0) K.down(x0 - 1, y, 1); if (!o.wall1) K.up(x1 + 1, y, 1); };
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
  // The Header Tank: ARRIVE. The first room past the inlet grate, and a rest: the font under the river god's mask, the
  // inlet water let along a channel sunk in the flags (a step down into it, a step up out), the drain at the west end
  // that falls to the basin below.
  aqueduct_2x(r, K) {
    A(K, 'drain_slot_slabs', 'brick_barrel_seep', 'tide_ashlar'); K.air(1, 2, 38, 22).solid(1, 2, 10, 9);
    cut(r, K, 25, 32, 23); trap(r, 2);
    K.wall('tide_ashlar', 0, 0, 39, 24, 0.7).band('inlet_grille', 11, 38, 23, { dim: 0.45 });
    K.prop('large/cistern_ladder', 29, 24, { dim: 0.4 }).prop('water_god_mask', 17.5, 16).prop('stone_lantern', 13, 23).prop('stone_lantern', 22, 23, { flip: true }).prop('extras/wet_prints', 35, 23).prop('silt_fan', 9, 23)
      .prop('extras/moss_bloom', 4, 12).prop('extras/foam_edge', 28.5, 24).hang('vault_leak', 30, 2).hang('dripstone_cluster', 6, 10);
    K.candles(23, 15, 20);
    K.ent('save', 17.5, 23, { id: r.id });
  },
  // The Distributing Basin: HUB. Two storeys round the great basin. He comes down from the header tank onto the keepers'
  // walk under the vault (a short flight up from it to each hatch); the walk's stair comes down to the basin terrace,
  // where the High Arcade's door opens west over the basin and its plank walk; a stairwell at the east end goes down to
  // the sluice cellar, the weir door west and the drain down into the Lock. Gill-wretches have the terrace: the first of
  // the drowned. In the cellar, on the settling sill, a bosun keeps the outfall, alone.
  aqueduct_2y(r, K) {
    A(K, 'channel_flags_trough', 'vault_ribs_drip', 'tide_ashlar'); K.air(1, 2, 78, 47);
    K.solid(1, 23, 63, 24).solid(1, 48, 78, 49);
    // the basin, sunk in the terrace and hung down into the cellar: a plank walk across it, something bright at the bottom
    K.solid(8, 23, 28, 30); pool(r, 9, 24, 27, 28); K.air(9, 23, 27, 23).plat(9, 27, 23, 'plank_walk');
    // the keepers' walk under the vault, its stair down to the terrace, a flight up from it to each hatch; the stairwell
    K.air(31, 0, 36, 1).air(42, 0, 47, 1);
    stair(r, 23, 6, 29, 56, (c) => c >= 37 && c <= 39, { flights: [2, 3] });
    K.plat(30, 48, 6, 'truss_grating').down(32, 2, 4).up(41, 5, 4).plat(45, 47, 2, LIP);
    stair(r, 48, 23, 62, 78, (c, d) => d < 0 && c === 63, { flights: [2, 3] });
    // the cellar: the settling sill; the outfall trough under the basin, sunk in the floor
    K.up(30, 47, 3, 47).solid(33, 45, 46, 47).down(47, 45, 3, 47); cut(r, K, 6, 25, 48); trap(r, 57);
    K.wall('weep_throughslabs', 0, 0, 79, 24, 0.7).wall('slime_film_sill', 0, 25, 79, 49, 0.72).band('fountain_spouts', 1, 78, 23, { dim: 0.45 }).band('culvert_pipes', 1, 78, 48, { dim: 0.45 });
    K.prop('bgobj/fountain_head', 18, 23, { dim: 0.15 }).prop('bgobj/lead_pipe_stack', 40, 45, { dim: 0.02 }).prop('gauge_staff', 56, 23).prop('coiled_rope', 6, 23).prop('valve_stub', 52, 48).prop('sandbag_stack', 72, 48).prop('drowned_barrel', 24, 29, { dim: 0.2 })
      .prop('extras/water_run', 4, 17).prop('lead_pipe_run', 22, 40).prop('crank_gearbox', 66, 40).prop('extras/foam_edge', 18, 24);
    K.hang('extras/lamp_chain', 12, 2).hang('extras/lamp_chain', 58, 2).hang('dangling_weed', 59, 25).hang('dripstone_cluster', 20, 31);
    K.candles(23, 52, 60); K.candles(48, 4, 28, 52);
    K.ent('chest', 18, 29, { item: 'gold', id: r.id, glint: true });
    K.foe('gillwretch', 53, 23).foe('gillwretch', 57, 23).foe('duskbat', 20, 31).foe('bosun', 40, 45);
    K.foe('gillwretch', 67, 48).foe('gillwretch', 65, 48).foe('duskbat', 30, 25).foe('duskbat', 52, 25);   // the cellar's
    r.debut = 'bosun';
    r.calm = [[36, 2, 56, 9], [32, 17, 48, 23]];   // where he comes down out of the header tank, and the foot of the walk stair
  },
  // The Channel Head: a dead end over the basin that pays, and a way down into the arcade. Where the arcade's channel was
  // let in: two reaches of it sunk in the floor, the windlass deck of the old stop-planks up a short flight (a chest on
  // it), and in the west reach's floor a grating over the arcade's weir. The cold light at its west door is a spirit gate
  // (the closet beyond). Lashtongue toads in the channel, alone.
  aqueduct_32(r, K) {
    A(K, 'channel_flags_trough', 'timber_beam_deck', 'channel_brick_stretcher'); K.air(1, 2, 78, 22).solid(1, 2, 8, 8).solid(66, 2, 78, 7);
    cut(r, K, 19, 37, 23); cut(r, K, 57, 67, 23); trap(r, 71); trap(r, 10, 'rusted_girder');
    K.up(41, 22, 6).plat(47, 56, 17, 'windlass_deck').pole(47.2, 18, 23, OAK).pole(55.6, 18, 23, OAK);
    K.wall('sluice_planking', 0, 0, 79, 24, 0.72).band('sluice_wall', 1, 78, 23, { dim: 0.45 });
    K.prop('bgobj/windlass_chain', 24, 24, { dim: 0.2 }).prop('plank_stack', 51, 23).prop('sluice_board', 16, 23).prop('hand_windlass', 51, 17).prop('extras/weed_fringe', 28, 24).prop('iron_ring_staple', 62, 15)
      .prop('extras/drain_slot', 12.5, 23).hang('hurricane_lamp', 22, 2).hang('pulley_block', 34, 2);
    K.candles(23, 6, 78);
    K.ent('chest', 52, 17, { item: 'arms', id: r.id });
    K.foe('lashtoad', 22, 24).foe('lashtoad', 30, 24).foe('lashtoad', 62, 24);
  },
  // The High Arcade: the aqueduct itself, four screens of it. The channel runs on its deck at the height of the vault's
  // springing, waded in two reaches sunk between kerbs; the upper tier of arches carries a second walk from the west
  // stair's landing to a flight down before the weir (a chest at its end). Under the deck the reservoir runs the arcade's length under the
  // arches' corbelled heads (a swimmer's road, a chest in the silt under the east grating). Halfway along, the deck dips
  // to the overflow grating, down into the Overflow Shaft. Merrow spearmen hold the deck. The first time he walks it,
  // the bailiff's lamps are warded, on both tiers.
  aqueduct_2z(r, K) {
    A(K, 'channel_flags_trough', 'vault_ribs_drip', 'tide_ashlar'); K.air(1, 2, 158, 22);
    for (const [a, b] of [[1, 46], [75, 158]]) pool(r, a, 18, b, 22);
    K.solid(1, 15, 158, 16).solid(47, 17, 50, 22).solid(71, 17, 74, 22);
    for (const x of [4, 18, 32, 88, 102, 116, 130, 144]) K.solid(x, 17, x + 1, 18);   // the arches' heads over the water, their feet open
    K.air(51, 15, 72, 16).down(51, 15, 8).up(65, 22, 8); trap(r, 59);   // the dip to the overflow grating
    // the two reaches, sunk in the deck; the east one runs to the weir that holds the channel's head
    cut(r, K, 25, 43, 15); cut(r, K, 92, 126, 15, { wall1: true });
    K.up(127, 15, 4, 16).solid(131, 12, 138, 14).down(139, 12, 3, 14);
    for (const x of [36, 95]) K.air(x, 16, x + 5, 16).plat(x, x + 5, 16, 'rusted_girder');   // the bailiff's gratings, in the reaches' beds
    // the west stair: up from the deck to the upper tier's landing, on up to the inlet's hatch; the tier, and its flight
    // down into the east reach
    K.air(17, 0, 22, 1).up(8, 14, 8).down(17, 2, 5).plat(16, 110, 7, 'pier_cap').down(111, 7, 9);
    K.wall('tide_ashlar', 0, 0, 159, 16, 0.7).wall('voussoir_rings', 0, 17, 159, 24, 0.62).wall('rusted_grating_water', 51, 17, 70, 24, 0.66).band('arcade_channel', 1, 158, 15, { dim: 0.45 });
    for (const x of [11, 25, 39, 81, 95, 109, 123, 137, 151]) K.prop('extras/col_drowned', x, 23, { dim: 0.25 });
    for (const x of [20, 47.5, 76, 88, 106]) K.prop('extras/pier_tide', x, x === 106 ? 16 : 15, { dim: 0.2 });   // the last stands in the reach's bed
    K.prop('cormorant_post', 100, 7).prop('gauge_staff', 146, 15).prop('mooring_stub', 78, 15).prop('net_heap', 148, 15).prop('cork_buoy', 46, 15).prop('extras/lip_wet', 49, 15).prop('extras/lip_wet', 73, 15, { flip: true })
      .prop('drowned_barrel', 26, 23, { dim: 0.2 }).prop('boat_ribs', 135, 23, { dim: 0.2 }).prop('extras/drain_slot', 61.5, 23).prop('extras/moss_fringe', 26, 17).prop('extras/moss_fringe', 112, 17).prop('extras/water_run', 140, 15);
    for (const x of [122, 150]) K.hang('hurricane_lamp', x, 2);
    K.candles(15, 12, 84, 150); K.candles(7, 30, 66, 104);
    K.ent('chest', 98, 23, { item: 'gold', id: r.id, glint: true }).ent('chest', 107, 7, { item: 'arms', id: r.id });   // the tier's own, at its east end over the weir
    K.foe('merrow', 48, 15).foe('merrow', 86, 15).foe('gillwretch', 60, 7).foe('duskbat', 90, 2).foe('duskbat', 112, 2);
    r.calm = [[8, 2, 30, 9], [122, 2, 143, 12], [138, 10, 158, 15]];   // under the cistern's hatch, the weir he drops onto from the gallery, the hub's door
    r.scen = { type: 'snuff', title: "THE BAILIFF'S LAMPS", text: 'A WARD BURNS ON THE ARCADE LAMPS. PUT OUT EVERY ONE.', zone: [20, 2, 130, 15], pool: ['gillwretch', 'gillwretch', 'duskbat'], points: [P(48, 15), P(86, 15), P(146, 15), P(44, 7), P(92, 7)], max: 4, every: 100 };
  },
  // The West Inlet: the culvert mouth the castle's water first came in by, and the second way into the wing: west, the
  // grated passage to the Ossuary; east, the gaol gate of a closet; down, the drain to the arcade. A tide priest, alone.
  // Up on the shelf over the Ossuary door, a niche walled up with a false course.
  aqueduct_35(r, K) {
    A(K, 'silt_pebble_bed', 'brick_barrel_seep', 'barnacle_stone'); K.air(1, 2, 38, 22).solid(1, 2, 9, 11).solid(1, 16, 9, 17).solid(31, 2, 38, 6);
    fake(r, 9, 12, 9, 15); trap(r, 17); cut(r, K, 11, 14, 23);
    K.wall('barnacle_stone', 0, 0, 39, 24, 0.72).band('tunnel_mouth', 10, 38, 23, { dim: 0.45 });
    K.prop('bgobj/culvert_mouth', 20, 23, { dim: 0.15 }).prop('fallen_voussoir', 32, 23).prop('flotsam_tangle', 9, 23).prop('extras/silt_line', 12.5, 24).prop('extras/weed_fringe', 5, 18).prop('weeping_crack', 34, 16)
      .hang('root_hang_ceil', 19, 2);
    K.candles(23, 30); K.candles(16, 4);
    K.ent('chest', 4, 16, { item: 'gold', id: r.id });
    K.foe('tidepriest', 28, 23).foe('duskbat', 24, 2);
  },
  // The Settling Tank: the weir room under the basin's west door. The water comes down a stepped weir in three falls,
  // a sheet of it held on each step, and runs to the drain in the floor; west, the wayring's closet. Sluice crabs on the
  // weir, alone. Over the closet door, on a corbel only the Raven Step reaches, the settler's purse.
  aqueduct_30(r, K) {
    A(K, 'silt_pebble_bed', 'lime_stalactite_crust', 'lime_travertine'); K.air(1, 2, 38, 22);
    // the falls: steps at rows 22, 21 and 20 (the basin's door is on the top one), a ramp up each riser
    K.up(23, 22, 1, 22).solid(24, 22, 38, 22).up(27, 21, 1, 22).solid(28, 21, 38, 21).up(31, 20, 1, 22).solid(32, 20, 38, 20);
    pool(r, 24, 21, 26, 21, { wade: true }); pool(r, 28, 20, 30, 20, { wade: true }); trap(r, 17);
    K.plat(1, 6, 16, 'mossy_corbel');   // seven rows up: inside the Raven Step's reach from the floor
    K.wall('lime_travertine', 0, 0, 39, 24, 0.72).band('weir_falls', 10, 38, 23, { dim: 0.45 });
    K.prop('extras/water_run', 23.5, 23).prop('extras/water_run', 27.5, 22).prop('extras/water_run', 31.5, 21).prop('extras/foam_edge', 22, 23).prop('silt_sack', 10, 23).prop('crab_pot', 7, 23).prop('mud_heap', 34, 20)
      .prop('extras/lime_fringe', 6, 17).hang('lime_curtain', 22, 2);
    K.candles(23, 6); K.candles(20, 37);
    K.ent('chest', 3, 16, { item: 'gold', id: r.id });
    K.foe('sluicecrab', 25, 22).foe('sluicecrab', 29, 21);
  },
  // The Sluice Gallery: DEVELOP. The lower sluices: the great sluice stands in its channel, sunk between the two walks,
  // and he crosses on its head beam. West, the valve house; east, the Lock; up, the settling tank; down through the
  // grating in the channel's bed, the Great Cistern. A merrow spearman on the beam, the first of them; a knot of
  // gill-wretches on the east walk.
  aqueduct_31(r, K) {
    A(K, 'channel_flags_trough', 'timber_beam_deck', 'channel_brick_stretcher'); K.air(1, 2, 78, 22);
    K.solid(1, 20, 35, 22).solid(54, 20, 78, 22);
    pool(r, 36, 22, 50, 22, { wade: true }); K.up(51, 22, 3, 22).plat(40, 53, 20, 'sluice_head'); trap(r, 44);   // the beam starts short of the west walk: the channel and its grating are seen, and stepped down into, from there
    hatchUp(r, K, 17, 20, 1, 35, { keep: [[1, 14, 4, 19], [32, 14, 35, 19]] });
    K.wall('channel_brick_stretcher', 0, 0, 79, 24, 0.7).band('sluice_wall', 1, 78, 20, { dim: 0.45 });
    K.prop('large/great_sluice', 44.5, 23).prop('hand_windlass', 30, 20).prop('sandbag_stack', 7, 20).prop('valve_wheel_wall', 60, 16).prop('plank_stack', 70, 20).prop('extras/rust_streak', 64, 14).prop('extras/tide_band', 43.5, 21).prop('extras/drain_slot', 46.5, 23)
      .hang('pulley_block', 44.5, 2).hang('hurricane_lamp', 64, 2);
    K.candles(20, 10, 57, 74);
    K.foe('merrow', 41, 20);   // on the beam, alone: the first of them, met first from the west
    K.foe('gillwretch', 55, 20).foe('gillwretch', 56.5, 20).foe('gillwretch', 59.5, 20).foe('gillwretch', 61, 20).foe('duskbat', 58, 2);   // one knot on the east walk, eighteen tiles from the Lock's door
    r.debut = 'merrow';
    r.calm = [[13, 13, 34, 20]];   // the foot of the stair down from the falls
  },
  // The Lock: TWIST. Two pounds and the lock wall between them, down from the vault into the water: the way east goes
  // under it, and only one who breathes water goes that way. From the basin he comes down onto the west quay; the
  // tower stair, the wayring and the way up from the cistern's bridge are in the east pound. A lamprey in the west pound,
  // where the swimmer goes under the wall.
  aqueduct_3a(r, K) {
    A(K, 'slime_setts', 'lime_stalactite_crust', 'barnacle_stone'); K.air(1, 2, 78, 22);
    pool(r, 26, 19, 53, 22); K.solid(25, 19, 25, 22).solid(54, 19, 54, 22).solid(38, 2, 41, 18).up(21, 22, 4, 22).down(55, 19, 4, 22);   // the pounds, a ramp up each kerb
    hatchUp(r, K, 17, 23, 2, 20, { keep: [[1, 17, 4, 22]], flights: [3] }); hatchUp(r, K, 57, 23, 59, 77, { keep: [[74, 17, 78, 22], [64, 19, 69, 22]] }); trap(r, 64, 'hung_grating');
    K.wall('barnacle_stone', 0, 0, 79, 24, 0.7).band('lock_chamber', 1, 78, 23, { dim: 0.45 });
    K.prop('bgobj/lock_gates', 40, 23, { dim: 0.2 }).prop('sluice_board', 39.5, 18, { layer: 'mid' }).prop('sluice_board', 39.5, 13, { layer: 'mid' }).prop('sluice_board', 39.5, 8, { layer: 'mid' })
      .prop('gauge_staff', 25, 19).prop('mooring_stub', 22, 23).prop('coiled_rope', 58, 23).prop('tide_scale_board', 54, 19).prop('extras/foam_edge', 32, 19).prop('extras/foam_edge', 47, 19)
      .hang('hurricane_lamp', 30, 2).hang('hurricane_lamp', 50, 2);
    K.candles(23, 6, 72);
    K.foe('lamprey', 31, 23);   // in the west pound; the east pound is his way up from the cistern: nothing waits on its grating
  },
  // The Great Cistern: SET PIECE, the wing's great hall, two storeys. A bridge on its piers carries the high road across
  // the cistern from the sluice gallery's grating; its middle span is down, three of its stones standing out of the water
  // (the leap the Leviathan's piers will ask for), a boat's ribs and a chest on the heap between them, a barge sunk in the west bay. The piers' feet
  // are cut through, so the cistern is one swim from the west wall to the sump at the quay. At the east end a trestle
  // walk to the landing (the closet of the high ledge), a stair up to the Lock's east pound and a stair down to the quay
  // of the font. Three knots of the drowned hold the bridge; the first time he stands on it, the cistern gives up more.
  aqueduct_37(r, K) {
    A(K, 'channel_flags_trough', 'vault_ribs_drip', 'segmental_ripple'); K.air(1, 2, 118, 47);
    pool(r, 1, 26, 100, 47); pool(r, 101, 41, 103, 47);
    K.solid(1, 23, 51, 24).solid(77, 23, 100, 24);
    for (const x of [24, 48, 77, 97]) K.solid(x, 25, x + 3, 43);   // the piers and the abutment, the culverts under them
    K.solid(52, 34, 76, 43); for (const x of [56, 63, 70]) K.solid(x, 25, x + 2, 33);   // the fallen span: its heap and three stones
    K.solid(104, 40, 118, 47).solid(113, 23, 118, 24);
    stair(r, 40, 23, 104, 112, (c, d) => d > 0 && c === 113, { flights: [2, 3], keep: [[114, 34, 118, 39]] });
    K.plat(101, 112, 23, 'trestle_bridge');
    K.air(4, 0, 9, 1).down(6, 2, 21).plat(4, 5, 2, LIP);   // the gallery's stair: one long flight down the west wall from the grating
    hatchUp(r, K, 104, 23, 101, 117, { keep: [[114, 17, 118, 22]] });
    hung(K, 30, 36, 15, 'lantern_beam');
    K.wall('segmental_ripple', 0, 0, 119, 24, 0.7).wall('tufa_pitted', 0, 25, 119, 49, 0.7).band('double_arcade', 1, 118, 23, { dim: 0.45 }).band('cistern_hall', 1, 118, 48, { dim: 0.48 });
    for (const x of [12, 29, 88]) K.prop('extras/col_drowned', x, 48, { dim: 0.2 });
    K.prop('large/derelict_barge', 38, 48, { dim: 0.1 }).prop('boat_ribs', 68, 34, { dim: 0.1 }).prop('bgobj/drowned_statue', 88, 48, { dim: 0.15 }).prop('cormorant_post', 95, 23).prop('net_heap', 28, 23).prop('extras/rope_rail', 48, 23).prop('extras/rope_rail', 80, 23, { flip: true })
      .prop('extras/tide_band', 25.5, 25).prop('extras/tide_band', 78.5, 25).prop('mooring_stub', 104, 40).prop('extras/moss_fringe', 12, 25).prop('extras/moss_fringe', 40, 25)
      .prop('extras/water_glint', 61, 26).prop('extras/water_glint', 67, 26);
    for (const x of [12, 36, 84]) K.hang('extras/lamp_chain', x, 2);
    K.candles(23, 14, 34, 82, 92); K.candles(40, 113);
    K.ent('chest', 61, 34, { item: 'arms', id: r.id, glint: true }).ent('chest', 33, 15, { item: 'gold', id: r.id });
    // three knots, open deck between them and every one twelve tiles from a way in; the lantern beam's keeper
    K.foe('merrow', 40, 23).foe('gillwretch', 42, 23).foe('gillwretch', 43.5, 23).foe('gillwretch', 45.5, 23).foe('duskbat', 45, 2);
    K.foe('gillwretch', 91, 23).foe('duskbat', 51, 2).foe('duskbat', 80, 2);   // nothing over the stones or on their lips: a blow there is a fall
    K.foe('bosun', 82, 23).foe('merrow', 85, 23).foe('gillwretch', 87, 23).foe('merrow', 89, 23).foe('duskbat', 86, 2);
    K.foe('gillwretch', 35, 15);
    r.scen = { type: 'ambush', title: 'THE CISTERN STIRS', text: 'THE DOORS ARE SEALED. SLAY WHAT CLIMBS OUT OF THE CISTERN.', zone: [28, 18, 100, 23],
      waves: [[at('gillwretch', 34, 23), at('gillwretch', 46, 23), at('gillwretch', 86, 23)], [at('merrow', 40, 23), at('gillwretch', 82, 23), at('gillwretch', 92, 23), at('merrow', 33, 23)], [at('gillwretch', 44, 23), at('gillwretch', 88, 23)]] };
  },
  // The Drowned Well: a dead end that pays the one who can breathe water, and the low road's middle. The well stands full
  // from just under the crane's landing: from the landing he sees the stair go down into it and, on the corbel at its
  // first turn, something that catches the light. Its middle storey opens on the cistern's drowned west bay, its foot on
  // the drowned barrel of the culvert.
  aqueduct_39(r, K) {
    A(K, 'silt_pebble_bed', 'root_pierced_vault', 'tufa_pitted'); K.air(1, 2, 38, 72);
    pool(r, 1, 26, 38, 72); K.solid(22, 23, 38, 24).solid(28, 41, 38, 42);
    // the drowned stair: down from the landing to the corbel, on down to the shelf at the cistern's door, then round the
    // well to its floor
    K.up(16, 28, 6).plat(1, 15, 29, 'mossy_corbel').down(16, 29, 12);
    stair(r, 73, 41, 1, 27, (c, d) => d > 0 && c === 28, { flights: [2, 3], keep: [[1, 67, 4, 72]] });
    K.wall('tufa_pitted', 0, 0, 39, 74, 0.72).band('lime_vault', 1, 38, 23, { dim: 0.45 }).band('drowned_gallery', 1, 38, 48, { dim: 0.5 }).band('mossy_ashlar', 1, 38, 73, { dim: 0.5 });
    K.prop('large/crane_over_shaft', 30, 23).prop('silted_amphora', 14, 73, { dim: 0.2 }).prop('anchor_chain_heap', 26, 73, { dim: 0.2 }).prop('extras/water_glint', 12, 26)
      .prop('extras/glow_weed', 33, 41).prop('extras/glow_weed', 9, 73).prop('lead_pipe_run', 32, 54).prop('weeping_crack', 30, 60).prop('extras/rust_streak', 33, 58).hang('root_hang_ceil', 10, 2).hang('root_hang_ceil', 17, 2, { flip: true }).hang('dripstone_cluster', 31, 2);
    K.candles(23, 25, 33);
    K.ent('chest', 11, 29, { item: 'arms', id: r.id, glint: true });   // in sight from anywhere on the landing
    K.foe('cistocto', 14, 2).foe('duskbat', 30, 2);
  },
  // The Sluice Tower: SHAFT, the way up to the lord, built round its machine: the great sluice's chains come up through
  // the Lock's grating, up the middle of the tower to the pulley in the vault and over to the drum that winds them, on
  // the drum floor at the top. The stair winds round the chains: up the west side, across them on a girder, up the east
  // side to the keeper's door, and back across them to the drum floor, where the old keeper left his chest. Storm eels
  // swim the damp air of it, the first of them.
  aqueduct_3c(r, K) {
    A(K, 'rusted_grating_water', 'girder_jack_arches', 'channel_brick_stretcher'); K.air(1, 2, 38, 47).solid(32, 23, 38, 24).solid(1, 10, 18, 11);
    trap(r, 17);
    K.down(8, 40, 8).plat(3, 7, 40, 'rusted_girder').up(8, 39, 9).plat(17, 23, 31, 'truss_grating').up(24, 30, 8).down(19, 10, 13);   // west, across, east, back across
    for (const x of [18.6, 21]) K.pole(x, 2, 48, CHAIN);   // from the vault itself, behind the pulley
    K.wall('rusted_plate', 0, 0, 39, 49, 0.72).band('sluice_wall', 1, 38, 23, { dim: 0.45 }).band('iron_trusses', 1, 38, 48, { dim: 0.45 });
    K.prop('bgobj/capstan', 11.5, 10, { dim: 0.1 }).prop('crank_gearbox', 30, 48).prop('lead_pipe_run', 34, 15)
      .prop('extras/rust_streak', 36, 40).prop('lead_pipe_run', 5, 24).prop('valve_wheel_wall', 9, 30).prop('extras/rust_streak', 5, 30).hang('pulley_block', 19.8, 2);
    K.candles(48, 27, 34); K.candles(23, 33); K.candles(10, 2);
    K.ent('chest', 4, 10, { item: 'gold', id: r.id });
    K.foe('stormeel', 27, 38).foe('stormeel', 10, 18).foe('duskbat', 30, 2).foe('duskbat', 6, 12).foe('duskbat', 14, 12).foe('gillwretch', 5, 40);   // bats under the vault and under the drum floor, a wretch on the girder
    r.debut = 'stormeel';
  },
  // The Sluice-Keeper's Stair: the calm before the lord. Nothing lives here: the font beside his door, the old keeper's
  // gauge, a statue gone green; a beam across the stairwell, and the stair down it into the water, where the way to the
  // Foundry lies drowned (weed glows along it to the door).
  aqueduct_3d(r, K) {
    A(K, 'sluice_wheel_medallion', 'vault_ribs_drip', 'tide_ashlar'); K.air(1, 2, 38, 47).solid(1, 23, 13, 24).solid(25, 23, 38, 24);
    pool(r, 1, 30, 38, 47);
    stair(r, 48, 23, 13, 26, (c, d) => (d < 0 && c === 13) || (d > 0 && c === 25), { flights: [2, 3] });
    K.plat(14, 24, 23, 'lock_beam');
    K.wall('spout_reliefs', 0, 0, 39, 24, 0.68).wall('barnacle_stone', 0, 25, 39, 49, 0.72).band('three_threads', 1, 38, 23, { dim: 0.45 }).band('drowned_gallery', 1, 38, 48, { dim: 0.5 });
    K.prop('bgobj/drowned_statue', 7, 23, { dim: 0.4 }).prop('bgobj/tide_gauge', 6, 48, { dim: 0.2 }).prop('stone_lantern', 33, 23).prop('cormorant_post', 27, 23).prop('water_god_mask', 30, 17)
      .prop('extras/glow_weed', 10, 48).prop('extras/glow_weed', 30, 48).prop('extras/glow_weed', 36, 48).prop('extras/moon_shaft', 35, 48).hang('extras/lamp_chain', 20, 2);
    K.candles(23, 11, 25);
    K.ent('save', 30, 23, { id: r.id });
  },
  // The Valve House: a low room of pipes and handwheels between the sluice gallery and the overflow shaft, the mill
  // race's grating in its floor. Under the cracked slab of the old valve pit there is still something. Two cistern
  // octopuses cling to the pipes; a lamprey lies in the pit by the chest. The first time through, the valves burst and bring the vigil:
  // the drowned come up out of the race's grating and in along the pipes until the pressure falls.
  aqueduct_33(r, K) {
    A(K, 'drain_slot_slabs', 'girder_jack_arches', 'rusted_plate'); K.air(1, 2, 38, 22).solid(1, 2, 38, 6);
    K.solid(7, 18, 14, 22).air(8, 19, 13, 22).solid(5, 20, 6, 22).solid(15, 20, 16, 22); r.crack = { x0: 8, y0: 18, x1: 12, y1: 18 }; for (let x = 8; x <= 12; x++) r.bm[18 * r.w + x] = 4;
    trap(r, 17);
    K.wall('rusted_plate', 0, 0, 39, 24, 0.72).band('pump_room', 15, 38, 23, { dim: 0.45 });
    K.prop('valve_stub', 30, 23).prop('lead_pipe_run', 22, 14).prop('extras/post_pipes', 33, 23).prop('extras/post_pipes', 15.5, 20).prop('valve_wheel_wall', 10, 12).prop('pipe_section', 26, 23).prop('extras/bolt_halo', 15, 10)
      .hang('pulley_block', 10, 7);
    K.candles(23, 24);
    K.ent('chest', 10, 23, { item: 'arms', id: r.id, far: true });
    K.foe('cistocto', 26, 7).foe('cistocto', 18, 7).foe('lamprey', 11, 23);   // two on the pipes; the lamprey in the pit by the chest, met when he breaks the lid
    r.scen = { type: 'vigil', title: 'THE VALVES BURST', text: 'THE DOORS ARE SEALED. STAY ALIVE UNTIL THE PRESSURE FALLS.', zone: [24, 2, 32, 23], time: 1900, pool: ['gillwretch', 'duskbat', 'gillwretch', 'duskbat'], points: [P(27, 23), P(30, 23), P(11, 18), P(34, 14)], max: 4, every: 80 };
  },
  // The Overflow Shaft: the west wing's hub, three storeys. What the arcade does not carry falls down it from the grating
  // in the vault. A deck at each door: the valve house east, the font west a storey lower, the eel weir's grating at the
  // foot; stairs turn back up the well between them.
  aqueduct_34(r, K) {
    A(K, 'rusted_grating_water', 'vault_ribs_drip', 'weep_throughslabs'); K.air(1, 2, 38, 72);
    K.solid(1, 48, 13, 49).up(14, 47, 8).solid(22, 40, 38, 41);
    stair(r, 73, 48, 2, 30, (c, d) => d < 0 && c === 13, { flights: [2, 3], keep: [[17, 70, 22, 72], [1, 42, 4, 47]] });
    hatchUp(r, K, 19, 40, 2, 37, { flights: [3, 4, 2], keep: [[34, 34, 38, 39]] });
    trap(r, 17);
    K.wall('weep_throughslabs', 0, 0, 39, 74, 0.7).band('mossy_ashlar', 1, 38, 23, { dim: 0.45 }).band('culvert_pipes', 1, 38, 48, { dim: 0.45 }).band('weir_falls', 1, 38, 73, { dim: 0.45 });
    K.prop('bgobj/standpipe_tower', 31, 73, { dim: 0.25 }).prop('extras/water_run', 20, 10).prop('extras/water_run', 22, 34).prop('scupper', 4, 40).prop('sandbag_stack', 8, 48).prop('extras/foam_edge', 28, 73)
      .hang('vault_leak', 28, 2);
    K.candles(48, 6); K.candles(40, 30); K.candles(73, 4, 34);
    K.foe('batswarm', 20, 60).foe('stormeel', 24, 30).foe('duskbat', 32, 2).foe('gillwretch', 8, 73);
    // the rest named too, so the fill has none to stand: a guard on each west landing and the font's deck, a swarm in the west air;
    // nothing within ten tiles of the valve house's door, no flier within fourteen
    K.foe('gillwretch', 12, 13).foe('gillwretch', 12, 31).foe('gillwretch', 12, 48).foe('gillwretch', 25, 60).foe('batswarm', 8, 20);
    r.debut = 'stormeel'; r.calm = [[24, 66, 38, 73]];   // one eel alone in the shaft's upper air, wherever he meets the first; the stair's foot kept clear
  },
  // The Eel Weir: a stake weir of withy hurdles across a cut sunk in the floor, under the shaft's grating. West, the pump
  // cistern; down through the weir's own trap, the culvert's west end and the deep wayring. A bell hermit keeps the cut:
  // the first of them, alone.
  aqueduct_36(r, K) {
    A(K, 'silt_pebble_bed', 'root_pierced_vault', 'opus_incertum_lime'); K.air(1, 2, 38, 22).solid(30, 2, 38, 8);
    cut(r, K, 24, 38, 23, { wall1: true }); trap(r, 10, 'trap_lid');
    hatchUp(r, K, 17, 23, 16, 34, { keep: [[1, 17, 4, 22]], flights: [3] });
    K.wall('reed_mats', 0, 0, 39, 24, 0.72).band('weir_falls', 1, 38, 23, { dim: 0.45 });
    K.prop('large/eel_weir', 30, 24).prop('bulrush_stand', 36, 24).prop('fishing_creel', 6, 23).prop('net_on_pegs', 6, 16).prop('extras/glow_weed', 26, 24).prop('reed_blades_front', 22, 23)
      .hang('net_hang', 5, 2);
    K.candles(23, 20);
    K.sentry('bellhermit', 36, 24);
    r.debut = 'bellhermit';
  },
  // The Pump Cistern: a dead end that pays twice. The beam engine that lifted the cistern stands on its floor, the tank
  // beside it full to the brim (something at the bottom); a gallery over the tank keeps the engineer's chest. A barnacle
  // knight stands his watch by the engine, the first of them; a tide priest on the gallery.
  aqueduct_3b(r, K) {
    A(K, 'drain_slot_slabs', 'girder_jack_arches', 'lime_travertine'); K.air(1, 2, 38, 47).solid(1, 23, 20, 24);
    pool(r, 1, 41, 14, 47); K.solid(15, 41, 15, 47);
    stair(r, 48, 23, 16, 37, (c, d) => d < 0 && c === 20, { flights: [2, 3], keep: [[34, 42, 38, 47]] });
    K.wall('lime_travertine', 0, 0, 39, 49, 0.72).band('cistern_hall', 1, 38, 23, { dim: 0.45 }).band('pump_room', 16, 38, 48, { dim: 0.45 });
    K.prop('large/pump_engine', 27, 48).prop('bgobj/pump_beam', 10, 23, { dim: 0.25 }).prop('clay_pipe_stack', 33, 48).prop('pitch_kettle', 16, 23).prop('extras/lime_fringe', 8, 25).prop('bailiff_stool', 12, 23)
      .hang('hurricane_lamp', 26, 2).hang('guano_roost', 20, 2);
    K.candles(23, 18); K.candles(48, 20);
    K.ent('chest', 4, 23, { item: 'arms', id: r.id }).ent('chest', 7, 48, { item: 'gold', id: r.id, glint: true });
    K.foe('barnacleknight', 24, 48).foe('tidepriest', 13, 23).foe('gillwretch', 7, 23).foe('gillwretch', 10, 23).foe('duskbat', 29, 2).foe('duskbat', 10, 25);   // (the second under the gallery, over the tank)
    r.debut = 'barnacleknight';
  },
  // The Mill Race: the overflow drives a waterwheel down here. He drops in from the valve house onto the miller's floor
  // over the wheel pit; a stair goes down beside the launder to the tail race, sunk under the wheel, and the grating into
  // the culvert. A lure angler in the race, the first of them.
  aqueduct_38(r, K) {
    A(K, 'planks_half_sunk', 'timber_beam_deck', 'channel_brick_stretcher'); K.air(1, 2, 38, 47).solid(1, 23, 24, 24);
    hatchUp(r, K, 17, 23, 2, 24, { flights: [2] });
    stair(r, 48, 23, 22, 38, (c, d) => d < 0 && c === 24, { flights: [2, 3] });
    cut(r, K, 1, 25, 48, { wall0: true }); trap(r, 28);
    K.wall('channel_brick_stretcher', 0, 0, 39, 49, 0.72).band('mill_race', 1, 38, 23, { dim: 0.45 }).band('tunnel_mouth', 1, 38, 48, { dim: 0.45 });
    K.prop('bgobj/waterwheel', 13, 49, { dim: 0.2 }).prop('bgobj/millrace_chute', 12, 23, { dim: 0.4 }).prop('plank_stack', 6, 23).prop('mallet_and_wedges', 20, 23).prop('extras/plank_edge', 12, 25)
      .hang('dangling_weed', 19, 25);
    K.candles(23, 4); K.candles(48, 36);
    K.foe('angler', 14, 49).foe('gillwretch', 6, 23);
    r.debut = 'angler';
  },
  // The Drowned Culvert: the bottom of the wing, a barrel culvert drowned to its crown. Two landings at its ends, each
  // under a hatch: the wayring's at the west, the mill race's at the east, higher. Between them the barrel goes down
  // under the water and along it, one air bell halfway (a lamprey on its shelf), and on east under the east landing to the
  // drowned well. One way only to one who breathes water. The mill race's landing keeps a chest for the trouble.
  aqueduct_3e(r, K) {
    A(K, 'silt_pebble_bed', 'brick_barrel_seep', 'channel_brick_stretcher'); K.air(1, 2, 78, 22);
    pool(r, 21, 13, 26, 22); pool(r, 27, 15, 78, 22); pool(r, 55, 10, 60, 14);
    K.solid(1, 12, 20, 22).solid(27, 2, 54, 14).solid(61, 9, 78, 14);
    K.air(37, 6, 44, 14); pool(r, 37, 12, 40, 14); K.solid(41, 11, 44, 14);   // the air bell, its shelf
    K.solid(21, 17, 23, 22).solid(55, 19, 57, 22).solid(58, 14, 60, 14);   // the silt banks at either end of the barrel, under water
    hatchUp(r, K, 10, 12, 1, 20, { keep: [[1, 6, 4, 11]], flights: [1, 2], nmin: 3 }); hatchUp(r, K, 68, 9, 61, 78, { flights: [1, 2], nmin: 3 });
    K.wall('tufa_pitted', 0, 0, 79, 24, 0.72).band('culvert_pipes', 1, 78, 23, { dim: 0.45 });
    K.prop('bgobj/culvert_mouth', 40, 23, { dim: 0.25 }).prop('extras/glow_weed', 25, 23).prop('extras/glow_weed', 59, 23).prop('extras/glow_weed', 42, 11).prop('weed_stone', 30, 23, { dim: 0.2 }).prop('flotsam_tangle', 66, 9).prop('extras/lip_wet', 18, 12)
      .hang('root_hang_ceil', 57, 2).hang('dangling_weed', 23, 2);
    K.candles(12, 5); K.candles(9, 68);
    K.ent('chest', 63, 9, { item: 'arms', id: r.id });
    K.foe('puddle', 32, 23).foe('lamprey', 43.5, 11).foe('duskbat', 59, 2);
  },
};
// The small rooms the plan fills itself (the inlet's grate, a font, a wayring, the Tidebreath's cell, a closet, the
// Leviathan's channel): their own layout, in the aqueduct's stone.
const DRESS = {
  vest: (K) => A(K, 'rusted_grating_water', 'girder_jack_arches', 'channel_brick_stretcher').wall('sluice_planking', 0, 0, K.W - 1, K.H - 1, 0.72).band('inlet_grille', 1, K.W - 2, 23, { dim: 0.45 })
    .prop('sandbag_stack', 12, K.H - 2).prop('coiled_rope', 24, K.H - 2).prop('plank_stack', K.W - 7, K.H - 2).hang('hurricane_lamp', 16, 2).hang('hurricane_lamp', K.W - 34, 2),
  save: (K) => A(K, 'sluice_wheel_medallion', 'vault_ribs_drip', 'tide_ashlar').wall('spout_reliefs', 0, 0, 39, 24, 0.7).band('fountain_spouts', 1, 38, 23, { dim: 0.45 }).prop('stone_lantern', 8, 23).prop('stone_lantern', 31, 23, { flip: true }),
  warp: (K) => A(K, 'slime_setts', 'lime_stalactite_crust', 'tufa_pitted').wall('tufa_pitted', 0, 0, 39, 24, 0.72).band('lime_vault', 1, 38, 23, { dim: 0.45 }).prop('extras/glow_weed', 9, 23).prop('extras/glow_weed', 30, 23).hang('dripstone_cluster', 20, 2),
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
// drain onto the keepers' walk, the channel head's grating, the mill race's tail, the sluice's outfall into the
// cistern); its doors at the heights of what they open on (the arcade's deck, the sluice gallery's walks, the settling
// tank's top step, the overflow shaft's east deck, the font's quay, the culvert's west landing). And the new ways: the
// Great Cistern's east stair up into the Lock's east pound (the way round the lock before the Tidebreath), the arcade's
// overflow grating into the Overflow Shaft (the west wing's loop), the eel weir's trap into the culvert's west end, the
// channel head's grating down onto the arcade's weir, the low road's loop (the cistern's drowned bay into the well's
// middle storey, the well's foot into the culvert's barrel), and a wayring off the settling tank's west end.
export function planAqueduct({ relink, join }) {
  relink('aqueduct_2y', 'aqueduct_2x', { hx: 2 }); relink('aqueduct_2y', 'aqueduct_32', { hx: 31 }); relink('aqueduct_2y', 'aqueduct_2z', { fb: 15 }); relink('aqueduct_2y', 'aqueduct_30', { fb: 20 });
  relink('aqueduct_37', 'aqueduct_bg', { fa: 15 }); relink('aqueduct_33', 'aqueduct_34', { fb: 15 }); relink('aqueduct_3e', 'aqueduct_bf', { fa: 12 }); relink('aqueduct_38', 'aqueduct_3e', { hx: 28 });
  relink('aqueduct_31', 'aqueduct_37', { hx: 4 }); relink('aqueduct_31', 'aqueduct_33', { fa: 20 }); relink('aqueduct_31', 'aqueduct_3a', { fa: 20 });
  join('aqueduct_37', 49, 8, 'aqueduct_3a', 49, 7, { hx: 24 });
  join('aqueduct_2z', 44, 5, 'aqueduct_34', 44, 6, { hx: 19 });
  join('aqueduct_36', 44, 9, 'aqueduct_3e', 44, 10, { hx: 10 });
  join('aqueduct_32', 46, 4, 'aqueduct_2z', 46, 5, { hx: 10, drop: true });
  join('aqueduct_37', 47, 9, 'aqueduct_39', 46, 9, { fa: 23, fb: 16 });
  join('aqueduct_3e', 45, 10, 'aqueduct_39', 46, 10);
  const w = place(AREA.aqueduct, 45, 6, 1, 1, 'warp'); link(ROOMS.aqueduct_30, 46, 6, w, 45, 6); w.side = 'E';
}
