// What the small creatures remade here share: clay (../_clay.mjs) with joints. A figure is hung from its hip; every joint is worked out
// where it stands (px from the feet: x ahead, y down, z to the eye), so a planted foot stays put however the body leans.
//   const b = frame3([x, y, z], [yaw, nod, lean])   a piece's own space: b.p([x, y, z]) -> where that point of it stands
//   limb(c, A, B, [l1, l2], bend, [r0, r1, r2], o)  two bones from A to B, the joint thrown toward `bend`; -> { J, B }
//   wing(c, at, M, o)                                fingers and web, in a plane of its own
import { turn3, go, mul, bar, join, slab, clamp } from '../heads/_heads.mjs';
export * from '../heads/_heads.mjs';
export const frame3 = (at, turn, M = turn3(turn)) => ({ at, M, turn, p: (q) => go(M, q, at), on: (t2, q = [0, 0, 0]) => frame3(go(M, q, at), null, mul(M, turn3(t2))) });
const len = (v) => Math.hypot(...v) || 1e-6, sub = (a, b) => a.map((v, i) => v - b[i]), add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k);
// where the middle joint goes: bones keep their length; out of reach, the end is drawn in along the line
export function joint(A, B, l1, l2, bend) {
  let d = sub(B, A), L = len(d); const u = d.map((v) => v / L), max = l1 + l2 - 0.05, min = Math.abs(l1 - l2) + 0.05; L = clamp(L, min, max); const E = add(A, u, L), a = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const k = bend[0] * u[0] + bend[1] * u[1] + bend[2] * u[2], n = sub(bend, u.map((v) => v * k)), m = len(n); return { J: add(add(A, u, a), n.map((v) => v / m), h), B: E };
}
export function limb(c, A, B, [l1, l2], bend, [r0, r1, r2], { k = 0.8, size = 1, ...o } = {}) {   // k: how soft the joint runs together; size: the whole limb grown about its middle
  const q = joint(A, B, l1, l2, bend), mid = [0, 1, 2].map((i) => (A[i] + q.B[i] + q.J[i]) / 3), r = Math.max(...[A, q.J, q.B].map((v) => len(sub(v, mid)))) + Math.max(r0, r1, r2) + 1.5 + (o.grow || 0);
  c.body({ at: [0, 0, 0], mid, r, f: join(k, bar(A, q.J, r0, r1), bar(q.J, q.B, r1, r2), ...(o.more ? o.more(q) : [])), k: size, ...o }); return q;
}
// a wing: P the outline [[u, v] ...] in its own plane (u out from the root, v down), bones [[[u, v], [u, v], r0, r1] ...] raised on it
export const wingForm = (P, bones, h = 0.45) => join(0.3, slab(P, h, 0.3), ...bones.map(([a, b, r0, r1]) => bar([a[0], a[1], 0], [b[0], b[1], 0], r0, r1 ?? r0)));
export const onBone = (bones, r = 0.7) => { const F = bones.map(([a, b, r0, r1]) => bar([a[0], a[1], 0], [b[0], b[1], 0], r0, r1 ?? r0)); return (x, y, z) => F.some((f) => f(x, y, 0) < r * 0.4); };
// one foot through a stride: t 0..1; down on the floor for the first `duty` of it, going back from +R to -R, then carried forward
export function stride(t, R, lift, duty = 0.5) { t = ((t % 1) + 1) % 1; if (t < duty) { const u = t / duty; return [R - 2 * R * u, 0, u > 0.75 ? (u - 0.75) * 110 : 0]; } const u = (t - duty) / (1 - duty); return [-R + 2 * R * (u * u * (3 - 2 * u)), -Math.sin(u * Math.PI) * lift, 40 * (1 - u) - 14 * u]; }
// a point in the figure's own yaw, px from the feet
export const at3 = (yaw, x, y = 0) => { const M = turn3([yaw]); return (q) => go(M, q, [x, y, 0]); };
// a smooth line through a few points [x, y], walked by its own length: (s) -> [x, y]; .len how long it is
export function through(...pts) {
  const P = [], g = (i) => pts[clamp(i, 0, pts.length - 1)]; for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < 8; k++) { const t = k / 8, [a, b, d, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; P.push([0, 1].map((n) => 0.5 * (2 * b[n] + (d[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * d[n] - e[n]) * t * t + (3 * b[n] - a[n] - 3 * d[n] + e[n]) * t * t * t))); }
  P.push(pts[pts.length - 1]); const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const f = (s) => { let i = 1; while (i < P.length - 1 && L[i] < s) i++; const k = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k]; }; f.len = L[L.length - 1]; return f;
}
// a key's own cast: [name, ahead, up] is what it lets go and where from: written into its clip's ev and pt
export const casts = (T) => { for (const c of Object.values(T)) c.keys.forEach(([, p], j) => { if (p && p.cast) { const [n, x, y] = p.cast; (c.ev ||= {})[j] = n; (c.pt ||= {})[j] = [x, -y]; } }); return T; };
