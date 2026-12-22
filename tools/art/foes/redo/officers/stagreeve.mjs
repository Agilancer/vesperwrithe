// The Horn Reeve: the steward of the Barbican's gate, who counts every one that passes. A tall, straight man in a long blood-red
// coat, a stag's skull for his helm and its antlers growing out of it, a collar of bright steel, the ledger on its chain at his
// hip, and the count he keeps notched in his haft by fives; both hands on a long crescent axe with a green stone at its socket. The
// garrison's body and plate (../soldiery/_soldier.mjs, imported and never changed); what is his alone is here.
import { Img } from '../../../px.mjs';
import { arc, blow, backOf, march, maker } from '../soldiery/_clips.mjs'; import { grown, lit, KNEEL, PRONE } from './_officers.mjs';
import { soldier, LIVERY, haft, edgeOf, facet, lum, nq, clamp, lerp, add, sub, mix, unit, len, step, tone, metal, VOID, GD, WD, BRIGHT, PAL } from '../soldiery/_soldier.mjs';
const rad = Math.PI / 180, PH = PAL.PHOBOS, BN = PH.bone, IV = PAL.ARMS.ivory, HN = [PH.bone[0], IV[0], IV[1], IV[2], IV[3], IV[4]], BLUE = PH.royal, JADE = PAL.ARMS.jade, BEARD = [PH.ash[1], PH.ash[2], PH.ash[3], PH.ash[4], PH.ash[5], PAL.ARMS.ray[3]], SK = PAL.HERO.skin;
export const L = { ...LIVERY.red, id: 'stagreeve', fit: GD, eye: [JADE[3], PAL.HERO.verdigris[2]] }; const R = L.cloth;
const pick = (A, i) => A[clamp(i, 0, A.length - 1)];
// a smooth line through points
const cr = (a, b, c, d, t) => a.map((_, i) => 0.5 * (2 * b[i] + (c[i] - a[i]) * t + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * t * t + (3 * b[i] - a[i] - 3 * c[i] + d[i]) * t * t * t));
export const strand = (P, n = 4) => { const q = (i) => P[clamp(i, 0, P.length - 1)], o = []; for (let i = 0; i + 1 < P.length; i++) for (let j = 0; j < n; j++) o.push(cr(q(i - 1), q(i), q(i + 1), q(i + 2), j / n)); o.push(P.at(-1)); return o; };

// ---- the antlers, by their real branches: a beam, and from the front of it the brow tine, the bez, the trez, and three points
// for a crown. [h up, f ahead, r out to its side] from the middle of the skull; girth at root and tip
const RACK = [
  [[[10.6, -0.6, 3.2], [12.4, -2.2, 7.6], [15.6, -3.2, 13], [20.6, -2.8, 17.6], [26, -1, 19.8], [30.4, 0.6, 18.6]], 2.1, 1.25],   // the beam
  [[[11.4, -0.4, 5], [11.6, 4, 8.4], [15, 7, 9.6]], 1.35, 0.55],                                                                   // brow
  [[[14.6, -2.8, 11.4], [14.2, 0.6, 17], [17.2, 2, 21]], 1.3, 0.55],                                                              // bez
  [[[21, -2.6, 17.8], [21.6, -0.4, 23], [25, 0.2, 26.4]], 1.25, 0.55],                                                            // trez
  [[[26.4, -0.8, 19.8], [30.8, -1.4, 23], [35, -1.4, 23.8]], 1.2, 0.5], [[[29.6, 0.4, 18.8], [33, 1, 15.6], [37, 1.4, 14.4]], 1.2, 0.5],            // the crown
];
const antlers = (c, J) => { for (const s of [-1, 1]) for (const [P, a, b] of RACK) { const Q = strand(P.map(([h, f, r]) => J.P(h, f, r * s)), 4), n = Q.length - 1, main = a > 2;
  c.V.tube(Q, Q.map((_, i) => lerp(a, b, Math.pow(i / n, 0.8)) * J.k), (q) => { const t = (q.i ?? 0) / n, v = lum(nq(q)); let i = step(v, [0.02, 0.4, 0.86]) + 2; if (main && q.q < 0.1) i = Math.min(i, 2); return pick(HN, i - (s < 0 ? 1 : 0)); }, c.G(s < 0 ? 'hornF' : 'hornN')); }
  for (const s of [-1, 1]) c.V.ball(J.P(10.6, -0.8, 3.7 * s), 2.3 * J.k, (q) => pick(GD, step(lum(nq(q)), [0.0, 0.5, 0.85]) + (s < 0 ? 1 : 2)), c.G('burr')); };

