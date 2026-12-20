// Chainmarket architecture kit, shared by the background objects and the parallax strips (they import this file).
// Everything is a FLAT side-on facade at Straker's scale (64 px tall): doorway 72 x 42 clear, ground storey 88..96, upper storey 84,
// window 26 x 34, shop window 40..56 x 34..42 on a 32 px counter board, awning valance and sign bottoms at 90..95, hung things never lower.
// Warm-grey limestone = two master ramps by turns (E.stone cool, E.hall warm, courses alternate); moon rim on right and top edges only.
import { Img, hash as H0 } from '../px.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
import { outline } from '../deco/_brush.mjs';
export { Img, E };
export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
export const at = (R, i) => R[cl(Math.round(i), 0, R.length - 1)];
export const hash = (x, y = 0, s = 0) => H0(Math.floor(x), Math.floor(y), s);
export const St = E.stone, Hl = E.hall, Cd = E.cloud, Dp = E.deep, Ea = E.earth, Wd = E.wood, Bk = E.bark, Ir = E.iron, Fl = E.flame, Gd = E.gold, Cp = E.carpet,
  Gl = E.glass, Gr = E.grass, Lf = E.leaf, Sk = E.sky, Mo = E.moon, Bz = E.bronze, Vg = E.verdigris, Wx = E.wax, Mi = E.mist, Wt = E.water;

const WH = new Map(); for (const R of [St, Hl, Cd, Dp, Ea, Wd, Bk, Ir, Fl, Gd, Cp, Gl, Gr, Lf, Sk, Mo, Bz, Vg, Wx, Mi, Wt, Z.gambeson]) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
export const rampOf = (c) => (WH.get(c) || [null])[0];
export const lit = (c, d) => { const w = WH.get(c); if (!w) return c; return w[0][cl(Math.round(w[1] + d), 0, w[0].length - 1)]; };

// a canvas whose writes may wrap left-right (parallax strips)
export class Cv extends Img {
  constructor(w, h, wrap = false) { super(w, h); this.wrap = wrap; this.doors = []; }
  px(x, y, c) { x = Math.floor(x); y = Math.floor(y); if (this.wrap) x = ((x % this.w) + this.w) % this.w; if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; return this; }
  get(x, y) { x = Math.floor(x); y = Math.floor(y); if (this.wrap) x = ((x % this.w) + this.w) % this.w; return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0; }
  a(x, y) { return this.get(x, y) >>> 24; }
  rect(x, y, w, h, c) { const f = typeof c === 'function'; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, f ? c(x + i, y + j) : c); return this; }
  poly(pts, c) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } const f = typeof c === 'function';
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.px(x, y, f ? c(x, y) : c); } return this; }
  // recolour what is already painted in a box (cast shadow, haze): fn(c, x, y) -> colour
  map(x0, y0, x1, y1, fn) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = this.get(x, y); if (c >>> 24) this.px(x, y, fn(c, x, y)); } }
}
export const shade = (T, x0, y0, x1, y1, d = 1) => T.map(x0, y0, x1, y1, (c) => lit(c, -d));

export function vn(x, y, s, seed = 1) { const gx = Math.floor(x / s), gy = Math.floor(y / s), fx = x / s - gx, fy = y / s - gy, sm = (t) => t * t * (3 - 2 * t), h = (i, j) => hash(i, j, seed);
  const a = h(gx, gy), b = h(gx + 1, gy), c = h(gx, gy + 1), d = h(gx + 1, gy + 1), u = sm(fx), v = sm(fy); return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v; }

// ---- limestone -------------------------------------------------------------------------------------------------------------------
// tone t (0..6): v 0 leans on the cool stone ramp, v 1 on the warm hall ramp (a little higher so both read the same value)
const WARM = [Hl[1], Hl[2], Z.gambeson[0], Z.gambeson[1], Z.gambeson[2], Z.gambeson[3], Z.gambeson[4]];
export const lsc = (t, v = 0) => (v === 2 ? WARM[cl(Math.round(t), 0, 6)] : St[cl(Math.round(t) + 1, 0, 7)]);
const LS = 'ls';
export const col = (R, t, v = 0) => (R === LS ? lsc(t, v) : at(R, t));
export { LS };

