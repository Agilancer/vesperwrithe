// Still more of the Marble Cloister (tools/art/deco/cloister.mjs takes this list in after MORE): thirty pieces for the
// back of the room and thirty for the front layer. The back: the Warden's own statue and the work of the masons who
// keep it (a block half cut, a barrow, a ladder), the garth's trees and water, a lectern, a shrine, the house's arms,
// glass and lamps, bats in the vault. The front, drawn over the hero: small things on the flags (a puddle, leaves, a
// dropped helm, doves, a sleeping cat, the masons' tools) and short things high under the vault (roots, a nest, bells).
// Same marble, bronze and moss as the rest of the cloister; one light, upper right; master ramps only.
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, candle, leaf, bellG, ivyMass, idx, E, Z, lerp, archD, hash } from './_brush.mjs';

const M = E.marble, Gr = E.grass, Lf = E.leaf, Bz = E.bronze, I = E.iron, GL = E.glass, VG = E.verdigris, Go = E.gold, Cp = E.carpet, Sh = Z.shroud,
  Wd = E.wood, Bk = E.bark, Wx = E.wax, Ea = E.earth, Tc = Z.rust, Wa = E.water, OL = M[0];
const done = (img) => outline(img, OL);
const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o }), cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o }), cylH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o }),
  ball = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o }), flat = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });
const px2 = (img, x, y, c) => { img.px(x, y, c); img.px(x + 1, y, c); };                           // a two-pixel dab
const cl2 = (img, x, y, c0, c1) => { img.px(x, y, c1); img.px(x + 1, y, c1); img.px(x, y + 1, c0); img.px(x + 1, y + 1, c0); };   // a 2 x 2 cluster, lit top
// a lathe-turned thing lying on its side: profile r(t) along an axis from (x0, y0) tilted by a; banded from the top
function lying(img, x0, y0, a, len, r, R, b, inner) { const ca = Math.cos(a), sa = Math.sin(a);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const dx = x + 0.5 - x0, dy = y + 0.5 - y0, t = dx * ca + dy * sa, q = -dx * sa + dy * ca; if (t < 0 || t > len) continue; const rr = r(t); if (rr <= 0 || Math.abs(q) > rr) continue;
    const v = q / rr, c = inner && inner(t, q, rr); img.px(x, y, c || idx(R, b + (v < -0.75 ? 1 : v < -0.25 ? 2 : v < 0.2 ? 1 : v < 0.7 ? 0 : -1))); } }
// a mass of foliage: 2 x 2 leaf clusters inside a shape test, three tones lit from the upper right, shade gaps as clusters
function foliage(img, x0, y0, x1, y1, inside, seed, R0 = Gr, R1 = Lf, b = 3) {
  for (let y = y0; y < y1; y += 2) for (let x = x0; x < x1; x += 2) { const ox = (y >> 1) % 2, X = x + ox; if (!inside(X + 1, y + 1)) continue; const h = hash(X >> 1, y >> 1, seed), u = (X - x0) / (x1 - x0), v = (y - y0) / (y1 - y0);
    let t = b + (u > 0.55 ? 1 : 0) + (v < 0.35 ? 1 : 0) - (v > 0.75 ? 1 : 0) - (u < 0.2 ? 1 : 0);
    if (h < 0.16) { cl2(img, X, y, R1[1], R1[2]); continue; } if (h > 0.84) t += 1;
    cl2(img, X, y, idx(R0, t - 1), idx(R0, t)); } }

