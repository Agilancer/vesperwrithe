// columns and trunks, at floor (roster in _extras_a.mjs). Bark is plates: a cold dark edge on the left, a rim of moon on the right.
import { D, Img, idx, done, IR, blob, ST, DP, GR, LF, WD, BK, EA, WX, hash, hl, vl, rc, over, lineC, cylTone, fissures } from './_extras_kit.mjs';

// a trunk between L(y) and R(y), rows y0..y1: vertical bark plates of width pw, cut across now and then; b is the base tone of BK
function trunk(img, y0, y1, L, R, o = {}) {
  const pw = o.pw ?? 7, b = o.b ?? 2, seed = o.seed ?? 1, rimC = o.rim ?? ST[4], R0 = o.R ?? BK;
  for (let y = y0; y <= y1; y++) { const l = Math.round(L(y)), r = Math.round(R(y)), w = r - l;
    for (let x = l; x < r; x++) { const u = (x - l + 0.5) / w, pid = Math.floor((x + (o.drift ? Math.round(y * o.drift) : 0) + 100) / pw), off = Math.floor(hash(pid, seed, 3) * 3) - 1;
      let t = b + cylTone(u) + off * 0 + (hash(pid, y >> 4, seed) > 0.8 ? 1 : 0), c = idx(R0, t);
      const cutRow = hash(pid, y >> 3, seed + 4) > 0.86 && (y & 7) === 0;
      if ((x + 100 + (o.drift ? Math.round(y * o.drift) : 0)) % pw === 0 && x > l && x < r - 1) c = R0[0];
      else if (cutRow) c = R0[0];
      else if ((y & 7) === 1 && hash(pid, y >> 3, seed + 4) > 0.86) c = idx(R0, t + 1);
      img.px(x, y, c); }
    if (r > l + 2) { img.px(l, y, R0[0]); if (hash(y >> 1, seed, 8) > 0.35) img.px(r - 1, y, rimC); if (hash(y >> 2, seed, 9) > 0.6) img.px(r - 2, y, idx(R0, 4)); } } }
// moss on the shaded left of a trunk between y0 and y1
function mossSide(img, xl, y0, y1, depth, seed) { for (let y = y0; y <= y1; y++) { let x = 0; while (x < img.w && !img.a(x, y)) x++; if (x >= img.w) continue; const dd = Math.round(depth * hash(y >> 1, seed, 2) * (1 - (y - y0) / (y1 - y0 + 1) * 0.5));
  for (let i = 0; i < dd; i++) over(img, x + i, y, i === dd - 1 ? GR[1] : i === 0 ? GR[3] : GR[2]); } }
const heap = (img, x0, x1, yb, hgt, seed) => { for (let x = x0; x < x1; x++) { const t = Math.round(hgt * Math.sin(Math.PI * (x - x0 + 0.5) / (x1 - x0)) * (0.75 + 0.25 * hash(x >> 1, seed, 3))); for (let j = 0; j < t; j++) { const y = yb - 1 - j; if (!img.a(x, y)) img.px(x, y, j === t - 1 ? EA[5] : j > t - 3 ? EA[4] : EA[3]); } } };

