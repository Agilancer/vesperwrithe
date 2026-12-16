// The Castle Approach's floor-scenery kit (sf_ pieces, docs/briefs/art-approach.md). The road is HEWN, PILED, BANNERED and GUARDED:
// black COLUMNAR BASALT that breaks in six-sided prisms (blue-violet facets, moon-lit arrises), warm-grey CYCLOPEAN blocks fitted
// without mortar, blackened iron, dark oak and hide, Velscour's blood red on cloth and paint with his two FLAME HORNS, and black
// wind-bent thorn. One light: the moon, upper right (tops +2, east faces +1, west faces and feet -1), hard bands, clusters never
// single-pixel noise. Outline ink ENV.deep[0], selective on the lit side. Master ramps only.
import { Img, Shape, render, outline, idx, hash, cylTone, lerp, up, dn, skull, cord, E, Z, HP } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, lerp, up, dn, skull, cord, E, Z, HP };

export const DP = E.deep, ST = E.stone, LS = E.lampstone, I = E.iron, WD = E.wood, BK = E.bark, LF = E.leaf, GR = E.grass, CP = E.carpet, BL = E.blood,
  EA = E.earth, FL = E.flame, IC = E.ice, WT = E.water, MS = E.mist, FS = E.firestone, MN = E.moon, GL = E.glass;
export const BN = Z.bone, DI = Z.dirt, GA = Z.gambeson, HM = Z.helm, RB = Z.ragB, RG = Z.rag, RU = Z.rust, LT = HP.leather;
// basalt: black with blue-violet facets, the moon on its arrises (index 4..6 are ENV.stone 4..6); a step over the basalt walls behind
export const BAS = [DP[1], DP[2], DP[3], DP[4], ST[4], ST[5], ST[6], ST[6]];
// the cyclopean work's warm grey (bark darks rising into a dry grey), so it reads apart from the basalt
export const CYC = [BK[0], BK[1], BK[2], GA[0], GA[1], GA[2], GA[3]];
export const OL = DP[0];
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));

// ---------------------------------------------------------------- the prop and its contract
// fn(img) paints (leave 1 px free on every side for the outline) and may return flame points [[x, y], ...]
export function mk(w, h, fn, o = {}) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); if (o.after) o.after(img); return Array.isArray(r) ? { img, flames: r } : img; }
export const item = (k, title, paint) => ({ k, title, at: 'floor', paint });
// move a painted pixel d steps along its own ramp (a stain, a chip, a worn edge): never off the palette
export function nudge(img, x, y, d) { const c = img.get(x, y); if (!(c >>> 24) || !d) return; img.px(x, y, d > 0 ? up(c, d) : dn(c, -d)); }
export function nudgeRect(img, x, y, w, h, d, keep = () => true) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (keep(x + i, y + j)) nudge(img, x + i, y + j, d); }
// a run of stain down a face (2 px wide, ragged at the foot), only over what is painted
export function streak(img, x, y, len, d = -1, w = 2, seed = 1) { for (let j = 0; j < len; j++) { const ww = j > len * 0.6 && H(j >> 1, x, seed) > 0.5 ? w - 1 : w; for (let i = 0; i < ww; i++) nudge(img, x + i, y + j, d); } }
// chips and wear: n clusters of 2 to 3 px, lighter (d > 0) or darker, inside a region where keep(x, y) holds
export function chips(img, x, y, w, h, n, d, seed = 1, keep = () => true) { for (let k = 0; k < n; k++) { const cx = x + Math.floor(H(k, 1, seed) * (w - 2)), cy = y + Math.floor(H(k, 2, seed) * (h - 1)), form = Math.floor(H(k, 3, seed) * 3);
  const cells = form === 0 ? [[0, 0], [1, 0]] : form === 1 ? [[0, 0], [1, 0], [1, 1]] : [[0, 0], [0, 1], [1, 1]]; if (!cells.every(([a, b]) => img.a(cx + a, cy + b) && keep(cx + a, cy + b))) continue; for (const [a, b] of cells) nudge(img, cx + a, cy + b, d); } }

