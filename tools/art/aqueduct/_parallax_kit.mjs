// Kit for the Aqueduct's parallax strips: a 512-wide canvas that wraps in x, the area's own masonry (tide-marked ashlar, voussoir
// rings), banded water with mirrored arches, falling threads, reeds, sluice timber and rusted iron. Master ramps only, light upper right.
import { Tx, at, hash, W, cl, bricks, Img, bayer } from '../armoury/_parallax_kit.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
export { Tx, at, hash, W, cl, bricks, Img, bayer, E };
export const St = E.stone, Dp = E.deep, Ic = E.ice, Wt = E.water, Mi = E.mist, Gl = E.glass, Gr = E.grass, Lf = E.leaf, Wx = E.wax, Mb = E.marble,
  Ir = E.iron, Wd = E.wood, Bk = E.bark, Bz = E.bronze, Vd = E.verdigris, Fl = E.flame, Mo = E.moon, Sk = E.sky, Rs = Z.rust, Ea = E.earth, Cl = E.cloud;
const WH = new Map(); for (const R of [St, Dp, Ic, Wt, Mi, Gl, Gr, Lf, Wx, Mb, Ir, Wd, Bk, Bz, Vd, Fl, Rs, Ea, Sk, Cl, Mo]) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
export const lit = (c, d) => { const w = WH.get(c); if (!w) return c; return w[0][cl(w[1] + d, 0, w[0].length - 1)]; };
// banded light: lifts what is painted up its own ramp; a dithered rim
export function pool(T, cx, cy, rx, ry, steps = 3, o = {}) { T.map(cx - rx, cy - ry, cx + rx + 1, cy + ry + 1, (c, x, y) => { let d = Math.hypot((x + 0.5 - cx) / rx, (y + 0.5 - cy) / ry); if (o.under && y > cy) d *= 1 + (y - cy) / ry * 0.35; if (d >= 1) return c;
  const t = (1 - d) * steps + (bayer(x, y) - 0.5) * (o.dither ?? 0.9), k = Math.floor(t + 0.001); return k <= 0 ? c : lit(c, Math.min(steps, k) * (o.up ?? 1)); }); }
export const shade = (T, x0, y0, x1, y1, d = 1, mask) => T.map(x0, y0, x1, y1, (c, x, y) => (mask && !mask(x, y) ? c : lit(c, -d)));
export const rnd = (a, b, s = 0) => hash(a, b, s);

// value noise that wraps in x (cell size s divides 512)
export function vn(x, y, s, seed = 1) {
  const n = Math.max(1, Math.round(W / s)), sx = W / n, xx = ((x % W) + W) % W, gx = Math.floor(xx / sx), gy = Math.floor(y / s), fx = (xx / sx) - gx, fy = (y / s) - gy;
  const h = (i, j) => hash(((i % n) + n) % n, j, seed), sm = (t) => t * t * (3 - 2 * t);
  const a = h(gx, gy), b = h(gx + 1, gy), c = h(gx, gy + 1), d = h(gx + 1, gy + 1), u = sm(fx), v = sm(fy);
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}
const lum = (c) => ((c & 255) + ((c >> 8) & 255) + ((c >> 16) & 255)) / 765;

// ---- masonry --------------------------------------------------------------------------------------------------------
// ashlar in courses bh high, blocks bw wide (bw divides 512): mortar, lit top edge, a few blocks darker or lighter
export function ashlar(T, x0, y0, x1, y1, b = 3, o = {}) { bricks(T, x0, y0, x1, y1, o.R || St, b, { bw: o.bw || 32, bh: o.bh || 12, seed: o.seed || 4, vary: o.vary ?? 1 }); }
// tide mark: below yl the wall is wet and dark (steps), a lime-crust band rides the line, weed hangs a little under it
export function tide(T, x0, x1, yl, y1, o = {}) {
  const on = (x, y) => St.includes(T.get(x, y));
  T.map(x0, yl, x1, y1, (c, x, y) => (St.includes(c) ? lit(c, y - yl < 6 ? -1 : -2) : c));
  for (let x = x0; x < x1; x++) { const dy = Math.round(vn(x, 3, 14, 7) * 3); if (on(x, yl + dy - 1)) T.px(x, yl + dy - 1, at(Wx, 0)); if (on(x, yl + dy)) T.px(x, yl + dy, at(Wx, hash(x >> 2, 1, 4) < 0.5 ? 0.4 : 1)); }
  if (o.weed !== false) for (let x = x0; x < x1; x++) if (vn(x, 9, 18, 3) > 0.58) { const L = 3 + Math.round(vn(x, 5, 6, 2) * 6); for (let j = 0; j < L; j++) if (on(x, yl + 4 + j)) T.px(x, yl + 4 + j, at(Gr, 1.5 + (x % 3 === 2 ? 0.8 : 0) - j * 0.1)); } }
