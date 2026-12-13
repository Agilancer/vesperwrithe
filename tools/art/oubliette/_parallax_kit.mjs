// Kit for the Oubliette's parallax strips (self-contained: it imports only px.mjs, palette.mjs and the brush kit).
// A strip is a 512-wide canvas that wraps in x (what is painted past an edge comes round the other side). Everything
// here paints on that torus: courses of stone that tile round the circle, rock strata, moss, wet streaks, chains,
// cages, lanterns, doors, banded light (warm for flame, cold for a grate), black water that reflects what stands over it.
// The area is DARK: the stone sits low on its ramps (deep 2..3, stone 1..3), the accents are few and lit.
import { Img, hash as H0, bayer } from '../px.mjs';
import { ENV as E, ZOMBIE as Z, HERO as HP } from '../palette.mjs';
import { skull as skullB, bone as boneB } from '../deco/_brush.mjs';
export { Img, bayer, E, Z, HP };
export const W = 512;
export const hash = (x, y = 0, s = 0) => H0(((Math.floor(x) % W) + W) % W, y, s);
export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
export const at = (R, i) => R[cl(Math.round(i), 0, R.length - 1)];
export const Dp = E.deep, St = E.stone, Wd = E.wood, Ir = E.iron, Gr = E.grass, Mi = E.mist, Ea = E.earth, Hl = E.hall, Fl = E.flame, Wt = E.water, Gl = E.glass, Bn = Z.bone, Rs = HP.rust, Lt = HP.leather, Rg = Z.ragB, Gd = E.gold, Bz = E.bronze, Pl = E.pool, Lf = E.leaf, Vg = E.verdigris, Mo = E.moon, Wx = E.wax;
export { skullB, boneB };

// ---- ramp lookups: lit(c, d) moves a colour up or down its own ramp; warm / cool carry it across for flame and moon light
const WH = new Map();
for (const R of [Dp, St, Wd, Ir, Gr, Lf, Ea, Hl, Wt, Mi, Gl, Fl, Bz, Vg, Pl, E.bark, E.marble, Bn, Z.rag, Rg, Z.rot, Z.gut, Z.helm, Z.dirt, Rs, Lt, HP.steel, Mo, E.carpet, Gd, Wx, E.sky, E.cloud, E.verdigris, Z.flesh, E.blood]) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
export const where = (c) => WH.get(c);
export const lit = (c, d) => { const w = WH.get(c); if (!w) return c; return w[0][cl(w[1] + d, 0, w[0].length - 1)]; };
// flame light: deep night stone crosses to the warm hall stone, wood / iron / moss just climb their own ramps
export const warm = (c, k) => { const w = WH.get(c); if (!w) return c; const [R, i] = w;
  if (R === Dp || R === St || R === Ea || R === Hl) { const b = R === St || R === Hl ? i * 0.72 : i; return Wd[cl(Math.round(b - 0.5 + k), 0, 5)]; }
  return R[cl(i + k, 0, R.length - 1)]; };
// moon light through a grate: stone and deep cross to the blue-lit stone ramp
export const cool = (c, k) => { const w = WH.get(c); if (!w) return c; const [R, i] = w;
  if (R === Dp) return Pl[cl(i - 1 + k, 0, 7)]; if (R === St) return Pl[cl(i + k, 0, 7)];
  return R[cl(i + k, 0, R.length - 1)]; };

