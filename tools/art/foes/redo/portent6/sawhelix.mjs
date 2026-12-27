// The Saw Helix, remade: a snail of the clock tower, whose shell is the blade of a circular saw with the mainspring let into it in gold, and whose tongue is a saw as well (a snail's tongue is one). It is in no hurry.
import { ball, egg, bar, rope, join, slab, cut, clay, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, frame3, turn3, mul, learn, all, bit, sparks, trailed, G, cos, sin } from './_parade.mjs';
const { ENV: E, FOES_BEASTS: FB, FOLK, PHOBOS: P0 } = PAL, ST = FB.mercury, GO = E.gold, SK = [...FOLK.teal, PAL.BOSSES_1.soul[3]], RD = P0.blood, EM = FB.wasp, HOT = [FB.wasp[2], FB.wasp[3], FB.wasp[4], E.gold[5]], DU = P0.grey, RM = [ST, GO, SK, RD, EM, DU], K0 = INK; learn(...RM);
export const K = { w: 15, h: 27, back: -60, canvas: { w: 200, h: 100, ox: 80, oy: 78 } };
// the blade: a disc with n teeth raked the way it cuts; ex how far they stand out
const N = 11, saw = (r, ex) => { const Q = []; for (let i = 0; i < N; i++) { const a = (i / N) * TAU, b = TAU / N; for (const [t, d] of [[0, 0], [0.5, 0.1], [0.96, ex], [1, 0.4]]) Q.push([cos(a + b * t) * (r + d), sin(a + b * t) * (r + d)]); } return Q; };
const R0 = 12.4;
// p: s [x, up] the shell's middle; tn [yaw, nod, lean] how it stands; sp how far it is turned; ex its teeth
//    ft [back, front] the ends of its foot, fh how high it is; w the wave in it; h [x, up] its head, hp the way the head looks (degrees down); jw its mouth
//    tg [length, degrees down, bow] the saw in its mouth; e1, e2 [degrees, length] the near stalk and the far; ey 0 shut 1 open 2 wide; pu [dx, dy] where it looks; none: nothing of it but the shell
export const paint = (st, fr, p) => {
  const c = clay(st), s = p.s || [-5, 17], ey = p.ey ?? 1, SF = frame3([s[0], -s[1], 0], p.tn || [20, 0, 4]), M = mul(SF.M, turn3([0, p.sp || 0, 0])), ex = p.ex ?? 4.6, r = R0 * (p.k || 1);
  if (!p.none) {
    const [b, f] = p.ft || [-23, 16], fh = p.fh ?? 1, wv = p.w || 0, h = p.h || [19, 14], hp = p.hp || 0;
    // the foot: a long flat thing with waves going through it, and a skirt where it meets the floor
    const FT = [[b, -0.8, 0], [lerp(b, f, 0.18), -2.4 * fh, 0], [lerp(b, f, 0.45), -4.2 * fh, 0], [lerp(b, f, 0.75), -3.8 * fh, 0], [f - 3, -2.5 * fh, 0], [f + 0.2, -1.5, 0]];
    c.body({ f: join(1, rope(FT, [0.9, 2.2, 3.8, 3.6, 2.7, 1.4]), (x, y, z) => { const t = clamp((x - b) / (f - b)), w = 3.4 + 3.6 * Math.sqrt(Math.max(0, S(clamp(t * 0.94 + 0.05) * Math.PI))) + S(x * 0.75 + wv * 1.3) * 0.7, u = clamp((x - f + 3) / 5.4), e = Math.sqrt(Math.max(0.01, 1 - u * u)); return Math.max(Math.abs(y + 1.1 * e) - 0.95 * e, Math.abs(z) - w * e, b - x, x - f - 2.4) * 0.6; }), at: [0, 0, 0], M: turn3([12]), mid: [(b + f) / 2, -2, 0], r: (f - b) / 2 + 6, R: SK, d: 0, lo: 1, th: STUFF.wet, id: 10, ramps: RM,
      tone: ({ x, y, nz }) => (y > -1.7 ? (S(x * 0.5 + wv) + S(x * 0.83 + 1.7 + wv) * 0.8 > 0.55 ? 1 : 0) : y > -2.7 && nz > 0.4 ? -2 : S(x * 0.62 + wv) > 0.72 ? -1 : 0) });
    // the neck and the head on it
    const A = [f - 9, -3.6 * fh, 0], H = frame3([h[0], -h[1], 0], [p.hy ?? 26, hp, 0]), m = [lerp(A[0], h[0], 0.55) + (p.nb ?? 2.4), lerp(A[1], -h[1], 0.45), 0];
    c.body({ f: rope([A, [lerp(A[0], m[0], 0.55), lerp(A[1], m[1], 0.5), 0], m, H.p([-0.6, 0.6, 0])], [4, 3.9, 3.4, 3]), at: [0, 0, 0], mid: m, r: 17, R: SK, d: 0, lo: 1, th: STUFF.wet, id: 10, ramps: RM });
    const jw = p.jw || 0, fl = (e, far) => { const [a, l] = e, B = H.p([0.4, -2.4, far ? -2 : 2]), T = [B[0] + cos(a * G) * l, B[1] - sin(a * G) * l, B[2]], mm = [lerp(B[0], T[0], 0.5) - 0.8, lerp(B[1], T[1], 0.5), B[2]]; c.body({ f: rope([B, mm, T], [1.5, 1.05, 1]), at: [0, 0, 0], mid: mm, r: l, R: SK, d: far ? -1 : 1, lo: 1, th: STUFF.wet, id: far ? 3 : 14, ramps: RM });
      const eb = c.body({ f: ball([0, 0, 0], far ? 2.3 : 2.9), at: T, mid: [0, 0, 0], r: 3, R: EM, d: far ? 0 : 1, lo: 2, id: far ? 4 : 15, ramps: RM, tone: ey === 0 ? () => ({ R: SK, d: 0 }) : undefined }), pu = p.pu || [1, 0];
      if (ey === 0) c.dot(eb, [0, 0, 2.4], [[-1, 0, K0], [0, 0, K0], [1, 0, K0]], 4, [far ? 4 : 15]); else { const X = pu[0] > 0 ? 0 : pu[0] < 0 ? -2 : -1, Y = pu[1] - (far ? 0 : 1); c.dot(eb, [0, 0, 2.6], [[X, Y, K0], [X, Y + 1, K0], ...(far && ey > 1 ? [] : [[X, Y - 1 + (far ? 0 : 3), K0]])], 4, [far ? 4 : 15]); } };
    fl(p.e2 || [62, 9], 1);
    // a lower lip that drops, the dark behind it, and the saw that lives there
    const J = H.on([0, jw * 34, 0], [0.4, 1.4, 0]);
    c.body({ f: egg([1.8, 0.7, 0], [3.6, 1.7, 2.9]), at: J.at, M: J.M, mid: [2, 0.6, 0], r: 5, R: SK, d: 0, lo: 1, th: STUFF.wet, id: 11, ramps: RM });
    if (jw > 0.15) c.body({ f: egg([2.2, 1 + jw * 1.4, 0], [3.4, 0.6 + jw * 2, 2.5]), at: H.at, M: H.M, mid: [2, 1, 0], r: 6, R: RD, d: -4, lo: 0, cap: 0, id: 12, ao: 0, shade: 0, ramps: RM });
    if (p.tg) { const [L, a, bow = 0] = p.tg, B = H.p([1.4, 1.5 + jw, 0.6]), F = frame3(B, [0, a, 0]), n = Math.max(2, Math.round(L / 4)), U = [], D = []; for (let i = 0; i <= n; i++) { const t = i / n, x = t * L, y = S(t * Math.PI) * bow, w = lerp(2.1, 1.7, t); U.push([x, y - w]); if (i < n) { D.push([x + 0.2, y + w]); D.push([x + 3, y + w + 2.4]); } } U.push([L + 3, -0.6]);
      c.body({ f: slab([...U, ...D.reverse()], 0.9, 0.2), at: F.at, M: F.M, mid: [L / 2, 0, 0], r: L / 2 + 6, R: ST, d: 0, lo: 2, th: STUFF.metal, id: 13, ao: 0, ramps: RM, tone: ({ y, x }) => { const o = S(clamp(x / L) * Math.PI) * bow; return y - o > 2 ? 2 : y - o > 0.6 ? -1 : y - o < -0.8 ? 1 : 0; } }); }
    c.body({ f: join(0.8, egg([0, 0, 0], [4.2, 3.2, 3.4]), egg([2.6, 0.5, 0], [2.6, 2, 2.6])), at: H.at, M: H.M, mid: [1, 0, 0], r: 6.4, R: SK, d: 0, lo: 1, th: STUFF.wet, id: 11, ramps: RM });
    fl(p.e1 || [84, 10], 0);
  }
  // the shell. The gold is the spring, wound from the hub out
  const T0 = saw(r, ex);
  c.body({ f: slab(T0, 1.2, 0.2), at: SF.at, M, mid: [0, 0, 0], r: r + ex + 1.5, R: ST, d: 0, lo: 1, th: STUFF.metal, id: 30, ramps: RM, tone: ({ x, y, z }) => (Math.hypot(x, y) > r + 0.2 ? (z > 0.6 ? 1 : 0) : 0) });
  c.body({ f: join(0.5, egg([0, 0, 1], [r - 0.6, r - 0.6, 6.4]), ball([0, 0, 6.6], 2)), at: SF.at, M, mid: [0, 0, 0], r: r + 1, R: ST, d: -1, lo: 0, cap: 5, th: STUFF.metal, id: 31, ramps: RM, tone: ({ x, y, z }) => { if (z < 0) return 0; const q = Math.hypot(x, y); if (q < 2.3) return { R: GO, d: 1 }; const u = (q / 4.3 - Math.atan2(y, x) / TAU + 4) % 1; return q > r - 1.6 ? 1 : u < 0.36 ? { R: GO, d: 0 } : u < 0.56 ? -2 : 0; } });
  c.bake(); void [cut, trailed, bit];
  return { lies: p.lies, body: p.body || [-16, -29, 34, 29], keep: (v) => EM.includes(v), after: all(p.sk && p.sk.map(([x, y, n, a0, a1, r0, r1, k]) => sparks(st, [x, y], n, a0, a1, r0, r1, HOT, k)), p.ch && p.ch.map(([x, up, k]) => bit(st, [x, -up], [[[0, 0, DU[4]], [1, 0, DU[3]], [0, 1, DU[2]], [1, 1, DU[2]]], [[0, 0, DU[4]], [1, 1, DU[3]], [0, 1, DU[3]], [-1, 1, DU[2]]], [[0, 0, DU[5]], [1, 0, DU[4]], [2, 1, DU[2]], [1, 1, DU[3]]]][k % 3])), p.tr && trailed(st, p.tr, 1, 3)) };
};
const PU = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
const SPIN = (i, o = {}) => ({ none: 1, s: [-4, 17], sp: 20 + i * 49, tn: [10, 0, 0], ...o }), TUCK = { ft: [-15, 9], fh: 0.9, h: [10, 11], nb: 0, s: [-4, 18], e1: [70, 5], e2: [40, 5] }, STAR = (o = {}) => ({ none: 1, s: [-3, 19], tn: [3, 0, 2], ex: 8.4, sp: 8, body: [-22, -36, 40, 36], ...o });
const WOOZY = (i) => { const a = (i / 4) * TAU; return { s: [-9, 16], sp: S(a) * 5, tn: [20, -6 + S(a) * 4, 15], w: i, h: [19 + cos(a) * 1.6, 10 + S(a) * 1.4], hp: 16, e1: [70 + S(a) * 26, 9], e2: [70 - cos(a) * 26, 9], ey: 2, pu: PU[(i * 2) % 8], jw: 0.7, tg: [11, 30] }; };
const FLAT = (o = {}) => ({ lies: 1, ft: [-20, 20], fh: 0.7, h: [28, 3.6], hp: 14, nb: 2, ey: 0, e1: [24, 9], e2: [6, 9], s: [-9, 8.6], tn: [16, 0, 72], ex: 4.4, body: [-24, -16, 58, 16], ...o });
const TABLE = {
  // it breathes, and its eyes go their own ways
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * TAU, q = S(a); return [7, { s: [-5, 17 + (q > 0.4 ? 1 : 0)], sp: q * 3, w: a, h: [19 + S(a - 0.6) * 0.8, 14.4 + S(a - 0.6) * 0.9], hp: 2 - q * 3, e1: [84 + S(a + 1) * 8, 10 + (i > 4 ? 0.8 : 0)], e2: [58 + S(a * 2) * 9, 9], ey: i === 6 ? 0 : 1, pu: i > 2 && i < 6 ? [1, 1] : [1, 0] }]; }) },
  // out goes the front of it, and the rest comes after with the shell on its back
  walk: { loop: true, speed: 1, sfx: { 4: 'squelch' }, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * TAU, f = S(a) * 3.2, b = S(a - 1.7) * 2.6; return [4, { ft: [-23 + b, 16 + f], w: -a * 2, s: [-5 + S(a - 1) * 2, 17 + S(a * 2) * 0.6], sp: S(a - 1) * 9, tn: [20, S(a - 0.6) * 5, 4], h: [19 + f * 1.1, 13.6 - S(a) * 1.4], hp: 4 + S(a) * 5, e1: [84 - S(a - 0.8) * 16, 10], e2: [58 - S(a - 0.8) * 14, 9] }]; }) },
  jump: { keys: [[5, { ft: [-14, 13], s: [-3, 15], h: [15, 10], hp: 8, nb: 0 }], [8, { ft: [-24, 8], fh: 0.8, s: [-4, 20], sp: 26, tn: [20, -14, 4], h: [15, 19], hp: -18, ey: 2, e1: [110, 10], e2: [96, 9] }], [8, { ft: [-19, 13], s: [-5, 19], sp: 14, tn: [20, 8, 4], h: [19, 15], hp: 14, ey: 2 }]] },
  land: { sfx: { 0: 'squelch' }, keys: [[4, { ft: [-26, 20], fh: 0.7, s: [-5, 14], h: [22, 7], hp: 10, nb: 0, e1: [40, 9], e2: [24, 8] }], [5, { s: [-5, 16], h: [19, 12] }]] },
  // its head goes back against the shell with the mouth open; and the saw comes out
  attack: { tell: [1, 'glint', 0, [15, -18]], sfx: { 0: 'grind', 3: 'swing' }, hit: { 4: [18, -19, 31, 13], 5: [18, -19, 31, 13] }, keys: [[6, { s: [-6, 17], sp: -8, h: [15, 16], hp: -10, jw: 0.5 }], [9, { s: [-8, 17.6], sp: -22, tn: [20, -9, 4], h: [10, 18.4], hp: -20, jw: 1, ey: 2, tg: [9, 24], ft: [-24, 14], e1: [112, 10], e2: [96, 9] }], [13, { s: [-8, 17.6], sp: -30, tn: [20, -11, 4], h: [8.8, 19], hp: -22, jw: 1, ey: 2, tg: [11, 28], ft: [-24, 14], e1: [118, 10], e2: [102, 9] }],
    [3, { s: [-3, 16.6], sp: 8, tn: [20, 4, 4], h: [18, 13], hp: 0, jw: 1, ey: 2, tg: [14, 2], e1: [120, 9], e2: [108, 9] }], [4, { s: [-2, 16.4], sp: 16, tn: [20, 6, 4], ft: [-22, 18], h: [21, 11.6], hp: 2, jw: 1, ey: 2, tg: [26, 0, -1], e1: [126, 9], e2: [116, 9] }], [4, { s: [-2, 16.4], sp: 16, tn: [20, 6, 4], ft: [-22, 18], h: [21, 11.4], hp: 3, jw: 1, ey: 2, tg: [26, 0, 1], e1: [116, 9], e2: [100, 9] }], [5, { s: [-3, 16.6], sp: 10, h: [20, 12], hp: 5, jw: 0.8, tg: [15, 6, 2] }], [6, { s: [-4, 17], sp: 4, h: [19, 13], hp: 4, jw: 0.5, tg: [5, 24] }], [8, { h: [19, 14] }]] },
  // new: in goes everything but the shell; and the shell turns, and turns, and goes down into the floor
  bore: { tell: [2, 'heavy', 34, [-4, -36]], sfx: { 0: 'squelch', 1: 'jump', 2: 'grind', 4: 'grind', 6: 'grind' }, keys: [[6, TUCK], [5, SPIN(0, { s: [-4, 23], ex: 5.6 })], ...[0, 1, 2, 3, 4].map((i) => [i === 4 ? 6 : 7, SPIN(i + 1, { s: [-4 + (i & 1), 17 - i * 2.6], ex: 5.6, sk: [[-8, -1, 6 + i, 186, 250, 7, 20 + i * 2, i], [4, -1, 3, 290, 340, 6, 14, i + 2]], ch: [[-16 - i * 2, 3 + (i & 1) * 3, i], [10, 4 - (i & 1) * 2, i + 1]] })])] },
  // the fin of it, along the floor
  fin: { loop: true, sfx: { 0: 'grind' }, hit: Object.fromEntries([0, 1, 2, 3].map((i) => [i, [-16, -14, 32, 14]])), keys: [0, 1, 2, 3].map((i) => [3, SPIN(0, { s: [0, -3.4], sp: i * 8.2, ex: 5.6, body: [-15, -14, 30, 14], sk: [[-13, -1, 7, 188, 236, 6, 22, i]], ch: [[-18 - i * 3, 2 + ((i * 5) % 7), i], [-26 + i * 2, 1 + i, i + 1]] })]) },
  rise: { sfx: { 0: 'grind', 1: 'jump', 3: 'squelch' }, keys: [[4, SPIN(1, { s: [0, 8], ex: 5.6, sk: [[0, -1, 8, 200, 340, 8, 20, 1]] })], [6, SPIN(2, { s: [-1, 27], tn: [14, 10, 0] })], [4, SPIN(3, { s: [-3, 21], tn: [18, -6, 2] })], [5, { ft: [-26, 21], fh: 0.7, s: [-5, 14.4], h: [22, 7], hp: 10, nb: 0, ey: 0, e1: [30, 9], e2: [16, 8] }]] },
  // and it does not know where the floor is
  spent: { loop: true, keys: [0, 1, 2, 3].map((i) => [9, WOOZY(i)]) },
  // nobody at home, and every tooth out
  guard: { sfx: { 0: 'clank' }, keys: [[3, TUCK], [6, STAR({ ex: 9 })], [14, STAR()], [10, STAR({ sp: 11 })], [5, TUCK]] },
  jolt: { sfx: { 0: 'clang' }, keys: [[4, STAR({ s: [-6, 19], sp: -26, tn: [3, 0, 8], sk: [[12, -20, 7, -70, 60, 6, 17, 1]] })], [5, STAR({ s: [-4, 19], sp: -14, tn: [3, 0, -3], sk: [[13, -20, 4, -60, 40, 13, 22, 3]] })], [4, TUCK]] },
  hurt: { sfx: { 0: 'squeal' }, keys: [[5, { s: [-8, 18], sp: -30, tn: [20, -16, 10], h: [14, 21], hp: -46, jw: 1, ey: 0, ft: [-24, 12], e1: [150, 9], e2: [130, 9], nb: 4 }], [6, { s: [-4, 16], sp: 8, tn: [20, 6, 2], h: [21, 8], hp: 26, jw: 0.5, ey: 0, e1: [50, 8], e2: [30, 8] }]] },
  // the shell comes off it, comes down on its edge, thinks, and lies down
  death: { sfx: { 0: 'squeal', 2: 'clang', 4: 'clank', 5: 'thud' }, keys: [[6, { s: [-8, 19], sp: -30, tn: [20, -18, 10], h: [13, 22], hp: -50, jw: 1, ey: 0, ft: [-24, 12], e1: [150, 9], e2: [130, 9], nb: 4 }], [6, { s: [-15, 30], sp: -70, tn: [20, -20, 20], h: [19, 16], hp: -10, jw: 0.8, ey: 0, ft: [-22, 14], e1: [110, 10], e2: [80, 9] }], [6, FLAT({ s: [-20, 17], sp: -120, tn: [20, 0, 14], h: [24, 8], ft: [-20, 17], e1: [70, 9], e2: [50, 9], jw: 0.6 })], [6, FLAT({ s: [-19, 16.6], sp: -100, tn: [20, 0, 34] })], [5, FLAT({ s: [-16, 13], sp: -100, tn: [18, 0, 56] })], [5, FLAT({ s: [-13, 7.6], sp: -100, tn: [16, 0, 78], ch: [[-34, 3, 0], [10, 4, 1]] })], [40, FLAT({ s: [-13, 8], sp: -100, tn: [16, 0, 72] })]] },
};
export const bakeKind = (only) => bakeTable(K, paint, casts(TABLE), only);
void E;
