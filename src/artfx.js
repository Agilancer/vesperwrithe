// The painter the arts (src/techs.js) and the afflictions (src/afflict.js) share. Every picture of theirs is painted here once,
// pixel by pixel in one affliction's five tones (src/afframps.js), kept on a small canvas of its own and stamped from then on:
// an art costs a handful of drawImage a frame where it used to cost thousands of rectangles. Nothing is blended, turned or
// scaled; every age, angle and size is a picture of its own. The store is capped by pixels (LIMIT), the least used go first.
//
// What an affliction is MADE of (matter) shapes everything it does: fire licks, ice stands in crystals, lightning forks, light
// stands in rays, a curse hooks, blood and bile run together, wind streams, stone breaks, venom swells, the void eats, and a
// plain blade leaves clean steel.
import { AFF_RAMP, PLAIN_RAMP } from './afframps.js';
import { canvasOf, swept } from './assets.js';

const TAU = Math.PI * 2, INKH = '#140d1f';
const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v), lerp = (a, b, t) => a + (b - a) * t;
export const MATTER = { burn: 'fire', frost: 'ice', shock: 'bolt', radiance: 'light', curse: 'hook', bleed: 'blood', gust: 'wind', quake: 'rock', stone: 'rock', poison: 'gas', acid: 'ooze', void: 'dark' };
const matter = (aff) => MATTER[aff] || 'steel';
const num = new Map(), C = (h) => { let v = num.get(h); if (v === undefined) { v = (0xff000000 | (parseInt(h.slice(5, 7), 16) << 16) | (parseInt(h.slice(3, 5), 16) << 8) | parseInt(h.slice(1, 3), 16)) >>> 0; num.set(h, v); } return v; };
const TN = new Map(), tones = (aff) => { let t = TN.get(aff); if (!t) { t = (AFF_RAMP[aff] || PLAIN_RAMP).map(C); TN.set(aff, t); } return t; };
const INK = C(INKH);
const EARTH = ['#321c30', '#4a2a3c', '#683f48', '#8a5a55', '#b07e66', '#d6aa80'].map(C);   // the broken floor's own stone (ENV.hall)

// ---------------------------------------------------------------- chance that never changes: the same picture every time
const hash = (a, b = 0, c = 0) => { let h = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) + Math.imul(c | 0, 2147483647 ^ 0x5bd1e995)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const noise = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return lerp(lerp(hash(i, j, s), hash(i + 1, j, s), a), lerp(hash(i, j + 1, s), hash(i + 1, j + 1, s), a), b); };

// ---------------------------------------------------------------- a picture being painted
class Pic {
  constructor(w, h) { this.w = w; this.h = h; this.d = new Uint32Array(w * h); }
  px(x, y, c) { x |= 0; y |= 0; if (c !== undefined && x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; }
  get(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0; }
  rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(Math.round(x) + i, Math.round(y) + j, c); }
  fill(x0, y0, x1, y1, f) { for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(this.h - 1, Math.ceil(y1)); y++) for (let x = Math.max(0, Math.floor(x0)); x <= Math.min(this.w - 1, Math.ceil(x1)); x++) { const c = f(x + 0.5, y + 0.5); if (c) this.d[y * this.w + x] = c; } }
  poly(p, c) { let y0 = 1e9, y1 = -1e9; for (const q of p) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
    for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(this.h - 1, Math.ceil(y1)); y++) { const xs = []; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], v = y + 0.5; if ((a[1] <= v) === (b[1] <= v)) continue; xs.push(a[0] + ((v - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); } xs.sort((a, b) => a - b); for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.round(xs[i]); x < Math.round(xs[i + 1]); x++) this.px(x, y, c); } }
  blit(o) { for (let i = 0; i < this.d.length; i++) if (o.d[i]) this.d[i] = o.d[i]; }
}
// a thing laid on by itself, with its own dark edge
const inked = (im, f, c = INK) => { const o = new Pic(im.w, im.h); f(o); const s = o.d.slice(), w = o.w; for (let y = 0; y < o.h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (s[i]) continue; if ((x && s[i - 1]) || (x < w - 1 && s[i + 1]) || (y && s[i - w]) || (y < o.h - 1 && s[i + w])) o.d[i] = c; } im.blit(o); };
// clumps smaller than `min` are dropped; holes are eaten in clumps of three pixels and more
function tidy(im, min = 3) { const { w, h, d } = im, seen = new Uint8Array(w * h), st = [], all = []; for (let i = 0; i < d.length; i++) { if (seen[i] || !d[i]) continue; st.length = all.length = 0; st.push(i); seen[i] = 1; while (st.length) { const k = st.pop(), x = k % w, y = (k / w) | 0; all.push(k); for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const j = Y * w + X; if (!seen[j] && d[j]) { seen[j] = 1; st.push(j); } } } if (all.length < min) for (const k of all) d[k] = 0; } }
const eat = (im, amt, s = 1, sx = 4, sy = 3) => { if (amt <= 0) return; for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) if (noise(x / sx, y / sy, s) < amt) im.d[y * im.w + x] = 0; tidy(im, 4); };

