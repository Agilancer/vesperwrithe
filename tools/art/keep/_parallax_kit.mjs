// The Keep's parallax kit: a 512-wide canvas that wraps in x, ramp lookups, 8 px-course ashlar, lancet and round arches with
// voussoirs, leaded glass, hanging cloth, a cast shadow, banded light pools and the small furniture the strips are built from.
// Self-contained on purpose (only px.mjs and palette.mjs): master ramps only, one light from the upper right, hard bands.
import { Img, hash as H0, bayer } from '../px.mjs';
import { ENV as E, ZOMBIE as Z, HERO as HP } from '../palette.mjs';
export { Img, bayer, E, Z, HP };
export const W = 512;
const mod = (x) => ((Math.floor(x) % W) + W) % W;
export const hash = (x, y = 0, s = 0) => H0(mod(x), y, s);
export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
export const at = (R, i) => R[cl(Math.round(i), 0, R.length - 1)];
export const Dp = E.deep, St = E.stone, Hl = E.hall, Wd = E.wood, Ir = E.iron, Sk = E.sky, CP = E.carpet, Gd = E.gold, Fl = E.flame, Ea = E.earth, Bz = E.bronze, Wx = E.wax, Ste = HP.steel, Lt = HP.leather, Bn = Z.bone, Gl = E.glass, GR = E.glassR, GG = E.glassG, Mi = E.mist, Cl = E.cloud, Mb = E.marble, Pl = Z.helm, Rg = Z.ragB;
const WH = new Map(); for (const R of [Dp, St, Hl, Wd, Ir, Sk, CP, Gd, Fl, Ea, Bz, Wx, Ste, Pl, Lt, Rg, Bn, Gl, GR, GG, Mi, Cl, Mb, E.moon, Z.hair, HP.hair, HP.skin, HP.scarf, HP.coat]) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
export const lit = (c, d) => { const w = WH.get(c); if (!w) return c; return w[0][cl(w[1] + d, 0, w[0].length - 1)]; };

export class Tx extends Img {
  constructor(h) { super(W, h); }
  px(x, y, c) { x = mod(x); y = Math.floor(y); if (y >= 0 && y < this.h) this.d[y * W + x] = c; return this; }
  get(x, y) { return y >= 0 && y < this.h ? this.d[y * W + mod(x)] : 0; }
  rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, c); return this; }
  poly(pts, c) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } const f = typeof c === 'function' ? c : null;
    for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(this.h - 1, Math.ceil(y1)); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.px(x, y, f ? f(x, y) : c); } return this; }
  // alter every opaque pixel in a box by fn(c, x, y)
  map(x0, y0, x1, y1, fn) { for (let y = Math.max(0, y0 | 0); y < Math.min(this.h, y1 | 0); y++) for (let x = x0 | 0; x < (x1 | 0); x++) { const xx = mod(x), c = this.d[y * W + xx]; if (c >>> 24) this.d[y * W + xx] = fn(c, x, y); } }
  // lay another strip (layer) over this one with a soft cast shadow (to the lower left: the light is upper right) on what it covers
  lay(L, o = {}) { const dx = o.dx ?? -2, dy = o.dy ?? 2, d = o.d ?? 1;
    if (d) for (let y = 0; y < this.h; y++) for (let x = 0; x < W; x++) { if (!(L.d[y * W + x] >>> 24)) continue; const X = mod(x + dx), Y = y + dy; if (Y < 0 || Y >= this.h) continue; if (L.d[Y * W + X] >>> 24) continue; const c = this.d[Y * W + X]; if (c >>> 24) this.d[Y * W + X] = lit(c, -d); }
    for (let i = 0; i < L.d.length; i++) if (L.d[i] >>> 24) this.d[i] = L.d[i]; return this; }
}
export const fillRows = (T, y0, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) T.px(x, y, fn(x, y)); };

