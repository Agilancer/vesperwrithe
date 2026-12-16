// Mages' Rise FLOOR-scenery kit (the sf_ pieces in _scenery_a.._d.mjs). WARDS, not a laboratory: dressed ward-stone lit blue by
// the moon (ENV.pool, ENV.stone), the violet-black course of the ablaq (deep / hair / hose), glyphs cut into it whose cut holds a
// faint violet (ENV.glassV 2..3, a lift of a step or two, never a halo), brass ward-nails driven in constellations (bronze, small),
// violet and blue crystal breaking out of rock (glassV / ice, muted, rooted, never a lone bright gem), slate (iron), the Rise's
// royal blue on cloth (glass 1..3), and the Chain Duke's ochre padlocked chain (ragB, gold 0..1 dulled) on what he has sealed.
// One light, the MOON, upper right: tops +2, east faces +1, west faces and feet -1. Outline ink: ENV.deep[0], the selective
// outline takes the bordering ramp's darkest tone on lit sides. Master ramps only (ENV, ZOMBIE, HERO); no single-pixel noise:
// every chip, stain and nail is a cluster placed where it would be.
import { Img, Shape, render, outline, idx, cylTone, hash, E, Z, HP, up, dn, stamp, bay } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, cylTone, hash, E, Z, HP, up, dn, stamp, bay };
export const PL = E.pool, ST = E.stone, DP = E.deep, IR = E.iron, AU = E.gold, BZ = E.bronze, GV = E.glassV, GL = E.glass, IC = E.ice,
  WD = E.wood, BK = E.bark, EA = E.earth, MS = E.mist, CD = E.cloud, SK = E.sky, LF = E.leaf, GR = E.grass, HL = E.hall, WT = E.water, MN = E.moon;
export const RB = Z.ragB, SH = Z.shroud, FB = Z.fleshB, BN = Z.bone, DT = Z.dirt, HS = Z.hose, HR = Z.hair, GB = Z.gambeson, RG = Z.rag;
export const OL = DP[0];
// assembled ramps (every value a master-ramp colour)
export const VB = [DP[0], HR[0], HR[1], HR[2], HS[2], HS[3]];                 // violet-black stone: the ablaq's dark course
export const OC = [RB[0], AU[0], AU[1], RB[3], AU[2]];                         // the Duke's ochre: painted iron, dulled
export const DOC = [RB[0], AU[0], RB[1], RB[2], RB[3]];                        // the same paint gone dull with dirt (ragB, gold 0)
export const ROY = [DP[1], GL[0], GL[1], GL[2], GL[3], GL[4]];                 // royal blue cloth (top only on crests)
export const CRV = [DP[1], GV[0], GV[1], GV[2], GV[3], GV[4], GV[5]];          // violet crystal
export const CRB = [DP[1], IC[0], IC[1], IC[2], IC[3], IC[4], IC[5]];          // blue crystal
export const OAK = [BK[0], BK[1], WD[1], WD[2], WD[3], WD[4]];                 // dark college oak
export const SLT = [DP[0], IR[0], IR[1], IR[2], IR[3], IR[4]];                 // slate
export const BRS = BZ;                                                          // brass fittings and ward-nails
export const RK = [DP[0], DP[1], ST[1], ST[2], ST[3], ST[4]];                  // the Rise's dark rock
export const VG = E.verdigris;                                                  // green bronze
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

// ---------------------------------------------------------------- stone
// a dressed block seen square: top row +2 (the moon on the arris), a bevel row +1, east column +1, west column and foot -1.
// o.rain: dark rain-streaks 2 px wide hanging from the top (where water runs off); o.chip: chipped arrises (clusters, not dots)
export function block(img, x, y, w, h, R, b, o = {}) { const seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b;
    if (j === 0) t += o.hi ?? 2; else if (j === 1 && o.bevel !== false && h > 4) t += 1; else if (i === w - 1) t += 1; else if (i === 0) t -= 1;
    if (j === h - 1 && h > 2) t -= 1;
    if (o.rain && j > 1 && i > 0 && i < w - 1) { const c = (x + i) >> 1, L = Math.floor(H(c, seed, 11) * h * 0.7); if (H(c, seed, 12) < o.rain && j < 2 + L) t -= 1; }
    img.px(x + i, y + j, idx(R, t)); }
  if (o.chip) chips(img, x, y, w, h, R, b, o.chip, seed); return img; }
