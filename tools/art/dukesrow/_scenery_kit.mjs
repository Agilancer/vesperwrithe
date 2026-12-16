// Dukes' Row FLOOR-scenery kit (the sf_ pieces in _scenery_a.._d.mjs). The look: honey STUCCO and dressed stone (lampstone, creamH),
// dull GILT over red bole (gold 0..3, one 4 glint at most, rubbed through to the bole where hands and feet touch, never on the walking
// row), gilded WROUGHT IRON (iron), plum VELVET and lacquer (carpetPool, glassV 0..2), the livery's GREY WITH GOLD (stone 3..6),
// clipped YEW and BOX (leaf, grass 1..5), pear and lime wood (bark, wood), garden terracotta (firestone, fleshC), lead (stone with a
// pale oxide bloom), pebbles (stone, bone). A little neglected: moss in the gilt, an unclipped sprig, damp at the foot.
// One light, the moon, upper right: tops +2, east faces +1, west faces and feet -1; turned and clipped bodies are lit by their true
// normals (lathe) in hard bands. Outline ink: ENV.hall[0]; on lit sides the selective outline takes the bordering ramp's darkest tone.
// Master ramps only (ENV, ZOMBIE, HERO). No single-pixel noise: every chip, stain and clump is a cluster placed where it would be.
import { Img, Shape, render, outline, idx, cylTone, hash, E, Z, HP, up, dn, over, stamp } from '../deco/_brush.mjs';
import { LIGHT } from '../rig.mjs';
export { Img, Shape, render, outline, idx, cylTone, hash, E, Z, HP, up, dn, over, stamp, LIGHT };
export const LS = E.lampstone, CR = E.creamH, LM = E.limeH, GD = E.gold, BZ = E.bronze, IR = E.iron, CP = E.carpetPool, GV = E.glassV, ST = E.stone,
  LF = E.leaf, GR = E.grass, BK = E.bark, WD = E.wood, FS = E.firestone, EA = E.earth, WT = E.water, MS = E.mist, HL = E.hall, GG = E.glassG,
  VG = E.verdigris, DP = E.deep, FL = E.flame, CD = E.cloud, SK = E.sky;