// ---------------------------------------------------------------- stone
// a standing basalt prism, x..x+w-1, its foot on row yb-1. Faces: west oblique facet (dark), the front face, east oblique facet (lit).
// o.split [a, c] the facet boundaries as fractions of w; o.top(i) -> how many rows the top is broken down at column i;
// o.joints: heights over the foot of the cross-joints (a dark seam, the lit lip of the drum under it, stepping at the arrises)
export function prism(img, x, yb, w, h, o = {}) {
  const R = o.R || BAS, b = o.b ?? 3, a = Math.round(w * (o.split?.[0] ?? 0.26)), c = Math.round(w * (o.split?.[1] ?? 0.74)), top = o.top || (() => 0), seed = o.seed ?? 1;
  const face = (i) => (i < a ? 0 : i < c ? 1 : 2), tops = []; for (let i = 0; i < w; i++) tops.push(yb - h + Math.max(0, Math.round(top(i))));
  for (let i = 0; i < w; i++) { const f = face(i), t0 = tops[i];
    for (let y = t0; y < yb; y++) { let t = b + (f === 0 ? -1 : f === 2 ? 1 : 0);
      if (f === 2 && i === c) t += 1;                                   // the east arris catches the moon
      if (f === 1 && i === a) t += 0; if (f === 0 && i === 0) t -= 0;
      const above = i > 0 && i < w - 1 ? Math.min(tops[i - 1], tops[i + 1]) : t0;
      if (y === t0) t = b + (f === 0 ? 2 : 3) + (f === 2 ? 1 : 0); else if (y === t0 + 1 && t0 > above + 0) t += 1;
      if (y >= yb - 2) t -= 1; img.px(x + i, y, idx(R, t)); } }
  // cross-joints: a dark seam that dips a row at each arris (a slightly concave joint seen across three faces) and the lip under it
  for (const jy of o.joints || []) for (let i = 0; i < w; i++) { const f = face(i), y = yb - jy + (f === 1 ? 1 : 0); if (y <= tops[i] + 1 || y >= yb - 1) continue;
    img.px(x + i, y, R[1]); img.px(x + i, y + 1, idx(R, b + (f === 0 ? 0 : f === 2 ? 2 : 1))); }
  // vesicles and frost pits: small dark clusters on the faces
  chips(img, x + 1, yb - h + 3, w - 2, h - 5, Math.round(w * h / 90), -1, seed, (X, Y) => Y > tops[X - x] + 2);
  return { a: x + a, c: x + c, tops };
}
// a basalt prism lying on its side (a kerb, a trough): three long facets (upper oblique lit, the face, lower oblique dark), drums
// broken by seams at o.seams (x offsets): the west drum's end takes the moon, the gap is dark; the ends chamfered a pixel
export function lying(img, x, y, w, h, o = {}) { const R = o.R || BAS, b = o.b ?? 3, a = Math.max(1, Math.round(h * (o.split?.[0] ?? 0.3))), c = Math.round(h * (o.split?.[1] ?? 0.72)), seams = o.seams || [];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && (j === 0 || j === h - 1)) continue; const f = j < a ? 2 : j < c ? 1 : 0;
    let t = b + (f === 2 ? 1 : f === 0 ? -1 : 0); if (j === 0) t = b + 3; else if (j === a && f === 1) t += 0; if (i === w - 1) t += 1; else if (i === 0) t -= 1; if (j === h - 1) t -= 1;
    if (seams.includes(i)) t = j === 0 ? b + 2 : b + 1 + (f === 2 ? 1 : 0); if (seams.includes(i - 1)) t = R === BAS ? 1 : 1;
    img.px(x + i, y + j, idx(R, t)); }
  chips(img, x + 1, y + 2, w - 2, h - 3, Math.round(w * h / 70), -1, o.seed ?? 1); return img; }
