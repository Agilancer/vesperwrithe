// What the four small plants of the Gallowswood are drawn with (bramble, thistle, sporepod, mandrake in this folder):
//   canes   round stems in space, woven over and under each other: each pixel goes to the nearest one, is lit as a round
//           thing by the one light, falls a step into shadow behind the wreath and is cut from what lies over it
//   blade   a leaf along any curve: folded on its rib, one half to the light and one from it, its edge cut in waves
//   stroke  a run of pixels, no doubled corners, its tone along its length
// Frame pixels throughout (st.P first): nothing is turned or scaled, every key is drawn afresh under the same light.
import { grid, LIGHT, R, PAL, INK, clamp, lerp } from '../_kit.mjs';
export const Z = PAL.FOES_BEASTS;
export { INK, LIGHT, R, PAL, clamp, lerp };
export const { sin, cos, PI, abs, min, max, floor, ceil, hypot, sign, sqrt } = Math;
export const RAD = PI / 180;
export const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
export const mk = (pivot, px, pal) => ({ pivot, img: grid(rows(px), pal) });
export const put = (L, g, q, flip = false) => L.blit(g.img, R(q[0]) - (flip ? g.img.w - 1 - g.pivot[0] : g.pivot[0]), R(q[1]) - g.pivot[1], { flip });
export const tone = (Rp, i, lo = 0, hi = Rp.length - 1) => Rp[clamp(R(i), lo, hi)];
// a smooth line through the points
export const spline = (P, n = 8) => { const o = []; for (let i = 0; i + 1 < P.length; i++) { const a = P[max(0, i - 1)], b = P[i], c = P[i + 1], d = P[min(P.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const t = k / n; o.push(b.map((_, m) => 0.5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t))); } } o.push(P.at(-1)); return o; };

export function canes(L, list, o = {}) {
  const w = L.w, h = L.h, N = w * h, D = new Float32Array(N).fill(-1e9), id = new Int16Array(N), nx = new Float32Array(N), ny = new Float32Array(N), nz = new Float32Array(N), zz = new Float32Array(N), sa = new Float32Array(N);
  list.forEach((c, q) => {
    const P = c.pts; let s = 0;
    for (let i = 0; i + 1 < P.length; i++) {
      const a = P[i], b = P[i + 1], n = hypot(b[0] - a[0], b[1] - a[1]) || 1e-6, m = ceil(n / 0.35);
      for (let k = 0; k < m; k++) { const t = k / m, x = lerp(a[0], b[0], t), y = lerp(a[1], b[1], t), z = lerp(a[2] || 0, b[2] || 0, t), r = typeof c.w === 'function' ? c.w((i + t) / (P.length - 1)) : c.w;
        for (let Y = floor(y - r); Y <= y + r; Y++) for (let X = floor(x - r); X <= x + r; X++) { if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const ex = X + 0.5 - x, ey = Y + 0.5 - y, d = ex * ex + ey * ey; if (d > r * r) continue; const e = sqrt(r * r - d), p = Y * w + X; if (z + e > D[p]) { D[p] = z + e; id[p] = q + 1; nx[p] = ex / r; ny[p] = ey / r; nz[p] = e / r; zz[p] = z; sa[p] = s + n * t; } } }
      s += n;
    }
  });
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const p = y * w + x, q = id[p]; if (!q) continue; const c = list[q - 1], Rp = c.R, n = Rp.length;
    let v = (nx[p] * LIGHT[0] + ny[p] * LIGHT[1] + nz[p] * LIGHT[2] + (o.amb ?? 0.22)) / (1 + (o.amb ?? 0.22)), i = floor(clamp(v, 0, 0.999) * n + (c.up || 0));
    i += o.lift || 0; if (zz[p] < (o.far ?? -1)) i -= 1; if (c.mark) i += c.mark(sa[p], x, y) || 0;
    const over = (d) => id[p + d] && id[p + d] !== q && D[p + d] - D[p] > (o.gap ?? 1.1); if (over(-1) || over(-w)) i = 0; else if (over(1) || over(w)) i = min(i, 0);
    L.px(x, y, Rp[clamp(i, 0, n - 1)]);
  }
}