// dressed ashlar, courses ch high counted up from `ref` (the ground), blocks bw wide, half-lapped; alternate courses cool and warm
export function ashlar(T, x0, y0, x1, y1, o = {}) {
  const ch = o.ch ?? 11, bw = o.bw ?? 26, t0 = (o.t ?? 3.4) - (o.d ?? 0), ref = o.ref ?? y1, sd = o.seed ?? 3, ox = o.ox ?? 0;
  for (let y = y0; y < y1; y++) { const row = Math.floor((ref - 1 - y) / ch), ry = ref - 1 - y - row * ch, wv = bw + ((row * 7 + sd) % 3) * 4, off = (row * 13 + sd * 5) % wv;
    for (let x = x0; x < x1; x++) { const q = x + off + ox, bi = Math.floor(q / wv), lx = q - bi * wv, hv = hash(bi, row, sd); let t = t0 + (hv < 0.18 ? -0.55 : hv > 0.84 ? 0.55 : 0), v = 0;
      if (o.damp && ref - y < o.damp && vn(x, y, 6, sd + 4) > 0.5) t -= 0.7;
      if (ry === ch - 1) t += 0.9; else if (ry === 0) t -= 1.3; else if (lx === 0) t -= 1.2; else if (lx === wv - 1) t += 0.35;
      T.px(x, y, lsc(t, v)); } } }
// a bevelled box (top row lit, right edge lit, left and foot darker); R is LS or a ramp
export function slab(T, x0, y0, x1, y1, t = 4, R = LS, o = {}) {
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { let tt = t; if (y === y0) tt = t + 1.3; else if (y === y1 - 1) tt = t - 1.4; else if (x === x1 - 1) tt = t + 0.7; else if (x === x0) tt = t - 0.7; T.px(x, y, col(R, tt, o.v ?? 0)); } }
export const cornice = (T, x0, x1, y, h = 5, t = 4.1) => { for (let j = 0; j < h; j++) for (let x = x0; x < x1; x++) T.px(x, y + j, lsc(j === 0 ? t + 1.4 : j === h - 1 ? t - 1.7 : j === h - 2 ? t - 0.6 : t + (x === x1 - 1 ? 0.6 : 0), 0)); };
// corner quoins, long and short by turns
export function quoins(T, xs, y0, y1, ref, o = {}) { const w0 = o.w ?? 12, ch = o.ch ?? 11;
  for (const [x, dir] of xs) for (let y = y1 - 1; y >= y0; y -= ch) { const row = Math.floor((ref - 1 - y) / ch), w = w0 - (row & 1) * 4, ya = Math.max(y0, y - ch + 1), xa = dir > 0 ? x : x - w; slab(T, xa, ya, xa + w, y + 1, 4.4 - (o.d ?? 0), LS, { v: 2 }); } }
// a plinth band, left open where a doorway stands (gaps: [[x0, x1], ...])
export function plinth(T, x0, x1, yb, h = 8, gaps = [], o = {}) { for (let x = x0; x < x1; x++) { if (gaps.some((g) => x >= g[0] && x < g[1])) continue; for (let j = 0; j < h; j++) { const y = yb - h + j; let t = 3.4 - (o.d ?? 0); if (j === 0) t += 1.6; else if (j === h - 1) t -= 1; else if (x % 28 === 0) t -= 1.1; else if (x % 28 === 27) t += 0.5; T.px(x, y, lsc(t, (x / 28 | 0) & 1)); } } }
// a brass-pinned plaque set in the wall (4 pins), optional chiselled mark
export function plaque(T, x, y, w, h, o = {}) { slab(T, x, y, x + w, y + h, 3.2, LS, { v: 1 }); for (let j = 2; j < h - 2; j++) for (let i = 2; i < w - 2; i++) T.px(x + i, y + j, lsc(3.9 + (j === 2 ? 0.5 : 0), 0));
  for (const [a, b] of [[1, 1], [w - 3, 1], [1, h - 3], [w - 3, h - 3]]) { T.rect(x + a, y + b, 2, 2, at(Bz, 4)); T.px(x + a + 1, y + b, at(Bz, 5.3)); }
  if (o.mark) { const cx = x + w / 2 | 0, cy = y + h / 2 | 0; for (let i = -3; i <= 3; i++) T.px(cx + i, cy, at(Dp, 3)); for (let j = -3; j <= 3; j++) T.px(cx, cy + j, at(Dp, 3)); } }

