// The Hammer Knight (kind `hammerknight`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs). The siege-
// breaker, the heaviest of the line: black steel grown a tenth and half as broad again, a great gorget and great
// pauldrons, a moss surcoat skirt, a barrel great helm with two short bull's horns of bone curling forward off its crown
// and the oath-light in its slit. His war hammer is as long as a man is tall: a squared head with a flared face and a
// beak behind, langets down the haft, a rondel over the fist. He leans on it head down at your feet, heaves it high
// behind him and brings it down on the flags so the floor carries the blow to you. Timing, boxes and events are the old
// clips' to the tick (src/foes/knights.js reads them).
import { plateRig, collapse, fanOf, FG, LE, WD, f, add, perp, clamp, ribbon, local, bar, blend, L2 } from './_plate.mjs';

const BK = FG.black, MS = FG.moss, HN = FG.porcelain, K = 1.1;
// ---- the great helm: 0-6 black steel, k the slit and the breaths, e E c the oath-light, p q r s t the horns (bone, dark
// to light); the near horn in front of the crown, the far one a step behind it and a tone down
const HELM = { at: [7, 18], mt: [7, 5], shear: 0.16, pal: { p: HN[1], q: HN[2], r: HN[3], s: HN[4], t: HN[5] }, g: [
  '............st..',
  '.......pq.rst...',
  '.....pq..qrs....',
  '....pq..qrs.....',
  '....pq..qrs.....',
  '...1pp33qrr45...',
  '..122334445556..',
  '.1122334445556..',
  '.1122334445556..',
  '.1122334444556..',
  '.11223kkkkeEek..',
  '.1122334444c56..',
  '.1122334444556..',
  '.112233444k5k6..',
  '.112233444k5k6..',
  '.1122334444556..',
  '.1122334444455..',
  '..11223333344...',
  '..0112222222211.'] };
// sabatons cut for his foot: broad, heavy, a deep instep
const SAB = {
  flat: { at: [2, 2], g: ['.3443.......', '.2445511....', '.23445565...', '.2334455665.', '12334455566.'] },
  tip: { at: [2, 1], g: ['.343.......', '.24451.....', '.234451....', '.2344515...', '.123345565.', '...1234566.', '.....12345.'] },
  heel: { at: [2, 2], g: ['.343....56', '.24451.56.', '.2344565..', '.233445...', '.12334....'] },
};

// ---- the war hammer: fist to the middle of the head HL; the butt and its cap GB behind the near fist
const HL = 35, GB = 10, WLEN = HL;
function hammer(L, h, u, p) {
  const n = perp(u);   // lying or held, the face is on the same side of the haft (on the flags it lies face down)
  // the haft: dark ash lit along one side, bound in leather below the fists, a steel cap on the butt, langets up to the head
  bar(L, h, u, -GB, HL - 4, 1.2, (t, s) => {
    if (t < -GB + 1.4) return BK[s > 0 ? 5 : 3];                                                       // the butt cap
    if (t < -1) return LE[s > 0.4 ? 3 : s > -0.5 ? 2 : 1];                                           // the leather grip
    if (t > HL - 13 && Math.abs(s) > 0.5) return BK[s > 0 ? 5 : 2];                                  // langets
    return WD[s > 0.4 ? 3 : s > -0.5 ? 2 : 1];
  });
  // the rondel over the near fist: a steel disc edge-on
  bar(L, add(h, u, 2.2), u, 0, 1, 2.4, (t, s) => BK[t > 0.5 ? 2 : s > 1.2 ? 6 : s > -0.8 ? 4 : 2]);
  // the head, in its own space: a along the haft, b across it (+ the face, - the beak)
  const lu = u[0] * L2[0] + u[1] * L2[1], ln = n[0] * L2[0] + n[1] * L2[1], q0 = add(h, u, HL);
  local(L, q0, u, n, 15, (a, b) => {
    const blk = Math.abs(a) <= 4.6 && b >= -3 && b <= 4.8;                                      // the squared block
    const face = Math.abs(a) <= 5.5 && b > 4.8 && b <= 6.8;                                     // the face, flared
    const ac = (b + 3) * 0.22, bw = 3 * (1 - (-3 - b) / 6.6) + 0.25;                          // the beak, curving down
    const bk = b < -3 && b > -9.6 && Math.abs(a - ac) < bw;
    const tp = false;
    if (!blk && !face && !bk && !tp) return 0;
    const towA = (lu >= 0) === (a > 0), towB = (ln >= 0) === (b > 0.7);
    if (face) { if (b > 5.9) return BK[towA ? 6 : 5]; const e = Math.abs(a) > 4.6; return BK[e ? (towA ? 5 : 2) : ln >= 0 ? 4 : 3]; }
    if (tp) return BK[towB ? 5 : 2];
    if (bk) { const s = (a - ac) * (lu >= 0 ? 1 : -1); return BK[s > bw - 1 ? 5 : s < -bw + 0.9 ? 1 : 3]; }
    // banded light: the edges toward the light bright, the others dark, the body between
    const dA = lu >= 0 ? 4.6 - a : a + 4.6, dAo = lu >= 0 ? a + 4.6 : 4.6 - a, dB = ln >= 0 ? 4.8 - b : b + 3, dBo = ln >= 0 ? b + 3 : 4.8 - b;
    if (dA < 1 && dB < 2) return BK[6];
    if (dA < 1 || dB < 1) return BK[5];
    if (dAo < 1 || dBo < 1) return BK[1];
    if (dA < 2.4 || dB < 2.4) return BK[4];
    return BK[3];
  });
}

