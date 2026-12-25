// The Kite-knight, on the knights' own bones (tools/art/foes/panoply, imported and never changed). The lightest harness
// in the garrison, worn by the only man of it who is never on the wall: black mail and a swallow-tailed sallet, plate at the breast and
// the shoulder alone, hung by a strap under a war-kite of blood-red sailcloth on three ash spars, Velscour's V in gold on
// the face of it, and moored by one long line to a winch on the stones. He hangs on the wind, noses down, and comes with a
// lance. No blade reaches him well up there: but a boot on the sail breaks the cross-spar, and then he is a man on foot in a net.
import { PAL, V3, metal, step, lum, nq, clamp, lerp, eyeOf, fin, cuirass, clothPaint, TABARD, VEE } from '../../panoply/body.mjs';
import { haft, spike, edgeOf } from '../../panoply/arms.mjs';
import { knight, f } from '../../panoply/rig.mjs';
import { breath, recoil, fall } from '../../panoply/drill.mjs';
import { Frame } from '../../../rig.mjs';
const { add, sub, mix, unit, cross } = V3, FG = PAL.FOES_GARRISON, GD = PAL.ENV.gold, WD = PAL.ENV.wood, LE = PAL.HERO.leather, ST = FG.steel, BK = FG.black, VOID = BK[0], NB = PAL.ENV.carpet, BL = PAL.PHOBOS.blood, rad = Math.PI / 180, S = Math.sin;
export const K = 1.02;
const tone = (R, v, cuts, d = 0) => R[clamp(step(v, cuts) + d, 0, R.length - 1)];

// ---- the sallet: a long tail behind, one slit, a keel over the crown drawn out into two short swallow tails, one over the other, steel tipped with gilt
const HELM = { square: 0.88, rows: [[-1.6, 3.4, 8.6, 4.8], [0.4, 4.8, 7.6, 5], [3.2, 5.8, 6.2, 5.2], [6.4, 6, 5.8, 5.3], [9.2, 5, 5.4, 4.9], [11.2, 3.2, 4, 3.4], [12.6, 1.2, 1.8, 1.4], [12.9, 0, 0.2, 0.1]],
  bump: (h, th) => { const a = Math.abs(th); return a < 34 && h < 6 && h > 0 ? (1 - a / 34) * 1.7 : 0; },
  paint(c, { h, th, a, n }) {
    if (h < 0.6 && a < 60) return LE[lum(n) > 0.4 ? 3 : 2]; if (h > 4.8 && h < 6.6 && a < 76) return th > 8 && th < 30 ? eyeOf(c, 3) : VOID; if (h >= 6.6 && h < 7.5 && a < 84) return GD[lum(n) > 0.4 ? 4 : 2];
    if (a > 100 && h < 1) return GD[lum(n) > 0.3 ? 3 : 2]; if (a < 5) return metal(ST, n, 2); if (a > 84 && a < 90 && h < 6) return ST[1]; return metal(ST, n, h < 4.8 && a < 76 ? 0 : 0); },
  extra(c, J) { if (!c.p.sleek) for (const s of [1, -1]) fin(c, J, s > 0 ? [[9, 1], [12, 0], [12.4, -4], [12.8, -8], [14.4, -12], [11.4, -9.6], [9.6, -6], [8.6, -3]] : [[9.6, 1.6], [13.4, 1], [15.4, -2], [18.2, -5], [21, -7.4], [16.4, -7], [12.8, -4.6], [10.6, -2]], (a, b) => ((s > 0 ? b < -8.6 : a > 17) ? GD[4] : (s > 0 ? a > 11.6 + b * 0.02 : a - 14 > -b * 0.9) ? ST[5] : ST[s > 0 ? 3 : 2]), { r: s * 1.2, splay: s * 0.2, g: 'tail' + s }); } };

// ---- the lance: ash, bound in red, a leaf head as long as a hand, a small round guard; two streamers of its own would only hide it
const TIP = 58;
const lance = (c, h, U, p) => { const W = edgeOf(U, p.wr || 0), k = c.k; haft(c, h, U, -20, TIP - 10, 1.25, { ramp: WD, base: 2, wrap: [[-4, 5, LE], [20, 24, BL], [TIP - 14, TIP - 10, GD]], cap: ST });
  c.tube([add(h, U, 7.6 * k), add(h, U, 5.6 * k)], [1.8, 4.4], (q) => (q.q > 0.8 ? GD[lum(nq(q)) > 0.4 ? 4 : 2] : metal(ST, nq(q))), 'weapon', { flat0: true, flat1: true });
  c.V.panel(add(h, U, (TIP - 11) * k), U, W, [[0, -1], [2.4, -3], [7, -1.9], [13, 0], [7, 1.9], [2.4, 3], [0, 1]].map((q) => q.map((v) => v * k)), (a, b) => (Math.abs(b) < 0.5 ? ST[3] : b * (W[1] < 0 ? 1 : -1) > 0 ? ST[6] : ST[4]), c.G('weapon'), { lift: 0.4, edge: 0.5 }); };

