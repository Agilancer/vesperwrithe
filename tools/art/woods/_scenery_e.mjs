// Gallowswood scenery E (wall 41..60): things set on a trunk or a cabin wall: fungus, holes, marks, wards, lanterns, shutters, a window.
//  bracket_fungus_trio 36x30 | owl_hole 30x42 | woodpecker_holes 22x42 | claw_gashes 32x46 | poacher_tallies 30x34
//  nailed_notice 30x38 | antler_ward 44x36 | tree_lantern 30x44 (fire) | niche_lantern 30x44 (fire) | axe_in_trunk 40x34
//  arrow_struck 38x22 | rope_lashing 26x32 | trunk_shrine 34x48 (fire) | feather_charm 26x44 | lichen_patch 40x34
//  moss_drape 34x48 | cabin_shutter 28x44 | cabin_window_lit 36x46 (fire) | lintel_antlers 62x30 | hoist_beam 66x44
import { Img, idx, H, E, LF, GR, BK, WD, EA, ST, WX, I, FL, GO, HL, WA, GL, lump, foot, logH, limb, rope, blades, clump, board, post, mossCrown, mossSide, rod, shelfF, lantern, ringF, chainV, done, mk, cylTone } from './_scenery_kit.mjs';

// a ragged patch of bark to set a thing on: vertical plates, fissures, a moon rim on the right
function bark(img, x, y, w, h, seed = 1, b = 2) { const pts = []; for (let k = 0; k <= 4; k++) pts.push([x + (H(k, seed, 1) > 0.5 ? 1 : 0), y + h * k / 4 + (k === 0 ? 0 : 0)]); const rt = []; for (let k = 4; k >= 0; k--) rt.push([x + w - (H(k, seed, 2) > 0.5 ? 1 : 0), y + h * k / 4]);
  lump(img, [[x + 1, y], ...pts.slice(1), ...rt.slice(0, -1), [x + w - 1, y]], BK, b, { band: 1, hi: 1, tone: (X, Y, u, r, l) => ((X - x) % 6 === 0 && X > x + 1 && H((X - x) >> 1, Y >> 3, seed) > 0.3 ? -1 : 0) });
  return img; }
const hole = (img, cx, cy, rx, ry) => { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; if (u * u + v * v <= 1) img.px(x, y, v < -0.35 || u < -0.5 ? LF[0] : LF[1]); } };

function bracketFungusTrio() { return mk(36, 30, (img) => {
  bark(img, 0, 0, 9, 30, 3); shelfF(img, 9, 3, 18, 8, 4); shelfF(img, 9, 12, 25, 9, 3); shelfF(img, 9, 22, 14, 6, 4);
  for (const [x, y] of [[14, 6], [22, 15], [16, 25]]) { img.px(x, y, WX[1]); img.px(x + 1, y, WX[1]); } }); }

function owlHole() { return mk(30, 42, (img) => {
  bark(img, 3, 0, 24, 42, 5); lump(img, [[7, 22], [8, 9], [13, 3], [20, 4], [23, 12], [22, 26], [17, 33], [10, 31]], BK, 3, { band: 2, hi: 2 }); hole(img, 15, 19, 5.5, 10);
  for (let j = 12; j < 28; j++) img.px(10, j, BK[0]); for (let y = 10; y < 16; y++) img.px(21, y, BK[4]);
  for (const [x, y] of [[13, 31], [15, 33], [17, 32]]) { img.px(x, y, WD[3]); img.px(x + 1, y, WD[2]); } }); }

function woodpeckerHoles() { return mk(22, 42, (img) => {
  bark(img, 2, 0, 18, 42, 6); for (const [cx, cy, r] of [[10, 9, 2.6], [12, 20, 3], [9, 32, 2.6]]) { hole(img, cx, cy, r, r + 0.5); for (let k = 0; k < 3; k++) { img.px(Math.round(cx - r + k * 2), Math.round(cy + r + 2), WD[4]); img.px(Math.round(cx - r + k * 2 + 1), Math.round(cy + r + 3), WD[3]); } img.px(Math.round(cx + r), Math.round(cy - r + 0), WD[4]); } }); }

