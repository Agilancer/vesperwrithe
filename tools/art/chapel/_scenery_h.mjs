// Chapel scenery, part H: ten low front-layer litter pieces (at most 40 px) and one more floor piece.
import { Img, Shape, render, idx, hash, E, Z, M, BZ, G, W, I, Wd, CP, done, up, dn, bx, cy, cH, ba, mk, block, chainV, chainS, cord, rod, cloth, stamp, planks, postV, beamH, oak, head, hand, cup, taper, ST, HL, WX, lily, raven, GLS, GLR, GLG, glass, veins, bellS, bellG, ringF, GS, LF, moss } from './_scenery_kit.mjs';
const F = (it) => ({ ...it, layer: 'front' });

function hymnals() {
  const img = new Img(40, 20);
  const bk = (x, y, w, h, R, b) => { block(img, x, y, w, h, R, b); img.hline(x + 1, x + w - 2, y + h - 2, Z.bone[3]); img.px(x + 2, y + 1, G[2]); img.px(x + w - 3, y + 1, G[2]); };
  bk(3, 14, 22, 5, E.carpet, 3); bk(7, 10, 18, 4, E.glass, 2); bk(10, 6, 14, 4, E.carpet, 2);
  stamp(img, ['..WWWWW.', '.WwWwWWW', 'WWWWWWWw', 'wWwWWwWW'], { W: WX[2], w: WX[1] }, 26, 13); block(img, 26, 8, 6, 5, E.glass, 3); img.hline(27, 30, 10, Z.bone[3]);
  stamp(img, ['.WW.', 'WWWW', 'wWw.'], { W: WX[2], w: WX[1] }, 33, 17); for (const [x, y] of [[1, 18], [37, 18]]) img.px(x, y, WX[1]);
  for (let l = 0; l < 3; l++) img.hline(28, 33 + (l & 1), 14 + l, I[3]);
  return done(img);
}
function shards() {
  const img = new Img(48, 16); const P = [[GLS, 4, 0], [GLR, 3, 14], [GLS, 3, 28], [GLG, 3, 8], [GLR, 4, 34], [GLS, 5, 20], [GLG, 3, 40]];
  P.forEach(([R, b, x], k) => { const w = 4 + (k * 3) % 5, h = 2 + (k % 3); for (let j = 0; j < h; j++) for (let i = 0; i < w - j; i++) img.px(x + i + (k % 2) * j, 15 - j - (k % 4), idx(R, b + (i < 1 ? 1 : i > w - j - 2 ? -1 : 0))); });
  for (const x of [6, 18, 24, 30, 44]) { img.px(x, 15, E.glass[5]); } for (const [x, y] of [[10, 12], [26, 11], [37, 13]]) { img.px(x, y, I[3]); img.px(x + 1, y, I[2]); }
  for (let k = 0; k < 6; k++) img.px(2 + k * 8, 15, I[1]); return done(img);
}
function toppledStick() {
  const img = new Img(56, 18), sh = new Shape(56, 18);
  sh.poly([[0, 14], [3, 10], [4, 10], [6, 14]], 1); sh.rect(6, 12, 30, 3, 2); sh.ell(14, 13, 3, 3, 3); sh.ell(26, 13, 2.5, 3, 3); sh.rect(36, 8, 4, 8, 1); sh.rect(38, 4, 14, 3, 4);
  render(img, sh, { 1: cy(BZ, 4), 2: cH(BZ, 4), 3: ba(BZ, 4), 4: cH(Z.bone, 3) });
  stamp(img, ['.WW.......', 'WWWWWW....', 'WWWWWWWWw.', '.WWWWWWWww'], { W: WX[2], w: WX[1] }, 36, 12); img.hline(48, 52, 5, WX[2]); img.px(53, 5, I[1]);
  for (let x = 39; x < 52; x++) if (img.a(x, 4)) img.px(x, 4, WX[2]); return done(img);
}
function ravenPair() {
  const img = new Img(36, 28); const sh = new Shape(36, 28);
  sh.rect(0, 18, 36, 10, 1); sh.poly([[2, 18], [6, 14], [14, 13], [18, 18]], 1);
  render(img, sh, { 1: bx(M, 4) });
  for (let x = 1; x < 35; x++) if ((x * 3) % 7 < 2) img.px(x, 22, M[2]); img.hline(3, 17, 14, M[6]);
  raven(img, 6, 3, false, 'bronze'); raven(img, 22, 7, true, 'bronze'); img.px(5, 26, M[2]); return done(img);
}
function deadLilies() {
  const img = new Img(48, 20), sh = new Shape(48, 20);
  sh.poly([[4, 6], [9, 4], [22, 4], [26, 10], [24, 18], [8, 18], [5, 14]], 1);
  render(img, sh, { 1: cy(E.glass, 3) }); for (let x = 6; x < 24; x++) { img.px(x, 6, E.glass[5]); } img.hline(6, 12, 9, E.glass[1]);
  for (let j = 0; j < 18; j++) { img.px(24 + j, 16 + (j > 12 ? 1 : 0) - Math.round(j * 0.15), GS[2]); img.px(24 + j, 15 - Math.round(j * 0.15), GS[1]); }
  for (const [x, y] of [[30, 12], [38, 10], [44, 14]]) stamp(img, ['W.W', 'WWW', '.W.'], { W: M[5] }, x, y);
  for (const x of [12, 20, 28, 36]) img.px(x, 19, E.water[3]); img.hline(26, 44, 19, E.water[2]); img.hline(2, 26, 19, E.water[2]);
  return done(img);
}
function pewFragment() {
  const img = new Img(52, 26), sh = new Shape(52, 26);
  sh.poly([[0, 22], [4, 12], [30, 10], [34, 14], [26, 22]], 1); sh.rect(30, 20, 20, 5, 2); sh.poly([[12, 22], [14, 16], [18, 16], [18, 22]], 1);
  render(img, sh, { 1: bx(Wd, 3), 2: bx(Wd, 2) });
  for (let x = 5; x < 30; x += 3) img.px(x, 12 + (x > 16 ? 0 : 0), Wd[1]); for (let x = 2; x < 30; x++) if ((x * 5) % 9 < 2) img.px(x, 18, Wd[2]);
  for (let k = 0; k < 4; k++) { const x = 34 + k * 4; img.vline(x, 14, 19, Wd[4 - (k & 1)]); img.px(x, 13, Wd[5]); }
  for (let y = 11; y < 14; y++) img.px(30 - (y - 10), y, E.deep[2]); return done(img);
}
function clapper() {
  const img = new Img(58, 18), sh = new Shape(58, 18);
  sh.rect(2, 8, 34, 3, 1); sh.ell(44, 10, 7, 7, 2); sh.ell(2, 9, 2.5, 3, 1);
  render(img, sh, { 1: cH(I, 3), 2: ba(I, 3) });
  for (let j = 0; j < 40; j++) img.px(6 + j, 15 + Math.round(Math.sin(j * 0.3) * 1), E.wood[3 + (j & 1)]);
  for (const y of [8, 10]) img.hline(18, 21, y, I[5]); img.px(46, 6, I[5]); img.px(47, 7, I[5]); return done(img);
}
function prayerStool() {
  const img = new Img(28, 28), sh = new Shape(28, 28);
  sh.rect(3, 16, 22, 3, 1); sh.rect(5, 19, 3, 9, 2); sh.rect(20, 19, 3, 9, 2); sh.rect(8, 24, 12, 2, 2);
  render(img, sh, { 1: bx(Wd, 4, { hi: 1 }), 2: cy(Wd, 3) });
  stamp(img, ['..bbbbbbbbbb..', '.bWWWWWbWWWWWb', 'bWwWwWWbWwWwWW', 'bBBBBBBbBBBBBb'], { b: E.carpet[2], W: WX[2], w: WX[1], B: E.carpet[3] }, 7, 12);
  for (let k = 0; k < 4; k++) { img.hline(9, 14, 14 + (k & 1), I[3]); img.hline(16, 21, 14 + (k & 1), I[3]); break; }
  img.px(14, 11, E.carpet[3]); return done(img);
}
function rubble() {
  const img = new Img(52, 30), sh = new Shape(52, 30);
  sh.poly([[0, 30], [6, 20], [16, 14], [26, 8], [34, 16], [44, 20], [52, 30]], 1); sh.poly([[8, 30], [18, 22], [30, 20], [40, 30]], 2); sh.poly([[26, 10], [31, 4], [37, 8], [34, 14]], 3);
  render(img, sh, { 1: bx(M, 3), 2: bx(M, 4), 3: bx(M, 5) });
  for (let y = 14; y < 30; y++) for (let x = 2; x < 50; x++) if (img.a(x, y) && hash(x >> 1, y >> 1, 7) > 0.82) img.px(x, y, M[2 + (hash(x, y, 2) > 0.5 ? 2 : 0)]);
  for (const [x, y, w] of [[18, 26, 6], [31, 25, 5], [9, 27, 4]]) { img.hline(x, x + w, y, M[6]); img.hline(x, x + w, y + 1, M[2]); }
  stamp(img, ['bb', 'bB'], { b: E.glass[3], B: E.glass[4] }, 37, 23); stamp(img, ['rr', 'rR'], { r: E.glassR[2], R: E.glassR[3] }, 14, 19);
  return done(img);
}
function censerLying() {
  const img = new Img(40, 22), sh = new Shape(40, 22);
  sh.turn(12, [[8, 3], [10, 8], [16, 10], [20, 6]], 1);
  render(img, sh, { 1: cy(BZ, 3) });
  stamp(img, ['bbbbbbbbbb', 'bBBBbBBBbb', '.bbbbbbbb.'], { b: BZ[3], B: BZ[5] }, 7, 4); for (let x = 9; x < 18; x += 2) img.px(x, 6, I[1]);
  for (let j = 0; j < 22; j++) { img.px(20 + j, 7 + Math.round(Math.sin(j * 0.5) * 2) + (j > 14 ? (j - 14) : 0), I[3 + (j & 1)]); }
  for (const [x, y] of [[8, 18], [12, 19], [19, 18], [24, 19]]) img.px(x, y, Z.bone[1]); for (let x = 6; x < 24; x++) if (hash(x, 1, 4) > 0.45) img.px(x, 19 + (x % 2), Z.bone[1]);
  return done(img);
}
// a rack of fire buckets: three leather buckets on pegs, a hooked pole and a tub of sand
function fireBuckets() {
  const img = new Img(60, 70), sh = new Shape(60, 70);
  sh.rect(2, 4, 4, 66, 1); sh.rect(54, 4, 4, 66, 1); sh.rect(1, 3, 58, 4, 2); sh.rect(1, 44, 58, 3, 2); sh.rect(1, 66, 58, 4, 2);
  render(img, sh, { 1: cy(Wd, 3), 2: bx(Wd, 4, { hi: 1 }) });
  for (const x of [8, 26, 44]) { stamp(img, ['.bbbbbbbb.', 'bBBBBBBBBb', 'bbbbbbbbbb', 'bBBBBBBBBb', '.bBBBBBBb.', '..bbbbbb..'], { b: Z.boot[2], B: Z.boot[3] }, x, 8 + 0); img.hline(x, x + 9, 10, I[3]); for (let y = 8; y < 14; y++) img.px(x + 1, y, Z.boot[4]); img.px(x + 4, 7, I[4]); img.px(x + 5, 6, I[3]); img.hline(x + 1, x + 8, 5, I[2]); }
  for (const x of [8, 26, 44]) { img.px(x + 4, 5, I[3]); img.px(x + 5, 5, I[3]); }
  for (const x of [8, 26, 44]) for (let y = 14; y < 20; y++) { img.px(x + 4, y, 0 ? 0 : E.wood[2]); }
  rod(img, 10, 62, 34, 24, Wd, 4, 2); img.px(35, 22, I[4]); img.px(36, 21, I[4]); img.px(36, 22, I[3]);
  stamp(img, ['.cccccccccccc.', 'cWWWWWWWWWWWWc', 'cddddddddddddc', 'cddddddddddddc', '.cccccccccccc.'], { c: Wd[3], W: M[5], d: Wd[2] }, 38, 61); for (let y = 62; y < 66; y++) img.px(38 + (y & 1), y, Wd[4]);
  for (let x = 40; x < 50; x += 3) img.px(x, 62, M[3]);
  return done(img);
}