// ================================================================ the kite. Its own frame: s along the keel from the nose (0)
// to the tail (1), r across it (-1 far, 1 near). kt: { at [x, h, z] the crossing of its spars, u the keel's way (towards the
// nose), w the cross-spar's way (to the near side), b how full of wind, fold 0..1 (the cross-spar broken: the wings fall in),
// fl the flutter's phase }
const LEN = 60, WID = 31, CROSS = 0.36;
const half = (s) => (s < CROSS ? WID * Math.pow(s / CROSS, 0.86) : WID * (1 - Math.pow((s - CROSS) / (1 - CROSS), 1.18) * 0.93));
const norm = (kt) => { const u = unit(kt.u), n = unit(cross(kt.u, kt.w)); return { u, n: n[1] < 0 || (Math.abs(n[1]) < 0.35 && n[0] < 0) ? n : n.map((v) => -v), w: unit(kt.w) }; };
const kitePt = (kt, F, s, r) => { const o = [kt.at[0], -kt.at[1], kt.at[2] ?? -8], h = half(clamp(s)), fold = kt.fold || 0, belly = Math.sin(Math.min(1, s * 1.1) * Math.PI) * (1 - r * r) * 8 * (kt.b ?? 1), a = Math.abs(r), sc = a * (1 - s) * 0; let y = r * h, d = belly - sc;
  // broken, each wing hangs from the keel
  if (fold) { const ang = fold * 72 * rad; y = r * h * Math.cos(ang) * (r > 0 ? 1 : 0.86); d -= a * h * S(ang); }
  // the free edge behind the cross-spar beats
  if (s > CROSS) d += S((kt.fl || 0) + s * 9 + (r > 0 ? 0 : 2)) * a * 2.6 * (kt.beat ?? 1) * (s - CROSS);
  return add(add(add(o, F.u, (CROSS - s) * LEN * K), F.w, y * K), F.n, d * K); };