// P: the rib, base to tip (frame px); wd: half-width at its widest; o: { R ramp, base (tone), at (where it is widest),
// wave: [how deep, how many], rib (tone) or false, seed, split (how far the two halves' tones stand apart) }
export function blade(L, P, wd, o) {
  const C = spline(P), M = new Map(), at = o.at ?? 0.42, Rp = o.R, [wa, wn] = o.wave || [0, 1], sd = o.seed || 0; let s = 0, T = 0; for (let i = 1; i < C.length; i++) T += hypot(C[i][0] - C[i - 1][0], C[i][1] - C[i - 1][1]);
  for (let i = 1; i < C.length; i++) {
    const a = C[i - 1], b = C[i], n = hypot(b[0] - a[0], b[1] - a[1]) || 1e-6, d = [(b[0] - a[0]) / n, (b[1] - a[1]) / n], m = [d[1], -d[0]];
    for (let k = 0; k < n; k += 0.3) {
      const t = (s + k) / T, shape = t < at ? sin((t / at) * PI * 0.5) ** 0.8 * (1 - (o.foot ?? 0.25)) + (o.foot ?? 0.25) : cos(((t - at) / (1 - at)) * PI * 0.5) ** 0.85;
      for (const u of [-1, 1]) { const w = max(0.45, wd * shape - wa * (0.5 + 0.5 * cos(t * wn * 2 * PI + u * 0.9 + sd))), half = m[0] * u * LIGHT[0] + m[1] * u * LIGHT[1] > 0 ? 1 : -1;
        for (let r = 0; r <= w; r += 0.3) { const x = floor(a[0] + d[0] * k + m[0] * r * u + 0.5), y = floor(a[1] + d[1] * k + m[1] * r * u + 0.5), key = y * 4096 + x, q = r; const old = M.get(key); if (old && old[0] <= q) continue; M.set(key, [q, x, y, t, r / w, half]); } }
    }
    s += n;
  }
  for (const [r, x, y, t, u, half] of M.values()) { let i = (o.base ?? 3) + half * (o.split ?? 0.5) + (t > 0.72 ? 0.5 : 0) - (t < 0.18 ? 1 : 0); if (half > 0 && u > 0.55) i += 0.6; if (half < 0 && u > 0.6) i -= 0.4; if (o.rib !== false && r < 0.5 && t < 0.86) i = (o.base ?? 3) + (o.rib ?? 1.6); L.px(x, y, tone(Rp, i, o.lo, o.hi)); }
}