export class Tx extends Img {
  constructor(h) { super(W, h); }
  px(x, y, c) { x = ((Math.floor(x) % W) + W) % W; y = Math.floor(y); if (y >= 0 && y < this.h) this.d[y * W + x] = c; return this; }
  get(x, y) { x = ((Math.floor(x) % W) + W) % W; return y >= 0 && y < this.h ? this.d[y * W + x] : 0; }
  rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, c); return this; }
  poly(pts, c) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } const f = typeof c === 'function' ? c : null;
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.px(x, y, f ? f(x, y) : c); } return this; }
  map(x0, y0, x1, y1, fn) { for (let y = Math.max(0, y0 | 0); y < Math.min(this.h, y1 | 0); y++) for (let x = x0 | 0; x < (x1 | 0); x++) { const xx = ((x % W) + W) % W, c = this.d[y * W + xx]; if (c >>> 24) this.d[y * W + xx] = fn(c, x, y); } }
  a(x, y) { return this.get(x, y) >>> 24; }
}
// a periodic value noise round the strip: N lattice points, smooth between
export const pn = (x, N, s = 0) => { const u = ((((x % W) + W) % W) / W) * N, i = Math.floor(u), f = u - i, a = H0(i % N, 0, s), b = H0((i + 1) % N, 0, s), t = f * f * (3 - 2 * f); return a + (b - a) * t; };
export const rr = (s) => { let t = s >>> 0; return () => { t = (t + 0x6d2b79f5) >>> 0; let r = t; r = Math.imul(r ^ (r >>> 15), r | 1); r ^= r + Math.imul(r ^ (r >>> 7), r | 61); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; };

// ---- light
// a banded pool: lifts what is painted up its own ramp (warm: flame; cool: moon). Only the rim is dithered.
export function glow(T, cx, cy, rx, ry, steps = 3, o = {}) { const f = o.cool ? cool : warm; if (!o.cool) { rx = Math.min(rx, 26); ry = Math.min(ry, 30); steps = Math.min(steps, 3); }
  T.map(cx - rx, cy - ry, cx + rx + 1, cy + ry + 1, (c, x, y) => { let d = Math.hypot((x + 0.5 - cx) / rx, (y + 0.5 - cy) / ry); if (o.under && y > cy) d *= 1 + ((y - cy) / ry) * 0.35; if (d >= 1) return c;
    const t = (1 - d) * steps + (bayer(x, y) - 0.5) * (o.dither ?? 0.9), k = Math.floor(t + 0.001); return k <= 0 ? c : f(c, Math.min(steps, k)); }); }
// light cut by a polygon (a shaft through a grate): fall(x, y) in 0..1 gives its strength
export function shaftOn(T, pts, steps, o = {}) { const M = new Tx(T.h); M.poly(pts, 1); let x0 = 1e9, x1 = -1e9; for (const p of pts) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); }
  T.map(x0, 0, x1 + 1, T.h, (c, x, y) => { if (!M.get(x, y)) return c; const t = o.fall ? o.fall(x, y) : 1; if (t <= 0) return c; const k = Math.floor(t * steps + (bayer(x, y) - 0.5) * 0.8); return k <= 0 ? c : (o.warm ? warm : cool)(c, Math.min(steps, k)); }); }
// step what is painted in a box up or down its ramp (a cast shadow, the far dark). mask(x, y) -> bool limits it.
export const shade = (T, x0, y0, x1, y1, d = 1, mask) => T.map(x0, y0, x1, y1, (c, x, y) => (mask && !mask(x, y) ? c : lit(c, -d)));
// vertical fall-off: the edge sinks into the dark in `steps` hard bands (a dithered seam between them)
export const sink = (T, y0, y1, steps, fromTop = true, d = 1) => { for (let k = 0; k < steps; k++) { const h = Math.round(((y1 - y0) / (steps * 2.4)) * (steps - k)), ya = fromTop ? y0 : y1 - h; T.map(0, ya, W, ya + h, (c, x, y) => (bayer(x, y) < 0.5 || k === steps - 1 ? lit(c, -d) : c)); } };
// a lit rim on every edge of an alpha picture that faces up or to the right (one light, upper right)
export function rim(T, d = 1) { const src = new Uint32Array(T.d), A = (x, y) => (T.get(x, y) >>> 24); const out = []; for (let y = 0; y < T.h; y++) for (let x = 0; x < W; x++) { const c = src[y * W + x]; if (!(c >>> 24)) continue; if (!A(x, y - 1) || !A(x + 1, y)) out.push([x, y, lit(c, d)]); } for (const [x, y, c] of out) T.d[y * W + x] = c; }
// a dark selective outline round an alpha picture (the area's deepest dark, on the sides away from the light)
export function edge(T, c = Dp[0]) { const src = new Uint32Array(T.d), A = (x, y) => (y >= 0 && y < T.h ? src[y * W + (((x % W) + W) % W)] >>> 24 : 0); for (let y = 0; y < T.h; y++) for (let x = 0; x < W; x++) { if (A(x, y)) continue; if (A(x - 1, y) || A(x, y + 1)) T.d[y * W + x] = c; } }

