// trim (roster in _extras_a.mjs). A door opening is 44 wide x 72 high AFTER the dark outline; each frame leaves a 46 x 73 hole.
import { D, Img, block, idx, done, ST, DP, GR, LF, WD, BK, EA, WX, GL, SK, CL, VG, hash, blob, hl, vl, rc, over, lineC, hlog, endGrain, fissures, mossCap, cylTone } from './_extras_kit.mjs';

const peg = (img, x, y, c = WD[1]) => { img.px(x, y, c); img.px(x + 1, y, WD[3]); img.px(x, y + 1, WD[2]); };
const nail = (img, x, y) => { img.px(x, y, WD[0]); img.px(x + 1, y, ST[4]); };
// squared timber, lit top and right edges, grain along it
function timber(img, x, y, w, h, R, b, seed, o = {}) {
  block(img, x, y, w, h, R, b, { hi: o.hi ?? 1 });
  if (h >= w) fissures(img, x + 1, y + 1, x + w - 2, y + h - 2, seed, idx(R, b - 1), 9, 4, 12); else for (let k = 0; k < w * h / 18; k++) { const gy = y + 1 + Math.floor(hash(k, seed, 2) * Math.max(1, h - 2)), L = 4 + Math.floor(hash(k, seed, 3) * 8), gx = x + Math.floor(hash(k, seed, 1) * Math.max(1, w - L)); for (let i = 0; i < L; i++) over(img, gx + i, gy, idx(R, b - 1)); }
  return img; }

const cabinFrameLog = (img) => {            // 70 x 90, opening x 12..57 (46), y 17..90 (73)
  const W = 70, FL = 90;
  hlog(img, 1, 1, 68, 12, BK, 3, 5);                       // the lintel: a round log, ends proud of the jambs
  timber(img, 11, 13, 48, 4, WD, 2, 7);                   // header board under it
  for (const [x, s] of [[3, 1], [59, 2]]) { timber(img, x, 13, 8, FL - 13, WD, 2, s * 11); }
  vl(img, 11, 17, FL - 17, WD[0]); vl(img, 58, 17, FL - 17, WD[1]);
  for (const y of [28, 52, 76]) { peg(img, 5, y); peg(img, 61, y + 3); }
  for (const x of [8, 15, 23, 33, 45, 54]) vl(img, x, 4, 3, BK[2]);
  hl(img, 1, 12, 68, BK[1]); hl(img, 20, 12, 20, DP[1]);
  rc(img, 3, 85, 8, 5, EA[2]); rc(img, 59, 86, 8, 4, EA[2]); hl(img, 3, 85, 8, EA[3]); hl(img, 59, 86, 8, EA[3]);   // the earth banked at the feet
  mossCap(img, 3, 66, 4, 2, 0.7); for (const [x, y, w] of [[3, 60, 3], [61, 40, 3]]) for (let j = 0; j < 7; j++) hl(img, x, y + j, w - (j > 4), j % 3 ? GR[2] : GR[3]);
  // two knot scars on the lintel
  rc(img, 17, 5, 3, 3, BK[1]); hl(img, 17, 5, 3, BK[4]); rc(img, 49, 6, 3, 3, BK[1]); hl(img, 49, 6, 3, BK[4]);
  return done(img); };
const cabinFramePlank = (img) => {          // 64 x 88, opening x 9..54 (46), y 15..88 (73)
  timber(img, 1, 1, 62, 5, WD, 3, 3);                     // cap board, overhanging
  timber(img, 8, 6, 48, 9, WD, 2, 4); for (const x of [8, 20, 32, 44]) vl(img, x + 11, 6, 9, WD[0]);
  for (const x of [1, 56]) { timber(img, x, 6, 4, 82, WD, 2, x); timber(img, x + 4, 6, 4, 82, WD, 3, x + 5); }
  vl(img, 8, 15, 73, WD[1]); vl(img, 55, 15, 73, WD[0]);
  for (const y of [14, 30, 46, 62, 78]) for (const x of [3, 6, 57, 60]) nail(img, x, y);
  hl(img, 9, 15, 46, WD[0]);
  vl(img, 5, 20, 24, WD[0]); vl(img, 58, 34, 20, WD[1]);       // splits
  mossCap(img, 1, 62, 8, 2, 0.5); rc(img, 1, 84, 8, 4, EA[2]); rc(img, 55, 84, 8, 4, EA[2]); hl(img, 1, 84, 8, EA[3]); hl(img, 55, 84, 8, EA[3]);
  return done(img); };
