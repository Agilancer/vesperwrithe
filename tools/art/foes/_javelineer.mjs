// The Javelineer (kind `javelineer`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs). The garrison's
// skirmisher in half-armour: a kettle hat, its brim turned down all round and the oath-light in the shadow under it;
// a quilted moss jack with a high padded collar, a baldric across it; small spaulders, plate at the arms and the legs.
// A leather quiver of javelins is slung on his back, three shafts standing out of its mouth behind his shoulder; one
// javelin in his fist, an ash shaft lit along its top and dark under, a steel leaf head. He throws overhand off the
// back foot, draws the next from over his shoulder, and jabs at anyone who comes close. Timing, the point the javelin
// leaves from, the jab's boxes and the events are the old clips' to the tick (src/foes/knights.js reads them).
import { armiger, TONES as AT } from './_armiger.mjs';
import { plateRig, collapse, FG, WD, SM, f, add, dir, perp, lerp, clamp, ribbon, local, blend, snapU, litSide, shear, quarter, px, bayer, VOID } from './_plate.mjs';
import { haft } from './_garrison.mjs';
import { OUTLINE } from '../rig.mjs';

const S = FG.steel, MS = FG.moss, HD = FG.hide;
// ---- the kettle hat: a round crown lit from the front, a dark band round its foot, and a brim turned down all round,
// lit along its top and dark under, its edge dropping to a point fore and aft. Under it a face of shadow narrowing to
// the neck, the oath-light at its front and a glow beneath it. 0-6 steel, k the shadow, e E c the light
const HATROWS = [
  '......3445......',
  '....12334454....',
  '...1223344454...',
  '...1223344454...',
  '...1223344454...',
  '...0111111223...',
  '..234444455556..',
  '.23111111111146.'];
const KETTLE = { at: [7, 12], shear: 0.18, g: [
  ...HATROWS,
  '12.kkkkkkkeEk.56',
  '...kkkkkkkkck...',
  '....kkkkkkkk....',
  '.....kkkkkk.....'] };
// the hat knocked off: the hat alone, its brim's points
const HAT = [...HATROWS, '12............56'];
// fallen on its crown, the brim up: drawn so, not turned, so the light still falls from above
const HAT_UP = [
  '12............56',
  '.23444444444456.',
  '..234444455556..',
  '...0111111223...',
  '...1223344454...',
  '...1223344454...',
  '...1123344454...',
  '....11233445....',
  '......2334......'];

// ---- the javelin: the very one he throws (knights.mjs `jav`): an ash shaft two pixels thick, lit along its top and
// dark under, and a leaf head of steel, from the butt 23 px. GRIP is where the hand holds it from the butt (its balance)
export const JL = 23, GRIP = 9.5;
function jav(L, butt, u, dm = 0) {
  const n = perp(u), lit = litSide(n), h = add(butt, u, 8);
  haft(L, h, u, 8, 9, 1.6, WD, { i: 4 - dm });
  const t = add(h, u, 9);
  L.poly([add(t, n, 1.6), add(t, u, 6), add(t, n, -1.6), add(t, u, -1)], (x, y) => {
    const s = ((x + 0.5 - t[0]) * n[0] + (y + 0.5 - t[1]) * n[1]) * lit, a = (x + 0.5 - t[0]) * u[0] + (y + 0.5 - t[1]) * u[1];
    return S[(a > 4.2 ? 6 : s > -0.3 ? 5 : 3) - dm];
  });
}
const javAt = (L, hand, u, grip = GRIP) => jav(L, add(hand, u, -grip), u);

