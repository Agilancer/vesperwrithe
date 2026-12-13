// The Cloister's parallax / bgobj kit: the Keep's strip kit (wrapping canvas, 8 px ashlar, rings, shafts) plus what only a marble garden court needs:
// a lighting map that knows every ramp (so pools of candle light and moon fall on leaves and water too), marble veins, foil openings (trefoil, quatrefoil,
// sexfoil), cypress / yew / willow crowns, ivy, wisteria racemes, robed statues, balusters, water, the moon. Master ramps only; one light, upper right.
import * as K from '../keep/_parallax_kit.mjs';
import { ENV as E, ZOMBIE as Z, HERO as HP } from '../palette.mjs';
export * from '../keep/_parallax_kit.mjs';
const { W, hash, cl, at } = K;
export const Gs = E.grass, Lf = E.leaf, Bk = E.bark, Vd = E.verdigris, PO = E.pool, Wt = E.water, GV = E.glassV, Mo = E.moon, Wx2 = E.wax;

// ---- light: every ramp knows its neighbours
const WH = new Map(); for (const T of [E, Z, HP]) for (const R of Object.values(T)) if (Array.isArray(R)) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
export const lit = (c, d) => { const w = WH.get(c); if (!w) return c; return w[0][cl(w[1] + d, 0, w[0].length - 1)]; };
const MB = new Set(E.marble);
export const isMarble = (c) => MB.has(c);
export class Tx extends K.Tx {
  lay(L, o = {}) { const dx = o.dx ?? -2, dy = o.dy ?? 2, d = o.d ?? 1; const m = (x) => ((x % W) + W) % W;
    if (d) for (let y = 0; y < this.h; y++) for (let x = 0; x < W; x++) { if (!(L.d[y * W + x] >>> 24)) continue; const X = m(x + dx), Y = y + dy; if (Y < 0 || Y >= this.h) continue; if (L.d[Y * W + X] >>> 24) continue; const c = this.d[Y * W + X]; if (c >>> 24) this.d[Y * W + X] = lit(c, -d); }
    for (let i = 0; i < L.d.length; i++) if (L.d[i] >>> 24) this.d[i] = L.d[i]; return this; }
}
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
const bayer = (x, y) => BAY[((y & 3) << 2) | (x & 3)];
export function pool(T, cx, cy, rx, ry, steps = 3, o = {}) { T.map(cx - rx, cy - ry, cx + rx + 1, cy + ry + 1, (c, x, y) => { let d = Math.hypot((x + 0.5 - cx) / rx, (y + 0.5 - cy) / ry); if (o.under && y > cy) d *= 1 + (y - cy) / ry * 0.35; if (d >= 1) return c;
  const t = (1 - d) * steps + (bayer(x, y) - 0.5) * (o.dither ?? 0.9), k = Math.floor(t + 0.001); return k <= 0 ? c : lit(c, Math.min(steps, k) * (o.up ?? 1)); }); }
export const shade = (T, x0, y0, x1, y1, d = 1, mask) => T.map(x0, y0, x1, y1, (c, x, y) => (mask && !mask(x, y) ? c : lit(c, -d)));
export const sink = (T, y0, y1, steps, fromTop = true) => { for (let k = 0; k < steps; k++) { const h = Math.round((y1 - y0) / (steps * 2.4) * (steps - k)); const ya = fromTop ? y0 : y1 - h; T.map(0, ya, W, ya + h, (c, x, y) => (bayer(x, y) < 0.5 || k === steps - 1 ? lit(c, -1) : c)); } };
export const mod = (x) => ((Math.floor(x) % W) + W) % W;

