// The Ossuary Catacombs FLOOR-prop kit (the FLOOR builder's helpers for the sf_ pieces; the WALL builder keeps its own in _scenery_kit2.mjs).
// The look (docs/briefs/art-ossuary.md): galleries cut by pick into soft golden-brown TUFA; the monks' BONE rebuilt into furniture and
// architecture; terracotta and bronze OIL LAMPS (ENV.flame only at the wick); marble closing slabs and broken sarcophagi; oak gear of the
// diggers (fossores) and painters. One light from the UPPER RIGHT: tops +2 (+1 on soft tufa), right faces +1, left faces and feet -1, hard
// bands. Outline ink ZOMBIE.dirt[0], selective. Texture in 2..4 px clusters placed with intent (where the pick bit, where oil dripped,
// where knees and hands wore), never single-pixel noise. Bone and tufa are held DOWN (Straker: mean 57, p90 97; a body here keeps its
// mean <= 80 and p90 <= 130): the ivory step only on lit crowns. Master ramps only (ENV, ZOMBIE, HERO).
import { Img, Shape, render, outline, idx, hash, cylTone, E, Z, lerp } from '../deco/_brush.mjs';
import { vnoise } from '../px.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, E, Z, lerp };

export const DP = E.deep, ST = E.stone, I = E.iron, WD = E.wood, BK = E.bark, BZ = E.bronze, VG = E.verdigris, LS = E.lampstone, LM = E.limeH,
  CRM = E.creamH, MB = E.marble, HL = E.hall, FS = E.firestone, FL = E.flame, WT = E.water, MS = E.mist, CPP = E.carpetPool, EA = E.earth;
export const TF = Z.fleshC, DT = Z.dirt, BN = Z.bone, GB = Z.gambeson, AS = Z.fleshB, RU = Z.rust, BT = Z.boot, RB = Z.ragB, RG = Z.rag, SH = Z.shroud;
// TUFA, the soft golden-brown rock of the galleries, as one ramp: dirt gap, fleshC shade, lampstone body and light, fleshC crowns
export const TU = [DT[1], TF[1], LS[3], LS[4], TF[3], TF[4]];
// BONE as the monks left it, held down: a plum gap, the old-ivory gambeson steps for shade and body, fleshC's warm tan as the light
// (130, never over the yardstick's p90) and the ivory crown on lit knuckles only
export const OB = [DT[1], GB[0], GB[1], TF[3], GB[3]];
// terracotta of the lamps and jars: boot browns, a rust light on the crown
export const CL = [BT[0], BT[1], BT[2], BT[3], BT[4], RU[3]];
export const OL = DT[0];
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));

// a floor prop: fn(img) paints (keep 1 px free at the left, right and top for the outline; the foot is the last row) and may return a
// list of flame points [[x, y]] (the hot core of a flame at a wick) for the engine's light patch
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
// paint a little grid: rows of characters, pal maps a char to a colour ('.' and ' ' are empty)
export const grid = (img, x, y, rows, pal) => rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c !== undefined) img.px(x + i, y + j, c); } });

