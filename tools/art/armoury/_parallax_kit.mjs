// Kit for the Armoury's parallax strips: a 512-wide canvas that wraps in x (everything painted near an edge comes round the
// other side), ramp lookups, banded light pools and the small martial props the strips are built from.
import { Img, hash as H0, bayer } from '../px.mjs';
import { ENV as E, ZOMBIE as Z, HERO as HP } from '../palette.mjs';
export { Img, bayer, E, Z, HP };
export const W = 512;
export const hash = (x, y = 0, s = 0) => H0(((Math.floor(x) % W) + W) % W, y, s);
export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
export const at = (R, i) => R[cl(Math.round(i), 0, R.length - 1)];
export const Dp = E.deep, St = E.stone, Hl = E.hall, Wd = E.wood, Ir = E.iron, Sk = E.sky, CP = E.carpet, Gd = E.gold, Fl = E.flame, Ea = E.earth, Bz = E.bronze, Wx = E.wax, Ste = HP.steel, Pl = Z.helm, Lt = HP.leather, Rg = Z.ragB, Bn = Z.bone, Gl = E.glass, Mi = E.mist;
const WH = new Map(); for (const R of [Dp, St, Hl, Wd, Ir, Sk, CP, Gd, Fl, Ea, Bz, Wx, Ste, Pl, Lt, Rg, Bn, Gl, Mi, E.glassR, E.glassG, E.cloud]) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
export const lit = (c, d) => { const w = WH.get(c); if (!w) return c; return w[0][cl(w[1] + d, 0, w[0].length - 1)]; };

export class Tx extends Img {
  constructor(h) { super(W, h); }
  px(x, y, c) { x = ((Math.floor(x) % W) + W) % W; y = Math.floor(y); if (y >= 0 && y < this.h) this.d[y * W + x] = c; return this; }
  get(x, y) { x = ((Math.floor(x) % W) + W) % W; return y >= 0 && y < this.h ? this.d[y * W + x] : 0; }
  rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, c); return this; }
  poly(pts, c) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } const f = typeof c === 'function' ? c : null;
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.px(x, y, f ? f(x, y) : c); } return this; }
  // alter every opaque pixel in a box by fn(c, x, y)
  map(x0, y0, x1, y1, fn) { for (let y = Math.max(0, y0 | 0); y < Math.min(this.h, y1 | 0); y++) for (let x = x0 | 0; x < (x1 | 0); x++) { const xx = ((x % W) + W) % W, c = this.d[y * W + xx]; if (c >>> 24) this.d[y * W + xx] = fn(c, x, y); } }
}
export const paintFill = (T, y0, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) T.px(x, y, fn(x, y)); };

// banded light: lifts what is painted up its own ramp; a dithered rim; wraps in x
export function pool(T, cx, cy, rx, ry, steps = 3, o = {}) { T.map(cx - rx, cy - ry, cx + rx + 1, cy + ry + 1, (c, x, y) => { let d = Math.hypot((x + 0.5 - cx) / rx, (y + 0.5 - cy) / ry); if (o.under && y > cy) d *= 1 + (y - cy) / ry * 0.35; if (d >= 1) return c;
  const t = (1 - d) * steps + (bayer(x, y) - 0.5) * (o.dither ?? 0.9), k = Math.floor(t + 0.001); return k <= 0 ? c : lit(c, Math.min(steps, k) * (o.up ?? 1)); }); }
// shade a box one or two steps down
export const shade = (T, x0, y0, x1, y1, d = 1, mask) => T.map(x0, y0, x1, y1, (c, x, y) => (mask && !mask(x, y) ? c : lit(c, -d)));
// vertical banded fall-off: the top (or bottom) edge sinks into the dark
export const sink = (T, y0, y1, steps, fromTop = true) => { for (let k = 0; k < steps; k++) { const h = Math.round((y1 - y0) / (steps * 2.4) * (steps - k)); const ya = fromTop ? y0 : y1 - h; T.map(0, ya, W, ya + h, (c, x, y) => (bayer(x, y) < 0.5 || k === steps - 1 ? lit(c, -1) : c)); } };