// ================================================================ the back of the room
// the Warden himself: a knight in marble on his plinth, both hands on the pommel of a sword stood point-down before him
function warden() {
  const img = new Img(32, 88), sh = new Shape(32, 88);
  sh.rect(2, 80, 28, 8, 1); sh.rect(4, 77, 24, 3, 2);                                                    // plinth, its mould
  sh.rect(9, 60, 5, 17, 3); sh.rect(18, 60, 5, 17, 3); sh.rect(8, 73, 7, 4, 4); sh.rect(17, 73, 8, 4, 4);   // greaves, sabatons
  sh.poly([[7, 62], [25, 62], [23, 36], [9, 36]], 5);                                                    // the surcoat to the knee
  sh.rect(9, 24, 14, 13, 6);                                                                              // the breast
  sh.ell(8, 25, 4.5, 4, 7); sh.ell(24, 25, 4.5, 4, 7);                                                   // pauldrons
  sh.rect(5, 27, 4, 12, 8); sh.rect(23, 27, 4, 12, 8);                                                   // the arms down to the hands
  sh.rect(11, 11, 10, 12, 9); sh.ell(16, 11, 5, 5, 9); sh.rect(12, 22, 8, 2, 10);                         // a great helm, its gorget
  sh.poly([[14, 6], [18, 6], [17, 1], [15, 1]], 11);                                                     // a crest
  render(img, sh, { 1: box(M, 3), 2: box(M, 4), 3: cyl(M, 3), 4: box(M, 4, { hi: 1 }), 5: cyl(M, 3), 6: box(M, 4, { hi: 1 }), 7: ball(M, 4), 8: cyl(M, 3), 9: cyl(M, 4), 10: box(M, 3), 11: box(M, 4, { hi: 1 }) });
  for (let x = 12; x < 21; x++) img.px(x, 15, x < 14 || x > 18 ? M[1] : M[0]); for (let y = 16; y < 21; y++) { img.px(16, y, M[2]); }   // the sight, the ridge
  for (const [x, y] of [[13, 18], [19, 18]]) cl2(img, x - 1, y, M[1], M[2]);                              // breaths
  for (const [x0, n] of [[12, 22], [16, 24], [20, 20]]) for (let k = 0; k < n; k++) img.px(x0 + (k > n * 0.7 ? (x0 < 16 ? -1 : 1) : 0), 39 + k, M[k > n - 4 ? 2 : 2]);   // folds of the surcoat
  bellG(img, 16, 41, M, 4); for (let x = 11; x < 22; x++) img.px(x, 37, M[2]);                            // the bell on his breast, a belt
  // the sword: grip in his hands at the waist, the blade down to the plinth
  const s = new Shape(32, 88); s.rect(15, 33, 2, 5, 1); s.rect(10, 38, 12, 2, 2); s.poly([[14, 40], [18, 40], [17, 74], [16, 76], [15, 74]], 3); s.ell(16, 32, 1.6, 1.6, 2);
  render(img, s, { 1: box(M, 3), 2: box(M, 5, { hi: 1 }), 3: box(M, 4, { hi: 0 }) });
  for (let y = 41; y < 73; y++) img.px(17, y, M[6]);                                                      // the edge takes the light
  for (const x of [6, 25]) cl2(img, x, 37, M[3], M[5]);                                                   // the gauntlets folded on the pommel side
  for (let x = 6; x < 27; x += 7) for (let y = 82; y < 86; y++) img.px(x, y, M[2]);
  return done(img);
}
// a block of marble half cut: the Warden's head and shoulders come out of the rough stone; the mallet left against it
function sculptBlock() {
  const img = new Img(36, 50), sh = new Shape(36, 50);
  sh.poly([[3, 50], [3, 26], [6, 22], [11, 24], [13, 21], [24, 21], [27, 23], [31, 20], [33, 25], [33, 50]], 1);   // the rough block
  sh.rect(11, 14, 14, 9, 2); sh.ell(18, 15, 7, 4, 2);                                                   // shoulders begun
  sh.rect(14, 4, 9, 10, 3); sh.ell(18.5, 5, 4.5, 4, 3);                                                  // the helm, finished
  render(img, sh, { 1: { R: M, b: 3, mode: 'flat' }, 2: cyl(M, 4), 3: cyl(M, 4) });
  // the rough faces: big chisel facets, each a cluster lit on its top-right, the block's east side in light
  for (let y = 20; y < 50; y += 3) for (let x = 3; x < 33; x += 4) { const ox = ((y / 3) | 0) % 2 ? 2 : 0, X = x + ox, h = hash(X, y, 11); if (!img.a(X, y) || !img.a(X + 2, y + 2)) continue;
    const t = 3 + (X > 22 ? 1 : 0) + (y < 26 ? 1 : 0) - (y > 44 ? 1 : 0); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) if (sh.get(X + i, y + j) === 1) img.px(X + i, y + j, idx(M, t + (j === 0 && i > 0 ? 1 : j === 2 ? -1 : 0) + (h < 0.3 ? -1 : 0))); }
  for (let y = 20; y < 50; y++) for (let x = 30; x < 33; x++) if (sh.get(x, y) === 1) img.px(x, y, M[x === 32 ? 5 : 4]);
  for (let x = 15; x < 22; x++) img.px(x, 8, x < 17 || x > 19 ? M[1] : M[0]); img.px(18, 10, M[2]); img.px(18, 11, M[2]);   // the sight, the ridge
  for (const [x, y] of [[12, 20], [16, 19], [22, 20]]) cl2(img, x, y, M[2], M[3]);                         // tool marks where the stone meets the work
  // a mallet leaning on the block's foot, a chisel stuck in its shoulder
  const t = new Shape(36, 50); t.line(30, 49, 26, 38, 1, 2); t.poly([[22, 33], [29, 31], [31, 37], [24, 39]], 2); t.line(6, 19, 9, 12, 3, 1);
  render(img, t, { 1: box(Wd, 3, { hi: 1 }), 2: box(Wd, 3), 3: box(I, 4, { hi: 1 }) });
  return done(img);
}
// a two-tiered fountain: a wide basin, a turned shaft, a bowl over it brimming, a pine cone on top, water falling
function fountain() {
  const img = new Img(42, 56), sh = new Shape(42, 56);
  sh.rect(1, 44, 40, 12, 1); sh.rect(0, 41, 42, 3, 2);                                                   // the basin and its rim
  sh.turn(21, [[27, 2.5], [30, 3.5], [33, 2.5], [38, 2.5], [41, 4]], 3);                                  // the shaft
  sh.poly([[7, 19], [35, 19], [30, 25], [24, 27], [18, 27], [12, 25]], 4); sh.rect(6, 17, 30, 2, 5);     // the bowl, its lip
  sh.turn(21, [[13, 1.5], [15, 1.5], [17, 2.5]], 3); sh.ell(21, 9.5, 3, 4.5, 6);                          // the cone on its stalk
  render(img, sh, { 1: box(M, 3), 2: box(M, 5), 3: cyl(M, 4), 4: cylH(M, 4), 5: box(M, 5), 6: ball(M, 4) });
  for (let y = 6; y < 14; y++) for (let x = 18; x < 25; x++) if (img.a(x, y) && ((x + (y >> 1)) % 3 === 0) && y % 2 === 0) { img.px(x, y, M[2]); }   // the cone's scales
  for (const x0 of [5, 22]) { for (let y = 46; y < 54; y++) { img.px(x0, y, M[2]); img.px(x0 + 14, y, M[4]); } for (let x = x0; x < x0 + 15; x++) { img.px(x, 46, M[2]); img.px(x, 54, M[4]); } }
  // water: the brim of the bowl, curtains falling from its lip, the surface of the basin
  for (let x = 7; x < 35; x++) img.px(x, 17, GL[x % 6 < 2 ? 4 : 3]);
  for (const [x, s2] of [[7, -1], [34, 1]]) for (let y = 19; y < 41; y++) { const xx = x + s2 * Math.round(Math.sqrt(y - 19) * 0.9); img.px(xx, y, GL[(y >> 1) % 3 === 0 ? 4 : 3]); img.px(xx - s2, y, GL[2]); }
  for (let x = 2; x < 40; x++) img.px(x, 41, GL[(x + 2) % 7 < 2 ? 4 : 3]);
  return done(img);
}
// a masons' wooden ladder stood against the wall, a rag tied to a rung and a bucket of mortar hung from another
function ladder() {
  const img = new Img(22, 72), sh = new Shape(22, 72);
  sh.line(4, 71, 6, 1, 1, 2); sh.line(17, 71, 15, 1, 1, 2);
  for (let y = 7; y < 70; y += 8) sh.rect(Math.round(5 + (70 - y) / 35), y, Math.round(11 - (70 - y) / 18), 2, 2);
  render(img, sh, { 1: box(Wd, 3, { hi: 1, tone: (x, y) => (hash(x, y >> 2, 3) < 0.15 ? -1 : 0) }), 2: box(Wd, 3) });
  const b = new Shape(22, 72); b.poly([[12, 42], [20, 42], [19, 51], [13, 51]], 1); render(img, b, { 1: cyl(Wd, 2) });   // the bucket
  for (let x = 13; x < 20; x++) { img.px(x, 44, I[x > 17 ? 4 : 2]); img.px(x, 49, I[x > 17 ? 4 : 2]); img.px(x, 42, Z.bone[x > 16 ? 2 : 1]); }
  cord(img, 12, 41, 15, 38, I, 2); cord(img, 20, 41, 16, 38, I, 2);
  stamp(img, ['xXX.', 'xxXx', '.xX.', '.xx.', '..x.'], { x: Sh[1], X: Sh[2] }, 4, 24);                      // the rag
  return done(img);
}
// a marble bench, its slab on two scrolled ends carved as lion's paws
function bench() {
  const img = new Img(46, 20), sh = new Shape(46, 20);
  sh.rect(0, 5, 46, 4, 1);                                                                                 // the seat slab
  for (const x of [3, 33]) { sh.poly([[x, 9], [x + 10, 9], [x + 9, 15], [x + 10, 20], [x, 20], [x + 1, 15]], 2); }
  render(img, sh, { 1: box(M, 4), 2: box(M, 3) });
  for (const x of [3, 33]) { sphere(img, x + 5, 11.5, 2.5, M, 4); img.px(x + 5, 11, M[2]); img.px(x + 6, 12, M[2]); for (const t of [1, 4, 7]) { img.px(x + t + 1, 18, M[2]); img.px(x + t + 1, 19, M[1]); } }   // the scrolls, the claws
  for (let x = 1; x < 45; x++) img.px(x, 7, M[3]);
  for (let x = 4; x < 30; x++) if (x % 5) img.px(x + 5, 4, x % 2 ? Gr[3] : Gr[2]);                         // moss along its back edge (in pairs)
  return done(img);
}
// a lemon tree in a terracotta pot, its fruit hanging gold
function lemonTree() {
  const img = new Img(28, 52), sh = new Shape(28, 52);
  sh.poly([[7, 41], [21, 41], [19, 52], [9, 52]], 1); sh.rect(5, 38, 18, 3, 2);
  render(img, sh, { 1: cyl(Tc, 1), 2: box(Tc, 2) });
  for (let x = 9; x < 20; x++) img.px(x, 45, Tc[0]);
  const t = new Shape(28, 52); t.rect(13, 22, 2, 16, 1); t.line(14, 26, 8, 20, 1, 1); t.line(14, 24, 20, 18, 1, 1); render(img, t, { 1: cyl(Bk, 3) });
  foliage(img, 1, 1, 27, 27, (x, y) => ((x - 14) / 13) ** 2 + ((y - 13) / 12.5) ** 2 + hash(x >> 2, y >> 2, 4) * 0.25 < 1.05, 5);
  for (const [x, y] of [[6, 16], [17, 20], [21, 10], [10, 7], [12, 21]]) stamp(img, ['.Gg', 'Ggg', 'ggd'], { G: Go[4], g: Go[3], d: Go[2] }, x, y);
  return done(img);
}
// a gargoyle crouched on a block: bat wings folded, horns, clawed hands on its knees, the mouth open on the east
function gargoyle() {
  const img = new Img(30, 42), sh = new Shape(30, 42);
  sh.rect(2, 33, 26, 9, 1); sh.rect(0, 31, 30, 2, 2);
  sh.poly([[4, 31], [3, 20], [6, 9], [10, 5], [12, 14], [11, 31]], 3);                                    // the folded wing
  sh.poly([[9, 31], [8, 22], [12, 15], [19, 14], [22, 20], [22, 31]], 4);                                 // the crouched body
  sh.ell(20, 26, 5, 5, 5);                                                                                 // the knee
  sh.ell(20, 12, 5.5, 5, 6); sh.poly([[22, 13], [28, 12], [28, 17], [22, 18]], 7);                         // the head, the snout
  sh.poly([[16, 8], [15, 2], [18, 6]], 8); sh.poly([[21, 7], [23, 1], [24, 7]], 8);                         // horns
  sh.rect(22, 29, 6, 2, 9); sh.rect(15, 29, 5, 2, 9);                                                       // claws on the block's edge
  render(img, sh, { 1: box(M, 3), 2: box(M, 4), 3: box(M, 2, { hi: 1 }), 4: cylH(M, 4), 5: ball(M, 4), 6: ball(M, 3), 7: box(M, 4, { hi: 1 }), 8: box(M, 4, { hi: 1 }), 9: box(M, 4, { hi: 1 }) });
  for (let k = 0; k < 3; k++) for (let j = 0; j < 14 - k * 3; j++) img.px(5 + k * 2, 12 + k * 3 + j, M[k % 2 ? 1 : 3]);                // the wing's fingers
  for (let x = 23; x < 28; x++) img.px(x, 15, M[0]); img.px(24, 16, M[6]); img.px(26, 16, M[6]);                                   // the open mouth, fangs
  px2(img, 21, 11, M[1]);                                                                                                           // the eye
  for (const x of [16, 18, 23, 25, 27]) img.px(x, 30, M[2]);
  for (let x = 5; x < 26; x += 7) for (let y = 35; y < 40; y++) img.px(x, y, M[2]);
  return done(img);
}
// a bronze brazier on three curled legs, coals in its bowl; it burns
function brazier() {
  const img = new Img(24, 40), sh = new Shape(24, 40);
  sh.curve([[12, 26], [6, 30], [4, 36], [2, 40]], 1, 2); sh.curve([[12, 26], [18, 30], [20, 36], [22, 40]], 1, 2); sh.rect(11, 26, 2, 14, 1);
  sh.poly([[1, 17], [23, 17], [19, 24], [15, 26], [9, 26], [5, 24]], 2); sh.rect(0, 15, 24, 2, 3);
  render(img, sh, { 1: box(Bz, 3, { hi: 1 }), 2: cylH(Bz, 4), 3: box(Bz, 5) });
  for (let x = 4; x < 20; x += 4) for (let y = 19; y < 23; y++) if (img.a(x, y)) img.px(x, y, Bz[2]);
  for (const x of [2, 10, 19]) { sphere(img, x + 1, 38.5, 1.6, Bz, 4); }
  for (let x = 2; x < 22; x += 2) { const h = hash(x, 1, 9); cl2(img, x, 13, Cp[0], h < 0.4 ? Cp[2] : Cp[1]); }   // coals, a step down
  return { img: done(img), flames: [[12, 13]] };
}
// a wooden barrow of the masons, marble pieces in it, its wheel to the west
function barrow() {
  const img = new Img(42, 24), sh = new Shape(42, 24);
  sh.line(14, 12, 41, 8, 1, 2); sh.line(24, 16, 26, 23, 1, 2);                                              // the handles, a leg
  sh.poly([[9, 6], [33, 6], [30, 15], [13, 15]], 2);                                                        // the tray
  render(img, sh, { 1: box(Wd, 3, { hi: 1 }), 2: box(Wd, 3) });
  for (let x = 10; x < 33; x++) img.px(x, 6, Wd[5]); for (const x of [16, 23]) for (let y = 7; y < 15; y++) img.px(x, y, Wd[2]);
  const p = new Shape(42, 24); p.poly([[11, 6], [13, 1], [19, 0], [21, 6]], 1); p.poly([[20, 6], [22, 2], [28, 3], [30, 6]], 2); render(img, p, { 1: box(M, 4), 2: box(M, 3) });
  const w = new Shape(42, 24); w.ring(8.5, 17, 4, 6.4, 1); w.ell(8.5, 17, 1.5, 1.5, 2); w.line(8.5, 12, 8.5, 22, 3); w.line(4, 17, 13, 17, 3);
  render(img, w, { 1: box(Wd, 3, { hi: 1 }), 2: ball(I, 3), 3: box(Wd, 2, { hi: 0, lo: 0 }) });
  for (let a = 0; a < 6.28; a += 0.5) img.px(Math.round(8.5 + Math.cos(a) * 6), Math.round(17 + Math.sin(a) * 6), Math.sin(a) < -0.2 || Math.cos(a) > 0.5 ? I[4] : I[2]);   // the iron tyre
  return done(img);
}
// a mourner: a hooded figure in a heavy cowl, head bowed, the face lost in its dark, hands joined in the long sleeves
function mourner() {
  const img = new Img(26, 58), sh = new Shape(26, 58);
  sh.rect(1, 50, 24, 8, 1); sh.rect(0, 48, 26, 2, 2);
  sh.poly([[3, 48], [5, 32], [7, 21], [19, 21], [21, 32], [23, 48]], 3);                                  // the robe, falling wide
  sh.ell(13, 15, 6.5, 7.5, 4); sh.poly([[9, 10], [12, 2], [15, 9]], 4);                                     // the hood, its peak
  sh.poly([[13, 9], [19, 11], [20, 17], [18, 21], [16, 22]], 5);                                           // the hood drawn forward over the bowed head
  sh.poly([[14, 16], [18, 15], [18, 20], [16, 22], [13, 21]], 6);                                           // the dark under it, where the face is
  sh.poly([[10, 25], [20, 25], [21, 31], [11, 31]], 7);                                                     // the sleeves, joined
  render(img, sh, { 1: box(M, 3), 2: box(M, 4), 3: cyl(M, 3), 4: ball(M, 3), 5: cyl(M, 4), 6: flat(M, 0), 7: cylH(M, 4) });
  for (const [x0, n] of [[7, 17], [10, 18], [13, 17], [16, 18], [19, 16]]) for (let k = 0; k < n; k++) img.px(x0 + (k > n * 0.65 ? (x0 < 13 ? -1 : 1) : 0), 32 + k, M[x0 > 14 ? 4 : 2]);   // long folds to the hem
  for (const [x0, n] of [[8, 16], [14, 15], [20, 14]]) for (let k = 0; k < n; k++) img.px(x0 + (k > n * 0.65 ? (x0 < 13 ? -1 : 1) : 0), 33 + k, M[x0 > 14 ? 5 : 3]);
  for (let x = 11; x < 21; x++) img.px(x, 28, M[2]); img.px(16, 31, M[2]);                                  // where the sleeves meet
  for (let y = 21; y < 26; y++) { img.px(8, y, M[2]); img.px(18, y, M[4]); }                                // the cowl's fall on the shoulders
  for (let x = 5; x < 22; x += 6) for (let y = 52; y < 56; y++) img.px(x, y, M[2]);
  return done(img);
}
// all that is left of a statue on its plinth: two sandalled feet broken off above the ankle, one stepping forward
function plinthFeet() {
  const img = new Img(32, 36), sh = new Shape(32, 36);
  sh.rect(2, 22, 28, 14, 1); sh.rect(0, 19, 32, 3, 2);
  sh.poly([[4, 19], [4, 8], [6, 6], [9, 7], [11, 6], [11, 14], [14, 15], [16, 17], [16, 19]], 3);            // the west foot, square on
  sh.poly([[17, 19], [17, 11], [19, 9], [21, 10], [23, 9], [23, 14], [27, 15], [30, 17], [30, 19]], 4);     // the east foot, stepping forward
  render(img, sh, { 1: box(M, 3), 2: box(M, 4), 3: cylH(M, 4), 4: cylH(M, 4) });
  for (const [x, y] of [[5, 7], [6, 6], [8, 7], [10, 6], [18, 10], [19, 9], [21, 10], [22, 9]]) img.px(x, y, M[7]);   // the fresh breaks take the light
  for (const [x, y] of [[7, 8], [20, 11]]) px2(img, x, y, M[2]);
  for (let x = 4; x < 11; x++) img.px(x, 12, M[2]); for (let x = 17; x < 23; x++) img.px(x, 13, M[2]);            // sandal straps round the ankle
  for (const [a, b2] of [[[11, 16], [14, 17]], [[23, 16], [27, 17]]]) { img.px(a[0], a[1], M[2]); img.px(a[0] + 1, a[1], M[2]); img.px(b2[0], b2[1], M[2]); }
  for (const x of [13, 15]) img.px(x, 18, M[2]); for (const x of [26, 28]) img.px(x, 18, M[2]);                   // toes
  for (let r = 0; r < 3; r++) for (let x = 6 + r; x < 26 - r; x++) if ((x * 3 + r) % 5 > 1) img.px(x, 25 + r * 3, M[2]);   // its name, worn away
  for (const [x, w2] of [[1, 5], [24, 6]]) for (let i = 0; i < w2; i++) img.px(x + i, 34 + (i % 2), Gr[i % 2 ? 3 : 2]);
  return done(img);
}
// a cypress, a dark flame of a tree, in a square marble tub
function cypress() {
  const img = new Img(20, 72), sh = new Shape(20, 72);
  sh.rect(3, 62, 14, 10, 1); sh.rect(2, 60, 16, 2, 2); render(img, sh, { 1: box(M, 3), 2: box(M, 4) });
  for (let y = 62; y < 71; y++) { img.px(6, y, M[2]); img.px(13, y, M[2]); }
  img.px(9, 59, Bk[2]); img.px(10, 59, Bk[3]);
  foliage(img, 1, 0, 19, 59, (x, y) => { const v = y / 59, hw = 8 * Math.sin(Math.min(1, v * 1.15 + 0.02) * Math.PI * 0.55) * (v > 0.85 ? 0.85 : 1); return Math.abs(x - 10) < hw + (hash(x >> 1, y >> 2, 6) - 0.5) * 1.5; }, 7, Gr, Lf, 2);
  return done(img);
}
// the hand of a colossus stood upright on its broken wrist among the rubble, palm out, fingers raised
function colossusHand() {
  const img = new Img(34, 48), sh = new Shape(34, 48);
  sh.poly([[1, 48], [3, 42], [9, 40], [25, 40], [31, 43], [33, 48]], 1);                                     // rubble round the wrist
  sh.rect(11, 33, 13, 9, 2);                                                                                  // the wrist
  sh.poly([[9, 21], [25, 21], [26, 30], [23, 35], [12, 35], [9, 30]], 3);                                     // the palm
  sh.rect(9, 7, 4, 15, 4); sh.ell(11, 7.5, 2, 2, 4); sh.rect(13, 3, 4, 19, 5); sh.ell(15, 3.5, 2, 2, 5);     // the fingers, each its own part
  sh.rect(17, 5, 4, 17, 4); sh.ell(19, 5.5, 2, 2, 4); sh.rect(21, 10, 4, 12, 5); sh.ell(23, 10.5, 2, 2, 5);
  sh.poly([[10, 31], [5, 26], [3, 19], [5, 17], [7, 19], [11, 25]], 6);                                       // the thumb, out to the west
  render(img, sh, { 1: box(M, 3), 2: cyl(M, 3), 3: box(M, 4, { hi: 1 }), 4: cyl(M, 4), 5: cyl(M, 4), 6: cyl(M, 4) });
  for (let x = 12; x < 23; x++) { const h = hash(x >> 1, 1, 5); img.px(x, 40, M[h < 0.5 ? 6 : 5]); img.px(x, 41, M[h < 0.5 ? 5 : 4]); }   // the break at the wrist
  for (const [x, y] of [[9, 13], [13, 11], [17, 12], [21, 15], [9, 18], [13, 17], [17, 17], [21, 19]]) px2(img, x + 1, y, M[2]);   // the knuckle creases
  for (let k = 0; k < 6; k++) { img.px(13 + k, 27 + Math.round(k * 0.4), M[3]); img.px(14 + k, 31 - Math.round(k * 0.3), M[3]); }   // lines of the palm
  img.px(6, 22, M[2]); img.px(7, 23, M[2]);
  for (const [x, y] of [[4, 44], [5, 44], [26, 45], [27, 45], [28, 46]]) img.px(x, y, M[2]);
  for (let i = 0; i < 8; i++) img.px(2 + i, 47, Gr[i % 3 ? 3 : 2]);
  return done(img);
}
// a wayside shrine: a gabled box on a post, a candle burning in its niche, the bell under its gable
function shrine() {
  const img = new Img(20, 58), sh = new Shape(20, 58);
  sh.rect(5, 54, 10, 4, 1); sh.rect(7, 28, 6, 26, 2); sh.rect(3, 25, 14, 3, 3);
  sh.rect(3, 10, 14, 15, 4); sh.poly([[0, 11], [10, 1], [20, 11]], 5);
  render(img, sh, { 1: box(M, 3), 2: box(M, 3), 3: box(M, 5), 4: box(M, 4), 5: box(M, 4, { hi: 1 }) });
  for (let y = 0; y < 25; y++) for (let x = 5; x < 15; x++) { const d = archD(x, y, 10, 23, 4.5, 11, 0.5); if (d <= 0) img.px(x, y, d > -1 && x < 10 ? M[0] : M[1]); }
  bellG(img, 10, 3, M, 2);
  const f = candle(img, 9, 23, 4);
  for (let y = 23; y < 25; y++) for (let x = 5; x < 15; x++) img.px(x, y, M[5]);
  for (let x = 1; x < 20; x++) if (img.a(x, 11 - Math.round(Math.abs(x - 10) * 1) + 0)) {}
  return { img: done(img), flames: [f] };
}
// a pear trained flat on the wall in tiers (an espalier), its fruit ripe
function espalier() {
  const img = new Img(46, 64), sh = new Shape(46, 64);
  sh.rect(22, 10, 3, 54, 1);
  for (const [y, w2] of [[16, 15], [30, 19], [44, 21]]) { sh.rect(23 - w2, y, w2, 2, 1); sh.rect(24, y, w2, 2, 1); sh.rect(23 - w2, y - 4, 2, 4, 1); sh.rect(22 + w2, y - 4, 2, 4, 1); }
  render(img, sh, { 1: box(Bk, 3, { hi: 1 }) });
  for (const [y, w2] of [[16, 15], [30, 19], [44, 21]]) for (let x = 23 - w2; x < 24 + w2; x += 3) { const k = (x * 7 + y) % 4; leaf(img, x + 1, y - 2, k, Gr, Lf, x > 23 ? 4 : 3); if (k % 2) leaf(img, x, y + 3, k + 1, Gr, Lf, 2); }
  for (let y = 4; y < 12; y += 3) leaf(img, 23 + (y % 2 ? 1 : -1), y, y, Gr, Lf, 4);
  for (const [x, y] of [[8, 19], [17, 33], [33, 19], [39, 47], [6, 47], [28, 33]]) stamp(img, ['.s.', 'pPP', 'pPP', '.p.'], { s: Bk[3], p: Gr[4], P: Go[3] }, x, y);
  const m = new Shape(46, 64); m.poly([[14, 64], [18, 61], [29, 61], [32, 64]], 1); render(img, m, { 1: box(Ea, 3) });
  return done(img);
}
// a bronze lectern: an eagle on a turned shaft bears an open book on its spread wings
function lectern() {
  const img = new Img(30, 56), sh = new Shape(30, 56);
  sh.poly([[5, 56], [9, 51], [21, 51], [25, 56]], 1); sh.turn(15, [[26, 1.5], [29, 2.5], [31, 1.5], [44, 1.5], [46, 3], [48, 2], [51, 3.5]], 2);
  sh.ell(15, 24, 3.5, 3, 3);                                                                                // the globe it stands on
  sh.ell(16, 17, 6, 4, 4); sh.poly([[20, 15], [24, 11], [27, 12], [26, 16], [22, 18]], 4);                 // the eagle's body, its neck
  sh.ell(25, 11, 2.5, 2.5, 5); sh.poly([[26, 10], [30, 11], [27, 14]], 6);                                  // the head, the hooked beak
  sh.poly([[3, 12], [18, 3], [22, 7], [13, 16], [4, 17]], 7);                                               // the wing raised behind, the book's rest
  render(img, sh, { 1: box(Bz, 3), 2: cyl(Bz, 4), 3: ball(Bz, 4), 4: cylH(Bz, 4), 5: ball(Bz, 4), 6: box(Bz, 5, { hi: 1 }), 7: box(Bz, 3, { hi: 1 }) });
  for (let k = 0; k < 4; k++) for (let j = 0; j < 6; j++) img.px(5 + k * 3 + Math.floor(j / 2), 12 + j - k, Bz[k % 2 ? 2 : 4]);     // feathers on the wing
  // the book lying open on the wing's slope: its leaves, the cover's edge
  const b = new Shape(30, 56); b.poly([[2, 10], [17, 1], [21, 4], [6, 13]], 1); b.poly([[6, 13], [21, 4], [22, 5], [7, 14]], 2); render(img, b, { 1: flat(Wx, 2), 2: flat(Cp, 2) });
  for (let k = 0; k < 4; k++) for (let i = 0; i < 4; i++) img.px(5 + k * 3 + i, 10 - k * 2 - Math.round(i * 0.55) - 0, Wx[1]);
  for (let s = 0; s < 6; s++) img.px(10 + s * 0.4, 8 - s * 0.6 + 2, Wx[0]);
  px2(img, 24, 10, Bz[1]);
  return done(img);
}

