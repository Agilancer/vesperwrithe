// The Menagerie painter kit (the PAR builder's): the background landmarks `mnb_` and, re-exported by `_parallax_kit.mjs`, the strips, so ONE landmark has ONE
// design wherever it stands (the big-top, the cage alcove, the aviary dome, the bird-cage tower, the keepers' bell tower, the beast wagon, the elephant arch,
// the fresco frieze, the serpent tank, the kennel bay, the Chimera's emblem are the same builders in both).
// The place (docs/briefs/art-menagerie.md): the Dark Lord's beast-house. GRITSTONE (ENV.hall) in 8 px courses of rough punched blocks with pillowed arrises and
// recessed joints, PLOUGHED BY CLAWS in sets of three or four (a dark cut with its lit left wall, tapering in and out); dressed LAMPSTONE for arches, quoins,
// copings and sills; heavy ROUND BARS (3 px) with rust collars at their cross-straps; oak; straw; boulders in clay; knotted netting; the big-top's dull red and
// ochre canvas. CLAWED, GNAWED, CHAINED and STRAWED. Lamplight and a high window's moon: one light from the UPPER RIGHT (tops +, right faces +, left and feet -),
// hard bands, dither only in haze and glow. Background objects sit a step darker than what he can touch (mean <= 65, p90 <= 110). Outline ink ENV.hall[0].
// Master ramps only (ENV / ZOMBIE / HERO); nothing rotated or scaled as a bitmap; everything side-on (a ring is a straight line, never an ellipse).
import { Img, hash as H0, bayer, mix } from '../px.mjs';
import { ENV as E, ZOMBIE as Z, HERO as HR } from '../palette.mjs';
export { Img, bayer, mix, E, Z, HR };
export const W = 512;
export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
export const at = (R, i) => R[cl(Math.round(i), 0, R.length - 1)];
export const hash = (x, y = 0, s = 0) => H0(Math.floor(x), Math.floor(y), s);
export const pmod = (x, m) => ((x % m) + m) % m;
// a hash that repeats every 512 px across (a strip wraps): anything keyed on a pixel's x
export const hx = (x, y = 0, s = 0) => H0(pmod(Math.floor(x), W), Math.floor(y), s);
// periodic value noise: cells sx x sy (sx divides 512, so the field wraps left-right)
export const pn = (x, y, sx, sy, sd = 0) => { const n = Math.round(W / sx), fx = x / sx, fy = y / sy, xi = Math.floor(fx), yi = Math.floor(fy), u = fx - xi, v = fy - yi, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
  const h = (i, j) => H0(pmod(i, n), j, sd), a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1); return a + (b - a) * su + (c - a) * sv + (a - b - c + d) * su * sv; };
export const L = (c) => 0.299 * (c & 255) + 0.587 * ((c >> 8) & 255) + 0.114 * ((c >> 16) & 255);

// ---- master ramps --------------------------------------------------------------------------------------------------------------------------------------------
export const Hl = E.hall, Lp = E.lampstone, Dp = E.deep, Ir = E.iron, Wd = E.wood, Cp = E.carpet, Gd = E.gold, Gl = E.glass, Sk = E.sky, Mi = E.mist, Mo = E.moon,
  St = E.stone, Cd = E.cloud, Bz = E.bronze, Vg = E.verdigris, Fl = E.flame, Wt = E.water, Ea = E.earth, Bk = E.bark, Lf = E.leaf, Po = E.pool, Mb = E.marble;
export const Ru = Z.rust, Rb = Z.ragB, Gb = Z.gambeson, Fc = Z.fleshC, Dt = Z.dirt, Bn = Z.bone, Lt = HR.leather;
export const OL = Hl[0];
// the wing's working ramps (every entry a master colour, darkest first):
export const GR = Hl;                                                     // GRITSTONE walling        14 24 37 54 76 104 138 178
export const FS = Lp;                                                     // dressed LAMPSTONE        14 28 44 68 97 129 164 201
export const SW = [Hl[1], Rb[0], Rb[1], Rb[2], Rb[3]];                    // STRAW                    24 27 49 76 109
export const SA = [Dt[1], Fc[1], Gb[1], Fc[2], Fc[3]];                    // ring SAND                31 55 84 89 130
export const CR = [Hl[1], Cp[0], Cp[1], Cp[2], Cp[3]];                    // big-top RED canvas       24 18 32 51 72  (Cp3 only on lit crests)
export const CO = [Dt[0], Rb[0], Rb[1], Rb[2], Rb[3]];                    // big-top OCHRE canvas     16 27 49 76 109
export const FR = [Dt[1], Rb[1], Rb[2], Gd[1], Rb[3]];                    // fresco GROUND (ochre)    31 49 76 74 109
export const CY = [Dt[0], Dt[1], Dt[2], Dt[3]];                           // CLAY between boulders    16 31 48 72
const ALL = [GR, FS, Ir, Wd, CR, CO, SW, SA, FR, Ru, Dp, St, Sk, Mi, Mo, Cd, Bz, Vg, Gl, Fl, Wt, Ea, Bk, Lf, Po, Mb, Gb, Fc, Dt, Bn, Lt, Cp, Gd, Rb], WH = new Map();
for (const R of ALL) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
// step a colour along its own (first registered) ramp: a hard band, never noise
export const lit = (c, d) => { const w = WH.get(c); return w ? at(w[0], w[1] + d) : c; };
export const rampOf = (c) => (WH.get(c) || [null])[0];
// the light: from the upper right
export const LX = 0.6, LY = -0.8;

// ---- canvas: writes may wrap left-right (strips); `L` = lights laid after a layer's fog; `mask` clips every write ------------------------------------------
export class Cv extends Img {
  constructor(w, h, wrap = false) { super(w, h); this.wrap = wrap; this.L = []; this.mask = null; }
  X(x) { x = Math.floor(x); return this.wrap ? pmod(x, this.w) : x; }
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
  map(x0, y0, x1, y1, fn) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = this.get(x, y); if (c >>> 24) { const n = fn(c, x, y); if (n) this.px(x, y, n); } } }
  clip(inside, fn) { const m = this.mask; this.mask = m ? (x, y) => m(x, y) && inside(x, y) : inside; fn(); this.mask = m; }
  // a thick line rasterised at its own angle (each step stamps a w-wide square); c(x, y, t) may colour it
  seg(x0, y0, x1, y1, w, c) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5) + 1, f = typeof c === 'function'; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
      for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) { const px = Math.round(x - w / 2 + j), py = Math.round(y - w / 2 + k); this.px(px, py, f ? c(px, py, t) : c); } } return this; }
}
export const shade = (T, x0, y0, x1, y1, d = -1, R) => T.map(x0, y0, x1, y1, (c) => (R ? at(R, R.indexOf(c) + d) : lit(c, d)));
// a selective outline: ink round the opaque mass, but on the lit (top and right) sides the ink takes a tinted dark of what it borders
export function outline(T, o = {}) { const ink = o.ink ?? OL, src = new Uint32Array(T.d), w = T.w, h = T.h, A = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? src[y * w + x] >>> 24 : 0);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (A(x, y)) continue; const dn = A(x, y + 1), lf = A(x - 1, y), up = A(x, y - 1), rt = A(x + 1, y); if (!(dn || lf || up || rt)) continue;
    if (o.only && !o.only(x, y)) continue; let c = ink; if (dn && !up && o.soft !== false) { const s = src[(y + 1) * w + x]; c = lit(s, -2); if (L(c) > 40) c = ink; } T.d[y * w + x] = c; } }

// ---- forms: hard-band shading of simple solids, lit from the upper right ----------------------------------------------------------------------------------
// a box: lit top row (+hi), right column +1, bottom row -1, left column -1 (o.edges false: a flat face)
export function box(T, x, y, w, h, R, b, o = {}) { const hi = o.hi ?? 1; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + (o.tone ? o.tone(x + i, y + j) : 0);
  if (o.edges !== false) { if (j === 0) t += hi; else if (i === w - 1) t += 1; if (j === h - 1 && h > 2) t -= 1; else if (i === 0 && w > 2) t -= 1; } T.px(x + i, y + j, at(R, t)); } }
// a vertical cylinder (a pole, a bar, a drum): bands across its width, brightest right of centre
export const cylBand = (u) => (u < 0.22 ? -1 : u < 0.5 ? 0 : u < 0.82 ? 1 : 0);
export function cylV(T, x, y0, y1, w, R, b, o = {}) { for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, t = b + (w <= 2 ? (i === w - 1 ? 1 : 0) : cylBand(u)); for (let y = y0; y < y1; y++) T.px(x + i, y, at(R, t + (o.tone ? o.tone(x + i, y) : 0))); } }
export function cylH(T, x0, x1, y, h, R, b, o = {}) { for (let j = 0; j < h; j++) { const u = (j + 0.5) / h, t = b + (h <= 2 ? (j === 0 ? 1 : 0) : u < 0.3 ? 1 : u < 0.7 ? 0 : -1); for (let x = x0; x < x1; x++) T.px(x, y + j, at(R, t + (o.tone ? o.tone(x, y + j) : 0))); } }
// a member of any angle (timber, an iron rod, a pole) from a to b, w thick: its lit side (normal toward the light) +1, its far side -1, grain along it;
// o.round: banded like a cylinder; o.grain: streaks along the length (timber); o.seed
export function member(T, xa, ya, xb, yb, w, R, b, o = {}) { const dx = xb - xa, dy = yb - ya, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len; let nx = -uy, ny = ux; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
  const lt = nx * LX + ny * LY, hw = w / 2, sd = o.seed ?? 3, x0 = Math.floor(Math.min(xa, xb) - w - 1), x1 = Math.ceil(Math.max(xa, xb) + w + 1), y0 = Math.floor(Math.min(ya, yb) - w - 1), y1 = Math.ceil(Math.max(ya, yb) + w + 1);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const px = x + 0.5 - xa, py = y + 0.5 - ya, u = px * ux + py * uy, s = px * nx + py * ny; if (u < -0.01 || u > len + 0.01 || Math.abs(s) > hw) continue;
    const q = (s + hw) / w; let t = b; if (o.round) t += q > 0.75 ? 1 : q > 0.4 ? 0 : -1; else if (w >= 3) t += s > hw - 1 ? (lt > 0.25 ? 1 : 0) : s < -hw + 1 ? -1 : 0; else t += s > 0 && lt > 0.3 ? 1 : 0;
    if (o.grain) { const lane = Math.floor(s + hw), seg = Math.floor((u + hash(lane, 7, sd) * 9) / (5 + hash(lane, 8, sd) * 7)), g = hash(seg, lane, sd + 1); if (g > 0.8 && Math.abs(s) < hw - 0.5) t -= 1; else if (g < 0.06 && s > 0) t += 0.6; }
    if (o.tone) t += o.tone(x, y, u, s);
    T.px(x, y, at(R, t)); } }
// a rope or cable from a to b sagging by `sag` px at its middle: a 1 px lay alternating two tones every 2 px (o.w 2: a lit top row over a dark one)
export function rope(T, xa, ya, xb, yb, sag = 0, o = {}) { const R = o.R ?? Wd, b = o.b ?? 2, n = Math.ceil(Math.hypot(xb - xa, yb - ya) * 1.5) + 1; let px = null, py = null, k = 0;
  for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(xa + (xb - xa) * t), y = Math.round(ya + (yb - ya) * t + 4 * sag * t * (1 - t)); if (x === px && y === py) continue; px = x; py = y; k++;
    T.px(x, y, at(R, b + ((k >> 1) % 2 ? 0 : 1))); if (o.w === 2) T.px(x, y + 1, at(R, b - 1)); } }
// a hanging chain: links alternately face-on (3 x 4, hollow) and edge-on (1 x 4), lit on the right
export function chain(T, x, y0, y1, o = {}) { const R = o.R ?? Ir, b = o.b ?? 2; for (let y = y0, k = 0; y < y1; y += 3, k++) { if (k % 2) { T.px(x, y, at(R, b + 1)); T.px(x, y + 1, at(R, b)); T.px(x, y + 2, at(R, b - 1)); }
  else { T.px(x - 1, y, at(R, b)); T.px(x, y, at(R, b + 1)); T.px(x + 1, y, at(R, b + 1)); T.px(x - 1, y + 1, at(R, b - 1)); T.px(x + 1, y + 1, at(R, b + 1)); T.px(x - 1, y + 2, at(R, b - 1)); T.px(x, y + 2, at(R, b - 1)); T.px(x + 1, y + 2, at(R, b)); } } }
// a chain slung between two points (a sagging run of links)
export function chainS(T, xa, ya, xb, yb, sag = 0, o = {}) { const R = o.R ?? Ir, b = o.b ?? 2, n = Math.max(1, Math.round(Math.hypot(xb - xa, yb - ya) / 2.5)); for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(xa + (xb - xa) * t), y = Math.round(ya + (yb - ya) * t + 4 * sag * t * (1 - t));
  if (i % 2) { T.px(x, y, at(R, b + 1)); T.px(x + 1, y, at(R, b)); } else { T.px(x, y - 1, at(R, b)); T.px(x, y, at(R, b - 1)); T.px(x + 1, y, at(R, b + 1)); } } }
// an iron ring (a tethering ring on its staple, side-on: an upright loop)
export function ringIron(T, x, y, r = 3, o = {}) { const R = o.R ?? Ir, b = o.b ?? 2; for (let a = 0; a < 24; a++) { const th = a / 24 * Math.PI * 2, px = Math.round(x + Math.cos(th) * r), py = Math.round(y + Math.sin(th) * r * 1.2); T.px(px, py, at(R, b + (Math.cos(th) > 0.3 ? 1 : Math.sin(th) > 0.5 ? -1 : 0))); }
  T.rect(x - 1, Math.round(y - r * 1.2) - 2, 3, 2, at(R, b - 1)); }

