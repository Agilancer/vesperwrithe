// The Rookeries of Phobos, laid out whole by hand (its plan too: `layRookeries`). The slum built against the city wall
// under the Barbican's postern: he comes out on its roofs. The Washing Galleries (the hub), the Well Court under them
// (a light-well four storeys deep), the Rope Walks over the roofs east and Mud Lane under them, the Dovecote Tower that
// joins roofs, lane and the Roof King's ridge, the Pigeon Lofts stepping down to the Low Road Gate and the wharf.
// Silvered boards, lime-wash and lath, tarpaper, rope. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Art:
// docs/ROOKERIES_ART.md. `inside` is the city's own indoor builder (src/phobos.js).
import { TILE } from '../rooms.js';
import { shellOf, cutLinks, GATES } from '../castle.js';
import { kit } from '../areakit.js';

const RUNG = 'rkp_scaffold_plank', WOOD = ['#a89a84', '#7a6c5c', '#52483e', '#342c28', '#1c1816'];
const RAIL = ['#1c1816', '#52483e', '#8a7a64', '#52483e', '#342c28', '#1c1816'], ROPE = ['#342c28', '#a89a84', '#342c28'];
const R = (K, floor = 'rk_worn_boards', ceil = 'rk_ceil_rafters', fill = 'rk_board_batten') => K.skin(fill, floor, ceil, 2, 0.26).fog('#0d0c10').tone(0.7, WOOD, true);
const roofs = (r, K, floor = 'rk_felt_roof', fill = 'rk_weatherboard') => { K.skin(fill, floor, 'rk_ceil_soffit', 2, 0.26).tone(0.7, WOOD, true); r.outdoor = true; return K; };
const night = (K, mid = 'par_sil_skyline', near = 'par_sil_shacks') => K.par(mid, 0.16, 56, { ground: '#0d0c10' }).par(near, 0.45, 20, { dim: 0.42, ground: '#0d0c10' });
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = 'rkp_hoist_board', y = r.h - 2) => { r.pl[x0 + ',' + y] = kind; };
const hung = (K, x0, x1, y, kind, top = 2) => K.pole(x0 + 0.1, top, y, ROPE).pole(x1 + 0.4, top, y, ROPE).plat(x0, x1, y, kind);
const lip = (K, hx) => K.plat(hx, hx + 1, 2, RUNG);
// a wall ladder under a hatch (six wide from hx): two poles, a rung every three rows up from `from`
function ladder(K, hx, from, top = 2) { K.pole(hx + 0.75, top, from, RAIL).pole(hx + 3.4, top, from, RAIL); for (let y = from - 3; y >= top + 3; y -= 3) K.plat(hx + 1, hx + 3, y, RUNG); if (top === 2) lip(K, hx + 1); }
const back = (K, k, strip, dim, W = 40, H = 25, foot = H - 2) => K.wall(k, 0, 0, W - 1, H - 1, dim).band(strip, 1, W - 2, foot, { dim: 0.5 }).wall(k, 0, 0, W - 1, foot - 8, dim, 1);
const prize = (r, K, x, y) => (r.prize === 'arms' ? K.ent('chest', x, y, { item: 'arms', id: r.id }) : K.ent('vessel', x - 0.5, y, { what: r.prize, id: r.id }));