const scal = (r) => { const t = (Math.abs(r) * 3) % 1; return S(t * Math.PI) * 0.1; };                       // the trailing edge is cut in scallops between its ribs
// half of a broken spar: it stands out of the sail past where it broke, and ends in pale splinters
const PALE = [WD[4], WD[5], PAL.PHOBOS.bone[4], PAL.PHOBOS.bone[5]];
function snapped(c, a, b, s, line) { const U = unit(sub(a, b)), e = add(a, U, (s > 0 ? 9 : 6) * K); line([b, a, e], 1.3, 1.3, WD, 'spar', 5); for (const [d, l] of [[-0.42, 4.4], [0.06, 6.6], [0.5, 3.6]]) { const v = [U[0] * Math.cos(d) - U[1] * S(d), U[0] * S(d) + U[1] * Math.cos(d), 0]; line([e, add(e, v, l * K)], 1.1, 0.45, PALE, 'splinter', 5.4); } }
// the sail when it is down: thrown over his near shoulder and his back in heavy folds and trailing on the stones behind, its hem in the
// dust, one end of the spar standing up out of it. dp: { x how far it trails, l how high it is lifted, w the folds' phase }
function drape(c, dp) {
  const g = c.g, sh = g.at(15.6, 1, 6.4), bk = g.at(15, -5, 0), N = 34, M = 12, X = -36 - (dp.x || 0), lift = dp.l || 0, w = dp.w || 0;
  const RG = [[sh[0] + 6 * K, sh[1] + 1.5 * K], [sh[0], sh[1] - 2.6 * K], [bk[0] - 2 * K, bk[1] - 3.4 * K], [bk[0] - 9 * K, bk[1] + 4 * K], [-25 * K, (-12 - lift) * K], [-33 * K, -6 * K], [X * K, -2.4 * K]], HM = [0.42, 0.62, 0.9, 1, 1, 1, 1];
  const at = (A, t) => { const u = t * (A.length - 1), i = Math.min(A.length - 2, Math.floor(u)), f = u - i, e = f * f * (3 - 2 * f); return Array.isArray(A[0]) ? A[i].map((v, k) => lerp(v, A[i + 1][k], e)) : lerp(A[i], A[i + 1], e); };
  const rows = Array.from({ length: N + 1 }, (_, i) => { const t = i / N, [x, y] = at(RG, t), h = at(HM, t), fold = S(t * 26 + w) * (0.4 + t); return Array.from({ length: M + 1 }, (_, j) => { const r = j / M, yy = y + (-0.6 - y) * h * r; return [x + fold * r * 1.5 * K + (t > 0.5 ? r * -2.4 * K : r * 1.5 * K), yy, 15 + r * 9 + fold * r * 3.4]; }); });
  const G = c.G('sail'); c.soft.add(G); c.V.mesh(rows, (q) => { const r = q.j / M, t = q.i / N, L = [q.nx, q.ny, q.nz]; if (r > 0.945 || t < 0.03 || t > 0.985) return GD[Math.cos(t * 26 + w) > 0.2 ? 3 : 2]; if (r > 0.88) return BL[0]; const f = Math.cos(t * 26 + w); let i = f > 0.62 ? 4 : f > -0.1 ? 3 : f > -0.72 ? 2 : 1; if (r < 0.14) i = Math.max(3, i); if (lum(L) < 0.1) i--; return BL[clamp(i, 0, 5)]; }, G);
  const line = (P, r0, r1, R, n) => c.V.tube(P.map((p) => [p[0], p[1], p[2] ?? 12]), P.map((_, i) => lerp(r0, r1, i / (P.length - 1)) * K), (q) => tone(R, lum(nq(q)), [0.1, 0.6], R === PALE ? 1 : 2), c.G(n)), a = [-24 * K, (-7 - lift) * K, 8], b = [-31 * K, (-27 - lift) * K, 8]; line([a, b], 1.4, 1.3, WD, 'spar'); const U = unit(sub(b, a)); for (const [d, l] of [[-0.45, 4], [0.05, 6.4], [0.5, 3.4]]) line([b, add(b, [U[0] * Math.cos(d) - U[1] * S(d), U[0] * S(d) + U[1] * Math.cos(d), 0], l * K)], 1.1, 0.45, PALE, 'splinter');
  const P = [[X * K, -1.6 * K, 10]]; for (let i = 1; i < 6; i++) P.push([(X - i * 2.6) * K, -1.2 * K, 10]); c.V.tube(P, P.map(() => 1.3 * K), (q) => GD[Math.floor(q.u / 5) % 2 ? 3 : 2], c.G('streamer0'));
}
function kite(c, kt) {
  const F = norm(kt), N = 26, M = 24, rows = Array.from({ length: N + 1 }, (_, i) => Array.from({ length: M + 1 }, (_, j) => kitePt(kt, F, i / N, (j / M) * 2 - 1)));
  const G = c.G('sail'); c.soft.add(G); const seen = F.n[2] * 1, V = kt.v ? VEE(kt.v, GD, BL[0]) : null, o = kitePt(kt, F, kt.vs ?? 0.4, 0); if (V) for (const q of GD) c.keep.add(q);
  c.V.mesh(rows, (q) => { const s = q.i / N, r = (q.j / M) * 2 - 1, a = Math.abs(r), px = a * half(s), L = [q.nx, q.ny, q.nz], under = kt.under;
    if (s > 0.62 && s > 1 - scal(r) - 0.02 * a) return 0; if (kt.rip && Math.abs(r + 0.42 - (s - 0.4) * 0.5) < 0.05 + 0.05 * S(s * 30) && s > 0.22 && s < 0.86) return 0;
    if (V) { const v = V(q.x - Math.round(o[0]), q.y - Math.round(o[1])); if (v) return v; }
    const edge = (half(s) - px); if (s < CROSS ? edge < 1.7 : edge < 1.6) return under ? BL[1] : GD[lum(L) > 0.5 ? 3 : 2];
    let i = step(lum(L), [0.12, 0.44, 0.76]) + (under ? 0 : 1); const seam = Math.abs(((a * 3) % 1) - 0.5) > 0.44 && a > 0.1; if (seam) i--; if (s > 0.5 && ((a * 6 + s * 2) % 1) < 0.16) i--;
    return BL[clamp(i, 0, under ? 3 : 4)]; }, G);
  // the spars: the keel, the two arms of the cross-spar, bound where they meet
  const line = (P, r0, r1, R, g, z = 0.8) => c.V.tube(P.map((p) => [p[0], p[1], p[2] + z]), P.map((_, i) => lerp(r0, r1, i / (P.length - 1)) * K), (q) => tone(R, lum(nq(q)), [0.1, 0.6], 2), c.G(g));
  const keel = []; for (let i = 0; i <= 10; i++) keel.push(kitePt(kt, F, -0.03 + i * 0.102, 0)); if (V) { line(keel.slice(0, 5), 1.2, 1, WD, 'spar'); line(keel.slice(4).map((q) => [q[0], q[1], q[2] - 3]), 1, 0.8, WD, 'spar', 0); } else line(keel, 1.2, 0.8, WD, 'spar', kt.under ? 1.6 : 0.9);   // (under the V the keel runs behind the cloth)
  for (const s of [1, -1]) { const P = []; for (let i = 0; i <= 6; i++) P.push(kitePt(kt, F, CROSS + (i / 6) * 0.02, (s * i * 1.05) / 6)); if (kt.fold) snapped(c, P[1], P[5], s, line); else line(P, 1.15, 0.7, WD, 'spar', kt.under ? 1.6 : 0.9); }
  if (!kt.fold) c.V.ball(add(kitePt(kt, F, CROSS, 0), [0, 0, 1], 2), 1.9 * K, (q) => tone(GD, lum(nq(q)), [0.1, 0.6], 2), c.G('spar'));
  // the bridle: four lines from the spars to the ring at his back, and the strap
  if (kt.ring !== null) { const g = c.g, ring = kt.ring || g.at(14, -7, 0), ln = (p) => c.V.tube([p, ring], [0.5, 0.5], () => LE[4], c.G('line')); for (const p of [kitePt(kt, F, 0.06, 0), kitePt(kt, F, 0.82, 0), kitePt(kt, F, CROSS, 0.72), kitePt(kt, F, CROSS, -0.72)]) ln(p); c.V.ball(ring, 1.5 * K, (q) => tone(GD, lum(nq(q)), [0.1, 0.6], 2), c.G('line')); }
  // two streamers from the tail of it, blown out down the wind
  const T = kt.tail || [-1, 0.25], end = kitePt(kt, F, 1, 0), way = (i) => { const a = (T[2] || 0) * (i / 9) ** 1.2 * rad; return [T[0] * Math.cos(a) - T[1] * S(a), T[0] * S(a) + T[1] * Math.cos(a)]; }; for (const j of [0, 1]) { const P = [end]; for (let i = 1; i <= 9; i++) { const q = P[i - 1], [tx, ty] = way(i); P.push([q[0] + tx * 3.4 * K, q[1] + (ty * 3.4 + S((kt.fl || 0) + i * 0.75 + j * 1.9) * (0.7 + i * 0.13)) * K, end[2] - 1 - j * 2]); }
    c.V.tube(P, P.map((_, i) => (i > 8 ? 0.6 : 1.6) * K), (q) => { const k = Math.floor(q.u / 6.4) % 2, R = j ? BL : GD; return R[clamp((j ? 2 : 2) + (k ? 1 : 0) + (q.s < 0 ? 1 : 0) - (j ? 1 : 0), 0, 5)]; }, c.G('streamer' + j)); }
}

