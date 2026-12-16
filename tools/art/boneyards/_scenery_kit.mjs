// The Bone Yards FLOOR-prop kit (the FLOOR builder's helpers, sf_ pieces; the WALL builder keeps its own in _scenery_kit2.mjs).
// The look (docs/briefs/art-boneyards.md): OPEN-AIR burial ground of EARTH, FLINT, YEW, ASH and LIME. Knapped flint shows a dark glassy
// split face (deep / stone 0..3) with a small conchoidal gleam (stone 5..6 in 2..3 px clusters) inside a thin white cortex rind (bone 2..3);
// freestone and lime are limeH / bone; grave clay and topsoil dirt / earth; turf grass 1..3; yew needles leaf / grass 0..2 over a red-brown
// bark (Z.rust / wood); pyre ash is bone-pale with a violet cast (Z.fleshB); slate is iron / stone; weathered grave-board oak is silvered
// (Z.gambeson); new deal coffins are raw creamH; the Watch's oxblood (carpet 0..2) only on cloth. One light, the MOON, upper right: tops +2,
// right faces +1, left faces and feet -1, hard bands. Outline ink ENV.earth[0], selective. Texture in 2..4 px clusters placed with intent
// (where rain runs, where spades cut, where knees and hands wear), never single-pixel noise. Master ramps only (ENV, ZOMBIE, HERO).
import { Img, Shape, render, outline, idx, hash, cylTone, E, Z, lerp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, E, Z, lerp };

export const DP = E.deep, ST = E.stone, EA = E.earth, GR = E.grass, LF = E.leaf, BK = E.bark, WD = E.wood, I = E.iron, LM = E.limeH,
  CRM = E.creamH, HL = E.hall, LS = E.lampstone, BZ = E.bronze, VG = E.verdigris, CP = E.carpet, FL = E.flame, WT = E.water, MS = E.mist,
  CPP = E.carpetPool;
export const BN = Z.bone, DT = Z.dirt, AS = Z.fleshB, RU = Z.rust, GB = Z.gambeson, RB = Z.ragB, RG = Z.rag;
export const OL = EA[0];
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));

// a floor prop: fn(img) paints (keep 1 px free at the left, right and top for the outline; the foot is the last row) and may return
// a list of flame points [[x, y]] for the engine's light patch
export function mk(w, h, fn, o) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const item = (k, title, paint) => ({ k, title, at: 'floor', paint });

// part-map styles for render()
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ba = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
export const fl = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });
export function shape(img, fn, parts, dx = 0, dy = 0) { const sh = new Shape(img.w, img.h); fn(sh); render(img, sh, parts, dx, dy); return sh; }
// only where something is painted already
export const on = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const run = (img, x, y, n, c, vert = false) => { for (let k = 0; k < n; k++) img.px(vert ? x : x + k, vert ? y + k : y, c); };

// ---------------------------------------------------------------- timber
// a squared timber standing: right face lit, left arris dark, grain in runs of 3..7 px along it
export function post(img, x, y, w, h, R, b, o = {}) { const seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (i === 0 && w > 1) t -= 1; else if (i === w - 1 && w > 2) t += 1; if (j === 0 && o.top !== false) t += 1; if (j === h - 1 && o.foot) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  if (w >= 3) for (let i = 1; i < w - 1; i++) { let j = 1 + Math.floor(H(i, seed, 3) * 6); while (j < h - 1) { const len = 3 + Math.floor(H(i, j, seed) * 5); if (H(j, i, seed + 1) > 0.5) for (let k = 0; k < len && j + k < h - 1; k++) img.px(x + i, y + j + k, idx(R, b - 1)); j += len + 4 + Math.floor(H(i, j, seed + 2) * 9); } }
  return img; }
// a squared timber lying: top lit (+2), foot dark, right end +1, grain in runs of 4..9 px along it
export function beam(img, x, y, w, h, R, b, o = {}) { const seed = o.seed ?? 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += h > 2 ? (o.hi ?? 2) : 1; else if (j === h - 1 && h > 2) t -= 1; if (i === w - 1 && j > 0 && o.end !== false) t += 1; else if (i === 0 && j > 0 && o.end !== false) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  if (h >= 3) for (let j = 1; j < h - 1; j++) { let i = 1 + Math.floor(H(j, seed, 5) * 6); while (i < w - 1) { const len = 4 + Math.floor(H(i, j, seed) * 6); if (H(j, i, seed + 3) > 0.45) for (let k = 0; k < len && i + k < w - 1; k++) img.px(x + i + k, y + j, idx(R, b - 1)); i += len + 4 + Math.floor(H(i, j, seed + 4) * 9); } }
  return img; }
