// Vargan's mantle: a cloth of its own (a net of points on threads that do not stretch), hung from his shoulders and run tick by tick through a clip, laid
// over his back, his haunches and his arms and dragged on the floor, and then drawn as the sheet it is. Skipped by tools/bake_packs.mjs.
import { V, clamp, crv, hash, skinAt, dist, LIGHT } from '../foes/redo/lycans/_beast.mjs';
const { sin, cos, abs, max, min, PI, hypot, floor, ceil } = Math, rad = PI / 180;
export const NU = 14, NV = 10;   // threads across, and down
const EDGE = (i) => (112 - 186 * (i / (NU - 1))) * rad;   // round his shoulders: from the brooch, over the near one and the back of his neck, to the far one
// where its collar lies on him: in his chest's own axes, once and for all
let RING = null;
function ring(S, trunk) {
  if (RING) return RING; const g = { solids: trunk(S) }, R = [];
  for (let i = 0; i < NU; i++) { const a = EDGE(i), c = S.che.at(-2, 17 + 3 * cos(a), 0), { s, n } = skinAt(g, c, V.add(V.add(V.mul(S.che.F, -cos(a)), S.che.N, sin(a)), S.che.U, 0.25)); R.push(S.che.inv(V.add(s, n, 4))); }
  return (RING = R);
}
export const LEN = 92;
// run: poses with ticks -> each pose with `cl`, the points of the net. solids(S): what it may not go into. go(t): how fast the ground goes by at tick t
export function mantle(T, { solve, trunk, more, loop, speed = () => 0, len = (p) => (p.mant < 1 ? 0.7 : 1) }) {
  const N = T.length; let X = null, O = null, L0 = 0; const out = [], rest = (S) => ring(S, trunk).map((c) => S.che.at(...c));
  const tick = (p, v) => {
    const S = solve(p), top = rest(S), sol = [...trunk(S), ...more(S)], L = (LEN * len(p)) / (NV - 1), low = p.free ? 1e9 : -1.5;
    if (!X) { X = top.map((q, i) => Array.from({ length: NV }, (_, j) => { const a = EDGE(i); const d = V.unit(V.add(V.add(V.mul(S.che.U, -1), S.che.F, -0.35 * cos(a)), S.che.N, 0.4 * sin(a))); return V.add(q, d, j * L * 0.98); })); O = X.map((c) => c.map((q) => [...q])); }
    if (L0 && L0 !== L) { const r = L / L0; X = X.map((c) => c.map((_, j) => crv(c, j * min(1, r)))); O = X.map((c) => c.map((q) => [...q])); } L0 = L;   // (torn off short: what hangs yet hangs where it hung)
    const flat = S.che.U[0] ** 2 + S.che.U[2] ** 2, lie = V.unit(V.add([0, 1, 0], V.mul(S.che.U, -1), 0.1 + flat * 1.7)); const wide = (j) => { const w0 = hypot(...V.sub(top[1], top[0])); return w0 * (1.06 + 0.13 * j); };
    for (let s = 0; s < 2; s++) {
      for (let i = 0; i < NU; i++) for (let j = 1; j < NV; j++) { const q = X[i][j], o = O[i][j], k = 0.9, R0 = V.add(top[i], lie, j * L * 0.96), h = 0.006 + flat * 0.014, d = [(q[0] - o[0]) * k + (R0[0] - q[0]) * h, (q[1] - o[1]) * k + (R0[1] - q[1]) * h, (q[2] - o[2]) * k * 0.9 + (R0[2] - q[2]) * h]; O[i][j] = [q[0] - v / 2, q[1], q[2]]; X[i][j] = [q[0] + clamp(d[0], -9, 9) - v / 2, q[1] + clamp(d[1], -9, 9) + 0.2, q[2] + clamp(d[2], -4, 4)]; }
      for (let r = 0; r < 14; r++) { for (let i = 0; i < NU; i++) X[i][0] = top[i];
        const pull = (a, b, l, wa, wb, only) => { const ex = b[0] - a[0], ey = b[1] - a[1], ez = b[2] - a[2], d = hypot(ex, ey, ez) || 0.01; if (only && d < l) return; const f = (d - l) / d; a[0] += ex * f * wa; a[1] += ey * f * wa; a[2] += ez * f * wa; b[0] -= ex * f * wb; b[1] -= ey * f * wb; b[2] -= ez * f * wb; };
        for (let i = 0; i < NU; i++) for (let j = 0; j + 1 < NV; j++) pull(X[i][j], X[i][j + 1], L, j ? 0.5 : 0, j ? 0.5 : 1);
        for (let j = 1; j < NV; j++) for (let i = 0; i + 1 < NU; i++) { const w = wide(j); pull(X[i][j], X[i + 1][j], w, 0.5, 0.5, true); const e = V.sub(X[i + 1][j], X[i][j]); if (V.len(e) < w * 0.62) pull(X[i][j], X[i + 1][j], w * 0.62, 0.3, 0.3); }
        for (let j = 0; j + 2 < NV; j++) for (let i = 0; i < NU; i++) { const a = X[i][j], b = X[i][j + 2], e = V.len(V.sub(b, a)); if (e < L * 1.5) pull(a, b, L * 1.5, j ? 0.12 : 0, 0.12); }
        if (r % 3 === 2 || r === 13) for (let i = 0; i < NU; i++) for (let j = 1; j < NV; j++) { const q = X[i][j]; let m = 1e9, w = null; for (const c of sol) { if (hypot(q[0] - c.c[0], q[1] - c.c[1], q[2] - c.c[2]) > c.R + 6) continue; const e = dist(c, ...q); if (e < m) { m = e; w = c; } }
          if (w && m < 4.6) { const e = 0.8, n = V.unit([dist(w, q[0] + e, q[1], q[2]) - dist(w, q[0] - e, q[1], q[2]), dist(w, q[0], q[1] + e, q[2]) - dist(w, q[0], q[1] - e, q[2]), dist(w, q[0], q[1], q[2] + e) - dist(w, q[0], q[1], q[2] - e)]), f = min(5, 4.6 - m); q[0] += n[0] * f; q[1] += n[1] * f; q[2] += n[2] * f; const o = O[i][j]; o[0] += (q[0] - o[0]) * 0.4; o[1] += (q[1] - o[1]) * 0.4; o[2] += (q[2] - o[2]) * 0.4; }
          if (q[1] > low) { q[1] = low; O[i][j][0] += (q[0] - O[i][j][0]) * 0.4; } } }
    } };
  for (let t = 0; t < 90; t++) tick(T[0].p, 0);
  for (let r = 0; r < (loop ? 4 : 1); r++) for (let t = 0; t < N; t++) { tick(T[t].p, speed(t)); if (r === (loop ? 3 : 0) && T[t].mark !== undefined) out[T[t].mark] = X.flatMap((c) => c.flatMap((q) => q.map((a) => +a.toFixed(1)))); }
  return out;
}
// ---------------------------------------------------------------- the sheet drawn into his picture: its folds, its torn hem, its lining where it turns over
export function drape(Q, cl, p, { RED, LINING, CR, GILT, solids = [] }) {
  const { W, H, OX, OY } = Q, at = (i, j) => { const k = (i * NV + j) * 3; return [cl[k], cl[k + 1], cl[k + 2]]; }, M = 4, UU = (NU - 1) * M, VV = (NV - 1) * M, G = Array.from({ length: UU + 1 }, () => []);
  const row = (j) => Array.from({ length: NU }, (_, i) => at(i, j)); const rows = Array.from({ length: NV }, (_, j) => row(j));
  for (let a = 0; a <= UU; a++) { const col = rows.map((R) => crv(R, a / M)); for (let b = 0; b <= VV; b++) G[a][b] = crv(col, b / M); }
  // no elbow, no knee through it: whatever of the sheet lies inside him is lifted onto him
  const near = (q) => { let m = 1e9, w = null; for (const c of solids) { if (hypot(q[0] - c.c[0], q[1] - c.c[1], q[2] - c.c[2]) > c.R + 4) continue; const e = dist(c, ...q); if (e < m) { m = e; w = c; } } return [m, w]; };
  for (let r = 0; r < 2; r++) for (let a = 0; a <= UU; a++) for (let b = 3; b <= VV; b++) { const q = G[a][b], [m, w] = near(q); if (!w || m > 3.2 || m < -11) continue; const e = 0.8, n = V.unit([dist(w, q[0] + e, q[1], q[2]) - dist(w, q[0] - e, q[1], q[2]), dist(w, q[0], q[1] + e, q[2]) - dist(w, q[0], q[1] - e, q[2]), dist(w, q[0], q[1], q[2] + e) - dist(w, q[0], q[1], q[2] - e)]); G[a][b] = V.add(q, n, 3.2 - m); }
  const N0 = (a, b) => { const u = V.sub(G[min(UU, a + 1)][b], G[max(0, a - 1)][b]), v = V.sub(G[a][min(VV, b + 1)], G[a][max(0, b - 1)]); return V.unit(V.cross(v, u)); };
  const rag = p.mant < 1 ? 1 : 0;
  // pleats: it is gathered at the collar and opens downward
  const FOLD = rag ? 7 : 5.5, wave = (u, v) => sin(u * PI * 2 * FOLD + sin(v * 3.4 + u * 11) * 0.9 + sin(u * 14) * 0.7), fo = (a, b) => { const u = a / UU, v = b / VV, s = wave(u, v); return (s > 0 ? Math.pow(s, 0.7) : -Math.pow(-s, 1.3)) * (rag ? 2.4 + 4.4 * min(1, v * 2.4) : 0.8 + 3.8 * min(1, v * 1.6)); };
  const D = G.map((c, a) => c.map((q, b) => V.add(q, N0(a, b), fo(a, b))));
  // (and no trough of a fold lets him show through it)
  for (let a = 0; a <= UU; a++) for (let b = 3; b <= VV; b++) { const q = D[a][b], [m, w] = near(q); if (!w || m > 1.8 || m < -9) continue; const e = 0.8, n = V.unit([dist(w, q[0] + e, q[1], q[2]) - dist(w, q[0] - e, q[1], q[2]), dist(w, q[0], q[1] + e, q[2]) - dist(w, q[0], q[1] - e, q[2]), dist(w, q[0], q[1], q[2] + e) - dist(w, q[0], q[1], q[2] - e)]); D[a][b] = V.add(q, n, 1.8 - m); }
  const N = (a, b) => { const u = V.sub(D[min(UU, a + 1)][b], D[max(0, a - 1)][b]), v = V.sub(D[a][min(VV, b + 1)], D[a][max(0, b - 1)]); return V.unit(V.cross(v, u)); }, NN = D.map((c, a) => c.map((_, b) => N(a, b)));
  // torn: how far down it still goes at u, and a few holes in it
  const deep = (u) => { if (rag) { const B = [0, 0.1, 0.19, 0.31, 0.4, 0.52, 0.63, 0.78, 0.89, 1.001], T = [0.66, 1, 0.58, 0.92, 0.5, 1, 0.68, 0.94, 0.6], U = [0.4, 0.3, 0.44, 0.34, 0.4, 0.28, 0.42, 0.36, 0.44, 0.4]; let i = 0; while (i < 8 && u > B[i + 1]) i++; const t = (u - B[i]) / (B[i + 1] - B[i]), c = 0.36 + 0.3 * hash(i, 4), n = t < c ? U[i] : U[i + 1], e = t < c ? t / c : (1 - t) / (1 - c); return n + (T[i] - n) * min(1, e * 1.7) - 0.05 * abs(t - c); } const i = floor(u * 15), f = u * 15 - i, h0 = hash(i, 5), h1 = hash(i + 1, 5), t = abs(f - 0.5) * 2; return 1 - 0.1 * h0 - (h0 > 0.55 ? 0.17 * (1 - t) * h0 : 0.05 * (1 - t)) - 0.03 * h1; };
  const id = Q.groups.push({ name: 'mantle', solids: [], R: RED, cuts: CR, noShadow: true, cast: 0.12, ao: 0.4, selfSeam: 3.2, b: { x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9, z0: 0, z1: 0 }, mat: (q, n, v, s) => (s.in ? { R: LINING, v: v - 0.06, cuts: CR } : s.gilt ? { R: GILT, v: v + 0.12, cuts: [0.2, 0.44, 0.7, 0.98] } : { R: RED, v: v * 1.04 - 0.05 + (s.hem ? 0.12 : 0) + (s.f < (rag ? -0.3 : -0.72) ? -0.24 : s.f > (rag ? 0.5 : 0.8) ? 0.15 : 0), cuts: CR }) }) - 1;
  const under = new Map(), tri = (A, B, C) => { const x0 = max(0, floor(min(A.x, B.x, C.x))), x1 = min(W - 1, ceil(max(A.x, B.x, C.x))), y0 = max(0, floor(min(A.y, B.y, C.y))), y1 = min(H - 1, ceil(max(A.y, B.y, C.y))), den = (B.y - C.y) * (A.x - C.x) + (C.x - B.x) * (A.y - C.y); if (abs(den) < 1e-6) return;
    for (let Y = y0; Y <= y1; Y++) for (let X = x0; X <= x1; X++) { const px = X + 0.5, py = Y + 0.5, a = ((B.y - C.y) * (px - C.x) + (C.x - B.x) * (py - C.y)) / den, b = ((C.y - A.y) * (px - C.x) + (A.x - C.x) * (py - C.y)) / den, c = 1 - a - b; if (a < -0.02 || b < -0.02 || c < -0.02) continue; const z = a * A.z + b * B.z + c * C.z, k = Y * W + X; if (z <= (under.has(k) ? under.get(k)[0] : -1e9)) continue; const u = a * A.u + b * B.u + c * C.u, v = a * A.v + b * B.v + c * C.v, e = deep(u); if (v > e || (p.piece && v < 0.44 + 0.07 * abs(((u * 9 + 0.3) % 1) - 0.5) * 2 + 0.05 * sin(u * 23))) continue; let n = V.unit([a * A.n[0] + b * B.n[0] + c * C.n[0], a * A.n[1] + b * B.n[1] + c * C.n[1], a * A.n[2] + b * B.n[2] + c * C.n[2]]); const inn = n[2] < 0; if (inn) n = V.mul(n, -1); under.set(k, [z, n, { in: inn, hem: v > e - 0.03, f: wave(u, v) * min(1, 0.4 + v * 1.4), gilt: !rag && v > 0.74 && v < 0.768, t: 0, c: [0, 0, 0], ra: 1, rb: 1, rc: 1 }]); } };
  const pt = (a, b) => { const q = D[a][b], n = NN[a][b]; return { x: q[0] + OX, y: q[1] + OY, z: q[2], n, u: a / UU, v: b / VV }; }, PT = D.map((c, a) => c.map((_, b) => pt(a, b)));
  for (let a = 0; a < UU; a++) for (let b = 0; b < VV; b++) { const A = PT[a][b], B = PT[a + 1][b], C = PT[a][b + 1], E = PT[a + 1][b + 1]; tri(A, B, C); tri(B, E, C); }
  const lay = (k) => { const [z, n, t] = under.get(k); Q.z[k] = max(z, Q.z[k]); Q.g[k] = id; Q.n[k] = n; Q.s[k] = t; }, lost = new Set(); for (const [k, [z]] of under) if (z > Q.z[k]) lay(k); else lost.add(k);
  // and where a knee or an elbow of him still comes up in the middle of the sheet, with cloth all round it, it goes on over it
  for (const k0 of [...lost]) { if (!lost.has(k0)) continue; const isle = [k0]; let whole = true; lost.delete(k0); for (let i = 0; i < isle.length; i++) { const k = isle[i]; if (!/^(trunk|leg|arm|foot|hand)/.test((Q.groups[Q.g[k]] || {}).name || '')) whole = false; for (const m of [k - 1, k + 1, k - W, k + W]) { if (lost.has(m)) { lost.delete(m); isle.push(m); } else if (Q.g[m] !== id && !isle.includes(m)) whole = false; } } if (whole && isle.length < 520) for (const k of isle) lay(k); }
}
void LIGHT;
// torn off him: the same net with nothing to hang by, down through the air and into a heap on the boards behind him. at: which ticks to keep
export function fallen(cl, at) {
  const L = LEN / (NV - 1), X = Array.from({ length: NU }, (_, i) => Array.from({ length: NV }, (_, j) => { const k = (i * NV + j) * 3; return [cl[k], cl[k + 1], cl[k + 2]]; })), O = X.map((c) => c.map((q) => [q[0] + 1.1, q[1] + 0.6, q[2]])), w = X.map((c, i) => (i + 1 < NU ? c.map((q, j) => max(3, hypot(...V.sub(X[i + 1][j], q)))) : null)), out = [], bed = (i, j) => -1.5 - 6.5 * abs(sin(i * 1.15 + j * 0.8)) * (0.4 + 0.6 * hash(i, j, 3)) * (j > 7 || i < 1 || i > NU - 2 ? 0.3 : 1);
  for (let t = 0; t <= at[at.length - 1]; t++) {
    if (at.includes(t)) out.push(X.flatMap((c) => c.flatMap((q) => q.map((a) => +a.toFixed(1)))));
    for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const q = X[i][j], o = O[i][j], g = q[1] >= bed(i, j) - 0.6, f = g ? 0.5 : 0.93, d = [(q[0] - o[0]) * f, (q[1] - o[1]) * f, (q[2] - o[2]) * f]; O[i][j] = [...q]; X[i][j] = [q[0] + d[0] + (g ? 0 : 0.16 * sin(t * 0.17 + j * 0.5 + i * 0.3)), q[1] + d[1] + 0.27, q[2] + d[2]]; }
    for (let r = 0; r < 10; r++) { const pull = (a, b, l, only) => { const e = V.sub(b, a), d = V.len(e) || 0.01; if (only && d < l) return; const f = ((d - l) / d) * 0.5; for (let n = 0; n < 3; n++) { a[n] += e[n] * f; b[n] -= e[n] * f; } };
      for (let i = 0; i < NU; i++) for (let j = 0; j + 1 < NV; j++) pull(X[i][j], X[i][j + 1], L, j > 4); for (let i = 0; i + 1 < NU; i++) for (let j = 0; j < NV; j++) pull(X[i][j], X[i + 1][j], w[i][j] * 0.8, true); for (const [i, c] of X.entries()) for (const [j, q] of c.entries()) if (q[1] > bed(i, j)) q[1] = bed(i, j); }
  }
  return out;
}

