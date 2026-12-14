// Laboratory scenery F: wall pieces 2.
import { HP, skull } from '../deco/_brush.mjs';
import { Img, Shape, render, idx, hash, E, I, Z, block, done, bx, cy, cH, ba, rod, postV, beamH, CU, VG, IR, OAK, SOOT, BRK, DK, vessel, flaskPts, bottlePts, beakerPts, cork, band, top, brick, tub, heap, prism, gauge, flame, chainV, cord } from './_scenery_kit.mjs';

// polished bronze hand-mirror hung on the wall in a cast frame with a bell finial: dull sheen, a streak
function bronzeMirror() { const img = new Img(36, 50); img.rect(16, 0, 4, 3, IR[3]); img.hline(16, 19, 0, IR[5]); img.px(18, 3, IR[4]); rod(img, 18, 4, 10, 12, IR, 3, 1); rod(img, 18, 4, 26, 12, IR, 4, 1);
  const sh = new Shape(36, 50); sh.ell(18, 28, 15, 20, 1); sh.ell(18, 28, 11, 16, 2); sh.rect(15, 46, 6, 4, 3); render(img, sh, { 1: ba(CU, 2), 2: { R: E.stone, b: 3, mode: 'flat' }, 3: bx(CU, 3, { hi: 1 }) });
  for (let y = 12; y < 44; y++) for (let x = 7; x < 29; x++) if (sh.get(x, y) === 2) { const u = (x - 18) / 11, v = (y - 28) / 16, l = u * 0.6 - v * 0.5; img.px(x, y, E.stone[l > 0.5 ? 5 : l > 0.0 ? 4 : 3]); }
  for (let k = 0; k < 8; k++) img.px(21 + (k >> 1), 17 + k, E.stone[6]); for (let k = 0; k < 4; k++) img.px(12 + k % 2, 34 + k, E.stone[2]);
  for (let a = 0; a < 28; a++) { const t = a / 28 * Math.PI * 2, x = Math.round(18 + Math.cos(t) * 14), y = Math.round(28 + Math.sin(t) * 19); if (hash(a, 3, 4) > 0.45) img.px(x, y, VG[a % 2 + 1]); } for (const [x, y] of [[4, 28], [32, 28]]) { img.px(x, y, CU[6]); img.px(x + 1, y + 1, CU[1]); } return done(img); }
// a horse-skull style bone, small animal skull on an iron bracket, jaw wired
function skullBracket() { const img = new Img(26, 34); img.rect(10, 0, 6, 3, IR[3]); img.hline(10, 15, 0, IR[5]); img.px(12, 3, IR[4]); img.px(13, 4, IR[3]);
  const sh = new Shape(26, 34); sh.poly([[5, 8], [8, 5], [18, 5], [21, 8], [21, 22], [17, 31], [13, 33], [9, 31], [5, 22]], 1); render(img, sh, { 1: cy(CU, 3, { hi: 1 }) });
  img.hline(8, 18, 5, CU[5]); img.rect(7, 13, 5, 2, E.deep[1]); img.rect(15, 13, 5, 2, E.deep[1]); img.hline(7, 11, 12, CU[1]); img.hline(15, 19, 12, CU[1]); img.vline(13, 15, 22, CU[1]); img.vline(14, 14, 22, CU[5]); img.px(12, 23, CU[1]); img.px(15, 23, CU[1]); img.hline(11, 15, 26, CU[1]); img.hline(12, 14, 27, CU[2]);
  for (const [x, y] of [[6, 20], [7, 21], [19, 10], [14, 30], [13, 31]]) { img.px(x, y, VG[1]); img.px(x + 1, y, VG[0]); } for (let y = 8; y < 14; y++) img.px(20, y, VG[1]); img.hline(9, 17, 8, CU[6]); return done(img); }
