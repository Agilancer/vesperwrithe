// Cloister scenery, round 2 repaints (replace the painter of the same key; see scenery.mjs).
import { Img, Shape, render, idx, hash, E, Z, Wd, I, Ea, DP, done, bx, cy, cH, ba, rod, ringF, hoop, rivets, M, BZ, VG, GR, LV, WT, veins, moss, lf, blade, bloom, chainV, chainS, flame, mk, block } from './_scenery_kit.mjs';
import { raceme } from './_large_r2.mjs';
import { ITEMS as A } from './_scenery_a.mjs';
import { ITEMS as E5 } from './_scenery_e.mjs';
import { ITEMS as F2 } from './_scenery_f.mjs';
const old = (L, k) => { const r = L.find((i) => i.k === k).paint(); return r.img || r; };

// a bronze tripod brazier: dark bronze bowl with verdigris, a bed of coals and a hard-edged flame above it
export function brazier() {
  const img = new Img(44, 70), sh = new Shape(44, 70);
  sh.line(9, 40, 5, 69, 1, 2); sh.line(35, 40, 39, 69, 1, 2); sh.line(22, 44, 22, 69, 1, 2); sh.rect(7, 58, 30, 2, 2);
  sh.poly([[4, 30], [40, 30], [35, 40], [29, 44], [15, 44], [9, 40]], 3);
  render(img, sh, { 1: cy(BZ, 3), 2: bx(BZ, 3), 3: cy(BZ, 3) });
  for (let x = 4; x < 40; x++) { img.px(x, 30, BZ[5]); img.px(x, 31, BZ[2]); }
  for (let x = 7; x < 38; x++) { const k = (x >> 1) % 3; img.px(x, 29, E.flame[k === 0 ? 2 : k === 1 ? 1 : 3]); img.px(x, 28, E.flame[k === 0 ? 1 : 0]); }
  flame(img, 22, 28, 14, E.flame); flame(img, 15, 28, 8, E.flame); flame(img, 29, 28, 9, E.flame);
  ringF(img, 2, 35, 2.5, BZ, 3, 1); ringF(img, 41, 35, 2.5, BZ, 3, 1); hoop(img, 40, 7, 37, BZ, 2, 1);
  for (const [x, y] of [[8, 33], [14, 36], [26, 34], [33, 37], [20, 40], [38, 34]]) { img.px(x, y, VG[2]); img.px(x + 1, y, VG[1]); img.px(x, y + 1, VG[1]); }
  for (let y = 46; y < 68; y += 4) { img.px(7 - (y - 46) / 6 | 0, y, VG[1]); }
  return { img: done(img), flames: [[22, 15]] };
}

// an olive in a tub, the crown built of hard-edged leaf clusters in three greens
export function oliveTub() {
  const img = new Img(48, 84), sh = new Shape(48, 84);
  sh.rect(8, 66, 32, 18, 1); sh.rect(6, 64, 36, 4, 2);
  sh.curve([[22, 66], [18, 56], [24, 46], [18, 36], [20, 28]], 3, 4, 40); sh.curve([[20, 38], [11, 32], [8, 24]], 3, 2, 14); sh.curve([[22, 36], [32, 30], [38, 22]], 3, 2, 14);
  render(img, sh, { 1: bx(Wd, 3), 2: bx(Wd, 4), 3: cy(E.bark, 3) });
  hoop(img, 70, 8, 40, I, 3, 2); hoop(img, 79, 9, 39, I, 3, 2); for (let x = 7; x < 41; x++) img.px(x, 65, Ea[x % 3 ? 3 : 4]);
  const clusters = [[24, 10, 12, 6], [12, 16, 9, 5], [35, 15, 10, 5], [8, 25, 7, 4], [39, 24, 7, 4], [20, 20, 9, 5], [30, 22, 7, 4], [24, 3, 6, 3]];
  for (const [cx, cyy, rx, ry] of clusters) for (let y = cyy - ry; y <= cyy + ry; y++) for (let x = cx - rx; x <= cx + rx; x++) { const u = (x - cx) / rx, v = (y - cyy) / ry; if (u * u + v * v > 1) continue; const l = u - v; img.px(x, y, l > 0.7 ? E.grass[5] : l > 0.0 ? E.grass[4] : l > -0.7 ? E.grass[3] : E.grass[2]); }
  for (const [cx, cyy, rx, ry] of clusters) { for (let x = cx - rx + 1; x < cx + rx - 1; x += 3) { img.px(x, cyy + ry - 1, E.leaf[3]); } img.hline(cx - rx + 2, cx + rx - 3, cyy + ry, E.leaf[3]); }
  for (const [x, y] of [[10, 20], [36, 20], [22, 14]]) { img.px(x, y, E.deep[1]); img.px(x + 1, y, E.deep[2]); img.px(x, y + 1, E.deep[1]); }
  img.vline(19, 40, 52, E.bark[1]); img.vline(20, 40, 52, E.bark[1]);
  return done(img);
}

