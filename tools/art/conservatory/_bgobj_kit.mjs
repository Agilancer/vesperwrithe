// Thorn Conservatory painter kit (PAR builder), shared by the background objects (`_bgobj_*.mjs`) and the parallax strips (`_parallax_kit.mjs`
// re-exports it), so a landmark drawn in both (the palm house dome, a glazed range, the water tower, the stove-house chimney, the bell ventilator, a palm,
// a tree fern, the briar) is ONE construction wherever it stands.
// Everything is a FLAT side-on elevation at Straker's scale (64 px tall): a doorway 72 x 42 inside its frame (frames only, never a leaf), glazing bars 4 px,
// panes 14..20 wide in LAPPED courses (each pane overlaps the one under it: a dirt line of algae at every lap), the bars WHITE-PAINTED iron flaking to rust.
// The glass is old horticultural glass, green-tinged (never coloured leading, never a bright sky): what shows through it is painted first (the castle's
// night, other glasshouses, palms pressing on the panes) and then TINTED green by the pane, fogged by condensation low down, furred with algae at its laps and
// foot, a few cracked, some SMASHED (the night shows raw and blue through the hole, the glass edge catches the light) where the briar has burst through.
// Briar canes are black-red (bark and rot ramps, a cold waxy bloom on the lit side, never a blood red), hooked pale thorns, small dark leaves in threes.
// Light: cold and green from the UPPER RIGHT (tops +2, right faces +1, left faces and feet -1); the only warmth is a stove's fire door. A bgobj's brightest
// tenth stays under about 90. Master ramps only (ENV, ZOMBIE). Outline ink ENV.leaf[0].
import { Img, hash as H0, bayer, mix } from '../px.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
import { outline } from '../deco/_brush.mjs';
export { Img, bayer, mix, outline, E, Z };

export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
export const at = (R, i) => R[cl(Math.round(i), 0, R.length - 1)];
export const atf = (R, i) => R[cl(Math.floor(i), 0, R.length - 1)];
export const hash = (x, y = 0, s = 0) => H0(Math.floor(x), Math.floor(y), s);
export const pmod = (a, n) => ((a % n) + n) % n;
export const lum = (c) => 0.299 * (c & 255) + 0.587 * ((c >> 8) & 255) + 0.114 * ((c >> 16) & 255);
// periodic value noise over the 512 wrap of a strip (scale must divide 512); harmless on a plain canvas
export const PW = 512;
export const pn = (x, scale, seed = 0, y = 0) => { const n = PW / scale, xi = Math.floor(x / scale), f = x / scale - xi, s = f * f * (3 - 2 * f), a = H0(pmod(xi, n), y, seed), b = H0(pmod(xi + 1, n), y, seed); return a + (b - a) * s; };

// ---- the wing's ramps (each built of master-ramp colours, dark to lit) ----------------------------------------------------------------------------------------
export const OL = E.leaf[0];
export const GL = [E.leaf[0], E.leaf[1], E.grass[1], E.leaf[2], E.verdigris[0], E.leaf[3], Z.flesh[1], Z.flesh[2]];   // old green glass (and what it tints)
export const AL = [E.leaf[1], E.grass[1], E.grass[2], E.grass[3]];                                                  // algae film
export const PI = [E.iron[0], E.iron[1], E.iron[2], Z.bone[0], Z.flesh[2], Z.bone[1]];                             // white-painted iron in green light
export const RU = Z.rust, IR = E.iron, FS = E.firestone, SK = E.sky, Dp = E.deep, HS = E.hall, MI = E.mist, FL = E.flame, MO = E.moon;
export const BR = [E.bark[0], E.bark[1], Z.rot[0], Z.rot[1], E.bark[4]];                                            // briar cane: black-red, a cold bloom on top
export const LF = [E.leaf[0], E.leaf[1], E.leaf[2], E.leaf[3], E.grass[3]];                                         // dark leaves
export const FN = [E.leaf[1], E.grass[1], E.grass[2], E.grass[3], E.grass[4]];                                      // fern green (fresh but dim)
export const TC = [Z.rust[0], Z.rust[1], E.firestone[4], Z.rust[2], Z.rust[3]];                                     // terracotta
export const RK = [E.bark[1], E.stone[1], E.stone[2], E.stone[3], Z.gambeson[1]];                                         // pulhamite cement rock
export const DW = [E.bark[1], E.bark[2], Z.ragB[1], Z.ragB[2], Z.ragB[3]];                                           // dead fronds, fibre, straw
export const WD = [E.wood[0], E.wood[1], E.wood[2], E.wood[3], E.wood[4]];                                           // stained deal (sheds, staging)
export const NT = Z.flesh;                                                                                           // nettles
const GLL = GL.map(lum);
// what a colour behind the glass becomes through it: its value matched on the green glass ramp (lifted by fog)
export const glassIdx = (c) => { const l = lum(c); let i = 0; while (i + 1 < GLL.length && GLL[i + 1] <= l + 3) i++; return i; };

// step any wing colour up (+) or down (-) its ramp (the wing's own ramps first, then every master ramp)
const WH = new Map(); for (const R of [GL, PI, BR, LF, FN, TC, RK, DW, WD, AL, FS, RU, IR, HS, Dp, SK, MI, Z.bone, Z.flesh, E.bark, E.leaf, E.grass, E.verdigris, E.stone, E.wood, E.earth, Z.ragB, Z.dirt, Z.rot, E.cloud, E.moon, E.flame]) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
for (const T of [E, Z]) for (const R of Object.values(T)) if (Array.isArray(R)) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
export const lit = (c, d) => { const w = WH.get(c); return w ? at(w[0], w[1] + d) : c; };

// a canvas whose writes may wrap left-right (strips)
export class Cv extends Img {
  constructor(w, h, wrap = false) { super(w, h); this.wrap = wrap; }
  px(x, y, c) { x = Math.floor(x); y = Math.floor(y); if (this.wrap) x = pmod(x, this.w); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; return this; }
  get(x, y) { x = Math.floor(x); y = Math.floor(y); if (this.wrap) x = pmod(x, this.w); return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0; }
  a(x, y) { return this.get(x, y) >>> 24; }
  rect(x, y, w, h, c) { const f = typeof c === 'function'; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const v = f ? c(x + i, y + j) : c; if (v) this.px(x + i, y + j, v); } return this; }
  hline(x0, x1, y, c) { if (x1 < x0) [x0, x1] = [x1, x0]; for (let x = x0; x <= x1; x++) this.px(x, y, c); return this; }
  vline(x, y0, y1, c) { if (y1 < y0) [y0, y1] = [y1, y0]; for (let y = y0; y <= y1; y++) this.px(x, y, c); return this; }
  poly(pts, c) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } const f = typeof c === 'function';
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) { const v = f ? c(x, y) : c; if (v) this.px(x, y, v); } } return this; }
  map(x0, y0, x1, y1, fn) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = this.get(x, y); if (c >>> 24) { const r = fn(c, x, y); if (r) this.px(x, y, r); } } }
}
export const shade = (T, x0, y0, x1, y1, d = 1) => T.map(x0, y0, x1, y1, (c) => lit(c, -d));
// a whole canvas a step or more darker (a far layer): every pixel down its own ramp
export const darken = (T, k = 1) => { for (let i = 0; i < T.d.length; i++) if (T.d[i] >>> 24) T.d[i] = lit(T.d[i], -k); };
// copy B over T where B is opaque
export const comp = (T, B, dx = 0, dy = 0) => { for (let y = 0; y < B.h; y++) for (let x = 0; x < B.w; x++) { const c = B.d[y * B.w + x]; if (c >>> 24) T.px(x + dx, y + dy, c); } };
// a bgobj canvas: paint, then the selective ink outline round the whole object
export const mk = (w, h, fn, o = {}) => { const T = new Cv(w, h); fn(T, w, h); if (o.ol !== false) outline(T, OL); return T; };
// the cold green light on what is painted in a box: top edges +2, right faces +1, in their own ramps
export function sheen(T, x0, y0, x1, y1, o = {}) { const out = [], up = o.up ?? 1, rt = o.rt ?? 1;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = T.get(x, y); if (!(c >>> 24)) continue; if (!T.a(x, y - 1) && T.a(x, y + 1)) out.push([x, y, lit(c, up)]); else if (!T.a(x + 1, y) && T.a(x - 1, y)) out.push([x, y, lit(c, rt)]); }
  for (const [x, y, c] of out) T.px(x, y, c); }

// ---- curves -----------------------------------------------------------------------------------------------------------------------------------------------------
export const bez = (p0, p1, p2, p3, n = 24) => { const P = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; P.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]); } return P; };
export const qbez = (p0, p1, p2, n = 20) => { const P = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; P.push([u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]]); } return P; };
// arc-length resample of a polyline every `step` px: [[x, y, tx, ty, s]]
export function walk(P, step = 1) { const out = []; let acc = 0, need = 0; for (let i = 0; i + 1 < P.length; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1], L = Math.hypot(bx - ax, by - ay); if (!L) continue; const tx = (bx - ax) / L, ty = (by - ay) / L;
    while (need <= acc + L) { const u = need - acc; out.push([ax + tx * u, ay + ty * u, tx, ty, need]); need += step; } acc += L; } return out; }
// a TUBE along a polyline (canes, ribs, fronds, pipes bent to a curve): w a number or fn(t 0..1); each pixel shaded by which side of the centre line it lies
// on against the upper-right light, in R from o.b (body) with +1 on the lit side, +o.hi on the lit edge, -1 on the shadow side
export function tube(T, P, w, R, o = {}) { const best = new Map(), L = P.length - 1, Lx = 0.6, Ly = -0.8, W2 = T.w;
  for (let i = 0; i < L; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1], dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1e-9;
    const r0 = (typeof w === 'function' ? Math.max(w(i / L), w((i + 1) / L)) : w) / 2 + 1;
    for (let y = Math.floor(Math.min(ay, by) - r0); y <= Math.ceil(Math.max(ay, by) + r0); y++) for (let x = Math.floor(Math.min(ax, bx) - r0); x <= Math.ceil(Math.max(ax, bx) + r0); x++) {
      const px = x + 0.5, py = y + 0.5, u = cl(((px - ax) * dx + (py - ay) * dy) / l2, 0, 1), cx = ax + dx * u, cy = ay + dy * u, ox = px - cx, oy = py - cy, d = Math.hypot(ox, oy), t = (i + u) / L, r = (typeof w === 'function' ? w(t) : w) / 2;
      if (d > r + 0.001 && !(r < 0.75 && d < 0.75)) continue; const key = y * 65536 + (x + 32768), b = best.get(key); if (!b || d < b[0]) best.set(key, [d, ox, oy, t, r]); } }
  for (const [key, [d, ox, oy, t, r]] of best) { const y = Math.floor(key / 65536), x = (key % 65536) - 32768, s = r > 0.6 ? (ox * Lx + oy * Ly) / Math.max(r, 0.8) : (o.thin ?? 0);
    const b = typeof o.b === 'function' ? o.b(t) : (o.b ?? 2); let k = b + (s > (o.edge ?? 0.3) ? 1 : 0) + (s > 0.75 && r >= 1.4 ? (o.hi ?? 0) : 0) - (s < -0.35 ? 1 : 0) - (s < -0.8 && r >= 1.8 ? 1 : 0);
    if (o.ink && d > r - 0.75 && s < 0.2) k = 0; T.px(x, y, at(R, k)); }
  return best; }
// a hard 1 px line (ink, cracks, wires)
export function line(T, x0, y0, x1, y1, c) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))); for (let i = 0; i <= n; i++) { const t = n ? i / n : 0; T.px(Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t), typeof c === 'function' ? c(i, n) : c); } }

// ---- leaves -----------------------------------------------------------------------------------------------------------------------------------------------------
// one leaflet: a pointed oval along direction a (radians), len x wid, lit on its upper-right half, a dark midrib on bigger ones; o.ink an ink rim
export function leaflet(T, x, y, a, len, wid, R = LF, o = {}) { const ca = Math.cos(a), sa = Math.sin(a), b = o.b ?? 2, ink = o.ink, pts = [];
  for (let j = Math.floor(-len - 2); j <= len + 2; j++) for (let i = Math.floor(-len - 2); i <= len + 2; i++) { const px = i + 0.5, py = j + 0.5, u = px * ca + py * sa, v = -px * sa + py * ca;
    if (u < -0.3 || u > len + 0.3) continue; const q = u / len, hw = wid * Math.sqrt(Math.max(0, Math.sin(Math.PI * Math.min(1, q * 0.85 + 0.12)))) * (q > 0.55 ? 1 - (q - 0.55) * 1.6 : 1);
    if (Math.abs(v) <= hw + (ink ? 0.9 : 0)) pts.push([x + i, y + j, Math.abs(v) <= hw ? ((-v * sa * 0.6 - v * ca * 0.8) * 0 + (v * (ca * -0.8 - sa * 0.6) > 0 ? 1 : -1)) : 9, u, v]); }
  // lit side: the half whose outward normal points up-right
  const nx = -sa, ny = ca, litSide = (nx * 0.6 + ny * -0.8) > 0 ? 1 : -1;
  if (ink) for (const [px, py, s] of pts) if (s === 9) T.px(px, py, ink);
  for (const [px, py, s, u, v] of pts) if (s !== 9) { let k = b + (Math.sign(v) === litSide && Math.abs(v) > 0.4 ? 1 : Math.abs(v) > 0.6 ? -1 : 0); if (len >= 6 && Math.abs(v) < 0.5 && u > 1 && u < len - 1) k = b - 1; T.px(px, py, at(R, k)); } }
// a bramble leaf: three (or five) small leaflets on a short stalk, pointing along a
export function brambleLeaf(T, x, y, a, s = 4, R = LF, o = {}) { const n = o.n ?? 3, ex = x + Math.cos(a) * 1.5, ey = y + Math.sin(a) * 1.5;
  if (n >= 5) for (const d of [-1.6, 1.6]) leaflet(T, ex, ey, a + d, s * 0.6, s * 0.26, R, o);
  for (const d of [-0.85, 0.85]) leaflet(T, ex, ey, a + d, s * 0.8, s * 0.3, R, o); leaflet(T, ex, ey, a, s, s * 0.34, R, o); }

// ---- BRIAR: black-red canes that root, arch over under their own weight and droop at the tip (where a bramble roots again), hooked thorns every few px
// pointing back down the cane (pale tips only on the thick ones), small dark leaves in threes on short side shoots facing the light, now and then a dull hip
export function cane(T, P0, o = {}) { const P = kink(P0, o.seed ?? 1, o.kink ?? 1.2), w0 = o.w0 ?? 4, w1 = o.w1 ?? 1.6, dim = o.dim ?? 0, sd = o.seed ?? 1, R = [BR[0], ...BR.slice(1).map((c) => lit(c, -dim))];
  tube(T, P, (t) => w0 + (w1 - w0) * t, o.dead ? DW.map((c) => lit(c, -dim)) : R, { b: 1, hi: o.dead ? 1 : 2, edge: 0.45 });
  const S = walk(P, 1), tot = S.length, sp = o.thorn ?? 6;
  for (let k = Math.floor(sp * 0.7), side = 1; k < tot - 3; k += sp + Math.floor(hash(k, 3, sd) * 3), side = -side) { const [x, y, tx, ty] = S[k], t = k / tot, r = (w0 + (w1 - w0) * t) / 2, nx = -ty * side, ny = tx * side;
    const bx = x + nx * (r + 0.3), by = y + ny * (r + 0.3); T.px(bx, by, at(R, 2)); if (r > 1.2) T.px(bx + nx * 1 - tx * 1, by + ny * 1 - ty * 1, dim ? at(R, 3) : (r > 1.7 && side * ny < 0 ? Z.bone[0] : BR[3])); }
  const nl = o.leaves ?? Math.floor(tot / 18), LR = LF.map((c) => lit(c, -dim));
  for (let i = 0; i < nl; i++) { const k = Math.floor(tot * (0.3 + 0.65 * hash(i, 5, sd))), [x, y, tx, ty] = S[Math.min(tot - 1, k)], up = (-ty * 1 > 0 ? 1 : -1), side = hash(i, 6, sd) > 0.3 ? (tx >= 0 ? -1 : 1) : (tx >= 0 ? 1 : -1), a = Math.atan2(ty, tx) + side * (0.9 + 0.5 * hash(i, 7, sd));
    const sx = x + Math.cos(a) * 2.5, sy = y + Math.sin(a) * 2.5; line(T, x, y, sx, sy, at(R, 2)); brambleLeaf(T, sx, sy, a + (hash(i, 8, sd) - 0.5) * 0.5 - 0.3, o.leaf ?? (4 + Math.round(hash(i, 9, sd) * 1.5)), LR, { b: 2, n: hash(i, 10, sd) > 0.75 ? 5 : 3, ink: dim ? null : OL }); }
  if (o.hips) for (let i = 0; i < o.hips; i++) { const k = Math.floor(tot * (0.6 + 0.35 * hash(i, 11, sd))), [x, y] = S[Math.min(tot - 1, k)]; hip(T, x + 1, y + 2, dim); } }
// a cane's NODES: every 9..14 px the line turns a little (briar grows in a slight zigzag), the turn alternating
export function kink(P, sd = 1, amp = 1.2) { const S = walk(P, 1); if (S.length < 6 || !amp) return P; const out = []; let side = 1, next = 6; let off = 0, tgt = 0, last = 0;
  for (let i = 0; i < S.length; i++) { const [x, y, tx, ty] = S[i]; if (i >= next) { side = -side; tgt = side * amp * (0.5 + hash(i, 1, sd)); last = i; next = i + 9 + Math.floor(hash(i, 2, sd) * 6); } off += (tgt - off) * 0.35; if (i % 2 === 0 || i === S.length - 1) out.push([x - ty * off, y + tx * off]); }
  return out; }
