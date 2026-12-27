import { ball, egg, bar, rope, join, cut, ring, slab, lathe3, clay, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, frame3, turn3, go, mul } from '../small/_dead.mjs';
import { neck, leaf, bed, poses, sheet, learn, aimed, round } from './_stalk.mjs';
const { HERO, ENV: E, FOES_BEASTS: FB, PHOBOS: P, FOES_DEAD: FD } = PAL, VI = HERO.scarf, GO = E.gold, BO = P.bone, FV = FB.violet, QU = FB.pink, BL = P.blood, IK = P.black, K0 = INK, RM = [VI, GO, BO, FV, QU, BL, IK]; learn(...RM);
export const K = { w: 12, h: 52, back: -60, low: 0, canvas: { w: 280, h: 160, ox: 100, oy: 136 } };
const Q = poses(46, 15);
// the quills it grew in, stuck in the ink: [x, up, z, way, length, width, tone]
const BED = [[-12, 3, -6, 152, 17, 2.6, -2], [-4, 4, -7, 112, 17, 2.6, -2], [6, 4, -7, 66, 17, 2.6, -2], [12, 3, -6, 30, 16, 2.4, -2], [-13, 2, 2, 172, 15, 2.6, -1], [13, 2, 2, 10, 15, 2.6, -1], [-10, 3, 5, 146, 15, 2.8, 0], [-4, 3, 7, 118, 13, 2.8, 0], [2, 3, 8, 86, 12, 2.8, 0], [7, 3, 7, 56, 14, 2.8, 0], [11, 3, 5, 28, 14, 2.6, 0], [-7, 1, 9, 163, 14, 2.4, 0], [8, 1, 9, 14, 14, 2.4, 0]];
// p: hx hy b1 b2 its neck (_stalk.mjs); pt its head's nod; yaw; jw its jaw 0..1; cr how far the quills of its crest are thrown open 0..1; fd folded down over its face 0..1; ey 0 1 2; dr ink on its nib; line [x0, x1, y, k] the stroke it has drawn
export const paint = (st, fr, p) => {
  const c = clay(st), ph = p.ph || 0, jw = p.jw ?? 0.25, cr = p.cr ?? 0.6, fd = p.fd || 0, ey = p.ey ?? 1, T = frame3([p.hx, -p.hy, 0], [p.yaw ?? 16, p.pt || 0, p.ro || 0]);
  {
    c.body({ f: join(1.5, egg([0, 0.6, 0], [17, 4.6, 11]), egg([-3, -3, 0], [9, 4, 7])), at: [0, -1, 0], mid: [0, 0, 0], r: 20, R: VI, d: -2, lo: 0, cap: 2, id: 40, ramps: RM });
    bed(c, { set: BED, sw: p.sw ?? 2, ph, R: VI, rib: VI[4], notch: 0.9, m: 0.5, ramps: RM });
  }
  // its neck: scales down the back of it, broad plates of a paler stuff down the throat
  const N = neck(c, p, { A: p.A || [-3, -7, 0], n: 18, r: (t) => lerp(5.4, 3.7, t), R: VI, d: 0, lo: 0, cap: 4, id: 10, ramps: RM, tone: (t, s) => { const w = (t * 17) % 1; if (s > 0.42) return { R: FV, d: w < 0.28 ? -1 : 1 }; return s < -0.2 && w < 0.34 ? -1 : s < 0.1 && w > 0.62 && w < 0.86 ? 1 : 0; } });
  // its crest: the quills it writes with. They go up when it is roused, and shut over its face
  const SP = [-176, -150, -124, -98, -72], DN = [-178, -170, -161, -152, -143], FD = [-14, 6, 27, 50, 76], TN = [FV, FV, QU, QU, QU], li = p.li || 0;
  for (let i = 0; i < 5; i++) { const a = lerp(lerp(lerp(DN[i], SP[i], cr), FD[i] - (p.pt || 0), fd), 118 + i * 13 - (p.pt || 0), li) + S(ph + i * 0.9) * 2, o = [-3 + fd * 2, -4.6 + fd * 2.4, (i - 2) * 1.5 + fd * 7], F = T.on([0, a, 0], o), B = TN[i], q = B === QU; leaf(c, F.at, F.M, { L: lerp([20, 25, 28, 25, 20][i], [26, 28, 28, 27, 25][i], fd), w: 3.7 + fd * 1.5, m: 0.56, notch: 1, R: B, rib: q ? BO[5] : BO[3], d: q ? -1 : 1, id: 20 + i, ramps: RM, ink: (t, s) => ((t * 6 + s * 0.8 + 9) % 1 < 0.2 ? -1 : s < 0 ? 0 : -1) }); }
  // its skull, and the nib that is the upper half of its beak
  const hb = c.body({ f: join(1.4, egg([-1.4, -1.2, 0], [6.8, 5.4, 5.2]), egg([4, 0.4, 0], [5, 3.6, 4]), bar([1, -3.8, 3.4], [6, -2.6, 3.4], 1.4, 0.7), bar([1, -3.8, -3.4], [6, -2.6, -3.4], 1.4, 0.7)), at: T.at, M: T.M, mid: [1, 0, 0], r: 12, R: BO, d: 0, lo: 1, cap: 5, th: STUFF.bone, id: 12, ramps: RM });
  c.body({ f: cut(0.2, join(0.6, bar([5, 0.2, 0], [12, 1.4, 0], 4.2, 3.6), bar([12, 1.4, 0], [22, 5, 0], 3.4, 0.5)), (x, y, z) => 2.4 + x * 0.12 - y), at: T.at, M: T.M, mid: [12, 1, 0], r: 13, R: GO, d: 0, lo: 1, cap: 5, th: STUFF.wet, id: 13, ramps: RM, tone: ({ x, y, z }) => (x < 6.4 ? 1 : z > 0 && x > 11 && Math.abs(y - (x - 11) * 0.36 + 0.4) < 0.45 ? { c: GO[0] } : p.dr && x > 22 - p.dr * 8 ? { c: x > 20 - p.dr * 6 && y < 2.4 ? VI[2] : VI[0] } : 0) });
  c.dot(hb, [10.6, 0.4, 4], [[0, 0, K0], [1, 0, K0], [0, 1, GO[1]], [1, 1, GO[1]]], 9, [13]);
  const J = T.on([0, 4 + jw * 34, 0], [0.4, 3, 0]);
  c.body({ f: cut(0.2, join(0.7, bar([0, 0, 0], [6, 1.6, 0], 2.6, 2.4), bar([6, 1.6, 0], [15.4, 2.6, 0], 2.3, 0.6)), (x, y, z) => y - 0.2 + (x > 3 ? 0 : 9)), at: J.at, M: J.M, mid: [7, 1, 0], r: 11, R: BO, d: -1, lo: 0, cap: 4, th: STUFF.bone, id: 14, ramps: RM });
  if (jw > 0.12) { c.body({ f: bar([1.4, 0.4, 0], [9, 0.2 - jw * 1.4, 0], 1.6, 0.8), at: J.at, M: J.M, mid: [5, 0, 0], r: 6, R: BL, d: 0, lo: 1, cap: 4, id: 15, ramps: RM }); }
  for (const s of [-1, 1]) c.body({ f: rope([[7.6, 2, s * 2.6], [8, 5, s * 2.8], [7, 7.6, s * 2.6]], [1.1, 0.8, 0.3]), at: T.at, M: T.M, mid: [7.6, 5, s * 2.6], r: 5, R: BO, d: s > 0 ? 1 : -1, lo: 1, id: 16 + s, ramps: RM });
  if (p.tg) { const t = p.tg; for (const s of [-1, 1]) c.body({ f: rope([[10, 0, 0], [13 + t * 5, 0.6, 0], [16 + t * 8, 0.8 + s * 2 - t, s]], [0.8, 0.7, 0.4]), at: J.at, M: J.M, mid: [16, 0, 0], r: 12, R: BL, d: 1, lo: 2, id: 19, ramps: RM }); }
  // its eye
  c.dot(hb, [1.4, -1.2, 4.6], [...[-2, -1, 0, 1, 2].flatMap((x) => [-1, 0, 1].map((y) => [x, y, IK[0]])), [-1, -2, IK[0]], [0, -2, IK[0]], [1, -2, IK[0]], [0, 2, IK[0]], [-1, 2, IK[1]], ...(ey === 0 ? [] : [[0, 0, VI[4]], [1, 0, VI[4]], ...(ey > 1 ? [[0, -1, VI[4]], [1, -1, FV[5]], [1, 0, BO[5]]] : [])])], 9, [12]);
  c.bake(); void [ball, ring, lathe3, slab, TAU, clamp, turn3, go, mul, FD, IK];
  // the line it rules: ink in the air, broad where the nib is now, and then it runs
  if (p.line) {
    const [x0, x1, y, k] = p.line, L = sheet(st), P0 = [], P1 = []; for (let i = 0; i <= 16; i++) { const t = i / 16, h = [1.6, 1.7, 1.5, 1][k] * Math.min(1, t * 5 + 0.2) * (i === 16 ? 0.4 : 1), x = lerp(x0, x1, t); P0.push([x, y - h]); P1.push([x, y + h]); }
    if (k < 3) { L.poly([...P0.map(([a, b]) => [a, b - 0.9]), ...P1.map(([a, b]) => [a, b + 0.9]).reverse()], VI[2]); L.poly([...P0, ...P1.reverse()], FV[5]); L.line([[lerp(x0, x1, 0.3), y - 0.4], [x1 - 3, y - 0.4]], BO[5]); }
    if (k > 1) for (const [q, l] of [[0.12, 3], [0.27, 6], [0.44, 4], [0.6, 8], [0.78, 5], [0.92, 6]]) { const x = Math.round(lerp(x0, x1, q)); if (k > 2) { round(L, (u, v) => [u, v], x, y + l * 1.6 + 2, l > 5 ? 2 : 1, VI[2]); L.dot([x, y + Math.round(l * 1.6) + 1], VI[4]); L.dot([x, y + Math.round(l * 1.6) - 1], VI[2]); continue; } L.line([[x, y + 1], [x, y + l + (k - 2) * 4]], VI[1]); L.line([[x + 1, y + 1], [x + 1, y + l - 1 + (k - 2) * 4]], VI[2]); L.dot([x, y + l + (k - 2) * 4], VI[4]); }
    L.over(0);
  }
  if (p.ink) { const L = sheet(st), x = p.ink; L.poly([[x - 9, 0], [x - 7, -2], [x - 2, -3], [x + 4, -3], [x + 9, -2], [x + 11, 0]], VI[0]); L.line([[x - 5, -1], [x + 7, -1]], VI[1]); L.line([[x - 3, -2], [x + 3, -2]], VI[4]); L.over(0); }
  if (p.dr) { const L = sheet(st), q = T.p([21.6, 4.8, 0]); round(L, (u, v) => [u, v], q[0] - 0.6, q[1] + 0.4, 1, VI[2]); L.dot([q[0], q[1]], FV[5]); L.dot([q[0] - 1, q[1] - 1], BO[5]); L.dot([q[0], q[1] - 1], FV[5]); if (p.dr > 1) { L.line([[q[0] - 1, q[1] + 2], [q[0] - 1, q[1] + 3]], VI[2]); L.dot([q[0] - 1, q[1] + 4], VI[4]); L.dot([q[0], q[1] + 4], VI[3]); } L.over(0); }
  return { lies: p.lies, body: p.body || [Math.min(-10, p.hx - 22), -Math.max(26, p.hy + 9), Math.max(20, p.hx - Math.min(-10, p.hx - 22) + 13), Math.max(26, p.hy + 9)], keep: (k) => VI.includes(k) || BO.includes(k) };
};
const { float, coil, lunge } = Q;
const SHUT = (o = {}) => ({ hx: 6, hy: 30, b1: [-28, 0], b2: [-24, 0], pt: 52, jw: 0, cr: 1, fd: 1, ey: 0, ph: 1, ...o });
const DIP = (o = {}) => ({ hx: 17, hy: 23, b1: [-24, -28], b2: [-12, -20], pt: 64, jw: 0, cr: 0.35, ink: 26, ...o }), RAISED = (o = {}) => ({ hx: -17, hy: 40, b1: [22, -8], b2: [-22, 14], pt: -4, jw: 0, cr: 0, ey: 2, dr: 2, ...o });
const DEAD = (o = {}) => ({ lies: 1, hx: 39, hy: 9, b1: [8, -20], b2: [-20, 1], pt: 8, ro: -34, jw: 0.8, cr: 0.7, ey: 0, sw: 0, body: [-14, -20, 60, 20], ...o });
const TABLE = {
  // it looks about, and tastes the air
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [5, float(i, { tg: [0, 0, 0, 0.5, 1, 0.6, 0, 0][i], jw: [0.2, 0.2, 0.2, 0.3, 0.3, 0.3, 0.2, 0.2][i], cr: 0.6 + S(i * 0.785) * 0.12 })]) },
  // as it did: drawn down on itself, its jaws wide; and out along the length of its neck
  cast: { tell: [2, 'heavy', 13, [22, -34]], sfx: { 0: 'hiss', 3: 'stab', 4: 'knock' }, hit: { 4: [18, -36, 73, 18], 5: [18, -36, 73, 18] }, keys: [[5, coil(0.4, { cr: 0.8 })], [5, coil(0.8, { jw: 0.6, cr: 1 })], [17, coil(1.1, { jw: 1, cr: 1, ey: 2 })], [3, lunge(0.35, 68, { jw: 1, cr: 0.4, ey: 2 })], [4, lunge(1, 67, { jw: 0.7, cr: 0, ey: 2 })], [4, lunge(1, 69, { jw: 0, cr: 0.1, hy: 27 })], [5, lunge(0.6, 66, { cr: 0.3 })], [6, lunge(0.2, 66)], [8, float(3)]] },
  // and out of its reach: a quill shaken loose, along the floor
  spit: { tell: [1, 'glint', 14, [-22, -58]], sfx: { 0: 'rattle', 2: 'swing' }, keys: [[6, { hx: 4, hy: 47, b1: [-28, -8], b2: [-20, 10], pt: -26, cr: 0.9, ey: 1 }], [19, { hx: -4, hy: 45, b1: [-28, -4], b2: [-20, 14], pt: -40, cr: 1, ey: 2, jw: 0.5 }], [4, { hx: 26, hy: 28, b1: [-16, -26], b2: [-20, -14], pt: 42, cr: 0.7, fd: 0.4, ey: 2, jw: 0.2, cast: ['toss', 30, 16] }], [15, { hx: 25, hy: 32, b1: [-18, -24], b2: [-20, -10], pt: 26, cr: 0.2 }], [11, float(2)]] },
  // new: it dips its nib, and draws it up full, far back; and rules one line through the air, breast high
  dip: { tell: [2, 'heavy', 34, [6, -38]], sfx: { 0: 'bubble', 2: 'hiss' }, keys: [[6, DIP({ hy: 32, pt: 50 })], [10, DIP()], [6, RAISED({ hx: 0, hy: 44, b1: [2, -14], b2: [-20, 12], pt: 10, cr: 0.3 })], [10, RAISED()], [10, RAISED({ hx: -19, hy: 39, ph: 1, dr: 1 })], [8, RAISED({ hx: -21, hy: 39, pt: -5, ph: 2 })]] },
  rule: { sfx: { 0: 'swing', 1: 'swing' }, hit: { 1: [6, -50, 92, 14] }, keys: [[2, { hx: 28, hy: 47, b1: [-14, -30], b2: [-28, -4], pt: 8, cr: 0, jw: 0, ey: 2, dr: 1, line: [8, 50, -37, 0] }], [5, { hx: 73, hy: 47, b1: [0, -40], b2: [-40, -6], pt: 8, cr: 0, jw: 0, ey: 2, dr: 1, line: [10, 101, -37, 1] }], [5, { hx: 72, hy: 49, b1: [0, -40], b2: [-38, -6], pt: 2, cr: 0.2, jw: 0, line: [10, 101, -37, 2] }], [6, { hx: 56, hy: 47, b1: [-6, -34], b2: [-34, -6], pt: 14, cr: 0.2, jw: 0, line: [16, 98, -36, 3] }]] },
  // its nib is dry: it hangs over its own ink, and tries it, and tries it
  dry: { loop: true, sfx: { 1: 'tick', 4: 'tick' }, keys: [0, 1, 2, 3, 4, 5].map((i) => { const q = [0, 1, 0.3, 0, 1, 0.4][i]; return [6, { hx: 27 - q, hy: 14 - q * 2.4, b1: [-14, -22], b2: [-20, -12], pt: 20 + q * 9, jw: 0.1, li: 1, cr: 0, ey: 0, ph: i * 0.3, ink: 50 }]; }) },
  // the quills of its crest shut down over its face, and its neck drawn in under them
  guard: { sfx: { 0: 'step' }, keys: [[4, SHUT({ fd: 0.55, hy: 36, pt: 24, b1: [-26, -6], b2: [-22, 2] })], [14, SHUT()], [14, SHUT({ hy: 29, ph: 2 })], [5, float(3, { hy: 38, fd: 0.4, cr: 1 })]] },
  jolt: { sfx: { 0: 'knock' }, keys: [[4, SHUT({ hx: 0, hy: 33, pt: 40 })], [5, SHUT({ hx: 5, hy: 28, pt: 58 })], [4, float(3, { hy: 38, fd: 0.4, cr: 1 })]] },
  hurt: { sfx: { 0: 'hiss' }, keys: [[5, { hx: 2, hy: 49, b1: [-30, -8], b2: [-18, 16], pt: -38, jw: 1, cr: 1, ey: 0, ph: 1 }], [6, { hx: 13, hy: 40, b1: [-26, -10], b2: [-20, 2], pt: 14, jw: 0.4, cr: 0.1, ey: 0, ph: 2 }]] },
  // it goes up its whole length, and down along the floor, and the last of its ink runs out at its nib
  death: { sfx: { 0: 'hiss', 3: 'thud', 4: 'rattle' }, keys: [[6, { hx: 2, hy: 56, b1: [-26, -14], b2: [-14, 22], pt: -52, jw: 1, cr: 1, ey: 0 }], [6, { hx: 12, hy: 50, b1: [-20, -24], b2: [-22, -2], pt: 4, jw: 0.8, cr: 0.5, ey: 0, ph: 1 }], [4, { hx: 34, hy: 28, b1: [-4, -34], b2: [-20, -18], pt: 44, jw: 0.6, cr: 0.2, ey: 0, ph: 2 }], [5, DEAD({ hy: 9, b1: [6, -26], cr: 0.2, ro: -14 })], [6, DEAD({ hy: 11, pt: -4, b1: [7, -22], cr: 0.9 })], [40, DEAD({ ink: 64 })]] },
};
// a quill in flight: its point ahead, black with ink
const quill = aimed('quill', 1, (L, q) => { L.poly([q(-10, 0), q(-7, -2.6), q(1, -1.6), q(4, 0), q(1, 1.6), q(-7, 2.6)], FV[2]); L.poly([q(-9, -0.4), q(-6, -2), q(1, -1.2), q(3, 0)], FV[4]); L.line([q(-10, 0), q(7, 0)], QU[4]); L.line([q(7, 0), q(10, 0)], VI[0]); L.dot(q(6, 0), VI[1]); }, 14);
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { quill } });