// boards laid edge to edge, horizontal (bh tall each) with a dark seam, grain runs along
export function boards(img, x, y, w, h, R, b, bh = 5, o = {}) { const seed = o.seed ?? 3;
  for (let j = 0; j < h; j++) { const k = Math.floor(j / bh), p = j % bh, bb = b + (o.vary === false ? 0 : H(k, seed, 7) > 0.62 ? 1 : H(k, seed, 7) < 0.25 ? -1 : 0);
    for (let i = 0; i < w; i++) { let t = bb; if (p === bh - 1 && j < h - 1) t = b - 2; else if (p === 0) t += 1; if (j === h - 1) t -= 1; if (i === w - 1) t += 1; else if (i === 0) t -= 1; img.px(x + i, y + j, idx(R, t)); } }
  for (let j = 0; j < h; j++) { if (j % bh === 0 || j % bh === bh - 1) continue; let i = 2 + Math.floor(H(j, seed, 9) * 6); while (i < w - 2) { const len = 4 + Math.floor(H(i, j, seed + 1) * 6); if (H(i, j, seed + 2) > 0.55) for (let q = 0; q < len && i + q < w - 1; q++) img.px(x + i + q, y + j, idx(R, b - 1)); i += len + 5 + Math.floor(H(j, i, seed) * 8); } }
  return img; }
// a round pole between two points, w thick (1..3), lit on its upper right
export function pole(img, x0, y0, x1, y1, R, b, w = 2) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2) + 1, flat = Math.abs(x1 - x0) > Math.abs(y1 - y0);
  for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n);
    for (let i = 0; i < w; i++) { const t = b + (w === 1 ? 0 : flat ? (i === 0 ? 1 : i === w - 1 ? -1 : 0) : (i === w - 1 ? 1 : i === 0 ? -1 : 0)); img.px(flat ? x : x + i, flat ? y + i : y, idx(R, t)); } } return img; }
// a cord: one px, twisted (two tones every 3 px), optional sag
export function cord(img, x0, y0, x1, y1, R, b = 2, sag = 0) { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5)); for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag); img.px(x, y, idx(R, b + ((Math.floor(i / 3)) % 2))); } return img; }
// iron: a flat strap, lit on top (lying) or on its right (standing)
export function strap(img, x, y, w, h, b = 3, R = I) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h >= w ? (i === w - 1 && w > 1 ? 1 : i === 0 && w > 2 ? -1 : 0) : (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } return img; }
// a nail or rivet head: a lit 2 x 2 cluster
export function nail(img, x, y, R = I, b = 3) { img.px(x, y, idx(R, b + 1)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 1)); img.px(x + 1, y + 1, idx(R, b)); }
// rust weeping from an iron fixing down a face (runs of 2..4, only over what is painted)
export function rust(img, x, y, len, o = {}) { for (let j = 0; j < len; j++) { const X = x + (j > len * 0.6 ? 1 : 0), c = j < 2 ? RU[2] : j < len * 0.6 ? RU[1] : (o.faint ?? RU[1]); on(img, X, y + j, c); if (j < len - 2 && o.w2) on(img, X + 1, y + j, RU[1]); } }
// lime or rain streak down a stone face: a 1 px run that thins (only over what is painted)
export function streak(img, x, y, len, c) { for (let j = 0; j < len; j++) if (j < len - 1 || H(x, y, 3) > 0.4) on(img, x + (j > len * 0.7 && H(x, len, 2) > 0.5 ? 1 : 0), y + j, c); }

// ---------------------------------------------------------------- stone
// a dressed stone block: box-lit, chisel tooling in 2..3 px strokes, the arrises chipped in 2 x 2 bites
export function stone(img, x, y, w, h, R, b, o = {}) { const seed = o.seed ?? 4;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1) t += 1; if (j === h - 1) t -= 1; else if (i === 0) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  if (o.tool !== false) for (let j = 2; j < h - 2; j += 2) for (let i = 2; i < w - 3; i += 1) { const q = H(Math.floor((i + j) / 3), j, seed); if (q > 0.9) { img.px(x + i, y + j, idx(R, b - 1)); img.px(x + i + 1, y + j, idx(R, b - 1)); i += 4; } }
  for (const [cx, cyy, f] of o.chips || []) { for (let a = 0; a < 2; a++) for (let c = 0; c < 2; c++) on(img, x + cx + a, y + cyy + c, f ? idx(R, b - 1) : 0); }
  return img; }