const KNIGHT = knight({
  id: 'kiteknight', k: K, loom: 3, M: ST, trim: GD, under: BK, mailArms: true, wlen: TIP + 2, helm: HELM, helmK: 1.06, armG: 0.92, legG: 0.94, chestW: 0.94, frame: [300, 250, 160, 190],
  stand: { hip: [0, 34], lean: 3, yaw: 34, hn: [10, 30, 10], w: 168, hf: [8, 28, -8], fn: [6, 0, 0], ff: [-6, 0, 0] }, pauld: { r: 5.4, n: 2, len: 2.6 }, pauldF: { rim: 0 }, faulds: { n: 1, u1: -0.6 }, tassets: { len: 0.4 }, weapon: lance,
  chest: (c, q) => { const { u, v, a, n } = q; if (u < 4.2) return u > 3 ? GD[lum(n) > 0.4 ? 3 : 2] : LE[2]; for (const s of [-1, 1]) if (Math.abs(v - s * (3.4 + (u - 9) * 0.22)) < 1.05) return LE[lum(n) > 0.45 ? 4 : 2]; if (Math.abs(u - 9.6) < 0.95 && a > 3.4) return LE[lum(n) > 0.45 ? 4 : 2]; return cuirass(c, q); },
  cloth: [TABARD({ len: 15, arc: 62, n: 7, wide: 18, u: 2.8, wid: 7, dep: 6, flare: 0.5, paint: clothPaint({ ramp: BL, line: BK, hem: GD, folds: 3.4 }) }), TABARD({ back: true, len: 18, arc: 62, n: 7, wide: 18, u: 2.8, wid: 7, dep: 6, flare: 0.5, paint: clothPaint({ ramp: BL, line: BK, hem: GD, folds: 3.4 }) })],
  before: (c) => { if (c.p.dp) drape(c, c.p.dp); else if (c.p.kt) kite(c, c.p.kt); } });
const P0 = KNIGHT.P, P = (o) => P0({ air: 1, ...o });