// ---- light
export function pool(T, cx, cy, rx, ry, steps = 3, o = {}) { T.map(cx - rx, cy - ry, cx + rx + 1, cy + ry + 1, (c, x, y) => { let d = Math.hypot((x + 0.5 - cx) / rx, (y + 0.5 - cy) / ry); if (o.under && y > cy) d *= 1 + (y - cy) / ry * 0.35; if (d >= 1) return c;
  const t = (1 - d) * steps + (bayer(x, y) - 0.5) * (o.dither ?? 0.9), k = Math.floor(t + 0.001); return k <= 0 ? c : lit(c, Math.min(steps, k) * (o.up ?? 1)); }); }
export const shade = (T, x0, y0, x1, y1, d = 1, mask) => T.map(x0, y0, x1, y1, (c, x, y) => (mask && !mask(x, y) ? c : lit(c, -d)));
// banded fall-off: the top (or bottom) edge sinks into the dark
export const sink = (T, y0, y1, steps, fromTop = true) => { for (let k = 0; k < steps; k++) { const h = Math.round((y1 - y0) / (steps * 2.4) * (steps - k)); const ya = fromTop ? y0 : y1 - h; T.map(0, ya, W, ya + h, (c, x, y) => (bayer(x, y) < 0.5 || k === steps - 1 ? lit(c, -1) : c)); } };

// ---- masonry in courses of bh px (8: the castle's own), blocks of varied length, running bond, one tone per block, a lit top edge,
// a dark bed joint and a dark left joint. Every course is exactly W wide so it wraps.
const LAY = new Map();
function layRow(r, sd, ws, tight) { const key = `${r}|${sd}|${ws}`; if (LAY.has(key)) return LAY.get(key);
  const prev = r > 0 ? layRow(r - 1, sd, ws) : null; let best = null;
  for (let trial = 0; trial < 24; trial++) { const seq = []; let x = 0, i = 0; while (x < W) { let w = ws[Math.floor(hash(r, i + trial * 31, sd) * ws.length)]; if (x + w > W - 10) w = W - x; seq.push(w); x += w; i++; }
    const off = Math.floor(hash(r, 99 + trial, sd) * W), joints = []; let a = off; for (const w of seq) { joints.push(a % W); a += w; }
    let ok = true; if (prev) for (const j of joints) for (const p of prev.joints) { const dd = Math.abs(j - p); if (Math.min(dd, W - dd) < 6) ok = false; }
    best = { seq, off, joints }; if (ok) break; }
  const own = new Int16Array(W), lx = new Int16Array(W), bw = new Int16Array(W); let a = best.off, k = 0;
  for (const w of best.seq) { for (let j = 0; j < w; j++) { const xx = (a + j) % W; own[xx] = k; lx[xx] = j; bw[xx] = w; } a += w; k++; }
  const res = { own, lx, bw, joints: best.joints }; LAY.set(key, res); return res; }
export function ashlar(T, x0, y0, x1, y1, R, base, o = {}) { const bh = o.bh || 8, sd = o.seed || 1, ws = o.ws || [16, 24, 24, 32, 40], v = o.v ?? 1;
  for (let y = y0; y < y1; y++) { const r = Math.floor((y - y0) / bh), ry = (y - y0) % bh, L = layRow(r, sd, ws);
    for (let x = x0; x < x1; x++) { const xx = mod(x), k = L.own[xx], lx = L.lx[xx], hv = hash(k, r, sd + 7); let t = base + (hv < 0.2 ? -1 : hv > 0.84 ? 1 : 0) * v;
      if (o.fn) t += o.fn(x, y, k, r) || 0;
      if (ry === bh - 1) t = base - 2; else if (lx === 0) t = base - 2 + (hv > 0.5 ? 0.6 : 0); else if (ry === 0) t += 1;
      else if (hv > 0.9 && lx > 3 && lx < L.bw[xx] - 5 && ry >= 2 && ry <= 4 && lx % L.bw[xx] < 4) t -= 1;       // a chipped corner: one 4 x 3 cluster
      T.px(x, y, at(R, t)); } } }