export function hip(T, x, y, dim = 0) { T.px(x, y - 1, BR[1]); T.rect(x - 1, y, 2, 3, Z.rot[1]); if (!dim) T.px(x, y, Z.rot[2]); T.px(x - 1, y + 2, Z.rot[0]); }
// a cane GROWN from a root (x, y): it rises at `lean` (radians off the vertical, + right), bends over under its weight as it lengthens (more for an old
// cane), with a little wander, `len` px long; returns the polyline
export function grow(x, y, len, lean = 0, bend = 0.035, sd = 1) { const P = [[x, y]]; let a = -Math.PI / 2 + lean, px = x, py = y; const dir = lean >= 0 ? 1 : -1;
  for (let s = 0; s < len; s += 2) { px += Math.cos(a) * 2; py += Math.sin(a) * 2; P.push([px, py]); const g = bend * (0.4 + s / len) * dir; a += g + (hash(s >> 3, 1, sd) - 0.5) * 0.06; a = Math.max(-Math.PI * 1.05, Math.min(Math.PI * 0.05 + (dir > 0 ? Math.PI * 0.5 : 0), a)); if (dir < 0) a = Math.max(-Math.PI * 1.5, Math.min(-Math.PI / 2 + 0.6, a)); }
  return P; }
// a cane that arches from a root over `reach` to droop at the far end (a hand-placed arch)
export function arch(x, y, h, reach, droop = 0.4, lean = 0) { const cx = x + reach * 0.1 + lean, top = y - h;
  return bez([x, y], [cx, top - h * 0.15], [x + reach * (0.6 + droop * 0.2), top - h * 0.1], [x + reach, top + h * (0.2 + droop)]); }
// a THICKET of briar rooted along [x0, x1] at y: old canes arching high and drooping, young canes whipping up straighter, a grey dead cane or two, the
// back ones a step darker; o.h the height reached
export function briarMass(T, x0, x1, y, o = {}) { const n = o.n ?? Math.max(3, Math.round((x1 - x0) / 12)), sd = o.seed ?? 7, h = o.h ?? 60, C = [];
  for (let i = 0; i < n; i++) { const rx = x0 + (x1 - x0) * (i + 0.5) / n + (hash(i, 1, sd) - 0.5) * 12, kind = hash(i, 2, sd), dir = hash(i, 3, sd) > 0.5 ? 1 : -1;
    const old = kind < 0.55, dead = kind > 0.92, len = h * (old ? 1.3 + hash(i, 4, sd) * 0.8 : 0.8 + hash(i, 4, sd) * 0.5), lean = dir * (old ? 0.15 + hash(i, 5, sd) * 0.35 : 0.05 + hash(i, 5, sd) * 0.2);
    C.push({ P: grow(rx, y, len, lean, old ? 0.06 + hash(i, 6, sd) * 0.03 : 0.02 + hash(i, 6, sd) * 0.02, sd * 13 + i), w0: (o.w ?? 4) * (old ? 1 : 0.65), dead, back: hash(i, 7, sd) < 0.45, i }); }
  for (const pass of [true, false]) for (const c of C) if (c.back === pass) cane(T, c.P.filter(([px, py]) => py <= y + 1), { w0: c.w0, w1: 1.1, dim: pass ? (o.backDim ?? 1) : 0, seed: sd * 31 + c.i, hips: !c.dead && hash(c.i, 8, sd) > 0.75 ? 1 : 0, leaves: c.dead ? 0 : o.leaves, dead: c.dead }); }

// ---- glass -------------------------------------------------------------------------------------------------------------------------------------------------------
// the night outside: the sky ramp low, banded (dithered only between bands), lighter toward the horizon y1
export function night(T, x0, y0, x1, y1, o = {}) { const t0 = o.top ?? 1, t1 = o.bot ?? 3.2, yh = o.yh ?? y1;
  for (let y = y0; y < y1; y++) { const q = cl((y - y0) / Math.max(1, yh - y0), 0, 1), v = t0 + (t1 - t0) * q, k = Math.floor(v), fr = v - k; for (let x = x0; x < x1; x++) T.px(x, y, at(SK, o.hard ? Math.round(v) : o.band ? k + (fr > 1 - o.band && (fr - 1 + o.band) / o.band > bayer(x, y) ? 1 : 0) : k + (fr > bayer(x, y) ? 1 : 0))); } }
// tint what is painted in [x0, x1) x [y0, y1) where inside(x, y): its value on the green glass ramp, + fog(x, y) (float: condensation, dithered only at
// a fractional edge), + a sheen on the upper right of the pane field. Raw pixels (holes) are left where hole(x, y).
export function tint(T, x0, y0, x1, y1, o = {}) { const ins = o.inside ?? (() => true), fog = o.fog ?? (() => 0), hole = o.hole ?? (() => false), lift = o.lift ?? 0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!ins(x, y) || hole(x, y)) continue; const c = T.get(x, y); if (!(c >>> 24)) continue; const f = fog(x, y) + lift, k = Math.floor(f), fr = f - k;
    T.px(x, y, at(GL, Math.min(o.max ?? 6, glassIdx(c) + k + (fr > bayer(x, y) ? 1 : 0)))); } }
// a painted iron member (a glazing bar, a mullion, a column shaft): x0..x1 columns, its left column in shadow, its right lit; o.hi a brighter lit edge
export function barV(T, x0, y0, x1, y1, o = {}) { const w = x1 - x0, b = o.b ?? 3;
  for (let x = x0; x < x1; x++) { const i = x - x0, k = w <= 1 ? b : i === 0 ? b - 1 : i === w - 1 ? b + 1 + (o.hi && w >= 4 ? 1 : 0) : (w >= 6 && i === 1 ? b - 1 + 1 : b); for (let y = y0; y < y1; y++) if (!o.mask || o.mask(x, y)) T.px(x, y, at(o.R ?? PI, k)); }
  if (o.flake !== false) flake(T, x0, y0, x1, y1, { seed: o.seed ?? x0 * 7 + y0, dens: o.dens, mask: o.mask }); }
export function barH(T, x0, y0, x1, y1, o = {}) { const h = y1 - y0, b = o.b ?? 3;
  for (let y = y0; y < y1; y++) { const j = y - y0, k = h <= 1 ? b + 1 : j === 0 ? b + 1 + (o.hi ? 1 : 0) : j === h - 1 ? b - 1 : b; for (let x = x0; x < x1; x++) if (!o.mask || o.mask(x, y)) T.px(x, y, at(o.R ?? PI, k)); }
  if (o.flake !== false && !o.mask) flake(T, x0, y0, x1, y1, { seed: o.seed ?? y0 * 13 + x0, dens: o.dens }); }
// flaking white paint: clusters (2..3 px) where the paint has gone to rust or black iron (few, dark), now and then a rust weep a few px down from one
export const FLK = { k: 1 };   // the strips set this lower while they paint (a far wall shows fewer flakes)
export function flake(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 1, dens = (o.dens ?? 0.025) * FLK.k, w = x1 - x0, h = y1 - y0, n = Math.round(w * h * dens / 5);
  for (let i = 0; i < n; i++) { const x = x0 + Math.floor(hash(i, 1, sd) * Math.max(1, w - 1)), y = y0 + Math.floor(hash(i, 2, sd) * Math.max(1, h - 1)), kind = hash(i, 3, sd), cw = w >= 3 ? 2 : 1, ch = 2 + (kind > 0.5 ? 1 : 0);
    if (o.mask && !o.mask(x, y)) continue; for (let j = 0; j < ch; j++) for (let k = 0; k < cw; k++) { if (x + k >= x1 || y + j >= y1 || (o.mask && !o.mask(x + k, y + j))) continue; T.px(x + k, y + j, kind < 0.5 ? (k === cw - 1 && j === 0 && kind < 0.2 ? RU[2] : RU[1]) : kind < 0.8 ? IR[1] : RU[0]); }
    if (kind < 0.25 && o.weep !== false && y + ch + 1 < y1) for (let j = 0; j < 2 + Math.floor(hash(i, 4, sd) * 4); j++) if (y + ch + j < y1) T.px(x, y + ch + j, RU[j < 2 ? 1 : 0]); } }
// rust creeping up the foot of an upright from where the wet sits: a ragged band (2 px clusters) of rust and black iron
export function footRust(T, x0, x1, yb, h = 5, sd = 1) { for (let x = x0; x < x1; x++) { const hh = Math.round(h * (0.4 + 0.6 * hash(x >> 1, 0, sd))); for (let j = 0; j < hh; j++) T.px(x, yb - 1 - j, j < 2 ? RU[0] : j === hh - 1 && x === x1 - 1 ? RU[2] : RU[1]); } }
// a field of LAPPED panes: bars at xs (each bw wide), transoms at ys (each th tall); every pane between has lap lines every `lap` px (a 1..2 px dirt band of
// algae under each lap), algae creeping up from its foot, condensation fog thickening down the field, a few cracked, some smashed (o.smash: chance, or
// o.holes [[x, y, r]]). What shows through must be painted on T first (o.behind(T) is called on the box before the tint). Returns the holes.
export function glazing(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 3, bw = o.bw ?? 4, th = o.th ?? 4, lap = o.lap ?? 15, xs = o.xs ?? [], ys = o.ys ?? [], ins = o.inside ?? (() => true);
  if (o.behind) o.behind(T, x0, y0, x1, y1);
  const holes = (o.holes ?? []).map((h) => ({ x: h[0], y: h[1], r: h[2], pts: jag(h[0], h[1], h[2], sd + h[0]) }));
  // panes: the cells between bars and transoms
  const cx = [x0 - bw, ...xs.filter((x) => x >= x0 - bw && x < x1), x1].sort((a, b) => a - b), cy = [y0 - th, ...ys.filter((y) => y > y0 - th && y < y1), y1].sort((a, b) => a - b), cells = [];
  for (let i = 0; i + 1 < cx.length; i++) for (let j = 0; j + 1 < cy.length; j++) { const a = cx[i] + bw, b = cx[i + 1], c = cy[j] + th, d = cy[j + 1]; if (b - a < 3 || d - c < 3) continue; cells.push([a, c, b, d, i, j]); }
  for (const [a, c, b, d, i, j] of cells) { const r = hash(i * 7 + 1, j * 13 + 3, sd); if (o.smash && r < o.smash && !o.holes) { const hx = a + (b - a) * (0.3 + 0.4 * hash(i, j, sd + 5)), hy = c + (d - c) * (0.35 + 0.3 * hash(i, j, sd + 6)); holes.push({ x: hx, y: hy, r: Math.min(b - a, d - c) * (0.45 + 0.4 * hash(i, j, sd + 7)), pts: jag(hx, hy, Math.min(b - a, d - c) * (0.5 + 0.35 * hash(i, j, sd + 7)), sd + i * 31 + j), box: [a, c, b, d] }); } }
  const inHole = (x, y) => holes.some((h) => (!h.box || (x >= h.box[0] && x < h.box[2] && y >= h.box[1] && y < h.box[3])) && pip(h.pts, x + 0.5, y + 0.5));
  const fog = o.fog ?? ((x, y) => cl((y - (y0 + (y1 - y0) * 0.3)) / ((y1 - y0) * 0.7), 0, 1) * 1.6);
  // each pane its own: a whole-step fog level for where it stands (+ a jitter: old glass is never even), its foot a step foggier where the wet gathers
  // (a wavy hard edge), a glint across some (a '/' band on the upper-right panes), its right edge a step lit at the top
  for (const [a, c, b, d, i, j] of cells) { const pj = hash(i, j, sd + 71), jit = pj < 0.16 ? -1 : pj > 0.8 ? 1 : 0, base = Math.floor(fog((a + b) / 2, (c + d) / 2) + 0.5) + jit + (o.lift ?? 0), gl = hash(i, j, sd + 73) < (o.glint ?? 0.22), g0 = hash(i, j, sd + 79) * (b - a);
    tint(T, a, c, b, d, { inside: (x, y) => ins(x, y), hole: inHole, max: o.max ?? 6, fog: (x, y) => { const lapY = pmod(y - c, lap); let f = base; if (lapY >= lap - 4 - (hash(x >> 1, y >> 3, sd + 83) > 0.5 ? 1 : 0)) f += 1; if (gl) { const u = (x - a) + (y - c) * 0.7 - g0; if (u >= 0 && u < 2.5) f += 1; } if (b - 1 - x < 1 && lapY < 5) f += 1; return f; } }); }
  // laps, algae, condensation runs, cracks
  for (const [a, c, b, d, i, j] of cells) { const ps = hash(i, j * 3 + 1, sd);
    for (let y = c + lap; y < d - 2; y += lap) for (let x = a; x < b; x++) { if (!ins(x, y) || inHole(x, y)) continue; const g = hash(x >> 1, y, sd + 11); T.px(x, y, g < 0.3 ? AL[1] : GL[1]); if (g > 0.55 && ins(x, y - 1) && !inHole(x, y - 1)) T.px(x, y - 1, AL[g > 0.8 ? 2 : 1]); }
    // algae creeping up from the pane's foot (a ragged film, 2 px clusters)
    const ah = Math.round((o.algae ?? 4) * (0.4 + ps)); for (let x = a; x < b; x += 2) { const hh = Math.round(ah * (0.4 + 0.6 * hash(x >> 1, j, sd + 17))); for (let k = 0; k < hh; k++) for (let q = 0; q < 2 && x + q < b; q++) { const yy = d - 1 - k; if (ins(x + q, yy) && !inHole(x + q, yy)) T.px(x + q, yy, k === hh - 1 ? AL[2] : AL[k < 2 ? 1 : 2]); } }
    // condensation runs: clear streaks down the fog ending in a bead
    if (o.runs !== false && d - c > 14) for (let r = 0; r < 2; r++) { if (hash(i, j + r * 7, sd + 23) > 0.45) continue; const x = a + 1 + Math.floor(hash(i, j + r, sd + 29) * Math.max(1, b - a - 3)), yA = c + Math.floor((d - c) * 0.3), L = 5 + Math.floor(hash(i, j + r, sd + 31) * 9);
      for (let k = 0; k < L && yA + k < d - 2; k++) if (ins(x, yA + k) && !inHole(x, yA + k)) T.px(x, yA + k, lit(T.get(x, yA + k), -1)); const by = Math.min(d - 3, yA + L); if (ins(x, by) && !inHole(x, by)) { T.px(x, by, GL[6]); T.px(x, by + 1, GL[5]); } }
    // a crack: rays from an impact point, a lit line with a dark side
    if (hash(i, j, sd + 41) < (o.crack ?? 0.12)) { const px = a + 2 + hash(i, j, sd + 43) * (b - a - 4), py = c + 2 + hash(i, j, sd + 47) * (d - c - 4);
      for (let r = 0; r < 3; r++) { const ang = hash(i, j * 5 + r, sd + 53) * Math.PI * 2, L = 4 + hash(i, j + r, sd + 59) * 8; for (let k = 0; k < L; k++) { const x = Math.round(px + Math.cos(ang) * k), y = Math.round(py + Math.sin(ang) * k); if (x < a || x >= b || y < c || y >= d || !ins(x, y) || inHole(x, y)) break; T.px(x, y, k < 2 ? GL[7] : GL[6]); if (ins(x - 1, y + 1)) T.px(x - 1, y + 1, lit(T.get(x - 1, y + 1), -1)); } } } }
  // the hole's broken edge catches the light (upper and right edges of the glass round it)
  for (const h of holes) { const r = Math.ceil(h.r) + 2; for (let y = Math.floor(h.y - r); y <= h.y + r; y++) for (let x = Math.floor(h.x - r); x <= h.x + r; x++) { if (!ins(x, y) || inHole(x, y)) continue; if (h.box && (x < h.box[0] || x >= h.box[2] || y < h.box[1] || y >= h.box[3])) continue; if (inHole(x - 1, y) || inHole(x, y + 1)) T.px(x, y, GL[7]); else if (inHole(x + 1, y) || inHole(x, y - 1)) T.px(x, y, GL[1]); } }
  // the iron: transoms then bars (the bars run through)
  for (const y of ys) if (y >= y0 - th && y < y1) barH(T, x0, y, x1, y + th, { seed: y * 3 + sd, b: o.ib ?? 3, mask: ins });
  for (const x of xs) if (x >= x0 - bw && x < x1) { const xa = Math.max(x0, x), xb = Math.min(x1, x + bw); barV(T, xa, y0, xb, y1, { seed: x * 5 + sd, b: o.ib ?? 3, mask: ins }); if (o.footRust !== false) footRust(T, xa, xb, y1, 4 + Math.round(hash(x, 1, sd) * 4), x + sd); }
  return holes; }
// a jagged hole outline round (x, y), r: 7 points at irregular radii (shards pointing in)
export const jag = (x, y, r, sd) => { const P = []; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + hash(i, 1, sd) * 0.5, rr = r * (i % 2 ? 0.45 + 0.3 * hash(i, 2, sd) : 0.85 + 0.3 * hash(i, 3, sd)); P.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } return P; };
export const pip = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };

