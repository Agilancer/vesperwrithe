// columns and pillars: see the roster in _extras_a.mjs
import { Img, Shape, render, blob, D, ST, DP, GR, LF, WA, MS, IC, WX, MB, EA, IR, RS, BK, BZ, VG, WD, hash, idx, dn, up, block, run, runV, ashlar, mk, bx, cy, cH, mossCap, done } from './_extras_kit.mjs';

// everything below row y0 in x0..x1 one tone down, with a crisp pale line of lime at the tide mark
function tideMark(img, y0, o = {}) {
  for (let y = y0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (img.a(x, y)) { const c = img.get(x, y); if (c !== OLc) img.px(x, y, dn(c, 1)); }
  for (let x = 0; x < img.w; x++) { let y = y0 + (hash(x >> 2, o.seed ?? 3, 5) > 0.6 ? 1 : 0); if (img.a(x, y - 1)) { img.px(x, y - 1, WX[0]); if (x % 4 < 3 && img.a(x, y - 2)) img.px(x, y - 2, MB[3]); } } }
const OLc = ST[0];
const joint = (img, x0, x1, y, hi = true) => { for (let x = x0; x <= x1; x++) if (img.a(x, y)) { img.px(x, y, ST[1]); if (hi && img.a(x, y - 1)) img.px(x, y - 1, ST[5 - (x > (x0 + x1) / 2 ? 0 : 1)]); } };

function pierTide() {
  const W = 32, H = 120, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(1, 108, 30, 12, 3); sh.rect(3, 102, 26, 6, 3); sh.rect(5, 10, 22, 92, 1); sh.rect(3, 4, 26, 6, 4); sh.rect(1, 0, 30, 4, 4);
  render(img, sh, { 1: { R: ST, b: 3, mode: 'cyl', tone: (x, y) => (Math.floor((y - 10) / 15) % 3 === 1 ? 1 : 0) }, 3: bx(ST, 3, { hi: 2 }), 4: bx(ST, 3, { hi: 2 }) });
  for (let k = 1; k < 7; k++) joint(img, 5, 26, 10 + k * 15 - 1 + (k % 2 ? 0 : 1));
  joint(img, 3, 28, 107); joint(img, 3, 28, 101, true); joint(img, 3, 28, 9); joint(img, 1, 30, 3);
  for (const [x, y, n] of [[11, 40, 4], [20, 62, 3], [9, 88, 5]]) for (let i = 0; i < n; i++) img.px(x + i, y + (i > 1 ? 1 : 0), ST[2]);   // pits
  tideMark(img, 70);
  for (let y = 76; y < 98; y += 6) for (const [x, w] of [[7, 4], [16, 6], [22, 3]]) if (hash(x, y, 4) > 0.3) { run(img, x + (y % 4), y, w, DP[1]); }
  for (let x = 6; x < 27; x++) { if (hash(x >> 1, 8, 4) > 0.65) continue; const hh = 2 + Math.floor(hash(x, 5) * 4); for (let j = 0; j < hh; j++) if (img.a(x, 101 - j)) img.px(x, 101 - j, j === hh - 1 ? GR[3] : GR[2]); }
  for (let x = 3; x < 29; x++) if (hash(x >> 1, 6, 5) > 0.4) img.px(x, 114 + (x & 1), DP[1]);
  for (const x of [8, 21]) { for (let y = 104; y < 120; y++) if (hash(x, y >> 2, 3) > 0.35) img.px(x + (y > 112 ? 1 : 0), y, DP[0]); }
  mossCap(img, 4, 28, 3, 2, 0.5);
  return done(img); }

function colBarnacled() {
  const W = 34, H = 112, img = new Img(W, H), sh = new Shape(W, H), cx = 17;
  sh.turn(cx, [[0, 14], [4, 14], [5, 11], [9, 10], [12, 8.5], [14, 8.5], [18, 8], [60, 8.6], [96, 9.6], [100, 9.6], [101, 11], [104, 12], [106, 14], [108, 16], [111, 16]], 1);
  render(img, sh, { 1: cy(ST, 3) });
  for (const y of [4, 14, 100, 105]) joint(img, 2, 31, y, false);
  for (let x = 8; x < 26; x++) if (hash(x, 4) > 0.5) img.px(x, 14, ST[5]);
  // barnacle crust from the tide line down, thickest low
  const cone = (x, y, w) => { for (let j = 0; j < 4; j++) { const ww = w - (j === 0 ? 2 : j === 1 ? 1 : 0), xs = x + (w - ww >> 1); for (let i = 0; i < ww; i++) if (img.a(xs + i, y + j)) img.px(xs + i, y + j, j === 0 ? ST[1] : i === ww - 1 ? MB[4] : i === 0 ? MB[1] : j === 3 ? MB[2] : MB[3]); } };
  tideMark(img, 50, { seed: 6 });
  for (const [ccx, ccy, rx, ry, sd] of [[11, 66, 6, 7, 3], [22, 77, 6, 8, 5], [13, 91, 7, 7, 8], [22, 98, 6, 4, 2]]) {
    blob(img, ccx, ccy, rx, ry, sd, (x, y, d, u, v) => { if (!img.a(x, y)) return; img.px(x, y, d > 0.85 ? MB[1] : v < -0.3 && u > 0 ? MB[3] : MB[2]); }, 0.4);
    for (let k = 0; k < 7; k++) { const a = hash(k, ccx, 3) * 6.283, d = Math.sqrt(hash(k, ccy, 5)) * 0.8; cone(Math.round(ccx + Math.cos(a) * d * rx) - 2, Math.round(ccy + Math.sin(a) * d * ry) - 2, 5); } }
  for (const [x, y] of [[12, 80], [19, 90], [9, 96]]) for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) if (img.a(x + i, y + j)) img.px(x + i, y + j, (i + j) % 4 === 0 ? IC[2] : j === 0 ? DP[3] : DP[1]);   // mussels
  for (const [x, len] of [[9, 12], [13, 9], [22, 14], [25, 8]]) for (let j = 0; j < len; j++) if (img.a(x + (j > 7 ? 1 : 0), 52 + j)) img.px(x + (j > 7 ? 1 : 0), 52 + j, j & 3 ? GR[2] : LF[3]);
  return done(img); }

