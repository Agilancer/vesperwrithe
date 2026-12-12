// The Marble Cloister's props: a garth of pale marble under the night. Statues and their ruins, urns and basins,
// the garden going wild between the flags, a bronze lamp or two. Cool marble (E.marble) in the dark-to-mid values the
// tileset uses, bronze and moss for accents. One light, upper right, as the tileset (tools/art/tiles.mjs).
import { decoPack } from './_kit.mjs';
import { MORE } from './_cloister_more.mjs';
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, candle, leaf, idx, E, Z, lerp, archD, hash } from './_brush.mjs';

const M = E.marble, Gr = E.grass, Lf = E.leaf, Bz = E.bronze, I = E.iron, GL = E.glass, VG = E.verdigris, OL = M[0];
const done = (img) => outline(img, OL);

// a bust of a scholar on a herm pedestal
function bust() {
  const img = new Img(22, 58), sh = new Shape(22, 58);
  sh.rect(2, 52, 18, 6, 1); sh.rect(3, 49, 16, 3, 2); sh.rect(5, 25, 12, 24, 3); sh.rect(3, 22, 16, 3, 2);   // plinth, mould, shaft, cap
  sh.poly([[3, 22], [19, 22], [18, 16], [14, 13], [8, 13], [4, 16]], 4);                                   // the shoulders and the drape
  sh.rect(9, 10, 4, 4, 5); sh.ell(11, 6.5, 4, 5, 6); sh.poly([[7, 7], [8, 2], [11, 1], [14, 2], [15, 6], [14, 4], [9, 4]], 7);   // neck, head, hair
  sh.poly([[8, 9], [14, 9], [13, 13], [9, 13]], 8);                                                       // the beard
  render(img, sh, { 1: { R: M, b: 3, mode: 'box' }, 2: { R: M, b: 4, mode: 'box' }, 3: { R: M, b: 3, mode: 'box' }, 4: { R: M, b: 4, mode: 'cyl' }, 5: { R: M, b: 3, mode: 'cyl' }, 6: { R: M, b: 4, mode: 'ball' }, 7: { R: M, b: 3, mode: 'box', hi: 1 }, 8: { R: M, b: 4, mode: 'cyl', tone: (x, y) => (y % 2 ? -1 : 0) } });
  for (let y = 28; y < 46; y++) { img.px(7, y, M[2]); img.px(15, y, M[4]); } for (let x = 7; x < 16; x++) { img.px(x, 28, M[2]); img.px(x, 45, M[4]); }   // the sunk panel
  for (const [x, y] of [[8, 17], [9, 18], [13, 16], [14, 17]]) img.px(x, y, M[3]);                          // folds of the drape
  img.px(13, 6, M[2]); img.px(12, 6, M[2]);                                                                // the brow's shadow
  return done(img);
}
// a tomb chest, its knight asleep on the lid, a hound at his feet
function tomb() {
  const img = new Img(58, 28), sh = new Shape(58, 28);
  sh.rect(2, 15, 54, 11, 1); sh.rect(0, 25, 58, 3, 2); sh.rect(0, 12, 58, 3, 2);                            // chest, plinth, lid slab
  sh.rect(4, 9, 7, 3, 3); sh.ell(9, 7.5, 3, 3, 4);                                                         // the pillow, his head
  sh.poly([[11, 12], [12, 7], [20, 6], [34, 7], [44, 8], [46, 12]], 5);                                     // the body under the mantle
  sh.poly([[25, 7], [26, 2], [28, 2], [29, 7]], 6);                                                          // hands joined
  sh.poly([[44, 12], [45, 5], [48, 5], [48, 12]], 6);                                                        // the feet
  sh.poly([[48, 12], [49, 8], [53, 7], [55, 9], [55, 12]], 7); sh.rect(53, 5, 2, 3, 7);                      // the hound curled, an ear
  render(img, sh, { 1: { R: M, b: 3, mode: 'box' }, 2: { R: M, b: 4, mode: 'box' }, 3: { R: M, b: 4, mode: 'box' }, 4: { R: M, b: 4, mode: 'ball' }, 5: { R: M, b: 4, mode: 'cylH' }, 6: { R: M, b: 5, mode: 'box', hi: 1 }, 7: { R: M, b: 4, mode: 'cylH' } });
  for (let k = 0; k < 4; k++) { const x0 = 6 + k * 13; for (let y = 17; y < 24; y++) for (let x = x0; x < x0 + 9; x++) { const d = Math.hypot(x + 0.5 - (x0 + 4.5), y + 0.5 - 20.5); if (d < 3.6) img.px(x, y, d > 2.6 ? M[x > x0 + 4 ? 4 : 1] : M[2]); } }   // quatrefoils sunk in the chest
  for (const x of [17, 22, 31, 37]) for (let y = 8; y < 11; y++) img.px(x, y, M[3]);                          // the mantle's folds
  for (let x = 13; x < 44; x += 6) img.px(x, 11, M[3]);
  return done(img);
}
// a saint's statue broken at the waist; his head lies at the foot of the plinth
function brokenStatue() {
  const img = new Img(36, 50), sh = new Shape(36, 50);
  sh.rect(3, 38, 22, 12, 1); sh.rect(1, 35, 26, 3, 2);
  sh.poly([[7, 35], [21, 35], [20, 22], [19, 14], [17, 12], [15, 15], [13, 11], [10, 13], [8, 18], [8, 26]], 3);   // the robe, its top broken off
  sh.ell(30, 46, 4, 4, 4); sh.poly([[27, 44], [31, 41], [34, 44], [32, 46]], 5);                                  // the head on the ground, its veil
  render(img, sh, { 1: { R: M, b: 3, mode: 'box' }, 2: { R: M, b: 4, mode: 'box' }, 3: { R: M, b: 4, mode: 'cyl' }, 4: { R: M, b: 4, mode: 'ball' }, 5: { R: M, b: 3, mode: 'box', hi: 1 } });
  for (const [x0, y0, n] of [[11, 22, 13], [15, 20, 15], [18, 24, 11]]) for (let k = 0; k < n; k++) img.px(x0 + (k > n / 2 ? 1 : 0), y0 + k, M[k > n - 3 ? 3 : 2]);   // folds to the hem
  for (const [x, y] of [[13, 12], [14, 13], [16, 14], [10, 14], [17, 13]]) img.px(x, y, M[6]);                  // the fresh break catches the light
  img.px(29, 46, M[2]); img.px(31, 46, M[2]); img.px(30, 48, M[3]);                                             // its face, turned up
  for (let x = 5; x < 24; x += 6) for (let y = 40; y < 48; y++) img.px(x, y, M[2]);
  return done(img);
}
// an angel kneeling at prayer, wings raised behind her
function angel() {
  const img = new Img(36, 62), sh = new Shape(36, 62);
  sh.rect(4, 52, 28, 10, 1); sh.rect(2, 49, 32, 3, 2);
  sh.poly([[6, 30], [3, 16], [4, 6], [8, 2], [12, 8], [14, 18], [16, 28]], 3);                                  // the far wing
  sh.poly([[12, 26], [11, 12], [14, 3], [18, 0], [21, 6], [22, 16], [20, 28]], 4);                               // the near wing
  sh.poly([[14, 49], [13, 40], [16, 30], [20, 24], [25, 24], [27, 30], [26, 38], [30, 43], [31, 49]], 5);        // the robe, kneeling: thigh forward to the knee
  sh.ell(25, 19, 3.5, 4, 6); sh.poly([[22, 15], [26, 14], [29, 18], [27, 23], [22, 22]], 7);                     // head bowed, veil
  sh.poly([[26, 26], [30, 25], [31, 29], [27, 30]], 8);                                                         // hands joined, forward
  render(img, sh, { 1: { R: M, b: 3, mode: 'box' }, 2: { R: M, b: 4, mode: 'box' }, 3: { R: M, b: 2, mode: 'box', hi: 1 }, 4: { R: M, b: 4, mode: 'cyl' }, 5: { R: M, b: 4, mode: 'cyl' }, 6: { R: M, b: 4, mode: 'ball' }, 7: { R: M, b: 3, mode: 'cyl' }, 8: { R: M, b: 5, mode: 'box', hi: 1 } });
  for (let k = 0; k < 4; k++) for (let j = 0; j < 14 - k * 2; j++) img.px(14 + k * 2 - Math.floor(j / 7), 8 + k * 4 + j, M[k % 2 ? 3 : 5]);   // feathers along the near wing
  for (const [x0, y0, n] of [[19, 32, 14], [23, 30, 10]]) for (let k = 0; k < n; k++) img.px(x0 + Math.floor(k / 5), y0 + k, M[3]);
  for (let x = 8; x < 30; x += 7) for (let y = 54; y < 60; y++) img.px(x, y, M[2]);
  return done(img);
}
// a sundial on a turned pillar, its gnomon of bronze
function sundial() {
  const img = new Img(22, 36), sh = new Shape(22, 36);
  sh.turn(11, [[30, 8], [33, 8], [33, 9], [36, 9]], 1);
  sh.turn(11, [[11, 3], [14, 3], [18, 5], [22, 5.5], [26, 4], [30, 3]], 2);
  sh.rect(2, 8, 18, 3, 3);
  render(img, sh, { 1: { R: M, b: 4, mode: 'box' }, 2: { R: M, b: 4, mode: 'cyl' }, 3: { R: M, b: 4, mode: 'box' } });
  const g = new Shape(22, 36); g.poly([[6, 8], [14, 8], [14, 1]], 1); render(img, g, { 1: { R: Bz, b: 4, mode: 'box', hi: 1 } });
  for (let x = 4; x < 19; x += 3) img.px(x, 9, Bz[3]);
  return done(img);
}
// a wellhead: the marble curb, an iron hoop over it, a pulley, the rope and a bucket on the rim
function wellhead() {
  const img = new Img(42, 60), sh = new Shape(42, 60);
  sh.rect(3, 44, 36, 16, 1); sh.rect(1, 41, 40, 3, 2);
  render(img, sh, { 1: { R: M, b: 3, mode: 'box' }, 2: { R: M, b: 5, mode: 'box' } });
  for (const x0 of [6, 22]) { for (let y = 46; y < 57; y++) { img.px(x0, y, M[2]); img.px(x0 + 13, y, M[4]); } for (let x = x0; x < x0 + 14; x++) { img.px(x, 46, M[2]); img.px(x, 56, M[4]); } }
  const h = new Shape(42, 60); h.rect(5, 10, 2, 31, 1); h.rect(35, 10, 2, 31, 1); h.ring(21, 12, 14, 16, 1, -Math.PI, 0); h.rect(19, 14, 4, 2, 2); h.ell(21, 19, 3, 3, 3);
  render(img, h, { 1: { R: I, b: 3, mode: 'box', hi: 1 }, 2: { R: I, b: 3, mode: 'box' }, 3: { R: I, b: 3, mode: 'ball' } });
  cord(img, 23, 19, 23, 32, E.wood, 3); cord(img, 19, 19, 19, 40, E.wood, 3);
  const b = new Shape(42, 60); b.poly([[17, 33], [28, 33], [27, 41], [18, 41]], 1); render(img, b, { 1: { R: E.wood, b: 3, mode: 'cyl' } });
  for (const y of [35, 39]) for (let x = 18; x < 28; x++) img.px(x, y, I[x > 24 ? 4 : 2]); for (let x = 18; x < 27; x++) img.px(x, 33, E.wood[5]);
  for (let x = 18; x < 27; x++) chainS(img, 18, 33, 27, 33, I, -5);
  return done(img);
}
// a lidded urn for ashes on a square foot, a garland round its belly
function urnLid() {
  const img = new Img(20, 36), sh = new Shape(20, 36);
  sh.rect(3, 31, 14, 5, 1); sh.turn(10, [[24, 2], [26, 3], [28, 5], [31, 5]], 2);
  sh.turn(10, [[8, 4], [10, 6], [14, 7.5], [19, 7], [22, 5], [24, 3]], 3); sh.turn(10, [[3, 2], [5, 4], [7, 5], [8, 5]], 4); sh.ell(10, 2, 1.5, 1.5, 4);
  render(img, sh, { 1: { R: M, b: 3, mode: 'box' }, 2: { R: M, b: 4, mode: 'cyl' }, 3: { R: M, b: 4, mode: 'cyl' }, 4: { R: M, b: 4, mode: 'cyl' } });
  for (let x = 4; x < 17; x++) { const y = 13 + Math.round(Math.sin(((x - 4) / 12) * Math.PI) * 3); img.px(x, y, x > 11 ? Gr[3] : Lf[3]); img.px(x, y + 1, Lf[2]); }   // the garland, verdure in the carving
  return done(img);
}
// a topiary ball clipped on its stem, in a square marble box
function topiary() {
  const img = new Img(24, 44), sh = new Shape(24, 44);
  sh.rect(4, 32, 16, 12, 1); sh.rect(3, 30, 18, 3, 2); render(img, sh, { 1: { R: M, b: 3, mode: 'box' }, 2: { R: M, b: 4, mode: 'box' } });
  for (let y = 18; y < 30; y++) { img.px(11, y, E.bark[3]); img.px(12, y, E.bark[4]); }
  sphere(img, 12, 11, 10, [Lf[1], Lf[2], Lf[3], Gr[3], Gr[4], Gr[5]], 2);
  for (let k = 0; k < 18; k++) { const a = k * 2.399, r = 3 + (k % 4) * 1.8, x = Math.round(12 + Math.cos(a) * r), y = Math.round(11 + Math.sin(a) * r); leaf(img, x, y, k, Gr, Lf, x > 12 && y < 12 ? 3 : 2); }
  for (let x = 5; x < 19; x += 5) for (let y = 34; y < 42; y++) img.px(x, y, M[2]);
  return done(img);
}
// a birdbath: a shallow basin on a baluster, a stone dove on its rim
function birdbath() {
  const img = new Img(28, 32), sh = new Shape(28, 32);
  sh.turn(14, [[27, 7], [29, 8], [32, 8]], 1); sh.turn(14, [[14, 3], [17, 3.5], [21, 5], [25, 3.5], [27, 4]], 2); sh.poly([[1, 10], [27, 10], [23, 14], [5, 14]], 3);
  sh.ell(20, 7, 3, 2, 4); sh.ell(23, 5, 1.5, 1.5, 4); sh.poly([[16, 7], [19, 6], [18, 9]], 4);
  render(img, sh, { 1: { R: M, b: 3, mode: 'box' }, 2: { R: M, b: 4, mode: 'cyl' }, 3: { R: M, b: 4, mode: 'cylH' }, 4: { R: M, b: 5, mode: 'ball' } });
  for (let x = 3; x < 25; x++) img.px(x, 10, GL[x % 7 < 2 ? 4 : 3]); img.px(25, 5, I[1]);
  return done(img);
}
// a round-headed stele with the bell cut into it
function stele() {
  const img = new Img(20, 36), sh = new Shape(20, 36);
  for (let y = 0; y < 32; y++) for (let x = 2; x < 18; x++) if (archD(x, y, 10, 32, 15, 32, 0.5) <= 0) sh.set(x, y, 1);
  sh.rect(0, 31, 20, 5, 2); render(img, sh, { 1: { R: M, b: 3, mode: 'box' }, 2: { R: M, b: 3, mode: 'box' } });
  stamp(img, ['....x....', '...xxx...', '..xxxxx..', '..xxxxx..', '.xxxxxxx.', 'xxxxxxxxx', '...x.....'].map((r) => r), { x: M[2] }, 5, 9);
  for (const y of [20, 23, 26]) for (let x = 5; x < 15; x++) if ((x + y) % 5 < 3) { img.px(x, y, M[2]); }
  for (const [x, y, w] of [[2, 30, 5], [12, 31, 6], [3, 29, 2]]) for (let i = 0; i < w; i++) img.px(x + i, y, Gr[i % 2 ? 3 : 2]);   // moss at its foot
  return done(img);
}
// a lion couchant on a plinth, guarding the walk: head up, mane, paws out before him
function lion() {
  const img = new Img(48, 36), sh = new Shape(48, 36);
  sh.rect(1, 27, 46, 9, 1); sh.rect(0, 25, 48, 2, 2);
  sh.poly([[5, 25], [4, 19], [8, 15], [18, 14], [27, 15], [30, 25]], 3);              // the long back, low
  sh.ell(9, 19, 6, 6, 4);                                                               // the haunch
  sh.rect(26, 21, 19, 4, 5); sh.rect(41, 22, 5, 3, 6);                                  // forelegs out in front, the paws
  sh.ell(31, 12, 7, 9, 7);                                                              // the mane, a mass
  sh.poly([[33, 6], [40, 6], [42, 9], [42, 13], [38, 15], [34, 14]], 8);                // the face and muzzle
  sh.rect(32, 3, 3, 3, 7);                                                              // an ear
  sh.curve([[5, 20], [2, 22], [3, 25], [10, 25]], 9, 2);                                // the tail round the haunch
  render(img, sh, { 1: { R: M, b: 3, mode: 'box' }, 2: { R: M, b: 4, mode: 'box' }, 3: { R: M, b: 4, mode: 'cylH' }, 4: { R: M, b: 4, mode: 'ball' }, 5: { R: M, b: 4, mode: 'cylH' }, 6: { R: M, b: 5, mode: 'box', hi: 1 }, 7: { R: M, b: 3, mode: 'ball' }, 8: { R: M, b: 5, mode: 'box', hi: 1 }, 9: { R: M, b: 3, mode: 'box', hi: 1 } });
  for (const [x, y] of [[26, 8], [27, 12], [26, 16], [29, 18], [32, 19], [29, 5]]) { img.px(x, y, M[2]); img.px(x + 1, y + 1, M[2]); img.px(x + 1, y, M[2]); }   // locks of the mane in the shade
  img.px(38, 8, M[1]); img.px(39, 8, M[1]); for (let x = 39; x < 43; x++) img.px(x, 12, M[3]); img.px(42, 10, M[2]);   // eye, mouth, nose
  for (const x of [42, 44]) img.px(x, 24, M[3]); for (let x = 28; x < 41; x++) img.px(x, 21, M[5]);
  for (let x = 5; x < 44; x += 10) for (let y = 29; y < 34; y++) img.px(x, y, M[2]);
  return done(img);
}
// a column drum fallen on its side, its broken end to the east, and its capital beside it
function fallenColumn() {
  const img = new Img(54, 20), sh = new Shape(54, 20);
  sh.poly([[1, 7], [33, 7], [35, 9], [33, 12], [36, 15], [34, 20], [1, 20]], 1); sh.rect(39, 11, 14, 9, 2); sh.rect(37, 8, 17, 3, 3); sh.rect(40, 18, 12, 2, 3);
  render(img, sh, { 1: { R: M, b: 4, mode: 'cylH', tone: (x, y) => ((y - 7) % 4 === 3 && y < 18 && x > 3 ? -1 : 0) }, 2: { R: M, b: 3, mode: 'box' }, 3: { R: M, b: 4, mode: 'box' } });
  for (let y = 8; y < 20; y++) { img.px(1, y, M[y < 12 ? 5 : 3]); img.px(2, y, M[y < 12 ? 4 : 3]); }        // the clean bed face, square-cut
  for (const [x, y] of [[33, 8], [34, 10], [33, 13], [35, 15], [34, 18]]) img.px(x, y, M[6]);               // the break catches the light
  for (const [x, y] of [[44, 14], [45, 15], [49, 13], [50, 14]]) img.px(x, y, M[2]);
  for (let i = 0; i < 9; i++) img.px(4 + i, 19, Gr[i % 3 ? 3 : 2]); for (let i = 0; i < 6; i++) img.px(22 + i, 6, Gr[i % 2 ? 4 : 3]);
  return done(img);
}
// a bronze lantern on a marble post; its candle burns
function lanternPost() {
  const img = new Img(16, 60), sh = new Shape(16, 60);
  sh.rect(3, 55, 10, 5, 1); sh.rect(5, 22, 6, 33, 2); sh.rect(4, 20, 8, 2, 1);
  render(img, sh, { 1: { R: M, b: 4, mode: 'box' }, 2: { R: M, b: 3, mode: 'box' } });
  const l = new Shape(16, 60); l.rect(2, 18, 12, 2, 1); l.rect(3, 7, 1, 11, 1); l.rect(12, 7, 1, 11, 1); l.poly([[2, 7], [14, 7], [8, 1]], 2); l.rect(7, 0, 2, 2, 1);
  render(img, l, { 1: { R: Bz, b: 4, mode: 'box' }, 2: { R: Bz, b: 4, mode: 'box' } });
  for (let y = 8; y < 18; y++) for (let x = 4; x < 12; x++) img.px(x, y, y > 14 ? Bz[2] : E.flame[x > 8 ? 1 : 0]);
  const f = candle(img, 7, 18, 4);
  return { img: done(img), flames: [f] };
}
// a long trough of white lilies
function lilyTrough() {
  const img = new Img(42, 28), sh = new Shape(42, 28);
  sh.rect(2, 16, 38, 10, 1); sh.rect(0, 14, 42, 3, 2); sh.rect(5, 26, 6, 2, 3); sh.rect(31, 26, 6, 2, 3);
  render(img, sh, { 1: { R: M, b: 3, mode: 'box' }, 2: { R: M, b: 4, mode: 'box' }, 3: { R: M, b: 3, mode: 'box' } });
  for (let k = 0; k < 9; k++) { const x = 4 + k * 4 + (k % 2), top = 2 + ((k * 5) % 7); for (let y = top + 3; y < 14; y++) img.px(x, y, Gr[y % 4 ? 3 : 2]); leaf(img, x + (k % 2 ? 2 : -2), 10 + (k % 3), k);
    if (k % 2 === 0) stamp(img, ['w.W', '.WW', 'wWW', '.x.'], { w: E.wax[1], W: E.wax[2], x: E.gold[3] }, x - 1, top); }
  for (let x = 6; x < 37; x += 10) for (let y = 18; y < 24; y++) img.px(x, y, M[2]);
  return done(img);
}
// ivy climbing the wall from a crack in the flags, spreading as it climbs
function ivy() {
  const img = new Img(34, 78), r = (k) => hash(k, 3, 17);
  const stems = [[[16, 78], [15, 60], [10, 44], [8, 26], [10, 8]], [[17, 78], [19, 58], [24, 40], [27, 22], [25, 10]], [[15, 66], [12, 62], [5, 56], [3, 48]], [[19, 50], [25, 52], [30, 46]]];
  for (const pts of stems) { const sh = new Shape(34, 78); sh.curve(pts, 1, 1); for (let y = 0; y < 78; y++) for (let x = 0; x < 34; x++) if (sh.get(x, y)) img.px(x, y, E.bark[x % 2 ? 3 : 2]); }
  let k = 0; for (const pts of stems) for (let i = 0; i + 1 < pts.length; i++) for (let t = 0; t < 1; t += 0.2) { const x = Math.round(lerp(pts[i][0], pts[i + 1][0], t) + (r(k) - 0.5) * 6), y = Math.round(lerp(pts[i][1], pts[i + 1][1], t)); if (y < 74) leaf(img, x, y, k, Gr, Lf, y < 30 ? 3 : 2); k++; }
  return outline(img, OL);
}
// a marble roundel: the bell in a wreath of laurel
function roundel() {
  const img = new Img(28, 28), sh = new Shape(28, 28); sh.ell(14, 14, 13, 13, 1); sh.ell(14, 14, 9.5, 9.5, 2);
  render(img, sh, { 1: { R: M, b: 4, mode: 'ball' }, 2: { R: M, b: 2, mode: 'flat' } });
  for (let a = 0; a < 16; a++) { const t = (a / 16) * Math.PI * 2, x = Math.round(14 + Math.cos(t) * 11), y = Math.round(14 + Math.sin(t) * 11); img.px(x, y, M[y < 14 || x > 14 ? 6 : 3]); img.px(x + (x > 14 ? 1 : -1), y + 1, M[3]); }
  const b = new Shape(28, 28); b.poly([[14, 6], [17, 8], [17, 14], [20, 19], [8, 19], [11, 14], [11, 8]], 1); b.rect(13, 19, 2, 3, 1);
  render(img, b, { 1: { R: M, b: 5, mode: 'cyl' } });
  return done(img);
}
// a memorial tablet on two corbels, a pediment over its lines
function epitaph() {
  const img = new Img(26, 34), sh = new Shape(26, 34);
  sh.poly([[1, 8], [13, 1], [25, 8]], 1); sh.rect(0, 8, 26, 2, 2); sh.rect(2, 10, 22, 18, 3); sh.rect(0, 28, 26, 2, 2); sh.rect(4, 30, 4, 4, 4); sh.rect(18, 30, 4, 4, 4);
  render(img, sh, { 1: { R: M, b: 4, mode: 'box', hi: 1 }, 2: { R: M, b: 5, mode: 'box' }, 3: { R: M, b: 4, mode: 'box' }, 4: { R: M, b: 3, mode: 'box' } });
  for (let r = 0; r < 5; r++) { const y = 13 + r * 3, w = r === 0 ? 12 : 16 - (r % 2) * 3; for (let x = 13 - (w >> 1); x < 13 + (w >> 1); x++) if ((x + r) % 4 !== 0) img.px(x, y, Bz[2]); }
  for (let x = 11; x < 15; x++) img.px(x, 5, M[3]);
  return done(img);
}
// a lavabo: a lion's mask spouting into a shell basin
function lavabo() {
  const img = new Img(24, 38), sh = new Shape(24, 38);
  sh.ell(12, 7, 7, 7, 1); sh.poly([[2, 26], [22, 26], [18, 33], [6, 33]], 2); sh.rect(1, 24, 22, 2, 3); sh.poly([[9, 33], [15, 33], [12, 38]], 3);
  render(img, sh, { 1: { R: M, b: 4, mode: 'ball' }, 2: { R: M, b: 4, mode: 'cylH', tone: (x) => (x % 4 === 0 ? -1 : 0) }, 3: { R: M, b: 4, mode: 'box' } });
  for (const [x, y] of [[9, 5], [10, 5], [14, 5], [15, 5]]) img.px(x, y, M[1]); for (const [x, y] of [[6, 2], [5, 6], [6, 10], [18, 2], [19, 6], [18, 10]]) { img.px(x, y, M[3]); }
  for (let x = 10; x < 15; x++) img.px(x, 11, M[1]);
  for (let y = 12; y < 24; y++) { img.px(12, y, GL[y % 4 < 2 ? 4 : 3]); img.px(13, y, GL[3]); } for (let x = 3; x < 21; x++) img.px(x, 24, GL[x % 6 < 2 ? 4 : 3]);
  return done(img);
}
// a niche in the wall, a little urn in it
function niche() {
  const img = new Img(24, 38), sh = new Shape(24, 38);
  for (let y = 0; y < 34; y++) for (let x = 0; x < 24; x++) { const d = archD(x, y, 12, 32, 18, 30, 0.5); if (d <= 0) sh.set(x, y, 2); else if (d < 3) sh.set(x, y, 1); }
  sh.rect(0, 32, 24, 3, 3); sh.rect(2, 35, 20, 3, 1);
  render(img, sh, { 1: { R: M, b: 4, mode: 'box', hi: 1 }, 2: { R: M, b: 1, mode: 'flat' }, 3: { R: M, b: 5, mode: 'box' } });
  for (let y = 3; y < 32; y++) for (let x = 3; x < 21; x++) if (archD(x, y, 12, 32, 18, 30, 0.5) > -1.5 && archD(x, y, 12, 32, 18, 30, 0.5) <= 0 && x < 12) img.px(x, y, M[0]);
  const u = new Shape(24, 38); u.turn(12, [[17, 2.5], [19, 3.5], [22, 5.5], [27, 5], [29, 3], [30, 2], [32, 3.5]], 1); render(img, u, { 1: { R: M, b: 4, mode: 'cyl' } });
  return done(img);
}
// a bronze lamp of three nozzles on chains from the vault
function lamp3() {
  const img = new Img(36, 50); chainV(img, 18, 0, 22, Bz); for (const s of [-1, 1]) chainS(img, 18, 22, 18 + s * 12, 36, Bz);
  const sh = new Shape(36, 50); sh.poly([[5, 36], [31, 36], [27, 41], [9, 41]], 1); sh.rect(3, 34, 6, 3, 2); sh.rect(27, 34, 6, 3, 2); sh.rect(15, 34, 6, 3, 2); sh.poly([[16, 41], [20, 41], [18, 47]], 1);
  render(img, sh, { 1: { R: Bz, b: 4, mode: 'cyl' }, 2: { R: Bz, b: 4, mode: 'box' } });
  for (let x = 8; x < 28; x++) img.px(x, 38, Bz[x % 4 ? 5 : 3]);
  return { img: outline(img, OL), flames: [[6, 34], [18, 34], [30, 34]] };
}
// wisteria hung from the vault: racemes of lilac and their leaves
function wisteria() {
  const img = new Img(42, 50), Sh = Z.shroud;
  for (let x = 2; x < 40; x++) { const y = Math.round(2 + Math.sin(x / 5) * 1.5); img.px(x, y, E.bark[2]); img.px(x, y + 1, E.bark[1]); }
  [[6, 30], [13, 44], [20, 26], [27, 40], [34, 32]].forEach(([x, len], k) => { for (let j = 0; j < len; j++) { const hw = Math.max(0, Math.round(3.2 * (1 - j / len))), y = 4 + j; for (let i = -hw; i <= hw; i++) { const c = (j + i * 2 + k) % 5 === 0 ? Sh[1] : i > 0 ? Sh[j < len * 0.4 ? 4 : 3] : Sh[2]; img.px(x + i, y, c); } } });
  for (let k = 0; k < 10; k++) leaf(img, 3 + k * 4, 5 + (k % 3), k, Gr, Lf, 2);
  return outline(img, OL);
}
// a bronze birdcage on a chain; the bird within
function birdcage() {
  const img = new Img(18, 52); chainV(img, 9, 0, 22, Bz);
  const sh = new Shape(18, 52); sh.ring(9, 32, 6, 7.5, 1, -Math.PI, 0); sh.rect(2, 32, 1, 16, 1); sh.rect(15, 32, 1, 16, 1); sh.rect(1, 47, 16, 3, 2); sh.rect(8, 22, 2, 3, 2);
  for (const x of [5, 9, 12]) sh.rect(x, 26, 1, 21, 1);
  render(img, sh, { 1: { R: Bz, b: 4, mode: 'box', hi: 0 }, 2: { R: Bz, b: 4, mode: 'box' } });
  stamp(img, ['.ab', 'aab', 'aab.', '.k.'], { a: E.wax[1], b: E.wax[2], k: I[3] }, 6, 40);
  for (let x = 3; x < 15; x++) img.px(x, 40 + 4, Bz[3]);
  return outline(img, OL);
}
// fallen marble: a cornice block, chips
function rubble() {
  const img = new Img(28, 9), sh = new Shape(28, 9);
  sh.poly([[1, 9], [2, 4], [10, 3], [12, 9]], 1); sh.poly([[13, 9], [14, 6], [19, 5], [20, 9]], 2); sh.rect(22, 7, 4, 2, 3);
  render(img, sh, { 1: { R: M, b: 4, mode: 'box' }, 2: { R: M, b: 3, mode: 'box' }, 3: { R: M, b: 4, mode: 'box' } });
  for (let x = 3; x < 10; x++) img.px(x, 6, M[3]);
  return done(img);
}
// grass come up between the flags, two daisies in it
function tuft() {
  const img = new Img(26, 11);
  for (const [x, h, s] of [[3, 6, 1], [5, 9, -1], [7, 7, 1], [10, 5, 0], [15, 8, 1], [17, 10, -1], [19, 6, 1], [22, 7, -1]]) for (let j = 0; j < h; j++) img.px(x + Math.round((j / h) * s * 2), 10 - j, Gr[j > h - 3 ? 5 : j > 2 ? 4 : 3]);
  for (const [x, y] of [[6, 1], [17, 0]]) stamp(img, ['.w.', 'wyw', '.w.'], { w: E.wax[2], y: E.gold[4] }, x - 1, y);
  return outline(img, OL);
}
// a low fern at the foot of the arcade
function fern() {
  const img = new Img(26, 14);
  for (const [ex, ey] of [[1, 8], [5, 2], [12, 0], [19, 2], [24, 7], [8, 5], [17, 4]]) { const n = 16; for (let k = 0; k <= n; k++) { const t = k / n, x = Math.round(lerp(13, ex, t)), y = Math.round(lerp(13, ey, t) - Math.sin(t * Math.PI) * 3); img.px(x, y, Gr[t > 0.6 ? 4 : 3]); if (k % 3 === 1 && t > 0.2) { img.px(x, y + 1, Lf[3]); img.px(x + (ex > 13 ? 1 : -1), y - 1, Gr[x > 13 ? 4 : 3]); } } }
  return outline(img, OL);
}