// small-brick masonry (kitchens, ovens): courses bh tall, bricks bw wide, half-bond
export function bricks(T, x0, y0, x1, y1, R, base, o = {}) { const bw = o.bw || 12, bh = o.bh || 4, sd = o.seed || 1;
  for (let y = y0; y < y1; y++) { const r = Math.floor((y - y0) / bh), ry = (y - y0) % bh, off = (r & 1) ? bw / 2 : 0; for (let x = x0; x < x1; x++) { const q = (x + off) % W, bx = Math.floor(q / bw), lx = q % bw, hv = hash(bx, r, sd); let t = base + (hv < 0.22 ? -1 : hv > 0.8 ? 1 : 0);
    if (ry === bh - 1 || lx === 0) t = base - 2; else if (ry === 0) t += 1; T.px(x, y, at(R, t)); } } }
// oak boards, vertical, pw wide: a dark joint, a lit edge, grain in short strokes (two per board, never speckle)
export function boards(T, x0, y0, x1, y1, R, base, o = {}) { const pw = o.pw || 8, sd = o.seed || 3;
  for (let x = x0; x < x1; x++) { const k = Math.floor(mod(x) / pw), lx = mod(x) % pw, hv = hash(k, 1, sd); for (let y = y0; y < y1; y++) { let t = base + (hv < 0.25 ? -1 : hv > 0.75 ? 1 : 0);
    if (lx === 0) t = base - 2; else if (lx === pw - 1) t += 1; else { const gx = 2 + Math.floor(hash(k, 5, sd) * (pw - 4)), gy = Math.floor(hash(k, 6, sd) * 24); if (lx === gx && ((y - y0 + gy) % 24) < 7) t -= 1; }
    T.px(x, y, at(R, t)); } } }
export function planksH(T, x0, y0, x1, y1, R, base, o = {}) { const ph = o.ph || 8, sd = o.seed || 3;
  for (let y = y0; y < y1; y++) { const k = Math.floor((y - y0) / ph), ly = (y - y0) % ph, hv = hash(k, 2, sd); for (let x = x0; x < x1; x++) { let t = base + (hv < 0.25 ? -1 : hv > 0.75 ? 1 : 0);
    if (ly === ph - 1) t = base - 2; else if (ly === 0) t += 1; else { const gy = 2 + Math.floor(hash(k, 5, sd) * (ph - 4)); if (ly === gy && ((mod(x) + Math.floor(hash(k, 6, sd) * 40)) % 40) < 12) t -= 1; }
    T.px(x, y, at(R, t)); } } }
// a horizontal timber: lit top edge, dark underside, grain strokes
export function beam(T, x0, y0, x1, th, R = Wd, base = 3, o = {}) { for (let y = 0; y < th; y++) for (let x = x0; x < x1; x++) { let t = base; if (y === 0) t = base + 1; else if (y === th - 1) t = base - 2; else if (y > th * 0.6) t = base - 1; else if (th > 4 && y === 2 && ((mod(x) >> 3) + (o.s || 0)) % 5 === 1) t = base - 1; T.px(x, y0 + y, at(R, t)); } }
export function post(T, x0, y0, y1, w, R = Wd, base = 3) { for (let x = 0; x < w; x++) for (let y = y0; y < y1; y++) { let t = base; if (x === 0) t = base - 1; else if (x >= w - 1) t = base + 1; else if (x > w * 0.55) t = base + 1; else if (w > 4 && x === 2 && (y >> 3) % 4 === 1) t = base - 1; T.px(x0 + x, y, at(R, t)); } }
export const strap = (T, x0, y0, x1, y1, R = Ir, base = 2) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(R, y === y0 ? base + 1.5 : y === y1 - 1 ? base - 1.5 : base)); };
// a stout diagonal or straight timber between two points, w px thick, lit on the upper right
export function brace(T, x0, y0, x1, y1, w, R = Wd, base = 3) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5), dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1; let nx = -dy / L, ny = dx / L; if (nx - ny < 0) { nx = -nx; ny = -ny; }
  for (let i = 0; i <= n; i++) { const x = x0 + dx * i / n, y = y0 + dy * i / n; for (let s = -w / 2; s <= w / 2; s += 0.5) { const u = (s + w / 2) / w; T.px(Math.round(x + nx * s), Math.round(y + ny * s), at(R, base + (u > 0.7 ? 1 : u < 0.25 ? -1 : 0))); } } }
