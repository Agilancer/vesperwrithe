// The Gallows Shade: a hooded spirit that walks the air at a man's height. A dark cowl with one pale slit of an eye in it, the
// roll of its mantle, a dark cape down its back, a pale coat whose skirts go to blue mist where his legs should be; the rope
// still round its neck, its big knot under the ear and the cut end standing up over the shoulder; and in its near hand the
// noose, which it swings and throws. Cape, cut end, noose and mist are springs run between the keys (whip): they lag what
// carries them and settle after it. The mist is a clean shape in three hard-edged tones, outlined in its own dark blue.
import { lay, face, bodyOf, shape, tube, armTo, finish, bakeClips, mk, stamp, add, sub, dir, len, clamp, R, INK, PAL, Img, LEATHER } from '../rogues/_men.mjs';
import { stage } from '../_kit.mjs';
import { whip, strand } from '../servants/_springs.mjs';
export const K = { w: 8, h: 52 };
const { PHOBOS: PH, FOES_DEAD: FD, ENV } = PAL, { hypot, min, max, sin, cos, PI, floor, ceil } = Math, S = (t) => sin(t * 2 * PI);
export const RAG = [...PH.rag, PH.ash[5]], COAT = PH.bone, ROPE = FD.hemp, MIST = FD.boneAsh, EYE = [FD.hemp[5], ENV.moon[3]];
const B = { UA: 9.8, FA: 10 };
// ---- the cowl, drawn at each tilt: the hood's mouth is black, its lit edge runs from the brow to the chin
const HP = { 0: RAG[0], 1: RAG[1], 2: RAG[2], 3: RAG[3], 4: RAG[4], 5: RAG[5], 6: RAG[6], k: PH.black[0], e: EYE[1], y: EYE[0] };
export const HOOD = {
  level: mk(`
    .243.........
    245433321....
    .235544432...
    .1344554332..
    12334334554..
    122455332343.
    1223434432233
    1233223210001
    12243210kkeee
    1223210keekk0
    11221100k0001
    .1122332110..
    ..1123443321.
    ...11222211..`, HP, [5, 13]),
  back: mk(`
    243..........
    1454332......
    .24555443....
    1233443343...
    22454332234..
    223433443233.
    122344322100.
    122343210kkee
    12234210keek1
    122321000k001
    .1122332110..
    ..112344332..
    ...1122221...`, HP, [5, 12]),
  // bowed on its breast, the slit of it gone dim
  bowed: mk(`
    .....12221...
    ...12455432..
    ..1344332343.
    .124433445432
    1234455433343
    1234433455433
    1223344332332
    1122332210001
    .11222100kk0.
    ..11210kyyk..
    ...1110000...`, HP, [5, 10]),
  // from the front, as it turns
  front: mk(`
    .....121.....
    ....23432....
    ...2455432...
    .12345554321.
    1234544454321
    1235433345321
    1233210123321
    123210kk01232
    12310eeeee032
    1221kkkkk0122
    .112000002110
    ..1122332211.
    ....112211...`, HP, [6, 12]),
  // empty, lying as cloth lies: its mouth a slit, the peak of it fallen over behind
  flat: mk(`
    .......1221....
    ..122334433210.
    .23444332223321
    1233322334433221
    12210kkkkkkk0112
    .1112221111222..`, HP, [8, 5]),
};
// ---- hands: long, grey, the fingers half curled
const GP = { 1: COAT[0], 2: COAT[1], 3: COAT[2], 4: COAT[3], 5: COAT[4], k: INK };
export const HAND = {
  // slack at his side, the long fingers hanging
  slack: mk(`
    ..343...
    .23443..
    .234443.
    .2344343
    .1k43k43
    ..1k43k4
    ...1k4.3
    ....2.3.`, GP, [3, 0]),
  // shut on the rope, held out before him
  hold: mk(`
    ..2344..
    .234554.
    23444545
    .2443434
    ..232323`, GP, [1, 2]),
  // up, shut on the rope over his head
  up: mk(`
    .4.4.4..
    34k4k45.
    2434344.
    2344443.
    .23333..
    ..233...`, GP, [3, 5]),
  // out at him, the fingers spread
  spread: mk(`
    .......45.
    ......44..
    .334.44.45
    2344444444
    23444443..
    .23444344.
    ..233..344
    ...34....3`, GP, [1, 4]),
};
// ---- rope: laid in three strands, so a dark lay crosses it slantwise at every turn; w its thickness
export function rope(L, pts, w, o = {}) {
  if (w < 1.7) {   // a thin one is two px through, whichever way it runs: the one to the light, the one under it
    let r0 = o.phase || 0; const M = new Map(); for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], n = len(sub(b, a)) || 1e-6, flat = Math.abs(b[0] - a[0]) >= Math.abs(b[1] - a[1]); for (let s = 0; s <= n; s += 0.4) { const x = floor(a[0] + ((b[0] - a[0]) * s) / n), y = floor(a[1] + ((b[1] - a[1]) * s) / n), tw = (((r0 + s) / 3.6) % 1 + 1) % 1; for (const k of [0, 1]) { const X = x + (flat ? 0 : k), Y = y + (flat ? k : 0), id = Y * L.w + X; if (!M.has(id) || k === 0) M.set(id, [X, Y, k ? (tw < 0.4 ? 2 : 3) : tw > 0.62 ? 4 : 5]); } } r0 += n; }
    for (const [x, y, t] of M.values()) L.px(x, y, ROPE[t]); return;
  }
  const h = w / 2 - 0.05; let s0 = o.phase || 0; const M = new Map();
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], d = sub(b, a), n = len(d) || 1e-6, u = [d[0] / n, d[1] / n], v = [-u[1], u[0]], lit = v[1] < 0 || (v[1] === 0 && v[0] < 0) ? 1 : -1;
    for (let s = 0; s <= n; s += 0.25) for (let t = -h; t <= h; t += 0.25) { const x = floor(a[0] + u[0] * s + v[0] * t), y = floor(a[1] + u[1] * s + v[1] * t), k = (t * lit) / h, tw = ((((s0 + s + t * lit * 1.1) / (o.lay || 3.4)) % 1) + 1) % 1; M.set(y * L.w + x, [x, y, clamp((o.i ?? 3) + (k > 0.1 ? 1 : k < -0.5 ? -1 : 0) + (tw < 0.3 ? -1 : 0) + (o.lift || 0), 1, 5)]); } s0 += n; }
  for (const [x, y, t] of M.values()) L.px(x, y, ROPE[t]);
}
const spline = (p, n = 5) => { const o = []; for (let i = 0; i + 1 < p.length; i++) { const a = p[max(0, i - 1)], b = p[i], c = p[i + 1], d = p[min(p.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const t = k / n; o.push([0, 1].map((z) => 0.5 * (2 * b[z] + (c[z] - a[z]) * t + (2 * a[z] - 5 * b[z] + 4 * c[z] - d[z]) * t * t + (3 * b[z] - a[z] - 3 * c[z] + d[z]) * t * t * t))); } } o.push(p[p.length - 1]); return o; };
// the noose's loop, seen a little aslant: a drop, its eye at `a`, hanging along `ang` (rig degrees)
export const loopOf = (a, ang, l, w) => { const u = dir(ang), v = [u[1], -u[0]], o = []; for (let k = 0; k <= 22; k++) { const t = (k / 22) * 2 * PI, s = (1 - cos(t)) / 2, r = sin(t) * (0.55 + 0.45 * s); o.push([a[0] + u[0] * l * s + v[0] * w * r, a[1] + u[1] * l * s + v[1] * w * r]); } return o; };
export const ring = (c, rx, ry, tilt) => { const u = dir(90 + tilt), v = [-u[1], u[0]], o = []; for (let k = 0; k <= 28; k++) { const t = (k / 28) * 2 * PI; o.push([c[0] + u[0] * rx * cos(t) + v[0] * ry * sin(t), c[1] + u[1] * rx * cos(t) + v[1] * ry * sin(t)]); } return o; };
// ---- the cape: strands of whipped cloth from the shoulders; what lies between two of them is one fold of it, lit or not by
// the way it turns, torn at the foot
export function cape(L, strands, tones, cuts, M = RAG) {
  const Q = strands.map((q) => spline(q, 6)), pt = (q, v) => { const k = clamp(v, 0, 1) * (q.length - 1), i = min(q.length - 2, floor(k)), f = k - i; return [q[i][0] + (q[i + 1][0] - q[i][0]) * f, q[i][1] + (q[i + 1][1] - q[i][1]) * f]; };
  for (let i = 0; i + 1 < Q.length; i++) { const [a, b, c] = cuts[i % cuts.length], T = tones[i % tones.length];
    for (let u = 0; u <= 1; u += 0.04) { const e = u < c ? a + (b - a) * (u / c) : b + ((cuts[(i + 1) % cuts.length][0]) - b) * ((u - c) / (1 - c)); for (let v = 0; v <= e; v += 0.008) { const p = pt(Q[i], v), q = pt(Q[i + 1], v), x = floor(p[0] + (q[0] - p[0]) * u), y = floor(p[1] + (q[1] - p[1]) * u); L.px(x, y, M[clamp(T[u < 0.34 ? 0 : u < 0.72 ? 1 : 2] - (v < 0.16 ? 1 : 0), 0, 6)]); } } }
}
// ---- mist: tapering limbs of it, melted into one another; each tone a smaller shape within the last
const smin = (a, b, k) => { const h = clamp(0.5 + (0.5 * (b - a)) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h); };
export function mist(L, limbs, layers) {
  const all = limbs.flatMap((l) => l.p), x0 = floor(min(...all.map((q) => q[0])) - 9), x1 = ceil(max(...all.map((q) => q[0])) + 9), y0 = floor(min(...all.map((q) => q[1])) - 9), y1 = ceil(max(...all.map((q) => q[1])) + 9);
  for (const [c, cut, reach, sx, sy] of layers) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { let d = 99; const X = x + 0.5 - sx, Y = y + 0.5 - sy;
    for (const l of limbs) { const n = (l.p.length - 1) * reach; let b = 99; for (let i = 0; i < l.p.length - 1 && i < n; i++) { const a = l.p[i], q = l.p[i + 1], f = min(1, n - i), ux = (q[0] - a[0]) * f, uy = (q[1] - a[1]) * f, u = clamp(((X - a[0]) * ux + (Y - a[1]) * uy) / (ux * ux + uy * uy || 1), 0, 1), s = (i + u * f) / n, k = s * (l.w.length - 1), j = min(l.w.length - 2, floor(k)), w = l.w[j] + (l.w[j + 1] - l.w[j]) * (k - j); b = min(b, hypot(X - a[0] - ux * u, Y - a[1] - uy * u) - max(0.3, w - cut)); } d = smin(d, b, 1.6); }
    if (d < 0) L.px(x, y, c); }
}
// ---- the whole of him. p: { hip [x, height], lean, curl, hood, hx, hy, an / af [x, height] the hands, hn / hf which hand,
//      sp the springs' angles, loop 'hang' | { c, rx, ry, tilt } (whirled over his head) | null, tw (shoulders turned) }
export const IDLE = { hip: [0, 25], lean: 1, curl: 2, hood: 'level', hx: 0, hy: 0, an: [-2.6, 18.6], af: [15, 23.2], hn: 'slack', hf: 'hold', loop: 'hang', tw: 0 };
export function rig(p, P = (q) => q) {
  const m = bodyOf(P, p), SN = m(-3.6 + p.tw, 12 - (p.sl || 0)), SF = m(4 - p.tw, 12.4);
  const aN = armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn ?? 1), aF = armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf ?? 1);
  return { m, SN, SF, aN, aF, knot: m(-5, 17), hipW: m(0, 0) };
}
const CAPE = [[-7.6, 13.4], [-7, 14], [-5, 14], [-2.6, 13], [0, 12], [2.4, 11]], CUT = [[0.98, 0.86, 0.5], [0.94, 1, 0.4], [0.9, 0.8, 0.6], [0.97, 0.9, 0.5], [0.86, 0.8, 0.5], [0.8, 0.8, 0.5]], FOLD = [[2, 3, 4], [4, 3, 1], [2, 4, 3], [2, 1, 1], [2, 1, 1]];
// the cape held out across it: it falls straight from the shoulder and from the fist, widest at the hem. Three broad folds fan
// out from the fist, each lit on its crest and dark in the crease behind it; five points along the hem; its pale lining shows down the leading edge
const VEIL = [0, 0.56, 0.82, 1];
function veil(L, strands) {
  const Q = strands.map((q) => spline(q, 6)), at = (q, v) => { const k = clamp(v, 0, 1) * (q.length - 1), i = min(q.length - 2, floor(k)), f = k - i; return [q[i][0] + (q[i + 1][0] - q[i][0]) * f, q[i][1] + (q[i + 1][1] - q[i][1]) * f]; };
  const hem = (i, u) => 1 - (i === 0 ? 0.13 * Math.abs(sin(2 * PI * u)) : 0.12 * sin(PI * u)), BODY = [3, 4, 3], CREST = [4, 5, 5];
  for (let i = 0; i < 3; i++) for (let u = 0; u <= 1; u += 0.02) for (let v = 0, e = hem(i, u); v <= e; v += 0.008) { const p = at(Q[i], v), q = at(Q[i + 1], v), x = floor(p[0] + (q[0] - p[0]) * u), y = floor(p[1] + (q[1] - p[1]) * u), w = Math.abs(q[0] - p[0]) || 1; L.px(x, y, RAG[clamp((u * w < 2 ? 1 : u * w < 4.4 && i ? CREST[i] : i === 0 && u * w > 3 && u * w < 6 ? CREST[0] : (1 - u) * w < 2.2 && i < 2 ? BODY[i] - 1 : BODY[i]) - (v < 0.1 ? 1 : 0), 0, 6)]); }
  for (let v = 0.06; v <= 1; v += 0.008) { const p = at(Q[3], v), x = floor(p[0]), y = floor(p[1]); L.px(x, y, COAT[v > 0.8 ? 2 : 3]); L.px(x - 1, y, COAT[v > 0.7 ? 1 : 2]); }
}
const veilAt = (g, v) => { const a = g.m(-8.4, 14), b = add(g.aN.wr, [1.6, -1]); return [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v - sin(v * PI) * 1.6]; };
export function paint(st, f, pose) {
  if (pose.heap) return heap(st, f, pose);
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, aN, aF } = g, sp = p.sp, ox = st.frame.ox, oy = st.frame.oy;
  // the cape, behind everything
  lay(st, (L) => cape(L, CAPE.map((c, i) => strand(m(c[0], c[1]), sp['cape' + i], [6.4, 6.2, 6, 5.6, 5.2, 4.8][i])), FOLD, CUT));
  // the far arm holds the noose: the sleeve gone into shadow, its cuff torn
  const TH = [0.5, 0.86, 0.985];
  const sleeve = (L, a, i, d) => { tube(L, a.sh, a.el, [[0, 3 - d, 3 - d], [0.5, 2.9 - d, 2.7 - d], [1, 2.4 - d, 2.4 - d]], COAT, i, { cap0: 2, cap1: 2, th: TH, map: ['....', '..-.', '-...', '..-.'] }); tube(L, a.el, a.wr, [[0, 2.4 - d, 2.3 - d], [0.5, 2.3 - d, 2.1 - d], [0.86, 2.9 - d, 2.7 - d], [1, 3.1 - d, 2.7 - d]], COAT, i, { cap0: 2, cap1: 0, th: TH, map: ['-...', '..-.', '.-..', '..-.', '-.-.'] }); };
  const noose = () => {
    if (p.loop === 'coil') { const a = add(aF.wr, [2, 1]); lay(st, (L) => { rope(L, loopOf(a, 8, 8, 3.4), 1.4, { i: 4 }); rope(L, loopOf(add(a, [1, 0]), -16, 5.6, 2.6), 1.4, { i: 3 }); }, { sep: INK }); }
    else if (p.loop === 'hang') { const q = strand(add(aF.wr, [1.5, 0]), sp.noose, 3.5), a = q[q.length - 1], d = sp.noose[sp.noose.length - 1]; lay(st, (L) => { rope(L, q, 1.3, { i: 4 }); rope(L, loopOf(a, d, 11, 4.8), 1.4, { i: 4 }); tube(L, add(a, dir(d), -2.4), add(a, dir(d), 1.4), [[0, 1.5, 1.5], [1, 1.8, 1.8]], ROPE, 4, { cap0: 0.6, cap1: 0.6, mark: ({ p: s }) => (floor(s / 1.2) % 2 ? -1 : 0) }); }, { sep: INK }); }
    else if (p.loop) { const l = p.loop, c = P([l.c[0], -l.c[1]]), r = ring(c, l.rx, l.ry, l.tilt), k = r.reduce((z, q, i) => (hypot(q[0] - aF.wr[0], q[1] - aF.wr[1]) < hypot(r[z][0] - aF.wr[0], r[z][1] - aF.wr[1]) ? i : z), 0); lay(st, (L) => { rope(L, r, 1.5, { i: 4 }); rope(L, [aF.wr, r[k]], 1.4, { i: 4 }); }, { sep: INK }); }
  };
  if (p.front) {   // from the front, for the three ticks it takes to turn: the cape shut round it
    lay(st, (L) => cape(L, [-8, -5, -1.4, 1.4, 5, 8].map((x, i) => strand(m(x, 13.6), [-9, -6, -3, 0].map((a) => (a * (2.5 - i)) / 2.5), 8)), [[2, 3, 3], [3, 4, 4], [2, 1, 2], [4, 4, 3], [3, 2, 2]], CUT), { sep: INK });
  } else {
  noose(); lay(st, (L) => { sleeve(L, aF, p.loop === 'hang' || !p.loop ? 1 : 2, 0.3); stamp(L, HAND[p.hf], aF.wr); }, { sep: INK });
  // the coat: buttoned to the throat, belted, its skirts opening over nothing
  lay(st, (L) => {
    const sk = p.sk || 0, X = (x, y) => [x + sk * ((3 - y) / 10), y];
    shape(L, m, [[...X(-5, 3), 1], [...X(5.6, 3), 1], X(6.6, -3), [...X(6.4, -9), 1], [...X(3.4, -7.4), 1], [...X(2, -11.4), 1], [...X(-1, -8.6), 1], [...X(-3.4, -12), 1], [...X(-6.6, -9.4), 1], X(-6.4, -3)], COAT, 2, {
      planes: [[1, [X(-8, 4), X(-3.4, 4), X(-4, -14), X(-10, -14)]], [3, [X(2.4, 4), X(5, 4), X(5.6, -12), X(2.6, -12)]], [1, [X(-0.6, 2), X(0.8, 2), X(1.4, -12), X(-1, -12)]], [3, [X(-3, 2), X(-1.6, 2), X(-2.4, -7), X(-4, -7)]],
        [3, [X(-9, -6.4), X(9, -5.6), X(9, -14), X(-9, -14)], MIST], [4, [X(2.6, -6), X(6, -6), X(6, -12), X(2.6, -12)], MIST], [2, [X(-8, -6.6), X(-4, -6.4), X(-4.4, -13), X(-8, -13)], MIST], [2, [X(-0.6, -6), X(1, -6), X(1.6, -13), X(-1, -13)], MIST]], under: 0 });
    shape(L, m, [[-5.8, 15.4], [0, 17], [5.8, 15.6], [7.4, 11.4], [7.2, 7], [6, 2.6, 1], [-5.6, 2.6, 1], [-6.4, 7], [-7, 11.6]], COAT, 2, {
      planes: [[1, [[-8, 17], [-3.6, 17], [-3.2, 9], [-3.6, 2], [-8, 2]]], [3, [[1.4, 16], [6.6, 14], [7, 8], [5.6, 2], [2, 2], [2.4, 9]]], [4, [[4.6, 13], [7, 12], [7, 7.4], [5.2, 7]]]],
      lines: [[0, [[1.6, 16], [2.2, 9], [1.8, 2.6]]], [0, [[-2.4, 7.4], [1.4, 7]]], [1, [[-4.4, 10], [-3.6, 3]]], [1, [[4.4, 6], [7, 4.6]]]] });
    for (const y of [11.6, 8.4, 5.2]) { const q = m(3.4, y); L.rect(R(q[0]), R(q[1]), 1, 2, COAT[1]); }
    shape(L, m, [[-5.6, 4, 1], [6, 4, 1], [6, 1.6, 1], [-5.6, 1.6, 1]], LEATHER, 3, { sharp: 1, top: 1, under: -1, back: 0 }); const b = m(3, 3); L.rect(R(b[0]), R(b[1]) - 1, 2, 2, PH.frost[3]); L.rect(R(b[0]), R(b[1]) + 1, 2, 1, PH.frost[2]);
  }, { sep: INK });
  }
  const near = () => { lay(st, (L) => { stamp(L, HAND[p.hn], aN.wr); sleeve(L, aN, 2, 0); }, { sep: INK }); };
  if (!p.over && !p.veil && !p.front) near();
  // the mantle: the cowl's own cloth, rolled thick about the shoulders
  lay(st, (L) => shape(L, (x, y) => m(x * 0.88, y), [[-11, 12], [-10.2, 16], [-6.4, 19], [4, 19.6], [8.6, 17], [10, 13.6], [8.8, 8.4, 1], [5.4, 9.6], [2.4, 7, 1], [-1.6, 8.4], [-4.6, 6.6, 1], [-7.6, 7.6], [-11, 6.6, 1]], RAG, 3, {
    planes: [[2, [[-4, 20], [9, 20], [7.4, 15.6], [1.6, 13.6], [-3, 15]]], [4, [[-10.4, 13.6], [-9, 17], [-6, 18], [-4.6, 15], [-7.4, 13.6]]], [5, [[-9.4, 15.6], [-8, 17.4], [-6, 17.4], [-6.6, 16]]], [4, [[-10.6, 11.4], [-3.4, 12], [1, 11.4], [-3, 10], [-9.6, 9.4]]], [4, [[3.4, 11.4], [9.6, 12.6], [9.4, 10.2], [4, 9.8]]], [2, [[-11.6, 9.2], [-4, 9.6], [2.4, 9], [3, 6], [-11.6, 5.6]]]],
    lines: [[1, [[-11, 12.6], [-6.4, 12.8], [-1, 13], [4, 14.4], [10, 15.8]]], [1, [[-10.4, 9.4], [-5, 9.6], [0, 9.8], [2.6, 8.8]]]], top: 1, under: -1, back: -1 }), { sep: INK });
  // the turn of the rope round his neck, sagging to the breastbone
  const nk = m(1.4 + p.hx, 16.6 + p.hy), kn = g.knot;
  lay(st, (L) => rope(L, spline([m(-5, 16), m(-2, 13), m(2, 11), m(6, 11.6), m(8.6, 15)], 6), 1.4, { i: 4 }), { sep: RAG[0] });
  // the cape swept across it: it hangs off the forearm it holds before its face, and only the eye looks over
  if (p.veil) { near(); lay(st, (L) => veil(L, [0, 1, 2, 3].map((i) => strand(veilAt(g, VEIL[i]), sp['veil' + i], [6.5, 6.8, 6.7, 6.5][i]))), { sep: INK }); }
  // the cowl
  face(st, HOOD[p.hood], nk, { sep: INK });
  // what was left of the rope: it stands straight up from the knot to where it was cut, and there it has frayed
  if (p.veil) lay(st, (L) => stamp(L, HAND.hold, aN.wr), { sep: INK });
  const top = strand(kn, sp.stub, 5.1);
  lay(st, (L) => { const q = spline(top, 5), e = q[q.length - 1], d = sp.stub[sp.stub.length - 1]; rope(L, q, 1.4, { i: 4 }); for (const [da, n, t] of [[-34, 2.6, 4], [0, 3, 5], [38, 2.2, 3]]) { const z = add(e, dir(d + da), n), k = add(e, dir(d + da * 0.5), n * 0.5); L.line(R(e[0]), R(e[1]), R(k[0]), R(k[1]), ROPE[t]); L.line(R(k[0]), R(k[1]), R(z[0]), R(z[1]), ROPE[t]); } }, { sep: INK });
  // a plain knot at the side of the neck
  lay(st, (L) => tube(L, add(kn, [0.3, -1.5]), add(kn, [-0.3, 2]), [[0, 1.2, 1.2], [0.5, 1.9, 1.9], [1, 1.2, 1.2]], ROPE, 4, { cap0: 1, cap1: 1, th: [0.4, 0.7, 0.9], mark: ({ p: s }) => (s > 1.2 && s < 2.2 ? -1 : 0) }), { sep: INK });
  if (p.grip) lay(st, (L) => rope(L, [add(aF.wr, [1, 1]), add(aN.wr, [2, 0])], 1.4, { i: 4 }), { sep: INK });   // the rope it holds, from the one hand to the other
  if (p.over) near();
  const air = (L) => { const T = new Img(L.w, L.h), tail = (r, k, l) => spline(strand(m(...r), sp[k], l), 4), z = p.tl ?? 1, F = tail([4, -5], 'mistF', 3.5 * z), M = tail([0.6, -5], 'mistM', 4.3 * z), Bk = tail([-3, -4], 'mistB', 3.1 * z);
    mist(T, [{ p: Bk, w: [3.2, 3, 2.3, 1.4, 0.3] }], [[MIST[1], 0, 1, 0, 0], [MIST[2], 1, 0.8, 0.4, -0.2]]);
    mist(T, [{ p: M, w: [4.6, 4.4, 3.5, 2.2, 1.2, 0.3] }, { p: F, w: [2.8, 2.7, 2, 1.2, 0.3] }], [[MIST[2], 0, 1, 0, 0], [MIST[3], 1.1, 0.8, 0.5, -0.4], [MIST[4], 2.6, 0.5, 1, -0.6]]);
    T.outline(MIST[0]); L.blit(T, 0, 0); };
  const eye = (c) => EYE.includes(c);
  return finish(st, { nape: 0, foot: 60, keep: eye, hold: (c) => ROPE.includes(c) || MIST.includes(c), body: p.box || [-7, -53, 15, 47], tip: [aF.wr[0] - ox, aF.wr[1] - oy], air });
}
// ---- the springs of a clip, each run through all its keys
export function springs(keys, dur, o = {}) {
  const G = keys.map((k) => rig({ ...IDLE, ...k })), tilt = keys.map((k) => ({ ...IDLE, ...k }).lean), out = {}, n = keys.length, W = (ph, k) => (j, i) => sin((j / n) * 2 * PI + ph - i * 0.9) * k, run = (name, at, a, q) => { out[name] = whip(G.map((g, j) => ({ p: at(g), a: a(j) })), dur, { loop: o.loop, ...q }); };
  CAPE.forEach((c, i) => run('cape' + i, (g) => g.m(c[0], c[1]), (j) => keys[j].flare || 0, { rest: [-34 + i * 7, -18 + i * 4, -10 + i * 2.4, -12 + i * 2.4, -16 + i * 2.6], k: 0.07, g: 0.34, c: 0.22, l: 8 + i * 0.5, wind: W(i * 0.55, 0.018) }));
  if (keys.some((k) => k.veil)) VEIL.forEach((v, i) => run('veil' + i, (g) => veilAt(g, v), (j) => keys[j].blow || 0, { rest: [[-6, -7, -7, -7, -8], [-7, -6, -5, -4, -4], [-2, -1, 0, 1, 1], [2, 3, 4, 5, 6]][i], k: 0.13, g: 0.24, c: 0.24, l: 9, wind: W(i * 0.7, 0.008) }));
  run('stub', (g) => g.knot, (j) => tilt[j] * -0.2 + (keys[j].stub || 0), { rest: [183, 184, 181, 178], k: 0.26, g: 0.05, c: 0.2, l: 9, wind: W(0, 0.02) });
  run('noose', (g) => g.aF.wr, () => 0, { rest: [0, 0], k: 0.05, g: 0.42, c: 0.18, l: 14, wind: W(1.4, 0.012) });
  run('mistM', (g) => g.hipW, () => 0, { rest: [8, -4, -20, -40, -62], k: 0.12, g: 0.06, c: 0.22, l: 10, wind: W(0.6, 0.014) });
  run('mistF', (g) => g.hipW, () => 0, { rest: [16, 6, -14, -34], k: 0.12, g: 0.06, c: 0.22, l: 10, wind: W(1.7, 0.018) });
  run('mistB', (g) => g.hipW, () => 0, { rest: [-14, -26, -44, -30], k: 0.12, g: 0.06, c: 0.22, l: 10, wind: W(3, 0.018) });
  return keys.map((_, j) => Object.fromEntries(Object.entries(out).map(([k, l]) => [k, l[j]])));
}
// what is left of it: the cape and the coat sunk in upon themselves, the cowl on top with nobody in it, the rope lying out
function heap(st, f, p) {
  const P = st.P, h = p.h, w = p.w, m = (x, y) => P([x, -y]);
  lay(st, (L) => shape(L, m, [[-w, 0, 1], [-w * 0.92, h * 0.34], [-w * 0.56, h * 0.7], [-w * 0.2, h], [w * 0.24, h * 0.94], [w * 0.6, h * 0.56], [w * 0.98, h * 0.26], [w + 1.4, 0, 1]], RAG, 3, {
    planes: [[4, [[-w * 0.6, h * 0.8], [-w * 0.1, h * 1.1], [-w * 0.2, h * 0.3], [-w * 0.8, h * 0.2]]], [5, [[-w * 0.3, h * 1.1], [w * 0.1, h * 1.1], [-w * 0.05, h * 0.6], [-w * 0.3, h * 0.6]]], [2, [[w * 0.2, h * 1.1], [w * 1.2, h * 0.4], [w * 1.2, -1], [w * 0.3, -1]]], [4, [[w * 0.5, h * 0.7], [w * 0.8, h * 0.4], [w * 0.8, 0], [w * 0.62, 0]]]],
    lines: [[1, [[-w * 0.2, h * 0.9], [-w * 0.46, h * 0.4], [-w * 0.6, 0]]], [1, [[w * 0.1, h * 0.9], [w * 0.2, h * 0.4], [w * 0.14, 0]]]], under: -1 }), { sep: INK });
  // a fold of the pale coat shows out of it, a cuff beside that
  lay(st, (L) => shape(L, m, [[-w * 0.36, 0, 1], [-w * 0.24, h * 0.44], [w * 0.1, h * 0.56], [w * 0.42, h * 0.3], [w * 0.56, 0, 1]], COAT, 2, { planes: [[3, [[w * 0.0, h * 0.7], [w * 0.4, h * 0.5], [w * 0.36, 0], [w * 0.12, 0]]], [1, [[-w * 0.4, h * 0.5], [-w * 0.14, h * 0.6], [-w * 0.1, 0], [-w * 0.4, 0]]]], lines: [[0, [[w * 0.06, h * 0.5], [w * 0.1, 0]]]] }), { sep: INK });
  if (p.stub) lay(st, (L) => rope(L, spline(strand(m(p.cx - 3, h * 0.9 + 1), p.stub, 5), 5), 1.4, { i: 4 }), { sep: INK });   // the rope that stood over it, going down
  lay(st, (L) => stamp(L, HOOD[p.hood || 'flat'], m(p.cx ?? 0, p.hood ? h * 0.86 : h - 2.4)), { sep: INK });
  // the rest of it out along the ground, from under the cloth
  if (!p.stub) lay(st, (L) => { const y = 1.4; rope(L, spline([m(w * 0.62, h * 0.34), m(w * 0.9, 2.6), m(w + 3, y - 0.2), m(w + 7, y + 0.6)], 6), 1.4, { i: 4 }); rope(L, ring(m(w + 12, y + 1.2), 5.6, 2, 0), 1.4, { i: 4 }); }, { sep: INK });
  const air = (L) => { if (!p.mist) return; const T = new Img(L.w, L.h); for (const [x, y, a, l, k] of p.mist) mist(T, [{ p: spline(strand(m(x, y), a, l), 4), w: [0.5, 1.5 * k, 1.3 * k, 0.4] }], [[MIST[2], 0, 1, 0, 0], [MIST[3], 1, 0.8, 0.4, -0.3]]); T.outline(MIST[0]); L.blit(T, 0, 0); };
  return finish(st, { nape: 0, foot: 0, keep: () => false, hold: (c) => ROPE.includes(c) || MIST.includes(c), body: [-12, -14, 24, 14], tip: [0, 0], air });
}
// a clip: its keys, their springs, and where the hand that holds the rope is in each (`hand`: the live rope runs to it)
const bent = (a, lean = 0) => { const o = [clamp(a[0], 172 - lean * 0.6, 220)]; for (let i = 1; i < a.length; i++) o.push(o[i - 1] + clamp(a[i] - a[i - 1], -26, 26)); return o; };
const cl = (keys, o = {}) => { const s = springs(keys, keys.map((k) => k.d), o).map((q, j) => ({ ...q, stub: bent(q.stub, keys[j].lean ?? 1), ...(keys[j].spo ? keys[j].spo(q) : {}) })); return { ...o, hand: keys.map((k) => { const w = rig({ ...IDLE, ...k }).aF.wr; return [R(w[0]), R(w[1])]; }), keys: keys.map((k, j) => ({ dur: k.d, p: { ...k, sp: s[j] } })) }; };
const ring4 = (j) => ({ c: [[5, 65], [2.6, 66], [1, 65.4], [3.4, 64.4]][j & 3], rx: [13, 14, 13, 12][j & 3], ry: [5, 5.4, 4.6, 5.6][j & 3], tilt: [8, -8, -3, 5][j & 3] });
export function table() {
  const N = 8, idle = (bare) => Array.from({ length: N }, (_, j) => { const t = j / N, b = S(t), lag = S(t - 0.12); return { d: 6, hip: [0, 25 + b * 1.3], curl: 2 - lag * 1.2, an: [-3.6 + lag * 0.5, 18.6 + S(t - 0.1) * 1.4], ...(bare ? { af: [8 + S(t - 0.2) * 0.6, 20.4 + S(t - 0.18) * 1.6], hf: 'slack', loop: null } : { af: [14 + S(t - 0.2) * 0.6, 23.6 + S(t - 0.18) * 1.6] }) }; });
  // on its way it lies a little into it, and everything it wears comes after
  const move = (bare) => idle(bare).map((k, j) => ({ ...k, d: 5, lean: 7, curl: 4 - S(j / N) * 1.2, flare: -14, sk: -1.6, an: [k.an[0] - 2.4, k.an[1] + 0.6] }));
  const held = (j) => ({ sl: 2, lean: -4 - (j & 1) * 2, curl: 0, hood: 'back', hip: [-1.4 - (j & 1) * 0.6, 25.6], af: [15.2, 55.6 + (j & 1) * 0.6], bf: 1, hf: 'up', over: 1, an: [8.6, 27 + (j & 1)], hn: 'spread', bn: 1, flare: -16 - (j & 1) * 4, stub: 12 });
  const lay2 = { lean: 16, curl: 22, hip: [-1, 18], af: [20, 9], hf: 'hold', an: [0, 15], bn: 1, hn: 'hold', over: 1, grip: 1, tl: 0.6, loop: null, sk: 1.4, stub: 14 };
  const turned = (bare) => [{ d: 3, af: [7, 23], loop: bare ? null : 'hang', hf: bare ? 'slack' : 'hold' }, { d: 3, front: 1, hood: 'front', lean: 0, curl: 0, loop: null }, { d: 3, af: [8, 23], loop: bare ? null : 'hang', hf: bare ? 'slack' : 'hold', spo: () => ({ noose: [-20, -24], ...Object.fromEntries(CAPE.map((_, i) => ['cape' + i, [42 + i * 3, 48 + i * 3, 44 + i * 2, 30 + i * 2]])) }) }];
  const veil = { veil: 1, lean: -7, an: [15, 39], bn: 1, hn: 'hold', af: [1, 26], hf: 'slack', loop: null, curl: 3, hy: 0 };
  return {
    idle: cl(idle(0), { loop: true }), move: cl(move(0), { loop: true }),
    idle0: cl(idle(1), { loop: true }), move0: cl(move(1), { loop: true }),
    // it takes the noose up, whirls it over the cowl, and lets it go at him; its hand stays out after it, empty
    attack: cl([{ d: 8, hip: [0, 24.4], lean: 5, curl: 5, af: [12, 32], an: [-1, 19.4], stub: 14 }, ...[0, 1, 2, 3].map((j) => ({ d: 5, ...held(j), loop: ring4(j) })), { d: 6, ...held(1), lean: -11, hip: [-3, 25.4], af: [6, 57], an: [6.4, 26.6], loop: { c: [-6, 63], rx: 12, ry: 5, tilt: 16 } },
      { d: 4, lean: 13, curl: 6, hip: [2.4, 24.6], af: [23, 40], bf: 1, hf: 'spread', an: [-9, 24], loop: null, flare: -22, sk: 1 }, { d: 12, lean: 9, curl: 6, hip: [1, 24], af: [21, 33], hf: 'spread', an: [-7, 21], loop: null, flare: -10 }, { d: 8, lean: 4, curl: 3, af: [13, 24], hf: 'slack', loop: null }], { ev: { 6: 'throw' } }),
    // CINCH: it stoops and pays the loop out along the ground to where he stands, holds the rope's end in both hands, and heaves
    cinch: cl([{ d: 6, box: [-8, -52, 20, 46], lean: 13, curl: 9, hip: [-1, 23.4], af: [18, 18], an: [6, 18], loop: null, hf: 'hold' }, ...[0, 1, 2, 3].map((j) => ({ d: 7, ...lay2, box: j < 3 ? [-5, -46, 21, 41] : [-3, -44, 22, 39], ...(j < 3 ? { hip: [-1, 18 - (j & 1) * 0.6], af: [20 + (j & 1) * 0.4, 9 + (j & 1)], an: [0, 15 - (j & 1) * 0.6] } : { hip: [1.6, 15.4], lean: 19, curl: 25, tl: 0.5, an: [2, 11.6], af: [21, 8], flare: -10 }) })),
      { d: 4, box: [-15, -53, 20, 47], lean: -20, curl: -6, hood: 'back', hip: [-3, 25], af: [-2, 29], bf: 1, hf: 'hold', an: [-13, 25], bn: 1, over: 1, hn: 'hold', loop: null, flare: 26, sk: -2 }, { d: 10, box: [-15, -53, 21, 47], lean: -15, curl: -4, hood: 'back', hip: [-3.6, 24.6], af: [-1, 27], hf: 'hold', an: [-12, 23], hn: 'hold', over: 1, loop: null, flare: 8, sk: -1 }, { d: 8, lean: -2, curl: 1, hip: [-1.6, 25], af: [10, 26], hf: 'hold', loop: null }], { ev: { 1: 'lay', 5: 'heave' } }),
    // it sweeps the cape across, and is only mist behind it
    veil: cl([{ d: 3, ...veil, an: [-3, 29], lean: 4, blow: 30 }, { d: 4, ...veil, an: [7, 38], blow: 24 }, ...[0, 1, 2, 3, 4, 5].map((j) => ({ d: 6, ...veil, hip: [0, 25 + (j & 1) * 0.7], an: [15 + (j & 1) * 0.4, 39 + (j & 1) * 0.5] })), { d: 5, ...veil, an: [3, 30], blow: -14, hy: 0 }]),
    veilhit: cl([{ d: 3, ...veil, hip: [-2.4, 25], lean: -5, an: [10, 36], blow: -30, flare: -20 }, { d: 5, ...veil, hip: [-1, 25], lean: -1, an: [12, 36.6], blow: -8 }]),
    // torn open: its arms hang, the cowl sunk on its breast
    daze: cl(Array.from({ length: 6 }, (_, j) => { const b = S(j / 6); return { d: 9, tl: 0.8, lean: 9 + b * 2.4, curl: 12, hip: [b * 1.4, 22.4 + S(j / 3) * 0.6], hood: 'bowed', hy: -1, an: [-1 + b * 2, 14.4], af: [9 + b * 2.4, 15], hf: 'slack', loop: null, stub: 30 }; }), { loop: true }),
    hurt: cl([{ d: 3, lean: -14, curl: -7, hood: 'back', hip: [-3, 25], an: [-13, 27], af: [12, 40], hf: 'spread', loop: null, flare: 28, sk: 3 }, { d: 5, lean: -10, curl: -3, hood: 'back', hip: [-3.6, 24.4], an: [-11, 22], af: [13, 34], hf: 'spread', loop: null, flare: 12, sk: 2 }, { d: 5, lean: -2, curl: 3, hip: [-1.4, 24.8], af: [11, 25], hf: 'slack', loop: null }]),
    // the life goes out of the cloth: arms up, all of it dropping
    fall: cl([0, 1].map((j) => ({ d: 4, lean: -5 + j * 2, curl: 8, hood: 'bowed', hip: [0, 24 + j * 0.4], an: [-13, 37 + j], bn: -1, hn: 'up', af: [14, 38 - j], bf: 1, hf: 'slack', loop: null, flare: 66, stub: 10, sk: 0 })), { loop: true }),
    // it comes down on its tail with the cape and the sleeves still up in the air; folds; and then there is only cloth
    death: (() => { const a = cl([{ d: 3, lean: 3, curl: 12, hood: 'bowed', hip: [0, 13], tl: 0.45, an: [-13, 31], bn: -1, hn: 'up', af: [14, 32], bf: 1, hf: 'slack', loop: null, sk: 0, spo: () => ({ stub: [180, 182, 180, 178], ...Object.fromEntries(CAPE.map((_, i) => ['cape' + i, [-128 + i * 8, -110 + i * 8, -84 + i * 6, -60 + i * 4]])) }) }]);
      const H = (d, h, w, cx, o = {}) => ({ dur: d, p: { heap: 1, h, w, cx, ...o } });
      return { hand: [], keys: [...a.keys, H(3, 30, 10, 2, { hood: 'bowed', stub: [214, 226, 236, 246], mist: [[-9, 3, [-60, -110, -140], 3.4, 1.2], [10, 3, [60, 100, 140], 3.4, 1.2]] }), H(4, 19, 13, 1, { hood: 'bowed', stub: [246, 258, 268, 276], mist: [[-14, 3, [-80, -120, -150], 3.4, 1.2], [14, 3, [80, 120, 160], 3.4, 1.2]] }), H(5, 11, 16, 0.4, { mist: [[-6, 21, [168, 200, 150], 3, 1.1]] }), H(6, 9, 17, 0, { mist: [[-5, 28, [172, 204, 156], 2.6, 0.8]] }), H(20, 8.2, 17.4, 0)] }; })(),
    // the hand goes to its belt, another noose comes out of the coat, swings past the plumb, and hangs
    take: cl([{ d: 4, af: [4, 20], loop: null, hf: 'hold' }, { d: 4, af: [9.6, 23], loop: 'coil', hf: 'hold' }, { d: 4, af: [14.6, 24.4], loop: 'hang', spo: () => ({ noose: [18, 22] }) }]),
    // it turns: the arm drawn in; from the front, the cape round it; and out the other way, the cape still on the side it was
    turn: cl(turned(0)), turn0: cl(turned(1)),
  };
}
// ---- what it throws and what it lays, on their own origin: the flying loop's middle, and the floor under the loop's middle
const shot = (fn) => { const st = stage({ w: 6, h: 14, n: 7 }, { name: 's', j: 0 }); st.part((L) => fn(L, st.P)); st.frame.finish({ color: INK }); return { img: st.frame.img, ox: st.frame.ox, oy: st.frame.oy }; };
const knotAt = (L, q, d) => tube(L, add(q, dir(d), -1.8), add(q, dir(d), 1.8), [[0, 1.2, 1.2], [0.5, 1.7, 1.7], [1, 1.2, 1.2]], ROPE, 4, { cap0: 0.8, cap1: 0.8 });
const LIT = [EYE[0], EYE[1]];   // the loop on the ground has a light laid on its rim, and it runs round
const rim = (L, c, rx, ry, k, P) => { const r = ring(P(c), rx, ry, 0); rope(L, r, 1.4, { i: 4 }); for (let i = 0; i < 28; i++) { const q = r[i], on = ((i + k * 7) % 14) < 5; if (on || i < 14) L.px(floor(q[0]), floor(q[1]), LIT[on ? 1 : 0]); } };
export const bakeKind = () => ({ clips: bakeClips(K, paint, table()), shots: {
  noose: [0, 1, 2, 3].map((j) => shot((L, P) => { const r = ring(P([0, 0]), [6, 5.6, 6, 5.4][j], [4.6, 5.2, 4.4, 5.2][j], [-8, 6, 12, -4][j]); rope(L, r, 1.4, { i: 4, phase: j }); knotAt(L, P([-6.4, 0]), 90); })),
  loop: [0, 1, 2, 3].map((j) => shot((L, P) => rim(L, [0.2, -3.2], 12.6, 2.9, j, P))),
  snap: [[-7, 11.4, 3.4], [-10, 8, 2.8], [-10, 5, 2.2], [-8, 4.4, 2]].map(([y, rx, ry], j) => shot((L, P) => rim(L, [0.2, y - 0.2], rx, ry, j, P))),
} });