// ---- marble: veins are thin wandering lines, 8 to 24 px long, one tone off the stone they cross
export function veins(T, x0, y0, x1, y1, o = {}) { const sd = o.seed || 1, n = o.n ?? Math.round((x1 - x0) * (y1 - y0) / 700), d = o.d ?? -1;
  for (let k = 0; k < n; k++) { let x = x0 + hash(k, 1, sd) * (x1 - x0), y = y0 + hash(k, 2, sd) * (y1 - y0); const len = 8 + Math.floor(hash(k, 3, sd) * 18), sl = (hash(k, 4, sd) < 0.5 ? -1 : 1) * (0.25 + hash(k, 5, sd) * 0.5), dd = hash(k, 6, sd) < 0.25 ? -d : d;
    for (let i = 0; i < len; i++) { x += 1; y += sl + Math.sin(i * 0.7 + k) * 0.25; const X = Math.round(x), Y = Math.round(y); if (X < x0 || X >= x1 || Y < y0 || Y >= y1) continue; const c = T.get(X, Y); if (c >>> 24 && isMarble(c)) T.px(X, Y, lit(c, dd)); } } }
export function marble(T, x0, y0, x1, y1, base, o = {}) { K.ashlar(T, x0, y0, x1, y1, o.R || E.marble, base, { ws: [16, 24, 32, 24, 40], ...o }); veins(T, x0, y0, x1, y1, { seed: (o.seed || 1) + 40, n: o.vn }); }
// a flat wash of one ramp tone with a lit top / dark bottom rim for a predicate region (ledges, mouldings)
export const rimmed = (T, pred, x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!pred(x, y)) continue; let c = fn(x, y); if (c === null || c === undefined) continue; const up = !pred(x, y - 1), rt = !pred(x + 1, y), dn = !pred(x, y + 1), lf = !pred(x - 1, y); if (up || rt) c = lit(c, 1); else if (dn || lf) c = lit(c, -1); T.px(x, y, c); } };

// ---- foils: a trefoil, quatrefoil, sexfoil opening (n lobes touching a small centre). rot -90 deg puts the first lobe up.
export const foilP = (cx, cy, r, n, rot = -Math.PI / 2) => { const d = r * 0.5 / (1 + Math.sin(Math.PI / n) * 0.0), lr = d * Math.sin(Math.PI / n) * 1.15 + r * 0.22, ctr = [];
  for (let i = 0; i < n; i++) { const a = rot + i * 2 * Math.PI / n; ctr.push([cx + Math.cos(a) * d, cy + Math.sin(a) * d]); }
  return (x, y) => { x += 0.5; y += 0.5; if (Math.hypot(x - cx, y - cy) < r * 0.3) return true; for (const [a, b] of ctr) if (Math.hypot(x - a, y - b) < lr) return true; return false; }; };
export const foilR = (r, n) => r * 0.5 + r * 0.5 * Math.sin(Math.PI / n) * 1.15 + r * 0.22 * 0 + r * 0.22;   // outer reach of a foil

// ---- trees: scalloped crowns, lit on the right, in clumps of 3 to 5 px (never speckle)
export function crown(T, cx, cy, rx, ry, R, b, o = {}) { const sd = o.seed || 1, sc = o.sc ?? 0.1, nl = o.lobes ?? 7;
  const inside = (x, y) => { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, a = Math.atan2(v, u); return Math.hypot(u, v) < 1 + sc * Math.sin(a * nl + sd * 3) + sc * 0.6 * Math.sin(a * (nl + 4) + sd); };
  for (let y = Math.floor(cy - ry * 1.2); y <= Math.ceil(cy + ry * 1.2); y++) for (let x = Math.floor(cx - rx * 1.2); x <= Math.ceil(cx + rx * 1.2); x++) { if (!inside(x, y)) continue; if (o.clip && !o.clip(x, y)) continue;
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, s = u * 0.55 - v * 0.75, cl_ = hash(Math.floor((x - cx + 400) / 4), Math.floor((y - cy + 400) / 4), sd); let t = b + (s > 0.4 ? 1 : s < -0.45 ? -1 : 0) + (cl_ > 0.78 && s > -0.2 ? 1 : cl_ < 0.18 ? -1 : 0);
    if (!inside(x, y - 1) || !inside(x + 1, y)) t = Math.max(t, b + 0.5) * (s > 0 ? 1 : 1); if (!inside(x - 1, y) || !inside(x, y + 1)) t = Math.min(t, b - 1);
    T.px(x, y, at(R, t)); } }
