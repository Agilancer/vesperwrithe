// The Veil Razor: violet plate with a rim of bone, a white half mask, the new moon standing on her helm, a plume the colour of old wine; and
// in either hand a sabre bowed so far that it is the moon again.
import { Img } from '../../../px.mjs'; import { INK } from '../../../palette.mjs';
import { guard, V3, PAL, M, GD, STEEL, HIDE, clamp, lerp, step, lum, mat, HEADS, PLUME, SKIRT, CAPE, fold, FG, haft, flatOf, S, VOID, cuirass, FAULD, gorget, plates, make, blow, march, backOf, dart, arc, flat, breath, guards, dead, strand, VK, VS, VP, VR, BE, bowed, arcF, both } from './_men.mjs'; import { wisp, pall, starred, lull } from '../soldiery/_wisp.mjs';
const { add } = V3, VI = BE.violet, MV = mat(VI, 3, [0.2, 0.7, 0.96]), T = [VP[2], VP[3], VP[4]], BONE = [VP[0], VP[1], VP[2], VP[3], VP[4], VP[5]];
const LI = PAL.FOES_DEAD.ghostV[4], CR = [VR[0], VR[1], VR[2], VR[3], VR[4]], RD = mat(CR, 2, [0.16, 0.66, 0.96]);
HEADS.veilrazor = { rise: 10, px: `
  .......XXXX...........
  .....XXXWV............
  ....XXXWV.............
  ...XXXWV..............
  ...XXXWV.......X......
  ...XXXWWV.....XXX.....
  ....XXXWWVVVVWXXV.....
  .....XXXXWWWXXXV......
  .......XXXXXXVV.......
  ......BCTTTTDC........
  .....BCDEEEEEDC.......
  ....BCDEEEEEEEDD......
  ....BCDDLWXXXXXXD.....
  ...ABCDLLWXXXXXXXX....
  ...ABCVLLWXXXXXXXXX...
  ...ABCVLLW#########...
  ...ABCVLLLWX#**##XX...
  ...ABCVLLLLWXXXXXXX...
  ...ABBCVLLLLLWXXXL....
  ....ABBVLLLLLLLLLV....
  .....ABBVVLLLLLV......
  ......AABBVVVVV.......
  ........AABBB.........` };
const LOOK = { id: 'veilrazor', skin: PAL.HERO.skin, hat: [VI[1], VI[2], VI[3], VI[4], VI[5]], trim: [VP[4], VP[2]], ink: { V: VP[2], L: LI, W: VP[4], X: VP[5], '#': VOID, '*': VR[4] } };
const L1 = 33, RAD = 34, MOON = { L0: 3.4, L1, bow: (a) => -(RAD - Math.sqrt(RAD * RAD - Math.min(30, Math.max(0, a - 3)) ** 2)), w: (a) => { const t = clamp((a - 3.4) / (L1 - 3.4)), m = Math.sin(Math.PI * Math.min(1, 0.2 + t * 0.8)) ** 0.7, s = 1 / Math.sqrt(1 - Math.min(0.75, (a / RAD) ** 2)); return [(-0.6 - 1.4 * m) * s, (0.3 + 1.9 * m) * s]; }, R: [VP[5], VP[4], VP[3], VP[2]] };
export const moon = (c, h, U, wr, g, lying) => { bowed(c, h, U, wr, { ...MOON, g }); const W = flatOf(U, wr), q = add(h, U, 3), G = (z) => T[lum(z) > 0.5 ? 2 : lum(z) > 0.1 ? 1 : 0]; haft(c, h, U, -4, 3, 1.15, M.wine, { g });
  if (lying) { c.V.ball(q, 1.6, G, g); c.V.ball(add(h, U, -4.8), 1.5, G, g); return; }
  c.V.tube([add(q, W, -4), add(q, W, 4)], [1.2, 1.2], G, g); c.V.ball(add(q, W, -4.4), 1.6, G, g); c.V.ball(add(q, W, 4.4), 1.6, G, g); c.V.ball(add(h, U, -4.8), 1.8, G, g); };
