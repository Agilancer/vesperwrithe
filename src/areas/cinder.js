// The Cinder Quarter of Phobos, room by room: the ash yard round the gutted chandlery, Stove Lane's five workshops, the
// Great Stack climbed through its six floors, the Slag Ridge along the roofs to the Burnt Chandler. Soot-black clinker
// brick, slag, charred beams, ribbed iron. Rules: docs/LEVEL_DESIGN.md. Art: docs/CINDER_ART.md. `inside` is the city's
// own indoor builder (src/phobos.js). No room form here is another district's, line for line.
import { TILE } from '../rooms.js';
import { shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';

const RUNG = 'cip_charred_beam', IRON = ['#8c8490', '#5e5666', '#3c3644', '#241f2a', '#141018'];
const RAIL = ['#141018', '#5e5666', '#8c8490', '#5e5666', '#3c3644', '#141018'], CHAIN = ['#241f2a', '#8c8490', '#241f2a'];
const C = (K, floor = 'ci_coaldust_flags', ceil = 'ci_ceil_charred_beams', fill = 'ci_clinker_english') => K.skin(fill, floor, ceil, 2, 0.26).fog('#0d0a10').tone(0.72, IRON, true);
const night = (K, mid = 'par_chimney_pots') => K.par(mid, 0.16, 56, { ground: '#0d0a10' });
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = 'cip_chute_hatch') => { r.pl[x0 + ',' + (r.h - 2)] = kind; };
const hung = (K, x0, x1, y, kind, top = 2) => K.pole(x0 + 0.1, top, y, CHAIN).pole(x1 + 0.4, top, y, CHAIN).plat(x0, x1, y, kind);
const lip = (K, hx) => K.plat(hx, hx + 1, 2, RUNG);
// the head of a way up: a beam on two iron hangers under the hatch, three rows under its lip
const head = (K, x0, x1) => K.pole(x0 + 0.1, 2, 5, RAIL).pole(x1 + 0.4, 2, 5, RAIL).plat(x0, x1, 5, RUNG);
// the back wall of a roofed room: its brick, a far strip along the foot of it, the brick again over the strip's sky
const back = (K, k, strip, dim, W = 40, H = 25) => K.wall(k, 0, 0, W - 1, H - 1, dim).band(strip, 1, W - 2, H - 2, { dim: 0.5 }).wall(k, 0, 0, W - 1, H - 10, dim, 1);