export const FC = Z.fleshC, BN = Z.bone, DT = Z.dirt, RU = Z.rust, RB = Z.ragB, GB = Z.gambeson, SR = Z.shroud;
export const OL = HL[0];
// clipped yew (blue-black green) and box (a warmer, lighter green); gilt with its bole under it; lead; the livery grey
export const YEW = [LF[0], LF[1], LF[2], LF[3], GR[3], GR[4]];
export const BOX = [LF[1], LF[2], GR[2], GR[3], GR[4], GR[5]];
export const GILT = [GD[0], GD[1], GD[2], GD[3]];                        // dull gilt: 0 the crevice .. 3 the lit gilt (GD[4] only as one glint)
export const BOLE = [FS[2], FS[3]];                                         // the red bole where the gilt is rubbed through (shade, light)
export const LEAD = [ST[1], ST[2], ST[3], ST[4], ST[5], LM[2]];          // lead: blue-grey, a pale oxide on its lit edge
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
// the brightness yardstick (run brief): a body keeps a luma mean <= 80 and p90 <= 130, the top tones only on lit top edges.
// tame() steps down one tone every pixel over 130 luma that has paint above it (so only the top edges keep the brightest tones)
export const luma = (c) => 0.299 * (c & 255) + 0.587 * ((c >>> 8) & 255) + 0.114 * ((c >>> 16) & 255);
export function tame(img, lim = 130) { const src = new Uint32Array(img.d); for (let y = 1; y < img.h; y++) for (let x = 0; x < img.w; x++) { const c = src[y * img.w + x]; if ((c >>> 24) < 128 || luma(c) <= lim) continue; if ((src[(y - 1) * img.w + x] >>> 24) < 128) continue; img.px(x, y, dn(c, 1)); } return img; }
// mk paints a piece; where its paint reaches the top row or a side column, the canvas grows by a pixel there so the outline has room
// and no gilt shines on the walking row: the two foot rows keep gilt at its crevice tones (feet are in shadow)
const FOOTGILT = new Set([GD[2], GD[3], GD[4], GD[5]]);
export function mk(w, h, fn, o = {}) { let img = new Img(w, h); const r = fn(img); if (o.tame !== false) tame(img);
  for (let y = h - 2; y < h; y++) for (let x = 0; x < w; x++) if (FOOTGILT.has(img.get(x, y))) img.px(x, y, GD[1]);
  const A = (x, y) => (img.get(x, y) >>> 24) > 128; let T = 0, Lf = 0, Rt = 0; for (let x = 0; x < w; x++) if (A(x, 0)) T = 1; for (let y = 0; y < h; y++) { if (A(0, y)) Lf = 1; if (A(w - 1, y)) Rt = 1; }
  if (T || Lf || Rt) { const g = new Img(w + Lf + Rt, h + T); g.blit(img, Lf, T); img = g; if (Array.isArray(r)) for (const f of r) { if ('x' in f) f.x += Lf; if ('y' in f) f.y += T; } }
  outline(img, OL, o); if (o.after) o.after(img); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const item = (k, title, paint) => ({ k, title, at: 'floor', paint });

// ---------------------------------------------------------------- light
export const lit = (nx, ny, nz) => { const l = Math.hypot(nx, ny, nz) || 1; return (nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]) / l; };
export const band = (l) => (l > 0.86 ? 2 : l > 0.58 ? 1 : l > 0.2 ? 0 : l > -0.2 ? -1 : -2);
// a turned (lathe) body about the vertical line cx, rows y0..y1, radius rOf(y) at the row's centre. Each pixel is lit by the true normal
// of the surface of revolution, n ~ (u, -dr/dy, sqrt(1 - u^2)), and coloured by col(x, y, l, u, v) (v = 0 at y0 .. 1 at y1; null skips)
export function lathe(img, cx, y0, y1, rOf, col) {
  const r = (y) => (y < y0 || y > y1 ? 0 : Math.max(0, rOf(y + 0.5)));
  for (let y = y0; y <= y1; y++) { const R = r(y); if (R < 0.5) continue; const dr = (r(y + 1) - r(y - 1)) / 2;
    for (let x = Math.round(cx - R); x < Math.round(cx + R); x++) { const u = cl((x + 0.5 - cx) / R, -0.999, 0.999), l = lit(u, -dr, Math.sqrt(1 - u * u)), c = col(x, y, l, u, (y - y0) / Math.max(1, y1 - y0)); if (c) img.px(x, y, c); } } }
// a lathe colour from a ramp: base b, banded by the light, plus an optional tone(x, y, l, u, v)
export const solid = (R, b, tone) => (x, y, l, u, v) => idx(R, b + band(l) + (tone ? tone(x, y, l, u, v) || 0 : 0));

// ---------------------------------------------------------------- clipped yew and box
// the felt of a clipped surface: the band from the light, broken into small leaf clumps (a jittered cell grid, cells cs px): each clump
// is tilted a little toward its own centre, so its upper-right pixels catch the moon and its lower-left sit in a crevice; clumps meet in a
// dark seam where the light is low. Clusters of 3..6 px, never a lone pixel, never rows. o.k scales the relief, o.cs the clump size
const vor = (x, y, cs, seed) => { const gx = Math.floor(x / cs), gy = Math.floor(y / cs); let d1 = 9, d2 = 9, bx = 0, by = 0, bh = 0;
  for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const cx = gx + a, cy = gy + c, ox = (cx + 0.15 + 0.7 * H(cx, cy, seed)) * cs, oy = (cy + 0.15 + 0.7 * H(cx, cy, seed + 1)) * cs, d = Math.hypot(x - ox, y - oy) / cs;
    if (d < d1) { d2 = d1; d1 = d; bx = ox; by = oy; bh = H(cx, cy, seed + 2); } else if (d < d2) d2 = d; } return { d1, d2, bx, by, bh }; };
