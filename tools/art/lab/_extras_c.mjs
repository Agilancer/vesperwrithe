// edge and trim pieces: see the roster in _extras_a.mjs
import { Img, Shape, render, BZ, VG, IR, ST, ER, DP, HL, GN, MB, hash, idx, block, done, Item, OL, rivet, plot, P, mk } from './_extras_kit.mjs';

// a stair nosing of cast bronze: a bevelled lip with grip grooves and a countersunk rivet at each end
function brassNosing() {
  const img = new Img(64, 8);
  block(img, 0, 0, 64, 3, BZ, 5, { hi: 1 }); block(img, 0, 3, 64, 4, BZ, 4, { hi: 0 }); block(img, 0, 7, 64, 1, BZ, 2, { hi: 0 });
  for (let x = 6; x < 58; x += 3) { img.px(x, 3, BZ[2]); img.px(x, 4, BZ[2]); img.px(x, 5, BZ[2]); img.px(x + 1, 3, BZ[6]); }
  for (const x of [1, 60]) { img.px(x, 4, BZ[6]); img.px(x + 1, 4, BZ[3]); img.px(x, 5, BZ[2]); img.px(x + 1, 5, BZ[2]); }
  for (let x = 20; x < 30; x++) img.px(x, 2, BZ[4]); for (let x = 40; x < 52; x++) if (x % 3) img.px(x, 6, BZ[3]);   // wear on the lip, verdigris-free
  for (const [x, y] of [[44, 6], [45, 6]]) img.px(x, y, VG[2]);
  return done(img); }
// the cap on the end of a copper-topped bench: a rolled lip, a flat face, rivets, green creeping up from below
function copperCap() {
  const img = new Img(32, 14);
  block(img, 0, 0, 32, 3, BZ, 5, { hi: 1 }); block(img, 1, 3, 30, 9, BZ, 4, { hi: 0 }); block(img, 3, 12, 26, 2, BZ, 2, { hi: 0 });
  for (let x = 2; x < 30; x++) img.px(x, 3, BZ[x < 12 ? 4 : 6]);
  for (const x of [4, 26]) for (const y of [5, 8]) rivet(img, x, y, BZ, 5);
  for (let x = 1; x < 31; x++) { const g = 3 + ((x > 8 && x < 13) || (x > 20 && x < 24) ? 2 : 0); for (let j = 0; j < g; j++) img.px(x, 11 - j, j === g - 1 ? VG[2] : VG[1]); }
  for (let y = 4; y < 9; y++) img.px(15, y, BZ[3]);   // the seam
  return done(img); }
function leadFlashing() {
  const img = new Img(48, 12), L = [IR[2], IR[3], IR[4], IR[5]];
  for (let x = 0; x < 48; x++) { img.px(x, 0, L[3]); img.px(x, 1, L[2]); }
  for (let y = 2; y < 11; y++) for (let x = 0; x < 48; x++) img.px(x, y, y > 8 ? L[0] : L[1]);
  for (let x = 0; x < 48; x++) img.px(x, 11, IR[1]);
  for (const sx of [15, 31]) for (let y = 2; y < 11; y++) { img.px(sx, y, IR[1]); img.px(sx + 1, y, L[3]); }
  for (let x = 3; x < 46; x += 4) { if (x % 16 < 3 && x % 16 > 12) continue; img.px(x, 3, L[3]); img.px(x + 1, 3, IR[1]); img.px(x + 1, 4, IR[1]); }
  for (const [x, w] of [[5, 8], [21, 6], [37, 7]]) for (let i = 0; i < w; i++) img.px(x + i, 7, L[2]);   // slump
  for (let x = 6; x < 15; x++) img.px(x, 9, VG[0]); for (let x = 8; x < 13; x++) img.px(x, 10, VG[1]);
  return done(img); }
function tileBorder() {
  const img = new Img(64, 10);
  for (let k = 0; k < 8; k++) { const x = k * 8, g = k % 2 === 0; block(img, x, 1, 8, 8, g ? VG : ER, g ? 1 : 3, { hi: 1 }); for (let y = 2; y < 8; y++) img.px(x + 7, y, g ? VG[0] : ER[2]); img.px(x + 7, 1, g ? VG[0] : ER[2]);
    if (g) { for (let j = 0; j < 3; j++) { img.px(x + 3, 3 + j, VG[2]); img.px(x + 4, 3 + j, VG[2]); } img.px(x + 3, 6, VG[2]); img.px(x + 4, 6, VG[2]); img.px(x + 2, 4, VG[2]); img.px(x + 5, 4, VG[2]); } else { for (let i = 2; i < 6; i++) img.px(x + i, 4 + (i & 1), BZ[3]); } }
  for (let x = 0; x < 64; x++) { img.px(x, 0, BZ[x > 40 ? 5 : 4]); img.px(x, 9, BZ[2]); }
  return done(img); }