const birch = (img) => {                           // 28 x 128
  const sway = (y) => 1.2 * Math.sin(y * 0.045);
  for (let y = 0; y < 128; y++) { const fl = y > 112 ? (y - 112) * 0.28 : 0, l = Math.round(4 + sway(y) - fl), r = Math.round(23 + sway(y) + fl), w = r - l;
    for (let x = l; x < r; x++) { const u = (x - l + 0.5) / w, ground = y > 104, t = (ground ? 3 : 5) + cylTone(u) - (ground ? 0 : 1); img.px(x, y, ground ? idx(BK, 1 + cylTone(u) + 1 + (hash(x >> 1, y >> 3, 3) > 0.7 ? 1 : 0)) : idx(ST, t)); }
    img.px(l, y, BK[0]); img.px(r - 1, y, y > 104 ? ST[3] : ST[7]); }
  for (let k = 0; k < 24; k++) { const y = 3 + Math.floor(hash(k, 1, 2) * 100), L = 4 + Math.floor(hash(k, 1, 3) * 8), x0 = Math.round(5 + sway(y)) + Math.floor(hash(k, 1, 4) * (13 - L));
    for (let i = 0; i < L; i++) { over(img, x0 + i, y, BK[2]); if (i > 0 && i < L - 1) over(img, x0 + i, y + 1, BK[1]); } }
  for (const [y, L] of [[30, 2], [58, 3], [86, 2]]) { const x = Math.round(23 + sway(y)); rc(img, x, y, L + 2, 3, BK[1]); hl(img, x, y, L + 2, BK[3]); for (let j = 0; j < 5; j++) hl(img, x - 4 + (j === 0 || j === 4 ? 1 : 0), y - 1 + j, 4 - (j === 0 || j === 4 ? 1 : 0), BK[1 + (j === 0 ? 1 : 0)]); }      // dead branch stubs and their scars
  mossSide(img, 4, 96, 125, 3, 4); heap(img, 0, 28, 128, 6, 4);
  return done(img); };

