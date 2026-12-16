// Mages' Rise: kit for the WALL, CEILING and FRONT-layer scenery (parts _scenery_w / _x / _y / _z). Read-only for everyone else.
// The look (docs/briefs/art-magesrise.md): WARDS. Ward-stone (pool, stone) dressed and cut with glyphs whose cuts glow a faint cold violet
// (glassV 2..3, a step or two over the cut, never a halo); brass ward-nails (gold 1..3, bronze) small; crystal (glassV, glass, ice) as
// columnar prisms in rock; royal-blue cloth (glass 1..3); the Duke's dulled ochre (OC: ragB and gold 0..1) on chain, sash and wax; slate
// and iron. One light, the moon, upper right: tops +2, east +1, west and feet -1. Outline ink ENV.deep[0], selective.
import { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp };
export const OL = E.deep[0];
export const PL = E.pool, ST = E.stone, DP = E.deep, I = E.iron, GD = E.gold, BZ = E.bronze, GV = E.glassV, GL = E.glass, IC = E.ice,
  WD = E.wood, BK = E.bark, MO = E.moon, MS = E.mist, CL = E.cloud, SK = E.sky, MB = E.marble;
export const RB = Z.ragB, GB = Z.gambeson, BN = Z.bone, SH = Z.shroud, RU = Z.rust;
// the Duke's dulled ochre (paint on his chains, his sash, his wax): every tone a master-ramp colour, ordered dark to light
export const OC = [Z.ragB[0], E.gold[0], Z.ragB[1], E.gold[1], Z.ragB[3]];
// brass, kept small and dull: gold 1..3 with bronze under it
export const BR = [E.bronze[1], E.bronze[2], E.gold[1], E.bronze[4], E.gold[2], E.gold[3]];
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
export const LX = 0.6, LY = -0.8;                       // the light, upper right (screen y down)

// a prop: fn(img) paints (leave 1 px free round it for the outline) and may return flame points; after(img) paints over the outline
export function mk(w, h, fn, after, o = {}) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); if (after) after(img); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const item = (k, title, at, paint, extra = {}) => ({ k, title, at, paint, ...extra });
export const front = (k, title, paint) => item(k, title, 'floor', paint, { layer: 'front' });
// a wall item whose lowest edge sits `foot` px over the floor (the engine mounts wall pieces 48 up by default; the baker crops, so the anchor carries the lift)
export function lift(it, foot) { const r = it.paint(), im = r.img || r, b = im.bounds(); return { ...it, anchor: [Math.floor(b.w / 2), b.h + (foot - 48)] }; }
// paint only over pixels already painted / step a painted pixel along its own ramp
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
const RAMPS = [PL, ST, DP, I, GD, BZ, GV, GL, IC, WD, BK, RB, GB, BN, SH, RU, MS, CL, SK, MB, OC, BR], LOOK = new Map();
for (const R of RAMPS) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
export function step(img, x, y, d = 1) { if (!img.a(x, y)) return; const e = LOOK.get(img.get(x, y)); if (e) img.px(x, y, idx(e[0], e[1] + d)); }
export function shade(img, x, y, w, h, d = -1, test) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (!test || test(x + i, y + j)) step(img, x + i, y + j, d); }

// ---------------------------------------------------------------- blocks, bars, nails
// a lit block (top +hi, east +1, foot -1, west -1)
export function block(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1 && w > 1) t += 1; if (j === h - 1 && h > 1) t -= o.lo ?? 1; else if (i === 0 && w > 2) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// a flat bar: lit on top (horizontal) or east (vertical)
export function bar(img, x, y, w, h, b = 3, R = I) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h >= w ? (i === w - 1 && w > 1 ? 1 : i === 0 && w > 2 ? -1 : 0) : (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } return img; }
// an iron bolt or rivet head, 2 x 2, lit upper right
export function bolt(img, x, y, R = I, b = 3) { img.px(x, y, idx(R, b)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 2)); img.px(x + 1, y + 1, idx(R, b - 1)); }
// a brass ward-nail head driven flush: 2 x 2 (big: a 3 x 3 dome), dull brass, the light on its upper right
export function wardNail(img, x, y, big = false) { if (!big) { img.px(x, y, BR[3]); img.px(x + 1, y, BR[5]); img.px(x, y + 1, BR[1]); img.px(x + 1, y + 1, BR[2]); return; }
  img.px(x + 1, y, BR[4]); img.px(x + 2, y + 1, BR[4]); img.px(x + 1, y + 1, BR[5]); img.px(x, y + 1, BR[2]); img.px(x + 1, y + 2, BR[1]); img.px(x, y, BR[2]); img.px(x + 2, y, BR[3]); img.px(x, y + 2, BR[0]); img.px(x + 2, y + 2, BR[2]); }
