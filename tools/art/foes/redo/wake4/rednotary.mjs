// The Red Notary, made again (25 December 2026): the clerk who wrote down every death he forbade. A tall man in a court coat of blood
// red and gold with nothing in his ruff but his own backbone, which comes up out of it, over, and down to the nape of his head; he has it
// by the spine as a man has a hound by the leash. Flat red cap, grey face, grey hands, grey hose, one red shoe and one brown; and his
// ledger on a chain at his belt.
//   h: his head [x, height, z]; hd hy hr as ever; jaw; sl: how far the spine runs out of the ruff and into the nape before it turns; sd: which
//   way it leaves the ruff; hold: how far along it his near hand has it (0: let go); led: the ledger out before him [x, height, tilt, open]
import { V, clamp, lerp, hash, rad, frameOf, axes, crv, scaled, ell, cone, Pic, rim, settle, ink, INK, mix, pose, UP, CUT, bones, along, sleeve, downArm, handOf, fingers, legOf, shoeOf, skirt, pleat, plate, trail, baker, stepKey, hold } from '../wake/_man.mjs';
import * as PAL from '../../../palette.mjs';
const { PHOBOS: PH, FOES_DEAD: FD, ENV, HERO, FOES_GARRISON: FG } = PAL;
const RED = PH.blood, GOLD = [HERO.gold[0], HERO.gold[0], HERO.gold[1], HERO.gold[2], HERO.gold[3], HERO.gold[4]], ASH = FD.boneAsh, HOSE = [ASH[0], ASH[1], ASH[2], ASH[3], ASH[4]], BONE = [FD.bone[0], FD.bone[1], FD.bone[2], FD.bone[3], FD.bone[4], FD.bone[5]], LINEN = [FD.parch[0], FD.parch[1], FD.parch[2], FD.parch[3], FD.parch[4], FD.parch[5]], BROWN = PH.leather, RIB = [FD.bone[0], FD.bone[1], FD.bone[2], FD.bone[3]], INKY = [FD.marrow[0], FD.marrow[1], FD.marrow[2], FD.marrow[3]], PAGE = FD.parch;
const B = { k: 1.06, ua: 14.2, fa: 13.8, th: 16.4, sh: 16.6, sx: 7.4 }, HK = 1.12, W = 330, H = 190, OX = 110, OY = 160;
const bez = (P, t) => { const u = 1 - t; return [0, 1, 2].map((i) => u * u * u * P[0][i] + 3 * u * u * t * P[1][i] + 3 * u * t * t * P[2][i] + t * t * t * P[3][i]); };
function solve(p) {
  const q = { ...p }; let S = bones(q, B); const k = B.k, h = (S.head = scaled(frameOf([p.h[0], -p.h[1], p.h[2] ?? 12], p.hy ?? p.yaw, p.hd || 0, [0, 0, 0], p.hr || 0), HK)), P0 = S.che.at(0.6 * k, 11 * k, 0), P3 = h.at(-6.4, -4.6, 0), sd = (p.sd ?? 74) * rad;
  const P1 = [P0[0] + Math.cos(sd) * p.sl[0], P0[1] - Math.sin(sd) * p.sl[0], P0[2] + 2], b = V.unit(h.dirOf(-1, p.nb ?? -0.5)), P2 = V.add(P3, b, p.sl[1]); S.sp = p.via ? null : [P0, P1, P2, P3]; S.spine = p.via ? (t) => crv([P0, ...p.via.map(([x, y, z]) => [x, -y, z ?? 12]), P3], t * (p.via.length + 1)) : (t) => bez(S.sp, t);
  if (p.cup) { const g = h.at(-0.6, -10.4, 1.4), top = S.aN.top; q.aN = [g[0] - top[0] - 4.4, top[1] - g[1] + 1.4, Math.max(5, g[2] - top[2] + 3), p.aN[3], p.aN[4]]; S = Object.assign(bones(q, B), { head: h, sp: S.sp, spine: S.spine }); } else if (p.hold) { const g = S.spine(p.hold), top = S.aN.top; q.aN = [g[0] - top[0] - 3, top[1] - g[1] + 1, Math.max(5, g[2] - top[2] + 2), p.aN[3], p.aN[4]]; S = Object.assign(bones(q, B), { head: h, sp: S.sp, spine: S.spine }); }
  return S;
}
function trunk(S) { const { che, k, pel, waist } = S; return [ell(che.at(0.6 * k, 0.6 * k, 0), [7 * k, 8.6 * k, 8 * k], che, 0), ell(che.at(-0.2 * k, 6.4 * k, 0), [5.4 * k, 3.6 * k, 9.6 * k], che, 3), cone(waist, che.at(0, -4 * k, 0), 5.8 * k, 6.6 * k, 3), ell(pel.at(0, 1.5 * k, 0), [6.4 * k, 4.4 * k, 7 * k], pel, 3)]; }
function skull(h) {
  const E = (a, b, r, rs, k, o) => ell(h.at(a, b, r), V.mul(rs, HK), h, k, o), O = [E(-1, 2.2, 0, [7, 6.4, 6.2], 0), E(3.2, -1.6, 0, [3.9, 4.8, 4.4], 2)];
  for (const s of [1, -1]) O.push(E(5.8, 2.6, 2.7 * s, [2.4, 1.2, 2.6], 0.5, { v: 0.16 }), E(4.2, -2.4, 3.9 * s, [2.5, 1.5, 1.7], 0.8, { v: 0.12 }));   // the shelf of the brow, the bone of the cheek
  O.push(cone(h.at(6.2, 1.4, 0), h.at(10.2, -2.2, 0), 1.1 * HK, 1.6 * HK, 0.6)); return O;                                                          // a long clerk's nose
}
function jawOf(S) { const h = S.head, o = (S.p.jaw || 0) * rad, c = Math.cos(o), s = Math.sin(o), at = (a, b, r = 0) => { const x = a + 1.6, y = b + 3.4; return h.at(-1.6 + x * c + y * s, -3.4 - x * s + y * c, r); }; return { at, O: [cone(at(-0.6, -4.6, 3.4), at(6, -7.2, 1.6), 2 * HK, 2.1 * HK, 0), cone(at(-0.6, -4.6, -3.4), at(6, -7.2, -1.6), 2 * HK, 2.1 * HK, 1.4), ell(at(6.6, -7.8, 0), [2.2 * HK, 1.9 * HK, 2.4 * HK], h, 1)] }; }
const capOf = (h) => [ell(h.at(-0.8, 5.6, 0), [7.8 * HK, 2.5 * HK, 7 * HK], h, 0), ell(h.at(-2, 9, 0), [8.8 * HK, 2.9 * HK, 7.8 * HK], h, 1.6)];

