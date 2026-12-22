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
// an iron wall ladder under a hatch (six wide from hx): two rails, a rung every three rows up from `from`
function ladder(K, hx, from) { K.pole(hx + 0.75, 2, from, RAIL).pole(hx + 3.4, 2, from, RAIL); for (let y = from - 3; y >= 5; y -= 3) K.plat(hx + 1, hx + 3, y, RUNG); lip(K, hx + 1); }
// the back wall of a roofed room: its brick, a far strip along the foot of it, the brick again over the strip's sky
const back = (K, k, strip, dim, W = 40, H = 25, foot = H - 2) => K.wall(k, 0, 0, W - 1, H - 1, dim).band(strip, 1, W - 2, foot, { dim: 0.5 }).wall(k, 0, 0, W - 1, foot - 8, dim, 1);
// the landmark plate's pieces in a room, set by hand, cell by cell (src/plates.js plateHand): [kind, centre column, row, hanging]
const plate = (r, ...cells) => { r.plateHand = {}; cells.forEach((c, i) => { r.plateHand[i + ',0'] = c; }); };
const STD = 2.625;   // the row a standard hangs from under a two-row ceiling
const prize = (r, K, x, y) => (r.prize === 'arms' ? K.ent('chest', x, y, { item: 'arms', id: r.id }) : K.ent('vessel', x - 0.5, y, { what: r.prize, id: r.id }));

// The plan, changed by hand (src/phobos.js calls it once the city has grown). Stove Lane climbs: each shop's east door
// stands higher than its west. The Great Stack's hatches no longer stand in one chimney. The burnt tenement in the ash
// yard is a second way up, to the wayring. And the Chandler's strongroom opens into the coal loft behind a cellar
// grille that the Pennyless Mark opens: the short way back from him, down the stack.
export function planCinder({ relink, join }) {
  relink('cinder_9', 'cinder_8', { fa: 20, fb: 20 }); relink('cinder_8', 'cinder_7', { fa: 20, fb: 20 }); relink('cinder_7', 'cinder_5', { fa: 17, fb: 17 }); relink('cinder_5', 'cinder_4', { fa: 17 });
  relink('cinder_5', 'cinder_g', { hx: 6 }); relink('cinder_g', 'cinder_f', { hx: 30 }); relink('cinder_f', 'cinder_e', { hx: 6 }); relink('cinder_e', 'cinder_d', { hx: 20 });
  relink('cinder_d', 'cinder_c', { hx: 6 }); relink('cinder_c', 'cinder_b', { hx: 6 });
  join('cinder_j', -33, -4, 'cinder_2', -33, -3, { hx: 30 });
  join('cinder_c', -28, -9, 'cinder_i', -27, -9, { fa: 14, fb: 14 }); relink('cinder_5', 'cinder_4', { fb: 17 });
  // ways only ever fallen through: the casting pit's drain into the gatehouse under it, the spirit-barred loft into the font, the font into the wayring, the low vault into the quench trough
  join('cinder_8', -30, -4, 'cinder_1', -30, -3, { hx: 24, drop: true }); join('cinder_m', -29, -10, 'cinder_l', -29, -9, { hx: 12, drop: true }); join('cinder_l', -29, -9, 'cinder_k', -29, -8, { hx: 30, drop: true }); join('cinder_o', -29, -5, 'cinder_7', -29, -4, { hx: 18, drop: true });
}

