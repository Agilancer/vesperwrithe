// The Castle Approach's extras kit: the showpiece kit (basalt prisms, cyclopean blocks, rock-faced voussoirs, blackened iron, tarred timber, blood red,
// the flame horns, thorn, scree) plus the decal brushes: ragged blobs, wandering cracks, streaks. Decals are opaque clusters laid over a wall or the road,
// never single-pixel noise; master ramps only; one light, the moon at the upper right.
export * from './_large_kit.mjs';
import { Img, outline, hash, OL, DP, BAS } from './_large_kit.mjs';
// an item: a w x h picture painted by fn(img) (which may return flame points); outlined unless o.ol === false (soft decals sit on the wall unlined)
export const ex = (k, title, at, w, h, fn, o = {}) => ({ k, title, at, layer: 'back', ...(o.extra || {}), paint: () => { const img = new Img(w, h); const r = fn(img); if (o.ol !== false) outline(img, OL, o.olo || {}); return Array.isArray(r) ? { img, flames: r } : img; } });
// an irregular blob: fn(x, y, d, u, v) for each pixel inside (d 0 at the heart to 1 at the ragged edge)
export function blob(img, cx, cy, rx, ry, seed, fn, rag = 0.3) {
  for (let y = Math.floor(cy - ry - 2); y <= Math.ceil(cy + ry + 2); y++) for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, a = Math.atan2(v, u), n = hash(Math.round(a * 2.2), seed, 3) * 0.6 + hash(Math.round(a * 5), seed, 9) * 0.4, r = Math.hypot(u, v) / (1 - rag + rag * 2 * n);
    if (r < 1 && img.in(x, y)) fn(x, y, r, u, v); } }
// a wandering crack from (x, y) heading ang for len steps: a dark line, its lower lip lit; returns its points
export function crack(img, x, y, ang, len, seed, o = {}) { const d = o.dark ?? DP[0], lip = o.lip ?? BAS[5]; let fx = x, fy = y, a = ang; const pts = [];
  for (let s = 0; s < len; s++) { a += (hash(s, seed, 7) - 0.5) * (o.wob ?? 0.8) + (ang - a) * 0.25; fx += Math.cos(a); fy += Math.sin(a); const X = Math.round(fx), Y = Math.round(fy); if (!img.in(X, Y)) break;
    pts.push([X, Y]); img.px(X, Y, d); if (pts.length > 1) { const [px, py] = pts[pts.length - 2]; if (px !== X && py !== Y) img.px(X, py, d); } }
  if (lip) for (const [X, Y] of pts) if (!img.a(X, Y + 1)) img.px(X, Y + 1, lip);
  return pts; }
