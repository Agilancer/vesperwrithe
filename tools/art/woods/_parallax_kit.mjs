// Gallowswood parallax kit: strips of 512 that wrap left-right, painted as MASKS (a Shape) and then coloured in one pass, so every
// tree, ridge and reed is a flat side-on silhouette with a cold moon rim on its right and top edge (light from the upper right),
// a dark left flank and, in the bigger pieces, bark plates and leaf clusters. Depth is VALUE: a ladder of tones from the sky-
// close far band (0) to the black cut-out nearest (6); mist is laid between bands by lifting what is painted up that ladder.
// Master ramps only. Everything wraps (noise cells divide 512).
import { Img, hash as H0, bayer, rng } from '../px.mjs';
import { ENV as E } from '../palette.mjs';
import { Tx } from '../armoury/_parallax_kit.mjs';
export { Tx, E, rng, bayer };
export const W = 512;
export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
export const at = (R, i) => R[cl(Math.round(i), 0, R.length - 1)];
export const hash = (x, y = 0, s = 0) => H0(((Math.floor(x) % W) + W) % W, Math.floor(y), s);
export const { sky: Sk, cloud: Cd, mist: Mi, deep: Dp, grass: Gr, leaf: Lf, bark: Bk, wood: Wd, earth: Ea, stone: St, water: Wt, glass: Gl, moon: Mo, flame: Fl, gold: Gd, hall: Hl, wax: Wx, verdigris: Vd, iron: Ir } = E;
export function vn(x, y, s, seed = 1) {
  const n = Math.max(1, Math.round(W / s)), sx = W / n, xx = ((x % W) + W) % W, gx = Math.floor(xx / sx), gy = Math.floor(y / s), fx = xx / sx - gx, fy = y / s - gy;
  const h = (i, j) => hash(((i % n) + n) % n, j, seed), sm = (t) => t * t * (3 - 2 * t);
  const a = h(gx, gy), b = h(gx + 1, gy), c = h(gx, gy + 1), d = h(gx + 1, gy + 1), u = sm(fx), v = sm(fy);
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}

// ---- the depth ladder: far (0, nearly the sky) to near (6, black cut-out). s shade, b body, m mid, h moon rim -----------------
export const LAD = [
  { s: Cd[2], b: Cd[3], m: Cd[3], h: Cd[3] },
  { s: Sk[4], b: Cd[2], m: Cd[2], h: Cd[3] },
  { s: Dp[2], b: Dp[3], m: Dp[3], h: Dp[4] },
  { s: Gr[1], b: Gr[2], m: Gr[2], h: Gr[3] },
  { s: Lf[1], b: Lf[2], m: Lf[2], h: Lf[3] },
  { s: Lf[0], b: Lf[1], m: Lf[2], h: Gr[2] },
  { s: Lf[0], b: Lf[0], m: Lf[1], h: Lf[2] },
];
const BARK = [null, null, null, null, { s: Bk[0], b: Bk[1], m: Bk[2], h: Bk[3] }, { s: Bk[0], b: Bk[1], m: Bk[2], h: Bk[4] }, { s: Lf[0], b: Bk[0], m: Bk[1], h: Bk[2] }];
const ROCK = [null, null, null, null, { s: St[0], b: St[1], m: St[2], h: St[4] }, { s: St[0], b: St[1], m: St[2], h: St[4] }, { s: Lf[0], b: St[0], m: St[1], h: St[3] }];
const PALE = [{ s: Cd[3], b: Cd[4], m: Cd[4], h: Cd[5] }, { s: Cd[3], b: Cd[4], m: Cd[4], h: Cd[5] }, { s: Cd[3], b: Cd[4], m: Cd[4], h: Cd[5] }, { s: Cd[2], b: Cd[3], m: Cd[4], h: Cd[5] }, { s: Cd[1], b: Cd[3], m: Cd[4], h: Cd[5] }, { s: Cd[1], b: Cd[3], m: Cd[4], h: Cd[5] }, { s: Cd[1], b: Cd[2], m: Cd[3], h: Cd[4] }];
const CUT = [null, null, null, null, { s: Wd[0], b: Wd[1], m: Wd[2], h: Wd[3] }, { s: Wd[0], b: Wd[1], m: Wd[2], h: Wd[3] }, { s: Wd[0], b: Wd[1], m: Wd[1], h: Wd[2] }];
// pals for a layer at depth d: kind 1 leaf/plain, 2 bark, 3 pale birch bark, 4 cut wood, 5 rock
export const pals = (d) => { d = cl(Math.round(d), 0, 6); return [null, { ...LAD[d], tex: 'leaf', flat: d <= 3 }, { ...(BARK[d] || LAD[d]), tex: 'bark', flat: d <= 2 }, { ...PALE[d], tex: 'birch' }, { ...(CUT[d] || LAD[d]), tex: 'plain' }, { ...(ROCK[d] || LAD[d]), tex: 'plain' }]; };
// fog: every ladder tone knows its depth and role, so it can be lifted toward the sky
const FOG = new Map();
LAD.forEach((p, d) => { for (const r of ['b', 'm', 's', 'h']) if (!FOG.has(p[r])) FOG.set(p[r], [d, r]); });
for (const [R, d] of [[BARK, 5], [ROCK, 5], [CUT, 5], [PALE, 4]]) R.forEach((p) => { if (p) for (const r of ['b', 'm', 's', 'h']) if (!FOG.has(p[r])) FOG.set(p[r], [d, r]); });
const SKI = new Map(); Sk.forEach((c, i) => SKI.set(c, i));
export const lift = (c, k) => { const f = FOG.get(c); if (f) return LAD[Math.max(0, f[0] - k)][f[1]]; const s = SKI.get(c); return s === undefined ? c : at(Sk, s + k); };

