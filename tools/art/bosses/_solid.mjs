// Solids: what a big figure is sculpted with (made for the Capstan Bull, tools/art/bosses/barbican_new.mjs, and taken out of
// his painter so that other lords can be built the same way; his own copy is his). A figure is groups of solid masses in
// three dimensions that run into one another where flesh does and stand off where it does not. Each picture is that solid
// looked at once: every pixel takes ONE step of ONE master ramp by the light that falls there, in hard bands, tidied into
// clusters. Nothing is ever a turned or a scaled bitmap. Skipped by tools/bake_packs.mjs (the leading underscore).
//
// Space: x right, y down, z toward the eye; feet on y = 0; the figure faces +x. A part's own space (frameOf) is
// [f, u, r]: forward, up, and out to his near side.
//   const Pic = stage(W, H, OX, OY);   new Pic().cast(groups).shade().broad(2).tidy(2).seams().bake(img)
// A group: { name, solids: [ell | cone | box ...], holes, mat(p, n, v) -> { R, v?, i?, d?, cuts?, q?, fix? }, facet?, bump?,
// keep?, through? (what keep cuts away is looked past, to what stands behind it in the same group), ao, cast, eps, flat, selfSeam, noShadow }
import { Img, clamp, lerp } from '../px.mjs';
import { LIGHT } from '../rig.mjs';
export const rad = Math.PI / 180;

// ---------------------------------------------------------------- vectors
export const V = {
  add: (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len: (a) => Math.hypot(a[0], a[1], a[2]), mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  unit: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, mix: (a, b, t = 0.5) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
};
// a part's own axes: turned to the eye by yaw, its fore end down by pitch, rolled toward the eye by roll
export function frameOf(o, yaw, pitch, rest = [0, 0, 0], roll = 0) {
  const cy = Math.cos(yaw * rad), sy = Math.sin(yaw * rad), cp = Math.cos(pitch * rad), sp = Math.sin(pitch * rad);
  const F = [cy * cp, sp, sy * cp]; let U = [cy * sp, -cp, sy * sp], N = [-sy, 0, cy];
  if (roll) { const c = Math.cos(roll * rad), s = Math.sin(roll * rad), U2 = V.add(V.mul(U, c), N, s), N2 = V.add(V.mul(N, c), U, -s); U = U2; N = N2; }
  return { o, F, U, N, rest,
    at: (f, u, r = 0) => [o[0] + F[0] * (f - rest[0]) + U[0] * (u - rest[1]) + N[0] * (r - rest[2]), o[1] + F[1] * (f - rest[0]) + U[1] * (u - rest[1]) + N[1] * (r - rest[2]), o[2] + F[2] * (f - rest[0]) + U[2] * (u - rest[1]) + N[2] * (r - rest[2])],
    inv: (p) => { const d = V.sub(p, o); return [V.dot(d, F) + rest[0], V.dot(d, U) + rest[1], V.dot(d, N) + rest[2]]; } };
}
// two bones from a to b, the joint thrown toward `side`
export function ik3(a, b, l1, l2, side) {
  let d = V.sub(b, a), L = V.len(d) || 0.01; const mx = l1 + l2 - 0.05, mn = Math.abs(l1 - l2) + 0.05; const u = V.unit(d); if (L > mx) L = mx; if (L < mn) L = mn;
  const e = V.add(a, u, L), t = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - t * t)), s = V.unit(V.add(side, u, -V.dot(side, u)));
  return { mid: V.add(V.add(a, u, t), s, h), end: e };
}

