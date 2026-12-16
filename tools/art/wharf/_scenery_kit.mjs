// The Drowned Wharf's FLOOR-scenery kit (the sf_ pieces in _scenery_a.._d.mjs). Water-worked timber and tide: tarred oak and deal
// (bark 0..3 with a thin cold moon sheen on wet tops), bleached spars (ragB, wood 4..5), hemp rope laid right-handed (rag / ragB),
// rusting iron (iron + ZOMBIE.rust), barnacles and salt in 2..4 px clusters (ZOMBIE.bone), slime and weed below a LEVEL tide line
// (flesh 1..3, leaf, grass 1..3), silt (earth, dirt). One light, the moon, upper right: tops +2, east faces +1, west faces and feet -1.
// Outline ink: night-water blue-black (ENV.water[0]); on lit sides the selective outline takes the bordering ramp's darkest tone.
// Master ramps only (ENV, ZOMBIE, HERO). No single-pixel noise: every stain, chip and barnacle is a cluster placed where it would be.
import { Img, Shape, render, outline, idx, cylTone, hash, E, Z, HP, up, dn, over, stamp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, cylTone, hash, E, Z, HP, up, dn, over, stamp };
export const BK = E.bark, WD = E.wood, IR = E.iron, EA = E.earth, LF = E.leaf, GR = E.grass, WT = E.water, MS = E.mist, MN = E.moon, CD = E.cloud,
  FL = E.flame, ST = E.stone, DP = E.deep, CP = E.carpet, HL = E.hall, SK = E.sky;
export const RU = Z.rust, RG = Z.rag, RB = Z.ragB, BN = Z.bone, FS = Z.flesh, DT = Z.dirt, GB = Z.gambeson, FB = Z.fleshB;
export const VG = HP.verdigris;
export const OL = WT[0];
// weathered hemp (olive-khaki to a pale tan light), tarred line, bleached oak (ragB with a warm wood light)
export const ROPE = [BK[1], RB[1], RB[2], RB[3], GB[2], GB[3]], TARL = [BK[0], BK[1], BK[2], BK[3], BK[4], CD[4]], BLE = [RB[0], RB[1], RB[2], RB[3], WD[5]];
// a laid-rope band for coils: the strand at (x, row) of a rope `w` rows thick, s its length so far: groove / lit / mid
export const lay = (s, c, w = 3) => { const q = ((Math.round(s) + (w - 1 - c)) % 3 + 3) % 3; return (q === 0 ? -1 : q === 1 ? 1 : 0) + (c === 0 ? 1 : c === w - 1 ? -1 : 0); };
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const tp = (img, x, y, R, t) => img.px(x, y, idx(R, t));
// part modes for Shape/render
export const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cylH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ball = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
export const flat = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });
// a floor prop: fn(img) paints it (leave 1 px free at the left, right and top for the outline) and may return flame points; then the outline
export function mk(w, h, fn, o) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); if (o && o.after) o.after(img); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const item = (k, title, paint) => ({ k, title, at: 'floor', paint });
// a view of img moved down by dy (and right by dx): lets a painter keep its numbers when the canvas grows above it
export const shifted = (img, dy, dx = 0) => ({ w: img.w, h: img.h, d: img.d, px: (x, y, c) => img.px(x + dx, y + dy, c), a: (x, y) => img.a(x + dx, y + dy), get: (x, y) => img.get(x + dx, y + dy), in: (x, y) => img.in(x + dx, y + dy) });

// ---------------------------------------------------------------- timber
// a lit block of timber: top +2 (a wet tar top takes the moon sheen instead with o.wet), east +1, foot and west -1; grain in runs along it
export function beam(img, x, y, w, h, R, b, o = {}) { const vert = o.vert ?? h > w, seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; const al = vert ? j : i, ac = vert ? i : j, n = vert ? w : h;
    if (j === 0) t += o.hi ?? 2; else if (i === w - 1) t += 1; if (j === h - 1 && h > 2) t -= 1; else if (i === 0 && w > 2) t -= 1;
    if (j > 0 && ac > 0 && ac < n - 1) { const g = H(Math.floor((al + ac * 5 + seed * 3) / (o.run ?? 5)), ac, seed); if (g > 0.84) t -= 1; else if (g < 0.06 && !o.dull) t += 1; }
    img.px(x + i, y + j, idx(R, t)); }
  if (o.wet) sheen(img, x + 1, y, w - 2, seed); return img; }