// ---- iron construction ---------------------------------------------------------------------------------------------------------------------------------------------
// a slender cast-iron column (round: shaded in bands across its width), a square base block and a leaf capital (a flared bell with curled leaf tips)
export function column(T, cx, yb, h, o = {}) { const w = o.w ?? 6, x0 = Math.round(cx - w / 2), top = yb - h, b = o.b ?? 3;
  for (let x = x0; x < x0 + w; x++) { const q = (x - x0 + 0.5) / w, k = q < 0.2 ? b - 1 : q > 0.8 ? b + 1 : q > 0.55 ? b + (w >= 6 ? 1 : 0) : b; for (let y = top + 6; y < yb - 5; y++) T.px(x, y, at(PI, k)); }
  flake(T, x0, top + 8, x0 + w, yb - 6, { seed: cx * 3 + h, dens: 0.06 });
  // base: a plinth block with a torus
  for (let y = yb - 5; y < yb; y++) for (let x = x0 - 2; x < x0 + w + 2; x++) T.px(x, y, at(PI, (y === yb - 5 ? b + 1 : b) + (x === x0 + w + 1 ? 1 : x === x0 - 2 ? -1 : 0)));
  for (let x = x0 - 1; x < x0 + w + 1; x++) T.px(x, yb - 6, at(PI, b + (x > cx ? 1 : 0)));
  // capital: an astragal, a bell flaring out to an abacus, leaf tips curling out under the abacus
  for (let x = x0; x < x0 + w; x++) T.px(x, top + 6, at(PI, b + 1));
  for (let j = 0; j < 4; j++) { const hw = w / 2 + j * 0.7; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) T.px(x, top + 5 - j, at(PI, b + (x >= cx ? 1 : -1) * (j > 1 ? 1 : 0))); }
  for (const s of [-1, 1]) { const lx = Math.round(cx + s * (w / 2 + 2)); T.px(lx, top + 2, at(PI, b + (s > 0 ? 1 : -1))); T.px(lx + s, top + 3, at(PI, b + (s > 0 ? 1 : -1))); }
  for (let x = Math.round(cx - w / 2 - 3); x < Math.round(cx + w / 2 + 3); x++) { T.px(x, top, at(PI, b + 2)); T.px(x, top + 1, at(PI, b)); } }
// a curved iron rib following a polyline P, w px thick, painted iron
export const rib = (T, P, w = 3, o = {}) => tube(T, P, w, PI, { b: o.b ?? 3, hi: 1 });
// cast-iron cresting along a ridge: a run of little fleur-de-lis on a rail, pitch 8, h tall (the edge ornament of a glass roof)
export function cresting(T, x0, x1, y, o = {}) { const h = o.h ?? 6, p = o.p ?? 8, b = o.b ?? 3; for (let x = x0; x < x1; x++) T.px(x, y, at(PI, b + 1));
  for (let x = x0 + 2; x < x1 - 2; x += p) { T.vline(x, y - h + 2, y - 1, at(PI, b)); T.px(x + 1, y - h + 2, at(PI, b + 1)); T.px(x, y - h + 1, at(PI, b + 1)); T.px(x - 1, y - h + 3, at(PI, b - 1)); T.px(x + 1, y - h + 3, at(PI, b));
    if (p >= 8 && x + 4 < x1 - 1) { T.px(x + 3, y - 2, at(PI, b)); T.px(x + 4, y - 3, at(PI, b + 1)); T.px(x + 5, y - 2, at(PI, b)); } } }
// a finial: a turned spike of iron with a ball (or o.bell: a little bell-shaped finial: the castle's device)
export function finial(T, cx, y, h = 12, o = {}) { const b = o.b ?? 3; T.vline(Math.round(cx), y - h, y, at(PI, b)); T.vline(Math.round(cx) + 1, y - h + 2, y, at(PI, b + 1));
  if (o.bell) { const by = y - h + 3; for (let j = 0; j < 5; j++) { const hw = 1 + (j > 1 ? 1 : 0) + (j > 3 ? 1 : 0); for (let x = Math.round(cx) - hw + 1; x <= Math.round(cx) + hw; x++) T.px(x, by + j, at(PI, b + (x > cx ? 1 : 0) - (x < cx ? 1 : 0))); } T.px(Math.round(cx), by + 5, at(PI, b - 1)); }
  else { T.rect(Math.round(cx) - 1, y - h + 4, 3, 3, at(PI, b)); T.px(Math.round(cx) + 1, y - h + 4, at(PI, b + 1)); } }

// ---- masonry, brick and pipes -----------------------------------------------------------------------------------------------------------------------------------
// English garden-wall bond in small dark flue brick: courses of 4 px (3 + a joint), three stretcher courses (10 px) to one header course (5 px), counted from yb;
// most bricks a dark red-brown, a few mid, a few BLUE engineering brick; o.blue [[y0, y1]] bands laid all in blue brick (the Victorian polychrome band);
// soot darkening above o.soot, green damp at the foot (o.damp rows)
export const BB = [E.hall[0], E.hall[1], E.hall[2], E.hall[3]];
// o.tile (strips): bricks laid in runs whose lengths sum to 32 (10, 11, 11 / headers 5, 5, 6, ...), measured round the 512 torus, so the bond meets itself
const SQS = [10, 11, 11], SQH = [5, 5, 6, 5, 5, 6];
export function seqAt(X, seq) { const P = seq.reduce((a, b) => a + b, 0), n = Math.floor(X / P); let u = X - n * P, k = 0; while (u >= seq[k]) { u -= seq[k]; k++; } return [u, n * seq.length + k, seq[k]]; }
export function brick(T, x0, y0, x1, y1, o = {}) { const yb = o.yb ?? y1, sd = o.seed ?? 5, b = o.b ?? 0, R = o.R ?? FS, blue = o.blue ?? [];
  for (let y = y0; y < y1; y++) { const d = yb - 1 - y, row = Math.floor(d / 4), ry = d - row * 4, head = pmod(row, 4) === 3, L = head ? 5 : 10, off = head ? 2 : (row % 2) * 5, inBlue = blue.some(([a, c]) => y >= a && y < c);
    for (let x = x0; x < x1; x++) { let u = pmod(x + off + (o.ox ?? 0), L), id = Math.floor((x + off + (o.ox ?? 0)) / L), LL = L; if (o.tile) [u, id, LL] = seqAt(pmod(x + off + (o.ox ?? 0), PW), head ? SQH : SQS); let c;
      if (ry === 3 || u === LL - 1) c = E.bark[1]; else { const v = hash(id, row, sd), RR = inBlue || v > 0.93 ? BB : R; let k = (RR === BB ? 2 : v < 0.5 ? 1 : 2) + b + (v > 0.88 && v <= 0.93 ? 1 : 0) - (ry === 0 && u < 2 && v < 0.5 ? 1 : 0);
        if (o.soot != null && y < o.soot + hash(id, row, sd + 3) * 12) k -= 1; c = at(RR, k); }
      if (o.damp && y > y1 - o.damp + hash(x >> 1, 0, sd) * 4) c = (ry === 3 || u === LL - 1) ? AL[0] : (hash(id, row, sd + 9) > 0.5 ? AL[1] : lit(c, -1));
      T.px(x, y, c); } } }
// the castle's own wall: hall stone in 8 px courses (he is eight courses tall), long blocks breaking joint, a lit top arris, green damp where the glass sweats
const SQK = [[32, 40, 24, 32], [48, 32, 48], [40, 32, 56], [24, 40, 32, 32], [56, 40, 32]];   // o.tile: block runs summing to 128
export function stone(T, x0, y0, x1, y1, o = {}) { const yb = o.yb ?? y1, sd = o.seed ?? 9, b = o.b ?? 3, R = o.R ?? HS;
  for (let y = y0; y < y1; y++) { const d = yb - 1 - y, row = Math.floor(d / 8), ry = 7 - (d - row * 8);
    for (let x = x0; x < x1; x++) { let L0 = 24 + Math.floor(hash(row, 0, sd) * 4) * 8, off = Math.floor(hash(row, 1, sd) * L0), u = pmod(x + off, L0), id = Math.floor((x + off) / L0); if (o.tile) [u, id, L0] = seqAt(pmod(x + Math.floor(hash(row, 1, sd) * 128), PW), SQK[Math.floor(hash(row, 0, sd) * SQK.length)]); let c;
      if (ry === 7 || u === 0) c = R[Math.max(0, b - 2)]; else { const v = hash(id, row, sd + 2); let k = b + (v < 0.25 ? -1 : 0) + (ry === 0 ? 1 : 0) + (u === L0 - 1 ? 0 : 0) - (u === 1 ? 1 : 0); if (hash(id * 3 + (u >> 2), row * 5 + (ry >> 1), sd + 4) > 0.94) k -= 1; c = at(R, k); }
      if (o.green && hash(x >> 2, 0, sd + 7) < o.green && y > y0 + (y1 - y0) * hash(x >> 2, 1, sd + 7)) c = ry === 7 || u === 0 ? AL[0] : (lit(c, 0) === R[b] || hash(x >> 1, y >> 1, sd) > 0.5 ? AL[1] : c);
      T.px(x, y, c); } } }
// a run of 4-inch hot-water pipes (each 4 px: a lit top, a dark belly), socket collars every `p` px, pipe chairs under them every `cp` px
export function pipes(T, x0, x1, y, o = {}) { const n = o.n ?? 2, gap = o.gap ?? 2, p = o.p ?? 64, cp = o.cp ?? 128, b = o.b ?? 2, sd = o.seed ?? 3;
  for (let i = 0; i < n; i++) { const py = y + i * (4 + gap); for (let x = x0; x < x1; x++) { for (let j = 0; j < 4; j++) T.px(x, py + j, at(IR, b + (j === 0 ? 2 : j === 1 ? 1 : j === 3 ? -1 : 0))); }
    for (let x = x0 + ((o.off ?? 0) + i * 17) % p; x < x1; x += p) { for (let j = -1; j < 5; j++) for (let k = 0; k < 4; k++) T.px(x + k, py + j, at(IR, b + (j === -1 ? 2 : j === 4 ? -1 : k === 3 ? 1 : 0))); }
    for (let x = x0; x < x1; x += 6) if (hash(x >> 3, i, sd) < 0.25) { T.px(x, py + 3, RU[1]); T.px(x + 1, py + 3, RU[1]); T.px(x, py + 2, RU[2]); } }
  if (o.chairs !== false) for (let x = x0 + (o.coff ?? 20); x < x1; x += cp) { const yb = y + n * (4 + gap) - gap; for (let j = 0; j < (o.chairH ?? 5); j++) { T.px(x, yb + j, IR[1]); T.px(x + 1, yb + j, IR[2]); T.px(x + 2, yb + j, IR[1]); } T.rect(x - 2, yb + (o.chairH ?? 5), 7, 2, IR[1]); T.hline(x - 2, x + 4, yb + (o.chairH ?? 5), IR[3]); } }
// a stove's cast-iron fire door: a square plate in a frame, a latch bar, draught slots that show a DIM ember (the wing's only warmth)
export function fireDoor(T, x, y, w = 14, h = 12, o = {}) { T.rect(x - 2, y - 2, w + 4, h + 4, IR[0]); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x + i, y + j, at(IR, 2 + (j === 0 ? 1 : 0) + (i === w - 1 ? 1 : 0) - (i === 0 ? 1 : 0)));
  const sy = y + h - 4; for (let i = 2; i < w - 2; i += 3) { T.px(x + i, sy, o.cold ? IR[0] : FL[0]); T.px(x + i, sy + 1, o.cold ? IR[0] : FS[5]); T.px(x + i + 1, sy, IR[0]); T.px(x + i + 1, sy + 1, o.cold ? IR[0] : FL[0]); }
  T.rect(x + 2, y + 3, w - 4, 2, IR[1]); T.hline(x + 2, x + w - 3, y + 3, IR[3]); T.rect(x + w - 3, y + 2, 2, 4, IR[4]); }
// a little bell (side view): crown, shoulder, waist, flared lip, the clapper showing under the mouth
export function bell(T, cx, y, h = 9, R = E.bronze, b = 3) { const prof = (q) => (q < 0.12 ? 0.35 : q < 0.3 ? 0.5 : q < 0.7 ? 0.5 + (q - 0.3) * 0.25 : 0.6 + (q - 0.7) * 1.0);
  for (let j = 0; j < h; j++) { const hw = Math.max(1, Math.round(prof(j / h) * h * 0.6)); for (let x = Math.round(cx) - hw; x < Math.round(cx) + hw; x++) { const q = (x - (cx - hw)) / (2 * hw); T.px(x, y + j, at(R, b + (q > 0.68 ? 1 : q < 0.25 ? -1 : 0) + (j === h - 1 ? -1 : 0))); } }
  T.px(Math.round(cx) - 1, y - 1, at(R, b)); T.px(Math.round(cx), y - 1, at(R, b + 1)); T.px(Math.round(cx), y + h, at(R, b - 1)); }

// ---- plants -------------------------------------------------------------------------------------------------------------------------------------------------------
// a PALM. kind 'feather' (Phoenix/Howea: long arching pinnate fronds, the leaflets hanging in a comb under each rib, the old fronds pendant) or 'fan'
// (Livistona: fans of pleated blades on long stalks), a grey ringed trunk leaning `lean` px over its height, a knob of old leaf bases under the crown and
// (o.skirt) a skirt of dead fronds hanging against the trunk; the back fronds a step darker; dim steps the whole palm back
export function palm(T, x, yb, o = {}) { const h = o.h ?? 160, lean = o.lean ?? 8, tw = o.tw ?? 9, sd = o.seed ?? 3, kind = o.kind ?? 'feather', dim = o.dim ?? 0, n = o.n ?? 8, L = o.L ?? 64;
  const Lf = LF.map((c) => lit(c, -dim)), Lb = LF.map((c) => lit(c, -dim - 1)), Dw = DW.map((c) => lit(c, -dim)), Tk = [E.bark[0], E.bark[1], E.bark[2], E.bark[3], E.bark[4]].map((c) => lit(c, -dim)), top = [x + lean, yb - h];
  const tr = qbez([x, yb], [x + lean * 0.15, yb - h * 0.55], top, 30), rw = (t) => tw * (1.18 - t * 0.32);
  tube(T, tr, rw, Tk, { b: 2, hi: 1, edge: 0.45 });
  // leaf-scar rings, irregular: a dark ring over most of the width, the boss above it lit at the right edge
  let next = 3; for (const [px, py, , , s2] of walk(tr, 1)) { if (s2 < next) continue; next = s2 + 3 + Math.floor(hash(Math.round(s2), 1, sd) * 3); const r = rw(s2 / h) / 2, y = Math.round(py);
    for (let k = -Math.floor(r) + 1; k < r - 1; k++) T.px(Math.round(px + k), y, at(Tk, 1)); T.px(Math.round(px + r - 1), y - 1, at(Tk, 4)); }
  if (kind === 'feather') for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i / 6 - 0.5) * 2.2, bx = top[0] + Math.cos(a) * 2, by = top[1] + 5 + Math.abs(i - 3); tube(T, [[bx, by + 4], [bx + Math.cos(a) * 3, by], [bx + Math.cos(a) * 4, by - 2]], 2.6, Dw, { b: 2 }); }
  if (o.skirt) for (let i = 0; i < o.skirt; i++) { const s0 = (i / (o.skirt - 1) - 0.5), sx = top[0] + s0 * tw * 1.1, sy = top[1] + 6, ln = 20 + hash(i, 1, sd) * 18; tube(T, [[sx, sy], [sx + s0 * 8, sy + 4], [sx + s0 * 9 + (hash(i, 2, sd) - 0.5) * 3, sy + ln]], (t) => 3.2 - t * 1.4, Dw, { b: i % 2 ? 1 : 2 }); }
  const fronds = []; for (let i = 0; i < n; i++) { const q = (i + 0.5) / n * 1.24 - 0.12, a = Math.PI + q * Math.PI + (hash(i, 3, sd) - 0.5) * 0.22, pend = q < 0 || q > 1, ln = L * (pend ? 0.6 : 0.82 + 0.3 * hash(i, 4, sd)); fronds.push({ i, a, ln, back: hash(i, 5, sd) < 0.4 || pend }); }
  for (const pass of [true, false]) for (const { i, a, ln, back } of fronds) { if (back !== pass) continue; const R = back ? Lb : Lf, ca = Math.cos(a), sa = Math.sin(a), up = Math.max(0, -sa);
    const p0 = [top[0], top[1] + 2], p1 = [top[0] + ca * ln * 0.5, top[1] + sa * ln * 0.6 - ln * 0.2], p3 = [top[0] + ca * ln, top[1] + sa * ln * 0.35 + ln * (0.42 - up * 0.1)], P = qbez(p0, p1, p3, 28);
    if (kind === 'fan') { const st = P.slice(0, 15); tube(T, st, 2, back ? Dw.map((c) => lit(c, -1)) : Dw, { b: 1 }); const [fx, fy] = st[st.length - 1], [gx, gy] = st[st.length - 3], dir = Math.atan2(fy - gy, fx - gx), rf = o.fan ?? 15;
      // the fan: pleated segments radiating from the end of the stalk, alternately lit and dark, split into drooping tips at its rim
      for (let yy = Math.floor(fy - rf - 4); yy <= fy + rf + 6; yy++) for (let xx = Math.floor(fx - rf - 4); xx <= fx + rf + 4; xx++) { const dx = xx + 0.5 - fx, dy = yy + 0.5 - fy, r = Math.hypot(dx, dy); if (r < 1.5) continue; let th = Math.atan2(dy, dx) - dir; th = Math.atan2(Math.sin(th), Math.cos(th));
        if (Math.abs(th) > 1.35) continue; const lim = rf * (1 - 0.18 * Math.abs(th)), pl = th / 0.15, pi = Math.floor(pl), fr = pl - pi; if (r > lim + 3) continue;
        const droop = r > lim * 0.7 ? (r - lim * 0.7) : 0; if (droop > 0 && (fr < 0.3 || fr > 0.75)) continue; if (r > lim && fr < 0.42) continue;
        const k = 2 + (pi % 2 === 0 ? 1 : 0) - (r > lim * 0.85 ? 1 : 0) + (!back && pi % 2 === 0 && Math.sin(th + dir) < -0.2 && r < lim * 0.8 ? 1 : 0); T.px(xx, yy + Math.round(droop * 0.5), at(R, k)); } continue; }
    // a feather: leaflets both sides of the rib swept toward the tip, the under side longer and hanging (they droop), lit on the upper side of front fronds
    const S = walk(P, o.pitch ?? 3); S.forEach(([px, py, tx, ty], k) => { const u = k / S.length; if (u < 0.14) return; const ll = (o.leaf ?? 9) * Math.pow(Math.sin(Math.PI * Math.min(1, (u - 0.1) * 1.12)), 0.7) + 1.5;
      let nx = -ty, ny = tx; if (ny > 0) { nx = -nx; ny = -ny; }
      for (const [dx, dy, ln, c] of [[tx * 0.75 + nx * 0.6, ty * 0.75 + ny * 0.6 + 0.15, ll * 0.75, 2], [tx * 0.55 - nx * 0.7, ty * 0.55 - ny * 0.7 + 0.35, ll, 1]]) { const m = Math.hypot(dx, dy), ex = px + dx / m * ln, ey = py + dy / m * ln; line(T, px, py, ex, ey, (j, nn) => at(R, c === 2 && !back && j >= nn - 1 && up > 0.15 ? 3 : c)); } });
    tube(T, P, (t) => 2.4 - t * 1.4, R, { b: 2, hi: 1, edge: 0.5 }); } }
