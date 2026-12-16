// The Drowned Wharf: kit for the wall, ceiling and front-layer scenery (parts _scenery_w / _x / _y). Read-only for everyone else.
// The look (docs/briefs/art-wharf.md): water-worked timber and tide. Tarred black-brown wood (bark, wood 0..3) with a thin cold moon sheen on its top
// edges (cloud 3..4); bleached spars (ragB); hemp rope and net (rag); cork (rag 3..4); iron (iron) with rust (Z.rust) in runs; barnacles and salt
// (bone) in 2..4 px clusters; weed (leaf, grass 1..3); slime (Z.flesh). One light, the moon, upper right: tops +2, east +1, west and feet -1.
// Outline ink: E.water[0] (night-water blue-black), selective (deco/_brush outline). Never single-pixel noise: grain and wear run in 2..6 px.
import { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp };
export const OL = E.water[0];
export const BK = E.bark, WD = E.wood, CL = E.cloud, I = E.iron, LF = E.leaf, GR = E.grass, WT = E.water, MS = E.mist, MO = E.moon, EA = E.earth,
  FL = E.flame, ST = E.stone, BZ = E.bronze, LS = E.lampstone, DP = E.deep;
export const RG = Z.rag, RB = Z.ragB, BN = Z.bone, FS = Z.flesh, RU = Z.rust, DT = Z.dirt;
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const LX = 0.6, LY = -0.8;                       // the light, upper right (screen y down)

// a prop: fn(img) paints (leave 1 px free round it for the outline) and may return flame points; after(img) paints over the outline (nets, threads)
export function mk(w, h, fn, after, o = {}) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); if (after) after(img); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const item = (k, title, at, paint, extra = {}) => ({ k, title, at, paint, ...extra });
// a wall item whose lowest edge sits `foot` px over the floor (the default mount is 48): the baker crops, so the anchor carries the lift
export function lift(it, foot) { const r = it.paint(), im = r.img || r, b = im.bounds(); return { ...it, anchor: [Math.floor(b.w / 2), b.h + (foot - 48)] }; }
// paint only over pixels already painted
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const clear = (img, x, y) => img.px(x, y, 0);

// ---------------------------------------------------------------- timber
// a board: horizontal (default) or vertical (o.vert). R/b ramp and base tone. Grain runs ALONG the board in 3..8 px dashes, a lit top (or east) edge,
// a dark foot (or west) edge. o.sheen: a broken moon line on the top edge (wet tar). o.seed varies the grain.
export function board(img, x, y, w, h, R, b, o = {}) { const vert = !!o.vert, seed = o.seed ?? 1, L = vert ? h : w, A = vert ? w : h;
  for (let a = 0; a < A; a++) for (let s = 0; s < L; s++) { const X = vert ? x + a : x + s, Y = vert ? y + s : y + a; let t = b;
    const edgeLit = vert ? a === A - 1 : a === 0, edgeDark = vert ? a === 0 : a === A - 1;
    if (edgeLit && A > 1) t += vert ? 1 : (o.hi ?? 1); else if (edgeDark && A > 2) t -= 1;
    else { const seg = Math.floor((s + H(a, 7, seed) * 9) / (4 + Math.floor(H(a, 3, seed) * 4))), g = H(seg, a, seed + 11); if (g > 0.8) t -= 1; else if (g < 0.1 && b + 1 < R.length) t += 1; }
    if (!vert && (s === 0) && o.ends !== false) t -= 1; if (!vert && s === L - 1 && o.ends !== false) t += 0;
    img.px(X, Y, idx(R, t)); }
  if (o.sheen) { for (let s = 0; s < L; s++) { const seg = Math.floor(s / 5), on = H(seg, 1, seed + 3) > 0.35; if (!on) continue; if (vert) img.px(x + w - 1, y + s, o.sheen); else img.px(x + s, y, o.sheen); } }
  return img; }
// a tarred board (black-brown, warm in the grain), wet moon sheen on its lit edge
export const tar = (img, x, y, w, h, o = {}) => board(img, x, y, w, h, BK, o.b ?? 2, { sheen: o.sheen === false ? 0 : CL[3], ...o });
// a bleached spar or board (salt-grey wood)
export const bleached = (img, x, y, w, h, o = {}) => board(img, x, y, w, h, RB, o.b ?? 2, o);
// a round pole between two points (rasterised at its angle), w thick, banded across its width with the lit side up-right
export function pole(img, x0, y0, x1, y1, w, R, b, o = {}) { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, tx = dx / L, ty = dy / L; let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
  const n = Math.ceil(L * 3); for (let s = 0; s <= n; s++) { const px = x0 + dx * s / n, py = y0 + dy * s / n, al = L * s / n;
    for (let k = 0; k < w; k++) { const off = k - (w - 1) / 2, u = (k + 0.5) / w; let t = b + (w >= 3 ? cylTone(u) : (k === w - 1 ? 1 : 0)); if (o.grain && H(Math.floor(al / 5), k, o.seed ?? 2) > 0.82 && k > 0 && k < w - 1) t -= 1; img.px(Math.round(px + nx * off), Math.round(py + ny * off), idx(R, t)); } }
  return img; }

