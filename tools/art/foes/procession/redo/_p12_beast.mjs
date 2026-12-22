// The solids the Coffin Stag and the Skinwalker are made of: a copy of ../../redo/lycans/_beast.mjs (22 December 2026), kept
// here so that a change made there for the werewolves cannot move these two. A skeleton in three dimensions, bones and
// muscles set on it as solids that run into one another, the whole looked at once under the engine's one lamp, every pixel
// one step of one master ramp; then the coat, in locks laid like shingles. Nothing is ever a turned or a scaled bitmap.
// At the foot of it: what hangs from them (hangs, follows), worked out through each clip.
//
// Space: x right, y down, z toward the eye; feet on y = 0; the beast faces +x. A part's own axes: [f, u, r], forward,
// up, and out to his near side.
import { Img, C, clamp, lerp, hash } from '../../../px.mjs';
import { LIGHT, OUTLINE } from '../../../rig.mjs';
export { Img, C, clamp, lerp, hash, LIGHT };
export const rad = Math.PI / 180, INK = OUTLINE;

export const V = {
  add: (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len: (a) => Math.hypot(a[0], a[1], a[2]), mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  unit: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, mix: (a, b, t = 0.5) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
};
// a part's own axes at o: turned to the eye by yaw, its fore end down by pitch, rolled by roll; rest: the point of it that lies on o
export function frameOf(o, yaw, pitch, rest = [0, 0, 0], roll = 0) {
  const cy = Math.cos(yaw * rad), sy = Math.sin(yaw * rad), cp = Math.cos(pitch * rad), sp = Math.sin(pitch * rad);
  const F = [cy * cp, sp, sy * cp]; let U = [cy * sp, -cp, sy * sp], N = [-sy, 0, cy];
  if (roll) { const c = Math.cos(roll * rad), s = Math.sin(roll * rad), U2 = V.add(V.mul(U, c), N, s), N2 = V.add(V.mul(N, c), U, -s); U = U2; N = N2; }
  return axes(o, F, U, N, rest);
}
export function axes(o, F, U, N, rest = [0, 0, 0]) {
  const dirOf = (f, u, r = 0) => [F[0] * f + U[0] * u + N[0] * r, F[1] * f + U[1] * u + N[1] * r, F[2] * f + U[2] * u + N[2] * r];
  return { o, F, U, N, rest, dirOf, at: (f, u, r = 0) => V.add(o, dirOf(f - rest[0], u - rest[1], r - rest[2])), inv: (p) => { const d = V.sub(p, o); return [V.dot(d, F) + rest[0], V.dot(d, U) + rest[1], V.dot(d, N) + rest[2]]; } };
}
// the same axes, everything on it k times the size (a head's own build)
export const scaled = (f, k) => ({ ...f, k, at: (a, b, r = 0) => f.at(a * k, b * k, r * k), inv: (p) => V.mul(f.inv(p), 1 / k) });
// two bones from a to b, the joint thrown toward `side`
export function ik3(a, b, l1, l2, side) {
  let d = V.sub(b, a), L = V.len(d) || 0.01; const mx = l1 + l2 - 0.05, mn = Math.abs(l1 - l2) + 0.05, u = V.unit(d); if (L > mx) L = mx; if (L < mn) L = mn;
  const e = V.add(a, u, L), t = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - t * t)), s = V.unit(V.add(side, u, -V.dot(side, u)));
  return { mid: V.add(V.add(a, u, t), s, h), end: e };
}
// a smooth run through points (numbers or vectors), t in 0..n-1
export const crv = (P, t) => { const n = P.length - 1, i = clamp(Math.floor(t), 0, n - 1), k = t - i, g = (j) => P[clamp(j, 0, n)], [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)], f = (a, b, c, d) => 0.5 * (2 * b + (c - a) * k + (2 * a - 5 * b + 4 * c - d) * k * k + (3 * b - a - 3 * c + d) * k * k * k); return Array.isArray(b) ? b.map((_, j) => f(a[j], b[j], c[j], d[j])) : f(a, b, c, d); };