export function leafTone(x, y, l, seed = 1, o = {}) { const cs = o.cs ?? 3.1, k = (o.k ?? 1) * 0.72, v = vor(x + 0.5, y + 0.5, cs, seed), dx = (x + 0.5 - v.bx) / cs, dy = (y + 0.5 - v.by) / cs;
  let L = l - 0.06 + (dx * 0.48 - dy * 0.62) * 0.55 * k + (v.bh - 0.5) * 0.18 * k; let t = band(L);
  if (v.d2 - v.d1 < 0.16 && l < 0.75 && v.bh > 0.35) t -= 1;
  if (o.shear && (y % o.shear) === 0 && l > -0.1 && H(x >> 2, y, seed + 3) > 0.45) t -= 1;
  return t; }
export const foliage = (R, b, seed = 1, o = {}) => (x, y, l) => idx(R, b + leafTone(x, y, l, seed, o));
// raise the up-and-right edge of a clipped mass a step (the moon's rim), only on pixels of ramp R; x0..x1, y0..y1 the box to look in
export function rimLit(img, x0, y0, x1, y1, R, d = 1, o = {}) { const S = new Set(R), src = new Uint32Array(img.d), A = (x, y) => (x >= 0 && y >= 0 && x < img.w && y < img.h ? src[y * img.w + x] >>> 24 : 0);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const c = src[y * img.w + x]; if (!(c >>> 24) || !S.has(c)) continue;
    const open = !A(x, y - 1) || !A(x + 1, y) || (o.diag !== false && !A(x + 1, y - 1)); if (!open) continue; if (o.right !== undefined && x < o.right) continue;
    const i = R.indexOf(c); img.px(x, y, R[Math.min(R.length - 1, i + d)]); } }
// the clipped rim: the shears leave a crisp edge that catches the moon. Every pixel of R facing up or up-right (open above, or open
// both right and up-right) east of o.right takes R's top tone, and the pixel inside it (west and below) steps to R's second tone
// or up one, so a topiary keeps a 2 px lit rim on its upper right and stands off a hedge wall behind it
export function clipRim(img, x0, y0, x1, y1, R, d = 1, o = {}) { const S = new Set(R), src = new Uint32Array(img.d), A = (x, y) => (x >= 0 && y >= 0 && x < img.w && y < img.h ? src[y * img.w + x] >>> 24 : 0);
  const top = R.length - 1, inner = [];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const c = src[y * img.w + x]; if (!(c >>> 24) || !S.has(c)) continue; if (o.right !== undefined && x < o.right) continue;
    if (!(!A(x, y - 1) || (!A(x + 1, y) && !A(x + 1, y - 1)))) continue; img.px(x, y, o.rim ? o.rim[0] : R[top]); inner.push([x - 1, y], [x, y + 1]); }
  const lit = new Set(o.rim || [R[top]]);
  for (const [x, y] of inner) { if (x < 0 || y >= img.h) continue; const c = img.get(x, y), i = R.indexOf(c); if (i < 0 || lit.has(c)) continue; img.px(x, y, o.rim ? o.rim[1] : R[Math.min(top - 1, Math.max(i + 1, top - 2))]); } }
// a season's overgrowth on a clipped ball: leafy lumps standing out of the silhouette between angles a0..a1 (radians, 0 = east, y down)
// and a few long shoots, all in the shade tones of R; (cx, cy, r) the ball
export function shag(img, cx, cy, r, a0, a1, R, b, seed = 1, n = 9) { for (let k = 0; k < n; k++) { const a = lerp(a0, a1, (k + 0.5 + (H(k, seed, 1) - 0.5) * 0.6) / n), out = 1.2 + H(k, seed, 2) * 2.2, br = 1.4 + H(k, seed, 3) * 1.4, bx = cx + Math.cos(a) * (r + out - br * 0.6), by = cy + Math.sin(a) * (r + out - br * 0.6);
    for (let y = Math.floor(by - br); y <= Math.ceil(by + br); y++) for (let x = Math.floor(bx - br); x <= Math.ceil(bx + br); x++) { const dx = x + 0.5 - bx, dy = y + 0.5 - by; if (dx * dx + dy * dy > br * br) continue; const l = (dx * 0.48 - dy * 0.62) / br * 0.6 + 0.05; img.px(x, y, idx(R, b + band(l) - 1)); } } }