// --- the wall
// the arms of the house carved in marble: the bell on a shield, two keys crossed behind it, scrolled mantling
function escutcheon() {
  const img = new Img(30, 36), sh = new Shape(30, 36);
  sh.line(3, 3, 27, 33, 3, 2); sh.line(27, 3, 3, 33, 3, 2); sh.ell(3, 3, 2.5, 2.5, 4); sh.ell(27, 3, 2.5, 2.5, 4);   // the keys' shafts and bows
  sh.rect(1, 30, 6, 2, 4); sh.rect(23, 30, 6, 2, 4);
  sh.poly([[7, 6], [23, 6], [23, 20], [20, 27], [15, 31], [10, 27], [7, 20]], 1);                           // the shield
  sh.ell(5, 12, 3, 4, 2); sh.ell(25, 12, 3, 4, 2); sh.ell(5, 22, 2.5, 3, 2); sh.ell(25, 22, 2.5, 3, 2);     // mantling scrolls
  render(img, sh, { 1: box(M, 4), 2: ball(M, 4), 3: box(M, 4, { hi: 1 }), 4: box(M, 4, { hi: 1 }) });
  for (let y = 7; y < 30; y++) for (let x = 8; x < 23; x++) if (sh.get(x, y) === 1 && sh.get(x + 1, y) !== 1) img.px(x, y, M[6]);
  for (let y = 7; y < 30; y++) for (let x = 8; x < 23; x++) if (sh.get(x, y) === 1 && sh.get(x - 1, y) !== 1) img.px(x, y, M[2]);
  bellG(img, 15, 10, M, 5); for (let y = 10; y < 18; y++) if (img.a(11, y)) {}
  for (const [cx, cy] of [[3, 3], [27, 3]]) cl2(img, cx - 1, cy - 1, M[2], M[1]);
  return done(img);
}
// a bronze sconce: a shaped back plate, a scrolled arm, a drip pan, the candle burning
function sconce() {
  const img = new Img(16, 30), sh = new Shape(16, 30);
  sh.poly([[1, 6], [4, 2], [7, 6], [7, 24], [4, 29], [1, 24]], 1);                                         // the back plate
  sh.curve([[7, 20], [12, 21], [13, 17], [11, 15]], 2, 2);                                                   // the arm
  sh.rect(8, 13, 8, 2, 3); sh.rect(11, 15, 2, 2, 2);
  render(img, sh, { 1: box(Bz, 3, { hi: 1 }), 2: box(Bz, 4, { hi: 1 }), 3: box(Bz, 5) });
  sphere(img, 4, 15, 1.8, Bz, 4); for (let y = 7; y < 23; y += 15) px2(img, 3, y, Bz[2]);
  const f = candle(img, 11, 13, 6);
  return { img: done(img), flames: [f] };
}
// a fragment of fresco left on the wall: a saint's head in a gilt halo, the plaster flaked away round it
function fresco() {
  const img = new Img(34, 32), sh = new Shape(34, 32);
  sh.poly([[2, 6], [8, 1], [16, 3], [24, 0], [32, 5], [33, 14], [30, 22], [32, 29], [22, 31], [14, 28], [6, 31], [1, 24], [3, 15]], 1);
  render(img, sh, { 1: flat(Z.bone, 1, { tone: (x, y) => (hash(x >> 1, y >> 1, 21) < 0.18 ? -1 : 0) }) });
  for (let y = 0; y < 32; y++) for (let x = 0; x < 34; x++) if (sh.get(x, y) && (!sh.get(x + 1, y) || !sh.get(x, y - 1))) img.px(x, y, Wx[0]);   // the plaster's broken edge takes the light
  for (let y = 0; y < 32; y++) for (let x = 0; x < 34; x++) { const d = Math.hypot(x + 0.5 - 17, y + 0.5 - 13); if (sh.get(x, y) && d < 10 && d >= 8) img.px(x, y, Go[d < 9 ? 2 : 1]); }   // the halo
  const f = new Shape(34, 32); f.ell(17, 13, 5, 6.5, 1); f.poly([[11, 9], [14, 5], [21, 5], [23, 10], [22, 14], [20, 9], [14, 9], [12, 15]], 2); f.poly([[8, 31], [10, 23], [14, 20], [20, 20], [25, 23], [27, 31]], 3);
  render(img, f, { 1: ball(E.hall, 4), 2: box(Ea, 3, { hi: 1 }), 3: cyl(Cp, 1) });
  px2(img, 14, 12, E.hall[2]); px2(img, 18, 12, E.hall[2]); img.px(17, 15, E.hall[3]); img.px(16, 17, E.hall[3]); img.px(17, 17, E.hall[3]);
  for (let x = 13; x < 22; x++) img.px(x, 22, Go[2]);
  for (const [x, y] of [[26, 25], [27, 26], [5, 27], [6, 28]]) img.px(x, y, Z.bone[0]);
  return outline(img, OL);
}
// a frieze panel: the Warden in relief, his halberd raised before the bell of the house
function relief() {
  const img = new Img(46, 28), sh = new Shape(46, 28);
  sh.rect(0, 0, 46, 3, 1); sh.rect(0, 25, 46, 3, 1); sh.rect(1, 3, 44, 22, 2);
  render(img, sh, { 1: box(M, 5), 2: flat(M, 2) });
  const k = new Shape(46, 28);
  k.ell(15, 7.5, 2.5, 3, 1); k.rect(12, 10, 6, 8, 2); k.poly([[11, 18], [19, 18], [19, 24], [11, 24]], 3); k.rect(12, 22, 2, 3, 3); k.rect(16, 22, 2, 3, 3);
  k.poly([[6, 12], [11, 11], [11, 19], [8, 21], [6, 18]], 4);                                                  // his shield
  k.line(21, 3, 21, 24, 5, 1); k.poly([[19, 4], [24, 5], [22, 8], [20, 7]], 6); k.rect(18, 13, 4, 2, 2);      // the halberd, his hand on it
  k.turn(34, [[7, 2], [10, 3], [14, 4], [18, 6], [19, 6]], 7); k.rect(33, 5, 2, 2, 7); k.ell(34, 20.5, 1.2, 1.2, 7);   // the bell
  render(img, k, { 1: ball(M, 4), 2: cyl(M, 4), 3: cyl(M, 3), 4: box(M, 4, { hi: 1 }), 5: flat(M, 5), 6: box(M, 5, { hi: 1 }), 7: cyl(M, 4) });
  // the relief's shadow on the ground behind it, to the lower west
  const src = new Uint32Array(img.d); for (let y = 3; y < 25; y++) for (let x = 1; x < 45; x++) if (k.get(x, y) === 0 && k.get(x + 1, y - 1)) img.px(x, y, M[1]);
  for (let x = 2; x < 44; x += 4) { img.px(x, 1, M[3]); img.px(x + 1, 1, M[3]); img.px(x, 26, M[3]); img.px(x + 1, 26, M[3]); }
  return done(img);
}
// a rose window: a marble wheel of tracery, blue glass between its spokes, a red heart, trefoils at the rim
function roseWindow() {
  const img = new Img(36, 36), c = 17.5;
  for (let y = 0; y < 36; y++) for (let x = 0; x < 36; x++) { const dx = x + 0.5 - c, dy = y + 0.5 - c, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), sp = Math.abs(((a / (Math.PI / 4)) % 1 + 1) % 1 - 0.5);
    if (d > 17.5) continue;
    if (d > 15) { img.px(x, y, M[dx - dy > 4 ? 5 : dx - dy < -4 ? 2 : 4]); continue; }                       // the moulded rim
    if (d < 4) { img.px(x, y, d > 2.8 ? M[dx > 0 ? 5 : 3] : E.glassR[d < 1.5 ? 3 : 2]); continue; }        // the hub, its red heart
    if (sp * d < 0.9 || (d > 12 && d < 13.2)) { img.px(x, y, M[dx > 0 && dy < 0 ? 5 : 3]); continue; }      // the spokes, the inner ring
    const t = (dy < 0 ? 1 : 0) + (d > 13 ? 0 : 1) + (sp < 0.25 ? 0 : 1); img.px(x, y, GL[1 + t]); }
  for (let k = 0; k < 8; k++) { const a = (k + 0.5) * Math.PI / 4, x = Math.round(c + Math.cos(a) * 14 - 0.5), y = Math.round(c + Math.sin(a) * 14 - 0.5); cl2(img, x, y, E.glassR[1], E.glassR[2]); }
  return done(img);
}
// a small window barred with iron, the dark of a cell behind it
function grille() {
  const img = new Img(24, 32), sh = new Shape(24, 32);
  for (let y = 0; y < 29; y++) for (let x = 0; x < 24; x++) { const d = archD(x, y, 12, 27, 11.5, 27, 0.5); if (d <= 0) sh.set(x, y, d > -3 ? 1 : 2); }
  sh.rect(0, 27, 24, 3, 3); sh.rect(2, 30, 20, 2, 1);
  render(img, sh, { 1: box(M, 4, { hi: 1 }), 2: flat(E.deep, 0), 3: box(M, 5) });
  for (let y = 4; y < 27; y++) for (let x = 3; x < 21; x++) if (sh.get(x, y) === 2 && x < 9 && y > 10) img.px(x, y, E.deep[1]);
  for (const x of [7, 11, 15]) for (let y = 3; y < 27; y++) if (sh.get(x, y) === 2 || sh.get(x, y) === 1) { img.px(x, y, I[3]); img.px(x + 1, y, I[y % 6 < 2 ? 5 : 4]); }
  for (const y of [11, 20]) for (let x = 3; x < 21; x++) if (sh.get(x, y)) { img.px(x, y, I[4]); img.px(x, y + 1, I[2]); }
  for (const x of [7, 11, 15]) { img.px(x, 2, I[4]); img.px(x + 1, 1, I[5]); }
  return done(img);
}
// a trophy of arms: two halberds crossed behind a kite shield of the Warden's guard, the bell on it in gilt
function trophy() {
  const img = new Img(36, 40), sh = new Shape(36, 40);
  sh.line(4, 38, 30, 6, 1, 2); sh.line(32, 38, 6, 6, 1, 2);                                                 // the shafts
  sh.poly([[28, 2], [34, 1], [35, 7], [31, 9], [29, 6]], 2); sh.poly([[30, 6], [33, 12], [29, 10]], 2);    // axe heads, spikes
  sh.poly([[8, 2], [2, 1], [1, 7], [5, 9], [7, 6]], 2); sh.poly([[6, 6], [3, 12], [7, 10]], 2);
  sh.poly([[11, 9], [25, 9], [25, 20], [18, 34], [11, 20]], 3);                                             // the shield
  render(img, sh, { 1: box(Wd, 3, { hi: 1 }), 2: box(I, 4, { hi: 1 }), 3: box(Cp, 1, { hi: 1 }) });
  for (let y = 9; y < 34; y++) for (let x = 11; x < 26; x++) if (sh.get(x, y) === 3 && (sh.get(x - 1, y) !== 3 || sh.get(x + 1, y) !== 3 || y === 9)) img.px(x, y, I[sh.get(x + 1, y) !== 3 ? 5 : 3]);   // its iron rim
  bellG(img, 18, 13, Go, 1);
  return done(img);
}
// a corbel carved as a grotesque head, cheeks puffed, holding up a moulded block with its brow
function corbel() {
  const img = new Img(24, 26), sh = new Shape(24, 26);
  sh.rect(0, 0, 24, 3, 1); sh.rect(2, 3, 20, 4, 2);
  sh.poly([[4, 7], [20, 7], [21, 14], [17, 22], [12, 25], [7, 22], [3, 14]], 3);
  render(img, sh, { 1: box(M, 5), 2: box(M, 4), 3: ball(M, 4) });
  sphere(img, 6.5, 16, 3, M, 4); sphere(img, 17.5, 16, 3, M, 4);                                                  // the cheeks
  for (const x of [7, 15]) { cl2(img, x, 10, M[1], M[1]); img.px(x + 1, 10, M[2]); }                             // deep eyes under the brow
  for (let x = 6; x < 18; x++) img.px(x, 8, M[x > 12 ? 6 : 5]);                                                  // the brow
  for (let y = 11; y < 17; y++) { img.px(12, y, M[5]); img.px(11, y, M[3]); }                                      // the nose
  for (let x = 9; x < 15; x++) { img.px(x, 19, M[0]); img.px(x, 20, M[1]); }                                     // the mouth
  img.px(10, 18, M[6]); img.px(13, 18, M[6]);
  return done(img);
}

