// The Burnt Walker: a householder of the quarter, out of his bed in his night-cap when the street went up, and still alight. A
// broad old man with a beard, gone to charcoal: plates with the ember showing in the joints, hottest at the breast, where the red
// night-shirt has burnt open. One sleeve is left to him, and the apron he caught up on his way out. He holds his arms out to you.
import { lay, bodyBox, puff, onFloor, bodyOf, frameAt, shape, tube, legOf, armTo, finish, stamp, add, sub, dir, len, clamp, R, INK, PAL, LEATHER, GOLD, at, down, mk, cloth, pair, parse, Img, headOn, rag, strand, FLAME, FIRE, RED, COAL, ASH, char, limbMask, along, smoulder, crack, springs, stride, k, finishTable, bakeClips, missile, TONGUES, tongue } from './_cinder.mjs';
import { BURNT as HEAD } from './_faces.mjs';
const CLOTH = [RED[0], RED[1], RED[1], RED[2], RED[3], RED[4]];   // his night-shirt: old blood, gone to black where the fire has been
export const K = { w: 7, h: 50 };
export const B = { TH: 13.6, SH: 12.6, UA: 10.6, FA: 10 };
const LIN = PAL.ZOMBIE.gambeson, SCORCH = [PAL.PHOBOS.char[1], PAL.PHOBOS.char[3], PAL.PHOBOS.char[4], PAL.PHOBOS.char[5], PAL.FOLK.cream[1], PAL.FOLK.cream[2]];
const HP = { 1: COAL[1], 2: COAL[2], 3: COAL[3], 4: COAL[4], 5: COAL[5], 6: COAL[6], k: INK, d: FIRE[2], e: FIRE[3], f: FIRE[4], g: FIRE[5], h: FIRE[6], i: FIRE[7], x: FLAME[1], y: FLAME[2] };
const HF = { ...HP, 5: COAL[4], 4: COAL[3], 3: COAL[2], 2: COAL[1], 6: COAL[5], h: FIRE[5], i: FIRE[6], g: FIRE[4] };
// wrist at the left; the palm is turned to his own fire
const GR = {
  hug: [`
    ....4..5.
    .4..45.45
    .34.34.45
    .234444445
    12344444f.
    1233444e..
    .1223eee..
    ..122.ef..
    .......e..`, [0, 5]],
  wide: [`
    ..5..5...
    ..45.45.5
    4.34.4445
    34.34444.
    2334444g5
    1233444fg
    .1223gfe.
    ..12.ef..`, [0, 5]],
};
const HAND = Object.fromEntries(Object.entries(GR).map(([n, [g, p]]) => [n, mk(g, HP, p)])), FHAND = Object.fromEntries(Object.entries(GR).map(([n, [g, p]]) => [n, mk(g, HF, p)]));
const SLV = parse(`
  -.-.+.
  --..+.
  .--..+
  -..-+.
  .--.+.`);
