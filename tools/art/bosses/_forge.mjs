// The forge: what a boss painter needs to make a huge figure read as hand-pixelled sculpture instead of tubes and
// slabs. Everything is rasterised straight onto the grid from the master ramps (never a rotated or scaled bitmap, no
// alpha, no gradients): forms modelled from their own silhouette, trim, rivets, engraving, cracks, drapery in S folds,
// chains, bladed and hafted weapons built piece by piece, the four-tone smear, a moon rim along the top of the
// silhouette, and the clean-up and audit passes. Skipped by tools/bake_packs.mjs (the leading underscore).
//
// HOW A BOSS IS BUILT WITH IT (the Marble Warden, tools/art/bosses/cloister.mjs, is the worked example):
//   * a skeleton solved per pose (rig.mjs ikp), then every rigid part drawn in its OWN frame with joint(): the part's
//     origin is rounded to a whole pixel and its angle snapped to a step, so the same part at the same angle is the
//     same pixels wherever it is on the screen: an idle that breathes moves whole parts by whole pixels and nothing
//     swims or shimmers
//   * a part is several overlapping forms, not one: sculpt() models each from its silhouette (a lit bevel toward the
//     light, a dark one away from it, a flat or domed crown between), and gives back the form's mask so that trim(),
//     rivets(), engrave(), crack() and inlay() can be laid ON that form and nowhere else
//   * cloth is drape(): hung from a line of the body, falling to hem points the pose gives it (so it lags and settles),
//     cut in S folds with hard bands, a ragged hem in clusters
//   * a swing shows its smear on the one or two frames the weapon moves too fast to draw: smear() is Straker's
//     crescent (tools/art/straker_fx.mjs) in a foe's warm ramp
//   * before the outline: rim() (the moon along the upper silhouette), despeckle() (no orphan pixels), audit()
import { Img, C, clamp, lerp, bayer, hash } from '../px.mjs';
import { ribbon, dir, add, sub, len, LIGHT } from '../rig.mjs';
import * as PALETTE from '../palette.mjs';

export const INK = PALETTE.INK;
export const tone = (R, v, d = 0) => R[clamp(Math.floor(clamp(v) * (R.length - 0.001)) + d, 0, R.length - 1)];
export const step = (R, i) => R[clamp(i, 0, R.length - 1)];
export const unit = (a, b) => { const d = sub(b, a), l = len(d) || 1; return [d[0] / l, d[1] / l]; };
export const mid = (a, b, t = 0.5) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export const angOf = (a, b) => (Math.atan2(b[0] - a[0], b[1] - a[1]) * 180) / Math.PI;   // rig angle a -> b (0 down, 90 forward, 180 up)

// ---------------------------------------------------------------- every master ramp, and which ramp a colour is of
const RAMPS = []; (function walk(o) { for (const v of Object.values(o)) { if (Array.isArray(v) && v.length > 1 && v.every((c) => typeof c === 'number')) RAMPS.push(v); else if (v && typeof v === 'object' && !Array.isArray(v)) walk(v); } })(PALETTE);
const OF = new Map(); for (const R of RAMPS) R.forEach((c, i) => { const h = OF.get(c); if (!h || h.R.length < R.length) OF.set(c, { R, i }); });
export const rampOf = (c) => OF.get(c) || null;

// ---------------------------------------------------------------- a part's own frame, snapped to the grid
// origin o (frame pixels), length axis at rig angle a. The origin is rounded and the angle snapped to `q` degrees, so a
// rigid part is the same pixels in every frame that holds it at that angle. at(s, t): s along, t across (t > 0 is the
// side a quarter turn clockwise on screen from the axis); st(x, y) back again; k scales it (leave 1: 1:1 density).
export function joint(o, a, q = 3) {
  const an = q ? Math.round(a / q) * q : a, u = dir(an), n = [-u[1], u[0]], O = [Math.round(o[0]), Math.round(o[1])];
  const J = { o: O, a: an, u, n,
    at: (s, t = 0) => [O[0] + u[0] * s + n[0] * t, O[1] + u[1] * s + n[1] * t],
    st: (x, y) => { const dx = x + 0.5 - O[0], dy = y + 0.5 - O[1]; return [dx * u[0] + dy * u[1], dx * n[0] + dy * n[1]]; },
    pts: (list) => list.map((p) => J.at(p[0], p[1])),
    // a child frame hung at (s, t) of this one, turned by da
    sub: (s, t, da = 0, q2 = q) => joint(J.at(s, t), an + da, q2) };
  return J;
}
// mirror a list of (s, t) points across the part's axis
export const mirrorT = (pts) => [...pts, ...pts.slice().reverse().map(([s, t]) => [s, -t])];
// a closed outline from a centre line with half-widths: [[s, w], ...] -> polygon in (s, t)
export const lathe = (prof) => [...prof.map(([s, w]) => [s, -w]), ...prof.slice().reverse().map(([s, w]) => [s, w])];

