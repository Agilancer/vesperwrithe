// The Gallery of Mirrors painter kit (the PAR builder's: background objects `mib_` and, re-exported by `_parallax_kit.mjs`, the parallax strips), so ONE landmark has
// ONE design wherever it stands: the plate mirror in its silver frame, the pier glass, the crystal chandelier, the mirror dome, the crumbling bridge's arch, the veil
// of crape, the empty frame are the same builders in a strip and as a landmark.
// The place (docs/briefs/art-mirrors.md): a long state gallery walled in MIRRORS: silvered glass in bays between silver-leaf pilasters, foxed and clouded, cracked in
// stars; a maze of mirror partitions; mirrors veiled in black crape; smoked glass; BLACK LACQUER and SILVER leaf (never gilt). A mirror shows a DIM, INVERTED, COOLER
// ghost of the room opposite (its moonlit windows, its dado, its chandeliers, flipped), never the hero and never a bright copy. Moonlight from the UPPER RIGHT (tops +2,
// right faces +1, left faces and feet -1), hard bands, contact shadows down and to the left. Outline ink ENV.deep[0]. Master ramps only (ENV / ZOMBIE / HERO).
// Everything side-on; round things (chandelier rings, domes) are elevations, never top-down ellipses; nothing rotated or scaled as a bitmap.
import { Img, hash as H0, bayer, mix } from '../px.mjs';
import { ENV as E, ZOMBIE as Z, HERO as HR } from '../palette.mjs';
import { outline } from '../deco/_brush.mjs';
export { Img, bayer, mix, outline, E, Z, HR };
export const W = 512;
export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
export const at = (R, i) => R[cl(Math.round(i), 0, R.length - 1)];
export const hash = (x, y = 0, s = 0) => H0(Math.floor(x), Math.floor(y), s);
// a hash that repeats every 512 across (strips wrap), and periodic value noise (sx divides 512)
export const hx = (x, y = 0, s = 0) => H0(((Math.floor(x) % W) + W) % W, Math.floor(y), s);
export const pn = (x, y, sx, sy, sd = 0) => { const n = Math.round(W / sx), fx = x / sx, fy = y / sy, xi = Math.floor(fx), yi = Math.floor(fy), u = fx - xi, v = fy - yi, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
  const h = (i, j) => H0(((i % n) + n) % n, j, sd), a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1); return a + (b - a) * su + (c - a) * sv + (a - b - c + d) * su * sv; };
export const pmod = (x, m = W) => ((x % m) + m) % m;

// ---- master ramps and the wing's working ramps (every entry a master colour, darkest first) -----------------------------------------------------------------------
export const Dp = E.deep, St = E.stone, Sk = E.sky, Ms = E.mist, Gl = E.glass, Mo = E.moon, Ir = E.iron, Hs = HR.steel, Hi = HR.iron, Gv = E.glassV, Hr = Z.hair,
  Hm = Z.helm, Wd = E.wood, Bk = E.bark, Mb = E.marble, Po = E.pool, Wt = E.water, Fl = E.flame, Wx = E.wax, Gd = E.gold, Cd = E.cloud, Ea = E.earth, Sh = Z.shroud;
export const OL = Dp[0];
export const SV = [Dp[0], Hi[0], Hi[1], Hs[0], Hi[2], Hs[1], Ir[4], Hs[2], Hs[3]];          // SILVER leaf           10 15 33 45 60 88 107 147 207 (tarnish in the hollows)
export const LQ = [Dp[0], Dp[1], Dp[2], Dp[3], Dp[4], Dp[5]];                               // black LACQUER          10 17 27 39 55 75 (gloss lines from SV)
export const MG = [Dp[0], Gl[0], Dp[2], Ms[0], Hs[0], Ms[1], Ir[3], Ms[2], Hs[2], Hs[3]];   // MIRROR glass          10 18 27 34 45 55 69 88 | 147 207 glints only
export const CR = [Dp[0], Hr[0], Hr[1], Sh[0], Hr[2]];                                       // black CRAPE            10 14 31 40 53
export const VV = [Dp[0], Hr[0], Gv[0], Gv[1], Hr[2]];                                       // violet-black VELVET    10 14 15 29 53 (crests grey-violet)
export const ST = [Dp[0], St[0], St[1], St[2], St[3], St[4], St[5], St[6]];                   // castle STONE           10 13 24 38 57 83 114 153
export const WB = [Dp[0], Wd[0], Wd[1], Wd[2], Wd[3], Wd[4]];                                // backing / stretcher WOOD 10 16 29 46 69 100
export const FX = [Hm[0], Hm[1], Hm[2]];                                                     // FOXING                 27 50 83
export const NI = [Sk[0], Sk[1], Sk[2], Sk[3], Sk[4], Sk[5], Sk[6], Sk[7]];                   // night sky / SMOKED glass 4 10 17 26 37 53 72 97
const ALL = [SV, LQ, MG, CR, VV, ST, WB, FX, NI, Ms, Po, Mb, Mo, Fl, Wx, Bk, Ea, Hr, Sh, Gv, Wt, Cd, Ir, Hi, Hs, Gd, Dp, St, Sk, Gl], WH = new Map();
for (const R of ALL) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
// step a colour along its own (first registered) ramp: a hard band of shade, never noise
export const lit = (c, d) => { if (!d) return c; const w = WH.get(c); return w ? at(w[0], w[1] + d) : c; };
export const lum = (c) => 0.299 * (c & 255) + 0.587 * ((c >> 8) & 255) + 0.114 * ((c >> 16) & 255);
// the light: upper right. face(dot of a surface normal with it) -> +2 top, +1 right, 0 front, -1 left and feet
export const LX = 0.6, LY = -0.8;
export const face = (nx, ny) => { const d = nx * LX + ny * LY; return d > 0.7 ? 2 : d > 0.3 ? 1 : d > -0.3 ? 0 : -1; };

// ---- canvas: writes may wrap left-right (strips); `mask` clips every write; `L` lights laid after a layer's fog ---------------------------------------------------
export class Cv extends Img {
  constructor(w, h, wrap = false) { super(w, h); this.wrap = wrap; this.mask = null; this.L = []; this.flames = []; }
  X(x) { x = Math.floor(x); return this.wrap ? ((x % this.w) + this.w) % this.w : x; }
  px(x, y, c) { x = Math.floor(x); y = Math.floor(y); if (!c || (this.mask && !this.mask(x, y))) return this; x = this.X(x); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; return this; }
  get(x, y) { x = this.X(x); y = Math.floor(y); return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0; }
  a(x, y) { return this.get(x, y) >>> 24; }
  rect(x, y, w, h, c) { const f = typeof c === 'function'; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, f ? c(x + i, y + j) : c); return this; }
  hline(x0, x1, y, c) { if (x1 < x0) [x0, x1] = [x1, x0]; for (let x = x0; x <= x1; x++) this.px(x, y, typeof c === 'function' ? c(x, y) : c); return this; }
  vline(x, y0, y1, c) { if (y1 < y0) [y0, y1] = [y1, y0]; for (let y = y0; y <= y1; y++) this.px(x, y, typeof c === 'function' ? c(x, y) : c); return this; }
  poly(pts, c) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } const f = typeof c === 'function';
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.px(x, y, f ? c(x, y) : c); } return this; }
  ell(cx, cy, rx, ry, c) { const f = typeof c === 'function'; for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; if (u * u + v * v <= 1) this.px(x, y, f ? c(x, y, u, v) : c); } return this; }
  map(x0, y0, x1, y1, fn) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = this.get(x, y); if (c >>> 24) { const n = fn(c, x, y); if (n) this.px(x, y, n); } } return this; }
  clip(inside, fn) { const m = this.mask; this.mask = m ? (x, y) => m(x, y) && inside(x, y) : inside; fn(); this.mask = m; return this; }
  // a thick line rasterised at its own angle (w px square stamps); c may be fn(x, y, t)
  seg(x0, y0, x1, y1, w, c) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5) + 1, f = typeof c === 'function'; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
      for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) { const px = Math.round(x - w / 2 + j), py = Math.round(y - w / 2 + k); this.px(px, py, f ? c(px, py, t) : c); } } return this; }
  // a polyline through pts (a curve sampled finely)
  path(pts, w, c) { for (let i = 0; i + 1 < pts.length; i++) this.seg(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, typeof c === 'function' ? (x, y, t) => c(x, y, (i + t) / (pts.length - 1)) : c); return this; }
}
export const shade = (T, x0, y0, x1, y1, d = -1) => T.map(x0, y0, x1, y1, (c) => lit(c, d));
// a contact shadow: every opaque pixel of T in the box that lies down-left of something `solid` (sampled dx, dy away, toward the light) steps down d
export function castShadow(T, x0, y0, x1, y1, solid, o = {}) { const dx = o.dx ?? 2, dy = o.dy ?? -2, d = o.d ?? -1, keep = [];
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (solid(x, y)) continue; let s = false; for (let k = 1; k <= (o.n ?? 1); k++) if (solid(x + dx * k, y + dy * k)) { s = true; break; } if (s) keep.push([x, y]); }
  for (const [x, y] of keep) { const c = T.get(x, y); if (c >>> 24) T.px(x, y, lit(c, d)); } }

// ---- openings: a shape's signed distance (d < 0 inside), outward normal and a running position along its edge (for beads and clips) --------------------------------
// sh = { x, y, w, h, head: 'flat' | 'round' | 'seg' (rise) | 'point' (R) | 'oval' }
export function sd(sh, X, Y) { const { x, y, w, h } = sh, cx = x + w / 2, hw = w / 2, hd = sh.head || 'flat';
  if (hd === 'oval') { const a = hw, b = h / 2, cy = y + b, dx = X - cx, dy = Y - cy, r = Math.hypot(dx / a, dy / b) || 1e-6, gx = dx / (a * a) / r, gy = dy / (b * b) / r, g = Math.hypot(gx, gy) || 1e-6; return [(r - 1) / g, gx / g, gy / g, Math.atan2(dy, dx) * (a + b) / 2]; }
  if (hd !== 'flat') { let ys, ccx = cx, ccy, R;
    if (hd === 'round') { R = hw; ys = y + hw; ccy = ys; }
    else if (hd === 'seg') { const rise = sh.rise ?? hw * 0.5; R = (rise * rise + hw * hw) / (2 * rise); ys = y + rise; ccy = y + R; }
    else { R = sh.R ?? w * 0.85; const ap = Math.sqrt(R * R - (R - hw) ** 2); ys = y + ap; ccy = ys; ccx = X < cx ? x + R : x + w - R; }
    if (Y < ys) { const dx = X - ccx, dy = Y - ccy, r = Math.hypot(dx, dy) || 1e-6; return [r - R, dx / r, dy / r, Math.atan2(dy, dx) * R]; } }
  const dl = x - X, dr = X - (x + w), db = Y - (y + h), dt = hd === 'flat' ? y - Y : -1e9, m = Math.max(dl, dr, db, dt);
  return m === dl ? [dl, -1, 0, Y] : m === dr ? [dr, 1, 0, Y] : m === db ? [db, 0, 1, X] : [dt, 0, -1, X]; }
export const inside = (sh) => (x, y) => sd(sh, x + 0.5, y + 0.5)[0] < 0;
export const grow = (sh, k) => ({ ...sh, x: sh.x - k, y: sh.y - k, w: sh.w + 2 * k, h: sh.h + 2 * k, rise: sh.rise != null ? sh.rise + k : sh.rise, R: sh.R != null ? sh.R + k : sh.R });

// ---- a MOULDED FRAME round an opening: profile rows from the sight edge out, each [offset, slope] (slope +1 faces out, -1 faces in, 0 flat), lit by the
// rail's normal (top rail of an outward facet +2, a sight-edge cove on the top rail in shadow); o.R the ramp (SV silver), o.b base index, o.tarn tarnish in hollows,
// o.bead the row index that carries a bead-and-reel (every 3 px along the edge), o.orn(x, y, t, k, c) a last word on each pixel
export const PROF = {
  silver: [[-2, -1], [-1, -1], [1, 0], [1, 1], [0, 1], [2, 1], [1, 0], [-1, 0]],                       // sight fillet, cove, flat, bead, ovolo, ovolo crest, fillet, back
  slim: [[-2, -1], [0, 0], [1, 1], [2, 1], [0, 0]],
  lacquer: [[-1, -1], [1, 1], [0, 0], [0, 0], [1, 1], [-1, -1]],
  stone: [[-1, -1], [0, 0], [1, 1], [0, 0], [0, 0], [1, 1], [-1, 0]],
};
export function frame(T, sh, o = {}) { const P = o.prof ?? PROF.silver, F = P.length, R = o.R ?? SV, b = o.b ?? 4, bx = sh.x - F - 1, by = sh.y - F - 1;
  for (let y = by; y < sh.y + sh.h + F + 1; y++) for (let x = bx; x < sh.x + sh.w + F + 1; x++) { const [d, nx, ny, t] = sd(sh, x + 0.5, y + 0.5); if (d < 0 || d >= F) continue;
    const k = Math.floor(d), [off, s] = P[k]; let v = b + off + (s ? s * face(nx, ny) : Math.min(0, face(nx, ny)) * 0.5);
    if (o.bead === k && pmod(Math.floor(t), 3) === 0) v -= 2;
    if (o.tarn && s < 0 && hash(Math.floor(t / 3), k, o.seed ?? 3) < o.tarn) v -= 1;
    if (o.wear && s > 0 && face(nx, ny) > 0 && hash(Math.floor(t / 2), k + 9, o.seed ?? 3) < o.wear) v -= 2;
    let c = at(R, v); if (o.orn) c = o.orn(x, y, t, k, c, nx, ny) ?? c; T.px(x, y, c); }
  return F; }