// ---------------------------------------------------------------- shapes
const cat = (p) => (u) => { const n = p.length - 1, f = clamp(u) * n, i = Math.min(n - 1, Math.floor(f)), t = f - i, a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(n, i + 2)], q = (k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t); return [q(0), q(1)]; };
// a ribbon along a path: w(u) its half width, col(u, s) its colour u along and s across (-1..1, -1 the left of its way)
function strip(im, path, w, col, keep = null) {
  const P = typeof path === 'function' ? path : cat(path), W = typeof w === 'function' ? w : () => w; let l = 0, a = P(0); for (let i = 1; i <= 16; i++) { const b = P(i / 16); l += Math.hypot(b[0] - a[0], b[1] - a[1]); a = b; }
  const n = Math.max(3, Math.ceil(l * 1.8)); for (let i = 0; i <= n; i++) { const u = i / n; if (keep && !keep(u)) continue; const r = W(u); if (r < 0.2) continue; const [x, y] = P(u), p = P(Math.max(0, u - 0.01)), q = P(Math.min(1, u + 0.01)), k = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = (q[1] - p[1]) / k, ny = -(q[0] - p[0]) / k, m = Math.max(1, Math.ceil(r * 2.6)); for (let j = 0; j <= m; j++) { const s = (j / m) * 2 - 1, c = col(u, s); if (c) im.px(Math.floor(x - nx * s * r), Math.floor(y - ny * s * r), c); } }
}
const oval = (cx, cy, rx, ry, a0, span) => (u) => { const a = a0 + span * u; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; };
const lens = (u) => Math.sin(Math.PI * (0.03 + u * 0.94));
// heat: strokes laid over one another, the hottest winning, then cut into the five tones in hard bands
class Heat {
  constructor(w, h) { this.w = w; this.h = h; this.v = new Float32Array(w * h); }
  dab(x, y, r, k, p = 1.6) { for (let j = Math.max(0, Math.floor(y - r)); j <= Math.min(this.h - 1, Math.ceil(y + r)); j++) for (let i = Math.max(0, Math.floor(x - r)); i <= Math.min(this.w - 1, Math.ceil(x + r)); i++) { const d = Math.hypot(i + 0.5 - x, j + 0.5 - y) / r; if (d >= 1) continue; const v = k * (1 - Math.pow(d, p)), q = j * this.w + i; if (v > this.v[q]) this.v[q] = v; } }
  stroke(path, w, k) { const P = typeof path === 'function' ? path : cat(path); let l = 0, a = P(0); for (let i = 1; i <= 12; i++) { const b = P(i / 12); l += Math.hypot(b[0] - a[0], b[1] - a[1]); a = b; } const n = Math.max(3, Math.ceil(l * 1.3)); for (let i = 0; i <= n; i++) { const u = i / n, r = w(u); if (r > 0.3) this.dab(...P(u), r, k(u)); } return this; }
  // a lick of flame from (x, y) toward the angle a: its belly w, its length l, its point whipping with t
  lick(x, y, a, w, l, t, s, pk = 1) { const c = Math.cos(a), n = Math.sin(a), P = (u) => { const q = Math.sin((u * 1.15 - t) * TAU + s * 2.4) * w * 0.75 * u; return [x + c * l * u - n * q, y + n * l * u + c * q]; }; return this.stroke(P, (u) => w * (u < 0.24 ? 0.62 + 0.38 * (u / 0.24) : Math.pow(1 - (u - 0.24) / 0.76, 0.85)), (u) => pk * (1.12 - 0.62 * u)); }
  onto(im, T, cuts = [0.06, 0.26, 0.48, 0.74]) { for (let i = 0; i < this.v.length; i++) { const v = this.v[i]; if (v > cuts[0]) im.d[i] = v > cuts[3] ? T[3] : v > cuts[2] ? T[2] : v > cuts[1] ? T[1] : T[0]; } }
}
// a crystal (or a blade's point) from (ax, ay) to (bx, by): its face to the light, a ridge, its dark face; T dark to light
function crystal(im, ax, ay, bx, by, w, T, sh = 0.6, foot = 0.6) {
  const dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, nx = -uy, ny = ux, sd = nx * -0.6 + ny * -0.8 > 0 ? 1 : -1, m = w + 2;
  im.fill(Math.min(ax, bx) - m, Math.min(ay, by) - m, Math.max(ax, bx) + m, Math.max(ay, by) + m, (x, y) => { const px = x - ax, py = y - ay, u = (px * ux + py * uy) / l, v = (px * nx + py * ny) * sd; if (u < 0 || u > 1) return 0; const h = Math.max(0.5, w * (u < sh ? lerp(foot, 1, u / sh) : (1 - u) / (1 - sh))), s = v / h; if (Math.abs(s) > 1) return 0; return T[w < 1.6 ? (s > 0 ? 4 : 2) : s > 0.6 ? 4 : s > 0.06 ? 3 : s > -0.14 ? 4 : s > -0.66 ? 2 : 1]; });
}
// a stone about (x, y): lit on the faces that look up and left
function stone(im, x, y, r, seed, T, sy = 1, n = 6) {
  const p = Array.from({ length: n }, (_, i) => { const a = hash(seed, 1) * 2 + (i / n) * TAU, q = r * (0.78 + 0.4 * hash(i, seed, 11)); return [x + Math.cos(a) * q, y + Math.sin(a) * q * sy]; }), ax = x - r * 0.28, ay = y - r * 0.3 * sy;
  p.forEach((a, i) => { const b = p[(i + 1) % n], mx = (a[0] + b[0]) / 2 - x, my = (a[1] + b[1]) / 2 - y, l = Math.hypot(mx, my) || 1; im.poly([[ax, ay], a, b], T[clamp(Math.round(((mx * -0.6 + my * -0.8) / l + 1) * 0.5 * (T.length - 1)), 0, T.length - 1)]); });
}
// a slab stood on end: its lit left edge and top, its face, its shaded side
function slab(im, x, y, w, h, tilt, T, seed = 1) {
  const c = Math.cos(tilt), s = Math.sin(tilt), q = (u, v) => [x + u * c - v * s, y + u * s + v * c], j = (k) => (hash(k, seed, 5) - 0.5) * w * 0.3, k = T.length - 1;
  const A = q(-w / 2, 0), B = q(-w / 2 + j(1), -h * 0.86), D = q(w * 0.08 + j(2), -h), E = q(w / 2, -h * (0.7 + 0.16 * hash(seed, 6))), F = q(w / 2, 0), M = q(w * 0.12, -h * 0.7), N = q(w * 0.16, 0);
  im.poly([A, B, M, N], T[k - 2]); im.poly([B, D, E, M], T[k]); im.poly([M, E, F, N], T[1]); strip(im, [A, B, D], 0.6, () => T[k]); strip(im, [q(-w * 0.1, -h * 0.6), q(-w * 0.02, -h * 0.4), q(-w * 0.14, -h * 0.24)], 0.45, () => T[1]);
}
// a lit ball of smoke, steam or venom; die 0..1 eats it from its dark side until its lit edge alone is left
function puff(im, x, y, r, T, die = 0, seed = 1, sq = 0.88) {
  const hx = x + r * 0.42, hy = y + r * 0.5, hr = die * r * 1.62, n = T.length - 1;
  im.fill(x - r * 1.3, y - r * 1.3, x + r * 1.3, y + r * 1.3, (a, b) => { const dx = a - x, dy = (b - y) / sq, g = Math.atan2(dy, dx), R = r * (1 + 0.09 * Math.sin(g * 3 + seed * 1.7) + 0.08 * Math.sin(g * 5 + seed * 4.1)), d = Math.hypot(dx, dy) / R; if (d > 1 || (die && Math.hypot(a - hx, (b - hy) / sq) < hr * (0.86 + 0.28 * noise(a / 3.2, b / 3.2, seed)))) return 0; const l = (-dx * 0.52 - dy * 0.68) / R + Math.sqrt(1 - d * d) * 0.5; return T[l > 0.8 ? n : l > 0.46 ? n - 1 : l > 0 ? Math.max(0, n - 2) : Math.max(0, n - 3)]; });
}
// drops that run together under one skin: balls [x, y, r]; lit from the upper left, wet where they are fat
function liquid(im, balls, T) {
  const { w, h } = im, f = new Float32Array(w * h); for (const [bx, by, r] of balls) { const m = r * 3; for (let y = Math.max(0, Math.floor(by - m)); y <= Math.min(h - 1, Math.ceil(by + m)); y++) for (let x = Math.max(0, Math.floor(bx - m)); x <= Math.min(w - 1, Math.ceil(bx + m)); x++) { const d = ((x + 0.5 - bx) ** 2 + (y + 0.5 - by) ** 2) / (r * r); f[y * w + x] += 1 / Math.max(0.04, d * d); } }
  const A = (x, y) => (x >= 0 && y >= 0 && x < w && y < h && f[y * w + x] >= 1 ? 1 : 0);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (!A(x, y)) { if (A(x + 1, y) || A(x - 1, y) || A(x, y + 1) || A(x, y - 1)) im.px(x, y, T[0]); continue; } const u = !A(x, y - 1) || !A(x - 1, y), v = !A(x, y + 1) || !A(x + 1, y); im.px(x, y, T[u && !v ? 3 : v ? 1 : 2]); }
  for (const [bx, by, r, wet = 1] of balls) if (wet && r >= 2.2) im.rect(bx - r * 0.5, by - r * 0.5, r > 3.4 ? 2 : 1, r > 3.4 ? 2 : 1, T[4]);
}
const strand = (ax, ay, bx, by, ra, rb, n) => Array.from({ length: n }, (_, i) => { const u = (i + 0.5) / n; return [lerp(ax, bx, u), lerp(ay, by, u), lerp(ra, rb, u), 0]; });
const zig = (ax, ay, bx, by, n, amp, seed) => { const p = [[ax, ay]], l = Math.hypot(bx - ax, by - ay) || 1; for (let i = 1; i < n; i++) { const o = (0.3 + 0.7 * hash(i, seed, 5)) * (i & 1 ? 1 : -1) * amp, t = i / n; p.push([lerp(ax, bx, t) - ((by - ay) / l) * o, lerp(ay, by, t) + ((bx - ax) / l) * o]); } p.push([bx, by]); return p; };
// lightning along its corners: a deep edge, a pale flank, a white core, thinning to its point
function wire(im, p, w, w1, T) { const n = p.length - 1; for (const [g, c, o] of [[2, T[1], 0], [1, T[3], 0.6], [0, T[4], 0]]) for (let i = 0; i < n; i++) { const [x0, y0] = p[i], [x1, y1] = p[i + 1], m = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0))); for (let k = 0; k <= m; k++) { const r = lerp(w, w1, (i + k / m) / n); if (!g && r < 0.7) continue; const s = Math.max(1, Math.round(r + g)); im.rect(x0 + ((x1 - x0) * k) / m - (s - 1) / 2 + o, y0 + ((y1 - y0) * k) / m - (s - 1) / 2 + o, s, s, c); } } }
// a point of light with n hollow rays, long and short by turns; T its bands from the edge in
function star(im, x, y, r, r2, n, turn, T) { const M = Math.max(r, r2) + 1, seg = TAU / n; im.fill(x - M, y - M, x + M, y + M, (a, b) => { const dx = a - x, dy = b - y, d = Math.hypot(dx, dy); let q = (Math.atan2(dy, dx) - turn) / seg; q = ((q % n) + n) % n; const i = Math.round(q) % n, f = Math.abs(q - Math.round(q)) * seg, R = i & 1 ? r2 : r, v = 1 - (Math.pow((Math.cos(f) * d) / R, 0.55) + Math.pow((Math.sin(f) * d) / (R * 0.6), 0.55)); return v <= 0 ? 0 : T[clamp(Math.floor(v * T.length * 1.8), 0, T.length - 1)]; }); }

const mixed = (n) => Array.from({ length: n }, (_, j) => j).sort((a, b) => hash(a, 2) - hash(b, 2));   // 0..n-1 in an order that never changes, so a row overlaps by chance and not like shingles

// ---------------------------------------------------------------- how a front of each matter is torn behind
// q: how far along the front (px), k: its moment; -> how far back it reaches there (0..1.4)
const tooth = (x, p) => 1 - Math.abs(2 * (x / p - Math.floor(x / p)) - 1);
function tail(m, q, k) {
  if (m === 'ice' || m === 'light' || m === 'hook' || m === 'blood' || m === 'ooze' || m === 'gas' || m === 'rock') q += k * 2;
  const c = (p) => Math.floor(q / p);
  switch (m) {
    case 'fire': return 0.25 + 1.15 * Math.pow(tooth(q + Math.sin(k * 1.9) * 2, 7), 0.8) * (0.35 + 0.65 * hash(Math.floor((q + Math.sin(k * 1.9) * 2) / 7), k >> 1, 1));
    case 'ice': return 0.2 + 1.2 * tooth(q, 6) * (0.3 + 0.7 * hash(c(6), 0, 2));
    case 'bolt': return 0.12 + (hash(c(5), k, 3) > 0.5 ? 1.3 * Math.pow(tooth(q, 5), 1.4) : 0.06);
    case 'light': return 0.16 + (c(3) & 1 ? 0 : 1.2 * hash(c(3), 0, 4));
    case 'hook': { const f = q / 9 - Math.floor(q / 9); return 0.18 + 1.25 * f * f * (0.5 + 0.5 * hash(c(9), 0, 5)); }
    case 'blood': return 0.22 + 1.1 * Math.sqrt(tooth(q, 6)) * hash(c(6), 0, 6);
    case 'ooze': return 0.24 + 1.0 * Math.sqrt(tooth(q, 8)) * hash(c(8), 0, 7);
    case 'gas': return 0.3 + 0.8 * Math.sqrt(tooth(q, 10)) * (0.4 + 0.6 * hash(c(10), 0, 8));
    case 'wind': return 0.1 + 1.3 * Math.pow(hash(c(2), k >> 1, 9), 1.6);
    case 'rock': return 0.24 + 0.8 * hash(c(7), 0, 10);
    case 'dark': return 0.25 + 1.0 * noise(q / 5, k * 0.4, 11);
    default: return 0.12 + (hash(c(3), k >> 1, 12) > 0.6 ? 0.9 * hash(c(3), 1, 12) : 0);
  }
}
// the tone `e` px behind the lip of a front that reaches `L` px back there
const bandOf = (T, e, L, lip = 1.7) => (e < lip ? T[4] : e < L * 0.34 ? T[3] : e < L * 0.68 ? T[2] : T[1]);