const near = (c, h, U, p) => moon(c, h, U, p.wr || 0, FG.prop, p.lying), far = (c, A) => { const p = c.p; if (p.wf === undefined || p.wf === null) return; const w = p.wf * Math.PI / 180; moon(c, A.hand, [Math.sin(w), Math.cos(w), 0], p.wrf || 0, FG.propF); };
// new. The two of them put together: the full moon. An annulus of two crescents, broad where each is broadest and thin where they meet, and their
// hilts there; it turns by a, and the light on it stays where it is
const FULL = 15.4, IN = 6.6, BR = ((FULL - 2) ** 2 + IN * IN) / (2 * IN), ringAt = (a) => (X, Y) => { const r = Math.hypot(X, Y); if (r > FULL) return 0; const u = X * Math.cos(a) + Y * Math.sin(a), v = Y * Math.cos(a) - X * Math.sin(a), h = Math.hypot(u, Math.abs(v) + BR - IN); if (h < BR) return 0; const l = (X * 0.6 - Y * 0.8) / r, e = FULL - r, i = h - BR, hilt = Math.abs(u) > FULL - 3.6 && Math.abs(v) < 3;
  if (hilt) return Math.abs(v) < 0.6 ? VI[0] : v * u > 0 ? M.wine(l * 0.5 + 0.5) : T[l > 0.2 ? 2 : l > -0.5 ? 1 : 0]; if (i < 1.1 && l < 0.3) return VP[2]; return e < 1.3 ? VP[l > -0.5 ? 5 : 4] : i < e * 0.5 ? VP[l > 0.1 ? 4 : l > -0.6 ? 3 : 2] : VP[l > 0.1 ? 5 : l > -0.6 ? 4 : 3]; };
export const ringPic = (a, trail = 0) => { const N = 41, im = new Img(N, N), f = ringAt(a); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const c = f(x - 20, y - 20); if (c) im.px(x, y, c); } im.outline(INK); return im; };
// and as it falls over on its face, when there is nobody to come home to: the same ring, seen lower and lower
const fallen = (k) => { const N = 41, im = new Img(N, N), f = ringAt(1.2); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const Y = (y - (35 - 15 * k)) / k; let c = f(x - 20, Y); if (!c && k < 0.6 && y > 34 - 15 * k) c = f(x - 20, (y - (35 - 15 * k) - 1) / k) ? VP[2] : 0; if (c) im.px(x, y, c); } im.outline(INK); return im; };
const RING = (c) => { const q = c.p.ring; if (!q) return; const im = ringPic(q[2] || 0); c.V.sprite(im, Math.round(q[0] * VK) - 20, Math.round(-q[1] * VK) - 20, q[3] ?? 6, FG.small ?? FG.head); };
// her plume: a lit spine, five barbs cut into it and a split end
const VANE = PLUME({ id: 'plume', root: [8, 0], a0: -58, curl: -118, len: 42, ramp: CR, stiff: 0.8 });
VANE.draw = (c, N) => { const W = [1.3, 3.8, 5.2, 5.2, 3.6], L = strand(N[0], 3), r = L.map((_, i) => { const t = (i / (L.length - 1)) * 4, a = Math.min(3, Math.floor(t)); return lerp(W[a], W[a + 1], t - a); }); c.V.tube(L, r, (q) => { const up = q.ny < 0, b = ((q.q * 5.6) % 1 + 1) % 1, s = Math.abs(q.s); if (q.q > 0.2 && s > 1 - (up ? 0.3 : 0.62) * Math.max(0, b - 0.35) / 0.65) return 0; if (q.q > 0.86 && s < (q.q - 0.86) * 5) return 0; if (s < 0.2) return VR[4]; if (q.q > 0.2 && b > 0.84) return VR[0]; return up ? VR[3] : VR[s > 0.7 ? 1 : 2]; }, FG.back); };
const PALL = pall(RD, [2.4, BONE[4], BONE[2]]);
export const RIG = guard({ id: 'veilrazor', k: VK, head: LOOK, neck: 3.2, headU: 3.2, headF: 0.6, neckS: MV, weapon: near, shield: far, wlen: L1 / VK, frame: [380, 270, 160, 220], trunk: cuirass(MV, T), build: { shr: 8.2, cw: 1.0, cd: 1.0, ww: 0.82, leg: 1, foot: 1 },
  ...plates(VI, BONE, PAL.PHOBOS.black, { pauld: { n: 2, r: 5.2 }, tassets: false }), gripF: 1,
  cloth: [CAPE('cape', { a0: 88, a1: 246, rs: 9.4, len: 52, flare: 5, behind: 10, paint: fold(RD, { both: 1, dv: -0.3, pl: 1.6, hem: [2.4, BONE] }) }), VANE,
    SKIRT('skirt', { a0: -150, a1: 150, n: 12, kn: 6, u: 2.8, rf: 5.6, rs: 7, len: 21, flare: 0.8, rag: (a) => { const t = (a * 6.5) % 1; return Math.abs(t - 0.5) * 7; }, paint: fold(RD, { pl: 1.8, dv: 0.08, hem: [1.6, BONE] }) })],
  over: (c) => { gorget(MV, { T })(c); }, after: (c) => { RING(c); PALL(c); if (c.p.floorF) { const [x, h, a, z = -6] = c.p.floorF, r = a * Math.PI / 180; moon(c, [x, -h, z], [Math.sin(r), Math.cos(r), 0], 180, FG.propF, 1); } },
  stand: { hip: [0, 33.2], lean: 1, curl: 2, yaw: 40, hyaw: 40, hn: [15, 33, 12], w: 104, wf: 192, hf: [16, 40, 0], wr: 180, wrf: 180, pn: [-1, 0.35, 0.3], fn: [8, 0, 0], ff: [-7.4, 0, 0] } });