// --- the vault
// a censer on its chain, its pierced dome lid, a thread of smoke going up from it
function censer() {
  const img = new Img(16, 46); chainV(img, 8, 0, 28, Bz);
  const sh = new Shape(16, 46); sh.ell(8, 34, 3.5, 3, 1); sh.ell(8, 39, 5, 4, 2); sh.rect(6, 42, 4, 3, 3); sh.rect(7, 29, 2, 3, 3);
  render(img, sh, { 1: ball(Bz, 4), 2: ball(Bz, 4), 3: box(Bz, 3) });
  for (const [x, y] of [[6, 34], [9, 33], [5, 38], [8, 38], [11, 38]]) img.px(x, y, E.flame[1]);
  for (let x = 3; x < 13; x++) img.px(x, 36, Bz[6]);
  for (let k = 0; k < 10; k++) { const y = 31 - k * 2, x = 11 + Math.round(Math.sin(k * 0.9) * 1.5); if (k > 1) { img.px(x, y, E.mist[k > 6 ? 0 : 1]); img.px(x + 1, y, E.mist[0]); } }
  return outline(img, OL, { only: (x, y) => y > 28 });
}
// a corona of bronze: a hoop of candles on three chains from a ring
function corona() {
  const img = new Img(48, 42); chainV(img, 24, 0, 12, Bz); for (const s of [-1, 0, 1]) chainS(img, 24, 12, 24 + s * 20, 32, Bz);
  const sh = new Shape(48, 42); sh.ell(24, 34, 22, 3.5, 1); sh.ell(24, 34, 19, 1.8, 0); sh.rect(22, 37, 4, 4, 2);
  render(img, sh, { 1: box(Bz, 4, { hi: 1 }), 2: box(Bz, 3) });
  for (let x = 3; x < 46; x += 3) if (img.a(x, 37)) img.px(x, 37, Bz[2]);
  const flames = [5, 15, 24, 33, 43].map((x) => candle(img, x, x === 24 ? 31 : 32, 4));
  return { img: outline(img, OL, { only: (x, y) => y > 26 }), flames };
}
// a pierced lantern like a star, its light through the holes
function starLantern() {
  const img = new Img(20, 46); chainV(img, 10, 0, 18, Bz);
  const sh = new Shape(20, 46); sh.poly([[10, 18], [14, 24], [19, 30], [14, 35], [10, 42], [6, 35], [1, 30], [6, 24]], 1); sh.rect(9, 42, 2, 3, 2);
  render(img, sh, { 1: box(Bz, 3, { hi: 1, tone: (x, y) => (x > 10 && y < 30 ? 1 : 0) }), 2: box(Bz, 4) });
  for (const [x, y] of [[9, 24], [5, 29], [13, 29], [9, 33], [9, 38], [16, 30]]) cl2(img, x, y, E.flame[2], E.flame[3]);
  for (let x = 2; x < 19; x++) if (img.a(x, 30)) img.px(x, 30, Bz[5]);
  return outline(img, OL, { only: (x, y) => y > 16 });
}
// three bats asleep in the vault, wrapped in their wings, hanging head down by their feet
function bats() {
  const img = new Img(34, 20), D = Z.dirt;
  for (const [x, h] of [[6, 16], [17, 13], [28, 15]]) { const sh = new Shape(34, 20);
    sh.rect(x - 2, 0, 1, 2, 1); sh.rect(x + 2, 0, 1, 2, 1);                                                 // the feet on the vault
    sh.poly([[x - 3, 2], [x + 4, 2], [x + 5, h * 0.55], [x + 2, h - 3], [x - 1, h - 3], [x - 4, h * 0.55]], 2);   // the wrapped wings
    sh.ell(x + 0.5, h - 2.5, 2.5, 2, 3); sh.rect(x - 2, h - 2, 1, 3, 4); sh.rect(x + 2, h - 2, 1, 3, 4);       // the head, its ears pointing down
    render(img, sh, { 1: box(D, 2), 2: cyl(D, 2), 3: ball(D, 3), 4: box(D, 3) });
    for (let y = 4; y < h - 4; y++) { img.px(x, y, D[1]); } for (let y = 3; y < h * 0.5; y++) img.px(x + 3, y, D[1]);   // the wing bones folded
    img.px(x - 1, h - 3, D[4]); img.px(x + 1, h - 3, D[4]); }                                                // the thumbs' claws
  return done(img);
}
// a lamp of glass in three bronze cords: oil in the bowl, the wick floating, alight
function oilLamp() {
  const img = new Img(18, 42); for (const x of [3, 9, 15]) cord(img, 9, 0, x, 30, Bz, 3);
  const sh = new Shape(18, 42); sh.rect(1, 29, 16, 2, 1); render(img, sh, { 1: box(Bz, 4) });
  const g = new Img(18, 42); glassVesselLike(g, 9, [[31, 7], [33, 8], [36, 7], [39, 4], [41, 2]], E.gold, 34); img.blit ? img.blit(g, 0, 0) : 0;
  for (let y = 0; y < 42; y++) for (let x = 0; x < 18; x++) if (g.a(x, y)) img.px(x, y, g.get(x, y));
  return { img: outline(img, OL, { only: (x, y) => y > 27 }), flames: [[9, 34]] };
}
// a glass bowl turned about cx (pts as Shape.turn), liquid from row fillTo down
function glassVesselLike(img, cx, pts, liq, fillTo) { const sh = new Shape(img.w, img.h); sh.turn(cx, pts, 1);
  for (let y = 0; y < img.h; y++) { let x0 = -1, x1 = -1; for (let x = 0; x < img.w; x++) if (sh.get(x, y)) { if (x0 < 0) x0 = x; x1 = x; } if (x0 < 0) continue;
    for (let x = x0; x <= x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0 + 1), edge = x === x0 || x === x1; img.px(x, y, y >= fillTo ? (edge ? liq[1] : liq[u > 0.6 && u < 0.85 ? 3 : 2]) : edge ? GL[x === x1 ? 4 : 2] : u > 0.6 && u < 0.85 ? GL[4] : GL[1]); } } }