const lintelLog = (img) => {                // 76 x 15
  hlog(img, 1, 1, 74, 13, BK, 3, 8);
  for (const x of [6, 66]) { rc(img, x, 9, 7, 5, 0); for (let i = 0; i < 7; i++) for (let j = 0; j < 5 - (i === 0 || i === 6 ? 2 : 0); j++) img.px(x + i, 9 + j, j === 0 ? BK[1] : DP[1]); }
  for (const x of [34, 38, 42]) { vl(img, x, 4, 6, BK[0]); vl(img, x + 1, 4, 5, BK[4]); }   // three tally cuts
  rc(img, 20, 4, 3, 3, BK[1]); hl(img, 20, 4, 3, BK[4]); rc(img, 55, 5, 3, 3, BK[1]); hl(img, 55, 5, 3, BK[4]);
  for (const x of [1, 74]) vl(img, x, 2, 11, BK[2]);
  mossCap(img, 4, 72, 3, 2, 0.75); return done(img); };

// the arched root frame: two great roots rising from the earth and meeting over the opening
const rootArch = (img) => {                 // 68 x 94, opening x 11..56 (46) wide, up to y 21..94
  const W = 68, H = 94, X0 = 11, X1 = 57, CX = (X0 + X1) / 2, R = 14, TOP = 21, CY = TOP + R;
  const dist = (px, py) => { const qx = Math.max(X0 + R - px, px - (X1 - R), 0), qy = Math.max(CY - py, 0); return Math.hypot(qx, qy) - R; };
  const L = [0.55, -0.7, 0.45];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const px = x + 0.5, py = y + 0.5, d = dist(px, py); if (d <= 0) continue;
    const T = 10 + 3 * Math.sin(x * 0.31 + 1) + 2 * Math.sin(y * 0.23) + Math.max(0, y - 52) * 0.24; if (d > T) continue;
    const gx = dist(px + 1, py) - dist(px - 1, py), gy = dist(px, py + 1) - dist(px, py - 1), gl = Math.hypot(gx, gy) || 1, nx = gx / gl, ny = gy / gl;
    const along = py >= CY ? py : CY - Math.atan2(CY - py, px - CE(px)) * 18, u = d / T, wv = u + 0.3 * Math.sin(along * 0.17 + (px < CX ? 0 : 2)), strand = wv > 0.5 ? 1 : 0;
    const lo = strand ? 0.5 : 0, hi = strand ? 1 : 0.5, v = Math.max(0, Math.min(1, (wv - lo) / (hi - lo))), tilt = (v - 0.5) * 2, nz = Math.sqrt(Math.max(0, 1 - tilt * tilt));
    const l = tilt * (nx * L[0] + ny * L[1]) + nz * L[2], t = 2 + (l > 0.42 ? 2 : l > 0.14 ? 1 : l > -0.22 ? 0 : -1);
    img.px(x, y, idx(BK, Math.max(0, t) + (hash(x >> 2, y >> 2, 6) > 0.86 ? 1 : 0)));
    if (Math.abs(wv - 0.5) < 0.05) img.px(x, y, BK[0]);
    else if (Math.abs(wv - 0.5) < 0.1 && wv > 0.5) img.px(x, y, BK[4]);
    if (ny < -0.45 && d > T * 0.55 && hash(x >> 1, y >> 1, 3) > 0.35) img.px(x, y, d > T * 0.8 ? GR[4] : GR[3]);
  }
  function CE() { return CX; }
  // rootlets hanging into the opening from the crown
  for (const [x, h] of [[24, 6], [32, 9], [41, 5]]) { for (let j = 0; j < h; j++) img.px(x, TOP + 1 + j, BK[j > h - 3 ? 2 : 3]); }
  // earth heaped round the roots' feet, a stone in it
  for (const [x0, x1] of [[0, 20], [48, 68]]) for (let x = x0; x < x1; x++) { const t = H - 3 - Math.round(4 * Math.sin(Math.PI * (x - x0) / (x1 - x0)) * (0.7 + 0.3 * hash(x >> 1, 5))); for (let y = t; y < H; y++) if (dist(x + 0.5, y + 0.5) > 0) img.px(x, y, y === t ? EA[5] : y < t + 3 ? EA[4] : EA[2]); }
  rc(img, 4, 88, 5, 4, ST[3]); hl(img, 4, 88, 5, ST[5]); hl(img, 4, 91, 5, ST[2]);
  return done(img); };