// an unclipped shoot: a 1 px stem from (x, y) along (dx, dy) for len px, a 2 px leaf tuft at its tip and one pair midway
export function sprig(img, x, y, dx, dy, len, R = BOX, b = 3) { let X = x, Y = y; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
  for (let s = 0; s < len; s++) { X = x + dx * s; Y = y + dy * s; img.px(Math.round(X), Math.round(Y), idx(R, b - 1 + (s === len - 1 ? 1 : 0))); if (s === (len >> 1) && len > 3) img.px(Math.round(X) + (dx > 0 ? -1 : 1), Math.round(Y), idx(R, b)); }
  img.px(Math.round(X) + 1, Math.round(Y), idx(R, b + 1)); img.px(Math.round(X), Math.round(Y) - 1, idx(R, b)); }

// ---------------------------------------------------------------- stone and stucco
// a block of dressed honey stone (or any ramp): lit top, east face +1, west and foot -1; chips at the arrises in 2..3 px notches,
// a damp band at the foot (o.damp rows), o.seed
export function block(img, x, y, w, h, R = LS, b = 3, o = {}) { const seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1) t += o.rt ?? 1; if (j === h - 1 && h > 2) t -= 1; else if (i === 0 && w > 2) t -= 1;
    if (o.damp && j >= h - o.damp - (H((x + i) >> 1, seed, 7) > 0.6 ? 1 : 0) && j > 0) t -= 1;
    if (o.bevel && j === 1 && i > 0) t += 1;                                                     // a second lit row under the arris
    if (o.weather && j > 1 && j < h - 1 && i > 0 && i < w - 1) { const v = vor(x + i + 0.5, y + j + 0.5, o.weather, seed + 40); t += v.bh > 0.74 ? 1 : v.bh < 0.2 && j > h / 2 ? -1 : 0; }
    img.px(x + i, y + j, idx(R, t)); }
  if (o.chips !== false) for (let k = 0; k < Math.max(1, Math.floor(w / 9)); k++) { const cx = x + 2 + Math.floor(H(k, seed, 11) * (w - 5)); if (H(k, seed, 12) > 0.45) { img.px(cx, y, idx(R, b)); img.px(cx + 1, y, idx(R, b)); img.px(cx + 1, y + 1, idx(R, b - 1)); } }
  return img; }
// a horizontal moulding: rows[j] is the tone offset of row j from b (a profile: fillet, cyma, bead...); its east end +1, west end -1
export function moulding(img, x, y, w, rows, R, b, o = {}) { rows.forEach((d, j) => { for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, b + d + (i === w - 1 && o.ends !== false ? 1 : i === 0 && o.ends !== false ? -1 : 0))); }); }
// moss in the joints and on the tops: 2..4 px clumps over painted pixels in a rect, thicker toward the top (or the foot with o.foot)
export function moss(img, x, y, w, h, k = 0.3, seed = 1, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i += 2) { const X = x + i, Y = y + j, v = o.foot ? j / Math.max(1, h - 1) : 1 - j / Math.max(1, h - 1), p = H(X >> 1, Y >> 1, seed + 30);
  if (p < k * (0.25 + 0.75 * v)) for (let a = 0; a < 2; a++) if (img.a(X + a, Y)) img.px(X + a, Y, p < k * 0.3 ? GR[3] : a ? GR[2] : LF[3]); } }
