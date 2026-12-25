// The Reflection, the second of his two bodies: the same man, as a bent glass has him. Everything a bent glass does to a man is drawn here and nothing is
// stretched: legs and arms twice too long, that swell and pinch on their way; a neck like a reed; a long face with Straker's own features in it; a coat to the
// floor that ends in splinters; a sabre as long as Straker is tall, with the glass's own waves in it. The pieces he is made of are big enough here to show
// what is in them: the gallery's window, bar by bar, its candles, and the dark. Skipped by tools/bake_packs.mjs. Faces right, feet on y = 0.
import { Img, clamp, lerp, grid } from '../px.mjs';
import { Frame, add, sub, len } from '../rig.mjs';
import { Vol, m3 } from '../straker/raster.mjs';
import { ANGLES, snapA } from '../straker/moves.mjs';
import { crack, smear } from './_figure.mjs';
import { GL, SC, EYE, draw as small, W as SW, H as SH, OX as SX, OY as SY } from './_reflection.mjs';
const { round: rnd, floor, abs, hypot, max, min, sin, cos, sign, PI } = Math, rad = PI / 180, dirA = (a) => [sin(a * rad), cos(a * rad)];   // an angle: 0 hangs, + ahead
export const TORSO = 49, SHU = 42, SHR = 12, HR = 5.6, UA = 38, FA = 36, THI = 41, SHI = 40, REACH = 86, ANK = 4;
const LT = [0.5, -0.66, 0.56], lum = (q) => q.nx * LT[0] + q.ny * LT[1] + q.nz * LT[2], h1 = (n) => { const v = sin(n * 127.1) * 43758.5453; return v - floor(v); };

// ---------------------------------------------------------------- his glass
const band = (x, y) => { const d = (((x - y * 0.62) % 46) + 46) % 46; return d < 5 ? 1.8 : d < 7 ? 0 : d < 9.4 ? 1 : 0; };
export function glass(u, w, v, size, seed, x, y, o = {}) {   // large panes, not two at the same tilt: the edge of each toward the light is ground bright, the other is dark
  const k = o.long ?? 0.62, up = o.up ?? -1, at = (p, q) => crack((u + up * p) * k, w + q, size, seed)[1], id = at(0, 0), lit = at(1.5, 1) !== id, dark = !lit && at(-1.2, -0.9) !== id;
  const t = (o.base ?? 2.1) + v * (o.k ?? 1.7) + (id - 0.5) * (o.vary ?? 1.5) + band(x, y) * (o.band ?? 1);
  return GL[clamp(floor(lit ? max(t, 2) + 1.2 : dark ? min(t - 1.4, 1.9) : t), dark ? 0 : 1, o.top ?? 6)];
}
const G = { tail: 1, trunk: 2, armN: 3, armF: 4, legN: 5, legF: 6, bootN: 7, bootF: 8, head: 9, scarf: 10, collar: 11, handN: 13, handF: 14, cape: 15, blade: 16, cuffN: 17, cuffF: 18 };

// ---------------------------------------------------------------- his bones
// a pose: hip [x, height], lean (his back from the hip, deg, + ahead), bow (how much more of it he has at the shoulders), yaw / yawP (the chest's and the hips' turn to
// the eye), fn ff [x, ankle's height, toes down], hN hF where his hands are (from his feet, y up), eN eF +1 -1 which way the elbow goes, nk (his neck's lean), hd (how far
// his head hangs), cn cf how far his fingers are shut, w his sabre's angle (0 level ahead, 90 up; null: none), wF it is in his far hand
function ik(a, b, l1, l2, s) { let d = [b[0] - a[0], b[1] - a[1]], l = hypot(...d) || 1e-3; const L = min(l, (l1 + l2) * 0.999); d = [d[0] / l, d[1] / l]; const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), y = Math.sqrt(max(0, l1 * l1 - x * x)); return { mid: [a[0] + d[0] * x - d[1] * y * s, a[1] + d[1] * x + d[0] * y * s], end: [a[0] + d[0] * L, a[1] + d[1] * L] }; }
export function solve(p) {
  const hip = [p.hip[0], -p.hip[1]], N = 12, sp = [], yaw = p.yaw ?? 34, yawP = p.yawP ?? yaw * 0.5; let q = hip;
  for (let i = 0; i <= N; i++) { const a = (p.lean + (p.bow || 0) * (i / N) ** 1.5) * rad, up = [sin(a), -cos(a)]; sp.push({ q, up, fr: [-up[1], up[0]] }); q = [q[0] + up[0] * TORSO / N, q[1] + up[1] * TORSO / N]; }
  const fr = (u) => { const t = clamp(u / TORSO) * N, i = min(N - 1, floor(t)), k = t - i, a = sp[i], b = sp[i + 1], up = [lerp(a.up[0], b.up[0], k), lerp(a.up[1], b.up[1], k)], l = hypot(...up), U = [up[0] / l, up[1] / l], ex = u < 0 ? u : u > TORSO ? u - TORSO : 0; return { q: [lerp(a.q[0], b.q[0], k) + U[0] * ex, lerp(a.q[1], b.q[1], k) + U[1] * ex], up: U, fr: [-U[1], U[0]] }; };
  const yw = (u) => lerp(yawP, yaw, clamp((u - 4) / 24));
  const at = (u, f, r, y = yw(u)) => { const S = fr(u), c = cos(y * rad), s = sin(y * rad), h = f * c - r * s; return [S.q[0] + S.fr[0] * h, S.q[1] + S.fr[1] * h, f * s + r * c]; };
  const dir = (u, f, r, y = yw(u)) => { const S = fr(u), c = cos(y * rad), s = sin(y * rad), h = f * c - r * s; return [S.fr[0] * h + 0, S.fr[1] * h, f * s + r * c]; };
  const top = fr(TORSO), na = (p.lean + (p.bow || 0) + (p.nk ?? 10)) * rad, nu = [sin(na), -cos(na)], nl = p.nl ?? 15, neck = top.q, head = [neck[0] + nu[0] * nl, neck[1] + nu[1] * nl];
  const arm = (S, t, s) => { const sh = [S[0], S[1]], T = [t[0], -t[1]], over = hypot(T[0] - sh[0], T[1] - sh[1]) - (UA + FA - 1); if (over > 0) { const k = min(6, over) / (over + UA + FA); sh[0] += (T[0] - sh[0]) * k; sh[1] += (T[1] - sh[1]) * k; } const r = ik(sh, T, UA, FA, s); return { sh, el: r.mid, hand: r.end, z: S[2] }; };
  const armN = arm(at(SHU + (p.sN || 0), 0, SHR), p.hN, p.eN ?? 1), armF = arm(at(SHU + (p.sF || 0), 0, -SHR), p.hF, p.eF ?? 1);
  const leg = (R, f, s) => { const r = ik([R[0], R[1]], [f[0], -max(f[1], p.air ? -99 : ANK)], THI, SHI, s ?? -1); return { root: [R[0], R[1]], knee: r.mid, ankle: r.end, pitch: f[2] || 0, z: R[2] }; };
  const legN = leg(at(-1, 0, HR, yawP), p.fn, p.kn), legF = leg(at(-1, 0, -HR, yawP), p.ff, p.kf), zN = 6, zF = -6, L = (a, z) => [a[0], a[1], z];
  const limbs = [[L(legN.root, legN.z), L(legN.knee, zN), 7], [L(legN.knee, zN), L(legN.ankle, zN), 5.6], [L(legF.root, legF.z), L(legF.knee, zF), 7], [L(legF.knee, zF), L(legF.ankle, zF), 5.6], [at(0, 0, 5, yawP), at(0, 0, -5, yawP), 8]];
  return { hip, at, dir, fr, neck, nu, head, armN, armF, legN, legF, limbs, zN, zF, yaw, yawP };
}