// ---------------------------------------------------------------- modelling a form from its silhouette
export const ON = 0xffffffff;   // the colour a mask is drawn in
// cut an ellipse out of a mask (Img.ellipse cannot draw nothing)
export const hole = (M, cx, cy, rx, ry) => { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; if (u * u + v * v <= 1 && M.in(x, y)) M.d[y * M.w + x] = 0; } };
function maskOf(L, shape) { const m = new Img(L.w, L.h); if (typeof shape === 'function') shape(m); else if (shape instanceof Img) return shape; else m.poly(shape, ON); return m; }
// how far each pixel of the mask is from the mask's edge (chamfer 3-4, in pixels), inside the mask's bounds
function depthOf(m) {
  const b = m.bounds(); if (!b) return null; const w = b.w + 2, h = b.h + 2, D = new Float32Array(w * h), I = (x, y) => y * w + x;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) D[I(x, y)] = m.a(b.x + x - 1, b.y + y - 1) ? 1e4 : 0;
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { if (!D[I(x, y)]) continue; D[I(x, y)] = Math.min(D[I(x, y)], D[I(x - 1, y)] + 3, D[I(x, y - 1)] + 3, D[I(x - 1, y - 1)] + 4, D[I(x + 1, y - 1)] + 4); }
  for (let y = h - 2; y > 0; y--) for (let x = w - 2; x > 0; x--) { if (!D[I(x, y)]) continue; D[I(x, y)] = Math.min(D[I(x, y)], D[I(x + 1, y)] + 3, D[I(x, y + 1)] + 3, D[I(x + 1, y + 1)] + 4, D[I(x - 1, y + 1)] + 4); }
  return { b, w, h, at: (x, y) => { const i = x - b.x + 1, j = y - b.y + 1; return i < 0 || j < 0 || i >= w || j >= h ? 0 : D[I(i, j)] / 3; } };
}
// sculpt(L, shape, R, o): fill `shape` (a polygon in frame pixels, a mask, or fn(mask) that draws one) as a modelled
// form. The edge toward the light is a lit bevel `bevel` px deep, the edge away from it a shadow bevel, the crown
// between them R at `base` (0..1 along the ramp). o:
//   bevel 3      how deep the edge rounds over (px): 2 a plate, 4-6 a limb, 8-14 a great mass of muscle or cloth
//   base 0.5     the crown's tone; contrast 0.5: how far the bevels climb and fall from it
//   dome 0       > 0: the crown is not flat but leans to the light across the whole form (a boulder, a belly)
//   spec         metal: the brightest step where the lit bevel turns over (a hard glint line), `specAt` 0.82
//   core         a core shadow band (one step down) just inside the lit bevel's far side, as polished plate has
//   fn(x, y, v, d) -> v | { c }   change the tone (0..1) of a pixel (d: px from the edge): folds, grain, bands
// Returns the form's mask (for trim / rivets / engrave / inlay / crack).
export function sculpt(L, shape, R, o = {}) {
  const m = maskOf(L, shape), D = depthOf(m); if (!D) return m; const { b } = D, bev = o.bevel ?? 3, base = o.base ?? 0.5, con = o.contrast ?? 0.5;
  const cx = b.x + b.w / 2, cy = b.y + b.h / 2;
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
    if (!m.a(x, y)) continue; const d = D.at(x, y), k = clamp(d / bev), slope = 1 - k * k;
    let gx = D.at(x + 1, y) - D.at(x - 1, y), gy = D.at(x, y + 1) - D.at(x, y - 1); const gl = Math.hypot(gx, gy) || 1; gx /= gl; gy /= gl;   // points inward: the normal is its negative
    const lit = -(gx * LIGHT[0] + gy * LIGHT[1]);
    let v = base + lit * slope * con;
    if (o.dome) v += -(((x - cx) / (b.w / 2 || 1)) * LIGHT[0] + ((y - cy) / (b.h / 2 || 1)) * LIGHT[1]) * o.dome * (1 - slope * 0.5);
    if (o.core && lit > 0.2 && k > 0.92 && d < bev + 1.6) v -= 1 / R.length;
    let c = null; if (o.fn) { const r = o.fn(x, y, v, d); if (r && typeof r === 'object') c = r.c; else if (typeof r === 'number') v = r; }
    if (c === null) { c = tone(R, v); if (o.spec && lit > 0.35 && v > (o.specAt ?? 0.82) && d < bev) c = R[R.length - 1]; }
    if (c) L.px(x, y, c);
  }
  return m;
}
// draw onto a form only: fn(tmp) paints, and only the pixels inside `mask` are kept
export function inlay(L, mask, fn) { const t = new Img(L.w, L.h); fn(t); for (let i = 0; i < t.d.length; i++) if (t.d[i] >>> 24 && mask.d[i] >>> 24) L.d[i] = t.d[i]; }
// a band of another ramp along the inside of a form's edge (gilt edging on a plate, piping on a coat): `w` px wide,
// `inset` px in from the edge. Lit and shadowed by which way that stretch of edge faces. sides: fn(x, y) -> false to skip
export function trim(L, mask, R, o = {}) {
  const D = depthOf(mask); if (!D) return; const { b } = D, w = o.w ?? 2, ins = o.inset ?? 0;
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
    if (!mask.a(x, y)) continue; const d = D.at(x, y); if (d <= ins || d > ins + w) continue; if (o.only && !o.only(x, y)) continue;
    let gx = D.at(x + 1, y) - D.at(x - 1, y), gy = D.at(x, y + 1) - D.at(x, y - 1); const gl = Math.hypot(gx, gy) || 1, lit = -((gx / gl) * LIGHT[0] + (gy / gl) * LIGHT[1]);
    L.px(x, y, tone(R, (o.base ?? 0.55) + lit * 0.34 + (d - ins < 1.1 ? 0.08 : -0.06)));
  }
}
// rivets: 2 x 2 studs (a lit pixel pair over a dark pair) at points, kept to the mask if one is given
export function rivets(L, pts, R, mask) { for (const p of pts) { const x = Math.round(p[0]), y = Math.round(p[1]); if (mask && !(mask.a(x, y) && mask.a(x + 1, y + 1))) continue; L.px(x, y, R[R.length - 1]); L.px(x + 1, y, R[R.length - 2]); L.px(x, y + 1, R[Math.max(0, R.length - 3)]); L.px(x + 1, y + 1, R[0]); } }
// points every `gap` px along a polyline
export function along(pts, gap, off = 0) { const out = []; let need = off; for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], l = len(sub(b, a)); let t = need; while (t <= l) { out.push([a[0] + ((b[0] - a[0]) * t) / l, a[1] + ((b[1] - a[1]) * t) / l]); t += gap; } need = t - l; } return out; }
// an engraved line: a dark cut with a lit lip under it (the light comes from above), on the mask only
export function engrave(L, pts, R, mask, o = {}) {
  const dk = step(R, o.dark ?? 1), lt = step(R, o.light ?? R.length - 2);
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]))));
    for (let k = 0; k <= n; k++) { const x = Math.round(lerp(a[0], b[0], k / n)), y = Math.round(lerp(a[1], b[1], k / n)); if (mask && !mask.a(x, y)) continue; L.px(x, y, dk); if (o.lip !== false && (!mask || mask.a(x, y + 1)) && L.get(x, y + 1) !== dk) L.px(x, y + 1, lt); } }
}
// a crack: a jagged dark line from p along rig angle a for n px, forking; a lit lip on its lower side; mask only.
// `glow` (a ramp): the crack is lit from inside instead (ichor, embers): its hot step in the cut, a warm one beside it
export function crack(L, p, a, n, R, mask, o = {}) {
  let q = [p[0], p[1]], an = a; const seed = o.seed ?? 1, pts = [q];
  for (let i = 0; i < n; i += 3) { an += (hash(i, seed, 3) - 0.5) * (o.jag ?? 70); q = add(q, dir(an), 3); pts.push(q); if (o.fork !== false && i > 3 && hash(i, seed, 9) < 0.28) crack(L, q, an + (hash(i, seed, 5) < 0.5 ? 50 : -50), Math.round((n - i) * 0.5), R, mask, { ...o, fork: false, seed: seed + i }); an += (a - an) * 0.5; }
  if (o.glow) { const G = o.glow; for (let i = 0; i + 1 < pts.length; i++) { const A = pts[i], B = pts[i + 1], m = Math.max(1, Math.ceil(len(sub(B, A)))); for (let k = 0; k <= m; k++) { const x = Math.round(lerp(A[0], B[0], k / m)), y = Math.round(lerp(A[1], B[1], k / m)); if (mask && !mask.a(x, y)) continue; L.px(x, y, G[G.length - 2]); if (!mask || mask.a(x, y + 1)) L.px(x, y + 1, G[Math.max(0, G.length - 4)]); } } }
  else engrave(L, pts, R, mask, { dark: o.dark ?? 0, light: o.light });
}

