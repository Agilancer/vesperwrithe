// The crossbowman of the red line: a deep blood-red hood with its cowl on his shoulders and a scarred face in it, a dark coat of plates with
// gilt rivets, a case of bolts at his hip, a small crossbow with gilt limbs. He kneels to shoot.
import { guard, V3, PAL, M, GD, RED, STEEL, WD, HIDE, GLOVE, clamp, lerp, step, lum, HEADS, SKIRT, fold, drawRings, FG, Img, strand, faces } from './_guard.mjs';
import { haft, edgeOf, nq, tone, VOID } from './_soldier.mjs'; import { spike } from '../../panoply/arms.mjs';
const { add } = V3, BRIGHT = PAL.FOES_GARRISON.steel, LN = PAL.FOES_GARRISON.linen;
HEADS.redbow = { rise: 1, px: `
  .....BBCCCB......
  ...BCDDDEDDCB....
  .BCDDDDEEDDDDC...
  BCDCBCDEDDDDDCC..
  BCB.BCDDDDDDCCCB.
  AB..BCDDCBBAsrrrr
  ...BCDDCBADAmweL.
  ...BCDCBADCAmllLl
  ..BCDDCBADCAumpml
  ..BCDDBADCBAuuNMv
  ..BCDDCCBBAAUuuv.
  ..ABCDCCBBBAAUu..
  ...ABCCCCBBBAA...
  ....AABCCCBBA....` };
const LOOK = { id: 'redbow', skin: PAL.HERO.skin, hair: PAL.HERO.hair, beard: [...PAL.HERO.stubble, PAL.HERO.stubble[2]], hat: RED, brow: PAL.HERO.hair[0], nose: PAL.HERO.skin[1], lip: PAL.HERO.stubble[1] };
// his fists by themselves: closed on the tiller from below, near and far; and on the string, a pair of them
const im = (T, m0, w = T[0].length) => { const m = new Img(w, T.length); T.forEach((r, y) => [...r].forEach((e, x) => { if (e !== '.') m.px(x, y, m0[e]); })); return m; };
const DK = { k: VOID, 1: GLOVE[0], 2: GLOVE[1], 3: GLOVE[1], 4: GLOVE[2], 5: GLOVE[3], 6: GLOVE[4] }, GRIP = [im(['5665k', '5654k', 'k431k', '.kkk.'], DK), im(['.665k', 'k543k', '.kkk.'], DK)], KNUCK = im(['.kkkkkkk.', 'k665k665k', 'k654k543k', 'k431k321k', '.kk...kk.'], DK), L = { metal: STEEL.concat(STEEL[5]) };
// the crossbow, no longer than his forearm and hand: a dark stock with a gilt lock plate, a stirrup at its nose, the limbs gilt and
// canted a little to us. p.span: 1 the string on the nut, 0 let go; p.bolt === 0: nothing on the stock; p.cheek: he has it at his
// cheek, and the tiller lies over his near arm; p.down: flat on the flags (floorW given 8 under them, so that the rig lays it as it is told); p.pull: the string drawn up so many px in his two fists
export const crossbow = (c, h0, U, p) => { const W = edgeOf(U, 0), k = 1, h = p.cheek ? add(add(h0, W, -1.4), [0, 0, 7]) : p.down ? add(h0, [0, -13.4, 0]) : p.nock === 0 || p.lying ? h0 : [Math.round(h0[0]), Math.round(h0[1]), h0[2]], at = (a, b, z = 0) => { const v = add(add(h, U, a), W, b); return [v[0], v[1], v[2] + z]; }, sp = p.span ?? 1, N0 = 15, wd = (q, i) => WD[clamp(step(lum(q), [0.1, 0.6]) + i, 0, 5)];
  if (p.cheek || p.flat) c.tube([at(-10, 0.9), at(-5, 0.2), at(3, 0)], [1.9, 1.6, 1.5], (q) => WD[q.ny > 0.42 ? 1 : q.ny < -0.3 ? 5 : 4], 'weapon', { flat0: true }); else c.tube([at(-10, 2.8), at(-5, 1), at(1, 0)], [2.2, 1.7, 1.5], (q) => wd(q, 2), 'weapon', { flat0: true }); haft(c, h, U, 0, N0 + 1, 1.45, { ramp: WD, base: 2, wrap: [[1, 4.6, GD]] });
  const fist = (m, a, b, z, dx = 0) => { m.d.forEach((v) => v && c.keep.add(v)); const o = at(a, b, z); c.V.sprite(m, Math.round(o[0] + dx), Math.round(o[1]), o[2], FG.handN); }; if (p.cheek) { fist(GRIP[1], 7, 1.4, 4, -2); fist(GRIP[0], -4, 1.4, 6, -2); }
  const fl = p.flat ? 0.5 : 1, zz = p.flat ? 1.7 : 1, dx = 4.2 + sp * 2.8, dy = 9 - sp * 1.2; for (const s of [1, -1]) { const T = [at(N0, 0, s * 0.6), at(N0 - 0.2, s * 3.8 * fl, s * 2.2 * zz), at(N0 - dx * 0.42, s * dy * 0.74 * fl, s * 4.2 * zz), at(N0 - dx, s * (dy + 1.4) * fl, s * 6 * zz)]; c.tube(strand(T, 3), strand(T, 3).map((_, i, A) => 1.4 - 0.65 * (i / (A.length - 1))), (q) => GD[clamp(step(lum(q), [0, 0.4, 0.8]) + 1, 0, 4)], 'bow'); c.V.tube([p.pull === undefined ? T[3] : add(T[3], [0, 0, 5]), p.pull === undefined ? at(sp ? 4 : 9.4, -1.2, s * 0.3) : at(N0 - dx - p.pull, 0, 11)], [0.5, 0.5], () => LN[2], c.G('string')); } if (p.pull !== undefined) fist(KNUCK, N0 - dx - p.pull - 1, 0, 13, -4);
  c.tube([at(N0 + 1, 1.8), at(N0 + 4.4, 1.6), at(N0 + 4.4, -1.6), at(N0 + 1, -1.8)], [0.75, 0.75, 0.75, 0.75], (q) => STEEL[lum(q) > 0.6 ? 4 : lum(q) > 0.2 ? 3 : 2], 'weapon');
  if (sp && p.bolt !== 0) { c.tube([at(4, -1.9), at(N0 + 3, -1.9)], [0.7, 0.7], () => LN[3], 'bolt'); spike(c, at(N0 + 3.4, -1.9), U, W, 5.2, 1.5, { M: BRIGHT.map((_, i) => BRIGHT[Math.max(i, BRIGHT.length - 2)]), g: 'bolt' }); } if (!p.flat) c.tube([at(2, 1.4), at(-2, 3.4)], [0.6, 0.5], () => STEEL[4], 'weapon'); };