// ---------------------------------------------------------------- tufa
// a block of pick-tooled tufa: soft eased arrises (top corners cut, the top a soft +1 and the next row +1 over the lit two thirds), the
// porous rock mottled in big soft patches (6..10 px, a step up or down), the pick's gouges in bands (each gouge a dark groove 4..5 long
// with its lit far wall beside it, all of a band falling the same way, the next band the other way: the fossor swung from both sides),
// and a few pores (a 2 px pit with a lit lip). o.R / o.b the ramp and body; o.band the band pitch; o.pick false for a smoothed face
export function tufa(img, x, y, w, h, o = {}) { const R = o.R || TU, b = o.b ?? 2, seed = o.seed ?? 1, ease = o.round !== false;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    if (ease && j === 0 && (i === 0 || i === w - 1) && w > 3) continue;
    const m = vnoise((x + i) / 7 + seed * 3.1, (y + j) / 4.5, seed + 9);
    let t = b + (m > 0.72 ? 1 : m < 0.26 ? -1 : 0) * (o.mottle === false ? 0 : 1); if (j === 0) t = b + (o.hi ?? 1); else if (j === 1 && h > 4 && i > w * 0.3) t = Math.max(t, b + 1);
    if (i === w - 1 && j > 0) t += 1; else if (i === 0 && j > 0) t -= 1; if (j === h - 1 && h > 2) t = Math.min(t, b) - 1;
    img.px(x + i, y + j, idx(R, t)); }
  const band = o.band ?? 6;
  if (o.pick !== false && h > 6 && w > 6) for (let j0 = 2, k = 0; j0 < h - 3; j0 += band, k++) { const dir = (k + seed) % 2 ? 1 : -1; let i = 1 + Math.floor(H(j0, seed, 3) * 3);
    while (i < w - 3) { const len = 3 + Math.floor(H(i, j0, seed + 2) * 3); if (H(i, j0, seed + 1) > 0.22) for (let s = 0; s < len; s++) { const X = x + i + (dir > 0 ? s : len - 1 - s) * 1, Y = y + j0 + s; if (Y >= y + h - 1 || X >= x + w - 1 || X <= x) continue; if (!img.a(X, Y)) continue; img.px(X, Y, idx(R, b - 1)); if (img.a(X + 1, Y) && X + 1 < x + w - 1) img.px(X + 1, Y, idx(R, b + (s === 0 ? 1 : 0))); }
      i += 3 + Math.floor(H(i, j0, seed + 4) * 3); } }
  if (o.pores !== false) for (let k = 0; k < Math.floor(w * h / 160); k++) { const px = x + 2 + Math.floor(H(k, 1, seed + 5) * (w - 5)), py = y + 2 + Math.floor(H(k, 2, seed + 5) * (h - 5)); if (img.a(px, py) && img.a(px + 1, py)) { img.px(px, py, idx(R, b - 2)); img.px(px + 1, py, idx(R, b - 1)); img.px(px + 1, py + 1, idx(R, b + 1)); } }
  return img; }

// a heap of lumps (Voronoi cells cs across) on a foot yb: prof(u) -> 0..1 height; R / b its ramp and tone
export function heap(img, x, yb, w, h, R, b, o = {}) { const cs = o.cs ?? 5, seed = o.seed ?? 1, prof = o.prof || ((u) => Math.pow(Math.sin(u * Math.PI), 0.75));
  const cell = (px, py) => { const gx = Math.floor(px / cs), gy = Math.floor(py / cs); let d1 = 9, d2 = 9, bxx = 0, byy = 0, bh = 0; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const ccx = gx + a, ccy = gy + c, ox = (ccx + H(ccx, ccy, seed)) * cs, oy = (ccy + H(ccx, ccy, seed + 1)) * cs, d = Math.hypot(px - ox, py - oy) / cs; if (d < d1) { d2 = d1; d1 = d; bxx = ox; byy = oy; bh = H(ccx, ccy, seed + 2); } else if (d < d2) d2 = d; } return { d1, d2, bxx, byy, bh }; };
  const tops = [];
  for (let i = 0; i < w; i++) { const t = Math.round(h * prof((i + 0.5) / w)); tops.push(t); for (let j = 0; j < t; j++) { const X = x + i, Y = yb - t + j, c = cell(i + 100, Y + 100), lx = (i + 100 - c.bxx) / cs, ly = (Y + 100 - c.byy) / cs; let tn = b + (c.bh < 0.28 ? -1 : c.bh > 0.76 ? 1 : 0);
      const lit = lx * 0.6 - ly * 0.8; if (lit > 0.4) tn += 1; else if (lit < -0.45) tn -= 1; if (c.d2 - c.d1 < 0.2) tn -= 1; if (j === 0 && !o.softTop) tn += 1;
      img.px(X, Y, idx(R, tn)); } }
  return tops; }

