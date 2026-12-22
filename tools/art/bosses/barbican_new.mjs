// The Capstan Bull, made again (the owner, 21 December 2026: "Redo the Bull"). Stage one: the figure at rest and the
// coil of his heaviest blow. It exports no bake(), so tools/bake_packs.mjs passes it by and the old one still bakes.
//
// WHO HE IS: the wild ox the gate-wardens broke to the drawbridge capstan of the Barbican, and never let off it. Twenty
// years of leaning have made him all forehand: a hump of muscle over the withers, a neck as thick as his barrel, lean
// hungry quarters behind. The capstan's own bar is still chained across his neck for a yoke, and has rubbed him bald
// and raw where it bears. One horn is whole and hooped in iron; the other he broke on the wall. The wardens riveted a
// blind-plate over his face, and burnt their lord's V into his haunch.
//
// HOW HE IS MADE: a skeleton in three dimensions, and on it solid masses (bone, muscle, horn, oak, iron) that run into
// one another where flesh does and stand off where it does not. Each picture is that solid looked at once: every pixel
// takes ONE step of ONE master ramp by the light that falls there, in hard bands, and is then tidied into clusters.
// Hair, grain, scars, rivets and irons are drawn on it afterwards at places fixed to the body, so nothing swims.
// Nothing is ever a turned or a scaled bitmap.
//
// Space: the picture is x right, y down, z toward the eye; feet on y = 0; he faces +x. The body's own space is
// [f, u, r]: forward, up, and out to his near side, in pixels of the standing beast.
import { Img, C, clamp, lerp, hash } from '../px.mjs';
import { Frame, LIGHT, OUTLINE, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { VEE } from '../heraldry.mjs';

const { ENV, HERO, BOSSES_4, PHOBOS, PHOBOS_B2, PACK, FOES_DEAD_RAW, FOES_BEASTS_RAW } = PAL;
export const W = 360, H = 280, OX = 168, OY = 256;
const rad = Math.PI / 180, INK0 = OUTLINE;

// ---------------------------------------------------------------- the ramps, all master ramps
const HIDE = [...BOSSES_4.gaolHide, FOES_BEASTS_RAW.boar[5]];               // the sleek hide: umber black to a lit chestnut
const SHAG = PHOBOS_B2.fur;                                                 // the mane, hump and forelock: soot to grizzle
const PALE = FOES_DEAD_RAW.boneOld;                                         // horn
const MEAL = [SHAG[2], SHAG[4], SHAG[5], SHAG[6], FOES_BEASTS_RAW.claw[3]]; // the mealy ring round a wild ox's muzzle
const HOOF = FOES_DEAD_RAW.ebony, OAK = ENV.wood, IRON = [...ENV.iron, HERO.steel[3]], RAW = PAL.BOSSES_1.meat, BRAND = PHOBOS.blood;
const RUST = PAL.ZOMBIE.rust, HIDEL = PHOBOS.leather, FL = ENV.flame, NOSE = FOES_BEASTS_RAW.hound, COLD = [PHOBOS.black[4], PHOBOS.black[5], BOSSES_4.blackPlate[6]];

// ---------------------------------------------------------------- vectors
const V = {
  add: (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len: (a) => Math.hypot(a[0], a[1], a[2]), mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  unit: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, mix: (a, b, t = 0.5) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
};
// a part's own axes: turned to the eye by yaw, its fore end down by pitch, rolled toward the eye by roll
function frameOf(o, yaw, pitch, rest = [0, 0, 0], roll = 0) {
  const cy = Math.cos(yaw * rad), sy = Math.sin(yaw * rad), cp = Math.cos(pitch * rad), sp = Math.sin(pitch * rad);
  const F = [cy * cp, sp, sy * cp]; let U = [cy * sp, -cp, sy * sp], N = [-sy, 0, cy];
  if (roll) { const c = Math.cos(roll * rad), s = Math.sin(roll * rad), U2 = V.add(V.mul(U, c), N, s), N2 = V.add(V.mul(N, c), U, -s); U = U2; N = N2; }
  return { o, F, U, N, rest,
    at: (f, u, r = 0) => [o[0] + F[0] * (f - rest[0]) + U[0] * (u - rest[1]) + N[0] * (r - rest[2]), o[1] + F[1] * (f - rest[0]) + U[1] * (u - rest[1]) + N[1] * (r - rest[2]), o[2] + F[2] * (f - rest[0]) + U[2] * (u - rest[1]) + N[2] * (r - rest[2])],
    inv: (p) => { const d = V.sub(p, o); return [V.dot(d, F) + rest[0], V.dot(d, U) + rest[1], V.dot(d, N) + rest[2]]; } };
}
// two bones from a to b, the joint thrown toward `side`
function ik3(a, b, l1, l2, side) {
  let d = V.sub(b, a), L = V.len(d) || 0.01; const mx = l1 + l2 - 0.05, mn = Math.abs(l1 - l2) + 0.05; const u = V.unit(d); if (L > mx) L = mx; if (L < mn) L = mn;
  const e = V.add(a, u, L), t = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - t * t)), s = V.unit(V.add(side, u, -V.dot(side, u)));
  return { mid: V.add(V.add(a, u, t), s, h), end: e };
}

// ---------------------------------------------------------------- solids
// ell: an ellipsoid (centre, radii along the axes of fr); cone: a round-ended taper from a to b; box: a squared timber
const ell = (c, [ra, rb, rc], fr, k = 5) => ({ t: 0, c, A: fr.F, B: fr.U, D: fr.N, ra, rb, rc, k, R: Math.max(ra, rb, rc) });
const cone = (a, b, ra, rb, k = 4) => { const d = V.sub(b, a); return { t: 1, a, d, l2: V.dot(d, d) || 1e-6, ra, rb, k, c: V.mix(a, b), R: V.len(d) / 2 + Math.max(ra, rb) }; };
const box = (c, [ra, rb, rc], fr, e = 1, k = 0) => ({ t: 2, c, A: fr.F, B: fr.U, D: fr.N, ra: ra - e, rb: rb - e, rc: rc - e, e, k, R: Math.hypot(ra, rb, rc) });
function dist(q, x, y, z) {
  if (q.t === 1) { const px = x - q.a[0], py = y - q.a[1], pz = z - q.a[2], t = clamp((px * q.d[0] + py * q.d[1] + pz * q.d[2]) / q.l2); return Math.hypot(px - q.d[0] * t, py - q.d[1] * t, pz - q.d[2] * t) - (q.ra + (q.rb - q.ra) * t); }
  const px = x - q.c[0], py = y - q.c[1], pz = z - q.c[2], a = px * q.A[0] + py * q.A[1] + pz * q.A[2], b = px * q.B[0] + py * q.B[1] + pz * q.B[2], c = px * q.D[0] + py * q.D[1] + pz * q.D[2];
  if (q.t === 0) { const u = a / q.ra, v = b / q.rb, w = c / q.rc, k0 = Math.hypot(u, v, w), k1 = Math.hypot(u / q.ra, v / q.rb, w / q.rc); return k1 < 1e-6 ? -Math.min(q.ra, q.rb, q.rc) : (k0 * (k0 - 1)) / k1; }
  const u = Math.abs(a) - q.ra, v = Math.abs(b) - q.rb, w = Math.abs(c) - q.rc; return Math.hypot(Math.max(u, 0), Math.max(v, 0), Math.max(w, 0)) + Math.min(Math.max(u, v, w), 0) - q.e;
}
// a group: solids run together, each by its own k
function gdist(g, x, y, z) {
  let d = 1e3; for (const q of g.solids) { const lb = Math.hypot(x - q.c[0], y - q.c[1], z - q.c[2]) - q.R; if (lb > d + q.k) continue; const e = dist(q, x, y, z); if (q.k > 0 && d < 999) { const h = Math.max(q.k - Math.abs(d - e), 0) / q.k; d = Math.min(d, e) - h * h * q.k * 0.25; } else if (e < d) d = e; }
  if (g.holes) for (const q of g.holes) { const e = -dist(q, x, y, z); if (e > d) d = e; }
  return g.bump ? d + g.bump(x, y, z) : d;
}
const bounds = (g) => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z1 = -1e9, z0 = 1e9; for (const q of g.solids) { x0 = Math.min(x0, q.c[0] - q.R); x1 = Math.max(x1, q.c[0] + q.R); y0 = Math.min(y0, q.c[1] - q.R); y1 = Math.max(y1, q.c[1] + q.R); z0 = Math.min(z0, q.c[2] - q.R); z1 = Math.max(z1, q.c[2] + q.R); } return { x0: x0 - 2, x1: x1 + 2, y0: y0 - 2, y1: y1 + 2, z0: z0 - 2, z1: z1 + 2 }; };

