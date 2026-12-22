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
  const save2 = room(-29, 5, 1, 1, 'save', { side: 'E' }), hide = room(-34, 8, 1, 1), save1 = room(-31, 8, 1, 1, 'save'), warp2 = room(-27, 7, 1, 1, 'warp', { side: 'W' });   // b c d e
  const s1 = room(-26, 7, 1, 1, 'secret', { gate: 'slide', prize: 'life' }), s2 = room(-24, 5, 1, 1, 'secret', { gate: 'high', prize: 'mana' }), s3 = room(-25, 7, 1, 1, 'secret', { gate: 'grate', prize: 'arms' });   // f g h
  Object.assign(A, { arena, relic, approach: tower, warp: warp2 });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o), hub = { id: 'rookeries_2' }, stub = { id: 'rookeries_3' };
  J(hub, -34, 5, court, -34, 6, { hx: 16 }); J(hub, -32, 5, rope, -32, 6, { hx: 8 });
  J(court, -33, 6, rope, -32, 6, { fa: 14, fb: 14 }); J(court, -33, 7, lane, -32, 7); J(court, -34, 7, hide, -34, 8, { hx: 10 });
  J(rope, -31, 6, lane, -31, 7, { hx: 1 }); J(rope, -31, 6, lane, -31, 7, { hx: 29, more: true }); J(lane, -31, 7, save1, -31, 8, { hx: 22 });
  J(rope, -29, 6, tower, -28, 6, { fa: 12, fb: 12 }); J(lane, -29, 7, tower, -28, 7);
  J(save2, -29, 5, tower, -28, 5, { fb: 22 }); J(tower, -28, 5, arena, -27, 5, { fa: 22 }); J(tower, -28, 6, lofts, -27, 6, { fa: 12, fb: 12 }); J(tower, -28, 7, warp2, -27, 7);
  J(arena, -26, 5, relic, -25, 5); J(relic, -25, 5, lofts, -25, 6, { hx: 6, drop: true });   // the short way on from the Roof King: down into the lofts by the Low Road Gate
  J(lofts, -26, 6, s1, -26, 7, { hx: 17 }); J(warp2, -27, 7, s1, -26, 7, { fa: 14, fb: 14 });   // the tower's foot, the wayring, the hide's near half, the lofts' first yard: a loop under the lofts
  J(lofts, -25, 6, s3, -25, 7, { hx: 20 }); J(lofts, -25, 6, stub, -24, 6);
  J(stub, -24, 6, s2, -24, 5, { hx: 17, apartA: true });
}

