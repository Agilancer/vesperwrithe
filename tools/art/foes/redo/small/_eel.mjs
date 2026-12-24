// A long wet body with no legs to it, in clay: one tube run along a smooth line from the tail to the neck, that knows its back from its belly
// wherever it bends. What a kind puts on the end of it (a sucker, a pair of jaws) and along it (fins, lights) is its own affair.
import { rope, slab, clamp, through, at3, frame3, go, turn3, S, lerp } from './_small.mjs';
// pts [[x, up] ...] tail to neck, px from the feet; r(t) its half thickness, t 0 the tail .. 1 the neck; n how many lengths it is made of; z(t) toward us
export function eel(c, pts, o) {
  const n = o.n || 14, Y = at3(o.yaw ?? 10, o.x || 0), L = through(...pts.map(([x, y]) => [x, -y])), P = [], Q = [], Rr = [];
  for (let i = 0; i <= n; i++) { const t = i / n, q = L(t * L.len); Q.push(q); Rr.push(o.r(t)); P.push(Y([q[0], q[1], o.z ? o.z(t) : 0])); }
  const near = (x, y, z) => { let b = 1e9, k = 0; for (let i = 0; i < n; i++) { const A = P[i], B = P[i + 1], d = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], u = clamp(((x - A[0]) * d[0] + (y - A[1]) * d[1] + (z - A[2]) * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2 || 1)), e = Math.hypot(x - A[0] - d[0] * u, y - A[1] - d[1] * u, z - A[2] - d[2] * u); if (e < b) { b = e; k = i + u; } } return k; };
  const dir = (k) => { const i = clamp(Math.floor(k), 0, n - 1), d = [P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]], l = Math.hypot(...d) || 1; return [d[0] / l, d[1] / l]; };
  const at = (t) => { const k = clamp(t * n, 0, n), i = Math.min(n - 1, Math.floor(k)); return P[i].map((v, j) => lerp(v, P[i + 1][j], k - i)); };
  // which way his back is there; on: a point of his skin, u round from the back (0) to the side that faces us (1)
  const up = (t) => { const d = dir(t * n); return [d[1], -d[0]]; }, on = (t, u = 1) => { const p = at(t), q = up(t), r = o.r(t), a = (u * Math.PI) / 2; return [p[0] + q[0] * Math.cos(a) * r, p[1] + q[1] * Math.cos(a) * r, p[2] + S(a) * r]; };
  const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), m = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2, 0], R = Math.max(...P.map((p) => Math.hypot(p[0] - m[0], p[1] - m[1]))) + Math.max(...Rr) + 2;
  // a fin stood along his back (side 1) or his belly (-1) from t a to t b, h(k) high, laid back by lay
  const fin = (a, b, side, h, q) => { const N = 8, A = [], B = []; for (let i = 0; i <= N; i++) { const k = i / N, t = lerp(a, b, k), p = at(t), v = up(t), d = dir(t * n), e = o.r(t) - 0.8, w = h(k); A.push([p[0] + v[0] * side * e, p[1] + v[1] * side * e]); B.push([p[0] + v[0] * side * (e + w) - d[0] * w * (q.lay ?? 0.5), p[1] + v[1] * side * (e + w) - d[1] * w * (q.lay ?? 0.5)]); } const G = [...A, ...B.reverse()]; c.body({ f: slab(G, 0.45, 0.2), at: [0, 0, 0], mid: m, r: R + 8, ghost: true, ...q, tone: q.tone && ((v) => { const k = near(v.x, v.y, 0); return q.tone(k, Math.hypot(v.x - at(k / n)[0], v.y - at(k / n)[1]) - o.r(k / n), v); }) }); };
  const body = () => c.body({ f: rope(P, Rr), at: [0, 0, 0], mid: m, r: R, R: o.R, th: o.th, d: o.d || 0, lo: o.lo ?? 0, id: o.id || 10, ramps: o.ramps, tone: (v) => { const k = near(v.x, v.y, v.z), d = dir(k); return o.tone({ ...v, t: k / n, s: (k / n) * L.len, back: v.nx * d[1] - v.ny * d[0] }); } });
  const head = (nod = 0, turn = 0, lean = 0) => { const d = dir(n), a = (Math.atan2(d[1], d[0]) * 180) / Math.PI; return frame3(P[n], [(o.yaw ?? 10) + turn, a + nod, lean]); };
  return { P, at, up, on, dir, near, fin, body, head, len: L.len, mid: m };
}
// wound up on itself like a rope on a deck: turns of it, R wide and Rz deep, from h0 up by dh a turn; -> { b, z, n } for eel (tail out, neck in)
export const coil = (turns, R, Rz, h0, dh, o = {}) => { const n = Math.round(turns * 2), s0 = o.s ?? 1, b = Array.from({ length: n + 1 }, (_, i) => { const k = 1 - (i / n) * (o.in ?? 0.3); return [(i & 1 ? -1 : 1) * s0 * R * k + (o.x || 0), h0 + (i * dh) / 2]; }); return { b, n: 12 + n * 5, z: (t) => { const u = Math.min(n - 1e-6, t * n), i = Math.floor(u), f = u - i; return (i & 1 ? -1 : 1) * Rz * (1 - (i / n) * (o.in ?? 0.3)) * Math.sqrt(Math.max(0, 1 - (1 - 2 * f) ** 2)); } }; };
export { go, turn3 };