// ---- stone
// courses of dressed stone that tile round the circle: bh tall, blocks wmin..wmax wide, the joints broken, a lit arris on top
export function masonry(T, x0, y0, x1, y1, R, base, o = {}) { const bh = o.bh ?? 8, sd = o.seed ?? 1, wmin = o.wmin ?? 14, wmax = o.wmax ?? 28, vary = o.vary ?? 1, rows = Math.ceil((y1 - y0) / bh), full = x1 - x0 >= W;
  for (let r = 0; r < rows; r++) { const rn = rr(sd * 977 + r * 31 + 7); let cuts = [], s0 = 0, p;
    if (full) { s0 = Math.floor(rn() * wmax); p = s0; cuts.push(p); for (;;) { const w = wmin + Math.floor(rn() * (wmax - wmin + 1)); if (p + w + wmin > s0 + W) break; p += w; cuts.push(p); } cuts.push(s0 + W); }
    else { p = x0 - Math.floor(rn() * wmax); cuts.push(p); for (;;) { p += wmin + Math.floor(rn() * (wmax - wmin + 1)); cuts.push(p); if (p >= x1) break; } }
    for (let k = 0; k + 1 < cuts.length; k++) { const a = cuts[k], b = cuts[k + 1], id = hash(r * 7 + k, r, sd), bt = base + (id < 0.2 ? -1 : id > 0.84 ? 1 : 0) * vary;
      const pit = hash(k, r, sd + 5) < 0.4 ? [2 + Math.floor(hash(k, r, sd + 6) * Math.max(1, b - a - 6)), 2 + Math.floor(hash(k, r, sd + 7) * (bh - 6))] : null, chip = hash(k, r, sd + 8) < 0.22;
      for (let j = 0; j < bh; j++) { const y = y0 + r * bh + j; if (y >= y1) break; for (let x = a; x < b; x++) { if (!full && (x < x0 || x >= x1)) continue; const lx = x - a; let t = bt;
          if (j === bh - 1) t = base - 2; else if (lx === 0) t = base - 2; else if (j === 0) t = bt + 1; else if (j >= bh - 3) t = bt - 1; else if (lx === b - a - 1) t = bt + 0.6;
          if (pit && j === pit[1] + 1 && (lx === pit[0] || lx === pit[0] + 1)) t = bt - 1; if (chip && j === 1 && lx >= b - a - 4 && lx < b - a - 1) t = bt + 1.4;
          T.px(x, y, at(R, t)); } } } } }
// a stone slab floor seen edge-on (flagstones along the walking line): a lit lip, then courses that fall into shadow
export function flagFloor(T, y0, y1, R, base, o = {}) { masonry(T, 0, y0, W, y1, R, base, { bh: o.bh ?? 8, wmin: o.wmin ?? 22, wmax: o.wmax ?? 40, seed: o.seed ?? 9 });
  for (let x = 0; x < W; x++) T.px(x, y0, at(R, base + 2)); }
// rough-hewn rock: strata that wander, a lit ledge under each, fractures that run down
export function strata(T, x0, y0, x1, y1, R, base, o = {}) { const sd = o.seed ?? 4, bandH = o.band ?? 14, amp = o.amp ?? 10, N = o.N ?? 8;
  for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) { const off = pn(x, N, sd) * amp, id = Math.floor((y - y0 + off) / bandH), idUp = Math.floor((y - 1 - y0 + off) / bandH), idDn = Math.floor((y + 1 - y0 + off) / bandH), bt = base + (hash(id, 3, sd) < 0.25 ? -1 : hash(id, 3, sd) > 0.78 ? 1 : 0);
    let t = bt; if (id !== idUp) t = bt + 1; else if (id !== idDn) t = bt - 1.4; else if (hash(x >> 2, id * 5 + ((y - y0 + off) / 3 | 0), sd + 3) < 0.14) t = bt - 1;
    T.px(x, y, at(R, t)); }
  const cr = o.cracks ?? 10; for (let k = 0; k < cr; k++) { let x = Math.floor(hash(k, 1, sd + 11) * W), y = y0 + Math.floor(hash(k, 2, sd + 11) * (y1 - y0) * 0.5), len = 14 + Math.floor(hash(k, 3, sd + 11) * 40);
    for (let j = 0; j < len && y + j < y1; j++) { if (hash(k, j, sd + 12) < 0.3) x += hash(k, j, sd + 13) < 0.5 ? -1 : 1; T.px(x, y + j, at(R, base - 2)); T.px(x + 1, y + j, at(R, base + 1)); } } }