// The plan (src/phobos.js calls it in place of growing the district). The gatehouse from the Barbican (rookeries_1),
// the hub (rookeries_2) and the room the wharf's gate opens off (rookeries_3) are already set down; the rest is here.
// Map cells: x -34..-24, y 5..8. Rooms are made in this order, so their names do not move.
export function layRookeries({ A, room, join }) {
  const court = room(-34, 6, 2, 2), rope = room(-32, 6, 4, 1), lane = room(-32, 7, 4, 1), tower = room(-28, 5, 1, 3), lofts = room(-27, 6, 3, 1);   // 4 5 6 7 8
  const arena = room(-27, 5, 2, 1, 'boss'), relic = room(-25, 5, 1, 1, 'relic', { side: 'W', gives: A.gives });                                    // 9 a
  const save2 = room(-29, 5, 1, 1, 'save', { side: 'E' }), warp1 = room(-34, 8, 1, 1, 'warp'), save1 = room(-31, 8, 1, 1, 'save'), warp2 = room(-27, 7, 1, 1, 'warp', { side: 'W' });   // b c d e
  const s1 = room(-26, 7, 1, 1, 'secret', { gate: 'slide', prize: 'life' }), s2 = room(-24, 5, 1, 1, 'secret', { gate: 'high', prize: 'mana' }), s3 = room(-25, 7, 1, 1, 'secret', { gate: 'grate', prize: 'arms' });   // f g h
  Object.assign(A, { arena, relic, approach: tower, warp: warp1 });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o), hub = { id: 'rookeries_2' }, stub = { id: 'rookeries_3' };
  J(hub, -33, 5, court, -33, 6, { hx: 20 }); J(hub, -32, 5, rope, -32, 6, { hx: 8 });
  J(court, -33, 6, rope, -32, 6, { fa: 14, fb: 23 }); J(court, -33, 7, lane, -32, 7); J(court, -34, 7, warp1, -34, 8, { hx: 10 });
  J(rope, -31, 6, lane, -31, 7, { hx: 1 }); J(lane, -31, 7, save1, -31, 8, { hx: 14 });
  J(rope, -29, 6, tower, -28, 6, { fa: 12, fb: 12 }); J(lane, -29, 7, tower, -28, 7);
  J(save2, -29, 5, tower, -28, 5, { fb: 22 }); J(tower, -28, 5, arena, -27, 5, { fa: 22 }); J(tower, -28, 6, lofts, -27, 6, { fa: 12, fb: 12 }); J(tower, -28, 7, warp2, -27, 7);
  J(arena, -26, 5, relic, -25, 5); J(relic, -25, 5, lofts, -25, 6, { hx: 6, drop: true });   // the short way on from the Roof King: down into the lofts by the Low Road Gate
  J(lofts, -26, 6, s1, -26, 7, { hx: 17 }); J(lofts, -25, 6, s3, -25, 7, { hx: 20 }); J(lofts, -25, 6, stub, -24, 6);
  J(stub, -24, 6, s2, -24, 5, { hx: 17, apartA: true });
}