// =================================================================================================================================================================
// MATERIALS
// =================================================================================================================================================================
// ---- GRITSTONE coursing (the wing's walling): 8 px courses counted up from o.ref; blocks 14..36 long, each its own value (macro zones by block, a damp foot,
// a REBUILT patch of sandier lampstone blocks, o.soot); punched faces (2 px pits lit on their lower lip); pillowed arrises: the top row and right column lit, the
// lower row and the left column in shade; recessed joints. o.period closes every course on the 512 wrap; o.mask clips; o.claws adds claw furrows (density)
export function grit(T, x0, y0, x1, y1, o = {}) { const ref = o.ref ?? y1, ch = o.ch ?? 8, sd = o.seed ?? 1, b = o.b ?? 3.1, per = o.period, R0 = o.R ?? GR, R1 = o.R2 ?? FS, damp = o.damp ?? 0, M = o.mask, mixF = o.mix ?? 0.1;
  const ok = (x, y) => y >= y0 && y < y1 && (per ? true : x >= x0 && x < x1) && (!M || M(x, y));
  for (let r = 0; ; r++) { const cb = ref - r * ch, ct = cb - ch; if (cb <= y0) break; if (ct >= y1) continue;
    const js = []; let x = (per ? 0 : x0) - Math.floor(hash(r, 1, sd) * 30); const end = per ? x + per : x1 + 2, bmin = o.bmin ?? 16, bmax = o.bmax ?? 46;
    while (x < end) { js.push(x); let w = bmin + Math.floor(Math.pow(hash(js.length, r, sd + 2), 1.25) * (bmax - bmin)); if (per && end - (x + w) < 14) w = end - x; x += w; } js.push(end);
    for (let i = 0; i + 1 < js.length; i++) { const bx = js[i], bw = js[i + 1] - bx, mx = bx + bw / 2, my = ct + 4, hb = hash(i, r, sd + 3);
      const reb = (o.rebuilt && pn(mx, my, 128, 40, sd + 9) > 1 - o.rebuilt) || hash(i, r, sd + 13) < mixF, R = reb ? R1 : R0, bb = reb ? b - 0.8 : b, sunk = hash(i, r, sd + 15) > 0.82;
      let off = hb > 0.88 ? 0.5 : hb < 0.16 ? -0.6 : hb < 0.34 ? -0.3 : 0; off += (pn(mx, my, 128, 64, sd + 4) - 0.5) * 1.3 + (pn(mx, my, 32, 24, sd + 5) - 0.5) * 0.5;
      if (o.soot) off -= Math.max(0, pn(mx, my, 64, 32, sd + 6) - (1 - o.soot)) * 4;
      const chip = hash(i, r, sd + 8), pits = 1 + Math.floor(hash(i, r, sd + 10) * 3);
      for (let j = 0; j < ch; j++) for (let k = 0; k < bw; k++) { const xx = bx + k, yy = ct + j; if (!ok(xx, yy)) continue;
        if (j === ch - 1 || k === 0) { T.px(xx, yy, at(R0, 1 - (j === ch - 1 && k === 0 ? 1 : 0))); continue; }
        // the PILLOWED face: lit toward the upper right, rolling into shade at the lower left, its band edges broken in 2 px clusters
        if (sunk && j === 0) { T.px(xx, yy, at(R0, 1)); continue; }
        const u = (k - 0.5) / Math.max(1, bw - 1.5), v = (j - (sunk ? 1 : 0)) / (ch - 2 - (sunk ? 1 : 0)), s = 0.75 * (0.5 - v) + 0.6 * (u - 0.5) + 0.36 * (hash(xx >> 1, yy >> 1, sd + 14) - 0.5);
        let t = bb + off + (s > 0.3 ? 1 : s < -0.3 ? -1 : 0); if (j === 0 && chip > 0.55 && u > chip - 0.45 && u < chip - 0.2) t -= 1;
        if (damp && yy >= ref - damp + Math.floor(pn(xx, 0, 16, 1, sd + 31) * 6)) t -= 0.9;
        T.px(xx, yy, at(R, t)); }
      // punched pits: 2 px clusters, the dark pit over its lit lower lip
      for (let p = 0; p < pits; p++) { const pk = 2 + Math.floor(hash(p, i * 7 + r, sd + 11) * Math.max(1, bw - 5)), pj = 1 + Math.floor(hash(p, i * 7 + r, sd + 12) * (ch - 4)); if (pk + 1 >= bw) continue;
        for (const [dx, dy, d] of [[0, 0, -1], [1, 0, -1], [1, 1, 1]]) { const xx = bx + pk + dx, yy = ct + pj + dy; if (!ok(xx, yy) || pj + dy >= ch - 1) continue; const c = T.get(xx, yy); if (c >>> 24) T.px(xx, yy, lit(c, d)); } } } }
  if (o.claws) claws(T, x0, x1, ref, { density: o.claws, seed: sd + 50, lo: o.clawLo ?? 6, hi: o.clawHi ?? 64, mask: (x, y) => ok(x, y), per }); }
// ---- CLAW FURROWS: sets of three or four parallel strokes dragged down the stone (each a dark cut, its lit left wall, tapering in and out), at irregular places
// from `lo` to `hi` px over the floor; o.big: a bear's (longer, wider apart)
export function claws(T, x0, x1, ref, o = {}) { const sd = o.seed ?? 7, dens = o.density ?? 0.5, span = o.per ?? (x1 - x0); let x = (o.per ? 0 : x0) + Math.floor(hash(1, 2, sd) * 30), i = 0;
  while (x < (o.per ? o.per : x1) - 10) { if (hash(i, 3, sd) < dens) clawSet(T, x, ref - o.lo - Math.floor(hash(i, 4, sd) * (o.hi - o.lo)), { seed: sd + i, n: hash(i, 5, sd) > 0.45 ? 3 : 4, big: o.big || hash(i, 6, sd) > 0.8, mask: o.mask });
    x += 34 + Math.floor(hash(i, 7, sd) * 70); i++; } }
export function clawSet(T, x, y, o = {}) { const sd = o.seed ?? 1, n = o.n ?? 3, big = o.big, len = (big ? 16 : 10) + Math.floor(hash(1, 1, sd) * (big ? 10 : 8)), gap = big ? 4 : 3, slant = (hash(2, 1, sd) - 0.5) * 0.9, M = o.mask;
  for (let k = 0; k < n; k++) { const ox = x + k * gap + Math.round(Math.abs(k - (n - 1) / 2) * 0.6), oy = y + Math.round(Math.abs(k - (n - 1) / 2) * 2) + Math.floor(hash(k, 3, sd) * 2), l = len - Math.round(Math.abs(k - (n - 1) / 2) * 3);
    for (let j = 0; j < l; j++) { const px = ox + Math.round(j * slant), py = oy + j, end = j < 2 || j >= l - 2; if (M && !M(px, py)) continue; const c = T.get(px, py); if (!(c >>> 24)) continue;
      T.px(px, py, end ? lit(c, -1) : Dp[1]); if (!end) { const c2 = T.get(px - 1, py); if (c2 >>> 24 && (!M || M(px - 1, py))) T.px(px - 1, py, o.fresh === false ? lit(c2, 1) : at(FS, cl(Math.round(L(c2) / 22), 2, 4))); } } } }
// ---- dressed LAMPSTONE: a block with crisp arrises and a drag-tooled face (vertical 2 px drags in places); used for quoins, arches, sills, copings
export function dressed(T, x, y, w, h, o = {}) { const R = o.R ?? FS, b = o.b ?? 3, sd = o.seed ?? 5; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + (o.off ?? 0);
  if (j === 0) t += 1; else if (i === w - 1) t += 1; if (j === h - 1) t -= 1; else if (i === 0) t -= 1; if (j > 0 && j < h - 1 && i > 0 && i < w - 1 && hash(Math.floor((x + i) / 2), Math.floor((y + j) / 3), sd) > 0.9) t -= 1; T.px(x + i, y + j, at(R, t)); } }
// a joint line round a dressed block (1 px, dark)
export function jointBox(T, x, y, w, h, c = FS[1]) { T.hline(x, x + w - 1, y + h - 1, c); T.vline(x, y, y + h - 1, c); }

// ---- an ARCH of dressed voussoirs: a semicircle (or o.seg: segmental) between the intrados ri and the extrados ro over the springing line ys, an odd number
// of voussoirs with radial joints, a keystone that stands proud by o.key px, lit on the right half and along the upper arris. Returns nothing; draw the walling first.
export function arch(T, cx, ys, ri, ro, o = {}) { const R = o.R ?? FS, b = o.b ?? 3, rm = (ri + ro) / 2, n = o.n ?? Math.max(5, 2 * Math.round(Math.PI * rm / (o.vw ?? 10) / 2) + 1), kp = o.key ?? 2, sd = o.seed ?? 3;
  const dth = Math.PI / n; for (let y = Math.floor(ys - ro - kp - 1); y < ys; y++) for (let x = Math.floor(cx - ro - 1); x <= Math.ceil(cx + ro + 1); x++) { const dx = x + 0.5 - cx, dy = ys - (y + 0.5), r = Math.hypot(dx, dy); if (dy < 0) continue;
    const th = Math.atan2(dy, dx), k = Math.min(n - 1, Math.floor(th / dth)), key = k === (n - 1) / 2, rout = ro + (key ? kp : 0); if (r < ri || r > rout) continue;
    const pos = (th - k * dth) / dth, jt = Math.min(pos, 1 - pos) * rm * dth; if (jt < 0.6 && !(key && r > ro)) { T.px(x, y, at(R, 1)); continue; }
    let t = b + (hash(k, 1, sd) > 0.7 ? 0.5 : hash(k, 1, sd) < 0.2 ? -0.5 : 0); const side = Math.cos(th); if (r > rout - 1.2) t += side > -0.3 ? 1 : 0; else if (r < ri + 1.2) t += side < 0 ? 0.6 : -1; else if (pos > 0.82) t += 0.6; else if (pos < 0.12) t -= 0.6;
    T.px(x, y, at(R, t)); } }
// an IMPOST: the moulded block the arch springs from, proud of the jamb by 2 px, lit top, shadow line under it on the wall
export function impost(T, x, y, w, o = {}) { const R = o.R ?? FS, b = o.b ?? 3; for (let i = -2; i < w + 2; i++) { T.px(x + i, y, at(R, b + 1)); T.px(x + i, y + 1, at(R, b + (i === w + 1 ? 1 : 0))); T.px(x + i, y + 2, at(R, b - 1)); T.px(x + i, y + 3, at(R, b - 1 - (i < 0 || i >= w ? 1 : 0))); } T.hline(x - 2, x + w + 1, y + 4, Hl[1]); }
// a hole shape: a round- (or segment-) headed opening: half-width hw, springing ys, foot yb
export const archHole = (cx, ys, hw, yb, kind = 'round') => (x, y) => { const dx = Math.abs(x + 0.5 - cx); if (dx > hw || y >= yb) return false; if (y >= ys) return true; const dy = ys - (y + 0.5);
  if (kind === 'round') return dx * dx + dy * dy <= hw * hw; if (kind === 'segment') { const Rr = hw * 1.6, c = Rr - hw * 0.62; return dx * dx + (dy + c) ** 2 <= Rr * Rr; } return false; };
export const rectHole = (x0, y0, w, h) => (x, y) => x >= x0 && x < x0 + w && y >= y0 && y < y0 + h;
// fill an opening: the dark beyond (o.fill(x, y, e) may paint a deeper view), a SOFFIT shadow under the head, a lit sliver of the LEFT reveal (it faces the light)
export function opening(T, inside, bx0, by0, bx1, by1, o = {}) { const rv = o.reveal ?? 2; for (let y = by0; y < by1; y++) for (let x = bx0; x < bx1; x++) { if (!inside(x, y)) continue; let e = 'in';
  if (!inside(x, y - 1) || !inside(x, y - 2)) e = 'soffit'; else { for (let k = 1; k <= rv; k++) if (!inside(x - k, y)) { e = 'reveal'; break; } }
  const c = o.fill ? o.fill(x, y, e) : e === 'soffit' ? Dp[0] : e === 'reveal' ? at(o.R ?? GR, (o.rb ?? 2)) : Dp[0]; if (c) T.px(x, y, c); } }

// ---- heavy ROUND BARS (3 px, pitch 7..8) from a stone sill up to the head (head(x) gives the top of each bar: a lintel row or an arch's intrados), flat
// CROSS-STRAPS through them with a RUST COLLAR on every bar where they cross, rivets, sockets leaded into the stone with a rust weep below the sill
export function bars(T, x0, x1, head, yb, o = {}) { const bw = o.bw ?? 3, p = o.pitch ?? 7, R = o.R ?? Ir, b = o.b ?? 2, sd = o.seed ?? 9, n = Math.max(1, Math.round((x1 - x0 - bw) / p)), pp = (x1 - x0 - bw) / n, xs = [];
  for (let i = 0; i <= n; i++) xs.push(Math.round(x0 + i * pp));
  const straps = o.straps ?? [0.36, 0.7], bent = o.bent || {};
  for (const [i, bx] of xs.entries()) { const yt = Math.round(head(bx + bw / 2)), rustY = yb - 10 - Math.floor(hash(i, 1, sd) * 10), gone = bent[i] === 'gone'; if (gone) continue;
    for (let y = yt; y < yb; y++) { const dxb = bent[i] ? Math.round(bent[i] * Math.sin(cl((y - yt) / (yb - yt), 0, 1) * Math.PI)) : 0;
      for (let k = 0; k < bw; k++) { const u = (k + 0.5) / bw; let t = b + (u < 0.34 ? -1 : u < 0.67 ? 0 : 1); let c = at(R, t);
        if (y > rustY && hash(Math.floor(y / 3), i, sd + 2) > 0.45) c = at(Ru, t - 1); if (k === bw - 1 && hash(Math.floor(y / 4), i, sd + 3) > 0.84) c = at(R, b + 2);
        T.px(bx + k + dxb, y, c); } }
    T.px(bx - 1, yb - 1, Dp[0]); T.px(bx + bw, yb - 1, Dp[0]); for (let k = 0; k < bw; k++) T.px(bx + k, yb, at(Ru, 1)); if (hash(i, 4, sd) > 0.4) for (let y = yb + 1; y < yb + 3 + Math.floor(hash(i, 5, sd) * 5); y++) { const c = T.get(bx + 1, y); if (c >>> 24) T.px(bx + 1, y, at(Ru, 1)); } }
  for (const s of straps) { const sy = Math.round(yb - (yb - head((x0 + x1) / 2)) * s); for (let x = x0 - 1; x <= x1; x++) { if (sy < head(x) + 2) continue; T.px(x, sy, at(R, b + 1)); T.px(x, sy + 1, at(R, b)); T.px(x, sy + 2, at(R, b - 1)); }
    for (const [i, bx] of xs.entries()) { if (bent[i] === 'gone' || sy < head(bx) + 2) continue; const rc = hash(i, 9, sd) > 0.3; for (let k = -1; k <= bw; k++) { T.px(bx + k, sy - 1, rc ? at(Ru, k === bw ? 3 : 2) : at(R, b + 1)); T.px(bx + k, sy + 3, rc ? at(Ru, 1) : at(R, b - 1)); }
      T.px(bx + bw - 1, sy + 1, at(R, b + 2)); } }
  return xs; }