// moss: a hanging (or, o.up, a growing) clump in pairs of columns, never a lone pixel; lit on the right column
export function moss(T, x, y, w, len, seed = 1, o = {}) { const up = o.up, b = o.b ?? 2;
  for (let i = 0; i < w; i++) { const g = i >> 1, l = Math.max(2, Math.round(len * (0.4 + 0.6 * hash(g, seed, 3)) * Math.sin(((i + 0.5) / w) * Math.PI)));
    for (let j = 0; j < l; j++) T.px(x + i, up ? y - j : y + j, at(Gr, b + (i & 1 ? 0.7 : -0.3) + (j > l * 0.6 ? 0.8 : 0) - (j === 0 ? 0.8 : 0))); } }
// a wet streak down a wall from y0: a dark edge and a wet highlight on its right, broken into runs
export function streak(T, x, y0, len, seed = 1, o = {}) { const hi = o.hi ?? Mi[1], d = o.d ?? 1; let xx = x;
  for (let j = 0; j < len; j++) { if (hash(j, seed, 21) < 0.06) xx += hash(j, seed, 22) < 0.5 ? -1 : 1; if ((j + Math.floor(hash(seed, 4, 3) * 9)) % 23 > 17) continue; const c = T.get(xx, y0 + j); if (!(c >>> 24)) continue;
    T.px(xx, y0 + j, lit(c, -d)); T.px(xx + 1, y0 + j, j % 7 < 5 ? hi : lit(c, 1)); } }
// seep: a patch of stain on stone (a lime-streaked, damp patch) in hard bands, mask by a half-ellipse hanging from y
export function damp(T, cx, y, rx, ry, d = 1) { T.map(cx - rx, y, cx + rx + 1, y + ry, (c, x, yy) => (Math.hypot((x + 0.5 - cx) / rx, (yy + 0.5 - y) / ry) < 1 && bayer(x, yy) < 0.55 ? lit(c, -d) : c)); }

// ---- iron, timber, chain
export const strap = (T, x0, y0, x1, y1, R = Ir, base = 2) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(R, y === y0 ? base + 1.5 : y === y1 - 1 ? base - 1.5 : base)); };
export const bolt = (T, x, y, R = Ir, b = 3) => { T.px(x, y, at(R, b + 1)); T.px(x + 1, y, at(R, b)); T.px(x, y + 1, at(R, b - 1)); T.px(x + 1, y + 1, at(R, b - 1)); };
// a vertical post / a horizontal beam: oak with its grain in runs, a lit edge to the right (top)
export function post(T, x0, y0, y1, w, R = Wd, b = 2.4, o = {}) { for (let x = 0; x < w; x++) for (let y = y0; y < y1; y++) { let t = b; if (x === 0) t = b - 1.4; else if (x >= w - 1) t = b + 1.4; else if (x > w * 0.55) t = b + 0.5; else if (hash(x, Math.floor((y + (o.seed ?? 0)) / 5), 6) < 0.15) t = b - 1; T.px(x0 + x, y, at(R, t)); } }
export function beam(T, x0, y0, x1, th, R = Wd, b = 2.4, o = {}) { for (let y = 0; y < th; y++) for (let x = x0; x < x1; x++) { let t = b; if (y === 0) t = b + 1.4; else if (y === th - 1) t = b - 1.8; else if (y > th * 0.6) t = b - 0.8; else if (hash(Math.floor(x / 4), y, 9 + (o.seed ?? 0)) < 0.14) t = b - 1; T.px(x, y0 + y, at(R, t)); } }
// oak boards upright, pw wide, the grain in runs, a dark joint and a lit edge
export function oak(T, x0, y0, x1, y1, base = 2.4, o = {}) { const pw = o.pw ?? 8, sd = o.seed ?? 3, R = o.R || Wd;
  for (let x = x0; x < x1; x++) { const k = Math.floor((x - x0) / pw), lx = (x - x0) % pw, hv = hash(k, 1, sd); for (let y = y0; y < y1; y++) { let t = base + (hv < 0.3 ? -0.8 : hv > 0.75 ? 0.8 : 0);
    if (lx === 0) t = base - 1.8; else if (lx === pw - 1) t -= 0.8; else if (lx === 1) t += 0.7; else if (hash(Math.floor(x / 2), Math.floor((y + k * 7) / 6), sd) < 0.16) t -= 1; else if (hash(Math.floor(x / 2), Math.floor((y + k * 11) / 3), sd + 4) < 0.07) t += 1; T.px(x, y, at(R, t)); } } }
