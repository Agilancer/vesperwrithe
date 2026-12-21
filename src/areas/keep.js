// The Castle Keep, room by room: the Black Seneschal's household, read as a great tower house is lived in. He comes up
// out of the Marble Cloister through the dark gate (the gate passage, under its gate chamber) and the grand stair into
// the guard hall, the oratory and its font off the guards' landing. From there the newel turret climbs the keep's
// corner past the muniment room, the wayring and the great chamber to the turret's crown and the battlement walk; the
// great chamber's straight stair goes up to the chapel and its loft, the Seneschal's exchequer and the roof leads, where
// the beacons are cold. Between them, the well shaft: the well-head at the service end, the cistern at its foot. Past
// the buttery the great hall, the hub: the minstrels' gallery over the screens passage, the grand stair down to the
// floor, the dais under the cloth of estate and, behind it, the throne door to the Spire, shut while the Seneschal
// stands. From the screens passage a trap goes down to the long gallery of the state apartments, the calm before the
// lord, its font below. Over the hall the solar, whose squint drops into it. Three short ways back toward the Cloister:
// the well (stepped into from the well-head, fallen down to the cistern, by the murder-hole chamber and its hole into the
// guard hall); the long gallery's west door (the midway font, the garderobe stack's foot, the well's foot and the same
// hole); and the buttery's cracked flags (the Grave Dive breaks them into the garderobe stack). The murder hole is also
// the Wall Kick's way up from the guard hall. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Art: docs/KEEP_ART.md,
// docs/KEEP_CATALOG.md.
import { TILE, ROOMS, T } from '../rooms.js';
import { buildRoom, shellOf, cutLinks, AREA, CastleRoom, occ, K as cell, cellsOf } from '../castle.js';
import { kit } from '../areakit.js';

const HALL = ['#b07e66', '#8a5a55', '#683f48', '#4a2a3c', '#321c30'];   // the stairs' treads and strings: the hall's rose ashlar
const OAK = ['#b3824a', '#8a5a30', '#653c22', '#45271a', '#2b1814'];    // a timber room's flights (the chamber, the stack)
const LIP = 'turret_landing', INK = '#0c0a10';
const F = (K, floor = 'worn_slabs', ceil = 'black_timber', fill = 'hall_ashlar', tones = HALL) => K.skin(fill, floor, ceil, 2, 0.28).fog(INK).tone(0.7, tones);
// out on the leads: no vault, the night behind (the far towers, the Spire's needle), a parapet at the foot of the sky
const leads = (r, K, y = 23, near = 'keep_rooflines') => { K.skin('keep_rubble', 'worn_slabs', null, 2, 0.26).tone(0.7, HALL, true); r.outdoor = true;
  return K.par('far_towers', 0.12, y, { ground: INK }).par(near, 0.4, y, { dim: 0.42, ground: INK }); };
// the room laid out by hand; its doorways read as doorways (src/rooms.js flightAt) while its stairs are planned, then cut
const open = (r, K, f) => {
  shellOf(r);
  r.trialDoors = () => r.links.filter((l) => l.dir === 'W' || l.dir === 'E').map((l) => { const y = l.j * 25 + l.f, x = l.dir === 'W' ? 0 : r.w - 1; return { x: x * TILE, y: (y - 4) * TILE, w: TILE, h: 4 * TILE, trial: true }; });
  f(); delete r.trialDoors; cutLinks(r);
};
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
// Stairs laid by hand. A turn at a landing four deep on an end wall: the first flight climbs a flights from row F to the
// landing; the second springs from its wall end (a tile of landing beyond its foot, the wall past that) and climbs back
// over the first, four rows clear of it at the turn, so the first's rail stops at its newel under it, to row T. Nothing
// opens on the landing: a door off a turn stands on a corbel of its own (corbel), a jump from the flight. turnW: on the
// west wall; turnE: on the east wall. Each returns the column of the second flight's head.
const turnW = (K, F, T, a) => { const R = F - a, n = R - T; K.down(5, R, a).plat(1, 4, R, LIP).up(2, R - 1, n); return n + 1; };
const turnE = (K, F, T, a) => { const R = F - a, n = R - T; K.up(35 - a, F - 1, a).plat(35, 38, R, LIP).down(38 - n, T, n); return 38 - n; };
// a door's own corbel, three wide (the leaf at rest on it) on the west wall (or the east: e), on row y
const corbel = (K, y, e = false) => K.plat(e ? 36 : 1, e ? 38 : 3, y, LIP);
// the lip under a hatch six wide from x0, from beside the head c of the flight up to it (climbing toward d)
const lip = (K, x0, c, d) => { K.air(x0, 0, x0 + 5, 1); if (d > 0) K.plat(c + 1, Math.max(c + 1, x0 + 5), 2, LIP); else K.plat(Math.min(x0, c - 1), c - 1, 2, LIP); };
// a deck of boards on row y from x0 to x1, run by run (a flight's head in it parts it)
const deck = (r, K, x0, x1, y, kind) => { let a = null; for (let x = x0; x <= x1 + 1; x++) { const air = x <= x1 && r.at(x, y) === T.AIR; if (air && a === null) a = x; if (!air && a !== null) { K.plat(a, x - 1, y, kind); a = null; } } };
// cracked flags over a floor trap six wide from x0 (laid after the ways are cut): solid until the Grave Dive breaks them
function cracked(r, x0) {
  const y0 = r.h - 2; for (let y = y0; y <= y0 + 1; y++) for (let x = x0; x <= x0 + 5; x++) { r.set(x, y, T.SOLID); r.bm[y * r.w + x] = 4; }
  r.crack = { x0, y0, x1: x0 + 5, y1: y0 + 1 };
}
const AFTER = {};   // what is laid in a room once its ways are cut

