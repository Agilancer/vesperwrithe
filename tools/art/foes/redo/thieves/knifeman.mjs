// The Knife-thrower: a long loose man who never hurries. A green hood with a beak to it, a red scarf over his mouth, one steel
// shoulder, a tan jerkin over a red shirt, red breeches in tall boots, an ochre sash, and slung across his hip a broad belt with
// its row of knives. He stands with his weight on his back leg, a knife turning in his fingers, and measures you.
import { eyes } from '../_visage.mjs';
import { lay, face, bodyBox, puff, onFloor, bodyOf, frameAt, shape, tube, legOf, armTo, finish, stamp, add, sub, dir, len, clamp, R, INK, PAL, SKIN, LEATHER, BOOT, GOLD, NIGHT, STEEL, SLATE, mk, cloth, pair, leg, hands, glint, OCHRE, SPLATE, parse, DUST, headOn, k, stride, springs, arc, jab, angOf, bakeClips, finishTable, air, missile, SMEAR } from './_thieves.mjs';
import { KNIFEMAN as HEAD, MOSS } from './_faces.mjs';
export const K = { w: 7, h: 50 };
export const B = { TH: 14.4, SH: 13.4, UA: 10, FA: 9.6 };
const RED = PAL.PHOBOS.blood, TAN = PAL.FOLK.apron, MITT = PAL.PHOBOS.leather, PLATE = SLATE.slice(0, 6);
const HAND = hands(MITT, 2, SKIN, 3), FHAND = hands(MITT, 2, SKIN, 2);
const TH = parse(`
  --..+...
  ---..++.
  .--..++.
  -.--..+.
  ..--..+.
  -..--...
  --...++.`);
const SM = parse(`
  -.-.+.
  --..+.
  .--...
  ..--+.
  -..-..
  --..+.`);
const SLV = parse(`
  -.-.+.
  --..+.
  .--..+
  -..-+.
  .--.+.`);
const LEG = {
  cloth: RED, ci: 2, thigh: [[0, 4, 4.4], [0.4, 4.2, 4.2], [0.78, 3.4, 3.4], [1, 3.4, 3.3]], tmap: TH, kcap: 2.8, foot: 'heel',
  boot: BOOT, bi: 3, top: 0.12, shaft: [[0, 3.2, 3], [0.36, 3.4, 2.7], [0.85, 2.5, 2.3], [1, 2.6, 2.5]], smap: SM, cuff: { h: 3.4, w: 0.5, w1: 1.3, i: 4 },
};
export const IDLE = { hip: [0, 29], lean: -5, curl: 11, head: 'level', hx: 0, hy: 0, an: [13.4, 33.6], nh: 'grip', knife: 120, bn: 1, af: [9.6, 25], fh: 'pluck', bf: 1, fn: [11, 0, 0], ff: [-7, 0, 0], tw: 0 };
export const TELL = { hip: [-5, 27.6], lean: -14, curl: 2, head: 'level', an: [-19, 49], nh: 'grip', knife: 232, bn: -1, af: [20, 34], fh: 'thumb', bf: 1, fn: [13, 0, -22], ff: [-9, 0, 0], tw: -1.6, hx: 0.8 };
export function rig(p, P = (q) => q) {
  const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), SN = m(-4.4 + p.tw, 14), SF = m(4 - p.tw, 12);
  return { m, hip, SN, SF, aN: armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn), aF: armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf), nk: m(1 + p.hx, 17.4 + p.hy), lN: legOf(P, hip, 1, p.fn, B), lF: legOf(P, hip, -1, p.ff, B), nape: m(-4, 16), waist: m(-4.6, 4), tilt: m.tilt };
}
// a throwing knife: a leaf of bright steel swelling toward its point, a bound grip and a ring to hang it by
export function knife(L, w, a, o = {}) {
  const u = dir(a), n = [u[1], -u[0]], q = (s, t = 0) => add(add(w, u, s), n, t), up = n[1] < 0 || (n[1] < 0.2 && n[0] > 0) ? 1 : -1, gl = o.gl;
  tube(L, q(-3.6), q(2.6), [[0, 1.3, 1.3], [1, 1.2, 1.2]], LEATHER, 3, { cap0: 0.8, cap1: 0 });
  L.poly([q(2.6, 1.2), q(6, 1.4), q(10.4, 2.3), q(16.4, 0), q(10.4, -2.1), q(6, -1.3), q(2.6, -1.2)], (x, y) => { const d = [x + 0.5 - w[0], y + 0.5 - w[1]], s = d[0] * u[0] + d[1] * u[1], t = (d[0] * n[0] + d[1] * n[1]) * up; return gl !== undefined && Math.abs(s - 4 - gl * 9) < 1.4 ? STEEL[4] : t > 0.3 ? STEEL[4] : t > -0.7 ? STEEL[3] : STEEL[2]; });
  const a1 = q(2.8, 2), b1 = q(2.8, -2); L.line(R(a1[0]), Math.floor(a1[1]), R(b1[0]), Math.floor(b1[1]), GOLD[3]);
}
const SHEATHED = mk(`
  .hi..
  .hi..
  .ggg.
  .hi..
  .hi..
  .wsd.
  .ssd.
  .ssd.
  ssd..
  ssd..
  .d...`, { h: LEATHER[4], i: LEATHER[3], g: GOLD[3], w: STEEL[4], s: STEEL[2], d: STEEL[1] }, [2, 4]);