// ---- doorway -----------------------------------------------------------------------------------------------------------------
// the opening is w x h INSIDE the jambs (default 42 x 72); jambs 7, lintel 11; a segmental head springs at h - 8. Stoop blocks (0..8 high, 12 deep) stand
// OUTSIDE the jambs, never over the opening. Leaves are not painted (door.mjs). Records the opening in T.doors for measuring.
export function doorway(T, cx, yb, o = {}) {
  const w = o.w ?? 42, h = o.h ?? 72, j = o.jamb ?? 7, lint = o.lintel ?? 11, x0 = Math.round(cx - w / 2), x1 = x0 + w, y0 = yb - h, arch = o.head === 'seg', rise = o.rise ?? 8, VN = o.vous ?? 9, Rr = (w * w / 4 + rise * rise) / (2 * rise), ccy = y0 + Rr;
  const topAt = (x) => (arch ? ccy - Math.sqrt(Math.max(0, Rr * Rr - (x + 0.5 - (x0 + w / 2)) ** 2)) : y0);
  const d = o.d ?? 0, R = o.R ?? LS;
  if (R === 'wood') { for (let y = y0 - lint; y < yb; y++) for (let x = x0 - j; x < x1 + j; x++) { if (x >= x0 && x < x1 && y + 0.5 >= topAt(x)) continue; T.px(x, y, at(Wd, 2.3 + (x === x1 + j - 1 ? 0.8 : x === x0 - j ? -0.4 : 0) + (y === y0 - lint ? 1 : 0))); } }
  else {
    for (let y = y0 - lint - (arch ? 0 : 0); y < yb; y++) for (let x = x0 - j; x < x1 + j; x++) { if (x >= x0 && x < x1 && y + 0.5 >= topAt(x)) continue; if (y >= y0 + (arch ? rise : 0) && x >= x0 && x < x1) continue;
      const inLint = y < y0 + (arch ? rise : 0) && (x >= x0 && x < x1 || y < y0); let t, v;
      if (inLint) { const k = arch ? Math.round(Math.atan2(ccy - y, x + 0.5 - (x0 + w / 2)) * VN / Math.PI) : Math.floor((x - x0 + j) / ((w + 2 * j) / 3)); const seam = arch ? Math.abs(Math.atan2(ccy - y, x + 0.5 - (x0 + w / 2)) * VN / Math.PI - k) < 0.12 : ((x - x0 + j) % Math.round((w + 2 * j) / 3) === 0);
        t = 4.4 - d + (y === y0 - lint ? 1.1 : 0) + (x >= x1 ? 0.5 : 0) - (seam ? 1.5 : 0) - (!arch && y === y0 - 1 ? 1.2 : 0); v = 2; if (arch && Math.hypot(x + 0.5 - (x0 + w / 2), y + 0.5 - ccy) < Rr + 1.2) t -= 1.0; }
      else { const row = Math.floor((yb - 1 - y) / 12), ry = (yb - 1 - y) - row * 12, xin = x < x0 ? x0 - 1 - x : x - x1; t = 4.5 - d + (xin === j - 1 ? 0.4 : xin === 0 ? -0.8 : 0) - (ry === 0 ? 1.3 : ry === 11 ? -0.9 : 0) + (x >= x1 ? 0.4 : 0); v = 2; }
      T.px(x, y, lsc(t, v)); } }
  // the dark opening: a shadowed passage, floor line lighter, lit sliver on request
  for (let y = y0; y < yb; y++) for (let x = x0; x < x1; x++) { if (y + 0.5 < topAt(x)) continue; const q = (yb - y) / h; let c = at(Dp, 0.2 + (1 - q) * 0.2 + (x >= x1 - 3 ? 0.6 : 0)); if (y >= yb - 2) c = at(Dp, 1.6); if (o.lit && x >= x0 + 4 && x < x0 + 7 && y > y0 + 6 && y < yb - 2) c = at(Gd, 1.3 + (x === x0 + 5 ? 0.9 : 0)); T.px(x, y, c); }
  if (arch) for (let x = x0; x < x1; x++) { const y = Math.ceil(topAt(x) - 0.5); T.px(x, y - 1, lsc(2.6, 0)); }
  if (o.stoop !== false) { const sh = o.stoop?.h ?? o.sh ?? 4, sd = o.stoop?.d ?? 12; for (const s of [-1, 1]) { const xa = s < 0 ? x0 - j - sd : x1 + j, xb = xa + sd; slab(T, xa, yb - sh, xb, yb, 3.8 - d, LS, { v: s < 0 ? 0 : 1 }); } }
  T.doors.push({ x0, x1, y0, yb, w, h }); return { x0, x1, y0, yb, jx0: x0 - j, jx1: x1 + j, top: y0 - lint };
}

// ---- timber, iron, brass -----------------------------------------------------------------------------------------------------
export function planks(T, x0, y0, x1, y1, o = {}) { // vertical planks pw wide, dark gaps, grain in 3..5 px runs, lit right edge of each plank
  const pw = o.pw ?? 6, t0 = o.t ?? 2.6, sd = o.seed ?? 5;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const lx = (x - x0) % pw, bi = Math.floor((x - x0) / pw), hv = hash(bi, 1, sd); let t = t0 + (hv < 0.25 ? -0.5 : hv > 0.75 ? 0.5 : 0);
    if (lx === 0) t -= 1.6; else if (lx === pw - 1) t += 0.6; else if (hash(bi, Math.floor((y + hv * 9) / 5), sd + 3) < 0.2 && lx === 2) t -= 0.7; T.px(x, y, at(o.R ?? Wd, t)); } }
