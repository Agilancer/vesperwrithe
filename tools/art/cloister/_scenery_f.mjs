// Cloister scenery, part F: the last wall pieces and a low front-layer clover patch.
import { Img, Shape, render, idx, hash, E, Z, Wd, I, Ea, DP, done, bx, cy, cH, ba, rod, ringF, hoop, rivets, M, BZ, VG, GR, LV, WT, veins, moss, lf, blade, bloom, chainV, cord, pot } from './_scenery_kit.mjs';
const GV = E.glassV;

// a faded fresco: a rectangle of plaster with a painted border and a scene of cypresses and a hill, much of it flaked away
function frescoPatch() {
  const img = new Img(52, 42);
  for (let y = 0; y < 42; y++) for (let x = 0; x < 52; x++) { const edge = hash(x >> 1, y >> 1, 3); if ((x < 2 && edge > 0.5) || (x > 49 && edge > 0.45) || (y > 38 && edge > 0.4) || (x + y < 6 && edge > 0.3)) continue; img.px(x, y, E.hall[x > 48 ? 6 : 5 - (hash(x >> 2, y >> 2, 1) > 0.7 ? 1 : 0)]); }
  for (let x = 3; x < 49; x++) { img.px(x, 3, E.carpet[2]); img.px(x, 4, E.carpet[1]); img.px(x, 37, E.carpet[2]); } for (let y = 3; y < 38; y++) { img.px(3, y, E.carpet[2]); img.px(48, y, E.carpet[1]); }
  for (let y = 6; y < 20; y++) for (let x = 5; x < 47; x++) img.px(x, y, idx(E.sky, 6 - (y > 14 ? 1 : 0)));
  for (let x = 5; x < 47; x++) { const h = 24 + Math.round(Math.sin(x * 0.2) * 3); for (let y = h; y < 36; y++) img.px(x, y, idx(GR, 3 + (y > 30 ? 0 : 1))); }
  for (const cx of [14, 22, 38]) { for (let y = 10; y < 28; y++) { const hw = 1 + Math.sin(Math.min(1, (y - 10) / 9) * 1.5) * 2.2; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) img.px(x, y, LV[x > cx ? 3 : 2]); } }
  for (let x = 30; x < 36; x++) { img.px(x, 12, E.wax[2]); img.px(x, 13, E.wax[1]); }
  for (let y = 5; y < 38; y++) for (let x = 4; x < 49; x++) if (img.a(x, y) && hash(x >> 1, y >> 1, 7) > 0.86 && hash(x >> 3, y >> 3, 2) > 0.45) img.px(x, y, E.hall[5]);   // flaked paint
  return done(img);
}
// a pierced marble screen: a slab with a grid of quatrefoil openings, the garden showing through (dark behind)
function latticeWindow() {
  const img = new Img(44, 50), sh = new Shape(44, 50);
  sh.rect(2, 2, 40, 46, 1); render(img, sh, { 1: bx(M, 5, { hi: 1 }) });
  for (const cx of [13, 31]) for (const cyy of [11, 25, 39]) { for (const [dx, dy] of [[-3, 0], [3, 0], [0, -3], [0, 3]]) for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (i * i + j * j <= 5) img.px(cx + dx + i, cyy + dy + j, M[1]); for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) img.px(cx + i, cyy + j, M[1]); img.px(cx + 4, cyy - 2, E.glass[3]); img.px(cx - 3, cyy + 3, GR[2]); }
  for (const cx of [13, 31]) for (const cyy of [11, 25, 39]) { img.hline(cx - 5, cx + 5, cyy - 6 + 0, M[0]); }
  veins(img, 2, 2, 40, 46, 5, 2); moss(img, 2, 36, 40, 12, 8, 0.8); img.hline(3, 40, 3, M[7]);
  return done(img);
}
// a wall shelf: an oak plank on two scrolled brackets holding clay pots, a small trowel, a seed jar and a folded paper packet
function wallShelf() {
  const img = new Img(50, 36), sh = new Shape(50, 36);
  sh.rect(2, 26, 46, 4, 1); sh.poly([[6, 30], [10, 30], [10, 35], [6, 35]], 2); sh.poly([[38, 30], [42, 30], [42, 35], [38, 35]], 2); sh.line(10, 31, 14, 27, 2, 1); sh.line(38, 31, 34, 27, 2, 1);
  render(img, sh, { 1: bx(Wd, 4, { hi: 1 }), 2: bx(Wd, 3) });
  pot(img, 10, 14, 12, 12, E.hall, 4); pot(img, 22, 18, 9, 8, E.hall, 4); lf(img, 8, 12, 4, GR); lf(img, 11, 10, 3, GR); lf(img, 9, 8, 4, GR);
  for (let y = 12; y < 26; y++) for (let x = 29; x < 36; x++) img.px(x, y, E.glass[x > 33 ? 4 : 3 - (y > 22 ? 1 : 0)]); img.hline(29, 35, 12, Wd[5]); img.hline(29, 35, 13, Wd[3]);
  for (let k = 0; k < 6; k++) { img.px(30 + (k % 3) * 2, 20 + (k >> 1), E.wood[4]); }
  for (let y = 20; y < 26; y++) for (let x = 40; x < 47; x++) img.px(x, y, E.wax[(x > 44) ? 2 : 1]); img.hline(40, 46, 20, E.wax[2]); img.hline(41, 45, 23, E.hall[3]);
  rod(img, 37, 25, 38, 14, Wd, 4, 1); img.hline(37, 40, 13, I[5]); img.hline(37, 40, 12, I[4]);
  return done(img);
}
// a shell niche: a scallop-headed niche with a small stone saint standing in it, a lit ledge below
function shellNiche() {
  const img = new Img(40, 60), sh = new Shape(40, 60);
  sh.rect(1, 20, 38, 40, 1); sh.poly([[1, 20], [3, 10], [10, 3], [20, 0], [30, 3], [37, 10], [39, 20]], 1); sh.rect(3, 56, 34, 4, 2);
  render(img, sh, { 1: bx(M, 5, { hi: 1 }), 2: bx(M, 4) });
  for (let y = 7; y < 55; y++) for (let x = 8; x < 32; x++) { const top = y < 22 ? 22 - Math.round(Math.sqrt(Math.max(0, 144 - (x - 20) * (x - 20))) * 1.0) + 10 : 0; if (y >= top) img.px(x, y, M[Math.max(0, 2 - (y < 26 ? 1 : 0) + (x > 28 ? 0 : 0))]); }
  // the scallop in the head: ribs fanning from the base of the arch
  for (let k = -4; k <= 4; k++) { img.line(20, 22, 20 + k * 3, 8, M[3]); img.line(21, 22, 21 + k * 3, 8, M[6]); } img.hline(9, 31, 9, M[7]);
  // the saint: a robed figure, a round head, hands together
  for (let y = 30; y < 54; y++) { const hw = 3.5 + (y - 30) * 0.22; for (let x = Math.round(20 - hw); x < Math.round(20 + hw); x++) img.px(x, y, M[Math.max(2, 4 + (x > 22 ? 2 : x < 17 ? -1 : 0) + ((x + y) % 7 === 0 ? -1 : 0))]); }
  for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 10) img.px(20 + i, 27 + j, M[i > 0 ? 6 : 5]); img.px(19, 27, M[2]); img.px(22, 27, M[2]); img.hline(19, 21, 29, M[3]);
  for (let y = 34; y < 38; y++) img.hline(18, 22, y, M[7 - (y - 34)]); img.px(24, 28, E.gold[3] - 0 > 0 ? M[7] : M[7]);
  veins(img, 1, 20, 38, 40, 4, 2); moss(img, 1, 40, 38, 20, 5, 0.7);
  return done(img);
}
// a moon relief: a carved crescent with a sleeping face in profile, stars as drilled points, in a round frame
function moonRelief() {
  const img = new Img(38, 38);
  for (let y = 0; y < 38; y++) for (let x = 0; x < 38; x++) { const d = Math.hypot(x - 18.5, y - 18.5); if (d < 18.5) img.px(x, y, M[d > 16.5 ? (x - y > 0 ? 6 : 3) : 5 - (x - y < -8 ? 1 : 0)]); }
  for (let y = 4; y < 34; y++) for (let x = 6; x < 32; x++) { const d1 = Math.hypot(x - 17, y - 19), d2 = Math.hypot(x - 22, y - 17); if (d1 < 12 && d2 >= 10.5) img.px(x, y, M[Math.max(2, 5 + (x - y > 0 ? 1 : 0) - (d1 > 11 ? 1 : 0) + (x < 9 ? -1 : 0))]); }
  img.px(12, 14, M[1]); img.px(13, 14, M[1]); img.hline(10, 11, 13, M[7]); img.px(9, 19, M[2]); img.px(10, 20, M[2]); img.hline(10, 13, 25, M[2]); img.px(9, 17, M[3]); img.px(8, 18, M[3]);
  for (const [x, y] of [[26, 8], [30, 14], [27, 24], [22, 30], [31, 20]]) { img.px(x, y, M[1]); img.px(x + 1, y, M[7]); }
  veins(img, 3, 3, 32, 32, 6, 2); moss(img, 3, 24, 32, 12, 7, 0.6);
  return done(img);
}
// a key board: an oak board with seven iron hooks and the cloister's keys, long and short, each on a ring, one with a bell tag
function keyBoard() {
  const img = new Img(38, 44), sh = new Shape(38, 44);
  sh.rect(1, 1, 36, 8, 1); render(img, sh, { 1: bx(Wd, 4, { hi: 1 }) }); rivets(img, [[3, 3], [33, 3]]);
  for (let k = 0; k < 6; k++) { const x = 5 + k * 6, len = 12 + (k * 7) % 14; img.px(x, 9, I[4]); img.px(x, 10, I[3]); ringF(img, x, 13, 2.2, I, 4, 1); img.vline(x, 15, 15 + len, I[k % 2 ? 4 : 3]); img.vline(x + 1, 15, 15 + len, I[5]); for (let j = 0; j < 3; j++) { img.hline(x + 2, x + 3 + (j % 2), 14 + len - j * 2, I[4]); } }
  img.rect(5, 36, 3, 4, BZ[4]); img.px(6, 40, BZ[3]);
  return done(img);
}
// a grape vine on wires: a gnarled stock, cordons along three wires, lobed leaves and hanging bunches of dark grapes
function grapeVine() {
  const img = new Img(60, 54);
  for (const y of [10, 26, 42]) { img.hline(1, 58, y, I[3]); img.hline(1, 58, y + 1, I[1]); img.px(1, y - 1, I[5]); img.px(58, y - 1, I[5]); }
  const sh = new Shape(60, 54); sh.curve([[30, 54], [28, 40], [32, 26], [30, 10]], 1, 3, 30); sh.rect(2, 25, 56, 2, 2); sh.rect(6, 9, 48, 2, 2); sh.rect(8, 41, 44, 2, 2); render(img, sh, { 1: cy(E.bark, 4), 2: cH(E.bark, 4) });
  for (const y of [10, 26, 42]) for (let x = 4; x < 58; x += 5) { if (Math.abs(x - 30) < 3) continue; lf(img, x, y - 4 - (x % 3), 3 + (x % 7 === 0 ? 1 : 0), GR); lf(img, x + 1, y + 3, 4, GR); if (x % 10 === 4) lf(img, x - 2, y - 1, 3, GR); }
  for (const [x, y] of [[10, 12], [22, 12], [44, 12], [14, 28], [38, 28], [50, 28], [18, 44], [42, 44], [10, 44]]) { for (let j = 0; j < 7; j++) { const hw = 3 - j * 0.35; for (let i = Math.round(-hw); i <= Math.round(hw); i++) img.px(x + i, y + j, GV[Math.max(0, 2 + ((i > 0) ? 1 : 0) + (hash(i + x, j + y) > 0.7 ? 1 : 0) - (j > 5 ? 1 : 0))]); } }
  return done(img);
}
function cloverPatch() { const img = new Img(40, 12);
  for (let k = 0; k < 16; k++) { const x = 2 + k * 2 + (k % 3), y = 8 - (k % 4); lf(img, x, y, 3 + (k % 3 === 0 ? 1 : 0), GR); if (k % 4 === 1) { img.px(x, y - 3, E.wax[2]); img.px(x + 1, y - 3, E.wax[1]); img.px(x, y - 2, GR[3]); } }
  for (let x = 2; x < 38; x++) if (x % 2) img.px(x, 11, GR[2]);
  return done(img); }

export const ITEMS = [
  { k: 'fresco_patch', title: 'Faded fresco of cypresses, flaking from the plaster', at: 'wall', paint: frescoPatch },
  { k: 'lattice_window', title: 'Pierced marble screen of quatrefoils', at: 'wall', paint: latticeWindow },
  { k: 'wall_shelf', title: 'Oak shelf of pots, seed jar and trowel', at: 'wall', paint: wallShelf },
  { k: 'shell_niche', title: 'Scallop-headed niche with a small stone saint', at: 'wall', paint: shellNiche },
  { k: 'moon_relief', title: 'Carved crescent moon with a sleeping face', at: 'wall', paint: moonRelief },
  { k: 'key_board', title: 'Oak key board with iron keys on rings', at: 'wall', paint: keyBoard },
  { k: 'grape_vine', title: 'Grape vine trained on wires', at: 'wall', layer: 'back', paint: grapeVine },
  { k: 'clover_patch', title: 'Patch of clover in flower', at: 'floor', layer: 'front', paint: cloverPatch },
];