// ---- a mask the pieces are drawn into ---------------------------------------------------------------------------------------------
export class Shape {
  constructor(w, h, wrap = true) { this.w = w; this.h = h; this.wrap = wrap; this.m = new Uint8Array(w * h); }
  i(x, y) { y = y < 0 ? 0 : y >= this.h ? this.h - 1 : y; if (this.wrap) x = ((x % this.w) + this.w) % this.w; else if (x < 0 || x >= this.w) return -1; return y * this.w + x; }
  get(x, y) { const i = this.i(x, y); return i < 0 ? 0 : this.m[i]; }
  set(x, y, k) { if (y < 0 || y >= this.h) return; const i = this.i(x, y); if (i >= 0) this.m[i] = k; }
  rect(x0, y0, x1, y1, k = 1) { for (let y = Math.floor(y0); y < y1; y++) for (let x = Math.floor(x0); x < x1; x++) this.set(x, y, k); return this; }
  poly(pts, k = 1) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
    for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(this.h - 1, Math.ceil(y1)); y++) { const yc = y + 0.5, xs = [];
      for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q); for (let j = 0; j + 1 < xs.length; j += 2) for (let x = Math.round(xs[j]); x < Math.round(xs[j + 1]); x++) this.set(x, y, k); } return this; }
  ell(cx, cy, rx, ry, k = 1) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; if (u * u + v * v <= 1) this.set(x, y, k); } return this; }
  disc(cx, cy, r, k = 1) { return this.ell(cx, cy, r, r, k); }
  seg(x0, y0, x1, y1, w0, w1, k = 2) { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    return this.poly([[x0 + (nx * w0) / 2, y0 + (ny * w0) / 2], [x1 + (nx * w1) / 2, y1 + (ny * w1) / 2], [x1 - (nx * w1) / 2, y1 - (ny * w1) / 2], [x0 - (nx * w0) / 2, y0 - (ny * w0) / 2]], k); }
  // colour the mask onto T. pals: one pal or an array indexed by kind. o.rim thickness of the moon rim, o.seed
  paint(T, P, o = {}) { const r = o.rim ?? 1, sd = o.seed ?? 3;
    if (this.jags) { const B = { x0: 1e9, y0: 1e9, x1: -1, y1: -1 }; for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) if (this.m[y * this.w + x]) { if (x < B.x0) B.x0 = x; if (x > B.x1) B.x1 = x; if (y < B.y0) B.y0 = y; if (y > B.y1) B.y1 = y; }
      if (!this.wrap) for (const [cx, cy, rx, ry, k] of this.jags) jagLeaves(this, cx, cy, rx, ry, k, B); this.jags = null; }   // near pieces only: far strips (wrapping) keep their calm masses
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) { const k = this.m[y * this.w + x]; if (!k) continue; const p = Array.isArray(P) ? P[k] : P; if (!p) continue;
      const g = (dx, dy) => this.get(x + dx, y + dy); let c = p.b;
      if (!g(r, 0) || !g(0, -r) || !g(r, -r)) c = p.h;
      else if (!g(-1, 0) || (p.tex === 'bark' && !g(-2, 0)) || ((p.tex === 'leaf' || p.tex === 'plain') && (!g(0, 1) || !g(-1, 1)))) c = p.s;
      else if (!o.flat && !p.flat) { const t = p.tex;
        if (t === 'bark') { const q = hash(Math.floor(x / 3), Math.floor((y + hash(Math.floor(x / 3), 1, sd) * 40) / 16), sd); if (q < 0.26) c = p.s; else if (q > 0.88) c = p.m; }
        else if (t === 'birch') { if ((y + Math.floor(x / 9)) % 7 < 2 && hash(Math.floor(x / 3), Math.floor(y / 7), sd) < 0.22) c = p.s; }
        else if (t === 'leaf') { const v = vn(x, y, 8, sd); if (v < 0.36) c = p.s; else if (v > 0.72 && p.m) c = p.m; if (p.m && (!g(3, -3) || !g(0, -3) || !g(3, 0)) && c === p.b) c = p.m; } }
      T.px(x, y, c); } }
}
export const newT = (H) => new Tx(H);

// ---- sky --------------------------------------------------------------------------------------------------------------------------
// banded night sky, darker above; o.top/o.bot ramp indices, o.warm adds a dusk seam of the hall ramp at the horizon
export function sky(T, H, o = {}) { const top = o.top ?? 1.2, bot = o.bot ?? 6.2, y1 = o.to ?? H, sd = o.seed ?? 5;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const t = Math.min(1, y / y1), v = top + (bot - top) * Math.pow(t, o.pow ?? 1.15) + (vn(x, 3, 64, sd) - 0.5) * 0.9 * (1 - Math.abs(t - 0.5)); let c = at(Sk, v);
    if (o.warm && y > y1 - o.warm && y < y1 + 2) { const q = (y - (y1 - o.warm)) / o.warm + (vn(x, 9, 32, sd) - 0.5) * 0.25; c = q < 0.34 ? at(Sk, 6.6) : q < 0.62 ? Hl[2] : q < 0.84 ? Hl[3] : Hl[4]; }
    T.px(x, y, c); } }
export function moon(T, cx, cy, r, o = {}) { const halo = o.halo ?? 22;
  T.map(cx - r - halo, cy - r - halo, cx + r + halo + 1, cy + r + halo + 1, (c, x, y) => { const s = SKI.get(c); if (s === undefined) return c; const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); return d < r + 7 ? at(Sk, s + 2) : d < r + halo ? at(Sk, s + 1) : c; });
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r) continue; let c = Mo[2]; if (d > r - 2 && x < 0) c = Mo[1]; if (o.thin) { const e = Math.hypot(x + 0.5 + r * 0.55, y + 0.5 - r * 0.1); if (e < r * 1.05) continue; }
    else { const cr = [[-r * 0.3, -r * 0.2, r * 0.28], [r * 0.2, r * 0.35, r * 0.22], [-r * 0.1, r * 0.55, r * 0.15]]; for (const [qx, qy, qr] of cr) if (Math.hypot(x + 0.5 - qx, y + 0.5 - qy) < qr) c = Mo[1]; if (x + y > r * 0.9) c = Mo[3]; }
    T.px(cx + x, cy + y, c); } }
