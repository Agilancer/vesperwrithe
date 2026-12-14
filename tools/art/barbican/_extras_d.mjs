// columns and posts, at: floor (roster in _extras_a.mjs). 100..130 tall, each stands on its own foot.
import { D, Img, Shape, render, ST, DP, IR, WD, BK, EA, CP, SK, GL, hash, hl, vl, rc, over, lineC, tint, bolt, blk, ashlar, sootRun, rustRun, bar, oak, peg, done, idx, up, dn, cylTone, bx, cy, cH, ba, chainV, block } from './_extras_kit.mjs';

// lean a stone face to the light: left strip a step down, right strip a step up, over what is drawn
const faceShade = (img, x0, x1, y0, y1) => { for (let y = y0; y <= y1; y++) { for (let i = 0; i < 3; i++) if (img.a(x0 + i, y)) img.px(x0 + i, y, dn(img.get(x0 + i, y), 1)); for (let i = 0; i < 2; i++) if (img.a(x1 - i, y)) img.px(x1 - i, y, up(img.get(x1 - i, y), 1)); } };
const eye = (img, cx, cyy) => { for (const [dx, dy] of [[-1, -2], [0, -2], [1, -2], [-2, -1], [2, -1], [-2, 0], [2, 0], [-1, 1], [0, 1], [1, 1]]) img.px(cx + dx, cyy + dy, IR[4]); for (const [dx, dy] of [[1, -2], [2, -1], [2, 0]]) img.px(cx + dx, cyy + dy, IR[5]); for (const [dx, dy] of [[-1, 1], [-2, 0]]) img.px(cx + dx, cyy + dy, IR[2]); };
const wheelSide = (img, cx, cyc, r, spokes, ring = 2) => {
  for (let y = Math.floor(cyc - r); y <= Math.ceil(cyc + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cyc); if (d > r || d < r - ring) continue; const u = (x + 0.5 - cx) / r, v = (y + 0.5 - cyc) / r; img.px(x, y, u - v > 0.9 ? IR[5] : u - v > 0.2 ? IR[4] : u - v < -0.8 ? IR[1] : IR[3]); }
  for (let k = 0; k < spokes; k++) { const a = (k / spokes) * Math.PI * 2 + 0.3; lineC(img, Math.round(cx + Math.cos(a) * 2), Math.round(cyc + Math.sin(a) * 2), Math.round(cx + Math.cos(a) * (r - ring)), Math.round(cyc + Math.sin(a) * (r - ring)), IR[2]); }
  rc(img, Math.round(cx) - 2, Math.round(cyc) - 2, 5, 5, IR[3]); hl(img, Math.round(cx) - 2, Math.round(cyc) - 2, 5, IR[5]); img.px(Math.round(cx), Math.round(cyc), IR[1]); };

// ------------------------------------------------------------------ gate_pillar: a gatepost of monolith drums with hinge straps and a wheel-guard band
const gatePillar = (img) => {
  const W = 34;
  blk(img, 0, 0, W, 3, 5, 2); blk(img, 2, 3, 30, 4, 4, 2); blk(img, 3, 7, 28, 2, 3, 1);       // stepped cap
  ashlar(img, 4, 9, 26, 105, { ch: 13, bw: 26, b: 3, seed: 6 }); faceShade(img, 4, 29, 9, 113);
  // chamfered plinth
  blk(img, 2, 114, 30, 6, 3, 2); blk(img, 0, 120, 34, 8, 3, 2); hl(img, 0, 120, 34, ST[1]); hl(img, 2, 114, 30, ST[5]);
  // hinge straps from the left edge, each ending in a pintle eye hard on the arris
  for (const y of [34, 78]) { bar(img, 4, y, 20, 5, 3); hl(img, 4, y + 4, 20, IR[1]); bolt(img, 8, y + 1); bolt(img, 15, y + 1); eye(img, 3, y + 2); rc(img, 22, y + 1, 3, 3, IR[3]); }
  // wheel-guard: an iron-banded foot so hubs glance off, with a tether ring
  bar(img, 3, 102, 28, 4, 3); for (const x of [6, 14, 22]) bolt(img, x, 103); hl(img, 3, 105, 28, IR[1]);
  rc(img, 15, 60, 3, 3, IR[2]); eye(img, 22, 56);
  rustRun(img, 9, 40, 10, 2, 3); rustRun(img, 17, 84, 14, 2, 5); sootRun(img, 7, 27, 9, 22, 4, 0.35);
  return done(img); };

