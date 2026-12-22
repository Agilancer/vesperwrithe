// The Axe Knight: the castle's first great armour. A close helm with a sloped snout and a wine plume, shoulders like
// shields, a bearded war axe in the fist and its brothers slung at his back.
import { PAL, V3, metal, step, lum, CAPE, TABARD, clothPaint, eyeOf, clamp, skull } from './body.mjs';
import { haft, axe, edgeOf, spike } from './arms.mjs';
import { PLUME, HUNG } from './plume.mjs';
import { knight, march, collapse, f } from './rig.mjs';
const FG = PAL.FOES_GARRISON, GD = PAL.ENV.gold, M = FG.steel, WN = FG.wine;
const { add } = V3;
const waraxe = (c, h, U, p) => { const W = edgeOf(U, p.wr || 0); haft(c, h, U, -8, 21, 1.2, { ramp: PAL.ENV.wood, wrap: [[-2.6, 3, PAL.HERO.leather]], cap: M }); axe(c, h, U, W, 16, { up: 7.6, dn: 11.4, out: 13.6, cut: 3, T: GD }); axe(c, h, U, W, 16, { up: 3.2, dn: 3.2, out: 5.4, cut: 1.2, flip: true }); spike(c, add(h, U, 20 * c.k), U, W, 6, 1.6); };
const HELM = { square: 0.92, rows: [[0, 4.6, 4.4, 4.2], [2, 5.4, 5, 4.9], [4.6, 6, 5.5, 5.4], [6.6, 6.2, 5.8, 5.6], [8.4, 6, 5.9, 5.6], [10.6, 5.2, 5.6, 5], [12.4, 3.6, 4.4, 3.6], [13.4, 1.6, 2.4, 1.6], [13.7, 0.1, 0.4, 0.1]],
  bump: (h, th) => (Math.abs(th) < 60 ? Math.max(0, 1 - Math.abs(th) / 60) * (h > 1 && h < 8.4 ? 2.6 * Math.sin(((h - 1) / 7.4) * Math.PI) : 0) : 0),
  paint(c, { h, th, a, n }) { if (a < 5 && h > 8.6) return GD[lum(n) > 0.5 ? 4 : 2]; if (h > 6.9 && h < 8.3 && a < 74) return th > 8 && th < 36 ? eyeOf(c, 3) : FG.black[0]; if (h >= 8.3 && h < 9.4 && a < 92) return GD[lum(n) > 0.45 ? 4 : 2]; if (h < 1.6) return GD[lum(n) > 0.45 ? 3 : 2]; if (h > 2.6 && h < 5.6 && ((th > 14 && th < 24) || (th > 36 && th < 47))) return M[1]; if (a > 88 && a < 96 && h < 9) return M[1]; return metal(M, n); } };