// ---- STRAW: a drift of short stalks (3..6 px strokes at shallow angles) over a dark bed; its crest lit, the deeper stalks a step down; h the drift's height
export function straw(T, x0, x1, yb, h, o = {}) { const sd = o.seed ?? 4, R = o.R ?? SW, b = o.b ?? 2, M = o.mask, top = (x) => yb - Math.round(h * (0.35 + 0.65 * pn(x, 0, 16, 1, sd))) - (o.mound ? Math.round(o.mound(x)) : 0);
  for (let x = x0; x < x1; x++) { const t0 = top(x); for (let y = t0 + 1; y < yb; y++) if (!M || M(x, y)) T.px(x, y, at(R, b - 1.4 + (hash(x >> 1, y >> 1, sd) > 0.85 ? 0.6 : 0))); }
  const n = Math.round((x1 - x0) * h * (o.dens ?? 0.22)); for (let i = 0; i < n; i++) { const x = x0 + hash(i, 1, sd) * (x1 - x0), t0 = top(Math.floor(x)), y = t0 + Math.floor(Math.pow(hash(i, 2, sd), 1.6) * (yb - t0)), l = 3 + Math.floor(hash(i, 3, sd) * 4), s = (hash(i, 4, sd) - 0.5) * 1.2, dir = hash(i, 5, sd) > 0.5 ? 1 : -1;
    const depth = (y - t0) / Math.max(1, yb - t0), tv = b + (depth < 0.2 ? 1 : depth < 0.5 ? 0 : -1);
    for (let k = 0; k < l; k++) { const px = Math.round(x + k * dir), py = Math.round(y + k * s); if (py >= yb || (M && !M(px, py))) continue; T.px(px, py, at(R, tv + (k === 0 && depth < 0.3 ? 0.6 : 0))); } } }

// ---- BOULDERS SET IN CLAY (the bear-pit revetment): rough courses of rounded stones of varied size, each banded like a lump (lit cap upper right, a shadow
// foot), clay packed between; o.period wraps; o.claws scores some
export function boulders(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 6, R = o.R ?? GR, b = o.b ?? 3, per = o.period, M = o.mask, ok = (x, y) => y >= y0 && y < y1 && (per || (x >= x0 && x < x1)) && (!M || M(x, y));
  for (let y = y0; y < y1; y++) for (let x = per ? 0 : x0; x < (per ? per : x1); x++) if (ok(x, y)) T.px(x, y, at(CY, 1 + (hash(x >> 1, y >> 1, sd) > 0.82 ? -1 : 0) + (pn(x, y, 32, 16, sd) > 0.7 ? 0.6 : 0)));
  const ch = o.ch ?? 14; let row = 0;
  for (let yb = y1; yb > y0 - ch; yb -= ch - 2, row++) { let x = (per ? 0 : x0) - Math.floor(hash(row, 1, sd) * 14); const end = per ? x + per : x1 + 8;
    while (x < end) { let w = 12 + Math.floor(hash(x, row, sd + 1) * 16); if (per && end - (x + w) < 10) w = end - x; const h = ch - 1 + Math.floor((hash(x, row, sd + 2) - 0.5) * 5), cx = x + w / 2, cy = yb - h / 2 - 1, rx = w / 2 - 0.5, ry = h / 2;
      const bv = b + (hash(x, row, sd + 3) > 0.8 ? 0.6 : hash(x, row, sd + 3) < 0.2 ? -0.6 : 0) + (pn(cx, cy, 128, 48, sd + 4) - 0.5) * 1.2, sq = 2.2 + hash(x, row, sd + 5) * 1.6;
      for (let yy = Math.floor(cy - ry); yy <= Math.ceil(cy + ry); yy++) for (let xx = Math.floor(cx - rx); xx <= Math.ceil(cx + rx); xx++) { const u = (xx + 0.5 - cx) / rx, v = (yy + 0.5 - cy) / ry, d = Math.pow(Math.abs(u), sq) + Math.pow(Math.abs(v), sq); if (d > 1 || !ok(xx, yy)) continue;
        const nz = Math.sqrt(Math.max(0, 1 - d)), l = u * 0.55 - v * 0.65 + nz * 0.45; let t = bv + (l > 0.62 ? 1 : l > 0.12 ? 0 : l > -0.35 ? -1 : -1.6); if (d > 0.8 && v > 0.2) t = bv - 1.6;
        if (hash(xx >> 1, yy >> 1, sd + 6) > 0.9 && d < 0.6) t -= 0.7; T.px(xx, yy, at(R, t)); }
      x += w + 1 + Math.floor(hash(x, row, sd + 7) * 3); } }
  if (o.claws) claws(T, per ? 0 : x0, per ? per : x1, y1, { density: o.claws, seed: sd + 70, lo: o.clawLo ?? 8, hi: o.clawHi ?? 90, mask: ok, big: true, per }); }

// ---- KNOTTED NETTING: a diamond lattice of 1 px twine at pitch p (front twine lit, back twine a step down and offset), 2 px knots, sagging by sag(x) px
export function net(T, inside, x0, y0, x1, y1, o = {}) { const p = o.p ?? 6, R = o.R ?? Wd, b = o.b ?? 2, sag = o.sag ?? (() => 0), back = o.back !== false;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!inside(x, y)) continue; const yy = y - Math.round(sag(x));
    const a1 = pmod(x + yy, p), a2 = pmod(x - yy, p); if (a1 === 0 && a2 === 0) { T.px(x, y, at(R, b + 1)); T.px(x + 1, y, at(R, b + 1)); continue; }
    if (a1 === 0 || a2 === 0) { T.px(x, y, at(R, b + (a1 === 0 ? 0 : -0.4))); continue; }
    if (back) { const c1 = pmod(x + yy + (p >> 1), p), c2 = pmod(x - yy + (p >> 1), p); if (c1 === 0 || c2 === 0) T.px(x, y, at(R, b - 1)); } } }

// ---- TIMBER: a squared beam (horizontal) or post (vertical) with grain along it, checks, the odd knot; a peg where it is jointed
export const beam = (T, x0, x1, y, h, o = {}) => member(T, x0, y + h / 2, x1, y + h / 2, h, o.R ?? Wd, o.b ?? 2.6, { grain: true, seed: o.seed ?? 3, tone: o.tone });
export const post = (T, x, y0, y1, w, o = {}) => member(T, x + w / 2, y0, x + w / 2, y1, w, o.R ?? Wd, o.b ?? 2.4, { grain: true, seed: o.seed ?? 5, tone: o.tone });
export function peg(T, x, y, o = {}) { T.px(x, y, at(Wd, (o.b ?? 2) + 1)); T.px(x + 1, y, at(Wd, (o.b ?? 2))); T.px(x, y + 1, at(Wd, (o.b ?? 2) - 1)); T.px(x + 1, y + 1, at(Wd, (o.b ?? 2) - 1)); }
// gnaw marks along a timber edge: little scalloped bites (2..3 px) with pale torn fibre at their lips
export function gnaw(T, x0, x1, y, o = {}) { const sd = o.seed ?? 8, dir = o.dir ?? 1; for (let x = x0, i = 0; x < x1; i++) { const w = 2 + Math.floor(hash(i, 1, sd) * 2), d = 1 + Math.floor(hash(i, 2, sd) * 2);
  if (hash(i, 3, sd) > 0.35) for (let k = 0; k < w; k++) { const dd = k === 0 || k === w - 1 ? d - 1 : d; for (let j = 0; j < dd; j++) T.px(x + k, y + j * dir, Dp[0]); T.px(x + k, y + dd * dir, at(Wd, 3)); } x += w + 1 + Math.floor(hash(i, 4, sd) * 4); } }

// ---- a NAME BOARD on two nails: a small plank with worn brush strokes (never letters), a dark lower edge
export function nameBoard(T, cx, y, w = 22, o = {}) { const x = Math.round(cx - w / 2), sd = o.seed ?? 2; box(T, x, y, w, 7, Wd, o.b ?? 2.4);
  // its name is long gone: a painted field (a ruled ochre border round a darker ground) flaked back to the wood in two or three patches, a split, two nails
  for (let i = 2; i < w - 2; i++) for (let j = 2; j < 5; j++) T.px(x + i, y + j, at(Rb, j === 2 ? 1.4 : 1)); for (let i = 1; i < w - 1; i++) { T.px(x + i, y + 1, at(Rb, 2.4)); T.px(x + i, y + 5, at(Rb, 1.6)); }
  for (let k = 0; k < 3; k++) { const fx = x + 3 + Math.floor(hash(k, 1, sd) * (w - 8)), fw = 2 + Math.floor(hash(k, 2, sd) * 4); for (let i = 0; i < fw; i++) for (let j = 1; j < 4; j++) if (j < 3 || i > 0) T.px(fx + i, y + j + (k % 2), at(Wd, (o.b ?? 2.4) + (j === 1 ? 0.6 : 0))); }
  if (w > 16) { const sx = x + Math.floor(w * (0.3 + hash(1, 3, sd) * 0.4)); T.px(sx, y + 4, at(Wd, 1)); T.px(sx + 1, y + 5, at(Wd, 1)); T.px(sx + 1, y + 6, at(Wd, 1)); }
  T.px(x + 1, y + 3, Ir[3]); T.px(x + w - 2, y + 3, Ir[3]); T.hline(x, x + w - 1, y + 7, Hl[1]); }
// a dim LANTERN on an iron bracket (far: dull panes, no glow; o.lit warms the panes a little): hood, cage of four bars, panes, drip ring
export function lantern(T, x, y, o = {}) { const lit_ = o.lit, R = Ir; T.rect(x - 2, y, 5, 1, at(R, 2)); T.rect(x - 3, y + 1, 7, 1, at(R, 3)); T.rect(x - 3, y + 2, 7, 1, at(R, 1));
  for (let j = 3; j < 11; j++) for (let i = -3; i <= 3; i++) { const edge = i === -3 || i === 3 || i === 0; T.px(x + i, y + j, edge ? at(R, i === 3 ? 3 : 1) : lit_ ? at(Wd, j > 7 ? 4 : 3) : at(Dp, j > 7 ? 2 : 1)); }
  T.rect(x - 3, y + 11, 7, 1, at(R, 2)); T.rect(x - 1, y + 12, 3, 1, at(R, 1)); }

// ---- the castle's device: a BELL side-on (crown and canons, shoulder, waist, a flared lip, the clapper under it), bronze banded light right, a dull patina
export function bell(T, cx, yt, h, o = {}) { const R = o.R ?? Bz, b = o.b ?? 3, sst = (a, c, q) => { const t = cl((q - a) / (c - a), 0, 1); return t * t * (3 - 2 * t); };
  const prof = (q) => h * (0.2 + 0.11 * sst(0, 0.16, q) + 0.03 * q + 0.19 * Math.pow(cl((q - 0.6) / 0.4, 0, 1), 2));
  for (let j = 0; j < h; j++) { const q = j / (h - 1), hw = prof(q); for (let x = Math.floor(cx - hw); x <= Math.ceil(cx + hw - 1); x++) { const u = (x + 0.5 - cx) / hw; if (Math.abs(u) > 1) continue; let t = b + (u > 0.5 ? 1 : u > 0.05 ? 0.4 : u < -0.55 ? -1 : 0);
    if (j === 0) t += 1; if (q > 0.84 && q < 0.92) t += 1; if (j === h - 1) t -= 1; if (o.patina && q > 0.2 && q < 0.8 && hash(x >> 1, j >> 1, 3) > 0.8) { T.px(x, yt + j, at(Vg, 0)); continue; } T.px(x, yt + j, at(R, t)); } }
  const cw = Math.max(2, Math.round(h * 0.2)); T.rect(Math.round(cx - cw / 2), yt - 2, cw, 2, at(R, b - 1)); T.px(Math.round(cx + cw / 2) - 1, yt - 2, at(R, b + 1));
  T.rect(Math.round(cx) - 1, yt + h, 2, Math.max(2, Math.round(h * 0.14)), at(Ir, 2)); }

