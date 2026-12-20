// The Throne Spire, room by room: the last climb, the approach to Velscour's throne read as a court is processed through.
// He comes in from the Castle Keep's great hall through the throne door and climbs the processional stair, five
// storeys of porphyry flights and landings, to the stair head and its font. On through the gallery of the guard to the
// wayring and the newel's foot (the midway font), into the hall of audience on its upper tier, down its grand stair to
// the audience floor, the length of the hall to the empty throne and up beside it through the vault to the flying
// buttress; up the buttress into the night, along the crown of the spire past the dirge organ, through the chapel of
// the lord into the antechamber, the calm before the lord: its two fonts, and the dread door high over its floor, seen
// from the door he comes in by, at the head of the last stair. Loops: the stair head's trap climbs the bell stair to the
// black bell's chamber and the newel's top, and the newel comes down to the wayring (the middle ring); the hall's lower
// floor goes round by the guards' descent and the crypt of the lords and back up the guards' stair into the newel's
// foot. Short ways back toward the Keep: the antechamber's grate over its well, whose cracked floor (the Grave Dive)
// drops onto the processional stair's head; the crown's cracked slab, which drops into the newel (down to the wayring
// and the stair head); the two wayrings. He holds every relic now, and the wing asks for them: the Grave Dive at both
// cracked floors, the Bat Wing and the Spire Leap for the crown's high pinnacle and its secret, the Grapple at the
// crown's hoops and the hall's chandeliers, the Wall Kick up the newel's lamp flue, the mist through the crypt's
// grate, the reading glass at the black library's false wall. Stone, iron and velvet: the dead do not claw up here.
// Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Art: docs/SPIRE_ART.md, docs/SPIRE_CATALOG.md.
import { TILE, ROOMS, T } from '../rooms.js';
import { buildRoom, shellOf, cutLinks, AREA, CastleRoom, occ, K as cell, cellsOf } from '../castle.js';
import { kit } from '../areakit.js';

const PORPHYRY = ['#8a5a55', '#683f48', '#4a2a3c', '#321c30', '#201224'];   // the stairs' treads and strings: the spire's porphyry (the hall ramp, a step darker than the Keep's)
const JET = ['#6a7095', '#4c4f76', '#353558', '#24223f', '#17152a'];       // a flight of black stone (the newel, the well, the guards' stairs)
const LIP = 'spp_landing', INK = '#120a16';
const TRAP = 'spp_bridge';   // the grate of a trap in a floor (the hatches the ways cut), never the tileset's plain plank with its red inlay
const F = (K, floor = 'sp_sectile', ceil = 'sp_fan', fill = 'sp_porphyry', tones = PORPHYRY) => K.skin(fill, floor, ceil, 2, 0.28).fog(INK).tone(0.7, tones).platKind(TRAP);
// out on the spire under the storm: no vault, the night behind, the parapet's beasts at the foot of the sky
const night = (r, K, floor = 'sp_grate') => { K.skin('sp_rosso', floor, null, 2, 0.26).tone(0.7, PORPHYRY, true).platKind(TRAP); r.outdoor = true; return K; };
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
// a deck on row y from x0 to x1, run by run (a flight's head in it parts it)
const deck = (r, K, x0, x1, y, kind) => { let a = null; for (let x = x0; x <= x1 + 1; x++) { const air = x <= x1 && r.at(x, y) === T.AIR; if (air && a === null) a = x; if (!air && a !== null) { K.plat(a, x - 1, y, kind); a = null; } } };
// a cracked slab over a floor trap six wide from x0 (laid after the ways are cut): solid until the Grave Dive breaks it
function cracked(r, x0) {
  const y0 = r.h - 2; for (let y = y0; y <= y0 + 1; y++) for (let x = x0; x <= x0 + 5; x++) { r.set(x, y, T.SOLID); r.bm[y * r.w + x] = 4; }
  r.crack = { x0, y0, x1: x0 + 5, y1: y0 + 1 };
}
const AFTER = {};   // what is laid in a room once its ways are cut
// The district's landmark plate stays off (its high bays would paint over the whole back wall): the wing's own library
// dresses its walls, and no plate piece is set by hand.
const none = (r) => { r.noPlate = true; r.plateHand = {}; for (let j = 0; j < r.ch; j++) for (let i = 0; i < r.cw; i++) r.plateHand[i + ',' + j] = []; };