// a marble greyhound asleep: head raised a little on its forepaws, a long muzzle, a folded ear, a curled back and tail
export function sleepingHound() {
  const img = new Img(56, 32), sh = new Shape(56, 32);
  sh.rect(2, 26, 52, 6, 1);
  sh.ell(32, 18, 16, 7, 2); sh.ell(44, 19, 8, 7, 2); sh.poly([[16, 22], [10, 12], [12, 8], [22, 14], [24, 22]], 3); sh.poly([[3, 12], [12, 8], [16, 14], [12, 20], [3, 20]], 4); sh.rect(2, 20, 22, 5, 5); sh.rect(5, 24, 5, 2, 5);
  sh.poly([[7, 7], [12, 4], [16, 10], [12, 12]], 6); sh.curve([[50, 17], [55, 14], [54, 21], [48, 23]], 7, 2, 12);
  render(img, sh, { 1: bx(M, 4), 2: ba(M, 5), 3: cy(M, 5), 4: ba(M, 6), 5: bx(M, 5), 6: cy(M, 3), 7: cy(M, 5) });
  img.px(8, 12, M[1]); img.px(9, 12, M[1]); img.px(2, 15, M[1]); img.hline(3, 4, 16, M[2]); img.hline(5, 14, 18, M[3]); img.hline(4, 20, 24, M[3]); img.hline(2, 22, 20, M[7]);
  for (let x = 20; x < 46; x += 4) { img.vline(x, 11, 13, M[6]); img.vline(x + 1, 12, 14, M[3]); } img.vline(31, 20, 24, M[3]); img.vline(44, 19, 24, M[3]);
  veins(img, 2, 26, 52, 6, 4, 2); moss(img, 2, 24, 52, 8, 3, 0.8);
  return done(img);
}

// a garden bench: end arms, a solid marble back pierced with three trefoils through which the wall shows, scrolled supports
export function gardenBench() {
  const img = new Img(60, 46), sh = new Shape(60, 46);
  sh.rect(5, 4, 50, 18, 1); sh.rect(2, 22, 56, 5, 2); sh.rect(3, 27, 9, 17, 3); sh.rect(48, 27, 9, 17, 3); sh.rect(1, 42, 13, 4, 3); sh.rect(46, 42, 13, 4, 3);
  sh.rect(1, 12, 7, 11, 4); sh.rect(52, 12, 7, 11, 4); sh.rect(0, 10, 9, 3, 5); sh.rect(51, 10, 9, 3, 5);
  render(img, sh, { 1: bx(M, 5, { hi: 1 }), 2: bx(M, 6), 3: bx(M, 4), 4: bx(M, 5), 5: bx(M, 6) });
  for (const cx of [18, 30, 42]) for (const [dx, dy] of [[-3, 1], [3, 1], [0, -2]]) for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (i * i + j * j <= 5) img.px(cx + dx + i, 12 + dy + j, 0);
  for (const cx of [18, 30, 42]) for (let j = -1; j <= 2; j++) for (let i = -1; i <= 1; i++) img.px(cx + i, 12 + j + 1, 0);
  img.hline(6, 53, 5, M[7]); img.hline(3, 56, 22, M[7]); img.hline(3, 56, 26, M[2]);
  for (const x of [4, 49]) { ringF(img, x + 4, 35, 3, M, 5, 1); img.hline(x, x + 8, 42, M[2]); }
  veins(img, 5, 4, 50, 18, 6, 2); moss(img, 1, 38, 58, 8, 7, 0.9); moss(img, 3, 22, 54, 5, 9, 0.3);
  return done(img);
}