// the planes a hide is cut in: the normal taken to the nearest of these, in the axes of the part it lies on, so that they ride with it
const PLANES = [[0, 0, 1], [0.62, 0, 0.78], [-0.62, 0, 0.78], [0, 0.6, 0.8], [0, -0.6, 0.8], [0.5, 0.62, 0.6], [-0.5, 0.62, 0.6], [0.52, -0.6, 0.6], [-0.52, -0.6, 0.6], [0, 1, 0.12], [0, -1, 0.1], [1, 0.1, 0.12], [-1, 0.1, 0.12], [0.7, 0.7, 0.1], [-0.7, 0.7, 0.1], [0.7, -0.7, 0.1], [-0.7, -0.7, 0.1]].map((a) => V.unit(a));
function facet(fr, n) { const a = V.dot(n, fr.F), b = V.dot(n, fr.U), c = V.dot(n, fr.N); let q = PLANES[0], m = -9; for (const P of PLANES) { const d = P[0] * a + P[1] * b + P[2] * Math.abs(c); if (d > m) { m = d; q = P; } } const w = c < 0 ? -1 : 1; return V.add(V.add(V.mul(fr.F, q[0]), fr.U, q[1]), fr.N, q[2] * w); }
// ---------------------------------------------------------------- the picture: which solid, how far, facing where, and the step
class Pic {
  constructor() { const n = W * H; this.z = new Float32Array(n).fill(-1e6); this.g = new Int16Array(n); this.R = new Array(n).fill(null); this.i = new Int8Array(n); this.v = new Float32Array(n); this.nx = new Float32Array(n); this.ny = new Float32Array(n); this.nz = new Float32Array(n); this.groups = [null]; this.q = new Array(n).fill(null); }
  copy() { const c = new Pic(); for (const k of Object.keys(this)) c[k] = this[k].slice(); return c; }
  // look at the groups: the nearest surface at every pixel
  cast(groups) {
    for (const g of groups) {
      const id = this.groups.push(g) - 1, b = bounds(g), sub = { solids: [], holes: g.holes, bump: g.bump }; g.id = id; g.b = b;
      for (let Y = Math.max(0, Math.floor(b.y0 + OY)); Y <= Math.min(H - 1, Math.ceil(b.y1 + OY)); Y++) for (let X = Math.max(0, Math.floor(b.x0 + OX)); X <= Math.min(W - 1, Math.ceil(b.x1 + OX)); X++) {
        const x = X + 0.5 - OX, y = Y + 0.5 - OY, k = Y * W + X; let z = b.z0, hit = false; sub.solids.length = 0; for (const q of g.solids) if (Math.hypot(x - q.c[0], y - q.c[1]) < q.R + q.k + 3.5) { sub.solids.push(q); z = Math.max(z, q.c[2] + q.R + 2); } if (!sub.solids.length) continue;   // (only what stands over this pixel can be seen in it)
        for (let s = 0; s < 70; s++) { const d = gdist(sub, x, y, z); if (d < 0.12) { hit = true; break; } z -= Math.max(0.35, d * 0.86); if (z < b.z0 || z < this.z[k]) break; }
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
}

// ---------------------------------------------------------------- the skeleton
// b: the middle of the barrel [x, height]; yaw: how far he is turned to the eye; pitch (+ = forehand down); flex (+ = the
// back arched, - = stretched); nk: the neck, degrees below level, ny: its turn to the eye; hd: the face, degrees below
// level, hy: its turn, hr: its tilt; jaw open; feet [x, lift, toe droop], tail [swing, lift]
export const BASE = { b: [-3, 66], yaw: 24, pitch: -4, flex: 0.4, nk: 34, ny: 6, hd: 82, hy: 8, hr: 0, jaw: 0, ear: 0, fN: [14, 0, 0], fF: [44, 0, 0], bN: [-64, 0, 0], bF: [-36, 0, 0], tail: [0, 0], breath: 0.5 };
export const P = (o) => ({ ...BASE, ...o });
const SR = 14, HR = 11, HS = 1.13;      // HS: the head's own build
//                 // how far out from his middle the fore and hind legs stand
export function solve(p) {
  const c = [p.b[0], -p.b[1], 0], mid = frameOf(c, p.yaw, p.pitch, [-6, 68, 0]);
  const fore = frameOf(mid.at(22 - 3 * p.flex, 68), p.yaw, p.pitch + 10 * p.flex, [22, 68, 0]), hind = frameOf(mid.at(-44 + 3 * p.flex, 72), p.yaw, p.pitch - 13 * p.flex, [-44, 72, 0]);
  // a point of the standing beast, carried by the forehand (w = 1), the quarters (0) or both
  const X = (f, u, r = 0, w = clamp((f + 40) / 56)) => (w >= 1 ? fore.at(f, u, r) : w <= 0 ? hind.at(f, u, r) : V.mix(hind.at(f, u, r), fore.at(f, u, r), w * w * (3 - 2 * w)));
  const inv = (q) => { const a = fore.inv(q), b = hind.inv(q), f = (a[0] + b[0]) / 2, w = clamp((f + 40) / 56), k = w * w * (3 - 2 * w); return V.mix(b, a, k); };
  const nk0 = fore.at(36, 84), neck = frameOf(nk0, p.yaw + p.ny, p.pitch + p.nk, [0, 0, 0]), poll = neck.at(38, 1), hf = frameOf(poll, p.yaw + p.ny + p.hy, p.hd, [0, 0, 0], p.hr);
  const head = { ...hf, at: (a, b, r = 0) => hf.at(a * HS, b * HS, r * HS), inv: (q) => V.mul(hf.inv(q), 1 / HS) };
  const cy = Math.cos(p.yaw * rad), sy = Math.sin(p.yaw * rad), foot = (f, r) => { const x = f[0]; return { a: [x - 2.5, -f[1] - 10, r * cy + x * sy * 0.4], pitch: f[2] || 0, r }; };
  const fwd = [cy, 0, sy], back = [-cy, 0, -sy];
  const leg = (top, f, l1, l2, side) => { const k = ik3(top, f.a, l1, l2, side); return { top, knee: k.mid, fet: k.end, pitch: f.pitch }; };
  const el = p.el || [0, 0], sr = SR + (p.folds ? 10 : 0), elN = fore.at(19 + el[0], 50 + el[1], sr), elF = fore.at(24 + el[0], 51 + el[1], -SR), stN = hind.at(-39, 53, HR + 2), stF = hind.at(-36, 54, -HR);
  return { p, mid, fore, hind, X, inv, neck, poll, head, fwd,
    fN: leg(elN, foot(p.fN, sr), 22, 21.5, fwd), fF: leg(elF, foot(p.fF, -SR), 22, 21.5, fwd), bN: leg(stN, foot(p.bN, HR), 28, 27, back), bF: leg(stF, foot(p.bF, -HR), 28, 27, back) };
}

// ---------------------------------------------------------------- the masses
// flesh over bone. Every one is a named muscle or bone, set where it lies on the standing beast.
function trunkSolids(S) {
  const { X, fore, hind, neck } = S, br = S.p.breath, O = [], yn = S.p.yaw + S.p.ny;
  const E = (f, u, r, rs, k, w) => { const fr = f > 0 ? fore : hind; O.push(ell(X(f, u, r, w), rs, fr, k)); }, T = (a, b, ra, rb, k) => O.push(cone(X(...a), X(...b), ra, rb, k));
  E(-12, 67, 0, [37, 20 + br, 20 + br], 0);                                                     // the barrel, tucked up behind
  E(14, 66, 0, [27, 28, 23 + br * 0.5], 9);                                                     // the rib cage behind the shoulder
  T([-14, 77, 0], [-46, 78, 0], 9, 10, 7);                                                      // the loin
  E(-50, 73, 0, [16, 14, 14], 6);                                                               // the pelvis
  E(-5, 90, 0, [21, 19, 13], 9); E(20, 82, 0, [18, 17, 14], 7);                                  // the hump
  E(-10, 86, 0, [16, 9, 8], 7);                                                                 // where it falls to the spine
  E(38, 50, 0, [12, 17, 13], 7);                                                                // the brisket
  // the neck: a great wedge from the hump to the poll, a crest along its top, the folds of the dewlap under it
  const nc = (f, u, r = 0) => neck.at(f, u, r), fold = (t, rs, a) => O.push(ell(V.mix(X(42, 48), nc(26, -20), t), rs, frameOf([0, 0, 0], yn, S.p.pitch + a), 4));
  O.push(cone(X(28, 78), nc(26, -3), 25, 17.5, 9)); O.push(cone(X(31, 75), nc(30, 1), 11, 9, 7)); fold(0.2, [7, 17, 4.6], -10); fold(0.7, [7, 13, 4.2], -28);
  // the near shoulder: the blade under the hide, the point of the shoulder, the long and the short head of the triceps
  E(27, 82, 15, [10, 22, 10], 3); E(39, 62, 15, [9, 12, 11], 3); E(15, 66, 17, [11, 17, 10], 2.5); E(26, 58, 19, [9, 12, 9], 2.5);
  // the quarters: the hook of the hip standing up under the skin, the thigh in its two masses, the buttock hung behind
  E(-37, 84, 11, [6, 4.6, 5], 4); E(-42, 66, 11, [10, 19, 9], 4); E(-54, 65, 8, [10, 19, 9], 3); E(-63, 76, 6, [5, 6, 5], 4);
  // the ribs, long and slanting back, and nothing over them but hide
  for (let k = 0; k < 4; k++) { const f = -24 + k * 8; O.push(cone(X(f + 4, 78, 14 + br), X(f - 1, 66, 18.4 + br), 2.2, 2.8, 2.2)); O.push(cone(X(f - 1, 66, 18.4 + br), X(f + 1, 53, 14.5 + br), 2.8, 1.6, 2.2)); }
  // the knuckles of the spine between hump and croup
  for (let k = 0; k < 5; k++) O.push(ell(X(-22 - k * 7, 86.6 - Math.abs(k - 1.5) * 0.3, 0), [3, 2.6, 2.6], hind, 3.5));
  return O;
}
function legSolids(l, fore, S, far) {
  const O = [], k = far ? 0.94 : 1, kn = l.knee, ft = l.fet, d = V.unit(V.sub(ft, kn)), up = V.unit(V.sub(l.top, kn)), bk = V.mul(S.fwd, -1), m = V.mix(l.top, kn, 0.45);
  if (fore) {
    O.push(cone(V.add(l.top, up, 3), V.add(kn, up, 4), 11.4 * k, 6.8 * k, 5)); O.push(cone(V.add(l.top, S.fwd, 4), V.add(m, S.fwd, 3), 7 * k, 4.6 * k, 2.5)); O.push(cone(V.add(l.top, bk, 6), V.add(m, bk, 2.6), 6 * k, 3.4 * k, 2.5));   // the forearm: the bellies before and behind the bone
    O.push(cone(V.add(kn, up, 1.8), V.add(kn, d, 2.4), 7 * k, 6.5 * k, 2)); O.push(cone(V.add(kn, d, 3), ft, 5.1 * k, 5 * k, 3)); O.push(cone(V.add(V.add(kn, d, 5), bk, 2.6), V.add(ft, bk, 2.4), 2.4 * k, 2.6 * k, 1.5));   // the knotted knee, the cannon and the sinew behind it
  } else {
    O.push(cone(V.add(l.top, up, 1), V.add(kn, up, 7), 13 * k, 6.6 * k, 5)); O.push(cone(V.add(kn, up, 5), kn, 5.2 * k, 4.8 * k, 3)); O.push(cone(V.add(V.add(kn, bk, 5.6), up, 2.4), V.add(V.add(m, bk, 5), up, 2), 2.5 * k, 2.2 * k, 2));   // the gaskin, the point of the hock and the great tendon to it
    O.push(cone(V.add(kn, bk, 1), V.add(kn, d, 4), 5.2 * k, 4.2 * k, 2)); O.push(cone(V.add(kn, d, 3), V.add(ft, d, -4), 3.9 * k, 3.7 * k, 2)); O.push(cone(V.add(V.add(kn, d, 5), bk, 2.2), V.add(V.add(ft, bk, 2), d, -4), 1.8 * k, 1.8 * k, 1.5));
  }
  O.push(ell(ft, [(fore ? 6 : 5.6) * k, (fore ? 5.6 : 5.2) * k, 5.8 * k], S.fore, 2)); O.push(ell(V.add(V.add(ft, bk, 4), [0, 1, 0]), [2.6 * k, 2.2 * k, 3.6 * k], S.fore, 1.5));   // the fetlock, the dew claws behind it
  const pf = frameOf(ft, S.p.yaw, l.pitch); O.push(cone(ft, pf.at(2, -3, 0), 5.2 * k, 5.2 * k, 2));   // the pastern
  return O;
}
// the head, along the face from the poll (a), up off the brow (b), out to the near side (r)
function headSolids(h) {
  const O = [], E = (a, b, r, rs, k) => O.push(ell(h.at(a, b, r), V.mul(rs, HS), h, k * HS)), T = (a, b, ra, rb, k) => O.push(cone(h.at(...a), h.at(...b), ra * HS, rb * HS, k * HS));
  E(4, -2, 0, [12, 12, 12], 0); T([10, 0, 0], [33, -1, 0], 10, 7.2, 5);                         // the skull and the long bone of the face
  E(38, -2, 0, [7.4, 8.6, 9.6], 4); E(42.5, -2.5, 0, [4.4, 7.4, 8.4], 2.5);                     // the muzzle, square at the end
  for (const s of [1, -1]) { E(9, -8, s * 6.6, [11, 9.4, 5.6], 3); E(13, 7.6, s * 8.4, [7, 3.8, 4.6], 2); T([20, 4.6, s * 5.4], [33, 3.6, s * 4.4], 2.6, 2.2, 2); E(41.5, 3, s * 5.6, [4.2, 3.2, 3.2], 1.5); }   // the cheek, the shelf of the brow, the bone beside the nose, the nostril's rim
  return O;
}
const nostrils = (h) => [1, -1].map((s) => ell(h.at(42.4, 4, s * 6.4), V.mul([3, 2.3, 2.6], HS), h));
const jawFrame = (S) => { const h = S.head, j = S.p.jaw; return frameOf(h.at(6, -9), S.p.yaw + S.p.ny + S.p.hy, S.p.hd + j, [6 * HS, -9 * HS, 0], S.p.hr); };
function jawSolids(j) { return [cone(j.at(6, -12, 5), j.at(34, -12, 3.4), 5, 3.8, 0), cone(j.at(6, -12, -5), j.at(34, -12, -3.4), 5, 3.8, 5), ell(j.at(40, -11.4), [6.4, 3.8, 6.6], j, 4)]; }
// the horns: out of the poll, round, forward and up. The near one is whole; the far one ends where the wall broke it
const HORN = [[0, 4, 8], [2, 7, 20], [1, 17, 33], [-5, 33, 38], [-12, 48, 31], [-18, 61, 19]], HORN_W = [8, 7.8, 6.9, 5.5, 3.6, 0.8], HB = 3.1;   // HB: how far along the far one is broken
const crv = (P, t) => { const n = P.length - 1, i = clamp(Math.floor(t), 0, n - 1), k = t - i, g = (j) => P[clamp(j, 0, n)], [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)], f = (a, b, c, d) => 0.5 * (2 * b + (c - a) * k + (2 * a - 5 * b + 4 * c - d) * k * k + (3 * b - a - 3 * c + d) * k * k * k); return Array.isArray(b) ? b.map((_, j) => f(a[j], b[j], c[j], d[j])) : f(a, b, c, d); };
const hornAt = (h, far, t) => { const [a, b, r] = crv(HORN, t); return h.at(a, b, far ? -r : r); }, hornW = (t) => Math.max(0.7, crv(HORN_W, t));
function hornSolids(h, far) { const O = [], e = far ? HB : 5, n = far ? 11 : 17; for (let i = 0; i < n; i++) O.push(cone(hornAt(h, far, (i / n) * e), hornAt(h, far, ((i + 1) / n) * e), hornW((i / n) * e), hornW(((i + 1) / n) * e), i ? 1 : 0)); return O; }
const earAt = (S, far) => { const h = S.head, s = far ? -1 : 1, e = S.p.ear; return [h.at(-1, -1, 11 * s), h.at(-5 - e, -4, 17 * s), h.at(-9 - e * 2, -9 - e, 24 * s)]; };
const earSolids = (S, far) => { const [a, b, c] = earAt(S, far); return [cone(a, b, 3.2, 5.6, 0), cone(b, c, 5.6, 1.2, 3)]; };
// the yoke: the capstan's own bar, squared oak hooped in iron, laid across the neck before the hump, its bow under the
// throat; its near end sawn, its far end splintered where he tore it out of the drum
const YK = [27, 102], YN = 27, YF = 52, WR = 20, WZ = 17;   // the bar's middle, its near and far reach; the wheel's place along it, its radius
const yokeFrame = (S) => { const o = S.X(YK[0], YK[1]); return frameOf(o, S.p.yaw + (S.p.yy ?? 8), S.p.pitch + 8 * S.p.flex, [0, 0, 0], S.p.yr ?? 12); };
const axes = (o, F, U, N) => ({ o, F, U, N, at: (f, u, r = 0) => V.add(V.add(V.add(o, F, f), U, u), N, r), inv: (p) => { const d = V.sub(p, o); return [V.dot(d, F), V.dot(d, U), V.dot(d, N)]; } });
// the bar in the pawl: it turns on the wheel's own hub, its far end out before him and down (dn: degrees below level, out: turned to the eye, on: how far it is run out through the hub)
const barFrame = (yf, [dn, out, on = 0]) => { const c = Math.cos(dn * rad), D = [c * Math.cos(out * rad), Math.sin(dn * rad), c * Math.sin(out * rad)], U = V.unit(V.add([0, -1, 0], D, D[1])); return axes(V.add(yf.at(0, 0, WR), D, WR + on), V.cross(U, D), U, V.mul(D, -1)); };
function tailPath(S) { const [sw, lf] = S.p.tail, r = S.X(-66, 70, 0, 0), q = (x, y) => [r[0] + x, r[1] + y, r[2] - 2]; return [r, q(-9 - lf * 4, 3 - lf * 8), q(-15 - lf * 10 + sw * 1.2, 16 - lf * 22), q(-15 - lf * 16 + sw * 3, 32 - lf * 34)]; }

// ---------------------------------------------------------------- what each is made of
const flesh = (R, cuts, o = {}) => ({ R, cuts, ...o });
const rimC = COLD[1];
const CUT_HIDE = [0.14, 0.4, 0.64, 0.82, 0.905, 1.1], CUT_SHAG = [0.16, 0.42, 0.68, 0.86, 0.95, 1.1], CUT_IRON = [0.12, 0.3, 0.52, 0.74, 0.9, 0.98];
// where the mane grows: over the hump, all round the neck, down the brisket (body space, and the neck's own)
function mane(S, p) {
  const q = S.inv(p), n = S.neck.inv(p); if (n[0] > 6 && Math.abs(n[1]) < 27) return true;
  return q[1] > 90 - clamp((q[0] - 8) / 26) * 8 || (q[0] > 36 && q[1] < 66 && q[1] > 40 && q[2] < 6);
}
// the lash laid over him from behind, long and slanting; and across the shoulder, where the yoke and the goad had him
const WELTS = [], TALLY = [];   // (no whip scars: the owner's, he is not to be gruesome)
// rust, run down out of the wheel's hub and along the shoulder: [f, from u, to u, half its width]
const RUNS = [[9, 82, 60, 1.5], [15.5, 82, 68, 1], [22, 82, 52, 1.7], [29, 82, 66, 1.1]];
const runs = (q) => q[2] > 4 && RUNS.some(([f, a, b, w]) => q[1] < a && q[1] > b && Math.abs(q[0] - f - Math.sin(q[1] * 0.35 + f) * 0.7) < w * (0.5 + 0.7 * (q[1] - b) / (a - b)));
// the plate has been beaten on the wall for years: gouges across it, in the face's own axes [a, b, a, b]
const GOUGE = [[1, 9, 15, -4], [15, 7, 26, 0]];
const gouge = (a, b, r) => { if (b < 3) return 0; for (const w of GOUGE) { const [e, t] = seg(a, r, w), th = 0.9 * (0.5 + Math.sin(t * Math.PI) * 0.6); if (e < th) return -1; if (seg(a - 1.3, r - 1, w)[0] < th) return 1; } return 0; };
const brandWheel = (f, u) => { const x = f + 19, y = u - 66, r = Math.hypot(x, y), a = Math.atan2(y, x) / rad; if (Math.abs(r - 9) < 1.5) return true; const k = Math.abs((((a - 8) % 45) + 45) % 45 - 22.5) * rad * r; return (r < 14 && r > 9 && k < 1.2) || (r < 9 && r > 2 && k < 1); };
const seg = (x, y, [a, b, c, d]) => { const dx = c - a, dy = d - b, t = clamp(((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy)); return [Math.hypot(x - a - dx * t, y - b - dy * t), t]; };
const gall = (q) => { const a = (q[0] - 14) / 13, b = (q[1] - 88 + (q[0] - 14) * 0.35) / 10; return q[2] > 2 ? a * a + b * b + (hash(Math.floor(q[0] / 5), Math.floor(q[1] / 5), 21) - 0.5) * 0.3 : 9; };
const PLATE = (a, b, r) => a > -4 && a < 33 - Math.abs(r) * 0.45 && b > (a < 17 ? -13 + Math.max(0, a - 6) * 0.9 : -3 + (a - 17) * 0.24);
// squared oak along r: rings at the sawn near end, a hoop, the grain in long runs
const timber = (fr) => (q, n, v) => { const [f, u, r] = fr.inv(q); if (r > YN - 1.2) { const d = Math.hypot(f - 1, u + 1.5), ring = d < 1.5 || (d > 3.4 && d < 4.7) || (d > 6.4 && d < 7.7); return { R: OAK, v: v + 0.04, cuts: [0.1, 0.32, 0.56, 0.86, 2], d: ring ? -1 : 0, fix: 1 }; }
  if (Math.abs(r + 34) < 4) return { R: IRON, v: v + 0.04, cuts: CUT_IRON };
  const g = hash(Math.floor((n[1] < -0.6 ? f : u) / 2.4 + 40), Math.floor(r / 17), 5); return { R: OAK, v, cuts: [0.1, 0.3, 0.56, 0.84, 1.2], d: g < 0.34 ? -1 : 0, fix: g < 0.34 }; };
function build(p, o = {}) {
  const S = solve(p), h = S.head, jf = jawFrame(S), yf = yokeFrame(S), bf = p.bar ? barFrame(yf, p.bar) : yf, G = [], add = (name, solids, mat, x = {}) => G.push({ name, solids, mat, ...x });
  const turned = Math.abs(p.pitch - 13 * p.flex) >= 12;
  const hideMat = () => (q, n, v) => { const b = S.inv(q), g = 9, cold = p.cold || 0; if (p.folds) { const l = S.fN, d = (a, b) => { const u = V.sub(b, a), t = clamp(V.dot(V.sub(q, a), u) / (V.dot(u, u) || 1)); return V.len(V.sub(q, V.add(a, u, t))); }; if (d(l.top, l.knee) < 12.5 || d(l.knee, l.fet) < 14 && q[1] > -18) return { R: HIDE, v: Math.max(v + 0.14, n[1] < 0.2 ? 0.44 : 0.16), cuts: CUT_HIDE, q: 'fold' }; }
    if (g < 1) return { R: RAW, v: v - 0.04 - (g > 0.7 ? 0.12 : 0), cuts: [0.16, 0.4, 0.66, 0.9], q: 'gall', d: g < 0.7 && Math.floor((b[0] + b[1] * 0.6 + 200) / 3.4) % 3 === 0 ? -1 : 0 };
    if (mane(S, q)) return { R: SHAG, v, i: v > 0.45 ? 1 : 0, q: 'mane', fix: 1 };
    let d = 0; if (b[2] > 3 && turned) { const x = b[0] + 48, y = b[1] - 68; for (const [w, i, th] of [[[-8, 7, -1, 7], 4, 1.3], [[-5, 7, 0, -7], 4, 2.1], [[2, 7, 7.4, 7], 3, 1.3], [[5, 7, 0.6, -7], 3, 1.5]]) if (seg(x, y, w)[0] < th) return { R: BRAND, v, i: Math.max(0, i - 1 - cold), fix: 1 }; } if (b[2] > 3) { const burn = brandWheel(b[0], b[1]); if (burn) return { R: BRAND, v, i: Math.max(0, (v > 0.46 ? 3 : v > 0.2 ? 2 : 1) - cold), fix: 1 }; } if (b[2] > 3) for (const w of WELTS.concat(TALLY)) { const [e, t] = seg(b[0], b[1], w), th = 1.1 * (0.5 + Math.sin(t * Math.PI) * 0.6); if (e < th) d = 2; else if (e < th + 1 && !d) d = -1; }
    if (!d && runs(b)) return { R: RUST, v, i: v > 0.62 ? 2 : v > 0.3 ? 1 : 0, fix: 1 };
    return { R: HIDE, v, cuts: CUT_HIDE, q: 'hide', d, fix: d !== 0 }; };
  const legMat = (dv, lo) => (q, n, v) => ({ R: HIDE, v: v + dv, cuts: CUT_HIDE, lo });
  add('legFF', legSolids(S.fF, true, S, true), legMat(-0.14, 0), { facet: () => S.mid }); add('legBF', legSolids(S.bF, false, S, true), legMat(-0.14, 0), { facet: () => S.mid });
  add('trunk', [...trunkSolids(S), ...legSolids(S.fN, true, S), ...legSolids(S.bN, false, S)], hideMat(), { selfSeam: 5, eps: 1.6, facet: () => S.mid });
  if (0) for (const [n, l, far] of [['hoofFF', S.fF, 1], ['hoofBF', S.bF, 1], ['hoofFN', S.fN, 0], ['hoofBN', S.bN, 0]]) add(n, [], (q, nn, v) => ({ R: HOOF, v: v + (far ? -0.08 : 0.1), cuts: [0.1, 0.22, 0.4, 0.6, 0.8] }), { selfSeam: 1.2 });
  if (p.jaw > 3) add('gullet', [cone(V.mix(h.at(14, -8), jf.at(14, -10)), V.mix(h.at(36, -8), jf.at(36, -10)), 6 + p.jaw * 0.12, 5 + p.jaw * 0.1, 0)], (q, n, v) => ({ R: RAW, v: v - 0.1, cuts: [0.3, 0.7, 2] }), { noShadow: true });
  add('jaw', jawSolids(jf), (q, n, v) => { const a = jf.inv(q)[0]; return a > 33 ? { R: MEAL, v: v - 0.04, cuts: [0.2, 0.42, 0.68, 0.92] } : { R: HIDE, v: v - 0.06, cuts: CUT_HIDE }; });
  const NS = nostrils(h);
  add('head', headSolids(h), (q, n, v) => { const [a, b, r] = h.inv(q); for (const w of NS) if (dist(w, ...q) < 0.8) return { R: NOSE, v, i: 0 }; if (a > 41 - Math.max(0, -b - 2) * 0.5) return { R: NOSE, v: v + 0.2, cuts: [0.12, 0.26, 0.42, 0.66, 0.9] }; if (a > 34) return { R: MEAL, v: v + 0.02, cuts: [0.16, 0.36, 0.62, 0.88] }; if (o.mask === false && PLATE(a, b, r)) { const e = 2.2, ed = !PLATE(a + e, b, r) || !PLATE(a - e, b, r) || !PLATE(a, b - e, r), sore = Math.hypot((a - 20) / 7, (b - 5) / 4, (r - 4) / 7) < 1 || Math.hypot((a - 9) / 5, (b + 4) / 4) < 0.9; if (ed || sore) return { R: RAW, v: v + (ed ? 0.02 : 0.1), cuts: [0.2, 0.46, 0.7, 0.92] }; }   // where the plate was: a raw line all round, and two sores under it
    if (a < 12 && b > 3) return { R: SHAG, v, cuts: CUT_SHAG, q: 'mane' }; return { R: HIDE, v, cuts: CUT_HIDE }; }, { eps: 0.6, holes: NS });
  for (const far of [true, false]) {
    add('horn' + (far ? 'F' : 'N'), hornSolids(h, far), (q, n, v) => { const b = h.inv(q)[1]; const t = clamp((b - 4) / 57); if (!far && t > 0.74) return { R: IRON, v: v + 0.1 + (t < 0.78 ? 0.14 : 0), cuts: CUT_IRON, fix: t < 0.78 }; return { R: PALE, v: v + (t < 0.16 ? -0.14 + t : t < 0.62 ? 0.04 : 0.04 - (t - 0.62) * 1.5) - (far ? 0.1 : 0), cuts: [0.08, 0.26, 0.46, 0.68, 0.9] }; }, { ao: 0.3, eps: 0.6 });
    add('ear' + (far ? 'F' : 'N'), earSolids(S, far), (q, n, v) => ({ R: HIDE, v: v - (far ? 0.15 : 0.02), cuts: CUT_HIDE }));
  }
  // the yoke and its hoops (not on him any more once it has broken: `loose`)
  if (!p.loose) {
    add('yoke', [box(bf.at(0, 0, (YN - YF) / 2), [7.6, 7.4, (YN + YF) / 2], bf, 0.8)], timber(bf), { eps: 0.4, ao: 0.4, keep: (x, y, z) => { const [f, u, r] = bf.inv([x, y, z]); return r > -YF + 12 + 11 * hash(Math.floor((f + u * 0.4) / 4 + 30), 3, 8) - (u > 3 ? 7 : 0); } });
    add('barN', [box(yf.at(0, 0, (YN + WR) / 2), [5, 4.8, (YN - WR) / 2 + 2], yf, 0.6)], timber(yf), { eps: 0.4, ao: 0.4 });
  }
  // the shackles on his forelegs, and the tail
  for (const [l, far] of [[S.fN, 0], [S.fF, 1]]) { const m = V.mix(l.knee, l.fet, 0.56), u = V.unit(V.sub(l.fet, l.knee)); add('shackle' + far, [cone(V.add(m, u, -2.6), V.add(m, u, 2.6), 7.6, 7.6, 0)], (q, n, v) => ({ R: IRON, v: v + (far ? -0.14 : p.folds ? 0.1 : 0), cuts: CUT_IRON, q: p.folds && !far ? 'fold' : 0 }), { keep: (x, y, z) => Math.abs(V.dot(V.sub([x, y, z], m), u)) < 3.4 }); }
  { const t = tailPath(S); add('tail', [cone(t[0], t[1], 4.6, 2.7, 0), cone(t[1], t[2], 2.7, 1.8, 3), cone(t[2], t[3], 1.8, 1.4, 3)], (q, n, v) => ({ R: HIDE, v, cuts: CUT_HIDE })); }
  // the blind-plate: one forging down the brow and nose, a cheek-piece hinged under it, a slot for the eye
  if (o.mask !== false) { const shell = headSolids(h).map((q) => ({ ...q })), near = PLATE;
    add('mask', shell, (q, n, v) => { const [a, b, r] = h.inv(q), e = 1.5, edge = !near(a + e, b, r) || !near(a - e, b, r) || !near(a, b - e, r); const seam = (Math.abs(b - (0.4 - a * 0.1)) < 0.6 && a < 19 && Math.abs(r) > 5) || (r > 1.1 && r < 2.2 && b > 0 && a > 6); const gg = gouge(a, b, r); if (gg) return { R: IRON, v, i: gg < 0 ? 1 : 5, fix: 1 }; if (Math.abs(r) < 1.1 && b > 0) return { R: IRON, v: v + 0.12, cuts: CUT_IRON, fix: 1 };
      return { R: IRON, v: Math.min(0.88, v - 0.06 + (edge ? 0.1 : 0)) - (seam ? 0.3 : 0), cuts: CUT_IRON, fix: edge || seam }; }, { bump: () => -1.9, keep: (x, y, z) => near(...h.inv([x, y, z])), eps: 0.5, ao: 0.4 }); }
  return { S, G, yf, jf, bf };
}

// the harness wheel: the capstan's own ratchet, oak spokes in an iron ring of slanted teeth, wedged on the bar over his
// hump. It is drawn whole at whatever angle it stands (wh), a rim's thickness behind its face.
const TEETH = 9, TOOTH = 360 / TEETH, SNAPPED = { 0: 2.4, 5: 3 };   // two are broken: how much is left of each
function wheel(Q, yf, wh = 12) {
  const c = yf.at(0, 0, WR), F = yf.F, U = yf.U, det = F[0] * U[1] - F[1] * U[0];
  const loc = (x, y, o) => { const dx = x - o[0], dy = y - o[1]; return [(dx * U[1] - dy * U[0]) / det, (dy * F[0] - dx * F[1]) / det]; };
  const rim = (a) => { const q = (((a - wh) % 360) + 360) % 360, n = Math.floor(q / TOOTH), t = q / TOOTH - n; return WZ + (n in SNAPPED ? (t < 0.68 ? SNAPPED[n] - (t > 0.3 ? 1.4 : 0) : 0) : t < 0.68 ? Math.min(8.4, 2.5 + 11 * t) : 0); };   // the teeth lean the way it turns
  const face = (o, side) => (x, y) => { const [f, u] = loc(x, y, o), r = Math.hypot(f, u), a = Math.atan2(u, f) / rad; if (r > (side ? WZ : rim(a))) return null;
    const lit = (F[0] * f + U[0] * u) / (r || 1) * LIGHT[0] + (F[1] * f + U[1] * u) / (r || 1) * LIGHT[1];
    if (side) return r > WZ - 5 ? [IRON, 1] : null;
    if (r > WZ - 4.4) { if (r > WZ + 0.4) { const q = (((a - wh) % TOOTH) + TOOTH) % TOOTH / TOOTH; return [IRON, q > 0.4 ? 2 : lit > -0.3 ? 5 : 4]; } if (r < WZ - 3.4) return [IRON, 1]; return [IRON, r > WZ - 1 ? 2 : lit > 0.45 ? 5 : lit > -0.35 ? 4 : 3]; }
    if (r < 5) return r < 2 ? [IRON, 1] : [IRON, lit > 0 ? 5 : 3];
    const k = (((a - wh) % 60) + 60) % 60 - 30, w = k * rad * r; if (Math.abs(w) < 2.2) return [OAK, r > WZ - 6 ? 1 : k * Math.cos(a * rad) > 0 ? 3 : 2];
    return null; };
  const poly = (o) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => { const q = V.add(V.add(o, F, i * (WZ + 9)), U, j * (WZ + 9)); return [q[0], q[1]]; });
  const back = yf.at(0, 0, WR - 3); Q.plot('wheelB', poly(back), c[2] + 13, face(back, true)); Q.plot('wheel', poly(c), c[2] + 14, face(c, false));
}
// a cloven hoof, set by hand: the horn wall sloping to the toe, the cleft, the heel, an ox-shoe worn thin under it
function hoof(Q, l, S, far) {
  const a = (l.pitch || 0) * rad, c = Math.cos(a), sn = Math.sin(a), z = l.fet[2] + 9, d = far ? -1 : 0, at = ([x, y]) => [l.fet[0] + 1 + x * c - y * sn, l.fet[1] + x * sn + y * c], lc = (x, y) => { const u = x - l.fet[0] - 1, w = y - l.fet[1]; return [u * c + w * sn, -u * sn + w * c]; };
  const wall = (x, y) => { const [u, w] = lc(x, y); if (w > 8.5) return [IRON, 4 + d - (u < 0 ? 1 : 0)]; const cl = 3.4 + (w - 2) * 0.36, k = u - cl; if (Math.abs(k) < 0.6 && w > 1.8) return [HOOF, 0]; if (w < 2.2) return [HOOF, 3 + d]; const face = k > 0 ? (u > 5.4 + (w - 2) * 0.42 ? 5 : 4) : u > -1.6 ? 4 : 2; return [HOOF, clamp(face + d - (w > 6.6 ? 1 : 0), 0, 5)]; };
  Q.plot('hoof', [[-5.4, 1.6], [-3.6, 0], [5.4, 0], [7.2, 2.4], [10.6, 10], [-6.6, 10], [-7, 6]].map(at), z, wall);
}
// ---------------------------------------------------------------- hair: locks laid like shingles, the upper over the lower
// a lock: from root x, y in direction (dx, dy) for len px, w wide, bending by `curl`; z: how near it lies. Three tones:
// the plane that looks at the lamp, the one that does not, the root in the shadow of the lock above it; and a line of
// the darkest under it, so that each stands off the next
function lock(T, Q, x, y, dx, dy, len, w, z, R, base, o = {}) {
  let a = Math.atan2(dy, dx); const n = Math.ceil(len * 1.4), cu = (o.curl || 0) / n, P = []; let px = x, py = y;
  for (let i = 0; i <= n; i++) { P.push([px, py, Math.cos(a), Math.sin(a)]); px += Math.cos(a) * len / n; py += Math.sin(a) * len / n; a += cu; }
  const x0 = Math.floor(Math.min(...P.map((q) => q[0])) - w), x1 = Math.ceil(Math.max(...P.map((q) => q[0])) + w), y0 = Math.floor(Math.min(...P.map((q) => q[1])) - w), y1 = Math.ceil(Math.max(...P.map((q) => q[1])) + w), body = new Map();
  for (let Y = y0; Y <= y1; Y++) for (let X = x0; X <= x1; X++) { let m = 1e9, bi = 0; for (let i = 0; i <= n; i++) { const d = (X + 0.5 - P[i][0]) ** 2 + (Y + 0.5 - P[i][1]) ** 2; if (d < m) { m = d; bi = i; } }
    const t = bi / n, hw = (w / 2) * (t < 0.3 ? 0.7 + t : Math.pow(Math.max(0, 1 - (t - 0.3) / 0.7), 0.85)); if (Math.sqrt(m) > hw + 0.15) continue; const q = P[bi], s = ((X + 0.5 - q[0]) * -q[3] + (Y + 0.5 - q[1]) * q[2]) / (hw || 1), lit = (-q[3] * LIGHT[0] + q[2] * LIGHT[1]) * s;
    body.set(Y * W + X, t < 0.12 ? -1 : lit > 0.22 ? 1 : lit < -0.62 ? -1 : 0); }
  const free = (k) => k >= 0 && k < Q.g.length && Q.q[k] !== 'fold' && (!Q.g[k] || Q.z[k] < z + 2.5);
  for (const [k, d] of body) for (const q of d < 0 ? [k + W] : [k + W, k + W - 1]) if (!body.has(q) && free(q) && (Q.g[q] || T.d[q])) T.d[q] = R[1];
  for (const [k, d] of body) if (free(k)) T.d[k] = R[clamp(base + d, 0, R.length - 1)];
}
// no pixel alone: one with none of its own tone in the eight round it goes over to what most of them are
function settle(L, keep) { for (let t = 0; t < 4; t++) { const S = L.d.slice(); let n = 0; for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x, c0 = S[k]; if (!c0 || (keep && keep.has(k))) continue; const cn = new Map(); let same = 0; for (let j = -1; j <= 1 && !same; j++) for (let i = -1; i <= 1; i++) { if (!i && !j) continue; const c = S[k + j * W + i]; if (c === c0) { same = 1; break; } if (c) cn.set(c, (cn.get(c) || 0) + 1); } if (same) continue; let b = 0, m = 0; for (const [c, q] of cn) if (q > m) { m = q; b = c; } if (b && (((x + y + t) & 1) === 0 || t > 1)) { L.d[k] = b; n++; } } if (!n) break; } return L; }
// the surface of a group outward from a point inside it
function skinAt(g, c, d) { let t = 0; const u = V.unit(d); for (let i = 0; i < 80; i++) { const e = gdist(g, c[0] + u[0] * t, c[1] + u[1] * t, c[2] + u[2] * t); if (e > -0.1) break; t += Math.max(0.4, -e * 0.8); } return V.add(c, u, t); }
function pelt(T, Q, S) {
  const g = Q.groups.find((q) => q && q.name === 'trunk'), hd = Q.groups.find((q) => q && q.name === 'head'), L = [];
  const put = (grp, c, d, flow, len, w, curl, seed) => { const s = skinAt(grp, c, d); const e = 1, n = V.unit([gdist(grp, s[0] + e, s[1], s[2]) - gdist(grp, s[0] - e, s[1], s[2]), gdist(grp, s[0], s[1] + e, s[2]) - gdist(grp, s[0], s[1] - e, s[2]), gdist(grp, s[0], s[1], s[2] + e) - gdist(grp, s[0], s[1], s[2] - e)]); if (n[2] < -0.12) return; const bq = S.inv(s); if (grp === g && seed < 900 && bq[0] > 14 && bq[0] < 62 && bq[1] > 84 && s[2] < 13) return; if (grp === g && seed >= 940 && bq[0] < 33) return; if (grp === g && bq[0] < 34 && gall(bq) < 1.25) return;
    const f = V.unit(V.add(V.add(flow, n, -V.dot(flow, n)), n, 0.1)); L.push({ s, n, f, len, w, curl, seed }); };
  const N = S.neck, X = S.X, yaw = S.p.yaw, down = (a) => { const F = S.fwd; return V.unit([-F[0] * a, 1, -F[2] * a]); };
  // over the hump they lie back like thatch; down the neck they hang in rows, each row over the gaps of the one below
  const up = S.fore.U, near = S.fore.N, wd = S.p.mw || 0, lean = (a) => down(a + wd), leanH = (a) => down(a + Math.max(wd, 0)), flat = V.unit(V.add(V.add(V.mul(N.F, -1), S.fwd, -0.3 - wd * 0.3), [0, 1, 0], 0.35)), J = (a, b, k) => hash(a, b, k) - 0.5;
  for (let i = 0; i < 4; i++) for (const [t, l, w] of [[-4, 20, 8], [22, 21, 8], [46, 19, 8], [70, 17, 7]]) { if (i === 3 && t < 60) continue; const f = -17 + i * 9 + (t > 0 ? 4 : 0); put(g, X(f, 80), V.add(V.mul(up, Math.cos(t * rad)), near, Math.sin(t * rad)), leanH(1.7 - t * 0.012), l + J(i, t, 3) * 4, w, J(i, t, 5) * 0.8, i * 10 + t); }
  for (let j = 0; j < 6; j++) for (let i = 0; i < 5; i++) { const t = 14 + j * 24 + (i & 1) * 12, s = 1 + i * 7.6; if ((!j && i < 4) || (j === 1 && i < 3)) { put(g, N.at(s + 6, 0), V.add(V.mul(up, Math.cos((t - 8) * rad)), near, Math.sin((t - 8) * rad)), flat, 15 + J(i, j, 3) * 4, 8, J(i, j, 5) * 0.5, 940 + j * 10 + i); continue; } put(g, N.at(s, 0), V.add(V.mul(up, Math.cos(t * rad)), near, Math.sin(t * rad)), lean(1 - j * 0.13), 19 + J(i, j, 3) * 6 + (j === 5 ? 3 : 0), 7.6, 0.25 + J(i, j, 5) * 0.8, 300 + j * 10 + i); }
  // the beard of the brisket and the dewlap: long, and hanging
  for (let i = 0; i < 6; i++) { const c = V.mix(X(37, 44), N.at(26, -14), i / 5), d = V.add(V.mul(S.fwd, i & 1 ? 0.1 : 0.7), S.fore.N, 0.9); put(g, V.add(c, S.fore.U, i & 1 ? -2 : 3), d, lean(0.2), 17 + (i % 3) * 3, 7, i & 1 ? 0.3 : -0.3, 900 + i); }
  // the forelock between the horns, falling over the plate
  for (let i = 0; i < 4; i++) { const h = S.head, r = [-6, 6, -1.5, 3][i]; put(hd, h.at(-3 + (i > 1 ? 1 : 0), 0, r * 0.6), V.add(V.mul(h.U, 1), h.N, r * 0.08), V.add(h.F, S.fwd, -wd * 0.5), [11, 12, 17, 14][i], 7, [-0.3, 0.4, -0.2, 0.3][i], 1200 + i); }
  { const t = tailPath(S), u = V.unit(V.sub(t[3], t[2])); for (const [i, a, l, w] of [[0, 0.62, 14, 5], [1, -0.62, 13, 5], [2, 0.2, 21, 5.4], [3, -0.24, 18, 5]]) L.push({ s: V.add(t[3], [0, -1 - i * 0.7, 2]), n: [0.2, -0.3, 0.9], f: V.unit([u[0] - u[1] * a * 0.6, u[1] + u[0] * a * 0.6, 0]), len: l, w, curl: a * -1.3, seed: 1300 + i }); }
  L.sort((a, b) => b.s[1] - a.s[1]);
  for (const q of L) { const x = q.s[0] + OX, y = q.s[1] + OY, nl = q.n[0] * LIGHT[0] + q.n[1] * LIGHT[1] + q.n[2] * LIGHT[2], b = q.seed >= 1302 ? 3 : q.seed >= 1300 ? 2 : q.seed >= 1200 ? 3 : nl > 0.86 ? 4 : nl > 0.5 ? 3 : 2; lock(T, Q, x, y, q.f[0], q.f[1], q.len, q.w, q.s[2] + (q.seed >= 1200 ? 5 : 0), SHAG, b, { curl: q.curl }); }
}

// ---------------------------------------------------------------- what is set on him by hand
// each at a place fixed to the body, laid only where the eye sees that place
function chainLink(T, x, y, u, face, R, o = {}) {
  const n = [-u[1], u[0]], l = o.l ?? 5.4, r = o.r ?? 4;
  for (let j = 0; j < T.h; j++) for (let i = 0; i < T.w; i++) { const dx = i + 0.5 - x, dy = j + 0.5 - y, a = dx * u[0] + dy * u[1], b = dx * n[0] + dy * n[1], c = clamp(a, -(l - r), l - r), d = Math.hypot(a - c, b);
    if (face) { if (d > r + 0.35 || d < r - 1.95) continue; const m = d || 1, v = ((a - c) * u[0] + b * n[0]) / m * LIGHT[0] + ((a - c) * u[1] + b * n[1]) / m * LIGHT[1]; T.d[j * T.w + i] = R[v > 0.3 ? 5 : v > -0.25 ? 4 : 2]; }
    else { const e = clamp(a, -(l - 0.6), l - 0.6); if (Math.hypot(a - e, b) > 1.7) continue; const v = b * (n[0] * LIGHT[0] + n[1] * LIGHT[1]); T.d[j * T.w + i] = R[v > 0.45 ? 5 : v > -0.6 ? 3 : 2]; } }
}
// a chain laid along points: rings on their edge first, the flat ones over them, each with its own line
export function chainAlong(L, pts, R, free = () => true, pitch = 9) {
  const K = []; for (let i = 0; i + 1 < pts.length; i++) K.push([pts[i], pts[i + 1]]); let len = 0; const cum = [0]; for (const [a, b] of K) cum.push((len += Math.hypot(b[0] - a[0], b[1] - a[1])));
  const at = (d) => { let i = 0; while (i < K.length - 1 && cum[i + 1] < d) i++; const t = clamp((d - cum[i]) / (cum[i + 1] - cum[i] || 1)), [a, b] = K[i]; return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2] || 0, b[2] || 0, t)]; }, n = Math.max(1, Math.round(len / pitch));
  for (const f of [0, 1]) for (let i = 0; i < n; i++) { if ((i & 1) === f) continue; const a = at((i / n) * len), b = at(((i + 1) / n) * len), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, m = V.mix(a, b, 0.5), T = new Img(24, 24), x0 = Math.floor(m[0]) - 12, y0 = Math.floor(m[1]) - 12; if (l < pitch * 0.25) continue;
    chainLink(T, m[0] - x0, m[1] - y0, [(b[0] - a[0]) / l, (b[1] - a[1]) / l], f === 0, R, { l: f ? pitch * 0.55 : pitch * 0.76 }); T.outline(INK0); for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) if (T.a(x, y) && free(x0 + x, y0 + y, m[2])) L.px(x0 + x, y0 + y, T.get(x, y)); }
}
function marks(L, Q, S, B, o) {
  const p0 = S.p;
  const h = S.head, X = S.X, R = (q) => [Math.floor(q[0] + OX), Math.floor(q[1] + OY)], on = (x, y, z, sl = 4) => x >= 0 && y >= 0 && x < W && y < H && (!Q.g[y * W + x] || Q.z[y * W + x] < z + sl), px = (x, y, z, c, sl) => { if (on(x, y, z, sl)) L.px(x, y, c); };
  const grid = (rows, q, z, pal, sl) => { const [x0, y0] = R(q), w = rows[0].length; rows.forEach((r, j) => [...r].forEach((ch, i) => { if (pal[ch] !== undefined) px(x0 - (w >> 1) + i, y0 - (rows.length >> 1) + j, z, pal[ch], sl); })); };
  // their lord's mark, burnt into the haunch: a proud scar, its left stroke lit
  if (Math.abs(S.p.pitch - 13 * S.p.flex) < 12) { const q = X(-48, 68, 20); VEE[15].forEach((r, j) => [...r].forEach((ch, i) => { if (ch === '.') return; const [x0, y0] = R(q), x = x0 - 6 + i, y = y0 - 7 + j, k = y * W + x, nm = Q.g[k] && Q.groups[Q.g[k]].name; if (nm !== 'trunk') return; const dim = (Q.v[k] < 0.3 ? 1 : 0) + (S.p.cold || 0); L.px(x, y, BRAND[(ch === '+' ? 4 : ch === '#' ? 3 : 2) - dim]); if (!VEE[15][j + 1] || (VEE[15][j + 1][i] || '.') === '.') L.px(x, y + 1, HIDE[0]); })); }
  // the horns: rings of growth at the root, an iron hoop on the whole one, the split end of the broken one
  for (const far of [0, 1]) { const at = (t) => hornAt(h, far, t), ax = (t) => V.sub(at(t + 0.05), at(t - 0.05)); for (const [t, c] of far ? [[0.5, 1], [0.86, 1], [1.2, 1], [1.52, 2], [1.84, 2]] : [[1.62, 2], [1.96, 2], [2.28, 2]]) ringOn(L, Q, at(t), ax(t), hornW(t), PALE, c, far ? 1 : 0);
    if (far) { const a = at(HB), u = V.unit(ax(HB)), n = [-u[1], u[0]]; for (const [q, l] of [[-4.4, 9], [-2.8, 6], [-0.6, 4], [1.2, 7], [3, 5]]) for (let t = 0; t < l; t++) for (const e of t < l - 2 ? [0, 0.8, 1.5] : [0]) { const x = Math.floor(a[0] + u[0] * (t + 3) + n[0] * (q + e) + OX), y = Math.floor(a[1] + u[1] * (t + 3) + n[1] * (q + e) + OY); px(x, y, a[2], PALE[q < -1 ? 3 : 2]); } }
    else for (const [d, i] of [[-0.14, 1], [-0.08, 4], [-0.03, 5], [0.03, 4], [0.08, 2]]) ringOn(L, Q, at(2.75 + d), ax(2.75 + d), hornW(2.75) + 0.5, IRON, i, 0); }
  // the eye: a slot in the plate, and the coal behind it
  // (0: out; 1: a small steady light in the dark of the slot; 2: he means it). The far socket is empty, and only dark
  { const q0 = h.at(14, 3.4, 9.6), e = R(q0), z = h.at(14, 3.4, 11)[2], lit = p0.eye ?? 1, ink = { k: o.mask === false ? HIDE[0] : IRON[0] };
    const far = h.at(14, 4.6, -8.6); if (h.N[2] < 0.5) grid(['.kkk..', 'kkkkk.', '.kkkkk', '...kk.'], far, far[2] + 3, ink, 5);
    if (lit === 0) grid(['kkk....', '..kkkk.', '.....kk'], q0, z, ink, 9);
    else { grid(['.kkk......', 'kkkkkk....', '.kkkkkkkk.', '..kkkkkkkk', '...kkkkkk.'], q0, z, ink, 9);
      grid(lit > 1 ? ['..........', '..rrr.....', '..raaoor..', '....aowwo.', '.....raar.'] : ['..........', '..........', '....rr....', '....rowr..', '......r...'], q0, z, { r: FL[0], a: FL[1], o: FL[2], w: lit > 1 ? FL[5] : FL[4] }, 9);
      Q.eye = new Set(); for (let j = -3; j < 4; j++) for (let i = -6; i < 7; i++) Q.eye.add((e[1] + j) * W + e[0] + i); } }
  { const [, b, c] = earAt(S, 0); for (let t = 0; t < 1; t += 0.06) { const m = V.mix(b, c, t * 0.8), w = 2.4 * (1 - t * 0.8); for (let k = -w; k <= w; k += 0.5) { const x = Math.floor(m[0] + OX + k * 0.6), y = Math.floor(m[1] + OY + 0.6 + k * 0.4), q = y * W + x; if (Q.g[q] && Q.groups[Q.g[q]].name === 'earN') L.px(x, y, HIDE[k > w - 1 ? 2 : 1]); } } }
  // the ring they led him by
  { const c = h.at(46, -8, 1), z = c[2] + 6; { const d = c[1] + 3.6 + 6.8; if (d > 0) { c[1] -= d; c[0] += Math.min(5, d * 0.7); } } for (let a = 0; a < 360; a += 7) { const x = Math.floor(c[0] + Math.cos(a * rad) * 4.6 + OX), y = Math.floor(c[1] + 3.6 + Math.sin(a * rad) * 5.2 + OY), v = Math.cos(a * rad) * 0.48 - Math.sin(a * rad) * 0.62; for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) if (Math.sin(a * rad) > -0.86) px(x + i, y + j, z, IRON[v > 0.35 ? 6 : v > -0.2 ? 4 : 2], 12); } }
  const hair = new Set(SHAG.map((c) => (typeof c === 'number' ? c : C(c)))), mouth = (x, y) => { const g = Q.g[y * W + x]; return g && /^(jaw|gullet|head|mask)$/.test(Q.groups[g].name) && !hair.has(L.d[y * W + x]); };   // (no teeth in his beard)
  if (S.p.jaw > 8) for (let a = 22; a <= 40; a += 4) { const q = B.jf.at(a, -7.4, 5.4 - Math.max(0, a - 34) * 0.4), [x, y] = R(q); for (const [i, j, c] of [[0, 0, 3], [1, 0, 2], [0, -1, 4], [1, -1, 3], [0, -2, 4]]) if (mouth(x + i, y + j)) px(x + i, y + j, q[2] + 2, FOES_DEAD_RAW.bone[c], 6); }
  // the keel down the plate, and rivets round it
  if (o.mask !== false) { const mg = Q.groups.find((q) => q && q.name === 'mask'); for (const [a, b] of [[17, -3.5], [23, 0.5], [29, 1.6]]) { const q = skinAt(mg, h.at(a, b, 0), h.N), [x, y] = R(q); if (![0, 1, W, W + 1].every((d) => Q.g[y * W + x + d] && Q.groups[Q.g[y * W + x + d]] === mg)) continue; px(x, y, q[2], IRON[5], 7); px(x + 1, y, q[2], IRON[5], 7); px(x, y + 1, q[2], IRON[1], 7); px(x + 1, y + 1, q[2], IRON[1], 7); } }
  // the chain round his throat, from one side of the bar to the other, lying on the hair wherever that is
  if (S.p.loose || S.p.bar && S.p.bar[0] > 20) return;   // (under the bar when that is down)
  const yf = B.yf, g = Q.groups.find((q) => q && q.name === 'trunk'), c = yf.at(9, -30, 2), pts = [yf.at(2, -8, WR + 9)];
  for (const a of [24, 46, 68, 90, 112, 134]) { const d = V.add(V.mul(yf.N, Math.cos(a * rad)), V.add(V.mul(yf.U, -Math.sin(a * rad)), yf.F, 0.18)); pts.push(V.add(skinAt(g, c, d), V.unit(d), 2.5)); }
  chainAlong(L, pts.map((q) => [q[0] + OX, q[1] + OY, q[2]]), IRON, (x, y, z) => on(x, y, z + 5, 8) && Q.q[y * W + x] !== 'fold');
}
// a band round a horn: the near half of a ring about the axis d at q
function ringOn(L, Q, q, d, r, Rm, i, sh = 0, w = 1) { const u = V.unit(d), a = V.unit(V.cross(u, Math.abs(u[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])), b = V.cross(u, a); for (let t = 0; t < 360; t += 5) { const p = V.add(V.add(q, a, Math.cos(t * rad) * r), b, Math.sin(t * rad) * r); if (p[2] < q[2] - 0.5) continue; const x = Math.floor(p[0] + OX), y = Math.floor(p[1] + OY), k = y * W + x; if (!Q.g[k] || Q.z[k] > p[2] + 3 || !Q.groups[Q.g[k]].name.startsWith('horn')) continue; L.px(x, y, Rm[clamp(i - sh, 0, Rm.length - 1)]); } }
// the moon along his back: the top edge of hide and hair where the sky is behind it, in runs and never a lone pixel
function rim(L, Q) {
  const S = L.crop(0, 0, W, H), own = new Set([...HIDE, ...SHAG].map((c) => (typeof c === 'number' ? c : C(c)))), M = new Uint8Array(W * H);
  for (let y = 5; y < H; y++) for (let x = 2; x < W; x++) { const k = y * W + x; if (!S.d[k] || S.d[k - W] || S.d[k - W * 2] || S.d[k - W * 5]) continue; const id = Q.g[k] || Q.g[k + W * 3], nm = id && Q.groups[id].name; if (nm && nm !== 'trunk') continue; if (own.has(S.d[k])) M[k] = 1; }
  for (let y = 5; y < H; y++) for (let x = 2; x < W - 2; x++) { const k = y * W + x; if (!M[k]) continue; const near = (d) => M[k + d] || M[k + d - W] || M[k + d + W]; if (near(1) && near(-1)) L.d[k] = rimC; }
}
// the smear of a blow: a crescent back along the way the thing came, 5 or 6 px at the thing itself and nothing at its
// tail, in its own colours, hard. c: [the middle it curves through, where it ends]
const SMEAR = { horn: [IRON[3], IRON[5], IRON[6]], bone: [PALE[2], PALE[4], PALE[5]], hoof: [HOOF[3], HOOF[5], IRON[5]], iron: [IRON[3], IRON[5], IRON[6]] };
function smear(L, S, q, B) {
  const h = S.head, ft = (l) => { const a = l.pitch * rad; return [l.fet[0] + 6 * Math.cos(a) - 6 * Math.sin(a), l.fet[1] + 6 * Math.sin(a) + 6 * Math.cos(a)]; }, a = { near: () => hornAt(h, 0, 4.7), far: () => hornAt(h, 1, HB - 0.1), hoofN: () => ft(S.fN), hoofF: () => ft(S.fF), hoofB: () => ft(S.bN), hoofBF: () => ft(S.bF), brow: () => h.at(24, 8, 0) }[q.from](), [m, z] = q.c, R = SMEAR[q.R], w0 = q.w || 6;
  const at = (t) => { const u = 1 - t; return [u * u * a[0] + 2 * u * t * m[0] + t * t * z[0], u * u * a[1] + 2 * u * t * m[1] + t * t * z[1]]; }, n = 90, P = Array.from({ length: n + 1 }, (_, i) => at(i / n)), out = new Map();
  const wd = P.map((_, i) => { const t = i / n; return w0 * Math.pow(1 - t, 0.7) * Math.min(1, 0.6 + t * 6); }), xs = P.map((q) => q[0]), ys = P.map((q) => q[1]);
  for (let y = Math.floor(Math.min(...ys) - 6); y <= Math.max(...ys) + 6; y++) for (let x = Math.floor(Math.min(...xs) - 6); x <= Math.max(...xs) + 6; x++) { let m = 1e9, bi = 0; for (let i = 0; i <= n; i++) { const d = (x + 0.5 - xs[i]) ** 2 + (y + 0.5 - ys[i]) ** 2; if (d < m) { m = d; bi = i; } } const d = Math.sqrt(m), w = wd[bi]; if (d > w / 2 || w < 1.2 || (bi === 0 && d > 1.5)) continue;
    const e = P[Math.min(n, bi + 1)], b = P[Math.max(0, bi - 1)], g = ((x + 0.5 - xs[bi]) * -(e[1] - b[1]) + (y + 0.5 - ys[bi]) * (e[0] - b[0])) * (q.up ? -1 : 1), X = x + OX, Y = y + OY; if (X < 0 || Y < 0 || X >= W || Y > OY) continue; out.set(Y * W + X, bi / n > 0.6 ? 0 : g > 0 ? 2 : 1); }
  for (const [k, c] of out) if (!L.d[k]) L.d[k] = typeof R[c] === 'number' ? R[c] : C(R[c]);
}
// ---------------------------------------------------------------- a picture of him
export function still(kind = 'idle', o = {}) {
  const p = typeof kind === 'string' ? POSES[kind] : kind, B = o.B || build(p, o), { S, G } = B, F = new Frame(W, H, OX, OY), Q = (o.Q || new Pic().cast(G).shade()).broad(3).tidy(2); for (const [l, far] of [[S.fF, 1], [S.bF, 1], [S.fN, 0], [S.bN, 0]]) hoof(Q, l, S, far); if (!p.loose) wheel(Q, B.yf, p.wh); Q.seams();
  const L = F.img; Q.bake(L); if (o.plain !== true) pelt(L, Q, S);
  if (o.rim !== false) rim(L, Q); marks(L, Q, S, B, o); clipBelow(L, OY + 1); F.finish(); settle(L, Q.eye); if (p.sm && o.smear !== false) for (const q of p.sm) smear(L, S, q, B);
  const yf = B.yf, m = V.mix(S.fN.knee, S.fN.fet, 0.56); return { F, S, Q, A: { trace: p.bar ? B.bf.at(0, -7, -YF + 17) : yf.at(0, -3, YN), traceF: yf.at(-2, -8, -YF + 20), rag: yf.at(13, -60, 6), shk: V.add(m, [-7, 1, 0]) } };
}
// what hangs from him and moves by its own weight in play (never baked into him): the trace-chain he drags, the stub of
// the other on the far end of the bar, the broken shackle, and a rag of the war banner caught in the throat chain.
// rope(n, seg, x, y, floor) settles n nodes; here only so a still can be judged with them on
export const RAG = { w: [9, 11, 12, 12, 11, 12, 11, 10, 9], seg: 3.6, ramp: BRAND.slice(0, 4) };
export function live(s, rope) {
  const I = new Img(W, H), D = s.F.img, A = s.A, go = (N) => N.map((q) => [q.x + OX, q.y + OY]), all = () => true;
  chainAlong(I, go(rope(20, 8, A.traceF[0], A.traceF[1], -2)), IRON.slice(0, 6), all, 8); I.blit(D, 0, 0);
  { const N = rope(RAG.w.length, RAG.seg, A.rag[0], A.rag[1], -2), T = new Img(W, H), n = N.length; for (let i = 0; i + 1 < n; i++) for (let t = 0; t < 1; t += 0.2) { const y = lerp(N[i].y, N[i + 1].y, t) + OY, x = lerp(N[i].x, N[i + 1].x, t) + OX + Math.sin((i + t) * 0.7) * 1.2, k = (i + t) / (n - 1), w = lerp(RAG.w[i], RAG.w[i + 1], t); for (let j = -w / 2; j < w / 2; j++) { const u = j / w + 0.5; if (k > 0.62 && Math.abs(u - 0.58) < (k - 0.62) * 0.62) continue; if (k > 0.86 && u < 0.3) continue; const f = Math.sin(u * 8.6 + (i + t) * 0.16); T.px(Math.floor(x + j), Math.floor(y), RAG.ramp[k < 0.1 ? 0 : f > 0.5 ? 3 : f > -0.35 ? 2 : 1]); } } T.outline(INK0); I.blit(T, 0, 0); }
  chainAlong(I, go(rope(3, 6, A.shk[0], A.shk[1], -2)), IRON, all, 7); chainAlong(I, go(rope(5, 7, A.trace[0], A.trace[1], -2)), IRON, all, 8);
  return I;
}
// ---------------------------------------------------------------- the moves
// where the near horn's tip, the far one's broken end, the muzzle and the feet stand in a pose (from his feet)
export function tips(p) { const S = solve(p), h = S.head, r = (q) => [q[0], q[1]]; return { near: r(hornAt(h, 0, 5)), far: r(hornAt(h, 1, HB)), snout: r(h.at(44, 0, 3)), mouth: r(h.at(40, -8, 3)), feet: ['fN', 'fF', 'bN', 'bF'].map((k) => [S[k].fet[0] + 2.5, S[k].fet[1] + 10]) }; }
const mixP = (a, b, t) => { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const u = a[k] ?? b[k], v = b[k] ?? a[k]; o[k] = Array.isArray(u) ? (typeof u[0] === 'number' ? u.map((q, i) => lerp(q, v[i] ?? q, t)) : t < 0.5 ? a[k] : b[k]) : typeof u === 'number' ? lerp(u, v, t) : t < 0.5 ? a[k] : b[k]; } return o; };
const low = (p) => { const S = solve(p), h = S.head, j = jawFrame(S); let m = -1e3; for (const q of [h.at(44, -7, 4), h.at(44, 5, 4), h.at(34, 9, 5), h.at(18, 12, 6), h.at(8, 14, 6), h.at(-6, 11, 6), j.at(44, -14, 4), j.at(30, -16, 4)]) m = Math.max(m, q[1]); return m; };
// a hoof that is meant to be on the flags is on them: drawn in under the shoulder till the leg reaches, and if that will not do he sinks
const plant = (p) => { for (const k of ['fN', 'fF', 'bN', 'bF']) { if (p[k][1] !== 0) continue; p[k] = p[k].slice(); for (let i = 0; i < 26; i++) { const S = solve(p), l = S[k]; if (l.fet[1] + 10 > -0.7) break; if (i < 12) p[k][0] += Math.sign(l.top[0] - p[k][0]) || 0; else p.b = [p.b[0], p.b[1] - 0.6]; } } return p; };
// a foreleg folded under him: the knee on the flags as far before the elbow as the forearm lets it, the shin lying back from it, the hoof behind
const fold = (p, k) => { for (let i = 0; i < 14 && solve(p)[k].top[1] > (k === 'fN' ? -10 : -8); i++) p.el = [(p.el || [0, 0])[0], (p.el || [0, 0])[1] + 1]; const e = solve(p)[k].top, h = Math.max(0, -e[1] - 7.5), kx = e[0] + Math.sqrt(Math.max(9, 21.5 * 21.5 - h * h)) * 0.94; p[k] = [kx - 20 + 2.5, -3.5, 84]; };
const off = (q) => { const p = plant(P(q)); for (let i = 0; i < 90 && low(p) > -(p.clear ?? 1); i++) { if (p.clear && p.nk < -4) p.hd -= 1; else p.nk -= 1; } for (const k of p.folds || []) fold(p, k); return p; };
const REST = { b: [-3, 65.6], pitch: -4, flex: 0.4, nk: 34, hd: 82, hr: 0, hy: 8, ny: 6, jaw: 0, ear: 0, yaw: 24 };
// the last keys of a blow bring him home: q, and t of the way to how he stands
const home = (q, t) => { const p = P(q), o = { ...q }; for (const k of Object.keys(REST)) o[k] = Array.isArray(REST[k]) ? p[k].map((v, i) => lerp(v, REST[k][i], t)) : lerp(p[k], REST[k], t); return o; };
const HOME = { b: [-4, 64.6], pitch: -2.6, flex: 0.4, nk: 32, hd: 79, jaw: 1, ear: 1, tail: [0.8, 0.06], mw: -0.08 };
const homing = (K, w) => K.map((q, i) => { const t = w[i - (K.length - w.length)]; return t === 1 ? HOME : t ? home(q, t) : q; });
const clip = (dur, poses, loop = false, x = {}) => ({ dur, poses: poses.map(off), loop, ...x });

