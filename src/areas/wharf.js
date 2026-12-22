// The Drowned Wharf of Phobos, laid out whole by hand (its plan too: `layWharf`). The river quarter under the
// water-gate, half drowned since the great sluice was shut: the Fish Quay (the hub) and the crane loft over it; east,
// the Barge Basin, crossed on the moored barges, the Net Lofts over it and the Water-Gate Tower at its end, three
// storeys down to the Drowned Row; the Row's well down to the Sluice Stair and the silt where the Slough Hermit lies;
// under the Fish Quay its piles and the Silt Sump under those; the sluice culvert, shut by a leaf the wheel lifts.
// Tarred timber, tide, silt. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Art: docs/WHARF_ART.md.
import { TILE } from '../rooms.js';
import { shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';

const RUNG = 'whp_hull_plank', BOARD = 'whp_quay_coping', TIMBER = ['#a8acb4', '#7c808c', '#54586a', '#34374a', '#1c1d2a'];
const RAIL = ['#1c1d2a', '#4a382c', '#7a6048', '#4a382c', '#2a2024', '#1c1d2a'], CHAIN = ['#34374a', '#a8acb4', '#34374a'];
const B = (K, floor = 'wh_deck_section', ceil = 'wh_ceil_underdeck', fill = 'wh_log_crib') => K.skin(fill, floor, ceil, 2, 0.26).fog('#090c10').tone(0.7, TIMBER, true);
const yard = (r, K, floor = 'wh_deck_section', fill = 'wh_fender_quay') => { K.skin(fill, floor, 'wh_ceil_underdeck', 2, 0.26).tone(0.7, TIMBER, true); r.outdoor = true; return K; };
const night = (K, mid = 'par_sil_far_bank', near = 'par_sil_masts') => K.par(mid, 0.16, 56, { ground: '#090c10' }).par(near, 0.45, 20, { dim: 0.42, ground: '#090c10' });
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = BOARD, y = r.h - 2) => { r.pl[x0 + ',' + y] = kind; };
const hung = (K, x0, x1, y, kind, top = 2) => K.pole(x0 + 0.1, top, y, CHAIN).pole(x1 + 0.4, top, y, CHAIN).plat(x0, x1, y, kind);
const lip = (K, hx) => K.plat(hx, hx + 1, 2, RUNG);
function ladder(K, hx, from, top = 2) { K.pole(hx + 0.75, top, from, RAIL).pole(hx + 3.4, top, from, RAIL); for (let y = from - 3; y >= top + 3; y -= 3) K.plat(hx + 1, hx + 3, y, RUNG); if (top === 2) lip(K, hx + 1); }
const back = (K, k, strip, dim, W = 40, H = 25, foot = H - 2) => K.wall(k, 0, 0, W - 1, H - 1, dim).band(strip, 1, W - 2, foot, { dim: 0.5 }).wall(k, 0, 0, W - 1, foot - 8, dim, 1);
// deep water: the bed dug out between x0 and x1 from row y0 down to the room's floor, and the water in it
// (top: the water's first row; two rows of freeboard under a barge's gunwale)
const water = (r, K, x0, x1, y0, y1 = r.h - 3, top = y0 + 1) => { K.air(x0, y0, x1, y1); (r.liquids = r.liquids || []).push({ kind: 'water', x0, y0: top, x1, y1 }); };

