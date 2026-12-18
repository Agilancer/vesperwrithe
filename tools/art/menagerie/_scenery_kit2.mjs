// The Menagerie: kit for the WALL, CEILING and FRONT-layer scenery (parts _scenery_w / _x / _y / _z). Read-only for everyone else.
// The look (docs/briefs/art-menagerie.md): the Dark Lord's beast-house, a show gone to ruin. Gritstone (ENV.hall), black iron with rust collars,
// oak, straw, leather tack, the big-top's dull red and ochre, a faded fresco of exotic beasts; everything CLAWED, GNAWED, CHAINED and STRAWED.
// One light, upper right (a high window's moon and the keepers' lamps): tops +2, east +1, west and feet -1. Outline ink ENV.hall[0], selective
// (deco/_brush outline). Never single-pixel noise: grain, chips, stains and strokes run in 2..6 px clusters. A prop's body keeps a mean of 80 or
// less and a p90 of 130 or less: the pale things (straw, paper, chalk, bone, plaster) live one step under the top of their ramps.
import { Img, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp } from '../deco/_brush.mjs';
export { Img, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp };
export const OL = E.hall[0];
// gritstone, lampstone, iron, rust, oak, bark, the deep, bronze, verdigris, flame
export const GS = E.hall, LS = E.lampstone, I = E.iron, RU = Z.rust, WD = E.wood, BK = E.bark, DP = E.deep, BZ = E.bronze, VG = E.verdigris, FL = E.flame;
// straw: the olive rag browns climbing to a dull cream (never the top cream)
export const ST = [Z.ragB[0], Z.ragB[1], Z.ragB[2], Z.ragB[3], E.creamH[2], E.creamH[3]];
// paper and plaster: a dull cream ramp that starts in the rag browns
export const PA = [Z.ragB[1], E.creamH[0], E.creamH[1], E.creamH[2], E.creamH[3]];
export const RB = Z.ragB, GM = Z.gambeson, FC = Z.fleshC, DT = Z.dirt, LE = HP.leather, BT = Z.boot, CP = E.carpet, CPP = E.carpetPool, GD = E.gold, GLs = E.glass,
  GG = E.glassG, CR = E.creamH, LM = E.limeH, SN = E.stone, RG = Z.rag, BN = Z.bone, GR = E.grass, LF = E.leaf, EA = E.earth, SH = Z.shroud, FB = Z.fleshB, MB = E.marble;
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
export const LX = 0.6, LY = -0.8;                       // the light, upper right (screen y down)

// ---------------------------------------------------------------- items
// a prop: fn(img) paints (leave 1 px free round it for the outline) and may return flame points; after(img) paints over the outline
export function mk(w, h, fn, after, o = {}) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); if (after) after(img); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const item = (k, title, at, paint, extra = {}) => ({ k, title, at, paint, ...extra });
// a wall item whose lowest edge sits `foot` px over the floor (the default mount is 48): the baker crops, so the anchor carries the lift
export function lift(it, foot) { const r = it.paint(), im = r.img || r, b = im.bounds(); return { ...it, anchor: [Math.floor(b.w / 2), b.h + (foot - 48)], foot }; }
export const front = (k, title, paint) => item(k, title, 'floor', paint, { layer: 'front' });
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };

// ---------------------------------------------------------------- tone stepping
const RAMPS = [GS, LS, I, RU, WD, BK, DP, BZ, VG, ST, PA, RB, GM, FC, DT, LE, BT, CP, CPP, GD, GLs, GG, CR, LM, SN, RG, BN, GR, LF, EA, SH, FB, MB, FL], LOOK = new Map();
for (const R of RAMPS) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
// step one colour d tones along its own ramp
export const step = (c, d) => { const e = LOOK.get(c); return e ? idx(e[0], e[1] + d) : c; };
// a darker (d > 0) or lighter (d < 0) band over painted pixels in a rect
export function shade(img, x, y, w, h, d = 1, test) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || (test && !test(X, Y))) continue; img.px(X, Y, step(img.get(X, Y), -d)); } }