export function hplanks(T, x0, y0, x1, y1, o = {}) { const ph = o.ph ?? 6, t0 = o.t ?? 2.8, sd = o.seed ?? 6;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const ly = (y - y0) % ph, bi = Math.floor((y - y0) / ph), hv = hash(bi, 2, sd); let t = t0 + (hv < 0.25 ? -0.5 : hv > 0.75 ? 0.5 : 0);
    if (ly === 0) t += 0.7; else if (ly === ph - 1) t -= 1.4; else if (hash(Math.floor((x + hv * 40) / 12), bi, sd) < 0.22 && ly === 2) t -= 0.7; T.px(x, y, at(o.R ?? Wd, t)); } }
export const beam = (T, x0, y0, x1, y1, t = 2.6, R = Wd) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(R, t + (y === y0 ? 1.2 : y === y1 - 1 ? -1.4 : x === x1 - 1 ? 0.4 : 0))); };
export const iron = (T, x0, y0, x1, y1, t = 3) => slab(T, x0, y0, x1, y1, t, Ir);
export function ball(T, cx, cy, r, R = Bz, b = 3.4, o = {}) { for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r) continue;
  const sh = (dx * 0.7 - dy * 0.7) / r; let t = b + sh * 1.5 - (d / r) * 0.4; if (o.verd && vn(x, y, 3, 8) > 0.74 && dy > -r * 0.3) { T.px(x, y, at(Vg, 1 + (sh > 0 ? 0.6 : 0))); continue; } T.px(x, y, at(R, Math.round(t * 2) / 2)); } }
export function padlock(T, x, y, o = {}) { // body 6 x 6 bronze, shackle 4 wide, hasp plate above
  iron(T, x - 5, y - 6, x + 5, y - 3, 2.6); T.px(x - 4, y - 5, at(Ir, 4.4)); T.px(x + 3, y - 5, at(Ir, 4.4));
  T.rect(x - 2, y - 3, 1, 3, at(Ir, 4)); T.rect(x + 1, y - 3, 1, 3, at(Ir, 2.6)); T.rect(x - 2, y - 4, 4, 1, at(Ir, 4.2)); slab(T, x - 3, y, x + 3, y + 6, o.t ?? 3.6, Bz); T.px(x, y + 2, at(Dp, 0)); T.px(x, y + 3, at(Dp, 0)); }
// a chain between two points, link by link: rings face-on and links edge-on by turns, sagging `sag` px in the middle; returns nothing
export function chain(T, ax, ay, bx, by, sag = 0, o = {}) {
  const pts = []; const N = 160; for (let i = 0; i <= N; i++) { const t = i / N; pts.push([ax + (bx - ax) * t, ay + (by - ay) * t + 4 * sag * t * (1 - t)]); }
  const step = o.step ?? 3.5; let acc = 0, k = 0, prev = pts[0]; const L = [];
  for (let i = 1; i <= N; i++) { const p = pts[i]; acc += Math.hypot(p[0] - prev[0], p[1] - prev[1]); prev = p; if (acc >= step) { acc = 0; const q = pts[Math.max(0, i - 3)], r = pts[Math.min(N, i + 3)]; L.push([p[0], p[1], r[0] - q[0], r[1] - q[1]]); } }
  L.forEach(([x, y, dx, dy], i) => { const hz = Math.abs(dx) > Math.abs(dy) * 1.2, body = o.t ?? 3.2; x = Math.round(x); y = Math.round(y);
    if (i & 1) { // edge-on: a short bar along the run
      if (hz) { T.rect(x - 3, y, 6, 2, at(Ir, body)); T.rect(x - 3, y, 6, 1, at(Ir, body + 1.2)); } else { T.rect(x, y - 3, 2, 6, at(Ir, body)); T.rect(x + 1, y - 3, 1, 6, at(Ir, body + 1.2)); } }
    else if (hz) { for (let a = -3; a <= 2; a++) for (let b = 0; b < 4; b++) { const edge = a === -3 || a === 2 ? (b === 0 || b === 3) : false; if (edge) continue; const hole = a > -3 && a < 2 && b > 0 && b < 3; T.px(x + a, y + b - 1, hole ? at(Ir, 0.6) : at(Ir, body + (b === 0 ? 1.2 : b === 3 ? -0.8 : 0.2))); } }
    else { for (let a = 0; a < 4; a++) for (let b = -3; b <= 2; b++) { const edge = b === -3 || b === 2 ? (a === 0 || a === 3) : false; if (edge) continue; const hole = a > 0 && a < 3 && b > -3 && b < 2; T.px(x + a - 1, y + b, hole ? at(Ir, 0.6) : at(Ir, body + (a === 3 ? 1.1 : a === 0 ? -0.8 : 0.2))); } } }); }