// at rest he stands over his feet with the horns at the man, and only breathes; then the head comes up, all at once, and
// looks at him; and goes down again
const IDLE = [
  { breath: 0, tail: [0, 0] }, { breath: 0.9, b: [-3, 65.6], nk: 34.6, hd: 82.6, tail: [0.4, 0] }, { breath: 1.8, b: [-3, 65.2], nk: 35.4, hd: 83.4, tail: [0.8, 0], mw: 0.04 }, { breath: 0.9, b: [-3, 65.6], nk: 34.6, hd: 82.6, tail: [0.4, 0] },
  { breath: 2, b: [-5, 64], pitch: -5, nk: 18, ny: 14, hd: 72, hy: 14, hr: -9, ear: 5, yr: 8, tail: [-1.6, 0.14], mw: -0.35, eye: 2 }, { breath: 1.4, b: [-4, 65], nk: 26, ny: 12, hd: 78, hy: 12, hr: -5, ear: 4, yr: 15, tail: [1, 0.05], mw: 0.2, eye: 2 },
];
// the walk: four beats, each hoof set down on its own (near hind, near fore, far hind, far fore), six keys on the ground
// going back five px a key as he goes five forward, two in the air
const STEP = (i, off, x0, lift = 9) => { const f = (((i - off) % 8) + 8) % 8; return f <= 5 ? [x0 + 12.5 - 5 * f, 0, 0] : f === 6 ? [x0 - 3, lift, 26] : [x0 + 11, lift * 0.75, -6]; };
const WALK = Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2, dip = Math.cos(a * 2); return { b: [-3 + Math.sin(a) * 0.8, 65.4 - dip * 0.8], pitch: -4 + Math.sin(a * 2 + 0.6) * 1.3, flex: 0.4 + Math.cos(a) * 0.12, nk: 34.5 + Math.cos(a * 2 - 0.9) * 2.4, hd: 82.5 + Math.cos(a * 2 - 1.6) * 3, hr: Math.sin(a) * 2.4, yr: 12 + Math.sin(a) * 1.8, mw: 0.12 + Math.sin(a * 2 - 1) * 0.1, tail: [Math.sin(a - 0.7) * 2.2, 0.03], ear: 1 + Math.sin(a * 2) * 1, breath: 0.5 + Math.sin(a) * 0.4,
  bN: STEP(i, 0, -63), fN: STEP(i, 2, 15), bF: STEP(i, 4, -37), fF: STEP(i, 6, 43) }; });
