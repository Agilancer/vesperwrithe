// The watchman of the red line: an old hand with a hooked nose and grey hair to his shoulders under a broad black hat with a red band, a white
// collar, a long blood-red coat with gilt buttons and a black cloak, a bill in his right hand, and in his left the lantern: brass, lit, and the first thing one sees of him.
import { Img } from '../../../px.mjs'; import { guard, V3, PAL, M, GD, RED, STEEL, WD, HIDE, GLOVE, clamp, lerp, step, lum, HEADS, SKIRT, CAPE, PLUME, fold, drawRings, FG, shiftTone, haft, flatOf, board, off, smooth, arc, crest, flat, laid, faces } from './_guard.mjs';
import { GREY } from '../../../folk/look.mjs';
const { add } = V3, F0 = PAL.FOLK, BK = PAL.PHOBOS.black, FL = PAL.ENV.flame, rad = Math.PI / 180, BLK = [F0.black[0], F0.black[1], F0.black[2], F0.black[3], F0.black[4], F0.grey[4]];
const HAIR = `
  ...34455ssmmrrrr.
  ..344554asmmweL..
  ..34454.asmmllLl.
  ..3454..asmmslLl.
  ..2344..aUsuNMu..
  ...234..aUuumju..
  ....23...aUuuu...
  .........asmm....`;
HEADS.watchman = { rise: 3, fold: 0, px: `
  .....BCCDCB......
  ....BCDDDDCCB....
  ....BCDEDDDCB....
  ....ABCCCCCBA....
  ....TTTTTTJJT....
  ABCDDEEDDDDDDCCB.
  .AABBBBBBBBBBBBAA` + HAIR };
HEADS.watchbare = { px: `
  .....34454.......
  ...345554443.....
  ..34555544433....
  ..3455544433sm...` + HAIR };
const LOOK = { id: 'watchman', skin: PAL.HERO.skin, hair: GREY, hat: BLK.slice(1), trim: [RED[3], RED[2]], jewel: [GD[4], GD[3]], beard: [PAL.HERO.stubble[0], PAL.HERO.stubble[1], PAL.HERO.stubble[2], PAL.HERO.stubble[2]], brow: GREY[0], lip: PAL.HERO.skin[1] };
// and the hat, on its rim beside him
const HAT = (() => { const T = ['.....BCCDCB......', '....BCDDDDCCB....', '....BCDEDDDCB....', '....ABCCCCCBA....', '....TTTTTTJJT....', 'ABCDDEEDDDDDDCCB.', '.AABBBBBBBBBBBBAA'], M0 = { A: BLK[1], B: BLK[2], C: BLK[3], D: BLK[4], E: BLK[5], T: RED[3], J: GD[4] }, im = new Img(19, 9); T.forEach((r, y) => [...r].forEach((e, x) => { if (e !== '.') im.px(x + 1, y + 1, M0[e]); })); return im; })();
// the bill: a broad blade whose point curls over into a hook, a spike above, a fluke behind
export const AT = 36; const HK = [[0, 1.6], [4, 3.6], [8.4, 4.4], [11.6, 4.8], [13, 6.8], [12.4, 10]], bill = (c, h, U, p) => { const W = flatOf(U, p.wr || 0), o = add(h, U, AT); haft(c, h, U, -(p.foot || 26), AT + 1, 1.15, M.brown, { wrap: [[-3, 3, M.hide], [AT - 6.4, AT - 5, M.gold]] });
  board(c, o, U, W, [[0, -1.6], [6, -2.2], [12, -2], [15, 0], [16.4, 4], [15.4, 8.4], [12.4, 10], [13, 6.8], [11.6, 4.8], [8.4, 4.4], [4, 3.6], [0, 1.6]], (x, y) => { if (off(HK, x, y) < 1.2) return STEEL[5]; if (x > 11.4 && y > 3) return STEEL[4]; return STEEL[y < -1 ? 2 : y > 1.2 ? 4 : 3]; }, { lift: 0.4 });
  board(c, o, U, W, [[5.4, -1.6], [6.6, -6.6], [8.4, -1.6]], (x) => STEEL[x > 7 ? 5 : 3], { lift: 0.3 }); board(c, o, U, W, [[12, -1.5], [16, -1.4], [23, 0], [16, 1.4], [12, 1.5]], (x, y) => (y > 0.2 || x > 20 ? STEEL[5] : STEEL[3]), { lift: 0.5 }); haft(c, h, U, AT - 2.6, AT + 1.6, 1.75, M.gold); };