// ---- the helm: a man's head, the stag's skull worn over it. Under the skull's teeth: the dark, his mouth and his beard
const ORBIT = (() => { const im = new Img(6, 5), K = { k: VOID, d: BN[0], g: L.eye[0], G: L.eye[1], b: BN[1] }; ['.dddd.', 'dkkkkd', 'dkgGkd', 'dkkkkb', '.dddb.'].forEach((r, y) => [...r].forEach((e, x) => { if (K[e]) im.px(x, y, K[e]); })); return im; })();
const DEAD = (() => { const im = Img.from(ORBIT); im.px(2, 2, VOID); im.px(3, 2, VOID); return im; })();
const SKULL = { square: 0.94, rows: [[-3.4, 3.6, 3.4, 3.2], [-1.4, 5, 4.2, 3.9], [1.4, 5.4, 4.6, 4.3], [4.2, 5, 4.8, 4.5], [5, 5.8, 5.4, 5.2], [7.6, 6, 5.5, 5.2], [10, 5, 5, 4.6], [12, 3, 3.6, 3], [12.8, 0, 0.4, 0.2]],
  paint(c, q) { const { h, th, a, n } = q, v = lum(n);
    if (h < 4.7) { if (c.p.helmOff) return 0; if (a > 84) return R[step(v, [0.05, 0.5, 0.9]) + 1]; if (h > 3.7) return VOID; if (h > 1.3 && a < 70) return h < 1.9 && a < 40 ? SK[0] : SK[a < 46 ? 2 : 1];
      return pick(BEARD, step(v, [0.0, 0.42, 0.8]) + 1); }
    if (h < 6.3 && a > 50) return pick(GD, step(v, [0.05, 0.5, 0.86]) + 1); return pick(BN, step(v, [-0.1, 0.18, 0.46, 0.74, 0.94]) + (a > 120 ? 0 : 1)); },
  extra(c, J) {
    // the long face of it: a brow, a bridge that dips, the nose; its cheek a plane from the light; gilt along its lower edge
    const S = [[9, 3.2, 3.9, 3.5], [8.4, 6, 3.6, 3.2], [7.2, 9.2, 2.9, 2.7], [5.8, 12.4, 2.3, 2.1], [4.4, 14.6, 1.5, 1.4]], N = 20, nose = (q) => { const u = q.i / (S.length - 1), an = (q.j / N) * 360, v = lum(nq(q)); if (u > 0.8 && an > 20 && an < 150) return VOID; if (an > 196 && an < 344) return an > 214 && an < 326 ? BN[0] : GD[v > 0.1 ? 3 : 2]; if (Math.abs(an - 90) < 13 && u < 0.76) return BN[5]; if (u > 0.3 && u < 0.66 && an > 26 && an < 48) return BN[1]; return pick(BN, step(v, [0, 0.3, 0.6, 0.88]) + 1); };
    c.V.mesh(S.map(([h, f, a, b]) => Array.from({ length: N + 1 }, (_, j) => { const t = (j / N) * 2 * Math.PI, y = Math.sin(t) * a, r = Math.cos(t) * b; return J.P(h + y * 0.86, f + y * 0.5, r); })), nose, c.G('helm'), { flip: true });
    if (!c.p.helmOff) { const BR = [[0.6, 4.6, 3.1], [-1.4, 5.8, 3.2], [-3.8, 6.8, 2.6], [-6, 7.2, 1.7], [-8, 7, 0.5]]; c.V.tube(BR.map(([h, f]) => J.P(h, f, 0)), BR.map((q) => q[2] * J.k), (q) => { const v = lum(nq(q)), x = q.s * 1.7 + 6.2, e = x - Math.floor(x); return pick(BEARD, step(v, [-0.1, 0.3, 0.66]) + 2 - (e < 0.3 ? 2 : 0)); }, c.G('beard')); } for (const v of BEARD) c.keep.add(v);
    antlers(c, J); L.eye.forEach((v) => c.keep.add(v)); const e = J.P(8.7, 4.4, 4.6); c.V.sprite((c.p.eye || 0) >= 3 ? DEAD : ORBIT, Math.round(e[0]) - 3, Math.round(e[1]) - 2, e[2] + 5 * c.k, c.G('helm')); } };