// ---------------------------------------------------------------- bone
const LX = 0.6, LY = -0.8;
// a long bone (femur, tibia, humerus) from (x0, y0) to (x1, y1): a shaft swelling to knuckled ends (o.cond: the second end splits
// into two condyles), shaded by its normal against the light from the upper right; ivory only on the lit crown of the knuckles.
// o.w shaft half-width (1.1: 3 px), o.e knuckle half-width
export function longBone(img, x0, y0, x1, y1, o = {}) { const R = o.R || OB, b = o.b ?? 2, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const rs = o.w ?? 1.05, re = o.e ?? 1.9, crown = o.crown !== false;
  const X0 = Math.floor(Math.min(x0, x1) - re - 1), X1 = Math.ceil(Math.max(x0, x1) + re + 1), Y0 = Math.floor(Math.min(y0, y1) - re - 1), Y1 = Math.ceil(Math.max(y0, y1) + re + 1);
  for (let py = Y0; py <= Y1; py++) for (let px = X0; px <= X1; px++) { const qx = px + 0.5 - x0, qy = py + 0.5 - y0, s = qx * ux + qy * uy, d = qx * nx + qy * ny;
    let r, gx, gy; const e = Math.min(s, L - s);
    if (s < 0 || s > L) { const ex = s < 0 ? 0 : L; const dd = Math.hypot(s - ex, d); if (dd > re) continue; r = re; gx = (s - ex) / (dd || 1); gy = d / (dd || 1); if (o.cond && s > L && Math.abs(d) < 0.55 && s - L > re * 0.35) continue; }
    else { const k = Math.max(0, 1 - e / (re * 1.7)); r = rs + (re - rs) * k * k * (3 - 2 * k); if (Math.abs(d) > r) continue; gx = 0; gy = d / r; }
    const vx = gx * ux + gy * nx, vy = gx * uy + gy * ny, lit = vx * LX + vy * LY, knuck = e < re * 1.2 || s < 0 || s > L;
    let t = b + (lit > 0.15 ? 1 : lit < -0.5 ? -1 : 0); if (crown && knuck && lit > 0.75) t = b + 2;
    img.px(px, py, idx(R, t)); }
  return img; }

// the knuckle end of a long bone seen end-on, for stacks and shelves of sorted bones (k: 0 femur condyles, 1 a ball head, 2 a tibia
// plateau, 3 a small humerus end, 4 a split shaft): l lit, b body, s shade, h hollow
const ENDS = [
  ['.bl.lc', 'sbllbl', 'sbbbll', '.ssbb.'],
  ['.bllc', 'sblll', 'sbbll', '.ssb.'],
  ['bblllc', 'sbbbbl', '.ssbs.'],
  ['.blc', 'sbll', '.sb.'],
  ['.lc.', 'shbl', 'sbb.'],
];
export const endW = (k) => ENDS[k % ENDS.length][0].length, endH = (k) => ENDS[k % ENDS.length].length;
export function boneEnd(img, x, y, k = 0, o = {}) { const R = o.R || OB, b = o.b ?? 2; grid(img, x, y, ENDS[k % ENDS.length], { h: R[0], s: idx(R, b - 1), b: idx(R, b), l: idx(R, b + 1), c: idx(R, b + (o.crown === false ? 1 : 2)) }); }
// a vertebra strung through its canal, from the front: a round body with a transverse wing each side (5 x 3)
export function vertebra(img, x, y, o = {}) { const R = o.R || OB, b = o.b ?? 2; grid(img, x, y, o.small ? ['.lc', 'sbl', '.s.'] : ['.blc.', 'sbbls', '.ss.'], { s: idx(R, b - 1), b: idx(R, b), l: idx(R, b + 1), c: idx(R, b + 2) }); }
// a rib: a thin curved bone, from (x0, y0) bowing by `bow` toward (x1, y1)
export function rib(img, x0, y0, x1, y1, bow = 3, o = {}) { const R = o.R || OB, b = o.b ?? 2, n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2);
  for (let i = 0; i <= n; i++) { const t = i / n, x = lerp(x0, x1, t), y = lerp(y0, y1, t) - Math.sin(t * Math.PI) * bow; img.px(Math.round(x), Math.round(y), idx(R, b + 1)); img.px(Math.round(x), Math.round(y) + 1, idx(R, b - (t > 0.5 ? 1 : 0))); } }