// votive slab: five clear glass cups on the slab, each with a short candle stood inside on a wax pool
export function votiveSlab() {
  const img = new Img(48, 38), sh = new Shape(48, 38);
  sh.rect(2, 26, 44, 10, 1); sh.rect(0, 24, 48, 3, 2); render(img, sh, { 1: bx(M, 4), 2: bx(M, 5, { hi: 1 }) });
  veins(img, 2, 26, 44, 10, 3, 2); moss(img, 0, 30, 48, 8, 3, 0.6);
  const fl = [];
  for (const x of [4, 13, 22, 31, 40]) { const h = 5 + (x % 3);
    for (let y = 14; y < 24; y++) { const hw = y < 16 ? 4 : 3.5 - (y - 16) * 0.05; for (let i = Math.round(-hw); i < Math.round(hw); i++) { const edge = i === Math.round(-hw) || i === Math.round(hw) - 1; img.px(x + 4 + i, y, edge ? (i > 0 ? E.glass[5] : E.glass[3]) : E.glass[1 + (i > 1 ? 1 : 0)]); } }
    img.hline(x, x + 7, 14, E.glass[5]); img.hline(x + 1, x + 6, 23, E.glass[3]);
    for (let j = 0; j < h; j++) { img.px(x + 3, 22 - j, E.wax[1]); img.px(x + 4, 22 - j, E.wax[2]); } img.hline(x + 2, x + 5, 22, E.wax[0]); img.px(x + 4, 22 - h, I[1]);
    fl.push([x + 4, 21 - h]); img.hline(x + 1, x + 6, 24, E.wax[1]); }
  return { img: done(img), flames: fl };
}

// a pricket stand: each candle has an iron collar and a bronze drip dish, five spikes in a sand tray
export function pricketStand() {
  const img = new Img(44, 62), sh = new Shape(44, 62);
  sh.rect(21, 26, 3, 30, 1); sh.line(22, 55, 6, 61, 2, 2); sh.line(22, 55, 38, 61, 2, 2); sh.rect(17, 52, 11, 3, 3);
  sh.poly([[4, 24], [40, 24], [34, 31], [10, 31]], 4); sh.rect(3, 22, 38, 3, 5);
  render(img, sh, { 1: cy(I, 3), 2: bx(I, 3), 3: bx(I, 3, { hi: 1 }), 4: bx(I, 3), 5: bx(I, 4) });
  for (let x = 6; x < 38; x++) img.px(x, 25, E.hall[1]); rivets(img, [[9, 27], [32, 27]]);
  const fl = [];
  for (const [x, h] of [[7, 9], [15, 12], [23, 8], [31, 11], [38, 6]]) {
    for (let j = 0; j < h; j++) { img.px(x, 20 - j, E.wax[1]); img.px(x + 1, 20 - j, E.wax[2]); } img.px(x, 20 - h, E.wax[2]); img.px(x + 1, 19 - h, I[1]);
    img.hline(x - 2, x + 3, 21, BZ[4]); img.hline(x - 3, x + 4, 22, BZ[3]); img.px(x - 3, 22, BZ[5]);              // the drip dish
    img.hline(x - 1, x + 2, 19, I[4]); img.hline(x - 1, x + 2, 20, I[2]);                                        // the iron collar
    fl.push([x + 1, 18 - h]); }
  img.hline(17, 27, 52, I[5]);
  return { img: done(img), flames: fl };
}

