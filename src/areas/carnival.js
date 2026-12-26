// The Carnival of Ash, laid out whole by hand (the plan too: `layCarnival`) and painted whole at the bake (tools/art/phobos/carnival.mjs, tools/bake_rooms.mjs).
// A travelling fair that pitched outside the west wall of the city for three nights. On the last of them Velscour came down to it, had himself a go at the strongman's machine, and the bell did
// not ring. He asked for another go. Then he set the fair alight. Nobody has rung the closing bell since, there being nobody left who is paid to; so it is open.
// In by the ticket gate, off the burnt tenements of the Cinder Quarter. The Midway, that everything comes back to. West of it the great wheel, whose stage burnt first, so that it can be seen and
// not boarded; the roundabout; and the big top, where the tumbler's sash hangs on the highest board, and the way on is by the trapezes. With the sash, back east over the gaps of the scenic
// railway to the wheel's middle stage, up over the top of it, along the high wire above everything, and out of a cannon over the city wall. Under it all goes the ghost train, to the strongman's
// yard, the shooting gallery, the wagon of a woman who saw this coming, the waxworks and the masked ball. The way out, at the end by the wood, turns one way only.
// Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Whether every rope, horse, wheel and gun does what it should: node tools/check_fair.mjs.
import { shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';
import { phobosSky } from '../nightsky.js';

const open = (r, f) => { shellOf(r); r.noPlate = true; f(); cutLinks(r); };
const slab = (K, y, x0 = 1, x1 = K.W - 2) => K.solid(x0, y, x1, y + 1);
const well = (K, y, x0, x1) => K.air(x0, y, x1, y + 1).plat(x0, x1, y);
const flight = (K, x, y, n, d) => { for (let i = 0; i < n; i++) K.air(x + i * d, y - i, x + i * d, y - i); return d > 0 ? K.up(x, y, n) : K.down(x - n + 1, y - n + 1, n); };
const lip = (K, x0, x1) => K.plat(x0, x1, 2);
const gold = (r, K, x, y, n = '') => K.ent('chest', x, y, { item: 'gold', id: r.id + (n && ':' + n) });
const arms = (r, K, x, y, n = '') => K.ent('chest', x, y, { item: 'arms', id: r.id + (n && ':' + n) });
// a gate across a way (`drawbar` in src/minework.js; who may open it is the encounter book's): solid here, and nothing painted on it
const barred = (r, K, x, f, top) => { if (top < f - 6) K.solid(x - 1, top, x + 1, f - 6); K.solid(x, f - 5, x, f - 1); for (let y = f - 5; y < f; y++) r.bm[y * r.w + x] = 1; return K; };
// under the night: no roof, and the city burning over the wall behind it
const out = (r, K, f, moon = {}) => { r.outdoor = true; r.wsky = phobosSky({ moon: { fx: 0.3, y: 56, ...moon }, roofs: 200 }); K.air(1, 0, K.W - 2, f - 1); };

// The plan (src/phobos.js calls it once the city's districts stand). Map cells x -51..-35, y -6..-1, between the wood and the wall. Rooms are made in this order, so their names do not move.
export function layCarnival({ A, room, join }) {
  const road = room(-37, -3, 3, 1), mid = room(-41, -3, 4, 2), wheel = room(-44, -4, 3, 3), horses = room(-47, -2, 3, 1), top = room(-51, -3, 4, 2);                   // 1 2 3 4 5
  const drop = room(-47, -3, 3, 1), wire = room(-41, -5, 5, 2), over = room(-36, -6, 2, 3), ghost = room(-48, -1, 5, 1), yard = room(-43, -1, 3, 1);                  // 6 7 8 9 a
  const range = room(-40, -1, 2, 1), ball = room(-37, -2, 2, 1), wax = room(-37, -1, 2, 1), way = room(-49, -1, 1, 1);                                              // b c d e
  const save = room(-38, -1, 1, 1, 'save', { side: 'W' }), warp = room(-35, -2, 1, 1, 'warp', { side: 'W' });                                                       // f g
  const s1 = room(-42, -5, 1, 1, 'secret', { side: 'E', gate: 'high', prize: 'mana' }), s2 = room(-35, -1, 1, 1, 'secret', { side: 'W', gate: 'slide', prize: 'life' });   // h i
  mid.hub = true; Object.assign(A, { approach: top, warp, vest: road });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o), cinder = { id: 'cinder_2' }, wood = { id: 'woods_lookout' };
  J(road, -35, -3, cinder, -34, -3); J(road, -37, -3, mid, -38, -3); J(over, -35, -4, cinder, -34, -4); J(way, -49, -1, wood, -50, -1, { fa: 17, fb: 17, bare: true });
  J(mid, -41, -2, wheel, -42, -2); J(mid, -38, -2, ball, -37, -2); J(mid, -41, -2, yard, -41, -1, { hx: 22 }); J(mid, -38, -2, save, -38, -1, { hx: 8 });
  J(wheel, -44, -2, horses, -45, -2, { fa: 18, fb: 18 }); J(horses, -47, -2, top, -48, -2, { fa: 18, fb: 18 }); J(top, -48, -3, drop, -47, -3, { fa: 14, fb: 14 }); J(drop, -45, -3, wheel, -44, -3, { fa: 14, fb: 14 });
  J(wheel, -42, -4, wire, -41, -4); J(wire, -41, -5, s1, -42, -5); J(wire, -37, -5, over, -36, -5); J(wire, -39, -4, mid, -39, -3, { hx: 20, drop: true });
  J(top, -48, -2, ghost, -48, -1, { hx: 16 }); J(ghost, -48, -1, way, -49, -1); J(ghost, -44, -1, yard, -43, -1); J(yard, -41, -1, range, -40, -1); J(range, -39, -1, save, -38, -1);
  J(save, -38, -1, wax, -37, -1); J(ball, -36, -2, warp, -35, -2); J(ball, -36, -2, wax, -36, -1, { hx: 16 }); J(wax, -36, -1, s2, -35, -1);
}

