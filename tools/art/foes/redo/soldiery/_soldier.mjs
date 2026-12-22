// Velscour's soldiery: one body for every man of the line (spear, sword, tower shield, halberd; the bowmen, the sergeant
// and the watch after them), on the knights' own bones (tools/art/foes/panoply, imported and never changed). They are not
// knights: men of Straker's size in issued steel, a plain breastplate drawn in to a waist, two lames of fauld, mail at the
// arm and the thigh, a cop and a ridged greave at the leg, and on it the torn blood-red cloth: a hood laid back on collar
// and shoulder, a half-cape behind, a narrow split tabard. Steel in planes, not in stripes; far limbs two tones down; the
// brightest thing is the edge of what he carries. A LIVERY is a table: cloth, lining, metal, hat, trim, crest, leather, eye.
import { Img } from '../../../px.mjs';
import { PAL, V3, metal, step, lum, nq, clamp, lerp, eyeOf, sheet } from '../../panoply/body.mjs';
import { knight } from '../../panoply/rig.mjs';
import { edgeOf, facet, haft } from '../../panoply/arms.mjs';
export const { add, sub, mix, unit, cross, len } = V3;
const E = PAL.ENV, H = PAL.HERO, I = E.iron, rad = Math.PI / 180;
export const VOID = PAL.FOES_GARRISON.black[0], GD = E.gold, WD = E.wood;
export const BRIGHT = [I[1], I[2], I[3], I[4], I[5], H.steel[3], H.steel[4]];                                                   // an edge, and the hats
export const PLATE = [I[1], I[2], H.iron[2], H.steel[1], I[4], H.steel[2], H.steel[3]];                                                            // a common man's plate: the last tone is for one light on a thing, no more
export const LIVERY = {
  red: { id: 'red', cloth: PAL.PHOBOS.blood, line: PAL.PHOBOS.blood, metal: PLATE, hat: BRIGHT, trim: GD, crest: PAL.PHOBOS.blood, pad: [I[0], I[1], I[2], I[3], I[4]], leather: H.leather, boot: [I[0], I[1], I[2], I[3], I[4]], eye: [GD[4], GD[5]] },
};
// steel in the round. A limb: how far its skin leans to the light, out of the most a thing lying that way can, so that every limb
// has its band of light and its dark; the last tone only in the stretch g0..g1 of it. A dome: the light itself
const LT = V3.unit([0.48, -0.62, 0.62]);
export const limbT = (M, q, ax, d = 0, g0 = 1, g1 = 0) => { const t = V3.dot(LT, ax), mx = Math.sqrt(Math.max(0.12, 1 - t * t)), i = step(lum(nq(q)) / mx, [0.1, 0.38, 0.62, 0.8, 0.965]); const on = q.q > g0 && q.q < g1; return cl(M, (i === 5 && on ? 6 : g0 < 1 && !on ? Math.min(i, 4) : i) - d); };
export const domeT = (M, q, d = 0) => cl(M, step(lum(nq(q)), [0.02, 0.28, 0.48, 0.66, 0.82, 0.94]) - d);
export const tone = (R, v, cuts, d = 0) => R[clamp(step(v, cuts) + d, 0, R.length - 1)];
const cl = (R, i) => R[clamp(i, 0, R.length - 1)];