// oak-framed hung bellows: leather folds, a nozzle, a hanging cord and a handle
function bellowsHung() { const img = new Img(52, 36); const sh = new Shape(52, 36); sh.poly([[2, 6], [26, 3], [26, 30], [2, 27]], 1); sh.poly([[2, 4], [28, 2], [28, 6], [2, 8]], 2); sh.poly([[2, 26], [28, 29], [28, 33], [2, 31]], 2); sh.poly([[26, 14], [46, 17], [46, 21], [26, 21]], 3); render(img, sh, { 1: cy(HP.leather, 2, { hi: 1 }), 2: bx(OAK, 4, { hi: 1 }), 3: cH(IR, 3) });
  for (const x of [8, 13, 18, 23]) img.vline(x, 8 - (x > 14 ? 1 : 0), 26, HP.leather[1]); for (const x of [10, 16, 21]) img.vline(x, 8, 25, HP.leather[3]); img.hline(2, 27, 5, OAK[5]); img.px(0, 10, IR[4]); rod(img, 1, 30, 1, 36, OAK, 3, 2); for (let y = 31; y < 36; y++) img.px(1, y, E.wax[y % 2]); img.rect(46, 16, 3, 6, IR[4]); img.px(48, 16, IR[5]); img.px(8, 12, E.hall[4]); return done(img); }
// pinned diagram poster: a still drawn in lines, tacks at the corners (curl at one)
function posterDiagram() { const img = new Img(36, 48); block(img, 0, 0, 36, 48, E.wax, 0, { hi: 1 }); img.rect(1, 1, 33, 46, E.wax[1]); for (let y = 2; y < 47; y++) img.px(34, y, E.wax[0]); img.hline(1, 34, 1, E.wax[2]);
  const ln = E.earth[2], l2 = E.earth[3]; for (let a = 0; a < 40; a++) { const t = a / 40 * Math.PI * 2; img.px(Math.round(12 + Math.cos(t) * 7), Math.round(34 + Math.sin(t) * 7), ln); } img.hline(7, 17, 24, ln); for (let k = 0; k < 4; k++) { img.px(11 + k, 21 - k, ln); } img.hline(15, 26, 17, ln); img.vline(27, 17, 24, ln); img.hline(24, 31, 24, ln); img.vline(28, 24, 38, ln); img.hline(24, 32, 38, ln); img.vline(24, 25, 37, l2);
  for (let k = 0; k < 6; k++) img.hline(5, 5 + 4 + (k % 3) * 3, 6 + k * 2, l2); img.hline(21, 30, 8, ln); img.hline(21, 28, 10, l2); img.hline(21, 31, 12, l2);
  for (const [x, y] of [[3, 3], [32, 3], [3, 45], [32, 45]]) { img.px(x, y, IR[5]); img.px(x + 1, y + 1, IR[1]); } for (let k = 0; k < 4; k++) { img.px(32 + k % 2, 46 + 0, 0); } img.rect(30, 44, 5, 3, 0); img.px(30, 44, E.wax[2]); img.px(31, 44, E.wax[2]); img.px(30, 45, E.wax[0]); return done(img); }
// board of iron hooks with great keys on them
function keyRack() { const img = new Img(40, 34); block(img, 0, 0, 40, 6, OAK, 4, { hi: 1 }); img.hline(0, 39, 5, OAK[1]);
  for (const [x, L, k] of [[5, 22, 0], [12, 26, 1], [19, 20, 2], [26, 24, 0], [33, 18, 1]]) { img.px(x, 6, IR[4]); img.rect(x - 1, 2, 3, 3, IR[3]); img.px(x, 3, IR[5]); rod(img, x, 7, x, 6 + L, IR, 3, 2); img.px(x, 8, IR[4]); const by = 6 + L; for (let i = 0; i < 4; i++) { img.px(x - 1 + (i < 3 ? i : 2), by - (k + 1) * 0, 0); } img.rect(x - 1, by - 3 + 1, 4, 2 + k % 2, IR[4]); img.px(x + 2, by - 2, IR[2]); img.px(x - 1, by, IR[1]); img.px(x, by + 1, IR[2]); }
  for (const x of [3, 36]) { img.px(x, 1, OAK[1]); img.px(x + 1, 2, OAK[0]); } return done(img); }
