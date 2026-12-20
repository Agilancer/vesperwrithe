// The Outer Ramparts, room by room: the castle's outer curtain above Phobos, read as its watch kept it. He comes in out
// of the Conservatory through the spirit passage to the sally port, whose stair climbs in the wall to the hoarding: the
// west curtain's walk, open to the sky, the timber gallery over it (the gaol door at its end) and the West Tower's door
// on the terrace by its font. The tower, the hub, goes down past its font and its wayring to the postern head, where the
// trap falls to the Menagerie's leap shaft. East of it the casemates run under the walk to the barbican, whose stair
// goes down into its yard and up its great flight to the bastion top and the springald. From the bastion the way climbs
// the east face (the breach, the East Tower and its midway font) to the beacon tower's roof; the winch house over the
// gate drops him through its murder hole into the gate passage, and the gate tower's stair climbs to the watch tower,
// the high walk and its alarm loft (the deep wayring), and the calm before the Rampart Wyvern, its font at the foot of
// the stair. Four short ways back toward the way in: the watch tower's trap into the guard room by the hub's top door;
// the gate tower's trap down the fallen inner stair to the casemates; the bastion's trap into the casemates; the
// postern's trap to the Menagerie. Stone, timber and iron in the wind: the dead do not claw up here. Rules:
// docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Art: docs/RAMPARTS_ART.md, docs/RAMPARTS_CATALOG.md.
import { TILE, ROOMS, T } from '../rooms.js';
import { buildRoom, shellOf, cutLinks, AREA, CastleRoom, occ, K as cell, cellsOf } from '../castle.js';
import { kit } from '../areakit.js';

const STONE = ['#8f98b5', '#6a7095', '#4c4f76', '#353558', '#24223f'];   // the curtain's stone treads and strings
const OAK = ['#b3824a', '#8a5a30', '#653c22', '#45271a', '#2b1814'];     // the hoardings' and lofts' oak flights
const LIP = 'rpp_stair', INK = '#0d0b12';
// a room under the walk: its vault, its stone, the dark of the wall's thickness
const F = (K, floor = 'rp_walk', ceil = 'rp_vault', fill = 'rp_batter', tones = STONE) => K.skin(fill, floor, ceil, 2, 0.28).fog(INK).tone(0.7, tones);
// out on the walls: no vault, the night behind (the weather over the pass, the far roofs, the storm parapet's torn colours
// in the wind); the landmark plate's skyline stays off it, so its moon is the only one
const sky = (r, K, o = {}) => {
  r.outdoor = true; r.noPlate = true;
  K.skin(o.fill || 'rp_batter', o.floor || 'rp_walk', o.ceil || null, 2, 0.26).fog(INK).tone(0.7, o.tones || STONE);
  return K.par('par_sil_weather', 0.03, 44).par(o.far || 'par_sil_castle', 0.09, 18).par(o.near || 'par_sil_poles', 0.2, 0, { ground: INK });
};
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
// a flight built on its own masonry, a stone stair in the wall's thickness: n steps from its head (x, y) down toward d
const mass = (K, x, y, n, d) => { for (let i = 1; i < n; i++) K.solid(x + d * i, y + i + 1, x + d * i, y + n); };
const bell = (x, y, ref, top = false) => ({ x: x * TILE + 8, y: y * TILE, ref, top });

