// wall decals: see the roster in _extras_a.mjs
import { Img, D, ST, ER, DP, HL, VG, IR, MB, IC, GG, WX, BZ, OK, hash, blob, crack, drop, lerp, plot, blit, mirror } from './_extras_kit.mjs';

// soot rising from a flue joint: widest at the top where it drifts, three stepped tones
const sootStreak = (img) => {
  for (let x = 0; x < 14; x++) { const c = Math.abs(x - 6.5), reach = 44 - Math.round(c * 1.5 + hash(x >> 1, 3) * 6), top = Math.round(c * 0.7 + hash(x, 5) * 2); if (c > 6) continue;
    for (let y = top; y < reach; y++) { const w = (y - top) / (reach - top), t = c < 2.2 ? 0 : c < 4.4 ? 1 : 2; img.px(x, y, w > 0.8 ? ER[2] : t === 0 ? DP[0] : t === 1 ? (w > 0.55 ? ER[0] : DP[1]) : ER[1]); } }
  for (let x = 4; x < 10; x++) img.px(x, 43, IR[0]); };
// a glyph: a few strokes; the sigil arc is two chalk-white lines and these between
const GLYPHS = [[[0, 0, 0, 5], [0, 2, 3, 0], [0, 4, 3, 6]], [[1, 0, 1, 6], [0, 2, 3, 2], [0, 5, 3, 5]], [[0, 0, 3, 3], [3, 0, 0, 3], [1, 4, 1, 6]], [[0, 0, 3, 0], [1, 0, 1, 6], [0, 6, 3, 6]], [[0, 6, 2, 0], [2, 0, 4, 6], [1, 4, 3, 4]], [[0, 1, 3, 1], [0, 4, 3, 4], [1, 1, 1, 4]]];
const runeArc = (img) => {
  const cx = 15, cy = 24, R0 = 22, R1 = 15;
  for (const r of [R0, R1]) for (let a = Math.PI * 1.08; a < Math.PI * 1.92; a += 0.012) { const x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy + Math.sin(a) * r); img.px(x, y, a > Math.PI * 1.45 ? MB[5] : MB[4]); img.px(x + 1, y + 1, MB[2]); }
  [1.2, 1.32, 1.44, 1.56, 1.68, 1.8].forEach((f, i) => { const a = Math.PI * f, gx = Math.round(cx + Math.cos(a) * 18.5) - 2, gy = Math.round(cy + Math.sin(a) * 18.5) - 3; for (const [x0, y0, x1, y1] of GLYPHS[i]) img.line(gx + x0, gy + y0, gx + x1, gy + y1, MB[4]); }); };
const glassCrazing = (img) => {
  const cx = 12, cy = 12;
  for (let k = 0; k < 7; k++) { const a = k / 7 * 6.283 + 0.3, L = 9 + hash(k, 2) * 3; crack(img, cx, cy, Math.round(cx + Math.cos(a) * L), Math.round(cy + Math.sin(a) * L), k + 3, IC[4], { seg: 3, wob: 1 }); }
  for (const r of [4, 7.5]) for (let k = 0; k < 7; k++) { const a0 = k / 7 * 6.283 + 0.3 + 0.1, a1 = (k + 1) / 7 * 6.283 + 0.3 - 0.1; if (hash(k, r, 4) < 0.25) continue; img.line(Math.round(cx + Math.cos(a0) * r), Math.round(cy + Math.sin(a0) * r), Math.round(cx + Math.cos(a1) * (r + 0.6)), Math.round(cy + Math.sin(a1) * (r + 0.6)), IC[3]); }
  for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) if (img.get(x, y) === IC[4] && !img.a(x + 1, y - 1) && x + y > 20) img.px(x + 1, y - 1, IC[6]);
  for (const [x, y] of [[11, 11], [12, 11], [11, 12], [12, 12], [13, 12]]) img.px(x, y, IC[0]); img.px(12, 10, IC[6]); };
const greenSeep = (img) => {
  crack(img, 1, 2, 14, 1, 3, VG[0], { seg: 3, wob: 1 });
  for (const [x, len, w] of [[3, 14, 2], [7, 38, 3], [12, 22, 2]]) for (let j = 0; j < len; j++) { const ww = j > len - 5 ? 1 : w; for (let i = 0; i < ww; i++) img.px(x + i, 2 + j, i === ww - 1 && ww > 1 ? VG[2] : j < 4 ? VG[1] : i === 0 ? VG[0] : VG[1]); }
  for (const [x, len] of [[3, 14], [7, 38], [12, 22]]) { img.px(x, 2 + len, VG[2]); img.px(x, 3 + len, VG[1]); if (len > 30) img.px(x - 1, 3 + len, VG[0]); }
  for (let x = 1; x < 15; x++) { img.px(x, 3, VG[1]); img.px(x, 4, x > 8 ? VG[2] : VG[0]); } for (let j = 5; j < 12; j++) { img.px(6, 2 + j, VG[0]); } };
