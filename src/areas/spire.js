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
// Every room but Velscour's own is painted whole at the bake (tools/art/castle/spire.mjs, tools/bake_rooms.mjs): what is
// here is where he walks and what waits there. Out of its windows and on its roof is the Spire's own sky (`storm`): the
// castle's towers far under it, the city burning under those. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
import { TILE, ROOMS, T } from '../rooms.js';
import { buildRoom, shellOf, cutLinks, AREA, CastleRoom, occ, K as cell, cellsOf } from '../castle.js';
import { kit } from '../areakit.js';
import { phobosSky } from '../nightsky.js';

const PORPHYRY = ['#8a5a55', '#683f48', '#4a2a3c', '#321c30', '#201224'], INK = '#120a16';   // (Velscour's own room, dressed still from the old library)
const LIP = 'spp_landing';   // (a ledge's kind: it is painted with the room)
// the sky at the top of the castle: the storm that stands over it, its lightning; the towers of the castle under him, the
// city's fires far down. o.up how high over the foot of the picture the room is, o.at where across the view the lightning comes
const storm = (o = {}) => { const S = phobosSky({ near: false, moon: o.moon || { fx: 0.7, y: 62 }, up: o.up || 0, city: o.city ?? 176 }), i = S.L.findIndex((l) => l.s === 'ph_city'); S.L.splice(i, 0, { bolt: 1, stand: o.at ?? 0.34 }); S.L.push({ s: 'cs_wards', p: 0.12, y: o.wards ?? 214 }, { s: 'ph_veil', p: 0.16, y: 84, drift: -0.05 }); if (o.near !== false) S.L.push({ s: 'cs_roofs', p: 0.26, y: o.roofs ?? 150 }); return S; };
const over = (r, o) => { r.wsky = storm(o); };                      // seen through the windows of a room that has a roof
const night = (r, o) => { r.outdoor = true; r.wsky = storm(o); };   // out on the spire
// the room laid out by hand; its doorways read as doorways (src/rooms.js flightAt) while its stairs are planned, then cut
const open = (r, f) => {
  shellOf(r); r.noPlate = true;
  r.trialDoors = () => r.links.filter((l) => l.dir === 'W' || l.dir === 'E').map((l) => { const y = l.j * 25 + l.f, x = l.dir === 'W' ? 0 : r.w - 1; return { x: x * TILE, y: (y - 4) * TILE, w: TILE, h: 4 * TILE, trial: true }; });
  f(); delete r.trialDoors; cutLinks(r); if (!r.wsky) over(r, { up: 40, near: false });
};
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
// the lip under a hatch six wide from x0, from beside the head c of the flight up to it (climbing toward d)
const lip = (K, x0, c, d) => { K.air(x0, 0, x0 + 5, 1); if (d > 0) K.plat(c + 1, Math.max(c + 1, x0 + 5), 2, LIP); else K.plat(Math.min(x0, c - 1), c - 1, 2, LIP); };
// a deck on row y from x0 to x1, run by run (a flight's head in it parts it)
const deck = (r, K, x0, x1, y, kind = LIP) => { let a = null; for (let x = x0; x <= x1 + 1; x++) { const air = x <= x1 && r.at(x, y) === T.AIR; if (air && a === null) a = x; if (!air && a !== null) { K.plat(a, x - 1, y, kind); a = null; } } };
// a cracked slab over a floor trap six wide from x0 (laid after the ways are cut): solid until the Grave Dive breaks it
function cracked(r, x0) {
  const y0 = r.h - 2; for (let y = y0; y <= y0 + 1; y++) for (let x = x0; x <= x0 + 5; x++) { r.set(x, y, T.SOLID); r.bm[y * r.w + x] = 4; }
  r.crack = { x0, y0, x1: x0 + 5, y1: y0 + 1 };
}
const AFTER = {};   // what is laid in a room once its ways are cut

