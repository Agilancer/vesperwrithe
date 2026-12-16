// The Ossuary Catacombs' extras kit (the LARGE builder's): builds on the showpiece kit (_large_kit.mjs) for decals, trims, columns and lights.
// Decals are stains, seeps, crusts, scratches and paint laid over a tufa wall or the floor: no outline, low contrast, clusters of 2..4 px placed
// where lamps smoked, water ran, pilgrims scratched. Trims, columns and lights are built things: the selective outline in ZOMBIE.dirt[0].
export * from './_large_kit.mjs';
import { Img, outline, OL, H } from './_large_kit.mjs';
// an extra: a w x h picture painted by fn(img) (which may return flame points); o.ol false for a decal (no outline); o.flameAt lifts a wall light
// so its (first) flame burns that many px over the floor (the baker crops empty rows, so the anchor carries the lift); o.olo the outline's options
// (o.olo.only(x, y) false keeps the outline out of a place, such as a doorway's opening)
export function ex(k, title, at, w, h, fn, o = {}) { const { ol = true, flameAt, olo, foot, ...rest } = o;
  const paint = () => { const img = new Img(w, h); const r = fn(img); if (ol) outline(img, OL, olo || {}); return Array.isArray(r) && r.length ? { img, flames: r } : img; };
  const it = { k, title, at, layer: 'back', ...rest, paint };
  // a wall piece whose underside must sit `foot` px over the floor (a lintel over a doorway's 72): the anchor carries the lift from the 48 mount
  if (foot != null && !flameAt) { const r = paint(), b = (r.img || r).bounds(); it.anchor = [Math.floor(b.w / 2), b.h + (foot - 48)]; }
  if (flameAt) { const r = paint(), im = r.img, b = im.bounds(), [, fy] = r.flames[0], footToFlame = b.y + b.h - 1 - fy, foot = flameAt - footToFlame; it.anchor = [Math.floor(b.w / 2), b.h + (foot - 48)]; }
  return it; }
// a line of one colour between two points (w px square pen)
export function line(img, x0, y0, x1, y1, c, w = 1) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); } }
// a polyline
export const poly = (img, pts, c, w = 1) => { for (let i = 0; i + 1 < pts.length; i++) line(img, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], c, w); };
// an irregular blob: fn(x, y, d) with d 0 at the heart to 1 at the ragged edge (the rag in lobes, never single pixels)
export function blob(img, cx, cy0, rx, ry, seed, fn, rag = 0.3) {
  for (let y = Math.floor(cy0 - ry - 2); y <= Math.ceil(cy0 + ry + 2); y++) for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy0) / ry, a = Math.atan2(v, u), n = H(Math.round(a * 2.2), seed, 3) * 0.6 + H(Math.round(a * 5), seed, 9) * 0.4, r = Math.hypot(u, v) / (1 - rag + rag * 2 * n);
    if (r < 1 && img.in(x, y)) fn(x, y, r, u, v); } }
// a mask of cells (c px square) grown by a random walk from (x, y): n steps; returns a Set of 'x,y' pixel keys (ragged flakes, losses)
export function walkMask(x, y, n, c, seed) { const S = new Set(); let gx = 0, gy = 0;
  for (let k = 0; k < n; k++) { for (let j = 0; j < c; j++) for (let i = 0; i < c; i++) S.add(`${x + gx * c + i},${y + gy * c + j}`);
    const r = H(k, seed, 5); if (r < 0.3) gx++; else if (r < 0.55) gx--; else if (r < 0.78) gy++; else gy--; if (H(k, seed, 6) > 0.8) { gx = 0; gy = 0; } }
  return S; }
