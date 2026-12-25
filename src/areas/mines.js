// The Whispering Mines, laid out whole by hand (the plan too: `layMines`) and painted whole at the bake (tools/art/phobos/mines.mjs, tools/bake_rooms.mjs).
// Velscour wanted a gallery of mirrors, and there was not so much silver in the world; so he had it dug for, under the wood, by whoever was about. What they
// were afraid of was not him but the roof: the pit-props whisper before it comes in, and a miner who hears them walks away without running. Nobody has come up to
// say that the gallery was finished. It is dark, and what lives in the dark goes by light (src/davy.js): his lamp shows him the way, and shows them him.
// In by the pit-head at the end of the wood. The Pit Eye and its lamp-rack, and the Great Shaft with its cage, that every level comes back to. West of it, the
// Incline and the first tub; Bord and Pillar, where the roofs are bad; the Stope, that the silver came out of, and the Dark Level home again under it. Lower, the
// man-engine that goes yet, the old men's own burrows, and the smith who shod the first pair of irons; up the man-engine, where he left them; and home by boards that only irons go through. East,
// a tub with no brake worth the name runs out under the city wall, to the Rookeries.
// Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Whether every tub, step and roof does what it should: node tools/check_mines.mjs.
import { shellOf, cutLinks } from '../castle.js';
import { kit, crossWall } from '../areakit.js';

const open = (r, f) => { shellOf(r); r.noPlate = true; f(); cutLinks(r); };
const slab = (K, y, x0 = 1, x1 = K.W - 2) => K.solid(x0, y, x1, y + 1);
const well = (K, y, x0, x1) => K.air(x0, y, x1, y + 1).plat(x0, x1, y);
const flight = (K, x, y, n, d) => { for (let i = 0; i < n; i++) K.air(x + i * d, y - i, x + i * d, y - i); return d > 0 ? K.up(x, y, n) : K.down(x - n + 1, y - n + 1, n); };
const lip = (K, x0, x1) => K.plat(x0, x1, 2);
const gold = (r, K, x, y, n = '') => K.ent('chest', x, y, { item: 'gold', id: r.id + (n && ':' + n) });
const arms = (r, K, x, y, n = '') => K.ent('chest', x, y, { item: 'arms', id: r.id + (n && ':' + n) });
// a door of planks let down across a way, with its bar on one side (`drawbar` in src/minework.js; who may draw it is the encounter book's): solid here, and no masonry laid on it
const barred = (r, K, x, f, top) => { if (top < f - 6) K.solid(x - 1, top, x + 1, f - 6); K.solid(x, f - 5, x, f - 1); for (let y = f - 5; y < f; y++) r.bm[y * r.w + x] = 1; return K; };
// a way cut through the rock: [from, to, the row its roof is at] end to end, over the floor at row f
const dig = (K, f, L) => { for (const [x0, x1, y] of L) K.air(x0, y, x1, f - 1); };
// down here they go by light: his lamp, or one he has struck alight on the wall
const dark = (r) => { r.dark = true; r.drawn = 1; };