// his bolts, in a case at the near hip
const casing = (c) => { const g = c.g, a = g.at(1.6, -5.6, 5.8, g.yawP), b = add(a, [-2.6, 11.4, 1]); c.V.tube([a, b], [2.7, 2.1], (q) => (q.q < 0.16 ? M.gold(lum(q)) : M.brown(lum(q), -1)), FG.back, { flat0: true }); for (const d of [-1.3, 0.1, 1.5]) { const o = add(a, [d, 0, 0.5]), e = add(a, [d * 1.3 + 0.6, -4.4, 0.5]); c.V.tube([o, e], [0.7, 1], (q) => (q.q > 0.35 ? PAL.PHOBOS.bone[d > 0 ? 4 : 3] : WD[4]), FG.back); } };
// the coat of plates: rows of gilt rivets on black cloth, closed down the breast
const RV = (u, s) => (((u - 5) % 3.4) + 3.4) % 3.4 < 1 && (((s + 40) % 3) + 3) % 3 < 1, trunk = ({ u, s, as, v }) => { if (u < 1.6) return M.black(v, 0); if (u < 4) return as < 1.6 ? GD[u > 2.8 ? 5 : 3] : M.brown(v, u > 3 ? 0 : -1); if (as < 0.7) return PAL.FOLK.black[0]; if (as > 1.4 && RV(u, s)) return GD[v > 0.4 ? 4 : 3]; return M.black(v + 0.2, 1); };
export const RIG = guard({ id: 'redbow', head: LOOK, neck: 0, weapon: crossbow, wlen: 20, trunk, keep: [...GLOVE], build: { torso: 17, shr: 8 },
  legs: { R: M.grey, boot: M.brown, kind: 'tall' }, arm: { S: M.red, kind: 'full', cuff: M.brown, cuff0: 0.24, trim: GD, hand: GLOVE },
  cloth: [SKIRT('lap', { when: (p) => (p.lean ?? 0) > -60, a0: -150, a1: 140, n: 10, kn: 4, u: 2.6, rf: 5.4, rs: 6.8, len: 9, flare: 0.55, paint: (q) => (q.back ? PAL.FOLK.black[1] : q.end < 1.3 ? GD[q.v > 0.45 ? 4 : 3] : q.end > 3 && q.end < 4.1 && (q.x % 3 + 3) % 3 < 1 ? GD[3] : M.black(q.v + 0.2, 1)) })],
  before: casing,
  over: (c) => drawRings(c.V, c.gf, [[11.8, 6.4, 9.6, 0], [13.4, 6.2, 9.6, 0], [15.4, 5.4, 7.8, 0], [18, 4.2, 5, 0]], (q) => (q.i < 0.5 ? GD[q.v > 0.5 ? 4 : 3] : M.red(q.v + 0.05, q.i > 2.2 ? -1 : 0)), FG.collar, { bias: 5 }),
  stand: { hip: [-0.6, 32.8], lean: 3, curl: 3, yaw: 54, hyaw: 40, pn: [-1, 0.1, 0.2], hn: [8, 32, 12], w: 84, both: 9, fn: [7.6, 0, 0], ff: [-6.8, 0, 0] } });