// ---------------------------------------------------------------- cloth
// drape(L, top, hem, R, o): cloth hung from the polyline `top` (frame pixels, left to right or along the body) to the
// polyline `hem` (as many points; the pose moves them: that is the lag and the swing). Cut in S folds that run from
// top to hem: `folds` of them, each a lit crest, a mid slope and a deep channel, in hard bands; the folds lean with
// the cloth. o: folds 4, depth 0.3, base 0.48, phase 0, rag (px the hem is torn by, in clusters), lining (a ramp seen
// where a fold turns its back: the channel's far side), trim (a ramp) + trimW along the hem.
export function drape(L, top, hem, R, o = {}) {
  const n = top.length, poly = [...top, ...hem.slice().reverse()], m = new Img(L.w, L.h); m.poly(poly, ON);
  const b = m.bounds(); if (!b) return m; const F = o.folds ?? 4, dp = o.depth ?? 0.3, ph = o.phase ?? 0;
  // (u, v) of a pixel: u across the cloth 0..1, v down it 0..1, from the quads between top and hem
  const uv = (x, y) => { let best = null; for (let i = 0; i + 1 < n; i++) { const a = top[i], bb = top[i + 1], c = hem[i], d = hem[i + 1];
      for (let it = 0, v = 0.5; it < 2; it++) { const p0 = [lerp(a[0], c[0], v), lerp(a[1], c[1], v)], p1 = [lerp(bb[0], d[0], v), lerp(bb[1], d[1], v)], e = sub(p1, p0), l2 = e[0] * e[0] + e[1] * e[1] || 1, t = ((x - p0[0]) * e[0] + (y - p0[1]) * e[1]) / l2;
        const m0 = [lerp(a[0], bb[0], clamp(t)), lerp(a[1], bb[1], clamp(t))], m1 = [lerp(c[0], d[0], clamp(t)), lerp(c[1], d[1], clamp(t))], f = sub(m1, m0), f2 = f[0] * f[0] + f[1] * f[1] || 1; v = clamp(((x - m0[0]) * f[0] + (y - m0[1]) * f[1]) / f2);
        if (it === 1) { const err = Math.abs(t - clamp(t)); if (!best || err < best[2]) best = [(i + clamp(t)) / (n - 1), v, err]; } } }
    return best; };
  const rag = o.rag || 0;
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
    if (!m.a(x, y)) continue; const q = uv(x + 0.5, y + 0.5); if (!q) continue; const [u, v] = q;
    if (rag && v > 1 - (rag / (b.h || 1)) * (0.35 + hash(Math.floor(u * F * 3), o.seed ?? 0, 11))) { m.px(x, y, 0); continue; }
    // the fold wave: deeper toward the hem, gathered (shallow, tight) at the top
    const w = Math.sin((u * F + ph + v * (o.lean ?? 0.25)) * Math.PI * 2), amp = dp * (0.45 + 0.55 * v), lit = -LIGHT[0] * Math.cos((u * F + ph + v * (o.lean ?? 0.25)) * Math.PI * 2);
    let val = (o.base ?? 0.48) + w * amp * 0.55 + lit * amp * 0.5 + (0.5 - u) * (o.turn ?? 0.16) - v * (o.fall ?? 0.06);
    let c = tone(R, val);
    if (o.lining && w < -0.86 && v > 0.3) c = tone(o.lining, 0.3 + v * 0.3);
    if (o.trim && v > 1 - (o.trimW ?? 3) / (b.h || 1) - (rag ? 0.02 : 0)) c = tone(o.trim, 0.5 + w * 0.3);
    L.px(x, y, c);
  }
  return m;
}