// ---------------------------------------------------------------- the store
const KEPT = new Map(); let held = 0; const LIMIT = 2400000; swept(() => { KEPT.clear(); held = 0; });   // (docs/MEMORY.md)
function stamp(key, w, h, ox, oy, paint) {
  let s = KEPT.get(key); if (s) { KEPT.delete(key); KEPT.set(key, s); return s; }
  const im = new Pic(w, h); paint(im); let x0 = w, y0 = h, x1 = -1, y1 = -1; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (im.d[y * w + x]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < 0) s = { c: null, ox: 0, oy: 0, n: 0 };
  else { const W = x1 - x0 + 1, H = y1 - y0 + 1, c = canvasOf(W, H), g = c.getContext('2d'), o = g.createImageData(W, H), d = new Uint32Array(o.data.buffer); for (let y = 0; y < H; y++) d.set(im.d.subarray((y + y0) * w + x0, (y + y0) * w + x0 + W), y * W); g.putImageData(o, 0, 0); s = { c, ox: ox - x0, oy: oy - y0, n: W * H }; }
  KEPT.set(key, s); held += s.n + 64; while ((held > LIMIT || KEPT.size > 800) && KEPT.size > 1) { const [k, v] = KEPT.entries().next().value; KEPT.delete(k); held -= v.n + 64; } return s;
}
export const put = (ctx, s, x, y) => { if (s && s.c) ctx.drawImage(s.c, Math.round(x) - s.ox, Math.round(y) - s.oy); };
const mirror = (im) => { const { w, h, d } = im; for (let y = 0; y < h; y++) d.subarray(y * w, y * w + w).reverse(); };

