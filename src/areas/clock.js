// The Clockwork Tower, room by room: the castle's great clock, read as its keepers climbed it. He comes in out of the
// Conservatory over the bearing furnace's melt (the Ember Ward wades it) to the tower door, the lodge at the tower's foot,
// its font behind the stone pier. The tower stair goes up past the striking train's door, crosses itself in the upper
// stair past the carillon's loft and a wayring, and comes out under the oak cage of the bell chamber at the top, the
// clock's hours hung in their frames. From the bells two ways go down. The motion works under the chamber's west end, the
// governor's room and the clockmaker's bench off it, and down through its floor the dial gallery, the great dial seen from
// behind; or the weight well, fallen down the height of the tower past the great weights on their chains into the going
// train's hall, or on through the well's foot to the weights' pit and its gallery, where the Spire Leap lies. Under the
// going train the regulators' hall, the calm before the Pendulum Knight, its font beside it; past it the pendulum pit,
// the hub, three storeys of galleries round the great pendulum: the midway font, the Laboratory's passage, the
// Observatory's false wall at its foot, and the winding room. Three short ways back toward the Conservatory: the weights'
// pit's trap into the weight sump, whose stair comes up through the lodge's floor by its font; the counterweight well's
// trap, fallen down onto the furnace's east end by the Conservatory's door; and the Laboratory's passage. It is timber,
// brass and iron over stone: the dead do not claw up here. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Art:
// docs/CLOCK_ART.md, docs/CLOCK_CATALOG.md.
import { TILE, ROOMS, T } from '../rooms.js';
import { buildRoom, shellOf, cutLinks, AREA, CastleRoom, occ, K as cell, cellsOf } from '../castle.js';
import { kit } from '../areakit.js';
import { stormSky } from '../castlesky.js';

const STONE = ['#8f98b5', '#6a7095', '#4c4f76', '#353558', '#24223f'];   // the tower stair's stone treads and strings
const OAK = ['#b3824a', '#8a5a30', '#653c22', '#45271a', '#2b1814'];     // the frames' oak flights
const LIP = 'ckp_ledge', INK = '#0d0b12';
const F = (K, floor = 'ck_blocks', ceil = 'ck_sheaves', fill = 'ck_bearing', tones = OAK) => K.skin(fill, floor, ceil, 2, 0.28).fog(INK).tone(0.7, tones);
// the room laid out by hand; its doorways read as doorways (src/rooms.js flightAt) while its stairs are planned, then cut
const open = (r, K, f) => {
  shellOf(r);
  r.trialDoors = () => r.links.filter((l) => l.dir === 'W' || l.dir === 'E').map((l) => { const y = l.j * 25 + l.f, x = l.dir === 'W' ? 0 : r.w - 1; return { x: x * TILE, y: (y - 4) * TILE, w: TILE, h: 4 * TILE, trial: true }; });
  f(); delete r.trialDoors; cutLinks(r);
};
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
// the lip under a hatch six wide from x0, from beside the head c of the flight up to it (climbing toward d)
const lip = (K, x0, c, d) => { K.air(x0, 0, x0 + 5, 1); if (d > 0) K.plat(c + 1, Math.max(c + 1, x0 + 5), 2, LIP); else K.plat(Math.min(x0, c - 1), c - 1, 2, LIP); };
// a deck of boards on row y from x0 to x1, run by run (a flight's head in it parts it)
const deck = (r, K, x0, x1, y, kind) => { let a = null; for (let x = x0; x <= x1 + 1; x++) { const air = x <= x1 && r.at(x, y) === T.AIR; if (air && a === null) a = x; if (!air && a !== null) { K.plat(a, x - 1, y, kind); a = null; } } };
const bell = (x, y, w, h) => ({ x: x * TILE + 8, y: y * TILE, w, h });   // (they hang in the room's picture)