// moss clusters on a masonry box (more of it where the light falls, the top of each block)
export function moss(T, x0, y0, x1, y1, o = {}) {
  const th = o.th ?? 0.62, s = o.s ?? 7, sd = o.seed ?? 11;
  T.map(x0, y0, x1, y1, (c, x, y) => { const si = St.indexOf(c); if (si < (o.min ?? 3)) return c; const v = vn(x, y, s, sd) + (o.bias ? o.bias(x, y) : 0); if (v < th) return c; return at(Gr, 1.4 + (v - th) * 7 + (hash(x >> 1, y >> 1, sd) < 0.3 ? 0.8 : 0)); }); }
// lime and salt crust: pale clusters
export function lime(T, x0, y0, x1, y1, o = {}) {
  const th = Math.max(o.th ?? 0.8, 0.78), s = o.s ?? 8, sd = o.seed ?? 21;
  T.map(x0, y0, x1, y1, (c, x, y) => { const si = St.indexOf(c); if (si < (o.min ?? 3)) return c; const v = vn(x, y, s, sd); if (v < th) return c; return at(Wx, (v - th) * 8 + (hash(x >> 1, y >> 1, sd) < 0.3 ? 0.7 : 0)); }); }
// a weep line: a wet streak that runs down a wall, broken into runs
export function weep(T, x, y0, y1, o = {}) {
  for (let y = y0; y < y1; y++) { const k = hash(x, Math.floor(y / 7), 9); if (k < 0.28) continue; T.map(x, y, x + 1, y + 1, (c) => (St.includes(c) ? lit(c, -1) : c)); if (o.lit !== false && k > 0.7) T.map(x + 1, y, x + 2, y + 1, (c) => (St.includes(c) ? lit(c, 1) : c)); } }
// voussoir arch: hole painted by fill(x, y, dx, dy); ring t thick of wedge stones; jambs in courses. yb = springing line, y1 = bottom of the jamb.
export function archHole(T, cx, yb, hw, y1, fill, o = {}) {
  const t = o.t ?? 8, n = o.n ?? 11, b = o.b ?? 3.6, rise = o.rise ?? hw, R = o.R || St, ytop = Math.floor(yb - rise - t - 1);
  const inn = (dx, dy, e) => { const a = hw + e; if (Math.abs(dx) >= a) return false; if (dy >= 0) return true; if (o.pointed) { const ee = -dy / (rise + e); return ee <= 1 && Math.abs(dx) < a * (1 - Math.pow(ee, 1.9)); } return Math.hypot(dx, dy * a / (rise + e)) < a; };
  for (let y = ytop; y < y1; y++) for (let x = Math.floor(cx - hw - t - 1); x <= Math.ceil(cx + hw + t); x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - yb;
    if (inn(dx, dy, 0)) { T.px(x, y, fill(x, y, dx, dy)); continue; }
    if (!inn(dx, dy, t)) continue;
    let tn = b, k;
    if (dy >= 0) { const ry = (y - yb) % 8; k = Math.floor((y - yb) / 8); const jx = Math.abs(dx) - hw; tn = b + (hash(k, dx < 0 ? 1 : 2, 5) > 0.6 ? 0.8 : hash(k, 3, 5) < 0.2 ? -0.6 : 0); if (ry === 7) tn = b - 2; else if (jx > t - 1 && k % 2 === 0) tn = b - 2; else if (ry === 0) tn += 0.8; }
    else { const ang = Math.atan2(-dy * hw / rise, dx), kk = Math.floor(ang / (Math.PI / n)), fr = (ang / (Math.PI / n)) - kk, r = Math.hypot(dx, dy * hw / rise);
      tn = b + (hash(kk, 7, 5) > 0.75 ? 0.9 : hash(kk, 8, 5) < 0.2 ? -0.7 : 0); if (fr * (Math.PI / n) * r < 0.9) tn = b - 2; else if (r - hw < 1.2) tn -= 0.8; else if (r > hw + t - 1.2) tn += 0.9; }
    if (dx > hw * 0.3 && dy < -hw * 0.5) tn += 0.4;
    T.px(x, y, at(R, tn)); }
  if (o.key) { const kx = Math.round(cx), ky = Math.round(yb - rise - t * 0.5); for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (Math.abs(i) <= 3 - Math.abs(j) * 0.4) T.px(kx + i, ky + j, at(R, b + 1.4 - (j > 1 ? 1.4 : 0) + (i > 1 ? 0.5 : 0))); } }