const rustBloom = (img) => {
  blob(img, 11, 8, 9.5, 7, 2, (x, y, d, u, v) => img.px(x, y, d > 0.8 ? OK[1] : d > 0.55 ? OK[2] : (v < -0.3 && u > 0.1) ? OK[4] : OK[3]), 0.4);
  for (const [x, y] of [[8, 9], [9, 9], [13, 6], [14, 6]]) img.px(x, y, OK[1]);
  for (let j = 0; j < 11; j++) { img.px(11, 14 + (j >> 0) - 3, j < 7 ? OK[2] : 0); img.px(12, 11 + j, j < 8 ? OK[3] : OK[2]); if (j > 6) img.px(11, 11 + j, OK[1]); }
  for (let y = 5; y < 11; y++) for (let x = 9; x < 13; x++) img.px(x, y, IR[x === 12 ? 4 : 2]); img.px(11, 5, IR[5]); img.px(12, 5, IR[5]); for (let x = 9; x < 13; x++) img.px(x, 11, IR[1]); };
const sootHand = (img) => {
  const f = (x, y0, y1) => { for (let y = y0; y <= y1; y++) { img.px(x, y, ER[1]); img.px(x + 1, y, DP[0]); } };
  img.poly([[2, 9], [3, 15], [8, 16], [13, 14], [13, 9]], DP[0]); for (let y = 9; y < 15; y++) img.px(2, y, ER[1]);
  f(2, 3, 9); f(5, 1, 9); f(8, 2, 9); f(11, 4, 9); for (let k = 0; k < 5; k++) { img.px(1 - (k > 2 ? 0 : 0) + 0, 12 - k, 0); }
  img.line(0, 8, 2, 12, ER[1]); img.line(1, 8, 3, 12, DP[0]); img.px(0, 7, ER[1]); img.px(1, 7, DP[0]);
  for (const x of [4, 7, 10]) for (let y = 16; y < 20; y++) img.px(x, y, y > 18 ? ER[1] : DP[0]); };
// crystals creeping out of a corner: tapered prisms, a lit face to the upper right, a dark one below
function prism(img, bx, by, a, L, w, c) {
  const dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx, T = [bx + dx * L, by + dy * L], A = [bx + nx * w, by + ny * w], B = [bx - nx * w, by - ny * w];
  const up = ny < 0 ? A : B, dn = ny < 0 ? B : A; img.poly([[bx, by], up, T], c[2]); img.poly([[bx, by], dn, T], c[0]); img.line(Math.round(bx), Math.round(by), Math.round(T[0]), Math.round(T[1]), c[1]); img.line(Math.round(up[0]), Math.round(up[1]), Math.round(T[0]), Math.round(T[1]), c[3]); }
const crystalBloom = (img) => {
  blob(img, 5, 17, 7, 4.5, 3, (x, y, d) => img.px(x, y, d > 0.6 ? IC[1] : IC[2]), 0.3);
  for (const [bx, by, a, L, w, c] of [[4, 18, -1.3, 14, 2.4, [IC[2], IC[3], IC[4], IC[5]]], [7, 18, -0.6, 13, 2.2, [IC[2], IC[3], IC[4], IC[6]]], [3, 19, -0.15, 11, 1.8, [IC[1], IC[2], IC[3], IC[5]]], [9, 19, -0.95, 9, 1.8, [IC[2], IC[3], IC[5], IC[6]]], [2, 17, -1.9, 8, 1.6, [IC[1], IC[2], IC[3], IC[4]]]]) prism(img, bx, by, a, L, w, c);
  for (let x = 0; x < 15; x++) img.px(x, 20, IC[1]); };
const verdigrisDrip = (img) => {
  for (let x = 0; x < 12; x++) { img.px(x, 0, BZ[x > 7 ? 5 : 4]); img.px(x, 1, BZ[x > 7 ? 4 : 3]); img.px(x, 2, BZ[2]); }
  for (let x = 1; x < 11; x++) { img.px(x, 3, VG[1]); img.px(x, 4, x > 6 ? VG[2] : VG[0]); }
  for (const [x, len] of [[2, 10], [5, 24], [8, 16]]) { for (let j = 0; j < len; j++) { img.px(x, 5 + j, VG[0]); img.px(x + 1, 5 + j, j % 7 < 4 ? VG[2] : VG[1]); } img.px(x, 5 + len, VG[1]); img.px(x + 1, 5 + len, VG[2]); img.px(x + 1, 6 + len, VG[1]); } };