// the tell of the charge: the forefoot comes up, reaches, rakes; again; then he sinks on his quarters with his head down
const PAW = [
  { b: [-10, 66], nk: 28, hd: 72, fN: [20, 17, 44], tail: [1, 0.12], jaw: 3, mw: 0.1 }, { b: [-11, 64], pitch: 2, nk: 33, hd: 78, fN: [30, 7, 10], tail: [2, 0.2], mw: 0.2 },
  { b: [-12, 62], pitch: 4, nk: 37, hd: 84, fN: [1, 0, 30], tail: [-1, 0.24], jaw: 5, mw: 0.26 }, { b: [-12, 62.5], pitch: 3, nk: 36, hd: 83, fN: [29, 10, 16], tail: [2, 0.26], mw: 0.2 },
  { b: [-14, 60], pitch: 6, nk: 41, hd: 90, fN: [-1, 0, 32], tail: [-2, 0.32], jaw: 6, mw: 0.3 }, { b: [-21, 55], pitch: 10, flex: 0.5, nk: 40, hd: 96, hy: 12, fN: [22, 0, 0], fF: [46, 0, 0], bN: [-66, 0, 6], bF: [-40, 0, 6], tail: [1, 0.5], jaw: 8, ear: 4, breath: 1.4, mw: 0.42 },
];
// the charge: gathered under himself, the hind legs drive, the whole length of him in the air, the forefeet catch it
const CH = { nk: 40, hd: 98, ny: 8, hy: 16, jaw: 6, ear: 5, yr: 9 };
const GAL = [
  { ...CH, b: [-21, 66], pitch: 2, flex: 0.9, fN: [17, 26, 60], fF: [35, 18, 50], bN: [-43, 0, 0], bF: [-25, 0, -8], tail: [0, 0.9], mw: 0.7 },
  { ...CH, b: [-21, 65.5], pitch: -4, flex: 0.35, nk: 43, fN: [31, 26, 40], fF: [51, 22, 20], bN: [-59, 0, 8], bF: [-41, 0, 0], tail: [1, 1], mw: 0.95 },
  { ...CH, b: [-17, 66.5], pitch: -5, flex: -0.3, nk: 44, fN: [43, 16, 10], fF: [65, 13, 0], bN: [-78, 4, 42], bF: [-58, 0, 12], tail: [2, 1.05], mw: 1.15 },
  { ...CH, b: [-15, 68], pitch: 0, flex: -0.6, nk: 41, fN: [47, 5, -8], fF: [59, 0, 0], bN: [-105, 16, 66], bF: [-91, 13, 60], tail: [1, 1.1], mw: 1.2 },
  { ...CH, b: [-16, 67], pitch: 6, flex: -0.25, nk: 36, hd: 95, fN: [31, 0, 0], fF: [43, 0, 0], bN: [-101, 28, 80], bF: [-85, 24, 74], tail: [0, 0.95], mw: 0.95 },
  { ...CH, b: [-18, 66], pitch: 8, flex: 0.3, nk: 34, hd: 94, fN: [15, 0, 0], fF: [26, 3, 32], bN: [-79, 26, 70], bF: [-63, 20, 60], tail: [-1, 0.85], mw: 0.75 },
  { ...CH, b: [-20, 66], pitch: 7, flex: 0.8, nk: 35, hd: 95, fN: [-1, 0, 14], fF: [11, 18, 60], bN: [-57, 17, 44], bF: [-41, 12, 30], tail: [-1, 0.8], mw: 0.6 },
  { ...CH, b: [-21, 66], pitch: 5, flex: 1.05, nk: 37, hd: 97, fN: [1, 20, 70], fF: [19, 24, 64], bN: [-29, 5, 4], bF: [-14, 7, -10], tail: [-1, 0.85], mw: 0.6 },
];
// the skid: sat back on his hocks, both forelegs out stiff before him
const SKID = [
  { b: [-20, 58], pitch: -11, flex: 0.5, nk: 12, hd: 58, fN: [40, 0, -10], fF: [66, 0, -10], bN: [-42, 0, 0], bF: [-20, 0, 0], jaw: 14, ear: 4, tail: [4, 0.5], mw: -0.6 },
  { b: [-14, 63], pitch: -5, flex: 0.25, nk: 26, hd: 72, fN: [26, 0, 0], fF: [54, 0, 0], bN: [-52, 0, 0], bF: [-28, 0, 0], jaw: 5, ear: 2, tail: [2, 0.2], mw: -0.2 },
];
// the wall: the skull stops and the rest of him does not; he is thrown back up off it; he comes down on his knees; he stands, and does not know where he is
const CRASH = [
  { b: [-16, 72], pitch: 17, flex: 1.5, nk: 12, hd: 88, ny: 4, hy: 10, fN: [28, 2, 30], fF: [46, 0, 24], bN: [-74, 34, 62], bF: [-56, 28, 54], jaw: 18, ear: -4, tail: [-1, 1.2], yr: 22, yy: 16, mw: -1.1, wh: 32 },
  { b: [-20, 77], pitch: -25, flex: -0.3, nk: -14, hd: 22, hr: -14, fN: [30, 34, 30], fF: [58, 28, 10], bN: [-60, 0, 0], bF: [-30, 0, 0], jaw: 26, ear: 5, tail: [-3, 0.5], yr: 2, yy: 0, mw: 0.9, wh: 52 },
  { b: [-13, 50], pitch: 18, flex: 0.5, clear: 6, nk: 44, hd: 86, hr: 10, fN: [2, 3, 70], fF: [38, 0, 10], bN: [-66, 0, 0], bF: [-34, 0, 0], jaw: 16, ear: -2, tail: [3, 0], yr: 20, mw: -0.5, wh: 72 },
  { b: [-11, 58], pitch: 9, flex: 0.2, clear: 6, nk: 47, hd: 92, hr: 13, hy: 14, fN: [4, 0, 0], fF: [54, 0, 0], bN: [-70, 0, 0], bF: [-26, 0, 0], jaw: 11, ear: -3, tail: [0, 0], yr: 15, mw: 0.1, wh: 88 },
];
// dazed: legs apart, the head hanging and going round
const DZ = { clear: 6, b: [-11, 58.5], pitch: 9, flex: 0.2, fN: [4, 0, 0], fF: [54, 0, 0], bN: [-70, 0, 0], bF: [-26, 0, 0], ear: -3, wh: 88 };
const DAZE = [{ ...DZ, nk: 47, hd: 92, hr: 13, hy: 14, jaw: 11, yr: 15, tail: [0, 0] }, { ...DZ, b: [-12, 57.6], nk: 50, hd: 97, hr: 3, hy: 24, jaw: 14, yr: 17, tail: [1, 0], breath: 1.2 }, { ...DZ, b: [-11, 57], nk: 49, hd: 95, hr: -11, hy: 16, jaw: 12, yr: 14, tail: [0, 0], breath: 1.6 }, { ...DZ, b: [-10, 58], nk: 45, hd: 90, hr: -3, hy: 5, jaw: 9, yr: 12, tail: [-1, 0], breath: 0.8 }];
// the toss: the head goes down between his knees and the horns come up through everything before him
const TOSS = [
  { b: [-9, 63], pitch: 5, nk: 36, hd: 84, jaw: 4, tail: [1, 0.1], mw: 0.1 }, { clear: 4, b: [-14, 57], pitch: 12, flex: 0.4, nk: 50, hd: 108, jaw: 6, ear: 3, tail: [2, 0.24], bN: [-66, 0, 0], mw: 0.2 },
  { clear: 4, b: [-18, 56], pitch: 13, flex: 0.7, nk: 55, hd: 112, hy: 12, jaw: 8, ear: 5, tail: [3, 0.45], bN: [-67, 0, 4], bF: [-40, 0, 4], breath: 1.5, mw: 0.3 },
  { b: [-6, 61], pitch: 4, nk: 30, hd: 88, hy: 10, jaw: 12, ear: 4, tail: [0, 0.5], mw: 0.8, sm: [{ from: 'near', c: [[108, -44], [90, -26]], R: 'horn' }, { from: 'far', c: [[122, -38], [106, -20]], R: 'bone' }] },
  { b: [-3, 65], pitch: -4, flex: -0.2, nk: 20, hd: 46, hy: 10, jaw: 20, ear: 5, tail: [-2, 0.7], fN: [18, 0, 0], fF: [48, 0, 0], mw: 1.1, sm: [{ from: 'near', c: [[106, -106], [104, -50]], R: 'horn' }, { from: 'far', c: [[126, -76], [120, -30]], R: 'bone' }] },
  { b: [-6, 67], pitch: -8, flex: -0.1, nk: 24, hd: 33, hy: 10, jaw: 24, ear: 5, tail: [-3, 0.6], fN: [18, 5, 26], fF: [48, 3, 14], mw: 0.7 },
  { b: [-6, 65], pitch: -1, nk: 20, hd: 52, jaw: 12, ear: 2, tail: [2, 0.25], mw: -0.3 }, { b: [-6, 66], pitch: 2, nk: 22, hd: 62, jaw: 5, tail: [2, 0.1], mw: -0.25 }, { b: [-6, 67], pitch: 1, nk: 24, hd: 66, jaw: 1, tail: [0, 0], mw: 0 },
];
// the rear: he gathers, goes up on his hocks and stands there; the forefeet and the horns strike what is over him; then all of him comes down
const REAR = [
  { b: [-14, 58], pitch: 7, flex: 0.7, nk: 30, hd: 72, bN: [-58, 0, 0], bF: [-30, 0, 0], jaw: 4, tail: [1, 0.2], mw: 0.1 },
  { b: [-20, 72], pitch: -20, flex: 0.35, nk: 18, hd: 58, fN: [28, 24, 40], fF: [52, 32, 30], bN: [-62, 0, 0], bF: [-30, 0, 0], jaw: 8, ear: 2, tail: [2, 0.4], mw: 0.3 },
  { b: [-26, 80], pitch: -37, flex: 0.25, nk: 14, hd: 50, fN: [28, 46, 48], fF: [48, 56, 40], bN: [-66, 0, 0], bF: [-28, 0, 0], jaw: 13, ear: 3, tail: [1, 0.6], mw: 0.3 },
  { b: [-30, 81], yaw: 26, pitch: -45, flex: 0.3, nk: 24, hd: 56, fN: [22, 52, 62], fF: [40, 62, 56], bN: [-67, 0, 0], bF: [-29, 0, 0], jaw: 18, ear: 4, tail: [0, 0.75], breath: 1.6, mw: 0.1 },
  { b: [-26, 80], yaw: 26, pitch: -49, flex: -0.1, nk: 25, hd: 60, fN: [40, 96, -20], fF: [56, 84, 10], bN: [-66, 0, 4], bF: [-28, 0, 4], jaw: 26, ear: 5, tail: [-2, 0.9], mw: -0.4 },
  { b: [-14, 78], pitch: -24, flex: 0.1, nk: 34, hd: 74, fN: [46, 44, 20], fF: [66, 40, 16], bN: [-64, 0, 10], bF: [-32, 0, 10], jaw: 20, ear: 5, tail: [-2, 1], mw: 1.1, sm: [{ from: 'near', c: [[78, -164], [60, -178]], R: 'horn' }, { from: 'far', c: [[98, -150], [76, -170]], R: 'bone' }] },
  { b: [-6, 59], pitch: 6, flex: 0.8, nk: 8, hd: 66, fN: [48, 0, 0], fF: [74, 0, 0], bN: [-58, 9, 30], bF: [-34, 6, 24], jaw: 16, ear: -2, tail: [3, 1.1], yr: 18, mw: 1.3, sm: [{ from: 'hoofF', c: [[104, -34], [100, -80]], R: 'hoof', w: 7 }, { from: 'far', c: [[130, -98], [118, -118]], R: 'bone' }, { from: 'near', c: [[110, -118], [94, -132]], R: 'horn' }] },
  { b: [-8, 53], pitch: 10, flex: 0.8, nk: 24, hd: 80, fN: [48, 0, 0], fF: [74, 0, 0], bN: [-62, 0, 0], bF: [-34, 0, 0], jaw: 12, ear: -1, tail: [3, 0.4], yr: 20, mw: -0.5 },
  { b: [-7, 58], pitch: 9, flex: 0.4, nk: 30, hd: 80, fN: [40, 0, 0], fF: [66, 0, 0], jaw: 7, tail: [-1, 0.15], yr: 14, mw: -0.2 }, { b: [-6, 64], pitch: 4, nk: 28, hd: 70, fN: [20, 4, 10], fF: [48, 0, 0], jaw: 3, tail: [1, 0.05] }, { b: [-6, 66.6], pitch: 1, nk: 23, hd: 65, jaw: 1, tail: [0, 0] },
];
// the kick: he looks back along his flank, puts his weight on the forehand, and both hind hooves go out behind
const KICK = [
  { b: [-8, 66], yaw: 30, nk: 10, ny: 34, hd: 56, hy: 34, ear: -4, tail: [-2, 0.2], mw: 0 }, { b: [-2, 62], pitch: 8, flex: 0.7, nk: 24, ny: 24, hd: 62, hy: 26, ear: -5, bN: [-48, 0, 10], bF: [-24, 0, 10], tail: [-3, 0.4], jaw: 5 },
  { b: [2, 64], pitch: 15, flex: 1.3, nk: 30, ny: 14, hd: 70, hy: 20, ear: -5, fN: [18, 0, 0], fF: [46, 0, 0], bN: [-40, 16, 40], bF: [-20, 20, 40], tail: [-2, 0.8], jaw: 8 },
  { b: [-4, 70], pitch: 20, flex: -0.2, nk: 34, hd: 80, ear: -5, fN: [20, 0, 0], fF: [46, 0, 0], bN: [-94, 34, 74], bF: [-74, 44, 78], tail: [2, 1.1], jaw: 14, mw: -0.5, sm: [{ from: 'hoofB', c: [[-70, -14], [-44, -14]], R: 'hoof' }] },
  { b: [-14, 73], pitch: 23, flex: -0.7, nk: 36, hd: 84, ear: -5, fN: [18, 0, 0], fF: [44, 0, 0], bN: [-113, 42, 92], bF: [-106, 60, 98], tail: [4, 1.2], jaw: 18, mw: -0.8, sm: [{ from: 'hoofB', c: [[-86, -24], [-56, -10]], R: 'hoof' }, { from: 'hoofBF', c: [[-82, -50], [-56, -34]], R: 'hoof' }] },
  { b: [-7, 71], pitch: 20, flex: -0.4, nk: 34, hd: 80, ear: -4, fN: [18, 0, 0], fF: [44, 0, 0], bN: [-106, 36, 84], bF: [-96, 50, 88], tail: [1, 0.9], jaw: 13, mw: -0.2 },
  { b: [-6, 63], pitch: 5, flex: 0.6, nk: 28, hd: 70, fN: [16, 0, 0], fF: [44, 0, 0], bN: [-56, 0, 0], bF: [-32, 0, 0], tail: [3, 0.5], jaw: 6, yr: 16, mw: -0.3 }, { b: [-6, 66], pitch: 2, nk: 22, hd: 62, jaw: 5, tail: [2, 0.1], mw: -0.25 }, { b: [-6, 67], nk: 23, hd: 65, tail: [-1, 0] },
];