// ---------------------------------------------------------------- clay and bronze
// a terracotta oil lamp side-on, its nozzle to the right (dir 1) or left (-1): a lens body with a sunk discus and filling hole, a ring
// handle at the back, a base ring, the nozzle with its wick hole black with soot. cx the body's middle, yb its foot. Returns the wick
// point [x, y] (the flame stands on it). o.R / o.b the clay; o.lit false leaves the wick cold
export function clayLamp(img, cx, yb, o = {}) { const R = o.R || CL, b = o.b ?? 3, d = o.dir ?? 1, X = (i) => cx + i * d, rows = o.big ? [[-2, 2], [-4, 4], [-4, 4], [-3, 3]] : [[-2, 1], [-3, 3], [-3, 3], [-2, 2]];
  const top = yb - rows.length;
  rows.forEach(([a, z], j) => { for (let i = a; i <= z; i++) { const u = (i - a) / Math.max(1, z - a), side = d > 0 ? u : 1 - u; let t = b + (side > 0.7 ? 1 : side < 0.25 ? -1 : 0); if (j === 0) t += 1; if (j === rows.length - 1) t -= 1; img.px(X(i), top + j, idx(R, t)); } });
  img.px(X(0), top, R[0]); img.px(X(-1), top, idx(R, b - 1));                                                  // the filling hole in the discus
  const n = rows[1][1] + 1; for (let i = n; i < n + 3; i++) { img.px(X(i), top + 1, idx(R, b + (i === n + 2 ? 0 : 1))); img.px(X(i), top + 2, idx(R, b - (i === n + 2 ? 1 : 0))); }   // the nozzle
  const wx = X(n + 1); img.px(wx, top + 1, DP[0]); img.px(X(n + 2), top + 1, DT[1]);                        // the wick hole, its lip sooted
  const hx = X(rows[1][0] - 1); img.px(hx, top, idx(R, b - 1)); img.px(X(rows[1][0] - 2), top + 1, idx(R, b - 1)); img.px(hx, top + 2, idx(R, b - 2)); img.px(X(rows[1][0] - 2), top, idx(R, b));   // the ring handle
  return [wx, top]; }
// a wick flame: a small tongue of ENV.flame standing on (x, y), h tall (3..5), leaning off the light; nothing round it
export function wick(img, x, y, h = 4) { const P = [[0, 0, 1], [0, -1, 3], [1, -1, 2], [0, -2, 4], [-1, -1, 2], [0, -3, 3], [0, -4, 2]]; for (const [i, j, c] of P) if (-j < h) img.px(x + i, y - 1 + j, FL[c]); return [x, y - 2]; }

// ---------------------------------------------------------------- timber, cord, withy
// a squared timber standing: right face lit, left arris dark, grain in runs of 3..7 px along it
export function post(img, x, y, w, h, R, b, o = {}) { const seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (i === 0 && w > 1) t -= 1; else if (i === w - 1 && w > 2) t += 1; if (j === 0 && o.top !== false) t += 1; if (j === h - 1 && o.foot) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  if (w >= 3) for (let i = 1; i < w - 1; i++) { let j = 1 + Math.floor(H(i, seed, 3) * 6); while (j < h - 1) { const len = 3 + Math.floor(H(i, j, seed) * 5); if (H(j, i, seed + 1) > 0.5) for (let k = 0; k < len && j + k < h - 1; k++) img.px(x + i, y + j + k, idx(R, b - 1)); j += len + 4 + Math.floor(H(i, j, seed + 2) * 9); } }
  return img; }
// a squared timber lying: top lit, foot dark, right end +1, grain in runs of 4..9 px along it
export function beam(img, x, y, w, h, R, b, o = {}) { const seed = o.seed ?? 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += h > 2 ? (o.hi ?? 2) : 1; else if (j === h - 1 && h > 2) t -= 1; if (i === w - 1 && j > 0 && o.end !== false) t += 1; else if (i === 0 && j > 0 && o.end !== false) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  if (h >= 3) for (let j = 1; j < h - 1; j++) { let i = 1 + Math.floor(H(j, seed, 5) * 6); while (i < w - 1) { const len = 4 + Math.floor(H(i, j, seed) * 6); if (H(j, i, seed + 3) > 0.45) for (let k = 0; k < len && i + k < w - 1; k++) img.px(x + i + k, y + j, idx(R, b - 1)); i += len + 4 + Math.floor(H(i, j, seed + 4) * 9); } }
  return img; }
// a round pole between two points, w thick (1..3), lit on its upper right
export function pole(img, x0, y0, x1, y1, R, b, w = 2) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2) + 1, flat = Math.abs(x1 - x0) > Math.abs(y1 - y0);
  for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n);
    for (let i = 0; i < w; i++) { const t = b + (w === 1 ? 0 : flat ? (i === 0 ? 1 : i === w - 1 ? -1 : 0) : (i === w - 1 ? 1 : i === 0 ? -1 : 0)); img.px(flat ? x : x + i, flat ? y + i : y, idx(R, t)); } } return img; }
