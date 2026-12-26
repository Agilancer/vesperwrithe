// The Cutpurse: the smallest of the four and the quickest, bent low on the balls of his feet with both hands open. A blue-grey
// scarf wound about his head, a black mask with the eyes bare, a black jerkin with ochre sleeves, an ochre cloth pinned at his
// shoulder and down his back, and at his belt other men's purses.
import { eyes } from '../_visage.mjs';
import { lay, face, bodyBox, puff, onFloor, bodyOf, frameAt, shape, tube, rag, legOf, armTo, finish, stamp, add, sub, dir, len, clamp, R, INK, PAL, SKIN, LEATHER, BOOT, GOLD, NIGHT, down, cloth, pair, leg, hands, strand, OCHRE, HOSE, parse, DUST, at, headOn, k, stride, springs, arc, jab, angOf, glint, bakeClips, finishTable, running, SMEAR, mk, key, grid, Img } from './_thieves.mjs';
import { SNATCHER as HEAD } from './_faces.mjs';
export const K = { w: 7, h: 44 };
export const B = { TH: 12.4, SH: 11.4, UA: 9.2, FA: 8.8 };
const JET = [PAL.PHOBOS.hose[0], PAL.PHOBOS.black[2], PAL.PHOBOS.hose[2], PAL.PHOBOS.hose[3], PAL.PHOBOS.hose[4]], RED = PAL.PHOBOS.blood, MITT = PAL.PHOBOS.plate;
const HAND = hands(MITT, 2, SKIN, 3), FHAND = hands(MITT, 1, SKIN, 2);
const TH = parse(`
  --..+..
  ---.++.
  .--..+.
  ..--...
  -..-.+.
  --...+.`);
const SM = parse(`
  -..+..
  --..+.
  .--.+.
  ..--..
  -...+.`);
const SLV = parse(`
  -.-.+.
  --..++
  .--..+
  -.--+.
  --.-.+
  .-...+`);