// ---- the breastplate: full at the breast, drawn in to the waist; a keel, a plane to the light and one from it, a plackart
// lapped over it; or (o.over) the livery's cloth worn over it, belted
const BREAST = [[-1.5, 4.6, 5.6], [1.6, 4.4, 5.2], [3.8, 4.1, 4.8], [5.8, 4.8, 5.4], [8.4, 6.2, 6.6], [10.8, 6.8, 7.3], [13.2, 6.1, 7.5], [15.4, 4.7, 6.5], [17.2, 3.2, 4.4]];
const breast = (L, o) => (c, q) => { const { u, v, a, full, n } = q, R = L.cloth, M = L.metal;
  if (u < 3) return M[0]; if (u < 4.9) { if (v > -2 && v < 1.4) return u > 4.4 ? GD[4] : u < 3.6 ? GD[1] : v < -1.1 || v > 0.6 ? GD[3] : GD[1]; return L.leather[u < 3.6 ? 1 : u > 4.4 ? 4 : 3]; }
  const back = a > full * 0.31, f = (x, w) => Math.abs(v - x) < w * clamp((12 - u) / 6);
  if (o.over && !back) { let i = step(lum(n), [0.06, 0.5, 0.94]) + 1; if (f(-2.9 + (u - 5) * 0.12, 0.75) || f(2.4 + (u - 5) * 0.25, 0.85)) i--; return a > full * 0.31 - 0.8 ? L.trim[2] : cl(R, i); }
  if (u > 15.4) return L.fit && !back ? L.fit[v < 1 ? 4 : 2] : M[v < 1 ? 5 : 3]; if (back) return M[a < full * 0.31 + 0.9 ? 0 : u > 9 && u < 9.9 ? 0 : lum(n) > 0.62 ? 4 : lum(n) > 0.4 ? 3 : 2];
  if (L.fit && Math.abs(v) < 0.8 && u > 5.4 && u < 15) return L.fit[u < 8.6 ? 2 : 3]; const lap = 8.6 - a * 0.42, lo = u < lap; if (Math.abs(u - lap) < 0.5) return M[0]; if (u > lap && u < lap + 1.5) return M[v < 1 ? 5 : 4];
  if (Math.abs(v) < 0.75) return M[lo ? 4 : u > 10 && u < 14.4 ? 6 : 5]; if (v < 0) return M[lo ? 4 : v > -4.6 && u > 10.4 ? 5 : 4]; return M[v > 6 ? 1 : lo ? (v > 3 ? 2 : 3) : v > 4 ? 3 : u > 10.8 ? 4 : 3]; };

// ---- the hood laid back: a collar before, and of its cape only what lies on the near shoulder and the nape, torn; the roll
// of it round his neck. What lies on a raised arm is lifted by the arm
const MANTLE = [[18.6, 3.2, 3.6], [17.4, 5.2, 6], [15.8, 6.8, 8.6], [13.8, 7.6, 10.2], [11.8, 8, 11.2]];
function mantle(c, L, o) {
  const { g, k } = c, R = L.cloth, NC = 44, DG = 12, hem = (th) => 15.2 - 1.8 * clamp((Math.abs(th) - 120) / 30), rag = (th) => { const x = (th + 180) / 360 * DG, e = x - Math.floor(x); return Math.abs(e - 0.5) * 2 * 1.5 + [0.2, 0.9, 0.4, 1.2, 0, 0.7][Math.floor(x) % 6]; };
  const arms = [g.armN, g.armF].map((A) => [A.sh, mix(A.sh, A.el, 0.75)]), clear = (p) => { for (const [a, b] of arms) { const d = sub(b, a), t = clamp(V3.dot(sub(p, a), d) / (V3.dot(d, d) || 1)), q = add(a, d, t), e = sub(p, q), l = len(e), r = 4.2 * k; if (l < r && l > 1e-3) p = add(q, e, r / l); } return p; };
  c.rings(MANTLE.length, NC, (i, j) => { const th = (j / NC) * 2 * Math.PI - Math.PI, [u, a, b] = MANTLE[i]; const p = g.at(u, Math.cos(th) * a, Math.sin(th) * b); return i > 1 ? clear(p) : p; }, (q) => { const i = Math.min(MANTLE.length - 2, Math.floor(q.i)), u = lerp(MANTLE[i][0], MANTLE[i + 1][0], q.i - i), th = (q.j / NC) * 360 - 180, end = u - hem(th) - rag(th) + 1; if (end < 0) return 0; if (q.back) return R[0]; const x = (th + 180) / 360 * DG, e = x - Math.floor(x);
    let t = step(lum(nq(q)), [0.0, 0.42, 0.9]) + 1; if (end < 0.9) return cl(R, t - 1); if (u < 15.4 && (e < 0.13 || e > 0.9)) t--; return cl(R, t); }, 'mantle', { flip: true });
  const P = [], N = 18; for (let i = 0; i <= N; i++) { const th = (i / N) * 2 * Math.PI, ca = Math.cos(th), sa = Math.sin(th); P.push(g.at(17.4 - ca * 0.9 + (ca < 0 ? -ca * 0.5 : 0), ca * (ca > 0 ? 4.6 : 5.6), sa * 5)); }
  c.tube(P, P.map((_, i) => 1.9 + 0.8 * Math.max(0, -Math.cos((i / N) * 2 * Math.PI))), (q) => { const v = lum(nq(q)); let t = step(v, [0.0, 0.5, 0.95]) + 1; if ((q.u / k) % 5.2 < 0.7) t--; return cl(R, t + (o.cowl ?? 1)); }, 'cowl');
}

