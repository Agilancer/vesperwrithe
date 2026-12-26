// The Rosary Finch, remade: a plump finch the green of old copper, a rose cap and rose in the long feathers of its wings, gold at every feather's end; a bill made for cracking
// stones, and between its feet a rosary of gold beads with one pink stone, which it has been round so often that it no longer listens.
import { ball, egg, bar, join, slab, clay, STUFF, PAL, INK, bakeTable, casts, stage, S, TAU, lerp, clamp, frame3, turn3, go, limb } from '../small/_dead.mjs';
import { hinge, sheet, feathers, edge, quill, learn, swag, stepped } from './_sails.mjs';
const { FOES_DEAD: FD, ENV: E, PHOBOS: P0, HERO } = PAL, TL = [...HERO.coat, FD.soul[4]], PK = FD.gown, GO = E.gold, RU = P0.rune, K0 = INK, RM = [TL, PK, GO, RU];
learn(TL, PK, GO, RU);
export const K = { w: 10, h: 19, back: -90, low: 60 };
const WING = { pri: 8, sec: 5, hand: [28.4, 30.6, 29.8, 27.4, 24.8, 22, 19.6, 17.4], arm: [16.6, 15.4], gc: 7, w: 2.35, w2: 2.6, lead: -6, trail: 74, curl: 2, ac: 4 };
const row = (kind, i, n, far) => { const d = far ? 1 : 0; if (kind === 'shade') return TL[far ? 0 : 1]; if (kind === 'gc') return (t, s) => (t > 0.74 ? (s < 0 ? GO[3 - d] : TL[3 - d]) : TL[(s < 0 ? 4 : 3) - d]); if (kind === 'lc') return (t, s) => TL[(t > 0.5 ? 5 : 4) - (s > 0 ? 1 : 0) - d]; const f = kind === 'pri' ? i : 9;
  return (t, s) => { if (t > 0.86) return s < 0 ? GO[4 - d] : GO[2 - d]; if (f < 4) { const u = t - [0.4, 0.46, 0.54, 0.66][f] - (s > 0 ? 0.08 : 0); if (u > 0) return PK[(s < 0 ? 4 : 3) - d]; if (u > -0.1) return TL[1]; } return TL[(s < 0 ? 3 : t > 0.5 ? 1 : 2) - d]; }; };