// a turned or round post, banded across its width (cylTone), split checks as dark vertical runs
export function post(img, x, y, w, h, R, b, o = {}) { const seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + cylTone((i + 0.5) / w); if (j === 0 && o.cap !== false) t += 1; if (j === h - 1 && o.foot !== false) t -= 1;
    if (o.checks !== false && i > 0 && i < w - 1) { const k = H(i, Math.floor((j + H(i, 7, seed) * 9) / 6), seed + 3); if (k > 0.9) t -= 1; }
    img.px(x + i, y + j, idx(R, t)); } return img; }
// the wet-tar moon sheen: a thin cold line in runs along an opaque top edge (never a lone pixel)
export function sheen(img, x, y, w, seed = 1) { let i = 0; while (i < w) { const run = 3 + Math.floor(H(i, seed, 41) * 5), gap = 2 + Math.floor(H(i, seed, 43) * 6);
  for (let k = 0; k < run && i + k < w; k++) if (img.a(x + i + k, y)) img.px(x + i + k, y, k === 0 || k === run - 1 ? CD[3] : CD[4]); i += run + gap; } }
// ---------------------------------------------------------------- rope (laid right-handed: the strands show as short "\" stripes)
// a rope along a polyline or spline: pts [[x, y]...], w px thick, lit on its upper-right side, twisted every 3 px of its length.
// o.curve: Catmull-Rom through the points. o.foreshorten(x) may squeeze the lay (a coil turning away).
export function rope(img, pts, R, b, w = 3, o = {}) {
  const P = o.curve ? spline(pts, o.n ?? 12) : dense(pts); let s = 0; const done = new Map();
  for (let k = 0; k < P.length; k++) { const [x, y] = P[k], [x2, y2] = P[Math.min(P.length - 1, k + 1)], [x0, y0] = P[Math.max(0, k - 1)]; let tx = x2 - x0, ty = y2 - y0; const L = Math.hypot(tx, ty) || 1; tx /= L; ty /= L;
    if (k) s += Math.hypot(x - P[k - 1][0], y - P[k - 1][1]);
    let nx = -ty, ny = tx; if (nx * 0.6 - ny * 0.8 < 0) { nx = -nx; ny = -ny; }             // n points to the light
    for (let c = 0; c < w; c++) { const off = c - (w - 1) / 2, X = Math.round(x + nx * off), Y = Math.round(y + ny * off), key = X + ',' + Y, d = Math.abs(off);
      if (done.has(key) && done.get(key) < d) continue; done.set(key, d);
      const q = ((Math.round(s * (o.lay ?? 1)) + (w - 1 - c)) % 3 + 3) % 3; let t = b + (w > 1 ? (c === w - 1 ? 1 : c === 0 ? -1 : 0) : 0);
      if (w > 1) t += q === 0 ? -1 : q === 1 ? 1 : 0; if (o.tone) t += o.tone(X, Y, s) || 0; img.px(X, Y, idx(R, t)); } }
  return img; }
// a stroke along a spline w px thick, coloured by col(c, s) (c = 0 the side away from the light .. w-1 the lit side, s the length so far)
export function stroke(img, pts, w, col, o = {}) { const P = o.curve === false ? dense(pts) : spline(pts, o.n ?? 12); let s = 0; const done = new Map();
  for (let k = 0; k < P.length; k++) { const [x, y] = P[k], [x2, y2] = P[Math.min(P.length - 1, k + 1)], [x0, y0] = P[Math.max(0, k - 1)]; let tx = x2 - x0, ty = y2 - y0; const L = Math.hypot(tx, ty) || 1; tx /= L; ty /= L; if (k) s += Math.hypot(x - P[k - 1][0], y - P[k - 1][1]);
    let nx = -ty, ny = tx; if (nx * 0.6 - ny * 0.8 < 0) { nx = -nx; ny = -ny; }
    for (let c = 0; c < w; c++) { const off = c - (w - 1) / 2, X = Math.round(x + nx * off), Y = Math.round(y + ny * off), key = X + ',' + Y, d = Math.abs(off); if (done.has(key) && done.get(key) < d) continue; done.set(key, d); const v = col(c, s, k / (P.length - 1)); if (v) img.px(X, Y, v); } } return img; }
