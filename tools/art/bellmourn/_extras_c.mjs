// trim: see the roster in _extras_a.mjs. Everything here is scaled to the 72 px doorway (42 wide) and the 64 px man.
import { D, Img, ST, HL, DP, GR, LF, WD, BK, IR, EA, MB, CL, GL, hash, idx, hl, vl, rc, over, lineC, oak, peg, ashlar, mossCap, done, OL } from './_extras_kit.mjs';

const stoneBlock = (img, x, y, w, h, b = 4) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t = b + 2; else if (i === w - 1) t = b + 1; if (j === h - 1) t = b - 2; else if (i === 0) t = b - 2; img.px(x + i, y + j, ST[t]); } };

function doorFrameOak() {
  const img = new Img(58, 92);
  oak(img, 0, 6, 8, 84, { vert: true, seed: 3 }); oak(img, 50, 6, 8, 84, { vert: true, seed: 4, b: 3 });
  oak(img, 0, 6, 58, 12, { vert: false, seed: 5 });
  for (let x = 1; x < 57; x++) img.px(x, 17, WD[1]);                     // chamfer shadow under the lintel
  vl(img, 8, 18, 72, WD[1]); vl(img, 9, 18, 72, DP[1]); vl(img, 49, 18, 72, WD[1]); hl(img, 8, 18, 42, DP[1]);   // the reveal, in shade
  for (let y = 6; y < 90; y++) { img.px(1, y, WD[2]); img.px(6, y, y % 2 ? WD[4] : WD[3]); }
  for (let y = 6; y < 17; y++) { img.px(7, y, WD[2]); img.px(50, y, WD[2]); }
  // the pediment: a shallow gable of boards over the lintel
  for (let y = 0; y < 6; y++) { const hw = 6 + y * 4.6; for (let x = Math.round(29 - hw); x < Math.round(29 + hw); x++) img.px(x, y, y === 5 ? WD[2] : x >= 29 ? WD[4] : WD[3]); }
  for (let y = 0; y < 6; y++) { const hw = 6 + y * 4.6; img.px(Math.round(29 + hw) - 1, y, WD[5]); }
  peg(img, 3, 10); peg(img, 53, 10); peg(img, 28, 10); peg(img, 3, 30); peg(img, 53, 62); peg(img, 3, 70);
  for (let x = 6; x < 52; x++) img.px(x, 90, ST[4]);   // the threshold
  for (let x = 4; x < 54; x++) { img.px(x, 91, ST[2]); img.px(x, 90, x > 40 ? ST[5] : ST[4]); } rc(img, 8, 90, 42, 2, ST[3]);
  return done(img); }

function jambQuoins() {
  const img = new Img(62, 80);
  for (let c = 0; c < 10; c++) { const y = c * 8, long = c % 2 === 0, w = long ? 10 : 6, b = 4 + (hash(c, 2, 3) > 0.7 ? 1 : 0);
    stoneBlock(img, 0, y, w, 8, b); stoneBlock(img, 62 - w, y, w, 8, 4 + (hash(c, 5, 3) > 0.7 ? 1 : 0));
    if (long) { vl(img, 9, y + 1, 7, ST[3]); vl(img, 52, y + 1, 7, ST[3]); } }
  for (let c = 0; c < 10; c += 2) { if (hash(c, 3, 3) > 0.4) { hl(img, 1, c * 8 + 3, 3, ST[2]); } }
  mossCap(img, 0, 9, 3, 2, 0.9); for (let x = 0; x < 10; x++) if (x < 9 && hash(x, 4) > 0.2) over(img, x, 79, GR[2]);
  for (let y = 70; y < 80; y++) for (let x = 0; x < 10; x++) if (img.a(x, y) && hash(x >> 1, y >> 1, 3) > 0.65) img.px(x, y, GR[2]);
  return done(img); }