const ROOM = {
  // ARRIVE. The Tower Door: the lodge at the tower's foot. From the furnace's door the lodge's stair climbs east to a
  // landing on the wall over the door and turns back west to the tower stair's trap; the font by its foot, and in the
  // floor at the west end the trap the weight sump's stair comes up through. Nothing lives here.
  clock_6r(r, K) {
    F(K, 'ck_dents', 'ck_sheaves', 'ck_bearing', STONE); K.air(1, 2, 38, 22);
    K.up(27, 22, 8).plat(35, 38, 15, LIP).down(25, 2, 13); lip(K, 24, 25, -1);   // up east to the landing over the door, back west to the trap
    K.wall('ck_bearing', 0, 0, 39, 24, 0.7).wall('ck_grooves', 1, 2, 12, 22, 0.62).band('par_winder', 13, 38, 23, { dim: 0.45 });
    K.prop('sf_longcase', 21, 23).prop('sw_keys', 16, 13).prop('extras/ex_cage', 6, 11).prop('sf_crank', 12, 23).prop('extras/ex_leak', 18, 7).prop('sx_chain', 24, 23)
      .prop('extras/ex_bracket', 36, 14);
    K.candles(23, 2, 18);
    K.ent('save', 15, 23, { id: r.id });   // the font by the stair's foot
    r.calm = [[1, 2, 38, 23]];
  },
  // The Weight Sump: where the falls of the great weights end, under the lodge, the oil standing on the flags. The
  // weights' pit's trap drops him in at its west end; the stair climbs west from a step by the east wall to a landing in
  // its sling and on up to the lodge's floor. A purse in the dark past the stair's foot.
  clock_sump(r, K) {
    F(K, 'ck_slick', 'ck_sheaves', 'ck_grooves', OAK); K.air(1, 2, 78, 22);
    K.down(62, 13, 10).plat(57, 61, 13, 'ckp_cradle').down(46, 2, 11); lip(K, 44, 46, -1);   // up west to the landing in its sling, on west to the lodge's trap
    K.wall('ck_grooves', 0, 0, 79, 24, 0.7).band('par_oil', 1, 44, 23, { dim: 0.45 }).band('par_weights', 45, 78, 23, { dim: 0.45 });
    K.prop('bgobj/ckb_shaft', 24, 23, { dim: 0.3 }).prop('sf_barrel', 4, 23).prop('sf_grease', 34, 23).prop('sf_can', 39, 23).prop('extras/ex_leak', 66, 6).prop('extras/ex_rust', 30, 12)
      .prop('sx_spill', 44, 23).prop('sf_stack', 77, 23);
    K.hang('sc_fall', 15, 2).hang('sc_sheave', 30, 2);
    K.candles(23, 8, 50);
    K.ent('chest', 74, 23, { item: 'gold', id: r.id });
    K.foe('gearspider', 40, 23).foe('gremlin', 47, 23).foe('gearspider', 53, 23).foe('gremlin', 64, 23).foe('coil', 68, 23).foe('gearspider', 77, 23);
    r.calm = [[2, 2, 24, 23], [40, 2, 58, 12]];   // under the weights' pit's trap; the stair's head under the lodge
  },
  // The Lower Stair: the tower stair from the lodge's trap past the striking train's door. One long flight climbs the
  // tower's width west to the wall; from there the stair turns back east, broken at a landing hung in its sling, to the
  // upper stair's trap. A clockwork soldier on the turn, the first; a spark coil on the landing over it, and bell-heads
  // hung in the dark of the stairwell.
  clock_6s(r, K) {
    F(K, 'ck_stairs', 'ck_arbors', 'ck_bearing', STONE); K.air(1, 2, 38, 47);
    K.down(5, 29, 19).plat(1, 4, 29, LIP);   // the long flight west to the wall
    K.up(2, 28, 14).plat(16, 19, 15, 'ckp_cradle').up(20, 14, 13); lip(K, 29, 32, 1);   // back east to the hung landing, on to the trap
    K.wall('ck_bearing', 0, 0, 39, 49, 0.7).band('par_drive', 1, 38, 48, { dim: 0.44 }).band('par_going', 1, 38, 23, { dim: 0.47 });
    K.prop('extras/ex_cage', 8, 40).prop('extras/ex_cage', 34, 20).prop('sf_case', 31, 48).prop('extras/ex_groove', 26, 30).prop('extras/ex_course', 10, 14).prop('sw_pull', 36, 34);
    K.hang('sc_drive', 8, 2);
    K.candles(48, 33);
    K.foe('clocksoldier', 3, 29);   // on the turn, alone: the first
    K.foe('coil', 6, 48).foe('coil', 17, 15);   // under the long flight; on the hung landing
    K.foe('bellhead', 30, 21).foe('bellhead', 6, 10);   // in the dark over the drop; over the flight back
    r.debut = 'clocksoldier';
    r.calm = [[16, 36, 38, 48]];   // the lodge's trap and the striking train's door
    r.plateHand = { '0,0': [], '0,1': [] };
  },
  // The Upper Stair: two long flights cross the tower, one a storey: up west from the carillon loft's door and the lower
  // stair's trap to the first floor's deck, up east from it to the top deck (the bell chamber's door, a wayring's). The
  // secret's door high on the east wall over the first floor; the clock's small face over the top deck. A bell automaton
  // on the first floor, the first.
  clock_6t(r, K) {
    F(K, 'ck_stairs', 'ck_ribs', 'ck_bearing', STONE); K.air(1, 2, 38, 72);
    K.down(4, 48, 25);   // the foot up west to the first floor
    K.up(10, 47, 25);   // the first floor up east to the top deck
    deck(r, K, 1, 38, 48, 'ckp_gallery'); deck(r, K, 1, 38, 23, 'ckp_gallery');
    K.plat(36, 38, 40, LIP);   // the secret's door on its corbel
    K.wall('ck_bearing', 0, 0, 39, 74, 0.7).wall('ck_engine', 16, 8, 23, 15, 0.64).band('par_winder', 1, 38, 73, { dim: 0.44 }).band('par_escape', 1, 38, 47, { dim: 0.45 }).band('par_motion', 1, 38, 22, { dim: 0.48 });
    K.prop('sw_face', 20, 239 / 16).prop('extras/ex_cage', 33, 66).prop('extras/ex_cage', 6, 41).prop('extras/ex_cage', 8, 16).prop('sw_calendar', 30, 14).prop('sf_case', 26, 23)
      .prop('extras/ex_course', 34, 58);
    K.candles(73, 2); K.candles(48, 24); K.candles(23, 14, 24);
    K.foe('bellauto', 30, 48);   // on the first floor, alone: the first
    K.foe('clocksoldier', 3, 73).foe('clocksoldier', 6, 73).foe('clocksoldier', 9, 73);   // under the scissor, at the stair's foot
    K.foe('caseclock', 19, 23).foe('caseclock', 26, 33);   // on the top deck between its doors; on the flight up to it
    K.foe('bellhead', 20, 17).foe('bellhead', 28, 15).foe('bellhead', 5, 36);   // in the stairwell's dark
    r.debut = 'bellauto';
    r.calm = [[22, 55, 38, 73], [1, 2, 9, 23], [31, 2, 38, 23]];   // the lower stair's trap and the loft's door; the bell chamber's door; the wayring's
    r.plateHand = { '0,0': [], '0,1': [], '0,2': [] };
  },
  // SET PIECE. The Bell Chamber, at the top: the clock's hours in their oak frames under the cage, the great hour bell on
  // its stage in the middle, the twin jacks over it; the sound boards in the walls. A trap at the west end goes down to
  // the motion works, another at the east end down the weight well. The first time, the hour does not strike: ring the
  // bells before the dark comes in.
  clock_6u(r, K) {
    F(K, 'ck_rope', 'ck_frame', 'ck_sound'); K.air(1, 2, 158, 22);
    K.solid(60, 20, 99, 22);   // the bell stage
    K.wall('ck_sound', 0, 0, 159, 24, 0.7).band('par_bells', 1, 58, 23, { dim: 0.44 }).band('par_bells', 101, 158, 23, { dim: 0.44, dx: 260 });
    K.prop('bgobj/ckb_twins', 79.5, 20, { dim: 0.24 }).prop('bgobj/ckb_chimes', 34, 23, { dim: 0.3 }).prop('bgobj/ckb_chimes', 128, 23, { dim: 0.3, flip: true })
      .prop('sf_mallets', 66, 20).prop('sf_chimes', 94, 20)
      .prop('extras/ex_cage', 12, 14).prop('extras/ex_cage', 148, 14).prop('extras/ex_dust', 70, 20);
    K.hang('sc_chime', 54, 2).hang('sc_chime', 106, 2);
    K.candles(23, 8, 152); K.candles(20, 62, 97);
    K.foe('bellauto', 68, 20).foe('bellauto', 90, 20);   // on the stage, under the jacks
    K.foe('bellhead', 56, 14).foe('bellhead', 75, 12).foe('bellhead', 84, 8).foe('bellhead', 106, 14);   // among the hours' frames
    K.foe('clockowl', 50, 9).foe('clockowl', 64, 6).foe('clockowl', 96, 7).foe('clockowl', 114, 10);   // in the cage
    r.calm = [[1, 2, 14, 23], [14, 2, 30, 23], [118, 2, 158, 23]];   // the wayring's door; the motion works' trap; the tower stair's door and the well's trap
    r.scen = { type: 'toll', title: 'THE HOUR', text: 'THE DARK COMES IN UNDER THE CAGE. RING EVERY BELL BEFORE THE HOUR.', note: 'RING THE HOURS', won: 'THE HOUR IS STRUCK', lateTitle: 'THE DARK HAS COME',
      bells: [bell(46, 23, 104, 132), bell(80, 20, 158, 176), bell(114, 23, 104, 132)], time: 1700,
      pool: ['bellhead', 'clockowl', 'clocksoldier'], points: [P(36, 23), P(64, 20), P(96, 20), P(124, 23)], max: 3, every: 130,
      late: [at('bellauto', 52, 23), at('clocksoldier', 108, 23), at('bellhead', 80, 12)] };
    r.plateHand = { '0,0': [], '1,0': [], '2,0': [], '3,0': [] };
  },
  // The Weight Well: the great weights hang the height of the tower on their chains, and nothing climbs it. The bell
  // chamber's trap drops him in at the top; he falls past the weights (a purse rides one of them) to the well's foot,
  // the going train's door and, in the floor, the trap down to the weights' pit.
  clock_6v(r, K) {
    F(K, 'ck_dents', 'ck_sheaves', 'ck_grooves'); K.air(1, 2, 38, 72);
    K.plat(16, 21, 26, 'ckp_weight').plat(27, 32, 41, 'ckp_weight').plat(3, 8, 55, 'ckp_weight');   // the weights' heads
    K.wall('ck_grooves', 0, 0, 39, 74, 0.7).wall('ck_drop', 12, 4, 27, 50, 0.6).band('par_weights', 1, 38, 73, { dim: 0.44 }).band('par_weights', 1, 38, 48, { dim: 0.5, dx: 200 });
    K.prop('bgobj/ckb_shaft', 22, 73, { dim: 0.3 }).prop('sf_spring', 32, 73).prop('extras/ex_groove', 36, 30).prop('extras/ex_groove', 2, 40).prop('extras/ex_rust', 24, 64);
    K.hang('sc_sheave', 18, 2).hang('sc_sheave', 30, 2);
    K.candles(73, 26);
    K.ent('chest', 30, 41, { item: 'gold', id: r.id, far: true });   // on the middle weight: steered onto on the way down
    K.foe('duskbat', 22, 3).foe('duskbat', 34, 3);   // under the well's head: on him as he comes through the trap
    K.foe('clockowl', 30, 14).foe('clockowl', 16, 22).foe('clockowl', 26, 34).foe('clockowl', 13, 40);   // in the fall, among the weights
    K.foe('coil', 30, 73).foe('coil', 35, 73);   // at the well's foot, past the trap
    r.calm = [[1, 56, 38, 73], [4, 2, 14, 24]];   // the well's foot; the trap's mouth
    r.plateHand = { '0,0': [], '0,1': [], '0,2': [] };
  },
  // The Governor Room, off the motion works' east landing: the fly's fans in their brass collars, spinning the strike
  // down; a coffer on the governor's plinth.
  clock_6z(r, K) {
    F(K, 'ck_holes', 'ck_shaft', 'ck_engine'); K.air(1, 2, 78, 22);
    K.solid(58, 20, 78, 22);   // the governor's plinth
    K.wall('ck_engine', 0, 0, 79, 24, 0.7).band('par_governor', 1, 78, 23, { dim: 0.45 });
    K.prop('bgobj/ckb_governor', 68, 20, { dim: 0.24 }).prop('large/lg_fly', 30, 23).prop('large/lg_fly', 46, 23).prop('sf_gauge', 20, 23).prop('sw_pinions', 12, 14).prop('sf_tallow', 62, 20);
    K.candles(23, 24, 52);
    K.ent('chest', 74, 20, { item: 'arms', id: r.id });
    K.foe('gremlin', 40, 23).foe('gremlin', 46, 23).foe('gearspider', 52, 23).foe('gearspider', 64, 20);   // among the fans; on the plinth
    K.foe('clockowl', 50, 10).foe('clockowl', 70, 12);   // over the fly
    r.calm = [[1, 2, 16, 23]];   // the motion works' door
    r.plateHand = { '0,0': [], '1,0': [] };
  },
  // The Motion Works, under the bell chamber's west end: the dial train's wheels on their plate. From its floor a flight
  // climbs west to a landing hung in its sling and turns back east over itself to the chamber's trap; the governor
  // room's door at the east end, the bench's at the west, and in the floor the trap down into the dial gallery.
  clock_74(r, K) {
    F(K, 'ck_blocks', 'ck_arbors', 'ck_case'); K.air(1, 2, 78, 22);
    K.down(57, 14, 9).plat(51, 56, 14, 'ckp_cradle').up(52, 13, 12); lip(K, 59, 63, 1);   // up west to the landing in its sling, back east over it to the bell chamber's trap
    K.wall('ck_case', 0, 0, 79, 24, 0.7).band('par_motion', 1, 78, 23, { dim: 0.45 });
    K.prop('bgobj/ckb_hands', 30, 23, { dim: 0.45 }).prop('sf_timers', 12, 23).prop('sf_table', 44, 23).prop('sw_stock', 22, 14).prop('extras/ex_turns', 40, 12).prop('sf_wheels', 70, 23);
    K.candles(23, 8, 30, 46);
    K.foe('gearspider', 43, 23).foe('clocksoldier', 45, 23).foe('gearspider', 48, 23).foe('clocksoldier', 50, 23);   // under the stair, at the wheels
    K.foe('bellhead', 44, 12).foe('bellhead', 44, 7);   // over them
    r.calm = [[1, 2, 12, 23], [16, 2, 30, 23], [50, 2, 70, 14], [66, 15, 78, 23]];   // the bench's door; the gallery's trap; under the chamber's trap; the governor room's door
    r.plateHand = { '0,0': [], '1,0': [] };
  },
  // The Clockmaker's Bench, off the motion works: the cutting engine and the lathe, the winding keys on the wall, the
  // big gear and a weight hung from the beams; the gargoyle that watches the bench from its cabinet. The secret's door
  // at the west end.
  clock_76(r, K) {
    F(K, 'ck_blocks', 'ck_shaft', 'ck_case'); K.air(1, 2, 38, 22);
    K.solid(14, 20, 28, 22);   // the bench's cabinet
    K.wall('ck_case', 0, 0, 39, 24, 0.7).band('par_bench', 1, 38, 23, { dim: 0.45 });
    K.prop('bgobj/ckb_bench', 21, 20, { dim: 0.22 }).prop('sf_lathe', 8, 23).prop('sf_cutter', 33, 23).prop('sw_keys', 30, 13).prop('sf_tools', 17, 20).prop('sx_cogs', 26, 20);
    K.hang('sc_gear', 10, 2).hang('sc_fall', 31, 2);
    K.candles(20, 15, 27);
    K.sentry('gargoyle', 22, 20);
    K.foe('caseclock', 17, 20).foe('bellhead', 28, 12);
    r.calm = [[30, 2, 38, 23]];   // the motion works' door
    r.plateHand = { '0,0': [] };
  },
  // SET PIECE. The Dial Gallery: the inside of the great dial's wall, the hours seen backwards on the glass in their own
  // bay; the motion works' trap in the vault west of the dial. Before the dial's pier five steps go up west onto a
  // half-landing on the rail, and from it one long flight soars on west under the vault to the trap. In the floor the
  // traps down to the regulators' hall and the going train. The first time, the hour strikes
  // as he comes in and the shutters close behind it: get out across the gallery before the last stroke. A bell warden
  // before the dial, the first if he left the striking train be.
  clock_77(r, K) {
    F(K, 'ck_slick', 'ck_ribs', 'ck_bearing'); K.air(1, 2, 198, 22);
    K.down(80, 18, 5).plat(77, 79, 18, 'ckp_dial').down(62, 2, 16); lip(K, 60, 62, -1);   // up west from the floor to the half-landing, on up west to the trap
    K.wall('ck_bearing', 0, 0, 199, 24, 0.7).wall('ck_hours', 172, 8, 179, 15, 0.66).band('par_motion', 1, 46, 23, { dim: 0.45 }).band('par_line', 47, 84, 23, { dim: 0.46 }).band('par_line', 116, 198, 23, { dim: 0.46, dx: 300 });
    K.prop('bgobj/ckb_face', 100, 23, { dim: 0.14 }).prop('extras/ex_capital', 87, 23).prop('extras/ex_capital', 113, 23).prop('large/lg_lunar', 130, 23).prop('sf_steps', 142, 23).prop('sw_sun', 26, 13)
      .prop('large/lg_escapement', 36, 23).prop('sf_drawing', 164, 23).prop('extras/ex_cage', 8, 14).prop('extras/ex_cage', 192, 14);
    K.candles(23, 30, 72, 116, 186);
    K.foe('bellwarden', 124, 23);   // before the dial, alone: the first
    K.foe('clocksoldier', 8, 23).foe('clockowl', 20, 10).foe('clocksoldier', 30, 23).foe('clockowl', 36, 8);   // the west end, past the motion works' stair
    K.foe('clocksoldier', 92, 23).foe('clockowl', 96, 9).foe('clocksoldier', 100, 23);   // before the dial
    K.foe('clocksoldier', 176, 23).foe('clockowl', 184, 10).foe('clocksoldier', 192, 23).foe('clockowl', 196, 6);   // past the going train's trap
    r.debut = 'bellwarden';
    r.calm = [[8, 2, 28, 23], [52, 2, 88, 23], [140, 2, 164, 23]];   // the regulators' trap; the motion works' trap and its stair; the going train's trap
    r.scen = { type: 'flight', title: 'THE STROKE', text: 'THE DIAL\'S SHUTTERS ARE COMING DOWN. GET ACROSS BEFORE THE LAST STROKE.', note: 'GET OUT BEFORE THE LAST STROKE', won: 'OUT BEFORE THE STROKE',
      lateTitle: 'THE LAST STROKE', lateNote: 'PUT DOWN WHAT CAME WITH IT',
      goals: [{ x: P(62, 2)[0], y: 2 * TILE, w: 96 }, { x: P(152, 23)[0], y: 23 * TILE, w: 96 }], time: 1500,   // the motion works' trap at the stair's head and the going train's: some 90 tiles and the stair between them
      pool: ['clocksoldier', 'clockowl', 'gearspider'], points: [P(44, 23), P(84, 23), P(118, 23), P(138, 23), P(176, 23)], max: 3, every: 110,
      late: [at('clocksoldier', 40, 23), at('clocksoldier', 160, 23)] };
    r.plateHand = { '0,0': [], '1,0': [], '2,0': [], '3,0': [], '4,0': [] };
  },
  // A HALL IN TWO TIERS. The Going Train: the clock's time train in its iron bed along the hall floor, the drive walk
  // over it on its shafts; a flight up to the walk at each end, and from the walk's east end a flight up to the dial
  // gallery's trap. A pendulum walker paces the bed, the first.
  clock_6x(r, K) {
    F(K, 'ck_rail', 'ck_shaft', 'ck_case'); K.air(1, 2, 158, 22);
    K.up(19, 22, 11).down(86, 12, 11); deck(r, K, 30, 103, 12, 'ckp_line');   // the drive walk, a flight up to it at its west end and one from the bed into its middle
    K.up(104, 11, 10); lip(K, 110, 113, 1);   // from the walk's end up to the dial gallery's trap
    K.wall('ck_case', 0, 0, 159, 24, 0.7).band('par_going', 1, 158, 23, { dim: 0.45 });
    K.prop('bgobj/ckb_train', 58, 23, { dim: 0.24 }).prop('large/lg_train', 128, 23).prop('large/lg_feed', 10, 23).prop('sf_cart', 140, 23).prop('sf_pulley', 74, 12).prop('sf_coil', 46, 12)
      .prop('extras/ex_guide', 40, 23).prop('extras/ex_guide', 80, 23).prop('extras/ex_cage', 150, 14);
    K.candles(23, 6, 30, 100, 152);
    K.foe('pendulum', 62, 23);   // in the bed, alone: the first
    K.foe('clocksoldier', 34, 23).foe('gearspider', 42, 23).foe('clocksoldier', 80, 23).foe('gearspider', 90, 23).foe('clocksoldier', 104, 23).foe('clocksoldier', 120, 23).foe('gearspider', 128, 23);   // the bed
    K.foe('gearspider', 36, 12).foe('clocksoldier', 46, 12).foe('gearspider', 80, 12).foe('clocksoldier', 90, 12);   // the drive walk
    r.debut = 'pendulum';
    r.calm = [[1, 2, 16, 23], [100, 2, 124, 11], [140, 2, 158, 23]];   // the regulators' door; under the dial gallery's trap; the weight well's door
    r.plateHand = { '0,0': [], '1,0': [], '2,0': [], '3,0': [] };
  },
  // The calm before the lord. The Regulators' Hall: the master regulators against its walls, the dial gallery's trap
  // over its top deck, the Pendulum Knight's door at its west end. The pendulum pit's door stands on its sill at the east
  // end, four steps up from the hall floor; from the font's end of the floor one long flight climbs east to a landing on
  // the east wall, and a short one turns back west over it up to the deck. Nothing lives here.
  clock_72(r, K) {
    F(K, 'ck_blocks', 'ck_ribs', 'ck_case'); K.air(1, 2, 38, 47);
    K.solid(31, 44, 38, 47).up(27, 47, 4);   // the pit door's sill, and its steps down to the floor
    K.up(18, 47, 17).plat(35, 38, 31, LIP).down(30, 23, 8); deck(r, K, 1, 38, 23, 'ckp_case');   // up east to the landing on the wall, back west up to the deck
    K.wall('ck_case', 0, 0, 39, 49, 0.7).wall('ck_reverse', 5, 29, 12, 36, 0.62).band('par_escape', 1, 38, 22, { dim: 0.46 }).band('par_pit', 1, 38, 47, { dim: 0.45 });
    K.prop('sf_longcase', 10, 23).prop('sf_longcase', 24, 23).prop('sw_clock', 19, 15).prop('sf_case', 33, 44).prop('sf_longcase', 8, 48).prop('extras/ex_skirt', 12, 48);
    K.candles(23, 15, 28); K.candles(48, 4); K.candles(44, 35);
    r.calm = [[1, 2, 38, 48]];
    r.plateHand = { '0,0': [], '0,1': [] };
  },
  // SET PIECE, the hub. The Pendulum Pit: the great pendulum hangs the height of the pit from its anchor, and its
  // galleries go round it: at the foot the Laboratory's passage and the Observatory's false wall, seen from every gallery
  // above; on the first floor the winding room's door and, on its corbel, the secret's; at the top the regulators' door
  // and the midway font's. A flight up west from the foot to a landing and back east to the first floor's deck; from the
  // deck up east to a landing and back west through the top deck.
  clock_75(r, K) {
    F(K, 'ck_pit', 'ck_ribs', 'ck_bearing', STONE); K.air(1, 2, 38, 72);
    K.down(5, 61, 12).plat(1, 4, 61, LIP).up(2, 60, 13);   // the foot up west to the landing, back east to the first floor
    deck(r, K, 15, 38, 48, 'ckp_wheel'); K.plat(1, 3, 48, LIP);   // the first floor's deck; the secret's corbel
    K.up(23, 47, 12).plat(35, 38, 36, LIP).down(25, 23, 13); deck(r, K, 1, 38, 23, 'ckp_gallery');   // the first floor up east to the landing, back west to the top deck
    K.wall('ck_bearing', 0, 0, 39, 74, 0.7).wall('ck_anchor', 16, 4, 23, 11, 0.6).band('par_pit', 1, 38, 73, { dim: 0.42 }).band('par_sil_pendula', 1, 38, 47, { dim: 0.5 }).band('par_escape', 1, 38, 22, { dim: 0.47 });
    K.prop('bgobj/ckb_anchor', 20, 73, { dim: 0.2 }).prop('sf_bob', 30, 73).prop('extras/ex_cage', 34, 66).prop('extras/ex_cage', 34, 41).prop('extras/ex_cage', 4, 16).prop('sw_lever', 31, 15)
      .prop('extras/ex_skirt', 28, 48);
    K.hang('sc_pendulum', 10, 24).hang('sc_pendulum', 20, 24);
    K.candles(73, 24); K.candles(48, 20); K.candles(23, 12, 30);
    K.foe('brassgolem', 20, 73).foe('brassgolem', 19, 48).foe('brassgolem', 20, 23);   // each floor's middle, between its doors
    K.foe('clocksoldier', 34, 32).foe('clocksoldier', 5, 57);   // on the stair's flights
    K.foe('clockowl', 6, 33).foe('clockowl', 14, 32).foe('clockowl', 22, 33).foe('clockowl', 30, 32);   // round the pendulum, between the galleries
    r.calm = [[1, 62, 12, 73], [28, 62, 38, 73], [28, 38, 38, 48], [1, 2, 10, 23], [30, 2, 38, 23]];   // the false wall; the passage; the winding room's door; the regulators' door; the font's
    r.plateHand = { '0,0': [], '0,1': [], '0,2': [] };
  },
  // The Winding Room: the great winding engine and its capstan, the keys racked on the wall, the winders' crank. The
  // first time, the tower's fiends come to break the winding gear: keep them off the capstan till the clock is wound.
  clock_70(r, K) {
    F(K, 'ck_holes', 'ck_shaft', 'ck_engine'); K.air(1, 2, 118, 22);
    K.solid(68, 20, 90, 22);   // the winding floor
    K.wall('ck_engine', 0, 0, 119, 24, 0.7).band('par_winder', 1, 66, 23, { dim: 0.45 }).band('par_line', 67, 118, 23, { dim: 0.46 });
    K.prop('bgobj/ckb_engine', 79, 20, { dim: 0.22 }).prop('sw_keys', 30, 14).prop('sw_keys', 98, 14).prop('sf_crank', 22, 23).prop('sf_hoist', 104, 23).prop('sf_stack', 14, 23)
      .prop('extras/ex_arc', 60, 10).prop('extras/ex_cage', 8, 14).prop('extras/ex_cage', 112, 14);
    K.candles(23, 18, 44, 100);
    K.foe('clocksoldier', 30, 23).foe('clocksoldier', 56, 23).foe('gearspider', 62, 23);   // the floor past the capstan
    K.foe('gearspider', 72, 20).foe('coil', 79, 20).foe('clocksoldier', 86, 20);   // on the winding floor
    K.foe('coil', 96, 23);
    r.calm = [[1, 2, 14, 23], [104, 2, 118, 23]];   // the pit's door; the weights' pit's
    r.scen = { type: 'ward', title: 'THE WINDING', text: 'THE FIENDS COME FOR THE WINDING GEAR. KEEP THEM OFF THE CAPSTAN.', note: 'KEEP THE CAPSTAN', won: 'THE CLOCK IS WOUND', lost: 'THE CAPSTAN IS BROKEN',
      keep: { x: P(40, 23)[0], y: 23 * TILE, ref: 'large/lg_capstan', hp: 14, light: 60 },
      waves: [[at('gearspider', 26, 23), at('clocksoldier', 84, 20)], [at('clocksoldier', 78, 20), at('caseclock', 24, 23), at('gearspider', 86, 20)], [at('clocksoldier', 82, 20), at('gearspider', 28, 23)]] };   // from the west floor and down off the winding floor; the last the smallest
    r.plateHand = { '0,0': [], '1,0': [], '2,0': [] };
  },
  // The Weights' Pit: the great weights come down the height of it, past the gallery where the relic's door is; the
  // well over it drops him onto the gallery. A long flight up the pit's east wall from its floor and a short one back to
  // the gallery; in the floor the trap down to the weight sump, the winding room's door beside it.
  clock_6w(r, K) {
    F(K, 'ck_dents', 'ck_sheaves', 'ck_grooves'); K.air(1, 2, 38, 47);
    K.up(18, 47, 17).plat(35, 38, 31, 'ckp_coping').down(30, 23, 8); deck(r, K, 1, 29, 23, 'ckp_gallery');   // up the east wall to the coping, back west to the gallery
    K.wall('ck_grooves', 0, 0, 39, 49, 0.7).wall('ck_drop', 12, 26, 33, 44, 0.6).band('par_weights', 1, 38, 48, { dim: 0.44 }).band('par_escape', 1, 38, 22, { dim: 0.46 });
    K.prop('bgobj/ckb_shaft', 22, 23, { dim: 0.3 }).prop('extras/ex_cage', 6, 16).prop('extras/ex_cage', 34, 40).prop('sf_bob', 26, 48).prop('extras/ex_groove', 4, 36).prop('sx_chain', 33, 48);
    K.hang('sc_fall', 10, 24).hang('sc_fall', 26, 2);
    K.candles(23, 24); K.candles(48, 30);
    K.foe('caseclock', 22, 48).foe('coil', 30, 48).foe('gearspider', 34, 48).foe('gearspider', 38, 48);   // the pit's floor, past the flight's foot
    K.foe('coil', 30, 35).foe('gearspider', 36, 31);   // up the flight; on the coping
    r.calm = [[1, 36, 16, 48], [1, 2, 29, 23]];   // the winding room's door and the sump's trap; the gallery (the well's trap, the relic's door)
    r.plateHand = { '0,0': [], '0,1': [] };
  },
  // The Striking Train: the hours' train, its pin barrel on the striking floor's plinth, the hammers' arbors going up into
  // the dark over it. One long flight soars from beside the stair's door over the barrel to the hammer loft under the
  // vault, where the strikers keep a purse. A bell warden at the barrel, the first; the loft's keepers over it.
  clock_6y(r, K) {
    F(K, 'ck_blocks', 'ck_arbors', 'ck_bearing'); K.air(1, 2, 38, 47);
    K.solid(12, 45, 27, 47);   // the striking floor's plinth
    K.up(5, 47, 25); deck(r, K, 30, 38, 23, 'ckp_frame');   // over the barrel to the hammer loft
    K.wall('ck_bearing', 0, 0, 39, 49, 0.7).wall('ck_train', 12, 6, 27, 21, 0.62).band('par_strike', 1, 38, 48, { dim: 0.44 }).band('par_sil_gears', 1, 38, 30, { dim: 0.5 });
    K.prop('large/lg_barrel', 20, 45).prop('bgobj/ckb_fracture', 20, 30, { dim: 0.26 }).prop('sf_hammer', 33, 48).prop('sf_clapper', 29, 48).prop('extras/ex_cage', 35, 40).prop('sf_tools', 33, 23);
    K.hang('sc_drive', 12, 2).hang('sc_loop', 22, 2);
    K.candles(48, 30); K.candles(23, 31);
    K.ent('chest', 37, 23, { item: 'gold', id: r.id });   // the strikers' purse
    K.foe('bellwarden', 20, 45);   // at the barrel, alone: the first
    K.foe('clocksoldier', 24, 28).foe('clocksoldier', 31, 23).foe('clocksoldier', 35, 23);   // up the flight; on the loft
    K.foe('clockowl', 33, 15).foe('clockowl', 24, 18);   // among the hammers' arbors
    r.debut = 'bellwarden';
    r.calm = [[1, 36, 10, 48], [30, 36, 38, 48]];
    r.plateHand = { '0,0': [], '0,1': [] };
  },
  // The Counterweight Well: the striking train's counterweights ride their guides on the walls. A flight up east to a
  // landing on the wall, the stair back west broken at a landing in its sling, to the carillon loft's trap; in the floor
  // the trap that drops him onto the bearing furnace's east end, by the Conservatory's door. A purse by the striking
  // train's door.
  clock_71(r, K) {
    F(K, 'ck_dents', 'ck_sheaves', 'ck_grooves', STONE); K.air(1, 2, 38, 47);
    K.up(19, 47, 15).plat(34, 38, 33, LIP).down(24, 19, 14).plat(19, 23, 19, 'ckp_cradle').down(2, 2, 17); lip(K, 1, 2, -1);   // up east to the wall, back west to the sling and on to the trap
    K.wall('ck_grooves', 0, 0, 39, 49, 0.7).band('par_weights', 1, 38, 48, { dim: 0.44 }).band('par_strike', 1, 38, 22, { dim: 0.48 });
    K.prop('extras/ex_cage', 10, 40).prop('extras/ex_cage', 30, 12).prop('sf_spring', 26, 48).prop('extras/ex_groove', 36, 26);
    K.hang('sc_fall', 14, 2).hang('sc_fall', 33, 2);
    K.candles(48, 14, 28);
    K.ent('chest', 10, 48, { item: 'gold', id: r.id });
    K.foe('gearspider', 35, 33).foe('clockowl', 14, 26).foe('coil', 29, 48);   // on the wall's landing; in the well; by the trap
    r.calm = [[1, 36, 9, 48], [26, 38, 38, 48], [1, 2, 12, 14]];   // the striking train's door; the trap to the furnace; under the loft's trap
    r.plateHand = { '0,0': [], '0,1': [] };
  },
  // The Carillon Loft: the playing clavier on its dais, the pin barrel that plays the tune and its treble bells, the
  // wires going up to them. The counterweight well's trap at the east end.
  clock_73(r, K) {
    F(K, 'ck_rope', 'ck_frame', 'ck_lace'); K.air(1, 2, 78, 22);
    K.solid(20, 20, 36, 22);   // the clavier's dais
    K.wall('ck_lace', 0, 0, 79, 24, 0.7).band('par_carillon', 1, 78, 23, { dim: 0.45 });
    K.prop('bgobj/ckb_music', 58, 23, { dim: 0.22 }).prop('large/lg_clavier', 28, 20).prop('sf_seat', 22, 20).prop('sf_chimes', 70, 23).prop('extras/ex_fret', 28, 8).prop('extras/ex_cage', 8, 14);
    K.hang('sc_chime', 46, 2).hang('sc_chime', 64, 2);
    K.candles(23, 12, 54); K.candles(20, 34);
    K.foe('caseclock', 23, 20);   // by the clavier
    K.foe('clocksoldier', 65, 23).foe('clocksoldier', 70, 23).foe('clocksoldier', 76, 23);   // under the barrel
    K.foe('bellhead', 66, 11).foe('bellhead', 74, 8);   // among the treble bells
    r.calm = [[1, 2, 14, 23], [36, 2, 52, 23]];   // the upper stair's door; the counterweight well's trap
    r.plateHand = { '0,0': [], '1,0': [] };
  },
};
// The small rooms the plan fills itself (the furnace before the tower, the Laboratory's passage, the fonts, the wayrings,
// the relics' cells, the secrets, the Pendulum Knight's chamber): their own layout, in the tower's stone, oak and brass.
const DRESS = {
  vest: (K) => F(K, 'ck_holes', 'ck_shaft', 'ck_bearing').wall('ck_bearing', 0, 0, K.W - 1, K.H - 1, 0.7).band('par_oil', 1, K.W - 2, 23, { dim: 0.45 })
    .hang('sc_gear', 26, 2).hang('sc_drive', K.W - 26, 2).prop('extras/ex_cage', 6, 12).prop('extras/ex_cage', K.W - 7, 12),
  save: (K) => F(K, 'ck_blocks', 'ck_ribs', 'ck_case').wall('ck_case', 0, 0, 39, 24, 0.7).band('par_bench', 1, 38, 23, { dim: 0.45 })
    .prop('extras/ex_walnut', 9, 23).prop('extras/ex_walnut', 30, 23),
  warp: (K) => F(K, 'ck_rail', 'ck_shaft', 'ck_engine').wall('ck_engine', 0, 0, 39, 24, 0.7).band('par_going', 1, 38, 23, { dim: 0.45 })
    .prop('extras/ex_guard', 9, 23).prop('extras/ex_guard', 30, 23),
  relic: (K) => F(K, 'ck_slick', 'ck_ribs', 'ck_bearing').wall('ck_bearing', 0, 0, 39, 24, 0.7).band('par_dial', 1, 38, 23, { dim: 0.42 })
    .prop('extras/ex_capital', 9, 23).prop('extras/ex_capital', 30, 23).hang('sc_pendulum', 20, 2),
  secret: (K, r) => F(K, 'ck_dents', 'ck_sheaves', 'ck_grooves').wall('ck_grooves', 0, 0, 39, 24, 0.78).prop('sw_spare', 20, 13).prop('extras/ex_rust', 6, 10)
    .prop(r.side === 'W' ? 'sf_barrel' : 'sf_stack', r.side === 'W' ? 30 : 9, 23),
  boss: (K) => F(K, 'ck_pit', 'ck_ribs', 'ck_bearing').wall('ck_bearing', 0, 0, K.W - 1, K.H - 1, 0.72).band('par_pit', 1, K.W - 2, K.H - 2, { dim: 0.46 }).platKind('ckp_frame')
    .prop('extras/ex_capital', 7, K.H - 2).prop('extras/ex_capital', K.W - 8, K.H - 2),
};

