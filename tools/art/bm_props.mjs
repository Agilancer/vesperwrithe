// Bellmourn's street furniture, to the hero's scale (a man is 62 px tall, 22 wide): a counter is at his waist (30), an
// anvil at his hip, a barrel to his belt (28), a cart wheel to his chest (32), a lamp well over his head (104), and
// nothing hangs lower than 84 px. Each is drawn by hand from rules, lit from the upper right, in the master ramps.
import { Img, clamp, hash, vnoise, grid } from './px.mjs';
import { ENV as E, FOLK as F, ARMS as A, HERO as H } from './palette.mjs';
import { idx, cylTone } from './env.mjs';
import { MODE, markStone } from './bm_mat.mjs';
import { S, W, PL, SL, CL, GL, IR, LF, GR, ER, BK, SKY, h2, coursed, rect, box, line, planks, beam, post, brace, sag, ICON, glow, caps, capsW } from './bm_kit.mjs';

// ---------------------------------------------------------------- light
// an iron lamp post: a stepped foot, a slim shaft with a collar and a ladder bar, a glazed lantern under a cap
export function lamp(P, x, o = {}) {
  const img = o.img || P.back, y0 = o.y0 ?? P.FLY, h = o.h ?? 104, top = y0 - h;
  box(img, x - 5, y0 - 5, 11, 5, IR, 2, { flat: 1 }); box(img, x - 3, y0 - 12, 7, 7, IR, 2); rect(img, x - 2, y0 - 14, 5, 2, IR[3]);
  rect(img, x - 1, top + 20, 3, h - 34, IR[1]); rect(img, x + 1, top + 20, 1, h - 34, IR[3]);
  rect(img, x - 2, y0 - 50, 5, 2, IR[3]); rect(img, x - 7, top + 26, 15, 2, IR[2]); rect(img, x - 7, top + 26, 15, 1, IR[4]); rect(img, x - 8, top + 25, 2, 4, IR[3]); rect(img, x + 7, top + 25, 2, 4, IR[3]);
  // the lantern: a cradle, four panes, a cap with a vent and a finial
  rect(img, x - 3, top + 18, 7, 2, IR[3]); rect(img, x - 5, top + 16, 11, 2, IR[2]);
  for (let j = 0; j < 14; j++) { const hw = 4 + (j < 4 ? 1 : j > 10 ? 0 : 1); for (let k = -hw; k <= hw; k++) img.px(x + k, top + 2 + j, Math.abs(k) === hw || k === 0 ? IR[1] : j < 6 ? GL[4] : GL[3]); }
  rect(img, x - 7, top, 15, 2, IR[2]); rect(img, x - 7, top, 15, 1, IR[4]); rect(img, x - 5, top - 2, 11, 2, IR[2]); rect(img, x - 3, top - 4, 7, 2, IR[3]); rect(img, x - 1, top - 7, 3, 3, IR[2]); rect(img, x, top - 9, 1, 2, IR[4]);
  if (!o.dead) { P.lights.push({ x, y: top - 1 }); if (!o.air) glow(P, x + 0.5, top + 9, [[17, 2], [38, 1]], 1); P.lm.region(x - 34, y0, x + 34, y0 + 3, (xx, yy) => (Math.abs(xx - x) < (o.air ? 8 : 28) - (yy - y0) * 8 ? 1 : 0)); }
}

// ---------------------------------------------------------------- casks, crates, sacks
export function barrel(img, x, y0, o = {}) {
  const w = o.w ?? 20, h = o.h ?? 28;
  for (let j = 0; j < h; j++) { const bulge = Math.round(Math.sin(((j + 0.5) / h) * Math.PI) * 2); for (let k = -bulge; k < w + bulge; k++) { const u = (k + bulge + 0.5) / (w + 2 * bulge), hoop = j === 3 || j === 4 || j === h - 5 || j === h - 4 || (h > 24 && (j === 10 || j === h - 11));
      const t = u < 0.14 ? 1 : u < 0.5 ? 2 : u < 0.82 ? 3 : 2;
      img.px(x + k, y0 - h + j, hoop ? IR[u > 0.5 && u < 0.82 ? 4 : u < 0.14 ? 1 : 2] : idx(W, t - ((k + 40) % 5 === 4 ? 1 : 0) + (j === 0 ? 1 : 0) - (j === h - 1 ? 1 : 0))); } }
  rect(img, x + 1, y0 - h, w - 2, 1, W[5]); rect(img, x + 2, y0 - h + 1, w - 4, 1, W[4]);
  if (o.tap) { rect(img, x + w + 2, y0 - 10, 4, 2, E.bronze[4]); rect(img, x + w + 4, y0 - 8, 2, 3, E.bronze[3]); }
}
export function crate(img, x, y0, w = 22, h = 20, seed = 0) {
  planks(img, x, y0 - h, w, h, W, 2, 6, false, seed);
  for (let k = 0; k < w; k++) { img.px(x + k, y0 - h, W[5]); img.px(x + k, y0 - h + 1, W[3]); img.px(x + k, y0 - h + 2, W[3]); img.px(x + k, y0 - 3, W[3]); img.px(x + k, y0 - 2, W[3]); img.px(x + k, y0 - 1, W[1]); }
  for (let j = 0; j < h; j++) { for (let a = 0; a < 3; a++) { img.px(x + a, y0 - h + j, W[a === 0 ? 2 : 3]); img.px(x + w - 1 - a, y0 - h + j, W[a === 0 ? 4 : 3]); } }
  brace(img, x + 3, y0 - 5, x + w - 5, y0 - h + 4, 2, 3);
  for (const [k, j] of [[1, 1], [w - 3, 1], [1, h - 3], [w - 3, h - 3]]) rect(img, x + k, y0 - h + j, 2, 2, IR[3]);
}
export function sack(img, x, y0, R = F.cream, o = {}) {   // x is its middle
  const h = o.h ?? 18, hwm = o.hw ?? 8;
  for (let j = 0; j < h; j++) { const t = j / (h - 1), hw = Math.round(j < 4 ? 2 + j * 1.2 : hwm - (t > 0.85 ? 1 : 0) + (t > 0.5 && t < 0.85 ? 1 : 0)); for (let k = -hw; k <= hw; k++) img.px(x + k, y0 - h + j, idx(R, k < -hw + 2 ? 1 : k > hw - 4 && j > 4 && j < h - 3 ? 3 : (j === 9 && k > -3 && k < 3) ? 1 : 2)); }
  rect(img, x - 2, y0 - h - 2, 4, 3, idx(R, 1)); rect(img, x - 3, y0 - h - 3, 2, 2, idx(R, 2)); rect(img, x + 1, y0 - h - 4, 3, 2, idx(R, 3)); rect(img, x - 2, y0 - h + 1, 4, 1, W[1]);
}
export function produce(img, x, y, n, R, r = 3) { for (let i = 0; i < n; i++) { const cx = x + r + i * (r * 2 - 1), cy = y - r - ((i % 3) === 1 ? 1 : 0); img.ellipse(cx, cy, r, r, (xx, yy, u, v) => (u - v > 0.7 ? R[4] : u - v < -0.6 ? R[1] : R[2])); } }
export function bucket(img, x, y0, o = {}) { for (let j = 0; j < 11; j++) { const hw = 5 + (j < 6 ? 1 : 0); for (let k = -hw; k < hw; k++) img.px(x + k, y0 - 11 + j, j === 2 || j === 8 ? IR[k > 0 ? 4 : 2] : idx(W, k < -hw + 2 ? 1 : k > 1 ? 3 : 2)); } rect(img, x - 5, y0 - 11, 10, 1, o.water ? E.water[3] : W[5]); for (let k = -5; k <= 4; k++) img.px(x + k, y0 - 12 - Math.round(4 * Math.sqrt(Math.max(0, 1 - ((k + 0.5) / 5.5) ** 2))), IR[3]); }