// ---------------------------------------------------------------- solids. k: how far it runs into what it lies on; o.v: lighter or
// darker by so much; o.flow: which way the hair lies on it (picture space)
export const ell = (c, [ra, rb, rc], fr, k = 3, o = {}) => ({ t: 0, c, A: fr.F, B: fr.U, D: fr.N, ra, rb, rc, k, R: Math.max(ra, rb, rc), ...o });
export const cone = (a, b, ra, rb, k = 3, o = {}) => { const d = V.sub(b, a); return { t: 1, a, d, l2: V.dot(d, d) || 1e-6, ra, rb, k, c: V.mix(a, b), R: V.len(d) / 2 + Math.max(ra, rb), ...o }; };
export function dist(q, x, y, z) {
  if (q.t === 1) { const px = x - q.a[0], py = y - q.a[1], pz = z - q.a[2], t = clamp((px * q.d[0] + py * q.d[1] + pz * q.d[2]) / q.l2); return Math.hypot(px - q.d[0] * t, py - q.d[1] * t, pz - q.d[2] * t) - (q.ra + (q.rb - q.ra) * t); }
  const px = x - q.c[0], py = y - q.c[1], pz = z - q.c[2], u = (px * q.A[0] + py * q.A[1] + pz * q.A[2]) / q.ra, v = (px * q.B[0] + py * q.B[1] + pz * q.B[2]) / q.rb, w = (px * q.D[0] + py * q.D[1] + pz * q.D[2]) / q.rc;
  const k0 = Math.hypot(u, v, w), k1 = Math.hypot(u / q.ra, v / q.rb, w / q.rc); return k1 < 1e-6 ? -Math.min(q.ra, q.rb, q.rc) : (k0 * (k0 - 1)) / k1;
}
function gdist(S, x, y, z, cut) {
  let d = 1e3; for (const q of S) { const lb = Math.hypot(x - q.c[0], y - q.c[1], z - q.c[2]) - q.R; if (lb > d + q.k) continue; const e = dist(q, x, y, z); if (q.k > 0 && d < 999) { const h = Math.max(q.k - Math.abs(d - e), 0) / q.k; d = Math.min(d, e) - h * h * q.k * 0.25; } else if (e < d) d = e; }
  if (cut) for (const q of cut) { const e = -dist(q, x, y, z); if (e > d) d = e; }
  return d;
}
// the skin of a group, going out from a point inside it; and which way it faces there
export function skinAt(g, c, d) { let t = 0; const u = V.unit(d); for (let i = 0; i < 80; i++) { const e = gdist(g.solids, c[0] + u[0] * t, c[1] + u[1] * t, c[2] + u[2] * t); if (e > -0.1) break; t += Math.max(0.3, -e * 0.8); } const s = V.add(c, u, t), e = 1; return { s, n: V.unit([gdist(g.solids, s[0] + e, s[1], s[2]) - gdist(g.solids, s[0] - e, s[1], s[2]), gdist(g.solids, s[0], s[1] + e, s[2]) - gdist(g.solids, s[0], s[1] - e, s[2]), gdist(g.solids, s[0], s[1], s[2] + e) - gdist(g.solids, s[0], s[1], s[2] - e)]) }; }
const bounds = (g) => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z1 = -1e9, z0 = 1e9; for (const q of g.solids) { x0 = Math.min(x0, q.c[0] - q.R); x1 = Math.max(x1, q.c[0] + q.R); y0 = Math.min(y0, q.c[1] - q.R); y1 = Math.max(y1, q.c[1] + q.R); z0 = Math.min(z0, q.c[2] - q.R); z1 = Math.max(z1, q.c[2] + q.R); } return { x0: x0 - 2, x1: x1 + 2, y0: y0 - 2, y1: y1 + 2, z0: z0 - 2, z1: z1 + 2 }; };