// a pendant boss of the vault: a green man's face carved in marble, leaves coming out of his mouth and brow
function pendantBoss() {
  const img = new Img(26, 30), sh = new Shape(26, 30);
  sh.rect(4, 0, 18, 3, 1); sh.ell(13, 13, 8, 9, 2);
  render(img, sh, { 1: box(M, 4), 2: ball(M, 4) });
  const L = new Shape(26, 30);                                                                                 // leaves: fanned on the brow, a beard out of the mouth
  for (const [x, y, a] of [[5, 6, -1], [9, 3, 0], [17, 3, 0], [21, 6, 1]]) L.poly([[x, y + 4], [x - 2 + a * 2, y], [x + 3 + a * 2, y + 1], [x + 3, y + 5]], 1);
  L.poly([[9, 18], [17, 18], [20, 23], [16, 29], [13, 26], [10, 29], [6, 23]], 2);
  render(img, L, { 1: box(M, 4, { hi: 1 }), 2: box(M, 4, { hi: 1 }) });
  for (const [x0, y0] of [[10, 19], [13, 19], [16, 19]]) for (let k = 0; k < 7; k++) img.px(x0 + (x0 < 13 ? -Math.floor(k / 3) : x0 > 13 ? Math.floor(k / 3) : 0), y0 + k, M[2]);   // the leaf ribs
  for (const x of [8, 15]) { cl2(img, x, 10, M[0], M[1]); img.px(x + 2, 10, M[1]); }                         // deep eyes
  for (let x = 7; x < 20; x++) img.px(x, 9, M[x > 13 ? 6 : 5]);                                              // the brow
  for (let y = 11; y < 16; y++) { img.px(13, y, M[6]); img.px(12, y, M[3]); }                                 // the nose
  for (let x = 10; x < 17; x++) img.px(x, 17, M[0]);                                                          // the mouth the leaves come from
  for (const [x, y] of [[7, 23], [18, 22], [12, 27]]) px2(img, x, y, Gr[2]);                                  // moss in the carving
  return done(img);
}