function draw(p) {
  const S = solve(p), { k, che, pel, waist } = S, h = S.head, G = [], add = (name, solids, o = {}) => G.push({ name, solids, R: RED, cuts: CUT, ...o }), far = -0.2;
  if (!p.gone) {
    for (const [l, f] of [[S.lF, 1], [S.lN, 0]]) {
      add('leg' + f, legOf(l, k, 0.96), { R: HOSE, cuts: [0.06, 0.3, 0.56, 0.86], dv: f ? -0.04 : 0.18, facet: (P, q) => (q.t === 1 ? along(q) : pel), hard: 0.4, eps: 0.5 });
      add('knee' + f, [cone(l.top, V.mix(l.top, l.kn, 0.86), 5.6 * k, 5 * k, 0), ell(V.mix(l.top, l.kn, 0.88), [5.2 * k, 4 * k, 5 * k], UP, 2)], { dv: f ? -0.06 : 0.1, noShadow: 1, facet: UP, hard: 0.35, mat: (P) => { const d = V.sub(P, l.kn); return d[1] > 0.6 * k && d[1] < 2.6 * k ? { R: GOLD, dv: 0.1 } : {}; }, keep: (P) => P[1] < l.kn[1] + 2.8 * k });
      add('shoe' + f, shoeOf(l, k), { R: f ? BROWN : RED, dv: f ? far + 0.1 : 0.12, facet: () => l.foot, hard: 0.5, eps: 0.5 });
    }
    const Sk = skirt(S, { r0: 6.8, r1: 12.4 * (p.flat || 1), hem: 21.6, dx: -1.4 }); S.sk = Sk;
    add('skirt', Sk.solids, { dv: -0.02, keep: (P) => { const [u, t] = Sk.uv(P); return t < 1 - 0.16 * hash(Math.floor((u + 1) * 9.5), 3, 2) && t > -0.02; }, mat: (P) => { const [u, t] = Sk.uv(P), w = u - 0.02; if (Math.abs(w) < 0.03) return { dv: -0.4 }; if (Math.abs(w) < 0.1) return { R: GOLD, dv: -0.04 }; return { dv: pleat(u, t, 7, 0.2) }; } });
    add('trunk', trunk(S), { facet: () => che, hard: 0.45, dv: 0.02, mat: (P) => {
      const c = che.inv(P), w = pel.inv(P), b = w[1] / k; if (b > 2.6 && b < 5.2 && c[1] < -4 * k) return { R: GOLD, dv: 0.06 };
      const y = c[1] / k, z = c[2] / k - 1.2, g = 1.6 + (y + 9) * 0.2, f = c[0] > 0; if (!f || y < -8.4 || y > 5.4) return {}; const m = Math.abs(z);
      if (m > g + 1.6) return {}; if (m > g) return { R: GOLD, dv: 0.04 }; const q = (((y + m * 0.5) % 3.6) + 3.6) % 3.6; return q < 1.8 ? { R: RIB, cuts: [0.1, 0.34, 0.66], dv: 0 } : { R: INKY, i: 0 };
    } });
    for (const [a, f] of [[S.aF, 1], [S.aN, 0]]) {
      const hand = handOf(a, p.yaw, k, { z: f ? 0.84 : 0.94 }), sl = sleeve(a, k, 0.7, { to: 0.7 }), e = V.dot(V.sub(a.mouth, a.elb), a.dir);
      add('fore' + f, [cone(a.elb, a.wri, 2.4 * k, 2 * k, 0)], { R: ASH, dv: f ? far : 0, eps: 0.4 }); add('hand' + f, hand, { R: ASH, cuts: [0.08, 0.32, 0.6, 0.92, 1.2], dv: f ? far + 0.04 : 0.08, eps: 0.4, ao: 0.3 });
      add('arm' + f, sl, { dv: f ? far : 0.05, facet: (P, q) => (q.t === 1 ? along(q) : che), hard: 0.4, keep: (P) => downArm(a, P) < e + 0.4, mat: (P) => { const d = downArm(a, P); if (d > e - 2.4 * k) return { R: GOLD, dv: 0.04 }; const g = V.sub(P, a.top); return !f && Math.hypot(g[0] + 1.2 * k, g[1] - 0.6 * k) < 2.7 * k && g[2] > 0 ? { R: GOLD, dv: Math.hypot(g[0] + 1.2 * k, g[1] - 0.6 * k) < 1.1 * k ? -0.5 : 0.1 } : {}; } });
    }
    // the ruff: a flat ring of set linen, goffered; and in it, where his neck was, a dark well
    add('ruff', [ell(che.at(0.6 * k, 9.4 * k, 0), [9.8 * k, 2.7 * k, 12.2 * k], che, 0)], { R: LINEN, cuts: [0.0, 0.16, 0.36, 0.62, 0.94], dv: 0.16, eps: 0.5, noShadow: 1, mat: (P) => { const c = che.inv(P), a = Math.atan2(c[2], c[0]) / Math.PI * 6 + 0.1, q = ((a % 1) + 1) % 1, r = Math.hypot((c[0] - 0.6 * k) / 9.6, c[2] / 10) / k; return c[1] > 10 * k && r < 0.46 ? { R: INKY, i: 1 } : { fix: 1, dv: q < 0.34 ? -0.42 : q < 0.6 ? 0.1 : -0.06 }; } });
  }
  if (!p.nohead) {
    const J = jawOf(S); S.jaw = J; add('jaw', J.O, { R: ASH, dv: -0.06, eps: 0.45, facet: h, hard: 0.4 }); if ((p.jaw || 0) > 9) add('gullet', [cone(h.at(-0.4, -4.4, 0), J.at(4, -5.6, 0), 2.7 * HK, 2.4 * HK, 0)], { R: INKY, dv: -0.3, noSeam: 1 });
    add('head', skull(h), { R: ASH, facet: h, hard: 0.55, eps: 0.5, dv: 0.06, selfSeam: 3, mat: (P) => { const [a, b, r] = h.inv(P); return a > 3 && b > -1.5 && b < 1.9 && Math.abs(r) > 1.4 && Math.abs(r) < 5 ? { dv: -0.8 } : b < -3.6 && a > 0.4 && a < 4.6 ? { dv: -0.34 } : {}; } });
    add('cap', capOf(h), { dv: 0.06, facet: h, hard: 0.3, eps: 0.5, mat: (P) => { const [, b] = h.inv(P); return b < 5.8 ? { R: GOLD, dv: 0.02 } : {}; }, keep: (P) => h.inv(P)[1] > 3.7 });
  }
  const Q = new Pic(W, H, OX, OY).cast(G).shade().broad(1, 1).tidy(2).seams(1.6), L = Q.bake(); Q.keep = new Set();
  if (!p.gone) { tails(L, Q, S, p); if (!p.led) book(L, Q, S, p); }
  if (!p.nospine) spine(L, Q, S, p); if (!p.nohead) face(L, Q, S, p);
  if (!p.gone) { fingers(L, Q, S.aF, [ASH[0], ASH[1], ASH[2], ASH[3]], 2.4, { base: 2 }); if (p.led) ledger(L, Q, S, p); fingers(L, Q, S.aN, ASH, 2.4, { base: 3, up: p.led ? 40 : 9 }); }
  if (!p.gone) goffer(L, Q, S);
  rim(L, FD.ghostV[1], { floor: 1e9, max: 150, keep: Q.keep }); for (let y = OY; y < H; y++) for (let x = 0; x < W; x++) L.d[y * W + x] = 0; settle(L, Q.keep); ink(L);
  for (const m of p.smear || []) trail(L, Q, m.pts, m.w, m.R || SM);
  S.tips = [h.at(9, -3, 0), S.aF.wri, S.aN.wri]; return { F: { img: L, ox: OX, oy: OY }, S, Q };
}
const SM = [RED[2], RED[3], RED[5], LINEN[5]];
// the folds of the ruff: a dark tick between each two along its lip
function goffer(L, Q, S) { const { che, k } = S; for (let i = -5; i <= 5; i++) { const a = (i * 17 + 40) * rad, P = che.at((0.6 + Math.cos(a) * 9.4) * k, 9 * k, Math.sin(a) * 9.8 * k); if (V.dot(V.sub(P, che.at(0.6 * k, 9 * k, 0)), [0, 0, 1]) < 1.5) continue; const [X, Y] = Q.at(P); for (let y = -1; y <= 1; y++) { const j = (Y + y) * W + X; if (Q.g[j] > 0 && Q.groups[Q.g[j]].name === 'ruff') { L.d[j] = LINEN[y < 0 ? 2 : 1]; Q.keep.add(j); } } } }
// the tails of his coat, behind: two long tongues with a gold edge, held back by the air
function tails(L, Q, S, p) {
  const { k, pel } = S, sw = p.sw || 0; for (const [a, r, l, w, b, g] of [[-5.4, -3, 27, 9, 2, 0], [-6, 3, 31, 10, 3, 1]]) { const c = pel.at(a * k, 2.6 * k, r * k), d = [-0.42 - sw * 0.9, 1 - Math.min(0.75, Math.abs(sw) * 0.6)], P = [c[0], c[1], c[2] - 9]; Q.lock(L, P, d[0], d[1], l * k, w * k, RED, b, { up: 0, line: 0, root: 0.06, curl: (p.cur || 0) - sw * 0.3 });
    if (g) { const n = l * k, u = V.unit([d[0], d[1], 0]); let an = Math.atan2(u[1], u[0]), x = P[0], y = P[1]; const cu = ((p.cur || 0) - sw * 0.3) / Math.ceil(n * 1.5); for (let i = 0; i < Math.ceil(n * 1.5); i++) { x += Math.cos(an) * n / Math.ceil(n * 1.5); y += Math.sin(an) * n / Math.ceil(n * 1.5); an += cu; const t = i / (n * 1.5), hw = (w * k / 2) * (t < 0.3 ? 0.75 + t * 0.83 : Math.pow(Math.max(0, 1 - (t - 0.3) / 0.7), 0.85)) - 1.6, X = Math.floor(x - Math.sin(an) * -hw + OX), Y = Math.floor(y + Math.cos(an) * -hw + OY); const kk = Y * W + X; if (t > 0.08 && t < 0.86 && (Q.g[kk] === -1 || !Q.g[kk]) && L.d[kk]) { L.d[kk] = GOLD[t < 0.5 ? 3 : 2]; Q.keep.add(kk); } } } }
}
// his backbone: a row of blocks with a spur on each, small at the ruff and the nape, a dark joint between each two
function spine(L, Q, S, p) {
  const N = 90, P = Array.from({ length: N + 1 }, (_, i) => S.spine(i / N)); let len = 0; const A = [0]; for (let i = 1; i <= N; i++) A.push((len += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))); const n = Math.max(4, Math.round(len / 4.6)), body = new Map(), shade = new Set(); S.spLen = len;
  const at = (d) => { let i = 0; while (i < N && A[i + 1] < d) i++; const t = clamp((d - A[i]) / ((A[i + 1] ?? A[i]) - A[i] || 1)); return V.mix(P[i], P[Math.min(N, i + 1)], t); };
  for (let i = 0; i < n; i++) { const c = at((i + 0.5) * len / n), a = at(i * len / n), b = at((i + 1) * len / n), u = V.unit([b[0] - a[0], b[1] - a[1], 0]), v = [-u[1], u[0]], sg = p.spur ?? -1, L2 = (len / n) / 2, e = Math.min(1, 0.8 + Math.min(i, n - 1 - i) * 0.12);
    for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) { const X = Math.floor(c[0] + OX) + x, Y = Math.floor(c[1] + OY) + y, px = X + 0.5 - OX - c[0], py = Y + 0.5 - OY - c[1], s = px * u[0] + py * u[1], t = (px * v[0] + py * v[1]) * -sg, k = Y * W + X; if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
      const blk = Math.abs(s) < L2 - 0.55 && Math.abs(t) < 2.3 * e, spur = t > 0 && t < 3.9 * e && Math.abs(s + 0.3 + t * 0.14) < 0.8; if (!blk && !spur) { if (Math.abs(s) <= L2 + 0.4 && Math.abs(t) < 1.8 * e) shade.add(k + '|' + c[2]); continue; }
      const l = (px * 0.4 - py * 0.8) / 2.4; body.set(k, [BONE[clamp((l > 0.35 ? 4 : l > -0.35 ? 3 : 2) - (spur && !blk ? 1 : 0), 1, 5)], c[2]]); } }
  const free = (k, z) => !Q.g[k] || Q.z[k] < z + 2; for (const q of shade) { const [k, z] = q.split('|').map(Number); if (!body.has(k) && free(k, z)) { L.d[k] = BONE[0]; Q.keep.add(k); if (!Q.g[k]) { Q.g[k] = -1; Q.z[k] = z; } } }
  for (const [k, [, z]] of body) for (const j of [k + 1, k - 1, k + W, k - W]) if (!body.has(j) && L.d[j] && free(j, z)) { L.d[j] = INK; Q.keep.add(j); }
  for (const [k, [c, z]] of body) if (free(k, z)) { L.d[k] = c; Q.keep.add(k); if (!Q.g[k]) { Q.g[k] = -1; Q.z[k] = z; } }
}
function face(L, Q, S, p) {
  const h = S.head, J = S.jaw, px = (X, Y, c) => { const k = Y * W + X, g = Q.g[k] > 0 && Q.groups[Q.g[k]]; if (!L.d[k] || (g && !/^(head|jaw|gullet|cap)/.test(g.name))) return; L.d[k] = c; Q.keep.add(k); };
  // white hair out from under the cap, behind
  for (const [a, b, r, x, y, l, w, t] of [[-6, 3.4, -2, -1, 0.5, 9, 4.4, 2], [-6, 2, 3, -0.9, 0.9, 9.6, 4.6, 3], [-3.4, 1, 5.6, -0.55, 1, 9, 4.4, 4]]) { const d = h.dirOf(x, -y, 0); Q.lock(L, h.at(a, b, r), d[0] - (p.sw || 0) * 0.3, d[1], l, w, HAIR, t, { up: 1, line: 1, curl: 0.35 }); }
  for (const s of [-1, 1]) { if (h.N[2] * s + h.F[2] < 0.1 || (s < 0 && h.F[2] < 0.3)) continue; const [X, Y] = Q.at(h.at(6.4, 0.3, 2.9 * s)); const D = p.shut ? [[-2, 0], [-1, 1], [0, 1], [1, 0]].map(([x, y]) => [x, y, ASH[0]]) : [[-2, -1, ASH[0]], [-1, -1, ASH[0]], [0, -1, ASH[0]], [1, -1, ASH[0]], [-2, 0, ASH[0]], [-1, 0, EYE[1]], [0, 0, EYE[2]], [1, 0, s > 0 ? EYE[1] : ASH[0]], [2, 0, ASH[0]], [-1, 1, ASH[0]], [0, 1, ASH[0]], [1, 1, ASH[0]]]; for (const [x, y, c] of D) px(X + x, Y + y, c); }
  // the line of the mouth, drawn down at the corner, and his teeth: a row above, and one below when the jaw is let down
  const o = (p.jaw || 0) > 9, row = (at, b, n) => { for (let i = 0; i < n; i++) { const [X, Y] = Q.at(at(8 - i * 1.35, b - (i > 3 ? 0.5 : 0), 1 + i * 0.8)); px(X, Y, i % 2 ? BONE[3] : BONE[5]); if (o) px(X, Y + (at === J.at ? -1 : 1), i % 2 ? BONE[2] : BONE[4]); } };
  if (!o) for (let i = -1; i < 7; i++) { const [X, Y] = Q.at(h.at(8.6 - i * 1.2, -6.3 - (i > 4 ? 0.8 : 0), 0.6 + i * 0.7)); px(X, Y, ASH[0]); }
  row(h.at, -5.3, 5); if (o) row(J.at, -5.4, 4);
}
const HAIR = [ASH[1], ASH[2], ASH[3], ASH[4], ASH[5], ASH[5]];
const EYE = [ENV.flame[1], ENV.flame[2], ENV.flame[4]];
// the ledger at his belt, seen from its cover, on two links of chain
function book(L, Q, S, p) { const { k, pel } = S, c = pel.at(-3.6 * k, 2 * k, 8.4 * k), sw = p.sw || 0, z = c[2] + 6, d = [-sw * 0.5, 1]; for (let i = 0; i < 5; i++) { const X = Math.floor(c[0] + d[0] * i + OX), Y = Math.floor(c[1] + i + OY); L.d[Y * W + X] = GOLD[i & 1 ? 2 : 4]; Q.keep.add(Y * W + X); } cover(L, Q, [c[0] - 5 - sw * 2.5, c[1] + 5, z], [9.4, -1.2, 0], [-sw * 6 + 0.6, 12.4, 0], z); }
function cover(L, Q, o, a, b, z, big = 0) { plate(L, Q, o, a, b, z, (u, v) => { const e = big ? 0.075 : 0.1; if (u > 1 - e * 1.5 && v > 0.05) return PAGE[v * 9 % 1 < 0.5 ? 3 : 4]; if (u < e * 1.6) return BROWN[1]; const cr = Math.min(u - e * 1.6, 1 - e * 1.5 - u) < (big ? 0.12 : 0.16) && Math.min(v, 1 - v) < (big ? 0.12 : 0.15); if (cr) return GOLD[v < 0.5 ? 4 : 3]; if (Math.hypot((u - 0.48) * 0.75, v - 0.5) < (big ? 0.13 : 0.14)) return GOLD[v < 0.5 ? 4 : 2]; return BROWN[v < 0.12 ? 4 : u < 0.4 && v < 0.6 ? 4 : v > 0.86 ? 2 : 3]; }); }
// the ledger up before him, its cover to you: near a yard of it
function ledger(L, Q, S, p) { const [x, y, tl] = p.led, c = Math.cos(tl * rad), s = Math.sin(tl * rad), w = 19, t = 27; cover(L, Q, [x, -y, 40], [w * c, w * s, 0], [-t * s, t * c, 0], 40, 1); }