// a cypress: a flame-shaped spindle, wide in the lower third, narrow tip; w at the widest, h tall, foot at yb
export function cypress(T, cx, yb, h, w, R, b, o = {}) { const sd = o.seed || 1;
  for (let j = 0; j < h; j++) { const t = j / (h - 1), hw = w / 2 * Math.pow(Math.sin(Math.pow(t, 0.72) * Math.PI * 0.5 + (t > 0.7 ? 0 : 0)), 1.15) * (t > 0.82 ? 1 - (t - 0.82) * 0.5 : 1) + (j === 0 ? 0 : 0.5), y = yb - h + j;
    const wob = Math.round(Math.sin(j / 7 + sd) * 0.9 + Math.sin(j / 3.1 + sd * 2) * 0.5);
    for (let i = -Math.ceil(hw); i <= Math.ceil(hw); i++) { if (Math.abs(i) > hw) continue; const u = i / Math.max(1, hw), cl_ = hash(Math.floor((i + 40) / 3), Math.floor(j / 4), sd); let tn = b + (u > 0.35 ? 1 : u < -0.4 ? -1 : 0) + (cl_ > 0.8 ? 0.7 : cl_ < 0.15 ? -0.7 : 0); if (Math.abs(i) > hw - 1.2) tn = Math.min(tn, b + (u > 0 ? 0.6 : -1)); T.px(cx + i + wob, y, at(R, tn)); } } }
// a clipped hedge or yew: a flat-topped or domed mass with clipped corners
export function hedge(T, x0, x1, y0, y1, R, b, o = {}) { const sd = o.seed || 1, dome = o.dome ?? 0, w = x1 - x0;
  for (let x = x0; x < x1; x++) { const u = (x - x0 + 0.5) / w * 2 - 1, top = y0 + Math.round(dome * (1 - Math.sqrt(Math.max(0, 1 - u * u))));
    for (let y = top; y < y1; y++) { const cl_ = hash(Math.floor((x - x0) / 4), Math.floor((y - y0) / 4), sd); let t = b + (u > 0.4 ? 1 : u < -0.5 ? -1 : 0) + (cl_ > 0.8 ? 1 : cl_ < 0.16 ? -1 : 0); if (y === top) t = b + 1.4; else if (y > y1 - 3) t = b - 1.4; T.px(x, y, at(R, t)); } } }
// ivy on a wall: strands of 1 px with leaf clusters (a leaf is a 3 x 2 patch, three tones), hanging from y0 down len; ramps Lf / Gs
export function ivy(T, x0, y0, x1, y1, o = {}) { const sd = o.seed || 1, dens = o.dens ?? 0.5, n = Math.max(2, Math.round((x1 - x0) / 6 * dens * 1.4));
  for (let k = 0; k < n; k++) { let x = x0 + hash(k, 1, sd) * (x1 - x0), y = y0, len = (y1 - y0) * (0.4 + hash(k, 2, sd) * 0.6); const dir = hash(k, 3, sd) < 0.5 ? -1 : 1;
    for (let j = 0; j < len; j++) { y += 1; x += dir * (Math.sin(j / 5 + k) > 0.3 ? 0.4 : 0.05) + (hash(k, j, sd) - 0.5) * 0.25; const X = Math.round(x), Y = Math.round(y); const c0 = T.get(X, Y); if (!(c0 >>> 24) && !o.free) continue; T.px(X, Y, at(Lf, 1));
      if (j % 4 === (k % 4) || (j % 7 === 3 && dens > 0.6)) { const side = (j & 1 ? 1 : -1), lx = X + side * 2, ly = Y, up = hash(k, j + 50, sd), tn = 2 + (side > 0 ? 1 : 0) + (up > 0.7 ? 1 : up < 0.2 ? -1 : 0); const R = tn >= 3.5 ? Gs : Lf, rt = tn >= 3.5 ? tn - 2 : tn;
        for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [side, -1]]) { const c1 = T.get(lx + a, ly + b); if (c1 >>> 24 || o.free) T.px(lx + a, ly + b, at(R, rt + (a > 0 || b < 0 ? 0.6 : 0))); } } } } }
