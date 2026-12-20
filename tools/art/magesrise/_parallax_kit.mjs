// Mages' Rise parallax kit: strips of 512 that wrap left-right (the Cv canvas wraps every write), a clear high night over the Rise (sky banded in the sky ramp,
// dithered only between bands, a few stars, thin level stratus, the moon in two strips at most), the Rise's architecture painted with the bgobj kit (the same
// constructions: one design for the ward-tower, the loggia, the gate, the dome) on transparent layers, each layer FOGGED toward the night (depth is VALUE: far
// = darker, cooler, nearer the sky) with its runes and crystals stepped down inside their own ramps rather than mixed away, a cold moon rim where a layer meets
// the sky. Lit panes are few and blue (glass), painted after the fog, dimmer the farther they stand. Buildings stay near life size, only dimmer.
// Silhouettes are masks coloured in depth values (violet-black near, the sky's own blues far) with a cold rim on tops and right faces, over alpha sky, standing
// on an opaque foot of the Rise's rock.
import * as K from './_bgobj_kit.mjs';
import { ENV } from '../palette.mjs';
export * from './_bgobj_kit.mjs';
export { K };
const { Cv, at, hash, lit, pn, Dp, St, Cd, Sk, Mi, Mo, Ir, Pl, Mb, Gv, Gl, Ic, Bk, Bz, Go, Wd, bayer, mix } = K;
export const W = 512;
export const Tx = (h) => new Cv(W, h, true);
export const fb = (x, seed = 0, y = 0) => pn(x, 128, seed, y) * 0.5 + pn(x, 32, seed + 3, y) * 0.3 + pn(x, 8, seed + 7, y) * 0.2;

// ---- the sky --------------------------------------------------------------------------------------------------------------------------------------------------------
export function sky(T, H, o = {}) { const t0 = o.top ?? 0.8, t1 = o.bot ?? 3.9, y1 = o.y1 ?? H * 0.8;
  for (let y = 0; y < H; y++) { const q = Math.min(1, y / y1), v = t0 + (t1 - t0) * Math.pow(q, o.pow ?? 1.2), k = Math.floor(v), fr = v - k; for (let x = 0; x < W; x++) T.px(x, y, at(Sk, k + (fr > bayer(x, y) ? 1 : 0))); }
  if (o.stars) stars(T, 2, o.stars[0], o.stars[1] ?? 22, o.ss ?? 3);
  if (o.moon) moon(T, ...o.moon);
  for (const c of o.clouds ?? []) stratus(T, ...c); }
// the moon: a disc in the moon ramp, lit from its upper right, three soft maria; a two-step halo lifting the sky round it (dithered at its edge only)
export function moon(T, cx, cy, r = 9) { const halo = r * 2.3;
  for (let y = Math.floor(cy - halo); y <= cy + halo; y++) for (let x = Math.floor(cx - halo); x <= cx + halo; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), c = T.get(x, y); if (!(c >>> 24) || d <= r || d >= halo) continue; const q = 1 - (d - r) / (halo - r), k = Math.floor(q * 2.1 + (bayer(x, y) - 0.5) * 0.8); if (k > 0) T.px(x, y, lit(c, k)); }
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { if (Math.hypot(x + 0.5, y + 0.5) > r) continue; let t = 1.5 + (x - y * 0.6) / r; if ([[-0.3, -0.2, 0.28], [0.25, 0.35, 0.22], [-0.2, 0.45, 0.15]].some(([a, b, c]) => Math.hypot((x + 0.5) / r - a, (y + 0.5) / r - b) < c)) t -= 0.9; T.px(cx + x, cy + y, at(Mo, t)); } }
export function stars(T, y0, y1, n, seed = 1) { for (let i = 0; i < n; i++) { const x = Math.floor(hash(i, 1, seed) * W), y = y0 + Math.floor(hash(i, 2, seed) * (y1 - y0)); if (!(T.get(x, y) >>> 24)) continue;
    if (hash(i, 3, seed) > 0.85) { T.px(x, y, Mo[0]); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) T.px(x + dx, y + dy, Sk[5]); } else { T.px(x, y, Sk[6]); T.px(x + 1, y, Sk[5]); } } }
