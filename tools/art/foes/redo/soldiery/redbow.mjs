// The crossbowman of the red line: the darkest of them. Smooth violet-black plate, one great round shoulder, a peaked burgonet with a red cloth tied over his
// mouth, a crest of red horsehair from brow to nape, a short cape, a small crossbow with gilt limbs. He kneels to shoot.
import { soldier, LIVERY, glint, haft, edgeOf, metal, lum, nq, clamp, add, tone, step, VOID, GD, WD, BRIGHT, PAL } from './_soldier.mjs';
import { Img } from '../../../px.mjs'; import { spike } from '../../panoply/arms.mjs'; import { strand } from '../../panoply/body.mjs';
const BP = PAL.BOSSES_4.blackPlate, HO = PAL.PHOBOS.hose, SV = PAL.ARMS.silver, DUSK = [BP[1], HO[1], HO[2], HO[3], HO[4], BP[6], SV[2]];
export const L = { ...LIVERY.red, id: 'redbow', metal: DUSK, hat: DUSK, pad: HO, boot: HO };
const R = L.cloth, HT = L.hat, LN = PAL.FOES_GARRISON.linen;
// the cloth over his mouth, set by hand: drawn tight on the jaw ahead, in two folds to a knot behind
const im = (T, M, w = T[0].length) => { const m = new Img(w, T.length); T.forEach((r, y) => [...r].forEach((e, x) => { if (e !== '.') m.px(x, y, M[e]); })); return m; };
const BIB = im(['1122221', '123343.', '123432.', '.12331.', '..122..', '...11..'], R);
// his fists by themselves: closed on the tiller from below, near and far; and on the string, a pair of them
const D6 = DUSK, DK = { ...DUSK, k: VOID }, GRIP = [im(['5665k', '5654k', 'k431k', '.kkk.'], DK), im(['.665k', 'k543k', '.kkk.'], DK)], KNUCK = im(['.kkkkkkk.', 'k665k665k', 'k654k543k', 'k431k321k', '.kk...kk.'], DK);
const BURGONET = { square: 0.94, rows: [[-2.6, 4.2, 4.8, 4.6], [0.4, 4.7, 5, 4.5], [3.4, 5, 5.2, 4.6], [5.2, 5.1, 5.4, 4.8], [5, 10.4, 6, 5.8], [6, 10, 6, 5.7], [7.4, 5.8, 5.8, 5.2], [10.2, 4.8, 5.2, 4.7], [12.2, 3, 3.4, 3], [13, 0.2, 0.3, 0.2]],
  lift: (h, th) => (h > 4.6 && h < 7 ? Math.max(0, Math.cos((th * Math.PI) / 180)) ** 3 * 0.9 : 0),
  paint(c, q) { const { h, th, a, n, w } = q; if (h < 5.3 && w < 5.2) { if (a > 74) return metal(HT, n, a > 100 ? -1 : 0); if (h > 3) return VOID; return c.p.legs ? R[clamp(step(lum(n), [0.1, 0.55]) + 1, 0, 5)] : R[a > 40 || h < -1.4 ? 0 : 1]; }
    if (n[1] > 0.3 && h < 5.6) return HT[0]; if (h < 6.7 && a < 80) return HT[h > 5.4 ? 6 : 4]; if (h < 7.6 && h > 6.6) return HT[1]; return metal(HT, n, a > 100 ? -1 : 0); },
  extra(c, J) { glint(c, J, L, 4.2, 18, 5.4); if (!c.p.legs) { R.forEach((v) => c.keep.add(v)); const o = J.P(0.4, 3.4, 0); c.V.sprite(BIB, Math.round(o[0]) - 3, Math.round(o[1]) - 2, o[2] + 5.6 * c.k, c.G('helm')); }
    // the horsehair: stiff, cut round, thick at the crown, down to the nape
    const P = Array.from({ length: 12 }, (_, i) => { const t = i / 11, f = (44 - t * 176) * Math.PI / 180; return J.P(6.2 + Math.cos(f) * 9, Math.sin(f) * (t < 0.3 ? 7 : 8.4) - 0.4, 0); }); c.tube(strand(P, 2), strand(P, 2).map((_, i, A) => { const t = i / (A.length - 1); return 1.5 + 1.9 * Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.08)) ** 0.7; }), (q) => { const e = (q.u / c.k) % 2.3; let i = step(lum(nq(q)), [0.05, 0.4, 0.8]) + 2; if (e < 0.7) i--; return R[clamp(i, 1, 5)]; }, 'crest'); } };