// ---- MIRROR GLASS inside an opening: a dark cool body, the GHOST of the room opposite (o.ghost(x, y) -> a step on MG: the room flipped, a step darker), a broad
// diagonal sheen band and two thin glints toward the top right (o.sheen), a Venetian bevel lit top and right, faint clouding, FOXING blooms crowding the edges and the
// foot (o.fox 0..1: each bloom a 3..7 px stain with a dark core), lost silver showing the black backing (o.lost [[x, y, r]]), old plates (o.plates [cols, rows]: hairline
// joints a step darker, each plate a hair off true), star cracks (o.cracks [[x, y, r, rays]]: each shard a step off its neighbour, the reflection slipped)
export function mirror(T, sh, o = {}) { const b = o.b ?? 3, sd0 = o.seed ?? 1, g = o.ghost, fox = o.fox ?? 0.35, bev = o.bevel ?? 2, R = MG, top = o.top ?? 7, gk = o.gk ?? 1;
  const x0 = Math.floor(sh.x), y0 = Math.floor(sh.y), x1 = Math.ceil(sh.x + sh.w), y1 = Math.ceil(sh.y + sh.h), cr = o.cracks || [], pl = o.plates;
  const plateOf = (x, y) => pl ? [Math.floor((x - sh.x) / (sh.w / pl[0])), Math.floor((y - sh.y) / (sh.h / pl[1]))] : [0, 0];
  const sector = (x, y) => { for (const [cx, cy, r, n = 7] of cr) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, dd = Math.hypot(dx, dy); if (dd < r * 1.1) { const a = (Math.atan2(dy, dx) / (2 * Math.PI) + 1) * n + hash(cx, cy, 5) * n; return [Math.floor(a) % n, dd / r]; } } return null; };
  // foxing blooms: seeded along the edge (most at the foot and the lower corners), each pushed a little inward
  const blooms = []; const nb = Math.round((sh.w + sh.h) * 0.12 * fox); for (let i = 0; i < nb; i++) { const t = hash(i, 1, sd0 + 11), side = hash(i, 2, sd0 + 11), inn = 1 + hash(i, 3, sd0 + 11) * (5 + 8 * fox), r = 1.6 + hash(i, 4, sd0 + 11) * (1.4 + 2.2 * fox);
    let bx, by; if (side < 0.45) { bx = sh.x + t * sh.w; by = sh.y + sh.h - inn; } else if (side < 0.72) { bx = sh.x + inn; by = sh.y + sh.h * (0.35 + 0.65 * t); } else if (side < 0.92) { bx = sh.x + sh.w - inn; by = sh.y + sh.h * (0.45 + 0.55 * t); } else { bx = sh.x + t * sh.w; by = sh.y + inn + sh.w * 0.25; } blooms.push([bx, by, r]); }
  const sheenA = sh.w * (o.sheenX ?? 0.42), sheenW = sh.w * (o.sheenW ?? 0.34), slope = o.slope ?? 0.8;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const [d, nx, ny] = sd(sh, x + 0.5, y + 0.5); if (d >= 0) continue; const e = -d;
    const [pi, pj] = plateOf(x, y); let gx = x, gy = y; const sec = sector(x, y); if (sec && sec[0] % 2) { gx += 2; gy += sec[0] % 4 === 1 ? 1 : 0; }
    if (pl && (pi + pj) % 3 === 1) gx += 1;
    let v = b + (g ? Math.round(g(gx, gy) * gk) : 0);
    const cloud = pn(x, y, 32, 32, sd0 + 4); if (cloud > 0.74) v += 1; else if (cloud < 0.2) v -= 1;
    if (pl) v += hash(pi, pj, sd0 + 6) > 0.8 ? -1 : 0;
    if (sec) v += sec[0] % 3 === 0 ? 1 : sec[0] % 3 === 1 ? -1 : 0;
    // the broad sheen: a band rising to the right, a step up, with two thin glints near its top
    if (o.sheen !== false) { const s = (x - sh.x) - sheenA + (y - sh.y) * slope * (sh.w / sh.h) * 2.2, q = (y - sh.y) / sh.h; if (s >= 0 && s < sheenW) { v += 1; if (q < (o.sheenLen ?? 0.45) && (s < 1.4 || (s >= sheenW * 0.55 && s < sheenW * 0.55 + 1))) v = Math.max(v, s < 1.4 && q < 0.25 ? 8 : 7); } }
    if (e < bev) v = face(nx, ny) > 0 ? Math.max(v, b + 2) + (e < 1 && face(nx, ny) === 2 ? 1 : 0) : face(nx, ny) < 0 ? b - 1 : v + 1;
    let c = at(R, Math.min(v, v >= 8 ? 8 : top));
    // foxing over the silvering: blooms with a dark core and a grey halo
    if (fox > 0) for (const [bx, by, r] of blooms) { const q = Math.hypot(x + 0.5 - bx, (y + 0.5 - by) * 1.2) / r + (pn(x, y, 4, 4, sd0 + 12) - 0.5) * 0.6; if (q < 1) { c = q < 0.42 ? FX[0] : q < 0.75 ? FX[1] : (c === FX[0] ? c : lit(c, 1)); break; } }
    T.px(x, y, c); }
  if (pl) { for (let i = 1; i < pl[0]; i++) { const x = Math.round(sh.x + (sh.w * i) / pl[0]); for (let y = y0; y < y1; y++) if (sd(sh, x + 0.5, y + 0.5)[0] < -1) T.px(x, y, lit(T.get(x, y), -1)); }
    for (let j = 1; j < pl[1]; j++) { const y = Math.round(sh.y + (sh.h * j) / pl[1]); for (let x = x0; x < x1; x++) if (sd(sh, x + 0.5, y + 0.5)[0] < -1) T.px(x, y, lit(T.get(x, y), -1)); }
    if (o.clips) for (let i = 1; i < pl[0]; i++) for (let j = 1; j < pl[1]; j++) { const x = Math.round(sh.x + (sh.w * i) / pl[0]), y = Math.round(sh.y + (sh.h * j) / pl[1]); if (sd(sh, x + 0.5, y + 0.5)[0] > -2) continue; rosette(T, x, y); } }
  for (const [cx, cy, r, n = 7] of cr) starCrack(T, cx, cy, r, n, sh);
  for (const [lx, ly, lr] of o.lost || []) lostSilver(T, lx, ly, lr, sh, sd0); }
// a small silver clip where four plates meet: a cross of 2 px arms round a lit boss
export function rosette(T, x, y, R = SV, b = 4) { T.px(x, y, at(R, b + 2)); T.px(x - 1, y, at(R, b)); T.px(x + 1, y, at(R, b + 1)); T.px(x, y - 1, at(R, b + 1)); T.px(x, y + 1, at(R, b - 1)); T.px(x - 1, y + 1, OL); }
// a STAR CRACK: rays from the blow, each a dark line with a lit lip on the side toward the light, a crushed boss, a ring crack joining the rays near it
export function starCrack(T, cx, cy, r, n = 7, sh = null, sd0 = 1) { const ins = sh ? (x, y) => sd(sh, x + 0.5, y + 0.5)[0] < -0.5 : () => true, base = hash(cx, cy, 5) * Math.PI * 2;
  for (let i = 0; i < n; i++) { const a = base + (i / n) * Math.PI * 2 + (hash(i, cx, 6) - 0.5) * 0.6, len = r * (0.55 + hash(i, cy, 7) * 0.55); let px = cx, py = cy, ang = a;
    for (let s = 0; s < len; s += 1) { ang += (hash(i, s >> 2, 8) - 0.5) * 0.18; const nx = px + Math.cos(ang), ny = py + Math.sin(ang), X = Math.round(nx), Y = Math.round(ny); if (!ins(X, Y)) break;
      T.px(X, Y, OL); const lx = Math.round(nx - Math.sin(ang) * (Math.cos(ang) > 0 ? -1 : 1)), ly = Math.round(ny + Math.cos(ang) * (Math.cos(ang) > 0 ? -1 : 1));
      if (s < len * 0.6 && (s | 0) % 5 < 3 && ins(lx, ly) && T.get(lx, ly) !== OL) T.px(lx, ly, s < len * 0.25 ? MG[7] : MG[6]); px = nx; py = ny; } }
  const rr = Math.max(3, r * 0.3); for (let k = 0; k < 40; k++) { const a = (k / 40) * Math.PI * 2; if (hash(k >> 3, cx, 9) < 0.35) continue; const X = Math.round(cx + Math.cos(a) * rr), Y = Math.round(cy + Math.sin(a) * rr * 0.9); if (ins(X, Y)) T.px(X, Y, OL); }
  for (const [dx, dy, c] of [[0, 0, MG[8]], [1, 0, OL], [0, 1, OL], [-1, 0, MG[6]], [1, -1, MG[7]], [-1, 1, OL]]) if (ins(cx + dx, cy + dy)) T.px(cx + dx, cy + dy, c); }
// lost silver: a ragged patch where the backing's black shows through, its edge a crumbling line of bright amalgam
export function lostSilver(T, cx, cy, r, sh = null, s = 1) { const ins = sh ? (x, y) => sd(sh, x + 0.5, y + 0.5)[0] < -1 : () => true;
  for (let y = Math.floor(cy - r - 2); y <= cy + r + 2; y++) for (let x = Math.floor(cx - r - 2); x <= cx + r + 2; x++) { if (!ins(x, y)) continue; const q = Math.hypot((x - cx) / r, (y - cy) / (r * 0.8)) + (pn(x, y, 4, 4, s + cx) - 0.5) * 0.7;
    if (q < 0.82) T.px(x, y, q < 0.5 ? Dp[0] : Gl[0]); else if (q < 1) T.px(x, y, (x + y) % 3 ? FX[1] : FX[2]); } }

// ---- GHOSTS: what a mirror shows, a dim, flipped, cooler room. Each returns (x, y) -> a step on MG round the glass's base.
// the window wall opposite: tall arched windows (moonlit: the lightest thing in the glass), glazing bars, the piers between, the dado, the floor's sheen
export function ghostWindows(o = {}) { const P = o.pitch ?? 64, ww = o.ww ?? 30, wt = o.wt ?? 40, wb = o.wb ?? 150, fy = o.fy ?? 200, ph = o.phase ?? 0, ch = o.chand || [];
  // the room opposite, flipped: its tall windows a step lighter (no bars at this blur, only the transom), the piers between, a chandelier's dark shape, the dado and the floor's
  // dull sheen; returns a step relative to the glass
  return (x, y) => { const u = pmod(-x + ph, P), cx = P / 2, dx = u - cx, hw = ww / 2, inW = Math.abs(dx) < hw && y < wb && (y > wt + hw || Math.hypot(dx, y - (wt + hw)) < hw);
    for (const [chx, chy, chw] of ch) { const cu = pmod(-x + ph - chx, W); if (cu < chw) { const m = Math.abs(cu - chw / 2) / (chw / 2); if (y < chy && Math.abs(cu - chw / 2) < 1) return -1; if (y >= chy && y < chy + 8 - m * 6) return -1; } }
    if (inW) { if (Math.abs(y - (wt + hw + (wb - wt - hw) * 0.55)) < 1) return 0; return dx > hw - 3 ? 2 : 1; }
    if (y >= fy) return y < fy + 2 ? 0 : -1;
    if (y > wb + 3) return -1; return 0; }; }
// another mirror opposite (the maze): frames inside frames, each a step darker, stepping in toward a vanishing core
export function ghostRegress(o = {}) { const cx = o.cx, cy = o.cy, n = o.n ?? 5, s0 = o.s0 ?? 1;
  return (x, y) => { const dx = Math.abs(x + 0.5 - cx) / (o.rx ?? 20), dy = Math.abs(y + 0.5 - cy) / (o.ry ?? 50), m = Math.max(dx, dy), k = Math.floor(Math.pow(m, 0.6) * n); const f = Math.pow(m, 0.6) * n - k;
    return f < 0.16 ? 1 - (n - k) * 0.25 : -0.8 - (n - 1 - k) * 0.35 * s0; }; }

