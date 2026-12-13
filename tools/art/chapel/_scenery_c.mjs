// Chapel scenery, part C: stone seats, a broken saint, bellows, a handbell frame, the clock, the vestment press.
import { Img, Shape, render, idx, hash, E, Z, M, BZ, G, W, I, Wd, CP, done, up, dn, bx, cy, cH, ba, mk, block, chainV, cord, rod, cloth, stamp, planks, postV, beamH, oak, head, hand, cup, taper, ST, HL, WX, lily, raven, GLS, GLR, GLG, glass, veins, bellS, bellG, ringF, linen, robeFolds } from './_scenery_kit.mjs';

// a stone sedile: a priest's seat cut in three bays, a stepped plinth, arms carved as lily scrolls, a blind arcade behind
function sedile() {
  const img = new Img(68, 62), sh = new Shape(68, 62);
  sh.rect(0, 56, 68, 6, 1); sh.rect(2, 36, 64, 20, 2);
  render(img, sh, { 1: bx(M, 5), 2: bx(M, 5) });
  block(img, 0, 33, 68, 4, M, 6);                                                  // the seat slab, 22 over the floor
  for (const x of [0, 60]) { block(img, x, 24, 8, 12, M, 5); block(img, x - 1, 22, 10, 3, M, 6); }  // arms
  block(img, 6, 6, 56, 3, M, 6); block(img, 0, 3, 68, 4, M, 7);                    // cornice
  for (let k = 0; k < 3; k++) { const x = 9 + k * 18; for (let y = 10; y < 33; y++) for (let i = 0; i < 14; i++) { const top = 10 + (Math.abs(i - 6.5) > 4.5 ? 4 : Math.abs(i - 6.5) > 3 ? 2 : 0); if (y >= top) img.px(x + i, y, M[y > 29 ? 2 : 1 + (i > 8 ? 1 : 0)]); }
    for (let y = 9; y < 33; y++) { img.px(x - 1, y, M[3]); img.px(x - 2, y, M[5]); } }
  img.vline(60, 9, 32, M[4]); img.vline(8, 9, 32, M[3]);
  for (let x = 8; x < 60; x += 2) img.px(x, 8, M[4 + (x % 4 === 0 ? 1 : 0)]);
  stamp(img, ['..ww..', '.wWWw.', 'wWWWWw', '.wWWw.'], { w: M[5], W: M[6] }, 3, 26); stamp(img, ['..ww..', '.wWWw.', 'wWWWWw', '.wWWw.'], { w: M[5], W: M[6] }, 63, 26);
  veins(img, 2, 36, 64, 20, 6, 2); for (let x = 4; x < 66; x += 16) { img.hline(x, x + 10, 44, M[3]); img.hline(x, x + 10, 45, M[6]); }
  return done(img);
}
// the sermon hourglass: a brass-framed glass of sand turning on an iron arm at the head of a post
function hourglass() {
  const img = new Img(30, 70), sh = new Shape(30, 70);
  sh.poly([[3, 70], [13, 60], [17, 60], [27, 70], [24, 70], [15, 62], [6, 70]], 1); sh.rect(14, 22, 3, 40, 2); sh.rect(14, 20, 12, 2, 3); sh.rect(10, 17, 10, 3, 4); sh.rect(10, 1, 10, 3, 4);
  render(img, sh, { 1: bx(I, 3), 2: cy(I, 3), 3: bx(I, 4), 4: bx(BZ, 4) });
  for (const x of [11, 18]) img.vline(x, 4, 16, BZ[4 + (x > 14 ? 1 : 0)]);
  for (let j = 0; j < 13; j++) { const hw = Math.round(Math.abs(j - 6) * 0.55 + 0.6) + (j > 3 && j < 9 ? 0 : 1); for (let i = -hw; i < hw; i++) img.px(15 + i, 4 + j, E.glass[i > 1 ? 5 : 4 - (j > 11 || j < 2 ? 0 : 0)]); }
  for (let j = 8; j < 13; j++) { const hw = Math.round(Math.abs(j - 6) * 0.55 + 0.6) + 1; for (let i = -hw + 1; i < hw - 1; i++) img.px(15 + i, 4 + j, G[i > 1 ? 4 : 3]); } img.px(15, 4 + 6, G[3]); img.px(15, 4 + 7, G[2]);
  return done(img);
}
// an iron music stand: a tripod, a stem, a slanted tray with a sheet of plainsong pinned on it
function musicStand() {
  const img = new Img(34, 62), sh = new Shape(34, 62);
  sh.poly([[3, 62], [16, 50], [19, 50], [32, 62], [29, 62], [17, 53], [6, 62]], 1); sh.rect(16, 22, 3, 30, 2); sh.poly([[3, 6], [31, 3], [32, 20], [3, 22]], 3); sh.rect(2, 20, 30, 3, 4);
  render(img, sh, { 1: bx(I, 3), 2: cy(I, 3), 3: bx(I, 2), 4: bx(I, 4) });
  for (let j = 0; j < 14; j++) for (let i = 0; i < 24; i++) img.px(5 + i, 6 + j - Math.round(i / 24 * 2), WX[j % 7 === 0 ? 1 : 2]);
  for (let k = 0; k < 2; k++) for (let l = 0; l < 4; l++) img.hline(6, 28, 7 + k * 7 + l, I[3]);
  for (const [x, y] of [[9, 8], [13, 10], [17, 9], [21, 8], [8, 15], [14, 16], [19, 14], [24, 15]]) { img.px(x, y + (x % 2), I[1]); img.px(x + 1, y + (x % 2), I[1]); }
  return done(img);
}
// a sand trough: a long stone trough on two stout legs, filled with sand, five tapers stuck in iron spikes
function sandTrough() {
  const img = new Img(60, 46), sh = new Shape(60, 46), fl = [];
  sh.rect(0, 28, 60, 8, 1); sh.rect(4, 36, 8, 10, 2); sh.rect(48, 36, 8, 10, 2);
  render(img, sh, { 1: bx(M, 4), 2: bx(M, 4) });
  for (let x = 2; x < 58; x++) img.px(x, 27, E.bronze[3 + (x % 5 === 0 ? 1 : 0) - (x % 7 === 0 ? 1 : 0)]); img.hline(2, 57, 28, M[7]);
  for (const x of [8, 19, 30, 41, 52]) { const h = 12 + (x % 3) * 2; for (let j = 0; j < h; j++) { img.px(x, 26 - j, WX[2]); img.px(x - 1, 26 - j, WX[1]); } img.px(x - 1, 26 - h, WX[0]); img.px(x, 26 - h - 1, I[1]); img.px(x - 1, 22 - (x % 3), WX[2]); fl.push([x - 1, 26 - h - 2]); }
  for (let x = 2; x < 58; x++) img.px(x, 28, M[x % 5 === 0 ? 6 : 7]); img.hline(1, 58, 36, M[2]); veins(img, 0, 28, 60, 8, 2, 2);
  return { img: done(img), flames: fl };
}
// a broken saint: a robed statue snapped at the waist, the head fallen to the plinth's foot and standing on its neck
function brokenSaint() {
  const img = new Img(58, 78), sh = new Shape(58, 78), R = M;
  sh.rect(14, 68, 40, 10, 1); sh.rect(17, 62, 34, 6, 2); sh.poly([[22, 24], [24, 20], [29, 26], [33, 19], [40, 24], [47, 22], [48, 62], [20, 62]], 3); sh.poly([[22, 40], [14, 56], [18, 60], [24, 52]], 4);
  render(img, sh, { 1: bx(R, 4), 2: bx(R, 5), 3: cy(R, 5), 4: cH(R, 5) });
  for (let y = 21; y < 62; y++) for (let x = 20; x < 49; x++) if (sh.get(x, y) === 3 && (x + (y >> 3)) % 5 === 0) img.px(x, y, R[3]);
  for (let x = 22; x < 48; x++) { const y = 22 + Math.round(Math.abs(Math.sin(x * 0.9)) * 3); if (img.a(x, y)) img.px(x, y, R[7]); }
  hand(img, 11, 55, R, 5, true); img.line(12, 58, 15, 58, R[2]);
  veins(img, 20, 22, 28, 40, 4, 2); for (const [x, y] of [[40, 24], [43, 30], [44, 36]]) { img.px(x, y, R[1]); img.px(x - 1, y + 1, R[1]); }
  // the head, upright on its neck stump at the foot, a rounded hood and a face
  for (let j = 0; j < 12; j++) for (let i = 0; i < 13; i++) { const hw = 6 + (j < 3 ? -2 + j : 0), d = Math.abs(i - 6); if (d <= hw && !(j > 9 && d > 4)) img.px(1 + i, 56 + j, R[4 + (i > 8 ? 1 : 0) - (i < 3 ? 1 : 0)]); }
  head(img, 3, 56, R, 6, { hair: -2 }); block(img, 3, 66, 9, 2, R, 3);
  img.px(2, 76, R[2]); img.px(5, 77, R[2]); img.px(0, 77, R[3]);
  return done(img);
}
// organ bellows: a wedge of oak boards and leather folds, hinged at the left, the upper board raised, lever pole and a stone weight
function bellows() {
  const img = new Img(66, 56), sh = new Shape(66, 56);
  sh.rect(2, 46, 62, 4, 1); sh.rect(6, 50, 6, 6, 2); sh.rect(54, 50, 6, 6, 2); sh.poly([[3, 42], [60, 17], [62, 21], [4, 46]], 3);
  render(img, sh, { 1: bx(Wd, 3), 2: bx(Wd, 2), 3: bx(Wd, 4) });
  for (let k = 0; k < 3; k++) { const x0 = 4 + k * 0, f = k; }
  for (let x = 5; x < 59; x++) { const yt = Math.round(42 - (x - 3) * 25 / 57) + 3, yb = 46; for (let y = yt; y < yb; y++) { const f = ((y - yt) + Math.floor(x / 9)) % 9; img.px(x, y, Z.boot[f === 0 ? 1 : f < 4 ? 2 : f < 6 ? 3 : 2]); } }
  for (let k = 1; k < 4; k++) { const x = 3 + k * 13; for (let y = Math.round(42 - (x - 3) * 25 / 57) + 3; y < 46; y++) img.px(x, y, Z.boot[0]); }
  for (let x = 6; x < 62; x += 6) img.px(x, Math.round(42 - (x - 3) * 25 / 57) + 4, E.iron[4]);
  rod(img, 60, 20, 63, 2, Wd, 3, 2); block(img, 58, 10, 8, 6, M, 4); block(img, 30, 22, 12, 4, M, 3);
  rod(img, 30, 24, 28, 28, E.iron, 3, 1);
  return done(img);
}
// a ringers' frame of handbells: two oak posts, two pegged rails and eight bells of bronze hanging mouth down by their leather loops
function handbells() {
  const img = new Img(60, 56), sh = new Shape(60, 56);
  sh.rect(2, 4, 4, 52, 1); sh.rect(54, 4, 4, 52, 1); sh.rect(1, 52, 58, 4, 2); sh.rect(4, 8, 52, 3, 3); sh.rect(4, 30, 52, 3, 3); sh.rect(0, 2, 8, 3, 3); sh.rect(52, 2, 8, 3, 3);
  render(img, sh, { 1: cy(Wd, 3), 2: bx(Wd, 3), 3: bx(Wd, 4, { hi: 1 }) });
  const row = (y, xs, big) => xs.forEach((x, k) => { const R = BZ, b = 4; img.vline(x, y + 3, y + 6, E.leather ? Z.boot[3] : I[2]);
    if (big) bellG(img, x, y + 6, R, b); else bellS(img, x, y + 6, R, b); img.px(x, y + 2, I[4]); });
  row(11, [13, 24, 35, 46], true); row(33, [11, 20, 29, 38, 47], false);
  return done(img);
}
// a processional cross on a pole: an oak cross with studded brass terminals and an oxblood streamer, in a footed stand
function procCross() {
  const img = new Img(34, 108), sh = new Shape(34, 108);
  sh.rect(15, 28, 4, 74, 1); sh.poly([[3, 108], [14, 96], [20, 96], [31, 108], [27, 108], [17, 100], [7, 108]], 2); sh.rect(13, 94, 8, 4, 3);
  sh.rect(14, 2, 6, 28, 1); sh.rect(5, 9, 24, 6, 1);
  render(img, sh, { 1: bx(Wd, 3), 2: bx(I, 3), 3: bx(BZ, 4) });
  for (const [x, y] of [[14, 0], [14, 28], [3, 9], [28, 9]]) { block(img, x, y, 6, 3 + 0, BZ, 4); } for (const [x, y] of [[17, 11], [10, 12], [24, 12], [17, 5], [17, 21]]) { img.px(x, y, BZ[6]); }
  for (let j = 0; j < 26; j++) { const x = 20 + Math.round(Math.sin(j * 0.35) * 2); img.px(x, 32 + j, E.carpet[3]); img.px(x + 1, 32 + j, E.carpet[2]); img.px(x + 2, 32 + j, E.carpet[4 - (j & 1)]); }
  img.hline(15, 18, 31, G[2]); img.hline(15, 18, 32, G[3]);
  return done(img);
}
// a vestment press: a tall oak cupboard, panelled doors, one standing open on folded cloth in oxblood, white and blue
function press() {
  const img = new Img(66, 90), sh = new Shape(66, 90);
  sh.rect(2, 84, 46, 6, 1); sh.rect(0, 0, 50, 6, 2); sh.rect(2, 6, 46, 78, 3);
  render(img, sh, { 1: bx(Wd, 2), 2: bx(Wd, 5, { hi: 1 }), 3: bx(Wd, 3) });
  block(img, 0, 5, 50, 3, Wd, 4);
  block(img, 4, 10, 20, 72, Wd, 3); linen(img, 7, 14, 14, 30, 3); linen(img, 7, 48, 14, 30, 3); img.px(21, 46, BZ[5]); img.px(21, 47, BZ[3]);
  for (let y = 10; y < 82; y++) for (let x = 26; x < 46; x++) img.px(x, y, E.deep[(y > 40 && y < 44) || (y > 62 && y < 66) ? 2 : 0 + (x > 42 ? 1 : 0)]);
  for (const [y0, R, h] of [[26, E.carpet, 14], [44, M, 14], [66, E.glass, 14]]) for (let j = 0; j < h; j++) for (let x = 27; x < 45; x++) img.px(x, y0 + j - (y0 === 26 ? 14 : 0) + 14 - h + 0, idx(R, (R === M ? 6 : 3) + (j < 2 ? 1 : j > h - 3 ? -1 : 0) + ((x + j) % 7 === 0 ? -1 : 0)));
  for (const y of [40, 62, 80]) block(img, 25, y, 21, 2, Wd, 4);
  for (let j = 0; j < 72; j++) for (let i = 0; i < 6; i++) img.px(48 + i + (j < 3 ? 0 : 0), 10 + j, idx(Wd, 3 + (i === 0 ? -1 : i > 3 ? 1 : 0)));
  linen(img, 49, 14, 4, 30, 3); linen(img, 49, 48, 4, 30, 3);
  for (let j = 0; j < 72; j += 1) img.px(54, 10 + j, Wd[1]);
  return done(img);
}
// a longcase clock: a hood with a bell finial and a painted dial, a waist door with a pendulum window, a plinth
function clock() {
  const img = new Img(34, 106), sh = new Shape(34, 106);
  sh.rect(3, 98, 28, 8, 1); sh.rect(5, 92, 24, 6, 2); sh.rect(7, 36, 20, 56, 3); sh.rect(4, 12, 26, 24, 4); sh.poly([[2, 12], [17, 7], [32, 12]], 5); sh.rect(3, 34, 28, 3, 2);
  render(img, sh, { 1: bx(Wd, 3), 2: bx(Wd, 4), 3: bx(Wd, 3), 4: bx(Wd, 4), 5: bx(Wd, 5, { hi: 1 }) });
  bellG(img, 17, 0, BZ, 4);
  for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) { const d = Math.hypot(i, j); if (d < 8.3) img.px(17 + i, 24 + j, d > 7 ? BZ[i - j > 3 ? 5 : 3] : (i - j > 6 ? M[6] : M[7])); }
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; img.px(17 + Math.round(Math.sin(a) * 6), 24 - Math.round(Math.cos(a) * 6), I[1]); }
  img.line(17, 24, 17, 19, I[1]); img.line(17, 24, 21, 26, I[1]); img.px(17, 24, G[3]);
  for (let y = 44; y < 64; y++) for (let x = 11; x < 23; x++) img.px(x, y, E.deep[1 + (x > 18 ? 1 : 0)]); for (let y = 44; y < 64; y++) { img.px(10, y, Wd[5]); img.px(23, y, Wd[1]); } img.hline(10, 23, 43, Wd[5]);
  img.vline(17, 44, 58, BZ[3]); for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j < 12) img.px(17 + i, 60 + j, BZ[i - j > 1 ? 6 : 4]);
  linen(img, 11, 68, 12, 20, 3);
  return done(img);
}

export const ITEMS = [
  { k: 'stone_sedile', title: 'Stone sedile: priest\'s seat with a blind arcade', at: 'floor', paint: sedile },
  { k: 'sermon_hourglass', title: 'Brass sermon hourglass on an iron post', at: 'floor', paint: hourglass },
  { k: 'music_stand', title: 'Iron choir music stand with plainsong', at: 'floor', paint: musicStand },
  { k: 'sand_trough', title: 'Stone sand trough with five tapers', at: 'floor', paint: sandTrough },
  { k: 'broken_saint', title: 'Broken saint with its head fallen at the plinth', at: 'floor', paint: brokenSaint },
  { k: 'organ_bellows', title: 'Organ bellows with lever and stone weight', at: 'floor', paint: bellows },
  { k: 'handbell_frame', title: "Ringers' frame of eight handbells", at: 'floor', paint: handbells },
  { k: 'processional_cross', title: 'Processional cross in its stand', at: 'floor', paint: procCross },
  { k: 'vestment_press', title: 'Vestment press, one door open on folded cloth', at: 'floor', paint: press },
  { k: 'bell_clock', title: 'Longcase clock with a bell finial', at: 'floor', paint: clock },
];