export const bake = () => decoPack([
  { k: 'bust', at: 'floor', paint: bust },
  { k: 'tomb', at: 'floor', paint: tomb, weight: 0.7 },
  { k: 'brokenStatue', at: 'floor', paint: brokenStatue },
  { k: 'angel', at: 'floor', paint: angel, weight: 0.7 },
  { k: 'sundial', at: 'floor', paint: sundial, weight: 0.6 },
  { k: 'wellhead', at: 'floor', paint: wellhead, weight: 0.5 },
  { k: 'urnLid', at: 'floor', paint: urnLid, weight: 2 },
  { k: 'topiary', at: 'floor', paint: topiary, weight: 1.6 },
  { k: 'birdbath', at: 'floor', paint: birdbath, weight: 0.8 },
  { k: 'stele', at: 'floor', paint: stele, weight: 1.2 },
  { k: 'lion', at: 'floor', paint: lion, weight: 0.6 },
  { k: 'fallenColumn', at: 'floor', paint: fallenColumn, weight: 0.9 },
  { k: 'lanternPost', at: 'floor', paint: lanternPost, weight: 1.2, },
  { k: 'lilyTrough', at: 'floor', paint: lilyTrough, weight: 1 },
  { k: 'ivy', at: 'floor', paint: ivy, weight: 1.4 },
  { k: 'roundel', at: 'wall', paint: roundel },
  { k: 'epitaph', at: 'wall', paint: epitaph, weight: 1.3 },
  { k: 'lavabo', at: 'wall', paint: lavabo, weight: 0.7 },
  { k: 'niche', at: 'wall', paint: niche, weight: 1.2 },
  { k: 'lamp3', at: 'ceil', paint: lamp3, },
  { k: 'wisteria', at: 'ceil', paint: wisteria, weight: 1.3 },
  { k: 'birdcage', at: 'ceil', paint: birdcage, weight: 0.7 },
  { k: 'rubble', at: 'floor', layer: 'front', paint: rubble },
  { k: 'tuft', at: 'floor', layer: 'front', paint: tuft, weight: 1.5 },
  { k: 'fern', at: 'floor', layer: 'front', paint: fern },
  ...MORE,
], { density: { floor: 14, wall: 6, ceil: 2, front: 5 } });