function lintelStone() {
  const img = new Img(64, 16);
  for (let x = 0; x < 64; x++) for (let y = 0; y < 14; y++) { let t = 4; if (y === 0) t = 6; else if (y === 1) t = 5; else if (y > 10) t = 3; if (y === 13) t = 2; img.px(x, y, ST[t]); }
  for (const x0 of [20, 43]) for (let y = 0; y < 14; y++) { const x = x0 + Math.round((y - 7) * 0.5); img.px(x, y, ST[1]); img.px(x + 1, y, y ? ST[5] : ST[6]); }
  for (let x = 2; x < 62; x++) { img.px(x, 14, ST[1]); if (x % 3 !== 0) img.px(x, 15, DP[1]); }
  for (const [y, a, b] of [[4, 30, 33], [5, 29, 34], [6, 29, 34], [7, 28, 35], [8, 28, 35], [9, 27, 36]]) hl(img, a, y, 0, 0), hl(img, a + 0, y, b - a + 1, ST[3]);
  hl(img, 30, 5, 4, ST[2]); hl(img, 31, 10, 2, ST[3]);
  for (const x of [8, 52]) { hl(img, x, 6, 4, ST[3]); }
  for (let x = 40; x < 62; x++) if (hash(x >> 1, 2, 4) > 0.6) over(img, x, 1, ST[7]);
  return done(img); }

function lintelOak() {
  const img = new Img(60, 17);
  oak(img, 0, 0, 60, 11, { vert: false, seed: 9 });
  for (let x = 0; x < 60; x++) img.px(x, 10, WD[1]);
  for (const x of [20, 40]) { vl(img, x, 1, 9, WD[1]); img.px(x + 1, 1, WD[5]); }
  for (const [x0, dir] of [[0, 1], [52, -1]]) for (let k = 0; k < 3; k++) { const w = 8 - k * 2; const x = dir > 0 ? x0 : x0 + 8 - w; for (let j = 0; j < 2; j++) for (let i = 0; i < w; i++) { const e = j === 0 ? 4 : 2; img.px(x + i, 11 + k * 2 + j, idx(WD, i === (dir > 0 ? w - 1 : 0) ? e : e - 1 + (i > w / 2 ? 1 : 0))); } }
  peg(img, 4, 3); peg(img, 54, 3); peg(img, 28, 6); peg(img, 12, 6);
  return done(img); }

function doorHeadArch() {
  const img = new Img(62, 36), cx = 31;
  for (let y = 0; y <= 30; y++) for (let x = 0; x < 62; x++) { const dx = x + 0.5 - cx, dy = 30.5 - y - 0.5 + 0.5, r = Math.hypot(dx, dy); if (r < 21 || r >= 30.5 || dy < 0) continue;
    const a = Math.atan2(dy, -dx), k = Math.floor(a / (Math.PI / 9)), f = a / (Math.PI / 9) - k, jt = f < 0.5 / r * 9 / Math.PI * 1.0 + 0.0 || f > 1 - 0.0 ? 1 : 0;
    const lit = (dx * 0.5 - dy * 0.85) / r; let t = 4 + (k % 2 ? 0 : -0) + (k === 4 ? 1 : 0); t += lit < -0.5 ? 1 : 0; if (r >= 29.3) t += 1; if (r < 22) t -= 1; if (f < 0.09) t = 1; img.px(x, y, ST[Math.max(1, t)]); }
  for (const x0 of [1, 52]) for (let j = 0; j < 5; j++) for (let i = 0; i < 10; i++) { const x = x0 + i, y = 31 + j; let t = j === 0 ? 5 : j === 4 ? 2 : 4; if (i === 0) t -= 1; if (i === 9) t += 1; img.px(x, y, ST[t]); }
  for (let x = 1; x < 11; x++) img.px(x, 31, ST[6]); for (let x = 52; x < 62; x++) img.px(x, 31, ST[6]);
  return done(img); }

function porchHood() {
  const img = new Img(68, 34);
  for (let x = 0; x < 68; x++) for (let y = 0; y < 10; y++) { const row = y < 5 ? 0 : 1, sx = (x + (row ? 4 : 0)) % 8, j = y % 5; let t = 3;
    if (j === 4) t = 1; else if (j === 0) t = 4; else if (sx === 7) t = 2; if (!j && sx < 2) t = 3; if (j === 0 && hash(x >> 3, row, 5) > 0.7) t = 5; img.px(x, y, ST[t]); }
  for (let x = 0; x < 68; x++) { if (x % 8 === 0 && hash(x, 2) > 0.5) img.px(x + 1, 3, GL[1]); }
  oak(img, 0, 10, 68, 5, { vert: false, seed: 2 }); for (let x = 1; x < 67; x++) img.px(x, 14, WD[1]);
  for (const [x0, flip] of [[3, false], [53, true]]) for (let y = 15; y < 33; y++) { const t = y - 15, w = Math.max(3, Math.round(11 - t * 0.55 + 2 * Math.sin(t * 0.55))), x = flip ? x0 + 12 - w : x0;
    for (let i = 0; i < w; i++) img.px(x + i, y, idx(WD, 3 + (i === w - 1 ? 1 : i === 0 ? -1 : 0) + (y === 15 ? 1 : 0))); }
  for (const x of [5, 61]) { vl(img, x, 17, 8, WD[1]); }
  peg(img, 6, 17); peg(img, 59, 17); hl(img, 30, 12, 4, WD[2]);
  return done(img); }