// ---- PILASTER of black lacquer faced in silver leaf: plinth, base mouldings, a shaft with a sunk panel (o.panel: 'mirror' a strip of glass, 'flute' reeds), an
// Ionic capital with two volutes, the abacus; it casts a shadow onto the wall to its left. y0 the top of the capital, y1 the floor
export function pilaster(T, x, y0, y1, w, o = {}) { const R = SV, cx = x + w / 2;
  const plinth = o.plinth ?? 10, base = 5, cap = o.cap ?? 9;
  // the shaft body: lacquer, a silver arris each side (right lit)
  for (let y = y0 + cap; y < y1 - plinth - base; y++) for (let i = 0; i < w; i++) { let c = at(LQ, i === 0 ? 1 : i === w - 1 ? 3 : 2); if (i === 1) c = at(R, 3); if (i === w - 2) c = at(R, 5); T.px(x + i, y, c); }
  if (o.panel === 'mirror') { const sh = { x: x + 3, y: y0 + cap + 4, w: w - 6, h: y1 - plinth - base - y0 - cap - 8 }; frame(T, grow(sh, -0), { prof: [[-1, -1], [1, 1]], b: 4 }); mirror(T, sh, { b: 3, ghost: o.ghost, fox: 0.5, seed: x, sheenX: 0.4, sheenLen: 0.3 }); }
  else if (o.panel === 'flute') { for (let y = y0 + cap + 4; y < y1 - plinth - base - 4; y++) for (let i = 3; i < w - 3; i++) { const k = (i - 3) % 3; T.px(x + i, y, k === 0 ? at(LQ, 1) : k === 1 ? at(R, 3) : at(LQ, 3)); } for (let i = 3; i < w - 3; i += 3) { T.px(x + i + 1, y0 + cap + 4, at(R, 5)); } }
  else { const sh = { x: x + 3, y: y0 + cap + 4, w: w - 6, h: y1 - plinth - base - y0 - cap - 8 }; frame(T, sh, { prof: [[-1, -1], [1, 1]], b: 4 }); T.clip(inside(sh), () => T.rect(sh.x, sh.y, sh.w, sh.h, (X, Y) => at(LQ, 1 + (pn(X, Y, 8, 32, 5) > 0.7 ? 1 : 0)))); }
  // base: a torus and a scotia over the plinth block
  const yb = y1 - plinth - base; for (let j = 0; j < base; j++) for (let i = -1; i < w + 1; i++) { const row = [5, 6, 3, 2, 5][j], c = at(R, row + (i >= w - 2 ? 1 : i < 1 ? -1 : 0)); T.px(x + i, yb + j, c); }
  for (let j = 0; j < plinth; j++) for (let i = -2; i < w + 2; i++) T.px(x + i, y1 - plinth + j, at(LQ, j === 0 ? 4 : i >= w ? 3 : i < 0 ? 1 : 2));
  for (let i = -2; i < w + 2; i++) T.px(x + i, y1 - plinth, at(R, i >= w - 1 ? 6 : 5));
  // the capital: necking, echinus, two volutes, abacus
  for (let j = 0; j < cap; j++) for (let i = -2; i < w + 2; i++) { const ab = j < 2, vol = j >= 2 && j < 7, c = ab ? at(R, j === 0 ? 6 : 4) : vol ? at(LQ, 2) : at(R, j === cap - 1 ? 3 : 5); if (!ab && (i < -1 || i > w)) continue; T.px(x + i, y0 + j, c); }
  for (const [vx, s] of [[x - 1, -1], [x + w - 4, 1]]) { const V = ['.ab.', 'b..a', 'a.cb', '.bb.']; V.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === '.') return; T.px(vx + (s < 0 ? i : 3 - i) + (s < 0 ? 0 : 1), y0 + 2 + j, ch === 'a' ? at(R, s > 0 ? 7 : 6) : ch === 'b' ? at(R, 4) : at(R, 2)); })); }
  for (let i = 2; i < w - 2; i += 2) T.px(x + i, y0 + 3, at(R, 5));
  if (o.shadow !== false) for (let y = y0 + 2; y < y1; y++) for (let k = 1; k <= 2; k++) { const X = x - 2 - k + 1; const c = T.get(X, y); if (c >>> 24 && k === 1) T.px(X, y, lit(c, -1)); } }

// ---- ENTABLATURE across a span (y the top of the cornice): cornice with modillions, a lacquer frieze (o.frieze(x, y) paints its motif), a two-fascia architrave;
// returns its height. The corona's shadow falls on the frieze.
export function entablature(T, x0, x1, y, o = {}) { const R = SV, mp = o.mod ?? 16, hC = 7, hF = o.hf ?? 10, hA = 6, mph = o.modPhase ?? 0;
  for (let x = x0; x < x1; x++) {
    // cornice: cyma (lit top), corona (flat, deep shadow under), bed mould with modillion blocks
    const rows = [6, 5, 4, 4, 2, 1, 1]; for (let j = 0; j < hC; j++) { let c = at(R, rows[j]); if (j >= 5) { const m = pmod(x - mph, mp); c = m < 4 ? at(R, j === 5 ? (m === 3 ? 5 : 4) : 2) : at(LQ, 0); } T.px(x, y + j, c); }
    for (let j = 0; j < hF; j++) { let c = at(LQ, j < 2 ? 1 : 2); if (o.frieze) c = o.frieze(x, y + hC + j, j, c) ?? c; T.px(x, y + hC + j, c); }
    const ar = [4, 3, 5, 3, 3, 1]; for (let j = 0; j < hA; j++) T.px(x, y + hC + hF + j, at(R, ar[j])); }
  return hC + hF + hA; }
// a DADO of black lacquer panels with silver mouldings (y0 the rail top, y1 the floor), panel widths from o.panels [[xa, xb]] or a pitch dividing the span
export function dado(T, x0, x1, y0, y1, o = {}) { const R = SV;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const j = y - y0, k = y1 - y; let c = at(LQ, 2);
    if (j < 4) c = at(R, [6, 4, 2, 3][j]); else if (j === 4) c = at(LQ, 0); else if (k <= 6) c = k === 6 ? at(R, 5) : k === 5 ? at(R, 3) : at(LQ, k > 2 ? 3 : 1);
    T.px(x, y, c); }
  const pw = o.pitch ?? 32; for (let px = x0 + (o.phase ?? 0); px < x1; px += pw) { const sh = { x: px + 4, y: y0 + 8, w: pw - 8, h: y1 - y0 - 18 }; if (sh.w < 6 || sh.h < 4) continue; frame(T, sh, { prof: PROF.slim, b: 3 });
    T.clip(inside(sh), () => T.rect(sh.x, sh.y, sh.w, sh.h, (X, Y) => at(LQ, 1 + (pmod(X - Y * 2 + px, 23) < 2 && Y - sh.y < sh.h * 0.6 ? 2 : 0)))); } }

// ---- TURNED work (balusters, columns, urns, stems, bells): rows of half-widths from yTop; a cylinder's bands (right third lit, left a step down, its edge two),
// a row that widens below catches the light (+1), one that narrows sits in shadow (-1)
export function profile(spec) { const rows = []; for (const [n, a, b, e = 0] of spec) for (let i = 0; i < n; i++) { let t = n > 1 ? i / (n - 1) : 0; if (e === 1) t = Math.sin(t * Math.PI / 2); else if (e === -1) t = 1 - Math.cos(t * Math.PI / 2); else if (e === 2) t = t * t * (3 - 2 * t); rows.push(a + (b - a) * t); } return rows; }
export function lathe(T, cx, y0, rows, o = {}) { const R = o.R ?? SV, b = o.b ?? 4;
  rows.forEach((hw, j) => { if (hw <= 0) return; const prev = j ? rows[j - 1] : 0, ledge = hw > prev + 0.6 ? 1 : hw < prev - 0.6 ? -1 : 0;
    for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - cx) / hw; let v = b + (u > 0.82 ? 0 : u > 0.3 ? 1 : u < -0.7 ? -2 : u < -0.2 ? -1 : 0) + ledge;
      if (o.hi && u > 0.4 && u < 0.62 && ledge >= 0) v += 1; let c = at(R, v); if (o.fn) c = o.fn(x, y0 + j, u, c, v) ?? c; T.px(x, y0 + j, c); } }); }
export const BALUSTER = (h) => { const k = h / 22; return profile([[Math.round(2 * k), 3.5, 3.5], [1, 2.5, 2.5], [Math.round(3 * k), 1.6, 2.2, 1], [Math.round(8 * k), 2.6, 3.6, 2], [Math.round(5 * k), 3.6, 2.2, -1], [1, 2.6, 2.6], [Math.round(2 * k), 3.6, 3.6]]); };
// a BALUSTRADE: handrail, balusters at a pitch, a plinth; o.R its material ramp, o.gap(x) true where it is broken away
export function balustrade(T, x0, x1, yb, h, o = {}) { const R = o.R ?? ST, b = o.b ?? 4, p = o.pitch ?? 8, rows = BALUSTER(h - 8), gap = o.gap || (() => false);
  for (let x = x0; x < x1; x++) { if (gap(x)) continue; for (let j = 0; j < 4; j++) T.px(x, yb - 4 + j, at(R, b + [1, 0, 0, -1][j])); for (let j = 0; j < 4; j++) T.px(x, yb - h + j, at(R, b + [2, 1, 0, -2][j])); }
  for (let x = x0 + (o.phase ?? Math.floor(p / 2)); x < x1; x += p) { if (gap(x) || gap(x + 3) || gap(x - 3)) continue; lathe(T, x, yb - h + 4, rows.slice(0, h - 8), { R, b }); } }

// ---- castle ASHLAR in 8 px courses (the wing's masonry): blocks of irregular length per course, a lit top arris, recessed joints, chips on the arrises, macro zones
// (a rebuilt patch of shorter blocks, damp at the foot, a stain run under something); o.ref the floor the courses count up from, o.b base on ST
export function ashlar(T, x0, y0, x1, y1, o = {}) { const R = o.R ?? ST, b = o.b ?? 3, ref = o.ref ?? y1, sd0 = o.seed ?? 1, damp = o.damp ?? 0, M = o.mask;
  for (let y = y0; y < y1; y++) { const cr = Math.floor((ref - 1 - y) / 8), iy = (ref - 1 - y) - cr * 8, ty = 7 - iy;   // ty 0 the top row of the course
    for (let x = x0; x < x1; x++) { if (M && !M(x, y)) continue; const rebuilt = pn(x, cr * 8, 128, 64, sd0 + 3) > 0.68, unit = rebuilt ? 14 : 26, off = Math.floor(hx(cr, 1, sd0) * unit);
      const bi = Math.floor((x + off) / unit), bx = x + off - bi * unit, jitter = Math.floor(hx(bi, cr, sd0 + 1) * 7) - 3, edge = pmod(bx + jitter, unit); const bid = hx(bi * 7 + cr, cr, sd0 + 2);
      let v = b + (bid > 0.8 ? 0.6 : bid < 0.2 ? -0.6 : 0) + (pn(x, y, 32, 16, sd0 + 4) > 0.72 ? 0.5 : 0);
      if (ty === 7) v = b - 2; else if (ty === 0) v += 1; else if (ty === 6) v -= 0.6;
      if (edge === 0) v = b - 2; else if (edge === unit - 1 && ty > 0 && ty < 7) v += 0.7;
      if (ty < 7 && edge > 0) { const ch = hx(bi * 3 + Math.floor(bx / 4), cr, sd0 + 5); if (ch > 0.9 && (ty < 2 || edge < 3)) v -= 1.4; }
      if (damp && y > ref - damp - pn(x, 0, 32, 1, sd0 + 6) * 10) v -= 0.8;
      T.px(x, y, at(R, v)); } } }
// an ARCH RING of voussoirs (radial joints, a key, cells cut at the extrados) round a round or segmental head: centre (cx, cy), intrados radius r, depth dpt
export function voussoirs(T, cx, cy, r, dpt, a0 = Math.PI, a1 = 2 * Math.PI, o = {}) { const R = o.R ?? ST, b = o.b ?? 4, n = o.n ?? Math.max(7, Math.round((r * (a1 - a0)) / 7)) | 1, broken = o.broken || (() => false);
  for (let y = Math.floor(cy - r - dpt - 1); y <= cy + (o.below ?? 0); y++) for (let x = Math.floor(cx - r - dpt - 1); x <= cx + r + dpt + 1; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, rr = Math.hypot(dx, dy); if (rr < r || rr >= r + dpt) continue;
    let a = Math.atan2(dy, dx); if (a < 0) a += 2 * Math.PI; if (a < a0 || a > a1) continue; const k = Math.floor(((a - a0) / (a1 - a0)) * n), fa = ((a - a0) / (a1 - a0)) * n - k, key = k === (n >> 1);
    if (broken(x, y, k)) continue; const ext = r + dpt - (key ? 0 : (hash(k, 3, o.seed ?? 1) > 0.5 ? 1 : 0)); if (rr >= ext) continue;
    const nx = dx / rr, ny = dy / rr; let v = b + (rr > r + dpt - 2 ? face(nx, ny) * 0.6 : 0) + (hash(k, 1, o.seed ?? 1) - 0.5) * 0.9 + (key ? 0.5 : 0);
    if (fa < 0.12) v = b - 2; else if (fa > 0.88) v += 0.6; if (rr < r + 1) v -= 1; T.px(x, y, at(R, v)); } }