// dressed ward-stone: a block with a lit arris (top +2 then +1), east +1, foot and west -1; o.chips [[x, y, n]] knock corners off (2..4 px)
export function stone(img, x, y, w, h, R, b, o = {}) { block(img, x, y, w, h, R, b, { hi: 2 }); if (h > 3 && o.bev !== false) for (let i = 1; i < w - 1; i++) img.px(x + i, y + 1, idx(R, b + 1));
  for (const [cx, cy, n] of o.chips || []) { const pts = [[0, 0], [1, 0], [0, 1], [2, 0], [1, 1]].slice(0, n); for (const [i, j] of pts) img.px(x + cx + (cx > w / 2 ? -i : i), y + cy + (cy > h / 2 ? -j : j), 0); }
  return img; }
// a pit cluster on stone (2..4 px: a dark pit, its lower-left lip lit)
export function pit(img, x, y, k = 0) { const P = [[[0, 0], [1, 0]], [[0, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [1, 1]], [[0, 0], [1, 0], [2, 1]]][k % 4]; for (const [i, j] of P) step(img, x + i, y + j, -1); step(img, x - 1, y + 1, 1); }

// ---------------------------------------------------------------- glyphs
// ward-glyphs as strokes in a unit box (y down); rasterised at the size wanted so nothing is scaled as a bitmap
const arc = (cx, cy, rx, ry, a0, a1, n = 10) => { const p = []; for (let k = 0; k <= n; k++) { const a = a0 + (a1 - a0) * k / n; p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return p; };
export const GLYPHS = [
  [[[0.5, 0], [0.5, 1]], arc(0.5, 0.42, 0.42, 0.32, 0, Math.PI * 2, 14)],                                         // 0 ringed stave
  [[[0.5, 1], [0.5, 0.42]], [[0.08, 0], [0.5, 0.42], [0.92, 0]], [[0.18, 0.74], [0.82, 0.74]]],                    // 1 fork and bar
  [[[0.1, 0], [0.9, 0.32], [0.1, 0.64], [0.9, 1]]],                                                                // 2 zig ward
  [[[0.5, 0], [0.96, 0.78], [0.04, 0.78], [0.5, 0]], [[0.5, 0.78], [0.5, 1]]],                                      // 3 tower
  [[[0.5, 0], [0.5, 1]], [[0.06, 0.5], [0.94, 0.5]], [[0.06, 0.5], [0.06, 0.24]], [[0.94, 0.5], [0.94, 0.76]]],    // 4 hooked cross
  [arc(0.5, 0.5, 0.46, 0.3, Math.PI, Math.PI * 2, 8), arc(0.5, 0.5, 0.46, 0.3, 0, Math.PI, 8), [[0.5, 0], [0.5, 0.18]], [[0.5, 0.82], [0.5, 1]]], // 5 eye
  [[[0.3, 0], [0.3, 1]], [[0.3, 0.16], [0.86, 0.16]], [[0.3, 0.48], [0.74, 0.48]], arc(0.62, 0.84, 0.24, 0.16, -Math.PI / 2, Math.PI / 2, 6)], // 6 key-ward
  [arc(0.56, 0.5, 0.42, 0.48, Math.PI * 0.55, Math.PI * 1.45, 10), [[0.2, 0.5], [0.96, 0.5]], [[0.7, 0.24], [0.7, 0.76]]], // 7 crescent and cross
];
// rasterise strokes into a set of pixels (x, y) for a glyph g at (x, y), w x h
export function glyphPx(g, x, y, w, h) { const S = new Set(), out = [];
  for (const st of GLYPHS[g % GLYPHS.length]) for (let i = 0; i + 1 < st.length; i++) { const [ax, ay] = st[i], [bx, by] = st[i + 1], n = Math.max(2, Math.ceil(Math.hypot((bx - ax) * w, (by - ay) * h) * 2));
    for (let s = 0; s <= n; s++) { const X = Math.round(x + lerp(ax, bx, s / n) * (w - 1)), Y = Math.round(y + lerp(ay, by, s / n) * (h - 1)), k = X + ',' + Y; if (!S.has(k)) { S.add(k); out.push([X, Y]); } } }
  return out; }
// a glyph cut in stone: the groove dark (or, warded, a faint violet: glassV 2 with 3 in its heart), its lower and west lip lit one step
export function glyph(img, g, x, y, w, h, o = {}) { const P = glyphPx(g, x, y, w, h), S = new Set(P.map(([a, b]) => a + ',' + b));
  if (o.lip !== false) for (const [X, Y] of P) { if (!S.has(X + ',' + (Y + 1))) step(img, X, Y + 1, 1); }
  P.forEach(([X, Y], i) => { if (!img.a(X, Y) && !o.free) return; const hot = o.glow && H(X >> 1, Y >> 1, o.seed ?? 3) < (o.hot ?? 0.35);
    img.px(X, Y, o.glow ? (hot ? GV[3] : GV[2]) : (o.dark ?? idx(o.R || PL, (o.b ?? 3) - 2))); });
  return P; }
// a run of tiny glyphs (3 x 4 cells, 1 px apart) along a band, for hems and bell waists
const MICRO = [['1.1', '.1.', '1.1', '.1.'], ['111', '1..', '11.', '1..'], ['.1.', '111', '.1.', '.1.'], ['1..', '11.', '1.1', '11.'], ['.1.', '1.1', '.1.', '111'], ['11.', '.1.', '.11', '..1']];
export function microRun(img, x, y, w, c, seed = 1, test) { for (let i = 0, k = 0; i + 3 <= w; i += 4, k++) { const m = MICRO[Math.floor(H(k, 1, seed) * MICRO.length)]; m.forEach((r, j) => { for (let q = 0; q < 3; q++) if (r[q] === '1' && (!test || test(x + i + q, y + j))) img.px(x + i + q, y + j, typeof c === 'function' ? c(x + i + q, y + j) : c); }); } }

// ---------------------------------------------------------------- iron: rings, links, chain
// a round-bar ring seen face-on: centre, inner and outer radius; shaded as a torus under the light
export function ring(img, cx, cy, r0, r1, R = I, b = 3, o = {}) { const rm = (r0 + r1) / 2, hw = (r1 - r0) / 2;
  for (let y = Math.floor(cy - r1 - 1); y <= Math.ceil(cy + r1 + 1); y++) for (let x = Math.floor(cx - r1 - 1); x <= Math.ceil(cx + r1 + 1); x++) { const dx = x + 0.5 - cx, dy = (y + 0.5 - cy) / (o.sy ?? 1), d = Math.hypot(dx, dy); if (d < r0 || d > r1) continue;
    if (o.skip && o.skip(x, y)) continue; const across = (d - rm) / hw, nx = (dx / d) * across, ny = (dy / d) * across, nz = Math.sqrt(Math.max(0, 1 - across * across)), l = nx * LX + ny * LY + nz * 0.55;
    img.px(x, y, idx(R, b + (l > 0.75 ? 2 : l > 0.35 ? 1 : l > -0.1 ? 0 : -1))); }
  return img; }
// a chain along a path: links every `sp` px, alternately face-on (an oval ring along the tangent) and edge-on (a 2 px bar), lit up-right.
// R/b ramp and base (the Duke's chains: OC), o.worn(x, y) -> true where the paint is off (iron shows), o.s link length
export function chainPath(img, pts, o = {}) { const s = o.s ?? 6, sp = o.sp ?? s - 1, R = o.R || I, b = o.b ?? 3, P = path(pts, 0.25); let next = s / 2, k = o.ph ?? 0;
  const col = (X, Y, t) => img.px(X, Y, o.worn && o.worn(X, Y) ? idx(I, t + 1) : idx(R, t));
  for (const [x, y, d, tx, ty] of P) { if (d < next) continue; next += sp; const face = k++ % 2 === 0, nx = -ty, ny = tx;
    if (face) { const a = s / 2 + 0.3, c = o.c ?? Math.max(2.2, s * 0.4), th = o.th ?? 1.25;
      for (let j = -Math.ceil(a) - 1; j <= Math.ceil(a) + 1; j++) for (let i = -Math.ceil(a) - 1; i <= Math.ceil(a) + 1; i++) { const X = Math.round(x) + i, Y = Math.round(y) + j, rx = X + 0.5 - x, ry = Y + 0.5 - y, u = rx * tx + ry * ty, v = rx * nx + ry * ny, e = (u / a) ** 2 + (v / c) ** 2, e0 = (u / (a - th)) ** 2 + (v / Math.max(0.6, c - th)) ** 2;
        if (e > 1) continue; if (e0 < 1) { if (o.hole) img.px(X, Y, o.hole); continue; } const l = (rx * LX + ry * LY) / Math.max(0.5, Math.hypot(rx, ry)); col(X, Y, b + (l > 0.4 ? 1 : l < -0.4 ? -1 : 0)); } }
    else { for (let q = -Math.floor((s - 1) / 2); q <= Math.floor((s - 1) / 2); q++) { const X = Math.round(x + tx * q), Y = Math.round(y + ty * q); let lx = nx, ly = ny; if (lx * LX + ly * LY < 0) { lx = -lx; ly = -ly; } col(X, Y, b - 1); col(Math.round(x + tx * q + lx * 0.9), Math.round(y + ty * q + ly * 0.9), b + 1); } } }
  return P; }
// a straight hanging chain from (x, y0) to y1 (links face and edge in turn), returns the y under the last link
export function chainV(img, x, y0, y1, o = {}) { return chainPath(img, [[x + 0.5, y0], [x + 0.5, y1]], o); }
// a ceiling plate on the top row with a forged eye under it (x centre); returns the y under the eye
export function ceilEye(img, x, w = 9, R = I) { block(img, x - (w >> 1), 0, w, 3, R, 2, { hi: 1 }); bolt(img, x - (w >> 1) + 1, 0, R, 3); bolt(img, x + (w >> 1) - 2, 0, R, 3);
  img.px(x, 3, R[4]); img.px(x - 1, 3, R[2]); ring(img, x, 6, 1.3, 3, R, 3); return 9; }
// a staple (an iron eye driven into the wall), face-on: two legs into a plate-less wall and a loop; (x, y) its top centre
export function staple(img, x, y, R = I) { ring(img, x + 0.5, y + 3.5, 1.4, 3.4, R, 3); for (const dx of [-3, 3]) { img.px(x + dx + (dx > 0 ? 0 : 1), y + 6, R[1]); img.px(x + dx + (dx > 0 ? 0 : 1), y + 7, R[0]); } }

// ---------------------------------------------------------------- paths, cord, rope
// a Catmull-Rom path through pts, sampled every ~step px: [[x, y, s(arc length), tx, ty]]
export function path(pts, step = 0.25) { const out = []; let s = 0, px = null, py = null;
  for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)], L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), n = Math.max(2, Math.ceil(L / step));
    for (let k = 0; k <= n; k++) { if (i > 0 && k === 0) continue; const t = k / n, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      const x = f(p0[0], p1[0], p2[0], p3[0]), y = f(p0[1], p1[1], p2[1], p3[1]); if (px !== null) s += Math.hypot(x - px, y - py); px = x; py = y; out.push([x, y, s]); } }
  for (let i = 0; i < out.length; i++) { const a = out[Math.max(0, i - 2)], b = out[Math.min(out.length - 1, i + 2)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; out[i].push((b[0] - a[0]) / L, (b[1] - a[1]) / L); }
  return out; }