export const stroke = (T, pts, th, R, base) => { const h = th / 2; for (const [x, y] of pts) T.rect(Math.round(x - h), Math.round(y - h), th, th, at(R, base - 1)); for (const [x, y] of pts) T.rect(Math.round(x - h + 1), Math.round(y - h), th - 1, th - 1, at(R, base)); for (const [x, y] of pts) T.rect(Math.round(x - h + 2), Math.round(y - h), Math.max(1, th - 3), 1, at(R, base + 1)); };
// a thin line of a given ramp tone between two points
export function wire(T, x0, y0, x1, y1, c) { T.line(x0, y0, x1, y1, c); }

// ---- arches: predicates are exact; the ring paints voussoirs (alternating stones, a dark joint on their left / lower edge, a lit rim up and right)
export const lancet = (cx, ys, hw, o = 0) => (x, y) => { const dx = x + 0.5 - cx; if (Math.abs(dx) >= hw + o) return false; if (y + 0.5 >= ys) return true; const c = dx < 0 ? cx + hw : cx - hw; return Math.hypot(x + 0.5 - c, y + 0.5 - ys) < 2 * hw + o; };
export const roundArch = (cx, ys, hw, o = 0) => (x, y) => { const dx = x + 0.5 - cx; if (Math.abs(dx) >= hw + o) return false; if (y + 0.5 >= ys) return true; return Math.hypot(dx, y + 0.5 - ys) < hw + o; };
export const segArch = (cx, ys, hw, rise, o = 0) => (x, y) => { const dx = x + 0.5 - cx; if (Math.abs(dx) >= hw + o) return false; if (y + 0.5 >= ys) return true; const e = (ys - y - 0.5) / (rise + o); return e < 1 && Math.abs(dx) < (hw + o) * Math.sqrt(Math.max(0, 1 - e * e)); };
export const rect = (x0, y0, x1, y1) => (x, y) => x >= x0 && x < x1 && y >= y0 && y < y1;
export const inside = (T, pred, x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (pred(x, y)) T.px(x, y, fn(x, y)); };
// the ring of stones round an opening (kind 'lancet' | 'round'), t thick, the jambs coursed down to y1
export function ring(T, kind, cx, ys, hw, t, y1, R, base, o = {}) { const inner = kind === 'lancet' ? lancet(cx, ys, hw) : roundArch(cx, ys, hw), outer = kind === 'lancet' ? lancet(cx, ys, hw, t) : roundArch(cx, ys, hw, t), oc = kind === 'lancet' ? lancet(cx, ys, hw, 1) : roundArch(cx, ys, hw, 1), n = o.n ?? (kind === 'lancet' ? 6 : 8);
  const kOf = (x, y) => { const dx = x + 0.5 - cx; if (y + 0.5 >= ys) return 100 + Math.floor((y - ys) / 8) * 2 + (dx > 0 ? 1 : 0); const c = kind === 'round' ? cx : (dx < 0 ? cx + hw : cx - hw), a = Math.atan2(ys - y - 0.5, x + 0.5 - c); return Math.floor((a + 7) / (Math.PI / 2 / n * (kind === 'round' ? 1 : 1.0))) * 2 + (dx > 0 ? 1 : 0); };
  for (let y = Math.floor(ys - hw * 2 - t - 2); y < y1; y++) for (let x = Math.floor(cx - hw - t - 1); x <= Math.ceil(cx + hw + t); x++) { if (!outer(x, y) || inner(x, y)) continue; if (y + 0.5 >= ys && y >= y1) continue;
    const k = kOf(x, y); let tn = base + ((k >> 1) % 2 ? -0 : 0) + (hash(k, 3, o.seed || 4) < 0.3 ? -1 : hash(k, 3, o.seed || 4) > 0.8 ? 1 : 0); const dxl = x + 0.5 - cx, up = y + 0.5 < ys;
    if (kOf(x - 1, y) !== k && outer(x - 1, y) && !inner(x - 1, y)) tn = base - 2; else if (y + 0.5 >= ys && (y - ys) % 8 === 7) tn = base - 2; else if (!oc(x, y)) tn += (dxl > 0 || up) && (y < ys + 4) ? 1 : 0; else if (inner(x - 1, y) || inner(x, y + 1)) tn -= 1;
    T.px(x, y, at(R, tn)); } }
