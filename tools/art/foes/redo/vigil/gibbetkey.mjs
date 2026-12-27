// The Gibbet Key: a turnkey out of the oubliette in harness as black as it is down there, a cell door for a visor and the ring off a chain on the crown of
// it, his gaol's own colours hung behind his shoulder; and the key to all of it, as long as he is. There is a lock for it wherever he sets it down.
import { guard, V3, PAL, M, clamp, lerp, step, lum, mat, HEADS, SKIRT, CAPE, fold, FG, haft, flatOf, board, VOID, cuirass, gorget, metal, nq, plates, make, march, backOf, breath, guards, VK, GA, VS, BE } from './_men.mjs'; import { sheet } from '../../panoply/body.mjs'; import { Img } from '../../../px.mjs'; import { INK } from '../../../palette.mjs';
import { wisp, pall, starred, pointOf, lull } from '../soldiery/_wisp.mjs'; import { drills, between, onFace, MEDAL, disc, lathe } from './_drill.mjs';
const { add } = V3, BK = GA.black, PO = [BK[0], BK[1], BK[2], BK[3], BK[4], BK[5]], MP = mat(PO, 2, [0.2, 0.62, 0.92]), BR = GA.brass, T = [BR[2], BR[3], BR[5]], BM = mat(BR, 3, [0.1, 0.5, 0.86]), VI = BE.violet, WI = mat(VI, 2, [0.08, 0.5, 0.94]), CP = mat(VI, 1, [0.12, 0.7, 1.1]), FR = GA.frost, NV = VS, rad = Math.PI / 180;
HEADS.gibbetkey = { rise: 8, px: `
  ........TTTT..........
  .......TT..tt.........
  .......T....t.........
  .......T....t.........
  .......TT..tt.........
  ........Tttt..........
  .........Tt...........
  .......TTTTTt.........
  .....ABCCDDDDD........
  ....ABCCDDDDDDEE......
  ...AABBCCDDDDDDEE.....
  ...AABCTTTTTTTTTTTT...
  ...AABCT##########T...
  ...AABCT#b##b##b##T...
  ...AABCT#b##b##b##T...
  ...AABCT#b##b##b##T...
  ...AABCT#b##b##b##T...
  ....ABCT#b##b##b##T...
  ....AABTTTTTTTTTTTT...
  .....AABBCCCDDDD......
  ......tttttTTTT.......
  ........######........` };
// (nodding, or his chin up: the crown goes a column, and the door of his face goes nowhere: a grille that is dragged by its rows is no grille)
for (const [hold, n] of [['down', 1], ['up', -1]]) HEADS.gibbetkey[hold] = HEADS.gibbetkey.px.trim().split('\n').map((r) => r.trim()).map((r, i) => (i > 9 ? r : n > 0 ? '.' + r.slice(0, -1) : r.slice(1) + '.')).join('\n');
const LOOK = { id: 'gibbetkey', skin: PAL.HERO.skin, hat: [BK[1], BK[2], BK[3], BK[4], BK[5]], trim: [BR[5], BR[3]], ink: { '#': VOID, b: BR[5] } };
// the key: a haft, the bow of it (a ring of brass a man could put his head through), and the bit, with two teeth on the side that leads and a point.
// p.sunk: how much of the bit is in a lock (px)
const AT = 34, RO = 9.4, RI = 5.4, END = AT + 30;
export const greatkey = (c, h, U, p) => { const W = flatOf(U, p.wr || 0), L = END - (p.sunk || 0), px = (a, b) => U[0] * a + W[0] * b - U[1] * a - W[1] * b;
  haft(c, h, U, -(p.foot || 20), AT - 8, 1.6, (v, d) => NV[clamp(1 + step(v, [0.2, 0.66]) + (d || 0), 1, 5)], { wrap: [[-(p.foot || 20), -(p.foot || 20) + 3, BM], [-4, 4, M.hide], [11, 13, BM], [AT - 12, AT - 8, BM]] });
  const steel = (hi) => (a, b) => (b < -0.6 ? VS[hi ? 5 : 4] : b < 0.9 ? VS[3] : VS[2]), bit = [];
  if (L > AT + 8) { board(c, h, U, W, L >= END ? [[AT + 8, -1.9], [END - 6, -1.9], [END, 0], [END - 6, 1.9], [AT + 8, 1.9]] : [[AT + 8, -1.9], [L, -1.9], [L, 1.9], [AT + 8, 1.9]], steel(1), { edge: 0.6 }); }
  for (const [a, l] of [[AT + 13, 12], [AT + 20, 10]]) { if (a + 4 > L) continue; board(c, h, U, W, [[a, 1], [a + 4.4, 1], [a + 4.4, l - 1], [a + 3.4, l], [a + 1, l], [a, l - 1]], (x, y) => (y > l - 3.4 ? BR[x - a < 1.6 ? 5 : 3] : x - a < 1.4 ? VS[5] : x - a < 3 ? VS[3] : VS[2]), { edge: 0.6 }); }
  if (AT + 16 < L) board(c, h, U, W, [[AT + 11, -1.4], [AT + 16, -1.4], [AT + 17.6, -7.6]], (x, y) => (y < -4 ? VS[5] : VS[3]), { edge: 0.5 });
  const R = Array.from({ length: 26 }, (_, i) => [AT + Math.cos((i / 26) * 6.2832) * RO, Math.sin((i / 26) * 6.2832) * RO]);
  board(c, h, U, W, R, (a, b) => { const d = Math.hypot(a - AT, b), l = d ? px(a - AT, b) / 1.42 / d : 0; if (d < RI) return 0; if (d < RI + 1) return BR[l > 0 ? 1 : 3]; if (d > RO - 1) return BR[l > 0.2 ? 6 : l > -0.5 ? 3 : 1]; return BR[l > 0.45 ? 5 : l > -0.2 ? 4 : 2]; }, { edge: 0.8, lift: 1 }); };