// ---------------------------------------------------------------- iron
// a flat bar: lit on top (horizontal) or east (vertical)
export function bar(img, x, y, w, h, b = 3, R = I) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h >= w ? (i === w - 1 && w > 1 ? 1 : i === 0 && w > 2 ? -1 : 0) : (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } return img; }
// a lit block (top +hi, east +1, foot -1, west -1)
export function block(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1) t += 1; if (j === h - 1 && h > 1) t -= 1; else if (i === 0 && w > 2) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// a bolt or clench-nail head, 2 x 2, lit upper right
export function bolt(img, x, y, R = I, b = 3) { img.px(x, y, idx(R, b)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 2)); img.px(x + 1, y + 1, idx(R, b - 1)); }
// rust: a run 2 wide down a face from (x, y), over painted pixels only, drifting one px right as it goes
export function rustRun(img, x, y, len, w = 2) { for (let j = 0; j < len; j++) for (let i = 0; i < w; i++) { const X = x + i + (j > len * 0.6 ? 1 : 0), Y = y + j; if (img.a(X, Y)) over(img, X, Y, j > len - 3 ? RU[1] : i === 0 ? RU[1] : RU[2]); } }
// a rust bloom: a cluster on iron, 3..4 px
export function rustSpot(img, x, y, big = false) { over(img, x, y, RU[2]); over(img, x + 1, y, RU[3]); over(img, x, y + 1, RU[1]); over(img, x + 1, y + 1, RU[2]); if (big) { over(img, x + 2, y + 1, RU[1]); over(img, x + 1, y + 2, RU[1]); } }
// a round-bar ring seen face-on (a ring hanging flat on the wall): centre, inner and outer radius; shaded as a torus under the light
export function ring(img, cx, cy, r0, r1, R = I, b = 3, o = {}) { const rm = (r0 + r1) / 2, hw = (r1 - r0) / 2;
  for (let y = Math.floor(cy - r1 - 1); y <= Math.ceil(cy + r1 + 1); y++) for (let x = Math.floor(cx - r1 - 1); x <= Math.ceil(cx + r1 + 1); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d < r0 || d > r1) continue;
    if (o.skip && o.skip(x, y)) continue; const across = (d - rm) / hw, nx = (dx / d) * across, ny = (dy / d) * across, nz = Math.sqrt(Math.max(0, 1 - across * across)), l = nx * LX + ny * LY + nz * 0.55;
    img.px(x, y, idx(R, b + (l > 0.75 ? 2 : l > 0.35 ? 1 : l > -0.1 ? 0 : -1))); }
  return img; }
// one chain link: face-on (an oval ring, w x s) or edge-on (a bar), lit on the right
export function link(img, cx, cy, face, s = 7, b = 3, R = I) { if (face) { const W = Math.max(4, Math.round(s * 0.62)), x0 = Math.round(cx - W / 2), y0 = Math.round(cy - s / 2);
    for (let j = 0; j < s; j++) for (let i = 0; i < W; i++) { const ed = j === 0 || j === s - 1 || i === 0 || i === W - 1; if (!ed) continue; if ((i === 0 || i === W - 1) && (j === 0 || j === s - 1)) continue; img.px(x0 + i, y0 + j, idx(R, b + (j === 0 || i === W - 1 ? 1 : i === 0 || j === s - 1 ? -1 : 0))); } }
  else { const y0 = Math.round(cy - (s - 1) / 2); for (let j = 0; j < s - 1; j++) { img.px(Math.round(cx), y0 + j, idx(R, b + 1)); img.px(Math.round(cx) - 1, y0 + j, idx(R, b - 1)); } img.px(Math.round(cx), y0, idx(R, b + 2)); } }
