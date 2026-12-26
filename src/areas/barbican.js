// The Barbican of Phobos, laid out whole by hand (its plan too: `layBarbican`) and painted whole at the bake
// (tools/art/phobos/barbican.mjs, tools/bake_rooms.mjs). The yard inside the city gate, open to the burning sky; over its
// far end the gate tower, one room four storeys high with the gate's own machine through every floor; a wall-walk along
// the top to the Capstan Bull; under the yard the flooded cistern, and stairs from it both ways to the Rookeries postern.
// One ring: yard, tower, font, toll house; yard, cistern, postern, sump stair, tower. Every way up is a stair he walks from
// one room into the next. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. `inside` is the city's indoor builder.
import { TILE, T } from '../rooms.js';
import { shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';
import { phobosSky } from '../nightsky.js';

const open = (r, f) => { shellOf(r); r.noPlate = true; f(); cutLinks(r); for (const l of r.links) if (l.bare) { const d = r.doors.find((q) => q.to === l.to); if (d) d.bare = true; } };   // the gate passage runs into the yard with no leaf in it
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
// a floor two tiles thick, and the well in it a stair comes up through: an iron grating over the flight, walked across
const slab = (K, y, x0 = 1, x1 = K.W - 2) => K.solid(x0, y, x1, y + 1);
const well = (K, y, x0, x1) => K.air(x0, y, x1, y + 1).plat(x0, x1, y);
// a flight that climbs from its foot (x, y: the first step's tile) n steps toward d; what is in its way is cut for it
const flight = (K, x, y, n, d) => { for (let i = 0; i < n; i++) K.air(x + i * d, y - i, x + i * d, y - i); return d > 0 ? K.up(x, y, n) : K.down(x - n + 1, y - n + 1, n); };
// the last of a flight that goes on up through the vault: the lip over its head (src/stairs.js throughHatches runs it on)
const lip = (K, x0, x1) => K.plat(x0, x1, 2);

// The plan (src/phobos.js calls it in place of growing the district). Already set down: the yard (barbican_1) and the three
// rooms the ways out of the district start from: the toll house (2, east to the Chainmarket), the wall-walk (3, up to the
// Cinder Quarter) and the Rookeries postern (4, down to the Rookeries). Map cells x -33..-28, y -2..4. A room keeps the
// name it always had, so what a journey remembers of it still holds (MOVED in src/state.js: where the rooms that are gone went).
export function layBarbican({ A, room, join, relink }) {
  const R = (as, x, y, w, h, kind, o) => room(x, y, w, h, kind, { as, ...o }), id = (n) => 'barbican_' + n, J = (a, ax, ay, b, bx, by, o) => join(id(a), ax, ay, id(b), bx, by, o);
  R('5', -29, -2, 1, 4); R('9', -31, 4, 1, 1); R('a', -31, 2, 2, 2); R('b', -29, 2, 1, 2);
  A.arena = R('c', -32, -2, 2, 1, 'boss'); A.relic = R('d', -33, -2, 1, 1, 'relic', { side: 'E', gives: A.gives }); A.approach = { id: id('3') };
  A.warp = R('e', -30, -1, 1, 1, 'warp', { side: 'E' }); R('f', -28, 0, 1, 1, 'save', { side: 'W' }); R('g', -29, 4, 1, 1, 'warp', { side: 'W' });
  R('h', -32, 2, 1, 1, 'secret', { side: 'E', gate: 'grate', prize: 'life' }); R('i', -32, 3, 1, 1, 'secret', { side: 'E', gate: 'gaol', prize: 'mana' });
  // the ground: yard, gate passage, toll house; over it the battlement, the murder room, the keepers' font
  J('1', -30, 1, '5', -29, 1); J('5', -29, 1, '2', -28, 1); J('1', -30, 0, '5', -29, 0, { apartA: true }); J('5', -29, 0, 'f', -28, 0); J('f', -28, 0, '2', -28, 1, { hx: 22 });
  // up the tower: the turret with its wayring, the wall-walk, the Bull and what he keeps
  J('e', -30, -1, '5', -29, -1); J('3', -30, -2, '5', -29, -2); J('c', -31, -2, '3', -30, -2); J('d', -33, -2, 'c', -32, -2);
  relink('barbican_3', 'cinder_1', { hx: 22 });
  J('3', -30, -2, 'e', -30, -1, { hx: 30, drop: true }); J('e', -30, -1, '1', -30, 0, { hx: 24, drop: true, apartB: true });   // the short way back: two drops, from the Bull's door to the yard
  // under the yard: the cistern, the postern passage, the Rookeries postern, the wayring, and the sump stair up into the tower
  J('1', -31, 1, 'a', -31, 2, { hx: 24 }); J('h', -32, 2, 'a', -31, 2); J('i', -32, 3, 'a', -31, 3); J('a', -31, 3, '9', -31, 4, { hx: 22 });
  J('9', -31, 4, '4', -30, 4, { fb: 21 }); J('4', -30, 4, 'g', -29, 4, { fa: 21 }); J('b', -29, 3, 'g', -29, 4, { hx: 14 }); J('a', -30, 3, 'b', -29, 3); J('5', -29, 1, 'b', -29, 2, { hx: 10 });
}
const ROOM = {
  // Barbican Yard. In under the outer gatehouse, and out from under it into the open: the toll wagon at its booth, the
  // guard's arcade with a walk on its roof, a timber stair off that up the wall to the hoarding and the battlement of the
  // inner gatehouse, the cistern's stair going down in the paving, and the way on through the inner gate. The first time
  // across, the ward turns out.
  barbican_1(r, K) {
    r.outdoor = true; r.wsky = phobosSky({ moon: { fx: 0.66, y: 54 } }); K.air(1, 0, 158, 47).solid(1, 0, 11, 36);
    K.plat(17, 24, 44).plat(28, 35, 41);                                             // the wagon's load, the booth's roof
    K.up(43, 47, 7).solid(50, 41, 84, 42).down(85, 41, 7);                           // the arcade and its two stairs
    flight(K, 64, 40, 9, 1); K.plat(73, 91, 32); flight(K, 89, 31, 9, 1); K.plat(68, 96, 23).plat(98, 127, 23);   // up the wall: the gallery, the hoarding
    K.solid(128, 23, 158, 34).solid(138, 0, 158, 5).air(144, 0, 149, 5);             // the inner gatehouse over its passage; the turret's foot hung over its battlement
    K.ent('sign', 14, 48, { text: 'BARBICAN YARD' }).ent('brazier', 40, 48).ent('brazier', 98, 48).ent('brazier', 69, 23).ent('candle', 131, 48).ent('candle', 153, 48);
    K.ent('chest', 71, 23, { item: 'gold', id: r.id + ':walk' }).ent('chest', 155, 23, { item: 'arms', id: r.id + ':tower' });
    K.foe('redspear', 39, 48).foe('wallarcher', 80, 41).foe('wallarcher', 84, 32).foe('redsword', 118, 48);
    r.scen = { type: 'ambush', title: 'THE WARD TURNS OUT', text: 'THE GATES ARE BARRED. CUT DOWN THE GATE WARD.', waves: [[at('redspear', 40, 48), at('redspear', 118, 48)], [at('redsword', 30, 48), at('redspear', 102, 48), at('redsword', 124, 48)], [at('sergeant', 100, 48, { elite: true }), at('redspear', 36, 48)]] };
  },
  // The Toll House: where the Chainmarket's carts paid. The counter under the ledger loft, the stair to the loft, and off
  // the loft the stair on up to the keepers' font.
  barbican_2(r, K) {
    K.air(1, 2, 38, 22); flight(K, 9, 22, 10, 1); K.plat(19, 38, 13); flight(K, 35, 12, 11, -1); lip(K, 22, 24);
    K.candles(23, 5, 33); K.candles(13, 21);
    K.ent('chest', 37, 13, { item: 'gold', id: r.id });
    K.foe('knifeman', 27, 23).foe('redsword', 24, 13);
    r.scen = { type: 'vigil', title: 'THE TOLL', text: 'THE DOORS ARE BARRED. OUTLAST THE TOLL-KEEPERS.', time: 1500, pool: ['knifeman', 'redspear'], points: [P(6, 23), P(34, 23), P(30, 13)], max: 3, every: 90 };
  },
  // The Wall-Walk: open to the night on the city's wall, the stair up to the Cinder Ward's gate across the length of it,
  // the trap of the corner turret by the tower door: down, never up. A font, and the Capstan Bull through its west door.
  barbican_3(r, K) {
    r.outdoor = true; r.wsky = phobosSky({ moon: { fx: 0.4, y: 74 }, up: 420 }); K.air(1, 0, 38, 22).solid(1, 0, 38, 1); flight(K, 6, 22, 21, 1); lip(K, 27, 28);
    K.ent('save', 28, 23, { id: r.id }).ent('brazier', 4, 23);
  },
  // The Rookeries Postern: the sally port's trap in a sunk floor between two kerbs, the winch stage over it on its chains.
  // The first shield-bearer, alone.
  barbican_4(r, K) {
    K.air(1, 2, 38, 22).solid(1, 21, 9, 22).solid(33, 21, 38, 22); flight(K, 11, 22, 2, -1); flight(K, 31, 22, 2, 1);
    K.candles(21, 4, 35);
    K.ent('sign', 7, 21, { text: 'THE ROOKERIES POSTERN. SEALED BY ORDER OF THE WARD UNTIL THE WINCH IS MANNED.' });
    K.foe('redshield', 27, 23);
  },
  // The Gate Tower, whole: four storeys and the gate's own machine through all of them. The passage under the raised grid,
  // a stair up its wall by the guards' gallery to the murder room; one long flight from there over the pouring floor to
  // the guardroom and its beds; and up past the beds to the winch loft, where the drum that raises the grid stands under
  // the rafters. Doors at every storey: the battlement and the font, the turret, the wall-walk.
  barbican_5(r, K) {
    K.air(1, 2, 38, 97); slab(K, 73); slab(K, 48); slab(K, 23);
    // the passage to the murder room: up to the guards' gallery against the west wall, and back over it
    well(K, 73, 18, 24); K.solid(9, 85, 18, 86); flight(K, 31, 97, 13, -1); flight(K, 14, 84, 12, 1);
    well(K, 73, 29, 33);                                                             // the pouring floor: a grating over the passage
    // the murder room to the guardroom: one flight, wall to wall
    well(K, 48, 26, 32); flight(K, 9, 72, 25, 1);
    // the guardroom to the loft: up to the sleepers' gallery, and back over the door
    well(K, 23, 14, 20); K.plat(21, 38, 36); flight(K, 9, 47, 12, 1); flight(K, 25, 35, 13, -1);
    for (const y of [23, 48, 73]) K.air(5, y, 7, y + 1).plat(5, 7, y);               // and the shaft of the tower's own hoist, a deck of boards over it at every storey
    K.candles(98, 15, 36); K.candles(85, 10); K.candles(73, 9, 36); K.candles(48, 24); K.candles(36, 36); K.candles(23, 9, 36);
    K.ent('chest', 34, 36, { item: 'gold', id: 'barbican_8' });
    K.foe('vesperguard', 22, 98).foe('redhalberd', 10, 85).foe('redbow', 27, 73).foe('watchman', 21, 48).foe('redbow', 28, 36).foe('redspear', 32, 23).foe('redsword', 18, 23);
  },
  // The Postern Passage: the foot of the cistern's south stair, its length over the smugglers' stores. A knife-thrower.
  barbican_9(r, K) {
    K.air(1, 2, 38, 22); flight(K, 3, 22, 21, 1); lip(K, 24, 27);
    K.candles(23, 20, 35);
    K.foe('knifeman', 30, 23).foe('snatcher', 16, 23);
  },
  // The Cistern: the garrison's water under the yard, two storeys of columns standing in it. In by the well stair onto the
  // drawers' gallery; the great stair from there out over the water, a broken pier off its landing; under the gallery the
  // dry end, where the south stair goes on down.
  barbican_a(r, K) {
    K.air(1, 2, 78, 47); flight(K, 7, 22, 21, 1); lip(K, 28, 29); K.solid(1, 23, 34, 24);
    K.down(35, 23, 12).solid(47, 35, 54, 36).down(55, 35, 13).solid(59, 31, 62, 32);
    K.air(33, 48, 66, 48).down(32, 48, 1).up(67, 48, 1); r.liquids.push({ kind: 'water', x0: 33, x1: 66, y0: 48, y1: 48, wade: true, look: 'woods' });
    K.candles(48, 4, 74); K.candles(23, 32); K.candles(35, 50);
    K.ent('chest', 60, 31, { item: 'gold', id: r.id });
    K.foe('redsword', 28, 48).foe('snatcher', 68, 48).foe('redspear', 22, 23);
  },
  // The Sump Stair: down from the gate passage beside the tower's own footing to the drains, two turns of it round the
  // counterweights' pit. West at its foot the cistern; on down, the wayring.
  barbican_b(r, K) {
    K.air(1, 2, 38, 47); flight(K, 32, 22, 21, -1); lip(K, 10, 11); K.solid(30, 23, 38, 24);
    flight(K, 30, 47, 12, -1); K.solid(5, 36, 18, 37); flight(K, 17, 35, 13, 1);
    K.candles(23, 36); K.candles(36, 7); K.candles(48, 34);
    K.foe('snatcher', 12, 36).foe('knifeman', 34, 48);
    r.scen = { type: 'snuff', title: 'THE WATCH LIGHTS', text: 'A WARD BURNS ON THE WATCH LIGHTS. PUT OUT EVERY ONE.', pool: ['redspear', 'snatcher'], points: [P(10, 36), P(20, 48), P(34, 23)], max: 3, every: 110 };
  },
  // The Corner Turret: the wayring under its vault. By the tower door the stair is gone: a trap from the wall-walk over it,
  // a trap to the battlement under it. West, past the pier, what the ward walled up: a gap only the Low Road goes through.
  barbican_e(r, K) {
    K.air(1, 2, 38, 22).solid(1, 2, 8, 12).solid(9, 2, 11, 20);
    K.candles(23, 14, 37);
    K.ent('warp', 18, 23, { id: r.id }).ent('chest', 4, 23, { item: 'arms', id: 'barbican_j', far: true });
  },
  // The Keepers' Font: the gate keepers' own chapel, between the murder room and the toll house.
  barbican_f(r, K) {
    K.air(1, 2, 38, 22).solid(1, 2, 38, 6);
    K.candles(23, 11, 16);
    K.ent('save', 6.94, 23, { id: r.id });   // (in the middle of its niche: x 119)
  },
  // The Postern Wayring: the smugglers' end of the drains, the ring at the foot of the sump stair.
  barbican_g(r, K) {
    K.air(1, 2, 38, 22); flight(K, 36, 22, 21, -1); lip(K, 14, 15);
    K.candles(23, 3, 23);
    K.ent('warp', 18, 23, { id: r.id });   // (on bare brick, clear of the drain's barred mouth)
  },
};
const lowVault = (r, K, y) => { const open = r.links.filter((l) => l.dir === 'N').map((l) => l.hx); for (let x = 1; x < K.W - 1; x++) if (!open.some((h) => x >= h && x <= h + 5)) K.solid(x, 2, x, y); };
// the winch-house, back to front: each piece's middle and foot in room px (node tools/art/barbican/arena.mjs prints them)
const MID = { layer: 'mid' }, WINCH = [
  ['wall', 640, 368], ['gate', 412, 368], ['weight_w', 292, 170], ['weight_e', 577, 210],
  ['house_banner', 203, 220], ['war_banner', 1061, 197], ['yoke', 62, 232],
  ['bar_rack', 574, 368], ['capstan', 872, 368], ['haul_chain', 679, 180], ['lantern', 955, 368], ['pricket', 80, 368], ['pricket', 1200, 368],
  ['soffit', 640, 32, MID], ['end_w', 8, 304, MID], ['end_e', 1272, 304, MID], ['floor', 640, 400, MID]];
// its candles stand two and two on the prickets: the wick's height, and the light each iron's pair throws while one burns
const WICK = 43, POOL = { w: { back: ['arena/pool_w_back', 36, 276], tiles: ['arena/pool_w_tiles', 48, 368] }, e: { back: ['arena/pool_e_back', 1156, 276], tiles: ['arena/pool_e_tiles', 1168, 368] } };
// the Capstan Bull's room, the winch-house of the city gate: its own wall and paving, painted whole (tools/art/barbican/
// arena.mjs, in room px; x and foot below are where each was cut out), and the engine he turned standing in its arch
function winchHouse(r, K) {
  r.ownArch = true; K.skin('bb_ashlar_flemish', 'bb_carriageway_setts', 'bb_portcullis_roof_slots', 2, 0.26).fog('#0b0c12').tone(0.72, ['#8a8c98', '#5c5e6c', '#3a3c4a', '#22242e', '#14151c'], true).platKind('bbp_gallery_board');
  for (const [k, x, foot, o] of WINCH) K.prop('arena/' + k, x / TILE, foot / TILE, o);
  for (const [s, x, dx] of [['w', 0, 20], ['e', 79, 1260]]) if (r.doors.some((d) => Math.floor(d.x / TILE) === x)) K.prop(`arena/door_${s}`, dx / TILE, 23, MID); else K.prop(`arena/end_${s}_foot`, x + 0.5, 23, MID);   // (the practice arena has no doors)
  for (const e of r.ents) if (e.type === 'candle') { const s = e.x < K.W * 8 ? 'w' : 'e'; e.fy = WICK; e.pool = { kit: POOL[s] }; }
}

export function buildBarbican(r, inside) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, () => f(r, K)); }
  inside(r); r.noPlate = true;   // the Bull lays its own galleries when it wakes (src/bosses/barbican.js)
  if (r.kind === 'boss') return winchHouse(r, kit(r));
  if (r.kind === 'relic' || r.kind === 'secret') { lowVault(r, kit(r), r.kind === 'relic' ? 7 : r.id === 'barbican_h' ? 6 : 8); if (r.kind === 'secret') kit(r).candles(23, 4); if (r.id === 'barbican_h') kit(r).solid(28, 18, 31, 18); }
}
