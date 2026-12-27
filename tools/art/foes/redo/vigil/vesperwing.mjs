// The Vesperwing: a hunting bird of a knight. A beaked helm with a crest of long quills laid back off it, blue steel edged in gold, a
// crimson cape and skirts, and in either hand a broad bowed blade.
import { guard, V3, PAL, M, GD, STEEL, HIDE, clamp, lerp, step, lum, mat, HEADS, PLUME, SKIRT, CAPE, fold, FG, haft, flatOf, S, VOID, cuirass, FAULD, gorget, plates, make, blow, march, backOf, dart, arc, flat, breath, guards, dead, VK, VS, VP, VR, bowed, arcF, both, QUILL } from './_men.mjs';
const { add } = V3, BLUE = [VS[0], VS[1], VS[2], VS[3], VS[4], VS[5], VS[6]], MB = mat(BLUE, 3, [0.2, 0.7, 0.96]), T = [GD[1], GD[2], GD[4]];
const CR = [VR[0], VR[1], VR[2], VR[3], VR[4]], RD = mat(CR, 2, [0.16, 0.66, 0.96]), GH = [GD[0], GD[1], GD[2], GD[3], GD[4], GD[5]];
HEADS.vesperwing = { rise: 2, dx: 1, px: `
  ........CDDDDC..........
  ......BCDDEEEEDC........
  .....BCDDEEEEEEDD.......
  ....BBCDDEEEEEEEDD......
  ....BCCDDDDEEEEEEDC.....
  ....BCCCDDDDDTTTTTTTY...
  ....ACCCCTTTT#####oYYY..
  ....ACCCTt#####**#oyYYY.
  ....ABCCTt########oyyYYY
  ....ABCCCTTt#BBCC#ooyyYY
  .....ABCCCCCBBCCCB#o#oyY
  .....ABBCCCCBBCCCB....oy
  ......ABBCCCTBBCCB....o.
  .......AABBCCTTTB.......
  ........AAABB...........` };
const LOOK = { id: 'vesperwing', skin: PAL.HERO.skin, hat: [VS[1], VS[2], VS[3], VS[4], VS[5]], trim: [GD[4], GD[2]], ink: { Y: GD[4], y: GD[3], o: GD[1], '#': VOID, '*': PAL.FOES_GARRISON.frost ? PAL.FOES_GARRISON.frost[5] : VS[6] } };
// the blade: straight from the hilt, then broad, its back cut away to a point
const L1 = 36, WING = { L0: 3.6, L1, bow: (a) => -((Math.max(0, a - 12) / 24) ** 2) * 3.4, w: (a) => { const t = clamp((a - 3.6) / (L1 - 3.6)); return [-1.6 - 0.6 * t, t < 0.68 ? lerp(2, 5, t / 0.68) : lerp(5, -1.9, ((t - 0.68) / 0.32) ** 1.7)]; }, R: [VS[6], VS[5], VS[4], VS[3]], mark: (a, e, t, w) => (a > 6 && a < 24 && Math.abs(t - w * 0.42) < 0.55 ? VS[3] : 0) };
export const wing = (c, h, U, wr, g) => { bowed(c, h, U, wr, { ...WING, g }); const W = flatOf(U, wr), q = add(h, U, 3.2), G = (z) => M.gold(lum(z) + 0.1); haft(c, h, U, -4, 3, 1.15, M.hide, { g });
  c.V.tube([add(add(q, W, -5.4), U, 1.2), q, add(add(q, W, 5.4), U, -0.8)], [1.2, 1.5, 1.2], G, g); c.V.ball(add(add(q, W, -5.6), U, 1.4), 1.7, G, g); c.V.ball(add(add(q, W, 5.6), U, -0.9), 1.7, G, g); c.V.ball(add(h, U, -4.8), 2, G, g); };
const near = (c, h, U, p) => wing(c, h, U, p.wr || 0, FG.prop), far = (c, A) => { const p = c.p; if (p.wf === undefined || p.wf === null) return; const w = p.wf * Math.PI / 180; wing(c, A.hand, [Math.sin(w), Math.cos(w), 0], p.wrf || 0, FG.propF); };
const QR = [VP[1], VP[2], VP[4], VS[2], VS[3]];
export const RIG = guard({ id: 'vesperwing', k: VK, head: LOOK, neck: 3.2, headU: 3.2, headF: 0.6, neckS: MB, weapon: near, shield: far, wlen: L1 / VK, frame: [380, 270, 160, 220], trunk: cuirass(MB, T), build: { shr: 8.4, cw: 1.0, cd: 1.0, ww: 0.84, leg: 1, foot: 1 },
  ...plates(BLUE, GD, PAL.PHOBOS.black, { pauld: { n: 2, r: 5.2 }, trimLegs: true, tassets: false }), gripF: 1,
  cloth: [CAPE('cape', { a0: 88, a1: 246, rs: 9.4, len: 45, flare: 2.4, behind: 9, paint: fold(RD, { both: 1, dv: -0.3, pl: 1.6, hem: [2.4, GH] }) }), QUILL('q1', -134, 23, QR, { z: -4 }), QUILL('q2', -114, 29, QR, { z: -2 }), QUILL('q3', -94, 34, QR, { z: 0 }), QUILL('q4', -76, 31, QR, { z: 2, root: [7.4, 3.2] }),
    SKIRT('skirt', { a0: -150, a1: 150, n: 12, kn: 6, u: 2.8, rf: 5.6, rs: 7, len: 21, flare: 0.8, rag: (a) => { const t = (a * 6.5) % 1; return Math.abs(t - 0.5) * 7; }, paint: fold(RD, { pl: 1.8, dv: 0.08, hem: [1.6, GH] }) })],
  over: (c) => { gorget(MB, { T })(c); },
  stand: { hip: [0, 33.2], lean: 1, curl: 2, yaw: 40, hyaw: 40, hn: [15, 33, 12], w: 78, wf: 158, hf: [16, 40, 0], pn: [-1, 0.35, 0.3], fn: [8, 0, 0], ff: [-7.4, 0, 0] } });
export const P = RIG.P;
export const CLIPS = { idle: breath((d, l, i) => P({ hip: [-d * 0.5, 33 - d], curl: 2 + d * 1.4, hn: [15 + l * 0.4, 32.6 - l, 12], hf: [16, 39.8 - l * 0.8, 0], w: 78 - l * 3, wf: 158 + l * 3, ha: d * 2 - 1 })) };
export const { cooked, ALL, clipOf, bakeKind } = make(RIG, CLIPS);
