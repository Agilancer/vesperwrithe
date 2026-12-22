// The Great Knight (kind `greatknight`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs). A head taller
// than a man and half as broad again, in black steel edged with gilt: an armet with a beaked visor and a blood-red
// plume, great pauldrons, a wine cloth hanging from the belt, and a sword as long as he is tall that he rests point
// down between his feet. Every bone is the hero's grown by a sixth; the helm, the sabatons and the sword are drawn at
// that size, not enlarged. Timing, root motion, boxes and events are the old clips' to the tick.
import { armiger, TONES as AT } from './_armiger.mjs';
import { plateRig, collapse, fanOf, FG, GD, LE, WD, O, VOID, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, bar, px, blend, snapU, arcOf, litSide, unit } from './_plate.mjs';

const BK = FG.black, WN = FG.wine, PL = FG.plume, K = 1.16;
// ---- the armet: 0-6 black steel, g G the gilt comb and brow, k the sight and breaths, e E the oath-light
const ARMET = { at: [7, 15], mt: [5, 1], shear: 0.2, g: [
  '.....gGGGG......',
  '....123445G.....',
  '...11234455G6...',
  '..1122344556G6..',
  '..11223445566G..',
  '.112233445566G5.',
  '.11223344gGGGGG6',
  '.1122kkkkeEek666.',
  '.1122334455c666656',
  '.112233445k56k654',
  '.112233445k56k54.',
  '.01122334455554..',
  '.0112233445554...',
  '..01122334454....',
  '...0112233344....',
  '....01122333.....'] };
// sabatons cut for his foot
const SAB = {
  flat: { at: [2, 2], g: ['.3443.......', '.244551.....', '.23445565...', '.233445566..', '123344556665'] },
  tip: { at: [2, 1], g: ['.343.......', '.24451.....', '.234451....', '.2344515...', '.123345565.', '...1234566.', '.....12345.'] },
  heel: { at: [2, 2], g: ['.343....56', '.24451.56.', '.2344565..', '.233445...', '.12334....'] },
};

// ---- the great sword: a two-hand grip bound in dark leather, a gilt pear pommel, a long straight cross, a broad
// blade with a fuller two thirds of its length and one bright edge. The near fist is under the cross.
const BLADE = 48, GRIPL = 9, WLEN = BLADE + 3;
function greatsword(L, h, u, p) {
  const n = p.lying ? [u[1], -u[0]] : perp(u), lit = litSide(n);
  bar(L, h, u, -GRIPL, 2, 0.9, (t, s) => LE[s > 0 ? 3 : 2]);
  const pm = add(h, u, -GRIPL - 1.2); local(L, pm, u, n, 3, (a, b) => (Math.abs(a) < 1.6 && Math.abs(b) < 1.6 - Math.max(0, a) * 0.5 ? GD[b * lit > 0.2 ? 4 : a < -0.6 ? 1 : 2] : 0));
  bar(L, add(h, u, 2.6), u, 0, 1, 5.6, (t, s) => GD[Math.abs(s) > 4.6 ? 4 : s > 1 ? 3 : s > -1.4 ? 4 : 2]);
  // the blade: two bevels meeting on a ridge (the lit flat, the dark flat), one bright edge, drawn in to a point
  bar(L, add(h, u, 3.6), u, 0, BLADE, 2.4, (t, s) => {
    const hw = t < BLADE - 9 ? 2.4 : 2.4 * (BLADE - t) / 9 + 0.35; if (Math.abs(s) > hw) return 0;
    if (s > hw - 0.9) return BK[6];
    if (s < -hw + 0.8 && t < BLADE - 6) return BK[2];
    return s > 0 ? BK[5] : BK[3];
  });
}

// ---- his harness (tools/art/foes/_armiger.mjs: every field is listed in the comment above armiger() there; the
// simulated cloth is tools/art/foes/_drape.mjs). The helm is pixelled by hand: 0-6 the metal dark to light, g h i j the
// trim, k the dark inside, c e E the oath-light, a-f cloth; `at` the top of the neck, `mt` where a crest roots.
const ARMS = { id: 'greatknight', drop: ['crest', 'skirt'], Z: 1.36, M: AT.FG.black, legLift: 1, trim: AT.ENV.gold, cloth: AT.PH.violet, hf: 3, chest: 1.08, pauld: { k: 'haute', s: 1.08 },
  cape: { ramp: AT.PH.violet, len: 47, w: 18, n: 9 }, tabard: { ramp: AT.PH.violet, len: 16, w: 8, hem: AT.ENV.gold },
  helmGrid: { at: [7, 15], mt: [4, 3], g: [
    'i..............i..',
    'hi............hi..',
    'ghi....44....ghi..',
    '.ghi.345554.ghh...',
    '..gh34556665hg....',
    '..33445566665g....',
    '.233445566666554..',
    '.233445ggggghhi5..',
    '.2234kkkkkkceEek6.',
    '.12234455556666655',
    '.1223344k5k5k6654.',
    '.11223344555554...',
    '..112233ghhhii....',
    '..11223344554.....',
    '...112233443......',
    '....1122333.......'] } };