// The plan (src/phobos.js calls it in place of growing the district). Already set down: the low road's gatehouse off
// the Rookeries (wharf_1), the hub (wharf_2), the Sluice Stair over the Tanners' lock (wharf_3), the gatehouse under
// the Chainmarket (wharf_4) and the crane loft beside it (wharf_5). Map cells x -23..-14, y 5..8. Rooms are made in
// this order, so their names do not move.
export function layWharf({ A, room, join }) {
  const basin = room(-18, 6, 3, 1), lofts = room(-17, 5, 2, 1), tower = room(-15, 5, 1, 3), row = room(-18, 7, 3, 1), piles = room(-21, 7, 3, 1), sump = room(-22, 8, 3, 1), culv = room(-14, 7, 1, 1);   // 6 7 8 9 a b c
  const arena = room(-17, 8, 2, 1, 'boss'), relic = room(-15, 8, 1, 1, 'relic', { side: 'W', gives: A.gives });                                                                                  // d e
  const warp1 = room(-18, 5, 1, 1, 'warp', { side: 'W' }), save1 = room(-22, 7, 1, 1, 'save', { side: 'E' }), warp2 = room(-14, 8, 1, 1, 'warp', { side: 'W' }), save2 = room(-19, 8, 1, 1, 'save', { side: 'E' });   // f g h i
  const s1 = room(-23, 8, 1, 1, 'secret', { side: 'E', gate: 'dark', prize: 'life' }), s2 = room(-14, 6, 1, 1, 'secret', { side: 'W', gate: 'high', prize: 'mana' }), s3 = room(-14, 5, 1, 1, 'secret', { side: 'W', gate: 'grate', prize: 'arms' });   // j k l
  const hub = { id: 'wharf_2' }, stair = { id: 'wharf_3' }, crane = { id: 'wharf_5' };
  Object.assign(A, { arena, relic, approach: stair, warp: warp1 });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o);
  // the quay: the crane loft over it and its wayring; the basin east, the lofts over that, the tower at its end
  J(crane, -19, 5, hub, -19, 6, { hx: 20 }); J(crane, -19, 5, warp1, -18, 5); J(hub, -19, 6, basin, -18, 6, { fb: 17 });
  J(lofts, -17, 5, basin, -17, 6, { hx: 24 }); J(lofts, -16, 5, tower, -15, 5); J(basin, -16, 6, tower, -15, 6, { fa: 17 });
  J(tower, -15, 5, s3, -14, 5); J(tower, -15, 6, s2, -14, 6); J(tower, -15, 7, culv, -14, 7);
  // down the tower to the Drowned Row (its deck and its well stand apart from its sunk west end), the well to the Sluice Stair and the lord
  J(row, -16, 7, tower, -15, 7, { fa: 17, apartA: true }); J(row, -18, 7, stair, -18, 8, { hx: 28, apartA: true }); J(stair, -18, 8, arena, -17, 8); J(arena, -16, 8, relic, -15, 8);
  // under the quay: its piles (the font, the Row's sunk end), the Silt Sump under them and the font at the lord's door
  J(hub, -20, 6, piles, -20, 7, { hx: 12 }); J(save1, -22, 7, piles, -21, 7); J(piles, -19, 7, row, -18, 7); J(piles, -21, 7, sump, -21, 8, { hx: 20 });
  J(s1, -23, 8, sump, -22, 8, { fb: 20 }); J(sump, -20, 8, save2, -19, 8, { fa: 17, apartA: true }); J(save2, -19, 8, stair, -18, 8);   // the font's door opens on a shelf six rows over the sump: dropped from, never climbed to
  // the short way back: the lord's strongroom, the far wayring, the culvert up to the tower's foot (its leaf lifts with the wheel)
  J(relic, -15, 8, warp2, -14, 8); J(culv, -14, 7, warp2, -14, 8, { hx: 28 });
}