// a stain run down a face (water under a lip, rust under iron), w px wide, fading in steps; only over what is painted
export function streak(img, x, y, len, w = 2, d = 1, seed = 1) { for (let j = 0; j < len; j++) for (let i = 0; i < w; i++) { const X = x + i + (j > len * 0.6 && H(x, seed, 3) > 0.5 ? 1 : 0), Y = y + j; if (img.a(X, Y) && (j < len - 2 || i === 0)) img.px(X, Y, dn(img.get(X, Y), j < len * 0.7 ? d : 1)); } }
// a crack: a jagged 1 px dark line with a lit lip on its east side, from (x, y) downward for len rows
export function crack(img, x, y, len, seed = 1) { let X = x; for (let j = 0; j < len; j++) { if (H(j >> 1, seed, 5) > 0.6) X += H(j, seed, 6) > 0.5 ? 1 : -1; if (!img.a(X, y + j)) continue; const c = img.get(X, y + j); img.px(X, y + j, dn(c, 2)); if (img.a(X + 1, y + j)) img.px(X + 1, y + j, up(img.get(X + 1, y + j), 1)); } }
// pebbles in a row along the foot: 2..4 px stones in bone and stone, lit on top
export function pebbles(img, x, yb, w, seed = 1) { let i = 0; while (i < w - 1) { const pw = 2 + Math.floor(H(i, seed, 41) * 3), ph = pw > 3 ? 2 : 1 + Math.floor(H(i, seed, 42) * 2), R = H(i, seed, 43) > 0.5 ? BN : ST, b = R === BN ? 1 : 3;
  for (let a = 0; a < pw && i + a < w; a++) for (let j = 0; j < ph; j++) img.px(x + i + a, yb - j, idx(R, b + (j === ph - 1 ? 1 : 0) + (a === pw - 1 ? 0 : 0) - (a === 0 ? 1 : 0))); i += pw + (H(i, seed, 44) > 0.7 ? 1 : 0); } }
// a low bed of dark garden earth: a soft mound w wide, h tall at its crown, its top a step lighter, a few crumbs (2 px) on it
export function bed(img, x, yb, w, h, seed = 1) { for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, t = Math.max(1, Math.round(h * Math.pow(Math.sin(u * Math.PI), 0.5)));
  for (let j = 0; j < t; j++) { let tn = 2; if (j === t - 1) tn = u > 0.55 ? 4 : 3; if (j < t - 1 && H((x + i) >> 1, (yb - j) >> 1, seed) > 0.8) tn = 1; img.px(x + i, yb - j, idx(DT, tn)); } } }

// ---------------------------------------------------------------- gilt
// a gilt fillet (1..2 rows): top row lit, under it a step down; o.wear: rubbed to the red bole in 2..3 px places
export function giltLine(img, x, y, w, h = 1, o = {}) { const seed = o.seed ?? 1; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = (o.b ?? 3) - (j > 0 ? 1 : 0) - (i === 0 ? 1 : 0);
  img.px(x + i, y + j, o.wear && H((x + i) >> 1, seed, 21) < o.wear ? BOLE[j === 0 ? 1 : 0] : idx(GILT, t)); } }
// a gilt bead-and-reel run: beads 2 px, reels 1 px, lit on top
export function bead(img, x, y, w, o = {}) { for (let i = 0; i < w; i++) { const p = (i + (o.ph ?? 0)) % 3; img.px(x + i, y, GILT[p === 2 ? 1 : p === 1 ? 3 : 2]); if (o.h === 2) img.px(x + i, y + 1, GILT[p === 2 ? 0 : 1]); } }
// a vertical gilt rod or reeded strip lit on its east side
export function giltV(img, x, y, h, w = 2, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(GILT, (o.b ?? 2) + (i === w - 1 ? 1 : i === 0 && w > 2 ? -1 : 0) + (j === 0 ? 1 : 0))); }
// a gilt knob or ball (2r across) lit by the moon, its foot a step down
export function giltBall(img, cx, cy, r, o = {}) { for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const u = (x + 0.5 - cx) / r, v = (y + 0.5 - cy) / r; if (u * u + v * v > 1) continue; const l = lit(u, v, Math.sqrt(Math.max(0, 1 - u * u - v * v))); img.px(x, y, idx(GILT, cl((o.b ?? 2) + (l > 0.8 ? 1 : l < 0 ? -1 : 0), 0, o.max ?? 3))); } }