// The plan (src/phobos.js calls it once the city's districts stand). Map cells x -51..-34, y 1..6, under the wood. Rooms are made in this order, so their names do not move.
export function layMines({ A, room, join }) {
  const eye = room(-40, 1, 2, 1), shaft = room(-41, 1, 1, 5), incline = room(-45, 1, 4, 2), bord = room(-48, 2, 3, 2), stope = room(-51, 2, 3, 3);                   // 1 2 3 4 5
  const level = room(-45, 3, 4, 1), pump = room(-48, 4, 3, 2), away = room(-40, 4, 5, 2), old = room(-51, 5, 2, 1), smith = room(-49, 5, 1, 1);                    // 6 7 8 9 a
  const rotten = room(-45, 5, 4, 1), powder = room(-40, 2, 3, 1), drift = room(-35, 5, 1, 1);                                                                   // b c d
  const save = room(-38, 1, 1, 1, 'save', { side: 'W' }), warp = room(-40, 3, 1, 1, 'warp', { side: 'W' });                                                       // e f
  const s1 = room(-37, 2, 1, 1, 'secret', { side: 'W', gate: 'slide', prize: 'life' }), s2 = room(-43, 4, 1, 1, 'secret', { gate: 'high', prize: 'mana' });       // g h
  eye.hub = true; Object.assign(A, { approach: stope, warp, vest: eye });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o), head = { id: 'woods_end' }, rook = { id: 'rookeries_2' };
  J(head, -40, 0, eye, -40, 1, { hx: 6, fa: 20 }); J(drift, -35, 5, rook, -34, 5);
  J(eye, -40, 1, shaft, -41, 1); J(eye, -39, 1, save, -38, 1);
  J(shaft, -41, 1, incline, -42, 1); J(shaft, -41, 2, incline, -42, 2); J(shaft, -41, 2, powder, -40, 2); J(shaft, -41, 3, level, -42, 3); J(shaft, -41, 3, warp, -40, 3);
  J(shaft, -41, 4, away, -40, 4); J(shaft, -41, 5, away, -40, 5); J(shaft, -41, 5, rotten, -42, 5);
  J(incline, -45, 2, bord, -46, 2); J(bord, -48, 2, stope, -49, 2); J(bord, -48, 3, stope, -49, 3); J(bord, -46, 3, level, -45, 3);
  J(stope, -49, 4, pump, -48, 4); J(stope, -51, 4, old, -51, 5, { hx: 17 }); J(old, -50, 5, smith, -49, 5); J(smith, -49, 5, pump, -48, 5); J(pump, -46, 5, rotten, -45, 5);
  J(powder, -38, 2, s1, -37, 2); J(level, -43, 3, s2, -43, 4, { hx: 20 }); J(away, -36, 5, drift, -35, 5);
}