export function stars(T, n, y1, sd = 4) { const R = rng(sd); for (let i = 0; i < n; i++) { const x = Math.floor(R() * W), y = 2 + Math.floor(R() * y1), big = R() < 0.18; if (!SKI.has(T.get(x, y)) || !SKI.has(T.get(x + 3, y + 3))) continue; for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) T.px(x + j, y + k, Mo[1]); if (big) { T.px(x - 1, y, Mo[0]); T.px(x + 2, y + 1, Mo[0]); T.px(x, y - 1, Mo[0]); T.px(x + 1, y + 2, Mo[0]); } } }
// long cloud banks on the sky (only over sky pixels): lit along the top
export function clouds(T, y, thick, sd = 2, o = {}) { const cell = o.cell ?? 64;
  for (let x = 0; x < W; x++) { const n = vn(x, y, cell, sd), n2 = vn(x, y + 7, cell / 2, sd + 1), h = Math.round(Math.max(0, n * 1.3 + n2 * 0.3 - 0.62) * thick * 3.2), yb = Math.round(y + (vn(x, 5, 128, sd + 2) - 0.5) * 8);
    for (let j = 0; j < h; j++) { const c0 = T.get(x, yb + j); if (!SKI.has(c0)) continue; const k = j === 0 ? 3.6 : j === 1 ? 3 : j < h * 0.55 ? 2.2 : 1.2; T.px(x, yb + j, at(Cd, k + (o.d ?? 0))); } } }

// ---- terrain ----------------------------------------------------------------------------------------------------------------------
// a ridge: fills from a noisy height line down to the bottom; returns the heights
export function ridge(S, base, amp, cell, sd = 1, k = 1) { const hs = new Array(W);
  for (let x = 0; x < W; x++) { hs[x] = Math.round(base + (vn(x, 0, cell, sd) - 0.5) * amp + (vn(x, 3, cell / 4, sd + 1) - 0.5) * amp * 0.25); for (let y = Math.max(0, hs[x]); y < S.h; y++) S.set(x, y, k); } return hs; }
// the ground: a band at the foot, the strip's own floor, litter and tufts as 3 to 5 px groups
export function floor(T, d, y0, H, sd = 7, o = {}) { const S = new Shape(W, H); const hs = ridge(S, y0, o.amp ?? 5, 48, sd);
  const R = rng(sd + 11); for (let i = 0; i < (o.tufts ?? 28); i++) { const x = Math.floor(R() * W), y = hs[x], h = 5 + Math.floor(R() * 7); for (let j = -1; j <= 1; j++) S.seg(x + j * 2, y + 1, x + j * 3 + (R() - 0.5) * 3, y - h + Math.abs(j) * 3, 3, 2, 1); }
  S.paint(T, pals(d), { rim: 1, seed: sd }); return hs; }
// lift (fog) a band: the peak row is thickest; k = most steps lifted
export function fog(T, y0, y1, o = {}) { const k = o.k ?? 2, sd = o.seed ?? 9, peak = o.peak ?? (y0 + y1) / 2, sp = Math.max(1, o.spread ?? (y1 - y0) / 2);
  for (let y = Math.max(0, y0); y < Math.min(T.h, y1); y++) { const s = Math.max(0, 1 - Math.abs(y - peak) / sp); if (s <= 0) continue;
    for (let x = 0; x < W; x++) { const c = T.get(x, y), n = vn(x, y, o.cell ?? 32, sd); const v = s * (0.45 + 0.9 * n) * k + (bayer(x >> 1, y >> 1) - 0.5) * 0.9; const st = Math.floor(v + 0.2); if (st >= 1) T.px(x, y, lift(c, Math.min(k, st))); } } }
// fill a layer from fn(S, R): paint it at depth d
export function layer(T, H, d, fn, o = {}) { const S = new Shape(W, H), R = rng((o.seed ?? 1) * 7919 + d); fn(S, R); S.paint(T, o.pal || pals(d), { rim: o.rim ?? (d >= 5 ? 2 : 1), seed: o.seed ?? 3, flat: o.flat }); return S; }

// ---- trees (all flat, side-on; kind 1 leaf, 2 bark, 3 birch, 4 cut wood, 5 rock) ------------------------------------------------------
export function clump(S, R, cx, cy, rx, ry, k = 1) { S.ell(cx, cy, rx * 0.72, ry * 0.7, k); const n = 4 + Math.floor(rx / 5); for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + R(); S.ell(cx + Math.cos(a) * rx * 0.5, cy + Math.sin(a) * ry * 0.45, rx * (0.38 + 0.2 * R()), ry * (0.38 + 0.2 * R()), k); }
  if (k === 1 && rx >= 9) (S.jags || (S.jags = [])).push([cx, cy, rx, ry, k]); }