// ---------------------------------------------------------------- his coat below the belt: threads, hung and run through the clip
export const TH = 18, KN = 12, SPREAD = 154, BELT = 6; const MID = (TH - 1) / 2, phi = (j) => ((j - MID) / MID) * SPREAD, drop = (j) => { const a = abs(phi(j)) / SPREAD; return lerp(83, 79, a * a); }, segOf = (j) => drop(j) / (KN - 1), vent = (j) => j === floor(MID);
const lag = (j, cw) => { const f = phi(j) / SPREAD; return cw >= 0 ? (f > 0 ? 1 - 0.34 * f : 1 - 0.05 * f) : 0.72 + 0.28 * abs(f); };
const beltOf = (g) => Array.from({ length: TH }, (_, j) => { const a = phi(j) * rad; return { p: g.at(BELT, -cos(a) * 6.6, sin(a) * 9, g.yawP), out: g.dir(BELT, -cos(a), sin(a), g.yawP) }; });
function clear(p, a, b, r) { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l2 = d[0] ** 2 + d[1] ** 2 + d[2] ** 2 || 1e-6, t = clamp(((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1] + (p[2] - a[2]) * d[2]) / l2), e = [p[0] - a[0] - d[0] * t, p[1] - a[1] - d[1] * t, p[2] - a[2] - d[2] * t], l = hypot(...e); if (l >= r || l < 1e-4) return; const k = (r - l) / l; for (let c = 0; c < 3; c++) p[c] += e[c] * k; }
// frames: poses with g, d (ticks), cw (how it is pulled: deg blown back), fl; -> for each the threads
export function hang(P, loop, o = {}) {
  const n = P.length, total = P.reduce((s, f) => s + min(f.d, 40), 0), out = [], cw = (f) => (f.cw ?? 0) * 0.8;
  let N = beltOf(P[0].g).map((b, j) => Array.from({ length: KN }, (_, k) => { const d = k * segOf(j), t = k / (KN - 1), a = -cw(P[0]) * lag(j, cw(P[0])) * rad * (0.6 + 0.4 * t), u = P[0].g.fr(BELT).up, dx = sin(a) * 0.55 - u[0] * 0.75, dy = cos(a) * 0.55 - u[1] * 0.75, dl = hypot(dx, dy) || 1, q = [b.p[0] + dx / dl * d + b.out[0] * t * 7, b.p[1] + dy / dl * d, b.p[2] + b.out[2] * t * 7]; return { p: q, q: [...q] }; })), tick = 0;
  const step = (g0, g1, u, w, air, air0 = 1) => { const A = beltOf(g0), Z = beltOf(g1), take = ((o.carry ?? 0.25) * (g1.hip[0] - g0.hip[0])) / air0, ph = (tick / (loop ? total : 60)) * PI * 2, rump = [g1.at(-2, -1, 0), g1.at(18, 0, 0)];
    for (const c of N) for (const q of c) { q.p[0] += take; q.q[0] += take; }   // (the air goes some of the way with him)
    for (let j = 0; j < TH; j++) { const a = -w * lag(j, w) * rad, gx = sin(a) * 0.95, gy = cos(a) * 0.95; for (let k = 1; k < KN; k++) { const c = N[j][k], t = k / (KN - 1), rp = (o.rip ?? 0.5) * 0.02 * t * sin(ph * (o.freq ?? 1) + j * 0.9 - k * 0.6) * (4 + abs(w) * 0.2), v = [0, 1, 2].map((i) => (c.p[i] - c.q[i]) * 0.86); c.q = [...c.p]; c.p[0] += v[0] + gx + Z[j].out[0] * 0.05 * t + rp; c.p[1] += v[1] + gy; c.p[2] += v[2] + (Z[j].p[2] + Z[j].out[2] * (4 + 7 * t) - c.p[2]) * 0.09;   // (each fold keeps to its own side of him)
      } }
    for (let it = 0; it < 9; it++) { for (let j = 0; j < TH; j++) for (let c = 0; c < 3; c++) N[j][0].p[c] = lerp(A[j].p[c], Z[j].p[c], u);
      const pull = (a, b, L, wa, wb, only) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = hypot(...d) || 1e-4; if (only > 0 ? l < L : only < 0 ? l > L : 0) return; const e = (l - L) / l; for (let c = 0; c < 3; c++) { a[c] += d[c] * e * wa; b[c] -= d[c] * e * wb; } };
      for (let j = 0; j < TH; j++) { const L = segOf(j); for (let k = 1; k < KN; k++) pull(N[j][k - 1].p, N[j][k].p, L, k === 1 ? 0 : 0.35, k === 1 ? 1 : 0.65); for (let k = 2; k < KN; k++) pull(N[j][k - 2].p, N[j][k].p, L * 1.84, k === 2 ? 0 : 0.17, 0.17, -1); }
      for (let j = 0; j + 1 < TH; j++) for (let k = 1; k < KN; k++) { if (vent(j) && k > 3) continue; const w0 = (2 * SPREAD * rad * 7.8 / (TH - 1)) * (1 + (k / (KN - 1)) * 0.95); pull(N[j][k].p, N[j + 1][k].p, w0 * 1.25, 0.25, 0.25, 1); pull(N[j][k].p, N[j + 1][k].p, w0 * 0.62, 0.2, 0.2, -1); }
      for (let j = 0; j < TH; j++) for (let k = 1; k < KN; k++) { const q = N[j][k].p; for (const [a, b, r] of g1.limbs) clear(q, a, b, r + 1); if (k > 1) clear(q, rump[0], rump[1], 8.4); if (!air && q[1] > -1.4) q[1] = -1.4; } }
    tick++; };
  const run = (rec) => { for (let i = 0; i < n; i++) { const f = P[i], pr = loop ? P[(i + n - 1) % n] : P[max(0, i - 1)], d = min(f.d, 40), mark = f.d > 40 ? 9 : max(1, Math.ceil(d / 2)); for (let t = 1; t <= d; t++) { const u = clamp(t / min(d, 4)); step(pr.g, f.g, u, lerp(cw(pr), cw(f), u), f.air, t <= min(d, 4) ? min(d, 4) : 1e9); if (rec && t === mark) out.push(N.map((c) => c.map((q) => [...q.p]))); } } };
  if (loop) { for (let k = 0; k < max(2, Math.ceil(160 / total)); k++) run(false); tick %= total; run(true); } else { for (let t = 0; t < 60; t++) step(P[0].g, P[0].g, 1, cw(P[0]), P[0].air); run(true); }
  return out;
}