// chips knocked out of the top arrises and corners: a 2..3 px notch, its floor a step lit (it faces up), its wall a step dark
export function chips(img, x, y, w, h, R, b, n = 2, seed = 1) { for (let k = 0; k < n; k++) { const u = H(k, seed, 21), cw = 2 + Math.floor(H(k, seed, 22) * 2), X = x + 1 + Math.floor(u * (w - cw - 2));
  for (let i = 0; i < cw; i++) { img.px(X + i, y, 0); if (i > 0 && cw > 2) img.px(X + i, y + 1, idx(R, b + 1)); else img.px(X + i, y + 1, idx(R, b - 1)); } } }
// a Shape part rendered as dressed stone with chamfered arrises: the first row lit +2, the second +1, the east fifth +1, the west sixth -1,
// the foot -1; o.tone(x, y) adds. Works for any outline (a tapering menhir, a stump, a cap).
export function stoneSh(img, sh, p, R, b, o = {}) {
  for (let y = 0; y < sh.h; y++) { let x = 0; while (x < sh.w) { if (sh.get(x, y) !== p) { x++; continue; } let e = x; while (e < sh.w && sh.get(e, y) === p) e++;
    for (let i = x; i < e; i++) { const u = (i - x + 0.5) / (e - x); let d = 0; while (d < 3 && sh.get(i, y - d - 1) === p) d++;
      let t = b; if (d === 0) t += o.hi ?? 2; else if (d === 1 && o.bevel !== false) t += 1; else if (u > (o.east ?? 0.8)) t += 1; else if (u < (o.west ?? 0.16)) t -= 1;
      if (sh.get(i, y + 1) !== p) t -= 1; if (o.tone) t += o.tone(i, y, u, d) || 0; img.px(i, y, idx(R, t)); }
    x = e; } }
  return img; }
// rain-streaks over a painted face (only where painted, only on ramp R): columns 2 px wide from y0, lengths up to len, probability k
export function streaks(img, x0, x1, y0, len, k = 0.3, seed = 1, R = null) { for (let X = x0; X <= x1; X += 2) { if (H(X >> 1, seed, 31) > k) continue; const L = 3 + Math.floor(H(X >> 1, seed, 32) * len);
  for (let j = 0; j < L; j++) for (let i = 0; i < 2; i++) { const x = X + i, y = y0 + j; if (!img.a(x, y)) continue; const c = img.get(x, y); if (R && !R.includes(c)) continue; img.px(x, y, dn(c, 1)); } } }
// moss / grime gathered at the foot of a stone: clusters 2..3 wide in dark grass and earth, thicker toward the foot
export function footGrime(img, x0, x1, yb, h, seed = 1, k = 0.5) { for (let X = x0; X <= x1; X++) { const L = Math.floor(H(X >> 1, seed, 41) * h * k * 2); for (let j = 0; j < L; j++) { const y = yb - j; if (!img.a(X, y)) continue; img.px(X, y, j === L - 1 ? GR[2] : H(X >> 1, (y >> 1) + seed, 42) > 0.5 ? GR[1] : LF[2]); } } }