// ================================================================ THE ARTS
// the flying crescent: a bowed blade of the stuff, h its half height; four moments
export function wave(aff, h, f, k) {
  return stamp(`wave|${aff}|${h}|${f}|${k & 3}`, 64, h * 2 + 10, f > 0 ? 44 : 19, h + 5, (im) => {
    const T = tones(aff), m = matter(aff), cx = 44, cy = h + 5, X = (v) => cx + 18 * (1 - v * v) - 4;
    for (let y = 0; y < im.h; y++) { const v = (y + 0.5 - cy) / h; if (Math.abs(v) > 1) continue; const b = 1 - v * v, x1 = X(v), L = 2 + b * 6 + tail(m, y + h, k & 3) * b * 6; for (let e = 0; e < L; e++) im.px(x1 - e, y, bandOf(T, e, L, 1 + b * 1.6)); }
    for (let j = 0; j < 3; j++) { const v = (j - 1) * 0.5, l = 6 + 4 * hash(j, k, 3), x = X(v) - 17 - 3 * j - k; strip(im, [[x, cy + v * h], [x - l, cy + v * h * 1.06]], (u) => 0.9 * lens(u) + 0.2, () => T[2]); }   // what it leaves on the air
    if (f < 0) mirror(im);
  });
}
// one cut of a flurry: r its half length, tilt in eighths, k its age (0 the flash of it, 1 and 2 the blow, then the wound closing)
export function cut(aff, r, tilt, f, k) {
  r = Math.round(r); const S = r * 2 + 28;
  return stamp(`cut|${aff}|${r}|${tilt}|${f}|${k}`, S, S, S / 2, S / 2, (im) => {
    const T = tones(aff), m = matter(aff), c = S / 2, a = tilt / 8, ca = Math.cos(a), sa = Math.sin(a), at = (u, o) => { const s = (u * 2 - 1) * r, b = (1 - (u * 2 - 1) ** 2) * (r * 0.42) - r * 0.16 + o; return [c + b * ca - s * sa, c + b * sa + s * ca]; };
    if (!k) { strip(im, (u) => at(u, 2), (u) => 1.5 * lens(u) + 0.3, () => T[4]); star(im, ...at(0.5, 2), 11, 5, 8, a, [T[2], T[3], T[4]]); }
    else { const w = [0, r * 0.24 + 1.4, r * 0.17 + 1, r * 0.1 + 0.8, 1.3, 0.9][k], tk = [0, 1, 0.8, 0.5, 0, 0][k];
      if (tk) for (let j = 0; j < r * 2; j += 0.5) { const u = j / (r * 2), L = tail(m, j, k) * r * 0.62 * tk * lens(u); for (let e = 0; e < L; e += 0.5) { const p = at(u, 1 - w - e); im.px(p[0], p[1], e < L * 0.4 ? T[2] : T[1]); } }
      strip(im, (u) => at(u, 2 - k * 0.4), (u) => w * Math.pow(lens(u), 0.9), (u, s) => (k > 3 ? T[5 - k] || T[1] : s > 0.34 ? T[4 - (k > 2)] : s > -0.1 ? T[3] : s > -0.6 ? T[2] : T[1]), k > 3 ? (u) => hash(Math.floor(u * 9), k, 4) > 0.36 : null);
      if (k < 3) strip(im, (u) => at(u, 3 + w * 0.7), (u) => 0.8 * lens(u) + 0.2, () => T[4]); }
    if (f < 0) mirror(im); tidy(im);
  });
}
// a pillar out of the floor. k: 0, 1 it breaks out, 2 its height, 3 to 5 it stands, 6 to 8 it goes; h its height
export function pillar(aff, k, h = 66, wd = 1) {
  const W = 56, H = h + 30, cx = 28, by = h + 22;
  return stamp(`pillar|${aff}|${k}|${h}|${wd}`, W, H, cx, by, (im) => {
    const T = tones(aff), m = matter(aff), g = [0.45, 0.95, 1.12, 1, 0.97, 1.02, 0.86, 0.6, 0.34][k], tall = h * g, t = k / 3, dying = k > 5 ? (k - 5) / 3 : 0, ph = k * 0.29;
    if (k < 3) star(im, cx, by - 2, [17, 20, 15][k], [10, 13, 9][k], 12, 0, [T[2], T[3], T[4]]);
    if (m === 'fire') { const hf = new Heat(W, H), w = 8.5 * (1 - dying * 0.55); hf.stroke([[cx, by], [cx + Math.sin(ph * 6) * 1.5, by - tall * 0.4], [cx - Math.sin(ph * 6 + 1) * 2, by - tall * 0.92]], (u) => w * (1.1 - 0.75 * u * u), (u) => 1.25 - 0.45 * u - dying * 0.4); for (let j = 0; j < 7; j++) hf.lick(cx + (j - 3) * 2.4, by - Math.abs(j % 3) * tall * 0.24, -Math.PI / 2 + (j - 3) * 0.09, 4.2 * (1 - dying * 0.4), tall * (0.45 + 0.3 * hash(j, k, 1)), ph + j * 0.3, j, 1 - dying * 0.3); for (let j = 0; j < 4; j++) hf.lick(cx + (j - 1.5) * 6.4, by, -Math.PI / 2 + (j - 1.5) * 0.3, 3, 14 - dying * 8, ph + j * 0.2, j + 9); hf.onto(im, T.slice(1)); }
    else if (m === 'ice' || m === 'steel') { const L = m === 'ice' ? [[0, 1, 6, 0.02], [-5, 0.66, 4.6, -0.13], [6, 0.72, 4.8, 0.12], [-9, 0.38, 3.6, -0.28], [10, 0.42, 3.4, 0.28]] : [[-6, 0.72, 3.4, -0.1], [7, 0.8, 3.4, 0.1], [0, 1.04, 4.4, 0]]; for (const [x, q, w, a] of [...L].reverse()) inked(im, (o) => crystal(o, cx + x, by + 3, cx + x + Math.sin(a) * tall * q, by - Math.cos(a) * tall * q, w, T, m === 'ice' ? 0.55 : 0.8, m === 'ice' ? 0.7 : 0.9), m === 'ice' ? T[0] : INK); }
    else if (m === 'bolt') { for (let j = 0; j < 3; j++) wire(im, zig(cx + (j - 1) * 3, by, cx + (j - 1) * 7 + (hash(j, k, 2) - 0.5) * 12, by - tall * (j === 1 ? 1 : 0.72), 6, 5.5, j * 7 + k), j === 1 ? 3 - dying * 2 : 1.4, 0.8, T); for (let j = 0; j < 4; j++) wire(im, zig(cx, by - tall * (0.15 + j * 0.2), cx + (j & 1 ? 1 : -1) * (11 + 6 * hash(j, k, 3)), by - tall * (0.24 + j * 0.2), 3, 2.6, j + k * 5), 1, 0.6, T); }
    else if (m === 'light') { const w = [4, 8, 10, 9, 8.6, 9.2, 6, 3.4, 1.6][k] * wd; for (let y = by - tall; y <= by; y++) { const v = (by - y) / tall, q = w * (1 - 0.35 * v) * (v > 0.9 ? 0.75 : 1); for (let x = -Math.ceil(q); x <= q; x++) { const s = Math.abs(x + 0.5) / q; if (s > 1 || (v > 0.72 && hash(Math.floor((x + 40) / 2), k >> 1, 4) < (v - 0.72) * 3.4)) continue; im.px(cx + x, y, s > 0.82 ? T[2] : s > 0.5 ? T[3] : T[4]); } } for (let j = 0; j < 7; j++) { const x = cx + (j - 3) * 5 * (0.4 + 0.6 * wd), l = (17 - Math.abs(j - 3) * 3) * (1 - dying); strip(im, [[x, by], [x + (j - 3) * 1.6, by - l]], (u) => 1.8 * (1 - u) + 0.3, (u, s) => (s < 0 ? T[4] : T[3])); } }
    else if (m === 'hook') { for (const [x, q, dir, w] of [[-6, 0.62, -1, 2.8], [6, 0.7, 1, 2.8], [2, 0.84, -1, 3.4], [-2, 1, 1, 4.2]]) { const l = tall * q, P = cat([[cx + x, by + 2], [cx + x - dir * 6, by - l * 0.3], [cx + x + dir * 5, by - l * 0.68], [cx + x + dir * 1, by - l * 0.96], [cx + x + dir * 9, by - l]]); inked(im, (o) => { strip(o, P, (u) => w * (1 - u * 0.82) + 0.3, (u, s) => (s < -0.3 ? T[4] : s < 0.2 ? T[3] : s < 0.7 ? T[2] : T[1])); for (let j = 1; j < 5; j++) { const p = P(j / 5.4), sd = j & 1 ? 1 : -1; strip(o, [p, [p[0] + sd * 4, p[1] - 2], [p[0] + sd * 5.4, p[1] - 5]], (u) => 1.3 * (1 - u) + 0.3, () => (sd < 0 ? T[4] : T[2])); } }, T[0]); } }
    else if (m === 'blood' || m === 'ooze' || m === 'gas') { const b = strand(cx, by, cx + Math.sin(k) * 2, by - tall * 0.8, 5.4, 2.6, 13); for (let j = 0; j < 5; j++) { const a = -Math.PI / 2 + (j - 2) * 0.5, l = 9 + 6 * hash(j, k, 5); b.push(...strand(cx, by - tall * 0.74, cx + Math.cos(a) * l, by - tall * 0.8 + Math.sin(a) * l * 0.8, 2, 1.1, 4), [cx + Math.cos(a) * (l + 3), by - tall * 0.8 + Math.sin(a) * l + (k > 2 ? k * 1.5 : 0), 1.8]); } for (let j = 0; j < 6; j++) b.push([cx + (j - 2.5) * 5, by - 1, 3.4 - Math.abs(j - 2.5) * 0.4]); liquid(im, b, T); strip(im, [[cx - 3, by - 5], [cx - 1.6 + Math.sin(k) * 1.2, by - tall * 0.74]], (u) => 1.1 - 0.5 * u, () => T[4], (u) => ((u * 3.2 + k * 0.3) % 1) < 0.62); if (m !== 'blood') for (let j = 0; j < 6; j++) { const x = cx + (hash(j, 3) - 0.5) * 24, y = by - ((hash(j, 4) + k * 0.16) % 1) * tall, r = m === 'gas' ? 3 + (j % 3) : 2 + (j & 1); im.fill(x - r - 1, y - r - 1, x + r + 1, y + r + 1, (a, c) => { const d = Math.hypot(a - x, c - y); return d > r ? 0 : d > r - 1.1 ? (a + c < x + y ? T[4] : T[3]) : T[1]; }); im.rect(x - r * 0.4, y - r * 0.5, 1, 1, T[4]); } }
    else if (m === 'wind') funnel(im, cx, by, tall, 4, 12, k / 6, T, 9);
    else if (m === 'dark') { const hf = new Heat(W, H); hf.stroke([[cx, by], [cx + 2, by - tall * 0.5], [cx - 1, by - tall]], (u) => 9 * (1 - 0.8 * u), () => 1.2); for (let j = 0; j < 6; j++) hf.lick(cx + (j - 2.5) * 3.2, by - (j % 3) * 8, -Math.PI / 2 + (j - 2.5) * 0.1, 4, tall * (0.4 + 0.3 * hash(j, k, 6)), ph + j * 0.3, j); hf.onto(im, [T[4], T[2], T[1], T[0]], [0.06, 0.2, 0.4, 0.62]); }   // a flame turned inside out: its edge is what is lit
    else { const Z = aff === 'stone' ? T : EARTH; for (const [x, q, w, a] of [[-9, 0.36, 8, -0.26], [10, 0.42, 8, 0.24], [-4, 0.7, 10, -0.08], [6, 0.62, 10, 0.1], [0, 1, 12, 0.02]]) inked(im, (o) => slab(o, cx + x, by + 3, w, tall * q, a, Z, x + 20)); if (k < 6) for (let j = 0; j < 5; j++) strip(im, [[cx - 14 + j * 7, by + 1], [cx - 12 + j * 7, by - 5 - 6 * hash(j, k, 7)]], (u) => 1.4 * (1 - u) + 0.2, () => (j & 1 ? T[4] : T[3])); }
    if (dying) eat(im, [0, 0.26, 0.4, 0.52][k - 5], 5, m === 'light' ? 2 : 4, m === 'light' ? 9 : 4);
    for (let y = by + 3; y < H; y++) for (let x = 0; x < W; x++) im.d[y * W + x] = 0;
  });
}
// a whirlwind of the stuff: far turns dark, near turns lit along their upper lip
function funnel(im, cx, by, h, r0, r1, t, T, n) {
  const at = (v) => [cx + Math.sin(v * 4 + t * TAU) * 2.4 * v, lerp(r0, r1, Math.pow(v, 1.15)) * 0.86];
  for (let y = 0; y < h; y++) { const [x, r] = at(y / h), l = r * (0.86 + 0.3 * hash((y + Math.round(t * 24)) >> 2, 21)), q = r * (0.86 + 0.3 * hash((y + Math.round(t * 24)) >> 2, 22)); for (let i = -l; i < q; i++) im.px(x + i, by - y, i < -r * 0.3 ? T[2] : T[1]); }
  n = Math.max(5, Math.round(n * 0.7)); for (const near of [0, 1]) for (let k = 0; k < n; k++) { const v = (k + 0.3 + 0.5 * hash(k, 8)) / n, r = lerp(r0, r1, Math.pow(v, 1.15)) * (0.9 + 0.24 * hash(k, 5)), y = by - v * h, x = cx + Math.sin(v * 4 + t * TAU) * 2.4 * v, a0 = ((hash(k, 3) + t * (1 + (k % 2))) % 1) * Math.PI, s = near ? a0 * 0.5 : Math.PI + a0 * 0.5, l = 1.5 + 1.2 * hash(k, 6); strip(im, (u) => { const a = clamp(s + l * u, near ? 0 : Math.PI, near ? Math.PI : TAU); return [x + Math.cos(a) * r, y + Math.sin(a) * r * 0.26 - u * 2.4]; }, (u) => (0.8 + v * 1.8) * (0.7 + 0.6 * hash(k, 9)) * Math.pow(lens(u), 0.7), (u, q) => (near ? (q > 0.2 ? (u < 0.62 ? T[4] : T[3]) : T[3]) : v > 0.8 ? T[1] : 0)); }
}
export function vortex(aff, k) {
  return stamp(`vortex|${aff}|${k}`, 64, 72, 32, 66, (im) => { const T = tones(aff), t = k / 6, m = matter(aff); funnel(im, 32, 65, 52, 4, 20, t, T, 10); for (let j = 0; j < 5; j++) { const a = j * 2.4 + t * TAU * 2, v = (j * 0.23 + t * 0.4) % 1, x = 32 + Math.cos(a) * (8 + v * 18), y = 64 - v * 50 + Math.sin(a) * 4; if (Math.sin(a) < 0) continue; if (m === 'ice') inked(im, (o) => crystal(o, x - 3, y + 2, x + 3, y - 2, 1.8, T), T[0]); else if (m === 'rock') inked(im, (o) => stone(o, x, y, 2.8, j, EARTH)); else if (m === 'fire') { const h = new Heat(64, 72); h.lick(x, y, a, 2.2, 8, t, j); h.onto(im, T.slice(1)); } else strip(im, [[x - 4, y + 1], [x + 3, y - 1]], (u) => 1.1 * lens(u) + 0.3, () => T[4]); } for (let j = 0; j < 5; j++) puff(im, 32 + (j - 2) * 7, 64 - ((t + j * 0.31) % 1) * 4, 3.4, T.slice(0, 4), ((t + j * 0.31) % 1) * 0.7, j); im.rect(0, 67, 64, 5, 0); });
}
// the floor thrown up at the head of a quake that runs toward d; three moments a third of a slab apart, so the stones stay put
export function upheaval(aff, d, k, grow, small) {
  const W = 84, H = 52, cx = 50, by = 42;
  return stamp(`heave|${aff}|${d}|${k}|${grow}|${small ? 1 : 0}`, W, H, d > 0 ? cx : W - 1 - cx, by, (im) => {
    const T = tones(aff), g = [0.4, 0.8, 1][grow] * (small ? 0.58 : 1), Z = aff === 'stone' ? T : EARTH, up = (x) => Math.exp(-Math.pow((x - 1) / (x > 1 ? 9 : 16), 2)), L = [];
    im.poly([[cx - 26, by + 1], [cx - 12, by - 10 * g], [cx, by - 19 * g], [cx + 10, by - 9 * g], [cx + 16, by + 1]], T[2]); im.poly([[cx - 14, by + 1], [cx - 5, by - 11 * g], [cx + 1, by - 14 * g], [cx + 9, by + 1]], T[3]);
    for (let j = -4; j <= 2; j++) { const x = j * 14 - k * 4.67 + 7; if (x > 16 || x < -44) continue; L.push([x, ((j % 5) + 5) % 5]); } L.sort((a, b) => up(a[0]) - up(b[0]));
    if (!small) { const hf = new Heat(W, H); for (let j = 0; j < 4; j++) hf.lick(cx - 10 + j * 7, by - 6, -1.6 + (j - 2) * 0.2, 2.4, 22 * g + 5 * hash(j, k), k * 0.3 + j * 0.2, j); hf.onto(im, T.slice(1)); }
    for (const [x, s] of L) { const v = up(x), h = (5 + 27 * v) * g + s * 0.8; inked(im, (o) => slab(o, cx + x, by + 2, 13 - s * 0.5, h, clamp((x - 2) / 20, -0.6, 0.6) + (s - 2) * 0.05, Z, s + 3)); }
    for (let j = 0; j < 4; j++) { const x = cx - 18 + j * 11 + 4 * hash(j, k, 3), y = by - (20 + 14 * hash(j, k, 4)) * g; inked(im, (o) => stone(o, x, y, 2.4 + (j & 1), j + k, Z)); }
    for (let y = by + 2; y < H; y++) for (let x = 0; x < W; x++) im.d[y * W + x] = 0; if (d < 0) mirror(im);
  });
}
// the crack it leaves: a tile of floor 48 px wide, lit from below (hot) or cold
export const crack = (aff, hot) => stamp(`crack|${aff}|${hot ? 1 : 0}`, 48, 9, 0, 3, (im) => { const T = tones(aff); let y = 4; for (let x = 0; x < 48; x++) { if (x % 5 === 2) y = clamp(y + (hash(x, 2) > 0.5 ? 1 : -1), 3, 6); if (x > 43) y = clamp(4, y - 1, y + 1); im.rect(x, y - 1, 1, 3, INK); if (hot) im.rect(x, y, 1, 1, hash(x >> 2, 4) > 0.4 ? T[3] : T[2]); if (x % 13 === 5) strip(im, [[x, y], [x + 4, y - 3 + ((x >> 3) & 1) * 6]], 0.6, () => (hot ? T[2] : INK)); } });
// a thing thrown, pointed along one of 32 ways; two moments
export function dart(aff, way, k) {
  return stamp(`dart|${aff}|${way}|${k}`, 56, 56, 28, 28, (im) => {
    const T = tones(aff), m = matter(aff), a = (way / 32) * TAU, c = Math.cos(a), s = Math.sin(a), P = (u, v = 0) => [28 + c * u - s * v, 28 + s * u + c * v];
    if (m !== 'bolt' && m !== 'fire') for (const [v, l, w] of [[0, 14 - k * 2, 1.3], [-2.4, 8 + k * 3, 0.7], [2.4, 10 - k * 2, 0.7]]) strip(im, [P(-2, v), P(-2 - l, v * 1.3)], (u) => w * (1 - u) + 0.3, (u) => (u < 0.4 ? T[2] : T[1]));
    if (m === 'fire') { const h = new Heat(56, 56); h.lick(...P(3), a + Math.PI, 4.6, 24, k * 0.5, 1); h.lick(...P(0, -1), a + Math.PI - 0.24, 3, 16, k * 0.5 + 0.3, 2); h.dab(...P(3), 5.4, 1.3); h.onto(im, T.slice(1)); }
    else if (m === 'bolt') { wire(im, zig(...P(10), ...P(-14), 5, 3.4, k * 5 + 3), 2.4, 0.8, T); star(im, ...P(7), 8, 4, 8, k * 0.4, [T[2], T[3], T[4]]); }
    else if (m === 'blood' || m === 'ooze' || m === 'gas') liquid(im, [[...P(4), 4], ...strand(...P(1), ...P(-11), 2.8, 1, 7), [...P(-14, k ? 2 : -2), 1.4]], T);
    else if (m === 'rock') inked(im, (o) => stone(o, ...P(3), 5, 3 + k, aff === 'stone' ? T : EARTH));
    else if (m === 'light') { star(im, ...P(4), 12, 5, 4, a, [T[2], T[3], T[4]]); strip(im, [P(-8), P(12)], (u) => 1.6 * lens(u), () => T[4]); }
    else if (m === 'wind') strip(im, (u) => { const b = -1.25 + u * 2.5; return P(-3 + Math.cos(b) * 9, Math.sin(b) * 9); }, (u) => 2.4 * lens(u), (u, q) => (q < -0.1 ? T[4] : q < 0.4 ? T[3] : T[2]));
    else if (m === 'dark') { strip(im, [P(-7), P(3), P(12)], (u) => 3.9 * Math.pow(lens(u), 0.8), (u, q) => (Math.abs(q) > 0.58 ? T[4] : INK)); }
    else if (m === 'hook') inked(im, (o) => { crystal(o, ...P(-8), ...P(12), 3.4, T, 0.42, 0.4); for (const v of [-1, 1]) strip(o, [P(-1, v * 2), P(-6, v * 5), P(-9, v * 4.4)], (u) => 1.5 * (1 - u) + 0.3, () => (v < 0 ? T[4] : T[2])); }, T[0]);
    else inked(im, (o) => crystal(o, ...P(-8), ...P(12), 3.3, T, 0.5, 0.5), m === 'ice' ? T[0] : INK);
  });
}
// a ring of the stuff going out: r its reach (its front stands at r), sq how flat, th and tl how thick and how torn, die 0..1
export function front(aff, r, sq, th, tl, die, k, solid = 0) {
  r = Math.round(r); const W = r * 2 + 14, H = Math.ceil(r * sq) * 2 + 14, cx = W / 2, cy = H / 2;
  return stamp(`front|${aff}|${r}|${sq}|${Math.round(th)}|${Math.round(tl)}|${Math.round(die * 10)}|${k}|${solid}`, W, H, cx, cy, (im) => {
    const T = tones(aff), m = matter(aff), out = { fire: 5, ice: 6, bolt: 6, light: 5, hook: 5, wind: 1, rock: 3 }[m] || 2, per = Math.max(6, Math.round((r * TAU) / 34)) * 34;
    im.fill(0, 0, W, H, (x, y) => { const dx = x - cx, dy = (y - cy) / sq, d = Math.hypot(dx, dy); if (d > r + out * 1.4 + 1 || (!solid && d < r - th - tl * 2 - 2)) return 0; const q = ((Math.atan2(dy, dx) + Math.PI) / TAU) * per, big = 0.45 + 0.95 * noise(Math.abs(q - per / 2) / 11, k * 0.35, 5), tt = tail(m, q * 0.62 + (noise(Math.abs(q - per / 2) / 19, 2, 6) - 0.5) * 9, k) * big, e = r + (tt - 0.5) * out - d; if (e < 0) return 0; const L = th + tt * tl; if (e > L) return solid && d < r ? T[solid] : 0; if (die && noise(q / 8, d / 6, 7) < die) return 0; return bandOf(T, e, L, Math.max(1.2, th * 0.34)); });
    tidy(im, 4);
  });
}
// a blade of the rain: k -1..-3 falling, 0 and up the ticks since it stood in the floor
export function blade(aff, k) {
  const st = k < 0 ? k : k < 2 ? 0 : k < 6 ? 1 : k < 8 ? 2 : 3;
  return stamp(`blade|${aff}|${st}`, 52, 96, 26, 78, (im) => {
    const T = tones(aff), P = PLAIN_RAMP.map(C), cx = 26, tip = 78 + (st < 0 ? 0 : 5), gy = tip - 27;
    if (st < 0) for (const [x, l, w] of [[0, 34, 2.6], [-3, 20 - st * 4, 1], [3, 26 + st * 3, 1]]) strip(im, [[cx + x, gy - 2], [cx + x, gy - 2 - l]], (u) => w * (1 - u) + 0.2, (u) => T[u < 0.3 ? 3 : u < 0.65 ? 2 : 1]);
    if (st === 0) { star(im, cx, 77, 25, 16, 12, 0, [T[2], T[3], T[4]]); for (const [x, l] of [[-13, 16], [-7, 27], [7, 24], [13, 14]]) strip(im, [[cx + x * 0.7, 77], [cx + x * 1.25, 77 - l]], (u) => 1.9 * (1 - u) + 0.2, (u, s) => (s < 0 ? T[4] : T[3])); }
    inked(im, (o) => { for (let y = 0; y < 26; y++) { const w = y > 22 ? 25.4 - y : 3; for (let x = -Math.ceil(w); x < w; x++) o.px(cx + x, gy + 1 + y, x < -w + 1.2 ? T[4] : x < -0.4 ? P[3] : x < 0.8 ? P[2] : x < w - 1.2 ? P[1] : T[3]); }   // the affliction burns along both its edges
      o.rect(cx - 6, gy - 2, 12, 2, P[2]); o.rect(cx - 6, gy - 2, 12, 1, P[3]); o.rect(cx - 7, gy - 1, 2, 2, T[3]); o.rect(cx + 5, gy - 1, 2, 2, T[2]); o.rect(cx - 1, gy - 9, 2, 7, C('#4a2a3c')); o.px(cx - 1, gy - 8, C('#8a5a55')); o.px(cx - 1, gy - 5, C('#8a5a55')); o.rect(cx - 2, gy - 12, 4, 3, P[2]); o.rect(cx - 2, gy - 12, 2, 2, T[4]); });
    if (st >= 0) { for (let y = 78; y < 96; y++) for (let x = 0; x < 52; x++) im.d[y * 52 + x] = 0; if (st < 2) for (let j = 0; j < 4; j++) inked(im, (o) => stone(o, cx + [-9, -5, 6, 10][j], 77 - (st ? 0 : 3 + (j & 1) * 4), 2.3, j, EARTH)); if (st > 1) eat(im, st === 2 ? 0.3 : 0.52, 3, 3, 5); for (let y = 78; y < 96; y++) for (let x = 0; x < 52; x++) im.d[y * 52 + x] = 0; }
  });
}
// the drill: a cone of turning edges before his point, 38 long, its base as wide as its blow
export function drill(aff, f, k) {
  return stamp(`drill|${aff}|${f}|${k}`, 72, 44, f > 0 ? 18 : 53, 22, (im) => {
    const T = tones(aff), m = matter(aff), x0 = 18, cy = 22, L = 40, R = (u) => 14 * Math.pow(1 - u, 0.8) + 0.6;
    for (let x = 0; x < L; x++) { const r = R(x / L); for (let y = -r; y < r; y++) im.px(x0 + x, cy + y, y < -r * 0.35 ? T[2] : y < r * 0.45 ? T[1] : T[0]); }
    for (let j = -2; j < 6; j++) { const u0 = (j + k / 6) / 5; strip(im, (v) => { const u = clamp(u0 + v * 0.34); return [x0 + u * L, cy + (v * 2 - 1) * R(u)]; }, (v) => 2.7 * Math.pow(lens(v), 0.5) * (1.1 - (u0 + v * 0.34) * 0.75), (v, s) => (v > 0.72 ? T[2] : s > 0.25 ? T[4] : s > -0.4 ? T[3] : T[2]), (v) => u0 + v * 0.34 > 0 && u0 + v * 0.34 < 1); }
    for (let j = 0; j < 26; j++) { const l = tail(m, j, k) * 15 * (1 - Math.abs(j - 13) / 17); for (let e = 0; e < l; e++) im.px(x0 + 1 - e, cy - 13 + j, e < l * 0.4 ? T[2] : T[1]); }
    crystal(im, x0 + L - 14, cy, x0 + L + 5, cy, 3, T, 0.2, 0.8); if (k & 1) star(im, x0 + L + 1, cy, 9, 4, 8, k, [T[3], T[4], T[4]]); if (f < 0) mirror(im); tidy(im);
  });
}
// a soul: a small skull in its own light, the rest of it streaming away behind (one of sixteen ways); three moments
export function soul(aff, way, k) {
  return stamp(`soul|${aff}|${way}|${k}`, 56, 56, 28, 28, (im) => {
    const T = tones(aff), a = (way / 16) * TAU, dk = aff === 'void', h = new Heat(56, 56); for (const [o, l, w] of [[0, 23, 4.6], [-0.34, 16, 3.2], [0.34, 17, 3.2]]) h.lick(28 + Math.cos(a) * 2, 28 + Math.sin(a) * 2, a + o, w, l, k / 3, o * 7 + 2, 0.86); h.dab(28, 28, 7.4, 0.62); h.onto(im, dk ? [T[1], T[2], T[2], T[3]] : [T[1], T[1], T[2], T[3]]);
    const G = ['.44443.', '4444433', '4004003', '4004003', '4440433', '.44333.', '.40403.', '..333..']; G.forEach((r, y) => { for (let x = 0; x < 7; x++) if (r[x] !== '.') im.px(24 + x + 1, 24 + y, r[x] === '0' ? INK : T[+r[x]]); });
  });
}
// the spear a mustered dead man carries, its point forward of upright; its rag of light streams back
export const spear = (aff, f, k) => stamp(`spear|${aff}|${f}|${k}`, 40, 72, f > 0 ? 16 : 23, 60, (im) => { const T = tones(aff); strip(im, [[14, 56], [24, 12]], 0.8, () => T[2]); strip(im, [[14, 55], [23.6, 13]], 0.4, () => T[3]); crystal(im, 23, 15, 27, 0, 2.4, T, 0.3, 0.5); strip(im, [[22, 18], [15, 17 + k], [8, 21 - k * 2], [2, 19 + k * 2]], (u) => 2.6 * (1 - u * 0.7), (u, s) => (s < 0 ? T[3] : T[2]), (u) => u < 0.86 || k); if (f < 0) mirror(im); });
// one stroke across the whole room. st: 0 the line of it, 1 the blow, 2 it opens, 3 it tears, 4 and 5 what falls of it
export function iai(aff, f, st) {
  const W = 316, H = 48;
  return stamp(`iai|${aff}|${f}|${st}`, W, H, f > 0 ? 8 : W - 9, 24, (im) => {
    const T = tones(aff), m = matter(aff), cy = 24, x0 = 8, L = 300, body = (u) => Math.pow(Math.sin(Math.PI * Math.pow(0.01 + u * 0.98, 0.8)), 0.6);
    if (!st) { strip(im, [[x0, cy], [x0 + L, cy]], (u) => 1 + 1.4 * u, (u, s) => (Math.abs(s) < 0.5 ? T[4] : T[3])); }
    else if (st < 4) { const w = [0, 6.4, 5, 2.6][st], tl = [0, 11, 14, 11][st];
      for (let x = -8; x < L; x++) for (const sd of [-1, 1]) for (let e = 0; e < 21; e++) {   // its edges are torn back the way it came: a tooth's root lies ahead of its point
        const X = x + e * 3.2, u = clamp(X / L, 0, 1), b = body(u) * (X >= 0 && X <= L ? 1 : 0), v = tail(m, X * 0.27 + (sd > 0 ? 40 : 3), st), far = (w + v * tl * (0.35 + 0.95 * noise(X / 26, sd * 9, st))) * b; if (e >= far) continue;
        im.px(x0 + x, cy + sd * (e + (st > 1 ? 1 + st * b : 0)) - (sd < 0 ? 0 : 1), e < w * b * 0.5 ? T[4] : e < w * b ? T[3] : e < far * 0.75 ? T[2] : T[1]); }
      if (st === 1) star(im, x0 + L * 0.9, cy, 24, 10, 8, 0, [T[3], T[4], T[4]]); if (st > 1) eat(im, st === 2 ? 0.2 : 0.42, 4, 14, 2.4); }
    else for (let j = 0; j < 26; j++) { const x = x0 + 8 + j * 11 + 5 * hash(j, 1), y = cy + (hash(j, 2) - 0.5) * (st === 4 ? 20 : 34) + (st - 4) * 3, l = (st === 4 ? 9 : 5) * (0.6 + 0.6 * hash(j, 3)); if (st === 5 && j & 1) continue; strip(im, [[x - l, y + 1], [x + l, y - 1]], (u) => (st === 4 ? 1.6 : 1) * lens(u) + 0.2, (u, s) => (s < 0 ? T[st === 4 ? 4 : 3] : T[2])); }
    if (f < 0) mirror(im); tidy(im);
  });
}
// the great turn: his blade right round him at three heights, the far side of it left open where he stands; eight moments
export function whirl(aff, k) {
  return stamp(`whirl|${aff}|${k}`, 144, 84, 72, 74, (im) => {
    const T = tones(aff), m = matter(aff), a0 = (k / 8) * TAU; for (const near of [0, 1]) for (const [y, rx, ry, w, o] of [[-13, 47, 9, 5, 2.4], [-46, 48, 8, 5, 4.6], [-29, 59, 13, 9.5, 0]]) {
      const P = (u) => { const a = a0 + o - u * 4.3; return [72 + Math.cos(a) * rx, 74 + y + Math.sin(a) * ry]; }, side = (u) => (Math.sin(a0 + o - u * 4.3) > 0) === !!near;
      if (near) strip(im, (u) => { const p = P(u); return [p[0], p[1] - 2]; }, (u) => w * (1 - u) * (0.5 + tail(m, u * 160, k)) * 0.9, (u, s) => (s < 0 ? T[2] : T[1]), (u) => side(u) && u > 0.04);
      strip(im, P, (u) => (near ? w : w * 0.55) * Math.pow(1 - u, 0.8) * Math.min(1, u * 14 + 0.3), (u, s) => (near ? (s > 0.36 ? T[4] : s > -0.1 ? T[3] : s > -0.6 ? T[2] : T[1]) : s > 0 ? T[2] : T[1]), (u) => side(u) && (near || Math.abs(P(u)[0] - 72) > 13));
      if (o === 0 && Math.sin(a0) > -0.2 === !!near) star(im, ...P(0.015), 11, 5, 8, k, [T[3], T[4], T[4]]);
    }
    for (let j = 0; j < 3; j++) strip(im, oval(72, 73, 54 + j * 4, 6, a0 * 0.6 + j * 2.1, 1.3), (u) => 1.6 * lens(u) + 0.2, (u, s) => (s < 0 ? T[2] : T[1])); tidy(im);
  });
}
// what a thrown weapon draws in the air as it turns over: two thin moons; four moments
export const spin = (aff, r, f, k) => { r = Math.max(8, Math.round(r / 4) * 4); const S = r * 2 + 12; return stamp(`spin|${aff}|${r}|${f}|${k}`, S, S, S / 2, S / 2, (im) => { const T = tones(aff), c = S / 2; for (const o of [0, Math.PI]) strip(im, oval(c, c, r, r, o + (k / 4) * Math.PI, 2.3), (u) => r * 0.17 * Math.pow(u, 0.8) * (u > 0.94 ? 0.4 : 1) + 0.3, (u, s) => (s < -0.2 ? (u > 0.5 ? T[4] : T[3]) : s < 0.4 ? T[2] : T[1])); if (f < 0) mirror(im); }); };
// a flash of two lights crossed
export const flash = (a, b, r, k) => stamp(`flash|${a}|${b}|${r}|${k}`, r * 2 + 8, r * 2 + 8, r + 4, r + 4, (im) => { const A = tones(a), B = tones(b); star(im, r + 4, r + 4, r * [0.7, 1, 0.84, 0.6][k], r * [0.34, 0.5, 0.4, 0.2][k], 8, 0.4, [B[2], B[3], B[4]]); star(im, r + 4, r + 4, r * [0.8, 0.9, 0.66, 0.4][k], r * 0.22, 8, 0, [A[3], A[4], A[4]]); });

