// The Wax Vicar, made again (25 December 2026): a vicar of the royal chapel whose candles burned down into him. A tall stooped man of wax
// in a violet cassock and a short cape, a gold stole crossed on his chest and a belt of coins; three candles stand in the wax that has run
// down over his brow and hangs from his chin for a beard, and they burn teal. One violet shoe, and one foot that has lost its own.
//   h: his head [x, height, z]; cf: how high his candles burn (0: out; a list: each of the three), wd the lean of the flames in px; hfN hfF: a flame in the palm of that
//   hand; wax: how far down him the wax has run (0 to 1); sm: smoke off the wicks; jets: tongues of fire; pool: wax on the floor [x, half width]
import { V, clamp, hash, rad, frameOf, axes, crv, scaled, ell, cone, Pic, rim, settle, ink, INK, Img, mix, pose, UP, CUT, bones, along, sleeve, downArm, handOf, fingers, legOf, shoeOf, skirt, pleat, flame, baker, stepKey, hold } from '../wake/_man.mjs';
import * as PAL from '../../../palette.mjs';
const { FOES_DEAD: FD, HERO, FOES_GARRISON: FG, FOES_BEASTS: FB } = PAL;
const ROBE = [...FG.vest, FB.violet[5]], GOLD = [HERO.gold[0], HERO.gold[0], HERO.gold[1], HERO.gold[2], HERO.gold[3], HERO.gold[4]], WAX = FD.parch, FIRE = [FD.soul[1], FD.soul[2], FD.soul[3], FD.soul[5]], SOUL = FD.soul, DARK = [FD.marrow[0], FD.marrow[1], FD.marrow[2], FD.marrow[3]], SMOKE = [FD.boneAsh[1], FD.boneAsh[2], FD.boneAsh[3]];
const B = { k: 1.2, ua: 14, fa: 13.8, th: 16.6, sh: 16.8, sx: 7 }, HK = 1.2, W = 330, H = 200, OX = 110, OY = 165;
const CAND = [[-7, 6.2, -1, 9, 1.6], [6, 6.4, 0.6, 7.6, 1.6], [-0.8, 8, 1, 14, 1.8]];   // the three on his crown: where, how tall, how thick
function solve(p) { const S = bones(p, B); S.head = scaled(frameOf([p.h[0], -p.h[1], p.h[2] ?? 6], p.hy ?? p.yaw, p.hd || 0, [0, 0, 0], p.hr || 0), HK); return S; }
function skull(h) {
  const E = (a, b, r, rs, k, o) => ell(h.at(a, b, r), V.mul(rs, HK), h, k, o), O = [E(-1, 2, 0, [6.6, 6.2, 5.8], 0), E(2.8, -2.6, 0, [3.8, 5.4, 4.2], 2), E(4.4, -7, 0, [2.8, 2.6, 3], 2)];
  for (const s of [1, -1]) O.push(E(5.4, 2, 2.6 * s, [2.3, 1.3, 2.4], 0.5, { v: 0.14 }), E(3.6, -2.4, 3.6 * s, [2.4, 1.6, 1.7], 0.8, { v: 0.12 }));
  O.push(cone(h.at(5.8, 1.2, 0), h.at(8.8, -3.4, 0), 1 * HK, 1.7 * HK, 0.8)); return O;
}
function draw(p) {
  const S = solve(p), { k, che, pel, waist } = S, h = S.head, G = [], line = 88 - 92 * (p.wax || 0), wet = (P) => p.wax && -P[1] > line + 5 * Math.sin(P[0] * 0.55 + P[2] * 0.3) + 3 * Math.sin(P[0] * 1.3 + 2) && !(-P[1] < line + 46 && Math.sin(P[0] * 0.62 + 0.8) > 0.93 && hash(Math.floor(-P[1] / 13), 3, 7) > 0.35);   // where the wax has got to, in tongues
  const add = (name, solids, o = {}) => { const m = o.mat; G.push({ name, solids, R: ROBE, cuts: CUT, ...o, mat: (P) => (o.R !== WAX && wet(P) ? { R: WAX, dv: 0.02 + 0.2 * Math.sin(P[0] * 0.95 + 0.6 * Math.sin(P[1] * 0.12)) + (wet([P[0], P[1] + 3.4, P[2]]) ? 0 : 0.3) } : m ? m(P) : {}) }); };
  for (const [l, f] of [[S.lF, 1], [S.lN, 0]]) {
    add('leg' + f, legOf(l, k, 0.94), { R: WAX, dv: f ? -0.16 : 0.04, ao: 0.12, noShadow: 1, facet: (P, q) => (q.t === 1 ? along(q) : pel), hard: 0.4, eps: 0.5 });
    add('knee' + f, [cone(l.top, V.mix(l.top, l.kn, 0.9), 5.6 * k, 4.8 * k, 0)], { dv: f ? -0.1 : 0.1, noShadow: 1 });
    add('shoe' + f, shoeOf(l, k), { R: f ? WAX : ROBE, dv: f ? -0.06 : 0.3, ao: 0.12, noShadow: 1, facet: () => l.foot, hard: 0.5, eps: 0.5 });
  }
  const Sk = skirt(S, { r0: 6.6, r1: 13.6, hem: 8.4, dx: -1 }); S.sk = Sk;
  add('skirt', Sk.solids, { dv: 0, keep: (P) => { const [u, t] = Sk.uv(P), q = (u + 1) * 7; return t < 1 - 0.2 * hash(Math.floor(q), 5, 2) - 0.1 * Math.abs((q % 1) - 0.5) && t > -0.02; }, mat: (P) => { const [u, t] = Sk.uv(P), w = Math.abs(Math.abs(u - 0.02) - 0.13); return w < 0.035 && t < 0.86 ? { R: GOLD, dv: -0.04 } : { dv: pleat(u, t, 6, 0.1, 0.34) }; } });   // the ends of the stole: two gold bands down the front
  add('trunk', [ell(che.at(0.4 * k, 0.4 * k, 0), [7 * k, 8.6 * k, 7.8 * k], che, 0), cone(waist, che.at(0, -4 * k, 0), 6 * k, 6.8 * k, 3), ell(pel.at(0, 1.5 * k, 0), [6.6 * k, 4.4 * k, 7 * k], pel, 3)], { facet: () => che, hard: 0.4, mat: (P) => {
    const w = pel.inv(P), c = che.inv(P), b = w[1] / k; if (b > 2.8 && b < 5.6 && c[1] < -5 * k) return { R: GOLD, dv: Math.sin(Math.atan2(w[2], w[0]) * 11) > 0.72 ? -0.5 : 0.08 };   // the coins of his belt
    const y = c[1] / k + 1, z = c[2] / k - 0.6; if (c[0] < 0) return {}; return Math.abs(Math.abs(z) - Math.abs(y + 3) * 0.62) < 1.05 ? { R: GOLD, dv: 0 } : {}; } });
  for (const [a, f] of [[S.aF, 1], [S.aN, 0]]) {
    const hand = handOf(a, p.yaw, k, { z: 0.96, long: 1.1 }), sl = sleeve(a, k, 0.9, { to: 0.5, hang: 2.6 }), e = V.dot(V.sub(a.mouth, a.elb), a.dir);
    add('fore' + f, [cone(a.elb, a.wri, 2.8 * k, 2.1 * k, 0)], { R: WAX, dv: f ? -0.16 : 0, eps: 0.4 }); add('hand' + f, hand, { R: WAX, dv: f ? -0.1 : 0.04, eps: 0.4, ao: 0.3 });
    add('arm' + f, sl, { dv: f ? -0.18 : 0.05, facet: (P, q) => (q.t === 1 ? along(q) : che), hard: 0.4, keep: (P) => downArm(a, P) < e + 1, mat: (P) => (downArm(a, P) > e - 2 * k ? { R: GOLD, dv: 0.02 } : {}) });
  }
  // the short cape on his shoulders, gold along its edge
  { const a = che.at(0.6 * k, 9.4 * k, 0), b = che.at(-0.6 * k, -1.4 * k, 0), d = V.sub(b, a), l2 = V.dot(d, d); add('cape', [cone(a, b, 4.8 * k, 13 * k, 0)], { dv: 0.06, facet: () => che, hard: 0.35, keep: (P) => { const t = V.dot(V.sub(P, a), d) / l2, c = che.inv(P); return t < 0.98 && c[0] > (-7.6 - 1.4 * (1 - t)) * k && P[0] - che.at(0, 0, 0)[0] > -8 * k; }, mat: (P) => { const c = che.inv(P), t = V.dot(V.sub(P, a), d) / l2, u = Math.atan2(c[2], c[0]) / Math.PI; return t > 0.8 && Math.abs(u) < 0.66 ? { R: GOLD, dv: 0 } : { dv: pleat(u, t, 5, 0.3, 0.3) }; } }); }
  if (!p.nohead) {
    add('neck', [cone(che.at(0, 8 * k, 0), h.at(-2, -4, 0), 3.4 * k, 3 * k, 0)], { R: WAX, i: 1 });
    add('head', skull(h), { R: WAX, facet: h, hard: 0.5, eps: 0.5, dv: -0.04, selfSeam: 3, mat: (P) => { const [a, b, r] = h.inv(P); return a > 2.6 && b > -1.7 && b < 1.5 && Math.abs(r) > 1.3 && Math.abs(r) < 5 ? { dv: -0.85 } : b < -2.8 && b > -7 && a < 2.4 ? { dv: -0.24 } : {}; } });
    // the wax that has run down over his brow: a cap with tongues to it, and the three candles standing in it
    add('cap', [ell(h.at(-1, 5.4, 0), [7.6 * HK, 3.6 * HK, 6.8 * HK], h, 0), ell(h.at(-3.4, 1, 0), [5.6 * HK, 6 * HK, 6.4 * HK], h, 2)], { R: WAX, dv: -0.06, eps: 0.6, mat: () => ({}), keep: (P) => { const [a, b, r] = h.inv(P), u = Math.atan2(r, a); return b > 3.4 - 2.6 * (0.5 + 0.5 * Math.sin(u * 7 + 1)) - (a < 0 ? 3.6 : 0); } });
    CAND.forEach(([a, b, r, l, w], i) => add('cand' + i, [cone(h.at(a, b - 1, r), h.at(a, b + l * (p.burn ?? 1), r), w * HK, (w - 0.3) * HK, 0)], { R: WAX, dv: i === 2 ? 0.5 : 0.36, eps: 0.4, noShadow: 1, keep: (P) => h.inv(P)[1] < b + l * (p.burn ?? 1), mat: (P) => { const q = h.inv(P), y = q[1] - b, e = l * (p.burn ?? 1) - y; return y < 2.2 + 1.2 * Math.sin(q[0] * 2.6 + i) ? { R: WAX, dv: -0.5 } : e < 1.3 && e > 0.2 ? { R: WAX, dv: -0.16 } : {}; } }));
  }
  const Q = new Pic(W, H, OX, OY).cast(G).shade().broad(1, 1).tidy(2).seams(1.6), L = Q.bake(); Q.keep = new Set();
  if (p.wax > 0.8) for (const [x, l, w] of [[-9, 9, 4], [-3, 6, 3.4], [3.6, 11, 4.4], [9, 7, 3.6]]) { const q = [S.hem[0] + x * k * 0.9, S.hem[1] - 4, 14], n = Math.min(l, -q[1] - 1); if (n > 3) Q.lock(L, q, 0, 1, n, w, WAX, 5, { up: 1, line: 1, root: 0.9 }); }   // and hangs from his hem
  if (!(p.wax > 0.7)) tassel(L, Q, S, p); if (!p.nohead) face(L, Q, S, p);
  fingers(L, Q, S.aF, [WAX[0], WAX[1], WAX[2], WAX[3]], 2, { base: 2 }); fingers(L, Q, S.aN, WAX, 2, { base: 3, up: 9 });
  rim(L, FD.ghostV[1], { floor: 1e9, max: 150, keep: Q.keep }); for (let y = OY; y < H; y++) for (let x = 0; x < W; x++) L.d[y * W + x] = 0; settle(L, Q.keep); ink(L);
  const j = p.j || 0; S.wicks = CAND.map(([a, b, r, l]) => h.at(a, b + l * (p.burn ?? 1) + 0.6, r));
  if (p.pool) pool(L, Q, ...p.pool);
  if (!p.nohead) S.wicks.forEach((q) => { const u = h.dirOf(0.12, 1); for (let t = 0; t < 3; t++) { const k = Math.floor(q[1] + u[1] * t + OY) * W + Math.floor(q[0] + u[0] * t + OX); L.d[k] = t < 2 ? INK : WAX[0]; Q.keep.add(k); } });
  if (!p.nohead) S.wicks.forEach((q, i) => { const f = Array.isArray(p.cf) ? p.cf[i] : p.cf ?? 1, n = j * 2 + i; if (f > 0) fire(L, Q, q, (11 + (i === 2 ? 3 : 0) + [0, 2, 1, -1][n % 4]) * f, (6.4 + (n % 2) * 0.6) * Math.min(1.2, 0.5 + f * 0.5), (p.wd || 0) + [0.6, -0.8, 1.2, 0][(n + i) % 4], n); });
  for (const [f, a] of [[p.hfF, S.aF], [p.hfN, S.aN]]) if (f) fire(L, Q, V.add(a.hand.f.at(5 * k, 0, 0), [0, -4, 6]), 14 * f, 7 * Math.min(1.2, 0.5 + f * 0.5), (p.wd || 0) * 0.6 + [0.8, -0.8][j % 2], j);
  if (p.chip) for (let i = 0; i < 7; i++) { const a = (i * 47 - 80) * rad, r = (p.chip === 1 ? 17 : 25) + (i % 3) * 4, X = Math.round(14 + Math.cos(a) * r * 0.9 + OX), Y = Math.round(-46 + Math.sin(a) * r + (p.chip - 1) * 9 + OY); for (const [x, y, c] of [[0, 0, 5], [1, 0, 4], [0, 1, 4], [1, 1, 3], [i % 2 ? 2 : -1, 1, 3]]) if (Y + y < OY) L.d[(Y + y) * W + X + x] = WAX[c]; }
  for (const m of p.jets || []) tongue(L, Q, m.pts, m.w, m.ph || 0);
  for (const [x, y, n] of p.sm || []) smoke(L, x, y, n);
  S.tips = [S.wicks[2], S.aF.wri, S.aN.wri]; return { F: { img: L, ox: OX, oy: OY }, S, Q };
}
// a flame and the lick that has just come off it
function fire(L, Q, q, h, w, l, n) { flame(L, Q, q, h, w, l, FIRE); if (h > 8 && n % 3) { const X = Math.floor(q[0] + l * 1.5 + OX), Y = Math.floor(q[1] - h - 3 - (n % 2) + OY); for (const [x, y] of [[0, 0], [0, -1], [n % 2, -2]]) { const k = (Y + y) * W + X + x; if (!L.d[k]) L.d[k] = SOUL[3]; } } }
// fire blown along a line: narrow at the wick, full in the middle, ragged and split at its end; three hard tones and a white heart
function tongue(L, Q, pts, w, ph) {
  const n = 60, S = Array.from({ length: n + 1 }, (_, i) => crv(pts, (i / n) * (pts.length - 1))), X = S.map((q) => q[0]), Y = S.map((q) => q[1]);
  for (let y = Math.floor(Math.min(...Y) - w - 4); y <= Math.min(-1, Math.max(...Y) + w); y++) for (let x = Math.floor(Math.min(...X) - 3); x <= Math.max(...X) + 5; x++) { let m = 1e9, b = 0; for (let i = 0; i <= n; i++) { const d = (S[i][0] - x - 0.5) ** 2 + (S[i][1] - y - 0.5) ** 2; if (d < m) { m = d; b = i; } }
    const t = b / n, sd = S[b][1] - y - 0.5, lick = sd > 0 ? 1 + 0.5 * Math.max(0, Math.sin(t * 17 - ph * 2.1)) : 0.8, hw = w * (t < 0.62 ? 0.3 + 0.7 * Math.sin(t / 0.62 * Math.PI / 2) : Math.pow(Math.max(0, 1 - (t - 0.62) / 0.38), 0.7)) * lick, d = Math.sqrt(m); if (d > hw) continue; const k = (y + OY) * W + x + OX, q = d / hw; L.d[k] = q > 0.78 ? FIRE[0] : q > 0.52 ? FIRE[1] : q > 0.26 || t > 0.8 ? FIRE[2] : FIRE[3]; }
}
function smoke(L, x, y, n) { for (let i = 0; i < 4; i++) { const w = [2, 3, 3, 2][i], X = Math.round(x + Math.sin(i * 1.7 + n) * 2 + OX), Y = Math.round(y - i * 5 - n * 3 + OY); for (let u = 0; u < w; u++) for (let v = 0; v < 2 - (i === 3 ? 1 : 0); v++) { const k = (Y + v) * W + X + u; if (!L.d[k]) L.d[k] = SMOKE[i < 2 ? 1 : 0]; } } }
// wax on the floor: a flat pool, lit along its lip
function pool(L, Q, x, hw, up = 3) { for (let y = 0; y < up; y++) { const w = hw * Math.sqrt(1 - ((y) / up) ** 2); for (let u = Math.floor(x - w); u <= x + w; u++) { const k = (OY - 1 - y) * W + u + OX, e = u - x + w < 1.5 || x + w - u < 1.5; if (L.d[k] && Q.keep.has(k)) continue; L.d[k] = e && y < up - 1 ? WAX[1] : y === up - 1 ? WAX[5] : y === 0 ? WAX[2] : WAX[4]; } } }
// the end of his belt: three coins on a cord, and a tassel
function tassel(L, Q, S, p) {
  const { k, pel } = S, a = pel.at(3.6 * k, 3.2 * k, 6.4 * k), sw = (p.sw || 0) * 0.7; for (let i = 0; i < 2; i++) { const t = (i + 1) * 5.4, X = Math.floor(a[0] - sw * t * 0.5 + OX), Y = Math.floor(a[1] + t + OY); for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) if (Y + y < OY) { const q = (Y + y) * W + X + x; L.d[q] = y < 0 || (x < 0 && !y) ? GOLD[4] : y > 0 ? GOLD[2] : GOLD[3]; Q.keep.add(q); } for (const y of [2, 3]) { const q = (Y + y) * W + X; if (Y + y < OY) { L.d[q] = GOLD[0]; Q.keep.add(q); } } }
  const T = [a[0] - sw * 8, a[1] + 13, a[2] + 4]; if (T[1] < -20) Q.lock(L, T, -sw * 0.4, 1, 7, 4.4, GOLD, 3, { up: 1, line: 1, root: 0.5 });
}
function face(L, Q, S, p) {
  const h = S.head, px = (X, Y, c) => { const k = Y * W + X, g = Q.g[k] > 0 && Q.groups[Q.g[k]]; if (!L.d[k] || (g && !/^(head|cap)/.test(g.name))) return; L.d[k] = c; Q.keep.add(k); };
  // the wax that hangs from his cheek and chin: four long drops for a beard, the middle one the longest
  for (const [a, b, r, l, w, t] of [[-0.6, -5, 3, 8, 3.4, 3], [2, -6.6, 2.6, 12, 3.8, 4], [6.6, -7, -0.6, 9, 3.4, 4], [4.6, -7.4, 1.6, 15, 3.8, 5]]) { const q = h.at(a, b, r), hang = Math.min(l, Math.max(3, -q[1] - 1)); Q.lock(L, q, -(p.sw || 0) * 0.3 + 0.04, 1, hang, w, WAX, t, { up: 1, line: 0, root: 0.7 }); }
  for (const s of [-1, 1]) { if (h.N[2] * s + h.F[2] < 0.1 || (s < 0 && h.F[2] < 0.3)) continue; const [X, Y] = Q.at(h.at(5.8, -0.2, 2.8 * s)); const D = p.shut ? [[-2, 0], [-1, 1], [0, 1], [1, 0]].map(([x, y]) => [x, y, WAX[0]]) : [[-2, -1, WAX[0]], [-1, -1, WAX[0]], [0, -1, WAX[0]], [1, -1, WAX[0]], [-2, 0, WAX[0]], [-1, 0, SOUL[3]], [0, 0, SOUL[5]], [1, 0, s > 0 ? SOUL[3] : WAX[0]], [2, 0, WAX[0]], [-1, 1, WAX[0]], [0, 1, WAX[0]], [1, 1, WAX[0]]]; for (const [x, y, c] of D) px(X + x, Y + y, c); }
  if ((p.jaw || 0) > 6) { const [X, Y] = Q.at(h.at(5.4, -6, 1.6)); for (let y = 0; y < 5; y++) for (let x = -2; x <= 2; x++) if (Math.abs(x) < 2 || (y > 0 && y < 4)) { const k = (Y + y) * W + X + x; if (L.d[k]) { L.d[k] = y ? DARK[0] : WAX[0]; Q.keep.add(k); } } }   // one round mouth
  else for (let i = -1; i < 5; i++) { const [X, Y] = Q.at(h.at(7 - i * 1.15, -5.6 - Math.max(0, i - 2) * 0.55, 0.6 + i * 0.7)); px(X, Y, WAX[0]); }
}
const P = (o, b = I) => ({ ...b, ...o }), mx = (a, b, t, o) => ({ ...pose(a, b, t), ...o });
const I = { b: [0, 42.6], yaw: 34, pp: 3, cp: 15, cy: 5, h: [13, 74, 6], hd: 8, hy: 32, hr: 0, jaw: 0, aN: [11, -21, 9, -0.7, 0.8], aF: [28, -7, -6, -0.2, 1], hN: [10, 1.25, 0.34], hF: [-4, 1.2, 0.25], fN: [-7, 0, 0], fF: [10, 0, 0], cf: 1, wd: 0, wax: 0 };
const LIFT = P({ b: [-2, 42.4], cp: 5, h: [7, 77, 6], hd: -4, aF: [25, 17, -6, 0.2, 1], hF: [-30, 1.1, 0.2], hfF: 1, aN: [8, -20, 9, -0.8, 0.7] });
const STOOP1 = P({ b: [2, 38], pp: 8, cp: 30, h: [23, 63, 6], hd: 20, wd: -4, aF: [30, 2, -6, -0.2, 1], hF: [10, 1, 0.3], hfF: 1.2, aN: [-13, -27, 10, -1, 0.2], hN: [100, 1.2, 0.2], fN: [-13, 0, 16], fF: [13, 0, 0] });
const STOOP = P({ b: [4, 30], pp: 16, cp: 52, h: [32, 51.6, 6], hd: 30, wd: -2, aF: [22, -25, -6, -0.4, 0.9], hF: [30, 1.1, 0.2], hfF: 1.1, aN: [-15, -15, 10, -1, 0.3], hN: [150, 1.1, 0.3], fN: [-18, 0, 30], fF: [16, 0, 0] });
const UPRT = P({ b: [-4, 43], pp: -2, cp: -6, h: [0, 80, 6], hd: -10, cf: 1.7, aN: [-6, -16, 14, -1, 0.3], hN: [40, 1.3, 0.1], aF: [20, 6, -8, -0.2, 1], hF: [-30, 1.3, 0.1] });
const BOWD = P({ b: [-6, 39], pp: 26, cp: 64, cy: 0, h: [30, 53, 6], hd: 82, hy: 26, jaw: 8, aN: [-16, -4, 14, -0.6, 1], hN: [170, 1.3, 0.1], aF: [-6, -20, -9, -1, 0.4], hF: [120, 1.2, 0.2], fN: [-11, 0, 0], fF: [14, 0, 0] });
const JET = (g, ph, from = 0) => ({ jets: [[[-4, 60, 0.8], 11], [[6, 45, 0.7], 9], [[0, 52, 1], 14]].map(([[d, y, m], w]) => { const x0 = 45 + (m === 1 ? 8 : 0) + from, l = 66 * g * m; return { pts: [[x0, -y], [x0 + l * 0.35, -y - d * 0.1], [x0 + l * 0.7, -y + d * 0.6 - 1], [x0 + l, -y + d * 0.3 - 5]], w: w * 0.62 * Math.min(1, 0.5 + g * 0.5), ph: ph + d }; }) });
const SMK = (n) => [[46, -62, n], [54, -54, n + 1], [46, -47, n]];
const SET = P({ b: [-2, 39], cp: 18, h: [12, 69, 6], hd: 22, shut: 1, cf: 0.7, aN: [16, -9, 9, -0.6, 0.9], hN: [-50, 0.5, 0.7], aF: [18, -8, -5, -0.4, 1], hF: [-50, 0.5, 0.7], fN: [-9, 0, 0], fF: [9, 0, 0] });
const HRT = P({ b: [-6, 41], cp: -6, h: [0, 76, 6], hd: -14, hr: -10, shut: 1, jaw: 16, wd: 7, cf: 0.8, aN: [0, -20, 10, -1, 0.3], hN: [60, 1.3, 0.1], aF: [22, 4, -6, 0, 1], hF: [-40, 1.4, 0.1], fN: [-12, 0, 0], fF: [8, 2, -16] });
const KNEE = P({ b: [-6, 23], pp: 4, cp: 20, h: [13, 50, 6], hd: 20, shut: 1, cf: [0, 0.4, 0.8], sm: [[2, -66, 1]], aN: [19, -9, 6, -0.5, 1], hN: [-50, 0.3, 0.4], aF: [21, -9, -2, -0.4, 1], hF: [-50, 0.3, 0.4], fN: [-22, 0, 74], fF: [-14, 0, 60], hm: [-8, 3] });
const FOLD = P({ b: [-6, 15], pp: 34, cp: 66, h: [29, 21, 6], hd: 50, shut: 1, cf: 0, burn: 0.7, pool: [10, 26, 3], sm: [[44, -34, 0]], hm: [-24, 6], aN: [20, -12, 8, -0.4, 0.8], hN: [20, 1.2, 0.2], aF: [22, -12, -6, -0.2, 1], hF: [20, 1.2, 0.2], fN: [-34, 0, 80], fF: [-24, 0, 74] });
const CLIPS = {
  idle: { loop: 1, keys: () => Array.from({ length: 8 }, (_, j) => { const a = j / 8 * Math.PI * 2, s = Math.sin(a), c = Math.sin(a - 0.9); return [8, P({ b: [0, 42.6 - 0.5 * (1 + s)], cp: 15 + s, h: [13 + c * 0.4, 74 - 0.6 * (1 + s), 6], hd: 8 + c * 2, aF: [28 + c, -7 - s * 1.2, -6, -0.2, 1], aN: [11, -21 - s * 0.6, 9, -0.7, 0.8] })]; }) },
  walk: { loop: 1, speed: 0.7, keys: () => Array.from({ length: 8 }, (_, j) => { const up = [0, 0.8, 1.4, 0.8][j % 4], a = j / 8 * Math.PI * 2, arm = Math.sin(a + 0.4), nod = Math.sin(a * 2 + 0.6); return [7, P({ ...stepKey(j, 4.9, 1, 1), b: [1, 41.4 + up], cp: 18, h: [15 + nod * 0.5, 72.4 + up, 6], hd: 9 + nod * 2, wd: -3, aN: [9 + arm * 4, -21, 9, -0.7, 0.8], aF: [29 - arm * 2, -7 + nod, -6, -0.2, 1] }), 4.9]; }) },
  jump: { keys: () => [[6, P({ b: [0, 34], cp: 28, h: [19, 61, 6], hd: 16, aN: [2, -24, 9, -1, 0.4], aF: [18, -20, -6, -0.6, 0.8], cf: 0.8 })], [6, P({ b: [0, 46], cp: 10, h: [11, 79, 6], hd: -2, cf: 0.8, wd: 0, aN: [8, -20, 9, -0.8, 0.6], aF: [24, 4, -6, -0.2, 1], fN: [-10, 8, 44], fF: [6, 14, 20] })], [6, P({ b: [0, 45], cp: 16, h: [13, 77, 6], hd: 10, cf: 1.2, aN: [10, -6, 10, -0.6, 1], hN: [-20, 1.3, 0.2], aF: [24, 8, -6, -0.2, 1], hF: [-20, 1.3, 0.2], fN: [-8, 5, 16], fF: [9, 8, -4] })]] },
  land: { keys: () => [[4, P({ b: [1, 32], cp: 32, h: [22, 58, 6], hd: 22, aN: [4, -24, 9, -1, 0.4], aF: [20, -20, -6, -0.6, 0.8], cf: 0.7, fN: [-9, 0, 0], fF: [12, 0, 0] })], [5, P({ b: [0, 38], cp: 22, h: [17, 67, 6], hd: 14 })]] },
  // ---- he lights one in his palm, holds it up, and bends and sets it to the floor: it runs away from him down the boards
  cast: { tell: [2, 'glint', 18, [32, -104, 10, 10]], sfx: { 0: 'candle', 4: 'whip' }, ev: { 1: 'wicks', 4: 'run' }, pt: { 4: [44, 0] }, keys: () => [[8, P({ cp: 12, h: [11, 74.6, 6], hd: 4, aF: [20, 2, -6, -0.2, 1], hF: [-20, 1, 0.3], hfF: 0.5 })], [8, LIFT], [17, P({ b: [-4, 42], cp: 2, h: [5, 77.6, 6], hd: -8, hfF: 1.4, cf: 1.25 }, LIFT)], [4, STOOP1], [6, STOOP], [22, P({ h: [31, 53, 6], hfF: 0.5 }, STOOP)], [8, mx(STOOP, I, 0.55, { hfF: 0 })], [7, mx(STOOP, I, 0.85, { hfF: 0 })]] },
  // ---- the bow: up he goes, all three burn tall; and he makes you his bow, and they go out over your head if you make him yours
  bow: { dmg: 1.3, tell: [1, 'heavy', 18, [4, -112, 12, 12]], sfx: { 0: 'candle', 3: 'flame' }, hit: { 3: [44, -66, 40, 22], 4: [46, -68, 74, 26], 5: [46, -68, 78, 26] }, keys: () => [[9, P({ cp: 6, h: [8, 77, 6], hd: 0, cf: 1.35, aN: [2, -18, 12, -1, 0.4], aF: [22, -2, -7, -0.4, 1] })], [18, UPRT], [4, mx(UPRT, BOWD, 0.55, { cf: 1.1, wd: -5, aN: [-20, -20, 14, -1, 0.3], hN: [120, 1.3, 0.1], aF: [6, -27, -8, -1, 0.4] })], [4, { ...BOWD, cf: 0.4, ...JET(0.5, 0) }], [6, { ...BOWD, cf: 0, ...JET(1, 1) }], [6, { ...BOWD, cf: 0, ...JET(1.06, 2) }], [5, { ...BOWD, cf: 0, ...JET(0.45, 3, 26) }], [16, P({ cf: 0, sm: SMK(0) }, BOWD)], [16, P({ cf: 0, sm: SMK(1), h: [31, 52, 6] }, BOWD)], [8, mx(BOWD, I, 0.5, { cf: 0, aN: [-8, -28, 12, -1, 0.3], hN: [80, 1.3, 0.1], aF: [12, -26, -8, -0.8, 0.6] })], [7, mx(BOWD, I, 0.85, { cf: 0.5 })]] },
  // ---- the wax comes down over him, and sets
  guard: { sfx: { 0: 'squelch' }, keys: () => [[4, mx(I, SET, 0.6, { wax: 0.3 })], [5, P({ wax: 0.6 }, SET)], [10, P({ wax: 0.92 }, SET)], [10, P({ wax: 0.94, h: [12, 68.4, 6] }, SET)], [5, mx(SET, I, 0.6, { wax: 0.4 })]] },
  jolt: { keys: () => [[5, P({ wax: 0.92, chip: 1, b: [-5, 40], cp: 8, h: [6, 70, 6], hd: 2, shut: 1, fN: [-12, 0, 0], fF: [8, 2, -12], wd: -6 }, SET)], [6, P({ wax: 0.6, chip: 2, b: [-3, 40], h: [9, 69, 6] }, SET)], [6, mx(SET, I, 0.6, { wax: 0.24 })]] },
  hurt: { keys: () => [[5, HRT], [6, P({ b: [-7, 40], cp: 2, h: [6, 73, 6], hd: 8, hr: 8, wd: 4 }, HRT)], [6, mx(HRT, I, 0.7, { shut: 0, hr: 0 })]] },
  // ---- they go out, one, and one, and one; he goes down on his knees as if to pray, and there is no more candle left in him
  death: { hold: 1, sfx: { 3: 'candle' }, keys: () => [[6, HRT], [8, P({ b: [-5, 36], cp: 12, h: [10, 68, 6], hd: 16, cf: [0, 0.6, 0.8], sm: [[2, -84, 0]], fN: [-12, 0, 10], fF: [9, 0, 0], wd: 2 }, HRT)], [8, KNEE], [8, P({ h: [18, 44, 6], hd: 26, cf: [0, 0, 0.6], pool: [4, 15, 2], sm: [[27, -58, 0]] }, KNEE)], [7, FOLD], [7, P({ b: [-5, 12], h: [31, 15, 6], hd: 58, pool: [12, 32, 3], burn: 0.5, sm: [[45, -30, 0]] }, FOLD)], [9, P({ b: [-5, 10], h: [32, 11, 6], hd: 66, pool: [14, 37, 3], burn: 0.36, sm: [[44, -26, 1]] }, FOLD)], [30, P({ b: [-5, 9], h: [32, 9.6, 6], hd: 70, pool: [14, 39, 3], burn: 0.3 }, FOLD)]] },
};
export const NAMES = Object.keys(CLIPS);
// what he lights on the floor. wick: where it will come up; lick: there it is, and gone
const mini = (w, h, fn, up = 0) => { const L = new Img(w, h), Q = { W: w, H: h, OX: w >> 1, OY: h, g: new Int32Array(w * h), z: new Float64Array(w * h), keep: new Set() }; fn(L, Q); return { img: L, ox: w >> 1, oy: h - up }; };
const shots = () => ({
  wick: [0, 1, 2].map((n) => mini(24, 14, (L, Q) => { for (const [x, h, w] of [[-5, 4, 3], [0.5, 7 + (n & 1), 4], [6, 4, 3]]) flame(L, Q, [x, -1], h + (n + x > 5 ? 1 : 0), w, [0.6, -0.8, 0][n], [SOUL[1], SOUL[2], SOUL[2], SOUL[3]]); })),
  lick: [10, 24, 34, 37, 33, 25, 15, 7].map((h, n) => mini(40, 44, (L, Q) => { const w = [10, 12, 12, 11, 10, 9, 8, 6][n], s = n % 2 ? 1 : -1; flame(L, Q, [-7, -1], h * 0.6, w * 0.8, -s * 2, FIRE); flame(L, Q, [7, -1], h * 0.52, w * 0.76, s * 2.4, FIRE); flame(L, Q, [0, -1], h, w, s * 1.8, FIRE); }, 14)),   // (its middle, where it burns him, 14 off the floor)
});
export const bakeKind = baker({ CLIPS, draw, shots, spr: { K: { sw: [0.07, 0.26] }, hang: (n, w, v) => ({ sw: [clamp(v * 0.2, -0.9, 0.9), -(n.cp - w.cp) * 0.004] }), put: (q, s) => ({ ...q, sw: (q.sw || 0) + s.sw }) }, box: (S) => hold(S, 12, 14, 9, 8) });