function dense(pts) { const out = []; for (let i = 0; i + 1 < pts.length; i++) { const [a, b2] = [pts[i], pts[i + 1]], n = Math.max(1, Math.ceil(Math.hypot(b2[0] - a[0], b2[1] - a[1]) * 3)); for (let s = 0; s < n; s++) out.push([lerp(a[0], b2[0], s / n), lerp(a[1], b2[1], s / n)]); } out.push(pts[pts.length - 1]); return out; }
export function spline(pts, n = 12) { const out = []; for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)], m = Math.max(n, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) * 3));
  for (let s = 0; s < m; s++) { const t = s / m, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3); out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } }
  out.push(pts[pts.length - 1]); return out; }
// a whipping: a few turns of pale twine round a rope end at (x, y), across a rope of width w running at angle `vert`
export function whip(img, x, y, w = 3, vert = false, n = 2) { for (let k = 0; k < n; k++) for (let c = 0; c < w; c++) { const X = vert ? x + c : x + k, Y = vert ? y + k : y + c; img.px(X, Y, idx(RB, 3 - (c === 0 && !vert ? 0 : c === w - 1 ? 1 : 0) + (k === n - 1 ? -1 : 0))); } }
// ---------------------------------------------------------------- angled members (rasterised at their angle; never a rotated bitmap)
// a round bar from (x0, y0) to (x1, y1), w0 wide at the start, w1 at the end, banded across its width toward the light (upper right)
export function limb(img, x0, y0, x1, y1, w0, w1, R, b, o = {}) {
  const dx = x1 - x0, dy = y1 - y0, L2 = dx * dx + dy * dy || 1, L = Math.sqrt(L2); let nx = -dy / L, ny = dx / L; if (nx * 0.6 - ny * 0.8 < 0) { nx = -nx; ny = -ny; }
  const m = Math.max(w0, w1) / 2 + 1, X0 = Math.floor(Math.min(x0, x1) - m), X1 = Math.ceil(Math.max(x0, x1) + m), Y0 = Math.floor(Math.min(y0, y1) - m), Y1 = Math.ceil(Math.max(y0, y1) + m);
  for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const px = x + 0.5 - x0, py = y + 0.5 - y0; let t = (px * dx + py * dy) / L2; if (o.flatEnds) { if (t < 0 || t > 1) continue; } else t = cl(t, 0, 1);
    const qx = px - dx * t, qy = py - dy * t, d = qx * nx + qy * ny, perp = Math.hypot(qx, qy), hw = lerp(w0, w1, t) / 2; if (perp > hw) continue;
    const u = cl((d / Math.max(0.5, hw) + 1) / 2, 0, 0.999); let tn = b + (o.flatTone ? 0 : cylTone(u)); if (o.tone) tn += o.tone(x, y, t, u) || 0; img.px(x, y, idx(R, tn)); }
  return img; }
// an arc of round bar about (cx, cy), radius r, from angle a0 to a1 (radians, 0 = east, y down), width w0..w1
export function arcBar(img, cx, cy, r, a0, a1, w0, w1, R, b, o = {}) { const n = Math.max(4, Math.ceil(Math.abs(a1 - a0) * r / 2.5));
  for (let k = 0; k < n; k++) { const t0 = k / n, t1 = (k + 1) / n, A0 = lerp(a0, a1, t0), A1 = lerp(a0, a1, t1); limb(img, cx + Math.cos(A0) * r, cy + Math.sin(A0) * r, cx + Math.cos(A1) * r, cy + Math.sin(A1) * r, lerp(w0, w1, t0), lerp(w0, w1, t1), R, b, o); } }
// ---------------------------------------------------------------- iron
// a flat strap or band: lit on the top (horizontal) or the east edge (vertical)
export function strap(img, x, y, w, h, b = 2, R = IR) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h <= w ? (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0) : (i === w - 1 ? 1 : i === 0 && w > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } }
// a nail or bolt head: a lit pixel over its shadow (two pixels: a cluster, not noise)
export const bolt = (img, x, y, R = IR, b = 4) => { img.px(x, y, idx(R, b)); img.px(x, y + 1, idx(R, b - 3)); };
// rust: a run down a face from (x, y), 1..2 px wide, fading in steps; only over what is painted
const IRON = new Set([...IR, ...RU]); export const isIron = (img, x, y) => IRON.has(img.get(x, y));
export function rustRun(img, x, y, len, w = 1, seed = 1) { for (let j = 0; j < len; j++) for (let i = 0; i < w; i++) { const X = x + i + (j > len * 0.6 && H(x, seed, 3) > 0.5 ? 1 : 0), Y = y + j; if (isIron(img, X, Y)) img.px(X, Y, RU[j < 2 ? 2 : j < len * 0.7 ? 1 : 0]); } }
// rust blooms in 2 x 2 clusters over an iron face (a rect), probability k
export function rustBloom(img, x, y, w, h, k = 0.3, seed = 1) { for (let j = 0; j < h; j += 2) for (let i = 0; i < w; i += 2) { const p = H((x + i) >> 1, (y + j) >> 1, seed + 50); if (p > k) continue;
  const c = p < k * 0.25 ? RU[2] : RU[1]; for (const [a, d] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const X = x + i + a, Y = y + j + d; if (!isIron(img, X, Y)) continue; const lit = IR.indexOf(img.get(X, Y)) >= 3; if (H(X, Y, seed + 9) > 0.2) img.px(X, Y, lit && c === RU[1] ? RU[2] : c); } } }
