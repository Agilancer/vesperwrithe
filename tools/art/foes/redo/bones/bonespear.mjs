// The Pike Ossuant, remade: a pikeman of some old guard, still on parade. A red crest over a bare skull, a red cape and a rag of
// red at his hip worn to ribbons, and an ash pike half as long again as he is tall.
import { BONE, DIM, B, cage, plate, pelvis, spine, legOn, armOn, skulls, hands, rig, lay, face, stamp, tube, rag, strand, shape, puff, onFloor, bodyBox, finish, add, sub, dir, len, lerp, clamp, R, INK, PAL, at, down, mk, key, bakeClips, lay0, heaped, between, loose, quarter } from './_skeleton.mjs';
import { k, stride, springs, sweep } from '../thieves/_thieves.mjs';
export const K = { w: 7, h: 50 };
const { PHOBOS: PH, ENV, HERO } = PAL, RED = PH.blood, WOOD = ENV.wood, STEEL = HERO.steel;
const HEAD = skulls(), HAND = hands(), FHAND = hands(DIM);
export const IDLE = { hip: [-1, 26.6], lean: 7, curl: 9, head: 'level', an: [4, 24], af: [16, 27.6], fn: [4, 0, 0], ff: [-9, 0, 0], tw: 0, sway: 0, pike: 86, grip: 21, tails: [[-34, -30, -24, -18, -12], [-22, -20, -16, -10, -6], [-6, -6, -4, -2, 0]] };
export const TELL = { hip: [-6, 23.4], lean: -4, curl: 14, head: 'down', an: [-13, 29], af: [7, 31], fn: [9, 0, 0], ff: [-13, 0, 0], tw: -1.4, pike: 88, tails: [[-46, -40, -30, -20, -12], [-32, -28, -20, -12, -6], [-16, -14, -10, -4, 0]] };
export const POSES = { IDLE, TELL };
const LONG = 58, HEADL = 14;   // px of ash, and of the steel on it
function pike(L, w, a, grip) {
  const u = dir(a), v = [u[1], -u[0]], b = add(w, u, -grip), h = add(w, u, LONG - grip);
  tube(L, b, h, [[0, 1.3, 1.3], [1, 1.1, 1.1]], WOOD, 4, { cap0: 1, cap1: 0, mark: ({ p }) => (p < 3 ? [STEEL, 1] : Math.floor(p) % 13 === 6 ? -1 : 0) });
  tube(L, add(h, u, -2), add(h, u, 3), [[0, 1.7, 1.7], [1, 1.5, 1.5]], STEEL, 2, { cap0: 0, cap1: 0 });
  L.poly([add(h, u, 2), add(add(h, u, 5), v, 3.2), add(h, u, 14), add(add(h, u, 5), v, -3.2)], STEEL[3]); L.poly([add(h, u, 2), add(h, u, 14), add(add(h, u, 5), v, v[1] > 0 ? 3.2 : -3.2)], STEEL[1]);
  const c = add(h, u, 3), t = add(h, u, 12); L.line(R(c[0]), Math.floor(c[1]), R(t[0]), Math.floor(t[1]), STEEL[4]);
}
// the crest rides the skull however it is nodded or turned over: q quarter turns, clockwise
const NOD = { level: 0, down: 3, up: -3, bow: 5.4, out: 0, shut: -3, slump: 5.4 };
const crest = (st, head, at, q = 0, sway = 0) => lay(st, (L) => {
  const n = NOD[head], c = (x, y) => { let d = [x + 1 + (y / 14) * n, -y + (x / 14) * n * 0.7]; for (let i = 0; i < q; i++) d = [-d[1], d[0]]; return add(at, d); };
  shape(L, c, [[-6.2, 5.4], [-9.4, 7, 1], [-10, 11], [-8, 15.4], [-3.6, 18.6], [2, 20], [8 + sway, 21.4, 1], [6.4, 17.4], [3, 15.4], [-1, 14.4], [-4.4, 11.6]], RED, 3, { planes: [[2, [[-11, 5], [-6, 5], [-4, 11.6], [0, 14.6], [8, 17.6], [8, 16], [-1, 12], [-5, 4]]], [4, [[-10.6, 11], [-8, 16.4], [-3, 19.6], [9, 22.4], [8, 20], [-2, 17.6], [-7.4, 12.6]]]], lines: [[1, [[-8, 9.6], [-5.6, 9.4]]], [1, [[-7, 13.6], [-4.6, 11.8]]], [1, [[-3.6, 17], [-2.2, 14.2]]], [1, [[1, 18.6], [1.4, 15.2]]]], top: 1, under: 0, back: -1 });
  for (const [x, y] of [[-6, 6], [-5.4, 8], [-4.8, 9.6], [-3.8, 11.2], [-2.4, 12.4], [-0.8, 13.2], [1, 13.8], [2.6, 14]]) { const e = c(x, y); L.rect(R(e[0]) - 1, Math.floor(e[1]), 2, 1, ENV.gold[3]); } }, { sep: INK });
