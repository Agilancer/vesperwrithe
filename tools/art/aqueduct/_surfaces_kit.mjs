// The Aqueduct's surface kit: painting on a square torus of any size S (64, 128 or 256). Everything wraps, so every piece is seamless.
// Master ramps only; one light from the upper right. Water is flat bands (dark, mid, glint) and thin falling threads, never a gradient.
import { Img, hash, rng } from '../px.mjs';
import { ENV as E, HERO as HP, ZOMBIE as Z } from '../palette.mjs';
import { idx } from '../env.mjs';
export { Img, hash, rng, idx, E, HP, Z };
export const ST = E.stone, DP = E.deep, WT = E.water, MS = E.mist, GL = E.glass, IC = E.ice, GR = E.grass, LF = E.leaf, WX = E.wax, MB = E.marble,
  IR = E.iron, WD = E.wood, BK = E.bark, VG = E.verdigris, BZ = E.bronze, FL = E.flame, RU = Z.rust, EA = E.earth, DT = Z.dirt;

export const wrap = (a, n) => ((Math.round(a) % n) + n) % n;
export const mkI = (S, R, t) => { const im = new Img(S, S); if (R) im.d.fill(idx(R, t)); return im; };
export const P = (im, x, y, c) => { const w = im.w; im.d[wrap(y, w) * w + wrap(x, w)] = c; };
export const G = (im, x, y) => im.d[wrap(y, im.w) * im.w + wrap(x, im.w)];
export const rect = (im, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(im, x + i, y + j, typeof c === 'function' ? c(i, j) : c); };
// a bevelled block: lit top row (hi), lit east column (e), shaded foot (lo) and west (wt)
export function box(im, x, y, w, h, R, b, o = {}) {
  const hi = o.hi ?? 1, lo = o.lo ?? 1, e = o.e ?? 1, wt = o.w ?? 0;
  rect(im, x, y, w, h, (i, j) => { let t = b; if (j === 0) t += hi; else if (j === h - 1) t -= lo; if (i === w - 1) t += e; else if (i === 0) t -= wt; if (o.t) t += o.t(i, j); return idx(R, t); });
}
export function line(im, x0, y0, x1, y1, c) {
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy;
  for (;;) { P(im, x0, y0, typeof c === 'function' ? c(x0, y0) : c); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
}
// a ball lit from the upper right: f(l, d, i, j) -> colour, l in [-1,1], d the radius fraction
export function disc(im, cx, cy, r, f) {
  for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r + 0.3) continue; const l = ((x + 0.5) * 0.6 - (y + 0.5) * 0.6) / (r + 0.3); P(im, cx + x, cy + y, f(l, d / (r + 0.3), x, y)); }
}
// move a painted pixel along its own ramp (stays on the palette)
const RAMPS = [...Object.values(E), ...Object.values(HP), ...Object.values(Z)].filter(Array.isArray), MAP = new Map();
for (const R of RAMPS) R.forEach((c, i) => { if (!MAP.has(c)) MAP.set(c, [R, i]); });
export const lift = (im, x, y, d) => { const c = G(im, x, y), e = MAP.get(c); if (e) P(im, x, y, idx(e[0], e[1] + d)); };
export const shade = (c, d) => { const e = MAP.get(c); return e ? idx(e[0], e[1] + d) : c; };
export const tone = (c) => MAP.get(c);
// a smooth periodic field in about [-1, 1] on an S torus (whole-number frequencies)
export function field(seed, S, n = 4, mf = 3) {
  const T = []; for (let k = 0; k < n; k++) { let fx = Math.round((hash(k, 1, seed) * 2 - 1) * mf), fy = Math.round((hash(k, 2, seed) * 2 - 1) * mf); if (!fx && !fy) fx = 1; T.push([fx, fy, hash(k, 3, seed) * 6.2832, 1 / (1 + 0.3 * k)]); }
  const norm = T.reduce((s, t) => s + t[3], 0);
  return (x, y) => { let s = 0; for (const [fx, fy, ph, a] of T) s += a * Math.cos((6.2832 * (fx * x + fy * y)) / S + ph); return s / norm; };
}
// split a length into widths between lo and hi that sum to exactly `total`
export function split(total, lo, hi, r) {
  const ws = []; let s = 0; while (total - s > hi) { const w = lo + Math.floor(r() * (hi - lo + 1)); ws.push(w); s += w; }
  const rem = total - s; if (rem < lo && ws.length) ws[ws.length - 1] += rem; else ws.push(rem); return ws;
}
// Courses of dressed blocks on the torus. Each block: lit top row, lit east edge, dark joint foot and west edge.
// Returns maps for later passes: B (block id, -1 for a joint), LX, LY (position in the block), W (block width), top (true on the top row of a block)
export function ashlar(im, o) {
  const S = im.w, bh = o.bh ?? 8, rows = S / bh, R = o.R ?? ST, base = o.base ?? 4, seed = o.seed ?? 1;
  const B = new Int32Array(S * S).fill(-1), LX = new Int16Array(S * S), LY = new Int16Array(S * S), W = new Int16Array(S * S);
  let id = 0;
  for (let j = 0; j < rows; j++) {
    const r = rng(seed * 101 + j * 17 + 3), ws = split(S, o.lo ?? 20, o.hi ?? 36, r), off = o.stack ? 0 : Math.floor(r() * S); let x0 = off;
    for (const w of ws) {
      const hv = hash(id, j, seed), dv = hv < 0.14 ? -1 : hv > 0.88 ? 1 : 0, cur = id++;
      for (let ly = 0; ly < bh; ly++) for (let lx = 0; lx < w; lx++) {
        const x = wrap(x0 + lx, S), y = j * bh + ly, i = y * S + x; LX[i] = lx; LY[i] = ly; W[i] = w;
        if (ly === bh - 1 || lx === w - 1) { im.d[i] = idx(o.joint?.[0] ?? R, o.joint?.[1] ?? base - 3); continue; }
        B[i] = cur; let t = base + dv * (o.vary ?? 1);
        if (ly === 0) t += 1; else if (ly === bh - 2) t -= 1; if (lx === w - 2) t += 0.6; else if (lx === 0) t -= 0.5;
        if (o.fx) t = o.fx(x, y, t, cur, lx, ly, w);
        im.d[i] = idx(typeof R === 'function' ? R(x, y, cur) : R, t);
      }
      x0 += w;
    }
  }
  return { B, LX, LY, W, S, bh };
}
// a weep line running down from (x, y): `len` long, dark core and a lighter wet edge, a bead at the foot
export function weep(im, x, y, len, R, t, o = {}) {
  for (let j = 0; j < len; j++) { P(im, x, y + j, idx(R, t - (j < 2 ? 0.6 : 0))); if (o.wide && j < len - 2 && j > 1) P(im, x + 1, y + j, idx(R, t + 0.6)); }
  if (o.bead !== false) { P(im, x, y + len, idx(R, t + 1.6)); P(im, x, y + len + 1, idx(R, t + 0.6)); }
}
// flat water bands inside a box on the torus: dark body, a mid band, short broken glints; rows are by the water's own depth.
// Never a gradient: each band is one tone for its whole row, glints are 3 to 6 px runs.
export function bands(im, x, y, w, h, seed, o = {}) {
  const W0 = o.dark ?? WT, rows = o.rows ?? [1, 2, 1, 2, 2, 1, 1, 2, 3];
  for (let j = 0; j < h; j++) { const t = rows[j % rows.length]; for (let i = 0; i < w; i++) P(im, x + i, y + j, idx(W0, t)); }
  const gl = o.glint ?? IC;
  for (let j = 1; j < h; j += o.every ?? 4) { const r = rng(seed * 13 + j); let xx = Math.floor(r() * 6);
    while (xx < w - 3) { const L = 3 + Math.floor(r() * 4); for (let i = 0; i < L && xx + i < w; i++) P(im, x + xx + i, y + j, idx(gl, o.gt ?? 3)); xx += L + 4 + Math.floor(r() * 9); } }
}
// moss on a lit upper face: a cap of green on `cells`
export const mossCap = (im, x, y, w, o = {}) => { for (let i = 0; i < w; i++) { const d = Math.round(o.d ?? 1) + (hash(x + i, y, 7) < 0.3 ? 1 : 0); for (let j = 0; j < d; j++) P(im, x + i, y + j, idx(GR, (o.t ?? 3) + (j === 0 ? 1 : 0) + (i > w * 0.6 ? 0.5 : 0))); } };
// a cheap light check: cut the roll so the seam falls where the picture is calm
const dd = (a, b) => Math.abs((a & 255) - (b & 255)) + Math.abs(((a >> 8) & 255) - ((b >> 8) & 255)) + Math.abs(((a >> 16) & 255) - ((b >> 16) & 255));
export function settle(im) {
  const S = im.w, col = (x0, x1) => { let s = 0; for (let y = 0; y < S; y++) s += dd(im.d[y * S + wrap(x0, S)], im.d[y * S + wrap(x1, S)]); return s; };
  const row = (y0, y1) => { let s = 0; for (let x = 0; x < S; x++) s += dd(im.d[wrap(y0, S) * S + x], im.d[wrap(y1, S) * S + x]); return s; };
  let rx = 0, ry = 0, bx = col(S - 1, 0), by = row(S - 1, 0);
  for (let s = 1; s < S; s++) { const c = col(s - 1, s); if (c < bx * 0.7) { bx = c; rx = s; } const r = row(s - 1, s); if (r < by * 0.7) { by = r; ry = s; } }
  if (!rx && !ry) return im;
  const out = new Img(S, S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) out.d[y * S + x] = im.d[wrap(y + ry, S) * S + wrap(x + rx, S)];
  return out;
}
