// Dukes' Row: kit for the WALL, CEILING and FRONT-layer scenery (parts _scenery_w / _x / _y / _z; roster in _scenery_w.mjs). Read-only for everyone else.
// The look (docs/briefs/art-dukesrow.md): everything GILDED, CLIPPED, PAINTED or POLISHED, and a little neglected. Gilt is DULL: gold 1..3, a 4 glint
// in 1..2 px at most on a lit crest, shadows in gold 0 / bronze 1..2; where the gilding is rubbed through, the red-brown bole shows (rag 2..3).
// Gilded ironwork is black iron (iron 1..3) with gilt collars, leaves and finials. Livery: grey (stone 3..6) with gold, never red. Plum velvet
// carpetPool 1..4 (glassV 0..2 deep). Honey stucco lampstone 3..6 / creamH 1..2. Grey stone limeH 0..2 / stone. Lead iron 2..4 with a pale oxide
// bloom (limeH). Clipped box and yew leaf 1..3 / grass 1..4. Lit panes glassG 1..2 (dim). One light, the moon, upper right: tops +2, east +1,
// west and feet -1, round things banded across. Outline ink ENV.hall[0], selective (deco/_brush outline). Texture in 2..4 px clusters, never 1 px noise.
import { Img, Shape, render, outline, idx, hash, cylTone, sphere, E, Z, HP, lerp, clamp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, sphere, E, Z, HP, lerp, clamp };
export const OL = E.hall[0];
export const G = E.gold, BZ = E.bronze, I = E.iron, ST = E.stone, LS = E.lampstone, CR = E.creamH, LM = E.limeH, CP = E.carpetPool, GV = E.glassV,
  LF = E.leaf, GR = E.grass, BK = E.bark, WD = E.wood, FS = E.firestone, FP = E.fireplaster, GG = E.glassG, FL = E.flame, CL = E.cloud, MO = E.moon,
  MS = E.mist, WT = E.water, PL = E.pool, VG = E.verdigris, HL = E.hall, DP = E.deep, WX = E.wax, EA = E.earth, SK = E.sky;
export const BN = Z.bone, RG = Z.rag, RB = Z.ragB, RU = Z.rust, DT = Z.dirt, FC = Z.fleshC, GB = Z.gambeson, SH = Z.shroud;
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const LX = 0.6, LY = -0.8;                       // the light, upper right (screen y down)

// a prop: fn(img) paints (leave 1 px free round it for the outline) and may return flame points; after(img) paints over the outline (wires, threads)
export function mk(w, h, fn, after, o = {}) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); if (after) after(img); tame(img); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
// the brightness yardstick (Straker: mean 57, p90 97; a prop's body: mean 80 or under, p90 130 or under, the top values only on lit top edges):
// when more than `cap` of a piece is over 130, its bright pixels step down a tone, those inside a face first (the ones on a top or east edge,
// over air or a darker tone, keep their gleam longest; flames are left alone)
export const LUM = (c) => 0.3 * (c & 255) + 0.59 * ((c >> 8) & 255) + 0.11 * ((c >> 16) & 255);
export function tame(img, cap = 0.085) { let n = 0; for (let i = 0; i < img.d.length; i++) if (img.d[i] >>> 24) n++;
  const lit = (x, y, c) => { const u = img.get(x, y - 1), e = img.get(x + 1, y), L = LUM(c); return (!(u >>> 24) || LUM(u) < L - 24 ? 2 : 0) + (!(e >>> 24) || LUM(e) < L - 24 ? 1 : 0); };
  for (let pass = 0; pass < 4; pass++) { const br = []; let fl = 0;
    for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const c = img.get(x, y); if (!(c >>> 24) || LUM(c) <= 130) continue; if (FL.includes(c)) fl++; else br.push([x, y, lit(x, y, c), x - y]); }
    const keep = Math.max(0, Math.floor(cap * n) - fl); if (br.length <= keep) break;
    br.sort((a, b) => a[2] - b[2] || a[3] - b[3]); for (let i = 0; i < br.length - keep; i++) shift(img, br[i][0], br[i][1], -1); }
  // and the mean: while it is over 78, the brightest pixels inside a face (not on a lit edge) step down, west and low ones first
  for (let pass = 0; pass < 3; pass++) { let sum = 0; const fc = [];
    for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const c = img.get(x, y); if (!(c >>> 24)) continue; sum += LUM(c); if (!FL.includes(c) && !lit(x, y, c) && LUM(c) > 90) fc.push([x, y, LUM(c), x - y]); }
    let over = sum - 78 * n; if (over <= 0) break; fc.sort((a, b) => b[2] - a[2] || a[3] - b[3]);
    for (const [x, y, L] of fc) { if (over <= 0) break; shift(img, x, y, -1); over -= L - LUM(img.get(x, y)); } }
  return img; }