// a thin level bank of stratus: a flat foot at y, a ragged top, its upper edge (toward the moon) a step lighter
export function stratus(T, y, thick, seed = 3, x0 = 0, len = W) { for (let i = 0; i < len; i++) { const x = x0 + i, e = Math.min(i, len - i) / 22, h = Math.round(thick * Math.min(1, e) * (0.3 + 0.7 * fb(x, seed))); if (h < 1) continue;
    for (let j = 0; j < h; j++) T.px(x, y - j, j === h - 1 ? Cd[2] : j === 0 ? Cd[0] : Cd[1]); } }
// lift what lies in a band by up to k dithered steps (night air between two depths)
export function haze(T, y0, y1, k = 1) { for (let y = y0; y < y1; y++) { const q = 1 - Math.abs((y - (y0 + y1) / 2) / ((y1 - y0) / 2)); for (let x = 0; x < W; x++) { const c = T.get(x, y); if (!(c >>> 24)) continue; const v = q * k; const s = Math.floor(v + bayer(x, y) * 0.999); if (s > 0) T.px(x, y, lit(c, s)); } } }

// ---- depth: fog a painted layer toward the night, snapping to the master ramps; ward-glow, glass and crystal step down inside their own ramps instead -----------
const SET = []; for (const R of [Dp, St, Cd, Sk, Mi, Ir, Pl, Mb, Bk]) for (const c of R) SET.push([c, c & 255, (c >> 8) & 255, (c >> 16) & 255]);
const NN = new Map(); const nearest = (c) => { let r = NN.get(c); if (r) return r; const R = c & 255, G = (c >> 8) & 255, B = (c >> 16) & 255; let best = 1e9; r = c; for (const [cc, a, b, d] of SET) { const e = (a - R) ** 2 * 0.8 + (b - G) ** 2 + (d - B) ** 2 * 0.9; if (e < best) { best = e; r = cc; } } NN.set(c, r); return r; };
const KEEP = new Map(); for (const R of [Gv, Gl, Ic]) R.forEach((c, i) => KEEP.set(c, [R, i]));
export const FOG = Cd[1];
const RAMPS = new Map(); for (const R of Object.values(ENV)) if (Array.isArray(R)) R.forEach((c, i) => { if (!RAMPS.has(c)) RAMPS.set(c, [R, i]); });
export function fog(T, t, target = FOG, keep = false) { const cache = new Map(), st = Math.round(t * 3); for (let y = 0; y < T.h; y++) for (let x = 0; x < W; x++) { const c = T.get(x, y); if (!(c >>> 24)) continue; let r = cache.get(c);
    if (r === undefined) { const kp = KEEP.get(c) ?? (keep ? RAMPS.get(c) : null); r = kp ? kp[0][Math.max(0, kp[1] - (keep ? Math.round(t * 5) : st))] : nearest(mix(c, target, t) | 0xff000000); cache.set(c, r); } T.px(x, y, r); } }
export function comp(T, B) { for (let i = 0; i < B.d.length; i++) if (B.d[i] >>> 24) T.d[i] = B.d[i]; }
// the moon rim on what meets the sky in a layer: a cold line on tops, a dimmer one on right faces
export function rimSky(B, top = Cd[3], right = Cd[2]) { const out = []; for (let y = 0; y < B.h; y++) for (let x = 0; x < W; x++) { if (!B.a(x, y)) continue; if (!B.a(x, y - 1) && B.a(x, y + 1)) out.push([x, y, top]); else if (!B.a(x + 1, y) && B.a(x - 1, y) && B.a(x, y - 1)) out.push([x, y, right]); } for (const [x, y, c] of out) B.px(x, y, c); }

// build a strip: the sky (unless o.interior), then each layer far to near on its own transparent canvas (fogged by t, rimmed where it meets the sky), its late
// passes (lit panes) run after the fog onto the strip; layers: { t, fn(B, H, T), rim? } | { haze: [y0, y1, k] } | { post: fn(T, H) }
export const strip = (H, so, layers) => () => { const T = Tx(H); if (so.interior) { for (let i = 0; i < T.d.length; i++) T.d[i] = Dp[0]; } else sky(T, H, so);
  for (const Lr of layers) {
    if (Lr.haze) { haze(T, ...Lr.haze); continue; }
    if (Lr.post) { Lr.post(T, H); continue; }
    const B = Tx(H); B.L = []; B.dim = Lr.dim ?? Math.round((Lr.t ?? 0) * 2.4); Lr.fn(B, H, T); if (Lr.t) fog(B, Lr.t, Lr.target ?? FOG, Lr.keep); if (Lr.rim !== false && !so.interior) rimSky(B, Lr.t > 0.4 ? Cd[2] : Cd[3], Lr.t > 0.4 ? Cd[1] : Cd[2]); comp(T, B); for (const f of B.L) f(T); }
  return T; };

