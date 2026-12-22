// The great capstan: the engine of the city's gate, and what the Bull was broken to turn. One oak axle from a stone bed to
// a bridge-beam high in the arch; low on it the capstan proper (the head with its bar-holes, the ribbed barrel, the pawl
// rim); over the galleries the drum, four men across, with the gate's chain wound on it. It is drawn as it is seen from
// the floor: every hoop above a man's eye arches up in the middle, every one below it sags, by one rule (bow).
// He has got loose of it: the bar he was yoked to is torn out of the head, its stump still in the hole.
import { Img, clamp, hash, F, E, HERO, ST, at, cut, lamplight, RW, RH, FLOOR } from './_arena_kit.mjs';
import { AX, LAMP } from './_arena_wall.mjs';
import { relief, VEE } from '../heraldry.mjs';

const EA = E.earth, WD = E.wood, HI = HERO.iron, I6 = E.iron;
export const AGED = [EA[0], EA[1], EA[2], EA[3], WD[2], HERO.hair[2], EA[5], WD[3], WD[4]];                // old oak: plum in the shade, warm where the light is, and never as bright as a plank he can stand on
export const YOKE = [WD[0], WD[1], WD[2], WD[2], WD[3], WD[3], WD[4], WD[4], WD[5]];                         // the bars he was yoked to: the very oak the Bull still carries on his neck (tools/art/bosses/barbican.mjs)
// the same oak where it stands low behind the fight: gone grey-brown with grease and thirty years of hands, so that the
// beast's red hide stands clear of it (step for step with AGED and YOKE)
const BK = E.bark, WORN = [BK[0], BK[1], BK[1], BK[2], BK[2], BK[3], BK[3], BK[3], BK[4]];
export const IRN = [I6[0], HI[0], I6[1], HI[1], I6[2], HI[2], I6[3], I6[4], I6[5]];                         // black iron in half steps
const EYE = 312, bow = (y, r) => (EYE - y) * 0.046 * (r / 92), arch = (u) => Math.sqrt(Math.max(0, 1 - u * u));
// the light round an upright cylinder, in half steps: it stands high in the east, so the west quarter goes out
const cyl = (u) => (u < -0.9 ? -2.6 : u < -0.7 ? -2 : u < -0.42 ? -1.2 : u < -0.1 ? -0.5 : u < 0.2 ? 0.2 : u < 0.42 ? 0.9 : u < 0.66 ? 1.5 : u < 0.82 ? 0.7 : u < 0.94 ? -0.3 : -1.2);

// a hoop or a belt of an upright cylinder of radius r about AX, from row y0 to y1 (measured at its sides): paint(u, phi, v, x, y) -> [ramp, step]
function belt(img, y0, y1, r, paint) { const n = y1 - y0; for (let x = Math.ceil(AX - r); x < AX + r; x++) { const u = (x + 0.5 - AX) / r, phi = Math.asin(clamp(u, -1, 1)), a = Math.round(y0 - bow(y0, r) * arch(u)), b = Math.round(y1 - bow(y1, r) * arch(u)); for (let y = a; y < b; y++) { const c = paint(u, phi, (y - a) / Math.max(1, b - a) * n, x, y); if (c) img.px(x, y, at(c[0], c[1])); } } }
// staves: the boards of a barrel, evenly laid round it and so crowding toward its sides
const staves = (w, R, b, sd, o = {}) => (u, phi, v, x, y) => { const s = phi / w + 40, k = Math.floor(s), f = s - k, cw = Math.cos(phi) * w * (o.r ?? 90); if (f * cw < 1) return [R, b + cyl(u) - 2.4]; const h = hash(k, sd, 1), g = hash(Math.floor(v / 7 + h * 9), k * 3 + Math.floor(f * 4), sd); return [R, b + cyl(u) + (h < 0.25 ? -0.8 : h > 0.8 ? 0.7 : 0) + (g < 0.16 ? -0.9 : 0) + (f * cw > cw - 1.2 && u < 0.5 ? 0.6 : 0) + (o.f ? o.f(u, v, k, x, y) : 0)]; };
const ironBelt = (b, h, o = {}) => (u, phi, v) => { const riv = o.riv && (() => { const s = phi / o.riv + 40.5, f = (s - Math.floor(s) - 0.5) * o.riv * (o.r ?? 90) * Math.cos(phi); return Math.abs(f) < 1.1 && Math.abs(v - h / 2) < 1.2 ? (v < h / 2 ? 2.4 : -1.6) : 0; })(); return [IRN, b + cyl(u) * 1.2 + (v < 1 ? 1.6 : v >= h - 1.2 ? -1.8 : 0) + (riv || 0)]; };