// ---------------------------------------------------------------- the chain that hangs from his collar
export const NODES = 9, LINK = 6.6;
export function rope(T, { solve, loop, speed = () => 0 }) {
  const N = T.length, out = []; let P = null, O = null, was = null; const S = 4;
  const tick = (p, v) => { const q = solve(p).ring, low = p.free ? 1e9 : -4; if (!P) { P = Array.from({ length: NODES }, (_, i) => { const y = q[1] + i * LINK; return y > low ? [q[0] + (y - low) * 0.9 - 4, low] : [q[0], y]; }); O = P.map((a) => [...a]); was = q; }
    for (let s = 1; s <= S; s++) { const h = [was[0] + (q[0] - was[0]) * s / S, was[1] + (q[1] - was[1]) * s / S]; for (let i = 1; i < NODES; i++) { const a = P[i], o = O[i], f = a[1] > low - 1 ? 0.8 : 0.988, dx = (a[0] - o[0]) * f, dy = (a[1] - o[1]) * f; O[i] = [a[0] - v / S, a[1]]; P[i] = [a[0] + dx - v / S, a[1] + dy + 0.034]; }
      for (let k = 0; k < 20; k++) { P[0] = [...h]; for (let i = 0; i + 1 < NODES; i++) { const a = P[i], b = P[i + 1], ex = b[0] - a[0], ey = b[1] - a[1], l = hypot(ex, ey) || 0.01, d = (l - LINK) / l, wa = i ? 0.5 : 0, wb = i ? 0.5 : 1; a[0] += ex * d * wa; a[1] += ey * d * wa; b[0] -= ex * d * wb; b[1] -= ey * d * wb; } for (let i = 1; i < NODES; i++) if (P[i][1] > low) P[i][1] = low; } }
    was = q; return q[2]; };
  for (let t = 0; t < 80; t++) tick(T[0].p, 0);
  for (let r = 0; r < (loop ? 4 : 1); r++) for (let t = 0; t < N; t++) { const z = tick(T[t].p, speed(t)); if (r === (loop ? 3 : 0) && T[t].mark !== undefined) out[T[t].mark] = P.map((q) => [+q[0].toFixed(1), +q[1].toFixed(1), +z.toFixed(1)]); }
  return out;
}