// ---------------------------------------------------------------- chains
// links from a to b hanging with `sag` px of slack: face-on ovals and edge-on bars in turn, each 2 tones
export function chain(L, a, b, R, o = {}) {
  const sag = o.sag ?? 0, n = Math.max(2, Math.round(len(sub(b, a)) / (o.pitch ?? 5))), w = o.w ?? 2;
  for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(a[0], b[0], t)), y = Math.round(lerp(a[1], b[1], t) + Math.sin(t * Math.PI) * sag);
    if (i & 1) { L.rect(x - 1, y - w, 2, w * 2, R[Math.min(R.length - 1, 2)]); L.px(x - 1, y - w, R[R.length - 1]); }
    else { L.rect(x - w, y - 1, w * 2, 3, R[1]); L.hline(x - w + 1, x + w - 2, y - 1, R[R.length - 2]); L.px(x - 1, y, R[0]); } }
}

// ---------------------------------------------------------------- weapons, piece by piece, in the weapon's own frame
// All take J = joint(grip point, weapon angle) with s running from the pommel end toward the point.
// a straight blade from s0 to s1: half-width w, a ridge or a fuller down the middle, a bevelled edge, the tip `tip` px
// long; the flat that faces the light is a step brighter than the other; notches: [[s, side]] bites out of the edge
export function blade(L, J, s0, s1, w, R, o = {}) {
  const tip = o.tip ?? w * 2.4, taper = o.taper ?? 0.8, hw = (s) => (s > s1 - tip ? w * taper * ((s1 - s) / tip) ** (o.point ?? 0.8) : lerp(w, w * taper, (s - s0) / (s1 - tip - s0 || 1)));
  const litSide = J.n[0] * LIGHT[0] + J.n[1] * LIGHT[1] > 0 ? 1 : -1, m = new Img(L.w, L.h), poly = []; const N = 14;
  for (let i = 0; i <= N; i++) { const s = lerp(s0, s1, i / N); poly.push(J.at(s, -hw(s))); } for (let i = N; i >= 0; i--) { const s = lerp(s0, s1, i / N); poly.push(J.at(s, hw(s))); }
  m.poly(poly, ON); const b = m.bounds(); if (!b) return m;
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
    if (!m.a(x, y)) continue; const [s, t] = J.st(x, y), h = hw(s) || 1, k = t / h, side = Math.sign(k) * litSide; let i;
    if (o.notch && o.notch.some(([ns, nd]) => Math.abs(s - ns) < 1.6 && k * nd > 0.45)) { m.px(x, y, 0); continue; }
    if (Math.abs(k) > 0.72) i = side > 0 ? R.length - 1 : R.length - 3;                           // the ground edge: bright where it meets the light
    else if (o.fuller && Math.abs(t) < (o.fullerW ?? 1) && s < s1 - tip - 2 && s > s0 + 3) i = o.fullerI ?? 1;   // the fuller: a dark channel
    else if (!o.fuller && Math.abs(t) < 0.6) i = side >= 0 ? R.length - 2 : R.length - 3;          // the ridge
    else i = side > 0 ? R.length - 2 : R.length - 4;                                              // the two flats
    if (o.fuller && Math.abs(Math.abs(t) - (o.fullerW ?? 1) - 0.5) < 0.5 && k * litSide < 0 && s < s1 - tip - 2 && s > s0 + 3) i = R.length - 2;   // the fuller's lit lip
    L.px(x, y, step(R, Math.max(1, i)));
  }
  return m;
}
// a crossguard at s: quillons `span` half-long, `w` thick, curved toward the point by `curl` px at their ends, a block
// (ecusson) in the middle; R its metal
export function guard(L, J, s, span, R, o = {}) {
  const w = o.w ?? 3, curl = o.curl ?? 2, poly = []; const N = 8;
  for (let i = 0; i <= N; i++) { const t = lerp(-span, span, i / N), c = (Math.abs(t) / span) ** 2 * curl; poly.push([s + c - w / 2 - (Math.abs(t) > span - 2 ? -0.6 : 0), t]); }
  for (let i = N; i >= 0; i--) { const t = lerp(-span, span, i / N), c = (Math.abs(t) / span) ** 2 * curl; poly.push([s + c + w / 2 * (1 - (Math.abs(t) / span) * 0.35), t]); }
  const m = sculpt(L, J.pts(poly), R, { bevel: 1.6, base: 0.55, contrast: 0.42, spec: true });
  sculpt(L, J.pts([[s - w / 2 - 1, -w * 0.8], [s + w / 2 + 2, -w * 0.6], [s + w / 2 + 2, w * 0.6], [s - w / 2 - 1, w * 0.8]]), R, { bevel: 1.4, base: 0.6, spec: true });
  for (const t of [-span, span]) { const p = J.at(s + curl, t); L.rect(Math.round(p[0]) - 1, Math.round(p[1]) - 1, 3, 3, R[R.length - 3]); L.px(Math.round(p[0]) - 1, Math.round(p[1]) - 1, R[R.length - 1]); }   // the finials
  return m;
}
// a grip from s0 to s1, `w` half-wide: leather wrapped in a spiral (a turn every `pitch` px), wire between the turns
export function grip(L, J, s0, s1, w, R, o = {}) {
  const pitch = o.pitch ?? 4, wire = o.wire, litSide = J.n[0] * LIGHT[0] + J.n[1] * LIGHT[1] > 0 ? 1 : -1;
  L.poly(J.pts([[s0, -w], [s1, -w], [s1, w], [s0, w]]), (x, y) => { const [s, t] = J.st(x, y), k = (t / w) * litSide, q = (((s - s0 + t * 0.9) % pitch) + pitch) % pitch;
    if (q < 1) return wire ? wire[wire.length - 2] : R[0]; return step(R, k > 0.35 ? R.length - 2 : k < -0.4 ? 1 : 2); });
}
// a pommel at s: 'disc' | 'pear' | 'ring', radius r
export function pommel(L, J, s, r, R, o = {}) {
  const c = J.at(s, 0), kind = o.kind || 'disc';
  if (kind === 'pear') return sculpt(L, J.pts(lathe([[s + r * 0.6, r * 0.45], [s, r * 0.9], [s - r, r * 0.8], [s - r * 1.7, r * 0.3]])), R, { bevel: 2, base: 0.55, spec: true });
  const m = sculpt(L, (M) => M.ellipse(c[0], c[1], r, r, ON), R, { bevel: Math.max(1.5, r * 0.6), base: 0.55, dome: 0.2, spec: true });
  if (kind === 'ring') L.ellipse(c[0], c[1], Math.max(1, r - 2), Math.max(1, r - 2), 0);
  else if (o.gem) { L.rect(Math.round(c[0]) - 1, Math.round(c[1]) - 1, 2, 2, o.gem[o.gem.length - 2]); L.px(Math.round(c[0]) - 1, Math.round(c[1]) - 1, o.gem[o.gem.length - 1]); }
  return m;
}
// a haft from s0 to s1, half-width w: turned wood or iron with a lit side, bands (langets, rings) at `bands` [s, ...]
export function haft(L, J, s0, s1, w, R, o = {}) {
  const litSide = J.n[0] * LIGHT[0] + J.n[1] * LIGHT[1] > 0 ? 1 : -1, B = o.bandR || R;
  L.poly(J.pts([[s0, -w], [s1, -w], [s1, w], [s0, w]]), (x, y) => { const [s, t] = J.st(x, y), k = (t / w) * litSide;
    for (const bs of o.bands || []) if (Math.abs(s - bs) < (o.bandW ?? 1.5)) return step(B, k > 0.2 ? B.length - 1 : k < -0.4 ? 1 : B.length - 3);
    return step(R, k > 0.4 ? R.length - 2 : k < -0.35 ? 1 : R.length - 4 + ((Math.floor(s / 7) & 1) && Math.abs(k) < 0.3 ? 1 : 0)); });
}