// ---------------------------------------------------------------- wheels, carts, the travelling wagon
export function wheel(img, cx, cy, r = 16, o = {}) {
  const sp = o.spokes ?? 8;
  img.ellipse(cx, cy, r, r, (xx, yy, u, v) => { const d = Math.hypot(u, v) * r, a = Math.atan2(v, u); if (d > r - 1.2) return IR[u - v > 0.4 ? 4 : 2]; if (d > r - 4.4) return W[u - v > 0.5 ? 4 : u - v < -0.5 ? 1 : 2]; if (d < 3.2) return IR[u - v > 0 ? 4 : 2]; if (d < 5) return W[3]; const f = ((a / (2 * Math.PI)) * sp + sp + 0.5) % 1; return Math.abs(f - 0.5) * (2 * Math.PI * d / sp) < 1.3 ? W[u - v > 0 ? 3 : 2] : 0; });
}
// a two-wheeled cart: the bed's top is at `bed` (a platform when the room says so), staves along its sides, shafts down
export function cart(img, x, y0, o = {}) {
  const w = o.w ?? 64, r = o.r ?? 16, bed = o.bed ?? y0 - 32, dir = o.dir ?? 1;
  const sx = dir > 0 ? x + w : x; line(img, sx, bed + 5, sx + dir * 34, y0 - 3, W[2], 3); line(img, sx, bed + 5, sx + dir * 34, y0 - 3, W[4], 1); rect(img, sx + dir * 30 - 1, y0 - 12, 3, 12, W[1]);
  // o.flat: no stakes over the bed (a bed he stands on carries nothing above its walking line)
  if (!o.flat) { for (let k = 6; k < w - 4; k += 14) { post(img, x + k, bed - 14, 3, 14, 2); } beam(img, x + 2, bed - 15, w - 4, 3, 2); beam(img, x + 2, bed - 8, w - 4, 2, 2); }
  if (o.load) o.load(img, x, bed, w);
  planks(img, x, bed, w, 9, W, 3, 9, true, x); rect(img, x, bed, w, 1, W[5]); rect(img, x, bed + 8, w, 1, W[1]); rect(img, x + (w >> 1) - 5, bed + 9, 10, 3, W[1]);
  rect(img, x + (dir > 0 ? 3 : w - 6), bed + 9, 3, y0 - bed - 9, W[1]);   // the prop leg under the tail
  if (o.drape) o.drape(img, x, bed, w);   // over the side board and the leg: cloth hung down from the bed's edge
  wheel(img, x + (w >> 1), y0 - r, r);
}
// Malakor's wagon: a tall boxed wagon under a hooped canvas tilt, four wheels, a driving seat, a lantern at the tail,
// his wares hung along its side. x is its left end; it stands some 150 px long and 124 high.
export function wagon(P, x, o = {}) {
  const img = o.img || P.back, y0 = P.FLY, w = 150, bed = y0 - 40, top = y0 - 124, C = A.plum;
  wheel(img, x + 30, y0 - 17, 17); wheel(img, x + 116, y0 - 20, 20, { spokes: 10 });
  beam(img, x + 6, bed + 8, w - 12, 4, 1); for (const k of [28, 114]) rect(img, x + k, bed + 6, 5, 8, IR[2]);
  // the body: panelled boards, a rail of carving, a little shuttered window lit from inside
  planks(img, x, bed - 30, w, 38, W, 2, 7, true, 91); for (let k = 0; k < w; k++) { img.px(x + k, bed - 30, W[4]); img.px(x + k, bed - 29, W[3]); img.px(x + k, bed + 6, W[1]); img.px(x + k, bed + 7, W[0]); img.px(x + k, bed - 8, W[1]); img.px(x + k, bed - 7, W[4]); }
  for (const k of [0, 46, 100, w - 4]) post(img, x + k, bed - 30, 4, 38, 3);
  for (let k = 8; k < w - 8; k += 12) { rect(img, x + k, bed - 4, 6, 6, E.gold[2]); rect(img, x + k + 1, bed - 3, 4, 3, E.gold[4]); }
  rect(img, x + 60, bed - 26, 26, 16, W[0]); rect(img, x + 62, bed - 24, 22, 12, GL[3]); rect(img, x + 62, bed - 24, 22, 4, GL[4]); rect(img, x + 72, bed - 24, 2, 12, W[0]); rect(img, x + 62, bed - 18, 22, 1, W[0]); glow(P, x + 73, bed - 18, [[20, 1]], 0.8);
  // the tilt: canvas over five hoops, sagging between them, laced at the tail
  for (let k = 0; k < w + 8; k++) { const kk = k - 4, t = (kk + 4) / (w + 8), hoop = (kk % 30 + 30) % 30, arch = Math.sin(Math.min(1, Math.max(0, t)) * Math.PI), yt = top + Math.round(10 * (1 - Math.sqrt(arch)) + (hoop > 4 ? Math.sin((hoop / 30) * Math.PI) * 2.5 : 0));
    for (let y = yt; y < bed - 30; y++) { const d = y - yt, hh = bed - 30 - yt; img.px(x + kk, y, idx(C, hoop < 2 ? 1 : d < 2 ? 4 : d < hh * 0.36 ? 3 : d > hh - 3 ? 1 : (hoop > 12 && hoop < 15 && d > hh * 0.5) ? 1 : 2)); } }
  for (let k = 0; k < w + 6; k += 5) { rect(img, x + k - 3, bed - 30, 3, 3, C[1]); }                       // the scalloped hem
  for (let y = top + 16; y < bed - 34; y += 6) { img.px(x - 2, y, F.cream[3]); img.px(x - 1, y + 1, F.cream[3]); img.px(x - 3, y + 2, F.cream[2]); }
  // wares on hooks along the rail: a pan, a lantern, a coil of rope, a string of charms, a bundle
  const hy = bed - 30;
  img.ellipse(x + 16, hy + 14, 6, 6, (xx, yy, u, v) => (u - v > 0.5 ? E.bronze[5] : u * u + v * v > 0.6 ? E.bronze[2] : E.bronze[3])); rect(img, x + 15, hy + 2, 2, 7, E.bronze[2]);
  for (let j = 0; j < 16; j++) { const hw = 5 - Math.abs(j - 8) * 0.3; for (let k = -Math.round(hw); k <= hw; k++) img.px(x + 36 + k, hy + 4 + j, (j + k + 20) % 4 < 2 ? F.cream[2] : F.cream[1]); } rect(img, x + 35, hy + 1, 2, 4, F.cream[2]);
  for (let i = 0; i < 4; i++) { rect(img, x + 108 + i * 8, hy + 2, 1, 6 + (i % 2) * 3, F.cream[2]); rect(img, x + 107 + i * 8, hy + 8 + (i % 2) * 3, 3, 4, [A.jade[3], A.crimson[3], E.gold[4], E.glass[4]][i]); }
  rect(img, x + 136, hy + 3, 10, 12, F.ochre[2]); rect(img, x + 136, hy + 3, 10, 2, F.ochre[4]); rect(img, x + 140, hy + 3, 2, 12, W[1]); rect(img, x + 140, hy + 1, 2, 2, W[2]);
  // the seat and footboard at the front (right), the steps let down at the tail (left)
  box(img, x + w, bed - 18, 18, 4, W, 3, { flat: 1 }); rect(img, x + w, bed - 14, 3, 20, W[1]); brace(img, x + w + 16, bed - 14, x + w + 4, bed + 4, 3); box(img, x + w, bed + 2, 22, 3, W, 2, { flat: 1 });
  line(img, x + w + 20, bed + 6, x + w + 58, y0 - 8, W[2], 3); line(img, x + w + 20, bed + 6, x + w + 58, y0 - 8, W[4], 1); rect(img, x + w + 54, y0 - 10, 3, 10, W[1]);
  for (let i = 0; i < 3; i++) box(img, x - 16 + i * 5, y0 - 10 - i * 10, 14, 3, W, 3, { flat: 1 }); line(img, x - 15, y0 - 8, x - 2, bed + 4, W[1], 2);
  if (o.lantern !== false) { rect(img, x - 12, top + 34, 14, 2, IR[2]); rect(img, x - 11, top + 36, 1, 5, IR[3]); const lx = x - 11, ly = top + 41; rect(img, lx - 4, ly, 9, 2, IR[3]); rect(img, lx - 3, ly + 2, 7, 9, IR[1]); rect(img, lx - 2, ly + 3, 5, 7, GL[3]); rect(img, lx - 1, ly + 3, 3, 3, GL[4]); rect(img, lx - 4, ly + 11, 9, 2, IR[2]); P.lights.push({ x: lx, y: ly - 2 }); glow(P, lx + 0.5, ly + 6, [[14, 2], [34, 1]], 1); }
}
export function wheelbarrow(img, x, y0) { wheel(img, x + 8, y0 - 8, 8, { spokes: 6 }); for (let j = 0; j < 14; j++) { const a = 12 + Math.round(j * 0.3), b = 46 + Math.round((14 - j) * 0.5); for (let k = a; k < b; k++) img.px(x + k, y0 - 26 + j, idx(W, j === 0 ? 4 : k === a ? 1 : j === 13 ? 1 : (k % 7 === 0) ? 2 : 3)); } line(img, x + 10, y0 - 10, x + 62, y0 - 24, W[2], 2); rect(img, x + 40, y0 - 12, 3, 12, W[1]); rect(img, x + 60, y0 - 26, 6, 2, W[4]); }