// a root stroke: a curve of points, w wide, lit on its upper right
function root(img, pts, w, R = BK) {
  for (let i = 0; i + 1 < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2);
    for (let s = 0; s <= n; s++) { const x = x0 + (x1 - x0) * s / n, y = y0 + (y1 - y0) * s / n, steep = Math.abs(y1 - y0) >= Math.abs(x1 - x0);
      for (let k = 0; k < w; k++) { const off = k - (w - 1) / 2, px = steep ? Math.round(x + off) : Math.round(x), py = steep ? Math.round(y) : Math.round(y + off); const t = k === w - 1 ? (steep ? 4 : 2) : k === 0 ? (steep ? 1 : 3) : 3; img.px(px, py, R[t]); } } } }
function pillarRoots() {
  const W = 40, H = 124, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(2, 112, 36, 12, 3); sh.rect(5, 6, 30, 106, 1); sh.rect(2, 0, 36, 6, 3);
  render(img, sh, { 1: bx(ST, 3, { hi: 2, rt: 1, lf: 1 }), 3: bx(ST, 3, { hi: 2 }) });
  for (let y = 6; y < 112; y++) { img.px(5, y, ST[2]); img.px(6, y, ST[2]); img.px(34, y, ST[5]); img.px(33, y, ST[4]); }
  for (let k = 1; k < 7; k++) { const y = 6 + k * 15; for (let x = 5; x < 35; x++) { img.px(x, y, ST[1]); if (x < 33) img.px(x, y - 1, x < 18 ? ST[3] : ST[4]); } }
  for (const [x, y, w] of [[12, 30, 3], [22, 64, 4], [9, 94, 3]]) run(img, x, y, w, ST[2]);
  // a crack the great root splits
  for (let y = 40; y < 74; y++) img.px(26 + Math.round(2 * Math.sin(y / 5)), y, DP[0]);
  // the roots: one thick from the vault down the face and across, one thin, rootlets, all gripping
  root(img, [[10, 0], [11, 12], [9, 24], [14, 36], [24, 44], [30, 56], [27, 70], [20, 80], [12, 92], [8, 104], [5, 114], [2, 121]], 5);
  root(img, [[28, 0], [27, 14], [31, 26], [26, 40], [20, 50]], 3);
  root(img, [[24, 44], [18, 58], [14, 68]], 2); root(img, [[27, 70], [33, 82], [36, 96], [38, 110]], 3); root(img, [[12, 92], [18, 104], [24, 116]], 2);
  for (const [x, y] of [[9, 30], [14, 55], [20, 86]]) { img.px(x, y, BK[1]); img.px(x - 1, y + 1, BK[1]); }
  for (let y = 6; y < 100; y += 9) for (const x of [11, 25]) if (hash(x, y, 7) > 0.6) { img.px(x, y, GR[2]); img.px(x + 1, y, GR[3]); img.px(x, y + 1, LF[3]); }
  for (let x = 6; x < 38; x++) if (hash(x >> 1, 3, 3) > 0.45) { img.px(x, 111, GR[2]); if (hash(x, 3, 4) > 0.5) img.px(x, 110, GR[3]); }
  return done(img); }