// =================================================================================================================================================================
// LANDMARKS (one design each, shared by the bgobj and the strips)
// =================================================================================================================================================================
// ---- THE BIG-TOP: a round top on one KING POLE, seen side-on. The canvas is a surface of revolution: its panels are meridians, so a seam at azimuth phi stands at
// x = cx + r(y) cos(phi): wide in the middle, crowding toward both limbs (a true side view, never 3/4). Dull red and ochre panels alternate, each bellied between
// its laced seams; the roof sags concave from the bale ring to the quarter-pole ring and again to the eave; a scalloped VALANCE; a striped SIDEWALL with its
// mud skirt; GUY ROPES from the eave out to stakes (radial: splayed at the limbs, upright in the middle); the king pole over the bale ring with a bell finial and
// one pennant streaming LEFT (the wing's wind is from the right). o.door: the front entrance with its flaps tied back.
export function bigTop(T, cx, yb, o = {}) { const R = o.R ?? 176, rq = o.rq ?? Math.round(R * 0.58), rb = o.rb ?? 7, hE = o.hE ?? 72, hQ = o.hQ ?? 150, hP = o.hP ?? 232, n = o.n ?? 28, sd = o.seed ?? 5;
  const sagA = o.sagA ?? 13, sagB = o.sagB ?? 7, yE = yb - hE, dP = 2 * Math.PI / n, ph0 = o.ph0 ?? dP * 0.5, b = o.b ?? 2;
  const prof = (r) => { if (r <= rb) return yb - hP; if (r <= rq) { const t = (r - rb) / (rq - rb); return yb - hP + (hP - hQ) * t + sagA * Math.sin(Math.PI * t); } const t = (r - rq) / (R - rq); return yb - hQ + (hQ - hE) * t + sagB * Math.sin(Math.PI * t); };
  const rOf = new Float32Array(hP + 2); { let r = rb; for (let y = yb - hP; y <= yE; y++) { while (r < R && prof(r + 0.05) < y + 0.5) r += 0.05; rOf[y - (yb - hP)] = r; } }
  const slope = (r) => (prof(Math.min(R, r + 0.5)) - prof(Math.max(rb, r - 0.5)));
  const panel = (phi) => { const q = (phi - ph0) / dP, k = Math.floor(q); return { k: pmod(k, n), f: q - k }; };
  const col = (k, t) => (k % 2 ? at(CO, t + 0.4) : at(CR, Math.min(3, t)));
  const light = (nx, ny, nz) => nx * 0.55 + ny * 0.62 + nz * 0.56;
  const band = (I) => (I > 0.86 ? 1 : I > 0.6 ? 0 : I > 0.36 ? -1 : -2);
  // patches and a tear (by panel and height band)
  const patch = (k, y) => { const yy = y - (yb - hP), bnd = Math.floor(yy / 22); return hash(k, bnd, sd + 3) > 0.95 && yy > 30 ? (yy % 22 === 0 ? 2 : 1) : 0; };
  // ROOF
  for (let y = yb - hP; y < yE; y++) { const r = rOf[y - (yb - hP)], s = slope(r), nr = s / Math.hypot(1, s), nh = 1 / Math.hypot(1, s);
    for (let x = Math.ceil(cx - r - 0.5); x <= Math.floor(cx + r - 0.5); x++) { const c = cl((x + 0.5 - cx) / r, -1, 1), phi = Math.acos(c), sn = Math.sin(phi), { k, f } = panel(phi);
      const seamD = Math.min(f, 1 - f) * dP * r * sn, pt = patch(k, y); let I = light(nr * c, nh, nr * sn) + (f < 0.42 ? 0.12 : f > 0.72 ? -0.14 : 0);
      let t = b + band(I) - (pt ? 1 : 0) + (pt === 2 ? 2 : 0); if (seamD < 0.75) { T.px(x, y, (y + k) % 3 === 0 && c > -0.6 ? at(Wd, 3) : at(k % 2 ? CO : CR, t - 1)); continue; }
      T.px(x, y, col(k, t)); } }
  // rain has stained the canvas down a few seams from the bale ring: a darker run either side of the seam, fading out down the roof
  for (let k = 0; k < n; k++) { if (hash(k, 1, sd + 7) > 0.3) continue; const phi = ph0 + k * dP + dP * 0.08; if (phi > Math.PI) continue; const len = 30 + hash(k, 2, sd + 7) * 70;
    for (let y = yb - hP + 4; y < yb - hP + len; y++) { const r = rOf[y - (yb - hP)], x = Math.round(cx + r * Math.cos(phi)); for (const dx of [0, 1]) { const c = T.get(x + dx, y); if (c >>> 24) T.px(x + dx, y, lit(c, -1)); } } }
  // the limbs: a dark line where the canvas turns away on the left, a lit lip on the right
  for (let y = yb - hP; y < yE; y++) { const r = rOf[y - (yb - hP)]; T.px(Math.ceil(cx - r - 0.5), y, at(CR, 1)); T.px(Math.floor(cx + r - 0.5), y, at(CO, 3)); }
  // VALANCE: a scalloped skirt per panel round the eave, colours opposite to the roof's
  for (let x = Math.round(cx - R); x < cx + R; x++) { const c = cl((x + 0.5 - cx) / R, -1, 1), phi = Math.acos(c), sn = Math.sin(phi), { k, f } = panel(phi), bot = yE + 5 + Math.round(3 * Math.sin(Math.PI * f));
    for (let y = yE; y < bot; y++) { const I = light(c * 0.98, 0.15, sn * 0.98); let t = b + band(I + 0.15) + (y === yE ? 1 : 0); T.px(x, y, col(k + 1, t)); }
    T.px(x, bot, at(Dp, 0)); }
  T.hline(Math.round(cx - R), Math.round(cx + R) - 1, yE, at(Wd, 3));                                                       // the eave rope
  // SIDEWALL: vertical stripes on the same seams, banded by how each faces the light; a mud skirt at the foot
  for (let x = Math.round(cx - R); x < cx + R; x++) { const c = cl((x + 0.5 - cx) / R, -1, 1), phi = Math.acos(c), sn = Math.sin(phi), { k, f } = panel(phi), seamD = Math.min(f, 1 - f) * dP * R * sn;
    for (let y = yE + 1; y < yb; y++) { if (T.a(x, y) && y <= yE + 8) { const cc = T.get(x, y); if (cc === Dp[0] || (cc >>> 24 && y < yE + 5)) continue; }
      let t = b - 0.4 + band(light(c, 0, sn) + (f < 0.45 ? 0.08 : -0.08)); if (y <= yE + 9) t -= 1; if (y > yb - 7 - Math.round(pn(x, 0, 16, 1, sd) * 4)) { T.px(x, y, at(Dt, 1 + (hash(x >> 1, y >> 1, sd) > 0.7 ? 1 : 0))); continue; }
      T.px(x, y, seamD < 0.7 ? at(k % 2 ? CO : CR, t - 1) : col(k, t)); } }
  // the front ENTRANCE: an opening 44 x 72 with its flaps tied back to either side, a dim view in
  if (o.door !== false) { const dw = 22, dh = 72, dy = yb - dh; for (let y = dy; y < yb; y++) for (let x = cx - dw; x < cx + dw; x++) { const e = y < dy + 3 ? 0 : x < cx - dw + 2 ? 1 : 0; T.px(x, y, e ? at(Hl, 1) : y > yb - 10 ? at(SA, 0) : Dp[0]); }
    for (const sgn of [-1, 1]) { const x0 = cx + sgn * dw; for (let y = dy; y < yb; y++) { const q = (y - dy) / dh, w = Math.round(9 * (q < 0.45 ? q / 0.45 : 1 - (q - 0.45) / 0.55 * 0.65)); for (let i = 0; i < w; i++) { const x = x0 + sgn * i; T.px(x, y, col(sgn < 0 ? 1 : 0, b + (sgn > 0 ? 0 : -1) + (i === w - 1 ? (sgn > 0 ? 1 : -1) : 0))); } }
      rope(T, x0, dy + Math.round(dh * 0.45), x0 + sgn * 10, dy + Math.round(dh * 0.45), 0, { b: 3 }); }
    // the porch valance over the door
    for (let x = cx - dw - 4; x < cx + dw + 4; x++) { const f = pmod(x - (cx - dw - 4), 8) / 8, bot = dy - 1 + Math.round(3 * Math.sin(Math.PI * f)); for (let y = dy - 5; y <= bot; y++) T.px(x, y, at(CR, b + (y === dy - 5 ? 1 : 0))); T.px(x, bot + 1, Dp[0]); } }
  // GUY ROPES and stakes: radial from the eave out to the ground
  for (let k = 0; k < n; k += 1) { const phi = ph0 + k * dP; if (phi > Math.PI || (k % 2)) continue; const c = Math.cos(phi), xe = cx + R * c, xs = cx + (R + (o.guy ?? 30)) * c;
    if (o.door !== false && Math.abs(xe - cx) < 34) continue; const sp = Math.round(xe + (c > 0 ? -1 : 0)); for (let y = yE - 3; y < yb; y++) { T.px(sp, y, at(Wd, 1)); T.px(sp + 1, y, at(Wd, c > -0.2 ? 3 : 2)); }
    rope(T, xe, yE - 2, xs, yb - 3, 2, { b: 2 }); T.rect(Math.round(xs) - 1, yb - 4, 2, 4, at(Wd, 1)); T.px(Math.round(xs), yb - 4, at(Wd, 3)); }
  // the BALE RING, the king pole above it, its bell finial and the pennant
  const yP = yb - hP, kp = o.kp ?? 44; for (let x = cx - rb - 2; x <= cx + rb + 2; x++) { T.px(x, yP - 1, at(Ir, 3)); T.px(x, yP, at(Ir, 2)); T.px(x, yP + 1, at(Ir, 1)); }
  cylV(T, cx - 2, yP - kp, yP - 1, 5, Wd, 2.4); for (let y = yP - kp + 6; y < yP - 2; y += 12) { T.hline(cx - 2, cx + 2, y, at(Ir, 2)); T.px(cx + 2, y, at(Ir, 3)); }
  bell(T, cx, yP - kp - 8, 7, { b: 2.5 }); T.vline(cx, yP - kp - 16, yP - kp - 10, at(Ir, 2));
  if (o.flag !== false) { const fy = yP - kp + 2; for (let i = 0; i < 30; i++) { const w = Math.round(9 * (1 - i / 32)), wav = Math.round(2 * Math.sin(i / 5)); for (let j = 0; j < w; j++) T.px(cx - 3 - i, fy + j + wav - Math.floor(w / 2) + 4, at(CR, 2.6 + (j === 0 ? 1 : j === w - 1 ? -1 : 0) + (((i + 2) >> 3) % 2 ? -0.6 : 0))); } }
  return { yE, yP, R, prof, rOf }; }

// ---- QUOINS: a dressed jamb of alternating long and short blocks in the 8 px courses (the long ones run into the walling); side -1 left jamb, +1 right
export function quoins(T, x, y0, yb, side, o = {}) { const sd = o.seed ?? 4, ch = 8, b = o.b ?? 2.8; for (let r = 0; yb - (r + 1) * ch >= y0 - 1; r++) { const yt = Math.max(y0, yb - (r + 1) * ch), hh = yb - r * ch - yt, w = (r % 2 ? o.short ?? 7 : o.long ?? 12) + (hash(r, 1, sd) > 0.7 ? 1 : 0);
  const bx = side < 0 ? x - w : x; dressed(T, bx, yt, w, hh, { b: b + (hash(r, 2, sd) > 0.75 ? 0.5 : 0), seed: sd + r }); jointBox(T, bx, yt, w, hh); } }

// ---- a CAGE ALCOVE in the walling (one design: the cage row, the cage block, the far court): an arched (or o.head 'flat': lintelled) opening with quoined jambs,
// a voussoir arch on imposts, a kerb sill; heavy bars with their straps and collars, a FEED HATCH low in them; a NAME BOARD over the head; inside, the dark, a
// faint back wall, straw, a trough or a gnawed bone, a tether ring. Returns the opening's box.
export function cageAlcove(T, cx, yb, w, h, o = {}) { const hw = Math.floor(w / 2), kerb = o.kerb ?? 6, ys = o.head === 'flat' ? yb - h : yb - h + hw, ri = hw, ro = hw + (o.ring ?? 9), sd = o.seed ?? 7, yk = yb - kerb;
  const ins = o.head === 'flat' ? rectHole(cx - hw, yb - h, 2 * hw, h - kerb) : archHole(cx, ys, hw, yk);
  const top = o.head === 'flat' ? yb - h : ys - hw;
  T.clip(ins, () => { grit(T, cx - hw, top, cx + hw, yk, { ref: yk, b: o.inB ?? 1.1, seed: sd + 1, mix: 0, bmin: 18, bmax: 40 });
    if (o.ring2 !== false) ringIron(T, cx + Math.round(hw * 0.45), yk - 26, 2, { b: 1.4 });
    straw(T, cx - hw, cx + hw, yk, o.straw ?? 9, { seed: sd + 2, b: 1.6, mask: ins });
    if (o.trough) { const tx = cx - hw + 6; box(T, tx, yk - 7, 16, 7, FS, 1.6); T.hline(tx + 1, tx + 14, yk - 6, at(Wt, 2)); }
    if (o.bone) { const bx = cx + Math.round(hw * 0.2); T.hline(bx, bx + 6, yk - 2, Bn[1]); T.px(bx - 1, yk - 3, Bn[1]); T.px(bx - 1, yk - 2, Bn[0]); T.px(bx + 7, yk - 3, Bn[2]); T.px(bx + 7, yk - 2, Bn[1]); T.hline(bx, bx + 6, yk - 1, Bn[0]); } });
  for (let y = top; y < yk; y++) for (let x = cx - hw; x < cx + hw; x++) { if (!ins(x, y)) continue; if (!ins(x, y - 1) || !ins(x, y - 2)) T.px(x, y, Dp[0]); else if (!ins(x - 1, y) || !ins(x - 2, y)) T.px(x, y, at(GR, 2)); else if (!ins(x - 3, y)) T.px(x, y, at(GR, 1)); }
  const jt = o.head === 'flat' ? yb - h : ys; quoins(T, cx - hw, jt, yk, -1, { seed: sd + 3 }); quoins(T, cx + hw, jt, yk, 1, { seed: sd + 4 });
  dressed(T, cx - hw - 13, yk, 2 * hw + 26, kerb, { b: 2.6, seed: sd + 5 }); T.hline(cx - hw - 13, cx + hw + 12, yk, at(FS, 4));
  if (o.head === 'flat') { dressed(T, cx - hw - 12, yb - h - 10, 2 * hw + 24, 10, { b: 3, seed: sd + 6 }); jointBox(T, cx - hw - 12, yb - h - 10, 2 * hw + 24, 10); T.hline(cx - hw, cx + hw - 1, yb - h, Dp[0]); }
  else { arch(T, cx, ys, ri, ro, { seed: sd + 6, b: 2.8 }); impost(T, cx - hw - 12, ys, 12); impost(T, cx + hw, ys, 12); }
  const head = o.head === 'flat' ? () => yb - h + 1 : (x) => ys - Math.sqrt(Math.max(0, hw * hw - (x - cx) ** 2)) + 1;
  const xs = o.nobars ? [] : bars(T, cx - hw + 2, cx + hw - 2, head, yk, { seed: sd + 7, bent: o.bent, straps: o.straps });
  if (o.hatch !== false && xs.length > 4) { const i0 = Math.floor(xs.length / 2) - 1, hx0 = xs[i0] - 1, hx1 = xs[i0 + 2] + 4, hy = yk - 18; for (let x = hx0; x <= hx1; x++) { T.px(x, hy, at(Ir, 3)); T.px(x, hy + 1, at(Ir, 1)); }
    for (const x of [hx0, hx1]) for (let y = hy; y < yk; y++) { T.px(x, y, at(Ir, x === hx1 ? 3 : 2)); } T.rect(hx1 + 1, hy + 6, 2, 3, at(Ru, 2)); T.px(hx1 + 1, hy + 6, at(Ru, 3)); }
  if (o.board !== false) nameBoard(T, cx, (o.head === 'flat' ? yb - h - 10 : ys - ro - 2) - 10, Math.min(28, 2 * hw - 4), { seed: sd + 8 });
  return { x0: cx - hw - 13, x1: cx + hw + 13, top: (o.head === 'flat' ? yb - h - 10 : ys - ro - 2) }; }

// ---- a KENNEL BAY (one design: the kennel runs and the kennel range): a low round-headed bay 40..56 wide in dressed stone, straw on its floor, a water bowl, a
// tether ring; across its front a run of iron PALINGS (2 px, pitch 6, 30 high) between a top and a bottom rail, on two stone stubs
export function kennelBay(T, cx, yb, w, h, o = {}) { const hw = Math.floor(w / 2), ys = yb - h + hw, sd = o.seed ?? 11, ins = archHole(cx, ys, hw, yb);
  T.clip(ins, () => { grit(T, cx - hw, ys - hw, cx + hw, yb, { ref: yb, b: 1, seed: sd, mix: 0 }); straw(T, cx - hw, cx + hw, yb, o.straw ?? 7, { seed: sd + 1, b: 1.7, mask: ins });
    ringIron(T, cx - Math.round(hw * 0.5), yb - 22, 2, { b: 1.3 }); if (o.bowl !== false) { const bx = cx + Math.round(hw * 0.3); T.hline(bx - 3, bx + 3, yb - 4, at(Ir, 2)); T.hline(bx - 2, bx + 2, yb - 3, at(Ir, 1)); T.hline(bx - 2, bx + 2, yb - 4, at(Wt, 2)); T.px(bx + 3, yb - 4, at(Ir, 3)); } });
  for (let y = ys - hw; y < yb; y++) for (let x = cx - hw; x < cx + hw; x++) { if (!ins(x, y)) continue; if (!ins(x, y - 1) || !ins(x, y - 2)) T.px(x, y, Dp[0]); else if (!ins(x - 1, y)) T.px(x, y, at(GR, 2)); }
  arch(T, cx, ys, hw, hw + 7, { seed: sd + 2, b: 2.7, vw: 8 }); quoins(T, cx - hw, ys, yb, -1, { seed: sd + 3, long: 9, short: 6 }); quoins(T, cx + hw, ys, yb, 1, { seed: sd + 4, long: 9, short: 6 });
  if (o.palings !== false) { const ph = o.ph ?? 30, x0 = cx - hw - 4, x1 = cx + hw + 4; for (let x = x0 + 2; x < x1 - 1; x += 6) { cylV(T, x, yb - ph, yb, 2, Ir, 2); T.px(x, yb - ph - 1, at(Ir, 3)); T.px(x + 1, yb - ph - 2, at(Ir, 3)); }
    for (const ry of [yb - ph + 3, yb - 6]) { T.hline(x0, x1, ry, at(Ir, 3)); T.hline(x0, x1, ry + 1, at(Ir, 1)); } box(T, x0 - 4, yb - 10, 5, 10, FS, 2.4); box(T, x1, yb - 10, 5, 10, FS, 2.4); } }

