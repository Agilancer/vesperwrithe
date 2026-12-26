// The Pin Priest, remade: a fly in holy orders of its own making. A gold thimble for a mitre, with a pearl-headed pin stuck in the top; one round eye the green of old glass; a needle for a nose with the
// thread still in it; a violet cassock ringed like a wasp, a pale stole about its neck, and its two forelegs always folded. It has a parish of buttonholes.
import { ball, egg, bar, rope, join, slab, clay, STUFF, PAL, INK, bakeTable, casts, stage, S, TAU, lerp, clamp, frame3, turn3, go } from '../small/_dead.mjs';
import { hinge, sheet, pane, cord, swag, learn, aimed, round } from './_sails.mjs';
const { FOES_DEAD: FD, ENV: E, HERO } = PAL, VI = HERO.scarf, GO = E.gold, SV = PAL.FOES_GARRISON.steel, STN = E.stone, SL = FD.soul, BN = FD.bone, K0 = INK, RM = [SV, VI, GO, SL, BN]; learn(VI, GO, SL, BN); learn(STN, SV);
export const K = { w: 8, h: 20, back: -90, low: 60 };
// p: h the middle of its breast over the floor; x; yaw; pt lean (nose down over 0); be how its belly is bent under it (degrees); hd [turn, nod]; w four lifts [near fore, near hind, far fore, far hind]; hang; hs its hands [x, y] from the breast, op 0 folded 1 spread; nd the needle pushed out; th the thread [sway]; sg the stole's swing; ey 0 1 2; lies
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? 34, pt = p.pt ?? 8, T = frame3([p.x || 0, -(p.h ?? 14), 0], [yaw, pt, p.roll || 0]), W = p.w || [36, -8, 42, 0], be = p.be ?? 0;
  const glass = (s, root, len, w, lift, sw, o) => { const [A] = hinge(T, root, s, [{ len, lift, sw, hang: p.hang ?? 60 }], turn3([p.wy ?? 72, pt * 0.4])), L = sheet(st); pane(L, A, { len, w, far: s < 0, ...o }); return L; };
  const VW = { R: [VI[0], VI[0], VI[1], VI[2], VI[3], VI[4], VI[4]], vein: VI[0] }, GW = { R: [GO[0], GO[0], GO[1], GO[2], GO[3], GO[4], GO[5]], vein: GO[0] };
  const wings = () => { if (p.nw) return; glass(1, [-3, 0.4, 3], 17, 5.2, W[1], 14, { ...GW, front: VI[3], flex: 2 }).under(); glass(1, [-1.6, -2.4, 3], 27, 5.2, W[0], 2, { ...VW, front: GO[4], flex: 3 }).under(); glass(-1, [0, 0.4, -3], 17, 5.2, W[3], 14, { ...GW, front: VI[2], flex: 2 }).under(); glass(-1, [0, -2.4, -3], 27, 5.2, W[2], 2, { ...VW, front: GO[3], flex: 3 }).under(); };
  // the cassock: breast, and a belly ringed like a wasp's that tapers to a point
  const ba = (150 - be) / 57.3, bb = (124 - be * 1.6) / 57.3, cb = Math.cos(bb), sb = S(bb), B0 = [-1.4 + Math.cos(ba) * 4.4, 1.2 + S(ba) * 4.4, 0], B1 = [B0[0] + cb * 4.6, B0[1] + sb * 4.6, 0], B2 = [B0[0] + cb * 12, B0[1] + sb * 12, 0];
  c.body({ f: join(0.5, egg([0.8, -0.4, 0], [4.7, 4.5, 4.4]), rope([[-0.8, 1, 0], B0, B1, B2], [2.6, 1.3, 4.3, 0.8])), at: T.at, M: T.M, mid: [-3, 3, 0], r: 15.5, R: VI, d: 0, lo: 1, th: STUFF.cloth || STUFF.matte, id: 4, ramps: RM, tone: ({ x, y }) => { const u = (x - B0[0]) * cb + (y - B0[1]) * sb; return u > 1.6 && (u - 1.6) % 4 < 2 ? { R: GO, d: 0, lo: 1, cap: 4 } : 0; } });
  // the hands: two forelegs, folded (or not)
  const hs = p.hs || [8.6, 3], op = p.op || 0; for (const s of [-1, 1]) { const A = T.p([1.6, 2.4, s * 2.6]), h = go(turn3([yaw]), [hs[0], hs[1], s * (0.7 + op * 4)], T.at), m = [(A[0] + h[0]) / 2 - 1.2 - s * 0.6, Math.max(A[1], h[1]) + 3.2, (A[2] + h[2]) / 2 + s * 1.6], q = h.map((k, i) => k + (i === 2 ? -s * 1.2 : 0)); c.body({ f: rope([A, m, h, q], [1.1, 0.95, 0.85, 0.45]), at: [0, 0, 0], mid: m, r: 10, R: GO, d: s > 0 ? 0 : -1, lo: 1, cap: 4, th: STUFF.wet, id: s > 0 ? 9 : 3, grow: 9, ramps: RM }); }
  const an = (p.na ?? 12) / 57.3, dir = [Math.cos(an), S(an), 0], G = go(turn3([yaw]), [hs[0], hs[1], 0], T.at), nl = p.nl || 13, nb = p.nb || 0, at = (d, k = 0) => [G[0] + dir[0] * d - dir[1] * k, G[1] + dir[1] * d + dir[0] * k, G[2]];
  if (!p.nn) { c.body({ f: rope([at(-4), at(nl * 0.45, nb), at(nl)], [1.15, 0.95, 0.4]), at: [0, 0, 0], mid: at(nl / 2 - 2), r: nl / 2 + 4, R: SV, d: 1, lo: 3, cap: 6, th: STUFF.wet, id: 11, ramps: RM }); for (const d of [-1.8, 1.4]) c.body({ f: ball(at(d, -0.2).map((v, i) => v + (i === 2 ? 1.6 : 0)), 1.25), at: [0, 0, 0], mid: at(d), r: 3, R: GO, d: 1, lo: 3, cap: 5, th: STUFF.wet, id: 14 + (d > 0), ramps: RM }); c.body({ f: ball(at(-4.6), 1.6), at: [0, 0, 0], mid: at(-4.6), r: 3, R: GO, d: 1, lo: 2, cap: 5, th: STUFF.wet, id: 13, ramps: RM }); }
  // the stole: a pale band round its neck and two ends that swing
  { const N = T.on([0, 0, 0], [3, -3.4, 0]); c.body({ f: join(0.3, egg([0, 0, 0], [3.7, 1.5, 4.3])), at: N.at, M: N.M, mid: [0, 0, 0], r: 6, R: BN, d: 0, lo: 2, id: 6, ramps: RM }); }
  // the head, its eye, its needle, its thimble
  const hd = p.hd || [0, 0], H = frame3(T.p([4.6, -6.6, 0]), [14 + hd[0], pt + hd[1], p.roll || 0]);
  const hb = c.body({ f: egg([0, 0, 0], p.hg ? [3, 2.6, 3] : [4.2, 3.9, 4]), at: H.at, M: H.M, mid: [0, 0, 0], r: 5, R: VI, d: -1, lo: 0, th: STUFF.matte, id: 8, ramps: RM });
  const ho = p.ht ? H.on([0, p.ht[2] || 0, 0], [p.ht[0], p.ht[1], 0]) : H, hg = p.hg || 0, HQ = p.stood ? { at: [p.stood, 0, 0], M: turn3([20, 0]) } : ho;
  const TH = { f: join(0.5, bar([-0.6, -4.4 + hg, 0], [-1.3, -9.6, 0], 4 + hg * 0.45, 2.9), egg([-0.4, -3 + hg, 0], [5.6 + hg * 0.5, 1.35, 5.6 + hg * 0.5])), at: p.stood ? [p.stood, 1.6, 0] : HQ.at, M: HQ.M, mid: [-0.8, -6 + hg / 2, 0], r: 8.6 + hg, R: GO, d: -1, lo: 1, cap: 5, th: STUFF.wet, id: 10, ramps: RM, tone: ({ x, y, z }) => { if (y > -4 + hg) return 1; const r = Math.floor((y + 40) / 1.9), a = Math.atan2(z, x + 0.8) * 3 + r * 0.8; return Math.abs((((y + 40) % 1.9) / 1.9) - 0.5) < 0.3 && Math.abs(((a + 40) % 1.6) - 0.8) < 0.42 ? -2 : 0; } }; c.body(TH);
  c.body({ f: join(0.2, bar([-1.2, -11, 0], [-1.9, -16, 0], 0.5, 0.45), ball([-2, -16.6, 0], 1.5)), at: p.stood ? [p.stood, 1.6, 0] : HQ.at, M: HQ.M, mid: [-1.6, -14, 0], r: 5, R: BN, d: 1, lo: 2, th: STUFF.wet, id: 12, ramps: RM });
  c.dot(hb, [2.6, -0.3, 3], p.ey === 0 ? [[-1, 0, GO[1]], [0, 0, K0], [1, 0, K0], [2, 0, GO[1]]] : [[-1, -1, GO[3]], [0, -2, GO[4]], [1, -2, GO[4]], [2, -1, GO[3]], [-1, 0, GO[2]], [2, 0, GO[2]], [0, 1, GO[1]], [1, 1, GO[1]], [0, -1, SL[p.ey > 1 ? 5 : 3]], [1, -1, SL[5]], [0, 0, SL[2]], [1, 0, SL[p.ey > 1 ? 5 : 3]]], 6, [8]);
  const { box: b } = c.bake(); wings();
  if (!p.nt) { const L = sheet(st), A = at(-3), h = T.p([-0.4, 3.6, 3]); L.line(swag(A, h, (p.tn || 1.5) * Math.hypot(h[0] - A[0], h[1] - A[1]), 8, p.th || 0), VI[4]); L.over(0); }
  if (p.streak) { const L = sheet(st), A = H.on([0, 0, 0], [-1.6, -17, 0]).at; L.line([A, [A[0], A[1] - 6]], BN[4], 1); L.line([[A[0], A[1] - 6], [A[0], A[1] - 12]], VI[4], 1); L.under(); }
  if (p.chip) { const L = sheet(st), x = at(nl)[0]; for (const [P, a] of [[[[-7, 0], [-6, -3], [-2, -2], [-1, 0]], 0], [[[1, 0], [3, -3 - (p.chip & 1)], [6, -2], [7, 0]], 1]]) { L.poly(P.map(([a1, b1]) => [a1 + x, b1]), STN[3 + a]); L.line([[P[1][0] + x, P[1][1]], [P[2][0] + x, P[2][1]]], STN[6]); } L.over(2); }
  if (!p.ns) {
    // its stole's ends
    const M = sheet(st), sg = p.sg || 0; for (const [s, x] of [[1, 1.8]]) { const Q = T.p([x, -2, 3.6]), P = cord(Q, 4, 2.4, (k) => 96 + sg * (0.5 + k * 0.7)); for (let i = 1; i < P.length; i++) { const e = i === P.length - 1; M.line([[P[i - 1][0], P[i - 1][1]], [P[i][0], P[i][1]]], e ? GO[4] : BN[s > 0 ? 5 : 4]); M.line([[P[i - 1][0] + 1, P[i - 1][1]], [P[i][0] + 1, P[i][1]]], e ? GO[3] : BN[4]); M.line([[P[i - 1][0] + 2, P[i - 1][1]], [P[i][0] + 2, P[i][1]]], e ? GO[2] : BN[2]); } } M.over(1); }
  return { lies: p.lies, body: p.body || [(p.x || 0) - 8, Math.max(b[1], -(p.h ?? 14) - 14), 17, 22], keep: (k) => SL.includes(k) };
};
export const hum = (i, o = {}) => { const u = [56, 20, -16, 20][i % 4], d = [0, 1, 0, -1][i % 4], t = (i / 8) * TAU; return { h: 14 + S(t) * 0.9, w: [u, u - 42 - d * 8, u + 4, u - 36 - d * 8], be: S(t + 1) * 5, sg: S(t) * 9 + 6, th: S(t + 0.7) * 1.6, ...o }; };
// its needle straight down under it, both hands on it
const DOWN = (o = {}) => ({ h: 22, pt: 4, hd: [0, 12], be: -6, w: [66, 30, 72, 36], hs: [6.4, 5], na: 90, nl: 17, op: 0, ey: 2, sg: -10, th: 1, ...o });
const tug = (i) => { const a = S((i / 4) * TAU); return DOWN({ h: 17.6 + (i & 1) * 0.6, x: a * 0.6, pt: -6 + a * 5, hd: [0, 20 - a * 5], be: -10 + a * 14, w: i & 1 ? [-6, -40, 0, -34] : [50, 10, 56, 16], hs: [6.4, 4.2 + (i & 1) * 0.6], nb: a * 2, na: 90 + a * 4, op: 0.6, ey: i & 1, sg: -10 + a * 10, lies: 1, chip: 1 + (i & 1), body: [-10, -36, 26, 36] }); };
// bowed, till there is only thimble to be seen: down over its head and its shoulders, mouth to the floor, and its wings flat along its back
const BOW = (o = {}) => ({ h: 11, pt: 14, hd: [0, 2], be: 96, w: [-62, -78, -56, -74], hang: 34, hs: [2, 4], ey: 0, nt: 1, nn: 1, ns: 1, ht: [-0.6, 3.4, -4], hg: 4, body: [-13, -28, 27, 28], ...o });
const LAID = (o = {}) => ({ lies: 1, h: 5.4, pt: 6, hd: [0, 6], nk: 1, be: -34, w: [2, -12, -30, -36], hang: 14, hs: [9, 2.6], na: 6, op: 0, ey: 0, nt: 1, stood: 33, ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [3, hum(i)]) },
  walk: { loop: true, speed: 0, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [2, hum(i, { pt: 24, hd: [0, -8], be: -18 + S((i / 8) * TAU) * 4, sg: 26 + S((i / 8) * TAU) * 8 })]) },
  // the needle lifted, both arms wide: it gives a blessing, and it is a pin
  cast: { tell: [1, 'glint', 29, [15, -30]], sfx: { 0: 'tick', 2: 'ting' }, keys: [[5, hum(1)], [29, { h: 15, pt: -20, hd: [0, -34], be: 34, w: [-14, -44, -8, -38], hs: [9, -1], na: -58, op: 0.6, ey: 2, sg: 24, th: -1 }], [5, { h: 14, pt: 20, hd: [0, -4], na: 2, be: -20, w: [40, 0, 46, 6], hs: [11, 2], op: 0.4, ey: 2, sg: -24, th: 2, cast: ['spit', 26, 17] }], [9, { h: 13.4, pt: 14, be: -8, w: [-10, -44, -4, -38], sg: -10, th: 1 }], [16, hum(3)]] },
  // new: the needle turned to the floor; it holds it there while three chalk marks come up, and sews them
  point: { tell: [1, 'heavy', 36, [6, -4]], sfx: { 0: 'tick' }, keys: [[6, { h: 21, pt: 6, hd: [0, 8], be: 0, w: [60, 20, 66, 26], na: 50, ey: 2 }], ...[0, 1, 2, 3].map((i) => [9, DOWN({ h: 22 + (i & 1), hs: [6.4, 5 + (i & 1)], w: i & 1 ? [30, -6, 36, 0] : [72, 40, 78, 46] })])] },
  stab: { sfx: { 2: 'tick' }, hit: { 2: [-2, -26, 14, 27], 3: [-2, -26, 14, 27] }, keys: [[9, DOWN({ h: 30, hs: [6.4, 3], w: [70, 40, 76, 46] })], [4, DOWN({ h: 34, hs: [6.4, 1], pt: -4, w: [84, 60, 90, 66] })], [2, DOWN({ h: 20, pt: 12, w: [30, -10, 36, -4], streak: 1, lies: 1 })], [5, DOWN({ h: 18.4, pt: 10, w: [-10, -44, -4, -38], lies: 1, chip: 2 })], [4, DOWN({ h: 25, w: [-30, -60, -24, -54] })]] },
  // the last of them will not come out
  stuck: { loop: true, sfx: { 0: 'creak' }, keys: [0, 1, 2, 3].map((i) => [6, tug(i)]) },
  wrest: { sfx: { 0: 'ting' }, keys: [[5, { h: 26, pt: -30, hd: [0, 10], be: 40, w: [70, 30, 76, 36], op: 1, hs: [9, 0], na: 30, ey: 2, sg: 30 }], [6, hum(1, { h: 18 })]] },
  guard: { sfx: { 0: 'tick' }, keys: [[4, { h: 14, pt: 30, hd: [0, 10], be: 30, w: [0, -40, 6, -34], ey: 1 }], [14, BOW()], [14, BOW({ h: 10.6 })], [5, hum(3)]] },
  jolt: { sfx: { 0: 'ting' }, keys: [[4, BOW({ x: -4, h: 12, pt: -8, ht: [-1.4, 1.6, -14], body: [-17, -28, 27, 28] })], [5, BOW({ x: -2, pt: 6, body: [-15, -28, 27, 28] })], [4, hum(3)]] },
  hurt: { sfx: { 0: 'squeal' }, keys: [[4, { x: -4, h: 15, pt: -44, hd: [10, -10], be: -30, w: [80, -30, 20, 60], hs: [9, -4], na: -40, op: 1, ey: 0, sg: 50, th: 4, ht: [-1, -5, -20] }], [6, { x: -2, h: 14, pt: 20, hd: [0, 10], be: 30, w: [-10, -50, 40, 0], hs: [7, 5], na: 40, op: 0.4, ey: 0, sg: -20, th: -3, ht: [0, -1.4, 14] }]] },
  // on its back with its hands still folded; the thimble comes down after it, and stands
  death: { sfx: { 0: 'squeal', 4: 'ting' }, keys: [[5, { x: -2, h: 16, pt: -56, hd: [10, -14], be: -30, w: [84, -30, 30, 60], hs: [9, -5], na: -50, op: 1, ey: 0, sg: 60, th: 4, ht: [2, -8, -30] }], [6, { h: 15, pt: 34, hd: [0, 8], be: -10, w: [60, 80, 66, 86], hs: [8, 4], na: 30, op: 0.6, ey: 0, sg: -40, nt: 1, ht: [8, -12, 40] }], [4, { h: 11, pt: 24, hd: [0, 8], be: -26, w: [50, 70, 56, 76], hs: [9, 3], na: 16, op: 0.3, ey: 0, nt: 1, ht: [16, -8, 90] }], [5, LAID({ h: 6.4, w: [30, 16, 40, 24], stood: 0, ht: [22, 0, 160] })], [6, LAID({ w: [4, -10, -14, -30] })], [40, LAID()]] },
};
// a pin, at nine angles
const pin = aimed('pin', 1, (L, q) => { L.line([q(-5, 0), q(7, 0)], GO[4]); L.line([q(2, 0), q(8, 0)], GO[5]); round(L, q, -6, 0, 1.8, BN[3]); L.dot(q(-6, -1), BN[5]); L.dot(q(-5, -1), BN[5]); });
// a stitch: the thread, up out of one hole and down into the next
const stitch = (i) => { const s = stage({ w: 30, h: 16, n: 4 }, { name: 'stitch', j: i }), L = sheet(s), top = [9, 7, 5, 2][i]; for (let x = -22; x <= 22; x++) { const y = -top * (1 - (x / 22) ** 2) - 1; if (i === 3 && ((x + 40) % 6) < 2) continue; L.dot([x, y], VI[4]); L.dot([x, y + 1], VI[2]); } for (const x of [-22, 21]) L.line([[x - 2, -1], [x + 3, -1]], K0); const o = s.P([0, 0]).map(Math.round); return { img: L.img, ox: o[0], oy: o[1] }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { pin, stitch: [0, 1, 2, 3].map(stitch) } });
void [slab, lerp, clamp];