// ---- the axe: a crescent moon of bright steel on a long dark haft, a small hook behind, a gilt socket with the green stone in it
export const AT = 33; const MOON = (() => { const o = [], i = [], n = 18; for (let j = 0; j <= n; j++) { const t = lerp(-104, 92, j / n) * rad; o.push([Math.sin(t) * 14.6 + 1, Math.cos(t) * 11.8 + 3.4]); } for (let j = n; j >= 0; j--) { const t = lerp(-92, 80, j / n) * rad; i.push([Math.sin(t) * 11.6 + 0.6, Math.cos(t) * 6 + 0.2]); } return [...o, ...i]; })();
const axe = (c, h0, U, p) => { const W = edgeOf(U, p.wr || 0), k = c.k, h = add(h0, U, -(p.slide || 0) * k), o = add(h, U, AT * k);
  haft(c, h, U, -(p.foot || 27), AT + 5, 1.25, { ramp: WD, base: 1, wrap: [[-3.6, 3.6, L.leather], [-13, -12, GD], [AT - 8, AT - 7, GD]], cap: L.metal });
  for (const n of [0, 1, 2, 3]) c.tube([add(h, U, (15.6 + n * 2.6) * k), add(h, U, (16.3 + n * 2.6) * k)], [1.4, 1.4], () => PH.leather[5], 'weapon', { flat0: true, flat1: true });
  for (let n = 0; n < (p.count || 0); n++) c.tube([add(h, U, (17.6 + n * 3.6) * k), add(h, U, (19.2 + n * 3.6) * k)], [2.5, 2.5], (q) => HOLY[q.q > 0.2 && q.q < 0.8 ? 3 : 2], 'weapon', { flat0: true, flat1: true });   // the count: a notch lights for each knock
  c.V.panel(o, U, W, [[2.6, 0], [2.2, 4.4], [3.4, 8], [-3.4, 8], [-2.2, 4.4], [-2.6, 0]].map((q) => q.map((v) => v * k)), (a, b) => BRIGHT[a > 0.6 * k ? 4 : a > -0.8 * k ? 3 : 2], c.G('weapon'), { lift: 0.3 });
  c.V.panel(o, U, W, MOON.map((q) => q.map((v) => v * k)), (a0, b0, n) => { const a = a0 / k - 1, b = b0 / k - 3.4, e = 1 - Math.hypot(a / 14.6, b / 11.8); if (e < 0.085) return BRIGHT[6]; if (e < 0.2) return BRIGHT[a > 1 ? 5 : 4]; if (e < 0.245) return BRIGHT[2]; return BRIGHT[a > 5 ? 4 : a > -4 ? 3 : 2]; }, c.G('weapon'), { lift: 0.4 });
  c.V.panel(o, U, W, [[2, 0], [3, -3], [1.8, -5], [-2, -7], [-0.6, -3.6], [-1.8, 0]].map((q) => q.map((v) => v * k)), (a) => BRIGHT[a > 0.6 * k ? 5 : 3], c.G('weapon'), { lift: 0.4 });
  c.tube([add(h, U, (AT - 4) * k), add(h, U, (AT + 4.4) * k)], [2, 1.9], (q) => tone(GD, lum(nq(q)), [0.05, 0.5, 0.86], 1), 'weapon', { flat0: true, flat1: true }); c.tube([add(h, U, (AT + 4.4) * k), add(h, U, (AT + 9) * k)], [1.7, 0.4], (q) => tone(GD, lum(nq(q)), [0.05, 0.5, 0.86], 1), 'weapon');
  const s = STONE; for (const v of [...JADE, PAL.HERO.verdigris[2]]) c.keep.add(v); c.V.sprite(s, Math.round(o[0]) - 2, Math.round(o[1]) - 2, o[2] + 6 * k, c.G('weapon')); };
const HOLY = [GD[2], GD[3], GD[4], PAL.ARMS.bone ? BN[5] : GD[5]];
const STONE = (() => { const im = new Img(5, 5), K = { g: GD[4], h: GD[2], a: PAL.HERO.verdigris[2], b: JADE[3], c: JADE[2], d: JADE[1] }; ['.ggg.', 'gabbh', 'gbbch', 'gbcdh', '.hhh.'].forEach((r, y) => [...r].forEach((e, x) => { if (K[e]) im.px(x, y, K[e]); })); return im; })();

// ---- the tally: notched sticks in a bundle, tied, through his belt behind the ledger
const TALLY = (() => { const im = new Img(11, 18), A = PAL.ARMS.ash, K = { a: A[4], b: A[3], c: A[2], d: A[0], r: R[4], q: R[2] }; ['aa......aa.', 'adb.....ab.', '.ab....ad..', '..aa...ab..', '..ab..ab...', '..adc.ab.aa', '..abc.dd.ab', '..adc.ab.db', '...bcabbab.', '...rrrrrrr.', '...qqqqqqq.', '...acadbabc', '...dcabbdbc', '...acadbab.', '...dcabbdb.', '...ac.dbab.', '...bc.bb.bc', '....c.b..c.'].forEach((r, y) => [...r].forEach((e, x) => { if (K[e]) im.px(x, y, K[e]); })); return im; })();
const tally = (c) => { const { g, k } = c, p = g.at(1.6, -6.2, 7.6, g.yawP); for (const v of PAL.ARMS.ash) c.keep.add(v); c.V.sprite(TALLY, Math.round(p[0]) - 6, Math.round(p[1]) - 9, p[2] + 7 * k, c.G('tally')); };
// ---- his coat below the belt: long, in heavy folds, open before; whole at the hem, and a thread of gold along it
const COAT = { zone: 'low', id: 'coat', kn: 7, flare: 1.1, g: 0.6, su: 3, sv: 3, len: 27, flip: true,
  pins: (g) => Array.from({ length: 17 }, (_, j) => { const a = lerp(26, 338, j / 16) * rad, ca = Math.cos(a), sa = Math.sin(a), bk = clamp(-ca); return { p: g.at(3, ca * 6.8 - bk * 0.8, sa * 8, g.yawP), out: g.way(3, ca * 2.2, sa * 1.6, g.yawP), len: (21.6 + 6 * bk) * g.k }; }),
  paint(c, q, m) { const t = q.i / (m.rows - 1), a = q.j / (m.cols - 1), end = (1 - t) * 25, v = lum(nq(q)); if (q.back) return end < 1.4 ? GD[1] : R[end < 3 ? 0 : 1]; if (end < 1.3) return GD[v > 0.4 ? 3 : 2]; if (end < 2.2) return R[1]; if (a < 0.022 || a > 0.978) return GD[v > 0.4 ? 3 : 2];
    const x = a * 13 + Math.sin(t * 2.2 + a * 9) * 0.16, e = x - Math.floor(x); let i = step(v, [0.02, 0.45, 0.86]) + 1; if (e < 0.16 + t * 0.12 && t > 0.1) i -= 1; else if (e > 0.44 && e < 0.68 && t > 0.16) i++; return pick(R, i); } };