// ---------------------------------------------------------------- the well
// a round stone well under a shingled roof on two posts: the drum to his waist, a windlass with its crank, the rope
// down the shaft, the bucket stood on the rim. x is its left edge; it is 64 wide and 124 high.
export function well(P, x, o = {}) {
  const img = o.img || P.back, y0 = P.FLY, w = 64, h = 30;
  for (const px of [x + 6, x + w - 11]) { post(img, px, y0 - 100, 5, 72, 2); }
  brace(img, x + 11, y0 - 78, x + 24, y0 - 96, 3, 2); brace(img, x + w - 12, y0 - 78, x + w - 25, y0 - 96, 3, 2);
  // the drum: coursed, turning away to both sides
  // In town each stone is modelled as the walls' are: its top arris lit on the lit side, the row over its bed in shade
  // on the dark side, one corner worn to the joint, one in five a step off; and each px is recorded as stone (lamps,
  // damp and weather take it).
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const u = (k + 0.5) / w, c = Math.floor(j / 8), a = Math.asin(u * 2 - 1) / Math.PI + 0.5, st = Math.floor(a * 9 + (c & 1) * 0.5), joint = Math.floor((Math.asin(Math.min(1, (k + 1.5) / w * 2 - 1)) / Math.PI + 0.5) * 9 + (c & 1) * 0.5) !== st, bed = j % 8 === 7;
    if (!MODE.town) { img.px(x + k, y0 - h + j, idx(S, joint || bed ? 2 + cylTone(u) * 0.5 : 4 + cylTone(u) + (h2(st, c, 5) > 0.75 ? -1 : 0))); continue; }
    const ly = j % 8, ct = cylTone(u), first = k === 0 || Math.floor((Math.asin(Math.max(-1, (k - 0.5) / w * 2 - 1)) / Math.PI + 0.5) * 9 + (c & 1) * 0.5) !== st, base = 4 + ct + (h2(st, c, 5) > 0.8 ? -1 : 0);
    const worn = h2(st, c, 6) > 0.5 ? first && ly === 0 : joint && ly === 6, t = joint || bed || worn ? 2 + ct * 0.5 : ly === 0 && ct >= 0 ? base + 1 : ly === 6 && ct < 0 ? base - 1 : base;
    img.px(x + k, y0 - h + j, idx(S, t));
    const am = ((st + 0.5 - (c & 1) * 0.5) / 9 - 0.5) * Math.PI; markStone(img, x + k, y0 - h + j, x + (Math.sin(am) + 1) / 2 * w, y0 - h + c * 8 + 3.5, joint || bed); }
  for (let k = -3; k < w + 3; k++) { const u = (k + 3.5) / (w + 6); img.px(x + k, y0 - h - 4, idx(S, 6 + (u < 0.15 ? -2 : 0))); img.px(x + k, y0 - h - 3, idx(S, 5 + cylTone(u) * 0.5)); img.px(x + k, y0 - h - 2, idx(S, 4 + cylTone(u) * 0.5)); img.px(x + k, y0 - h - 1, S[2]); }
  rect(img, x + 4, y0 - h - 5, w - 8, 1, S[1]);
  // the windlass and its crank, the rope, the bucket on the rim
  for (let k = 11; k < w - 11; k++) for (let j = 0; j < 6; j++) img.px(x + k, y0 - 72 + j, idx(W, j === 0 ? 4 : j === 5 ? 1 : (k % 9 === 0 ? 2 : 3))); for (let k = 26; k < 38; k++) for (let j = -1; j < 7; j++) img.px(x + k, y0 - 72 + j, (k + j) % 3 === 0 ? F.cream[1] : F.cream[2]);
  rect(img, x + w - 6, y0 - 70, 6, 2, IR[3]); rect(img, x + w, y0 - 70, 2, 12, IR[3]); rect(img, x + w, y0 - 59, 7, 2, IR[4]);
  rect(img, x + 31, y0 - 66, 1, 31, F.cream[2]); rect(img, x + 32, y0 - 66, 1, 31, F.cream[1]);
  bucket(img, x + 16, y0 - h - 4, { water: 1 });
  // the roof: two slopes of oak shingles seen from the side, the ridge capped
  for (let j = 0; j < 26; j++) { const hw = 8 + Math.round(j * 1.3); for (let k = -hw; k <= hw; k++) { const lj = j % 5, n = Math.floor((k + 60 + (Math.floor(j / 5) & 1) * 3) / 6); img.px(x + w / 2 + k, y0 - 126 + j, idx(W, lj === 4 ? 1 : Math.abs(k) > hw - 2 ? 2 : (k + 60 + (Math.floor(j / 5) & 1) * 3) % 6 === 5 ? 2 : k > 0 ? (j < 10 ? 4 : 3) : 2 + (h2(n, j / 5 | 0, 8) > 0.8 ? 1 : 0))); } }
  rect(img, x + w / 2 - 9, y0 - 128, 18, 2, W[4]); rect(img, x + w / 2 - 42, y0 - 100, 84, 2, W[0]);
}

