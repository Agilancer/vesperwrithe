// The Axe Knight (kind `axeknight`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs). A sallet with a
// long tail and a bevor under it, the castle's wine tabard belted over the breastplate with the gilt bell on the chest,
// two throwing axes in the belt behind the hip and a third in the fist. He stands side-on with the axe low and loose,
// and throws from the feet: back onto the rear leg, then over the front one. Timing, release points and events are the
// old clips' to the tick (src/foes/knights.js reads them).
import { armiger, TONES as AT } from './_armiger.mjs';
import { scaled, scaleNow } from './_plate.mjs';
import { plateRig, collapse, FG, GD, LE, WD, O, VOID, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, bar, px, blend, snapU, arcOf, litSide, unit } from './_plate.mjs';

const S = FG.steel, WN = FG.wine;
// ---- the sallet: 0-6 steel, k the dark of the sight and of the gap over the bevor, e E the oath-light, g G gilt rivets
const SALLET = { at: [6, 11], mt: [3, 3], g: [
  '....2334455...',
  '..122344566...',
  '.11223445566..',
  '.112g33445554.',
  '.1122kkkeEek5.',
  '11223344c4554.',
  '0gGgGgGgGgGg54',
  '001122kkkkkk..',
  '.00.1kk23445..',
  '....122334554.',
  '....12233454..',
  '.....112233...'] };

// ---- the throwing axe: a short haft with a swell at the butt, a bearded head whose edge is the brightest thing on him
function axe(L, h, u, o = {}) {
  const n = o.flip ? [u[1], -u[0]] : perp(u), lit = litSide(n), dm = o.dim || 0, z = o.z || 1, St = (i) => S[Math.max(1, i - dm)], back = (o.back ?? 3) * z, fr = (o.len ?? 12) * z;
  bar(L, h, u, -back, fr, 0.9 * z, (t, s) => (t < -back + 1.2 ? WD[2] : s > 0 ? WD[5] : WD[3]));
  // the head, in its own space: a along the haft from the eye, b out to the edge
  local(L, add(h, u, fr - 1.5 * z), u, n, 9 * z, (a, b) => {
    a /= z; b /= z;
    if (b < -1.4 || b > 7) return 0;
    if (b < 1.2) return Math.abs(a) < 2 ? St(b < -0.6 ? 2 : 3) : 0;                                // the eye and its poll
    const up = 1.6 + (b - 1.2) * 0.42, dn = 1.6 + (b - 1.2) * 0.95, edge = 6.6 - (a < 0 ? (a / dn) ** 2 * 1.2 : (a / up) ** 2 * 0.8);
    if (a > up || a < -dn || b > edge) return 0;
    if (b > edge - 1.1) return St(6);
    if (b > edge - 2.2) return St(5);
    return St(a * lit < -0.4 ? 2 : a * lit > 1 ? 4 : 3);
  });
}

// ---- his harness (tools/art/foes/_armiger.mjs: every field is listed in the comment above armiger() there; the
// simulated cloth is tools/art/foes/_drape.mjs). The helm is pixelled by hand: 0-6 the metal dark to light, g h i j the
// trim, k the dark inside, c e E the oath-light, a-f cloth; `at` the top of the neck, `mt` where a crest roots.
const ARMS = { id: 'axeknight', drop: ['back', 'skirt'], Z: 1.24, M: AT.FG.steel, trim: AT.ENV.gold, cloth: AT.FG.wine, pauld: { s: 0.95 }, coat: { k: 'tabard', ramp: AT.FG.wine, device: 'bell' },
  plume: { ramp: AT.FG.plume, n: 9, seg: 2.2, w: [3.2, 4.6, 4.2, 2.4] }, cape: { ramp: AT.FG.wine, len: 38, w: 15 }, tabard: { ramp: AT.FG.wine, len: 17, w: 8, hem: AT.ENV.gold },
  helmGrid: { at: [7, 14], mt: [5, 1], g: [
    '......3445554....',
    '....234455666543.',
    '...23345566665543',
    '..2233455666655443',
    '.122334455665554432',
    '.12233445555554432.',
    '1122334ghhhhhhhi43.',
    '112233kkkkkceEek4..',
    '0112233445555543...',
    '00112234kkkkkk.....',
    '.001.123344554.....',
    '.....12334455443...',
    '.....1223344543....',
    '......11223344.....',
    '.......112233......'] } };
