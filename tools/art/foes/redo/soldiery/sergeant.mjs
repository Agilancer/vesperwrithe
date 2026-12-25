// The sergeant of the red line: the oldest of them and the tallest, a grey moustache and a scar under a burgonet with a gilt peak and three red
// plumes standing off it; gilt-edged plate, a long red cape, and a hammer on a long haft over his shoulder.
import { Img } from '../../../px.mjs'; import { guard, V3, PAL, M, GD, RED, STEEL, WD, HIDE, GLOVE, clamp, step, lum, HEADS, SKIRT, CAPE, PLUME, fold, drawRings, FG, haft, flatOf, board, arc, crest, flat, faces } from './_guard.mjs';
import { GREY } from '../../../folk/look.mjs';
const { add, sub, unit } = V3, R = RED, INK = PAL.INK;
HEADS.sergeant = { rise: 3, fold: -2, px: `
  .....tTTt........
  ....BCDEDDCB.....
  ...BCDEEDDDCB....
  ..BCDEEDDDDDCB...
  ..BCDEDDDDDDDCB..
  ..BCDEDDDDDDDDCB.
  ..TTTTTTTTTTTTTTT
  ..BCDDCB3smmrrrr.
  ..BCDDCB3smmweL..
  ..BCDDCB2spmllLl.
  ..BCDDCBTasp4544.
  ..BCDCCBTa44NM45.
  .BCCCB.TTa43mml4.
  .ABBB..tTTas3mm..
  ........ttasmm...` };
const LOOK = { id: 'sergeant', skin: PAL.HERO.skin, hair: GREY, hat: STEEL.slice(1), trim: [GD[4], GD[2]], brow: GREY[1], nose: PAL.HERO.skin[1], lip: GREY[2] };
// the hammer: a long ash haft bound at the grip and iron-shod; a head with a flat toothed face, a beak behind it and a spike above, all on a gilt socket
export const AT = 36; export const hammer = (c, h, U, p) => { const W = flatOf(U, p.wr || 0), at = (P) => P.map(([a, b]) => [a + AT, b]); haft(c, h, U, -14, AT, 1.3, M.brown, { wrap: [[-4, 4, M.hide], [AT - 9, AT - 7.4, M.gold], [-14, -12, M.steel]] });
  board(c, h, U, W, at([[-2.6, 1], [-3.4, 4.6], [-4, 8.6], [4.4, 8.6], [3.8, 4.6], [3, 1]]), (a, b) => { const x = a - AT; return b > 7 ? STEEL[Math.abs(x) > 2.6 || Math.abs(x) < 0.9 ? 5 : 3] : b > 6 ? STEEL[1] : STEEL[x > 1.2 ? 5 : x > -1.4 ? 3 : 2]; }, { lift: 0.4 });
  board(c, h, U, W, at([[2.6, -1], [2.8, -3.4], [0.6, -7.4], [-3.4, -10.4], [-1.4, -5.6], [-2.4, -1]]), (a, b) => STEEL[a - AT > b * 0.34 + 1.6 ? 5 : 3], { lift: 0.4 }); board(c, h, U, W, at([[2, -1.4], [5, -1.6], [12, 0], [5, 1.6], [2, 1.4]]), (a, b) => (b > 0.3 || a - AT > 9 ? STEEL[5] : STEEL[3]), { lift: 0.3 }); haft(c, h, U, AT - 3.4, AT + 3.2, 1.9, M.gold); };