// ---- black CRAPE hung over a mirror from points (pts: xs at yTop): each point owns the cloth out to the midpoints, its folds FAN from the point (never crossing a
// neighbour's): a lit crest, a lit right flank, a dark valley; a swag sags between points under the top edge; a ragged hem at yBot; it hangs plumb (no wind indoors)
export function crape(T, x0, x1, yTop, yBot, pts, o = {}) { const R = CR, sd0 = o.seed ?? 3, H = yBot - yTop, sag = o.sag ?? 0.35;
  const edgeTop = (x) => { for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], c = pts[i + 1]; if (x >= a && x <= c) return yTop + Math.sin(((x - a) / (c - a)) * Math.PI) * (c - a) * sag * 0.5; } return yTop; };
  const span = pts.map((p, i) => [i ? (pts[i - 1] + p) / 2 : x0, i + 1 < pts.length ? (p + pts[i + 1]) / 2 : x1]);
  for (let y = yTop; y < yBot + 4; y++) for (let x = x0; x < x1; x++) { const hem = yBot + Math.round((pn(x, 0, 8, 1, sd0 + 2) - 0.5) * 6 + (hash(x >> 1, 0, sd0 + 3) > 0.8 ? 2 : 0)), et = edgeTop(x);
    if (y > hem || y < et) continue; const q = (y - yTop) / H;
    let i = 0; for (let k = 0; k < pts.length; k++) if (x >= span[k][0] && x < span[k][1]) i = k; const p = pts[i], [sa, sb] = span[i], n = 2 + Math.round((sb - sa) / 9);
    const reach = Math.pow(Math.min(1, q * 1.4 + 0.08), 0.75), u = x < p ? (x + 0.5 - p) / ((p - sa) * reach + 1.5) : (x + 0.5 - p) / ((sb - p) * reach + 1.5), ph = (cl(u, -1, 1) + 1) / 2 * n + hash(i, 7, sd0) * 0.6, f = ph - Math.floor(ph);
    let v = f < 0.14 ? 4 : f < 0.42 ? 3 : f < 0.66 ? 2 : 1; if (q < 0.08 && Math.abs(x - p) < 3) v = 3;
    // the swag between points: shallow U folds under the sagging top edge
    if (y - et < 9 && pts.length > 1 && Math.abs(x - p) > 3) { const w2 = (y - et) % 4; v = w2 === 0 ? 4 : w2 === 1 ? 3 : 1; }
    if (y >= hem - 1) v = 0; T.px(x, y, at(R, v)); }
  // the knots at the hang points: a gathered rosette of crape on its nail
  for (const p of pts) { for (const [dx, dy, c] of [[-1, -1, R[2]], [0, -1, R[4]], [1, -1, R[3]], [-2, 0, R[1]], [-1, 0, R[3]], [0, 0, R[4]], [1, 0, R[3]], [2, 0, R[2]], [-1, 1, R[1]], [0, 1, R[2]], [1, 1, R[2]], [0, 2, R[1]]]) T.px(Math.round(p) + dx, Math.floor(edgeTop(p)) + dy, c); } }

// ---- a CRYSTAL CHANDELIER, side-on (rings are bands, never ellipses): the chain, a crown of drops, the turned stem (silver), arms curling out to candle cups in two
// tiers (the far arms a step darker, behind the stem), festoons of crystal beads swagged between the arms with a drop at every low point, a cascade of prisms under the
// bowl, a bell-shaped boss at the foot (the castle's device). s = scale (1: 64 wide, 70 tall), lit cups: o.lit (flame cores pushed to T.flames)
export function chandelier(T, cx, yTop, s = 1, o = {}) { const R = SV, chain = o.chain ?? 0, y0 = yTop + chain, L = (v) => Math.round(v * s), dim = o.dim ?? 0;
  const C = (i) => at(R, i + dim), G = (i) => at(MG, i + dim);
  for (let y = yTop; y < y0 + 2; y++) { const k = (y - yTop) % 4; T.px(cx, y, k < 2 ? C(5) : C(2)); if (k === 2) { T.px(cx - 1, y, C(3)); T.px(cx + 1, y, C(4)); } }
  // crown: a band of short drops under a ring
  const crW = L(14), crY = y0 + 2; for (let x = cx - crW; x <= cx + crW; x++) { T.px(x, crY, C(x > cx ? 6 : 4)); T.px(x, crY + 1, C(2)); if (pmod(x - cx, 3) === 0) { T.px(x, crY + 2, G(6)); T.px(x, crY + 3, G(5)); if (Math.abs(x - cx) < crW * 0.6) T.px(x, crY + 4, G(4)); } }
  // the stem: a turned baluster of silver with a glass ball
  const st = profile([[L(4), 1.2, 1.2], [2, 2.5, 2.5], [L(6), 1.5, 2.5, 1], [L(8), 4 * s, 4 * s, 0], [2, 2, 2], [L(5), 1.5, 1.5]]); const sy = crY + 4; lathe(T, cx, sy, st, { R });
  const ballY = sy + L(10) + 2; T.ell(cx + 0.5, ballY + 0.5, 3.2 * s, 3.2 * s, (x, y, u, v) => G(u > 0.2 && v < 0 ? 7 : u < -0.4 || v > 0.5 ? 3 : 5));
  const bowlY = sy + st.length; const bowlW = L(8);
  // two tiers of arms: [y, reach, rise] ; far arms first (darker), then the stem's bowl, then near arms
  const tiers = o.tiers ?? [[bowlY, 30, 14, 5], [bowlY - L(10), 18, 10, 3]];
  const arm = (side, ty, reach, rise, far) => { const pts = []; for (let i = 0; i <= 24; i++) { const t = i / 24, xx = cx + side * (reach * s * (0.15 + 0.85 * t)), yy = ty + L(4) * Math.sin(t * Math.PI) - rise * s * Math.pow(t, 2.2); pts.push([xx, yy]); }
    T.path(pts, far ? 1 : 2, (x, y, t) => (far ? C(2) : t > 0.5 && side > 0 ? C(6) : C(4))); const [ex, ey] = pts[pts.length - 1];
    // the candle cup (a drip pan and a socket), a candle stub of dull wax, a drop hanging from the pan
    for (let i = -2; i <= 2; i++) T.px(Math.round(ex) + i, Math.round(ey), far ? C(3) : C(i > 0 ? 6 : 4)); T.px(Math.round(ex) - 1, Math.round(ey) - 1, C(far ? 2 : 3)); T.px(Math.round(ex), Math.round(ey) - 1, C(far ? 3 : 5)); T.px(Math.round(ex) + 1, Math.round(ey) - 1, C(far ? 3 : 5));
    if (o.candles !== false) { const ch = Math.max(2, L(4)); for (let j = 2; j < 2 + ch; j++) { T.px(Math.round(ex), Math.round(ey) - j, far ? at(Wx, 0) : Wx[0]); T.px(Math.round(ex) + 1, Math.round(ey) - j, far ? Bk[3] : Wx[1]); }
      if (o.lit && !far) { const fx = Math.round(ex), fy = Math.round(ey) - 2 - ch; T.px(fx, fy - 1, Fl[2]); T.px(fx + 1, fy - 1, Fl[3]); T.px(fx, fy - 2, Fl[3]); T.px(fx, fy, Fl[1]); T.flames.push([fx, fy - 1]); } }
    T.px(Math.round(ex), Math.round(ey) + 1, G(far ? 4 : 6)); T.px(Math.round(ex), Math.round(ey) + 2, G(far ? 3 : 5)); return [ex, ey]; };
  const ends = []; for (const [ty, reach, rise, n] of tiers) { for (let k = 0; k < n; k++) { const a = ((k + 0.5) / n) * Math.PI; const r = Math.cos(a); if (Math.abs(r) < 0.2) continue; if (Math.sin(a) > 0 && k % 2) arm(Math.sign(r), ty - L(2), reach * Math.abs(r), rise, true); } }
  // the bowl: a band of silver with a gadrooned lip
  for (let j = 0; j < L(5); j++) { const hw = bowlW * (1 - j / (L(5) + 2)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - cx) / hw; T.px(x, bowlY + j, C(j === 0 ? 6 : u > 0.3 ? 5 : u < -0.4 ? 2 : 4)); } if (j === 0) for (let x = Math.round(cx - hw); x < cx + hw; x += 2) T.px(x, bowlY, C(3)); }
  for (const [ty, reach, rise, n] of tiers) for (const side of [-1, 1]) for (const f of [1, 0.62]) ends.push([side, ty, ...arm(side, ty, reach * f, rise * (f < 1 ? 0.7 : 1), false)]);
  // festoons: crystal beads swagged from arm end to arm end (and to the bowl), a pear drop at each low point
  const fest = (ax, ay, bx, by, sag) => { const n = Math.ceil(Math.abs(bx - ax)); let lowX = ax, lowY = -1; for (let i = 0; i <= n; i++) { const t = i / n, x = ax + (bx - ax) * t, y = ay + (by - ay) * t + Math.sin(t * Math.PI) * sag; if (y > lowY) { lowY = y; lowX = x; } if (i % 2 === 0) T.px(Math.round(x), Math.round(y), G((i / 2) % 2 ? 4 : 6)); }
    drop(T, Math.round(lowX), Math.round(lowY) + 1, s, dim); };
  for (const [side, ty, ex, ey] of ends) fest(cx + side * bowlW * 0.7, bowlY + 3, ex, ey + 3, L(7));
  const byS = {}; for (const e of ends) (byS[e[0]] ||= []).push(e); for (const k in byS) { const a = byS[k]; for (let i = 0; i + 1 < a.length; i++) if (a[i][1] === a[i + 1][1]) fest(a[i][2], a[i][3] + 3, a[i + 1][2], a[i + 1][3] + 3, L(4)); }
  // the BAG under the bowl: strands of beads swagged from the bowl's rim and gathered into the boss, close enough to read as one hanging mass of crystal
  const cy0 = bowlY + L(5), cl0 = L(o.cascade ?? 16), bellY = cy0 + cl0 + L(2), nS = Math.max(3, Math.round(bowlW * 0.75));
  for (let i = 0; i <= nS; i++) { const sx = cx - bowlW * 0.85 + (i / nS) * bowlW * 1.7, ex = cx + (sx - cx) * 0.18; for (let j = 0; j <= cl0; j++) { const t = j / cl0, x = Math.round(sx + (ex - sx) * t + (sx - cx) * 0.35 * Math.sin(t * Math.PI)), y = cy0 + j; if (T.get(x, y) >>> 24 && j > 0 && hash(i, j, 3) < 0.5) continue; T.px(x, y, G(((j + i) % 3 === 0) ? 6 : (x > cx ? 5 : 4))); } }
  for (const dx of [-2, 2]) drop(T, cx + Math.round(dx * s), cy0 + Math.round(cl0 * 0.7), s, dim);
  lathe(T, cx, bellY, profile([[1, 0.8, 0.8], [L(3), 1.5, 2.2 * s, 1], [L(3), 2.2 * s, 3.2 * s, -1], [1, 3.4 * s, 3.4 * s]]), { R, b: 4 + dim });
  return { bottom: bellY + L(7) + 2, top: yTop }; }
// a pear-shaped prism: three rows, its lit facet right
export function drop(T, x, y, s = 1, dim = 0) { const G = (i) => at(MG, i + dim); T.px(x, y, G(5)); T.px(x - 1, y + 1, G(4)); T.px(x, y + 1, G(7)); if (s >= 1) { T.px(x + 1, y + 1, G(6)); T.px(x, y + 2, G(5)); T.px(x - 1, y + 2, G(3)); T.px(x, y + 3, G(4)); } else T.px(x, y + 2, G(4)); }

// ---- GLAZING inside an opening: glazing bars (o.bar ramp/tone) at pitches px x py over panes painted by o.pane(x, y) (null = leave alpha: the sky behind shows)
export function glazing(T, sh, o = {}) { const bx = o.px ?? 10, by = o.py ?? 14, bc = o.bar ?? SV[3], bl = o.barLit ?? SV[5], ins = inside(sh);
  const xs = []; for (let x = sh.x + bx; x < sh.x + sh.w - 2; x += bx) xs.push(Math.round(x)); const mid = o.mullion ? Math.round(sh.x + sh.w / 2) : null;
  for (let y = Math.floor(sh.y); y < sh.y + sh.h; y++) for (let x = Math.floor(sh.x); x < sh.x + sh.w; x++) { if (!ins(x, y)) continue; const isBar = xs.includes(x) || pmod(Math.round(sh.y + sh.h - 1 - y), by) === 0, isMul = mid != null && Math.abs(x - mid) <= 1;
    if (isMul) { T.px(x, y, x > mid ? (o.mulLit ?? bl) : (o.mul ?? bc)); continue; } if (isBar) { T.px(x, y, (xs.includes(x - 1) || pmod(Math.round(sh.y + sh.h - y), by) === 0) ? bl : bc); continue; }
    if (o.pane) { const c = o.pane(x, y); if (c) T.px(x, y, c); } } }