// ================================================================ THE AFFLICTIONS
export const cloudPuff = (aff, r, die, seed) => stamp(`puff|${aff}|${r}|${die}|${seed}`, r * 3, r * 3, r * 1.5, r * 1.5, (im) => { const T = tones(aff); puff(im, r * 1.5, r * 1.5, r, [T[1], T[2], T[3], T[4]], die / 5, seed); tidy(im, 6); });
// a cloud that hangs: balls of it swelling and sinking in their places, one body with one light on it, wisps curling off its head. Twelve moments, and round again
export const cloud = (aff, w, h, g, k) => stamp(`cloud|${aff}|${w}|${h}|${g}|${k}`, w + 30, h + 26, w / 2 + 15, h + 18, (im) => {
  const T = tones(aff), cx = w / 2 + 15, by = h + 18, n = Math.round(w / 6), q = 0.5 + g * 0.125, L = Array.from({ length: n + 5 }, (_, j) => { const low = j < n, s = low ? ((j + 0.5) / n) * 2 - 1 : ((j - n + 0.5) / 5) * 1.3 - 0.65, u = (k / 12 + hash(j, 3)) % 1, r = (low ? 9.5 : 8) * (0.7 + 0.5 * hash(j, 4)) * (1 - 0.35 * Math.abs(s)) * (0.62 + 0.38 * Math.sin(u * Math.PI)) * q; return [cx + s * (w / 2 - 5) * (0.5 + 0.5 * q) + Math.sin(u * TAU) * 2.4, by - r * 0.66 - (low ? hash(j, 5) * h * 0.24 : h * (0.34 + 0.26 * hash(j, 6))) * q - u * 5, r, j]; }).sort((a, b) => a[1] - b[1]);
  for (let j = 0; j < 4; j++) { const u = (k / 12 + j * 0.27) % 1, x = cx + (j - 1.4) * w * 0.2, y = by - h * (0.5 + 0.36 * u) * q; strip(im, [[x, y + 9], [x + 3, y + 4], [x - 1, y], [x + 4 + 3 * u, y - 5], [x + 8, y - 3]], (v) => 2.2 * lens(v) * (1 - u * 0.7), (v, s) => (s < 0 ? T[3] : T[2])); }
  for (const [x, y, r, j] of L) { const lit = (x - cx) / w + (y - (by - h * 0.55)) / h; puff(im, x, y, r, lit < -0.05 ? [T[1], T[2], T[3], T[4]] : lit < 0.4 ? [T[1], T[1], T[2], T[3]] : [T[0], T[1], T[1], T[2]], 0, j, 0.84); }
  for (let y = by + 2; y < im.h; y++) for (let x = 0; x < im.w; x++) im.d[y * im.w + x] = 0; if (g < 3) eat(im, g === 1 ? 0.5 : 0.3, 5, 7, 5);
});
// a tongue of the stuff, one of three sizes, leaning (-1, 0, 1); four moments
export const lick = (aff, size, lean, k) => { const h = [9, 14, 21][size]; return stamp(`lick|${aff}|${size}|${lean}|${k}`, h * 2 + 8, h + 12, h + 4, h + 8, (im) => { const hf = new Heat(im.w, im.h), x = h + 4, y = h + 6; hf.lick(x, y, -Math.PI / 2 + lean * 0.62, h * 0.21 + 0.6, h, k / 4, 1); hf.lick(x - 2.5, y, -Math.PI / 2 - 0.3 + lean * 0.5, h * 0.15 + 0.5, h * 0.55, k / 4 + 0.4, 2); hf.lick(x + 2.5, y, -Math.PI / 2 + 0.3 + lean * 0.5, h * 0.15 + 0.5, h * 0.62, k / 4 + 0.7, 3); hf.onto(im, tones(aff).slice(1)); }); };
// what lies on the floor and bites. g 1..4: how much of it is there; k its moment
export function ground(aff, kind, w, g, k) {
  const W = w + 24, H = 52, cx = W / 2, by = 44, m = matter(aff), hw = (w / 2) * (0.4 + 0.15 * g);
  return stamp(`ground|${aff}|${kind}|${w}|${g}|${k}`, W, H, cx, by, (im) => {
    const T = tones(aff), rock = kind === 'pool' && m === 'rock', q = g / 4;
    if (kind === 'fire') { for (let x = -hw; x < hw; x++) { const e = 1 - Math.abs(x) / hw; im.rect(cx + x, by - (e > 0.3 ? 1 : 0), 1, e > 0.2 ? 3 : 1, T[0]); if (hash(Math.floor((x + 99) / 3), k >> 1) > 0.45 && e > 0.12) im.rect(cx + x, by, 1, 1, T[2]); } const hf = new Heat(W, H), n = Math.max(3, Math.round((hw * 2) / 7)); for (let j = 0; j < n; j++) { const s = n > 1 ? (j / (n - 1)) * 2 - 1 : 0; hf.lick(cx + s * (hw - 3), by + 1, -Math.PI / 2 + s * 0.16, 3.6, (12 + 17 * hash(j, k >> 1, 2)) * (0.45 + 0.55 * q) * (1 - Math.abs(s) * 0.35), k / 6 + j * 0.31, j); } hf.onto(im, T.slice(1)); }
    else if (kind === 'rime') { im.fill(cx - hw, by - 3, cx + hw, by + 4, (x, y) => { const d = Math.hypot((x - cx) / hw, (y - by) / 3.2); return d > 1 ? 0 : y < by - 1.4 || d > 0.9 ? (y < by ? T[4] : T[1]) : noise(x / 9, y / 2.4, 3) > 0.56 ? T[4] : T[3]; }); const n = Math.round(hw / 3.4); for (const j of mixed(n)) { const s = ((j + 0.5) / n) * 2 - 1, h = (7 + 17 * hash(j, 5)) * (1 - Math.abs(s) * 0.4) * q; inked(im, (o) => crystal(o, cx + s * (hw - 4), by + 2, cx + s * (hw - 2) + s * h * 0.4, by - h, 1.6 + h * 0.1, T), T[0]); } if (g > 2) { const j = k % 3; star(im, cx + (j - 1) * hw * 0.55 + 0.5, by - 11 - (j & 1) * 5 + 0.5, 6, 2.4, 4, 0, [T[3], T[4], T[4]]); } }
    else if (kind === 'light') { strip(im, oval(cx, by, hw, 4, 0, TAU), 1.3, (u, s) => (s > 0 ? T[4] : T[2])); strip(im, oval(cx, by, hw * 0.66, 2.6, 0, TAU), 0.7, () => T[3]); const n = Math.round(hw / 3); for (let j = 0; j < n; j++) { const s = ((j + 0.5) / n) * 2 - 1, h = (9 + 19 * hash(j, 3) * (0.7 + 0.3 * Math.sin(k * 1.5 + j * 2))) * q * (1 - Math.abs(s) * 0.3), x = cx + s * hw * 0.94; strip(im, [[x, by + (j & 1 ? 2 : -2)], [x + s * 4, by - h]], (u) => 1.6 * (1 - u * 0.7), (u, z) => (u > 0.72 ? T[2] : z < 0 ? T[4] : T[3])); } }
    else if (kind === 'storm') { const n = 3; for (let j = 0; j < n; j++) { const a = cx - hw + hash(j, k, 1) * hw, b = a + hw * (0.6 + 0.6 * hash(j, k, 2)); wire(im, zig(a, by, Math.min(b, cx + hw), by, 5, 3 + 9 * hash(j, k, 3), j + k * 7), 1.6, 1, T); } for (let j = 0; j < 4; j++) { const x = cx + (hash(j, k, 4) * 2 - 1) * hw; wire(im, zig(x, by + 1, x + (hash(j, k, 5) - 0.5) * 16, by - (12 + 18 * hash(j, k, 6)) * q, 4, 3.4, j * 3 + k), 1.4, 0.6, T); } }
    else if (rock) { const Z = aff === 'stone' ? T : EARTH, n = Math.round(hw / 3); im.fill(cx - hw, by - 1, cx + hw, by + 3, (x, y) => (Math.hypot((x - cx) / hw, (y - by - 1) / 2.4) < 1 ? T[1] : 0)); for (const j of mixed(n)) { const s = ((j + 0.5) / n) * 2 - 1, r = 2.6 + 3 * hash(j, 4) * (1 - Math.abs(s) * 0.4); if (j % 4 === 1) inked(im, (o) => slab(o, cx + s * (hw - 5), by + 3, r * 2, (8 + 9 * hash(j, 5)) * q, s * 0.4, Z, j)); else inked(im, (o) => stone(o, cx + s * (hw - 4), by + 1 - r * 0.3, r, j, Z, 0.8)); } for (let j = 0; j < 3; j++) { const p = (k / 6 + j * 0.33) % 1; puff(im, cx + (j - 1) * hw * 0.6, by - 3 - p * 10, 3.4, [T[1], T[2], T[3]], 0.2 + p * 0.7, j); } }
    else { im.fill(cx - hw - 1, by - 4, cx + hw + 1, by + 4, (x, y) => { const wob = 1 + 0.08 * Math.sin(x * 0.35 + 1) + 0.05 * Math.sin(x * 0.8), d = Math.hypot((x - cx) / (hw * wob), (y - by) / 3.4); if (d > 1.12) return 0; if (d > 1) return T[0]; if (y < by - 1.6 || d > 0.88) return y < by ? T[3] : T[1]; return noise((x + k * 3) / 6, y / 1.6, 4) > 0.66 ? T[3] : T[2]; });
      for (let j = 0; j < 4; j++) { const p = (k / 6 + j * 0.27) % 1, x = cx + (hash(j, 7) * 2 - 1) * hw * 0.8, r = 1.4 + p * 2.6; if (p < 0.72) { im.fill(x - r - 1, by - 2 - r, x + r + 1, by, (a, b) => { const d = Math.hypot(a - x, b - by + 1); return d > r ? 0 : d > r - 1.1 ? T[4] : T[2]; }); } else liquid(im, [[x - 3, by - 5, 1.2], [x + 3, by - 6, 1.2], [x, by - 8, 1.1]], T); } im.rect(cx - hw * 0.5, by - 2, hw * 0.34, 1, T[4]); }
  });
}
// the ice, the stone and the curse that hold a foe
export const spike = (aff, h, lean) => stamp(`spike|${aff}|${h}|${lean}`, 24, h + 10, 12, h + 6, (im) => { const T = tones(aff); inked(im, (o) => crystal(o, 12, h + 7, 12 + lean * h * 0.42, 6, 1.7 + h * 0.1, T), T[0]); });
export const skirt = (aff, w) => { w = Math.max(12, Math.round(w / 6) * 6); return stamp(`skirt|${aff}|${w}`, w + 20, 26, w / 2 + 10, 22, (im) => { const T = tones(aff), n = Math.round(w / 5); for (const j of mixed(n)) { const s = ((j + 0.5) / n) * 2 - 1, h = 3 + 6 * hash(j, 8) + Math.abs(s) * 5, x = w / 2 + 10 + s * (w / 2 + 1); inked(im, (o) => (aff === 'stone' ? stone(o, x, 20, 2.4 + 2.2 * hash(j, 9), j, T) : crystal(o, x, 23, x + s * h * 0.5, 22 - h, 1.8 + h * 0.08, T)), T[0]); } }); };
export const fissure = (aff, k) => stamp(`fissure|${aff}|${k}`, 14, 16, 7, 8, (im) => { const T = tones(aff); strip(im, zig(4 + k, 1, 8 - k, 14, 4, 2.4, k), 0.7, () => T[0]); strip(im, zig(6 + k, 7, 12, 9 + k, 3, 1.4, k + 2), 0.5, () => T[0]); strip(im, zig(5 + k, 1, 9 - k, 14, 4, 2.4, k), 0.4, () => T[4], (u) => u > 0.2 && u < 0.7); });
// the curse over a head: an eye in a turning crown of thorns; six moments
// (set by hand: an almond of night with one bright iris, shut once a turn; six short thorns go round it)
const EYE = [['..33333..', '33kk4kk33', '3kk444kk3', '.3kk4kk3.', '...222...'], ['.........', '3.......3', '333333333', '.2222222.', '.........']];
export const sigil = (aff, k) => stamp(`sigil|${aff}|${k}`, 13, 11, 6, 5, (im) => { const T = tones(aff), key = { 2: T[1], 3: T[3], 4: T[4], k: INK }; inked(im, (o) => { for (let j = 0; j < 6; j++) { const a = ((j + k / 6) / 6) * TAU, c = Math.cos(a), s = Math.sin(a); o.px(Math.round(6 + c * 5), Math.round(5 + s * 3.7), T[2]); o.px(Math.round(6 + c * 6), Math.round(5 + s * 4.9), s < 0 ? T[3] : T[2]); } EYE[k ? 0 : 1].forEach((r, y) => { for (let x = 0; x < 9; x++) if (key[r[x]]) o.px(x + 2, y + 3, key[r[x]]); }); }, T[0]); });
// the block of a foe turned to stone, broken in three (k): w and h its size
export const chunk = (aff, w, h, k) => { w = Math.max(6, Math.round(w / 4) * 4); h = Math.max(6, Math.round(h / 4) * 4); return stamp(`chunk|${aff}|${w}|${h}|${k}`, w + 8, h + 8, 4, 4, (im) => { const T = tones(aff), j = (n) => (hash(n, k, 3) - 0.5) * 5; inked(im, (o) => { const A = [4, 6 + j(1)], B = [4 + w * 0.3, 4], D = [4 + w, 5 + j(2)], E = [3 + w + j(3) * 0.5, 4 + h * 0.8], F = [4 + w * 0.6, 4 + h], G = [5, 2 + h], M = [4 + w * 0.62, 5 + h * 0.34], N = [4 + w * 0.6, 4 + h]; o.poly([A, B, D, M], T[4]); o.poly([A, M, N, G], T[3]); o.poly([M, D, E, N], T[1]); strip(o, [A, M], 0.6, () => T[4]); strip(o, zig(6 + w * 0.2, 6 + h * 0.4, 4 + w * 0.4, h, 4, 2, k), 0.6, () => T[1]); }); }); };
export const jet = (aff, dx, dy) => { const w = ((Math.round((Math.atan2(dy, dx) / TAU) * 16) % 16) + 16) % 16; return stamp(`jet|${aff}|${w}`, 26, 26, 13, 13, (im) => { const a = (w / 16) * TAU; liquid(im, [[13, 13, 2.4], ...strand(13, 13, 13 - Math.cos(a) * 9, 13 - Math.sin(a) * 9, 1.8, 0.8, 5)], tones(aff)); }); };