// ---------------------------------------------------------------- bars, curves and scrolls (rasterised at their angle, never a rotated bitmap)
// a round bar from (x0, y0) to (x1, y1), w0 wide at the start, w1 at the end, banded across its width toward the light
export function limb(img, x0, y0, x1, y1, w0, w1, R, b, o = {}) {
  const dx = x1 - x0, dy = y1 - y0, L2 = dx * dx + dy * dy || 1, L = Math.sqrt(L2); let nx = -dy / L, ny = dx / L; if (nx * 0.6 - ny * 0.8 < 0) { nx = -nx; ny = -ny; }
  const m = Math.max(w0, w1) / 2 + 1, X0 = Math.floor(Math.min(x0, x1) - m), X1 = Math.ceil(Math.max(x0, x1) + m), Y0 = Math.floor(Math.min(y0, y1) - m), Y1 = Math.ceil(Math.max(y0, y1) + m);
  for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const px = x + 0.5 - x0, py = y + 0.5 - y0; let t = (px * dx + py * dy) / L2; if (o.flatEnds) { if (t < 0 || t > 1) continue; } else t = cl(t, 0, 1);
    const qx = px - dx * t, qy = py - dy * t, d = qx * nx + qy * ny, perp = Math.hypot(qx, qy), hw = lerp(w0, w1, t) / 2; if (perp > hw) continue;
    const u = cl((d / Math.max(0.5, hw) + 1) / 2, 0, 0.999); let tn = b + (o.flatTone ? 0 : cylTone(u)); if (o.tone) tn += o.tone(x, y, t, u) || 0; img.px(x, y, o.col ? o.col(tn) : idx(R, tn)); }
  return img; }
export function arcBar(img, cx, cy, r, a0, a1, w0, w1, R, b, o = {}) { const n = Math.max(4, Math.ceil(Math.abs(a1 - a0) * r / 2.5));
  for (let k = 0; k < n; k++) { const t0 = k / n, t1 = (k + 1) / n, A0 = lerp(a0, a1, t0), A1 = lerp(a0, a1, t1); limb(img, cx + Math.cos(A0) * r, cy + Math.sin(A0) * r, cx + Math.cos(A1) * r, cy + Math.sin(A1) * r, lerp(w0, w1, t0), lerp(w0, w1, t1), R, b, o); } }
export function spline(pts, n = 12) { const out = []; for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)], m = Math.max(n, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) * 3));
  for (let s = 0; s < m; s++) { const t = s / m, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3); out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } }
  out.push(pts[pts.length - 1]); return out; }
// a stroke along a spline (or a dense polyline with o.curve === false) w px thick; col(c, s, t) colours it (c = 0 the side away from the
// light .. w - 1 the lit side, s the length so far, t 0..1 along); a pixel already set by a nearer centre line is kept
export function stroke(img, pts, w, col, o = {}) { const P = o.curve === false ? pts : spline(pts, o.n ?? 12); let s = 0; const done = new Map();
  for (let k = 0; k < P.length; k++) { const [x, y] = P[k], [x2, y2] = P[Math.min(P.length - 1, k + 1)], [x0, y0] = P[Math.max(0, k - 1)]; let tx = x2 - x0, ty = y2 - y0; const L = Math.hypot(tx, ty) || 1; tx /= L; ty /= L; if (k) s += Math.hypot(x - P[k - 1][0], y - P[k - 1][1]);
    let nx = -ty, ny = tx; if (nx * 0.6 - ny * 0.8 < 0) { nx = -nx; ny = -ny; }
    for (let c = 0; c < w; c++) { const off = c - (w - 1) / 2, X = Math.round(x + nx * off - 0.5 + 0.5), Y = Math.round(y + ny * off), key = X + ',' + Y, d = Math.abs(off); if (done.has(key) && done.get(key) < d) continue; done.set(key, d); const v = col(c, s, k / Math.max(1, P.length - 1), nx, ny); if (v) img.px(X, Y, v); } } return img; }
