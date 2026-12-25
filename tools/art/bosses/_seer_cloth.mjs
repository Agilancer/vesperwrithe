// The Starless Seer's cloak: a cloth of its own (a net of points on threads that do not stretch), hung from his shoulders and worked out tick by tick from
// what he does in a clip, laid over his back, his arms and his legs, caught up wherever a hand of his has hold of its edge; and then drawn as the sheet it is,
// white without and lined with the night. After Vargan's mantle (_vargan_cloth.mjs). Skipped by tools/bake_packs.mjs. There is no wind: standing still it hangs.
import { hash, clamp } from '../px.mjs';
import { V, dist, rad } from './_solid.mjs';
const { sin, cos, abs, max, min, PI, hypot, floor, ceil } = Math;
export const NU = 17, NV = 11, LEN = 111, G0 = 44, GR = 272;   // threads across and down; how long it is; it goes from this far round his near breast to the like place on the far one
export const goes = (i) => (G0 + (GR * i) / (NU - 1)) * rad;
const crv = (P, t) => { const n = P.length - 1, i = clamp(floor(t), 0, n - 1), k = t - i, g = (j) => P[clamp(j, 0, n)], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); return b.map((_, j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * k + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * k * k + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * k * k * k)); };
const slope = (w, q) => { const e = 0.8; return V.unit([dist(w, q[0] + e, q[1], q[2]) - dist(w, q[0] - e, q[1], q[2]), dist(w, q[0], q[1] + e, q[2]) - dist(w, q[0], q[1] - e, q[2]), dist(w, q[0], q[1], q[2] + e) - dist(w, q[0], q[1], q[2] - e)]); };
const nearest = (sol, q, far) => { let m = 1e9, w = null; for (const c of sol) { if (abs(q[0] - c.c[0]) > c.R + far || abs(q[1] - c.c[1]) > c.R + far || abs(q[2] - c.c[2]) > c.R + far) continue; const e = dist(c, ...q); if (e < m) { m = e; w = c; } } return [m, w]; };
export const yoke = (S) => Array.from({ length: NU }, (_, i) => { const g = goes(i), c = cos(g); const s = sin(g); return S.ch.at(10.5 * c - 2.5, S.SH + 4 + 5 * abs(s) ** 2 - 4.5 * max(0, c), 16 * s); });
// T: a pose a tick, { p, mark? }; solids(S): what it may not go into; pins(S, p): [[i, j, point, how firmly]]; speed(t): how fast the ground goes by; vy(t): how fast he goes down
export function cloak(T, { solve, solids, pins, loop, speed = () => 0, vy = () => 0, keep = 0.9 }) {
  const N = T.length, L = LEN / (NV - 1); let X = null, O = null; const out = [], at = (i, j) => i * NV + j;
  const tick = (p, v, dy) => {
    const S = solve(p), top = yoke(S), sol = solids(S), pin = pins(S, p), low = p.low ?? 1e9, sw = p.spin || 0;
    if (!X) { X = []; for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const g = goes(i); X.push(V.add(V.add(top[i], [0, 1, 0], j * L * 0.98), V.add(V.mul(S.ch.F, cos(g)), S.ch.N, sin(g)), j * 1.3 + (j ? 3 + 9 * abs(sin(g)) : 0))); } O = X.map((q) => [...q]); }
    const w0 = hypot(...V.sub(top[5], top[4])), wide = (j) => w0 * (1.02 + 0.155 * j) * (1 + 0.4 * (p.shut || 0));   // (drawn shut, it has to go round his arms as well)
    for (let s = 0; s < 2; s++) {
      for (let k = 0; k < X.length; k++) { if (k % NV === 0) continue; const q = X[k], o = O[k], d = [(q[0] - o[0]) * keep, (q[1] - o[1]) * keep, (q[2] - o[2]) * keep * 0.96]; O[k] = [q[0] - v / 2, q[1], q[2]]; X[k] = [q[0] + clamp(d[0], -9, 9) - v / 2, q[1] + clamp(d[1], -9, 9) + 0.24 - dy * 0.05, q[2] + clamp(d[2], -6, 6)];
        if (sw) { const c = S.ch.o, r = [X[k][0] - c[0], X[k][2] - c[2]], l = hypot(...r) || 1, j = k % NV, f = sw * (j / NV); X[k][0] += (r[0] / l) * f * 0.5 - (r[1] / l) * f; X[k][2] += (r[1] / l) * f * 0.5 + (r[0] / l) * f; X[k][1] += 0.06; } }   // (spun: flung out, and round)
      for (let r = 0; r < 12; r++) {
        for (let i = 0; i < NU; i++) X[at(i, 0)] = top[i]; for (const [i, j, q, f] of pin) { const a = X[at(i, j)]; for (let n = 0; n < 3; n++) a[n] += (q[n] - a[n]) * f; }
        const pull = (a, b, l, wa, wb, only) => { const ex = b[0] - a[0], ey = b[1] - a[1], ez = b[2] - a[2], d = hypot(ex, ey, ez) || 0.01; if (only && d < l) return; const f = (d - l) / d; a[0] += ex * f * wa; a[1] += ey * f * wa; a[2] += ez * f * wa; b[0] -= ex * f * wb; b[1] -= ey * f * wb; b[2] -= ez * f * wb; };
        for (let i = 0; i < NU; i++) for (let j = 0; j + 1 < NV; j++) pull(X[at(i, j)], X[at(i, j + 1)], L, j ? 0.5 : 0, j ? 0.5 : 1);
        for (let j = 1; j < NV; j++) for (let i = 0; i + 1 < NU; i++) { const a = X[at(i, j)], b = X[at(i + 1, j)], w = wide(j); pull(a, b, w, 0.5, 0.5, true); if (hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < w * 0.5) pull(a, b, w * 0.5, 0.25, 0.25); }
        for (let j = 0; j + 2 < NV; j++) for (let i = 0; i < NU; i++) { const a = X[at(i, j)], b = X[at(i, j + 2)]; if (hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < L * 1.6) pull(a, b, L * 1.6, j ? 0.12 : 0, 0.12); }
        if (r % 3 === 2) for (let k = 0; k < X.length; k++) { if (k % NV === 0) continue; const q = X[k], [m, w] = nearest(sol, q, 6); if (w && m < 3.6) { const n = slope(w, q), f = min(5, 3.6 - m), o = O[k]; for (let a = 0; a < 3; a++) { q[a] += n[a] * f; o[a] += (q[a] - o[a]) * 0.35; } } if (q[1] > low) { q[1] = low; O[k][0] += (q[0] - O[k][0]) * 0.4; } }
      }
    } };
  // (put on: standing straight with his arms at his sides, and only then brought to how he stands, so that it lies over them and behind him, and never through him)
  const p = T[0].p, mx = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), hung = p.gN === null || p.gN === undefined, down = [2, 74, 15], up = { hip: [p.hip[0], 88], lean: 1, bend: -5, twist: 0, fN: [p.hip[0] - 9, 8, 12], fF: [p.hip[0] + 17, 16, -10], hold: 0, holdF: 0, shut: 0, wind: 0, spin: 0, low: 0, ...(hung ? { hN: down } : {}) }, flat = p.low === null || p.low === undefined;
  const to = (t) => { const q = { ...p }; for (const [k, v] of Object.entries(up)) { const w = p[k] ?? (k === 'hN' ? down : 0); q[k] = Array.isArray(v) ? mx(v, w, t) : v + (w - v) * t; } if (flat) q.low = null; return q; };
  for (let t = 0; t < 30; t++) tick(to(0), 0, 0); for (let t = 0; t < 40; t++) tick(to(t / 40), 0, 0); for (let t = 0; t < 40; t++) tick(p, 0, 0);
  for (let r = 0; r < (loop ? 3 : 1); r++) for (let t = 0; t < N; t++) { tick(T[t].p, speed(t), vy(t)); if (r === (loop ? 2 : 0) && T[t].mark !== undefined) out[T[t].mark] = X.flatMap((q) => q.map((a) => +a.toFixed(1))); }
  return out;
}