// small iron wall safe: studded door, dial, hinge straps
function wallSafe() { const img = new Img(34, 38); block(img, 0, 0, 34, 38, IR, 3, { hi: 2 }); img.rect(3, 3, 28, 32, IR[2]); block(img, 4, 4, 26, 30, IR, 3, { hi: 1 }); for (const y of [8, 28]) { block(img, 4, y, 8, 3, IR, 4, { hi: 1 }); } for (const [x, y] of [[7, 6], [25, 6], [7, 31], [25, 31]]) { img.px(x, y, IR[5]); img.px(x + 1, y + 1, IR[1]); }
  for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) { const d = Math.hypot(x, y); if (d <= 6) { const l = (x - y) / (d * 1.41 + 0.01); img.px(20 + x, 19 + y, d > 4.4 ? CU[l > 0.3 ? 6 : l > -0.3 ? 4 : 2] : d > 1.4 ? (((x * 3 + y * 5 + 99) % 4 === 0) ? E.deep[1] : IR[2]) : CU[5]); } } for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; img.px(20 + Math.round(Math.cos(a) * 3.6), 19 + Math.round(Math.sin(a) * 3.6), E.wax[1]); }
  img.px(20, 12, CU[6]); img.rect(26, 34, 4, 2, IR[1]); return done(img); }
// a mounted thermometer scale: tall oak board, glass tube with a dark liquid, notched scale
function thermoBoard() { const img = new Img(14, 58); block(img, 0, 0, 14, 58, OAK, 3, { hi: 1 }); block(img, 3, 3, 8, 46, CU, 3, { hi: 1 }); for (let y = 6; y < 47; y += 4) { img.hline(4, 5, y, E.earth[1]); img.hline(9, 10, y, y % 8 === 6 ? E.earth[1] : E.earth[2]); }
  img.vline(6, 6, 46, E.deep[1]); img.vline(7, 6, 46, E.deep[3]); for (let y = 24; y < 46; y++) { img.px(6, y, E.earth[2]); img.px(7, y, E.earth[4]); } block(img, 3, 47, 8, 5, CU, 4, { hi: 1 }); img.rect(5, 48, 4, 3, E.deep[2]); img.px(6, 49, E.earth[4]); img.px(6, 1, CU[5]); return done(img); }
// a wall rack of eight round-bottomed flasks resting neck-up in turned holes of a bench-board
function flaskRack() { const img = new Img(58, 30); for (let k = 0; k < 6; k++) { const x = 6 + k * 9; vessel(img, x, flaskPts(17, 4.5, 1.5, 6 + (k % 2)), ['green', null, 'teal', 'amber', null, 'green'][k], 14, { hl: k % 2 === 0 }); } block(img, 0, 15, 58, 8, OAK, 3, { hi: 1 }); for (let k = 0; k < 6; k++) { const x = 6 + k * 9; img.rect(x - 2, 15, 4, 2, E.deep[0]); } img.hline(1, 56, 22, OAK[1]); for (const x of [3, 53]) { block(img, x, 23, 3, 6, OAK, 3); } return done(img); }
// a cast plaque: bronze plate with a bell and a ring of glyph dashes, four rivets
function copperPlaque() { const img = new Img(36, 36); block(img, 0, 0, 36, 36, CU, 3, { hi: 1 }); for (const [x, y] of [[2, 2], [31, 2], [2, 31], [31, 31]]) { img.rect(x, y, 3, 3, CU[5]); img.px(x + 2, y + 2, CU[1]); img.px(x, y, CU[6]); }
  for (let a = 0; a < 80; a++) { const t = a / 80 * Math.PI * 2, x = Math.round(18 + Math.cos(t) * 12), y = Math.round(18 + Math.sin(t) * 12); img.px(x, y, a % 5 < 3 ? CU[1] : CU[2]); } for (let k = 0; k < 12; k++) { const t = k / 12 * Math.PI * 2; img.px(Math.round(18 + Math.cos(t) * 14.6), Math.round(18 + Math.sin(t) * 14.6), CU[1]); }
  const b = [[0, 0, 1, 1, 1, 0, 0], [0, 1, 1, 1, 1, 1, 0], [0, 1, 1, 1, 1, 1, 0], [1, 1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1, 1], [0, 0, 0, 1, 0, 0, 0]]; b.forEach((r, j) => r.forEach((v, i) => { if (v) img.px(15 + i, 14 + j, CU[i > 4 ? 5 : i < 2 ? 2 : 4]); })); for (let k = 0; k < 5; k++) img.px(16 + k, 20, CU[1]); img.px(18, 12, CU[6]); for (let y = 24; y < 35; y++) img.px(7, y, VG[y % 3 ? 1 : 0]); img.px(8, 28, VG[1]); img.px(8, 29, VG[0]); return done(img); }