// incised lettering, illegible: lines of letter-strokes in 1..3 px clusters with word gaps; the cut is a dark row with its lower lip lit
export function letters(img, x, y, w, lines, R, b, o = {}) { const seed = o.seed ?? 5, lh = o.lh ?? 3, center = o.center !== false;
  for (let l = 0; l < lines.length; l++) { const n = Math.min(w, lines[l]), x0 = center ? x + Math.floor((w - n) / 2) : x, yy = y + l * lh;
    let i = 0; while (i < n) { const word = 3 + Math.floor(H(l, i, seed) * 6); for (let k = 0; k < word && i < n; k++, i++) { const g = H(i, l, seed + 1); if (g < 0.22) continue; img.px(x0 + i, yy, idx(R, b - 2)); if (o.lip !== false && g > 0.55) img.px(x0 + i, yy + 1, idx(R, b - 1)); } i += 2; } }
  return img; }

// ---------------------------------------------------------------- flint
// one flint nodule cx, cy (rx, ry). knap: the split face is shown (dark glassy, conchoidal ripples round a bulb at the lower left, a
// small gleam to the upper right, a thin white cortex rind round the edge); else a whole nodule: knobbly cortex, a chipped glassy bite
export function flint(img, cx, cy, rx, ry, o = {}) { const seed = o.seed ?? 1, knap = o.knap !== false, s1 = H(seed, 1, 9) * 6.28, s2 = H(seed, 2, 9) * 6.28;
  const ir = o.irr ?? 1, s3 = H(seed, 3, 9) * 6.28, r = (a) => 1 + ir * (0.15 * Math.sin(2 * a + s1) + 0.08 * Math.sin(3 * a + s2) + 0.06 * Math.sin(5 * a + s3));
  const bxp = cx - rx * 0.45, byp = cy + ry * 0.4, rind = Math.max(0.12, 1.1 / Math.min(rx, ry));
  for (let y = Math.floor(cy - ry * 1.3); y <= Math.ceil(cy + ry * 1.3); y++) for (let x = Math.floor(cx - rx * 1.3); x <= Math.ceil(cx + rx * 1.3); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, d = Math.hypot(u, v), a = Math.atan2(v, u), R0 = r(a); if (d > R0) continue;
    const e = d / R0, lit = (u * 0.6 - v * 0.8) / Math.max(0.3, d);
    let c;
    if (knap) {
      const rindHere = e > 1 - rind && H(Math.floor((a + 3.2) * 2.2), seed, 4) > (o.rindLess ?? 0.28);
      const RT = o.rind || [1, 2, 3]; if (rindHere) c = BN[lit > 0.2 ? RT[2] : lit > -0.4 ? RT[1] : RT[0]];
      else { const rip = Math.floor(Math.hypot(x + 0.5 - bxp, (y + 0.5 - byp) * 1.2) / 2.2) % 3; let t = 1 + (lit * d > 0.35 ? 2 : lit * d > 0 ? 1 : 0) - (rip === 0 && e < 0.9 ? 1 : 0); c = t <= 0 ? DP[2] : ST[cl(t, 1, 4)]; }
    } else { const kn = H(Math.floor(x / 2), Math.floor(y / 2), seed + 3); let t = (o.cb ?? 2) + (lit * d > 0.4 ? 1 : lit * d < -0.35 ? -1 : 0) - (kn > 0.82 ? 1 : 0); c = BN[cl(t, 0, o.ctop ?? 3)]; if (e > 0.92 && lit < 0) c = BN[0]; }
    img.px(x, y, c); }
  if (knap && o.gleam !== false && rx >= 3 && ry >= 3) { const gx = Math.round(cx + rx * 0.25), gy = Math.round(cy - ry * 0.35); img.px(gx, gy, ST[6]); img.px(gx + 1, gy, ST[5]); if (rx >= 4) img.px(gx, gy + 1, ST[5]); }
  if (!knap && o.bite !== false && rx >= 3) { const bx0 = Math.round(cx - rx * 0.2), by0 = Math.round(cy - ry * 0.1); for (const [p, q, c] of [[0, 0, ST[2]], [1, 0, ST[3]], [0, 1, DP[2]], [1, 1, ST[2]], [2, 0, ST[5]]]) img.px(bx0 + p, by0 + q, c); }
  return img; }