const ROOM = {
  // The Washing Galleries: the hub. He comes out of the postern onto the slum's roofs. West, a tenement's two galleries
  // and their outside stairs, a chest at the far end of the upper. Two traps in the roof: the stairwell of the Well
  // Court, and the rope ladder down onto the Rope Walks.
  rookeries_2(r, K) {
    roofs(r, K); K.air(1, 0, 118, 22);
    K.solid(8, 17, 29, 17).down(30, 17, 6).solid(8, 11, 22, 11).down(23, 11, 6); trap(r, 16, 'rkp_cistern_lid'); trap(r, 88);   // two flights off the decks, a landing between them (not one flight through the lower deck)
    K.up(63, 22, 3, 22).solid(66, 20, 82, 22).down(83, 20, 3, 22);                         // the shack roof between the two traps: the first thing seen from the postern
    night(K, 'par_sil_skyline', 'par_sil_washing');
    K.wall('rk_limewash_lath', 6, 3, 30, 24, 0.66).wall('rk_board_batten', 0, 0, 5, 24).wall('rk_board_batten', 114, 0, 119, 24);
    K.prop('extras/ex_timber_post', 8.5, 23).prop('extras/ex_timber_post', 28, 23).prop('extras/ex_timber_post', 8.5, 17).prop('extras/ex_lashed_pole', 22, 17)
      .prop('extras/ex_door_frame_batten', 11, 23, { dim: 0.2 }).prop('extras/ex_door_frame_limewash', 13, 17, { dim: 0.2 }).prop('extras/ex_door_frame_timber', 17, 11, { dim: 0.2 }).prop('sc_w_shutter_open', 24, 20).prop('sc_w_window_rush', 20, 14).prop('sc_w_window_rag', 11, 8).prop('sc_w_washing_hook', 25, 13).prop('extras/ex_eave_board', 10, 4).prop('extras/ex_eave_board', 20, 4)
      .prop('large/lg_laundry_yard', 46, 23, { dim: 0.1 }).prop('sc_f_drying_frame', 58, 23).prop('bgobj/rk_roof_shack_pair', 74, 20, { dim: 0.3 }).prop('large/lg_roof_cistern', 104, 23).prop('bgobj/rk_chimney_cluster', 110, 23, { dim: 0.3 })
      .prop('sc_f_chimney_pots', 70, 20).prop('sc_f_rain_butt', 44, 23).prop('sc_f_washboard_tub', 40, 23).prop('extras/ex_rooftop_lamp', 60, 23).prop('extras/ex_rooftop_lamp', 98, 23).prop('sc_f_pigeon_crate', 101, 23).prop('sc_f_tin_sheets', 80, 20).prop('extras/ex_feather_scatter', 96, 23).prop('extras/ex_wet_footprints', 50, 23);
    K.pole(30.6, 3, 23, RAIL);   // the tenement's corner board
    K.ent('sign', 77, 20, { text: 'THE WASHING GALLERIES' });
    K.ent('chest', 9, 11, { item: 'gold', id: r.id });
    K.foe('snatcher', 74, 20).foe('roofrunner', 14, 11);
    K.foe('duskrend', 49, 23);
  },
  // The Low Road Gate: the east end of the Rookeries, the wharf's gate beyond. A chimney of a shaft goes up out of
  // sight over the middle of it, with nothing to climb it by. A rimeback came down it, and the watchman is gone.
  rookeries_3(r, K) {
    R(K, 'rk_plank_mud_lane', 'rk_ceil_soffit', 'rk_rubble_sill'); K.air(1, 2, 38, 22).solid(1, 2, 14, 9).solid(25, 2, 38, 9);
    back(K, 'rk_nogging', 'par_alley_mouth');
    K.wall('rk_brick_breast', 15, 0, 24, 12, 0.75, 1);
    K.prop('sc_f_barrel_pair', 5, 23).prop('sc_w_lamp_bracket', 12, 17).prop('sc_w_sign_key', 28, 17).prop('sc_f_hand_cart', 33, 23).prop('extras/ex_rush_scar', 19, 6).prop('sc_w_rope_loop', 8, 17);
    K.candles(23, 3, 37);
    K.ent('sign', 28, 23, { text: 'THE LOW ROAD GATE. LOCKED FROM THE ROOFS: THE ROOF KING KEEPS ITS KEY.' });
    K.foe('rimeback', 18, 23);   // what came down the shaft: it keeps the gate now, under the breast
  },
  // The Well Court: a light-well four storeys deep between two tenements. West, two galleries on their outside stairs and
  // a garret over them; a rope bridge across the well to the east block; the east block's stairs up to the top gallery,
  // the rope walk's door on it and the ladder back to the roofs. The well at the bottom, and the first bruiser.
  rookeries_4(r, K) {
    roofs(r, K, 'rk_plank_mud_lane', 'rk_limewash_lath'); K.air(1, 0, 78, 47);
    K.solid(1, 40, 24, 40).down(25, 40, 8).up(1, 39, 8).solid(9, 32, 31, 32);                                  // the west block: two galleries, a stair at each end
    K.pole(15.75, 23, 32, RAIL).pole(18.4, 23, 32, RAIL).plat(16, 18, 29, RUNG).plat(16, 18, 26, RUNG).plat(16, 18, 23, RUNG).solid(1, 23, 15, 23);   // the garret over them, up its ladder
    K.up(3, 22, 12).solid(15, 11, 26, 11); ladder(K, 16, 11);                                                  // the attic stair, and the ladder to the roofs: the way he came in
    K.plat(32, 49, 32, 'rkp_rope_bridge');
    K.solid(50, 32, 78, 32).down(64, 22, 10).solid(51, 22, 63, 22).up(51, 21, 8).solid(59, 14, 78, 14);       // the east block: three galleries, two flights, the rope walk's door on the top one
    K.up(53, 47, 8).solid(61, 40, 78, 40).air(63, 32, 69, 32).up(62, 39, 8);                                                                     // and a low gallery over the well yard
    K.solid(36, 46, 45, 47); trap(r, 10, 'rkp_cistern_lid');
    night(K, 'par_sil_cisterns', 'par_sil_washing');
    K.wall('rk_limewash_lath', 0, 0, 31, 49, 0.72).wall('rk_board_batten', 50, 0, 79, 49, 0.66);
    K.prop('large/lg_pump_court', 40.5, 46, { dim: 0.05 }).prop('sc_f_rain_butt', 30, 48).prop('sc_f_plank_trough', 48, 48).prop('sc_f_rubbish_heap', 72, 48).prop('sc_f_cat_barrel', 20, 48)
      .prop('extras/ex_timber_post', 2, 48).prop('extras/ex_lashed_pole', 12, 48).prop('extras/ex_timber_post', 24, 48).prop('extras/ex_timber_post', 10, 40).prop('extras/ex_lashed_pole', 20, 40).prop('extras/ex_timber_post', 30.5, 40)
      .prop('extras/ex_lashed_pole', 62, 48).prop('extras/ex_timber_post', 75.5, 48).prop('extras/ex_timber_post', 51, 40, { dy: 0 }).prop('extras/ex_lashed_pole', 77, 40).prop('extras/ex_timber_post', 52, 32).prop('extras/ex_timber_post', 77, 32).prop('extras/ex_lashed_pole', 60, 22).prop('extras/ex_timber_post', 77, 22)
      .prop('extras/ex_door_frame_batten', 6, 48, { dim: 0.2 }).prop('extras/ex_door_frame_limewash', 14, 40, { dim: 0.2 }).prop('extras/ex_door_frame_timber', 22, 32, { dim: 0.2 }).prop('extras/ex_door_frame_batten', 6, 23, { dim: 0.2 }).prop('extras/ex_door_frame_corbel', 70, 32, { dim: 0.2 }).prop('extras/ex_door_frame_batten', 56, 22, { dim: 0.2 }).prop('extras/ex_door_frame_limewash', 68, 40, { dim: 0.2 }).prop('extras/ex_door_frame_timber', 70, 48, { dim: 0.2 })
      .prop('sc_w_shutter_open', 6, 36).prop('sc_w_window_rush', 26, 28).prop('sc_w_window_rag', 10, 28).prop('sc_w_shutter_lit_slit', 72, 27).prop('sc_w_window_rush', 60, 28).prop('sc_w_pigeon_coop', 72, 9).prop('sc_w_washing_hook', 29, 36).prop('sc_w_washing_hook', 53, 27).prop('sc_w_downpipe', 31, 44).prop('sc_w_window_rag', 24, 8)
      .prop('sc_f_stool', 12, 40).prop('sc_f_pots_ledge', 20, 32).prop('sc_f_herb_tub', 74, 32).prop('sc_f_cradle', 10, 23).prop('sc_f_tub_stool', 66, 14).prop('extras/ex_bridge_anchor_post', 31.5, 32).prop('extras/ex_bridge_anchor_post', 50, 32).prop('extras/ex_lantern_on_post', 34, 48).prop('sc_f_straw_pallet', 22, 11);
    K.pole(31.6, 0, 32, RAIL).pole(50, 0, 32, RAIL);   // corner boards down the well's two faces
    K.candles(48, 28, 49); K.candles(32, 28); K.candles(40, 76);
    K.ent('chest', 70, 14, { item: 'gold', id: r.id }).ent('chest', 76, 40, { item: 'gold', id: r.id + ':low' });
    K.foe('bruiser', 66, 48);
    r.scen = { type: 'vigil', title: 'THE COURT TURNS OUT', text: 'EVERY DOOR ON THE GALLERIES IS SHUT ON YOU. OUTLAST THE COURT.', time: 1500, pool: ['snatcher', 'roofrunner', 'snatcher'], points: [P(40, 32), P(12, 40), P(70, 32), P(30, 48), P(66, 22), P(8, 23)], max: 3, every: 90 };
  },
  // The Rope Walks: over the roofs east, three roofs and two rope bridges, rising to the Dovecote Tower's door. A yard
  // under each bridge: in the first the trap down into Mud Lane, in the second what someone dropped. The Roof King's
  // men hold it.
  rookeries_5(r, K) {
    roofs(r, K); K.air(1, 2, 39, 22).air(40, 0, 158, 22);
    K.solid(1, 14, 14, 22).down(15, 14, 6, 22).solid(21, 20, 34, 22); ladder(K, 8, 14);       // off the court's top gallery, under the hub: its ladder, and the stair down onto the first roof
    K.plat(35, 47, 20, 'rkp_rope_bridge').up(48, 19, 3, 22).solid(51, 17, 66, 22);
    K.plat(67, 80, 17, 'rkp_rope_bridge_net').solid(77, 20, 80, 22).solid(81, 17, 96, 22).up(97, 16, 5, 22).solid(102, 12, 117, 22);
    K.solid(118, 16, 129, 22).plat(118, 129, 12, 'rkp_rope_bridge').solid(130, 12, 158, 22); trap(r, 41, 'rkp_cistern_lid'); trap(r, 69, 'rkp_cistern_lid');
    K.pole(143.8, 6, 12, RAIL).pole(148.4, 6, 12, RAIL).plat(144, 148, 9, 'rkp_cistern_stand').plat(144, 148, 6, 'rkp_cistern_lid');   // the water tower's stand and its lid
    night(K, 'par_sil_ropebridges', 'par_sil_lofts');
    K.wall('rk_board_batten', 0, 0, 5, 24).wall('rk_board_batten', 154, 0, 159, 24).wall('rk_tar_lap', 6, 0, 39, 24, 0.7);   // the house the hub's roof is: it stands down to the first roof, not a slab in the sky
    K.prop('sc_w_window_rush', 23, 9).prop('sc_w_shutter_open', 32, 10).prop('sc_w_shutter_lit_slit', 36.5, 20).prop('bgobj/rk_roof_shack', 28, 20, { dim: 0.3 }).prop('bgobj/rk_loft_front', 59, 17, { dim: 0.25 }).prop('large/lg_pigeon_loft', 62, 17, { dim: 0.3 }).prop('bgobj/rk_stair_house', 88, 17, { dim: 0.3 }).prop('bgobj/rk_water_tower', 146, 12, { dim: 0.3 }).prop('large/lg_chimney_crowd', 108, 12, { dim: 0.1 })
      .prop('extras/ex_bridge_anchor_post', 34.5, 20).prop('extras/ex_bridge_anchor_post', 48, 20).prop('extras/ex_bridge_anchor_post', 66.5, 17).prop('extras/ex_bridge_anchor_post', 81, 17).prop('extras/ex_bridge_anchor_post', 117.5, 12).prop('extras/ex_bridge_anchor_post', 130, 12)
      .prop('sc_f_chimney_pots', 24, 20).prop('sc_f_pigeon_crate', 54, 17).prop('sc_f_tar_pot', 92, 17).prop('sc_f_shingle_bundle', 112, 12).prop('sc_f_tin_sheets', 136, 12)
      .prop('extras/ex_rooftop_lamp', 31, 20).prop('extras/ex_rooftop_lamp', 104, 12).prop('extras/ex_rooftop_lamp', 152, 12).prop('sc_f_rag_basket', 4, 14).prop('sc_f_crate_stack', 78.5, 20).prop('extras/ex_feather_scatter', 60, 17).prop('sc_f_rubbish_heap', 123, 16).prop('extras/ex_moss_shingle', 134, 12);
    K.pole(39.6, 2, 20, RAIL);
    K.ent('chest', 126, 16, { item: 'gold', id: r.id }).ent('chest', 146, 6, { item: 'arms', id: r.id + ':tower' });
    K.foe('bravo', 28, 20).foe('roofrunner', 58, 17).foe('knifeman', 138, 12);
  },
  // Mud Lane: the street under the roofs. A stair tower's two flights up to the rope walks' yard, a cellar flap by it,
  // stoops, a lean-to, the barrow market. A ward burns on the lane's rush lights.
  rookeries_6(r, K) {
    r.stairKeep = [[142, 17, 158, 24]];   // the stair up the lean-to keeps off the cooking yard
    roofs(r, K, 'rk_lane_mud', 'rk_rubble_sill'); K.air(1, 2, 158, 22);
    K.up(47, 22, 7).solid(54, 16, 60, 16).down(49, 8, 8).solid(39, 8, 48, 8).up(40, 7, 6).plat(46, 46, 2, RUNG); trap(r, 62, 'rkp_cistern_lid');   // the stair tower: two flights, and a third back over the scaffold floor up through the hatch to the rope walks' first yard
    // the eaves: pent roofs and lean-tos along the house fronts, off the stair tower's landing; the ladder to the second yard off one of them
    K.plat(62, 66, 16, 'rkp_lean_to_roof').plat(68, 76, 14, 'rkp_eave_ledge').plat(80, 90, 16, 'rkp_shack_tin').plat(94, 99, 18, 'rkp_lean_to_roof').plat(112, 116, 16, 'rkp_eave_ledge').plat(120, 129, 16, 'rkp_shack_tin').plat(133, 139, 13, 'rkp_lean_to_roof'); ladder(K, 69, 14);
    K.plat(10, 12, 21, 'rkp_crate_stack').plat(101, 103, 21, 'rkp_crate_stack').plat(104, 110, 19, 'rkp_stoop_roof').plat(144, 146, 21, 'rkp_crate_stack');
    K.wall('rk_weatherboard', 0, 0, 159, 24, 0.66).band('par_lane_fronts', 1, 158, 23, { dim: 0.45 }).wall('rk_scaffold_wall', 38, 2, 62, 24, 0.7, 1);
    K.prop('large/lg_barrow_market', 22, 23, { dim: 0.1 }).prop('bgobj/rk_tenement_stoop', 84, 23, { dim: 0.3 }).prop('bgobj/rk_lean_scullery', 110, 23, { dim: 0.3 }).prop('bgobj/rk_hatch_front', 136, 23, { dim: 0.3 }).prop('large/lg_cooking_yard', 150, 23)
      .prop('extras/ex_timber_post', 54.5, 23).prop('extras/ex_timber_post', 60, 23).prop('extras/ex_timber_post', 40.5, 23).prop('extras/ex_lashed_pole', 40.5, 16).prop('extras/ex_timber_post', 45.5, 23).prop('extras/ex_lashed_pole', 45.5, 16)
      .prop('sc_f_rag_barrow', 34, 23).prop('sc_f_standpipe_pail', 74, 23).prop('sc_f_bench', 96, 23).prop('sc_f_firewood', 124, 23).prop('sc_f_rain_butt', 152, 23).prop('sc_f_chamber_bucket', 6, 23).prop('extras/ex_plank_puddle', 72, 23).prop('extras/ex_gutter_mud_run', 116, 23).prop('extras/ex_chalk_hopscotch', 90, 23).prop('extras/ex_mud_wall_foot', 28, 23)
      .prop('extras/ex_lamp_post', 78, 23).prop('extras/ex_lamp_post', 113, 23).prop('extras/ex_lamp_post', 156, 23).prop('sc_f_pots_ledge', 82, 16).prop('sc_f_herb_tub', 127, 16);
    K.candles(23, 6, 26, 92, 122, 154); K.candles(16, 57, 126); K.candles(19, 107);
    // A quicker approach to the loft from the cook's end of the lane.
    K.plat(139, 142, 19, 'rkp_stoop_roof').plat(143, 147, 16, 'rkp_corbel_balcony').pole(144.1, 16, 23, RAIL).pole(147.1, 16, 23, RAIL);
    K.prop('sc_x_onion_basket', 146, 16);
    K.hang('sc_c_washing_cut', 15, 2).hang('sc_c_eave_drip', 31, 2).hang('sc_c_pulley_block', 66, 2).hang('sc_c_washing_cut', 97, 2).hang('sc_c_lamp_chain', 126, 2).hang('sc_c_washing_cut', 151, 2);   // the lane's washing, strung under the roofs
    K.ent('chest', 137, 13, { item: 'gold', id: r.id });
    K.foe('watchman', 24, 23).foe('bravo', 118, 23).foe('knifeman', 86, 16).foe('snatcher', 142, 23);
    K.foe('censerknight', 76, 23);   // a Censer Knight of the Oathbound swings his smoke along the row
    r.scen = { type: 'snuff', title: 'THE RUSH LIGHTS', text: 'A WARD BURNS ON THE LANE\'S RUSH LIGHTS. PUT OUT EVERY ONE.', pool: ['snatcher', 'knifeman'], points: [P(18, 23), P(90, 23), P(144, 23)], max: 3, every: 110 };
  },
  // The Dovecote Tower: six lofts one over another, a hatch and a short ladder through each floor, now at one side and
  // now the other. Doors at the lane, at the roofs, and at the Roof King's ridge. In the lantern over the top loft, a
  // perch nothing here reaches.
  rookeries_7(r, K) {
    R(K, 'rk_earth_straw', 'rk_ceil_truss', 'rk_limewash_lath'); K.air(1, 2, 38, 72);
    const floor = (F, x0, below) => { K.solid(1, F, 38, F).air(x0, F, x0 + 5, F).plat(x0, x0 + 5, F, 'rkp_loft_landing'); const n = below - F; if (n < 8) return K.up(x0 - 1, below - 1, n);   // a short storey: one open flight up into the hatch
      K.pole(x0 + 0.75, F, below, RAIL).pole(x0 + 3.4, F, below, RAIL); for (let y = below - (n >= 12 ? 3 : 2), k = 0; y > F && k < 3; y -= n >= 12 ? 3 : 2, k++) K.plat(x0 + 1, x0 + 3, y, RUNG); };   // three rungs to a storey: the stair pass makes a flight of them (two were left as hops)
    floor(61, 26, 73);
    // the great loft, two storeys of it: a half-floor from each wall, one ladder between them
    K.solid(1, 53, 16, 53).solid(22, 45, 38, 45).pole(16.75, 45, 61, RAIL).pole(19.4, 45, 61, RAIL); for (const y of [58, 55, 50, 47]) K.plat(17, 19, y, RUNG); K.plat(17, 21, 45, 'rkp_loft_landing');
    floor(37, 26, 45); floor(28, 8, 37); floor(22, 26, 28);
    K.plat(15, 24, 9, 'rkp_loft_landing').pole(15.2, 2, 9, ROPE).pole(24.3, 2, 9, ROPE);
    K.wall('rk_limewash_lath', 0, 0, 39, 74, 0.72).wall('rk_patch_boards', 1, 2, 38, 21, 0.6, 1);
    for (const [y, xs] of [[73, [14, 30]], [61, [8, 34]], [53, [6]], [45, [36]], [37, [20, 31]], [28, [22, 32]], [22, [10, 18]]]) for (const x of xs) K.prop('sc_w_pigeon_coop', x, y - 3);
    K.prop('sc_f_pigeon_crate', 20, 73).prop('sc_x_straw_heap', 34, 73).prop('sc_f_ladder_lean', 4, 73, { dim: 0.3 }).prop('sc_f_straw_pallet', 12, 61).prop('sc_f_pigeon_crate', 34, 45).prop('sc_x_straw_heap', 12, 53).prop('sc_x_straw_heap', 16, 37).prop('sc_f_sack_bundle', 30, 28).prop('sc_f_crate_stack', 20, 28).prop('sc_f_pigeon_crate', 14, 22).prop('extras/ex_feather_scatter', 22, 73).prop('extras/ex_feather_scatter', 20, 37).prop('extras/ex_bird_lime', 30, 22);
    K.hang('sc_c_rafter_net', 7, 2).hang('sc_c_rafter_net', 32, 2).hang('sc_c_pulley_block', 28, 2); K.candles(73, 6, 34); K.candles(37, 5, 34); K.candles(22, 5, 34);
    K.ent('chest', 20, 9, { item: 'arms', id: r.id, far: true });
    K.foe('rimeback', 14, 73);
    K.foe('snatcher', 5, 61).foe('knifeman', 21, 37);
  },
  // The Pigeon Lofts: the roofs stepping down east from the tower's door to the Low Road Gate. Two yards between them,
  // a cellar flap in each. The Roof King's birds come when the first loft is crossed. The first time across, his men
  // close the roofs behind him: he runs for the far door before their bell.
  rookeries_8(r, K) {
    roofs(r, K, 'rk_shingle_walk'); K.air(1, 0, 79, 22).air(80, 2, 118, 22);
    K.solid(1, 12, 30, 22).down(31, 12, 5, 22).solid(36, 17, 48, 22).solid(49, 20, 51, 22).solid(67, 20, 95, 22); trap(r, 57, 'rkp_cistern_lid'); trap(r, 100, 'rkp_cistern_lid');
    K.pole(106.8, 14, 23, RAIL).pole(112.4, 14, 23, RAIL).plat(96, 100, 20, RUNG).up(101, 19, 6).plat(107, 112, 14, 'rkp_loft_landing');   // the privy gantry's three decks
    night(K, 'par_sil_lofts', 'par_sil_walkways');
    K.wall('rk_board_batten', 0, 0, 5, 24).wall('rk_board_batten', 114, 0, 119, 24).wall('rk_tar_lap', 80, 0, 113, 24, 0.7);   // the strongroom's house, down to the yard: the gantry climbs to its door
    K.prop('extras/ex_door_frame_batten', 108.5, 14, { dim: 0.2 }).prop('sc_w_window_rush', 90, 12).prop('sc_w_shutter_lit_slit', 99, 12).prop('sc_w_downpipe', 113, 23).prop('large/lg_pigeon_loft', 14, 12, { dim: 0.3 }).prop('bgobj/rk_loft_front', 24, 12, { dim: 0.3 }).prop('bgobj/rk_coop_yard', 42, 17, { dim: 0.25 }).prop('bgobj/rk_roof_shack', 84, 20, { dim: 0.3 }).prop('extras/ex_chimney_stack_foot', 80.5, 20)
      .prop('sc_f_pigeon_crate', 8, 12).prop('sc_f_pigeon_crate', 40, 17).prop('sc_f_chimney_pots', 70, 20).prop('sc_f_tar_pot', 93, 20).prop('extras/ex_rooftop_lamp', 28, 12).prop('extras/ex_rooftop_lamp', 68, 20).prop('sc_f_rain_butt', 109.5, 23).prop('extras/ex_feather_scatter', 20, 12).prop('extras/ex_feather_scatter', 76, 20).prop('extras/ex_bird_lime', 46, 17).prop('sc_f_rubbish_heap', 64, 23);
    K.pole(80, 2, 20, RAIL);
    K.ent('chest', 111.5, 14, { item: 'gold', id: r.id });
    K.foe('roofrunner', 22, 12).foe('knifeman', 44, 17).foe('bravo', 74, 20);
    r.scen = { type: 'flight', title: 'THE ROOF RUN', text: 'THE ROOF KING\'S MEN ARE CLOSING THE ROOFS. RUN FOR THE FAR DOOR.', note: 'RUN FOR THE FAR DOOR', won: 'OVER THE ROOFS', lateTitle: 'THEIR BELL HAS GONE', lateNote: 'PAY THE ROOF KING\'S MEN IN STEEL',
      goals: [{ x: P(115, 23)[0], y: 23 * TILE, w: 64 }, { x: P(4, 12)[0], y: 12 * TILE, w: 64 }], time: 1620,   // the Low Road Gate's door, or the tower's (a clean run is 833 ticks one way, 856 the other; played for real 1156 to 1268)
      pool: ['snatcher', 'roofrunner', 'knifeman'], points: [P(26, 12), P(42, 17), P(54, 23), P(78, 20), P(90, 20), P(110, 23)], max: 3, every: 110,
      late: [at('bravo', 76, 20), at('knifeman', 54, 23), at('roofrunner', 98, 23)] };
  },
  // The Court Cellar: under the well court's cistern lid, what the tenements keep quiet about: past the stores, down
  // into the old cistern's bed under a low arch and up its far side.
  rookeries_c(r, K) {
    R(K, 'rk_earth_straw', 'rk_ceil_hooks', 'rk_rubble_sill'); K.air(1, 2, 38, 16).solid(1, 14, 20, 16).solid(21, 2, 29, 9).solid(30, 14, 38, 16); ladder(K, 10, 14);
    back(K, 'rk_damp_boards', 'par_drain_puddles', 0.6, 40, 25, 17);
    K.prop('sc_f_barrel_pair', 16, 14).prop('sc_f_sack_bundle', 4, 14).hang('sc_c_onion_strings', 28, 2).prop('extras/ex_cobweb_corner', 37, 4).prop('sc_x_rag_pile', 27, 17);
    K.candles(14, 6);
    K.ent('chest', 34, 14, { item: 'arms', id: r.id });
  },
  // The Lane Cellar: under Mud Lane's flap, a font among the firewood.
  rookeries_d(r, K) {
    R(K, 'rk_worn_boards', 'rk_ceil_lath', 'rk_brick_breast'); K.air(1, 2, 38, 13); ladder(K, 22, 14);
    back(K, 'rk_nogging', 'par_shutter_wall', 0.6, 40, 25, 14);
    K.prop('sc_f_firewood', 34, 14).prop('sc_f_table_candle', 5, 14).prop('sc_f_stool', 8, 14).hang('sc_c_lamp_chain', 14, 2).prop('sc_f_straw_pallet', 31, 14);
    K.candles(14, 18, 37);
    K.ent('save', 12.5, 14, { id: r.id });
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
const steps = (r, K) => { for (const l of r.links) { const f = l.j * 25 + l.f, n = K.H - 2 - f; if (n <= 0 || n > 12) continue; if (l.dir === 'W') K.solid(1, f, 4, K.H - 3).down(5, f, n, K.H - 3); else if (l.dir === 'E') K.solid(K.W - 5, f, K.W - 2, K.H - 3).up(K.W - 5 - n, K.H - 3, n, K.H - 3); } };
const lowVault = (r, K, y = 9) => { const open = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!open.some((h) => x >= h && x <= h + 5)) K.solid(x, 2, x, y); };
const DRESS = {
  save: (K, r) => { lowVault(r, K, 9); back(R(K, 'rk_worn_boards', 'rk_ceil_rafters'), 'rk_limewash_lath', 'par_limewash', 0.6).prop('sc_f_bench', 8, 23).prop('sc_f_table_candle', 30, 23).prop('sc_w_herb_bundle', 12, 17).hang('sc_c_lamp_chain', 24, 10); },
  warp: (K, r) => { lowVault(r, K, 8); steps(r, K); back(R(K, 'rk_earth_straw', 'rk_ceil_truss', 'rk_limewash_lath'), 'rk_lattice_render', 'par_shutter_wall', 0.6).prop('sc_f_pigeon_crate', 6, 23).prop('sc_x_straw_heap', 12, 23).prop('sc_w_pigeon_coop', 10, 17); },
  relic: (K, r) => { lowVault(r, K, 8); back(R(K, 'rk_rag_rug', 'rk_ceil_hooks', 'rk_tar_lap'), 'rk_tar_lap', 'par_sil_ropetangle', 0.6).prop('sc_f_cat_barrel', 5, 23).prop('sc_w_sign_key', 20, 14).prop('sc_f_sack_bundle', 34, 23).hang('sc_c_rafter_net', 12, 9).prop('sc_f_straw_pallet', 27, 23).hang('sc_c_onion_strings', 30, 9).prop('sc_w_lamp_bracket', 9, 17).prop('extras/ex_cobweb_corner', 37, 11); },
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