const ROOM = {
  // The Ash Yard: the gutted chandlery where the fire began, its iron stair still standing up the outside of the shell.
  // Ash to the ankle; the burnt walk it, and one of them is still under it.
  cinder_2(r, K) {
    K.skin('ci_clinker_signature', 'ci_ash_drift', 'ci_ceil_charred_beams', 2, 0.26).tone(0.72, IRON, true); r.outdoor = true;
    K.air(1, 0, 87, 22).air(88, 2, 110, 22).air(111, 0, 118, 22);
    K.up(82, 22, 15).solid(97, 8, 108, 9).solid(109, 2, 110, 18); head(K, 98, 100); lip(K, 97);
    K.solid(20, 21, 27, 22).solid(44, 20, 52, 22).solid(41, 22, 43, 22).solid(53, 22, 55, 22).solid(66, 21, 70, 22);
    night(K); K.par('par_pennyless_roofs', 0.45, 20, { dim: 0.42, ground: '#0d0a10' });
    K.wall('ci_charred_planks', 88, 0, 110, 24, 0.7).wall('ci_clinker_signature', 0, 0, 5, 24).wall('ci_clinker_signature', 114, 0, 119, 24);
    K.prop('bgobj/ci_gutted_tenement', 14, 23, { dim: 0.3 }).prop('bgobj/ci_cold_hearth', 34, 23, { dim: 0.25 }).prop('bgobj/ci_chandlery_gable', 62, 23, { dim: 0.25 }).prop('large/lg_chandlery_door', 100, 23, { dim: 0.15 })
      .prop('sc_f_coal_cart', 23, 21).prop('large/lg_ash_yard', 48, 20, { dim: 0.1 }).prop('sc_f_rubble_heap', 68, 21).prop('sc_f_burnt_chair_table', 34, 23).prop('sc_f_ash_barrow', 58, 23).prop('sc_f_lamp_post', 76, 23).prop('sc_f_ash_sacks', 12, 23)
      .prop('extras/ex_boot_prints_ash', 30, 23).prop('extras/ex_wheel_ruts_ash', 60, 23).prop('extras/ex_broken_brick_scatter', 72, 23).prop('sc_w_sign_bell', 92, 23);
    K.ent('sign', 76, 23, { text: 'THE BURNT CHANDLERY' }).ent('brazier', 38, 23);
    K.foe('burnt', 60, 23).foe('ashrisen', 32, 23);
  },
  // The Bridge Foot: under the Slag Ridge's trap, the ladder back to it, the way to the Bone Yards east and the
  // Chandler's door west. Quiet: a font.
  cinder_3(r, K) {
    C(K, 'ci_slag_setts', 'ci_ceil_brick_barrel'); K.air(1, 2, 38, 22);
    K.pole(17.75, 2, 23, RAIL).pole(21, 2, 23, RAIL); for (let y = 20; y >= 5; y -= 3) K.plat(18, 20, y, 'cip_chain_ladder'); lip(K, 17);
    back(K, 'ci_slag_blocks', 'par_flue_bridge');
    K.prop('sc_f_standpipe', 8, 23).prop('sc_f_barrels_two', 34, 23).prop('sc_w_mark_plaque', 12, 16).prop('sc_w_cage_lamp', 28, 23).prop('sc_x_brick_pile', 26, 23);
    K.candles(23, 4, 36);
    K.ent('save', 30, 23, { id: r.id });
  },
  // The Stack Foot: the last shop of Stove Lane, under the Great Stack. Two iron flights round its flue to the hatch.
  // A roof-runner has the run of them.
  cinder_5(r, K) {
    C(K, 'ci_iron_floor_plates', 'ci_ceil_flue_ribs'); K.air(1, 2, 38, 22);
    K.down(5, 15, 8).solid(1, 15, 4, 16).up(5, 14, 9).solid(14, 6, 23, 7).solid(18, 5, 21, 5); lip(K, 17);
    back(K, 'ci_chimney_breast', 'par_stack_bases');
    K.prop('large/lg_stack_foot', 30, 23, { dim: 0.15 }).prop('sc_f_coke_baskets', 24, 23).prop('sc_f_tool_lean', 36, 23).prop('sc_w_flue_hood', 30, 23).hang('sc_c_smoke_baffle', 32, 2);
    K.candles(23, 22, 36);
    K.foe('roofrunner', 28, 23);
  },
  // The Slag Ridge: the quarter's roofs, a street of saw-tooth sheds, kiln tops and the tip rail. The Pennyless hold it:
  // the first time he walks it they come out of every shed.
  cinder_6(r, K) {
    K.skin('ci_slag_blocks', 'ci_clinker_bed', 'ci_ceil_sawtooth', 2, 0.26).tone(0.72, IRON, true); r.outdoor = true;
    K.air(1, 0, 158, 22);
    K.up(18, 22, 4, 22).solid(22, 19, 30, 22).down(31, 19, 4, 22);                       // a saw-tooth roof to walk over
    K.solid(46, 20, 50, 22).solid(51, 17, 56, 22).solid(57, 20, 61, 22);                  // a kiln's dome
    K.up(72, 22, 6).solid(78, 17, 104, 18).down(105, 17, 6);                              // the tip rail on its trestle
    K.solid(116, 21, 124, 22); trap(r, 137);
    night(K, 'par_smoke_plumes'); K.par('par_rail_trestle', 0.45, 20, { dim: 0.42, ground: '#0d0a10' });
    K.wall('ci_slag_blocks', 0, 0, 5, 24).wall('ci_slag_blocks', 154, 0, 159, 24);
    K.prop('bgobj/ci_sawtooth_row', 26, 23, { dim: 0.3 }).prop('bgobj/ci_kiln_house', 54, 23, { dim: 0.3 }).prop('bgobj/ci_twin_stacks', 66, 23, { dim: 0.3 }).prop('bgobj/ci_crane_gantry', 90, 23, { dim: 0.3 }).prop('bgobj/ci_water_tower', 130, 23, { dim: 0.25 }).prop('bgobj/ci_great_stack', 8, 23, { dim: 0.3 })
      .prop('sc_f_rail_truck', 88, 17).prop('sc_f_ore_barrow', 98, 17).prop('large/lg_rail_tip', 110, 23, { dim: 0.1 }).prop('sc_f_slag_heap', 120, 21).prop('sc_f_clinker_heap', 40, 23).prop('sc_f_lamp_post', 68, 23).prop('sc_f_lamp_post', 146, 23).prop('sc_f_hoist_post', 134, 23)
      .prop('extras/ex_clinker_scatter', 64, 23).prop('extras/ex_slag_spatter', 112, 23).prop('extras/ex_gantry_post', 84, 23, { layer: 'back' }).prop('extras/ex_gantry_post', 98, 23, { layer: 'back' });
    K.ent('sign', 12, 23, { text: 'THE SLAG RIDGE' }).ent('brazier', 42, 23).ent('brazier', 128, 23);
    K.foe('pitchlobber', 53, 17).foe('burnt', 90, 23).foe('emberadept', 120, 21);
    r.scen = { type: 'ambush', title: 'THE PENNYLESS', text: 'EVERY SHED DOOR IS BARRED BEHIND THEM. CUT DOWN THE PENNYLESS.', waves: [[at('burnt', 40, 23), at('burnt', 110, 23)], [at('pitchlobber', 53, 17), at('snatcher', 66, 23), at('pitchlobber', 92, 17)], [at('emberadept', 100, 23, { elite: true }), at('burnt', 36, 23), at('roofrunner', 126, 23)]] };
  },
  // The Quench House: the long troughs the hot iron went into, one each side of the lane. The burnt lie in them.
  cinder_7(r, K) {
    C(K, 'ci_brick_on_edge', 'ci_ceil_iron_purlins', 'ci_quench_wet'); K.air(1, 2, 38, 22).solid(8, 21, 16, 22).solid(24, 21, 32, 22).solid(19, 2, 21, 12);
    back(K, 'ci_quench_wet', 'par_tank_pipes');
    K.prop('large/lg_trough_set', 12, 21).prop('sc_f_quench_tub', 28, 21).prop('sc_f_hand_pump', 20, 23).prop('sc_x_bucket_tongs', 36, 23).prop('sc_w_drain_spout', 6, 16).hang('sc_c_tongs_hang', 28, 2).hang('sc_c_ladle_rail', 10, 2);
    K.candles(23, 4, 36);
    K.foe('burnt', 12, 21).foe('burnt', 28, 21);
  },
  // The Casting Floor: the pit of moulds in the middle, the furnace cold behind it. The first time across, the Fire
  // Adept lights it again.
  cinder_8(r, K) {
    C(K, 'ci_scorched_planks', 'ci_ceil_hoist_joists', 'ci_firebrick_lining'); K.air(1, 2, 38, 22).up(11, 22, 2, 22).solid(13, 21, 27, 22).down(28, 21, 2, 22);
    hung(K, 17, 23, 16, 'cip_chain_slag_pan');
    back(K, 'ci_firebrick_lining', 'par_casting_shed');
    K.prop('large/lg_casting_floor', 20, 21, { dim: 0.1 }).prop('sc_f_crucible_stand', 32, 23).prop('sc_f_spoon_stand', 6, 23).prop('sc_w_furnace_mouth', 34, 23).prop('sc_x_cut_tub_ladle', 36, 23).hang('sc_c_hoist_block', 12, 2);
    K.candles(23, 3, 37);
    K.foe('emberadept', 22, 21);
    r.scen = { type: 'vigil', title: 'THE POUR', text: 'THE FURNACE IS LIT. OUTLAST WHAT COMES TO THE POUR.', time: 1500, pool: ['burnt', 'pitchlobber', 'burnt'], points: [P(5, 23), P(34, 23), P(20, 21)], max: 3, every: 90 };
  },
  // The Smithy: three cold anvils on their stumps down the lane. Two burnt walkers still at their work.
  cinder_9(r, K) {
    C(K, 'ci_coke_breeze', 'ci_ceil_charred_beams'); K.air(1, 2, 38, 22).solid(10, 22, 12, 22).solid(19, 21, 21, 22).solid(28, 22, 30, 22);
    back(K, 'ci_soot_fans', 'par_bellows_houses');
    K.prop('large/lg_forge_bay', 20, 23, { dim: 0.15 }).prop('sc_f_swage_block', 11, 22).prop('sc_f_grindstone', 34, 23).prop('sc_f_vice_bench', 6, 23).prop('sc_w_wall_bellows', 26, 23).prop('sc_f_foot_bellows', 24, 23).hang('sc_c_tongs_hang', 16, 2).hang('sc_c_hang_lamp', 30, 2);
    K.candles(23, 3, 37);
    K.foe('burnt', 16, 23).foe('burnt', 25, 23);
  },
  // The Pithead: the west end of Stove Lane, the coal chute down to the ash yard. The first pitch-thrower, alone, behind
  // his coal.
  cinder_a(r, K) {
    C(K, 'ci_coaldust_flags', 'ci_ceil_hoist_joists', 'ci_strapped_shed'); K.air(1, 2, 38, 22).solid(26, 20, 33, 22).solid(24, 22, 25, 22).solid(34, 22, 35, 22); trap(r, 17);
    back(K, 'ci_strapped_shed', 'par_coal_yard');
    K.prop('bgobj/ci_pithead', 20, 23, { dim: 0.3 }).prop('sc_f_coal_heap', 29, 20).prop('sc_f_coal_sacks', 8, 23).prop('sc_x_shovel_heap', 12, 23).hang('sc_c_coal_basket', 20, 2).hang('sc_c_hoist_block', 14, 2);
    K.candles(23, 4, 37);
    K.foe('pitchlobber', 30, 20);
  },
  // The Flue Bridge: the cap of the Great Stack, the door out onto the Slag Ridge. A Fire Adept warms himself at it.
  cinder_b(r, K) {
    C(K, 'ci_iron_floor_plates', 'ci_ceil_flue_ribs', 'ci_ribbed_plate'); K.air(1, 2, 38, 22).solid(8, 21, 12, 22).solid(26, 20, 34, 22).solid(24, 22, 25, 22); trap(r, 17);
    back(K, 'ci_ribbed_plate', 'par_smoke_plumes');
    K.prop('sc_f_flue_run', 30, 20).prop('sc_f_stoker_stove', 10, 21).prop('sc_w_louvre_vent', 20, 16).prop('sc_x_ash_pail_scoop', 22, 23).hang('sc_c_flue_hood', 30, 2);
    K.candles(23, 4);
    K.foe('emberadept', 30, 20);
  },
  // The Coal Loft: the stack's bunker, a ramp of coal to its bank and a girder to the hatch. Quiet: the font is west.
  cinder_c(r, K) {
    C(K, 'ci_coke_breeze', 'ci_ceil_iron_purlins'); K.air(1, 2, 38, 22).up(23, 22, 9, 22).solid(32, 14, 38, 22).solid(35, 11, 38, 13);
    hung(K, 21, 33, 8, 'cip_girder_deck'); head(K, 18, 20); lip(K, 17); trap(r, 17);
    back(K, 'ci_tarred_boards', 'par_coke_ovens');
    K.prop('sc_f_coal_heap', 35, 14).prop('sc_f_coke_baskets', 8, 23).prop('sc_f_coal_sacks', 12, 23).prop('sc_x_coal_scatter', 20, 23).hang('sc_c_coal_basket', 8, 2);
    K.candles(23, 3);
  },
  // The Dampers: the flue's great landing, a wayring west and a bricked door east. An iron stair off it, and a step.
  cinder_d(r, K) {
    C(K, 'ci_iron_floor_plates', 'ci_ceil_flue_ribs', 'ci_ribbed_plate'); K.air(1, 2, 38, 22).solid(17, 11, 24, 12).down(25, 11, 12).solid(17, 8, 19, 10).pole(17.3, 13, 23, RAIL).pole(23.5, 13, 23, RAIL);
    head(K, 18, 20); lip(K, 17); trap(r, 17);
    back(K, 'ci_sheet_iron', 'par_hoist_chains');
    K.prop('sc_w_iron_patch', 8, 16).prop('sc_f_tar_barrel', 6, 23).prop('sc_x_slag_blocks', 10, 23).prop('sc_w_louvre_vent', 30, 14).hang('sc_c_chain_hook', 8, 2).hang('sc_c_smoke_baffle', 30, 2);
    K.candles(23, 4, 12);
  },
  // The Gutted Floors: a tenement the stack was built through, two burnt floors with holes in them and the rubble under
  // the holes. A ward burns on the last of the chandler's candles.
  cinder_e(r, K) {
    C(K, 'ci_scorched_planks', 'ci_ceil_charred_beams', 'ci_charred_planks'); K.air(1, 2, 38, 22);
    K.solid(1, 16, 27, 17).solid(34, 16, 38, 17).solid(29, 20, 36, 22).solid(11, 9, 38, 10).solid(1, 9, 4, 10).solid(6, 13, 9, 15); head(K, 18, 20); lip(K, 17); trap(r, 17);
    back(K, 'ci_spalled_render', 'par_gutted_tenement');
    K.prop('sc_f_rubble_heap', 32, 20).prop('sc_f_burnt_chair_table', 22, 16).prop('sc_x_brick_pile', 8, 13).prop('sc_f_barrel', 36, 16).prop('sc_w_window_bricked', 30, 9).hang('sc_c_rafter_end', 8, 2).hang('sc_c_soot_web', 34, 2);
    K.candles(23, 4, 12); K.candles(16, 3, 20); K.candles(9, 26, 36);
    K.ent('chest', 36, 9, { item: 'gold', id: r.id });
    K.foe('burnt', 16, 16).foe('pitchlobber', 30, 9);
    r.scen = { type: 'snuff', title: 'THE CHANDLER\'S CANDLES', text: 'A WARD BURNS ON THE LAST OF HIS CANDLES. PUT OUT EVERY ONE.', pool: ['burnt', 'snatcher'], points: [P(6, 23), P(24, 16), P(32, 9)], max: 3, every: 110 };
  },
  // The Skip Shaft: the stack's hoist, a chain ladder up the middle of it. A knife-thrower on the far side.
  cinder_f(r, K) {
    C(K, 'ci_iron_floor_plates', 'ci_ceil_hoist_joists', 'ci_ribbed_plate'); K.air(1, 2, 38, 22).solid(28, 20, 34, 22);
    K.pole(17.75, 2, 23, CHAIN).pole(21, 2, 23, CHAIN); for (let y = 20; y >= 5; y -= 3) K.plat(18, 20, y, 'cip_chain_ladder'); lip(K, 17); trap(r, 17);
    hung(K, 5, 10, 20, 'cip_chain_skip');
    back(K, 'ci_ribbed_plate', 'par_derrick_skip');
    K.prop('sc_f_rail_truck', 31, 20).prop('sc_f_ore_barrow', 10, 23).prop('sc_w_ring_chain', 34, 16).hang('sc_c_hoist_block', 28, 2);
    K.candles(23, 3, 37);
    K.ent('chest', 8, 20, { item: 'arms', id: r.id });
    K.foe('knifeman', 31, 20);
  },
  // The Furnace Room: the foot of the Great Stack, its furnace banked against the east wall in four steps of firebrick.
  cinder_g(r, K) {
    C(K, 'ci_brick_on_edge', 'ci_ceil_brick_barrel', 'ci_firebrick_lining'); K.air(1, 2, 38, 22);
    [[26, 20], [29, 17], [32, 14], [35, 11]].forEach(([x, top]) => K.solid(x, top, 38, 22)); hung(K, 21, 33, 8, 'cip_furnace_hood'); head(K, 18, 20); lip(K, 17); trap(r, 17);
    back(K, 'ci_firebrick_lining', 'par_smelter_row');
    K.prop('large/lg_smelter_furnace', 10, 23, { dim: 0.15 }).prop('sc_f_tuyere_stand', 22, 23).prop('sc_f_clay_bin', 4, 23).prop('sc_w_furnace_mouth', 31, 17).hang('sc_c_ladle_rail', 10, 2);
    K.candles(23, 4, 16);
    K.ent('chest', 37, 11, { item: 'gold', id: r.id });
    K.foe('burnt', 10, 23);
  },
};
const DRESS = {
  save: (K) => back(C(K, 'ci_brick_on_edge', 'ci_ceil_brick_barrel'), 'ci_rubble_quoins', 'par_lane_leantos').prop('sc_f_standpipe', 8, 23).prop('sc_f_burnt_chair_table', 30, 23).hang('sc_c_hang_lamp', 12, 2),
  warp: (K) => back(C(K, 'ci_slag_setts', 'ci_ceil_brick_barrel'), 'ci_slag_blocks', 'par_stack_stumps'),
  relic: (K) => back(C(K, 'ci_brick_on_edge', 'ci_ceil_flue_ribs'), 'ci_firebrick_lining', 'par_kiln_stacks').prop('extras/ex_cast_iron_column', 8, 23).prop('extras/ex_cast_iron_column', 31, 23),
  secret: (K) => back(C(K, 'ci_clinker_bed', 'ci_ceil_charred_beams', 'ci_charred_planks'), 'ci_halfbrick_slits', 'par_rafter_ruins').prop('extras/ex_cobweb_corner', 3, 6).prop('sc_f_rubble_heap', 30, 23),
  vest: (K) => back(C(K, 'ci_slag_setts', 'ci_ceil_brick_barrel'), 'ci_arch_springers', 'par_pennyless_arch', undefined, K.W, K.H).prop('sc_f_lamp_post', 10, K.H - 2).prop('sc_f_lamp_post', K.W - 10, K.H - 2)
    .prop('sc_w_mark_plaque', 20, 12).prop('sc_w_ring_chain', K.W - 20, 12).prop('sc_f_tar_barrel', 16, K.H - 2).hang('sc_c_hang_lamp', 26, 2).hang('sc_c_chain_hook', K.W - 26, 2),
  boss: (K) => back(C(K, 'ci_scorched_planks', 'ci_ceil_charred_beams').platKind('cip_charred_beam'), 'ci_charred_planks', 'par_chandlery_gable', 0.7, K.W, K.H)
    .prop('extras/ex_timber_post', 5, K.H - 2).prop('extras/ex_timber_post', K.W - 5, K.H - 2).hang('sc_c_rafter_end', 20, 2).hang('sc_c_rafter_end', K.W - 20, 2),
};

export function buildCinder(r, inside) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  inside(r);   // the Burnt Chandler lays his own ground; the plan's rooms are only dressed
  if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}