// a valve wheel on a wall-mounted gate valve: bonnet, spindle, wheel with spokes, pipe stubs
function valveWheel() { const img = new Img(40, 38); const sh = new Shape(40, 38); sh.rect(0, 26, 40, 9, 1); sh.rect(12, 18, 16, 9, 2); sh.rect(18, 8, 4, 11, 3); render(img, sh, { 1: cy(CU, 3, { hi: 1 }), 2: bx(CU, 4, { hi: 1 }), 3: cy(IR, 3) });
  band(img, 2, 9, 26, 9, CU); band(img, 31, 38, 26, 9, CU); img.vline(10, 26, 34, CU[1]); img.vline(30, 26, 34, CU[1]); for (let y = -9; y <= 9; y++) for (let x = -9; x <= 9; x++) { const d = Math.hypot(x, y); if (d > 9 || d < 7.3) continue; const l = (x - y) / (d * 1.41); img.px(20 + x, 7 + y, IR[l > 0.4 ? 5 : l > -0.1 ? 4 : 2]); }
  for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI; for (let s = -7; s <= 7; s++) img.px(Math.round(20 + Math.cos(a) * s), Math.round(7 + Math.sin(a) * s), IR[s > 0 ? 4 : 3]); } img.rect(19, 6, 3, 3, IR[5]); img.px(11, 22, VG[1]); img.px(12, 24, VG[0]); return done(img); }
export const ITEMS = [
  { k: 'bronze_mirror', title: 'Bronze-framed hand mirror hung from a hook, dim grey face, verdigris rim', at: 'wall', paint: bronzeMirror },
  { k: 'death_mask', title: 'Bronze death-mask hung from a nail, verdigris in the hollows', at: 'wall', paint: skullBracket },
  { k: 'bellows_hung', title: 'Hand bellows hung on the wall by a cord', at: 'wall', paint: bellowsHung },
  { k: 'poster_diagram', title: 'Tacked paper diagram of a still, in ink lines', at: 'wall', paint: posterDiagram },
  { k: 'key_rack', title: 'Oak board of iron hooks with five great keys', at: 'wall', paint: keyRack },
  { k: 'wall_safe', title: 'Small iron wall safe with a dial and hinge straps', at: 'wall', paint: wallSafe },
  { k: 'thermo_board', title: 'Tall oak board with a glass thermometer and scale', at: 'wall', paint: thermoBoard },
  { k: 'flask_rack', title: 'Bench-board of round flasks standing in turned holes', at: 'wall', paint: flaskRack },
  { k: 'bell_plaque', title: 'Cast copper plaque with a bell and a ring of dashes', at: 'wall', paint: copperPlaque },
  { k: 'valve_wheel', title: 'Wall gate valve with an iron hand wheel', at: 'wall', paint: valveWheel },
];
