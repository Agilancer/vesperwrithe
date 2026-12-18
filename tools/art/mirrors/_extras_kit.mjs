// The Gallery of Mirrors' extras kit (the LARGE builder's: decals, trims, columns, lights). It builds on the showpiece kit (_large_kit.mjs:
// materials SV LQ GL CR BL, the moulded frames, the glass and its ghost, foxing, crack stars, candles in cups, crystal drops).
// Decals are pictures with a cause, transparent all round their shape (no backing, no straight cut edge), laid by the rooms at irregular
// places over the walls: they carry no outline of their own (`ol: false`).
export * from './_large_kit.mjs';
import { mk, H, idx, lerp, vnoise, GL, MO, FX, DP } from './_large_kit.mjs';

// an extras item: paint fn(img) on a w x h image (it may return flame points); o.ol false for a decal (no outline)
export const ex = (k, title, at, w, h, fn, o = {}) => ({ k, title, at, ...(o.layer ? { layer: o.layer } : {}), paint: () => mk(w, h, fn, o) });
// a crack through glass along a polyline: jagged between the points, a dark line with a lit lip on its upper right where the light catches
// the broken edge; branches [[i, dx, dy, n], ...] split from point i. Paints even over transparency (a decal).
export function crackLine(img, pts, o = {}) { const seed = o.seed ?? 3, dark = o.dark ?? GL[0], lit = o.lit ?? GL[6], all = [];
  for (let i = 0; i + 1 < pts.length; i++) { const [xa, ya] = pts[i], [xb, yb] = pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(xb - xa, yb - ya)));
    for (let s = 0; s <= n; s++) { const t = s / n, j = s > 0 && s < n ? (H(i * 31 + s, 0, seed) - 0.5) * 1.6 : 0, X = Math.round(lerp(xa, xb, t) + j * (Math.abs(yb - ya) > Math.abs(xb - xa) ? 1 : 0)), Y = Math.round(lerp(ya, yb, t) + j * (Math.abs(yb - ya) > Math.abs(xb - xa) ? 0 : 1));
      img.px(X, Y, dark); all.push([X, Y]); if (H(X, Y, seed + 1) > (o.litRate ?? 0.45) && !img.a(X + 1, Y - 1)) img.px(X + 1, Y - 1, lit); } }
  for (const [X, Y] of all) img.px(X, Y, dark);
  return all; }
// a soft-edged blob mask from low-frequency noise: inside if the noisy distance from (cx, cy) on radii (rx, ry) is under 1
export const blob = (cx, cy, rx, ry, seed = 1, rough = 0.45) => (X, Y) => Math.hypot((X + 0.5 - cx) / rx, (Y + 0.5 - cy) / ry) + (vnoise(X / 2.2, Y / 2.2, seed) - 0.5) * rough * 0.7 + (vnoise(X / 5, Y / 5, seed + 1) - 0.5) * rough < 1;