// the gate's chain. s: how far along it (px), d: how far off its middle line; a link lies flat, the next on edge. -> step or null
const PITCH = 11;
function link(s, d, k0 = 0) {
  const k = Math.floor(s / PITCH) + k0, f = (s / PITCH - Math.floor(s / PITCH)) * PITCH;
  if (k & 1) { if (Math.abs(d) > 1.9) return null; return d < -0.8 ? 6.4 : d < 0.9 ? 4.6 : 2; }                                     // on edge
  const e = Math.min(f + 1.5, PITCH - f + 0.5), lim = e < 1.6 ? 2.6 : e < 2.8 ? 3.6 : 4.4; if (Math.abs(d) > lim) return Math.abs(d) < 1.6 ? 3 : null;
  if (Math.abs(d) < 1.8 && f > 2.6 && f < PITCH - 2.6) return -9;                                                                 // its eye
  return d < -lim + 1.2 ? 7 : d < -1.6 ? 5.4 : d > lim - 1.2 ? 1.6 : 3.6;
}
// a length of it in the air from (x0, y0) to (x1, y1), sagging
export function haul(img, x0, y0, x1, y1, sag, o = {}) { let s = o.s ?? 0, px = x0, py = y0; const Y = (x) => { const t = (x - x0) / (x1 - x0); return y0 + (y1 - y0) * t + Math.sin(Math.PI * t) * sag; };
  for (let x = Math.round(x0); x < x1; x++) { const yc = Y(x + 0.5); s += Math.hypot(x - px, yc - py); px = x; py = yc; for (let d = -5; d <= 5; d++) { const y = Math.round(yc) + d, t = link(s, d + 0.01); if (t === null || t < 0) continue; img.px(x, y, at(IRN, t + (o.b ?? 0))); } } }
// a sheave: a grooved iron wheel on its pin, five arms, held off the wall by a forked bracket
export function sheave(img, cx, cy, r, o = {}) {
  for (let j = -r; j < r; j++) for (let i = -r; i < r; i++) { const x = i + 0.5, y = j + 0.5, h = Math.hypot(x, y); if (h >= r) continue; const lit = (x * 0.6 - y * 0.78) / (h || 1), a = (Math.atan2(y, x) / (Math.PI * 2) * 5 + 5.35) % 1; let t = null;
    if (h > r - 1.6) t = 4 + lit * 2.4; else if (h > r - 3.4) t = 1.4; else if (h > r - 6) t = 4 + lit * 2; else if (h < 4) t = h < 1.6 ? 1 : 4.6 + lit * 2.2; else if (Math.abs(a - 0.5) * h * 1.25 < 1.9) t = 4.2 + (a > 0.5 ? 1 : -0.6); else t = h > r - 7.4 ? 0.6 : null;
    if (t !== null) img.px(cx + i, cy + j, at(IRN, t)); else if (o.back) img.px(cx + i, cy + j, o.back); }
}