// the planes a body is cut in, in the axes of the part it lies on (so that they ride with it)
const PLANES = [[0, 0, 1], [0.62, 0, 0.78], [-0.62, 0, 0.78], [0, 0.6, 0.8], [0, -0.6, 0.8], [0.5, 0.62, 0.6], [-0.5, 0.62, 0.6], [0.52, -0.6, 0.6], [-0.52, -0.6, 0.6], [0, 1, 0.12], [0, -1, 0.1], [1, 0.1, 0.12], [-1, 0.1, 0.12], [0.7, 0.7, 0.1], [-0.7, 0.7, 0.1], [0.7, -0.7, 0.1], [-0.7, -0.7, 0.1]].map((a) => V.unit(a));
function facet(fr, n) { const a = V.dot(n, fr.F), b = V.dot(n, fr.U), c = V.dot(n, fr.N); let q = PLANES[0], m = -9; for (const P of PLANES) { const d = P[0] * a + P[1] * b + P[2] * Math.abs(c); if (d > m) { m = d; q = P; } } const w = c < 0 ? -1 : 1; return V.add(V.add(V.mul(fr.F, q[0]), fr.U, q[1]), fr.N, q[2] * w); }

// where on a solid a point lies, in px: along its hair, and round it
function lie(q, p) {
  let D, L, c; if (q.t === 1) { D = V.unit(q.d); c = q.a; } else { D = q.flow ? V.unit(q.flow) : V.mul(q.B, -1); c = q.c; }
  if (q.flow && q.t === 1) D = V.unit(q.flow);
  const ref = q.ref || (Math.abs(D[2]) > 0.8 ? [1, 0, 0] : [0, 0, 1]), e1 = V.unit(V.add(ref, D, -V.dot(ref, D))), e2 = V.cross(D, e1), d = V.sub(p, c); L = V.dot(d, D);
  const r = q.t === 1 ? (q.ra + q.rb) / 2 : (q.ra + q.rb + q.rc) / 3; return [L + 60, Math.atan2(V.dot(d, e2), V.dot(d, e1)) * r + 60];
}
// a coat of short hair: rows of clumps, each a wedge whose point lies over the next row's roots. -1 the gap between two, 1 its lit side
function clump([al, ac], [L, W], seed = 0) {
  const row = Math.floor(al / L), c0 = ac / W + (row & 1) * 0.5, col = Math.floor(c0), h = hash(row, col, seed), t = al / L - row, s = (c0 - col - 0.5) * 2, w = 1 - t * (0.75 + h * 0.4);
  return Math.abs(s) < w ? (s < -0.1 ? 0.35 : 1) * (1 - t * 0.5) : -1;
}