export const item = (k, title, at, paint, extra = {}) => ({ k, title, at, paint, ...extra });
// a wall item whose lowest edge sits `foot` px over the floor (the engine mounts wall pieces 48 up by default): the baker crops, so the anchor carries the lift
export function lift(it, foot) { const r = it.paint(), im = r.img || r, b = im.bounds(); return { ...it, foot, anchor: [Math.floor(b.w / 2), b.h + (foot - 48)] }; }
export const front = (k, title, paint) => item(k, title, 'floor', paint, { layer: 'front' });
// paint only over pixels already painted
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const clear = (img, x, y) => img.px(x, y, 0);

// dull gilt: every gold step over `top` (default 3) comes down to it
export function dull(img, top = 3) { for (let i = 0; i < img.d.length; i++) { const k = G.indexOf(img.d[i]); if (k > top) img.d[i] = G[top]; } return img; }

// ---------------------------------------------------------------- blocks and bars
// a lit block (top +hi, east +1, foot -1, west -1)
export function block(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1 && w > 1) t += 1; if (j === h - 1 && h > 1) t -= o.lo ?? 1; else if (i === 0 && w > 2) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// a flat bar: lit on top (horizontal) or east (vertical)
export function bar(img, x, y, w, h, b = 2, R = I) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h >= w ? (i === w - 1 && w > 1 ? 1 : i === 0 && w > 2 ? -1 : 0) : (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } return img; }
// a 2 x 2 nail or rivet head, lit upper right
export function bolt(img, x, y, R = I, b = 2) { img.px(x, y, idx(R, b)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 1)); img.px(x + 1, y + 1, idx(R, b)); }
// a gilt bead or rosette boss, 2 x 2 (or 3 x 3 with big)
export function bead(img, x, y, big = false) { if (!big) { img.px(x, y, G[2]); img.px(x + 1, y, G[3]); img.px(x, y + 1, G[1]); img.px(x + 1, y + 1, G[2]); return; }
  img.px(x + 1, y, G[3]); img.px(x, y + 1, G[2]); img.px(x + 1, y + 1, G[3]); img.px(x + 2, y + 1, G[4]); img.px(x + 1, y + 2, G[1]); img.px(x, y, G[1]); img.px(x + 2, y, G[2]); img.px(x, y + 2, G[0]); img.px(x + 2, y + 2, G[1]); }
// a darker band over painted pixels: step every painted pixel in a rect down its own ramp (a stain, a shadow under a lip)
const RAMPS = [G, BZ, I, ST, LS, CR, LM, CP, GV, LF, GR, BK, WD, FS, FP, GG, CL, MS, WT, PL, VG, HL, DP, WX, EA, BN, RG, RB, RU, DT, FC, GB, SH, MO], LOOK = new Map();
for (const R of RAMPS) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
export function shade(img, x, y, w, h, d = 1, test) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || (test && !test(X, Y))) continue; const e = LOOK.get(img.get(X, Y)); if (e) img.px(X, Y, idx(e[0], e[1] - d)); } }
export function shift(img, X, Y, d) { if (!img.a(X, Y)) return; const e = LOOK.get(img.get(X, Y)); if (e) img.px(X, Y, idx(e[0], e[1] + d)); }