// the arch's own soffit shade: the inner edge of the ring is darker on the left, lit on the right (call after the hole is filled)
// ---- water -------------------------------------------------------------------------------------------------------------
// flat bands of water from y0 to y1: broken glints, darker with depth; o.tone = 0 (teal) .. 1 (dark)
export function water(T, y0, y1, o = {}) {
  const sd = o.seed ?? 5, L = y1 - y0; let y = y0, k = 0;
  while (y < y1) { const bh = 2 + Math.floor(hash(k, 2, sd) * 3) + (y - y0 > L * 0.5 ? 1 : 0), d = (y - y0) / Math.max(1, L), top = k === 0;
    const base = top ? 3.4 : 2.6 - d * 1.5 + (hash(k, 4, sd) < 0.4 ? 0.7 : 0);
    for (let j = 0; j < bh && y + j < y1; j++) for (let x = 0; x < W; x++) T.px(x, y + j, at(Ic, base + (o.tone || 0) * -1 + (j === 0 && !top ? 0.4 : j === bh - 1 ? -0.4 : 0)));
    const seg = 10 + Math.floor(hash(k, 6, sd) * 18), ph = Math.floor(hash(k, 8, sd) * seg);
    for (let x = 0; x < W; x++) { const u = Math.floor((x + ph) / seg); if (hash(u % Math.round(W / seg + 1), k, sd + 3) < (top ? 0.55 : 0.34 - d * 0.2)) { const ln = Math.max(3, Math.floor(seg * 0.5)), lx = (x + ph) % seg; if (lx < ln) T.px(x, y, at(Ic, top ? 5 : 4.2 - d * 2)); } }
    y += bh; k++; } }
// mirror what stands above the waterline y = yw into the water below it, in broken, cooler, darker bands
export function reflect(T, yw, y1, o = {}) {
  const dep = o.depth ?? 60, dk = o.dark ?? 1.6;
  for (let y = yw; y < y1; y++) { const sy = yw - 1 - (y - yw) * (o.k ?? 1) ; if (sy < 0) break; const r = y - yw; if (r % 4 === 3 || (r > dep * 0.5 && r % 4 === 1)) continue;
    const sh = Math.round(Math.sin(r * 1.7 + hash(r, 1, 3) * 6) * (1 + r / 24));
    for (let x = 0; x < W; x++) { const c = T.get(x + sh, Math.floor(sy)); if (!(c >>> 24)) continue; const l = lum(c); if (l < 0.07) continue; T.px(x, y, at(Ic, 0.2 + l * 4.6 * (1 - r / (dep * 1.8)) - dk * 0.3)); } } }
