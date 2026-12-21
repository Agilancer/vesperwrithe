// The Chainmarket of Phobos, room by room: the market square under its curfew bell, the bell tower climbed through its
// four floors to the roofs and the way to the Cinder Quarter, the arcade and the weigh house east to the Barracks, and
// the counting house under it down to the Chain Duke's gate. Cool limestone, barred shutters, brass scales, chain.
// Rules: docs/LEVEL_DESIGN.md. Art: docs/CHAINMARKET_ART.md. `inside` is the city's own indoor builder (src/phobos.js).
import { TILE, T } from '../rooms.js';
import { shellOf, cutLinks, GATES } from '../castle.js';
import { kit } from '../areakit.js';

const RUNG = 'cmp_scaffold_plank', STONE = ['#a8a698', '#74746c', '#4a4c4e', '#2a2c32', '#16171c'];
const RAIL = ['#16171c', '#6a5238', '#a08860', '#6a5238', '#3c3024', '#16171c'], CHAIN = ['#2a2c32', '#a8a698', '#2a2c32'];
const M = (K, floor = 'cm_counting_planks', ceil = 'cm_counting_beams', fill = 'cm_drafted_marked') => K.skin(fill, floor, ceil, 2, 0.26).fog('#0c0d12').tone(0.72, STONE, true);
const night = (K) => K.par('par_far_square', 0.16, 16, { ground: '#0c0d12' });
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = 'cmp_hatch_shelf') => { r.pl[x0 + ',' + (r.h - 2)] = kind; };
const hung = (K, x0, x1, y, kind, top = 2) => K.pole(x0 + 0.1, top, y, CHAIN).pole(x1 + 0.4, top, y, CHAIN).plat(x0, x1, y, kind);
const lip = (K, hx) => K.plat(hx, hx + 1, 2, RUNG);
// a wall ladder under a hatch (six wide from hx): two oak stiles from the joists, a plank rung every three rows
function ladder(K, hx, from) {
  K.pole(hx + 0.75, 2, from, RAIL).pole(hx + 3.4, 2, from, RAIL);
  for (let y = from - 3; y >= 5; y -= 3) K.plat(hx + 1, hx + 3, y, RUNG);
  lip(K, hx + 1);
}
// the head of a way up: a plank on two oak hangers under the hatch, three rows under its lip
const head = (K, x0, x1) => K.pole(x0 + 0.1, 2, 5, RAIL).pole(x1 + 0.4, 2, 5, RAIL).plat(x0, x1, 5, RUNG);
// the back wall of a roofed room: its stone, a far strip along the foot of it, the stone again over the strip's sky
const back = (K, k, strip, dim, W = 40, H = 25) => K.wall(k, 0, 0, W - 1, H - 1, dim).band(strip, 1, W - 2, H - 2, { dim: 0.5 }).wall(k, 0, 0, W - 1, H - 10, dim, 1);
const prize = (r, K, x, y) => (r.prize === 'arms' ? K.ent('chest', x, y, { item: 'arms', id: r.id }) : K.ent('vessel', x - 0.5, y, { what: r.prize, id: r.id }));
// the hoist well down the west side of a room: a timber-braced shaft, a beam across it every three rows, its chain
const well = (r, K, top = true) => { K.solid(11, 2, 12, 22).air(11, 12, 12, 12); for (let y = 20, i = 0; y >= 5; y -= 3, i++) i % 2 ? K.plat(6, 10, y, 'cmp_hoist_beam') : K.plat(1, 5, y, 'cmp_hoist_beam'); if (top) K.plat(5, 6, 2, RUNG); K.pole(7.4, 2, 23, CHAIN); trap(r, 4); };