// ---------------------------------------------------------------- solids
// ell: an ellipsoid (centre, radii along the axes of fr); cone: a round-ended taper from a to b; box: a squared timber
export const ell = (c, [ra, rb, rc], fr, k = 5) => ({ t: 0, c, A: fr.F, B: fr.U, D: fr.N, ra, rb, rc, k, R: Math.max(ra, rb, rc) });
export const cone = (a, b, ra, rb, k = 4) => { const d = V.sub(b, a); return { t: 1, a, d, l2: V.dot(d, d) || 1e-6, ra, rb, k, c: V.mix(a, b), R: V.len(d) / 2 + Math.max(ra, rb) }; };
export const box = (c, [ra, rb, rc], fr, e = 1, k = 0) => ({ t: 2, c, A: fr.F, B: fr.U, D: fr.N, ra: ra - e, rb: rb - e, rc: rc - e, e, k, R: Math.hypot(ra, rb, rc) });
export function dist(q, x, y, z) {
  if (q.t === 1) { const px = x - q.a[0], py = y - q.a[1], pz = z - q.a[2], t = clamp((px * q.d[0] + py * q.d[1] + pz * q.d[2]) / q.l2); return Math.hypot(px - q.d[0] * t, py - q.d[1] * t, pz - q.d[2] * t) - (q.ra + (q.rb - q.ra) * t); }
  const px = x - q.c[0], py = y - q.c[1], pz = z - q.c[2], a = px * q.A[0] + py * q.A[1] + pz * q.A[2], b = px * q.B[0] + py * q.B[1] + pz * q.B[2], c = px * q.D[0] + py * q.D[1] + pz * q.D[2];
  if (q.t === 0) { const u = a / q.ra, v = b / q.rb, w = c / q.rc, k0 = Math.hypot(u, v, w), k1 = Math.hypot(u / q.ra, v / q.rb, w / q.rc); return k1 < 1e-6 ? -Math.min(q.ra, q.rb, q.rc) : (k0 * (k0 - 1)) / k1; }
  const u = Math.abs(a) - q.ra, v = Math.abs(b) - q.rb, w = Math.abs(c) - q.rc; return Math.hypot(Math.max(u, 0), Math.max(v, 0), Math.max(w, 0)) + Math.min(Math.max(u, v, w), 0) - q.e;
}
// a group: solids run together, each by its own k
export function gdist(g, x, y, z) {
  let d = 1e3; for (const q of g.solids) { const lb = Math.hypot(x - q.c[0], y - q.c[1], z - q.c[2]) - q.R; if (lb > d + q.k) continue; const e = dist(q, x, y, z); if (q.k > 0 && d < 999) { const h = Math.max(q.k - Math.abs(d - e), 0) / q.k; d = Math.min(d, e) - h * h * q.k * 0.25; } else if (e < d) d = e; }
  if (g.holes) for (const q of g.holes) { const e = -dist(q, x, y, z); if (e > d) d = e; }
  return g.bump ? d + g.bump(x, y, z) : d;
}
export const bounds = (g) => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z1 = -1e9, z0 = 1e9; for (const q of g.solids) { x0 = Math.min(x0, q.c[0] - q.R); x1 = Math.max(x1, q.c[0] + q.R); y0 = Math.min(y0, q.c[1] - q.R); y1 = Math.max(y1, q.c[1] + q.R); z0 = Math.min(z0, q.c[2] - q.R); z1 = Math.max(z1, q.c[2] + q.R); } return { x0: x0 - 2, x1: x1 + 2, y0: y0 - 2, y1: y1 + 2, z0: z0 - 2, z1: z1 + 2 }; };