// a falling thread (3 wide: dark, bright, glint), broken by brighter runs; foam and two ring bands where it lands on y1
export function thread(T, x, y0, y1, o = {}) {
  const w = o.w ?? 3, sd = o.seed ?? 2;
  for (let y = y0; y < y1; y++) { const k = Math.floor((y + hash(x, 1, sd) * 30) / 6), br = hash(k, x, sd) < 0.3;
    for (let i = 0; i < w; i++) T.px(x + i, y, at(Ic, i === 0 ? 2.8 : i === w - 1 ? (br ? 6 : 5) : br ? 5 : 4)); }
  if (o.foot !== false) { const f = o.foam ?? 8; for (let i = -f; i <= f + w; i++) { const e = Math.abs(i - w / 2); if (e < f - 1) T.px(x + i, y1, at(Mi, 2)); if (e < f - 3) T.px(x + i, y1 - 1, at(Ic, 6)); }
    for (let i = -f - 6; i <= f + 6 + w; i++) if (Math.abs(i - w / 2) < f + 5 && Math.abs(i - w / 2) > f - 2) T.px(x + i, y1 + 2, at(Ic, 4)); for (let i = -f - 12; i <= f + 12 + w; i++) if (Math.abs(i - w / 2) < f + 11 && Math.abs(i - w / 2) > f + 4 && hash(x + i, 2, 6) < 0.6) T.px(x + i, y1 + 5, at(Ic, 3)); } }
// ---- light ------------------------------------------------------------------------------------------------------------
// a shaft of moonlight from the upper right: parallelogram of width wd from (x, y0) sloping dx to the lower left; lifts what is painted
export function shaft(T, x, y0, y1, wd, dx, steps = 2, o = {}) {
  for (let y = y0; y < y1; y++) { const t = (y - y0) / (y1 - y0), xs = Math.round(x + dx * t), w2 = Math.round(wd * (1 + (o.spread ?? 0.3) * t));
    T.map(xs, y, xs + w2, y + 1, (c, px) => { const e = Math.min(px - xs, xs + w2 - 1 - px), k = e < 1 ? 0 : e < 3 ? 1 : steps, f = t > 0.6 ? Math.min(k, 1) : k; return f > 0 ? lit(c, f) : c; }); } }
// ---- things -----------------------------------------------------------------------------------------------------------
export function reed(T, x, yb, h, o = {}) { const lean = o.lean ?? 0, b = o.b ?? 2;
  for (let j = 0; j < h; j++) { const t = j / h, xx = Math.round(x + lean * t * t); T.px(xx, yb - j, at(Lf, 1.5 + (b - 2) * 0.5 + t * 1.4)); if (j > 0 && o.w2) T.px(xx + 1, yb - j, at(Gr, 1 + t * 1.5)); }
  if (o.head) for (let j = 0; j < 7; j++) { const xx = Math.round(x + lean), yy = yb - h + 1 + j; T.px(xx, yy, at(Bk, 2.4)); T.px(xx + 1, yy, at(Bk, 3.4)); T.px(xx - 1, yy, at(Bk, 1.4)); if (j === 0) T.px(xx, yy - 1, at(Bk, 3)); } }