const deadPine = (img) => {                        // 44 x 124
  const L = (y) => 11 + (y > 96 ? -(y - 96) * 0.4 : 0) + 0.8 * Math.sin(y * 0.07), R = (y) => 33 + (y > 96 ? (y - 96) * 0.4 : 0) + 0.8 * Math.sin(y * 0.07);
  trunk(img, 0, 123, L, R, { pw: 7, b: 2, seed: 3 });
  // bare patches where the bark has fallen: pale grey wood
  for (const [x, y, w, h] of [[16, 34, 6, 18], [25, 70, 5, 14], [14, 100, 5, 10]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (img.a(X, Y) && i + j % 2 < w - (j > h - 3 ? 2 : 0)) img.px(X, Y, j < 2 || i === w - 1 ? WX[0] : WD[2]); }
  fissures(img, 14, 36, 22, 50, 5, WD[1], 6, 4, 8);
  // snapped limbs: stubs thickening toward the trunk, the broken tips pale
  const stub = (x, y, dir, len, th) => { for (let i = 0; i < len; i++) { const yy = y + Math.round(i * 0.35), tt = th - Math.floor(i / 5); for (let j = 0; j < tt; j++) img.px(x + dir * i, yy + j, idx(BK, 1 + (j === 0 ? 3 : j === tt - 1 ? 0 : 2))); }
    const ex = x + dir * len, ey = y + Math.round(len * 0.35); rc(img, dir > 0 ? ex : ex - 1, ey, 1, th - Math.floor(len / 5), WX[0]); };
  stub(33, 30, 1, 11, 4); stub(11, 46, -1, 8, 4); stub(34, 60, 1, 7, 3); stub(11, 22, -1, 10, 3); stub(10, 70, -1, 6, 3);
  // a woodpecker hole and a knot
  rc(img, 21, 56, 3, 4, DP[0]); hl(img, 21, 56, 3, BK[4]); rc(img, 23, 83, 4, 5, BK[1]); hl(img, 23, 83, 4, BK[4]);
  mossSide(img, 8, 92, 121, 3, 6); heap(img, 0, 44, 124, 6, 6);
  return done(img); };

const totem = (img) => {                           // 34 x 122, a poachers' ward-post: antlers over a wolf's face
  trunk(img, 26, 121, (y) => 8, (y) => 26 + (y > 104 ? 1 : 0), { pw: 9, b: 2, seed: 9, R: WD, rim: WD[5] });
  // antlers: two beams each with tines, lit on the right
  const beam = (pts, w) => { for (let i = 0; i + 1 < pts.length; i++) lineC(img, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], WX[1], w); };
  const ant = (s, x0) => { beam([[x0, 28], [x0 + s * 3, 18], [x0 + s * 7, 12], [x0 + s * 9, 3]], 2); beam([[x0 + s * 3, 18], [x0 + s * 8, 17]], 2); beam([[x0 + s * 6, 13], [x0 + s * 6, 6]], 1); beam([[x0 + s * 8, 17], [x0 + s * 11, 12]], 1);
    for (let k = 0; k < 14; k++) { const y = 6 + k * 2, x = x0 + s * Math.round(3 + (28 - y) * 0.26); over(img, x + (s > 0 ? 2 : -1), y, WX[0]); } };
  ant(-1, 12); ant(1, 22);
  rc(img, 8, 26, 18, 4, WD[3]); hl(img, 8, 26, 18, WD[5]); hl(img, 8, 29, 18, WD[1]);                  // a crown block
  // the wolf's face carved into the shaft: brow, two slit eyes, a long muzzle, nose
  rc(img, 8, 34, 18, 28, WD[2]); hl(img, 8, 34, 18, WD[4]); vl(img, 25, 34, 28, WD[4]); vl(img, 8, 34, 28, WD[1]);
  rc(img, 10, 38, 6, 2, BK[0]); rc(img, 18, 38, 6, 2, BK[0]); hl(img, 10, 37, 6, WD[4]); hl(img, 18, 37, 6, WD[4]); rc(img, 12, 38, 2, 2, WX[0]); rc(img, 20, 38, 2, 2, WX[0]);
  rc(img, 13, 42, 8, 10, WD[3]); hl(img, 13, 42, 8, WD[5]); vl(img, 20, 43, 9, WD[4]); rc(img, 14, 52, 6, 3, BK[0]); hl(img, 15, 51, 4, WX[1]);  // muzzle, nose, a gape
  for (const x of [15, 17, 19]) vl(img, x, 55, 3, WX[1]);   // teeth
  hl(img, 10, 60, 14, BK[0]);
  // chevrons cut in the shaft below, soot in the cuts
  for (const y0 of [66, 74]) for (let x = 9; x < 25; x++) { const d = Math.abs(x - 16.5), y = y0 + Math.round(d * 0.5); img.px(x, y, BK[0]); img.px(x, y + 1, x > 16 ? WD[4] : WD[1]); }
  // rope bands
  for (const y of [86, 92]) { rc(img, 7, y, 20, 3, WX[0]); hl(img, 7, y, 20, WX[1]); for (let x = 8; x < 26; x += 3) img.px(x, y + 2, BK[1]); }
  // cairn of stones round the foot
  for (const [x, y, w, h] of [[2, 112, 10, 9], [11, 115, 12, 6], [22, 110, 11, 11], [6, 105, 7, 8]]) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && (j === 0 || j === h - 1)) continue; img.px(x + i, y + j, ST[j === 0 ? 5 : i > w * 0.65 ? 4 : j > h - 3 ? 2 : 3]); } }
  rc(img, 2, 117, 30, 5, WD[2]); hl(img, 2, 117, 30, WD[4]); hl(img, 2, 121, 30, WD[0]); for (const x of [6, 27]) { img.px(x, 119, WD[0]); img.px(x + 1, 119, ST[4]); } vl(img, 16, 118, 3, WD[1]);   // a plank base
  return done(img); };