const ROOM = {
  // ARRIVE. The Guard Hall: the grand stair's door at the east end, the guards' hearths along the wall. At the west end
  // the masonry stair up the wall to the guards' landing, the flight from its wall end back up over it to the guards'
  // gallery (the oratory's door, the font beyond, at its west end), and from the gallery's end the flight back up to the
  // newel turret's trap. Over the east end, between its iron-bound jambs, the murder hole of the gate machinery: fallen
  // through from the chamber over it, or kicked up.
  keep_95(r, K) {
    F(K, 'flags_straw', 'black_timber', 'keep_rubble'); K.air(1, 2, 78, 22);
    K.solid(1, 13, 4, 22).down(5, 13, 10, 22);   // the masonry stair up the west wall to the guards' landing
    K.up(2, 12, 6); deck(r, K, 1, 15, 7, LIP); K.solid(16, 7, 16, 9);   // from the landing's wall end back east, clear over the stair, to the guards' gallery (the oratory's door), its end on a corbel stone
    K.down(10, 2, 5); lip(K, 9, 10, -1);   // from the gallery's end back west up to the turret's trap
    K.solid(62, 2, 63, 15).solid(70, 2, 71, 15);   // the murder hole's jambs, sheer: only the Wall Kick climbs between them
    K.wall('keep_rubble', 0, 0, 79, 24, 0.7).wall('iron_cage', 64, 0, 69, 15, 0.6).band('chimney_breasts', 1, 78, 23, { dim: 0.45 });
    K.prop('large/refectory_table', 44, 23).prop('dice_stool', 37, 23).prop('dice_stool', 51, 23).prop('kettle_drums', 56, 23).prop('cloak_stand', 30, 23)
      .prop('arms_plaque', 34, 16).prop('horned_helm_peg', 40, 16).prop('firewood', 20, 23).prop('extras/ex_hound_scratches', 74, 23);
    K.candles(23, 18, 58);
    K.foe('halberdier', 34, 23).foe('shieldknight', 41, 23).foe('crossbowman', 48, 23);
    r.calm = [[50, 2, 78, 23], [1, 2, 22, 23]];   // the grand stair's door and the murder hole's foot; the landing (the font's door, the turret's trap)
    r.plateHand = { '0,0': [['window', 26, 23]], '1,0': [['window', 50, 23]] };
  },
  // The Oratory, off the guards' landing: the household's prayers before the watch, the font under the window.
  keep_9f(r, K) {
    F(K, 'worn_slabs', 'star_plaster', 'limewash_damp'); K.air(1, 2, 38, 22);
    K.wall('limewash_damp', 0, 0, 39, 24, 0.7).band('rib_bays', 1, 38, 23, { dim: 0.45 });
    K.prop('faldstool', 13, 23).prop('bell_pull', 29, 18).prop('oil_lamp', 6, 23).prop('extras/ex_limewash_patch', 33, 12);
    K.candles(23, 15, 25);
    K.ent('save', 20, 23, { id: r.id }).ent('chest', 6, 23, { item: 'gold', id: r.id });
    r.plateHand = { '0,0': [['window', 20, 23]] };
  },
  // SET PIECE. The Newel Turret: the keep's corner stair, three floors high, its flights turning back at landings on
  // the walls. The guard hall's trap and a secret's door in the foot, the murder-hole chamber's door on a corbel over the
  // first turn; the first floor's deck from the wayring's door to the great chamber's; the muniment room's door on a
  // corbel over the top turn, the crown's trap over it.
  keep_96(r, K) {
    F(K, 'worn_slabs', 'star_vault', 'hall_ashlar'); K.air(1, 2, 38, 72);
    turnE(K, 73, 48, 12); corbel(K, 55, true);   // the foot to the first floor: east to the landing, back west (the murder-hole chamber's corbel over it)
    turnW(K, 48, 23, 12);   // the first floor to the second: west to the landing, back east
    lip(K, 11, turnW(K, 23, 2, 8), 1); corbel(K, 9);   // the second floor to the crown's trap: west to the landing, back east (the muniment room's corbel over it)
    deck(r, K, 1, 38, 48, 'turret_landing'); deck(r, K, 1, 38, 23, 'turret_landing');
    K.wall('hall_ashlar', 0, 0, 39, 74, 0.7).band('stair_turret', 1, 38, 72, { dim: 0.42 }).band('rib_bays', 1, 38, 47, { dim: 0.44 }).band('stair_turret', 1, 38, 22, { dim: 0.46 });
    K.prop('extras/ex_hound_newel', 20, 48).prop('extras/ex_hound_newel', 18, 23).prop('wall_torch', 14, 64).prop('wall_torch', 30, 40).prop('wall_torch', 30, 16)
      .prop('gargoyle_corbel', 20, 60).prop('extras/ex_water_stain', 12, 30);
    K.candles(73, 6, 18); K.candles(48, 30); K.candles(23, 30);
    K.foe('halberdier', 22, 23).foe('bonesabre', 12, 48).foe('halberdier', 19, 48).foe('shieldknight', 30, 23);
    r.calm = [[1, 50, 18, 73], [30, 50, 38, 60], [1, 25, 8, 48], [28, 25, 38, 48], [1, 2, 12, 23], [12, 2, 24, 14]];   // the trap and the secret's door; the chamber's corbel and the landing under it; the wayring's door; the great chamber's; the muniment room's; under the crown's trap
    r.plateHand = { '0,0': [], '0,1': [], '0,2': [] };
  },
  // The Muniment Room, off the turret's top corbel: the keep's charters in their racks and pigeonholes, the ledger
  // chests stacked to the vault, a purse left on the top of them.
  keep_9h(r, K) {
    F(K, 'lozenge_parquet', 'painted_beams', 'oak_panelling', OAK); K.air(1, 2, 38, 22);
    K.plat(4, 11, 19, 'pigeonhole_desk').plat(13, 19, 15, 'ledger_chests');   // the pigeonholes, the chests on them
    K.wall('oak_panelling', 0, 0, 39, 24, 0.7).band('office_corridor', 1, 38, 23, { dim: 0.45 });
    K.prop('bgobj/ledger_wall', 24, 23, { dim: 0.22 }).prop('charter_rack', 30, 17).prop('writing_stand', 22, 23).prop('key_hook', 34, 15).prop('extras/ex_picture_rail', 8, 9);
    K.candles(23, 16, 28);
    K.ent('chest', 16, 15, { item: 'gold', id: r.id });
    K.foe('armoire', 14, 23).foe('candlepage', 5, 23);
    r.calm = [[19, 2, 38, 23]];   // the turret's door
  },
  // The Turret's Crown: the stair up the turret's east wall from its trap, turning at a landing, to the leads, open to the sky,
  // the Spire's needle beyond the roofs; the battlement walk goes off east.
  keep_9k(r, K) {
    leads(r, K, 47, 'machicolated_crowns'); K.air(1, 0, 38, 72);
    K.up(24, 72, 11).plat(35, 38, 62, LIP).down(24, 48, 14);   // up the turret's east wall to a landing four wide, back west to the leads
    deck(r, K, 1, 38, 48, 'turret_landing');   // the leads
    K.wall('keep_rubble', 0, 49, 39, 74, 0.7).band('gargoyle_row', 1, 38, 48, { dim: 0.3 }).band('stair_turret', 1, 38, 72, { dim: 0.45 });
    K.prop('cresset', 34, 48).prop('gargoyle_corbel', 6, 46).prop('wall_torch', 8, 62);
    K.candles(73, 22);
    K.ent('chest', 6, 48, { item: 'gold', id: r.id });
    K.foe('vampbat', 8, 30).foe('vampbat', 14, 36).foe('halberdier', 14, 48);
    r.calm = [[8, 52, 30, 73], [28, 30, 38, 48]];   // the trap; the walk's door
    r.plateHand = { '0,0': [], '0,1': [], '0,2': [] };
  },
  // The West Battlement Walk, from the turret's crown to the roof leads: the wall-walk high on its machicolations by
  // the turret, then down one flight of steps to the leads' level behind the parapet.
  keep_walk(r, K) {
    leads(r, K); K.air(1, 0, 78, 22);
    K.solid(1, 17, 24, 22).down(25, 17, 6, 22);   // the high walk by the turret, its steps down to the leads
    K.band('machicolated_crowns', 1, 24, 17, { dim: 0.32 }).band('gargoyle_row', 25, 78, 23, { dim: 0.28 });
    K.prop('cresset', 44, 23).prop('gargoyle_corbel', 12, 15).prop('gargoyle_corbel', 66, 21);
    K.foe('halberdier', 16, 17).foe('shieldknight', 50, 23);
    r.calm = [[1, 0, 10, 23], [62, 0, 78, 23]];   // the crown's door; the leads' door
  },
  // The Roof Leads: the walk between the keep's gables, from the battlement walk over two ridges, past the exchequer's
  // trap and the solar's. The first time, the beacons are cold and the dark comes up over the leads: kindle them.
  keep_9g(r, K) {
    leads(r, K); K.air(1, 0, 158, 22);
    K.up(36, 22, 6, 22).solid(42, 17, 52, 22).down(53, 17, 6, 22);   // the first ridge
    K.up(108, 22, 8, 22).solid(116, 15, 126, 22).down(127, 15, 8, 22);   // the second, higher
    K.band('gargoyle_row', 1, 158, 23, { dim: 0.28 }).band('machicolated_crowns', 42, 52, 17, { dim: 0.32 }).band('pinnacles_flyers', 116, 126, 15, { dim: 0.32 });
    K.prop('gargoyle_corbel', 12, 21).prop('gargoyle_corbel', 76, 21).prop('gargoyle_corbel', 146, 21);
    K.ent('brazier', 47, 17, { kindle: true }).ent('brazier', 121, 15, { kindle: true }).ent('brazier', 152, 23, { kindle: true });
    K.foe('crossbowman', 45, 17).foe('lancer', 72, 23).foe('crossbowman', 119, 15).foe('vampbat', 140, 12);
    r.calm = [[1, 0, 32, 23], [84, 0, 106, 23]];   // the walk's door and the exchequer's trap; the solar's trap
    r.scen = { type: 'kindle', title: 'THE BEACONS', text: 'THE BEACONS ON THE KEEP ARE COLD, AND THE DARK COMES UP OVER THE LEADS. KINDLE EVERY BEACON.', note: 'KINDLE THE BEACONS', won: 'THE BEACONS BURN',
      pool: ['crossbowman', 'lancer', 'vampbat'], max: 3, every: 120 };
  },
  // The Great Chamber: the lord's bed under the gallery, the straight private stair crossing the chamber from the well
  // door up through the gallery (the turret's door opens on it) to the chapel's trap.
  keep_97(r, K) {
    F(K, 'runner_boards', 'coffered_bosses', 'linenfold', OAK); K.air(1, 2, 38, 22);
    K.solid(1, 14, 12, 22);   // the gallery's masonry under its west end
    lip(K, 12, 14, -1); K.down(14, 2, 21);   // the private stair, the length of the chamber
    deck(r, K, 1, 24, 13, 'gilt_cornice');   // the gallery
    K.wall('linenfold', 0, 0, 39, 24, 0.7).band('tapestry_court', 13, 38, 23, { dim: 0.45 }).band('oak_portraits', 1, 24, 12, { dim: 0.46 });
    K.prop('large/state_bed', 18, 23).prop('fire_screen', 28, 23).prop('towel_horse', 32, 23).prop('foot_warmer', 23, 23).prop('lute_hook', 6, 9).prop('extras/ex_oak_post_antlers', 13, 23);
    K.candles(13, 4); K.candles(23, 26);
    K.foe('valet', 16, 23).foe('maid', 21, 23);
    r.calm = [[1, 2, 13, 13], [31, 2, 38, 23]];   // the turret's door on the gallery; the well's door
    r.plateHand = { '0,0': [] };
  },
  // The Chapel and its Loft: the household's chapel under the private stair's trap, its glass over the altar at the east
  // end; one long straight stair from the altar's step up the nave to the loft at the west wall, whose door goes on to
  // the exchequer. The first time, a ward burns on its candles: put them out.
  keep_9a(r, K) {
    F(K, 'marble_checker', 'star_vault', 'marble_veined'); K.air(1, 2, 38, 47);
    K.down(4, 23, 25); deck(r, K, 1, 38, 23, 'loft_landing');   // the chapel up to the loft: one flight, west up through its boards
    K.wall('marble_veined', 0, 0, 39, 49, 0.7).band('heraldic_glass', 29, 38, 47, { dim: 0.42 }).band('tapestry_hunt', 1, 38, 22, { dim: 0.46 });
    K.prop('bgobj/heraldic_window', 34, 48, { dim: 0.2 }).prop('faldstool', 6, 48).prop('bell_lamp', 4, 41).prop('writing_stand', 28, 23).prop('extras/ex_portrait_ghost', 10, 15);
    K.candles(48, 6, 16, 23); K.candles(23, 6, 14, 30);
    K.ent('chest', 10, 23, { item: 'gold', id: r.id });
    K.foe('thurifer', 34, 48).foe('candelabrum', 18, 23);
    r.calm = [[1, 30, 22, 48], [22, 2, 38, 23]];   // the trap from the great chamber; the exchequer's door
    r.scen = { type: 'snuff', title: 'THE CHAPEL LIGHTS', text: 'A WARD BURNS ON THE CHAPEL CANDLES. PUT OUT EVERY ONE.', won: 'THE CHAPEL IS DARK',
      pool: ['thurifer', 'cultist'], points: [P(34, 48), P(24, 23), P(2, 23)], max: 3, every: 110 };
    r.plateHand = { '0,0': [['window', 21, 22]], '0,1': [] };
  },
  // The Exchequer: the Seneschal's counting house, the counting table under the ledgers, the key wheel; the chapel
  // loft's door at the west end. In its floor the well-head's trap (fallen through to the cistern); at the east end the
  // turning stair up to the leads' trap, and the strong room's door behind its dark. A chain fiend keeps the
  // Seneschal's accounts, the first.
  keep_9d(r, K) {
    F(K, 'heraldic_tile', 'coffered_bosses', 'red_lacquer'); K.air(1, 2, 78, 22);
    K.up(56, 22, 10).plat(66, 73, 13, LIP).down(61, 2, 11); lip(K, 60, 61, -1);   // up to the leads: east to a landing, back west (the landing runs two on past the flight's foot: he turns there)
    K.plat(28, 38, 19, 'exchequer_table');   // the counting table
    K.wall('red_lacquer', 0, 0, 79, 24, 0.7).band('office_corridor', 1, 78, 23, { dim: 0.45 });
    K.prop('bgobj/ledger_wall', 33, 19, { dim: 0.2 }).prop('bgobj/key_wheel', 12, 23, { dim: 0.2 }).prop('writing_stand', 26, 23).prop('key_hook', 50, 15).prop('charter_rack', 74, 17).prop('extras/ex_cracked_tile', 20, 23);
    K.candles(23, 8, 42, 52); K.candles(19, 30);
    K.foe('chainfiend', 46, 23);   // before the counting table, alone: the first
    K.foe('turnkey', 24, 23).foe('boltwarden', 30, 19);
    r.debut = 'chainfiend';
    r.calm = [[1, 2, 14, 23], [52, 2, 78, 23]];   // the loft's door; the stair under the leads' trap, the strong room
    r.plateHand = { '0,0': [], '1,0': [] };
  },
  // SET PIECE. The Well Shaft: the keep's well, a shaft from the well-head (the buttery's door, the exchequer's trap
  // over it) to the cistern at its foot, its planks across it at each floor. Its stairs turn back at landings on the end
  // walls: the great chamber's door on its step under the west one, the garderobe stack's on a corbel over the east one
  // and on the first floor; the murder-hole chamber's at the foot. A purse lies in the cistern under its iron bar.
  // Dropped through from plank to plank, it is the quick way down. Its prisoners' chains still hang in it.
  keep_98(r, K) {
    F(K, 'worn_slabs', 'black_timber', 'limewash_damp'); K.air(1, 2, 38, 65);
    K.solid(1, 48, 16, 49).solid(22, 48, 38, 49);   // the first floor, in two halves either side of the well
    K.air(17, 66, 21, 73);   // the cistern in the foot's floor
    K.air(27, 48, 38, 49);   // the stairwell up through the first floor's east half
    turnW(K, 48, 23, 12);   // the first floor up to the well-head: west to the landing, back east
    K.solid(1, 44, 4, 47).down(5, 44, 4);   // the great chamber's door on its step under the landing, four stairs down to the floor
    turnE(K, 66, 48, 6); corbel(K, 54, true);   // the foot up to the first floor: east to the landing, back west (the stack's corbel over it)
    deck(r, K, 1, 16, 23, 'banded_beam'); deck(r, K, 22, 38, 23, 'banded_beam');   // the well-head's floor
    deck(r, K, 27, 38, 48, 'banded_beam'); K.plat(17, 21, 23, 'banded_beam').plat(17, 21, 48, 'banded_beam').plat(17, 21, 66, 'fetter_beam');   // the planks over the well, the iron bar over the cistern, its fetters hanging
    r.liquids.push({ kind: 'water', x0: 17, y0: 67, x1: 21, y1: 73 });
    K.wall('limewash_damp', 0, 0, 39, 74, 0.7).wall('keep_rubble', 17, 0, 21, 73, 0.6).band('oven_arches', 22, 38, 22, { dim: 0.45 }).band('buttery_racks', 1, 38, 47, { dim: 0.44 }).band('chain_swags', 1, 38, 65, { dim: 0.42 });
    K.prop('bgobj/key_wheel', 19, 23, { dim: 0.2 }).prop('yoke_pails', 27, 23).prop('yoke_pails', 10, 48).prop('extras/ex_water_stain', 30, 58).prop('extras/ex_water_stain', 8, 30).prop('wall_torch', 6, 60).prop('wall_torch', 33, 40);
    K.candles(23, 30); K.candles(48, 24); K.candles(66, 8);
    K.ent('chest', 19, 74, { item: 'gold', id: r.id });   // in the cistern, under the bar
    K.foe('fettered', 25, 66).foe('turnkey', 22, 66).foe('fettered', 27, 66).foe('turnkey', 30, 66).foe('fettered', 3, 23);
    r.calm = [[7, 2, 38, 23], [1, 25, 38, 48], [1, 50, 16, 66], [32, 50, 38, 58]];   // the stair's head, the plank the well-head's trap drops him on and the buttery's door; the first floor (the great chamber's door, the stack's door); the murder-hole chamber's; the stack's corbel
    r.plateHand = { '0,0': [], '0,1': [], '0,2': [] };
  },
  // The Garderobe Stack: the privies of the service end over their shaft, the herbs hung against the smell; its stair
  // turns at a landing between the floors. The buttery's cracked flags give into its top; at its foot the midway font's
  // door and the well's.
  keep_99(r, K) {
    F(K, 'rush_boards', 'black_timber', 'keep_rubble', OAK); K.air(1, 2, 38, 47);
    K.up(10, 47, 12).plat(22, 29, 36, LIP).down(15, 23, 13);   // up to the top floor: east to a landing, back west
    deck(r, K, 1, 38, 23, 'banded_beam');
    K.wall('keep_rubble', 0, 0, 39, 49, 0.7).wall('limewash_damp', 30, 0, 35, 22, 0.62).band('hound_kennels', 1, 38, 47, { dim: 0.42 }).band('damask_hangings', 1, 38, 22, { dim: 0.46 });
    K.prop('herb_rack', 33, 17).prop('towel_horse', 6, 23).prop('warming_pan', 24, 18).prop('yoke_pails', 32, 48).prop('extras/ex_wine_stain', 18, 48).prop('wall_torch', 5, 41);
    K.candles(23, 12); K.candles(48, 28);
    K.ent('chest', 36, 23, { item: 'gold', id: r.id });
    K.foe('maid', 24, 48).foe('rug', 18, 48).foe('knitbones', 19, 23);
    r.calm = [[1, 2, 12, 23], [24, 2, 38, 23], [1, 30, 10, 48], [28, 25, 38, 48]];   // the well's door; under the cracked flags; the well's foot; the font's door
    r.plateHand = { '0,0': [], '0,1': [] };
  },
  // The Buttery and Pantry: the service end behind the hall's screens, its casks racked on their cradles, the lion bench
  // and the herald's stand by the hall's door. In the floor, flags cracked over the garderobe stack. A hell knight among
  // the tuns, the first.
  keep_9b(r, K) {
    F(K, 'flags_straw', 'painted_beams', 'limewash_damp'); K.air(1, 2, 78, 22);
    K.plat(12, 18, 19, 'lion_bench').plat(40, 50, 19, 'tun_cradle');   // the bench; the cradle of the great tuns
    K.wall('limewash_damp', 0, 0, 79, 24, 0.7).band('buttery_racks', 1, 50, 23, { dim: 0.45 }).band('screens_wall', 51, 78, 23, { dim: 0.45 });
    K.prop('bgobj/herald_stand', 70, 23, { dim: 0.3 }).prop('large/lg_buffet_of_state', 58, 23).prop('smoked_meats', 24, 14).prop('tray_stand', 52, 23).prop('wine_cooler', 8, 23).prop('roast_table', 38, 23)
      .prop('extras/ex_cracked_tile', 33, 23).prop('extras/ex_wine_stain', 45, 23);
    K.candles(23, 22, 48); K.candles(19, 42);
    K.ent('chest', 46, 19, { item: 'gold', id: r.id });
    K.foe('hellknight', 40, 23);   // among the tuns, alone: the first
    K.foe('butler', 28, 23).foe('footman', 60, 23).foe('chair', 25, 23);
    r.debut = 'hellknight';
    r.calm = [[1, 2, 22, 23], [64, 2, 78, 23]];
    r.plateHand = { '0,0': [['window', 22, 23]], '1,0': [] };
    AFTER[r.id] = () => cracked(r, 30);
  },
  // SET PIECE, the hub. The Great Hall: the minstrels' gallery over the screens passage at the west end (the buttery's
  // door on the gallery, the wayring's in the passage, the trap down to the state apartments in its floor), the grand
  // stair from the gallery's end down to the floor, the hearth in the middle of it, the dais under the cloth of estate
  // at the high end and the throne door behind it. Over the hall the chandeliers' hoops: the Briar Grapple swings across
  // them to a cornice over the throne door, a purse on it. The solar's squint drops into the floor. The first time, the
  // Seneschal's herald cries the hall to arms: cut him down.
  keep_9c(r, K) {
    F(K, 'marble_checker', 'painted_beams', 'hall_ashlar'); K.air(1, 2, 118, 47);
    K.down(27, 23, 25);   // the grand stair, from the gallery's end down to the floor
    deck(r, K, 1, 26, 23, 'minstrel_front');   // the minstrels' gallery
    K.solid(90, 45, 106, 47).up(87, 47, 3, 47).down(107, 45, 3, 47);   // the dais
    K.plat(110, 116, 33, 'gilt_cornice');   // the cornice over the throne door
    for (const x of [70, 86, 102]) r.rings.push({ x: x * TILE + 8, y: 34 * TILE });   // the chandeliers' hoops
    K.wall('hall_ashlar', 0, 0, 119, 49, 0.7).band('screens_wall', 1, 26, 47, { dim: 0.42 }).band('minstrel_front', 1, 26, 22, { dim: 0.44 }).band('hall_arcade', 27, 118, 47, { dim: 0.42 }).band('clerestory_night', 27, 118, 22, { dim: 0.48 });
    K.prop('bgobj/cloth_of_estate', 98, 45, { dim: 0.2 }).prop('bgobj/high_table', 98, 45, { dim: 0.12 }).prop('large/great_hearth', 70, 48).prop('large/great_hearth_irons', 70, 48).prop('bgobj/feast_table', 58, 48, { dim: 0.15 }).prop('bgobj/screens_gallery', 13, 48, { dim: 0.3 })
      .prop('bgobj/hound_pair', 80, 48, { dim: 0.25 }).prop('large/lg_lords_harness', 112, 48).prop('extras/ex_runner_end', 86, 48).prop('viol_stand', 8, 23).prop('lute_hook', 20, 16);
    for (const x of [70, 86, 102]) K.hang('bgobj/ring_chandelier', x, 23);
    K.candles(48, 34, 52, 78, 92, 104); K.candles(23, 10, 22); K.candles(33, 113);
    K.ent('chest', 113, 33, { item: 'arms', id: r.id, far: true, glint: true });   // on the cornice: swung to on the hoops
    K.foe('halberdier', 42, 48).foe('footman', 92, 45).foe('footman', 101, 45).foe('butler', 96, 45);
    r.calm = [[1, 2, 26, 23], [1, 25, 26, 48], [46, 25, 80, 48], [110, 25, 118, 48]];   // the gallery's door; the passage (the wayring, the trap); under the squint; the throne door
    r.scen = { type: 'hunt', title: 'THE HERALD', text: 'THE SENESCHAL\'S HERALD CRIES THE HALL TO ARMS. CUT HIM DOWN.', note: 'CUT DOWN THE HERALD', won: 'THE HERALD IS SILENT',
      mark: { kind: 'herald' }, spots: [P(98, 45), P(40, 48)], guard: [{ kind: 'halberdier', dx: 48 }, { kind: 'footman', dx: -48 }], pool: ['footman', 'halberdier', 'butler'],
      points: [P(84, 48), P(100, 45), P(114, 48), P(56, 48), P(34, 48)], max: 3, every: 130 };   // on the dais or at the stair's foot, whichever is farther from where he came in
    r.plateHand = { '0,0': [], '1,0': [['standard', 66, 3], ['standard', 76, 3, 832]], '2,0': [['rose', 104, 22]], '0,1': [], '1,1': [], '2,1': [] };
  },
  // The Solar: the lord's withdrawing room over the hall, the oriel, the hearth and the spinning wheel; the turning
  // stair up the west wall to the leads' trap, the squint in the floor over the hall. A temptress at the oriel, the first.
  keep_9i(r, K) {
    F(K, 'lozenge_parquet', 'star_plaster', 'oak_panelling', OAK); K.air(1, 2, 78, 22);
    lip(K, 11, turnW(K, 23, 2, 8), 1);   // up to the leads: west to the landing, back east
    K.wall('oak_panelling', 0, 0, 79, 24, 0.7).band('tapestry_hunt', 1, 78, 23, { dim: 0.45 });
    K.prop('bgobj/oriel_bay', 48, 23, { dim: 0.2 }).prop('bgobj/hooded_hearth', 33, 23, { dim: 0.22 }).prop('spinning_wheel', 24, 23).prop('bird_cage', 54, 14).prop('viol_stand', 40, 23).prop('footstool', 44, 23)
      .prop('large/lg_armorial_overmantel', 33, 13).prop('extras/ex_hound_scratches', 70, 23);
    K.candles(23, 20, 56, 72);
    K.foe('temptress', 48, 23);   // at the oriel, alone: the first
    K.foe('valet', 26, 23).foe('waltzer', 30, 23);
    r.debut = 'temptress';
    r.calm = [[1, 2, 22, 23], [60, 2, 78, 23]];   // under the leads' trap; the strong room's door
    r.plateHand = { '0,0': [], '1,0': [['window', 60, 23]] };
  },
  // The Murder-Hole Chamber over the guard hall's east end: the windlass of the gate machinery, the cauldrons, the hole
  // in the floor, a footman and a shield knight at the windlass.
  keep_9j(r, K) {
    F(K, 'worn_slabs', 'black_timber', 'iron_cage'); K.air(1, 2, 38, 22);
    K.wall('iron_cage', 0, 0, 39, 24, 0.7).band('chain_swags', 1, 38, 23, { dim: 0.45 });
    K.prop('bgobj/key_wheel', 10, 23, { dim: 0.18 }).prop('fire_irons', 20, 23).prop('log_basket', 33, 23).prop('cresset', 31, 18).prop('extras/ex_smoke_licks', 27, 12);
    K.candles(23, 6, 34);
    K.foe('footman', 14, 23).foe('shieldknight', 18, 23);
    r.calm = [[1, 2, 12, 23], [22, 2, 38, 23]];   // the turret's door; the hole and the well's door
    r.plateHand = { '0,0': [] };
  },
  // The calm before the lord. The Long Gallery of the state apartments: the trap from the hall's screens passage comes
  // down by a stair turning on the west wall and on a gallery (the midway font's door at the gallery's end), the gallery
  // the length of the apartments to the Seneschal's door; at its end a stair turns down through the boards to the guard chamber under
  // the gallery, the war table in it, and the font off its east end. Nothing lives here.
  keep_9e(r, K) {
    F(K, 'gold_inlay', 'coffered_bosses', 'marble_veined'); K.air(1, 2, 118, 22).air(1, 25, 118, 47).air(82, 23, 118, 24);
    K.down(5, 15, 8).plat(1, 4, 15, LIP).up(2, 14, 6); deck(r, K, 1, 19, 9, LIP); K.solid(20, 9, 20, 11);   // up to the font's gallery (its end on a corbel stone): west to the landing, back east
    K.down(12, 2, 7); lip(K, 11, 12, -1);   // from the gallery's end back west up to the hall's trap
    K.up(84, 47, 11).plat(95, 101, 37, LIP).down(86, 23, 14);   // the guard chamber up to the gallery: east to a landing, back west up through the boards
    deck(r, K, 82, 118, 23, 'gilt_cornice');
    K.wall('marble_veined', 0, 0, 119, 24, 0.7).wall('red_lacquer', 0, 25, 119, 49, 0.7).band('oak_portraits', 1, 118, 22, { dim: 0.45 }).band('pillar_hall', 1, 80, 47, { dim: 0.44 }).band('damask_hangings', 81, 118, 47, { dim: 0.44 });
    K.prop('bgobj/shield_supporters', 58, 23, { dim: 0.25 }).prop('bgobj/black_door', 112, 23, { dim: 0.3 }).prop('large/lg_lords_harness', 42, 23).prop('extras/ex_marble_bell_column', 72, 23).prop('extras/ex_marble_bell_column', 48, 23)
      .prop('bgobj/war_map', 108, 48, { dim: 0.25 }).prop('cloak_stand', 78, 48).prop('large/war_table', 40, 48).prop('bgobj/trophy_wall', 60, 48, { dim: 0.25 });
    K.candles(23, 26, 38, 52, 66, 90, 104); K.candles(48, 12, 30, 52, 70, 102, 112);
    r.plateHand = { '0,0': [['window', 30, 22]], '1,0': [['window', 60, 22]], '2,0': [['rose', 96, 22]], '0,1': [['window', 20, 48]], '1,1': [], '2,1': [['window', 108, 48]] };
  },
};
// The small rooms the plan fills itself (the gate passage, the fonts, the wayrings, the relic's cell, the secrets, the
// Seneschal's presence chamber): their own layout, in the keep's ashlar, oak and lacquer.
const DRESS = {
  vest: (K) => F(K, 'worn_slabs', 'black_timber', 'keep_rubble').wall('keep_rubble', 0, 0, K.W - 1, K.H - 1, 0.7).band('curtain_torches', 1, K.W - 2, 23, { dim: 0.45 })
    .prop('bgobj/gatehouse_arch', 40, 23, { dim: 0.22 }).prop('wall_torch', 12, 16).prop('wall_torch', K.W - 12, 16).prop('extras/ex_torch_bracket', 30, 12),
  save: (K) => F(K, 'worn_slabs', 'star_plaster', 'limewash_damp').wall('limewash_damp', 0, 0, 39, 24, 0.7).band('rib_bays', 1, 38, 23, { dim: 0.45 })
    .prop('extras/ex_marble_bell_column', 9, 23).prop('extras/ex_marble_bell_column', 30, 23),
  warp: (K) => F(K, 'heraldic_tile', 'painted_beams', 'heraldic_frieze').wall('heraldic_frieze', 0, 0, 39, 24, 0.7).band('tapestry_court', 1, 38, 23, { dim: 0.45 })
    .prop('extras/ex_pier_banner', 9, 23).prop('extras/ex_pier_banner', 30, 23),
  relic: (K) => F(K, 'gold_inlay', 'coffered_bosses', 'marble_veined').wall('marble_veined', 0, 0, 39, 24, 0.7).band('heraldic_glass', 1, 38, 23, { dim: 0.42 })
    .prop('extras/ex_marble_bell_column', 9, 23).prop('extras/ex_marble_bell_column', 30, 23).hang('bgobj/antler_chandelier', 20, 2),
  secret: (K, r) => F(K, 'flags_straw', 'black_timber', 'keep_rubble').wall('keep_rubble', 0, 0, 39, 24, 0.78).prop('skull_plaque', 20, 15).prop('extras/ex_water_stain', 6, 10)
    .prop(r.side === 'W' ? 'log_basket' : 'dog_bowl', r.side === 'W' ? 30 : 9, 23),
  boss: (K) => F(K, 'gold_inlay', 'coffered_bosses', 'red_lacquer').wall('red_lacquer', 0, 0, K.W - 1, K.H - 1, 0.72).band('damask_hangings', 1, K.W - 2, K.H - 2, { dim: 0.46 }).platKind('gilt_cornice')
    .prop('extras/ex_marble_bell_column', 7, K.H - 2).prop('extras/ex_marble_bell_column', K.W - 8, K.H - 2),
};

