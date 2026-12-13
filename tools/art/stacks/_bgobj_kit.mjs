// The Long Library's bgobj kit: pieces are painted on the parallax kit's 512-wide canvas and cropped to what was painted (foot at the bottom
// centre), then given the area's selective outline (keep kit `mk`). Real objects at real size: 1 m is 37 px.
import { mk, puff, P, Ee, bar } from '../keep/_bgobj_kit.mjs';
export * from './_parallax_kit.mjs';
export { mk, puff, P, Ee, bar };
import { Tx, W, at, hash, cl, E, lit, Wd, Bz, Ir, Dp, Gd, Wx, Lt, Hl, Gs, BK } from './_parallax_kit.mjs';
// an elliptical ring (outline of thickness th) lit from the upper right: brass by default
export function ringArc(T, cx, cy, rx, ry, th, R = Bz, b = 3.2, o = {}) { const n = Math.ceil((rx + ry) * 6), a0 = o.a0 ?? 0, a1 = o.a1 ?? Math.PI * 2;
  for (let i = 0; i <= n; i++) { const t = a0 + (a1 - a0) * i / n, nx = Math.cos(t), ny = Math.sin(t), l = nx * 0.55 - ny * 0.65; for (let q = 0; q < th; q++) { const f = q / Math.max(1, th - 1); const x = Math.round(cx + nx * (rx - f * 0.999 * 0)), y = Math.round(cy + ny * ry); const rr = (rx - q * 0.9) / rx, ry2 = (ry - q * 0.9) / ry;
      T.px(Math.round(cx + nx * rx * rr), Math.round(cy + ny * ry * ry2), at(R, b + (l > 0.45 ? 1.4 : l > 0 ? 0.5 : l < -0.4 ? -1.2 : -0.4) + (q === th - 1 ? -0.6 : q === 0 ? 0.4 : 0))); } } }
// a small chair seen from the front (seat 22 over the floor, back to 52)
export function chair(T, cx, yf, b = 3) { for (let j = 0; j < 30; j++) for (const s of [-8, 7]) { T.px(cx + s, yf - 52 + j, at(Wd, b - 0.8)); T.px(cx + s + 1, yf - 52 + j, at(Wd, b + 0.6)); }
  for (let i = -8; i <= 8; i++) { T.px(cx + i, yf - 52, at(Wd, b + 1.2)); T.px(cx + i, yf - 51, at(Wd, b - 0.6)); }
  for (const y of [-46, -40, -34, -28]) for (let i = -7; i <= 7; i++) T.px(cx + i, yf + y, at(Wd, b - 1 + (i > 3 ? 0.8 : 0)));
  for (let j = 0; j < 4; j++) for (let i = -10; i <= 10; i++) T.px(cx + i, yf - 22 + j, at(Wd, [b + 1.2, b + 0.2, b - 0.6, b - 1.4][j]));
  for (const s of [-9, 8]) for (let j = 0; j < 18; j++) { T.px(cx + s, yf - 18 + j, at(Wd, b - 0.8)); T.px(cx + s + 1, yf - 18 + j, at(Wd, b + 0.8)); } }