// ---- the MOON (one strip only): a disc with its lit limb up and right, maria in clusters, a thin dithered halo (dither only in glow)
export function moon(T, cx, cy, r) { for (let y = Math.floor(cy - r * 1.9); y <= cy + r * 1.9; y++) for (let x = Math.floor(cx - r * 1.9); x <= cx + r * 1.9; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy);
    if (d <= r) { const s = (dx * 0.6 - dy * 0.8) / r; let c = s > 0.45 ? Mo[2] : s > -0.4 ? Mo[1] : Mo[0]; if ([[-0.3, 0.1, 0.32], [0.25, 0.4, 0.22], [-0.05, -0.42, 0.2], [0.4, -0.1, 0.14]].some(([a, b, q]) => Math.hypot(dx / r - a, dy / r - b) < q)) c = lit(c, -1); T.px(x, y, c); }
    else if (d < r * 1.35 && !(T.get(x, y) >>> 24 && lum(T.get(x, y)) > 40)) { if (bayer(x, y) < (1.35 - d / r) * 1.2) T.px(x, y, NI[5]); }
    else if (d < r * 1.9 && bayer(x, y) < (1.9 - d / r) * 0.45) { if (!(T.get(x, y) >>> 24 && lum(T.get(x, y)) > 30)) T.px(x, y, NI[4]); } } }
// a ghost of the moon in old glass: a dim, cooler, broken disc (never a second moon: no rim, a step under the glass's lights, cut by the glazing)
export function moonGhost(T, cx, cy, r, test = () => true) { for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) { if (!test(x, y)) continue; const d = Math.hypot(x + 0.5 - cx, (y + 0.5 - cy) * 1.15); if (d > r) continue;
    const s = ((x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8) / r; T.px(x, y, s > 0.3 ? Ms[2] : Ms[1]); } }

// ---- the castle's device: a BELL as a turned profile (crown, shoulder, waist, sound bow, lip) of h rows, its clapper hanging inside the mouth
export function bellRows(h, w) { const k = h / 30, a = w / 2; return profile([[Math.max(2, Math.round(3 * k)), a * 0.18, a * 0.22], [Math.round(3 * k), a * 0.42, a * 0.5, 1], [Math.round(14 * k), a * 0.5, a * 0.6, 2], [Math.round(7 * k), a * 0.6, a * 0.92, -1], [Math.max(1, Math.round(3 * k)), a, a]]); }

// ---- an empty FRAME's broken edge: cracks across a rail (o.at t ranges) and missing chips; used by the Reflection's frame
export function railCrack(T, x, y, len, dir = 1) { let px = x, py = y; for (let i = 0; i < len; i++) { T.px(Math.round(px), Math.round(py), OL); T.px(Math.round(px) + 1, Math.round(py), lit(T.get(Math.round(px) + 1, Math.round(py)), 1)); px += dir * (hash(i, x, 3) - 0.5) * 1.6; py += 1; } }

// ---- shards on a floor: dull clusters of glass (2..5 px), each with one lit facet; never single bright dots
export function shards(T, x0, x1, yb, n, sd0 = 1, dim = 0) { for (let i = 0; i < n; i++) { const x = Math.round(x0 + hash(i, 1, sd0) * (x1 - x0)), w = 2 + Math.floor(hash(i, 2, sd0) * 4), h = 1 + Math.floor(hash(i, 3, sd0) * 2), lean = hash(i, 4, sd0) > 0.5 ? 1 : -1;
    for (let j = 0; j < h; j++) for (let k = 0; k < w - j; k++) T.px(x + k + (lean > 0 ? j : 0), yb - 1 - j, at(MG, (k === w - j - 1 ? 6 : j === h - 1 ? 5 : 3) - dim)); } }

// ---- finish: a selective tinted-dark outline (lit edges take the dark of their own ramp) and an optional cool rim on tops and right edges
export function finish(T, o = {}) { outline(T, OL, { sel: true }); return T; }
export function rim(T, top, right, o = {}) { const src = new Uint32Array(T.d), w = T.w, h = T.h, A = (x, y) => { if (T.wrap) x = pmod(x, w); return x >= 0 && y >= 0 && x < w && y < h ? src[y * w + x] >>> 24 : 0; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (!A(x, y)) continue; if (o.only && !o.only(x, y)) continue; if (top && !A(x, y - 1) && y > 0) T.d[y * w + x] = top; else if (right && !A(x + 1, y)) T.d[y * w + x] = right; } }

// ---- mirrors facing mirrors (the maze, the alcove): frames inside frames, each a step darker and nearer a vanishing core (cx, cy) a little up and right of centre;
// each nested frame's lit edge a step over its field. Returns a ghost for mirror().
export function ghostNest(sh, o = {}) { const cx = o.cx ?? sh.x + sh.w * 0.58, cy = o.cy ?? sh.y + sh.h * 0.42, q = o.q ?? 0.6, n = o.n ?? 6;
  const rects = []; for (let k = 0; k < n; k++) { const f = 1 - Math.pow(q, k + 1); rects.push([sh.x + (cx - sh.x) * f, sh.y + (cy - sh.y) * f, sh.x + sh.w + (cx - sh.x - sh.w) * f, sh.y + sh.h + (cy - sh.y - sh.h) * f]); }
  return (x, y) => { const X = x + 0.5, Y = y + 0.5; let k = -1; for (let i = 0; i < n; i++) { const r = rects[i]; if (X > r[0] && X < r[2] && Y > r[1] && Y < r[3]) k = i; else break; } if (k < 0) return 0;
    const r = rects[k], e = Math.min(X - r[0], r[2] - X, Y - r[1], r[3] - Y), fw = Math.max(1, 3 * Math.pow(q, k)); if (e < fw) return (X - r[0] > r[2] - X || Y - r[1] < 1.2) ? 2 - k * 0.35 : 0 - k * 0.3; return -1 - k * 0.4; }; }

// ---- the REFLECTION's FRAME, one design (par_empty_frame_room, mib_empty_frame): a towering silver frame round an arched sight, its glass GONE (the sight shows the void
// behind it: o.void(x, y) paints it, default the black of a hole); a broken-scroll crest with an empty cartouche; C-scroll ears at the shoulders; its edge cracked through on
// the left rail and a chip lost from the head; the iron hooks and the chain it hangs by. cx the centre, yb the foot of the frame, w x h its sight.
export function reflectionFrame(T, cx, yb, w, h, o = {}) { const sh = { x: Math.round(cx - w / 2), y: yb - h, w, h, head: 'seg', rise: Math.round(w * 0.22) }, F = PROF.silver.length;
  const inn = inside(sh);
  // the backing boards behind the empty frame: dark raw boards of 10..16 px with straight joints, two battens nailed across them (a nail head at every board),
  // one board gone (the wall behind, darker still), splinters left in the rebate
  const BB = [Dp[0], Bk[0], Bk[1], Bk[2], Bk[3]], bds = []; { let bx = sh.x, i = 0; while (bx < sh.x + sh.w) { const bw0 = 10 + Math.floor(hash(i, 1, 66) * 7); bds.push([bx, bw0, i]); bx += bw0; i++; } }
  const gapI = Math.floor(bds.length * 0.62), bat = [Math.round(sh.y + sh.h * 0.3), Math.round(sh.y + sh.h * 0.74)];
  const board = (x, y) => { const b0 = bds.find(([bx, bw0]) => x >= bx && x < bx + bw0), [bx, bw0, i] = b0, u = x - bx; for (const by of bat) if (y >= by && y < by + 6) { const j = y - by; if (j === 2 && u === Math.floor(bw0 / 2)) return at(SV, 5); if (j === 2 && u === Math.floor(bw0 / 2) + 1) return at(SV, 3); if (j === 3 && u === Math.floor(bw0 / 2)) return at(SV, 3); return at(BB, j === 0 ? 4 : j === 5 ? 1 : 3); }
    if (i === gapI) return y > bat[0] + 6 && y < bat[1] ? Dp[0] : at(BB, 1); if (u === 0) return Dp[0]; if (u === bw0 - 1) return at(BB, 3); for (const by of bat) if (y >= by + 6 && y < by + 8) return at(BB, 1); return at(BB, 2 - (hash(i, Math.floor((y - sh.y) / 40), 67) > 0.7 ? 1 : 0)); };
  T.clip(inn, () => T.rect(sh.x, sh.y, sh.w, sh.h, o.void ?? board));
  T.clip(inn, () => { for (let y = sh.y; y < yb; y++) for (let x = sh.x; x < sh.x + w; x++) { const [d] = sd(sh, x + 2.5, y - 2.5); if (d >= 0) T.px(x, y, lit(T.get(x, y), -1)); } });
  // the rebate's dark inner lip, and the last crumbs of the glass in it at the foot and the left
  for (let y = sh.y; y < yb; y++) for (let x = sh.x; x < sh.x + w; x++) { const d = -sd(sh, x + 0.5, y + 0.5)[0]; if (d > 0 && d < 2) T.px(x, y, OL); }
  for (const [x0, y0, len, up] of [[sh.x + 3, yb - 2, 9, 2], [sh.x + w - 12, yb - 2, 6, 1], [sh.x + 2, yb - Math.round(h * 0.4), 5, 0]]) for (let k = 0; k < len; k++) { const hh = up ? Math.max(1, Math.round(up * (1 - Math.abs(k - len / 2) / (len / 2)))) : 1; for (let j = 0; j < hh; j++) T.px(x0 + (up ? k : 0), y0 - (up ? j : k), at(MG, j === hh - 1 ? 6 : 4)); }
  // the frame itself: the silver profile, outer bead, tarnish in the coves, wear on the crests
  frame(T, sh, { prof: PROF.silver, b: o.b ?? 4, bead: 3, tarn: 0.45, wear: 0.2, seed: 61 });
  const out = grow(sh, F); frame(T, out, { prof: [[0, 1], [1, 1], [-1, 0], [-2, -1]], b: o.b ?? 4, seed: 62 });
  // C-scroll ears at the shoulders (where the head springs)
  const ys = sh.y + sh.rise; for (const s of [-1, 1]) { const ex = s < 0 ? out.x - 4 : out.x + out.w + 3; for (let j = 0; j < 14; j++) { const t = j / 13, r = 3.5 * Math.sin(t * Math.PI); const xx = ex + s * Math.round(r); T.px(xx, ys + j, at(SV, s > 0 ? 6 : 4)); T.px(xx - s, ys + j, at(SV, 3)); } for (const [dx, dy] of [[0, 0], [s, 1], [0, 2], [-s, 1]]) T.px(ex + dx, ys + 14 + dy, at(SV, 5)); }
  // the crest: two broken scrolls rising to a scallop shell on a plinth; no device left
  const ty = out.y - 1; for (const s of [-1, 1]) { const pts = []; for (let i = 0; i <= 24; i++) { const t = i / 24; pts.push([cx + s * (w * 0.42 - w * 0.3 * t), ty + 2 - 14 * Math.sin(t * Math.PI * 0.6)]); } T.path(pts, 3, s > 0 ? at(SV, 6) : at(SV, 4)); T.path(pts.map(([a, b]) => [a, b + 2]), 1, at(SV, 2)); }
  shell(T, cx, ty - 3, 14, { b: 4, ribs: 7 }); for (let j = 0; j < 4; j++) for (let k = -12; k <= 12; k++) if (Math.abs(k) < 12 - j * 2) T.px(cx + k, ty - 3 + j, at(SV, j === 0 ? 5 : 3 - (j > 2 ? 1 : 0)));
  // the damage: a crack clean through the left rail, a chip gone from the head (the bole black under it)
  railCrack(T, out.x + 2, yb - Math.round(h * 0.55), F + 3, 1);
  for (let y = sh.y - F; y < sh.y - F + 5; y++) for (let x = Math.round(cx + w * 0.18); x < cx + w * 0.18 + 7; x++) if (sd(sh, x + 0.5, y + 0.5)[0] > 1 && hash(x, y, 64) > 0.25) T.px(x, y, (y === sh.y - F) ? OL : at(LQ, 1));
  // splinters of the old backing left in the rebate along the sight edge
  if (!o.void) for (const [fx, top] of [[sh.x + Math.round(sh.w * 0.18), false], [sh.x + Math.round(sh.w * 0.71), false], [sh.x, true], [sh.x + sh.w - 1, true]]) { for (let j = 0; j < 6; j++) for (let k = 0; k < 3 - Math.floor(j / 2); k++) { if (top) { const yy = sh.y + Math.round(sh.h * (fx === sh.x ? 0.52 : 0.4)) + k, xx = fx === sh.x ? fx + j : fx - j; T.px(xx, yy, at([Dp[0], Bk[0], Bk[1], Bk[2], Bk[3]], k === 0 ? 4 : 3)); } else T.px(fx + k, sh.y + sh.h - 1 - j, at([Dp[0], Bk[0], Bk[1], Bk[2], Bk[3]], k === 0 ? 4 : 3)); } }
  // what it hangs by: two iron hooks in the wall and a short chain to the crest's back
  if (o.chain !== false) for (const s of [-1, 1]) { const hx0 = Math.round(cx + s * w * 0.3); for (let y = ty - 40; y < ty - 6; y++) { T.px(hx0, y, (y - ty) % 3 === 0 ? Hi[1] : at(SV, 3)); T.px(hx0 + 1, y, (y - ty) % 3 === 0 ? Hi[1] : at(SV, 4)); } T.px(hx0 - 1, ty - 41, at(SV, 4)); T.px(hx0, ty - 41, at(SV, 5)); T.px(hx0 + 1, ty - 41, at(SV, 2)); }
  return { sh, out, top: ty - 41 }; }