// ------------------------------------------------------------------ winch_post: an upright with a sheave wheel at its head, a ratchet and pawl, braced
const winchPost = (img) => {
  rc(img, 0, 0, 0, 0, 0);
  // braces, drawn first so the post overlaps them
  const strut = (xa, ya, xb, yb) => { const sh = new Shape(46, 112); sh.poly([[xa - 3, ya], [xa + 3, ya], [xb + 3, yb], [xb - 3, yb]], 1); render(img, sh, { 1: bx(WD, 3, { hi: 1 }) }); };
  strut(20, 74, 7, 100); strut(26, 74, 39, 100);
  oak(img, 16, 12, 14, 92, { b: 3, vert: true, seed: 8 }); vl(img, 29, 12, 92, WD[5]); vl(img, 16, 12, 92, WD[1]);
  // iron collars with bolts
  for (const y of [26, 56, 88]) { bar(img, 15, y, 16, 4, 3); bolt(img, 17, y); bolt(img, 27, y); }
  // the sheave at the head, set in a forked cheek
  rc(img, 13, 4, 20, 8, IR[2]); hl(img, 13, 4, 20, IR[4]); bolt(img, 15, 6); bolt(img, 29, 6);
  wheelSide(img, 23, 14, 11, 6, 3);
  // the chain runs off the rim on the right and hangs to a hook
  chainV(img, 34, 16, 70, IR); rc(img, 33, 70, 3, 3, IR[3]); lineC(img, 34, 73, 34, 76, IR[4]); lineC(img, 34, 76, 36, 78, IR[4]); lineC(img, 36, 78, 35, 80, IR[4]);
  // ratchet wheel and its pawl
  wheelSide(img, 23, 62, 8, 4, 2); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; img.px(Math.round(23 + Math.cos(a) * 9), Math.round(62 + Math.sin(a) * 9), IR[4]); }
  bar(img, 30, 56, 9, 3, 3); rc(img, 37, 58, 2, 4, IR[4]); bolt(img, 31, 56);
  // sleeper and padstone
  blk(img, 1, 104, 44, 8, 3, 2); hl(img, 1, 104, 44, ST[5]); vl(img, 23, 105, 6, ST[1]);
  rustRun(img, 27, 30, 12, 1, 3);
  return done(img); };

// ------------------------------------------------------------------ pennant_pole: a turned pole in a stone socket, a swallow-tailed streamer high up
const pennantPole = (img) => {
  const sh = new Shape(60, 130);
  sh.poly([[8, 10], [12, 10], [13, 118], [7, 118]], 1); sh.ell(10, 6, 3.2, 3.2, 2); sh.rect(5, 114, 10, 4, 3); sh.rect(6, 122, 8, 8, 3);
  render(img, sh, { 1: cy(WD, 3), 2: ba(IR, 3), 3: bx(IR, 3, { hi: 2 }) });
  // stone socket
  blk(img, 1, 116, 18, 14, 3, 2); hl(img, 0, 116, 20, ST[5]); hl(img, 2, 122, 16, ST[1]); vl(img, 10, 123, 6, ST[1]);
  // collars, a cleat and the halyard to it
  for (const y of [28, 60, 94]) { rc(img, 6, y, 8, 2, IR[3]); hl(img, 6, y, 8, IR[5]); }
  rc(img, 13, 92, 5, 2, WD[4]); rc(img, 16, 94, 2, 2, WD[3]); vl(img, 13, 18, 74, WD[1]);
  // the streamer: a long tapering cloth, folds in three tones, a swallow tail
  const top = (x) => 10 + Math.round(2 * Math.sin(x * 0.32));
  for (let x = 14; x < 58; x++) { const t = (x - 14) / 44, y0 = top(x - 14), hgt = Math.round(15 * (1 - t) + 3), fold = Math.floor((x - 14) / 7) % 2;
    for (let j = 0; j < hgt; j++) { const y = y0 + j + Math.round(3 * t * Math.sin(x * 0.28)); let c = j === 0 ? CP[3] : j === hgt - 1 ? CP[1] : fold ? CP[2] : CP[3]; if (j > 0 && j < hgt - 1 && (j === Math.floor(hgt / 2) && t < 0.8)) c = CP[1]; if (x > 52 && j > hgt / 2 - 1 && j < hgt / 2 + 1) continue; img.px(x, y, c); } }
  // the bell of the watch, small, at the hoist
  rc(img, 17, 13, 5, 5, ST[5]); hl(img, 18, 12, 3, ST[6]); rc(img, 16, 18, 7, 1, ST[5]); img.px(19, 19, ST[3]);
  return done(img); };