// the crossbow, no longer than his forearm and hand: a dark stock with a gilt lock plate, a stirrup at its nose, the limbs gilt and
// canted a little to us. p.span: 1 the string on the nut, 0 let go; p.bolt === 0: nothing on the stock; p.cheek: he has it at his
// cheek, and the tiller lies over his near arm; p.down: flat on the flags (floorW given 8 under them, so that the rig lays it as it is told); p.pull: the string drawn up so many px in his two fists
export const crossbow = (c, h0, U, p) => { const W = edgeOf(U, 0), k = c.k, h = p.cheek ? add(add(h0, W, -1.4 * k), [0, 0, 7 * k]) : p.down ? add(h0, [0, -10.4 * k, 0]) : h0, at = (a, b, z = 0) => { const v = add(add(h, U, a * k), W, b * k); return [v[0], v[1], v[2] + z * k]; }, sp = p.span ?? 1, N0 = 15;
  if (p.cheek || p.flat) c.tube([at(-10, 0.9), at(-5, 0.2), at(3, 0)], [1.9, 1.6, 1.5], (q) => WD[q.ny > 0.42 ? 0 : q.ny < -0.3 ? 4 : 3], 'weapon', { flat0: true }); else c.tube([at(-10, 2.8), at(-5, 1), at(1, 0)], [2.2, 1.7, 1.5], (q) => WD[clamp(step(lum(nq(q)), [0.1, 0.6]) + 1, 0, 5)], 'weapon', { flat0: true }); haft(c, h, U, 0, N0 + 1, 1.45, { ramp: WD, base: 1, wrap: [[1, 4.6, GD]] });
  const fist = (im, a, b, z, dx = 0) => { im.d.forEach((v) => v && c.keep.add(v)); const o = at(a, b, z); c.V.sprite(im, Math.round(o[0] + dx), Math.round(o[1]), o[2], c.G('fists')); }; if (p.cheek) { fist(GRIP[1], 7, 1.4, 4, -2); fist(GRIP[0], -4, 1.4, 6, -2); }
  const fl = p.flat ? 0.2 : 1, zz = p.flat ? 1.7 : 1, dx = 4.2 + sp * 2.8, dy = 9 - sp * 1.2; for (const s of [1, -1]) { const T = [at(N0, 0, s * 0.6), at(N0 - 0.2, s * 3.8 * fl, s * 2.2 * zz), at(N0 - dx * 0.42, s * dy * 0.74 * fl, s * 4.2 * zz), at(N0 - dx, s * (dy + 1.4) * fl, s * 6 * zz)]; c.tube(strand(T, 3), strand(T, 3).map((_, i, A) => 1.35 - 0.65 * (i / (A.length - 1))), (q) => GD[clamp(step(lum(nq(q)), [0, 0.4, 0.8]) + 1, 0, 4)], 'bow'); c.V.tube([p.pull === undefined ? T[3] : add(T[3], [0, 0, 5 * k]), p.pull === undefined ? at(sp ? 4 : 9.4, -1.2, s * 0.3) : at(N0 - dx - p.pull, 0, 11)], [0.5 * k, 0.5 * k], () => LN[2], c.G('string')); } if (p.pull !== undefined) fist(KNUCK, N0 - dx - p.pull - 1, 0, 13, -4);
  c.tube([at(N0 + 1, 1.8), at(N0 + 4.4, 1.6), at(N0 + 4.4, -1.6), at(N0 + 1, -1.8)], [0.75, 0.75, 0.75, 0.75], (q) => L.metal[lum(nq(q)) > 0.4 ? 6 : 4], 'weapon');
  if (sp && p.bolt !== 0) { c.tube([at(4, -1.9), at(N0 + 3, -1.9)], [0.7, 0.7], () => WD[5], 'bolt'); spike(c, at(N0 + 2.6, -1.9), U, W, 4.6, 1.5, { M: BRIGHT, g: 'bolt' }); } if (!p.flat) c.tube([at(2, 1.4), at(-2, 3.4)], [0.6, 0.5], () => L.metal[5], 'weapon'); };
export const RIG = soldier({ id: 'redbow', helm: BURGONET, weapon: crossbow, wlen: 20, body: { mantle: false, round: 1, tails: false, cape: { len: 23, a0: -46, a1: 34, flare: 1.8 } },
  before(c) { const g = c.g, a = g.at(1.2, -6.2, 5.4, g.yawP), b = add(a, [-2.4 * c.k, 11 * c.k, 1]); c.tube([a, b], [2.6, 2.1], (q) => (q.q < 0.14 ? GD[3] : L.leather[clamp(step(lum(nq(q)), [0.1, 0.6]) + 2, 0, 4)]), 'case', { flat0: true }); for (const d of [-1.3, 0, 1.3]) { const o = add(a, [d * c.k, 0, 0.5]), e = add(a, [(d * 1.3 + 0.6) * c.k, -4.2 * c.k, 0.5]); c.tube([o, e], [0.6, 1], (q) => (q.q > 0.35 ? PAL.PHOBOS.bone[d > 0 ? 3 : 2] : WD[4]), 'case'); } },
  stand: { hip: [-0.6, 31.6], lean: 3, curl: 3, yaw: 54, hyaw: 40, pn: [-1, 0.1, 0.2], hn: [8, 31.4, 12], w: 84, both: 9, fn: [8.6, 0, 0], ff: [-7.8, 0, 0] } }, L);