// ---- the tabard: a narrow cloth from the belt, split and torn, a thread of gold where its hem is whole. a0..a1: how far
// round him it goes (deg from the front, + the near side)
export const TAILS = (L, o = {}) => { const SL = o.len ?? 14.5, a0 = o.a0 ?? -36, a1 = o.a1 ?? 30, n = o.n ?? 6, w = (a1 - a0) / 24; return { zone: 'low', id: 'tails', kn: 6, flare: 0.5, g: 0.66, su: 3, sv: 3, len: SL,
  pins: (g) => Array.from({ length: n }, (_, j) => { const a = lerp(a0, a1, j / (n - 1)) * rad; return { p: g.at(3.4, Math.cos(a) * 6.6, Math.sin(a) * 7.4, g.yawP), out: g.way(3, Math.cos(a), Math.sin(a), g.yawP), len: SL * g.k }; }),
  draw(c, N) { const W = sheet(N, 3, 3), rows = W.length, cols = W[0].length, R = L.cloth; c.soft.add(c.G('tails')); c.V.mesh(W, (q) => { const t = q.i / (rows - 1), a = q.j / (cols - 1), end = (1 - t) * SL, x = a * w + 0.3, m = Math.floor(x), e = x - m, tear = [0.3, 2.6, 0.8, 3.4, 0.2][m % 5] * (1 - Math.abs(e - 0.45) * 1.2) + (e < 0.18 ? 2 : 0); if (end < tear) return 0;
      if (Math.abs(a - (o.cut ?? 0.42)) < (t - 0.34) * 0.17) return 0; if (end < tear + 1.05 && end < 1.7) return L.trim[lum(nq(q)) > 0.45 ? 3 : 2]; const mk = o.mark && o.mark(a, end, t); if (mk) return mk; let i = step(lum(nq(q)), [0.05, 0.55, 0.95]) + 1; if (e < 0.22 && t > 0.08) i--; if (end < tear + 1) i--; return cl(R, i); }, c.G('tails'), { flip: true }); } }; };
// ---- the skirt of mail under the fauld, to the middle of the thigh: rows of rings, every other one catching the light
export const rung = (M, n, e, d = 0) => { const i = step(lum(n), [0.1, 0.45, 0.72]); return cl(M, (e < 0.36 ? 0 : i + 1) - d); };
function hauberk(c, L) { const { g, k } = c, M = L.metal, NC = 26, ring = (Q, sh, G) => c.rings(Q.length, NC, (i, j) => { const th = (j / NC) * 2 * Math.PI - Math.PI; return g.at(Q[i][0], Math.cos(th) * Q[i][1], Math.sin(th) * Q[i][2], g.yawP); }, (q) => (q.back ? VOID : sh(q)), G, { flip: true });
  ring([[-1, 5, 7], [-5, 5.6, 8.2], [-9, 5.9, 8.4]], (q) => rung(M, nq(q), (q.i * 4 / 2.7 + 0.2) % 1), 'mail');
  // the fauld: two lames from the belt, each with its lit lip and its dark foot
  for (const [u0, u1, r, G] of [[-0.4, -4, 0.9, 'fauld2'], [3.4, -0.6, 0.6, 'fauld1']]) ring([[u0, 4.9 + r, 6.4 + r * 2], [u1, 5.7 + r, 7.6 + r * 2]], (q) => { const v = lum(nq(q)); if (q.i > 0.76) return cl(M, 0); if (c.p.legs) return DOWN(M, q, 0); if (q.i > 0.5) return cl(M, v > 0.8 ? 6 : v > 0.3 ? 5 : 3); return cl(M, v > 0.7 ? 5 : v > 0.5 ? 4 : v > 0.25 ? 3 : 2); }, G); }