const gatePost = (img) => {                        // 38 x 112
  const x0 = 8, w = 22;
  for (let y = 6; y < 112; y++) for (let x = 0; x < w; x++) { const u = (x + 0.5) / w; img.px(x0 + x, y, idx(WD, 2 + cylTone(u) * 0 + (x === 0 ? -1 : x >= w - 2 ? 1 : 0) + (y < 8 ? 1 : 0))); }
  fissures(img, x0 + 1, 8, x0 + w - 3, 108, 7, WD[1], 10, 6, 18);
  for (let j = 0; j < 7; j++) { const hw = 11 - j * 1.6; for (let i = -Math.round(hw); i < Math.round(hw); i++) img.px(x0 + 11 + i, 6 - j, i >= hw * 0.4 ? WD[4] : i > -hw * 0.5 ? WD[3] : WD[2]); }
  hl(img, x0, 6, w, WD[1]);
  // iron straps with hinge eyes to the left
  for (const y of [28, 74]) { rc(img, x0 - 1, y, w + 2, 6, IR[2]); hl(img, x0 - 1, y, w + 2, IR[4]); hl(img, x0 - 1, y + 5, w + 2, IR[1]); for (const x of [x0 + 3, x0 + 12, x0 + 18]) { rc(img, x, y + 2, 2, 2, IR[5]); }
    rc(img, 1, y + 1, 8, 4, IR[3]); hl(img, 1, y + 1, 8, IR[4]); rc(img, 1, y + 2, 3, 2, 0); }
  // the bar slot on the right: a dark mortise with a stub of the bar in it
  rc(img, x0 + 12, 52, 10, 8, BK[0]); rc(img, x0 + 8, 53, 16, 5, WD[3]); hl(img, x0 + 8, 53, 16, WD[5]); hl(img, x0 + 8, 57, 16, WD[1]); rc(img, x0 + 23, 53, 6, 5, WD[3]); hl(img, x0 + 23, 53, 6, WD[4]);
  hl(img, x0 + 8, 52, 22, BK[0]); hl(img, x0 + 8, 58, 22, BK[0]);
  mossSide(img, x0, 84, 110, 3, 3); heap(img, 0, 38, 112, 5, 3);
  for (const [x, y, w2, h] of [[1, 104, 9, 8], [26, 105, 10, 7]]) for (let j = 0; j < h; j++) for (let i = 0; i < w2; i++) { if ((i === 0 || i === w2 - 1) && (j === 0 || j === h - 1)) continue; img.px(x + i, y + j, ST[j === 0 ? 5 : i > w2 * 0.65 ? 4 : j > h - 3 ? 2 : 3]); }
  return done(img); };

const ashSapling = (img) => {                      // 24 x 128
  const sway = (y) => 2 * Math.sin(y * 0.05 + 1);
  for (let y = 0; y < 128; y++) { const fl = y > 116 ? (y - 116) * 0.25 : 0, l = Math.round(5 + sway(y) - fl), r = Math.round(18 + sway(y) + fl), w = r - l;
    for (let x = l; x < r; x++) { const u = (x - l + 0.5) / w; let c = idx(BK, 3 + cylTone(u)); if (((x - l + (y >> 2)) % 3 === 0) && hash(x, y >> 2, 4) > 0.5) c = idx(BK, 1 + cylTone(u)); if (((x - l - (y >> 2) + 90) % 4 === 0) && hash(x, y >> 2, 5) > 0.7) c = idx(GR, 2); img.px(x, y, c); }
    img.px(l, y, BK[0]); img.px(r - 1, y, hash(y >> 1, 4, 2) > 0.4 ? ST[4] : BK[4]); }
  // a snapped side branch and two leaf sprigs high up
  rc(img, 19, 50, 4, 3, BK[3]); hl(img, 19, 50, 4, BK[4]); rc(img, 1, 70, 5, 3, BK[2]); hl(img, 1, 70, 5, BK[4]);
  for (const [x, y] of [[17, 14], [4, 22], [16, 30]]) { for (const [dx, dy, c] of [[0, 0, GR[3]], [1, 0, GR[4]], [2, -1, GR[4]], [-1, 1, GR[2]], [0, 1, GR[3]], [1, 1, GR[3]], [2, 0, GR[3]], [-2, 0, GR[2]]]) img.px(x + dx, y + dy, c); }
  mossSide(img, 5, 100, 125, 3, 7); heap(img, 1, 23, 128, 5, 7);
  return done(img); };