const R = plateRig({
  M: BK, k: K, wide: 1.3, chest: 1.06, armW: 1.04, rim: 5, helm: HELM, sab: SAB, pauldron: 1.0, farPauldron: 0.92, neck: 0.4,
  shN: -0.2, shF: 2.2,
  stand: { hip: [0, 33], lean: 4, curl: 2, anT: [14, 35], w: 26, both: -6, fn: [7, 0, 0], ff: [-7, 0, 0] },
  wlen: WLEN,
  springs: { tb: ['hip', 0.07, 0.22, 1.4, 0.7] },
  weapon: hammer,
  // the great gorget: a standing collar of two broad lames over the top of the breastplate, each lit along its roll
  torso: ({ u, v, df, db }) => {
    if (u < 14.4) return undefined;
    if (u < 15.1 || (u > 16.5 && u < 17.1)) return BK[db < 1 ? 0 : 1];                 // the lines under each lame
    if (db < 1) return BK[1];
    if (df < 1) return BK[5];
    if (df < 2.6) return BK[u > 17 ? 6 : 5];
    return BK[v > 0 ? 4 : 3];
  },
  // the surcoat skirt: moss, front and back panels slit at the side, a dark hem; the back panel lags the hip
  back: (L, { T, g, p }) => skirtPanel(L, T, g, p, -1),
  skirt: (L, { T, g, p }) => skirtPanel(L, T, g, p, 1),
  skirtSep: MS[0], backSep: MS[0],
});
function skirtPanel(L, T, g, p, side) {
  const sw = clamp(p.tb || 0, -6, 9), a = g.at(2.6, side > 0 ? 2 : -2.6), ln = 12.5 * K, lag = side > 0 ? 0.8 : 1.1;
  const b = add(a, [side * 0.6 - sw * lag, ln]), m = add(a, [side * 0.8 - sw * lag * 0.35, ln * 0.5]);
  ribbon(L, [T(a), T(m), T(b)], side > 0 ? [7.4, 8, 8.8] : [7, 7.8, 8.6], (s, uu) => {
    if (uu > ln - 1.5) return MS[s < -0.3 ? 0 : 1];                         // the hem, turned under
    if (side < 0) return MS[s > 0.5 ? 2 : 1];
    if (s > 0.6) return MS[3];
    if (s < -0.55) return MS[1];
    if (Math.abs(s - 0.1) < 0.17 && uu > 3) return MS[1];                // a fold down the front
    return MS[2];
  }, { flat: true });
}
const { P, solve, tipOf, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
// the head's path: the outer band of the sector it swept about the fists, as broad as the head and haft-end it carried
// (a blunt weapon leaves no blade's fan from the fist)
const band = (a, b, sweep, r0) => fanOf(solve(b).armN.hand, tipOf(a, HL + 6), tipOf(b, HL + 6), 1, sweep, r0);

function anims() {
  // idle: he leans on the hammer, its head on the flags before his front foot, both fists on the haft at his belt. Only the
  // breath in the plate, the helm and the light in the slit move
  const idle = { loop: true, frames: [f(17, P({})), f(17, P({ hy: -1, eye: 1 })), f(17, P({ hip: [0, 32.5], hy: -1, ht: 3, eye: 1 })), f(17, P({ hip: [0, 32.5], ht: 3 }))] };
  // walk: a heavy tread, long on the planted leg; the hammer carried before him with its head a hand off the floor, the
  // shoulders rolling over each step and the skirt a beat behind
  const bob = [0, -1, -1, 0, 0, -1, -1, 0], durs = [9, 8, 7, 8, 9, 8, 7, 8], W = { adv: 2, x0: 7, lift: [2.6, 4.4, 2.2] };
  const roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const plant = (i) => { const j = i % 8, q = stepFoot(j, W); return j < 4 ? [W.x0 - Math.round(W.adv * j), q[1], q[2]] : j === 4 ? [q[0] + 2, q[1], q[2]] : q; };
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(durs[i], P({ hip: [0, 33 + bob[i]], lean: 6 + roll[i] * 2, tw: roll[i], fn: plant(i), ff: plant(i + 4), anT: [14 + roll[i] * 1.5, 38 + bob[(i + 7) % 8]], w: 24, both: -6, ht: i % 4 === 0 ? 3 : 0 }), { adv: 2 })) };
  // the pound: the head heaved up off the floor; hung high behind his horns with his body coiled under it (the tell); over
  // the top in one stroke; down on the flags in front of him, his weight following it; held there; then up again
  const p0 = P({ hip: [-1, 33], lean: -2, anT: [12, 50], w: 140, both: -6, ht: -2 });
  const p1 = P({ hip: [-3, 32], lean: -12, curl: -8, tw: -0.6, anT: [-11, 56], w: 226, both: -6, fn: [8, 2, -12], ff: [-9, 0, 0], ht: -8, eye: 1 });
  const p2 = P({ hip: [1, 33], lean: 4, tw: 0.2, anT: [12, 64], w: 162, both: -6, fn: [11, 2, -6], ff: [-9, 0, 10] });
  const p3 = P({ hip: [4, 26], lean: 30, curl: 10, tw: 0.9, anT: [30, 22], w: 63, both: -6, fn: [12, 0, 0], ff: [-10, 1.5, 22], ht: 6 });
  const p4 = P({ hip: [4, 25.5], lean: 31, curl: 11, tw: 0.9, anT: [30, 21], w: 63, both: -6, fn: [12, 0, 0], ff: [-10, 1.5, 22], ht: 10 });
  const p5 = P({ hip: [2, 30], lean: 14, curl: 4, tw: 0.4, anT: [22, 30], w: 45, both: -6, fn: [9, 0, 0], ff: [-8, 0.5, 8], ht: 4 });
  const p6 = { ...mix(p5, GUARD, 0.6), w: 26, both: -6 };
  const pound = { loop: false, frames: [
    f(8, p0), f(20, p1),
    f(3, { ...p2, smear: band(p1, p2, 0.8, 0.8) }, { hit: [-23, -105, 64, 56] }),
    f(4, { ...p3, smear: band(p2, p3, 1.1, 0.8) }, { hit: [19, -81, 50, 69], ev: 'quake', pt: [63, -18] }),
    f(18, p4), f(12, p5), f(8, p6),
  ] };
  // hurt: the blow rocks the whole mass of him back, the helm snapped up, the hammer's head dragged a pace over the flags
  const hurt = { loop: false, frames: [
    f(4, P({ hip: [-3, 33], lean: -9, curl: -5, anT: [12, 40], w: 12, ht: -14, fn: [7, 2, -12] })),
    f(8, P({ hip: [-1, 33], lean: 1, curl: 1, anT: [14, 36], w: 26, ht: -4 })),
  ] };
  // death: he leans on the hammer like a crutch, its head on the flags and his fists on its butt (the haft upright, so the
  // fists stay at its top however low he sinks); its head skids out, it tips and he comes down face first across its
  // haft; the helm is knocked off over the head and rolls onto one horn
  const open = { wn: null, hn: 'open', hf: 'open' };
  const crutch = (o) => P({ w: 0, both: -6, ...o });
  const flat = { ...open, floorW: [3, 1.5, 90], floorBack: 1 };
  const death = collapse({
    reel: P({ hip: [-3, 33], lean: -10, curl: -6, anT: [12, 41], w: 10, ht: -12, fn: [7, 2.5, -16] }),
    stagger: crutch({ hip: [-2, 32], lean: 14, curl: 8, anT: [12, 40], fn: [6, 0, 0], ff: [-9, 0, 0], ht: 10, eye: 2 }),
    buckle: crutch({ hip: [-2, 27], lean: 22, curl: 8, anT: [12, 40], fn: [8, 0, 0], ff: [-11, 1, 18], ht: 16, eye: 2 }),
    kneel: crutch({ hip: [-3, 21], lean: 26, curl: 10, anT: [11, 40], fn: [9, 0, 0], ff: [-14, 1, 40], ht: 22, eye: 3 }),
    sink: [
      P({ ...open, floorW: [0, 21, 63], floorBack: 1, hip: [-2, 17], lean: 56, curl: 10, an: [80, 10], af: [90, 10], fn: [8, 0, 0], ff: [-15, 0.5, 60] }),
      P({ ...flat, hip: [-3, 11], lean: 72, curl: 6, an: [98, 4], af: [104, 4], fn: [0, 0.2, 70], ff: [-18, 0.2, 76] }),
    ],
    heap: P({ ...flat, hip: [-5, 7], lean: 86, curl: 2, an: [96, 2], af: [102, 2], fn: [-33, 0.2, 82], ff: [-37, 0.2, 82], eye: 4 }),
    helm: [[26, 24, 'nod'], [40, 12, 'air'], [50, 4, 'side'], [53, 3, 'side'], [54, 3, 'side']], wisp: [12, 28], pts: [[16, -16], [35, -13]],
  });
  return { idle, walk, pound, hurt, death };
}
export const kind = () => R.kindOf(anims);
export const rig = R;