export const apexY = (kind, ys, hw) => (kind === 'lancet' ? ys - Math.sqrt(3) * hw : ys - hw);

// ---- glass: a leaded diamond quarry field, banded by the light (lit upper right), the leads dark; fn may swap a pane's ramp
export function quarry(T, pred, x0, y0, x1, y1, R, base, o = {}) { const p = o.p || 8, sd = o.seed || 5;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (pred && !pred(x, y)) continue; const a = (x + y) % p, b = ((x - y) % p + p) % p, ca = Math.floor((x + y) / p), cb = Math.floor((x - y) / p); let c; const hv = hash(ca * 7 + cb, 2, sd);
    if (a === 0 || b === 0) c = at(Ir, 1); else { let t = base + (hv < 0.2 ? -1 : hv > 0.82 ? 1 : 0) + (o.light ? o.light(x, y) : 0); if (a >= p - 2 && b >= 1 && b <= 2) t += 0; if (a === p - 1 || b === 1) t += 0; const ramp = o.pick ? o.pick(x, y, ca, cb) || R : R; c = at(ramp, t); }
    T.px(x, y, c); } }
// ---- cloth: folds of 4 to 7 px in three tones lit on the right, wavering by a pixel; hem 'swallow' | 'straight' | 'points' | 'scallop' | 'tatter'
export function drape(T, x, y0, w, h, R, base, o = {}) { const sd = o.seed || 2, fw = o.fw || 5, hem = o.hem || 'swallow', tail = o.tail ?? Math.round(w * 0.42);
  const fold = (i, j) => { const sway = Math.round(Math.sin(j / (o.sw || 26) + sd) * 1.2), q = ((i + sway + 100 * fw) % fw) / fw; return q < 0.22 ? -1 : q > 0.66 ? 1 : 0; };
  const len = (i) => { const u = (i + 0.5) / w; if (hem === 'swallow') return h - Math.round(tail * (1 - Math.abs(u * 2 - 1))); if (hem === 'points') return h - Math.round(tail * Math.abs(Math.sin(u * Math.PI * (o.pts || 3)))); if (hem === 'scallop') return h - Math.round(tail * (0.5 - 0.5 * Math.cos(u * Math.PI * 2 * (o.pts || 3)))); if (hem === 'tatter') return h - Math.floor(hash(i + x, 9, sd) * 5) * 2 - (Math.floor(i / 3) % 4 === 1 ? 5 : 0); if (hem === 'pennon') return Math.max(3, Math.round(h * (1 - u))); return h; };
  const dev = o.dev; const info = [];
  for (let i = 0; i < w; i++) { const L = len(i); for (let j = 0; j < L; j++) { let f = fold(i, j), rr = R, b = base; if (dev) { const d = dev(i, j, w, h, L); if (d) { rr = d[0]; b = d[1]; } }
      let t = b + f; if (j === 0) t = b - 1.4; else if (i === w - 1) t += 0; if (o.trim && (j === 1 || j === 2)) { rr = Gd; t = (j === 1 ? 3.2 : 2.2) + f * 0.5; } if (o.trim && j === L - 1) { rr = Gd; t = 2; } if (o.trim && o.sides && (i === 0 || i === w - 1)) { rr = Gd; t = i ? 3 : 1.6; }
      if (j >= L - 1 && !o.trim) t -= 1; T.px(x + i, y0 + j, at(rr, t)); } }
  if (o.rod) { const rx0 = x - 2, rx1 = x + w + 2; for (let i = rx0; i < rx1; i++) { T.px(i, y0 - 3, at(Wd, 3.8)); T.px(i, y0 - 2, at(Wd, 3)); T.px(i, y0 - 1, at(Wd, 1.4)); } for (const ex of [rx0 - 1, rx1]) { T.rect(ex, y0 - 4, 2, 4, at(Gd, 3)); T.px(ex + 1, y0 - 4, at(Gd, 4)); } } }