// a slab (a flat stone laid on its bed): lit top, east end lit, west end and underside dark, chipped corners
export function slab(img, x, y, w, h, R, b, o = {}) { const ch = o.chip ?? 1, seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const cutL = j < ch && i < ch - j, cutR = j < ch + 1 && i > w - 1 - (ch + 1 - j), cutB = j === h - 1 && (i === 0 || i === w - 1); if (cutL || cutR || cutB) continue;
    let t = b; if (j === 0 || (j === 1 && (i <= ch || i >= w - 2 - ch))) t += 2; else if (i >= w - 1 - (j < ch + 2 ? 1 : 0)) t += 1; if (j === h - 1) t -= 1; else if (i === 0) t -= 1;
    if (j > 1 && j < h - 1 && H((i + x) >> 2, j + y, seed) > 0.86) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  return img; }
// a faceted rock or a hewn block: polygon pts filled; facets are Voronoi cells round o.seeds (or n random seeds), each a plane lit by
// where it faces (cells up and east of the centre take the moon); the silhouette edge is bevelled (top +2, east +1, foot and west -1)
export function rock(img, pts, R, b, o = {}) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [px, py] of pts) { x0 = Math.min(x0, px); y0 = Math.min(y0, py); x1 = Math.max(x1, px); y1 = Math.max(y1, py); }
  const sh = new Shape(img.w, img.h); sh.poly(pts, 1); const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = (x1 - x0) / 2, ry = (y1 - y0) / 2, seed = o.seed ?? 1;
  const seeds = o.seeds || Array.from({ length: o.n ?? 6 }, (_, k) => [x0 + H(k, 7, seed) * (x1 - x0), y0 + H(k, 8, seed) * (y1 - y0)]);
  const tone = seeds.map(([sx, sy], k) => { const u =(sx - cx) / rx, v = (sy - cy) / ry, l = u * 0.6 - v * 0.8 + (H(k, 9, seed) - 0.5) * 0.7; return o.tones?.[k] ?? (l > 0.55 ? 2 : l > 0.1 ? 1 : l > -0.45 ? 0 : -1); });
  const cell = (x, y) => { let best = 0, bd = 1e9; seeds.forEach(([sx, sy], k) => { const d = (x + 0.5 - sx) ** 2 + ((y + 0.5 - sy) * (o.squash ?? 1)) ** 2; if (d < bd) { bd = d; best = k; } }); return best; };
  const C = new Int16Array(img.w * img.h).fill(-1); for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (sh.get(x, y)) C[y * img.w + x] = cell(x, y);
  const at = (x, y) => (x >= 0 && y >= 0 && x < img.w && y < img.h ? C[y * img.w + x] : -1);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const k = at(x, y); if (k < 0) continue; let t = b + tone[k];
    const top = at(x, y - 1) < 0, rt = at(x + 1, y) < 0, bot = at(x, y + 1) < 0, lf = at(x - 1, y) < 0;
    if (top) t += 2; else if (rt) t += 1; if (bot) t -= 1; else if (lf && !top) t -= 1;
    // a crease between two facets: the darker side of the seam takes a shadow line
    const ku = at(x, y - 1), kr = at(x + 1, y); if (!top && ku >= 0 && ku !== k && tone[ku] > tone[k]) t -= 1; if (!rt && kr >= 0 && kr !== k && tone[kr] >= tone[k] && !top) t -= o.crease ?? 1;
    if (o.tex && H(x >> 1, y >> 1, seed + 3) > 0.9) t -= 1;
    img.px(x, y, idx(R, t)); }
  return { sh, C, at };
}