// the lantern, set by hand, 11 by 17: ring, roof, four gilt bars, the flame in the glass; it hangs from his fist by its bail (p.sway: deg)
const LT = ['....bcb....', '...b...b...', '...a...a...', '....ccc....', '...bcddb...', '..abcddcb..', '.aabccdcba.', '.b3a454a3b.', '.c4a565a4b.', '.c5a565a4b.', '.c5a666a4b.', '.c4a565a4b.', '.b3a454a3b.', '.aabbbbbaa.', '.abccddcba.', '..abbccba..', '...aaaaa...'], LN = (m) => { const im = new Img(11, 17); LT.forEach((r, y) => [...r].forEach((e, x) => { if (e !== '.') im.px(x, y, m[e]); })); return im; };
const LAMP = LN({ a: GD[0], b: GD[2], c: GD[3], d: GD[4], 3: FL[3], 4: GD[4], 5: FL[4], 6: FL[5] }), OUT = LN({ a: GD[0], b: GD[2], c: GD[3], d: GD[4], 3: BK[1], 4: GD[2], 5: BK[2], 6: BK[3] }), DIM = LN({ a: GD[0], b: GD[1], c: GD[2], d: GD[3], 3: FL[0], 4: GD[1], 5: FL[2], 6: FL[3] });   // (DIM: held in against his hip, its shutter all but to)
// out, and fallen over on the flags: the glass dark, the bail thrown forward
const LD = ['.....aabbbb..........', '....abaeeeba.ab......', '..aabbbbbbbbaaccb....', '.aabcaefeeabcabca.aa.', '.abcdaeeeeaccbbda...a', '.abcdafeeeaccbbda...a', '.abcdaeefeabcbbca.aa.', '..aabbbbbbbbaabb.....', '....aaeeeeaa.aa......'];
const DARK = (() => { const im = new Img(21, 9), M0 = { a: GD[0], b: GD[2], c: GD[3], d: GD[4], e: BK[1], f: BK[3] }; LD.forEach((r, y) => [...r].forEach((e, x) => { if (e !== '.') im.px(x, y, M0[e]); })); return im; })();
// where it hangs: from his fist by its bail, or let go of (p.lamp: [x, height] of its foot); the flame of it
const SWING = (h, p) => { const s = Math.sin((p.sway || 0) * rad); return [Math.round(h[0] + s * 13), Math.round(h[1]) - 1 - Math.round((1 - Math.cos((p.sway || 0) * rad)) * 8)]; };
export const lampAt = (g, p) => { if (p.out) return null; if (p.lamp) return [Math.round(p.lamp[0]), Math.round(-p.lamp[1] - 6)]; const q = SWING(g.armF.hand, p); return [q[0], q[1] + 10]; };
const lantern = (c, A) => { if (c.p.hat) c.V.sprite(HAT, Math.round(c.p.hat[0]) - 9, Math.round(-c.p.hat[1]) - 8, 18, FG.small); if (c.p.lamp) { const [x, h] = c.p.lamp, f = c.p.out && c.p.lamp[2]; c.V.sprite(f ? DARK : c.p.out ? OUT : LAMP, Math.round(x) - (f ? 10 : 5), Math.round(-h) - (f ? 9 : 17), 16, FG.small); return; }
  const h = A.hand, q = SWING(h, c.p); c.V.sprite(c.p.dim ? DIM : LAMP, q[0] - 5, q[1], c.p.lz ?? h[2] + 6, FG.small); };
// what the lantern does to him: the edges of him that face the light, a tone up and one px deep, for two hands' breadth from it
const FACING = new Set([FG.trunk, FG.skirt, FG.armF, FG.armN, FG.head, FG.collar, FG.legN]);
const lit = (F, c, R = 25) => { if (c.p.out || c.p.dim) return; const A0 = lampAt(c.g, c.p), lx = A0[0] + F.ox, ly = A0[1] + F.oy - 2, w = F.w, D = F.img.d, S = Uint32Array.from(D), g = F.grp;
  for (let y = Math.max(1, ly - R); y < Math.min(F.h - 1, ly + R); y++) for (let x = Math.max(2, lx - R); x < lx - 4; x++) { const i = y * w + x; if (!S[i] || !FACING.has(g[i])) continue; if (Math.hypot(lx - x, ly - y) > R) continue; if (!S[i + 1] || !g[i + 1] || (g[i + 1] !== g[i] && !FACING.has(g[i + 1]) && g[i + 1] !== FG.small && g[i + 1] !== FG.handF)) D[i] = shiftTone(S[i], 1); } };