// his colours: a staff strapped to his back, and hung from the arm of it, plumb, a tailed cloth with a keyhole on it
const SL = 66, STAFF = (g) => { const u = g.upAt ? g.upAt(14) : g.up, a = (g.p.tilt ?? 13) * -rad, A = g.at(2, -8.6, -2), U = [u[0] * Math.cos(a) - u[1] * Math.sin(a), u[0] * Math.sin(a) + u[1] * Math.cos(a), 0], l = Math.hypot(U[0], U[1]) || 1; return { A: [A[0], A[1], -9], U: [U[0] / l, U[1] / l, 0], B: [U[1] / l, -U[0] / l, 0] }; };
const HOLE = ['.kkk.', 'kkkkk', 'kkkkk', '.kkk.', '.kkk.', 'kkkkk', 'kkkkk'], NW = 6;
const COLOURS = { id: 'colours', kn: 8, body: false, g: 0.6, flare: 0.05, damp: 0.86, stiff: () => 0.12, when: (p) => !p.struck, pins: (g) => { const q = STAFF(g); return Array.from({ length: NW }, (_, j) => ({ p: add(add(q.A, q.U, SL - 9), q.B, 1.4 + j * 3), out: [0, 0, 0], len: 30 })); },
  rest(g, j, k) { const q = STAFF(g), b = add(add(q.A, q.U, SL - 9), q.B, 1.4 + j * 3); return [b[0], b[1] + (k / 7) * 30, b[2] - 0.2]; },
  draw(c, N) { const q = STAFF(c.g), g = FG.back, Q = sheet(N, 3, 3), rows = Q.length, cols = Q[0].length, m = Q[Math.floor(rows * 0.36)][Math.floor(cols / 2)], mx = Math.round(m[0]) + 0.5, my = Math.round(m[1]) + 0.5;
    c.V.mesh(Q, (n) => { const t = n.i / (rows - 1), a = n.j / (cols - 1), v = lum(n), r = HOLE[Math.round(n.y - my) + 3], k = r && r[Math.round(n.x - mx) + 2] === 'k', end = 1 - 0.3 * (1 - Math.abs(a - 0.5) * 2); if (t > end) return 0; if (k) return VI[0]; if (t > end - 0.07) return BR[4]; if (t < 0.05) return BR[3]; if (a < 0.09 || a > 0.91) return VI[4]; const f = Math.min(Math.abs(a - 0.3), Math.abs(a - 0.72)) < 0.06 ? -1 : 0; return VI[clamp(2 + step(v, [0.2, 0.8]) + f, 1, 4)]; }, g, { flip: true });
    c.V.tube([q.A, add(q.A, q.U, SL - 7)], [1.1, 1.1], (n) => M.brown(lum(n)), g + 0.01); c.V.tube([add(add(q.A, q.U, SL - 8.6), q.B, -1.6), add(add(q.A, q.U, SL - 8.6), q.B, 18.4)], [1, 1], (n) => BM(lum(n)), g + 0.01); const h = add(q.A, q.U, SL - 7); c.V.tube([h, add(h, q.U, 3), add(h, q.U, 8)], [1.4, 2.6, 0.3], (n) => BM(lum(n) + 0.1), g + 0.01); } };