// ---------------------------------------------------------------- glyphs (ward-runes cut into stone; the cut holds a faint violet)
// 5 x 7 cells: '#' the cut, '@' the core of the cut where the ward is strongest
export const GLYPHS = [
  ['.###.', '#...#', '#.@.#', '#...#', '.###.', '..#..', '.###.'],   // the ward-eye
  ['#...#', '.#.#.', '..@..', '..#..', '..#..', '.#.#.', '#...#'],   // the bind (two forks)
  ['..#..', '.#@#.', '#.#.#', '..#..', '..#..', '.###.', '..#..'],   // the key-tree
  ['#####', '#...#', '..@..', '.#.#.', '#...#', '.....', '#####'],   // the gate
  ['..#..', '..#..', '#####', '..@..', '.#.#.', '#...#', '#...#'],   // the wardwright's mark
  ['.#.#.', '#.#.#', '.#@#.', '..#..', '.###.', '#...#', '.###.'],   // the knot
  ['#....', '##...', '#.#..', '#.@#.', '#..##', '#....', '#####'],   // the stair
  ['..#..', '.#.#.', '#.@.#', '.#.#.', '..#..', '..#..', '..#..'],   // the lozenge staff
];
// cut a glyph at (x, y): glow 0 a dead cut (two steps dark), 1 faint (glassV 2), 2 live (glassV 2 with a 3 core). The pixel above a cut
// stroke is its shadowed upper lip (a step dark); w / h fit a narrower glyph (columns and rows are sampled, never scaled as a bitmap)
// o.rot: the stone lies on its side, its head to the east (the glyph re-pixelled turned a quarter, its lip shadow worked out afresh)
export function glyph(img, x, y, g, glow = 1, o = {}) { const G = GLYPHS[g % GLYPHS.length], cols = o.cols ?? [0, 1, 2, 3, 4], rows = o.rows ?? [0, 1, 2, 3, 4, 5, 6];
  const cut = o.rot ? (i, j) => { const r = G[rows[rows.length - 1 - i]]; return r && r[cols[j]] && r[cols[j]] !== '.' ? r[cols[j]] : null; } : (i, j) => { const r = G[rows[j]]; return r && r[cols[i]] !== '.' ? r[cols[i]] : null; };
  const nw = o.rot ? rows.length : cols.length, nh = o.rot ? cols.length : rows.length;
  for (let j = 0; j < nh; j++) for (let i = 0; i < nw; i++) { const ch = cut(i, j), X = x + i, Y = y + j; if (!img.a(X, Y)) continue;
    if (ch) { const base = img.get(X, Y); img.px(X, Y, glow === 0 ? dn(base, 2) : ch === '@' && glow >= 2 ? GV[3] : GV[2]); }
    else if (j + 1 < nh && cut(i, j + 1) && !(o.lip === false)) img.px(X, Y, dn(img.get(X, Y), 1)); }
  return img; }
// an incised straight line (a sight-line, a constellation line, a rune twig), rasterised at its angle; c the cut colour
export function etch(img, x0, y0, x1, y1, c) { const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let s = 0; s <= n; s++) { const X = Math.round(lerp(x0, x1, s / n)), Y = Math.round(lerp(y0, y1, s / n)); if (img.a(X, Y)) img.px(X, Y, typeof c === 'function' ? c(img.get(X, Y)) : c); } }
// a brass ward-nail driven into stone: a 2 x 2 domed head, lit upper right, its shadow under it
export function nail(img, x, y, b = 3) { img.px(x, y, BZ[b + 1]); img.px(x + 1, y, BZ[b + 2]); img.px(x, y + 1, BZ[b - 1]); img.px(x + 1, y + 1, BZ[b]); }

