// What the five of the second Portents share, that are rooted where they stand (Adder Quill, Clot Rose, King Bolete, Well Wisher, Tripe Pipe): a bed or a tub, a long neck out of it, and a head at the end of the neck. Clay (../_clay.mjs).
//   neck(c, p, o)      the neck: p.hx, p.hy where the nape is (ahead, up from the floor); p.b1, p.b2 what pulls it, from the bed and from the nape: a cubic, so it is an S, a coil or a lunge by four numbers.
//                      o: A its root, n pieces, r(t) its half thickness, tone(t, s, q): t 0..1 along, s -1..1 across (-1 its back). Hands back at(t) -> { p, a }: a point on it and the way it runs there (degrees)
//   leaf(c, at, M, o)  one leaf or feather: a flat outline with a rib, lit above it and dark below; bed(c, o) a whole ring of them on the floor, those behind first
//   poses(H, X)        the ways of standing the five share: float(i), coil, lunge ... in the neck's own four numbers
import { rope, bar, slab, join, S, TAU, clamp, lerp, turn3, mul, frame3 } from '../small/_dead.mjs';
import { bend } from '../portent3/_drift.mjs';
export * from '../portent3/_drift.mjs';
const G = Math.PI / 180;
export function neck(c, p, { A = [-4, -10, 0], n = 16, r, tone, z = 0, ...o }) {
  const N = [p.hx, -p.hy, 0], b1 = p.b1 || [-24, -12], b2 = p.b2 || [-20, 4], P = bend([A, [A[0] + b1[0], A[1] + b1[1], z], [N[0] + b2[0], N[1] + b2[1], z], N], n), rr = P.map((_, i) => r(i / n)), M = P[n >> 1], rad = Math.max(...P.map((q, i) => Math.hypot(q[0] - M[0], q[1] - M[1], q[2] - M[2]) + rr[i])) + 0.8;
  const at = (x, y) => { let m = 1e9, t = 0, s = 0; for (let i = 0; i < n; i++) { const a = P[i], b = P[i + 1], ex = b[0] - a[0], ey = b[1] - a[1], l = ex * ex + ey * ey || 1e-6, u = clamp(((x - a[0]) * ex + (y - a[1]) * ey) / l), dx = x - a[0] - ex * u, dy = y - a[1] - ey * u, h = dx * dx + dy * dy; if (h < m) { m = h; t = (i + u) / n; s = ((ex * dy - ey * dx) / Math.sqrt(l)) / lerp(rr[i], rr[i + 1], u); } } return [t, s]; };
  c.body({ f: rope(P, rr), at: [0, 0, 0], mid: M, r: rad, ...o, ...(tone ? { tone: (q) => { const [t, s] = at(q.x, q.y); return tone(t, s, q); } } : {}) });
  return (t) => { const i = Math.min(n - 1, Math.floor(clamp(t) * n)), u = clamp(t) * n - i, a = P[i], b = P[i + 1]; return { p: [0, 1, 2].map((k) => lerp(a[k], b[k], u)), a: Math.atan2(b[1] - a[1], b[0] - a[0]) / G, r: lerp(rr[i], rr[i + 1], u) }; };
}
// L long, w its half width, at its broadest `m` of the way along; notch: nicks in its edge (a feather, a torn leaf)
export const blade = (L, w, m = 0.4, notch = 0) => { const U = [], D = [], n = 9; for (let i = 0; i <= n; i++) { const t = i / n, h = w * (t < m ? 0.34 + 0.66 * S((t / m) * Math.PI * 0.5) : Math.pow(1 - (t - m) / (1 - m), 0.75)), k = notch && i > 2 && i < n && i % 3 === 0 ? notch : 0; U.push([t * L, -h + k]); D.push([t * L - k, h - k * 0.4]); } return [...U, ...D.reverse()]; };
export function leaf(c, at, M, { L, w, m, notch, R, rib, d = 0, ink, ...o }) {
  c.body({ f: slab(blade(L, w, m, notch), 0.7, 0.3), at, M, mid: [L * 0.5, 0, 0], r: L * 0.5 + w + 1, R, d, lo: 0, tone: ({ x, y }) => (Math.abs(y) < 0.55 && x < L * 0.86 ? (rib !== undefined ? { c: rib } : 1) : (ink ? ink(x / L, y / w) : y < 0 ? 0 : -1)), ...o });
}
// a ring of leaves on the floor. o.set: [[x, up, z, way (0 ahead, 90 straight up, 180 behind), length, width, tone] ...]; sw how far they are stirred
export function bed(c, { set, sw = 0, ph = 0, id = 60, ...o }) { set.forEach(([x, y, z, a, L, w, d = 0], i) => { const up = a + S(ph + i * 1.7) * sw; leaf(c, [x, -y, z], mul(turn3([0, -up, 0]), turn3([0, 0, z > 0 ? 24 : -24])), { L, w, d, id: id + i, ...o }); }); }
export const poses = (H, X) => ({
  float: (i, o = {}) => { const t = (i / 8) * TAU; return { hx: X + S(t) * 1.6, hy: H + S(t * 2 + 0.6) * 1.2, b1: [-24 - S(t) * 1.4, -12], b2: [-20, 4 + S(t) * 1.6], pt: S(t + 0.5) * 3, ph: t, ...o }; },
  // drawn down and back on itself like a spring, its chin up
  coil: (k, o = {}) => ({ hx: X - 5 * k, hy: H - 15 * k, b1: [-24 - 4 * k, -10 + 5 * k], b2: [-20 - 6 * k, 3 - 4 * k], pt: -10 * k, ph: 1 + k, ...o }),
  // let go: k 0..1 how far out
  lunge: (k, R, o = {}) => ({ hx: lerp(X, R, k), hy: lerp(H, 28, k), b1: [lerp(-20, 6, k), lerp(-16, -30, k)], b2: [lerp(-20, -34, k), lerp(2, -10, k)], pt: lerp(0, 10, k), ph: 3 + k, ...o }),
});
export { bar, join, frame3 };