// ---- the half-cape: from the off shoulder round the back to the near one, short, heavy, torn
export const HALFCAPE = (L, o = {}) => { const CL = o.len ?? 25; return { zone: 'up', id: 'cape', kn: 7, flare: o.flare ?? 1.5, g: 0.62, su: 3, sv: 3, behind: 6.6, len: CL, flip: true,
  pins: (g) => Array.from({ length: 8 }, (_, j) => { const a = lerp(o.a0 ?? -40, o.a1 ?? 84, j / 7) * rad; return { p: g.at(14.6, -Math.cos(a) * 6 - 1, Math.sin(a) * 8.8), out: g.way(15, -Math.cos(a) * 2.4 - 1, Math.sin(a) * 1.3), len: CL * g.k * (1 - 0.12 * (j / 7)) }; }),
  paint(c, q, m) { const R = L.line, t = q.i / (m.rows - 1), a = q.j / (m.cols - 1), end = (1 - t) * CL, x = a * 5 + 0.2, n = Math.floor(x), e = x - n, cut = Math.abs(e - 0.5) * 2 * [2.6, 4.6, 2, 5.4, 3, 4][n % 6] + [0, 1.8, 0.4, 2.6, 0.8, 1][n % 6]; if (end < cut) return 0; if (q.back) return R[0];
    let i = 1; if (e > 0.3 && e < 0.8) i = 2; if (e > 0.42 && e < 0.66 && t > 0.1) i = 3; if (lum(nq(q)) > 0.74) i++; if (e < 0.16) i = 0; if (end < cut + 1) i = Math.max(1, i); return cl(R, i); } }; };