const LEG = {
  cloth: JET, ci: 2, thigh: [[0, 3.9, 4], [0.4, 3.8, 3.8], [0.78, 3, 3], [1, 3.1, 3.1]], tmap: TH, kcap: 2.6, foot: 'soft',
  boot: BOOT, bi: 3, top: 0.46, shaft: [[0, 2.9, 2.7], [0.5, 2.7, 2.4], [1, 2.4, 2.4]], smap: SM, cuff: { h: 2.6, w: 0.6, w1: 1.1, M: OCHRE, i: 3 },
};
export const IDLE = { hip: [-3, 23], lean: 15, curl: 14, head: 'level', hx: 0, hy: 0, an: [14, 22], nh: 'palm', bn: 1, af: [17, 35], fh: 'pluck', bf: 1, fn: [7, 0, 0], ff: [-10, 0, 14], tw: 0 };
export const TELL = { hip: [-7, 20], lean: -4, curl: 14, head: 'level', an: [-26, 27], nh: 'claw', bn: 1, af: [17, 38], fh: 'point', bf: 1, fn: [9, 1, -16], ff: [-12, 0, 0], tw: -1.4, hx: 0.6, tails: [[-8, -4, -2, 0, 0], [0, 0, 0, 0]] };
export function rig(p, P = (q) => q) {
  const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), SN = m(-3.4 + p.tw, 12.4), SF = m(4 - p.tw, 12.6);
  return { m, hip, SN, SF, aN: armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn), aF: armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf), nk: m(1.8 + p.hx, 14.6 + p.hy), lN: legOf(P, hip, 1, p.fn, B), lF: legOf(P, hip, -1, p.ff, B), nape: m(-4.6, 13), tilt: m.tilt };
}
// your purse, pale gold cloth, its neck drawn tight; he holds it by the string
const purse = (L, q, a = 0) => shape(L, frameAt(q, a), [[-1, 1.6, 1], [1.4, 1.6, 1], [1.6, -0.6], [3.4, -3], [2.6, -5.8], [-2, -6], [-3.2, -3.4], [-1.4, -0.6]].map(([x, y, c]) => [x * 1.24, y * 1.3, c]), GOLD, 4, { planes: [[3, [[-5, -5], [1, -5.8], [5, -5], [5, -10], [-5, -10]]], [5, [[0.8, -1.6], [2.8, -3], [2.2, -4.4], [0.8, -3.2]]]], lines: [[1, [[-1.6, 0], [2, 0]]], [3, [[-1.4, -2.6], [-2, -5]]]], under: -1 });
const TAIL0 = [[-36, -31, -24, -16, -8], [-26, -21, -14, -8]];
export function paint(st, f, pose) {
  if (pose.tuck) return tucked(st, { ...IDLE, ...pose });
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, tl = p.tails || TAIL0;
  // the ochre cloth: two ends of it down his back, the under one in shadow
  lay(st, (L) => {
    // it is pinned at the shoulder, opens as it falls, and is cut to a long point: a dark band along its hem
    { const [A, Bb] = pair(add(g.nape, [1, 2]), add(g.nape, [4, 3.4]), tl[1], 4.8, 9); cloth(L, onFloor(st, A), onFloor(st, Bb), OCHRE, ['11', '121', '1211', '12101'], { ends: [0.62, 0.86, 1, 0.84, 0.66], hem: { M: LEATHER, t: '12', w: 1.4 } }); }
    { const [A, Bb] = pair(add(g.nape, [-3, -1]), add(g.nape, [3.6, -0.6]), tl[0], 4.9, 7); cloth(L, onFloor(st, A), onFloor(st, Bb), OCHRE, ['2211', '23211', '232212', '2432312', '2432312'], { ends: [0.7, 0.84, 1, 0.9, 0.76, 0.6], hem: { M: LEATHER, t: '33232', w: 1.4 } }); }
  }, { sep: INK });
  const farArm = () => lay(st, (L) => {
    tube(L, aF.sh, aF.el, [[0, 3.1, 3], [0.55, 3.2, 3], [1, 2.4, 2.4]], OCHRE, 2, { cap0: 2, cap1: 2, map: SLV }); tube(L, aF.el, aF.wr, [[0, 2.5, 2.4], [1, 2, 2]], OCHRE, 2, { cap0: 2, mark: ({ s }) => (s > 0.66 ? [MITT, 1, s < 0.78 ? 1 : undefined] : 0) });
    if (p.swag) purse(L, add(aF.wr, [3.4, 3]), p.swing || 0); stamp(L, FHAND[p.fh], aF.wr);
  }, { sep: INK });
  if (!p.farOver) farArm();
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK });
  lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  lay(st, (L) => {
    // the jerkin's short skirt, split over the thigh, and its body: black, close, laced down the front, one lit edge
    shape(L, m, [[-5, 4], [5.4, 4, 1], [6.6, 0], [6.8, -3.6, 1], [2.4, -2.6], [1.4, -4.6, 1], [-3, -4.8], [-6.2, -4, 1], [-6, 0]], JET, 2, { planes: [[1, [[-7, 4], [-2.6, 4], [-3, -6], [-7, -6]]], [3, [[4.4, 3], [7, 3], [7.4, -4], [5, -3.4]]]], lines: [[0, [[1.4, 2], [1.8, -4]]], [3, [[-1, 1], [-1.4, -3.6]]]], under: -1 });
    shape(L, m, [[-4.8, 13.8], [-1, 16], [4, 15.2], [6.2, 12], [6.6, 8], [5.6, 4.4], [5.2, 2.4, 1], [-4.8, 2.4, 1], [-5.4, 6.4], [-6.2, 10.6]], JET, 2, { planes: [[1, [[-8, 15], [-2.6, 15], [-2, 8], [-2.6, 1], [-8, 1]]], [3, [[2, 15], [6, 13], [6.8, 8], [5.6, 4], [4, 4.6], [4.4, 10]]], [4, [[5.4, 12.4], [6.6, 10.6], [6.6, 7.4], [5.8, 8]]]], lines: [[0, [[2.8, 13.4], [3.8, 9], [3, 3]]], [3, [[-0.6, 12], [0.4, 8], [-0.2, 4]]]] });
    for (const y of [10.6, 8, 5.6]) { const a = m(2.4, y), b = m(5, y - 0.6); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), LEATHER[4]); }
    // belt, and what hangs from it: his own pouch, and a red purse on a cut string
    shape(L, m, [[-5.4, 4.4, 1], [6, 4.4, 1], [6, 2, 1], [-5.4, 2, 1]], LEATHER, 3, { sharp: 1, top: 1, under: -1, back: -1 });
    { const b = m(3.6, 3.4); L.rect(R(b[0]) - 1, R(b[1]) - 1, 3, 3, GOLD[3]); L.px(R(b[0]), R(b[1]), LEATHER[0]); }
  }, { sep: INK });
  lay(st, (L) => {
    const sw = p.sw || 0, q = frameAt(m(0.6, 2.4), sw), r = frameAt(m(-4.4, 3.2), sw * 0.8);
    shape(L, q, [[-0.8, 0.4, 1], [1, 0.4, 1], [1.4, -1.6], [2.8, -4], [2, -6.4], [-1.6, -6.6], [-2.6, -4.2], [-1.2, -1.6]], RED, 3, { planes: [[2, [[-4, -4.4], [1, -5], [4, -4.4], [4, -8], [-4, -8]]], [4, [[0.6, -2], [2.6, -3.4], [1.6, -4.4], [0.2, -3.4]]]], lines: [[1, [[-1, -1], [1.4, -1]]]], under: -1 });
    shape(L, r, [[-2.8, 0.8], [2.4, 1], [3.2, -2], [2.6, -5.6], [-0.4, -6.6], [-3.4, -5.4], [-3.8, -2]], LEATHER, 4, { planes: [[3, [[-5, -2.2], [-0.4, -3], [4, -2.2], [4, -8], [-5, -8]]]], lines: [[1, [[-3.8, -1.8], [-0.4, -2.8], [3.2, -1.8]]], [5, [[-2.2, 0.2], [1.6, 0.4]]]], under: -1 });
    const b = r(-0.4, -2.4); L.rect(R(b[0]) - 1, R(b[1]) - 1, 2, 2, GOLD[4]);
  }, { sep: INK });
  // the cloth wound at his neck, over the near shoulder
  lay(st, (L) => shape(L, m, [[-6.6, 12], [-5.4, 14.6], [-2, 16.4], [3.6, 16], [6.4, 14], [6, 12.6], [3, 13.4], [0, 13], [-3, 12]], OCHRE, 3, { planes: [[2, [[-7, 13], [-3, 14], [0.6, 13.8], [0, 10], [-7, 9]]], [4, [[1.4, 16.4], [6.6, 14.4], [6.4, 13.4], [1.8, 14.6]]]], under: -1 }), { sep: INK });
  headOn(st, HEAD, p, g.nk);
  if (p.farOver) farArm();
  lay(st, (L) => {
    tube(L, aN.el, aN.wr, [[0, 2.7, 2.6], [0.5, 2.7, 2.4], [1, 2.1, 2.1]], OCHRE, 3, { cap0: 2.4, map: SLV, mark: ({ s, k }) => (s > 0.62 ? [MITT, 2, s < 0.76 ? 2 : k > 0.2 ? 1 : k > -0.5 ? 0 : -1] : 0) });
    tube(L, aN.sh, aN.el, [[0, 3.4, 3.4], [0.5, 3.6, 3.4], [0.86, 2.9, 2.9], [1, 2.6, 2.6]], OCHRE, 3, { cap0: 2.2, cap1: 2.4, map: SLV, mark: ({ s }) => (s > 0.84 && s < 0.96 ? -1 : 0) });
  }, { sep: INK });
  lay(st, (L) => { const q = m(-2 + p.tw, 12.6), x = R(q[0]) - 2, y = R(q[1]) - 2; L.rect(x, y + 1, 5, 3, GOLD[2]); L.rect(x + 1, y, 3, 5, GOLD[2]); L.rect(x + 1, y + 1, 3, 3, GOLD[3]); L.rect(x + 2, y + 1, 2, 2, GOLD[4]); L.px(x + 3, y + 1, GOLD[5]); }, { sep: INK });
  lay(st, (L) => stamp(L, HAND[p.nh], aN.wr), { sep: INK });
  for (const [x, y, a] of p.coins || []) lay(st, (L) => { const q = P([x, -y]); if (a) purse(L, q, a); else { L.rect(R(q[0]) - 1, R(q[1]) - 1, 3, 2, GOLD[4]); L.rect(R(q[0]), R(q[1]), 2, 1, GOLD[3]); } }, { sep: INK });
  if (p.trickle) { const f0 = p.fx, T = p.trickle; p.fx = (im, q) => { if (f0) f0(im, q); const [x, y] = add(q.aN.wr, [1, 5]); for (const [dx, dy] of [[0, 0], [1, 4], [-1, 9], [1, 15]].slice(0, T + 1)) im.rect(R(x) + dx, Math.floor(y) + dy + T, 1, 3, DUST[2 - (dy > 6 ? 1 : 0)]); }; }
  return finish(st, { foot: 60, body: p.box || bodyBox(K, st, g.nk, HEAD[p.head]), keep: (c) => eyes(c) || GOLD.slice(3).includes(c), tip: [aN.wr[0] - ox, aN.wr[1] - oy], after: p.fx ? (im) => p.fx(im, g) : 0, air: p.smear || p.dust ? (L) => { if (p.smear) p.smear(L, st, g); if (p.dust) for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST); } : 0 });
}
export const POSES = { IDLE, TELL };
// ---- what he does
const spring = springs(rig, IDLE, [{ at: 'nape', rest: TAIL0[0], k: 0.22, g: 0.12, c: 0.3, l: 10, f: -1.3 }, { at: 'nape', rest: TAIL0[1], k: 0.2, g: 0.12, c: 0.26, l: 9, f: -1 }]);
// how the cloth trails when he goes: out behind him, a wave running down it
const TRAIL = (j, a, amp) => [[0, -4, -8, -12, -16].map((d, i) => a - d + amp * Math.sin((j * Math.PI) / 2 - i * 0.8)), [8, 4, 0, -4].map((d, i) => a + d + 6 + amp * Math.sin((j * Math.PI) / 2 - 1 - i * 0.8))];
const HURT = { hip: [-5, 22], lean: -8, curl: -4, head: 'shut', an: [12, 34], nh: 'open', af: [6, 40], fh: 'open', bf: 1, fn: [8, 3, -18], ff: [-9, 0, 0], tw: -1 };
const run = (dur, s, o) => stride(dur, s, 1.4, -1.4, 1.5, (j, a, b) => ({ hip: [0, 21.6 + [0.4, -0.6, 0.6, 1.4][j % 4]], lean: 24 + [1, 2, 0, -1][j % 4], tw: -b * 1.2, sw: -a * 14, ...o(j, a, b) }));
// a tumble: he goes over on his own hands, tucked: a round back, his chin on his chest, his knees in his arms. a: how far round he is
const ball = (dur, x, y, a, hq, d) => k(dur, { tuck: [x, y, a], hq, head: 'down', dust: d });
export function tucked(st, p) {
  const [x, y, a] = p.tuck, F = frameAt(st.P([x, -y]), a), bone = (r, kn, an, pt) => ({ r: F(...r), kn: F(...kn), an: F(...an), pitch: pt + a });
  const lg = (g, far) => lay(st, (L) => leg(L, g, LEG, far), { sep: INK });
  lg(bone([-3, -5], [8, 3], [6, -7], 34), 1);
  lay(st, (L) => { shape(L, F, [[-9.6, -2], [-9, 4], [-5, 8.4], [1, 9.4], [6, 6], [7, 0], [4, -6], [-2, -9.4], [-7, -7.6]], JET, 2, { planes: [[1, [[0, 10], [8, 8], [8, -8], [1, -8]]]], under: -1 }); }, { sep: INK });
  lay(st, (L) => shape(L, F, [[-9.8, -1], [-9.6, 4.6], [-5.4, 9.2], [0.6, 10.4], [1.4, 8], [-3.6, 6], [-6.4, 2.4], [-6.8, -2]], OCHRE, 3, { planes: [[2, [[-7.4, 3], [-4, 7], [2, 8.6], [0, 5], [-6, -3]]]], lines: [[1, [[-8.6, -0.6], [-7.6, 4], [-3, 8]]]], under: -1 }), { sep: INK });
  headOn(st, HEAD, p, F(3.4, 5.4));
  lg(bone([-3.4, -5], [7, 3.6], [4.6, -7], 34), 0);
  lay(st, (L) => { tube(L, F(-1, 6.4), F(5, 0), [[0, 3.2, 3.2], [1, 2.6, 2.6]], OCHRE, 3, { cap0: 2, cap1: 2, map: SLV }); tube(L, F(5, 0), F(9, -3.4), [[0, 2.5, 2.5], [1, 2.1, 2.1]], MITT, 2, { cap0: 1, cap1: 2 }); }, { sep: INK });
  const ox = st.frame.ox, oy = st.frame.oy; return finish(st, { foot: 60, body: [-9, -24, 18, 24], tip: [0, -20], keep: (c) => eyes(c) || GOLD.slice(3).includes(c), air: p.dust ? (L) => { for (const [dx, r] of p.dust) puff(L, [ox + dx, oy], r, DUST); } : 0 });
}
const clips = {
  // never still: his weight goes from foot to foot, his fingers work, and his eye keeps dropping to your purse
  idle: { loop: 1, keys: spring([
    k(9, {}), k(7, { hip: [-3, 22.4], curl: 15, fh: 'open', af: [17.4, 34.4] }), k(8, { hip: [-2.4, 22], curl: 16, head: 'down', an: [15, 21.4], nh: 'pluck', af: [18, 34], sw: 3 }), k(12, { hip: [-2.2, 22], curl: 16, head: 'down', an: [15.6, 21.6], nh: 'claw', af: [18, 34.4], sw: 1 }),
    k(6, { hip: [-2.6, 22.6], an: [15, 22], nh: 'pluck', af: [17.6, 35] }), k(9, { hip: [-3.4, 23.2], an: [14, 22.4], af: [16.6, 35.6], sw: -2 }), k(4, { hip: [-3.6, 23.2], head: 'wink', an: [13.8, 22.6], af: [16.4, 35.8], sw: -1 }), k(7, { hip: [-3.4, 23.2], an: [14, 22.4], af: [16.6, 35.4] }),
  ], true) },
  walk: { loop: 1, speed: 1.5, keys: spring(run(3, 4.5, (j, a, b) => ({ an: [9 + b * 5, 21 + Math.abs(b) * 2], nh: 'pluck', af: [14 - b * 5, 28], fh: 'pluck', tails: TRAIL(j, -54, 6) })), true) },
  // off with it, flat out: bent forward, heels to his seat, and your purse held out before him where all the street can see it
  flee: { loop: 1, speed: 1.6667, keys: spring(running(4, 6.667, 1, -1, (j, a, b) => ({ hip: [-1, 21.2 + [0, -1.2, 0.6, 2.2][j % 4]], lean: 29 + [1, 2, 0, -2][j % 4], curl: 4, tw: -b * 1.8, sw: -a * 16, an: [1 - b * 12, 25 + Math.abs(b) * 5], nh: 'grip', bn: b > 0.2 ? -1 : 1, swag: 1, swing: [-14, -6, 8, 16][j % 4], af: [25, 32.6 + [0, -1, 0.4, 1.4][j % 4]], fh: 'grip', bf: 1, tails: TRAIL(j, -72, 9) })), true) },
  // "look over there": the far hand points, and the near one is already drawn back for your purse
  attack: { tell: [1, 'glint', 14], ev: { 3: 'swish' }, hit: { 3: [4, -34, 18, 26], 4: [4, -34, 18, 26] }, go: { 3: 1.2, 4: 0.5 }, keys: spring([
    k(5, { hip: [-4, 22], lean: 6, curl: 14, an: [-6, 22], nh: 'pluck', af: [16, 37], fh: 'open', fn: [8, 0, 0], ff: [-11, 0, 4], tw: -0.6 }),
    k(14, TELL),
    k(2, { ...TELL, hip: [-7.6, 19.4], lean: -6, an: [-26, 26], af: [16.6, 38.6], fn: [9, 2, -18] }),
    k(3, { hip: [5, 20], lean: 26, curl: 10, an: [25.6, 29], nh: 'pluck', bn: 1, af: [-8, 29], fh: 'open', bf: -1, fn: [13, 0, 0], ff: [-10, 2, 34], tw: 2, dust: [[-12, 3]] }),
    k(5, { hip: [5.6, 19.6], lean: 27, curl: 12, an: [24, 23], nh: 'grip', bn: 1, af: [-9, 28], fh: 'pluck', bf: -1, fn: [13, 0, 0], ff: [-10, 2, 36], tw: 2 }),
    k(6, { hip: [1, 21], lean: 12, curl: 14, an: [9, 28], nh: 'grip', af: [2, 24], fh: 'pluck', fn: [10, 0, 0], ff: [-9, 0, 8], tw: 0.6 }),
    k(6, { hip: [-2, 22.6], lean: 13, an: [11, 25], nh: 'pluck', af: [12, 31], fn: [8, 0, 0], ff: [-10, 0, 10] }),
  ]) },
  // a handful of the road: into the pouch, up behind his head with it running out between his fingers, and into your eyes
  hurl: { tell: [2, 'glint', 25], ev: { 5: 'grit' }, pt: { 5: [27, -44] }, keys: spring([
    k(6, { hip: [-4, 20], lean: 16, curl: 16, head: 'down', an: [-6, 20], nh: 'grip', bn: -1, af: [15, 30], fh: 'open', tw: -0.6 }),
    k(6, { hip: [-6, 22], lean: -2, curl: 6, an: [-19, 38], nh: 'grip', bn: -1, af: [16, 37], fh: 'open', fn: [8, 2, -14], ff: [-11, 0, 0], tw: -1.4, trickle: 1 }),
    k(12, { hip: [-7, 22], lean: -10, curl: 0, head: 'up', an: [-18, 49], nh: 'grip', bn: -1, af: [15, 40], fh: 'open', fn: [9, 5, -22], ff: [-10, 0, 0], tw: -1.8, trickle: 2 }),
    k(9, { hip: [-7.4, 21.4], lean: -12, curl: -1, head: 'up', an: [-19, 49], nh: 'grip', bn: -1, af: [15, 41], fh: 'open', fn: [9.4, 6, -24], ff: [-10, 0, 0], tw: -2, trickle: 3 }),
    k(4, { hip: [-7.8, 20.6], lean: -14, curl: -2, head: 'up', an: [-20, 47], nh: 'grip', bn: -1, af: [15, 42], fh: 'open', fn: [9.6, 5, -22], ff: [-10, 0, 0], tw: -2.2, trickle: 1 }),
    k(4, { hip: [3, 21], lean: 20, curl: 8, an: [22, 34.6], nh: 'open', bn: 1, af: [-7, 28], fh: 'pluck', bf: -1, fn: [12, 0, 0], ff: [-10, 1, 28], tw: 2, dust: [[12, 3]] }),
    k(8, { hip: [4, 20], lean: 25, curl: 12, an: [22, 27], nh: 'open', bn: 1, af: [-8, 27], fh: 'pluck', bf: -1, fn: [12, 0, 0], ff: [-10, 1, 32], tw: 2 }),
    k(7, { hip: [0, 21.6], lean: 17, curl: 14, an: [13, 23], nh: 'pluck', af: [8, 27], fn: [9, 0, 0], ff: [-10, 0, 14], tw: 0.6 }),
  ]) },
  // his guard: over and under your blade, and up behind you
  tumble: { go: { 0: 2.2, 1: 3.4, 2: 3.4, 3: 3.4, 4: 3, 5: 1 }, keys: spring([
    k(3, { hip: [1, 19], lean: 46, curl: 34, head: 'down', an: [17, 6], nh: 'pluck', af: [20, 7], fh: 'pluck', fn: [2, 0, 24], ff: [-13, 1, 46], dust: [[-14, 3]] }),
    ball(3, 2, 14, 96, 1), ball(3, 3, 12, 188, 2), ball(3, 2, 11, 276, 3, [[-9, 3]]), ball(3, 0, 12, 356, 0),
    k(4, { hip: [-4, 16], lean: 32, curl: 26, head: 'down', an: [12, 9], nh: 'pluck', af: [17, 13], fh: 'pluck', fn: [6, 0, 0], ff: [-8, 0, 30], dust: [[11, 3]], tails: TAIL0 }),
    k(5, { hip: [-4, 20], lean: 22, curl: 18, an: [12, 17], nh: 'pluck', af: [16, 26], fh: 'open', fn: [8, 0, 0], ff: [-9, 0, 20], tails: TAIL0 }),
  ]) },
  hurt: { keys: spring([
    k(3, HURT),
    k(4, { hip: [-7, 19.6], lean: 14, curl: 26, head: 'wince', an: [2, 24], nh: 'grip', af: [7, 23], fh: 'grip', fn: [4, 0, 0], ff: [-13, 0, 0], tw: 0.6 }),
    k(5, { hip: [-5, 21], lean: 20, curl: 22, head: 'down', an: [4, 23], nh: 'grip', af: [9, 23], fh: 'grip', fn: [5, 0, 0], ff: [-12, 0, 8] }),
  ]) },
  jump: { keys: spring([
    k(6, { hip: [-3, 16], lean: 30, curl: 18, head: 'down', an: [-8, 14], nh: 'pluck', bn: -1, af: [6, 13], fh: 'pluck', bf: 1, fn: [6, 0, 0], ff: [-9, 0, 24] }),
    k(8, { hip: [0, 27], lean: 14, curl: 4, head: 'up', an: [15, 43], nh: 'open', af: [17, 45], fh: 'open', fn: [9, 13, 10], ff: [-9, 4, 56] }),
    k(8, { hip: [0, 25], lean: 8, curl: 16, head: 'down', an: [-13, 37], nh: 'open', bn: -1, af: [18, 38], fh: 'open', fn: [9, 6, -8], ff: [-6, 9, 20] }),
  ]) },
  land: { keys: spring([
    k(4, { hip: [-1, 14], lean: 34, curl: 22, head: 'down', an: [10, 5], nh: 'pluck', af: [15, 7], fh: 'pluck', fn: [8, 0, 0], ff: [-10, 0, 26], dust: [[-14, 3], [15, 3]] }),
    k(6, { hip: [-2, 20], lean: 22, curl: 17, an: [12, 18], af: [16, 28] }),
  ]) },
  // cut down with his hand still out: the purse gets away from him, he goes down on his knees after it and then on his face, and
  // his fingers stop a hand's breadth short
  death: { ev: { 3: 'knees', 5: 'thud', 6: 'spill' }, keys: spring([
    k(4, HURT),
    k(4, { hip: [-5, 21], lean: 6, curl: 8, head: 'up', an: [16, 34], nh: 'open', af: [2, 24], fh: 'grip', fn: [7, 0, 0], ff: [-10, 0, 10], coins: [[23, 43, 20]], sw: 12 }),
    k(5, { hip: [-5, 17.6], lean: 14, curl: 14, head: 'up', an: [18, 28.6], nh: 'open', af: [4, 22], fh: 'grip', fn: [1, 0, 24], ff: [-15, 0, 60], coins: [[30, 40, 80], [25, 46]] }),
    k(5, { hip: [-6, 15], lean: 24, curl: 16, head: 'level', an: [19, 21], nh: 'open', af: [6, 18], fh: 'grip', fn: [-18, 0.4, 152], ff: [-15, 0.4, 150], coins: [[34, 28, 150], [29, 36], [38, 34]], dust: [[-3, 3]] }),
    k(4, { hip: [-9, 11], lean: 58, curl: 14, head: 'down', an: [15, 10], nh: 'open', af: [21, 11], fh: 'open', fn: [-26, 0.4, 158], ff: [-23, 0.4, 156], coins: [[37, 11, 200], [32, 18], [43, 18]] }),
    k(4, { hip: [-12, 7.4], lean: 84, curl: 0, head: 'wince', hx: 1.4, an: [2, 5], nh: 'pluck', bn: -1, af: [24, 5], fh: 'pluck', fn: [-33, 0.6, 160], ff: [-30, 1.4, 164], coins: [[39, 7, 250], [32, 6], [46, 8]], dust: [[-6, 4], [15, 3]], tails: [[-112, -110, -106, -100, -94], [-104, -100, -96, -92]] }),
    k(5, { hip: [-12, 7], lean: 87, curl: 0, head: 'out', hx: 2.2, an: [-5, 3.4], nh: 'pluck', bn: -1, af: [25.4, 3.6], fh: 'palm', fn: [-34, 0.4, 162], ff: [-31, 0.4, 166], coins: [[40, 6, 280], [32, 1.6], [48, 2]], tails: [[-98, -94, -88, -82, -76], [-96, -92, -90, -88]] }),
    k(30, { hip: [-12, 6.8], lean: 88, curl: 0, head: 'out', hx: 2.4, hy: -0.4, an: [-6, 2.8], nh: 'pluck', bn: -1, af: [25.4, 2.8], fh: 'pluck', fn: [-34, 0.4, 162], ff: [-31, 0.4, 166], coins: [[40.6, 6, 276], [32, 1.6], [49, 1.6]], tails: [[-94, -90, -82, -74, -66], [-94, -90, -88, -86]] }),
  ]) },
};
// the grit in the air: a fistful of pale road sand going out in a cone, its thick clumps ahead and the darker dust after them
const G0 = key({ abcd: [PAL.ENV.creamH, 1] });
const GRIT = [[`
    ....cc...
    .bbcdd...
    .bb.ddcc.
    aab..cddd
    aa.bb.ddd
    ...bbcc..
    ....ccc..`, [5, 4]], [`
    .........ccc..
    ....bbb..cdd..
    ....bb....dd..
    aa.......cc.dd
    aab..ccc..cddd
    .bb..cdd..cdd.
    ......dd......
    ...bb...ccc...
    ...bb...cdd...
    .........dd...`, [7, 5]], [`
    ............ccc...
    ......bb....cddd..
    .....bbb.....dd...
    .................c
    aa.......ccc...cdd
    aaa.bb...cddd..cdd
    ....bbb...dd......
    .............cc...
    ......bb....cddd..
    .....bbb....cdd...
    ......b...........`, [9, 6]], [`
    ..............ccc.
    ......bbb.....cdd.
    ......bb..........
    ................cc
    aa........bcc..cdd
    aa..bbb...bcc.....
    .....bb...........
    ............ccc...
    ............cdd...
    ......bb..........
    ......bbb.........`, [9, 6]]].map(([g, o]) => { const m = mk(g, G0, o); return { img: m.img, ox: o[0], oy: o[1] }; });
