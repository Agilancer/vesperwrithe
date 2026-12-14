// The Drowned Aqueduct's prop kit: wet grey-blue stone, moss, lime crust, rust, black oak, and water as flat bands and threads.
// One light, upper right: tops +2, east faces +1, west faces and feet -1. Master ramps only. Water is never one flat blue.
import { Img, Shape, render, outline, chainV, chainS, cord, planks, idx, hash, block, cylTone, flame, E, Z, HP, up, dn } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, chainV, chainS, cord, planks, idx, hash, block, cylTone, flame, E, Z, HP, up, dn };

export const St = E.stone, DP = E.deep, GR = E.grass, LF = E.leaf, WA = E.water, GL = E.glass, MS = E.mist, IC = E.ice, WX = E.wax,
  MB = E.marble, WD = E.wood, BK = E.bark, I = E.iron, RS = Z.rust, BZ = E.bronze, VG = E.verdigris, EA = E.earth, DT = Z.dirt, RG = Z.ragB,
  GB = Z.gambeson, FL = E.flame, HR = E.hall;
export const OL = St[0];
export const done = (img, o) => outline(img, OL, o);
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ba = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
export const fl = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });
// a part-map prop: fn(sh) draws the silhouette parts, parts renders them, ex(img, sh) paints details; then the outline
export function mk(w, h, fn, parts, ex, o) { const img = new Img(w, h), sh = new Shape(w, h); fn(sh); render(img, sh, parts); if (ex) ex(img, sh); return done(img, o); }

// moss along the lit top of whatever is drawn in x0..x1: a short cap, in runs of columns, never speckle
export function moss(img, x0, x1, y0 = 0, y1 = img.h - 1, rows = 2, seed = 1, dens = 0.75) {
  for (let x = x0; x <= x1; x++) { if (hash(x >> 1, seed, 5) > dens) continue; let y = y0; while (y <= y1 && !img.a(x, y)) y++; if (y > y1) continue;
    const r = rows + (hash(x >> 2, seed, 9) > 0.6 ? 1 : 0);
    for (let j = 0; j < r; j++) if (img.a(x, y + j)) img.px(x, y + j, j === 0 ? GR[4] : j === r - 1 && r > 2 ? GR[2] : GR[3]); } }
// a moss patch on a face: a clump (not noise) of an ellipse
export function mossBlob(img, cx, cy0, rx, ry, seed = 1) {
  for (let y = Math.floor(cy0 - ry); y <= cy0 + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy0) / ry; if (u * u + v * v > 1 || !img.a(x, y)) continue;
    const e = u * u + v * v; img.px(x, y, e > 0.62 ? GR[2] : (u > 0.1 && v < 0.2 ? GR[4] : GR[3])); } }
// a bead of water: two px
export const bead = (img, x, y) => { img.px(x, y, IC[5]); img.px(x, y + 1, IC[4]); };
// a falling thread: a clean column, lit on its right, with short breaks
export function thread(img, x, y0, y1, o = {}) { const w = o.w ?? 2, seg = o.seg ?? 6, gap = o.gap ?? 2;
  for (let y = y0, k = 0; y <= y1; y++, k++) { if (k % (seg + gap) >= seg) continue; for (let i = 0; i < w; i++) img.px(x + i, y, i === w - 1 ? IC[5] : IC[3]); } }
// water seen as flat bands from x0..x1, top row y: a pale lip, a glint row broken into short runs, then mid, dark
export function water(img, x0, x1, y, h, seed = 1, o = {}) {
  for (let x = x0; x <= x1; x++) for (let j = 0; j < h; j++) { let c = j === 0 ? IC[4] : j === 1 ? IC[3] : j < h - 1 ? IC[2] : IC[1]; if (h > 5 && j > h - 3) c = WA[3]; if (o.dark) c = j === 0 ? IC[3] : j < h - 1 ? IC[1] : WA[2]; img.px(x, y + j, c); }
  const n = Math.max(1, ((x1 - x0) / 9) | 0);
  for (let k = 0; k < n; k++) { const gx = x0 + 2 + Math.floor(hash(k, seed, 2) * Math.max(1, x1 - x0 - 8)), len = 3 + Math.floor(hash(k, seed, 3) * 4); for (let i = 0; i < len; i++) img.px(gx + i, y + (h > 3 ? 1 + (k % 2) * 2 : 0), IC[5]); } }
// wet darkening: everything below row y0 in x0..x1 one tone down (a tide mark), with a crisp line
export function tide(img, x0, x1, y0, y1 = img.h - 1) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (img.a(x, y)) img.px(x, y, dn(img.get(x, y), y === y0 ? 0 : 1)); }
// ashlar in 8 px courses, blocks 11..19 long, a lit top edge and a dark joint; wet darker low
export function ashlar(img, x, y, w, h, o = {}) { const ch = o.ch ?? 8, b = o.b ?? 3, seed = o.seed ?? 1;
  for (let c = 0, yy = 0; yy < h; c++, yy += ch) { const hh = Math.min(ch, h - yy); let xx = -Math.floor(hash(c, seed) * 14);
    while (xx < w) { const ww = 11 + Math.floor(hash(c + xx, seed, 4) * 9), tone = b + (hash(xx, c, seed) > 0.7 ? 1 : hash(xx, c, seed) < 0.25 ? -1 : 0);
      for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) { const X = xx + i; if (X < 0 || X >= w) continue; let t = tone; if (j === hh - 1 || i === 0) t = b - 2; else if (j === 0) t = tone + 1; else if (i === ww - 1) t = tone - 1; img.px(x + X, y + yy + j, idx(o.R || St, t)); }
      xx += ww; } } return img; }