// the mill door: rough-dressed stone, long-and-short jambs, one lintel block
const millFrame = (img) => {                // 70 x 90; opening x 12..57 (46), y 17..90 (73)
  const H = 90, tone = (s) => 3 + (hash(s, 4, 4) > 0.7 ? 1 : hash(s, 5, 4) < 0.25 ? -1 : 0);
  block(img, 1, 1, 68, 14, ST, 3, { hi: 2 }); hl(img, 1, 14, 68, ST[1]); vl(img, 34, 1, 14, ST[1]); vl(img, 35, 2, 12, ST[4]);   // the lintel, with a hairline crack
  hl(img, 12, 15, 46, ST[1]); rc(img, 12, 16, 46, 1, ST[0]);
  let y = 15, k = 0; for (const h of [14, 12, 15, 12, 14, 8]) { const hh = Math.min(h, H - y), L = k % 2 === 0;
    block(img, L ? 1 : 4, y, L ? 11 : 8, hh, ST, tone(k * 2), { hi: 2 }); block(img, 58, y, L ? 8 : 11, hh, ST, tone(k * 2 + 1), { hi: 2 }); y += hh; k++; if (y >= H) break; }
  for (const [x, yy] of [[5, 40], [62, 60], [6, 70], [60, 30]]) { rc(img, x, yy, 3, 2, ST[2]); hl(img, x, yy, 3, ST[4]); }
  vl(img, 11, 17, 73, ST[1]); vl(img, 58, 17, 73, ST[2]);
  for (const [x0, x1] of [[3, 11], [58, 67]]) for (let yy = 20; yy < 80; yy += 1) if (hash(x0, yy >> 2, 3) > 0.9) over(img, x0 + 1 + (yy % 5), yy, GR[3]);
  mossCap(img, 1, 68, 6, 2, 0.6); for (let j = 0; j < 3; j++) hl(img, 3 + j, 87 + j, 6 - j, j ? GR[2] : GR[3]);
  return done(img); };

const windowShutters = (img) => {            // 56 x 46; opening x 14..40 (26... 24 after outline) y 6..36 (30)
  const shut = (x) => { timber(img, x, 3, 13, 36, WD, 2, x); for (const xx of [x + 4, x + 8]) vl(img, xx, 3, 36, WD[1]); for (const y of [8, 31]) { timber(img, x - (x < 20 ? 0 : 0), y, 13, 3, WD, 3, y + x); hl(img, x, y + 1, 13, WD[4]); } for (const y of [8, 31]) peg(img, x < 20 ? x + 1 : x + 9, y); };
  shut(1); shut(42);
  timber(img, 15, 2, 26, 4, WD, 3, 9); timber(img, 14, 5, 3, 31, WD, 2, 4); timber(img, 39, 5, 3, 31, WD, 2, 6);
  for (let y = 6; y < 36; y++) for (let x = 17; x < 39; x++) img.px(x, y, DP[x > 31 && y < 18 ? 2 : 1]);
  vl(img, 28, 6, 30, WD[2]); vl(img, 29, 6, 30, WD[3]); hl(img, 17, 20, 22, WD[2]); hl(img, 17, 21, 22, WD[3]);
  hl(img, 33, 8, 4, GL[1]); hl(img, 34, 9, 3, GL[2]); hl(img, 19, 24, 4, GL[1]);   // the cold of the glass
  timber(img, 12, 36, 32, 4, WD, 3, 3); hl(img, 12, 36, 32, WD[5]); rc(img, 14, 40, 28, 2, WD[1]); hl(img, 14, 41, 28, WD[0]);
  mossCap(img, 12, 43, 5, 1, 0.6);
  return done(img); };

const eaveBoards = (img) => {               // 86 x 17
  for (let r = 0; r < 2; r++) { const y = 1 + r * 4; let x = -((r * 4) % 9); while (x < 86) { const w = 8 + (hash(x, r, 3) > 0.6 ? 1 : 0); for (let j = 0; j < 4; j++) for (let i = 0; i < w - 1; i++) { const X = x + i; if (X >= 0 && X < 86) img.px(X, y + j, j === 0 ? WD[4] : j === 3 ? WD[1] : i === w - 2 ? WD[3] : WD[2]); } x += w; } }
  timber(img, 0, 9, 86, 5, WD, 2, 12); hl(img, 0, 9, 86, WD[4]);
  for (let x = 6; x < 84; x += 15) { rc(img, x, 14, 4, 3, WD[1]); hl(img, x, 14, 4, WD[3]); img.px(x + 3, 16, WD[0]); }   // rafter tails under the fascia
  for (const x of [3, 25, 47, 69]) nail(img, x, 11);
  mossCap(img, 0, 85, 7, 2, 0.5); return done(img); };