export function chainV(T, x, y0, y1, o = {}) { chain(T, x, y0, x, y1, 0, o); }

// ---- openings ----------------------------------------------------------------------------------------------------------------
// a window: stone surround, glass (dark, or dim lit), optional bars, mullion, transom, sill
export function win(T, cx, y0, w, h, o = {}) {
  const x0 = Math.round(cx - w / 2), f = o.f ?? 3, d = o.d ?? 0;
  for (let y = y0 - f; y < y0 + h; y++) for (let x = x0 - f; x < x0 + w + f; x++) { const inner = x >= x0 && x < x0 + w && y >= y0; if (inner) continue; const t = 4.5 - d + (y === y0 - f ? 1 : x === x0 + w + f - 1 ? 0.5 : x === x0 - f ? -0.8 : 0); T.px(x, y, lsc(t, (x < x0 ? 0 : 1))); }
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const q = (y - y0) / h; let c;
    if (o.lit) { const u = (x - x0) / w, cur = u < 0.38 && y < y0 + h * 0.7 && !(u > 0.3 && y > y0 + h * 0.5); c = cur ? at(Wx, 0.1 - (o.ld ?? 0) * 0.5 + (((x - x0) % 4) === 0 ? -0.5 : 0)) : at(Gd, 1.3 + (q < 0.5 ? 0.9 : 0) + (u > 0.6 ? 0.3 : 0) - (o.ld ?? 0)); } else if (o.far) c = at(Dp, 0.5 + (x === x0 + w - 1 || y === y0 ? 1 : 0) + (q > 0.7 ? 0.4 : 0)); else c = at(Gl, 0.3 + (x === x0 + w - 1 || y === y0 ? 1.1 : 0) + (q > 0.7 ? 0.3 : 0)); T.px(x, y, c); }
  const mx = x0 + Math.floor(w / 2) - 1; if (o.mull !== false && w >= 20) for (let y = y0; y < y0 + h; y++) { T.px(mx, y, lsc(3.4 - d, 0)); T.px(mx + 1, y, lsc(4.2 - d, 0)); }
  const ty = y0 + Math.round(h * 0.4); if (o.trans !== false && h >= 28) for (let x = x0; x < x0 + w; x++) { T.px(x, ty, lsc(4.2 - d, 0)); T.px(x, ty + 1, lsc(3 - d, 0)); }
  if (o.bars) for (let x = x0 + 1; x < x0 + w - 1; x += 6) for (let y = y0; y < y0 + h; y++) { T.px(x, y, at(Ir, 2.6)); T.px(x + 1, y, at(Ir, 4)); }
  // sill: a stone slab a little wider than the opening
  slab(T, x0 - f - 2, y0 + h, x0 + w + f + 2, y0 + h + 3, 4.3 - d, LS, { v: 1 });
  if (o.lintel) slab(T, x0 - f - 2, y0 - f - 4, x0 + w + f + 2, y0 - f, 4.5 - d, LS, { v: 0 });
  if (o.shut) shutters(T, x0, y0, w, h, o.shut, o.shutT ?? 2.7);
}
// a pair of plank shutters: 'open' (hung back either side of the opening, flat to the wall) or 'closed'
export function shutters(T, x0, y0, w, h, mode, t = 2.7) { const sw = Math.max(8, Math.round(w / 2));
  if (mode === 'closed') { planks(T, x0 - 1, y0 - 1, x0 + w + 1, y0 + h + 1, { pw: sw - 1, t }); for (const yy of [y0 + 5, y0 + h - 8]) { iron(T, x0 - 1, yy, x0 + w + 1, yy + 3, 2.8); } T.px(x0 + w / 2 | 0, y0 + h / 2 | 0, at(Ir, 4)); return; }
  for (const s of [-1, 1]) { const xa = s < 0 ? x0 - sw - 4 : x0 + w + 4; planks(T, xa, y0 - 2, xa + sw, y0 + h + 2, { pw: sw / 2 | 0 || 4, t, seed: s + 3 }); for (const yy of [y0 + 3, y0 + h - 6]) iron(T, xa, yy, xa + sw, yy + 2, 2.8); } }
// a closed barred shutter wall (a whole shop front shut at night): planks, two iron straps, studs, a hasp and padlock at belt height
export function shutterWall(T, x0, y0, x1, y1, o = {}) { planks(T, x0, y0, x1, y1, { pw: 6, t: o.t ?? 2.5, seed: o.seed ?? 5 }); const h = y1 - y0;
  for (const yy of [y0 + 8, y1 - 12]) { iron(T, x0, yy, x1, yy + 4, 2.8); for (let x = x0 + 4; x < x1 - 2; x += 12) T.rect(x, yy + 1, 2, 2, at(Ir, 4.6)); }
  const lx = o.lock ?? Math.round((x0 + x1) / 2); padlock(T, lx, y1 - 28, {});
  if (o.bar) for (let y = y0 + 2; y < y1 - 1; y += 1) { }
  slab(T, x0 - 2, y0 - 3, x1 + 2, y0, 3.4, Wd); }