export const P = RIG.P;
export const POSES = { IDLE: P(), ATTACK: P({ hip: [-3, 16.4], lean: 1, curl: 1, yaw: 46, hyaw: 40, pn: [-0.3, -1, 0.5], hn: [11, 33.6, 10], w: 90, both: 9, fn: [15, 0, 0], ff: [-18, 1, 58], ha: 4, cheek: 1 }) };

// ---------------------------------------------------------------------------------------------- what he does
import { march, backOf, maker, shaft, ridge, part, all } from './_clips.mjs';
const T = POSES.ATTACK, K = (o) => P({ ...T, ...o }), fl = (o) => P({ wn: null, handN: 'open', handF: 'open', ...o });
// for the ankles: down over his knee, the nose of it a hand off the flags
const LOW = P({ hip: [-5, 14.6], lean: 33, curl: 10, yaw: 44, hyaw: 38, pn: [-0.4, -0.6, 0.7], hn: [15.4, 14.6, 12], w: 75, both: 9, fn: [13, 0, 0], ff: [-20, 1, 60], ha: -6 });
// spanning: the bow on its nose and a foot in the stirrup, doubled over it, both fists on the string; b: how far up he has it (7 px of it
// at the last, in a peak at his fists, and his back coming straight with it)
const SPAN = (b, o) => fl({ handN: 'fist', handF: 'fist', hip: [-5 + b * 1.4, 19 + b * 7.6], lean: 46 - b * 20, curl: 16 - b * 6, yaw: 46, hyaw: 34, floorW: [11, 20.4, 0, 7], pull: b * 7, span: b, bolt: 0, hn: [9.4, 11 + b * 9, 11], hf: [13, 11 + b * 9, 2], fn: [11.6, 1.4, -4], ff: [-10, 0, 0], ha: 16 - b * 4, ...o });
// behind the bow: it stands across him, and what he shows is that one round shoulder
export const TURNED = P({ hip: [-4, 29], lean: -3, curl: 7, yaw: 8, hyaw: 30, pn: [-0.4, -0.7, 0.8], hn: [13, 34, 12], w: 158, both: -7, fn: [9, 0, 0], ff: [-11, 0, 0], ha: 12 });
const W8 = march(P, { adv: 3.25, dur: 5, h: 30.6, x0: 8, turn: 6, hipTurn: 5, lift: [4, 5, 2.4], each: (i, { b, late, s }) => ({ lean: 6, curl: 4, hn: [8 - s * 0.7, 30.8 + late * 1.1, 12], w: 84 + late * 2, ha: -b * 1.2 }) }).frames.map((q) => [5, q.p, { go: 3.25 }]);
const BACK = { n: [[3, 14, 8], [12, 3.6, 9], -18], f: [[2, 5, -5], [17, 3.6, -5], -70] };
const LAIN = all(part(['thighN', 'cuisseN', 'kneeN', 'shinN'], ['thighF', 'cuisseF', 'kneeF', 'shinF', 'footF'], VOID), ridge(['thighN', 'cuisseN', 'shinN', 'farmN', 'uarmN'], DUSK[5]));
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
    [4, fl({ hip: [-12, 7], lean: -66, curl: -4, yaw: 40, hyaw: 32, hn: [-32, 10, 13], hf: [-20, 14, -10], fn: [9, 0, -10], ff: [6, 1, -66], ha: -8, eye: 4, floorW: [31, -8, 90, 11], down: 1, bolt: 0, span: 0, flat: 1, fx: LAIN }), {}], ...[[4, -87, -4], [5, -84, 3], [28, -87, 2]].map(([d, l, h], i) => [d, fl({ hip: [-12.6, i === 1 ? 6.8 : 6.2], lean: l, curl: -4, yaw: 38, hyaw: 36, hn: [-24, 2.6, 15], hf: [-38, 3, -10], fn: [12, 0, -10], ff: [8, 1, -70], ha: h, eye: 4, floorW: [35, -8, 90, 11], down: 1, bolt: 0, span: 0, flat: 1, legs: BACK, fx: LAIN }), i ? {} : { ev: 'heap', pt: [-28, 0] }])] },
};
const B = PAL.PHOBOS.bone, HS = PAL.HERO.steel;
export const { cooked, ALL, clipOf, bakeKind } = maker(RIG, CLIPS, () => ({ bolt: shaft(12, { wood: [WD[4], WD[3]], head: [HS[3], HS[4]], fl: [B[1], B[3]], vane: 3.4 }) }));
