// Barracks Ward of Phobos, laid out whole by hand (its plan too: `layBarracks`). The soldiers' quarter behind the curfew
// gate: the Drill Yard (the hub), the Long Barrack Room and the Mess Hall over it, the Curtain Walk over those and the
// Bell Tower up to the Charnel Postern; the Stables east to the Parade Gate; the General's Stair down to his door and
// the parade ground where Varkoth keeps the curfew; the Quartermaster's Stores under the yard and the Powder Cellar
// under them, shut by a grille his seal opens. Scrubbed slate-grey stone, pale deal, lime-wash, chalked gravel.
// Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Art: docs/BARRACKS_ART.md. `inside` is the city's indoor builder.
import { TILE } from '../rooms.js';
import { shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';

const RUNG = 'bkp_scaffold_plank', STONE = ['#a8acb4', '#7c808c', '#54586a', '#34374a', '#1c1d2a'];
const RAIL = ['#1c1d2a', '#6a5a44', '#a89878', '#6a5a44', '#3c342c', '#1c1d2a'], CHAIN = ['#34374a', '#a8acb4', '#34374a'];
const B = (K, floor = 'bk_bunk_boards', ceil = 'bk_ceil_joists', fill = 'bk_stone_flemish') => K.skin(fill, floor, ceil, 2, 0.26).fog('#0c0d12').tone(0.7, STONE, true);
const yard = (r, K, floor = 'bk_gravel_chalk', fill = 'bk_stone_english_band') => { K.skin(fill, floor, 'bk_ceil_gate', 2, 0.26).tone(0.7, STONE, true); r.outdoor = true; return K; };
const night = (K, mid = 'par_sil_roofs', near = 'par_sil_flagstaffs') => K.par(mid, 0.16, 56, { ground: '#0c0d12' }).par(near, 0.45, 20, { dim: 0.42, ground: '#0c0d12' });
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = 'bkp_well_curb', y = r.h - 2) => { r.pl[x0 + ',' + y] = kind; };
const hung = (K, x0, x1, y, kind, top = 2) => K.pole(x0 + 0.1, top, y, CHAIN).pole(x1 + 0.4, top, y, CHAIN).plat(x0, x1, y, kind);
const lip = (K, hx) => K.plat(hx, hx + 1, 2, RUNG);
function ladder(K, hx, from, top = 2) { K.pole(hx + 0.75, top, from, RAIL).pole(hx + 3.4, top, from, RAIL); for (let y = from - 3; y >= top + 3; y -= 3) K.plat(hx + 1, hx + 3, y, RUNG); if (top === 2) lip(K, hx + 1); }
// a doorway on a back wall: the library's frame over a dark way in (the frame alone lets the wall show through it)
const doorway = (K, x, y, frame = 'timber') => K.wall('bk_stone_flemish', x - 1, y - 5, x + 1, y - 1, 0.93).prop('extras/ex_door_frame_' + frame, x + 0.5, y, { dim: 0.2 });
// a timber post under a deck on row `top`: the library's post, and its upright carried on to the deck's soffit
const post = (K, x, y = 23, top = 14) => K.pole(x - 0.625, top + 1, y - 6, RAIL).pole(x - 0.375, top + 1, y - 6, RAIL).prop('extras/ex_timber_post', x, y);
const back = (K, k, strip, dim, W = 40, H = 25, foot = H - 2) => K.wall(k, 0, 0, W - 1, H - 1, dim).band(strip, 1, W - 2, foot, { dim: 0.5 }).wall(k, 0, 0, W - 1, foot - 8, dim, 1);