// ---------------------------------------------------------------- curves
// a Catmull-Rom path through pts, sampled every ~step px: [[x, y, s(arc length), tx, ty]]
export function path(pts, step = 0.25) { const out = []; let s = 0, px = null, py = null;
  for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)], L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), n = Math.max(2, Math.ceil(L / step));
    for (let k = 0; k <= n; k++) { if (i > 0 && k === 0) continue; const t = k / n, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      const x = f(p0[0], p1[0], p2[0], p3[0]), y = f(p0[1], p1[1], p2[1], p3[1]); if (px !== null) s += Math.hypot(x - px, y - py); px = x; py = y; out.push([x, y, s]); } }
  for (let i = 0; i < out.length; i++) { const a = out[Math.max(0, i - 2)], b = out[Math.min(out.length - 1, i + 2)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; out[i].push((b[0] - a[0]) / L, (b[1] - a[1]) / L); }
  return out; }
// points of a spiral: from radius r0 at angle a0 (radians, screen: 0 = east, PI/2 = south) winding `turns` turns in direction dir (+1 clockwise on screen),
// the radius shrinking to r0 * k at the end
export function spiral(cx, cy, r0, a0, turns, dir = 1, k = 0.3, n = 0) { const N = n || Math.max(8, Math.ceil(turns * 24)), out = [];
  for (let i = 0; i <= N; i++) { const t = i / N, a = a0 + dir * t * turns * 2 * Math.PI, r = r0 * Math.pow(k, t); out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return out; }
// a 1 px line through pts, pixel-perfect (no doubled corners): col(i, x, y, s, tx, ty) gives each pixel's colour (0 skips)
export function line1(img, pts, col) { const P = path(pts, 0.2), px = []; for (const p of P) { const x = Math.round(p[0]), y = Math.round(p[1]), l = px[px.length - 1]; if (!l || l[0] !== x || l[1] !== y) px.push([x, y, p[2], p[3], p[4]]); }
  const keep = []; for (let i = 0; i < px.length; i++) { const a = keep[keep.length - 1], b = px[i], c = px[i + 1]; if (a && c && Math.abs(a[0] - c[0]) === 1 && Math.abs(a[1] - c[1]) === 1 && (a[0] === b[0] || a[1] === b[1])) continue; keep.push(b); }
  keep.forEach((q, i) => { const c = col(i, q[0], q[1], q[2], q[3], q[4]); if (c) img.px(q[0], q[1], c); }); return keep; }
// a round rod or bar along pts, w px thick (or tapering w0 -> w1), banded across with its lit side to the upper right. R/b its ramp and base.
// o.glint: the crest pixel gets +1 more on one stretch in three of o.glint px (a broken gleam); o.from/o.to clip the arc length. Gilt (or o.dull) is
// DULL: its lit side keeps the base tone and only the broken gleam goes up a step (the brightness yardstick: p90 <= 130)
export function tube(img, pts, o = {}) { const R = o.R || I, b = o.b ?? 2, P = path(pts), L = P.length ? P[P.length - 1][2] : 1, D = o.dull ?? R === G, gl = o.glint ?? (D ? 2 : 0);
  for (const [x, y, s, tx, ty] of P) { if (o.from !== undefined && s < o.from) continue; if (o.to !== undefined && s > o.to) continue;
    const t = s / (L || 1), w = o.w0 !== undefined ? lerp(o.w0, o.w1 ?? o.w0, t) : (o.w ?? 2), n = Math.max(1, Math.round(w));
    let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
    for (let k = 0; k < n; k++) { const off = k - (n - 1) / 2 + (o.off ?? 0), u = (k + 0.5) / n;
      let tt = b + (n === 1 ? 0 : n === 2 ? (k === 1 ? 1 : -1) : u < 0.34 ? -1 : u > 0.67 ? 1 : 0);
      if (D && tt > b) tt = b;                   // dull gilt: the lit side keeps its base, the gleam only where the glint falls
      if (gl && n >= 2 && k === n - 1 && Math.floor(s / gl) % 3 === 0) tt += 1;
      img.px(Math.round(x + nx * off), Math.round(y + ny * off), idx(R, tt)); } }
  return P; }
// a leaf blade along pts: width wmax at the middle tapering to both ends (or o.base: wide at the start), lit on its upper-right edge,
// a darker midrib, o.lobes: scalloped edge (acanthus) with that many px per lobe
export function blade(img, pts, wmax, R, b, o = {}) { const P = path(pts, 0.3), L = P.length ? P[P.length - 1][2] : 1, D = o.dull ?? R === G;
  for (const [x, y, s, tx, ty] of P) { const t = s / L; let w = o.base ? wmax * Math.pow(1 - t, 0.8) : wmax * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.05)), 0.7);
    let notch = false; if (o.lobes) { const f = (s / o.lobes) % 1; w *= o.sharp ? 0.5 + 0.5 * Math.sqrt(f) : 0.7 + 0.3 * Math.abs(Math.sin(s * Math.PI / o.lobes)); notch = o.sharp && f < 0.18 && t > 0.15 && t < 0.9; }
    let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
    for (let k = -Math.ceil(w); k <= Math.ceil(w); k++) { if (Math.abs(k) > w) continue; const lit = k > 0, edge = Math.abs(k) >= w - 0.8;
      let tt = b + (lit ? (D && !edge ? 0 : 1) : edge ? -1 : 0); if (Math.abs(k) < 0.6 && o.rib !== false && w > 1.2) tt = b - 1 + (o.ribLit ? 2 : 0); if (notch && Math.abs(k) > w * 0.45) tt = b - 1;
      img.px(Math.round(x + nx * k), Math.round(y + ny * k), idx(R, tt)); } }
  return P; }