// ---------------------------------------------------------------- blocks, bars, bolts
export function block(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1) t += o.rt ?? 1; if (j === h - 1 && h > 1) t -= o.lo ?? 1; else if (i === 0 && w > 2) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// a round bar (iron rod, pole) along x (h < w) or y: banded across its thickness
export function bar(img, x, y, w, h, b = 3, R = I) { const vert = h >= w, T = vert ? w : h;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = vert ? i : T - 1 - j, u = (a + 0.5) / T; let t = b + (T >= 3 ? cylTone(u) : T === 2 ? (a === 1 ? 1 : 0) : 0); img.px(x + i, y + j, idx(R, t)); } return img; }
export function bolt(img, x, y, R = I, b = 3) { img.px(x, y, idx(R, b)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 2)); img.px(x + 1, y + 1, idx(R, b - 1)); }
export function nail(img, x, y, R = I) { img.px(x, y, R[3]); img.px(x + 1, y, R[4]); img.px(x, y + 1, R[1]); img.px(x + 1, y + 1, R[2]); }
// a rust run bleeding down from (x, y) over painted pixels
export function rustRun(img, x, y, len, w = 2) { for (let j = 0; j < len; j++) for (let i = 0; i < w; i++) { const X = x + i + (j > len * 0.6 ? 1 : 0), Y = y + j; if (img.a(X, Y)) over(img, X, Y, j > len - 3 ? RU[0] : i === 0 ? RU[0] : RU[1]); } }

// ---------------------------------------------------------------- rings, links, chains, hooks
// a torus ring seen face-on (a hoop, a ring, an eye): banded by the light across its section
export function ring(img, cx, cy, r0, r1, R = I, b = 3, o = {}) { const rm = (r0 + r1) / 2, hw = (r1 - r0) / 2;
  for (let y = Math.floor(cy - r1 - 1); y <= Math.ceil(cy + r1 + 1); y++) for (let x = Math.floor(cx - r1 - 1); x <= Math.ceil(cx + r1 + 1); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d < r0 || d > r1) continue;
    if (o.skip && o.skip(x, y)) continue; const across = (d - rm) / hw, nx = (dx / d) * across, ny = (dy / d) * across, nz = Math.sqrt(Math.max(0, 1 - across * across)), l = nx * LX + ny * LY + nz * 0.55;
    let t = b + (l > 0.75 ? 2 : l > 0.35 ? 1 : l > -0.1 ? 0 : -1); if (o.tone) t = o.tone(x, y, t, Math.atan2(dy, dx), across) ?? t; img.px(x, y, idx(R, t)); }
  return img; }
export function link(img, cx, cy, face, s = 6, b = 3, R = I) { if (face) { const W = Math.max(4, Math.round(s * 0.66)), x0 = Math.round(cx - W / 2), y0 = Math.round(cy - s / 2);
    for (let j = 0; j < s; j++) for (let i = 0; i < W; i++) { const ed = j === 0 || j === s - 1 || i === 0 || i === W - 1; if (!ed) continue; if ((i === 0 || i === W - 1) && (j === 0 || j === s - 1)) continue; img.px(x0 + i, y0 + j, idx(R, b + (j === 0 || i === W - 1 ? 1 : i === 0 || j === s - 1 ? -1 : 0))); } }
  else { const y0 = Math.round(cy - (s - 1) / 2); for (let j = 0; j < s - 1; j++) { img.px(Math.round(cx), y0 + j, idx(R, b + 1)); img.px(Math.round(cx) - 1, y0 + j, idx(R, b - 1)); } img.px(Math.round(cx), y0, idx(R, b + 2)); } }
// a hanging chain from (x, y0) down to y1, links alternately face and edge; returns the y of the last link's foot
export function chain(img, x, y0, y1, o = {}) { const s = o.s ?? 6, sp = o.sp ?? s - 2; let k = 0, last = y0; for (let y = y0 + s / 2; y <= y1 - s / 2 + 0.01; y += sp, k++) { link(img, x, y, (k + (o.ph ?? 0)) % 2 === 0, s, o.b ?? 3, o.R || I); last = y + s / 2; } return last; }
// a slanting chain between two points: small links at their angle
export function chainS(img, x0, y0, x1, y1, o = {}) { const R = o.R || I, b = o.b ?? 3, L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(L / 2.5));
  for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI) * (o.sag ?? 0)); if (i % 2) { img.px(x, y, idx(R, b + 1)); } else { img.px(x, y, idx(R, b)); img.px(x + 1, y, idx(R, b + 1)); img.px(x, y + 1, idx(R, b - 1)); } } }