// ------------------------------------------------------------------ stone_pier: a buttress pier, weathered set-offs and a pyramid cap
const stonePier = (img) => {
  const W = 44, cx = 22;
  const run = (y0, y1, hw, b, seed) => { for (let c = 0, y = y0; y < y1; c++) { const hh = Math.min(10, y1 - y); for (let j = 0; j < hh; j++) for (let x = cx - hw; x < cx + hw; x++) { let t = b + (hash(c, seed, 5) > 0.75 ? 1 : 0); if (j === hh - 1 || x === cx - hw) t = b - 2; else if (j === 0) t += 2; else if (x === cx + hw - 1) t += 1; img.px(x, y + j, idx(ST, t)); }
      const off = (c % 2 ? 5 : -4); for (let j = 1; j < hh - 1; j++) over(img, cx + off, y + j, ST[1]); y += hh; } faceShade(img, cx - hw, cx + hw - 1, y0, y1 - 1); };
  // weathered set-off: a lit slope between a wide course below and a narrower one above
  const slope = (y, hwLow, hwHigh, rows) => { for (let j = 0; j < rows; j++) { const hw = Math.round(hwHigh + (hwLow - hwHigh) * (j + 1) / rows); for (let x = cx - hw; x < cx + hw; x++) img.px(x, y + j, j === 0 ? ST[6] : x > cx + hw - 4 ? ST[5] : ST[4]); img.px(cx - hw, y + j, ST[2]); } };
  // pyramid cap
  for (let j = 0; j < 9; j++) { const hw = Math.round(9 + (11 - 9) * 0 + j * 0.45 + (j > 5 ? 3 : 0) * 0), w = 4 + j * 1.6; for (let x = Math.round(cx - w); x < Math.round(cx + w); x++) img.px(x, j + 2, j === 0 ? ST[6] : x > cx + w * 0.3 ? ST[5] : ST[4]); }
  blk(img, cx - 14, 11, 28, 3, 4, 2);
  run(14, 48, 12, 3, 4); slope(48, 16, 12, 4);
  run(52, 84, 16, 3, 7); slope(84, 20, 16, 4);
  run(88, 112, 20, 3, 8);
  blk(img, 0, 112, 44, 8, 3, 2); hl(img, 0, 112, 44, ST[5]); hl(img, 0, 118, 44, ST[1]);
  // a hawser's wear polished into the corner, an iron tether ring
  for (let y = 70; y < 76; y++) for (let x = cx + 6; x < cx + 14; x++) over(img, x, y, ST[4]); eye(img, cx - 3, 98);
  sootRun(img, cx - 6, cx + 8, 14, 38, 3, 0.3);
  for (let y = 100; y < 112; y++) for (let x = 3; x < 14; x++) if (img.a(x, y) && hash(x >> 1, y >> 1, 4) > 0.68) img.px(x, y, GR[2]);
  return done(img); };
import { E } from './_extras_kit.mjs';
const GR = E.grass;

// ------------------------------------------------------------------ lamp_post: a turned cast-iron standard with a hooded lamp, unlit
const lampPost = (img) => {
  const sh = new Shape(30, 124);
  sh.turn(15, [[96, 2.5], [100, 3.5], [108, 4.2], [112, 5.5], [116, 7.5], [120, 8.5], [123, 8.5]], 1);
  sh.rect(13, 36, 4, 62, 2); sh.rect(11, 94, 8, 3, 3); sh.rect(11, 52, 8, 3, 3); sh.rect(11, 36, 8, 3, 3);
  render(img, sh, { 1: cy(IR, 3), 2: cy(IR, 3), 3: bx(IR, 3, { hi: 2 }) });
  // ladder bar through the shaft
  rc(img, 4, 58, 22, 2, IR[3]); hl(img, 4, 58, 22, IR[5]); rc(img, 3, 57, 2, 4, IR[4]); rc(img, 25, 57, 2, 4, IR[5]);
  // fluted foot
  for (let y = 100; y < 123; y += 1) { img.px(12 - ((y - 100) >> 2), y, IR[1]); }
  hl(img, 6, 122, 18, IR[1]);
  // the lamp: pyramid cap with finial, a hood lip, four dark glass faces in an iron cage, a collar and a dip cup below
  for (let j = 0; j < 7; j++) { const w = 2 + j * 1.2; for (let x = Math.round(15 - w); x < Math.round(15 + w); x++) img.px(x, 6 + j, x >= 15 ? (j === 6 ? IR[4] : IR[5]) : IR[3]); }
  rc(img, 14, 2, 2, 4, IR[4]); img.px(14, 1, IR[5]); img.px(15, 1, IR[4]);
  hl(img, 4, 13, 22, IR[5]); hl(img, 4, 14, 22, IR[1]);
  for (let y = 15; y < 31; y++) for (let x = 6; x < 24; x++) { const bars = x === 6 || x === 14 || x === 23; img.px(x, y, bars ? IR[3] : x > 17 ? SK[3] : SK[2]); }
  for (let y = 16; y < 22; y++) for (let x = 18; x < 22; x++) img.px(x, y, SK[4]); hl(img, 7, 22, 7, SK[3]);
  hl(img, 5, 31, 20, IR[5]); rc(img, 5, 32, 20, 2, IR[2]); hl(img, 9, 34, 12, IR[1]); rc(img, 13, 34, 4, 2, IR[3]);
  // a small scroll bracket either side under the lamp
  for (let k = 0; k < 6; k++) { img.px(13 - k, 38 + Math.round(k * 0.5), IR[3]); img.px(17 + k, 38 + Math.round(k * 0.5), IR[4]); }
  return done(img); };