// ---------------------------------------------------------------- crystal
// a hexagonal prism side-on from its root (x0, y0) along angle `ang` (radians, 0 east, -PI/2 straight up), L long, w wide, a pointed
// termination tipL long. Three faces across its width (west dark, front mid, east lit), a lit edge where front meets east, the
// termination a step lighter and its sunward facet lighter again; the root sunk a step (deep in the rock). R a crystal ramp, b base.
export function prism(img, x0, y0, ang, L, w, R, b, o = {}) { const tipL = o.tip ?? Math.max(2, Math.round(w * 0.9)), dx = Math.cos(ang), dy = Math.sin(ang), hw = w / 2;
  let nx = -dy, ny = dx; if (nx * 0.6 - ny * 0.8 < 0) { nx = -nx; ny = -ny; }                    // n points toward the light
  const m = Math.ceil(L + w) + 2;
  for (let y = Math.floor(y0 - m); y <= y0 + m; y++) for (let x = Math.floor(x0 - m); x <= x0 + m; x++) {
    const px = x + 0.5 - x0, py = y + 0.5 - y0, t = px * dx + py * dy, d = px * nx + py * ny; if (t < (o.back ?? -0.5) || t > L) continue;
    const lim = t > L - tipL ? hw * (L - t) / tipL : hw; if (Math.abs(d) > lim + 0.01) continue;
    const u = (d / Math.max(0.5, lim) + 1) / 2; let tn = b + (u < 0.3 ? -1 : u < 0.66 ? 0 : 1);
    if (u >= 0.62 && u < 0.76 && w >= 4) tn += 1;                                                   // the lit edge
    if (t > L - tipL) tn += u > 0.5 ? 2 : 1;                                                        // the termination
    if (t < L * 0.22 && !o.free) tn -= 1;                                                           // the root, deep in the rock
    if (o.veil && w >= 5 && t > L * 0.3 && t < L - tipL - 1 && H(Math.floor(t / 3), Math.floor(d + 9), o.seed ?? 1) > 0.86) tn -= 1;   // a veil inside
    img.px(x, y, idx(R, tn)); }
  return img; }
// a boss of rock: Voronoi lumps of size cs under a profile prof(u) -> 0..1, lit upper right, cracks dark. yb the foot row
export function rock(img, x, yb, w, h, R, b, o = {}) { const cs = o.cs ?? 6, seed = o.seed ?? 1, prof = o.prof || ((u) => Math.pow(Math.sin(u * Math.PI), 0.7));
  const cell = (px, py) => { const gx = Math.floor(px / cs), gy = Math.floor(py / cs); let d1 = 9, d2 = 9, bx = 0, by = 0, bh = 0;
    for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const cx = gx + a, cy = gy + c, ox = (cx + H(cx, cy, seed)) * cs, oy = (cy + H(cx, cy, seed + 1)) * cs, dd = Math.hypot(px - ox, py - oy) / cs; if (dd < d1) { d2 = d1; d1 = dd; bx = ox; by = oy; bh = H(cx, cy, seed + 2); } else if (dd < d2) d2 = dd; }
    return { d1, d2, bx, by, bh }; };
  for (let i = 0; i < w; i++) { const t = Math.round(h * prof((i + 0.5) / w)); for (let j = 0; j < t; j++) { const X = x + i, Y = yb - t + 1 + j, c = cell(i + 200, Y + 200), lx = (i + 200 - c.bx) / cs, ly = (Y + 200 - c.by) / cs;
      let tn = b + (c.bh < 0.3 ? -1 : c.bh > 0.75 ? 1 : 0); const lit = lx * 0.6 - ly * 0.8; if (lit > 0.35) tn += 1; else if (lit < -0.45) tn -= 1; if (c.d2 - c.d1 < 0.2) tn -= 1; if (j === 0) tn += 1;
      if (o.tone) tn += o.tone(X, Y) || 0; img.px(X, Y, idx(R, tn)); } } }