// break a leaf mass's round edge into jagged leaf clusters (run by Shape.paint for every clump it was asked for): along the rim, cell by
// cell (5 px), a small leaf-shaped lobe pushed out along the outward normal, or a notch bitten in; then no lone pixels. Seeded by position (hash),
// never by the layout's rng, so nothing else moves; kept inside the mask's own bounds (B), so a piece never grows. Shape.paint then
// gives every new lobe its moon rim.
export function jagLeaves(S, cx, cy, rx, ry, k, B) { const x0 = Math.floor(cx - rx * 1.2), x1 = Math.ceil(cx + rx * 1.2), y0 = Math.floor(cy - ry * 1.2), y1 = Math.ceil(cy + ry * 1.2), done = new Set(), adds = [], cuts = [];
  const inB = (x, y) => !B || (x >= B.x0 && x <= B.x1 && y >= B.y0 && y <= B.y1), edge = (x, y) => B && (x <= B.x0 || x >= B.x1 || y <= B.y0 || y >= B.y1), del = (x, y) => { if (!edge(x, y)) S.set(x, y, 0); }, put = (x, y) => { if (inB(x, y) && !S.get(x, y)) S.set(x, y, k); };
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (S.get(x, y) !== k) continue; if (S.get(x + 1, y) && S.get(x - 1, y) && S.get(x, y + 1) && S.get(x, y - 1)) continue;
    const key = Math.floor(x / 5) * 7919 + Math.floor(y / 5); if (done.has(key)) continue; done.add(key); const h = hash(Math.floor(x / 5), Math.floor(y / 5) + 977, 41), dx = x + 0.5 - cx, dy = y + 0.5 - cy, L = Math.hypot(dx / rx, dy / ry) || 1, nx = dx / rx / L, ny = dy / ry / L;
    if (h < 0.4) adds.push([x, y, nx, ny, h < 0.15 ? 3 : 2]); else if (h > 0.82 && ny > -0.3) cuts.push([x, y, nx, ny]); }
  for (const [x, y, nx, ny, r] of adds) { const lx = x + nx * r * 0.7, ly = y + ny * r * 0.7, a = r + 0.6, b = r;   // a leaf cluster: a round lobe set just proud of the rim, a little longer along the normal
    for (let j = -a - 1; j <= a + 1; j++) for (let i = -a - 1; i <= a + 1; i++) { const u = i * nx + j * ny, v = -i * ny + j * nx; if ((u / a) ** 2 + (v / b) ** 2 <= 1) put(Math.round(lx + i), Math.round(ly + j)); }
    if (ny > 0.35) for (const s of [1, 2]) { put(Math.round(lx - 1), Math.round(ly + a + s - 1)); put(Math.round(lx), Math.round(ly + a + s - 1)); } }   // under a mass, the cluster hangs a 2 px leaf tip
  for (const [x, y, nx, ny] of cuts) for (let s = 0; s < 2; s++) for (let q = 0; q < 2; q++) { const px = Math.round(x - nx * s + q * (Math.abs(ny) > 0.7 ? 1 : 0)), py = Math.round(y - ny * s + q * (Math.abs(ny) > 0.7 ? 0 : 1)); if (S.get(px, py) === k) del(px, py); }
  for (let y = y0 - 4; y <= y1 + 4; y++) for (let x = x0 - 4; x <= x1 + 4; x++) { const n = (S.get(x + 1, y) === k) + (S.get(x - 1, y) === k) + (S.get(x, y + 1) === k) + (S.get(x, y - 1) === k);   // no lone pixels: a leaf pixel with one neighbour goes, a gap held on three sides fills
    if (S.get(x, y) === k && n < 2) del(x, y); else if (!S.get(x, y) && n >= 3 && inB(x, y)) S.set(x, y, k); }
  // and no crumbs: a speck of leaf (under 10 px) cut off from the mass goes
  const seen = new Set(); for (let y = y0 - 4; y <= y1 + 4; y++) for (let x = x0 - 4; x <= x1 + 4; x++) { if (S.get(x, y) !== k || seen.has(x + ',' + y)) continue; const st = [[x, y]], comp = []; seen.add(x + ',' + y);
    while (st.length && comp.length < 12) { const [a, b] = st.pop(); comp.push([a, b]); for (const [p, q] of [[a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]]) if (S.get(p, q) && !seen.has(p + ',' + q)) { seen.add(p + ',' + q); st.push([p, q]); } }
    if (comp.length < 10 && !st.length) for (const [a, b] of comp) del(a, b); } }
// a trunk column with a flared root plate; returns the top centre
export function trunk(S, cx, yb, h, w, o = {}) { const flare = o.flare ?? 1.1, fh = o.fh ?? w * 0.8, lean = o.lean ?? 0, bend = o.bend ?? 0, top = o.top ?? 0.72, k = o.k ?? 2, L = [], Rr = [];
  const ctr = (t) => cx + lean * t * h + bend * Math.sin(t * Math.PI) * w;
  for (let y = yb; y >= yb - h; y -= 2) { const t = (yb - y) / h, c = ctr(t), hf = (w / 2) * (1 - (1 - top) * t) + (w / 2) * flare * Math.exp(-(yb - y) / fh); L.push([c - hf, y]); Rr.push([c + hf, y]); }
  S.poly([...L, ...Rr.reverse()], k); return [ctr(1), yb - h]; }
export function roots(S, R, cx, yb, w, n = 4, k = 2) { for (let i = 0; i < n; i++) { const dir = i % 2 ? 1 : -1, len = w * (0.5 + 0.7 * R()), y0 = yb - w * 0.55 - R() * w * 0.3, x1 = cx + dir * (w * 0.4 + len);
    S.seg(cx + dir * w * 0.25, y0, cx + dir * (w * 0.35 + len * 0.5), yb - w * 0.12, w * 0.34, w * 0.2, k); S.seg(cx + dir * (w * 0.35 + len * 0.5), yb - w * 0.12, x1, yb + 1, w * 0.2, Math.max(2, w * 0.08), k); } }