const ROOM = {
  // The Fish Quay: the hub. The fish hall along the back, the gutting channel cut across the quay, the flap of the
  // piles by it; east, the fish stage and the crane's catwalk up to the crane loft, and the way on to the basin. The
  // first of the wharf's knifemen works the quay alone.
  wharf_2(r, K) {
    yard(r, K, 'wh_deck_section', 'wh_fender_quay'); K.air(1, 0, 118, 22); trap(r, 52);
    K.air(66, 23, 69, 23); r.liquids.push({ kind: 'water', wade: true, x0: 66, y0: 23, x1: 69, y1: 23 });   // the gutting channel: shallow, waded or jumped
    K.solid(82, 20, 85, 22).plat(56, 62, 21, 'whp_fish_crates').plat(88, 110, 17, 'whp_crane_catwalk').pole(88.3, 17, 23, RAIL).pole(99.4, 17, 23, RAIL).pole(110.3, 17, 23, RAIL); ladder(K, 100, 17);
    night(K, 'par_sil_far_bank', 'par_sil_masts');
    K.wall('wh_fender_quay', 0, 0, 5, 24).wall('wh_fender_quay', 114, 0, 119, 24).wall('wh_clinker_strakes', 92, 0, 110, 16, 0.66, 1);
    K.prop('bgobj/wb_fish_hall', 30, 23, { dim: 0.3 }).prop('bgobj/wb_tread_crane', 100, 23, { dim: 0.35 }).prop('bgobj/wb_beacon', 74, 23, { dim: 0.4 })
      .prop('large/lg_fish_stage', 46, 23, { dim: 0.4 }).prop('sf_gut_table', 24, 23).prop('sf_fish_swills', 30, 23).prop('sf_herring_barrel', 36, 23).prop('sf_herring_barrel', 83.5, 20).prop('sf_salt_sacks', 60, 21).prop('sf_iron_bitts', 64, 23).prop('sf_oak_bollard', 72, 23)
      .prop('sf_guard_lantern', 12, 23).prop('sf_guard_lantern', 78, 23).prop('sf_crab_pots', 94, 23).prop('sf_net_horse', 106, 23).prop('sf_hawser_coil', 14, 23).prop('sx_rope_end', 40, 23).prop('sx_shells_stones', 54.5, 23).prop('extras/ex_tide_line_stain', 68, 23).prop('extras/ex_wet_glint', 48, 23);
    K.ent('sign', 18, 23, { text: 'THE FISH QUAY. THE RIVER HAS HAD THE LOW STREETS SINCE THE SLUICE WAS SHUT.' }).ent('sign', 50, 23, { text: 'UNDER THE QUAY.' });
    K.foe('knifeman', 27, 23);
    r.scen = { type: 'ward', title: 'THE WRECKERS', text: 'THE WRECKERS WANT THE RIVER DARK. KEEP THEM OFF THE TAR BEACON.', note: 'KEEP THE BEACON LIT', won: 'THE BEACON BURNS', lost: 'THE BEACON IS OUT',
      keep: { x: P(74, 23)[0], y: 23 * TILE, ref: 'extras/ex_tar_barrel_beacon', hp: 14, light: 116, flame: 14, reach: 28 },   // at the foot of the beacon tower
      waves: [[at('knifeman', 96, 23), at('knifeman', 30, 23)], [at('knifeman', 92, 23), at('knifeman', 34, 23), at('knifeman', 100, 23)], [at('bruiser', 94, 23), at('knifeman', 28, 23), at('knifeman', 100, 23)]] };   // from both ends of the quay; the last a bruiser (no elite: the beacon takes fourteen blows) and two knives
  },
  // The Sluice Stair: quiet. The foot of the Drowned Row's well; the lock's hatch to the Tanners' Steps in its floor,
  // the font west, the silt under the great wheel east.
  wharf_3(r, K) {
    B(K, 'wh_slipway', 'wh_ceil_truss', 'wh_sluice_frame'); K.air(1, 2, 38, 22); ladder(K, 28, 23); trap(r, 17);
    back(K, 'wh_sluice_frame', 'par_lock_wall');
    K.prop('large/lg_sluice_gear', 8, 23, { dim: 0.15 }).prop('sw_tide_board', 12, 17).prop('sw_ship_lantern', 34, 14).prop('sf_quay_pump', 34.5, 23).prop('extras/ex_rust_ring_run', 14, 12).prop('extras/ex_seep_crack', 24, 10);
    K.candles(23, 12, 34);
    K.ent('sign', 24, 23, { text: 'THE GREAT SLUICE. SOMETHING HAS GROWN IN THE SILT UNDER THE WHEEL.' });
  },
  // The crane loft: quiet. Over the Fish Quay, between the Chainmarket's low gate and the quay's wayring; the crane's
  // hatch in its floor.
  wharf_5(r, K) {
    B(K, 'wh_deck_section', 'wh_ceil_truss', 'wh_clinker_strakes'); K.air(1, 2, 38, 22).solid(1, 2, 38, 6); trap(r, 20);
    back(K, 'wh_clinker_strakes', 'par_ropewalk');
    K.prop('sf_rope_jack', 10, 23).prop('sf_salt_sacks', 29, 23).prop('sw_davit_block', 26, 15).prop('sw_cleat_hank', 6, 16).hang('sc_rope_hanks', 14, 7).hang('sc_hang_lantern', 30, 7);
    K.candles(23, 4, 36);
    K.ent('vessel', 33, 23, { what: 'life', id: r.id });
  },
  // The Barge Basin: the quay stops at deep water. Across it on the moored barges, a mooring dolphin and the pier head
  // with its crane (the Net Lofts' ladder on it), a second dolphin, a last barge and the far quay under
  // the water-gate. A hook-man on the middle barge, one of the sluice's guards on the far quay.
  wharf_6(r, K) {
    r.stairKeep = [[64, 4, 76, 18]];   // the stair up keeps off the wharf crane
    yard(r, K, 'wh_deck_section', 'wh_fender_quay'); K.air(1, 0, 118, 16).solid(1, 17, 118, 22);
    water(r, K, 19, 61, 17, 22, 20); water(r, K, 71, 97, 17, 22, 20);
    K.plat(22, 34, 18, 'whp_barge_gunwale').plat(36, 40, 16, 'whp_mooring_dolphin').plat(44, 58, 18, 'whp_barge_gunwale'); ladder(K, 64, 17); K.plat(75, 79, 16, 'whp_mooring_dolphin').pole(76.4, 16, 23, RAIL); K.plat(83, 95, 18, 'whp_barge_gunwale');
    K.pole(36.4, 16, 23, RAIL).pole(38.3, 16, 23, RAIL).pole(40.3, 16, 23, RAIL).pole(75.4, 16, 23, RAIL).pole(79.3, 16, 23, RAIL);   // each dolphin on three piles down into the water
    night(K, 'par_sil_cranes', 'par_sil_piles');
    K.wall('wh_fender_quay', 0, 0, 5, 24).wall('wh_fender_quay', 114, 0, 119, 24).wall('wh_net_wall', 60, 0, 72, 16, 0.7, 1);
    K.prop('bgobj/wb_water_gate', 104, 17, { dim: 0.3 }).prop('bgobj/wb_cog_bow', 42, 21, { dim: 0.62 }).prop('large/lg_wharf_crane', 70, 17, { dim: 0.15 }).prop('large/lg_moored_barge', 28, 21, { dim: 0.05 }).prop('large/lg_moored_barge', 51, 21, { dim: 0.05, flip: true }).prop('large/lg_moored_barge', 89, 21, { dim: 0.05 })
      .prop('sf_oak_bollard', 16, 17).prop('sf_iron_bitts', 100, 17).prop('sf_hawser_coil', 12, 17).prop('sf_anchor', 110, 17).prop('sf_guard_lantern', 6, 17).prop('sf_guard_lantern', 114, 17).prop('sf_cask_buoy', 63, 17).prop('extras/ex_bull_rail', 16, 17).prop('extras/ex_bull_rail', 102, 17, { flip: true });
    K.ent('sign', 10, 17, { text: 'THE BARGE BASIN. DEEP WATER. KEEP TO THE BARGES.' });
    K.foe('dockhook', 52, 18).foe('sluiceguard', 102, 17);
  },
  // The Net Lofts: over the basin. Up from the pier head's ladder among the drying nets; the net galleries and a
  // basket rack on its chains up to the high loft and what the netmakers hid there. A frost-mage of the sluice's
  // keepers reads by the lamps; put them out the first time through.
  wharf_7(r, K) {
    B(K, 'wh_deck_section', 'wh_ceil_netloft', 'wh_net_wall'); K.air(1, 2, 78, 22); trap(r, 24);
    K.plat(36, 39, 21, 'whp_fish_crates').plat(42, 46, 20, 'whp_fish_crates').plat(48, 58, 17, 'whp_netloft_gallery').pole(48.3, 17, 23, RAIL).pole(58.4, 17, 23, RAIL); hung(K, 61, 66, 14, 'whp_chain_basket_rack'); K.solid(68, 11, 78, 12).pole(68.3, 12, 23, RAIL);
    back(K, 'wh_net_wall', 'par_net_lofts', undefined, 80);
    K.prop('sf_net_horse', 12, 23).prop('sf_net_horse', 18, 23).prop('sf_cork_floats', 37.5, 21).prop('sf_crab_pots', 44.5, 20).prop('sf_eel_trap', 53, 17).prop('sw_net_pegs', 30, 16).prop('sw_oilskins', 10, 16)
      .hang('sc_net_swag', 16, 2).hang('sc_net_swag', 40, 2).hang('sc_eel_pole', 54, 2).hang('sc_hang_lantern', 30, 2).hang('sc_hang_lantern', 72, 13);
    K.candles(23, 8, 34, 60, 74); K.candles(17, 52); K.candles(11, 70);
    K.ent('chest', 74, 11, { item: 'arms', id: r.id }).ent('vessel', 5, 23, { what: 'mana', id: r.id });   // and what the netmakers left at the dead end
    K.foe('rimemagus', 56, 23);
    r.scen = { type: 'snuff', title: 'THE LOFT LAMPS', text: 'THE KEEPERS READ THE TIDE BY THESE LAMPS. PUT OUT EVERY ONE.', pool: ['knifeman', 'dockhook'], points: [P(10, 23), P(44, 23), P(64, 23)], max: 3, every: 110 };
  },
  // The Water-Gate Tower: three storeys at the basin's end. From the far quay's door, the gate's leaves and pallets on
  // their chains up to the lofts' door, a net gallery half way and what was left on it; an open stair down under a
  // catwalk to the Drowned Row. The culvert's door at its foot.
  wharf_8(r, K) {
    B(K, 'wh_deck_section', 'wh_ceil_truss', 'wh_sluice_frame'); K.air(1, 2, 38, 72).solid(1, 2, 38, 10);
    K.solid(1, 23, 12, 23).solid(30, 23, 38, 23).plat(13, 28, 23, 'whp_crane_catwalk');                                   // the lofts' floor
    K.plat(1, 12, 36, 'whp_netloft_gallery');   // the gallery is the side trip
    K.up(15, 47, 5).plat(20, 23, 43).down(18, 38, 5).plat(14, 17, 38).up(15, 37, 15);   // up from the quay's catwalk: two short flights turning on landings, then the long one up under the crane catwalk onto the east floor
    K.solid(1, 48, 12, 48).solid(30, 48, 38, 48).plat(13, 25, 48, 'whp_crane_catwalk').down(20, 61, 12).plat(16, 19, 61).up(17, 60, 13);   // the quay's floor, and the stair down under its catwalk: two flights and a landing (it was twenty-five steps at a run)
    r.stairLands = [[16, 19, 61], [20, 23, 43], [14, 17, 38]];
    K.wall('wh_sluice_frame', 0, 0, 39, 74, 0.68).band('par_gate_tower', 1, 38, 73, { dim: 0.6 });   // the gate's chains and galleries behind its lowest storey, held as dark as the wall they stand on
    K.prop('sf_quay_pump', 34, 48).hang('sc_block_tackle', 21, 11).hang('sc_hang_lantern', 16, 11).prop('sw_tide_board', 6, 42).prop('sw_ship_lantern', 34, 40).prop('sw_ship_lantern', 6, 18).prop('sw_mooring_ring', 34, 66).prop('sf_herring_barrel', 33, 73).prop('sf_hawser_coil', 33, 23)
      .prop('extras/ex_rust_ring_run', 28, 10).prop('extras/ex_seep_crack', 16, 60).prop('extras/ex_tar_drips', 30, 56).prop('extras/ex_iron_quay_column', 35, 73).prop('extras/ex_iron_quay_column', 35, 65, { dy: 0 }).prop('extras/ex_iron_quay_column', 35, 57, { dy: 0 });
    K.candles(73, 34); K.candles(48, 3, 36); K.candles(23, 3, 36);
    K.ent('chest', 4, 36, { item: 'gold', id: r.id });
    K.foe('sluiceguard', 20, 73).foe('rimemagus', 9, 36);
  },
  // The Drowned Row: the low street the river took. Its deck runs west from the tower over the sunk roofs: two reaches
  // of deep water crossed on a dolphin and a stack of crates, then a sunk barge; at the deck's end the well down to the
  // Sluice Stair. West of the well the street lies six rows lower: the piles' door, only ever dropped to. The first
  // time along the deck the drowned come up out of both reaches until the tide bell.
  wharf_9(r, K) {
    yard(r, K, 'wh_drowned_boards', 'wh_pile_row'); K.air(1, 0, 118, 22).solid(24, 17, 118, 22).air(28, 17, 33, 22); K.plat(28, 33, 20, RUNG).plat(28, 33, 17, BOARD); trap(r, 28);   // the well: a staging and the deck's own hatch, each from wall to wall (the ladder's rails hung from nothing out of doors)
    water(r, K, 48, 60, 17, 20, 19); water(r, K, 78, 92, 17, 20, 19);
    K.plat(50, 52, 16, 'whp_mooring_dolphin').plat(55, 58, 15, 'whp_pier_head').pole(55.3, 15, 21, RAIL).pole(58.4, 15, 21, RAIL).pole(50.3, 16, 21, RAIL).pole(51.3, 16, 21, RAIL).pole(52.4, 16, 21, RAIL).plat(80, 90, 17, 'whp_barge_gunwale');
    night(K, 'par_sil_city_wall', 'par_sil_piles');
    K.wall('wh_fender_quay', 0, 0, 5, 24).wall('wh_fender_quay', 114, 0, 119, 24);
    K.prop('bgobj/wb_drowned_house', 42, 17, { dim: 0.3 }).prop('bgobj/wb_drowned_house', 101, 17, { dim: 0.5, dy: 30 }).prop('bgobj/wb_net_tower', 70, 17, { dim: 0.4 }).prop('bgobj/wb_boat_shed', 12, 23, { dim: 0.4 }).prop('large/lg_moored_barge', 85, 20, { dim: 0.05 })
      .prop('large/lg_tide_post', 36, 17, { dim: 0.1 }).prop('sf_sunk_cart', 66, 17).prop('sf_oak_bollard', 46, 17).prop('sf_oak_bollard', 62, 17).prop('sf_iron_bitts', 76, 17).prop('sf_cask_buoy', 96, 17).prop('sf_guard_lantern', 110, 17).prop('sf_guard_lantern', 26, 17)
      .prop('sf_rudder', 6, 23).prop('sf_ballast_barrow', 16, 23).prop('sx_wrack_mound', 10, 23).prop('sx_wrack_mound', 72, 17).prop('sx_chain_loop', 104, 17).prop('extras/ex_bull_rail', 25.5, 17).prop('extras/ex_weed_beard', 24.5, 20).prop('extras/ex_barnacle_crust', 25, 22).prop('extras/ex_tide_line_stain', 40, 17);
    K.ent('sign', 19, 23, { text: 'THE DROWNED ROW. ITS DECK IS REACHED FROM THE WATER-GATE.' }).ent('vessel', 8, 23, { what: 'mana', id: r.id }).ent('sign', 38, 17, { text: 'THE SLUICE STAIR.' }).ent('sign', 26, 17, { text: 'THE SUNK END. NO WAY BACK UP.' });
    K.foe('drowned', 68, 17).foe('drowned', 100, 17);
    r.scen = { type: 'vigil', title: 'THE ROW RISES', text: 'THE DROWNED ARE COMING UP OUT OF THE REACHES. HOLD THE DECK UNTIL THE TIDE BELL.', time: 1400, pool: ['drowned'], points: [P(46, 17), P(62, 17), P(76, 17), P(94, 17)], max: 3, every: 90, zone: [34, 0, 118, 17] };   // a vigil, not an ambush: a foe knocked into a reach cannot hold the doors shut
  },
  // Under the Fish Quay: its piles in the black silt. A gangway up to the staging under the quay's flap; the font west,
  // the sump's flap by it; east, the Drowned Row's sunk end. The first of the drowned stands in the silt.
  wharf_a(r, K) {
    B(K, 'wh_black_silt', 'wh_ceil_underdeck', 'wh_pile_row'); K.air(1, 2, 118, 22).solid(1, 2, 30, 8).solid(76, 2, 118, 8);
    K.up(34, 22, 9).solid(43, 14, 62, 14).plat(74, 94, 20, 'whp_landing_stage'); ladder(K, 52, 14); trap(r, 20);   // and a gangway between the two fendered piers, over the first of the drowned
    back(K, 'wh_pile_row', 'par_river_wall', undefined, 120);
    K.prop('extras/ex_pile_column', 43.5, 23).prop('extras/ex_pile_column', 62, 23).prop('extras/ex_fendered_pier', 72.5, 23, { dim: 0.25 }).prop('extras/ex_fendered_pier', 95.5, 23, { dim: 0.25 }).prop('extras/ex_fendered_pier', 72.5, 16, { dy: 0, dim: 0.25 }).prop('extras/ex_fendered_pier', 95.5, 16, { dy: 0, dim: 0.25 })
      .prop('large/lg_boat_shelter', 104, 23, { dim: 0.1 }).prop('sf_eel_trap', 48, 14).prop('sf_crab_pots', 58, 14).prop('sf_grapnel', 66, 23).prop('sf_anchor', 82, 23).prop('sf_cask_buoy', 26, 23).prop('sw_mooring_ring', 70, 15).prop('sw_rope_fender', 88, 16)
      .prop('sx_wrack_mound', 78, 23).prop('sx_shells_stones', 38, 23).prop('sx_chain_loop', 90, 23).prop('extras/ex_weed_beard', 62, 17).prop('extras/ex_barnacle_crust', 96, 20).prop('extras/ex_mud_splash', 54, 23).hang('sc_hang_lantern', 46, 2)
      .prop('sx_wrack_mound', 11, 23).prop('sf_hawser_coil', 7.5, 23).prop('sw_mooring_ring', 15, 16).prop('extras/ex_weed_beard', 9, 12).prop('extras/ex_barnacle_crust', 17, 21).prop('extras/ex_seep_crack', 28, 14);   // the west third, under the low quay
    K.candles(23, 6, 110);
    K.ent('sign', 26, 23, { text: 'THE SILT SUMP IS UNDER THIS FLAP.' });
    K.foe('drowned', 101, 23);
    // The unloading sling lets him leave the high quay without dropping
    // onto the chainback. Its lower end meets the fender of the pier.
    hung(K, 65, 69, 17, 'whp_chain_pallet');
    K.prop('sf_salt_sacks', 66.5, 17);
    K.foe('chainback', 66, 23);   // broke its mooring chain: between the gangway and the piers
  },
  // The Silt Sump: the bottom of the wharf, a sunk hulk's deck under the piles' flap and crates up her west side and a gangway down her east
  // into the silt; the font's door on a shelf at the east end, only ever dropped from. What went down with her at the west end, and the bruiser who dives for it; an ironsting has her ballast.
  wharf_b(r, K) {
    B(K, 'wh_mussel_bed', 'wh_ceil_hull', 'wh_hull_ribs'); K.air(1, 2, 118, 22).solid(1, 2, 44, 9).solid(78, 2, 118, 11);
    K.plat(46, 49, 20, 'whp_fish_crates').plat(50, 53, 17, 'whp_fish_crates').plat(50, 53, 19, 'whp_fish_crates').solid(54, 14, 66, 14).down(67, 14, 9); ladder(K, 60, 14);
    K.solid(1, 20, 18, 22).solid(106, 17, 118, 22);   // the mussel bank where her cargo lies; the font's shelf, six rows sheer
    back(K, 'wh_hull_ribs', 'par_warehouse_hold', undefined, 120);
    K.prop('extras/ex_mast_column', 54.5, 23).prop('extras/ex_mast_column', 66, 23).prop('sf_rudder', 34, 23).prop('sf_anchor', 100, 23).prop('sf_ballast_barrow', 88, 23).prop('sf_harpoon_rack', 114, 17).prop('extras/ex_bull_rail', 107, 17).prop('sf_cork_floats', 58, 14)
      .prop('sw_name_board', 72, 10).prop('sw_cleat_hank', 20, 16).prop('sw_mooring_ring', 94, 17).prop('sx_wrack_mound', 38, 23).prop('sx_crate_corner', 76, 23).prop('sx_shells_stones', 12, 20).prop('extras/ex_weed_beard', 44, 12).prop('extras/ex_seep_crack', 80, 16).prop('extras/ex_salt_bloom', 104, 16);
    K.candles(20, 4); K.candles(17, 114);
    K.ent('chest', 8, 20, { item: 'gold', id: r.id }).ent('sign', 110, 17, { text: 'THE SUMP. NO WAY BACK UP TO THIS DOOR.' });
    K.foe('brineclaw', 58, 23);
    K.foe('rimeglaive', 42, 23);   // a Rimeglaive of the Oathbound stands the quay between the hulks
    K.foe('bruiser', 14, 20);   // on the mussel bank, by the cargo he dives for
    K.foe('ironsting', 90, 23);   // it nests in her ballast, under the low deck at the east end: the drop from the font's shelf lands short of it
  },
  // The sluice culvert: between the tower's foot and the far wayring. A leaf of the sluice shuts it; the great wheel
  // lifts it. What the keepers left is seen through its bars.
  wharf_c(r, K) {
    B(K, 'wh_slipway', 'wh_ceil_truss', 'wh_sluice_frame'); K.air(1, 2, 38, 22).solid(1, 2, 38, 9).solid(18, 10, 18, 17); trap(r, 28);
    r.bars.push({ kind: 'phobos', look: 'gSluice', needs: 'ph_sluice', text: 'A LEAF OF THE SLUICE SHUTS THE CULVERT. THE GREAT WHEEL LIFTS IT.', x0: 18, y0: 18, x1: 18, y1: 22 }); for (let y = 18; y <= 22; y++) r.bm[y * r.w + 18] = 1;
    back(K, 'wh_sluice_frame', 'par_lock_wall');
    K.ent('chest', 35, 23, { item: 'gold', id: r.id });
    K.prop('sf_quay_pump', 8, 23).prop('sw_ship_lantern', 12, 16).prop('sw_mooring_ring', 24, 17).prop('extras/ex_seep_crack', 30, 14).prop('extras/ex_wet_glint', 26, 23);
    K.candles(23, 4, 22);
  },
};
const steps = (r, K) => { for (const l of r.links) { const f = l.j * 25 + l.f, n = K.H - 2 - f; if (n <= 0 || n > 12) continue; if (l.dir === 'W') K.solid(1, f, 4, K.H - 3).down(5, f, n, K.H - 3); else if (l.dir === 'E') K.solid(K.W - 5, f, K.W - 2, K.H - 3).up(K.W - 5 - n, K.H - 3, n, K.H - 3); } };
const plain = (r, K) => { for (const l of r.links) if (l.dir === 'N' && !l.drop) { const x0 = l.i * 40 + l.hx; for (let y = 2; y <= K.H - 4; y++) for (let x = x0 - 3; x <= x0 + 8; x++) if (r.g[y * r.w + x] === 2) r.set(x, y, 0); ladder(K, x0, K.H - 2); } };
const lowVault = (r, K, y = 9) => { const open = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!open.some((h) => x >= h - 1 && x <= h + 9)) K.solid(x, 2, x, y); };
const DRESS = {
  save: (K, r) => { lowVault(r, K, 9); plain(r, K); back(B(K, 'wh_deck_section', 'wh_ceil_sailcloth', 'wh_log_crib'), 'wh_tabby', r.id.endsWith('g') ? 'par_salt_store' : 'par_boat_shed', 0.76).prop('sf_caulk_bench', 8, 23).prop('sw_oilskins', 18, 17).prop('sf_tar_kettle', 33, 23); },
  warp: (K, r) => { lowVault(r, K, 8); plain(r, K); back(B(K, 'wh_slipway', 'wh_ceil_truss', 'wh_log_crib'), 'wh_log_crib', r.id.endsWith('f') ? 'par_ropewalk' : 'par_lock_wall', 0.6).prop('sw_ship_lantern', 13, 16).prop('sf_hawser_coil', 26, 23); },
  relic: (K, r) => { plain(r, K); back(B(K, 'wh_slipway', 'wh_ceil_truss', 'wh_sluice_frame'), 'wh_sluice_frame', 'par_sluice_house', 0.6).prop('sf_quay_pump', 6, 23).prop('sw_tide_board', 30, 17); },
  secret: (K, r) => { if (r.gate !== 'high') lowVault(r, K, 11); back(B(K, 'wh_oyster_midden', 'wh_ceil_hull', 'wh_hull_ribs'), r.gate === 'dark' ? 'wh_wrack_curtain' : 'wh_clinker_strakes', r.gate === 'high' ? 'par_gate_tower' : 'par_warehouse_hold', 0.6).prop('sw_cleat_hank', 6, r.gate === 'high' ? 14 : 18).prop('sx_crate_corner', 33, 23); },
  vest: (K, r) => (lowVault(r, K, r.links.some((l) => l.f < 20) ? 5 : 9), steps(r, K), plain(r, K), back(B(K, 'wh_slipway', 'wh_ceil_truss', 'wh_fender_quay'), 'wh_tabby', 'par_water_gate', undefined, K.W, K.H).prop('sf_guard_lantern', 22, K.H - 2).prop('sf_oak_bollard', K.W - 12, K.H - 2)
    .prop('sw_tide_board', 30, 17).prop('sw_ship_lantern', K.W - (r.id === 'wharf_4' ? 28 : 24), 15).prop('sw_mooring_ring', 16, 17).prop('sw_name_board', K.W - 13, 14)),
  boss: (K) => back(K.skin('wh_pile_row', 'wh_black_silt', 'wh_ceil_underdeck', 2, 0.26).tone(0.7, TIMBER, true).platKind('whp_landing_stage'), 'wh_sluice_frame', 'par_sluice_house', 0.7, K.W, K.H)
    .prop('extras/ex_pile_column', 5, K.H - 2).prop('extras/ex_pile_column', K.W - 5, K.H - 2).prop('extras/ex_pile_column', K.W / 2 - 5, K.H - 2).prop('extras/ex_pile_column', K.W / 2 + 5, K.H - 2)
    // the lord's stagings stand 6 and 9 rows up: a crate stack by each end one and a taller stack before the middle (crates on crates, never on posts), so a 4-row jump mounts them
    .plat(16, 19, 20, 'whp_fish_crates').plat(62, 65, 20, 'whp_fish_crates').plat(26, 29, 20, 'whp_fish_crates').plat(30, 32, 17, 'whp_fish_crates').plat(30, 32, 19, 'whp_fish_crates').plat(30, 32, 21, 'whp_fish_crates')
    .plat(51, 54, 20, 'whp_fish_crates').plat(48, 50, 17, 'whp_fish_crates').plat(48, 50, 19, 'whp_fish_crates').plat(48, 50, 21, 'whp_fish_crates'),
};

export function buildWharf(r, inside) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  inside(r);
  if (r.kind === 'boss') r.outdoor = false;   // the Hermit's silt is its own; the plan's rooms are only dressed
  if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}
