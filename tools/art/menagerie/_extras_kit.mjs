// The Menagerie's extras kit (the LARGE builder's): builds on the showpiece kit (_large_kit.mjs) for decals, trims, columns and lights.
// Decals are the beasts' and the keepers' marks laid over a wall or the floor by the room at irregular intervals (the library's
// anti-repetition layer): claw furrows, gnawing, dung, straw, mud, feathers, rust, peeling limewash. Each has a cause, carries no outline and
// keeps to the clusters of what made it. Trims, columns and lights are built things with the selective outline in ENV.hall[0].
export * from './_large_kit.mjs';
import { Img, outline, OL, H, GS, DP, DG, step, idx } from './_large_kit.mjs';
// an extra: a w x h picture painted by fn(img) (which may return flame points); o.ol false for a decal (no outline); o.flameAt lifts a wall
// light so its first flame burns that many px over the floor (the anchor carries the lift from the 48 px mount); o.olo the outline's options
export function ex(k, title, at, w, h, fn, o = {}) { const { ol = true, flameAt, olo, ...rest } = o;
  const paint = () => { const img = new Img(w, h); const r = fn(img); if (ol) outline(img, OL, olo || {}); return Array.isArray(r) && r.length ? { img, flames: r } : img; };
  const it = { k, title, at, layer: 'back', ...rest, paint };
  if (flameAt && at === 'wall') { const r = paint(), im = r.img, b = im.bounds(), [, fy] = r.flames[0], footToFlame = b.y + b.h - 1 - fy, foot = flameAt - footToFlame; it.anchor = [Math.floor(b.w / 2), b.h + (foot - 48)]; }
  return it; }
// one standalone furrow for a decal (no surface under it): a pit, a dark core, the lit wall on the side away from the light, a shadow edge;
// pts the claw's path; o.lip, o.core, o.edge colours (fresh gritstone by default); o.w2 widens its middle
export function furrow(img, pts, o = {}) { const lip = o.lip ?? GS[6], core = o.core ?? GS[1], edge = o.edge ?? GS[3], deep = o.deep ?? DP[0], cuts = [];
  let L = 0; const seg = []; for (let i = 0; i + 1 < pts.length; i++) { const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(d); L += d; }
  for (let s = 0; s <= L; s += 0.5) { let r = s, i = 0; while (i < seg.length - 1 && r > seg[i]) { r -= seg[i]; i++; } const t = s / L, f = Math.min(1, r / seg[i]), [ax, ay] = pts[i], [bx, by] = pts[i + 1], ux = (bx - ax) / seg[i], uy = (by - ay) / seg[i], nx = -uy, ny = ux, side = (nx * 0.6 - ny * 0.8) > 0 ? -1 : 1;
    const x = ax + (bx - ax) * f, y = ay + (by - ay) * f, px = Math.round(x), py = Math.round(y);
    cuts.push([px, py, t > 0.1 && t < 0.55 && o.w2 !== false ? deep : core, 0]);
    if (t > 0.04 && t < 0.9) cuts.push([Math.round(x + nx * side), Math.round(y + ny * side), t < 0.72 ? lip : edge, 2]);
    if (o.w2 !== false && t > 0.14 && t < 0.6) cuts.push([Math.round(x - nx * side), Math.round(y - ny * side), edge, 1]); }
  for (const pass of [2, 1, 0]) for (const c of cuts) if (c[3] === pass) img.px(c[0], c[1], c[2]); }
// an irregular blob: fn(x, y, d) with d 0 at the heart to 1 at the ragged edge (the rag in lobes, never single pixels)
export function blob(img, cx, cy0, rx, ry, seed, fn, rag = 0.3) {
  for (let y = Math.floor(cy0 - ry - 2); y <= Math.ceil(cy0 + ry + 2); y++) for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy0) / ry, a = Math.atan2(v, u), n = H(Math.round(a * 2.2), seed, 3) * 0.6 + H(Math.round(a * 5), seed, 9) * 0.4, r = Math.hypot(u, v) / (1 - rag + rag * 2 * n);
    if (r < 1 && img.in(x, y)) fn(x, y, r, u, v); } }
// crumbs: a few 2 px lumps of grit fallen at the foot of a gouge
export function crumbs(img, x, y, n, seed, R = GS) { for (let k = 0; k < n; k++) { const cx = x + Math.round((H(k, seed, 1) - 0.5) * 8), cy = y + Math.round(H(k, seed, 2) * 3); img.px(cx, cy, R[5]); img.px(cx + 1, cy, R[4]); if (H(k, seed, 3) > 0.5) img.px(cx, cy + 1, R[3]); } }
