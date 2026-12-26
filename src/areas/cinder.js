// The Cinder Quarter of Phobos, laid out whole by hand (its plan too: `layCinder`) and painted whole at the bake
// (tools/art/phobos/cinder.mjs, tools/bake_rooms.mjs). Where the fire began, and where it has not gone out. In from the
// Barbican to the ash yard round the gutted chandlery; up through the burnt tenement to Stove Lane, one long shop floor
// of forge, casting pit and quench; up the Great Stack, four storeys of galleries round the furnace that never went cold;
// and out on its cap to the roofs. The Burnt Chandler keeps the top of the stack, behind the house where his candles are
// dipped; from his strongroom a stair climbs to the Bone Yards' gate. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
import { TILE } from '../rooms.js';
import { shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';
import { phobosSky } from '../nightsky.js';

const open = (r, f) => { shellOf(r); r.noPlate = true; f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
// (these four as in src/areas/barbican.js)
const slab = (K, y, x0 = 1, x1 = K.W - 2) => K.solid(x0, y, x1, y + 1);
const well = (K, y, x0, x1) => K.air(x0, y, x1, y + 1).plat(x0, x1, y);
const flight = (K, x, y, n, d) => { for (let i = 0; i < n; i++) K.air(x + i * d, y - i, x + i * d, y - i); return d > 0 ? K.up(x, y, n) : K.down(x - n + 1, y - n + 1, n); };
const lip = (K, x0, x1) => K.plat(x0, x1, 2);

// The plan (src/phobos.js calls it in place of growing the district). Already set down: the gate from the Barbican (1), the
// ash yard (2), the gate from the Chainmarket's roofs (4) with the stack's foot behind it (5), and the Bone Yards' gate (3).
// Map cells x -34..-24, y -10..-3. A room keeps the name it always had (MOVED in src/state.js: where the others went).
export function layCinder({ A, room, join, relink }) {
  const R = (as, x, y, w, h, kind, o) => room(x, y, w, h, kind, { as, ...o }), id = (n) => 'cinder_' + n, J = (a, ax, ay, b, bx, by, o) => join(id(a), ax, ay, id(b), bx, by, o);
  R('7', -31, -4, 3, 1); R('f', -29, -8, 2, 4); R('c', -27, -8, 1, 1); R('6', -28, -10, 4, 2);
  A.arena = R('h', -26, -8, 2, 1, 'boss'); A.relic = R('i', -24, -8, 1, 1, 'relic', { side: 'W', gives: A.gives }); A.approach = { id: id('c') };
  A.warp = R('j', -34, -5, 1, 1, 'warp', { side: 'S' }); R('k', -29, -9, 1, 1, 'warp', { side: 'E' }); R('l', -27, -5, 1, 1, 'save', { side: 'W' });
  R('m', -30, -7, 1, 1, 'secret', { side: 'E', gate: 'spirit', prize: 'life' }); R('n', -27, -6, 1, 1, 'secret', { side: 'W', gate: 'high', prize: 'mana' }); R('o', -24, -10, 1, 1, 'secret', { side: 'W', gate: 'slide', prize: 'arms' });
  // the yard, the garret over it, the lane off its upper walk
  J('2', -34, -4, 'j', -34, -5, { hx: 14 }); J('2', -32, -4, '7', -31, -4); J('7', -29, -4, '5', -28, -4);
  // the stack: up out of its foot, the stokers' hearth, the two holes in its lining, and its cap
  J('5', -28, -4, 'f', -28, -5, { hx: 24 }); J('f', -28, -5, 'l', -27, -5); J('f', -28, -6, 'n', -27, -6); J('m', -30, -7, 'f', -29, -7); J('f', -28, -8, 'c', -27, -8); J('f', -28, -8, '6', -28, -9, { hx: 10 });
  // the lord, what he kept, and the way up out of it; the roofs
  J('c', -27, -8, 'h', -26, -8); J('h', -25, -8, 'i', -24, -8); J('i', -24, -8, '3', -24, -9, { hx: 14 }); J('k', -29, -9, '6', -28, -9); J('6', -25, -9, '3', -24, -9); J('6', -25, -10, 'o', -24, -10);
}

const ROOM = {
  // The Ash Yard. In by the scorched gate, under the coal viaduct; ash to the ankle round the shell of the chandlery where
  // the fire began. West, the burnt tenement still has its stair: up it, and back east along the chandlery's own
  // tie-beams to the viaduct and Stove Lane. Off the tenement's top floor its garret, and the wayring in it.
  cinder_2(r, K) {
    r.outdoor = true; r.wsky = phobosSky({ moon: { fx: 0.7, y: 58 }, roofs: 190 }); K.air(1, 0, 118, 47).solid(8, 0, 13, 1).solid(20, 0, 25, 1);
    flight(K, 38, 47, 12, -1); K.solid(12, 36, 26, 37); flight(K, 14, 35, 13, 1); K.solid(27, 23, 44, 24); flight(K, 36, 22, 21, -1); lip(K, 14, 15); K.solid(1, 23, 11, 24).plat(12, 20, 23);   // (and what is left of its west room, where the wall came down on the side of the fair)
    K.plat(45, 51, 23).plat(57, 58, 23).plat(63, 68, 23).plat(72, 73, 23).plat(79, 85, 23).solid(86, 23, 118, 24).plat(91, 96, 19);   // (what is left up there: the stubs of the tie beams, the heads of the two piers, a hearthstone; and a tub of coal on the line)
    K.plat(63, 68, 44).plat(62, 69, 40);                                             // the cold hearth, left standing with its stack
    K.ent('sign', 108, 48, { text: 'THE CINDER QUARTER. STAND CLEAR OF THE ASH.' }).ent('brazier', 92, 48).ent('brazier', 48, 48).ent('candle', 24, 36).ent('candle', 41, 23).ent('candle', 104, 23);
    K.ent('chest', 65, 40, { item: 'gold', id: r.id }).ent('chest', 4, 48, { item: 'arms', id: r.id + ':cellar' });
    K.foe('burnt', 80, 48).foe('ashrisen', 56, 48).foe('pyrebrand', 72, 48).foe('burnt', 22, 48).foe('pitchlobber', 18, 36).foe('roofrunner', 65, 23).foe('pitchlobber', 96, 23);
  },
  // Stove Lane: three trades under one saw-tooth roof. The forge by the yard's door; the casting pit between its banks, the
  // slag pans hung over it on their chains; the quench house and its pipe walk. The first time across, the furnace is lit.
  cinder_7(r, K) {
    r.wsky = phobosSky({ moon: { fx: 0.24, y: 66 }, up: 40, roofs: 260 });   // (seen through its north lights)
    K.air(1, 2, 118, 22); flight(K, 44, 22, 3, 1); K.solid(47, 20, 53, 22).solid(74, 20, 80, 22); flight(K, 83, 22, 3, -1);
    K.air(54, 22, 73, 23).solid(72, 22, 72, 23).solid(64, 9, 64, 10); r.liquids.push({ kind: 'lava', look: 'melt', x0: 54, x1: 73, y0: 22, y1: 23 });   // the casting pit, white iron from bank to bank, a vent's brick head standing in it; the snout of the tap over it
    K.plat(8, 20, 19).plat(24, 32, 15).plat(57, 61, 18).plat(66, 70, 18).plat(86, 106, 17);
    K.candles(23, 22, 40, 106); K.candles(20, 50, 77);
    K.ent('chest', 28, 15, { item: 'gold', id: r.id }).ent('chest', 104, 17, { item: 'gold', id: r.id + ':pipes' });
    K.foe('burnt', 22, 23).foe('burnt', 34, 23).foe('emberadept', 66, 23).foe('pitchlobber', 78, 20).foe('knifeman', 96, 17).foe('burnt', 100, 23);
    r.scen = { type: 'vigil', title: 'THE POUR', text: 'THE FURNACE IS LIT. OUTLAST WHAT COMES TO THE POUR.', time: 1500, pool: ['burnt', 'pitchlobber', 'burnt'], points: [P(24, 23), P(38, 23), P(92, 23)], max: 3, every: 90 };
  },
  // The Stack's Foot: the drum of the Great Stack comes down through the ceiling and stands in the room. East, the gate off
  // the Chainmarket's roofs; the stokers' stair up round the drum.
  cinder_5(r, K) {
    K.air(1, 2, 38, 22); flight(K, 7, 22, 21, 1); lip(K, 28, 29);
    K.candles(23, 30); K.foe('roofrunner', 20, 23);
  },
  // The Great Stack: the furnace that did not go out when the quarter burned, and four storeys of galleries round it. The
  // tapping floor, two rings of gallery with a grating between them before the furnace's face, and the charging floor.
  cinder_f(r, K) {
    r.wsky = phobosSky({ moon: { fx: 0.76, y: 60 }, up: 60, near: false });
    K.air(1, 2, 78, 97);
    K.solid(1, 73, 29, 74).plat(30, 50, 73).solid(51, 73, 78, 74); well(K, 73, 65, 71); flight(K, 48, 97, 25, 1);
    K.solid(1, 48, 29, 49).plat(30, 50, 48).solid(51, 48, 78, 49); flight(K, 24, 72, 12, -1); K.solid(3, 61, 12, 62); well(K, 48, 10, 16); flight(K, 5, 60, 13, 1);
    slab(K, 23); K.air(35, 23, 45, 24).plat(35, 45, 23); flight(K, 55, 47, 12, 1); K.solid(67, 36, 76, 37); well(K, 23, 63, 69); flight(K, 74, 35, 13, -1);
    flight(K, 72, 22, 21, -1); lip(K, 50, 51); K.plat(6, 14, 94);
    K.candles(98, 17, 60); K.candles(73, 27, 54); K.candles(48, 4, 67); K.candles(23, 6, 28, 57); K.candles(36, 72);
    K.ent('chest', 10, 94, { item: 'arms', id: r.id }).ent('chest', 4, 61, { item: 'gold', id: r.id + ':landing' });
    K.foe('slagmane', 24, 98).foe('burnt', 60, 98).foe('burnt', 26, 73).foe('knifeman', 40, 73).foe('pitchlobber', 26, 48).foe('burnt', 58, 48).foe('emberadept', 22, 23);
  },
  // The Dipping House: where his candles are made, rack over rack of them, and every one of them lit.
  cinder_c(r, K) {
    K.air(1, 2, 38, 22); K.plat(4, 12, 17).plat(27, 35, 17).plat(15, 24, 13);
    K.candles(23, 12, 20, 28); K.candles(17, 6, 11, 28, 33); K.candles(13, 17, 22);
    K.foe('burnt', 21, 23);
    r.scen = { type: 'snuff', title: 'THE CHANDLER\'S CANDLES', text: 'A WARD BURNS ON THE LAST OF HIS CANDLES. PUT OUT EVERY ONE.', pool: ['burnt', 'snatcher'], points: [P(18, 23), P(30, 23), P(20, 13)], max: 3, every: 110 };
  },
  // What the Chandler kept: his mark's own strongroom, the Pennyless's grille across it (it opens to the mark he takes up
  // here), and behind the grille the stair up to the Bone Yards' gate.
  cinder_i(r, K) {
    K.air(1, 2, 38, 22).solid(1, 2, 13, 8); flight(K, 36, 22, 21, -1); for (let x = 14; x < 24; x++) K.solid(x, Math.max(3, x - 13), x, 17); K.air(14, 2, 15, 2); lip(K, 14, 15);   // (the stair comes down through the wall itself, to the grille's head: nobody drops off it on the strongroom's side)
    for (const e of r.ents) if (e.type === 'relic') e.x = 9 * TILE + 8; else if (e.type === 'candle') e.x = (e.x < 320 ? 4 : 14) * TILE + 8;
    r.bars.push({ kind: 'phobos', look: 'gCellar', needs: 'ph_pennyless', text: 'THE PENNYLESS MARK IS CHALKED ON THE GRILLE. THEY OPEN IT TO A FRIEND.', head: 1, x0: 21, y0: 18, x1: 21, y1: 22 }); for (let y = 18; y <= 22; y++) r.bm[y * r.w + 21] = 1;
  },
  // The Slag Ridge: the quarter's roofs and yards from its cap. The low road runs between the bottle kilns and through the
  // arches of the tip rail; the high road climbs a kiln's charging deck to the rail itself, and comes down by the gate.
  // The Pennyless hold it: the first time he walks it they come out of every shed.
  cinder_6(r, K) {
    r.outdoor = true; r.wsky = phobosSky({ moon: { fx: 0.4, y: 64 }, up: 60 }); K.air(1, 0, 158, 47);
    flight(K, 30, 47, 12, 1); K.solid(42, 36, 58, 37); flight(K, 51, 35, 8, 1); K.solid(59, 28, 108, 29); flight(K, 104, 27, 5, 1); K.solid(109, 23, 158, 24); well(K, 23, 131, 137); flight(K, 114, 47, 25, 1);
    K.air(70, 28, 74, 29).air(82, 28, 84, 28).air(88, 28, 90, 28).solid(85, 26, 87, 27).air(96, 28, 99, 29); for (const x of [82, 88]) r.liquids.push({ kind: 'lava', look: 'melt', x0: x, x1: x + 2, y0: 28, y1: 28 });   // the rail: gone where an arch has come down; slag still running on it round a tub that went over; the way the skip comes up
    K.solid(70, 47, 75, 47).solid(71, 46, 74, 46).solid(72, 45, 73, 45); K.plat(76, 81, 24).plat(91, 95, 24).plat(69, 79, 17).plat(83, 93, 17);   // what came down; the wagons; the sweeps' galleries round the two stacks
    K.ent('sign', 6, 48, { text: 'THE SLAG RIDGE' }).ent('brazier', 28, 48).ent('brazier', 100, 48).ent('candle', 43, 36).ent('candle', 122, 23).ent('candle', 146, 48);
    K.ent('chest', 77, 24, { item: 'gold', id: r.id }).ent('sign', 88, 28, { text: 'THE CHANDLER\'S ROOF IS UNDER THIS RAIL. HE HEARS WHO WALKS IT.' });
    K.foe('burnt', 44, 48).foe('burnt', 90, 48).foe('pitchlobber', 48, 36).foe('emberadept', 94, 28).foe('roofrunner', 68, 28).foe('snatcher', 126, 23).foe('burnt', 134, 48);
    r.scen = { type: 'ambush', title: 'THE PENNYLESS', text: 'EVERY SHED DOOR IS BARRED BEHIND THEM. CUT DOWN THE PENNYLESS.', waves: [[at('burnt', 60, 48), at('burnt', 104, 48)], [at('pitchlobber', 78, 28), at('snatcher', 66, 48), at('pitchlobber', 100, 28)], [at('emberadept', 92, 48, { elite: true }), at('burnt', 70, 48), at('roofrunner', 112, 48)]] };
  },
  // The Cold Lane: where the ash runs out. A font by the wall, the Bone Yards' gate at the end of it, and the hatch down to
  // what the Chandler kept.
  cinder_3(r, K) {
    r.outdoor = true; r.wsky = phobosSky({ moon: { fx: 0.3, y: 62 }, up: 60 }); K.air(1, 0, 38, 22);
    K.ent('save', 8, 23, { id: r.id }).ent('candle', 4, 23).ent('candle', 32, 23);
  },
  // The Garret: the tenement's top floor, its roof gone but the rafters, and the ring on its boards, clear of the cold hearth.
  cinder_j(r, K) {
    r.outdoor = true; r.wsky = phobosSky({ moon: { fx: 0.62, y: 60 }, up: 90 }); K.air(1, 0, 38, 22);
    K.ent('warp', 22, 23, { id: r.id }).ent('candle', 34, 23);
  },
};
const lowVault = (r, K, y) => { const N = r.links.filter((l) => l.dir === 'N').map((l) => l.hx); for (let x = 1; x < K.W - 1; x++) if (!N.some((h) => x >= h && x <= h + 5)) K.solid(x, 2, x, y); };

// (The Burnt Chandler's own shop is laid by him, src/bosses/cinder.js, and painted from that: tools/art/phobos/chandlery.mjs.)
export function buildCinder(r, inside) {
  const f = ROOM[r.id];
  if (f && r.kind !== 'relic') { const K = kit(r); return open(r, () => f(r, K)); }
  inside(r); r.noPlate = true; if (r.kind === 'boss') { r.panes = [[518, 84, 762, 330]]; return; } const K = kit(r);   // (panes: his window and what stands under it, where nothing sticks: wallStain, src/fx.js)
  if (r.id === 'cinder_4') r.wsky = phobosSky({ moon: { fx: 0.6, y: 90 }, up: 60, near: false });   // (through the loft's lights)
  if (f) return f(r, K); if (r.kind !== 'warp') lowVault(r, K, r.kind === 'secret' && r.gate !== 'high' ? 6 : r.kind === 'vest' ? 7 : 4);
}