// The plan, changed by hand (src/phobos.js calls it once the city has grown): the tower's and the counting house's
// hatches staggered, a second door from the square's roofs onto the arcade's gallery, the font over the guildhall's
// gable, the weigh house's gallery door, the tally cellar's dock, and the hoist well from the arcade down past the two
// vaults to the Duke's gate, where the Duke's own pass opens it: the short way back from him.
export function planChainmarket({ relink, join }) {
  relink('chainmarket_d', 'chainmarket_c', { hx: 30 }); relink('chainmarket_c', 'chainmarket_b', { hx: 6 }); relink('chainmarket_b', 'chainmarket_a', { hx: 30 });
  relink('chainmarket_3', 'chainmarket_9', { hx: 30 }); relink('chainmarket_9', 'chainmarket_8', { hx: 14 }); relink('chainmarket_8', 'chainmarket_7', { hx: 30 });
  relink('chainmarket_2', 'chainmarket_6', { fa: 20 }); join('chainmarket_2', -22, 1, 'chainmarket_6', -21, 1, { fa: 12, fb: 10, more: true, apartA: true });
  relink('chainmarket_3', 'barracks_1', { fa: 11 }); relink('chainmarket_d', 'chainmarket_g', { fa: 17 }); relink('chainmarket_7', 'chainmarket_j', { fa: 11 });
  join('chainmarket_h', -24, 0, 'chainmarket_2', -24, 1, { hx: 29 });
  join('chainmarket_6', -21, 1, 'chainmarket_l', -21, 2, { hx: 4 }); join('chainmarket_l', -21, 2, 'chainmarket_k', -21, 3, { hx: 4 }); join('chainmarket_k', -21, 3, 'chainmarket_4', -21, 4, { hx: 4, apartB: true });
}