// a TREE FERN (Dicksonia): a thick dark trunk of matted roots flaring at its foot, a ring of old stipe bases under the crown, a SHUTTLECOCK of fronds that
// rise and then arch out and down (pinnae as short strokes both sides, longest mid-frond), a crozier or two unrolling at the centre (hairy brown coils)
export function treeFern(T, x, yb, o = {}) { const h = o.h ?? 110, tw = o.tw ?? 14, sd = o.seed ?? 5, n = o.n ?? 11, L = o.L ?? 56, dim = o.dim ?? 0, Fr = FN.map((c) => lit(c, -dim)), Fb = FN.map((c) => lit(c, -dim - 1)), Dw = DW.map((c) => lit(c, -dim)), Tk = [E.bark[1], E.bark[2], Z.dirt[1], Z.dirt[2], Z.ragB[2]].map((c) => lit(c, -dim)), lean = o.lean ?? 3;
  const top = [x + lean, yb - h], tr = qbez([x, yb], [x + lean * 0.2, yb - h * 0.5], top, 24), rw = (t) => tw * (1 + Math.max(0, 0.12 - t) * 4 - t * 0.15);
  tube(T, tr, rw, Tk, { b: 2, hi: 1, edge: 0.5 });
  // matted fibre: vertical strands in 2 px clusters, darker gaps
  for (const [px, py, , , s2] of walk(tr, 1)) { const r = rw(s2 / h) / 2; for (let k = -Math.floor(r) + 1; k < r - 1; k += 2) { const v = hash(Math.round(px + k) >> 1, Math.round(py) >> 2, sd); if (v < 0.28) { T.px(px + k, py, at(Tk, 0)); T.px(px + k + 1, py, at(Tk, 1)); } else if (v > 0.86 && k > 0) T.px(px + k, py, at(Tk, 3)); } }
  // the old stipe bases: a ring of short stubs under the crown pointing up and out
  for (let i = 0; i < 8; i++) { const s0 = (i / 7 - 0.5), bx = top[0] + s0 * tw, by = top[1] + 4 + Math.abs(s0) * 6; tube(T, [[bx, by + 3], [bx + s0 * 4, by - 1], [bx + s0 * 6, by - 3]], 2.4, Dw, { b: 1 + (s0 > 0 ? 1 : 0) }); }
  const fr = []; for (let i = 0; i < n; i++) { const q = (i + 0.5) / n, a = Math.PI * 1.06 + q * Math.PI * 0.88 + (hash(i, 1, sd) - 0.5) * 0.15; fr.push({ a, ln: L * (0.8 + 0.3 * hash(i, 2, sd)), back: i % 2 === 0 }); }
  for (const pass of [true, false]) for (const { a, ln, back } of fr) { if (back !== pass) continue; const R = back ? Fb : Fr, ca = Math.cos(a);
    const up = 1 - Math.abs(ca), p0 = [top[0], top[1] + 1], p1 = [top[0] + ca * ln * 0.2, top[1] - ln * (0.6 + up * 0.2)], p2 = [top[0] + ca * ln * 0.7, top[1] - ln * (0.62 + up * 0.25)], p3 = [top[0] + ca * ln * 0.95, top[1] - ln * (0.15 + up * 0.35) + Math.abs(ca) * ln * 0.15], P = bez(p0, p1, p2, p3, 30);
    walk(P, 2).forEach(([px, py, tx, ty], k, S) => { const u = k / S.length; if (u < 0.12) return; const ll = (o.pin ?? 7) * (u < 0.3 ? (u - 0.1) / 0.2 : 1 - (u - 0.3) / 0.75) + 1; for (const side of [1, -1]) { const nx = -ty * side, ny = tx * side, ex = px + nx * ll + tx * ll * 0.3, ey = py + ny * ll + ty * ll * 0.3 + ll * 0.25; line(T, px, py, ex, ey, (j, nn) => at(R, (j === nn || j === nn - 1) && ny < 0 && !back ? 3 : ny < 0 ? 2 : 1)); if (ll > 4) { const mx = (px + ex) / 2, my = (py + ey) / 2; T.px(mx + tx, my + ty, at(R, ny < 0 ? 2 : 1)); } } });
    tube(T, P, (t) => 2 - t, Dw, { b: 2 }); }
  for (const [dx, r] of o.croz ?? [[-3, 3], [4, 2]]) { const cx = top[0] + dx, cy = top[1] - 7 - r; tube(T, [[top[0] + dx * 0.3, top[1]], [cx + r * 0.6, cy + r + 2], [cx + r, cy]], 2, Dw, { b: 2 }); for (let k = 0; k < 18; k++) { const th = k / 18 * Math.PI * 3.2, rr = r * (1 - k / 22); T.px(cx + Math.cos(th) * rr, cy + Math.sin(th) * rr, at(Dw, k < 8 ? 3 : 2)); } } }
// a nettle clump: upright stems of uneven height, opposite pairs of toothed leaves hanging steeply in tiers (larger low down), every other pair turned to
// face us (a leaf seen flat), a drooping tassel of seed at the top axils; dark grey-green (flesh ramp held low)
export function nettles(T, x0, x1, yb, o = {}) { const sd = o.seed ?? 4, h = o.h ?? 26, dim = o.dim ?? 0, R = NT.map((c) => lit(c, -dim)), S = [];
  for (let x = x0 + 2; x < x1 - 2; x += 3 + Math.floor(hash(x, 1, sd) * 5)) S.push([x, Math.round(h * (0.45 + 0.55 * hash(x, 2, sd))), (hash(x, 3, sd) - 0.5) * 0.3]);
  S.sort((a, b) => a[1] - b[1]);
  for (const [x, hh, lean] of S) { const at2 = (j) => [x + Math.sin(lean) * j, yb - j]; for (let j = 0; j < hh; j++) { const [px, py] = at2(j); T.px(px, py, at(R, 0)); }
    for (let j = 4 + (x % 3), k = 0; j < hh - 1; j += 4 + ((x + k) % 2), k++) { const [px, py] = at2(j), sz = 2.2 + (1 - j / hh) * 2.4;
      if ((k + x) % 2) { for (const s of [-1, 1]) leaflet(T, px + s * 0.5, py, Math.PI / 2 - s * (0.75 + 0.2 * hash(j, s, sd)), sz, sz * 0.45, R, { b: 1 + (s > 0 ? 1 : 0) }); }
      else leaflet(T, px, py, Math.PI / 2 + lean, sz * 0.8, sz * 0.5, R, { b: 1 }); }
    const [tx, ty] = at2(hh); leaflet(T, tx, ty + 2, -Math.PI / 2 + lean, 3, 1.2, R, { b: 2 }); } }

// ---- the glasshouse elevations (ONE design each, used by bgobj and strips) ------------------------------------------------------------------------------------
// the behind of a glasshouse wall at night: the night, the dark shapes pressing on the glass from inside (palms), passed to glazing()
export const behindNight = (o = {}) => (T, x0, y0, x1, y1) => { night(T, x0, y0, x1, y1, { top: o.top ?? 2, bot: o.bot ?? 2.6, hard: true }); if (o.inner) o.inner(T, x0, y0, x1, y1); };
// a DWARF WALL of flue brick under the glass with a stone sill (the glass stands on it), h tall
export function dwarf(T, x0, x1, yb, h = 14, o = {}) { brick(T, x0, yb - h + 3, x1, yb, { yb, seed: o.seed ?? 2, damp: 5, b: o.b ?? 0, blue: [[yb - h + 3, yb - h + 7]] }); for (let x = x0 - 1; x < x1 + 1; x++) { T.px(x, yb - h, at(RK, 4)); T.px(x, yb - h + 1, at(RK, 3)); T.px(x, yb - h + 2, at(RK, 1)); } }
// a glazed WALL (the upright side of a house): cast-iron MULLIONS every o.p (5 px), light sash bars every o.sp between (3 px), a transom rail at o.rail
// (the top-lights over it), lapped panes on a dwarf wall, an eaves gutter on top
export function glassWall(T, x0, x1, yb, h, o = {}) { const dh = o.dwarf ?? 14, top = yb - h, p = o.p ?? 64, sp = o.sp ?? 16, xs = [], ms = [];
  for (let x = x0 + (o.ox ?? 0); x < x1; x += sp) (pmod(x - x0 - (o.ox ?? 0), p) === 0 ? ms : xs).push(x);
  const rail = o.rail === false ? [] : [Math.round(top + 4 + (yb - dh - top - 4) * (o.rail ?? 0.3))];
  const holes = glazing(T, x0, top + 4, x1, yb - dh, { xs, ys: rail, bw: 3, th: 4, lap: o.lap ?? 15, seed: o.seed ?? 3, smash: o.smash ?? 0.05, holes: o.holes, behind: o.behind ?? behindNight(o), crack: o.crack, algae: o.algae, lift: o.lift, fog: o.fog, max: o.max });
  for (const x of ms) { barV(T, x - 1, top + 4, x + 4, yb - dh, { hi: true, seed: x }); footRust(T, x - 1, x + 4, yb - dh, 6, x); }
  barH(T, x0 - 1, top, x1 + 1, top + 4, { seed: top + x0, hi: true }); for (let x = x0 - 1; x < x1 + 1; x++) T.px(x, top + 4, IR[1]);
  if (dh) dwarf(T, x0 - 1, x1 + 1, yb, dh, o);
  return holes; }
// the PALM HOUSE: a curvilinear house side-on. Aisles of upright glass under quarter-round roofs (their purlins crowding toward the crown: the curve read from
// the side), a tall central block with a gallery band, and a DOME (meridian ribs crowding to its edges, rings level) under a louvred lantern and a finial.
// Palms press on the glass inside (their crowns showing dark through it); a doorway frame (72 x 42) in the centre; briar bursting out of a smashed aisle.
export function palmHouse(T, cx, yb, o = {}) { const aw = o.aw ?? 120, ah = o.ah ?? 64, cw = o.cw ?? 120, ch = o.ch ?? 150, R = o.R ?? 70, sd = o.seed ?? 11, dh = 12;
  const x0 = cx - cw / 2 - aw, x1 = cx + cw / 2 + aw, cx0 = cx - cw / 2, cx1 = cx + cw / 2, rr = o.rr ?? 34;
  // inner: palms behind the glass (painted dark, the glass tints them)
  const inner = (T2) => { palm(T2, cx - 70, yb - dh, { h: 150, lean: -10, n: 10, L: 58, seed: sd + 1, skirt: 0 }); palm(T2, cx + 52, yb - dh, { h: 190, lean: 12, n: 12, L: 66, seed: sd + 2, kind: 'fan' }); palm(T2, x0 + 40, yb - dh, { h: 74, lean: 6, n: 8, L: 34, seed: sd + 3 }); treeFern(T2, x1 - 50, yb - dh, { h: 58, L: 34, n: 9, seed: sd + 4 }); };
  // the aisles: upright glass, then the quarter-round roof (outer end curved, inner end against the central block)
  const roofTop = yb - ah - rr, inAisle = (x, y) => { if (x < x0 || x >= x1 || y >= yb - dh) return false; if (x >= cx0 && x < cx1) return false; if (y >= yb - ah) return true; const dx = x < cx ? x - (x0 + rr) : (x1 - rr) - x - 1; if (dx >= 0) return y >= roofTop; const q = (-dx) / rr; return y >= yb - ah - Math.sqrt(Math.max(0, 1 - q * q)) * rr; };
  const inCentre = (x, y) => { if (x < cx0 || x >= cx1 || y >= yb - dh) return false; if (y >= yb - ch) return true; const dy = (yb - ch) - y, r = R * Math.sqrt(Math.max(0, 1 - (dy / (R * 1.05)) ** 2)); return dy < R * 1.05 && Math.abs(x + 0.5 - cx) < Math.min(r, cw / 2); };
  const domeTop = yb - ch - R * 1.05;
  // everything behind the glass at once
  const BX0 = x0, BX1 = x1; night(T, BX0, Math.floor(domeTop), BX1, yb - dh, { top: 1.6, bot: 2.8, hard: true });
  const tmp = new Cv(T.w, T.h, T.wrap); inner(tmp); darken(tmp, 1); for (let y = 0; y < T.h; y++) for (let x = BX0; x < BX1; x++) { const c = tmp.get(x, y); if ((c >>> 24) && (inAisle(x, y) || inCentre(x, y))) T.px(x, y, c); }
  for (let y = Math.floor(domeTop); y < yb; y++) for (let x = BX0; x < BX1; x++) if (!inAisle(x, y) && !inCentre(x, y)) T.px(x, y, 0);
  // tint + panes for the aisles (bars every 20 on the uprights, ribs up the roof; purlins crowding toward the crown)
  const holes = o.holes ?? [[x0 + 30, yb - 34, 9], [x1 - 40, yb - ah - 10, 7]];
  for (const side of [-1, 1]) { const a0 = side < 0 ? x0 : cx1, a1 = side < 0 ? cx0 : x1, xs = []; for (let x = a0; x < a1; x += 20) xs.push(x);
    const ys = [yb - ah]; for (let k = 1; k <= 4; k++) ys.push(Math.round(yb - ah - Math.sin((k / 5) * Math.PI / 2) * rr));
    glazing(T, a0, roofTop - 1, a1, yb - dh, { xs, ys, bw: 3, th: 2, lap: 13, seed: sd + side, inside: inAisle, holes: holes.filter((h) => h[0] >= a0 && h[0] < a1), runs: true }); }
  // the central block: uprights to the gallery, the gallery band, clerestory, then the dome
  { const xs = []; for (let x = cx0; x < cx1; x += 20) xs.push(x); const ys = [yb - ah - 4, yb - ch + 30]; glazing(T, cx0, yb - ch, cx1, yb - dh, { xs, ys, bw: 4, th: 3, lap: 15, seed: sd + 5, inside: inCentre, smash: 0.03 }); }
  // the dome: tint, then rings and meridian ribs
  { const ys = []; for (let k = 1; k < 6; k++) ys.push(Math.round(yb - ch - Math.sin((k / 6) * Math.PI / 2) * R * 1.05)); glazing(T, cx0, Math.floor(domeTop), cx1, yb - ch, { xs: [], ys, bw: 3, th: 2, lap: 11, seed: sd + 7, inside: inCentre, crack: 0.2, fog: (x, y) => (x > cx + 10 && y < yb - ch - 30 ? 1 : 0.3) });
    for (let m = -4; m <= 4; m++) { const s = Math.sin((m / 9) * Math.PI), P = []; for (let y = Math.floor(domeTop) + 2; y <= yb - ch; y++) { const dy = (yb - ch) - y, r = R * Math.sqrt(Math.max(0, 1 - (dy / (R * 1.05)) ** 2)); P.push([cx + s * Math.min(r, cw / 2) - 0.5, y]); } rib(T, P, Math.abs(m) > 2 ? 2 : 3); } }
  // structure over the glass: aisle eaves and roof ribs' outer curves, the gallery band, the dome's springing ring, columns at bays
  for (const side of [-1, 1]) { const ex = side < 0 ? x0 : x1, P = []; for (let k = 0; k <= 20; k++) { const q = k / 20, th = q * Math.PI / 2; P.push([ex - side * (rr - Math.cos(th) * rr) - (side > 0 ? 1 : 0), yb - ah - Math.sin(th) * rr]); } P.unshift([ex - (side > 0 ? 1 : 0), yb - dh]); P.push([side < 0 ? cx0 : cx1, roofTop]); rib(T, P, 4); }
  barH(T, cx0 - 4, yb - ch - 2, cx1 + 4, yb - ch + 4, { hi: true, seed: sd + 9 }); cresting(T, cx0 - 2, cx1 + 2, yb - ch - 3, { h: 6 });
  barH(T, cx0, yb - ah - 6, cx1, yb - ah, { seed: sd + 13 }); for (let x = cx0 + 3; x < cx1 - 3; x += 6) { T.px(x, yb - ah - 4, PI[1]); T.px(x + 1, yb - ah - 4, PI[1]); T.px(x, yb - ah - 3, PI[2]); }
  for (const x of [cx0, cx1 - 6]) column(T, x + 3, yb - dh, ch - dh + 2, { w: 6 });
  cresting(T, x0 + rr, cx0, roofTop - 1, { h: 5 }); cresting(T, cx1, x1 - rr, roofTop - 1, { h: 5 }); barH(T, x0 + rr - 2, roofTop - 1, cx0, roofTop + 1, {}); barH(T, cx1, roofTop - 1, x1 - rr + 2, roofTop + 1, {});
  // the lantern on the dome: a short glazed drum with louvres, an ogee cap, a finial
  { const lw = 22, ly = Math.round(domeTop) + 3, lh = 16; for (let y = ly - lh; y < ly; y++) for (let x = cx - lw / 2; x < cx + lw / 2; x++) { const i = x - (cx - lw / 2); T.px(x, y, i % 5 === 0 ? at(PI, 3) : pmod(y, 3) === 0 ? at(PI, 2) : at(GL, (y - (ly - lh)) % 3 === 1 ? 2 : 1)); } barV(T, cx + lw / 2 - 2, ly - lh, cx + lw / 2, ly, { flake: false });
    barH(T, cx - lw / 2 - 2, ly - lh - 3, cx + lw / 2 + 2, ly - lh, { hi: true }); for (let j = 0; j < 9; j++) { const q = j / 9, hw = (lw / 2 + 1) * (q < 0.5 ? 1 - q * 0.5 : 0.75 - (q - 0.5) * 1.4); T.hline(Math.round(cx - hw), Math.round(cx + hw) - 1, ly - lh - 4 - j, at(PI, j < 2 ? 3 : 2)); T.px(Math.round(cx + hw) - 1, ly - lh - 4 - j, at(PI, 4)); }
    finial(T, cx, ly - lh - 13, 12, { bell: o.bell }); }
  // the doorway frame (72 x 42 clear): cast-iron jambs and a fanlight arch, the opening dark (no leaf)
  if (o.door !== false) ironDoor(T, cx, yb, {});
  // the dwarf wall all along
  dwarf(T, x0 - 1, x1 + 1, yb, dh, { seed: sd }); if (o.door !== false) T.rect(cx - 21, yb - dh, 42, dh, Dp[1]);
  // briar out of the smashed aisle panes
  for (const [hx, hy] of holes) { const dir = hx < cx ? -1 : 1; cane(T, bez([hx, hy], [hx + dir * 10, hy - 22], [hx + dir * 30, hy - 30], [hx + dir * 44, hy - 8]), { w0: 4, w1: 1.4, seed: hx, leaves: 3, hips: 1 }); cane(T, bez([hx, hy + 2], [hx + dir * 6, hy + 10], [hx + dir * 18, hy + 6], [hx + dir * 26, hy + 18]), { w0: 3, w1: 1.2, seed: hx + 3, leaves: 2 }); }
  return { domeTop, roofTop }; }