// a ceiling eye: a small plate on the top row, a forged eye under it (x centre); returns the y under the eye
export function ceilEye(img, x, w = 9, R = I) { block(img, x - (w >> 1), 0, w, 3, R, 2, { hi: 1 }); bolt(img, x - (w >> 1) + 1, 0, R, 3); bolt(img, x + (w >> 1) - 2, 0, R, 3);
  for (let j = 3; j < 5; j++) { img.px(x, j, R[4]); img.px(x - 1, j, R[2]); } ring(img, x, 7, 1.4, 3.2, R, 3); return 10; }
// a forged hook from (x, y): shank down, a curl opening to the right (o.left: to the left), lit back
export function hook(img, x, y, len = 5, o = {}) { const R = o.R || I, b = o.b ?? 3, f = o.left ? -1 : 1;
  for (let j = 0; j < len; j++) { img.px(x, y + j, idx(R, b - 1)); img.px(x + 1, y + j, idx(R, b + 1)); }
  const pts = [[0, len], [0, len + 2], [1, len + 3], [2, len + 4], [3, len + 4], [4, len + 3], [5, len + 2], [5, len + 1]];
  pts.forEach(([dx, dy], i) => { const X = x + (f > 0 ? dx : 1 - dx), Y = y + dy; img.px(X, Y, idx(R, b + (i < 2 ? -1 : i < 5 ? 0 : 1))); img.px(X + (i < 2 ? f : 0), Y + (i < 2 ? 0 : i < 5 ? -1 : 0), idx(R, b + (i > 4 ? 2 : 1))); }); }

// ---------------------------------------------------------------- paths: rope, cord, rods
export function path(pts, step = 0.25) { const out = []; let s = 0, px = null, py = null;
  for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)], L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), n = Math.max(2, Math.ceil(L / step));
    for (let k = 0; k <= n; k++) { if (i > 0 && k === 0) continue; const t = k / n, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      const x = f(p0[0], p1[0], p2[0], p3[0]), y = f(p0[1], p1[1], p2[1], p3[1]); if (px !== null) s += Math.hypot(x - px, y - py); px = x; py = y; out.push([x, y, s]); } }
  for (let i = 0; i < out.length; i++) { const a = out[Math.max(0, i - 2)], b = out[Math.min(out.length - 1, i + 2)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; out[i].push((b[0] - a[0]) / L, (b[1] - a[1]) / L); }
  return out; }
// laid rope (or a smooth rod: lay 99) along pts, w px thick, the up-right side lit; o.from / o.to clip by arc length
export function rope(img, pts, o = {}) { const w = o.w ?? 2, R = o.R || RG, b = o.b ?? 2, per = o.lay ?? 3, P = path(pts);
  for (const [x, y, s, tx, ty] of P) { if (o.from !== undefined && s < o.from) continue; if (o.to !== undefined && s > o.to) continue; let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
    for (let k = 0; k < w; k++) { const off = k - (w - 1) / 2, side = w === 1 ? 0 : (k === w - 1 ? 1 : k === 0 ? -1 : 0), notch = ((Math.floor(s + k * 1.0) % per) + per) % per === per - 1;
      let t = b + side; if (notch && w > 1) t = b - 1 + (side > 0 ? 0 : side < 0 ? -1 : 0); if (o.tone) t = o.tone(s, k, t) ?? t; img.px(Math.round(x + nx * off), Math.round(y + ny * off), idx(R, t)); } }
  return P; }