export const IDLE = { hip: [-3, 29], lean: 10, curl: 14, head: 'level', hx: 0, hy: 0, an: [6.4, 30.4], nh: 'hug', bn: 1, af: [22, 44.6], fh: 'hug', bf: 1, fn: [8, 0, 0], ff: [-9, 0, 0], tw: -1.6, hot: 1 };
export const TELL = { hip: [-3, 28.4], lean: -8, curl: -4, head: 'up', an: [-27, 53], nh: 'wide', bn: -1, af: [21, 56], fh: 'wide', bf: 1, fn: [10, 0, -10], ff: [-10, 0, 0], tw: -1.4, hot: 1.35 };
export function rig(p, P = (q) => q) {
  const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), SN = m(-4.2 + p.tw, 14), SF = m(4.4 - p.tw, 13.4);
  return { m, hip, SN, SF, aN: armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn), aF: armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf), nk: m(2 + p.hx, 17.6 + p.hy), lN: legOf(P, hip, 1.4, p.fn, B), lF: legOf(P, hip, -1.4, p.ff, B), nape: m(-6, 15), waist: m(-5, 3), core: m(2.4, 10.4), tilt: m.tilt };
}
const TAIL0 = [[-15, -11, -8, -5], [-7, -4, -2, 0], [-10, -6, -2, 0], [-100, -84, -36, -6]];
const FOOT = [[-3.2, 2.4], [-1, 3.2], [2.2, 3], [3.6, 0.6], [6.4, -1], [8.6, -2.2], [8.8, -4, 1], [-3.4, -4, 1], [-4, -1]];
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, EM = p.hot > 0.62 ? FLAME : p.hot > 0.3 ? down(FLAME, 1) : [COAL[1], COAL[2], FLAME[0], FLAME[0], FLAME[1]], P = st.P, g = rig(p, P), { m, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, tl = p.tails || TAIL0, hot = { q: g.core, r: 13.5 * p.hot, k: Math.min(1.1, p.hot) }, warm = { q: g.core, r: 27 * p.hot, k: 0.4 * p.hot };
  const bare = (l, far) => {   // shin and foot, burnt black; the breeches come to a charred end at the knee
    lay(st, (L) => {
      const fm = frameAt(l.an, l.pitch), Kf = shape(new Img(L.w, L.h), fm, FOOT, [INK], 0); char(L, Kf, [fm(1, -1)], warm, { far, bias: 0.1 });
      for (const x of [4.4, 6.6]) { const q = fm(x, -3.2); L.px(R(q[0]), Math.floor(q[1]), COAL[0]); }
      char(L, limbMask(L, l.kn, l.an, [[0, 2.8, 2.6], [0.3, 3.3, 2.4], [0.8, 2.2, 2], [1, 2.2, 2.1]], 2, 1.6), along(l.kn, l.an, [[6, 0]]), warm, { far, bias: far ? 0 : 0.08 });
      for (const c of far ? [[[0, 0.4], [4, -0.6], [8, 0.8]]] : [[[-1, 1.2], [4, 0.2], [7, 1], [12, -0.4]], [[1, -1.8], [5, -1], [8, -1.6]]]) crack(L, along(l.kn, l.an, c), { ...warm, r: 34 * p.hot, k: 0.8 * p.hot });
      const D = far ? down(CLOTH, 1) : CLOTH;
      tube(L, l.r, add(l.kn, sub(l.an, l.kn), 0.1), [[0, 4.2, 4.4], [0.4, 4, 4.1], [0.8, 3.3, 3.5], [1, 3.5, 3.9]], D, 2, { cap0: 3, cap1: 0.4, map: SLV, mark: ({ s, k }) => { const e = 1 - 0.05 * (Math.floor((k + 1) * 3.4) % 3); return s > e - 0.02 ? -99 : s > e - 0.1 ? [EM, far ? 0 : 1, 0] : s > e - 0.22 ? [COAL, 1, 0] : 0; } });
    }, { sep: INK });
  };
  // behind him: the tail of the cap, and what is left of the night-shirt's skirts, burnt off in points
  const HEM = { M: EM, t: '1221', w: 1.1 }, BAND = { M: COAL, t: '21', at: 1, w: 1.4 };
  lay(st, (L) => {
    { const [A, Bb] = pair(add(g.waist, [-1, -1]), add(g.waist, [6, 1]), tl[1], 5, 5); cloth(L, onFloor(st, A), onFloor(st, Bb), CLOTH, ['11', '121', '1210'], { ends: [0.8, 0.94, 0.86, 1], hem: HEM, line: BAND }); }
    { const [A, Bb] = pair(add(g.waist, [-3, -2]), add(g.waist, [4, 0]), tl[0], 4.8, 5); cloth(L, onFloor(st, A), onFloor(st, Bb), CLOTH, ['232', '2432', '23321', '243212'], { ends: [0.72, 0.9, 1, 0.84, 0.94], hem: HEM, line: BAND }); }
  }, { sep: INK });
  // the far arm in the one sleeve he has left; the hand comes out of its burning cuff
  const farArm = () => lay(st, (L) => {
    char(L, limbMask(L, aF.el, aF.wr, [[0, 2.8, 2.7], [1, 2.2, 2.2]], 2, 1), along(aF.el, aF.wr, [[4, 1], [8, -1]]), warm, { far: 1 });
    tube(L, aF.sh, aF.el, [[0, 3.4, 3.2], [0.5, 3.4, 3.2], [1, 3, 3]], CLOTH, 3, { cap0: 2, cap1: 2.4, map: SLV });
    tube(L, aF.el, aF.wr, [[0, 3, 3], [0.4, 3.2, 3.6], [0.7, 3.3, 4.2], [1, 3.4, 4.4]], CLOTH, 3, { cap0: 2, cap1: 0, map: SLV, mark: ({ s, k }) => { const e = 0.72 - 0.06 * (Math.floor((k + 1) * 3) % 2); return s > e ? -99 : s > e - 0.1 ? [EM, 2, 0] : s > e - 0.22 ? [COAL, 1, 0] : k > 0.2 ? 0 : k < -0.5 ? 1 : 0; } });
    stamp(L, FHAND[p.fh], aF.wr);
  }, { sep: INK });
  if (!p.farOver) farArm();
  bare(g.lF, 1); bare(g.lN, 0);
  lay(st, (L) => {
    // the trunk: charcoal, open to the fire in it
    const Kt = shape(new Img(L.w, L.h), m, [[-4.6, 1], [-5.6, 7], [-5.8, 12], [-4, 16.4], [1, 18], [5.4, 16.4], [7.2, 12.6], [7, 7.6], [5.6, 3], [5.4, 0], [0, -2]], [INK], 0);
    char(L, Kt, [[-4, 14], [-4.6, 8.6], [-3, 3], [0.6, 16], [0.2, 11.4], [1.2, 6.4], [4.6, 15], [3.8, 10.8], [4.8, 6.6], [2.6, 1.6], [7.4, 12.4], [7.4, 8.6]].map((q) => m(...q)), hot, { heat: 0 });
    // the night-shirt over his back and hips, burnt open down the breast: a black lip, and along it the live edge
    const back = [[-5, 0], [-6, 6], [-6.2, 12], [-4.6, 16.4], [-1, 18.4], [2, 18], [0.4, 15.8, 1], [1, 13.6, 1], [-1.4, 11.6, 1], [-0.8, 9, 1], [-2.4, 7.4, 1], [-0.4, 5.4, 1], [2, 4.6], [5.8, 4.2, 1], [6.2, 0], [6, -4, 1], [2, -4], [-3, -4.6], [-5.6, -4, 1]];
    shape(L, m, back, CLOTH, 3, { planes: [[2, [[-9, 18], [-4, 17], [-3.4, 8], [-3, -6], [-9, -6]]], [4, [[-3.6, 19], [1, 19], [1, 16.6], [-3, 16.4]]]], lines: [[1, [[-4, 14], [-3.4, 6], [-4, -4]]], [2, [[-1, 3.4], [-0.6, -4]]], [1, [[3, 3], [3.4, -4]]]], under: -1 });
    const lip = [[2, 17.4], [0.4, 15.6], [1.2, 13.4], [-1.4, 11.6], [-0.8, 9], [-2.6, 7.4], [-0.6, 5.2], [2, 4.4], [6.6, 4]]; if (p.hot > 0.3) { smoulder(L, lip.map((q) => m(q[0] - 0.9, q[1])), { n: 99, at: 1 }); if (p.hot > 0.62) smoulder(L, lip.map((q) => m(...q)), { n: 6, at: 2 }); }
  }, { sep: INK });
  // the apron: linen, tied behind, scorched brown toward the hem and burnt away under it
  lay(st, (L) => {
    const top = [m(1.4, 2.4), m(4, 2), m(6.4, 2.6)], fl = (q, dx, dy) => [q[0] + dx, Math.min(q[1] + dy, oy - 4)], sw = p.apron || 0, A = [top[0], fl(top[0], -0.6 + sw * 0.3, 4.4), fl(top[0], -1.2 + sw * 0.7, 9.4), fl(top[0], -1.4 + sw, 14.4)], C1 = [top[2], fl(top[2], 0.8 + sw * 0.3, 4.4), fl(top[2], 1.2 + sw * 0.7, 9.4), fl(top[2], 1.2 + sw, 14.4)];
    cloth(L, A, C1, SCORCH, ['3443', '34343', '23433', '22332', '11221'], { ends: [0.86, 0.94, 0.8, 1, 0.9, 0.76], hem: { M: EM, t: '1232', w: 1.1 }, line: { M: COAL, t: '1', at: 1, w: 1.8 } });
    shape(L, m, [[-5.2, 4.2, 1], [6.4, 4.4, 1], [6.6, 2.6, 1], [-5.2, 2.4, 1]], SCORCH, 3, { sharp: 1, top: 1, under: -2, back: -1 });
  }, { sep: INK });
  lay(st, (L) => {   // its strings, knotted at the small of his back
    const q = m(-5, 3.4), s = p.strings || TAIL0[2]; for (const [dx, a, n] of [[-1.4, -14, 3], [0.8, 2, 4]]) { let c = add(q, [dx, 0]); for (const z of s.slice(0, n)) { const e = add(c, dir(z + a), 2.8); L.line(Math.floor(c[0]), Math.floor(c[1]), Math.floor(e[0]), Math.floor(e[1]), SCORCH[a < 0 ? 3 : 4]); c = e; } }
    L.rect(R(q[0]) - 2, R(q[1]) - 1, 3, 2, SCORCH[4]); L.px(R(q[0]) - 1, R(q[1]) - 1, SCORCH[5]);
  }, { sep: INK });
  if (p.farOver) farArm();
  // the cap's tail from the crown of it, then the head
  const crown = add(g.nk, HEAD.tail[p.head] || [-6, -13]);
  lay(st, (L) => {   // one slack cone of it, its end singed
    const hang = p.hq ? tl[3] : tl[3].map((a, i) => Math.max(-116, Math.min([-84, -58, -20, 8][i], a)));   // never up over his head, nor into his neck
    const q = strand(crown, hang, 4); rag(L, q, [3.2, 2.9, 2.3, 1.7, 0.8], CLOTH, '1343', [1], { shade: (s) => (s > 0.8 ? -1 : 0) }); const e = q[q.length - 1]; L.rect(R(e[0]) - 1, R(e[1]) - 1, 2, 2, COAL[1]); L.rect(R(e[0]) - 1, R(e[1]) + 1, 2, 1, EM[2]);
  }, { sep: INK });
  headOn(st, HEAD, p, g.nk);
  if (!p.hq) lay(st, (L) => { const t = m.tilt || 0, i = add(crown, dir(118 - (HEAD.tail[p.head][1] > -12 ? 12 : 0)), 4.2); rag(L, [i, crown, add(crown, dir(tl[3][0]), 1.6)], [1.6, 2.4, 2.4], CLOTH, '343', [1]); });   // it is one cloth with the crown
  const near = () => {
    lay(st, (L) => {
      char(L, limbMask(L, aN.el, aN.wr, [[0, 2.8, 2.7], [0.35, 3, 2.7], [1, 2.1, 2.1]], 2.4, 1), along(aN.el, aN.wr, [[1, 0], [7.4, 0.4]]), warm, { bias: 0.12 });
      char(L, limbMask(L, aN.sh, aN.el, [[0, 3.6, 3.5], [0.4, 3.5, 3.3], [1, 2.7, 2.7]], 2.8, 1.6), along(aN.sh, aN.el, [[-0.6, 0], [5.4, -2], [6.6, 2], [11, 0]]), warm, { bias: 0.12 });
      stamp(L, HAND[p.nh], aN.wr);
    }, { sep: INK });
  };
  near();
  const d = finish(st, { foot: 60, bright: 99, body: p.box || bodyBox(K, st, g.nk, HEAD[p.head]), keep: (c) => FLAME.indexOf(c) > 2, tip: [aN.wr[0] - ox, aN.wr[1] - oy], after: p.dust ? (im) => { const L = new Img(im.w, im.h); for (const [x, r] of p.dust) puff(L, P([x, 0]), r, [COAL[2], COAL[3], COAL[4]]); im.blit(L, 0, 0, { under: true }); } : 0 });
  // where the core's own fire stands on him (src/flames.js, wicks): the near shoulder, his back, the skirts' burning foot, the off cuff
  const sk = pair(add(g.waist, [-3, -2]), add(g.waist, [4, 0]), tl[0], 4.8, 5)[0]; d.fl = [m(-8, 4.6), m(-7, 0), onFloor(st, [sk[3]])[0]].map((q) => [q[0] - ox, Math.min(-2, q[1] - oy)]);
  return d;
}
export const POSES = { IDLE, TELL };
// ---- what he does
const spring = springs(rig, IDLE, [{ at: 'waist', rest: TAIL0[0], k: 0.16, g: 0.16, c: 0.24, l: 6, f: 0.5 }, { at: 'waist', rest: TAIL0[1], k: 0.18, g: 0.16, c: 0.24, l: 6, f: 0.4 }, { at: 'waist', rest: TAIL0[2], k: 0.22, g: 0.12, c: 0.2, l: 4, f: 0.3 }, { at: 'nape', rest: TAIL0[3], k: 0.2, g: 0.1, c: 0.2, l: 5, f: 0.6 }]);
const HURT = { hip: [-5, 28], lean: -20, curl: -10, head: 'shut', an: [-30, 34], nh: 'wide', bn: 1, af: [9, 56], fh: 'wide', fn: [8, 3, -16], ff: [-10, 0, 0], tw: -1.6, hot: 1.4 };
const LIE = { hq: 3, an: [-13, 4.6], nh: 'wide', bn: 1, af: [-33, 4], fh: 'wide', fn: [6, 0, 0], ff: [16, 0, -84], tails: [[96, 92, 90, 90], [98, 94, 90, 90], [60, 20, 4, 0], [-20, -60, -88, -90]] };
const clips = {
  // the ember in his breast draws and dims with a breath he no longer needs; the arms never come down
  idle: { loop: 1, keys: spring([
    k(11, { hot: 0.9 }), k(8, { hot: 1, hip: [-3, 29.2], af: [22.4, 45.2] }), k(12, { hot: 1.16, hip: [-3, 29.6], lean: 9, curl: 12, an: [6.6, 31.4], af: [22.6, 46.4] }), k(8, { hot: 1.04, hip: [-3, 29.4], lean: 9, curl: 13, an: [6.6, 31], af: [22.4, 45.8] }), k(9, { hot: 0.94 }),
  ], true) },
  // from one foot over on to the other, never lifting them much, the arms ahead of him
  walk: { loop: 1, speed: 0.4583, keys: spring(stride(6, 2.75, 1.4, -1.6, 0.6, (j, a, b) => ({ hip: [-2, 28.2 + [0, -0.7, 0.4, 1][j % 4]], lean: 13 + a * 2.4, curl: 13, tw: -0.8 - b * 1.4, an: [7.6 + b * 2.6, 30.4 + a * 1.2], af: [22 - b * 2, 44.4 + a * 1.8], apron: b * 1.6, hot: 1 + 0.12 * a })), true) },
  // he throws his arms wide, the breast blazes, and he falls on your neck
  attack: { tell: [1, 'glint', 16], hit: { 3: [2, -54, 28, 46], 4: [2, -44, 26, 40] }, keys: spring([
    k(6, { hip: [-4, 28], lean: 4, curl: 8, an: [-6, 36], bn: -1, nh: 'wide', af: [20, 50], fh: 'wide', hot: 1.1 }),
    k(16, { ...TELL }),
    k(4, { ...TELL, hip: [-5, 27.6], lean: -13, an: [-26, 56], af: [18, 59], fn: [11, 2, -16], hot: 1.55 }),
    k(3, { hip: [6, 26.4], lean: 22, curl: 8, head: 'level', an: [22, 34], nh: 'hug', bn: 1, af: [24, 50], fh: 'hug', fn: [15, 0, 0], ff: [-9, 1, 30], tw: 2, hot: 1.5 }),
    k(6, { hip: [7, 25], lean: 27, curl: 17, head: 'down', an: [17, 27], nh: 'hug', bn: 1, af: [19, 36], fh: 'hug', fn: [15, 0, 0], ff: [-9, 1, 34], tw: 2, hot: 1.3 }),
    k(9, { hip: [6, 24.4], lean: 28, curl: 22, head: 'down', an: [15, 25], nh: 'hug', bn: 1, af: [17, 32], fh: 'hug', fn: [15, 0, 0], ff: [-9, 0.6, 26], tw: 1.6, hot: 0.8 }),
    k(8, { hip: [1, 27.4], lean: 17, curl: 17, an: [9, 28], af: [20, 39], fn: [11, 0, 0], ff: [-9, 0, 8], hot: 0.86 }),
  ]) },
  // bent double over his knees, coughing: what comes up is a breath of sparks, and it goes along the floor
  spit: { tell: [1, 'glint', 20], ev: { 3: 'sparks' }, pt: { 3: [24, -16] }, keys: spring([
    k(8, { hip: [-4, 27], lean: 14, curl: 16, head: 'down', an: [7, 25], af: [15, 28], hot: 0.84 }),
    k(22, { hip: [-8, 23.6], lean: 34, curl: 22, head: 'down', an: [8, 15.6], nh: 'hug', bn: -1, af: [14, 17], fh: 'hug', bf: -1, fn: [8, 0, 0], ff: [-12, 0, 0], tw: 0.6, hot: 1.36 }),
    k(6, { hip: [-9, 24.6], lean: 16, curl: 8, head: 'up', an: [6, 17], nh: 'hug', bn: -1, af: [13, 19], fh: 'hug', bf: -1, fn: [8, 0, 0], ff: [-12, 0, 0], tw: 0.6, hot: 1.7 }),
    k(4, { hip: [-1, 22], lean: 44, curl: 26, head: 'up', an: [10, 13], nh: 'hug', bn: -1, af: [17, 15], fh: 'hug', bf: -1, fn: [9, 0, 0], ff: [-12, 0, 18], tw: 1, hot: 1.3 }),
    k(12, { hip: [-1, 21.4], lean: 46, curl: 28, head: 'down', an: [10, 12.6], nh: 'hug', bn: -1, af: [17, 14.6], fh: 'hug', bf: -1, fn: [9, 0, 0], ff: [-12, 0, 20], tw: 1, hot: 0.6 }),
    k(10, { hip: [-3, 26], lean: 24, curl: 20, head: 'down', an: [7, 23], af: [16, 27], fn: [8, 0, 0], ff: [-10, 0, 6], hot: 0.74 }),
  ]) },
  // he folds his arms about himself and burns: a light blow then costs the hand that struck it
  huddle: { keys: spring([
    k(11, { hip: [-3, 26.6], lean: 12, curl: 18, head: 'down', an: [11, 27], bn: 1, af: [14, 28], hot: 1.2 }),
    ...[1.5, 1.76, 1.56, 1.8].map((hot, i) => k(10, { hip: [-4, 20.4 + (i % 2) * 0.5], lean: 24, curl: 32, head: 'down', an: [10, 17], nh: 'hug', bn: 1, af: [13, 20], fh: 'hug', bf: 1, fn: [8, 0, 0], ff: [-10, 0, 16], tw: 1, hot })),
    k(9, { hip: [-3, 27], lean: 12, curl: 18, an: [7, 31], af: [17, 40], hot: 0.84 }),
  ]) },
  hurt: { keys: spring([
    k(3, HURT),
    k(5, { hip: [-7, 25.4], lean: 8, curl: 20, head: 'wince', an: [-8, 29], nh: 'wide', bn: -1, af: [9, 36], fn: [5, 0, 0], ff: [-13, 0, 0], tw: 1, hot: 1.16 }),
    k(5, { hip: [-4, 27.4], lean: 9, curl: 17, head: 'down', an: [3, 29], af: [17, 40], fn: [7, 0, 0], ff: [-10, 0, 4], hot: 1 }),
  ]) },
  jump: { keys: spring([
    k(6, { hip: [-2, 20], lean: 26, curl: 20, head: 'down', an: [8, 16], af: [17, 20], fn: [9, 0, 0], ff: [-9, 0, 22], hot: 1.1 }),
    k(8, { hip: [0, 31], lean: 14, curl: 6, head: 'up', an: [-12, 45], bn: -1, nh: 'wide', af: [19, 54], fh: 'wide', fn: [8, 7, 14], ff: [-9, 4, 50], hot: 1.2 }),
    k(8, { hip: [0, 31], lean: 6, curl: 12, head: 'down', an: [-9, 44], bn: -1, nh: 'wide', af: [19, 52], fh: 'wide', fn: [9, 6, -10], ff: [-6, 8, 16], hot: 1.1 }),
  ]) },
  land: { keys: spring([
    k(4, { hip: [-1, 18.6], lean: 30, curl: 24, head: 'down', an: [7, 14], af: [17, 17], fn: [10, 0, 0], ff: [-10, 0, 24], hot: 1.2, dust: [[-14, 3], [17, 3]] }),
    k(6, { hip: [-2, 25], lean: 18, curl: 18, an: [8, 25], af: [19, 34], fn: [9, 0, 0], ff: [-9, 0, 6] }),
  ]) },
  // the arms go up for someone who is not there; then the fire has had all there was, and he goes over like a post, and out
  death: { ev: { 5: 'thud' }, keys: spring([
    k(4, HURT),
    k(8, { hip: [-4, 28.4], lean: -4, curl: -2, head: 'up', an: [-16, 55], nh: 'wide', bn: -1, af: [18, 58], fh: 'hug', fn: [6, 0, 0], ff: [-9, 0, 0], hot: 1.7 }),
    k(7, { hip: [-6, 26.6], lean: -14, curl: -4, head: 'up', an: [-20, 52], nh: 'wide', bn: -1, af: [12, 58], fh: 'hug', fn: [6, 0, -14], ff: [-8, 0, 0], hot: 1.1 }),
    k(5, { hip: [-9, 19], lean: -42, curl: -4, head: 'up', an: [-36, 25], nh: 'wide', bn: 1, af: [-2, 50], fh: 'wide', fn: [6, 1, -30], ff: [-2, 0, -10], hot: 0.8 }),
    k(4, { hip: [-11, 11], lean: -68, curl: 0, head: 'up', an: [-37, 4], nh: 'wide', bn: 1, af: [-20, 34], fh: 'wide', fn: [7, 2, -30], ff: [8, 1, -40], hot: 0.6 }),
    k(5, { hip: [-11, 6.4], lean: -86, curl: 0, head: 'shut', ...LIE, an: [-15, 10], af: [-31, 13], fn: [6, 3, -14], ff: [15, 4, -76], hot: 0.5, dust: [[-40, 4], [-14, 3], [8, 3]] }),
    k(8, { hip: [-11, 6], lean: -88, curl: 0, head: 'out', ...LIE, hot: 0.3 }),
    k(26, { hip: [-11, 6], lean: -88, curl: 0, head: 'out', ...LIE, hot: 0.16 }),
  ]) },
};
// the breath of sparks as it rolls: four keys, its foot on the floor, a low crest leaning the way it goes
const ROLL = [[[-6, 3], [0, 2], [5, 0]], [[-7, 2], [-1, 1], [5, 3]], [[-6, 1], [1, 3], [6, 2]], [[-7, 3], [0, 0], [5, 1]]];
const roll = ROLL.map((T) => { const o = new Img(26, 18), q = (x, y) => [13 + x, 15 + y]; o.rect(4, 15, 17, 1, FLAME[1]); o.rect(7, 15, 12, 1, FLAME[2]); T.forEach(([x, i], n) => { const g = TONGUES[i]; o.blit(g.img, R(q(x, 0)[0]) - g.piv[0], 14 - g.piv[1] + (g.img.h > 9 ? 1 : 0)); }); const c = FLAME[2]; o.rect(1, 13 - (T[0][1] % 3), 2, 1, c); o.rect(2, 9 + T[1][1], 1, 2, FLAME[1]); return { img: o, ox: 13, oy: 15 }; });
export const bakeKind = () => ({ clips: bakeClips(K, paint, finishTable(clips, rig, IDLE, (g, p, n) => (n === 'spit' ? [g.core[0], g.core[1]] : [g.aF.wr[0] + 5, g.aF.wr[1] - 2]))), shots: { roll } });