// two courses of brick at the foot of the wall, soot climbing out of the joints
function sootedSkirting() {
  const img = new Img(96, 14);
  for (let c = 0; c < 2; c++) { const y0 = c * 7, off = c ? 6 : 0; for (let k = -1; k < 9; k++) { const x0 = off + k * 12; for (let j = 0; j < 6; j++) for (let i = 0; i < 11; i++) { const x = x0 + i, y = y0 + j; if (x < 0 || x > 95) continue; let t = 3 + (j === 0 ? 2 : 0) + (i === 10 ? 1 : 0) - (j === 5 ? 1 : 0) - (i === 0 ? 1 : 0) + (hash(k, c, 3) > 0.6 ? 1 : 0) - (hash(k, c, 8) > 0.7 ? 1 : 0); img.px(x, y, idx(HL, t)); } } for (let x = 0; x < 96; x++) img.px(x, y0 + 6, ER[0]); }
  for (let x = 0; x < 96; x++) img.px(x, 13, ER[0]);
  for (const [x0, w, h] of [[8, 14, 6], [34, 9, 5], [58, 16, 7], [82, 10, 5]]) for (let x = x0; x < x0 + w; x++) { const hh = Math.round(h * Math.sin((x - x0 + 0.5) / w * Math.PI) + 1); for (let j = 0; j < hh; j++) { const y = 12 - j; if (img.a(x, y)) img.px(x, y, j > hh - 2 ? HL[2] : j > hh - 4 ? HL[1] : ER[0]); } }
  return done(img); }
// angle iron where wall meets floor: a vertical flange up the wall and a foot plate bolted to the flags
function ironAngle() {
  return mk(16, 32, (s) => { s.rect(1, 0, 5, 28, 1); s.rect(0, 26, 16, 4, 2); s.rect(6, 22, 3, 5, 3); s.rect(0, 0, 7, 2, 2); },
    { 1: P(IR, 3, 'box', { hi: 1 }), 2: P(IR, 3, 'box', { hi: 2 }), 3: P(IR, 2, 'box', { hi: 1 }) },
    (img) => { for (const [x, y] of [[2, 7], [2, 17]]) { img.px(x, y, IR[5]); img.px(x + 1, y, IR[3]); img.px(x, y + 1, IR[1]); img.px(x + 1, y + 1, IR[1]); }
      for (const x of [3, 12]) { img.px(x, 27, IR[5]); img.px(x + 1, 27, IR[3]); img.px(x, 28, IR[1]); img.px(x + 1, 28, IR[1]); }
      for (let y = 3; y < 25; y++) img.px(5, y, IR[4]); for (let y = 21; y < 26; y++) img.px(1, y, ER[3]); img.px(2, 22, ER[3]); }); }
// a course of green glass bricks in lead came: each block deep bottle-green with a pale swirl and a bright corner
function glassBrickCourse() {
  const img = new Img(64, 14), L = [IR[1], IR[2], IR[3]];
  for (let x = 0; x < 64; x++) { img.px(x, 0, L[2]); img.px(x, 1, L[1]); img.px(x, 12, L[1]); img.px(x, 13, L[0]); }
  for (let k = 0; k < 5; k++) { const x0 = 1 + k * 13; for (let j = 0; j < 10; j++) for (let i = 0; i < 11; i++) { const u = i / 10, v = j / 9; let t = 2 + (u > 0.75 ? 1 : 0) - (u < 0.2 ? 1 : 0) + (v < 0.2 ? 1 : 0) - (v > 0.8 ? 1 : 0); const sw = Math.abs(Math.sin(u * 4 + k * 1.7) * 3 + 4 - j) < 0.8; if (sw) t += 1; img.px(x0 + i, 2 + j, GN[Math.max(1, Math.min(5, t))]); }
    img.px(x0 + 8, 3, GN[5]); img.px(x0 + 9, 3, GN[5]); img.px(x0 + 9, 4, GN[5]); img.px(x0 + 3, 8, GN[2]); for (let j = 0; j < 10; j++) { img.px(x0 + 11, 2 + j, L[1]); img.px(x0 - 1, 2 + j, L[1]); } for (let j = 1; j < 9; j++) img.px(x0 + 11, 2 + j, L[2]); }
  for (let j = 0; j < 12; j++) { img.px(0, 1 + j, L[1]); img.px(63, 1 + j, L[0]); }
  return done(img); }