// ================================================================ the front layer (drawn over the hero)
// a rain puddle between the flags, the vault's light lying in it
function puddle() {
  const img = new Img(36, 5);
  for (let y = 0; y < 5; y++) for (let x = 0; x < 36; x++) { const u = (x + 0.5 - 18) / 17.5, v = (y + 0.5 - 2.5) / 2.5 + (x > 22 ? 0.25 : 0); if (u * u + v * v > 1) continue;
    const edge = u * u + v * v > 0.62; img.px(x, y, edge ? (y < 2 ? M[2] : Wa[1]) : y === 1 && x > 8 && x < 26 ? Wa[3] : y === 2 && x > 12 && x < 22 ? GL[2] : Wa[2]); }
  for (let x = 13; x < 19; x++) img.px(x, 2, GL[3]);
  return done(img);
}
// fallen leaves blown into a drift against the wall
function leaves() {
  const img = new Img(34, 9), C = [[Tc, 2], [Tc, 1], [Go, 2], [Wd, 3], [Tc, 3]];
  for (let k = 0; k < 40; k++) { const u = hash(k, 1, 31), v = hash(k, 2, 31), x = Math.round(2 + u * 29), top = 8 - Math.sin(u * Math.PI) * 6, y = Math.round(lerp(top, 7, v)); const [R, b] = C[k % 5];
    stamp(img, k % 2 ? ['.Ab', 'aab'] : ['Ab.', 'aaB'], { A: idx(R, b + 1), a: idx(R, b), b: idx(R, b - 1), B: idx(R, b + 1) }, x - 1, y - 1); }
  return done(img);
}
// a great helm of the Warden's guard, dropped on the flags, tipped on its side
function helm() {
  const img = new Img(20, 15), sh = new Shape(20, 15);
  sh.poly([[2, 15], [1, 6], [4, 2], [12, 1], [17, 3], [19, 8], [19, 15]], 1); sh.rect(9, 0, 3, 3, 2);
  render(img, sh, { 1: cyl(Z.helm, 3), 2: box(Z.helm, 3) });
  for (let x = 3; x < 18; x++) { img.px(x, 7, Z.helm[0]); } for (const x of [5, 12]) img.px(x, 6, Z.helm[0]);           // the sight
  for (let y = 2; y < 15; y++) img.px(10, y, Z.helm[y < 7 ? 5 : 4]);                                                     // the ridge
  for (const [x, y] of [[13, 10], [15, 10], [13, 12], [15, 12]]) img.px(x, y, Z.helm[0]);                                 // breaths
  for (const [x, y] of [[4, 12], [5, 12], [6, 13]]) img.px(x, y, Z.rust[1]);
  return done(img);
}
// a sword driven into the flags, a little aslant: guard, a wrapped grip, the pommel
function sword() {
  const img = new Img(12, 30), sh = new Shape(12, 30);
  sh.poly([[5, 11], [7, 11], [8, 30], [5, 30]], 1); sh.rect(1, 9, 10, 2, 2); sh.rect(5, 3, 2, 6, 3); sh.ell(6, 2, 1.8, 1.8, 4);
  render(img, sh, { 1: box(I, 4, { hi: 0 }), 2: box(Bz, 4, { hi: 1 }), 3: box(Wd, 2), 4: ball(Bz, 4) });
  for (let y = 12; y < 30; y++) img.px(6, y, I[5]); for (let y = 4; y < 9; y += 2) px2(img, 5, y, Wd[3]);
  for (const [x, y] of [[3, 29], [4, 29], [9, 29], [10, 29]]) img.px(x, y, M[2]);
  return done(img);
}
// a marble wing broken from an angel, lying on the flags, its feathers in long rows
function wing() {
  const img = new Img(34, 15), sh = new Shape(34, 15);
  sh.poly([[1, 15], [3, 9], [8, 5], [16, 2], [25, 1], [31, 3], [33, 8], [29, 12], [20, 13], [12, 15]], 1);
  render(img, sh, { 1: cylH(M, 4) });
  for (let r = 0; r < 4; r++) for (let k = 0; k < 7; k++) { const x = 6 + k * 4 + r, y = 5 + r * 2 + (k < 2 ? 2 - k : 0); if (img.a(x, y) && img.a(x + 2, y + 1)) { img.px(x, y, M[2]); img.px(x + 1, y, M[2]); img.px(x + 2, y + 1, M[3]); } }   // rows of feathers
  for (let y = 9; y < 15; y++) { const h = hash(1, y >> 1, 4); img.px(2 + (y > 12 ? -1 : 0), y, M[h < 0.5 ? 6 : 5]); img.px(3 + (y > 12 ? -1 : 0), y, M[5]); }   // the break
  return done(img);
}
// a ring of toadstools come up in a crack
function mushrooms() {
  const img = new Img(18, 11), H = E.hall;
  for (const [x, h, w] of [[4, 7, 3], [9, 10, 4], [14, 6, 3]]) { const sh = new Shape(18, 11); sh.rect(x - 1, 11 - h + 2, 2, h - 2, 1); sh.ell(x, 11 - h + 1.5, w, 2, 2); render(img, sh, { 1: cyl(Wx, 0), 2: ball(H, 4) });
    img.px(x + 1, 11 - h + 1, H[6]); img.px(x - 1, 11 - h + 2, H[3]); }
  for (let x = 1; x < 17; x++) if (x % 3) img.px(x, 10, Gr[2]);
  return done(img);
}
// a gardener's watering can of copper, its long spout and rose
function wateringCan() {
  const img = new Img(22, 15), sh = new Shape(22, 15);
  sh.rect(6, 5, 10, 10, 1); sh.rect(5, 4, 12, 2, 2); sh.line(15, 11, 20, 4, 3, 2); sh.poly([[19, 2], [22, 3], [21, 6], [19, 5]], 4); sh.ring(10.5, 4, 3, 4.6, 5, -Math.PI, 0);
  render(img, sh, { 1: cyl(Tc, 2), 2: box(Tc, 3), 3: box(Tc, 2, { hi: 1 }), 4: box(Bz, 4, { hi: 1 }), 5: box(Tc, 3, { hi: 1 }) });
  for (let x = 6; x < 16; x++) img.px(x, 9, Tc[1]);
  return done(img);
}
// a heap of turned earth, a spade left standing in it
function spade() {
  const img = new Img(20, 26), sh = new Shape(20, 26);
  sh.poly([[0, 26], [4, 21], [10, 19], [16, 21], [20, 26]], 1);
  render(img, sh, { 1: box(Ea, 3, { tone: (x, y) => (hash(x >> 1, y >> 1, 3) < 0.25 ? -1 : 0) }) });
  const s = new Shape(20, 26); s.rect(10, 4, 2, 14, 1); s.ring(11, 3, 1.5, 3, 2, -Math.PI, 0); s.rect(8, 3, 6, 1, 2); s.poly([[8, 17], [14, 17], [14, 22], [11, 24], [8, 22]], 3);
  render(img, s, { 1: box(Wd, 3, { hi: 0 }), 2: box(Wd, 4), 3: box(I, 4, { hi: 1 }) });
  for (let y = 18; y < 22; y++) img.px(13, y, I[5]);
  for (const [x, y] of [[3, 23], [15, 22], [6, 21]]) cl2(img, x, y, Ea[2], Ea[4]);
  return done(img);
}
// votive candles on a low step of marble, wax run down it; three still burn
function votives() {
  const img = new Img(30, 12), sh = new Shape(30, 12);
  sh.rect(0, 8, 30, 4, 1); render(img, sh, { 1: box(M, 4) });
  const flames = [];
  [[3, 4], [8, 6], [13, 3], [18, 5], [24, 4]].forEach(([x, h], k) => { const f = candle(img, x, 8, h); if (k % 2 === 0) flames.push(f); else img.px(f[0], f[1], Wx[0]); });
  for (const [x, n] of [[4, 2], [9, 3], [19, 2], [25, 3]]) for (let j = 0; j < n; j++) img.px(x + (j > 1 ? 1 : 0), 8 + j, Wx[j ? 1 : 2]);   // runs of wax over the step's edge
  return { img: done(img), flames };
}
// a book fallen open on its face, the leaves fanned
function bookOpen() {
  const img = new Img(20, 7), sh = new Shape(20, 7);
  sh.poly([[0, 7], [3, 2], [10, 0], [17, 2], [20, 7]], 1); render(img, sh, { 1: box(Cp, 1, { hi: 1 }) });
  for (let x = 1; x < 19; x++) { img.px(x, 6, Wx[x % 3 ? 1 : 0]); img.px(x, 5, Wx[x < 10 ? 1 : 2]); }
  for (let y = 1; y < 5; y++) img.px(10, y, Cp[0]); for (let x = 4; x < 17; x += 6) px2(img, x, 3, Go[2]);
  return done(img);
}
// a clump of lavender, grey leaves and purple spikes
function lavender() {
  const img = new Img(26, 16), Lv = Z.helm;
  foliage(img, 2, 8, 24, 16, (x, y) => ((x - 13) / 11) ** 2 + ((y - 16) / 7) ** 2 < 1, 8, Z.flesh, Lf, 2);
  for (const [x, h] of [[5, 7], [8, 10], [11, 8], [14, 11], [17, 9], [20, 7], [23, 5]]) { for (let j = 0; j < h; j++) img.px(x, 10 - j + (h > 9 ? 0 : 1), j < 4 ? Z.flesh[2] : Sh[j > h - 3 ? 3 : 2]); for (let j = 4; j < h; j += 2) img.px(x + 1, 10 - j + (h > 9 ? 0 : 1), Sh[1]); }
  return done(img);
}
// two doves on the flags, one pecking
function doves() {
  const img = new Img(26, 11);
  stamp(img, ['....ww....', '...wWWk...', '..bwWWWw..', 'bbbwwWWWWw', '.bbwwwwWW.', '...p..p...'], { w: Wx[1], W: Wx[2], b: Z.bone[1], k: E.deep[1], p: Tc[2] }, 0, 5);
  stamp(img, ['..........', '.ww.......', 'WWkw......', 'wWWWwwbb..', '.wWWWwwbbb', '..pwwww...', '...p..p...'], { w: Wx[1], W: Wx[2], b: Z.bone[1], k: E.deep[1], p: Tc[2] }, 13, 4);
  img.px(15, 4, Tc[3]); img.px(6, 6, Tc[3]); img.px(7, 6, Tc[3]);
  return done(img);
}
// a terracotta pot smashed on the flags: curved shards, its earth spilled, the plant lying in it
function potShards() {
  const img = new Img(26, 11), sh = new Shape(26, 11);
  sh.poly([[0, 11], [3, 6], [8, 5], [12, 11]], 3);
  sh.poly([[9, 11], [11, 4], [16, 3], [19, 6], [17, 11]], 1); sh.poly([[19, 11], [21, 8], [25, 9], [24, 11]], 2);
  render(img, sh, { 1: cylH(Tc, 2), 2: box(Tc, 2), 3: box(Ea, 3) });
  for (let x = 11; x < 19; x++) if (img.a(x, 5)) img.px(x, 5, Tc[4]); for (let y = 4; y < 11; y++) img.px(16, y, Tc[0]);
  for (let k = 0; k < 4; k++) leaf(img, 2 + k * 2, 4 - (k % 2), k, Gr, Lf, 3); for (let x = 3; x < 9; x++) img.px(x, 6, Gr[2]);
  return done(img);
}
// a stack of new marble flags, ready to lay, one cracked across lying against it
function tileStack() {
  const img = new Img(24, 13), sh = new Shape(24, 13);
  for (let k = 0; k < 4; k++) sh.rect(1 + (k % 2), 10 - k * 3, 16, 3, 1 + (k % 2));
  sh.poly([[17, 13], [20, 3], [23, 4], [21, 13]], 3);
  render(img, sh, { 1: box(M, 4), 2: box(M, 3), 3: box(M, 4, { hi: 1 }) });
  for (let y = 3; y < 13; y++) img.px(19 + Math.round((13 - y) / 4), y, M[6]);
  for (let x = 18; x < 23; x++) img.px(x, 8 - (x > 20 ? 1 : 0), M[1]);
  return done(img);
}
// the masons' tools laid out on a cloth: a mallet, two chisels, a square of iron
function masonTools() {
  const img = new Img(28, 9), sh = new Shape(28, 9);
  sh.poly([[0, 9], [2, 5], [26, 5], [28, 9]], 1); render(img, sh, { 1: flat(Z.ragB, 2, { tone: (x) => (x % 5 === 0 ? -1 : 0) }) });
  const t = new Shape(28, 9); t.rect(2, 2, 6, 4, 1); t.rect(8, 3, 6, 2, 2); t.rect(15, 4, 5, 1, 3); t.rect(20, 3, 2, 2, 2); t.rect(14, 6, 4, 1, 3); t.rect(18, 5, 2, 2, 2); t.rect(22, 1, 1, 6, 4); t.rect(22, 6, 5, 1, 4);
  render(img, t, { 1: box(Wd, 3), 2: box(Wd, 3, { hi: 1 }), 3: box(I, 4, { hi: 1 }), 4: box(I, 3, { hi: 1 }) });
  return done(img);
}
// a coil of rope, its end loose across the flags
function ropeCoil() {
  const img = new Img(22, 8);
  for (let r = 0; r < 3; r++) for (let a = 0; a < 6.28; a += 0.12) { const x = Math.round(9 + Math.cos(a) * (8 - r * 2)), y = Math.round(4.5 + Math.sin(a) * (3 - r * 0.8)); img.px(x, y, idx(Wd, 3 + (Math.sin(a) < 0 ? 1 : 0) + (((a * 4) | 0) % 2) - (r === 2 ? 0 : 0))); }
  for (let x = 16; x < 22; x++) { img.px(x, 6 + (x > 19 ? 1 : 0), Wd[(x >> 1) % 2 ? 4 : 3]); }
  for (let x = 6; x < 13; x++) img.px(x, 4, Wd[1]);
  return done(img);
}
// a bronze lantern fallen on its side, a pane out of it, the candle cold
function lanternFallen() {
  const img = new Img(20, 12), sh = new Shape(20, 12);
  sh.rect(2, 2, 12, 10, 2); sh.poly([[14, 2], [19, 7], [14, 12]], 1); sh.rect(0, 3, 2, 8, 1);
  render(img, sh, { 1: box(Bz, 4, { hi: 1 }), 2: flat(GL, 1) });
  for (let x = 2; x < 14; x++) { img.px(x, 2, Bz[5]); img.px(x, 11, Bz[3]); } for (let y = 2; y < 12; y++) img.px(8, y, Bz[4]);
  for (let y = 3; y < 11; y++) for (let x = 9; x < 14; x++) img.px(x, y, E.deep[1]);                                     // the empty frame
  for (let x = 3; x < 8; x++) img.px(x, 4, GL[3]); px2(img, 4, 8, Wx[1]); px2(img, 4, 9, Wx[0]);
  return done(img);
}
// a gutter of marble along the walk, an iron grate over its drain
function drain() {
  const img = new Img(32, 6), sh = new Shape(32, 6);
  sh.rect(0, 1, 32, 5, 1); sh.rect(10, 2, 12, 3, 2); render(img, sh, { 1: box(M, 4), 2: flat(E.deep, 1) });
  for (let x = 11; x < 22; x += 2) { img.px(x, 2, I[4]); img.px(x, 3, I[3]); img.px(x, 4, I[2]); }
  for (let x = 1; x < 31; x++) img.px(x, 1, x > 9 && x < 23 ? M[5] : M[6]);
  return done(img);
}
// the cloister's black cat, asleep in a curl, its tail round its nose
function cat() {
  const img = new Img(24, 11), C = E.stone, sh = new Shape(24, 11);
  sh.ell(11, 7, 9, 4, 1); sh.ell(19, 6, 3.5, 3, 2); sh.poly([[17, 3], [18, 0], [20, 3]], 3); sh.poly([[20, 3], [22, 1], [22, 4]], 3);
  render(img, sh, { 1: cylH(C, 2), 2: ball(C, 2), 3: box(C, 2, { hi: 1 }) });
  for (let x = 3; x < 19; x++) img.px(x, 10 - (x > 15 ? 1 : 0), C[3]); for (let x = 3; x < 18; x++) img.px(x, 9 - (x > 15 ? 1 : 0), C[2]);   // the tail round its feet
  px2(img, 19, 6, C[0]); img.px(21, 7, E.hall[4]);
  return done(img);
}
// a laurel wreath laid on the flags, a wine ribbon through it
function wreath() {
  const img = new Img(22, 8);
  for (let a = 0; a < 6.28; a += 0.32) { const x = Math.round(11 + Math.cos(a) * 9 - 1), y = Math.round(4 + Math.sin(a) * 2.6 - 1), front = Math.sin(a) > 0; cl2(img, x, y, front ? Gr[3] : Lf[2], front ? Gr[4] : Gr[2]); }
  for (let x = 8; x < 14; x++) img.px(x, 6, Cp[2]); stamp(img, ['c.c', 'C.C', 'C..'], { c: Cp[2], C: Cp[1] }, 9, 6);
  return done(img);
}
// a pine-cone finial broken off a gate pier, lying on its side
function finial() {
  const img = new Img(22, 12);
  lying(img, 1, 6.5, 0, 20, (t) => (t < 3 ? 3.5 : t < 5 ? 2 : t < 15 ? 2.6 + Math.sin((t - 5) / 10 * Math.PI * 0.7) * 2.6 : 4.8 - (t - 15) * 0.95), M, 4);
  for (let x = 6; x < 20; x += 3) for (let y = 2; y < 12; y += 2) if (img.a(x, y) && img.a(x + 2, y)) { img.px(x + ((y >> 1) % 2), y, M[2]); img.px(x + 1 + ((y >> 1) % 2), y, M[2]); }   // the scales
  for (let y = 3; y < 10; y++) { img.px(1, y, M[5]); img.px(2, y, M[6]); }
  return done(img);
}
// a wooden bucket on its side, the water run out of it in a spill
function bucket() {
  const img = new Img(24, 10);
  for (let x = 11; x < 24; x++) { img.px(x, 9, Wa[(x >> 1) % 3 === 0 ? 3 : 2]); if (x > 13 && x < 21) img.px(x, 8, Wa[1]); }
  const sh = new Shape(24, 10); sh.poly([[1, 1], [11, 0], [12, 9], [2, 9]], 1); sh.ell(11.5, 4.5, 1.8, 4.6, 2); render(img, sh, { 1: cylH(Wd, 3), 2: flat(Wd, 1) });
  for (let y = 1; y < 10; y++) { img.px(4, y, I[2]); img.px(9, y, I[3]); }
  return done(img);
}
// a lute dropped on the flags: the pear of its body, the rose, the neck, its pegbox bent back
function lute() {
  const img = new Img(28, 11), sh = new Shape(28, 11);
  sh.ell(7, 5.5, 6.5, 5, 1); sh.poly([[7, 1], [15, 3], [15, 8], [7, 10]], 1); sh.rect(15, 4, 8, 3, 2); sh.poly([[23, 4], [27, 7], [26, 9], [23, 7]], 3);
  render(img, sh, { 1: cylH(Wd, 4), 2: box(Bk, 3, { hi: 1 }), 3: box(Wd, 3, { hi: 1 }) });
  sphere(img, 8, 5.5, 2, [Wd[0], Wd[1], Wd[1], Wd[2], Wd[2], Wd[3]], 1); img.px(3, 7, Wd[2]); img.px(4, 7, Wd[2]);
  for (let x = 2; x < 23; x++) img.px(x, 5, x > 6 && x < 10 ? Wd[1] : Wx[1]);
  return done(img);
}
// --- high under the vault (short, so nothing hangs low)
// a rag of a banner on the stub of its rod, torn ragged
function rag() {
  const img = new Img(20, 24), sh = new Shape(20, 24);
  sh.poly([[3, 3], [17, 3], [17, 13], [15, 19], [13, 15], [11, 23], [8, 16], [5, 20], [3, 14]], 1);
  render(img, sh, { 1: flat(Cp, 1, { tone: (x) => ((x - 3) % 6 < 2 ? -1 : (x - 3) % 6 > 3 ? 1 : 0) }) });
  for (const [x, y] of [[8, 8], [9, 8], [8, 9], [13, 11], [14, 11]]) img.px(x, y, 0);                                      // holes worn through
  for (let x = 4; x < 17; x++) img.px(x, 5, Go[1]); bellG(img, 11, 7, Go, 0);
  const r = new Shape(20, 24); r.rect(0, 1, 18, 2, 1); render(img, r, { 1: cylH(Bz, 4) }); sphere(img, 1, 2, 1.5, Bz, 4);
  return done(img);
}
// a chime of three little bells on a bronze bar
function chime() {
  const img = new Img(24, 20); chainV(img, 12, 0, 6, Bz);
  const sh = new Shape(24, 20); sh.rect(1, 6, 22, 2, 1); render(img, sh, { 1: box(Bz, 4) });
  for (const [x, h] of [[4, 0], [12, 3], [20, 1]]) { cord(img, x, 8, x, 9 + h, Bz, 3); const b = new Shape(24, 20); b.turn(x + 0.5, [[10 + h, 1.5], [12 + h, 2.5], [15 + h, 3.5], [16 + h, 3.5]], 1); render(img, b, { 1: cyl(Bz, 4) }); img.px(x, 17 + h > 19 ? 19 : 17 + h, Bz[2]); }
  return done(img);
}
// roots come down through a crack in the vault
function roots() {
  const img = new Img(36, 22);
  for (const [x0, ex, ey, w] of [[16, 10, 20, 2], [18, 24, 21, 2], [15, 3, 13, 1], [19, 33, 12, 1], [17, 17, 17, 1], [14, 7, 8, 1], [20, 28, 7, 1]]) { const sh = new Shape(36, 22); sh.curve([[x0, 1], [lerp(x0, ex, 0.4) + (ex > x0 ? -2 : 2), ey * 0.5], [ex, ey]], 1, w);
    for (let y = 0; y < 22; y++) for (let x = 0; x < 36; x++) if (sh.get(x, y)) img.px(x, y, Bk[w > 1 ? (x % 2 ? 4 : 3) : 3]); }
  for (let x = 10; x < 26; x++) { img.px(x, 0, Ea[3]); if (x > 12 && x < 23) img.px(x, 1, Ea[2]); }
  return done(img);
}
// a swallows' nest of mud under the vault, a parent on its rim
function nest() {
  const img = new Img(22, 14), sh = new Shape(22, 14);
  sh.poly([[2, 0], [18, 0], [17, 6], [12, 10], [7, 10], [3, 6]], 1); render(img, sh, { 1: cyl(Ea, 3, { tone: (x, y) => ((x + (y >> 1) * 2) % 4 === 0 ? -1 : 0) }) });
  stamp(img, ['..kk....', '.kkKkW..', 'kkkKKWWr', '..kkkk..', '....kk..', '.....k..'], { k: E.deep[2], K: E.deep[4], W: Wx[1], r: Tc[2] }, 13, 3);
  stamp(img, ['.k.k.', 'kWkWk'], { k: E.deep[3], W: Go[3] }, 6, 0);
  return done(img);
}
// a rib of the vault cracked, one stone of it dropped a hand's breadth and hanging there
function vaultChunk() {
  const img = new Img(30, 16), sh = new Shape(30, 16);
  sh.rect(0, 0, 30, 4, 1); sh.poly([[10, 3], [19, 3], [18, 12], [11, 11]], 2); sh.poly([[3, 4], [10, 4], [9, 7], [4, 6]], 3); sh.poly([[19, 4], [27, 4], [26, 6], [20, 7]], 3);
  render(img, sh, { 1: box(M, 4), 2: box(M, 4, { hi: 1 }), 3: box(M, 3) });
  for (let y = 4; y < 12; y++) img.px(10 + (y > 8 ? 1 : 0), y, M[1]); for (let y = 4; y < 12; y++) img.px(18, y, M[6]);
  for (const [x, y] of [[13, 1], [14, 2], [16, 1], [24, 2], [25, 1]]) img.px(x, y, M[1]);
  px2(img, 14, 14, M[3]); img.px(16, 15, M[2]);
  return done(img);
}
// herbs hung to dry from a rod: bunches of sage, tansy and lavender, tied with string
function herbs() {
  const img = new Img(32, 18), sh = new Shape(32, 18); sh.rect(0, 1, 32, 2, 1); render(img, sh, { 1: cylH(Wd, 3) });
  [[5, Z.flesh, 2], [13, Go, 2], [21, Sh, 2], [28, Gr, 3]].forEach(([x, R, b], k) => { cord(img, x, 3, x, 5, Wx, 0);
    for (let j = 0; j < 11; j++) { const hw = Math.round(1 + j * 0.3); for (let i = -hw; i <= hw; i++) img.px(x + i, 6 + j, idx(R, b + (i > 0 ? 1 : 0) - (j > 8 ? 1 : 0) + (hash(x + i >> 1, j >> 1, k) < 0.2 ? -1 : 0))); }
    for (let i = -1; i <= 1; i++) img.px(x + i, 6, Wx[1]); });
  return done(img);
}
// lime run through the vault's joints: short straws and drips of it, pale as the marble
function limeDrips() {
  const img = new Img(30, 14);
  for (let x = 0; x < 30; x++) { img.px(x, 0, M[3]); if (x % 7 < 4) img.px(x, 1, M[4]); }
  for (const [x, h] of [[3, 6], [8, 11], [10, 4], [16, 8], [22, 12], [25, 5]]) { for (let j = 1; j < h; j++) { img.px(x, j, M[j > h - 3 ? 6 : 5]); if (j < h * 0.5) img.px(x + 1, j, M[4]); } img.px(x, h, GL[4]); }
  return done(img);
}