const ROOM = {
  // ARRIVE. The Sally Port: the low postern in the curtain's foot, out of the Conservatory's spirit passage. The sally
  // stair climbs in the wall's thickness: east to a landing on its pier, and back west over itself to the hoarding's
  // trap. Off the landing, a drop of a man's height, the sally guard's chamber: the bills and the ready shields racked,
  // the loop shuttered. Nothing lives here.
  ramparts_8e(r, K) {
    F(K, 'rp_tar', 'rp_vault'); K.air(1, 2, 38, 22);
    K.up(4, 22, 11).solid(15, 12, 20, 22).solid(21, 16, 38, 22);   // east up to the pier; the guard chamber's floor beside it
    K.down(9, 2, 10); lip(K, 8, 9, -1);   // and back west over itself to the trap
    K.wall('rp_batter', 0, 0, 39, 24, 0.7).wall('rp_rake', 3, 4, 10, 11, 0.62).band('par_under', 1, 14, 23, { dim: 0.45 }).band('par_watch', 21, 38, 16, { dim: 0.46 });
    K.prop('sf_bills', 26, 16).prop('sf_reserve', 30, 16).prop('sf_reserve', 33, 16).prop('sf_pitch', 36, 16).prop('sw_shutter', 29, 9).prop('sw_duty', 35, 10)
      .prop('sf_bills', 10, 23).prop('extras/ex_lamp', 4, 17).prop('extras/ex_runs', 13, 7).prop('extras/ex_lamp', 23, 11);
    K.candles(23, 12); K.candles(16, 24);
    r.calm = [[1, 2, 38, 23]];
  },
  // A HALL IN TWO TIERS, open to the sky. The Hoarding: the west curtain's walk sunk behind its parapet, the sally port's
  // trap and the font's door at its west end; the West Tower's terrace stands over its east end, one flight up, the
  // tower's door on it. Over the walk the timber hoarding hangs out on its putlogs: a long flight climbs to it along the
  // walk, and at its end the gaol door (the Gaoler's Key). A storm harpy over the terrace, the first.
  ramparts_88(r, K) {
    sky(r, K, { floor: 'rp_walk', far: 'par_sil_phobos' }); K.air(1, 0, 78, 47);
    K.solid(54, 36, 78, 47);   // the terrace, the tower's footing
    K.up(42, 47, 12);   // up east from the walk to the terrace
    K.up(15, 47, 25); K.plat(1, 38, 23, 'rpp_hoard');   // the hoarding's flight and its gallery
    K.wall('rp_putlogs', 54, 0, 78, 35, 0.66).wall('rp_brattice', 1, 9, 38, 22, 0.62).band('par_curtain', 1, 53, 48, { dim: 0.42 }).band('par_gallery', 1, 38, 23, { dim: 0.46 });
    K.prop('large/lg_hoard', 16, 23).prop('sf_shot', 6, 23).prop('sf_pitch', 30, 23).prop('extras/ex_mast', 66, 36).prop('extras/ex_putlog', 24, 48, { dim: 0.2 })
      .prop('sf_sand', 35, 48).prop('sx_grass', 40, 48).prop('extras/ex_burn', 64, 16).prop('extras/ex_rust', 72, 26).prop('sw_spout', 56, 8);
    K.hang('sc_halyard', 26, 24);   // a watch colour from the hoarding's sill
    K.ent('chest', 8, 23, { item: 'gold', id: r.id });   // a purse on the hoarding: the wrong turn pays
    K.foe('stormharpy', 56, 14);   // over the terrace, alone: the first
    K.foe('halberdier', 19, 23).foe('bannerknight', 22, 23).foe('crossbowman', 28, 23).foe('halberdier', 31, 23).foe('halberdier', 34, 23).foe('bannerknight', 37, 23);   // along the hoarding
    K.foe('halberdier', 25, 48).foe('bannerknight', 29, 48).foe('crossbowman', 33, 48).foe('halberdier', 37, 48).foe('javelineer', 40, 48);   // on the walk
    r.debut = 'stormharpy';
    // the air; the gaol door's end of the hoarding; the walk's west end with the trap and the font's door; the terrace's
    // flight and the tower's door
    r.calm = [[1, 0, 78, 13], [1, 14, 13, 23], [37, 14, 78, 35], [1, 24, 22, 48], [42, 36, 53, 48], [57, 36, 78, 48]];
  },
  // SET PIECE, the hub. The West Tower: guard stages over its well, a stair in its thickness. The hoarding's door and the
  // guard room's at the top; a flight down east to the first stage's landing and back west over itself, the font's door
  // at the stage's west end; on down east across the well to the second stage, the wayring's door; on down west to the
  // tower's foot, the postern head's door; the secret's door high in the foot's west wall, on its corbel.
  ramparts_87(r, K) {
    F(K, 'rp_mass', 'rp_cone', 'rp_putlogs'); K.air(1, 2, 38, 97);
    K.down(13, 23, 25); K.plat(1, 12, 23, LIP).plat(16, 38, 23, LIP);   // the top stage: down east to the landing (the stairwell open over its second steps)
    K.up(10, 72, 25); K.plat(1, 31, 48, LIP).plat(35, 38, 48, LIP);   // the first stage: the landing at its east end, the font's door at its west
    K.down(4, 73, 25); K.plat(1, 3, 73, LIP).plat(7, 38, 73, LIP);   // the second stage, the wayring's door; down west to the foot
    K.plat(1, 3, 91, 'rpp_offset');   // the secret's corbel
    K.wall('rp_putlogs', 0, 0, 39, 99, 0.7).wall('rp_sheet', 16, 4, 23, 11, 0.6).wall('rp_lair', 24, 78, 31, 85, 0.6)
      .band('par_storeys', 1, 38, 98, { dim: 0.42 }).band('par_storeys', 1, 38, 73, { dim: 0.46, dx: 170 }).band('par_storeys', 1, 38, 48, { dim: 0.44, dx: 340 }).band('par_watch', 1, 38, 23, { dim: 0.47 });
    K.prop('sw_duty', 30, 13).prop('extras/ex_lamp', 22, 15).prop('sf_watch', 30, 48).prop('sw_call', 24, 38).prop('extras/ex_lamp', 34, 64).prop('sf_oil', 30, 73)
      .prop('extras/ex_rift', 20, 60).prop('sf_coil', 34, 98).prop('sx_debris', 18, 98).prop('extras/ex_lamp', 8, 88).prop('extras/ex_lime', 36, 84);
    K.candles(98, 12); K.candles(73, 24); K.candles(48, 16); K.candles(23, 30);
    K.foe('stormharpy', 32, 56).foe('stormharpy', 36, 57);   // in the well under the first stage's landing: met again
    K.foe('crossbowman', 31, 73).foe('halberdier', 26, 48).foe('halberdier', 22, 48);   // on the second stage; on the first
    K.foe('halberdier', 20, 23).foe('bannerknight', 25, 23).foe('halberdier', 20, 98).foe('bannerknight', 24, 98);   // midway along the top stage and the foot
    // the doors' ends of every stage, and the air between: the fill keeps to the first stage's middle, the well and the second stage
    r.calm = [[1, 2, 38, 23], [1, 24, 38, 39], [1, 40, 23, 48], [32, 40, 38, 48], [1, 49, 25, 63], [26, 59, 38, 70], [1, 64, 26, 73], [1, 74, 38, 98]];
  },
  // The Postern Head: the old postern stair's head, the trap in its floor that falls down the leap shaft to the Menagerie
  // (only the Spire Leap comes back up it). The tower's door on its threshold, four steps down to the floor; the
  // casemates' door at the east end.
  ramparts_7w(r, K) {
    F(K, 'rp_walk', 'rp_vault'); K.air(1, 2, 38, 22);
    K.solid(1, 19, 10, 22).down(11, 19, 4);   // the tower door's threshold and its steps
    K.wall('rp_batter', 0, 0, 39, 24, 0.7).band('par_curtain', 11, 38, 23, { dim: 0.45 }).band('par_watch', 1, 10, 19, { dim: 0.48 });
    K.prop('large/lg_hatch', 33.5, 23).prop('sw_bell', 26, 14).prop('sf_horn', 20, 23).prop('extras/ex_drip', 14, 7).prop('extras/ex_wind', 30, 6);
    K.candles(23, 16); K.candles(19, 6);
    K.foe('halberdier', 16, 23).foe('halberdier', 18, 23).foe('bannerknight', 20, 23);   // between the tower's door and the trap
    r.calm = [[1, 2, 15, 23], [21, 2, 38, 23]];   // the tower's door and its steps; the trap and the casemates' door
  },
  // SET PIECE. The Casemates: the vaulted chambers under the walk, the loops in the outer wall, the pitch store behind
  // the arcade. The doors stand on their sills four rows over the casemate floor; the stair to the inner stair's trap
  // climbs west from the floor to a landing on the end wall over the postern, and turns back east over itself to the
  // trap. The bastion's trap falls in over the floor's east half.
  ramparts_7x(r, K) {
    F(K, 'rp_tar', 'rp_vault'); K.air(1, 2, 78, 22);
    K.solid(1, 19, 7, 22).solid(66, 19, 78, 22).solid(64, 21, 65, 22);   // the sills; a step to the east one
    K.down(5, 12, 11).plat(1, 4, 12, LIP).up(2, 11, 10); lip(K, 7, 11, 1);   // up west to the landing, back east to the inner stair's trap
    K.wall('rp_batter', 0, 0, 79, 24, 0.7).wall('rp_rain', 15, 2, 65, 22, 0.66).band('par_under', 15, 63, 23, { dim: 0.42 }).band('par_return', 66, 78, 19, { dim: 0.48 });
    K.prop('sw_shutter', 24, 13).prop('sw_shutter', 38, 13).prop('sw_shutter', 54, 13).prop('extras/ex_putlog', 31, 23, { dim: 0.25 }).prop('extras/ex_putlog', 47, 23, { dim: 0.25 })
      .prop('sf_tank', 20, 23).prop('sf_oil', 58, 23).prop('sf_pitch', 61, 23).prop('extras/ex_smoke', 36, 7).prop('sf_bolts', 72, 19);
    K.candles(23, 27, 42); K.candles(19, 3);
    K.foe('bannerknight', 22, 23).foe('halberdier', 26, 23);   // the casemate floor, west of the bastion's trap
    K.foe('halberdier', 58, 23).foe('halberdier', 60, 23).foe('bannerknight', 63, 23);   // by the pitch store
    r.calm = [[1, 2, 17, 23], [29, 2, 57, 23], [67, 2, 78, 23]];   // the postern's sill and the inner stair; the bastion's trap; the barbican's sill
  },
  // A HALL IN TWO TIERS, open to the sky. The Barbican: the outwork before the gate. From the casemates' door the gallery
  // runs out along the bastion's inner face to the great flight, which climbs the whole height of the outwork from a pier
  // in the yard to the bastion's trap: up it west to the bastion, or down it to the yard. The yard keeps a purse, and on
  // its sill by the west wall the lantern's dark door. A kite rider over the yard, the first. Over the flight the paving
  // is broken where the bastion's walk was breached: a fall from the breach comes down onto the flight.
  ramparts_7y(r, K) {
    sky(r, K, { floor: 'rp_sod' }); K.air(1, 2, 78, 47); K.air(40, 0, 78, 1).air(10, 0, 21, 1);   // the sky over the yard's outer half; the bastion's paving over its inner, broken under the breach
    K.plat(1, 23, 23, 'rpp_walk');   // the casemates' door and the gallery out to the flight
    K.solid(42, 44, 46, 47).up(38, 47, 4);   // the pier and its steps
    K.down(3, 2, 42); lip(K, 1, 3, -1);   // the great flight, back west to the bastion's trap
    K.plat(1, 3, 44, 'rpp_offset');   // the dark door's sill
    K.wall('rp_rain', 0, 0, 39, 33, 0.62).band('par_return', 1, 78, 48, { dim: 0.4 });   // the bastion's inner face the flight climbs
    K.prop('sf_cart', 54, 48).prop('sf_lanyard', 70, 48).prop('sf_reserve', 16, 48).prop('sx_debris', 34, 48).prop('sx_grass', 62, 48).prop('extras/ex_buttress', 76, 48, { dim: 0.2 })
      .prop('sf_cap', 44, 44);
    K.hang('sc_halyard', 28, 2);   // a watch colour from the bastion's paving
    K.ent('chest', 60, 48, { item: 'gold', id: r.id });
    K.foe('kiterider', 64, 36);   // over the yard, alone: the first
    K.foe('javelineer', 54, 48).foe('halberdier', 50, 48);   // in the yard, by the pier
    r.debut = 'kiterider';
    r.calm = [[1, 0, 40, 30], [1, 31, 26, 48]];   // the casemates' door and the walk, the great flight's head under the bastion's trap; the dark door's sill
  },
  // SET PIECE, open to the sky. The Bastion Top: the springald on its emplacement behind the merlons, the bolts and the
  // drop stones by it; the West Tower's flank with the watch's broken staff; the trap from the barbican's flight comes up
  // in the middle, the casemates' trap at the west end, the east breach's door at the other. Between them the walk is
  // breached: twelve tiles of it are gone into the barbican below, and over the gap the masons' gantry hangs its rings
  // on their chains. He swings over on the Briar Grapple; a miss drops him onto the barbican's great flight, and up it
  // he comes again. The first time, the fiends come to break the engine: keep them off the springald (the breach is
  // shut with the doors while they come).
  ramparts_7z(r, K) {
    sky(r, K, { floor: 'rp_flat', far: 'par_sil_peaks' }); K.air(1, 0, 78, 22);
    K.solid(20, 20, 32, 22);   // the emplacement
    K.air(50, 23, 61, 24); r.holes = [[50, 61]];   // the breach, open to the barbican
    K.plat(47, 64, 2, 'rpp_poles').pole(47, 3, 23, OAK).pole(64, 3, 23, OAK);   // the masons' gantry over it: two standards and a putlog beam
    for (const x of [52, 56, 60]) r.rings.push({ x: x * TILE + 8, y: 14 * TILE });   // the grapple's rings, hung from the beam
    K.wall('rp_putlogs', 0, 0, 10, 22, 0.66).band('par_scorched', 62, 78, 23, { dim: 0.34 });
    K.prop('bgobj/rpb_breach', 56, 23, { dim: 0.3 }).prop('sf_cap', 48, 23).prop('sx_debris', 63, 23).prop('sf_chisel', 66, 23);
    K.prop('sf_bolts', 36, 23).prop('sf_shot', 17, 23).prop('sf_lanyard', 13, 23).prop('extras/ex_cresset', 8, 15).prop('sx_bolt', 30, 20).prop('sf_spear', 70, 23).prop('extras/ex_rust', 4, 18);
    K.hang('sw_stump', 5.25, 9);
    K.foe('kiterider', 12, 10).foe('kiterider', 18, 6);   // over the tower's flank: met again
    K.foe('crossbowman', 21, 20).foe('halberdier', 67, 23);   // at the engine; on the east walk
    r.calm = [[23, 0, 78, 23]];   // the barbican's trap, the walk, the breach and the breach's door
    r.scen = { type: 'ward', title: 'THE ENGINE', text: 'THE FIENDS COME FOR THE SPRINGALD. KEEP THEM OFF THE ENGINE.', note: 'KEEP THE SPRINGALD', won: 'THE ENGINE STANDS', lost: 'THE ENGINE IS BROKEN',
      keep: { x: P(26, 20)[0], y: 20 * TILE, ref: 'large/lg_springald', hp: 14, light: 50 },
      waves: [[at('halberdier', 8, 23), at('kiterider', 44, 10)], [at('javelineer', 48, 23), at('stormharpy', 10, 12), at('halberdier', 6, 23)], [at('kiterider', 14, 10), at('javelineer', 46, 23)]] };   // from the tower's flank and the east walk, within 24 of the engine; the last the smallest
  },
  // The East Breach: where the curtain's face has peeled away to its heart. From the bastion's door a flight climbs east
  // to a landing on the broken stub of the old wall and turns back west to the East Tower's trap.
  ramparts_8c(r, K) {
    F(K, 'rp_walk', 'rp_joist', 'rp_core'); K.air(1, 2, 38, 22);
    K.up(25, 22, 10).plat(35, 38, 13, 'rpp_stub').down(27, 2, 11); lip(K, 26, 27, -1);   // up east to the stub, back west to the trap
    K.wall('rp_core', 0, 0, 39, 24, 0.7).wall('rp_rain', 1, 2, 22, 22, 0.66).band('par_wound', 1, 24, 23, { dim: 0.42 });
    K.prop('extras/ex_rift', 8, 12).prop('sf_cap', 6, 23).prop('sx_debris', 14, 23).prop('sf_jack', 20, 23).prop('extras/ex_runs', 30, 22).prop('extras/ex_wind', 12, 5);
    K.candles(23, 10);
    K.foe('halberdier', 19, 23).foe('halberdier', 21, 23).foe('bannerknight', 22, 23);
    r.calm = [[1, 2, 17, 23], [24, 2, 38, 23]];   // the bastion's door; the flights, the stub and under the trap
  },
  // The East Tower: the guard stage over the breach. From its trap a long flight climbs west to east across the tower to
  // the stage's deck; from the deck the stone stair climbs back west in the tower's thickness to the beacon tower's
  // trap. The midway font's door at the foot.
  ramparts_8b(r, K) {
    F(K, 'rp_mass', 'rp_cone', 'rp_putlogs'); K.air(1, 2, 38, 47);
    K.up(12, 47, 25); K.plat(25, 33, 23, LIP).plat(37, 38, 23, LIP);   // across the tower to the guard stage (the well open over its second steps)
    K.down(4, 2, 21); mass(K, 4, 2, 21, 1); K.solid(1, 3, 4, 23); lip(K, 3, 4, -1);   // the stone stair in the west wall, to the beacon tower's trap
    K.wall('rp_putlogs', 0, 0, 39, 49, 0.7).wall('rp_glaze', 28, 4, 35, 11, 0.62).band('par_watch', 1, 38, 48, { dim: 0.44 }).band('par_round', 25, 38, 23, { dim: 0.46 });
    K.prop('sf_watch', 32, 23).prop('sw_duty', 36, 15).prop('sf_horn', 7, 48).prop('extras/ex_lamp', 34, 38).prop('sx_ring', 20, 48).prop('extras/ex_oxide', 30, 30);
    K.candles(48, 6); K.candles(23, 28);
    K.foe('bannerknight', 27, 23).foe('halberdier', 29, 23).foe('crossbowman', 32, 23).foe('javelineer', 37, 23).foe('stormharpy', 30, 12).foe('kiterider', 35, 6);   // on the guard stage; over it
    r.calm = [[1, 24, 12, 49], [17, 24, 38, 49], [1, 2, 24, 23]];   // the font's door; the breach's trap and the stage; the stone stair to the beacon's trap
  },
  // SET PIECE, its roof open to the sky. The Beacon Tower: the signal fire's cage on the roof, the cold baskets by it.
  // From the East Tower's trap a flight climbs east to a landing on the tower's east wall and turns back west up to the
  // roof; the winch house's door at the foot. The first
  // time the beacon is cold and the dark comes up the tower: kindle every fire.
  ramparts_85(r, K) {
    sky(r, K, { floor: 'rp_flat', far: 'spire:par_sil_vanes', tones: OAK }); K.air(1, 0, 38, 47);
    K.up(23, 47, 12).plat(35, 38, 36, LIP).down(25, 23, 13);   // up east to the landing, back west up to the roof
    K.plat(1, 24, 23, 'rpp_gutter');   // the roof, its well open over the stair
    K.wall('rp_sheet', 0, 24, 39, 49, 0.68).band('par_round', 1, 38, 48, { dim: 0.42 });
    K.prop('large/lg_watch', 17, 23).prop('sf_basket', 13, 23).prop('sf_sand', 11, 23).prop('sf_beater', 23, 23).prop('sf_oil', 37, 48).prop('sw_watch', 30, 40)
      .prop('sw_gauge', 8, 40);
    K.ent('brazier', 8, 23, { kindle: true }).ent('brazier', 21, 23, { kindle: true }).ent('brazier', 31, 48, { kindle: true });
    K.ent('chest', 4, 23, { item: 'gold', id: r.id });
    K.foe('halberdier', 33, 48).foe('crossbowman', 10, 23).foe('stormharpy', 20, 12).foe('kiterider', 30, 8);   // at the tower's foot; on the roof and over it
    r.calm = [[1, 24, 26, 48]];   // the trap and the winch house's door
    r.scen = { type: 'kindle', title: 'THE BEACON', text: 'THE BEACON IS COLD AND THE DARK COMES UP THE TOWER. KINDLE EVERY FIRE.', note: 'KINDLE THE FIRES', won: 'THE BEACON BURNS',
      pool: ['crossbowman', 'stormharpy', 'halberdier'], max: 3, every: 120 };
  },
  // SET PIECE. The Winch House over the gate: the great windlass on its winding floor between the lead caps, the hoist
  // blocks over the two murder holes in its floor. The beacon tower's door at the east end; the west hole drops him into
  // the gate passage, the east one is the inner gate's stair up. The portcullis is drawn up into the gatehouse's arch on
  // the winding floor, its foot two rows over the boards: he slides under it, beside the windlass. A dust devil on the
  // winding floor, the first.
  ramparts_84(r, K) {
    F(K, 'rp_hatch', 'rp_joist', 'rp_putlogs', OAK); K.air(1, 2, 78, 22);
    K.solid(30, 20, 50, 22);   // the winding floor
    K.solid(37, 10, 43, 17).prop('barbican:surfaces/bb_portcullis_grid', 40.5, 18, { layer: 'mid' });   // the portcullis in the arch
    K.wall('rp_brattice', 0, 0, 79, 24, 0.7).wall('rp_putlogs', 30, 2, 50, 19, 0.62).band('par_loft', 1, 29, 23, { dim: 0.44 }).band('par_loft', 51, 78, 23, { dim: 0.44, dx: 200 });
    K.prop('bgobj/rpb_winch', 40, 20, { dim: 0.22 }).prop('sf_coil', 34, 20).prop('sf_jack', 47, 20).prop('sw_link', 24, 12).prop('sw_cleat', 56, 13).prop('sf_shot', 8, 23).prop('sf_tank', 62, 23);
    K.hang('sc_hoist', 5, 2).hang('sc_tongs', 71, 2);
    K.candles(23, 22, 58);
    K.foe('dustdevil', 46, 20);   // on the winding floor by the portcullis, alone: the first
    K.foe('bannerknight', 22, 23).foe('crossbowman', 12, 23);   // by the west hole
    r.debut = 'dustdevil';
    r.calm = [[49, 2, 78, 23], [37, 2, 43, 9]];   // the beacon tower's door and the inner gate's hole; over the portcullis
  },
  // The Gate Passage: the low vault under the murder holes, the portcullis's grooves in its walls, the gate tower's door
  // at the west end and the inner gate's at the east; the winch house's hole drops him in over the passage.
  ramparts_83(r, K) {
    F(K, 'rp_walk', 'rp_vault'); K.air(1, 10, 38, 22); K.air(2, 2, 7, 9);   // the vault, and the murder hole's shaft through it
    K.wall('rp_batter', 0, 0, 39, 24, 0.7).band('par_rear', 1, 38, 23, { dim: 0.42 });
    K.prop('extras/ex_drip', 28, 11).prop('sw_spout', 12, 15).prop('extras/ex_outlet', 33, 17).prop('sx_bolt', 24, 23).prop('sx_ring', 9, 23).prop('extras/ex_rust', 20, 15);
    K.candles(23, 24);
    K.foe('dustdevil', 20, 23).foe('dustdevil', 21, 23).foe('halberdier', 19, 23);   // met again, midway along the passage
    r.calm = [[1, 2, 18, 23], [22, 2, 38, 23]];   // the gate tower's door and under the murder hole; the inner gate's door
  },
  // The Inner Gate: the guard's lodge inside the gate, the stair up the gate's masonry to the winch house's east hole.
  ramparts_8a(r, K) {
    F(K, 'rp_walk', 'rp_joist', 'rp_putlogs', OAK); K.air(1, 2, 38, 22);
    K.up(11, 22, 21); lip(K, 28, 31, 1);   // up east to the winch house
    K.solid(35, 2, 38, 22);   // the gate's masonry, the stair's end wall
    K.wall('rp_putlogs', 0, 0, 39, 24, 0.7).band('par_return', 1, 38, 23, { dim: 0.45 });
    K.prop('sf_bills', 6, 23).prop('sw_call', 10, 15).prop('sf_post', 30, 23).prop('extras/ex_end', 22, 6).prop('sf_reserve', 33, 23);
    K.candles(23, 11);
    K.foe('halberdier', 20, 23).foe('halberdier', 22, 23).foe('bannerknight', 24, 23);
    r.calm = [[1, 2, 17, 23], [27, 2, 38, 23]];   // the passage's door; the stair's head under the hole
  },
  // The Gate Tower: from the gate passage's door a stone flight climbs west up the gate's masonry to a landing, and the
  // stair turns back east over it and up to the top stage, the watch tower's door at its west end. The alarm rope hangs
  // down the tower's void from the loft. In the floor by the passage's door the trap down the fallen inner stair.
  ramparts_81(r, K) {
    F(K, 'rp_mass', 'rp_pull', 'rp_batter'); K.air(1, 2, 38, 47);
    K.down(8, 36, 12); mass(K, 8, 36, 12, 1); K.solid(1, 36, 7, 47).solid(8, 37, 8, 47);   // up west on the gate's masonry to its landing
    K.up(2, 35, 13); K.plat(1, 11, 23, LIP);   // back east over it to the top stage (its well open over the second steps), west along it to the door
    K.wall('rp_batter', 0, 0, 39, 49, 0.7).wall('rp_stair', 24, 6, 31, 13, 0.6).band('par_loft', 1, 13, 23, { dim: 0.46 }).band('par_watch', 20, 38, 48, { dim: 0.46 });
    K.prop('sw_relief', 30, 30).prop('extras/ex_lamp', 34, 38).prop('sf_spear', 23, 48).prop('sw_lost', 6, 14).prop('extras/ex_drip', 22, 16).prop('sf_reserve', 4, 36);
    K.hang('sc_alarm', 30, 2);
    K.candles(48, 22); K.candles(36, 6);
    K.foe('halberdier', 5, 36).foe('bannerknight', 21, 48).foe('stormharpy', 30, 8);   // on the landing; at the flight's foot; in the void
    r.calm = [[1, 2, 13, 31], [22, 32, 38, 48]];   // the watch tower's door and the top stage; the passage's door and the trap
  },
  // The Fallen Inner Stair: the stair between the gate tower and the casemates fell; its sockets and handrail groove
  // remain on the wall and its last landing holds under the gate tower's trap, the bolt store's door at one end and the
  // masons' loft's at the other. A flight was set up from the casemates' trap to it since.
  ramparts_80(r, K) {
    F(K, 'rp_tar', 'rp_rafters', 'rp_core'); K.air(1, 2, 38, 47);
    K.down(5, 23, 25); K.plat(1, 4, 23, 'rpp_stub').plat(8, 38, 23, 'rpp_stub');   // up west from the casemates' trap to the last landing
    K.wall('rp_core', 0, 0, 39, 49, 0.7).wall('rp_stair', 20, 6, 27, 13, 0.6).band('par_return', 1, 38, 48, { dim: 0.42 });
    K.prop('sf_cap', 30, 48).prop('sx_debris', 22, 48).prop('sf_char', 17, 48).prop('extras/ex_rift', 34, 34).prop('sf_chisel', 26, 23).prop('extras/ex_wind', 12, 30);
    K.candles(48, 34); K.candles(23, 14);
    K.foe('halberdier', 21, 48).foe('bannerknight', 24, 48).foe('halberdier', 26, 48).foe('halberdier', 31, 48).foe('javelineer', 34, 48).foe('bannerknight', 37, 48);   // round the stair's foot
    r.calm = [[1, 2, 13, 23], [26, 2, 38, 23], [1, 24, 27, 48]];   // the masons' door; under the gate tower's trap and the bolt store's door; the casemates' trap
  },
  // The Bolt Store: the springald's bolts in their boxes, the bills racked, a burnt engine kept for its iron.
  ramparts_86(r, K) {
    F(K, 'rp_flat', 'rp_rafters', 'rp_putlogs', OAK); K.air(1, 2, 38, 22);
    K.solid(22, 20, 38, 22);   // the store's dais
    K.wall('rp_brattice', 0, 0, 39, 24, 0.7).band('par_under', 1, 38, 23, { dim: 0.45 });
    K.prop('large/lg_wreck', 29, 20).prop('sf_bolts', 13, 23).prop('sf_bolts', 17, 23).prop('sf_bills', 24, 20).prop('extras/ex_char', 30, 10);
    K.candles(23, 12);
    K.ent('chest', 35, 20, { item: 'arms', id: r.id });
    K.foe('crossbowman', 28, 20).foe('bannerknight', 18, 23);
    r.calm = [[1, 2, 9, 23]];   // the stair's door
  },
  // The Masons' Loft: the repair scaffold and the stone crane over the well where the masons' stone comes up. From the
  // scaffold's deck a timber flight goes down west to the masons' pier and turns back east down to the floor of the
  // well, where they left a purse among the stone.
  ramparts_8f(r, K) {
    F(K, 'rp_flat', 'rp_rafters', 'rp_putlogs', OAK); K.air(1, 2, 38, 47);
    K.plat(14, 38, 23, 'rpp_poles').up(2, 34, 12);   // the scaffold's deck, and down west off its end
    K.solid(1, 35, 5, 47).down(6, 35, 13);   // the masons' pier, and back east off it to the well's floor
    K.wall('rp_putlogs', 0, 0, 39, 49, 0.7).wall('rp_sheet', 24, 28, 31, 35, 0.6).band('par_lead', 6, 38, 48, { dim: 0.42 }).band('par_lead', 14, 38, 23, { dim: 0.46, dx: 200 });
    K.prop('large/lg_crane', 26, 23).prop('sf_saw', 35, 48).prop('sf_mortar', 24, 48).prop('sf_roll', 28, 48).prop('sf_poles', 34, 23).prop('sf_chisel', 3, 35).prop('extras/ex_scaffold', 20, 48);
    K.hang('sc_tongs', 30, 24);
    K.candles(48, 31); K.candles(23, 18); K.candles(35, 4);
    K.ent('chest', 33, 48, { item: 'gold', id: r.id });
    K.foe('javelineer', 26, 48).foe('halberdier', 18, 23);
    r.calm = [[14, 2, 38, 23]];   // the scaffold's deck and the stair's door
  },
  // Open to the sky. The High Walk and the Alarm Loft: the wall walk east from the watch tower over the gate, past the
  // alarm loft's bell on its stage, to the deep wayring's door. The first time the watch is dead at its post: ring the
  // alarm before the dark comes over the walk.
  ramparts_82(r, K) {
    sky(r, K, { floor: 'rp_walk', far: 'par_sil_wall' }); K.air(1, 0, 78, 22);
    K.solid(52, 19, 66, 22).up(48, 22, 4).down(67, 19, 4);   // the loft's stage, a step up each side
    K.band('par_bridge', 1, 30, 23, { dim: 0.36 });
    K.prop('bgobj/rpb_alarm', 59, 19, { dim: 0.3 }).prop('sf_horn', 36, 23).prop('sf_post', 10, 23).prop('sf_watch', 24, 23).prop('sx_grass', 44, 23).prop('extras/ex_mast', 72, 23);
    K.foe('kiterider', 34, 10).foe('crossbowman', 54, 19).foe('stormharpy', 44, 12).foe('halberdier', 30, 23);
    r.calm = [[1, 0, 23, 23], [57, 0, 78, 23]];   // the watch tower's door; the loft's stage's east end and the wayring's
    r.scen = { type: 'toll', title: 'THE ALARM', text: 'THE WATCH IS DEAD AT ITS POST. RING THE ALARM BEFORE THE DARK.', note: 'RING THE ALARM', won: 'THE ALARM IS RUNG', lateTitle: 'THE DARK HAS COME',
      bells: [bell(22, 23, 'large/lg_call'), bell(59, 19, 'large/lg_call')], time: 1500,
      pool: ['crossbowman', 'stormharpy', 'kiterider'], points: [P(14, 23), P(40, 23), P(72, 23)], max: 3, every: 130,
      late: [at('halberdier', 38, 23), at('kiterider', 60, 10)] };
  },
  // The Watch Tower at the west end of the high walk: the gate tower's door on its sill, the approach's at the foot,
  // and in the floor the trap into the guard room. A flight climbs the tower to its top stage, the high walk's door and
  // the watch's purse. The wyvern's brood roosts here.
  ramparts_89(r, K) {
    F(K, 'rp_walk', 'rp_cone', 'rp_putlogs'); K.air(1, 2, 38, 47);
    K.solid(30, 44, 38, 47).up(26, 47, 4);   // the gate tower door's sill, its steps
    K.up(6, 47, 25); K.plat(1, 27, 23, LIP).plat(31, 38, 23, LIP);   // up east to the top stage
    K.wall('rp_putlogs', 0, 0, 39, 49, 0.7).wall('rp_rake', 6, 30, 13, 37, 0.6).band('par_roost', 1, 38, 48, { dim: 0.42 }).band('par_watch', 1, 38, 23, { dim: 0.46 });
    K.prop('sw_lost', 22, 36).prop('extras/ex_lime', 16, 28).prop('extras/ex_lime', 34, 32).prop('sf_bones', 24, 48).prop('sx_wool', 10, 48).prop('sf_watch', 20, 23).prop('extras/ex_lamp', 34, 15);
    K.candles(48, 4); K.candles(23, 24);
    K.ent('chest', 6, 23, { item: 'gold', id: r.id });
    K.foe('wyvernling', 16, 5).foe('wyvernling', 9, 7).foe('crossbowman', 14, 23).foe('halberdier', 20, 48);   // the brood roosting in the tower's head; its watch; below
    r.calm = [[1, 24, 38, 49], [17, 2, 38, 23], [1, 10, 16, 22]];   // the floor, its doors and the guard room's trap; the high walk's door; the air over the stage
  },
  // The Guard Room under the watch tower: the bunks on their platform, the duty board; the watch tower's trap over it,
  // fallen through on the way back to the West Tower's top door.
  ramparts_8g(r, K) {
    F(K, 'rp_flat', 'rp_joist', 'rp_putlogs', OAK); K.air(1, 2, 38, 22);
    K.solid(28, 20, 38, 22);   // the bunks' platform
    K.wall('rp_brattice', 0, 0, 39, 24, 0.7).band('par_watch', 1, 27, 23, { dim: 0.45 });
    K.prop('sw_duty', 8, 14).prop('sf_watch', 33, 20).prop('sf_bills', 24, 23).prop('sf_helm', 36, 20).prop('extras/ex_lamp', 26, 13);
    K.candles(23, 6);
    K.foe('halberdier', 31, 20).foe('halberdier', 34, 20).foe('bannerknight', 37, 20);   // on the bunks
    r.calm = [[1, 2, 31, 23]];   // the tower's door; under the trap
  },
  // The calm before the lord. The Approach: the scorched stair up onto the inner face of the walk and on up it to the
  // Wyvern's door, the dragon glass and the raked stone where it has fed; the font at the stair's foot, the arms chest by it.
  // Nothing lives here.
  ramparts_8d(r, K) {
    F(K, 'rp_burn', 'rp_cone', 'rp_batter'); K.air(1, 2, 38, 47);
    K.solid(1, 36, 19, 47).down(20, 36, 12);   // up west onto the walk's inner face
    K.down(5, 23, 13); K.plat(1, 4, 23, LIP);   // and on up west along it to the door
    K.wall('rp_rain', 0, 0, 39, 49, 0.7).wall('rp_glaze', 22, 6, 29, 13, 0.6).wall('rp_rake', 26, 26, 33, 33, 0.6).band('par_scorched', 20, 38, 48, { dim: 0.42 }).band('par_scorched', 1, 19, 36, { dim: 0.46, dx: 160 });
    K.prop('extras/ex_burn', 32, 20).prop('extras/ex_burn', 12, 10).prop('sf_scale', 8, 36).prop('sf_helm', 12, 36).prop('sf_bones', 26, 48).prop('sx_wool', 23, 48).prop('extras/ex_char', 34, 30);
    K.candles(48, 29); K.candles(36, 3);
    K.ent('save', 33, 48, { id: r.id }).ent('chest', 35, 48, { item: 'arms', id: r.id });
    r.calm = [[1, 2, 38, 48]];
  },
};
// The small rooms the plan fills itself (the leap's vestibule, the fonts, the wayrings, the relic's cell, the secrets,
// the Wyvern's walk): their own layout, in the curtain's stone and the hoardings' oak.
const DRESS = {
  vest: (K, r) => { sky(r, K, { far: 'par_sil_phobos' }); K.band('par_curtain', 1, K.W - 2, 15, { dim: 0.42 })
    .prop('extras/ex_mast', 12, 15).prop('spire:large/lg_banner', 48, 15).prop('sf_cap', 30, 15).prop('sx_grass', 66, 15); },
  save: (K) => F(K, 'rp_walk', 'rp_vault').wall('rp_batter', 0, 0, 39, 24, 0.7).band('par_watch', 1, 38, 23, { dim: 0.45 })
    .prop('extras/ex_lamp', 9, 16).prop('extras/ex_lamp', 30, 16),
  warp: (K) => F(K, 'rp_flat', 'rp_cone', 'rp_putlogs').wall('rp_sheet', 0, 0, 39, 24, 0.7).band('par_round', 1, 38, 23, { dim: 0.45 })
    .prop('extras/ex_cresset', 9, 16).prop('extras/ex_cresset', 30, 16),
  relic: (K) => F(K, 'rp_burn', 'rp_cone', 'rp_batter').wall('rp_batter', 0, 0, 39, 24, 0.7).band('par_roost', 1, 38, 23, { dim: 0.42 })
    .prop('large/lg_roost', 20, 23, { dim: 0.2 }).prop('extras/ex_rake', 8, 14).prop('extras/ex_rake', 31, 12),
  secret: (K, r) => F(K, 'rp_tar', 'rp_vault', 'rp_core').wall('rp_core', 0, 0, 39, 24, 0.78).prop('sw_lost', 20, 13).prop('extras/ex_rift', 6, 12)
    .prop(r.side === 'W' ? 'sf_oil' : 'sf_bolts', r.side === 'W' ? 30 : 9, 23),
  boss: (K, r) => { sky(r, K, { far: 'par_sil_peaks', fill: 'rp_batter', floor: 'rp_walk', ceil: 'rp_canvas' }); K.platKind('rpp_hoard')
    .prop('sf_lanyard', 28, 20).prop('extras/ex_mast', 92, 20).prop('large/lg_roost', 60, 23, { dim: 0.25 }).prop('sf_mail', 50, 23).prop('sx_twig', 70, 23); },
};