// ---- the quiver on his back: a tube of hide hung from the baldric, tipped back off the spine, its mouth stiffened with
// a rolled rim behind the near shoulder; three javelins stand in it side by side, their heads up, each a step above
// the next so all three show, a shade darker than the one in his hand. Drawn in the space of the torso, so it rides
// every angle he takes; wheeled round (turned) it is seen across his back. spilt: how many have gone out of it
const QL = 12, QW = 2.6;
function quiver(L, { T, g, p }, turned = 0) {
  const sw = clamp(p.qv || 0, -6, 6), [dx, dy] = p.dq || [0, 0], ang = 180 - (p.lean || 0) - (p.curl || 0) + (turned ? 12 : 20) + sw * 2 + (p.qa || 0);
  const uq = snapU(dir(ang)), nq = perp(uq), lit = litSide(nq), c = add(T(g.at(9.6, turned ? -1.4 : -6.6)), [dx, dy]), bot = add(c, uq, -QL / 2);
  const left = 3 - (p.spilt || 0);
  const qs = p.qs || 0;   // how far the shafts have slid out of its mouth as it tips
  [[2.2, -3.5, 1], [0, 1, 0.6], [-2.2, 5.5, 0.3]].slice(0, left).forEach(([off, up, sl]) => jav(L, add(add(bot, nq, off), uq, up - 1.4 + qs * sl), uq, 1));   // stepped, so each head stands clear of the next
  local(L, c, uq, nq, QL, (a, b) => {
    const e = QL / 2, w = a > e - 1.4 ? QW + 0.4 : QW;
    if (Math.abs(a) > e || Math.abs(b) > w) return 0;
    const s = b * lit;
    if (a > e - 1.4) return HD[s > 0.4 ? 5 : s > -0.8 ? 4 : 2];                      // the rolled rim of the mouth
    if (a < -e + 1) return HD[1];                                                    // the bottom, sewn on
    if (a > -0.6 && a < 0.6) return HD[s > 0 ? 2 : 1];                               // the strap round it
    return HD[s > 1 ? 4 : s < -1 ? 2 : 3];
  });
}
// a javelin loose: one let go, or spilt from the quiver ([x, h, angle] at its middle)
const loose = (L, T, q) => { const u = snapU(dir(q[2])); jav(L, add(T([q[0], -q[1]]), u, -11), u); };

// an arm brought over the hat: a line of ink laid on the hat where the arm's front and top meet it, so the arm stands
// off the dome in the same steel. The hat's own pixels are known from its grid; whatever no longer shows them covers it
function inkHat({ F, head }) {
  if (!head) return;
  const w = F.w, d = F.img.d, want = new Map();
  head.H.g.forEach((row, r) => [...row].forEach((ch, c) => { if (ch >= '0' && ch <= '6') want.set((head.y + r) * w + head.x + c, S[+ch] >>> 0); }));
  const covered = (i) => want.has(i) && d[i] >>> 0 !== want.get(i), ink = [];
  for (const [i, c] of want) if (d[i] >>> 0 === c && (covered(i - 1) || covered(i + w))) ink.push(i);
  for (const i of ink) d[i] = OUTLINE;
}

// the collar with the hat gone from it: a ring of steel round the dark of the empty jack, laid over all else so it
// shows whatever lies across his shoulders; it reads hollow, not headless
function collar(L, { T, g }) {
  const q = T(add(g.neck, g.u2, 0.9));
  local(L, q, g.u2, g.f2, 5, (a, b) => { const r = (a / 1.5) ** 2 + (b / 2.7) ** 2; return r > 1 ? 0 : r > 0.4 ? S[a > 0.2 ? 5 : 3] : VOID; });
}

// the jab's streak: one hard line laid back along the javelin's own axis from behind its head, pale at the head and
// breaking up over the third nearest his fist
function lunge(L, { T, g, p }) {
  const u = g.wu, n = p.lunge, tip = T(add(g.armN.hand, u, JL - (p.grip ?? GRIP) - 1));
  for (let t = 4; t <= n; t += 0.5) {
    const q = add(tip, u, -t), k = (t - 4) / (n - 4);
    if (k > 0.62 && bayer(Math.floor(q[0]), Math.floor(q[1])) < (k - 0.62) * 2.6 + 0.2) continue;
    px(L, q[0], q[1], SM[k < 0.34 ? 3 : 2]);
  }
}