function windowFrame() {
  const img = new Img(36, 46);
  oak(img, 0, 0, 36, 6, { vert: false, seed: 4 }); oak(img, 0, 40, 36, 6, { vert: false, seed: 5 }); oak(img, 0, 6, 6, 34, { vert: true, seed: 6 }); oak(img, 30, 6, 6, 34, { vert: true, seed: 7 });
  for (let y = 6; y < 40; y++) for (let x = 6; x < 30; x++) { const px = (x - 6) % 6 === 5, py = (y - 6) % 7 === 6; if (px || py) img.px(x, y, IR[2]); else { const gx = (x - 6) % 6, gy = (y - 6) % 7; img.px(x, y, gx > 3 && gy < 3 ? GL[2] : gx > 1 && gy < 5 ? GL[1] : GL[0]); } }
  rc(img, 17, 6, 2, 34, IR[3]); vl(img, 18, 6, 34, IR[4]);
  hl(img, 6, 6, 24, DP[0]); vl(img, 6, 6, 34, DP[0]);
  for (let x = 2; x < 34; x++) img.px(x, 45, WD[1]);
  return done(img); }

function windowSill() {
  const img = new Img(40, 10);
  for (let x = 0; x < 40; x++) { for (let y = 0; y < 5; y++) img.px(x, y, ST[y === 0 ? 6 : y === 1 ? 5 : y === 4 ? 3 : 4]); img.px(x, 5, ST[2]); img.px(x, 6, x % 7 < 5 ? DP[1] : 0); }
  for (const x of [6, 32]) for (let k = 0; k < 4; k++) { const w = 5 - k; hl(img, x + (k > 0 ? 1 : 0), 6 + k - (k === 0 ? 0 : 0), 0, 0); }
  for (const x of [5, 31]) for (let j = 0; j < 4; j++) { const w = 6 - j * 1; for (let i = 0; i < w; i++) img.px(x + i, 6 + j, ST[j === 0 ? 3 : i === w - 1 ? 4 : 2]); }
  vl(img, 13, 1, 4, ST[2]); vl(img, 27, 1, 4, ST[2]); for (const x of [0, 39]) { img.px(x, 0, 0); }
  return done(img); }

function cornice() {
  const img = new Img(64, 15);
  hl(img, 0, 0, 64, ST[6]);
  for (let x = 0; x < 64; x++) { img.px(x, 1, ST[5]); img.px(x, 2, ST[4]); for (let y = 3; y < 7; y++) img.px(x, y, y === 3 ? ST[5] : y === 6 ? ST[2] : ST[4]); }
  for (let x = 0; x < 64; x++) { img.px(x, 7, ST[1]); for (let y = 8; y < 11; y++) { const d = x % 6 < 4; img.px(x, y, d ? (y === 8 ? ST[5] : x % 6 === 3 ? ST[5] : ST[4]) : ST[1]); } }
  for (let x = 0; x < 64; x++) { for (let y = 11; y < 14; y++) img.px(x, y, y === 11 ? ST[4] : y === 12 ? ST[3] : ST[2]); img.px(x, 14, DP[1]); }
  for (const x of [20, 43]) vl(img, x, 11, 3, ST[1]);
  return done(img); }

function shutterPair() {
  const img = new Img(52, 38);
  const one = (x0, hingeLeft) => {
    for (let b = 0; b < 3; b++) for (let y = 0; y < 38; y++) { const x = x0 + b * 4 + (b === 2 ? 0 : 0), w = b === 2 ? 5 : 4; for (let i = 0; i < w; i++) { let t = 3; if (y === 0) t = 4; else if (y === 37) t = 2; else if (i === 0) t = 2; else if (i === w - 1) t = 4; if (hash(b, y >> 3, 6 + x0) > 0.88 && y > 0) t -= 1; img.px(x + i, y, WD[t]); } }
    for (const y of [4, 30]) rc(img, x0, y, 13, 3, WD[3]), hl(img, x0, y, 13, WD[4]), hl(img, x0, y + 2, 13, WD[1]);
    lineC(img, x0 + 1, 29, x0 + 11, 8, WD[2], 2);
    for (const y of [4, 30]) { const a = hingeLeft ? x0 : x0 + 3; hl(img, a, y, 10, IR[3]); hl(img, a, y + 1, 10, IR[4]); const e = hingeLeft ? x0 - 0 : x0 + 12; rc(img, hingeLeft ? x0 : x0 + 11, y - 1, 2, 4, IR[5]); }
    rc(img, x0 + 5, 12, 3, 5, DP[1]); hl(img, x0 + 5, 12, 2, DP[1]); img.px(x0 + 5, 14, 0); img.px(x0 + 5, 15, 0); img.px(x0 + 6, 14, 0); };
  one(0, true); one(39, false);
  return done(img); }

