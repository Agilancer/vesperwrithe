// The Bell Warden (kind `bellwarden`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs). The keeper of the
// castle's bells, a tenth bigger than a man, in armour cast in bell-bronze: a dark brown body, a pale burnish on its
// edges, a little verdigris where the rain has run. His helm is a bell, lip flared over the shoulders, a cross cut in
// its front with the oath-light in it; a wine skirt flares under the belt like a bell's lip. He carries a small bell on
// a long ash haft, rests it mouth-down on the flags at his feet, and brings it down on the floor so that the toll goes
// out along the ground. Timing, the box his blow hurts in and its event are the old clips' to the tick
// (src/foes/knights.js reads them).
import { plateRig, collapse, fanOf, FG, ENV, GD, WD, O, VOID, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, bar, px, blend, litSide } from './_plate.mjs';

// bell-bronze: the castle's own bronze ramp, from the plum of its shadow to its pale gold light
const BR = ENV.bronze, BU = FG.burnish, BZ = BR, VG = ENV.verdigris, WN = FG.wine, BK = FG.black, K = 1.14;

// ---- the bell helm: 0-6 bronze, k the cut of the cross, e E c the oath-light, v the green run down its back
const BELL = { at: [8, 9], shear: 0.16, pal: { v: VG[1], V: VG[2] }, g: [
  '.......344.......',
  '.....2344556.....',
  '....233445k66....',
  '....1v2334k55....',
  '....1v2kkeEe5....',
  '....1v2334c55....',
  '....122334k55....',
  '...1122334k455...',
  '..1122333444555..',
  '.11223334444555..',
  '.23344444455565..',
  '..001111122233...'] };

// ---- the bell-maul: an ash haft shod with a bronze butt; at its head a bell as long as a forearm, its crown on the
// haft, its mouth outward, an iron clapper hanging in the mouth. HL px of haft from the near fist to the crown.
const HL = 24, BL = 13, WLEN = HL + BL / 2;
const bellHW = (a) => (a < 1.6 ? 2.6 + Math.sqrt(a / 1.6) * 1.2 : a < 7 ? 3.8 + (a - 1.6) * 0.05 : 4.1 + ((a - 7) / (BL - 7)) ** 2 * 2.9);
function bellMaul(L, h, u, p, R, ctx) {
  const n = p.lying ? [u[1], -u[0]] : perp(u), lit = litSide(n);
  // planted: the bell stands on the flags whatever the fists do; they hold the haft that much higher or lower
  if (p.planted && ctx && u[1] > 0.2) { const floor = ctx.F.oy - 1, lip = Math.abs(u[0]) * bellHW(BL); h = add(h, u, (floor + 0.5 - lip - h[1]) / u[1] - (HL + BL)); }
  // the haft: lit along its top, dark under; the bronze butt cap behind the fists, a bronze collar under the bell
  bar(L, h, u, -5, HL - 0.5, 1, (t, s) => (t < -3.6 ? BZ[s > 0.3 ? 5 : 3] : t > HL - 2.6 ? BZ[s > 0.3 ? 5 : s < -0.3 ? 2 : 4] : WD[s > 0.3 ? 3 : s < -0.3 ? 1 : 2]));
  // the bell, in its own space: a along its axis from the crown, b across it (b * lit > 0 toward the light)
  const c0 = add(h, u, HL);
  local(L, c0, u, n, BL + 8, (a, b) => {
    if (a < -0.4 || a > BL + 0.3) return 0; const hw = bellHW(Math.max(0, a)), s = b * lit; if (Math.abs(b) > hw) return 0;
    const dl = hw - s, dd = hw + s;
    if (a > BL - 0.9) return BZ[s > 0.4 * hw ? 4 : s > -0.4 * hw ? 3 : 1];                     // the lip, end on
    if (a > BL - 3.6 && a < BL - 2.8) return dl < 1 ? BZ[4] : BZ[2];                             // a cast ring round the sound bow
    if (dl < 1) return BZ[5];
    if (dl < 2 && a > 1 && a < 5.5) return BZ[6];                                                // the glint on the shoulder
    if (dd < 1) return BZ[1];
    if (dd < 2.4) return a > 2.5 && a < 7 && dd > 1.2 ? VG[1] : BZ[2];                         // verdigris run on the dark side
    return BZ[a < 1 ? 4 : 3];
  });
  // the clapper: an iron ball hanging just past the lip
  if (!p.rest) local(L, add(c0, u, BL + 1), u, n, 3, (a, b) => (Math.hypot(a, b) < 1.4 ? BK[b * lit > 0 ? 4 : 2] : 0));
  // still ringing: the bell shivers, two hard strokes standing off each flank of its lip
  if (p.ring) for (const sd of [-1, 1]) for (const [off, t0, t1, c] of [[2, BL - 5, BL - 0.5, BZ[6]], [4, BL - 3.5, BL + 0.5, BZ[5]]]) for (let t = t0; t <= t1; t += 0.5) { const q = add(add(c0, u, t), n, sd * (bellHW(t) + off)); px(L, q[0], q[1], c); }
}

