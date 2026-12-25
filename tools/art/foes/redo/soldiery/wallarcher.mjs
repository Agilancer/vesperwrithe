// The archer on the wall: the youngest of the red line, fair hair to his collar under a gilt-edged steel cap, one long white plume; a quilted
// coat of cream linen with half a red tabard over it, a bow as tall as his chest and legs, a quiver of red-fletched arrows. Where the builder set him, there he stands.
import { guard, V3, PAL, M, GD, RED, STEEL, WD, HIDE, GLOVE, clamp, lerp, step, lum, HEADS, SKIRT, PLUME, fold, drawRings, FG, pin, strand, VEE7, VGOLD, faces } from './_guard.mjs';
import { edgeOf, tone } from './_soldier.mjs';
const { add, sub, unit } = V3, R = RED, BRIGHT = PAL.FOES_GARRISON.steel, G = PAL.PHOBOS.grey, HS = PAL.HERO.steel;
HEADS.wallarcher = { rise: 1, px: `
  .......BCDCB.....
  .....BCDEEDDCB...
  ....BCDEEDDDDCB..
  ....BCDEDDDDDDCB.
  ...tTTTTTTTTTTTTt
  ...34553smmmrrrr.
  ..344554smmmweL..
  ..344553asmmllLl.
  ..234554asmmlll..
  .2334543.asmNMl..
  .234544..asmmjm..
  .23443...aasmm...
  ..2332...aas.....
  ...22............` };
const LOOK = { id: 'wallarcher', skin: PAL.HERO.skin, hair: PAL.FOLK.blonde.slice(1), hat: STEEL.slice(1), trim: [GD[4], GD[3]], brow: PAL.FOLK.blonde[1] };
const WHITE = [G[2], G[3], G[4], G[5], PAL.ENV.marble[7], PAL.ENV.marble[7]];
// an arrow in his near hand, or on the string (p.nock): from h along U
const arrow = (c, h, U, back = -4) => { const W = edgeOf(U, 0); c.tube([add(h, U, back), add(h, U, back + 32)], [0.75, 0.75], () => WD[5], 'arrow'); c.tube([add(h, U, back), add(h, U, back + 6.4)], [1.9, 1.5], (q) => (Math.abs(q.s) < 0.22 ? WD[4] : R[q.s < 0 ? 5 : 3]), 'arrow', { flat0: true }); c.V.panel(add(h, U, back + 31), U, W, [[0, -1.9], [2, -1.7], [5.8, 0], [2, 1.7], [0, 1.9]], (a, b) => BRIGHT[b < 0 ? 6 : 5], c.G('arrow'), { lift: 0.5 }); };
// the bow in his far hand. p.bw: the way it looks (90 level), p.dr: 0 strung and still .. 1 full drawn: the limbs come back and in
const LIMB = 25; export const bow = (c, A) => { const p = c.p, w = (p.bw ?? 78) * Math.PI / 180, D = [Math.sin(w), Math.cos(w), 0], V = [D[1], -D[0], 0], dr = p.dr || 0, L0 = p.bowAt, h = L0 ? [L0[0], -L0[1], L0[2]] : A.hand, sq = p.flat ? 0.34 : 1, at = (a0, b, z = 0, a = a0 * sq) => [h[0] + D[0] * a + V[0] * b, h[1] + D[1] * a + V[1] * b, h[2] + z], tip = (s) => at(-7.4 - dr * 7.4, s * (LIMB - dr * 3.6));
  for (const s of [1, -1]) { const S = strand([at(0.8, s * 0.5), at(1.6, s * 8), at(-0.8 - dr * 2, s * 16), at(-5 - dr * 6, s * (22 - dr * 2.4)), tip(s)], 3); c.tube(S, S.map((_, i, Q) => 1.5 - 0.75 * (i / (Q.length - 1))), (q) => (q.q > 0.93 ? GD[4] : q.q > 0.2 && q.q < 0.25 ? GD[3] : WD[clamp(step(lum(q), [0.05, 0.45, 0.85]) + 2, 0, 5)]), 'bow'); }
  c.tube([at(0.6, -3.2), at(0.6, 3.2)], [2, 2], (q) => HIDE[clamp(step(lum(q), [0.1, 0.6]) + 2, 0, 4)], 'bow'); const pull = p.nock ? c.g.armN.hand : at(-7.2, 0); for (const s of [1, -1]) c.V.tube([tip(s), pull], [0.42, 0.42], () => G[4], c.G('string')); if (p.nock) { const T = at(1, 1.8); arrow(c, pull, unit(sub([T[0], T[1], pull[2] - (15 - dr * 12.6)], pull)), -1); } };