// the turn: the forehand comes up and he swings on his hocks, full face to the eye in the middle of it (the game mirrors
// him between the third key and the fourth, his hind feet staying where they are)
const TURN = [
  { b: [-10, 64], pitch: 4, flex: 0.5, nk: 20, ny: 14, hd: 66, hy: 20, bN: [-60, 0, 0], bF: [-34, 0, 0], tail: [2, 0.2], mw: 0.1 },
  { b: [-24, 72], yaw: 46, pitch: -13, nk: 16, ny: 16, hd: 62, hy: 14, fN: [2, 14, 40], fF: [36, 18, 40], bN: [-60, 0, 0], bF: [-40, 0, 0], tail: [4, 0.4], jaw: 7, ear: 3, mw: 0.5 },
  { b: [-42, 74], yaw: 72, pitch: -15, nk: 16, ny: 8, hd: 62, hy: 8, fN: [-24, 16, 30], fF: [0, 20, 30], bN: [-58, 0, 0], bF: [-46, 0, 0], tail: [6, 0.5], jaw: 10, ear: 4, mw: 0.4 },
  { b: [-36, 72], yaw: 58, pitch: -11, nk: 22, ny: 0, hd: 68, hy: 2, fN: [-6, 12, 20], fF: [18, 14, 20], bN: [-60, 0, 0], bF: [-44, 0, 0], tail: [-5, 0.4], jaw: 8, ear: 3, mw: -0.5 },
  { b: [-16, 64], yaw: 34, pitch: 4, flex: 0.4, nk: 28, hd: 70, fN: [6, 0, 0], fF: [34, 0, 0], bN: [-61, 0, 0], bF: [-38, 0, 0], tail: [-3, 0.2], jaw: 3, yr: 17, mw: -0.5 },
];
// the lash: he puts his neck under the bar and hauls the long chain round; low, his head is at the flags; high, over his back
const LASHLO = [
  TOSS[0], { b: [-20, 56], yaw: 34, pitch: 10, flex: 0.6, nk: 50, hd: 100, hy: 4, jaw: 5, ear: 3, bN: [-68, 0, 0], tail: [3, 0.3], yy: -16, yr: 22, mw: 0.2 },
  { b: [-24, 54], yaw: 37, pitch: 12, flex: 0.8, nk: 53, hd: 104, hy: 0, jaw: 8, ear: 5, bN: [-70, 0, 0], bF: [-42, 0, 0], tail: [4, 0.5], breath: 1.6, yy: -26, yr: 26, mw: 0.3 },
  { b: [6, 60], yaw: 16, pitch: 8, flex: -0.4, nk: 32, hd: 84, hy: 16, jaw: 14, ear: 4, fN: [22, 0, 0], fF: [56, 0, 0], bN: [-66, 0, 24], bF: [-38, 0, 24], tail: [-4, 0.8], yy: 26, yr: 4, mw: 1.1 },
  { b: [7, 62], yaw: 14, pitch: 6, flex: -0.3, nk: 28, hd: 76, hy: 18, jaw: 10, ear: 2, fN: [22, 0, 0], fF: [56, 0, 0], bN: [-64, 0, 14], bF: [-36, 0, 14], tail: [-3, 0.4], yy: 30, yr: 8, mw: 0.2 }, { b: [-2, 65], yaw: 20, pitch: 2, nk: 25, hd: 68, jaw: 3, fN: [18, 0, 0], fF: [48, 0, 0], tail: [1, 0.1], yy: 14, mw: -0.3 },
];
const LASHHI = [
  { b: [-9, 68], pitch: -4, nk: 8, hd: 50, yaw: 26, tail: [1, 0.1], yy: 2 }, { b: [-16, 71], yaw: 34, pitch: -13, nk: -8, hd: 34, hy: 4, jaw: 6, ear: 3, fN: [18, 6, 20], bN: [-66, 0, 0], tail: [3, 0.3], yy: -16, yr: 2, mw: 0.2 },
  { b: [-20, 72], yaw: 37, pitch: -17, nk: -12, hd: 30, hy: 0, jaw: 9, ear: 5, fN: [18, 14, 30], fF: [42, 5, 20], bN: [-68, 0, 0], bF: [-40, 0, 0], tail: [4, 0.5], breath: 1.6, yy: -26, yr: -4, mw: 0.3 },
  { b: [4, 66], yaw: 16, pitch: 4, flex: -0.4, nk: 20, hd: 72, hy: 16, jaw: 14, ear: 4, fN: [22, 0, 0], fF: [56, 0, 0], bN: [-66, 0, 24], bF: [-38, 0, 24], tail: [-4, 0.8], yy: 26, yr: 16, mw: 1.1 },
  LASHLO[4], LASHLO[5],
];
// the fire: he draws it in with his head up (his eye and brow under a phone's life bar), holds it, and pours it out along the flags
const FIRE = [
  { b: [-14, 65], pitch: -4, nk: 20, hd: 62, breath: 2.2, jaw: 9, ear: 2, tail: [1, 0.2], mw: 0.1 }, { b: [-20, 61], pitch: -6, flex: 0.3, nk: 16, hd: 54, breath: 4, jaw: 2, ear: 5, fN: [16, 4, 14], bN: [-66, 0, 0], bF: [-40, 0, 0], tail: [2, 0.5], mw: 0.2 },
  { b: [-2, 58], pitch: 12, flex: 0.2, nk: 40, hd: 66, breath: 1, jaw: 32, ear: 4, fN: [22, 0, 0], fF: [54, 0, 0], tail: [-2, 0.8], mw: 0.9 }, { b: [-3, 57], pitch: 12, flex: 0.3, nk: 41, hd: 64, breath: 0.2, jaw: 34, ear: 5, fN: [22, 0, 0], fF: [54, 0, 0], tail: [0, 0.6], mw: 0.5 },
  { b: [-6, 63], pitch: 5, nk: 30, hd: 68, breath: 0, jaw: 10, tail: [1, 0.1], mw: -0.2 },
];
// the mask comes off: twice he beats his face on the flags, then wrenches his head up out of it, and bellows
const BREAK = [
  { b: [-10, 70], pitch: -9, nk: -6, hd: 36, jaw: 10, ear: 4, fN: [18, 5, 14], tail: [2, 0.4], breath: 1.4, mw: 0.1 }, { b: [-5, 52], pitch: 17, flex: 0.5, nk: 47, hd: 98, jaw: 6, ear: -4, fN: [30, 0, 0], fF: [56, 0, 0], tail: [-3, 0.8], yr: 20, mw: 1, sm: [{ from: 'near', c: [[120, -108], [88, -146]], R: 'horn' }, { from: 'far', c: [[140, -92], [116, -130]], R: 'bone' }] },
  { b: [-10, 69], pitch: -8, nk: -2, hd: 40, hr: 12, jaw: 14, ear: 4, fN: [18, 4, 14], tail: [3, 0.5], breath: 1.6, mw: -0.4, wh: 32 }, { b: [-4, 50], pitch: 19, flex: 0.6, nk: 48, hd: 100, hr: -10, jaw: 10, ear: -4, fN: [30, 0, 0], fF: [56, 0, 0], tail: [-3, 0.9], yr: 24, mw: 1.1, wh: 32, sm: [{ from: 'near', c: [[130, -104], [92, -140]], R: 'horn' }, { from: 'far', c: [[142, -88], [118, -126]], R: 'bone' }] },
  { b: [-12, 62], pitch: 4, nk: 26, ny: 18, hd: 70, hy: 24, hr: 24, jaw: 16, ear: -2, tail: [2, 0.4], mw: 0.2, wh: 32 }, { b: [-15, 72], pitch: -14, nk: -14, ny: 10, hd: 26, hr: -16, jaw: 22, ear: 5, fN: [18, 14, 26], fF: [44, 8, 20], tail: [-3, 0.9], mw: 0.9, wh: 52 },
  { b: [-11, 66], pitch: -7, flex: -0.2, nk: -2, hd: 30, jaw: 36, ear: 6, fN: [20, 0, 0], fF: [52, 0, 0], bN: [-66, 0, 0], tail: [0, 1], breath: 1.6, mw: 0.7, wh: 52 }, { b: [-10, 65], pitch: -5, flex: -0.2, nk: 3, hd: 34, hr: 5, jaw: 34, ear: 5, fN: [20, 0, 0], fF: [52, 0, 0], bN: [-66, 0, 0], tail: [2, 0.9], breath: 0.8, mw: 0.35, wh: 52 },
  { b: [-8, 64], pitch: 2, nk: 24, hd: 66, jaw: 12, ear: 2, tail: [1, 0.3], breath: 0.3, mw: -0.3, wh: 52 },
];
// he is hurt: a flinch through the whole of him
const HURT = [{ b: [-13, 64], pitch: -6, flex: 0.5, nk: 2, ny: 16, hd: 48, hr: -12, jaw: 16, ear: -5, fN: [12, 0, 0], tail: [-3, 0.6], yr: 6, mw: 0.8 }, { b: [-10, 62], pitch: 5, flex: 0.3, nk: 34, hd: 78, hr: 8, jaw: 8, ear: -3, tail: [3, 0.2], yr: 18, mw: -0.5 }, { b: [-7, 66], pitch: 1, nk: 25, hd: 67, jaw: 2, tail: [0, 0], mw: -0.1 }];
// the round: he takes the strain, and winds himself against it a tooth at a time (three); then the bar goes round, and he with it
const RD = { bN: [-62, 0, 0], bF: [-36, 0, 0], ear: 3 };
const RA = { ...RD, b: [-10, 61], yaw: 18, pitch: 6, flex: 0.3, nk: 32, hd: 78, hy: 14, jaw: 4, yy: -8, yr: 14, tail: [1, 0.2], mw: 0.1 }, RB = { ...RD, b: [-13, 57], yaw: 11, pitch: 8, flex: 0.5, nk: 37, hd: 84, hy: 20, jaw: 7, yy: -24, yr: 16, tail: [2, 0.35], mw: 0.2, breath: 1 }, RC = { ...RD, b: [-16, 53], yaw: 4, pitch: 10, flex: 0.8, nk: 42, hd: 90, hy: 26, jaw: 10, ear: 5, yy: -40, yr: 18, tail: [3, 0.55], mw: 0.35, breath: 1.8 };
const jolt = (q, w, k) => ({ ...q, b: [q.b[0] - 2, q.b[1] - 3], yr: q.yr + 7, yy: q.yy + 9, nk: q.nk + 3, hr: 7 * k, jaw: q.jaw + 5, wh: w - 22, mw: -0.3, tail: [q.tail[0] - 3 * k, q.tail[1] + 0.2] });
const ROUND = [
  jolt(RA, 52, 1), { ...RA, wh: 52 }, jolt(RB, 92, -1), { ...RB, wh: 92 }, jolt(RC, 132, 1), { ...RC, wh: 132 },
  { b: [-20, 64], yaw: 40, pitch: -2, nk: 22, ny: 10, hd: 70, hy: 10, jaw: 16, ear: 5, fN: [2, 10, 30], fF: [40, 8, 30], bN: [-62, 0, 0], bF: [-38, 0, 0], yy: -8, yr: 14, wh: 92, tail: [5, 0.8], mw: 1 }, { b: [-42, 70], yaw: 76, pitch: -9, nk: 18, ny: 6, hd: 64, hy: 6, jaw: 20, ear: 5, fN: [-24, 13, 30], fF: [0, 16, 30], bN: [-58, 0, 0], bF: [-46, 0, 0], yy: -16, yr: 10, wh: 52, tail: [7, 0.9], mw: 0.5 },
  { b: [-38, 69], yaw: 62, pitch: -6, nk: 22, ny: 0, hd: 68, hy: 0, jaw: 18, ear: 4, fN: [-8, 10, 20], fF: [16, 10, 20], bN: [-60, 0, 0], bF: [-44, 0, 0], yy: 14, yr: 8, wh: 12, tail: [-6, 0.8], mw: -0.7 }, { b: [-12, 60], yaw: 26, pitch: 7, flex: 0.3, nk: 32, hd: 76, hy: 12, jaw: 14, ear: 2, fN: [10, 0, 0], fF: [40, 0, 0], bN: [-61, 0, 0], bF: [-36, 0, 0], yy: 24, yr: 14, wh: -28, tail: [-5, 0.5], mw: -0.9 },
  { b: [-6, 57], yaw: 16, pitch: 10, flex: 0.4, nk: 40, hd: 86, hy: 12, hr: 6, jaw: 12, ear: -2, fN: [16, 0, 0], fF: [48, 0, 0], yy: 24, yr: 20, tail: [-2, 0.2], mw: -0.2, wh: -28 }, { b: [-7, 62], yaw: 21, pitch: 5, nk: 32, hd: 74, jaw: 7, ear: 0, yy: 14, yr: 15, tail: [1, 0.05], mw: 0.1, wh: -28 },
];
// the pawl: he plants his forelegs stiff before him, his chest up and his chin drawn in, and the bar swings round on its
// wheel and down across his face like the arm of a gate; every blow on it takes the wheel a tooth round; the third lets it go
const BR = { b: [-20, 59], yaw: 22, pitch: -11, flex: 0.5, nk: -4, hd: 78, hy: 8, fN: [32, 0, 0], fF: [60, 0, 0], bN: [-60, 0, 0], bF: [-34, 0, 0], ear: 4, jaw: 3, yy: 8, yr: 12, bar: [38, 24, 26], tail: [2, 0.3], mw: 0.2 };
const PAWL = [{ ...BR, b: [-12, 63], pitch: -3, nk: 12, hd: 74, fN: [24, 6, 16], bar: [2, 6, 12], tail: [1, 0.1] }, { ...BR }, { ...BR, b: [-20.6, 58.6], breath: 1.6, hd: 79, tail: [3, 0.3] }, { ...BR, b: [-21, 58.2], breath: 1, wh: 52, jaw: 5 }, { ...BR, b: [-22, 57.8], wh: 92, jaw: 7, ear: 5 }, { ...BR, b: [-22.6, 57.4], breath: 1.6, wh: 92, jaw: 8, ear: 5 }];
const CLANG = [{ ...BR, b: [-26, 58], pitch: -14, nk: -9, hd: 74, hr: -7, bar: [28, 24, 22], wh: 32, jaw: 8, tail: [4, 0.5], mw: -0.6 }, PAWL[3]];
const SHOVE = [
  { b: [-22, 53], yaw: 24, pitch: 10, flex: 0.9, nk: 38, hd: 94, hy: 14, fN: [16, 0, 0], fF: [44, 0, 0], bN: [-66, 0, 6], bF: [-40, 0, 6], jaw: 8, ear: 5, wh: 132, yy: 6, yr: 14, bar: [16, 10], tail: [3, 0.5], mw: 0.2 }, { b: [-28, 50], yaw: 26, pitch: 12, flex: 1.2, nk: 40, hd: 98, hy: 14, fN: [12, 0, 0], fF: [40, 0, 0], bN: [-66, 0, 10], bF: [-42, 0, 10], jaw: 12, ear: 6, wh: 132, yy: 2, yr: 12, tail: [4, 0.7], breath: 2, mw: 0.3 },
  { b: [2, 60], yaw: 20, pitch: 6, flex: -0.4, nk: 28, hd: 90, hy: 14, fN: [34, 10, 0], fF: [64, 6, 0], bN: [-72, 0, 36], bF: [-46, 0, 36], jaw: 16, ear: 6, wh: 72, yr: 14, tail: [-2, 1], mw: 1.1, sm: [{ from: 'far', c: [[112, -40], [86, -36]], R: 'bone' }, { from: 'near', c: [[92, -90], [66, -98]], R: 'horn' }] },
  { b: [6, 62], yaw: 20, pitch: -3, flex: -0.5, nk: 14, hd: 72, hy: 14, fN: [36, 0, 0], fF: [64, 0, 0], bN: [-76, 0, 40], bF: [-50, 0, 40], jaw: 20, ear: 6, wh: 12, yr: 10, tail: [-4, 0.9], mw: 0.8 }, { b: [4, 62], yaw: 21, pitch: 0, flex: -0.2, nk: 20, hd: 72, fN: [34, 0, 0], fF: [62, 0, 0], bN: [-68, 0, 20], bF: [-42, 0, 20], jaw: 12, ear: 2, wh: 12, yr: 16, tail: [2, 0.4], mw: -0.4 },
  { b: [-3, 64], pitch: 2, nk: 24, hd: 67, jaw: 4, fN: [22, 5, 10], fF: [52, 0, 0], tail: [1, 0.1], mw: -0.2 },
];
// the chain is struck from behind the bar: his knees go from under him, and he kneels there in his own harness
const FOLD = ['fN', 'fF'], KN = { clear: 6, folds: FOLD, el: [12, 2], b: [-13, 48], pitch: 21, flex: 0.4, fN: [0, 4, 74], fF: [30, 3, 70], bN: [-66, 0, 0], bF: [-34, 0, 0], ear: -4 };
const KNEEL = [{ bar: [-16, 8], b: [-15, 60], pitch: 6, nk: 10, hd: 54, hr: -14, ny: 14, jaw: 22, ear: -5, fN: [6, 8, 40], fF: [40, 0, 0], tail: [-3, 0.6], yr: 4, mw: 0.8 }, { ...KN, nk: 36, hd: 84, hr: 10, jaw: 16, yr: 24, tail: [3, 0.4], mw: -0.7 }, { ...KN, b: [-13, 47], nk: 41, hd: 92, hr: 14, hy: 18, jaw: 12, yr: 22, tail: [1, 0], breath: 0.4 }, { ...KN, b: [-13, 47.6], nk: 38, hd: 88, hr: 5, hy: 12, jaw: 15, yr: 20, tail: [0, 0], breath: 1.8 }, { b: [-10, 58], pitch: 9, flex: 0.3, nk: 32, hd: 76, jaw: 8, fN: [22, 0, 0], fF: [36, 2, 50], ear: 0, tail: [-1, 0.1], yr: 16, mw: 0.2 }];
// his death: he reels; the knees go; he ploughs on along the flags on his chest; the quarters stand a moment, and fall
// over; the wheel runs back, click by click; the head comes up for one more breath, and goes down
const LIE = { folds: FOLD, b: [-10, 27], pitch: 4, flex: 0.2, yaw: 24, fN: [38, 3, 40], fF: [64, 0, 60], bN: [-76, 3, 60], bF: [-20, 0, 40], el: [8, -4], ear: -5, yr: 24, yy: 14 };
const DEATH = [
  { b: [-18, 72], pitch: -16, nk: -18, hd: 18, hr: -18, jaw: 32, ear: 6, fN: [16, 18, 30], fF: [46, 12, 20], tail: [-4, 1], yr: 0, mw: 0.9 }, { b: [-6, 60], pitch: 9, nk: 36, hd: 78, hr: 14, jaw: 20, ear: -3, fN: [2, 0, 0], fF: [54, 0, 0], bN: [-70, 0, 0], bF: [-26, 0, 0], tail: [4, 0.3], yr: 20, mw: -0.8 },
  { folds: FOLD, el: [11, 2], clear: 5, b: [-3, 46], pitch: 24, flex: 0.4, nk: 32, hd: 66, hr: 8, jaw: 26, ear: -4, fN: [6, 4, 74], fF: [34, 3, 70], bN: [-64, 0, 6], bF: [-34, 0, 6], tail: [1, 0.7], yr: 24, mw: 0.6 }, { folds: FOLD, el: [8, 2], b: [2, 38], pitch: 28, flex: 0.5, nk: 10, hd: 38, hr: 4, jaw: 22, ear: 5, fN: [2, 3, 80], fF: [30, 3, 80], bN: [-58, 0, 16], bF: [-30, 0, 16], tail: [-2, 0.9], yr: 26, mw: 1 },
  { folds: FOLD, el: [10, 2], clear: 5, b: [0, 40], pitch: 27, flex: 0.6, nk: 22, hd: 62, hr: 12, jaw: 14, ear: -3, fN: [2, 3, 80], fF: [30, 3, 80], bN: [-62, 0, 0], bF: [-28, 0, 0], tail: [2, 0.2], yr: 24, mw: -0.3 }, { folds: FOLD, el: [8, 2], clear: 3, b: [-6, 33], pitch: 12, flex: 0.4, nk: 24, hd: 64, hr: 14, jaw: 18, ear: -4, fN: [30, 3, 60], fF: [56, 0, 60], bN: [-72, 8, 50], bF: [-24, 0, 30], tail: [-3, 0.6], yr: 26, mw: 0.5 },
  { ...LIE, b: [-10, 28], nk: 6, hd: 44, hr: 8, jaw: 24, breath: 3, tail: [1, 0.1], mw: 0.1 }, { ...LIE, b: [-10, 26], nk: 34, hd: 30, hr: 24, jaw: 20, breath: 0, tail: [2, -0.1], mw: -0.1 }, { ...LIE, b: [-10, 25], nk: 80, hd: 9, hr: 30, jaw: 6, breath: -0.8, tail: [2, -0.15], eye: 0, cold: 1 },
];