// ---------------------------------------------------------------- the smear
// Straker's crescent (tools/art/straker_fx.mjs) for a foe: the path the weapon's head swept (frame pixels, tail first),
// `w` px wide at its fullest. Four hard tones: the body R[0], a pale band R[1], a paler one R[2] and the white rim
// R[3] on the outer side (`side` +1 / -1: which side of the path is the outside of the arc); the first third is only
// a broken tail in clusters. R: PHOBOS.smear (a foe's warm light) or GORE.flash.
// o.hard: no dither at all, solid from its thin tail to the tip (the foes' smears: 4 to 7 px wide, in the colours of what moves)
export function smear(L, pts, w, R, o = {}) {
  const side = o.side ?? 1, n = pts.length - 1; let tot = 0; const acc = [0]; for (let i = 0; i < n; i++) { tot += len(sub(pts[i + 1], pts[i])); acc.push(tot); }
  const wAt = (t) => Math.max(0.8, w * Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.5 + 0.0) ** 0.8 * (t > 0.93 ? (1 - t) / 0.07 * 0.6 + 0.4 : 1));
  for (const [off, k, ci] of [[0, 1, 0], [0.24, 0.66, 1], [0.36, 0.34, 2], [0.47, 0.12, 3]]) {
    const P = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)], u = unit(a, b), nn = [-u[1] * side, u[0] * side], t = acc[i] / tot; return add(p, nn, off * wAt(t)); });
    const W = pts.map((_, i) => Math.max(ci === 3 ? 1 : 0.8, wAt(acc[i] / tot) * k));
    ribbon(L, P, W, (s, u, x, y) => { const t = u / tot; if (o.hard) return t < 0.06 && ci ? 0 : R[ci]; if (t < 0.34) return ci < 2 && bayer(x >> 1, y >> 1) < t * 2.6 - 0.1 ? R[ci] : 0; if (ci === 0 && s * side < -0.55 && bayer(x, y) < 0.5) return 0; return R[ci]; }, { flat: true });
  }
}
// the arc a point at radius r about c sweeps from rig angle a0 to a1, as smear path points
export const arc = (c, r, a0, a1, n = 12) => Array.from({ length: n + 1 }, (_, i) => add(c, dir(lerp(a0, a1, i / n)), typeof r === 'function' ? r(i / n) : r));

