// What the five of the last Portents share (Saw Helix, Madam Scald, the Eel Surgeon, the Rat Cadet, the Gallwing): clay (../_clay.mjs), and small things laid over it without ink.
import { S, TAU, clamp, lerp, HERO_SMEAR as SM } from './_base.mjs';
export * from './_base.mjs';
// a cluster of a few px laid down where nothing is painted (over: on whatever is there). F [[dx, dy, colour] ...]
export const bit = (st, [x, y], F, over) => (I) => { const [u, v] = st.P([x, y]).map(Math.round); for (const [a, b, c] of F) if (over || !I.a(u + a, v + b)) I.px(u + a, v + b, c); };
export const all = (...F) => { const A = F.flat().filter(Boolean); return A.length ? (I) => A.forEach((f) => f(I)) : undefined; };
// sparks off a thing that is cut: each a line of three to six px thrown out from q, hot at its head. n of them, between a0 and a1 (degrees, y down), r0..r1 off, k which of the patterns
export const sparks = (st, q, n, a0, a1, r0, r1, C, k = 0) => (I) => { for (let i = 0; i < n; i++) { const h = (i * 0.618 + k * 0.37) % 1, a = lerp(a0, a1, (i + 0.5) / n + (h - 0.5) * 0.12) * (Math.PI / 180), r = lerp(r0, r1, h), l = 2 + Math.round(h * 4); for (let j = 0; j < l; j++) { const d = r - j, [u, v] = st.P([q[0] + Math.cos(a) * d, q[1] + S(a) * d + (d * d) / 260]).map(Math.round); if (!I.a(u, v)) I.px(u, v, C[j === 0 ? 3 : j < l / 2 ? 2 : 1]); } } };
// a soft wedge of moved air behind a thing that went along the way Q ([[x, y] ...], tail to head), w0 px at its tail and w1 at its head, without ink, under everything
export const trailed = (st, Q, w0, w1, C = SM) => (I) => { const n = Q.length - 1, on = new Map(); for (let i = 0; i <= n * 10; i++) { const t = i / (n * 10), k = Math.min(n - 1, Math.floor(t * n)), f = t * n - k, x = lerp(Q[k][0], Q[k + 1][0], f), y = lerp(Q[k][1], Q[k + 1][1], f), dx = Q[k + 1][0] - Q[k][0], dy = Q[k + 1][1] - Q[k][1], l = Math.hypot(dx, dy) || 1, w = lerp(w0, w1, t); for (let d = -w / 2; d <= w / 2; d += 0.5) { const [u, v] = st.P([x - (dy / l) * d, y + (dx / l) * d]).map(Math.round); if (!I.a(u, v)) on.set(u * 4096 + v, [u, v, C[t < 0.34 ? 1 : Math.abs(d) < w * 0.22 ? 3 : t < 0.62 ? 1 : 2]]); } } for (const [u, v, c] of on.values()) I.px(u, v, c); };
export const G = Math.PI / 180, cos = Math.cos, sin = Math.sin;
void [TAU, clamp];