// a chain hung from (x, y0) to y1: interlocking links, a round link 4 wide and an edge-on link 2 wide, lit on the right
export function chain(T, x, y0, y1, o = {}) { const R = o.R || Ir, b = o.b ?? 2.6, pitch = o.pitch ?? 5, big = o.big;
  for (let y = y0, k = 0; y < y1; y += pitch, k++) { const rowsN = Math.min(pitch + 1, y1 - y);
    if (k % 2 === 0) { for (let j = 0; j < rowsN; j++) { const e = j === 0 || j === pitch; for (const [dx, c] of [[-1, b - 0.8], [0, e ? b + 1 : b - 1.5], [1, e ? b + 1 : b - 1.5], [2, b + 1.2]]) { if (!e && (dx === 0 || dx === 1)) continue; T.px(x + dx - (big ? 0 : 0), y + j, at(R, c)); } } }
    else for (let j = 0; j < rowsN; j++) { T.px(x, y + j, at(R, b - 0.5)); T.px(x + 1, y + j, at(R, b + 1.2)); } } }
// a fine chain far away: 2 wide, banded every two rows (a link, a link), never a dotted line
export function chainF(T, x, y0, y1, R = Ir, b = 2.4) { for (let y = y0; y < y1; y++) { const k = Math.floor((y - y0) / 2) % 2; T.px(x, y, at(R, k ? b - 1.2 : b)); T.px(x + 1, y, at(R, k ? b : b + 1.4)); } }
// a catenary of chain between two points (two wide), sag px
export function swag(T, x0, y0, x1, y1, sag, o = {}) { const n = Math.abs(x1 - x0), R = o.R || Ir, b = o.b ?? 2.4; let last = null;
  for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = Math.round(y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag), k = Math.floor(i / 2) % 2; T.px(x, y, at(R, k ? b - 1 : b + 0.6)); T.px(x, y + 1, at(R, k ? b + 0.6 : b - 1.2)); last = y; } }
// an iron ring (a hoop, edge-on from the front it is a ring): r outer, lit upper right
export function hoop(T, cx, cy, r, th = 2, R = Ir, b = 2.6) { for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r || d < r - th) continue; const l = (dx * 0.6 - dy * 0.75) / (d || 1); T.px(x, y, at(R, b + (l > 0.35 ? 1.2 : l < -0.4 ? -1.2 : 0))); } }
export function bar(T, x0, y0, x1, y1, w, R, b, o = {}) { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L; let nx = -uy, ny = ux; if (nx - ny < 0) { nx = -nx; ny = -ny; } const hw = w / 2, pad = Math.ceil(hw) + 2;
  for (let y = Math.floor(Math.min(y0, y1) - pad); y <= Math.ceil(Math.max(y0, y1) + pad); y++) for (let x = Math.floor(Math.min(x0, x1) - pad); x <= Math.ceil(Math.max(x0, x1) + pad); x++) { const px = x + 0.5 - x0, py = y + 0.5 - y0, t = px * ux + py * uy, s = px * nx + py * ny; if (t < -0.5 || t > L + 0.5 || Math.abs(s) > hw) continue;
    const u = s / hw; let tn = b; if (w >= 2) { if (u > 0.45) tn += 1; if (u < -0.5) tn -= 1; } else if (u > 0) tn += 1; if (o.grain && hash(Math.floor(t / 5), Math.floor((s + 80) / 2), o.seed ?? 3) < 0.16) tn -= 1; T.px(x, y, at(R, tn)); } }