// and the purse in his fist while he has it (src/foes/redo/snatcher.js lays it in whichever hand the key has), and a coin that gets away
const bit = (w, h, o, f) => { const L = new Img(w, h); f(L); const I = new Img(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = L.get(x, y); if (c) I.px(x, y, c); else if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => L.get(x + a, y + b))) I.px(x, y, INK); } return { img: I, ox: o[0], oy: o[1] }; };
const SWAG = bit(14, 16, [6, 3], (L) => purse(L, [6.5, 4], 0));
const COIN = [(L) => { L.rect(1, 1, 3, 3, GOLD[4]); L.rect(1, 1, 2, 1, GOLD[5]); L.px(3, 3, GOLD[3]); }, (L) => { L.rect(2, 1, 1, 3, GOLD[4]); L.px(2, 1, GOLD[5]); }, (L) => { L.rect(1, 2, 3, 1, GOLD[4]); L.px(1, 2, GOLD[5]); }].map((f) => bit(5, 5, [2, 4], f));
// where his near fist is, key by key: what he has stolen hangs from it
for (const n of ['idle', 'walk', 'attack', 'jump', 'land', 'hurt']) clips[n].hand = clips[n].keys.map(({ p }) => rig({ ...IDLE, ...p }).aN.wr.map(Math.round));
export const bakeKind = () => ({ clips: bakeClips(K, paint, finishTable(clips, rig, IDLE, (g, p, n) => (n === 'attack' ? add(g.aF.wr, [8, 0]) : g.aN.wr))), shots: { grit: GRIT, purse: [SWAG], coin: COIN } });