// ---- silhouettes: wrapping masks in depth values with a cold rim on top and right edges (value 9 = a thin line: no rim) ----------------------------------------------
export const SILPAL = { 1: [Pl[0], Cd[3], Cd[2]], 2: [Dp[2], Cd[3], Cd[2]], 3: [Sk[3], Cd[2], Cd[1]], 4: [Sk[4], Cd[2], 0], 5: [Dp[0], Cd[2], Cd[1]], 6: [Pl[1], Cd[3], Cd[2]], 10: [Gv[0], Gv[2], Gv[1]], 11: [Sk[2], Gv[1], 0], 12: [Gl[1], Gl[2], Gl[1]], 13: [Gl[0], Gl[1], 0], 9: [Dp[1], 0, 0], 8: [Dp[2], 0, 0], 7: [Sk[3], 0, 0],
  14: [Sk[2], 0, 0], 15: [Dp[0], 0, 0], 16: [Gv[1], Gv[2], Gv[2]], 17: [Gv[1], Gv[1], 0] };
// the darker value a notch in a ward-ring takes where the cone stands behind it (elsewhere the notch is open sky)
const NOTCH = { 1: 15, 2: 9, 3: 14, 4: 7, 5: 15, 6: 15 };
export class Sil {
  constructor(H) { this.h = H; this.m = new Uint8Array(W * H); }
  set(x, y, v = 1) { x = ((Math.floor(x) % W) + W) % W; y = Math.floor(y); if (y >= 0 && y < this.h) this.m[y * W + x] = v; }
  get(x, y) { x = ((Math.floor(x) % W) + W) % W; y = Math.floor(y); return y >= 0 && y < this.h ? this.m[y * W + x] : 0; }
  rect(x0, y0, x1, y1, v = 1) { for (let y = Math.floor(y0); y < Math.ceil(y1); y++) for (let x = Math.floor(x0); x < Math.ceil(x1); x++) this.set(x, y, v); }
  poly(pts, v = 1) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); } xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.set(x, y, v); } }
  fn(x0, x1, top, yb, v = 1) { for (let x = Math.floor(x0); x < Math.ceil(x1); x++) { const t = Math.round(top(x)); for (let y = t; y < yb; y++) this.set(x, y, v); } }
  seg(x0, y0, x1, y1, w = 2, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2) + 1; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) this.set(x - w / 2 + j, y - w / 2 + k, v); } }
  clear(x0, y0, x1, y1) { this.rect(x0, y0, x1, y1, 0); }
  ell(cx, cy, rx, ry, v = 1) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, w = (y + 0.5 - cy) / ry; if (u * u + w * w <= 1) this.set(x, y, v); } }
  paint(T, pal = SILPAL) { for (let y = 0; y < this.h; y++) for (let x = 0; x < W; x++) { const v = this.m[y * W + x]; if (!v) continue; const P = pal[v] ?? pal[1]; let c = P[0];
      if (P[1] && !this.get(x, y - 1) && this.get(x, y + 1) && this.get(x - 1, y) && !this.get(x + 1, y - 1)) c = P[1]; else if (P[2] && !this.get(x + 1, y) && this.get(x - 1, y) && this.get(x, y - 1)) c = P[2]; T.px(x, y, c); } }
}
// a silhouette strip: alpha above; fn(S, T, H) draws the masks and may return a late pass (dim panes, glints) run after the masks are painted
export const silTx = (H, fn, o = {}) => () => { const T = Tx(H), S = new Sil(H), post = fn(S, T, H); S.paint(T, o.pal ?? SILPAL); if (typeof post === 'function') post(T, H, S); return T; };
// a dim blue pane in a silhouette or a far layer (glass ramp, two values, a glazing bar), d = how dim (0 near .. 2 far)
export function pane(T, x, y, w = 3, h = 5, d = 1) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x + i, y + j, at(Gl, (j < h * 0.4 ? 2.6 : 2) - d)); if (w >= 4 && h >= 7) for (let j = 0; j < h; j++) T.px(x + (w >> 1), y + j, Dp[1]); }