// ---------------------------------------------------------------- turned and round things
// a turned (lathe) profile about cx: prof = [[y, halfWidth], ...] down the piece; rendered 'cyl' (banded across) in R from b; o.tone(x, y, i, w) adds
export function turned(img, cx, prof, R, b, o = {}) { const sh = new Shape(img.w, img.h); sh.turn(cx, prof, 1); return render(img, sh, { 1: { R, b, mode: 'cyl', hi: o.hi ?? 1, lo: o.lo ?? 1, tone: o.tone } }); }
// a ball under the light, banded (sphere of deco/_brush)
export const ball = (img, cx, cy, r, R, b, o = {}) => sphere(img, cx, cy, r, R, b, o);
// a ring seen face-on (a round bar bent into a circle), shaded as a torus under the light
export function ring(img, cx, cy, r0, r1, R = I, b = 2, o = {}) { const rm = (r0 + r1) / 2, hw = (r1 - r0) / 2;
  for (let y = Math.floor(cy - r1 - 1); y <= Math.ceil(cy + r1 + 1); y++) for (let x = Math.floor(cx - r1 - 1); x <= Math.ceil(cx + r1 + 1); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d < r0 || d > r1) continue;
    if (o.skip && o.skip(x, y)) continue; const across = (d - rm) / (hw || 1), nx = (dx / d) * across, ny = (dy / d) * across, nz = Math.sqrt(Math.max(0, 1 - across * across)), l = nx * LX + ny * LY + nz * 0.55;
    img.px(x, y, idx(R, b + (l > 0.75 ? 2 : l > 0.35 ? 1 : l > -0.1 ? 0 : -1))); }
  return img; }
// one chain link: face-on (an oval ring s tall) or edge-on (a bar), lit on the right
export function link(img, cx, cy, face, s = 6, b = 2, R = I) { if (face) { const W = Math.max(4, Math.round(s * 0.66)), x0 = Math.round(cx - W / 2), y0 = Math.round(cy - s / 2);
    for (let j = 0; j < s; j++) for (let i = 0; i < W; i++) { const ed = j === 0 || j === s - 1 || i === 0 || i === W - 1; if (!ed) continue; if ((i === 0 || i === W - 1) && (j === 0 || j === s - 1)) continue; img.px(x0 + i, y0 + j, idx(R, b + (j === 0 || i === W - 1 ? 1 : i === 0 || j === s - 1 ? -1 : 0))); } }
  else { const y0 = Math.round(cy - (s - 1) / 2); for (let j = 0; j < s - 1; j++) { img.px(Math.round(cx), y0 + j, idx(R, b + 1)); img.px(Math.round(cx) - 1, y0 + j, idx(R, b - 1)); } img.px(Math.round(cx), y0, idx(R, b + 2)); } }