const trunk = ({ u, s, as, v }) => { if (u >= 1.8 && u < 4.4) return as < 1.8 ? GD[u > 3.1 ? 5 : 3] : M.brown(v, u > 3.4 ? 0 : -1); if (as < 0.8 && u > 4.4) return Math.floor(u) % 3 === 0 ? GD[4] : RED[1]; return M.red(v + 0.04, u < 1.8 ? -1 : 0); };
export const RIG = guard({ id: 'watchman', head: LOOK, bare: { ...LOOK, id: 'watchbare' }, neck: 2.5, weapon: bill, shield: lantern, lampAt, wlen: AT + 20, trunk, keep: [...FL, ...GD], glow: lit, build: { torso: 17, shr: 8.1 },
  legs: { R: M.hose, boot: M.hide, kind: 'tall' }, arm: { S: M.red, kind: 'full', cuff: M.cream, cuff0: 0.62, hand: GLOVE },
  cloth: [CAPE('cape', { a0: 100, a1: 236, len: 26, paint: fold(M.black, { both: 1, pl: 2, hem: [1.2, RED] }) }), SKIRT('coat', { a0: 16, a1: 326, n: 14, kn: 7, u: 2.8, rf: 5.6, rs: 7.6, len: 19.5, flare: 0.5, paint: fold(M.red, { hem: [1.5, GD], pl: 2.2, off: 0.5 }) }), PLUME({ id: 'plume', root: [5, 0.6], a0: -58, curl: -62, len: 17, ramp: RED, stiff: 0.8, w: [1, 2.2, 2.4, 1.8, 0.6] })],
  over: (c) => drawRings(c.V, c.gf, [[14, 6, 8.6, 0], [15.8, 5.4, 7, 0], [17.8, 4.4, 5, 0]], (q) => (q.i < 0.5 ? PAL.ARMS.linen[q.v > 0.5 ? 3 : 2] : M.cream(q.v + 0.2)), FG.collar, { bias: 4 }),
  stand: { hip: [0, 33.4], lean: 2, curl: 3, yaw: 40, hyaw: 38, pn: [-0.8, 0.6, 0.5], hn: [12, 34, 13], w: 173, hf: [22, 40, -6], pf: [0, 1, -0.4], fn: [6.6, 0, 0], ff: [-6, 0, 0] } });
export const P = RIG.P;
export const POSES = { IDLE: P({ foot: 33 }), ATTACK: P({ hip: [-4, 31], lean: -3, curl: -3, yaw: 62, hyaw: 42, pn: [-0.6, 0.7, 0.5], hn: [-12, 46, 13], w: 214, hf: [18, 37, -5], fn: [11, 2, -14], ff: [-9, 0, 0], ha: 0 }) };