// ---- the gaol's furniture
// a cell or cage door in its jamb: oak boards, two iron straps with their hinge eyes, a lock plate, a grille (bars) or a hatch.
// kind: 'grille' (barred window at head height) | 'hatch' (food slot) | 'bars' (the whole upper door is bars) | 'plank'
export function cellDoor(T, x, y, w, h, o = {}) { const kind = o.kind || 'grille', b = o.b ?? 2, sd = o.seed ?? 3;
  oak(T, x, y, x + w, y + h, b, { pw: o.pw ?? 8, seed: sd });
  const ys = [y + Math.round(h * 0.16), y + Math.round(h * 0.8)];
  for (const yy of ys) { strap(T, x, yy, x + w, yy + 3, Ir, 2); bolt(T, x + w - 5, yy, Ir, 3); bolt(T, x + Math.floor(w / 2), yy, Ir, 3); hoop(T, x + 1, yy + 1, 2, 1, Ir, 2); }
  if (kind === 'grille') { const gx = x + Math.floor(w / 2) - 6, gy = y + Math.round(h * 0.3); T.rect(gx, gy, 12, 10, at(Dp, 0.2)); for (let i = 0; i < 4; i++) T.rect(gx + 1 + i * 3, gy, 1, 10, at(Ir, 3)); strap(T, gx - 1, gy - 1, gx + 13, gy, Ir, 3); strap(T, gx - 1, gy + 10, gx + 13, gy + 11, Ir, 1.6); }
  if (kind === 'bars') { const gx = x + 3, gy = y + 3, gw = w - 6, gh = Math.round(h * 0.52); T.rect(gx, gy, gw, gh, at(Dp, 0.2)); for (let i = 0; i <= gw; i += 4) T.rect(gx + i, gy, 2, gh, at(Ir, 3 + (i > gw * 0.5 ? 0.5 : 0))); strap(T, gx - 1, gy + Math.round(gh * 0.5), gx + gw + 1, gy + Math.round(gh * 0.5) + 2, Ir, 2.4); strap(T, gx - 2, gy - 2, gx + gw + 2, gy, Ir, 3); strap(T, gx - 2, gy + gh, gx + gw + 2, gy + gh + 2, Ir, 1.6); }
  if (kind === 'hatch') { const gx = x + Math.floor(w / 2) - 5, gy = y + Math.round(h * 0.62); T.rect(gx, gy, 10, 5, at(Dp, 0)); strap(T, gx - 1, gy - 1, gx + 11, gy, Ir, 2.8); }
  const lx = x + w - 9, ly = y + Math.round(h * 0.52); T.rect(lx, ly, 6, 7, at(Ir, 2)); T.rect(lx, ly, 6, 1, at(Ir, 3.4)); T.px(lx + 2, ly + 3, at(Dp, 0)); T.px(lx + 2, ly + 4, at(Dp, 0));
  for (let k = 0; k < 2; k++) T.rect(x + w - 3 + k, ly - 2 + k * 0, 1, 1, at(Ir, 3)); }
// an oil lantern hung on its chain (wick lit): o.lit false = out. Returns the flame centre.
export function lantern(T, x, y, o = {}) { const len = o.len ?? 12; if (len > 0) chain(T, x, y - len, y, { pitch: 4, b: 2.4 });
  T.rect(x - 2, y, 6, 2, at(Ir, 2.8)); T.rect(x - 1, y - 1, 4, 1, at(Ir, 3.4));
  for (let j = 0; j < 8; j++) for (let i = -2; i <= 3; i++) { const edge = i === -2 || i === 3 || j === 7; T.px(x + i, y + 2 + j, edge ? at(Ir, 1.6 + (i === 3 ? 1.2 : 0)) : o.lit === false ? at(Dp, 1) : at(Fl, 2 + (i >= 0 && i <= 1 && j > 1 && j < 6 ? 1.6 : 0.6))); }
  T.rect(x - 2, y + 9, 6, 1, at(Ir, 1.4)); return [x + 0.5, y + 5]; }
// a wall torch: iron bracket, a wrapped pitch head, a standing flame. Returns the flame centre.
export function torch(T, x, y, o = {}) { const h = o.h ?? 9;
  for (let j = 0; j < 12; j++) { const hw = j < 2 ? 2 + j : j > 9 ? 3 : 4; for (let i = -hw; i <= hw; i++) { const band = j % 4 === 3; T.px(x + i + 1, y + j, j < 2 ? at(Dp, 0) : band ? at(Rg, 0.2) : at(Lt, 0.8 + (i > 1 ? 1.2 : i < -2 ? -0.6 : 0.3) + (j > 7 ? -0.3 : 0))); } }
  for (let j = 12; j < 16; j++) { const hw = 6 - (j - 12); for (let i = -hw; i <= hw; i++) T.px(x + i + 1, y + j, at(Ir, 2.2 + (i > 1 ? 1.2 : i < -2 ? -0.8 : 0))); } T.rect(x - 5, y + 12, 13, 1, at(Ir, 3.6));
  for (let j = 16; j < 30; j++) { T.px(x, y + j, at(Ir, 1.8)); T.px(x + 1, y + j, at(Ir, 2.8)); }
  bar(T, x - 9, y + 26, x + 1, y + 22, 3, Ir, 2.4); bar(T, x - 9, y + 30, x, y + 24, 2, Ir, 2.2); T.rect(x - 11, y + 22, 3, 10, at(Ir, 2.6)); bolt(T, x - 11, y + 24, Ir, 3.4);
  for (let j = 0; j < h; j++) { const t = j / h, hw = Math.max(0, Math.round(3 * Math.sin(Math.pow(1 - t, 0.75) * Math.PI * 0.5) - t * 1.2)); for (let i = -hw; i <= hw; i++) { const d = Math.abs(i) / Math.max(1, hw); T.px(x + 1 + i, y - 1 - j, at(Fl, d < 0.4 && t < 0.55 ? 3 : d < 0.8 && t < 0.8 ? 2.2 : 1.2)); } }
  return [x + 1, y - 3]; }
