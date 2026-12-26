// The Char Kestrel, remade: a hawk of the foundry's flues, red as a banked fire, its long feathers burnt black and still alight at the ends; an ash-white hood with the
// falcon's dark tear under a pale blue eye, a white bib, yellow feet. It hangs in the hot air over the furnaces as a kestrel hangs in the wind.
import { ball, egg, bar, join, slab, clay, STUFF, PAL, INK, bakeTable, casts, stage, fire, S, TAU, lerp, clamp, frame3, turn3, go, limb } from '../small/_dead.mjs';
import { hinge, sheet, feathers, edge, quill, learn } from './_sails.mjs';
const { FOES_BEASTS: FB, FOES_DEAD: FD, ENV: E, PHOBOS: P0 } = PAL, RD = P0.blood, EM = FB.ember, BN = FD.bone, GO = E.gold, CH = P0.char, IC = E.ice, K0 = INK, RM = [RD, EM, BN, GO, CH, IC];
learn(RD, EM, BN, GO, CH);
export const K = { w: 11, h: 24, back: -90, low: 60 };
const WING = { pri: 8, sec: 5, hand: [30.6, 32.4, 30.8, 28, 25.4, 23, 20.4, 18], arm: [17.4, 16.6], gc: 7.2, w: 2.35, w2: 2.6, lead: -9, trail: 72, curl: 2.4, ac: 4 };
// a long feather: red out of the wing; the four at the end of the hand burnt black and alight at the tip, the rest only scorched
const flight = (kind, i, n, far, lit) => (t, s) => { const d = far ? 1 : 0, f = kind === 'pri' ? i : 9; if (f < 4) { const u = t - [0.46, 0.52, 0.6, 0.7][f] - (s > 0 ? 0.08 : 0); if (u > 0) return EM[clamp((u > 0.26 ? 4 : 3) - (s > 0 ? 1 : 0) + (lit > 1 ? 1 : 0) - (lit ? 0 : 2) - d, 0, 5)]; if (u > -0.12) return RD[s < 0 ? 1 : 0]; } else if (t > 0.86) return RD[s < 0 ? 2 - d : 1]; return RD[(s < 0 ? 3 : t > 0.5 ? 1 : 2) - d]; };
const row = (lit) => (kind, i, n, far) => { if (kind === 'shade') return RD[far ? 0 : 1]; if (kind === 'gc') return (t, s) => RD[clamp((t > 0.72 ? (s < 0 ? 5 : 4) : s < 0 ? 4 : 3) - (far ? 1 : 0), 0, 5)]; if (kind === 'lc') return (t, s) => RD[clamp((t > 0.6 ? 5 : 4) - (s > 0 ? 1 : 0) - (far ? 1 : 0), 0, 5)]; return flight(kind, i, n, far, lit); };
// p: h its middle over the floor; x; yaw; pt how it leans (nose down is over 0); wn, wf each wing [arm's lift, hand's lift, arm swept back, hand swept back, hang of the arm, of the hand]; op the hand spread 0..1; fx how the tips bow; fan, tt the tail; hd [turn, nod]; bk the bill open;
//    fn, ff its feet from its body [x, y, toes]; gr grip; ey 0 shut 1 2; lit how its feathers' ends burn 0 1 2; glow fire in its bill; mantle; lies; cut
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? 44, T = frame3([p.x || 0, -(p.h ?? 13), 0], [yaw, p.pt ?? -34, p.roll || 0]), MY = turn3([yaw]), lit = p.lit ?? 1;
  // the tail: long, and barred with fire at the end
  const tail = () => { const L = sheet(st), t = T.on([0, p.tt || 0, 0], [-6.4, 0.6, 0]), k = p.fan ?? 0.4, W = { o: t.at, u: go(t.M, [-1, 0, 0]), v: go(t.M, [0, 0.5, 0.86]), n: go(t.M, [0, -1, 0]), len: 1 }; for (const i of [-3, 3, -2, 2, -1, 1, 0]) quill(L, W, { at: [-1, i * 0.7], a: i * 13 * k, len: 19 - Math.abs(i) * 0.8, w: 1.7, tip: 0.86, sq: 0.2 }, (t, s) => (t > 0.86 ? EM[(s < 0 ? 4 : 3) - (lit ? 0 : 2)] : t > 0.7 ? RD[0] : t > 0.52 ? RD[s < 0 ? 3 : 2] : t > 0.42 ? RD[1] : RD[s < 0 ? 4 : 3])); L.under(); };
  const wing = (s, w) => { const W = hinge(T, [2.4, -2.8, s * 3.2], s, [{ len: 14.6, lift: w[0], sw: w[2] || 0, hang: w[4] ?? 58 }, { len: 17, lift: w[1], sw: w[3] ?? 10, hang: w[5] ?? w[4] ?? 58 }], turn3([p.wy ?? 70, p.wp || 0])), L = sheet(st); feathers(L, W, WING, { open: p.op ?? 1, flex: p.fx || 0, row: row(lit) }); edge(L, W, [2.5, 2, 1.4], s < 0 ? [RD[2], RD[2]] : [RD[5], RD[3]]); if (s < 0) L.under(); else L.over(); };
  const leg = (s, v, id) => { const A = T.p([-0.6, 3.6, s * 2]), B = go(MY, [v[0], v[1], s * 2.4], T.at), q = p.gr ?? 0.3, tm = turn3([yaw * 0.6, v[2] ?? 14]), e = (b, r) => { const o = go(tm, r); return b.map((k, i) => k + o[i]); };
    { const d = B.map((k, i) => k - A[i]), l = Math.hypot(...d), m = A.map((k, i) => k + (d[i] / l) * 4); c.body({ f: join(0.4, bar(A, m, 2.9, 1.7)), at: [0, 0, 0], mid: A.map((k, i) => (k + m[i]) / 2), r: 6, R: RD, d: s < 0 ? -1 : 0, lo: 1, th: STUFF.matte, id: id + 40, ramps: RM }); }
    limb(c, A, B, [5, 5.6], go(MY, [-1, -0.2, 0]), [0.95, 0.95, 0.9], { R: GO, lo: 1, d: s < 0 ? -1 : 1, th: STUFF.wet, id, grow: 7, ramps: RM, more: ({ B: b }) => [...[-1, 0, 1].flatMap((z) => { const k = e(b, [2.9 - Math.abs(z) * 0.8 - q * 0.8, 0.3 - z * 0.9 * (1 - q), z * 2]), k2 = e(b, [4.2 - Math.abs(z) - q * 2, 2.3 + q * 0.6 - z * 0.7 * (1 - q), z * 2.6]); return [bar(b, k, 0.8, 0.7), bar(k, k2, 0.6, 0.25)]; }), bar(b, e(b, [-2.1, 0.9 + q * 0.6, 0]), 0.7, 0.25)] }); };
  leg(-1, p.ff || [-1.4, 10.4, 14], 3);
  // the body: red on the back, a white bib before
  c.body({ f: join(1.8, egg([0, 0, 0], [8.4, 5.2, 5]), egg([4, -0.4, 0], [5, 4.9, 4.8])), at: T.at, M: T.M, mid: [1, 0, 0], r: 11, R: RD, d: 1, lo: 1, th: STUFF.matte, id: 5, ramps: RM, tone: ({ x, y, z }) => (x > 1.6 - y * 0.4 + S(z * 2.2) * 0.7 && y > -0.9 - (5 - x) * 0.1 ? { R: BN, d: x < 3.6 - y * 0.4 || y < 0.2 ? -1 : 0 } : ((x * 0.7 + y * 1.3 + S(x * 1.1) * 0.8 + 40) % 3.4) < 0.9 ? -1 : 0) });
  leg(1, p.fn || [2.6, 11.2, 10], 6);
  // the head: an ash hood, the dark tear, a hooked bill
  const hd = p.hd || [0, 0], H = frame3(T.p([8.4 + (p.nk || 0), -4.4, 0]), [14 + hd[0], (p.pt ?? -34) + 34 + hd[1], p.roll || 0]), g = p.bk || 0;
  c.body({ f: bar(T.p([4.6, -2.4, 0]), H.p([-1.4, 2, 0]), 4, 3), at: [0, 0, 0], mid: H.at, r: 11, R: RD, d: 1, lo: 1, id: 7, gap: 9, ramps: RM });
  for (const [u, P] of [[0, [[2, 0.8], [5, 1], [6, 1.9], [2.4, 2.2]]], [1, [[1.6, -1.9], [5, -1.9], [7.6, -0.4], [8.2, 3.4], [6.4, 1.9], [4, 1.1], [1.6, 1.1]]]]) { const q = H.on([0, u ? -g * 9 : g * 20, 0]); c.body({ f: slab(P, 1.3, 0.6), at: q.at, M: q.M, mid: [4.4, 0.6, 0], r: 4.6, R: GO, lo: 1, d: u ? 0 : -1, cap: 5, id: 10 + u, ramps: RM, tone: ({ x, y }) => (u && x > 6.4 && y > 0.4 ? { R: CH, d: 0 } : 0) }); }
  if (g > 0.4) { const q = H.on([0, g * 8, 0]); c.body({ f: bar([2.4, 0.9, 0], [6, 1, 0], 1, 0.5), at: q.at, M: q.M, mid: [4, 1, 0], r: 4, R: EM, d: 2, lo: 3, id: 12, ramps: RM }); }
  const hb = c.body({ f: join(0.9, ball([-0.2, -0.4, 0], 4), egg([-2.2, 1.4, 0], [3, 3, 3.1]), egg([1.6, 0.4, 0], [2.8, 2.3, 2.7])), at: H.at, M: H.M, mid: [-0.4, 0, 0], r: 6.6, R: BN, d: 1, lo: 1, th: STUFF.bone, id: 8, ramps: RM });
  const tear = [[0, 2, CH[3]], [0, 3, CH[3]], [-1, 4, CH[4]]];
  c.dot(hb, [2, -1.2, 3.4], p.ey === 0 ? [[-1, 0, CH[2]], [0, 0, CH[1]], [1, 0, CH[2]], ...tear] : [[0, 0, IC[p.ey > 1 ? 6 : 5]], [1, 0, K0], [-1, 0, CH[1]], [-1, -1, CH[1]], [0, -1, CH[1]], [1, -1, CH[1]], [2, -1, CH[2]], [0, 1, CH[2]], [1, 1, CH[2]], ...tear], 6, [8]);
  const { box: b } = c.bake(); tail(); if (p.wf) wing(-1, p.wf); if (p.wn) wing(1, p.wn);
  return { lies: p.lies, body: p.body || [(p.x || 0) - 11, Math.max(b[1], -(p.h ?? 13) - 13), 24, 24], keep: (k) => k === IC[5] || k === IC[6] };
};
// a beat of the wings: the arm goes first, the hand comes after it, open going down and half shut coming up
export const beat = (t, o = {}) => { const a = S(t * TAU), b = S((t - 0.13) * TAU), d = Math.cos(t * TAU); return { h: 13 - a * 1.8, wn: [24 + a * 36, 18 + b * 54, 4, d > 0 ? 16 : 4], wf: [28 + a * 34, 24 + b * 50, -4, d > 0 ? 8 : -4], op: d > 0.2 ? 0.8 : 1, fx: d < 0 ? -5 : 4, fan: 0.45 - a * 0.15, tt: a * 5, ...o }; };
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [4, beat(0.1 + i / 8)]) },
  // it draws itself up, wings straight over its back, and a coal in its bill
  cast: { wind: [1, 0], keys: [[5, beat(0.2)], [20, { h: 15, pt: -54, hd: [0, 28], wn: [62, 78, 8, 12, 50, 46], wf: [66, 80, -4, 0, 50, 50], op: 0.9, fx: 3, fan: 1, tt: 26, bk: 0.9, ey: 2, lit: 2, fn: [4, 9, -10], ff: [0, 9.4, -4] }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: {} });
void [lerp, fire, stage];