// ---- THE FRESCO FRIEZE (one design: the fresco hall and its front): exotic beasts in procession painted flat on an OCHRE ground between ruled borders; each beast a
// flat local colour with a darker painted contour and one lit band along its back; FADED: the paint flaked away in patches to the plaster and, where it is worst,
// to the stone; damp has darkened its foot. Beasts face both ways; sizes differ. o.period wraps; o.list: [[kind, x, facing, scale?]]
const BEASTS = {
  elephant: [['e', 0, -22, 17, 12], ['e', 17, -26, 8, 8], ['e', 12, -26, 6, 9], ['s', 22, -24, 25, -10, 4], ['s', 25, -10, 23, -4, 3], ['s', 20, -20, 24, -18, 1], ['p', [[-14, -16], [-8, -16], [-8, 0], [-13, 0]]], ['p', [[-3, -14], [2, -14], [2, 0], [-3, 0]]], ['p', [[6, -14], [11, -14], [11, 0], [6, 0]]], ['p', [[12, -16], [16, -16], [16, 0], [12, 0]]], ['s', -17, -24, -20, -12, 1]],
  giraffe: [['e', 0, -30, 12, 7], ['p', [[6, -34], [10, -36], [21, -62], [17, -63]]], ['e', 21, -64, 5, 3], ['s', 19, -66, 18, -69, 1], ['s', 21, -66, 21, -69, 1], ['s', -9, -27, -9, 0, 2], ['s', -5, -26, -4, 0, 2], ['s', 5, -26, 6, 0, 2], ['s', 9, -27, 9, 0, 2], ['s', -12, -31, -15, -20, 1]],
  lion: [['e', 0, -13, 13, 6], ['e', 13, -16, 6, 7], ['e', 17, -14, 3, 3], ['s', -9, -10, -10, 0, 3], ['s', -4, -9, -3, 0, 2], ['s', 6, -9, 7, 0, 2], ['s', 10, -10, 11, 0, 3], ['s', -13, -14, -20, -7, 1], ['e', -20, -6, 2, 2]],
  camel: [['e', 0, -27, 13, 7], ['e', -3, -33, 7, 5], ['p', [[9, -30], [13, -28], [20, -42], [17, -44]]], ['e', 21, -43, 5, 3], ['s', -8, -22, -8, 0, 2], ['s', -4, -22, -3, 0, 2], ['s', 6, -22, 6, 0, 2], ['s', 10, -23, 10, 0, 2], ['s', -13, -28, -14, -20, 1]],
  ostrich: [['e', 0, -22, 9, 6], ['e', -6, -24, 6, 5], ['s', 6, -24, 9, -42, 2], ['e', 10, -43, 3, 2], ['s', 12, -43, 15, -42, 1], ['s', -1, -17, -3, 0, 2], ['s', 3, -17, 5, 0, 2]],
  bear: [['e', 0, -12, 13, 9], ['e', 13, -14, 6, 5], ['e', 18, -13, 3, 2], ['e', 11, -19, 2, 2], ['s', -9, -6, -9, 0, 4], ['s', -3, -6, -3, 0, 3], ['s', 6, -6, 6, 0, 3], ['s', 10, -6, 10, 0, 4]],
  // the CHIMERA (one design at every size): a lion side-on facing right (lean barrel, deep chest, mane, square muzzle, tufted haunch), a goat's neck rising from
  // the middle of its back with the head turned BACK (long face, beard, horns swept over the neck), the tail an S low behind that rears into a serpent's head
  chimera: [['e', -1, -15, 13, 5], ['e', 9, -15, 7, 7.5], ['e', -11, -16, 6, 6.5], ['e', 15, -21, 6.5, 9], ['e', 11, -27, 2.5, 2.5], ['e', 14, -30, 2.5, 2], ['e', 9, -21, 2.5, 3], ['e', 11, -14, 2.5, 2.5],
    ['e', 21, -22, 4.5, 4], ['p', [[22, -25], [28, -22], [28, -18], [22, -17]]],
    ['s', 13, -10, 13, 0, 4], ['s', 6, -10, 5, 0, 3], ['s', -12, -11, -9, -4, 4], ['s', -9, -4, -11, 0, 3], ['s', -6, -10, -4, 0, 3], ['e', 14, -1, 3, 1.5], ['e', 6, -1, 2.5, 1.5], ['e', -11, -1, 2.5, 1.5], ['e', -4, -1, 2.5, 1.5],
    ['p', [[-5, -19], [2, -19], [0, -31], [-4, -31]]], ['p', [[-1, -35], [1, -32], [-3, -29], [-9, -26], [-11, -28], [-5, -34]]], ['s', -8, -27, -9, -23, 1.5], ['s', -1, -33, 3, -31, 1.5], ['s', -1, -35, 2, -39, 2], ['s', 2, -39, 6, -39, 2], ['s', 6, -39, 8, -35, 1.5],
    ['s', -16, -16, -22, -12, 3], ['s', -22, -12, -27, -14, 3], ['s', -27, -14, -29, -21, 2.5], ['s', -29, -21, -27, -27, 2.5], ['p', [[-28, -27], [-26, -31], [-20, -30], [-19, -28], [-24, -26]]], ['s', -19, -29, -17, -29, 1]],
  zebu: [['e', 0, -18, 12, 7], ['e', -1, -25, 4, 3], ['e', 13, -18, 4, 5], ['s', 14, -22, 18, -25, 1], ['s', 12, -22, 11, -26, 1], ['s', -8, -13, -8, 0, 2], ['s', -4, -12, -3, 0, 2], ['s', 6, -12, 6, 0, 2], ['s', 9, -12, 9, 0, 2], ['s', -12, -19, -14, -10, 1]],
};
const BCOL = { elephant: [St, 2.2], giraffe: [Ru, 1.6], lion: [Ru, 1.2], camel: [Dt, 2.4], ostrich: [Hl, 2], bear: [Dt, 1.3], zebu: [Gb, 1.2] };
function beastMask(kind, s, flip) { const P = BEASTS[kind]; let x0 = 1e9, x1 = -1e9, y0 = 1e9; for (const p of P) { const xs = p[0] === 'e' ? [p[1] - p[3], p[1] + p[3]] : p[0] === 'p' ? p[1].map((q) => q[0]) : [p[1], p[3]], ys = p[0] === 'e' ? [p[2] - p[4]] : p[0] === 'p' ? p[1].map((q) => q[1]) : [p[2], p[4]]; x0 = Math.min(x0, ...xs); x1 = Math.max(x1, ...xs); y0 = Math.min(y0, ...ys); }
  const w = Math.ceil((x1 - x0 + 4) * s), h = Math.ceil((-y0 + 3) * s), M = new Cv(w, h), ox = -x0 * s + 2 * s, oy = h - 1, X = (x) => (flip ? w - 1 - (ox + x * s) : ox + x * s), ON = 0xff0000ff;
  for (const p of P) { if (p[0] === 'e') M.ell(X(p[1]), oy + p[2] * s, p[3] * s, p[4] * s, ON); else if (p[0] === 'p') M.poly(p[1].map(([x, y]) => [X(x), oy + y * s]), ON); else M.seg(X(p[1]), oy + p[2] * s, X(p[3]), oy + p[4] * s, Math.max(1, Math.round(p[5] * s)), ON); }
  return M; }
export function beast(T, kind, x, yb, o = {}) { const s = o.s ?? 1, M = beastMask(kind, s, o.flip), R = o.R ?? Gl, b = o.b ?? 1.5, x0 = Math.round(x - M.w / 2), y0 = yb - M.h + 1;
  for (let y = 0; y < M.h; y++) for (let xx = 0; xx < M.w; xx++) { if (!M.a(xx, y)) continue; const X = x0 + xx, Y = y0 + y; if (o.mask && !o.mask(X, Y)) continue;
    const edge = !M.a(xx - 1, y) || !M.a(xx + 1, y) || !M.a(xx, y + 1), back = !M.a(xx, y - 1) || !M.a(xx, y - 2);
    if (o.relief) { const t = b + (!M.a(xx, y - 1) || !M.a(xx + 1, y) ? 1 : !M.a(xx, y + 1) || !M.a(xx - 1, y) ? -1 : 0); T.px(X, Y, at(R, t)); if (!M.a(xx - 1, y + 1)) T.px(X - 1, Y + 1, at(o.Rs ?? GR, 1)); continue; }
    let c = edge ? at(o.Rc ?? Hl, 1) : back ? at(R, b + 1) : at(R, b);
    if (o.spots && !edge && !back && hash(Math.floor(X / 3), Math.floor(Y / 3), 5) > 0.62) c = at(R, b - 1); T.px(X, Y, c); } }
export function frieze(T, x0, x1, y0, h, o = {}) { const sd = o.seed ?? 21, per = o.period, X0 = per ? 0 : x0, X1 = per ? per : x1, gy = y0 + h - 5;
  for (let y = y0; y < y0 + h; y++) for (let x = X0; x < X1; x++) { const d = y - y0, e = y0 + h - 1 - y; let c = d < 3 || e < 3 ? at(Cp, 1 + (d === 0 ? 1 : 0)) : d === 3 || e === 3 ? Hl[1] : at(FR, 2 + (pn(x, y, 64, 16, sd) > 0.68 ? -0.6 : 0) + (pn(x, y, 32, 8, sd + 1) > 0.8 ? 0.6 : 0)); T.px(x, y, c); }
  const list = o.list ?? [['elephant', 40, 1], ['giraffe', 112, 1], ['lion', 178, 0], ['camel', 250, 1], ['ostrich', 318, 0], ['bear', 380, 1], ['zebu', 450, 0]], bs = o.s ?? 1;
  for (const [k, bx, f, sc] of list) { const [R, b] = BCOL[k]; beast(T, k, X0 + bx, gy, { s: sc ?? bs, flip: !f, R, b, spots: k === 'giraffe' }); }
  for (let x = X0; x < X1; x++) if (hash(x >> 3, 1, sd) > 0.3) T.px(x, gy + 1, at(Dt, 2));
  for (const px of o.palms ?? [80, 214, 286, 418]) palm(T, X0 + px, gy, Math.min(h - 10, 26), { seed: px });
  for (let y = y0; y < y0 + h; y++) for (let x = X0; x < X1; x++) { const f = pn(x, y, 32, 12, sd + 4) * 0.7 + pn(x, y, 8, 4, sd + 5) * 0.3, g = pn(x, y, 64, 24, sd + 6);
    const g2 = pn(x, y, 64, 24, sd + 6) * 0.75 + pn(x, y, 8, 4, sd + 8) * 0.25; if (g2 > (o.loss ?? 0.7)) { T.px(x, y, at(GR, g2 > (o.loss ?? 0.7) + 0.04 ? 2 : 1)); continue; }
    const f2 = pn(x, y, 16, 8, sd + 4) * 0.6 + pn(x, y, 4, 4, sd + 5) * 0.4; if (f2 > (o.flake ?? 0.8)) T.px(x, y, at(Gb, f2 > (o.flake ?? 0.8) + 0.05 ? 1 : 0)); }
  for (let x = X0; x < X1; x++) { const dt = Math.round(3 + pn(x, 0, 32, 1, sd + 7) * 6); for (let y = y0 + h - dt; y < y0 + h; y++) { const c = T.get(x, y); if (c >>> 24) T.px(x, y, lit(c, -1)); } } }
// a painted palm: a trunk tapering 2 -> 1 px with a slight lean, fronds that leave the crown, arch and droop to a tip
function palm(T, x, gy, h, o = {}) { const sd = o.seed ?? 1, lean = (hash(1, 1, sd) - 0.5) * 0.25; for (let k = 0; k < h; k++) { const xx = Math.round(x + k * lean + Math.sin(k / 6) * 0.6); T.px(xx, gy - k, at(Dt, 2)); if (k < h * 0.55) T.px(xx + 1, gy - k, at(Dt, 1)); }
  const tx = Math.round(x + h * lean), ty = gy - h; for (let f = 0; f < 5; f++) { const dir = f < 2 ? -1 : f > 2 ? 1 : (hash(f, 2, sd) > 0.5 ? 1 : -1), len = 7 + Math.floor(hash(f, 3, sd) * 5), up = f === 2 ? 3 : 1.5;
    for (let i = 0; i <= len; i++) { const t = i / len, xx = Math.round(tx + dir * i), yy = Math.round(ty - up * Math.sin(t * Math.PI * 0.8) * 2 + t * t * 5 + (f === 0 || f === 4 ? 2 : 0)); T.px(xx, yy, at(Vg, t < 0.7 ? 1 : 0)); if (t < 0.6 && i % 2) T.px(xx, yy + 1, at(Vg, 0)); } } }