// a cast-iron door frame round a 72 x 42 opening: jambs with a bead, a semicircular fanlight of radiating bars over a transom at 72, the opening dark
export function ironDoor(T, cx, yb, o = {}) { const w = o.w ?? 42, h = o.h ?? 72, fr = w / 2, x0 = Math.round(cx - w / 2);
  T.rect(x0, yb - h, w, h, Dp[0]); for (let y = yb - h; y < yb; y++) for (let x = x0; x < x0 + w; x++) if (y > yb - 16 + ((x * 7) % 5)) T.px(x, y, Dp[1]);
  for (let y = yb - h - fr; y < yb - h; y++) for (let x = x0; x < x0 + w; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - (yb - h)); if (d < fr - 2) T.px(x, y, at(GL, 2 + (x > cx + 4 && y < yb - h - 8 ? 1 : 0))); }
  for (let k = 1; k < 6; k++) { const a = Math.PI + (k / 6) * Math.PI; line(T, cx + Math.cos(a) * 4, yb - h + Math.sin(a) * 4, cx + Math.cos(a) * (fr - 2), yb - h + Math.sin(a) * (fr - 2), at(PI, 3)); }
  const P = []; for (let k = 0; k <= 24; k++) { const a = Math.PI + (k / 24) * Math.PI; P.push([cx + Math.cos(a) * (fr + 1), yb - h + Math.sin(a) * (fr + 1)]); } rib(T, P, 4);
  barH(T, x0 - 2, yb - h - 1, x0 + w + 2, yb - h + 2, { flake: false }); barV(T, x0 - 4, yb - h, x0, yb, { hi: true }); barV(T, x0 + w, yb - h, x0 + w + 4, yb, { hi: true }); }

// ---- more constructions -------------------------------------------------------------------------------------------------------------------------------------------
// a small FERN clump (hart's-tongue and shield ferns of a fernery pocket): arching fronds from one crown, pinnae as short strokes, the far ones darker
export function fern(T, x, yb, o = {}) { const n = o.n ?? 6, L = o.L ?? 16, sd = o.seed ?? 3, dim = o.dim ?? 0, R = FN.map((c) => lit(c, -dim)), Rb = FN.map((c) => lit(c, -dim - 1)), dir = o.dir ?? 0;
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < n; i++) { if (i % 2 !== pass) continue; const q = (i + 0.5) / n, a = Math.PI * (1.12 + q * 0.76) + dir + (hash(i, 1, sd) - 0.5) * 0.2, ln = L * (0.7 + 0.4 * hash(i, 2, sd)), ca = Math.cos(a), sa = Math.sin(a), RR = pass ? R : Rb;
    const P = qbez([x, yb], [x + ca * ln * 0.45, yb + sa * ln * 0.8], [x + ca * ln, yb + sa * ln * 0.3 + ln * 0.35 * Math.abs(ca)], 14);
    if (o.tongue) { tube(T, P, (t) => 3.2 * Math.sin(Math.PI * Math.min(1, t * 1.1 + 0.1)) + 0.6, RR, { b: 2, edge: 0.4 }); continue; }
    walk(P, 2).forEach(([px, py, tx, ty], k, S) => { if (k < 1) return; const u = k / S.length, ll = 3.2 * Math.sin(Math.PI * Math.min(1, u * 0.9 + 0.1)) + 0.5; for (const s of [1, -1]) { const nx = -ty * s, ny = tx * s; line(T, px, py, px + nx * ll + tx * ll * 0.4, py + ny * ll + ty * ll * 0.4 + ll * 0.25, at(RR, ny < 0 ? 3 : 2)); } });
    tube(T, P, 1, RR, { b: 1 }); } }
// SMOKE from a flue: one wind for the wing (from the right: every plume drifts LEFT), rising, widening and breaking into overlapping puffs, a cool
// grey (lit on the upper right of each puff, dark under it), dithered only in its thin far tail
export const SM = [E.deep[1], E.deep[3], E.stone[3], Z.fleshB[1], Z.fleshB[2]];
export function smoke(T, x, y, len, o = {}) { const sd = o.seed ?? 2, b = o.b ?? 1.5, n = Math.max(5, Math.round(len / 7)), out = new Map();
  for (let i = 0; i < n; i++) { const q = i / (n - 1), cx = x - q * len + (hash(i, 1, sd) - 0.5) * 5 * q, cy = y - 6 - Math.sqrt(q) * len * 0.45 + (hash(i, 3, sd) - 0.5) * 6 * q, r = (o.r0 ?? 4) + Math.sqrt(q) * ((o.r1 ?? 14) - (o.r0 ?? 4)) * (0.8 + 0.4 * hash(i, 2, sd)), tail = q > 0.7;
    for (let yy = Math.floor(cy - r); yy <= cy + r; yy++) for (let xx = Math.floor(cx - r * 1.25); xx <= cx + r * 1.25; xx++) { const d = Math.hypot((xx + 0.5 - cx) / 1.25, yy + 0.5 - cy); if (d > r) continue; if (tail && bayer(xx, yy) > 1.25 - q) continue;
      const up = ((cy - yy) * 0.8 + (xx - cx) * 0.5) / r, k = b + (up > 0.45 && d > r * 0.45 ? 1 : 0) - (up < -0.5 ? 1 : 0) - (q > 0.85 ? 1 : 0); out.set(yy * 4096 + xx + 2048, at(SM, k)); } }
  for (const [key, c] of out) T.px((key % 4096) - 2048, Math.floor(key / 4096), c); }
// the STOVE-HOUSE CHIMNEY dressed as a CAMPANILE (the Victorian way to hide a boiler stack beside a palm house): a blue-brick plinth with a stone weathering,
// a shaft of dark flue brick banded in blue brick every 36 px between lit corner pilasters, a long sunk panel up each face under a blind round head, a stone
// string course, the BELVEDERE stage with two round-arched openings (louvred, dark), a corbelled stone cornice, a shallow pyramid cap of iron, the flue's
// cast-iron cowl rising from its apex; returns the cowl's mouth
export const DR = [E.bark[1], Z.gambeson[0], Z.gambeson[1], Z.gambeson[2]];
export function chimney(T, cx, yb, w, h, o = {}) { const x0 = Math.round(cx - w / 2), x1 = x0 + w, top = yb - h, sd = o.seed ?? 5, bel = 34, sh0 = yb - 18, sh1 = top + bel + 16;
  // plinth and weathering
  brick(T, x0 - 4, yb - 18, x1 + 4, yb, { yb, seed: sd + 1, blue: [[yb - 18, yb]], damp: 6 }); for (let x = x0 - 5; x < x1 + 5; x++) { T.px(x, yb - 19, DR[3]); T.px(x, yb - 18, DR[2]); T.px(x, yb - 17, DR[1]); }
  // the shaft: banded brick, pilasters, a sunk panel with a blind round head
  const blue = []; for (let y = sh0 - 30; y > sh1 + 8; y -= 36) blue.push([y - 4, y]);
  brick(T, x0, sh1, x1, sh0 - 1, { yb, seed: sd, soot: sh1 + 40, blue });
  const pw = 4, px0 = x0 + pw, px1 = x1 - pw, ph = sh1 + 14; shade(T, px0, ph, px1, sh0 - 4, 1);
  for (let y = ph - 6; y < ph; y++) for (let x = px0; x < px1; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - ph); if (d < (px1 - px0) / 2) T.px(x, y, lit(T.get(x, y), -1)); }
  for (let y = ph - 6; y < sh0 - 4; y++) { T.px(px0, y, E.bark[0]); } for (let x = px0; x < px1; x++) T.px(x, sh0 - 4, DR[2]);
  T.map(x1 - 2, sh1, x1, sh0 - 1, (c) => lit(c, 1)); T.map(x0, sh1, x0 + 1, sh0 - 1, (c) => lit(c, -1));
  // the string course, the belvedere with its two arched openings, the cornice
  const sy = sh1; for (let x = x0 - 2; x < x1 + 2; x++) { T.px(x, sy - 3, DR[3]); T.px(x, sy - 2, DR[2]); T.px(x, sy - 1, DR[1]); }
  brick(T, x0, sy - 3 - bel, x1, sy - 3, { yb, seed: sd + 2, soot: sy, blue: [[sy - 3 - bel, sy - bel + 1]] });
  const ow = Math.round((w - 12) / 2), oh = bel - 10; for (const ox of [x0 + 4, x1 - 4 - ow]) { const oc = ox + ow / 2, oy = sy - 6; for (let y = oy - oh; y < oy; y++) for (let x = ox; x < ox + ow; x++) { const d = Math.hypot(x + 0.5 - oc, Math.max(0, oy - oh + ow / 2 - y)); if (d < ow / 2) T.px(x, y, pmod(y - oy, 4) === 0 ? IR[2] : Dp[0]); }
    for (let k = 0; k <= 8; k++) { const a = Math.PI + (k / 8) * Math.PI; T.px(oc + Math.cos(a) * (ow / 2 + 1), oy - oh + ow / 2 + Math.sin(a) * (ow / 2 + 1), DR[k > 4 ? 3 : 2]); } for (let x = ox - 1; x <= ox + ow; x++) T.px(x, oy, DR[3]); }
  const cy = sy - 3 - bel; for (let x = x0 - 4; x < x1 + 4; x++) { T.px(x, cy - 4, DR[3]); T.px(x, cy - 3, DR[2]); T.px(x, cy - 2, DR[2]); T.px(x, cy - 1, DR[1]); }
  for (let x = x0 - 1; x < x1 + 1; x += 4) { T.rect(x, cy, 2, 3, DR[2]); T.px(x + 1, cy, DR[3]); }
  // the pyramid cap and the flue
  T.poly([[x0 - 3, cy - 4], [cx, cy - 4 - w * 0.42], [x1 + 3, cy - 4]], (x, y) => at(IR, 2 + (x > cx ? 1 : 0) - (y > cy - 7 ? 1 : 0)));
  const fx = Math.round(cx) - 3, fy = Math.round(cy - 4 - w * 0.42) + 2; for (let y = fy - 14; y < fy; y++) for (let x = fx; x < fx + 7; x++) T.px(x, y, at(IR, 2 + (x === fx + 6 ? 1 : x === fx ? -1 : 0)));
  T.rect(fx - 2, fy - 17, 11, 3, IR[2]); T.hline(fx - 2, fx + 8, fy - 17, IR[3]); T.rect(fx - 1, fy - 22, 9, 5, IR[1]); T.hline(fx - 1, fx + 7, fy - 22, IR[3]);
  return [cx - 1, fy - 22]; }
// PULHAMITE: artificial rock of cement over rubble, modelled as FALSE STRATA: pillowy boulders stretched along their beds (a jittered cell field, each cell
// lit on its upper-right rim and dark under its lower-left, dark crevices between), long wavy bedding fissures, moss on the ledges; inside a mask
export function rockwork(T, inside, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 6, cw = o.cw ?? 26, ch = o.ch ?? 11, P = [], sy = o.sy ?? 2.3, L = [0.6, -0.8], hc = o.wrap ? (c) => pmod(c, Math.round(PW / cw)) : (c) => c, TW = 2 * Math.PI / PW;
  for (let r = Math.floor(y0 / ch) - 1; r <= Math.ceil(y1 / ch) + 1; r++) for (let c = Math.floor(x0 / cw) - 1; c <= Math.ceil(x1 / cw) + 1; c++) P.push([(c + 0.5 + (pmod(r, 2)) * 0.5 + (hash(hc(c), r, sd) - 0.5) * 0.7) * cw, (r + 0.5 + (hash(hc(c), r, sd + 1) - 0.5) * 0.5) * ch, hash(hc(c), r, sd + 2)]);
  const bedY = o.wrap ? (x, k) => k * (o.bed ?? 34) + 6 * Math.sin(x * TW * 22 + k * 1.7) + 3 * Math.sin(x * TW * 70 + k) : (x, k) => k * (o.bed ?? 34) + 6 * Math.sin(x / 23 + k * 1.7) + 3 * Math.sin(x / 7.3 + k);
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!inside(x, y)) continue; let d1 = 1e9, d2 = 1e9, s1 = null;
    for (const p of P) { if (Math.abs(p[0] - x) > cw * 1.6 || Math.abs(p[1] - y) > ch * 1.8) continue; const d = Math.hypot(x + 0.5 - p[0], (y + 0.5 - p[1]) * sy); if (d < d1) { d2 = d1; d1 = d; s1 = p; } else if (d < d2) d2 = d; }
    const e = d2 - d1, dx = x + 0.5 - s1[0], dy = (y + 0.5 - s1[1]) * sy, m = Math.hypot(dx, dy) || 1, sh = (dx * L[0] + dy * L[1]) / m;
    let k = 2 + (s1[2] > 0.75 ? -1 : 0); if (e < 6) k += sh > 0.35 ? 1 : sh < -0.3 ? -1 : 0; if (e < 3 && sh > 0.65) k += 1; if (e < 1.6) k = sh > 0.2 ? 1 : 0;
    const bk = Math.floor((y + 3 * Math.sin(o.wrap ? x * TW * 46 : x / 11)) / (o.bed ?? 34)), bd = y - bedY(x, bk + 1); if (bd > -1.2 && bd <= 0) k = 0; else if (bd > -2.4 && bd <= -1.2) k = Math.min(k, 1);
    if (!inside(x, y - 1) && inside(x, y + 1)) k = 3;
    T.px(x, y, at(RK, k)); }
  // moss on the ledges: where rock lies under a crevice or the air, on the lit tops
  for (let y = y0 + 1; y < y1; y++) for (let x = x0; x < x1; x += 2) { const c = T.get(x, y), up = T.get(x, y - 1); if (!inside(x, y) || c !== RK[3] && c !== RK[2]) continue; if ((up === RK[0] || !inside(x, y - 1)) && hash(x >> 2, y >> 1, sd + 9) > 0.55) { const mh = 1 + Math.floor(hash(x, y, sd + 10) * 2); for (let q = 0; q < 2; q++) for (let j = 0; j < mh; j++) if (inside(x + q, y + j)) T.px(x + q, y + j, AL[j === 0 ? 2 : 1]); } } }