// a hanging chain from (x, y0) to y1, links alternately face and edge
export function chain(img, x, y0, y1, o = {}) { const s = o.s ?? 7, sp = o.sp ?? s - 2; let k = 0; for (let y = y0 + s / 2; y <= y1 - s / 2 + 0.01; y += sp, k++) link(img, x, y, (k + (o.ph ?? 0)) % 2 === 0, s, o.b ?? 3, o.R || I); return y0 + s / 2 + (k - 1) * sp + s / 2; }
// a ceiling eye: a small bolted plate on the top row and a forged eye under it (x centre); returns the y under the eye
export function ceilEye(img, x, w = 9) { block(img, x - (w >> 1), 0, w, 3, I, 2, { hi: 1 }); bolt(img, x - (w >> 1) + 1, 0, I, 3); bolt(img, x + (w >> 1) - 2, 0, I, 3);
  for (let j = 3; j < 5; j++) { img.px(x, j, I[4]); img.px(x - 1, j, I[2]); } ring(img, x, 7, 1.4, 3.2, I, 3); return 10; }
// a forged hook hanging from (x, y): shank down, a curl opening to the right, a lit back; len the shank length
export function hookR(img, x, y, len = 5, R = I, b = 3) { for (let j = 0; j < len; j++) { img.px(x, y + j, idx(R, b - 1)); img.px(x + 1, y + j, idx(R, b + 1)); }
  const pts = [[x, y + len], [x, y + len + 2], [x + 1, y + len + 3], [x + 2, y + len + 4], [x + 3, y + len + 4], [x + 4, y + len + 3], [x + 5, y + len + 2], [x + 5, y + len + 1]];
  pts.forEach(([X, Y], i) => { img.px(X, Y, idx(R, b + (i < 2 ? -1 : i < 5 ? 0 : 1))); img.px(X + (i < 2 ? 1 : 0), Y + (i < 2 ? 0 : i < 5 ? -1 : 0), idx(R, b + (i > 4 ? 2 : 1))); });
  img.px(x + 5, y + len, idx(R, b + 2)); }

// ---------------------------------------------------------------- rope, line and net
// a Catmull-Rom path through pts, sampled every ~0.25 px: [[x, y, s(arc length), tx, ty]]
export function path(pts, step = 0.25) { const out = []; let s = 0, px = null, py = null;
  for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)], L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), n = Math.max(2, Math.ceil(L / step));
    for (let k = 0; k <= n; k++) { if (i > 0 && k === 0) continue; const t = k / n, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      const x = f(p0[0], p1[0], p2[0], p3[0]), y = f(p0[1], p1[1], p2[1], p3[1]); if (px !== null) s += Math.hypot(x - px, y - py); px = x; py = y; out.push([x, y, s]); } }
  for (let i = 0; i < out.length; i++) { const a = out[Math.max(0, i - 2)], b = out[Math.min(out.length - 1, i + 2)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; out[i].push((b[0] - a[0]) / L, (b[1] - a[1]) / L); }
  return out; }
// laid rope along pts, w px thick (2..5): the strands show as diagonal dark notches every 3 px, the up-right side lit. R/b its ramp and base.
// o.from/o.to clip the arc length; o.lay the notch period
export function rope(img, pts, o = {}) { const w = o.w ?? 2, R = o.R || RG, b = o.b ?? 2, per = o.lay ?? 3, P = path(pts);
  for (const [x, y, s, tx, ty] of P) { if (o.from !== undefined && s < o.from) continue; if (o.to !== undefined && s > o.to) continue; let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
    for (let k = 0; k < w; k++) { const off = k - (w - 1) / 2, side = w === 1 ? 0 : (k === w - 1 ? 1 : k === 0 ? -1 : 0), notch = ((Math.floor(s + k * 1.0) % per) + per) % per === per - 1;
      let t = b + side; if (notch && w > 1) t = b - 1 + (side > 0 ? 0 : side < 0 ? -1 : 0); img.px(Math.round(x + nx * off), Math.round(y + ny * off), idx(R, t)); } }
  return P; }