// masonry: courses bh tall, bricks bw wide (bw divides 512), half-offset alternate courses, mortar and a lit top edge
export function bricks(T, x0, y0, x1, y1, R, base, o = {}) { const bw = o.bw || 32, bh = o.bh || 12, n = W / bw, sd = o.seed || 1, vary = o.vary ?? 1;
  for (let y = y0; y < y1; y++) { const r = Math.floor((y - y0) / bh), ry = (y - y0) % bh, off = (r & 1) ? bw / 2 : 0;
    for (let x = x0; x < x1; x++) { const q = (x + off) % W, bx = Math.floor(q / bw), lx = q % bw, hv = hash(bx % n, r, sd); let t = base + (hv < 0.22 ? -1 : hv > 0.8 ? 1 : 0) * vary;
      if (ry === bh - 1 || lx === 0) t = base - 2; else if (ry === 0) t = base + 1; else if (lx === bw - 1 && vary) t = base - 1; else if (hash(x >> 1, y >> 1, sd + 3) < 0.07) t -= 1; else if (ry === 1 && lx > 1 && hash(bx, r, sd + 5) < 0.3) t += 0.3;
      T.px(x, y, at(R, t)); } } }
// oak boards: vertical planks pw wide with grain clusters and a dark joint
export function planks(T, x0, y0, x1, y1, R, base, o = {}) { const pw = o.pw || 16, sd = o.seed || 3;
  for (let x = x0; x < x1; x++) { const k = Math.floor(x / pw), lx = x % pw, hv = hash(k, 1, sd); for (let y = y0; y < y1; y++) { let t = base + (hv < 0.3 ? -1 : hv > 0.75 ? 1 : 0);
    if (lx === 0) t = base - 2; else if (lx === pw - 1) t -= 1; else if (lx === 1) t += 0.6; else if (hash(Math.floor(x / 2), Math.floor((y + k * 7) / 5), sd) < 0.16) t -= 1; else if (hash(Math.floor(x / 2), Math.floor((y + k * 11) / 3), sd + 4) < 0.08) t += 1;
    if (o.rows && (y - y0) % o.rows === 0) t = base - 2; T.px(x, y, at(R, t)); } } }
// a horizontal timber: lit top edge, dark underside, grain
export function beam(T, x0, y0, x1, th, R = Wd, base = 3, o = {}) { for (let y = 0; y < th; y++) for (let x = x0; x < x1; x++) { let t = base; if (y === 0) t = base + 1.4; else if (y === th - 1) t = base - 2; else if (y > th * 0.6) t = base - 1; else if (hash(Math.floor(x / 3), y, 9) < 0.14) t = base - 1; T.px(x, y0 + y, at(R, t)); } }
export function post(T, x0, y0, y1, w, R = Wd, base = 3) { for (let x = 0; x < w; x++) for (let y = y0; y < y1; y++) { let t = base; if (x === 0) t = base - 1.4; else if (x >= w - 1) t = base + 1.4; else if (x > w * 0.5) t = base + 0.4; else if (hash(x, Math.floor(y / 4), 6) < 0.15) t = base - 1; T.px(x0 + x, y, at(R, t)); } }
// iron strap or band
export const strap = (T, x0, y0, x1, y1, R = Ir, base = 2) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(R, y === y0 ? base + 1.5 : y === y1 - 1 ? base - 1.5 : base)); };
// round-topped arch: hole (fill fn) and its ring of stones
export function arch(T, cx, yb, hw, y1, fill, o = {}) { const rise = o.rise ?? hw, t = o.t ?? 0, R = o.R || St, base = o.base ?? 4;
  for (let y = Math.floor(yb - rise - t - 1); y < y1; y++) for (let x = Math.floor(cx - hw - t - 1); x <= Math.ceil(cx + hw + t); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - yb; let d0, d1;
    if (dy >= 0) { d0 = Math.abs(dx) - hw; } else { const e = -dy / rise; d0 = e > 1 ? 9 : Math.abs(dx) - hw * Math.sqrt(Math.max(0, 1 - e * e)); if (e > 1) d0 = Math.hypot(dx, -dy * hw / rise) - hw; }
    if (d0 < 0) T.px(x, y, fill(x, y, dx, dy)); else if (t && d0 < t) { const ang = Math.atan2(-dy, dx), k = Math.floor(((ang + 6.2832) % 6.2832) / (Math.PI / (o.n ?? 9))), lt = dx > 0 && dy < 0.5; T.px(x, y, at(R, base + (lt ? 0.6 : 0) + (k % 2 ? -1 : 0) - (d0 < 1 ? 0.6 : 0) - ((ang * 57.3 % (180 / (o.n ?? 9))) < 3 ? 1.6 : 0))); } } }