export const P = RIG.P;
export const POSES = { IDLE: P(), ATTACK: P({ hip: [-3, 16.4], lean: 1, curl: 1, yaw: 46, hyaw: 40, pn: [-0.3, -1, 0.5], hn: [11, 33.6, 10], w: 90, both: 9, fn: [15, 0, 0], ff: [-18, 1, 58], ha: 4, cheek: 1 }) };

// ---------------------------------------------------------------------------------------------- what he does
import { march, backOf, maker, shaft } from './_clips.mjs';
const T = POSES.ATTACK, K = (o) => P({ ...T, ...o }), fl = (o) => P({ wn: null, handN: 'open', handF: 'open', ...o });
// for the ankles: down over his knee, the nose of it a hand off the flags
const LOW = P({ hip: [-5, 14.6], lean: 33, curl: 10, yaw: 44, hyaw: 38, pn: [-0.4, -0.6, 0.7], hn: [15.4, 14.6, 12], w: 75, both: 9, fn: [13, 0, 0], ff: [-20, 1, 60], ha: -6 });
// spanning: the bow on its nose and a foot in the stirrup, doubled over it, both fists on the string; b: how far up he has it (7 px of it
// at the last, in a peak at his fists, and his back coming straight with it)
const SPAN = (b, o) => fl({ handN: 'fist', handF: 'fist', hip: [-5 + b * 1.4, 19 + b * 7.6], lean: 46 - b * 20, curl: 16 - b * 6, yaw: 46, hyaw: 34, floorW: [11, 20.4, 0, 7], pull: b * 7, span: b, bolt: 0, hn: [9.4, 11 + b * 9, 11], hf: [13, 11 + b * 9, 2], fn: [11.6, 1.4, -4], ff: [-10, 0, 0], ha: 16 - b * 4, ...o });
// behind the bow: it stands across him, and what he shows is that one round shoulder
export const TURNED = P({ hip: [-4, 29], lean: -3, curl: 7, yaw: 8, hyaw: 30, pn: [-0.4, -0.7, 0.8], hn: [13, 34, 12], w: 158, both: -7, fn: [9, 0, 0], ff: [-11, 0, 0], ha: 12 });
const W8 = march(P, { adv: 3.25, dur: 5, h: 30.6, x0: 8, turn: 6, hipTurn: 5, lift: [4, 5, 2.4], each: (i, { b, late, s }) => ({ lean: 6, curl: 4, hn: [8 - s * 0.7, 30.8 + late * 1.1, 12], w: 84, ha: -b * 1.2 }) }).frames.map((q) => [5, q.p, { go: 3.25 }]);
const BACK = { n: [[3, 14, 8], [12, 3.6, 9], -18], f: [[2, 5, -5], [17, 3.6, -5], -70] };
const shoot = (A, o) => [[6, P({ hip: [-2, 24], lean: 9, curl: 6, yaw: 50, hyaw: 40, hn: [9, 30, 12], w: 78, both: 9, fn: [12, 1.4, -8], ff: [-14, 1, 34] }), {}], [5, A({ hip: [A().hip[0] - 0.6, A().hip[1] - 1.2], w: A().w + 7, hn: [A().hn[0] - 1, A().hn[1] + 1, A().hn[2]] }), { ev: 'kneel', pt: [-14, 0] }],
  [14, A(), { tell: ['glint', 24], at: o.at }], [o.held - 14, A({ hip: [A().hip[0] - 0.4, A().hip[1] - 0.6], curl: (A().curl || 0) + 1 }), {}], [3, A({ span: 0, lean: A().lean - 4, hn: [A().hn[0] - 3, A().hn[1] + 1.2, A().hn[2]], w: A().w + 6, ha: (A().ha || 0) - 4 }), { ev: o.ev, pt: o.pt }], [8, A({ span: 0, hn: [A().hn[0] - 0.6, A().hn[1] + 0.2, A().hn[2]], w: A().w + 1 }), {}], [8, P({ hip: [-2, 25], lean: 10, curl: 7, span: 0, hn: [9, 27, 12], w: 60, both: 9, fn: [13, 0, 0], ff: [-14, 1, 34], ha: 6 }), {}]];
