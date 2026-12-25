// The Bravo: the dandy, and the tallest. He stands as if somebody were painting him: chest out, chin up, one boot forward to be
// looked at. A soft purple hat with a white plume, curled moustache and a point of beard, a white ruff; a purple doublet with
// gold on it, sleeves paned red and gold, full purple breeches tied at the knee, tall boots with red heels; a purple cloak
// lined with red over the scabbard; a long rapier in his right hand and a dagger in his left.
import { eyes } from '../_visage.mjs';
import { lay, face, bodyBox, puff, onFloor, bodyOf, frameAt, shape, tube, rag, legOf, armTo, finish, stamp, add, sub, dir, len, clamp, lerp, R, INK, PAL, SKIN, LEATHER, BOOT, GOLD, NIGHT, STEEL, LINEN, Img, at, down, cloth, pair, leg, hands, blade, strand, bent, glint, S, parse, DUST, headOn, k, stride, springs, arc, jab, angOf, bakeClips, finishTable, SMEAR } from './_thieves.mjs';
import { BRAVO as HEAD, HAT, hatAt } from './_faces.mjs';
export const K = { w: 8, h: 54 };
export const B = { TH: 15.4, SH: 14.2, UA: 10.6, FA: 10.2 };
const VIO = PAL.PHOBOS.violet, RED = PAL.PHOBOS.blood, MITT = PAL.PHOBOS.leather;
const HAND = hands(MITT, 3, MITT, 5), FHAND = hands(MITT, 2, MITT, 4);
const TH = parse(`
  -.-.+..+
  -.-.+..+
  --.-.+.+
  --.-.+.+
  -.--.+.+
  ---..+..`);
const SM = parse(`
  -..+..
  --..+.
  .--.+.
  -..-..
  --..+.
  .--.+.`);