// ---------------------------------------------------------------- trees and green things
// a town lime: a real trunk with a root flare and a fork, a crown built of leaf masses lit on their upper right
export function tree(P, x, o = {}) {
  const img = o.img || P.back, y0 = o.y0 ?? P.FLY, h = o.h ?? 190, tw = o.tw ?? 12, R = o.leaf || LF;
  if (o.ring !== false) { for (let j = 0; j < 12; j++) for (let k = -22; k < 22; k++) img.px(x + k, y0 - 12 + j, S[j === 0 ? 5 : j === 11 ? 1 : (k + 22) % 11 === 10 || j === 6 ? 2 : k > 12 ? 4 : 3]); rect(img, x - 19, y0 - 14, 38, 2, ER[2]); }
  const th = Math.round(h * 0.5), base = y0 - (o.ring !== false ? 12 : 0);
  for (let j = 0; j < th; j++) { const w = Math.round(tw * (1 - j / th * 0.35) + (j < 8 ? (8 - j) * 0.8 : 0)), lean = Math.round(Math.sin(j / 30) * 2); for (let k = 0; k < w; k++) { const u = (k + 0.5) / w; img.px(x - (w >> 1) + k + lean, base - j, idx(BK, u < 0.2 ? 1 : u > 0.78 ? 4 : u > 0.55 ? 3 : 2 - ((k * 3 + j) % 13 === 0 && j % 3 ? 1 : 0))); } }
  const fy = base - th; brace(img, x - 2, fy + 6, x - 30, fy - 36, 5, 2, BK); brace(img, x + 2, fy + 8, x + 34, fy - 30, 5, 2, BK); brace(img, x, fy + 4, x + 6, fy - 46, 6, 2, BK); brace(img, x - 30, fy - 36, x - 46, fy - 52, 3, 2, BK); brace(img, x + 34, fy - 30, x + 52, fy - 40, 3, 2, BK);
  // the crown: leaf masses laid back to front, each lit on its upper right, its underside in shade, its edge broken into clumps
  const cr = h - th, blobs = [[-0.05, -0.5, 0.56, 0.4], [-0.5, -0.3, 0.36, 0.28], [0.5, -0.34, 0.38, 0.29], [0.26, -0.74, 0.34, 0.26], [-0.3, -0.7, 0.3, 0.24], [-0.1, -0.24, 0.4, 0.24], [0.62, -0.1, 0.26, 0.18], [-0.66, -0.08, 0.24, 0.17], [0.16, -0.46, 0.3, 0.2]];
  for (const [bx, by, rx, ry] of blobs) img.ellipse(x + bx * cr, fy + by * cr - 4, rx * cr, ry * cr, (xx, yy, u, v) => { const d = u * u + v * v, l = u * 0.4 - v * 0.6 + Math.sqrt(Math.max(0, 1 - d)) * 0.55, lump = vnoise(xx / 6, yy / 5, 9 + x); if (d > 0.72 && lump > 0.5) return 0; return idx(R, l > 0.78 + (lump - 0.5) * 0.3 ? 3 : l > 0.3 + (lump - 0.5) * 0.4 ? 2 : d > 0.6 && v > 0.5 ? 0 : 1); });
}
export function bush(img, x, y0, w, seed = 1) { for (let i = 0; i < Math.ceil(w / 9); i++) { const cx = x + 5 + i * 9 + Math.floor(h2(i, 0, seed) * 4), rr = 7 + Math.floor(h2(i, 1, seed) * 6); img.ellipse(cx, y0 - rr * 0.7, rr, rr * 0.8, (xx, yy, u, v) => idx(LF, u * 0.4 - v > 0.55 ? 3 : v < 0.1 ? 2 : 1)); } }
export function hay(img, x, y0, o = {}) { const hw0 = o.hw ?? 30, h = o.h ?? 34, R = F.ochre; for (let j = 0; j < h; j++) { const hw = Math.round(hw0 * Math.sqrt(1 - Math.pow(j / h, 2)) + 3); for (let k = -hw; k <= hw; k++) { const u = k / hw; img.px(x + k, y0 - 1 - j, idx(R, (((k + j * 3) % 9) + 9) % 9 < 2 && j % 3 ? 2 : u > 0.1 && j > h * 0.5 ? 4 : u < -0.5 ? 2 : 3)); } } for (const k of [-hw0 + 2, -8, 14, hw0 - 6]) { rect(img, x + k, y0 - 3, 6, 1, R[4]); rect(img, x + k + 2, y0 - 2, 7, 1, R[3]); } }
export function bale(img, x, y0, w = 34, h = 20) { const R = F.ochre; for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) img.px(x + k, y0 - h + j, idx(R, j === 0 ? 4 : j === h - 1 || k === 0 ? 1 : k === 10 || k === w - 11 ? 1 : (j % 4 === 3 && (k + j) % 9 < 6) ? 2 : k > w - 4 ? 4 : 3)); }