// points of a scroll (a volute): from radius r0 at angle a0, winding `turns` (dir 1 clockwise on screen, -1 anticlockwise) in to r1 about (cx, cy)
export function scrollPts(cx, cy, r0, r1, a0, turns, dir = 1, n = 48) { const pts = []; for (let i = 0; i <= n; i++) { const t = i / n, a = a0 + dir * t * turns * Math.PI * 2, r = r0 * Math.pow(r1 / r0, t); pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return pts; }
// a wrought-iron (or gilt) wire of width w along points: lit on the side toward the moon
export const wire = (img, pts, R, b, w = 1, o = {}) => stroke(img, pts, w, (c, s, t, nx, ny) => idx(R, b + (w > 1 ? (c === w - 1 ? 1 : c === 0 ? -1 : 0) : (ny < -0.5 ? 1 : nx > 0.7 ? 0 : 0)) + (o.tone ? o.tone(s, t) : 0)), o);
// a flat strap or bar: lit on the top (horizontal) or the east edge (vertical)
export function bar(img, x, y, w, h, R = IR, b = 2) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h <= w ? (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0) : (i === w - 1 ? 1 : i === 0 && w > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } }

// ---------------------------------------------------------------- furniture
// a cabriole leg from its knee at (x, y) down h rows to the floor; dir +1 its knee swells to the east, -1 to the west. Carved and gilt by
// default (GILT), or any ramp; the knee is the widest, the ankle the narrowest, a scroll toe at the foot
export function cabriole(img, x, y, h, dir = 1, R = GILT, b = 2, o = {}) { const w0 = o.w ?? 4, pts = [];
  for (let j = 0; j <= h; j++) { const t = j / h, off = dir * (t < 0.25 ? Math.sin((t / 0.25) * Math.PI / 2) * 1.6 : t < 0.82 ? 1.6 - ((t - 0.25) / 0.57) * 2.8 : -1.2 + ((t - 0.82) / 0.18) * 2.4), wd = t < 0.2 ? w0 : t < 0.8 ? lerp(w0, w0 * 0.5, (t - 0.2) / 0.6) : lerp(w0 * 0.5, w0 * 0.85, (t - 0.8) / 0.2);
    const x0 = Math.round(x + off - wd / 2), x1 = Math.round(x + off + wd / 2); for (let X = x0; X < x1; X++) { const u = (X + 0.5 - (x + off - wd / 2)) / Math.max(1, wd); img.px(X, y + j, idx(R, b + cylTone(u) + (j === 0 ? 1 : 0) - (j === h ? 1 : 0))); } }
  return img; }
// plum velvet over a stuffed seat or panel: puffed (lit top rows, dark foot), its pile lit on the east, buttons in a diamond lattice
// (a 2 px dimple and the crease from each), rubbed bald in places at the front edge (o.wear)
export function velvet(img, x, y, w, h, o = {}) { const R = o.R || CP, b = o.b ?? 2, sp = o.sp ?? 6, seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const v = (j + 0.5) / h; let t = b + (v < 0.14 ? 2 : v < 0.38 ? 1 : v < 0.8 ? 0 : -1); if (i === w - 1) t += 1; else if (i === 0) t -= 1;
    if (o.wear && j >= h - 3 && j < h - 1 && H((x + i) >> 1, seed, 51) < o.wear) t += 1; img.px(x + i, y + j, idx(R, t)); }
  if (o.buttons !== false && h >= 7 && w >= 8) for (let r = 0, by = y + 3; by < y + h - 2; r++, by += Math.round(sp * 0.7)) for (let bx = x + 3 + ((r & 1) ? sp >> 1 : 0); bx < x + w - 2; bx += sp) {
    img.px(bx, by, idx(R, b - 2)); img.px(bx + 1, by, idx(R, b - 1)); img.px(bx + 1, by - 1, idx(R, b + 2)); if (by + 1 < y + h - 1) img.px(bx - 1, by + 1, idx(R, b - 1)); } }
// a bullion fringe under a cloth edge: threads 3..4 long, two gilt tones, a header row
export function fringe(img, x, y, w, len = 3, o = {}) { const R = o.R || GILT; for (let i = 0; i < w; i++) { img.px(x + i, y, idx(R, (o.b ?? 3) - (i === 0 ? 1 : 0))); const L = len - (H(x + i, 3, 9) > 0.8 ? 1 : 0); for (let j = 1; j <= L; j++) img.px(x + i, y + j, idx(R, (o.b ?? 3) - 1 - ((i & 1) ? 1 : 0) - (j === L ? 1 : 0))); } }