function eaveFascia() {
  const img = new Img(64, 14);
  for (let x = 0; x < 64; x++) for (let y = 0; y < 4; y++) { const sx = (x + (y > 1 ? 4 : 0)) % 8; img.px(x, y, ST[y === 0 ? 5 : sx === 7 ? 2 : y === 3 ? 2 : 4]); }
  oak(img, 0, 4, 64, 5, { vert: false, seed: 6 }); for (let x = 0; x < 64; x++) img.px(x, 8, WD[1]);
  for (let x = 0; x < 64; x++) img.px(x, 9, DP[1]);
  for (let k = 0; k < 6; k++) { const x = 3 + k * 10; for (let j = 0; j < 4; j++) { const w = j === 3 ? 2 : 4; for (let i = 0; i < w; i++) img.px(x + i + (j === 3 ? 1 : 0), 9 + j, WD[i === w - 1 ? 4 : j === 3 ? 2 : 3]); } }
  for (const x of [10, 30, 50]) { img.px(x, 6, IR[4]); img.px(x + 1, 6, IR[2]); }
  return done(img); }

function stepEdge() {
  const img = new Img(48, 9);
  for (let x = 0; x < 48; x++) { const dip = Math.round(1.2 * Math.sin(Math.PI * x / 47)); for (let y = dip; y < 7; y++) img.px(x, y, ST[y === dip ? 6 : y === dip + 1 ? 5 : y > 4 ? 3 : 4]); }
  for (let x = 1; x < 47; x++) { img.px(x, 7, ST[1]); if (x % 4 < 3) img.px(x, 8, DP[1]); }
  for (const x of [15, 33]) { for (let y = 1; y < 7; y++) img.px(x, y, ST[1]); img.px(x + 1, 2, ST[5]); }
  for (const x of [0, 47]) { img.px(x, 0, 0); img.px(x, 1, 0); }
  hl(img, 19, 4, 5, ST[3]); hl(img, 38, 3, 3, ST[3]); mossCap(img, 34, 45, 4, 1, 0.5);
  return done(img); }

export const ITEMS_C = [
  D('door_frame_oak', 'Oak door frame with chamfered jambs and a pediment; opening 42 x 72', 'wall', 58, 92, doorFrameOak),
  D('jamb_quoins', 'Stone jambs of long-and-short quoins; opening 42 wide', 'wall', 62, 80, jambQuoins),
  D('lintel_stone', 'Wide stone lintel with jointed blocks and a bell relief', 'wall', 64, 16, lintelStone),
  D('lintel_oak', 'Oak lintel on stepped corbels', 'wall', 60, 17, lintelOak),
  D('door_head_arch', 'Round stone arch head over a 42 px doorway, voussoirs and imposts', 'wall', 62, 36, doorHeadArch),
  D('porch_hood', 'Porch hood: slate roof, fascia and two carved brackets', 'wall', 68, 34, porchHood),
  D('window_frame_leaded', 'Oak window frame with leaded panes, opening 24 x 34', 'wall', 36, 46, windowFrame),
  D('window_sill_stone', 'Stone window sill with a drip groove and two corbels', 'wall', 40, 10, windowSill),
  D('cornice_moulded', 'Moulded stone cornice with dentils', 'wall', 64, 15, cornice),
  D('shutter_pair', 'Plank shutters with strap hinges, pair for a 26 px window', 'wall', 52, 38, shutterPair),
  D('eave_fascia', 'Eave: slate edge, fascia board and rafter tails', 'wall', 64, 14, eaveFascia),
  D('step_edge', 'Worn stone step edge, 7 px riser', 'floor', 48, 9, stepEdge),
];