const ROOM = {
  // The Ash Yard: the hub. Ash to the ankle round the chandlery where the fire began, its iron stair still standing up
  // the shell to the pithead; and west of it the burnt tenement, two floors of it left at two ends of the shell, a
  // joist stub between them, a ladder off the upper to the wayring. The burnt walk the ash; one is still under it.
  cinder_2(r, K) {
    K.skin('ci_clinker_signature', 'ci_ash_drift', 'ci_ceil_charred_beams', 2, 0.26).tone(0.72, IRON, true); r.outdoor = true;
    K.air(1, 0, 87, 22).air(88, 2, 110, 22).air(111, 0, 118, 22);
    K.up(82, 22, 15).solid(97, 8, 108, 9).solid(109, 2, 110, 18); head(K, 98, 100); lip(K, 97);
    K.solid(20, 21, 27, 22).solid(44, 20, 53, 22).solid(41, 22, 43, 22).up(53, 19, 3).solid(56, 17, 65, 18).plat(66, 69, 14, RUNG).solid(70, 11, 75, 12); ladder(K, 70, 11);
    K.plat(40, 43, 17, RUNG).plat(39, 41, 14, 'cip_eave_board').plat(24, 38, 11, 'cip_brick_coping');   // off the ash mound, up the cold hearth's gable end onto its roof
    night(K); K.par('par_pennyless_roofs', 0.45, 20, { dim: 0.42, ground: '#0d0a10' });
    K.wall('ci_charred_planks', 88, 0, 110, 24, 0.7).wall('ci_clinker_signature', 0, 0, 5, 24).wall('ci_clinker_signature', 114, 0, 119, 24);
    K.prop('bgobj/ci_cold_hearth', 32, 23, { dim: 0.25 }).prop('bgobj/ci_gutted_tenement', 67, 23, { dim: 0.3 }).prop('large/lg_chandlery_door', 100, 23, { dim: 0.15 })
      .prop('sc_f_coal_cart', 23, 21).prop('large/lg_ash_yard', 45.5, 20, { dim: 0.1 }).prop('sc_f_rubble_heap', 75, 23).prop('sc_f_burnt_chair_table', 61, 17).prop('sc_f_ash_barrow', 36, 23).prop('sc_f_lamp_post', 80, 23).prop('sc_f_ash_sacks', 12, 23)
      .prop('extras/ex_boot_prints_ash', 30, 23).prop('extras/ex_wheel_ruts_ash', 60, 23).prop('extras/ex_broken_brick_scatter', 72, 23).prop('sc_w_sign_bell', 92, 23).prop('extras/ex_timber_post', 56.5, 23, { dy: 0 }).prop('extras/ex_timber_post', 65, 23).prop('sc_w_cage_lamp', 68, 12).prop('extras/ex_charred_board_ends', 66, 17);
    K.ent('sign', 79, 23, { text: 'THE BURNT CHANDLERY' }).ent('brazier', 38, 23);
    K.ent('chest', 27, 11, { item: 'gold', id: r.id });
    K.candles(14, 67); K.candles(17, 42);
    K.foe('burnt', 62, 23).foe('ashrisen', 32, 23);
    K.foe('pyrebrand', 47, 23);   // a Pyrebrand of the Oathbound walks the burnt yard between the hearth and the tenement
  },
  // The Slag Tip: under the Slag Ridge's trap, a hill of tipped slag filling the room, the ladder off its crest. The way
  // to the Bone Yards east and the Chandler's door west. Quiet: a font on the crest.
  cinder_3(r, K) {
    C(K, 'ci_clinker_bed', 'ci_ceil_brick_barrel', 'ci_slag_blocks'); K.air(1, 2, 38, 22);
    K.up(4, 22, 6, 22).solid(10, 17, 11, 22).solid(12, 14, 13, 22).solid(14, 11, 22, 22).down(23, 11, 12, 22); ladder(K, 17, 11);   // the tippers' stair up the west face to a landing, two benches where the trucks tipped, a long slope where the slag ran
    back(K, 'ci_slag_blocks', 'par_flue_bridge');
    K.prop('sc_f_standpipe', 10.4, 17).prop('sc_f_barrels_two', 34, 23).prop('sc_w_mark_plaque', 4, 9).prop('sc_w_cage_lamp', 30, 8).prop('extras/ex_slag_spatter', 28, 16);
    K.candles(23, 37); K.candles(14, 12.6);   // (none by the west door: its leaf opens onto the stair's foot)
    K.ent('save', 15.5, 11, { id: r.id });
  },
  // The Stack Foot: the top of Stove Lane, under the Great Stack. The lane's floor stands six rows up here; an iron
  // landing on the west wall, one flight down from it, the furnace room's ladder over the landing. A roof-runner has
  // the run of them.
  cinder_5(r, K) {
    C(K, 'ci_iron_floor_plates', 'ci_ceil_flue_ribs'); K.air(1, 2, 38, 16);
    K.solid(1, 8, 12, 9).down(13, 8, 9); ladder(K, 6, 8);
    back(K, 'ci_chimney_breast', 'par_stack_bases', undefined, 40, 25, 17);
    K.prop('extras/ex_cast_iron_column', 4, 17).prop('extras/ex_cast_iron_column', 11.6, 17).prop('large/lg_stack_foot', 28, 17, { dim: 0.15 }).prop('sc_f_coke_baskets', 24, 17).prop('sc_f_tool_lean', 34.5, 17).hang('sc_c_smoke_baffle', 30, 2).prop('sc_w_cage_lamp', 3, 5);
    K.candles(17, 20, 36);
    K.foe('roofrunner', 26, 17);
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
      .prop('sc_f_rail_truck', 88, 17).prop('sc_f_ore_barrow', 98, 17).prop('large/lg_rail_tip', 142.5, 23, { dim: 0.1 }).prop('sc_f_slag_heap', 120, 21).prop('sc_f_clinker_heap', 40, 23).prop('sc_f_lamp_post', 70, 23).prop('sc_f_lamp_post', 150, 23).prop('sc_f_hoist_post', 132, 23)
      .prop('extras/ex_clinker_scatter', 64, 23).prop('extras/ex_slag_spatter', 112, 23).prop('extras/ex_gantry_post', 84, 23, { layer: 'back' }).prop('extras/ex_gantry_post', 98, 23, { layer: 'back' });
    K.ent('sign', 12, 23, { text: 'THE SLAG RIDGE' }).ent('brazier', 42, 23).ent('brazier', 128, 23);
    K.ent('chest', 153, 23, { item: 'gold', id: r.id }).ent('sign', 100, 17, { text: 'THE CHANDLER\'S ROOF IS UNDER THIS RAIL. HE HEARS WHO WALKS IT.' });
    K.foe('pitchlobber', 53, 17).foe('burnt', 90, 23).foe('emberadept', 120, 21);
    r.scen = { type: 'ambush', title: 'THE PENNYLESS', text: 'EVERY SHED DOOR IS BARRED BEHIND THEM. CUT DOWN THE PENNYLESS.', waves: [[at('burnt', 68, 23), at('burnt', 110, 23)], [at('pitchlobber', 80, 17), at('snatcher', 66, 23), at('pitchlobber', 100, 17)], [at('emberadept', 92, 23, { elite: true }), at('burnt', 74, 23), at('roofrunner', 112, 23)]] };
  },
  // The Quench House: the lane comes in on the troughs' kerb, drops into the long trough the hot iron went into, and
  // climbs out of it up the wet steps to the stack. The burnt lie in the trough.
  cinder_7(r, K) {
    C(K, 'ci_brick_on_edge', 'ci_ceil_iron_purlins', 'ci_quench_wet'); K.air(1, 2, 38, 22).solid(1, 20, 11, 22).up(23, 22, 6, 22).solid(29, 17, 38, 22).plat(10, 25, 14, 'cip_rib_walkway').pole(10.2, 2, 14, RAIL).pole(25.3, 2, 14, RAIL); plate(r, [['window', 34, 17]]);   // the pipe walk over the troughs: seen from the west door, reached from the east bank
    back(K, 'ci_quench_wet', 'par_tank_pipes');
    K.prop('large/lg_trough_set', 17, 23, { dim: 0.4 }).prop('sc_f_quench_tub', 34, 17).prop('sc_f_hand_pump', 8, 20).prop('sc_x_bucket_tongs', 21, 23).prop('sc_w_drain_spout', 12, 14).hang('sc_c_tongs_hang', 16.5, 2).hang('sc_c_ladle_rail', 8, 2).prop('extras/ex_quench_puddle', 19, 23);
    K.candles(20, 3); K.candles(17, 36);
    K.ent('chest', 12, 14, { item: 'gold', id: r.id });
    K.foe('burnt', 14, 23).foe('burnt', 21, 23);
  },
  // The Casting Floor: the pit of moulds between the two banks of the lane, the slag pans hung over it on their
  // chains, the furnace cold behind. Through the pit or over the pans; the first time across, the Fire Adept in the
  // pit lights the furnace again.
  cinder_8(r, K) {
    C(K, 'ci_scorched_planks', 'ci_ceil_hoist_joists', 'ci_firebrick_lining'); K.air(1, 2, 38, 22).solid(1, 20, 9, 22).solid(30, 20, 38, 22); plate(r, []);
    hung(K, 12, 17, 17, 'cip_chain_slag_pan'); hung(K, 22, 27, 16, 'cip_chain_slag_pan'); trap(r, 24, 'cip_chain_grating');
    back(K, 'ci_firebrick_lining', 'par_casting_shed');
    K.prop('large/lg_casting_floor', 17, 23, { dim: 0.55 }).prop('sc_f_crucible_stand', 34, 20).prop('sc_f_spoon_stand', 5, 20).prop('sc_w_furnace_mouth', 19.7, 17).prop('sc_x_cut_tub_ladle', 27, 23).prop('sc_w_flue_hood', 19.7, 18).pole(20.05, 2, 12.6, RAIL).hang('sc_c_hoist_block', 25, 2);
    K.candles(20, 3, 37);
    K.foe('emberadept', 19, 23);
    r.scen = { type: 'vigil', title: 'THE POUR', text: 'THE FURNACE IS LIT. OUTLAST WHAT COMES TO THE POUR.', time: 1500, pool: ['burnt', 'pitchlobber', 'burnt'], points: [P(11, 23), P(15, 17), P(25, 16)], max: 3, every: 90 };
  },
  // The Smithy: two cold anvils on their stumps, and at the east end the forge on its raised hearth floor, three
  // steps up: the lane begins to climb. Two burnt walkers still at their work.
  cinder_9(r, K) {
    C(K, 'ci_coke_breeze', 'ci_ceil_charred_beams'); K.air(1, 2, 38, 22).solid(10, 22, 12, 22).solid(17, 21, 19, 22).up(23, 22, 3, 22).solid(26, 20, 38, 22);
    hung(K, 13, 17, 18, 'cip_chain_skip'); hung(K, 21, 24, 15, 'cip_chain_hoist'); K.plat(26, 34, 12, 'cip_shed_roof'); plate(r, [['standard', 9.875, STD]]);   // the smith's hoist, and by it the roof of his forge
    back(K, 'ci_soot_fans', 'par_bellows_houses');
    K.prop('large/lg_forge_bay', 31, 20, { dim: 0.15 }).prop('sc_f_swage_block', 11, 22).prop('sc_f_swage_block', 18, 21).prop('sc_f_grindstone', 6, 23).prop('sc_w_wall_bellows', 22.6, 16).prop('sc_f_foot_bellows', 33, 20).hang('sc_c_tongs_hang', 19.2, 2).hang('sc_c_hang_lamp', 4, 2);
    K.candles(23, 3); K.candles(20, 37);
    K.ent('chest', 32, 12, { item: 'gold', id: r.id });
    K.foe('burnt', 14, 23).foe('burnt', 27, 20);
  },
  // The Pithead: the west end of Stove Lane, the coal chute down to the ash yard. The first pitch-thrower, alone, behind
  // his coal.
  cinder_a(r, K) {
    C(K, 'ci_coaldust_flags', 'ci_ceil_hoist_joists', 'ci_strapped_shed'); K.air(1, 2, 38, 22).solid(26, 20, 33, 22).solid(24, 22, 25, 22).solid(34, 22, 35, 22); trap(r, 17); plate(r, [['standard', 6, STD, 832]]); r.calm = [[1, 19, 11, 23]];
    back(K, 'ci_strapped_shed', 'par_coal_yard');
    K.prop('bgobj/ci_pithead', 20, 23, { dim: 0.3 }).prop('sc_f_coal_heap', 29, 20).prop('sc_f_coal_sacks', 8, 23).prop('sc_x_shovel_heap', 12, 23).hang('sc_c_coal_basket', 20, 2).hang('sc_c_hoist_block', 14, 2);
    K.candles(23, 4); K.candles(22, 34.5);   // the east one on the step: the door opens onto the floor beyond it
    K.prop('extras/ex_coal_dust_smear', 25, 22).prop('sc_x_coke_basket', 32, 20);
    K.foe('pitchlobber', 27, 20);
  },
  // The Flue Bridge: the cap of the Great Stack, the door out onto the Slag Ridge. A Fire Adept warms himself on the
  // flue run between the coal loft's trap and the door.
  cinder_b(r, K) {
    C(K, 'ci_iron_floor_plates', 'ci_ceil_flue_ribs', 'ci_ribbed_plate'); K.air(1, 2, 38, 22).solid(1, 2, 38, 8).solid(17, 20, 25, 22).solid(15, 22, 16, 22).solid(26, 22, 27, 22).solid(30, 21, 33, 22); trap(r, 6); plate(r, [['standard', 9.875, STD], ['standard', 30.125, STD, 832]]);
    back(K, 'ci_ribbed_plate', 'par_smoke_plumes');
    K.prop('sc_f_flue_run', 21, 20).prop('sc_f_stoker_stove', 31.5, 21).prop('sc_w_louvre_vent', 15.5, 15).prop('sc_x_ash_pail_scoop', 35, 23).hang('sc_c_flue_hood', 21, 9);
    K.candles(23, 3, 37);
    K.foe('emberadept', 21, 20);
  },
  // The Coal Loft: the stack's bunker. In at the foot of it; a ramp of coal to its bank, a girder back across the
  // loft to the ladder. On the bank, a cellar grille: the Chandler's strongroom is behind it. Quiet: the font is west.
  cinder_c(r, K) {
    C(K, 'ci_coke_breeze', 'ci_ceil_iron_purlins'); K.air(1, 2, 38, 22).up(23, 22, 9, 22).solid(32, 14, 38, 22).solid(37, 2, 37, 8);
    hung(K, 9, 30, 11, 'cip_girder_deck'); ladder(K, 6, 11); trap(r, 6); plate(r, []); r.calm = [[25, 8, 31, 11]];   // the girder's east end is where he lands off the bank
    r.bars.push({ kind: 'phobos', look: 'gCellar', needs: 'ph_pennyless', text: 'A CELLAR GRILLE, AND THE PENNYLESS MARK CHALKED ON IT. THEY OPEN IT TO A FRIEND.', x0: 37, y0: 9, x1: 37, y1: 13 }); for (let y = 9; y <= 13; y++) r.bm[y * r.w + 37] = 1;
    back(K, 'ci_tarred_boards', 'par_coke_ovens');
    K.prop('sc_f_coal_heap', 34, 14).prop('sc_f_coke_baskets', 14, 23).prop('sc_f_coal_sacks', 18, 23).prop('sc_x_coal_scatter', 21, 23).hang('sc_c_coal_basket', 34, 2).prop('extras/ex_pennyless_mark', 35.5, 11);
    K.candles(23, 3);
  },
  // The Dampers: the flue's great plates, slid in from either wall to choke the draught. The lower from the west, the
  // upper from the east; round their ends is the way up. A wayring west, a bricked door east.
  cinder_d(r, K) {
    C(K, 'ci_iron_floor_plates', 'ci_ceil_flue_ribs', 'ci_ribbed_plate'); K.air(1, 2, 38, 22);
    K.solid(1, 17, 26, 17).solid(13, 11, 38, 12).down(27, 17, 6).solid(1, 14, 9, 16);   // an open iron flight off the lower plate's end ladder(K, 6, 14); trap(r, 20);
    back(K, 'ci_sheet_iron', 'par_hoist_chains');
    K.prop('sc_w_iron_patch', 20, 15).prop('sc_f_tar_barrel', 34.4, 23).prop('sc_x_slag_blocks', 28.5, 23).prop('sc_w_louvre_vent', 30, 8).hang('sc_c_chain_hook', 20, 2).hang('sc_c_smoke_baffle', 30, 2).prop('extras/ex_rust_run_hasp', 26.5, 21).prop('extras/ex_soot_streak_flue', 14, 16);
    K.candles(23, 4, 12); K.candles(11, 36);
    K.ent('chest', 36, 11, { item: 'gold', id: r.id });
    K.foe('slagmane', 17, 11);
    K.foe('burnt', 28, 11);
  },
  // The Gutted Floors: a tenement the stack was built through, two burnt floors with holes in them and the rubble under
  // the holes. A ward burns on the last of the chandler's candles.
  cinder_e(r, K) {
    r.stairKeep = [[28, 5, 32, 10]];   // the stair up keeps off the bricked window
    C(K, 'ci_scorched_planks', 'ci_ceil_charred_beams', 'ci_charred_planks'); K.air(1, 2, 38, 22);
    K.solid(1, 17, 27, 18).solid(34, 17, 38, 18).solid(29, 20, 33, 22).solid(11, 11, 38, 12).solid(1, 11, 4, 12).solid(6, 14, 9, 16); ladder(K, 20, 11); trap(r, 6); plate(r, []);   // (no storey here is tall enough for a bay of the plate)
    back(K, 'ci_spalled_render', 'par_gutted_tenement');
    K.prop('sc_f_rubble_heap', 31, 20).prop('sc_f_burnt_chair_table', 22, 17).prop('sc_x_brick_pile', 8, 14).prop('sc_f_barrel', 36, 17).prop('sc_w_window_bricked', 30, 9).hang('sc_c_rafter_end', 8, 2).hang('sc_c_soot_web', 34, 2);
    K.candles(23, 14, 24); K.candles(17, 3, 20); K.candles(11, 14, 30);
    K.ent('chest', 37, 11, { item: 'gold', id: r.id });
    K.foe('burnt', 16, 17).foe('pitchlobber', 34, 11);
    r.scen = { type: 'snuff', title: 'THE CHANDLER\'S CANDLES', text: 'A WARD BURNS ON THE LAST OF HIS CANDLES. PUT OUT EVERY ONE.', pool: ['burnt', 'snatcher'], points: [P(18, 23), P(24, 17), P(30, 11)], max: 3, every: 110 };
  },
  // The Skip Shaft: the stack's hoist is the way up: off the ore truck onto the skip, a slag pan, the hoist's girder deck,
  // and the stair off that. A knife-thrower on the ore truck in the middle of the floor.
  cinder_f(r, K) {
    C(K, 'ci_iron_floor_plates', 'ci_ceil_hoist_joists', 'ci_ribbed_plate'); K.air(1, 2, 38, 22).solid(17, 20, 23, 22); trap(r, 30); plate(r, [['standard', 31.5, STD]]);
    hung(K, 12, 16, 17, 'cip_chain_skip'); hung(K, 19, 23, 14, 'cip_chain_slag_pan'); hung(K, 6, 16, 11, 'cip_girder_deck'); ladder(K, 6, 11);   // off the ore truck: the skip, a pan, the hoist's girder deck and the stair off it
    r.calm = [[12, 12, 23, 17]];   // the skip and the pan are his to land on
    back(K, 'ci_ribbed_plate', 'par_derrick_skip');
    K.prop('sc_f_rail_truck', 20, 20).prop('sc_f_ore_barrow', 27, 23).prop('sc_w_ring_chain', 37, 16).hang('sc_c_hoist_block', 25.5, 2);
    K.candles(23, 3, 37);
    K.ent('chest', 22, 14, { item: 'arms', id: r.id });
    K.foe('knifeman', 20, 20);
  },
  // The Furnace Room: the foot of the Great Stack, its furnace banked against the east wall in firebrick: a bench, the
  // stokers' flight up to the charging floor, the skip shaft's stair off that.
  cinder_g(r, K) {
    C(K, 'ci_brick_on_edge', 'ci_ceil_brick_barrel', 'ci_firebrick_lining'); K.air(1, 2, 38, 22);
    K.solid(21, 20, 38, 22).up(24, 19, 6, 22).solid(30, 14, 38, 22); ladder(K, 30, 14); trap(r, 6); plate(r, [['standard', 5, STD]]);   // a bench, the stokers' flight, the charging floor
    back(K, 'ci_firebrick_lining', 'par_smelter_row');
    K.prop('large/lg_smelter_furnace', 13, 23, { dim: 0.3 }).prop('sc_f_clay_bin', 5, 23).hang('sc_c_ladle_rail', 14, 2).prop('sc_f_tuyere_stand', 36.5, 14);
    K.candles(23, 19); K.candles(20, 22); K.candles(14, 37.4);
    K.foe('slagmane', 22, 20);   // the furnace's own beast, on the bench of the bank, off the hatch he comes up through
  },
  // The Tenement Wayring: the top floor of the burnt tenement, the ring where its hearth stood, the trap down into the
  // shell.
  cinder_j(r, K) {
    C(K, 'ci_scorched_planks', 'ci_ceil_charred_beams', 'ci_charred_planks'); K.air(1, 2, 38, 22).solid(1, 2, 38, 10).solid(6, 22, 16, 22); trap(r, 30);
    back(K, 'ci_spalled_render', 'par_rafter_ruins');
    K.prop('sc_f_burnt_chair_table', 22, 23).prop('sc_w_window_bricked', 20, 17).prop('extras/ex_cobweb_corner', 2, 12).prop('sc_f_barrel', 36, 23);
    K.ent('warp', 10.5, 22, { id: r.id });
  },
};
// a generated room entered by a door above its floor: a landing under the door and a brick stair down from it
const steps = (r, K) => { for (const l of r.links) { const f = l.j * 25 + l.f, n = K.H - 2 - f; if (n <= 0 || n > 12) continue; if (l.dir === 'W') K.solid(1, f, 4, K.H - 3).down(5, f, n, K.H - 3); else if (l.dir === 'E') K.solid(K.W - 5, f, K.W - 2, K.H - 3).up(K.W - 5 - n, K.H - 3, n, K.H - 3); } };
const lowVault = (r, K, y = 9) => { const open = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!open.some((h) => x >= h && x <= h + 5)) K.solid(x, 2, x, y); };
const DRESS = {
  save: (K, r) => { lowVault(r, K, 9); back(C(K, 'ci_brick_on_edge', 'ci_ceil_brick_barrel'), 'ci_rubble_quoins', 'par_lane_leantos').prop('sc_f_standpipe', 6, 23).prop('sc_f_burnt_chair_table', 25, 23).hang('sc_c_hang_lamp', 22, 10); },
  warp: (K, r) => { lowVault(r, K, 7); back(C(K, 'ci_slag_setts', 'ci_ceil_brick_barrel'), 'ci_slag_blocks', 'par_stack_stumps', 0.55).prop('sc_w_louvre_vent', 8, 15).prop('sc_f_tar_barrel', 25, 23); },
  relic: (K, r) => { lowVault(r, K, 8); steps(r, K); back(C(K, 'ci_brick_on_edge', 'ci_ceil_flue_ribs'), 'ci_firebrick_lining', 'par_kiln_stacks', 0.55).prop('sc_f_tar_barrel', 16, 23).prop('sc_f_coke_baskets', 30, 23).prop('sc_f_ash_sacks', 34, 23).prop('extras/ex_pennyless_mark', 3, 18); },
  secret: (K, r) => { if (r.gate !== 'high') lowVault(r, K, r.gate === 'slide' ? 13 : 10); back(C(K, 'ci_clinker_bed', 'ci_ceil_charred_beams', 'ci_charred_planks'), r.gate === 'spirit' ? 'ci_sheet_iron' : 'ci_halfbrick_slits', r.gate === 'high' ? 'par_hoist_chains' : 'par_rafter_ruins').prop('extras/ex_cobweb_corner', 3, r.gate === 'high' ? 6 : 15).prop(r.gate === 'slide' ? 'sc_f_coal_sacks' : 'sc_f_rubble_heap', 34, 23); },
  vest: (K, r) => (lowVault(r, K, 9), steps(r, K), plate(r, [['window', 10, K.H - 2], ['rose', 29.8, K.H - 2]], []), back(C(K, 'ci_slag_setts', 'ci_ceil_brick_barrel'), 'ci_arch_springers', 'par_pennyless_arch', undefined, K.W, K.H)).prop('sc_f_lamp_post', 14, K.H - 2).prop('sc_f_lamp_post', K.W - 10, K.H - 2)
    .prop('sc_w_mark_plaque', 20, 12).prop('sc_w_ring_chain', K.W - 20, 12).prop('sc_f_tar_barrel', 18, K.H - 2).hang('sc_c_hang_lamp', 26, 10).hang('sc_c_chain_hook', K.W - 26, 10)
    .prop('large/lg_sally_corner', 49, K.H - 2, { dim: 0.2 }),
  // the Chainmarket's side is the stove lane's own end: a stove under its flue hood, the coal wagon by the hopper, one bay of the plate
  vest4: (K, r) => (lowVault(r, K, 9), steps(r, K), plate(r, [], [['rose', 50, K.H - 2]]), back(C(K, 'ci_slag_setts', 'ci_ceil_brick_barrel'), 'ci_soot_fans', 'par_eaves_tools', undefined, K.W, K.H))
    .prop('large/lg_stove_lane', 23, K.H - 2, { dim: 0.2 }).prop('large/lg_coal_wagon_yard', 70, K.H - 2, { dim: 0.2 }).prop('sc_f_crate_stack', 33, K.H - 2).prop('sc_w_tally_board', 44, 12).hang('sc_c_hang_lamp', 56, 10).hang('sc_c_chain_hook', 14, 10),
  boss: (K, r) => (r.plateHand = { '0,0': [['standard', 5, STD], ['standard', 29, STD, 832]] }, back)(C(K, 'ci_scorched_planks', 'ci_ceil_charred_beams').platKind('cip_charred_beam'), 'ci_charred_planks', 'par_chandlery_gable', 0.7, K.W, K.H)
    .hang('sc_c_rafter_end', 20, 2).hang('sc_c_rafter_end', K.W - 20, 2),
};

export function buildCinder(r, inside) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  inside(r);   // the Burnt Chandler lays his own ground; the plan's rooms are only dressed
  const d = DRESS[r.id === 'cinder_4' ? 'vest4' : r.kind]; if (d) d(kit(r), r);
}