// a branching limb: tapers, forks, ends in leaf clumps when o.leaf is the clump radius
export function limb(S, R, x, y, a, len, w, o = {}) { const segs = Math.max(2, Math.round(len / (o.sl ?? 9))), depth = o.depth ?? 2, wEnd = Math.max(o.wmin ?? 2, w * (o.taper ?? 0.5)); let cx = x, cy = y, ang = a, w0 = w; const stp = len / segs;
  for (let i = 0; i < segs; i++) { const t = (i + 1) / segs; ang += (R() - 0.5) * (o.wob ?? 0.4) + (o.sag ?? 0) * 0.1; const nx = cx + Math.sin(ang) * stp, ny = cy - Math.cos(ang) * stp, wi = w + (wEnd - w) * t; S.seg(cx, cy, nx, ny, w0, wi, 2);
    if (depth > 0 && i > 0 && i < segs - 1 && R() < (o.side ?? 0.3)) limb(S, R, nx, ny, ang + (R() < 0.5 ? -1 : 1) * (0.6 + R() * 0.7), len * (0.35 + 0.2 * R()), wi * 0.8, { ...o, depth: depth - 1, sl: o.sl });
    cx = nx; cy = ny; w0 = wi; }
  if (depth > 0) { const n = R() < 0.35 ? 3 : 2; for (let j = 0; j < n; j++) limb(S, R, cx, cy, ang + (n === 2 ? (j ? 1 : -1) * (0.35 + R() * 0.5) : (j - 1) * (0.5 + R() * 0.3)), len * (0.55 + R() * 0.2), Math.max(wEnd, 2), { ...o, depth: depth - 1 }); }
  else if (o.leaf) clump(S, R, cx, cy - o.leaf * 0.1, o.leaf * (0.75 + 0.5 * R()), o.leaf * (0.6 + 0.35 * R()), 1); }
// a broad-leaved tree: a bole, a few big limbs, asymmetric clumps. o: lean, leaf (clump radius), dead, limbs, spread
export function oak(S, R, cx, yb, h, w, o = {}) { const bole = h * (o.bole ?? 0.36), [tx, ty] = trunk(S, cx, yb, bole, w, { flare: o.flare ?? 1, lean: o.lean ?? 0, bend: o.bend ?? 0.15, top: 0.82 }); if (w >= 14) roots(S, R, cx, yb, w, 4);
  const n = o.limbs ?? 4, depth = o.depth ?? (h > 170 ? 3 : h > 70 ? 2 : 1), leaf = o.dead ? 0 : (o.leaf ?? h * 0.11);
  for (let i = 0; i < n; i++) { const a = (-1 + (2 * (i + 0.5)) / n) * (o.spread ?? 1.05) + (R() - 0.5) * 0.4 + (o.skew ?? 0), L = h * (0.28 + 0.26 * R()) * (o.reach ?? 1) * (i === (n >> 1) ? 1.15 : 1); limb(S, R, tx + (R() - 0.5) * w * 0.3, ty + w * 0.2, a, L, w * (0.48 - 0.04 * i % 3), { depth, leaf, wob: 0.5, side: 0.3, sl: Math.max(5, w * 0.35), sag: o.dead ? 0.3 : 0 }); }
  if (!o.dead && leaf) clump(S, R, tx + (R() - 0.5) * h * 0.1, ty - h * 0.08, leaf * 1.4, leaf * 1.0, 1); return [tx, ty]; }
export function snag(S, R, cx, yb, h, w, o = {}) { const [tx, ty] = trunk(S, cx, yb, h * 0.8, w, { flare: 0.9, lean: o.lean ?? 0.02, bend: 0.2, top: 0.5 }); if (w >= 14) roots(S, R, cx, yb, w, 3);
  S.poly([[tx - w * 0.28, ty + 4], [tx - w * 0.1, ty - h * 0.2], [tx + w * 0.05, ty - h * 0.12], [tx + w * 0.12, ty - h * 0.24], [tx + w * 0.26, ty + 4]], 2);
  for (let i = 0; i < (o.limbs ?? 3); i++) { const y = ty + (yb - ty) * (0.1 + 0.3 * R()) * 0.7, dir = i % 2 ? 1 : -1; limb(S, R, tx + dir * 1, y, dir * (0.9 + R() * 0.5), h * (0.18 + 0.12 * R()), w * 0.3, { depth: 1, wob: 0.5, side: 0.2, sag: o.sag ?? 0.2, sl: 6 }); } return [tx, ty]; }
// a fir: a thin bole, tiers of drooping boughs with a ragged lower edge; o.tiers, o.w (tier width at the foot)
export function fir(S, R, cx, yb, h, w, o = {}) { const nt = o.tiers ?? Math.max(4, Math.round(h / 12)), top = yb - h, lean = o.lean ?? 0; S.seg(cx, yb, cx + lean * h, top + h * 0.12, Math.max(3, w * 0.12), 3, 2);
  for (let i = 0; i < nt; i++) { const t = i / nt, y = top + h * (0.04 + 0.9 * t) * (1), hw = w * 0.5 * (0.14 + 0.9 * t) * (0.85 + 0.3 * R()), th = (h / nt) * 1.7, c = cx + lean * (yb - y), pts = [[c, y - th * 0.5], [c + hw, y + th * 0.55]];
    const m = 3 + Math.floor(hw / 5); for (let j = 1; j < m; j++) pts.push([c + hw - (2 * hw * j) / m, y + th * 0.55 - (j % 2 ? 3.5 + R() * 2 : 0)]); pts.push([c - hw, y + th * 0.55]); S.poly(pts, 1); }
  if (o.bare) S.rect(cx - 1, yb - o.bare, cx + 2, yb, 2); }
// a pine: tall bare bole, flat plates of foliage at the top
export function pine(S, R, cx, yb, h, w, o = {}) { const lean = o.lean ?? 0.05, cr = h * 0.3; trunk(S, cx, yb, h * 0.8, w, { flare: 0.7, lean, bend: 0.25, top: 0.6 });
  const tx = cx + lean * h * 0.8, ty = yb - h * 0.8; for (let i = 0; i < 4; i++) { const px = tx + (i - 1.5) * cr * 0.35 + (R() - 0.5) * 6, py = ty - i * h * 0.05 + h * 0.04, rx = cr * (0.5 + 0.35 * R()), ry = h * 0.045; S.seg(tx, ty + 4 - i * 5, px, py, w * 0.4, 3, 2); S.ell(px, py - ry * 0.3, rx, ry * 1.3, 1); S.ell(px + rx * 0.2, py - ry * 1.2, rx * 0.6, ry * 0.9, 1); } }