// ---------------------------------------------------------------- the picture
// a group: { name, solids, R: ramp, cuts, dv, fur: [long, wide, how strong], facet: frame, hard: 0..1, holes, mat(p, n, v, q) -> { R, v, i, cuts, dv } }
export class Pic {
  constructor(W = 200, H = 140, OX = 92, OY = 122) { Object.assign(this, { W, H, OX, OY }); const n = W * H; this.z = new Float32Array(n).fill(-1e6); this.g = new Int16Array(n); this.R = new Array(n).fill(null); this.i = new Int8Array(n); this.v = new Float32Array(n); this.n = new Array(n).fill(null); this.s = new Array(n).fill(null); this.fix = new Uint8Array(n); this.groups = [null]; }
  cast(groups) {
    const { W, H, OX, OY } = this;
    for (const g of groups) {
      const id = this.groups.push(g) - 1, b = bounds(g); g.id = id; g.b = b;
      for (let Y = Math.max(0, Math.floor(b.y0 + OY)); Y <= Math.min(H - 1, Math.ceil(b.y1 + OY)); Y++) for (let X = Math.max(0, Math.floor(b.x0 + OX)); X <= Math.min(W - 1, Math.ceil(b.x1 + OX)); X++) {
        const x = X + 0.5 - OX, y = Y + 0.5 - OY, k = Y * W + X, S = []; let z = b.z0; for (const q of g.solids) if (Math.hypot(x - q.c[0], y - q.c[1]) < q.R + q.k + 2) { S.push(q); z = Math.max(z, q.c[2] + q.R + 2); } if (!S.length) continue;
        const thin = g.thin ?? 0.12; let hit = false; for (let s = 0; s < 60; s++) { const d = gdist(S, x, y, z, g.holes); if (d < thin) { hit = true; break; } z -= Math.max(0.3, d * 0.86); if (z < b.z0 || z < this.z[k]) break; }
        if (!hit || z <= this.z[k]) continue; if (g.keep && !g.keep([x, y, z])) continue;
        const e = g.eps ?? 0.7, n = V.unit([gdist(S, x + e, y, z, g.holes) - gdist(S, x - e, y, z, g.holes), gdist(S, x, y + e, z, g.holes) - gdist(S, x, y - e, z, g.holes), gdist(S, x, y, z + e, g.holes) - gdist(S, x, y, z - e, g.holes)]);
        let q = S[0], m = 1e9; for (const w of S) { const d = dist(w, x, y, z); if (d < m) { m = d; q = w; } }
        this.z[k] = z; this.g[k] = id; this.n[k] = n; this.s[k] = q;
      }
    }
    return this;
  }
  p(k) { return [(k % this.W) + 0.5 - this.OX, Math.floor(k / this.W) + 0.5 - this.OY, this.z[k]]; }
  shade() {
    const { W, H } = this, G = this.groups.slice(1), all = (x, y, z) => { let d = 1e3; for (const g of G) { if (g.noShadow) continue; const b = g.b; if (x < b.x0 - 8 || x > b.x1 + 8 || y < b.y0 - 8 || y > b.y1 + 8) continue; const e = gdist(g.solids, x, y, z); if (e < d) d = e; if (d < 0.1) return d; } return d; };
    for (let k = 0; k < W * H; k++) {
      const id = this.g[k]; if (!id) continue; const g = this.groups[id], n = this.n[k], p = this.p(k), q = this.s[k], hd = g.hard ?? 0.5;
      let fn = n; if (g.facet) { const f = facet(typeof g.facet === 'function' ? g.facet(p, q) : g.facet, n); fn = V.unit(V.mix(n, f, hd)); }
      const nl = V.dot(fn, LIGHT); let ao = 0; for (const [h, w] of [[2, 0.42], [4.5, 0.34], [9, 0.24]]) ao += w * clamp((h - all(p[0] + n[0] * h, p[1] + n[1] * h, p[2] + n[2] * h)) / h);
      let sh = 0; if (nl > 0) { let t = 2.6; for (let s = 0; s < 12; s++) { const d = all(p[0] + LIGHT[0] * t, p[1] + LIGHT[1] * t, p[2] + LIGHT[2] * t); if (d < 0.25) { sh = 1; break; } t += Math.max(1.2, d); if (t > 40) break; } }
      let v = 0.3 + 0.62 * Math.max(-0.35, nl) - ao * (g.ao ?? 0.52) - sh * (g.cast ?? 0.17) + (q.v || 0) + (g.dv || 0);
      const m = g.mat ? g.mat(p, n, v, q) || {} : {}, R = m.R || g.R; v = (m.v ?? v) + (m.dv || 0); const fur = m.fur === undefined ? g.fur : m.fur; if (fur) v += clump(lie(q, p), fur, id) * fur[2];
      const c = m.cuts || g.cuts; let i = m.i; if (i === undefined) { i = 0; while (i < c.length && v > c[i]) i++; } this.R[k] = R; this.v[k] = v; this.i[k] = clamp(i, 0, R.length - 1); if (m.i !== undefined || m.fix) this.fix[k] = 1;
    }
    return this;
  }
  // clusters: a pixel hardly any of whose neighbours agree with it goes over to what most of them are (same stuff only)
  tidy(times = 2, need = 3) {
    const { W, H } = this; for (let t = 0; t < times; t++) { const S = Int8Array.from(this.i);
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x; if (!this.g[k] || this.fix[k]) continue; const cnt = {}; let same = 0;
        for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { if (!i && !j) continue; const q = k + j * W + i; if (this.g[q] !== this.g[k] || this.R[q] !== this.R[k]) { same += 0.4; continue; } if (S[q] === S[k]) same++; cnt[S[q]] = (cnt[S[q]] || 0) + 1; }
        if (same >= need) continue; let b = S[k], bn = 0; for (const c in cnt) if (cnt[c] > bn) { bn = cnt[c]; b = +c; } if (bn >= 3) this.i[k] = b; } }
    return this;
  }
  broad(times = 1, r = 1) {
    const { W, H } = this; for (let t = 0; t < times; t++) { const S = Int8Array.from(this.i);
      for (let y = r; y < H - r; y++) for (let x = r; x < W - r; x++) { const k = y * W + x, id = this.g[k]; if (!id || this.fix[k]) continue; const cnt = new Float32Array(9), z = this.z[k];
        for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const q = k + j * W + i; if (this.R[q] !== this.R[k] || this.fix[q] || Math.abs(this.z[q] - z) > 5) continue; cnt[S[q]] += i || j ? 1 : 1.6; }
        let b = S[k], m = cnt[b]; for (let c = 0; c < 9; c++) if (cnt[c] > m) { m = cnt[c]; b = c; } this.i[k] = b; } }
    return this;
  }
  // where one mass stands before another: a line of the farther one's darkest, on its own side
  seams(min = 1.8) {
    const { W, H } = this, S = Int8Array.from(this.i);
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x; if (!this.g[k]) continue; const g = this.groups[this.g[k]];
      for (const [dx, dy] of [[1, 0], [0, -1], [-1, 0], [0, 1]]) { const q = k + dy * W + dx; if (!this.g[q]) continue; const dz = this.z[q] - this.z[k], o = this.groups[this.g[q]], other = o !== g; if (other && (o.noSeam || (g.noSeam && dz < 6))) continue; if (dz > (other ? min : g.selfSeam ?? 4)) { S[k] = other ? 0 : Math.max(0, S[k] - 2); break; } } }
    this.i = S; return this;
  }
  has(x, y) { return x >= 0 && y >= 0 && x < this.W && y < this.H && this.g[y * this.W + x] > 0; }
  // the point p of the body, if the eye sees it: the pixel's index, or -1
  seen(p, slack = 2.5) { const X = Math.floor(p[0] + this.OX), Y = Math.floor(p[1] + this.OY); if (!this.has(X, Y)) return -1; const k = Y * this.W + X; return this.z[k] - p[2] < slack ? k : -1; }
  at(p) { return [Math.floor(p[0] + this.OX), Math.floor(p[1] + this.OY)]; }
  bake() { const L = new Img(this.W, this.H); for (let k = 0; k < this.g.length; k++) if (this.g[k]) L.d[k] = this.R[k][this.i[k]]; return L; }
  // a claw, a tooth, a thorn: a hard tapering stroke through points, w wide at its root; three tones, lit on the lamp's side; its lee in ink
  spike(L, pts, w, R, o = {}) {
    const { W, H, OX, OY } = this, n = 14, P = []; for (let i = 0; i <= n; i++) P.push(crv(pts, (i / n) * (pts.length - 1))); const body = new Map(), b = o.base ?? 2;
    const xs = P.map((q) => q[0] + OX), ys = P.map((q) => q[1] + OY); for (let Y = Math.floor(Math.min(...ys) - w); Y <= Math.max(...ys) + w; Y++) for (let X = Math.floor(Math.min(...xs) - w); X <= Math.max(...xs) + w; X++) { if (X < 0 || Y < 0 || X >= W || Y >= H) continue; let m = 1e9, bi = 0; for (let i = 0; i <= n; i++) { const d = (X + 0.5 - xs[i]) ** 2 + (Y + 0.5 - ys[i]) ** 2; if (d < m) { m = d; bi = i; } }
      const t = bi / n, hw = (w / 2) * (1 - t * 0.75) + 0.12; if (Math.sqrt(m) > hw) continue; const A = P[Math.max(0, bi - 1)], B = P[Math.min(n, bi + 1)], dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1, s = ((X + 0.5 - xs[bi]) * -dy + (Y + 0.5 - ys[bi]) * dx) / l, lit = (-dy * LIGHT[0] + dx * LIGHT[1]) / l * s; body.set(Y * W + X, [t < 0.2 ? -1 : lit > 0.12 ? 1 : lit < -0.3 ? -1 : 0, P[bi][2]]); }
    const z = (o.up ?? 2), free = (k, q) => k >= 0 && k < this.g.length && (!this.g[k] || this.z[k] < q + z);
    if (!o.noLine) for (const [k, [, q]] of body) for (const j of [k + W, k - 1, k + 1, k - W]) if (!body.has(j) && free(j, q) && L.d[j] && !(this.keep && this.keep.has(j))) L.d[j] = o.line ?? INK;
    for (const [k, [d, q]] of body) if (free(k, q)) { L.d[k] = R[clamp(b + d, 0, R.length - 1)]; (this.keep ??= new Set()).add(k); if (!this.g[k]) { this.g[k] = -1; this.z[k] = q; } }
  }
  // a lock of hair laid on picture L: from p in direction (dx, dy), len long, w wide, bending by curl. Three tones, the root in
  // the shadow of the lock over it, a line of dark under its lee side. It lies at p's depth (+ up) and hides only what is behind that
  lock(L, p, dx, dy, len, w, R, base, o = {}) {
    const { W, H, OX, OY } = this, x = p[0] + OX, y = p[1] + OY, z = p[2] + (o.up ?? 2); let a = Math.atan2(dy, dx); const n = Math.ceil(len * 1.5), cu = (o.curl || 0) / n, P = []; let px = x, py = y;
    for (let i = 0; i <= n; i++) { P.push([px, py, Math.cos(a), Math.sin(a)]); px += Math.cos(a) * len / n; py += Math.sin(a) * len / n; a += cu; }
    const x0 = Math.floor(Math.min(...P.map((q) => q[0])) - w), x1 = Math.ceil(Math.max(...P.map((q) => q[0])) + w), y0 = Math.floor(Math.min(...P.map((q) => q[1])) - w), y1 = Math.ceil(Math.max(...P.map((q) => q[1])) + w), body = new Map();
    for (let Y = Math.max(0, y0); Y <= Math.min(H - 1, y1); Y++) for (let X = Math.max(0, x0); X <= Math.min(W - 1, x1); X++) { let m = 1e9, bi = 0; for (let i = 0; i <= n; i++) { const d = (X + 0.5 - P[i][0]) ** 2 + (Y + 0.5 - P[i][1]) ** 2; if (d < m) { m = d; bi = i; } }
      const t = bi / n, hw = (w / 2) * (o.blunt ? (t < 0.6 ? 0.86 + t * 0.23 : Math.sqrt(Math.max(0, 1 - ((t - 0.6) / 0.42) ** 2))) : t < 0.3 ? 0.75 + t * 0.83 : Math.pow(Math.max(0, 1 - (t - 0.3) / 0.7), 0.85)); if (Math.sqrt(m) > hw + 0.2) continue; const q = P[bi], s = ((X + 0.5 - q[0]) * -q[3] + (Y + 0.5 - q[1]) * q[2]) / (hw || 1), lit = (-q[3] * LIGHT[0] + q[2] * LIGHT[1]) * s;
      body.set(Y * W + X, t < (o.root ?? 0.14) ? -1 : o.blunt ? (t > 0.86 ? -1 : lit > 0.05 && t < 0.7 ? 1 : lit < -0.45 ? -1 : 0) : lit > 0.2 ? 1 : lit < -0.5 ? -1 : 0); }
    const free = (k) => k >= 0 && k < this.g.length && (!this.g[k] || this.z[k] < z);
    if (!o.noLine) for (const [k, d] of body) for (const q of d < 0 ? [k + W] : [k + W, k + W - 1]) if (!body.has(q) && free(q) && L.d[q]) L.d[q] = R[Math.max(0, (o.line ?? 1))];
    for (const [k, d] of body) if (free(k)) { L.d[k] = R[clamp(base + d, 0, R.length - 1)]; if (!this.g[k]) { this.g[k] = -1; this.z[k] = z - 0.5; } }
  }
}
// the way a claw or a horn has just come: a hard sliver, wide where the point is now, gone to nothing where it was; behind whatever stands nearer
export function swipe(L, Q, { pts, w, R, up = 1 }, off) {   // off: a set of pixels it leaves alone
  const { W, H, OX, OY } = Q, n = pts.length - 1, S = []; let len = 0; for (let i = 1; i <= n; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (len < 6) return; for (let i = 0; i < n; i++) { const m = Math.max(1, Math.ceil(Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]) * 1.8)); for (let j = 0; j < m; j++) S.push(crv(pts, i + j / m)); } S.push(pts[n]);
  const X0 = S.map((q) => q[0] + OX), Y0 = S.map((q) => q[1] + OY), m1 = S.length - 1;
  for (let Y = Math.max(0, Math.floor(Math.min(...Y0) - w)); Y <= Math.min(OY - 1, Math.max(...Y0) + w); Y++) for (let X = Math.max(0, Math.floor(Math.min(...X0) - w)); X <= Math.min(W - 1, Math.max(...X0) + w); X++) {
    let m = 1e9, b = 0; for (let i = 0; i <= m1; i++) { const d = (X + 0.5 - X0[i]) ** 2 + (Y + 0.5 - Y0[i]) ** 2; if (d < m) { m = d; b = i; } } const t = b / m1; if (t < 0.05 || Math.sqrt(m) > Math.max(t > 0.16 ? 0.72 : 0.5, (w / 2) * Math.pow(t, 0.7) * (t > 0.75 ? 1 - (t - 0.75) * 3.6 : 1) + 0.1)) continue;   // (it thins again to a pixel at the point that drew it)
    const k = Y * W + X; if (off?.has(k)) continue; if (L.d[k] && !(Q.g[k] && Q.z[k] < S[b][2] - up)) continue; L.d[k] = R[t > 0.72 ? 3 : t > 0.45 ? 2 : t > 0.22 ? 1 : 0]; }
}
// the farther edge of a dark body against the night: one cold line down the side turned from the lamp, where it is in shadow
export function rim(L, c, o = {}) {
  const w = L.w, h = L.h, S = L.d.slice(), a = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? S[y * w + x] >>> 24 : 0), lum = (c) => (c & 255) + ((c >> 8) & 255) + ((c >> 16) & 255);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = y * w + x; if (!a(x, y) || a(x - 1, y) || !a(x + 1, y) || !a(x + 2, y)) continue; if (y > (o.floor ?? 1e9) - 5 || lum(S[k]) > (o.max ?? 260)) continue; if (!a(x, y + 1) && !a(x, y - 1)) continue; if (o.keep && o.keep.has(k)) continue; L.d[k] = c; }
  return L;
}
// no pixel alone
export function settle(L, keep) {
  const W = L.w, H = L.h; for (let t = 0; t < 3; t++) { const S = L.d.slice(); let n = 0; for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x, c0 = S[k]; if (!c0 || (keep && keep.has(k))) continue; const cn = new Map(); let same = 0; for (let j = -1; j <= 1 && !same; j++) for (let i = -1; i <= 1; i++) { if (!i && !j) continue; const c = S[k + j * W + i]; if (c === c0) { same = 1; break; } if (c) cn.set(c, (cn.get(c) || 0) + 1); } if (same) continue; let b = 0, m = 0; for (const [c, q] of cn) if (q > m) { m = q; b = c; } if (b && (((x + y + t) & 1) === 0 || t > 1)) { L.d[k] = b; n++; } } if (!n) break; } return L;
}
// the outer line: one dark ink all round (the bake turns any other to it)
export const ink = (L) => { L.outline(OUTLINE); return L; };