// a flame: wide at the base, a point on top, hard bands
export function flameT(T, cx, yb, h, w = 3) { for (let j = 0; j < h; j++) { const t = j / h, hw = Math.max(0, Math.round(w * Math.sin(Math.pow(1 - t, 0.75) * Math.PI * 0.5) * (t < 0.15 ? 0.7 : 1) - t * 1.2)); for (let i = -hw; i <= hw; i++) { const d = Math.abs(i) / Math.max(1, hw), band = d < 0.35 && t < 0.6 ? 4 : d < 0.7 && t < 0.8 ? 3 : t < 0.9 ? 2 : 1; T.px(cx + i, yb - 1 - j, at(Fl, band - (j > h - 3 ? 0.5 : 0))); } } }
// a gibbet cage (side-on): a body-shaped cage of vertical iron bars and hoops: head ring, shoulders wider, waist, a foot plate.
// o.skull puts a skull in the head ring; hung from (cx, y) by its ring.
export function cage(T, cx, y, w, h, o = {}) { const R = o.R || Ir, hh = Math.round(h * 0.18);
  const half = (j) => { const t = j / h; let k = t < 0.16 ? 0.46 + t * 2 : t < 0.3 ? 0.78 + (t - 0.16) * 1.4 : t < 0.62 ? 1 : t < 0.9 ? 1 - (t - 0.62) * 0.9 : 0.72 - (t - 0.9) * 2; return Math.max(2, Math.round((w / 2) * k)); };
  for (let j = 0; j < h; j++) { const hw = half(j); for (let i = -hw; i <= hw; i++) { const edge = Math.abs(i) >= hw - 1, hoopRow = j === Math.round(h * 0.17) || j === Math.round(h * 0.46) || j === Math.round(h * 0.78) || j === 0 || j === h - 1; const bar_ = (i + 200) % 5 === 0 && !edge;
      if (edge) T.px(cx + i, y + j, at(R, 2.2 + (i > 0 ? 1.4 : -0.8))); else if (hoopRow) T.px(cx + i, y + j, at(R, 2.6 + (i > 0 ? 0.8 : 0))); else if (bar_) T.px(cx + i, y + j, at(R, 2.4 + (i > 0 ? 0.8 : -0.4))); else T.px(cx + i, y + j, at(Dp, 0.2)); } }
  if (o.skull) skullB(T, cx - 3, y + Math.round(h * 0.06), Bn, 1.2, 0); for (let j = -5; j < 0; j++) T.px(cx, y + j, at(R, 3)), T.px(cx + 1, y + j, at(R, 3.6)); hoop(T, cx + 0.5, y - 7, 3, 1, R, 3); }
