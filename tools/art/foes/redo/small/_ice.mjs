// Things cut out of ice, in clay: flat-sided crystals between two points.
import { S, TAU, lerp } from './_small.mjs';
export const C1 = Math.cos, unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((q) => q / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], sub = (a, b) => a.map((v, i) => v - b[i]);
// a crystal from A to B: n flat sides, ra wide at A, rb at B, w wide at t of the way; k how flat it is one way
export const crys = (A, B, ra, rb, n = 5, o = {}) => {
  const d = sub(B, A), L = Math.hypot(...d), Z = d.map((q) => q / L), U = unit(cross(Math.abs(Z[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0], Z)), V = cross(Z, U), k = o.k || 1, t0 = o.t ?? 0, w = o.w ?? ra, N = Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU + (o.rot || 0); return [C1(a), S(a)]; });
  return (x, y, z) => { const q = [x - A[0], y - A[1], z - A[2]], h = q[0] * Z[0] + q[1] * Z[1] + q[2] * Z[2], u = q[0] * U[0] + q[1] * U[1] + q[2] * U[2], v = (q[0] * V[0] + q[1] * V[1] + q[2] * V[2]) / k, t = Math.max(0, Math.min(1, h / L)), r = t0 && t < t0 ? lerp(ra, w, t / t0) : lerp(w, rb, (t - t0) / (1 - t0)); let m = -1e9; for (const [a, b] of N) m = Math.max(m, a * u + b * v); return Math.max(m - r, Math.abs(h - L / 2) - L / 2) * 0.8 * Math.min(1, k); };
};
export const mid = (a, b) => a.map((v, i) => (v + b[i]) / 2);