// THE WARD-TOWER as a mask, the same design as K.wardTower: a drum (o.w px wide, 14..40 far off), its battered plinth, a corbelled gallery whose WARD-RING band is
// notched (the stones standing in it), the lozenge-slated cone with its flare, the finial rod and crystal point; k scales the details (not the width)
export function towerSil(S, cx, yb, o = {}) { const k = o.k ?? 1, w = o.w ?? 56 * k, h = (o.h ?? 240) * k, gy = yb - h, gw = w + Math.max(5, 9 * k), cap = (o.cap ?? 70) * k, v = o.v ?? 1, capW = Math.round(w * 0.84), bh = Math.max(5, Math.round(w * 0.24));
  S.rect(cx - w / 2 - 2, yb - 12 * k, cx + w / 2 + 2, yb + 2, v); S.rect(cx - w / 2, gy, cx + w / 2, yb, v);
  S.poly([[cx - w / 2, gy + 1], [cx - gw / 2, gy - 4], [cx + gw / 2, gy - 4], [cx + w / 2, gy + 1]], v); const pt = gy - 4 - bh; S.rect(cx - gw / 2, pt, cx + gw / 2, gy - 3, v);
  const fl = Math.max(1, Math.round(w * 0.05)), chw = (y) => { const q = Math.max(0, (pt - y) / cap); return (capW / 2) * (1 - q) + fl * Math.max(0, 1 - q / 0.16) ** 2; };
  for (let y = pt - cap; y < pt; y++) S.rect(cx - chw(y), y, cx + chw(y), y + 1, v);
  // the ward-ring: its stones standing in the band with a slot between each two (a dark slot where the cone rises behind, open sky beyond it)
  const nw = gw >= 22 ? 2 : 1, np = Math.max(4, Math.round(gw / 6)), nh = Math.max(2, Math.round(bh * 0.45));
  for (let x = Math.round(cx - gw / 2) + 2; x + nw < cx + gw / 2 - 1; x += np) for (let i = 0; i < nw; i++) for (let j = 0; j < nh; j++) S.set(x + i, pt + j, Math.abs(x + i + 0.5 - cx) < capW / 2 ? NOTCH[v] ?? 15 : 0);
  const fin = (o.fin ?? 12) * k; S.rect(cx - 0.5, pt - cap - fin, cx + 1, pt - cap, v); S.rect(cx - 1.5, pt - cap - fin * 0.5 - 1, cx + 2, pt - cap - fin * 0.5 + 1, v); S.poly([[cx - 1.5, pt - cap - fin], [cx + 0.5, pt - cap - fin - 4 * k - 1], [cx + 2.5, pt - cap - fin]], v);
  return { gy, pt, apex: pt - cap, tip: pt - cap - fin - 4 * k - 1 }; }
// a mass of ROOFS as an opaque mask foot (never under h0 tall, so the towers stand bedded in it): ranges of their own heights and widths under eave bands,
// a flat gable end now and then, a chimney-stack on a long range, a stair turret on a few; deterministic from the seed, wrapping
export function roofs(S, H, h0, v = 1, seed = 1, o = {}) { const vr = o.vary ?? 22; S.rect(0, H - h0, W, H, v); let x = Math.round(hash(0, 0, seed) * 30), i = 0;
  while (x < W) { const w = 38 + Math.round(hash(i, 1, seed) * 56), h = h0 + Math.round(hash(i, 2, seed) * vr), top = H - h, kd = hash(i, 3, seed); S.rect(x, top, x + w, H, v); S.rect(x - 2, top - 3, x + w + 2, top, v);
    if (kd > 0.62) { const cx = x + w / 2, hw = w / 2 + 2; S.poly([[cx - hw, top - 3], [cx, top - 3 - hw * 0.5], [cx + hw, top - 3]], v); }
    else if (kd < 0.18 && w > 56) turretSil(S, x + w - 10, top - 2, 10, 12, 13, v); else if (kd < 0.4) S.rect(x + Math.round(w * 0.3), top - 13, x + Math.round(w * 0.3) + 5, top - 3, v);
    x += w + Math.round(hash(i, 4, seed) * 10); i++; } }