export const CLIPS = {
  idle: { loop: 1, keys: [0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * 2 * Math.PI, d = (1 - Math.cos(a)) / 2, l = (1 - Math.cos(a - 0.9)) / 2; return [8, P({ hip: [-0.6 - d * 0.4, 31.6 - d * 0.9], curl: 3 + d * 1.4, hn: [8 + l * 0.4, 31.4 - l * 1.3, 12], w: 82 - l * 5, ha: d * 2, hyaw: 40 + (i === 4 ? 7 : 0) }), {}]; }) },
  walk: { loop: 1, raw: W8 }, back: backOf(W8),
  // down on one knee, the stock at his cheek, and a light on the bolt's head while he has you
  attack: { keys: shoot((o = {}) => K(o), { held: 24, at: [33, 34], ev: 'bolt', pt: [33, 34] }) },
  // new: the same knee, but the nose of the bow goes down to the flags; the bolt skims them. Jump it
  attacklow: { keys: shoot((o = {}) => P({ ...LOW, ...o }), { held: 26, at: [35, 10], ev: 'skim', pt: [34, 5] }) },
  // and then he has it to span, with his foot in it and his back bent: that is when to have him
  span: { keys: [[7, SPAN(0), { ev: 'set', pt: [12, 0] }], [5, SPAN(0, { ha: 20, hip: [-5.4, 18.4], lean: 48 }), {}], [8, SPAN(0.57), {}], [7, SPAN(1, { hip: [-3, 28], lean: 22 }), { ev: 'nut', pt: [12, 16] }], [8, P({ hip: [-1.6, 30], lean: 9, curl: 9, yaw: 46, bolt: 0, hn: [8, 28, 13], w: 66, hf: undefined, both: 6, ha: 18 }), {}], [6, P({ hip: [-1, 31], lean: 5, curl: 5, hn: [8, 30, 12], w: 76, ha: 8 }), {}]] },
  guardin: { keys: [[3, P({ hip: [-2, 30.4], lean: 2, curl: 5, yaw: 30, hn: [11, 34, 12], w: 124, both: 0, ff: [-9.4, 1.4, 8] }), {}], [3, P({ ...TURNED, hip: [-4.6, 28.2], hn: [12, 34.6, 12], w: 163 }), {}]] },
  guard: { loop: 1, keys: [0, 1, 2, 3].map((i) => [7, P({ ...TURNED, hip: [-4, 29 - [0, 0.6, 0.9, 0.5][i]], hn: [13, 34 - [0, 0.6, 1, 0.6][i], 12], w: 158 - [0, 1.4, 2, 1][i] }), {}]) },
  guardhit: { keys: [[3, P({ ...TURNED, hip: [-7, 28.4], lean: -11, hn: [9.4, 35, 12], w: 170, ha: 18 }), {}], [6, P({ ...TURNED, hip: [-5.6, 28.6], lean: -6, hn: [11.6, 34.4, 12], w: 163, ha: 14 }), {}]] },
  // out of it by one long step back
  guardout: { keys: [[4, P({ hip: [-5, 28.4], lean: 7, curl: 6, yaw: 26, hn: [11, 34, 12], w: 130, both: -4, fn: [8, 1.4, 10], ff: [-15, 2, 14], ha: 8 }), { go: 0 }], [5, P({ hip: [-2, 30], lean: 7, curl: 4, yaw: 44, hn: [9, 32, 12], w: 100, both: 6, fn: [12, 0, 0], ff: [-9, 0, 0] }), { go: -9 }], [4, P({ hip: [-1, 31.2], lean: 4 }), { go: -7 }]] },
  // struck: knocked back upright, the bow thrown up before his face
  hurt: { keys: [[4, P({ hip: [-4.6, 30], lean: -14, curl: -5, yaw: 72, hyaw: 34, hn: [3, 41, 13], w: 132, both: 8, fn: [9, 3, -18], ff: [-10, 0, 0], ha: -16, eye: 1 }), {}], [5, P({ hip: [-5, 27.4], lean: 6, curl: 11, yaw: 62, hyaw: 34, hn: [6, 31, 13], w: 104, both: 8, fn: [8, 0, 0], ff: [-13, 0, 0], ha: 16 }), {}], [4, P({ hip: [-2.2, 30], lean: 6, curl: 7, hn: [7.4, 29.6, 12], w: 76, ff: [-9.6, 0, 0], ha: 8 }), {}]] },
  // killed: down on the knee he shoots from, the bow out of his hands, and over on his back with that knee still up
  death: { keys: [[4, P({ hip: [-4.6, 29.6], lean: -13, curl: -5, yaw: 72, hyaw: 32, hn: [3, 41, 13], w: 136, both: 8, fn: [9, 3, -18], ff: [-10, 0, 0], ha: -16, eye: 1 }), {}], [6, P({ hip: [-5, 21], lean: 10, curl: 18, yaw: 54, hyaw: 32, hn: [9, 26, 12], w: 60, both: 8, bolt: 0, fn: [9, 0, 0], ff: [-15, 1, 46], ha: 22, eye: 2 }), {}], [8, fl({ hip: [-7, 14], lean: 8, curl: 22, yaw: 46, hyaw: 32, hn: [6, 17, 14], hf: [11, 18, -6], fn: [9, 0, 0], ff: [-19, 1, 62], ha: 28, eye: 2, floorW: [15, 12, 62, 12], bolt: 0, span: 0, flat: 1 }), { ev: 'knee', pt: [-12, 0] }], [5, fl({ hip: [-10, 9.6], lean: -26, curl: 2, yaw: 44, hyaw: 32, hn: [-14, 20, 14], hf: [4, 20, -8], fn: [8, 0, 0], ff: [4, 1, -40], ha: 0, eye: 3, floorW: [22, 6, 78, 12], bolt: 0, span: 0, flat: 1 }), {}],
    [4, fl({ hip: [-12, 7], lean: -66, curl: -4, yaw: 40, hyaw: 32, hn: [-32, 10, 13], hf: [-20, 14, -10], fn: [9, 0, -10], ff: [6, 1, -66], ha: -8, eye: 4, floorW: [31, -8, 90, 11], down: 1, bolt: 0, span: 0, flat: 1 }), {}], ...[[4, -87, -4], [5, -84, 3], [28, -87, 2]].map(([d, l, h], i) => [d, fl({ hip: [-12.6, i === 1 ? 6.8 : 6.2], lean: l, curl: -4, yaw: 38, hyaw: 36, hn: [-24, 2.6, 15], hf: [-38, 3, -10], fn: [12, 0, -10], ff: [8, 1, -70], ha: h, eye: 4, floorW: [35, -8, 90, 11], down: 1, bolt: 0, span: 0, flat: 1, legs: BACK }), i ? {} : { ev: 'heap', pt: [-28, 0] }])] },
};
const B = PAL.PHOBOS.bone, HS = PAL.HERO.steel;
export const { cooked, ALL, clipOf, bakeKind } = maker(RIG, faces(CLIPS), () => ({ bolt: shaft(12, { wood: [WD[4], WD[3]], head: [HS[3], HS[4]], fl: [B[1], B[3]], vane: 3.4 }) }));