// ---------------------------------------------------------------- things of oak
export function bench(img, x, y0, o = {}) { const w = o.w ?? 46; for (const px of [x + 4, x + w - 8]) { post(img, px, y0 - 36, 4, 36, 2); } box(img, x, y0 - 20, w, 4, W, 3, { flat: 1 }); rect(img, x + 2, y0 - 16, w - 4, 2, W[1]); for (const yy of [y0 - 36, y0 - 29]) box(img, x + 2, yy, w - 4, 4, W, 3, { flat: 1 }); for (const px of [x + 5, x + w - 9]) rect(img, px + (px > x + 10 ? 3 : -3), y0 - 16, 3, 16, W[1]); }
export function stool(img, x, y0, h = 18) { box(img, x, y0 - h, 16, 3, W, 3, { flat: 1 }); for (const k of [1, 12]) rect(img, x + k, y0 - h + 3, 3, h - 3, W[k > 4 ? 2 : 1]); rect(img, x + 3, y0 - 7, 10, 2, W[1]); }
export function table(img, x, y0, w = 60, h = 30) { box(img, x, y0 - h, w, 4, W, 3, { flat: 1 }); rect(img, x + 3, y0 - h + 4, w - 6, 3, W[1]); for (const k of [4, w - 9]) post(img, x + k, y0 - h + 4, 5, h - 4, 2); beam(img, x + 9, y0 - 10, w - 18, 3, 1); }
export function ladder(img, x0, y0, x1, y1) { for (const d of [0, 9]) { line(img, x0 + d, y0, x1 + d, y1, W[2], 2, false); line(img, x0 + d + 1, y0, x1 + d + 1, y1, W[4], 1, false); } const n = Math.floor(Math.abs(y1 - y0) / 9); for (let i = 1; i < n; i++) { const t = i / n, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t); rect(img, x + 2, y, 8, 2, W[3]); rect(img, x + 2, y + 1, 8, 1, W[1]); } }
// a notice board under its own little roof; the papers on it
export function notice(img, x, y0) {
  for (const px of [x + 2, x + 48]) post(img, px, y0 - 84, 4, 84, 2); planks(img, x + 4, y0 - 76, 46, 38, W, 2, 46, true, x); rect(img, x + 4, y0 - 76, 46, 1, W[3]); rect(img, x + 4, y0 - 39, 46, 1, W[0]);
  for (let j = 0; j < 8; j++) { const hw = 6 + j * 3.4; for (let k = -Math.round(hw); k < hw; k++) img.px(x + 27 + k, y0 - 92 + j, idx(SL, j === 7 ? 1 : k > 0 ? 3 : 2)); }
  for (const [px, py, w, h, c, s] of [[4, 4, 13, 18, F.cream[3], 1], [19, 3, 15, 11, F.cream[4], 0], [20, 17, 10, 14, A.linen[3], 1], [33, 16, 10, 16, F.cream[3], 0], [36, 4, 8, 9, A.linen[4], 1]]) { rect(img, x + 4 + px, y0 - 76 + py, w, h, c); rect(img, x + 4 + px, y0 - 76 + py + h - 1, w, 1, F.cream[1]); for (let l = 3; l < h - 3; l += 3) rect(img, x + 6 + px, y0 - 76 + py + l, w - 4 - (l % 2 ? 3 : 0), 1, F.cream[1]); rect(img, x + 4 + px + (w >> 1), y0 - 76 + py, 2, 2, s ? A.crimson[3] : IR[4]); }
}
// step: the rise from one row of logs to the next (8); a pile he stands on is packed so its top is its collision line
export function woodpile(img, x, y0, w = 60, rows = 4, step = 8) { for (let r = 0; r < rows; r++) for (let i = 0; i < Math.floor((w - r * 5) / 9); i++) { const cx = x + 5 + r * 4 + i * 9 + (r & 1), cy = y0 - 5 - r * step; img.ellipse(cx, cy, 4.6, 4.6, (xx, yy, u, v) => { const d = Math.hypot(u, v); return d > 0.78 ? BK[u - v > 0.3 ? 3 : 1] : d < 0.25 ? W[2] : (i + r) % 3 === 0 && Math.abs(u) < 0.14 && v < 0 ? W[1] : W[d > 0.5 ? 3 : 4]; }); } }
// the town pump: an iron body on a stone foot, a long handle, a spout over a stone trough
export function pump(img, x, y0) {
  box(img, x - 4, y0 - 8, 18, 8, S, 4); for (let j = 0; j < 44; j++) for (let k = 0; k < 9; k++) img.px(x + k, y0 - 52 + j, IR[k < 2 ? 1 : k > 5 ? 3 : 2]); rect(img, x - 1, y0 - 54, 11, 3, IR[3]); rect(img, x - 1, y0 - 54, 11, 1, IR[5]); rect(img, x + 2, y0 - 60, 5, 6, IR[2]); rect(img, x - 1, y0 - 30, 11, 2, IR[3]);
  line(img, x + 4, y0 - 58, x - 20, y0 - 40, IR[2], 2); line(img, x + 4, y0 - 59, x - 20, y0 - 41, IR[4], 1); rect(img, x - 23, y0 - 41, 4, 4, IR[3]);
  rect(img, x + 9, y0 - 36, 9, 3, IR[2]); rect(img, x + 9, y0 - 36, 9, 1, IR[4]); rect(img, x + 15, y0 - 33, 3, 4, IR[2]);
  for (let j = 0; j < 16; j++) for (let k = 0; k < 40; k++) img.px(x + 12 + k, y0 - 16 + j, S[j === 0 ? 6 : j === 15 ? 1 : k === 0 ? 2 : k === 39 ? 5 : k % 20 === 19 ? 2 : j < 2 ? 4 : 3]); rect(img, x + 14, y0 - 16, 36, 2, E.water[2]); rect(img, x + 20, y0 - 16, 9, 1, E.water[3]);
}
export function trough(img, x, y0, w = 50) { for (const k of [4, w - 8]) rect(img, x + k, y0 - 8, 4, 8, W[1]); planks(img, x, y0 - 22, w, 14, W, 2, 50, false, x); rect(img, x, y0 - 22, w, 1, W[5]); rect(img, x, y0 - 9, w, 1, W[0]); rect(img, x + 2, y0 - 21, w - 4, 2, E.water[2]); rect(img, x + 8, y0 - 21, 12, 1, E.water[3]); for (const k of [0, w - 3]) { rect(img, x + k, y0 - 22, 3, 14, W[k ? 4 : 1]); } for (const k of [12, w - 14]) { rect(img, x + k, y0 - 22, 2, 14, IR[2]); } }
export function fence(img, x0, x1, y0, o = {}) { const h = o.h ?? 32; for (const yy of [y0 - h + 8, y0 - 12]) { rect(img, x0, yy, x1 - x0, 4, W[2]); rect(img, x0, yy, x1 - x0, 1, W[4]); rect(img, x0, yy + 3, x1 - x0, 1, W[1]); } for (let x = x0; x < x1; x += 22) { post(img, x, y0 - h, 5, h, 2); rect(img, x, y0 - h - 1, 5, 1, W[4]); rect(img, x + 1, y0 - h - 2, 3, 1, W[3]); } }
// a paling fence: pointed pales on two rails
export function paling(img, x0, x1, y0, h = 40) { for (const yy of [y0 - h + 10, y0 - 10]) { rect(img, x0, yy, x1 - x0, 3, W[1]); } for (let x = x0; x < x1 - 4; x += 7) { const hh = h - ((x - x0) % 21 === 14 ? 2 : 0); for (let j = 0; j < hh; j++) { const inset = j < 2 ? 2 - j : 0; for (let k = inset; k < 5 - inset; k++) img.px(x + k, y0 - hh + j, idx(W, k === 4 - inset ? 3 : k === inset && j > 2 ? 1 : 2)); } } }
// a low wall of coursed stone under a coping
export function lowWall(img, x0, x1, y0, h = 34, o = {}) { coursed(img, x0, y0 - h, x1 - x0, h, S, { bh: 7, bw: 14, base: o.base ?? 3, seed: x0, gy: y0, arris: 1 }); for (let x = x0 - 1; x < x1 + 1; x++) { img.px(x, y0 - h - 3, S[6]); img.px(x, y0 - h - 2, S[(x - x0) % 18 === 17 ? 3 : 5]); img.px(x, y0 - h - 1, S[(x - x0) % 18 === 17 ? 3 : 4]); img.px(x, y0 - h, S[1]); } }
export function milestone(img, x, y0, o = {}) { const h = o.h ?? 30, hw0 = 8; for (let j = 0; j < h; j++) { const hw = j < 8 ? Math.round(Math.sqrt(64 - (8 - j) * (8 - j))) : hw0; for (let k = -hw; k < hw; k++) img.px(x + k, y0 - h + j, S[k < -hw + 2 ? 2 : k >= hw - 2 ? 5 : j < 2 ? 5 : 4]); } for (const [k, j, w] of [[-4, 10, 8], [-4, 14, 5], [-4, 18, 8], [-1, 22, 2]]) rect(img, x + k, y0 - h + j, w, 2, S[1]); rect(img, x - hw0 - 1, y0 - 3, hw0 * 2 + 2, 3, S[3]); for (const k of [-7, 3]) rect(img, x + k, y0 - 5, 4, 2, GR[3]); }
export function mountingBlock(img, x, y0) { for (let i = 0; i < 3; i++) { const w = 36 - i * 12, yy = y0 - (i + 1) * 9; for (let j = 0; j < 9; j++) for (let k = 0; k < w; k++) img.px(x + k, yy + j, S[j === 0 ? 6 : j === 8 ? 2 : k === w - 1 ? 5 : k % 12 === 11 ? 2 : j === 1 ? 5 : 4]); } }
export function hitch(img, x, y0) { post(img, x, y0 - 36, 5, 36, 2); rect(img, x - 1, y0 - 38, 7, 2, W[4]); rect(img, x + 5, y0 - 30, 2, 2, IR[3]); for (const [k, j] of [[6, -28], [7, -27], [8, -26], [8, -25], [7, -24], [6, -23], [5, -24], [5, -27]]) img.px(x + k, y0 + j, IR[4]); }
export function signpost(img, x, y0, o = {}) { post(img, x - 2, y0 - 72, 4, 72, 2); rect(img, x - 3, y0 - 74, 6, 2, W[4]); for (const [dy, dir, w] of o.arms || [[-66, 1, 40], [-52, -1, 34]]) { const ax = dir > 0 ? x + 2 : x - 2 - w; for (let j = 0; j < 10; j++) for (let k = 0; k < w; k++) { const tip = dir > 0 ? w - 1 - k : k; if (tip < 5 && Math.abs(j - 4.5) > tip + 0.5) continue; img.px(ax + k, y0 + dy + j, W[j === 0 ? 5 : j === 9 ? 1 : (j === 3 || j === 6) && tip > 7 && tip < w - 5 && (k % 5) < 3 ? 1 : 3]); } } }
export function crow(img, x, y, flip = 0) { const g = ['..kk....', '.kKkk...', 'ykkkk...', '..kkkk..', '..kkkkk.', '..kkkkkk', '...kkkkk', '...k.k.k', '...k.k..']; const im = grid(g, { k: F.black[1], K: F.black[3], y: IR[4] }); img.blit(flip ? im.flipX() : im, x - 4, y - g.length); }
export function broom(img, x, y0) { line(img, x, y0 - 4, x + 10, y0 - 54, W[3], 2); for (let j = 0; j < 10; j++) for (let k = -4 - (j >> 2); k < 4; k++) img.px(x + k - 1, y0 - 10 + j, F.ochre[(k + j) % 3 === 0 ? 1 : 2]); rect(img, x - 4, y0 - 11, 8, 2, W[1]); }
// washing on a line strung high between two houses
export function washing(P, x0, x1, y, o = {}) {
  const img = o.img || P.back, f = sag(x0, y, x1, y, 5); for (let x = x0; x <= x1; x++) img.px(x, f(x), F.cream[1]);
  const cloth = [[A.linen, 14, 20, 0], [A.crimson, 12, 14, 1], [F.indigo, 16, 12, 0], [A.linen, 10, 22, 2], [F.olive, 14, 15, 1], [F.cream, 18, 12, 0]];
  let x = x0 + 8; cloth.forEach(([R, w, h, k], i) => { if (x + w > x1 - 6) return; const yy = f(x + (w >> 1)) + 1; for (let j = 0; j < h; j++) for (let c = 0; c < w; c++) { if (k === 1 && j > h - 5 && Math.abs(c - w / 2 + 0.5) < 2) continue; if (k === 2 && j > h * 0.6 && (c < 2 || c > w - 3)) continue; img.px(x + c, yy + j, idx(R, j === 0 ? 3 : c < 2 ? 1 : (c + (j >> 2) * 2) % 7 === 0 ? 1 : c > w - 4 ? 3 : 2)); } rect(img, x + 1, yy - 2, 2, 3, W[4]); rect(img, x + w - 3, yy - 2, 2, 3, W[4]); x += w + 5 + (i & 1) * 5; });
}