// a birch: pale slim bole (kind 3), thin limbs, thin sparse leaf
export function birch(S, R, cx, yb, h, w, o = {}) { const lean = o.lean ?? (R() - 0.5) * 0.06, bend = 0.3, hh = h * 0.78, [tx, ty] = trunk(S, cx, yb, hh, w, { flare: 0.35, lean, bend, top: 0.5, k: 3, fh: w * 0.7 });
  const ctr = (y) => { const t = (yb - y) / hh; return cx + lean * t * hh + bend * Math.sin(t * Math.PI) * w; };
  for (let i = 0; i < (o.limbs ?? 5); i++) { const t = 0.3 + 0.62 * R(), y = yb - hh * t, dir = i % 2 ? 1 : -1, x0 = ctr(y), w0 = Math.max(3, w * 0.5 * (1 - 0.5 * t)), L = h * (0.12 + 0.1 * R()) * (1.2 - t * 0.6);
    S.seg(x0, y, x0 + dir * L, y - L * 0.9, w0, 3, 3); S.seg(x0 + dir * L, y - L * 0.9, x0 + dir * L * 1.5, y - L * 2.0, 3, 2, 3); if (o.leaf) { clump(S, R, x0 + dir * L * 1.5, y - L * 2.0, o.leaf, o.leaf * 0.75, 1); clump(S, R, x0 + dir * L * 0.9, y - L * 1.3, o.leaf * 0.7, o.leaf * 0.5, 1); } }
  if (o.leaf) clump(S, R, tx, ty - h * 0.03, o.leaf * 1.3, o.leaf * 1.1, 1); return [tx, ty]; }
// a willow: leaning bole, a crown mound, fronds hung to len
export function willow(S, R, cx, yb, h, w, o = {}) { const [tx, ty] = trunk(S, cx, yb, h * 0.5, w, { flare: 0.9, lean: o.lean ?? 0.12, bend: 0.4, top: 0.7 }); roots(S, R, cx, yb, w, 2);
  for (let i = 0; i < 3; i++) limb(S, R, tx, ty + 4, (i - 1) * 0.9, h * 0.17, w * 0.4, { depth: 0, wob: 0.4, sl: 7 });
  const rx = h * (o.wide ?? 0.46), cy = ty - h * 0.06, ry = h * 0.2; clump(S, R, tx, cy, rx, ry, 1); const len = o.len ?? h * 0.62;
  for (let x = Math.round(tx - rx); x < tx + rx; x += 5) { const u = (x - tx) / rx; if (Math.abs(u) > 0.98) continue; const yTop = cy + ry * Math.sqrt(1 - u * u) * 0.7, L = len * (0.55 + 0.45 * vn(x, 2, 16, o.seed ?? 2)) * (1 - 0.35 * Math.abs(u) ** 2); if (R() < 0.1) continue; const Lq = Math.min(yb - 2 - yTop, L * (0.55 + 0.45 * vn(x, 7, 8, 3))), sw = (vn(x, 3, 16, 5) - 0.5) * 10; S.seg(x + 1, yTop, x + 1 + sw, yTop + Lq, 3, 2, 1); } }
// a thorn tangle: bare crossing canes
export function thorn(S, R, cx, yb, w, h, n = 26) { for (let i = 0; i < n; i++) { let x = cx + (R() - 0.5) * w * 0.5, y = yb, a = (R() - 0.5) * 1.5, wd = 4; const L = h * (0.35 + 0.6 * R()), st = 7;
    for (let s = 0; s < L / st; s++) { a += (R() - 0.5) * 1.1; a = cl(a, -1.4, 1.4); const nx = x + Math.sin(a) * st, ny = y - Math.cos(a) * st * 0.85; S.seg(x, y, nx, ny, wd, Math.max(2, wd - 0.6), 2); if (R() < 0.35) S.seg(nx, ny, nx + (R() < 0.5 ? -4 : 4), ny - 3, 2, 2, 2); x = nx; y = ny; wd = Math.max(2, wd - 0.35); } } }