const ROOM = {
  // The Chainmarket Square. West, the bell tower and its stair, a balcony off the stair onto the roofs: the changer's
  // parapet, the pawnbroker's leads, the guildhall's gable with the ladder to the font over it. The open middle of the
  // square: stalls and the fountain. East, the weigh house's roof, the crane's jib, the arcade's pent, sign and
  // cornice to its upper door. The first time across, the curfew bell rings and the watch comes to clear the square.
  chainmarket_2(r, K) {
    r.stairKeep = [[91, 12, 105, 22]];   // the stair up keeps off the well fountain
    K.skin('cm_drafted_marked', 'cm_setts_stretcher', 'cm_arcade_soffit', 2, 0.26).tone(0.72, STONE, true); r.outdoor = true;
    K.air(1, 0, 11, 22).air(12, 2, 30, 22).air(31, 0, 158, 22).solid(12, 2, 13, 7);
    K.solid(12, 8, 24, 9).solid(12, 10, 13, 18).down(25, 8, 15); head(K, 18, 20); lip(K, 17);
    K.pole(32.1, 10, 23, RAIL).pole(35.4, 10, 23, RAIL).plat(32, 35, 10, 'cmp_hoist_beam').plat(37, 46, 10, 'cmp_strong_parapet').plat(51, 60, 9, 'cmp_chimney_cap');
    K.plat(66, 68, 10, 'cmp_crowstep_ledge').plat(69, 76, 8, 'cmp_crowstep_ledge').plat(77, 78, 11, 'cmp_crowstep_ledge').plat(79, 81, 14, 'cmp_signboard_top'); ladder(K, 69, 8);
    K.solid(84, 21, 89, 22).solid(88, 20, 89, 20).plat(83, 90, 17, 'cmp_stall_roof').solid(93, 21, 103, 22).solid(107, 21, 112, 22).solid(107, 20, 108, 20).plat(106, 113, 17, 'cmp_stall_roof');
    K.plat(116, 129, 16, 'cmp_arcade_coping').plat(132, 138, 16, 'cmp_hoist_beam');
    K.up(139, 22, 3, 22).solid(142, 20, 158, 22).plat(143, 146, 17, 'cmp_shutter_pent').plat(147, 148, 14, 'cmp_signboard_top').plat(149, 158, 12, 'cmp_arcade_coping');
    night(K); K.par('par_stall_fringe', 0.45, 20, { dim: 0.42, ground: '#0c0d12' });
    K.wall('cm_crowstep_stone', 12, 0, 30, 24, 0.7).wall('cm_crowstep_stone', 66, 0, 76, 8, 0.7).wall('cm_drafted_marked', 0, 0, 5, 24).wall('cm_drafted_marked', 156, 0, 159, 24);
    K.prop('bgobj/cm_moneychanger', 41, 23, { dim: 0.25, dy: 5 }).prop('bgobj/cm_pawnbroker', 56.5, 23, { dim: 0.25, dy: 7 }).prop('bgobj/cm_guildhall', 71, 23, { dim: 0.3 }).prop('bgobj/cm_weigh_house', 126, 23, { dim: 0.25 }).prop('bgobj/cm_arcade_shops', 151.5, 20, { dim: 0.2 })
      .prop('sc_crate_stack', 88.5, 20, { dy: 16 }).prop('sc_crate_stack', 107.5, 20, { dy: 16 }).prop('sc_stall_cloth', 86, 21).prop('sc_stall_spice', 110.5, 21).prop('large/lg_well_fountain', 98, 21).prop('large/lg_weigh_crane', 135, 23, { dim: 0.1 })
      .prop('sc_lamp_standard', 49, 23).prop('sc_lamp_standard', 104.5, 23).prop('sc_notice_board', 63, 23).prop('sc_barrels_two', 81, 23).prop('sc_sack_heap', 118, 23).prop('sc_hitching_rail', 122, 23).prop('sc_hand_cart', 114.5, 23).prop('sc_guild_standard', 144, 20)
      .prop('extras/cart_ruts', 96, 23).prop('extras/spilled_grain', 78, 23).prop('extras/fruit_rinds', 91, 23).prop('extras/belltower_lamp', 31, 6);
    K.ent('sign', 80, 23, { text: 'THE CHAINMARKET SQUARE' }).ent('brazier', 51, 23).ent('brazier', 115, 23);
    K.ent('chest', 57, 9, { item: 'gold', id: r.id + ':leads' });
    K.foe('snatcher', 66, 23).foe('watchman', 120, 23).foe('roofrunner', 122, 16);
    K.foe('cestusknight', 105, 23);   // a Cestus Knight of the Oathbound keeps the middle of the market street
    r.scen = { type: 'ambush', title: 'THE CURFEW BELL', text: 'THE BELL HAS RUNG. THE WATCH CLEARS THE SQUARE: CUT THEM DOWN.', waves: [[at('watchman', 72, 23), at('watchman', 118, 23)], [at('redsword', 48, 23), at('redbow', 98, 21), at('redsword', 148, 20)], [at('redsword', 104, 23, { elite: true }), at('watchman', 62, 23), at('redbow', 122, 16)]] };
  },
  // The Weigh House: the market's great scale hangs out of true, and its pans are the way to the tally gallery and the
  // gallery's door, the road east to the Barracks; the counting house's trap under the gallery. A blinker on the floor.
  chainmarket_3(r, K) {
    M(K, 'cm_weigh_sett_rail', 'cm_chain_eye_beams'); K.air(1, 2, 38, 22).solid(6, 20, 10, 22).solid(24, 11, 38, 12); trap(r, 30);
    // the great scale, out of true: the loaded pan low, the empty one high, the beam they hang from; bales to step up by
    K.solid(12, 6, 23, 6).pole(13.4, 2, 6, CHAIN).pole(21.6, 2, 6, CHAIN).pole(12.1, 7, 17, CHAIN).pole(16.1, 7, 17, CHAIN).pole(19.1, 7, 14, CHAIN).pole(23.1, 7, 14, CHAIN).plat(12, 16, 17, 'cmp_chain_bale_scale_pan').plat(19, 23, 14, 'cmp_chain_bale_scale_pan');
    back(K, 'cm_standard_rule_wall', 'par_s_scales');
    K.prop('sc_cloth_bale', 8, 20).prop('sc_weights_stand', 5, 23).prop('sc_sack_heap', 26, 23).prop('sc_f_weights_pair', 13.5, 17).prop('sc_f_weights_pair', 36, 11).prop('sc_barrel', 37, 23).prop('sc_counting_table', 33, 11).prop('sc_herb_basket', 31, 11).prop('extras/dropped_weights', 15, 23).prop('extras/chain_post', 25.5, 23).prop('sc_w_scales_sign', 34, 8).prop('sc_w_weights_rack', 4, 16);
    K.candles(23, 2, 22); K.candles(11, 37);
    K.foe('chainback', 28, 11);
    K.foe('blinker', 20, 23);
  },
  // The Duke's Gate: kept by one lord of the Crown Guard. His colours on the wall, his gate at the west end, the grate down to the wharf. Over the
  // gate, the foot of the hoist well on its own deck, shut off behind a curfew grille that wants the Duke's pass.
  chainmarket_4(r, K) {
    M(K, 'cm_flags_studded', 'cm_cellar_vault_ribs'); K.air(1, 2, 38, 22).solid(1, 11, 14, 12).solid(12, 2, 12, 5); ladder(K, 4, 11); trap(r, 17);
    K.down(15, 11, 12);
    r.bars.push({ kind: 'phobos', look: 'gCurfew', needs: 'ph_curfew', text: 'A CURFEW GRILLE ACROSS THE HOIST DECK. IT WANTS THE CHAIN DUKE\'S PASS.', x0: 12, y0: 6, x1: 12, y1: 10 }); for (let y = 6; y <= 10; y++) r.bm[y * r.w + 12] = 1;
    back(K, 'cm_chain_eyes_stone', 'par_duke_gable');
    K.prop('large/lg_duke_gate', 6, 23, { dim: 0.1 }).prop('sc_guild_standard', 14, 23).prop('sc_chain_rack', 24, 23).prop('extras/iron_cresset', 28, 23).prop('bgobj/cm_gibbet_lite', 34, 23, { dim: 0.2 }).prop('sc_w_guild_sign', 8, 8).prop('sc_w_plaque', 24, 16).hang('sc_c_chain_hook', 28, 2).hang('sc_c_festoon_scrap', 20, 2).hang('sc_c_birdcage', 34, 2);
    K.candles(23, 24, 37);
    K.foe('twinregent', 24, 23);   // one of the Crown Guard stands before the Duke's gate, under his colours
  },
  // The Roofs: the top of the bell tower's gable, open to the night, the crow-steps the way up to the Cinder Quarter's
  // gate. A swordsman of the ward holds the leads.
  chainmarket_5(r, K) {
    K.skin('cm_crowstep_stone', 'cm_setts_stretcher', 'cm_arcade_soffit', 2, 0.26).tone(0.72, STONE, true); r.outdoor = true;
    K.air(1, 0, 13, 22).air(26, 0, 38, 22).air(14, 2, 25, 22);
    // the gable's leads, walked: a pitch up from each door to the ridge under the tower, the gate's stair off the ridge
    K.up(10, 22, 8, 22).solid(18, 14, 25, 22).down(26, 15, 8, 22); ladder(K, 17, 14);
    night(K); K.wall('cm_crowstep_stone', 12, 0, 25, 24, 0.7).wall('cm_drafted_marked', 0, 0, 3, 24).wall('cm_drafted_marked', 36, 0, 39, 24);
    K.prop('sc_w_bell', 23, 11).prop('sc_f_bucket', 6, 23).prop('extras/bird_lime', 4, 23).prop('extras/bird_lime', 24, 14);
    K.ent('chest', 24, 14, { item: 'arms', id: r.id });
    K.foe('redsword', 21, 14);
  },
  // The Arcade: the shuttered shops between the square and the weigh house. The changer's counter, a gallery over it
  // that the square's roofs come in by, and under the gallery the mouth of the hoist well. The first bravo keeps it.
  chainmarket_6(r, K) {
    M(K, 'cm_flags_studded', 'cm_arcade_soffit', 'cm_arcade_pinned'); K.air(1, 2, 38, 22).solid(1, 10, 10, 11).down(11, 10, 13).solid(11, 21, 15, 22); trap(r, 4);   // the counting gallery's stair comes down clear of the shutter shop
    back(K, 'cm_shutter_barred', 'par_arcade_lane');
    K.prop('large/lg_shutter_shop', 31, 23, { dim: 0.15 }).prop('sc_scale_trestle', 13, 21).prop('sc_strongboxes_stacked', 4.5, 10).prop('sc_w_price_board', 9, 17).prop('sc_lamp_post', 35, 23).prop('sc_f_crate_corner', 33, 23).hang('sc_c_awning_fringe', 31, 2).hang('sc_c_lantern', 34, 2).prop('sc_w_hood_lamp', 6, 7);
    K.candles(23, 18); K.candles(10, 9);
    K.ent('chest', 6, 10, { item: 'arms', id: r.id });
    K.foe('bravo', 25, 23);
  },
  // The Tally Cellar: the foot of the counting house. A cart ramp from the Duke's gate up to the loading dock, the font
  // through the dock's door, the strongroom's ladder over it. A watchman with his lantern on the dock.
  chainmarket_7(r, K) {
    M(K, 'cm_straw_trodden', 'cm_cellar_vault_ribs', 'cm_plinth_damp'); K.air(1, 2, 38, 22).up(9, 22, 12, 22).solid(21, 11, 38, 22); ladder(K, 30, 11);
    back(K, 'cm_plinth_damp', 'par_bonded_wall');
    K.prop('sc_barrel_tap', 5, 23).prop('sc_barrels_two', 6.5, 23).prop('sc_f_sack_pair', 35, 11).prop('sc_hand_cart', 27, 11).prop('sc_w_ring_chain', 5, 14).prop('sc_crate_stack', 34, 11).hang('sc_c_cobweb', 4, 2).hang('sc_c_hoist_block', 22, 2).prop('extras/cart_ruts', 14, 20, { dy: 0 });
    K.candles(23, 2); K.candles(11, 22, 37);
    K.foe('watchman', 23, 11);
  },
  // The Strongroom: the Duke's boxes on their rack, the collectors' stair up over it. From the cellar's trap a flight
  // east to the bonded gallery, a flight back west to the rack's iron head and the counting house's hatch; what the
  // Duke keeps closest on the rack's high shelf. The first time in, the locks drop.
  chainmarket_8(r, K) {
    M(K, 'cm_loading_plate', 'cm_chain_eye_beams', 'cm_strongroom_plate'); K.air(1, 2, 38, 22); trap(r, 30);
    K.up(21, 22, 9).solid(30, 14, 38, 15).down(28, 8, 6).solid(13, 8, 27, 9);
    K.pole(13, 10, 23, RAIL).pole(20.6, 10, 23, RAIL).plat(14, 20, 20, 'cmp_strongbox_top').plat(14, 20, 17, 'cmp_strongbox_top'); head(K, 14, 16); lip(K, 16);
    back(K, 'cm_strongroom_plate', 'par_strongroom_wall', 0.7);
    K.prop('sc_padlock_chest', 25, 23).prop('sc_strongbox', 37, 23).prop('sc_chain_heap', 8, 23).prop('sc_w_key_rack', 33.5, 20).prop('sc_f_padlock_key', 10, 23).hang('sc_c_chain_hook', 10.5, 2)
      .prop('sc_strongbox', 15, 20).prop('sc_strongboxes_stacked', 19, 20).prop('sc_strongbox', 19.5, 17).prop('sc_strongboxes_stacked', 36.5, 14).prop('sc_padlock_chest', 23, 8).prop('sc_strongbox', 19, 23);
    K.candles(23, 6, 36); K.candles(14, 37); K.candles(8, 21);
    K.ent('chest', 15, 17, { item: 'gold', id: r.id });
    K.foe('knifeman', 27, 23);
    r.scen = { type: 'vigil', title: 'THE STRONGROOM', text: 'THE LOCKS HAVE DROPPED. OUTLAST THE DUKE\'S COLLECTORS.', time: 1500, pool: ['snatcher', 'knifeman', 'snatcher'], points: [P(4, 23), P(36, 23), P(26, 23), P(35, 14)], max: 3, every: 90 };
  },
  // The Counting House: clerks' desks, the ledger gallery over them. A ward burns on the clerks' candles.
  chainmarket_9(r, K) {
    M(K, 'cm_guild_floorcloth', 'cm_counting_beams'); K.air(1, 2, 38, 22);
    // the ledger gallery: a mezzanine up its library ladder, the head clerk's desk on it, the weigh house's ladder over the desk
    K.solid(24, 14, 38, 15).pole(21.1, 15, 23, RAIL).pole(23.4, 15, 23, RAIL).plat(21, 23, 20, RUNG).plat(21, 23, 17, RUNG).solid(31, 11, 36, 13);
    ladder(K, 30, 11); trap(r, 14);
    back(K, 'cm_pigeonhole_ledger', 'par_counting_windows');
    K.prop('sc_clerk_desk', 5, 23).prop('sc_counting_table', 10, 23).prop('sc_w_pigeonholes', 8, 17).prop('sc_strongbox', 37, 14).prop('sc_clerk_desk', 27, 14).prop('sc_strongboxes_stacked', 32, 23).hang('sc_c_lantern', 10, 2);
    K.candles(23, 3, 8, 20, 28, 36); K.candles(14, 25);
    K.foe('snatcher', 30, 23);
    r.scen = { type: 'snuff', title: 'THE CLERKS\' CANDLES', text: 'A WARD BURNS ON THE CLERKS\' CANDLES. PUT OUT EVERY ONE.', pool: ['snatcher', 'knifeman'], points: [P(4, 23), P(12, 23), P(36, 23)], max: 3, every: 110 };
  },
  // The Belfry: the curfew bell in its frame, the roofs through the west door. The ringers' cradles on their chains are
  // the way to the head of the frame, and what the Duke keeps there. A bravo under them.
  chainmarket_a(r, K) {
    M(K, 'cm_counting_planks', 'cm_hoist_joists', 'cm_crowstep_stone'); K.air(1, 2, 38, 22); trap(r, 30);
    hung(K, 20, 24, 20, 'cmp_chain_cage_floor'); hung(K, 25, 29, 17, 'cmp_chain_cage_floor'); hung(K, 19, 23, 14, 'cmp_chain_cage_floor'); K.plat(8, 16, 13, 'cmp_bell_gallery');
    back(K, 'cm_crowstep_stone', 'par_bell_tower');
    K.prop('large/lg_curfew_bell', 12, 23, { dim: 0.1 }).prop('sc_f_bucket', 4, 23).prop('sc_rope_off', 34, 23).hang('sc_c_beam_pulley', 34, 2).hang('sc_c_hoist_block', 5, 2);
    K.candles(23, 2, 37);
    K.ent('chest', 10, 13, { item: 'gold', id: r.id });
    K.foe('bravo', 17, 23);
  },
  // The Clock Room: the works of the tower clock. He comes up under the clock case's floor; the winders' stair goes up
  // to it and turns back over itself to the going train's deck and the belfry's hatch. The clock's weights hang in the
  // pit east of the stair, each wound to its own height: stepped down onto from the deck, to what fell on the last.
  // A crossbow on the weight box at the far wall, facing the climb.
  chainmarket_b(r, K) {
    M(K, 'cm_loading_plate', 'cm_hoist_joists', 'cm_strongroom_plate'); K.air(1, 2, 38, 22);
    K.solid(1, 16, 15, 17).down(16, 16, 7).up(14, 15, 8).solid(22, 8, 29, 9); K.solid(36, 20, 38, 22);
    K.pole(31.3, 8, 12, CHAIN).pole(33.2, 8, 12, CHAIN).plat(31, 33, 12, 'cmp_chain_weight_platform'); hung(K, 35, 37, 15, 'cmp_chain_weight_platform'); hung(K, 24, 27, 20, 'cmp_chain_weight_platform', 10);
    head(K, 31, 33); lip(K, 31); trap(r, 6);
    back(K, 'cm_oak_panelled', 'par_clock_tower');
    K.prop('sc_w_clock', 5, 10).prop('sc_chain_rack', 3, 16).prop('sc_weights_stand', 10, 16).prop('sc_f_weights_pair', 21, 23).prop('sc_f_weights_pair', 25, 8).prop('extras/dropped_weights', 32, 23).hang('sc_c_beam_pulley', 9, 2).prop('sc_rope_off', 3, 23);
    K.candles(23, 2, 30); K.candles(16, 2, 12); K.candles(8, 28);
    K.ent('chest', 36, 15, { item: 'gold', id: r.id });
    K.foe('redbow', 37, 20);
  },
  // The Ringing Chamber: the ringers' gallery and their boxes. The first roof-runner waits under it.
  chainmarket_c(r, K) {
    M(K, 'cm_straw_trodden', 'cm_hoist_joists'); K.air(1, 2, 38, 22);
    // the ringers' gallery over the chamber, a flight down its open end, the ringers' boxes stepped to the hatch
    K.solid(1, 14, 18, 15).down(19, 14, 9).solid(13, 11, 18, 13).solid(7, 8, 12, 13); head(K, 7, 9); lip(K, 7); trap(r, 30);
    back(K, 'cm_vendor_boards', 'par_s_loft');
    K.prop('sc_rope_off', 6, 23).prop('sc_f_hay_bundle', 24, 23).prop('sc_f_sack_pair', 12, 23).prop('sc_w_bell', 22, 11).hang('sc_c_beam_pulley', 32, 2).hang('sc_c_chain_hook', 24, 2);
    K.candles(23, 3, 26); K.candles(14, 3);
    K.foe('roofrunner', 8, 23);
  },
  // The Bell House: the foot of the tower over the square. The ringers' two galleries, west and east, the ringers' stair
  // from one to the other; the wayring through the west gallery's door, the font through the floor's. Quiet.
  chainmarket_d(r, K) {
    M(K, 'cm_flags_studded', 'cm_counting_beams'); K.air(1, 2, 38, 22).solid(1, 17, 12, 18).solid(13, 20, 16, 22).up(13, 16, 6).solid(19, 11, 38, 12); ladder(K, 30, 11); trap(r, 17);   // the ringers' stair from the west gallery to the east
    back(K, 'cm_oak_panelled', 'par_guild_row');
    K.prop('sc_w_guild_board', 8, 14).prop('sc_water_butt', 5, 23).prop('sc_f_cask', 28, 23).prop('sc_w_lantern', 34, 17).prop('sc_cloth_bale', 14.5, 20).prop('sc_crate_stack', 36, 11).prop('sc_cloth_bale', 31, 23).prop('sc_sack_heap', 27, 11).prop('sc_rope_off', 6, 17).prop('extras/chain_post', 26.5, 23).prop('extras/arcade_pier', 12, 23, { dy: 22 }).hang('sc_c_lantern', 6, 2);
    K.candles(23, 2, 37);
  },
  // The Guild Font: the guildhall's own, over its gable. A trap and a ladder down onto the roofs of the square.
  chainmarket_h(r, K) {
    M(K, 'cm_guild_floorcloth'); K.air(1, 2, 38, 22).solid(1, 2, 38, 10).solid(8, 22, 18, 22); trap(r, 29);
    back(K, 'cm_oak_panelled', 'par_guild_row');
    K.prop('sc_clerk_desk', 24, 23).prop('sc_w_guild_board', 22, 17).prop('sc_w_lantern', 4, 17).prop('sc_guild_standard', 37, 23).prop('sc_w_shutters', 32, 17);
    K.candles(23, 6, 20);
    K.ent('save', 12.5, 22, { id: r.id });
  },
  // The two vaults the hoist well goes down past: each seen from the well through a slit in its wall, each opened only
  // from the counting house side, the upper by one who goes as mist, the lower by one who goes low.
  chainmarket_l(r, K) {
    M(K, 'cm_straw_trodden', 'cm_cellar_vault_ribs', 'cm_plinth_damp'); K.air(1, 2, 38, 22).solid(13, 2, 38, 9); well(r, K);
    K.solid(28, 10, 31, 17); r.bars.push({ kind: 'grate', x0: 29, y0: 18, x1: 29, y1: 22, ...GATES.grate }); for (let y = 18; y <= 22; y++) r.bm[y * r.w + 29] = 1;
    back(K, 'cm_plinth_damp', 'par_bonded_wall');
    K.prop('extras/cobweb_corner', 14, 12).prop('sc_f_crate_corner', 34, 23).prop('sc_strongbox', 22, 23).prop('sc_w_ring_chain', 24, 17);
    K.candles(23, 15);
    prize(r, K, 18, 23);
  },
  chainmarket_k(r, K) {
    M(K, 'cm_loading_plate', 'cm_chain_eye_beams', 'cm_strongroom_plate'); K.air(1, 2, 38, 22).solid(13, 2, 38, 12); well(r, K);
    K.solid(28, 13, 31, 20);
    back(K, 'cm_strongroom_plate', 'par_strongroom_wall', 0.7);
    K.prop('sc_padlock_stand', 23, 23).prop('sc_chain_heap', 35, 23).prop('sc_w_hasp', 20, 17).prop('extras/rust_chain_run', 26, 18);
    K.candles(23, 14);
    K.ent('chest', 1.5, 23, { item: 'gold', id: r.id + ':well' });   // what the hoist dropped, at the foot of the well: the early way down pays (on the floor, the well's stair has its beams)
    prize(r, K, 18, 23);
  },
};
const lowVault = (r, K, y = 9) => { const open = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!open.some((h) => x >= h && x <= h + 5)) K.solid(x, 2, x, y); };
const DRESS = {
  save: (K, r) => { lowVault(r, K, 8); back(M(K, 'cm_straw_trodden', 'cm_cellar_vault_ribs', 'cm_plinth_damp'), 'cm_plinth_damp', 'par_bonded_wall').prop('sc_barrel_tap', 8, 23).prop('sc_w_lantern', 30, 17).prop('sc_mounting_block', 32, 23).prop('sc_f_sack_pair', 5, 23); },
  // the ringers' ring west of the bell house, under a low vault; the roofs' ring in the open belfry stage, tall
  warp: (K, r) => { const g = r.id.endsWith('g'); if (g) lowVault(r, K, 11); back(M(K, g ? 'cm_flags_studded' : 'cm_loading_plate', g ? 'cm_cellar_vault_ribs' : 'cm_hoist_joists'), g ? 'cm_chain_eyes_stone' : 'cm_crowstep_stone', g ? 'par_fog_belfries' : 'par_bell_tower');
    if (g) K.prop('sc_w_bell', 8, 17).prop('sc_rope_off', 32, 23).prop('sc_w_lantern', 28, 17); else K.hang('sc_c_beam_pulley', 10, 2).hang('sc_c_birdcage', 30, 2).prop('sc_f_bucket', 6, 23).prop('extras/bird_lime', 30, 23); },
  relic: (K, r) => { lowVault(r, K, 7); back(M(K, 'cm_guild_floorcloth', 'cm_chain_eye_beams'), 'cm_strongroom_plate', 'par_strongroom_wall', 0.7).prop('extras/chain_post', 8, 23).prop('extras/chain_post', 31, 23).prop('sc_strongboxes_stacked', 4, 23).prop('sc_padlock_chest', 35, 23); },
  secret: (K, r) => { lowVault(r, K, 12); back(M(K, 'cm_counting_planks', 'cm_hoist_joists', 'cm_crowstep_stone'), 'cm_barred_slits', 'par_s_cages').prop('extras/cobweb_corner', 3, 15).prop('sc_w_ring_chain', 20, 17).prop('sc_birdcage_post', 34, 23); },
  vest: (K, r) => (lowVault(r, K, 9), back(M(K, 'cm_setts_stretcher', 'cm_arcade_soffit'), 'cm_chain_eyes_stone', 'par_gated_lane', undefined, K.W, K.H).prop('large/lg_chain_gate', K.W / 2, K.H - 2, { dim: 0.1 }).prop('sc_guild_standard', 10, K.H - 2).prop('sc_kiosk', K.W - 14, K.H - 2)
    .prop('sc_chain_rack', 18, K.H - 2).prop('sc_w_ring_chain', 26, 16).prop('sc_notice_board', K.W - 24, K.H - 2).hang('sc_c_strung_lanterns', 14, 10).hang('sc_c_strung_lanterns', K.W - 14, 10).hang('sc_c_chain_hook', 24, 10).prop('sc_w_guild_sign', 32, 16).prop('sc_lamp_standard', K.W - 6, K.H - 2).prop('sc_barrels_two', 5, K.H - 2)),
  boss: (K) => back(M(K, 'cm_flags_studded', 'cm_chain_eye_beams').platKind('cmp_scaffold_plank'), 'cm_chain_eyes_stone', 'par_strongroom_wall', 0.7, K.W, K.H)
    .prop('extras/chain_post', 5.5, K.H - 2).prop('extras/chain_post', K.W - 5.5, K.H - 2).hang('sc_c_festoon_scrap', 20, 2).hang('sc_c_festoon_scrap', K.W - 20, 2).hang('sc_c_scale_pair', K.W / 2, 2),
};

export function buildChainmarket(r, inside) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  inside(r);   // the Chain Duke lays his own ground; the plan's rooms are only dressed
  if (!DRESS[r.kind]) return;
  const K = kit(r); DRESS[r.kind](K, r);
  // the Duke's decks hang on chains from the roof beams: one at each end of every run of ledge
  if (r.kind === 'boss') for (let y = 3; y < r.h - 2; y++) for (let x = 1; x < r.w - 1; x++) if (r.g[y * r.w + x] === T.PLAT && r.g[y * r.w + x - 1] !== T.PLAT) { let b = x; while (r.g[y * r.w + b + 1] === T.PLAT) b++; K.pole(x + 0.1, 2, y, CHAIN).pole(b + 0.4, 2, y, CHAIN); }
}
