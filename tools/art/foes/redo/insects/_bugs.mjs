// What the three insects of the Gallowswood are drawn with (moth.mjs, wasp.mjs, tick.mjs in this folder):
//   sheet   a wing: a flat pattern on a bent sheet in space, seen as the pose turns it. Every pixel is asked of the
//           pattern itself, so an eye-spot stays hard and round however the wing is held (nothing is turned or scaled)
//   sac     a banded abdomen along any curve, lit as a round body
//   leg     a jointed leg, a pixel thick, lit on the thigh
import { grid, LIGHT, R, PAL, INK } from '../_kit.mjs';
export const Z = PAL.FOES_BEASTS;
export const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
export const mk = (pivot, px, pal) => ({ pivot, img: grid(rows(px), pal) });
export const stamp = (st, L, g, q, flip) => st.stamp(L, g.img, g.pivot, q, flip);
const inside = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [d, e] = P[j]; if (b > y !== e > y && x < ((d - a) * (y - b)) / (e - b) + a) c = !c; } return c; };
// a smooth closed outline through a few points
export function round(P, n = 6) {
  const o = []; for (let i = 0; i < P.length; i++) { const [a, b, c, d] = [P.at(i - 1), P[i], P[(i + 1) % P.length], P[(i + 2) % P.length]]; for (let k = 0; k < n; k++) { const t = k / n, f = (m) => 0.5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t); o.push([f(0), f(1)]); } }
  return o;
}
// the nearest sample to each pixel's middle wins it
const field = () => { const m = new Map(); return { put(x, y, d, c) { const X = Math.floor(x), Y = Math.floor(y), k = X * 4096 + Y, q = (x - X - 0.5) ** 2 + (y - Y - 0.5) ** 2 + d, w = m.get(k); if (!w || q < w[0]) m.set(k, [q, X, Y, c]); }, out(L) { for (const [, x, y, c] of m.values()) if (c) L.px(x, y, c); } }; };
// a body's frame in space, from how far its nose is up and how far it is turned toward us (degrees): forward, up, and the side we see
export function body(pitch, yaw) {
  const p = (pitch * Math.PI) / 180, y = (yaw * Math.PI) / 180, [cp, sp, cy, sy] = [Math.cos(p), Math.sin(p), Math.cos(y), Math.sin(y)];
  return { F: [cy * cp, sp, sy * cp], U: [-cy * sp, cp, -sy * sp], N: [-sy, 0, cy] };
}
// outline [[a, b]..]: a out along the wing, b back from its leading edge. o: { root (world), B: body(), side 1 near / -1 far,
// up: how high it is held (0 level, 90 straight up), bend: how much further the tip is (it lags), curl: how far the
// trailing edge hangs behind, sweep }. paint(a, b, face) -> colour; face: how squarely the light has that part of it
export function sheet(st, L, outline, o, paint) {
  const { F, U, N } = o.B, s = o.side ?? 1, q = 0.3, xs = outline.map((p) => p[0]), ys = outline.map((p) => p[1]), a1 = Math.max(...xs), b0 = Math.min(...ys), b1 = Math.max(...ys);
  const M = field(), sw = Math.tan(((o.sweep || 0) * Math.PI) / 180); let P = [0, 0, 0];
  for (let a = 0; a <= a1; a += q) {
    const u = ((o.up + (o.bend || 0) * (a / 28) ** 1.6) * Math.PI) / 180, c = Math.cos(u), n = Math.sin(u), D = [0, 1, 2].map((i) => N[i] * s * c + U[i] * n), T = [0, 1, 2].map((i) => U[i] * c - N[i] * s * n);
    P = P.map((v, i) => v + D[i] * q);
    let f = T[0] * LIGHT[0] - T[1] * LIGHT[1] + T[2] * LIGHT[2]; if (T[2] < 0) f = -f;
    for (let b = b0; b <= b1; b += q) {
      if (!inside(outline, a, b)) continue;
      const k = b - a * sw, h = (o.curl || 0) * (Math.max(0, b) / 12) ** 2, X = [0, 1, 2].map((i) => P[i] - F[i] * k + T[i] * h), w = st.P([o.root[0] + X[0], o.root[1] - X[1]]);
      M.put(w[0] + 0.5, w[1] + 0.5, 0, paint(a, b, f));
    }
  }
  M.out(L);
}
// curve: world points; wide(t): half-width; paint(t, u, v, s) -> colour (t along 0..1, u across -1..1, v how lit 0..1, s px along)
export function sac(st, L, curve, wide, paint) {
  const C = round2(curve).map((p) => st.P(p)), M = field(); let s = 0, total = 0; for (let i = 1; i < C.length; i++) total += Math.hypot(C[i][0] - C[i - 1][0], C[i][1] - C[i - 1][1]);
  for (let i = 1; i < C.length; i++) {
    const [ax, ay] = C[i - 1], [bx, by] = C[i], n = Math.hypot(bx - ax, by - ay) || 1e-6, d = [(bx - ax) / n, (by - ay) / n], m = [d[1], -d[0]];
    for (let k = 0; k < n; k += 0.3) {
      const t = (s + k) / total, w = wide(t);
      for (let r = -w; r <= w; r += 0.3) { const u = r / w, z = Math.sqrt(Math.max(0, 1 - u * u)), v = (m[0] * u * LIGHT[0] + m[1] * u * LIGHT[1] + z * LIGHT[2] + 0.4) / 1.4; M.put(ax + d[0] * k + m[0] * r + 0.5, ay + d[1] * k + m[1] * r + 0.5, Math.abs(r) * 0.02, paint(t, u, v, s + k)); }
    }
    s += n;
  }
  M.out(L);
}
const round2 = (P, n = 8) => { const o = []; for (let i = 0; i + 1 < P.length; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const t = k / n; o.push([0, 1].map((m) => 0.5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t))); } } o.push(P.at(-1)); return o; };
export const curveAt = (P, t) => { const C = round2(P); return C[Math.min(C.length - 1, R(t * (C.length - 1)))]; };
export function line(st, L, pts, C) { for (let i = 1; i < pts.length; i++) { const a = st.P(pts[i - 1]).map(R), b = st.P(pts[i]).map(R), n = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]), 1); for (let k = 0; k <= n; k++) L.px(R(a[0] + ((b[0] - a[0]) * k) / n), R(a[1] + ((b[1] - a[1]) * k) / n), Array.isArray(C) ? C[Math.min(C.length - 1, i - 1)] : C); } }
export const tone = (Rp, v, lo = 0, hi = Rp.length - 1) => Rp[Math.max(lo, Math.min(hi, Math.floor(v * Rp.length)))];
export { INK };