// ---- his harness (tools/art/foes/_armiger.mjs: every field is listed in the comment above armiger() there; the
// simulated cloth is tools/art/foes/_drape.mjs). The helm is pixelled by hand: 0-6 the metal dark to light, g h i j the
// trim, k the dark inside, c e E the oath-light, a-f cloth; `at` the top of the neck, `mt` where a crest roots.
const ARMS = { id: 'javelineer', drop: ['skirt'], Z: 1.14, M: AT.FG.steel, trim: AT.FG.brass, cloth: AT.FG.moss, pauld: { k: 'lames', s: 0.78 }, coat: { k: 'quilt', ramp: AT.FG.moss }, mailArm: true, softLeg: AT.PH.hose,
  plume: { ramp: AT.FG.moss, n: 6, seg: 2.2, w: [3, 2.8, 2.2, 1.4], rake: 2.4, soft: true }, tabard: { ramp: AT.FG.moss, len: 10, w: 10 }, tail: { ramp: AT.FG.moss, len: 12, w: 10 },
  helmGrid: { at: [7, 10], mt: [2, 7], g: [
    '......345654......',
    '....3445666654....',
    '...33455666655....',
    '..334455666655....',
    '.2334455566665....',
    '.233445555555566..',
    '.22334kkkkkceE....',
    '.1223kkkkkkkkk....',
    '.11223kkkkkk3.....',
    '..112233kk33......',
    '...1122333........'] } };
const R = plateRig({
  shN: -1.2, shF: 1, pauldron: 0.62, farPauldron: 0.85, chest: 1.0, neck: 0.8, armW: 0.92, wide: 0.96,
  M: S, helm: KETTLE,
  stand: { hip: [0, 31], lean: 4, curl: 1, anT: [11, 30], w: 140, grip: 5, afT: [-3, 28], fn: [6, 0, 0], ff: [-6, 0, 0] },
  wlen: JL - GRIP,
  springs: { qv: ['neck', 0.08, 0.22, 1.4, 0.5], sk: ['hip', 0.1, 0.22, 1.5, 0.6] },
  weapon: (L, h, u, p) => javAt(L, h, u, p.lying ? 11 : p.grip ?? GRIP),
  // the jack: moss linen quilted in upright channels, each lit along its front edge, the seams dark between; the
  // collar padded and standing; a hide baldric over the far shoulder and down across the chest to the quiver
  torso: ({ u, v, df, db, bl }) => {
    if (u < bl - 0.8) return 0;                                              // the skirts hang from the belt
    if (u < bl + 0.9 || u > 16.3) return undefined;                           // the belt and the gorget are the rig's
    const bd = v - lerp(-5.4, 3.6, (u - 6) / 10.4);
    if (u > bl + 1 && Math.abs(bd) < 0.95) return HD[bd > 0.1 ? 4 : 2];        // the baldric
    if (u > 15.2) return MS[v > 1.2 ? 4 : 3];                                  // the collar
    if (db < 1) return MS[1];
    if (df < 1) return MS[4];
    const ch = (((v + 30.6) % 2.9) + 2.9) % 2.9;
    if (ch < 0.75) return MS[1];                                               // a seam
    return v > 0.4 ? MS[ch > 2.15 ? 4 : 3] : MS[ch > 2.15 ? 3 : 2];
  },
  back: (L, ctx) => {
    if (ctx.p.quiver !== 0 && !ctx.p.turned) quiver(L, ctx);
    for (const q of ctx.p.spill || []) if (q[1] < 3) loose(L, ctx.T, q);         // what lies on the floor lies behind him
  },
  backSep: S[0],
  // the jack's skirts to mid-thigh, quilted on, their hem bound dark; a beat behind the hips
  skirt: (L, { T, g, p }) => {
    const sw = clamp(p.sk || 0, -5, 7), a = g.at(2.2, -0.2), ln = 7.6, b = add(a, [-sw * 0.5, ln]);
    ribbon(L, [T(a), T(b)], [10.4, 11.6], (s, uu) => {
      if (uu > ln - 1.2) return MS[1];
      if (s > 0.72) return MS[1];
      const ch = ((s + 1) * 2.2) % 1;
      if (ch < 0.24) return MS[1];
      return s < -0.2 ? MS[ch > 0.72 ? 4 : 3] : MS[ch > 0.72 ? 3 : 2];
    }, { flat: true });
  },
  skirtSep: MS[0],
  // wheeled round with his back to us, the quiver is seen across his back
  over: (L, ctx) => { if (ctx.p.turned) quiver(L, ctx, 1); },
  overSep: HD[0],
  front: (L, ctx) => { if (ctx.p.inkHat) inkHat(ctx); if (ctx.p.ring) collar(L, ctx); if (ctx.p.lunge) lunge(L, ctx); for (const q of ctx.p.spill || []) if (q[1] >= 3) loose(L, ctx.T, q); },
  ...armiger(ARMS),
});
const { P, solve, stepFoot } = R;
// the hat off his head: in the air, on its brim's edge, and on its crown rocking
Object.assign(R.HELMS, { hatAir: shear({ g: HAT, at: [0, 0] }, 0.5), hatSide: { g: quarter(HAT) }, hatUp: { g: HAT_UP },
  hatUpL: shear({ g: HAT_UP, at: [0, 0] }, 0.25), hatUpR: shear({ g: HAT_UP, at: [0, 0] }, -0.25) });
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
// where the point of the javelin in his fist is (world, y down)
const pointOf = (p, grip = p.grip ?? GRIP) => { const g = solve({ ...GUARD, ...p }); return add(g.armN.hand, g.wu, JL - grip - 1); };