// ---- cloth, signs, lamps ---------------------------------------------------------------------------------------------------
export const DYE = { indigo: [Sk, 3.4], moss: [Gr, 3], oxblood: [Cp, 1.7], ochre: [Bz, 2.7], linen: [Wx, 0.6], dun: [Ea, 4.6] };   // dun: undyed canvas gone brown with smoke
// a canvas awning seen square: a flat cloth band whose scalloped valance ends at `vb` above the ground (90..95); stripes in a second dye;
// iron rod and end brackets hold it to the wall
export function awning(T, x0, x1, yb, o = {}) {
  const vb = yb - (o.vb ?? 92), dep = o.d ?? 18, top = vb - dep, [RA, ta] = DYE[o.a ?? 'indigo'], [RB, tb] = DYE[o.b ?? 'linen'], sw = o.sw ?? 6, sc = 9;
  for (let x = x0; x < x1; x++) { const stripe = Math.floor((x - x0) / sw) & 1, R = stripe ? RB : RA, t0 = stripe ? tb : ta, lx = (x - x0) % sc, u = (lx - (sc - 1) / 2) / (sc / 2), sy = Math.round(4 * (1 - Math.sqrt(Math.max(0, 1 - u * u)))), hem = vb - 1 - sy;
    for (let y = top; y <= hem; y++) { let t = t0; if (y === top) t += 1; else if (y === top + 1) t += 0.4; else if (y >= vb - 8) t -= 0.6; if (y === hem) t -= 1.2; if (x === x1 - 1) t += 0.5; T.px(x, y, at(R, t)); } }
  iron(T, x0 - 3, top - 2, x1 + 3, top, 3); T.rect(x0 - 2, top, 2, dep - 3, at(Ir, 2.8)); T.rect(x1, top, 2, dep - 3, at(Ir, 3.4));
  if (!o.noShadow) shade(T, x0 - 2, vb + 1, x1 + 2, vb + 5, 1);
}
// an iron bracket arm from a wall post, with a diagonal brace; the sign board hangs from it by two short chains. y is the arm's height (top edge)
export function signArm(T, wx, y, dir, len, o = {}) { const x1 = wx + dir * len;
  for (let i = 0; i < len; i++) { const x = wx + dir * i; T.px(x, y, at(Ir, 4)); T.px(x, y + 1, at(Ir, 2.6)); }
  for (let k = 0; k < Math.floor(len * 0.6); k++) { T.px(wx + dir * k, y + 2 + Math.floor(k * 0.55), at(Ir, 3)); T.px(wx + dir * k, y + 3 + Math.floor(k * 0.55), at(Ir, 2)); }
  iron(T, wx - (dir > 0 ? 2 : 0), y - 2, wx + (dir > 0 ? 0 : 2), y + 9, 3.2); ball(T, x1 - dir * 1, y, 2, Ir, 3.4); return x1; }
export function signBoard(T, cx, yTop, w, h, o = {}) { // hangs from the arm by two chains; field colour, fillet, emblem painter
  const x0 = Math.round(cx - w / 2); for (const x of [x0 + 3, x0 + w - 4]) { T.rect(x, yTop - 4, 1, 4, at(Ir, 3)); T.rect(x + 1, yTop - 4, 1, 4, at(Ir, 4.4)); }
  slab(T, x0, yTop, x0 + w, yTop + h, o.t ?? 2.4, o.R ?? Wd);
  for (let y = yTop + 2; y < yTop + h - 2; y++) for (let x = x0 + 2; x < x0 + w - 2; x++) T.px(x, y, at(o.F ?? Dp, o.f ?? 2.6 + (y === yTop + 2 ? 0.5 : 0)));
  if (o.emblem) o.emblem(T, x0 + w / 2 | 0, yTop + h / 2 | 0); }