// a stump (kind 4 cut top)
export function stump(S, cx, yb, w, h) { S.poly([[cx - w * 0.62, yb], [cx - w * 0.38, yb - h * 0.6], [cx - w * 0.5 + 2, yb - h], [cx + w * 0.5 - 1, yb - h], [cx + w * 0.4, yb - h * 0.6], [cx + w * 0.62, yb]], 2); S.ell(cx, yb - h, w * 0.46, Math.max(2, h * 0.14), 4); }
// a fallen trunk lying across, with a broken end; x0..x1 at the ground
export function fallen(S, R, x0, x1, yb, th) { S.poly([[x0, yb], [x0 + th * 0.2, yb - th], [x1, yb - th * 0.85], [x1 + 3, yb]], 2); S.ell(x0 + 2, yb - th * 0.5, th * 0.3, th * 0.5, 4); for (let i = 0; i < 3; i++) { const x = x0 + (x1 - x0) * (0.2 + 0.25 * i + 0.1 * R()); S.seg(x, yb - th * 0.9, x + (R() - 0.5) * 16, yb - th - 8 - R() * 14, 4, 2, 2); } }
// a column of trunks running off the top (n of them, widths w0..w1), with root flares; k bark
export function boles(S, R, n, yb, w0, w1, o = {}) { const xs = []; for (let i = 0; i < n; i++) { const x = Math.round(((i + 0.2 + 0.6 * R()) * W) / n), w = Math.round(w0 + (w1 - w0) * R()); xs.push(x); const lean = (R() - 0.5) * 0.05; trunk(S, x, yb, S.h + 20, w, { flare: 0.9 + R() * 0.6, lean, bend: (R() - 0.5) * 0.4, top: 0.9, fh: w * 0.7, k: o.k ?? 2 }); roots(S, R, x, yb, w, 2 + Math.floor(R() * 3)); if (o.limbs) for (let j = 0; j < o.limbs; j++) { const y = yb - (60 + R() * (S.h - 100)), dir = R() < 0.5 ? -1 : 1; limb(S, R, x + dir * w * 0.3, y, dir * (0.9 + R() * 0.5), 30 + R() * 50, w * 0.25, { depth: 1, wob: 0.5, sl: 7 }); } } return xs; }
export function reeds(S, R, x0, x1, yb, hmin, hmax, o = {}) { for (let x = x0; x < x1; x += 3 + Math.floor(R() * 3)) { const h = hmin + (hmax - hmin) * R(), lean = (R() - 0.5) * 0.3 + (o.lean ?? 0), tx = x + lean * h; S.seg(x, yb, tx, yb - h, 2, 2, 1); if (o.heads && R() < 0.5) S.seg(tx, yb - h + 2, tx + lean * 8, yb - h - 9, 4, 3, 2); } }
// a bat (wings spread, wing tips up) and a crow (wings up in flight)
export function bat(S, x, y, s = 1, flap = 0) { const f = flap ? -1 : 1; S.poly([[x - 12 * s, y - 5 * s * f], [x - 6 * s, y - 1 * s], [x - 3 * s, y + 1 * s], [x - 5 * s, y + 4 * s], [x - 1 * s, y + 2 * s], [x + 1 * s, y + 2 * s], [x + 5 * s, y + 4 * s], [x + 3 * s, y + 1 * s], [x + 6 * s, y - 1 * s], [x + 12 * s, y - 5 * s * f], [x + 9 * s, y + 1 * s * f], [x + 4 * s, y + 5 * s * 0.4], [x, y + 7 * s], [x - 4 * s, y + 5 * s * 0.4], [x - 9 * s, y + 1 * s * f]], 1); S.rect(x - 2 * s, y - 4 * s, x + 2 * s, y, 1); }
export function crow(S, x, y, s = 1, flap = 1) { S.ell(x, y, 5 * s, 2.6 * s, 1); S.disc(x + 5.5 * s, y - 1.2 * s, 2 * s, 1); S.poly([[x + 7 * s, y - 1.5 * s], [x + 10 * s, y - 0.5 * s], [x + 7 * s, y]], 1); S.poly([[x - 4 * s, y], [x - 8 * s, y + 2 * s], [x - 5 * s, y + 3 * s]], 1);
  S.poly([[x - 3 * s, y - 1 * s], [x - 9 * s, y - 8 * s * flap], [x - 4 * s, y - 6 * s * flap], [x + 1 * s, y - 9 * s * flap], [x + 3 * s, y - 1 * s]], 1); }
// water: a banded surface seen edge-on with ripple dashes and a moon glitter column; o.moon x of the glitter
export function water(T, y0, y1, o = {}) { const sd = o.seed ?? 4, n = y1 - y0;
  for (let y = y0; y < y1; y++) { const t = (y - y0) / n; for (let x = 0; x < W; x++) { const v = 3.1 - t * 2.4 + (vn(x, y * 3, 32, sd) - 0.5) * 0.35; T.px(x, y, at(Wt, v)); } }
  const R = rng(sd * 3 + 1); for (let y = y0 + 1; y < y1; y += 2) { const L = 5 + Math.floor(R() * 12), t = (y - y0) / n; for (let k = 0; k < 4; k++) { const x = Math.floor(R() * W); for (let i = 0; i < L; i++) T.px(x + i, y, at(Wt, 3.6 - t * 2.4 + (R() < 0.5 ? 0.9 : -0.9))); } }
  if (o.moon !== undefined) for (let y = y0 + 1; y < y1; y++) { const t = (y - y0) / n, hw = 3 + t * 15; for (let x = o.moon - hw; x < o.moon + hw; x++) { const q = vn(x * 3, y, 8, sd + 4); if (q > 0.62 && (y % 2 === 0)) T.px(x, y, at(Gl, 4.6 - t * 1.4)); else if (q > 0.5 && y % 2 === 0 && Math.abs(x - o.moon) < hw * 0.5) T.px(x, y, at(Mo, 1)); } } }
// a mirror of what stands above y0 in the water below it, as the water's own darks (a ripple shifts it 2 px)
export function reflect(T, y0, y1, o = {}) { for (let y = y0; y < y1; y++) { const sy = y0 - 1 - (y - y0) * (o.sq ?? 1) | 0; if (sy < 0) break; const sh = Math.round((vn(0, y, 8, 3) - 0.5) * 4);
    for (let x = 0; x < W; x++) { const c = T.get(x + sh, sy); const f = FOG.get(c), s = SKI.get(c); let v; if (f) v = f[0] <= 1 ? 2.2 : f[0] <= 3 ? 1.4 : 0.6; else if (s !== undefined) continue; else continue; const t = (y - y0) / Math.max(1, y1 - y0); T.px(x, y, at(Wt, v - t * 0.8)); } } }
export const smoke = (S, x, y, h = 50, lean = 0.3, sd = 1) => { for (let j = 0; j < h; j += 3) { const r = 2 + (j / h) * 6; S.ell(x + j * lean + Math.sin(j * 0.15 + sd) * 2, y - j, r, r * 0.9, 1); } };