// ---- a MAZE PARTITION: a run of framed glass panels between square lacquer posts on a low plinth, a capping rail and ball finials on the posts; panel widths ws,
// each panel's glass a nest of frames (mirrors facing mirrors) unless o.broken[i] (glass gone: the farther room shows; shards hang in the rebate)
export function partition(T, x0, yTop, yb, ws, o = {}) { const pw = o.post ?? 6, ply = o.plinth ?? 14, R = SV; let x = x0; const posts = [x0];
  for (const w of ws) { x += pw + w; posts.push(x); }
  // panels
  let px = x0 + pw; ws.forEach((w, i) => { const sh = { x: px + 2, y: yTop + 6, w: w - 4, h: yb - ply - yTop - 10 };
    if (o.broken && o.broken[i]) { for (const [sx, len] of [[sh.x, 6], [sh.x + sh.w - 5, 4]]) for (let k = 0; k < len; k++) for (let j = 0; j < 3 - (k > len / 2 ? 1 : 0); j++) T.px(sx + k, sh.y + sh.h - 1 - j, at(MG, j ? 4 : 6)); for (let k = 0; k < 7; k++) T.px(sh.x + k, sh.y + 1 + (k > 3 ? 0 : 1), at(MG, 5)); }
    else mirror(T, sh, { ghost: ghostNest(sh, { cx: sh.x + sh.w * (0.35 + hash(i, x0, 3) * 0.3), cy: sh.y + sh.h * 0.4 }), b: o.b ?? 3, fox: 0.2 + hash(i, x0, 4) * 0.4, seed: x0 + i, sheenX: 0.3 + hash(i, x0, 5) * 0.4, cracks: o.cracks && o.cracks[i] ? [o.cracks[i]] : [] });
    frame(T, sh, { prof: [[-1, -1], [1, 1], [0, 0]], b: 3, seed: i });
    // a mid rail (the panel is two lights)
    if (w > 26) { const my = Math.round(sh.y + sh.h * 0.62); for (let xx = sh.x; xx < sh.x + sh.w; xx++) { T.px(xx, my, at(R, 5)); T.px(xx, my + 1, at(R, 2)); } }
    px += pw + w; });
  // posts: lacquer with a silver arris, a cap, a ball finial
  for (const p of posts) { for (let y = yTop; y < yb; y++) for (let i = 0; i < pw; i++) T.px(p + i, y, at(LQ, i === pw - 1 ? 4 : i === 0 ? 1 : 2) ); for (let y = yTop; y < yb - ply; y++) T.px(p + pw - 2, y, at(R, 4));
    for (let i = -1; i <= pw; i++) { T.px(p + i, yTop, at(R, 6)); T.px(p + i, yTop + 1, at(R, 3)); }
    if (!(o.noFinial && o.noFinial.includes(p))) lathe(T, p + pw / 2, yTop - 7, profile([[1, 1, 1], [4, 2.2, 2.8, 2], [1, 1.2, 1.2], [1, 2, 2]]), { R, b: 4 }); }
  // the capping rail and the plinth
  for (let xx = x0; xx < x + pw; xx++) { for (let j = 0; j < 4; j++) T.px(xx, yTop + 2 + j, at(R, [5, 3, 4, 1][j])); for (let j = 0; j < ply; j++) T.px(xx, yb - ply + j, j === 0 ? at(R, 5) : j === 1 ? at(R, 2) : at(LQ, j > ply - 3 ? 1 : 2)); }
  return posts; }

// ---- RANDOM RUBBLE (the workshop, the foundations): stones of uneven size laid in rough beds (a jittered cell per stone, cells tall 6..10, long 10..22), each stone
// its own value, a lit top-right edge, a mortar joint a step under the darkest stone, wrapping on 512 when T wraps
export function rubble(T, x0, y0, x1, y1, o = {}) { const R = o.R ?? ST, b = o.b ?? 3, sd0 = o.seed ?? 1, bh = o.bh ?? 8, bw = o.bw ?? 16, M = o.mask, Wp = T.wrap ? W : 1e9;
  const cellOf = (x, y) => { const row = Math.floor(y / bh), ry = y - row * bh, off = Math.floor(hash(row, 0, sd0) * bw), lx = T.wrap ? pmod(x + off, W) : x + off, col = Math.floor(lx / bw); return [row, col, ry, lx - col * bw]; };
  // each stone: a point jittered in its cell; pixel -> nearest of 3x3 points (Voronoi), joint where the two nearest are close
  const pt = (r, cI) => { const nC = T.wrap ? W / bw : 1e9, cc = T.wrap ? pmod(cI, nC) : cI; return [cc * bw + bw * (0.2 + 0.6 * hash(cc, r, sd0 + 1)), r * bh + bh * (0.25 + 0.5 * hash(cc, r, sd0 + 2))]; };
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (M && !M(x, y)) continue; const [row, col] = cellOf(x, y), off = Math.floor(hash(row, 0, sd0) * bw), lx = T.wrap ? pmod(x + off, W) : x + off;
    let d1 = 1e9, d2 = 1e9, best = null; for (let dr = -1; dr <= 1; dr++) { const r = row + dr, offr = Math.floor(hash(r, 0, sd0) * bw); for (let dc = -1; dc <= 1; dc++) { const lxr = T.wrap ? pmod(x + offr, W) : x + offr, c = Math.floor(lxr / bw) + dc, [px, py] = pt(r, c); let dx = lxr - px; if (T.wrap) { if (dx > W / 2) dx -= W; if (dx < -W / 2) dx += W; } const dy = (y - py) * (bw / bh) * 0.8, dd = Math.hypot(dx, dy); if (dd < d1) { d2 = d1; d1 = dd; best = [r, c, dx, dy]; } else if (dd < d2) d2 = dd; } }
    const j = d2 - d1, id = hash(T.wrap ? pmod(best[1], W / bw) : best[1], best[0], sd0 + 3), sp = o.spread ?? 0.25; let v = b + (id > 1 - sp ? 1 : id < sp ? -1 : 0);
    if (j < 1.1) v = b - (o.jd ?? 2); else if (j < 2.2 && (best[3] < 0 || best[2] > 0)) v += 1; else if (j < 2.2) v -= 1;
    if (pn(x, y, 64, 32, sd0 + 4) > 0.75 && j > 2) v -= 1; T.px(x, y, at(R, v)); } }
// a FLOOR in section at the foot (y0..H): a 3 px lit top layer of flags with joints at varied pitch, a bedding line, then the dark under-fill
export function floorSection(T, y0, y1, o = {}) { const R = o.R ?? ST, b = o.b ?? 3, sd0 = o.seed ?? 2; let x = 0, joints = new Set(); while (x < W) { joints.add(x); x += 18 + Math.floor(hash(x, 0, sd0) * 30); }
  for (let y = y0; y < y1; y++) for (let xx = 0; xx < W; xx++) { const j = y - y0; let v = j === 0 ? b + 2 : j < 3 ? b + (j === 1 ? 1 : 0) : j === 3 ? b - 2 : b - 2 + (pn(xx, y, 16, 4, sd0) > 0.6 ? 1 : 0); if (j < 3 && joints.has(xx)) v = b - 2; T.px(xx, y, at(R, v)); } }

// ---- the CRUMBLING BRIDGE, one design (par_sil_broken_span, par_bridge_void, mib_bridge_arch): tall piers with battered set-offs, segmental arches with a ring of
// radial voussoirs, spandrels in 8 px courses, a string course under the deck, a parapet of silvered-stone balusters; where o.broken = [[xa, xb]] the span is gone:
// jagged break lines, the voussoirs of the ring left hanging from the side still standing, the parapet's last balusters snapped. piers [[x, w]] left to right,
// arches spring at ys with rise; yd the deck (walking line), yb the piers' foot. Returns the solid mask.
export function bridge(T, piers, yd, ys, rise, yb, o = {}) { const R = o.R ?? ST, b = o.b ?? 3, brk = o.broken || [], dpt = o.ring ?? 7, par = o.parapet ?? 16;
  const arches = []; for (let i = 0; i + 1 < piers.length; i++) { const a = piers[i][0] + piers[i][1], c = piers[i + 1][0], hw = (c - a) / 2, Rr = (rise * rise + hw * hw) / (2 * rise); arches.push({ a, c, mid: (a + c) / 2, hw, Rr, cy: ys - rise + Rr }); }
  const archAt = (x) => arches.find((A) => x >= A.a && x < A.c);
  const gone = (x, y) => brk.some(([xa, xb]) => { const j = (pn(x, y, 4, 8, 7) - 0.5) * 6 + (y - yd) * 0.18; return x >= xa + j && x < xb - j; });
  const solid = (x, y) => { if (y < yd || y >= yb) return false; if (gone(x, y)) return false; if (piers.some(([px, pw]) => x >= px - Math.max(0, Math.floor((y - ys - 20) / 24)) * 2 && x < px + pw + Math.max(0, Math.floor((y - ys - 20) / 24)) * 2 && y >= ys - 4)) return true; const A = archAt(x); if (!A) return y < ys + 2; return y < ys && Math.hypot(x + 0.5 - A.mid, y + 0.5 - A.cy) >= A.Rr; };
  const x0 = piers[0][0] - 10, x1 = piers[piers.length - 1][0] + piers[piers.length - 1][1] + 10;
  ashlar(T, x0, yd, x1, yb, { R, b, ref: yb, seed: o.seed ?? 5, mask: solid });
  for (const A of arches) voussoirs(T, A.mid, A.cy, A.Rr, dpt, Math.PI + Math.asin(Math.min(1, (A.cy - ys) / A.Rr)) * 0 + Math.acos(Math.min(1, A.hw / A.Rr)) , 2 * Math.PI - Math.acos(Math.min(1, A.hw / A.Rr)), { R, b: b + 1, seed: Math.round(A.a), broken: (x, y) => gone(x, y) && !(o.hang && o.hang.some(([hx0, hx1]) => x >= hx0 && x < hx1)) });
  // piers: quoins on the arrises (long and short in turn), the set-offs' lit tops; the impost band where the arches spring
  for (const [px, pw] of piers) for (let y = ys - 4; y < yb; y++) { if (gone(px, y)) continue; const so = Math.max(0, Math.floor((y - ys - 20) / 24)) * 2, ql = Math.floor((yb - y) / 8) % 2 ? 10 : 6;
    for (let k = -so; k < pw + so; k++) { const x = px + k; if (k < -so + ql || k >= pw + so - ql) { const cc = T.get(x, y); if (cc >>> 24 && ((yb - y) % 8)) T.px(x, y, lit(cc, k >= pw + so - ql ? 1 : 0)); } if ((y - ys - 20) % 24 === 0 && y > ys + 20) T.px(x, y, at(R, b + 3)); }
    for (let k = -3; k < pw + 3; k++) { T.px(px + k, ys - 4, at(R, b + 3)); T.px(px + k, ys - 3, at(R, b + 1)); T.px(px + k, ys - 2, at(R, b - 1)); } }
  // the string course under the deck and the parapet (silvered stone balusters on a plinth, a coping), both broken where the span is gone
  for (let x = x0 + 6; x < x1 - 6; x++) { if (gone(x, yd + 1)) continue; for (let j = 0; j < 4; j++) T.px(x, yd + j, at(R, b + [3, 2, 0, -1][j])); }
  balustrade(T, x0 + 8, x1 - 8, yd, par, { R: o.PR ?? R, b: (o.pb ?? b + 1), pitch: o.pitch ?? 8, gap: (x) => gone(x, yd - par) || gone(x, yd - 2) || (o.lost && o.lost.some(([a, c]) => x >= a && x < c)) });
  // snapped balusters at each break edge and the deck's broken end in section (rubble core darker than the facing)
  for (const [xa, xb] of brk) { for (const ex of [xa, xb]) for (let y = yd; y < yd + 14; y++) for (let k = -3; k <= 3; k++) { const x = Math.round(ex + (ex === xa ? -1 : 1) * (3 + (pn(x0, y, 4, 8, 7) - 0.5) * 6 + (y - yd) * 0.18)) + k; if (T.a(x, y) && !gone(x, y) && Math.abs(k) < 2 && hash(x, y, 9) > 0.4) T.px(x, y, at(R, b - 1)); } }
  return solid; }