// his horn, when he calls: a short ox horn bound with gilt, from his lips up and out ahead of him, in the far fist
const HORN = [PAL.PHOBOS.bone[1], PAL.PHOBOS.bone[2], PAL.PHOBOS.bone[3], PAL.PHOBOS.bone[4]];
const FIST = (() => { const im = new Img(5, 5), T = { k: INK, 5: GLOVE[4], 4: GLOVE[3], 3: GLOVE[2], 2: GLOVE[1] }; ['kkkkk', 'k455k', 'k344k', 'k233k', '.kkk.'].forEach((r, y) => [...r].forEach((e, x) => { if (e !== '.') im.px(x, y, T[e]); })); return im; })();
const horn = (c, A) => { if (!c.p.horn) return; const h = A.hand, a = (c.p.horn - 90) * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], n = [u[1], -u[0]], at = (s, t) => [h[0] + u[0] * s + n[0] * t, h[1] + u[1] * s + n[1] * t, h[2] + 7], P = [at(-7, 2.4), at(-3, 0.4), at(1.4, 0), at(5.6, 1.4), at(9.4, 4.6)];
  c.V.tube(P, [0.8, 1.2, 1.7, 2.3, 3.1], (q) => (q.q > 0.44 && q.q < 0.52 ? GD[3] : HORN[clamp(step(lum(q), [0.1, 0.45, 0.8]), 0, 3)]), c.G('horn'));
  // its mouth, side-on: a rim of gilt behind, the dark within, one light px on the lip of it; and the fist that has it from below
  const m = unit(sub(at(9.4, 4.6), at(5.6, 1.6))), v = [m[1], -m[0], 0], o = at(9.6, 4.8), top = v[1] < 0 ? 1 : -1; c.V.panel([o[0], o[1], o[2] + 5], m, v, [[-1.6, -2.6], [-0.4, -3.8], [1, -3.4], [1.7, 0], [1, 3.4], [-0.4, 3.8], [-1.6, 2.6]], (x, y) => (y * top > 2.6 ? GD[4] : x < -0.35 ? GD[4] : y * top < -2.7 ? GD[3] : WD[0]), c.G('horn'), { lift: 0.2, edge: 0.3 });
  const q = at(1.6, -2.4); c.V.sprite(FIST, Math.round(q[0]) - 2, Math.round(q[1]) - 1, q[2] + 5, FG.handF); };
const trunk = ({ u, s, as, full, v }) => { if (u < 1.6) return M.red(v, -1); if (u < 4) return as < 1.8 ? GD[u > 2.8 ? 5 : 3] : M.hide(v, u > 3 ? 1 : 0); if (u > 15.6) return M.steel(v, -1); if (as > full * 0.3) return M.steel(v, -1); if (u > 14.4) return GD[v > 0.4 ? 4 : 2]; const e = u - (7.6 - as * 0.36); if (e < 0) return M.steel(v - 0.1, -1); if (e < 0.9) return GD[v > 0.4 ? 4 : 3]; return M.steel(v + (s < 0 ? 0.08 : -0.08), 0); };
// tassets: three lames of plate over each thigh, gilt at the last; the red coat under them
const LAMES = (q) => { if (q.back) return M.steel(0, -1); if (q.end < 1.3) return GD[q.v > 0.45 ? 4 : 3]; const f = q.end % 3; return f < 1 ? STEEL[1] : M.steel(q.v + 0.04, 0); };
export const RIG = guard({ id: 'sergeant', head: LOOK, neck: 2.8, weapon: hammer, shield: horn, wlen: AT + 11, trunk, keep: [...GLOVE], build: { torso: 18.2, shr: 9.4, ww: 0.98, wd: 1, cw: 1.06, arm: 1.05, leg: 1.05, foot: 1.05 },
  legs: { R: M.wine, boot: M.steel, kind: 'greave' }, arm: { S: M.red, kind: 'full', cuff: M.steel, cuff0: 0.22, trim: GD, cop: M.steel, plate: M.steel, plateK: 1, lames: 1, plateTrim: GD, hand: GLOVE, k: 1.05 }, armF: { plateK: 0.7 },
  cloth: [CAPE('cape', { a0: 94, a1: 246, rs: 9.2, n: 9, len: (a) => 38 - Math.abs(a - 170) * 0.03, paint: fold(M.red, { both: 1, pl: 2, hem: [1.6, GD] }) }), SKIRT('coat', { a0: -140, a1: 130, n: 9, kn: 5, u: 2.4, rf: 5.6, rs: 7, len: 14.5, flare: 0.5, paint: fold(M.red, { pl: 2, off: 0.5 }) }), SKIRT('lap', { a0: -120, a1: 116, n: 9, kn: 4, u: 3, rf: 6.4, rs: 7.8, len: 8, flare: 0.62, bias: 1.6, group: FG.apron, paint: LAMES }),
    ...[[-52, -84, 23, 'pa', -1], [-4, -100, 21, 'pc', 1], [-28, -96, 26, 'pb', 0]].map(([a0, curl, len, id, up], i) => PLUME({ id, root: [5.6 + (id === 'pc' ? 1 : id === 'pa' ? -1 : 0), 0.4], a0, curl, len, ramp: RED, stiff: 0.7, up, z: i, w: [1.2, 2.5, 3, 2.6, 1.1] }))],
  over: (c) => { drawRings(c.V, c.gf, [[15.4, 5.6, 7.4, 0.4], [17, 4.8, 5.8, 0.2], [18.8, 4, 4.6, 0]], (q) => (q.i > 1.7 ? GD[q.v > 0.5 ? 4 : 3] : M.steel(q.v, -1)), FG.collar, { bias: 3 }); },
  stand: { hip: [0, 33.8], lean: -2, curl: -3, yaw: 42, hyaw: 40, pn: [-0.6, -1, 0.7], hn: [10, 38, 13], w: 252, hf: [6, 33, -11], pf: [0.9, 0.1, -0.7], fn: [9.4, 0, 0], ff: [-8.2, 0, 0], ha: -2 } });