// ---------------------------------------------------------------- motes, set by hand: a is the dark of it, b its body, c its light
const M0 = {
  flame: [['...a..', '..aa..', '..ab..', '.abba.', '.abcb.', 'abccba', 'abccba', '.abba.', '..aa..'], ['..a...', '..aa..', '..aba.', '.abba.', '.abcba', '.accba', '.abba.', '..aa..'], ['...a.', '..ab.', '.aba.', '.abba', '.abb.', '..a..'], ['.a..', '.ab.', 'aba.', '.a..']],
  big: [['...a....', '...aa...', '..aba...', '..abba..', '..abba.a', '.abbbaaa', '.abccba.', 'abbcccba', 'abccccba', 'abccccba', '.abccba.', '..abba..'], ['....a...', '...aa...', '...aba..', 'a..abba.', 'aa.abba.', '.abbcba.', '.abccba.', 'abccccba', 'abccccba', '.abccba.', '..abba..'], ['...a..', '..aa..', '..aba.', '.abba.', '.abcba', 'abccba', '.abba.', '..aa..'], ['..a..', '.aba.', '.abb.', '..a..']],
  tongue: [['..a.', '.ab.', '.bb.', 'abba', 'abca', '.aa.'], ['.a..', '.ab.', 'abb.', 'abba', '.a..'], ['.a.', 'ab.', '.b.'], ['.a.', '.ab']],
  bubble: [['.bbb.', 'b..cb', 'b...b', 'a...b', '.aab.'], ['..bbb..', '.b..cb.', 'b....cb', 'b.....b', 'a.....b', '.a...b.', '..aab..'], ['..bbb..', '.b..cb.', 'b....cb', 'b.....b', 'a.....b', '.a...b.', '..aab..'], ['.b...b.', '.......', 'a.....b', '.......', '.a...a.']],
  flake: [['...b...', '.b.c.b.', '..bcb..', 'bccccca', '..bcb..', '.b.c.a.', '...a...'], ['..b..', '.bcb.', 'bccca', '.bca.', '..a..'], ['.b.', 'bca', '.a.'], ['.b.', 'ab.']],
  glint: [['...b...', '...c...', '..bcb..', 'bccccca', '..bcb..', '...c...', '...a...'], ['...b...', '...c...', 'bbccbba', '...c...', '...a...'], ['..b..', '..c..', 'bccca', '..c..', '..a..'], ['.b.', 'bca', '.a.']],
  dot: [['.bb.', 'bccb', 'bcba', '.aa.'], ['.bb.', 'bcba', '.aa.'], ['bb', 'ba'], ['ba']],
  chip: [['.cc..', 'cbbb.', 'cbbaa', '.baa.'], ['..c.', '.cba', 'cbba', '.aa.'], ['cb.', 'bba', '.a.'], ['cb', '.a']],
  wisp: [['......cc', '..bbbccb', 'abbb....', '.aa.....'], ['.....cc.', '..bbbb..', 'aab.....'], ['...cb', 'abb..'], ['.bb', 'a..']],
  thorn: [['.....cc', '...ccb.', '..cb...', '.cba...', '.ba....', '.ba....', '..a....'], ['...cc', '..cb.', '.cb..', '.ba..', '..a..'], ['.cc', 'cb.', 'ba.', '.a.'], ['cb', 'a.']],
};
const DRIP = [['.a.', '.b.', '.b.', 'bbb', 'bcb', 'bbb', '.a.'], ['.b.', 'bbb', 'bcb', '.a.'], ['.b.', 'bbb', '.a.'], ['bab']];
// a mote of shape sh, aged st (0..3), in its colours; d: which way it lies (sparks) or leans (the rest)
export function speck(sh, st, d, c, c2, c3) {
  return stamp(`m|${sh}|${st}|${d}|${c}|${c2}|${c3}`, 20, 20, 10, 10, (im) => {
    const K = { a: C(c2), b: C(c), c: C(c3 || c) };
    if (sh === 'spark') { const a = (d / 8) * TAU, l = [7, 6, 4, 2.4][st], bx = 10.5 + Math.cos(a), by = 10.5 + Math.sin(a), nx = -Math.sin(a), ny = Math.cos(a), P = [[bx + Math.cos(a) * 2, by + Math.sin(a) * 2], [bx - Math.cos(a) * l * 0.4 + nx * 1.6, by - Math.sin(a) * l * 0.4 + ny * 1.6], [bx - Math.cos(a) * l * 0.55 - nx * 1.2, by - Math.sin(a) * l * 0.55 - ny * 1.2], [bx - Math.cos(a) * l, by - Math.sin(a) * l]]; for (let i = 0; i < 3; i++) strip(im, [P[i], P[i + 1]], 0.4, () => (i === 2 ? K.b : K.c)); return; }
    const G = sh === 'drip' ? DRIP[st] : (M0[sh] || M0.dot)[st], h = G.length, w = G[0].length, x0 = 10 - (w >> 1), y0 = sh === 'flame' || sh === 'big' || sh === 'tongue' ? 12 - h : 10 - (h >> 1);
    G.forEach((r, y) => { for (let x = 0; x < w; x++) { const q = r[d & 1 ? w - 1 - x : x]; if (q !== '.') im.px(x0 + x, y0 + y, K[q]); } });
  });
}