// ---- a CHANDELIER as a SOLID silhouette (far strips): the same chandelier (crown of drops, turned stem, two tiers of S-arms to cups and candle stubs, festoons,
// a bag of crystal gathered into the bell boss), every part at least 2 px so it reads as a shape, not wire; c the body, cd the far arms behind the stem
export function chandelierSil(T, cx, y0, s, c, cd, o = {}) { const L = (v) => Math.round(v * s), w2 = Math.max(2, Math.round(1.6 * s));
  const crY = y0, crW = L(12); T.rect(cx - crW, crY, crW * 2 + 1, Math.max(2, L(2)), c); for (let x = cx - crW; x <= cx + crW; x += Math.max(3, L(3))) T.rect(x, crY + L(2), 2, L(3) + 1, c);
  const st = profile([[L(5), 1.5 * s, 1.5 * s], [L(3), 3 * s, 3 * s], [L(6), 1.6 * s, 3.2 * s, 1], [L(5), 4.2 * s, 4.2 * s], [L(3), 2 * s, 5 * s]]); st.forEach((hw, j) => T.rect(Math.round(cx - hw), crY + L(5) + j, Math.max(2, Math.round(hw * 2)), 1, c));
  const bowlY = crY + L(5) + st.length, bw = L(9);
  const arm = (side, reach, rise, col, ty) => { const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push([cx + side * reach * s * (0.12 + 0.88 * t), ty + L(5) * Math.sin(t * Math.PI) - rise * s * Math.pow(t, 2.2)]); } T.path(pts, w2, col); const [ex, ey] = pts[pts.length - 1];
    T.rect(Math.round(ex) - L(3), Math.round(ey), L(6) + 1, Math.max(2, L(2)), col); T.rect(Math.round(ex) - 1, Math.round(ey) - L(5), 2 + (s > 1.3 ? 1 : 0), L(5), o.wax && col === c ? o.wax : col); T.rect(Math.round(ex) - 1, Math.round(ey) + L(2), 2, L(3), o.dropC && col === c ? o.dropC : col); return [ex, ey]; };
  if (cd) for (const [side, r] of [[-1, 20], [1, 23]]) arm(side, r, 10, cd, bowlY - L(4));
  const ends = []; for (const [reach, rise, ty] of [[30, 14, bowlY], [19, 9, bowlY - L(9)]]) for (const side of [-1, 1]) { if (o.broken && o.broken[0] === side && o.broken[1] === reach) continue; ends.push(arm(side, reach, rise, c, ty)); }
  T.rect(cx - bw, bowlY, bw * 2 + 1, Math.max(3, L(4)), c);
  // festoons from the bowl to each arm end, a pear drop at each low point
  for (const [ex, ey] of ends) { const ax = cx + Math.sign(ex - cx) * bw * 0.8, ay = bowlY + L(3), n = Math.ceil(Math.abs(ex - ax)); let lx = ax, ly = 0; for (let i = 0; i <= n; i++) { const t = i / n, x = ax + (ex - ax) * t, y = ay + (ey + L(3) - ay) * t + Math.sin(t * Math.PI) * L(8); if (y > ly) { ly = y; lx = x; } T.rect(Math.round(x), Math.round(y), 2, 2, c); } T.rect(Math.round(lx) - 1, Math.round(ly) + 1, 3, L(3) + 1, c); T.rect(Math.round(lx), Math.round(ly) + L(3) + 1, 1, 2, c); }
  // the bag: a solid tapered mass with beaded edges, gathered into the boss
  const bagH = L(o.bag ?? 18); for (let j = 0; j < bagH; j++) { const t = j / bagH, hw = bw * (1 - t * 0.85) + Math.sin(t * Math.PI) * L(3); const bead = (j % 3 === 0) ? 1 : 0; T.rect(Math.round(cx - hw - bead), bowlY + L(4) + j, Math.max(2, Math.round(hw * 2 + bead * 2)), 1, c); }
  const by = bowlY + L(4) + bagH; bellRows(L(8), L(8)).forEach((hw, j) => T.rect(Math.round(cx - hw), by + j, Math.max(2, Math.round(hw * 2)), 1, c)); T.rect(cx - 1, by + L(8), 2, L(3), c);
  return by + L(11); }

// ---- the MIRROR DOME, one design (par_sil_mirror_dome, mib_mirror_dome): a podium, a peristyle of columns round a recessed drum (the columns crowd toward the edges,
// as a ring seen side-on does), an entablature band and an attic, the dome of mirror panes between silver ribs and rings (each pane lit by its own slope toward the
// moon, each a little off its neighbours as old glass is), a lantern with arched lights, and the castle's BELL as the finial. cx, yb the foot of the columns, R the dome.
export function mirrorDome(T, cx, yb, R, o = {}) { const colH = Math.round(R * 0.95), eh = Math.max(5, Math.round(R * 0.12)), ah = Math.round(R * 0.22), Rc = R * 1.06, cw = Math.max(3, Math.round(R * 0.09)), n = o.cols ?? 12;
  const yE = yb - colH, yA = yE - eh, yD = yA - ah, Ry = R * 0.98;
  // the drum wall behind the columns: dark, with tall arched windows between
  for (let y = yE; y < yb; y++) for (let x = Math.round(cx - R); x < cx + R; x++) T.px(x, y, at(LQ, 1 + (x > cx + R * 0.5 ? 1 : 0)));
  for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * Math.PI, x = cx - R * 0.98 * Math.cos(a); if (Math.sin(a) < 0.35) continue; const ww = Math.max(2, Math.round(R * 0.11 * Math.sin(a))); const sh = { x: Math.round(x - ww / 2), y: yE + Math.round(colH * 0.22), w: ww, h: Math.round(colH * 0.62), head: ww > 3 ? 'round' : 'flat' }; T.clip(inside(sh), () => T.rect(sh.x, sh.y, sh.w, sh.h, at(NI, 2))); }
  // the peristyle: columns on the ring (front half), shaded as cylinders, a base and a capital each
  const cols = []; for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * Math.PI; cols.push(cx - Rc * Math.cos(a)); }
  for (const x of cols) { const xc = Math.round(x); for (let y = yE; y < yb; y++) for (let k = -cw; k < cw; k++) { const u = (k + 0.5) / cw; T.px(xc + k, y, at(o.R ?? ST, (o.b ?? 4) + (u > 0.3 ? 1 : u < -0.5 ? -1 : 0) + (y > yb - 3 ? -1 : 0))); } for (let k = -cw - 1; k <= cw; k++) { T.px(xc + k, yE, at(ST, 6)); T.px(xc + k, yE + 1, at(ST, 4)); T.px(xc + k, yb - 2, at(ST, 5)); } }
  // entablature band and attic (a ring is a band side-on), the attic panelled
  for (let x = Math.round(cx - Rc - cw - 2); x < cx + Rc + cw + 2; x++) { for (let j = 0; j < eh; j++) T.px(x, yA + j, at(ST, j === 0 ? 6 : j === 1 ? 5 : j === eh - 1 ? 2 : 4)); }
  for (let x = Math.round(cx - R * 1.0); x < cx + R * 1.0; x++) for (let j = 0; j < ah; j++) { const u = (x + 0.5 - cx) / R; T.px(x, yD + j, at(ST, 3 + (u > 0.45 ? 1 : u < -0.6 ? -1 : 0) + (j === 0 ? 1 : 0) + (pmod(Math.round(Math.asin(Math.max(-1, Math.min(1, u))) * 12), 3) === 0 && j > 1 && j < ah - 1 ? -1 : 0))); }
  // the dome: mirror panes between ribs
  const nr = o.ribs ?? 16, nl = 6; for (let y = Math.round(yD - Ry); y < yD; y++) for (let x = Math.round(cx - R); x < cx + R; x++) { const u = (x + 0.5 - cx) / R, v = (yD - y - 0.5) / Ry; if (u * u + v * v > 1) continue; const Z = Math.sqrt(Math.max(0, 1 - u * u - v * v)), ph = Math.atan2(u, Z), th = Math.asin(Math.min(1, v));
    const fr = (ph / Math.PI) * nr, fl = (th / (Math.PI / 2)) * nl, ri = Math.abs(fr - Math.round(fr)) * Math.PI * R / nr / Math.max(0.2, Math.cos(ph)) * Math.cos(th), ln = Math.abs(fl - Math.round(fl)) * (Math.PI / 2) * Ry / nl;
    const d = u * 0.55 + v * 0.62 + Z * 0.55;
    if (ri < 0.9 && th < 1.35) { T.px(x, y, at(SV, 3 + (d > 0.55 ? 2 : d > 0.2 ? 1 : 0))); continue; } if (ln < 0.7) { T.px(x, y, at(SV, 3 + (d > 0.55 ? 1 : 0))); continue; }
    const pi = Math.floor(fr), pj = Math.floor(fl); let k = 2 + (d > 0.75 ? 3 : d > 0.5 ? 2 : d > 0.2 ? 1 : 0) + (hash(pi + 40, pj, 7) > 0.78 ? -1 : hash(pi + 40, pj, 8) > 0.86 ? 1 : 0); if (o.broken && o.broken.some(([a, b]) => pi === a && pj === b)) k = 0; T.px(x, y, at(MG, Math.min(k, 6))); }
  // the lantern: a little drum with arched lights, a cupola, and the bell
  const lw = Math.max(5, Math.round(R * 0.2)), lh = Math.max(6, Math.round(R * 0.24)), ly = Math.round(yD - Ry) - lh + 2;
  for (let y = ly; y < ly + lh; y++) for (let x = cx - lw; x < cx + lw; x++) { const u = (x + 0.5 - cx) / lw; T.px(x, y, at(ST, 4 + (u > 0.35 ? 1 : u < -0.5 ? -1 : 0))); }
  for (const dx of [-0.5, 0.15]) { const ww = Math.max(2, Math.round(lw * 0.4)); T.rect(Math.round(cx + dx * lw), ly + 2, ww, lh - 4, at(NI, 2)); }
  for (let y = ly - lw; y < ly; y++) for (let x = cx - lw - 1; x <= cx + lw; x++) { const u = (x + 0.5 - cx) / (lw + 1), v = (ly - y - 0.5) / lw; if (u * u + v * v <= 1) T.px(x, y, at(SV, 3 + (u > 0.2 ? 2 : u < -0.4 ? 0 : 1))); }
  const bh = Math.max(6, Math.round(R * 0.16)); for (let y = ly - lw - 3; y < ly - lw; y++) { T.px(cx, y, at(SV, 4)); T.px(cx - 1, y, at(SV, 3)); } lathe(T, cx, ly - lw - 3 - bh, bellRows(bh, Math.max(5, Math.round(bh * 0.9))), { R: SV, b: 4 });
  return { top: ly - lw - 3 - bh, yD, yA, yE }; }

// ---- small carvings, solid (2 px and up): a SCALLOP SHELL standing on its hinge at (cx, yb), and a C-SCROLL (a thick quadratic sweep ending in a curl)
export function shell(T, cx, yb, r, o = {}) { const R = o.R ?? SV, b = o.b ?? 4, n = o.ribs ?? 7, A = 1.45;
  for (let y = Math.floor(yb - r - 1); y < yb; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) { const dx = x + 0.5 - cx, dy = yb - (y + 0.5), a = Math.atan2(dx, dy), rr = Math.hypot(dx, dy); if (Math.abs(a) > A) continue;
    const f = (a + A) / (2 * A / n), t = f - Math.floor(f), edge = r * (0.84 + 0.16 * Math.sin(t * Math.PI)); if (rr > edge) continue;
    T.px(x, y, at(R, b + (t < 0.3 ? 1 : t > 0.78 ? -1 : 0) + (dx > 1 ? 1 : 0) + (rr > edge - 1.2 && dy > 1 ? 1 : 0) - (rr < r * 0.28 ? 1 : 0))); }
  for (let k = -Math.ceil(r * 0.45); k <= Math.ceil(r * 0.45); k++) { T.px(cx + k, yb, at(R, b + (k > 0 ? 1 : -1))); T.px(cx + k, yb + 1, at(R, b - 1)); } }
export function cscroll(T, x0, y0, xc, yc, x1, y1, o = {}) { const R = o.R ?? SV, b = o.b ?? 4, w = o.w ?? 3, cr = o.curl ?? 3, pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12, u = 1 - t; pts.push([u * u * x0 + 2 * u * t * xc + t * t * x1, u * u * y0 + 2 * u * t * yc + t * t * y1]); }
  T.path(pts, w, (x, y, t) => at(R, b + (x > (x0 + x1) / 2 ? 1 : 0))); for (let y = Math.floor(y1 - cr - 1); y <= y1 + cr + 1; y++) for (let x = Math.floor(x1 - cr - 1); x <= x1 + cr + 1; x++) { const d = Math.hypot(x + 0.5 - x1, y + 0.5 - y1); if (d <= cr + 0.5 && d >= cr - 1.6) T.px(x, y, at(R, b + (x >= x1 ? 1 : -1) + (y < y1 ? 1 : 0))); else if (d < cr - 1.6) T.px(x, y, at(R, b - 2)); } }