// ---- small things, drawn upright, lit from the right
export function spr(T, x, y, rows, pal) { rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c) T.px(x + i, y + j, c); } }); }
export function bell(T, cx, y, R = Gd, d = 0) { spr(T, cx - 4, y, ['....a....', '...abc...', '..abbbc..', '..abbbc..', '.abbbbcc.', '.abbbbcc.', 'abbbbbccc', 'aaaaaaaaa', '...aca...'], { a: at(R, 1 + d), b: at(R, 2.5 + d), c: at(R, 3.6 + d) }); }
export function sword(T, x, y, len, o = {}) { const R = o.R || Ste, b = o.b ?? 2, w = o.w ?? 2, gy = y + Math.round(len * 0.72);
  for (let j = 0; j < Math.round(len * 0.72); j++) { const tip = j < 3 ? 1 : 0; for (let i = 0; i < w; i++) { if (tip && i === w - 1 && w > 1 && j < 2) continue; T.px(x + i, y + j, at(R, b + (i === w - 1 ? 1.2 : -0.4) + (w === 1 ? 0.6 : 0))); } }
  for (let i = -2 - (o.gw ?? 1); i <= 2 + (o.gw ?? 1); i++) T.px(x + (w - 1) / 2 + i, gy, at(o.G || Gd, 2.4 + (i > 0 ? 0.8 : 0)));
  for (let j = 1; j < len - (gy - y) - 1; j++) for (let i = 0; i < Math.min(2, w); i++) T.px(x + i, gy + j, at(Lt, 1.5 + i)); T.px(x, y + len - 1, at(o.G || Gd, 3)); if (w > 1) T.px(x + 1, y + len - 1, at(o.G || Gd, 2)); }
export function spear(T, x, y0, y1, o = {}) { const R = o.R || Wd, b = o.b ?? 3, hs = o.hs ?? 8;
  for (let y = y0 + hs; y < y1; y++) { T.px(x, y, at(R, b - 0.5)); if (!o.thin) T.px(x + 1, y, at(R, b + 0.8)); }
  for (let j = 0; j < hs; j++) { const hw = j < 1 ? 0 : j < 3 ? 1 : j < hs - 3 ? 1 + (j > 3 ? 0 : 0) : j < hs - 1 ? 1 : 0; const w = Math.round(Math.sin((j + 0.8) / (hs + 0.5) * Math.PI * 0.85) * 2.2); for (let i = -w; i <= w; i++) T.px(x + 0.5 + i - (o.thin ? 0.5 : 0), y0 + j, at(o.H || Ste, (o.hb ?? 2) + (i > 0 ? 1.2 : i === 0 ? 0.4 : -0.6))); } }
export function pennant(T, x, y, len, h, R, base, dir = 1) { for (let i = 0; i < len; i++) { const hh = Math.max(2, Math.round(h * (1 - i / len))) , wav = Math.round(Math.sin(i * 0.5) * 0.9); for (let j = 0; j < hh; j++) T.px(x + i * dir, y + j + wav, at(R, base + (j === 0 ? 0.8 : j === hh - 1 ? -1 : 0) + (i % 6 > 3 ? 0.4 : 0))); } }
export function halberd(T, x, y0, y1, o = {}) { spear(T, x, y0 + 4, y1, { ...o, hs: 6 }); for (let j = 0; j < 8; j++) { const w = Math.round(Math.sin((j + 0.5) / 8 * Math.PI) * 4); for (let i = 1; i <= w; i++) T.px(x + 1 + i, y0 + 6 + j, at(o.H || Ste, (o.hb ?? 2) + (i > w - 1 ? 1.4 : 0.2))); } }
export function axe(T, x, y0, y1, o = {}) { for (let y = y0; y < y1; y++) { T.px(x, y, at(Wd, 2.5)); T.px(x + 1, y, at(Wd, 3.6)); } for (let j = 0; j < 10; j++) { const w = Math.round(Math.sin((j + 0.5) / 10 * Math.PI) * 5); for (let i = 2; i < 2 + w; i++) T.px(x + i, y0 + j + 1, at(o.H || Ste, (o.hb ?? 2) + (i > w ? 1.4 : 0.2))); } T.rect(x - 1, y0 + 3, 1, 6, at(Ir, 3)); }
export function bow(T, x, y0, h, o = {}) { const R = o.R || Wd, b = o.b ?? 3; for (let j = 0; j <= h; j++) { const t = j / h, bx = Math.round(Math.sin(t * Math.PI) * (o.bend ?? 4)); T.px(x - bx, y0 + j, at(R, b + (j % 5 === 0 ? 0.8 : 0))); T.px(x - bx - 1 + (bx > 2 ? 0 : 0), y0 + j, at(R, b - 1.4)); } for (let j = 0; j <= h; j++) T.px(x, y0 + j, at(Rg, 2.4)); }
export function shieldRound(T, cx, cy, r, A, B, o = {}) { T.ellipse(cx, cy, r, r, (x, y, u, v) => { const d = Math.hypot(u, v), rimc = d > 0.82; let c = rimc ? at(o.rim || Ir, 2 + (u + v < -0.2 ? 0 : 1.5)) : ((x + y * 0.4) % 1 >= 0, (o.split === 'v' ? (u > 0 ? A : B) : o.split === 'q' ? ((u > 0) !== (v > 0) ? A : B) : A));
    if (!rimc && o.split !== 'v' && o.split !== 'q' && (u > 0.2 && v < -0.1)) c = lit(c, 1); if (d < 0.2) c = at(o.boss || Ir, 3 + (u > 0 ? 1 : 0)); return c; }); }