const FLARE = { paw: [2, 4, 5], charge: [0, 1, 2, 3, 4, 5, 6, 7], toss: [1, 2, 3, 4], rear: [1, 2, 3, 4, 5], kick: [0, 1, 2], lashlo: [1, 2], lashhi: [1, 2], fire: [0, 1, 2, 3], break: [2, 5, 6, 7], round: [0, 2, 4, 5, 6], pawl: [3, 4, 5], shove: [0, 1, 2, 3], clang: [0] };
export const CLIPS = {
  idle: clip([26, 18, 30, 18, 12, 16], IDLE, true), walk: clip(7, WALK, true), paw: clip([12, 10, 10, 10, 10, 18], PAW), charge: clip(3, GAL, true), skid: clip([14, 12], homing(SKID, [1])), crash: clip([7, 8, 12, 12], CRASH), daze: clip(11, DAZE, true),
  toss: clip([8, 11, 11, 2, 3, 14, 7, 7, 6], homing(TOSS, [0.3, 0.6, 1])), rear: clip([8, 7, 7, 12, 8, 2, 3, 12, 7, 7, 6], homing(REAR, [0.2, 0.55, 1])), kick: clip([9, 9, 8, 2, 2, 8, 7, 7, 6], homing(KICK, [0.2, 0.6, 1])), turn: clip([8, 7, 8, 7, 8], homing(TURN, [0.55])), lashlo: clip([10, 12, 10, 4, 14, 12], homing(LASHLO, [1])), lashhi: clip([10, 12, 10, 4, 14, 12], homing(LASHHI, [1])),
  fire: clip([16, 24, 6, 8, 12], homing(FIRE, [1])), break: clip([14, 9, 10, 9, 10, 8, 14, 14, 16], homing(BREAK, [1])), hurt: clip([4, 7, 7], homing(HURT, [0.3, 1])), round: clip([4, 9, 4, 9, 4, 11, 4, 3, 3, 5, 12, 9], homing(ROUND, [1])), pawl: clip([10, 16, 16, 16, 16, 16], PAWL), clang: clip([4, 7], CLANG), shove: clip([13, 16, 2, 3, 12, 8], homing(SHOVE, [1])), kneel: clip([6, 8, 14, 14, 12], homing(KNEEL, [0.4])), death: clip([16, 14, 10, 12, 16, 16, 30, 16, 60], DEATH),
};
for (const [k, l] of Object.entries(FLARE)) for (const i of l) CLIPS[k].poses[i].eye = 2;
// ---------------------------------------------------------------- the sheet the game reads
// the blind-plate by itself: struck off and turning over in the air, then lying on the flags. Painted afresh each time
function plate(q, flat = false) {
  const p = P({ yaw: 10, ny: 0, hy: 0, nk: 0, ...q }), B = build(p), F = new Frame(W, H, OX, OY), G = B.G.filter((g) => g.name === 'mask'), c = B.S.head.at(13, 3, 0); let S = new Pic().cast(G).shade().tidy(2), L = F.img; S.bake(L);
  { const [x, y] = [c[0], c[1]], e = B.S.head.at(14, 3.4, 9.6), ex = Math.floor(e[0] + OX), ey = Math.floor(e[1] + OY); void x; void y; if (B.S.head.N[2] > 0.3) for (const [i, j] of [[-3, -1], [-2, -1], [-2, 0], [-1, 0], [0, 0], [1, 0], [1, 1], [2, 1], [3, 1]]) if (S.has(ex + i - OX + OX, ey + j)) L.px(ex + i, ey + j, IRON[0]); }
  whole(L); L.outline(INK0); settle(L); let ox = Math.round(c[0] + OX), oy = Math.round(c[1] + OY); if (flat) { const b = L.bounds(); oy = b.y + b.h - 1; } return { img: L, ox, oy };
}
const FURY = [FL[0], FL[0], FL[1], FL[2], FL[3], FL[4]].map((_, i, a) => a[Math.min(5, i + 1)]);
// every key in its layers: the body bare-faced; the plate (what differs with it on); the brands alight (once it is off)
function keyOf(p, o) {
  const B0 = build(p, { mask: false }), Q0 = new Pic().cast(B0.G).shade(), QM = o.mask ? Q0.copy() : null, S0 = still(p, { mask: false, B: B0, Q: Q0 }), A = S0.S, h = A.head, own = new Map(BRAND.map((c, i) => [typeof c === 'number' ? c : C(c), i])), f = new Img(W, H), D = S0.F.img; let burn = false;
  if (o.fury) for (let k = 0; k < D.d.length; k++) if (D.d[k] && own.has(D.d[k]) && S0.Q.g[k] && S0.Q.groups[S0.Q.g[k]].name === 'trunk' && S0.Q.q[k] !== 'gall') { f.d[k] = typeof FURY[own.get(D.d[k])] === 'number' ? FURY[own.get(D.d[k])] : C(FURY[own.get(D.d[k])]); burn = true; }
  let m = null; if (o.mask) { const g = build(p).G.find((q) => q.name === 'mask'); QM.cast([g]).shade(g.id); const M = still(p, { B: { ...B0, G: [...B0.G, g] }, Q: QM }).F.img; m = new Img(W, H); for (let k = 0; k < M.d.length; k++) if (M.d[k] && M.d[k] !== D.d[k]) m.d[k] = M.d[k]; }
  const r = (q) => [q[0], q[1]], x = (l) => [l.fet[0] + 5, 0], y = B_Y(A);
  return { body: { F: S0.F, snout: r(h.at(47, -1, 3)), mouth: r(h.at(40, -10, 3)), horn: r(hornAt(h, 0, 4.8)), head: r(h.at(14, 2, 0)), eye: r(h.at(14, 3.4, 9.6)), ring: [h.at(46, -8, 1)[0], h.at(46, -8, 1)[1] + 9], collar: y.collar, yoke: r(S0.A.trace), yokeF: r(S0.A.traceF), shk: r(S0.A.shk), hump: r(A.X(-2, 108)), hoofF: x(A.fN), hoofB: x(A.bN), rump: r(A.X(-62, 76)), rag: r(S0.A.rag) }, mask: m, fury: burn ? f : null };
}
const B_Y = (S) => { const yf = yokeFrame(S), c = yf.at(9, -46, 4); return { collar: [c[0], c[1]] }; };
export const KEYS = ['snout', 'mouth', 'horn', 'head', 'eye', 'ring', 'collar', 'yoke', 'yokeF', 'shk', 'hump', 'hoofF', 'hoofB', 'rump'];
const NOMASK = new Set(['death']);   // (he bellows with it on as he wakes, so the break keeps its layer to the end: the game stops drawing it when it is struck off)
export function packNew(Pack, props) {
  const pk = new Pack('barbican'), none = new Img(1, 1), done = new Map(), once = (p, o) => { const k = JSON.stringify([p, o]); if (!done.has(k)) done.set(k, keyOf(p, o)); return done.get(k); };   // a pose that comes twice is painted once
  for (const [name, c] of Object.entries(CLIPS)) {
    const K = c.poses.map((p, i) => once(p, { mask: !NOMASK.has(name), fury: true })), dur = (i) => (Array.isArray(c.dur) ? c.dur[i] : c.dur), list = K.map((k, i) => ({ ...k.body, dur: dur(i) }));
    if (name === 'death') {   // he lies there, whole; what held him together lets go, and rolls off him
      const L = { ...c.poses[c.poses.length - 1], loose: 1 }, D = once(L, { mask: false }).body; for (const [k, d] of [[0, 8], [1, 8], [2, 8], [3, 60]]) { const I = new Img(W, H); I.blit(D.F.img, 0, 0); ruin(I, k); list.push({ ...D, F: { img: I, ox: OX, oy: OY }, dur: d }); K.push({ mask: null, fury: null }); } }
    const m = pk.anim(name, list, c.loop, KEYS, { noSheet: true }); if (name === 'walk') m.stride = 40;   // eight keys of five px (src/assets.js would read more off his soles)
    m.cl = { rag: list.map((k) => k.rag.map(Math.round)) };
    if (!NOMASK.has(name)) pk.anim('mask_' + name, K.map((k, i) => ({ img: k.mask || none, ox: k.mask ? OX : 0, oy: k.mask ? OY : 0, dur: dur(i) })), c.loop, [], { noSheet: true });
    pk.anim('fury_' + name, K.map((k, i) => ({ img: k.fury || none, ox: k.fury ? OX : 0, oy: k.fury ? OY : 0, dur: list[i].dur })), c.loop, [], { noSheet: true });
  }
  // the chains: his own links, at sixteen angles over a half turn, on the flat and on the edge
  for (const [nm, l0, l1, r, n, dim] of [['lk', 4.8, 7, 4, 6], ['ls', 3.6, 5.2, 3, 6], ['ld', 4.8, 7, 4, 6, 1]]) for (const f of [0, 1]) for (let k = 0; k < 16; k++) { const T = new Img(24, 24), a = k * 11.25 * rad; chainLink(T, 12, 12, [Math.cos(a), Math.sin(a)], f === 0, dim ? [IRON[0], ...IRON.slice(0, n - 1)] : IRON.slice(0, n), { l: f ? l1 : l0, r }); T.outline(INK0); pk.put(`${nm}${f}_${k}`, T, 12, 12, null); }
  for (let k = 0; k < 8; k++) { const q = plate({ hd: 64 + k * 45, hr: [0, 14, 26, 14, 0, -14, -26, -14][k] }); pk.put('maskfly' + k, q.img, q.ox, q.oy, 'plate'); }
  { const q = plate({ hd: 8, hr: 24, hy: 8 }, true); pk.put('masklie', q.img, q.ox, q.oy, 'plate'); }
  // the wheel on his body, running back a tooth at a time: only what differs from the last key
  { const p = CLIPS.death.poses[8], a = still(p, { mask: false }).F.img; for (let k = 1; k < 5; k++) { const b = still({ ...p, wh: (p.wh ?? 12) - 40 * k }, { mask: false }).F.img, T = new Img(W, H); for (let i = 0; i < b.d.length; i++) if (b.d[i] && b.d[i] !== a.d[i]) T.d[i] = b.d[i]; pk.put('wheelrun' + k, T, OX, OY, 'plate'); } }
  // the coal of the eye once it is bare: a flame a few pixels long, blown back from it
  for (let k = 0; k < 3; k++) { const T = new Img(16, 9), pts = [[[0, 4], [4, 3], [9, 4 - (k & 1)]], [[0, 4], [5, 4], [12, 2]], [[0, 4], [4, 5], [10, 3 + (k & 1)]]][k]; for (let i = 0; i + 1 < pts.length; i++) for (let t = 0; t <= 1; t += 0.1) { const x = Math.round(15 - lerp(pts[i][0], pts[i + 1][0], t)), y = Math.round(lerp(pts[i][1], pts[i + 1][1], t)), u = (i + t) / 2; T.rect(x - 1, y, 2, u < 0.55 ? 2 : 1, u < 0.25 ? FL[4] : u < 0.6 ? FL[2] : FL[1]); } pk.put('eyefire' + k, T, 14, 4, 'plate'); }
  const skip = /^(lk|ls|ld|maskfly|masklie|capstan|hawser)/; props({ put: (n, img, ox, oy, g) => (skip.test(n) ? null : pk.put(n, img, ox, oy, g)) });
  return pk;
}
// his harness, broken: the bar split across at the neck, its two halves and the wheel rolling off him (k: 0 it parts; 1 it
// falls; 2 it strikes the flags; 3 it lies there)
const RUIN = [
  { a: [40, -66, 18, 62, -14], b: [2, -60, 50, 70, 26], w: [-6, -56, 52, 16, 0, 0, 12] },
  { a: [30, -40, 52, 80, 12], b: [-22, -40, 54, 84, 50], w: [-54, -44, 56, 14, 0, 10, 80] },
  { a: [10, -13, 56, 86, -7], b: [-74, -17, 66, 90, 14], w: [-92, -25, 48, 12, 0, 6, 170] },
  { a: [4, -8, 56, 86, 0], b: [-112, -8, 72, 80, -3], w: [-96, -20, 40, 16, 0, 30, 206] },
];
export function ruin(I, k) {
  const Q = new Pic(), T = new Img(W, H), R = RUIN[k], fr = ([x, y, z, yaw, roll]) => frameOf([x, y, z], yaw, 2, [0, 0, 0], roll), A = fr(R.a), B = fr(R.b), jag = (f, u, s) => 9 * hash(Math.floor((f + u * 0.4) / 3 + 30), s, 8), at = (F, r) => ({ ...F, at: F.at, inv: (p) => { const q = F.inv(p); return [q[0], q[1], q[2] + r]; } });
  Q.cast([{ name: 'yoke', solids: [box(A.at(0, 0, 0), [7.6, 7.4, 23], A, 0.8)], eps: 0.4, ao: 0.4, keep: (x, y, z) => { const [f, u, r] = A.inv([x, y, z]); return r > -23 + jag(f, u, 3) && r < 23 - jag(u, f, 5); }, mat: timber(at(A, -30)) }, { name: 'yoke', solids: [box(B.at(0, 0, 0), [7.6, 7.4, 18], B, 0.8)], eps: 0.4, ao: 0.4, keep: (x, y, z) => { const [f, u, r] = B.inv([x, y, z]); return r > -18 + jag(f, u, 7); }, mat: timber(at(B, 9)) }]).shade().tidy(2);
  const [wx, wy, wz, yaw, pitch, roll, wh] = R.w, wf = frameOf([wx, wy, wz], yaw, pitch, [0, 0, 0], roll); wheel(Q, { ...wf, at: (f, u, r) => wf.at(f, u, r - WR) }, wh);
  Q.seams(); Q.bake(T); clipBelow(T, OY + 1); T.outline(INK0); settle(T); I.blit(T, 0, 0); clipBelow(I, OY + 1);
}
// the largest piece alone: a cut edge leaves no crumbs
function whole(L) { const n = new Int32Array(L.d.length); let id = 0, best = 0, m = 0; for (let k = 0; k < L.d.length; k++) { if (!L.d[k] || n[k]) continue; id++; let c = 0; const st = [k]; n[k] = id; while (st.length) { const q = st.pop(); c++; for (const d of [1, -1, L.w, -L.w]) { const e = q + d; if (e >= 0 && e < L.d.length && L.d[e] && !n[e]) { n[e] = id; st.push(e); } } } if (c > m) { m = c; best = id; } } for (let k = 0; k < L.d.length; k++) if (n[k] && n[k] !== best) L.d[k] = 0; return L; }
export const POSES = {
  idle: P({}),
  rear: P({ b: [-28, 83], yaw: 26, pitch: -47, flex: 0.25, nk: 14, hd: 44, fN: [30, 58, 50], fF: [48, 70, 40], bN: [-66, 0, 0], bF: [-28, 0, 0], jaw: 16, ear: 3, tail: [1, 0.75] }),
};
export { V, frameOf, Pic, plate, build as _build };