// ---------------------------------------------------------------- his head: Straker's, drawn long
// 1-5 hair, x y z the shaved sides, a s m l L skin, U u v stubble, t the tie, w e the eye (two pixels of white, two of pupil), b the brow, N M the mouth
const HP = { 1: GL[0], 2: GL[1], 3: GL[2], 4: GL[3], 5: GL[4], 6: GL[5], x: GL[1], y: GL[2], z: GL[3], a: GL[2], s: GL[3], m: GL[4], l: GL[5], L: GL[6], U: GL[1], u: GL[2], v: GL[3], t: SC[2], T: SC[3], b: GL[0], w: EYE[2], e: EYE[1], E: EYE[0], N: GL[0], M: GL[4], k: GL[0], j: GL[1] };
const HEADS = {   // (his hair is combed back in strands to the knot; under it one hard line all round, and the shaved side; and the beard a mass of its own, a step under his skin)
  level: { piv: [12, 30], px: `
    ..........1222.........
    ........12334321.......
    .......1234432332......
    .222..t12443323443.....
    23343.T132332443323m...
    233443t1223443322332m..
    2233432122332222332mmL.
    .223332.11222233222mlL.
    ..122..1111111111smmlL.
    .......xyyyyyyzzssmmlL.
    .......xyyyyyyyzzsmmlL.
    .......xyyyyyyzzsbbbbb.
    .......xyysllyzsmsbbbb.
    .......xyslmllyzsmwweeL
    .......xysljmlyssmswwemL
    .......xxsljslyssmmmlslLL
    ........xsmsjmaysmmllsmLLl
    ........xxslmssmmmmllsmllLL
    ........xUyssuummmmlssmsmm.
    .........UUUUuuummlvvsj...
    .........UUUUuuuuvvvvvv...
    .........jUUUUuuuNNNNNv...
    ..........UUUUUuuuvmmv....
    ..........jUUUUuuuuvuv....
    ...........UUUUUuuuuvv....
    ...........jUUUUUuuuuv....
    ............jUUUUUuuu.....` },
  nod: { piv: [12, 29], px: `
    ...222..................
    ..23343.................
    ..233443..11221.........
    ..223343.1233432........
    ...2233t1234323443......
    ....22.x1344332332......
    .......x12333443323.....
    .......xy12233244332....
    .......xy1122332234332..
    .......xyy111222332233..
    .......xyyyy111122223mL.
    .......xyyyyyyy1111mmlL.
    .......xysslyyyzzzzmmlL.
    .......xyslmllyzssbbmmL.
    .......xysljmlyzsmbbbbL.
    .......xxsljslysmmwwbbb.
    .......xxsmsjmyssmmweeEL
    .......xaslmssmssmmmmlLL
    ........UyssuummmmmlssmLL
    ........UUUUuummmllssmlLL
    ........UUUUuuummlssmLLL.
    ........jUUUuuuuvlssmlLL.
    .........UUUUuuuvvvvsmLL.
    .........UUUUuuuuNNNvmm..
    .........jUUUUuuuuvNMv...
    ..........UUUUuuuuuvv....
    ..........jUUUUuuuvuv....
    ..........aajUUUuuu.....` },
  back: { piv: [13, 26], px: `
    ..1222..................
    .1233432................
    123443234m..............
    1244332443mL............
    1233244323mlL...........
    .122332233mmlL..........
    t1112232222zmlL.........
    23t1111111zzsmmL........
    2334xyyyyyzzzssbb.......
    23344xyyyyyyzssbbbbL....
    12334xyyyyyyzsmwwbbLL...
    .222.xyyslyyzsmmweelL...
    .....xyslmllysmmmlssmLL.
    .....xysljmlyssmmllsmmLL.
    .....xysljslyssmmmlssmm..
    .....xxsmsjmmmmmmvvvvj...
    ......xxslmssummmvvvvv....
    ......xUyssuuuuuuNNNNv...
    .......UUUUUuuuuuvvmmv...
    ........UUUUUuuuuuvvv....
    ........jUUUUUuuuuuvv....
    .........UUUUUUuuuuu.....
    .........jUUUUUUuuu......
    ..........aajjjjaa......` },
};
const FACE = { n: {}, blink: { w: GL[3], e: GL[2] }, hurt: { w: GL[2], e: GL[1], N: GL[0], M: GL[0] }, grin: { N: GL[6], M: GL[6] }, dead: { w: GL[3], e: GL[2] } };
export const HEAD = {}; for (const [k, h] of Object.entries(HEADS)) { const rows = h.px.split('\n').map((r) => r.trim()).filter(Boolean), W = max(...rows.map((r) => r.length)), R = rows.map((r) => r.padEnd(W, '.')); HEAD[k] = { piv: h.piv, eye: null }; for (const [f, m] of Object.entries(FACE)) HEAD[k][f] = grid(R, { ...HP, ...m }); R.forEach((r, y) => { const x = r.indexOf('we'); if (x >= 0 && !HEAD[k].eye) HEAD[k].eye = [x, y]; }); }