// a cord or rope along pts, w px thick: the up-right side lit; o.lay > 0 notches the lay of a rope every `lay` px
export function cord(img, pts, o = {}) { const w = o.w ?? 2, R = o.R || RB, b = o.b ?? 2, per = o.lay ?? 0, P = path(pts);
  for (const [x, y, s, tx, ty] of P) { if (o.from !== undefined && s < o.from) continue; if (o.to !== undefined && s > o.to) continue; let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
    for (let k = 0; k < w; k++) { const off = k - (w - 1) / 2, side = w === 1 ? 0 : (k === w - 1 ? 1 : k === 0 ? -1 : 0), notch = per && (((Math.floor(s + k) % per) + per) % per === per - 1);
      img.px(Math.round(x + nx * off), Math.round(y + ny * off), idx(R, b + side - (notch ? 1 : 0))); } }
  return P; }

// ---------------------------------------------------------------- crystal
// one crystal: a hexagonal prism seen side-on, rasterised at its angle, from its root (x, y) along (dx, dy), len long, hw half-wide.
// Faces in hard bands: the face toward the light +1, the middle face 0, the far face -1; the termination's facets a step brighter; a lit
// ridge only near the tip; a phantom band inside (o.ph: 0..1 along); the root a step darker where it leaves the rock. R ramp, b base.
export function crystal(img, x, y, dx, dy, len, hw, R, b, o = {}) { const L = Math.hypot(dx, dy) || 1, ax = dx / L, ay = dy / L; let nx = -ay, ny = ax; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
  const tl = o.tip ?? Math.max(2, hw * 1.7), r = Math.ceil(len + hw + 2), put = o.put || ((X, Y, c) => img.px(X, Y, c));
  for (let Y = Math.floor(y - r); Y <= Math.ceil(y + r); Y++) for (let X = Math.floor(x - r); X <= Math.ceil(x + r); X++) { const rx = X + 0.5 - x, ry = Y + 0.5 - y, v = rx * ax + ry * ay, u = rx * nx + ry * ny;
    if (v < -0.5 || v > len) continue; const half = v <= len - tl ? hw : hw * (len - v) / tl; if (Math.abs(u) > half + 0.15) continue;
    const f = u / Math.max(0.6, half); let t;
    if (v > len - tl) t = b + (f > 0.3 ? 2 : f > -0.3 ? 1 : 0);
    else { t = b + (f > 0.34 ? 1 : f < -0.34 ? -1 : 0); if (f > 0.2 && f < 0.5 && v > len - tl - (o.ridge ?? 3)) t = b + 2; if (o.ph !== undefined && Math.abs(v - o.ph * len) < 1 && f > -0.34) t -= 1; if (v < (o.root ?? 2)) t -= 1; }
    put(X, Y, idx(R, t)); }
  return img; }