function anims() {
  const HOLD = { anT: GUARD.anT, w: GUARD.w, grip: GUARD.grip };   // the javelin at its ready: held low on the shaft, point up ahead of him
  // idle: easy on his feet, the javelin held at its balance low by his hip, point up; the off hand loose; he breathes
  const idle = { loop: true, frames: [
    f(15, P({ ...HOLD })),
    f(13, P({ ...HOLD, hy: -1, eye: 1, ht: 2 })),
    f(15, P({ ...HOLD, hy: -1, eye: 1, ht: 2, anT: [HOLD.anT[0], HOLD.anT[1] - 1], w: HOLD.w - 2, afT: [-3, 27] })),
    f(13, P({ ...HOLD, anT: [HOLD.anT[0], HOLD.anT[1] - 1], w: HOLD.w - 2, afT: [-3, 27] })),
  ] };
  // walk: a light, quick-footed step; the javelin rides at his hip, the quiver a beat behind
  const bob = [0, 1, 1, 0, 0, 1, 1, 0], W = { adv: 2.5, x0: 5, lift: [1.6, 3, 1.4] }, lag = (i, k) => bob[(i + 8 - k) % 8];
  const plant = (i) => { const j = i % 8, q = stepFoot(j, W); return j < 4 ? [W.x0 - Math.round(W.adv * j), q[1], q[2]] : j === 4 ? [q[0] + 2, q[1], q[2]] : q; };
  const sw = [0.2, 0.3, 0.2, 0, -0.2, -0.3, -0.2, 0];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(6, P({
    hip: [0, 29 + bob[i]], lean: 8, curl: 1, tw: sw[i], fn: plant(i), ff: plant(i + 4),
    anT: [HOLD.anT[0] + sw[i] * 3, HOLD.anT[1] - 1 + lag(i, 1)], w: HOLD.w - 2 - sw[i] * 10, grip: HOLD.grip, afT: [-3 - sw[i] * 8, 28 + lag(i, 1)], dq: [0, bob[i] - lag(i, 1)],
  }), { adv: 2.5 })) };
  // the throw: the javelin up by his ear; drawn right back over the shoulder with the off arm pointing at the mark and
  // his weight on the back foot (held); the whip over the top; let go at the point the runtime sends it from, his hand
  // open after it; the follow-through down across him; a hand back over his shoulder for the next; down to the ready
  const PT = [24, -49];
  const t0 = P({ hip: [-1, 31], lean: 0, curl: -2, tw: -0.4, anT: [1, 42], w: 122, afT: [10, 39], fn: [6, 0, 0], ff: [-6, 0, 0], ht: -2 });
  const t1 = P({ hip: [-5, 29], lean: 2, curl: 0, tw: -2, anT: [-14, 60], anB: -1, w: 110, grip: 4, afT: [16, 45], fn: [9, 1.5, -14], ff: [-6, 0, 0], ht: -6, hx: 2, eye: 1 });
  const t2 = P({ hip: [0, 30], lean: 4, curl: 2, tw: -1, anT: [-2, 61], w: 96, afT: [6, 32], fn: [9, 0, 0], ff: [-6, 1.2, 20], ht: 2, hx: 1, inkHat: 1 });
  const t3 = P({ hip: [4, 28], lean: 22, curl: 4, tw: 1, anT: [PT[0], -PT[1]], wn: null, hn: 'open', afT: [-4, 32], fn: [10, 0, 0], ff: [-5, 2, 26], ht: 0, eye: 1 });
  const t4 = P({ hip: [2, 28], lean: 20, curl: 5, tw: 0.6, anT: [14, 28], wn: null, hn: 'open', afT: [-6, 30], fn: [10, 0, 0], ff: [-4, 1.6, 24], ht: 8 });
  const t5 = P({ hip: [1, 30], lean: 8, curl: 0, tw: -0.4, anT: [-10, 47], anB: -1, w: 206, grip: 4, afT: [5, 31], fn: [8, 1.5, -10], ff: [-6, 0, 0], ht: 4 });
  const t6 = P({ hip: [0, 30], lean: 5, curl: 1, anT: [10, 31], w: 138, afT: [-2, 28], fn: [6, 0, 0], ff: [-6, 0, 0], ht: 2 });
  const thr = { loop: false, frames: [f(6, t0), f(14, t1), f(3, t2), f(4, t3, { ev: 'throw', pt: PT }), f(12, t4), f(8, t5), f(6, t6)] };
  // the jab: drawn back level at the hip, the hand slid to the butt; one step in with the point driven out level at
  // the waist; held, the point lifting; back to the ready
  const j0 = P({ hip: [-2, 30], lean: 2, curl: 0, tw: -0.6, anT: [-1, 37], w: 90, grip: 1.5, afT: [8, 36], fn: [7, 0, 0], ff: [-7, 0, 0], ht: 2 });
  const jab = { hip: [3, 28], lean: 20, curl: 2, tw: 1.2, w: 90, grip: 1.5, afT: [-6, 32], fn: [11, 0, 0], ff: [-6, 1.4, 24], ht: -2 };
  const j1 = P({ ...jab, anT: [26, 38.5] });
  const j2 = P({ ...jab, hip: [0, 28], fn: [8, 0, 0], anT: [24, 41.5], ht: -4 });
  const j3 = P({ hip: [0, 30], lean: 5, anT: [10, 31], w: 128, afT: [-2, 28], fn: [7, 0, 0], ff: [-6, 0, 0], ht: 2 });
  const poke = { loop: false, frames: [
    f(6, j0),
    f(3, { ...j1, lunge: 19 }, { adv: 3, hit: [14, -41, 32, 5] }),
    f(10, j2, { hit: [14, -43, 32, 3] }),
    f(8, j3),
  ] };
  // hurt: knocked back on his heels, the javelin thrown up and the hat tipped back; a step to find his feet
  const u0 = P({ hip: [-3, 31], lean: -12, curl: -8, tw: -0.6, anT: [4, 36], w: 156, afT: [-8, 33], ht: -16, hx: -2, fn: [6, 2, -16], ff: [-6, 0, 0], eye: 1 });
  const u1 = P({ hip: [-3, 30], lean: -4, curl: -2, anT: [5, 31], w: 140, afT: [-5, 29], ht: -6, hx: -1, fn: [2, 0, 0], ff: [-8, 2, 18] });
  const hurt = { loop: false, frames: [f(3, u0), f(6, u1), f(6, { ...mix(u1, GUARD, 0.6), fn: [4, 0, 0], ff: [-6, 0, 0] })] };
  // death: the blow wheels him round: the javelin is knocked out of his hand and his back comes round to us, the
  // quiver swung across it; the kettle hat flies off behind him; his knees go and he pitches forward onto his side, his
  // legs trailing. The quiver tips over his shoulder and the javelins slide out of it and fall, tumbling, to lie fanned
  // and crossed on the floor ahead of him, the one from his hand beyond them. The hat lands on its brim, rolls over onto
  // its crown and rocks there; the light leaves the empty collar
  const open = { wn: null, hn: 'open', hf: 'open' };
  const r0 = { ...open, hip: [-2, 31], lean: -10, curl: -8, tw: -1.6, an: [70, -10], af: [-40, 30], ht: -14, hx: -1, fn: [6, 1.5, -12], ff: [-6, 0, 0], eye: 1 };
  const rh = solve(P(r0)).armN.hand;
  const reel = P({ ...r0, floorW: [rh[0] + 5, -rh[1] + 3, 140] });
  const stagger = P({ ...open, floorW: [22, 47, 120], turned: 1, hip: [-1, 30], lean: 4, curl: 2, tw: -2.4, an: [-40, 24], af: [44, 30], ht: -2, fn: [-3, 1, 10], ff: [5, 0, 0], eye: 3 });
  const buckle = P({ ...open, floorW: [28, 41, 110], turned: 1, hip: [1, 22], lean: 30, curl: 10, tw: -1.6, qa: -24, an: [250, -40], af: [40, 10], fn: [4, 0, 0], ff: [8, 2, 30],
    qs: 3, dq: [-5, 7], ring: 1, helmOff: { x: -8, h: 54, k: 'hatAir', eye: 3 } });
  const kneel = P({ ...open, floorW: [33, 24, 100], hip: [2, 13], lean: 52, curl: 10, tw: -0.8, qa: -30, an: [20, 20], afT: [27, 1.5], fn: [4, 0, -40], ff: [-8, 0.5, -60],
    qs: 3, ring: 1, spilt: 2, spill: [[42, 14, 60], [36, 31, 78]], helmOff: { x: -18, h: 30, k: 'hatAir', eye: 4 } });
  const lie = { ...open, qa: -30, spilt: 3, an: [-90, 0], af: [70, 30], fn: [-21, 3, -60], ff: [-26, 1, -84] };
  const s0 = P({ ...lie, floorW: [37, 1.2, 90], hip: [1, 8], lean: 68, curl: 8, tw: -0.4, an: [-70, 10], af: [70, 24], fn: [-4, 2, -40], ff: [-18, 1, -76], spill: [[31, 1.2, 92], [37, 2.4, 84], [45, 7, 66]] });
  const s1 = P({ ...lie, floorW: [38, 1.2, 90], hip: [1, 5], lean: 80, curl: 4, spill: [[31, 1.2, 90], [37, 2.4, 84], [44, 1.6, 94]] });
  const heap = P({ ...lie, floorW: [38, 1.2, 90], hip: [1, 5], lean: 84, curl: 2, spill: [[31, 1.2, 90], [37, 2.4, 84], [44, 1.6, 94]], eye: 4 });
  const death = collapse({
    reel, stagger, buckle, kneel, sink: [s0, s1], heap,
    helm: [[-27, 0, 'hatSide'], [-31, 0, 'hatUpL'], [-33, 0, 'hatUpR'], [-34, 0, 'hatUpL'], [-34, 0, 'hatUp']],
    wisp: [18, 9], pts: [[14, -14], [30, -11]],
  });
  return { idle, walk, throw: thr, poke, hurt, death };
}
export const kind = () => R.kindOf(anims);
export const rig = R;