function clawGashes() { return mk(32, 46, (img) => {
  bark(img, 2, 0, 28, 46, 7, 2);
  for (let k = 0; k < 4; k++) { const x0 = 7 + k * 5; for (let j = 0; j < 36; j++) { const x = x0 + Math.round(j * 0.18 + Math.sin(j / 8) * 0.6), y = 4 + j + (k === 3 ? 1 : 0); const w = j < 4 || j > 30 ? 1 : 2; for (let i = 0; i < w; i++) img.px(x + i, y, WD[j > 30 ? 2 : i === 0 ? 4 : 3]); if (j % 9 === 8) img.px(x + w, y, BK[0]); } }
  for (const [x, y] of [[26, 38], [4, 22], [18, 42]]) { img.px(x, y, WD[3]); img.px(x + 1, y + 1, WD[2]); } }); }

function poacherTallies() { return mk(30, 34, (img) => {
  bark(img, 2, 0, 26, 34, 9, 2);
  lump(img, [[5, 31], [4, 4], [24, 3], [26, 30]], WD, 3, { band: 1, hi: 1, tone: (x, y) => (H(x >> 2, y, 2) > 0.8 ? -1 : 0) });
  for (const [x0, y0, n] of [[7, 7, 4], [7, 17, 3], [7, 25, 2]]) { for (let k = 0; k < n; k++) for (let j = 0; j < 6; j++) { img.px(x0 + k * 3, y0 + j, WD[1]); img.px(x0 + k * 3 + 1, y0 + j, WD[2]); } if (n > 3) for (let k = 0; k < 11; k++) img.px(x0 - 1 + k, y0 + 5 - Math.round(k * 0.5), WD[1]); }
  for (let k = 0; k < 7; k++) { img.px(17 + k, 8 + k, WD[1]); img.px(18 + k, 8 + k, WD[2]); } img.px(20, 28, WD[1]); img.px(21, 28, WD[1]); }); }

function nailedNotice() { return mk(30, 38, (img) => {
  lump(img, [[4, 36], [3, 6], [9, 3], [14, 5], [21, 2], [26, 6], [25, 22], [27, 30], [20, 36], [12, 34]], WX, 1, { band: 1, hi: 1, tone: (x, y) => (x > 20 ? 1 : 0) + (y > 30 ? -1 : 0) });
  for (let j = 0; j < 4; j++) for (let i = 0; i < 8 - j; i++) img.px(18 + i + j * 0, 2 + j, 0);
  const ln = (y, x0, x1) => { for (let x = x0; x < x1; x++) if (H(x >> 1, y, 3) > 0.15) img.px(x, y, EA[2]); };
  for (const [y, a, b] of [[9, 7, 22], [13, 7, 20], [17, 7, 23], [21, 8, 17], [26, 7, 22], [30, 9, 18]]) ln(y, a, b);
  for (let x = 9; x < 17; x++) { img.px(x, 6, EA[3]); }
  for (const [x, y] of [[6, 5], [24, 7]]) { img.px(x, y, I[5]); img.px(x + 1, y, I[3]); img.px(x, y + 1, I[2]); img.px(x + 1, y + 1, I[2]); }
  for (let y = 8; y < 33; y++) if (y % 6 === 2) img.px(24, y, BK[3]); }); }

function antlerWard() { return mk(44, 36, (img) => {
  lump(img, [[16, 34], [14, 30], [15, 25], [28, 25], [30, 30], [28, 34]], WD, 3, { band: 1, hi: 1 });
  for (const x of [18, 25]) { img.px(x, 29, I[5]); img.px(x + 1, 30, I[2]); }
  const beam = (pts, w0, w1) => { for (let i = 0; i + 1 < pts.length; i++) limb(img, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w0 + (w1 - w0) * i / (pts.length - 1), w0 + (w1 - w0) * (i + 1) / (pts.length - 1), WX, 1); };
  beam([[19, 27], [13, 19], [8, 12], [5, 4]], 4, 2); beam([[11, 16], [5, 14], [2, 9]], 2, 1); beam([[9, 11], [13, 7]], 2, 1); beam([[24, 27], [30, 19], [35, 12], [39, 4]], 4, 2); beam([[32, 16], [38, 14], [41, 9]], 2, 1); beam([[34, 11], [30, 7]], 2, 1);
  for (let k = 0; k < 5; k++) { img.px(18 + k, 26, WX[2]); img.px(23 + k, 26, WX[2]); } }); }