export const MORE2 = [
  { k: 'warden', at: 'floor', paint: warden, weight: 0.9 },
  { k: 'sculptBlock', at: 'floor', paint: sculptBlock, weight: 0.7 },
  { k: 'fountain', at: 'floor', paint: fountain, weight: 0.6 },
  { k: 'ladder', at: 'floor', paint: ladder, weight: 0.5 },
  { k: 'bench', at: 'floor', paint: bench, weight: 0.9 },
  { k: 'lemonTree', at: 'floor', paint: lemonTree, weight: 0.9 },
  { k: 'gargoyle', at: 'floor', paint: gargoyle, weight: 0.8 },
  { k: 'brazier', at: 'floor', paint: brazier, weight: 0.8 },
  { k: 'barrow', at: 'floor', paint: barrow, weight: 0.5 },
  { k: 'mourner', at: 'floor', paint: mourner, weight: 0.7 },
  { k: 'plinthFeet', at: 'floor', paint: plinthFeet, weight: 0.7 },
  { k: 'cypress', at: 'floor', paint: cypress, weight: 0.8 },
  { k: 'colossusHand', at: 'floor', paint: colossusHand, weight: 0.5 },
  { k: 'shrine', at: 'floor', paint: shrine, weight: 0.7 },
  { k: 'espalier', at: 'floor', paint: espalier, weight: 0.5 },
  { k: 'lectern', at: 'floor', paint: lectern, weight: 0.6 },
  { k: 'escutcheon', at: 'wall', paint: escutcheon, weight: 1 },
  { k: 'sconce', at: 'wall', paint: sconce, weight: 1, lift: [3, 4] },
  { k: 'fresco', at: 'wall', paint: fresco, weight: 0.8, lift: [3, 5] },
  { k: 'relief', at: 'wall', paint: relief, weight: 0.8, lift: [3, 5] },
  { k: 'roseWindow', at: 'wall', paint: roseWindow, weight: 0.8, lift: [4, 6] },
  { k: 'grille', at: 'wall', paint: grille, weight: 0.7, lift: [3, 5] },
  { k: 'trophy', at: 'wall', paint: trophy, weight: 0.8, lift: [3, 5] },
  { k: 'corbel', at: 'wall', paint: corbel, weight: 0.7, lift: [4, 6] },
  { k: 'censer', at: 'ceil', paint: censer, weight: 0.8 },
  { k: 'corona', at: 'ceil', paint: corona, weight: 0.8 },
  { k: 'starLantern', at: 'ceil', paint: starLantern, weight: 0.8 },
  { k: 'bats', at: 'ceil', paint: bats, weight: 0.7 },
  { k: 'oilLamp', at: 'ceil', paint: oilLamp, weight: 0.7 },
  { k: 'pendantBoss', at: 'ceil', paint: pendantBoss, weight: 0.7 },
  { k: 'puddle', at: 'floor', layer: 'front', paint: puddle },
  { k: 'leaves', at: 'floor', layer: 'front', paint: leaves },
  { k: 'helm', at: 'floor', layer: 'front', paint: helm, weight: 0.7 },
  { k: 'sword', at: 'floor', layer: 'front', paint: sword, weight: 0.5 },
  { k: 'wing', at: 'floor', layer: 'front', paint: wing, weight: 0.8 },
  { k: 'mushrooms', at: 'floor', layer: 'front', paint: mushrooms, weight: 0.8 },
  { k: 'wateringCan', at: 'floor', layer: 'front', paint: wateringCan, weight: 0.6 },
  { k: 'spade', at: 'floor', layer: 'front', paint: spade, weight: 0.6 },
  { k: 'votives', at: 'floor', layer: 'front', paint: votives, weight: 0.8 },
  { k: 'bookOpen', at: 'floor', layer: 'front', paint: bookOpen, weight: 0.6 },
  { k: 'lavender', at: 'floor', layer: 'front', paint: lavender },
  { k: 'doves', at: 'floor', layer: 'front', paint: doves, weight: 0.8 },
  { k: 'potShards', at: 'floor', layer: 'front', paint: potShards, weight: 0.7 },
  { k: 'tileStack', at: 'floor', layer: 'front', paint: tileStack, weight: 0.6 },
  { k: 'masonTools', at: 'floor', layer: 'front', paint: masonTools, weight: 0.6 },
  { k: 'ropeCoil', at: 'floor', layer: 'front', paint: ropeCoil, weight: 0.6 },
  { k: 'lanternFallen', at: 'floor', layer: 'front', paint: lanternFallen, weight: 0.6 },
  { k: 'drain', at: 'floor', layer: 'front', paint: drain, weight: 0.7 },
  { k: 'cat', at: 'floor', layer: 'front', paint: cat, weight: 0.6 },
  { k: 'wreath', at: 'floor', layer: 'front', paint: wreath, weight: 0.6 },
  { k: 'finial', at: 'floor', layer: 'front', paint: finial, weight: 0.7 },
  { k: 'bucket', at: 'floor', layer: 'front', paint: bucket, weight: 0.6 },
  { k: 'lute', at: 'floor', layer: 'front', paint: lute, weight: 0.5 },
  { k: 'rag', at: 'ceil', layer: 'front', paint: rag, weight: 0.8 },
  { k: 'chime', at: 'ceil', layer: 'front', paint: chime, weight: 0.8 },
  { k: 'roots', at: 'ceil', layer: 'front', paint: roots, weight: 0.9 },
  { k: 'nest', at: 'ceil', layer: 'front', paint: nest, weight: 0.8 },
  { k: 'vaultChunk', at: 'ceil', layer: 'front', paint: vaultChunk, weight: 0.7 },
  { k: 'herbs', at: 'ceil', layer: 'front', paint: herbs, weight: 0.8 },
  { k: 'limeDrips', at: 'ceil', layer: 'front', paint: limeDrips, weight: 0.8 },
];