// the short blue scarf, down his back from the nape
const SCARF = { zone: 'up', id: 'scarf', kn: 7, flare: 0.2, g: 0.7, su: 3, sv: 3, len: 19, behind: 8.6, flip: true,
  pins: (g) => Array.from({ length: 5 }, (_, j) => ({ p: g.at(16.6, -7 - Math.abs(j - 2) * 0.3, 2 + j * 1.35), out: g.way(15, -1.8, 0.2), len: 19 * g.k })),
  paint(c, q, m) { const t = q.i / (m.rows - 1), a = q.j / (m.cols - 1), nr = a > 0.5, end = (nr ? 1 : 0.7) - t, x = (a % 0.5) * 2; if (end < 0.02 + Math.abs(x - 0.3) * 0.16) return 0; if (Math.abs(a - 0.5) < 0.05 + t * 0.06) return t > 0.24 ? 0 : BLUE[1]; let i = step(lum(nq(q)), [0.1, 0.6]) + 2 + (nr ? 0 : -1); if (x > 0.55) i--; if (end < 0.2 && end > 0.12) return BLUE[5]; return pick(BLUE, i); } };
const throat = (c) => { const { g, k } = c, P = Array.from({ length: 19 }, (_, i) => { const th = (i / 18) * 2 * Math.PI; return g.at(19.6 - Math.cos(th) * 0.8, Math.cos(th) * 4.4, Math.sin(th) * 4.8); }); c.tube(P, P.map(() => 1.9), (q) => { const v = lum(nq(q)); return pick(BLUE, step(v, [0.05, 0.5, 0.9]) + 1 + ((q.u / k) % 4.6 < 0.8 ? -1 : 0)); }, 'throat'); };

// ---- the steel collar: three lames from the throat to the points of the shoulders, gilt at every lip
const COLLAR = [[19.4, 4.2, 4.4], [17.4, 6.4, 7.4], [15, 8, 10.6], [12.2, 8.6, 12.4]];
function collar(c) { const { g, k } = c, NC = 44, arms = [g.armN, g.armF].map((A) => [A.sh, mix(A.sh, A.el, 0.7)]), clear = (p) => { for (const [a, b] of arms) { const d = sub(b, a), t = clamp(d.reduce((s, v, i) => s + v * (p[i] - a[i]), 0) / (d.reduce((s, v) => s + v * v, 0) || 1)), q = add(a, d, t), e = sub(p, q), l = len(e), r = 4.9 * k; if (l < r && l > 1e-3) p = add(q, e, r / l); } return p; };
  c.rings(COLLAR.length, NC, (i, j) => { const th = (j / NC) * 2 * Math.PI - Math.PI, [u, a, b] = COLLAR[i], p = g.at(u - (i === 3 ? 1.6 * Math.max(0, Math.cos(th)) : 0), Math.cos(th) * a, Math.sin(th) * b); return i > 1 ? clear(p) : p; }, (q) => { if (q.back) return VOID; const v = lum(nq(q)), e = q.i % 1, i = Math.floor(q.i); if (e > 0.88) return VOID; if (i === 2 && e > 0.66) return pick(GD, step(v, [0.05, 0.4, 0.84]) + 1); return pick(BRIGHT, step(v, [0.02, 0.24, 0.46, 0.72, 0.9]) + (e > 0.72 ? 1 : 0)); }, 'collar', { flip: true }); }

// ---- the coat's sleeves, full, to a turned cuff above the elbow
const sleeve = (c, A, far) => { const k = c.k, d = unit(sub(A.el, A.sh)), at = (t) => add(A.sh, d, t * len(sub(A.el, A.sh))), dk = far ? 2 : 0; c.tube([at(0.42), at(0.66), at(0.98)], [4.7, 5, 5.3], (q) => { const v = lum(nq(q)); if (q.q > 0.97) return R[0]; if (q.q > 0.84) return pick(GD, step(v, [0.05, 0.5, 0.86]) + (far ? 0 : 1)); const x = q.s * 1.7 + q.q * 1.6 + 5, e = x - Math.floor(x); return pick(R, step(v, [0.02, 0.4, 0.84]) + 1 - dk + (dk && 1) - (e < 0.2 ? 1 : 0)); }, 'sleeve' + (far ? 'F' : 'N'), { flat1: true }); };
// ---- one line along the lip of the near pauldron, where the light finds it
export const lip = (c, T) => { const { g, k } = c, A = g.armN, ud = unit(sub(A.el, A.sh)), up = g.upAt(15), out = g.way(15, 0, 1), dr = unit(mix(unit(add(add([0, 0, 0], up, -0.8), out, 0.5)), ud, 0.7)), c0 = add(add(A.sh, up, 1.1 * k), out, 0.7 * k); c.tube([add(c0, dr, 6.5 * k), add(c0, dr, 7.6 * k)], [6.1, 6], (q) => pick(T, step(lum(nq(q)), [0.05, 0.45, 0.84]) + 1), 'capN', { flat0: true, flat1: true }); };
// ---- at his belt on the near side: the ledger on its chain
const LEDGER = (() => { const im = new Img(9, 11), K = { k: L.leather[0], d: PH.leather[2], m: PH.leather[3], l: PH.leather[5], p: BN[4], q: BN[3], g: GD[3], G: GD[4] }; ['ggddddgG.', 'gdmmmmmgp', 'dmlmmmmdq', 'dmmmmmmdp', 'dmmgGmmdq', 'dmmgGmGGp', 'dmmmmmmdq', 'dmmmmmmdp', 'dmmmmmmdq', 'gdmmmmmgp', 'ggddddgg.'].forEach((r, y) => [...r].forEach((e, x) => { if (K[e]) im.px(x, y, K[e]); })); return im; })();
const HANGS = { zone: 'low', id: 'ledger', kn: 5, free: true, body: false, g: 0.8, damp: 0.92, crease: 1.4, pins: (g) => [{ p: g.at(3.2, 0.4, 9.6, g.yawP), len: 7 * g.k }],
  draw(c, N) { const k = c.k, [A] = N; for (let i = 0; i + 1 < A.length; i++) c.V.tube([add(A[i], [0, 0, 2.4 * k]), add(A[i + 1], [0, 0, 2.4 * k])], [0.7, 0.7], () => (i % 2 ? GD[3] : GD[2]), c.G('ledger')); for (const e of [L.leather, PH.leather, BN, GD].flat()) c.keep.add(e); const e = A.at(-1); c.V.sprite(LEDGER, Math.round(e[0]) - 4, Math.round(e[1]), e[2] + 8 * k, c.G('ledger')); } };