// the stone lectern raised to a slope 46 px over the floor: the old drawing with its stem stretched
export function stoneLectern() {
  const o = old(A, 'stone_lectern'), add = 12, at = 38, n = new Img(o.w, o.h + add);
  for (let y = 0; y < n.h; y++) { const sy = y <= at ? y : y <= at + add ? at : y - add; for (let x = 0; x < o.w; x++) n.px(x, y, o.get(x, sy)); }
  return { img: n };
}

// a prie-dieu: a padded kneeler on a low bench in front, an upright desk with a sloped book rest and a shelf below
export function prieDieu() {
  const img = new Img(44, 52), sh = new Shape(44, 52);
  sh.rect(2, 40, 16, 10, 1); sh.rect(1, 50, 18, 2, 1); sh.rect(22, 26, 18, 26, 2); sh.poly([[20, 18], [42, 12], [42, 20], [20, 26]], 3); sh.rect(21, 48, 20, 4, 1); sh.rect(24, 36, 14, 2, 3);
  render(img, sh, { 1: bx(Wd, 4), 2: bx(Wd, 3, { hi: 1 }), 3: bx(Wd, 4) });
  for (let y = 34; y < 40; y++) for (let x = 1; x < 20; x++) { const e = y === 34 && (x < 3 || x > 17); if (!e) img.px(x, y, E.carpet[y === 34 ? 4 : x > 12 ? 3 : 2]); } img.hline(2, 18, 34, E.carpet[5]); img.hline(1, 19, 39, E.carpet[1]);
  for (const x of [4, 15]) { img.px(x, 36, E.gold[2]); }
  for (let x = 22; x < 41; x++) { const y = 24 - Math.round((x - 20) * 6 / 22); img.px(x, y - 4, E.wax[x < 31 ? 1 : 2]); img.px(x, y - 3, E.wax[1]); img.px(x, y - 5, E.hall[2]); } img.vline(31, 14, 20, E.hall[1]);
  for (let x = 24; x < 30; x += 2) img.hline(x, x + 1, 21 - Math.round((x - 20) * 0.27), E.hall[3]);
  for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j < 9 && j > -3) img.px(31 + i, 31 + j, Wd[(i - j) > 1 ? 4 : 2]);
  for (let x = 26; x < 40; x += 3) img.px(x, 45, Wd[2]);
  return done(img);
}

// a globe lamp: a clear glass bowl with a candle on a bronze foot inside, hung by three chains from a ring
export function globeLamp() {
  const img = new Img(32, 58), sh = new Shape(32, 58);
  sh.ell(16, 40, 11, 11, 1); render(img, sh, { 1: ba(E.glass, 3) });
  for (let y = 29; y < 52; y++) for (let x = 5; x < 28; x++) if (img.a(x, y) && Math.hypot(x - 16, y - 40) > 8.5 && Math.hypot(x - 16, y - 40) < 11) img.px(x, y, E.glass[x > 18 ? 5 : 4]);
  for (let y = 31; y < 51; y++) for (let x = 6; x < 27; x++) if (img.a(x, y) && Math.hypot(x - 16, y - 40) <= 8.5) img.px(x, y, E.glass[x > 18 ? 2 : 1]);
  hoop(img, 29, 8, 24, BZ, 3, 2); img.rect(13, 45, 6, 3, BZ[3]); img.hline(11, 20, 48, BZ[4]); img.hline(13, 18, 49, BZ[2]);
  for (let j = 0; j < 9; j++) { img.px(15, 44 - j, E.wax[1]); img.px(16, 44 - j, E.wax[2]); } img.px(15, 35, I[1]);
  chainS(img, 14, 6, 9, 29, E.iron); chainS(img, 17, 6, 23, 29, E.iron); chainV(img, 16, 0, 8, E.iron); ringF(img, 16, 6, 2.5, BZ, 3, 1);
  return { img: done(img), flames: [[16, 34]] };
}