// a squared oak baulk from a to b, t px thick, one or both ends cut as given; torn: splinters at end b
export function baulk(img, a, b, t, base, o = {}) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, nx = -uy, ny = ux, up = ny < 0 ? 1 : -1, x0 = Math.floor(Math.min(a[0], b[0]) - t), x1 = Math.ceil(Math.max(a[0], b[0]) + t), y0 = Math.floor(Math.min(a[1], b[1]) - t), y1 = Math.ceil(Math.max(a[1], b[1]) + t), sd = o.seed ?? 1;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const dx = x + 0.5 - a[0], dy = y + 0.5 - a[1], s = dx * ux + dy * uy, d = (dx * nx + dy * ny) * up, tt = t + (o.taper ?? 0) * (s / L); if (Math.abs(d) > tt / 2) continue; const v = d / tt + 0.5;   // v: 0 its under side, 1 its upper
    const end = L - (o.torn ? hash(Math.floor((v * tt) / 1.6), sd, 3) * o.torn : 0), beg = o.tornA ? hash(Math.floor((v * tt) / 1.6), sd, 4) * o.tornA : 0; if (s < beg || s > end) continue;
    let q = base + (v > 0.78 ? 1.4 : v > 0.42 ? 0.3 : v > 0.16 ? -0.7 : -1.8); if (hash(Math.floor(s / 9), Math.floor(v * tt / 2), sd) < 0.2) q -= 0.8; if (o.torn && s > end - 3) q = base + 2.2; if (o.tornA && s < beg + 3) q = base + 2.4;
    let R = o.R || AGED; for (const [p, w] of o.bands || []) if (s >= p && s < p + w) { R = IRN; q = (v > 0.78 ? 7 : v > 0.42 ? 5 : v > 0.16 ? 3.4 : 1.4) + (o.ib ?? 0) - (s >= p + w - 1 ? 1.4 : 0); } if (o.fn) q = o.fn(s, v, q); img.px(x, y, at(R, q)); }
}

// the chain on its way to the gate: off the near face of the drum, where a rope leaves any barrel, over a sheave on the middle pier, over a second, and in at
// an iron throat in the gate's own pier. A piece of its own, hung from its two brackets.
export const HAUL = { drum: [873, 143], s1: [682, 152, 14], s2: [520, 120, 13], throat: [496, 108] };   // (it goes into the pier at the height it comes out in the gate's mouth)
const hanger = (img, x0, x1, y, s) => {                                                              // a forked iron arm out of a pier to a wheel's pin, a strut under it
  for (let x = Math.min(x0, x1); x < Math.max(x0, x1); x++) for (let j = 0; j < 4; j++) img.px(x, y - 2 + j, at(IRN, j === 0 ? 6 : j === 3 ? 1 : 4));
  const n = 20; for (let k = 0; k <= n; k++) { const x = Math.round(x0 + (x1 - x0) * 0.8 * k / n), yy = Math.round(y + 20 - 18 * k / n); img.px(x, yy, at(IRN, 5)); img.px(x, yy + 1, at(IRN, 3)); img.px(x, yy + 2, at(IRN, 1)); }
  for (let j = -9; j < 27; j++) for (let i = 0; i < 4; i++) img.px(x0 + (s > 0 ? i : -1 - i), y + j, at(IRN, j === -9 ? 6 : j === 26 ? 1 : i === (s > 0 ? 3 : 0) ? 5 : 3)); for (const j of [-6, 21]) { img.px(x0 + (s > 0 ? 1 : -3), y + j, at(IRN, 7)); img.px(x0 + (s > 0 ? 2 : -2), y + j, at(IRN, 7)); }
};
export function haulChain() {
  const img = new Img(RW, RH), { drum: D, s1: A, s2: B, throat: T } = HAUL;
  hanger(img, 656, A[0], A[1], 1); hanger(img, 496, B[0], B[1], 1);
  sheave(img, ...A); sheave(img, ...B);
  haul(img, A[0] + 3, A[1] - A[2] - 1, D[0], D[1], 7, { s: 4 }); haul(img, B[0] + 2, B[1] - B[2] - 1, A[0] + 4, A[1] - A[2] - 1, 11, { s: 0, b: -0.6 }); haul(img, T[0] - 6, T[1] - 1, B[0] + 3, B[1] - B[2] - 1, 0, { s: 3, b: -0.6 });
  for (let j = -9; j < 9; j++) for (let i = -10; i < 0; i++) { const e = i === -10 || j === -9, e2 = i === -1 || j === 8, m = i < -8 || i > -3 || j < -6 || j > 5; if (m) img.px(T[0] + i, T[1] + j, at(IRN, e ? 3 : e2 ? 2 : 4.4)); }   // the throat's iron lip, the chain gone in under it
  F.despeckle(img, {}); img.outline(I6[0]); return img;
}