const FLAG = pall(WI, [1.6, BR[5], BR[3]], { key: 'flag' }), HEM = [0, 0, 0, BR[3], BR[5]], PALL = pall(CP, [2.2, BR[5], BR[3]]);
export const RIG = guard({ id: 'gibbetkey', k: VK, head: LOOK, neck: 2.6, headU: 1.6, headF: 0.4, neckS: MP, weapon: greatkey, wlen: AT + 20, frame: [440, 300, 170, 246], trunk: cuirass(MP, T), build: { torso: 17.2, shr: 9, cw: 1.06, cd: 1.06, ww: 0.95, leg: 1.05, arm: 1.05, foot: 1.05 }, keep: [VOID, ...BR],
  ...plates(PO, [BR[1], BR[2], BR[3], BR[4], BR[5], BR[5]], PAL.PHOBOS.black, { trimLegs: true, legG: 0.98, armG: 1, pauld: { n: 3, r: 6, up: 0, out: 1.3, len: 2.7 }, tassets: false }), gripF: 1,
  cloth: [COLOURS, CAPE('cape', { a0: 96, a1: 236, rs: 9.4, len: 37, flare: 2.6, behind: 8, paint: fold(CP, { both: 1, pl: 1.7, hem: [2.2, HEM] }) }),
    SKIRT('skirt', { a0: -150, a1: 150, n: 12, kn: 6, bias: 3, u: 2.8, rf: 6.2, rs: 7.6, len: 23, flare: 0.9, rag: (a) => { const t = (a * 5.5) % 1; return Math.abs(t - 0.5) * 10; }, paint: fold(WI, { pl: 1.7, dv: 0.1, hem: [1.4, HEM] }) }),
    MEDAL('tag', { at: [3.4, -4.4, 7.8], len: 7, link: [BR[2], BR[4]], end: disc([BR[1], BR[2], BR[4], BR[5], BR[6]], [FR[2], FR[4]], 4) })],
  over: (c) => { gorget(MP, { T })(c); }, after: (c) => { PALL(c); if (c.p.struck) { const a = [-66, -7, 24], b = [-4, -17, 24], g = FG.small; c.V.tube([a, b], [1.2, 1.2], (n) => M.brown(lum(n)), g); c.V.tube([[-66, -7, 24], [-69, -6.5, 24], [-74, -5.6, 24]], [1.4, 2.6, 0.4], (n) => BM(lum(n) + 0.1), g); FLAG(c); } },
  stand: { hip: [0, 33], lean: 2, curl: 2, yaw: 42, hyaw: 40, hn: [13, 28, 13], w: 128, both: 13, wr: 0, pn: [-1, 0.35, 0.3], fn: [8, 0, 0], ff: [-7.4, 0, 0] } });
export const P = RIG.P;