// the pool of a hanging lamp / torch: warm, under it
export const lampPool = (T, c, rx = 34, ry = 40, steps = 3) => glow(T, c[0], c[1], rx, ry, steps, { under: true });
// vertical ladder: two stiles, rungs every 8
export function ladder(T, x, y0, y1, w = 12, R = Wd, b = 2.2) { post(T, x, y0, y1, 3, R, b); post(T, x + w - 3, y0, y1, 3, R, b + 0.2); for (let y = y0 + 4; y < y1 - 2; y += 8) { T.rect(x + 3, y, w - 6, 2, at(R, b + 0.6)); T.rect(x + 3, y, w - 6, 1, at(R, b + 1.4)); } }
// black water over the strip's lower band: it reflects what stands above yw (squashed, shifted by ripples), in the water ramp
export function water(T, yw, y1, o = {}) { const sd = o.seed ?? 3, src = new Uint32Array(T.d), gain = o.gain ?? 3.4;
  for (let y = yw; y < y1; y++) { const dy = y - yw, sy = yw - 1 - Math.round(dy * (o.sq ?? 0.9)), rip = Math.round(Math.sin(dy * 0.8 + sd) * (0.8 + dy / 18));
    for (let x = 0; x < W; x++) { const sx = (((x + rip) % W) + W) % W, c = sy >= 0 ? src[sy * W + sx] : 0; let out; if (!(c >>> 24)) out = Wt[0]; else { const w = WH.get(c), lum = w ? w[1] / (w[0].length - 1) : 0.3; out = Wt[cl(Math.round(lum * gain) - (dy > 18 ? 1 : 0), 0, 3)]; } T.px(x, y, out); } }
  for (let dy = 1; dy < y1 - yw; dy += 2 + (dy >> 3)) for (let k = 0; k < 3; k++) { const x0 = Math.floor(hash(dy, k, sd + 9) * W), len = 5 + Math.floor(hash(dy, k, sd + 10) * 9); for (let i = 0; i < len; i++) T.px(x0 + i, yw + dy, at(Wt, 3)); }
  for (let x = 0; x < W; x++) T.px(x, yw, (x >> 3) % 3 === 0 ? at(Mi, 1) : at(Wt, 3)); }
// a skull stack or lone skull: skull(T, x, y, size 0|1)
export const skull = (T, x, y, s = 0, b = 1.4) => skullB(T, x, y, Bn, b, s);
export const bone = (T, x0, y0, x1, y1, b = 1.4) => boneB(T, x0, y0, x1, y1, Bn, b);

// ---- arches and piers
// an arch: the opening (fill(x, y) -> colour, or none) and the ring of voussoirs round it (t thick), n stones over the half circle;
// o.legs: the straight sides go on down that many px as quoined jambs
export function archRing(T, cx, yb, hw, rise, t, o = {}) { const R = o.R || St, base = o.base ?? 2.6, n = o.n ?? 9, legs = o.legs ?? 0, ya = Math.floor(yb - rise - t - 1), yz = yb + legs;
  for (let y = ya; y < yz; y++) for (let x = Math.floor(cx - hw - t - 1); x <= Math.ceil(cx + hw + t); x++) { const dx = x + 0.5 - cx, dy = yb - (y + 0.5); let inner, outer;
    if (dy <= 0) { inner = Math.abs(dx) < hw; outer = Math.abs(dx) < hw + t; } else { const ei = dy / rise, eo = dy / (rise + t); inner = ei <= 1 && Math.abs(dx) < hw * Math.sqrt(Math.max(0, 1 - ei * ei)); outer = eo <= 1 && Math.abs(dx) < (hw + t) * Math.sqrt(Math.max(0, 1 - eo * eo)); }
    if (inner) { if (o.fill) { const c = o.fill(x, y, dx, dy); if (c) T.px(x, y, c); } continue; } if (!outer) continue;
    let tn = base, seam = false;
    if (dy > 0) { const ang = Math.atan2(dy / rise, dx / hw), k = Math.floor(ang / (Math.PI / n)), fr = (ang % (Math.PI / n)) / (Math.PI / n); seam = fr < 0.09 || fr > 0.91; tn += (k % 2 ? -0.8 : 0.2) + (dx > 0 && dy > 0 ? 0.6 : 0); }
    else { const ky = Math.floor((y - yb) / 8), jx = ((Math.abs(dx) - hw) < t - 3) || ky % 2 === 0; seam = (y - yb) % 8 === 7 || (!jx); tn += (ky % 2 ? -0.5 : 0.3) + (dx > 0 ? 0.6 : -0.4); if (!jx) continue; }
    T.px(x, y, at(R, seam ? base - 2 : tn)); } }
// a pier / pilaster: courses, shaded across (dark left, lit right), a lit cap line
export function pier(T, x0, y0, y1, w, R = St, base = 2.4, o = {}) { masonry(T, x0, y0, x0 + w, y1, R, base, { bh: 8, wmin: w, wmax: w, seed: o.seed ?? 6, vary: 0 });
  T.map(x0, y0, x0 + w, y1, (c, x, y) => { const u = (x - x0 + 0.5) / w; return u < 0.2 ? lit(c, -1) : u > 0.78 ? lit(c, 1) : c; }); }