// ---- THE CHIMERA's emblem (the beast-house's badge, dull; never the boss itself): the beast passant in profile, a lion with its mane, a GOAT's neck and head rising
// from its back (facing back, horn swept over), its tail an S that ends in a SERPENT's head; painted flat with its contour (o.flat) or carved in relief (lit on its
// upper-right edges, shadowed lower-left, a cast shadow on the ground behind). x, yb: the middle of its feet line
export function chimera(T, x, yb, s, o = {}) { beast(T, 'chimera', x, yb, { s, flip: o.flip, R: o.R ?? Rb, b: o.b ?? 2, relief: o.relief, Rc: o.Rc, mask: o.mask }); }
// ---- a SERPENT TANK (one design: the serpent house strip and landmark): dark glass in an iron frame set in a dressed surround; still water level 3 px under the
// top with one cool sheen row; inside, a bank of dark stones, weed fronds rising, a dead branch; one pale reflection band on the glass; nothing alive
export function tank(T, x, y, w, h, o = {}) { const sd = o.seed ?? 13, wl = y + 4 + (o.low ?? 0);
  if (o.surround !== false) { dressed(T, x - 6, y - 6, w + 12, h + 12, { b: 2.4, seed: sd }); jointBox(T, x - 6, y - 6, w + 12, h + 12); }
  for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) { const air = yy < wl, d = (yy - wl) / h; T.px(xx, yy, air ? at(Dp, 1) : at(Wt, d < 0.35 ? 2 : d < 0.7 ? 1 : 0)); }
  T.hline(x, x + w - 1, wl, at(Gl, 2)); T.hline(x + 2, x + w - 3, wl + 1, at(Wt, 3));
  let sx = x; while (sx < x + w - 4) { const sw = 6 + Math.floor(hash(sx, 1, sd) * 10), sh = 3 + Math.floor(hash(sx, 2, sd) * 6); for (let yy = y + h - sh; yy < y + h; yy++) for (let xx = sx; xx < Math.min(x + w, sx + sw); xx++) { const e = Math.abs(xx + 0.5 - (sx + sw / 2)) / (sw / 2) + (y + h - yy) / sh * 0.6; if (e < 1.25) T.px(xx, yy, at(St, yy === y + h - sh ? 2 : 1)); } sx += sw - 1; }
  for (let i = 0; i < Math.round(w / 9); i++) { const fx = x + 3 + Math.floor(hash(i, 3, sd) * (w - 6)), fh = Math.round(h * (0.3 + hash(i, 4, sd) * 0.45)); for (let k = 0; k < fh; k++) { const xx = fx + Math.round(Math.sin(k / 5 + i) * 1.5), yy = y + h - 2 - k; if (yy <= wl + 2) break; T.px(xx, yy, at(Lf, k % 6 < 3 ? 2 : 1)); if (k % 5 === 2 && k < fh - 3) T.px(xx + 1, yy, at(Lf, 3)); } }
  if (o.branch !== false) branch(T, x + Math.round(w * 0.12), y + h - 3, x + Math.round(w * 0.72), wl + 7, { w0: 3, seed: sd, R: Bk, b: 2 });
  for (let yy = y - 1; yy <= y + h; yy++) { T.px(x - 1, yy, at(Ir, 1)); T.px(x + w, yy, at(Ir, 3)); } for (let xx = x - 1; xx <= x + w; xx++) { T.px(xx, y - 1, at(Ir, 3)); T.px(xx, y + h, at(Ir, 1)); }
  if (w > 50) for (let yy = y; yy < y + h; yy++) T.px(x + (w >> 1), yy, at(Ir, 2));
  for (let k = 0; k < h - 8; k++) { const xx = x + Math.round(w * 0.6) + Math.round(k * 0.5), yy = y + 4 + k; if (xx < x + w - 2 && xx !== x + (w >> 1)) { T.px(xx, yy, lit(T.get(xx, yy), 1)); T.px(xx + 1, yy, lit(T.get(xx + 1, yy), 1)); } } }

// ---- GROWTH: a dead branch grown from its butt (a) toward its tip (b): it tapers w0 -> 1, bends along its length, throws off side shoots that taper too
export function branch(T, xa, ya, xb, yb, o = {}) { const sd = o.seed ?? 3, R = o.R ?? Bk, b = o.b ?? 2, w0 = o.w0 ?? 3, n = Math.ceil(Math.hypot(xb - xa, yb - ya)), bend = (hash(1, 2, sd) - 0.5) * (o.bend ?? 0.5), nx = -(yb - ya) / (n || 1), ny = (xb - xa) / (n || 1);
  for (let i = 0; i <= n; i++) { const t = i / n, off = Math.sin(t * Math.PI) * bend * n * 0.3 + Math.sin(t * 7 + sd) * 0.6, x = xa + (xb - xa) * t + nx * off, y = ya + (yb - ya) * t + ny * off, w = Math.max(1, Math.round(w0 * (1 - t * 0.85)));
    for (let k = 0; k < w; k++) { const up = ny > 0 ? -1 : 1; T.px(Math.round(x + (Math.abs(nx) > 0.5 ? 0 : 0)), Math.round(y) + k * (Math.abs(ny) > 0.3 ? 0 : 1), at(R, b + (k === 0 ? 1 : 0))); if (Math.abs(nx) > 0.5) T.px(Math.round(x) + k, Math.round(y), at(R, b + (k === w - 1 ? 1 : 0))); }
    if ((o.depth ?? 1) > 0 && i > n * 0.25 && i < n * 0.85 && hash(i, 3, sd) > 0.93) { const ang = Math.atan2(yb - ya, xb - xa) + (hash(i, 4, sd) > 0.5 ? 0.7 : -0.7), l = n * (0.25 + hash(i, 5, sd) * 0.2); branch(T, x, y, x + Math.cos(ang) * l, y + Math.sin(ang) * l, { ...o, w0: Math.max(1, w - 1), seed: sd + i, depth: (o.depth ?? 1) - 1 }); } } }

// ---- a body of revolution seen side-on: for each row y in [yTop, yBot) its radius r(y); `mer` meridians (front ones at azimuth (k + 0.5) * 2pi / n, the back ones
// half a step round, seen through the mesh a step darker) as RIBS: x = cx + r(y) cos(phi), crowding toward the limbs; `rings` rows as straight horizontal bars
// (a ring seen side-on is a line, never an ellipse); paints the inside with fill(x, y) and a fine diamond mesh over it. Returns the radius table.
export function cageRev(T, cx, yTop, yBot, rf, o = {}) { const n = o.n ?? 16, dP = 2 * Math.PI / n, R = o.R ?? Ir, b = o.b ?? 2, rows = [];
  for (let y = yTop; y < yBot; y++) rows.push(rf(y));
  const R_ = (y) => rows[y - yTop] ?? 0;
  // inside and mesh
  for (let y = yTop; y < yBot; y++) { const r = R_(y); for (let x = Math.ceil(cx - r); x < cx + r; x++) { const c = o.fill ? o.fill(x, y) : Dp[0]; T.px(x, y, c);
    if (o.mesh !== false) { const mp = o.mp ?? 4, a1 = pmod(x + y, mp), a2 = pmod(x - y, mp); if (a1 === 0 || a2 === 0) T.px(x, y, at(R, b - 1 + (a1 === 0 && a2 === 0 ? 1 : 0) + (o.litR && x > cx + r * 0.35 ? 1 : 0))); } } }
  // back ribs (darker), then front ribs (lit by how they face the light)
  for (const back of [true, false]) for (let k = 0; k < n; k++) { const phi = (k + (back ? 1 : 0.5)) * dP; if (back ? phi < Math.PI : phi > Math.PI) continue; const c = Math.cos(phi), sn = Math.abs(Math.sin(phi));
    for (let y = yTop; y < yBot; y++) { const r = R_(y), x = cx + r * c; const I = back ? -2 : c * 0.6 + sn * 0.5 + 0.1; const t = b + (back ? -1 : I > 0.6 ? 1 : I > 0.2 ? 0 : -1) + (o.litR && !back && c > 0.2 ? (c > 0.6 ? 2 : 1) : 0); T.px(Math.round(x - 0.5), y, at(R, t)); if (!back && o.rw === 2 && sn > 0.5) T.px(Math.round(x + 0.5), y, at(R, t - 1)); } }
  for (const ry of o.rings ?? []) { const r = R_(ry); if (!r) continue; for (let x = Math.ceil(cx - r); x < cx + r; x++) { const u = (x + 0.5 - cx) / r; T.px(x, ry, at(R, b + (u > 0.3 ? 1 : u < -0.6 ? -1 : 0))); T.px(x, ry + 1, at(R, b - 1)); } }
  // the limbs
  for (let y = yTop; y < yBot; y++) { const r = R_(y); if (r < 1) continue; T.px(Math.ceil(cx - r), y, at(R, b - 1)); T.px(Math.ceil(cx + r) - 1, y, at(R, b + 1 + (o.litR ? 1 : 0))); }
  return R_; }
// a FINIAL in the shape of a bell (the castle's device, tasteful): a ball, a bell over it, a spike and a ring
export function bellFinial(T, cx, yb, h, o = {}) { const R = o.R ?? Ir, b = o.b ?? 2.5, bh = Math.round(h * 0.45); T.ell(cx, yb - 3, 3, 3, (x, y, u, v) => at(R, b + (u - v > 0.4 ? 1 : u - v < -0.6 ? -1 : 0)));
  bell(T, cx, yb - 6 - bh, bh, { R: o.bR ?? R, b }); T.vline(cx, yb - h, yb - 7 - bh, at(R, b)); T.px(cx, yb - h - 1, at(R, b + 1)); }
// a dead PERCH TREE (aviary): a trunk from its root flare, limbs grown up and out, tapering, crossing; o.s its height
export function perchTree(T, x, yb, h, o = {}) { const sd = o.seed ?? 2, R = o.R ?? Bk, b = o.b ?? 2; branch(T, x, yb, x + (hash(1, 1, sd) - 0.5) * 10, yb - h, { w0: o.w0 ?? 5, seed: sd, R, b, bend: 0.3, depth: 0 });
  for (let i = 0; i < (o.limbs ?? 5); i++) { const t = 0.3 + i / (o.limbs ?? 5) * 0.6, y = yb - h * t, dir = i % 2 ? 1 : -1, l = h * (0.35 - t * 0.15) * (0.8 + hash(i, 2, sd) * 0.5); branch(T, x + (hash(1, 1, sd) - 0.5) * 10 * t, y, x + dir * l, y - l * (0.4 + hash(i, 3, sd) * 0.5), { w0: Math.max(1, Math.round((o.w0 ?? 5) * (1 - t) * 0.8)), seed: sd + i * 7, R, b, depth: 1 }); }
  for (let k = -2; k <= 2; k++) T.px(x + k, yb - 1, at(R, b - (Math.abs(k) === 2 ? 1 : 0))); }

// ---- THE BEAR POLE (one design: mnb_bear_pit and par_bear_pits): a dead trunk stood in the pit floor, tapering 16 -> 8 px with a slow sway, round-lit from the right,
// its limbs cut back to stubs for climbing (each sawn end a pale disc), and at its top a CROTCH: two limbs forking out and lopped short; chained at its foot to a ring
export function bearPole(T, tx, yT, yF, o = {}) { const R = o.R ?? Bk, b = o.b ?? 3, Hh = yF - yT, yK = yT + Math.round(Hh * 0.13), xo = (y) => Math.round(Math.sin(((yF - y) / Hh) * 3.2) * 3), wd = (y) => Math.round(16 - ((yF - y) / Hh) * 7);
  const end = (x, y, w) => { T.rect(x - (w >> 1), y - 1, w, 2, at(R, b + 1)); T.px(x - (w >> 1), y - 1, at(R, b)); };
  // the fork: two limbs out of the crotch, lopped
  const kx = tx + xo(yK); member(T, kx - 2, yK + 6, kx - 11, yT + 2, 5, R, b, {}); end(kx - 11, yT + 2, 5); member(T, kx + 2, yK + 6, kx + 9, yT + 9, 4, R, b, {}); end(kx + 9, yT + 9, 4);
  for (let y = yK; y < yF; y++) { const w = wd(y), x0 = tx + xo(y) - (w >> 1); for (let i = 0; i < w; i++) { const u = (i + 0.5) / w; T.px(x0 + i, y, at(R, b + (u > 0.68 ? 1 : u < 0.3 ? -1 : 0) + (pmod(y + i * 5, 17) === 0 && u > 0.2 ? -1 : 0))); } T.px(x0 - 1, y, Dp[0]); }
  for (let y = yK; y < yK + 3; y++) { const w = wd(y) - 2 * (yK + 3 - y); T.rect(tx + xo(y) - (w >> 1), y, w, 1, at(R, b + 1)); }
  for (const [f, s, l] of o.stubs ?? [[0.36, -1, 17], [0.51, 1, 20], [0.66, -1, 15], [0.79, 1, 13]]) { const sy = Math.round(yF - f * Hh), r0 = wd(sy) >> 1, x = tx + xo(sy); member(T, x + s * r0, sy, x + s * (r0 + l), sy - Math.round(l * 0.5), 5, R, b, {}); T.rect(x + s * (r0 + l) - 2, sy - Math.round(l * 0.5) - 2, 4, 4, at(R, b + 1)); T.px(x + s * (r0 + l) - 1, sy - Math.round(l * 0.5) - 1, at(R, b - 1)); }
  if (o.chain !== false) { ringIron(T, tx + 20, yF - 3, 3, {}); chainS(T, tx + 5, yF - 20, tx + 20, yF - 3, 4, { b: 2 }); } }

// ---- THE AVIARY DOME (one design: mnb_aviary_dome and par_sil_aviary_domes): an iron cage of revolution, its upright wall on a low gritstone plinth, the dome bulging
// then drawn up to a bell finial; meridian ribs crowding to the limbs, ring bars, a fine mesh; inside, a dead perch tree and perch poles; a doorway frame in the wall
// the dome's radius at row y (shared with the silhouette strips): upright to yW, then bulging and drawn up to the finial over hd rows
export const domeRf = (Rr, yW, hd) => (y) => { if (y >= yW) return Rr; const q = (yW - y) / hd; return Rr * Math.pow(Math.max(0, 1 - q * q), 0.55) * (1 + 0.1 * Math.sin(q * Math.PI)) * (q > 0.86 ? Math.max(0.12, 1 - (q - 0.86) / 0.14 * 0.55) : 1); };
export function aviaryDome(T, cx, yb, o = {}) { const Rr = o.R ?? 70, pl = o.plinth ?? 12, hw = o.hw ?? 84, hd = o.hd ?? 92, sd = o.seed ?? 4, yW = yb - pl - hw, yD = yW - hd;
  const rf = domeRf(Rr, yW, hd);
  // inside: the far half of the cage (its mesh catching the light that comes in from the right), a sanded floor
  const inner = (x, y) => (y > yb - pl - 10 ? at(Dt, 1 + (y > yb - pl - 4 ? 0.6 : 0)) : at(Dp, 2 + (y > yW ? 0.4 : 0) + (x < cx - Rr * 0.3 ? 0.6 : 0)));
  cageRev(T, cx, yD, yb - pl, rf, { n: o.n ?? 18, rings: [yW, yW + Math.round(hw * 0.5), yD + Math.round(hd * 0.35), yD + Math.round(hd * 0.7)], fill: inner, rw: 2, litR: true });
  const dx = cx + Math.round(Rr * (o.doorAt ?? -0.35)), dt = yb - pl - 72, inDoor = (x, y) => o.door !== false && x >= dx - 20 && x < dx + 20 && y >= dt && y < yb - pl;
  if (o.door !== false) for (let y = dt; y < yb - pl; y++) for (let x = dx - 20; x < dx + 20; x++) T.px(x, y, y > yb - pl - 10 ? at(Dt, 1) : at(Dp, 1.6));
  // the perch tree and two perch poles inside (seen through the mesh: its limbs lit on their right, the light from the right)
  T.clip((x, y) => Math.abs(x + 0.5 - cx) < rf(y) - 2 && y > yD + 6, () => { perchTree(T, cx - Math.round(Rr * 0.2), yb - pl, Math.round((hw + hd) * 0.72), { seed: sd, b: 2.6, w0: 6 });
    for (const [px, py, l] of [[cx + Rr * 0.25, yW + 22, 30], [cx - Rr * 0.6, yW + 46, 24]]) { T.hline(Math.round(px), Math.round(px + l), py, at(Wd, 3)); T.hline(Math.round(px), Math.round(px + l), py + 1, at(Wd, 1.6)); } });
  // re-lay the mesh over the tree where it is in front (not in the open doorway)
  for (let y = yD; y < yb - pl; y++) { const r = rf(y); for (let x = Math.ceil(cx - r) + 1; x < cx + r - 1; x++) if (!inDoor(x, y) && pmod(x + y, 8) === 0 && pmod(x - y, 4) === 0) T.px(x, y, at(Ir, x > cx + r * 0.35 ? 2 : 1)); }
  // the plinth: gritstone drum (blocks narrowing toward both limbs), a dressed coping
  grit(T, cx - Rr - 3, yb - pl, cx + Rr + 3, yb, { ref: yb, seed: sd + 3, b: 2.8, bmin: 12, bmax: 24 }); dressed(T, cx - Rr - 4, yb - pl - 3, 2 * Rr + 8, 3, { b: 3 });
  // the door: an iron frame 72 x 40 in the cage wall, the opening dark (its mesh gate stands open, inside)
  if (o.door !== false) { for (let y = dt; y < yb - pl; y++) { cylV(T, dx - 22, y, y + 1, 3, Ir, 2); cylV(T, dx + 20, y, y + 1, 3, Ir, 2); } cylH(T, dx - 22, dx + 23, dt - 3, 3, Ir, 2); T.hline(dx - 20, dx + 19, dt, Dp[0]); }
  bellFinial(T, cx, yD + 2, 22, { b: 2.4 });
  return { rf, yW, yD }; }