// a parchment pinned up: torn edge, a nail, a diagram of a circle and a triangle (shapes, never text)
const parchmentPinned = (img) => {
  const pts = [[2, 2], [8, 1], [16, 2], [17, 8], [15, 13], [17, 19], [14, 24], [9, 22], [5, 25], [2, 21], [3, 14], [1, 8]];
  img.poly(pts, WX[2]); for (let y = 2; y < 24; y++) for (let x = 1; x < 18; x++) if (img.a(x, y)) { if (!img.a(x - 1, y) || y > 20) img.px(x, y, WX[1]); if (x > 14) img.px(x, y, WX[1]); }
  for (let x = 2; x < 17; x++) if (img.a(x, 1) || img.a(x, 2)) { const y = img.a(x, 1) ? 1 : 2; img.px(x, y, WX[0]); }
  const ink = OK[1]; for (let a = 0; a < 6.3; a += 0.12) img.px(Math.round(9 + Math.cos(a) * 4.5), Math.round(12 + Math.sin(a) * 4.5), ink);
  img.line(9, 8, 5, 15, ink); img.line(5, 15, 13, 15, ink); img.line(13, 15, 9, 8, ink); img.line(9, 7, 9, 17, ink);
  img.hline(4, 9, 20, ink); img.hline(4, 12, 22, ink); img.hline(4, 6, 5, ink); img.hline(10, 13, 5, ink);
  img.px(9, 3, IR[5]); img.px(10, 3, IR[3]); img.px(9, 4, IR[2]); img.px(10, 4, IR[1]); img.px(8, 4, ER[1]); img.px(8, 5, ER[1]); };
const chalkTally = (img) => {
  const stroke = (x, y0, y1) => { for (let y = y0; y <= y1; y++) img.px(x, y, y === y0 ? MB[6] : MB[4]); };
  let x = 1; for (const n of [5, 5, 3]) { for (let i = 0; i < Math.min(4, n); i++) stroke(x + i * 2, 2 + (i === 2 ? 1 : 0), 8); if (n >= 5) img.line(x - 1, 8, x + 7, 3, MB[5]); x += n >= 5 ? 10 : 7; if (n < 5) break; }
  img.px(0, 10, MB[3]); img.px(1, 10, MB[3]); for (let i = 0; i < 5; i++) img.px(14 + i, 10, MB[2]); };
const sulphurStain = (img) => {
  blob(img, 12, 8, 11, 6.5, 6, (x, y, d, u, v) => { let t = d > 0.82 ? 0 : d > 0.5 ? 1 : 0; if (d > 0.35 && d < 0.8 && ((x >> 1) + (y >> 1)) % 3 === 0) t = 2; if (v < -0.3 && u > 0.1 && d > 0.4) t = 2; img.px(x, y, GG[t]); }, 0.4);
  crack(img, 6, 11, 18, 5, 8, ER[0], { seg: 3, wob: 1 }); for (const [x, y] of [[8, 5], [15, 11]]) { img.px(x, y, GG[3]); img.px(x + 1, y, GG[2]); } };
// a cobweb in the top-left corner: five rays and sagging strands, a husk of a fly caught in it
const webCorner = (img) => {
  const n = 6, rad = 27, R = [ST[6], ST[5]];
  const P = (k, r) => [Math.round(Math.cos(k / (n - 1) * Math.PI / 2) * r), Math.round(Math.sin(k / (n - 1) * Math.PI / 2) * r)];
  for (let k = 0; k < n; k++) { const [x, y] = P(k, k === 0 || k === n - 1 ? rad : rad * (0.78 + hash(k, 2) * 0.18)); img.line(0, 0, x, y, R[0]); }
  for (let r = 6; r <= rad; r += 5) for (let k = 0; k + 1 < n; k++) { if (hash(k, r, 2) < 0.12) continue; const a = P(k, r), b = P(k + 1, r), mx = Math.round((a[0] + b[0]) / 2 * 0.82), my = Math.round((a[1] + b[1]) / 2 * 0.82); img.line(a[0], a[1], mx, my, R[1]); img.line(mx, my, b[0], b[1], R[1]); }
  for (const [x, y] of [[9, 12], [10, 12], [9, 13], [10, 13]]) img.px(x, y, ST[2]); img.px(8, 12, ST[4]); img.px(11, 13, ST[4]); for (const [x, y] of [[2, 2], [3, 2], [2, 3]]) img.px(x, y, ST[4]); };
export const ITEMS_B = [
  D('soot_streak', 'soot rising in a streak from a flue joint', 'wall', 14, 44, sootStreak),
  D('rune_arc', 'two arcs of chalk with sigil marks between', 'wall', 30, 26, runeArc),
  D('glass_crazing', 'a pane cracked into radiating crazing', 'wall', 24, 24, glassCrazing),
  D('green_seep', 'green reagent seeping down from a crack', 'wall', 16, 40, greenSeep),
  D('rust_bloom', 'rust blooming round a bolt head, streaking down', 'wall', 22, 20, rustBloom),
  D('soot_hand', 'a sooty handprint smeared down the wall', 'wall', 14, 18, sootHand),
  D('crystal_bloom', 'crystals creeping out of a corner', 'wall', 24, 22, crystalBloom),
  D('verdigris_drip', 'green verdigris dripping from a bronze joint', 'wall', 12, 30, verdigrisDrip),
  D('parchment_pinned', 'a torn diagram pinned up with a nail', 'wall', 18, 26, parchmentPinned),
  D('chalk_tally', 'chalk tally marks in fives', 'wall', 22, 12, chalkTally),
  D('sulphur_stain', 'sulphur crust round a crack', 'wall', 24, 16, sulphurStain),
  D('web_corner', 'a cobweb in the corner with a dried fly', 'wall', 28, 28, webCorner),
];