// ---------------------------------------------------------------- round members at an angle (never a rotated bitmap)
// a round bar from (x0, y0) to (x1, y1), w0 wide at the start and w1 at the end, banded across its width toward the light
export function limb(img, x0, y0, x1, y1, w0, w1, R, b, o = {}) {
  const dx = x1 - x0, dy = y1 - y0, L2 = dx * dx + dy * dy || 1, L = Math.sqrt(L2); let nx = -dy / L, ny = dx / L; if (nx * 0.6 - ny * 0.8 < 0) { nx = -nx; ny = -ny; }
  const m = Math.max(w0, w1) / 2 + 1, X0 = Math.floor(Math.min(x0, x1) - m), X1 = Math.ceil(Math.max(x0, x1) + m), Y0 = Math.floor(Math.min(y0, y1) - m), Y1 = Math.ceil(Math.max(y0, y1) + m);
  for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const px = x + 0.5 - x0, py = y + 0.5 - y0; let t = (px * dx + py * dy) / L2; if (t < 0 || t > 1) { if (o.flatEnds !== false) continue; t = cl(t, 0, 1); }
    const qx = px - dx * t, qy = py - dy * t, d = qx * nx + qy * ny, perp = Math.hypot(qx, qy), hw = lerp(w0, w1, t) / 2; if (perp > hw) continue;
    const u = cl((d / Math.max(0.5, hw) + 1) / 2, 0, 0.999); let tn = b + (o.flatTone ? 0 : w0 + w1 <= 3 ? (u > 0.5 ? 1 : 0) : cylTone(u)); if (o.tone) tn += o.tone(x, y, t, u) || 0; img.px(x, y, idx(R, tn)); }
  return img; }
// a flat strap or bar: lit on top (lying) or on its east edge (standing)
export function strap(img, x, y, w, h, R = IR, b = 2) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h <= w ? (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0) : (i === w - 1 ? 1 : i === 0 && w > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } }
// a round post, banded across its width
export function post(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + cylTone((i + 0.5) / w); if (j === 0 && o.cap !== false) t += 1; if (j === h - 1 && o.foot !== false) t -= 1; if (o.tone) t += o.tone(x + i, y + j, i, j) || 0; img.px(x + i, y + j, idx(R, t)); } return img; }
// timber laid or standing: lit top (+2) or east edge, grain in runs along the board, never across it
export function timber(img, x, y, w, h, R, b, o = {}) { const vert = o.vert ?? h > w, seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; const al = vert ? j : i, ac = vert ? i : j, n = vert ? w : h;
    if (j === 0) t += o.hi ?? (vert ? 1 : 2); else if (i === w - 1) t += 1; if (j === h - 1 && h > 2) t -= 1; else if (i === 0 && w > 2) t -= 1;
    if (j > 0 && ac > 0 && ac < n - 1) { const g = H(Math.floor((al + ac * 7 + seed * 3) / (o.run ?? 5)), ac, seed); if (g > 0.84) t -= 1; }
    img.px(x + i, y + j, idx(R, t)); } return img; }
// a turned shape (lathe) rendered round across its width: pts [[y, halfWidth], ...] about cx
export function turned(img, cx, pts, R, b, o = {}) { const sh = new Shape(img.w, img.h); sh.turn(cx, pts, 1); render(img, sh, { 1: { R, b, mode: 'cyl', hi: o.hi ?? 1, lo: o.lo ?? 1, tone: o.tone } }); return sh; }

// ---------------------------------------------------------------- the Duke's chain and padlock
// one link along a tangent (tx, ty): face-on (an oval ring 7 long, 4 across) or edge-on (a lit bar)
function linkAt(img, x, y, tx, ty, face, R, b, s = 7) { const nx = -ty, ny = tx;
  if (face) { const a = s / 2, c = 2.1; for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const px = i + 0.5 - (x - Math.floor(x)), py = j + 0.5 - (y - Math.floor(y)), al = px * tx + py * ty, ac = px * nx + py * ny, q = (al / a) ** 2 + (ac / c) ** 2; if (q > 1 || q < 0.34) continue;
      const lit = px * 0.6 - py * 0.8; img.px(Math.floor(x) + i, Math.floor(y) + j, idx(R, b + (lit > 0.8 ? 1 : lit < -1.2 ? -1 : 0))); } }
  else { for (let k = -2; k <= 2; k++) { const X = Math.round(x + tx * k), Y = Math.round(y + ty * k); img.px(X, Y, idx(R, b + 1)); const lx = Math.abs(ty) > Math.abs(tx) ? 1 : 0; img.px(X + lx, Y + (1 - lx), idx(R, b - 1)); } } }