// a fine 1 px cord, two tones alternating every 2 px of length
export function twine(img, pts, R = RG, b = 2) { const P = path(pts, 0.3); for (const [x, y, s] of P) img.px(Math.round(x), Math.round(y), idx(R, b + (Math.floor(s / 2) % 2 ? 0 : 1))); return P; }
// a straight rod or round pole between two points, w px thick, banded across (cylTone)
export function pole(img, x0, y0, x1, y1, w, R, b, o = {}) { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, tx = dx / L, ty = dy / L; let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
  const n = Math.ceil(L * 3); for (let s = 0; s <= n; s++) { const px = x0 + dx * s / n, py = y0 + dy * s / n, al = L * s / n;
    for (let k = 0; k < w; k++) { const off = k - (w - 1) / 2, u = (k + 0.5) / w; let t = b + (w >= 3 ? cylTone(u) : (k === w - 1 ? 1 : 0)); if (o.grain && H(Math.floor(al / 5), k, o.seed ?? 2) > 0.8 && k > 0 && k < w - 1) t -= 1; if (o.tone) t = o.tone(al, k, t) ?? t; img.px(Math.round(px + nx * off), Math.round(py + ny * off), idx(R, t)); } }
  return img; }
// a squared timber or plank laid at any angle from (x0, y0) to (x1, y1), w px across: a flat face with grain running ALONG it in 3..8 px dashes,
// the arris that faces the light +1, the other -1, the sawn ends -1. o.tone(s, a, t) may adjust (s along, a across). Rasterised at its angle.
export function plank(img, x0, y0, x1, y1, w, R, b, o = {}) { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, tx = dx / L, ty = dy / L; let nx = -ty, ny = tx; const flip = nx * LX + ny * LY < 0; if (flip) { nx = -nx; ny = -ny; }
  const seed = o.seed ?? 3, xs = [x0, x1, x0 + nx * w, x1 + nx * w], ys = [y0, y1, y0 + ny * w, y1 + ny * w];
  for (let y = Math.floor(Math.min(...ys)) - 1; y <= Math.ceil(Math.max(...ys)) + 1; y++) for (let x = Math.floor(Math.min(...xs)) - 1; x <= Math.ceil(Math.max(...xs)) + 1; x++) {
    const px = x + 0.5 - x0, py = y + 0.5 - y0, s = px * tx + py * ty, a = px * nx + py * ny; if (s < 0 || s >= L || a < 0 || a >= w) continue;
    const ai = Math.floor(a), lane = w - 1 - ai; let t = b;
    if (ai === w - 1 && w > 1) t += 1; else if (ai === 0 && w > 2) t -= 1;
    else { const seg = Math.floor((s + H(lane, 7, seed) * 9) / (4 + Math.floor(H(lane, 3, seed) * 4))), g = H(seg, lane, seed + 11); if (g > 0.8) t -= 1; else if (g < 0.08) t += 1; }
    if ((s < 1 || s > L - 1) && o.ends !== false) t -= 1;
    if (o.tone) t = o.tone(s, a, t) ?? t; img.px(x, y, idx(R, t)); }
  return { tx, ty, nx, ny, L }; }
// a board: horizontal (default) or vertical (o.vert). Grain runs ALONG the board in 3..8 px dashes, a lit top (or east) edge, a dark foot (or west)
export function board(img, x, y, w, h, R, b, o = {}) { const vert = !!o.vert, seed = o.seed ?? 1, L = vert ? h : w, A = vert ? w : h;
  for (let a = 0; a < A; a++) for (let s = 0; s < L; s++) { const X = vert ? x + a : x + s, Y = vert ? y + s : y + a; let t = b;
    const edgeLit = vert ? a === A - 1 : a === 0, edgeDark = vert ? a === 0 : a === A - 1;
    if (edgeLit && A > 1) t += vert ? 1 : (o.hi ?? 1); else if (edgeDark && A > 2) t -= 1;
    else { const seg = Math.floor((s + H(a, 7, seed) * 9) / (4 + Math.floor(H(a, 3, seed) * 4))), g = H(seg, a, seed + 11); if (g > 0.8) t -= 1; else if (g < 0.1) t += 1; }
    if (!vert && s === 0 && o.ends !== false) t -= 1;
    if (o.tone) t = o.tone(X, Y, t) ?? t; img.px(X, Y, idx(R, t)); }
  return img; }