export function shieldKite(T, cx, y0, w, h, A, B, o = {}) { for (let j = 0; j < h; j++) { const t = j / (h - 1), hw = Math.round((w / 2) * (j < h * 0.4 ? 1 : Math.sqrt(Math.max(0.02, 1 - Math.pow((t - 0.4) / 0.6, 2))))); for (let i = -hw; i <= hw; i++) { const edge = Math.abs(i) >= hw || j === 0 || j === h - 1 || (j === h - 2 && hw < 3); let c;
    if (edge) c = at(o.rim || Ir, i > 0 || j === 0 ? 3.4 : 1.6); else { c = o.split === 'h' ? (j < h * 0.45 ? A : B) : o.split === 'd' ? ((i > 0) === (j > h * 0.4) ? A : B) : (i > 0 ? B : A); if (i === 1 && o.split !== 'h') c = lit(c, 0); }
    T.px(cx + i, y0 + j, c); } } if (o.bell) bell(T, cx, y0 + Math.round(h * 0.2), o.bellR || Gd, -0.5); }
// hanging banner with swallow-tail, folds in three tones, trim, optional bell
export function banner(T, x, y0, w, h, R, base, o = {}) { const tail = o.tail ?? Math.round(w * 0.45);
  for (let i = 0; i < w; i++) { const fold = (i + (o.ph || 0)) % o.p0 ? 0 : 0, ph = Math.floor((i * 3) / Math.max(3, w)) , t = base + (o.fold ? [(i % 6 < 2 ? -1 : i % 6 < 4 ? 0 : 1)][0] : (i < w * 0.28 ? -0.5 : i > w * 0.72 ? 0.8 : 0));
    const len = h - (o.swallow === false ? 0 : Math.round(tail * (1 - Math.abs((i + 0.5) / w * 2 - 1)))) ; for (let j = 0; j < len; j++) { let tt = t; if (j === 0) tt = base - 1.4; else if (j < 3 && o.trim) tt = 3; if (o.stripe && j > len * 0.55 && j < len * 0.55 + o.stripe) tt = base + 1.6; T.px(x + i, y0 + j, o.trim && j < 2 ? at(Gd, 2.5 + (i > w / 2 ? 0.8 : 0)) : o.trim && j === len - 1 ? at(Gd, 2) : at(R, tt)); } }
  if (o.rod) { T.rect(x - 2, y0 - 2, w + 4, 2, at(Wd, 2.6)); T.px(x - 3, y0 - 2, at(Gd, 3)); T.px(x + w + 2, y0 - 2, at(Gd, 3)); T.px(x - 3, y0 - 1, at(Gd, 2)); T.px(x + w + 2, y0 - 1, at(Gd, 2)); }
  if (o.bell) bell(T, x + Math.floor(w / 2), y0 + 5, Gd, o.bd ?? 0); }