// a hanging chain from (x, y0) down to about y1, links alternately face and edge; returns the y under the last link
export function chain(img, x, y0, y1, o = {}) { const s = o.s ?? 6, sp = o.sp ?? s - 2; let k = 0, y = y0 + s / 2; for (; y <= y1 - s / 2 + 0.01; y += sp, k++) link(img, x, y, (k + (o.ph ?? 0)) % 2 === 0, s, o.b ?? 2, o.R || I); return Math.round(y - sp + s / 2); }
// a ceiling rose: a gilt-moulded boss on the top row (w wide) with an eye under it; returns the y under the eye
export function ceilRose(img, x, w = 11) { const h = 3; for (let j = 0; j < h; j++) { const hw = w / 2 - j * 1.2; for (let i = Math.round(x - hw); i < Math.round(x + hw); i++) { const u = (i + 0.5 - (x - hw)) / (2 * hw); img.px(i, j, G[cl((j === 0 ? 2 : 1) + (u > 0.66 ? 1 : u < 0.25 ? -1 : 0), 0, 4)]); } }
  img.px(Math.round(x + w / 2 - 3), 0, G[4]); ring(img, x, 5.5, 1.1, 2.6, I, 2); return 8; }
// a 2 x 2 leaf cluster of three tones (clipped box, bay, pear): t = 0 shade .. 3 lit; R0 the light ramp, R1 the deep
export function leaf2(img, x, y, t, R0 = GR, R1 = LF) { const c = (v) => (v <= 0 ? R1[1] : v === 1 ? R1[3] : idx(R0, v)); img.px(x, y, c(t)); img.px(x + 1, y, c(t + (t > 0 ? 1 : 0))); img.px(x, y + 1, c(t - 1)); img.px(x + 1, y + 1, c(t)); }
// a flame on a wick at (cx, yb), h tall (the game adds its own live flame by `flames`; this is the still one inside the glass or on the candle)
export function flameS(img, cx, yb, h = 5) { const rows = h >= 6 ? ['.1.', '.2.', '232', '343', '343', '.3.'] : h === 5 ? ['.1.', '.2.', '232', '343', '.3.'] : ['.2.', '232', '343', '.3.'];
  rows.forEach((r, j) => { for (let i = 0; i < 3; i++) if (r[i] !== '.') img.px(cx - 1 + i, yb - rows.length + j, FL[+r[i]]); }); return [cx, yb - 2]; }
// a candle in a gilt cup with a drip pan: the pan's top at (cx, y); the candle 2 px wide and h tall (dim ivory wax), its wick and flame; returns the flame point
export function candleCup(img, cx, y, h = 5) { for (let i = -3; i <= 3; i++) { img.px(cx + i, y, G[i > 0 ? 3 : 2]); img.px(cx + i, y + 1, G[i > 1 ? 2 : i < -2 ? 0 : 1]); }
  img.px(cx - 4, y, G[1]); img.px(cx + 4, y, G[2]); for (let i = -1; i <= 1; i++) { img.px(cx + i, y - 1, G[i > 0 ? 3 : 2]); img.px(cx + i, y - 2, G[i > 0 ? 3 : i < 0 ? 1 : 2]); }
  for (let j = 0; j < h; j++) { img.px(cx - 1, y - 3 - j, WX[0]); img.px(cx, y - 3 - j, WX[1]); } img.px(cx - 1, y - 3 - h + 1, WX[1]); img.px(cx - 1, y - 4 - h + 1, I[1]);   // a drip down its shaded side, the wick
  return flameS(img, cx - 1, y - 3 - h + 0, 5); }

// ---------------------------------------------------------------- gilt ornament
// a rococo C-scroll or S-scroll as a gilt rod tapering into a volute at each end: pts the spine; o.v0 / o.v1 = [r, dir] curl at start / end
export function gScroll(img, pts, o = {}) { const all = [...pts]; const R = o.R || G, b = o.b ?? 2, w = o.w ?? 2;
  const curl = (end, [r, dir]) => { const p = end ? pts[pts.length - 1] : pts[0], q = end ? pts[pts.length - 2] : pts[1], ang = Math.atan2(p[1] - q[1], p[0] - q[0]);
    // the curl's centre sits to one side of the tangent, so the spiral leaves the spine smoothly
    const side = dir, cx = p[0] + Math.cos(ang + side * Math.PI / 2) * r, cy = p[1] + Math.sin(ang + side * Math.PI / 2) * r, a0 = Math.atan2(p[1] - cy, p[0] - cx);
    return spiral(cx, cy, r, a0, o.turns ?? 0.95, side, 0.35); };
  const c0 = o.v0 ? curl(false, o.v0).reverse() : null, c1 = o.v1 ? curl(true, o.v1) : null;
  if (c0) tube(img, c0, { R, b, w0: 1, w1: w });
  tube(img, all, { R, b, w, glint: o.glint });
  if (c1) tube(img, c1, { R, b, w0: w, w1: 1 });
  if (w >= 3 && o.groove !== false) { const sp = [...(c0 ? c0.slice(0, -1) : []), ...all, ...(c1 ? c1.slice(1) : [])]; tube(img, sp, { R, b: b - 1, w: 1, off: -(w - 1) / 2 + 0.5, from: 2, to: path(sp).slice(-1)[0][2] - 2 }); }
  return img; }