// ---------------------------------------------------------------- tide: barnacles, slime, weed, salt, silt, tar
// one barnacle: a little lit volcano, 3 x 2 (s = 0) or 2 x 2 (s = 1), with its dark mouth
export function barnacle(img, x, y, s = 0) { if (s === 0) { img.px(x + 1, y, BN[2]); img.px(x + 2, y, BN[1]); img.px(x, y + 1, BN[1]); img.px(x + 1, y + 1, BN[0]); img.px(x + 2, y + 1, BN[1]); }
  else { img.px(x, y, BN[1]); img.px(x + 1, y, BN[2]); img.px(x, y + 1, BN[0]); img.px(x + 1, y + 1, BN[0]); } }
// barnacles scattered in a rect over painted pixels, thicker toward the foot; n clusters
export function barnacles(img, x, y, w, h, n, seed = 1) { for (let k = 0; k < n; k++) { const u = H(k, seed, 61), v = Math.sqrt(H(k, seed, 62)), X = Math.round(x + u * (w - 3)), Y = Math.round(y + v * (h - 2)); if (img.a(X, Y) && img.a(X + 2, Y + 1)) barnacle(img, X, Y, H(k, seed, 63) > 0.6 ? 1 : 0); } }
// below a LEVEL tide line at y: everything under it a step darker (wet), a fringe of slime streaks hanging from the line (flesh, leaf tips),
// and a skin of slime gathered at the foot yb. k sets how many streaks (0..1)
export function tide(img, x0, x1, y, yb, seed = 1, k = 0.55) {
  for (let Y = y; Y <= yb; Y++) for (let X = x0; X <= x1; X++) if (img.a(X, Y)) img.px(X, Y, dn(img.get(X, Y), Y === y ? 2 : 1));
  for (let X = x0; X <= x1; X++) { const p = H(X >> 1, seed, 72); if (!img.a(X, y + 1)) continue;
    if (p < k) { const L = 1 + Math.floor(H(X >> 1, seed, 73) * Math.min(5, yb - y)); for (let j = 1; j <= L; j++) if (img.a(X, y + j)) img.px(X, y + j, j === L ? FS[1] : (X & 1) ? FS[2] : FS[1]); }
    for (let j = 0; j < 2; j++) if (img.a(X, yb - j) && H(X >> 1, seed, 74) < 0.7 - j * 0.3) img.px(X, yb - j, j ? FS[1] : LF[3]); } }
// a weed beard: strands hanging from a line at y (x0..x1), 1..2 px wide, lengths 2..len, in leaf and grass
export function weed(img, x0, x1, y, len, seed = 1, only = true) { for (let X = x0; X <= x1; X += 2) { const p = H(X, seed, 80); if (p < 0.3) continue; const L = 2 + Math.floor(H(X, seed, 81) * (len - 1));
  for (let j = 0; j < L; j++) { const XX = X + (j > 2 && H(X, seed, 82) > 0.6 ? 1 : 0); if (only && !img.a(XX, y + j) && j < 1) break; img.px(XX, y + j, j === L - 1 ? LF[2] : p > 0.75 ? GR[2] : LF[3]); if (p > 0.6 && j < L - 2) img.px(XX + 1, y + j, GR[j === 0 ? 3 : 2]); } } }
// salt bloom: pale crusts in 2..3 px clusters over painted pixels in a rect, probability k, thicker toward the top (o.down: toward the foot)
export function salt(img, x, y, w, h, k = 0.25, seed = 1, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y)) continue; const v = o.down ? j / h : 1 - j / h, p = H(X >> 1, (Y + (X & 1)) >> 1, seed + 90);
  if (p < k * (0.3 + v * 0.8)) img.px(X, Y, p < k * 0.15 ? BN[2] : BN[1]); } }