// ---------------------------------------------------------------- the solid-shape shader
// Paint every pixel where sdf(x, y) <= 0 as a rounded solid lit by the one light: its outward normal from the field's gradient, its rim-ness e from
// its depth (0 deep inside, 1 on the edge; `hw` the depth at which it is flat). Hard bands: the rim facing the light +1 (+2 where it faces it squarely:
// o.crown), the rim facing away -1 (o.low), the rest the body. o.tone(x, y, t, l, e) may adjust; o.only(x, y) may veto. Returns the count painted.
export function solid(img, sdf, R, b, o = {}) { const [x0, y0, x1, y1] = o.box || [0, 0, img.w - 1, img.h - 1], hw = o.hw ?? 2, crown = o.crown ?? 0.9, low = o.low ?? hw >= 1.5; let n = 0;
  for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(img.h - 1, Math.ceil(y1)); y++) for (let x = Math.max(0, Math.floor(x0)); x <= Math.min(img.w - 1, Math.ceil(x1)); x++) { const X = x + 0.5, Y = y + 0.5, d = sdf(X, Y); if (d > 0) continue; if (o.only && !o.only(x, y)) continue;
    const gx = sdf(X + 0.5, Y) - sdf(X - 0.5, Y), gy = sdf(X, Y + 0.5) - sdf(X, Y - 0.5), gl = Math.hypot(gx, gy) || 1, e = 1 - clamp(-d / hw, 0, 1), l = (gx / gl) * LX + (gy / gl) * LY;
    let t = b; if (e > 0.34 && l > 0.42) t += 1; if (e > 0.55 && l > crown) t += 1; if (low && e > 0.5 && l < -0.45) t -= 1; if (o.plateau && e <= 0.34) t += o.plateau;
    if (o.tone) t = o.tone(x, y, t, l, e) ?? t; img.px(x, y, idx(R, t)); n++; }
  return n; }
export const segD = (px, py, ax, ay, bx, by) => { const vx = bx - ax, vy = by - ay, t = clamp(((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy || 1), 0, 1); return Math.hypot(px - ax - vx * t, py - ay - vy * t); };
export const circD = (px, py, cx, cy, r) => Math.hypot(px - cx, py - cy) - r;
export const ellD = (px, py, cx, cy, rx, ry) => { const u = (px - cx) / rx, v = (py - cy) / ry, k = Math.hypot(u, v); return (k - 1) * Math.min(rx, ry); };
export const boxD = (px, py, x0, y0, x1, y1) => { const dx = Math.max(x0 - px, px - x1), dy = Math.max(y0 - py, py - y1); return dx > 0 && dy > 0 ? Math.hypot(dx, dy) : Math.max(dx, dy); };
export const smin = (a, b, k = 1) => { const h = clamp(0.5 + 0.5 * (b - a) / k, 0, 1); return lerp(b, a, h) - k * h * (1 - h); };
// a polygon's signed distance (negative inside)
export function polyD(px, py, pts) { let d = Infinity, inside = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [ax, ay] = pts[j], [bx, by] = pts[i]; d = Math.min(d, segD(px, py, ax, ay, bx, by));
  if ((ay > py) !== (by > py) && px < ((bx - ax) * (py - ay)) / (by - ay) + ax) inside = !inside; } return inside ? -d : d; }