// a hewn, pillowed face (cyclopean work): the polygon pts filled; within o.m px of an edge the face rolls over toward that edge, so
// edges facing the moon (up, east) take +1 / +2 and edges facing down or west -1, in hard bands; the middle stays flat. o.flat(x, y)
// adds to the tone (tool marks). Returns the inside test.
export function pillow(img, pts, R, b, o = {}) { const m = o.m ?? 3, sh = new Shape(img.w, img.h); sh.poly(pts, 1); const inside = (x, y) => sh.get(x, y) === 1;
  const E = pts.map((p, i) => { const q = pts[(i + 1) % pts.length], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1; let nx = dy / L, ny = -dx / L;
    const mx = (p[0] + q[0]) / 2 + nx * 1.5, my = (p[1] + q[1]) / 2 + ny * 1.5; if (inside(Math.floor(mx), Math.floor(my))) { nx = -nx; ny = -ny; } return { p, dx, dy, L, nx, ny }; });
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!inside(x, y)) continue; let bd = 1e9, be = null; const px = x + 0.5, py = y + 0.5;
    for (const e of E) { const t = cl(((px - e.p[0]) * e.dx + (py - e.p[1]) * e.dy) / (e.L * e.L), 0, 1), d = Math.hypot(px - e.p[0] - t * e.dx, py - e.p[1] - t * e.dy); if (d < bd) { bd = d; be = e; } }
    const l = be.nx * 0.6 - be.ny * 0.8; let t = b;
    if (bd < m) { const s = bd < 1 ? 1 : bd < m * 0.6 ? 0.75 : 0.4; t += Math.round((l > 0.55 ? 2 : l > 0.15 ? 1 : l < -0.35 ? -1 : 0) * s + (l < -0.35 && bd < 1 ? -0.4 : 0)); }
    if (o.flat) t += o.flat(x, y) || 0; img.px(x, y, idx(R, t)); }
  return inside; }
// spall scars on a hewn face: a lit lip over a dark hollow, w long (the quarryman's or the frost's work), only where painted
export function spalls(img, list, R) { for (const [x, y, w] of list) for (let i = 0; i < w; i++) { if (!img.a(x + i, y) || !img.a(x + i - 1, y + 1)) continue; img.px(x + i, y, idx(R, 4)); img.px(x + i - 1, y + 1, idx(R, 2)); if (i > 0 && i < w - 1 && img.a(x + i - 1, y + 2)) img.px(x + i - 1, y + 2, idx(R, 2)); } }
// ---------------------------------------------------------------- timber, iron, rope
// a squared post or plank standing (vertical grain): lit east edge, dark west edge, end grain lit on top, grain in clusters along it
export function post(img, x, y, w, h, R = WD, b = 2, o = {}) { const seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (i === w - 1) t += 1; else if (i === 0 && w > 2) t -= 1; if (w >= 4 && i === w - 2) t += 0;
    if (j === 0 && o.cap !== false) t += 2; if (j === h - 1 && o.foot !== false) t -= 1;
    if (i > 0 && i < w - 1 && H(i + x, (j + y + Math.floor(H(i, 5, seed) * 9)) >> 2, seed) > 0.8) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// a beam or board laid flat (grain along x): lit top, dark underside
export function beam(img, x, y, w, h, R = WD, b = 2, o = {}) { const seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (j === h - 1) t -= 1; if (i === w - 1 && o.ends !== false) t += 1; else if (i === 0 && o.ends !== false) t -= 1;
    if (j > 0 && j < h - 1 && H((i + x + Math.floor(H(j, 5, seed) * 9)) >> 2, j + y, seed) > 0.8) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// a flat iron bar: lit on top (laid) or on its east side (standing)
export function bar(img, x, y, w, h, b = 3, R = I) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h >= w ? (i === w - 1 && w > 1 ? 1 : i === 0 && w > 2 ? -1 : 0) : (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } }
// a straight rod between two points, w thick, its upper/east side lit
export function rod(img, x0, y0, x1, y1, R, b, w = 2) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2) + 1, flat = Math.abs(x1 - x0) >= Math.abs(y1 - y0);
  for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); for (let i = 0; i < w; i++) img.px(flat ? x : x + i, flat ? y + i : y, idx(R, b + (w > 1 ? (flat ? (i === 0 ? 1 : i === w - 1 ? -1 : 0) : (i === w - 1 ? 1 : i === 0 ? -1 : 0)) : 0))); } }