// the storm and the burning city, out of every light in the tower (src/castlesky.js); the bells stand open to it
const SKY = { clock_6u: { up: 24, city: 196, moon: { fx: 0.6, y: 70 } } };
export function buildClock(r) {
  if (r.kind !== 'boss') r.noPlate = true;   // (painted whole: tools/art/castle/clock.mjs)
  // the old plate's bays stand nowhere in the tower but the Pendulum Knight's chamber, whose dial niche they make
  if (r.kind !== 'boss') { r.plateHand = {}; for (let i = 0; i < r.cw; i++) for (let j = 0; j < r.ch; j++) r.plateHand[i + ',' + j] = []; }
  const f = ROOM[r.id]; r.wsky ||= stormSky({ up: 60, near: false, ...SKY[r.id] });
  if (f) { const K = kit(r); open(r, K, () => f(r, K)); return; }
  const hand = r.plateHand; buildRoom(r); if (hand) r.plateHand = hand; if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}

// a room of the plan's own, set down with its own name (not the castle's running count, so no other room's name moves)
function room(id, x, y, cw, ch, kind, o = {}) {
  const Ar = AREA.clock, r = new CastleRoom(id, Ar, x, y, cw, ch, kind);
  for (const [cx, cy] of cellsOf(r)) occ.set(cell(cx, cy), id);
  Object.assign(r, o); ROOMS[id] = r; Ar.rooms.push(r); return r;
}
// no way between a and b
const cut = (a, b) => { ROOMS[a].links = ROOMS[a].links.filter((l) => l.to !== b); ROOMS[b].links = ROOMS[b].links.filter((l) => l.to !== a); };
// The Clockwork Tower's own changes to the castle's plan. The weight sump under the lodge (a room of its own): the
// weights' pit's trap drops into it, its stair comes up through the lodge's floor (the short way back to the font). The
// lodge and the lower stair no longer open on the weights' pit: the way in climbs the tower. The weight well is only
// fallen down, from the bell chamber's trap and on through its foot into the weights' pit. The governor room opens off
// the motion works' landing, not the well. The carillon loft's trap into the counterweight well (the loop past the
// striking train); the counterweight well's trap, fallen down onto the furnace's east end by the Conservatory's door.
// The dial gallery's trap into the regulators' hall is only fallen through. The secret's door in the upper stair high on
// its corbel; the hatches over their stairs.
export function planClock({ relink, join }) {
  room('clock_sump', 49, -4, 2, 1, 'room');
  cut('clock_6r', 'clock_6w'); cut('clock_6s', 'clock_6w');
  cut('clock_6v', 'clock_6z'); join('clock_74', 46, -9, 'clock_6z', 47, -9);   // the governor room off the motion works
  cut('clock_6u', 'clock_6v'); join('clock_6u', 49, -10, 'clock_6v', 49, -9, { hx: 6, drop: true });   // down the weight well
  cut('clock_6v', 'clock_6w'); join('clock_6v', 49, -7, 'clock_6w', 49, -6, { hx: 12, drop: true });   // on through its foot onto the weights' gallery
  join('clock_6w', 49, -5, 'clock_sump', 49, -4, { hx: 10, drop: true });   // the weights' pit's trap into the sump
  join('clock_sump', 50, -4, 'clock_6r', 50, -5, { hx: 4 });   // the sump's stair up through the lodge's floor
  join('clock_73', 52, -8, 'clock_71', 52, -7, { hx: 1 });   // the carillon loft's trap
  join('clock_71', 52, -6, 'clock_6q', 52, -5, { hx: 31, drop: true });   // down onto the furnace's east end
  cut('clock_72', 'clock_77'); join('clock_77', 44, -8, 'clock_72', 44, -7, { hx: 16, drop: true });   // the dial gallery's trap into the regulators' hall
  relink('clock_6r', 'clock_6s', { hx: 24 });
  relink('clock_6s', 'clock_6t', { hx: 29 });
  relink('clock_6t', 'clock_ct', { fa: 15 });   // the secret's door on its corbel over the first floor
  relink('clock_72', 'clock_75', { fa: 19 });   // the pendulum pit's door on its sill in the regulators' hall
  relink('clock_6u', 'clock_74', { hx: 19 });
  relink('clock_74', 'clock_77', { hx: 20 });
  relink('clock_6x', 'clock_77', { hx: 30 });
}
