// The Pin Priest, remade: a fly in holy orders of its own making. A gold thimble for a mitre, with a pearl-headed pin stuck in the top; one round eye the green of old glass; a needle for a nose with the
// thread still in it; a violet cassock ringed like a wasp, a pale stole about its neck, and its two forelegs always folded. It has a parish of buttonholes.
import { ball, egg, bar, rope, join, slab, clay, STUFF, PAL, INK, bakeTable, casts, stage, S, TAU, lerp, clamp, frame3, turn3, go } from '../small/_dead.mjs';
import { hinge, sheet, pane, cord, swag, learn } from './_sails.mjs';
const { FOES_DEAD: FD, ENV: E, HERO } = PAL, VI = HERO.scarf, GO = E.gold, SL = FD.soul, BN = FD.bone, K0 = INK, RM = [VI, GO, SL, BN]; learn(VI, GO, SL, BN);
export const K = { w: 8, h: 20, back: -90, low: 60 };
// p: h the middle of its breast over the floor; x; yaw; pt lean (nose down over 0); be how its belly is bent under it (degrees); hd [turn, nod]; w four lifts [near fore, near hind, far fore, far hind]; hang; hs its hands [x, y] from the breast, op 0 folded 1 spread; nd the needle pushed out; th the thread [sway]; sg the stole's swing; ey 0 1 2; lies
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? 34, pt = p.pt ?? 8, T = frame3([p.x || 0, -(p.h ?? 14), 0], [yaw, pt, p.roll || 0]), W = p.w || [36, -8, 42, 0], be = p.be ?? 0;
  const glass = (s, root, len, w, lift, sw, o) => { const [A] = hinge(T, root, s, [{ len, lift, sw, hang: p.hang ?? 60 }], turn3([p.wy ?? 72, pt * 0.4])), L = sheet(st); pane(L, A, { len, w, far: s < 0, ...o }); return L; };
  const VW = { R: [VI[0], VI[0], VI[1], VI[2], VI[3], VI[4], VI[4]], vein: VI[0] }, GW = { R: [GO[0], GO[0], GO[1], GO[2], GO[3], GO[4], GO[5]], vein: GO[0] };
  const wings = () => { if (p.nw) return; glass(1, [-3, 0.4, 3], 17, 5.2, W[1], 14, { ...GW, front: VI[3], flex: 2 }).under(); glass(1, [-1.6, -2.4, 3], 27, 5.2, W[0], 2, { ...VW, front: GO[4], flex: 3 }).under(); glass(-1, [0, 0.4, -3], 17, 5.2, W[3], 14, { ...GW, front: VI[2], flex: 2 }).under(); glass(-1, [0, -2.4, -3], 27, 5.2, W[2], 2, { ...VW, front: GO[3], flex: 3 }).under(); };
  // the cassock: breast, and a belly ringed like a wasp's that tapers to a point
  const ba = (150 - be) / 57.3, bb = (128 - be * 1.6) / 57.3, B1 = [-1 + Math.cos(ba) * 6, 1.4 + S(ba) * 6, 0], B2 = [B1[0] + Math.cos(bb) * 7, B1[1] + S(bb) * 7, 0];
  c.body({ f: join(1, rope([[-0.6, 1, 0], B1, B2], [4.6, 4.1, 0.9]), egg([1, -0.6, 0], [4.8, 4.6, 4.6])), at: T.at, M: T.M, mid: [-3, 3, 0], r: 14, R: VI, d: 0, lo: 1, th: STUFF.cloth || STUFF.matte, id: 4, ramps: RM, tone: ({ x, y }) => { const u = -x * 0.62 + y * 0.8; if (u > 3.6) { const k = ((u - 3.6) % 3.1) / 3.1; return k < 0.24 ? { R: GO, d: -1, lo: 1, cap: 4 } : k > 0.8 ? -1 : 0; } return 0; } });
  // the hands: two forelegs, folded (or not)
  const hs = p.hs || [8.6, 3], op = p.op || 0; for (const s of [-1, 1]) { const A = T.p([1.6, 2.4, s * 2.6]), h = go(turn3([yaw]), [hs[0], hs[1], s * (0.7 + op * 4)], T.at), m = [(A[0] + h[0]) / 2 - 1.2 - s * 0.6, Math.max(A[1], h[1]) + 3.2, (A[2] + h[2]) / 2 + s * 1.6], q = go(turn3([yaw]), [3 + op, -4 + op * 2, 0], h); c.body({ f: rope([A, m, h, q], [1.1, 0.95, 0.85, 0.45]), at: [0, 0, 0], mid: m, r: 10, R: GO, d: s > 0 ? 0 : -1, lo: 1, cap: 4, th: STUFF.wet, id: s > 0 ? 9 : 3, grow: 9, ramps: RM }); }
  // the stole: a pale band round its neck and two ends that swing
  { const N = T.on([0, 0, 0], [3, -3.4, 0]); c.body({ f: join(0.3, egg([0, 0, 0], [3.7, 1.5, 4.3])), at: N.at, M: N.M, mid: [0, 0, 0], r: 6, R: BN, d: 0, lo: 2, id: 6, ramps: RM }); }
  // the head, its eye, its needle, its thimble
  const hd = p.hd || [0, 0], H = frame3(T.p([4.6, -6.6, 0]), [14 + hd[0], pt + hd[1], p.roll || 0]), nd = p.nd || 0;
  c.body({ f: bar([3, 1.4, 0], [19 + nd, 3.4, 0], 1.05, 0.32), at: H.at, M: H.M, mid: [11, 2.4, 0], r: 11, R: GO, d: 2, lo: 3, cap: 5, th: STUFF.wet, id: 11, ramps: RM });
  const hb = c.body({ f: egg([0, 0, 0], [4.2, 3.9, 4]), at: H.at, M: H.M, mid: [0, 0, 0], r: 5, R: VI, d: -1, lo: 0, th: STUFF.matte, id: 8, ramps: RM });
  const TH = { f: join(0.5, bar([-0.6, -4.4, 0], [-1.3, -9.6, 0], 4, 2.9), egg([-0.4, -3, 0], [5.6, 1.35, 5.6])), at: H.at, M: H.M, mid: [-0.8, -6, 0], r: 8.6, R: GO, d: -1, lo: 1, cap: 5, th: STUFF.wet, id: 10, ramps: RM, tone: ({ x, y, z }) => { if (y > -4) return 1; const r = Math.floor((y + 40) / 1.9), a = Math.atan2(z, x + 0.8) * 3 + r * 0.8; return Math.abs((((y + 40) % 1.9) / 1.9) - 0.5) < 0.3 && Math.abs(((a + 40) % 1.6) - 0.8) < 0.42 ? -2 : 0; } }; c.body(TH);
  c.body({ f: join(0.2, bar([-1.2, -11, 0], [-1.9, -16, 0], 0.5, 0.45), ball([-2, -16.6, 0], 1.5)), at: H.at, M: H.M, mid: [-1.6, -14, 0], r: 5, R: BN, d: 1, lo: 2, th: STUFF.wet, id: 12, ramps: RM });
  c.dot(hb, [2.6, -0.3, 3], p.ey === 0 ? [[-1, 0, GO[1]], [0, 0, K0], [1, 0, K0], [2, 0, GO[1]]] : [[-1, -1, GO[3]], [0, -2, GO[4]], [1, -2, GO[4]], [2, -1, GO[3]], [-1, 0, GO[2]], [2, 0, GO[2]], [0, 1, GO[1]], [1, 1, GO[1]], [0, -1, SL[p.ey > 1 ? 5 : 3]], [1, -1, SL[5]], [0, 0, SL[2]], [1, 0, SL[p.ey > 1 ? 5 : 3]]], 6, [8]);
  const { box: b } = c.bake(); wings();
  if (!p.nt) { const L = sheet(st), A = H.p([5, 1.6, 1]), h = go(turn3([yaw]), [hs[0] + 1, hs[1] - 2, 1], T.at); L.line(swag(A, h, (p.tn || 1.5) * Math.hypot(h[0] - A[0], h[1] - A[1]), 8, p.th || 0), VI[4]); L.over(0);
    // its stole's ends
    const M = sheet(st), sg = p.sg || 0; for (const [s, x] of [[-1, 3.6], [1, 0.6]]) { const Q = T.p([x, -2, 3.6]), P = cord(Q, 4, 2.4, (k) => 96 + sg * (0.5 + k * 0.7)); for (let i = 1; i < P.length; i++) { const e = i === P.length - 1; M.line([[P[i - 1][0], P[i - 1][1]], [P[i][0], P[i][1]]], e ? GO[4] : BN[s > 0 ? 5 : 4]); M.line([[P[i - 1][0] + 1, P[i - 1][1]], [P[i][0] + 1, P[i][1]]], e ? GO[2] : BN[s > 0 ? 3 : 2]); } } M.over(1); }
  return { lies: p.lies, body: p.body || [(p.x || 0) - 8, Math.max(b[1], -(p.h ?? 14) - 14), 17, 22], keep: (k) => SL.includes(k) };
};
export const hum = (i, o = {}) => { const u = [56, 20, -16, 20][i % 4], d = [0, 1, 0, -1][i % 4], t = (i / 8) * TAU; return { h: 14 + S(t) * 0.9, w: [u, u - 42 - d * 8, u + 4, u - 36 - d * 8], be: S(t + 1) * 5, sg: S(t) * 9 + 6, th: S(t + 0.7) * 1.6, ...o }; };
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [3, hum(i)]) },
  cast: { keys: [[5, hum(1)], [20, { h: 15, pt: -26, hd: [0, 14], be: 34, w: [76, 44, 82, 52], hs: [9, -1], op: 1, ey: 2, sg: 24, th: -1 }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: {} });
void [slab, stage, lerp, clamp];