export function capstan() {
  const img = new Img(RW, RH), cx = AX;
  // ---- the bridge-beam, its ends let into the arch; the bearing that holds the axle's head
  baulk(img, [764, 98], [980, 98], 21, 3.2, { seed: 5, bands: [[12, 7], [58, 6], [152, 6], [197, 7]], ib: -0.4 });
  // under each end a corbel of the arch's own granite, two stones deep
  for (const s of [-1, 1]) for (const [y0, y1, w] of [[109, 116, 27], [116, 123, 19]]) for (let y = y0; y < y1; y++) for (let i = 1; i < w; i++) { const x = s < 0 ? 764 + i : 979 - i, tip = i === w - 1; img.px(x, y, at(ST, y === y1 - 1 || i === 1 ? 0 : y === y0 ? (y0 === 109 ? 2 : 1) : tip ? (s < 0 ? 7 : 3) : y === y1 - 2 ? 3 : 5)); }
  // where each end goes into the ring: the pocket cut for it, dark over it and down its far side, the last hand of the oak in its shade
  for (const s of [-1, 1]) { const X = (i) => (s < 0 ? 764 + i : 979 - i); for (let y = 85; y < 111; y++) for (let i = -2; i < 0; i++) img.px(X(i), y, at(ST, 0)); for (let i = -2; i < 16; i++) { img.px(X(i), 86, at(ST, 0)); img.px(X(i), 87, at(ST, i < 12 ? 0 : 1)); }
    for (let y = 88; y < 109; y++) for (let i = 0; i < (s < 0 ? 3 : 5); i++) { const q = AGED.indexOf(img.get(X(i), y)); if (q > 0) img.px(X(i), y, at(AGED, q - 2)); } }
  for (const x of [828, 832, 922, 926]) { img.rect(x - 1, 94, 2, 2, at(IRN, 7)); img.rect(x - 1, 96, 2, 1, at(IRN, 1)); }
  for (let y = 86; y < 122; y++) { const hw = y < 90 ? 9 : y < 108 ? 14 : y < 112 ? 17 : 8; for (let i = -hw; i < hw; i++) { const u = (i + 0.5) / hw; img.px(cx + i, y, at(IRN, 4.4 + cyl(u) * 1.1 + (y === 86 || y === 90 || y === 108 ? 1.4 : 0) - (y === 89 || y === 107 || y === 111 ? 2 : 0))); } }
  // ---- the bar on the far side of the head, going away from him
  // (their far ends droop out of level: nothing here lies flat enough to be taken for a ledge)
  baulk(img, [cx - 26, 268], [cx - 68, 291], 7, 1.2, { seed: 10, taper: -2, bands: [[40, 5]], ib: -3 });
  // ---- the axle, eight-sided: a face in shade, a broad one, one that takes the light; hoops driven on it
  const axle = (y0, y1, h0, h1) => { for (let y = y0; y < y1; y++) { const hw = Math.round(h0 + (h1 - h0) * (y - y0) / (y1 - y0)); for (let i = -hw; i < hw; i++) { const u = (i + 0.5) / hw; let t = u < -0.46 ? 1.7 : u < 0.4 ? 3.3 : 5; const e = Math.abs(u + 0.46) * hw < 0.6 || Math.abs(u - 0.4) * hw < 0.6; if (e) t += u < 0 ? -0.9 : 1; if (i === hw - 1) t -= 1.6; if (hash(Math.floor((y + i * 3) / 13), Math.floor((i + 40) / 3), 21) < 0.17) t -= 0.9; if (y < y0 + 9) t -= 1.4 - (y - y0) * 0.1; img.px(cx + i, y, at(AGED, t)); } } };
  axle(190, 250, 14, 15);
  for (const [y, h] of [[211, 6], [238, 5]]) belt(img, y, y + h, 16.5, (u, phi, v) => [IRN, (u < -0.46 ? 2.4 : u < 0.4 ? 4.2 : 6) + (v < 1 ? 1.2 : v > h - 1.6 ? -1.6 : 0)]);
  // ---- the knees that carry the drum's floor off the axle
  for (const s of [-1, 1]) baulk(img, [cx + s * 14, 236], [cx + s * 64, 199], 9, s > 0 ? 3.8 : 2, { seed: 31 + s, bands: [[0, 5]], ib: s > 0 ? -0.6 : -2 });
  // ---- the drum. Its floor, seen from below: boards on eight arms
  { const r = 101, y1 = 197, b = bow(y1, r); for (let x = cx - r; x < cx + r; x++) { const u = (x + 0.5 - cx) / r, h = b * arch(u); for (let y = Math.round(y1 - h) - 2; y < y1 + h; y++) { const v = (y + 0.5 - y1) / b, rr = Math.hypot(u, v), th = Math.atan2(v, u), k = th / Math.PI * 4, arm = Math.abs(k - Math.round(k)) * rr * 34 < 3.4 * (0.35 + Math.abs(Math.sin(th))); img.px(x, y, rr > 0.93 ? at(IRN, 3 + (u > 0.3 ? 1 : 0)) : arm ? at(AGED, 3 + cyl(u) * 0.5) : at(AGED, ((x * 3 + y * 7) % 23 < 2 ? 0 : 1) + (v > 0.4 ? 0 : 0))); } } }
  belt(img, 128, 186, 90, staves(0.17, AGED, 3.8, 51, { f: (u, v) => (v < 3 ? -2 : v < 7 ? -1 : 0) + (v > 14 && v < 17 && hash(Math.floor(u * 30), 4, 5) < 0.6 ? 0.9 : 0) }));
  belt(img, 134, 139, 91, ironBelt(4.6, 5, { riv: 0.34, r: 91 }));
  // the chain on it: four turns and the start of a fifth, bedded in one another, each link seen as the drum turns it away
  { const R0 = 95; for (let w = 0; w < 5; w++) { const yc0 = 151 + w * 8.4; for (let x = cx - R0; x < cx + R0; x++) { const u = (x + 0.5 - cx) / R0, phi = Math.asin(clamp(u, -1, 1)); if (w === 0 && phi < 0) continue; const yc = yc0 - bow(yc0, R0) * arch(u) + phi * 1.3; for (let d = -5; d <= 5; d++) { const y = Math.round(yc) + d; if (y > 183 - bow(184, R0) * arch(u) + 1) continue; const t = link(phi * R0 + 600 + w * 4.5, d); if (t === null) { if (Math.abs(d) <= 4) { if (hash(x, y, 2) < 2) F.rampOf(img.get(x, y)) && img.px(x, y, at(AGED, 0.4)); } continue; } img.px(x, y, t < 0 ? at(AGED, 0.3) : at(IRN, t - 0.4 + cyl(u) * 1.05)); } } } }
  // the shade of the haul chain as it leaves, on the staves behind it
  for (let x = cx - 90; x < cx; x++) { const t = (x - 685) / 188, y0 = Math.round(137 + 6 * t + Math.sin(Math.PI * t) * 7) + 3; for (let y = y0; y < y0 + 5; y++) { const i = AGED.indexOf(img.get(x, y)); if (i > 0) img.px(x, y, at(AGED, i - 1.5)); } }
  // its rims: two plies of oak in an iron tyre
  belt(img, 119, 130, 101, (u, phi, v, x, y) => (v < 4 ? ironBelt(5, 4)(u, phi, v) : staves(0.29, AGED, 4.3, 61)(u, phi, v, x, y)));
  belt(img, 184, 197, 101, (u, phi, v, x, y) => (v >= 8 ? ironBelt(4.8, 5, { riv: 0.27, r: 101 })(u, phi, v - 8) : v < 1 ? [AGED, 5.4 + cyl(u)] : staves(0.29, AGED, 3.9, 63)(u, phi, v, x, y)));

  // ---- the capstan's head: a cap that sheds water, two iron bands, the bar-holes between them, his mark on its face
  for (let y = 246; y < 258; y++) { const hw = 16 + Math.round((y - 246) * 1.7); for (let i = -hw; i < hw; i++) { const u = (i + 0.5) / hw; img.px(cx + i, y, at(IRN, 3.4 + cyl(u) * 1.1 - (y === 257 ? 1.6 : 0) + (Math.abs((i + 60) % 17) < 1 ? -1.4 : 0))); } }
  belt(img, 258, 294, 39, staves(0.42, AGED, 4, 71, { r: 39 }));
  for (const [y, h] of [[258, 7], [286, 8]]) belt(img, y, y + h, 40.5, ironBelt(4.8, h, { riv: 0.42, r: 40 }));
  const hole = (phi, fill) => { const X = cx + Math.sin(phi) * 39.5, w = Math.max(3, 7 * Math.cos(phi)); for (let y = 266; y < 284; y++) for (let x = Math.round(X - w); x < Math.round(X + w); x++) { const ed = x === Math.round(X - w) || y === 266, ed2 = x === Math.round(X + w) - 1 || y === 283; img.px(x, y - 2, ed ? at(IRN, 2) : ed2 ? at(IRN, 6) : at(AGED, fill ?? 0)); } };
  hole(-0.78); hole(0.78);
  { const pw = 13; for (let y = 265; y < 285; y++) for (let i = -pw; i < pw; i++) img.px(cx + i, y - 1, at(IRN, y === 265 ? 6 : y === 284 ? 1 : i === pw - 1 ? 6 : i === -pw ? 2 : 3.6 + (i > 4 ? 0.6 : 0))); relief(img, cx, 266, 15, IRN, 4, { raised: true }); }
  // the torn bar: its stump jammed in the east hole, white wood where it went; the bar itself hangs from the west one by its strap
  baulk(img, [cx + 27, 270], [cx + 57, 287], 11, 3.2, { R: YOKE, seed: 41, torn: 13, bands: [[8, 5]], ib: -1 });
  baulk(img, [cx - 33, 281], [cx - 73, 360], 12, 3.8, { R: YOKE, seed: 43, tornA: 14, bands: [[66, 5], [82, 8]], ib: -0.6 });
  { const pts = [[cx - 27, 276], [cx - 32, 279], [cx - 35, 286]]; for (let i = 0; i + 1 < pts.length; i++) for (let k = 0; k <= 8; k++) { const x = Math.round(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k / 8), y = Math.round(pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k / 8); img.px(x, y, at(IRN, 6)); img.px(x, y + 1, at(IRN, 4)); img.px(x, y + 2, at(IRN, 2)); } }

  // ---- its barrel: waisted, eight ribs standing on it, the grease and rope-burn of the years between them
  for (let y = 292; y < 340; y++) { const q = (y - 292) / 48, hw = Math.round(31 - 6 * Math.sin(Math.min(1, q * 1.15) * Math.PI) + q * q * 9); for (let i = -hw; i < hw; i++) { const u = (i + 0.5) / hw, phi = Math.asin(clamp(u, -1, 1)), s = phi / 0.62 + 10.5, f = Math.abs(s - Math.round(s)), rib = f < 0.24; let t = rib ? 4 + cyl(u) + (s - Math.round(s) > 0.12 ? 1 : 0) : 1.4 + cyl(u) * 0.4; if (y < 298) t -= 1.6; if (rib && hash(Math.round(s), y >> 3, 81) < 0.2) t -= 0.9; if (y > 311 && y < 324 && rib) t += 0.6; img.px(cx + i, y, at(AGED, t)); } }
  // ---- the pawl rim: an iron wheel lying flat, its teeth all leaning one way: it turns, it does not turn back
  belt(img, 336, 341, 45, ironBelt(5, 5));
  belt(img, 341, 351, 47, (u, phi, v) => { const s = phi / 0.3 + 20, f = s - Math.floor(s); return v < f * 6.5 ? [IRN, 5.4 + cyl(u) + (v > f * 6.5 - 1.3 ? 1 : 0)] : [IRN, 1.2]; });
  belt(img, 351, 355, 47, ironBelt(3.8, 4));
  for (const s of [-1, 1]) baulk(img, [cx + s * 66, 356], [cx + s * 45, 345], 6, 3, { seed: 3, fn: (q, v, t) => t - (s < 0 ? 1 : 0), bands: [[0, 30]], ib: s < 0 ? -1.6 : -0.4 });
  // ---- the bed: two courses of the gate's own granite, its top worn round and in shade (nothing to stand on)
  for (let y = 355; y < FLOOR; y++) { const hw = y < 357 ? 66 : y < 361 ? 70 : 74; for (let i = -hw; i < hw; i++) { const u = (i + 0.5) / hw, k = Math.floor((i + 90 + (y > 360 ? 14 : 0)) / 31), jt = ((i + 90 + (y > 360 ? 14 : 0)) % 31) === 0; let t = 4 + (u > 0.55 ? 0.8 : u < -0.6 ? -1 : 0) + (hash(k, y > 360 ? 1 : 2, 91) < 0.35 ? -0.8 : 0); if (Math.abs(i) < 50 && y < 358) t = 1.4; if (jt || y === 361) t = 1.6; if (y === 362 && u > -0.4) t += 0.8; if (i === hw - 1) t = 6; if (y >= FLOOR - 2) t -= 1; img.px(cx + i, y, at(ST, t)); } }
  // what stands behind the fight stands back: under the galleries' line the oak and iron go down their ramps
  const down = new Map(); for (const R of [AGED, IRN, YOKE]) R.forEach((c, i) => { if (!down.has(c)) down.set(c, [R, i]); });
  for (let y = 240; y < 355; y++) for (let x = cx - 110; x < cx + 110; x++) { const q = down.get(img.get(x, y)); if (q && q[1] > 1) img.px(x, y, at(q[0], q[1] - (q[1] > 4 || y > 262 ? 1 : 0) - (q[1] > 6 ? 1 : 0))); }
  for (let y = 293; y < 337; y++) for (let x = cx - 48; x < cx + 48; x++) { const i = AGED.indexOf(img.get(x, y)); if (i > 4) img.px(x, y, at(AGED, i - 1)); }   // the barrel, a step under the beast's own hide
  for (let y = 250; y < 366; y++) for (let x = cx - 90; x < cx + 90; x++) { const c = img.get(x, y), i = AGED.indexOf(c), j = i < 0 ? YOKE.indexOf(c) : i; if (j >= 0 && c !== EA[0]) img.px(x, y, at(WORN, j)); }
  // iron on the stone: what thirty years of turning have ground off the rim, smeared round the bed and run down its face
  for (let i = -58; i < 58; i++) { const e = 1 - (Math.abs(i) / 58) ** 4, n = Math.round((2.4 + Math.pow(hash(i >> 2, 3, 7), 2) * 9 + (hash(i >> 1, 5, 7) < 0.3 ? 1 : 0)) * e); for (let j = 0; j < n; j++) if (ST.includes(img.get(cx + i, 355 + j))) img.px(cx + i, 355 + j, EA[j < 2 ? 4 : j < 5 ? 3 : 2]); }
  lamplight(img, LAMP.x, LAMP.y, [[14, 2, 1], [26, 1, 1]], { see: (x, y) => y > 340 && x > cx + 44 });
  // and up the side that looks at the lantern, the last pixel of each thing, a step
  for (let y = 292; y < 356; y++) for (let x = cx + 50; x > cx + 14; x--) if (img.get(x, y) >>> 24 && !(img.get(x + 1, y) >>> 24)) { for (let k = 0; k < 2; k++) { const i = WORN.indexOf(img.get(x - k, y)); if (i >= 0) img.px(x - k, y, E.earth[k ? 4 : 5]); } break; }
  F.despeckle(img, {});
  img.outline(EA[0], { only: (x, y) => y < FLOOR });
  return img;
}