// ---------------------------------------------------------------- the parts of him
// a bent glass's limb: it swells and pinches on its way, and wavers a little to one side and the other
const bent = (a, b, ra, rb, o = {}) => { const n = o.n ?? 7, d = [b[0] - a[0], b[1] - a[1]], l = hypot(...d) || 1, s = [-d[1] / l, d[0] / l], P = [], R = []; for (let i = 0; i <= n; i++) { const t = i / n, w = sin(t * PI * (o.f ?? 2)) * (o.amp ?? 1.6), k = 1 + (o.sw ?? 0.16) * sin(t * PI * 2 * (o.g ?? 1.5) + (o.ph ?? 0)); P.push([lerp(a[0], b[0], t) + s[0] * w, lerp(a[1], b[1], t) + s[1] * w, lerp(a[2], b[2], t)]); R.push(lerp(ra, rb, t) * k); } return [P, R]; };
function leg(V, g, L, far) {
  const z = far ? g.zF : g.zN, D = far ? -0.9 : 0, sd = far ? 40 : 20, root = [...L.root, L.z], knee = [...L.knee, z], ank = [...L.ankle, z], shin = sub(L.ankle, L.knee), sl = len(shin) || 1, u = [shin[0] / sl, shin[1] / sl], n = [-u[1], u[0]], bk = n[0] <= 0 ? 1 : -1;
  const [P, R] = bent(root, knee, 6.6, 4.4, { amp: 1.2, ph: 0.6 }); V.tube(P, R, (q) => glass(q.u, q.s * 9, lum(q), 26, sd, q.x, q.y, { base: 1.2 + D * 0.5, k: 1, vary: 0.9, band: 0, top: 3 }), far ? G.legF : G.legN);
  const at = (t, b = 0) => [lerp(L.knee[0], L.ankle[0], t) + n[0] * bk * b, lerp(L.knee[1], L.ankle[1], t) + n[1] * bk * b, z], gr = far ? G.bootF : G.bootN;
  V.tube([at(0.1), at(0.26, 1.6), at(0.42, 1.9), at(0.66, 0.5), at(0.86, 0.2), at(1.02)], [4.4, 5.1, 4.9, 3.4, 3.1, 3.4], (q) => { const f = -q.s * bk; if ((q.q > 0.8 && q.q < 0.835) || (q.q > 0.5 && q.q < 0.53)) return GL[0]; if ((q.q > 0.835 && q.q < 0.86) || (q.q > 0.53 && q.q < 0.555)) return GL[far ? 3 : 5]; return f > 0.3 && f < 0.56 && q.q > 0.06 ? GL[far ? 4 : 6] : GL[clamp(floor(1.5 + lum(q) * 1.8 + D * 0.7), 1, 4)]; }, gr);
  V.tube([at(-0.05), at(0.12)], [5.8, 5.0], (q) => GL[q.q > 0.8 ? 0 : clamp(floor(2.6 + lum(q) * 2.6 + D), 1, 6)], gr, { flat0: true, flat1: true });
  const a = L.pitch * rad, fa = [cos(a), sin(a)], fb = [-fa[1], fa[0]], Q = (x, y) => [L.ankle[0] + fa[0] * x + fb[0] * y, L.ankle[1] + fa[1] * x + fb[1] * y];
  V.poly([Q(-4.6, -2.6), Q(3, -3), Q(7, -0.8), Q(13, 1), Q(16.6, 2.4), Q(17, 4), Q(-5, 4)], z + 3.4, (x, y) => { const w = [x - L.ankle[0], y - L.ankle[1]], lx = w[0] * fa[0] + w[1] * fa[1], ly = w[0] * fb[0] + w[1] * fb[1]; return GL[ly > 2.9 ? 0 : lx > 2.4 && ly < 0.4 + (lx - 2.4) * 0.17 ? (far ? 3 : 5) : lx > 10 && ly < 2.4 ? (far ? 2 : 4) : far ? 1 : 2]; }, gr);
}
// a hand of long fingers. h the wrist, u the way it points, c how far it is shut, sp how far spread
function hand(V, h, u, c, sp, z, far, flip) {
  const n = [-u[1] * flip, u[0] * flip], gr = far ? G.handF : G.handN, D = far ? -1 : 0, P = (a, b, k = 0) => [h[0] + u[0] * a + n[0] * b, h[1] + u[1] * a + n[1] * b, z + k], sk = (b) => (q) => GL[clamp(floor(3.7 + D + b + lum(q) * 2.2), 1, 6)];
  V.tube([P(-1, 0), P(3, 0.2), P(6.4, 0.3)], [2.7, 3.7, 3.5], sk(0), gr);
  for (let i = 3; i >= 0; i--) { const s = i - 1.5, L = [6.6, 8, 7.8, 6.2][i], b = P(6, s * 1.7, 1 - i * 0.5), a1 = c * 1.25 + s * sp * 0.2, a2 = c * 2.7 + s * sp * 0.24, d1 = [u[0] * cos(a1) + n[0] * sin(a1), u[1] * cos(a1) + n[1] * sin(a1)], d2 = [u[0] * cos(a2) + n[0] * sin(a2), u[1] * cos(a2) + n[1] * sin(a2)], m = [b[0] + d1[0] * L, b[1] + d1[1] * L, b[2] + 0.4], e = [m[0] + d2[0] * L * 0.86, m[1] + d2[1] * L * 0.86, m[2]];
    V.tube([b, m, e], [1.5, 1.35, 0.8], (q) => (q.s > 0.62 && i < 3 ? GL[1] : sk(i & 1 ? -0.5 : 0.1)(q)), gr); }
  { const b = P(1.6, 2.6, 2), a = 0.8 - c * 0.7, d = [u[0] * cos(a) + n[0] * sin(a), u[1] * cos(a) + n[1] * sin(a)], m = [b[0] + d[0] * 5, b[1] + d[1] * 5, b[2] + 1], e = [m[0] + lerp(d[0], u[0], 0.6) * 5, m[1] + lerp(d[1], u[1], 0.6) * 5, m[2]]; V.tube([b, m, e], [1.8, 1.5, 0.9], sk(0.3), gr); }
}
function arm(V, g, A, far, o) {
  const D = far && !o.front ? -0.8 : 0.1, sd = far ? 61 : 60, z0 = A.z, zs = far ? (o.front ? [z0 + 4, 14, 17] : [z0, z0 - 2, z0]) : [z0, z0 + 5, z0 + 6], sh = [...A.sh, zs[0]], el = [...A.el, zs[1]], hd = [...A.hand, zs[2]], gr = far ? G.armF : G.armN, d = sub(A.hand, A.el), dl = len(d) || 1, u = [d[0] / dl, d[1] / dl], fl = o.flip ?? 1;
  { const [P, R] = bent(sh, el, 5.6, 3.7, { amp: 1.4, ph: 0.4, sw: 0.14 }); V.tube(P, R, (q) => glass(q.u, q.s * 7, lum(q), 25, sd, q.x, q.y, { base: 2.3 + D, k: 1.8, vary: 1.1, band: 0.7 }), gr); }
  const wr = [A.hand[0] - u[0] * 3, A.hand[1] - u[1] * 3, zs[2]]; { const [P, R] = bent(el, wr, 3.9, 3.1, { amp: 1.2, ph: 0.2, sw: 0.12 }); V.tube(P, R, (q) => glass(q.u + 40, q.s * 5, lum(q), 25, sd, q.x, q.y, { base: 2.3 + D, k: 1.8, vary: 1.1, band: 0.7 }), gr); }
  // the cuff, turned back wide, piped with light, three buttons on it
  const c0 = [A.hand[0] - u[0] * 13, A.hand[1] - u[1] * 13, zs[2] + 0.4], c1 = [A.hand[0] - u[0] * 2, A.hand[1] - u[1] * 2, zs[2] + 0.4];
  V.tube([c0, c1], [6.2, 4.4], (q) => (q.q < 0.14 ? GL[far ? 4 : 6] : q.q < 0.24 ? GL[0] : abs(q.s - 0.45) < 0.16 && (q.q * 4) % 1 < 0.45 && q.q > 0.28 && q.q < 0.95 ? GL[far ? 4 : 6] : GL[clamp(floor(2.7 + D + lum(q) * 2.4), 1, 5)]), far ? G.cuffF : G.cuffN, { flat0: true, flat1: true });
  V.tube([c1, [A.hand[0] + u[0] * 0.6, A.hand[1] + u[1] * 0.6, zs[2]]], [3.6, 3.2], () => GL[far ? 3 : 6], far ? G.cuffF : G.cuffN, { flat0: true, flat1: true });
  if (!o.none) hand(V, A.hand, o.ha === undefined ? u : dirA(o.ha), o.c ?? 0.2, o.sp ?? 0.6, zs[2] + 1.5, far && !o.front, fl);
  return zs[2];
}
// an arm of his with no man on it, come out of a glass that he put it into (_mirror_kit.mjs): what is short of the glass (x < cut) is still inside
export function lone(p) {
  VO ||= new Vol(W, H, OX, OY); const V = VO.clear(), F = new Frame(W, H, OX, OY); arm(V, null, { sh: p.sh, el: p.el, hand: p.hand, z: 0 }, false, { c: p.c, sp: p.sp, ha: p.ha, flip: p.flip });
  const R = V.resolve(), im = R.img; F.img = im; finish(im, R.grp, R.dep, {}); F.finish({ selout: false }); for (let y = 0; y < H; y++) for (let x = 0; x < OX + (p.cut ?? -999); x++) im.d[y * W + x] = 0; return im;
}
// the short cape over his shoulder and the top of the sleeve, its edge in splinters
function cape(V, g, A, far) {
  const cu = sub(A.el, A.sh), cl = len(cu) || 1, u = [cu[0] / cl, cu[1] / cl], z = A.z + 0.8, D = far ? -0.8 : 0, L = 19, P = [-3, 0, 5, 11, L].map((a) => [A.sh[0] + u[0] * a, A.sh[1] + u[1] * a, z + max(0, a) * 0.16]);
  V.tube(P, [4.4, 6.2, 6.9, 7.6, 8.4], (q) => { const w = q.s * 11 + 40, [e, lit] = splint(L + 3.6 - q.u, w, 8.2, 7, far ? 9 : 2); if (e < 0) return 0; if (e < 1.3) return GL[lit ? (far ? 4 : 5) : far ? 1 : 2]; return glass(q.u + 3, w, lum(q), 21, far ? 72 : 70, q.x, q.y, { base: 2.8 + D, k: 1.9, vary: 1.1 }); }, far ? G.armF : G.cape, { flat1: true });
}
const cr = (a, b, c, d, t) => { const t2 = t * t, t3 = t2 * t; return a.map((_, k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3)); };
// a hem in splinters, no two alike: d px left to the hem, at w px round it -> how far inside the splinter a pixel is, and whether that edge of it takes the light
const splint = (d, w, step, deep, seed) => { const c = floor(w / step), f = w / step - c, m = 0.3 + 0.4 * h1(c + seed), k = f < m ? f / m : (1 - f) / (1 - m), D = deep * (0.45 + 0.75 * h1(c * 3 + seed)); return [d - (1 - k) * D + (h1(c * 7 + seed) - 0.5) * deep * 0.5, f < m]; };
function skirts(V, N) {
  const SU = 3, half = [N.slice(0, TH / 2), N.slice(TH / 2), [N[TH / 2 - 1], N[TH / 2]]];
  half.forEach((H, side) => { const m = H.length, J = (m - 1) * SU + 1, K = (KN - 1) * SU + 1, KM = side > 1 ? 3 * SU + 1 : K, rows = [], pick = (A, i) => A[clamp(i, 0, A.length - 1)];
    const cols = H.map((th) => Array.from({ length: K }, (_, k) => { const i = min(KN - 2, floor(k / SU)); return cr(pick(th, i - 1), pick(th, i), pick(th, i + 1), pick(th, i + 2), k / SU - i); }));
    for (let k = 0; k < KM; k++) rows.push(Array.from({ length: J }, (_, j) => { const i = min(m - 2, floor(j / SU)); return cr(pick(cols, i - 1)[k], pick(cols, i)[k], pick(cols, i + 1)[k], pick(cols, i + 2)[k], j / SU - i); }));
    const jOf = (j) => j / SU + (side > 1 ? TH / 2 - 1 : side * (TH / 2));
    V.mesh(rows, (q) => { const jj = jOf(q.j), t = q.i / (K - 1), L = drop(jj), w = jj * 6.4, [end, lit] = splint((1 - t) * L - 1.5, w + 30, 11.5, 15, 5); if (end < 0) return 0;
      if (q.back) return end < 1.2 ? GL[4] : GL[clamp(floor(1.2 + lum(q) * 1.2), 1, 2)];
      if (end < 1.5) return GL[lit ? 5 : 2]; const e = side > 1 ? 9 : side ? (J - 1 - q.j) / SU : q.j / SU; if (e < 0.34 && t > 0.02) return GL[4]; if (e < 0.6 && t > 0.02) return GL[1];
      return glass(t * L + 50, w, lum(q), 31, 33, q.x, q.y, { base: 2.5, k: 2, vary: 1.5, long: 0.6 }); }, G.tail); });
}
const RINGS = [[-5, 7.4, 9.6], [1, 7.2, 9.6], [6, 6.6, 9], [11, 6, 8.2], [17, 6.2, 8.4], [24, 7, 9.6], [31, 7.8, 11.4], [37, 8, 12.8], [42, 7.4, 13], [45, 6, 10.4], [47.5, 4.8, 7.4], [50, 3.8, 5]], NC = 40, CAPE = 29;
function trunk(V, g, p) {
  const rows = [], arc = [], br = p.br || 0;
  for (const [u, a, b] of RINGS) { const row = [], s = [0], ch = u > 17 && u < 42 ? br : 0; for (let j = 0; j <= NC; j++) { const th = (j / NC) * 2 * PI - PI, ct = cos(th), st = sin(th); row.push(g.at(u, sign(ct) * abs(ct) ** 0.8 * (a + ch), sign(st) * abs(st) ** 0.8 * b)); if (j) { const q = row[j - 1], w = row[j]; s.push(s[j - 1] + hypot(q[0] - w[0], q[1] - w[1], q[2] - w[2])); } } rows.push(row); arc.push(s.map((v) => v - s[NC / 2])); }
  V.mesh(rows, (q) => { const i = clamp(floor(q.i), 0, RINGS.length - 2), t = q.i - i, u = lerp(RINGS[i][0], RINGS[i + 1][0], t), j = clamp(floor(q.j), 0, NC - 1), k = q.j - j, s = lerp(lerp(arc[i][j], arc[i][j + 1], k), lerp(arc[i + 1][j], arc[i + 1][j + 1], k), t), full = lerp(arc[i][NC], arc[i + 1][NC], t), as = abs(s), v = lum(q);
    if (u >= 5 && u < 9.6) return as < 2.9 && as > 1.4 || as < 2.9 && (u < 6.2 || u > 8.4) ? GL[6] : as < 1.4 ? GL[1] : GL[u > 8.8 ? 3 : u < 5.8 ? 0 : clamp(floor(1 + v * 1.6), 0, 2)];   // the belt, and its buckle
    if (u > 9.6) { const op = u < 14 ? 1.4 : lerp(1.4, 6.4, clamp((u - 14) / 26)), lp = u < 13 ? 0 : u < 36 ? lerp(1, 5.6, (u - 13) / 23) : lerp(5.6, 2.6, (u - 36) / 10);
      if (as < op) { if (u > 47) return SC[1]; if (u > 36 && as < op - 1.6) return GL[(floor(u / 2.4) & 1) ? 5 : 6]; if (as < 1.1 && (u % 4.6) < 1.9) return GL[(u % 4.6) < 0.8 ? 4 : 6]; return GL[clamp(floor(1.4 + v * 1.3), 1, 3)]; }   // the waistcoat, its buttons, the shirt
      if (as < op + lp) return as > op + lp - 1.5 ? GL[4] : as < op + 1 ? GL[1] : GL[clamp(floor(2.4 + v * 1.8), 2, 3)]; if (as < op + lp + 1.2 && lp > 1) return GL[0]; }
    if (u > 9.6) { const [e, lit] = splint(u - CAPE + 2.4, s + 60, 9, 7, 4); if (e > -1.3 && e < 0) return GL[0]; if (e >= 0 && e < 1.4) return GL[lit ? 5 : 3]; }
    if (as > full / 2 - 0.7 && u > 9.6 && u < CAPE) return GL[0];
    return glass(u + 9, s, v, 25, u > CAPE ? 17 : 12, q.x, q.y, { base: 2.4, k: 1.9, vary: 1.3, long: 0.8, up: 1 }); }, G.trunk);
}
function neck(V, g) {
  const n0 = g.neck, n1 = g.head, mid = [lerp(n0[0], n1[0], 0.55), lerp(n0[1], n1[1], 0.55)];
  V.tube([[...n0, 0.5], [...mid, 0.5], [...n1, 0.5]], [4.6, 4.2, 4.2], (q) => GL[clamp(floor(3 + lum(q) * 2.2), 2, 5)], G.trunk);
  // four turns of the scarf, wound up the length of it to his jaw
  for (let k = 0; k < 4; k++) { const t = 0.06 + k * 0.27, c = [lerp(n0[0], n1[0], t), lerp(n0[1], n1[1], t)], u = g.nu, f = [-u[1], u[0]], w = 6.8 - k * 0.55, P = [-1, -0.4, 0.3, 1].map((s, i) => [c[0] + f[0] * s * w + u[0] * [1.6, -0.4, -1.4, -1.6][i], c[1] + f[1] * s * w + u[1] * [1.6, -0.4, -1.4, -1.6][i], 8 - abs(s) * 2 - k * 0.3]);
    V.tube(P, [1.6, 2.6, 2.6, 1.5], (q) => SC[q.s < -0.5 ? 4 : q.s < 0.1 ? 3 : q.s < 0.62 ? 2 : 1], G.scarf); }
  // his collar, stood up as high as his jaw, in splinters
  const rows = [[TORSO - 6, 5.6, 8, 0], [TORSO - 1, 6, 7.6, -0.6], [TORSO + 5, 7, 8, -1.6], [TORSO + 11, 8.6, 9, -3.4]].map(([u, a, b, o]) => Array.from({ length: 25 }, (_, j) => { const th = (128 - j * 10.67) * rad; return g.at(u, -cos(th) * a + o, sin(th) * b); }));
  V.mesh(rows, (q) => { const e = 3 - q.i - 0.62 * abs(((q.j / 3.4) % 1) - 0.5) * 2 - max(0, abs(q.j - 12) - 7) * 0.24; if (e < 0) return 0; return q.back ? GL[e < 0.22 ? 4 : 1] : e < 0.24 ? GL[6] : glass(q.i * 5, q.j * 1.6, lum(q), 14, 90, q.x, q.y, { base: 2.3, k: 2, up: 1 }); }, G.collar);
}
// the sabre: a splinter as long as a man, and the glass it came out of was bent: its edge goes in and out
export function sabre(V, h, ai, z, o = {}) {
  const u = ANGLES[ai].u, n = [u[1], -u[0]], Q = (a, b) => [h[0] + u[0] * a + n[0] * b, h[1] + u[1] * a + n[1] * b], M = REACH + 6, top = [], bot = [], wob = (a) => ((a / M) ** 2) * 17 - (a / M) * 9, wide = (a) => lerp(3.3, 2.2, a / M) * clamp((M - a) / 26, 0, 1) ** 0.8;
  V.poly([Q(-11, -1.4), Q(-10, 2), Q(4, 2), Q(4, -2)], z, (x, y) => { const a = (x - h[0]) * u[0] + (y - h[1]) * u[1]; return SC[floor((a + 20) / 2.4) & 1 ? 1 : 3]; }, G.blade);
  for (let a = 3; a <= M; a += 1.5) { top.push(Q(a, wob(a) + wide(a))); bot.unshift(Q(a, wob(a) - wide(a))); }
  V.poly([...top, ...bot], z - 0.2, (x, y) => { const a = (x - h[0]) * u[0] + (y - h[1]) * u[1], b = (x - h[0]) * n[0] + (y - h[1]) * n[1] - wob(a); return GL[a < 6 ? 2 : b < -wide(a) * 0.3 ? 6 : b > wide(a) * 0.4 ? 2 : a > 30 && a < 52 ? 5 : 4]; }, G.blade);
  return Q(M, wob(M));
}