// ---------------------------------------------------------------- finishing passes (before the outline goes on)
// the moon along the top of the silhouette: every pixel with nothing above it climbs `up` steps of its own ramp (and
// one with nothing above AND nothing up-left of it one more, `peak`), so a dark figure still reads against dark stone.
// keep(c) -> true leaves a colour alone (a glow, a smear)
export function rim(img, o = {}) {
  const src = Img.from(img), up = o.up ?? 1;
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) {
    const c = src.get(x, y); if (!(c >>> 24) || src.a(x, y - 1)) continue; if (o.keep && o.keep(c)) continue; const r = OF.get(c); if (!r) continue;
    if (o.only && !o.only(x, y, r.R)) continue;
    img.px(x, y, step(r.R, Math.min(r.R.length - (o.cap ?? 1), r.i + up + (o.peak && !src.a(x - 1, y) ? 1 : 0))));
  }
  return img;
}
// no orphan pixels: a pixel none of whose eight neighbours shares its colour takes the commonest colour beside it.
// keep(c, x, y) -> true protects deliberate single pixels (an eye's glint)
export function despeckle(img, o = {}) {
  const src = Img.from(img); let n = 0;
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) {
    const c = src.get(x, y); if (!(c >>> 24)) continue; let same = 0; const seen = new Map();
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { if (!i && !j) continue; const q = src.get(x + i, y + j); if (q === c) same++; else if (q >>> 24 && (!i || !j)) seen.set(q, (seen.get(q) || 0) + 1); }
    if (same || !seen.size || (o.keep && o.keep(c, x, y))) continue;
    let best = c, bn = 0; for (const [q, k] of seen) if (k > bn) { bn = k; best = q; } if (bn >= 2) { img.px(x, y, best); n++; }
  }
  return n;
}
// what is wrong with a finished frame (before its outline): colours off the master ramps, soft alpha, orphan pixels
export function audit(img) {
  let off = 0, soft = 0, orphan = 0, n = 0; const offs = new Set();
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const c = img.get(x, y), a = c >>> 24; if (!a) continue; n++; if (a < 255) soft++; if (!OF.has(c) && c !== INK && c !== 0xffffffff) { off++; offs.add(c); }
    let same = 0; for (let j = -1; j <= 1 && !same; j++) for (let i = -1; i <= 1; i++) if ((i || j) && img.get(x + i, y + j) === c) { same = 1; break; } if (!same) orphan++; }
  return { n, off, soft, orphan, offs: [...offs].slice(0, 6).map((c) => '#' + [c & 255, (c >> 8) & 255, (c >> 16) & 255].map((v) => v.toString(16).padStart(2, '0')).join('')) };
}
// the largest flat run of one colour in a frame, as [colour, pixels]: a great slab of one tone is a flat fill
export function flattest(img) {
  const seen = new Uint8Array(img.w * img.h); let best = [0, 0];
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const i0 = y * img.w + x, c = img.d[i0]; if (!(c >>> 24) || seen[i0]) continue; let n = 0; const st = [i0]; seen[i0] = 1;
    while (st.length) { const i = st.pop(); n++; const px = i % img.w, py = (i / img.w) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = px + dx, Y = py + dy; if (X < 0 || Y < 0 || X >= img.w || Y >= img.h) continue; const j = Y * img.w + X; if (!seen[j] && img.d[j] === c) { seen[j] = 1; st.push(j); } } }
    if (n > best[1]) best = [c, n]; }
  return best;
}