// gaps no leap crosses, and a leap with a tumble in it does: [from, to, the row they are at] (the first and last columns with nothing under them)
export const TUMBLES = { carnival_3: [[12, 22, 39]], carnival_5: [[10, 19, 16], [107, 117, 15]], carnival_6: [[21, 30, 14], [37, 46, 13], [53, 62, 14], [70, 78, 14], [86, 94, 14]], carnival_7: [[110, 118, 25], [73, 75, 29]] };
const ROOM = {
  // The Road In: the queue rails, the ticket box, the duck pond. The first slack rope of the fair goes over the pond, for children, at a height that was argued about.
  carnival_1(r, K) {
    out(r, K, 23, { fx: 0.62 });
    K.plat(91, 98, 19).air(62, 23, 83, 23); K.plat(84, 88, 18).plat(56, 60, 18).plat(69, 75, 14); r.liquids.push({ kind: 'water', wade: true, x0: 62, x1: 83, y0: 23, y1: 23 });
    K.plat(28, 38, 19); K.ent('chest', 72, 14, { item: 'arms', id: r.id, far: 1 }); gold(r, K, 33, 19, 'b');
    K.candles(23, 106, 47, 14); K.ent('sign', 103, 23, { text: 'ONE NIGHT ONLY. THE NIGHT HAS NOT BEEN SAID TO BE OVER.' });
  },
  // The Midway: stalls down one side and stalls down the other, and over them the lines the flags were on. The last thing anybody won here was a goldfish, and it has done well.
  carnival_2(r, K) {
    out(r, K, 48, { fx: 0.5 });
    slab(K, 23, 128, 158); flight(K, 103, 47, 25, 1);
    K.plat(8, 18, 43).plat(34, 51, 43).plat(56, 59, 38).plat(64, 88, 42).plat(94, 101, 44).plat(68, 76, 31).plat(96, 109, 30).plat(20, 26, 31).plat(4, 11, 26);
    K.candles(48, 30, 60, 86, 114, 150); K.candles(23, 150); gold(r, K, 72, 42); arms(r, K, 7, 26); gold(r, K, 23, 31, 'b');
    K.ent('sign', 119, 48, { text: 'WHEEL AND BIG TOP, WEST. WAXWORKS AND WAGON, EAST. FIRE EXIT, EVERYWHERE.' });
  },
  // The Great Wheel: it has never stopped, which was the trouble. Its stage burnt first: from the ground nobody can get on it. From the middle stage they still can.
  carnival_3(r, K) {
    out(r, K, 73, { fx: 0.66 });
    K.solid(1, 68, 24, 74); flight(K, 29, 72, 5, -1);
    slab(K, 39, 1, 10); slab(K, 39, 23, 34); slab(K, 30, 88, 101); flight(K, 95, 29, 7, 1); slab(K, 23, 102, 118);
    flight(K, 20, 67, 10, -1); slab(K, 58, 5, 10); flight(K, 6, 57, 10, 1); slab(K, 48, 16, 20); flight(K, 19, 47, 9, -1);   // (up to the middle stage: but the boards between the stair and the wheel are gone)
    K.candles(73, 36, 100); K.candles(68, 5); K.candles(39, 5); K.candles(23, 112); gold(r, K, 96, 73); arms(r, K, 98, 30);
    K.ent('sign', 108, 73, { text: 'THE STAGE IS CLOSED FOR FIRE. BOARD AT THE MIDDLE. KEEP TO YOUR CAR, OR KEEP TO SOMEBODY ELSE\'S.' });
  },
  // The Roundabout: the floor of it burnt through on the first night, and the horses never noticed.
  carnival_4(r, K) {
    out(r, K, 18, { fx: 0.24 });
    K.air(44, 18, 76, 22); flight(K, 48, 22, 5, -1); flight(K, 72, 22, 5, 1); K.plat(57, 64, 18);   // (the board the organ stands on: from the ground no leap comes to it)
    K.candles(18, 12, 38, 82, 108); gold(r, K, 60, 18);
    K.ent('sign', 88, 18, { text: 'THREE TIMES ROUND FOR A PENNY. YOU WILL HAVE TO JUMP DOWN. SO DID EVERYBODY.' });
  },
  // The Big Top: the ring, the stands that still smell of oranges, and over them the boards and bars. The sash hangs where its owner left it: he went off the top board that night the usual way, and
  // has not landed anywhere that anyone has heard of.
  carnival_5(r, K) {
    K.air(1, 2, 158, 47);
    K.solid(150, 43, 158, 49); flight(K, 145, 47, 5, 1);
    flight(K, 46, 47, 18, -1); slab(K, 30, 1, 28); flight(K, 22, 29, 14, -1); slab(K, 16, 1, 8); slab(K, 16, 20, 34);
    slab(K, 14, 118, 158); K.plat(66, 74, 40).plat(90, 98, 40);
    K.candles(48, 60, 108, 131); K.candles(30, 6, 13); K.candles(16, 7, 31); K.candles(14, 128, 152);
    K.ent('relic', 4, 16, { abil: 'ph_tumble', id: r.id }); gold(r, K, 3, 30, 'a'); gold(r, K, 20, 48); arms(r, K, 142, 14);
    K.ent('sign', 26, 30, { text: 'NO NET. THE NET IS FOR PEOPLE WHO MEAN TO COME DOWN.' });
  },
  // The Long Drop: the scenic railway, less a good deal of the scenery and most of the railway.
  carnival_6(r, K) {
    out(r, K, 23, { fx: 0.4 });
    slab(K, 14, 1, 20); flight(K, 17, 22, 9, -1); well(K, 14, 10, 15);
    K.solid(31, 14, 36, 17).solid(47, 12, 52, 17).solid(63, 15, 69, 17).solid(79, 13, 81, 17); K.solid(95, 14, 118, 15); flight(K, 103, 22, 9, 1); well(K, 14, 105, 110);
    K.candles(14, 4, 100); K.candles(23, 44, 76); gold(r, K, 34, 14); arms(r, K, 80, 13);
    K.ent('sign', 7, 14, { text: 'KEEP YOUR HANDS INSIDE THE CAR. FIND THE CAR.' });
  },
  // The High Wire: over the roofs of everything. It was strung for one performer and a parasol. The parasol is still up there somewhere.
  carnival_7(r, K) {
    out(r, K, 48, { fx: 0.56, y: 48 });
    flight(K, 10, 47, 15, 1); K.plat(25, 36, 33).plat(58, 62, 31).plat(71, 77, 27).plat(88, 93, 31).plat(104, 109, 25).plat(143, 148, 24).plat(1, 22, 23).plat(119, 121, 25); slab(K, 23, 172, 198);
    K.candles(48, 6, 120, 190); K.candles(23, 178); gold(r, K, 91, 31); arms(r, K, 192, 48); gold(r, K, 60, 31, 'b');
    K.ent('sign', 30, 33, { text: 'IT GIVES, AND IT GIVES BACK. TAKE WHAT IT GIVES BACK.' });
  },
  // Over the Wall: the last act was to be fired over the wall into the city, and be back before the gates shut. He was not back. He sent a card.
  carnival_8(r, K) {
    r.outdoor = true; r.wsky = phobosSky({ moon: { fx: 0.7, y: 52 }, roofs: 200 }); K.air(1, 0, 78, 72);
    K.solid(1, 48, 38, 74); K.solid(39, 16, 47, 74);
    K.candles(48, 6, 34); K.candles(73, 54, 74); K.ent('chest', 43, 16, { item: 'arms', id: r.id, far: 1 }); gold(r, K, 51, 73, 'b');
    K.ent('sign', 12, 48, { text: 'THE FLYING ORLANDO. NIGHTLY, OVER THE WALL. SMALL CHILDREN MAY SIT ON THE CANNON. THEY MAY NOT LIGHT IT.' });
  },
  // The Ghost Train: twopence, and it is dark, and things come out at you; there was never any more to it than that, until lately.
  carnival_9(r, K) {
    K.air(1, 2, 198, 22);
    flight(K, 28, 12, 11, -1); lip(K, 16, 17); K.solid(29, 12, 50, 13); well(K, 12, 33, 38); flight(K, 29, 22, 11, 1);
    K.solid(66, 2, 72, 6).solid(100, 2, 108, 7).solid(128, 2, 133, 8).solid(160, 2, 170, 9);
    K.candles(23, 8, 56, 194); K.candles(12, 47); gold(r, K, 98, 23); arms(r, K, 178, 23);
    K.ent('sign', 31, 12, { text: 'KNEEL WHERE IT IS LOW. LEAP WHERE IT IS NOT THERE. SCREAM WHEN YOU LIKE.' });
  },
  // The Strongman's Yard: the machine he could not beat. Everybody has always known it was fixed. It was not fixed.
  carnival_a(r, K) {
    out(r, K, 23, { fx: 0.36 });
    K.plat(56, 62, 17); flight(K, 68, 22, 6, -1); K.plat(34, 43, 11);
    K.solid(78, 0, 80, 17); barred(r, K, 79, 23, 2); K.solid(81, 0, 118, 1); flight(K, 85, 22, 21, 1); lip(K, 106, 107); K.air(102, 0, 107, 1);
    K.candles(23, 10, 74, 112); K.ent('chest', 38, 11, { item: 'arms', id: r.id, far: 1 }); gold(r, K, 20, 23, 'b');
    K.ent('sign', 44, 23, { text: 'RING THE BELL AND THE GATE GOES UP. A CHILD OF SIX HAS DONE IT. THE LORD OF THE CASTLE HAS NOT.' });
  },
  // The Shooting Gallery: six shots a penny. The ducks have had time to think about it.
  carnival_b(r, K) { K.air(1, 3, 78, 22); K.plat(28, 34, 17).plat(45, 51, 17); K.candles(23, 6, 73); gold(r, K, 40, 23); },
  // The Masked Ball: a penny for the face, and dance till the band stops. The band has not stopped.
  carnival_c(r, K) {
    r.ball = true; K.air(1, 2, 78, 22); K.plat(18, 30, 15).plat(63, 77, 15); flight(K, 38, 22, 8, -1); well(K, 23, 56, 61);
    K.candles(23, 4, 48, 74); K.candles(15, 22); arms(r, K, 20, 15); gold(r, K, 74, 15);
    K.ent('sign', 13, 23, { text: 'GUESTS WITHOUT A FACE WILL BE FOUND ONE.' });
  },
  // The Waxworks: the famous dead, as like as life. Since the fire they are less like, and more lively.
  carnival_d(r, K) {
    K.air(1, 3, 78, 22); K.air(48, 2, 61, 2); flight(K, 39, 22, 21, 1); K.air(56, 0, 61, 2); lip(K, 60, 61);
    K.solid(10, 21, 14, 22).solid(24, 21, 28, 22); K.candles(23, 5, 34, 74); gold(r, K, 72, 23);
  },
  // The Way Out: it turns one way.
  carnival_e(r, K) {
    K.air(1, 4, 38, 22); K.solid(1, 17, 14, 22); flight(K, 20, 22, 6, -1); barred(r, K, 8, 17, 4); K.candles(23, 32); K.candles(17, 3);
    K.ent('sign', 27, 23, { text: 'THANK YOU FOR COMING. NOBODY HAS SAID THAT YOU MAY GO, BUT NOBODY IS LOOKING.' });
  },
  // Madame Oriel's wagon: she saw it coming, and nobody asked her, because it was a penny.
  carnival_f(r, K) {
    K.air(1, 3, 38, 22); flight(K, 30, 22, 21, -1); K.air(8, 0, 13, 2).air(8, 2, 22, 2); lip(K, 8, 9);
    K.ent('save', 33.5, 23, { id: r.id }); K.candles(23, 4, 37);
  },
};

export function buildCarnival(r, inside) {
  const f = ROOM[r.id], K = kit(r);
  if (f) return open(r, () => f(r, K));
  inside(r); r.noPlate = true;
}