// a gilt edge, for the few who have one (L.fit)
const rim = (L, q, far) => L.fit[clamp((lum(nq(q)) > 0.62 ? 4 : lum(nq(q)) > 0.25 ? 3 : 2) - (far ? 1 : 0), 0, 5)];
// ---- the arm: mail to the elbow under two lames on the shoulder, a cop with one light on it, a plain vambrace, a gauntlet
const FAR = 2;   // (a pose may say p.fd: his far arm so many tones down, where it stands out before the dark)
function limb(c, A, far, L) {
  const k = c.k, d = far ? c.p.fd ?? FAR : 0, sd = far ? 'F' : 'N', u = unit(sub(A.hand, A.el)), ud = unit(sub(A.el, A.sh)), M = L.metal;
  c.tube([A.sh, mix(A.sh, A.el, 0.55), A.el], [3.5, 3.4, 2.9], (q) => rung(M, nq(q), (q.u / k / 2.7) % 1, far ? 1 : 0), 'uarm' + sd);
  // the shoulder: one round plate and a lame close under it; over the top of the near one lies the end of the hood, torn
  const out = c.g.way(15, 0, far ? -1 : 1), up = c.g.upAt(15), dr = unit(mix(unit(add(add([0, 0, 0], up, -0.8), out, 0.5)), ud, 0.7)), c0 = add(add(A.sh, up, 1.1 * k), out, 0.7 * k), P = (t) => add(c0, dr, t * k);
  // (o.round: one great smooth dome of a pauldron, a broad light on it and nothing else)
  if (c.s.body0.round && !far) c.tube([P(-3), P(1.6), P(8.4)], [3.6, 6.3, 5.6], (q) => { const v = lum(nq(q)); return q.q > 0.9 ? cl(M, 0) : q.q > 0.78 ? cl(M, v > 0.45 ? 4 : 2) : cl(M, step(v, [0.08, 0.36, 0.62, 0.86]) + 1); }, 'cap' + sd, { flat1: true }); else {
  c.tube([P(4.6), P(9.4)], far ? [3.9, 3.5] : [4.5, 4], (q) => (q.q > 0.78 ? cl(M, 0) : L.fit && q.q > 0.58 ? rim(L, q, far) : limbT(M, q, dr, d)), 'lame' + sd, { flat1: true });
  if (c.s.body0.lames) c.tube([P(8.4), P(13)], far ? [3.8, 3.4] : [4.4, 3.8], (q) => (q.q > 0.8 ? cl(M, 0) : L.fit && q.q > 0.6 ? rim(L, q, far) : limbT(M, q, dr, d)), 'lame2' + sd, { flat1: true });
  c.tube([P(-2.4), P(1), P(6)], far ? [3, 4.4, 4.3] : [3.4, 5.2, 5.1], (q) => (q.q > 0.88 ? cl(M, 0) : q.q > 0.74 ? L.fit ? rim(L, q, far) : cl(M, (lum(nq(q)) > 0.4 ? 5 : 3) - d) : domeT(M, q, d)), 'cap' + sd, { flat1: true }); }
  if (!far && c.s.body0.mantle !== false) c.tube([P(-3.6), P(-1), P(1.7)], [3.8, 5.3, 6], (q) => { const R = L.cloth, x = q.s * 2.6 + 3.2, e = x - Math.floor(x), h = 1 - (0.06 + 0.46 * Math.abs(e - 0.5) * 2 * [1, 0.4, 0.9, 0.5, 1, 0.6][Math.floor(x) % 6]); if (q.q > h) return 0; const i = step(lum(nq(q)), [0.1, 0.52, 0.9]) + 1; return cl(R, q.q > h - 0.14 || e < 0.12 ? i - 1 : i); }, 'drape', { flat1: true });
  c.tube([add(A.el, u, 1.4 * k), add(A.el, u, 4 * k), add(A.hand, u, -1.6 * k)], [3, 3.3, 2.3], (q) => limbT(M, q, u, d, 0.25, 0.7), 'farm' + sd, { flat0: true, flat1: true });
  c.tube([add(A.el, ud, -1.3 * k), add(A.el, u, 1.3 * k)], [3.6, 3.6], (q) => (q.q > 0.94 || q.q < 0.06 ? cl(M, 0) : domeT(M, q, d)), 'elbow' + sd);
}
const gaunt = (c, A, far, hand, u, G) => { const k = c.k, d = far ? c.p.fd ?? FAR : 0, M = c.s.L.metal, z = [0, 0, (hand === 'behind' ? -1.4 : 1.1) * k];
  c.tube([add(A.hand, u, -3.4 * k), add(A.hand, u, -0.7 * k)], [2.9, 1.9], (q) => (far && c.p.fd !== undefined && c.s.L.fit && q.q < 0.34 ? c.s.L.fit[3] : q.q < 0.4 ? cl(M, (lum(nq(q)) > 0.35 ? 5 : 3) - d) : cl(M, 1 - d)), 'cuff' + (far ? 'F' : 'N'), { flat0: true, flat1: true });
  if (hand === 'open') { const n = [-u[1], u[0], 0]; c.tube([add(A.hand, u, -1 * k), add(A.hand, u, 1.4 * k)], [1.95, 1.9], (q) => cl(M, q.s < 0 ? 3 : 1), G); for (const [w, l] of [[-1.3, 4], [0, 4.6], [1.2, 4]]) c.tube([add(add(A.hand, n, w * k), u, k), add(add(A.hand, n, w * 1.35 * k), u, l * k)], [0.95, 0.6], () => cl(M, 2), G); return; }
  const h = far ? (c.p.both !== undefined ? c.g.U : c.gripF || [0, 0.4, 0.9]) : c.p.wn === null ? [0, 0.4, 0.9] : c.g.U; c.tube([add(add(A.hand, h, -2.1 * k), z), add(add(A.hand, h, 2.1 * k), z)], [2.1, 2.1], (q) => { const f = (q.u / k) % 1.5; return cl(M, (f < 0.4 ? 1 : q.ny < -0.25 ? 5 : q.ny < 0.45 ? 4 : 2) - (far ? 1 : 0)); }, G, { flat0: true, flat1: true }); };