// a thin line, its tone along it: c a colour, or t -> colour
export function run(pts) {
  const q = [], add = (x, y) => { const l = q[q.length - 1]; if (l && l[0] === x && l[1] === y) return; q.push([x, y]); };
  for (let i = 0; i + 1 < pts.length; i++) { const [x0, y0] = pts[i].map(R), [x1, y1] = pts[i + 1].map(R), n = max(abs(x1 - x0), abs(y1 - y0), 1); for (let k = 0; k <= n; k++) add(R(lerp(x0, x1, k / n)), R(lerp(y0, y1, k / n))); }
  for (let i = 1; i + 1 < q.length; i++) { const a = q[i - 1], b = q[i], c = q[i + 1]; if (abs(a[0] - c[0]) === 1 && abs(a[1] - c[1]) === 1 && (a[0] === b[0] || a[1] === b[1]) && (c[0] === b[0] || c[1] === b[1])) { q.splice(i, 1); i = max(0, i - 2); } }
  return q;
}
export const stroke = (L, pts, c) => { const q = run(pts); q.forEach(([x, y], i) => { const v = typeof c === 'function' ? c(i / max(1, q.length - 1), x, y) : c; if (v) L.px(x, y, v); }); return q; };
// dust: one mass, the outline of its lobes [[x, y, r, flat = 1], ...] and nothing else of them. It is lit as a whole, by how deep
// a place lies under the side that is up to the light (three close tones, Rp dark to light), so no lobe has a light of its own.
// gaps [[x, y, r], ...] let the room through, ragged; crumbs [[x, y, size 0..3, tone], ...] are what has come loose of it
const CRUMB = [[[0, 0], [1, 0], [0, 1]], [[0, 0], [1, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]];
export function dust(L, lobes, Rp, o = {}) {
  const T = o.top ?? 4, M = o.mid ?? 13, gaps = o.gaps || [], inn = (x, y) => lobes.some(([a, b, r, f = 1]) => ((x + 0.5 - a) / r) ** 2 + ((y + 0.5 - b) / (r * f)) ** 2 < 1), hole = (x, y) => gaps.some(([a, b, r], j) => { const u = x + 0.5 - a, v = (y + 0.5 - b) * 1.25, t = Math.atan2(v, u); return Math.hypot(u, v) < r * (0.78 + 0.3 * Math.sin(2 * t + j * 2.1) + 0.26 * Math.sin(5 * t + j * 1.3)); });
  const G = Array.from({ length: L.h + 2 }, (_, y) => Array.from({ length: L.w + 2 }, (_, x) => (inn(x - 1, y - 1) && !hole(x - 1, y - 1) ? 1 : 0)));
  for (let k = 0; k < 3; k++) { const N = G.map((r) => r.slice()); for (let y = 1; y <= L.h; y++) for (let x = 1; x <= L.w; x++) { const n = N[y - 1][x] + N[y + 1][x] + N[y][x - 1] + N[y][x + 1]; G[y][x] = n < 2 ? 0 : n > 2 && !N[y][x] && n > 3 - (k ? 0 : 1) ? 1 : N[y][x]; } }   // (no single px, neither of dust nor of hole)
  for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) { if (!G[y + 1][x + 1]) continue; let d = 0; while (d <= M && inn(Math.round(x + d * 0.42), Math.round(y - d * 0.9))) d++; L.px(x, y, Rp[d <= T ? 2 : d <= M ? 1 : 0]); }
  for (const [x, y, n, t] of o.crumbs || []) for (const [i, j] of CRUMB[n]) L.px(Math.round(x) + i, Math.round(y) + j, Rp[t]);
}
// a clod of earth: an uneven lump turned by `a` (radians), lit as it stands, the turf still on it
export function lump(L, cx, cy, r, a, Rp, turf) {
  const rad = (t) => r * (1.02 + 0.1 * Math.sin(3 * (t - a) + 2.4) + 0.07 * Math.sin(5 * (t - a) + 2));
  for (let y = Math.floor(cy - r * 1.3); y <= cy + r * 1.3; y++) for (let x = Math.floor(cx - r * 1.3); x <= cx + r * 1.3; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, t = Math.atan2(dy, dx), q = Math.hypot(dx, dy) / rad(t); if (q > 1) continue; const u = (dx / rad(t)), v = dy / rad(t), l = u * LIGHT[0] + v * LIGHT[1] + Math.sqrt(1 - q * q) * LIGHT[2]; let k = l > 0.8 ? 4 : l > 0.46 ? 3 : l > 0.08 ? 2 : 1; const T = t - a - 3.4, w = Math.atan2(Math.sin(T), Math.cos(T)); if (turf && Math.abs(w) < 0.66 && q > 0.56) { L.px(x, y, turf[k > 2 ? 5 : 4]); continue; } L.px(x, y, Rp[k]); }
  for (const [d, q] of [[0.9, 0.45], [2.6, 0.5], [5.2, 0.55]]) { const x = Math.round(cx + Math.cos(d + a) * r * q), y = Math.round(cy + Math.sin(d + a) * r * q); L.rect(x, y, 2, 1, Rp[1]); L.rect(x, y + 1, 2, 1, Rp[4]); }
}