function gratingTrim() {
  const img = new Img(48, 8);
  block(img, 0, 0, 48, 2, BZ, 5, { hi: 1 }); block(img, 0, 6, 48, 2, BZ, 3, { hi: 1 });
  for (let x = 0; x < 48; x++) for (let y = 2; y < 6; y++) img.px(x, y, DP[0]);
  for (let x = 1; x < 48; x += 4) { for (let y = 2; y < 6; y++) { img.px(x, y, BZ[y === 2 ? 5 : 4]); img.px(x + 1, y, BZ[y === 5 ? 2 : 3]); } }
  for (const x of [0, 46]) { for (let y = 0; y < 8; y++) { img.px(x, y, BZ[3]); img.px(x + 1, y, BZ[4]); } }
  for (let x = 20; x < 27; x++) img.px(x, 7, VG[1]); img.px(22, 6, VG[2]);
  return done(img); }
// a horizontal copper pipe with flanged collars, bolted clamps and a green weep at each joint
function pipeRun() {
  return mk(64, 10, (s) => { s.rect(0, 1, 64, 8, 1); for (const x of [14, 44]) s.rect(x, 0, 5, 10, 2); for (const x of [29]) s.rect(x, 0, 3, 10, 3); },
    { 1: P(BZ, 3, 'cylH'), 2: P(BZ, 4, 'cylH'), 3: P(BZ, 3, 'box', { hi: 1 }) },
    (img) => { for (const x of [15, 45]) { img.px(x, 2, BZ[6]); img.px(x + 1, 2, BZ[3]); img.px(x, 7, BZ[6]); img.px(x + 1, 7, BZ[3]); }
      for (const x of [14, 44]) { for (let j = 0; j < 3; j++) { img.px(x + 5, 8 + j - 0, 0); } for (let y = 8; y < 10; y++) { img.px(x + 1, y, VG[1]); img.px(x + 2, y, VG[2]); } }
      for (let x = 3; x < 12; x++) img.px(x, 3, BZ[6]); for (let x = 50; x < 60; x++) img.px(x, 3, BZ[6]); }); }
function beadDripBand() {
  const img = new Img(64, 8);
  block(img, 0, 0, 64, 2, HL, 5, { hi: 1 });
  for (let k = 0; k < 10; k++) { const x = 1 + k * 6.4 | 0; for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const u = (i - 2.5) / 3, v = (j - 1.5) / 2.2; if (u * u + v * v > 1) continue; img.px(x + i, 2 + j, idx(HL, 4 + (u > 0.2 && v < 0 ? 2 : u > 0.2 ? 1 : v > 0.3 ? -1 : 0))); } }
  for (let x = 0; x < 64; x++) { img.px(x, 6, HL[2]); img.px(x, 7, x % 8 < 2 ? DP[0] : ER[0]); }
  for (const x of [10, 38]) img.px(x, 6, ER[0]);
  return done(img); }
function obsidianCoping() {
  const img = new Img(40, 12);
  for (let y = 0; y < 12; y++) for (let x = 0; x < 40; x++) { let c = y < 2 ? IR[3] : y < 6 ? DP[2] : y < 10 ? DP[1] : DP[0]; if (x > 35) c = y < 2 ? IR[4] : DP[3]; if (y === 2) c = DP[3]; img.px(x, y, c); }
  for (let x = 20; x < 36; x++) { img.px(x, 3, IR[3]); } for (let i = 0; i < 6; i++) img.px(4 + i, 4 + (i >> 1), IR[3]);
  for (let y = 4; y < 9; y++) img.px(26 + (y >> 1), y, DP[3]);
  const pts = [[8, 3], [10, 5], [9, 7], [12, 9], [13, 11]]; for (let i = 0; i + 1 < pts.length; i++) { img.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], VG[1]); img.line(pts[i][0] + 1, pts[i][1], pts[i + 1][0] + 1, pts[i + 1][1], VG[0]); } img.px(10, 6, VG[2]); img.px(9, 8, VG[2]); img.px(12, 10, VG[2]);
  const q = [[28, 7], [30, 9], [29, 11]]; for (let i = 0; i + 1 < q.length; i++) img.line(q[i][0], q[i][1], q[i + 1][0], q[i + 1][1], VG[0]);
  return done(img); }
