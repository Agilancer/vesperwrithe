// The Foundry's extras kit (the LARGE builder's): re-exports the showpiece kit and adds what the decals, trims, columns and lights need.
// Decals carry NO outline (they are laid over whatever wall or floor the room has, at irregular places, each with its cause drawn in);
// trims, columns and lights carry the bronze-dark selective outline. Roster in _extras_a.mjs.
export * from './_large_kit.mjs';
import { mk, Img, H, cl, idx, vn, DP, FB, GZ, BZ, VG, LM, SD, I, WD, E, Z } from './_large_kit.mjs';

// one extras item: paint(img) on a w x h canvas; decals (o.decal) skip the outline
export const ex = (k, title, at, w, h, paint, o = {}) => ({ k, title, at, ...(o.layer ? { layer: o.layer } : {}), paint: () => mk(w, h, paint, { ol: !o.decal }) });
// a blob of tone fn(u, v, d) inside an irregular outline: centre (cx, cy), radii rx, ry, edge wobble `wob` (0..1), seed
export function blob(img, cx, cy, rx, ry, fn, o = {}) { const seed = o.seed ?? 1, wob = o.wob ?? 0.3;
  for (let y = Math.floor(cy - ry - 2); y <= cy + ry + 2; y++) for (let x = Math.floor(cx - rx - 2); x <= cx + rx + 2; x++) { const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, a = Math.atan2(dy, dx), r = 1 + wob * (vn(Math.cos(a) * 1.6 + 5, Math.sin(a) * 1.6 + 5, seed) - 0.5) * 2, d = Math.hypot(dx, dy) / r;
    if (d > 1) continue; const c = fn(dx, dy, d, x, y); if (c) img.px(x, y, c); } }
// a drip run from (x, y) down `len` px, `w` wide at the root narrowing to 1 and ending in a rounded drop; tone fn(j, i, w) -> colour
export function drip(img, x, y, len, w, fn, o = {}) { for (let j = 0; j < len; j++) { const v = j / len, ww = Math.max(1, Math.round(w * (1 - v * 0.75))), drift = o.drift ? Math.round(Math.sin(j * 0.3 + (o.seed ?? 0)) * o.drift) : 0;
    for (let i = 0; i < ww; i++) img.px(x + i + drift, y + j, fn(j, i, ww, len)); }
  if (o.drop !== false) { const X = x + (o.drift ? Math.round(Math.sin(len * 0.3 + (o.seed ?? 0)) * o.drift) : 0); img.px(X, y + len, fn(len, 0, 2, len)); img.px(X + 1, y + len, fn(len, 1, 2, len)); img.px(X, y + len + 1, fn(len + 1, 0, 1, len)); } }