// a ring seen face-on (an iron ring, a shackle): radius r, lit upper right
export function ringO(img, cx, cy, r, R = I, b = 3) { for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r + 0.5 || d < r - 0.7) continue; const l = (x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8; img.px(x, y, idx(R, b + (l > r * 0.35 ? 2 : l > -r * 0.2 ? 0 : -1))); } }
// a chain link: face-on (an open oval) or edge-on (a bar), s long, upright
export function link(img, cx, cy, face, s = 6, b = 3, R = I) { if (face) { const W = Math.max(3, Math.round(s * 0.55)), x0 = Math.round(cx - W / 2), y0 = Math.round(cy - s / 2);
  for (let j = 0; j < s; j++) for (let i = 0; i < W; i++) { if (!(j === 0 || j === s - 1 || i === 0 || i === W - 1)) continue; if ((i === 0 || i === W - 1) && (j === 0 || j === s - 1)) continue; img.px(x0 + i, y0 + j, idx(R, b + (j === 0 ? 1 : i === W - 1 ? 1 : i === 0 ? -1 : 0))); } }
  else { const y0 = Math.round(cy - (s - 1) / 2); for (let j = 0; j < s - 1; j++) { img.px(Math.round(cx), y0 + j, idx(R, b + 1)); img.px(Math.round(cx) - 1, y0 + j, idx(R, b - 1)); } } }
// a link lying (horizontal): face-on or edge-on, s long
export function linkH(img, cx, cy, face, s = 6, b = 3, R = I) { if (face) { const Hh = Math.max(3, Math.round(s * 0.55)), x0 = Math.round(cx - s / 2), y0 = Math.round(cy - Hh / 2);
  for (let j = 0; j < Hh; j++) for (let i = 0; i < s; i++) { if (!(j === 0 || j === Hh - 1 || i === 0 || i === s - 1)) continue; if ((i === 0 || i === s - 1) && (j === 0 || j === Hh - 1)) continue; img.px(x0 + i, y0 + j, idx(R, b + (j === 0 ? 1 : j === Hh - 1 ? -1 : i === s - 1 ? 1 : 0))); } }
  else { const x0 = Math.round(cx - (s - 1) / 2); for (let i = 0; i < s - 1; i++) { img.px(x0 + i, Math.round(cy), idx(R, b + 1)); img.px(x0 + i, Math.round(cy) + 1, idx(R, b - 1)); } } }
// a lashing of rope: n turns, 2 px each, over a post (x..x+w)
export function lash(img, x, y, w, n = 2, R = RB, b = 2) { for (let k = 0; k < n; k++) for (let i = 0; i < w; i++) { img.px(x + i, y + k * 2, idx(R, b + 1 + (i === w - 1 ? 0 : 0))); img.px(x + i, y + k * 2 + 1, idx(R, b - 1)); } }

// ---------------------------------------------------------------- cloth, paint and the device
// hanging cloth: vertical folds fw wide (shadow, body, lit crest), gathered at the top under its rod, falling to o.foot(i) (tails);
// o.sway bends the folds a little in the wind; R/b the dye
export function cloth(img, x, y, w, h, R, b, o = {}) { const fw = o.fw ?? 6, seed = o.seed ?? 1, foot = o.foot || (() => h);
  for (let i = 0; i < w; i++) { const hh = Math.round(foot(i)); for (let j = 0; j < hh; j++) { const sw = o.sway ? Math.round(Math.sin(j / 9 + seed) * o.sway * (j / h)) : 0, xx = i + sw + Math.floor(H(Math.floor((i + sw) / fw), 1, seed) * 2), ph = ((xx % fw) + fw) % fw;
    let t = b + (ph === 0 ? -1 : ph === fw - 1 || ph === fw - 2 ? 1 : 0); if (ph === fw - 1 && j > 3) t = b + 1; if (j < 2) t = b - 1 + (j === 1 ? 0 : 0); if (i === w - 1) t += 1; if (i === 0) t -= 1; if (j >= hh - 1) t -= 1;
    img.px(x + i, y + j, idx(R, t)); } } return img; }