export function reedClump(T, x, yb, n, h, sd = 1) { for (let i = 0; i < n; i++) { const hh = h * (0.6 + hash(i, sd, 3) * 0.5), lean = (hash(i, sd, 4) - 0.5) * 9; reed(T, x + i * 2 - n, yb, Math.round(hh), { lean, head: hash(i, sd, 5) > 0.82, b: 2 + (i % 2) }); } }
// iron strap or band
export const band = (T, x0, y0, x1, y1, R = Ir, b = 2.6) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(R, y === y0 ? b + 1.4 : y === y1 - 1 ? b - 1.4 : x === x1 - 1 ? b + 0.6 : b)); };
// a square timber post / beam in wet black oak
export function timber(T, x0, y0, x1, y1, b = 2.4, hz = false) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const e = hz ? (y - y0) / (y1 - y0 - 1 || 1) : (x - x0) / (x1 - x0 - 1 || 1); let t = b + (e < 0.15 ? 1.2 : e > 0.85 ? -1.3 : 0); const g = hz ? hash(Math.floor(x / 6), y, 8) : hash(x, Math.floor(y / 6), 8); if (g < 0.14) t -= 0.8; T.px(x, y, at(Wd, t)); } }
export const bolt = (T, x, y) => { T.px(x, y, at(Ir, 4.4)); T.px(x, y + 1, at(Ir, 1)); };
// rust patches on iron (clusters) in box
export function rust(T, x0, y0, x1, y1, th = 0.6, sd = 5) { T.map(x0, y0, x1, y1, (c, x, y) => { const v = vn(x, y, 5, sd); return Ir.includes(c) && v > th ? at(Rs, 1 + (v - th) * 7) : c; }); }
// a flat dark ground that every strip stands on (a wet walk, a skirting)
export function walk(T, y0, y1, b = 3) { for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) { const r = y - y0; let t = r === 0 ? b + 1.4 : r === 1 ? b + 0.4 : b - 1 - r * 0.25; if (r > 1 && hash(x >> 3, r, 6) < 0.1) t -= 0.5; T.px(x, y, at(St, t)); } }
// fill the whole strip from fn(x, y)
export const fillAll = (T, y0, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) T.px(x, y, fn(x, y)); };
// vertical gradient in bands (a dark far void that lightens to the horizon)
export function gradient(T, y0, y1, R, from, to, steps = 6) { for (let y = y0; y < y1; y++) { const t = (y - y0) / (y1 - y0), k = Math.floor(t * steps) / steps, v = from + (to - from) * k; for (let x = 0; x < W; x++) T.px(x, y, at(R, v + (bayer(x, y) - 0.5) * 0.5 * (Math.abs(t * steps - Math.round(t * steps)) < 0.12 ? 1 : 0))); } }
// a cresset: iron basket on a post with a small flame (the flame is baked in the strip only as a tiny lit patch, never a light source)
export function cresset(T, x, y, o = {}) { const s = o.s ?? 1;
  for (let j = 0; j < 10 * s; j++) T.px(x, y + 6 + j, at(Ir, 2.4)); for (let i = -3; i <= 3; i++) { T.px(x + i, y + 4, at(Ir, 3 + (i > 0 ? 0.8 : 0))); T.px(x + i, y + 5, at(Ir, 1.6)); } for (let i = -4; i <= 4; i++) T.px(x + i, y + 3, at(Ir, 3.6));
  for (let j = 0; j < 7; j++) { const hw = Math.max(0, Math.round(2.2 - j * 0.3)); for (let i = -hw; i <= hw; i++) T.px(x + i, y + 2 - j, at(Fl, j < 2 ? 2 : j < 4 ? 3 : 4)); } T.px(x, y + 2, at(Fl, 4)); }
// silhouette helper: a transparent canvas painted in one dark ramp tone with a one-step lighter upper-right rim
export function rim(T, d = 1) { const src = new Uint32Array(T.d), A = (x, y) => (src[(((y % T.h) + T.h) % T.h) * W + (((x % W) + W) % W)] >>> 24) && y >= 0 && y < T.h;
  for (let y = 0; y < T.h; y++) for (let x = 0; x < W; x++) { if (!(src[y * W + x] >>> 24)) continue; if (!A(x, y - 1) || !A(x + 1, y)) T.d[y * W + x] = lit(src[y * W + x], d); } }
// ---- round things, lit from the right ---------------------------------------------------------------------------------
const cyT = (u) => (u < 0.12 ? -1.6 : u < 0.3 ? -0.8 : u < 0.55 ? 0 : u < 0.75 ? 0.8 : u < 0.92 ? 1.5 : 0.6);
// a vertical cylinder (column, barrel, pipe standing): x0..x1, y0..y1; o.joints = every n rows a darker seam
export function cylV(T, x0, y0, x1, y1, R, b, o = {}) { const w = x1 - x0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { let t = b + cyT((x - x0 + 0.5) / w); if (o.joints && (y - y0) % o.joints === 0) t -= 1.4; else if (o.joints && (y - y0) % o.joints === 1) t += 0.5; if (o.grain && hash(x, Math.floor(y / 4), 6) < 0.1) t -= 0.7; T.px(x, y, at(R, t)); } }
// a horizontal cylinder (pipe, drum): lit on the upper edge
export function cylH(T, x0, y0, x1, y1, R, b, o = {}) { const h = y1 - y0;
  for (let y = y0; y < y1; y++) { const u = 1 - (y - y0 + 0.5) / h; for (let x = x0; x < x1; x++) { let t = b + cyT(u); if (o.joints && (x - x0) % o.joints === 0) t -= 1.4; else if (o.joints && (x - x0) % o.joints === 1) t += 0.5; T.px(x, y, at(R, t)); } } }