// ------------------------------------------------------------------ timber_post: a hoarding post, tie-beam stub through it, knee brace, hook and staple
const timberPost = (img) => {
  const strut = (xa, ya, xb, yb) => { const sh = new Shape(36, 112); sh.poly([[xa - 2, ya], [xa + 3, ya], [xb + 3, yb], [xb - 2, yb]], 1); render(img, sh, { 1: bx(WD, 2, { hi: 1 }) }); };
  strut(11, 62, 3, 98);
  oak(img, 10, 0, 17, 104, { b: 2, vert: true, seed: 11 }); vl(img, 26, 0, 104, WD[4]); vl(img, 10, 0, 104, WD[0]);
  // the tie-beam, tenoned through, wedged
  oak(img, 0, 22, 36, 11, { b: 3, vert: false, seed: 12 }); hl(img, 0, 22, 36, WD[5]); hl(img, 0, 32, 36, WD[1]); rc(img, 17, 20, 3, 4, WD[1]); rc(img, 21, 33, 3, 3, WD[1]);
  peg(img, 4, 26); peg(img, 30, 26); peg(img, 14, 27); peg(img, 22, 27);
  // iron band, hook and a chain staple
  bar(img, 9, 8, 19, 4, 3); bolt(img, 11, 8); bolt(img, 24, 8); bar(img, 9, 70, 19, 4, 3); bolt(img, 11, 70); bolt(img, 24, 70);
  rc(img, 17, 44, 4, 3, IR[3]); hl(img, 17, 44, 4, IR[5]); lineC(img, 19, 47, 19, 52, IR[4]); lineC(img, 19, 52, 22, 55, IR[4]); lineC(img, 22, 55, 21, 58, IR[3]);
  // checks in the grain and a split, old wood going grey at the weathered end
  for (const [x, y, L] of [[13, 38, 12], [22, 50, 10], [15, 82, 14]]) vl(img, x, y, L, WD[0]);
  for (let y = 0; y < 8; y++) for (let x = 11; x < 26; x++) if (img.a(x, y) && hash(x, y >> 1, 3) > 0.55) img.px(x, y, BK[3]);
  // padstone
  blk(img, 4, 104, 28, 8, 3, 2); hl(img, 4, 104, 28, ST[5]); vl(img, 18, 105, 6, ST[1]);
  return done(img); };

export const ITEMS_D = [
  D('gate_pillar', 'Gate pillar: monolith drums, hinge straps with pintle eyes, an iron wheel-guard foot', 'floor', 34, 128, gatePillar),
  D('winch_post', 'Winch post: sheave wheel at the head, chain, ratchet and pawl, braced on a sleeper', 'floor', 46, 112, winchPost),
  D('pennant_pole', 'Pennant pole in a stone socket, a swallow-tailed red streamer high up', 'floor', 60, 130, pennantPole),
  D('stone_pier', 'Buttress pier: weathered set-offs, pyramid cap, a hawser-worn corner', 'floor', 44, 120, stonePier),
  D('lamp_post', 'Cast-iron lamp standard with a ladder bar and an unlit hooded lamp', 'floor', 30, 124, lampPost),
  D('timber_post', 'Hoarding post: tie-beam stub, knee brace, iron bands, hook and padstone', 'floor', 36, 112, timberPost),
];