// ---- small things, drawn upright, lit from the right. A grid of letters per sprite, pal maps a letter to a colour.
export function spr(T, x, y, rows, pal) { rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c) T.px(x + i, y + j, c); } }); }
export function bell(T, cx, y, R = Gd, d = 0) { spr(T, cx - 4, y, ['....a....', '...abc...', '..abbbc..', '..abbbc..', '.abbbbcc.', '.abbbbcc.', 'abbbbbccc', 'aaaaaaaaa', '...aca...'], { a: at(R, 1 + d), b: at(R, 2.5 + d), c: at(R, 3.6 + d) }); }
export function chainV(T, x, y0, y1, R = Ir, b = 3) { for (let j = 0; j < y1 - y0; j++) { const k = Math.floor(j / 3) % 2, y = y0 + j; if (k === 0) { if (j % 3 === 0) T.px(x, y, at(R, b + 1)); else if (j % 3 === 1) { T.px(x - 1, y, at(R, b - 1)); T.px(x + 1, y, at(R, b + 1)); } else T.px(x, y, at(R, b)); } else { T.px(x, y, at(R, b + (j % 3 === 1 ? 0.6 : -0.4))); T.px(x + 1, y, at(R, b - 1.4)); } } }
// a flame: wide at the base, a point on top, banded
export function flame(T, cx, yb, h, w = 3) { for (let j = 0; j < h; j++) { const t = j / h, hw = Math.max(0, Math.round(w * Math.sin(Math.pow(1 - t, 0.75) * Math.PI * 0.5) * (t < 0.15 ? 0.7 : 1) - t * 1.2)); for (let i = -hw; i <= hw; i++) { const d = Math.abs(i) / Math.max(1, hw), band = d < 0.35 && t < 0.6 ? 3.4 : d < 0.7 && t < 0.8 ? 3 : t < 0.9 ? 2 : 1; T.px(cx + i, yb - 1 - j, at(Fl, band - (j > h - 3 ? 0.5 : 0))); } } }
// a wall torch: iron bracket reaching the wall, wrapped pitch head, a flame
export function torch(T, x, y, o = {}) { const h = o.h ?? 9; for (let j = 0; j < 10; j++) T.px(x, y + 6 + j, at(Ir, 3)); T.px(x + 1, y + 6, at(Ir, 4)); for (let i = -3; i <= 3; i++) T.px(x + i, y + 5, at(Ir, i > 0 ? 4 : 2)); T.rect(x - 2, y, 5, 5, at(Lt, 1.5)); T.rect(x + 1, y, 2, 5, at(Lt, 2.2)); T.px(x - 2, y + 2, at(Ir, 3)); T.px(x + 2, y + 2, at(Ir, 3)); flame(T, x, y, h, 3); }
// a hanging iron lamp: chain, cap, a cage of bars round a flame
export function lamp(T, x, y, o = {}) { chainV(T, x, y - (o.len ?? 10), y, Ir, 3); T.rect(x - 3, y, 7, 2, at(Ir, 2.8)); for (let j = 0; j < 7; j++) for (let i = -2; i <= 2; i++) T.px(x + i, y + 2 + j, Math.abs(i) === 2 || j === 6 ? at(Ir, 2 + (i > 0 ? 1 : 0)) : at(Fl, 2 + (Math.abs(i) < 1 && j > 1 && j < 5 ? 1.8 : 0.6))); T.rect(x - 2, y + 9, 5, 1, at(Ir, 1.6)); }
// a stone column shaft with its capital and base (lit on the right)
export function shaft(T, cx, y0, y1, w, R, base, o = {}) { const x0 = Math.round(cx - w / 2); for (let y = y0; y < y1; y++) for (let x = 0; x < w; x++) { const u = (x + 0.5) / w; T.px(x0 + x, y, at(R, base + (u < 0.16 ? -1 : u < 0.4 ? 0 : u < 0.66 ? 1 : u < 0.86 ? 2 : u < 0.94 ? 1 : 0))); }
  const mould = (ya, h, grow, tn) => { for (let j = 0; j < h; j++) for (let x = -grow; x < w + grow; x++) { const u = (x + grow) / (w + grow * 2); T.px(x0 + x, ya + j, at(R, base + tn + (j === 0 ? 1 : 0) + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0) - (j === h - 1 ? 1 : 0))); } };
  const cap = o.cap ?? 8, bs = o.base ?? 8; if (cap) { mould(y0, 2, 1, 1); mould(y0 + 2, 2, 2, 0); mould(y0 + 4, cap - 4, 3, 1); } if (bs) { mould(y1 - bs, 2, 2, 1); mould(y1 - bs + 2, bs - 4, 3, 0); mould(y1 - 2, 2, 4, 0); } }