// a hooded lantern on a bracket (flame not baked): ring, tin hood, glass body, base plate. cx centre, y top of the ring
export function lamp(T, cx, y, o = {}) { const lt = o.lit ?? true;
  T.rect(cx - 1, y, 2, 3, at(Ir, 3.4)); for (let j = 0; j < 5; j++) { const hw = 2 + j; for (let i = -hw; i < hw; i++) T.px(cx + i, y + 3 + j, at(Ir, j === 0 ? 4.6 : 2.4 + (i >= hw - 2 ? 0.8 : 0))); }
  for (let j = 0; j < 10; j++) for (let i = -4; i < 4; i++) { const edge = i === -4 || i === 3; T.px(cx + i, y + 8 + j, edge ? at(Ir, 2.2 + (i === 3 ? 0.8 : 0)) : lt ? at(Gd, 1.6 + (1 - Math.abs(j - 4) / 5) * 1.1) : at(Gl, 0.6)); }
  T.px(cx, y + 8, at(Ir, 3)); for (let j = 8; j < 18; j++) T.px(cx - 1 + (cx & 1), y + j, at(Ir, 1.8)); iron(T, cx - 5, y + 18, cx + 5, y + 20, 2.6); }
// a flat bracket for a lamp or a sign: wall plate and an arm with a scroll; returns the end x
export const wallPlate = (T, x, y0, y1) => { iron(T, x - 1, y0, x + 2, y1, 3); };

// ---- roofs -------------------------------------------------------------------------------------------------------------------
// a crow-stepped gable end: n steps up each side from the eaves line, a flat apex stone; coped steps. returns apex y
export function crowGable(T, x0, x1, yEave, n, o = {}) { const sh = o.sh ?? 9, half = (x1 - x0) / 2, xc = (x0 + x1) / 2, sw = Math.floor((half - 6) / n), d = o.d ?? 0, ref = o.ref ?? yEave, ch = o.ch ?? 11;
  const lvl = (dx) => Math.min(n, Math.max(0, Math.floor((half - dx) / sw)));
  for (let x = x0; x < x1; x++) { const dx = Math.abs(x + 0.5 - xc), yt = yEave - sh * (lvl(dx) + 1);
    for (let y = yt; y < yEave; y++) { const row = Math.floor((ref - 1 - y) / ch), ry = ref - 1 - y - row * ch, wv = 26 + ((row * 7 + 3) % 3) * 4, q = x + (row * 13 + 15) % wv, bi = Math.floor(q / wv), lx = q - bi * wv, hv = hash(bi, row, 3);
      let t = (o.t ?? 3.4) - d + (hv < 0.18 ? -0.55 : hv > 0.84 ? 0.55 : 0); if (ry === ch - 1) t += 0.9; else if (ry === 0) t -= 1.3; else if (lx === 0) t -= 1.2; T.px(x, y, lsc(t, 0)); } }
  for (let k = 0; k <= n; k++) { const ytop = yEave - sh * (k + 1), a = half - k * sw, b = half - (k + 1) * sw;
    if (k === n) slab(T, Math.round(xc - a) - 1, ytop - 3, Math.round(xc + a) + 1, ytop, 4.4 - d, LS, { v: 1 });
    else { slab(T, Math.round(xc - a) - 1, ytop - 3, Math.round(xc - b) + 1, ytop, 4.4 - d, LS, { v: k & 1 }); slab(T, Math.round(xc + b) - 1, ytop - 3, Math.round(xc + a) + 1, ytop, 4.4 - d, LS, { v: k & 1 }); } }
  return yEave - sh * (n + 1) - 3; }
// a flat coped parapet with a stone finial ball over each end and every `every` px: straight eave band (no roof plane)
export function parapet(T, x0, x1, y, h = 14, o = {}) { const d = o.d ?? 0; ashlar(T, x0, y - h, x1, y, { t: 3.9 - d, ref: o.ref ?? y, ch: 7, bw: 22, seed: 7 }); slab(T, x0 - 2, y - h - 4, x1 + 2, y - h, 4.5 - d, LS, { v: 1 });
  for (const x of o.fin ?? [x0 + 4, x1 - 4]) { slab(T, x - 4, y - h - 8, x + 4, y - h - 4, 4.2 - d, LS); ball(T, x, y - h - 12, 4, St, 5.2 - d * 0.6); } }
// a hipped slate roof seen square over an eave cornice: cornice, then a slate band with chamfered ends and a lit ridge
export function hipRoof(T, x0, x1, yEave, h, o = {}) { slateBand(T, x0 - 6, x1 + 6, yEave, h, { hip: o.hip ?? 0.75, d: o.d }); cornice(T, x0 - 6, x1 + 6, yEave, 5, 4.2 - (o.d ?? 0)); }
// a limestone chimney stack with a cap and a pot (cx centre)
export function chimney(T, cx, yTop, h, o = {}) { const w = o.w ?? 16, x0 = cx - w / 2 | 0, d = o.d ?? 0; ashlar(T, x0, yTop + 5, x0 + w, yTop + h, { t: 3.7 - d, ch: 8, bw: 16, seed: 9, ref: yTop + h }); slab(T, x0 - 2, yTop, x0 + w + 2, yTop + 5, 4.2 - d, LS, { v: 1 });
  if (!o.noPot) { for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) T.px(cx - 3 + i, yTop - 7 + j, at(Ea, 3.5 + (i === 5 ? 0.8 : i === 0 ? -0.8 : 0) + (j === 0 ? 0.8 : 0))); } }