// ---- how the kite rides over him. Hung upright: face to the eye, its nose up and to the wind. Lying along the wind: over his back
const UP = (fl, o = {}) => ({ at: [-9, 101, -10], u: [0.3, -0.92, 0.18], w: [0.84, 0.3, 0.5], fl, v: 23, vs: 0.41, tail: [-0.8, 0.5], ...o });
const FLAT = (fl, a, o = {}) => { const c = Math.cos(a * rad), s = S(a * rad); return { at: [-3 * c + s * 18, 21 + s * 3 + c * 18, -4], u: [c, s, 0.1], w: [-0.12 - s * 0.3, 0.42 * c, 0.9], fl, b: 0.8, tail: [-c, -s + 0.1], ...o }; };
// lying in the strap, a shin's height over the stones at the bottom of it: a the way he goes (down +), the lance out along it
const lie = (a, i, o = {}) => { const c = Math.cos(a * rad), s = S(a * rad), q = (x, y) => [x * c + y * s, 20 - x * s + y * c], hip = [-6 * c, 20 + 6 * s], N = q(13, -6), H = q(13, -2), n = q(-34, -1 + S(i * 1.6) * 1), m = q(-33, 3 - S(i * 1.6) * 1);
  return P({ hip, lean: 82 + a, curl: -6, loom: 0, yaw: 26, ha: -25, hn: [...N, 9], w: 90 - a, embed: 60, hf: [...H, -8], handF: 'fist', fn: [...n, 72 + a], ff: [...m, 76 + a], fnz: 4, eye: 1, sleek: 1, kt: FLAT(i * 2.1, a), ...o }); };

