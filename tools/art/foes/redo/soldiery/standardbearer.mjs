// The Iron Ward's standard-bearer: dark plate, a sharp close helm with a gilt spike, great round shoulders rimmed in gold, his general's
// ochre on his back and before him; and the standard itself, a lance with a gold pennon on it, and the gatehouse on that.
import { guard, V3, PAL, M, GD, STEEL, HIDE, clamp, lerp, step, lum, mat, HEADS, PLUME, SKIRT, CAPE, fold, FG, haft, flatOf, board, strand, S, DARK, VOID, cuirass, FAULD, gorget, TAB, RAG, plates, make, blow, march, backOf, dart, arc, crest, flat, ribbon, breath, guards, dead } from './_harness.mjs';
import { sheet } from '../../panoply/body.mjs';
const { add } = V3, OC = PAL.PHOBOS.ochre, YE = mat(OC, 3, [0.16, 0.66, 0.96]), T = [GD[1], GD[2], GD[4]], PEN = [GD[0], GD[1], GD[2], GD[3], GD[4], GD[5]];
HEADS.standardbearer = { rise: 6, px: `
  .........T...........
  .........T...........
  ........TT...........
  ........Tt...........
  .......TTTt..........
  .......BDDC..........
  .....ABCDEEDC........
  ....ABCCDEEEDDC......
  ....ABCDDDEEEDDDC....
  ...ABCCDDDDEEEDDDD...
  ...ABCCDCTTTTTTTTTT..
  ...ABCCCTt########T..
  ...ABCCCtCDDDDDDDDEE.
  ...ABBCCtCCD#D#D#DE..
  ....ABBCtBCD#D#D#D...
  ....AABCCtBBCCCDD....
  .....AAABBttttt......` };
const LOOK = { id: 'standardbearer', skin: PAL.HERO.skin, hat: [DARK[1], DARK[2], DARK[3], DARK[4], DARK[5]], trim: [GD[4], GD[2]], ink: { '#': VOID } };
const TIP = 50, BUTT = -16, F0 = 17, F1 = 40;
export const lance = (c, h, U, p) => { const W = flatOf(U, p.wr || 0), G = (q) => M.gold(lum(q) + 0.1); haft(c, h, U, BUTT, TIP - 9, 1.15, M.brown, { wrap: [[-3, 4, (v, d) => M.hide(v, d)]] }); c.V.ball(add(h, U, BUTT), 1.6, G, FG.prop);
  board(c, h, U, W, [[TIP - 9.6, -0.8], [TIP - 6.6, -2.7], [TIP, 0], [TIP - 6.6, 2.7], [TIP - 9.6, 0.8]], (a, b) => (b < 0 ? STEEL[5] : STEEL[3])); c.V.tube([add(h, U, TIP - 11.4), add(h, U, TIP - 9)], [2, 1.5], G, FG.prop, { flat0: true }); c.V.ball(add(h, U, F0 - 1.4), 1.7, G, FG.prop); };
// the gatehouse: two towers and a door
const GATE = ['g.g.g.g', 'ggggggg', 'ggggggg', 'gg...gg', 'gg...gg', 'gg...gg'];
// the pennon: threads made fast along the lance, that hang from it, whichever way it is held
const PENNON = { id: 'pennon', kn: 8, body: false, g: 0.5, flare: 0.1, damp: 0.86, when: (p) => p.wn !== null, pins: (g) => Array.from({ length: 8 }, (_, j) => { const s = lerp(F0, F1, j / 7); return { p: add(g.armN.hand, g.U, s), out: [0.4, 0, 0], len: lerp(16, 21, j / 7) }; }),
  draw(c, N) { const Q = sheet(N, 3, 3), rows = Q.length, cols = Q[0].length, m = Q[Math.floor(rows * 0.44)][Math.floor(cols / 2)], mx = Math.round(m[0]) + 0.5, my = Math.round(m[1]) + 0.5; c.V.mesh(Q, (q) => { const t = q.i / (rows - 1), a = q.j / (cols - 1), v = lum(q), r = GATE[Math.round(q.y - my) + 3], g = r && r[Math.round(q.x - mx) + 3]; const end = 1 - 0.2 * (1 - Math.abs(a - 0.5) * 2); if (t > end) return 0; if (t > end - 0.1 || a < 0.07 || a > 0.93) return OC[2]; if (g === 'g') return OC[0]; const f = ((a * 3.4) % 1 + 1) % 1; return PEN[clamp(step(v, [0.1, 0.5, 0.9]) + 2 - (f < 0.22 * t ? 1 : 0), 1, 5)]; }, FG.skirt, { flip: true }); } };
// the great round plate on his near shoulder: a gilt rim, a boss
const RONDEL = (c, o) => { if (o.far) return; const k = [0, 0, 1], at = add(add(o.c0, o.dr, 1.6), k, 9), n = 20, R = 7.2, pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI; return [Math.cos(a) * R, Math.sin(a) * R]; }); c.V.panel(at, [1, 0, 0], [0, 1, 0], pts, (x, y) => { const r = Math.hypot(x, y), l = (x - y) / (r + 0.01); if (r > R - 1.7) return GD[l > 0.6 ? 5 : l > -0.5 ? 4 : 2]; if (r > R - 2.6) return DARK[1]; if (r < 1.6) return GD[x - y > 0 ? 5 : 3]; return DARK[clamp(3 + (x - y > 3.4 ? 2 : x - y > 0 ? 1 : x - y < -4 ? -1 : 0), 1, 6)]; }, c.G(o.G), { lift: 0 }); };
export const RIG = guard({ id: 'standardbearer', head: LOOK, neck: 2.8, headU: 0.8, neckS: S.dark, weapon: lance, wlen: TIP, frame: [340, 250, 150, 206], trunk: cuirass(S.dark, T), build: { shr: 8.8, cw: 1.06, cd: 1.06, ww: 0.94, leg: 1.02, foot: 1.05 },
  ...plates(DARK, GD, PAL.PHOBOS.black, { pauld: { n: 1, r: 6, over: RONDEL } }),
  cloth: [CAPE('cape', { a0: 90, a1: 240, rs: 9, len: 33, flare: 1.7, behind: 7.4, paint: fold(YE, { both: 1, dv: -0.2, pl: 1.8, hem: [1.6, PEN] }) }), FAULD(S.dark, T), ...TAB(YE, PEN, { len: 17, back: 13 }), PLUME({ id: 'plume', root: [6, 3], a0: -52, curl: -100, len: 26, ramp: [OC[0], OC[1], OC[2], OC[3], OC[4], OC[5]], stiff: 0.6, w: [1.4, 2.9, 2.8, 2, 0.7] }), PENNON],
  over: (c) => gorget(S.dark, { T })(c),
  stand: { hip: [0, 32.8], lean: 1, curl: 2, yaw: 40, hyaw: 42, hn: [16, 37, 12], w: 146, both: -10, pn: [-1, 0.35, 0.3], fn: [8, 0, 0], ff: [-7.4, 0, 0] } });
export const P = RIG.P;
export const CLIPS = { idle: breath((d, l, i) => P({ hip: [-d * 0.5, 32.6 - d], curl: 2 + d * 1.4, hn: [16 + l * 0.3, 37 - l, 12], w: 146 + l * 1.6, ha: d * 2 - 1 })) };
export const { cooked, ALL, clipOf, bakeKind } = make(RIG, CLIPS);