// ---------------------------------------------------------------- earth, turf, heaps
// a heap of lumps (Voronoi cells cs across): prof(u) -> 0..1 height. R/b the ramp and base tone. o.top: colour run on the crest
export function heap(img, x, yb, w, h, R, b, o = {}) { const cs = o.cs ?? 5, seed = o.seed ?? 1, prof = o.prof || ((u) => Math.pow(Math.sin(u * Math.PI), 0.75));
  const cell = (px, py) => { const gx = Math.floor(px / cs), gy = Math.floor(py / cs); let d1 = 9, d2 = 9, bxx = 0, byy = 0, bh = 0; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const ccx = gx + a, ccy = gy + c, ox = (ccx + H(ccx, ccy, seed)) * cs, oy = (ccy + H(ccx, ccy, seed + 1)) * cs, d = Math.hypot(px - ox, py - oy) / cs; if (d < d1) { d2 = d1; d1 = d; bxx = ox; byy = oy; bh = H(ccx, ccy, seed + 2); } else if (d < d2) d2 = d; } return { d1, d2, bxx, byy, bh }; };
  const tops = [];
  for (let i = 0; i < w; i++) { const t = Math.round(h * prof((i + 0.5) / w)); tops.push(t); for (let j = 0; j < t; j++) { const X = x + i, Y = yb - t + j, c = cell(i + 100, Y + 100), lx = (i + 100 - c.bxx) / cs, ly = (Y + 100 - c.byy) / cs; let tn = b + (c.bh < 0.28 ? -1 : c.bh > 0.74 ? 1 : 0);
      const lit = lx * 0.6 - ly * 0.8; if (lit > 0.4) tn += 1; else if (lit < -0.45) tn -= 1; if (c.d2 - c.d1 < 0.2) tn -= 1; if (j < 1 && !o.softTop) tn += 1; if (o.shadeLeft && i < w * 0.3) tn -= (i < w * 0.12 ? 1 : 0);
      img.px(X, Y, idx(R, tn)); } }
  return tops; }
// a turf skin over earth: a low mound (prof), earth body from R/b, a grass crust of `g` rows lit to the right, tufts in clusters on the crest
export function mound(img, x, yb, w, h, o = {}) { const prof = o.prof || ((u) => Math.pow(Math.sin(u * Math.PI), 0.6)), seed = o.seed ?? 7, R = o.R || DT, b = o.b ?? 2, g = o.g ?? 3;
  const tops = []; for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, t = Math.max(1, Math.round(h * prof(u))); tops.push(t);
    for (let j = 0; j < t; j++) { const X = x + i, Y = yb - t + j; let c;
      if (j < g && o.turf !== false) { const lit = u > 0.55 ? 1 : u < 0.2 ? -1 : 0; c = GR[cl(2 + lit + (j === 0 ? 1 : 0) - (j === g - 1 ? 1 : 0), 1, 4)]; }
      else { const q = H(Math.floor(X / 3), Math.floor(Y / 2), seed); let tn = b + (u > 0.6 ? 1 : u < 0.18 ? -1 : 0) - (j > t - 3 ? 1 : 0) - (q > 0.84 ? 1 : 0); if (q < 0.08 && j > g + 1) tn += 1; c = idx(R, tn); }
      img.px(X, Y, c); } }
  if (o.turf !== false && o.tufts !== false) for (let i = 2; i < w - 2; i += 3 + Math.floor(H(i, seed, 2) * 4)) { const top = yb - tops[i]; if (H(i, seed, 5) < 0.45) continue; const ht = 1 + Math.floor(H(i, seed, 6) * 2), lit = i > w * 0.5;
    for (let k = 0; k < ht; k++) { img.px(x + i, top - 1 - k, GR[lit ? 3 : 2]); if (k === 0) img.px(x + i + 1, top - 1, GR[lit ? 4 : 2]); } }
  return tops; }
// a clod of clay or a lump: a little lit blob
export function clod(img, x, y, w, h, R, b) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && (j === 0 || j === h - 1) && w > 2 && h > 2) continue; let t = b; if (j === 0) t += 1; if (i === w - 1 && j > 0) t += 1; if (j === h - 1) t -= 1; if (i === 0 && j > 0) t -= 1; img.px(x + i, y + j, idx(R, t)); } }

// ---------------------------------------------------------------- cloth and rope
// a sack slumped: tied neck at the top, folds down it, a fold-shadow at the waist; cx centre, yb foot
export function sack(img, cx, yb, w, h, R, b, o = {}) { const y0 = yb - h, neck = o.neck ?? 4;
  for (let j = 0; j < h; j++) { const t = j / (h - 1), hw = j < neck ? (w * 0.22 + j * 0.6) : (w / 2) * (0.82 + 0.18 * Math.sin(Math.min(1, (t - 0.15) * 1.3) * Math.PI * 0.6)), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let tn = b + cylTone(u) * 0.8; if (j < neck) tn += 1; if (j === neck) tn -= 2; if (j === h - 1) tn -= 1; if (j > neck + 2 && (x - x0) % 7 === 4 && j % 9 < 6) tn -= 1; img.px(x, y0 + j, idx(R, tn)); } }
  for (let x = Math.round(cx - w * 0.22) - 1; x <= Math.round(cx + w * 0.22); x++) img.px(x, y0 + neck, o.tie || RB[1]); }
