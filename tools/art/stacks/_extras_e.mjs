// light fixtures: see the roster in _extras_a.mjs. Flames are the game's: each piece gives the points where they stand.
import { Img, Shape, render, OK, BZ, IR, WX, SK, GD, GR, GL, ER, FL, block, hash, idx, done, Item, OL, BL } from './_extras_kit.mjs';

// one step darker for every bronze and gold pixel: a lamp must not outshine the hero
const dimBronze = (img) => { const m = new Map(); for (const R of [BZ, GD]) for (let i = 2; i < R.length; i++) m.set(R[i], R[i - 1]); return img.recolor((c) => m.get(c) ?? c); };
const P = (R, b, mode = 'cyl', o = {}) => ({ R, b, mode, ...o });
const plot = (img, rows, x, y, pal) => rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (pal[r[i]] !== undefined) img.px(x + i, y + j, pal[r[i]]); });
// a glass globe: edge in glass tones, a dim amber interior where the flame shows, a streak of light on the left
function globe(img, cx, cy, rx, ry, cut = 0, g = [3, 4, 4]) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, d = u * u + v * v; if (d > 1 || (cut && v > cut)) continue;
    img.px(x, y, d > 0.74 ? GL[u > 0 ? g[0] : g[1]] : GD[v > 0.3 ? 2 : 1]); if (d < 0.7 && u < -0.45 && v > -0.6 && v < 0.5) img.px(x, y, GL[g[2]]); } }

function lampWall() {
  const img = new Img(20, 36);
  block(img, 0, 8, 4, 22, BZ, 4, { hi: 1 }); img.px(1, 12, BZ[6]); img.px(1, 26, BZ[6]);
  for (let x = 4; x < 11; x++) { img.px(x, 24, BZ[5]); img.px(x, 25, BZ[3]); img.px(x, 26, BZ[2]); } img.px(4, 27, BZ[2]); img.px(5, 28, BZ[2]);
  for (let k = 0; k < 4; k++) { img.px(5 + k, 20 + (k < 2 ? 0 : 0), BZ[3]); }
  // the font: a squat bowl with a burner collar
  plot(img, ['.eeeeeee.', 'eeeeeeeee', '.ddddddd.', '..ccccc..'], 7, 21, { e: BZ[5], d: BZ[3], c: BZ[2] }); img.px(10, 25, BZ[2]); img.px(11, 25, BZ[3]);
  for (let i = 0; i < 5; i++) img.px(9 + i, 20, i > 2 ? BZ[6] : BZ[4]);
  // glass shade
  globe(img, 11.5, 11.5, 6, 8.2, 0.95); for (let i = 0; i < 4; i++) { img.px(10 + i, 2, BZ[4 + (i > 2 ? 1 : 0)]); } img.px(11, 1, BZ[5]); img.px(12, 1, BZ[3]);
  for (let i = 0; i < 4; i++) { img.px(9 + i, 19, BZ[4]); }
  img.px(11, 18, WX[1]); img.px(12, 18, WX[2]); img.px(11, 17, WX[2]);
  return { img: dimBronze(done(img, {})), flames: [[11, 15]] }; }
function lampHang() {
  const W = 26, H = 56, img = new Img(W, H), sh = new Shape(W, H);
  // chain and ceiling ring
  for (let y = 0; y < 14; y++) { const k = y % 4; img.px(13 + (k === 1 ? 1 : 0), y, IR[k < 2 ? 4 : 3]); img.px(12 + (k === 3 ? 0 : 0), y, k === 2 ? IR[2] : 0 || IR[2]); }
  for (let x = 10; x < 17; x++) img.px(x, 0, IR[3]);
  // brass hood, a cone with a rolled lip
  sh.turn(13, [[12, 2], [14, 4], [18, 8], [20, 11]], 1);
  sh.turn(13, [[34, 5], [37, 7], [41, 10], [47, 10], [51, 6], [54, 3]], 2);
  render(img, sh, { 1: P(BZ, 4, 'cyl'), 2: P(BZ, 4, 'cyl') });
  for (let x = 4; x < 22; x++) img.px(x, 21, BZ[x > 15 ? 5 : 3]);
  // glass chimney: a slim tube with a belly
  globe(img, 13, 29, 5.6, 7.5, 0, [1, 2, 2]);
  for (let i = 0; i < 10; i++) img.px(8 + i, 35, BZ[i > 6 ? 5 : 3]); img.px(13, 36, WX[1]); img.px(14, 36, WX[2]);
  for (let x = 7; x < 20; x++) img.px(x, 33 + 3, BZ[x > 13 ? 5 : 3]);
  for (const [x, y] of [[8, 42], [10, 44], [16, 44], [18, 42]]) img.px(x, y, BZ[6]);
  img.px(13, 55, BZ[5]);
  return { img: dimBronze(done(img)), flames: [[13, 31]] }; }