// ---------------------------------------------------------------- any sheet, drawn into a picture of _solid.mjs: P[a][b] its points; what(u, v, inside, n, light) its stuff
export function sheet(Q, name, D, what, o = {}) {
  const { W, H, OX, OY } = o, UU = D.length - 1, VV = D[0].length - 1, N = (a, b) => V.unit(V.cross(V.sub(D[a][min(VV, b + 1)], D[a][max(0, b - 1)]), V.sub(D[min(UU, a + 1)][b], D[max(0, a - 1)][b])));
  const id = Q.groups.push(null) - 1, under = new Map(); Q.groups[id] = { name, solids: [], noShadow: true, cast: o.cast ?? 0.12, ao: o.ao ?? 0.4, selfSeam: o.selfSeam ?? 3.2, b: { x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9, z0: 0, z1: 0 }, mat: (q, n, v) => { const s = under.get(floor(q[1] + OY) * W + floor(q[0] + OX)); return what(s, v, n, q); } };
  const PT = D.map((c, a) => c.map((q, b) => ({ x: q[0] + OX, y: q[1] + OY, z: q[2], n: N(a, b), u: a / UU, v: b / VV })));
  const tri = (A, B, C) => { const x0 = max(0, floor(min(A.x, B.x, C.x))), x1 = min(W - 1, ceil(max(A.x, B.x, C.x))), y0 = max(0, floor(min(A.y, B.y, C.y))), y1 = min(H - 1, ceil(max(A.y, B.y, C.y))), den = (B.y - C.y) * (A.x - C.x) + (C.x - B.x) * (A.y - C.y); if (abs(den) < 1e-6) return;
    for (let Y = y0; Y <= y1; Y++) for (let X = x0; X <= x1; X++) { const px = X + 0.5, py = Y + 0.5, a = ((B.y - C.y) * (px - C.x) + (C.x - B.x) * (py - C.y)) / den, b = ((C.y - A.y) * (px - C.x) + (A.x - C.x) * (py - C.y)) / den, c = 1 - a - b; if (a < -0.02 || b < -0.02 || c < -0.02) continue; const z = a * A.z + b * B.z + c * C.z, k = Y * W + X; if (z <= (under.has(k) ? under.get(k).z : -1e9)) continue;
      const u = a * A.u + b * B.u + c * C.u, v = a * A.v + b * B.v + c * C.v; if (o.cut && o.cut(u, v)) continue; let n = V.unit([a * A.n[0] + b * B.n[0] + c * C.n[0], a * A.n[1] + b * B.n[1] + c * C.n[1], a * A.n[2] + b * B.n[2] + c * C.n[2]]); const inn = (o.flip ? -1 : 1) * n[2] < 0; if (n[2] < 0) n = V.mul(n, -1); under.set(k, { z, n, u, v, in: inn }); } };
  for (let a = 0; a < UU; a++) for (let b = 0; b < VV; b++) { tri(PT[a][b], PT[a + 1][b], PT[a][b + 1]); tri(PT[a + 1][b], PT[a + 1][b + 1], PT[a][b + 1]); }
  for (const [k, s] of under) if (s.z > Q.z[k] || (o.over && !s.in && o.over.has(Q.g[k]) && s.z > Q.z[k] - 26)) { Q.z[k] = max(s.z, Q.g[k] ? Q.z[k] + (s.z > Q.z[k] ? 0 : 4) : -1e6); Q.g[k] = id; Q.nx[k] = s.n[0]; Q.ny[k] = s.n[1]; Q.nz[k] = s.n[2]; }
  return { id, under, flat: () => { for (const [k, s] of under) if (Q.g[k] === id) Q.z[k] = s.z; } };   // (flat: when it has been lit, its own lie again, for the seams)
}
// the net made fine, lifted clear of him, and pleated: gathered at the yoke, opening downward
export const FOLDS = 8.5;
export function fine(cl, solids, amp = 1) {
  const at = (i, j) => { const k = (i * NV + j) * 3; return [cl[k], cl[k + 1], cl[k + 2]]; }, M = 5, UU = (NU - 1) * M, VV = (NV - 1) * M, rows = Array.from({ length: NV }, (_, j) => Array.from({ length: NU }, (_, i) => at(i, j))), G = [];
  for (let a = 0; a <= UU; a++) { const col = rows.map((R) => crv(R, a / M)); G.push(Array.from({ length: VV + 1 }, (_, b) => crv(col, b / M))); }
  const lift = (D, d, lo) => { for (let a = 0; a <= UU; a++) for (let b = 2; b <= VV; b++) { const q = D[a][b], [m, w] = nearest(solids, q, 4); if (!w || m > d || m < lo) continue; D[a][b] = V.add(q, slope(w, q), d - m); } }; lift(G, 2.6, -11); lift(G, 2.6, -11);
  const N = (a, b) => V.unit(V.cross(V.sub(G[a][min(VV, b + 1)], G[a][max(0, b - 1)]), V.sub(G[min(UU, a + 1)][b], G[max(0, a - 1)][b])));
  const D = G.map((c, a) => c.map((q, b) => { const u = a / UU, v = b / VV, s = wave(u, v); return V.add(q, N(a, b), (s > 0 ? s ** 0.7 : -((-s) ** 1.3)) * (1.5 + 2.6 * min(1, v * 1.5)) * amp); })); lift(D, 1.5, -9); return D;
}
export const wave = (u, v) => sin(u * PI * 2 * FOLDS + sin(v * 3.1 + u * 9) * 0.9 + sin(u * 13) * 0.8);
void hash;