// ---- tree lines along a height map -------------------------------------------------------------------------------------------------
export const firLine = (S, R, hs, g0, g1, h0, h1, wk = 0.5) => { for (let x = Math.floor(R() * g0); x < W; x += g0 + Math.floor(R() * (g1 - g0 + 1))) { const h = h0 + R() * (h1 - h0); fir(S, R, x, hs[x] + 3, h, h * wk * (0.8 + 0.4 * R()), { lean: (R() - 0.5) * 0.04 }); } };
export const oakLine = (S, R, hs, g0, g1, h0, h1, o = {}) => { for (let x = Math.floor(R() * g0); x < W; x += g0 + Math.floor(R() * (g1 - g0 + 1))) { const h = h0 + R() * (h1 - h0); oak(S, R, x, hs[x] + 3, h, Math.max(3, h * 0.1), { limbs: 3, bole: 0.4, ...o, lean: (R() - 0.5) * 0.06 }); } };
export const birchLine = (S, R, hs, g0, g1, h0, h1, o = {}) => { for (let x = Math.floor(R() * g0); x < W; x += g0 + Math.floor(R() * (g1 - g0 + 1))) { const h = h0 + R() * (h1 - h0); birch(S, R, x, hs[x] + 3, h, Math.max(3, h * 0.07), o); } };
// a hut in the strip's own scale (doorway 70): log front, turf or shingle gable, a lit window, no door leaf shown but the dark opening
export function hut(S, x, yb, o = {}) { const w = o.w ?? 130, wall = o.wall ?? 92, rise = o.rise ?? 44, x0 = x - w / 2, x1 = x + w / 2;
  S.rect(x0, yb - wall, x1, yb, 2); S.poly([[x0 - 12, yb - wall + 2], [x, yb - wall - rise], [x1 + 12, yb - wall + 2], [x1 + 12, yb - wall + 8], [x0 - 12, yb - wall + 8]], 1);
  if (o.chim !== false) S.rect(x1 - 30, yb - wall - rise - 6, x1 - 14, yb - wall - 8, 5);
  const dx = o.door ?? x - 22; S.rect(dx, yb - 70, dx + 42, yb, 0); S.rect(dx, yb - 70, dx + 42, yb, 0); return { dx, wall }; }

// a woodcutter's hut at near-life scale painted straight in the strip's tones (doorway 72 x 42, storey 92, eave overhang 12); lit window
// one step more contrast for a far silhouette: run fn(), then ring everything it changed with a dark keyline (leaf's darkest), so the
// shape stands off the layer behind it; used for the hut, the far mill and the heron
export function inked(T, fn, c = Lf[0]) { const before = new Uint32Array(T.d); fn(); const ch = (x, y) => y >= 0 && y < T.h && T.get(x, y) !== before[y * W + (((x % W) + W) % W)];
  const add = []; for (let y = 0; y < T.h; y++) for (let x = 0; x < W; x++) if (!ch(x, y) && (ch(x + 1, y) || ch(x - 1, y) || ch(x, y - 1) || ch(x, y + 1))) add.push([x, y]); for (const [x, y] of add) T.px(x, y, c); }
export function hutPx(T, x, yb, d = 4, o = {}) { const w = o.w ?? 124, x0 = Math.round(x - w / 2), x1 = x0 + w, wall = 92, rise = 40, P = o.lift ? { s: Bk[1], b: Bk[2], m: Bk[3], h: Bk[4] } : pals(d)[2], Q = pals(d)[1], L = (c) => c;   // o.lift: the log walls a ramp step up (far contrast)
  for (let y = yb - wall; y < yb; y++) for (let xx = x0; xx < x1; xx++) { const r = (yb - y) % 23, c = Math.floor((yb - y) / 23), edge = xx >= x1 - 2 ? P.h : xx < x0 + 2 ? P.s : null;
    let col = r < 2 ? P.s : r === 22 ? P.s : r > 18 ? P.b : P.m; if (r === 21 && xx % 5 < 3) col = P.h; const q = hash(Math.floor((xx + c * 13) / 9), c, 4); if (q < 0.12 && r > 3 && r < 18) col = P.b; T.px(xx, y, edge && r > 1 && r < 21 ? edge : col); }
  for (let c = 0; c < 4; c++) for (const e of [x0, x1]) { const y = yb - c * 23 - 21, off = c % 2 ? 4 : 0; for (let j = 0; j < 20; j++) for (let i = 0; i < 5; i++) T.px(e - 3 + i + (e === x1 ? 3 : 0) + off * (e === x1 ? 1 : -1), y + j, j < 2 || j > 17 ? P.s : i > 2 ? P.h : P.m); }
  const dx = o.door ?? x0 + 24; for (let y = yb - 72; y < yb; y++) for (let xx = dx - 4; xx < dx + 46; xx++) { const jamb = xx < dx || xx >= dx + 42 || y < yb - 72 + 0; T.px(xx, y, jamb ? (xx >= dx + 42 ? P.h : P.s) : Lf[0]); }
  for (let xx = dx - 4; xx < dx + 46; xx++) for (let j = 0; j < 9; j++) T.px(xx, yb - 80 + j, j === 0 ? P.h : j > 6 ? P.s : P.b);
  const wx = o.win ?? x1 - 40; for (let y = yb - 64; y < yb - 36; y++) for (let xx = wx; xx < wx + 24; xx++) T.px(xx, y, xx === wx + 11 || y === yb - 51 ? Bk[0] : y < yb - 50 ? Fl[3] : Fl[2]);
  for (let xx = wx - 3; xx < wx + 27; xx++) { T.px(xx, yb - 66, P.h); T.px(xx, yb - 65, P.b); T.px(xx, yb - 35, P.h); T.px(xx, yb - 34, P.s); }
  const S = new Shape(W, T.h); S.poly([[x0 - 14, yb - wall + 3], [x0 + w / 2, yb - wall - rise], [x1 + 14, yb - wall + 3], [x1 + 14, yb - wall + 12], [x0 - 14, yb - wall + 12]], 1);
  S.rect(x1 - 36, yb - wall - rise - 4, x1 - 20, yb - wall - 6, 5); const pp = pals(d); if (o.lift) pp[1] = { s: Lf[1], b: Lf[2], m: Lf[3], h: Gr[3], tex: 'leaf' }; S.paint(T, pp, { rim: o.lift ? 2 : 1, seed: 5 });
  for (let xx = x0 - 14; xx < x1 + 14; xx++) { const t = Math.abs(xx - x0 - w / 2) / (w / 2 + 14); T.px(xx, Math.round(yb - wall + 3 - (1 - t) * (rise + 3)) + 2, Gr[2]); }
  for (let xx = x0 - 14; xx < x1 + 14; xx++) { T.px(xx, yb - wall + 9, Bk[0]); T.px(xx, yb - wall + 10, Bk[0]); } }