// ---------------------------------------------------------------- how he stands and goes
const I = { b: [0, 38], yaw: 34, pp: 2, cp: 7, cy: 6, h: [29, 45, 13], hd: 5, hy: 30, hr: 0, jaw: 4, sl: [10, 10], via: [[4, 80], [11, 85.4], [18.4, 78], [16, 58]], aN: [3, -26, 6, -1, 0.2], aF: [8, -25, -6, -0.8, 0.4], hN: [66, 0.5, 0.9], hF: [60, 0.6, 0.8], fN: [-7, 0, 0], fF: [10, 0, 0] };
const P = (o, b = I) => ({ ...b, ...o }), mx = (a, b, t, o) => ({ ...pose(a, b, t), ...o });
// ---- the cast: his far hand goes up, his head is drawn back over his shoulder like a snake's, and thrown the length of his spine
const GATH = P({ b: [-3, 37], cp: -3, h: [15, 58, 15], hd: -6, jaw: 14, via: [[-1, 82], [-9, 90], [-14, 82], [-4, 68]], aF: [19, 14, -6, 0.3, 1], hF: [-60, 1.6, 0.2] });
const HOLD = P({ b: [-6, 36], cp: -10, h: [10, 60, 15], hd: -10, jaw: 30, via: [[-6, 82], [-16, 89], [-22, 78], [-11, 65]], aF: [18, 20, -6, 0.3, 1], hF: [-74, 1.8, 0.1], aN: [-2, -25, 6, -1, 0.2], fN: [-9, 0, 0] });
const MID = P({ b: [3, 35], cp: 14, h: [58, 57, 14], hd: 2, jaw: 46, via: [[15, 73], [26, 72], [37, 66], [46, 59]], aF: [18, -4, -6, -0.3, 1], hF: [-10, 1.5, 0.2], aN: [-14, -20, 7, -1, 0.1], hN: [150, 1, 0.3], fN: [-16, 0, 26], fF: [14, 0, 0] });
const OUT = P({ b: [6, 34], cp: 22, h: [105, 50, 14], hd: 4, jaw: 3, via: [[26, 70], [47, 67], [70, 60], [88, 52]] }, MID);
const SAG = P({ b: [5, 34.4], cp: 19, h: [102, 43, 14], hd: 14, jaw: 9, via: [[25, 69], [46, 60], [68, 49], [86, 42]] }, OUT);
const HOM1 = P({ b: [3, 35], cp: 14, h: [74, 27, 14], hd: 26, jaw: 12, via: [[19, 74], [36, 64], [50, 46], [62, 31]] }, OUT), HOM2 = P({ b: [1, 36.4], cp: 10, h: [45, 28, 14], hd: 18, jaw: 8, via: [[11, 79], [24, 76], [33, 61], [37, 43]], fN: [-11, 0, 8], fF: [11, 0, 0] });
// ---- the bite home: out there it turns itself about, and comes back at your back
const TRN = P({ h: [104, 52, 14], hy: 96, hd: 6, jaw: 4, via: [[25, 72], [50, 73], [78, 71], [100, 66]] }, OUT), TRH = P({ h: [107, 50, 14], hy: 152, hd: -6, jaw: 38, via: [[25, 73], [54, 77], [86, 76], [112, 66]] }, OUT);
const BIT1 = P({ b: [2, 35.4], cp: 12, h: [62, 54, 16], hy: 156, hd: 2, jaw: 42, via: [[17, 82], [38, 92], [62, 86], [75, 69]] }, OUT), BIT2 = P({ b: [-2, 36.6], cp: 2, h: [28, 52, 16], hy: 156, hd: 2, jaw: 3, via: [[5, 84], [18, 95], [35, 90], [41, 69]], fN: [-11, 0, 8], fF: [11, 0, 0] });
// ---- the flail: he takes it by the bone, whirls it round over himself, and brings it down
const TAKE = P({ hold: 0.8, h: [25, 47, 13], jaw: 6, cp: 4, hN: [0, 0.4, 1.7] });
const WH = (hx, hh, hz, hy, m, mz, o) => P({ b: [-1, 37], cp: 0, hold: 0.6, h: [hx, hh, hz], hy, hd: 0, hr: 0, jaw: 22, via: [[2, 78], [4, 84], [6, 87], [(6 + hx) / 2 + m, (87 + hh) / 2 + 3, mz]], hN: [-70, 0.4, 1.7], aF: [14, -6, -6, -0.6, 0.9], hF: [-10, 1.2, 0.4], ...o });
const W1 = WH(36, 85, 6, 30, 0, 8, { b: [-4, 36], cp: -7, pp: -2, cy: 2, aF: [6, -20, -6, -1, 0.5] }), W2 = WH(8, 80, 34, 96, 3, 26, { b: [-2, 34.4], cp: 1, cy: -6, aF: [16, -14, -6, -0.6, 0.8] }), W3 = WH(-26, 87, 8, 190, 0, 6, { b: [3, 36], cp: 9, pp: 6, cy: 8, aF: [21, 0, -6, 0, 1] }), W4 = WH(5, 108, -26, 280, 0, -18, { b: [0, 38], cp: 2, cy: 12, aF: [14, -2, -6, -0.2, 1] });
const COCK = P({ b: [-6, 36.4], cp: -13, hold: 0.6, h: [-34, 78, 15], hy: 24, hd: -24, jaw: 34, via: [[-6, 80], [-8, 87], [-13, 88], [-27, 86]], hN: [-120, 0.4, 1.7], aF: [20, 6, -6, 0.2, 1], hF: [-30, 1.4, 0.2], fN: [-12, 0, 0], fF: [12, 2, -14] });
const OVER = P({ b: [2, 37], cp: 8, hold: 0.6, h: [32, 98, 15], hy: 30, hd: 20, jaw: 40, via: [[5, 80], [10, 87], [16, 89], [24, 96]], hN: [-60, 0.4, 1.7], aF: [2, -20, -7, -1, 0.3], fN: [-14, 0, 24], fF: [13, 0, 0] });
const DOWN = P({ b: [7, 30], pp: 8, cp: 38, hold: 0.44, h: [64, 11, 15], hy: 30, hd: 58, jaw: 3, via: [[26, 60], [37, 56], [47, 44], [55, 28]], hN: [30, 0.4, 1.7], aF: [-6, -20, -7, -1, 0.3], fN: [-20, 0, 34], fF: [18, 0, 0] });
const LIE = P({ b: [6, 30], cp: 35, h: [66, 9.6, 15], hd: 34, hr: 16, jaw: 14, shut: 1, via: [[25, 61], [37, 53], [48, 36], [57, 19]] }, DOWN), DRAG = P({ b: [2, 34], cp: 20, hold: 0.6, h: [44, 13, 14], hd: 20, jaw: 8, via: [[14, 75], [26, 68], [33, 50], [36, 30]], hN: [30, 0.4, 1.7], fN: [-13, 0, 14], fF: [13, 0, 0] });
// ---- the ledger up before him, his eyes over the top of it
const LED = P({ b: [-4, 33.6], cp: 6, h: [17, 71, 13], hd: 8, jaw: 3, led: [12, 62, 3], via: [[-4, 80], [-5, 90], [2, 95], [8, 87]], aN: [15, -16, 8, -0.8, 0.6], hN: [-10, 0.7, 1.2], aF: [14, -14, -6, -0.6, 0.8], hF: [0, 0.6, 1], fN: [-11, 0, 0], fF: [12, 0, 0] });
const JLT = P({ b: [-10, 33], cp: -9, h: [8, 75, 13], hd: -14, hr: -12, shut: 1, led: [5, 66, -9], aN: [18, -14, 8, -0.8, 0.6], via: [[-13, 78], [-18, 87], [-12, 94], [-3, 88]], fN: [-13, 0, 0], fF: [9, 3, -16] }, LED);
const HRT = P({ b: [-7, 36], cp: -15, h: [21, 62, 13], hd: -20, hr: -14, jaw: 34, via: [[-6, 82], [-2, 92], [8, 92], [13, 78]], aN: [-3, -22, 9, -1, 0.3], hN: [80, 1.4, 0.2], aF: [21, -2, -6, 0, 1], hF: [-30, 1.6, 0.2], fN: [-12, 0, 0], fF: [8, 2, -16] });
const KNEE = P({ b: [-5, 20], pp: 6, cp: 14, h: [35, 22, 13], hd: 30, jaw: 16, shut: 1, via: [[4, 66], [14, 68], [24, 56], [28, 38]], aN: [4, -25, 8, -1, 0.2], aF: [16, -22, -6, -0.4, 0.8], fN: [-20, 0, 74], fF: [7, 0, 0], hm: [-9, 4] });
const FOLD = P({ b: [-6, 13], pp: 44, cp: 60, h: [47, 13, 13], hd: 24, hr: 4, jaw: 12, flat: 0.8, shut: 1, via: [[24, 38], [32, 38], [40, 26], [43, 14]], hm: [-24, 8], aN: [17, -20, 8, -0.4, 0.8], hN: [20, 1.2, 0.3], aF: [20, -20, -6, -0.2, 1], hF: [20, 1.2, 0.3], fN: [-32, 0, 78], fF: [-20, 0, 70] });
const LAID = P({ b: [-8, 8.4], pp: 82, cp: 88, h: [58, 12, 13], hd: 12, hr: 6, jaw: 6, shut: 1, flat: 0.52, via: [[25, 15], [33, 21], [42, 19], [48, 14]], hm: [-27, 5], aN: [20, -2, 9, 0, -1], hN: [6, 1.2, 0.3], aF: [24, 0, -7, 0, -1], hF: [4, 1.2, 0.3], fN: [-39, 0, 84], fF: [-35, 0, 84] });
const CLIPS = {
  idle: { loop: 1, keys: () => Array.from({ length: 8 }, (_, j) => { const a = j / 8 * Math.PI * 2, s = Math.sin(a), c = Math.sin(a - 0.9); return [8, P({ b: [0, 38 - 0.5 * (1 + s)], cp: 7 + s, h: [29 + c * 0.6, 45 + c * 1.1, 13], via: [[4, 80 - 0.4 * (1 + s)], [11 + c * 0.3, 85.4 - 0.5 * (1 + s) + c * 0.4], [18.4 + c * 0.5, 78 + c * 0.8], [16 + c * 0.6, 58 + c]], hd: 5 + Math.sin(a - 1.6) * 5, jaw: j === 5 ? 12 : 4 })]; }) },
  walk: { loop: 1, speed: 0.8, keys: () => Array.from({ length: 8 }, (_, j) => { const up = [0, 0.8, 1.4, 0.8][j % 4], a = j / 8 * Math.PI * 2, sw = Math.sin(a * 2 + 0.6), arm = Math.sin(a + 0.4); return [6, P({ ...stepKey(j, 4.8, 1, 1), b: [1, 37 + up], cp: 10, h: [30 + sw * 1.4, 43 + up + sw * 1.2, 13], hd: 8 + sw * 5, via: [[5, 78 + up], [12.4 + sw * 0.4, 84 + up], [19.6 + sw * 0.8, 76 + up], [17 + sw * 1.2, 56 + up]], aN: [2 + arm * 7, -25, 7, -1, 0.2], aF: [7 - arm * 7, -25, -6, -0.8, 0.4], jaw: 4 }), 4.8]; }) },
  jump: { keys: () => [[6, P({ b: [0, 30], cp: 22, h: [31, 34, 13], hd: 12, via: [[9, 71], [18, 74], [25, 66], [26, 50]], aN: [-8, -20, 8, -1, 0.2], fN: [-9, 0, 0], fF: [10, 0, 0] })], [6, P({ b: [0, 42], cp: 4, h: [25, 40, 13], hd: 24, via: [[4, 84], [12, 87], [19, 77], [20, 59]], aN: [8, -14, 9, -0.6, 0.8], hN: [10, 1.2, 0.3], fN: [-10, 8, 44], fF: [6, 14, 20] })], [6, P({ b: [0, 40], cp: 10, h: [27, 56, 13], hd: -6, jaw: 14, via: [[5, 83], [13, 90], [20, 86], [21, 72]], aN: [12, -4, 9, -0.4, 1], hN: [-10, 1.4, 0.2], aF: [17, -4, -6, -0.3, 1], fN: [-8, 5, 16], fF: [9, 8, -4] })]] },
  land: { keys: () => [[4, P({ b: [1, 29], cp: 26, h: [34, 27, 13], hd: 26, jaw: 10, via: [[10, 69], [20, 70], [27, 58], [29, 42]], aN: [-6, -20, 8, -1, 0.2], fN: [-9, 0, 0], fF: [11, 0, 0] })], [5, P({ b: [0, 34], cp: 14, h: [30, 38, 13], hd: 12, via: [[6, 76], [15, 80], [22, 72], [24, 56]] })]] },
  cast: { tell: [1, 'glint', 22, [16, -60, 10, 10]], sfx: { 0: 'tell', 3: 'whip' }, hit: { 3: [16, -72, 56, 30], 4: [40, -66, 74, 32] }, keys: () => [[8, mx(I, GATH, 0.6, { h: [20, 53, 14], via: [[2, 82], [3, 91], [9, 88], [13, 72]] })], [8, GATH], [15, HOLD], [3, { ...MID, smear: [{ pts: [[8, -62], [24, -66], [42, -62], [56, -55]], w: 11 }] }, 0], [6, OUT], [6, SAG]] },
  home: { keys: () => [[6, HOM1], [6, HOM2], [7, mx(HOM2, I, 0.6)], [6, mx(HOM2, I, 0.9)]] },
  turn: { tell: [1, 'glint', 20, [101, -49, 10, 10]], hit: { 3: [44, -66, 62, 28], 4: [12, -64, 56, 26] }, sfx: { 3: 'whip' }, keys: () => [[6, TRN], [9, TRH], [11, P({ h: [109, 51, 14], jaw: 44 }, TRH)], [4, { ...BIT1, smear: [{ pts: [[122, -54], [104, -66], [84, -64], [69, -56]], w: 6 }] }], [6, { ...BIT2, smear: [{ pts: [[84, -57], [66, -65], [48, -61], [36, -53]], w: 5 }] }], [8, P({ jaw: 10, h: [28, 44, 15], hy: 120, hd: 12, via: [[5, 82], [16, 91], [29, 83], [33, 62]] }, BIT2)], [8, mx(BIT2, I, 0.7, { hy: 60 })]] },
  flail: { dmg: 1.35, tell: [9, 'heavy', 14, [-28, -78, 10, 10]], sfx: { 1: 'swing', 5: 'swing', 10: 'swingHeavy', 11: 'slam' }, ev: { 11: 'slam' }, pt: { 11: [64, 0] }, hit: { 10: [14, -112, 44, 54], 11: [34, -62, 48, 62] }, keys: () => [[9, TAKE], ...[W1, W2, W3, W4, W1, W2, W3, W4].map((q, i) => [i < 4 ? 5 : 4, { ...q, smear: [{ pts: RING(i), w: 5, R: [RED[1], RED[1], RED[2], RED[2]] }] }]), [14, COCK], [3, { ...OVER, smear: [{ pts: [[-32, -80], [-20, -104], [6, -114], [30, -100]], w: 12 }] }], [5, { ...DOWN, smear: [{ pts: [[34, -100], [58, -82], [70, -50], [66, -16]], w: 13 }] }], [16, LIE], [8, P({ jaw: 8, shut: 0, hd: 28 }, LIE)], [7, DRAG], [7, mx(DRAG, I, 0.6, { hold: 0.8 })]] },
  guard: { keys: () => [[4, mx(I, LED, 0.6, { led: undefined })], [7, LED], [7, P({ h: [17, 72, 13], jaw: 3 }, LED)], [7, LED], [5, mx(LED, I, 0.6, { led: undefined })]] },
  jolt: { keys: () => [[5, JLT], [6, mx(JLT, LED, 0.5, { led: [8, 64, -4], shut: 1 })], [6, LED]] },
  hurt: { keys: () => [[5, HRT], [6, P({ b: [-8, 35.6], cp: -9, h: [30, 50, 13], hd: 10, hr: 12, jaw: 26, via: [[-2, 82], [6, 90], [17, 86], [23, 70]] }, HRT)], [6, mx(HRT, I, 0.7, { h: [31, 40, 13], hd: 18, hr: 0, jaw: 8, via: [[3, 81], [12, 85], [21, 76], [25, 58]] })]] },
  death: { hold: 1, keys: () => [[6, HRT], [7, P({ b: [-7, 31], cp: -4, h: [35, 40, 13], hd: 18, hr: 10, jaw: 30, via: [[0, 76], [9, 82], [21, 76], [28, 58]], fN: [-13, 0, 10], fF: [9, 0, 0] }, HRT)], [7, KNEE], [6, P({ b: [-5, 18.6], h: [41, 11, 13], hd: 24, hr: 12, jaw: 6, via: [[5, 63], [17, 62], [28, 44], [35, 22]] }, KNEE)], [7, FOLD], [5, mx(FOLD, LAID, 0.8)], [7, P({ b: [-8, 9.4], h: [59, 13.4, 13], hd: 4 }, LAID)], [30, LAID]] },
};
function RING(i) { const a0 = [0, 1, 2, 3][i % 4] * 90, R = []; for (let t = 0; t <= 3; t++) { const a = (a0 - 74 + t * 21) * rad; R.push([5 + Math.cos(a) * 32, -(88 - Math.sin(a) * 8)]); } return R; }
export const NAMES = Object.keys(CLIPS);
export const bakeKind = baker({ CLIPS, draw, spr: { K: { sw: [0.07, 0.26] }, hang: (n, w, v) => ({ sw: [clamp(v * 0.2, -0.9, 0.9), -(n.cp - w.cp) * 0.004] }), put: (q, s) => ({ ...q, sw: (q.sw || 0) + s.sw }) }, box: (S) => hold(S, 11, 13, 9, 9) });