// a chain through points (straight runs, or a sagging swag between two points with o.sag), links spaced sp
export function chain(img, pts, R = OC, b = 2, o = {}) { const sp = o.sp ?? 4.2, P = []; for (let i = 0; i + 1 < pts.length; i++) { const [a, c] = [pts[i], pts[i + 1]], n = Math.ceil(Math.hypot(c[0] - a[0], c[1] - a[1]) * 4); for (let s = 0; s < n; s++) { const t = s / n; P.push([lerp(a[0], c[0], t), lerp(a[1], c[1], t) + (o.sag ? Math.sin(((i + t) / (pts.length - 1)) * Math.PI) * o.sag : 0)]); } } P.push([pts[pts.length - 1][0], pts[pts.length - 1][1]]);
  let acc = 0, k = o.phase ?? 0; for (let i = 1; i < P.length; i++) { acc += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (acc < sp) continue; acc = 0; const j = Math.min(P.length - 1, i + 2), q = Math.max(0, i - 2); let tx = P[j][0] - P[q][0], ty = P[j][1] - P[q][1]; const L = Math.hypot(tx, ty) || 1; tx /= L; ty /= L; linkAt(img, P[i][0], P[i][1], tx, ty, k % 2 === 0, R, b); k++; } }
// the Duke's padlock: a heavy case lock (w x h body), its shackle over the top, a keyhole and the two rivets; ochre-painted iron
export function padlock(img, x, y, w = 7, h = 7, R = OC) { const s = Math.max(2, (w >> 1) - 1);
  for (let j = 0; j < s + 1; j++) for (let i = 0; i <= w - 3; i++) { const on = j === 0 ? i > 0 && i < w - 3 : (i === 0 || i === w - 3); if (on) img.px(x + 1 + i, y + j, IR[i === 0 ? 2 : j === 0 ? 4 : 3]); }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = 2; if (j === 0) t += 2; else if (i === w - 1) t += 1; else if (i === 0) t -= 1; if (j === h - 1) t -= 1; img.px(x + i, y + s + 1 + j, idx(R, t)); }
  const kx = x + (w >> 1), ky = y + s + 2 + (h >> 2); img.px(kx, ky, DP[0]); img.px(kx, ky + 1, DP[0]); img.px(kx, ky + 2, DP[1]); }
// ---------------------------------------------------------------- cloth
// royal-blue cloth hanging from a rod at y0 between x0 and x1, falling `len`: vertical folds in three hard tones, lit on the east of each
// crest; o.slant shifts the hem, o.swallow cuts a swallowtail, o.taper narrows it
export function hangCloth(img, x0, x1, y0, len, R = ROY, b = 3, o = {}) { const w = x1 - x0 + 1, P = o.fold ?? 5, seed = o.seed ?? 1;
  for (let i = 0; i < w; i++) { const u = (i + 0.5) / w; let L = len + Math.round((o.slant ?? 0) * (u - 0.5)); if (o.swallow) L -= Math.round(o.swallow * (1 - Math.abs(u - 0.5) * 2)); if (o.point) L += Math.round(o.point * (1 - Math.abs(u - 0.5) * 2));
    const ph = ((i + Math.floor(H(Math.floor(i / P), seed, 5) * 2)) % P) / P;
    for (let j = 0; j < L; j++) { const X = x0 + i + (o.taper ? Math.round(o.taper * (j / len) * (u - 0.5) * -2) : 0); let t = b + (ph < 0.2 ? -1 : ph < 0.55 ? 0 : ph < 0.8 ? 1 : 0);
      if (j === 0) t += 1; if (j === L - 1) t -= 1; if (i === w - 1 && ph >= 0.55) t += 0; if (i === 0) t -= 1; img.px(X, y0 + j, idx(R, t)); } } }