// The plan (src/phobos.js calls it in place of growing the district). Already set down: the curfew gatehouse
// (barracks_1), the hub (barracks_2), and the three rooms other districts' gates open off: the Parade Gate east
// (barracks_3), the Charnel Postern north (barracks_4), the General's Door south (barracks_5). Map cells x -19..-11,
// y -4..4. Rooms are made in this order, so their names do not move.
export function layBarracks({ A, room, join, relink }) {
  const bunk = room(-17, 0, 2, 1), mess = room(-15, 0, 2, 1), walk = room(-17, -1, 4, 1), bell = room(-16, -3, 1, 2), stab = room(-13, 1, 2, 1);   // 6 7 8 9 a
  const qm = room(-17, 2, 2, 1), powder = room(-16, 3, 1, 1), stair = room(-12, 2, 1, 2);                                                         // b c d
  const arena = room(-15, 3, 3, 2, 'boss'), relic = room(-16, 4, 1, 1, 'relic', { side: 'E', gives: A.gives });                                    // e f
  const warp1 = room(-18, 0, 1, 1, 'warp', { side: 'E' }), save1 = room(-13, 0, 1, 1, 'save', { side: 'W' }), warp2 = room(-11, 3, 1, 1, 'warp', { side: 'W' }), save2 = room(-11, 4, 1, 1, 'save', { side: 'W' });   // g h i j
  const s1 = room(-18, 2, 1, 1, 'secret', { side: 'E', gate: 'fake', prize: 'life' }), s2 = room(-17, -3, 1, 1, 'secret', { side: 'E', gate: 'dark', prize: 'mana' }), s3 = room(-15, -2, 1, 1, 'secret', { side: 'W', gate: 'high', prize: 'arms' });   // k l m
  const hub = { id: 'barracks_2' }, gate = { id: 'barracks_3' }, charnel = { id: 'barracks_4' }, door = { id: 'barracks_5' };
  Object.assign(A, { arena, relic, approach: door, warp: warp1 });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o);
  relink('chainmarket_3', 'barracks_1', { fb: 11 });   // the weigh house's tally gallery comes in on a landing of the curfew gatehouse
  J(hub, -16, 1, bunk, -16, 0, { hx: 26 }); J(hub, -14, 1, mess, -14, 0, { hx: 14 }); J(hub, -17, 1, qm, -17, 2, { hx: 20 }); J(hub, -14, 1, stab, -13, 1); J(stab, -12, 1, gate, -11, 1);
  J(bunk, -16, 0, mess, -15, 0); J(warp1, -18, 0, bunk, -17, 0); J(mess, -14, 0, save1, -13, 0);
  J(bunk, -17, 0, walk, -17, -1, { hx: 8 }); J(mess, -15, 0, walk, -15, -1, { hx: 30 }); J(walk, -16, -1, bell, -16, -2, { hx: 20 });
  J(bell, -16, -3, charnel, -16, -4, { hx: 2 }); J(s2, -17, -3, bell, -16, -3, { fb: 17 }); J(bell, -16, -2, s3, -15, -2);
  J(stab, -12, 1, stair, -12, 2, { hx: 32 }); J(stair, -12, 3, door, -12, 4, { hx: 8 }); J(stair, -12, 3, warp2, -11, 3);
  J(save1, -13, 0, stab, -13, 1, { hx: 28 }); J(warp2, -11, 3, save2, -11, 4, { hx: 28 }); J(warp1, -18, 0, { id: 'barracks_1' }, -18, 1, { hx: 6 }); relink('barracks_5', 'dukesrow_4', { hx: 30 });   // the font over the hay loft; the General's wayring over his font; the yard's wayring over the gatehouse
  J(arena, -13, 4, door, -12, 4); J(door, -12, 4, save2, -11, 4); J(relic, -16, 4, arena, -15, 4);
  J(powder, -16, 3, relic, -16, 4, { hx: 28 }); J(qm, -16, 2, powder, -16, 3, { hx: 6 }); J(s1, -18, 2, qm, -17, 2);   // the short way back from Varkoth: his strongroom, the powder cellar, the stores, the yard
}

