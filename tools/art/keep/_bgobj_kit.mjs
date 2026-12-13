// The Keep's bgobj kit: pieces are painted on a 512-wide Tx (so every parallax helper works) and cropped to their own bounds, then given
// the area's selective outline. `puff` turns a silhouette (polygons, ellipses) into a rounded form lit from the upper right, for statues,
// hounds, demons, bells: hard bands, master ramps only.
import { Img, bayer } from '../px.mjs';
import { outline } from '../deco/_brush.mjs';
import { LIGHT } from '../rig.mjs';
export * from './_parallax_kit.mjs';
import { Tx, at, W, E, hash, cl, lit } from './_parallax_kit.mjs';
export const OL = E.deep[0];
// paint with fn(T, cx) on a Tx of height h (cx = 256, the middle), crop to what was painted, outline it
export function mk(h, fn, o = {}) { const T = new Tx(h); fn(T, 256); const b = T.bounds(); const c = T.crop(b.x, b.y, b.w, b.h); if (!o.bare) outline(c, OL, { diag: false }); return c; }
// a rounded form from a silhouette: parts is [[kind, ...], ...] with kinds 'p' (polygon points), 'e' (cx, cy, rx, ry); lit from the upper right
export function puff(img, parts, R, b, o = {}) { const rad = o.r ?? 5; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  const ext = (x, y) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); };
  for (const p of parts) { if (p[0] === 'p') p[1].forEach(([x, y]) => ext(x, y)); else { ext(p[1] - p[3], p[2] - p[4]); ext(p[1] + p[3], p[2] + p[4]); } }
  x0 = Math.floor(x0) - 2; y0 = Math.floor(y0) - 2; const w = Math.ceil(x1) - x0 + 3, h = Math.ceil(y1) - y0 + 3, m = new Img(w, h), ON = 0xff000001;
  for (const p of parts) { if (p[0] === 'p') m.poly(p[1].map(([x, y]) => [x - x0, y - y0]), ON); else m.ellipse(p[1] - x0, p[2] - y0, p[3], p[4], ON); }
  const inM = (x, y) => (x >= 0 && y >= 0 && x < w && y < h && m.d[y * w + x] ? 1 : 0), dist = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (!inM(x, y)) continue; let d = rad; for (let j = -rad; j <= rad; j++) for (let i = -rad; i <= rad; i++) { if (inM(x + i, y + j)) continue; const dd = Math.hypot(i, j) - 0.5; if (dd < d) d = dd; } dist[y * w + x] = Math.max(0.5, d); }
  const ht = (x, y) => { if (!inM(x, y)) return 0; const t = Math.min(1, dist[y * w + x] / rad); return rad * Math.sin(t * Math.PI / 2) * (o.k ?? 1); };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (!inM(x, y)) continue; const hx = (ht(x + 1, y) - ht(x - 1, y)) / 2, hy = (ht(x, y + 1) - ht(x, y - 1)) / 2, n = Math.hypot(hx, hy, 1), s = (-hx * LIGHT[0] - hy * LIGHT[1] + LIGHT[2]) / n;
    let t = b + cl(Math.round((s - 0.62) * 4.4), -2, 2); const X = x + x0, Y = y + y0; if (o.tone) t += o.tone(X, Y) || 0; const c = o.pick ? o.pick(X, Y, t) : at(R, t); if (c) img.px(X, Y, c); } }
export const P = (pts) => ['p', pts], Ee = (cx, cy, rx, ry) => ['e', cx, cy, rx, ry];
// a bar between two points of thickness w (a polygon for puff)
export const bar = (x0, y0, x1, y1, w) => { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2; return P([[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]]); };
export const disc = (T, cx, cy, r, R, b) => T.ellipse(cx, cy, r, r, (x, y, u, v) => at(R, b + (u * 0.5 - v * 0.7 > 0.35 ? 1 : u * 0.5 - v * 0.7 < -0.45 ? -1 : 0)));
// a stone block: lit top and right, dark left and foot, courses of 8 if o.courses
export function block(T, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += 1.4; else if (i === w - 1) t += 1; if (j === h - 1) t -= 1.4; else if (i === 0) t -= 1; if (o.courses && j > 0 && j < h - 1 && (j % o.courses === o.courses - 1)) t -= 1; T.px(x + i, y + j, at(R, t)); } }