function treeLantern() { const fl = [20, 24]; return { img: mk(30, 44, (img) => {
  for (let j = 0; j < 44; j++) for (let i = 0; i < 4; i++) img.px(i, j, idx(BK, 2 + cylTone((i + 0.5) / 4)));
  for (let x = 4; x < 24; x++) { img.px(x, 8, I[x > 14 ? 5 : 4]); img.px(x, 9, I[3]); } for (let k = 0; k < 11; k++) { img.px(4 + k, 20 - k, I[3]); img.px(5 + k, 20 - k, I[4]); }
  for (let j = 0; j < 4; j++) { img.px(4, 6 + j, I[5]); } img.px(5, 6, I[5]); for (let j = 0; j < 4; j++) img.px(24, 9 + j, I[3]); ringF(img, 24, 13, 2, I, 3, 1);
  lantern(img, 20, 16, 9, 16); for (const x of [16, 17]) img.px(x, 14, I[3]);
  }), flames: [fl] }; }

function nicheLantern() { const fl = [15, 26]; return { img: mk(30, 44, (img) => {
  bark(img, 1, 0, 28, 44, 11, 3);
  lump(img, [[5, 40], [5, 14], [8, 6], [15, 3], [22, 6], [25, 14], [25, 40]], BK, 1, { band: 1, hi: 0 }); 
  for (let y = 6; y < 40; y++) for (let x = 7; x < 24; x++) { const dx = Math.abs(x - 15.5); const top = 7 + Math.round(dx * dx * 0.08); if (y > top && y < 38) img.px(x, y, LF[y < 12 ? 0 : 1]); }
  lantern(img, 15, 19, 8, 15); for (let x = 7; x < 24; x++) { img.px(x, 38, WD[x > 17 ? 4 : 3]); img.px(x, 39, WD[2]); }
  for (let x = 7; x < 24; x++) { img.px(x, 6 + Math.round(Math.abs(x - 15.5) ** 2 * 0.08), BK[4]); }
  }), flames: [fl] }; }

function axeInTrunk() { return mk(40, 34, (img) => {
  bark(img, 0, 0, 10, 34, 13, 3);
  // a felling axe bitten into the trunk, haft drooping to the right with its weight, a bite of pale wood round the blade
  for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) { const x = 8 + i, y = 6 + j; if (i + Math.abs(j - 4) * 0.3 < 7 - (j < 1 || j > 7 ? 2 : 0)) img.px(x, y, I[j < 2 ? 5 : i > 3 ? 4 : i < 1 ? 2 : 3]); }
  for (let j = 4; j < 14; j++) { img.px(7, j, WD[4]); } for (let j = 5; j < 15; j++) img.px(6, j, WD[3]);
  img.px(12, 9, I[1]); img.px(13, 9, I[1]);
  rod(img, 13, 10, 37, 17, WD, 4, 3); for (let x = 33; x < 38; x++) img.px(x, 17, WD[5]);
  for (let k = 0; k < 4; k++) img.px(14 + k * 5, 11 + Math.round(k * 1.7), WD[2]); }); }

function arrowStruck() { return mk(38, 22, (img) => {
  bark(img, 0, 0, 8, 22, 15, 3);
  const arrow = (x0, y0, x1, y1) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5); for (let i = 0; i <= n; i++) { const t = i / n; const x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t); img.px(x, y, WD[t > 0.8 ? 3 : 4]); img.px(x, y + 1, WD[2]); }
    for (let k = 0; k < 6; k++) { const t = 0.72 + k * 0.045, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t); img.px(x, y - 2, WX[2]); img.px(x + 1, y - 2, WX[1]); img.px(x, y + 3, WX[1]); img.px(x + 1, y + 3, WX[0]); } img.px(x1 + 1, y1, I[3]); };
  arrow(7, 6, 34, 4); arrow(7, 15, 30, 19); for (const [x, y] of [[6, 6], [6, 15]]) { img.px(x, y, WD[3]); img.px(x - 1, y, WD[2]); } }); }

function ropeLashing() { return mk(26, 32, (img) => {
  bark(img, 3, 0, 20, 28, 17, 2);
  for (let k = 0; k < 5; k++) for (let i = 0; i < 20; i++) { const x = 3 + i, y = 3 + k * 5 + Math.round(i * 0.22); img.px(x, y, WD[i % 4 < 2 ? 4 : 3]); img.px(x, y + 1, WD[i % 4 < 2 ? 3 : 2]); img.px(x, y + 2, WD[1]); }
  for (let j = 0; j < 12; j++) { img.px(21 + (j > 8 ? 1 : 0), 20 + j, WD[j % 3 ? 3 : 4]); img.px(22, 20 + j, WD[2]); } img.px(21, 31, WD[5]); img.px(22, 31, WD[4]);
  for (let k = 0; k < 3; k++) { img.px(7 + k, 25 - k, WD[5]); } }); }