export function chainV(T, x, y0, y1, R = Ir, b = 3) { for (let j = 0; j < y1 - y0; j++) { const k = Math.floor(j / 3) % 2, y = y0 + j; if (k === 0) { if (j % 3 === 0) T.px(x, y, at(R, b + 1)); else if (j % 3 === 1) { T.px(x - 1, y, at(R, b - 1)); T.px(x + 1, y, at(R, b + 1)); } else T.px(x, y, at(R, b)); } else { T.px(x, y, at(R, b + (j % 3 === 1 ? 0.6 : -0.4))); T.px(x + 1, y, at(R, b - 1.4)); } } }
// a flame: wide at the base, a point on top, four bands
export function flame(T, cx, yb, h, w = 3) { for (let j = 0; j < h; j++) { const t = j / h, hw = Math.max(0, Math.round(w * Math.sin(Math.pow(1 - t, 0.75) * Math.PI * 0.5 + 0.0) * (t < 0.15 ? 0.7 : 1) - t * 1.2)); for (let i = -hw; i <= hw; i++) { const d = Math.abs(i) / Math.max(1, hw), band = d < 0.35 && t < 0.6 ? 4 : d < 0.7 && t < 0.8 ? 3 : t < 0.9 ? 2 : 1; T.px(cx + i, yb - 1 - j, at(Fl, band - (j > h - 3 ? 0.5 : 0))); } } }
export function lamp(T, x, y, o = {}) { const s = o.s ?? 1; chainV(T, x, y - (o.len ?? 10), y, Ir, 3); T.rect(x - 3, y, 7, 2, at(Ir, 2.8)); for (let j = 0; j < 7; j++) for (let i = -2; i <= 2; i++) T.px(x + i, y + 2 + j, Math.abs(i) === 2 || j === 6 ? at(Ir, 2 + (i > 0 ? 1 : 0)) : at(Fl, 2 + (Math.abs(i) < 1 && j > 1 && j < 5 ? 1.8 : 0.6))); T.rect(x - 2, y + 9, 5, 1, at(Ir, 1.6)); }
export function cask(T, cx, yb, w, h, R = Wd, base = 3, o = {}) { const x0 = Math.round(cx - w / 2); for (let j = 0; j < h; j++) { const t = j / (h - 1), bulge = Math.sin(t * Math.PI) * 1.4, hw = w / 2 - 1.5 + bulge * 0.7; for (let i = Math.round(-hw); i <= Math.round(hw); i++) { const u = i / hw; let tt = base + (u > 0.4 ? 0.9 : u < -0.5 ? -1 : 0); if (Math.abs(u) > 0.92) tt -= 1; if (hash(i + 20, j >> 1, 5) < 0.1) tt -= 0.7; if (j === 0) tt = base + 0.6; T.px(cx + i, yb - h + j, at(R, tt)); } if (j === Math.round(h * 0.2) || j === Math.round(h * 0.78)) { const hw2 = Math.round(w / 2 - 1.5 + Math.sin(t * Math.PI) * 1); for (let i = -hw2; i <= hw2; i++) T.px(cx + i, yb - h + j, at(Ir, 2 + (i > 0 ? 1 : 0))); } } }
export function helm(T, cx, y, o = {}) { const R = o.R || Ste, b = o.b ?? 2; for (let j = 0; j < 9; j++) { const hw = j < 2 ? 2 + j : j < 7 ? 4 : 3; for (let i = -hw; i <= hw; i++) { let t = b + (i > 1 ? 1.4 : i < -2 ? -1 : 0.2); if (j === 5 && Math.abs(i) < 3) t = 0; else if (j === 4 && Math.abs(i) < 3 && !o.open) t = b - 1; if (j === 0) t = b + 1; T.px(cx + i, y + j, at(R, t)); } } if (o.plume) for (let j = 0; j < 7; j++) for (let i = 0; i < 3; i++) T.px(cx - 1 + i + Math.round(j * 0.3), y - 1 - j + (i === 2 ? 2 : 0), at(o.plume, 2 + (i === 2 ? 1 : 0) - (j < 2 ? 1 : 0))); }
export function brazier(T, cx, yb, o = {}) { const s = o.s ?? 1; for (let j = 0; j < 8; j++) { const hw = 4 + (j < 4 ? 0 : 0) - Math.floor(j / 3.2) * 0; if (j < 5) { for (let i = -5 + Math.floor(j * 0.2); i <= 5 - Math.floor(j * 0.2); i++) T.px(cx + i, yb - 12 + j, at(Ir, 2 + (i > 1 ? 1.4 : 0) + (j === 0 ? 0.8 : 0))); } else T.px(cx - 1, yb - 12 + j, at(Ir, 2.2)), T.px(cx, yb - 12 + j, at(Ir, 2.2)), T.px(cx + 1, yb - 12 + j, at(Ir, 3)); }
  T.rect(cx - 4, yb - 3, 9, 1, at(Ir, 2.4)); T.px(cx - 4, yb - 2, at(Ir, 2)); T.px(cx + 4, yb - 2, at(Ir, 2)); T.px(cx - 3, yb - 1, at(Ir, 2)); T.px(cx + 3, yb - 1, at(Ir, 2)); flame(T, cx, yb - 12, o.h ?? 11, 3); }
