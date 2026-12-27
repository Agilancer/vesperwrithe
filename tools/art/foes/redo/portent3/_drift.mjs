// What the five that hang in the air of the third Portents share (Gibbet Moon, Sailor's Lantern, Mourning Lace, Pearl Widow, Calamari Regent): clay bodies (../_clay.mjs) over arms without a bone in them.
//   arm(c, A, { n, l, a, z, r, ... })   from A, n pieces of l px, the way of each a(k, i) in degrees (0 ahead, 90 straight down, 180 behind), k 0..1 along it; z(k) how far to the eye a piece goes;
//                                       r [root, tip]; club: how much its end is swelled; nick: [how many, how deep], its one edge cut in scallops (lace); tone(t, s, q): t 0..1 along, s -1..1 across it; floor: it lies on the floor it comes to. Hands back its points
//   hang(ph, { lead, amp, curl, drag })  the way of an arm that hangs in still air and is never quite still: ph where in its swing it is, drag how far the going of the body leaves it behind
import { rope, S, TAU, clamp, lerp } from '../small/_dead.mjs';
export * from '../portent1/_sails.mjs';
const G = Math.PI / 180;
export function arm(c, A, { n = 8, l: len = 2.6, a, to, z = 0, r = [2, 0.6], tp = 0.85, club = 0, nick, tone, floor, ...o }) {
  const P = to ? bend([A, ...to], n) : [A]; if (!to) for (let i = 0; i < n; i++) { const k = i / (n - 1 || 1), w = a(k, i) * G, q = P[i], y = q[1] + S(w) * len; P.push([q[0] + Math.cos(w) * len, floor === undefined ? y : Math.min(y, floor), q[2] + (typeof z === 'function' ? z(k) : z)]); }
  const rr = P.map((_, i) => lerp(r[0], r[1], (i / n) ** tp) + club * clamp(1 - Math.abs(i / n - 0.9) * 7)), M = P[Math.round(n / 2)], rad = Math.max(...P.map((q, i) => Math.hypot(q[0] - M[0], q[1] - M[1], q[2] - M[2]) + rr[i])) + 0.7;
  const at = (x, y) => { let m = 1e9, t = 0, s = 0; for (let i = 0; i < n; i++) { const p = P[i], q = P[i + 1], ex = q[0] - p[0], ey = q[1] - p[1], l = ex * ex + ey * ey || 1e-6, u = clamp(((x - p[0]) * ex + (y - p[1]) * ey) / l), dx = x - p[0] - ex * u, dy = y - p[1] - ey * u, h = dx * dx + dy * dy; if (h < m) { m = h; t = (i + u) / n; s = ((ex * dy - ey * dx) / Math.sqrt(l)) / lerp(rr[i], rr[i + 1], u); } } return [t, s]; };
  const f0 = rope(P, rr), f = nick ? (x, y, z) => { const v = f0(x, y, z); if (v > 0.2) return v; const [t, s] = at(x, y); return s < -0.2 && (t * nick[0]) % 1 < 0.46 ? Math.max(v, (-0.2 - s) * nick[1]) : v; } : f0; c.body({ f, at: [0, 0, 0], mid: M, r: rad, ...o, ...(tone ? { tone: (q) => { const [t, s] = at(q.x, q.y); return tone(t, s, q); } } : {}) }); return P;
}
export const hang = (ph, { lead = 0, amp = 26, curl = 0, drag = 0, lag = 3 } = {}) => (k) => 90 - lead * (1 - k) ** 1.4 + S(ph - k * lag) * amp * (0.25 + k * 0.75) + curl * k * k + drag * (0.35 + k * 0.65);
// a cubic from the first of four points to the last, in n pieces: an arm that has to come to a place (arm's `to`: the two that pull it, and where it ends)
export const bend = (B, n) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t, w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]; return [0, 1, 2].map((j) => B.reduce((v, q, k) => v + (q[j] || 0) * w[k], 0)); });
// points between two poses' numbers, for what is let out or drawn in
export const mix = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
void TAU;