// ---- THE BIRD-CAGE TOWER (one design: mnb_birdcage_tower and par_sil_cage_towers): a tall cylindrical cage of round bars on a square gritstone base with its door,
// ring bands up it, perches inside, a bell-shaped ogee cap of riveted sheet under a hanging ring
// the ogee cap's radius at height fraction q (0 at its eave, 1 at its top), shared with the silhouette strips
export const ogeeR = (q, Rr) => Rr * (q < 0.55 ? 1 + 0.12 * Math.sin(q / 0.55 * Math.PI) - q * 0.4 : Math.max(0.08, (1 - q) / 0.45 * 0.68 * (1 - 0.3 * Math.sin((q - 0.55) / 0.45 * Math.PI)))) + 2;
export function birdcageTower(T, cx, yb, o = {}) { const Rr = o.R ?? 34, hb = o.base ?? 84, hc = o.hc ?? 160, hcap = o.hcap ?? 46, sd = o.seed ?? 6, yC = yb - hb, yT = yC - hc;
  // the base: a square pier of gritstone with quoins, a doorway 72 x 40 (frame and dark), a dressed cornice it stands on
  const bw = Rr + 12; grit(T, cx - bw, yC, cx + bw, yb, { ref: yb, seed: sd, R: FS, R2: GR, b: 2.6, ch: 10, bmin: 16, bmax: 34, mix: 0.12 }); quoins(T, cx - bw, yC, yb, 1, { seed: sd + 1, long: 10, short: 6 }); quoins(T, cx + bw, yC, yb, -1, { seed: sd + 2, long: 10, short: 6 });
  if (o.door !== false) { const ins = archHole(cx, yb - 72 + 20, 20, yb); opening(T, ins, cx - 20, yb - 72, cx + 20, yb, {}); arch(T, cx, yb - 52, 20, 27, { b: 2.8, vw: 8 }); }
  dressed(T, cx - bw - 4, yC - 6, 2 * bw + 8, 6, { b: 3.2 }); T.hline(cx - bw - 4, cx + bw + 3, yC, Hl[1]);
  // the cage
  const rf = (y) => Rr;
  cageRev(T, cx, yT, yC - 6, rf, { n: o.n ?? 22, rings: [yT + 4, yT + Math.round(hc * 0.33), yT + Math.round(hc * 0.66), yC - 9], mesh: false, rw: 2,
    fill: (x, y) => (pmod(y - yT, 40) === 30 && Math.abs(x - cx) < Rr * 0.8 ? at(Wd, 1) : Dp[0]) });
  // the ogee cap: a bell form drawn up to the hanging ring; riveted sheet bands
  for (let y = yT - hcap; y < yT + 2; y++) { const q = (yT + 2 - y) / (hcap + 2), r = ogeeR(q, Rr);
    for (let x = Math.ceil(cx - r); x < cx + r; x++) { const u = (x + 0.5 - cx) / r; T.px(x, y, at(Ir, 2 + (u > 0.45 ? 1 : u > -0.1 ? 0.4 : u < -0.65 ? -1 : 0) + ((y - yT) % 9 === 0 ? -1 : 0))); } }
  T.hline(cx - Rr - 3, cx + Rr + 2, yT + 2, at(Ir, 3)); T.hline(cx - Rr - 3, cx + Rr + 2, yT + 3, at(Ir, 1));
  ringIron(T, cx, yT - hcap - 5, 4, { b: 2.4 }); return { yT, yC }; }

// ---- THE KEEPERS' BELL TOWER (one design: mnb_bell_tower and par_sil_cage_towers): a square gritstone tower with quoins and a door, a slit, a timber BELFRY of posts
// and braces with the FEEDING BELL hung on its headstock, a pyramid roof of stone slates (a flat gable in elevation) and a bell finial; the bell's rope runs down
export function bellTower(T, cx, yb, o = {}) { const tw = o.w ?? 34, th = o.h ?? 190, sd = o.seed ?? 8, yS = yb - th, bh = o.belfry ?? 46, roofH = o.roof ?? 44;
  grit(T, cx - tw, yS, cx + tw, yb, { ref: yb, seed: sd, b: 2.9, bmin: 14, bmax: 34 }); quoins(T, cx - tw, yS, yb, 1, { seed: sd + 1 }); quoins(T, cx + tw, yS, yb, -1, { seed: sd + 2 });
  const ins = archHole(cx, yb - 52, 20, yb); opening(T, ins, cx - 20, yb - 72, cx + 20, yb, {}); arch(T, cx, yb - 52, 20, 28, { b: 2.8, vw: 9 }); impost(T, cx - 28, yb - 52, 8); impost(T, cx + 20, yb - 52, 8);
  for (const sy of [yb - 120, yb - 160]) if (sy > yS + 10) { const sl = archHole(cx, sy - 10, 3, sy + 12); opening(T, sl, cx - 3, sy - 13, cx + 3, sy + 12, {}); dressed(T, cx - 6, sy + 12, 12, 3, { b: 3 }); }
  dressed(T, cx - tw - 4, yS - 5, 2 * tw + 8, 5, { b: 3.2 }); T.hline(cx - tw - 4, cx + tw + 3, yS, Hl[1]);
  // the belfry: four posts seen two, a head beam, braces, a rail; the bell on its headstock in the open frame
  const yB = yS - 5 - bh; for (let y = yB; y < yS - 5; y++) for (let x = cx - tw + 2; x < cx + tw - 2; x++) T.px(x, y, Dp[0]);
  for (const px of [cx - tw, cx + tw - 7]) post(T, px, yB, yS - 5, 7, { seed: px }); beam(T, cx - tw - 2, cx + tw + 2, yB, 6, { seed: sd + 3 });
  member(T, cx - tw + 7, yB + 6, cx - tw + 18, yB + 17, 3, Wd, 2.2, { grain: true }); member(T, cx + tw - 7, yB + 6, cx + tw - 18, yB + 17, 3, Wd, 2.2, { grain: true });
  beam(T, cx - tw + 7, cx + tw - 7, yS - 16, 4, { seed: sd + 4, b: 2.2 }); for (let x = cx - tw + 10; x < cx + tw - 8; x += 7) post(T, x, yS - 12, yS - 5, 2, { b: 2 });
  beam(T, cx - 11, cx + 11, yB + 9, 5, { seed: sd + 5, b: 2.4 }); bell(T, cx, yB + 17, o.bellH ?? 22, { patina: true, b: 3 }); rope(T, cx + 6, yB + 14, cx + 9, yS - 6, 1, { b: 2 });
  // the roof: a flat gable of stone slates in courses (eaves overhanging), ridge to a bell finial
  const ry = yB, rw = tw + 8; for (let y = ry - roofH; y < ry; y++) { const q = (y - (ry - roofH)) / roofH, hw = rw * q; for (let x = Math.ceil(cx - hw); x < cx + hw; x++) { const course = Math.floor((y - (ry - roofH)) / 4), u = (x + 0.5 - cx) / Math.max(1, hw);
    let t = 2.6 + (u > 0.2 ? 0.6 : u < -0.5 ? -0.6 : 0) + ((y - (ry - roofH)) % 4 === 3 ? -1 : 0); if ((y - (ry - roofH)) % 4 !== 3 && pmod(x + course * 5, 11) === 0) t -= 1; T.px(x, y, at(St, t)); } }
  for (let x = cx - rw; x < cx + rw; x++) { T.px(x, ry, at(St, 1)); T.px(x, ry - 1, at(St, 2)); }
  bellFinial(T, cx, ry - roofH + 2, 18, { b: 2.4 }); return { yB, yS }; }

// ---- a spoked WHEEL seen side-on (a circle: it is side-on): iron tyre, oak felloe in segments, n spokes, a hub with its iron band and axle cap; lit upper right
export function wheel(T, cx, cy, r, o = {}) { const n = o.n ?? 12, sd = o.seed ?? 1, ph = o.ph ?? 0.13;
  for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r) continue; const l = (dx * 0.6 - dy * 0.8) / (d || 1);
    if (d > r - 2) T.px(x, y, at(Ir, 2 + (l > 0.4 ? 1 : l < -0.5 ? -1 : 0))); else if (d > r - 5) { const seg = Math.floor((Math.atan2(dy, dx) + Math.PI) / (2 * Math.PI) * (n / 2)), jt = Math.abs(((Math.atan2(dy, dx) + Math.PI) / (2 * Math.PI) * (n / 2)) - Math.round((Math.atan2(dy, dx) + Math.PI) / (2 * Math.PI) * (n / 2))) * 2 * Math.PI * d / (n / 2);
      T.px(x, y, jt < 0.6 ? at(Wd, 1) : at(Wd, 2 + (l > 0.4 ? 1 : l < -0.5 ? -1 : 0) + (d > r - 3 ? 0 : -0.4))); } }
  for (let k = 0; k < n; k++) { const th = ph + k * 2 * Math.PI / n, ex = cx + Math.cos(th) * (r - 4), ey = cy + Math.sin(th) * (r - 4); member(T, cx, cy, ex, ey, r > 14 ? 2 : 1.5, Wd, 2.2, { seed: sd + k }); }
  T.ell(cx, cy, 4, 4, (x, y, u, v) => at(Wd, 2.5 + (u - v > 0.5 ? 1 : u - v < -0.7 ? -1 : 0))); for (let a = 0; a < 16; a++) { const th = a / 16 * Math.PI * 2; T.px(Math.round(cx + Math.cos(th) * 4 - 0.5), Math.round(cy + Math.sin(th) * 4 - 0.5), at(Ir, Math.cos(th) - Math.sin(th) > 0.3 ? 3 : 1)); }
  T.rect(Math.round(cx) - 1, Math.round(cy) - 1, 2, 2, at(Ir, 3)); }
// ---- a scroll border round a painted panel: a ruled frame with a C-scroll at each corner (ochre on the panel's red)
export function scrollPanel(T, x, y, w, h, o = {}) { const R = o.R ?? CR, b = o.b ?? 2, Rs = o.Rs ?? Rb, bs = o.bs ?? 2; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x + i, y + j, at(R, b + (j < 2 ? 0.6 : 0) - (j > h - 3 ? 0.6 : 0)));
  for (let i = 2; i < w - 2; i++) { T.px(x + i, y + 2, at(Rs, bs)); T.px(x + i, y + h - 3, at(Rs, bs - 1)); } for (let j = 2; j < h - 2; j++) { T.px(x + 2, y + j, at(Rs, bs - 1)); T.px(x + w - 3, y + j, at(Rs, bs)); }
  for (const [cx, cy, sx, sy] of [[x + 4, y + 4, 1, 1], [x + w - 5, y + 4, -1, 1], [x + 4, y + h - 5, 1, -1], [x + w - 5, y + h - 5, -1, -1]]) { T.px(cx, cy, at(Rs, bs + 1)); T.px(cx + sx, cy, at(Rs, bs)); T.px(cx + sx * 2, cy + sy, at(Rs, bs)); T.px(cx + sx, cy + sy * 2, at(Rs, bs)); T.px(cx, cy + sy, at(Rs, bs)); } }