const postCaps = (img) => {                 // 42 x 26
  timber(img, 3, 10, 10, 16, WD, 2, 2);                   // left: a squared post under a pyramid cap
  for (let j = 0; j < 7; j++) { const w = 14 - j * 2; for (let i = 0; i < w; i++) img.px(8 - (w >> 1) + i, 9 - j, i >= w - 3 ? WD[4] : i >= w / 2 ? WD[3] : WD[2]); }
  rc(img, 2, 9, 12, 1, WD[1]); hl(img, 2, 9, 12, WD[3]);
  for (let j = 0; j < 16; j++) for (let i = 0; i < 11; i++) img.px(28 + i, 10 + j, idx(WD, 2 + cylTone((i + 0.5) / 11)));   // right: a round post under a nailed cap board
  fissures(img, 29, 11, 37, 25, 3, WD[1], 8, 4, 9);
  timber(img, 25, 6, 17, 4, WD, 3, 6); hl(img, 25, 6, 17, WD[5]); nail(img, 28, 7); nail(img, 37, 7);
  mossCap(img, 25, 41, 3, 2, 0.6); return done(img); };

const bridgeRail = (img) => {               // 86 x 42 (rail top at 40 over the deck)
  for (const x of [3, 77]) { timber(img, x, 2, 7, 40, WD, 2, x); hl(img, x, 2, 7, WD[5]); hl(img, x + 1, 1, 5, WD[4]); rc(img, x - 1, 38, 9, 4, WD[1]); hl(img, x - 1, 38, 9, WD[3]); }
  timber(img, 10, 5, 67, 5, WD, 3, 20); hl(img, 10, 5, 67, WD[5]);
  timber(img, 10, 22, 36, 4, WD, 2, 22);                                   // the lower rail, snapped
  for (const [x, y] of [[46, 22], [48, 23], [50, 22], [47, 25]]) img.px(x, y, WD[3]); hl(img, 46, 24, 3, WD[1]); hl(img, 49, 23, 2, WD[2]);
  timber(img, 62, 22, 15, 4, WD, 2, 25);
  for (const x of [5, 79]) { peg(img, x + 1, 8); peg(img, x + 1, 24); }
  mossCap(img, 10, 76, 9, 2, 0.5); return done(img); };
const RP0 = [WD[2], WD[3], WD[4]];

const fenceRail = (img) => {                // 86 x 38
  for (const x of [8, 66]) { timber(img, x, 2, 8, 36, WD, 2, x); hl(img, x, 2, 8, WD[4]); for (const y of [7, 18, 29]) { rc(img, x + 1, y, 6, 1, WD[0]); } }
  const rail = (x0, x1, y, seed) => { hlog(img, x0, y, x1 - x0, 5, BK, 3, seed); for (let j = 0; j < 5; j++) { over(img, x0 - 1 + (j === 0 || j === 4 ? 1 : 0), y + j, BK[2]); } };
  rail(1, 84, 5, 3); rail(2, 60, 16, 7);
  // the lowest rail has fallen: one end on the ground, the other still in its mortise
  for (let i = 0; i < 38; i++) { const x = 30 + i, y = 30 + Math.round((i - 38) * 0.0 + (i > 30 ? 0 : 0)); }
  lineC(img, 8, 29, 56, 35, BK[3], 1); for (let i = 0; i < 49; i++) { const x = 8 + i, y = 29 + Math.round(i * 6 / 48); for (let j = 0; j < 5; j++) img.px(x, y + j, BK[j === 0 ? 4 : j === 4 ? 1 : j === 1 ? 3 : 2]); }
  mossCap(img, 1, 84, 11, 1, 0.5); return done(img); };