// ---- the leg, over the bones' own hose and boot (body.mjs, a light man's leg): mail at the thigh, a cop with one light on
// it, a greave whose ridge parts the plane that has the light from the one that has not, a sabaton of three plates
// Down (p.legs) they lie where the pose lays them: dark, along the flags, one lit line on top of each and one light at the knee
const DOWN = (M, q, d, o = 0) => { const v = -nq(q)[1]; return cl(M, d ? (v > 0.78 ? 3 : v > 0.2 ? 1 : 0) : v > 0.78 ? 4 + o : v > 0.35 ? 3 : v > -0.2 ? 2 : 1); };
const lain = (c) => { const D = c.p.legs, { g, k } = c; if (!D) return; for (const [n, Q] of [['n', g.legN], ['f', g.legF]]) { const [kn, an, pitch] = D[n], at = ([x, h, z]) => [x * k, -h * k, z * k]; Q.knee = at(kn); Q.ankle = at(an); Q.pitch = pitch; Q.z = an[2] * k; } };
function shin(c, Q, far, L) {
  const k = c.k, dn = !!c.p.legs, d = far ? FAR : 0, sd = far ? 'F' : 'N', M = L.metal, kd = unit(sub(Q.ankle, Q.knee)), td = unit(sub(Q.knee, Q.root)), n = [-kd[1], kd[0], 0], bk = n[0] <= 0 ? 1 : -1, at = (t, b) => add(add(Q.knee, sub(Q.ankle, Q.knee), t), n, bk * b * k);
  c.tube([mix(Q.root, Q.knee, 0.1), mix(Q.root, Q.knee, 0.45), mix(Q.root, Q.knee, 0.94)], [4, 4.5, 3.6], (q) => (dn ? DOWN(M, q, far) : rung(M, nq(q), (q.u / k / 2.7) % 1, far ? 1 : 0)), 'thigh' + sd);
  c.tube([mix(Q.root, Q.knee, 0.36), mix(Q.root, Q.knee, 0.62), mix(Q.root, Q.knee, 0.94)], [5, 4.8, 4.1], (q) => { if (dn) return DOWN(M, q, far); const f = -q.s * bk; return f < -0.42 ? 0 : f < -0.26 || q.q < 0.08 ? cl(M, 0) : limbT(M, q, td, d - (far ? 0 : 1)); }, 'cuisse' + sd, { flat0: true, flat1: true });      // the plate on the front of the thigh
  c.tube([at(0.06, 0.1), at(0.34, 0.9), at(0.72, 0.25), at(0.98, 0)], [3.6, 4.2, 3.2, 3], (q) => { if (dn) return q.q > 0.94 ? cl(M, 0) : DOWN(M, q, far); const f = -q.s * bk; if (q.q > 0.94) return cl(M, 0); if (q.q > 0.84) return cl(M, (f > -0.3 ? 5 : 3) - d); if (f < -0.62) return cl(M, 0); return limbT(M, q, kd, d, 0.12, 0.46); }, 'shin' + sd, { flat0: true, flat1: true });
  const ax = unit(sub(kd, td)), KL = 0.955 * Math.sqrt(Math.max(0.12, 1 - V3.dot(LT, ax) ** 2));                                    // the one light on the cop, wherever the knee points
  const f = unit(add(td, kd, -1)), kc = add(Q.knee, len(add(td, kd, -1)) > 0.12 ? f : [1, 0, 0], 0.7 * k); c.tube([add(kc, td, -2.1 * k), add(kc, kd, 1.9 * k)], [4.1, 4], (q) => (q.q > 0.93 || q.q < 0.05 ? cl(M, 0) : L.fit && !dn && q.q > 0.78 ? rim(L, q, far) : dn ? DOWN(M, q, far, 1) : !far && q.q > 0.2 && q.q < 0.62 && lum(nq(q)) > KL ? M[6] : domeT(M, q, d)), 'knee' + sd);
  const a = Q.pitch * rad, fa = [Math.cos(a), Math.sin(a)], fb = [-fa[1], fa[0]], X = (x, y) => [Q.ankle[0] + (fa[0] * x + fb[0] * y) * k, Q.ankle[1] + (fa[1] * x + fb[1] * y) * k];
  c.V.poly([X(-3.2, -1.6), X(2.4, -2.2), X(5, -0.5), X(8.8, 1.6), X(9.1, 2.95), X(-3.6, 2.95), X(-3.7, 0.4)], Q.z + 3.4 * k, (x, y) => { const w = [x - Q.ankle[0], y - Q.ankle[1]], lx = (w[0] * fa[0] + w[1] * fa[1]) / k, ly = (w[0] * fb[0] + w[1] * fb[1]) / k; if (ly > 2.05) return VOID; for (const j of [2.1, 4.9]) if (Math.abs(lx - j - ly * 0.35) < 0.42) return M[far ? 0 : 1]; const top = lx < 2.4 ? -2.1 : lerp(-2.1, 1.8, (lx - 2.4) / 6.4); return cl(M, (ly < top + 1.3 ? 5 : ly < top + 2.4 && lx > -0.8 ? 4 : lx < -0.8 ? 2 : 3) - d); }, c.G('foot' + sd));
}