const quiver = (c) => { const { g } = c, a = g.at(3, -7.6, 3), b = g.at(16.4, -8.6, 7), u = unit(sub(b, a)); c.tube([add(a, u, -3), add(a, u, 13)], [2.6, 3.2], (q) => (q.q > 0.88 || q.q < 0.1 ? M.gold(lum(q)) : M.brown(lum(q), -1)), 'sheaf', { flat1: true });
  for (const [d, h, r] of [[1.4, 7.4, [G[3], G[5]]], [-2.3, 7.8, [R[2], R[4]]], [2.6, 5.4, [R[3], R[5]]], [0.2, 9, [R[2], R[4]]]]) { const o = add(add(a, u, 11), [d, 0, (3 - d) * 0.4]), v = unit([u[0] + d * 0.09, u[1], u[2]]); c.tube([o, add(o, v, h)], [0.6, 0.6], () => WD[4], 'sheaf'); c.tube([add(o, v, h - 5), add(o, v, h)], [1.5, 1.1], (q) => r[q.s > 0 ? 0 : 1], 'fl' + d, { flat1: true }); } };
// quilted linen, stitched down; half a tabard of red on his breast
const quilt = (v, f, d = 0) => M.cream(v + 0.06, f < 0.24 ? -1 + d : d), fr = (x) => ((x % 1) + 1) % 1, trunk = ({ u, s, as, v }) => { if (u >= 1.8 && u < 4) return as < 1.6 ? GD[u > 2.8 ? 5 : 3] : M.brown(v, u > 3 ? 0 : -1); if (as < 6) return as > 5.1 ? GD[v > 0.45 ? 4 : 3] : M.red(v + 0.06, u < 1.8 ? -1 : 0); return quilt(v, fr(s / 3)); };
export const RIG = guard({ id: 'wallarcher', head: LOOK, neck: 2.4, weapon: (c, h, U, p) => { if (!p.nock && p.arrow !== 0) arrow(c, h, U, -7); }, shield: bow, wlen: 24, trunk, before: quiver, build: { torso: 17, shr: 7.8 },
  legs: { R: M.wine, boot: M.brown, kind: 'tall' }, arm: { S: M.cream, kind: 'full', cuff: M.brown, cuff0: 0.3, trim: GD, hand: GLOVE },
  cloth: [SKIRT('coat', { a0: -150, a1: 140, n: 10, kn: 4, u: 2.6, rf: 5.2, rs: 6.6, len: 11, flare: 0.55, paint: (q) => (q.back ? M.cream(0, -2) : q.end < 1.3 ? RED[q.v > 0.45 ? 4 : 3] : quilt(q.v, fr(q.jj * 1.2))) }), SKIRT('tab', { a0: -34, a1: 34, n: 4, kn: 5, u: 2.8, rf: 6, rs: 7, len: 15, flare: 0.3, bias: 1.6, group: FG.apron, paint: fold(M.red, { pl: 2, off: 0.4 }) }),
    PLUME({ id: 'plume', root: [6, 1], a0: -34, curl: -118, len: 31, ramp: WHITE, stiff: 0.62, w: [1.3, 2.7, 3, 2.3, 0.7] })],
  over: (c) => { pin(c, 10.6, 180, VEE7, VGOLD); drawRings(c.V, c.gf, [[15.4, 5, 6.6, 0.4], [17, 4.4, 5.2, 0.2], [18.2, 3.8, 4.2, 0]], (q) => (q.i > 1.5 ? RED[q.v > 0.5 ? 4 : 3] : M.cream(q.v)), FG.collar, { bias: 2 }); },
  stand: { hip: [0, 33.4], lean: 0, curl: 1, yaw: 48, hyaw: 40, pn: [-1, 0.5, 0.3], hn: [8, 36, 11], w: 110, nock: 1, dr: 0, bw: 80, hf: [20.6, 33.4, -2], pf: [0.2, -1, -0.3], fn: [6, 0, 0], ff: [-6.4, 0, 0] } });
