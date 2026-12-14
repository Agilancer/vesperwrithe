// The Alchemist's Laboratory bgobj kit: pieces are painted on the strip kit's 512-wide canvas (so every strip helper works), cropped to what was painted
// (foot at the bottom centre) and given the area's selective outline (keep kit `mk`). Real objects at real size: 1 m is 37 px; Straker 64.
import { mk, puff, P, Ee, bar } from '../keep/_bgobj_kit.mjs';
export { mk, puff, P, Ee, bar };
export * from './_parallax_kit.mjs';
import { at, hash, cl, E, lit, Cu, Vd, Ir, Dp, Ea, Hl, Fl, Wd, GB, GA, GR, GVi, Ic, Gn, Wx, St, hv } from './_parallax_kit.mjs';
// a toothed gear seen face-on: a rim ring, n teeth, spokes, a hub; the middle stays as painted underneath
export function gear(T, cx, cy, r, n, R = Cu, b = 3.4, o = {}) { const ri = Math.round(r * 0.72), sp = o.spokes ?? 4;
  for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), px = -s, py = c; for (let q = 0; q < 3; q++) for (let w = -1; w <= 0; w++) { const rr = r - 2 + q; const x = Math.round(cx + c * rr + px * (w + 0.5)), y = Math.round(cy + s * rr + py * (w + 0.5)); T.px(x, y, at(R, b + (c * 0.55 - s * 0.65 > 0.3 ? 1.2 : -0.6))); } }
  T.ellipse(cx, cy, r - 1, r - 1, (x, y, u, v) => { const d = Math.hypot(u, v) * (r - 1); if (d < ri - 2) return null; return at(R, b + (u * 0.5 - v * 0.6 > 0.3 ? 1.2 : u * 0.5 - v * 0.6 < -0.3 ? -0.9 : 0.1) + (d > r - 3 ? 0.4 : 0)); });
  for (let k = 0; k < sp; k++) { const a = k / sp * Math.PI + (o.rot || 0); T.line(Math.round(cx - Math.cos(a) * (ri - 1)), Math.round(cy - Math.sin(a) * (ri - 1)), Math.round(cx + Math.cos(a) * (ri - 1)), Math.round(cy + Math.sin(a) * (ri - 1)), at(R, b - 0.4)); }
  T.ellipse(cx, cy, 3, 3, (x, y, u, v) => at(R, b + 1 + (u * 0.5 - v * 0.6 > 0.2 ? 1 : -0.8))); T.px(cx, cy, at(Dp, 0.6)); }
// wicker: a basket weave in alternating diagonal bands of two tones (hall ramp), x0..x1, y0..y1
export function wicker(T, x0, y0, x1, y1, b = 3.6) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const q = ((x + (y >> 1)) >> 2) & 1, r = (y >> 1) & 1; let t = b + (q ? 0.7 : -0.5) + (r ? 0.2 : 0); const u = (x - x0) / (x1 - x0); t += u > 0.8 ? 0.7 : u < 0.12 ? -0.9 : 0; T.px(x, y, at(Hl, t)); } }
// an iron post with a base plate (a stand leg): x, from y0 to y1, w wide
export const ironPost = (T, x, y0, y1, w = 5, b = 3) => { for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) T.px(x + i, y, at(Ir, b + (i === 0 ? -1.2 : i >= w - 1 ? 0.6 : i === w - 2 ? 1.6 : 0))); };
// a diagonal iron or timber brace between two points, w thick
export function braceL(T, x0, y0, x1, y1, w = 3, R = Ir, b = 3) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.6); for (let i = 0; i <= n; i++) { const x = Math.round(x0 + (x1 - x0) * i / n), y = Math.round(y0 + (y1 - y0) * i / n); for (let q = 0; q < w; q++) T.px(x + q, y, at(R, b + (q === 0 ? -0.8 : q === w - 1 ? 0.8 : 0))); } }