const ROOM = {
  // SET PIECE, the way in. The Processional Stair: the court's ceremonial ascent from the throne door to the state
  // rooms, five storeys of porphyry. From the door's floor the twin flights rise from both walls to the central landing
  // on its masonry under the procession's first standard, and the axial flight goes on from it to the landing on the east
  // wall; back by a short flight to the long half-landing where the procession's standards wait, and up from its far
  // end to the deck of the guard; the long flight back west over the deck to the landing on the west wall, and the last
  // long flight up to the stair head's door. In the vault over the head, the antechamber's cracked floor: fallen
  // through, the short way back down from the throne to the Keep.
  spire_9o(r, K) {
    delete r.grandStair; K.air(1, 2, 38, 122);   // (the castle's grand stair no more)
    over(r, { up: 40, near: false });
    K.solid(16, 111, 23, 122).up(4, 122, 12).down(24, 111, 12);   // the twin flights, from both walls up to the central landing on its masonry
    K.solid(20, 110, 20, 110).up(19, 110, 13).solid(32, 98, 38, 99);   // the axial flight from it (its second step on the landing's plinth) up to the landing on the east wall
    K.down(25, 85, 13).solid(1, 85, 24, 86);   // back west to the long half-landing
    K.up(9, 84, 12).solid(21, 73, 38, 74);   // from its far end up east to the deck of the guard
    K.down(13, 48, 25).solid(1, 48, 12, 49);   // the long flight back west over the deck to the west landing
    K.up(2, 47, 25).solid(27, 23, 38, 24);   // the last flight up to the stair head's floor
    K.candles(123, 36); K.candles(85, 14); K.candles(73, 25); K.candles(48, 6); K.candles(23, 29);
    K.foe('shieldknight', 36, 123).foe('shieldknight', 38, 123);   // at the foot of the east flight
    K.foe('crossbowman', 18, 85).foe('crossbowman', 22, 85);   // on the half-landing, over the first flight
    K.foe('shieldknight', 28, 73).foe('crossbowman', 6, 48);   // on the deck of the guard; on the west landing
    K.foe('banshee', 20, 100).foe('banshee', 26, 60).foe('banshee', 18, 32);   // in the well of the stair
    r.calm = [[1, 104, 14, 123], [30, 2, 38, 23], [27, 80, 38, 98], [5, 112, 15, 122], [24, 112, 34, 122]];   // the throne door; the stair head's door and the antechamber's trap over it; the first landing; the nooks under the twin flights
  },
  // The Stair Head: where the procession rests before the state rooms, the font in its alcove by the door on to the
  // gallery of the guard; a stair round the stair head's corner climbs to the trap of the bell stair.
  spire_9p(r, K) {
    K.air(1, 2, 38, 22);
    K.up(9, 22, 12).plat(21, 24, 11).down(16, 2, 9); lip(K, 14, 16, -1);   // up east to the corner landing, back west to the trap
    K.ent('save', 31, 23, { id: r.id });
  },
  // The Gallery of the Guard: the long guard room on the way to the state rooms, the racks of the guard's blades and
  // their harness along the wall, the trophy shields, the crossbowmen's balconies on their iron knees, a portal halfway
  // along; two traps in its floor, down to the regalia stair and the seal floor. The first time, the guard rallies to its
  // colours: cut down the standard-bearer.
  spire_9r(r, K) {
    K.air(1, 2, 78, 22);
    K.plat(30, 36, 15).plat(46, 54, 15);   // the crossbowmen's balconies
    K.candles(23, 30, 49); K.candles(15, 35, 47);
    K.foe('shieldknight', 31, 23).foe('shieldknight', 42, 23);   // on the floor either side of the portal
    K.foe('crossbowman', 34, 15).foe('crossbowman', 36, 15);   // on the west balcony (the east one is left empty: the seal floor's trap is under it)
    r.calm = [[1, 2, 22, 23], [46, 2, 78, 23]];   // the stair head's door and the regalia stair's trap; the seal floor's trap and the wayring's door
    r.scen = { type: 'hunt', title: 'THE GUARD RALLIES', text: 'THE GUARD RALLIES TO ITS COLOURS. CUT DOWN THE STANDARD-BEARER.', note: 'CUT DOWN THE STANDARD-BEARER', won: 'THE COLOURS ARE DOWN',
      mark: { kind: 'bannerknight' }, spots: [P(34, 15), P(44, 23)], guard: [{ kind: 'shieldknight', dx: 40 }, { kind: 'crossbowman', dx: -40 }],
      pool: ['shieldknight', 'crossbowman', 'inquisitor'], points: [P(30, 15), P(36, 15), P(30, 23), P(40, 23)], max: 3, every: 130 };   // on the west balcony or the floor by the portal, whichever is farther from where he came in
  },
  // The Newel: the spire's corner stair, three storeys round its newel. At its foot the midway font, between the
  // wayring's door and the hall of audience's, over the guards' stair's trap; up from the foot to the corner landing,
  // back to the landing on the west wall, and the long flight from it to the deck at its head (the bell chamber's door).
  // In the vault over the deck, the crown's cracked slab: fallen through, the short way down from the crown; over the
  // deck's west end the lamp flue the warders drew the newel's lamp up, smooth, nothing to stand on in it but the sill at
  // its head, where they left their pay (the Wall Kick: jumped into from the deck, kicked from cheek to cheek); its cheeks
  // end on rain corbels.
  spire_9w(r, K) {
    K.air(1, 2, 38, 72);
    K.up(13, 72, 12).plat(25, 29, 61);   // from the foot up east to the corner landing
    K.down(16, 48, 13).solid(1, 48, 15, 49);   // back west to the landing on the west wall
    K.up(2, 47, 25); deck(r, K, 1, 38, 23);   // the long flight up to the deck at the newel's head
    K.solid(6, 2, 7, 13).solid(14, 2, 15, 13).plat(8, 13, 6);   // the lamp flue's cheeks, hung from the vault, and its sill
    K.ent('save', 33, 73, { id: r.id });   // the midway font
    K.ent('chest', 11, 6, { item: 'arms', id: r.id, far: true });   // on the lamp flue's sill: the Wall Kick's
    K.candles(73, 26); K.candles(48, 4, 11); K.candles(23, 14);
    K.foe('inquisitor', 7, 48).foe('inquisitor', 10, 48).foe('shieldknight', 13, 48);   // on the west landing
    K.foe('bellhead', 20, 36).foe('bellhead', 30, 52);   // in the well of the newel
    r.calm = [[1, 52, 38, 73], [1, 2, 13, 23], [21, 2, 38, 23]];   // the foot (the wayring's door, the hall's, the trap, the font); the deck's ends (the bell chamber's door and the flue; under the crown's slab)
  },
  // SET PIECE. The Black Bell's Chamber: the spire's great bell, split from the lip, standing silent in its belfry over
  // the pit, its stock slung from the vault over it; the ringers' loft on the west wall, the ringing gallery on the east
  // over the ringing floor. The first time, the hour comes: ring every tocsin before it strikes.
  spire_9t(r, K) {
    K.air(1, 2, 118, 47);
    over(r, { up: 60, at: 0.5 }); K.plat(83, 118, 23);   // the ringing gallery
    K.up(58, 47, 25);   // the bell stair from the pit up east to the gallery
    K.plat(2, 16, 34).down(17, 34, 14);   // the ringers' loft and its stair
    K.plat(36, 52, 26);   // the bell's stock, slung over it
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
  },
  // The Bell Stair: the ringers' way up from the stair head (its trap in the floor) to the black bell's chamber, the
  // bell ropes hanging the height of it; a stair up to the ringers' loft under the vault, where the ringers kept their
  // pay.
  spire_9q(r, K) {
    K.air(1, 2, 38, 47);
    K.up(22, 47, 12).plat(34, 37, 36).down(25, 23, 13).solid(1, 23, 24, 24);   // up east to the landing, back west to the loft
    K.ent('chest', 4, 23, { item: 'gold', id: r.id });   // on the loft
    K.candles(48, 23); K.candles(23, 15);
    K.foe('bellhead', 10, 34).foe('inquisitor', 14, 23).foe('crossbowman', 8, 23);   // under the loft; on it
    r.calm = [[6, 27, 27, 48], [28, 27, 38, 48]];   // the trap from the stair head; the chamber's door
  },
  // The Regalia Stair: from the gallery of the guard's trap down to the wayring, past the cases where the crowns of the
  // lords before Velscour lie on their cushions; the stair from its floor up to the trap, by the landing on the east wall.
  spire_9y(r, K) {
    K.air(1, 2, 38, 47);
    K.up(11, 47, 24).solid(35, 24, 38, 25).down(16, 2, 22); lip(K, 14, 16, -1);   // up east to the landing, back west to the trap
    K.ent('chest', 7, 48, { item: 'gold', id: r.id });   // by the wayring's door, under the crowns
    K.candles(48, 20); K.candles(24, 37);
    K.foe('hangman', 24, 48).foe('headsman', 20, 48);   // at the foot of the stair, under it
    K.foe('crownhead', 26, 22);   // under the vault: the first crown head he meets, alone
    r.debut = 'crownhead';
    r.calm = [[6, 2, 24, 14], [1, 27, 14, 48]];   // under the trap; the wayring's door
  },
  // The Seal Floor: the closet under the guard where the great seal of the throne is kept in its hall, the seal on the
  // wall; down from the guard's trap by the stair round its corner. Off its east end, the black library (the reading
  // glass shows its false wall).
  spire_9s(r, K) {
    K.air(1, 2, 38, 22);
    K.down(5, 17, 6).plat(1, 4, 17).up(2, 16, 15); lip(K, 13, 16, 1);   // from the floor up west to the corner landing, back east to the trap
    K.candles(23, 14, 34);
    K.foe('shieldknight', 20, 23).foe('crownhead', 6, 10).foe('crownhead', 3, 12);   // the seal's guard, by the register's desk; a pair over the corner landing
    r.calm = [[10, 2, 26, 12], [26, 2, 38, 23]];   // under the trap; the black library's door
  },
  // The Guards' Descent: the guards' stair from the crypt of the lords up to the newel's foot (its trap in the vault):
  // one long flight from the crypt's door up west to the landing on the west wall, one long flight back east to the
  // trap; the guards' racks on the floor by the door, and their pay on a shelf on the east wall, a jump from the stair's head.
  spire_9z(r, K) {
    K.air(1, 2, 38, 47);
    K.down(5, 24, 24).solid(1, 24, 4, 25);   // from the crypt's door up west to the landing on the west wall
    K.up(2, 23, 22); lip(K, 20, 23, 1);   // and back east up to the newel's trap
    K.plat(25, 32, 12);   // the guards' shelf, a jump from the stair
    K.ent('chest', 29, 12, { item: 'gold', id: r.id });   // on the guards' shelf
    K.candles(48, 30);
    K.foe('shieldknight', 3, 24);   // on the landing
    K.foe('imp', 4, 40).foe('imp', 10, 32);   // low in the well, under the landing
    r.calm = [[12, 0, 34, 14], [20, 30, 38, 48], [1, 26, 27, 48]];   // under the newel's trap; the crypt's door; the floor under the long flight
  },
  // SET PIECE. The Hall of Audience: the court's great hall, two storeys, where the lord gave audience from the empty
  // throne on its dais at the east end; the court's tribune on its masonry at the west end (the newel's door), the grand
  // stair from it down to the audience floor, and beside the throne the stair up through the vault to the flying
  // buttress. In the floor halfway along, the grate of the trap to the crypt. The first time, the lord's consort holds
  // the hall behind her reliquaries: break them, then cut her down.
  spire_a0(r, K) {
    K.air(1, 2, 118, 47);
    over(r, { up: 40, at: 0.4 }); K.solid(1, 23, 20, 47).down(21, 23, 25);   // the court's tribune, and the grand stair down from it to the floor
    K.solid(98, 42, 118, 47);   // the throne's dais
    K.up(70, 47, 24).plat(94, 97, 24).down(75, 2, 22); lip(K, 73, 75, -1);   // beside the throne up to the landing over the dais, back west to the vault's trap
    for (const x of [52, 66]) r.rings.push({ x: x * TILE + 8, y: 14 * TILE });   // the chandelier's hoops
    K.ent('chest', 59, 11, { item: 'arms', id: r.id, far: true });   // on the chandelier's rim: swung to on the hoops
    K.plat(56, 62, 11);
    K.candles(23, 8, 16); K.candles(48, 61, 66); K.candles(42, 112);
    K.foe('hellknight', 88, 48);   // on the floor under the throne stair
    K.foe('imp', 36, 12).foe('imp', 84, 30).foe('vampbat', 86, 36).foe('vampbat', 90, 14);   // over the grand stair; over the throne stair; under the vault
    r.calm = [[1, 2, 20, 23], [42, 30, 63, 48], [64, 2, 84, 12], [21, 26, 44, 48]];   // the tribune (the newel's door); the crypt's trap; the vault's trap; under the grand stair
    r.scen = { type: 'sigils', title: 'THE AUDIENCE', text: 'THE CONSORT HOLDS THE HALL BEHIND HER RELIQUARIES. BREAK THEM, THEN CUT HER DOWN.', note: 'BREAK THE RELIQUARIES', killNote: 'CUT DOWN THE CONSORT', won: 'THE AUDIENCE IS ENDED',
      mark: { kind: 'temptress' }, spots: [P(109, 42), P(60, 48)], stones: [P(64, 48), P(103, 42), P(115, 42)], ref: 'scenery/sf_relic', hp: 3, guard: [at('hellknight', 88, 48)],
      pool: ['imp', 'vampbat', 'imp'], points: [P(48, 48), P(66, 48), P(101, 42), P(116, 42)], max: 3, every: 150 };   // on the throne's dais or the floor, whichever is farther from where he came in
  },
  // The Crypt of the Lords: under the hall of audience, the lords before Velscour in their porphyry tombs; from the
  // guards' door the one long stair up to the hall's trap, and under its head the dais of the dead. Off its east end, the
  // reliquary behind its grate.
  spire_a1(r, K) {
    K.air(1, 2, 78, 22);
    K.up(33, 22, 21); lip(K, 50, 53, 1);   // the stair up the crypt to the hall's trap
    K.solid(55, 19, 66, 22).down(67, 19, 4);   // the dais of the dead under its head, its steps at the east end
    K.candles(23, 6, 24, 74);
    K.foe('crownhead', 28, 8).foe('crownhead', 36, 12);   // the dead kings' heads, over the tombs at the west end
    K.foe('hangman', 40, 23).foe('hangman', 48, 23);   // under the stair
    r.calm = [[1, 2, 18, 23], [44, 0, 66, 14], [56, 2, 78, 23]];   // the guards' door; under the hall's trap; the dais and the reliquary's door
  },
  // The Flying Buttress: out in the night on the buttress that carries the hall's vault to the spire's core, up its
  // back from the terrace at its root (the hall's trap) to its springing on the core wall, and back across to the trap
  // into the crown. Velscour below, the Keep under it.
  spire_a2(r, K) {
    night(r, { up: 60, moon: { fx: 0.66, y: 70 }, at: 0.3 }); K.air(1, 2, 38, 47);   // (over it the walk of the crown, out on its corbels: the stair goes up through it)
    K.down(5, 25, 23).solid(1, 25, 4, 26);   // up the buttress's back west to its springing on the core wall
    K.up(2, 24, 23); lip(K, 21, 24, 1);   // and back east up to the crown's trap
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
    night(r, { moon: { fx: 0.56, y: 60 }, at: 0.36 }); K.air(1, 0, 158, 22);
    K.up(19, 22, 3).solid(22, 20, 33, 22).down(34, 20, 3);   // the west bastion of the walk, over the chapel's gable
    K.up(80, 22, 4).solid(84, 19, 118, 22).down(119, 19, 4);   // the ring of the crown, its steps at either end
    K.plat(42, 48, 9);   // the high pinnacle's ledge
    for (const x of [38, 52]) r.rings.push({ x: x * TILE + 8, y: 6 * TILE });   // its hoops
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
    K.air(1, 2, 118, 22);
    over(r, { up: 30, at: 0.3 }); K.up(11, 22, 3).solid(14, 20, 34, 22).down(35, 20, 3);   // the chancel and its steps
    K.plat(62, 92, 15);   // the choir's gallery
    K.ent('chest', 76, 15, { item: 'arms', id: r.id });   // on the choir's gallery
    K.candles(23, 46, 66, 86); K.candles(20, 16, 32);
    K.foe('lectern', 24, 20);   // at the altar
    K.foe('chorister', 66, 8).foe('chorister', 76, 6);   // over the choir's gallery
    K.foe('inquisitor', 60, 23);   // in the nave
    r.calm = [[1, 2, 10, 23], [94, 2, 118, 23]];   // the antechamber's door; the crown's
  },
  // The calm before the lord. The Antechamber: where the court waited to be called up, the throne's dread door high on
  // the east wall at the head of the last stair, right over the landing at the chapel's door he comes in by. Down from
  // that landing to the waiting floor, up the steps of the waiting dais and the last stair from it to the deck before the
  // door (dropped through, back to the chapel's landing); the fonts at both heights on the west wall. Under its floor
  // the regalia well, under the grate in the floor: its own stair down to the well's floor, a coffer, and the cracked
  // floor over the processional stair's head. Nothing lives here.
  spire_9v(r, K) {
    K.air(1, 2, 38, 97);
    over(r, { up: 40, near: false }); K.solid(1, 48, 20, 49).solid(28, 48, 29, 49).solid(36, 48, 38, 49);   // the antechamber's floor, open over the well's stair and its grate
    K.down(5, 73, 25).solid(1, 73, 4, 74).up(2, 72, 25);   // the well's stair: from its floor up west to the landing, back east to the antechamber's floor
    K.plat(21, 27, 48).plat(27, 27, 48).plat(30, 35, 48);   // the deck over its head; the grate over the cracked floor
    K.solid(9, 44, 14, 47).down(15, 44, 4);   // the waiting dais, its steps from the floor
    K.solid(31, 30, 38, 31);   // the landing at the chapel's door, under the deck: the dread door stands over it
    K.up(10, 43, 21); deck(r, K, 1, 38, 23);   // the last stair, from the dais up to the deck before the dread door
    // head, the crimson brackets either side of the deck, the riven velvet over the chapel's door
    K.ent('chest', 37, 98, { item: 'gold', id: r.id });   // in the well, past its stair's foot
    K.candles(23, 8, 26); K.candles(44, 12);
    AFTER[r.id] = () => cracked(r, 30);
  },
};
// The small rooms the plan fills itself (the throne door, the fonts, the wayrings, the reliquary past the throne, the
// secrets): their own layout, the vault brought down over them.
const lowVault = (r, K, y) => { for (let x = 1; x < K.W - 1; x++) for (let j = 2; j <= y; j++) if (r.at(x, j) === T.AIR) r.set(x, j, T.SOLID); };

export function buildSpire(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); open(r, () => f(r, K)); if (AFTER[r.id]) AFTER[r.id](); return; }
  buildRoom(r); const K = kit(r);
  // Velscour's throne room: the plate keeps its throne bay and its arches there (src/plates.js), so only the masonry he
  // touches is the spire's (porphyry, velvet) and the arena's ledges are the gallery's boards. The fight is his own (src/bosses/spire.js).
  if (r.kind === 'boss') { K.skin('sp_velvet', 'sp_worn', 'sp_state', 2, 0.28).fog(INK).tone(0.7, PORPHYRY).platKind('spp_bridge').platKind('spp_audience'); return; }
  r.noPlate = true;
  if (r.kind === 'save' || r.kind === 'relic' || r.kind === 'warp') lowVault(r, K, 4);
  if (r.gate === 'high') over(r, { up: 90, at: 0.5 }); else if (r.kind === 'save' || r.kind === 'relic' || r.kind === 'secret') over(r, { up: 40, near: false });   // the lantern of the crown: glass on every side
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