// a cluster of crystals from a root at (x, y): list of [angle deg (0 = up, + = toward east), len, hw, ramp, base, phantom?]
export function cluster(img, x, y, list, o = {}) { for (const [deg, len, hw, R, b, ph, ox = 0, oy = 0] of list) { const a = deg * Math.PI / 180; crystal(img, x + ox, y + oy, Math.sin(a), -Math.cos(a), len, hw, R, b, { ph, ...o }); } }

// ---------------------------------------------------------------- cloth
// a hanging cloth fold field: tone offset at column x for folds that fall from the top; f(x) in -2..+1, the east-facing slopes lit
export function folds(x, seeds) { let v = 0; for (const [per, ph, amp] of seeds) v += Math.sin((x / per + ph) * Math.PI * 2) * amp; return v; }
export function foldTone(x, seeds) { const a = folds(x - 0.5, seeds), c = folds(x + 0.5, seeds), d = c - a, v = folds(x, seeds); return (d < -0.18 ? 1 : d > 0.32 ? -1 : 0) + (v < -0.75 ? -1 : 0); }

// ---------------------------------------------------------------- turned things (bells, cups, finials)
// a turned body about cx from y0 down: prof = [[dy, halfWidth], ...]; banded across its width under the light, the top rows lit.
// o.tone(x, y, u, row) adds to the tone; o.put to paint elsewhere. Returns the [y, x0, x1] spans.
export function lathe(img, cx, y0, prof, R, b, o = {}) { const spans = [];
  for (let k = 0; k + 1 < prof.length; k++) { const [ya, ha] = prof[k], [yb, hb] = prof[k + 1];
    for (let yy = ya; yy < yb || (k === prof.length - 2 && yy === yb); yy++) { const hw = yb === ya ? hb : lerp(ha, hb, (yy - ya) / (yb - ya)), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw) - 1; if (x1 < x0) continue; spans.push([y0 + yy, x0, x1]);
      for (let X = x0; X <= x1; X++) { const u = (X - x0 + 0.5) / (x1 - x0 + 1); let t = b + cylTone(u) + (o.tone ? o.tone(X, y0 + yy, u, yy) || 0 : 0); img.px(X, y0 + yy, idx(R, t)); } } }
  return spans; }