// ---- the old man under it, down on the flags: grey, his cheek to the stone and his eyes shut
const OLD = (() => { const im = new Img(17, 11), K = { d: BEARD[0], h: BEARD[1], H: BEARD[2], g: BEARD[4], w: BEARD[5], s: SK[2], S: SK[1], l: SK[3], x: SK[0] }; ['......hHHHhh.....', '....hHHgHHHHhh...', '...hHHHHHHgHHHh..', '..xhHHHlshHHHHhd.', '..SshhHSxhHgHHHh.', '.SsssshSshHHHhhd.', 'dSSsssssshhhsssh.', 'hHgwHssssxxsssss.', '.hgwwgHsssssssls.', '..hHgwwgHHsSSsx..', '....hhHgggh......'].forEach((r, y) => [...r].forEach((e, x) => { if (K[e]) im.px(x, y, K[e]); })); return im; })();
const bare = (c) => { const { g } = c, p = g.at(20.6, 0.6, 0); for (const v of [...BEARD, ...SK]) c.keep.add(v); c.V.sprite(OLD, Math.round(p[0]) + 1, Math.min(-11, Math.round(p[1]) - 6), p[2] + 12, c.G('head')); };
// his coat over him where he lies on his face: a dome of it from the belt to the knee, in its folds, the hem out over the flags
const shroud = (hx, hh, k) => Array.from({ length: 17 }, (_, j) => { const a = lerp(26, 338, j / 16) * rad, up = (1 - Math.cos(a)) / 2; return Array.from({ length: 7 }, (_, n) => { const t = n / 6; return [(hx + 2 - t * 27 - Math.sin(j * 1.9) * 1.2 * t) * k, -Math.max(0.8, (lerp(hh + 4.4, 7.4, t ** 0.7) * up ** 0.8 + Math.sin(j * 2.1 + n * 0.5) * 0.7) * k), (Math.sin(a) * (8 + t * 5) + 1) * k]; }); });
export const RIG = soldier({ id: 'stagreeve', k: 1.16, helm: SKULL, weapon: axe, wlen: AT + 12, neck: 2.6, helmK: 1.12, body: { over: true, round: true, mantle: false, tails: false, cape: false }, B: { SHR: 9, SHU: 14.8, T: 17.4 }, frame: [340, 240, 160, 200], cloth: [COAT, SCARF, HANGS], after(c) { sleeve(c, c.g.armF, true); sleeve(c, c.g.armN, false); collar(c); throat(c); lip(c, GD); if (c.p.helmOff) bare(c); else tally(c); },
  stand: { hip: [0, 32.8], lean: -1, curl: -2, yaw: 40, hyaw: 46, pn: [-0.8, 0.1, 0.6], hn: [16, 30, 13], w: 158, both: 13, fn: [8, 0, 0], ff: [-7, 0, 0], ha: 1 } }, L);
export const P = RIG.P;
// ---- the ring of light. crown: what stands on the flags about the haft's foot at a knock, n of them one within the other
const crown = (x, n, big) => (F, c) => { for (const v of HOLY) c.keep.add(v); for (let i = 0; i < n; i++) { const rx = 13 + i * 9 + (big ? 2 : 0), ry = 3.4 + i * 1.8; for (let a = 0; a <= 180; a += 1) { const X = x + Math.cos(a * rad) * rx, Y = -2 - Math.sin(a * rad) * ry; lit(F, X, Y, HOLY[2]); } for (let q = -rx; q <= rx; q++) { const e = rx - Math.abs(q); lit(F, x + q, -1, HOLY[e < 2 ? 1 : 3], 1); if (e > (big ? 2 : 5)) lit(F, x + q, -2, HOLY[e < 5 ? 1 : big ? 3 : 2], 1); } }
  if (big) { const rx = 15 + (n - 1) * 9, ry = 3.4 + (n - 1) * 1.8; for (let q = -rx + 1; q <= rx - 1; q += 5) { const b = Math.sqrt(1 - (q / rx) ** 2) * ry, h = 4 + (Math.abs(Math.round(q / 5)) % 2) * 4; for (let y = 1; y <= h; y++) lit(F, x + q, -2 - b - y, HOLY[y < h - 1 ? 2 : 1]); } } };