// Velscour's mark, the two FLAME HORNS: horns sweeping up and out from a boss, a flame rising between them. s 0: 7 x 5, s 1: 11 x 7
const HORNS = [['x.....x', 'x..f..x', 'xx.f.xx', '.xxXxx.', '..xXx..'],
  ['x.........x', 'x....f....x', 'x...fFf...x', 'xx..fFf..xx', '.xx..f..xX.', '..xxx.xXx..', '...xxxXx...', '....xXx....'],
  ['x.............x', 'x.............x', 'x......f......x', 'xx....fff....xx', '.x....fFf....X.', '.xx..ffFff..xX.', '..xx..fFf..xX..', '..xxx.....xXx..', '...xxxx.xxXx...', '....xxxxxXx....', '......xXx......']];
export function horns(img, x, y, s, c, lit, flameC, flameLit) { HORNS[s].forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch === '.') continue; img.px(x + i, y + j, ch === 'X' ? lit : ch === 'f' ? (flameC ?? c) : ch === 'F' ? (flameLit ?? flameC ?? lit) : c); } }); }
export const hornsW = (s) => HORNS[s][0].length;

// ---------------------------------------------------------------- thorn
// a thorn branch along a curve of points (thick at its base), with paired thorns in short spurs and a few dark leaves in clusters
export function thornBranch(img, pts, w0 = 2, o = {}) { const R = o.R || BK, seed = o.seed ?? 1, n = 60, b = o.b ?? 2;
  const P = []; for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 0; s < n; s++) { const t = s / n, t2 = t * t, t3 = t2 * t, f = (a, bb, c, d) => 0.5 * (2 * bb + (-a + c) * t + (2 * a - 5 * bb + 4 * c - d) * t2 + (-a + 3 * bb - 3 * c + d) * t3); P.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } }
  P.push(pts[pts.length - 1]); const L = P.length, mine = new Set(), key = (x, y) => y * 4096 + x;
  P.forEach(([px, py], k) => { const v = k / L, ww = v < 0.4 ? w0 : v < 0.78 ? Math.max(1, w0 - 1) : 1, X = Math.round(px - (ww - 1) / 2), Y = Math.round(py - (ww - 1) / 2);
    for (let a = 0; a < ww; a++) for (let c = 0; c < ww; c++) mine.add(key(X + a, Y + c)); });
  // the limb lit along its upper edge by the moon, shadowed beneath
  for (const kk of mine) { const x = kk % 4096, y = Math.floor(kk / 4096); let t = b; if (!mine.has(key(x, y - 1))) t += 1; else if (!mine.has(key(x, y + 1))) t -= 1; if (!mine.has(key(x + 1, y)) && mine.has(key(x, y - 1))) t += 0; img.px(x, y, idx(R, t)); }
  // thorns: a 2 px spur every 6 to 9 px along the limb, alternating sides, raking toward the tip
  if (o.thorns !== false) for (let k = 10; k < L - 8; k += (o.every ?? 9) + Math.floor(H(k, 1, seed) * 5)) { const [px, py] = P[k], [qx, qy] = P[Math.min(L - 1, k + 3)], dx = qx - px, dy = qy - py, d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, sd = (k >> 2) % 2 ? 1 : -1;
    const ww = k / L < 0.4 ? w0 : 1, r1 = ww / 2 + 0.9; img.px(Math.round(px + nx * sd * r1), Math.round(py + ny * sd * r1), idx(R, b)); img.px(Math.round(px + nx * sd * (r1 + 1) + dx / d), Math.round(py + ny * sd * (r1 + 1) + dy / d), idx(R, b + 1)); }
  return P; }
// a cluster of small dark leaves (2 x 2 and 3 x 2), wind-combed toward -x
export function leaves(img, x, y, seed = 1, n = 3) { for (let k = 0; k < n; k++) { const lx = x + Math.round((H(k, 1, seed) - 0.6) * 5), ly = y + Math.round((H(k, 2, seed) - 0.5) * 4);
  img.px(lx, ly, LF[3]); img.px(lx + 1, ly, GR[2]); img.px(lx - 1, ly + 1, LF[2]); img.px(lx, ly + 1, LF[3]); } }
