// The Ink Ray, remade: a ray that swims in the air of the stacks as if it were deep water. Night blue above and pale beneath, its two great fins ribbed with old green light and always wet at the
// hem; two horns rolled up beside its mouth, long feelers that shine under it, and a tail like a pen holder with the nib at the end of it. It writes with what it is full of.
import { ball, egg, bar, rope, join, clay, STUFF, PAL, INK, bakeTable, casts, stage, S, TAU, lerp, clamp, frame3, turn3, go } from '../small/_dead.mjs';
import { hinge, sheet, fin, lash, cord, learn } from './_sails.mjs';
const { FOES_DEAD: FD, PHOBOS: P0 } = PAL, ST = P0.storm, SL = FD.soul, K0 = INK, RM = [ST, SL]; learn(ST, SL);
export const K = { w: 13, h: 17, back: -90, low: 64 };
const RIBS = [[0.02, 0.03], [0.12, 0.22], [0.28, 0.42], [0.46, 0.62], [0.66, 0.82]];
// p: h its middle over the floor; x; yaw; pt lean (nose down over 0); wn, wf the fins: three lifts, root to point; sw how far the points are swept back; hg how far the skin hangs; tl the tail [the way it leaves (degrees off straight back, over 0 down), its bend, its phase]; fe the feelers [the way they hang, their bend, phase]; mo the mouth 0..1; ey 0 shut 1 2; lit how its ribs shine 0 1 2; lies
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? 40, pt = p.pt ?? -8, T = frame3([p.x || 0, -(p.h ?? 12), 0], [yaw, pt, p.roll || 0]), lit = p.lit ?? 1, mo = p.mo || 0;
  const wing = (s, w) => { const far = s < 0, d = far ? 1 : 0, sw = p.sw ?? 8, W = hinge(T, [3, -1.6, s * 4.4], s, [{ len: 16, lift: w[0], sw: sw * 0.2, hang: p.hg ?? 62 }, { len: 16, lift: w[1], sw: sw * 0.8, hang: p.hg ?? 62 }, { len: 14, lift: w[2], sw: sw * 1.8, hang: p.hg ?? 62 }], turn3([p.wy ?? 68, pt * 0.5])), L = sheet(st);
    const o = fin(L, W, { chord: (t) => lerp(26, 2, t ** 1.25) + S(t * Math.PI) * 5, sweep: (t) => t * t * 3, ribs: RIBS, scallop: 0.17, bow: 1,
      ink: (t, k, pan, over) => { if (!over) return (k < 0.17 ? ST[4 - d] : pan > 0.55 ? ST[3 - d] : ST[4 - d]); return k < 0.17 ? ST[4 - d] : k < 0.34 || (pan < 0.2 && k < 0.84) ? ST[3 - d] : pan < 0.55 ? ST[2 - d] : k > 0.82 ? ST[0] : ST[1 - (d && pan > 0.7 ? 1 : 0)]; },
      rib: (k) => SL[clamp((lit > 1 ? 3 : lit ? 1 : 0) + (k > 0.8 ? 2 : k > 0.35 ? 1 : 0) - d, 0, 5)] });
    // the wet at the hem, and the front edge
    for (const [i, h] of o.hem.entries()) { L.dot([h[0], h[1] + 1], SL[clamp(3 + lit - 1 - d, 0, 5)]); if ((i + (p.dr || 0)) % 4 === 0 && !p.dry) L.line([[h[0], h[1] + 2], [h[0], h[1] + 3]], ST[1]); }
    for (let i = 0; i < 14; i++) L.line([o.q(i / 14, 0), o.q((i + 1) / 14, 0)], i > 10 ? SL[clamp((i > 12 ? 4 : 3) - d + lit - 1, 0, 5)] : ST[5 - d]); if (far) L.under(); else L.over(); };
  const tail = () => { const L = sheet(st), t = p.tl || [18, 0, 0], A = T.p([-11, 0.6, 0]), P = cord(A, 11, 2.7, (k) => 180 + pt - t[0] - t[1] * k + S((t[2] || 0) - k * 4.4) * 20 * k), n = P.length - 1, a = Math.atan2(P[n][1] - P[n - 1][1], P[n][0] - P[n - 1][0]), e = (u, v) => [P[n][0] + Math.cos(a) * u - S(a) * v, P[n][1] + S(a) * u + Math.cos(a) * v]; lash(L, P, 3.4, 1.2, [ST[5], ST[3], ST[1]]);
    // the nib
    L.poly([e(-1, -1.2), e(2, -2.2), e(7.6, 0), e(2, 2.2), e(-1, 1.2)], SL[3]); L.poly([e(-1, -1.2), e(2, -2.2), e(7.6, 0), e(2, 0)], SL[5]); L.line([e(2, 0.1), e(6, 0.1)], SL[0]); L.under(); };
  const feel = () => { const L = sheet(st), t = p.fe || [70, 0, 0]; for (const [i, s] of [-1, 1].entries()) { const A = T.p([13.6, 3, s * 2.4]), P = cord(A, 7, [2.3, 2.6][i], (k) => t[0] - t[1] * k + (s * 14) * (1 - k * 0.6) + S((t[2] || 0) + i * 1.3 - k * 3) * 16); L.line(P, (k) => SL[clamp((k > 0.7 ? 4 : k > 0.3 ? 3 : 2) + lit - 1 + (i ? 1 : 0), 0, 5)]); } if (p.fo) L.over(); else L.under(); };
  // the body: a stone worn flat by water, dark over and pale under
  const b0 = c.body({ f: join(2.4, egg([-1, 0, 0], [12.6, 5, 7.4]), egg([8.6, 0.6, 0], [7.4, 4.9, 6.6]), bar([-9, -0.4, 0], [-14, 0.6, 0], 2.6, 1.2)), at: T.at, M: T.M, mid: [0, 0, 0], r: 18.5, R: ST, d: 1, lo: 1, th: STUFF.wet, id: 5, ramps: RM, tone: ({ x, y, z }) => { if (y > 1.4 + Math.abs(z) * 0.06) return Math.abs(((x + 60) % 3.4) - 1) < 0.6 && x > -1 && x < 8 && Math.abs(z) > 1.6 ? { R: SL, d: 0, lo: 1 } : { d: 3, lo: 4 }; return Math.abs(z) < 0.9 && x < 9 ? 1 : x > 1 && ((x * 1.1 + Math.abs(z) * 1.4 + 40) % 5) < 0.9 && x < 7 ? -2 : 0; } });
  // the horns beside its mouth
  for (const s of [-1, 1]) c.body({ f: rope([[12, 0.4, s * 4.6], [17.6, 0.4 + mo, s * 5.4], [20.6, 3.6 + mo * 2, s * 4.4]], [2.3, 1.9, 0.9]), at: T.at, M: T.M, mid: [16, 1.6, s * 4.8], r: 7.6, R: ST, d: s > 0 ? 1 : -1, lo: 1, th: STUFF.wet, id: s > 0 ? 8 : 3, ramps: RM });
  if (mo > 0.2) c.dot(b0, [15, 2, 2.4], [[0, 0, K0], [1, 0, K0], [0, 1, K0], [1, 1, K0], [2, 1, K0], ...(mo > 0.6 ? [[0, 1, SL[3]], [1, 1, SL[5]], [2, 0, K0], [1, 2, K0]] : [])], 8, [5]);
  c.dot(b0, [10.6, -1.4, 6], p.ey === 0 ? [[-1, 0, ST[0]], [0, 0, ST[0]], [1, 0, ST[0]]] : [[-1, -1, ST[0]], [0, -1, ST[0]], [1, -1, K0], [2, 0, K0], [-1, 0, SL[2]], [0, 0, SL[5]], [1, 0, SL[5]], [0, 1, K0], [1, 1, K0], [-1, 1, ST[0]], ...(p.ey > 1 ? [[0, 1, SL[4]], [1, 1, SL[3]], [0, 2, K0], [1, 2, K0]] : [])], 8, [5]);
  const { box: b } = c.bake(); feel(); tail(); if (p.wf) wing(-1, p.wf); if (p.wn) wing(1, p.wn);
  return { lies: p.lies, body: p.body || [(p.x || 0) - 12, Math.max(b[1], -(p.h ?? 12) - 8), 25, 17], keep: (k) => SL.includes(k) };
};
// the wave goes out along the fin: root, then middle, then point
export const swim = (t, o = {}) => { const a = (q) => S((t - q) * TAU); return { h: 12 - a(0) * 1.6, pt: -8 + a(0.25) * 4, wn: [8 + a(0) * 30, 4 + a(0.12) * 44, -4 + a(0.24) * 58], wf: [14 + a(0) * 28, 12 + a(0.12) * 40, 6 + a(0.24) * 52], tl: [16 + a(0.2) * 8, 6, t * TAU], fe: [66 + a(0.3) * 10, 10, t * TAU], dr: Math.floor(t * 3), ...o }; };
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [5, swim(0.1 + i / 8)]) },
  cast: { keys: [[5, swim(0.25)], [20, { h: 15, pt: -34, mo: 1, ey: 2, lit: 2, wn: [44, 78, 112], wf: [48, 84, 118], sw: 4, tl: [-30, -60, 1], fe: [20, 30, 1] }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: {} });
void [ball, stage, go];
