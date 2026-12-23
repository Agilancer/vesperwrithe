// The Dusk Bat, remade: a ball of dust-coloured fur between two great hands of wine-dark skin, with ears as long as its head. Each wing is
// two panels, the arm and the hand, so the hand lags the arm at every beat. It faces us as it did; diving, it turns its side to us.
import { clay, egg, ball, bar, rope, slab, lathe3, join, cut, pair, STUFF, PAL, INK, stage, bakeTable, S, TAU, lerp, clamp, frame3, at3, turn3, go, wingForm, onBone } from '../small/_small.mjs';
const { FOES_BEASTS: B, ENV, FOES_DEAD: FD } = PAL, FU = B.moth.slice(0, 6), WB = B.batSkin, BN = B.grub, PK = B.pink, IV = FD.bone, EY = B.ember;
export const K = { w: 6, h: 20, back: -90, low: 15 };
const FT = [0.08, 0.26, 0.5, 0.78, 0.95], ruff = []; for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU; ruff.push(bar([Math.cos(a) * 2.6 + 0.4, -2.8, S(a) * 2.9], [Math.cos(a) * 4 + 0.6, 0.3, S(a) * 4.3], 1.3, 0.3)); }
const trunk = join(0.8, egg([0, 0.4, 0], [3.8, 4.8, 3.9]), ...ruff, bar([-0.6, 4, 0], [-0.8, 6.4, 0], 1.9, 0.7));
const skull = join(0.9, egg([0, -2.6, 0], [3.8, 3.5, 4.8]), egg([3, -1.5, 0], [2, 1.6, 2.4]), ball([4.8, -2.3, 0], 0.95));
const ear = cut(0.2, slab([[-1.9, 1], [1.7, 1], [2.1, -3.4], [0.5, -8.4], [-1.7, -4]], 0.8, 0.5), egg([0.1, -2.6, 1], [1.2, 3.8, 0.9]));
// the arm panel (shoulder to wrist) and the hand panel (wrist to finger tips), each in its own plane, u out, v down
const ARM = 10, armP = [[0, -1.2], [ARM, -1], [ARM + 0.4, 7.6], [ARM - 3, 5.8], [ARM - 5.6, 8.4], [2.4, 6.2], [0, 6]], armB = [[[0, 0], [ARM, 0], 1.25, 1], [[ARM, 0], [ARM - 5.4, 8], 0.6, 0.35]];
const hand = (sp) => { const F = [[0.06, 15], [0.5, 14.4], [0.98, 12], [1.5, 8.4]].map(([a, l]) => { const b = lerp(1.35, a, sp); return [Math.cos(b) * l, S(b) * l]; }), m = (a, b, d) => [(a[0] + b[0]) / 2 * (1 - d), (a[1] + b[1]) / 2 * (1 - d)], P = [[-0.6, -1]]; F.forEach((t, i) => { P.push(t); if (F[i + 1]) P.push(m(t, F[i + 1], 0.2)); }); P.push([-0.6, 7.4]); return { P, B: [...F.slice(0, 3).map((t) => [[0, 0], t, 0.8, 0.35]), [[0, 0], [1.2, -2.8], 0.65, 0.3]] }; };
const web = (Q) => { const b = onBone(Q[1], 0.85); return ({ x, y, z }) => (b(x, y, z) ? { R: BN, d: y < 0.6 && x > 0 ? 0 : -1 } : -1); }, armW = web([0, armB]);
const cocoon = join(0.5, lathe3([[-8.6, 2.4], [-5, 4.3], [-0.6, 5], [3.4, 4.5], [7, 3], [9.4, 1.8], [10.4, 0.4]]), slab([[-2.6, 6], [1, 7], [-1.4, 14.6], [-2, 10.4]], 0.5, 0.2), slab([[-0.6, 7], [2.8, 5.6], [3.4, 12.6], [1.6, 9.6]], 0.5, 0.2));
// p: y the body's middle above the feet; wg [arm, hand] how high each panel is lifted, degrees; sp the fingers' spread; sw swept back; turn, nod, lean of the body; cx: wings crossed before it; wrap: rolled in them
export const paint = (st, f, p) => {
  const c = clay(st), y = p.y ?? 9, at = [p.x || 0, -y, 0], T = frame3(at, [p.yaw ?? 74, p.nod || 0, p.lean || 0]), hd = p.hd || [0, 0], mo = p.mo || 0;
  if (p.wrap) {   // rolled up tight, a spindle of folded wing with the finger bones wound about it; the ears trail behind
    const W = frame3(at, [0, p.roll ?? 0, 0]), ph = p.wrap;
    for (const s of [-1, 1]) { const e = W.on([s * 8, 180 - s * 24, 0], [s * 2.9, -9, 1.4]); c.body({ f: ear, at: e.at, M: e.M, mid: [0, -3.4, 0], r: 6, R: FU, d: s < 0 ? -1 : 0, id: 2, ramps: [PK], tone: ({ z }) => (z < 0 ? { R: PK, d: -1 } : 0) }); }
    { const hd2 = c.body({ f: join(0.8, egg([0, -9.6, 0], [3.4, 3.6, 3.4]), egg([0, -12.6, 0.4], [1.7, 1.9, 1.7])), at: W.at, M: W.M, mid: [0, -10.6, 0], r: 5.6, R: FU, th: FT, id: 6, ramps: [PK], tone: ({ y: v }) => (v < -13.4 ? { R: PK, d: 0 } : 0) }); for (const s of [-1, 1]) c.dot(hd2, [s * 1.4, -10.8, 3], [[0, 0, EY[4]], [0, 1, EY[3]], [1, 0, INK], [1, 1, INK], [-1, 0, INK]], 4); }
    c.body({ f: cocoon, at: W.at, M: W.M, mid: [0, 2.6, 0], r: 13.4, R: WB, th: STUFF.skin, id: 3, ramps: [BN], tone: ({ x, y: v, z }) => { const a = Math.atan2(z, x) + ph + v * 0.34, q = ((a / TAU) * 3 + 30) % 1; return q < 0.3 ? { R: BN, d: q < 0.08 ? 0 : -1 } : q < 0.44 ? -1 : 0; } });
    const { box } = c.bake(); return { body: p.body || box, keep: (q) => q === EY[5] || q === EY[4] };
  }
  if (p.pod !== undefined) {
    const W = frame3(at, [p.pod * 10, p.pod * 4, 0]);
    for (const s of [-1, 1]) c.body({ f: join(0.3, bar([s * 1.7, -10, 0.6], [s * 1.9, -13, 0.6], 0.8, 0.6), bar([s * 1.9, -13, 0.6], [s * 1.9 + 1.4, -13.6, 0.6], 0.55, 0.4)), at: W.at, M: W.M, mid: [s * 1.9, -12, 0.6], r: 3.4, R: BN, d: 0, id: 4 });
    for (const s of [-1, 1]) { const e = W.on([s * 10, 180 + s * 14, 0], [s * 2.4, 8.4, 1]); c.body({ f: ear, at: e.at, M: e.M, mid: [0, -3.4, 0], r: 6, R: FU, id: 6, d: s < 0 ? -1 : 0, ramps: [PK], tone: ({ x, y: v, z }) => (Math.abs(x) < 1.1 && v < 0 && v > -6 ? { R: PK, d: -1 } : 0) }); }
    const hb = c.body({ f: join(0.8, egg([0, 6.6, 0.8], [3.9, 3.4, 3.6]), egg([0, 7.2, 3.6], [1.9, 1.6, 1.8])), at: W.at, M: W.M, mid: [0, 6.8, 1.6], r: 6, R: FU, th: FT, id: 7, ramps: [PK], tone: ({ z }) => (z > 4.6 ? { R: PK, d: 0 } : 0) });
    for (const s of [-1, 1]) c.dot(hb, [s * 2.4, 8.2, 3.2], p.shut ? [[0, 0, INK], [s, 0, INK]] : [[0, 0, EY[4]], [s, 0, EY[4]], [0, -1, EY[3]], [0, 1, INK], [s, 1, INK]], 3);
    c.body({ f: join(0.4, lathe3([[-10.4, 1.6], [-8, 3.6], [-3, 5.4], [1, 5.6], [4.4, 4.6], [6.4, 2.2]], 0.8), bar([-0.5, -8, 4], [0.6, 5, 4.6], 0.7, 0.5)), at: W.at, M: W.M, mid: [0, -2, 0], r: 11, R: WB, th: STUFF.skin, id: 3, ramps: [BN], tone: ({ x, y: v, z }) => { if (z < 0) return -1; const m = x - 0.1 - (v + 2) * 0.08; if (Math.abs(m) < 0.55) return -2; const fold = Math.abs(Math.abs(m) - 2.6 - (v + 10) * 0.09); return fold < 0.5 || Math.abs(m) > 4.7 - Math.abs(v) * 0.06 ? { R: BN, d: -1 } : 0; } });
    const { box } = c.bake(); return { body: p.body || box, keep: (q) => q === EY[5] || q === EY[4] };
  }
  const wg = p.wg || [10, 0], sp = p.sp ?? 1, H = hand(sp), hW = web([0, H.B]), wing = (d, L, order) => {
    const cr = p.cx || 0, sh = T.p([-0.6, -2.4, 0]), sweep = p.sw || 0, y0 = p.bk ? (d > 0 ? 156 : 202) : d > 0 ? sweep : 180 - sweep, A = frame3([sh[0] + d * lerp(2.6, 5.6, cr), sh[1] + cr * 1.4, lerp(-1.4, 5, cr) + (cr ? d * 0.8 : 0)], [lerp(y0, d > 0 ? 180 - 8 : 8, cr > 0.5 ? 1 : 0), 0, p.flat || 0]), up = (v) => (!p.bk && d > 0 !== cr > 0.5 ? -v : v + (p.bk && d > 0 ? 12 : 0)), FA = frame3(A.at, null, go2(A.M, up(wg[0]))), BIG = 1.2, wr = FA.p([ARM * BIG, 0, 0]), FH = frame3(wr, null, go2(A.M, up(wg[1])));
    c.body({ f: wingForm(H.P, H.B, 0.4), at: FH.at, M: FH.M, k: BIG, mid: [6, 3, 0], r: 13, R: WB, d: L, th: STUFF.skin, id: order, ramps: [BN], tone: hW });
    c.body({ f: wingForm(armP, armB, 0.45), at: FA.at, M: FA.M, k: BIG, mid: [5, 3, 0], r: 9, R: WB, d: L, th: STUFF.skin, id: order, ramps: [BN], tone: armW }); };
  wing(1, p.yaw !== undefined && p.yaw < 60 ? -1 : 0, 1); wing(-1, 0, p.cx ? 9 : 1);
  for (const s of [-1, 1]) { const a = T.p([0.6, 4.4, s * 1.8]), k = p.ft || 0; c.body({ f: join(0.3, bar([0, 0, 0], [0.6, 2.4 - k, 0], 0.9, 0.7), ...[-0.9, 0.9].map((q) => bar([0.6, 2.4 - k, 0], [1.2 + q, 3.9 - k, 0.6], 0.55, 0.3))), at: a, mid: [0.6, 2, 0], r: 3.6, R: BN, d: -1, id: 4 }); }
  c.body({ f: trunk, at: T.at, M: T.M, k: p.nk ? 1.02 : 1.2, mid: [0, 0.8, 0], r: 7.6, R: FU, th: FT, id: 5, tone: ({ x, y: v, z }) => { const a = Math.atan2(z, x) * 3 + Math.floor((v + 20) / 2.2) * 1.3, w = ((v + 20) % 2.2) / 2.2; return w > 0.5 && S(a) > 0.45 ? -1 : w < 0.4 && S(a) < -0.5 ? 1 : 0; } });
  const HF = p.nk ? frame3(T.p([2.6, -3.6 - p.nk, 0]), [22, 2, 0]) : T.on([hd[0], hd[1], hd[2] || 0], [1, -3.6, 0]), sq = p.shut || p.dead;
  if (p.nk) { const a = T.p([0.4, -3, 0]), b = HF.p([-2.4, -1.8, 0]); c.body({ f: bar([0, 0, 0], [b[0] - a[0], b[1] - a[1], b[2] - a[2]], 2.7, 2.2), at: a, mid: [2, 0, 0], r: 8, R: FU, th: FT, d: -1, id: 5 }); }
  for (const s of p.nk ? [1] : [-1, 1]) { const e = p.nk ? HF.on([0, p.er ?? -10, 40], [-1.6, -4, 3.2]) : HF.on([s * -8 - (p.yaw !== undefined && p.yaw < 60 ? 30 : 0), -10 - (p.ear || 0) * 26, s * -(20 + (p.ear || 0) * 10)], [-0.9, -4.8, s * 3.1]), front = p.yaw === undefined || p.yaw > 60; c.body({ f: front ? (x, v, z) => ear(z, v, x) : ear, at: e.at, M: e.M, k: p.nk ? 1.3 : 1, mid: [0, -3.4, 0], r: 6, R: FU, d: s > 0 && front ? 0 : 0, id: 6, ramps: [PK], tone: ({ x, y: v, z }) => { const n = front ? x : z, q = front ? z : x; return n > 0.05 && Math.hypot((q - 0.1) / 1.25, (v + 2.6) / 3.9) < 1 ? { R: PK, d: -1 } : 0; } }); }
  if (mo > 0) c.body({ f: egg([3, 0.1 + mo * 0.7, 0], [2, 0.8 + mo * 0.7, 1.7]), at: HF.at, M: HF.M, mid: [3, 0.6, 0], r: 3.6, R: [FD.marrow[0], FD.marrow[0], FD.marrow[1], FD.marrow[1], FD.marrow[2], FD.marrow[2]], ghost: 1, id: 7 });
  if (p.nk) c.body({ f: bar([0.6, 0.9, 0], [4.1, 2.9, 0], 1.1, 0.75), at: HF.at, M: HF.M, mid: [2.4, 1.8, 0], r: 3.6, R: FU, d: 0, id: 8 });
  const b = c.body({ f: skull, at: HF.at, M: HF.M, mid: [0.8, -2.4, 0], r: 6.4, R: FU, th: FT, id: 7, ramps: [PK], tone: ({ x, y: v }) => (x > 4.1 ? { R: PK, d: 0 } : x > 2.9 && v > -1.2 ? { R: PK, d: -1 } : x > 1.4 ? 1 : 0) });
  for (const s of p.nk ? [1] : [-1, 1]) c.dot(b, [p.nk ? 1.9 : 2.7, -3.4, s * 2.5], sq ? [[-1, 0, INK], [0, 0, INK]] : [[0, 0, EY[4]], [s > 0 ? -1 : 1, 0, EY[3]], [0, 1, EY[3]], [s > 0 ? -1 : 1, 1, INK], [s > 0 ? 1 : -1, 0, INK], [0, -1, INK], [s > 0 ? -1 : 1, -1, INK]], 1.8);
  if (!p.dead) for (const s of p.nk ? [1] : [-1, 1]) c.dot(b, [p.nk ? 3.2 : 3.9, -0.6, s * 1.5], mo > 0.5 ? [[0, 0, IV[5]], [0, 1, IV[5]], [0, 2, IV[4]]] : [[0, 1, IV[5]], [0, 2, IV[5]]], 3);
  const { box } = c.bake(); return { body: p.body || [Math.max(box[0], (p.x || 0) - 9), box[1], Math.min(box[2], 18), box[3]], keep: (q) => q === EY[5] || q === EY[4] || q === EY[3] || q === IV[5] };
};
// lift a panel about its root: a turn in the plane of the picture
const go2 = (M, a) => { const r = turn3([0, a]); return [0, 1, 2].map((i) => [0, 1, 2].map((j) => r[i][0] * M[0][j] + r[i][1] * M[1][j] + r[i][2] * M[2][j])); };
// six keys of a beat: the arm leads, the hand is dragged after it, and on the way up the hand folds in
const BT = [[34, 52, 1, 0], [20, 44, 1, 0.8], [-10, 16, 1, 1.6], [-34, -30, 1, 0.8], [-16, -34, 0.5, -0.6], [18, -14, 0.45, -0.8]], bt = (i, o = {}) => { const [a, b, sp, u] = BT[i % 6]; return { wg: [a, b], sp, y: 9 + u, ft: 0.6, ear: i % 6 === 3 ? 0.4 : 0.1, ...o }; };
const dive = (o = {}) => ({ yaw: 14, nod: 70, y: 9, wg: [58, 24], sp: 0.85, bk: 1, hd: [4, -63], nk: 4.6, mo: 1.15, ear: 2.5, ft: -0.6, ...o });
const roost = (o = {}) => ({ y: 13.4, nod: 180, yaw: 74, wg: [82, -14], sp: 0.1, sw: 0, ft: 0, hd: [0, 10], shut: 1, ear: 0, ...o });
const TABLE = {
  hang: { loop: true, keys: [[30, { pod: 0, y: 5, shut: 1 }], [14, { pod: 0.5, y: 4.6, shut: 1 }], [30, { pod: 0, y: 5, shut: 1 }], [10, { pod: -0.8, y: 5 }]] },
  wake: { keys: [[6, { pod: 1, y: 4.6 }], [4, roost({ shut: 0, wg: [44, 20], sp: 0.7, mo: 0.6 })], [4, roost({ shut: 0, y: 11, wg: [6, 10], sp: 1, mo: 0.8 })], [5, { y: 9, nod: 90, yaw: 60, wg: [20, 6], sp: 0.9, mo: 1, ft: 1 }], [5, bt(2, { mo: 0.8 })]] },
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [5, bt(i)]), sfx: { 3: 'flap' } },
  fly: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [3, bt(i, { yaw: 48, nod: 10 })]) },
  swoop: { loop: true, keys: [[4, dive()], [4, dive({ wg: [48, 12], sp: 0.75, y: 9.4, er: -18 })]] },
  // up on its beat with its mouth open, wings over its head: then down
  attack: { tell: [1, 'glint', 12, [0, -14, 10, 8]], keys: [[5, bt(3, { mo: 0.4 })], [5, bt(5, { mo: 0.8, y: 11 })], [4, bt(0, { mo: 1.2, y: 12, wg: [52, 68], ear: 0.8 })], [4, bt(0, { mo: 1.4, y: 13, wg: [62, 80], ear: 1 })], [6, dive({ y: 12 })]] },
  // it folds one wing round, then the other, and turns on the spot, faster; then the whole of it goes through the air like a spindle
  wrap: { tell: [1, 'heavy', 30, [-8, -20, 16, 20]], sfx: { 0: 'flap', 3: 'dash', 6: 'dash' }, keys: [[4, { y: 10, cx: 0.6, wg: [-20, -40], sp: 0.7, shut: 1, ear: 0.6 }], ...[6, 5, 4, 3, 3, 3, 2, 2, 2].map((d, i) => [d, { y: 11, wrap: 0.01 + i * 0.7, roll: i * i * 1.2 }])] },
  drill: { loop: true, hit: { 0: [-13, -16, 26, 10], 1: [-13, -16, 26, 10], 2: [-13, -16, 26, 10] }, keys: [0, 1, 2].map((i) => [2, { y: 11, wrap: 6 + i * 0.7, roll: 90 }]) },
  // it comes undone and flutters, giddy
  spill: { keys: [[4, { y: 10, wrap: 3, roll: 60 }], [5, bt(2, { nod: -30, mo: 1, shut: 1, lean: 20 })], [7, bt(4, { nod: -16, lean: -18, shut: 1, y: 8 })], [7, bt(0, { nod: -10, lean: 16, mo: 0.6, y: 7 })], [7, bt(3, { lean: -12, shut: 1, y: 7.6 })], [6, bt(5, { mo: 0.4 })]] },
  // both wings crossed before its face like a cloak held shut
  guard: { sfx: { 0: 'flap' }, keys: [[4, { y: 9.6, cx: 0.6, wg: [-14, -30], sp: 0.8 }], [12, { y: 12.4, cx: 1, wg: [-34, -66], sp: 0.55, ear: 0.5, ft: 1 }], [12, { y: 11.8, cx: 1, wg: [-30, -62], sp: 0.55, ear: 0.6, ft: 1 }], [4, bt(3, { ear: 0.3 })]] },
  jolt: { keys: [[4, { y: 10, x: -2, cx: 1, wg: [-20, -48], sp: 0.7, ear: 1.4, lean: 14, ft: 1.4 }], [5, bt(2, { mo: 0.7, x: -1 })], [5, bt(4)]] },
  hurt: { keys: [[3, bt(0, { nod: -30, mo: 1.4, shut: 1, ear: 1.4, wg: [50, 20], lean: 16, y: 10 })], [5, bt(4, { nod: -14, mo: 0.8, shut: 1, lean: -10, wg: [-26, -70] })], [4, bt(1, { mo: 0.4 })]] },
  // the wings give; it comes down on its face with them spread out on the floor either side
  death: { keys: [[4, bt(0, { nod: -34, mo: 1.5, shut: 1, ear: 1.4, wg: [58, 30], lean: 18, y: 10 })], [5, { y: 9, nod: 20, wg: [64, 84], sp: 0.5, dead: 1, mo: 0.8, lean: 10, ear: 0.8 }], [4, { lies: 1, y: 5, nod: 60, yaw: 60, wg: [20, 6], sp: 0.9, dead: 1, mo: 0.6, flat: 40 }], [5, { lies: 1, y: 3.6, nod: 74, yaw: 56, wg: [4, -4], sp: 1, dead: 1, mo: 0.4, flat: 64, ear: 1 }], [40, { lies: 1, y: 3.4, nod: 78, yaw: 56, wg: [2, -7], sp: 1, dead: 1, mo: 0.4, flat: 68, ear: 1.4 }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: {} });