export function buildRamparts(r) {
  // the old plate's bays stand nowhere on the ramparts: its stone and its sky are the wing's own
  r.plateHand = {}; for (let i = 0; i < r.cw; i++) for (let j = 0; j < r.ch; j++) r.plateHand[i + ',' + j] = [];
  const f = ROOM[r.id];
  if (f) { const K = kit(r); open(r, K, () => f(r, K)); return; }
  const hand = r.plateHand; buildRoom(r); if (hand) r.plateHand = hand; if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}

// a room of the plan's own, set down with its own name (not the castle's running count, so no other room's name moves)
function room(id, x, y, cw, ch, kind, o = {}) {
  const Ar = AREA.ramparts, r = new CastleRoom(id, Ar, x, y, cw, ch, kind);
  for (const [cx, cy] of cellsOf(r)) occ.set(cell(cx, cy), id);
  Object.assign(r, o); ROOMS[id] = r; Ar.rooms.push(r); return r;
}
// no way between a and b
const cut = (a, b) => { ROOMS[a].links = ROOMS[a].links.filter((l) => l.to !== b); ROOMS[b].links = ROOMS[b].links.filter((l) => l.to !== a); };
// The Outer Ramparts' own changes to the castle's plan. The third secret, the lantern's dark door off the barbican's
// yard, on its sill. The masons' loft opens off the fallen inner stair, not the West Tower; the guard room opens on the
// tower's top stage, and the watch tower's trap falls into it (the short way back from the approach). The gate tower's
// stair down to the casemates is fallen: only its trap, dropped through. The bastion's trap into the casemates is only
// fallen through too, and the bastion opens east on the breach, so the way climbs the east face. The winch house's west
// murder hole is dropped through into the gate passage. The high walk opens off the watch tower's top stage, not the
// gate tower. Doors at height: the West Tower's on the hoarding's terrace, the casemates' on their sills, the gate
// tower's on the watch tower's sill, the dark door on the yard's, the secret's high in the tower's foot. The hatches
// over their stairs.
export function planRamparts({ relink, join }) {
  room('ramparts_dark', 70, -4, 1, 1, 'secret', { gate: 'dark', prize: 'mana', side: 'E' });
  join('ramparts_7y', 71, -4, 'ramparts_dark', 70, -4, { fa: 19 });   // the dark door on its sill in the yard
  cut('ramparts_87', 'ramparts_8f'); join('ramparts_80', 69, -7, 'ramparts_8f', 68, -7);   // the masons' loft off the fallen stair
  join('ramparts_87', 67, -8, 'ramparts_8g', 68, -8);   // the guard room's door on the tower's top stage
  cut('ramparts_89', 'ramparts_8g'); join('ramparts_89', 68, -9, 'ramparts_8g', 68, -8, { hx: 14, drop: true });   // the watch tower's trap
  cut('ramparts_81', 'ramparts_80'); join('ramparts_81', 69, -8, 'ramparts_80', 69, -7, { hx: 26, drop: true });   // down the fallen inner stair
  cut('ramparts_7x', 'ramparts_7z'); join('ramparts_7z', 70, -6, 'ramparts_7x', 70, -5, { hx: 2, drop: true });   // the bastion's trap into the casemates
  join('ramparts_7z', 71, -6, 'ramparts_8c', 72, -6);   // the bastion's door on the breach
  cut('ramparts_81', 'ramparts_82'); join('ramparts_82', 69, -10, 'ramparts_89', 68, -10);   // the high walk off the watch tower's top
  cut('ramparts_84', 'ramparts_83'); join('ramparts_84', 70, -9, 'ramparts_83', 70, -8, { hx: 2, drop: true });   // the west murder hole
  relink('ramparts_84', 'ramparts_8a', { hx: 28 });
  relink('ramparts_7x', 'ramparts_80', { hx: 7 });
  relink('ramparts_7y', 'ramparts_7z', { hx: 1 });
  relink('ramparts_8e', 'ramparts_88', { hx: 8 });
  relink('ramparts_8c', 'ramparts_8b', { hx: 26 });
  relink('ramparts_8b', 'ramparts_85', { hx: 3 });
  relink('ramparts_88', 'ramparts_87', { fa: 11 });   // the tower's door on the terrace
  relink('ramparts_87', 'ramparts_d7', { fa: 16 });   // the secret's door on its corbel in the tower's foot
  relink('ramparts_87', 'ramparts_7w', { fb: 19 });   // the tower's door on the postern head's threshold
  relink('ramparts_7w', 'ramparts_7x', { fb: 19 });   // the casemates' doors on their sills
  relink('ramparts_7x', 'ramparts_7y', { fa: 19 });
  relink('ramparts_81', 'ramparts_89', { fb: 19 });   // the gate tower's door on the watch tower's sill
}