// a thin line or twine (1 px), two tones alternating in 2 px runs
export function twine(img, pts, R = RG, b = 2) { const P = path(pts, 0.3); for (const [x, y, s] of P) img.px(Math.round(x), Math.round(y), idx(R, b + (Math.floor(s / 2) % 2 ? 0 : 1))); return P; }
// a frayed rope end at (x, y) spreading toward (dx, dy): three short strands, 2..4 px
export function fray(img, x, y, dx, dy, R = RG, b = 2) { const L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  [[-1, 3], [0, 4], [1, 3], [2, 2]].forEach(([o, len], i) => { for (let s = 0; s < len; s++) img.px(Math.round(x + ux * s + nx * (o + s * o * 0.35)), Math.round(y + uy * s + ny * (o + s * o * 0.35)), idx(R, b + (i === 1 ? 1 : i === 3 ? -1 : 0))); }); }
// a whipping: a band of twine round a rope at (x, y) across its width (vertical rope: horizontal band), 2 rows, pale
export function whip(img, x, y, w, vert = true) { for (let k = 0; k < 2; k++) for (let i = 0; i < w; i++) img.px(vert ? x + i : x + k, vert ? y + k : y + i, k === 0 ? RB[3] : RB[2]); }
// a cork float (side-on, 5 x 3 or 4 x 3): pale bark-brown, a dark threading hole, lit top-right
export function cork(img, x, y, w = 5) { for (let i = 0; i < w; i++) { img.px(x + i, y, RG[i >= w - 2 ? 4 : 3]); img.px(x + i, y + 1, RG[i === 0 ? 2 : i >= w - 2 ? 3 : 3]); img.px(x + i, y + 2, RG[i === 0 ? 1 : 2]); } img.px(x, y, RG[2]); img.px(x + w - 1, y + 2, RG[2]); img.px(x + 1, y + 1, RG[2]); }
// a lead net sinker, 3 x 2
export function sinker(img, x, y) { img.px(x, y, I[2]); img.px(x + 1, y, I[4]); img.px(x + 2, y, I[3]); img.px(x, y + 1, I[1]); img.px(x + 1, y + 1, I[2]); img.px(x + 2, y + 1, I[2]); }
// net mesh: pixel (x, y) with v = rows down the net from its head; diamonds `pw` across, stretched `k` px per px vertically.
// returns 0 (a hole), 1 (a strand leaning one way), 2 (the other way) or 3 (a knot)
export function mesh(x, v, pw = 5, k = 1.6) { const a = Math.floor(x + v / k), c = Math.floor(x - v / k), m1 = ((a % pw) + pw) % pw === 0, m2 = ((c % pw) + pw) % pw === 0; return m1 && m2 ? 3 : m1 ? 1 : m2 ? 2 : 0; }

// ---------------------------------------------------------------- tide wear
// barnacles: n little cones (4 x 2, pale shell, a dark aperture) clustered round (x, y), over painted pixels unless o.free
export function barnacles(img, x, y, n = 3, seed = 1, o = {}) { const put = o.free ? (X, Y, c) => img.px(X, Y, c) : (X, Y, c) => over(img, X, Y, c);
  for (let k = 0; k < n; k++) { const bx = x + Math.round((H(k, 1, seed) - 0.5) * (o.spread ?? 6)), by = y + Math.round((H(k, 2, seed) - 0.5) * (o.vspread ?? 3));
    put(bx + 1, by, BN[2]); put(bx + 2, by, BN[3]); put(bx, by + 1, BN[1]); put(bx + 1, by + 1, BN[0]); put(bx + 2, by + 1, BN[2]); put(bx + 3, by + 1, BN[2]); } }
// a strand of bladderwrack hanging from (x, y), len long: a 2 px olive ribbon that wanders, with paired bladders, a 1 px tip
export function wrack(img, x, y, len, seed = 1, o = {}) { const amp = o.amp ?? 1.2;
  for (let j = 0; j < len; j++) { const X = Math.round(x + Math.sin(j / 4.5 + seed) * amp + (o.drift ?? 0) * j / len), tip = j >= len - 2;
    img.px(X, y + j, j % 6 === 3 ? GR[2] : LF[3]); if (!tip) img.px(X + 1, y + j, j % 6 === 2 ? GR[3] : GR[1]);
    if (j > 2 && j < len - 3 && (j + seed) % 7 === 0) { img.px(X - 1, y + j, GR[2]); img.px(X - 1, y + j + 1, LF[3]); img.px(X + 2, y + j, GR[3]); img.px(X + 2, y + j + 1, GR[2]); } } }
// salt bloom: pale crust clusters over painted pixels in a rect, in 2..3 px patches
export function salt(img, x, y, w, h, seed = 1, dens = 0.25) { for (let j = 0; j < h; j += 2) for (let i = 0; i < w; i += 2) { if (H((x + i) >> 1, (y + j) >> 1, seed) > dens) continue; over(img, x + i, y + j, BN[1]); over(img, x + i + 1, y + j, BN[2]); if (H(i, j, seed + 1) > 0.5) over(img, x + i, y + j + 1, BN[1]); } }
// a darker band over painted pixels: step every painted pixel in a rect down its own ramp (a stain, a wet foot, the shadow under a lap)
const RAMPS = [BK, WD, I, RG, RB, BN, ST, GR, LF, FS, RU, DT, EA, BZ, CL, MS, WT], LOOK = new Map(); for (const R of RAMPS) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
export function shade(img, x, y, w, h, d = 1, test) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || (test && !test(X, Y))) continue; const e = LOOK.get(img.get(X, Y)); if (e) img.px(X, Y, idx(e[0], e[1] - d)); } }