// ---------------------------------------------------------------------------------------------- what he does
import { blow, march, backOf, maker, dart } from './_clips.mjs';
const T = POSES.ATTACK, fl = (o) => P({ wn: null, handN: 'open', handF: 'open', ...o });
const LAID = P({ hip: [-4, 28], lean: 6, curl: 3, yaw: 88, hyaw: 46, pn: [-0.8, 0.2, 0.8], hn: [-14, 31, 11], w: -90, wz: -16, hf: [20, 40, -6], fn: [11, 0, 0], ff: [-12, 1, 22], ha: 4 });
const TRAIL = P({ hip: [-4, 23.4], lean: 20, curl: 10, yaw: 78, hyaw: 42, hn: [-10, 23, 13], w: -60, wr: 180, hf: [18, 38, -6], fn: [11, 0, 0], ff: [-13, 1, 30], ha: 6 });
const LEVEL = P({ hip: [-4, 29], lean: -2, curl: 1, yaw: 72, hyaw: 46, pn: [-1, 0.2, 0.6], hn: [-15, 35, 12], w: 88, hf: [7, 32, -9], fn: [11, 0, 0], ff: [-11, 0, 0], ha: 2 });
const HAFT = P({ hip: [-4, 31], lean: -4, curl: -2, yaw: 50, hyaw: 42, hn: [8, 37, 14], w: 226, lz: 14, sway: -4, hf: [-15, 35, -10], fn: [9, 2, -12], ff: [-9, 0, 0], ha: 2 });
// the lantern held out at the length of his arm, the bill upright and across behind it: he goes back from you behind the light
export const BAR = P({ hip: [-4, 30], lean: -5, curl: 1, yaw: 30, hyaw: 40, hn: [10, 36, 14], w: 187, hf: [28, 48, -3], pf: [0, 0.6, -0.8], fn: [9, 0, 0], ff: [-11, 0, 0], ha: 4 });
// drawn back and low against his hip before he thrusts it at you
const DRAWN = P({ dim: 1, hip: [-4, 28], lean: 10, curl: 7, yaw: 10, hyaw: 42, hn: [-4, 34, 14], w: 200, hf: [4, 32, 16], pf: [-0.8, 0.6, 0.4], fn: [11, 0, 0], ff: [-12, 1, 16], ha: 4 });
const W8 = march(P, { adv: 4, dur: 4, h: 31.7, x0: 9, turn: 4, hipTurn: 4, lift: [4.4, 5.6, 2.6], each: (i, { b, late, s }) => ({ lean: 5, curl: 3, hn: [11 - s * 1.2, 34 + late * 1.2, 13], w: 172 + late * 2, hf: [22 - s * 1, 39 + late * 1.2, -6], ha: -b * 1.2 }) }).frames.map((q) => [4, q.p, { go: 4 }]);
// a flare: the flame thrown wide in the glass, four long rays of it and four short, a px wide and clear of the lamp (then the four long
// ones alone, going out), no haze; and the light of it on him: the under side of his brim, his brow, nose and cheek, the edge of his collar
const FLARE = (n) => (F, c) => { const [x0, y0] = lampAt(c.g, c.p), w = F.w, D = F.img.d, g = F.grp, put = (x, y, k, over) => { const X = Math.round(x) + F.ox, Y = Math.round(y) + F.oy; if (X < 0 || Y < 0 || X >= w || Y >= F.h) return; const i = Y * w + X; if (!D[i] || over) D[i] = k; };
  lit(F, c, n === 1 ? 44 : 32);
  for (let y = -4; y <= 4; y++) for (let x = -3; x <= 3; x++) if (x * x * 1.6 + y * y <= 15) put(x0 + x, y0 + y, x * x + y * y < 7 ? FL[5] : GD[4], true);
  for (let i = 0; i < 8; i++) { if (n === 2 && i % 2) continue; const a = i * 45 * rad, u = [Math.round(Math.cos(a) * 1.4), Math.round(Math.sin(a) * 1.4)].map(Math.sign), d = u[0] && u[1], l = i % 2 ? 6 : n === 1 ? 12 : 9, r0 = (u[0] && !u[1] ? 8 : d ? 8 : 11) + (n === 2 ? 3 : 0); for (let s = 0; s < (d ? l * 0.72 : l); s++) { const X = x0 + u[0] * (r0 + s), Y = y0 + u[1] * (r0 + s); put(X, Y, n === 1 && s < (d ? 1 : 3) ? FL[5] : s < l * 0.6 ? GD[5] : GD[4]); if (s < (d ? 1 : 3)) put(X + (u[0] ? 0 : 1), Y + (u[0] ? 1 : 0), n === 1 ? FL[5] : GD[4]); } } };