// a vertical post / column, banded across its width, lit east
export function postV(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + (w > 1 ? cylTone((i + 0.5) / w) : 0) + (o.grain ? o.grain(i, j) : 0); if (j === 0) t += 1; if (j === h - 1) t -= 1; img.px(x + i, y + j, idx(R, t)); } }
// a horizontal beam / pipe, banded top to bottom, lit on top
export function beamH(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) { const v = (j + 0.5) / h, t = b + (h > 1 ? (v < 0.18 ? 1 : v < 0.45 ? 2 : v < 0.65 ? 1 : v < 0.88 ? 0 : -1) : 0); for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, t + (o.grain ? o.grain(i, j) : 0) + (i === w - 1 && o.end ? 1 : 0))); } }
// black oak boards, grain along the board, dark seam between
export function oak(img, x, y, w, h, b = 2, o = {}) { const bs = o.bs ?? 5, vert = o.vert !== false, seed = o.seed ?? 1, R = o.R || WD;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = vert ? i : j, v = vert ? j : i, k = Math.floor(u / bs), pu = u - k * bs; let t = b + (hash(k, seed, 3) > 0.5 ? 0 : 1) - 1;
    if (pu === 0) t -= 2; else if (pu === 1) t += 1; if (vert ? j === 0 : i === 0) t += 1; const g = Math.floor(v / 7 + hash(k, seed, 9) * 5); if (hash(k, g, seed + 5) > 0.82 && pu > 1) t -= 1;
    img.px(x + i, y + j, idx(R, t)); } }
// a pole from p0 to p1, w wide, lit on the upper-right side
export function rod(img, x0, y0, x1, y1, R = WD, b = 3, w = 2) { const L = Math.hypot(x1 - x0, y1 - y0) || 1, n = Math.ceil(L * 1.5), ux = (x1 - x0) / L, uy = (y1 - y0) / L; let nx = -uy, ny = ux; if (nx - ny < 0) { nx = -nx; ny = -ny; }
  for (let s = 0; s <= n; s++) { const x = x0 + ux * L * s / n, y = y0 + uy * L * s / n; for (let k = 0; k < w; k++) { const o = k - (w - 1) / 2; img.px(Math.round(x + nx * o), Math.round(y + ny * o), idx(R, b + (k === w - 1 ? 1 : k === 0 && w > 1 ? -1 : 0))); } } }
// a ring face-on: lit on its upper right, dark on its lower left
export function ringF(img, cx, cy0, r, R = I, b = 3, t = 1) { for (let y = Math.floor(cy0 - r - 1); y <= Math.ceil(cy0 + r + 1); y++) for (let x = Math.floor(cx - r - 1); x <= Math.ceil(cx + r + 1); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy0); if (d > r || d < r - t) continue; const l = ((x + 0.5 - cx) - (y + 0.5 - cy0)) / (d * 1.41 + 0.01); img.px(x, y, idx(R, b + (l > 0.4 ? 2 : l > -0.2 ? 1 : -1))); } }
export const rivets = (img, pts, R = I) => { for (const [x, y] of pts) { img.px(x, y, R[5]); img.px(x + 1, y + 1, R[1]); } };
// a blade of reed or sedge: tapers from 2 px to 1, curves over by `lean`
export function blade(img, x, yb, h, lean = 0, b = 3, R = GR) { for (let j = 0; j < h; j++) { const t = j / h, xo = Math.round(lean * t * t), y = yb - 1 - j; if (t < 0.55) img.px(x + xo - 1, y, R[Math.max(0, b - 1)]); img.px(x + xo, y, R[b + (t > 0.7 ? 1 : 0)]); if (t < 0.3) img.px(x + xo + 1, y, R[b + 1]); } }
// rust: weeping streaks down iron (a few columns of runs, darker at the foot), never a round blot
export function rust(img, x, y, w, h, seed = 1) { for (let i = 0; i < w; i++) { if (hash(i >> 1, seed, 3) > 0.62) continue; const len = Math.max(2, Math.floor(h * (0.35 + hash(i, seed, 4) * 0.65)));
  for (let j = 0; j < len; j++) if (img.a(x + i, y + j)) img.px(x + i, y + j, j < 2 ? RS[2] : RS[1]); } }
// lime crust: short ledges of pale crust on a face, in rows three apart (never speckle)
export function lime(img, x0, x1, y0, y1, seed = 1) { for (let y = y0; y <= y1; y += 3) { let x = x0 + Math.floor(hash(y, seed, 1) * 4); while (x < x1) { const len = 3 + Math.floor(hash(x, y, seed) * 3); if (hash(x, y, seed + 2) > 0.4) for (let i = 0; i < len; i++) if (img.a(x + i, y) && x + i <= x1) img.px(x + i, y, MB[i === len - 1 ? 4 : 5]); x += len + 2 + Math.floor(hash(x, y, 9) * 5); } } }
// a rope coil run: rope along a polyline, two tones, lit on top
export const rope = (img, x0, y0, x1, y1, R = RG, b = 2, sag = 0) => cord(img, x0, y0, x1, y1, R, b, sag);
export function iw(img, x, y, c) { img.px(x, y, c); }