// level water in a basin: a sheen row under the rim, dark below, a broken reflection of a lit edge
export function pool(T, x0, x1, y, h = 4, o = {}) { for (let x = x0; x < x1; x++) { T.px(x, y, hash(x >> 2, 1, o.seed ?? 1) > 0.5 ? E.water[3] : E.water[2]); for (let j = 1; j < h; j++) T.px(x, y + j, E.water[j < 2 ? 1 : 0]); } }
// a falling thread of water: a 1 px line in the water ramp, a pale head at its foot (a drip)
export function drip(T, x, y0, y1) { for (let y = y0; y < y1; y++) T.px(x, y, ((y - y0) >> 1) % 3 === 0 ? E.water[2] : E.water[3]); T.px(x, y1, E.ice[2]); }
// louvres: angled iron slats between two stiles (a ventilator), each slat a lit top edge over a dark gap
export function louvre(T, x0, y0, x1, y1, o = {}) { const p = o.p ?? 4; for (let y = y0; y < y1; y++) { const j = pmod(y - y0, p); for (let x = x0; x < x1; x++) T.px(x, y, j === 0 ? at(PI, 4) : j === 1 ? at(PI, 3) : j === p - 1 ? Dp[0] : Dp[1]); } barV(T, x0 - 2, y0, x0, y1, { flake: false }); barV(T, x1, y0, x1 + 2, y1, { flake: false, hi: true }); }
// the SPAN HOUSE END-ON (a gable of glass): a dwarf wall, upright glass to the eaves, the triangular gable glazed with the bars running up into it, a cast-iron
// barge rib with a fretted edge along each slope, a ridge finial; the door frame central; o.inner(T) paints what presses on the glass inside
export function gableHouse(T, cx, yb, w, eave, rise, o = {}) { const x0 = Math.round(cx - w / 2), x1 = x0 + w, ey = yb - eave, ry = ey - rise, sd = o.seed ?? 21, dh = o.dwarf ?? 14;
  const inside = (x, y) => x >= x0 && x < x1 && y < yb - dh && (y >= ey || (y >= ry && Math.abs(x + 0.5 - cx) <= (y - ry) / rise * (w / 2)));
  night(T, x0, ry, x1, yb - dh, { top: 1.6, bot: 2.8, hard: true }); for (let y = ry; y < yb; y++) for (let x = x0; x < x1; x++) if (!inside(x, y) && y < yb - dh) T.px(x, y, 0);
  if (o.inner) { const tmp = new Cv(T.w, T.h, T.wrap); o.inner(tmp); darken(tmp, 1); for (let y = ry; y < yb - dh; y++) for (let x = x0; x < x1; x++) { const c = tmp.get(x, y); if ((c >>> 24) && inside(x, y)) T.px(x, y, c); } }
  const xs = []; for (let x = x0; x < x1; x += o.p ?? 18) xs.push(x);
  const holes = glazing(T, x0, ry, x1, yb - dh, { xs, ys: [ey - 2], bw: 3, th: 4, lap: 14, seed: sd, inside, holes: o.holes, smash: o.smash ?? 0.06, crack: 0.15 });
  // barge ribs along the slopes, with a fret of small rings under them, the finial
  for (const s of [-1, 1]) { const P = [[cx, ry - 1], [cx + s * (w / 2 + 2), ey + 1]]; rib(T, P, 4); for (let k = 1; k < 10; k++) { const q = k / 10, fx = cx + s * (w / 2) * q, fy = ry + rise * q + 4; T.px(fx, fy, PI[2]); T.px(fx + 1, fy, PI[3]); T.px(fx, fy + 1, PI[3]); } }
  finial(T, cx, ry - 2, 14, { bell: o.bell }); barV(T, x0 - 2, ey, x0 + 2, yb - dh, {}); barV(T, x1 - 2, ey, x1 + 2, yb - dh, { hi: true });
  if (o.door !== false) ironDoor(T, cx, yb, {});
  dwarf(T, x0 - 2, x1 + 2, yb, dh, { seed: sd }); if (o.door !== false) T.rect(Math.round(cx) - 21, yb - dh, 42, dh, Dp[1]);
  return { holes, ry, ey, x0, x1, inside }; }
// a slatted ROLLER BLIND of laths (shading on a roof): horizontal laths of grey deal pulled down over glass from y0 to y1, its roller at the foot
export function blind(T, x0, x1, y0, y1, o = {}) { for (let y = y0; y < y1; y++) { const j = pmod(y - y0, 3); for (let x = x0; x < x1; x++) T.px(x, y, j === 2 ? E.bark[1] : at(DW, j === 0 ? 3 : 2) ); }
  for (let x = x0; x < x1; x += 2) if (hash(x >> 1, y0, o.seed ?? 1) > 0.8) for (let y = y0 + 3 * Math.floor(hash(x, 2, o.seed ?? 1) * ((y1 - y0) / 3)); y < Math.min(y1, y0 + 3 * Math.floor(hash(x, 2, o.seed ?? 1) * ((y1 - y0) / 3)) + 4); y++) T.px(x, y, E.bark[0]);
  T.rect(x0 - 1, y1, x1 - x0 + 2, 4, DW[1]); T.hline(x0 - 1, x1, y1, DW[3]); T.hline(x0 - 1, x1, y1 + 3, E.bark[0]); }
// the WATER TOWER: a SECTIONAL tank of flanged cast-iron plates (16 px panels, their flanges standing proud: lit top and right, bolts in pairs, rust bled down
// the seams) under a low cover with a cresting, on four cast-iron legs (two seen) battered out to stone pads, braced by struts and crossed tie-rods with
// turnbuckles, a caged ladder up the right leg, the rising main and the overflow down the left; returns the tank box
export function waterTower(T, cx, yb, o = {}) { const tw = o.tw ?? 112, th = o.th ?? 56, lh = o.lh ?? 150, bw = o.bw ?? tw + 24, tx0 = Math.round(cx - tw / 2), ty = yb - lh - th, sd = o.seed ?? 4, dim = o.dim ?? 0, n = Math.max(1, Math.round(lh / 50));
  const legX = (s, y) => cx + s * (tw / 2 - 8 + ((bw - tw) / 2 + 8) * ((y - (yb - lh)) / lh)), bands = []; for (let k = 1; k < n + 1; k++) bands.push(Math.round(yb - lh + (lh * k) / (n + 1)));
  // the struts and tie-rods (behind the legs)
  const ys = [yb - lh + 2, ...bands]; for (let k = 0; k + 1 < ys.length + 1; k++) { const ya = ys[k], yb2 = ys[k + 1] ?? yb - 8; if (yb2 === undefined) break; line(T, legX(-1, ya), ya, legX(1, yb2), yb2, IR[2]); line(T, legX(1, ya), ya, legX(-1, yb2), yb2, IR[1]); const mx = cx, my = (ya + yb2) / 2; T.rect(mx - 1, my - 2, 3, 4, IR[3]); T.px(mx + 1, my - 2, IR[4]); }
  // the RISING MAIN: a flanged cast-iron pipe from the valve pit at the foot straight up inside the frame into the tank's floor (behind the front bands)
  { const rx = Math.round(cx + tw * 0.2), y0 = ty + th, y1 = yb - 6; for (let y = y0; y < y1; y++) for (let i = 0; i < 5; i++) T.px(rx + i, y, at(IR, i === 0 ? 1 : i === 4 ? 4 : i === 3 ? 3 : 2));
    for (let y = y0 + 1; y < y1 - 8; y += 30) { T.rect(rx - 2, y, 9, 2, IR[2]); T.hline(rx - 2, rx + 6, y, IR[4]); T.px(rx - 1, y + 1, IR[0]); T.px(rx + 5, y + 1, IR[0]); }
    T.rect(rx - 3, y0, 11, 2, IR[3]); T.hline(rx - 3, rx + 7, y0 + 2, IR[1]);
    const vy = yb - 26; T.rect(rx - 2, vy, 9, 7, IR[2]); T.hline(rx - 2, rx + 6, vy, IR[3]); T.vline(rx + 6, vy, vy + 6, IR[3]); T.vline(rx + 2, vy - 5, vy - 1, IR[3]); T.hline(rx - 1, rx + 5, vy - 6, IR[4]);
    T.rect(rx - 6, yb - 6, 17, 6, at(RK, 2)); T.hline(rx - 6, rx + 10, yb - 6, at(RK, 4)); T.vline(rx + 10, yb - 5, yb - 1, at(RK, 3)); T.rect(rx - 4, yb - 5, 13, 2, IR[1]); T.hline(rx - 4, rx + 8, yb - 5, IR[3]); }
  for (const y of bands) barH(T, Math.round(legX(-1, y)), y, Math.round(legX(1, y)), y + 4, { dens: 0.04, seed: y });
  // the legs: cast-iron columns battered out, each on a stone pad
  for (const s of [-1, 1]) { const P = [[legX(s, yb - lh), yb - lh], [legX(s, yb - 4), yb - 4]]; tube(T, P, 7, PI, { b: 3, hi: 1 }); flake(T, Math.round(Math.min(legX(s, yb - lh), legX(s, yb))) - 3, yb - lh, Math.round(Math.max(legX(s, yb - lh), legX(s, yb))) + 4, yb - 6, { seed: sd + s, dens: 0.02, mask: (x, y) => Math.abs(x + 0.5 - legX(s, y)) < 3 });
    const px = Math.round(legX(s, yb)); T.rect(px - 7, yb - 5, 14, 5, at(RK, 2)); T.hline(px - 7, px + 6, yb - 5, at(RK, 4)); T.vline(px + 6, yb - 4, yb - 1, at(RK, 3)); footRust(T, px - 3, px + 4, yb - 5, 5, sd + s); }
  // the ladder up the right leg (rails 7 apart, rungs every 5), its hoops at the top
  { const lx = Math.round(legX(1, yb - lh)) + 6; for (let y = ty + th - 6; y < yb - 2; y++) { T.px(lx, y, IR[2]); T.px(lx + 7, y, IR[3]); if (pmod(y - yb, 5) === 0) T.hline(lx + 1, lx + 6, y, IR[3]); } for (let y = ty + th + 4; y < ty + th + 40; y += 8) { T.px(lx - 1, y, IR[2]); T.hline(lx - 1, lx + 9, y - 1, IR[2]); T.px(lx + 9, y, IR[3]); } }
  // the rising main and the overflow down the left
  { const px = Math.round(legX(-1, yb - lh)) - 9; for (let y = ty + 10; y < yb - 1; y++) { T.px(px, y, IR[1]); T.px(px + 1, y, IR[2]); T.px(px + 2, y, IR[3]); } for (let x = px; x < tx0 + 2; x++) { T.px(x, ty + 9, IR[3]); T.px(x, ty + 10, IR[2]); T.px(x, ty + 11, IR[1]); } T.rect(px - 1, ty + 8, 5, 5, IR[2]); T.rect(px - 1, yb - 12, 5, 3, IR[3]); }
  // the tank: panels with proud flanges, bolts, rust bleeding from the seams
  for (let y = ty; y < ty + th; y++) for (let x = tx0; x < tx0 + tw; x++) { const u = pmod(x - tx0, 16), v = pmod(y - ty, 14); let c = at(IR, 2 + (u > 12 ? 0 : 0) - (v > 11 ? 1 : 0));
    if (u === 0) c = IR[1]; else if (u === 1) c = IR[3]; if (v === 0) c = IR[3 + (x > cx ? 0 : 0)]; else if (v === 1) c = IR[1]; if ((u === 1 || v === 0) && hash(x >> 2, y >> 2, sd) > 0.7) c = RU[1]; T.px(x, y, c); }
  for (let y = ty + 4; y < ty + th; y += 7) for (let x = tx0; x <= tx0 + tw; x += 16) { T.px(x + 1, y, IR[4]); T.px(x - 1, y, IR[0]); }
  for (let x = tx0 + 2; x < tx0 + tw - 2; x += 16) for (let k = 0; k < 2; k++) { const rx = x + 2 + Math.floor(hash(x, k, sd) * 10), L = 6 + Math.floor(hash(x, k + 3, sd) * 18); if (hash(x, k + 5, sd) < 0.45) continue; for (let j = 0; j < L; j++) T.px(rx, ty + 2 + (k * 14) + j, j < 2 ? RU[1] : RU[0]); }
  T.map(tx0 + tw - 3, ty, tx0 + tw, ty + th, (c) => lit(c, 1)); T.map(tx0, ty, tx0 + 2, ty + th, (c) => lit(c, -1));
  // the cover: a low pitched lid with a moulded rim, a cresting and a vent
  barH(T, tx0 - 3, ty - 4, tx0 + tw + 3, ty, { hi: true, seed: sd + 2 }); T.poly([[tx0 - 1, ty - 4], [cx, ty - 18], [tx0 + tw + 1, ty - 4]], (x, y) => at(IR, 2 + (x > cx ? 1 : 0) - (y > ty - 6 ? 1 : 0) + (pmod(x - tx0, 12) === 0 ? -1 : 0)));
  rib(T, [[tx0 - 2, ty - 4], [cx, ty - 19], [tx0 + tw + 2, ty - 4]], 2); cresting(T, cx - 30, cx + 30, ty - 19, { h: 5, p: 10 }); T.rect(cx - 3, ty - 26, 7, 7, IR[2]); T.rect(cx - 5, ty - 28, 11, 2, IR[3]);
  if (dim) darken(T, dim);
  return { tx0, ty, tw, th }; }
// the BELL-HOUSE: a square glazed ventilating tower standing where the ranges meet: a glazed lower stage with a door frame, an upper glazed stage, a louvred
// ventilator, and on top an OPEN BELL-COTE where the little frost bell hangs from its headstock (rung to call the stokers when the frost came: the castle's
// bell device), under an ogee iron cap with a finial and a weather-vane (its arrow into the wind, from the right)
export function bellHouse(T, cx, yb, o = {}) { const w = o.w ?? 96, x0 = Math.round(cx - w / 2), x1 = x0 + w, s1 = o.s1 ?? 100, s2 = o.s2 ?? 64, lw = Math.round(w * 0.72), lh = 40, bh = 44, sd = o.seed ?? 8;
  const y1 = yb - s1, y2 = y1 - s2, y3 = y2 - lh, y4 = y3 - bh;
  // the two glazed stages
  const xs = []; for (let x = x0; x < x1; x += 16) xs.push(x);
  glazing(T, x0, y1 + 4, x1, yb - 14, { xs, ys: [y1 + 34], bw: 3, th: 3, lap: 14, seed: sd, behind: behindNight({}), smash: 0.06 });
  { const ins = (x, y) => true; glazing(T, x0 + 4, y2 + 4, x1 - 4, y1 - 4, { xs: xs.map((x) => x + 4).filter((x) => x < x1 - 4), ys: [], bw: 3, lap: 14, seed: sd + 1, behind: behindNight({}), crack: 0.2, smash: 0.05 });
    }
  barV(T, x0 - 3, y2, x0 + 4, yb - 14, { hi: false, seed: sd + 3 }); barV(T, x1 - 4, y2, x1 + 3, yb - 14, { hi: true, seed: sd + 4 });
  barH(T, x0 - 5, y1 - 4, x1 + 5, y1 + 4, { hi: true, seed: sd + 5 }); cresting(T, x0 - 4, x1 + 4, y1 - 5, { h: 5 });
  barH(T, x0 - 5, y2 - 2, x1 + 5, y2 + 4, { hi: true, seed: sd + 6 });
  // the louvred ventilator
  const lx0 = Math.round(cx - lw / 2), lx1 = lx0 + lw; louvre(T, lx0 + 2, y3 + 4, lx1 - 2, y2 - 2, { p: 4 }); barH(T, lx0 - 3, y3, lx1 + 3, y3 + 4, { hi: true, seed: sd + 7 });
  // the bell-cote: two corner posts (the back pair behind them), a headstock beam, the bell hung from it, an arched head between the posts
  for (const px of [lx0 + 1, lx1 - 5]) barV(T, px, y4 + 4, px + 4, y3, { hi: px > cx, flake: false });
  barH(T, lx0 + 1, y4 + 12, lx1 - 1, y4 + 15, { flake: false }); const P = []; for (let k = 0; k <= 16; k++) { const a = Math.PI + (k / 16) * Math.PI; P.push([cx + Math.cos(a) * (lw / 2 - 3), y4 + 12 + Math.sin(a) * 8]); } rib(T, P, 2);
  T.rect(cx - 1, y4 + 15, 3, 3, IR[2]); bell(T, cx, y4 + 18, 13, E.bronze, 3); T.vline(cx, y4 + 32, y3 - 1, ZOMBIE_ROPE); T.px(cx, y4 + 31, E.bronze[2]);
  barH(T, lx0 - 3, y4, lx1 + 3, y4 + 4, { hi: true, seed: sd + 9 });
  // the ogee cap, finial and vane
  for (let j = 0; j < 22; j++) { const q = j / 22, hw = (lw / 2 + 2) * (q < 0.45 ? 1 - q * q * 1.1 : Math.max(0.08, 0.78 - (q - 0.45) * 1.35)); T.hline(Math.round(cx - hw), Math.round(cx + hw) - 1, y4 - 1 - j, at(PI, 2 + (j < 2 ? 1 : 0))); T.px(Math.round(cx + hw) - 1, y4 - 1 - j, at(PI, 4)); if (hw > 3) T.px(Math.round(cx + hw) - 2, y4 - 1 - j, at(PI, 3)); }
  const ft = y4 - 23; finial(T, cx, ft, 10, {}); T.vline(cx, ft - 22, ft - 9, IR[3]); T.hline(cx - 9, cx + 8, ft - 18, IR[3]); T.px(cx + 9, ft - 18, IR[4]); T.px(cx + 8, ft - 19, IR[3]); T.px(cx + 8, ft - 17, IR[3]); T.rect(cx - 10, ft - 21, 3, 6, IR[2]); T.px(cx - 9, ft - 21, IR[3]);
  // the door frame and the dwarf wall
  ironDoor(T, cx, yb, {}); dwarf(T, x0 - 3, x1 + 3, yb, 14, { seed: sd }); T.rect(cx - 21, yb - 14, 42, 14, Dp[1]);
  return { y1, y2, y3, y4 }; }