const KNEEL = { n: [[4, 4.4, 8], [-13, 3.6, 9], 150], f: [[1, 4.4, -6], [-16, 3.6, -7], 154] }, PRONE = { curl: 4, yaw: 78, hyaw: 40, hn: [-14, 3, 17], hf: [25, 3, -4], fn: [-42, 1, 76], ff: [-44, 1, 76], ha: 0, eye: 4, legs: { n: [[-29, 4.6, 6], [-45, 3.4, 8], 164], f: [[-31, 4.4, -7], [-47, 3.2, -8], 168] } };
const ALL0 = {
  // on his round: the bill's foot on the flags, the lantern hanging, a look over his shoulder
  idle: { loop: 1, keys: [0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * 2 * Math.PI, d = (1 - Math.cos(a)) / 2, l = (1 - Math.cos(a - 0.9)) / 2; return [8, P({ foot: 33 - l * 0.9, hip: [-d * 0.3, 32.6 - d * 0.8], curl: 3 + d, hn: [12, 33 - l * 0.9, 13], hf: [22 - l * 0.4, 39 - l * 1.2, -6], ha: d * 1.6, hyaw: 38 + (i === 3 ? 10 : i === 4 ? 12 : 0) }), {}]; }) },
  walk: { loop: 1, raw: W8 }, back: backOf(W8),
  // the bill hooked down out of the air
  attack: { keys: blow(P, { tell: T, dur: { held: 17, over: 8 }, coil: { hip: [-5, 30.4], hn: [-13, 46, 13], w: 218 }, pre: P({ hip: [0, 31.8], lean: 3, yaw: 40, hyaw: 44, hn: [2, 55, 12], w: 172, hf: [15, 40, -7], fn: [15, 4, -14], ff: [-10, 0, 0] }), live: [[P({ hip: [6, 29], lean: 16, curl: 2, yaw: -4, hyaw: 42, hn: [23, 44, 10], w: 108, hf: [35, 37, 9], pf: [0.2, -1, 0.3], sway: 4, fn: [18, 0, 0], ff: [-14, 1, 18], ha: -6 }), { hit: [33, -60, 41, 23], sm: arc({ s1: 53, from: 0.35 }) }], [P({ hip: [6.4, 26.8], lean: 25, curl: 5, yaw: -8, hyaw: 40, hn: [24, 28, 10], w: 78, hf: [31, 47, -6], sway: 20, pf: [0, 0.8, -0.6], fn: [18, 0, 0], ff: [-14, 1.4, 24], ha: -8 }), { hit: [33, -37, 41, 28], sm: arc({ s1: 53, th: 2, back: 2, from: 0.55 }) }]],
    over: P({ hip: [5, 27], lean: 23, curl: 7, yaw: 4, hyaw: 38, hn: [19, 24, 11], w: 62, hf: [28, 47, -6], pf: [0, 0.8, -0.6], fn: [18, 0, 0], ff: [-14, 1, 20], ha: -2 }), home: [P({ hip: [2, 30], lean: 11, yaw: 26, hn: [14, 28, 12], w: 112, hf: [21, 42, -7], fn: [13, 1.6, -8], ff: [-11, 0, 0] })] }) },
  // round and low, the lantern flying out the other way
  reap: { keys: blow(P, { tell: LAID, dur: { held: 16 }, coil: { yaw: 98, hip: [-5, 27.4], hn: [-15, 30.4, 9] }, pre: P({ hip: [0, 28], lean: 14, curl: 4, yaw: 50, hyaw: 44, hn: [2, 27, 17], w: -16, wz: 46, hf: [16, 38, -8], fn: [15, 3, -12], ff: [-12, 0, 0] }), live: [[P({ hip: [6, 27.4], lean: 19, curl: 4, yaw: -4, hyaw: 42, hn: [23, 27, 13], w: 80, wz: 6, hf: [31, 47, -6], sway: 6, pf: [0, 0.8, -0.6], fn: [18, 0, 0], ff: [-14, 1, 20], ha: -6 }), { hit: [31, -30, 41, 26], sm: flat({ x0: -22, x1: 72, y: 20, ry: 11 }) }], [P({ hip: [6.4, 27.8], lean: 16, curl: 3, yaw: -22, hyaw: 42, hn: [25, 32, 6], w: 94, wz: -10, hf: [31, 49, -6], sway: 30, pf: [0, 0.8, -0.6], fn: [18, 0, 0], ff: [-14, 1, 20], ha: -4 }), { hit: [32, -40, 42, 19], sm: flat({ x0: 28, x1: 74, y: 33, ry: 4, th: 2, t0: 120 }) }]],
    over: P({ hip: [5, 28.6], lean: 11, curl: 3, yaw: -24, hyaw: 40, hn: [20, 36, 3], w: 112, wz: -28, hf: [25, 33, -8], fn: [18, 0, 0], ff: [-14, 0.6, 14] }), home: [P({ hip: [2, 30.4], lean: 7, yaw: 12, hn: [15, 34, 9], w: 142, hf: [20, 36, -7], fn: [13, 1.6, -8], ff: [-11, 0, 0] })] }) },
  // the spike of it, from the hip
  impale: { keys: blow(P, { tell: LEVEL, pre: P({ hip: [0, 30.4], lean: 8, yaw: 44, hyaw: 44, hn: [0, 40, 12], w: 88, hf: [17, 32, -7], fn: [15, 3, -12], ff: [-10, 0, 0] }), live: [[P({ hip: [7, 28.4], lean: 20, curl: 2, yaw: 0, hyaw: 42, hn: [23, 39, 8], w: 90, hf: [27, 33, -7], fn: [18, 0, 0], ff: [-14, 1, 18], ha: -8 }), { hit: [34, -47, 42, 15] }], [P({ hip: [7.8, 28], lean: 23, curl: 3, yaw: -6, hyaw: 42, hn: [25, 38.4, 8], w: 90, hf: [28, 32, -7], fn: [18, 0, 0], ff: [-14, 1.4, 24], ha: -10 }), { hit: [35, -46, 42, 15], sm: dart(26, 3.6) }]],
    over: P({ hip: [6, 28.4], lean: 17, curl: 4, yaw: 12, hn: [18, 35, 10], w: 92, hf: [25, 31, -8], fn: [18, 0, 0], ff: [-14, 1, 16], ha: -4 }) }) },
  // the hook dragged up from behind him, under and over
  rising: { keys: blow(P, { tell: TRAIL, dur: { held: 16 }, coil: { hip: [-4, 22.6], hn: [-11, 22.4, 13], w: -64 }, pre: P({ hip: [0, 25.4], lean: 22, curl: 7, yaw: 46, hyaw: 40, hn: [4, 24, 16], w: 18, wz: 24, wr: 180, hf: [15, 36, -8], fn: [15, 3, -12], ff: [-13, 1, 24] }), live: [[P({ hip: [5, 29], lean: 11, curl: 1, yaw: 4, hyaw: 42, hn: [23, 36, 11], w: 98, wr: 180, hf: [20, 34, -8], fn: [17, 0, 0], ff: [-13, 1, 18], ha: 0 }), { hit: [31, -52, 42, 20], sm: crest({ s1: 56 }) }], [P({ hip: [5, 33.4], lean: -8, curl: -5, yaw: 18, hyaw: 42, hn: [18, 48, 11], w: 144, wr: 180, hf: [21, 38, -8], fn: [17, 0, 0], ff: [-13, 1.4, 22], ha: 8 }), { hit: [27, -84, 36, 38], sm: crest({ s1: 56, th: 2 }) }]],
    over: P({ hip: [4, 33.4], lean: -9, curl: -4, yaw: 30, hn: [10, 51, 12], w: 174, wr: 180, hf: [22, 40, -8], fn: [17, 0, 0], ff: [-13, 0.6, 14], ha: 6 }), home: [P({ hip: [2, 32.6], lean: -2, yaw: 36, hn: [11, 42, 12], w: 176, hf: [22, 40, -7], fn: [12, 1, -6], ff: [-10, 0, 0] })] }) },
  // the haft, upright, put into you
  check: { keys: blow(P, { tell: HAFT, at: [20, 40], coil: { hf: [-15, 35, -10], sway: -8, lz: 14 }, dur: { coil: 4, held: 18, over: 5, found: 6, home: 8 }, live: [[P({ hip: [5, 30.4], lean: 14, curl: 2, yaw: 4, hyaw: 42, hn: [20, 43, 12], w: 168, hf: [10, 32, -10], fn: [14, 0, 0], ff: [-11, 1, 20], ha: -6 }), { hit: [3, -44, 25, 19] }]], over: P({ hip: [4.4, 30.4], lean: 11, yaw: 12, hn: [17, 41, 12], w: 170, hf: [14, 33, -9], fn: [14, 0, 0], ff: [-11, 0.6, 14] }) }) },
  // new: the lantern, shutter thrown, into your eyes
  flare: { keys: [[6, P({ hip: [-2, 30], lean: 6, curl: 4, yaw: 26, hn: [4, 34, 14], w: 190, hf: [13, 35, 4] }), {}], [5, P({ ...DRAWN, hip: [-5, 27.2], hf: [2.6, 31, 16] }), {}], [13, DRAWN, { tell: ['glint', 20], at: [6, 24] }], [7, P({ ...DRAWN, hip: [-4.4, 27.4], curl: 9, hf: [3.4, 31.4, 16] }), {}], [3, P({ hip: [1, 29.4], lean: 9, curl: 2, yaw: 14, hyaw: 42, hn: [0, 36, 14], w: 196, hf: [17, 49, 4], fn: [15, 3, -14], ff: [-11, 0, 0] }), {}],
    [4, P({ hip: [6, 29.6], lean: 13, curl: 0, yaw: 34, hyaw: 42, hn: [-3, 37, 14], w: 202, hf: [33, 61, -2], pf: [0, -1, -0.5], fn: [17, 0, 0], ff: [-13, 1, 20], ha: -2, sway: 14, fx: FLARE(1) }), { hit: [18, -66, 30, 28], ev: 'flare', pt: [33, 50] }], [4, P({ hip: [6.2, 29.4], lean: 14, curl: 0, yaw: 34, hyaw: 42, hn: [-3, 37, 14], w: 202, hf: [33, 60, -2], pf: [0, -1, -0.5], fn: [17, 0, 0], ff: [-13, 1, 20], ha: -2, sway: 8, fx: FLARE(2) }), { hit: [18, -66, 30, 28] }], [9, P({ hip: [5, 29.8], lean: 10, curl: 1, yaw: 32, hyaw: 40, hn: [0, 36, 14], w: 198, hf: [30, 53, -3], fn: [17, 0, 0], ff: [-13, 0.6, 14] }), {}], [7, P({ hip: [2, 31], lean: 6, yaw: 36, hn: [7, 34, 13], w: 184, hf: [25, 44, -5], fn: [12, 1.4, -8], ff: [-10, 0, 0] }), {}], [5, P({ hip: [0.8, 32.2], lean: 3 }), {}]] },
  // the first time he sees you: the lantern as high as it will go, and he cries the alarm
  alarm: { keys: [[6, P({ hip: [-0.6, 31.6], lean: 5, curl: 4, yaw: 38, hn: [11, 32, 13], w: 176, hf: [20, 45, -6] }), {}], [12, P({ hip: [0, 33], lean: -3, curl: -3, yaw: 46, hyaw: 42, hn: [2, 37, 14], w: 194, hf: [17, 68, -4], pf: [0.4, -1, -0.3], ha: 0 }), {}], [18, P({ hip: [0.6, 33.4], lean: -7, curl: -6, yaw: 48, hyaw: 44, hn: [-3, 38, 14], w: 201, hf: [14, 77, -3], pf: [0.6, -0.8, -0.3], fn: [7.6, 0, 0], ff: [-7, 1, 14], ha: 2 }), { ev: 'call', pt: [14, 66] }], [8, P({ hip: [0, 32.4], lean: 0, curl: 1, yaw: 42, hn: [7, 35, 13], w: 188, hf: [20, 50, -6] }), {}]] },
  guardin: { keys: [[4, P({ hip: [-2, 31.4], lean: 0, yaw: 34, hn: [9, 34, 13], w: 184, hf: [25, 44, -5], ff: [-10, 1.4, 8] }), {}], [4, P({ ...BAR, hip: [-4.6, 29.2], hf: [28, 49, -3] }), {}]] },
  // two short steps back, the light always at you
  guard: { loop: 1, keys: [[0, 9, 0, -11, 0], [0.7, 5.6, 0, -11.6, 3.4], [0.2, 7.4, 2.6, -14, 0], [0.7, 9, 0, -13, 1]].map(([d, fx, fu, bx, bu], i) => [7, P({ ...BAR, hip: [-4, 30 - d], hn: [10, 36 - d * 0.6, 14], hf: [27, 48 - d * 0.7, -3], fn: [fx, fu, 0], ff: [bx, bu, bu ? 10 : 0] }), {}]) },
  guardhit: { keys: [[3, P({ ...BAR, hip: [-6.4, 29.6], lean: -11, hn: [6, 37, 14], w: 193, hf: [22, 46, -4], ha: 12 }), {}], [6, P({ ...BAR, hip: [-5.4, 29.6], lean: -8, hn: [8, 36.4, 14], w: 190, hf: [25, 47, -4], ha: 8 }), {}]] },
  guardout: { keys: [[4, P({ hip: [-2, 31], lean: 0, yaw: 34, hn: [9, 34, 13], w: 184, hf: [25, 43, -5], ff: [-10.4, 1.4, 8] }), {}], [4, P({ hip: [-0.8, 32.2], lean: 2, hn: [11, 33, 13], w: 176, hf: [23, 40, -6] }), {}]] },
  // struck: his free arm flies up before his face, and the lantern with it
  hurt: { keys: [[4, P({ hip: [-5, 31], lean: -18, curl: -8, yaw: 62, hyaw: 34, hn: [4, 36, 14], w: 176, hf: [22, 52, 2], pf: [0.3, 0.6, -0.8], sway: 34, fn: [8, 5, -24], ff: [-9.4, 0, 0], ha: -16, eye: 1 }), {}], [5, P({ hip: [-4.8, 28.4], lean: 9, curl: 12, yaw: 52, hyaw: 32, hn: [8, 29, 14], w: 152, hf: [18, 42, -4], fn: [7, 0, 0], ff: [-12, 0, 0], ha: 18 }), {}], [4, P({ hip: [-1.8, 31.2], lean: 5, curl: 6, yaw: 44, hn: [10, 31, 13], w: 166, hf: [21, 40, -6], fn: [7, 0, 0], ff: [-9, 0, 0], ha: 8 }), {}]] },
  // killed: his knees go, he sets the lantern down before him like a man putting it by, and goes on down past it: his cheek on the flags,
  // the hat off and on its rim, the cloak over all of him; the lantern rolls out of his hand and goes out
  death: { keys: [[4, P({ hip: [-4.4, 30.4], lean: -10, curl: 6, yaw: 62, hyaw: 32, hn: [6, 32, 14], w: 166, hf: [17, 50, 2], fn: [7, 3, -16], ff: [-9.4, 0, 0], ha: 16, eye: 1 }), {}], [7, P({ hip: [-6, 21], lean: 8, curl: 18, yaw: 48, hyaw: 32, hn: [10, 30, 14], w: 170, hf: [17, 28, -4], fn: [7, 0, 0], ff: [-14, 1, 44], ha: 22, eye: 2 }), {}], [8, P({ hip: [-8, 15.4], lean: 20, curl: 22, yaw: 46, hyaw: 32, hn: [12, 21, 14], w: 164, hf: [22, 19, 4], legs: KNEEL, fn: [-18, 1, 70], ff: [-20, 1, 70], ha: 26, eye: 3 }), { ev: 'sit', pt: [-4, 0] }], [5, fl({ hip: [-9, 13], lean: 50, curl: 26, yaw: 56, hyaw: 36, hn: [15, 7, 15], hf: [26, 9, 5], legs: KNEEL, fn: [-18, 1, 70], ff: [-20, 1, 70], ha: 20, eye: 4, floorW: [24, 14, 118, -8], lamp: [30, 0], out: 0 }), { ev: 'set', pt: [30, 0] }],
    [5, fl({ ...PRONE, hip: [-13, 9], lean: 76, curl: 12, bare: 1, hat: [34, 5], floorW: [12, 5, 95, -14], lamp: [38, 0], out: 1 }), { ev: 'out', pt: [38, 8] }], ...[97, 94, 97].map((l, i) => [[5, 5, 28][i], fl({ ...PRONE, hip: [-15, [6, 7, 6.2][i]], lean: l, bare: 1, hat: [32, i === 1 ? 1 : 0], floorW: [12, 3.4, 89, -16], lamp: [50, 0, 1], out: 1 }), i ? {} : { ev: 'roll', pt: [50, 0] }])], },
};
// the lantern is a weight on a bail: his fist goes, and it comes after. Run over each clip tick by tick (a loop three times
// round), and set in every key as it hangs at the middle of it
const hang = (loop) => (a) => { const n = a.frames.length, tot = a.frames.reduce((s, q) => s + q.dur, 0), at = [], mid = []; let t0 = 0, w = 0; a.frames.forEach((q, i) => { mid.push(t0 + q.dur * 0.6); at.push((q.p.hf || [22])[0]); t0 += q.dur; });
  const px = (t) => { const u = loop ? ((t % tot) + tot) % tot : t; let i = 0; while (i < n && mid[i] <= u) i++; const A = i === 0 ? (loop ? n - 1 : 0) : i - 1, B = i === n ? (loop ? 0 : n - 1) : i; if (A === B) return at[A]; const ta = i === 0 ? mid[A] - tot : mid[A], tb = i === n ? mid[B] + tot : mid[B], k = Math.max(0, Math.min(1, (u - ta) / (tb - ta))); return at[A] + (at[B] - at[A]) * k * k * (3 - 2 * k); };
  let th = 0, om = 0, v0 = 0; for (let r = 0; r < (loop ? 4 : 1); r++) for (let t = 0; t < tot; t++) { const T0 = r * tot + t, v = px(T0 + 1) - px(T0), ac = v - v0; v0 = v; om += (-0.055 * Math.sin(th) - ac * 0.075 * Math.cos(th)) ; om *= 0.955; th = Math.max(-1, Math.min(1, th + om)); mid.forEach((m, i) => { if (Math.floor(m) !== t) return; if (a.frames[i].p.sway === undefined) a.frames[i].sw = th / rad; else { th = a.frames[i].p.sway * rad; om = 0; } }); }
  a.frames.forEach((q, i) => { if (q.sw !== undefined && !q.p.lamp) q.p = { ...q.p, sway: Math.round(q.sw * 10) / 10 }; delete q.sw; }); };
export const CLIPS = Object.fromEntries(Object.entries(ALL0).map(([n, c]) => [n, { ...c, after: (a, r) => { hang(!!c.loop)(a, r);  } }]));
export const { cooked, ALL, clipOf, bakeKind } = maker(RIG, faces(CLIPS));