// ---------------------------------------------------------------- haze
// smoke or glow: Bayer dither only (ART_BIBLE rule 3), a tone per cell where density d(x, y) passes the threshold
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export const bay = (x, y) => BAY[((y & 3) << 2) | (x & 3)] / 16;
export function haze(img, x0, y0, w, h, d, c, onlyEmpty = true) { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { if (onlyEmpty && img.a(x, y)) continue; const v = d(x, y); if (v > bay(x, y)) img.px(x, y, typeof c === 'function' ? c(x, y, v) : c); } }
// a hanging cloth's depth at column x, v = 0 at its head .. 1 at its foot: folds pinned shallow at the head that deepen and drift as they fall.
// seeds [[period, phase, amp, drift]]; drapeTone gives the band: +1 on east-facing slopes near a crest, -1 on west-facing ones, -1 more in a deep valley
export function drapeZ(x, v, seeds) { let z = 0; for (const [per, ph, amp, drift = 0] of seeds) z += Math.sin(((x - drift * v) / per + ph) * Math.PI * 2) * amp * (0.3 + 0.7 * v); return z; }
export function drapeTone(x, v, seeds, o = {}) { const d = drapeZ(x + 0.5, v, seeds) - drapeZ(x - 0.5, v, seeds), z = drapeZ(x, v, seeds); return (d < -(o.lit ?? 0.28) && z > -0.3 ? 1 : d > (o.dark ?? 0.42) ? -1 : 0) + (z < -(o.deep ?? 0.8) ? -1 : 0); }
// a ribbon or sash end along pts, w px wide, that twists as it falls: its width breathes with the twist and the back of the cloth (a step
// darker) shows between the turns; the east edge lit. R ramp, b the front's tone; o.len stops it; o.fray adds a 2 px fringe at the end
export function ribbon(img, pts, w, R, b, o = {}) { const P = path(pts, 0.3), len = o.len ?? Infinity, tw = o.twist ?? 0.16, ph = o.ph ?? 0;
  for (const [x, y, s, tx, ty] of P) { if (s > len) break; let nx = -ty, ny = tx; if (nx < 0) { nx = -nx; ny = -ny; } const c = Math.cos(s * tw + ph), ww = Math.max(1, Math.round(w * (0.35 + 0.65 * Math.abs(c)))), back = c < 0;
    for (let k = 0; k < ww; k++) { const off = k - (ww - 1) / 2; let t = b + (back ? -1 : 0) + (k === ww - 1 && ww > 1 ? 1 : k === 0 && ww > 2 ? -1 : 0); img.px(Math.round(x + nx * off), Math.round(y + ny * off), idx(R, t)); } }
  if (o.fray) { const e = P.filter((p) => p[2] <= len).pop(); if (e) { const [x, y] = e; for (const dx of [-1, 1]) { img.px(Math.round(x + dx), Math.round(y) + 1, idx(R, b - 1)); img.px(Math.round(x + dx), Math.round(y) + 2, idx(R, b - (dx > 0 ? 0 : 1))); } } }
  return P; }