// ---------------------------------------------------------------- what hangs from them, through a clip
// keys: [{ x, y (where it hangs from, its feet's space), d (ticks), adv (px the body steps as the key begins) }]; loop: it comes round again.
// Each answer is one number a key, as the thing lies in the middle of that key.
const through = (n, d, loop, pre, step) => { const out = new Array(n).fill(0), laps = loop ? 7 : 1; for (let l = 0; l < laps; l++) for (let j = 0; j < n; j++) for (let t = 0; t < d[j]; t++) { const v = step(j, t, l); if (t === Math.floor(d[j] / 2)) out[j] = v; } return out; };
// where a keyed value stands at tick t of key j: it goes from the middle of one key to the middle of the next
const eased = (P, d, loop, j, t) => { const n = P.length, h = t + 0.5 - d[j] / 2, o = h < 0 ? (j ? j - 1 : loop ? n - 1 : 0) : j < n - 1 ? j + 1 : loop ? 0 : n - 1, k = Math.abs(h) / ((d[j] + d[o]) / 2), s = k * k * (3 - 2 * k); return P[j] + (P[o] - P[j]) * s; };
// a weight on a cord: degrees off the plumb, + when it trails behind him (toward -x)
export function hangs(keys, loop, { len = 12, g = 0.2, drag = 0.06, max = 70, v0 = 0 } = {}) {
  const d = keys.map((k) => k.d), X = keys.map((k) => k.x), n = keys.length; let go = 0, a = 0, w = v0, px = null, pv = 0; const step = keys.map((k) => k.adv || 0);
  return through(n, d, loop, 0, (j, t) => { go += step[j] / d[j]; const x = go + eased(X, d, loop, j, t); if (loop && j === 0 && t === 0) px = null; const v = px === null ? pv : x - px; px = x; const ax = clamp(v - pv, -1.4, 1.4); pv = v; w += (-g * Math.sin(a) + ax * Math.cos(a)) / len; w *= 1 - drag; a = clamp(a + w, -max * rad, max * rad); return a / rad; });
}
// a heavy thing that would keep the angle it had: it comes to the wanted one a beat late, and goes past it
export function follows(want, keys, loop, { w = 0.2, z = 0.36, push = 0, from = null } = {}) {
  const d = keys.map((k) => k.d), X = keys.map((k) => k.x || 0), step = keys.map((k) => k.adv || 0), n = want.length; let a = from ?? want[0], v = 0, go = 0, px = null, pv = 0;
  return through(n, d, loop, 0, (j, t) => { go += step[j] / d[j]; const x = go + eased(X, d, loop, j, t); if (loop && j === 0 && t === 0) px = null; const u = px === null ? pv : x - px; px = x; const ax = clamp(u - pv, -1.4, 1.4); pv = u; const to = eased(want, d, loop, j, t); v += w * w * (to - a) - 2 * z * w * v - push * ax; a += v; return a; });
}
// two poses, and how far from the one to the other
export const mixP = (a, b, t) => { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const u = a[k], v = b[k] ?? u; o[k] = u === undefined ? v : typeof u === 'number' && typeof v === 'number' ? u + (v - u) * t : Array.isArray(u) && Array.isArray(v) && typeof u[0] === 'number' ? u.map((q, i) => q + ((v[i] ?? q) - q) * t) : t < 0.5 ? u : v; } return o; };