const R = plateRig({
  M: BZ, k: K, wide: 1.2, chest: 1.06, rim: 4, helm: BELL, pauldron: 0.84, farPauldron: 0.84, neck: 1.2,
  stand: { hip: [0, 35], lean: 4, curl: 1, anT: [13, 38], w: 0, both: -6, fn: [5, 0, 0], ff: [-7, 0, 0] },
  wlen: WLEN,
  springs: { tb: ['hip', 0.07, 0.2, 1.4, 0.6] },
  weapon: bellMaul,
  // the back of the skirt, past the legs
  back: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -6, 9), a = g.at(2.2, -3), b = add(a, [-3 - sw * 0.9, 13]);
    ribbon(L, [T(a), T(b)], [6, 9], (s, u) => (u > 11.6 ? WN[0] : s > 0.4 ? WN[0] : WN[1]), { flat: true });
  },
  backSep: BZ[0],
  // the front of it: wine in broad folds, flaring to the hem like a bell's lip, a dark hem
  skirt: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -6, 9), a = g.at(2.2, 0.6), ln = 13, b = add(a, [1.6 - sw * 0.7, ln]), m = add(a, [0.6 - sw * 0.2, ln * 0.5]);
    ribbon(L, [T(a), T(m), T(b)], [10, 11, 14], (s, u) => {
      if (u > ln - 1.4) return WN[s < -0.3 ? 0 : 1];
      if (s > 0.68) return WN[1];
      if (s < -0.7) return WN[3];
      if (Math.abs(s - 0.16) < 0.13 && u > 2.5) return WN[1];
      return WN[s < -0.2 ? 3 : 2];
    }, { flat: true });
  },
  skirtSep: WN[0],
});
const { P, solve, tipOf, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
const fan = (a, b, d = 1, sweep = 1.6) => fanOf(solve(b).armN.hand, tipOf(a), tipOf(b), d, sweep, 0.62);

function anims() {
  // idle: a warden at his post, both fists stacked on the haft and the bell standing mouth-down on the flags; only the
  // helm and the light in its cross move
  const idle = { loop: true, frames: [f(16, P({ rest: 1, planted: 1 })), f(16, P({ rest: 1, planted: 1, hy: -1, eye: 1 })), f(16, P({ rest: 1, planted: 1, hy: -1, eye: 1 })), f(16, P({ rest: 1, planted: 1 }))] };
  // walk: the bell lifted a hand off the floor and carried before him, swinging a little with his tread; a stately
  // step, long on the planted leg. A planted foot stays on its pixel of floor, the heel lifting about the toe
  const W = { adv: 2, x0: 7, lift: [2.4, 3.8, 2] };
  const plant = (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W); return j < 4 ? [W.x0 - Math.round(W.adv * j), q[1], q[2]] : j === 4 ? [q[0] + 2, q[1], q[2]] : q; };
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1], swing = [14, 18.4, 26.6, 18.4, 14, 18.4, 26.6, 18.4];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(8, P({
    hip: [0, 35 + bob[i]], lean: 5 + roll[i] * 2, tw: roll[i], fn: plant(i), ff: plant(i + 4), anT: [14 + roll[i] * 2, 41 + bob[(i + 7) % 8]], w: swing[i], both: -6,
  }), { adv: 2 })) };
  // the toll: the bell heaved up off the floor and hung high over his helm (held); brought down over the top in one
  // stroke as he steps in, onto the flags in front of him; held there ringing; and lifted back to rest
  const t0 = P({ hip: [-1, 35], lean: 0, anT: [13, 46], w: 122, both: -7, ht: -2 });
  const t1 = P({ hip: [-2, 34], lean: -8, curl: -4, tw: -0.4, anT: [2, 66], w: 200, both: -7, fn: [7, 1.5, -10], ff: [-8, 0, 0], ht: -6, eye: 1 });
  const t2 = P({ hip: [1, 34], lean: 6, curl: 2, tw: 0.2, anT: [16, 56], w: 122, both: -7, fn: [9, 2, -6], ff: [-8, 0, 8] });
  const t3 = P({ hip: [3, 30], lean: 22, curl: 6, tw: 0.6, anT: [22, 37], w: 60, both: -7, fn: [10, 0, 0], ff: [-10, 1.5, 20], ht: 4 });
  const t4 = P({ hip: [3, 27], lean: 28, curl: 8, tw: 0.6, anT: [21, 23], w: 60, both: -7, fn: [10, 0, 0], ff: [-11, 1.5, 22], ht: 6, ring: 1, rest: 1, planted: 1 });
  const t5 = P({ hip: [1, 32], lean: 14, curl: 3, anT: [18, 30], w: 30, both: -6, fn: [8, 0, 0], ff: [-8, 0, 0], ht: 2 });
  const t6 = { ...mix(t5, GUARD, 0.6), w: 14, both: -6, fn: [6, 0, 0], ff: [-7, 0, 0] };
  const toll = { loop: false, frames: [
    f(8, t0), f(16, t1),
    f(3, { ...t2, smear: fan(t1, t2, 1, 1.1) }),
    f(4, { ...t3, smear: fan(t2, t3, 1, 0.9) }, { hit: [25, -68, 32, 53], ev: 'toll', pt: [53, -20] }),
    f(16, t4), f(10, t5), f(8, t6),
  ] };
  // hurt: rocked back on his heels, the helm thrown up, the bell jerked off the floor
  const hurt = { loop: false, frames: [
    f(3, P({ hip: [-3, 35], lean: -10, curl: -6, anT: [12, 43], w: 14, ht: -12, fn: [6, 2, -12], eye: 2 })),
    f(6, P({ hip: [-2, 35], lean: -4, curl: -2, anT: [14, 41], w: 6, ht: -5 })),
    f(6, P({ hip: [-1, 35], lean: 2, anT: [13, 38], w: 0, ht: -2, rest: 1, planted: 1 })),
  ] };
  // death: he rocks like a bell struck, back and forward; then goes straight down onto his knees and keeps his vigil
  // there over the maul, its bell on the flags. His head bows and the helm slides off it, rings on the haft, and stands
  // on the floor before him on its own lip, rocking, as a bell would; the light climbs out of the empty gorget
  const vig = { rest: 1, planted: 1, w: 0, both: -5, hn: 'fist' };
  const kneel = P({ ...vig, hip: [-4, 15], lean: 2, curl: 4, anT: [13, 30], fn: [8, 0.5, 80], ff: [-6, 0.5, 80], ht: 10, eye: 3 });
  const s0 = P({ ...vig, hip: [-4, 14], lean: 10, curl: 10, anT: [13, 28], fn: [8, 0.5, 80], ff: [-6, 0.5, 80], ht: 16 });
  const s1 = P({ ...vig, hip: [-4, 13], lean: 16, curl: 12, anT: [13, 26], fn: [8, 0.5, 80], ff: [-6, 0.5, 80], ht: 14 });
  const heap = P({ ...vig, hip: [-4, 12], lean: 22, curl: 14, anT: [13, 24], fn: [8, 0.5, 80], ff: [-6, 0.5, 80], eye: 4 });
  const death = collapse({
    reel: P({ hip: [-3, 35], lean: -10, curl: -7, anT: [12, 43], w: 14, ht: -12, fn: [6, 2.5, -16], eye: 1 }),
    stagger: P({ hip: [-1, 34], lean: 12, curl: 6, anT: [16, 37], w: 0, ht: 8, fn: [6, 0, 0], ff: [-8, 0, 0], eye: 2, rest: 1, planted: 1 }),
    buckle: P({ ...vig, hip: [-3, 26], lean: -4, curl: -2, anT: [14, 34], fn: [7, 1, 20], ff: [-8, 1, 30], ht: -4, eye: 2 }),
    kneel, sink: [s0, s1], heap,
    helm: [[19, 17, 'nod'], [26, 1, 'back'], [28, 1, 'nod'], [27, 1, 'back'], [27, 1, 'level']], wisp: [-2, 26], pts: [[16, -15], [33, -12]],
  });
  return { idle, walk, toll, hurt, death };
}
export const kind = () => R.kindOf(anims);
export const rig = R;