// a wisteria raceme hanging from (x, y): w wide at the top tapering to a point len below; pool-blue florets in rows of 2, a few paler
export function raceme(T, x, y, len, w, sd = 1) { for (let j = 0; j < len; j++) { const t = j / len, hw = Math.max(0, Math.round((w / 2) * (1 - Math.pow(t, 1.3)) + (j < 3 ? 0.5 : 0)) + (j === 0 ? 0 : 0)); const wob = Math.round(Math.sin(j / 6 + sd) * 0.8);
    for (let i = -hw; i <= hw; i++) { const q = hash(Math.floor((i + 10) / 2), Math.floor(j / 2), sd); const tn = 2.2 + (i > 0 ? 0.9 : -0.3) + (q > 0.75 ? 1 : q < 0.2 ? -0.8 : 0) - t * 0.4; T.px(x + i + wob, y + j, at(PO, tn)); } } }
// leaf spray (pinnate) along a strand: a short stem with paired leaves
export function sprig(T, x, y, dir, n, R = Lf, b = 2) { for (let i = 0; i < n; i++) { const X = x + dir * i * 2, Y = y + Math.round(i * 0.5); T.px(X, Y, at(R, b - 1)); T.rect(X, Y - 1 - (i & 1), 2, 2, at(R, b + (i & 1))); T.rect(X, Y + 1, 2, 1, at(R, b - 1)); } }

// ---- masonry details
// a baluster row: vase-profile balusters of pitch p between x0 and x1, rail on top (rh), plinth under (bh); rows is the profile half-widths
export function balusters(T, x0, x1, yTop, h, R, b, o = {}) { const p = o.p || 8, rh = o.rh || 4, bh = o.bh || 3, prof = o.prof || [1, 2, 3, 3, 2, 1, 1, 2, 3, 3, 2, 1, 1, 1, 2, 2, 3, 3, 2, 1].slice(0, Math.max(6, h - rh - bh));
  for (let x = x0; x < x1; x++) { for (let j = 0; j < rh; j++) T.px(x, yTop + j, at(R, b + (j === 0 ? 1.6 : j === rh - 1 ? -1.2 : 0.2) + ((x - x0) % 16 === 0 ? -0.6 : 0))); for (let j = 0; j < bh; j++) T.px(x, yTop + h - bh + j, at(R, b + (j === 0 ? 0.8 : -0.8))); }
  for (let cx = x0 + Math.floor(p / 2); cx < x1 - 1; cx += p) { const n = h - rh - bh; for (let j = 0; j < n; j++) { const hw = Math.min(Math.floor(p / 2) - 1, prof[Math.floor(j * prof.length / n)] ?? 1); for (let i = -hw; i <= hw; i++) T.px(cx + i, yTop + rh + j, at(R, b - 0.4 + (i >= hw ? 1.3 : i <= -hw ? -1 : 0.3))); } } }
// a sky: the Sk ramp in hard bands from y0 to y1, a little dither only on the band edges (haze)
export function skyBands(T, y0, y1, lo = 1, hi = 5) { const n = hi - lo + 1; for (let y = y0; y < y1; y++) { const t = (y - y0) / (y1 - y0) * n, k = Math.floor(t), fr = t - k; const up = fr > 0.78 && ((y + 0) & 1) ? 1 : 0; for (let x = 0; x < W; x++) T.px(x, y, at(E.sky, lo + k + (fr > 0.8 && bayer(x, y) > 0.55 ? 1 : 0))); } }
// the moon: a disc of the moon ramp, lit on the upper right, a few maria, and a dithered halo
export function moon(T, cx, cy, r, halo = 3) { for (let y = cy - r - 14; y <= cy + r + 14; y++) for (let x = cx - r - 14; x <= cx + r + 14; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d < r) { const u = (x + 0.5 - cx) / r, v = (y + 0.5 - cy) / r; let t = 2 + (u * 0.5 - v * 0.7 > 0.3 ? 1 : u * 0.5 - v * 0.7 < -0.4 ? -1.2 : 0); if (Math.hypot(u + 0.25, v - 0.1) < 0.28 || Math.hypot(u - 0.2, v + 0.35) < 0.2 || Math.hypot(u - 0.1, v - 0.5) < 0.2) t -= 1; T.px(x, y, at(Mo, t)); }
  else if (d < r + 4 + halo * 3) { const t = (1 - (d - r) / (4 + halo * 3)) * halo + (bayer(x, y) - 0.5) * 0.9, k = Math.floor(t); if (k >= 1) { const c = T.get(x, y); T.px(x, y, c >>> 24 ? lit(c, Math.min(k, 3)) : at(E.sky, 2 + k)); } } } }