export const P = RIG.P;
export const POSES = { IDLE: P(), ATTACK: P({ hip: [-2.4, 31], lean: -5, curl: -2, yaw: 66, hyaw: 44, pn: [-1, 0.9, 0.2], hn: [-0.4, 46.6, 12], w: 90, nock: 1, dr: 1, bw: 91, hf: [24, 45.6, -3], fn: [11.4, 0, 0], ff: [-10, 0, 0], ha: 2 }) };

// ---------------------------------------------------------------------------------------------- what he does
import { march, maker, shaft } from './_clips.mjs';
const S = Math.sin, R1 = Math.PI / 180, none = { nock: 0, arrow: 0 }, fl = (o) => P({ wn: null, handN: 'open', handF: 'open', ...none, ...o });
// a shot at an angle (a: 90 level, less is down at you, more is up): the bow out along it, the fist drawn back along it to the jaw
const aim = (a, d, o) => { const u = [S(a * R1), -Math.cos(a * R1)], [bx, bh] = o.bow, l = 7.4 + d * 17; return P({ nock: 1, dr: d, bw: a + 1, w: a, hf: [bx, bh, -3], hn: [bx - u[0] * l, bh - u[1] * l - 0.6, 12], pn: [-1, 0.9, 0.2], ...o.p }); };
const LEVEL = { bow: [24, 46], p: { hip: [-2.4, 31], lean: -5, curl: -2, yaw: 66, hyaw: 44, fn: [9, 0, 0], ff: [-8, 0, 0], ha: 2 } }, DOWN = { bow: [21, 37], p: { hip: [-3, 31.6], lean: 7, curl: 3, yaw: 62, hyaw: 40, fn: [9, 0, 0], ff: [-8, 0, 0], ha: 12 } }, UP = { bow: [16, 61], p: { hip: [-1, 30.6], lean: -17, curl: -8, yaw: 62, hyaw: 42, fn: [9, 0, 0], ff: [-8, 0, 0], ha: -16 } };
// out: how far along the arrow its head is from the bow hand (where the missile starts)
const shot = (a, L, ev, held) => { const u = [S(a * R1), -Math.cos(a * R1)], tip = [L.bow[0] + u[0] * 10, L.bow[1] + u[1] * 10], q = (d, o = {}) => { const p = aim(a, d, L); return { ...p, ...o }; }, open = { nock: 0, arrow: 0, handN: 'open' };
  return [[6, P({ hip: [-0.8, 32.4], lean: L.p.lean * 0.4, yaw: 56, hyaw: 42, bw: 70 + (a - 70) * 0.6, w: 100, hf: [(19 + L.bow[0]) / 2, (32 + L.bow[1]) / 2, -2], hn: [8, (35 + L.bow[1]) / 2 - 1, 12], nock: 1, dr: 0.05, fn: [8, 1.6, -6], ff: [-7, 0, 0] }), {}], [6, q(0.5), { ev: 'draw' }], [Math.ceil(held * 0.6), q(1), { tell: ['glint', held], at: tip }], [held - Math.ceil(held * 0.6), q(1.04, { hip: [L.p.hip[0] - 0.4, L.p.hip[1] - 0.6], curl: L.p.curl + 1 }), {}],
    [3, q(1, { ...open, dr: -0.12, hn: [q(1).hn[0] - 7, q(1).hn[1] + 0.6, 13], bw: a + 7 }), { ev, pt: tip }], [8, q(1, { ...open, dr: 0, hn: [q(1).hn[0] - 6, q(1).hn[1] - 2, 13], hf: [L.bow[0] - 1, L.bow[1] - 2.4, -3], bw: a - 6 }), {}],
    [8, P({ ...none, hip: [-0.6, 32.4], lean: 1, yaw: 62, hyaw: 40, bw: 72, hf: [20, 38, -2], hn: [-9, 53, 9], pn: [-0.5, 1, 0.5], fn: [7.4, 0, 0], ff: [-7, 0, 0], ha: 4 }), {}], [7, P({ nock: 0, hip: [-0.4, 32.6], lean: 0, yaw: 58, bw: 68, hf: [20, 35, -2], hn: [-2, 56, 12], w: 34, pn: [-0.2, 1, 0.5], fn: [6.6, 0, 0], ff: [-6.6, 0, 0], ha: 3 }), { ev: 'arrowout' }], [6, P({ nock: 0, hip: [-0.2, 32.6], lean: 1, yaw: 52, bw: 68, hf: [19.4, 33, -2], hn: [7, 43, 13], w: 72, ha: 4 }), {}]]; };