function lampReading() {
  const W = 28, H = 64, img = new Img(W, H), sh = new Shape(W, H);
  sh.turn(14, [[60, 5], [61, 8], [63, 9.5], [64, 9.5]], 1); sh.rect(13, 28, 2, 32, 2); sh.rect(11, 52, 6, 2, 3);
  render(img, sh, { 1: P(BZ, 3, 'cyl'), 2: P(BZ, 3, 'cyl'), 3: P(BZ, 4, 'cyl') });
  // oil font on the pole
  plot(img, ['..eeeeee..', '.eeeeeeee.', 'eddddddddd', '.ccccccc..'], 9, 24, { e: BZ[5], d: BZ[3], c: BZ[2] });
  for (let x = 12; x < 17; x++) img.px(x, 23, BZ[4]);
  // small chimney and a wick
  for (let j = 0; j < 8; j++) { img.px(11, 15 + j, GL[4]); img.px(17, 15 + j, GL[3]); img.px(12 + (j & 1) * 0, 15 + j, GD[1]); for (let x = 12; x < 17; x++) img.px(x, 15 + j, GD[j > 4 ? 2 : 1]); }
  img.px(13, 22, WX[1]); img.px(14, 22, WX[2]);
  // green glass shade: a shallow dome with a brass rim, light inside
  for (let y = 3; y <= 14; y++) { const hw = 3 + (y - 3) * 0.72 + (y > 11 ? 0.8 : 0); for (let x = Math.floor(14 - hw); x < 14 + hw; x++) { const u = (x + 0.5 - 14) / hw; let t = 3 + (u > 0.35 ? 1 : 0) - (u < -0.5 ? 1 : 0) + (y < 6 ? 1 : 0) - (y > 12 ? 1 : 0); if (u < -0.45 && u > -0.7 && y > 5 && y < 12) t = 5; img.px(x, y, GR[Math.max(1, Math.min(5, t))]); } }
  for (let x = 4; x < 25; x++) img.px(x, 15, BZ[x > 18 ? 5 : 3]); for (let x = 6; x < 23; x++) img.px(x, 16, x > 8 && x < 20 ? GD[2] : GD[1]);
  img.px(13, 1, BZ[5]); img.px(14, 1, BZ[3]); img.px(13, 2, BZ[3]); img.px(14, 2, BZ[2]);
  return { img: dimBronze(done(img)), flames: [[14, 19]] }; }
function sconceCandle() {
  const img = new Img(18, 34);
  // back plate: an oval boss with a ring
  for (let y = 6; y < 30; y++) for (let x = 0; x < 5; x++) { const v = (y - 18) / 12; if (x * x * 0.1 + v * v > 1 - (x < 1 ? 0.3 : 0)) continue; img.px(x, y, BZ[x === 0 ? 2 : x > 3 ? 5 : 4 - (y > 24 ? 1 : 0)]); } img.px(2, 18, BZ[6]); img.px(2, 11, BZ[2]); img.px(2, 25, BZ[2]);
  // S arm
  for (let k = 0; k < 11; k++) { const x = 4 + k, y = 24 - Math.round(Math.sin(k / 10 * 3.1416) * 2.4) + (k > 7 ? 0 : 0); img.px(x, y, BZ[5]); img.px(x, y + 1, BZ[4]); img.px(x, y + 2, BZ[2]); }
  // the drip pan: a dish
  for (let i = 0; i < 12; i++) { img.px(6 + i - 0, 22, BZ[i > 8 ? 6 : 5]); } for (let i = 1; i < 11; i++) img.px(6 + i, 23, BZ[i > 7 ? 4 : 3]); for (let i = 2; i < 9; i++) img.px(6 + i, 24, BZ[2]);
  // the socket: a cup the candle stands in
  for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) { if (j === 0 && (i === 0 || i === 5)) { img.px(9 + i, 17 + j, BZ[6]); continue; } img.px(9 + i, 17 + j, BZ[i > 3 ? 6 : i < 1 ? 2 : j === 4 ? 3 : 4]); }
  img.px(9, 17, BZ[3]);
  // the candle, narrower than the socket, rising out of it, with a drip
  for (let j = 0; j < 10; j++) { img.px(11, 7 + j, WX[1]); img.px(12, 7 + j, WX[2]); } img.px(11, 6, WX[1]); img.px(12, 6, WX[2]); img.px(13, 8, WX[1]); img.px(13, 9, WX[2]); img.px(12, 5, IR[1]);
  return { img: dimBronze(done(img)), flames: [[12, 3]] }; }