function clips() {
  // hung on the wind: he rides up and down a little, the legs a beat behind him, the kite's nose nodding; the off hand on the strap over his shoulder
  const hang = (i, o = {}) => { const a = (i / 8) * Math.PI * 2, b = Math.round(S(a) * 1.4), l = S(a - 1.1); return P({ hip: [0, 34 + b], lean: 7 + l * 1.5, curl: -3, yaw: 40, hn: [13, 32 + b, 11], w: 128 + l * 2, hf: [3, 57 + b, -4], handF: 'fist', ha: 4, fn: [2 + l * 2.2, 3 + b, 30], ff: [-8 + l * 2.6, 6 + b, 46], kt: UP(a * 2, { at: [-9 + l * 1.2, 101 + b, -10], u: [0.3 + l * 0.05, -0.92, 0.18] }), ...o }); };
  const hover = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(6, hang(i))) };
  // the turn: the kite is spilled edge on, and filled on the other side
  const turn = { loop: false, frames: [f(5, hang(2, { yaw: 74, hyaw: 70, w: 150, kt: UP(1, { w: [0.52, 0.2, 0.82], v: 0, b: 0.5 }) })), f(5, hang(3, { yaw: 100, hyaw: 100, w: 172, hn: [6, 32, 14], kt: UP(2, { w: [0.2, 0.1, 0.98], v: 0, b: 0.3 }) }))] };
  // the stoop: he lets the nose go up and hangs back on the strap, the lance drawn back under his arm (held); then lies along the wind and goes
  const aim = { loop: false, frames: [
    f(6, hang(1, { lean: -4, hn: [6, 38, 12], w: 110, kt: UP(3, { at: [-12, 99, -10], u: [0.12, -0.98, 0.14] }) })),
    f(8, hang(2, { lean: -16, curl: -6, yaw: 60, hip: [-3, 37], hn: [-8, 42, 13], w: 104, ha: 10, fn: [10, 9, 10], ff: [-1, 8, 34], eye: 1, kt: UP(4.4, { at: [-16, 99, -10], u: [-0.12, -0.98, 0.14], b: 1.4 }) })),
    f(14, hang(2, { lean: -20, curl: -8, yaw: 66, hip: [-4, 39], hn: [-12, 44, 13], w: 108, ha: 14, fn: [13, 12, 4], ff: [2, 9, 30], eye: 1, kt: UP(5.8, { at: [-18, 100, -10], u: [-0.18, -0.97, 0.14], b: 1.5 }) })),
    f(5, P({ hip: [-4, 34], lean: 46, curl: 0, loom: 0, yaw: 34, ha: -24, hn: [9, 36, 10], w: 72, hf: [12, 44, -8], fn: [-22, 14, 62], ff: [-25, 18, 66], eye: 1, kt: { ...FLAT(1, 30), at: [-2, 62, -8], w: [0.3, 0.5, 0.8], u: [0.82, 0.3, 0.2] } }))] };
  const dive = { loop: true, frames: [0, 1, 2].map((i) => f(4, lie(34, i))) }, skim = { loop: true, frames: [0, 1, 2].map((i) => f(4, lie(0, i))) }, rise = { loop: true, frames: [0, 1, 2].map((i) => f(4, lie(-34, i))) };
  // between them, a step of the lance at a time: the nose coming up off the dive, and up again out of the level
  const flare = { loop: true, frames: [27, 20, 12, 5].map((a, i) => f(4, lie(a, i))) }, pull = { loop: true, frames: [-9, -18, -27].map((a, i) => f(4, lie(a, i))) };
  // and out of it: the nose goes up, his legs swing through under him
  const over = { loop: false, frames: [f(6, P({ hip: [-2, 32], lean: 34, loom: 0, yaw: 34, ha: -16, hn: [12, 36, 10], w: 112, hf: [6, 50, -6], fn: [-16, 6, 50], ff: [-22, 9, 60], kt: { ...FLAT(2, -50), at: [-8, 78, -8], w: [0.5, 0.42, 0.72], u: [0.62, -0.72, 0.2] } })), f(7, hang(6, { lean: 14, hn: [14, 34, 11], w: 122, fn: [8, 4, 16], ff: [-2, 5, 34] }))] };
  // the gale: he hauls the whole sail square to him, holds it (the tell), and beats the wind out of it with both feet against the strap
  const sq = (fl, b, o = {}) => ({ at: [6, 88, -14], u: [-0.24, -0.95, 0.2], w: [0.86, -0.1, 0.5], fl, b, v: 23, vs: 0.41, tail: [-0.5, 0.8], ...o });
  const gale = { loop: false, frames: [
    f(7, hang(1, { lean: -6, hn: [9, 36, 12], w: 122, hf: [8, 56, -6], kt: UP(1, { at: [-6, 97, -12] }) })), f(16, hang(2, { lean: -14, yaw: 54, hip: [-4, 33], hn: [2, 36, 13], w: 112, hf: [8, 58, -8], fn: [10, 10, -6], ff: [4, 9, 10], ha: 8, eye: 1, kt: sq(2, 1.8, { at: [-8, 97, -14] }) })),
    f(4, hang(3, { lean: 10, yaw: 28, hip: [1, 35], hn: [13, 34, 12], w: 104, hf: [15, 52, -8], fn: [12, 4, 0], ff: [4, 3, 14], eye: 1, kt: sq(4, 0.15, { at: [8, 97, -14] }) })), f(5, hang(4, { lean: 14, yaw: 24, hip: [2, 34], hn: [15, 32, 12], w: 98, hf: [17, 50, -8], fn: [12, 3, 2], ff: [4, 2, 16], eye: 1, kt: sq(6, 1.3, { at: [9, 97, -14] }) })),
    f(4, hang(5, { lean: 10, yaw: 28, hip: [1, 34], hn: [13, 34, 12], w: 104, hf: [15, 52, -8], fn: [12, 4, 0], ff: [4, 3, 14], eye: 1, kt: sq(8, 0.15, { at: [7, 98, -14] }) })), f(5, hang(6, { lean: 13, yaw: 25, hip: [2, 34], hn: [15, 32, 12], w: 98, hf: [16, 51, -8], fn: [12, 3, 2], ff: [4, 2, 16], eye: 1, kt: sq(10, 1.3, { at: [7, 98, -14] }) })), f(9, hang(7, { kt: UP(5) }))] };
  // a blade rings off the haft of the lance and swings him out on his line
  const clang = { loop: false, frames: [f(4, hang(0, { lean: -14, yaw: 58, hip: [-5, 35], hn: [8, 40, 13], w: 28, ha: -8, fn: [12, 8, -14], ff: [2, 7, 10], eye: 1, kt: UP(2, { at: [-18, 99, -10], u: [0.06, -0.98, 0.16] }) })), f(6, hang(1, { lean: -8, yaw: 50, hip: [-4, 35], hn: [9, 38, 13], w: 52, fn: [9, 6, 0], ff: [-1, 6, 22], kt: UP(3, { at: [-15, 100, -10], u: [0.14, -0.98, 0.16] }) })), f(6, hang(2, { w: 104 }))] };
  // the spar goes: the wings shut on him like a book and he comes down in it
  const shut = (fl, fo, o = {}) => ({ at: [-7, 74, -9], u: [0.2, -0.96, 0.14], w: [0.9, 0.16, 0.4], fold: fo, rip: 1, fl, b: 0.2, beat: 2.4, tail: [-0.8, 0.3, 105], ...o });
  const snap = { loop: false, frames: [f(4, hang(0, { lean: 26, yaw: 30, hip: [0, 28], hn: [16, 24, 12], w: 70, hf: [12, 48, -8], ha: 14, eye: 1, kt: shut(0, 0.3, { at: [-5, 84, -9] }) })), f(5, hang(0, { lean: -10, yaw: 52, hip: [-2, 34], hn: [14, 50, 12], w: 40, hf: [-12, 52, -10], handF: 'open', fn: [12, 10, -20], ff: [-6, 12, 40], eye: 1, kt: shut(2, 0.55) }))] };
  const drop = { loop: true, frames: [0, 1].map((i) => f(4, hang(0, { lean: -14 + i * 4, yaw: 54, hip: [-2, 35], hn: [15, 54 - i * 2, 12], w: 34 + i * 6, hf: [-13, 55 + i * 2, -10], handF: 'open', fn: [13 - i * 3, 11, -20], ff: [-7 + i * 4, 13, 44], eye: 1, kt: shut(3 + i * 3, 0.6 + i * 0.06) }))) };
  // on the stones: on one knee and a hand, the sail over his back like a wet cloak; he drags at the lines
  const G = (o) => P0({ ...o });
  const kn = (i, o = {}) => { const d = [0, 1, 2, 1][i % 4]; return G({ hip: [-4, 17], lean: 24 + d * 2, curl: 14, loom: 0, yaw: 28 + d * 3, hn: [15, 12 + d, 11], w: 78, hf: [16 - d * 2, 8 + d * 3, -8], handF: d > 1 ? 'fist' : 'open', ha: 12 - d * 5, fn: [9, 0, 0], ff: [-16, 1, 64], eye: 2, dp: { w: [0, 0.5, 0.9, 0.5][i % 4] }, ...o }); };
  const crash = { loop: false, frames: [f(4, G({ hip: [-3, 20], lean: 40, curl: 18, loom: 0, yaw: 20, hn: [22, 12, 11], w: 82, hf: [18, 5, -8], handF: 'open', ha: 20, fn: [10, 0, 0], ff: [-13, 0, 40], eye: 2, dp: { w: -1.2, l: 9, x: -4 } }), { ev: 'thud' }), f(7, kn(0, { hip: [-4, 15], lean: 36 })), f(6, kn(1))] };
  const down = { loop: true, frames: [0, 1, 2, 3].map((i) => f([14, 8, 10, 8][i], kn(i))) };
  const reel = { loop: false, frames: [f(4, kn(0, { hip: [-8, 17], lean: 4, curl: 4, yaw: 46, hn: [9, 16, 13], w: 54, ha: -12, eye: 1 })), f(6, kn(1, { hip: [-6, 17], lean: 14, yaw: 38, hn: [12, 14, 12], w: 66, ha: 0 }))] };
  // he finds the ring, heaves the sail up over his head, it fills, and it has him off his feet
  const gather = { loop: false, frames: [
    f(9, G({ hip: [-2, 25], lean: 18, curl: 10, loom: 0, yaw: 40, hn: [13, 18, 11], w: 66, hf: [-7, 32, -6], fn: [9, 0, 0], ff: [-13, 1, 34], ha: 4, eye: 3, dp: { w: 1.6, l: 6, x: -6 } })),
    f(9, G({ hip: [-1, 31], lean: -2, curl: 0, yaw: 48, hn: [11, 26, 11], w: 58, hf: [-2, 56, -6], fn: [10, 0, 0], ff: [-9, 0, 0], ha: 10, kt: { ...UP(1), at: [-14, 66, -10], u: [0.42, -0.88, 0.16], fold: 0.32, v: 0, b: 0.4, tail: [-0.8, 0.6] } })),
    f(12, G({ hip: [-3, 29], lean: -8, curl: -4, yaw: 52, hn: [10, 26, 12], w: 60, hf: [0, 60, -6], fn: [11, 0, 0], ff: [-10, 0, 0], ha: 14, eye: 1, kt: UP(3, { at: [-13, 93, -10], b: 1.6 }) })),
    f(5, G({ hip: [1, 37], lean: 2, yaw: 42, hn: [13, 34, 11], w: 92, hf: [2, 61, -5], fn: [4, 1, 26], ff: [-8, 3, 40], eye: 1, kt: UP(5, { at: [-9, 104, -10], b: 1.5 }) }), { ev: 'lift' })] };
  const death = fall(P0, { drop: [22, 1.6, 90], roll: 1 });
  return { idle: hover, turn, aim, dive, flare, skim, pull, rise, over, gale, clang, snap, drop, crash, down, reel, gather, death };
}
// ---- the winch he is moored to: a drum of line between two iron cheeks on a stone foot, a crank; four places of the crank
function winch(i) {
  const F = new Frame(40, 34, 20, 32), im = F.img, X = (x, y, c) => im.px(20 + x, 32 + y, c), box = (x, y, w, h, fn) => { for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) { const c = fn(a, b); if (c) X(x + a, y + b, c); } }, SN = PAL.ENV.stone || PAL.PHOBOS.grey, IR = PAL.ENV.iron;
  box(-13, -6, 26, 6, (a, b) => SN[b === 0 ? 5 : b === 5 ? 1 : a < 1 ? 4 : a > 24 ? 1 : (a === 12 || (b === 3 && a % 7 === 0)) ? 1 : b === 1 ? 4 : a < 13 ? 3 : 2]);
  for (const s of [-9, 6]) box(s, -21, 3, 15, (a, b) => (b < 2 && a !== 1 ? 0 : IR[a === 0 ? 4 : a === 1 ? 3 : 1]));
  box(-6, -20, 12, 11, (a, b) => { const t = (a + (b >> 1) + i) % 3; if (b === 0) return LE[4]; if (b === 10) return LE[0]; return LE[clamp((b < 4 ? 4 : b < 8 ? 3 : 2) - (t === 0 ? 1 : 0), 0, 5)]; });
  const a = (i / 4) * Math.PI * 2, hx = Math.round(Math.cos(a) * 6), hy = Math.round(S(a) * 6); for (let t = 0; t <= 6; t++) { const x = 9 + Math.round((hx * t) / 6 * 0.6), y = -15 + Math.round((hy * t) / 6); X(x, y, IR[4]); X(x + 1, y, IR[2]); } box(9 + Math.round(hx * 0.6), -16 + hy, 4, 3, (p, q) => WD[q === 0 ? 5 : q === 1 ? 4 : 2]); box(8, -16, 3, 3, () => GD[3]);
  im.outline(PAL.INK); return F;
}
// the kite alone, gone away down the wind once he is dead
const loose = (i) => KNIGHT.figure(P({ helmOff: { x: 900, h: 900 }, noHollow: 1, extra: (c) => kite(c, { at: [0, 34, 0], u: [0.4 + i * 0.1, -0.86 + i * 0.1, 0.2], w: [0.8, 0.36, 0.46 - i * 0.1], fl: i * 2.1, v: 23, vs: 0.41, ring: null, b: 1.2, tail: [-0.8, 0.5] }) }), { cut: 'head' });

