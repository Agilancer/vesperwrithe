// The Undercroft's bgobj kit: the parallax kit plus Keep's crop-and-outline painter, and the joinery and ironwork large objects are built from.
export * from './_parallax_kit.mjs';
export { mk, puff, P, Ee, bar, disc, block, OL } from '../keep/_bgobj_kit.mjs';
import { at, hash, E, Wd, Ir, Rg, St, Bz, Dp, Hl, Bn, lit, cl } from './_parallax_kit.mjs';
// a rope between two points, two px wide, lit on the right strand
export function rope(T, x0, y0, x1, y1, w = 2, R = Rg, b = 2.6) { for (let i = 0; i < w; i++) T.line(x0 + i, y0, x1 + i, y1, at(R, b + (i === w - 1 ? 0.8 : -0.4))); }
// an iron band round a vertical or horizontal timber
export const band = (T, x, y, w, h, b = 2.8) => { T.rect(x, y, w, h, at(Ir, b)); T.rect(x, y, w, 1, at(Ir, b + 1.2)); T.rect(x, y + h - 1, w, 1, at(Ir, b - 1.2)); };
// a spoked wheel seen face on: oak felloe, iron tyre, n spokes, hub and axle boss
export function wheelFace(T, cx, cy, r, o = {}) { const n = o.n || 10, fw = o.fw || Math.max(3, Math.round(r * 0.18)), b = o.b ?? 2.8, th = o.tyre ?? 1.5;
  T.ellipse(cx, cy, r, r, (x, y, u, v) => { const d = Math.hypot(u, v), li = u * 0.5 - v * 0.7; if (d > 1 - th / r) return at(Ir, 2.6 + (li > 0.3 ? 1 : -0.6)); if (d > 1 - (fw + th) / r) return at(Wd, b + (li > 0.3 ? 0.8 : li < -0.3 ? -0.6 : 0) - ((Math.atan2(v, u) * 8) % 1 > 0.9 ? 0.6 : 0)); return 0; });
  const sw = o.sw || Math.max(2, Math.round(r / 22)); for (let i = 0; i < n; i++) { const a = i * Math.PI * 2 / n + (o.rot || 0.3); for (let s = 0; s < sw; s++) T.line(cx + Math.cos(a) * (o.hub || 6) + s, cy + Math.sin(a) * (o.hub || 6), cx + Math.cos(a) * (r - fw - th) + s, cy + Math.sin(a) * (r - fw - th), at(Wd, b + (s === sw - 1 ? 0.7 : -0.5))); }
  const hr = o.hub || 6; T.ellipse(cx, cy, hr, hr, (x, y, u, v) => at(Wd, b + 0.2 + (u * 0.5 - v * 0.7 > 0.2 ? 0.8 : -0.5))); T.ellipse(cx, cy, hr * 0.5, hr * 0.5, (x, y, u, v) => at(Ir, 3 + (u * 0.5 - v * 0.7 > 0.1 ? 1 : -0.5))); }
// a stone or brick block with lit top and right edges
export function slab(T, x, y, w, h, R = St, b = 3, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + (j === 0 ? 1.4 : i === w - 1 ? 0.8 : 0) - (j === h - 1 ? 1.4 : i === 0 ? 0.8 : 0); if (o.course && j > 0 && j < h - 1 && j % o.course === o.course - 1) t -= 1; if (o.course && ((i + (((j / o.course) | 0) & 1) * (o.len || 16) / 2) % (o.len || 16) === 0) && j % o.course !== o.course - 1) t -= 0.8; T.px(x + i, y + j, at(R, t)); } }
// a plank: lit top edge, dark underside, the grain a stroke or two
export function plank(T, x, y, w, h, b = 3, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + (j === 0 ? 1.2 : j === h - 1 ? -1.4 : 0) + (i === w - 1 ? 0.4 : i === 0 ? -0.4 : 0); if (h >= 5 && j === (h >> 1) && ((i + (o.s || 0) * 13) % 31) < 11) t -= 0.6; T.px(x + i, y + j, at(Wd, t)); } }
// a bottle on its side lain / standing: body, shoulder, neck; green glass lit on the right
export function bottle(T, x, yb, h = 11, R = E.grass, b = 1.5) { const w = Math.round(h * 0.34), nk = 2, bh = Math.round(h * 0.55); for (let j = 0; j < h; j++) { const t = j / h, hw = j < h - bh ? (j < 2 ? 1 : nk / 2 + 0.5) : (j < h - bh + 3 ? (w / 2) * (0.4 + (j - (h - bh)) / 3 * 0.6) : w / 2); for (let i = -Math.round(hw); i <= Math.round(hw); i++) T.px(x + i, yb - h + j, at(R, b + (i > hw * 0.3 ? 1.4 : i < -hw * 0.4 ? -0.6 : 0.2))); } T.px(x, yb - h, at(Wd, 3)); }