// a tar drip: a black run down from (x, y) with a fat bead at its foot and a cold glint on the bead
export function tarDrip(img, x, y, len) { for (let j = 0; j < len; j++) img.px(x, y + j, BK[0]); img.px(x, y + len, BK[0]); img.px(x + 1, y + len, BK[1]); img.px(x, y + len + 1, BK[0]); img.px(x + 1, y + len - 1, CD[3]); }
// a smear of silt: earth clumps over painted pixels in a rect, thicker toward the foot
export function silt(img, x, y, w, h, k = 0.5, seed = 1) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y)) continue; const v = j / h, p = H(X >> 1, Y >> 1, seed + 95); if (p < k * (0.2 + v)) img.px(X, Y, p < k * 0.3 ? DT[3] : p < k * 0.7 ? DT[2] : EA[2]); } }
// a low mound of black silt at the foot of something (a level top with a soft swell), x..x+w, foot row yb, h tall
export function siltBed(img, x, yb, w, h, seed = 1) { for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, t = Math.max(1, Math.round(h * Math.pow(Math.sin(u * Math.PI), 0.45) + (H(i >> 2, seed, 97) - 0.5) * 1.2));
  for (let j = 0; j < t; j++) { let tn = 2; if (j === t - 1) tn = u > 0.5 ? 5 : 4; else if (j === t - 2) tn = 3; if (j < t - 2 && H((x + i) >> 1, (yb - j) >> 1, seed + 98) > 0.82) tn = 1; img.px(x + i, yb - j, idx(EA, tn)); }
  if (t > 1 && H(i, seed, 99) > 0.86 && u > 0.2 && u < 0.8) { img.px(x + i, yb - t + 1, BN[2]); img.px(x + i + 1, yb - t + 1, BN[1]); } } }
// ---------------------------------------------------------------- casks
// a bulged stave cask stood on end, centre cx, top y, w wide at the bilge, h tall. o.hoops [y offsets], o.hoopR / o.hoopB the hoop ramp and tone
export function cask(img, cx, y, w, h, R, b, o = {}) { const sw = o.stave ?? 5, hoops = o.hoops ?? [2, Math.round(h * 0.28), Math.round(h * 0.7), h - 4], hr = o.hoopR || IR, hb = o.hoopB ?? 2, hh = o.hoopH ?? 2;
  const hwAt = (j) => (w / 2) * (0.86 + 0.14 * Math.sin(((j + 0.5) / h) * Math.PI));
  for (let j = 0; j < h; j++) { const hw = hwAt(j), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let t = b + cylTone(u); const st = Math.floor((x - cx + 50) / sw); if ((x - cx + 50) % sw === 0 && x > x0 + 1 && x < x1 - 2) t -= 1;
      if (j === 0) t += 1; if (j === h - 1) t -= 1; if (H(st, (j + st * 3) >> 2, (o.seed ?? 0) + 5) > 0.9) t -= 1; img.px(x, y + j, idx(R, t)); } }
  for (const hy of hoops) for (let j = 0; j < hh; j++) { const hw = hwAt(hy + j) + 0.4, x0 = Math.round(cx - hw), x1 = Math.round(cx + hw); for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); img.px(x, y + hy + j, idx(hr, hb + (j === 0 ? 1 : 0) - (j === hh - 1 && hh > 2 ? 1 : 0) + Math.round(cylTone(u) * 0.7))); } }
  return hwAt; }
// ---------------------------------------------------------------- netting
// a knotted mesh over a region: diamond lattice of period p (twine lines a pixel wide, knots a lit cluster where lines cross);
// ok(x, y) limits it to the region; back = the twine seen through (darker) on alternate cells. R/b the twine ramp
export function mesh(img, ok, x0, y0, x1, y1, R, b, o = {}) { const p = o.p ?? 4, sag = o.sag ?? 0;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (!ok(x, y)) continue; const yy = y - Math.round(sag * Math.sin(((x - x0) / Math.max(1, x1 - x0)) * Math.PI)), a = ((x + yy) % p + p) % p, c = ((x - yy) % p + p) % p;
    if (a === 0 && c === 0) img.px(x, y, idx(R, b + 1));
    else if (a === 0 || c === 0) img.px(x, y, idx(R, b + (a === 0 ? 0 : -1) + (o.lit && x > o.lit ? 1 : 0)));
    else if (o.fill) img.px(x, y, o.fill(x, y)); } }