export const P = RIG.P;

// ---------------------------------------------------------------------------------------------- what she does
const TIPV = [33, -18], NW = { at: TIPV, R: [VP[2], VP[3], VP[4]] }, FW = { ...NW, far: true }, both2 = (a, b) => (...q) => { const f = a(...q), g = b(...q); return (F, c) => { f(F, c); g(F, c); }; };
// her cloak, when she is down on it: out from under her all along
const SPREAD = { z: 19, pl: 12, dx: 4, top: [[-44, 1.4], [-37, 5], [-26, 7.4], [-12, 6.6], [2, 5.4], [14, 4], [25, 1.2]], low: [[-44, -1], [25, -1]], hem: 1 };
const HOP = 44 / VK;   // how far back her two heels go
const E0 = { wr: 0, wrf: 0 };   // edge down, for what comes down
// both of them behind her, one low and one high: they close on you like scissors
const WIDE = P({ hip: [-4, 29.6], lean: -5, curl: 0, yaw: 66, hyaw: 44, hn: [-15, 31, 14], w: -66, wr: 180, hf: [16, 65, -6], wf: 216, wrf: 0, fn: [12, 2, -14], ff: [-10, 0, 0], ha: 2 });
const SHUT = P({ hip: [4, 28], lean: 13, curl: 4, yaw: 16, hyaw: 42, hn: [25, 44, 10], w: 152, wr: 0, hf: [20, 29, 0], wf: 34, wrf: 180, fn: [17, 0, 0], ff: [-14, 1, 20], ha: 4 });
const DEEP = P({ hip: [-5, 19.6], lean: 22, curl: 6, yaw: 46, hyaw: 40, hn: [-13, 33, 14], w: 280, wr: 180, hf: [-9, 44, -10], wf: 250, wrf: 180, fn: [9, 0, 0], ff: [-14, 1, 30], ha: -14 });
const HOOK = P({ hip: [-6, 26], lean: 12, curl: 3, yaw: 62, hyaw: 44, hn: [-14, 31, 14], w: 252, wr: 0, hf: [18, 38, -2], wf: 160, fn: [12, 1, -10], ff: [-12, 0, 0], ha: -4 });
const NIL = { wn: null, wf: null, handN: 'open', handF: 'open' };
// new. The full moon held up over her head in both her hands; bowled; and her hands out for it
const RISE = (o = {}) => P({ ...NIL, hip: [-2, 33], lean: -10, curl: -5, yaw: 34, hyaw: 40, hn: [-13, 33, 14], pn: [-1, 0.1, 0.4], hf: [22, 73, -5], handF: 'fist', ring: [16.4, 82.4, 1.25, 4], fn: [9, 0, 0], ff: [-9, 0, 0], ha: 10, ...o });
const WAIT = (o = {}) => P({ ...NIL, hip: [-1, 30], lean: 5, curl: 4, yaw: 38, hyaw: 40, hn: [19, 25, 12], hf: [21, 32, -4], fn: [10, 0, 0], ff: [-11, 0, 0], ha: 6, ...o });
// new. The two crescents set together before her face, points and hilts: an eye of steel, and hers behind it
const EYE = { hip: [-5, 27.4], lean: 3, curl: 3, yaw: 40, hyaw: 40, hn: [14, 37, 12], w: 152, wr: 0, hf: [14, 36, 3], wf: 208, wrf: 180, fn: [9, 0, 0], ff: [-11, 0, 0], ha: 4 };
export const POSES = { IDLE: P(), WIDE, SHUT, DEEP, HOOK, RISE: RISE(), EYE: P(EYE) };
const W8 = march(P, { adv: 4, dur: 4, h: 32, x0: 8.6, turn: 7, hipTurn: 6, lift: [4.6, 5.6, 2.8], each: (i, { b, late, s }) => ({ lean: 4, curl: 3, hn: [14 - s * 1.4, 32 + late * 0.9, 13], w: 100 + late * 3, hf: [15 + s * 1.4, 39 + late * 0.8, -1], wf: 190 - late * 3, ha: -b, hy: late * 0.5 }) }).frames.map((q) => [4, q.p, { go: 4.8 }]);
export const CLIPS = {
  idle: breath((d, l, i) => P({ hip: [-d * 0.5, 33 - d], curl: 2 + d * 1.4, hn: [15 + l * 0.4, 32.6 - l, 12], hf: [16, 39.8 - l * 0.8, 0], w: 104 - l * 3, wf: 192 + l * 3, ha: d * 2 - 1 })),
  walk: { loop: 1, raw: W8 }, back: backOf(W8),
  jump: { keys: [[6, P({ hip: [-1, 23], lean: 16, curl: 8, hn: [6, 28, 14], w: 60, hf: [6, 38, -6], wf: 230, fn: [9, 0, 0], ff: [-10, 0, 14], ha: 0 }), {}], [8, P({ air: true, hip: [0, 34], lean: 6, curl: 0, hn: [14, 46, 12], w: 140, hf: [10, 52, -4], wf: 200, fn: [10, 9, 8], ff: [-8, 4, 46], ha: -6 }), {}], [8, P({ air: true, hip: [0, 34], lean: -2, curl: 3, hn: [15, 40, 13], w: 80, hf: [2, 52, -8], wf: 230, fn: [10, 4, -10], ff: [-7, 7, 20], ha: 6 }), {}]] },
  land: { keys: [[4, P({ hip: [0, 23], lean: 18, curl: 8, hn: [15, 26, 13], w: 90, hf: [14, 32, -2], wf: 170, fn: [10, 0, 0], ff: [-10, 0, 10], ha: 10 }), {}], [6, P({ hip: [0, 29.4], lean: 7, hn: [15, 30, 13], w: 98 }), {}]] },
  // shut on you from above and from below; held shut; and open again
  cross: { keys: [[5, P({ hip: [-2, 32], lean: -1, yaw: 52, hn: [2, 32, 14], w: 20, hf: [12, 50, -4], wf: 204 }), {}], [5, P({ ...WIDE, hip: [-4.6, 28.6], w: -72 }), {}], [12, WIDE, { tell: ['glint', 15] }], [3, P({ hip: [1, 30.6], lean: 5, yaw: 44, hyaw: 44, hn: [2, 25, 14], w: 6, wr: 180, hf: [14, 58, -4], wf: 172, wrf: 0, fn: [17, 3, -14], ff: [-11, 0, 0] }), {}],
    [3, P({ hip: [5, 29.6], lean: 14, curl: 1, yaw: 16, hyaw: 42, hn: [27, 29, 11], w: 78, wr: 180, hf: [28, 47, -1], wf: 116, wrf: 0, fn: [20, 0, 0], ff: [-13, 1, 18], ha: -6 }), { go: 6, hit: [28, -66, 40, 38], sm: both2(wisp(NW), wisp(FW)) }], [3, P({ hip: [6, 28.4], lean: 16, curl: 2, yaw: 14, hyaw: 40, hn: [26, 41, 10], w: 124, wr: 180, hf: [26, 34, 0], wf: 64, wrf: 0, fn: [20, 0, 0], ff: [-13, 1.4, 22], ha: -4 }), { go: 5, hit: [26, -66, 40, 42] }],
    [5, P({ ...SHUT, hip: [5, 28.4] }), { ev: 'again', pt: [0, 0] }], [11, SHUT, { tell: ['glint', 13] }], [3, P({ hip: [6, 28.6], lean: 14, curl: 3, yaw: 20, hyaw: 42, hn: [20, 47, 10], w: 142, wr: 0, hf: [21, 30, 0], wf: 44, wrf: 180, fn: [18, 1, -4], ff: [-14, 1, 20], ha: -2 }), {}],
    [3, P({ hip: [7, 30], lean: 10, yaw: 22, hyaw: 42, hn: [28, 40, 11], w: 94, wr: 0, hf: [27, 40, -1], wf: 100, wrf: 180, fn: [20, 0, 0], ff: [-13, 1, 20] }), { go: 4, hit: [30, -60, 40, 26], sm: both2(wisp(NW), wisp(FW)) }], [4, P({ hip: [7, 32], lean: 2, curl: -2, yaw: 30, hyaw: 42, hn: [26, 27, 12], w: 56, wr: 0, hf: [24, 54, -2], wf: 144, wrf: 180, fn: [20, 0, 0], ff: [-13, 1.4, 22], ha: 4 }), { go: 4, hit: [28, -74, 36, 58], sm: both2(wisp({ ...NW, from: 0.66 }), wisp({ ...FW, from: 0.66 })) }],
    [8, P({ hip: [6, 32], lean: 0, curl: -2, yaw: 40, hn: [19, 25, 13], w: 40, wr: 0, hf: [18, 57, -3], wf: 166, fn: [20, 0, 0], ff: [-13, 0.6, 14], ha: 6 }), {}], [7, P({ hip: [3, 32], lean: 1, yaw: 40, hn: [16, 29, 13], w: 70, wr: 0, hf: [18, 48, -1], wf: 180, fn: [15, 1.6, -8], ff: [-11, 0, 0] }), {}], [5, P({ hip: [1, 32.6], lean: 1, w: 96 }), {}]] },
  // down on her heels; over your head's height, folded small; and she comes undone on you
  vault: { keys: [[5, P({ hip: [-2, 28], lean: 12, curl: 4, yaw: 44, hn: [4, 33, 14], w: 300, hf: [4, 42, -6], wf: 236, fn: [8, 0, 0], ff: [-10, 0, 10], ha: -4 }), {}], [6, P({ ...DEEP, hip: [-6, 18.4] }), {}], [18, DEEP, { tell: ['heavy', 21] }], [3, P({ hip: [0, 30], lean: 22, yaw: 42, hyaw: 40, hn: [2, 40, 14], w: 250, wr: 180, hf: [4, 48, -8], wf: 230, fn: [10, 2, 10], ff: [-14, 2, 44], ha: -14 }), {}],
    [4, P({ air: true, hip: [2, 48], lean: 26, curl: 14, yaw: 46, hyaw: 40, hn: [-3, 62, 13], w: 236, wr: 0, hf: [10, 46, -6], wf: 20, wrf: 0, fn: [12, 32, -10], ff: [2, 28, 50], ha: 10 }), { go: 13 }], [4, P({ air: true, hip: [4, 46], lean: 10, curl: 4, yaw: 40, hyaw: 40, hn: [8, 74, 12], w: 186, wr: 0, hf: [-2, 56, -9], wf: 268, wrf: 0, fn: [17, 26, -8], ff: [-6, 22, 50], ha: 6 }), { go: 12 }],
    [3, P({ hip: [6, 28], lean: 22, curl: 4, yaw: 8, hyaw: 40, hn: [31, 48, 11], w: 108, wr: 0, hf: [-9, 48, -11], wf: 246, wrf: 0, fn: [19, 0, 0], ff: [-13, 1, 24], ha: -4 }), { go: 7, hit: [10, -66, 64, 34], sm: wisp({ ...NW, th: 4, gap: 1.2 }), ev: 'fell', pt: [30, 0] }], [4, P({ hip: [7, 23], lean: 30, curl: 7, yaw: 2, hyaw: 38, hn: [31, 25, 11], w: 66, wr: 0, hf: [-9, 44, -11], wf: 252, wrf: 0, fn: [19, 0, 0], ff: [-14, 1.4, 30], ha: 0 }), { hit: [12, -54, 61, 34], sm: wisp({ ...NW, th: 4, gap: 1.2, from: 0.2 }) }],
    [9, P({ hip: [6, 22], lean: 31, curl: 10, yaw: 10, hyaw: 36, hn: [28, 20, 12], w: 56, wr: 0, hf: [-8, 42, -11], wf: 246, wrf: 0, fn: [19, 0, 0], ff: [-14, 1, 26], ha: 12 }), {}], [7, P({ hip: [3, 29], lean: 14, curl: 6, yaw: 30, hn: [20, 28, 13], w: 74, wr: 0, hf: [21, 40, -2], wf: 188, fn: [14, 1.6, -8], ff: [-11, 0, 8], ha: 6 }), {}], [5, P({ hip: [1, 32], lean: 3, w: 98 }), {}]] },
  // from behind her, level at your belt, the hook of it coming round
  riposte: { keys: [[5, P({ hip: [-3, 30], lean: 4, yaw: 52, hn: [2, 32, 14], w: 300, hf: [17, 40, -1], wf: 176 }), {}], [5, P({ ...HOOK, hip: [-7, 25] }), {}], [13, HOOK, { tell: ['glint', 16] }], [3, P({ hip: [0, 26.6], lean: 14, curl: 3, yaw: 48, hyaw: 44, hn: [2, 25, 17], w: -10, wz: 40, wr: 0, hf: [12, 40, -5], wf: 200, fn: [17, 2, -12], ff: [-13, 0, 0] }), {}],
    [3, P({ hip: [7, 26], lean: 20, curl: 2, yaw: -2, hyaw: 42, hn: [30, 30, 11], w: 84, wr: 0, hf: [-4, 42, -11], wf: 246, fn: [23, 0, 0], ff: [-15, 1, 20], ha: -8 }), { go: 5, hit: [30, -44, 40, 14], sm: wisp(NW) }], [5, P({ hip: [8, 26.4], lean: 18, curl: 2, yaw: -14, hyaw: 42, hn: [29, 34, 7], w: 96, wz: -10, wr: 0, hf: [-5, 42, -11], wf: 250, fn: [23, 0, 0], ff: [-15, 1.4, 24], ha: -8 }), { go: 4, hit: [30, -50, 40, 13] }],
    [8, P({ hip: [6, 27.6], lean: 13, curl: 3, yaw: -14, hn: [23, 37, 5], w: 122, wz: -20, wr: 0, hf: [-3, 41, -11], wf: 240, fn: [23, 0, 0], ff: [-15, 1, 18], ha: -4 }), {}], [7, P({ hip: [3, 30.6], lean: 7, yaw: 28, hn: [18, 34, 12], w: 112, hf: [8, 40, -4], wf: 210, fn: [15, 1.6, -8], ff: [-12, 0, 0] }), {}], [5, P({ hip: [1, 32.4], lean: 2 }), {}]] },
  shy: { keys: [[2, P({ hip: [-2, 27], lean: 14, curl: 5, hn: [14, 29, 13], w: 80, hf: [8, 40, -5], wf: 216, fn: [7, 0, 0], ff: [-8, 0, 8], ha: 2 }), {}], [3, P({ air: true, hip: [-6, 34], lean: -13, curl: -2, yaw: 46, hn: [18, 38, 12], w: 112, hf: [16, 46, -2], wf: 160, fn: [10, 9, -26], ff: [-9, 3, 20], ha: -4 }), { go: -15 }], [3, P({ air: true, hip: [-6, 37], lean: -9, curl: 2, yaw: 46, hn: [19, 40, 12], w: 118, hf: [17, 48, -2], wf: 166, fn: [8, 12, -20], ff: [-11, 8, 10], ha: 0 }), { go: -15 }], [3, P({ air: true, hip: [-3, 34], lean: 2, curl: 5, hn: [18, 36, 12], w: 110, hf: [16, 44, -2], wf: 174, fn: [8, 5, -8], ff: [-12, 3, 0], ha: 2 }), { go: -14 }], [5, P({ hip: [-1, 25], lean: 18, curl: 9, hn: [16, 27, 13], w: 96, hf: [16, 34, -1], wf: 178, fn: [10 - HOP, 0, 0], ff: [-11 - HOP, 0, 8], ha: 6 }), { ev: 'set', pt: [0, 0] }], [5, P({ hip: [0, 30.6], lean: 6, fn: [8 - HOP, 0, 0], ff: [-7.4 - HOP, 0, 0] }), {}]] },
  // the moon put together, and up; and bowled along the floor
  wane: { keys: [[6, P({ hip: [-1, 32.4], lean: 2, curl: 2, yaw: 36, hn: [18, 42, 12], w: 152, wr: 0, hf: [18, 41, 3], wf: 208, wrf: 180, ha: 4 }), {}], [5, P({ ...NIL, hip: [-1, 32.6], lean: 0, yaw: 36, hn: [15, 45, 12], hf: [26, 46, -3], ring: [22, 52, 0.2, 4], ha: 0 }), { ev: 'whole', pt: [24, 60] }], [13, RISE(), { tell: ['heavy', 27], at: [20, 114] }], [12, RISE({ hip: [-2.4, 32.4], lean: -12, hn: [-14, 32, 14], hf: [21, 72, -5], ring: [15.4, 81.4, 1.35, 4], ha: 12 }), {}],
    [4, P({ ...NIL, hip: [-3, 29], lean: 4, curl: 2, yaw: 58, hyaw: 42, hn: [-10, 26, 14], hf: [2, 24, 4], ring: [-6, 17, -0.9, 17], fn: [13, 3, -16], ff: [-10, 0, 0], ha: 0 }), {}], [4, P({ ...NIL, hip: [6, 23], lean: 40, curl: 10, yaw: 10, hyaw: 40, hn: [24, 14, 12], hf: [2, 32, -11], fn: [18, 0, 0], ff: [-15, 1, 30], ha: -4 }), { ev: 'moon', pt: [36, 15] }], [6, P({ ...NIL, hip: [7, 24], lean: 34, curl: 8, yaw: 4, hyaw: 40, hn: [31, 27, 11], hf: [-4, 34, -12], fn: [18, 0, 0], ff: [-14, 1.4, 34], ha: -6 }), {}]] },
  // nothing in her hands till it is home
  void: { loop: 1, keys: [0, 1, 2, 3].map((i) => [7, WAIT({ hip: [-1 + (i % 2) * 0.6, 30 - [0, 0.7, 1, 0.6][i]], hn: [19 + (i > 1 ? 1 : 0), 25 + (i % 2), 12], hf: [21 + (i > 1 ? 1 : 0), 32 + (i % 2), -4], hyaw: 40 + (i === 2 ? 6 : 0) }), {}]) },
  wax: { keys: [[4, P({ ...NIL, hip: [-6, 27], lean: 6, curl: 6, yaw: 42, hn: [15, 20, 13], hf: [18, 26, -3], ring: [23, 15, 0.9, 8], fn: [9, 0, 0], ff: [-13, 0, 6], ha: 12 }), { ev: 'home', pt: [24, 18] }], [5, P({ ...NIL, hip: [-5, 30], lean: -4, curl: 0, yaw: 42, hn: [13, 38, 13], hf: [24, 41, -3], ring: [21, 45, 2, 6], fn: [9, 0, 0], ff: [-12, 0, 0], ha: 2 }), {}], [5, P({ hip: [-2, 32], lean: -3, yaw: 40, hn: [17, 42, 12], w: 152, wr: 0, hf: [18, 41, 3], wf: 208, wrf: 180, ha: 0 }), { ev: 'part', pt: [22, 60] }], [6, P({ hip: [0, 33], lean: -2, yaw: 42, hn: [18, 34, 13], w: 124, hf: [23, 45, -3], wf: 194 }), {}]] },
  // an eye of steel
  ...guards(P, EYE, { at: [8, 0], into: P({ hip: [-2, 30], lean: 2, curl: 3, hn: [16, 35, 13], w: 128, wr: 0, hf: [15, 37, 2], wf: 200 }), hit: { hip: [-10, 27], lean: -5, hn: [8, 38, 12], hf: [8, 37, 3], w: 158, wf: 214, ha: 6 }, hit2: { hip: [-8, 27.4], lean: -1, hn: [10.5, 37.6, 12], hf: [10.5, 36.6, 3], w: 154, wf: 210, ha: 5 } }),
  hurt: { keys: [[4, P({ hip: [-4, 31.6], lean: -18, curl: -9, yaw: 62, hyaw: 32, hn: [2, 42, 14], w: 190, hf: [15, 49, -8], wf: 170, fn: [9, 5, -24], ff: [-9, 0, 0], ha: -18 }), {}], [5, P({ hip: [-5, 29.6], lean: -7, curl: 0, yaw: 54, hyaw: 34, hn: [6, 34, 14], w: 140, hf: [14, 40, -6], wf: 170, fn: [7, 0, 0], ff: [-12, 0, 0], ha: -4 }), {}], [4, P({ hip: [-2, 31], lean: 8, curl: 6, hn: [13, 30, 13], w: 100, fn: [8, 0, 0], ff: [-9.6, 0, 0], ha: 8 }), {}]] },
  voidhurt: { keys: [[4, P({ ...NIL, hip: [-4, 31.6], lean: -18, curl: -9, yaw: 62, hyaw: 32, hn: [2, 42, 14], hf: [15, 49, -8], fn: [9, 5, -24], ff: [-9, 0, 0], ha: -18 }), {}], [5, P({ ...NIL, hip: [-5, 29.6], lean: -7, curl: 0, yaw: 54, hyaw: 34, hn: [6, 34, 14], hf: [14, 40, -6], fn: [7, 0, 0], ff: [-12, 0, 0], ha: -4 }), {}], [4, WAIT({ lean: 8, curl: 6 }), {}]] },
  // killed: she goes down as the moon does, by the head and all in one long curve, backward
  death: { keys: [[5, P({ hip: [-4, 31], lean: -19, curl: -10, yaw: 60, hyaw: 32, hn: [0, 48, 14], w: 196, hf: [15, 48, -8], wf: 170, fn: [10, 5, -24], ff: [-8, 0, 0], ha: -20 }), {}], [8, P({ hip: [-6, 20], lean: -10, curl: -8, yaw: 44, hyaw: 34, hn: [-6, 28, 15], w: 300, hf: [16, 34, -8], wf: 120, fn: [8, 0, 0], ff: [-14, 1, 50], ha: -14 }), { ev: 'knee', pt: [0, 0] }], [12, P(dead({ hip: [-7, 15], lean: -30, curl: -14, yaw: 46, hyaw: 34, hn: [-18, 40, 15], hf: [8, 54, -9], wf: null, fn: [8, 0, 0], ff: [-16, 1, 60], ha: -24, floorW: [-56, 3, 268, 16], floorF: [26, 3, 88, -8] })), {}],
    [5, P(dead({ hip: [-9, 10], lean: -62, curl: -10, yaw: 48, hn: [-34, 26, 15], hf: [-20, 40, -10], wf: null, fn: [10, 0, 0], ff: [0, 1, 10], legs: { n: [[2, 16, 7], [10, 4, 8], -10], f: [[-2, 13, -5], [6, 4, -6], -4] }, ha: -10, floorW: [-56, 3, 268, 16], floorF: [26, 3, 88, -8] })), {}], [4, P(dead({ hip: [-10, 6.6], lean: -88, curl: 0, yaw: 58, hn: [-34, 4, 16], hf: [-40, 12, -12], wf: null, fn: [6, 0, 0], ff: [0, 0, 0], legs: { n: [[4, 14, 8], [15, 4, 8], -14], f: [[4, 6, -4], [18, 4, -5], -58] }, floorW: [-58, 3, 268, 18], pall: SPREAD, floorF: [28, 3, 88, -8] })), { ev: 'heap', pt: [-24, 0] }],
    [34, P(dead({ hip: [-10, 6.4], lean: -89, curl: 0, yaw: 58, hn: [-34, 3, 16], hf: [-40, 3, -14], wf: null, fn: [6, 0, 0], ff: [0, 0, 0], legs: { n: [[4, 13, 8], [15, 4, 8], -14], f: [[4, 5.4, -4], [18, 4, -5], -58] }, floorW: [-58, 3, 268, 18], pall: SPREAD, floorF: [28, 3, 88, -8] })), {}]] },
};
// (and with her moon away from her, she has nothing to let fall)
CLIPS.voiddeath = { keys: CLIPS.death.keys.map(([d, p, o]) => [d, { ...p, wn: null, wf: null, handN: 'open', handF: 'open', floorW: null, floorF: null }, o]) };
starred(RIG, CLIPS, TIPV, ['cross.2']); lull(CLIPS.vault, { 6: 0.8, 7: 0.8, 8: 0.5 });
export const { cooked, ALL, clipOf, bakeKind } = make(RIG, CLIPS, () => ({ moon: Array.from({ length: 12 }, (_, i) => ({ img: ringPic((i / 12) * Math.PI), ox: 20, oy: 20 })), fell: [0.8, 0.5, 0.27].map((k) => ({ img: fallen(k), ox: 20, oy: 20 })) }));
