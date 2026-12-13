// Undercroft extras kit: decal helpers (irregular blobs, cracks, strands) on top of the shared brushes. Master ramps only.
export * from '../keep/_scenery_kit.mjs';
import { idx, hash, Img, E, Z } from '../keep/_scenery_kit.mjs';
export const Mo = E.grass, Lf = E.leaf, Bn = Z.bone, Gl = E.glassG, Gw = E.glass, Wx = E.wax, Ms = E.mist, Wa = E.water, Bl = E.blood, Fa = E.flame;
// an irregular radius about a centre, low frequency (no single-pixel noise on the rim)
const rad = (th, s) => 1 + 0.16 * Math.sin(2 * th + s * 1.7) + 0.11 * Math.sin(3 * th + s * 2.9) + 0.06 * Math.sin(5 * th + s * 4.1);
// a blob in hard bands, cols from rim to heart. o.skip(x,y) leaves holes, o.ry sets squash, o.drip adds a few downward tongues
export function blob(img, cx, cy, rx, ry, seed, cols, o = {}) {
  const n = cols.length;
  for (let y = Math.floor(cy - ry * 1.4); y <= Math.ceil(cy + ry * 1.4); y++) for (let x = Math.floor(cx - rx * 1.4); x <= Math.ceil(cx + rx * 1.4); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, th = Math.atan2(v, u), r = rad(th, seed), d = Math.hypot(u, v) / r;
    if (d > 1 || (o.skip && o.skip(x, y))) continue;
    const k = Math.min(n - 1, Math.floor((1 - d) * n * (o.spread ?? 1.6)));
    img.px(x, y, cols[k]);
  }
  return img;
}
// a ragged crack: a polyline with small side steps, dark with a lit pixel on its right side; w=2 makes the heart wider
export function crack(img, pts, dark, lit, o = {}) {
  const seed = o.seed ?? 3;
  for (let i = 0; i + 1 < pts.length; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let s = 0; s <= n; s++) { const t = s / n, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t);
      img.px(x, y, dark); if (o.w2 && s % 3 === 0) img.px(x + 1, y, dark); }
  }
  if (lit) for (let i = 0; i + 1 < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let s = 1; s < n; s += 2) { const t = s / n, x = Math.round(x0 + (x1 - x0) * t) + 1, y = Math.round(y0 + (y1 - y0) * t); if (img.get(x, y) === 0) img.px(x, y, lit); } }
  return img;
}
// a downward streak of width w from (x, y0) to y1 in tones cols (rim, heart); a rounded drop at the foot
export function streak(img, x, y0, y1, w, cols) {
  for (let y = y0; y <= y1; y++) { const taper = y > y1 - 2 ? 1 : 0; for (let i = 0; i < w; i++) { const e = i === 0 || i === w - 1; if (taper && e) continue; img.px(x + i, y, e ? cols[0] : cols[1]); } }
  return img;
}
// a web strand line in a pale mist tone with an occasional dim beat
export function strand(img, x0, y0, x1, y1, c, c2) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let s = 0; s <= n; s++) { const t = s / n; img.px(Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t), s % 5 === 4 && c2 ? c2 : c); } }
export const D = (k, title, at, paint, layer = 'back') => ({ k, title, at, layer, paint });