function postPipes() {
  const W = 34, H = 108, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(1, 98, 32, 10, 5); sh.rect(2, 0, 30, 3, 6);
  sh.rect(2, 3, 12, 95, 1); sh.rect(14, 3, 6, 95, 2); sh.rect(20, 3, 9, 95, 3); sh.rect(29, 3, 4, 95, 4);
  const pipe = (R, b, tone) => ({ R, b, mode: 'cyl', tone });
  render(img, sh, { 1: pipe(IR, 2, (x, y) => (y % 31 === 0 ? 1 : 0)), 2: pipe(BZ, 1, () => 0), 3: pipe(IR, 2, (x, y) => (y % 27 === 4 ? 1 : 0)), 4: pipe(IR, 1, () => 0), 5: bx(ST, 3, { hi: 2 }), 6: bx(IR, 3, { hi: 2 }) });
  for (let y = 12; y < 98; y += 13) { img.px(14, y, VG[2]); img.px(15, y, VG[2]); img.px(14, y + 1, VG[1]); }
  for (let y = 3; y < 98; y++) { if (y % 7 < 4 && img.a(15, y)) img.px(15, y, y % 2 ? VG[1] : VG[2]); }
  for (const y of [14, 48, 82]) { for (let x = 1; x < 33; x++) { img.px(x, y, IR[5]); img.px(x, y + 1, IR[4]); img.px(x, y + 2, IR[3]); img.px(x, y + 3, IR[1]); }
    for (const x of [4, 17, 30]) { img.px(x, y + 1, IR[5]); img.px(x + 1, y + 1, IR[3]); img.px(x, y + 2, IR[2]); img.px(x + 1, y + 2, IR[1]); }
    img.px(0, y + 1, IR[2]); img.px(33, y + 1, IR[4]); img.px(0, y + 2, IR[1]); img.px(33, y + 2, IR[2]);
    runV(img, 4, y + 4, 5, 1, () => RS[0], 0, y); runV(img, 30, y + 4, 3, 1, () => RS[0], 0, y + 1); }
  for (const [x, y] of [[8, 60], [8, 61], [8, 62]]) img.px(x, y, IC[3 + (y - 60 >> 1)]);
  for (let x = 1; x < 33; x++) { img.px(x, 98 + 0, ST[5]); img.px(x, 99, ST[4]); } for (let x = 1; x < 33; x++) if (hash(x >> 1, 4, 4) > 0.6) img.px(x, 105, ST[2]);
  for (const x of [8, 22]) for (let y = 99; y < 108; y++) img.px(x, y, ST[2]);
  for (let x = 2; x < 32; x++) if (hash(x >> 1, 8, 2) > 0.5) { img.px(x, 97, GR[2]); img.px(x, 96, GR[3]); }
  for (const y of [31, 65]) for (const x of [3, 9, 22, 26]) { img.px(x, y, RS[1]); img.px(x + 1, y, RS[0]); img.px(x, y + 1, RS[0]); }
  for (const [x0, x1, y] of [[2, 12, 11], [20, 31, 45]]) for (let x = x0; x < x1; x++) { if (hash(x, y, 3) > 0.7) continue; img.px(x, y - 1, GR[3]); img.px(x, y - 2, GR[2]); }
  for (let x = 2; x < 14; x++) if (x % 3) { img.px(x, 83 - 1, GR[3]); img.px(x, 83 - 2, GR[2]); }
  img.px(26, 70, MB[4]); img.px(27, 70, MB[5]); img.px(27, 71, MB[3]); img.px(26, 71, MB[4]);
  return done(img); }

