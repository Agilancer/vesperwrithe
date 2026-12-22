// The Halberdier (kind `halberdier`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs). A bascinet drawn
// up to a point with a hounskull visor and a mail aventail over the shoulders, a moss brigandine studded with gilt
// rivets, mail at the arms and the hips, plate from the knees down. The halberd is carried at the port, the lead hand
// high on the shaft; he fights from the back foot and puts his whole weight down the pole. Timing, root motion and
// the boxes his blows hurt in are the old clips' to the tick (src/foes/knights.js reads them).
import { armiger, TONES as AT } from './_armiger.mjs';
import { plateRig, collapse, fanOf, FG, GD, LE, WD, O, VOID, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, bar, px, blend, snapU, arcOf, litSide, unit } from './_plate.mjs';

const S = FG.steel, S0 = S, MS = FG.moss;
// ---- the bascinet: 0-6 steel, k the sight and the breaths, e E the oath-light, m M n the aventail's rows of links
const BASCINET = { at: [6, 11], mt: [5, 0], shear: 0.09, pal: { m: S[2], M: S[3], n: S[1] }, g: [
  '.....2334.......',
  '....123445......',
  '...11234556.....',
  '..1122344566....',
  '..11223445554...',
  '..1122kkkeEek55.',
  '..112233445c5565',
  '..11223344k5665.',
  '..n1223344k55...',
  '.nmm1223344mm...',
  'nMMMMM12233MMM..',
  'nmmmmmmmmmmmmm..',
  '.nMMMMMMMMMMMM..',
  '..nm.mm.mm.mm...'] };

// ---- the halberd, as long as he is tall and a third again: an ash shaft shod with a steel butt, langets down from the
// socket, one crescent blade on the edge side, a hooked fluke behind it and a long four-sided spike. GRIP px of shaft
// lie behind the near fist.
const GRIP = 34, HEAD = 36, TIP = 47;
function halberd(L, h, u, p) {
  const n = p.lying ? [u[1], -u[0]] : perp(u), lit = litSide(n), S = p.spent ? [S0[0], S0[1], S0[1], S0[2], S0[2], S0[3], S0[4]] : S0;
  bar(L, h, u, -GRIP, HEAD + 1, 0.9, (t, s) => (t < -GRIP + 2 ? S[s > 0 ? 4 : 2] : t > HEAD - 8 ? S[s > 0 ? 4 : 2] : s > 0 ? WD[5] : WD[3]));
  const c = add(h, u, HEAD + 1);
  local(L, c, u, n, 14, (a, b) => {
    // the spike
    if (a > 0 && a <= TIP - HEAD - 0.4 && Math.abs(b) < 1.6 - a * 0.13) return S[b * lit > 0 ? 6 : 4];
    // the blade: a crescent on a short neck, its horns sweeping past the socket above and below
    if (b > 0.8) {
      const r = Math.hypot(a + 2.5, b);
      if (r < 9.6 && (b > 3.2 || Math.abs(a + 2.5) < 2.4) && Math.abs(a + 2.5) < 7.6) {
        if (r > 8.4) return S[6];
        if (r > 7.2) return S[5];
        return S[a > -1 ? 4 : a < -5 ? 2 : 3];
      }
    }
    // the fluke: a hook curving back and down behind the shaft
    if (b < -0.8 && b > -6.2 && a > -4.4 && a < 0.8) { const m = -0.6 - (b + 0.8) * (b + 0.8) * 0.09; if (Math.abs(a - m) < 1.25 + b * 0.16) return S[a > m ? 4 : 2]; }
    return 0;
  });
}

// ---- his harness (tools/art/foes/_armiger.mjs: every field is listed in the comment above armiger() there; the
// simulated cloth is tools/art/foes/_drape.mjs). The helm is pixelled by hand: 0-6 the metal dark to light, g h i j the
// trim, k the dark inside, c e E the oath-light, a-f cloth; `at` the top of the neck, `mt` where a crest roots.
const ARMS = { id: 'halberdier', drop: ['skirt'], Z: 1.24, M: AT.FG.steel, trim: AT.FG.brass, cloth: AT.FG.moss, hf: 3, pauld: { k: 'lames', s: 0.9 }, coat: { k: 'brig', ramp: AT.FG.moss }, mailArm: true,
  tabard: { ramp: AT.FG.moss, len: 12, w: 9, hem: AT.FG.brass }, tail: { ramp: AT.FG.moss, len: 15, w: 10 },
  helmGrid: { at: [7, 11], mt: [8, 0], g: [
    '.......455........',
    '.....34556654.....',
    '....3445666654....',
    '...334455666554...',
    '..2334455666655...',
    '..23344ggggghhi...',
    '.22334kkkkkceEek5.',
    '.2233445555666655.',
    '.12233445k5k5k566.',
    '.122334445555555..',
    '..12233444555.....',
    '..1122332233221...',
    '.112233223322331..',
    '.2211332211332211.',
    '11223311223311221.'] } };