// the monk: the old figure with a bare marble hand showing at the sleeve and a moulded rim on the plinth
export function monkStatue() {
  const o = old(E5, 'monk_statue');
  for (let y = 36; y < 47; y++) for (let x = 11; x < 23; x++) if (o.a(x, y)) o.px(x, y, M[x > 17 ? 6 : 5]);
  for (let x = 12; x < 22; x += 2) { o.px(x, 38, M[2]); o.px(x, 39, M[2]); } o.hline(11, 22, 36, M[7]); o.hline(12, 21, 44, M[3]); o.hline(11, 22, 46, M[2]);
  for (let y = 46; y < 50; y++) for (let x = 11; x < 23; x++) if (o.a(x, y)) o.px(x, y, M[2]);
  o.hline(2, 31, 69, M[7]); o.hline(2, 31, 70, M[2]); o.hline(3, 30, 71, M[6]);
  return o;
}

// wisteria racemes from a bough: tapered clusters of florets on green stalks, 20 to 38 px, unequal
export function wisteriaRaceme() {
  const img = new Img(46, 50);
  img.rect(2, 0, 42, 3, E.bark[3]); img.hline(2, 43, 0, E.bark[4]); img.hline(2, 43, 2, E.bark[2]);
  for (const [cx, len, s] of [[6, 30, 1], [14, 42, 2], [22, 34, 3], [30, 46, 4], [38, 26, 5], [44, 20, 6]]) raceme(img, cx, 3, len, s);
  return done(img);
}

// a bronze candle arm: a dark scrolled arm from a plate, a visible bronze cup with a drip dish and a tall candle (14 px) with its flame
export function candleArm() {
  const img = new Img(32, 46), sh = new Shape(32, 46);
  sh.rect(2, 22, 4, 22, 1); sh.curve([[5, 38], [12, 42], [22, 38], [24, 32]], 2, 2, 24); sh.curve([[5, 30], [12, 32], [12, 38]], 2, 2, 12);
  render(img, sh, { 1: bx(BZ, 3, { hi: 1 }), 2: cy(BZ, 3) });
  rivets(img, [[3, 25], [3, 40]]);
  for (let x = 17; x < 32; x++) { img.px(x, 31, BZ[x > 26 ? 5 : 4]); img.px(x, 32, BZ[2]); }          // the drip dish
  for (let y = 27; y < 31; y++) for (let x = 19; x < 30; x++) { const e = x === 19 || x === 29; img.px(x, y, BZ[e ? (x > 24 ? 4 : 2) : 3 + (x > 25 ? 1 : 0)]); } img.hline(19, 29, 27, BZ[6]); img.hline(20, 28, 28, BZ[2]);  // the cup
  for (let j = 0; j < 14; j++) { img.px(23, 26 - j, E.wax[1]); img.px(24, 26 - j, E.wax[2]); img.px(25, 26 - j, E.wax[2]); } img.px(26, 17, E.wax[1]); img.px(26, 18, E.wax[0]);
  img.px(24, 12, I[1]); img.hline(23, 25, 13, E.wax[2]);
  for (const [x, y] of [[10, 39], [14, 41]]) { img.px(x, y, VG[2]); }
  return { img: done(img), flames: [[24, 11]] };
}
export function keyBoard() {
  const o = old(A.concat(F2), 'key_board');
  for (let y = 10; y < o.h; y++) for (let x = 0; x < o.w; x++) if (o.a(x, y) && ((x - 5) % 12 < 2)) { const c = o.get(x, y); o.px(x, y, Z.rust[(c & 255) > 150 ? 4 : 3]); }
  for (const x of [2, 33]) { o.rect(x, 9, 3, 6, I[3]); o.px(x + 2, 9, I[5]); o.rect(x, 14, 3, 1, I[1]); }
  o.rect(0, 1, 2, 12, I[2]); o.rect(36, 1, 2, 12, I[2]);
  return { img: o };
}
export function votiveSlab2() { const r = votiveSlab(); return { img: r.img, flames: r.flames.filter((_, i) => i === 1 || i === 3) }; }