export const ITEMS = [
  F({ k: 'spilled_hymnals', title: 'Spilled hymnals and loose pages', at: 'floor', paint: hymnals }),
  F({ k: 'glass_shards', title: 'Heap of fallen stained-glass shards', at: 'floor', paint: shards }),
  F({ k: 'toppled_candlestick', title: 'Toppled brass candlestick in a pool of wax', at: 'floor', paint: toppledStick }),
  F({ k: 'raven_pair', title: 'Two bronze ravens on a fallen plinth', at: 'floor', paint: ravenPair }),
  F({ k: 'dead_lilies', title: 'Overturned glass vase and dead lilies', at: 'floor', paint: deadLilies }),
  F({ k: 'pew_fragment', title: 'Broken pew back with its balusters', at: 'floor', paint: pewFragment }),
  F({ k: 'fallen_clapper', title: 'Iron bell clapper and its rope', at: 'floor', paint: clapper }),
  F({ k: 'prayer_stool', title: 'Low oak stool with an open prayer book', at: 'floor', paint: prayerStool }),
  F({ k: 'plaster_rubble', title: 'Rubble of vault stone and a glass shard', at: 'floor', paint: rubble }),
  F({ k: 'dropped_censer', title: 'Dented censer on its chain, spilled ash', at: 'floor', paint: censerLying }),
  { k: 'fire_buckets', title: 'Rack of leather fire buckets with a sand tub', at: 'floor', paint: fireBuckets },
];