export const P = RIG.P;
export const POSES = { IDLE: P(), ATTACK: P({ hip: [-5, 31], lean: -7, curl: -5, yaw: 66, hyaw: 44, pn: [-1, -0.1, 0.6], hn: [-12, 47, 13], w: 222, both: -12, fn: [11.6, 2.4, -14], ff: [-10.4, 0, 0], ha: 0 }) };

// ---------------------------------------------------------------------------------------------- what he does
import { blow, march, backOf, maker, dart } from './_clips.mjs';
const T = POSES.ATTACK, fl = (o) => P({ wn: null, handN: 'open', handF: 'open', ...o });
// laid out level behind him from the hip; trailed low behind; and levelled under his arm
const LAID = P({ hip: [-4, 28.6], lean: 4, curl: 3, yaw: 88, hyaw: 46, pn: [-0.8, 0.2, 0.8], hn: [-13, 32, 11], w: -92, wz: -14, both: -12, fn: [12, 0, 0], ff: [-13, 1, 22], ha: 2 });
const TRAIL = P({ hip: [-4, 24], lean: 18, curl: 10, yaw: 80, hyaw: 44, hn: [-10, 23, 13], w: -58, both: -12, fn: [12, 0, 0], ff: [-14, 1, 30], ha: 6 });
const LEVEL = P({ hip: [-4, 29], lean: -3, curl: 1, yaw: 74, hyaw: 46, pn: [-1, 0.2, 0.6], hn: [-14, 37, 12], w: 90, both: 12, fn: [12, 0, 0], ff: [-12, 0, 0], ha: 2 });
// the haft in both fists before his breast, to shove with; and the bar: the haft slant across all of him from hip to over his brow,
// his fists far apart on it
const HAFT = P({ hip: [-4.4, 30.6], lean: -6, curl: -3, yaw: 56, hyaw: 42, hn: [9, 36, 14], w: 36, both: -14, fn: [11, 2, -12], ff: [-10.4, 0, 0], ha: 2 });
export const BAR = P({ hip: [-3, 30], lean: -2, curl: 2, yaw: 36, hyaw: 40, pn: [-0.8, 0.2, 0.7], hn: [7, 31, 14], w: 141, both: 18, fd: 1, fn: [12, 0, 0], ff: [-13, 0, 0], ha: 2 });
// right over his head at the length of both arms
const HIGH = P({ hip: [-2, 33.4], lean: -12, curl: -7, yaw: 60, hyaw: 42, pn: [-0.4, 0.9, 0.6], hn: [-3, 73, 12], w: 236, both: -11, fd: 0, fn: [11, 0, 0], ff: [-11, 1.4, 14], ha: -8 });
const W8 = march(P, { adv: 4, dur: 4, h: 32, x0: 9.6, turn: 6, hipTurn: 5, lift: [5, 6.4, 3], each: (i, { b, late, s }) => ({ lean: 1, curl: -2, hn: [9.4 - s * 0.6, 36.4 + late * 1.2, 13], w: 250 + late * 3, hf: [6 + s * 6, 31 + Math.abs(s) * 1.6, -11], ha: -3 - b * 1.2 }) }).frames.map((q) => [4, q.p, { go: 4 }]);
const UP = { n: [[1, 5.4, 8], [17, 3.6, 8], -76], f: [[0, 5, -5], [15, 3.6, -7], -64] };
export const CLIPS = {
  // chest out; the mace rides on his shoulder as he breathes, and he looks the line over
  idle: { loop: 1, keys: [0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * 2 * Math.PI, d = (1 - Math.cos(a)) / 2, l = (1 - Math.cos(a - 0.9)) / 2; return [8, P({ hip: [-d * 0.3, 32.6 - d * 0.6], curl: -4 - l * 1.6, hn: [10 - l * 0.4, 37 + l * 0.9, 13], w: 252 - l * 2, ha: -4 - l * 2, hyaw: 40 + (i === 3 || i === 4 ? -12 : 0) }), {}]; }) },
  walk: { loop: 1, raw: W8 }, back: backOf(W8),
  // off his shoulder and down: the head of it goes first, and his hips after
  attack: { keys: blow(P, { tell: T, dur: { held: 18, over: 9 }, coil: { hip: [-6, 30], hn: [-13.4, 46, 13], w: 226 }, pre: P({ hip: [0, 32], lean: -1, yaw: 42, hyaw: 44, hn: [-2, 60, 12], w: 178, both: -11, fn: [15, 4, -14], ff: [-11, 0, 0] }), live: [[P({ hip: [6, 29.4], lean: 14, curl: 1, yaw: 30, hyaw: 42, hn: [20, 42, 12], w: 112, both: -10, fn: [18, 0, 0], ff: [-14, 1, 18], ha: -4 }), { hit: [25, -57, 34, 18], sm: arc({ s1: 46, from: 0.35 }) }], [P({ hip: [6.4, 26.4], lean: 28, curl: 6, yaw: -10, hyaw: 40, hn: [21, 27, 10], w: 76, both: -10, fn: [18, 0, 0], ff: [-14, 1.4, 24], ha: -8 }), { hit: [26, -37, 34, 21], sm: arc({ s1: 46, th: 2, back: 2, from: 0.55 }) }]],
    over: P({ hip: [5, 26.4], lean: 25, curl: 8, yaw: 8, hyaw: 38, hn: [16, 23, 11], w: 46, both: -10, fn: [18, 0, 0], ff: [-14, 1, 20], ha: -2 }), overX: { ev: 'down', pt: [44, 0] }, home: [P({ hip: [2, 30], lean: 9, yaw: 30, hn: [10, 28, 13], w: 100, both: -10, fn: [14, 1.6, -8], ff: [-12, 0, 0] }), P({ hip: [1, 32], lean: 2, yaw: 38, hn: [11, 36, 13], w: 160, both: -10 })] }) },
  // round from the hip, the weight of its head pulling him after it
  reap: { keys: blow(P, { tell: LAID, dur: { held: 17 }, coil: { yaw: 98, hip: [-5, 28], hn: [-14, 31.4, 9] }, pre: P({ hip: [0, 28.6], lean: 13, curl: 4, yaw: 52, hyaw: 44, hn: [2, 28, 17], w: -16, wz: 46, both: -10, fn: [15, 3, -12], ff: [-12, 0, 0] }), live: [[P({ hip: [6, 28], lean: 18, curl: 4, yaw: -4, hyaw: 42, hn: [17, 28, 13], w: 84, wz: 8, both: -10, fn: [18, 0, 0], ff: [-14, 1, 20], ha: -6 }), { hit: [24, -34, 34, 20], sm: flat({ x0: -22, x1: 62, y: 24, ry: 11 }) }], [P({ hip: [6.4, 28.4], lean: 14, curl: 3, yaw: -26, hyaw: 42, hn: [18, 34, 5], w: 100, wz: -12, both: -10, fn: [18, 0, 0], ff: [-14, 1, 20], ha: -4 }), { hit: [24, -42, 34, 15], sm: flat({ x0: 22, x1: 62, y: 38, ry: 4, th: 2, t0: 120 }) }]],
    over: P({ hip: [5, 29.4], lean: 7, curl: 2, yaw: -34, hyaw: 40, hn: [12, 42, 1], w: 150, wz: -50, both: -10, fn: [18, 0, 0], ff: [-14, 0.6, 14], ha: 2 }), home: [P({ hip: [2, 31], lean: 4, yaw: 8, hn: [11, 41, 9], w: 190, both: -10, fn: [14, 1.6, -8], ff: [-12, 0, 0] }), P({ hip: [1, 32], lean: 1, yaw: 30, hn: [10, 38, 12], w: 222 })] }) },
  // the head of it driven straight out from under his arm
  impale: { keys: blow(P, { tell: LEVEL, pre: P({ hip: [0, 30.4], lean: 6, yaw: 44, hyaw: 44, hn: [0, 40, 13], w: 90, both: 11, fn: [15, 3, -12], ff: [-10, 0, 0] }), live: [[P({ hip: [6.4, 29], lean: 15, curl: 1, yaw: 12, hyaw: 42, hn: [16, 37, 10], w: 90, both: -11, fn: [18, 0, 0], ff: [-14, 1, 18], ha: -8 }), { hit: [26, -50, 34, 14] }], [P({ hip: [7.4, 28.4], lean: 18, curl: 1, yaw: 8, hyaw: 42, hn: [18, 36.6, 10], w: 90, both: -11, fn: [18, 0, 0], ff: [-14, 1.4, 24], ha: -10 }), { hit: [27, -49, 34, 14], sm: dart(26, 5) }]],
    over: P({ hip: [5.6, 28.8], lean: 15, curl: 4, yaw: 12, hn: [13, 36, 11], w: 94, both: -11, fn: [18, 0, 0], ff: [-14, 1, 16], ha: -4 }), home: [P({ hip: [2, 31], lean: 7, yaw: 28, hn: [10, 34, 12], w: 146, both: -11, fn: [14, 1.6, -8], ff: [-12, 0, 0] }), P({ hip: [1, 32], lean: 1, yaw: 38, hn: [11, 37, 13], w: 160 })] }) },
  // up from behind his heel, under and over
  rising: { keys: blow(P, { tell: TRAIL, dur: { held: 17 }, coil: { hip: [-5, 23.2], hn: [-11, 22.4, 13], w: -62 }, pre: P({ hip: [0, 26], lean: 20, curl: 7, yaw: 48, hyaw: 40, hn: [2, 25, 16], w: 16, wz: 24, both: -10, fn: [15, 3, -12], ff: [-13, 1, 24] }), live: [[P({ hip: [5, 30], lean: 9, curl: 1, yaw: 6, hyaw: 42, hn: [17, 37, 12], w: 100, both: -10, fn: [17, 0, 0], ff: [-13, 1, 18], ha: 2 }), { hit: [24, -55, 34, 18], sm: crest({ s1: 45 }) }], [P({ hip: [5, 34], lean: -10, curl: -5, yaw: 20, hyaw: 42, hn: [12, 54, 12], w: 146, both: -10, fn: [17, 0, 0], ff: [-13, 1.4, 22], ha: 10 }), { hit: [21, -86, 31, 38], sm: crest({ s1: 45, th: 2 }) }]],
    over: P({ hip: [3, 34], lean: -12, curl: -4, yaw: 36, hn: [4, 57, 13], w: 188, both: -10, fn: [17, 0, 0], ff: [-13, 0.6, 14], ha: 8 }), home: [P({ hip: [1.6, 33], lean: -5, yaw: 40, hn: [8, 46, 13], w: 212, both: -10, fn: [14, 1, -6], ff: [-12, 0, 0] })] }) },
  // both fists and the haft between them, into your breast
  check: { keys: blow(P, { tell: HAFT, dur: { coil: 4, held: 18, over: 5, found: 6, home: 8 }, live: [[P({ hip: [6.4, 30], lean: 18, curl: 3, yaw: 4, hyaw: 42, hn: [22, 45, 13], w: 15, both: -16, fn: [16, 0, 0], ff: [-12, 1, 20], ha: -6 }), { hit: [3, -46, 26, 20] }]], over: P({ hip: [5.4, 30.2], lean: 14, yaw: 12, hn: [19, 43, 13], w: 20, both: -16, fn: [16, 0, 0], ff: [-12, 0.6, 14] }) }) },
  // new: up at the length of both arms, and into the flags with all of him; the crack runs on
  quake: { keys: blow(P, { tell: HIGH, ev: { ev: 'lane' }, dur: { in: 7, coil: 5, held: 24, pre: 3, over: 18, found: 9, home: 7 }, into: P({ hip: [-3, 31], lean: -4, yaw: 56, hn: [-2, 52, 13], w: 214, both: -11 }), coil: { hn: [-4, 74, 12], w: 240, hip: [-3, 33.6] }, pre: P({ hip: [2, 31.4], lean: 8, yaw: 34, hyaw: 42, hn: [12, 56, 12], w: 150, both: -11, fn: [15, 3, -12], ff: [-12, 0, 0] }), live: [[P({ hip: [3, 21], lean: 44, curl: 14, yaw: 6, hyaw: 40, hn: [20, 22, 11], w: 62, both: -10, fn: [15, 0, 0], ff: [-16, 1, 40], ha: -14 }), { hit: [30, -26, 26, 26], ev: 'quake', pt: [48, 0], sm: arc({ s1: 46, back: 2, from: 0.75 }) }, 4]], over: P({ hip: [2, 20.4], lean: 42, curl: 16, yaw: 10, hyaw: 40, hn: [19, 21, 11], w: 60, both: -10, fn: [15, 0, 0], ff: [-16, 1, 42], ha: -4 }), home: [P({ hip: [1, 28], lean: 18, curl: 6, yaw: 28, hn: [14, 28, 12], w: 70, both: -10, fn: [13, 0, 0], ff: [-13, 1, 16] }), P({ hip: [0.6, 31.6], lean: 4, yaw: 36, hn: [10, 35, 13], w: 168, both: -10 })] }) },
  // he sounds for more of the line: the mace grounded, the horn to his lips, his head back
  call: { keys: [[6, P({ hip: [0, 32.4], lean: 1, curl: 0, yaw: 44, hn: [13, 45, 13], w: 14, hf: [9, 39, 2], pf: [0.3, -0.9, -0.6], horn: 150 }), { ev: 'set', pt: [16, 0] }], [22, P({ hip: [-0.6, 32.8], lean: -5, curl: -5, yaw: 40, hn: [13, 46, 13], w: 9, hf: [9.6, 52, 6], pf: [0.5, -0.8, -0.8], horn: 88, ha: 2 }), {}], [18, P({ hip: [-1.4, 33], lean: -11, curl: -9, yaw: 40, hyaw: 44, hn: [12.4, 46.4, 13], w: 8, hf: [5.4, 57, 6], pf: [0.6, -0.7, -0.8], horn: 58, ha: 0 }), { ev: 'call', pt: [26, 66] }], [8, P({ hip: [0, 32.4], lean: 0, curl: -2, yaw: 42, hn: [12, 43, 13], w: 30, hf: [10, 38, -4], horn: 60, ha: -4 }), {}]] },
  // the haft across him: a light blow rings off it, and he puts you off with it
  guardin: { keys: [[4, P({ hip: [-1.6, 31.4], lean: 0, yaw: 42, hn: [9, 35, 13], w: 190, both: 12, ff: [-12, 1.4, 8] }), {}], [4, P({ ...BAR, hip: [-3.6, 29.2], hn: [8, 30.4, 14], w: 137 }), { ev: 'set', pt: [12, 0] }]] },
  guard: { loop: 1, keys: [0, 1, 2, 3].map((i) => [7, P({ ...BAR, hip: [-3, 30 - [0, 0.5, 0.8, 0.4][i]], hn: [7, 31 - [0, 0.5, 0.8, 0.5][i], 14], w: 141 + [0, 1, 1.6, 0.8][i] }), {}]) },
  guardhit: { keys: [[3, P({ ...BAR, hip: [-5.4, 29.4], lean: -10, hn: [4, 32, 14], w: 152, ha: 8 }), {}], [5, P({ ...BAR, hip: [-4.4, 29.6], lean: -6, hn: [5.4, 31.6, 14], w: 147, ha: 5 }), {}]] },
  guardout: { keys: [[4, P({ hip: [-2, 31], lean: 0, hn: [9, 34, 13], w: 172, both: 12, ff: [-12, 1.4, 10] }), {}], [5, P({ hip: [-0.8, 32], lean: -1, hn: [10, 38, 13], w: 206 }), {}]] },
  // struck: it rocks him, and the mace comes off his shoulder: up before him, down ahead, and he hauls it back
  hurt: { keys: [[4, P({ hip: [-4.6, 31], lean: -14, curl: -6, yaw: 74, hyaw: 34, hn: [6, 42, 14], w: 174, hf: [15, 44, -8], fd: 0, ha: -8, eye: 1, fn: [10, 3, -18], ff: [-12, 0, 0] }), {}], [5, P({ hip: [-4.6, 28.8], lean: 14, curl: 12, yaw: 58, hyaw: 32, hn: [11, 31, 14], w: 112, hf: [15, 33, -8], fd: 0, ha: 22, fn: [9, 0, 0], ff: [-13, 0, 0] }), {}], [4, P({ hip: [-1.8, 31.4], lean: 4, curl: 2, yaw: 48, hn: [10, 36, 13], w: 178, ha: 6 }), {}]] },
  // killed: he stands a moment longer than another man would; then over backwards, all his length
  death: { keys: [[5, P({ hip: [-3.6, 31.4], lean: 8, curl: 10, yaw: 66, hyaw: 32, hn: [6, 34, 14], w: 196, hf: [12, 36, -7], ha: 26, eye: 1, ff: [-11, 0, 0] }), {}], [9, fl({ hip: [-1, 32.6], lean: 0, curl: 2, yaw: 48, hyaw: 34, hn: [7, 27, 15], hf: [4, 27, -12], ha: 18, eye: 2, floorW: [16, 26, 30, 8], fn: [11, 0, 0], ff: [-9, 0, 0] }), {}], [5, fl({ hip: [-7, 31.4], lean: -16, curl: -4, yaw: 50, hyaw: 34, hn: [-2, 28, 16], hf: [2, 30, -12], ha: -4, eye: 3, floorW: [18, 14, 60, 10], fn: [9, 1, -20], ff: [-3, 0, 0] }), {}], [4, fl({ hip: [-14, 22], lean: -50, curl: -2, yaw: 46, hyaw: 32, hn: [-17, 34, 16], hf: [-8, 36, -12], ha: -10, eye: 4, floorW: [20, 4, 86, 13], fn: [10, 5, -50], ff: [5, 1, -38] }), { ev: 'down', pt: [44, 0] }],
    ...[[4, -87, -2, 6.6], [5, -83, 6, 7.4], [6, -87, 2, 6.6], [28, -87, 4, 6.6]].map(([d, l, h, y], i) => [d, fl({ hip: [-17, y], lean: l, curl: i === 1 ? -7 : -3, yaw: 40, hyaw: 34, hn: [-29, 3, 17], hf: [-42, 3, -12], ha: h, eye: 4, floorW: [19, 2.4, 90, 14], fn: [17, 1, -76], ff: [13, 1, -66], legs: UP }), i ? {} : { ev: 'fall', pt: [-26, 0] }])],
    // his cape is under him, and spreads out red on the flags along the near side of him
    after: (a) => { for (const [i, h] of [[4, 9], [5, 8], [6, 7.4], [7, 7]]) a.frames[i].p = { ...a.frames[i].p, cloth: { ...a.frames[i].p.cloth, cape: Array.from({ length: 8 }, (_, j) => Array.from({ length: 7 }, (_, n) => { const t = j / 7, u = n / 6; return [-46 + u * 41 + t * 5 * (1 - u) + Math.sin(j * 1.7 + n) * 0.8, -Math.max(0.6, h * (1 - t) ** 0.8 * (1 - u * 0.35) + Math.sin(j * 2.3 + n * 1.5) * 0.7), 15 + t * 9]; })) } }; } },
};
// what runs on from under the mace: the flags split, splinters of them stand up along the split and drop back. Set by hand,
// six stages of it; b light, c mid, d dark, e the split itself
const SPLIT = [
  ['...................', '...................', '...................', '...................', '...................', '...................', '...................', '...................', '...................', '...................', '......b....b.......', '..eecedddeceedee...'],
  ['...................', '...................', '...................', '...................', '...................', '........b..........', '.......bc....b.....', '...b...bcd...bd....', '...bc.bbcd..bcd....', '..bbc.bccd..bcdb...', '..bcdbbccdbbccdbc..', '.eceddeceddeeddeee.'],
  ['...................', '........b..........', '........bc.........', '....b..bbc.........', '....bc.bccd..b.....', '...bbc.bccd..bc....', '...bcdbbccd.bbcd...', '..bbcdbbcdd.bccd.b.', '..bccdbbccd.bccdbc.', '.bbcddbbccdbbccdbcd', '.bccddbbccdbbcddbcd', 'eeceddeeceddeeddeee'],
  ['...................', '...................', '.......b...........', '...b...bd....bc....', '...bd...........d..', '......b..b.........', '......bc.bd..b.....', '...b.bbc.bcd.bc....', '..bcdbccdbcd.bcd.b.', '..bcdbccdbcdbbcdbc.', '.bccdbccdbcdbccdbcd', 'eeceddeeceddeeddeee'],
  ['...................', '...................', '...................', '...................', '...................', '...................', '...................', '....b.......b......', '...bc..b...bcd..b..', '..bcd.bcd..bcd.bcd.', '.bccdbccd.bccdbccd.', 'eeceddeeceddeeddeee'],
  ['...................', '...................', '...................', '...................', '...................', '...................', '...................', '...................', '...................', '....b.......b......', '..bcd..bc..bcd..b..', '.eeceddeeceddeede..'],
];
const RK = PAL.PHOBOS.grey, crack = () => SPLIT.map((T) => { const im = new Img(23, 14), M = { b: RK[5], c: RK[3], d: RK[2], e: RK[0] }; T.forEach((r, y) => [...r].forEach((e, x) => { if (e !== '.') im.px(x + 2, y + 1, M[e]); })); im.outline(RK[0]); return { img: im, ox: 11, oy: 12 }; });
export const { cooked, ALL, clipOf, bakeKind } = maker(RIG, faces(CLIPS), () => ({ crack: crack() }));