const dusty = (L, p, ox, oy) => { if (p.dust) for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, [ENV.stone[4], ENV.stone[5], ENV.stone[6]]); }, SM = HERO.smear;
// the air behind the point driven straight: two thin lines, one over the shaft and one under; and round after it when it is swung
const driven = (n) => (L, tip, p) => { const u = dir(p.pike), v = [u[1], -u[0]]; for (const [d, b, e] of [[4, 6, n], [-4, 14, n + 5]]) for (let s = b; s < e; s++) { const q = add(add(tip, u, -s), v, d), t = (s - b) / (e - b); L.px(Math.floor(q[0]), Math.floor(q[1]), SM[t < 0.4 ? 3 : t < 0.75 ? 2 : 1]); } };
const swung = (n) => (L, tip, p) => { const u = dir(p.pike), r = LONG - p.grip + HEADL - 1, c = add(tip, u, -r); for (const [d, k, gap] of [[0, 1, 5], [-1, 0.6, 5], [-9, 0.7, 7]]) for (let a = gap; a < n * k; a += 0.5) { const q = add(c, dir(p.pike + a), r + d); L.px(Math.floor(q[0]), Math.floor(q[1]), SM[a < n * k * 0.35 ? 3 : a < n * k * 0.7 ? 2 : 1]); } };
// both his fists are on it: the far one is slid to the nearest place on the shaft
const held = (p) => { const u = dir(p.pike), w = [p.an[0] + 1, p.an[1]], s = clamp((p.af[0] - w[0]) * u[0] - (p.af[1] - w[1]) * u[1], 7, 15); return { ...p, af: [w[0] + u[0] * s - 1, w[1] - u[1] * s] }; };
export function paint(st, f, pose) {
  const p = held({ ...IDLE, ...pose }), P = st.P, g = rig(p, P), { m, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, t = p.tails;
  if (p.fall !== undefined) return inPieces(st, p, g, P);
  const tail = (root, angs, l, w, folds, ends) => lay(st, (L) => { const q = onFloor(st, strand(root, angs, l)); rag(L, q, q.map((_, i) => w * [0.6, 0.95, 1.1, 1, 0.8, 0.5][i]), RED, folds, ends); }, { sep: INK });
  tail(add(g.nape, [-0.6, 1]), t[0], 5.4, 3.4, '1223', [0.8, 1, 0.86, 0.7]); tail(add(g.nape, [1.6, 1]), t[1], 6, 3.8, '12343', [0.78, 0.96, 1, 0.84, 0.92]);
  lay(st, (L) => { armOn(L, aF, DIM); }, { sep: INK });
  lay(st, (L) => legOn(L, g.lF, DIM), { sep: INK });
  lay(st, (L) => { spine(L, m, 2, 9); pelvis(L, m); }, { sep: INK });
  lay(st, (L) => legOn(L, g.lN), { sep: INK });
  // the rag of red at his hip
  tail(m(-2.4, 4), t[2].map((a) => a * 0.6 - 3), 3.2, 3.6, '12232', [0.74, 1, 0.84, 0.94, 0.7]); tail(m(3.2, 4), t[2].map((a) => a * 0.3 + 6), 2.8, 2.6, '2334', [0.9, 0.72, 1, 0.8]);
  lay(st, (L) => { shape(L, m, [[-5.6, 5.4, 1], [5.4, 4.8, 1], [5.4, 2.6, 1], [-5.6, 3, 1]], PH.leather, 3, { sharp: 1, top: 1, under: -1, back: -1 }); const q = m(1.6, 4.2); L.rect(R(q[0]) - 1, R(q[1]) - 1, 3, 3, ENV.gold[3]); L.px(R(q[0]), R(q[1]), PH.leather[0]); }, { sep: INK });
  lay(st, (L) => { spine(L, m, 17, 21, -0.6); cage(L, m); }, { sep: INK });
  if (p.hq) lay(st, (L) => stamp(L, quarter(HEAD[p.head], p.hq), g.nk), { sep: INK }); else face(st, HEAD[p.head], g.nk, { sep: INK });
  // the crest: a brush of dyed horsehair set in a brass comb along the crown
  crest(st, p.head, g.nk, 0, p.sway);
  // the pike through both fists
  const w = add(aN.wr, [1, 0]);
  lay(st, (L) => pike(L, w, p.pike, p.grip), { sep: INK });
  lay(st, (L) => stamp(L, FHAND.grip, aF.wr), { sep: INK });
  // the cape drawn round his neck and pinned; the near arm; the plate of bone over its joint
  lay(st, (L) => { shape(L, m, [[-6.8, 16], [-6, 19.6], [-1.6, 21.6], [3.4, 20.2], [4.4, 18.2], [1.4, 17.2], [-2.4, 16.4], [-4.8, 14.6]], RED, 3, { planes: [[2, [[-9, 21], [-4, 21], [-4, 13], [-9, 13]]]], lines: [[1, [[-2, 20], [-3.6, 16]]], [1, [[1.6, 19.6], [-0.4, 17]]]], top: 1, under: -1, back: -1 }); const q = m(3.4, 18.8); L.rect(R(q[0]) - 1, R(q[1]) - 1, 3, 3, ENV.gold[3]); L.px(R(q[0]) - 1, R(q[1]) - 1, ENV.gold[4]); }, { sep: INK });
  lay(st, (L) => armOn(L, aN), { sep: INK });
  lay(st, (L) => plate(L, add(aN.sh, [-0.6, 0]), g.tilt + (p.pl || 0)), { sep: INK });
  lay(st, (L) => stamp(L, HAND.grip, aN.wr), { sep: INK });
  const tip = add(w, dir(p.pike), LONG - p.grip + HEADL - 1);
  return finish(st, { foot: 60, bright: 99, body: bodyBox(K, st, g.nk, HEAD[p.head]), keep: (c) => STEEL.slice(2).includes(c) || BONE.slice(4).includes(c), hold: (c) => BONE.includes(c), tip: [R(tip[0] - ox), R(tip[1] - oy)], air: p.air || p.dust ? (L) => { if (p.air) p.air(L, tip, p, ox, oy); dusty(L, p, ox, oy); } : 0 });
}
// ---- come apart on his knees: his bones on his own red cape, the skull rolled out in front, the pike beside him
const DOWN = { tF: [-15, 3, 84], sF: [-25, 2.6, 96], fF: [-34, 4, 24], tN: [-10, 3, 98], sN: [-21, 4, 80], fN: [-30, 5, -20], pel: [-6, 6, -62], cage: [4, 8.4, 74], uF: [13, 3, 72], wF: [23, 2.6, 96], hF: [29, 2.4, 88], uN: [9, 4.6, 98], wN: [18, 3, 82], hN: [25, 3, 100], head: [31, 6, 0, 1], plate: [-1, 11, 40] };
const ORDER = ['cape', 'uF', 'wF', 'hF', 'tF', 'sF', 'fF', 'pel', 'tN', 'sN', 'fN', 'cage', 'rag', 'plate', 'uN', 'wN', 'hN', 'pike', 'head'];
function inPieces(st, p, g, P) {
  const { ox, oy } = st.frame, A = { ...lay0(g, 90, 90), plate: { c: add(g.aN.sh, [-0.6, 0]), a: g.tilt, l: 0, q: 0 } }, T = between(A, heaped(P, DOWN), p.fall, { head: 0.1, cage: 0.1, plate: 0.05 }, 1.9), u = p.fall, w0 = add(g.aN.wr, [1, 0]), w1 = P([-8, -1.6]);
  if (p.lift) for (const [n, [x, y, a]] of Object.entries(p.lift)) if (T[n]) { T[n].c = add(T[n].c, [x, -y]); T[n].a += a || 0; }
  const w = [lerp(w0[0], w1[0], u), lerp(w0[1], w1[1], Math.pow(u, 1.9))], a = lerp(p.pike, 90 - (p.bounce || 0), Math.pow(u, 1.4)), pin = clamp((u - 0.2) / 0.8);
  loose(st, T, ORDER, HEAD, p.head, {
    cape: () => lay(st, (L) => { const h = lerp(24, 9, pin), x0 = lerp(-12, -30, pin), x1 = lerp(0, 16, pin), f = (x, y) => [ox + x, oy - y]; shape(L, f, [[x0, 0, 1], [x0 - 3, 1.6], [lerp(x0, x1, 0.3), h * 0.66], [lerp(x0, x1, 0.62), h], [x1, h * 0.7], [x1 + 4, 0, 1]], RED, 2, { planes: [[3, [[lerp(x0, x1, 0.3), h * 0.8], [lerp(x0, x1, 0.6), h + 1], [x1 + 1, h * 0.7], [x1 - 2, h * 0.3], [lerp(x0, x1, 0.4), h * 0.3]]]], lines: [[1, [[lerp(x0, x1, 0.4), h * 0.7], [lerp(x0, x1, 0.2), 0]]], [1, [[lerp(x0, x1, 0.8), h * 0.8], [lerp(x0, x1, 0.75), 0]]]], top: 1, under: -1, back: -1 }); }, { sep: INK }),
    pike: () => lay(st, (L) => pike(L, w, a, lerp(p.grip, 21, u)), { sep: INK }),
    rag: () => lay(st, (L) => { const c = T.pel.c, f = (x, y) => add(c, [x, -y]), d = lerp(9, 5, pin); shape(L, f, [[-6, 1], [-2, 2.4], [5, 1.6], [7, -d * 0.5], [4, -d, 1], [1, -d * 0.7], [-3, -d, 1], [-6, -d * 0.6]], RED, 3, { planes: [[2, [[-8, 3], [-2, 3], [-3, -d - 1], [-8, -d - 1]]]], lines: [[1, [[1, 1], [0.4, -d * 0.7]]]], top: 1, under: -1, back: -1 }); }, { sep: INK }),
    plate: (s) => lay(st, (L) => plate(L, s.c, s.a), { sep: INK }),
    head: (s) => { crest(st, p.head, s.c, s.q); lay(st, (L) => stamp(L, s.q ? quarter(HEAD[p.head], s.q) : HEAD[p.head], s.c), { sep: INK }); },
  });
  return finish(st, { foot: 60, bright: 99, body: [-12, -20, 28, 20], keep: (c) => STEEL.slice(2).includes(c) || BONE.slice(4).includes(c), hold: (c) => BONE.includes(c), tip: [20, -8], air: p.dust ? (L) => dusty(L, p, ox, oy) : 0 });
}
// ---- what he does
const hung = springs(rig, IDLE, [{ at: 'nape', rest: IDLE.tails[0], k: 0.15, g: 0.17, c: 0.24, l: 9, f: -0.4 }, { at: 'nape', rest: IDLE.tails[1], k: 0.14, g: 0.19, c: 0.24, l: 9, f: -0.4 }, { at: 'belt', rest: IDLE.tails[2], k: 0.16, g: 0.2, c: 0.26, l: 10, f: 0 }]);
const HOME = { hip: [7, 22.6], lean: 18, curl: 6, head: 'level', an: [15.6, 27], af: [26, 28], fn: [17, 0, 0], ff: [-14, 0, 32], tw: 1.6, pike: 90 };
const COIL = { hip: [-10, 18], lean: -10, curl: 20, head: 'down', an: [-17, 24], bn: 1, af: [3, 26], bf: 1, fn: [8, 2, -18], ff: [-17, 0, 0], tw: -2, pike: 88 };
const SET = { hip: [-5, 18.6], lean: 16, curl: 14, head: 'up', an: [1, 13.4], af: [6, 22], fn: [7, 0, 0], ff: [-12, 0, 0], tw: 0.4, pike: 156 };
const TALL = { hip: [-4, 28.6], lean: -9, curl: 2, head: 'level', an: [-4, 40], bn: 1, sn: [0.6, 0], af: [3, 54], bf: 1, fn: [5, 0, 0], ff: [-10, 0, 0], tw: -1, pike: 186, grip: 12 };
const FELLED = { hip: [6, 19.6], lean: 30, curl: 14, head: 'down', an: [13.6, 12.6], bn: 1, af: [26, 11], bf: 1, fn: [17, 0, 0], ff: [-13, 0, 30], tw: 1.6, pike: 86, grip: 12 };
const KNEEL = { hip: [-5, 14.6], lean: 6, curl: 12, head: 'down', an: [0, 17], bn: 1, af: [12.6, 27.4], bf: 1, fn: [9, 0, 0], ff: [-19, 0, 74], tw: 0, pike: 129, grip: 21 };
export const TABLE = {
  // on guard: the point goes slowly round
  idle: { loop: 1, keys: hung([k(10, {}), k(8, { hip: [-1, 26.2], curl: 9.6, an: [4, 23.6], af: [16, 27.4], pike: 87 }), k(8, { hip: [-1.2, 26], curl: 10, an: [4.2, 23.4], af: [16, 27.8], pike: 88 }), k(10, { hip: [-1.2, 26.2], curl: 9.6, an: [4.2, 23.8], af: [16.2, 28.2], pike: 88 }), k(7, { hip: [-1, 26.6], an: [4, 24.2], af: [16.2, 28], pike: 87 }), k(7, { hip: [-1, 26.8], an: [4, 24.3] })], true) },
  // he marches as he was drilled, the pike steady
  walk: { loop: 1, speed: 0.5, keys: hung(stride(6, 3, 1.4, -2.2, 1, (j, a, b) => ({ hip: [-0.6 + b * 0.4, 26.2 + [0, -0.8, 0.6, 1.1][j % 4]], lean: 9 + [0, 2, 0, -1.4][j % 4], curl: 8 + a, head: j % 4 === 1 ? 'down' : 'level', tw: -b * 1.6, sway: a, an: [4 - b * 0.8, 24 + a * 0.5], af: [16 - b * 0.6, 28 + a * 0.6], pike: 85 + a * 1.4 })), true) },
  thrust: { tell: [1, 'glint', 14], hit: { 3: [12, -33, 52, 12], 4: [12, -33, 52, 12], 5: [12, -33, 52, 12] }, keys: hung([
    k(5, { hip: [-3, 24.6], lean: 1, curl: 12, head: 'down', an: [-5, 27], af: [12, 29.6], fn: [6, 2, -8], ff: [-11, 0, 0], tw: -0.6, pike: 87 }),
    k(14, TELL), k(3, { hip: [1, 23.6], lean: 6, curl: 10, an: [1, 28], af: [18, 30], fn: [15, 1.4, -10], ff: [-13, 0, 12], tw: 0.4, pike: 89 }),
    k(2, { ...HOME, air: driven(26) }), k(3, { ...HOME, hip: [8, 22.2], an: [16.6, 26.6], af: [27, 27.6], air: driven(15) }), k(7, { ...HOME, hip: [7, 22.6], lean: 16, an: [15, 27], af: [25.4, 28.2] }),
    k(8, { hip: [2, 23.8], lean: 10, curl: 9, an: [8, 26], af: [20, 28.4], fn: [13, 0, 0], ff: [-12, 0, 12], tw: 0.8, pike: 88 }), k(6, { hip: [-0.6, 25.6], an: [4.4, 24.6], af: [16.4, 28], fn: [7, 2.4, -8], ff: [-10, 0, 0] }),
  ]) },
  // right down on his back leg behind it, held; and all the way in
  lunge: { tell: [2, 'glint', 20], hit: { 3: [12, -32, 60, 12], 4: [12, -32, 60, 12], 5: [12, -32, 60, 12] }, go: { 3: 3.1, 4: 2.4, 5: 1 }, ev: { 3: 'swirl' }, keys: hung([
    k(4, { hip: [-3, 23], lean: 4, curl: 12, head: 'down', an: [-2, 25], af: [14, 27.6], fn: [12, 0, 0], ff: [-13, 0, 4], tw: -0.4, pike: 88 }),
    k(6, { ...COIL, hip: [-8, 20], an: [-12, 24.6], af: [7, 27], fn: [9, 3, -10] }), k(20, COIL),
    k(2, { ...HOME, hip: [9, 20], lean: 26, an: [18, 25], sn: [1.4, 0], af: [29, 26], fn: [21, 0, 0], ff: [-16, 0, 40], tw: 2, dust: [[-22, 3.4]], air: driven(30) }), k(3, { ...HOME, hip: [10, 19], lean: 29, an: [20, 24.6], sn: [2, 0], af: [30, 25.6], fn: [22, 0, 0], ff: [-18, 0, 44], tw: 2.4, air: driven(18) }), k(8, { ...HOME, hip: [10, 19], lean: 28, an: [19.4, 24.4], sn: [2, 0], af: [29.6, 25.4], fn: [22, 0, 0], ff: [-18, 0, 44], tw: 2.2 }),
    k(9, { hip: [5, 20.6], lean: 20, curl: 12, head: 'down', an: [11, 23], af: [23, 25], fn: [18, 0, 0], ff: [-13, 0, 24], tw: 1, pike: 88 }), k(6, { hip: [1, 24.4], lean: 11, curl: 10, an: [6, 24], af: [18, 27.4], fn: [10, 2, -8], ff: [-10, 0, 4], tw: 0.4 }),
  ]) },
  // the butt to the floor and the point at the vault; and straight up under a man in the air
  thrustUp: { tell: [1, 'glint', 18], hit: { 2: [0, -96, 36, 60], 3: [0, -96, 36, 60], 4: [0, -96, 36, 60] }, keys: hung([
    k(6, { hip: [-4, 22], lean: 10, curl: 13, an: [3, 18], af: [12, 26], fn: [6, 0, 0], ff: [-11, 0, 0], pike: 128 }), k(18, SET),
    k(2, { hip: [0, 29], lean: 4, curl: -4, head: 'up', an: [8.6, 43], bn: 1, sn: [0.6, 1], af: [13, 53], bf: 1, fn: [7, 0, 24], ff: [-7, 0, 30], tw: 0.8, pike: 157, air: driven(28) }), k(3, { hip: [0.4, 29.6], lean: 4, curl: -6, head: 'up', an: [9, 46], bn: 1, sn: [0.8, 1.6], af: [13, 56], bf: 1, fn: [7, 0, 30], ff: [-7, 0, 36], tw: 1, pike: 157, air: driven(16) }), k(8, { hip: [0, 28.6], lean: 4, curl: -4, head: 'up', an: [8.6, 44], bn: 1, sn: [0.6, 1], af: [12.8, 54], bf: 1, fn: [7, 0, 16], ff: [-7, 0, 20], tw: 0.8, pike: 157 }),
    k(8, { hip: [-1, 26], lean: 6, curl: 5, an: [6, 32], af: [14, 41], fn: [6, 0, 0], ff: [-8, 0, 0], tw: 0.2, pike: 134 }), k(5, { hip: [-1, 26.2], an: [4.4, 26], af: [16, 31], fn: [5, 0, 0], pike: 104 }),
  ]) },
  // the pike stood on end over him like a tree, held; and let fall its whole length before him. Come in under it, or be gone
  fell: { tell: [1, 'heavy', 28], hit: { 4: [16, -58, 44, 46], 5: [18, -24, 50, 23] }, ev: { 3: 'swirl', 5: 'fall' }, keys: hung([
    k(7, { hip: [-3, 25], lean: 0, curl: 8, an: [1, 30], af: [9, 40], fn: [5, 0, 0], ff: [-10, 0, 0], tw: -0.4, pike: 146, grip: 16 }), k(15, TALL), k(13, { ...TALL, hip: [-5, 29.2], lean: -13, an: [-6, 41.4], af: [0, 55.6], fn: [5, 1.4, -14], pike: 193 }),
    k(3, { ...TALL, hip: [0, 27.6], lean: 2, head: 'level', an: [4, 42], af: [12.6, 53], fn: [12, 1, -8], ff: [-10, 0, 14], tw: 0.2, pike: 146 }), k(2, { hip: [4, 24], lean: 18, curl: 9, an: [12, 32], bn: 1, af: [24, 36], bf: 1, fn: [16, 0, 0], ff: [-12, 0, 24], tw: 1, pike: 112, grip: 12, air: swung(58) }), k(4, { ...FELLED, dust: [[66, 4], [54, 2.6]], air: swung(40) }),
    k(16, { ...FELLED, hip: [5, 19], lean: 33 }), k(9, { ...FELLED, hip: [2, 21], lean: 24, an: [9, 16], af: [21, 17.4], ff: [-12, 0, 16], fn: [14, 0, 0], tw: 1, pike: 84, grip: 15 }), k(7, { hip: [-0.6, 25], lean: 11, curl: 10, an: [4, 21], af: [16, 24], fn: [8, 2, -8], ff: [-10, 0, 0], grip: 19 }),
  ]) },
  // down on one knee with the butt in the floor behind him and the shaft across all of him
  guard: { keys: hung([k(5, { hip: [-3, 21], lean: 8, curl: 11, an: [3, 21], af: [14, 28], fn: [7, 0, 0], ff: [-14, 0, 30], pike: 112 }), k(20, KNEEL), k(18, { ...KNEEL, hip: [-5.4, 14.2], an: [-0.4, 16.6], af: [12.2, 27] }), k(7, { hip: [-2, 22.4], lean: 8, curl: 10, an: [3, 22], af: [15, 27.6], fn: [6, 0, 0], ff: [-11, 0, 16], pike: 98 })]) },
  jolt: { keys: hung([k(3, { ...KNEEL, hip: [-9, 15], lean: -4, head: 'shut', an: [-4, 18.4], af: [8, 29.4], fn: [7, 1, -10], pike: 131 }), k(5, { ...KNEEL, hip: [-7.6, 14.6], lean: 1, an: [-2.4, 17.6], af: [10, 28.4], pike: 130 }), k(6, { ...KNEEL, hip: [-6, 14.8] })]) },
  hurt: { keys: hung([k(3, { hip: [-6, 25.6], lean: -14, curl: -4, head: 'shut', an: [0, 31], af: [12, 38], fn: [2, 3, -16], ff: [-13, 0, 0], tw: -1.4, pike: 108 }), k(6, { hip: [-6, 23.4], lean: 8, curl: 15, head: 'slump', an: [1, 21], af: [13, 25], fn: [0, 0, 0], ff: [-13, 0, 0], tw: 0.4, pike: 82 }), k(6, { hip: [-3, 25], lean: 8, curl: 12, head: 'down', an: [3, 23], af: [15, 26.8], fn: [2, 0, 0], ff: [-11, 0, 0], pike: 84 })]) },
  jump: { keys: hung([k(6, { hip: [-2, 19.6], lean: 22, curl: 16, head: 'down', an: [5, 17], af: [17, 20], fn: [4, 0, 0], ff: [-10, 0, 16] }), k(6, { hip: [-1, 31], lean: 2, curl: 2, head: 'up', an: [3, 34], af: [14, 41], fn: [3, 10, 20], ff: [-10, 4, 46], pike: 104 }), k(6, { hip: [-1, 31], lean: 6, curl: 8, head: 'down', an: [4, 34], af: [16, 37], fn: [6, 7, -8], ff: [-8, 10, 12], pike: 84 })]) },
  land: { keys: hung([k(4, { hip: [-2, 18], lean: 26, curl: 18, head: 'down', an: [5, 14], af: [17, 17], fn: [5, 0, 0], ff: [-11, 0, 20], dust: [[-20, 3], [20, 3]] }), k(6, { hip: [-1.4, 23.4], lean: 13, curl: 13, an: [4, 20], af: [16, 23.6], pike: 85 })]) },
  // to his knees on his own pike, his head goes down, and what held him together lets go
  death: { ev: { 1: 'knees', 6: 'thud' }, keys: [...hung([
    k(4, { hip: [-6, 25.6], lean: -14, curl: -4, head: 'shut', an: [0, 31], af: [12, 38], fn: [2, 3, -16], ff: [-13, 0, 0], tw: -1.4, pike: 108 }),
    k(6, { hip: [-6, 14.4], lean: 8, curl: 10, head: 'down', an: [9, 26], af: [10, 36], fn: [-8, 0, 70], ff: [-17, 0, 74], pike: 178, grip: 25, dust: [[-16, 3], [10, 3]] }),
    k(11, { hip: [-6, 14], lean: 13, curl: 14, head: 'bow', an: [9.4, 26], af: [10.4, 35.4], fn: [-8, 0, 70], ff: [-17, 0, 74], pike: 178, grip: 25 }),
    k(7, { hip: [-6, 13.6], lean: 17, curl: 20, head: 'slump', an: [9.6, 24], af: [10.6, 33], fn: [-8, 0, 70], ff: [-17, 0, 74], pike: 176, grip: 23 })]),
    ...[[4, 0.3], [4, 0.68], [5, 1, { lift: { head: [-1, 2.4, 0], cage: [0, 1.4, -6], hF: [1, 1.6, 10], sN: [-1, 1.6, 8], uN: [0, 1.6, -8] }, bounce: -3, dust: [[-26, 3.6], [32, 4]] }], [40, 1]].map(([d, fall, o]) => k(d, { hip: [-6, 13.6], lean: 17, curl: 20, head: 'out', an: [9.6, 24], af: [10.6, 33], fn: [-8, 0, 70], ff: [-17, 0, 74], pike: 176, grip: 23, fall, ...o }))] },
};
TABLE.back = { loop: 1, keys: [4, 3, 2, 1, 0, 7, 6, 5].map((j) => ({ dur: 4, p: { ...TABLE.walk.keys[j].p, lean: 3 } })) };
for (const c of Object.values(TABLE)) if (c.tell && !c.tell[3]) { const p = { ...IDLE, ...c.keys[c.tell[0]].p }, q = add(add(rig(p).aN.wr, [1, 0]), dir(p.pike), LONG - p.grip + HEADL - 4); c.tell = [...c.tell.slice(0, 3), [R(q[0]), R(q[1]), 1, 1]]; }
export const bakeKind = () => ({ clips: bakeClips(K, paint, TABLE) });