function taperStand() {
  const W = 20, H = 62, img = new Img(W, H), sh = new Shape(W, H);
  sh.line(10, 48, 2, 60, 1, 2); sh.line(10, 48, 18, 60, 1, 2); sh.line(10, 48, 10, 60, 1, 2);
  sh.turn(10, [[12, 1.2], [26, 1.6], [28, 3], [30, 3], [31, 1.6], [44, 1.6], [47, 3.6], [49, 3.6]], 2); sh.turn(10, [[9, 3], [11, 3], [12, 1]], 2);
  sh.turn(10, [[8, 4.2], [11, 3.2], [12, 1.5]], 3);
  render(img, sh, { 1: P(IR, 3, 'cyl'), 2: P(IR, 4, 'cyl'), 3: P(BZ, 3, 'cyl') });
  for (let j = 0; j < 7; j++) { img.px(9, 3 + j, WX[1]); img.px(10, 3 + j, WX[2]); } img.px(9, 2, WX[1]); img.px(10, 2, WX[2]); img.px(10, 1, IR[1]);
  for (const [x, y] of [[2, 60], [3, 60], [17, 60], [16, 60]]) img.px(x, y, IR[2]);
  // a small snuffer hung on a ring on the stem
  img.px(12, 30, IR[4]); img.px(13, 31, IR[4]); img.px(13, 32, IR[3]); img.px(13, 33, IR[3]); for (let j = 0; j < 3; j++) { img.px(12, 34 + j, BZ[4]); img.px(13, 34 + j, BZ[3]); } img.px(12, 37, BZ[5]);
  return { img: dimBronze(done(img)), flames: [[10, 0]] }; }
function lanternHook() {
  const img = new Img(24, 44);
  block(img, 0, 1, 4, 14, IR, 3, { hi: 1 }); img.px(1, 4, IR[5]); img.px(1, 12, IR[5]);
  for (let x = 4; x < 17; x++) { img.px(x, 3, IR[5]); img.px(x, 4, IR[4]); img.px(x, 5, IR[2]); } for (let k = 0; k < 7; k++) { img.px(4 + k, 14 - k, IR[3]); img.px(5 + k, 14 - k, IR[4]); }
  for (let j = 0; j < 4; j++) { img.px(16, 6 + j, IR[4]); img.px(17, 5 + j, IR[3]); } img.px(16, 10, IR[5]); img.px(15, 11, IR[4]); img.px(16, 11, IR[3]); img.px(15, 12, IR[3]);
  // the ring, then a tin cone cap pierced with holes
  for (let a = 0; a < 12; a++) { const t = a / 12 * 6.283; img.px(Math.round(14 + Math.cos(t) * 2), Math.round(14 + Math.sin(t) * 2), IR[4]); }
  for (let j = 0; j < 5; j++) for (let i = 0; i < 14 - (4 - j) * 2 + 0; i++) { const w = 4 + j * 2, x0 = 15 - w / 2; if (i >= w) break; img.px(Math.round(x0) + i, 17 + j, IR[j === 0 ? 5 : i > w - 3 ? 4 : i < 2 ? 2 : 3]); }
  img.px(14, 19, IR[1]); img.px(16, 20, IR[1]); img.px(12, 21, IR[1]);
  // body: iron corner posts, horn panes, base plate
  for (let j = 0; j < 17; j++) for (let i = 0; i < 12; i++) { const post = i < 2 || i > 9; img.px(9 + i, 22 + j, post ? IR[i > 9 ? 4 : 2] : GD[Math.max(1, Math.min(4, 1 + (i < 4 ? 0 : 0) + (j > 4 && j < 12 ? 1 : 0)))]); }
  for (let j = 24; j < 36; j++) img.px(11, j, GD[3]); img.hline(9, 20, 30, IR[3]);
  for (let i = 0; i < 12; i++) { img.px(9 + i, 39, IR[i > 8 ? 5 : 3]); img.px(9 + i, 40, IR[2]); } img.px(14, 41, IR[3]); img.px(15, 41, IR[3]);
  for (let j = 0; j < 5; j++) { img.px(14, 34 + j, WX[1]); img.px(15, 34 + j, WX[2]); }
  return { img: done(img), flames: [[15, 31]] }; }

export const ITEMS_E = [
  Item('lamp_wall', 'brass wall lamp with a glass shade', 'wall', lampWall), Item('lamp_hang', 'hanging oil lamp with a brass hood and glass chimney', 'ceil', lampHang), Item('lamp_reading', 'standing reading lamp with a green glass shade', 'floor', lampReading),
  Item('sconce_candle', 'brass sconce with a candle standing in its socket', 'wall', sconceCandle), Item('taper_stand', 'tall iron taper stand on a tripod', 'floor', taperStand), Item('lantern_hook', 'horn lantern on an iron wall hook', 'wall', lanternHook),
];
