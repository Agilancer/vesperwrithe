// Armoury scenery, round 2: larger and newer pieces replacing the specks and the repeats.
import { Img, Shape, render, stamp, sphere, chainV, chainS, cord, planks, bellG, idx, hash, E, Z, HP, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, FL, WA, DP, BR, Rp, Hy, Pl, OL, done, box, cyl, cylH, ball, flat, mk, mail, pole, studs, CAP, WANT, GB, Bn, Mi, mailPatch } from './_scenery_kit.mjs';
// a wide tub of loose mail rings: a heap of ring clusters over the rim, a wire brush laid across
function mailRingTub() {
  const img = new Img(40, 26), sh = new Shape(40, 26);
  sh.turn(19, [[11, 17], [13, 18], [21, 17], [24, 16], [25, 16]], 1); sh.poly([[3, 12], [6, 7], [12, 3], [23, 2], [31, 5], [35, 12]], 2); sh.line(30, 6, 38, 14, 3, 2);
  render(img, sh, { 1: cyl(Wd, 3, { tone: (x) => (x % 6 === 2 ? -1 : 0) }), 3: box(Lt, 3) });
  for (let y = 2; y < 13; y++) for (let x = 3; x < 36; x++) if (sh.get(x, y) === 2) img.px(x, y, Hm[1]);
  mailPatch(img, 3, 2, 36, 13, Hm, 3, (x, y) => sh.get(x, y) === 2);
  for (let x = 5; x < 34; x++) if (sh.get(x, 12) === 2 || sh.get(x, 11) === 2) img.px(x, 12, Hm[1]);
  for (const y of [15, 22]) for (let x = 0; x < 40; x++) if (sh.get(x, y) === 1) img.px(x, y, I[x > 24 ? 4 : 3]);
  for (let x = 3; x < 36; x++) if (sh.get(x, 11) === 1) img.px(x, 11, Wd[x > 20 ? 5 : 4]);
  return done(img);
}
// a big coil of hemp rope, two turns thick
function ropeCoil() {
  const img = new Img(44, 20); for (let r = 0; r < 3; r++) { const rx = 19 - r * 5, ry = 8 - r * 2; for (let a = 0; a < 6.4; a += 0.04) { const x = Math.round(22 + Math.cos(a) * rx), y = Math.round(10 + Math.sin(a) * ry); const t = (a < 1.8 || a > 5.8) ? 3 : a > 3.3 && a < 5.0 ? 1 : 2; for (let k = 0; k < 2; k++) img.px(x, y + k, Rg[k ? Math.max(0, t - 1) : t]); } }
  for (let x = 34; x < 43; x++) { img.px(x, 15 + (x > 38 ? 1 : 0), Rg[3]); img.px(x, 16 + (x > 38 ? 1 : 0), Rg[1]); } for (const x of [40, 41]) img.px(x, 18, Rg[2]); return done(img);
}
// three oil jars, wax-sealed, in the armourer's corner (oil for blades and leather)
function oilJars() {
  const img = new Img(40, 26), sh = new Shape(40, 26); sh.turn(9, [[6, 3], [8, 6], [16, 8], [23, 7], [25, 5]], 1); sh.turn(21, [[1, 3], [3, 5], [11, 8], [19, 8], [25, 5]], 2); sh.turn(32, [[10, 3], [12, 5], [17, 7], [23, 6], [25, 4]], 3);
  render(img, sh, { 1: cyl(Lt, 3), 2: cyl(Ea, 4), 3: cyl(Lt, 4) });
  for (const [cx, y] of [[9, 5], [21, 0], [32, 9]]) { for (let x = -3; x <= 3; x++) img.px(cx + x, y + 1, W[x > 0 ? 2 : 1]); img.px(cx, y, CP[2]); }
  for (const [cx, y0, y1, hw] of [[9, 9, 20, 7], [21, 6, 21, 7], [32, 14, 22, 5]]) { for (let x = cx - hw + 1; x < cx + hw; x += 3) { img.px(x, y0 + 4, G[2]); } for (let x = cx - hw; x < cx + hw; x++) img.px(x, (y0 + y1) >> 1, I[x > cx ? 3 : 2]); } return done(img);
}
// a bundle of tent pegs and the mallet that drives them
function tentPegs() {
  const img = new Img(42, 16), sh = new Shape(42, 16); sh.rect(23, 4, 3, 10, 1); sh.rect(26, 1, 12, 5, 2); 
  render(img, sh, { 1: cyl(Wd, 4), 2: cyl(Wd, 3) });
  for (let k = 0; k < 6; k++) { const y = 3 + k * 2; for (let x = 1; x < 21; x++) img.px(x, y, Wd[(k % 2 ? 3 : 4) + (x > 16 ? 1 : 0)]); img.px(0, y, Wd[2]); img.px(21, y, Wd[5]); for (let x = 1; x < 4; x++) img.px(x, y, Wd[(k % 2 ? 2 : 3)]); }
  for (const x of [8, 14]) for (let y = 2; y < 15; y++) img.px(x, y, Rg[y % 2 ? 3 : 2]); for (let y = 1; y < 6; y++) { img.px(26, y, Wd[5]); img.px(37, y, Wd[2]); } for (let x = 28; x < 36; x += 3) img.px(x, 3, Wd[2]); return done(img);
}
// a saddle rack: a wall-leaning frame of three rails with two war saddles and a bridle slung over
function saddleRack() {
  const img = new Img(44, 40), sh = new Shape(44, 40); sh.rect(2, 8, 3, 32, 1); sh.rect(39, 8, 3, 32, 1); sh.rect(0, 8, 44, 3, 1); sh.rect(2, 22, 40, 3, 1); sh.rect(2, 36, 40, 3, 1);
  sh.poly([[5, 11], [20, 11], [21, 14], [19, 20], [6, 20], [4, 14]], 2); sh.rect(6, 5, 4, 7, 2); sh.poly([[23, 25], [38, 25], [39, 28], [37, 34], [24, 34], [22, 28]], 2); sh.rect(34, 20, 4, 6, 2);
  render(img, sh, { 1: box(Wd, 3), 2: cylH(Lt, 3, { tone: (x, y) => (y % 5 === 4 ? -1 : 0) }) });
  for (let x = 6; x < 20; x += 2) { img.px(x, 12, Lt[5]); } for (let x = 24; x < 37; x += 2) img.px(x, 26, Lt[5]); for (let y = 12; y < 20; y += 3) img.px(18, y, G[2]); for (let y = 26; y < 34; y += 3) img.px(36, y, G[2]);
  for (let k = 0; k < 6; k++) { img.px(14 + k, 1 + (k * k >> 2), Lt[2]); img.px(14 + k, 2 + (k * k >> 2), Lt[1]); } stamp(img, ['.ii.', 'i..i', '.ii.'], { i: G[3] }, 22, 3); for (let y = 3; y < 8; y++) img.px(13, y, Lt[3]); return done(img);
}
// a tripod brazier gone cold: three iron legs, a bowl heaped with grey ash and black charcoal ends, a poker laid across the rim
function brazierTripod() {
  const img = new Img(34, 46), sh = new Shape(34, 46); sh.line(7, 45, 14, 20, 1, 2); sh.line(27, 45, 20, 20, 1, 2); sh.line(17, 45, 17, 20, 1, 2); sh.ring(17, 38, 7, 8.5, 1, 0.3, 2.8); sh.turn(17, [[14, 15], [18, 12], [22, 6], [23, 4]], 2);
  sh.poly([[6, 14], [9, 10], [15, 8], [22, 8], [27, 11], [29, 14]], 3);
  render(img, sh, { 1: box(I, 3), 2: cyl(I, 3), 3: cylH(Bn, 1, { tone: (x, y) => (y > 11 ? -1 : 0) }) });
  for (let x = 4; x < 31; x++) img.px(x, 14, I[x > 20 ? 5 : 4]);
  for (const [x, y, w] of [[10, 10, 3], [16, 8, 4], [22, 11, 3], [13, 12, 3]]) { for (let i = 0; i < w; i++) { img.px(x + i, y, Ea[i === w - 1 ? 2 : 1]); img.px(x + i, y + 1, Ea[0]); } }   // charcoal ends in the ash
  for (let x = 9; x < 27; x++) img.px(x, 9 + (x > 20 ? 1 : 0), Bn[x > 18 ? 2 : 1]);
  for (let y = 17; y < 22; y += 2) for (let x = 12; x < 23; x += 3) img.px(x, y, I[2]);
  for (const x of [6, 28]) { img.px(x, 13, I[5]); img.px(x, 12, I[4]); }
  for (let i = 0; i < 14; i++) { img.px(20 + i, 14 - (i >> 2), Wd[i % 5 === 4 ? 2 : 4]); }                                      // the poker
  return done(img);
}
// crates of bolts stacked, three high, lids off and fletchings showing
function boltCrates() {
  const img = new Img(44, 40), sh = new Shape(44, 40); sh.rect(2, 22, 20, 17, 1); sh.rect(22, 22, 20, 17, 1); sh.rect(8, 6, 26, 16, 1);
  render(img, sh, { 1: box(Wd, 3, { hi: 1 }) });
  for (const [x0, y0, w, h] of [[2, 22, 20, 17], [22, 22, 20, 17], [8, 6, 26, 16]]) { for (let y = y0 + 4; y < y0 + h; y += 5) for (let x = x0 + 1; x < x0 + w - 1; x++) if (x % 7 !== 3) img.px(x, y, Wd[1]); for (const x of [x0 + 2, x0 + w - 3]) for (let y = y0 + 1; y < y0 + h - 1; y++) img.px(x, y, I[x > x0 + 5 ? 3 : 2]); }
  for (let k = 0; k < 6; k++) { const x = 10 + k * 4; img.px(x, 5, k % 2 ? CP[3] : W[2]); img.px(x + 1, 5, k % 2 ? CP[2] : W[1]); img.px(x, 4, k % 2 ? CP[2] : W[1]); } for (let k = 0; k < 4; k++) { const x = 4 + k * 4; img.px(x, 21, W[2]); img.px(x + 1, 21, CP[2]); } stamp(img, ['.G', 'Gg'], { G: G[3], g: G[2] }, 20, 10); return done(img);
}
// a pennon stand: a swallow-tail pennon of blue, bone and red on a lance-shaft with a bronze ball, in a foot block (drawn to the 72 px cap)
function pennantStand() {
  const H = Math.min(WANT.pennant, CAP), img = new Img(40, H), sh = new Shape(40, H), yb = H - 9;
  sh.rect(3, yb, 20, 4, 1); sh.rect(5, yb + 4, 3, 5, 1); sh.rect(18, yb + 4, 3, 5, 1); sh.rect(5, yb - 12, 3, 12, 1); sh.rect(18, yb - 12, 3, 12, 1); sh.rect(5, yb - 14, 16, 3, 1);
  sh.rect(11, 5, 3, yb - 5, 2); sh.poly([[14, 6], [39, 9], [33, 14], [39, 19], [14, 22]], 3);
  render(img, sh, { 1: box(Wd, 3), 2: cyl(Wd, 4), 3: cylH(GB, 3, { tone: (x) => (x % 6 === 2 ? -1 : 0) }) });
  for (let y = 6; y < 22; y++) for (let x = 14; x < 39; x++) if (sh.get(x, y) === 3) { if (x < 22) img.px(x, y, idx(E.sky, 4 + (y < 13 ? 1 : 0))); else if (x < 30) img.px(x, y, idx(Bn, y < 13 ? 2 : 1)); else img.px(x, y, CP[y < 13 ? 3 : 2]); }
  bellG(img, 27, 8, I, 2);
  sphere(img, 12.5, 3, 2.4, BR, 4); img.px(12, 0, BR[5]);
  for (let x = 5; x < 21; x++) img.px(x, yb - 13, Wd[5]); for (let x = 4; x < 22; x++) img.px(x, yb + 1, I[x > 12 ? 3 : 2]);
  return done(img);
}
// a wall board of horseshoes, eight pixels across, open end up, each on a nail
function horseshoeWall() {
  const img = new Img(44, 36), sh = new Shape(44, 36); sh.rect(0, 0, 44, 36, 1); render(img, sh, { 1: box(Wd, 2, { hi: 1 }) });
  for (let x = 7; x < 44; x += 10) for (let y = 0; y < 36; y++) if (y % 8 !== 3) img.px(x, y, Wd[1]);
  const shoe = (cx, cy, fresh) => { for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const dx = i - 3.5, dy = j - 3.5, d = Math.hypot(dx, dy); if (d > 4.1 || d < 1.9) continue; if (dy < -0.5 && Math.abs(dx) < 1.9) continue;
      const lit = dx > 0.5 && dy < 1, shade = dx < -0.5 || dy > 2; img.px(cx - 4 + i, cy - 4 + j, I[fresh ? (lit ? 5 : 4) : lit ? 4 : shade ? 2 : 3]); }
    img.px(cx - 3, cy - 1, DP[0]); img.px(cx + 2, cy - 1, DP[0]); img.px(cx, cy - 5, I[5]); };
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) shoe(6 + c * 10 + (c > 0 ? 1 : 0) - 1, 9 + r * 11, r * 4 + c === 6);
  return done(img);
}
// a shelf of bandage rolls, stoneware salve jars with waxed tops, and a bone saw: the garrison's surgery
function bandageShelf() {
  const img = new Img(40, 34), sh = new Shape(40, 34); sh.rect(0, 14, 40, 3, 1); sh.rect(0, 30, 40, 3, 1); sh.rect(0, 0, 3, 34, 1); sh.rect(37, 0, 3, 34, 1); sh.rect(3, 0, 34, 14, 2); sh.rect(3, 17, 34, 13, 2);
  render(img, sh, { 1: box(Wd, 3), 2: flat(DP, 2) });
  for (let k = 0; k < 5; k++) { const x = 5 + k * 6; for (let y = 6; y < 14; y++) for (let i = 0; i < 5; i++) img.px(x + i, y, idx(GB, 3 + (i > 2 ? 1 : 0) - (y === 6 || y === 13 ? 1 : 0))); img.px(x + 2, 9, GB[1]); img.px(x + 2, 10, GB[1]); img.px(x + 3, 12, GB[2]); }
  for (let k = 0; k < 3; k++) { const x = 6 + k * 9; for (let y = 22; y < 30; y++) for (let i = 0; i < 7; i++) img.px(x + i, y, idx(Z.dirt, 3 + (i > 4 ? 1 : 0) - (y === 29 ? 1 : 0) - (i === 0 ? 1 : 0))); for (let i = 0; i < 7; i++) { img.px(x + i, 22, W[i > 4 ? 2 : 1]); img.px(x + i, 23, Z.dirt[2]); } for (let i = 0; i < 7; i++) img.px(x + i, 25, Rg[i > 4 ? 3 : 2]); img.px(x + 3, 27, GB[3]); img.px(x + 4, 27, GB[3]); }
  for (let x = 32; x < 36; x++) img.px(x, 20, S[x > 33 ? 4 : 3]); for (let y = 20; y < 29; y++) img.px(34, y, S[3]); img.px(33, 29, Wd[4]); return done(img);
}
// stirrups on hooks: six iron stirrups hung from a rail by their leathers
function stirrupHooks() {
  const img = new Img(40, 34), sh = new Shape(40, 34); sh.rect(0, 0, 40, 4, 1); render(img, sh, { 1: box(Wd, 3) });
  for (let k = 0; k < 4; k++) { const x = 5 + k * 9; for (let y = 4; y < 16 + (k % 2) * 3; y++) { img.px(x, y, Lt[y % 4 === 3 ? 2 : 3]); img.px(x + 1, y, Lt[4]); } const y0 = 16 + (k % 2) * 3; for (let a = 0; a < 6.3; a += 0.12) { const px = Math.round(x + 0.5 + Math.cos(a) * 4.5), py = Math.round(y0 + 5 + Math.sin(a) * 4); img.px(px, py, I[a < 2 || a > 5.6 ? 5 : 4]); } for (let i = -3; i <= 4; i++) img.px(x + i, y0 + 9, I[i > 0 ? 3 : 2]); img.px(x, y0 + 1, G[3]); img.px(x + 1, y0 + 1, G[2]); }
  for (let x = 3; x < 38; x += 9) { img.px(x, 1, I[5]); } return done(img);
}
// a wanted notice nailed to the board: a stained parchment, a sketched face, three lines of script, a seal
function wantedNotice() {
  const img = new Img(18, 22), sh = new Shape(18, 22); sh.poly([[1, 1], [16, 0], [17, 8], [16, 13], [17, 20], [2, 21], [0, 11], [1, 6]], 1);
  render(img, sh, { 1: flat(GB, 3) });
  for (let y = 1; y < 21; y++) { if (sh.get(16, y)) img.px(16, y, GB[2]); if (sh.get(1, y)) img.px(1, y, GB[2]); } for (let x = 2; x < 16; x++) { img.px(x, 20, GB[2]); img.px(x, 1, GB[4]); }
  for (let x = 3; x < 14; x++) { img.px(x, 3, Ea[2]); if (x % 4 !== 3) img.px(x, 4, Ea[2]); }                               // the heading
  for (let y = 5; y < 13; y++) for (let x = 5; x < 13; x++) { const u = (x - 9) * (x - 9) / 15 + (y - 9) * (y - 9) / 20; if (u <= 1) img.px(x, y, u > 0.7 ? Ea[2] : x > 9 ? GB[2] : GB[3]); }
  img.px(7, 8, Ea[0]); img.px(10, 8, Ea[0]); for (let x = 7; x < 12; x++) img.px(x, 11, Ea[2]);                                // eyes, a stubbled jaw
  for (let x = 3; x < 15; x++) if (x % 6 !== 4) { img.px(x, 14, Ea[3]); img.px(x, 16, Ea[3]); }                              // lines of script
  stamp(img, ['.c.', 'cCc', '.c.'], { c: CP[1], C: CP[2] }, 11, 17); img.px(2, 2, I[4]); img.px(15, 2, I[4]); return done(img);
}
// practice bows: two staved bows with blunted arrows in a canvas bag, hung from one peg
function practiceBows() {
  const img = new Img(36, 46), sh = new Shape(36, 46); sh.curve([[4, 3], [9, 22], [4, 43]], 1, 2); sh.curve([[13, 3], [18, 22], [13, 43]], 1, 2); sh.poly([[22, 12], [33, 12], [34, 40], [23, 42]], 2); sh.rect(24, 8, 8, 5, 3); sh.rect(1, 0, 30, 2, 3);
  render(img, sh, { 1: cyl(Wd, 4), 2: cylH(GB, 2, { tone: (x, y) => (y % 7 === 3 ? -1 : 0) }), 3: box(Wd, 3) });
  for (const x of [6, 15]) for (let y = 18; y < 28; y++) img.px(x + (x > 10 ? 3 : 4), y, Lt[y % 3 ? 3 : 2]); for (const x of [25, 28, 31]) { for (let y = 2; y < 9; y++) img.px(x, y, Wd[4]); img.px(x, 2, Rg[3]); img.px(x, 3, CP[2]); } for (let y = 12; y < 40; y += 6) for (let x = 24; x < 33; x++) img.px(x, y, GB[1]); img.px(28, 11, G[3]); img.px(28, 12, G[2]); return done(img);
}
// a hung pair of drill sandbags: dark tan canvas, a stitched seam, each tied off at the neck and hung from a peg by its rope
function sandbags() {
  const img = new Img(38, 46), sh = new Shape(38, 46); sh.rect(1, 0, 36, 3, 1);
  const bag = (cx) => sh.poly([[cx - 2, 15], [cx + 2, 15], [cx + 3, 18], [cx + 6, 22], [cx + 7, 29], [cx + 6, 38], [cx + 3, 43], [cx - 3, 43], [cx - 6, 38], [cx - 7, 29], [cx - 6, 22], [cx - 3, 18]], 2);
  bag(9); bag(28);
  render(img, sh, { 1: box(Wd, 3), 2: cylH(Hy, 3) });
  for (const x of [9, 28]) { cord(img, x, 3, x, 14, Rg, 2); for (let y = 15; y < 19; y++) for (let i = -3; i <= 3; i++) if (sh.get(x + i, y) === 2) img.px(x + i, y, y % 2 ? Rg[1] : Rg[3]);   // the neck, cinched in turns of cord
    img.px(x - 4, 19, Rg[3]); img.px(x - 5, 20, Rg[2]); img.px(x + 4, 19, Rg[2]); img.px(x + 5, 20, Rg[1]);                                                                     // the cord's tails
    for (let y = 21; y < 42; y++) { img.px(x + 2, y, Hy[1]); if (y % 3 === 0) { img.px(x + 1, y, Hy[4]); img.px(x + 3, y, Hy[4]); } }                                           // the stitched seam down the front
    for (const y of [23, 27]) for (let i = -5; i <= -2; i++) if (sh.get(x + i, y) === 2) img.px(x + i, y, Hy[2]);                                                              // folds under the neck
    for (let i = -3; i < 3; i += 2) img.px(x + i, 42, Hy[1]);                                                                                                                  // the stitched bottom
    for (let y = 22; y < 42; y++) for (let i = -8; i < 9; i++) { const c = img.get(x + i, y); if (c === Hy[3] && sh.get(x + i + 1, y) !== 2) img.px(x + i, y, Hy[4]); else if (c === Hy[3] && sh.get(x + i - 1, y) !== 2) img.px(x + i, y, Hy[2]); } }
  for (let y = 30; y < 35; y++) for (let x = 24; x < 29; x++) img.px(x, y, x === 24 || y === 30 ? Hy[1] : Hy[2]);                                                              // a patch on the east bag
  return done(img);
}
// a breastplate hung from a chain and a hook through its neck: neck opening, armholes, a ridge down the front, a fauld of overlapping lames
function hungCuirass() {
  const img = new Img(22, 29), sh = new Shape(22, 29); const Y = 6;
  sh.poly([[3, Y], [7, Y], [8, Y + 3], [14, Y + 3], [15, Y], [19, Y], [19, Y + 3], [17, Y + 5], [16, Y + 7], [16, Y + 9], [17, Y + 10], [18, Y + 11], [18, Y + 13], [4, Y + 13], [4, Y + 11], [5, Y + 10], [6, Y + 9], [6, Y + 7], [5, Y + 5], [3, Y + 3]], 1);          // the breast
  sh.poly([[4, Y + 13], [17, Y + 13], [18, Y + 16], [3, Y + 16]], 2); sh.poly([[3, Y + 16], [18, Y + 16], [19, Y + 19], [2, Y + 19]], 3); sh.poly([[2, Y + 19], [19, Y + 19], [20, Y + 22], [1, Y + 22]], 4);   // three lames, each lower one over the one above
  render(img, sh, { 1: cyl(Hm, 3, { hi: 1 }), 2: box(Hm, 3, { hi: 2 }), 3: box(Hm, 3, { hi: 2 }), 4: box(Hm, 3, { hi: 2 }) });
  for (let y = Y + 4; y < Y + 13; y++) { img.px(10, y, Hm[y < Y + 7 ? 5 : 4]); img.px(11, y, Hm[5]); img.px(9, y, Hm[2]); }                                                                       // the central ridge, lit on its east face
  for (const y of [Y + 13, Y + 16, Y + 19]) for (let x = 2; x < 21; x++) if (img.a(x, y - 1) && img.a(x, y)) img.px(x, y - 1, Hm[1]);                                                         // the dark lip of each lame over the one above
  for (const y of [Y + 14, Y + 17, Y + 20]) for (const x of [6, 15]) img.px(x, y, Hm[5]);                                                                                                         // the rivets
  for (let y = Y + 4; y < Y + 10; y++) { for (let x = 4; x < 8; x++) if (img.a(x, y) && !img.a(x - 1, y)) img.px(x, y, Hm[5]); for (let x = 14; x < 19; x++) if (img.a(x, y) && !img.a(x + 1, y)) img.px(x, y, Hm[4]); }                                                                          // the rolled armhole edges
  for (let x = 8; x < 14; x++) img.px(x, Y + 3, DP[0]); img.px(8, Y + 2, Hm[4]); img.px(14, Y + 2, Hm[4]); for (let x = 9; x < 14; x++) img.px(x, Y + 2, DP[1]);                                     // the neck opening, dark inside
  img.px(6, Y + 10, Hm[1]); img.px(7, Y + 10, Hm[1]); img.px(14, Y + 7, Hm[5]);                                                                                                                  // a dent, a glint
  chainV(img, 11, 0, 7); stamp(img, ['.ii.', 'i..i', 'i...'], { i: I[4] }, 9, 4);
  return done(img);
}
// a wall rack of maces: each hung by a thong from a peg rail, haft up, its head seated in a notched rest-rail so it cannot swing
function maceHang() {
  const img = new Img(40, 42), sh = new Shape(40, 42); sh.rect(0, 0, 40, 5, 1); sh.rect(0, 35, 40, 5, 1);
  for (const x of [7, 19, 31]) sh.rect(x, 7, 2, 26, 2);
  sh.ell(8, 31, 4, 4, 3); sh.rect(3, 30, 11, 2, 3); sh.rect(17, 28, 8, 5, 3); sh.poly([[17, 29], [12, 31], [17, 32]], 3); sh.ell(32, 31, 4, 4, 3);
  render(img, sh, { 1: box(Wd, 3), 2: cyl(Wd, 4), 3: ball(Hm, 3) });
  for (const x of [7, 19, 31]) { for (let y = 5; y < 10; y++) { img.px(x - 1, y, Lt[2]); img.px(x + 2, y, Lt[3]); } img.px(x, 5, Lt[3]); img.px(x + 1, 5, Lt[4]); img.px(x, 2, I[5]); img.px(x + 1, 2, I[4]); for (let y = 15; y < 28; y += 6) img.px(x, y, Wd[2]); }   // a thong over each peg, the peg's iron head
  for (const x of [5, 6, 7, 8, 9, 10, 29, 30, 31, 32, 33, 34]) img.px(x, 35, Wd[1]);                                                                // the notches of the rest-rail
  for (const [x, y] of [[7, 29], [9, 33], [30, 29], [34, 32]]) img.px(x, y, Hm[5]);
  for (const x of [3, 36]) { img.px(x, 37, I[5]); img.px(x, 2, I[5]); }
  return done(img);
}
// quivers hung from a bar by their straps, fletchings up, one nearly empty
function quiverBar() {
  const img = new Img(40, 44), sh = new Shape(40, 44); sh.rect(1, 6, 38, 3, 1);
  for (const [x, h] of [[6, 30], [17, 34], [28, 26]]) sh.poly([[x, 14], [x + 8, 14], [x + 7, 14 + h], [x + 1, 14 + h]], 2);
  render(img, sh, { 1: box(Wd, 3), 2: cylH(Lt, 3, { tone: (x, y) => (y % 9 === 5 ? -1 : 0) }) });
  for (const [x, n] of [[6, 5], [17, 6], [28, 2]]) { for (let k = 0; k < n; k++) { const ax = x + 1 + k * (n > 3 ? 1 : 3), top = 8 + (k * 3) % 5; for (let y = top; y < 16; y++) img.px(ax, y, Wd[4]); img.px(ax, top, k % 2 ? CP[3] : W[2]); img.px(ax + 1, top + 1, k % 2 ? CP[2] : W[1]); }
    cord(img, x + 1, 8, x + 3, 13, Lt, 2); for (let y = 20; y < 14 + (x === 17 ? 34 : x === 6 ? 30 : 26); y += 8) for (let i = 1; i < 7; i++) img.px(x + i, y, G[i > 4 ? 2 : 1]); }
  for (const x of [3, 36]) img.px(x, 7, I[5]); cord(img, 20, 6, 20, 0, Rg, 2); return done(img);
}
// two bridles hung by their crowns from an iron bar on a chain: browband, cheekpieces, noseband, and a curb bit (mouthpiece, long shank cheeks, a ring at each corner)
function bridleRack() {
  const img = new Img(34, 46), sh = new Shape(34, 46); sh.rect(2, 8, 30, 3, 1); render(img, sh, { 1: box(I, 3) }); chainV(img, 17, 0, 8);
  const ring = (cx, cy, r) => { for (let a = 0; a < 6.3; a += 0.4) img.px(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), I[a > 4.4 || a < 1.2 ? 5 : 3]); };
  const bridle = (c, A, B) => {
    for (let y = 7; y < 14; y++) { img.px(c - 1, y, Z.boot[A]); img.px(c, y, Z.boot[B]); }                                              // the crownpiece over the bar
    for (let y = 13; y < 27; y++) { const d = 6 - Math.round((y - 13) * 0.15); for (const sx of [-1, 1]) { const x = c + sx * d; img.px(x, y, Z.boot[sx < 0 ? A : B]); img.px(x + 1, y, Z.boot[B]); } }   // the cheekpieces, drawing in towards the bit
    for (let x = -6; x <= 6; x++) { const y = 15 + Math.round((1 - Math.abs(x) / 6) * 1.6); img.px(c + x, y, Z.boot[B]); img.px(c + x, y + 1, Z.boot[A]); }   // the browband, curved
    for (let x = -5; x <= 5; x++) { const y = 21 + Math.round((1 - Math.abs(x) / 5) * 3); img.px(c + x, y, Z.boot[B]); img.px(c + x, y + 1, Z.boot[A]); }        // the noseband, a smile
    for (const sx of [-1, 1]) { const x = c + sx * 6 - (sx < 0 ? 0 : 0); img.px(x, 19, BR[4]); img.px(x + 1, 19, BR[3]); img.px(x, 20, BR[3]); img.px(x + 1, 20, BR[4]); }   // buckles
    for (const sx of [-1, 1]) { const x = c + sx * 4; ring(x + 0.5, 28, 1.7); for (let y = 29; y < 39; y++) { img.px(x, y, I[3]); img.px(x + 1, y, I[4]); } ring(x + 0.5, 40, 2.1); }   // the bit's shanks, a ring at the top and one at the foot
    for (let x = c - 3; x <= c + 4; x++) { img.px(x, 33, I[x > c ? 5 : 4]); img.px(x, 34, I[2]); }                                    // the mouthpiece between the shanks
    for (const [x0, dir] of [[c - 4, -1], [c + 5, 1]]) for (let k = 0; k < 5; k++) img.px(x0 + dir * (k >> 1) * -1, 43 + k - 2 * (k > 2 ? 0 : 0), Z.boot[k % 2 ? A : B]);   // the reins hanging from the foot rings
  };
  bridle(9, 2, 3); bridle(25, 1, 2);
  return done(img);
}
export const REPLACE = {
  rivet_bucket: { k: 'mail_ring_tub', title: 'Tub of mail rings', at: 'floor', layer: 'front', paint: mailRingTub },
  rope_coil: { k: 'rope_coil', title: 'Coil of rope', at: 'floor', layer: 'front', paint: ropeCoil },
  flagon_cups: { k: 'oil_jars', title: 'Oil jars', at: 'floor', layer: 'front', paint: oilJars },
  bedroll: { k: 'tent_pegs', title: 'Tent pegs and mallet', at: 'floor', layer: 'front', paint: tentPegs },
  sentry_stool: { k: 'saddle_rack', title: 'Saddle rack', at: 'floor', paint: saddleRack },
  lantern_post: { k: 'brazier_tripod', title: 'Cold tripod brazier', at: 'floor', paint: brazierTripod },
  helm_pike: { k: 'bolt_crates', title: 'Stacked bolt crates', at: 'floor', paint: boltCrates },
  standard_pole: { k: 'pennant_stand', title: 'Pennant stand', at: 'floor', paint: pennantStand },
  tabard_rail: { k: 'horseshoe_wall', title: 'Horseshoe board', at: 'wall', paint: horseshoeWall },
  shield_rows: { k: 'bandage_shelf', title: 'Bandage shelf', at: 'wall', paint: bandageShelf },
  chain_hooks: { k: 'stirrup_hooks', title: 'Stirrups on hooks', at: 'wall', paint: stirrupHooks },
  wall_lantern: { k: 'wanted_notice', title: 'Wanted notice', at: 'wall', paint: wantedNotice },
  gauntlet_nail: { k: 'practice_bows', title: 'Practice bows', at: 'wall', paint: practiceBows },
  banner_pole: { k: 'sandbags', title: 'Hung drill sandbags', at: 'ceil', paint: sandbags },
  lantern_cage: { k: 'hung_cuirass', title: 'Cuirass on a hook', at: 'ceil', paint: hungCuirass },
  hung_shield: { k: 'quiver_bar', title: 'Quivers on a bar', at: 'ceil', paint: quiverBar },
  chain_swag: { k: 'bridle_rack', title: 'Hung bridles', at: 'ceil', paint: bridleRack },
  sallet_rack: { k: 'mace_hang', title: 'Wall rack of maces', at: 'wall', paint: maceHang },
};