// ---------------------------------------------------------------------------------------------- what he does
const TIP = [AT + 22, 9], AIR = [VS[2], VS[4], VS[6]], D = drills(P, { at: TIP, R: AIR, bite: 0, go: 3, held: 1.35, tw: { 'toll.tell': { tilt: -8 }, 'crush.coil': { tilt: -8 }, 'toll.coil': { tilt: -8 }, 'toll.pre': { tilt: -2 }, 'toll.again': { tilt: 27 }, 'toll.up': { tilt: 18 } } }, RIG), Di = drills(P, { at: [END, 0], R: AIR, bite: 0, go: 3, held: 1.35 }, RIG);
// new. The lock: the key stood on its bit over the flags; down; and round, and round
const SH = 18, HI = (END - SH) / VK, LOCK = (o = {}) => P({ hip: [-1, 30], lean: 8, curl: 5, yaw: 40, hyaw: 38, hn: [21, HI, 13], w: 0, both: -10, foot: 14, sunk: SH, fn: [10, 0, 0], ff: [-10, 0, 0], ha: 8, ...o });
const TOP = LOCK({ hip: [-2, 33], lean: -3, curl: -2, hn: [17, 60, 14], w: 2, sunk: 0, ha: 2, ff: [-9, 0, 0] });
const SET = { hip: [-4, 18], lean: 3, curl: 3, yaw: 40, hyaw: 42, hn: [-15, 57, 14], w: 91, both: 31, pn: [-0.6, 0.7, 0.45], fn: [10, 0, 0], ff: [-19, 1, 62], ha: 2 };
export const POSES = { IDLE: P() };
const W8 = march(P, { adv: 4, dur: 4, h: 31.8, x0: 8.8, turn: 6, hipTurn: 5, lift: [4.6, 5.6, 2.8], each: (i, { b, late, s }) => ({ lean: 5, curl: 3, hn: [13 - s * 0.9, 27.4 + late * 1.1, 13], w: 128 + late * 2 + s, ha: -b, hy: late * 0.6 }) }).frames.map((q) => [5, q.p, { go: 4.8 }]);
const SPILT = { z: 25, pl: 5, dx: 2, side: 1, top: [[-70, 3], [-66, 8], [-60, 9], [-55, 7], [-50, 8.4], [-44, 4]], low: [[-70, 1], [-44, 1]] };
export const CLIPS = {
  idle: breath((d, l) => P({ hip: [-d * 0.5, 32.8 - d], curl: 2 + d * 1.4, hn: [13 + l * 0.3, 27.8 - l, 13], w: 128 - l * 2, ha: d * 2 })),
  walk: { loop: 1, raw: W8 }, back: backOf(W8), ...between(P, { both: 13 }),
  hook: D.hook(), impale: Di.impale(), toll: D.toll(),
  lock: { keys: [[8, P({ hip: [-1, 32], lean: 0, hn: [15, 48, 14], w: 60 }), {}], [16, TOP, { tell: ['heavy', 22], at: pointOf(RIG, TOP, [END, 0]) }], [4, { ...TOP, hip: [-2, 34], hn: [16.6, 63, 14] }, {}], [3, LOCK({ hip: [0, 27], lean: 14, curl: 7 }), { ev: 'plant', pt: [25, 0] }], [9, LOCK(), {}], [4, LOCK({ wr: 50, yaw: 48, hip: [-1, 29.4] }), {}], [15, LOCK({ wr: 88, yaw: 56, hip: [-2, 29], lean: 10 }), { ev: 'click', pt: [25, 30] }], [4, LOCK({ wr: 136, yaw: 40, hip: [0, 29.4] }), {}], [15, LOCK({ wr: 180, yaw: 24, hip: [1, 29], lean: 11 }), { ev: 'click', pt: [25, 30] }]] },
  // and it will not come out: he has his back in it, once, twice, and it does
  spent: { keys: [...[0, 1].flatMap((i) => [[9, LOCK({ wr: 180, hip: [2, 24 - i], lean: 20, curl: 12, ha: 16, fn: [13, 0, 0], ff: [-10, 0, 0], hn: [21, HI, 13] }), {}], [11, LOCK({ wr: 180, hip: [-9, 27 - i], lean: -17, curl: -4, yaw: 36, ha: 2, fn: [13, 0, 0], ff: [-13, 0, 0], hn: [20.6 - i * 0.6, HI + 0.5, 13] }), { ev: 'heave', pt: [25, 0] }]]), [4, P({ hip: [-7, 30], lean: -16, curl: -6, yaw: 46, hn: [10, 54, 14], w: 20, wr: 180, both: -10, fn: [12, 5, -20], ff: [-10, 0, 0], ha: -8 }), { ev: 'out', pt: [25, 0] }], [9, P({ hip: [-4, 29], lean: 6, curl: 6, hn: [12, 40, 14], w: 70, wr: 180, fn: [10, 0, 0], ff: [-11, 0, 0], ha: 8 }), {}], [7, P({ hip: [-1, 31.4], lean: 5 }), {}]] },
  // new. On one knee, with the key laid over him from wall to wall like the head of a door, and the bit of it hanging before his face
  ...guards(P, SET, { at: [22, 0], into: P({ hip: [-2, 28], lean: 6, curl: 5, hn: [-13, 56, 14], w: 97, both: 30, fn: [9, 0, 0], ff: [-14, 1, 34], ha: 6 }), hit: { hip: [-8, 17], lean: -2, hn: [-19, 53, 14], w: 88, ha: 6 }, hit2: { hip: [-6, 17.4], lean: 1, hn: [-17, 55, 14], ha: 4 } }),
  // killed: down on his knees, and on his face, and what he carried on his back is over him
  death: { keys: [[5, P({ hip: [-4, 31], lean: -18, curl: -9, yaw: 60, hyaw: 32, hn: [9, 42, 14], w: 150, both: undefined, hf: [15, 48, -8], handF: 'open', fn: [10, 5, -24], ff: [-8, 0, 0], ha: -20 }), {}], [9, P({ hip: [-4, 17], lean: 14, curl: 10, yaw: 42, hyaw: 38, hn: [17, HI + 0.5, 13], w: 0, both: -10, foot: 14, sunk: SH, fn: [9, 0, 0], ff: [-19, 1, 62], ha: 16 }), { ev: 'knee', pt: [0, 0] }], [12, P({ hip: [-6, 13], lean: 20, curl: 13, yaw: 42, hyaw: 36, hn: [15, 31, 13], w: 16, both: undefined, hf: [10, 14, -8], sunk: 0, wn: null, handN: 'open', floorW: [24, HI * VK, 0, 14], fn: [-14, 1, 66], ff: [-19, 1, 66], ha: 24 }), {}],
    ...onFace(P, { x: -13, all: { sunk: 0 }, a: { struck: 0 }, b: { struck: 1, flag: SPILT }, c: { struck: 1, flag: SPILT }, w: [[24, 40, 38, 14], [22, 5, 90, 17], [22, 4.4, 91, 17]], hn: [26, 3, 15], pall: { z: 19, pl: 10, dx: 5, side: 1, top: [[-32, 5], [-21, 9], [-8, 13], [5, 14]], low: [[-32, 1], [-9, 3], [5, 6]] } })] },
};
starred(RIG, CLIPS, TIP);
// what comes up out of the flags when he turns it: nine bars with points on them, and hoops round them; h px of it out of the ground. fore: the five that
// come up before Straker, and the near side of the hoops; the rest of it comes up behind him
const cage = (h, fore) => { const w = 48, H = 70, im = new Img(w, H), base = H - 1, bar = (x, top, R, tip) => { for (let y = 0; y < top; y++) { const Y = base - y, t = top - y; if (Y < 0) continue; if (t <= 6) { const k = t > 2 && t < 5 ? 1 : 0; for (let i = -k; i <= k + 1; i++) if (t > 1 || i === 1) im.px(x + i, Y, tip[i > 0 ? 1 : 0]); } else { im.px(x, Y, R[1]); im.px(x + 1, Y, R[0]); } } };
  const hoop = (y) => { if (y > h - 12) return; for (let x = 4; x < 44; x++) { const b = Math.round(Math.sin(((x - 4) / 39) * Math.PI) * 2) * (fore ? 1 : -1); im.px(x, base - y + b, fore ? BR[x > 26 ? 5 : 4] : BR[2]); im.px(x, base - y + b + 1, fore ? BR[2] : BR[1]); } };
  if (fore) for (const [i, x] of [5, 14, 23, 32, 41].entries()) bar(x, h - (i % 4 ? 0 : 3), [BK[4], BK[6]], [VS[4], VS[6]]); else for (const x of [9, 18, 27, 36]) bar(x, Math.max(3, h - 4), [BK[1], BK[3]], [BK[2], BK[4]]); hoop(14); hoop(42); im.outline(INK); return { img: im, ox: 24, oy: H - 1 }; };
const RISE = [5, 9, 34, 66, 62, 62, 40, 16];
export const { cooked, ALL, clipOf, bakeKind } = make(RIG, CLIPS, () => ({ cage: RISE.map((h) => cage(h, 1)), cageback: RISE.map((h) => cage(h, 0)) }));