const ZOMBIE_ROPE = Z.ragB[2];
// a row of COLD FRAMES seen from the front on a brick kerb: each light (o.lw px) a band of glass in a stained deal frame sloping back to the box's back wall,
// its state: shut, slid down (a dark gap at its head), smashed, or gone (the plants inside showing); nettles and briar invading. Returns the lights.
export function coldFrames(T, x0, x1, yb, o = {}) { const lw = o.lw ?? 32, fh = o.fh ?? 14, kh = o.kh ?? 10, sd = o.seed ?? 6, ky = yb - kh, gy = ky - fh, L = [];
  brick(T, x0, ky + 2, x1, yb, { yb, seed: sd, damp: 3, tile: o.tile }); for (let x = x0 - 1; x < x1 + 1; x++) { T.px(x, ky, at(RK, 3)); T.px(x, ky + 1, at(RK, 1)); }
  brick(T, x0, gy - 5, x1, gy, { yb: gy, seed: sd + 1, b: 1, tile: o.tile }); for (let x = x0; x < x1; x++) T.px(x, gy - 5, FS[3]);
  for (let x = x0, i = 0; x + lw <= x1; x += lw, i++) { const st = o.states ? o.states[i % o.states.length] : ['shut', 'down', 'shut', 'smash', 'gone', 'shut'][Math.floor(hash(i, 1, sd) * 6)]; L.push([x, st]);
    const gx0 = x + 3, gx1 = x + lw - 3, gTop = st === 'down' ? gy + 5 : gy + 1;
    for (let y = gy; y < ky; y++) for (let xx = x; xx < x + lw; xx++) T.px(xx, y, Dp[1]);
    if (st === 'gone') { nettles(T, x + 2, x + lw - 2, ky - 1, { h: fh + 8, seed: sd + i, dim: 0 }); }
    else { for (let y = gTop; y < ky - 1; y++) for (let xx = gx0; xx < gx1; xx++) T.px(xx, y, y > ky - 5 ? E.earth[2] : hash(xx >> 1, y >> 1, sd + i) > 0.7 ? E.leaf[2] : E.earth[1]); const xs = [gx0 + Math.round((gx1 - gx0) / 3) - 1, gx0 + Math.round((gx1 - gx0) * 2 / 3) - 1];
      glazing(T, gx0, gTop, gx1, ky - 1, { xs, ys: [], bw: 2, lap: 6, seed: sd + i * 7, smash: st === 'smash' ? 1 : 0, runs: false, crack: 0.3, footRust: false, fog: () => 1.2 });
      for (let y = gTop - 2; y < ky; y++) for (const xx of [x, x + 1, x + 2, x + lw - 3, x + lw - 2, x + lw - 1]) T.px(xx, y, at(WD, 1 + (xx === x + lw - 1 ? 1 : 0)));
      for (let xx = x; xx < x + lw; xx++) { T.px(xx, gTop - 2, WD[2]); T.px(xx, gTop - 1, WD[1]); T.px(xx, ky - 1, WD[0]); }
      if (st === 'down') { for (let xx = x + 3; xx < x + lw - 3; xx++) for (let y = gy; y < gTop - 2; y++) T.px(xx, y, Dp[0]); nettles(T, x + 6, x + lw - 6, gTop - 3, { h: 9, seed: sd + i * 3, dim: 1 }); } } }
  return L; }

// ==== round 1 fixes: GROWN briar, SOLID foliage =============================================================================================================
// A cane GROWN from a crown or a break point (x, y): it springs out at a0 (radians, -PI/2 straight up; 0 right), nearly straight while young and springy,
// then bends harder as it tires so its tip arches over and droops (curvature rising along its length, never a constant radius), with a wander at every
// node (7 px); `len` px long; o.bend the late curvature, o.k0 an early counter-bend (an S at the foot), o.dir which way it falls (default: the way it leans)
export function canePath(x, y, len, a0, o = {}) { const sd = o.seed ?? 1, dir = o.dir ?? (Math.cos(a0) >= 0 ? 1 : -1), kb = o.turn != null ? o.turn / (Math.max(8, len) * 0.667) : o.bend ?? 0.045, k0 = o.k0 ?? 0, st = 1.5, P = [[x, y]]; let a = a0, px = x, py = y;
  for (let s = 0; s < len; s += st) { const u = s / len, node = Math.floor((s + hash(sd, 9, 3) * 7) / 7), k = dir * (kb * (0.1 + 1.7 * u * u) - k0 * Math.max(0, 1 - u * 4)) + (hash(node, 1, sd) - 0.5) * (o.wander ?? 0.1);
    a += k * st; if (dir > 0) a = Math.min(a, Math.PI / 2 + 0.3); else a = Math.max(a, -Math.PI * 1.5 - 0.3);
    px += Math.cos(a) * st; py += Math.sin(a) * st; P.push([px, py]); }
  return P; }
// the cane's body: black-red, BARK 1..2 and ROT 0..1 (lit side), tapering w0 -> w1 (3 -> 1 px), ROT 2 only as broken 2..3 px crests on its upper-right
// edge where it is thick, HOOKED thorns of 2 px (a base on the edge, a tip turned back toward the crown) at irregular spacing on alternate-ish sides,
// LATERALS from break points (o.laterals: how many; each its own grown path), small dark leaves in threes on short side shoots (o.leaves), a dull hip now and
// then (o.hips); o.dim steps it back. Returns the path's samples.
export const CB = [E.bark[0], E.bark[1], E.bark[2], Z.rot[1], E.bark[3]];
export function briar(T, P, o = {}) { const sd = o.seed ?? 1, w0 = o.w0 ?? 3, w1 = o.w1 ?? 1, dim = o.dim ?? 0, R = CB.map((c) => lit(c, -dim)), wt = (t) => w0 + (w1 - w0) * Math.pow(t, 0.75);
  tube(T, P, wt, R, { b: 2, hi: 1, edge: 0.4 });
  const S = walk(P, 1), n = S.length; if (n < 4) return S;
  // crests: broken runs of rot 2 along the upper-right edge of the thick part
  if (!dim) for (let k = 2; k < n - 2; k++) { const [x, y, tx, ty] = S[k], r = wt(k / n) / 2; if (r < 1.2 || hash(Math.floor(k / 3), 2, sd) < 0.55) continue; let nx = -ty, ny = tx; if (nx * 0.6 - ny * 0.8 < 0) { nx = -nx; ny = -ny; } if (nx * 0.6 - ny * 0.8 < 0.25) continue;
    T.px(x + nx * (r - 0.4), y + ny * (r - 0.4), Z.rot[2]); }
  // thorns: hooked back toward the crown
  for (let k = 3 + Math.floor(hash(1, 3, sd) * 4), i = 0; k < n - 2; k += 4 + Math.floor(hash(k, 4, sd) * 7), i++) { const [x, y, tx, ty] = S[k], r = wt(k / n) / 2, side = hash(k, 5, sd) < 0.6 ? (i % 2 ? 1 : -1) : (i % 2 ? -1 : 1), nx = -ty * side, ny = tx * side;
    const bx = x + nx * (r + 0.6), by = y + ny * (r + 0.6); T.px(bx, by, at(R, 2)); if (r > 0.7) T.px(bx + nx * 1.1 - tx * 1.2, by + ny * 1.1 - ty * 1.2, dim ? at(R, 2) : r > 1.2 && ny < 0 ? Z.bone[0] : at(R, 3)); }
  // laterals from break points
  for (let i = 0; i < (o.laterals ?? 0); i++) { const u = 0.3 + 0.5 * hash(i, 6, sd), k = Math.floor(n * u), [x, y, tx, ty] = S[k], side = hash(i, 7, sd) > 0.5 ? 1 : -1, a = Math.atan2(ty, tx) + side * (0.55 + 0.5 * hash(i, 8, sd));
    const L = (n - k) * (0.35 + 0.4 * hash(i, 9, sd)); if (L < 10) continue; briar(T, (o.keep ?? ((Q) => Q))(canePath(x, y, L, a, { seed: sd * 7 + i, turn: 0.9 + 0.9 * hash(i, 14, sd) })), { w0: Math.max(1.2, wt(u) * 0.75), w1: 1, seed: sd * 11 + i, dim, leaves: Math.round((o.leaves ?? 0) / 2), hips: 0, keep: o.keep }); }
  // leaves in threes on short side shoots, facing the light; hips
  const LR = LF.map((c) => lit(c, -dim)); for (let i = 0; i < (o.leaves ?? 0); i++) { const k = Math.floor(n * (0.25 + 0.7 * hash(i, 10, sd))), [x, y, tx, ty] = S[Math.min(n - 1, k)], side = hash(i, 11, sd) > 0.35 ? (tx >= 0 ? -1 : 1) : (tx >= 0 ? 1 : -1), a = Math.atan2(ty, tx) + side * (0.8 + 0.5 * hash(i, 12, sd));
    const sx = x + Math.cos(a) * 2.5, sy = y + Math.sin(a) * 2.5; line(T, x, y, sx, sy, at(R, 2)); brambleLeaf(T, sx, sy, a - 0.25, o.leaf ?? 4, LR, { b: 2, n: 3, ink: dim ? null : OL }); }
  for (let i = 0; i < (o.hips ?? 0); i++) { const [x, y] = S[Math.floor(n * (0.55 + 0.4 * hash(i, 13, sd)))]; hip(T, x + 1, y + 2, 1); }
  return S; }
// a CROWN of briar at (x, y): n canes of mixed age springing from one stool, old ones long and arching (they cross), young ones straighter, a dead grey one
export function briarCrown(T, x, y, o = {}) { const n = o.n ?? 5, sd = o.seed ?? 3, h = o.h ?? 80, lean = o.lean ?? 0, out = [];
  for (let i = 0; i < n; i++) { const q = n > 1 ? i / (n - 1) - 0.5 : 0, old = hash(i, 1, sd) < 0.55, a0 = -Math.PI / 2 + lean + q * (o.spread ?? 1.6) + (hash(i, 2, sd) - 0.5) * 0.35, L = h * (old ? 1.2 + hash(i, 3, sd) * 0.9 : 0.6 + hash(i, 3, sd) * 0.5);
    out.push({ P: canePath(x + (hash(i, 4, sd) - 0.5) * 6, y, L, a0, { seed: sd * 13 + i, turn: old ? 1.6 + hash(i, 5, sd) * 1.0 : 0.4 + hash(i, 5, sd) * 0.5, k0: old && hash(i, 6, sd) > 0.6 ? 0.02 : 0 }), w0: (o.w ?? 3) * (old ? 1 : 0.75), old, dead: hash(i, 7, sd) > 0.9, i }); }
  for (const c of out) briar(T, (o.keep ?? ((P) => P))(c.P.filter(([, py]) => py <= y + 1)), { w0: c.w0, w1: 1, seed: sd * 17 + c.i, dim: o.dim ?? 0, leaves: c.dead ? 0 : (o.leaves ?? 2), hips: !c.dead && c.old && hash(c.i, 8, sd) > 0.6 ? 1 : 0, laterals: c.old ? (o.laterals ?? 1) : 0, keep: o.keep });
  return out; }

// a BLADE of leaflets along a rachis P, rasterised once per pixel (no strokes over strokes): each side casts its leaflets from every half-pixel of the
// rachis (sides[i].at(tx, ty, nx, ny, u) -> [dx, dy, len], n the upward normal); every pixel keeps the nearest cast (its fraction f out along the leaflet
// and its side), then NOTCHES are cut every `pitch` px of rachis from f = o.notch outward (1 px gaps between 2 px teeth), then each pixel is coloured by
// band(side, f): clean value bands, no dither
export function blade(T, P, sides, R, band, o = {}) { const S = walk(P, 0.5), n = S.length, M = new Map(), pitch = o.pitch ?? 3, nf = o.notch ?? 0.5;
  const cast = (k, si, fn) => { const [px, py, tx, ty] = S[k]; let nx = -ty, ny = tx; if (ny > 0) { nx = -nx; ny = -ny; } const [dx, dy, L] = sides[si].at(tx, ty, nx, ny, k / n); if (!(L > 0.4)) return; const m = Math.hypot(dx, dy) || 1, st = Math.ceil(L * 2) + 1;
    for (let j = 0; j <= st; j++) { const f = j / st; fn(Math.floor(px + dx / m * f * L), Math.floor(py + dy / m * f * L), f); } };
  for (let k = 0; k < n; k++) for (let si = 0; si < sides.length; si++) cast(k, si, (x, y, f) => { const key = y * 8192 + x + 4096, c = M.get(key); if (!c || f < c[0]) M.set(key, [f, si]); });
  for (let k = 1; k < n; k++) if (Math.floor(S[k][4] / pitch) !== Math.floor(S[k - 1][4] / pitch) && k / n > 0.12) for (let si = 0; si < sides.length; si++) cast(k, si, (x, y, f) => { if (f >= nf) { const key = y * 8192 + x + 4096, c = M.get(key); if (c && c[1] === si && c[0] >= nf * 0.8) M.delete(key); } });
  for (const [key, [f, si]] of M) T.px((key % 8192) - 4096, Math.floor(key / 8192), at(R, band(si, f))); }
// a FEATHER frond as a SOLID shape along its rachis P: leaflets swept toward the tip on both sides, the lower ones longer and hanging; notched every 3 px;
// banded values (a lit upper band, the body, a dark hanging band)
export function featherFrond(T, P, R, o = {}) { const L = o.leaf ?? 9, ll = (u) => (u < 0.1 ? 0 : L * Math.pow(Math.sin(Math.PI * Math.min(1, (u - 0.08) * 1.1)), 0.7) + 1.5);
  blade(T, P, [{ at: (tx, ty, nx, ny, u) => [tx * 0.8 + nx * 0.6, ty * 0.8 + ny * 0.6, ll(u) * 0.65] }, { at: (tx, ty, nx, ny, u) => [tx * 0.5 - nx * 0.75, ty * 0.5 - ny * 0.75 + 0.35, ll(u)] }], R,
    (si, f) => (si === 0 ? (f > 0.45 && o.lit !== false ? 3 : 2) : f < 0.3 ? 2 : 1), { pitch: o.pitch ?? 3, notch: 0.45 });
  tube(T, P, (t) => 2 - t, R, { b: 1, hi: 1, edge: 0.5 }); }
// a FAN leaf (Livistona) as a SOLID shape from the end of its stalk (fx, fy) facing dir: pleats radiating (each ~0.17 rad), in BANDED values (alternate
// pleats lit and shaded), the rim split into pointed tips with V notches between, the outer third drooping
export function fanLeaf(T, fx, fy, dir, rf, R, o = {}) { const spread = o.spread ?? 1.25, pw = o.pw ?? 0.17, b = o.b ?? 2, out = new Map();
  for (let yy = Math.floor(fy - rf - 2); yy <= fy + rf + 2; yy++) for (let xx = Math.floor(fx - rf - 2); xx <= fx + rf + 2; xx++) { const dx = xx + 0.5 - fx, dy = yy + 0.5 - fy, r = Math.hypot(dx, dy); if (r < 1) continue;
    let th = Math.atan2(dy, dx) - dir; th = Math.atan2(Math.sin(th), Math.cos(th)); if (Math.abs(th) > spread) continue; const lim = rf * (1 - 0.15 * (th / spread) ** 2), pl = (th + spread) / pw, pi = Math.floor(pl), fr = pl - pi;
    if (r > lim + 1.5) continue; const tip = r > lim * 0.72 ? (r - lim * 0.72) / (lim * 0.28 + 1.5) : 0; if (Math.abs(fr - 0.5) > 0.5 * (1 - tip)) continue;
    const dd = r > lim * 0.6 ? (r - lim * 0.6) * 0.45 * Math.abs(Math.cos(th + dir)) : 0, up = Math.sin(th + dir) < -0.15;
    const k = b + (pi % 2 === 0 ? 1 : 0) - (r > lim * 0.86 ? 1 : 0) + (up && pi % 2 === 0 && r < lim * 0.8 && o.lit !== false ? 1 : 0) - (!up && pi % 2 ? 1 : 0);
    const y0 = Math.round(yy + dd); out.set(y0 * 4096 + xx + 2048, at(R, k)); if (dd > 0.5) out.set((y0 - 1) * 4096 + xx + 2048, out.get((y0 - 1) * 4096 + xx + 2048) ?? at(R, k)); }
  for (const [key, c] of out) T.px((key % 4096) - 2048, Math.floor(key / 4096), c); }