// a crenellated parapet run along the bottom of a band: merlon w, gap g, height h
export function crenels(T, yb, mw, gap, h, R, base, o = {}) { const per = mw + gap, sd = o.seed || 2; for (let x = 0; x < W; x++) { const k = Math.floor(x / per), lx = x % per, inM = lx < mw; const top = inM ? yb - h : yb - Math.round(h * 0.45) + 0;
    for (let y = top; y < yb; y++) { const ly = y - top; let t = base + (inM && lx >= mw - 2 ? 0.8 : 0) + (hash(k, 1, sd) < 0.25 ? -0.7 : 0); if (y === top) t = base + 1.6; else if (inM && lx === 0) t = base - 1.2; else if (inM && lx === mw - 1) t = base - 0.6 + 0.0; else if (!inM && y === top + 1) t = base - 1; else if (hash(x >> 1, y >> 1, sd + 7) < 0.08) t -= 1; if (o.courses && (y - yb) % o.courses === 0 && inM) t = base - 1.5; T.px(x, y, at(R, t)); } } }
// a thick stroke along a polyline of points (timber braces, curved ribs); lit on the upper right
export function stroke(T, pts, th, R, base) { const h = th / 2; for (const [x, y] of pts) T.rect(Math.round(x - h), Math.round(y - h), th, th, at(R, base - 1.2));
  for (const [x, y] of pts) T.rect(Math.round(x - h + 1), Math.round(y - h), th - 1, th - 1, at(R, base));
  for (const [x, y] of pts) T.rect(Math.round(x - h + 2), Math.round(y - h), Math.max(1, th - 3), 1, at(R, base + 1.3)); }
export function armourStand(T, cx, yb, o = {}) { const R = o.R || Ste, b = o.b ?? 2, S = (x, y, c) => T.px(cx + x, yb + y, c), sh = (i, w, v = 0) => at(R, b + (i > w * 0.25 ? 1.2 : i < -w * 0.5 ? -1 : 0) + v);
  for (let i = -7; i <= 7; i++) { S(i, -1, at(Wd, 1.6)); S(i, -2, at(Wd, i > 0 ? 2.8 : 2)); }
  for (const sx of [-1, 1]) for (let j = 0; j < 20; j++) for (let i = 1; i <= 4; i++) S(sx * i - (sx > 0 ? 1 : 0), -3 - j, sh(sx * i - (sx > 0 ? 1 : 0), 4, j % 9 === 0 ? 0.7 : 0));
  for (let j = 0; j < 10; j++) { const hw = 6 + Math.floor(j / 3); for (let i = -hw; i <= hw; i++) S(i, -24 - j, Math.abs(i) < 1 ? at(R, b - 1.5) : sh(i, hw, j === 9 ? 0.6 : 0)); }
  for (let j = 0; j < 18; j++) { const hw = 7 - (j > 12 ? Math.floor((j - 12) / 2) : 0) + (j < 3 ? -1 : 0); for (let i = -hw; i <= hw; i++) S(i, -34 - j, i === 0 && j > 2 ? at(R, b - 1.4) : sh(i, hw, (j < 2 ? 0.8 : 0) + (i > 2 && j > 4 && j < 9 ? 0.6 : 0))); }
  for (const sx of [-1, 1]) { for (let j = 0; j < 17; j++) for (let i = 0; i < 3; i++) S(sx * 10 + i - 1, -48 + j, sh(sx * 9 + i, 3)); T.ellipse(cx + sx * 9, yb - 49, 4, 3, (x, y, u, v) => at(R, b + (u > 0.1 && v < 0.2 ? 1.5 : v > 0.3 ? -1 : 0.4))); }
  helm(T, cx, yb - 61, { R, b, plume: o.plume, open: o.open }); if (o.spear) spear(T, cx + 14, yb - 76, yb - 2, { hs: 8, thin: true, b: 2.4, hb: b }); }
