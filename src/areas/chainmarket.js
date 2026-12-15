// The Chainmarket of Phobos, room by room: the market square under its curfew bell, the bell tower climbed through its
// four floors to the roofs and the way to the Cinder Quarter, the arcade and the weigh house east to the Barracks, and
// the counting house under it down to the Chain Duke's gate. Cool limestone, barred shutters, brass scales, chain.
// Rules: docs/LEVEL_DESIGN.md. Art: docs/CHAINMARKET_ART.md. `inside` is the city's own indoor builder (src/phobos.js).
import { TILE } from '../rooms.js';
import { shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';

const RUNG = 'cmp_scaffold_plank', STONE = ['#a8a698', '#74746c', '#4a4c4e', '#2a2c32', '#16171c'];
const RAIL = ['#16171c', '#6a5238', '#a08860', '#6a5238', '#3c3024', '#16171c'], CHAIN = ['#74746c', '#16171c'];
const M = (K, floor = 'cm_counting_planks', ceil = 'cm_counting_beams', fill = 'cm_drafted_marked') => K.skin(fill, floor, ceil, 2, 0.26).fog('#0c0d12').tone(0.72, STONE, true);
const night = (K) => K.par('par_s_castle_crag', 0.06, 96, { dim: 0.1 }).par('par_far_square', 0.16, 56, { ground: '#0c0d12' });
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = 'cmp_hatch_shelf') => { r.pl[x0 + ',' + (r.h - 2)] = kind; };
const hung = (K, x0, x1, y, kind, top = 2) => K.pole(x0 + 0.1, top, y, CHAIN).pole(x1 + 0.4, top, y, CHAIN).plat(x0, x1, y, kind);
const lip = (K, hx) => K.plat(hx, hx + 1, 2, RUNG);
// a wall ladder under a hatch (six wide from hx): two oak stiles from the joists, a plank rung every three rows
function ladder(K, hx, from) {
  K.pole(hx + 0.75, 2, from, RAIL).pole(hx + 4, 2, from, RAIL);
  for (let y = from - 3; y >= 5; y -= 3) K.plat(hx + 1, hx + 3, y, RUNG);
  lip(K, hx);
}
// the head of a way up: a plank on two oak hangers under the hatch, three rows under its lip
const head = (K, x0, x1) => K.pole(x0 + 0.1, 2, 5, RAIL).pole(x1 + 0.4, 2, 5, RAIL).plat(x0, x1, 5, RUNG);
// the back wall of a roofed room: its stone, a far strip along the foot of it, the stone again over the strip's sky
const back = (K, k, strip, dim, W = 40, H = 25) => K.wall(k, 0, 0, W - 1, H - 1, dim).band(strip, 1, W - 2, H - 2, { dim: 0.5 }).wall(k, 0, 0, W - 1, H - 10, dim, 1);
// a stack stepped up from both sides to a top at row 11 (bales, strongboxes, a crow-stepped gable), centred on cx
const stack = (K, cx) => { [[6, 20], [4, 17], [2, 14], [1, 11]].forEach(([w, top]) => K.solid(cx - w, top, cx + w, 22)); return K; };