function trunkShrine() { const fl = [17, 27]; return { img: mk(34, 48, (img) => {
  bark(img, 1, 0, 32, 48, 19, 3);
  lump(img, [[6, 44], [6, 16], [10, 8], [17, 5], [24, 8], [28, 16], [28, 44]], BK, 1, { band: 1, hi: 0 });
  for (let y = 8; y < 42; y++) for (let x = 8; x < 27; x++) { const dx = Math.abs(x - 17.5), top = 9 + Math.round(dx * dx * 0.07); if (y > top) img.px(x, y, LF[y < 13 ? 0 : 1]); }
  for (let x = 7; x < 28; x++) { img.px(x, 41, WD[x > 20 ? 4 : 3]); img.px(x, 42, WD[2]); img.px(x, 43, WD[1]); }
  // a saucer of clay with a tallow stub and its flame; a small bone laid beside it; a feather
  for (let x = 12; x < 23; x++) { img.px(x, 40, EA[x > 18 ? 5 : 4]); } for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) img.px(15 + i, 36 + j, WX[i > 2 ? 2 : j === 0 ? 2 : 1]); img.px(17, 35, I[1]);
  for (let x = 9; x < 14; x++) img.px(x, 40 - (x < 11 ? 0 : 0), WX[x % 2 ? 2 : 1]); img.px(9, 39, WX[2]); img.px(13, 39, WX[2]);
  for (let k = 0; k < 4; k++) img.px(24 + k, 39 - (k >> 1), WX[1]);
  }), flames: [fl] }; }

function featherCharm() { return mk(26, 44, (img) => {
  for (let j = 0; j < 4; j++) img.px(12 + (j & 1), j, I[j === 0 ? 5 : 3]);
  for (let j = 4; j < 12; j++) { img.px(12, j, WD[3]); img.px(13, j, WD[4]); }
  limb(img, 6, 14, 20, 14, 2, 2, WD, 3); limb(img, 12, 12, 13, 14, 2, 2, WD, 3);
  for (const [x, len, R, b] of [[7, 22, BK, 3], [13, 28, ST, 4], [19, 19, BK, 4]]) { for (let j = 0; j < 8; j++) img.px(x, 15 + j, EA[3]); for (let j = 0; j < len - 8; j++) { const hw = Math.round(2.2 * Math.sin(Math.min(1, j / (len - 8) * 0.9 + 0.1) * Math.PI * 0.8) + 0.6); for (let i = -hw; i <= hw; i++) img.px(x + i, 23 + j, idx(R, b + (i > 0 ? 1 : i < 0 ? -1 : 0))); img.px(x, 23 + j, R[b + 1] ?? R[b]); } }
  for (let k = 0; k < 6; k++) { img.px(10 + (k & 1), 18 + k * 3, WX[k % 2 ? 1 : 2]); img.px(10, 19 + k * 3, WX[1]); } }); }

function lichenPatch() { return mk(40, 34, (img) => {
  bark(img, 3, 0, 34, 34, 21, 2);
  for (const [cx, cy, r, c] of [[14, 12, 8, 5], [27, 10, 6, 6], [20, 24, 9, 5], [32, 26, 5, 6], [9, 28, 5, 6]]) { for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) { const d = Math.hypot(x - cx, (y - cy) * 1.1); if (d > r * (0.8 + 0.2 * H(x >> 1, y >> 1, c))) continue; const ring = Math.floor(d / 2.5); img.px(x, y, ring % 2 ? GR[3] : ST[c - 1]); if (d < 1.5) img.px(x, y, GR[2]); if ((x - cx) - (y - cy) > r * 0.9) img.px(x, y, ST[6]); } } }); }

function mossDrape() { return mk(34, 48, (img) => {
  lump(img, [[0, 0], [33, 0], [33, 12], [30, 22], [26, 30], [23, 24], [19, 38], [15, 46], [11, 34], [8, 26], [4, 32], [0, 20]], GR, 3, { band: 3, hi: 1, tone: (x, y) => (H(x >> 1, y >> 2, 4) > 0.75 ? -1 : 0) + (y > 24 ? -1 : 0) });
  for (const x of [4, 12, 19, 27]) for (let j = 0; j < 10; j++) if (img.a(x, 8 + j)) img.px(x, 8 + j, GR[j < 2 ? 4 : 2]); }); }