// ---- THE BEAST WAGON (one design: mnb_wagon_shed and par_wagon_shed): a showman's wagon side-on, facing right: a box body on a chassis with leaf springs, a big rear
// and a smaller front wheel (spoked), a cambered roof with a little rail, corner posts and rails of dark oak, a BARRED window section between two PAINTED PANELS
// (scroll borders; the Chimera on the wider one, in a clear field, dull), a step ladder at the back, the shafts let down to the ground at the front. Its foot is the wheels' line.
export function wagon(T, x0, yb, o = {}) { const Lw = o.L ?? 112, sd = o.seed ?? 3, rb = 19, rf = 15, bT = yb - 88, bB = yb - 30, x1 = x0 + Lw, wx0 = x0 + 26, wx1 = x1 - 26;
  // the shafts (behind the near wheel), let down to the ground
  member(T, x1 - 28, yb - 24, x1 + 26, yb - 2, 3, Wd, 2, { grain: true, seed: sd }); T.rect(x1 + 24, yb - 3, 4, 3, at(Wd, 1));
  // chassis: the sole beam, the springs over the axles, the front turntable
  beam(T, x0 + 6, x1 - 6, bB, 5, { seed: sd + 1, b: 1.8 }); for (const [ax, rr] of [[wx0, rb], [wx1, rf]]) { for (let i = -12; i <= 12; i++) { const y = bB + 6 + Math.round((i * i) / 40); T.px(ax + i, y, at(Ir, 2)); T.px(ax + i, y + 1, at(Ir, 1)); } T.rect(ax - 2, bB + 5, 4, yb - rr - (bB + 5), at(Ir, 1)); }
  box(T, wx1 - 14, bB + 4, 28, 3, Wd, 1.6);
  // the body: panels, the barred section, posts and rails
  const p1 = x0 + 8, p2 = x0 + Math.round(Lw * 0.42), p3 = x1 - Math.round(Lw * 0.34), p4 = x1 - 8;
  scrollPanel(T, p1, bT + 6, p2 - p1, bB - bT - 10, { b: 1.7, bs: 1.8, seed: sd }); scrollPanel(T, p3, bT + 6, p4 - p3, bB - bT - 10, { b: 1.7, bs: 1.8 });
  if (o.emblem !== false) chimera(T, (p1 + p2) / 2 + 1, bB - 15, 0.56, { R: Rb, b: 2.2, Rc: CR });
  { const cx = (p3 + p4) / 2, cy = (bT + bB) / 2 + 2; for (let a = 0; a < 12; a++) { const th = a / 12 * Math.PI * 2; T.seg(cx, cy, cx + Math.cos(th) * 9, cy + Math.sin(th) * 9, 1, at(Rb, 1.6)); } T.ell(cx, cy, 3, 3, at(Rb, 2.5)); }
  for (let y = bT + 6; y < bB - 4; y++) for (let x = p2; x < p3; x++) T.px(x, y, y > bB - 14 ? at(SW, 1 + (hash(x >> 1, y, sd) > 0.6 ? 1 : 0)) : Dp[0]);
  bars(T, p2 + 1, p3 - 1, () => bT + 6, bB - 4, { seed: sd + 2, pitch: 7, straps: [0.5] });
  for (const px of [x0 + 3, p2 - 2, p3 - 2, x1 - 8]) post(T, px, bT + 2, bB + 1, 5, { seed: px, b: 1.8 });
  beam(T, x0 + 2, x1 - 2, bT + 1, 5, { seed: sd + 3, b: 2 }); beam(T, x0 + 2, x1 - 2, bB - 4, 4, { seed: sd + 4, b: 1.8 });
  // carved corner brackets under the body, the roof: a cambered board with an overhang and a rail
  for (const [bx, s] of [[x0 + 6, 1], [x1 - 7, -1]]) for (let k = 0; k < 6; k++) { T.px(bx + s * k, bB + 1 + k, at(Wd, 2)); T.px(bx + s * (k + 1), bB + 1 + k, at(Wd, 1)); }
  for (let x = x0 - 4; x < x1 + 4; x++) { const q = (x - (x0 - 4)) / (Lw + 8), cam = Math.round(4 * Math.sin(q * Math.PI)); for (let y = bT - 4 - cam; y < bT + 1; y++) T.px(x, y, at(Wd, y === bT - 4 - cam ? 3 : y === bT ? 1 : 2)); T.px(x, bT + 1, Dp[0]); }
  for (let x = x0 + 14; x < x1 - 14; x += 9) { const q = (x - (x0 - 4)) / (Lw + 8), cam = Math.round(4 * Math.sin(q * Math.PI)); T.vline(x, bT - 9 - cam, bT - 5 - cam, at(Ir, 2)); } for (let x = x0 + 14; x < x1 - 13; x++) { const q = (x - (x0 - 4)) / (Lw + 8), cam = Math.round(4 * Math.sin(q * Math.PI)); T.px(x, bT - 9 - cam, at(Ir, 3)); }
  // the step ladder at the back, a lamp hook
  for (let k = 0; k < 4; k++) { T.hline(x0 - 6, x0 + 1, bB + 2 + k * 6, at(Wd, 3)); T.hline(x0 - 6, x0 + 1, bB + 3 + k * 6, at(Wd, 1)); } T.vline(x0 - 7, bB, bB + 22, at(Wd, 1)); T.vline(x0 + 1, bB, bB + 22, at(Wd, 2));
  // the wheels (near side)
  wheel(T, wx0, yb - rb, rb, { n: 12, seed: sd + 5 }); wheel(T, wx1, yb - rf, rf, { n: 10, seed: sd + 6, ph: 0.3 });
  if (o.gnawed !== false) gnaw(T, p2 + 4, p3 - 6, bB, { seed: sd + 7 }); }

// ---- THE FEEDING CRANE (one design: mnb_feeding_crane and the pit strips): a DERRICK. An oak mast stepped in a stone footing on the pit's coping, held by two
// back-stays to ring bolts behind it; a BOOM pivoted low on the mast, raked up and out over the pit, held by the doubled topping-lift from the mast head; a WINCH
// on the mast (a drum with turns of rope, a spoked iron handwheel, a cog and its pawl); the load rope from the drum up the boom, over the head sheave and down to a
// HOOK holding a MEAT BASKET (a wide hamper of staves in iron hoops, its hide lid lashed on). o.dir -1: the boom goes left.
export function crane(T, mx, yb, o = {}) { const dir = o.dir ?? 1, mh = o.h ?? 196, reach = o.reach ?? 120, sd = o.seed ?? 4, yM = yb - mh, drop = o.drop ?? 70, yH = yM + Math.round(mh * 0.16), hx_ = mx + dir * reach, yHeel = yb - 34;
  // the back-stays (behind everything), the footing, the mast with its cap
  for (const [ax, ay] of [[mx - dir * 46, yb - 2], [mx - dir * 30, yb - 2]]) { rope(T, mx - dir * 2, yM + 6, ax, ay, 2, { b: 1.8 }); ringIron(T, ax, ay - 1, 2, {}); }
  dressed(T, mx - 14, yb - 12, 28, 12, { b: 2.6 }); jointBox(T, mx - 14, yb - 12, 28, 12);
  post(T, mx - 4, yM, yb - 12, 9, { seed: sd, b: 2.2 }); T.rect(mx - 6, yM - 3, 13, 4, at(Ir, 2)); T.hline(mx - 6, mx + 6, yM - 3, at(Ir, 3));
  for (const y of [yM + 18, yb - 60, yHeel]) { T.rect(mx - 5, y - 1, 11, 3, at(Ir, 2)); T.px(mx + 3, y, at(Ir, 4)); }
  // the topping-lift: two lines from the mast-head sheave to the boom head
  const sh = (x, y, r = 4) => { T.ell(x, y, r, r, (xx, yy, u, v) => at(Ir, 2 + (u - v > 0.4 ? 1 : u - v < -0.6 ? -1 : 0))); T.px(Math.round(x), Math.round(y), at(Ir, 4)); };
  rope(T, mx + dir * 3, yM + 2, hx_ - dir * 2, yH - 3, 1, { b: 2.2 }); rope(T, mx + dir * 3, yM + 5, hx_ - dir * 2, yH, 2, { b: 1.8 }); sh(mx + dir * 2, yM + 3);
  // the boom: a squared oak spar from its heel iron on the mast up to its head, iron bands; the head sheave
  member(T, mx + dir * 4, yHeel, hx_, yH, 7, Wd, 2.3, { grain: true, seed: sd + 2 }); for (const t of [0.3, 0.62, 0.94]) { const x = mx + dir * 4 + (hx_ - mx - dir * 4) * t, y = yHeel + (yH - yHeel) * t; T.seg(x - 1, y - 3, x + 1, y + 3, 2, at(Ir, 2)); }
  T.rect(mx + dir * 4 - 3, yHeel - 3, 7, 7, at(Ir, 1)); T.px(mx + dir * 4, yHeel, at(Ir, 4)); sh(hx_, yH, 5);
  // the winch: drum with turns of rope, a big spoked handwheel at its end (its rim, hub and six spokes), the cog and its pawl
  const wy = yb - 52, dx0 = dir > 0 ? mx + 5 : mx - 21; cylH(T, dx0, dx0 + 16, wy - 6, 9, Wd, 2.2); for (let x = 1; x < 16; x += 2) T.px(dx0 + x, wy - 2, at(Rb, 2.6));
  rope(T, mx + dir * 14, wy - 6, hx_ - dir * 4, yH - 5, 0, { b: 2.4 });
  { const wx = mx - dir * 16, wr = 11; for (let a = 0; a < 64; a++) { const th = a / 64 * Math.PI * 2, c = Math.cos(th) * 0.6 - Math.sin(th) * 0.8; for (const rr of [wr, wr - 1]) T.px(Math.round(wx + Math.cos(th) * rr), Math.round(wy + Math.sin(th) * rr), at(Ir, 2 + (c > 0.3 ? 1 : c < -0.4 ? -1 : 0) - (rr < wr ? 0.5 : 0))); }
    for (let k = 0; k < 6; k++) { const th = 0.3 + k * Math.PI / 3; T.seg(wx, wy, wx + Math.cos(th) * (wr - 1), wy + Math.sin(th) * (wr - 1), 1, at(Ir, 2)); } T.ell(wx, wy, 2.5, 2.5, at(Ir, 3)); member(T, wx, wy, mx - dir * 2, wy, 3, Ir, 1.6, {});
    T.ell(mx + dir * 10, wy + 8, 5, 5, (x, y, u, v) => (Math.hypot(u, v) > 0.75 && (Math.floor((Math.atan2(v, u) + 4) * 3) % 2) ? 0 : at(Ir, 2 + (u - v > 0.4 ? 1 : u - v < -0.5 ? -1 : 0)))); member(T, mx + dir * 4, wy + 16, mx + dir * 9, wy + 12, 2, Ir, 2.4, {}); }
  // the load rope down to the hook, the meat basket slung under it on two short chains
  rope(T, hx_ + dir * 4, yH + 2, hx_ + dir * 4, yH + drop, 0, { b: 2.4 });
  const hy = yH + drop, bx = hx_ + dir * 4, by0 = hy + 10; T.px(bx, hy + 1, at(Ir, 3)); T.px(bx + 1, hy + 2, at(Ir, 3)); T.px(bx + 1, hy + 3, at(Ir, 2)); T.px(bx, hy + 4, at(Ir, 2)); T.px(bx - 1, hy + 3, at(Ir, 1));
  chainS(T, bx, hy + 4, bx - 13, by0, 0); chainS(T, bx, hy + 4, bx + 13, by0, 0);
  for (let x = bx - 15; x < bx + 15; x++) { const yy = by0 - 2 + Math.round(Math.abs(x - bx) / 8); T.px(x, yy, at(Lt, 3)); T.px(x, yy + 1, at(Lt, 2)); T.px(x, yy + 2, at(Lt, 1)); } rope(T, bx - 11, by0 - 1, bx - 10, by0 + 6, 0, { R: Rb, b: 2 }); rope(T, bx + 10, by0 - 1, bx + 11, by0 + 6, 0, { R: Rb, b: 2 });
  for (let y = by0 + 1; y < by0 + 17; y++) { const q = (y - by0) / 16, hw = 16 - q * 2; for (let x = Math.round(bx - hw); x < bx + hw; x++) { const u = (x + 0.5 - bx) / hw; let t = 2 + (u > 0.45 ? 1 : u < -0.6 ? -1 : 0); const hoop = (y - by0) % 7 === 3 || y === by0 + 16; T.px(x, y, hoop ? at(Ir, t + 0.5) : pmod(x - bx, 4) === 0 ? at(Wd, t - 1) : at(Wd, t)); } } }
// ---- THE ELEPHANT HOUSE ARCH (one design: mnb_elephant_arch and par_elephant_house): the beasts' great door, empty: a round arch 100+ wide on rusticated piers of
// gritstone, voussoirs of dressed stone with an ELEPHANT's head carved on the keystone (dull, in relief), imposts; inside, the dark of the house: a hay rack high on
// the back wall, a great chain from a ring, straw. Frame only, never a leaf.
export function elephantArch(T, cx, yb, o = {}) { const hw = o.hw ?? 52, oh = o.oh ?? 168, ys = yb - oh + hw, ring = o.ring ?? 16, sd = o.seed ?? 9, ins = archHole(cx, ys, hw, yb);
  T.clip(ins, () => { grit(T, cx - hw, ys - hw, cx + hw, yb, { ref: yb, b: 0.4, seed: sd, mix: 0, bmin: 20, bmax: 44 });
    const ry = yb - 128; beam(T, cx - hw + 10, cx + hw - 10, ry, 4, { b: 1.4 }); beam(T, cx - hw + 10, cx + hw - 10, ry + 20, 4, { b: 1.2 }); for (let x = cx - hw + 14; x < cx + hw - 10; x += 6) member(T, x, ry + 4, x + 3, ry + 20, 1.5, Wd, 1.3, {});
    straw(T, cx - hw + 12, cx + hw - 12, ry + 20, 6, { b: 1.4, seed: sd + 1 });
    ringIron(T, cx + 22, yb - 70, 4, { b: 1.4 }); chainS(T, cx + 22, yb - 64, cx + 4, yb - 2, 10, { b: 1.4 }); straw(T, cx - hw, cx + hw, yb, 10, { b: 1.6, seed: sd + 2, mask: ins }); });
  for (let y = ys - hw; y < yb; y++) for (let x = cx - hw; x < cx + hw; x++) { if (!ins(x, y)) continue; if (!ins(x, y - 2) || !ins(x, y - 3)) T.px(x, y, Dp[0]); else if (!ins(x - 3, y)) T.px(x, y, at(GR, 2)); else if (!ins(x - 5, y)) T.px(x, y, at(GR, 1)); }
  // rusticated piers: big dressed blocks with deep V-joints, two per course pair, claw-scored low down
  for (const side of [-1, 1]) { const px0 = side < 0 ? cx - hw - (o.pier ?? 26) : cx + hw, pw = o.pier ?? 26; for (let r = 0; yb - (r + 1) * 16 >= ys - 4; r++) { const yt = yb - (r + 1) * 16; dressed(T, px0, yt, pw, 16, { b: 2.4 + (hash(r, side, sd) > 0.6 ? 0.4 : 0), seed: sd + r });
      T.hline(px0, px0 + pw - 1, yt + 15, Dp[0]); T.hline(px0 + 1, px0 + pw - 2, yt + 14, at(FS, 1)); T.vline(side < 0 ? px0 : px0 + pw - 1, yt, yt + 15, at(FS, 1)); } impost(T, px0, ys - 6, pw); clawSet(T, px0 + 6, yb - 60, { n: 4, big: true, seed: sd + side + 5 }); }
  arch(T, cx, ys - 6, hw, hw + ring, { b: 2.5, vw: 12, key: 4, seed: sd + 3 });
  // the keystone's elephant head in relief (a domed brow, ears, a trunk hung down the stone)
  const ky = ys - 6 - hw - ring - 2; { const kx = cx; T.ell(kx, ky + 7, 5, 4, (x, y, u, v) => at(FS, 3 + (u - v > 0.3 ? 1 : u - v < -0.6 ? -1 : 0))); T.ell(kx - 6, ky + 8, 3, 4, at(FS, 2)); T.ell(kx + 6, ky + 8, 3, 4, at(FS, 3)); member(T, kx, ky + 10, kx + 1, ky + 20, 3, FS, 3, { round: true }); T.px(kx - 2, ky + 6, Dp[0]); T.px(kx + 2, ky + 6, Dp[0]); }
  return { top: ys - 6 - hw - ring - 4 }; }