// ---------------------------------------------------------------- coming apart
// crumble(img, k, floor): a finished figure (before its outline) broken into chunks that drop and spread, k = 0 whole
// .. 1 a heap on the floor row. Every chunk is a patch of the picture moved by whole pixels (nothing is scaled or
// turned); the higher a chunk the later it lets go, so the figure gives way from the feet up and the head falls last.
// o: cell 13 (the chunk size), spread 60 (px a chunk may slide sideways), seed
export function crumble(img, k, floor, o = {}) {
  const cell = o.cell ?? 13, out = new Img(img.w, img.h), b = img.bounds(); if (!b) return out; const seed = o.seed ?? 1;
  const chunks = new Map();
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) { const c = img.get(x, y); if (!(c >>> 24)) continue; const j = Math.floor((y - x * 0.22) / cell), i = Math.floor((x + y * 0.36 + (j & 1) * (cell >> 1) + Math.floor(hash(j, seed, 2) * 5)) / cell), key = i + ',' + j; let ch = chunks.get(key); if (!ch) chunks.set(key, (ch = { i, j, px: [], y1: 0 })); ch.px.push([x, y, c]); if (y > ch.y1) ch.y1 = y; }
  const list = [...chunks.values()].sort((p, q) => q.j - p.j);   // the lowest first: later chunks land on the heap
  const top = new Int32Array(img.w).fill(floor);                  // how high the heap stands in each column
  for (const ch of list) {
    const h = (floor - ch.y1) / (b.h || 1), start = h * 0.4, t = clamp((k - start) / (1 - start + 0.001)); if (t <= 0) { for (const [x, y, c] of ch.px) out.px(x, y, c); continue; }
    const dx = Math.round((hash(ch.i, ch.j, seed) - 0.5) * 2 * (o.spread ?? 60) * Math.sqrt(t) * (0.35 + h));
    let xs = 0; for (const q of ch.px) xs += q[0]; const mx = clamp(Math.round(xs / ch.px.length) + dx, 0, img.w - 1), rest = Math.max(0, top[mx] - 1 - ch.y1);   // it comes to rest where its middle meets the heap (chunks lap over one another)
    const dy = Math.max(0, Math.min(rest, Math.round(t * t * (floor - ch.y1 + 30))));
    for (const [x, y, c] of ch.px) out.px(x + dx, y + dy, c);
    if (dy >= rest - 0.5) { let y0 = 1e9; for (const q of ch.px) y0 = Math.min(y0, q[1] + dy); const lift = Math.round((ch.y1 + dy - y0) * 0.45); for (let X = Math.max(0, mx - (cell >> 1)); X <= Math.min(img.w - 1, mx + (cell >> 1)); X++) top[X] = Math.min(top[X], ch.y1 + dy - lift); }
  }
  return out;
}