// a coil of rope seen side-on (hung or lying on its side): turns as nested rings, lit upper right
export function coil(img, cx, cy, rx, ry, R, b, o = {}) { const turns = o.turns ?? 3;
  for (let k = 0; k < turns; k++) { const ox = (k - (turns - 1) / 2) * 1.4, r0 = 0.62 - k * 0.0; for (let a = 0; a < 6.283; a += 0.04) { for (const s of [1, r0 + 0.2]) { void s; }
    const x = Math.round(cx + ox + Math.cos(a) * rx), y = Math.round(cy + Math.sin(a) * ry), l = Math.cos(a) * 0.6 - Math.sin(a) * 0.8; img.px(x, y, idx(R, b + (l > 0.45 ? 1 : l < -0.5 ? -1 : 0) + ((Math.floor(a * 5) % 2) ? 0 : -0))); img.px(x, y + 1, idx(R, b - 1)); } } }
// a sack stood up: a pear-shaped bag bulging at the foot, the neck gathered and tied with cord, the ears of the mouth fanned above the tie,
// creases fanning down from the tie; cx centre, yb foot (the last row), w at the belly, h tall
export function sackUp(img, cx, yb, w, h, R, b, o = {}) { const y0 = yb - h + 1, slump = o.slump ?? 0;
  const prof = (t) => t < 0.1 ? 0.2 + t * 1.6 : t < 0.16 ? 0.17 : t < 0.3 ? 0.17 + (t - 0.16) * 2.2 : t < 0.85 ? 0.48 + (t - 0.3) * 0.04 : 0.5 - (t - 0.85) * 0.5;
  for (let j = 0; j < h; j++) { const t = j / (h - 1), hw = w * prof(t), off = Math.round(slump * t * t), x0 = Math.round(cx - hw + off), x1 = Math.round(cx + hw + off);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - hw + off)) / (2 * hw); let tn = b + cylTone(u) * 0.8;
      if (t < 0.1) tn = b + (u > 0.5 ? 1 : 0) + (j === 0 ? 1 : 0); else if (t < 0.16) tn = b - 2 + (u > 0.6 ? 1 : 0);
      if (j === h - 1) tn -= 1; img.px(x, y0 + j, idx(R, tn)); } }
  // the creases: three lines fanning down from the tie, the shade side darker
  const tieY = y0 + Math.round(h * 0.13);
  for (const [dx, len] of [[-0.3, 0.45], [0.05, 0.6], [0.32, 0.4]]) for (let k = 2; k < h * len; k++) { const x = Math.round(cx + dx * w * Math.min(1, k / (h * 0.5)) + slump * ((k + tieY - y0) / h) ** 2), y = tieY + k; if (img.a(x, y)) img.px(x, y, idx(R, b - 1)); }
  for (let x = Math.round(cx - w * 0.2) - 1; x <= Math.round(cx + w * 0.2); x++) img.px(x, tieY, o.tie ?? RB[1]);
  for (let x = Math.round(cx - w * 0.2); x <= Math.round(cx + w * 0.2); x += 2) img.px(x, tieY, o.tie2 ?? RB[2]);
  return img; }
// a round log lying along the picture: banded top to bottom (lit top, dark belly), bark fissures in long runs, rounded ends, a knot or two
export function logL(img, x, y, w, h, R, b, o = {}) { const seed = o.seed ?? 1;
  for (let i = 0; i < w; i++) { const e = Math.min(i, w - 1 - i), cut = e === 0 ? 1 : 0; for (let j = cut; j < h - cut; j++) { const v = (j + 0.5) / h; let t = b + (v < 0.22 ? 1 : v < 0.5 ? 0 : v < 0.8 ? -1 : -2) + (i === w - 1 ? 1 : 0);
      if (j > 0 && j < h - 1 && H(Math.floor((i + seed * 5) / 5), j, seed) > 0.78) t -= 1; img.px(x + i, y + j, idx(R, t)); } }
  for (const kx of o.knots || []) { img.px(x + kx, y + 1, idx(R, b - 2)); img.px(x + kx + 1, y + 1, idx(R, b - 1)); img.px(x + kx, y + 2, idx(R, b - 1)); img.px(x + kx + 1, y, idx(R, b + 1)); }
  return img; }