function buttressStub() {
  const W = 42, H = 100, img = new Img(W, H);
  const tmp = new Img(W, H); ashlar(tmp, 0, 0, W, H, { ch: 8, b: 3, seed: 7 });
  // silhouette: stepped, narrowing upward, each step capped by a sloped weathering
  const steps = [[0, 100, 3, 39], [30, 62, 5, 36], [58, 34, 7, 32], [78, 14, 9, 28]];   // [y0, y1 bound note]
  const prof = (y) => (y > 78 ? [1, 41] : y > 58 ? [3, 39] : y > 34 ? [5, 37] : y > 16 ? [7, 34] : [9, 32]);
  const top = (x) => 1 + (hash(x >> 1, 5, 3) > 0.5 ? 3 : 0) + (x > 20 ? 5 + Math.round(2 * hash(x >> 2, 7)) : 0) - (x < 12 ? 0 : 0);
  for (let y = 0; y < H; y++) { const [a, b] = prof(y); for (let x = a; x < b; x++) { if (y < top(x)) continue; let c = tmp.get(x, y); if (x >= b - 2) c = up(c, 1); if (x < a + 2) c = dn(c, 1); img.px(x, y, c); } }
  for (const [y, a, b] of [[78, 1, 41], [58, 3, 39], [34, 5, 37], [16, 7, 34]]) { if (y === 16) continue; for (let x = a; x < b; x++) { img.px(x, y - 1, ST[6]); img.px(x, y, ST[5]); img.px(x, y + 1, x > b - 4 ? ST[3] : ST[4]); } img.px(a - 1, y, ST[2]); }
  for (let y = 0; y < 100; y++) { const [a, b] = prof(y); if (y >= top(a + 1)) img.px(a, y, ST[2]); }
  for (let x = 9; x < 33; x++) { const t = top(x); if (img.a(x, t)) img.px(x, t, ST[6]); }
  for (const [x, y] of [[14, 22], [15, 22], [28, 30], [20, 46], [21, 47], [8, 70]]) img.px(x, y, ST[1]);
  for (let y = 70; y < 100; y++) for (let x = 0; x < W; x++) if (img.a(x, y) && y > 84) img.px(x, y, dn(img.get(x, y), 1));
  for (let x = 1; x < 41; x++) { if (hash(x >> 1, 9, 2) > 0.55) continue; img.px(x, 84, WX[0]); }
  for (const [x0, x1, y, s] of [[2, 14, 77, 1], [20, 38, 77, 2], [6, 16, 57, 3], [24, 36, 57, 4], [8, 18, 33, 5]]) for (let x = x0; x < x1; x++) { if (hash(x >> 1, s, 6) > 0.7) continue; img.px(x, y - 2, GR[4]); img.px(x, y - 1, GR[3]); img.px(x, y, GR[2]); }
  // rubble foot
  for (const [x, y, w, h] of [[0, 92, 6, 8], [36, 94, 6, 6], [4, 96, 4, 4]]) block(img, x, y, w, h, ST, 3, { hi: 1 });
  return done(img); }