// the planes a hide is cut in: the normal taken to the nearest of these, in the axes of the part it lies on, so that they ride with it
const PLANES = [[0, 0, 1], [0.62, 0, 0.78], [-0.62, 0, 0.78], [0, 0.6, 0.8], [0, -0.6, 0.8], [0.5, 0.62, 0.6], [-0.5, 0.62, 0.6], [0.52, -0.6, 0.6], [-0.52, -0.6, 0.6], [0, 1, 0.12], [0, -1, 0.1], [1, 0.1, 0.12], [-1, 0.1, 0.12], [0.7, 0.7, 0.1], [-0.7, 0.7, 0.1], [0.7, -0.7, 0.1], [-0.7, -0.7, 0.1]].map((a) => V.unit(a));
export function facet(fr, n) { const a = V.dot(n, fr.F), b = V.dot(n, fr.U), c = V.dot(n, fr.N); let q = PLANES[0], m = -9; for (const P of PLANES) { const d = P[0] * a + P[1] * b + P[2] * Math.abs(c); if (d > m) { m = d; q = P; } } const w = c < 0 ? -1 : 1; return V.add(V.add(V.mul(fr.F, q[0]), fr.U, q[1]), fr.N, q[2] * w); }
// ---------------------------------------------------------------- the picture: which solid, how far, facing where, and the step
export function stage(W, H, OX, OY) {
  return class Pic {
  constructor() { const n = W * H; this.z = new Float32Array(n).fill(-1e6); this.g = new Int16Array(n); this.R = new Array(n).fill(null); this.i = new Int8Array(n); this.v = new Float32Array(n); this.nx = new Float32Array(n); this.ny = new Float32Array(n); this.nz = new Float32Array(n); this.groups = [null]; this.q = new Array(n).fill(null); }
  copy() { const c = new Pic(); for (const k of Object.keys(this)) c[k] = this[k].slice(); return c; }
  // look at the groups: the nearest surface at every pixel
  cast(groups) {
    for (const g of groups) {
      const id = this.groups.push(g) - 1, b = bounds(g), sub = { solids: [], holes: g.holes, bump: g.bump }; g.id = id; g.b = b;
      for (let Y = Math.max(0, Math.floor(b.y0 + OY)); Y <= Math.min(H - 1, Math.ceil(b.y1 + OY)); Y++) for (let X = Math.max(0, Math.floor(b.x0 + OX)); X <= Math.min(W - 1, Math.ceil(b.x1 + OX)); X++) {
        const x = X + 0.5 - OX, y = Y + 0.5 - OY, k = Y * W + X; let z = b.z0, hit = false; sub.solids.length = 0; for (const q of g.solids) if (Math.hypot(x - q.c[0], y - q.c[1]) < q.R + q.k + 3.5) { sub.solids.push(q); z = Math.max(z, q.c[2] + q.R + 2); } if (!sub.solids.length) continue;   // (only what stands over this pixel can be seen in it)
        for (let s = 0; s < 70; s++) { const d = gdist(sub, x, y, z); if (d < 0.12) { if (g.through && !g.keep(x, y, z)) { z -= 1.4; s -= 0.5; if (z < b.z0 || z < this.z[k]) break; continue; } hit = true; break; } z -= Math.max(0.35, d * 0.86); if (z < b.z0 || z < this.z[k]) break; }
        if (!hit || z <= this.z[k]) continue; if (g.keep && !g.keep(x, y, z)) continue;
        const e = g.eps ?? 0.8, nx = gdist(sub, x + e, y, z) - gdist(sub, x - e, y, z), ny = gdist(sub, x, y + e, z) - gdist(sub, x, y - e, z), nz = gdist(sub, x, y, z + e) - gdist(sub, x, y, z - e), l = Math.hypot(nx, ny, nz) || 1;
        this.z[k] = z; this.g[k] = id; this.nx[k] = nx / l; this.ny[k] = ny / l; this.nz[k] = nz / l;
      }
    }
    return this;
  }
  // light it: the one lamp (upper front), the hollows between masses, the shadow one mass throws on another
  shade(only = 0) {
    if (!only) this.fx = new Uint8Array(W * H); const G = this.groups.slice(1), all = (x, y, z) => { let d = 1e3; for (const g of G) { if (g.noShadow) continue; const b = g.b; if (x < b.x0 - 14 || x > b.x1 + 14 || y < b.y0 - 14 || y > b.y1 + 14) continue; const e = gdist(g, x, y, z); if (e < d) d = e; if (d < 0.1) return d; } return d; };
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const k = Y * W + X, id = this.g[k]; if (!id || (only && id !== only)) continue; const g = this.groups[id], n = [this.nx[k], this.ny[k], this.nz[k]], p = [X + 0.5 - OX, Y + 0.5 - OY, this.z[k]];
      const fn = g.facet ? facet(g.facet(p), n) : n, nl = fn[0] * LIGHT[0] + fn[1] * LIGHT[1] + fn[2] * LIGHT[2];
      let ao = 0; for (const [h, w] of [[2.5, 0.42], [6, 0.34], [12, 0.24]]) ao += w * clamp((h - all(p[0] + n[0] * h, p[1] + n[1] * h, p[2] + n[2] * h)) / h);
      let sh = 0; if (nl > 0) { let t = 3.5; for (let s = 0; s < 14; s++) { const d = all(p[0] + LIGHT[0] * t, p[1] + LIGHT[1] * t, p[2] + LIGHT[2] * t); if (d < 0.3) { sh = 1; break; } t += Math.max(1.6, d); if (t > 60) break; } }
      if (g.facet) ao = ao < 0.16 ? 0 : ao < 0.42 ? 0.24 : 0.5;
      let v = 0.3 + 0.62 * Math.max(-0.35, nl) - ao * (g.ao ?? 0.52) - sh * (g.cast ?? 0.16); if (n[1] > 0.55) v += 0.05;   // (a little light back off the flags)
      const m = g.mat(p, n, v); this.R[k] = m.R; this.v[k] = clamp(m.v ?? v); this.q[k] = m.q || null;
      const c = m.cuts || g.cuts; let i = m.i; if (i === undefined) { i = 0; if (c) { while (i < c.length && this.v[k] > c[i]) i++; i += m.lo || 0; } else i = Math.floor(this.v[k] * (m.R.length - 0.001)); } this.i[k] = clamp(i + (m.d || 0), 0, m.R.length - 1); if (m.fix) this.fx[k] = 1;
    }
    return this;
  }
  // clusters: a pixel no two of whose neighbours agree with it goes over to what most of them are (same stuff only)
  tidy(times = 2) {
    for (let t = 0; t < times; t++) { const S = Int8Array.from(this.i);
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x; if (!this.g[k] || this.fx[k]) continue; const cnt = {}; let same = 0;
        for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { if (!i && !j) continue; const q = k + j * W + i; if (this.g[q] !== this.g[k] || this.R[q] !== this.R[k]) { same += 0.4; continue; } if (S[q] === S[k]) same++; cnt[S[q]] = (cnt[S[q]] || 0) + 1; }
        if (same >= 3) continue; let b = S[k], bn = 0; for (const c in cnt) if (cnt[c] > bn) { bn = cnt[c]; b = +c; } if (bn >= 3) this.i[k] = b; } }
    return this;
  }
  broad(times = 2, r = 2) {
    for (let t = 0; t < times; t++) { const S = Int8Array.from(this.i);
      for (let y = r; y < H - r; y++) for (let x = r; x < W - r; x++) { const k = y * W + x, id = this.g[k]; if (!id || this.fx[k] || !this.groups[id].facet) continue; const cnt = [0, 0, 0, 0, 0, 0, 0, 0]; const z = this.z[k];
        for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const q = k + j * W + i; if (this.R[q] !== this.R[k] || this.fx[q] || Math.abs(this.z[q] - z) > 7) continue; cnt[S[q]] += i || j ? 1 : 1.5; }
        let b = S[k], m = cnt[b]; for (let c = 0; c < 8; c++) if (cnt[c] > m) { m = cnt[c]; b = c; } this.i[k] = b; } }
    return this;
  }
  // where one mass stands in front of another: a line of the farther one's darkest tone, on its own side
  seams(min = 2.2) {
    const S = Int8Array.from(this.i);
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x; if (!this.g[k]) continue; const g = this.groups[this.g[k]];
      for (const [dx, dy] of [[1, 0], [0, -1], [-1, 0], [0, 1]]) { const q = k + dy * W + dx; if (!this.g[q]) continue; const dz = this.z[q] - this.z[k], other = this.g[q] !== this.g[k]; if (g.flat && this.groups[this.g[q]].flat) continue; if (dz > (other ? min : g.selfSeam ?? 6)) { S[k] = other ? 0 : Math.max(0, S[k] - 2); break; } } }
    this.i = S; return this;
  }
  // a flat piece set by hand at depth z: pts in body pixels, fn(x, y) -> [ramp, step]
  plot(name, pts, z, fn) { const id = this.groups.push({ name, solids: [], flat: true }) - 1, T = new Img(W, H); T.poly(pts.map(([x, y]) => [x + OX, y + OY]), 1); for (let k = 0; k < T.d.length; k++) if (T.d[k] && this.z[k] < z) { const c = fn((k % W) + 0.5 - OX, Math.floor(k / W) + 0.5 - OY); if (!c) continue; this.z[k] = z; this.g[k] = id; this.R[k] = c[0]; this.i[k] = c[1]; this.v[k] = 0.4; this.q[k] = name; } return this; }
  has(x, y) { return x >= 0 && y >= 0 && x < W && y < H && this.g[y * W + x] > 0; }
  // the point p of the body, if the eye sees it: [x, y] of its pixel
  seen(p, slack = 3) { const X = Math.floor(p[0] + OX), Y = Math.floor(p[1] + OY); if (!this.has(X, Y)) return null; return this.z[Y * W + X] - p[2] < slack ? [X, Y] : null; }
  bake(L) { for (let k = 0; k < this.g.length; k++) if (this.g[k]) L.d[k] = this.R[k][this.i[k]]; return L; }
};
}