// a stamp of rows: '.' empty, digits are tone offsets from b on ramp R (0..9 -> b-4..b+5)
export function stampT(img, rows, x, y, R, b, put) { rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const ch = r[i]; if (ch === '.' || ch === ' ') continue; const c = idx(R, b + (+ch) - 4); if (put) put(x + i, y + j, c, +ch - 4); else img.px(x + i, y + j, c); } }); }
// ---------------------------------------------------------------- chain, link by link (sprite links: they read at this size where rasterised ovals blur)
// face-on and edge-on links for four directions: h (across), v (down), d (down-right), u (up-right); '#' is the bar; lit where it faces up-right
const LINKS = { h: [['.####.', '#....#', '#....#', '.####.'], ['#####', '#####']], v: [['.##.', '#..#', '#..#', '#..#', '#..#', '.##.'], ['##', '##', '##', '##', '##']],
  d: [['.##..', '#..#.', '#...#', '.#..#', '..##.'], ['##..', '.##.', '..##']], u: [['..##.', '.#..#', '#...#', '#..#.', '.##..'], ['..##', '.##.', '##..']] };
export function linkAt(img, cx, cy, dir, face, R = I, b = 3, put) { const g = LINKS[dir][face ? 0 : 1], h = g.length, w = g[0].length, x0 = Math.round(cx - w / 2), y0 = Math.round(cy - h / 2);
  g.forEach((r, j) => { for (let i = 0; i < w; i++) { if (r[i] !== '#') continue; const dx = i + 0.5 - w / 2, dy = j + 0.5 - h / 2; let l = (dx * LX + dy * LY) / Math.max(0.5, Math.hypot(dx, dy));
    if (!face) { if (dir === 'h') l = j === 0 ? 1 : -1; else if (dir === 'v') l = i === w - 1 ? 1 : -1; else l = (i + (dir === 'd' ? -j : j)) > (dir === 'd' ? 0 : w - 2) ? 1 : -1; }
    const c = idx(R, b + (l > 0.35 ? 1 : l < -0.35 ? -1 : 0)); if (put) put(x0 + i, y0 + j, c, l); else img.px(x0 + i, y0 + j, c); } }); }