// a straight thick blade/rod between two points (crossed swords, hammer shafts): 2 wide, lit right
export function rod(T, x0, y0, x1, y1, R, b, th = 2) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; for (let t = 0; t < th; t++) T.px(Math.round(x) + t, Math.round(y), at(R, b + (t === th - 1 ? 1.2 : t === 0 ? -0.5 : 0.3))); } }
// relief: a mask (Tx, any non-zero = solid) turned into carved stone: lit edges to the upper right, a drop shadow to the lower left
export function relief(T, M, x0, y0, R, base, o = {}) { const on = (x, y) => (M.get(x, y) ? 1 : 0);
  for (let y = 0; y < M.h; y++) for (let x = 0; x < W; x++) { if (!on(x, y)) { if (on(x + 1, y - 1) && !on(x, y)) T.px(x0 + x, y0 + y, at(R, base - 2.2)); continue; }
    let t = base + (o.d ? o.d(x, y) : 0); if (!on(x, y - 1) || !on(x + 1, y)) t += 1.2; else if (!on(x - 1, y)) t -= 0.7; T.px(x0 + x, y0 + y, at(R, t)); } }
// for silhouettes: a lit rim on every edge that faces up or to the right (one light, upper right)
export function rimLight(T, d = 1) { const src = new Uint32Array(T.d), A = (x, y) => (T.get(x, y) >>> 24); const out = []; for (let y = 0; y < T.h; y++) for (let x = 0; x < W; x++) { const c = src[y * W + x]; if (!(c >>> 24)) continue; if (!A(x, y - 1) || !A(x + 1, y)) out.push([x, y, lit(c, d)]); } for (const [x, y, c] of out) T.d[y * W + x] = c; }
// clear everything above a profile y(x)
export const cutAbove = (T, fn) => { for (let x = 0; x < W; x++) { const t = fn(x); for (let y = 0; y < t; y++) T.d[y * W + x] = 0; } };

// ================= round 2: cleaner masonry and boards for the strips that sit behind the castle's own 8 px courses
const TAU = Math.PI * 2;
// masonry in 8 px courses (the castle's own course; parallax is never coarser): bw x 8 stones in half-bond, a lit top row, a mortar
// foot and left joint, three tones per stone and chips as small clusters (never a speckle). o.mask(x, y) clips it to a shape.
export function bricks8(T, x0, y0, x1, y1, R, base, o = {}) { const bw = o.bw || 16, bh = 8, n = W / bw, sd = o.seed || 1, vary = o.vary ?? 1, chip = o.chip ?? 0.14, mask = o.mask;
  for (let y = y0; y < y1; y++) { const r = Math.floor((y - y0) / bh), ry = (y - y0) % bh, off = (r & 1) ? bw / 2 : 0;
    for (let x = x0; x < x1; x++) { if (mask && !mask(x, y)) continue; const q = (x + off) % W, bx = Math.floor(q / bw), lx = q % bw, hv = hash(bx % n, r, sd); let t = base + (hv < 0.22 ? -1 : hv > 0.8 ? 1 : 0) * vary;
      if (ry === bh - 1 || lx === 0) t = base - 2; else if (ry === 0) t = base + 1; else if (lx === bw - 1) t = base - 0.8;
      else if (hash(bx % n, r, sd + 5) < chip && lx >= 3 && lx <= 5 && ry >= 2 && ry <= 3) t -= 1; else if (hash(bx % n, r, sd + 6) < chip * 0.5 && lx >= bw - 6 && lx <= bw - 3 && ry >= 1 && ry <= 2) t += 0.8;
      T.px(x, y, at(R, t)); } } }