// a cord: one px, twisted (two tones every 2 px), optional sag
export function cord(img, x0, y0, x1, y1, R, b = 2, sag = 0) { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5)); for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag); img.px(x, y, idx(R, b + ((Math.floor(i / 3)) % 2))); } return img; }
// a lashing: three turns of cord round a joint at (x, y), w wide, lit on the right
export function lash(img, x, y, w, R = RB, b = 2) { for (let k = 0; k < 3; k++) for (let i = 0; i < w; i++) img.px(x + i, y + k, idx(R, b + (i >= w - 2 ? 1 : 0) - (k === 2 ? 1 : 0))); }
// withy weave: courses 2 rows tall of short rounded beads (each where a weaver passes over a stake: a dark tuck, a lit back, a shaded
// belly), the beads of the next course offset half a pitch; banded round across the width. R / b the withy; o.prof(v) -> inset in px
// down the height (a tapering basket); o.rim false for no lit rim rod
const WEAVE = ['dllb', 'dbss'], WT_ = { d: -2, s: -1, b: 0, l: 1 };
export function withy(img, x, y, w, h, R, b, o = {}) { const prof = o.prof || (() => 0), rim = o.rim !== false ? 2 : 0;
  for (let j = 0; j < h; j++) { const inset = Math.round(prof(j / Math.max(1, h - 1))), x0 = x + inset, ww = w - inset * 2, c = (j - rim) >> 1, r = (j - rim) & 1;
    for (let i = 0; i < ww; i++) { const u = (i + 0.5) / ww, p = ((i + (c % 2) * 2) % 4 + 4) % 4;
      let t = b + Math.round(cylTone(u) * 0.7) + WT_[WEAVE[r][p]];
      if (j < rim) t = b + (j === 0 ? 1 : 0) + (u > 0.6 ? 1 : u < 0.2 ? -1 : 0); if (j === h - 1) t = b - 2;
      img.px(x0 + i, y + j, idx(R, t)); } }
  return img; }

// ---------------------------------------------------------------- stone and water
// a dressed block: box-lit, chisel tooling in 2 px strokes, chips (2 x 2 bites) at given corners
export function stone(img, x, y, w, h, R, b, o = {}) { const seed = o.seed ?? 4;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1) t += 1; if (j === h - 1) t -= 1; else if (i === 0) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  if (o.tool) for (let j = 2; j < h - 2; j += 2) for (let i = 2; i < w - 3; i += 1) { const q = H(Math.floor((i + j) / 3), j, seed); if (q > 0.9) { img.px(x + i, y + j, idx(R, b - 1)); img.px(x + i + 1, y + j, idx(R, b - 1)); i += 4; } }
  for (const [cx, cyy] of o.chips || []) for (let a = 0; a < 2; a++) for (let c = 0; c < 2; c++) img.px(x + cx + a, y + cyy + c, 0);
  return img; }
// still water lying level from x to x + w at row y: one sheen row (mist) in runs, then the dark body, `h` rows
export function water(img, x, y, w, h = 2, seed = 1) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, j === 0 ? WT[2] : WT[1]);
  for (let s = 1; s < w - 3; s += 7 + Math.floor(H(s, 2, seed) * 4)) { const n = 2 + Math.floor(H(s, 3, seed) * 3); for (let i = 0; i < n && s + i < w - 1; i++) img.px(x + s + i, y, MS[i === 1 ? 2 : 1]); } }
// soot licked up a face: a tapering tongue of deep over what is painted, from (x, y) up `h` rows
export function soot(img, x, y, w, h, c = DP[1]) { for (let j = 0; j < h; j++) { const hw = Math.max(0, (w / 2) * (1 - j / h)); for (let i = Math.round(-hw); i < Math.round(hw); i++) on(img, x + i, y - j, c); } }
// a damp or oil stain: an irregular blob of a darker step over what is painted (clusters, not noise)
export function stain(img, x, y, w, h, fn, seed = 3) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w * 2 - 1, v = (j + 0.5) / h * 2 - 1, r = 1 - 0.25 * H(i >> 1, j >> 1, seed); if (u * u + v * v < r) { const X = x + i, Y = y + j; if (img.a(X, Y)) img.px(X, Y, fn(img.get(X, Y))); } } }
// a ramp-step function for stain(): the colour one step down its own master ramp
const ALL = [TU, OB, CL, DP, ST, I, WD, BK, BZ, VG, LS, LM, CRM, MB, HL, FS, TF, DT, BN, GB, AS, RU, BT, RB, RG, SH, EA, CPP];
const LOOK = new Map(); for (const R of ALL) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
export const down = (c, d = 1) => { const e = LOOK.get(c); return e ? idx(e[0], e[1] - d) : c; };