// a flange (a wider ring) round a pipe: horizontal pipe at x, vertical extent y0..y1
export const flangeV = (T, x, y0, y1, R = Ir, b = 3) => { for (let y = y0; y < y1; y++) { T.px(x, y, at(R, b - 1)); T.px(x + 1, y, at(R, b + 0.4)); T.px(x + 2, y, at(R, b + 1.4)); } };
export const flangeH = (T, y, x0, x1, R = Ir, b = 3) => { for (let x = x0; x < x1; x++) { T.px(x, y, at(R, b + 1.4)); T.px(x, y + 1, at(R, b + 0.2)); T.px(x, y + 2, at(R, b - 1)); } };
// a lit rectangle of stone in 3 tones (a plinth, a pier face)
export function slab(T, x0, y0, x1, y1, b = 3.4, R = St) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(R, y === y0 ? b + 1.6 : x === x1 - 1 ? b + 1 : y === y1 - 1 ? b - 1.4 : x === x0 ? b - 0.8 : b)); }
// copy of the canvas (for arch holes that show what is behind)
export const clone = (T) => { const c = new Tx(T.h); c.d.set(T.d); return c; };
// the wet stone quay a strip stands on: flags with a worn lit lip and a dark seam
export function quay(T, y0, h = 12) { for (let y = y0; y < y0 + h; y++) for (let x = 0; x < W; x++) { const r = y - y0; let t = r === 0 ? 5 : r === 1 ? 4 : 3.2 - r * 0.12; const k = Math.floor((x + (r < 6 ? 0 : 20)) / 40), seam = (x + (r < 6 ? 0 : 20)) % 40;
  if (r === 6) t = 2; else if (seam === 0 && r !== 0) t = 1.6; else if (hash(k, r < 6 ? 0 : 1, 3) < 0.2) t -= 0.7; T.px(x, y, at(St, t)); } }
// a cornice / coping: a lit top course, a shadowed band under it
export function coping(T, y, h = 8) { for (let j = 0; j < h; j++) for (let x = 0; x < W; x++) { const t = j === 0 ? 5.4 : j < h - 3 ? 4 : j === h - 3 ? 2.6 : 1.4; T.px(x, y + j, at(St, t - (x % 64 === 0 ? 1 : 0))); } }
// a window-like void fill: dark gradient with a pale far light low down (o.light = [x, y, r])
export const voidFill = (b0 = 0.4, b1 = 1.6, y0 = 0, y1 = 200) => (x, y) => at(St, b0 + (b1 - b0) * Math.min(1, Math.max(0, (y - y0) / (y1 - y0))));
// a straight bar of width w from (x0, y0) to (x1, y1): lit on its right/upper side
export function lineT(T, x0, y0, x1, y1, w, R, b, o = {}) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5) + 1, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1; let nx = -dy / L, ny = dx / L; if (nx - ny < 0) { nx = -nx; ny = -ny; }
  for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + dx * t, y = y0 + dy * t; for (let q = 0; q < w; q++) { const u = w === 1 ? 0.5 : q / (w - 1) - 0.5, tone = b + (w > 1 ? (u > 0.3 ? 1.2 : u < -0.3 ? -1.1 : 0) : 0) + (o.grain && hash(Math.floor(t * L / 5), q, 7) < 0.12 ? -0.7 : 0); T.px(Math.round(x + nx * u * (w - 1)), Math.round(y + ny * u * (w - 1)), at(R, tone)); } } }
// a ring (rim) between radii r0 and r1, lit on the upper right
export function ringT(T, cx, cy, r0, r1, R, b, o = {}) { for (let y = Math.floor(cy - r1); y <= Math.ceil(cy + r1); y++) for (let x = Math.floor(cx - r1); x <= Math.ceil(cx + r1); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d < r0 || d >= r1) continue; const l = dx / d * 0.6 - dy / d * 0.75; if (o.a0 !== undefined) { const a = Math.atan2(dy, dx); if (a < o.a0 || a > o.a1) continue; } T.px(x, y, at(R, b + (l > 0.4 ? 1.1 : l < -0.4 ? -1 : 0) + (o.grain && hash(Math.floor(Math.atan2(dy, dx) * 6), Math.floor(d), 5) < 0.14 ? -0.7 : 0))); } }