const TAIL0 = [[-24, -16, -10, -6], [-10, -6, -2, 0], [-58, -34, -18, -8]];
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, tl = p.tails || TAIL0;
  // behind him: the scarf's two ends from the knot at his nape, and the ends of the ochre sash
  lay(st, (L) => {
    { const [A, Bb] = pair(add(g.waist, [-1, 0]), add(g.waist, [4, 1]), tl[1], 4.2, 3); cloth(L, onFloor(st, A), onFloor(st, Bb), OCHRE, ['1221', '12121'], { ends: [0.86, 1, 0.8] }); }
    { const [A, Bb] = pair(add(g.waist, [-2.6, 0]), add(g.waist, [2, 1]), tl[0], 4.4, 3); cloth(L, onFloor(st, A), onFloor(st, Bb), OCHRE, ['3432', '24321'], { ends: [0.8, 1, 0.9, 0.74], hem: { M: OCHRE, t: '5454', w: 1.2 } }); }
    { const [A, Bb] = pair(add(g.nape, [-1, 2]), add(g.nape, [1, -1]), tl[2].map((a) => a + 22), 4, 3); cloth(L, A, Bb, RED, ['121', '1211'], { ends: [0.8, 1, 0.86] }); }
    { const [A, Bb] = pair(add(g.nape, [-1, 1.4]), add(g.nape, [0.6, -2.4]), tl[2], 4.4, 4); cloth(L, A, Bb, RED, ['343', '2432', '24321'], { ends: [0.84, 1, 0.76] }); }
  }, { sep: INK });
  const farArm = () => lay(st, (L) => {
    tube(L, aF.sh, aF.el, [[0, 3.2, 3], [0.5, 3.1, 2.9], [1, 2.5, 2.5]], MITT, 1, { cap0: 2, cap1: 2, map: SLV }); tube(L, aF.el, aF.wr, [[0, 2.6, 2.5], [0.4, 2.7, 2.4], [1, 2, 2]], MITT, 1, { cap0: 2, mark: ({ p: q }) => (Math.floor(q) % 3 === 0 ? -1 : 0) });
    if (!p.fan) stamp(L, FHAND[p.fh], aF.wr);
  }, { sep: INK });
  // three of them spread in his off hand, like a hand of cards
  const fan = () => { if (!p.fan) return; const w = add(aF.wr, [2, 0]); for (const d of [-1, 1, 0]) lay(st, (L) => knife(L, w, p.fan[0] + d * p.fan[1], { gl: p.gl2 }), { sep: INK }); lay(st, (L) => stamp(L, FHAND.grip, aF.wr), { sep: INK }); };
  if (!p.farOver) { farArm(); fan(); }
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK });
  lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  lay(st, (L) => {
    // a red shirt under a tan jerkin that stops at the hip, its skirt cut in two tabs
    shape(L, m, [[-4.8, 4], [5.4, 4, 1], [6.8, 0], [6.6, -2.6, 1], [1.8, -1.8], [1, -4, 1], [-3, -4.4], [-6, -3.6, 1], [-5.8, 0]], TAN, 4, { planes: [[3, [[-7, 4], [-2.8, 4], [-3, -6], [-7, -6]]], [5, [[4, 3], [7, 3], [7.2, -4], [5, -3]]]], lines: [[1, [[1, 2], [1.4, -4]]]], under: -1 });
    shape(L, m, [[-4.6, 16], [-0.8, 17.6], [4.2, 16.8], [6.6, 13.4], [7, 9.4], [5.6, 5], [5.4, 3, 1], [-4.6, 3, 1], [-5, 7], [-5.8, 12]], TAN, 4, { planes: [[3, [[-8, 17], [-2.6, 17], [-2.2, 9], [-2.8, 2], [-8, 2]]], [5, [[2, 17], [6.4, 15], [7, 9.4], [5.6, 5], [3.4, 5], [4, 10]]]], lines: [[1, [[2.6, 16], [3.4, 10], [2.6, 4]]], [3, [[-2, 11], [1.6, 9.4]]], [3, [[-3, 7.6], [1.4, 6.4]]]] });
    shape(L, m, [[1.6, 17, 1], [6, 16, 1], [6.8, 12.4], [4.2, 10.6, 1], [2.6, 13]], RED, 3, { sharp: 1, planes: [[2, [[1, 18], [3.4, 16], [3.4, 10], [1, 10]]]], top: 0, under: -1, back: 0 });
  }, { sep: INK });
  // the knife belt, slung low over the near hip: three of them, grips up, points down, bright below the dark leather
  lay(st, (L) => {
    const h = frameAt(m(-1, 1.4), clamp((p.hipTurn ?? 0) + 5, -40, 40));
    if (p.belt !== 0) for (const x of [-5.4, -1.2, 3]) { const c = h(x + 1.4, -1.6); stamp(L, SHEATHED, [R(c[0]), R(c[1])]); }
    shape(L, h, [[-5.8, 1.4, 1], [6.4, 1.4, 1], [6.2, -1.6, 1], [-5.8, -1.6, 1]], LEATHER, 2, { sharp: 1, top: 1, under: -1, back: 0 }); for (const x of [-3.2, 1, 5]) { const c = h(x, 0.4); L.rect(R(c[0]), R(c[1]), 1, 2, GOLD[3]); }
  }, { sep: INK });
  // the hood's cape over his shoulders, cut in dags, then the head
  lay(st, (L) => shape(L, m, [[-6.4, 11], [-6.6, 14], [-4, 17.4], [2, 18.6], [6, 16.4], [7.4, 13.6], [6.4, 11.8, 1], [5, 13.4, 1], [3.4, 10.8, 1], [1.6, 13, 1], [-0.4, 10, 1], [-2.4, 12.4, 1], [-4.6, 9.6, 1]], MOSS, 3, { planes: [[2, [[-8, 18], [-3.4, 18], [-3, 9], [-8, 9]]], [4, [[1, 19], [6, 17], [7.4, 14], [3, 14.6]]]], lines: [[1, [[-1.6, 17], [-1.4, 12]]], [2, [[2.4, 17], [3, 13]]]], under: -1 }), { sep: INK });
  lay(st, (L) => shape(L, m, [[-0.6, 17], [3, 18.4], [7.4, 17.4], [8, 14], [5.4, 11.2], [4, 8.6, 1], [2, 11.4], [0, 14]], RED, 2, { planes: [[1, [[-2, 18], [2, 18], [3, 8], [-2, 8]]], [3, [[5, 18], [8, 17], [8, 13.6], [5.4, 13.6]]]], lines: [[1, [[1, 16], [4, 13.4], [7.6, 14]]]], under: -1 }), { sep: INK });
  if (p.farOver) { farArm(); fan(); }
  const kn = () => { if (p.knife !== undefined && p.knife !== null) lay(st, (L) => knife(L, add(aN.wr, p.kd || [1.6, 0]), p.knife, { gl: p.gl }), { sep: INK }); };
  const near = () => {
    kn();
    lay(st, (L) => {
      tube(L, aN.el, aN.wr, [[0, 2.8, 2.7], [0.4, 2.9, 2.5], [1, 2.1, 2.1]], MITT, 2, { cap0: 2.4, mark: ({ s, p: q, k }) => (s < 0.16 ? [RED, 3, -1] : Math.floor(q) % 3 === 0 ? -1 : 0) });
      tube(L, aN.sh, aN.el, [[0, 3.2, 3.2], [0.5, 3.2, 3], [1, 2.6, 2.6]], RED, 3, { cap0: 2, cap1: 2.4, map: SLV });
      // the one steel shoulder: three lames, a rolled edge
      const an = (Math.atan2(aN.el[0] - aN.sh[0], aN.el[1] - aN.sh[1]) * 180) / Math.PI, F = frameAt(aN.sh, clamp(m.tilt * 0.4 - an * 0.6, -130, 60));
      shape(L, F, [[-4.8, -4.6, 1], [4, -5, 1], [4.6, -1.6], [3.8, 2.2], [0.6, 4.4], [-3.2, 3.4], [-5.2, 0]], PLATE, 3, { planes: [[2, [[-7, 4], [-2.8, 4], [-3, -7], [-7, -7]]], [4, [[-0.6, 5], [5, 3], [5, -1.4], [1, -0.4]]], [5, [[0.6, 4.2], [3.4, 2.4], [3.6, 0.8], [1.2, 1.8]]]], lines: [[1, [[-5.4, -1.4], [0, -1], [5, -1.8]]], [5, [[-0.4, -2.2], [4.4, -2.8]]], [4, [[-3.8, -2.4], [-0.6, -2.2]]]], top: 1, under: -1 });
    }, { sep: INK });
    lay(st, (L) => stamp(L, HAND[p.nh], aN.wr), { sep: INK });
  };
  if (p.armUnder) near();
  headOn(st, HEAD, p, g.nk);
  if (!p.armUnder) near();
  if (p.loose) lay(st, (L) => knife(L, P([p.loose[0], -p.loose[1]]), p.loose[2]), { sep: INK });
  return finish(st, { foot: 60, bright: 99, body: p.box || bodyBox(K, st, g.nk, HEAD[p.head]), keep: (c) => eyes(c) || STEEL.slice(2).includes(c) || c === GOLD[3], tip: [aN.wr[0] - ox, aN.wr[1] - oy], after: p.fx ? (im) => p.fx(im, g) : 0, air: p.smear || p.dust ? (L) => { if (p.smear) p.smear(L, st, g); if (p.dust) for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST); } : 0 });
}
TELL.fx = (im, g) => glint(im, add(add(g.aN.wr, [1.6, 0]), dir(TELL.knife), 13), 3);
export const POSES = { IDLE, TELL };
// ---- what he does
const spring = springs(rig, IDLE, [{ at: 'waist', rest: TAIL0[0], k: 0.16, g: 0.16, c: 0.22, l: 8, f: 0.5 }, { at: 'waist', rest: TAIL0[1], k: 0.14, g: 0.16, c: 0.2, l: 8, f: 0.4 }, { at: 'nape', rest: TAIL0[2], k: 0.2, g: 0.1, c: 0.24, l: 9, f: -0.7 }]);
const tipOf = (a, n = 15) => (g) => add(add(g.aN.wr, [1.6, 0]), dir(a), n), twinkle = (a, r = 3) => (im, g) => glint(im, tipOf(a, 13)(g), r);
const HURT = { hip: [-3, 28], lean: -17, curl: -9, head: 'shut', an: [9, 24], nh: 'grip', knife: 60, af: [10, 52], fh: 'open', bf: 1, fn: [11, 4, -20], ff: [-8, 0, 0], tw: -1.2 };
const clips = {
  // he rolls the knife along his fingers; and once in a while up goes the thumb, one eye shuts, and he has the length of you
  idle: { loop: 1, keys: spring([
    k(12, {}), k(8, { hip: [0, 28.6], curl: 12, an: [13.4, 33], knife: 116, af: [9.4, 24.4] }), k(5, { hip: [0, 28.6], curl: 12, an: [13, 33], knife: 160, kd: [2, -2], nh: 'open', af: [9.4, 24.4] }), k(5, { hip: [0, 28.8], an: [13, 33.6], knife: 26, kd: [4, -3], nh: 'open', af: [9.6, 24.6] }), k(9, { an: [13.4, 33.6], knife: 124, gl: 0.7 }),
    k(6, { lean: -7, an: [11, 29.4], knife: 108, af: [16, 34], fh: 'open' }), k(9, { hip: [-0.6, 29.2], lean: -9, curl: 9, an: [9, 26.4], af: [21, 42.6], fh: 'thumb', head: 'level', knife: 100 }), k(20, { hip: [-0.8, 29.2], lean: -9, curl: 9, an: [9, 26.2], af: [21, 43], fh: 'thumb', head: 'wink', knife: 100 }), k(6, { hip: [-0.4, 29], lean: -7, an: [11, 30], knife: 110, af: [16, 33], fh: 'open' }),
  ], true) },
  // he strolls: heels first, the knife swinging at the end of a loose arm
  walk: { loop: 1, speed: 0.7, keys: spring(stride(5, 3.5, 1.6, -1, 1, (j, a, b) => ({ hip: [0, 28.6 + [0, -0.5, 0.5, 1][j % 4]], lean: 1 + [0, 1, 0, -1][j % 4], curl: 9, tw: -b * 1.1, an: [6 + b * 6, 25.6 + Math.abs(b) * 1.4], knife: 78 + b * 16, af: [8 - b * 9, 27 + Math.abs(b) * 1.6], fh: 'pluck' })), true) },
  // one knife, from behind his shoulder, laid along his thumb
  attack: { tell: [1, 'glint', 14], ev: { 3: 'knife' }, pt: { 3: [28, -42] }, keys: spring([
    k(6, { hip: [-2, 28.6], lean: -8, curl: 8, an: [-9, 40], bn: -1, knife: 206, af: [19, 38], fh: 'open', tw: -0.8 }),
    k(14, { ...TELL, fx: twinkle(232) }),
    k(3, { ...TELL, hip: [-5.8, 27], lean: -16, an: [-20, 48], knife: 236, fn: [13.4, 1, -24] }),
    k(3, { hip: [4, 27.4], lean: 14, curl: 11, tw: 2, an: [23.6, 37], bn: 1, nh: 'open', knife: null, af: [-9, 31], fh: 'pluck', bf: -1, fn: [14, 0, 0], ff: [-9, 1, 28], smear: air(212, (g) => add(g.aN.wr, [4, 0]), { gap: 12 }) }),
    k(6, { hip: [5, 26.6], lean: 20, curl: 14, tw: 2, an: [20, 27], bn: 1, nh: 'open', knife: null, af: [-10, 29], fh: 'pluck', bf: -1, fn: [14, 0, 0], ff: [-9, 1, 32] }),
    k(7, { hip: [2, 28], lean: 8, curl: 12, tw: 0.6, an: [-3, 25], bn: -1, nh: 'grip', knife: null, af: [6, 30], fn: [12, 0, 0], ff: [-8, 0, 8], head: 'down' }),
    k(5, { hip: [0.6, 28.8], lean: -2, an: [6, 27], knife: 96, gl: 0.6 }),
  ]) },
  // too near for that: the off hand out to hold you there, the knife back at his hip, and in under the ribs
  stab: { tell: [1, 'glint', 14], hit: { 3: [12, -35, 34, 8], 4: [12, -35, 34, 8] }, go: { 3: 1 }, keys: spring([
    k(5, { hip: [-2, 27], lean: 4, curl: 12, an: [-7, 29.6], bn: 1, knife: 92, af: [17, 38], fh: 'open', tw: -0.8 }),
    k(15, { hip: [-7, 22.6], lean: 4, curl: 13, head: 'down', an: [-17, 28], bn: 1, knife: 89, af: [18, 38], fh: 'open', fn: [13, 0, 0], ff: [-14, 0, 14], tw: -2, fx: twinkle(88) }),
    k(2, { hip: [-8, 22], lean: 3, curl: 13, head: 'down', an: [-19, 27.6], bn: 1, knife: 90, af: [18.6, 39], fh: 'open', fn: [13, 1, -10], ff: [-14, 0, 10], tw: -2.2 }),
    k(3, { hip: [8, 24.6], lean: 20, curl: 8, an: [31, 31], bn: 1, knife: 91, af: [-6, 33], fh: 'open', bf: -1, fn: [20, 0, 0], ff: [-11, 1, 34], tw: 2.4, dust: [[-13, 3]] }),
    k(5, { hip: [8.4, 24.2], lean: 21, curl: 9, an: [31, 30.4], bn: 1, knife: 92, gl: 0.8, af: [-7, 32], fh: 'pluck', bf: -1, fn: [20, 0, 0], ff: [-11, 1, 36], tw: 2.4 }),
    k(6, { hip: [4, 26.6], lean: 10, curl: 12, an: [16, 26], knife: 100, af: [6, 32], fn: [15, 0, 0], ff: [-9, 0, 14], tw: 1 }),
    k(5, { hip: [1, 28.4], lean: 0, an: [11, 26.6], knife: 106, af: [14, 34], fn: [12, 0, 0] }),
  ]) },
  // three at once: up out of the belt, spread in his off hand beside his face, and lobbed to fall in a row
  volley: { tell: [2, 'glint', 25], ev: { 5: 'fan' }, pt: { 5: [22, -46] }, keys: spring([
    k(7, { hip: [-1, 28], lean: 6, curl: 13, head: 'down', an: [-8, 27], bn: -1, knife: 70, af: [5, 27], fh: 'grip', tw: 1 }),
    k(6, { belt: 0, hip: [-2, 28.4], lean: -3, curl: 9, an: [-11, 27], bn: -1, knife: 62, af: [15, 39], fan: [140, 9], tw: 0.6 }),
    k(13, { belt: 0, hip: [-3, 29], lean: -9, curl: 5, an: [-13, 28], bn: -1, knife: 58, af: [18, 49], fan: [158, 27], gl2: 1, tw: 0.4, fn: [12, 0, 0], ff: [-8, 0, 0] }),
    k(8, { belt: 0, hip: [-5, 28.4], lean: -14, curl: 2, head: 'up', an: [-14, 29], bn: -1, knife: 56, af: [15, 53], fan: [172, 28], gl2: 0.6, fn: [13, 3, -20], ff: [-9, 0, 0], tw: 1 }),
    k(4, { belt: 0, hip: [-6, 27.6], lean: -17, curl: 1, head: 'up', an: [-14, 30], bn: -1, knife: 54, af: [11, 55], fan: [186, 28], gl2: 0.3, fn: [13, 5, -24], ff: [-9, 0, 0], tw: 1.4 }),
    k(3, { belt: 0, hip: [3, 28], lean: 8, curl: 10, an: [-13, 28], bn: -1, knife: 60, af: [24, 45], fh: 'open', farOver: 0, fn: [14, 0, 0], ff: [-9, 1, 26], tw: -1.6 }),
    k(8, { belt: 0, hip: [4, 27], lean: 16, curl: 13, an: [-14, 27], bn: -1, knife: 64, af: [22, 28], fh: 'open', fn: [14, 0, 0], ff: [-9, 1, 30], tw: -1.6 }),
    k(7, { hip: [1.4, 28.4], lean: 4, curl: 12, an: [2, 26], knife: 84, af: [14, 28], fn: [12, 0, 0], ff: [-8, 0, 6] }),
  ]) },
  // his guard: the flat of the knife up before his face, the other hand in the small of his back
  parry: { keys: spring([
    k(4, { hip: [-1, 28], lean: 0, curl: 10, an: [14, 33], knife: 150, af: [2, 28], fh: 'pluck', bf: -1 }),
    k(16, { hip: [-3, 27.6], lean: -6, curl: 8, an: [16, 39], knife: 171, gl: 0.8, af: [-9, 28], fh: 'pluck', bf: -1, fn: [11, 0, 0], ff: [-9, 0, 0], tw: 1 }),
    k(6, { hip: [-1, 28.4], lean: -4, curl: 10, an: [13, 32], knife: 130, af: [6, 30] }),
  ]) },
  // and your blade goes wide
  flick: { keys: spring([
    k(3, { hip: [-4, 27], lean: -12, curl: 6, an: [10, 35], knife: 124, af: [-10, 30], fh: 'open', bf: -1, fn: [12, 2, -16], ff: [-9, 0, 0], tw: 1.4, smear: air(58, tipOf(124), { gap: 9 }) }),
    k(6, { hip: [-4.4, 26.6], lean: -13, curl: 6, an: [9, 37], knife: 138, gl: 0.7, af: [-10, 30], fh: 'open', bf: -1, fn: [12, 2, -16], ff: [-9, 0, 0], tw: 1.2 }),
  ]) },
  hurt: { keys: spring([
    k(3, HURT),
    k(5, { hip: [-6, 25.6], lean: 10, curl: 22, head: 'wince', an: [-9, 22], bn: -1, nh: 'grip', knife: 40, af: [3, 41], fh: 'grip', fn: [7, 0, 0], ff: [-12, 0, 0], tw: 1.4 }),
    k(5, { hip: [-4, 27], lean: 8, curl: 18, head: 'down', an: [-6, 23], bn: -1, knife: 60, af: [4, 41], fh: 'grip', fn: [9, 0, 0], ff: [-10, 0, 4], tw: 1 }),
  ]) },
  jump: { keys: spring([
    k(6, { hip: [-2, 21], lean: 22, curl: 18, head: 'down', an: [-8, 18], bn: -1, knife: 30, af: [8, 17], fh: 'pluck', fn: [9, 0, 0], ff: [-9, 0, 20] }),
    k(8, { hip: [0, 32], lean: 6, curl: 4, head: 'up', an: [12.4, 38], bn: 1, knife: 98, af: [17, 51], fh: 'open', fn: [11, 11, 6], ff: [-9, 3, 52] }),
    k(8, { hip: [0, 31], lean: -3, curl: 13, head: 'down', an: [12, 36], bn: 1, knife: 88, af: [18, 47], fh: 'open', fn: [11, 6, -12], ff: [-5, 9, 14] }),
  ]) },
  land: { keys: spring([
    k(4, { hip: [-1, 18], lean: 26, curl: 20, head: 'down', an: [-8, 17], bn: -1, knife: 50, af: [16, 9], fh: 'pluck', fn: [11, 0, 0], ff: [-9, 0, 24], dust: [[-13, 3], [18, 3]] }),
    k(6, { hip: [-0.6, 25], lean: 10, curl: 15, an: [6, 23], knife: 92, af: [17, 27], fh: 'pluck' }),
  ]) },
  // the knife goes up out of his hand; he looks for it, and it is the last thing he looks for: over on his back, long legs last,
  // and it comes down on its point beside him
  death: { ev: { 3: 'knees', 5: 'thud', 6: 'stick' }, keys: spring([
    k(4, { ...HURT, knife: null, nh: 'open', loose: [18, 40, 130] }),
    k(5, { hip: [-6, 26], lean: -6, curl: 4, head: 'up', an: [11, 45], nh: 'open', knife: null, loose: [20, 72, 40], af: [4, 40], fh: 'grip', fn: [6, 0, 0], ff: [-12, 0, 6] }),
    k(5, { hip: [-8, 20], lean: -2, curl: 8, head: 'up', an: [9, 41], nh: 'open', knife: null, loose: [22, 82, -40], af: [3, 32], fh: 'grip', fn: [2, 0, 22], ff: [-18, 0.4, 100] }),
    k(5, { hip: [-9, 17], lean: -14, curl: 4, head: 'up', an: [5, 34], nh: 'open', knife: null, loose: [24, 76, -120], af: [4, 28], fh: 'grip', fn: [-21, 0.4, 152], ff: [-17, 0.4, 150], dust: [[-6, 3]] }),
    k(4, { hip: [-9, 11], lean: -52, curl: 0, head: 'up', an: [-24, 34], bn: -1, armUnder: 1, nh: 'open', knife: null, loose: [26, 52, -200], af: [-4, 34], fh: 'open', fn: [3, 2, -8], ff: [8, 2, -40], hipTurn: -40 }),
    k(4, { hip: [-10, 6.6], lean: -86, curl: 0, head: 'shut', hq: 3, an: [-22, 11], armUnder: 1, nh: 'open', knife: null, loose: [28, 24, -300], af: [-31, 14], fh: 'open', fn: [7, 4, -14], ff: [15, 7, -70], hipTurn: -80, dust: [[-40, 4], [-12, 4]], tails: [[-120, -110, -100, -96], [-110, -104, -98, -94], [-120, -110, -100, -96]] }),
    k(5, { hip: [-10, 6], lean: -88, curl: 0, head: 'out', hq: 3, an: [-14, 4.4], nh: 'open', knife: null, loose: [28, 13.6, 4], af: [-37, 5], fh: 'open', fn: [5, 0, 0], ff: [18, 0.6, -84], hipTurn: -84, tails: [[-100, -94, -90, -88], [-96, -92, -90, -88], [-100, -94, -90, -88]] }),
    k(30, { hip: [-10, 6], lean: -89, curl: 0, head: 'out', hq: 3, an: [-14, 4], nh: 'open', knife: null, loose: [28, 13.6, -4], af: [-37, 4.4], fh: 'pluck', fn: [5.4, 0, 0], ff: [18, 0, -86], hipTurn: -84, tails: [[-96, -92, -90, -88], [-94, -92, -90, -88], [-96, -92, -90, -88]] }),
  ]) },
};
export const bakeKind = () => ({ clips: bakeClips(K, paint, finishTable(clips, rig, IDLE, (g, p, n) => (n === 'volley' ? add(add(g.aF.wr, [2, 0]), dir(p.fan[0]), 14) : tipOf(p.knife, 13)(g)))), shots: { knife: missile(16, (L, c, a) => knife(L, add(c, dir(a), -5.6), a)) } });