const ROOM = {
  // The Chainmarket Square: the bell tower's stair at its west end, the stalls, the fountain, the weigh wagon, the
  // arcade walk. The first time he crosses it the curfew bell rings and the watch comes to clear the square.
  chainmarket_2(r, K) {
    K.skin('cm_drafted_marked', 'cm_setts_stretcher', 'cm_arcade_soffit', 2, 0.26).tone(0.72, STONE, true); r.outdoor = true;
    K.air(1, 0, 11, 22).air(12, 2, 30, 22).air(31, 0, 158, 22);
    K.solid(17, 8, 24, 9).down(25, 8, 15).pole(17.3, 10, 23, RAIL).pole(23.5, 10, 23, RAIL); head(K, 18, 20); lip(K, 17);
    K.solid(48, 21, 53, 22).plat(47, 54, 17, 'cmp_stall_roof').solid(62, 21, 67, 22).plat(61, 68, 17, 'cmp_stall_roof');
    K.solid(78, 21, 88, 22).solid(100, 21, 107, 22);
    K.up(124, 22, 3, 22).solid(127, 20, 150, 22).down(151, 20, 3, 22);
    night(K); K.par('par_stall_fringe', 0.45, 20, { dim: 0.42, ground: '#0c0d12' });
    K.wall('cm_crowstep_stone', 12, 0, 30, 24, 0.7).wall('cm_drafted_marked', 0, 0, 5, 24).wall('cm_drafted_marked', 154, 0, 159, 24);
    K.prop('bgobj/cm_moneychanger', 42, 23, { dim: 0.25 }).prop('bgobj/cm_guildhall', 58, 23, { dim: 0.3 }).prop('bgobj/cm_pawnbroker', 94, 23, { dim: 0.25 }).prop('bgobj/cm_weigh_house', 114, 23, { dim: 0.25 }).prop('bgobj/cm_arcade_shops', 138, 20, { dim: 0.2 })
      .prop('sc_stall_cloth', 50, 21).prop('sc_stall_spice', 64, 21).prop('large/lg_well_fountain', 83, 21).prop('sc_hand_cart', 103, 21).prop('large/lg_weigh_crane', 116, 23, { dim: 0.1 })
      .prop('sc_lamp_standard', 44, 23).prop('sc_lamp_standard', 96, 23).prop('sc_notice_board', 72, 23).prop('sc_barrels_two', 58, 23).prop('sc_sack_heap', 110, 23).prop('sc_hitching_rail', 92, 23).prop('sc_crate_stack', 132, 20).prop('sc_guild_standard', 146, 20)
      .prop('extras/cart_ruts', 96, 23).prop('extras/spilled_grain', 70, 23).prop('extras/fruit_rinds', 56, 23);
    K.ent('sign', 74, 23, { text: 'THE CHAINMARKET SQUARE' }).ent('brazier', 45, 23).ent('brazier', 120, 23);
    K.foe('snatcher', 58, 23).foe('watchman', 112, 23);
    r.scen = { type: 'ambush', title: 'THE CURFEW BELL', text: 'THE BELL HAS RUNG. THE WATCH CLEARS THE SQUARE: CUT THEM DOWN.', waves: [[at('watchman', 72, 23), at('watchman', 118, 23)], [at('redsword', 44, 23), at('redbow', 104, 21), at('redsword', 138, 20)], [at('redsword', 94, 23, { elite: true }), at('watchman', 58, 23), at('redbow', 83, 21)]] };
  },
  // The Weigh House: the market's great scale, its pans on their chains. The road east to the Barracks, the counting
  // house under the floor. A blinker has taken the place for his own.
  chainmarket_3(r, K) {
    M(K, 'cm_weigh_sett_rail', 'cm_chain_eye_beams'); K.air(1, 2, 38, 22); hung(K, 6, 11, 19, 'cmp_chain_scale_pan'); hung(K, 28, 33, 17, 'cmp_chain_scale_pan'); trap(r, 17);
    back(K, 'cm_standard_rule_wall', 'par_s_scales');
    K.prop('sc_crane_scale', 20, 23).prop('sc_weights_stand', 14, 23).prop('sc_sack_heap', 36, 23).prop('sc_w_weights_rack', 24, 17).prop('sc_f_weights_pair', 26, 23).prop('sc_barrel', 4, 23).hang('sc_c_scale_pair', 20, 2);
    K.candles(23, 3, 37);
    K.foe('blinker', 30, 23);
  },
  // The Duke's Gate: quiet. His colours on the wall, his gate at the west end, the grate down to the wharf.
  chainmarket_4(r, K) {
    M(K, 'cm_flags_studded', 'cm_cellar_vault_ribs'); K.air(1, 2, 38, 22).solid(26, 21, 31, 22); trap(r, 17);
    back(K, 'cm_chain_eyes_stone', 'par_duke_gable');
    K.prop('large/lg_duke_gate', 6, 23, { dim: 0.1 }).prop('sc_guild_standard', 12, 23).prop('sc_chain_rack', 29, 21).prop('sc_padlock_stand', 34, 23).prop('extras/iron_cresset', 26, 23).hang('sc_c_chain_hook', 28, 2);
    K.candles(23, 24, 37);
  },
  // The Roofs: the top of the bell tower's gable, open to the night, the crow-steps the way up to the Cinder Quarter's
  // gate. A swordsman of the ward holds the leads.
  chainmarket_5(r, K) {
    K.skin('cm_crowstep_stone', 'cm_loading_plate', 'cm_arcade_soffit', 2, 0.26).tone(0.72, STONE, true); r.outdoor = true;
    K.air(1, 0, 13, 22).air(26, 0, 38, 22).air(14, 2, 25, 22); stack(K, 30); hung(K, 20, 25, 8, RUNG); head(K, 18, 20); lip(K, 17);
    night(K); K.wall('cm_crowstep_stone', 14, 0, 25, 24, 0.7).wall('cm_drafted_marked', 0, 0, 3, 24).wall('cm_drafted_marked', 36, 0, 39, 24);
    K.prop('sc_w_bell', 20, 23).prop('sc_f_bucket', 10, 23).prop('extras/bird_lime', 8, 23);
    K.ent('chest', 30, 11, { item: 'arms', id: r.id });
    K.foe('redsword', 10, 23);
  },
  // The Arcade: the shuttered shops between the square and the weigh house, a counter, a strongbox shelf. The first
  // bravo keeps it.
  chainmarket_6(r, K) {
    M(K, 'cm_flags_studded', 'cm_arcade_soffit', 'cm_arcade_pinned'); K.air(1, 2, 38, 22).solid(9, 21, 15, 22).solid(28, 20, 35, 22).solid(30, 17, 33, 22);
    back(K, 'cm_shutter_barred', 'par_arcade_lane');
    K.prop('large/lg_shutter_shop', 20, 23, { dim: 0.15 }).prop('sc_scale_trestle', 12, 21).prop('sc_strongboxes_stacked', 37, 23).prop('sc_w_price_board', 6, 17).prop('sc_lamp_post', 24, 23).prop('sc_f_crate_corner', 26, 23).hang('sc_c_awning_fringe', 12, 2).hang('sc_c_lantern', 22, 2);
    K.candles(23, 4, 18);
    K.ent('chest', 32, 17, { item: 'arms', id: r.id });
    K.foe('bravo', 22, 23);
  },
  // The Tally Cellar: the foot of the counting house, the Duke's gate west, the font east. A watchman with his lantern.
  chainmarket_7(r, K) {
    M(K, 'cm_straw_trodden', 'cm_cellar_vault_ribs', 'cm_plinth_damp'); K.air(1, 2, 38, 22).solid(26, 21, 31, 22); ladder(K, 17, 23);
    back(K, 'cm_plinth_damp', 'par_bonded_wall');
    K.prop('sc_barrel_tap', 6, 23).prop('sc_barrels_two', 10, 23).prop('sc_cloth_bale', 28, 21).prop('sc_sack_heap', 34, 23).prop('sc_w_ring_chain', 12, 17).hang('sc_c_cobweb', 4, 2);
    K.candles(23, 14, 36);
    K.foe('watchman', 30, 21);
  },
  // The Strongroom: the Duke's boxes stacked to the vault. The first time in, the locks drop.
  chainmarket_8(r, K) {
    M(K, 'cm_loading_plate', 'cm_chain_eye_beams', 'cm_strongroom_plate'); K.air(1, 2, 38, 22); stack(K, 10); hung(K, 12, 18, 8, RUNG); head(K, 18, 20); lip(K, 17); trap(r, 17);
    back(K, 'cm_strongroom_plate', 'par_strongroom_wall', 0.7);
    K.prop('sc_padlock_chest', 30, 23).prop('sc_strongbox', 34, 23).prop('sc_chain_heap', 26, 23).prop('sc_w_key_rack', 30, 17).prop('sc_f_padlock_key', 24, 23).hang('sc_c_chain_hook', 30, 2);
    K.candles(23, 22, 37);
    K.ent('chest', 10, 11, { item: 'gold', id: r.id });
    K.foe('knifeman', 32, 23);
    r.scen = { type: 'vigil', title: 'THE STRONGROOM', text: 'THE LOCKS HAVE DROPPED. OUTLAST THE DUKE\'S COLLECTORS.', time: 1500, pool: ['snatcher', 'knifeman', 'snatcher'], points: [P(30, 23), P(36, 23), P(24, 23), P(10, 11)], max: 3, every: 90 };
  },
  // The Counting House: clerks' desks and a stone stair against the wall. A ward burns on the clerks' candles.
  chainmarket_9(r, K) {
    M(K, 'cm_guild_floorcloth', 'cm_counting_beams'); K.air(1, 2, 38, 22).up(24, 22, 12, 22).solid(36, 11, 38, 22);
    hung(K, 21, 32, 8, 'cmp_counting_gallery'); head(K, 18, 20); lip(K, 17); trap(r, 17);
    back(K, 'cm_pigeonhole_ledger', 'par_counting_windows');
    K.prop('sc_clerk_desk', 6, 23).prop('sc_counting_table', 12, 23).prop('sc_w_pigeonholes', 8, 17).prop('sc_strongbox', 37, 11).hang('sc_c_lantern', 10, 2);
    K.candles(23, 3, 9, 15, 23); K.candles(11, 37);
    K.foe('snatcher', 8, 23).foe('snatcher', 14, 23);
    r.scen = { type: 'snuff', title: 'THE CLERKS\' CANDLES', text: 'A WARD BURNS ON THE CLERKS\' CANDLES. PUT OUT EVERY ONE.', pool: ['snatcher', 'knifeman'], points: [P(4, 23), P(12, 23), P(37, 11)], max: 3, every: 110 };
  },
  // The Belfry: the curfew bell in its frame, the roofs through the west door. A roof-runner and a bravo together.
  chainmarket_a(r, K) {
    M(K, 'cm_counting_planks', 'cm_hoist_joists', 'cm_crowstep_stone'); K.air(1, 2, 38, 22).solid(26, 20, 34, 22).solid(24, 22, 25, 22); trap(r, 17);
    back(K, 'cm_crowstep_stone', 'par_bell_tower');
    K.prop('large/lg_curfew_bell', 30, 20).prop('sc_f_bucket', 6, 23).prop('sc_rope_off', 12, 23).hang('sc_c_beam_pulley', 10, 2).hang('sc_c_hoist_block', 22, 2);
    K.candles(23, 3, 37);
    K.ent('chest', 36, 23, { item: 'gold', id: r.id });
    K.foe('roofrunner', 8, 23).foe('bravo', 30, 20);
  },
  // The Clock Room: the works of the tower clock, two timber flights round them. A crossbow and a knife above him.
  chainmarket_b(r, K) {
    M(K, 'cm_counting_planks', 'cm_hoist_joists'); K.air(1, 2, 38, 22);
    K.up(24, 22, 8).solid(32, 15, 38, 16).down(24, 6, 9).solid(14, 6, 23, 7).solid(18, 5, 21, 5); lip(K, 17); trap(r, 17);
    back(K, 'cm_oak_panelled', 'par_clock_tower');
    K.prop('sc_w_clock', 8, 23).prop('sc_chain_rack', 6, 23).prop('sc_f_weights_pair', 12, 23).prop('sc_crate_stack', 36, 15).hang('sc_c_beam_pulley', 8, 2).hang('sc_c_chain_hook', 30, 2);
    K.candles(23, 3, 30);
    K.foe('redbow', 35, 15).foe('knifeman', 8, 23);
  },
  // The Ringing Chamber: the bell ropes and one long flight. The first roof-runner comes down it at him.
  chainmarket_c(r, K) {
    M(K, 'cm_straw_trodden', 'cm_hoist_joists'); K.air(1, 2, 38, 22).up(2, 22, 15).solid(17, 8, 27, 9); head(K, 18, 20); lip(K, 17); trap(r, 17);
    back(K, 'cm_vendor_boards', 'par_s_loft');
    K.prop('sc_rope_off', 30, 23).prop('sc_f_hay_bundle', 34, 23).prop('sc_f_sack_pair', 36, 23).prop('sc_w_bell', 32, 23).hang('sc_c_beam_pulley', 32, 2);
    K.candles(23, 28, 37);
    K.foe('roofrunner', 32, 23);
  },
  // The Bell House: the foot of the tower over the square, the ringers' ladder, a font and a wayring off it. Quiet.
  chainmarket_d(r, K) {
    M(K, 'cm_flags_studded', 'cm_counting_beams'); K.air(1, 2, 38, 22).solid(28, 21, 33, 22); ladder(K, 17, 23); trap(r, 17);
    back(K, 'cm_oak_panelled', 'par_guild_row');
    K.prop('sc_w_guild_board', 8, 23).prop('sc_water_butt', 6, 23).prop('sc_f_cask', 30, 21).prop('sc_w_lantern', 30, 23).prop('sc_mounting_block', 12, 23);
    K.candles(23, 3, 37);
  },
};
const DRESS = {
  save: (K) => back(M(K, 'cm_guild_floorcloth'), 'cm_oak_panelled', 'par_guild_row'),
  warp: (K) => back(M(K, 'cm_flags_studded', 'cm_cellar_vault_ribs'), 'cm_chain_eyes_stone', 'par_fog_belfries'),
  relic: (K) => back(M(K, 'cm_guild_floorcloth', 'cm_chain_eye_beams'), 'cm_strongroom_plate', 'par_strongroom_wall', 0.7).prop('extras/chain_post', 8, 23).prop('extras/chain_post', 31, 23),
  secret: (K) => back(M(K, 'cm_straw_trodden', 'cm_cellar_vault_ribs', 'cm_plinth_damp'), 'cm_plinth_damp', 'par_bonded_wall').prop('extras/cobweb_corner', 3, 6).prop('sc_f_crate_corner', 30, 23),
  vest: (K) => back(M(K, 'cm_setts_stretcher', 'cm_arcade_soffit'), 'cm_chain_eyes_stone', 'par_gated_lane', undefined, K.W, K.H),
  boss: (K) => back(M(K, 'cm_flags_studded', 'cm_chain_eye_beams').platKind('cmp_scaffold_plank'), 'cm_chain_eyes_stone', 'par_strongroom_wall', 0.7, K.W, K.H)
    .prop('extras/chain_post', 5, K.H - 2).prop('extras/chain_post', K.W - 5, K.H - 2),
};

export function buildChainmarket(r, inside) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  inside(r);   // the Chain Duke lays his own ground; the plan's rooms are only dressed
  if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}
