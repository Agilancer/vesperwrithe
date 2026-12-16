// The Keep's extras kit (decals, trims, piers, light fixtures). Re-exports the second large kit; adds the decal brushes.
// Decals are overlays: no outline, hard-banded clusters (never single-pixel noise), tones from the master ramps only.
import { Img, Shape, render, bellG, flame, idx, hash, block, cylTone, E, Z, HP, Wd, I, St, CP, G, Lt, W, FL, DP, BR, HL, BN, done, cy, ba, postV, beamH, rod, bellS, tassel, nail, ringF, turned, bandAt, woven, hoop, strap, ashlar, chainV,
  PEW, GD, MB, GR, CPo, LM, fold, tone, hl, vl, rc, over, gridHit, sunk, relief, linenfold, leaf, houndHead, heater, bellBig } from './_large_kit2.mjs';
export { Img, Shape, render, bellG, flame, idx, hash, block, cylTone, E, Z, HP, Wd, I, St, CP, G, Lt, W, FL, DP, BR, HL, BN, done, cy, ba, postV, beamH, rod, bellS, tassel, nail, ringF, turned, bandAt, woven, hoop, strap, ashlar, chainV,
  PEW, GD, MB, GR, CPo, LM, fold, tone, hl, vl, rc, over, gridHit, sunk, relief, linenfold, leaf, houndHead, heater, bellBig };

export const ASH = Z.fleshB;                 // dust and ash: grey with a violet cast
// an item: a w x h picture painted by fn(img) (it may return { img, flames }); o.ol outlines it (trims, piers, fixtures; decals stay bare)
export const X = (k, title, at, w, h, fn, o = {}) => ({ k, title, at, layer: o.layer || 'back', paint: () => { const img = new Img(w, h), r = fn(img) || img, im = r.img || r; if (o.ol) done(im); return r.img ? r : im; } });
// an irregular blob: fn(x, y, d, u, v) with d 0 at the heart to 1 at the ragged edge (the edge broken in clusters, not single pixels)
export function blob(img, cx, cy0, rx, ry, seed, fn, rag = 0.3) {
  for (let y = Math.floor(cy0 - ry - 2); y <= Math.ceil(cy0 + ry + 2); y++) for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy0) / ry, a = Math.atan2(v, u), n = hash(Math.round(a * 2.2), seed, 3) * 0.6 + hash(Math.round(a * 5), seed, 9) * 0.4, r = Math.hypot(u, v) / (1 - rag + rag * 2 * n);
    if (r < 1 && img.in(x, y)) fn(x, y, r, u, v); } }
// a hard-banded value field: c(t) for t in 0..1 by bands; cells of 2 x 2 so a ragged edge breaks in clusters
export const cell2 = (x, y, s = 0) => hash(x >> 1, y >> 1, s);
// a line of pixels (one wide) from a to b
export function seg(img, x0, y0, x1, y1, c) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let s = 0; s <= n; s++) img.px(Math.round(x0 + (x1 - x0) * s / n), Math.round(y0 + (y1 - y0) * s / n), c); }