let made = null; export const cooked = () => made || (made = KNIGHT.kindOf(clips).anims());
export const NAMES = ['idle', 'turn', 'aim', 'dive', 'flare', 'skim', 'pull', 'rise', 'over', 'gale', 'clang', 'snap', 'drop', 'crash', 'down', 'reel', 'gather', 'death'];
// where a blade finds him (the man; and the sail over him apart: `sail`), and where the point of the lance is
const boxOf = (ps) => { const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)].map(Math.round); };
// no crumb of cloth or its outline left hanging in the air by itself: every island under fourteen pixels goes
function swept(F) { const { d, w, h } = F.img, seen = new Uint8Array(w * h); for (let k = 0; k < w * h; k++) { if (seen[k] || !(d[k] >>> 24)) continue; const Q = [k]; seen[k] = 1; for (let i = 0; i < Q.length; i++) { const x = Q[i] % w, y = (Q[i] / w) | 0; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) { const X = x + a, Y = y + b, j = Y * w + X; if (X < 0 || Y < 0 || X >= w || Y >= h || seen[j] || !(d[j] >>> 24)) continue; seen[j] = 1; Q.push(j); } } if (Q.length < 14) for (const j of Q) d[j] = 0; } return F; }
export function clipOf(name) {
  const a = cooked()[name], o = { frames: [], dur: a.frames.map((q) => q.dur), loop: !!a.loop, body: [], sail: {}, tip: [], ring: [], ev: {}, strikes: {} };
  a.frames.forEach((q, i) => { o.frames.push(swept(KNIGHT.figure(q.p, {}))); const g = KNIGHT.solve(q.p), n = g.at(30, 0, 0), h = g.hip, m = g.at(16, 0, 0), leg = q.p.air ? mix(g.legN.knee, g.legN.ankle, 0.4) : [h[0], 0, 0];
    const b = boxOf([[n[0] - 5, n[1] - 5], [n[0] + 5, n[1] + 5], [m[0] - 8, m[1] - 6], [m[0] + 8, m[1] + 6], [h[0] - 7, h[1] - 4], [h[0] + 7, h[1] + 4], leg]); o.body.push(b);
    const kt = q.p.kt; if (kt && !kt.fold && name !== 'turn') { const F = norm(kt), R = []; for (const s of [0.05, 0.36, 0.7, 0.95]) for (const r of [-0.8, 0, 0.8]) R.push(kitePt(kt, F, s, r)); o.sail[i] = boxOf(R); }
    const U = g.U, H = g.armN.hand, T = add(H, U, TIP * K); o.tip.push([Math.round(T[0]), Math.round(T[1])]); const r = g.at(8, -5, 0); o.ring.push([Math.round(r[0]), Math.round(r[1])]);
    if (q.ev) o.ev[i] = q.ev; if (/^(dive|flare|skim|pull|rise)$/.test(name)) o.strikes[i] = [boxOf([add(H, U, 26 * K), T].flatMap((e) => [[e[0] - 5, e[1] - 6], [e[0] + 3, e[1] + 6]]))]; });
  for (const k of ['ev', 'sail', 'strikes']) if (!Object.keys(o[k]).length) delete o[k]; return o;
}
export const bakeKind = () => ({ clips: Object.fromEntries(NAMES.map((n) => [n, clipOf(n)])), shots: { winch: [0, 1, 2, 3].map(winch), loose: [0, 1, 2].map(loose) } });