function cabinShutter() { return mk(28, 44, (img) => {
  for (let i = 0; i < 20; i++) for (let j = 0; j < 42; j++) { const x = 4 + i, y = 1 + j, k = Math.floor(i / 5), p = i % 5; let t = 3 + (H(k, 3, 3) > 0.5 ? 0 : 1) - 1; if (p === 0 && i > 0) t -= 2; else if (p === 1) t += 1; if (j === 0) t += 1; if (H(k, Math.floor(j / 9), 6) > 0.85) t -= 1; img.px(x, y, idx(WD, t)); }
  for (const y of [7, 31]) { board(img, 4, y, 20, 5, 3, { seed: y }); for (const x of [6, 21]) { img.px(x, y + 1, I[5]); img.px(x + 1, y + 2, I[1]); } }
  for (const y of [8, 32]) for (let x = 0; x < 8; x++) { img.px(x, y, I[x > 4 ? 4 : 3]); img.px(x, y + 1, I[2]); } img.px(0, 7, I[3]); img.px(0, 10, I[3]);
  for (let j = 0; j < 6; j++) img.px(24, 18 + j, I[j === 0 ? 5 : 3]); img.px(25, 18, I[4]);
  img.px(14, 38, WD[1]); img.px(15, 39, WD[1]); }); }

function cabinWindowLit() { const fl = [18, 24]; return { img: mk(36, 46, (img) => {
  // a squared plank frame, sill and lintel; four small leaded panes lit from inside, a wooden cross
  board(img, 1, 1, 34, 6, 4, { seed: 2 }); board(img, 1, 39, 36, 6, 3, { seed: 3 }); post(img, 1, 6, 6, 34, 3, { seed: 4 }); post(img, 29, 6, 6, 34, 4, { seed: 5 });
  for (let j = 7; j < 39; j++) for (let i = 7; i < 29; i++) { const dx = Math.abs(i - 18), dy = Math.abs(j - 23), d = dx * 0.35 + dy * 0.3; img.px(i, j, GO[Math.max(1, Math.min(3, Math.round(3.4 - d)))]); }
  for (let j = 7; j < 39; j++) { img.px(17, j, WD[2]); img.px(18, j, WD[3]); } for (let i = 7; i < 29; i++) { img.px(i, 22, WD[2]); img.px(i, 23, WD[3]); }
  for (let i = 7; i < 29; i++) { img.px(i, 7, WD[1]); } for (let j = 7; j < 39; j++) { img.px(7, j, WD[1]); }
  for (const [x, y] of [[11, 11], [22, 11], [11, 28], [22, 28]]) { img.px(x, y, GO[4]); img.px(x + 1, y, GO[4]); }
  for (const x of [2, 33]) img.px(x, 3, I[4]); }), flames: [fl] }; }

function lintelAntlers() { return mk(62, 30, (img) => {
  logH(img, 0, 18, 62, 12, { b: 3, seed: 12, endL: 'cut', endR: 'cut' });
  for (const x of [8, 53]) { for (let j = 18; j < 30; j++) img.px(x, j, BK[0]); img.px(x + 1, 21, BK[0]); img.px(x + 1, 27, BK[0]); }
  for (let x = 12; x < 50; x++) if (H(x >> 2, 3, 2) > 0.6) img.px(x, 20, BK[1]);
  lump(img, [[26, 18], [27, 14], [35, 14], [36, 18]], WD, 3, { band: 1 });
  const beam = (pts, w0, w1) => { for (let i = 0; i + 1 < pts.length; i++) limb(img, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w0, w1, WX, 1); };
  beam([[29, 15], [22, 9], [15, 5], [11, 1]], 3, 2); beam([[20, 8], [16, 11]], 2, 1); beam([[16, 5], [20, 2]], 2, 1); beam([[33, 15], [40, 9], [47, 5], [51, 1]], 3, 2); beam([[42, 8], [46, 11]], 2, 1); beam([[46, 5], [42, 2]], 2, 1); }); }