// ---- a man of the line. s: what is his own (helm, weapon, stand, cloth...); L: the livery
export function soldier(s, L = LIVERY.red) {
  const o = s.body || {}, after = s.after;
  return knight({ k: 1, loom: 0, L, body0: o, M: L.metal, trim: null, under: L.metal, wear: 0, gaunt, armG: 0.01, hose: L.pad, boot: L.boot, pauld: null, faulds: false, gorget: false, helmK: 1, neck: 2.4, chestRows: o.bulk ? BREAST.map(([u, a, b]) => [u, a * o.bulk, b * o.bulk]) : BREAST, chest: breast(L, o), B: { SHR: 8.4, SHU: 14.6, T: 17.2 }, frame: [340, 230, 150, 190], selout: true, ...s,
    cloth: [...(o.tails === false ? [] : [TAILS(L, o.tails || {})]), ...(o.cape === false ? [] : [HALFCAPE(L, o.cape || {})]), ...(s.cloth || [])],
    before(c) { lain(c); if (s.before) s.before(c); },
    after(c) { const g = c.g; c.keep.add(L.metal[6]); shin(c, g.legF, true, L); shin(c, g.legN, false, L); limb(c, g.armF, true, L); limb(c, g.armN, false, L); if (o.mail !== false) hauberk(c, L); if (o.mantle !== false) mantle(c, L, o.mantle || {}); if (after) after(c, L); } });
}
// the face of a man under a brim: a coif of mail, the dark, one glint
export const coif = (c, L, { h, th, a, n }, o = {}) => { const y = o.eye ?? 4; if (a < 62 && h > (o.chin ?? 0.8)) return h > y - 1 ? VOID : a < 40 && h > 1.6 && h < 2.6 ? L.metal[2] : L.metal[1]; return cl(L.metal, step(lum(n), [0.1, 0.6]) + 1 + (Math.floor(h * 1.1 + 9) % 2 ? 1 : 0)); };
// the glint under a brim or in a slit: two pixels, the one ahead the brighter; they go out with him
const EYE = new Map(); export function glint(c, J, L, h, th = 16, f = 5) { if ((c.p.eye || 0) >= 3) return; const key = L.id; if (!EYE.has(key)) { const im = new Img(2, 1); im.px(0, 0, L.eye[0]); im.px(1, 0, L.eye[1]); EYE.set(key, im); } L.eye.forEach((v) => c.keep.add(v)); const p = J.P(h, Math.cos(th * rad) * f, Math.sin(th * rad) * f); c.V.sprite(EYE.get(key), Math.round(p[0]) - 1, Math.round(p[1]), p[2] + 3, c.G('eye')); }
// a closed helm's front: a slit under a gilt brow, and a visor of two planes with its breaths cut in the near one
export const visor = (c, L, { h, th, a, n }, o = {}) => { const M = L.hat, y = o.slit ?? 6; if (h > y && h < y + 1.3 && a < 80) return VOID; if (h >= y + 1.3 && h < y + 2.5) return GD[a > 100 ? 2 : lum(n) > 0.5 ? 4 : 3]; if (h < -0.4) return M[1]; if (h > y) return Math.abs(th) < 6 ? M[5] : metal(M, n, a > 100 ? -1 : 0); if (a > 82) return a < 92 ? M[1] : metal(M, n, -1); if (h > y - 0.8) return M[th < 40 ? 4 : 3]; if (th > 16 && th < 58 && h > 1.4 && h < 4 && Math.floor((th - 16) / 10) % 2 === 0) return M[0]; return M[Math.abs(th) < 6 ? 4 : th < 0 ? 3 : th < 60 ? 2 : 1]; };
export { edgeOf, facet, haft, metal, step, lum, nq, clamp, lerp, eyeOf, PAL };