const ROOM = {
  // SET PIECE, the way in. The Processional Stair: the court's ceremonial ascent from the throne door to the state
  // rooms, five storeys of porphyry. From the door's floor the twin flights rise from both walls to the central landing
  // on its masonry under the procession's first standard, and the axial flight goes on from it to the landing on the east
  // wall; back by a short flight to the long half-landing where the procession's standards wait, and up from its far
  // end to the deck of the guard; the long flight back west over the deck to the landing on the west wall, and the last
  // long flight up to the stair head's door. In the vault over the head, the antechamber's cracked floor: fallen
  // through, the short way back down from the throne to the Keep.
  spire_9o(r, K) {
    delete r.grandStair; F(K, 'sp_sectile', 'sp_fan', 'sp_porphyry'); K.air(1, 2, 38, 122);   // (the castle's grand stair no more)
    K.solid(16, 111, 23, 122).up(4, 122, 12).down(24, 111, 12);   // the twin flights, from both walls up to the central landing on its masonry
    K.solid(20, 110, 20, 110).up(19, 110, 13).solid(32, 98, 38, 99);   // the axial flight from it (its second step on the landing's plinth) up to the landing on the east wall
    K.down(25, 85, 13).solid(1, 85, 24, 86);   // back west to the long half-landing
    K.up(9, 84, 12).solid(21, 73, 38, 74);   // from its far end up east to the deck of the guard
    K.down(13, 48, 25).solid(1, 48, 12, 49);   // the long flight back west over the deck to the west landing
    K.up(2, 47, 25).solid(27, 23, 38, 24);   // the last flight up to the stair head's floor
    K.wall('sp_porphyry', 0, 0, 39, 124, 0.7).wall('sp_blind', 1, 100, 38, 122, 0.5).wall('sp_rosso', 1, 26, 38, 47, 0.62)
      .band('par_stair', 1, 38, 123, { dim: 0.42 }).band('par_trophies', 1, 24, 85, { dim: 0.46 });
    K.prop('large/lg_banner', 3.5, 85).prop('large/lg_banner', 7, 85).prop('large/lg_banner', 17.5, 111).prop('extras/ex_red', 37.5, 123).prop('sw_arms', 36.5, 92).prop('large/lg_harness', 30, 73)
      .prop('sw_flight', 30, 60).prop('extras/ex_pitch', 3, 40).prop('extras/ex_pitch', 36, 16).prop('sw_niche', 6, 116).prop('sx_fold', 24, 85).prop('sf_socket', 34, 23).prop('extras/ex_veins', 20, 105)
      .hang('sc_arms', 20, 2).hang('extras/ex_lantern', 8, 2).hang('extras/ex_lantern', 33, 52);
    K.candles(123, 36); K.candles(85, 14); K.candles(73, 25); K.candles(48, 6); K.candles(23, 29);
    K.foe('shieldknight', 36, 123).foe('shieldknight', 38, 123);   // at the foot of the east flight
    K.foe('crossbowman', 18, 85).foe('crossbowman', 22, 85);   // on the half-landing, over the first flight
    K.foe('shieldknight', 28, 73).foe('crossbowman', 6, 48);   // on the deck of the guard; on the west landing
    K.foe('banshee', 20, 100).foe('banshee', 26, 60).foe('banshee', 18, 32);   // in the well of the stair
    r.calm = [[1, 104, 14, 123], [30, 2, 38, 23], [27, 80, 38, 98], [5, 112, 15, 122], [24, 112, 34, 122]];   // the throne door; the stair head's door and the antechamber's trap over it; the first landing; the nooks under the twin flights
    none(r);
  },
  // The Stair Head: where the procession rests before the state rooms, the font in its alcove by the door on to the
  // gallery of the guard; a stair round the stair head's corner climbs to the trap of the bell stair.
  spire_9p(r, K) {
    F(K, 'sp_sectile', 'sp_state', 'sp_velvet'); K.air(1, 2, 38, 22);
    K.up(9, 22, 12).plat(21, 24, 11, LIP).down(16, 2, 9); lip(K, 14, 16, -1);   // up east to the corner landing, back west to the trap
    K.wall('sp_velvet', 0, 0, 39, 24, 0.7).wall('sp_jet', 26, 8, 37, 22, 0.55).band('par_font', 26, 37, 23, { dim: 0.4 });
    K.prop('bgobj/spb_font', 31.5, 23, { dim: 0.18 }).prop('sf_bench', 5, 23).prop('sw_cup', 36, 14).prop('sw_cup', 27, 14).prop('extras/ex_wax', 36, 17).prop('sx_fold', 22, 23);
    K.ent('save', 31, 23, { id: r.id });
    none(r);
  },
  // The Gallery of the Guard: the long guard room on the way to the state rooms, the racks of the guard's blades and
  // their harness along the wall, the trophy shields, the crossbowmen's balconies on their iron knees, a portal halfway
  // along; two traps in its floor, down to the regalia stair and the seal floor. The first time, the guard rallies to its
  // colours: cut down the standard-bearer.
  spire_9r(r, K) {
    F(K, 'sp_spine', 'sp_cages', 'sp_brand'); K.air(1, 2, 78, 22);
    K.plat(30, 36, 15, 'spp_balcony').plat(46, 54, 15, 'spp_balcony');   // the crossbowmen's balconies
    K.wall('sp_brand', 0, 0, 79, 24, 0.7).wall('sp_dado', 1, 16, 78, 22, 0.55).band('par_armoury', 22, 56, 23, { dim: 0.44 });
    K.prop('extras/ex_portal', 39.5, 23).prop('sf_blades', 6, 23).prop('large/lg_harness', 25, 23).prop('sf_blades', 62, 23).prop('large/lg_harness', 70, 23).prop('sw_arms', 33, 9).prop('sw_arms', 50, 9)
      .prop('sw_glow', 14, 12).prop('sw_glow', 66, 12).prop('sx_chain', 44, 23).prop('extras/ex_claw', 35, 18).hang('sc_arms', 40, 2);
    K.candles(23, 30, 49); K.candles(15, 25, 53);
    K.foe('shieldknight', 31, 23).foe('shieldknight', 42, 23);   // on the floor either side of the portal
    K.foe('crossbowman', 34, 15).foe('crossbowman', 36, 15);   // on the west balcony (the east one is left empty: the seal floor's trap is under it)
    r.calm = [[1, 2, 22, 23], [46, 2, 78, 23]];   // the stair head's door and the regalia stair's trap; the seal floor's trap and the wayring's door
    r.scen = { type: 'hunt', title: 'THE GUARD RALLIES', text: 'THE GUARD RALLIES TO ITS COLOURS. CUT DOWN THE STANDARD-BEARER.', note: 'CUT DOWN THE STANDARD-BEARER', won: 'THE COLOURS ARE DOWN',
      mark: { kind: 'bannerknight' }, spots: [P(34, 15), P(44, 23)], guard: [{ kind: 'shieldknight', dx: 40 }, { kind: 'crossbowman', dx: -40 }],
      pool: ['shieldknight', 'crossbowman', 'inquisitor'], points: [P(30, 15), P(36, 15), P(30, 23), P(40, 23)], max: 3, every: 130 };   // on the west balcony or the floor by the portal, whichever is farther from where he came in
    none(r);
  },
  // The Newel: the spire's corner stair, three storeys round its newel. At its foot the midway font, between the
  // wayring's door and the hall of audience's, over the guards' stair's trap; up from the foot to the corner landing,
  // back to the landing on the west wall, and the long flight from it to the deck at its head (the bell chamber's door).
  // In the vault over the deck, the crown's cracked slab: fallen through, the short way down from the crown; over the
  // deck's west end the lamp flue the warders drew the newel's lamp up, smooth, nothing to stand on in it but the sill at
  // its head, where they left their pay (the Wall Kick: jumped into from the deck, kicked from cheek to cheek); its cheeks
  // end on rain corbels.
  spire_9w(r, K) {
    F(K, 'sp_sectile', 'sp_fan', 'sp_jet', JET); K.air(1, 2, 38, 72);
    K.up(13, 72, 12).plat(25, 29, 61, LIP);   // from the foot up east to the corner landing
    K.down(16, 48, 13).solid(1, 48, 15, 49);   // back west to the landing on the west wall
    K.up(2, 47, 25); deck(r, K, 1, 38, 23, 'spp_jet');   // the long flight up to the deck at the newel's head
    K.solid(6, 2, 7, 13).solid(14, 2, 15, 13).plat(8, 13, 6, LIP);   // the lamp flue's cheeks, hung from the vault, and its sill
    K.prop('extras/ex_beast', 7, 16.8).prop('extras/ex_beast', 15, 16.8, { flip: true }).hang('extras/ex_lantern', 11, 7);   // the cheeks end on rain corbels, six rows over the deck; the lamp under the sill
    K.wall('sp_jet', 0, 0, 39, 74, 0.7).wall('sp_rent', 28, 28, 35, 35, 0.25).band('par_passage', 1, 38, 73, { dim: 0.44 }).band('par_beasts', 16, 38, 48, { dim: 0.48 });
    K.prop('bgobj/spb_font', 33, 73, { dim: 0.2 }).prop('extras/ex_violet', 37, 48).prop('sw_spout', 6, 40).prop('extras/ex_pitch', 36, 60).prop('extras/ex_pitch', 3, 64).prop('sw_louver', 34, 14)
      .prop('sx_tooth', 10, 73);
    K.ent('save', 33, 73, { id: r.id });   // the midway font
    K.ent('chest', 11, 6, { item: 'arms', id: r.id, far: true });   // on the lamp flue's sill: the Wall Kick's
    K.candles(73, 26); K.candles(48, 4, 11); K.candles(23, 14);
    K.foe('inquisitor', 7, 48).foe('inquisitor', 10, 48).foe('shieldknight', 13, 48);   // on the west landing
    K.foe('bellhead', 20, 36).foe('bellhead', 30, 52);   // in the well of the newel
    r.calm = [[1, 52, 38, 73], [1, 2, 13, 23], [21, 2, 38, 23]];   // the foot (the wayring's door, the hall's, the trap, the font); the deck's ends (the bell chamber's door and the flue; under the crown's slab)
    none(r);
  },
  // SET PIECE. The Black Bell's Chamber: the spire's great bell, split from the lip, standing silent in its belfry over
  // the pit, its stock slung from the vault over it; the ringers' loft on the west wall, the ringing gallery on the east
  // over the ringing floor. The first time, the hour comes: ring every tocsin before it strikes.
  spire_9t(r, K) {
    F(K, 'sp_worn', 'sp_web', 'sp_corbels', JET); K.air(1, 2, 118, 47);
    K.plat(83, 118, 23, 'spp_balcony');   // the ringing gallery
    K.up(58, 47, 25);   // the bell stair from the pit up east to the gallery
    K.plat(2, 16, 34, 'spp_loft').down(17, 34, 14);   // the ringers' loft and its stair
    K.plat(36, 52, 26, 'spp_stock');   // the bell's stock, slung over it
    K.wall('sp_corbels', 0, 0, 119, 49, 0.7).wall('sp_rent', 64, 4, 71, 11, 0.25).band('par_beasts', 84, 118, 48, { dim: 0.45 });
    K.prop('bgobj/spb_bell', 44, 48, { dim: 0.1 }).prop('sw_spout', 100, 14).prop('sw_louver', 112, 12).prop('sw_louver', 90, 12).prop('extras/ex_scorch', 22, 14).prop('sx_chunks', 68, 48)
      .prop('sf_needle', 76, 48).prop('sx_chain', 30, 48).prop('extras/ex_rift', 104, 36).prop('sw_lock', 82, 40).hang('extras/ex_lantern', 100, 25).hang('sc_hook', 26, 2);
    K.ent('chest', 6, 34, { item: 'arms', id: r.id });   // on the ringers' loft
    K.candles(48, 14, 96, 110); K.candles(23, 106);
    K.foe('bellwarden', 66, 48);   // on the pit floor at the bell stair's foot
    K.foe('bellhead', 44, 18).foe('bellhead', 56, 12).foe('bellhead', 30, 20);   // round the bell's stock
    K.foe('inquisitor', 92, 23).foe('inquisitor', 96, 23);   // on the ringing gallery
    r.calm = [[1, 27, 14, 48], [104, 2, 118, 23]];   // the bell stair's door; the newel's
    const bell = (x, y) => ({ x: x * TILE + 8, y: y * TILE, ref: 'scenery/sf_tocsin' }), H = (x, y) => ({ kind: 'bellhead', x: x * TILE + 8, y: y * TILE });
    r.scen = { type: 'toll', title: 'THE BLACK HOUR', text: 'THE BLACK BELL CANNOT SPEAK. RING EVERY TOCSIN BEFORE THE HOUR STRIKES.', note: 'RING THE TOCSINS', won: 'THE TOCSINS ARE RUNG', lateTitle: 'THE HOUR STRIKES',
      bells: [bell(9, 34), bell(30, 48), bell(88, 48), bell(112, 23)], time: 1900,
      pool: ['bellhead', 'inquisitor', 'bellhead'], points: [P(24, 48), P(50, 48), P(76, 48), P(6, 34), P(96, 23)], max: 3, every: 130, late: [H(20, 40), H(60, 38), H(100, 16)] };
    none(r);
  },
  // The Bell Stair: the ringers' way up from the stair head (its trap in the floor) to the black bell's chamber, the
  // bell ropes hanging the height of it; a stair up to the ringers' loft under the vault, where the ringers kept their
  // pay.
  spire_9q(r, K) {
    F(K, 'sp_worn', 'sp_web', 'sp_corbels', JET); K.air(1, 2, 38, 47);
    K.up(22, 47, 12).plat(34, 37, 36, LIP).down(25, 23, 13).solid(1, 23, 24, 24);   // up east to the landing, back west to the loft
    K.wall('sp_corbels', 0, 0, 39, 49, 0.7).band('par_black', 1, 24, 23, { dim: 0.5 }).wall('sp_storm', 26, 4, 33, 11, 0.25);
    K.prop('sw_lock', 29, 30).prop('sw_lock', 32, 30).prop('sf_tocsin', 6, 48).prop('sf_coffer', 12, 23).prop('extras/ex_soot', 36, 22).prop('sx_wick', 30, 48);
    K.ent('chest', 4, 23, { item: 'gold', id: r.id });   // on the loft
    K.candles(48, 23); K.candles(23, 15);
    K.foe('bellhead', 10, 34).foe('inquisitor', 14, 23).foe('crossbowman', 8, 23);   // under the loft; on it
    r.calm = [[6, 27, 27, 48], [28, 27, 38, 48]];   // the trap from the stair head; the chamber's door
    none(r);
  },
  // The Regalia Stair: from the gallery of the guard's trap down to the wayring, past the cases where the crowns of the
  // lords before Velscour lie on their cushions; the stair from its floor up to the trap, by the landing on the east wall.
  spire_9y(r, K) {
    F(K, 'sp_sectile', 'sp_state', 'sp_velvet', JET); K.air(1, 2, 38, 47);
    K.up(11, 47, 24).solid(35, 24, 38, 25).down(16, 2, 22); lip(K, 14, 16, -1);   // up east to the landing, back west to the trap
    K.wall('sp_velvet', 0, 0, 39, 49, 0.7).band('par_trophies', 1, 20, 48, { dim: 0.45 });
    K.prop('large/lg_case', 30, 48).prop('sf_crown', 6, 48).prop('sw_niche', 22, 38).prop('sw_niche', 4, 16).prop('sf_coffer', 36, 24).prop('extras/ex_drift', 18, 47).prop('extras/ex_candles', 34, 36);
    K.ent('chest', 7, 48, { item: 'gold', id: r.id });   // by the wayring's door, under the crowns
    K.candles(48, 20); K.candles(24, 37);
    K.foe('hangman', 24, 48).foe('headsman', 20, 48);   // at the foot of the stair, under it
    K.foe('crownhead', 26, 22);   // under the vault: the first crown head he meets, alone
    r.debut = 'crownhead';
    r.calm = [[6, 2, 24, 14], [1, 27, 14, 48]];   // under the trap; the wayring's door
    none(r);
  },
  // The Seal Floor: the closet under the guard where the great seal of the throne is kept in its hall, the seal on the
  // wall; down from the guard's trap by the stair round its corner. Off its east end, the black library (the reading
  // glass shows its false wall).
  spire_9s(r, K) {
    F(K, 'sp_spine', 'sp_state', 'sp_dado', JET); K.air(1, 2, 38, 22);
    K.down(5, 17, 6).plat(1, 4, 17, LIP).up(2, 16, 15); lip(K, 13, 16, 1);   // from the floor up west to the corner landing, back east to the trap
    K.wall('sp_dado', 0, 0, 39, 24, 0.7).band('par_seal', 12, 38, 23, { dim: 0.42 });
    K.prop('sf_register', 30, 23).prop('sf_desk', 22, 23).prop('extras/ex_drift', 12, 22).prop('sw_seal', 36, 17).prop('extras/ex_rivet', 33, 12);
    K.candles(23, 14, 34);
    K.foe('shieldknight', 20, 23).foe('crownhead', 6, 10).foe('crownhead', 3, 12);   // the seal's guard, by the register's desk; a pair over the corner landing
    r.calm = [[10, 2, 26, 12], [26, 2, 38, 23]];   // under the trap; the black library's door
    none(r);
  },
  // The Guards' Descent: the guards' stair from the crypt of the lords up to the newel's foot (its trap in the vault):
  // one long flight from the crypt's door up west to the landing on the west wall, one long flight back east to the
  // trap; the guards' racks on the floor by the door, and their pay on a shelf on the east wall, a jump from the stair's head.
  spire_9z(r, K) {
    F(K, 'sp_spine', 'sp_cages', 'sp_brand', JET); K.air(1, 2, 38, 47);
    K.down(5, 24, 24).solid(1, 24, 4, 25);   // from the crypt's door up west to the landing on the west wall
    K.up(2, 23, 22); lip(K, 20, 23, 1);   // and back east up to the newel's trap
    K.plat(25, 32, 12, 'spp_balcony');   // the guards' shelf, a jump from the stair
    K.wall('sp_brand', 0, 0, 39, 49, 0.7).band('par_armoury', 29, 38, 48, { dim: 0.45 });
    K.prop('sf_blades', 33, 48).prop('sw_glow', 34, 30).prop('sw_nails', 30, 6).prop('extras/ex_brand', 14, 6).prop('extras/ex_claw', 30, 40).prop('sx_chain', 31, 48);
    K.ent('chest', 29, 12, { item: 'gold', id: r.id });   // on the guards' shelf
    K.candles(48, 30);
    K.foe('shieldknight', 3, 24);   // on the landing
    K.foe('imp', 4, 40).foe('imp', 10, 32);   // low in the well, under the landing
    r.calm = [[12, 0, 34, 14], [20, 30, 38, 48], [1, 26, 27, 48]];   // under the newel's trap; the crypt's door; the floor under the long flight
    none(r);
  },
  // SET PIECE. The Hall of Audience: the court's great hall, two storeys, where the lord gave audience from the empty
  // throne on its dais at the east end; the court's tribune on its masonry at the west end (the newel's door), the grand
  // stair from it down to the audience floor, and beside the throne the stair up through the vault to the flying
  // buttress. In the floor halfway along, the grate of the trap to the crypt. The first time, the lord's consort holds
  // the hall behind her reliquaries: break them, then cut her down.
  spire_a0(r, K) {
    F(K, 'sp_worn', 'sp_state', 'sp_velvet'); K.air(1, 2, 118, 47);
    K.solid(1, 23, 20, 47).down(21, 23, 25);   // the court's tribune, and the grand stair down from it to the floor
    K.solid(98, 42, 118, 47);   // the throne's dais
    K.up(70, 47, 24).plat(94, 97, 24, LIP).down(75, 2, 22); lip(K, 73, 75, -1);   // beside the throne up to the landing over the dais, back west to the vault's trap
    K.wall('sp_velvet', 0, 0, 119, 49, 0.7).wall('sp_storm', 54, 6, 61, 13, 0.25).band('par_blood', 46, 69, 48, { dim: 0.45 }).band('par_trophies', 1, 20, 23, { dim: 0.46 });
    K.prop('bgobj/spb_window', 38, 20, { dim: 0.16 }).prop('bgobj/spb_window', 109, 21, { dim: 0.16 }).prop('bgobj/spb_throne', 109, 42).prop('extras/ex_red', 58, 48).prop('extras/ex_red', 100, 42).prop('sf_foot', 105, 42).prop('large/lg_wine', 117, 42)
      .prop('sw_arms', 10, 16).prop('extras/ex_bundled', 15, 23).prop('extras/ex_candles', 104, 34).prop('sf_runner', 63, 48).prop('sx_fold', 47, 48)
      .hang('large/lg_wheel', 59, 2).hang('sc_swag', 36, 2).hang('sc_swag', 110, 2);
    for (const x of [52, 66]) r.rings.push({ x: x * TILE + 8, y: 14 * TILE });   // the chandelier's hoops
    K.ent('chest', 59, 11, { item: 'arms', id: r.id, far: true });   // on the chandelier's rim: swung to on the hoops
    K.plat(56, 62, 11, 'spp_ring');
    K.candles(23, 8, 16); K.candles(48, 61, 66); K.candles(42, 112);
    K.foe('hellknight', 88, 48);   // on the floor under the throne stair
    K.foe('imp', 36, 12).foe('imp', 84, 30).foe('vampbat', 86, 36).foe('vampbat', 90, 14);   // over the grand stair; over the throne stair; under the vault
    r.calm = [[1, 2, 20, 23], [42, 30, 63, 48], [64, 2, 84, 12], [21, 26, 44, 48]];   // the tribune (the newel's door); the crypt's trap; the vault's trap; under the grand stair
    r.scen = { type: 'sigils', title: 'THE AUDIENCE', text: 'THE CONSORT HOLDS THE HALL BEHIND HER RELIQUARIES. BREAK THEM, THEN CUT HER DOWN.', note: 'BREAK THE RELIQUARIES', killNote: 'CUT DOWN THE CONSORT', won: 'THE AUDIENCE IS ENDED',
      mark: { kind: 'temptress' }, spots: [P(109, 42), P(60, 48)], stones: [P(64, 48), P(103, 42), P(115, 42)], ref: 'scenery/sf_relic', hp: 3, guard: [at('hellknight', 88, 48)],
      pool: ['imp', 'vampbat', 'imp'], points: [P(48, 48), P(66, 48), P(101, 42), P(116, 42)], max: 3, every: 150 };   // on the throne's dais or the floor, whichever is farther from where he came in
    none(r);
  },
  // The Crypt of the Lords: under the hall of audience, the lords before Velscour in their porphyry tombs; from the
  // guards' door the one long stair up to the hall's trap, and under its head the dais of the dead. Off its east end, the
  // reliquary behind its grate.
  spire_a1(r, K) {
    F(K, 'sp_worn', 'sp_fan', 'sp_rosso', JET); K.air(1, 2, 78, 22);
    K.up(33, 22, 21); lip(K, 50, 53, 1);   // the stair up the crypt to the hall's trap
    K.solid(55, 19, 66, 22).down(67, 19, 4);   // the dais of the dead under its head, its steps at the east end
    K.wall('sp_rosso', 0, 0, 79, 24, 0.7).band('par_crypt', 68, 78, 23, { dim: 0.44 }).band('par_crypt', 1, 24, 23, { dim: 0.44 });
    K.prop('large/lg_tomb', 60.5, 19).prop('large/lg_tomb', 14, 23).prop('sf_stone', 6, 23).prop('sf_talon', 26, 23).prop('sw_niche', 72, 12).prop('extras/ex_soot', 12, 10).prop('sx_chunks', 46, 23).prop('extras/ex_veins', 40, 8);
    K.candles(23, 6, 24, 74);
    K.foe('crownhead', 28, 8).foe('crownhead', 36, 12);   // the dead kings' heads, over the tombs at the west end
    K.foe('hangman', 40, 23).foe('hangman', 48, 23);   // under the stair
    r.calm = [[1, 2, 18, 23], [44, 0, 66, 14], [56, 2, 78, 23]];   // the guards' door; under the hall's trap; the dais and the reliquary's door
    none(r);
  },
  // The Flying Buttress: out in the night on the buttress that carries the hall's vault to the spire's core, up its
  // back from the terrace at its root (the hall's trap) to its springing on the core wall, and back across to the trap
  // into the crown. Velscour below, the Keep under it.
  spire_a2(r, K) {
    night(r, K, 'sp_grate');
    K.par('par_sil_clouds', 0.06, 48, { ground: INK }).par('par_sil_castle', 0.14, 48, { dim: 0.3, ground: INK }).par('par_sil_needles', 0.38, 48, { dim: 0.4, ground: INK });
    K.air(1, 0, 38, 47);
    K.down(5, 25, 23).solid(1, 25, 4, 26);   // up the buttress's back west to its springing on the core wall
    K.up(2, 24, 23); lip(K, 21, 24, 1);   // and back east up to the crown's trap
    K.band('par_sil_teeth', 1, 38, 48, { dim: 0.3 });
    K.prop('bgobj/spb_buttress', 18, 48, { dim: 0.14 }).prop('large/lg_watch', 31, 48).prop('sf_snout', 10, 48).prop('sx_tooth', 22, 48).prop('extras/ex_scorch', 34, 30);
    K.foe('stormcaller', 2, 25);   // on the springing
    K.foe('vampbat', 14, 30).foe('vampbat', 30, 20).foe('gorgon', 20, 12);   // round the buttress
    r.calm = [[24, 28, 38, 48], [18, 2, 36, 12]];   // the hall's trap; the crown's
  },
  // SET PIECE. The Crown, open to the night: the roof of the spire under the storm, the needles of its crown round the
  // walk and the ring of the crown raised in the middle; from the buttress's trap at the east end along the walk past
  // the dirge organ to the chapel's door. A slab of the walk is cracked over the newel (the Grave Dive breaks it). Over
  // the walk the crown's highest pinnacle, its ledge reached on the hoops or the wing; off the east end, the lantern's
  // secret, over the Raven Step's reach.
  spire_9u(r, K) {
    night(r, K, 'sp_grate');
    K.par('par_sil_clouds', 0.05, 23, { ground: INK }).par('par_sil_lightning', 0.1, 23, { dim: 0.2, ground: INK }).par('par_sil_phobos', 0.18, 23, { dim: 0.32, ground: INK }).par('par_sil_vanes', 0.36, 23, { dim: 0.4, ground: INK });
    K.air(1, 0, 158, 22);
    K.up(80, 22, 4).solid(84, 19, 118, 22).down(119, 19, 4);   // the ring of the crown, its steps at either end
    K.plat(42, 48, 9, 'spp_cornice');   // the high pinnacle's ledge
    for (const x of [38, 52]) r.rings.push({ x: x * TILE + 8, y: 6 * TILE });   // its hoops
    K.band('par_sil_teeth', 1, 158, 23, { dim: 0.3 });
    K.prop('bgobj/spb_needles', 100, 19, { dim: 0.12 }).prop('bgobj/spb_crown', 136, 23, { dim: 0.16 }).prop('bgobj/spb_pylon', 64, 23).prop('bgobj/spb_pylon', 126, 23).prop('large/lg_banner', 18, 23)
      .prop('sf_needle', 26, 23).prop('sx_tooth', 92, 19).prop('sf_snout', 154, 23).prop('extras/ex_point', 45, 9).prop('sf_drop', 108, 19);
    K.ent('chest', 44, 9, { item: 'gold', id: r.id, far: true });   // on the pinnacle's ledge
    K.foe('stormcaller', 100, 19).foe('stormcaller', 112, 19);   // on the ring of the crown
    K.foe('greatknight', 56, 23);   // on the walk past the organ
    K.foe('vampbat', 92, 10).foe('vampbat', 60, 12).foe('vampbat', 36, 12);   // over the walk
    r.calm = [[1, 0, 30, 23], [130, 0, 158, 23]];   // the chapel's door; the buttress's trap and the secret's door
    AFTER[r.id] = () => cracked(r, 70);
  },
  // The Chapel of the Lord: Velscour's own chapel, the altar of thorns on the chancel raised at the west end, the velvet
  // benches of the nave, the storm windows; over the nave the choir's high gallery, the old crossing above the aisle.
  spire_9x(r, K) {
    F(K, 'sp_dais', 'sp_keystone', 'sp_tangle'); K.air(1, 2, 118, 22);
    K.up(11, 22, 3).solid(14, 20, 34, 22).down(35, 20, 3);   // the chancel and its steps
    K.plat(62, 92, 15, 'spp_audience');   // the choir's gallery
    K.wall('sp_tangle', 0, 0, 119, 24, 0.7).wall('sp_storm', 44, 4, 51, 11, 0.25).wall('sp_storm', 100, 4, 107, 11, 0.25).band('par_nave', 40, 118, 23, { dim: 0.44 }).band('par_organ', 62, 92, 15, { dim: 0.5 });
    K.prop('large/lg_altar', 24, 20).prop('bgobj/spb_window', 24, 20, { dim: 0.14 }).prop('sf_bench', 50, 23).prop('sf_bench', 58, 23).prop('sf_bench', 96, 23).prop('sf_chair', 72, 15).prop('sf_urn', 84, 15).prop('sf_briar', 90, 15)
      .prop('sw_niche', 112, 14).prop('extras/ex_bundled', 40, 23).prop('extras/ex_bundled', 104, 23).prop('sf_incense', 18, 20).prop('sf_incense', 30, 20).hang('sc_smoke', 54, 2).hang('sc_smoke', 98, 2);
    K.ent('chest', 76, 15, { item: 'arms', id: r.id });   // on the choir's gallery
    K.candles(23, 46, 66, 86); K.candles(20, 16, 32);
    K.foe('lectern', 24, 20);   // at the altar
    K.foe('chorister', 66, 8).foe('chorister', 76, 6);   // over the choir's gallery
    K.foe('inquisitor', 60, 23);   // in the nave
    r.calm = [[1, 2, 10, 23], [94, 2, 118, 23]];   // the antechamber's door; the crown's
    none(r);
  },
  // The calm before the lord. The Antechamber: where the court waited to be called up, the throne's dread door high on
  // the east wall at the head of the last stair, right over the landing at the chapel's door he comes in by. Down from
  // that landing to the waiting floor, up the steps of the waiting dais and the last stair from it to the deck before the
  // door (dropped through, back to the chapel's landing); the fonts at both heights on the west wall. Under its floor
  // the regalia well, under the grate in the floor: its own stair down to the well's floor, a coffer, and the cracked
  // floor over the processional stair's head. Nothing lives here.
  spire_9v(r, K) {
    F(K, 'sp_worn', 'sp_state', 'sp_velvet'); K.air(1, 2, 38, 97);
    K.solid(1, 48, 20, 49).solid(28, 48, 29, 49).solid(36, 48, 38, 49);   // the antechamber's floor, open over the well's stair and its grate
    K.down(5, 73, 25).solid(1, 73, 4, 74).up(2, 72, 25);   // the well's stair: from its floor up west to the landing, back east to the antechamber's floor
    K.plat(21, 27, 48, 'spp_jet').plat(27, 27, 48, 'spp_jet').plat(30, 35, 48, 'spp_bridge');   // the deck over its head; the grate over the cracked floor
    K.solid(9, 44, 14, 47).down(15, 44, 4);   // the waiting dais, its steps from the floor
    K.solid(31, 30, 38, 31);   // the landing at the chapel's door, under the deck: the dread door stands over it
    K.up(10, 43, 21); deck(r, K, 1, 38, 23, 'spp_audience');   // the last stair, from the dais up to the deck before the dread door
    K.wall('sp_velvet', 0, 0, 39, 99, 0.7).wall('sp_porphyry', 1, 50, 38, 97, 0.6).wall('sp_rent', 28, 56, 35, 63, 0.25).band('par_passage', 1, 38, 48, { dim: 0.44 }).band('par_crypt', 6, 38, 98, { dim: 0.48 });
    // the dread door's dressing brought down the east wall to the landing he comes in on: its state column and its spiked
    // head, the crimson brackets either side of the deck, the riven velvet over the chapel's door
    K.prop('extras/ex_red', 34, 23).prop('sw_seal', 37, 17.6).prop('sw_glow', 36.4, 21).prop('sw_torn', 35.5, 29).prop('sw_glow', 32.6, 28)
      .prop('extras/ex_red', 5, 23).prop('sf_bench', 6, 48).prop('sf_screen', 33, 48).prop('sf_goblets', 12, 44).prop('large/lg_case', 22, 98)
      .prop('sf_stone', 15, 98).prop('extras/ex_drift', 32, 97).prop('extras/ex_pitch', 3, 60).hang('large/lg_wheel', 20, 2).hang('sc_night', 32, 52);
    K.ent('chest', 37, 98, { item: 'gold', id: r.id });   // in the well, past its stair's foot
    K.candles(23, 8, 26); K.candles(44, 12);
    AFTER[r.id] = () => cracked(r, 30);
    none(r);
  },
};
// The small rooms the plan fills itself (the throne door, the fonts, the wayrings, the relic's cell, the secrets,
// Velscour's throne room): their own layout, dressed in the spire's porphyry, jet and velvet.
const DRESS = {
  vest: (K, r) => {   // the throne door: the passage from the Keep's great hall, the door in its middle shut while the Seneschal stands
    F(K, 'sp_worn', 'sp_fan', 'sp_porphyry').wall('sp_porphyry', 0, 0, K.W - 1, K.H - 1, 0.7).wall('sp_velvet', 22, 4, 57, 17, 0.55).band('par_passage', 1, K.W - 2, 23, { dim: 0.45 });
    K.prop('extras/ex_portal', 40, 23).prop('sw_seal', 40, 15).prop('extras/ex_red', 30, 23).prop('extras/ex_red', 50, 23).prop('sw_glow', 12, 14).prop('sw_glow', 68, 14).prop('sx_fold', 60, 23);
    none(r);
  },
  save: (K, r) => { F(K, 'sp_sectile', 'sp_state', 'sp_velvet').wall('sp_velvet', 0, 0, 39, 24, 0.7).prop('bgobj/spb_font', 19.5, 23, { dim: 0.14 }).prop('sw_cup', 8, 14).prop('sw_cup', 31, 14); none(r); },
  warp: (K, r) => { F(K, 'sp_grate', 'sp_cages', 'sp_jet').wall('sp_jet', 0, 0, 39, 24, 0.7).prop('sw_roundel', 19.5, 9).prop('extras/ex_violet', 9, 23).prop('extras/ex_violet', 30, 23); none(r); },
  relic: (K, r) => { F(K, 'sp_worn', 'sp_state', 'sp_velvet').wall('sp_velvet', 0, 0, 39, 24, 0.7).prop('large/lg_case', 19.5, 23, { dim: 0.1 }).prop('sf_crown', 13, 23).prop('sw_torn', 28, 14); none(r); },
  secret: (K, r) => {
    if (r.gate === 'fake') F(K, 'sp_spine', 'sp_web', 'sp_jet').wall('sp_jet', 0, 0, 39, 24, 0.78).band('par_library', 14, 38, 23, { dim: 0.45 }).prop('sf_register', 28, 23).prop('sf_desk', 34, 23);   // the black library
    else if (r.gate === 'grate') F(K, 'sp_worn', 'sp_fan', 'sp_rosso').wall('sp_rosso', 0, 0, 39, 24, 0.78).prop('bgobj/spb_relics', 26, 23, { dim: 0.12 }).prop('sf_relic', 34, 23);   // the reliquary
    else F(K, 'sp_grate', 'sp_breach', 'sp_storm').wall('sp_storm', 0, 0, 39, 24, 0.78).prop('bgobj/spb_window', 20, 23, { dim: 0.14 }).prop('sw_louver', 30, 8);   // the lantern of the crown
    none(r);
  },
  // Velscour's throne room: the plate keeps its throne bay and its arches there (src/plates.js), so only the masonry he
  // touches is the spire's (porphyry, velvet) and the arena's ledges are the gallery's boards. The fight is his own
  // (src/bosses/spire.js).
  boss: (K) => { F(K, 'sp_worn', 'sp_state', 'sp_velvet').platKind('spp_audience'); },
};