// ---- the PIER GLASS, one design (par_pier_glasses, mib_pier_glasses): a tall glass of two plates lapped at a joint in a slim silver frame, its cresting (a scallop
// shell between C-scrolls, or the castle's bell), standing on a black lacquer console table (a marble slab, an apron with a silver bead and a shell mount, cabriole
// legs with silver sabots). cx the centre, yb the floor; w and h the glass. Returns the glass's shape.
export function pierGlass(T, cx, yb, w, h, o = {}) { const th = o.table ?? 34, tw = w + 22, x0 = Math.round(cx - tw / 2), ty = yb - th, F = PROF.slim.length, Mb = E.marble;
  // the console: slab, apron, mount, legs
  for (let x = x0 - 2; x < x0 + tw + 2; x++) for (let j = 0; j < 4; j++) T.px(x, ty + j, at([Dp[0], Mb[0], Mb[1], Mb[2], Mb[3]], j === 0 ? 4 : j === 3 ? 1 : x > x0 + tw - 2 ? 4 : 3 - (hash(x >> 3, j, 9) > 0.8 ? 1 : 0)));
  for (let x = x0 + 1; x < x0 + tw - 1; x++) for (let j = 4; j < 13; j++) T.px(x, ty + j, j === 4 ? at(LQ, 0) : j === 11 ? at(SV, 4) : j === 12 ? at(SV, 2) : at(LQ, 2 + (x > x0 + tw - 4 ? 1 : 0)));
  shell(T, cx, ty + 18, 6, { b: 3, ribs: 5 });
  for (const s of [-1, 1]) { const lx = s < 0 ? x0 + 4 : x0 + tw - 5, pts = [[lx, ty + 13], [lx + s * 4, ty + 20], [lx - s * 1, yb - 9], [lx, yb - 4]];
    T.path(pts, 4, at(LQ, 2)); T.path(pts.map(([x, y]) => [x + 1.5, y]), 1, at(LQ, 4)); T.rect(lx - 2, yb - 4, 5, 4, at(SV, 3)); T.rect(lx - 2, yb - 4, 5, 1, at(SV, 5)); T.px(lx + 2, yb - 3, at(SV, 5)); }
  for (let x = x0 + 6; x < x0 + tw - 6; x++) { T.px(x, yb - 14, at(LQ, 3)); T.px(x, yb - 13, at(LQ, 2)); T.px(x, yb - 12, at(LQ, 1)); }   // the low shelf
  // the glass, two plates lapped
  const sh = { x: Math.round(cx - w / 2), y: ty - 3 - F - h, w, h, head: o.head ?? 'flat' };
  mirror(T, sh, { ghost: o.ghost, plates: [1, 2], fox: o.fox ?? 0.45, seed: o.seed ?? 3, sheenX: o.sheenX ?? 0.45, sheenLen: 0.55, cracks: o.cracks, lost: o.lost, b: o.b ?? 3 });
  frame(T, sh, { prof: PROF.slim, b: 4, seed: o.seed ?? 3 });
  // the cresting
  const yc = sh.y - F - 1, hw = Math.round(w / 2);
  // the cresting is ONE pierced plate: a low pediment of dark silver the scrolls lie on (curled down at the corners), the shell or the bell at its peak
  T.poly([[cx - hw - 1, yc + 1], [cx - Math.round(w * 0.3), yc - 6], [cx, yc - 8], [cx + Math.round(w * 0.3), yc - 6], [cx + hw + 1, yc + 1]], at(SV, 2)); for (let x = cx - hw; x <= cx + hw; x++) T.px(x, yc, at(SV, 4));
  if (o.crest === 'bell') { T.rect(cx - 8, yc - 3, 16, 3, at(SV, 4)); T.rect(cx - 8, yc - 3, 16, 1, at(SV, 5)); lathe(T, cx, yc - 21, bellRows(18, 15), { R: SV, b: 3 }); T.rect(cx - 1, yc - 24, 2, 3, at(SV, 4)); }
  else shell(T, cx, yc - 1, 10, { b: 4 });
  for (const s of [-1, 1]) cscroll(T, cx + s * 7, yc - 7, cx + s * Math.round(w * 0.3), yc - 9, cx + s * (hw - 2), yc - 2, { b: 3, curl: 3 });
  if (o.on === 'urn') { const ux = Math.round(cx + w * 0.22); lathe(T, ux, ty - 15, profile([[2, 1, 1], [1, 2, 2], [7, 3, 5, 2], [3, 4, 2, 1], [2, 2, 3]]), { R: SV, b: 3 }); }
  if (o.on === 'clock') { const kx = Math.round(cx - w * 0.22); T.rect(kx - 5, ty - 15, 10, 15, at(LQ, 2)); T.rect(kx + 3, ty - 15, 2, 15, at(LQ, 4)); T.ell(kx, ty - 15, 5, 4, (x, y, u, v) => v < 0 ? at(LQ, u > 0.3 ? 4 : 2) : 0); T.ell(kx, ty - 9, 3, 3, (x, y, u) => at(SV, u > 0.2 ? 6 : 5)); T.px(kx, ty - 10, at(LQ, 1)); T.px(kx, ty - 9, at(LQ, 1)); T.rect(kx - 1, ty - 22, 2, 3, at(SV, 4)); }
  return sh; }

// ---- the CURIO CABINET, one design (par_lacquer_hall, mib_curio_cabinet): a tall black lacquer cabinet on a stand; two doors each set with a glass in a silver
// frame; silver hinges, corner mounts and a lobed lock plate; a moulded cornice with the castle's bell for its finial. o.open swings the left door right round
// against the wall (its inside face shown flat, lacquered, with its own small glass) and shows the shelves: hand-glasses, a glass bell over a stand, caskets.
export function curioCabinet(T, cx, yb, w, h, o = {}) { const x0 = Math.round(cx - w / 2), sH = Math.round(h * 0.22), yS = yb - sH, cH = 10, yT = yb - h + cH + 14, dw = Math.floor((w - 6) / 2);
  // the stand: a frieze with a drawer, square legs with silver sabots, a low shelf
  for (let x = x0 - 2; x < x0 + w + 2; x++) for (let j = 0; j < 10; j++) T.px(x, yS + j, at(LQ, j === 0 ? 4 : j === 9 ? 1 : x > x0 + w - 1 ? 4 : 2));
  T.rect(cx - 10, yS + 3, 20, 5, at(LQ, 1)); T.rect(cx - 2, yS + 4, 4, 3, at(SV, 5)); T.px(cx + 1, yS + 4, at(SV, 7));
  for (const lx of [x0, x0 + w - 5]) { T.rect(lx, yS + 10, 5, sH - 10, at(LQ, 2)); T.rect(lx + 3, yS + 10, 2, sH - 10, at(LQ, 4)); T.rect(lx - 1, yb - 4, 7, 4, at(SV, 3)); T.rect(lx - 1, yb - 4, 7, 1, at(SV, 5)); }
  for (let x = x0 + 5; x < x0 + w - 5; x++) { T.px(x, yb - 12, at(LQ, 3)); T.px(x, yb - 11, at(LQ, 2)); T.px(x, yb - 10, at(LQ, 1)); }
  // the carcase and its cornice
  for (let y = yT; y < yS; y++) for (let x = x0; x < x0 + w; x++) T.px(x, y, at(LQ, 2 + (x >= x0 + w - 2 ? 2 : 0) + (pn(x, y, 32, 4, 31) > 0.78 ? 1 : 0)));
  for (let j = 0; j < cH; j++) { const ov = [3, 3, 2, 2, 1, 1, 0, 0, 1, 0][j]; for (let x = x0 - ov - 1; x < x0 + w + ov + 1; x++) T.px(x, yT - cH + j, at(j === 6 || j === 7 ? SV : LQ, j === 0 ? 5 : j === 6 ? 5 : j === 7 ? 3 : j === cH - 1 ? 0 : 2 + (x > x0 + w ? 2 : 0))); }
  T.rect(cx - 7, yT - cH - 3, 14, 3, at(LQ, 3)); T.rect(cx - 7, yT - cH - 3, 14, 1, at(SV, 5)); lathe(T, cx, yT - cH - 4 - 14, bellRows(14, 12), { R: SV, b: 3 });
  // doors
  const door = (dx, side) => { const sh = { x: dx + 5, y: yT + 6, w: dw - 10, h: yS - yT - 14, head: 'round' }; mirror(T, sh, { ghost: o.ghost, fox: 0.4, seed: dx, sheenX: 0.5, sheenLen: 0.5, b: 2, cracks: side < 0 ? o.cracks : null }); frame(T, sh, { prof: PROF.slim, b: 4, seed: dx });
    for (const [yy, s] of [[yT + 2, 1], [yS - 4, -1]]) for (const cxk of [dx + 1, dx + dw - 5]) { T.rect(cxk, yy, 4, 2, at(SV, 4)); T.rect(cxk + (cxk === dx + 1 ? 0 : 2), yy + (s > 0 ? 2 : -2), 2, 2, at(SV, 3)); }
    const hx0 = side < 0 ? dx : dx + dw - 2; for (const yy of [yT + 14, Math.round((yT + yS) / 2), yS - 16]) T.rect(hx0, yy, 2, 5, at(SV, side > 0 ? 5 : 4)); };
  const lx = x0 + 2, rx = x0 + 4 + dw; door(rx, 1);
  if (!o.open) { door(lx, -1); T.rect(cx - 3, yT + Math.round((yS - yT) * 0.45), 6, 10, at(SV, 4)); T.rect(cx, yT + Math.round((yS - yT) * 0.45), 3, 10, at(SV, 5)); T.rect(cx - 1, yT + Math.round((yS - yT) * 0.45) + 3, 2, 4, at(LQ, 0)); }
  else { // the inside: three shelves, the things on them; the open door folded back to the left, its inner face lacquered
    for (let y = yT + 2; y < yS - 1; y++) for (let x = lx; x < lx + dw; x++) T.px(x, y, at(LQ, x < lx + 3 ? 0 : 1));
    const sy = [yT + 2 + Math.round((yS - yT) * 0.33), yT + 2 + Math.round((yS - yT) * 0.64), yS - 2]; for (const yy of sy) for (let x = lx; x < lx + dw; x++) { T.px(x, yy - 1, at(LQ, 3)); T.px(x, yy, at(LQ, 2)); }
    const s0 = sy[0] - 1, s1 = sy[1] - 1, s2 = sy[2] - 1;
    // shelf 1: two hand-glasses leant back, a casket
    for (const [hx1, hr] of [[lx + 8, 5], [lx + 18, 4]]) { T.ell(hx1, s0 - 6 - hr, hr, hr + 1, (x, y, u, v) => (u * u + v * v > 0.5 ? at(SV, u > 0 ? 5 : 3) : at(MG, u > 0.2 && v < 0 ? 5 : 3))); T.rect(hx1 - 1, s0 - 6, 2, 6, at(SV, 4)); }
    T.rect(lx + dw - 12, s0 - 6, 9, 6, at(LQ, 3)); T.rect(lx + dw - 12, s0 - 6, 9, 1, at(SV, 5)); T.rect(lx + dw - 8, s0 - 4, 2, 2, at(SV, 5));
    // shelf 2: the glass bell over its turned stand
    { const bx = lx + Math.round(dw / 2); T.rect(bx - 7, s1 - 3, 14, 3, at(LQ, 3)); T.rect(bx - 7, s1 - 3, 14, 1, at(SV, 5)); T.ell(bx, s1 - 3, 6, 13, (x, y, u, v) => v < 0 ? (u * u + v * v > 0.62 ? at(MG, u > 0.1 ? 6 : 4) : at(MG, u > 0.25 && v < -0.4 ? 5 : 2)) : 0); T.rect(bx - 1, s1 - 9, 2, 6, at(SV, 3)); }
    // shelf 3: a stack of round convex glasses on edge, a box
    for (const [gx, gr] of [[lx + 8, 5], [lx + 14, 4]]) T.ell(gx, s2 - gr, gr, gr, (x, y, u, v) => (u * u + v * v > 0.55 ? at(SV, u > 0 ? 5 : 3) : at(MG, u + v < -0.3 ? 6 : 3))); T.rect(lx + dw - 11, s2 - 5, 8, 5, at(LQ, 3)); T.rect(lx + dw - 11, s2 - 5, 8, 1, at(LQ, 4));
    // the door folded back: its inside face, a narrow lacquer panel with a small glass, flat to us, left of the carcase
    const fx = lx - dw - 1; for (let y = yT; y < yS - 1; y++) for (let x = fx; x < lx - 1; x++) T.px(x, y, at(LQ, 2 + (x === lx - 2 ? 1 : 0) + (x === fx ? -1 : 0)));
    const ish = { x: fx + 5, y: yT + 10, w: dw - 11, h: Math.round((yS - yT) * 0.4), head: 'flat' }; mirror(T, ish, { fox: 0.6, seed: 71, sheenX: 0.4, b: 2 }); frame(T, ish, { prof: [[-1, -1], [1, 1], [0, 0]], b: 4 });
    for (const yy of [yT + 14, Math.round((yT + yS) / 2), yS - 16]) T.rect(lx - 2, yy, 2, 5, at(SV, 4)); }
  return { x0, yT, yS }; }

// a background object: a plain canvas painted by fn, outlined
export const mk = (w, h, fn, o = {}) => { const T = new Cv(w, h); fn(T, w, h); if (o.ol !== false) finish(T); return T; };