// down behind the line of the parapet: the bow laid flat along it, his head between his shoulders
const LOW = [-14, -29, 34, 29], DUCK = P({ ...none, hold: 'down', hip: [-5, 9.4], lean: 50, curl: 34, yaw: 48, hyaw: 36, hn: [6, 9, 14], hf: [15, 8, -4], pf: [0.4, 1, -0.4], bw: 6, fn: [9, 0, 0], ff: [-13, 1, 56], ha: -18 });
export const CLIPS = {
  // he watches: the bow eased and taken up, and now and then a look along the wall
  idle: { loop: 1, keys: [0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * 2 * Math.PI, d = (1 - Math.cos(a)) / 2, l = (1 - Math.cos(a - 0.9)) / 2; return [8, P({ hip: [-d * 0.3, 32.8 - d * 0.8], curl: 1 + d, hf: [20.6 - l * 0.4, 33 - l * 1.4, -2], hn: [8 - l * 0.3, 35.4 - l * 1.3, 11], bw: 80 - l * 2, ha: d * 1.5, hyaw: 40 + (i === 3 ? 12 : i === 4 ? 14 : 0) }), {}]; }) },
  // draw, hold, loose; and the next one out of the quiver. Level, or down at a man under the wall
  attack: { keys: shot(90, LEVEL, 'arrow', 20) }, attackdown: { keys: shot(62, DOWN, 'arrow', 20) },
  // new: one up over everything, that comes down where you stood (its place marked on the floor)
  attackhigh: { keys: shot(146, UP, 'high', 24) },
  guardin: { keys: [[4, P({ ...none, hip: [-2, 24], lean: 24, curl: 14, yaw: 50, hn: [8, 26, 13], hf: [18, 24, -3], bw: 40, fn: [8, 0, 0], ff: [-8, 1, 20], ha: 0 }), {}], [4, P({ ...DUCK, hip: [-5, 8.6], hf: [15, 7.4, -4] }), { ev: 'set', pt: [-6, 0], body: LOW }]] },
  guard: { loop: 1, keys: [0, 1, 2, 3].map((i) => [7, P({ ...DUCK, hip: [-5, 9.4 - [0, 0.4, 0.7, 0.4][i]], ha: -18 + [0, 0, 4, 6][i] }), { body: LOW }]) },
  guardhit: { keys: [[3, P({ ...DUCK, hip: [-6.4, 8.6], curl: 38, ha: -10 }), { body: LOW }], [5, P({ ...DUCK, hip: [-5.6, 9], ha: -14 }), { body: LOW }]] },
  guardout: { keys: [[5, P({ ...none, hip: [-3, 20], lean: 26, curl: 14, yaw: 50, hn: [7, 22, 13], hf: [18, 24, -3], bw: 44, fn: [8, 0, 0], ff: [-9, 1, 26], ha: -4 }), {}], [5, P({ nock: 0, hip: [-1, 31], lean: 6, curl: 5, hn: [6, 34, 13], w: 80, hf: [19, 31, -2], bw: 64 }), {}]] },
  // struck: bent back over his heels where he stands, and he does not give a step
  hurt: { keys: [[4, P({ ...none, hip: [-3, 31.4], lean: -13, curl: -6, yaw: 74, hyaw: 36, hn: [-10, 37, 13], handN: 'open', hf: [17, 40, -2], bw: 112, fn: [6, 2, -12], ha: -14, eye: 1 }), {}], [5, P({ ...none, hip: [-3, 28.6], lean: 17, curl: 13, yaw: 62, hyaw: 34, hn: [5, 27, 14], hf: [17, 27, -3], bw: 50, ha: 18 }), {}], [4, P({ nock: 0, hip: [-1.2, 31.4], lean: 7, curl: 6, hn: [7, 32, 13], w: 92, hf: [18.6, 30, -2], bw: 62, ha: 8 }), {}]] },
  // killed: he sits down on the wall-walk with his chin on his breast, and goes over on his side, the bow beside him
  death: { keys: [[4, P({ ...none, hip: [-3, 31], lean: -13, curl: -6, yaw: 74, hyaw: 34, hn: [-10, 38, 13], handN: 'open', hf: [17, 41, -2], bw: 114, fn: [6, 3, -16], ha: -16, eye: 1 }), {}], [6, P({ ...none, hip: [-6, 20], lean: 2, curl: 16, yaw: 54, hyaw: 32, hn: [0, 22, 14], hf: [15, 25, -4], bw: 60, fn: [9, 0, 0], ff: [-4, 0, 0], ha: 20, eye: 2 }), {}], [8, fl({ hip: [-7, 15.4], lean: 14, curl: 22, yaw: 46, hyaw: 32, hn: [4, 13, 15], hf: [13, 15, -7], bowAt: [22, 14, -4], bw: 40, legs: { n: [[4, 4.4, 8], [-13, 3.6, 9], 150], f: [[1, 4.4, -6], [-16, 3.6, -7], 154] }, fn: [-18, 1, 70], ff: [-20, 1, 70], ha: 26, eye: 3 }), { ev: 'sit', pt: [-9, 0] }], [5, fl({ hip: [-8, 12.6], lean: 48, curl: 24, yaw: 60, hyaw: 36, hn: [15, 6, 15], hf: [20, 7, -4], bowAt: [25, 5, -8], bw: 14, legs: { n: [[4, 4.4, 8], [-13, 3.6, 9], 150], f: [[1, 4.4, -6], [-16, 3.6, -7], 154] }, fn: [-18, 1, 70], ff: [-20, 1, 70], ha: 20, eye: 4 }), {}],
    [4, fl({ hip: [-9, 6.4], lean: 60, curl: 14, yaw: 78, hyaw: 40, hn: [18, 4, 14], hf: [21, 3, 2], bowAt: [26, 2, -12], bw: 2, flat: 1, legs: { n: [[-1, 7, 5], [-14, 3.6, 7], 160], f: [[-6, 5, -8], [-20, 3.2, -8], 168] }, fn: [-30, 1, 70], ff: [-22, 0, 4], ha: 14, eye: 4 }), {}], ...[[4, 87, -6], [5, 85, 0], [28, 87, -3]].map(([d, l, h], i) => [d, fl({ hip: [-9, i === 1 ? 7 : 6.4], lean: l, curl: 2, yaw: 84, hyaw: 46, hn: [21, 3, 14], hf: [19, 3, 4], bowAt: [27, 2, -12], bw: 2, flat: 1, legs: { n: [[-3, 6, 5], [-16, 3.4, 8], 160], f: [[-20, 4.4, -9], [-34, 3.2, -10], 172] }, fn: [-39, 1, 76], ff: [-22, 0, 4], ha: h, eye: 4 }), i ? {} : { ev: 'heap', pt: [10, 0] }])], },
};
export const { cooked, ALL, clipOf, bakeKind } = maker(RIG, faces(CLIPS), () => ({ arrow: shaft(18, { wood: [WD[4], WD[3]], head: [HS[3], HS[4]], fl: [R[3], R[5]], vane: 4.6 }) }));