function hoistBeam() { return mk(66, 44, (img) => {
  // a hoist beam run out of a mill's upper floor: squared timber with a brace to the wall, a wooden sheave at the end, rope and hook hanging
  for (let j = 0; j < 44; j++) for (let i = 0; i < 4; i++) img.px(i, j, idx(WD, 2 + cylTone((i + 0.5) / 4) * 0.6));
  board(img, 4, 4, 58, 8, 3, { seed: 8 }); for (let x = 5; x < 62; x++) img.px(x, 4, WD[x % 7 < 3 ? 5 : 4]); limb(img, 5, 26, 40, 12, 4, 4, WD, 3);
  for (let y = 12; y < 26; y++) for (let x = 4; x < 9; x++) { if (x - 4 < 3) img.px(x, y, WD[3]); }
  for (let y = 12; y < 22; y++) for (let x = 54; x < 64; x++) { const d = Math.hypot(x - 59, y - 17); if (d < 5) img.px(x, y, d < 1.6 ? I[5] : WD[d < 3.2 ? 3 : 2] ); if (d < 5 && d > 4) img.px(x, y, I[3]); }
  for (let j = 0; j < 4; j++) { img.px(58, 8 + j, I[3]); img.px(60, 8 + j, I[3]); }
  for (let y = 22; y < 36; y++) { img.px(55, y, WD[y % 3 ? 4 : 3]); img.px(56, y, WD[2]); }
  for (let k = 0; k < 8; k++) { const a = k / 8 * 4.2 + 3.1; img.px(55 + Math.round(Math.cos(a) * 3), 38 + Math.round(Math.sin(a) * 3), I[k > 4 ? 4 : 3]); } img.px(58, 38, I[4]); img.px(58, 36, I[5]);
  rope(img, 56, 22, 56, 22, 0, 3);
  }); }

export const ITEMS = [
  { k: 'bracket_fungus_trio', title: 'Three tiers of bracket fungus growing from a trunk, lit rims, pale gills beneath', at: 'wall', paint: bracketFungusTrio },
  { k: 'owl_hole', title: 'Hollow knot-hole in a trunk, a thick bark lip round a dark cavity', at: 'wall', paint: owlHole },
  { k: 'woodpecker_holes', title: 'Three round woodpecker holes in a column with pale chips beneath', at: 'wall', paint: woodpeckerHoles },
  { k: 'claw_gashes', title: 'Four long claw gashes scored down a trunk, wood bright in the cuts', at: 'wall', paint: clawGashes },
  { k: 'poacher_tallies', title: 'Bark stripped smooth and knife-cut with tally strokes in fives', at: 'wall', paint: poacherTallies },
  { k: 'nailed_notice', title: 'Torn scrap of paper nailed to a trunk, scrawled lines, one corner curled', at: 'wall', paint: nailedNotice },
  { k: 'antler_ward', title: 'Pair of antlers nailed to a trunk on a plank: a ward against the wood\'s dead', at: 'wall', paint: antlerWard },
  { k: 'tree_lantern', title: 'Iron arm spiked into a trunk with a stay, a lit lantern hung from it', at: 'wall', paint: treeLantern },
  { k: 'niche_lantern', title: 'Arched niche cut in a trunk with a lit lantern standing on its sill', at: 'wall', paint: nicheLantern },
  { k: 'axe_in_trunk', title: 'Felling axe bitten into a trunk, its haft drooping', at: 'wall', paint: axeInTrunk },
  { k: 'arrow_struck', title: 'Two arrows stuck in a trunk, fletching feathered', at: 'wall', paint: arrowStruck },
  { k: 'rope_lashing', title: 'Rope lashed in five turns round a trunk, a loose end hanging', at: 'wall', paint: ropeLashing },
  { k: 'trunk_shrine', title: 'Trunk niche with a clay saucer, a tallow stub burning, a small bone and a feather', at: 'wall', paint: trunkShrine },
  { k: 'feather_charm', title: 'Charm of three feathers and small bones on cords from a nail and a twig bar', at: 'wall', paint: featherCharm },
  { k: 'lichen_patch', title: 'Rosettes of grey and green lichen crusted on bark', at: 'wall', paint: lichenPatch },
  { k: 'moss_drape', title: 'Thick moss cushion draped down a trunk, ragged at the lower edge', at: 'wall', paint: mossDrape },
  { k: 'cabin_shutter', title: 'Open plank shutter of battened boards, strap hinges and a latch', at: 'wall', paint: cabinShutter },
  { k: 'cabin_window_lit', title: 'Cabin window in a plank frame: four small panes lit gold from within', at: 'wall', paint: cabinWindowLit },
  { k: 'lintel_antlers', title: 'Notched log lintel with a pair of antlers nailed above its centre', at: 'wall', paint: lintelAntlers },
  { k: 'hoist_beam', title: 'Mill hoist beam run out of a wall on a brace, a wooden sheave, rope and a hook', at: 'wall', paint: hoistBeam },
];