const LEG = {
  cloth: VIO, ci: 2, thigh: [[0, 4.4, 4.8], [0.35, 5, 5.2], [0.7, 4.8, 4.8], [0.92, 3.4, 3.4], [1, 3, 3]], tmap: TH, kcap: 1.6, foot: 'heel', heel: RED,
  boot: BOOT, bi: 3, top: 0.2, shaft: [[0, 3.1, 2.9], [0.4, 3.3, 2.6], [0.85, 2.4, 2.2], [1, 2.6, 2.5]], smap: SM, cuff: { h: 4, w: 1.2, w1: 0.2, i: 4 },
  // a red ribbon below the knee
  knee: (L, g, far) => { const M = far ? down(RED) : RED, u = sub(g.an, g.kn), c = add(g.kn, u, 0.1), x = R(c[0]), y = R(c[1]); L.rect(x - 3, y - 1, 7, 2, M[2]); L.rect(x - 1, y - 1, 5, 1, M[4]); L.rect(x + 3, y, 2, 3, M[3]); },
};
export const IDLE = { hip: [-1, 29.6], lean: -6, curl: 5, head: 'level', hx: 0, hy: 0, an: [16, 32.4], nh: 'grip', sw: 97, bn: 1, af: [18, 42.4], fh: 'grip', dg: 153.4, bf: 1, fn: [11, 0, 0], ff: [-7, 0, 0], tw: 0 };
export const TELL = { hip: [-6, 27.4], lean: -9, curl: 5, head: 'level', an: [-10, 36.4], nh: 'grip', sw: 91, bn: -1, af: [17, 47], fh: 'grip', dg: 168, bf: 1, fn: [12, 6, -10], ff: [-9, 0, 0], tw: -1.4 };
export function rig(p, P = (q) => q) {
  const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), SN = m(-4.6 + p.tw, 14), SF = m(4.6 - p.tw, 14);
  return { m, hip, SN, SF, aN: armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn), aF: armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf), nk: m(1.4 + p.hx, 17.4 + p.hy), lN: legOf(P, hip, 1, p.fn, B), lF: legOf(P, hip, -1, p.ff, B), nape: m(-4, 15.8), waist: m(-4.6, 3), tilt: m.tilt, crown: add(m(1.4 + p.hx, 17.4 + p.hy), [(hatAt[p.head] || 0) * 1.8, -15.4]) };
}
// the hilt of the rapier about the fist: a cup of gold bars, the quillons, a knuckle bow, a pommel behind
function hilt(L, w, a) {
  const F = frameAt(w, 90 - a), G = GOLD, ln = (x0, y0, x1, y1, c) => { const q = F(x0, y0), r = F(x1, y1); L.line(R(q[0]), Math.floor(q[1]), R(r[0]), Math.floor(r[1]), c); };
  shape(L, F, [[-6.4, 0.9], [-5, 1.6], [-3.6, 0.8], [-3.6, -0.8], [-5, -1.4], [-6.4, -0.6]], G, 3, { under: -1 });
  ln(3.4, 4.4, 3.4, -4.4, G[3]); ln(4.4, 3.4, 4.4, -3.4, G[2]); ln(3.4, 4.4, 4.4, 4.6, G[4]); ln(3.4, -3.4, 5.4, -4.6, G[2]);
  ln(3, -4.4, -0.6, -4.8, G[3]); ln(-0.6, -4.8, -4.4, -2.4, G[2]);
}
const TAIL0 = [[-44, -32, -22, -15, -10, -7], [-16, -9, -4, -1, 0, 0], [-124, -106, -90, -72, -52, -30]];
// the hat with its plume, on his head or off it: q is the root of the neck it would sit on
const PLUME = (s, k) => { const u = s * 10 + Math.abs(k - 0.5) * 2.6, z = u - Math.floor(u); return z < 0.22 && Math.abs(k - 0.5) > 0.16 ? -1 : 0; };
function hatOn(st, q, n, tl) {
  // the plume: up from the band, over the crown, and down behind him; soft, full, notched along its under edge
  lay(st, (L) => bent(L, add(q, [0.6 + (hatAt[n] || 0) * 1.8, -14.6]), tl, 4.5, [1.4, 2.6, 3.1, 3.1, 2.7, 1.8, 0.6], LINEN, 3, PLUME), { sep: INK, cast: 0 });
  lay(st, (L) => stamp(L, HAT[n], add(q, [hatAt[n] || 0, -8])), { sep: INK, cast: 0 });
}
// the rapier: 41 px of it from the fist, its hilt about the hand
const rapier = (L, w, a, gl) => blade(L, w, a, 41, { wide: 2, from: 4, tip: 7, gl });
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, tl = p.tails || TAIL0;
  // the cloak, thrown back off both shoulders: the red of its lining on the turned edge, a gold band along its hem
  if (!p.cape) lay(st, (L) => {
    const a = add(g.nape, [-2, 0.4]), b = add(g.nape, [5, 0.4]), A = strand(a, tl[0], 6.1), Bb = strand(b, tl[1], 5.9);
    cloth(L, onFloor(st, A), onFloor(st, Bb), VIO, ['34332', '2433221', '24321321', '243214321', '243214321', '2432143211'], { ends: [0.94, 0.97, 1, 0.98, 1, 0.96], hem: { M: GOLD, t: '32123212', w: 1.7 }, line: { M: VIO, t: '1', at: 1.7, w: 1.2 } });
    cloth(L, onFloor(st, Bb.map((q, i) => add(q, [-0.6 - i * 0.2, 0]))), onFloor(st, Bb.map((q, i) => add(q, [1.6 + i * 0.35, i * 0.3]))), RED, ['23', '232', '232'], { ends: [0.97, 0.94] });
  }, { sep: INK });
  // the scabbard, lifting it behind him
  lay(st, (L) => { const q = m(-2, 1.6), a = p.sc ?? -58, u = dir(a), e = add(q, u, 27); tube(L, q, e, [[0, 1.4, 1.4], [1, 1.1, 1.1]], LEATHER, 3, { cap0: 0, cap1: 0.8, mark: ({ p: s }) => (s > 23.4 || s < 2 ? [GOLD, 3] : 0) }); }, { sep: INK });
  const farArm = () => {
    if (p.dg !== null) lay(st, (L) => { blade(L, add(aF.wr, [1, 0]), p.dg, 15, { wide: 2, from: 3, gl: p.gl2 }); const u = dir(p.dg), n = [u[1], -u[0]], c = add(add(aF.wr, [1, 0]), u, 3); L.line(R(c[0] + n[0] * 3), Math.floor(c[1] + n[1] * 3), R(c[0] - n[0] * 3), Math.floor(c[1] - n[1] * 3), GOLD[3]); }, { sep: INK });
    lay(st, (L) => {
      tube(L, aF.sh, aF.el, [[0, 3.6, 3.4], [0.5, 3.6, 3.4], [1, 2.5, 2.5]], RED, 2, { cap0: 2, cap1: 2, mark: ({ t }) => (Math.abs(((t + 9) % 3) - 1.5) < 0.6 ? [GOLD, 1] : 0) }); tube(L, aF.el, aF.wr, [[0, 2.5, 2.4], [1, 2, 2]], RED, 2, { cap0: 2, mark: ({ s }) => (s > 0.76 ? [LINEN, 2, s > 0.9 ? 1 : 0] : 0) });
      stamp(L, FHAND[p.fh], aF.wr);
    }, { sep: INK });
  };
  if (!p.farOver) farArm();
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK });
  lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  lay(st, (L) => {
    // the doublet: a stiff short skirt of tabs, a full breast, gold down its front and at its edges
    shape(L, m, [[-5.2, 4], [5.2, 4, 1], [7, 1.4], [7.4, -1.4, 1], [4.6, -1, 1], [4, -2.4, 1], [1, -1.8, 1], [0.4, -3.4, 1], [-3, -2.8, 1], [-3.6, -4.2, 1], [-7, -3.2, 1], [-6.4, 0.4]], VIO, 2, { planes: [[1, [[-8, 4], [-3.2, 4], [-3.6, -6], [-8, -6]]], [3, [[2, 4], [7, 4], [8, -2], [3.4, -2]]]], lines: [[0, [[0.8, 2.4], [0.7, -4]]], [0, [[-3.2, 2.6], [-3.4, -5]]], [0, [[4.2, 3], [4.6, -3]]]], under: -1 });
    shape(L, m, [[-5, 15.8], [-1, 17.2], [4.4, 16.4], [7.2, 13], [8, 9.4], [6.8, 5.4], [5.2, 2.8, 1], [-4.8, 2.8, 1], [-5.2, 7], [-6.4, 12.4]], VIO, 2, { planes: [[1, [[-8, 18], [-2.8, 18], [-2.2, 9], [-2.8, 1], [-8, 1]]], [3, [[1.6, 18], [6.8, 15], [8.2, 9.4], [6.6, 5], [3.4, 4], [4.4, 10]]], [4, [[6, 14.6], [7.8, 12], [8, 9], [6.8, 9.4]]]], lines: [[1, [[0.6, 15], [1.8, 9], [0.6, 4]]]] });
    for (const [x, y] of [[5.6, 14.4], [6.4, 11.6], [6.4, 8.8], [5.4, 6]]) { const q = m(x, y); L.rect(R(q[0]) - 1, R(q[1]), 2, 1, GOLD[4]); }
    // his sword belt, aslant from the hip
    shape(L, m, [[-5.2, 5, 1], [6, 3.6, 1], [5.6, 1.2, 1], [-5.4, 2, 1]], LEATHER, 3, { sharp: 1, top: 1, under: -1, back: -1 }); { const b = m(3, 2.6); L.rect(R(b[0]) - 1, R(b[1]) - 1, 4, 3, GOLD[3]); L.rect(R(b[0]), R(b[1]), 2, 1, LEATHER[0]); }
  }, { sep: INK });
  // the ruff about his throat, and the head in it: his beard lies over the white
  lay(st, (L) => { shape(L, m, [[-6.4, 15], [-5.4, 17.6], [0.6, 18.4], [7, 17.4], [9.6, 15.2], [7.4, 13.2], [1, 13.2], [-4, 12.8]], LINEN, 3, { planes: [[2, [[-7, 19], [-2.4, 19], [-2, 13], [-7, 13]]], [4, [[1, 20], [9, 18], [9, 16], [2, 16.4]]]], top: 1, under: -1, back: -1 }); for (const x of [-4, -1.4, 1.6, 4.4, 7]) { const q = m(x, 16.6 - Math.abs(x) * 0.1), r = m(x + 0.2, 13.6); L.line(R(q[0]), R(q[1]), R(r[0]), R(r[1]), LINEN[1]); } }, { sep: INK });
  headOn(st, HEAD, p, g.nk);
  if (HAT[p.head] && !p.hq && !p.hat) hatOn(st, g.nk, p.head, tl[2]);
  if (p.farOver) farArm();
  const w = add(aN.wr, [1.4, 0]);
  if (p.sw !== null) lay(st, (L) => rapier(L, w, p.sw, p.gl), { sep: INK });
  lay(st, (L) => {
    // the sleeve: a full puff paned in red and gold to the elbow, close and red below it, lace at the wrist
    tube(L, aN.el, aN.wr, [[0, 2.9, 2.8], [0.5, 2.8, 2.6], [1, 2.2, 2.2]], RED, 3, { cap0: 2.4, mark: ({ s, k }) => (s > 0.72 ? [LINEN, 3, s > 0.88 ? 1 : k > 0 ? 0 : -1] : 0) });
    tube(L, aN.sh, aN.el, [[0, 3.6, 3.6], [0.4, 4.9, 4.7], [0.76, 4, 4], [0.92, 2.8, 2.8], [1, 2.7, 2.7]], RED, 3, { cap0: 3, cap1: 2.4, mark: ({ t, s, k }) => (s > 0.8 && s < 0.94 ? [GOLD, 3, k > 0 ? 1 : 0] : s < 0.8 && Math.abs((((t / (1 - 0.3 * s)) + 9.6) % 3.4) - 1.7) < 0.6 ? [GOLD, 3, k > 0.2 ? 1 : k < -0.4 ? -1 : 0] : 0) });
  }, { sep: INK });
  if (p.sw !== null) lay(st, (L) => { hilt(L, w, p.sw); }, { sep: INK });
  lay(st, (L) => stamp(L, HAND[p.nh], aN.wr), { sep: INK });
  // the cloak swung across in front of him, its red lining out, held up by the edge in his off hand; his point shows under the hem
  if (p.cape) {
    lay(st, (L) => { const [ba, fa, l] = p.cape, a = m(-3.4, 14.6), b = add(aF.wr, [1, 1]), A = strand(a, ba, l), Bb = strand(b, fa, l), mid = lerp(a[1], b[1], 0.5);
      cloth(L, onFloor(st, A), onFloor(st, Bb), RED, ['1222111122211112221', '2343211234321123432', '2343211234321123432', '2443211244321124432', '2443211244321124432', '1443211144321114432'], { bow: 2.4, ends: [0.96, 1, 0.97, 1, 0.95, 0.98, 1], hem: { M: GOLD, t: '323412343214', w: 1.8 }, line: { M: RED, t: '1', at: 1.8, w: 1.2 } });
      tube(L, a, b, [[0, 1.6, 1.8], [1, 1, 1.2]], VIO, 3, { cap0: 1, cap1: 0 }); }, { sep: INK });
    lay(st, (L) => stamp(L, FHAND.grip, aF.wr), { sep: INK });
  }
  if (p.hat) hatOn(st, P([p.hat[0], -p.hat[1]]), p.hat[2] || 'level', p.hat[3] || TAIL0[2]);
  if (p.loose) lay(st, (L) => { const q = P([p.loose[0], -p.loose[1]]); rapier(L, q, p.loose[2]); hilt(L, q, p.loose[2]); tube(L, add(q, dir(p.loose[2]), -3), add(q, dir(p.loose[2]), 2), [[0, 1.2, 1.2], [1, 1.2, 1.2]], LEATHER, 3, { cap0: 0, cap1: 0 }); }, { sep: INK });
  return finish(st, { foot: 60, bright: 99, body: p.box || bodyBox(K, st, g.nk, HEAD[p.head]), keep: (c) => eyes(c) || STEEL.slice(2).includes(c) || GOLD.slice(3).includes(c), hold: (c) => LINEN.includes(c), tip: [aN.wr[0] - ox, aN.wr[1] - oy], after: p.fx ? (im) => p.fx(im, g) : 0, air: p.smear || p.dust ? (L) => { if (p.smear) p.smear(L, st, g); if (p.dust) for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST); } : 0 });
}
TELL.fx = (im, g) => glint(im, add(add(g.aN.wr, [1.4, 0]), dir(TELL.sw), 39), 3);
export const POSES = { IDLE, TELL };
// ---- what he does
const hung = springs(rig, IDLE, [{ at: 'nape', rest: TAIL0[0], k: 0.13, g: 0.2, c: 0.2, l: 10, f: -0.7 }, { at: 'nape', rest: TAIL0[1], k: 0.15, g: 0.2, c: 0.22, l: 10, f: -0.5 }, { at: 'crown', rest: TAIL0[2], k: 0.24, g: 0.05, c: 0.2, l: 8, f: 0.3, max: 16 }]);
// a feather has a quill: from one joint to the next it bends between 9 and 25 degrees, never straight and never into a ball
const quill = (t) => { const o = [clamp(t[0], -142, -108)]; for (let i = 1; i < t.length; i++) o.push(o[i - 1] + clamp(t[i] - t[i - 1], 9, 25)); return o; }, spring = (keys, loop) => hung(keys, loop).map((c) => ({ ...c, p: { ...c.p, tails: [c.p.tails[0], c.p.tails[1], quill(c.p.tails[2])] } }));
const tipOf = (a, n = 40) => (g) => add(add(g.aN.wr, [1.4, 0]), dir(a), n), twinkle = (a, r = 3) => (im, g) => glint(im, tipOf(a, 39)(g), r);
const HURT = { hip: [-5, 28.4], lean: -16, curl: -8, head: 'shut', an: [13, 30], sw: 72, af: [7, 60], fh: 'open', dg: null, bf: 1, fn: [11, 5, -22], ff: [-8, 0, 0], tw: -1 };
const SPREAD = (d) => [[64 - d, 78 - d * 0.5, 88, 90, 90, 90], [40, 66, 84, 88, 90, 90], [-124, -106, -90, -72, -52, -30]];
const clips = {
  // sitting for his portrait; now and then the chin goes up a little further, and the point draws you a circle
  idle: { loop: 1, keys: spring([
    k(14, {}), k(10, { hip: [-1, 29.2], curl: 6, an: [16, 32], af: [18, 42] }), k(12, { hip: [-1, 29], curl: 6.4, an: [16, 31.8], sw: 96, gl: 0.5, af: [18, 41.8] }), k(8, { hip: [-1, 29.4], an: [16, 32.2] }),
    k(9, { hip: [-1.6, 30], lean: -8, curl: 3, head: 'up', an: [16.4, 33.4], sw: 104, af: [17.4, 43.4], dg: 158 }), k(5, { hip: [-1.8, 30.2], lean: -8.6, curl: 3, head: 'up', an: [16.8, 34.4], sw: 109, af: [17.4, 43.8], dg: 160 }), k(5, { hip: [-1.8, 30.2], lean: -8.6, curl: 3, head: 'up', an: [16, 35], sw: 105, gl: 0.8, af: [17.4, 43.8], dg: 160 }), k(5, { hip: [-1.8, 30.2], lean: -8.4, curl: 3, head: 'up', an: [15.4, 34], sw: 99, af: [17.6, 43.6], dg: 159 }), k(9, { hip: [-1.4, 30], lean: -7, curl: 4, an: [15.6, 32.8], sw: 95, af: [17.8, 43] }),
  ], true) },
  // he does not walk, he arrives: toes out, hip to hip, the plume nodding and the cloak swinging behind
  walk: { loop: 1, speed: 0.65, keys: spring(stride(5, 3.25, 1.8, -0.8, 1, (j, a, b) => ({ hip: [0, 29 + [0, -0.5, 0.6, 1.2][j % 4]], lean: -5 + [0, 1, 0, -1][j % 4], curl: 5, tw: -b * 1.2, an: [13 + b * 2, 28.4 + Math.abs(b)], sw: 78 + b * 5, af: [8 - b * 4, 32 + Math.abs(b)], dg: 118 - b * 8 })), true) },
  // the front boot comes up, the point is laid level at your heart and held there; then all of him behind it
  attack: { tell: [1, 'glint', 19], hit: { 3: [12, -42, 64, 8], 4: [12, -42, 64, 8] }, ev: { 3: 'stamp' }, keys: spring([
    k(5, { hip: [-3, 28.6], lean: -7, an: [6, 36], sw: 94, af: [18, 45], dg: 160, fn: [11, 2, -8], ff: [-8, 0, 0], tw: -0.6 }),
    k(19, { ...TELL, fx: twinkle(91) }),
    k(2, { ...TELL, hip: [-7, 26.6], lean: -10, an: [-12, 36.6], fn: [12, 7, -14], tw: -1.8 }),
    k(3, { hip: [13, 23], lean: 11, curl: 6, an: [34, 38], sw: 90, bn: 1, af: [-9, 39], dg: 250, bf: -1, fn: [28, 0, 0], ff: [-13, 1, 34], tw: 3, smear: jab(tipOf(90), 90, 58, 3), dust: [[-16, 3], [30, 3]] }),
    k(6, { hip: [13.6, 22.4], lean: 12, curl: 6, an: [34.4, 37.4], sw: 90, gl: 0.8, bn: 1, af: [-10, 38], dg: 246, bf: -1, fn: [28, 0, 0], ff: [-13, 1, 38], tw: 3 }),
    k(6, { hip: [6, 26], lean: 2, curl: 6, an: [24, 34], sw: 94, af: [6, 40], dg: 200, bf: 1, fn: [20, 0, 0], ff: [-9, 0, 14], tw: 1 }),
    k(6, { hip: [1, 28.8], lean: -5, an: [17, 32], sw: 98, af: [16, 41], fn: [13, 0, 0], ff: [-7, 0, 0] }),
  ]) },
  // now you see it: round comes the cloak, all its red lining at you, and he goes away behind it; but look under the hem
  flourish: { tell: [2, 'glint', 26], go: { 5: 4.6 }, ev: { 1: 'swirl', 5: 'stamp' }, hit: { 5: [12, -27, 64, 9], 6: [12, -27, 64, 9] }, keys: spring([
    k(6, { hip: [-3, 28.4], lean: -4, curl: 7, an: [6, 29], sw: 84, af: [-2, 42], fh: 'grip', dg: null, bf: -1, tw: 0.8 }),
    k(7, { hip: [-4, 28], lean: -7, curl: 5, an: [-2, 27], sw: 82, af: [13, 57], fh: 'grip', dg: null, tw: 1, cape: [[24, 40, 34, 20], [76, 66, 40, 20], 7.6] }),
    k(14, { hip: [-5, 26.4], lean: -6, curl: 7, an: [-3, 24], sw: 81, af: [20, 50], fh: 'grip', dg: null, tw: 1.2, cape: [[10, -2, -8, -4], [6, 0, -8, 2], 7.6], fn: [11, 0, 0], ff: [-10, 0, 0], fx: twinkle(81) }),
    k(9, { hip: [-6, 25.6], lean: -7, curl: 7, an: [-5, 24], sw: 82, gl: 0.9, af: [20, 51], fh: 'grip', dg: null, tw: 1.2, cape: [[0, -10, 2, 10], [-6, -2, 8, 4], 7.6], fn: [12, 2, -10], ff: [-10, 0, 0], fx: twinkle(82, 2) }),
    k(3, { hip: [-7, 24.4], lean: -8, curl: 8, an: [-8, 24], sw: 84, gl: 0.9, af: [18, 53], fh: 'grip', dg: null, tw: 1.4, cape: [[-6, -4, 8, 12], [-12, 0, 12, 10], 7.6], fn: [13, 5, -16], ff: [-10, 0, 0], fx: twinkle(84, 2) }),
    k(3, { hip: [14, 16.6], lean: 20, curl: 6, an: [36, 23.4], sw: 90, bn: 1, af: [-8, 46], fh: 'grip', dg: null, bf: -1, fn: [28, 0, 0], ff: [-17, 1, 46], tw: 3, smear: jab(tipOf(90), 90, 60, 3), dust: [[-20, 4], [30, 3]], tails: [[-96, -88, -72, -56, -44, -36], [-84, -70, -56, -44, -34, -28], [-140, -118, -100, -84, -70, -56]] }),
    k(7, { hip: [14.6, 16], lean: 21, curl: 6, an: [36, 23], sw: 90, gl: 0.8, bn: 1, af: [-10, 43], fh: 'open', dg: null, bf: -1, fn: [28, 0, 0], ff: [-17, 1, 48], tw: 3, tails: [[-78, -64, -48, -34, -24, -18], [-60, -46, -32, -22, -14, -10], [-126, -108, -92, -74, -54, -34]] }),
    k(8, { hip: [6, 23.4], lean: 8, curl: 8, an: [24, 27], sw: 88, af: [2, 34], fh: 'grip', dg: null, fn: [20, 0, 0], ff: [-11, 0, 20], tw: 1 }),
    k(6, { hip: [1, 28.4], lean: -4, an: [17, 31], sw: 95, af: [15, 38], dg: 140, fn: [13, 0, 0], ff: [-7, 0, 0] }),
  ]) },
  // his guard: your blade goes by him with a turn of the wrist, and there is his own stood up between you, the dagger across it
  parry: { keys: spring([
    k(4, { hip: [-5, 28], lean: -12, curl: 2, head: 'up', an: [13, 47], sw: 118, af: [15, 34], dg: 78, fn: [11, 3, -12], ff: [-8, 0, 0], tw: 0.8, smear: arc(60, tipOf(118), 2.6, { gap: 1 }) }),
    k(6, { hip: [-5.6, 27.8], lean: -12, curl: 2, head: 'up', an: [11, 48], sw: 126, gl: 0.8, af: [15, 34], dg: 80, fn: [11, 3, -12], ff: [-8, 0, 0], tw: 0.6 }),
    k(8, { hip: [-3, 28.6], lean: -9, curl: 4, head: 'up', an: [18, 35], sw: 168, gl: 0.6, af: [17.6, 43], dg: 96, fn: [11, 0, 0], ff: [-8, 0, 0] }),
  ]) },
  // it went home, and there is a public: hat off, one leg back, and he bows
  bow: { keys: spring([
    k(5, { hip: [0, 28.6], lean: 0, curl: 6, head: 'level', an: [4, 25], sw: 56, bn: 1, af: [10, 56], fh: 'grip', dg: null, fn: [11, 0, 0], ff: [-8, 0, 0] }),
    k(5, { hip: [-3, 26], lean: 20, curl: 14, head: 'bare', an: [-7, 23], sw: 28, bn: -1, af: [20, 37], fh: 'grip', dg: null, hat: [29, 21], fn: [13, 0, 0], ff: [-10, 0, 0] }),
    k(16, { hip: [-6, 24], lean: 38, curl: 22, head: 'bareOut', an: [-14, 21], sw: 4, bn: -1, af: [21, 15], fh: 'grip', dg: null, hat: [27, 1], fn: [15, 0, 0], ff: [-10, 0, 0] }),
    k(7, { hip: [-2, 27.6], lean: 10, curl: 9, head: 'bare', an: [2, 25], sw: 52, bn: -1, af: [18, 46], fh: 'grip', dg: null, hat: [20, 33], fn: [12, 0, 0], ff: [-8, 0, 0] }),
    k(6, { hip: [-1, 29.2], lean: -5, an: [13, 31], sw: 88, af: [10, 57], fh: 'grip', dg: null }),
  ]) },
  // struck: one hand goes to the hat
  hurt: { keys: spring([
    k(3, HURT),
    k(5, { hip: [-8, 24.6], lean: 10, curl: 16, head: 'wince', an: [8, 22], sw: 62, af: [12, 57], fh: 'grip', dg: null, fn: [7, 0, 0], ff: [-14, 0, 6], tw: 0.8 }),
    k(5, { hip: [-5, 27], lean: 4, curl: 12, head: 'down', an: [12, 26], sw: 80, af: [11, 58], fh: 'grip', dg: null, fn: [10, 0, 0], ff: [-11, 0, 4], tw: 0.4 }),
  ]) },
  jump: { keys: spring([
    k(6, { hip: [-2, 21.6], lean: 16, curl: 14, head: 'down', an: [10, 21], sw: 74, af: [4, 26], dg: 60, fn: [10, 0, 0], ff: [-10, 0, 20] }),
    k(8, { hip: [0, 32.6], lean: 2, curl: 3, head: 'up', an: [16, 38], sw: 108, af: [16, 56], dg: 160, fn: [12, 12, 4], ff: [-9, 3, 54] }),
    k(8, { hip: [0, 32], lean: -4, curl: 9, head: 'down', an: [17, 40], sw: 100, af: [17, 53], dg: 156, fn: [12, 6, -12], ff: [-6, 9, 16] }),
  ]) },
  land: { keys: spring([
    k(4, { hip: [-1, 18.6], lean: 18, curl: 16, head: 'down', an: [14, 21], sw: 82, af: [-10, 30], dg: 262, bf: -1, fn: [12, 0, 0], ff: [-10, 0, 24], dust: [[-14, 3], [19, 3]] }),
    k(6, { hip: [-1, 25.4], lean: 4, curl: 10, an: [15, 28], sw: 92, af: [12, 34], dg: 130 }),
  ]) },
  // he plays it to the back row: the hat goes up, a hand to his heart, down on one knee and an arm to the gallery; and over he
  // goes on his own cloak, and his hat comes down beside him
  death: { ev: { 3: 'knees', 5: 'thud', 6: 'stick' }, keys: spring([
    k(4, { ...HURT, head: 'bareShut', hat: [-4, 52, 'up'] }),
    k(6, { hip: [-5, 28], lean: -4, curl: 0, head: 'bare', an: [4, 39], nh: 'pluck', sw: null, loose: [22, 34, 40], af: [17, 56], fh: 'open', dg: null, fn: [8, 0, 0], ff: [-11, 0, 8], hat: [-4, 68, 'up'] }),
    k(7, { hip: [-6, 20], lean: -6, curl: 2, head: 'bareShut', an: [2, 32], nh: 'pluck', sw: null, loose: [26, 18, 62], af: [18, 48], fh: 'open', dg: null, fn: [8, 0, 0], ff: [-20, 0.4, 130], hat: [4, 72] }),
    k(6, { hip: [-6, 18.6], lean: -14, curl: -2, head: 'bareShut', an: [-1, 30], nh: 'pluck', sw: null, loose: [31, 7, 82], af: [16, 47], fh: 'open', dg: null, fn: [9, 0, 0], ff: [-21, 0.4, 150], hat: [14, 62, 'down'], dust: [[-8, 3]] }),
    k(4, { hip: [-9, 12], lean: -54, curl: 0, head: 'bareShut', an: [-14, 24], nh: 'pluck', sw: null, loose: [33, 3, 88], af: [-6, 40], fh: 'open', dg: null, fn: [6, 1, -6], ff: [6, 1, -30], hat: [28, 44, 'down'], sc: -40, tails: [[-80, -60, -30, 20, 60, 80], [-30, -10, 20, 60, 80, 88], [-124, -106, -90, -72, -52, -30]] }),
    k(4, { hip: [-11, 6.8], lean: -86, curl: 0, head: 'bareShut', hq: 3, an: [-22, 13], nh: 'pluck', sw: null, loose: [34, 3, 90], af: [-34, 17], fh: 'open', dg: null, fn: [14, 5, -50], ff: [19, 8, -70], hat: [42, 16], sc: 84, dust: [[-42, 4], [-12, 4]], tails: SPREAD(8) }),
    k(5, { hip: [-11, 6.4], lean: -88, curl: 0, head: 'bareOut', hq: 3, an: [-21, 12], nh: 'pluck', sw: null, loose: [34, 3, 90], af: [-41, 5], fh: 'open', dg: null, fn: [16, 0.4, -80], ff: [20, 1, -84], hat: [54, -7], sc: 88, tails: SPREAD(0) }),
    k(30, { hip: [-11, 6.4], lean: -89, curl: 0, head: 'bareOut', hq: 3, an: [-21, 11.6], nh: 'pluck', sw: null, loose: [34, 3, 90], af: [-41, 4], fh: 'pluck', dg: null, fn: [16, 0, -82], ff: [20, 0, -86], hat: [54, -7], sc: 88, tails: SPREAD(0) }),
  ]) },
};
export const bakeKind = () => ({ clips: bakeClips(K, paint, finishTable(clips, rig, IDLE, (g, p) => tipOf(p.sw, 39)(g))) });