// ---------------------------------------------------------------- the picture
export const W = 460, H = 330, OX = 210, OY = 300; let VO = null;
export function draw(p, o = {}) {
  VO ||= new Vol(W, H, OX, OY); const V = VO.clear(), F = new Frame(W, H, OX, OY), g = p.g || solve(p);
  if (p.cloth || !p.nocoat) skirts(V, p.cloth || hang([{ ...p, g, d: 1 }], false)[0]);
  leg(V, g, g.legF, true); leg(V, g, g.legN, false); trunk(V, g, p); neck(V, g);
  const sw = p.w !== null && p.w !== undefined && o.sword !== 0, zF = arm(V, g, g.armF, true, { c: p.wF && sw ? 0.95 : p.cf, sp: p.sf, ha: p.haF, front: p.front, flip: p.fF, none: p.noF }), zN = arm(V, g, g.armN, false, { c: !p.wF && sw ? 0.95 : p.cn, sp: p.sn, ha: p.haN, flip: p.fN });
  cape(V, g, g.armF, true); cape(V, g, g.armN, false);
  const HD = HEAD[p.head || 'level'], him = HD[p.face || 'n'], hx = rnd(g.head[0] - HD.piv[0]), hy = rnd(g.head[1] - HD.piv[1] + 3); V.sprite(him, hx, hy, p.headUp ? 60 : 13, G.head);
  let tip = null; if (sw) { const A = p.wF ? g.armF : g.armN, d = sub(A.hand, A.el), l = len(d) || 1; tip = sabre(V, [A.hand[0] + (d[0] / l) * 5, A.hand[1] + (d[1] / l) * 5], snapA(p.w), (p.wF ? zF : zN) + 3); }
  const R = V.resolve(), im = R.img; F.img = im; finish(im, R.grp, R.dep, p); F.finish({ selout: false });
  const f = [-g.nu[1], g.nu[0]], kn = [lerp(g.neck[0], g.head[0], 0.4) - f[0] * 6, lerp(g.neck[1], g.head[1], 0.4) - f[1] * 6];
  return { L: im, sc: kn.map(rnd), hand: g.armN.hand.map(rnd), handF: g.armF.hand.map(rnd), tip: tip && tip.map(rnd), eye: HD.eye ? [hx + HD.eye[0], hy + HD.eye[1]] : null, head: [hx + 12, hy + 14], g };
}
function finish(im, grp, dep, p) {
  const w = im.w, h = im.h, src = Uint32Array.from(im.d), IDX = new Map(GL.map((c, i) => [c, i])), SKIP = (g) => g === G.head || g === G.blade;
  if (!p.air) for (let y = OY; y < h; y++) for (let x = 0; x < w; x++) { im.d[y * w + x] = 0; src[y * w + x] = 0; }
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (!src[i] || SKIP(grp[i])) continue; for (const k of [i + 1, i - w, i - 1, i + w]) if (src[k] && grp[k] !== grp[i] && dep[k] - dep[i] > 0.9) { im.d[i] = grp[i] === G.scarf ? SC[0] : GL[0]; break; } }
  for (let pass = 0; pass < 2; pass++) { const s = Uint32Array.from(im.d); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x, c = s[i]; if (!c || SKIP(grp[i])) continue; const nb = [s[i - 1], s[i + 1], s[i - w], s[i + w]]; if (nb.includes(c)) continue; if ([s[i - w - 1], s[i - w + 1], s[i + w - 1], s[i + w + 1]].includes(c)) continue;
    const same = nb.filter((q) => q); if (same.length < 2) { if (!same.length) im.d[i] = 0; continue; } im.d[i] = same.sort((a, b) => same.filter((q) => q === b).length - same.filter((q) => q === a).length)[0]; } }
  const s = Uint32Array.from(im.d); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x, k = IDX.get(s[i]); if (k === undefined || SKIP(grp[i]) || s[i - w] || !(s[i - 1] || s[i + 1])) continue; if ([1, 2, 3, 4, 11, 15].includes(grp[i])) im.d[i] = GL[k < 3 ? 4 : min(6, k + 1)]; }
}
// how he stands: stooped, his head out before him, his hands down by his shins
export const STAND = { hip: [-6, 80], lean: 13, bow: 26, yaw: 34, yawP: 18, fn: [-14, ANK, 0], ff: [14, ANK, 0], hN: [16, 34], hF: [40, 36], eN: 1, eF: 1, nk: 14, w: -28, cw: 4 };
// the way the blade came: thin, hard, in the glass's own light. [points from his feet, px thick]
export const DIM = new Map([...GL.map((c, i) => [c, GL[[0, 0, 0, 1, 2, 3, 4][i]]]), ...SC.map((c, i) => [c, SC[max(0, i - 2)]])]);   // (as he is inside a glass: two steps down, but for his eyes)
export const dim = (L) => { for (let i = 0; i < L.d.length; i++) { const c = DIM.get(L.d[i]); if (c) L.d[i] = c; } return L; };
export function paint(p) {
  const r = draw(p), L = r.L; if (p.sm) smear(L, p.sm.p.map(([x, y]) => [x, -y]), [GL[4], GL[5], GL[6]], OX, OY, p.sm.r ?? 3); if (p.sm) for (let k = (OY + 1) * W; k < L.d.length; k++) L.d[k] = 0;
  if (p.shed !== undefined) shed(L, p); if (p.dim) dim(L);
  return { layers: { body: L }, at: { sc: r.sc, hand: r.hand, handF: r.handF, tip: r.tip, eye: r.eye, head: r.head } };
}
// the panes of him coming away, the top ones first, and the man who was under them
function shed(L, p) {
  const U = small(p.under, {}), un = new Img(W, H), X = OX + p.at, on = new Uint8Array(W * H); for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) { const c = U.L.d[y * SW + x], a = X + x - SX, b = OY + y - SY; if (c && a >= 0 && a < W && b >= 0 && b < H) un.d[b * W + a] = c; }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = y * W + x; if (!L.d[k]) continue; const [d, id] = crack((x - OX) * 0.8 + 90, y - OY + 200, 17, 7), v = id * 0.28 + (1 - clamp((OY - y) / 100)) * 0.72; if (v >= p.shed && !(d < 0.7)) on[k] = 1; else if (v >= p.shed) on[k] = 2; }
  for (let k = 0; k < L.d.length; k++) { const c = L.d[k]; if (!on[k]) L.d[k] = un.d[k]; else if (on[k] === 2 || !on[k + 1] || !on[k - W]) L.d[k] = c === GL[0] ? GL[0] : on[k] === 2 ? GL[0] : GL[6]; }
}