// a bead on the pixel grid, and the stone in its setting
const beads = (L, P) => { for (const [x, y] of P) for (const [a, b, c] of [[0, 0, GO[4]], [1, 0, GO[3]], [0, 1, GO[3]], [1, 1, GO[1]]]) L.dot([x - 1 + a, y - 1 + b], c); };
export const gem = (L, [x, y]) => { for (const [b, r] of ['..g..', '.gpg.', 'gpwPg', '.gPd.', '..d..'].entries()) for (const [a, ch] of [...r].entries()) if (ch !== '.') L.dot([x - 2 + a, y - 2 + b], { g: GO[4], d: GO[2], p: RU[3], P: RU[2], w: RU[4] }[ch]); };
// p: h its middle over the floor; x; yaw; pt lean (nose down over 0); wn, wf the wings [arm's lift, hand's lift, arm swept back, hand swept back, hang, hang of the hand]; op the hand spread; fx how the tips bow; fan, tt the tail; hd [turn, nod]; bk the bill open; fl how it is fluffed up 0..1;
//    fn, ff its feet from its body [x, y, toes]; gr grip; ey 0 shut 1 2; rs [sway, how far let down] the rosary; nr none; ball: a ball of feathers; lies
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? 40, T = frame3([p.x || 0, -(p.h ?? 13), 0], [yaw, p.pt ?? -22, p.roll || 0]), MY = turn3([yaw]), fl = p.fl || 0;
  const tail = () => { const L = sheet(st), t = T.on([0, p.tt || 0, 0], [-6.4, 0.8, 0]), k = p.fan ?? 0.35, W = { o: t.at, u: go(t.M, [-1, 0, 0]), v: go(t.M, [0, 0.5, 0.86]), n: go(t.M, [0, -1, 0]), len: 1 }; for (const i of [-2, 2, -1, 1, 0]) quill(L, W, { at: [-1, i * 0.8], a: i * 15 * k, len: 13.4 + Math.abs(i) * 1, w: 1.9, tip: 0.84, sq: 0.2 }, (t2, s) => (t2 > 0.86 ? GO[s < 0 ? 4 : 2] : t2 > 0.66 ? PK[s < 0 ? 4 : 3] : t2 > 0.56 ? TL[0] : TL[s < 0 ? 3 : 2])); L.under(); };
  const wing = (s, w) => { const W = hinge(T, [2, -2.6, s * 3.4], s, [{ len: 13.4, lift: w[0], sw: w[2] || 0, hang: w[4] ?? 58 }, { len: 15.4, lift: w[1], sw: w[3] ?? 10, hang: w[5] ?? w[4] ?? 58 }], turn3([p.wy ?? 70, p.wp || 0])), L = sheet(st); feathers(L, W, WING, { open: p.op ?? 1, flex: p.fx || 0, row }); edge(L, W, [2.4, 1.9, 1.3], s < 0 ? [TL[3], TL[2]] : [TL[6], TL[4]]); if (s < 0) L.under(); else L.over(); };
  const feet = [], leg = (s, v, id) => { const A = T.p([-0.6, 4, s * 2]), B = go(MY, [v[0], v[1], s * 2.2], T.at), q = p.gr ?? 0.9, tm = turn3([yaw * 0.6, v[2] ?? 14]), e = (b, r) => { const o = go(tm, r); return b.map((k, i) => k + o[i]); };
    const r = limb(c, A, B, [4, 4.4], go(MY, [-1, -0.2, 0]), [1, 0.8, 0.8], { R: GO, lo: 1, cap: 4, d: s < 0 ? -1 : 0, th: STUFF.wet, id, grow: 6, ramps: RM, more: ({ B: b }) => [...[-1, 0, 1].flatMap((z) => { const k = e(b, [2.2 - Math.abs(z) * 0.6 - q * 0.6, 0.3 - z * 0.7 * (1 - q), z * 1.6]), k2 = e(b, [3.2 - Math.abs(z) - q * 1.6, 1.9 + q * 0.5 - z * 0.6 * (1 - q), z * 2]); return [bar(b, k, 0.65, 0.6), bar(k, k2, 0.5, 0.2)]; }), bar(b, e(b, [-1.7, 0.8 + q * 0.5, 0]), 0.6, 0.2)] }); feet.push(r.B); };
  if (!p.nl) leg(-1, p.ff || [-1.6, 8.6, 20], 3);
  // a finch is all breast
  const by = 1 + fl * 0.5; c.body({ f: join(2, egg([0, 0, 0], [8 * (1 + fl * 0.2), 5.9 * by, 5.6 * by]), egg([3.6, 0.4, 0], [5.8 * (1 + fl * 0.24), 5.9 * by, 5.4 * by])), at: T.at, M: T.M, mid: [1, 0, 0], r: 12 + fl * 6, R: TL, d: 1, lo: 1, th: STUFF.matte, id: 5, ramps: RM, tone: ({ x, y, z }) => { const r = Math.floor((x + 40) / 3), e = Math.abs((((y * 1.1 + z * 0.5 + r * 1.7 + 60) % 3.4) / 1.7) - 1); return x > 0 && y > -2 ? ((((x + 40) % 3) - 1.9 + e) > 0.2 ? 0 : 1) : ((x * 0.7 + y * 1.3 + 40) % 3.2) < 0.8 ? -1 : 0; } });
  if (!p.nl) leg(1, p.fn || [1.8, 9.4, 20], 6);
  // the head: a rose cap, a gold cone of a bill
  const hd = p.hd || [0, 0], H = frame3(T.p([7.4 + (p.nk || 0), -5, 0]), [16 + hd[0], (p.pt ?? -22) + 22 + hd[1], p.roll || 0]), g = p.bk || 0;
  for (const [u, P] of [[0, [[2, 0.6], [5.4, 0.8], [7, 1.4], [4.6, 2.6], [2, 3]]], [1, [[1.6, -2.4], [4, -1.9], [6.2, -0.3], [7.8, 1.4], [5, 1.1], [1.6, 1]]]]) { const q = H.on([0, u ? -g * 12 : g * 22, 0]); c.body({ f: slab(P, 1.7, 0.8), at: q.at, M: q.M, mid: [4.4, 0.4, 0], r: 5, R: GO, lo: u ? 2 : 1, d: u ? 1 : -1, cap: 5, id: 10 + u, ramps: RM }); }
  if (g > 0.4) { const q = H.on([0, g * 8, 0]); c.body({ f: bar([2.4, 0.9, 0], [6, 1, 0], 1.1, 0.5), at: q.at, M: q.M, mid: [4, 1, 0], r: 4, R: PK, d: -1, lo: 1, cap: 3, id: 12, ramps: RM }); }
  const hb = c.body({ f: join(1, ball([0, -0.4, 0], 4.4), egg([-2.4, 2, 0], [3.6, 3.6, 3.6])), at: H.at, M: H.M, mid: [-0.6, 0.4, 0], r: 7, R: TL, d: 1, lo: 1, th: STUFF.matte, id: 8, ramps: RM, tone: ({ x, y }) => (y < -1.9 - x * 0.16 ? { R: PK, d: 1, lo: 2 } : Math.abs(y - 0.2 + x * 0.1) < 0.7 && x > 0.4 ? { c: TL[1] } : y > 0.8 && x > -1 ? 1 : 0) });
  c.dot(hb, [1.9, -0.8, 3.4], p.ey === 0 ? [[-1, 0, K0], [0, 0, TL[1]], [1, 0, K0]] : [[0, 0, K0], [1, 0, K0], [0, 1, K0], [1, 1, K0], [0, 0, GO[5]], ...(p.ey > 1 ? [[-1, -1, K0], [0, -1, K0], [1, -1, K0], [2, 0, K0]] : [[-1, 0, TL[1]], [2, 0, TL[1]]])], 6, [8]);
  const { box: b } = c.bake(); tail(); if (p.wf) wing(-1, p.wf); if (p.wn) wing(1, p.wn);
  if (!p.nr) { const L = sheet(st), [sw, dn] = p.rs || [0, 0], A = feet[1], B = [A[0] - 11 + sw * 0.4, A[1] - 3, 0], mid = [lerp(A[0], B[0], 0.55) + sw, A[1] + 7 + dn, 0], C = swag([A[0], A[1] + 1, 0], mid, Math.hypot(mid[0] - A[0], mid[1] - A[1]) * 1.12, 10, 0), D = swag(mid, B, Math.hypot(mid[0] - B[0], mid[1] - B[1]) * 1.12, 10, 0); beads(L, stepped(C, 2.7).slice(1)); beads(L, stepped(D, 2.7).slice(1)); gem(L, [mid[0], mid[1] + 2]); L.over(); }
  return { lies: p.lies, body: p.body || [(p.x || 0) - 10, Math.max(b[1], -(p.h ?? 13) - 9), 21, 19], keep: (k) => RU.includes(k) || k === GO[5] };
};
export const beat = (t, o = {}) => { const a = S(t * TAU), b = S((t - 0.13) * TAU), d = Math.cos(t * TAU); return { h: 13 - a * 1.6, wn: [24 + a * 36, 18 + b * 54, 4, d > 0 ? 14 : 2], wf: [28 + a * 34, 24 + b * 50, -4, d > 0 ? 8 : -4], op: d > 0.2 ? 0.8 : 1, fx: d < 0 ? -5 : 4, fan: 0.4 - a * 0.15, tt: a * 5, rs: [-S((t - 0.2) * TAU) * 1.6, -a * 0.8], ...o }; };
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [4, beat(0.1 + i / 8)]) },
  cast: { keys: [[5, beat(0.2)], [20, { h: 14, pt: -40, hd: [0, -26], wn: [58, 74, 8, 10], wf: [62, 78, -4, 0], op: 0.95, fx: 3, fan: 1, tt: 24, bk: 1, ey: 2, fl: 0.3 }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: {} });
void [lerp, stage, clamp];