function colDrowned() {
  const W = 32, H = 130, img = new Img(W, H), sh = new Shape(W, H), cx = 16;
  sh.rect(5, 0, 22, 4, 4); sh.turn(cx, [[4, 7], [6, 8], [8, 10], [10, 11]], 2); sh.rect(6, 11, 20, 2, 4);
  sh.rect(6, 13, 20, 96, 1); sh.turn(cx, [[109, 11], [111, 12], [113, 12], [115, 11], [117, 13], [120, 14], [122, 15]], 3); sh.rect(2, 122, 28, 8, 5);
  render(img, sh, { 1: { R: ST, b: 3, mode: 'cyl', tone: (x, y, lx, w) => (lx % 4 === 0 ? -1 : lx % 4 === 3 ? 0 : 0) }, 2: cy(ST, 3), 3: cy(ST, 3), 4: bx(ST, 3, { hi: 2 }), 5: bx(ST, 3, { hi: 1 }) });
  // flute grooves: a dark line down each flute, top and bottom ends rounded off
  for (let k = 0; k < 6; k++) { const x = 8 + k * 3.4 | 0; for (let y = 16; y < 106; y++) if (img.a(x, y)) img.px(x, y, ST[2]); }
  joint(img, 6, 25, 12, false); img.px(8, 13, ST[5]);
  // a crack and a chipped abacus
  for (let y = 40; y < 62; y++) img.px(19 + Math.round(1.5 * Math.sin(y / 4)), y, DP[0]);
  for (const [x, y] of [[5, 0], [6, 0], [5, 1], [26, 0], [26, 1]]) img.px(x, y, 0);
  // drowned: algae slime below the old waterline, silt over the foot
  for (let y = 70; y < 122; y++) for (let x = 0; x < W; x++) if (img.a(x, y)) { const c = img.get(x, y), t = y < 90 ? 1 : 2; if (hash(x >> 1, y >> 2, 5) > (y - 70) / 90 + 0.1) img.px(x, y, dn(c, 1)); else img.px(x, y, y < 84 ? idx(GR, 1 + (x > 18 ? 1 : 0) + (hash(x, y >> 1, 2) > 0.8 ? 1 : 0)) : idx(GR, 1 + (x > 18 ? 1 : 0))); }
  for (let x = 6; x < 26; x++) { const y = 70 + (hash(x >> 1, 4, 3) > 0.6 ? 1 : 0); if (img.a(x, y)) { img.px(x, y - 1, IC[2]); if (x % 3) img.px(x, y - 2, IC[1]); } }
  for (let x = 2; x < 30; x++) { const uu = (x - 16) / 15, t = 117 + Math.round(8 * uu * uu + 1.2 * Math.sin(x / 3.4)); for (let y = t; y < 130; y++) img.px(x, y, y === t ? EA[4] : y < t + 3 ? EA[3] : EA[2]); }
  for (const [x, y, w] of [[4, 120, 7], [14, 123, 9], [20, 119, 6]]) run(img, x, y, w, EA[2]);
  for (const [x, len] of [[24, 14], [27, 9], [4, 11]]) for (let j = 0; j < len; j++) img.px(x + (j > 6 ? 1 : 0), 113 - j, j & 3 ? LF[3] : GR[2]);
  img.px(10, 30, MB[4]); img.px(11, 30, MB[5]); img.px(11, 31, MB[3]); img.px(10, 31, MB[3]);
  return done(img); }

export const ITEMS_D = [
  D('pier_tide', 'a round pier of drums with a tide mark', 'floor', 32, 120, pierTide), D('col_barnacled', 'a barnacled column with weed', 'floor', 34, 112, colBarnacled),
  D('pillar_roots', 'a pillar split and wrapped by roots', 'floor', 40, 124, pillarRoots), D('post_pipes', 'a post of lead and bronze pipes on iron clamps', 'floor', 34, 108, postPipes),
  D('buttress_stub', 'a broken stepped buttress', 'floor', 42, 100, buttressStub), D('col_drowned', 'a fluted column drowned in silt and algae', 'floor', 32, 130, colDrowned),
];