// ---------------------------------------------------------------- a market stall
// Two posts and a back frame, a counter at his waist under a dyed cloth, an awning well over his head (its valance ends
// 86 px up), the trade's sign board over it, the goods on the counter and hung on the back rail. x is its left post;
// it is 88 wide. o: { a, b (the awning's two dyes), goods(img, x, yCounter, w), back(img, x, yRail, w), icon }
export function stall(P, x, o) {
  const img = o.img || P.back, y0 = P.FLY, w = o.w ?? 88, A1 = o.a, A2 = o.b, ct = y0 - 30;
  for (const px of [x + 6, x + w - 10]) post(img, px, y0 - 118, 4, 118, 1);                // the back posts
  beam(img, x + 6, y0 - 80, w - 12, 3, 1); if (o.back) o.back(img, x + 10, y0 - 77, w - 20);
  for (const px of [x, x + w - 5]) post(img, px, y0 - 104, 5, 104, 2);                    // the front posts
  // the counter: boards on trestles, the cloth falling over its front in two dyes, a fringe of points
  planks(img, x + 2, ct + 3, w - 4, 27, W, 2, 9, true, x); beam(img, x - 3, ct, w + 6, 4, 3);
  for (let j = 0; j < 15; j++) for (let k = 0; k < w - 2; k++) { const st = Math.floor((k + 3) / 11) & 1, tip = j > 11 ? ((k + 3) % 11) : 5; if (j > 11 && Math.abs(tip - 5) > (14 - j) * 2) continue; img.px(x + 1 + k, ct + 4 + j, idx(st ? A2 : A1, j === 0 ? 1 : (k + 3) % 11 === 10 ? 1 : st ? 2 : 3)); }
  if (o.goods) o.goods(img, x + 2, ct, w - 4);
  // the awning: the slope seen from the front, then the valance with its scalloped edge
  for (let j = 0; j < 22; j++) { const grow = Math.round(j * 0.36); for (let k = -6 - grow; k < w + 6 + grow; k++) { const st = Math.floor((k + 64) / 11) & 1, R = st ? A2 : A1; img.px(x + k, y0 - 126 + j, idx(R, j < 2 ? 4 : j < 9 ? 3 : (k + 64) % 11 === 10 ? 1 : 2)); } }
  for (let j = 0; j < 14; j++) for (let k = -14; k < w + 14; k++) { const lk = (k + 64) % 11, st = Math.floor((k + 64) / 11) & 1, R = st ? A2 : A1; if (j > 8 && Math.abs(lk - 5) > (13 - j)) continue; img.px(x + k, y0 - 104 + j, idx(R, j === 0 ? 1 : j === 1 ? 4 : lk === 10 ? 1 : 3)); }
  rect(img, x - 14, y0 - 105, w + 28, 1, W[1]);
  // the sign over the ridge: the trade's device on a gilt-rimmed plaque between two finials, and under it the name
  // board, its capitals in gold leaf on a field of the awning's own dye
  if (o.icon) { const ic = ICON[o.icon], mx = Math.round(x + w / 2), bx = mx - 15, nm = o.name || '', nw = Math.max(44, capsW(nm) + 14), nx = mx - (nw >> 1), ny = y0 - 141;
    for (const px of [nx + 4, nx + nw - 6]) post(img, px, ny + 11, 2, 6, 2);
    box(img, bx, ny - 25, 30, 25, W, 2, { r: 1 }); rect(img, bx + 2, ny - 23, 26, 21, W[1]); rect(img, bx + 2, ny - 23, 26, 1, W[0]);
    rect(img, bx + 2, ny - 22, 1, 20, E.gold[2]); rect(img, bx + 27, ny - 22, 1, 20, E.gold[2]); rect(img, bx + 3, ny - 3, 24, 1, E.gold[2]); rect(img, bx + 3, ny - 22, 24, 1, E.gold[3]);
    img.blit(grid(ic.rows, ic.pal), mx - (ic.rows[0].length >> 1), ny - 12 - (ic.rows.length >> 1));
    if (nm) { box(img, nx, ny, nw, 11, W, 2, { r: 1 }); rect(img, nx + 2, ny + 2, nw - 4, 7, idx(A1, 1)); rect(img, nx + 2, ny + 2, nw - 4, 1, idx(A1, 0));
      for (const ex of [nx - 2, nx + nw]) { rect(img, ex, ny + 3, 2, 5, W[3]); rect(img, ex, ny + 3, 2, 1, W[5]); }
      for (const fx of [nx + 3, nx + nw - 5]) { rect(img, fx, ny + 5, 2, 2, E.gold[3]); }
      caps(img, mx - (capsW(nm) >> 1), ny + 3, nm, E.gold[4], idx(A1, 0)); } }
}
const SV = A.silver;
export const GOODS = {
  // swords stood in a rack, a helm-crested axe, daggers laid on the cloth
  blades(img, x, y, w) { rect(img, x + 46, y - 20, w - 50, 3, W[3]); rect(img, x + 46, y - 6, w - 50, 2, W[2]); for (let i = 0; i < 4; i++) { const px = x + 50 + i * 9; rect(img, px, y - 34, 2, 30, SV[3]); rect(img, px + 1, y - 34, 1, 30, SV[4]); img.px(px, y - 35, SV[4]); rect(img, px - 3, y - 6, 8, 2, E.gold[3]); rect(img, px, y - 4, 2, 4, W[4]); } for (let i = 0; i < 2; i++) { const dx = x + 4 + i * 4, dy = y - 3 - i * 4; rect(img, dx, dy, 14, 2, SV[3]); rect(img, dx, dy, 14, 1, SV[4]); rect(img, dx + 14, dy - 1, 2, 4, E.gold[3]); rect(img, dx + 16, dy, 5, 2, W[4]); } },
  bladesBack(img, x, y, w) { for (let i = 0; i < 5; i++) { const px = x + 5 + i * 14, L = 34 + (i % 2) * 6; rect(img, px, y + 6, 2, L, SV[2]); rect(img, px + 1, y + 6, 1, L, SV[4]); rect(img, px - 3, y + 4, 8, 2, E.gold[2]); rect(img, px, y, 2, 4, W[3]); img.px(px, y + 6 + L, SV[3]); } },
  // helms on blocks, a breastplate on a stand, a kite shield leaning
  armour(img, x, y, w) { for (let i = 0; i < 2; i++) { const cx = x + 52 + i * 18; rect(img, cx - 2, y - 6, 4, 6, W[2]); img.ellipse(cx, y - 12, 7, 7, (xx, yy, u, v) => (v > 0.45 ? 0 : u - v > 0.7 ? SV[4] : u < -0.5 ? SV[1] : SV[2])); rect(img, cx - 7, y - 10, 14, 2, SV[1]); rect(img, cx - 1, y - 9, 2, 5, SV[3]); rect(img, cx - 1, y - 21, 2, 3, i ? A.crimson[3] : F.indigo[4]); } for (let j = 0; j < 20; j++) { const hw = j < 4 ? 5 + j : j < 14 ? 9 : 9 - (j - 14); for (let k = -hw; k <= hw; k++) img.px(x + 14 + k, y - 20 + j, SV[k > 3 ? 3 : k < -5 ? 1 : (j === 9 ? 1 : 2)]); } rect(img, x + 13, y - 20, 2, 20, SV[4]); },
  armourBack(img, x, y, w) { for (let i = 0; i < 3; i++) { const cx = x + 12 + i * 22; rect(img, cx - 1, y, 2, 5, IR[3]); for (let j = 0; j < 30; j++) { const hw = j < 16 ? 9 : Math.round(9 * (1 - (j - 16) / 14)); for (let k = -hw; k <= hw; k++) img.px(cx + k, y + 5 + j, Math.abs(k) === hw || j === 0 ? E.gold[3] : k === 0 || j === 10 ? E.gold[4] : idx([F.indigo, A.crimson, F.teal][i], k > 0 ? 3 : 2)); } } },
  // crystals in clusters on velvet, a scrying ball on its stand
  crystals(img, x, y, w) { rect(img, x + 44, y - 3, w - 48, 3, F.indigo[1]); for (let i = 0; i < 6; i++) { const cx = x + 48 + i * 7, h = 8 + (i * 5) % 9; for (let j = 0; j < h; j++) { const hw = j < 3 ? j : 2; for (let k = -hw; k <= hw; k++) img.px(cx + k, y - 3 - h + j, k > 0 ? E.glassV[5] : k === 0 ? E.glassV[4] : E.glassV[2]); } } rect(img, x + 8, y - 5, 12, 5, E.gold[2]); rect(img, x + 8, y - 5, 12, 1, E.gold[4]); img.ellipse(x + 14, y - 13, 8, 8, (xx, yy, u, v) => (u - v > 0.8 ? E.glass[5] : u * u + v * v > 0.7 ? E.glass[2] : v > 0.2 ? E.glassV[3] : E.glass[3])); },
  crystalsBack(img, x, y, w) { for (let i = 0; i < 4; i++) { const cx = x + 8 + i * 18; rect(img, cx, y, 1, 8 + (i % 2) * 6, F.cream[2]); const yy = y + 8 + (i % 2) * 6; for (let j = 0; j < 12; j++) { const hw = j < 4 ? j : j > 8 ? 11 - j : 3; for (let k = -hw; k <= hw; k++) img.px(cx + k, yy + j, k > 0 ? E.glassV[5] : E.glassV[3]); } } for (let k = 0; k < w; k += 3) img.px(x + k, y + 1 + ((k / 3) % 2), E.gold[3]); },
  // bottles and jars, a mortar, a still
  potions(img, x, y, w) { const R = [A.crimson, E.glass, A.jade, F.ochre, A.plum]; for (let i = 0; i < 5; i++) { const cx = x + 48 + i * 8, Rr = R[i % 5], tall = i % 2; img.ellipse(cx, y - 5, 4, 5, (xx, yy, u, v) => (u - v > 0.7 ? Rr[4] : u < -0.5 ? Rr[1] : Rr[3])); rect(img, cx - 1, y - 13 - tall * 3, 2, 4 + tall * 3, E.glass[4]); rect(img, cx - 1, y - 15 - tall * 3, 2, 2, W[4]); } box(img, x + 6, y - 8, 14, 8, S, 4); rect(img, x + 8, y - 9, 10, 1, S[1]); line(img, x + 12, y - 9, x + 20, y - 18, W[4], 2); for (let j = 0; j < 10; j++) rect(img, x + 26 - (j >> 2), y - 10 + j, 8 + (j >> 1), 1, E.bronze[j < 2 ? 5 : 3]); rect(img, x + 28, y - 16, 3, 6, E.bronze[4]); },
  potionsBack(img, x, y, w) { for (let i = 0; i < 5; i++) { const cx = x + 6 + i * 14; rect(img, cx, y, 1, 5, F.cream[2]); for (let j = 0; j < 14; j++) { const hw = 3 - Math.abs(j - 7) * 0.25; for (let k = -Math.round(hw); k <= hw; k++) img.px(cx + k, y + 5 + j, idx(i % 2 ? GR : F.olive, (j + k + 8) % 3 === 0 ? 2 : 3)); } } },
  // cut stones on a velvet tray, a loupe, a little balance
  gems(img, x, y, w) { rect(img, x + 4, y - 4, 34, 4, F.indigo[1]); rect(img, x + 4, y - 4, 34, 1, F.indigo[3]); const R = [E.glass, A.crimson, A.jade, E.glassV, F.ochre]; for (let i = 0; i < 7; i++) { const R2 = R[i % 5], gx = x + 6 + i * 4 + (i > 3 ? 2 : 0); rect(img, gx, y - 7, 3, 3, R2[3]); rect(img, gx + 1, y - 7, 2, 1, R2[4] || R2[3]); img.px(gx, y - 5, R2[1]); } rect(img, x + 62, y - 20, 1, 20, E.gold[3]); rect(img, x + 52, y - 19, 21, 1, E.gold[4]); for (const k of [53, 71]) { rect(img, x + k, y - 18, 1, 8, E.gold[2]); rect(img, x + k - 4, y - 10, 9, 2, E.gold[3]); } rect(img, x + 58, y - 2, 9, 2, E.gold[2]); },
  gemsBack(img, x, y, w) { for (let i = 0; i < 3; i++) { const cx = x + 10 + i * 24; rect(img, cx - 8, y + 2, 16, 20, F.indigo[1]); rect(img, cx - 8, y + 2, 16, 1, F.indigo[3]); for (let k = 0; k < 9; k++) { const a = (k / 8) * Math.PI; img.px(cx + Math.round(Math.cos(a) * -6), y + 6 + Math.round(Math.sin(a) * 10), E.gold[4]); } rect(img, cx - 1, y + 15, 3, 3, [E.glass, A.crimson, A.jade][i][3]); } },
  // curios: a cased clock, rings on a cone, a goblet, a little chest
  curios(img, x, y, w) { rect(img, x + 46, y - 22, 14, 22, W[1]); rect(img, x + 48, y - 20, 10, 10, A.linen[4]); rect(img, x + 52, y - 18, 1, 4, F.black[1]); rect(img, x + 52, y - 15, 3, 1, F.black[1]); rect(img, x + 46, y - 23, 14, 1, W[4]); rect(img, x + 52, y - 8, 2, 6, E.gold[4]); for (let j = 0; j < 12; j++) rect(img, x + 68 - Math.round(j * 0.3), y - 12 + j, 2 + Math.round(j * 0.6), 1, j % 4 === 1 ? E.gold[4] : F.black[2]); rect(img, x + 6, y - 9, 16, 9, W[3]); rect(img, x + 6, y - 9, 16, 2, W[5]); rect(img, x + 13, y - 6, 2, 3, E.gold[4]); for (let j = 0; j < 12; j++) rect(img, x + 30 - (j < 5 ? 3 - (j >> 1) : j > 9 ? 2 : 0), y - 12 + j, (j < 5 ? 6 - (j >> 1) * 2 + 2 : j > 9 ? 6 : 2), 1, E.gold[j < 2 ? 5 : 3]); },
  curiosBack(img, x, y, w) { for (let i = 0; i < 4; i++) { const cx = x + 8 + i * 18; rect(img, cx, y, 1, 6, E.gold[2]); if (i % 2) { for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; img.px(cx + Math.round(Math.cos(a) * 5), y + 12 + Math.round(Math.sin(a) * 6), E.gold[4]); } rect(img, cx - 1, y + 17, 3, 3, E.glass[4]); } else { rect(img, cx - 5, y + 6, 11, 14, W[1]); rect(img, cx - 3, y + 8, 7, 10, SKY[4]); rect(img, cx - 3, y + 8, 3, 4, SKY[6]); } } },
  // the games table: cards fanned, dice, a cup, stacked coin, a wheel of fortune behind
  cards(img, x, y, w) { for (let i = 0; i < 4; i++) { rect(img, x + 46 + i * 7, y - 11 + (i % 2), 6, 9, A.linen[4]); rect(img, x + 47 + i * 7, y - 9 + (i % 2), 4, 5, i & 1 ? A.crimson[3] : F.black[2]); } for (let i = 0; i < 3; i++) { rect(img, x + 6 + i * 6, y - 3 - i * 2, 5, 3 + i * 2, E.gold[3]); rect(img, x + 6 + i * 6, y - 3 - i * 2, 5, 1, E.gold[5]); } rect(img, x + 26, y - 6, 6, 6, A.linen[4]); rect(img, x + 27, y - 5, 2, 2, F.black[1]); rect(img, x + 30, y - 2, 1, 1, F.black[1]); rect(img, x + 34, y - 5, 5, 5, A.linen[3]); rect(img, x + 36, y - 3, 1, 1, F.black[1]); for (let j = 0; j < 10; j++) rect(img, x + 76 - (j >> 2), y - 10 + j, 6 + (j >> 1), 1, H.leather[j < 2 ? 4 : 3]); },
  cardsBack(img, x, y, w) { const cx = x + (w >> 1), cy = y + 20; img.ellipse(cx, cy, 17, 17, (xx, yy, u, v) => { const d = Math.hypot(u, v), a = Math.atan2(v, u), s = Math.floor(((a / Math.PI) * 4 + 8)) % 2; return d > 0.88 ? E.gold[3] : d < 0.14 ? E.gold[5] : s ? A.crimson[2] : F.black[2]; }); rect(img, cx - 1, y, 2, 4, IR[3]); rect(img, cx - 1, cy - 19, 3, 4, E.gold[5]); },
};