const hollowOak = (img) => {                       // 68 x 130, the opening 40 wide x 72 high
  const L = (y) => 7 + (y > 100 ? -(y - 100) * 0.22 : 0) + 1.2 * Math.sin(y * 0.05), R = (y) => 61 + (y > 100 ? (y - 100) * 0.22 : 0) + 1.2 * Math.sin(y * 0.05 + 2);
  trunk(img, 0, 129, L, R, { pw: 8, b: 2, seed: 5, drift: 0.04 });
  const X0 = 14, X1 = 54, TOP = 58, RR = 16, CY = TOP + RR;
  const dd = (px, py) => { const qx = Math.max(X0 + RR - px, px - (X1 - RR), 0), qy = Math.max(CY - py, 0); return Math.hypot(qx, qy) - RR; };
  for (let y = TOP; y < 130; y++) for (let x = X0 - 4; x < X1 + 4; x++) { const d = dd(x + 0.5, y + 0.5); if (d <= 0) { const v = (y - TOP) / 72; img.px(x, y, d < -2 && x > 18 && x < 50 && y < 110 && v > 0.1 ? DP[hash(x >> 2, y >> 2, 1) > 0.9 ? 1 : 0] : DP[1 - (d < -3 && y < 100 ? 1 : 0)]); }
    else if (d < 3) { const lit = x > 34 && y < CY ? 1 : 0; img.px(x, y, d < 1 ? BK[0] : idx(BK, 3 + (lit ? 1 : (x < 30 ? -1 : 0)))); } }
  // the inside: a lighter back wall of punky wood, a root hump on the floor, a hanging rootlet or two
  for (let y = 78; y < 128; y++) for (let x = 22; x < 46; x++) if (dd(x + 0.5, y + 0.5) < -8) img.px(x, y, DP[(x + (y >> 2)) % 3 === 0 ? 2 : 1]);
  for (const x of [26, 33, 40]) vl(img, x, TOP + 4, 4 + (x % 3) * 2, BK[2]);
  for (let x = X0 + 2; x < X1 - 2; x++) { const t = 128 - Math.round(4 * Math.sin(Math.PI * (x - X0) / 40)); for (let y = t; y < 130; y++) img.px(x, y, y === t ? EA[3] : EA[1]); }
  // a bracket-fungus shelf on the right of the trunk
  for (const [y, w] of [[34, 10], [41, 8], [47, 6]]) { for (let j = 0; j < 4; j++) hl(img, 60 - w + (j === 3 ? 1 : 0), y + j, w - (j === 3 ? 1 : 0) + 3, j === 0 ? WX[1] : j === 1 ? WX[0] : j === 2 ? EA[4] : EA[2]); }
  mossSide(img, 7, 60, 126, 4, 8);
  for (const [cx, cy0, rx, ry, sd] of [[7, 124, 8, 5.5, 2], [61, 125, 8, 4.5, 5]]) blob(img, cx, cy0, rx, ry, sd, (x, y, d, u, v) => { if (dd(x + 0.5, y + 0.5) > 0) img.px(x, y, d > 0.8 ? GR[2] : v < -0.3 ? GR[4] : GR[3]); }, 0.3);
  heap(img, 0, 68, 130, 4, 9);
  return done(img); };

export const ITEMS_D = [
  D('birch_trunk', 'Birch trunk, pale bark cut with dark lenticels', 'floor', 28, 128, birch),
  D('dead_pine', 'Dead pine, bark shed in patches, limbs snapped to stubs', 'floor', 44, 124, deadPine),
  D('totem_post', 'A ward-post carved with a wolf\'s face under antlers', 'floor', 34, 122, totem),
  D('gate_post', 'Palisade gate post with hinge straps and a bar slot', 'floor', 38, 112, gatePost),
  D('ash_sapling', 'Thin ash trunk leaning a little, moss at the foot', 'floor', 24, 128, ashSapling),
  D('hollow_oak', 'Hollow oak, a man-high mouth in the bole', 'floor', 68, 130, hollowOak),
];