export function buildKeep(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); open(r, K, () => f(r, K)); if (AFTER[r.id]) AFTER[r.id](); return; }
  buildRoom(r); if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}

// a room of the plan's own, set down with its own name (not the castle's running count, so no other room's name moves)
function room(id, x, y, cw, ch, kind, o = {}) {
  const Ar = AREA.keep, r = new CastleRoom(id, Ar, x, y, cw, ch, kind);
  for (const [cx, cy] of cellsOf(r)) occ.set(cell(cx, cy), id);
  Object.assign(r, o); ROOMS[id] = r; Ar.rooms.push(r); return r;
}
// no way between a and b
const cut = (a, b) => { ROOMS[a].links = ROOMS[a].links.filter((l) => l.to !== b); ROOMS[b].links = ROOMS[b].links.filter((l) => l.to !== a); };
// The Keep's own changes to the castle's plan (made before the crown is raised, so the wing stands three cells lower
// here than on the map). The battlement walk (a room of its own between the turret's crown and the roof leads: the
// north loop). The murder hole (the chamber over the guard hall's east end drops into it). The buttery's cracked flags
// over the garderobe stack; the stack's foot opens on the well's foot, the long gallery's west door on the midway font
// (the short way back from the lord's door). The chapel loft's door into the exchequer (the chapel loop); the solar's
// squint into the hall; the solar's trap moved to its west end. The exchequer's trap into the well is only fallen
// through. Doors at height on corbels of their own over the turret's landings and the well's foot, the great chamber's on its step under the well's landing, the fonts' on stair galleries; the hatches over their stairs.
export function planKeep({ relink, join }) {
  room('keep_walk', 15, -9, 2, 1, 'room');
  join('keep_9k', 14, -9, 'keep_walk', 15, -9, { fb: 17 });   // onto the high walk
  join('keep_walk', 16, -9, 'keep_9g', 17, -9);
  join('keep_9j', 15, -5, 'keep_95', 15, -4, { hx: 24, drop: true });   // the murder hole
  join('keep_9b', 17, -7, 'keep_99', 17, -6, { hx: 30, drop: true });   // the cracked flags
  join('keep_99', 17, -5, 'keep_98', 16, -5, { fb: 4 });   // the stack's foot to the well's foot (its corbel)
  join('keep_di', 18, -5, 'keep_9e', 19, -5, { fb: 9 });   // the midway font to the long gallery's stair gallery
  join('keep_9a', 15, -8, 'keep_9d', 16, -8);   // the chapel loft to the exchequer
  join('keep_9i', 20, -8, 'keep_9c', 20, -7, { hx: 20, drop: true });   // the solar's squint
  cut('keep_9i', 'keep_9g'); join('keep_9i', 19, -8, 'keep_9g', 19, -9, { hx: 11 });
  cut('keep_9d', 'keep_98'); join('keep_9d', 16, -8, 'keep_98', 16, -7, { drop: true });   // the well-head's trap
  relink('keep_9d', 'keep_9g', { hx: 20 });
  relink('keep_95', 'keep_96', { hx: 9 });
  relink('keep_95', 'keep_9f', { fa: 7 });   // the oratory off the guards' gallery
  relink('keep_96', 'keep_9k', { hx: 11 });
  relink('keep_96', 'keep_97', { fa: 23, fb: 13 });   // the turret's doors: on the first floor's deck, on corbels over the turns, in the foot
  relink('keep_96', 'keep_9h', { fa: 9 });
  relink('keep_96', 'keep_dk', { fa: 23 });
  relink('keep_96', 'keep_9j', { fa: 5 });
  relink('keep_97', 'keep_98', { fa: 23, fb: 19 });   // the great chamber's floor to the well's first floor, on its step under the landing
  relink('keep_97', 'keep_9a', { hx: 12 });
  relink('keep_98', 'keep_9j', { fa: 16 });
  relink('keep_9c', 'keep_9e', { hx: 11 });
}