// four glazed tiles, each with a figure in verdigris: retort, flask, alembic, crystal
function tileFrieze() {
  const img = new Img(64, 16), F = (R, b, fn) => fn;
  const fill = (x0, pts, ell) => {};
  const draw = [
    (x, y) => { img.ellipse(x + 4, y + 7, 4.2, 3.6, (X, Y, u, v) => (v < -0.4 && u > 0 ? VG[2] : VG[1])); img.line(x + 5, y + 4, x + 9, y + 1, VG[2]); img.line(x + 6, y + 4, x + 10, y + 2, VG[1]); img.line(x + 10, y + 1, x + 11, y + 5, VG[2]); img.px(x + 11, y + 6, VG[2]); img.px(x + 8, y + 10, ER[0]); img.hline(x + 2, x + 6, y + 11, BZ[3]); },
    (x, y) => { img.poly([[x + 5, y + 4], [x + 8, y + 4], [x + 11, y + 10], [x + 2, y + 10]], VG[1]); img.rect(x + 5, y + 0, 4, 5, VG[1]); for (let j = 0; j < 5; j++) img.px(x + 8, y + j, VG[2]); for (let j = 5; j < 10; j++) img.px(x + 10 - (j - 5) * 0.3 | 0, y + j, VG[2]); img.hline(x + 2, x + 11, y + 10, VG[0]); img.hline(x + 4, x + 9, y + 7, VG[2]); img.hline(x + 4, x + 9, y + 8, VG[0]); },
    (x, y) => { img.ellipse(x + 4, y + 8, 3.8, 3, VG[1]); img.rect(x + 3, y + 3, 3, 4, VG[1]); img.ellipse(x + 4, y + 3, 2.6, 2.2, VG[2]); img.line(x + 7, y + 2, x + 11, y + 5, VG[2]); img.line(x + 7, y + 3, x + 11, y + 6, VG[1]); img.px(x + 11, y + 7, VG[2]); img.hline(x + 1, x + 8, y + 11, BZ[3]); for (let j = 0; j < 4; j++) img.px(x + 6, y + 6 + j, VG[2]); },
    (x, y) => { img.poly([[x + 1, y + 11], [x + 3, y + 5], [x + 5, y + 11]], VG[1]); img.poly([[x + 4, y + 11], [x + 7, y + 0], [x + 10, y + 11]], VG[1]); img.poly([[x + 8, y + 11], [x + 10, y + 6], [x + 12, y + 11]], VG[1]); for (const [a, b, c] of [[7, 0, 11], [3, 5, 11], [10, 6, 11]]) img.vline(x + a, y + b + 1, y + c - 1, VG[2]); img.hline(x + 1, x + 12, y + 11, VG[0]); },
  ];
  draw.forEach((f, k) => { const x0 = k * 16; block(img, x0, 1, 16, 14, ER, 2, { hi: 1 }); for (let y = 2; y < 14; y++) img.px(x0 + 15, y, ER[0]); for (let x = 0; x < 15; x++) img.px(x0 + x, 14, ER[0]); f(x0 + 2, 2); });
  for (let x = 0; x < 64; x++) { img.px(x, 0, BZ[x > 40 ? 5 : 4]); img.px(x, 15, BZ[2]); }
  return done(img); }
export const ITEMS_C = [
  Item('brass_nosing', 'cast bronze stair nosing with grip grooves and rivets', 'floor', brassNosing), Item('copper_cap', 'copper cap on a bench end with green creeping up', 'wall', copperCap),
  Item('lead_flashing', 'riveted lead flashing with slumped seams', 'wall', leadFlashing), Item('tile_border', 'glazed tile border in verdigris and brown between bronze lines', 'wall', tileBorder),
  Item('sooted_skirting', 'two courses of brick at the wall foot, soot climbing the joints', 'floor', sootedSkirting), Item('iron_angle', 'bolted angle iron at the wall and floor corner', 'floor', ironAngle),
  Item('glass_brick_course', 'a course of green glass bricks in lead came', 'wall', glassBrickCourse), Item('grating_trim', 'bronze grating strip over a drain slot', 'floor', gratingTrim),
  Item('pipe_run', 'copper pipe run with flanged collars and weeping joints', 'wall', pipeRun), Item('bead_drip_band', 'bead-and-reel moulding over a drip groove', 'wall', beadDripBand),
  Item('obsidian_coping', 'obsidian coping stone with a green fissure', 'wall', obsidianCoping), Item('tile_frieze', 'tile frieze of a retort, flask, alembic and crystal', 'wall', tileFrieze),
];