const S = {
  id: 'axeknight', k: 1.13, loom: 14, M, trim: GD, under: FG.black, mailArms: true, wlen: 27,
  stand: { hip: [0, 34], lean: 2, curl: 0, yaw: 34, hn: [13, 30, 10], w: 168, hf: [9, 24, -10], fn: [6.5, 0, 0], ff: [-7, 0, 0] },
  helm: HELM, helmK: 1.14, pauld: { r: 6.4, n: 2, len: 2.8, paint: (q, M, d) => { const a = Math.atan2(q.ny + 0.2, q.nx) * 57.3; return q.q > 0.28 && q.q < 0.66 && ((a + 360) % 34) < 8 ? metal(M, [q.nx, q.ny, q.nz], -2 - d) : 0; } }, faulds: { n: 2, u1: -1.6 }, tassets: null,
  weapon: waraxe,
  cloth: [CAPE({ len: 36, ramp: WN, paint: clothPaint({ ramp: WN, line: FG.plume, hem: GD, folds: 4.6 }) }), TABARD({ len: 20, arc: 74, n: 9, wide: 22, u: 2.4, wid: 7.6, dep: 6.4, paint: clothPaint({ ramp: WN, line: FG.black, hem: GD, folds: 4.5, base: 0 }) }), TABARD({ back: true, len: 20, arc: 74, n: 9, wide: 22, u: 2.4, wid: 7.6, dep: 6.2, paint: clothPaint({ ramp: WN, line: FG.black, hem: GD, folds: 4.5 }) }),
    HUNG({ id: 'sk1', len: 6, at: (g) => g.at(2.6, 4.6, 7.4, g.yawP), end: (c, q) => skull(c, [q[0], q[1] + 3, q[2]], 'sk1') }), HUNG({ id: 'sk2', len: 9, at: (g) => g.at(2.4, 0.6, 8.6, g.yawP), end: (c, q) => skull(c, [q[0], q[1] + 3, q[2]], 'sk2') }),
    PLUME({ root: [12.6, -1.5], a0: -30, curl: -150, len: 24, ramp: FG.plume, n: 3, w: [1.2, 3, 2.6, 0.5] })],
};
export const rig = knight(S);
const { P } = rig;
export function anims() {
  const idle = { loop: true, frames: [f(15, P({})), f(13, P({ hy: -1, })), f(15, P({ hy: -1, hn: [13, 29, 10], ha: 9, hyaw: 58, eye: 1 })), f(13, P({ hn: [13, 29, 10] }))] };
  const walk = march(P, { adv: 2.5, x0: 8, each: (i, { late, s }) => ({ hn: [13 - s * 2, 30 + late, 10], w: 168 - s * 5, hf: [8 + s * 4, 24 + late, -10] }) });
  // the high lob: the axe goes down behind the hip, the chest opens and the whole arm winds it up and back past his helm,
  // the free hand out at you; the hips go first, the shoulder after, and it leaves the hand at full stretch
  const open = { wn: null, handN: 'open' };
  const h0 = P({ hip: [-1, 32.5], lean: 4, yaw: 48, hn: [-5, 25, 12], w: 212, hf: [12, 34, -8], fn: [7, 0, 0], ff: [-7, 0, 0] });
  const h1 = P({ hip: [-3, 31.5], lean: -9, curl: -5, yaw: 66, hn: [-15, 52, 12], w: 232, pn: [-0.5, -0.2, 0.9], hf: [18, 47, -4], handF: 'open', fn: [9, 1.6, -14], ff: [-8, 0, 0], ha: 6, eye: 1 });
  const h2 = P({ ...h1, hip: [-4, 31], lean: -12, curl: -7, yaw: 72, hn: [-17, 53, 11], w: 240, hf: [18, 48, -4], fn: [10, 2.4, -16] });
  const h3 = P({ hip: [1, 32.5], lean: 6, curl: 3, yaw: 24, hn: [8, 70, 10], w: 176, hf: [6, 36, -10], fn: [11, 0, 0], ff: [-8, 1, 16] });
  const h4 = P({ ...open, hip: [4, 31.5], lean: 17, curl: 8, yaw: -4, hn: [27, 57, 8], hf: [-6, 32, -10], fn: [12, 0, 0], ff: [-9, 2.4, 30], ha: -6 });
  const h5 = P({ ...open, hip: [4, 30], lean: 24, curl: 12, yaw: -14, hn: [24, 28, 6], hf: [-9, 30, -10], fn: [12, 0, 0], ff: [-9, 2.4, 34], ha: -8 });
  const h6 = P({ ...open, hip: [1, 33], lean: 4, yaw: 44, hn: [-8, 45, -4], pn: [-0.7, 0.4, 0.8], hf: [9, 26, -9], fn: [8, 0, 0], ff: [-7, 0, 0] });
  const h7 = P({ hn: [11, 32, 10], w: 176 });
  const throwHi = { loop: false, frames: [f(6, h0), f(8, h1), f(6, h2), f(2, h3, { sw: { back: 1, s0: 10, s1: 27, from: 0.2 } }), f(4, h4, { ev: 'throwHi', pt: [14, 62] }), f(6, h5), f(10, h6), f(8, h7, { ev: 'draw', pt: [10, -30] })] };
  throwHi.frames[4].pt = [14, -62];
  // the low skim: he drops over bent knees and coils away, the axe drawn round flat behind him; then it is slung
  // side-arm off the planted front foot and leaves at the knee
  const LF = [13, 0, 0];
  const l0 = P({ hip: [-1, 30], lean: 10, yaw: 50, hn: [-6, 28, 12], w: 250, hf: [12, 30, -8], fn: [9, 0, 0], ff: [-8, 0, 0] });
  const l1 = P({ hip: [-2, 26], lean: 16, curl: 4, yaw: 74, hn: [-17, 32, 9], w: 268, wr: -40, hf: [15, 30, -2], handF: 'open', fn: LF, ff: [-11, 0, 0], ha: -12, eye: 1 });
  const l2 = P({ ...l1, hip: [-3, 25], yaw: 80, hn: [-18, 33, 7], w: 274 });
  const l3 = P({ hip: [3, 25], lean: 24, curl: 6, yaw: 20, hn: [16, 21, 14], w: 86, wr: -30, hf: [0, 28, -11], fn: LF, ff: [-12, 1.4, 22], ha: -14 });
  const l4 = P({ ...open, hip: [5, 25], lean: 28, curl: 8, yaw: -12, hn: [30, 30, 2], hf: [-9, 30, -10], fn: LF, ff: [-13, 2.6, 34], ha: -18 });
  const l5 = P({ ...open, hip: [2, 29], lean: 14, yaw: 40, hn: [-6, 44, -4], pn: [-0.7, 0.4, 0.8], hf: [8, 25, -9], fn: LF, ff: [-9, 1, 14], ha: -6 });
  const l6 = P({ hip: [0, 33], hn: [11, 31, 10], w: 176, fn: [8, 0, 0] });
  const throwLo = { loop: false, frames: [f(6, l0), f(9, l1), f(5, l2), f(2, l3, { sw: { back: 1, s0: 12, s1: 27, from: 0.35 } }), f(5, l4, { ev: 'throwLo', pt: [26, -36] }), f(12, l5), f(8, l6, { ev: 'draw', pt: [10, -29] })] };
  // the catch: the hand goes out open, the axe slaps into it and rocks him back on his heels
  const cat = { loop: false, frames: [f(4, P({ ...open, hip: [2, 33], lean: 10, yaw: 14, hn: [23, 42, 8], hf: [2, 28, -10], fn: [9, 0, 0], ff: [-7, 1, 14] })), f(4, P({ hip: [-3, 32.5], lean: -7, curl: -3, yaw: 50, hn: [6, 44, 12], w: 204, hf: [12, 30, -9], fn: [7, 1.6, -14] })), f(8, P({ hip: [-1, 33.5], lean: 0, hn: [11, 34, 11], w: 184 }))] };
  const u0 = P({ hip: [-4, 32], lean: -15, curl: -9, yaw: 60, hn: [-14, 38, 13], w: 214, hf: [16, 44, -8], handF: 'open', ha: -10, fn: [9, 3, -20], ff: [-7, 0, 0] });
  const u1 = P({ hip: [-4, 31], lean: -4, curl: 2, yaw: 46, hn: [-2, 28, 12], w: 196, hf: [12, 32, -9], ha: 8, fn: [3, 0, 0], ff: [-11, 1.4, 20] });
  const hurt = { loop: false, frames: [f(3, u0), f(6, u1), f(6, P({ hip: [-1, 33], lean: 3, hn: [9, 29, 11], w: 176, fn: [5, 0, 0], ff: [-8, 0, 0] }))] };
  // death: he reels, the axe falls from him, his knees go, the helm topples off the empty gorget and the plate follows it down
  const gone = { wn: null, handN: 'open', handF: 'open', floorW: [16, 1.6, 88] };
  const death = collapse({ reel: { ...u0, hip: [-5, 32], lean: -20 }, stagger: P({ hip: [-6, 31], lean: 6, curl: 8, yaw: 30, hn: [6, 22, 10], w: 60, hf: [6, 22, -9], ha: 14, fn: [2, 0, 0], ff: [-12, 0, 0], eye: 2 }),
    buckle: P({ ...gone, floorW: [14, 10, 62], hip: [-4, 24], lean: 14, curl: 14, yaw: 28, hn: [8, 18, 10], hf: [6, 18, -9], ha: 18, fn: [6, 0, 0], ff: [-10, 2, 34], eye: 2 }),
    kneel: P({ ...gone, hip: [-5, 15.5], lean: 12, curl: 16, yaw: 28, hn: [6, 6, 10], hf: [5, 6, -9], ha: 24, fn: [9, 0, 0], ff: [-17, 1, 66], eye: 3 }),
    sink: [P({ ...gone, hip: [-5, 14], lean: 24, curl: 18, hn: [10, 4, 10], hf: [8, 3, -9], fn: [9, 0, 0], ff: [-18, 1, 68] }), P({ ...gone, hip: [-4, 11], lean: 52, curl: 16, yaw: 20, hn: [22, 3, 10], hf: [18, 2, -9], fn: [6, 0, 10], ff: [-19, 1, 70] })],
    heap: P({ ...gone, hip: [-3, 6.5], lean: 86, curl: 4, yaw: 8, hn: [28, 2, 9], hf: [24, 2, -10], pn: [0, -1, 0.6], fn: [-31, 1, 74], ff: [-34, 1, 74], fnz: 6 }),
    path: [[14, 26, 60], [24, 12, 120], [33, 7, 170], [40, 9, 220], [45, 5.5, 262]], wisp: [10, 36], pts: [[16, -14], [30, -4]] });
  return { idle, walk, throwHi, throwLo, catch: cat, hurt, death };
}
export const kind = () => rig.kindOf(anims);
export { waraxe };