// and what it throws on him: a px of gold along what faces the haft's foot, sabatons, the near greave and the hem; stronger at the third
const warm = (x, n) => (F, c) => { for (const v of GD) c.keep.add(v); const G = new Map(['footN', 'footF', 'shinN', 'kneeN', 'coat'].map((q) => [c.ids.get(q), q])), w = F.w, g = F.grp, D = F.img.d, S = Uint32Array.from(D), dim = n > 2 ? 0 : 1, top = n > 2 ? 20 : 12;
  for (let y = 1; y < F.h - 1; y++) for (let X = 1; X < w - 1; X++) { const i = y * w + X, q = G.get(g[i]); if (!q || !S[i]) continue; const h = F.oy - y, d = X - F.ox < x ? 1 : -1;
    if (q === 'coat') { if (h < 26 && X - F.ox > -14 && g[i + w] !== g[i] && S[i] !== 0) D[i] = GD[Math.max(1, 3 - dim)]; continue; } if (h > top) continue;
    if (g[i + d] !== g[i] || (q.startsWith('foot') && g[i - w] !== g[i])) D[i] = GD[Math.max(1, (h <= 6 ? 4 : h <= 14 ? 3 : 2) - dim)]; } };
// front: the piece of it that runs along the floor at a man, six pictures: up out of the flags, three as it runs, two as it goes. A thin
// standing bow of light, its line behind it along the flags, and rays that stand up out of the line and fall back
const FRONT = [[7, 8, [2, 0, 0]], [16, 17, [5, 3, 0]], [17, 17, [3, 6, 2]], [16, 17, [6, 2, 5]], [9, 17, [2, 3, 0]], [3, 14, [0, 0, 0]]];
const front = () => FRONT.map(([hi, tr, rays]) => { const im = new Img(40, 26), E = 27, B = 22, px = (x, y, v) => im.px(Math.round(x), Math.round(y), v);
  for (let y = 0; y < hi; y++) { const u = y / 16, x = E - 7 * u * u, w = Math.max(1, Math.round(4 * (1 - y / hi) + 0.6)); for (let q = 0; q < w; q++) px(x - q, B - y, HOLY[q === 0 ? 3 : q === 1 ? 2 : 1]); if (y < hi * 0.6) px(x + 1, B - y, HOLY[2]); }
  for (let q = 0; q <= tr; q++) { px(E - q, B, HOLY[q < tr * 0.6 ? 3 : q < tr - 3 ? 2 : 1]); if (q < tr * 0.55) px(E - q, B - 1, HOLY[2]); }
  rays.forEach((h, n) => { for (let y = 0; y < h; y++) px(E - 7 - n * 4, B - 1 - y, HOLY[y < h - 1 ? 2 : 1]); }); return { img: im, ox: 25, oy: 23 }; });