const ROOM = {
  // The Drill Yard: the hub. Chalked gravel between the barrack front and the bell frame. West, the kerb stair on its
  // piers to the barrack gallery and its hatch; the butts and the quintain in the middle; east, the bell frame's decks
  // up to the mess hall's. The stores' flap by the gate. The first of the Iron Ward stands his watch here; the first
  // time across, the curfew is called.
  barracks_2(r, K) {
    yard(r, K, 'bk_guard_slabs'); K.air(1, 0, 158, 22);
    K.up(45, 22, 9).solid(54, 14, 76, 14); ladder(K, 66, 14); trap(r, 20, 'bkp_well_curb');                                 // the barrack block's outside stair to its gallery (a flight, never blocks to hop)
    K.solid(28, 21, 34, 22).solid(88, 21, 92, 22).solid(110, 21, 114, 22);   // a mounting block before the guardroom: the first thing the yard shows him, and the swordsman's
    K.up(124, 22, 9).solid(133, 14, 141, 14); ladder(K, 134, 14);                                                           // the mess hall's outside stair
    night(K, 'par_sil_roofs', 'par_sil_flagstaffs');
    K.wall('bk_stone_flemish', 0, 0, 5, 24).wall('bk_stone_flemish', 154, 0, 159, 24).wall('bk_officers_chipped', 44, 0, 82, 24, 0.66).wall('bk_brick_stretcher', 122, 0, 153, 24, 0.66);
    doorway(K, 60, 14, 'studded'); doorway(K, 58, 23); doorway(K, 70, 23); doorway(K, 137, 14, 'studded'); doorway(K, 146, 23);
    K.prop('sc_w_shutter_window', 72, 10).prop('sc_w_shutter_window', 64, 20)
      .prop('sc_w_shutter_window', 128, 8).prop('sc_w_shutter_window', 151, 11).prop('extras/ex_mess_window_glow', 138, 21)
      .prop('bgobj/bk_drill_shed', 100, 23, { dim: 0.3 }).prop('bgobj/bk_flagstaff', 84, 23, { dim: 0.15 }).prop('bgobj/bk_sentry_post', 10, 23, { dim: 0.25 }).prop('bgobj/bk_guardroom', 32, 23, { dim: 0.3 })
      .prop('sc_f_target_butt', 90, 21).prop('sc_f_target_butt', 112, 21).prop('sc_f_quintain', 101, 23).prop('sc_f_drill_post', 96, 23).prop('sc_f_drill_post', 106, 23).prop('sc_f_chalk_bucket', 82, 23).prop('sc_f_stone_trough', 118, 23).prop('sc_f_lantern_post', 40, 23).prop('sc_f_lantern_post', 150, 23).prop('sc_f_boot_bench', 14, 23)
      .prop('extras/ex_chalk_drill_line', 98, 23).prop('extras/ex_chalk_circle_cross', 104, 23).prop('extras/ex_boot_scuff_arcs', 116, 23).prop('extras/ex_gravel_drag', 36, 23);
    K.ent('sign', 80, 23, { text: 'THE DRILL YARD' }).ent('brazier', 42, 23).ent('brazier', 120, 23);
    K.foe('vowblade', 62, 14);
    post(K, 55); post(K, 75.5); post(K, 133.5); post(K, 141);
    K.foe('ironsword', 31, 21).foe('redbow', 107, 23);
    r.scen = { type: 'ambush', title: 'CURFEW', text: 'THE CURFEW IS CALLED AND THE GATES ARE SHUT. CUT DOWN THE WARD.', waves: [[at('redspear', 40, 23), at('redspear', 118, 23)], [at('redshield', 84, 23), at('redbow', 75, 14), at('redsword', 116, 23)], [at('sergeant', 100, 23, { elite: true }), at('redspear', 36, 23), at('redspear', 120, 23)]] };
  },
  // The Parade Gate: the way out of the ward to the Castle Approach. The portcullis gallery on its chains over the
  // roadway, one stair to it; a crossbow on the gallery over the shield in the gate.
  barracks_3(r, K) {
    B(K, 'bk_gate_ruts', 'bk_ceil_gate', 'bk_gate_rusticated'); K.air(1, 2, 38, 22).solid(1, 2, 38, 4).up(4, 22, 9); hung(K, 13, 28, 14, 'bkp_chain_gallery', 5);
    back(K, 'bk_gate_rusticated', 'par_gatehouse');
    K.prop('sc_f_sentry_box', 16, 23).prop('sc_f_sentry_box', 32, 23).prop('sc_w_banner_bracket', 34, 14).prop('sc_w_lantern_bracket', 6, 17).prop('sc_w_lantern_bracket', 36, 17).prop('extras/ex_wheel_ruts', 24, 23).prop('sc_f_cresset', 14, 14);
    K.candles(23, 37);
    K.ent('sign', 20, 23, { text: 'THE PARADE GATE. IT WANTS GENERAL VARKOTH\'S SEAL.' });
    K.ent('chest', 27, 14, { item: 'gold', id: r.id });
    K.foe('redshield', 27, 23).foe('redbow', 20, 14);
  },
  // The Charnel Postern: the top of the bell tower, the ward's back way through the curfew wall to the Bone Yards. A
  // stepped guard platform under the postern's hatch, watched by the Pestwarden.
  barracks_4(r, K) {
    B(K, 'bk_wallwalk_flags', 'bk_ceil_vault', 'bk_rubble_through'); K.air(1, 2, 38, 22).up(8, 22, 9, 22).solid(17, 14, 38, 22); ladder(K, 19, 14); trap(r, 2, 'bkp_loft_trap_ladder_step');   // a stone stair up to the guard platform (never blocks to hop)
    back(K, 'bk_rubble_through', 'par_wall_walk', undefined, 40, 25, 14);
    K.prop('sc_f_cresset', 33, 14).prop('sc_w_barred_slit', 24, 9).prop('sc_w_barred_slit', 29, 9).prop('sc_w_rush_bracket', 6, 17);
    K.ent('vessel', 35.5, 14, { what: 'mana', id: r.id });   // what the Ashwardens left on the sill: the tower pays for the climb
    K.foe('pestwarden', 29, 14);
    K.ent('sign', 24, 14, { text: 'THE CHARNEL POSTERN. THE ASHWARDENS\' GATE: SHUT SINCE THEIR KEY WAS TAKEN.' });
  },
  // The General's Door: quiet. The gallery under the stair's trap and one flight down from it, his colours, the font
  // through the east door, the garden postern in the floor, and his door west.
  barracks_5(r, K) {
    B(K, 'bk_guard_slabs', 'bk_ceil_vault', 'bk_officers_chipped'); K.air(1, 2, 38, 22).solid(1, 14, 16, 14).down(17, 14, 9); ladder(K, 8, 14); trap(r, 30);
    back(K, 'bk_officers_chipped', 'par_officers_row');
    K.prop('sc_w_banner_bracket', 11, 22).prop('sc_w_banner_bracket', 34, 14).prop('sc_f_flag_chest', 13, 23).prop('sc_f_lectern', 8, 23).prop('sc_w_lantern_bracket', 28, 12); post(K, 5); post(K, 15.5);
    K.candles(23, 6, 37);
  },
  // The Long Barrack Room: bunks under a low ceiling, the trap up from the yard at its east end, and at the west the
  // tall bay of the blanket loft over the door, climbed by a foot locker and a bunk top, with the ladder to the wall-walk.
  barracks_6(r, K) {
    B(K, 'bk_bunk_boards', 'bk_ceil_joists', 'bk_stone_flemish'); K.air(1, 2, 78, 22).solid(34, 2, 78, 8).solid(1, 14, 20, 14).down(21, 14, 9); ladder(K, 8, 14); trap(r, 66);   // the blanket loft's own stair (never a locker and a shelf to hop)
    back(K, 'bk_bunk_pegwall', 'par_block_far', undefined, 80);
    // The kit loft runs on above the bunks. Cross the watch from the west,
    // or spring off the woodpile to get back to the ladder from the east.
    K.plat(33, 42, 17, 'bkp_barrack_gallery').pole(33.2, 17, 23, RAIL).pole(42.1, 17, 23, RAIL)
      .plat(44, 47, 20, 'bkp_woodpile_top').pole(44.1, 20, 23, RAIL).pole(47.1, 20, 23, RAIL).prop('sc_f_drum_stool', 35, 17).prop('sc_f_sack_stack', 45.5, 23);
    K.prop('sc_w_bunk_pair', 52, 22).prop('sc_w_bunk_pair', 60, 22).prop('sc_w_bunk_pair', 68, 22).prop('sc_w_hung_blanket', 56, 14).prop('sc_f_kitbag_pair', 13, 23).prop('sc_f_boot_rack', 37, 23).prop('sc_f_boot_bench', 74, 23)
      .prop('sc_f_sack_stack', 5, 14).prop('sc_f_sack_stack', 16, 14).hang('sc_c_oil_lamp', 44, 9).hang('sc_c_oil_lamp', 62, 9).prop('sc_f_stool', 56, 23);
    post(K, 20);
    K.candles(23, 4, 49);
    K.foe('redshield', 38, 23).foe('redsword', 52, 23);
  },
  // The Mess Hall: the long table, the serving counter, and off the counter the pot gallery on its chains and the long
  // ladder to the wall-walk. The first standard-bearer eats alone.
  barracks_7(r, K) {
    r.stairKeep = [[26, 2, 27, 16], [38, 2, 39, 16]];   // the stair up from the gallery keeps off the chains it hangs by
    B(K, 'bk_mess_planks', 'bk_ceil_kingpost', 'bk_brick_stretcher'); K.air(1, 2, 78, 22).solid(10, 21, 24, 22).solid(40, 20, 48, 22); hung(K, 26, 38, 17, 'bkp_chain_gallery'); ladder(K, 30, 17); trap(r, 54);
    back(K, 'bk_mess_dado', 'par_mess_front', undefined, 80);
    K.prop('sc_f_mess_bench', 12.5, 21, { dim: 0.2 }).prop('sc_f_mess_bench', 21.5, 21, { dim: 0.2 }).prop('sc_f_mess_table', 17, 21, { dim: 0.2 }).prop('sc_w_timetable', 3.2, 17).prop('sc_f_barrel_pair', 73.5, 23).prop('sc_f_sack_stack', 51, 23).prop('sc_f_ration_crate', 46, 20).hang('sc_c_loaf_net', 50, 2).hang('sc_c_tin_lantern', 14, 2).hang('sc_c_tin_lantern', 66, 2).prop('sc_x_mug_dice', 13, 21).prop('sc_f_stool', 60, 23)
      .prop('sc_f_mess_table', 63.5, 23, { dim: 0.2 }).prop('sc_f_mess_table', 68, 23, { dim: 0.2 });   // the long table runs on down the east half
    K.candles(23, 3, 76); K.candles(21, 12, 22);
    K.foe('standardbearer', 17, 21);
    K.foe('twinregent', 63, 23);
  },
  // The Curtain Walk: the top of the curfew wall over the barrack roofs. The bastion in the middle of it, walked over,
  // the bell tower's door and ladder on its crown; a masons' scaffold and a crossbow on it; the east turret and what
  // the watch keeps there. The first time along it, the watch comes up every stair.
  barracks_8(r, K) {
    yard(r, K, 'bk_wallwalk_flags', 'bk_stone_flemish'); K.air(1, 0, 158, 22);
    K.solid(14, 20, 20, 22).up(36, 22, 12, 22).solid(48, 11, 78, 22).down(79, 11, 12, 22); ladder(K, 60, 11); trap(r, 8, 'bkp_loft_trap_ladder_step'); trap(r, 110, 'bkp_loft_trap_ladder_step');
    K.pole(95.8, 17, 23, RAIL).pole(104.4, 17, 23, RAIL).plat(96, 104, 20, RUNG).plat(96, 104, 17, RUNG);        // the masons' scaffold where the parapet is being mended
    K.solid(117, 21, 119, 22).solid(134, 20, 137, 22).solid(138, 17, 158, 22);
    night(K, 'par_sil_fort', 'par_sil_sentry_wall');
    K.wall('bk_stone_flemish', 0, 0, 5, 24).wall('bk_stone_flemish', 154, 0, 159, 24).wall('bk_stone_flemish', 52, 0, 72, 10, 0.7);
    K.prop('bgobj/bk_water_tower', 26, 23, { dim: 0.3 }).prop('extras/ex_door_frame_studded', 58, 11, { dim: 0.2 }).prop('sc_w_barred_slit', 68, 6).prop('bgobj/bk_sentry_post', 126, 23, { dim: 0.25 }).prop('large/lg_flagstaff', 148, 17, { dim: 0.1 })
      .prop('sc_f_cresset', 23, 23).prop('sc_f_cresset', 52, 11).prop('sc_f_cresset', 122, 23).prop('sc_f_sack_stack', 94, 23).prop('sc_f_water_cask', 142, 17).prop('sc_x_picket', 30, 23).prop('extras/ex_bird_lime', 74, 11).prop('sc_f_lantern_post', 152, 17).prop('sc_f_tool_post', 106.5, 23);
    K.ent('chest', 154, 17, { item: 'arms', id: r.id }).ent('chest', 102, 17, { item: 'gold', id: r.id + ':scaffold' });   // the masons' scaffold pays for its climb
    K.foe('sergeant', 17, 20).foe('redbow', 150, 17).foe('redspear', 128, 23);
    K.foe('vowblade', 72, 11);   // a sworn blade keeps the bastion's crown, east of the bell tower's door
    r.scen = { type: 'vigil', title: 'HOLD THE WALL', text: 'THE WATCH COMES UP EVERY STAIR. HOLD THE WALL UNTIL THE BELL.', time: 1500, pool: ['redspear', 'redsword', 'redshield'], points: [P(22, 23), P(70, 11), P(124, 23), P(150, 17)], max: 3, every: 90 };
  },
  // The Bell Tower: the curfew bell's turret. Two flights from the wall-walk's trap to the bell chamber; across the
  // chamber past the bell, up its frame to the ringers' gallery, and the postern's ladder. A crossbow on the gallery.
  barracks_9(r, K) {
    B(K, 'bk_guard_slabs', 'bk_ceil_kingpost', 'bk_stone_flemish'); K.air(1, 2, 38, 47);
    K.down(6, 36, 12).solid(1, 36, 5, 36).up(3, 35, 13).solid(16, 23, 38, 23);                             // two flights: up the west wall to a landing, back east to the bell chamber from its far end (three tiles along, so the two never run through each other)
    K.pole(22.8, 17, 23, RAIL).pole(27.4, 17, 23, RAIL).plat(23, 27, 20, 'bkp_bell_frame_deck').solid(1, 17, 22, 17); ladder(K, 3, 17);   // past the bell, up its frame onto the ringers' gallery, and the postern's ladder
    trap(r, 20, 'bkp_loft_trap_ladder_step');
    K.wall('bk_stone_flemish', 0, 0, 39, 49, 0.68);
    K.prop('large/lg_bell_frame', 31, 23, { dim: 0.3 }).hang('sc_c_bell_rope', 34, 2).prop('sc_f_drum_stool', 36, 23).prop('sc_w_barred_slit', 34, 30).prop('sc_w_barred_slit', 12, 8).prop('sc_w_timetable', 30, 42).prop('sc_f_kitbag_pair', 28, 48).prop('sc_w_rush_bracket', 36, 42).prop('sc_w_rush_bracket', 36, 12).prop('extras/ex_cobweb_corner', 2, 38)
      .prop('extras/ex_timber_post', 2, 48, { dy: 0 }).prop('extras/ex_timber_post', 2, 43, { dy: 0 }).prop('extras/ex_gate_pier', 20, 48).prop('extras/ex_gate_pier', 20, 41).prop('extras/ex_gate_pier', 20, 34).prop('extras/ex_gate_pier', 20, 30);
    K.candles(48, 37); K.candles(23, 37);
    K.ent('chest', 34, 48, { item: 'gold', id: r.id });
    K.foe('redbow', 12, 17);
  },
  // The Stables: the stalls, the hay loft over them up its loading ramp, the font's ladder off the loft, the General's
  // stair through a trap at the east end. The first halberd of the Iron Ward keeps the horses.
  barracks_a(r, K) {
    B(K, 'bk_stable_brick_straw', 'bk_ceil_stable', 'bk_stable_boarding'); K.air(1, 2, 78, 22).up(11, 22, 9).solid(20, 14, 60, 14).down(61, 14, 9); ladder(K, 28, 14); trap(r, 72);   // the loft is a high road: down again at its east end, by the General's trap
    back(K, 'bk_stable_boarding', 'par_stable_range', undefined, 80);
    K.prop('large/lg_stable_bays', 32, 23, { dim: 0.3 }).prop('large/lg_stable_bays', 50, 23, { dim: 0.3 }).prop('sc_f_fork_bale', 53, 14).prop('sc_f_log_trough', 6, 23).prop('sc_f_feed_bin', 63, 23).prop('sc_f_bale_stack', 36, 14).prop('sc_f_bale_stack', 40, 14).prop('sc_f_straw_heap', 48, 14).prop('sc_w_hay_hatch', 52, 8).hang('sc_c_bridle_beam', 68, 2).prop('extras/ex_stable_straw', 40, 23).prop('extras/ex_hoof_prints', 26, 23); post(K, 20.5); post(K, 40); post(K, 59.5);
    K.candles(23, 4, 76);
    K.ent('chest', 57, 14, { item: 'gold', id: r.id });
    K.foe('vesperguard', 42, 14);
    K.foe('ironhalberd', 46, 23);
  },
  // The Quartermaster's Stores: under the yard's flap. A stores loft on its posts and the ladder off it, a loading ramp
  // down from the loft, the powder cellar's trap at the far end under a low vault. A captain of the Iron Ward counts the kit.
  barracks_b(r, K) {
    r.stairForm = 'single';   // one long flight up to the hatch: the powder cellar under it already turns its stair on a landing
    B(K, 'bk_guard_slabs', 'bk_ceil_vault', 'bk_rubble_through'); K.air(1, 2, 78, 22).solid(47, 2, 78, 9).solid(12, 14, 34, 14).down(35, 14, 9); ladder(K, 20, 14); trap(r, 46, 'bkp_well_curb');
    back(K, 'bk_guard_planks', 'par_store_hatch', undefined, 80);
    K.prop('sc_f_sack_stack', 26, 14).prop('sc_f_ration_crate', 16, 14).prop('sc_f_barrel_pair', 6, 23).prop('sc_f_boot_rack', 56, 23).prop('sc_w_qm_sign', 60, 15).prop('sc_f_map_table', 66, 23).prop('sc_f_flag_chest', 74, 23).prop('sc_f_crate_stack', 28, 23).hang('sc_c_tin_lantern', 54, 10); post(K, 12.5); post(K, 33.5);
    K.ent('chest', 71.5, 23, { item: 'gold', id: r.id });   // what the captain counts
    K.candles(23, 3, 24, 52, 70, 77); K.candles(14, 14, 32);
    K.foe('knellwarden', 27, 14);
    K.foe('knightcaptain', 62, 23);
    // (quiet: the curfew ambush is on the yard next door, and two sealed rooms never stand side by side)
  },
  // The Powder Cellar: between the stores and Varkoth's strongroom. A platform under the stores' trap, shut off by a
  // grille that wants his seal; kegs up to it from the strongroom's side.
  barracks_c(r, K) {
    B(K, 'bk_guard_slabs', 'bk_ceil_vault', 'bk_brick_dressed'); K.air(1, 2, 38, 22).solid(1, 14, 16, 22).solid(12, 2, 12, 8).down(17, 14, 9, 22); ladder(K, 6, 14); trap(r, 28);
    r.bars.push({ kind: 'phobos', look: 'gParade', needs: 'ph_parade', text: 'A GRILLE ACROSS THE POWDER CELLAR. IT WANTS GENERAL VARKOTH\'S SEAL.', x0: 12, y0: 9, x1: 12, y1: 13 }); for (let y = 9; y <= 13; y++) r.bm[y * r.w + 12] = 1;
    back(K, 'bk_brick_dressed', 'par_dark_alley');
    K.ent('chest', 14.5, 14, { item: 'gold', id: r.id });   // seen through the grille from the stores' side, taken on the way back from Varkoth
    K.prop('sc_f_water_cask', 33, 23).prop('sc_f_barrel_pair', 36, 23).prop('sc_w_rush_bracket', 30, 16).prop('sc_w_rush_bracket', 4, 8).prop('extras/ex_cobweb_corner', 37, 4).hang('sc_c_tin_lantern', 34, 2);
    K.candles(23, 32);
  },
  // The General's Stair: two flights and a landing down from the stables' trap to his door. His wayring through the
  // east door at its foot. A halberd of the ward at the foot of it. The first time down, the Iron Ward rally to their
  // colours on the stair: the standard-bearer must fall before the doors open.
  barracks_d(r, K) {
    B(K, 'bk_guard_slabs', 'bk_ceil_vault', 'bk_officers_chipped'); K.air(1, 2, 38, 47);
    K.solid(27, 14, 38, 15).up(13, 27, 14).solid(1, 28, 15, 29).down(16, 28, 11).plat(25, 27, 39).up(16, 47, 9); ladder(K, 32, 14); trap(r, 8);   // the General's stair: from his gallery a flight each way, the lower one turning on a landing clear of the gallery's piers (never twenty steps at a run), the upper one three tiles back from its head
    r.stairLands = [[25, 27, 39]];
    K.wall('bk_officers_chipped', 0, 0, 39, 49, 0.66).band('par_officers_row', 1, 38, 48, { dim: 0.5 });
    K.prop('sc_w_banner_bracket', 8, 22).prop('sc_w_banner_bracket', 14, 10).prop('sc_w_banner_bracket', 28, 38).prop('sc_w_lantern_bracket', 20, 24).prop('sc_w_lantern_bracket', 34, 9)
      .prop('extras/ex_gate_pier', 35, 48).prop('extras/ex_gate_pier', 35, 41).prop('extras/ex_gate_pier', 35, 34).prop('extras/ex_gate_pier', 35, 27).prop('extras/ex_gate_pier', 35, 23).prop('extras/ex_gate_pier', 2, 48).prop('extras/ex_gate_pier', 2, 41).prop('extras/ex_gate_pier', 2, 37).prop('extras/ex_gate_pier', 14.5, 48).prop('extras/ex_gate_pier', 14.5, 41).prop('extras/ex_gate_pier', 14.5, 37);
    K.candles(48, 3, 30);
    K.ent('chest', 3, 28, { item: 'gold', id: r.id });
    K.foe('redhalberd', 24, 48);
    K.foe('vowblade', 7, 28);   // the General's oath-knight on the landing, before the strongbox
    r.scen = { type: 'hunt', title: 'THE COLOURS', text: 'THE IRON WARD RALLY TO THEIR COLOURS. CUT DOWN THE STANDARD-BEARER.', note: 'CUT DOWN THE STANDARD-BEARER', won: 'THE COLOURS ARE DOWN',
      mark: { kind: 'standardbearer' }, spots: [P(8, 28), P(22, 48)], guard: [{ kind: 'redsword', dx: 48 }, { kind: 'redspear', dx: -48 }], pool: ['redsword', 'redspear', 'redshield'], points: [P(4, 48), P(18, 48), P(30, 48), P(5, 28), P(13, 28)], max: 3, every: 130 };   // on the landing or at the foot, whichever is farther from where he came in
  },
};
const steps = (r, K) => { for (const l of r.links) { const f = l.j * 25 + l.f, n = K.H - 2 - f; if (n <= 0 || n > 12) continue; if (l.dir === 'W') K.solid(1, f, 4, K.H - 3).down(5, f, n, K.H - 3); else if (l.dir === 'E') K.solid(K.W - 5, f, K.W - 2, K.H - 3).up(K.W - 5 - n, K.H - 3, n, K.H - 3); } };
const plain = (r, K) => { for (const l of r.links) if (l.dir === 'N' && !l.drop) { const x0 = l.i * 40 + l.hx; for (let y = 2; y <= K.H - 4; y++) for (let x = x0 - 3; x <= x0 + 8; x++) if (r.g[y * r.w + x] === 2) r.set(x, y, 0); ladder(K, x0, K.H - 2); } };
const lowVault = (r, K, y = 9) => { const open = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!open.some((h) => x >= h - 1 && x <= h + 9)) K.solid(x, 2, x, y); };
const DRESS = {
  save: (K, r) => { lowVault(r, K, 9); plain(r, K); back(B(K, 'bk_bunk_boards', 'bk_ceil_joists'), r.id.endsWith('h') ? 'bk_mess_dado' : 'bk_officers_chipped', r.id.endsWith('h') ? 'par_cook_stack' : 'par_chapel_gable', 0.6).prop('sc_f_mess_bench', 8, 23).prop('sc_w_rush_bracket', 12, 17).hang('sc_c_oil_lamp', 14, 10); },
  warp: (K, r) => { lowVault(r, K, 8); back(B(K, 'bk_guard_slabs', 'bk_ceil_vault', 'bk_rubble_through'), 'bk_rubble_through', r.id.endsWith('g') ? 'par_guard_row' : 'par_lane_boards', 0.6).prop('sc_f_cresset', 13, 23).prop('sc_f_kitbag_pair', 24, 23).prop('sc_f_boot_bench', 31, 23).prop('sc_w_lantern_bracket', 8, 16); },
  relic: (K, r) => { plain(r, K); back(B(K, 'bk_mess_planks', 'bk_ceil_vault', 'bk_officers_chipped'), 'bk_officers_chipped', 'par_officers_row', 0.6).prop('sc_f_flag_chest', 6, 23).prop('sc_w_banner_bracket', 12, 16).prop('sc_f_map_table', 22, 23).prop('sc_w_banner_bracket', 26, 16); },
  secret: (K, r) => { if (r.gate !== 'high') lowVault(r, K, 11); back(B(K, 'bk_guard_slabs', 'bk_ceil_rafters', 'bk_rubble_through'), r.gate === 'fake' ? 'bk_guard_planks' : 'bk_shutter_wall', r.gate === 'high' ? 'par_sil_bell_tower' : 'par_dark_alley', 0.6).prop('extras/ex_cobweb_corner', 3, r.gate === 'high' ? 6 : 14).prop('sc_x_broken_crate', 34, 23); },
  vest: (K, r) => (r.stairKeep = [[20, 8, 24, 14], [K.W - 26, 8, K.W - 22, 14]], lowVault(r, K, r.links.some((l) => l.f < 20) ? 5 : 9), steps(r, K), plain(r, K), back(B(K, 'bk_gate_ruts', 'bk_ceil_gate', 'bk_gate_rusticated'), 'bk_gate_rusticated', 'par_curtain_gate', undefined, K.W, K.H).prop('sc_f_sentry_box', 22, K.H - 2).prop('sc_f_sentry_box', K.W - 12, K.H - 2)
    .prop('sc_w_banner_bracket', 22, 16).prop('sc_w_banner_bracket', K.W - 24, 16).prop('sc_f_cresset', 18, K.H - 2).prop('sc_w_timetable', K.W - 18, 17)),
  boss: (K) => back(B(K, 'bk_clay_parade', 'bk_ceil_gate').platKind('bkp_parapet_walk'), 'bk_stone_english_band', 'par_parade_flag', 0.7, K.W, K.H)
    .prop('extras/ex_gate_pier', 5, K.H - 2).prop('extras/ex_gate_pier', K.W - 5, K.H - 2).prop('extras/ex_flagstaff', 20, K.H - 2).prop('extras/ex_flagstaff', K.W - 20, K.H - 2),
};

export function buildBarracks(r, inside) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  inside(r);   // Varkoth's parade ground is his own; the plan's rooms are only dressed
  if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}