const ROOM = {
  // The Pit Eye: the foot of the ladder-way down from the wood, and the last daylight anybody signed for. The lamps hang where they were hung.
  mines_1(r, K) {
    dig(K, 23, [[1, 4, 13], [5, 32, 2], [33, 40, 9], [41, 60, 6], [61, 68, 11], [69, 78, 14]]);
    flight(K, 28, 22, 21, -1); lip(K, 6, 7);
    K.candles(23, 33, 54, 72); gold(r, K, 75, 23);
    K.ent('sign', 49, 23, { text: 'DAYS WITHOUT A FALL: 0. WE KEEP THE BOARD FOR WHEN IT IS NEEDED.' });
  },
  // The Great Shaft: five landings and a cage. The stair goes round behind it, for those who had seen the rope.
  mines_2(r, K) {
    K.air(1, 2, 38, 122);
    for (const f of [23, 48, 73, 98]) { slab(K, f); K.air(14, f, 18, f + 1); well(K, f, 23, 29); }
    for (const f of [48, 73, 98, 123]) { flight(K, 24, f - 1, 12, 1); K.plat(36, 38, f - 12); flight(K, 35, f - 13, 13, -1); }
    K.candles(23, 4, 21); K.candles(48, 5, 33); K.candles(73, 21, 34); K.candles(98, 5, 33); K.candles(123, 8, 21);
    gold(r, K, 9, 123);
  },
  // The Incline: a hill inside a hill. The tubs went down it full of ore and came up it full of men, and were not washed between.
  mines_3(r, K) {
    dig(K, 48, [[1, 9, 38], [10, 34, 35], [35, 46, 32], [47, 62, 28], [63, 76, 26], [77, 91, 21], [92, 111, 25], [112, 126, 10], [127, 144, 7], [145, 158, 11]]);
    slab(K, 23, 124, 158); K.plat(75, 90, 29);
    K.candles(23, 130, 147); K.candles(48, 20, 70, 118, 150); arms(r, K, 77, 29); gold(r, K, 104, 48);
    K.ent('sign', 153, 23, { text: 'LET OFF THE BRAKE. KNEEL WHERE THE ROOF IS LOW. WHOEVER WROTE THIS KNELT LATE.' });
  },
  // Bord and Pillar: they took the silver and left enough rock standing to hold the hill up. Then he sent down for more silver.
  mines_4(r, K) {
    dark(r); dig(K, 23, [[1, 21, 13], [22, 27, 18], [28, 50, 12], [51, 56, 17], [57, 84, 13], [85, 90, 18], [91, 118, 12]]);
    dig(K, 48, [[1, 24, 37], [25, 30, 43], [31, 52, 35], [53, 56, 30], [57, 84, 25], [85, 90, 43], [91, 118, 36]]);
    well(K, 23, 58, 64); flight(K, 81, 47, 25, -1);
    gold(r, K, 5, 48); arms(r, K, 46, 48);
    K.ent('sign', 112, 23, { text: 'IF IT WHISPERS, WALK. IF IT GROANS, RUN. IF IT IS QUIET, SOMETHING IS LISTENING.' });
  },
  // The Stope: the hole the silver came out of, as high as a minster and held up by carpentry. One vein of it is left, where nobody could reach. A pillar of the hill was left standing
  // in the west of it, floor to deck: the old men's trap is behind that, and there is no way round it but over.
  mines_5(r, K) {
    dig(K, 73, [[1, 8, 14], [9, 22, 7], [23, 60, 3], [61, 90, 2], [91, 118, 4]]);
    slab(K, 23, 98, 118); slab(K, 48, 78, 118); well(K, 48, 84, 90); flight(K, 67, 72, 25, 1);
    K.plat(43, 57, 31).plat(17, 33, 19).plat(74, 82, 20); K.solid(1, 40, 10, 72).solid(24, 24, 27, 72).solid(23, 60, 29, 72); barred(r, K, 114, 73, 50);
    K.candles(23, 104, 116); K.candles(48, 98, 114); K.candles(73, 21, 40, 98); K.candles(31, 48); K.candles(19, 23);
    arms(r, K, 30, 19); gold(r, K, 5, 40); gold(r, K, 60, 73);
  },
  // The Dark Level: the long road home under the hill, that the ponies knew by heart. The lamps along it were put out one by one, from this end.
  mines_6(r, K) {
    dark(r); dig(K, 23, [[1, 18, 15], [19, 25, 18], [26, 52, 11], [53, 59, 17], [60, 94, 9], [95, 101, 18], [102, 134, 10], [135, 142, 18], [143, 158, 14]]);
    K.solid(66, 21, 88, 22); K.up(64, 22, 2).down(89, 21, 2);
    gold(r, K, 110, 23); K.ent('sign', 154, 23, { text: 'PONIES GIVE WAY TO TUBS. TUBS GIVE WAY TO NOTHING.' });
  },
  // The Pump Engine: it was to lift the water, and lifts it yet. Beside it goes the man-engine, that lifted the men: a step up, wait, a step across, wait, and so on until daylight or retirement.
  // The smith went up it once in the irons he had made, to see to the great wheel; saw what he would be stepping down on to, in those boots; took them off, and left them on the wheel's shelf.
  mines_7(r, K) {
    dig(K, 48, [[1, 14, 12], [15, 60, 5], [61, 96, 8], [97, 118, 34]]); slab(K, 23, 1, 40); K.solid(1, 25, 24, 39);
    slab(K, 23, 48, 67); K.plat(72, 80, 21);
    barred(r, K, 114, 48, 34);
    K.candles(23, 6, 30, 58); K.candles(48, 8, 32, 106); K.ent('relic', 77, 21, { abil: 'ph_break', id: r.id }); gold(r, K, 28, 48);
    K.ent('sign', 33, 23, { text: 'MAN-ENGINE. STEP ACROSS WHEN IT STOPS. IT DOES NOT STOP FOR LONG, AND NEITHER DID THE LAST MAN.' });
  },
  // The Runaway: the long haul out under the city wall. It was given a brake later, and later still the brake was given up.
  mines_8(r, K) {
    dig(K, 48, [[1, 12, 13], [13, 28, 10], [29, 40, 14], [41, 52, 24], [53, 74, 17], [75, 86, 22], [87, 97, 31], [98, 126, 24], [127, 152, 23], [153, 182, 22], [183, 198, 36]]);
    slab(K, 23, 1, 25); K.solid(1, 25, 20, 40); K.solid(160, 33, 182, 34);
    K.candles(23, 6, 20); K.candles(48, 12, 66, 110, 193); K.candles(33, 164, 180); arms(r, K, 176, 33); gold(r, K, 88, 48); gold(r, K, 4, 48);
    K.ent('sign', 4, 23, { text: 'TO THE CITY WALL. THE CITY HAS SHUT ITS END OF IT. KEEP HANDS AND HEAD WITHIN THE TUB, WHERE YOU CAN FIND THEM.' });
  },
  // The Old Men's Workings: cut by hand, by candle, before there was a company to be cut for. They dug as badgers do, and left their names.
  mines_9(r, K) {
    dark(r); dig(K, 23, [[1, 8, 17], [9, 40, 2], [41, 47, 17], [48, 58, 14], [59, 64, 18], [65, 78, 15]]);
    flight(K, 39, 22, 21, -1); lip(K, 17, 18); gold(r, K, 4, 23);
  },
  // The Smith's: he shod the ponies, the tubs and, once, for a wager, himself. The irons went through his own floor. He walked up to the pump in them, and walked home barefoot.
  mines_a(r, K) { dig(K, 23, [[1, 6, 15], [7, 32, 9], [33, 38, 14]]); K.solid(17, 21, 22, 22); K.up(15, 22, 2).down(23, 21, 2); K.candles(23, 11, 29); arms(r, K, 20, 21); },
  // The Boards: the old workings lie right under this one, so they boarded them over. The boards have had thirty years of drips. No way into what is under them but through; out of it, a drop
  // at the east end and a door barred on this side.
  mines_b(r, K) {
    dig(K, 23, [[1, 17, 4], [129, 158, 6]]); dig(K, 10, [[18, 60, 3], [61, 90, 2], [91, 128, 3]]); K.air(20, 12, 127, 17).air(125, 18, 127, 22); barred(r, K, 128, 23, 18); for (const [x0, x1] of [[34, 38], [72, 77], [106, 110]]) K.air(x0, 10, x1, 11);
    flight(K, 5, 22, 13, 1); flight(K, 143, 22, 13, -1);
    gold(r, K, 24, 18, 'a'); gold(r, K, 88, 18, 'b'); arms(r, K, 58, 18);
    K.candles(10, 22, 66, 122); K.candles(23, 150); K.ent('sign', 153, 23, { text: 'THESE BOARDS ARE SOUND. SIGNED, THE MAN WHO SOLD THEM.' });
  },
  // The Powder House: they kept it as far from the candles as they could, which was not far.
  mines_c(r, K) {
    dig(K, 23, [[1, 20, 14], [21, 100, 7], [101, 118, 14]]); K.solid(45, 20, 74, 22); K.up(42, 22, 3).down(75, 20, 3);
    K.candles(23, 14, 104); gold(r, K, 60, 20);
  },
  // The Drift: the last of the hill and the first of the city wall. The grille is the Barbican's: it goes up with the rest of them.
  mines_d(r, K) {
    dig(K, 23, [[1, 38, 13]]);
    r.bars.push({ kind: 'phobos', look: 'gWinch', needs: 'ph_winch', text: 'THE CITY\'S OWN GRILLE. IT GOES UP WHEN THE BARBICAN\'S INNER GATES DO.', x0: 22, y0: 18, x1: 22, y1: 22 }); for (let y = 18; y <= 22; y++) r.bm[y * r.w + 22] = 1; crossWall(r);
    K.ent('vessel', 15, 23, { what: 'life', id: 'mines_vessel_d' }); K.candles(23, 11, 30);
  },
  // under the Dark Level: where the knockers kept what they were given
  mines_h(r, K) { dig(K, 23, [[1, 34, 8], [35, 38, 15]]); K.air(20, 2, 25, 9); flight(K, 5, 22, 7, 1); K.solid(12, 16, 17, 22); K.plat(26, 31, 13); K.ent('vessel', 9, 23, { what: 'mana', id: 'mines_vessel_h' }); arms(r, K, 34, 23); },
};

export function buildMines(r, inside) {
  const f = ROOM[r.id], K = kit(r);
  if (f) return open(r, () => f(r, K));
  inside(r); r.noPlate = true;
}