const R = plateRig({
  M: BK, k: K, wide: 1.34, rim: 5, helm: ARMET, sab: SAB, trim: GD, pauldron: 1.12, pauldronTrim: GD,
  stand: { hip: [0, 36], lean: 3, curl: 1, anT: [13, 53], w: 0, both: -6, fn: [7, 0, 0], ff: [-6, 0, 0] },
  wlen: WLEN,
  springs: { ml: ['neck', 0.06, 0.22, 1.0, 0.8], tb: ['hip', 0.08, 0.2, 1.4, 0.6] },
  weapon: greatsword,
  // the plume: a long fall of dyed horsehair from the comb, lagging the head and whipping over when he strikes
  crest: (L, { head, T, p }) => plume(L, T, head.mt, p.ml || 0),
  crestSep: PL[0],
  // knocked loose, the helm keeps its plume, crushed under it along the floor
  looseCrest: (L, { at, hh }) => {
    const y = at[1] + hh.g.length - 1, x = at[0];
    ribbon(L, [[x + 2, y - 4], [x - 4, y - 1.5], [x - 10, y - 0.5]], [3.4, 4, 2.4], (s) => PL[s < -0.2 ? 3 : s > 0.4 ? 1 : 2], { flat: true });
  },
  // the cloth at his belt: wine, a gilt hem, hanging between the thighs
  skirt: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -6, 9), a = g.at(2.4, 1.4), ln = 10, b = add(a, [0.5 - sw * 0.8, ln]), m = add(a, [0.4 - sw * 0.25, ln * 0.5]);
    ribbon(L, [T(a), T(m), T(b)], [6.4, 7, 7.6], (s, u) => {
      if (u > ln - 1.4) return GD[s < -0.2 ? 3 : 2];
      if (s > 0.6) return WN[1];
      if (s < -0.66) return WN[3];
      if (Math.abs(s - 0.1) < 0.16 && u > 3) return WN[1];
      return WN[2];
    }, { flat: true });
  },
  skirtSep: WN[0],
  ...armiger(ARMS),
});
function plume(L, T, q0, ml) {
  const sw = clamp(ml, -8, 14), n = 5, ln = 19, pts = [q0]; let q = q0;
  for (let i = 0; i < n; i++) { q = add(q, dir(-clamp(150 - i * 34 + sw * (1 + i * 0.5), 12, 172)), ln / n); pts.push(q); }
  ribbon(L, pts.map(T), [3, 5.4, 6, 5.2, 4, 2], (s, u) => {
    if (u > ln - 1.4 && Math.abs(s) > 0.3) return 0;
    if (s > 0.55) return PL[1];
    if (s < -0.5) return PL[u > 3 && u < ln - 4 ? 4 : 3];
    if (Math.abs(s - 0.05) < 0.16 && u > 4) return PL[1];
    return PL[s < 0 ? 3 : 2];
  }, { flat: true });
}
const { P, solve, tipOf, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
const fan = (a, b, d = 1, sweep = 1.7) => fanOf(solve(b).armN.hand, tipOf(a), tipOf(b), d, sweep);

function anims() {
  // idle: a sentinel, both fists on the grip at his breast and the point on the flags between his feet. Only the helm,
  // the plume and the light in the sight move
  const idle = { loop: true, frames: [f(18, P({})), f(18, P({ hy: -1, eye: 1 })), f(18, P({ hy: -1, ht: 3, eye: 1 })), f(18, P({ ht: 3 }))] };
  // walk: he lifts the point a hand off the floor and comes on behind it, the blade held low and out at you: long on
  // the planted leg, quick through the pass, the shoulders rolling over each step and the plume a beat behind
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], durs = [10, 8, 7, 8, 10, 8, 7, 8], W = { adv: 2.25, x0: 7, lift: [3, 5, 2.6] };
  const roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1], pl = [5, 2, 0, -1, 5, 2, 0, -1];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(durs[i], P({ hip: [0, 36 + bob[i]], lean: 6 + roll[i] * 3, tw: roll[i], fn: stepFoot(i, W), ff: stepFoot(i + 4, W), anT: [10 + roll[i] * 2, 34 + bob[(i + 7) % 8]], w: 56, both: -6, ml: pl[i], ht: i % 4 === 0 ? 4 : 0 }), { adv: 2.25 })) };
  // the cleave: the sword is heaved up off the floor and hung back over his helm, the plume thrown forward; it comes
  // over the top in one stroke as he steps in, level at your chest at the end of his arms, and buries its point in
  // the floor in front of him
  const c0 = P({ hip: [-1, 36], lean: 0, anT: [10, 52], w: 150, both: -6, ht: -2 });
  const c1 = P({ hip: [-3, 35], lean: -8, curl: -5, tw: -0.6, anT: [-3, 62], w: 222, both: -6, fn: [8, 2, -12], ff: [-8, 0, 0], ht: -8, eye: 1 });
  const c2 = P({ hip: [0, 36], lean: 2, tw: 0.2, anT: [5, 64], w: 172, both: -6, fn: [10, 2.5, -6], ff: [-8, 0, 8] });
  const c3 = P({ hip: [2, 34], lean: 12, curl: 4, tw: 0.8, anT: [23, 50], w: 90, both: -6, fn: [10, 0, 0], ff: [-12, 1.5, 18], ht: 2 });
  const c4 = P({ hip: [2, 31], lean: 18, curl: 8, tw: 1, anT: [20, 31], w: 56, both: -6, fn: [10, 0, 0], ff: [-13, 2, 26], ht: 8 });
  const c5 = P({ hip: [1, 33], lean: 12, curl: 5, tw: 0.5, anT: [17, 36], w: 45, both: -6, fn: [10, 0, 0], ff: [-10, 1, 12], ht: 4 });
  const c6 = { ...mix(c5, GUARD, 0.6), w: 14, both: -6, fn: [8, 0, 0], ff: [-7, 0, 0] };
  const cleave = { loop: false, frames: [
    f(8, c0), f(18, c1),
    f(3, { ...c2, smear: fan(c1, c2, 1, 1.1) }, { adv: 4, hit: [-40, -117, 69, 53] }),
    // (the blow LANDS on this frame: the point is in the flags and the box runs from the top of the stroke to the
    // floor in front of him, where a man stands; it used to stop at the level blade and pass over his head)
    f(3, { ...c4, ht: 4, smear: fan(c2, c4, 1, 1.9) }, { hit: [12, -104, 56, 104], ev: 'thud', pt: [61, -1] }),
    f(14, c4), f(10, c5), f(10, c6),
  ] };
  // the rising cut: he turns his shoulder to you and lets the blade trail low behind him, then tears it up through
  // where you stand to the full height of his arms, and stands there a moment before it comes down to rest
  const r0 = P({ hip: [-1, 35], lean: 6, anT: [6, 40], w: 0, both: -6, ht: 2 });
  const r1 = P({ hip: [-3, 32], lean: 12, curl: 4, tw: -1, anT: [-4, 36], w: -63, both: -6, wBack: 1, fn: [8, 0, 0], ff: [-9, 0, 0], ht: 6, eye: 1 });
  const r2 = P({ hip: [1, 33], lean: 8, curl: 0, tw: 0.4, anT: [13, 42], w: 117, both: -6, fn: [10, 1.5, -8], ff: [-9, 0, 10] });
  const r3 = P({ hip: [2, 36], lean: -2, curl: -4, tw: 0.8, anT: [9, 66], w: 166, both: -6, fn: [10, 0, 0], ff: [-9, 2, 20], ht: -8 });
  const r4 = P({ hip: [1, 36], lean: -4, curl: -5, tw: 0.6, anT: [7, 65], w: 184, both: -6, fn: [9, 0, 0], ff: [-8, 1, 10], ht: -10 });
  const r5 = P({ hip: [0, 36], lean: 0, anT: [10, 58], w: 150, both: -6, fn: [8, 0, 0], ff: [-7, 0, 0], ht: -2 });
  const r6 = { ...mix(r5, GUARD, 0.6), w: 14, both: -6 };
  const rise = { loop: false, frames: [
    f(8, r0), f(14, r1),
    f(3, { ...r2, smear: fan(r1, r2, -1, 2.9) }, { hit: [-36, -88, 95, 69] }),
    f(3, { ...r3, smear: fan(r2, r3, -1, 0.85) }, { hit: [-3, -119, 56, 49] }),
    f(14, r4), f(12, r5), f(8, r6),
  ] };
  // winded: after a blow he leans on the sword, its point planted a pace in front of him, and the plate heaves: the
  // shoulders rise on a breath and settle, the helm nods; then the point is lifted off the flags, slowly, to the carry
  // (the drill plays it after the cleave and the rising cut: open, and alive, not a statue)
  const k0 = P({ hip: [1, 34], lean: 14, curl: 6, anT: [18, 48], w: 20, both: -6, fn: [8, 0, 0], ff: [-7, 0, 0], ht: 8 });
  const k1 = P({ hip: [1, 35], lean: 10, curl: 2, tw: -0.2, anT: [18, 50], w: 20, both: -6, fn: [8, 0, 0], ff: [-7, 0, 0], ht: 2, hy: 1, eye: 1 });
  const k2 = P({ hip: [1, 34], lean: 15, curl: 7, anT: [18, 47], w: 20, both: -6, fn: [8, 0, 0], ff: [-7, 0, 0], ht: 10 });
  const k3 = P({ hip: [0, 35], lean: 9, curl: 3, anT: [15, 44], w: 45, both: -6, fn: [8, 0, 0], ff: [-7, 0, 0], ht: 2 });
  const k4 = P({ hip: [0, 36], lean: 6, curl: 1, anT: [11, 37], w: 56, both: -6, fn: [7, 0, 0], ff: [-6, 0, 0], ht: 0, eye: 1 });
  const winded = { loop: false, frames: [f(12, k0), f(10, k1), f(10, k2), f(9, k1), f(10, k3), f(8, k4)] };
  // hurt: the blow rocks him: chest driven back, the helm snapped up, the point scraping a pace along the floor
  const hurt = { loop: false, frames: [
    f(4, P({ hip: [-3, 36], lean: -10, curl: -6, anT: [8, 54], w: 14, ht: -14, fn: [7, 2, -12] })),
    f(8, P({ hip: [-2, 36], lean: -3, curl: -2, anT: [11, 53], w: 4, ht: -5 })),
  ] };
  // death: he leans on the sword; it goes out from under him and he comes down like a felled tree, full length on the
  // flags; the helm is thrown clear with its plume, the light climbs out of the gorget
  const open = { wn: null, hn: 'open', hf: 'open' };
  const down = { ...open, floorW: [68, 2.5, 270], floorBack: 1 };
  const kneel = P({ ...down, hip: [-2, 26], lean: 30, curl: 6, an: [60, 20], af: [70, 20], fn: [9, 0, 0], ff: [-12, 1, 30], ht: 10, eye: 3 });
  const s0 = P({ ...down, hip: [-2, 20], lean: 50, curl: 6, an: [80, 10], af: [90, 10], fn: [8, 0, 0], ff: [-14, 0.5, 50] });
  const s1 = P({ ...down, hip: [-3, 13], lean: 68, curl: 4, an: [96, 6], af: [104, 6], fn: [2, 0.2, 70], ff: [-18, 0.2, 70] });
  const heap = P({ ...down, hip: [-5, 8], lean: 84, curl: 2, an: [92, 4], af: [98, 4], fn: [-34, 0.2, 80], ff: [-38, 0.2, 80], eye: 4 });
  const death = collapse({
    reel: P({ hip: [-3, 36], lean: -10, curl: -7, anT: [9, 55], w: 14, ht: -12, fn: [7, 2.5, -16] }),
    stagger: P({ hip: [-3, 35], lean: 6, curl: 6, anT: [14, 50], w: 0, ht: 8, fn: [5, 0, 0], ff: [-9, 0, 0], eye: 2 }),
    buckle: P({ hip: [-2, 31], lean: 16, curl: 8, anT: [24, 40], w: 14, fn: [9, 0, 0], ff: [-10, 1, 14], ht: 12, eye: 2 }),
    kneel, sink: [s0, s1], heap,
    helm: [[26, 26, 'nod'], [36, 12, 'air'], [44, 4, 'rest'], [47, 5, 'rest'], [48, 4, 'rest']], wisp: [12, 30], pts: [[19, -18], [40, -14]],
  });
  return { idle, walk, cleave, rise, winded, hurt, death };
}
export const kind = () => R.kindOf(anims);
export const rig = R;