export function buildSpire(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); open(r, K, () => f(r, K)); if (AFTER[r.id]) AFTER[r.id](); return; }
  buildRoom(r); if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}

// a room of the plan's own, set down with its own name (not the castle's running count, so no other room's name moves)
function room(id, x, y, cw, ch, kind, o = {}) {
  const Ar = AREA.spire, r = new CastleRoom(id, Ar, x, y, cw, ch, kind);
  for (const [cx, cy] of cellsOf(r)) occ.set(cell(cx, cy), id);
  Object.assign(r, o); ROOMS[id] = r; Ar.rooms.push(r); return r;
}
// no way between a and b
function cut(a, b) { ROOMS[a].links = ROOMS[a].links.filter((l) => l.to !== b); ROOMS[b].links = ROOMS[b].links.filter((l) => l.to !== a); }
function S(s) { return 'spire_' + s; }   // (declared, so the castle may lay the plan while this module is still loading)
// The Spire's own changes to the castle's plan, made before the castle raises the crown (so its map rows are four, or
// seven, below where the rooms end up). The bell stair no longer opens into the antechamber, nor the bell chamber into
// the crown: the crown is reached only up the flying buttress. The wayring's door opens on to the newel's foot, and the
// newel's foot on to the hall of audience's gallery (the way on). The crown's slab over the newel and the antechamber's
// cracked floor over the processional stair's head are only fallen through. Three secrets: the black library off the
// seal floor, the reliquary off the crypt, the lantern of the crown. The hatches where their stairs bring them.
export function planSpire({ relink, join }) {
  cut(S('9q'), S('9v')); cut(S('9t'), S('9u'));
  join(S('dn'), 28, -6, S('9w'), 29, -6);   // the wayring's door on to the newel's foot
  join(S('9w'), 29, -6, S('a0'), 30, -6);   // the newel's foot on to the hall's gallery
  join(S('9v'), 24, -7, S('9o'), 24, -6, { hx: 30, drop: true }); relink(S('9v'), S('9x'), { fa: 5 });   // (the chapel's door on its landing, seven rows under the dread door)   // the antechamber's cracked floor over the processional stair's head
  relink(S('9u'), S('9w'), { hx: 30 }); for (const [a, b] of [['9u', '9w'], ['9w', '9u']]) ROOMS[S(a)].links.find((l) => l.to === S(b)).drop = true;   // the crown's cracked slab
  cut(S('a0'), S('9z')); cut(S('a0'), S('a1')); join(S('a0'), 31, -5, S('a1'), 31, -4, { hx: 10 });   // the hall's floor goes down to the crypt by its trap alone, halfway along
  relink(S('9p'), S('9q'), { hx: 14 }); relink(S('9r'), S('9y'), { hx: 14 }); relink(S('9r'), S('9s'), { hx: 13 }); relink(S('9w'), S('9z'), { hx: 20 }); relink(S('a0'), S('a2'), { hx: 33 }); relink(S('a2'), S('9u'), { hx: 21 });
  room(S('s1'), 28, -5, 1, 1, 'secret', { side: 'W', gate: 'fake', prize: 'life' }); join(S('9s'), 27, -5, S('s1'), 28, -5);   // the black library
  room(S('s2'), 32, -4, 1, 1, 'secret', { side: 'W', gate: 'grate', prize: 'mana' }); join(S('a1'), 31, -4, S('s2'), 32, -4);   // the reliquary
  room(S('s3'), 32, -9, 1, 1, 'secret', { side: 'W', gate: 'high', prize: 'arms' }); join(S('9u'), 31, -9, S('s3'), 32, -9);   // the lantern of the crown
}