// links along a path every sp px, alternately face and edge, each turned to the nearest of the four directions
export function links(img, pts, o = {}) { const sp = o.sp ?? 4.5, R = o.R || I, b = o.b ?? 3, P = path(pts, 0.25); let next = o.start ?? 0, k = o.ph ?? 0;
  for (const [x, y, d, tx, ty] of P) { if (d < next) continue; next += sp; const ax = Math.abs(tx), ay = Math.abs(ty), dir = ay < 0.38 ? 'h' : ax < 0.38 ? 'v' : (tx * ty > 0 ? 'd' : 'u');
    const put = o.worn ? (X, Y, c, l) => img.px(X, Y, o.worn(X, Y) ? idx(I, 3 + (l > 0.35 ? 1 : l < -0.35 ? -1 : 0)) : c) : undefined; linkAt(img, x, y, dir, k++ % 2 === 0, R, b, put); }
  return P; }
// a fan of n broad folds across a hanging cloth: u -1..1 across, v 0..1 down; +1 on the east-facing flank of each fold, -1 on the west-facing one,
// -1 more deep in a valley; shallow where the cloth is gathered (v near 0). Unequal folds: a slow wobble shifts each one.
export function fanTone(u, v, n = 3, ph = 0) { const a = (u * n + ph + 0.18 * Math.sin(u * 5.3 + 1.1)) * Math.PI, s = Math.sin(a), z = Math.cos(a), k = v < 0.12 ? 0.5 : 1;
  return (s > 0.5 / k ? 1 : s < -0.6 / k ? -1 : 0) + (z < -0.75 && v > 0.2 ? -1 : 0); }
