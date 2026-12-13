// Chapel scenery, part A: oak furniture and brass on the floor.
import { Img, Shape, render, idx, hash, E, Z, M, BZ, G, W, I, Wd, CP, done, up, dn, bx, cy, cH, ba, mk, block, chainV, cord, rod, cloth, stamp, planks, postV, beamH, oak, head, hand, cup, taper, linen, ST, HL, WX, robeFolds, lily, GLS, GLR } from './_scenery_kit.mjs';

// a nave pew seen broadside: poppyhead ends, a book ledge, boarded back, seat plank, panelled apron
function pew() {
  const W0 = 72, H = 50, img = new Img(W0, H);
  block(img, 1, 46, 70, 4, Wd, 2); oak(img, 6, 13, 60, 15, 3, { vert: true, bs: 6, seed: 4 });             // kick board, back boards
  block(img, 5, 6, 62, 5, Wd, 4); block(img, 5, 11, 62, 2, Wd, 2); block(img, 5, 20, 62, 3, Wd, 4);          // top rail, shadow gap, book ledge
  block(img, 3, 28, 66, 4, Wd, 4);                                                                           // the seat plank's front edge
  for (let k = 0; k < 4; k++) { const x = 7 + k * 15; block(img, x, 33, 13, 12, Wd, 3); block(img, x + 2, 35, 9, 8, Wd, 2); img.hline(x + 3, x + 9, 35, Wd[4]); img.vline(x + 10, 36, 42, Wd[4]); }  // fielded apron panels
  for (const x of [0, 66]) { block(img, x, 8, 6, 40, Wd, 3); block(img, x, 3, 6, 5, Wd, 4);
    stamp(img, ['..x..', '.xXx.', 'xXXXx', '.xXx.'], { x: Wd[4], X: Wd[5] }, x, 0); img.px(x + 2, 0, Wd[5]); }                 // poppyhead finials
  for (let x = 8; x < 64; x += 6) img.px(x, 9, Wd[5]);
  img.hline(6, 66, 21, Wd[5]); img.hline(6, 66, 24, Wd[1]);
  return done(img);
}
// a pew end seen square-on: a tall oak standard with a shouldered top, a lily poppyhead, linenfold panel, a kick board
function pewEnd() {
  const img = new Img(26, 54);
  block(img, 2, 50, 22, 4, Wd, 2); block(img, 3, 14, 20, 36, Wd, 3);
  for (let j = 0; j < 6; j++) { const w = 20 - j * 0; img.px(3, 14 + j, Wd[2]); }
  block(img, 5, 18, 16, 28, Wd, 3); block(img, 7, 20, 12, 24, Wd, 2);
  for (let k = 0; k < 4; k++) { const x = 8 + k * 3; img.vline(x, 22, 41, Wd[3 + (k & 1)]); img.vline(x + 1, 22, 41, Wd[2 + (k & 1)]); }
  img.hline(7, 18, 20, Wd[5]); img.hline(7, 18, 43, Wd[1]); img.vline(18, 20, 43, Wd[4]);
  block(img, 9, 10, 8, 5, Wd, 4); block(img, 11, 6, 4, 5, Wd, 3);
  stamp(img, ['..x..', '.xXx.', 'xXXXx', '.xXx.', '..X..', '.xXx.', '..x..'], { x: Wd[4], X: Wd[5] }, 11, 0);
  img.px(13, 3, Wd[3]);
  for (let y = 15; y < 50; y += 8) { img.px(4, y, Wd[5]); img.px(21, y, Wd[1]); }
  return done(img);
}
// a choir desk: a turned post on a splayed foot carrying a double-sloped book rest, the antiphonary open on it
function choirDesk() {
  const img = new Img(40, 50), sh = new Shape(40, 50);
  sh.poly([[2, 50], [8, 44], [32, 44], [38, 50]], 1); sh.turn(20, [[26, 3], [32, 2.5], [36, 4], [38, 2.5], [44, 3]], 2);
  sh.poly([[2, 12], [38, 4], [39, 8], [3, 17]], 3); sh.poly([[4, 16], [38, 9], [38, 28], [4, 28]], 4);
  render(img, sh, { 1: bx(Wd, 2), 2: cy(Wd, 3), 3: bx(Wd, 5, { hi: 1 }), 4: bx(Wd, 3), 5: bx(Wd, 4) });
  for (let x = 9; x < 33; x += 6) { img.vline(x, 18, 24, Wd[2]); img.vline(x + 1, 18, 24, Wd[4]); }
  img.poly([[9, 11], [29, 7], [29, 10], [9, 14]], WX[2]); img.line(9, 11, 29, 7, WX[1]); img.line(19, 9, 19, 12, WX[0]); for (let x = 12; x < 28; x += 4) img.px(x, 11 - Math.round((x - 9) / 5), E.carpet[3]);
  chainV(img, 36, 12, 24, I);
  return done(img);
}
// the paschal candlestick: a three-lobed foot, a knopped baluster, a drip pan and the great candle with its five red nails
function paschal() {
  const img = new Img(26, 110), sh = new Shape(26, 110), f = [];
  sh.poly([[1, 109], [6, 103], [20, 103], [25, 109]], 1); sh.rect(8, 100, 10, 4, 2);
  sh.turn(13, [[48, 2], [55, 2.5], [62, 3], [66, 2], [74, 2.5], [82, 3], [88, 2.2], [100, 2.5]], 3);
  for (const y of [58, 79, 94]) sh.ell(13, y, 4.5, 3, 4);
  sh.poly([[3, 44], [23, 44], [20, 49], [6, 49]], 5);
  render(img, sh, { 1: bx(BZ, 4), 2: bx(BZ, 3), 3: cy(BZ, 4), 4: ba(BZ, 4), 5: bx(BZ, 4) });
  for (let j = 0; j < 40; j++) for (let i = 0; i < 6; i++) img.px(10 + i, 43 - j, WX[i === 5 ? 2 : i === 0 ? 0 : 1]);
  for (const [y, c] of [[22, 0], [26, 1], [30, 0]]) img.hline(10, 15, y, E.carpet[3]);
  img.vline(12, 14, 36, E.carpet[3]); img.hline(10, 15, 24, E.carpet[3]); for (const [x, y] of [[12, 20], [13, 20], [12, 27], [13, 27], [12, 24]]) img.px(x, y, G[3]);
  img.px(13, 2, I[1]); img.px(13, 1, I[1]); img.px(11, 6, WX[2]); img.px(14, 6, WX[2]); img.px(11, 7, WX[2]);
  for (let y = 56; y < 62; y++) img.px(15, y, BZ[6]);
  return { img: done(img), flames: [[13, 0]] };
}
// the tenebrae hearse: a triangle of oak on a stand, fifteen candles up its raking sides and one at the apex
function hearse() {
  const img = new Img(58, 90), sh = new Shape(58, 90), fl = [];
  sh.rect(21, 84, 16, 6, 1); sh.rect(27, 40, 4, 44, 2); sh.poly([[29, 8], [31, 8], [55, 44], [51, 46], [29, 14], [7, 46], [3, 44]], 3); sh.rect(3, 44, 52, 3, 4);
  render(img, sh, { 1: bx(Wd, 2), 2: bx(Wd, 3), 3: bx(Wd, 4), 4: bx(Wd, 3) });
  const pts = []; for (let k = 0; k < 7; k++) { pts.push([29 - 3 - k * 3.2, 44 - 5 - k * 5]); }
  const L = [], R = []; for (let k = 0; k < 7; k++) { const y = 42 - k * 5.2, dx = (42 - k * 5.2 - 8) / 36 * 26; L.push([Math.round(29 - dx - 1), Math.round(y)]); R.push([Math.round(29 + dx + 1), Math.round(y)]); }
  for (const [x, y] of [...L, ...R]) { for (let j = 0; j < 4; j++) { img.px(x, y - j, WX[2]); img.px(x - 1, y - j, WX[1]); } img.px(x - 1, y + 1, I[3]); img.px(x, y + 1, I[2]); img.px(x - 1, y + 2, I[1]); }
  for (let j = 0; j < 5; j++) { img.px(29, 7 - j, WX[2]); img.px(30, 7 - j, WX[1]); }
  const all = [...L, ...R]; all.forEach(([x, y], i) => { if (i % 2 === 0) fl.push([x - 1, y - 4]); }); fl.push([30, 1]);
  return { img: done(img), flames: fl };
}
// a parish chest: a hollowed oak trunk bound with three iron straps and hasps, on stub feet
function parishChest() {
  const img = new Img(44, 32), sh = new Shape(44, 32);
  sh.rect(1, 26, 8, 6, 1); sh.rect(35, 26, 8, 6, 1); sh.poly([[2, 8], [6, 3], [38, 3], [42, 8]], 2); sh.rect(1, 8, 42, 19, 3);
  render(img, sh, { 1: bx(Wd, 2), 2: cH(Wd, 4), 3: bx(Wd, 3, { hi: 1 }) });
  for (let j = 9; j < 26; j++) for (let i = 2; i < 42; i++) if ((j + (i >> 3)) % 5 === 0 && hash(i >> 2, j, 3) > 0.35) img.px(i, j, Wd[2]);
  for (const x of [5, 20, 35]) { block(img, x, 3, 4, 24, I, 3); for (let j = 6; j < 26; j += 6) { img.px(x + 1, j, I[5]); } }
  block(img, 17, 12, 10, 9, I, 3); img.px(21, 15, I[1]); img.px(21, 16, I[1]); img.px(22, 15, I[5]); block(img, 2, 12, 40, 2, I, 2);
  for (const x of [6, 36]) { img.px(x, 9, I[5]); img.px(x + 1, 21, I[5]); }
  return done(img);
}
// a credence table: a trestle table under a linen cloth with a gold fringe, cruets and a hand bell on it, a pewter chalice
function credence() {
  const img = new Img(46, 52), sh = new Shape(46, 52);
  sh.rect(2, 20, 42, 3, 1); sh.rect(4, 23, 3, 29, 2); sh.rect(39, 23, 3, 29, 2); sh.rect(7, 40, 32, 2, 2);
  render(img, sh, { 1: bx(Wd, 4, { hi: 1 }), 2: cy(Wd, 3) });
  for (let j = 20; j < 42; j++) for (let i = 1; i < 45; i++) { const f = (i + (j > 28 ? 1 : 0)) % 6, e = i < 1 + (j - 20) * 0.03 ? 0 : 0; if (j < 23 || i > 8 && i < 38 && j < 42) {} }
  for (let j = 23; j < 40; j++) for (let i = 8; i < 38; i++) img.px(i, j, E.carpet[(i + (j >> 3)) % 7 < 2 ? 2 : (i % 7 < 4 ? 3 : 2)]);
  cloth(img, 3, 21, 40, 22, M, 6, { trim: G, tails: 'flat', per: 8 });
  for (let x = 3; x < 43; x += 2) img.px(x, 42, G[2]);
  // chalice, cruet, bell
  stamp(img, ['pPPp', 'pPPp', '.pP.', '.pp.', '.pP.', 'pPPp'], { p: E.iron[4], P: E.iron[5] }, 9, 14); img.px(10, 14, M[7]);
  stamp(img, ['.cc.', 'cGGc', 'cGGc', 'cccc'], { c: E.glass[3], G: E.glass[4] }, 20, 16); img.vline(21, 12, 15, E.glass[4]); img.px(22, 13, E.glass[5]);
  stamp(img, ['..bb..', '.bBBb.', 'bBBBBb', 'bbbbbb', '...x..'], { b: BZ[4], B: BZ[5], x: BZ[3] }, 29, 15);
  return done(img);
}
// a funeral bier: two trestles, a plain coffin under an oxblood pall with a gold cross, a taper at head and foot
function bier() {
  const img = new Img(72, 60), sh = new Shape(72, 60), fl = [];
  for (const x of [8, 52]) { sh.poly([[x, 33], [x + 12, 33], [x + 14, 60], [x + 10, 60], [x + 6, 42], [x + 4, 60], [x, 60]], 1); sh.rect(x - 2, 31, 16, 3, 2); }
  render(img, sh, { 1: bx(Wd, 2), 2: bx(Wd, 4) });
  block(img, 4, 28, 64, 5, Wd, 3);
  cloth(img, 6, 6, 60, 26, CP, 3, { tails: 'scallop', sw: 6, per: 9, trim: G });
  for (let j = 7; j < 25; j++) img.px(36, j, G[3]); for (const x of [10, 62]) for (let j = 10; j < 28; j++) img.px(x, j, CP[2]); img.hline(30, 42, 11, G[3]); img.hline(30, 42, 12, G[2]);
  for (let x = 6; x < 66; x += 4) img.px(x, 25, G[2]);
  for (const x of [0, 67]) { block(img, x + 1, 34, 3, 26, I, 3); block(img, x - 1, 56, 7, 4, I, 2); }
  fl.push(taper(img, 2, 36, 14)); fl.push(taper(img, 69, 36, 14));
  return { img: done(img), flames: fl };
}
// a saint on a plinth: a hooded monk of grey stone reading, hands with fingers on the book, a rope belt, bare feet
function saint() {
  const img = new Img(40, 92), sh = new Shape(40, 92), R = M;
  sh.rect(2, 82, 36, 10, 1); sh.rect(5, 76, 30, 6, 2); sh.rect(7, 74, 26, 2, 3);
  sh.poly([[13, 19], [26, 19], [30, 50], [32, 74], [8, 74], [10, 50]], 4);                      // the habit
  sh.poly([[13, 22], [12, 12], [16, 4], [24, 3], [28, 9], [27, 22]], 5);                                                                    // the hood
  sh.poly([[25, 33], [32, 38], [30, 46], [24, 42]], 6);                                          // the sleeve raised to the book
  sh.poly([[11, 28], [8, 44], [11, 58], [14, 58], [14, 30]], 7);                                 // the hanging arm
  render(img, sh, { 1: bx(R, 4), 2: bx(R, 5), 3: bx(R, 6), 4: cy(R, 5), 5: cy(R, 4), 6: cH(R, 5), 7: cH(R, 5) });
  for (let y = 24; y < 74; y++) for (let x = 8; x < 33; x++) if (img.a(x, y) && sh.get(x, y) === 4 && (x + (y >> 4) * 2) % 5 === 0) img.px(x, y, R[3]);
  head(img, 16, 6, R, 6, { hair: -2 });                                     // the face under the hood
  
  for (let y = 22; y < 26; y++) for (let x = 12; x < 26; x++) if (sh.get(x, y) === 4) img.px(x, y, R[(x + y) % 3 === 0 ? 3 : 5]); // the cowl at the neck
  // the book held at the breast, both hands over its edge with fingers
  block(img, 27, 31, 8, 11, R, 3); img.hline(28, 33, 33, R[7]); img.hline(28, 33, 36, R[2]); img.vline(28, 32, 40, R[1]);
  hand(img, 24, 38, R, 5); hand(img, 9, 58, R, 5, true);
  // rope belt and tassels, bare feet
  for (let x = 10; x < 31; x++) img.px(x, 48 + (x > 24 ? 1 : 0), x % 3 === 0 ? E.wood[2] : E.wood[4]); for (let j = 0; j < 12; j++) { img.px(15, 49 + j, E.wood[3 + (j & 1)]); }
  img.px(14, 60, E.wood[2]); img.px(15, 61, E.wood[2]); img.px(16, 60, E.wood[2]);
  for (const x of [14, 22]) { stamp(img, ['mmm', 'mMm', 'ddd'], { m: R[5], M: R[6], d: R[2] }, x, 72); }
  img.hline(7, 32, 74, R[7]); img.hline(5, 34, 76, R[6]);
  for (let x = 3; x < 37; x += 8) img.px(x, 86, R[3]); img.hline(12, 28, 79, R[3]); img.hline(14, 26, 80, R[2]);
  return done(img);
}

export const ITEMS = [
  { k: 'nave_pew', title: 'Oak nave pew with poppyhead ends', at: 'floor', paint: pew },
  { k: 'pew_end', title: 'Oak pew end in profile, lily finial', at: 'floor', paint: pewEnd },
  { k: 'choir_desk', title: 'Choir desk with chained antiphonary', at: 'floor', paint: choirDesk },
  { k: 'paschal_stand', title: 'Brass paschal candlestick with the great candle', at: 'floor', paint: paschal },
  { k: 'tenebrae_hearse', title: 'Tenebrae hearse: triangle of candles', at: 'floor', paint: hearse },
  { k: 'parish_chest', title: 'Iron-strapped parish chest', at: 'floor', paint: parishChest },
  { k: 'credence_table', title: 'Credence table with linen, cruet and chalice', at: 'floor', paint: credence },
  { k: 'funeral_bier', title: 'Bier under an oxblood pall between two tapers', at: 'floor', paint: bier },
  { k: 'monk_saint', title: 'Stone monk saint reading, on a plinth', at: 'floor', paint: saint },
];