const R = plateRig({
  shN: -1.2, shF: 1, pauldron: 0.9, farPauldron: 0.9, chest: 1.12, neck: 1.6,
  M: S, helm: BASCINET, mail: S,
  stand: { hip: [0, 32], lean: 2, curl: 0, anT: [9, 34], w: 180, both: 11, fn: [5, 0, 0], ff: [-5, 0, 0] },
  wlen: TIP,
  springs: { tb: ['hip', 0.09, 0.2, 1.3, 0.6] },
  weapon: halberd,
  // the brigandine: moss cloth over small plates, the gilt rivets that hold them in pairs; its skirt below the belt
  torso: ({ u, v, df, db, bl }) => {
    if (u < bl - 0.8) return 0;
    if (u < bl + 0.9 || u > 16.3) return undefined;
    if (u > 15.5) return LE[v > 1 ? 3 : 2];                                    // the bound neck of it
    if (db < 1) return MS[1];
    if ((u % 4.2) < 1.9 && ((v + 20) % 4.2) < 1.9 && df > 1.4 && db > 2 && u > 6 && u < 15) return GD[v > 1 ? 4 : 3];
    if (v < -2.4) return MS[2];
    if (df < 1) return MS[3];
    if (df < 2.6 && u > 9.8) return MS[4];
    return MS[v > 0.8 ? 3 : 2];
  },
  // the brigandine's skirt: the same studded moss to the middle of the thigh, split at the side, a beat behind the hips
  skirt: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -5, 7), a = g.at(2, -0.2), ln = 10.5, b = add(a, [-sw * 0.5, ln]);
    ribbon(L, [T(a), T(b)], [10.4, 13], (s, u) => {
      if (u > ln - 2.2 && Math.abs(s - 0.1) < (u - (ln - 2.2)) * 0.1) return 0;      // the split
      if (u > ln - 1.2) return MS[1];
      if (s > 0.7) return MS[1];
      if ((u % 4.2) > 1.2 && (u % 4.2) < 3.1 && (((s + 2) * 6.2) % 4.2) < 1.9 && s < 0.5 && s > -0.75 && u < ln - 2) return GD[s < -0.1 ? 4 : 3];
      if (s > 0.25) return MS[2];
      return MS[s < -0.62 ? 4 : 3];
    }, { flat: true });
  },
  skirtSep: MS[0],
  ...armiger(ARMS),
});
const { P, solve, tipOf, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
const smearOf = (a, b, w, from, d = 1) => arcOf(solve(b).shN, tipOf(a), tipOf(b), w, from, d);

function anims() {
  // idle: a sentry. The butt is grounded by his lead foot and the pole stands dead upright in both fists, the blade
  // clear above his helm; only the plate settles and lifts
  const idle = { loop: true, frames: [f(15, P({})), f(13, P({ hy: -1, eye: 1 })), f(15, P({ hy: -1, eye: 1, both: 10 })), f(13, P({ both: 10 }))] };
  // walk: the pole is lifted off the flags and carried upright, rising and falling a beat behind his step
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], W = { adv: 2.25, x0: 6 };
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(6, P({ hip: [0, 32 + bob[i]], lean: 4, tw: [0.2, 0.3, 0.2, 0, -0.2, -0.3, -0.2, 0][i], fn: stepFoot(i, W), ff: stepFoot(i + 4, W), anT: [9 + (i % 4 === 0 ? 1 : 0), 38 + bob[(i + 7) % 8]] }), { adv: 2.25 })) };
  // the thrust: he sits back on the rear leg with the pole cocked back over his hip, its spike raised at your face and
  // his helm sunk behind the lead shoulder; then the back leg drives and both arms punch it level to full stretch
  const t0 = P({ hip: [-1, 31], lean: 4, anT: [2, 36], w: 135, both: 12, ht: 2 });
  const t1 = P({ hip: [-5, 28], lean: -4, curl: 4, tw: -0.8, anT: [-12, 35], w: 108, both: 13, fn: [6, 0, 0], ff: [-10, 0, 0], ht: 10, hy: -1, eye: 1 });
  const t2 = P({ hip: [3, 29], lean: 12, curl: 2, tw: 0.8, anT: [11, 37], w: 90, both: 8, fn: [11, 0, 0], ff: [-9, 1.5, 18] });
  const t3 = P({ hip: [1, 28], lean: 14, curl: 3, tw: 1, anT: [17, 38], w: 90, both: 6, fn: [7, 0, 0], ff: [-13, 2, 26], ht: -4 });
  const t4 = P({ hip: [0, 29], lean: 10, curl: 2, tw: 0.4, anT: [9, 37], w: 98, both: 10, fn: [7, 0, 0], ff: [-11, 1, 10] });
  const t5 = P({ hip: [0, 31], lean: 4, anT: [8, 35], w: 160, both: 11, fn: [6, 0, 0], ff: [-7, 0, 0] });
  const thrust = { loop: false, frames: [
    f(6, t0), f(12, t1),
    f(2, { ...t2, streak: { at: tipOf(t2), u: [1, 0], len: 30 } }, { adv: 4, hit: [-1, -44, 59, 15] }),
    f(9, t3, { hit: [3, -46, 61, 14] }), f(8, t4), f(8, t5),
  ] };
  // the long lunge (thrustLong, the second of his two): he sits right down on the back leg, the pole drawn back past his
  // hip and the helm sunk behind the shoulder (held under the glint), then throws the whole body after the point: the
  // front foot a long stride out, the knee over it, the back leg straight, both arms at full stretch and the spike a
  // body's length past his own reach; he hangs there overreached, and draws the front foot back
  const l0 = P({ hip: [-6, 26], lean: -6, curl: 4, tw: -1, anT: [-14, 33], w: 100, both: 13, fn: [7, 0, 0], ff: [-11, 0, 0], ht: 12, hy: -1, eye: 1 });
  const l1 = P({ hip: [4, 27], lean: 14, curl: 2, tw: 0.8, anT: [15, 35], w: 90, both: 8, fn: [13, 0, 0], ff: [-10, 1.5, 20] });
  const l2 = P({ hip: [9, 23], lean: 24, curl: 4, tw: 1.1, anT: [25, 32], w: 90, both: 5, fn: [19, 0, 0], ff: [-13, 2, 32], ht: -6 });
  const l3 = P({ hip: [8, 23], lean: 22, curl: 5, tw: 1, anT: [23, 31], w: 92, both: 6, fn: [19, 0, 0], ff: [-13, 2, 30], ht: -2 });
  const l4 = P({ hip: [3, 27], lean: 12, curl: 2, tw: 0.4, anT: [12, 34], w: 100, both: 10, fn: [12, 0, 0], ff: [-9, 1, 10] });
  const thrustLong = { loop: false, frames: R.reroot([
    f(5, t0), f(14, l0),
    f(2, { ...l1, streak: { at: tipOf(l1), u: [1, 0], len: 34 } }, { adv: 3, hit: [2, -42, 60, 15] }),
    f(9, l2, { hit: [12, -40, 66, 14] }), f(10, l3), f(8, l4, { adv: 4 }), f(8, t5, { adv: 2 }),
  ]) };
  // the sweep: he hoists the blade up and back over his helm, hangs there, and brings it over in a great arc to the
  // floor in front of him, the lead foot stamping as it falls; the blade lies spent on the flags while he drags it back
  const s0 = P({ hip: [-1, 32], lean: 0, anT: [3, 42], w: 180, both: 11, ht: -2 });
  const s1 = P({ hip: [-3, 31], lean: -8, curl: -5, tw: -0.6, anT: [-4, 50], w: 214, both: 10, fn: [6, 1.5, -12], ff: [-8, 0, 0], ht: -8, eye: 1 });
  const s2 = P({ hip: [0, 32], lean: 2, curl: 0, tw: 0.2, anT: [4, 51], w: 162, both: 9, fn: [8, 2, -6], ff: [-8, 0, 8] });
  const s3 = P({ hip: [2, 30], lean: 10, curl: 4, tw: 0.8, anT: [19, 49], w: 108, both: 7, fn: [10, 0, 0], ff: [-9, 1.5, 18], ht: 2 });
  const s4 = P({ spent: 1, hip: [2, 27], lean: 18, curl: 8, tw: 1, anT: [17, 27], w: 59, both: 9, fn: [10, 0, 0], ff: [-11, 2, 26], ht: 8 });
  const s5 = P({ hip: [1, 29], lean: 12, curl: 5, tw: 0.6, anT: [12, 30], w: 76, both: 10, fn: [10, 0, 0], ff: [-9, 1, 12], ht: 4 });
  const s6 = P({ hip: [0, 31], lean: 4, anT: [8, 35], w: 160, both: 11, fn: [6, 0, 0], ff: [-6, 0, 0] });
  const sweep = { loop: false, frames: [
    f(6, s0), f(14, s1),
    f(2, { ...s2, smear: fanOf(solve(s2).armN.hand, tipOf(s1), tipOf(s2), 1, 0.9, 0.6) }, { hit: [-22, -99, 59, 64] }),
    f(3, { ...s3, smear: fanOf(solve(s3).armN.hand, tipOf(s2), tipOf(s3), 1, 0.8, 0.6) }, { hit: [4, -84, 61, 49] }),
    f(10, s4), f(10, s5), f(8, s6),
  ] };
  // hurt: knocked upright, the pole thrown out in front of him; a step back to find his feet
  const u0 = P({ hip: [-3, 32], lean: -10, curl: -6, anT: [8, 36], w: 172, both: 10, ht: -10, fn: [6, 2, -16], ff: [-6, 0, 0] });
  const u1 = P({ hip: [-3, 31], lean: -3, curl: -2, anT: [8, 34], w: 176, both: 11, ht: -4, fn: [2, 0, 0], ff: [-8, 2, 18] });
  const hurt = { loop: false, frames: [f(3, u0), f(6, u1), f(6, { ...mix(u1, GUARD, 0.6), w: 180, fn: [4, 0, 0], ff: [-6, 0, 0] })] };
  // death: he hangs on the pole as it tips away from him, his knees go and it slides out of his hands along the floor;
  // the helm drops, rings off his knee and rolls; the light climbs out; he folds forward over his knees and lies flat
  const open = { wn: null, hn: 'open', hf: 'open' };
  const down = { ...open, floorW: [26, 2.5, 90], fn: [8, 0, 0], ff: [-10, 0.2, 60] };
  const kneel = P({ ...down, hip: [-2, 16], lean: 26, curl: 14, an: [30, 30], af: [40, 30], ht: 16, eye: 3 });
  const heap = P({ ...down, hip: [-7, 7], lean: 80, curl: 8, an: [89, 2], af: [92, 2], fn: [-9, 0.2, 80], ff: [-13, 0.2, 80], eye: 4 });
  const death = collapse({
    reel: { ...u0, lean: -13, curl: -8, ht: -12, fn: [6, 2.5, -16] },
    stagger: P({ hip: [-4, 30], lean: 4, curl: 4, anT: [8, 33], w: 150, both: 8, ht: 6, fn: [3, 0, 0], ff: [-9, 0, 0], eye: 2 }),
    buckle: P({ ...open, hip: [-1, 23], lean: 14, curl: 10, an: [40, 40], af: [50, 40], floorW: [24, 9, 108], fn: [8, 0, 0], ff: [-9, 2, 24], ht: 10, eye: 2 }),
    kneel,
    sink: [{ ...kneel, hip: [-3, 14], lean: 40, curl: 16 }, { ...kneel, hip: [-5, 10], lean: 60, curl: 14, an: [60, 16], af: [70, 14] }],
    heap, helm: [[15, 16, 'nod'], [24, 8, 'air'], [33, 3, 'rest'], [36, 4, 'rest'], [37, 3, 'rest']], wisp: [6, 24], pts: [[14, -14], [30, -11]],
  });
  return { idle, walk, thrust, thrustLong, sweep, hurt, death };
}
export const kind = () => R.kindOf(anims);
export const rig = R;