// an acanthus leaf with pointed lobes toward its tip and a curled-over tip (a little volute), lit above
export function acanthusL(img, pts, w = 2.8, o = {}) { const R = o.R || G, b = o.b ?? 2; const P = blade(img, pts, w, R, b, { lobes: o.lobes ?? 3, sharp: true, base: o.base });
  if (o.curl) { const e = P[P.length - 1], [r, dir] = o.curl, cx = e[0] - e[4] * dir * r, cy = e[1] + e[3] * dir * r; tube(img, spiral(cx, cy, r, Math.atan2(e[1] - cy, e[0] - cx), 0.85, dir, 0.4), { R, b, w0: 2, w1: 1 }); }
  return P; }
// a run of gilt beads along a horizontal line (a bead-and-reel moulding): every `step` px a bead, reels between in the shade tone
export function beadRow(img, x0, x1, y, step = 3) { for (let x = x0; x <= x1; x++) { const k = (x - x0) % step; img.px(x, y, k === 0 ? G[3] : k === 1 ? G[2] : G[1]); img.px(x, y + 1, k === 0 ? G[2] : G[0]); } }
// an acanthus leaf: a gilt blade curling over at its tip, scalloped, from (x0, y0) along pts
export const acanthus = (img, pts, w = 2.6, R = G, b = 2) => blade(img, pts, w, R, b, { lobes: 2.5 });
// rubbed gilt: the red-brown bole showing through on a few high points (2 px dabs) inside a rect, over gilt only
export function rubbed(img, x, y, w, h, seed = 1, n = 3) { for (let k = 0; k < n; k++) { const X = x + Math.floor(H(k, 1, seed) * w), Y = y + Math.floor(H(k, 2, seed) * h); for (const [dx, dy] of [[0, 0], [1, 0]]) { const c = img.get(X + dx, Y + dy); if (G.includes(c) && c !== G[0]) img.px(X + dx, Y + dy, RG[k % 2 ? 2 : 3]); } } }
// moss in the gilt: a 2..4 px cushion of moss in a crevice (leaf/grass), over painted pixels
export function mossy(img, x, y, n = 3, seed = 1) { const pts = [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [-1, 1], [2, 0]]; for (let k = 0; k < Math.min(n + 2, pts.length); k++) { const [dx, dy] = pts[k]; over(img, x + dx, y + dy, dy === 0 ? (H(k, seed) > 0.5 ? GR[3] : GR[2]) : (k % 2 ? LF[3] : GR[2])); } }
// soot: a smudge going up from (x, y), w wide, h tall, two steps down over painted pixels, ragged at its top
export function soot(img, x, y, w, h, seed = 1) { for (let j = 0; j < h; j++) { const hw = (w / 2) * (1 - j / (h + 1)) + (H(j >> 1, seed) - 0.5) * 1.5; for (let i = Math.round(-hw); i <= Math.round(hw); i++) { const X = x + i, Y = y - j; if (!img.a(X, Y)) continue; shift(img, X, Y, j < h / 2 ? -2 : -1); } } }

// ---------------------------------------------------------------- net (open diamond lattice: 1 px twine, 2 px knots)
export function mesh(x, v, pw = 5, k = 1.6) { const a = Math.floor(x + v / k), c = Math.floor(x - v / k), m1 = ((a % pw) + pw) % pw === 0, m2 = ((c % pw) + pw) % pw === 0; return m1 && m2 ? 3 : m1 ? 1 : m2 ? 2 : 0; }