// a PALM with SOLID foliage (o as palm()): feather fronds as notched solid blades, fans as solid pleated fans; the same trunk and crown as palm()
export function palmSolid(T, x, yb, o = {}) { const h = o.h ?? 160, lean = o.lean ?? 8, tw = o.tw ?? 9, sd = o.seed ?? 3, kind = o.kind ?? 'feather', dim = o.dim ?? 0, n = o.n ?? 8, L = o.L ?? 64;
  const Lf = LF.map((c) => lit(c, -dim)), Lb = LF.map((c) => lit(c, -dim - 1)), Dw = DW.map((c) => lit(c, -dim)), Tk = [E.bark[0], E.bark[1], E.bark[2], E.bark[3], E.bark[4]].map((c) => lit(c, -dim)), top = [x + lean, yb - h];
  const tr = qbez([x, yb], [x + lean * 0.15, yb - h * 0.55], top, 30), rw = (t) => tw * (1.18 - t * 0.32);
  tube(T, tr, rw, Tk, { b: 2, hi: 1, edge: 0.45 });
  let next = 3; for (const [px, py, , , s2] of walk(tr, 1)) { if (s2 < next) continue; next = s2 + 3 + Math.floor(hash(Math.round(s2), 1, sd) * 3); const r = rw(s2 / h) / 2, y = Math.round(py); for (let k = -Math.floor(r) + 1; k < r - 1; k++) T.px(Math.round(px + k), y, at(Tk, 1)); T.px(Math.round(px + r - 1), y - 1, at(Tk, 4)); }
  if (o.skirt) { const Ds = Dw.map((c) => lit(c, -(o.skirtDim ?? 0))); for (let i = 0; i < o.skirt; i++) { const s0 = (i / Math.max(1, o.skirt - 1) - 0.5), sx = top[0] + s0 * tw * 1.1, sy = top[1] + 6, ln = 20 + hash(i, 1, sd) * 18; tube(T, [[sx, sy], [sx + s0 * 8, sy + 4], [sx + s0 * 9 + (hash(i, 2, sd) - 0.5) * 3, sy + ln]], (t) => 3.4 - t * 1.6, Ds, { b: i % 2 ? 1 : 2 }); } }
  const fronds = []; for (let i = 0; i < n; i++) { const q = (i + 0.5) / n * 1.24 - 0.12, a = Math.PI + q * Math.PI + (hash(i, 3, sd) - 0.5) * 0.22, pend = q < 0 || q > 1, ln = L * (pend ? 0.6 : 0.82 + 0.3 * hash(i, 4, sd)); fronds.push({ i, a, ln, back: hash(i, 5, sd) < 0.4 || pend, dead: o.dead && hash(i, 6, sd) < o.dead }); }
  for (const pass of [true, false]) for (const { a, ln, back, dead } of fronds) { if (back !== pass) continue; const R = dead ? Dw.map((c) => lit(c, -1)) : back ? Lb : Lf, ca = Math.cos(a), sa = Math.sin(a), up = Math.max(0, -sa);
    const p0 = [top[0], top[1] + 2], p1 = [top[0] + ca * ln * 0.5, top[1] + sa * ln * 0.6 - ln * 0.2], p3 = [top[0] + ca * ln, top[1] + sa * ln * 0.35 + ln * (0.42 - up * 0.1) + (dead ? ln * 0.5 : 0)], P = qbez(p0, p1, p3, 28);
    if (kind === 'fan') { const st = P.slice(0, 15); tube(T, st, 2, back ? Dw.map((c) => lit(c, -1)) : Dw, { b: 1 }); const [fx, fy] = st[st.length - 1], [gx, gy] = st[st.length - 3]; fanLeaf(T, fx, fy, Math.atan2(fy - gy, fx - gx), (o.fan ?? 15) * (0.85 + 0.3 * hash(Math.round(a * 10), 7, sd)), R, { b: 2, lit: !back }); continue; }
    featherFrond(T, P, R, { leaf: o.leaf ?? 9, pitch: 3, lit: !back }); } }
// the TREE FERN's trunk SHAGGY (o.shaggy in treeFern2): old frond bases (stipes) packed down the upper trunk as scales pointing down and out, in bark tones,
// each a lit upper-right edge and a dark pocket under it, ragged past the trunk's edge; matted fibre and aerial roots lower down, flaring at the foot
export function fernTrunk(T, tr, rw, h, sd, dim = 0) { const Tk = [E.bark[0], E.bark[1], E.bark[2], E.bark[3], Z.ragB[1]].map((c) => lit(c, -dim));
  tube(T, tr, rw, Tk, { b: 1, hi: 1, edge: 0.45 });
  const S = walk(tr, 1), n = S.length;
  // fibre and roots below: vertical strands in 2 px clusters, dark gaps, a few root strands proud of the edge near the foot
  for (const [px, py, , , s2] of S) { const u = s2 / h, r = rw(u) / 2; if (u > 0.55) continue; for (let k = -Math.floor(r) + 1; k < r - 1; k += 2) { const v = hash(Math.round(px + k) >> 1, Math.round(py) >> 3, sd); if (v < 0.3) { T.px(px + k, py, at(Tk, 0)); } else if (v > 0.8) T.px(px + k, py, at(Tk, k > 0 ? 3 : 2)); }
    if (u < 0.18) for (const s of [-1, 1]) if (hash(Math.round(py) >> 2, s, sd) > 0.55) T.px(px + s * (r + 0.5), py, at(Tk, s > 0 ? 2 : 0)); }
  // the stipe scales: old frond bases at jittered places over the upper trunk, each pointing down and out (more out toward the edges, so the outline goes
  // ragged), lower ones first so each upper base laps the one under it; a lit right edge, a dark pocket at its tip
  const sc = []; for (let k = Math.floor(n * 0.42); k < n - 1; k += 2) { const [cx, cy] = S[k], u = k / n, r = rw(u) / 2, cnt = Math.max(1, Math.round(r / 2.2));
    for (let i = 0; i < cnt; i++) { if (hash(k, i, sd + 31) < 0.45) continue; const q = (hash(k, i + 20, sd) - 0.5) * 2.2; sc.push({ x: cx + q * r, y: cy + (hash(k, i + 40, sd) - 0.5) * 2, q, len: 4 + Math.round(hash(k, i + 60, sd) * 3 + u * 2), w: 3 + (hash(k, i + 80, sd) > 0.55 ? 1 : 0) }); } }
  sc.sort((p, q) => q.y - p.y);
  for (const { x, y, q, len, w } of sc) { const dx = Math.max(-0.8, Math.min(0.8, q * 0.6));
    for (let j = 0; j < len; j++) { const ww = Math.max(1, Math.round(w * (1 - (j / len) * 0.75))), xc = x + dx * j, x0 = Math.round(xc - ww / 2);
      for (let c = 0; c < ww; c++) T.px(x0 + c, y + j, at(Tk, j === 0 ? 3 : c === ww - 1 && ww > 1 ? (q > -0.3 ? 3 : 2) : c === 0 && ww > 2 ? 1 : 2)); }
    T.px(Math.round(x + dx * len), y + len, at(Tk, 0)); } }
// a tree-fern FROND as a SOLID blade along its rachis P: its width rising then tapering to the tip, both edges NOTCHED every 3 px (the pinnae), the rachis a
// darker line, a lit band on its upper edge, the under side a step darker; no dither
export function fernFrond(T, P, R, o = {}) { const pin = o.pin ?? 7, ll = (u) => (u < 0.1 ? 0 : pin * (u < 0.3 ? (u - 0.08) / 0.22 : 1 - (u - 0.3) / 0.78) + 0.8);
  blade(T, P, [{ at: (tx, ty, nx, ny, u) => [nx + tx * 0.35, ny + ty * 0.35, ll(u)] }, { at: (tx, ty, nx, ny, u) => [-nx + tx * 0.35, -ny + ty * 0.35 + 0.2, ll(u)] }], R,
    (si, f) => (si === 0 ? (f > 0.5 && o.lit !== false ? 3 : 2) : f > 0.55 ? 1 : 2), { pitch: 3, notch: 0.45 });
  tube(T, P, (t) => 1.6 - t * 0.6, DW.map((c) => lit(c, -(o.dim ?? 0))), { b: 1 }); }
// the TREE FERN with solid fronds and a shaggy trunk (o as treeFern)
export function treeFern2(T, x, yb, o = {}) { const h = o.h ?? 110, tw = o.tw ?? 14, sd = o.seed ?? 5, n = o.n ?? 11, L = o.L ?? 56, dim = o.dim ?? 0, Fr = FN.map((c) => lit(c, -dim)), Fb = FN.map((c) => lit(c, -dim - 1)), Dw = DW.map((c) => lit(c, -dim)), lean = o.lean ?? 3;
  const top = [x + lean, yb - h], tr = qbez([x, yb], [x + lean * 0.2, yb - h * 0.5], top, 24), rw = (t) => tw * (1 + Math.max(0, 0.12 - t) * 4 - t * 0.12);
  fernTrunk(T, tr, rw, h, sd, dim);
  const fr = []; for (let i = 0; i < n; i++) { const q = (i + 0.5) / n, a = Math.PI * 1.06 + q * Math.PI * 0.88 + (hash(i, 1, sd) - 0.5) * 0.15; fr.push({ a, ln: L * (0.8 + 0.3 * hash(i, 2, sd)), back: i % 2 === 0, old: hash(i, 3, sd) < (o.old ?? 0.15) }); }
  for (const pass of [2, true, false]) for (const { a, ln, back, old } of fr) { if ((old ? 2 : back) !== pass) continue; const R = old ? Dw : back ? Fb : Fr, ca = Math.cos(a), up = 1 - Math.abs(ca);
    if (old) { const l2 = ln * (0.45 + 0.2 * hash(Math.round(a * 50), 4, sd)), s = ca < 0 ? -1 : 1, w2 = tw * 0.4; fernFrond(T, bez([top[0] + s * w2 * 0.5, top[1] + 3], [top[0] + s * (w2 + l2 * 0.12), top[1] + l2 * 0.15], [top[0] + s * (w2 + l2 * 0.14), top[1] + l2 * 0.6], [top[0] + s * (w2 + 1), top[1] + l2], 24), Dw.map((c) => lit(c, -1)), { pin: (o.pin ?? 7) * 0.36, lit: false, dim }); continue; }
    const p0 = [top[0], top[1] + 1], p1 = [top[0] + ca * ln * 0.2, top[1] - ln * (0.6 + up * 0.2)], p2 = [top[0] + ca * ln * 0.7, top[1] - ln * (0.62 + up * 0.25)], p3 = [top[0] + ca * ln * 0.95, top[1] - ln * (0.15 + up * 0.35) + Math.abs(ca) * ln * 0.15];
    fernFrond(T, bez(p0, p1, p2, p3, 30), R, { pin: o.pin ?? 7, lit: !back, dim }); }
  for (const [dx, r] of o.croz ?? [[-3, 3], [4, 2]]) { const cx = top[0] + dx, cy = top[1] - 7 - r; tube(T, [[top[0] + dx * 0.3, top[1]], [cx + r * 0.6, cy + r + 2], [cx + r, cy]], 2, Dw, { b: 1 }); for (let k = 0; k < 18; k++) { const th = k / 18 * Math.PI * 3.2, rr = r * (1 - k / 22); T.px(cx + Math.cos(th) * rr, cy + Math.sin(th) * rr, at(Dw, k < 6 ? 2 : 1)); } }
  return top; }
// PULHAMITE as BOULDER PLANES: the mass built of big rough blocks (a jittered cell field of cw x ch cells, plus o.seeds placed by hand, such as the blocks of
// an arch), each block cut into PLANES about an apex set up and right of its middle: the TOP plane lit, the RIGHT plane a step under it, the FRONT plane, the
// UNDER-CUT plane at its lower left in shadow; dark crevices between the blocks, a lit arris where a top plane meets the air; moss on some top planes.
// Four values and a crevice, no strata, no dither. inside(x, y) is the mass.
export const BK = [E.bark[1], E.stone[1], E.stone[2], Z.gambeson[0], E.stone[3], Z.gambeson[1]];
export function boulders(T, inside, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 6, cw = o.cw ?? 34, ch = o.ch ?? 24, P = [...(o.seeds ?? [])];
  for (let r = Math.floor(y0 / ch) - 1; r <= Math.ceil(y1 / ch) + 1; r++) for (let c = Math.floor(x0 / cw) - 1; c <= Math.ceil(x1 / cw) + 1; c++) { const px = (c + 0.5 + pmod(r, 2) * 0.5 + (hash(c, r, sd) - 0.5) * 0.6) * cw, py = (r + 0.5 + (hash(c, r, sd + 1) - 0.5) * 0.5) * ch;
    if (o.skip && o.skip(px, py)) continue; P.push([px, py, hash(c, r, sd + 2), hash(c, r, sd + 3)]); }
  const own = new Int32Array(T.w * T.h).fill(-1);
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!inside(x, y)) continue; let d1 = 1e9, d2 = 1e9, i1 = -1, i2 = -1;
    for (let i = 0; i < P.length; i++) { const p = P[i]; if (Math.abs(p[0] - x) > cw * 2 || Math.abs(p[1] - y) > ch * 2.2) continue; const d = Math.hypot((x + 0.5 - p[0]) / cw, (y + 0.5 - p[1]) / ch) * (1 + (p[2] - 0.5) * 0.5); if (d < d1) { d2 = d1; i2 = i1; d1 = d; i1 = i; } else if (d < d2) { d2 = d; i2 = i; } }
    if (i1 < 0) continue; own[y * T.w + x] = i1; const p = P[i1], e = (d2 - d1) * Math.min(cw, ch), ax = p[0] + cw * 0.14, ay = p[1] - ch * 0.2, j = (p[3] - 0.5) * 0.5;
    // the joint: some pairs of blocks are one boulder (a fold, no crevice), the rest open in a crevice of their own width
    const jw = (i2 < 0 ? 1.3 : hash(Math.min(i1, i2), Math.max(i1, i2), sd + 7) < 0.4 ? -1 : 0.9 + 1.4 * hash(Math.max(i1, i2), Math.min(i1, i2), sd + 8));
    const th = Math.atan2((y + 0.5 - ay) / ch, (x + 0.5 - ax) / cw); let k;
    if (th < -0.3 + j && th > -Math.PI + 0.55 + j) k = 4; else if (th >= -0.3 + j && th < 1.0 + j) k = 3; else if (th >= 1.0 + j && th < 2.4 + j) k = 1; else k = 2;
    if (e < jw) k = 0; else if (jw > 0 && e < jw + 1.1 && k > 1 && y + 0.5 > p[1]) k = 1;
    T.px(x, y, BK[k]); }
  // the arris: a top plane against the air (or against a crevice above it) catches the light; moss on some top planes
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = T.get(x, y); if (c !== BK[4] || own[y * T.w + x] < 0) continue; const up = T.get(x, y - 1);
    if (!inside(x, y - 1) || up === BK[0]) { T.px(x, y, BK[5]); const p = P[own[y * T.w + x]]; if (p[2] > 0.55 && hash(x >> 1, y >> 2, sd + 5) > 0.35) { T.px(x, y, AL[2]); if (inside(x, y + 1)) T.px(x, y + 1, AL[1]); } } }
  return { P, own }; }
// a ROUGH-BLOCK ARCH round a mouth: a band of hewn blocks wb..wb+5 px deep outside mouth(x, y); over the springing (y < sy) voussoirs cut by joints
// that run to the centre (cx, sy), below it jamb blocks in courses with bed joints; each block rock-faced in planes about its own middle (top-right lit),
// a dark joint round every block, rough outer ends. Paints over what is there; rock(x, y) bounds it.
export function blockArch(T, mouth, rock, cx, sy, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 9, wb = o.wb ?? 10, n = o.n ?? 7, ch = o.ch ?? 15;
  const W = T.w, dist = new Float32Array(W * T.h).fill(1e9), R = wb + 6;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (mouth(x, y) || !rock(x, y)) continue; let b = 1e9; for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) { const d = Math.hypot(dx, dy); if (d < b && mouth(x + dx, y + dy)) b = d; } dist[y * W + x] = b; }
  // which block: voussoirs by angle over the springing, jamb courses under it
  const id = new Int32Array(W * T.h).fill(-1), edges = []; for (let i = 0; i <= n; i++) edges.push(Math.PI * (1 + i / n) + (i > 0 && i < n ? (hash(i, 1, sd) - 0.5) * 0.16 : 0));
  const depth = (k) => wb + Math.round(hash(k, 2, sd) * 5);
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const d = dist[y * W + x]; if (d > wb + 6) continue; let k;
    if (y < sy) { const a = Math.atan2(y + 0.5 - sy, x + 0.5 - cx) + (a0 => a0 < 0 ? 2 * Math.PI : 0)(Math.atan2(y + 0.5 - sy, x + 0.5 - cx)); k = 0; while (k < n - 1 && a > edges[k + 1]) k++; }
    else { const s = x < cx ? 0 : 1, row = Math.floor((y - sy + (s ? 7 : 0)) / ch); k = 100 + s * 50 + row; }
    if (d <= depth(k) + (k >= 100 ? (pmod(k, 2) ? 4 : -2) : 0)) id[y * W + x] = k; }
  // rock-face each block in planes about its middle
  const acc = new Map(); for (let i = 0; i < id.length; i++) { const k = id[i]; if (k < 0) continue; const a = acc.get(k) || [0, 0, 0]; a[0] += i % W; a[1] += (i / W) | 0; a[2]++; acc.set(k, a); }
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const k = id[y * W + x]; if (k < 0) continue; const a = acc.get(k), mx = a[0] / a[2] + 2, my = a[1] / a[2] - 2;
    const edge = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const q = id[(y + dy) * W + x + dx]; return q !== k && !(q === -1 && mouth(x + dx, y + dy)); });
    const th = Math.atan2(y + 0.5 - my, x + 0.5 - mx), j = (hash(k, 4, sd) - 0.5) * 0.6; let c;
    if (edge) c = BK[0]; else if (th < -0.2 + j && th > -2.6 + j) c = BK[4]; else if (th >= -0.2 + j && th < 1.1 + j) c = BK[3]; else if (th >= 1.1 + j && th < 2.5 + j) c = BK[1]; else c = BK[2];
    T.px(x, y, c); }
  // the arris on each block's top edge against its joint
  for (let y = y0 + 1; y < y1; y++) for (let x = x0; x < x1; x++) { const k = id[y * W + x]; if (k < 0 || T.get(x, y) !== BK[4]) continue; if (T.get(x, y - 1) === BK[0]) T.px(x, y, BK[5]); }
  return id; }