// ---------------------------------------------------------------- the beast-house's marks
// a set of n claw furrows raked across painted pixels from (x, y), the rake running at angle `ang` (radians, screen y down) for len px, the claws
// `pitch` px apart: each furrow a groove two tones under its surface, its upper wall in shade and its lower lip lit, tapering in at both ends (the
// middle claws the longest), bowed a little like a real swipe. o.deep: the groove's colour (default the surface stepped -2).
export function claws(img, x, y, ang, len, n = 3, pitch = 3, o = {}) { const ux = Math.cos(ang), uy = Math.sin(ang); let vx = -uy, vy = ux; if (vy < 0) { vx = -vx; vy = -vy; }
  const mid = (n - 1) / 2, bow = o.bow ?? 1.2, src = new Uint32Array(img.d), org = (X, Y) => src[Y * img.w + X], groove = new Set(), lips = new Set(), key = (X, Y) => Y * img.w + X;
  for (let k = 0; k < n; k++) { const off = (k - mid) * pitch, lk = len * (1 - 0.2 * Math.abs(k - mid) / Math.max(1, mid)), s0 = (len - lk) * (0.5 + (H(k, 3, o.seed ?? 1) - 0.5) * 0.6);
    for (let s = 0; s <= lk; s += 0.4) { const t = s / lk, bend = bow * 4 * t * (1 - t), X = Math.round(x + ux * (s0 + s) + vx * (off + bend)), Y = Math.round(y + uy * (s0 + s) + vy * (off + bend));
      if (!img.a(X, Y) || (o.only && !o.only(X, Y)) || groove.has(key(X, Y))) continue; const tip = t < 0.12 || t > 0.88; groove.add(key(X, Y)); lips.delete(key(X, Y));
      img.px(X, Y, o.deep && !tip ? o.deep : step(org(X, Y), tip ? -1 : -2));
      if (!tip) { const LXp = X + Math.round(vx), LYp = Y + Math.round(vy); if (img.a(LXp, LYp) && !groove.has(key(LXp, LYp)) && !lips.has(key(LXp, LYp)) && (!o.only || o.only(LXp, LYp))) { lips.add(key(LXp, LYp)); img.px(LXp, LYp, step(org(LXp, LYp), o.lip ?? 1)); } } } } }
// worn hand strokes for writing nobody can read: a line of "words" of 2..6 px strokes with ascenders, from (x, y) for w px, in colour c
export function scrawl(img, x, y, w, c, seed = 1, o = {}) { let X = x, k = 0; while (X < x + w - 1) { const wl = 2 + Math.floor(H(k, 1, seed) * 5); for (let i = 0; i < wl && X + i < x + w; i++) { if (H(X + i, y, seed + 3) < (o.wear ?? 0.12)) continue; img.px(X + i, y, c);
      if (H(X + i, k, seed + 5) > 0.78 && i > 0) img.px(X + i, y - 1, c); else if (H(X + i, k, seed + 9) > 0.9) img.px(X + i, y + 1, c); }
    X += wl + 1 + (H(k, 2, seed) > 0.7 ? 1 : 0); k++; } }

// ---------------------------------------------------------------- lamps and flame
// the little flame painted on its wick (the game lays its own live flame over the point): 3 rows, hard bands
export function flameStub(img, x, y) { img.px(x, y + 1, FL[2]); img.px(x, y, FL[3]); img.px(x, y - 1, FL[4]); img.px(x + 1, y, FL[2]); img.px(x, y - 2, FL[3]); }
// the castle's device, a small bell side-on (w 2r+1, h ~ 2r+2), crown loop on top, waist, flared lip, the clapper's tip under it; (cx, y) the top
export function bell(img, cx, y, r = 3.5, R = BZ, b = 3, o = {}) { const h = Math.round(r * 2 + 1);
  img.px(cx, y, idx(R, b + 1)); img.px(cx - 1, y, idx(R, b - 1)); img.px(cx - 1, y + 1, idx(R, b)); img.px(cx + 1, y + 1, idx(R, b + 2)); img.px(cx, y + 1, R[0]);
  for (let j = 0; j < h; j++) { const v = j / (h - 1), hw = v < 0.15 ? r * 0.45 : v < 0.7 ? r * (0.55 + 0.25 * (v - 0.15) / 0.55) : r * (0.8 + 0.2 * (v - 0.7) / 0.3) + (j === h - 1 ? 0.5 : 0);
    for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw + 1); let t = b + (j === 0 ? 1 : 0) + (u > 0.72 ? 2 : u > 0.5 ? 1 : u < 0.2 ? -1 : 0); if (j === h - 1) t = b + (u > 0.6 ? 2 : 1); if (j === h - 2 && h > 5) t -= 1; img.px(x, y + 2 + j, idx(R, t)); } }
  if (o.clapper !== false) { img.px(cx, y + 2 + h, R[1]); img.px(cx, y + 3 + h, idx(R, b)); }
  return y + 2 + h; }
