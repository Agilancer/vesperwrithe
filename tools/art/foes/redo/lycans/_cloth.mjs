// A length of cloth hung on one of the werewolves (the Duskrend's cape). It is a grid of points let down strand by strand from an upper edge: each
// strand falls, or streams, or stands out as it is told, a step at a time, and wherever it comes against a solid of the body it is put out on to its
// skin and goes on from there; so it lies along a back, falls plumb off a rump, and shows a muzzle through itself. Then it is laid into the picture
// at its own depth: arms come out before it, the tail goes in behind it, and where it turns over the lining shows.
import { V, clamp, lerp, dist, LIGHT } from './_beast.mjs';
import { INK } from './_beast.mjs';

// top(u) -> [x, y, z]; out(u) -> the way out from the body there (level); fall(u, v) -> which way it would go by itself; len(u) px
export function drape({ top, out, fall, len, solids = [], nu = 36, nv = 22, off = 1.5, slip = 0, fold = 0, folds = 5, ph = 0 }) {
  const near = (p) => { let d = 1e3; for (const q of solids) { if (Math.hypot(p[0] - q.c[0], p[1] - q.c[1], p[2] - q.c[2]) - q.R > d) continue; const e = dist(q, ...p); if (e < d) d = e; } return d; };
  const push = (p) => { let hit = false; for (let i = 0; i < 7; i++) { const d = near(p); if (d >= off) break; hit = true; const e = 0.6, n = V.unit([near([p[0] + e, p[1], p[2]]) - near([p[0] - e, p[1], p[2]]), near([p[0], p[1] + e, p[2]]) - near([p[0], p[1] - e, p[2]]), near([p[0], p[1], p[2] + e]) - near([p[0], p[1], p[2] - e])]); p = V.add(p, n, off - d + 0.05); } return [p, hit]; };
  const G = []; for (let i = 0; i <= nu; i++) { const u = i / nu, o = out(u), st = len(u) / nv; let [p, hit] = push(top(u)); const S = [p]; for (let j = 1; j <= nv; j++) { let d = fall(u, j / nv); if (hit && slip) d = V.unit(V.add(d, o, slip)); const p0 = p; [p, hit] = push(V.add(p0, d, st)); if (hit) { p = push(V.add(p0, V.unit(V.sub(p, p0)), st))[0]; } if (p[1] > -1.2) p = [p[0], -1.2, p[2]]; S.push(p); } G.push(S); }
  let s = 0; const N = G.map((c, i) => c.map((_, j) => { const n = V.unit(V.cross(V.sub(c[Math.min(nv, j + 1)], c[Math.max(0, j - 1)]), V.sub(G[Math.min(nu, i + 1)][j], G[Math.max(0, i - 1)][j]))); s += V.dot(n, out(i / nu)); return n; })), sg = s < 0 ? -1 : 1;
  return G.map((c, i) => c.map((q, j) => V.add(q, N[i][j], sg * fold * Math.pow(j / nv, 0.8) * (0.5 + 0.5 * Math.sin(((i / nu) * folds + ph) * 2 * Math.PI + j * 0.05)))));
}
// G: the grid; R the ramp of its face, B of its lining; hem: { R: [..], w } a border; out(u) as above, to tell the face from the lining
export function lay(L, Q, G, R, B, o = {}) {
  const { W, H, OX, OY } = Q, nu = G.length - 1, nv = G[0].length - 1, z = new Float32Array(W * H).fill(-1e6), I = new Int8Array(W * H).fill(-1), F = new Uint8Array(W * H), N = [];
  for (let i = 0; i <= nu; i++) N.push(G[i].map((_, j) => { const a = V.sub(G[Math.min(nu, i + 1)][j], G[Math.max(0, i - 1)][j]), b = V.sub(G[i][Math.min(nv, j + 1)], G[i][Math.max(0, j - 1)]); return V.unit(V.cross(b, a)); }));
  let s = 0; for (let i = 0; i <= nu; i++) s += V.dot(N[i][nv >> 1], o.out(i / nu)); const sg = s < 0 ? -1 : 1, cuts = o.cuts || [0.06, 0.26, 0.46, 0.66, 0.86];
  const tri = (A, B2, C) => { const [a, b, c] = [A, B2, C].map(([i, j]) => [G[i][j][0] + OX, G[i][j][1] + OY, G[i][j][2], i, j]), D = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]); if (Math.abs(D) < 1e-6) return;
    for (let Y = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]) - 0.5)); Y <= Math.min(OY - 1, Math.max(a[1], b[1], c[1]) + 0.5); Y++) for (let X = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]) - 0.5)); X <= Math.min(W - 1, Math.max(a[0], b[0], c[0]) + 0.5); X++) {
      const px = X + 0.5 - a[0], py = Y + 0.5 - a[1], w1 = (px * (c[1] - a[1]) - (c[0] - a[0]) * py) / D, w2 = ((b[0] - a[0]) * py - px * (b[1] - a[1])) / D, w0 = 1 - w1 - w2; if (w0 < -0.02 || w1 < -0.02 || w2 < -0.02) continue;
      const k = Y * W + X, zz = w0 * a[2] + w1 * b[2] + w2 * c[2]; if (zz <= z[k]) continue; z[k] = zz;
      const n0 = N[a[3]][a[4]], n1 = N[b[3]][b[4]], n2 = N[c[3]][c[4]]; let n = V.mul(V.unit([0, 1, 2].map((q) => w0 * n0[q] + w1 * n1[q] + w2 * n2[q])), sg); const face = n[2] >= 0; if (!face) n = V.mul(n, -1);
      const u = (w0 * a[3] + w1 * b[3] + w2 * c[3]) / nu, v = (w0 * a[4] + w1 * b[4] + w2 * c[4]) / nv, t = 0.36 + 0.6 * V.dot(n, LIGHT) + (face ? 0 : -0.06) + (o.dv || 0) - (o.deep ? o.deep(u, v) : 0); let i = 0; while (i < cuts.length && t > cuts[i]) i++;
      I[k] = i; F[k] = (face ? 1 : 2) | (o.hem && v > 1 - o.hem.w ? 4 : 0); } };
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { tri([i, j], [i + 1, j], [i + 1, j + 1]); tri([i, j], [i + 1, j + 1], [i, j + 1]); }
  // the lining shows as a turned edge three wide at least, or not at all
  { const lin = (k) => I[k] >= 0 && !(F[k] & 1), keep2 = new Uint8Array(W * H); for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x; let all = true; for (let b = -1; b <= 1 && all; b++) for (let a = -1; a <= 1; a++) if (!lin(k + b * W + a)) { all = false; break; } if (all) for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) keep2[k + b * W + a] = 1; } for (let k = 0; k < W * H; k++) if (lin(k) && !keep2[k]) F[k] = 1 | (F[k] & 4); }
  for (let t = 0; t < 3; t++) { const S = Int8Array.from(I); for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x; if (S[k] < 0) continue; const cn = new Float32Array(9); for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const q = k + b * W + a; if (S[q] >= 0 && F[q] === F[k]) cn[S[q]] += a || b ? 1 : 1.5; } let m = cn[S[k]], bi = S[k]; for (let c = 0; c < 9; c++) if (cn[c] > m) { m = cn[c]; bi = c; } I[k] = bi; } }
  const keep = (Q.keep ??= new Set()), up = o.up ?? 1, on = new Set(), free = (k) => I[k] >= 0 && (!Q.g[k] || Q.z[k] < z[k] + up); for (let k = 0; k < W * H; k++) if (free(k)) on.add(k);
  // where one fold lies over another there is a line, and it is a line: no stitches
  const ed = new Set(); for (const k of on) if ([k + 1, k - 1, k + W, k - W].some((q) => on.has(q) && z[q] - z[k] > 5)) ed.add(k);
  const seen = new Set(); for (const k0 of [...ed]) { if (seen.has(k0)) continue; const c = [k0]; seen.add(k0); for (let i = 0; i < c.length; i++) for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const q = c[i] + b * W + a; if (ed.has(q) && !seen.has(q)) { seen.add(q); c.push(q); } } if (c.length < 6) for (const q of c) ed.delete(q); }
  for (const k of on) { const T = F[k] & 4 && F[k] & 1 ? o.hem.R : F[k] & 1 ? R : B; let c = T[clamp(I[k], 0, T.length - 1)];
    for (const q of [k + 1, k - 1, k + W, k - W]) if (on.has(q) ? ed.has(k) : Q.g[q] && L.d[q] && !(o.root && z[k] < Q.z[q])) { c = on.has(q) ? T[0] : INK; break; }
    L.d[k] = c; }
  for (const k of on) { keep.add(k); Q.g[k] = Q.g[k] > 0 ? -1 : -1; Q.z[k] = z[k]; }
  return on;
}