const R = plateRig({
  shN: -1.2, shF: 1, pauldron: 0.95, farPauldron: 0.9, chest: 1.18, neck: 1.2,
  M: S, helm: SALLET,
  stand: { hip: [0, 32], lean: 3, curl: 1, anT: [8, 31], w: 150, afT: [6, 33], fn: [6, 0, 0], ff: [-6, 0, 0] },
  wlen: 17,
  springs: { tb: ['hip', 0.08, 0.2, 1.5, 0.7] },
  // (a bearded war axe for a man his size: half as big again as the hatchet the clips were keyed with)
  weapon: (L, h, u, p) => scaled(scaleNow() * 1.5, () => axe(L, h, u, { flip: p.lying, back: 2.4 })),
  // the tabard over the breastplate: wine in three flat bands, a fold down the side, the gilt bell and a gilt neckline
  torso: ({ u, v, df, db, bl }) => {
    if (u < bl - 0.8) return 0;                                             // its skirt hangs from the belt (the skirt hook)
    if (u < bl + 0.9 || u > 16.3) return undefined;                           // the belt and the gorget are the rig's
    if (u > 15.4) return GD[v > 1 ? 4 : 2];
    const bw = u > 13.2 ? 0 : u > 10.4 ? 0.8 + (13.2 - u) * 0.5 : u > 9.7 ? 2.3 : 0;   // the bell: crown, waist, lip
    if (bw && Math.abs(v - 2.6) < bw) return GD[v > 2.9 ? 4 : u < 10.4 ? 2 : 3];
    if (u > 8.9 && u < 9.7 && Math.abs(v - 2.6) < 0.6) return GD[3];              // its clapper
    if (db < 1) return WN[0];
    if (v < -2.6) return WN[1];
    if (Math.abs(v + 1.4) < 0.45 && u < 14) return WN[1];                       // the fold under the arm
    if (df < 1) return WN[2];
    if (df < 2.6 && u > 9.6) return WN[u > 11.4 && u < 14 ? 4 : 3];
    return WN[v > 0.6 ? 3 : 2];
  },
  // behind him: the back of the tabard past the legs, and the two spare axes slung across his back, their heads
  // standing clear over the far shoulder
  back: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -6, 9), a = g.at(1.2, -3.2), b = add(a, [-2 - sw * 0.9, 12.5]);
    ribbon(L, [T(a), T(b)], [5, 6.4], (s, u) => (u > 11 ? GD[1] : s > 0.4 ? WN[0] : WN[1]), { flat: true });
    if (p.spares === 0) return;
    for (const [u0, v0, ang, l] of [[9, -5.6, 206, 15], [10.5, -5.2, 190, 14]].slice(0, p.spares ?? 2)) { const q = T(g.at(u0, v0)), u = snapU(dir(ang)); axe(L, add(q, u, -4), u, { back: 3, len: l }); }
  },
  backSep: S[0],
  // the front of it over the thighs: split up the middle, a gilt hem, swinging a beat behind the hips
  skirt: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -6, 9), a = g.at(1.9, 0.4), ln = 12.5, b = add(a, [1 - sw * 0.7, ln]), m = add(a, [0.6 - sw * 0.2, ln * 0.5]);
    ribbon(L, [T(a), T(m), T(b)], [9.4, 10.2, 11], (s, u) => {
      if (u > ln - 3 && Math.abs(s + 0.05) < (u - (ln - 3)) * 0.09) return 0;                     // the split
      if (u > ln - 1.4) return GD[s < -0.2 ? 3 : 2];
      if (s > 0.7) return WN[1];
      if (s < -0.72) return WN[3];
      if (Math.abs(s - 0.18) < 0.13 && u > 2.5) return WN[1];
      if (Math.abs(s + 0.3) < 0.14 && u > 4) return WN[3];
      return WN[2];
    }, { flat: true });
  },
  skirtSep: WN[0],
  ...armiger(ARMS),
});
const { P, solve, tipOf, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
const smearOf = (a, b, w, from, d = 1, sy = 1) => arcOf(solve(b).shN, tipOf(a), tipOf(b), w, from, d, sy);

function anims() {
  // idle: the plate settles from the top down; he weighs the axe in his fist (the head dips a pixel and comes back)
  const idle = { loop: true, frames: [
    f(15, P({})), f(13, P({ hy: -1, eye: 1 })), f(15, P({ hy: -1, anT: [8, 30], eye: 1 })), f(13, P({ anT: [8, 30] })),
  ] };
  // walk: an armoured march, each foot planted five frames of eight; the axe hand and its shoulder swing against the
  // near leg, the free hand rides the belt
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], sw = [2, 3, 2, 0, -2, -3, -2, 0], W = { adv: 2.5, x0: 7 };
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(6, P({ hip: [0, 32 + bob[i]], lean: 6, tw: -sw[i] * 0.12, fn: stepFoot(i, W), ff: stepFoot(i + 4, W), anT: [7 - sw[i], 31 + bob[(i + 7) % 8] + Math.abs(sw[i]) * 0.4], w: 150 - sw[i] * 4, afT: [6 + sw[i] * 0.7, 33 + bob[(i + 7) % 8]] }), { adv: 2.5 })) };
  // the high lob: the axe let down behind the hip, drawn up and back over the shoulder as he sits onto the rear leg with
  // the free hand out at you, whipped over the top in one smear and let go at full stretch above the helm; the hand
  // then goes back over his shoulder for the next
  const open = { wn: null, hn: 'open' };
  const h0 = P({ hip: [-1, 32], lean: 1, anT: [-6, 28], w: 200, af: [20, 30], ht: -2 });
  const h1 = P({ hip: [-3, 31], lean: -6, curl: -4, tw: -0.6, an: [-118, -52], w: 236, wBack: 1, afT: [14, 44], fn: [6, 1.4, -14], ff: [-8, 0, 0], ht: -6, eye: 1 });
  const h2 = P({ ...h1, hip: [-4, 30], lean: -8, curl: -5, an: [-124, -56], w: 243, afT: [15, 45], fn: [6, 2, -16] });
  const h3 = P({ hip: [0, 32], lean: 4, curl: 2, tw: 0.8, an: [170, 14], w: 172, afT: [8, 36], fn: [8, 1.5, -6], ff: [-8, 0, 10] });
  const h4 = P({ ...open, hip: [1, 31], lean: 10, curl: 3, tw: 1, anT: [10, 61], af: [-30, 30], fn: [8, 0, 0], ff: [-8, 2, 22], ht: -8 });
  const h5 = P({ ...open, hip: [1, 30], lean: 12, curl: 5, tw: 1, an: [96, 12], af: [-44, 30], fn: [8, 0, 0], ff: [-8, 2, 26], ht: 2 });
  const h6 = P({ ...open, spares: 1, hip: [0, 32], lean: 2, curl: -2, tw: -0.6, an: [-150, -60], af: [-10, 30], fn: [7, 0, 0], ff: [-7, 0, 0], ht: -4 });
  const h7 = P({ anT: [10, 30], w: 150, fn: [6, 0, 0] });
  const throwHi = { loop: false, frames: [
    f(6, h0), f(8, h1), f(6, h2), f(2, { ...h3, smear: smearOf(h2, h3, 12, 0.3) }),
    f(4, h4, { ev: 'throwHi', pt: [10, -61] }), f(6, h5), f(10, h6), f(8, h7, { ev: 'draw', pt: [10, -30] }),
  ] };
  // the low skim: he drops onto bent knees and leans away, the axe wound out flat behind his hip; then slings it
  // underarm off the planted front foot, letting go at the knee
  const LF = [9, 0, 0];
  const l0 = P({ hip: [-1, 30], lean: 4, anT: [-2, 27], w: 230, af: [30, 20], fn: [6, 0, 0], ff: [-6, 0, 0] });
  const l1 = P({ hip: [-3, 26], lean: -4, curl: -2, tw: -0.8, an: [-58, -6], w: 262, wBack: 1, afT: [13, 32], fn: LF, ff: [-9, 0, 0], ht: 6, eye: 1 });
  const l2 = P({ ...l1, hip: [-4, 25], lean: -6, curl: -3, an: [-64, -8], w: 268, afT: [14, 32] });
  const l3 = P({ hip: [0, 25], lean: 12, curl: 4, tw: 0.6, anT: [12, 21], w: 104, afT: [2, 30], fn: LF, ff: [-10, 0, 14] });
  const l4 = P({ ...open, hip: [2, 24], lean: 20, curl: 4, tw: 1, anT: [22, 23], af: [-50, 30], fn: LF, ff: [-10, 2, 24], ht: -8 });
  const l5 = P({ ...open, spares: 1, hip: [1, 27], lean: 10, curl: 0, tw: -0.4, an: [-150, -60], af: [-14, 30], fn: LF, ff: [-8, 1, 12] });
  const l6 = P({ anT: [10, 29], w: 150, fn: [7, 0, 0], ff: [-5, 0, 0] });
  const throwLo = { loop: false, frames: [
    f(6, l0), f(9, l1), f(5, l2), f(2, { ...l3, smear: smearOf(l2, l3, 9, 0.5, -1, 0.55) }),
    f(5, l4, { ev: 'throwLo', pt: [24, -38] }), f(12, l5), f(8, l6, { ev: 'draw', pt: [10, -29] }),
  ] };
  // the catch: the free hand goes out open, the axe slaps into it and rocks him back on his heels, and he swings it up
  // over his shoulder into its loop
  const cat = { loop: false, frames: [
    f(4, P({ spares: 1, hip: [1, 32], lean: 6, afT: [15, 36], hf: 'open', ht: -2 })),
    f(4, P({ spares: 1, hip: [-2, 32], lean: -3, curl: -2, afT: [9, 37], wf: 190, fn: [5, 1.5, -12], ht: -4 })),
    f(8, P({ spares: 1, hip: [-1, 32], lean: 0, afT: [-2, 47], wf: 200 })),
  ] };
  // hurt: thrown open, the axe arm flung back and the front foot torn off the floor; a stumbling step back
  const u0 = P({ hip: [-3, 32], lean: -10, curl: -6, tw: -0.4, an: [-60, 30], w: 250, wBack: 1, af: [50, 40], ht: -10, fn: [6, 2, -16], ff: [-6, 0, 0] });
  const u1 = P({ hip: [-3, 31], lean: -3, curl: -2, an: [-30, 60], w: 205, af: [20, 40], ht: -4, fn: [2, 0, 0], ff: [-8, 2, 18] });
  const hurt = { loop: false, frames: [f(3, u0), f(6, u1), f(6, { ...mix(u1, GUARD, 0.6), fn: [4, 0, 0], ff: [-6, 0, 0] })] };
  // death: he reels and the axe drops; his knees fold under him and he sits back onto his heels; the helm tips off the
  // empty gorget, rings off his knee and rolls away; the light climbs out and the cuirass goes over backwards, flat,
  // the tabard settling over it
  const gone = { ...open, floorW: [12, 1.5, 90] };
  const kneel = P({ ...gone, pz: 0.72, hip: [-3, 15], lean: 4, curl: 8, an: [10, 16], af: [16, 16], fn: [8, 0, 0], ff: [-1, 0.2, 70], ht: 14, eye: 3 });
  const s0 = P({ ...gone, hip: [-4, 12], lean: -16, curl: 2, an: [0, 10], af: [10, 10], fn: [9, 0, 0], ff: [0, 0.2, 70] });
  const s1 = P({ ...gone, hip: [-5, 9], lean: -50, curl: -6, an: [-30, 10], af: [-20, 10], fn: [10, 0, 0], ff: [1, 0.2, 70] });
  const heap = P({ ...gone, hip: [-6, 6], lean: -84, curl: -4, an: [-80, 8], af: [-96, 6], fn: [22, 0.2, -70], ff: [18, 0.2, -70], eye: 4 });
  const death = collapse({
    reel: { ...u0, lean: -13, curl: -8, ht: -12, fn: [6, 2.5, -16] },
    stagger: P({ hip: [-4, 30], lean: -4, curl: 2, an: [-10, 20], w: 40, af: [10, 30], ht: -6, fn: [3, 0, 0], ff: [-9, 0, 0], eye: 2 }),
    buckle: P({ ...open, pz: 0.72, hip: [-3, 23], lean: 8, curl: 10, an: [14, 30], af: [20, 30], floorW: [10, 9, 63], fn: [7, 0, 0], ff: [-6, 2, 30], ht: 10, eye: 2 }),
    kneel, sink: [s0, s1], heap,
    helm: [[14, 16, 'nod'], [21, 7, 'air'], [27, 0, 'rest'], [30, 1, 'rest'], [31, 0, 'rest']], wisp: [-2, 26], pts: [[14, -14], [30, -11]],
  });
  return { idle, walk, throwHi, throwLo, catch: cat, hurt, death };
}
export const kind = () => R.kindOf(anims);
export const rig = R;