const logCornerEnds = (img) => {             // 40 x 76, three courses of 24 with the ends alternately proud
  for (let c = 0; c < 3; c++) { const y = 1 + c * 25, ex = c % 2 ? 37 : 31;
    hlog(img, 0, y, ex, 24, BK, 3, c + 4);
    for (let j = 1; j < 23; j++) img.px(ex - 1, y + j, BK[j < 8 ? 4 : 2]);                                         // the sawn end, seen edge-on
    for (let j = 0; j < 24; j++) { const v = (j + 0.5) / 24; if (v < 0.1 || v > 0.9) img.px(ex - 1, y + j, 0); }
    for (let i = 0; i < 12; i++) for (let j = 0; j < 3 - (i > 8 ? 1 : 0); j++) img.px(ex - 16 + i, y + 23 - j, j === 2 ? BK[1] : BK[0]);   // the saddle notch where the crossing log lay
    for (const x of [5, 12]) { vl(img, x, y + 3, 7, BK[1]); vl(img, x + 1, y + 4, 5, BK[4]); } }
  for (const y of [25, 50]) { hl(img, 0, y, 31, EA[4]); hl(img, 0, y - 1, 31, WX[0]); }       // chinking between the courses
  mossCap(img, 0, 36, 6, 2, 0.55); return done(img); };

const stepEdge = (img) => {                 // 54 x 12
  for (const x of [4, 45]) { rc(img, x, 7, 4, 5, WD[1]); hl(img, x, 7, 4, WD[3]); vl(img, x + 3, 8, 4, WD[2]); }
  for (let j = 0; j < 7; j++) { const v = j / 7, t = v < 0.15 ? 4 : v < 0.5 ? 3 : v < 0.75 ? 2 : 1; for (let i = 0; i < 52; i++) img.px(1 + i, j, idx(j < 3 ? WD : BK, j < 3 ? t : 3)); }
  hl(img, 1, 0, 52, WD[5]); for (let j = 3; j < 7; j++) hl(img, 1, j, 52, idx(BK, 3 - (j - 3) * 0.6)); hl(img, 1, 3, 52, BK[4]);
  for (const x of [10, 24, 38]) { vl(img, x, 1, 2, WD[1]); } for (const x of [7, 47]) nail(img, x, 1);
  for (let x = 3; x < 52; x += 2) if (hash(x, 2, 2) > 0.55) img.px(x, 5, BK[2]);
  mossCap(img, 1, 52, 10, 1, 0.45); return done(img); };

// narrow a 44 wide opening to 42 (one jamb column grown inward each side), and close the plank frame's 71 to 72
const narrow = (fn) => (img) => { const r = fn(img), c = img.w >> 1;
  for (let y = 0; y < img.h; y++) { if (img.a(c, y)) continue; let a = c, b = c; while (a > 0 && !img.a(a - 1, y)) a--; while (b < img.w - 1 && !img.a(b + 1, y)) b++; if (b - a + 1 === 44 && a > 0 && b < img.w - 1) { img.px(a, y, img.get(a - 1, y)); img.px(b, y, img.get(b + 1, y)); } }
  return r; };
export const ITEMS_C = [
  D('cabin_frame_log', 'Cabin door frame: squared jambs under a round lintel log', 'floor', 70, 90, narrow(cabinFrameLog)),
  D('cabin_frame_plank', 'Plank door frame, two boards a side, nailed', 'floor', 64, 88, narrow(cabinFramePlank)),
  D('lintel_log', 'Lintel log with tenon bites and tally cuts', 'floor', 76, 15, lintelLog),
  D('root_arch_frame', 'Arched frame of two great roots over a hollow door', 'floor', 68, 94, narrow(rootArch)),
  D('mill_door_frame', 'Mill door frame of long-and-short stone and one lintel block', 'floor', 70, 90, narrow(millFrame)),
  D('window_shutters', 'Cabin window frame with both shutters hung open', 'wall', 56, 46, windowShutters),
  D('eave_boards', 'Shingle eave over a fascia board and rafter tails', 'wall', 86, 17, eaveBoards),
  D('post_caps', 'Two post tops: a pitched cap and a nailed cap board', 'floor', 42, 26, postCaps),
  D('bridge_rail', 'Bridge rail between two posts, the lower rail snapped', 'floor', 86, 38, (img) => { const s = new Img(86, 42); const r = bridgeRail(s); for (let y = 0; y < 38; y++) { const sy = y < 12 ? y : y + 4; for (let x = 0; x < 86; x++) img.px(x, y, r.get(x, sy)); } }),
  D('fence_rail', 'Split-rail fence bay with a dropped rail', 'floor', 86, 38, fenceRail),
  D('log_corner_ends', 'Log cabin corner, alternate course ends proud, chinked', 'floor', 40, 76, logCornerEnds),
  D('step_edge', 'Half-round log tread on stakes', 'floor', 54, 12, stepEdge),
];