// the ward-veil: curtains of dim violet light hanging in the sky, each over a stretch [x0, x1) (its ends tapering), made of rays 2..3 px wide with 1..3 px of
// sky between; as an aurora burns, each ray rises from the curtain's sinuous lower hem, solid for its first part (a 2 px brighter hem where the ray is strong)
// and then dithered away as it climbs, a step darker above; no line anywhere; painted only on empty sky. folds [[x0, x1, y0, amp, len, seed]]: the curtain
// spans y0 .. y0 + len + amp, as it always has
export function veil(T, folds, H) { for (const [x0, x1, y0, amp, len, sd] of folds) { let x = x0, i = 0;
    while (x < x1) { const rw = 2 + Math.floor(hash(i, 1, sd) * 2), gap = 1 + Math.floor(hash(i, 2, sd) * 3), str = 0.35 + 0.65 * hash(i, 3, sd);
      for (let xx = x; xx < Math.min(x + rw, x1); xx++) { const u = (xx - x0) / (x1 - x0), taper = Math.min(1, Math.min(u, 1 - u) * 5), hem = Math.round(y0 + len + amp * Math.sin(u * Math.PI * 2.2 + sd) + amp * 0.4 * Math.sin(u * Math.PI * 7 + sd * 2));
        const L = Math.round(len * taper * (0.5 + 0.5 * str)), solid = Math.round(L * 0.35);
        for (let j = 0; j < L; j++) { const y = hem - j; if (y < 0 || y >= H || (T.get(xx, y) >>> 24)) continue; if (j >= solid && bayer(xx, y) >= 1 - (j - solid) / (L - solid)) continue;
          T.px(xx, y, j < 2 && str > 0.6 && taper > 0.6 ? Gv[2] : j < L * 0.6 ? Gv[1] : Gv[0]); } }
      x += rw + gap; i++; } } }
// THE POINTED DOME as a mask, the same design as K.dome: two arcs struck from either side of the axis, on a drum, an open lantern and a small cone on its point
export function domeSil(S, cx, yb, R0, o = {}) { const k0 = o.kk ?? 1.3, rho = k0 * R0, off = rho - R0, H = Math.sqrt(rho * rho - off * off), v = o.v ?? 1, dh = o.drum ?? R0 * 0.55;
  S.rect(cx - R0 - 1, yb - dh, cx + R0 + 1, yb, v); S.rect(cx - R0 - 3, yb - dh - 3, cx + R0 + 3, yb - dh + 1, v);
  const b = yb - dh - 3; for (let y = Math.floor(b - H); y < b; y++) { const d = b - (y + 0.5), hw = Math.sqrt(Math.max(0, rho * rho - d * d)) - off; if (hw > 0.3) S.rect(cx - hw, y, cx + hw, y + 1, v); }
  const lw = Math.max(3, R0 * 0.16), lh = Math.max(4, R0 * 0.3), ly = b - H + 3; S.rect(cx - lw, ly - lh, cx + lw, ly, v); S.poly([[cx - lw - 1, ly - lh], [cx, ly - lh - lh * 0.9], [cx + lw + 1, ly - lh]], v); S.rect(cx - 0.5, ly - lh * 1.9 - 6, cx + 1, ly - lh * 1.9, v);
  return { top: b - H, ly, lh, lw, b }; }
// a CONE-capped drum as a mask (the minor towers and turrets): w, h, cap
export function turretSil(S, cx, yb, w, h, cap, v = 1) { S.rect(cx - w / 2, yb - h, cx + w / 2, yb, v); S.rect(cx - w / 2 - 2, yb - h - 4, cx + w / 2 + 2, yb - h, v); for (let y = yb - h - 4 - cap; y < yb - h - 4; y++) { const q = (yb - h - 4 - y) / cap, hw = (w / 2 + 1) * (1 - q) + 1.5 * Math.max(0, 1 - q / 0.16) ** 2; S.rect(cx - hw, y, cx + hw, y + 1, v); } S.rect(cx - 0.5, yb - h - 4 - cap - 7, cx + 1, yb - h - 4 - cap, v); }
// a pointed arch cut out of a mask (a bridge's span, an arcade's bay): its jambs to yb, springing at ys, w wide
export function archCut(S, cx, ys, w, yb, v = 0) { const A = K.archShape(cx, ys, w, { inset: 1, hs: 2 }); for (let y = Math.floor(A.apex); y < yb; y++) for (let x = Math.floor(cx - w / 2 - 1); x <= cx + w / 2 + 1; x++) if (A.inside(x, y) || (y >= A.yc && Math.abs(x + 0.5 - cx) < A.jw)) S.set(x, y, v); }
// the rock of the Rise as a mask foot: a ragged top between y and y + amp, quantized to beds
export function rockSil(S, top, H, v = 1, bed = 3) { S.fn(0, W, (x) => Math.round(top(x) / bed) * bed, H, v); }
