// What is left of the Rampart Wyvern's saddle-cloth: two rags of blood-red cloth, one down each flank, hung from under the saddle and worked out tick by tick from what
// it does in a clip (a net of points on threads that do not stretch, laid over its ribs and its thighs). After the Seer's cloak (_seer_cloth.mjs). Up on the walls there is a wind,
// but it is the beast's own going that it streams in. Skipped by tools/bake_packs.mjs.
import { clamp } from '../px.mjs';
import { V, dist, rad } from './_solid.mjs';
const { sin, cos, abs, max, min, hypot, PI } = Math;
export const NU = 9, NV = 8, LEN = 58;
const slope = (w, q) => { const e = 0.8; return V.unit([dist(w, q[0] + e, q[1], q[2]) - dist(w, q[0] - e, q[1], q[2]), dist(w, q[0], q[1] + e, q[2]) - dist(w, q[0], q[1] - e, q[2]), dist(w, q[0], q[1], q[2] + e) - dist(w, q[0], q[1], q[2] - e)]); };
const nearest = (sol, q, far) => { let m = 1e9, w = null; for (const c of sol) { if (abs(q[0] - c.c[0]) > c.R + far || abs(q[1] - c.c[1]) > c.R + far || abs(q[2] - c.c[2]) > c.R + far) continue; const e = dist(c, ...q); if (e < m) { m = e; w = c; } } return [m, w]; };
// the edge it hangs by: along the saddle, a little under the seat
export const yoke = (S, s) => Array.from({ length: NU }, (_, i) => S.ch.at(-4 - (i / (NU - 1)) * 42, 19 - 3 * sin((i / (NU - 1)) * PI), (20.5 - (i / (NU - 1)) * 3) * s));
// how long each thread of it is: torn away toward the front, whole at the back
export const long = (i) => [0.62, 0.8, 0.74, 0.96, 0.9, 1, 0.84, 1.02, 0.94][i];
// T: a pose a tick, { p, mark? }; speed(t): how fast the ground goes by; vy(t): how fast it goes up
export function rag(T, { solve, solids, loop, speed = () => 0, vy = () => 0, keep = 0.9 }) {
  const N = T.length, at = (i, j) => i * NV + j, out = [], w0 = 42 / (NU - 1); let X = [null, null], O = [null, null], a = 0, da = 0, px = null;
  const tick = (p, v, up) => {
    const S = solve(p), sol = solids(S);
    { const o = S.ch.at(-9, 14, 21), ax = px ? (o[0] - px) - (S.dx0 || 0) : 0; px = o[0]; da = (da - sin(a) * 0.05 - (v * 0.03 + ax * 0.012) * cos(a) * 0.5) * 0.94; a = clamp(a + da, -1.2, 1.2); }
    for (const s of [0, 1]) { const top = yoke(S, s ? -1 : 1); let x = X[s], o = O[s];
      if (!x) { x = []; for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) x.push(V.add(top[i], [0, j * (LEN * long(i)) / (NV - 1), (s ? -1 : 1) * j * 1.4])); o = x.map((q) => [...q]); }
      for (let k = 0; k < x.length; k++) { if (k % NV === 0) continue; const q = x[k], d = [(q[0] - o[k][0]) * keep, (q[1] - o[k][1]) * keep, (q[2] - o[k][2]) * keep], fl = abs(v) > 2 ? sin(tick.n * 0.55 + (k % NV) * 0.9 + s) * 0.12 * abs(v) / 4 : 0; o[k] = [q[0] - v, q[1], q[2]]; x[k] = [q[0] + clamp(d[0], -8, 8) - v * 0.16, q[1] + clamp(d[1], -8, 8) + 0.34 + up * 0.08 + fl, q[2] + clamp(d[2], -5, 5) + fl * 0.6]; o[k][0] = q[0]; }
      for (let r = 0; r < 12; r++) { for (let i = 0; i < NU; i++) x[at(i, 0)] = top[i];
        const pull = (m, n, l, wa, wb, only) => { const e = V.sub(n, m), d = V.len(e) || 0.01; if (only && d < l) return; const f = (d - l) / d; for (let c = 0; c < 3; c++) { m[c] += e[c] * f * wa; n[c] -= e[c] * f * wb; } };
        for (let i = 0; i < NU; i++) for (let j = 0; j + 1 < NV; j++) pull(x[at(i, j)], x[at(i, j + 1)], (LEN * long(i)) / (NV - 1), j ? 0.5 : 0, j ? 0.5 : 1);
        for (let j = 1; j < NV; j++) for (let i = 0; i + 1 < NU; i++) { const m = x[at(i, j)], n = x[at(i + 1, j)]; pull(m, n, w0 * 1.1, 0.5, 0.5, true); if (hypot(...V.sub(m, n)) < w0 * 0.55) pull(m, n, w0 * 0.55, 0.25, 0.25); }
        if (r % 3 === 2) for (let k = 0; k < x.length; k++) { if (k % NV === 0) continue; const q = x[k], [m, w] = nearest(sol, q, 6); if (w && m < 2.6) { const n = slope(w, q), f = min(5, 2.6 - m); for (let c = 0; c < 3; c++) { q[c] += n[c] * f; o[k][c] += (q[c] - o[k][c]) * 0.35; } } if (q[1] > -1) { q[1] = -1; o[k][0] += (q[0] - o[k][0]) * 0.4; } } }
      X[s] = x; O[s] = o; }
    tick.n++; };
  tick.n = 0; for (let t = 0; t < 60; t++) tick(T[0].p, 0, 0);
  for (let r = 0; r < (loop ? 3 : 1); r++) for (let t = 0; t < N; t++) { tick(T[t].p, speed(t), vy(t)); if (r === (loop ? 2 : 0) && T[t].mark !== undefined) out[T[t].mark] = { rag: X.map((x) => x.flatMap((q) => q.map((c) => +c.toFixed(1)))), st: +(a / rad).toFixed(1) }; }
  return out;
}
export const grid = (n) => Array.from({ length: NU }, (_, i) => Array.from({ length: NV }, (_, j) => { const k = (i * NV + j) * 3; return [n[k], n[k + 1], n[k + 2]]; }));
void PI; void max;