// oak boards with grain that runs WITH the board: vertical boards (hz false) or horizontal ones. pw is the board's width; the grain is
// wavy bands in three tones, knots are small rings, butt joints (o.len) are a dark line over a lit one. Seamless in x when pw divides 512.
export function oak(T, x0, y0, x1, y1, R, base, o = {}) { const pw = o.pw || 16, sd = o.seed || 3, hz = !!o.hz, len = o.len || 0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const a = hz ? y - y0 : x, b = hz ? x : y - y0, k = Math.floor(a / pw), u = a % pw, hv = hash(k, 1, sd);
    let t = base + (hv < 0.25 ? -0.8 : hv > 0.75 ? 0.8 : 0), wob = hz ? Math.sin(TAU * 4 * (b / W) + k * 2.3) : Math.sin((b + k * 17) * 0.045);
    const g = Math.sin((u + 1.7 * wob) * (0.62 + hv * 0.22) + k * 2.1); t += g > 0.5 ? 0.9 : g < -0.55 ? -0.9 : 0;
    if (u === 0) t = base - 2; else if (u === pw - 1) t -= 0.9; else if (u === 1) t += 0.7;
    if (len) { const j = hz ? 0 : (b + k * 29 + sd * 11) % len; if (!hz) { if (j === 0) t = base - 2; else if (j === 1) t = base + 0.8; } }
    T.px(x, y, at(R, t)); }
  if (o.knots !== false) { const knot = (cx, cy) => { if (cx < x0 + 2 || cx > x1 - 3 || cy < y0 + 2 || cy > y1 - 3) return; T.px(cx, cy, at(R, base - 2)); T.px(cx + 1, cy, at(R, base - 2)); T.px(cx, cy + 1, at(R, base - 1.4)); T.px(cx + 1, cy + 1, at(R, base - 1.4));
      for (const [dx, dy] of [[-1, 0], [-1, 1], [2, 0], [2, 1], [0, -1], [1, -1], [0, 2], [1, 2]]) T.px(cx + dx, cy + dy, at(R, base - 0.9)); };
    if (hz) { for (let k = 0; k * pw < y1 - y0; k++) if (hash(k, 7, sd) < (o.knotP ?? 0.4)) knot(6 + Math.floor(hash(k, 9, sd) * (W - 12)), y0 + k * pw + 3 + Math.floor(hash(k, 8, sd) * (pw - 7))); }
    else for (let k = Math.floor(x0 / pw); k * pw < x1; k++) if (hash(k, 7, sd) < (o.knotP ?? 0.4)) knot(k * pw + 3 + Math.floor(hash(k, 8, sd) * (pw - 7)), y0 + 6 + Math.floor(hash(k, 9, sd) * Math.max(1, y1 - y0 - 12))); } }
// a stone coping course 8 high (cornice, plinth) as plain bands: lit lip, face, shadow
export const plinth8 = (T, y, R, b) => { for (let j = 0; j < 8; j++) for (let x = 0; x < W; x++) T.px(x, y + j, at(R, [b + 1.6, b + 0.8, b, b, b - 0.6, b - 0.6, b - 1.4, b - 2][j] + (j === 4 && (x % 32) < 2 ? -0.8 : 0))); };
// a flanged mace stood haft-down: a 2 px ash haft and a 6 px iron head (ball with a flange at the crown)
export function mace(T, x, y0, y1, o = {}) { const b = o.b ?? 2, I = o.I ?? Ir;
  for (let y = y0 + 6; y < y1; y++) { T.px(x, y, at(Wd, b - 0.6)); T.px(x + 1, y, at(Wd, b + 0.8)); }
  const rows = o.v ? ['.aabb.', 'abbbbc', 'abbbbc', 'abbbbc', '.abbc.', '..ac..', '..ac..'] : ['a.aa.a', 'abbbbc', 'abbbbc', 'abbbbc', 'abbbbc', '.abbc.', '..aa..'];
  spr(T, x - 2, y0, rows, { a: at(I, 1.2), b: at(I, 2.8), c: at(I, 4.2) }); }
// a long timber rail (clamp rail of a weapon rack): lit top, shadowed under, iron staples every so often
export function rail(T, x0, x1, y, th = 3, b = 1.8) { for (let j = 0; j < th; j++) for (let x = x0; x < x1; x++) T.px(x, y + j, at(Wd, j === 0 ? b + 1.4 : j === th - 1 ? b - 1.4 : b)); }
// a low timber foot-board the weapons stand in: plank face with joints, lit lip
export function footBoard(T, x0, x1, y0, y1, b = 1) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { let t = b; if (y === y0) t = b + 1.6; else if (y === y0 + 1) t = b + 0.5; else if (y === y1 - 1) t = b - 1.4; else if ((x - x0) % 14 === 0) t = b - 1.4; T.px(x, y, at(Wd, t)); } }