// ---- his clips. He is the one who counts: everything he does is slow, and squared
const T = P({ hip: [-4, 31], lean: -5, curl: -4, yaw: 78, hyaw: 42, pn: [-0.9, 0.2, 0.7], hn: [-13, 41, 13], w: 238, both: -13, fn: [12, 2, -12], ff: [-11, 0, 0], ha: -2 });
const W8 = march(P, { adv: 3, dur: 5, h: 32.2, x0: 9, turn: 4, hipTurn: 5, lift: [4.6, 5.8, 2.6], each: (i, { b, late, s }) => ({ lean: 1, curl: -2, hn: [16 - s * 0.8, 30.4 + late * 0.9, 13], w: 158 + s * 2, both: 13, ha: 1 - b * 0.8 }) }).frames.map((q) => [5, q.p, { go: 3 }]);
// the haft before him in both fists: up, and down on the flags (c: how many notches are lit)
const FOOT = 25, up = (c, h = 38, o = {}) => P({ slide: 6, hip: [-1.6, 33], lean: -4, curl: -3, yaw: 40, hyaw: 46, hn: [19, h + 5, 13], w: 178, both: -9, fn: [8, 0, 0], ff: [-8, 0, 0], ha: -4, count: c, ...o }), dn = (c, big, o = {}) => P({ slide: 6, hip: [-5.4, 31], lean: 3, curl: 1, yaw: 38, hyaw: 52, hn: [22.6, 33, 13], w: 179, both: 10, fn: [8, 0, 0], ff: [-10, 0, 0], ha: 2, count: c, fx: big ? [warm(FOOT, c), crown(FOOT, c, 1)] : [crown(FOOT, c, 0)], ...o });
// his brow down and the antlers before him, the axe drawn back out of the way in the near hand
export const BOW = P({ hip: [-4, 27.4], lean: 34, curl: 16, yaw: 58, hyaw: 40, pn: [-0.8, 0.5, 0.5], hn: [-13, 27, 14], w: 252, hf: [12, 26, -9], fd: 0, both: undefined, fn: [12, 0, 0], ff: [-15, 0, 0], ha: 34 });
const fl = (o) => P({ wn: null, handN: 'open', handF: 'open', both: undefined, ...o });
export const CLIPS = {
  idle: { loop: 1, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * 2 * Math.PI, d = (1 - Math.cos(a)) / 2, l = (1 - Math.cos(a - 0.9)) / 2; return [8, P({ hip: [-d * 0.2, 32.8 - d * 0.6], curl: -2 - l * 1.4, hn: [16 - l * 0.3, 30 + l * 0.7, 13], w: 158 - l, ha: 1 - l * 2 + (i === 4 || i === 5 ? 3 : 0), hyaw: 46 + (i === 4 || i === 5 ? -8 : 0) }), {}]; }) },
  walk: { loop: 1, raw: W8 }, back: backOf(W8),
  // off his shoulder and round, level with your collar: the moon of it leads
  reap: { keys: blow(P, { tell: T, dur: { in: 6, coil: 8, held: 19, pre: 3, over: 8, found: 8, home: 7 }, pre: P({ hip: [0, 31], lean: 2, yaw: 50, hyaw: 44, hn: [-6, 44, 15], w: 216, wz: 34, both: -11, fn: [14, 3, -12], ff: [-11, 0, 0] }), live: [[P({ hip: [5.4, 29.6], lean: 13, curl: 3, yaw: -2, hyaw: 42, hn: [22, 50.4, 13], w: 99, wz: 14, both: -11, fn: [16, 0, 0], ff: [-13, 1, 18], ha: -2 }), { hit: [15, -68, 69, 23], sm: arc({ from: 0.62, th: 3 }) }, 4], [P({ hip: [6, 29.8], lean: 12, curl: 2, yaw: -24, hyaw: 42, hn: [23, 51, 6], w: 101, wz: -8, both: -11, fn: [16, 0, 0], ff: [-13, 1.2, 20], ha: -2 }), { hit: [15, -67, 70, 21] }, 4]],
    over: P({ hip: [4.6, 30.4], lean: 7, curl: 1, yaw: -34, hyaw: 40, hn: [15, 46, 0], w: 118, wz: -40, both: -11, fn: [16, 0, 0], ff: [-13, 0.6, 14], ha: 3 }), home: [P({ hip: [2, 31.6], lean: 4, yaw: 8, hn: [14, 36, 9], w: 146, wz: -20, both: -9, fn: [12, 1.6, -8], ff: [-10, 0, 0] }), P({ hip: [0.8, 32.4], lean: 0, yaw: 32, hn: [15.6, 31, 12.6], w: 156, both: 12 })] }) },
  // new, the count: three times the haft on the flags, a notch of it alight for each; and on the third the ring runs out along the floor
  count: { keys: [[7, up(0), {}], [4, dn(1, 1), { ev: 'one', pt: [25, 0] }], [9, dn(1, 0, { hip: [-5.2, 31.4], ha: 1 }), {}], [6, up(1), {}], [4, dn(2, 1), { ev: 'two', pt: [25, 0] }], [9, dn(2, 0, { hip: [-5.2, 31.4], ha: 1 }), {}],
    [7, up(2, 45, { hip: [-2.6, 33.4], lean: -9, ha: -9 }), {}], [16, up(2, 47, { hip: [-3, 33.6], lean: -11, ha: -11 }), { tell: ['heavy', 16], ev: 'lane' }], [5, dn(3, 1, { hip: [-7, 26], lean: 4, curl: 2, ha: -3, fn: [10, 0, 0], ff: [-14, 1, 24] }), { ev: 'ring', pt: [25, 0] }], [20, dn(3, 0, { hip: [-7.2, 25.4], lean: 4, curl: 3, ha: -2, fn: [10, 0, 0], ff: [-14, 1, 24], fx: [] }), {}], [8, dn(0, 0, { hip: [-3.6, 29.4], lean: 4, curl: 3, hn: [21, 33, 13], ha: 3, fx: [] }), {}], [6, P({ hip: [0.2, 32], lean: 1, hn: [16, 29, 13], w: 164, ha: 3 }), {}]] },
  // the blow taken in the antlers, and thrown off them: his head goes up with all his back behind it, and there he stands, wide open
  guardin: { keys: [[4, P({ hip: [-2, 30.4], lean: 14, curl: 6, yaw: 50, hyaw: 42, hn: [2, 32, 14], w: 214, hf: [14, 31, -9], fd: 0, both: undefined, fn: [11, 1.6, -10], ff: [-12, 0, 0], ha: 16 }), {}], [4, { ...BOW, hip: [-4.6, 26.4], ha: 38 }, { ev: 'set', pt: [14, 0] }]] },
  guard: { loop: 1, keys: [0, 1, 2, 3].map((i) => [7, { ...BOW, hip: [-4 + [0, 0.4, 0.8, 0.4][i], 27.4 - [0, 0.4, 0.7, 0.4][i]], ha: 34 + [0, 1, 3, 1][i], hf: [12 + [0, 0.6, 1, 0.6][i], 26, -9] }, {}]) },
  guardhit: { keys: [[3, { ...BOW, hip: [-6.4, 25.4], lean: 40, ha: 42, hf: [9, 24, -9] }, {}], [3, { ...BOW, hip: [-1, 31], lean: 10, curl: 0, ha: 0, hn: [-11, 30, 14], w: 262, hf: [15, 36, -9] }, { ev: 'toss', pt: [26, 60] }], [6, { ...BOW, hip: [0, 33.4], lean: -12, curl: -9, ha: -30, hn: [-10, 32, 14], w: 270, hf: [17, 45, -8], fn: [12, 0, 0], ff: [-13, 1, 16] }, {}]] },
  guardout: { keys: [[13, { ...BOW, hip: [-1.4, 33], lean: -13, curl: -7, ha: -24, hn: [-10, 29, 14], w: 278, hf: [15, 38, -9] }, {}], [8, P({ hip: [-1, 32], lean: -3, curl: 0, yaw: 48, hn: [2, 28, 14], w: 236, hf: [15, 32, -8], fd: 0, both: undefined, fn: [9, 0, 0], ff: [-9, 0, 0], ha: 4 }), {}], [5, P({ hip: [-0.4, 32.4], hn: [13, 30, 13], w: 176, both: 12 }), {}]] },
  // struck: the axe comes up before him in both fists and his chin goes down
  hurt: { keys: [[4, P({ hip: [-4.4, 31], lean: -13, curl: -5, yaw: 60, hyaw: 36, hn: [15, 38, 14], w: 183, both: undefined, hf: [15, 43, -8], fd: 0, ha: -8, eye: 1, fn: [9, 3, -18], ff: [-10, 0, 0] }), {}], [5, P({ hip: [-4.4, 29], lean: 12, curl: 11, yaw: 52, hyaw: 34, hn: [13, 27, 14], w: 172, both: 11, ha: 20, fn: [8, 0, 0], ff: [-12, 0, 0] }), {}], [4, P({ hip: [-1.6, 31.6], lean: 4, curl: 2, yaw: 44, hn: [15, 28, 13], w: 164, both: 12, ha: 7 }), {}]] },
  // killed: the haft grounded a last time, and he goes down it hand under hand; then over on his face, and the helm rolls clear of him, tips on one antler and lies there
  death: { keys: [[5, P({ hip: [-3, 31.4], lean: -6, curl: 6, yaw: 50, hyaw: 38, hn: [15, 32, 13], w: 176, both: 10, ha: 16, eye: 1, fn: [8, 0, 0], ff: [-9, 0, 0] }), {}], [9, P({ hip: [-4, 22], lean: 6, curl: 12, yaw: 46, hyaw: 40, hn: [15, 27, 13], w: 175, both: 12, ha: 20, eye: 2, fn: [10, 0, 0], ff: [-14, 1, 44] }), { ev: 'knee', pt: [-10, 0] }], [12, P({ hip: [-6, 15.4], lean: 12, curl: 18, yaw: 44, hyaw: 40, hn: [14, 27, 13], w: 172, both: -8, legs: KNEEL, fn: [-18, 1, 70], ff: [-20, 1, 70], ha: 30, eye: 3 }), { ev: 'sit', pt: [-2, 0] }],
    [5, fl({ hip: [-8, 13], lean: 48, curl: 24, yaw: 56, hyaw: 40, hn: [14, 8, 15], hf: [26, 9, 5], legs: KNEEL, fn: [-18, 1, 70], ff: [-20, 1, 70], ha: 24, eye: 4, floorW: [12, 16, 128, -8] }), { ev: 'set', pt: [30, 0] }], [4, fl({ ...PRONE, hip: [-13, 9], lean: 76, curl: 12, floorW: [4, 5, 100, -14], helmOff: { x: 34, h: 6, r: 70 } }), { ev: 'fall', pt: [24, 0] }],
    ...[[5, 97, 6, 46, 1, 44], [6, 94, 7, 58, 5, 100], [7, 97, 6.2, 64, 3, 68], [30, 97, 6.2, 66, 1, 62]].map(([d, l, y, x, h, r], i) => [d, fl({ ...PRONE, hip: [-15, y], lean: l, floorW: [-2, 3.4, 92, -16], helmOff: { x, h, r } }), i ? {} : { ev: 'roll', pt: [50, 0] }])],
    after: (a) => { for (let i = 4; i < 9; i++) { const p = a.frames[i].p; a.frames[i].p = { ...p, noHollow: true, cloth: { ...p.cloth, coat: shroud(p.hip[0], p.hip[1], 1.16), ledger: undefined } }; } } },
  jump: { keys: [[6, P({ hip: [-1, 24], lean: 14, curl: 8, hn: [15, 27, 13], w: 150, fn: [9, 0, 0], ff: [-10, 0, 14], ha: 4 }), {}], [8, P({ air: true, hip: [0, 34], lean: 3, curl: 0, hn: [14, 38, 13], w: 164, fn: [10, 9, 8], ff: [-8, 4, 46], ha: -4 }), {}], [8, P({ air: true, hip: [0, 34], lean: -3, curl: 3, hn: [14, 42, 13], w: 170, fn: [10, 4, -10], ff: [-7, 7, 20], ha: 6 }), {}]] },
  land: { keys: [[5, P({ hip: [-1, 22.6], lean: 17, curl: 12, hn: [16, 27, 13], w: 168, fn: [11, 0, 0], ff: [-11, 0, 18], ha: 8 }), { ev: 'land', pt: [2, 0] }], [6, P({ hip: [-0.6, 29], lean: 6, curl: 5, hn: [16, 28, 13], w: 162, fn: [9, 0, 0], ff: [-9, 0, 4], ha: 4 }), {}]] },
};
export const POSES = { IDLE: P(), TELL: T, BOW };
export const { cooked, ALL, clipOf, bakeKind } = grown(maker(RIG, CLIPS, () => ({ ring: front() })), 1.16, RIG, 64);