// level water: bands in the Wt ramp with long ripple strokes, the lit edge on the rim
export function water(T, x0, y0, x1, y1, o = {}) { const sd = o.seed || 1, b = o.b ?? 1.6;
  for (let y = y0; y < y1; y++) { const t = (y - y0) / Math.max(1, y1 - y0); for (let x = x0; x < x1; x++) { let tn = b + t * 0.8; const q = hash(Math.floor((x + (y - y0) * 5) / 9), y - y0, sd); if (q > 0.86 && (y - y0) % 3 === 1) tn += 1.2; T.px(x, y, at(Wt, tn)); } } }
// a candle-flame accent: the Keep's flame, tiny
export const flick = (T, x, y, h = 5) => K.flame(T, x, y, h, 1);

// ---- a robed statue in front view, h tall, feet on yb. Seven and a half heads; poses: robed (lily in the raised hand), book, urn, spear, orant, mourn (veiled,
// head bowed, hands at the breast), sword (point to the ground, both hands on the hilt), angel (wings, a trumpet-less orant). R/b the stone.
export function figure(T, cx, yb, h, o = {}) {
  const R = o.R || E.marble, b = o.b ?? 4, pose = o.pose || 'robed', u = h / 7.4, hairR = o.hair || R, sd = o.seed || 1;
  const sy = yb - h + u * 1.5, hipY = yb - h + u * 3.7, hx = cx + (pose === 'mourn' ? -Math.round(u * 0.25) : 0), hy = yb - h + u * 0.55 + (pose === 'mourn' ? u * 0.25 : 0);
  const tn = (x, e = 0) => { const s = (x - cx) / (u * 1.5); return b + (s > 0.34 ? 1 : s < -0.42 ? -1 : 0) + e; };
  const P = (pts, f) => T.poly(pts, f);
  const bar = (x0, y0, x1, y1, w, e = 0) => { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2; P([[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]], (x) => at(R, tn(x, e))); };
  if (pose === 'angel') for (const s of [-1, 1]) P([[cx + s * u * 0.8, sy], [cx + s * u * 3.2, sy - u * 1.6], [cx + s * u * 3.6, sy + u * 1.4], [cx + s * u * 2.6, hipY + u * 0.5], [cx + s * u * 0.9, hipY]], (x, y) => at(R, b - 1 + (((x - cx) * s) > u * 2 ? 0 : 0.6) + ((y - sy) % 5 === 0 ? -0.6 : 0)));
  if (pose === 'spear') bar(cx + u * 1.7, yb - h - u * 0.9, cx + u * 1.7, yb - u * 0.3, Math.max(1.4, u * 0.22), 0.4);
  if (pose === 'sword') { bar(cx, hipY - u * 0.2, cx, yb - u * 0.2, Math.max(1.6, u * 0.28), 0.8); bar(cx - u * 0.7, hipY - u * 0.2, cx + u * 0.7, hipY - u * 0.2, Math.max(1.2, u * 0.2), 0.6); }
  // robe: shoulders to hem, a gentle flare, folds in three tones
  const hemY = yb - u * 0.25;
  P([[cx - u * 0.95, sy], [cx + u * 0.95, sy], [cx + u * 0.75, hipY], [cx + u * 1.25, hemY], [cx - u * 1.25, hemY], [cx - u * 0.75, hipY]], (x, y) => { const q = (((x - cx + u * 3) / (u * 0.55)) | 0) % 4, f = y > hipY ? (q === 0 ? -1 : q === 2 ? 0.7 : 0) : (Math.abs(x - cx) < u * 0.12 && y > sy + u * 0.5 ? -0.8 : 0); return at(R, tn(x, f) - (y > hemY - 1.2 ? 0.8 : 0)); });
  // a girdle and a drape across the chest
  P([[cx - u * 0.72, hipY - u * 0.15], [cx + u * 0.72, hipY - u * 0.15], [cx + u * 0.72, hipY + u * 0.1], [cx - u * 0.72, hipY + u * 0.1]], (x) => at(R, tn(x, -0.8)));
  if (pose !== 'angel') P([[cx - u * 0.95, sy], [cx + u * 0.2, sy], [cx + u * 0.9, hipY - u * 0.3], [cx + u * 0.45, hipY - u * 0.3]], (x) => at(R, tn(x, -0.5 + ((x - cx) > u * 0.3 ? 0.9 : 0))));
  // feet
  T.rect(Math.round(cx - u * 0.75), Math.round(hemY), Math.max(2, Math.round(u * 0.6)), Math.max(1, Math.round(u * 0.25)), at(R, b - 1)); T.rect(Math.round(cx + u * 0.2), Math.round(hemY), Math.max(2, Math.round(u * 0.6)), Math.max(1, Math.round(u * 0.25)), at(R, b));
  // arms and attributes
  const el = (s) => [cx + s * u * 1.05, sy + u * 1.1], hand = (x, y, c = 0) => T.rect(Math.round(x - 1), Math.round(y - 1), 2, 2, at(R, b + 0.6 + c));
  const aw = Math.max(2, u * 0.42);
  if (pose === 'robed') { bar(cx - u * 0.9, sy + u * 0.1, ...el(-1), aw); bar(...el(-1), cx - u * 0.8, hipY, aw * 0.9); hand(cx - u * 0.8, hipY); bar(cx + u * 0.9, sy + u * 0.1, cx + u * 1.5, sy - u * 0.4, aw); bar(cx + u * 1.5, sy - u * 0.4, cx + u * 1.55, sy - u * 1.5, aw * 0.9); hand(cx + u * 1.55, sy - u * 1.6);
    bar(cx + u * 1.6, sy - u * 1.7, cx + u * 1.6, sy - u * 3.4, 1, 1.5); for (const [dx, dy] of [[-1, 1], [1, 0], [0, -1]]) T.rect(Math.round(cx + u * 1.6 + dx * 1.5 - 1), Math.round(sy - u * 3.4 + dy * 1.5), 2, 2, at(R, b + 2)); }
  else if (pose === 'book') { bar(cx - u * 0.9, sy + u * 0.1, cx - u * 0.9, sy + u * 1.5, aw); bar(cx + u * 0.9, sy + u * 0.1, cx + u * 0.9, sy + u * 1.5, aw); P([[cx - u * 0.9, sy + u * 1.4], [cx + u * 0.9, sy + u * 1.4], [cx + u * 0.9, sy + u * 2.5], [cx - u * 0.9, sy + u * 2.5]], (x, y) => at(R, y === Math.floor(sy + u * 1.4) ? b + 1.5 : x === Math.floor(cx) ? b - 1.5 : tn(x, -0.4))); hand(cx - u * 0.9, sy + u * 1.8, 0.4); hand(cx + u * 0.9, sy + u * 1.8, 0.4); }
  else if (pose === 'urn') { bar(cx - u * 0.9, sy + u * 0.1, cx - u * 0.9, sy + u * 1.6, aw); bar(cx + u * 0.9, sy + u * 0.1, cx + u * 0.9, sy + u * 1.6, aw);
    const uy = sy + u * 1.2; P([[cx - u * 0.45, uy], [cx + u * 0.45, uy], [cx + u * 0.75, uy + u * 0.8], [cx + u * 0.3, uy + u * 1.5], [cx - u * 0.3, uy + u * 1.5], [cx - u * 0.75, uy + u * 0.8]], (x) => at(R, tn(x, -0.2) + 0.3)); T.rect(Math.round(cx - u * 0.55), Math.round(uy - 1), Math.max(3, Math.round(u * 1.1)), 2, at(R, b + 1.2)); hand(cx - u * 0.75, uy + u * 0.5); hand(cx + u * 0.75, uy + u * 0.5); }
  else if (pose === 'spear') { bar(cx - u * 0.9, sy + u * 0.1, cx - u * 1.0, hipY, aw); bar(cx + u * 0.9, sy + u * 0.1, cx + u * 1.6, sy + u * 1.5, aw); hand(cx + u * 1.7, sy + u * 1.5); P([[cx + u * 1.7 - 1.5, yb - h - u * 0.9], [cx + u * 1.7 + 1.5, yb - h - u * 0.9], [cx + u * 1.7, yb - h - u * 2]], (x) => at(R, b + 1.5)); }
  else if (pose === 'orant' || pose === 'angel') { for (const s of [-1, 1]) { bar(cx + s * u * 0.9, sy + u * 0.1, cx + s * u * 1.7, sy + u * 0.4, aw); bar(cx + s * u * 1.7, sy + u * 0.4, cx + s * u * 1.9, sy - u * 0.7, aw * 0.9); hand(cx + s * u * 1.9, sy - u * 0.9); } }
  else if (pose === 'mourn') { bar(cx - u * 0.9, sy + u * 0.1, cx - u * 0.6, sy + u * 1.4, aw); bar(cx + u * 0.9, sy + u * 0.1, cx + u * 0.4, sy + u * 1.3, aw); hand(cx - u * 0.3, sy + u * 1.5); hand(cx + u * 0.1, sy + u * 1.5, 0.4); }
  else if (pose === 'sword') { bar(cx - u * 0.9, sy + u * 0.1, cx - u * 0.15, hipY - u * 0.2, aw); bar(cx + u * 0.9, sy + u * 0.1, cx + u * 0.15, hipY - u * 0.2, aw); hand(cx - 0.5, hipY - u * 0.3); hand(cx + 0.5, hipY - u * 0.3, 0.4); }
  // neck, head, hair or veil
  T.rect(Math.round(hx - u * 0.18), Math.round(hy + u * 0.45), Math.max(2, Math.round(u * 0.36)), Math.max(1, Math.round(sy - hy - u * 0.4)), at(R, b - 0.6));
  T.ellipse(hx, hy, Math.max(2, u * 0.4), Math.max(2.5, u * 0.52), (x, y, uu) => at(R, b + (uu > 0.3 ? 1 : uu < -0.45 ? -1 : 0)));
  if (pose === 'mourn') P([[hx - u * 0.6, hy - u * 0.2], [hx + u * 0.6, hy - u * 0.2], [hx + u * 1.1, sy + u * 1.1], [hx - u * 1.2, sy + u * 1.1]], (x, y) => (Math.abs(x - hx) < u * 0.28 && y < hy + u * 0.5 && y > hy - u * 0.05 ? at(R, b - 1.8) : at(R, tn(x, -0.6))));
  else if (pose === 'spear') { P([[hx - u * 0.45, hy - u * 0.1], [hx + u * 0.45, hy - u * 0.1], [hx + u * 0.4, hy - u * 0.6], [hx, hy - u * 0.85], [hx - u * 0.4, hy - u * 0.6]], (x) => at(R, tn(x, 0.2))); T.rect(Math.round(hx - u * 0.12), Math.round(hy - u * 0.2), Math.max(1, Math.round(u * 0.24)), Math.max(2, Math.round(u * 0.5)), at(R, b - 1.8)); }
  else { T.rect(Math.round(hx - u * 0.42), Math.round(hy - u * 0.5), Math.max(3, Math.round(u * 0.84)), Math.max(2, Math.round(u * 0.34)), at(hairR, b - 0.8)); T.rect(Math.round(hx - u * 0.1), Math.round(hy + u * 0.02), 1, 1, at(R, b - 2)); T.rect(Math.round(hx + u * 0.18), Math.round(hy + u * 0.02), 1, 1, at(R, b - 2)); }
  if (pose !== 'mourn' && pose !== 'spear' && u > 5) { T.rect(Math.round(hx - u * 0.1), Math.round(hy + u * 0.3), 2, 1, at(R, b - 1)); }
}
