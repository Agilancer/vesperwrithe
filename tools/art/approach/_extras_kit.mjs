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
// paint labelled cells (voussoirs, quoins, kerb stones): idf(x, y) gives a cell id (a number), -1 for a joint, null for nothing. Each cell is a
// rock-faced block in ramp R around tone b: its top edge lit two steps (one more row lit one step), its right edge one step, its foot and left
// edge a step down; inside, a bulge toward the moon (upper right) and rough 2 px pocks. o.tone(id) shifts a cell; o.joint colours the joints.
import { idx as _idx, cl as _cl, H as _H } from './_large_kit.mjs';
export function cells(img, x0, y0, w, h, idf, R, b, o = {}) { const ids = new Map(), at = (x, y) => (x < x0 || y < y0 || x >= x0 + w || y >= y0 + h ? null : idf(x, y)), seed = o.seed ?? 1;
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const c = idf(x, y); if (c === null || c === -1) continue; const e = ids.get(c) || [0, 0, 0, 1e9, -1e9, 1e9, -1e9]; e[0] += x; e[1] += y; e[2]++; e[3] = Math.min(e[3], x); e[4] = Math.max(e[4], x); e[5] = Math.min(e[5], y); e[6] = Math.max(e[6], y); ids.set(c, e); }
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const c = idf(x, y); if (c === null) continue; if (c === -1) { img.px(x, y, o.joint ?? DP[0]); continue; }
    const e = ids.get(c), cx = e[0] / e[2], cy = e[1] / e[2], sw = Math.max(3, e[4] - e[3] + 1), sh = Math.max(3, e[6] - e[5] + 1), hv = _H(typeof c === 'number' ? c : 7, 3, seed);
    let t = b + (o.tone ? o.tone(c) : hv < 0.25 ? -1 : 0); const up = at(x, y - 1) !== c, up2 = at(x, y - 2) !== c, rt = at(x + 1, y) !== c, dn = at(x, y + 1) !== c, lf = at(x - 1, y) !== c;
    if (up) t += 2; else if (rt) t += 1; else if (up2) t += 1; else if (dn || lf) t -= 1;
    else { const l = ((x + 0.5 - cx) / sw) * 0.9 - ((y + 0.5 - cy) / sh) * 1.1; t += l > 0.22 ? 1 : l < -0.3 ? -1 : 0; if (_H(x >> 1, y >> 1, seed + 5) > 0.9) t -= 1; }
    img.px(x, y, _idx(R, _cl(t, 0, o.max ?? R.length - 1))); }
  return ids; }