// a heater shield (w wide, h tall), field ramp with an optional charge painter(T, x, y, w, h)
export function heater(T, cx, y0, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) { const t = j / (h - 1), hw = Math.round((w / 2) * (j < h * 0.45 ? 1 : Math.sqrt(Math.max(0.02, 1 - Math.pow((t - 0.45) / 0.55, 2))))); for (let i = -hw; i <= hw; i++) { const edge = Math.abs(i) >= hw || j === 0 || j === h - 1; let c; if (edge) c = at(o.rim || Gd, i > 0 || j === 0 ? 3 : 1.4); else { const f = o.f ? o.f(i, j, w, h) : null; c = f ? at(f[0], f[1]) : at(R, b + (i > hw * 0.45 ? 1 : i < -hw * 0.5 ? -1 : 0)); } T.px(cx + i, y0 + j, c); } } }
// a gargoyle-less scaffold for rim lights: a lit rim on every edge of an alpha silhouette that faces up or to the right
export function rimLight(T, d = 1) { const src = new Uint32Array(T.d), A = (x, y) => (T.get(x, y) >>> 24); const out = []; for (let y = 0; y < T.h; y++) for (let x = 0; x < W; x++) { const c = src[y * W + x]; if (!(c >>> 24)) continue; if (!A(x, y - 1) || !A(x + 1, y)) out.push([x, y, lit(c, d)]); } for (const [x, y, c] of out) T.d[y * W + x] = c; }
export const cutAbove = (T, fn) => { for (let x = 0; x < W; x++) { const t = Math.floor(fn(x)); for (let y = 0; y < Math.min(T.h, t); y++) T.d[y * W + x] = 0; } };
// the bottom of an opaque back wall: a skirting plinth resting on the floor line
export function plinth(T, y0, y1, R, base, o = {}) { for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) { const j = y - y0; let t = base; if (j === 0) t = base + 2; else if (j === 1) t = base + 1; else if (j === 2) t = base - 1; else if (y === y1 - 1) t = base - 1; else if (o.slab) { const q = (x + (((y - y0) / 8) | 0) * 24) % o.slab; if (q === 0) t = base - 2; } T.px(x, y, at(R, t)); } }
// a cornice or string-course: eight rows, lit on top, deep shadow under
export function cornice(T, y, R, b) { for (let j = 0; j < 8; j++) for (let x = 0; x < W; x++) T.px(x, y + j, at(R, [b + 1.6, b + 0.6, b - 0.4, b - 1, b - 1.6, b - 1.2, b - 2, b - 2.4][j] + (j === 3 && (x >> 2) % 2 ? -0.6 : 0))); }