// a slate roof seen as a flat band between x0 and x1, base at yBase and `h` tall, chamfered ends, ridge cap
export function slateBand(T, x0, x1, yBase, h, o = {}) { const ch = o.ch ?? chamfer(o), d = o.d ?? 0;
  for (let y = yBase - h; y < yBase; y++) { const k = (yBase - 1 - y); const cut = Math.max(0, Math.round(k * ch)); for (let x = x0 + cut; x < x1 - cut; x++) { const row = Math.floor(k / 4), ry = k % 4, off = (row & 1) * 4, lx = (x + off) % 8; let t = 2.7 - d + (hash(Math.floor((x + off) / 8), row, 5) * 0.8 - 0.4);
      if (ry === 3) t += 0.7; else if (ry === 0) t -= 1.1; else if (lx === 0) t -= 0.8; if (y === yBase - h) t += 1.4; else if (x >= x1 - cut - 1) t += 0.7; T.px(x, y, at(o.R ?? Dp, t)); } } }
const chamfer = (o) => o.hip ?? 0.5;

// a wooden hoist beam projecting from a gable with a pulley and a hanging rope-and-hook; drawn flat, projecting to one side
export function hoist(T, x, y, dir, len = 26, o = {}) { beam(T, dir > 0 ? x : x - len, y, dir > 0 ? x + len : x, y + 5, 2.6, Wd); const ex = dir > 0 ? x + len - 4 : x - len + 3; // brace
  for (let k = 0; k < len * 0.6; k++) { T.px(x + dir * k, y + 5 + Math.floor(k * 0.7), at(Wd, 2.2)); T.px(x + dir * k, y + 6 + Math.floor(k * 0.7), at(Wd, 1.5)); }
  ball(T, ex, y + 8, 3, Ir, 3); T.px(ex, y + 8, at(Dp, 0)); const hl = o.drop ?? 40; for (let j = 0; j < hl; j++) { T.px(ex, y + 11 + j, at(Wx, 0.3 + (j & 2 ? 0.3 : 0))); } T.rect(ex - 2, y + 11 + hl, 5, 2, at(Ir, 3)); T.rect(ex + 1, y + 13 + hl, 2, 3, at(Ir, 3)); T.px(ex, y + 15 + hl, at(Ir, 3)); }
// a rounded bell in bronze, mouth down; cx centre, y top
export function bell(T, cx, y, w, h, o = {}) { for (let j = 0; j < h; j++) { const q = j / h, hw = Math.round(w * (0.24 + 0.76 * Math.pow(q, 1.6)) / 2 + (j > h - 4 ? 1 : 0)); for (let i = -hw; i < hw; i++) { const u = i / Math.max(1, hw); let t = 3.6 + u * 1.5 - (u < -0.7 ? 0.6 : 0); if (j > h - 3) t -= 0.9; if (j === h - 4) t += 0.5; if (o.verd && vn(cx + i, y + j, 3, 7) > 0.78 && i > -hw + 1) { T.px(cx + i, y + j, at(Vg, 1 + (u > 0 ? 0.8 : 0))); continue; } T.px(cx + i, y + j, at(Bz, t)); } }
  T.rect(cx - 1, y + 3, 2, h - 8, 0); for (let j = 0; j < h - 4; j++) {} const cw = Math.round(w * 0.24 / 2) + 1; T.rect(cx - cw, y - 3, cw * 2, 4, at(Ir, 2.8)); ball(T, cx, y + h - 1, 2, Ir, 2.6); }

// ---- finishing ---------------------------------------------------------------------------------------------------------------
// the moon's rim on every right and top edge of the silhouette, then a selective dark outline
export function rim(T, o = {}) { const src = new Uint32Array(T.d), A = (x, y) => (x >= 0 && y >= 0 && x < T.w && y < T.h ? src[y * T.w + x] >>> 24 : 0);
  for (let y = 0; y < T.h; y++) for (let x = 0; x < T.w; x++) { const c = src[y * T.w + x]; if (!(c >>> 24)) continue; const R = !A(x + 1, y), U = !A(x, y - 1); if (R || U) { const n = lit(c, R && U ? 1.2 : 1); T.d[y * T.w + x] = n; } } }
export function fin(T, o = {}) { if (o.rim !== false) rim(T); outline(T, Dp[0], { diag: false }); return T; }
export const mk = (w, h, fn) => { const T = new Cv(w, h); fn(T, w, h); return fin(T); };