const ROOM = {
  // The Washing Galleries: the hub. He comes out of the postern onto the slum's roofs. West, a tenement's two galleries
  // and their outside stairs, a chest at the far end of the upper. Two traps in the roof: the stairwell of the Well
  // Court, and the rope ladder down onto the Rope Walks.
  rookeries_2(r, K) {
    roofs(r, K); K.air(1, 0, 118, 22);
    K.solid(8, 17, 28, 17).down(29, 17, 6).solid(8, 11, 22, 11).down(23, 11, 6); trap(r, 60, 'rkp_cistern_lid'); trap(r, 88);
    night(K, 'par_sil_skyline', 'par_sil_washing');
    K.wall('rk_limewash_lath', 6, 3, 30, 24, 0.6).wall('rk_board_batten', 0, 0, 5, 24).wall('rk_board_batten', 114, 0, 119, 24);
    K.prop('extras/ex_timber_post', 8.5, 23).prop('extras/ex_timber_post', 18, 23).prop('extras/ex_timber_post', 28, 23).prop('extras/ex_timber_post', 8.5, 17).prop('extras/ex_timber_post', 22, 17)
      .prop('extras/ex_door_frame_batten', 14, 23, { dim: 0.2 }).prop('extras/ex_door_frame_limewash', 13, 17, { dim: 0.2 }).prop('extras/ex_door_frame_timber', 17, 11, { dim: 0.2 }).prop('sc_w_shutter_open', 22, 20).prop('sc_w_window_rush', 20, 14).prop('sc_w_window_rag', 11, 8).prop('sc_w_washing_hook', 25, 13).prop('extras/ex_eave_board', 10, 4).prop('extras/ex_eave_board', 20, 4)
      .prop('large/lg_laundry_yard', 46, 23, { dim: 0.1 }).prop('sc_f_drying_frame', 72, 23).prop('bgobj/rk_roof_shack_pair', 80, 23, { dim: 0.3 }).prop('large/lg_roof_cistern', 104, 23).prop('bgobj/rk_chimney_cluster', 110, 23, { dim: 0.3 })
      .prop('sc_f_chimney_pots', 56, 23).prop('sc_f_rain_butt', 36, 23).prop('sc_f_washboard_tub', 40, 23).prop('extras/ex_rooftop_lamp', 68, 23).prop('extras/ex_rooftop_lamp', 96, 23).prop('sc_f_pigeon_crate', 100, 23).prop('sc_f_tin_sheets', 84, 23).prop('extras/ex_feather_scatter', 92, 23).prop('extras/ex_wet_footprints', 50, 23);
    K.ent('sign', 76, 23, { text: 'THE WASHING GALLERIES' });
    K.ent('chest', 10, 11, { item: 'gold', id: r.id });
    K.foe('snatcher', 46, 23).foe('roofrunner', 16, 17);
  },
  // The Low Road Gate: the east end of the Rookeries, the wharf's gate beyond. A chimney of a shaft goes up out of
  // sight over the middle of it, with nothing to climb it by. A lantern watchman.
  rookeries_3(r, K) {
    R(K, 'rk_plank_mud_lane', 'rk_ceil_soffit', 'rk_rubble_sill'); K.air(1, 2, 38, 22).solid(1, 2, 14, 9).solid(25, 2, 38, 9);
    back(K, 'rk_nogging', 'par_alley_mouth');
    K.wall('rk_brick_breast', 15, 0, 24, 12, 0.75, 1);
    K.prop('sc_f_barrel_pair', 5, 23).prop('sc_w_lamp_bracket', 12, 17).prop('sc_w_sign_key', 28, 17).prop('sc_f_hand_cart', 33, 23).prop('extras/ex_rush_scar', 19, 6).prop('sc_w_rope_loop', 20, 11);
    K.candles(23, 3, 37);
    K.ent('sign', 28, 23, { text: 'THE LOW ROAD GATE. LOCKED FROM THE ROOFS: THE ROOF KING KEEPS ITS KEY.' });
    K.foe('watchman', 18, 23);
  },
  // The Well Court: a light-well four storeys deep between two tenements. West, two galleries on their outside stairs and
  // a garret over them; a rope bridge across the well to the east block; the east block's stairs up to the top gallery,
  // the rope walk's door on it and the ladder back to the roofs. The well at the bottom, and the first bruiser.
  rookeries_4(r, K) {
    roofs(r, K, 'rk_plank_mud_lane', 'rk_limewash_lath'); K.air(1, 0, 78, 47);
    K.solid(1, 40, 24, 40).down(25, 40, 8).up(1, 39, 8).solid(9, 32, 31, 32);                                  // the west block: two galleries, a stair at each end
    K.pole(15.75, 23, 32, RAIL).pole(18.4, 23, 32, RAIL).plat(16, 18, 29, RUNG).plat(16, 18, 26, RUNG).solid(1, 23, 15, 23);   // the garret over them, up its ladder
    K.plat(32, 49, 32, 'rkp_rope_bridge');
    K.solid(50, 32, 78, 32).down(64, 22, 10).solid(51, 22, 63, 22).up(51, 21, 8).solid(59, 14, 78, 14); ladder(K, 60, 14);   // the east block: three galleries, two flights
    K.solid(36, 46, 45, 47); trap(r, 10, 'rkp_cistern_lid');
    night(K, 'par_sil_cisterns', 'par_sil_washing');
    K.wall('rk_limewash_lath', 0, 4, 31, 49, 0.72).wall('rk_board_batten', 50, 4, 79, 49, 0.66);
    K.prop('large/lg_pump_court', 40.5, 46, { dim: 0.05 }).prop('sc_f_rain_butt', 30, 48).prop('sc_f_plank_trough', 48, 48).prop('sc_f_rubbish_heap', 70, 48).prop('sc_f_cat_barrel', 20, 48)
      .prop('extras/ex_timber_post', 2, 48).prop('extras/ex_timber_post', 12, 48).prop('extras/ex_timber_post', 24, 48).prop('extras/ex_timber_post', 10, 40).prop('extras/ex_timber_post', 20, 40).prop('extras/ex_timber_post', 30.5, 40)
      .prop('extras/ex_timber_post', 51, 48, { dy: 0 }).prop('extras/ex_timber_post', 64, 48).prop('extras/ex_timber_post', 77, 48).prop('extras/ex_timber_post', 51, 41, { dy: 0 }).prop('extras/ex_timber_post', 77, 41).prop('extras/ex_timber_post', 52, 32).prop('extras/ex_timber_post', 77, 32).prop('extras/ex_timber_post', 60, 22).prop('extras/ex_timber_post', 77, 22)
      .prop('extras/ex_door_frame_batten', 6, 48, { dim: 0.2 }).prop('extras/ex_door_frame_limewash', 14, 40, { dim: 0.2 }).prop('extras/ex_door_frame_timber', 22, 32, { dim: 0.2 }).prop('extras/ex_door_frame_batten', 6, 23, { dim: 0.2 }).prop('extras/ex_door_frame_corbel', 70, 32, { dim: 0.2 }).prop('extras/ex_door_frame_batten', 56, 22, { dim: 0.2 }).prop('extras/ex_door_frame_limewash', 66, 48, { dim: 0.2 })
      .prop('sc_w_shutter_open', 6, 36).prop('sc_w_window_rush', 26, 28).prop('sc_w_window_rag', 10, 28).prop('sc_w_shutter_lit_slit', 72, 27).prop('sc_w_window_rush', 60, 28).prop('sc_w_pigeon_coop', 72, 9).prop('sc_w_washing_hook', 29, 36).prop('sc_w_washing_hook', 53, 27).prop('sc_w_downpipe', 31, 44).prop('sc_w_tin_bath', 58, 44)
      .prop('sc_f_stool', 12, 40).prop('sc_f_pots_ledge', 20, 32).prop('sc_f_herb_tub', 74, 32).prop('sc_f_cradle', 4, 23).prop('sc_f_tub_stool', 70, 14).prop('extras/ex_bridge_anchor_post', 31.5, 32).prop('extras/ex_bridge_anchor_post', 50, 32).prop('extras/ex_lantern_on_post', 34, 48);
    K.candles(48, 28, 54); K.candles(32, 28);
    K.ent('chest', 4, 23, { item: 'gold', id: r.id });
    K.foe('bruiser', 60, 48);
  },
  // The Rope Walks: over the roofs east, three roofs and two rope bridges, rising to the Dovecote Tower's door. A yard
  // under each bridge: in the first the trap down into Mud Lane, in the second what someone dropped. The Roof King's
  // men hold it: the first time across they come over every ridge.
  rookeries_5(r, K) {
    roofs(r, K); K.air(1, 0, 158, 22);
    K.pole(8.75, 0, 23, ROPE).pole(11.4, 0, 23, ROPE); for (let y = 20; y >= 5; y -= 3) K.plat(9, 11, y, 'rkp_rope_ladder_step'); lip(K, 9);
    K.up(15, 22, 3, 22).solid(18, 20, 34, 22).plat(35, 47, 20, 'rkp_rope_bridge').up(48, 19, 3, 22).solid(51, 17, 66, 22);
    K.plat(67, 80, 17, 'rkp_rope_bridge_net').solid(77, 20, 80, 22).solid(81, 17, 96, 22).up(97, 16, 5, 22).solid(102, 12, 158, 22); trap(r, 41, 'rkp_cistern_lid');
    night(K, 'par_sil_ropebridges', 'par_sil_lofts');
    K.wall('rk_board_batten', 0, 0, 5, 24).wall('rk_board_batten', 154, 0, 159, 24);
    K.prop('bgobj/rk_roof_shack', 26, 20, { dim: 0.3 }).prop('bgobj/rk_loft_front', 59, 17, { dim: 0.25 }).prop('large/lg_pigeon_loft', 62, 17, { dim: 0.1 }).prop('bgobj/rk_stair_house', 88, 17, { dim: 0.3 }).prop('bgobj/rk_dovecote_tower', 150, 12, { dim: 0.2 }).prop('bgobj/rk_water_tower', 120, 12, { dim: 0.3 }).prop('large/lg_chimney_crowd', 136, 12, { dim: 0.1 })
      .prop('extras/ex_bridge_anchor_post', 34.5, 20).prop('extras/ex_bridge_anchor_post', 48, 20).prop('extras/ex_bridge_anchor_post', 66.5, 17).prop('extras/ex_bridge_anchor_post', 81, 17).prop('sc_f_chimney_pots', 20, 20).prop('sc_f_pigeon_crate', 54, 17).prop('sc_f_tar_pot', 92, 17).prop('sc_f_shingle_bundle', 110, 12).prop('sc_f_tin_sheets', 144, 12)
      .prop('extras/ex_rooftop_lamp', 30, 20).prop('extras/ex_rooftop_lamp', 106, 12).prop('sc_f_rag_basket', 4, 23).prop('sc_f_crate_stack', 78.5, 20).prop('extras/ex_feather_scatter', 60, 17).prop('sc_f_rubbish_heap', 72, 23).prop('extras/ex_moss_shingle', 124, 12);
    K.ent('chest', 70, 23, { item: 'arms', id: r.id });
    K.foe('bravo', 27, 20).foe('roofrunner', 58, 17).foe('knifeman', 130, 12);
    r.scen = { type: 'ambush', title: 'THE ROOF KING\'S TOLL', text: 'THEY HAVE CUT THE WAYS BEHIND. PAY THE ROOF KING\'S MEN IN STEEL.', waves: [[at('snatcher', 26, 20), at('roofrunner', 58, 17)], [at('knifeman', 88, 17), at('bravo', 120, 12), at('snatcher', 58, 17)], [at('bruiser', 112, 12, { elite: true }), at('roofrunner', 26, 20)]] };
  },
  // Mud Lane: the street under the roofs. A stair tower's two flights up to the rope walks' yard, a cellar flap by it,
  // stoops, a lean-to, the barrow market. A ward burns on the lane's rush lights.
  rookeries_6(r, K) {
    roofs(r, K, 'rk_lane_mud', 'rk_rubble_sill'); K.air(1, 2, 158, 22);
    K.up(40, 22, 7).solid(47, 16, 53, 16).down(40, 8, 8).solid(33, 8, 39, 8); K.pole(41.1, 2, 5, RAIL).pole(43.4, 2, 5, RAIL).plat(41, 43, 5, RUNG); lip(K, 42); trap(r, 54, 'rkp_cistern_lid');
    K.solid(10, 22, 14, 22).solid(70, 22, 75, 22).plat(84, 90, 19, 'rkp_lean_to_roof').solid(104, 21, 107, 22).solid(128, 22, 133, 22).plat(140, 146, 19, 'rkp_stoop_roof');
    K.wall('rk_weatherboard', 0, 0, 159, 24, 0.66).band('par_lane_fronts', 1, 158, 23, { dim: 0.45 }).wall('rk_scaffold_wall', 31, 2, 55, 24, 0.7, 1);
    K.prop('large/lg_barrow_market', 22, 23, { dim: 0.1 }).prop('bgobj/rk_tenement_stoop', 68, 23, { dim: 0.3 }).prop('bgobj/rk_lean_scullery', 92, 23, { dim: 0.3 }).prop('bgobj/rk_shuttered_front', 118, 23, { dim: 0.3 }).prop('bgobj/rk_hatch_front', 142, 23, { dim: 0.3 }).prop('large/lg_cooking_yard', 114, 23)
      .prop('extras/ex_timber_post', 47.5, 23).prop('extras/ex_timber_post', 53, 23).prop('extras/ex_timber_post', 33.5, 23, { dy: 0 }).prop('extras/ex_timber_post', 33.5, 16).prop('extras/ex_timber_post', 39, 16)
      .prop('sc_f_rag_barrow', 62, 23).prop('sc_f_standpipe_pail', 80, 23).prop('sc_f_bench', 98, 23).prop('sc_f_firewood', 124, 23).prop('sc_f_rain_butt', 150, 23).prop('sc_f_chamber_bucket', 6, 23).prop('extras/ex_plank_puddle', 58, 23).prop('extras/ex_gutter_mud_run', 96, 23).prop('extras/ex_chalk_hopscotch', 136, 23).prop('extras/ex_mud_wall_foot', 28, 23)
      .prop('extras/ex_lamp_post', 66, 23).prop('extras/ex_lamp_post', 110, 23).prop('extras/ex_lamp_post', 152, 23);
    K.candles(23, 6, 26, 64, 94, 122, 154); K.candles(16, 51);
    K.foe('watchman', 82, 23).foe('bravo', 116, 23).foe('snatcher', 138, 23);
    r.scen = { type: 'snuff', title: 'THE RUSH LIGHTS', text: 'A WARD BURNS ON THE LANE\'S RUSH LIGHTS. PUT OUT EVERY ONE.', pool: ['snatcher', 'knifeman'], points: [P(18, 23), P(90, 23), P(144, 23)], max: 3, every: 110 };
  },
  // The Dovecote Tower: six lofts one over another, a hatch and a short ladder through each floor, now at one side and
  // now the other. Doors at the lane, at the roofs, and at the Roof King's ridge. In the lantern over the top loft, a
  // perch nothing here reaches.
  rookeries_7(r, K) {
    R(K, 'rk_earth_straw', 'rk_ceil_truss', 'rk_limewash_lath'); K.air(1, 2, 38, 72);
    const FLOORS = [[61, 26], [49, 8], [37, 26], [28, 8], [22, 26]]; let below = 73;
    for (const [F, x0] of FLOORS) { K.solid(1, F, 38, F).air(x0, F, x0 + 5, F).plat(x0, x0 + 5, F, 'rkp_loft_landing'); K.pole(x0 + 0.75, F, below, RAIL).pole(x0 + 3.4, F, below, RAIL); for (let y = below - 3; y > F; y -= 3) K.plat(x0 + 1, x0 + 3, y, RUNG); below = F; }
    K.plat(15, 24, 9, 'rkp_loft_landing').pole(15.2, 2, 9, ROPE).pole(24.3, 2, 9, ROPE);
    K.wall('rk_limewash_lath', 0, 0, 39, 74, 0.64).wall('rk_lattice_render', 1, 2, 38, 21, 0.7, 1);
    for (const [y, xs] of [[73, [14, 30]], [61, [10, 20]], [49, [20, 32]], [37, [10, 20]], [28, [22, 32]], [22, [10, 18]]]) for (const x of xs) K.prop('sc_w_pigeon_coop', x, y - 3);
    K.prop('sc_f_pigeon_crate', 20, 73).prop('sc_x_straw_heap', 34, 73).prop('sc_f_ladder_lean', 4, 73).prop('sc_f_straw_pallet', 14, 61).prop('sc_f_pigeon_crate', 34, 49).prop('sc_x_straw_heap', 16, 37).prop('sc_f_sack_bundle', 34, 28).prop('sc_f_pigeon_crate', 14, 22).prop('extras/ex_feather_scatter', 22, 73).prop('extras/ex_feather_scatter', 20, 37).prop('extras/ex_bird_lime', 30, 22);
    K.candles(73, 6, 34); K.candles(37, 5, 34); K.candles(22, 5, 34);
    K.ent('chest', 20, 9, { item: 'arms', id: r.id, far: true });
    K.foe('snatcher', 18, 49).foe('knifeman', 20, 28);
  },
  // The Pigeon Lofts: the roofs stepping down east from the tower's door to the Low Road Gate. Two yards between them,
  // a cellar flap in each. The Roof King's birds come when the first loft is crossed.
  rookeries_8(r, K) {
    roofs(r, K, 'rk_shingle_walk'); K.air(1, 0, 118, 22);
    K.solid(1, 12, 30, 22).down(31, 12, 5, 22).solid(36, 17, 50, 22).solid(51, 20, 53, 22).solid(64, 20, 95, 22); trap(r, 57, 'rkp_cistern_lid'); trap(r, 100, 'rkp_cistern_lid');
    night(K, 'par_sil_lofts', 'par_sil_walkways');
    K.wall('rk_board_batten', 0, 0, 5, 24).wall('rk_board_batten', 114, 0, 119, 24);
    K.prop('large/lg_pigeon_loft', 14, 12, { dim: 0.1 }).prop('bgobj/rk_loft_front', 24, 12, { dim: 0.3 }).prop('bgobj/rk_coop_yard', 43, 17, { dim: 0.25 }).prop('bgobj/rk_roof_shack', 80, 20, { dim: 0.3 }).prop('bgobj/rk_privy_gantry', 110, 23, { dim: 0.3 })
      .prop('sc_f_pigeon_crate', 8, 12).prop('sc_f_pigeon_crate', 40, 17).prop('sc_f_chimney_pots', 68, 20).prop('sc_f_tar_pot', 90, 20).prop('extras/ex_rooftop_lamp', 28, 12).prop('extras/ex_rooftop_lamp', 94, 20).prop('sc_f_crate_stack', 52, 20).prop('sc_f_rain_butt', 112, 23).prop('extras/ex_feather_scatter', 20, 12).prop('extras/ex_feather_scatter', 72, 20).prop('extras/ex_bird_lime', 46, 17);
    K.foe('roofrunner', 22, 12).foe('knifeman', 44, 17).foe('bravo', 74, 20);
    r.scen = { type: 'vigil', title: 'THE ROOF KING\'S BIRDS', text: 'HIS BIRDS HAVE THE ROOFS. OUTLAST THEM.', time: 1500, pool: ['roofrunner', 'snatcher', 'roofrunner'], points: [P(20, 12), P(44, 17), P(80, 20)], max: 3, every: 90 };
  },
  // The Court Cellar: under the well court's cistern lid, a wayring the tenements keep quiet about.
  rookeries_c(r, K) {
    R(K, 'rk_earth_straw', 'rk_ceil_hooks', 'rk_rubble_sill'); K.air(1, 2, 38, 13); ladder(K, 10, 14);
    back(K, 'rk_damp_boards', 'par_drain_puddles', 0.6, 40, 25, 14);
    K.prop('sc_f_barrel_pair', 34, 14).prop('sc_f_sack_bundle', 4, 14).hang('sc_c_onion_strings', 20, 2).prop('extras/ex_cobweb_corner', 37, 4);
    K.ent('warp', 26.5, 14, { id: r.id });
  },
  // The Lane Cellar: under Mud Lane's flap, a font among the firewood.
  rookeries_d(r, K) {
    R(K, 'rk_worn_boards', 'rk_ceil_lath', 'rk_brick_breast'); K.air(1, 2, 38, 13); ladder(K, 14, 14);
    back(K, 'rk_nogging', 'par_shutter_wall', 0.6, 40, 25, 14);
    K.prop('sc_f_firewood', 6, 14).prop('sc_f_table_candle', 34, 14).prop('sc_f_stool', 31, 14).hang('sc_c_lamp_chain', 22, 2).prop('sc_f_straw_pallet', 9, 14);
    K.candles(14, 22, 37);
    K.ent('save', 27.5, 14, { id: r.id });
  },
  // Three hides. Under the first yard of the lofts, behind a gap only the Low Road goes through; under the second,
  // behind a grate; and over the Low Road Gate, up a shaft with nothing to climb.
  rookeries_f(r, K) {
    R(K, 'rk_earth_straw', 'rk_ceil_hooks', 'rk_rubble_sill'); K.air(1, 2, 38, 13).solid(26, 2, 29, 11); ladder(K, 17, 14);
    back(K, 'rk_damp_boards', 'par_rubble_shanties', 0.6, 40, 25, 14);
    K.prop('sc_f_rag_basket', 6, 14).prop('extras/ex_cobweb_corner', 2, 4).prop('sc_x_rag_pile', 12, 14).prop('extras/ex_lath_hole', 27.5, 9);
    K.candles(14, 36);
    prize(r, K, 34, 14);
  },
  rookeries_g(r, K) {
    R(K, 'rk_worn_boards', 'rk_ceil_truss', 'rk_tar_lap'); K.air(1, 2, 38, 22).solid(1, 2, 38, 11); trap(r, 17, 'rkp_loft_landing');
    back(K, 'rk_tar_lap', 'par_sil_ropetangle', 0.6);
    K.prop('sc_f_straw_pallet', 8, 23).prop('sc_f_table_candle', 34, 23).prop('sc_w_garret_hatch', 20, 18).prop('extras/ex_cobweb_corner', 37, 13);
    K.candles(23, 26);
    prize(r, K, 30, 23);
  },
  rookeries_h(r, K) {
    R(K, 'rk_earth_straw', 'rk_ceil_lath', 'rk_brick_breast'); K.air(1, 2, 38, 13).solid(10, 2, 13, 8); ladder(K, 20, 14);
    r.bars.push({ kind: 'grate', x0: 11, y0: 9, x1: 11, y1: 13, ...GATES.grate }); for (let y = 9; y <= 13; y++) r.bm[y * r.w + 11] = 1;
    back(K, 'rk_nogging', 'par_drain_puddles', 0.6, 40, 25, 14);
    K.prop('sc_f_barrel_pair', 34, 14).prop('sc_x_rope_coil', 28, 14).prop('extras/ex_cobweb_corner', 37, 4);
    K.candles(14, 16);
    prize(r, K, 5, 14);
  },
};
const lowVault = (r, K, y = 9) => { const open = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!open.some((h) => x >= h && x <= h + 5)) K.solid(x, 2, x, y); };
const DRESS = {
  save: (K, r) => { lowVault(r, K, 9); back(R(K, 'rk_worn_boards', 'rk_ceil_rafters'), 'rk_limewash_lath', 'par_limewash', 0.6).prop('sc_f_bench', 8, 23).prop('sc_f_table_candle', 30, 23).prop('sc_w_herb_bundle', 12, 17).hang('sc_c_lamp_chain', 24, 10); },
  warp: (K, r) => { lowVault(r, K, 8); back(R(K, 'rk_earth_straw', 'rk_ceil_truss', 'rk_limewash_lath'), 'rk_lattice_render', 'par_stair_flank', 0.6).prop('sc_f_pigeon_crate', 6, 23).prop('sc_x_straw_heap', 33, 23).prop('sc_w_pigeon_coop', 10, 17); },
  relic: (K, r) => { lowVault(r, K, 8); back(R(K, 'rk_rag_rug', 'rk_ceil_hooks', 'rk_tar_lap'), 'rk_tar_lap', 'par_sil_ropetangle', 0.6).prop('sc_f_cat_barrel', 5, 23).prop('sc_w_sign_key', 20, 14).prop('sc_f_sack_bundle', 34, 23).hang('sc_c_rafter_net', 12, 9); },
  vest: (K, r) => (lowVault(r, K, 9), back(R(K, 'rk_plank_mud_lane', 'rk_ceil_soffit', 'rk_rubble_sill'), 'rk_nogging', 'par_alley_mouth', undefined, K.W, K.H).prop('extras/ex_lamp_post', 12, K.H - 2).prop('extras/ex_lamp_post', K.W - 12, K.H - 2)
    .prop('sc_f_barrel_pair', 18, K.H - 2).prop('sc_w_notice_board', K.W - 22, 17).prop('sc_f_rubbish_heap', K.W - 30, K.H - 2).hang('sc_c_lamp_chain', 28, 10)),
  boss: (K) => back(roofsIn(K).platKind('rkp_shingle_ridge'), 'rk_tar_lap', 'par_sil_skyline', 0.7, K.W, K.H)
    .prop('extras/ex_chimney_stack_foot', 5, K.H - 2).prop('extras/ex_chimney_stack_foot', K.W - 5, K.H - 2).prop('sc_f_chimney_pots', 20, K.H - 2).prop('sc_f_chimney_pots', K.W - 20, K.H - 2),
};
const roofsIn = (K) => K.skin('rk_weatherboard', 'rk_shingle_walk', 'rk_ceil_soffit', 2, 0.26).fog('#0d0c10').tone(0.7, WOOD, true);

export function buildRookeries(r, inside) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  inside(r);   // the Plague Rook lays his own ridges; the plan's rooms are only dressed
  if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}
