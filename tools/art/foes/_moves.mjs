// The moves the foes of Phobos share: idle, walk, hurt and death for any body, and an attack for each way a weapon is
// used (docs/ART_BIBLE.md: anticipation, the strike, a held extreme, a recovery). Each returns { frames: [[ticks, pose,
// ev?], ...], loop }. A stance (st) is the kind's guard: hip, lean, feet, hands and how its weapon is held. Weapons are
// swung the way their kind is swung: spears and rapiers thrust; halberds, axes and great swords chop overhead with two
// hands; swords and maces come from over the shoulder and are held out level; clubs come down overhead.
import { hipH, gait } from './_phobos.mjs';

const P = (st, d) => ({ ...st, ...d });
const up = (h, d = 0) => [0, -h + d];

// ---- every body
export function idle(st, o = {}) {
  const b = o.breath ?? 0.8, hd = o.hand ?? 0.6, hn = st.hn, hf = st.hf;
  const f = (k) => P(st, { hip: [st.hip[0], st.hip[1] + k * b], hn: hn && [hn[0], hn[1] + k * hd * 0.5], hf: hf && [hf[0], hf[1] + k * hd * 0.6], cape: (st.cape || 6) + k * 2, ...(o.extra ? o.extra(k) : {}) });
  return { frames: [[o.d ?? 12, f(0)], [o.d2 ?? 8, f(0.5)], [o.d ?? 12, f(1)], [o.d2 ?? 8, f(0.5)]], loop: true };
}
// a walk whose arms keep the stance's grip (or swing free with sw)
export function walk(b, st, o = {}) {
  return gait(b, { stride: o.stride ?? 13, n: o.n ?? 8, dur: o.dur ?? 5, lift: o.lift ?? 3.5, bob: o.bob ?? 1, lean: o.lean ?? st.lean ?? 4, cape: o.cape ?? 10, bend: o.bend,
    pose: (p, i, sw) => { const q = { ...st, ...p };
      if (st.hn && !o.freeN) q.hn = [st.hn[0] + sw * (o.swN ?? 1), st.hn[1] + Math.abs(sw) * 0.4]; else if (o.freeN) q.hn = [sw * 5, 17 - Math.abs(sw)];
      if (st.hf && !st.grip2 && !o.freeF) q.hf = [st.hf[0] - sw * (o.swF ?? 1), st.hf[1]]; else if (o.freeF) q.hf = [-sw * 5, 17 - Math.abs(sw)];
      return o.pose ? o.pose(q, i, sw) : q; } });
}
export function hurt(st, o = {}) {
  const h = st.hip;
  return { frames: [
    [4, P(st, { hip: [h[0] - 3, h[1] + 1], lean: (st.lean || 0) - 14, hx: -1, hy: 0, nod: -1, hn: st.hn && [st.hn[0] - 4, st.hn[1] - 3], hf: st.hf && [st.hf[0] - 3, st.hf[1] - 2], cape: 30, ...(o.a || {}) })],
    [8, P(st, { hip: [h[0] - 2, h[1] + 1.5], lean: (st.lean || 0) - 7, hn: st.hn && [st.hn[0] - 2, st.hn[1] - 1], hf: st.hf && [st.hf[0] - 2, st.hf[1] - 1], cape: 20, ...(o.b || {}) })],
  ] };
}
// struck down: thrown back, the knees go, he pitches forward onto his face, lies, and is gone
export function death(b, st, o = {}) {
  const h0 = -st.hip[1], L = b.th + b.sh, keep = o.keepWeapon ? {} : { gone: true };
  const knees = P(st, { hip: [-1, -(b.sh + b.ank + 2)], lean: 24, fn: [8, 0], ff: [-9, 0, 'tip'], hn: [7, 14], hf: [3, 16], nod: 2, w: (st.w ?? 0) - 40, cape: 4 });
  const pitch = P(st, { hip: [0, -(b.ank + 6)], lean: 62, fn: [-6, 0, 'tip'], ff: [-12, 0, 'tip'], hn: [10, 8], hf: [9, 10], nod: 2, w: -10, cape: -10, ...keep });
  const lie = P(st, { hip: [-2, -4.5], lean: 86, fn: [-2 - L * 0.98, -1, 'tip'], ff: [-1 - L * 0.9, -1, 'tip'], hn: [9, 4], hf: [7, 5], head: 'flat', hx: 0, hy: 0, nod: 0, w: 0, cape: -40, ...keep, grip2: false });
  const fr = [
    [5, P(st, { hip: [st.hip[0] - 4, st.hip[1] + 1], lean: (st.lean || 0) - 16, hx: -1, nod: -1, hn: st.hn && [st.hn[0] - 5, st.hn[1] - 5], hf: st.hf && [st.hf[0] - 4, st.hf[1] - 4], cape: 34 })],
    [6, P(st, { hip: [st.hip[0] - 3, -h0 + 6], lean: 2, fn: [6, 0], ff: [-8, 0, 'tip'], hn: [5, 12], hf: [0, 14], nod: 1, w: (st.w ?? 0) - 20, cape: 14 })],
    [7, knees], [5, pitch], [3, P(lie, { hip: [-2, -6] })], [18, lie],
    [5, P(lie, { dissolve: 0.3 })], [5, P(lie, { dissolve: 0.56 })], [5, P(lie, { dissolve: 0.8 })],
  ];
  return { frames: o.map ? fr.map(([d, p]) => [d, o.map(p)]) : fr };
}

// ---- thrusts: spears (two hands) and rapiers (one); the point drawn back, the lunge, the held reach, back
export function thrust(st, o = {}) {
  const h = st.hip, r = o.reach ?? 1, two = st.grip2, an = o.hold ?? 10;
  const back = P(st, { hip: [h[0] - 3, h[1] + 1.5], lean: (st.lean || 0) - 6, fn: [st.fn[0] - 1, 0], ff: [st.ff[0] - 3, 0], hn: [st.hn[0] - 8, st.hn[1] + 1], w: (st.w ?? 0) - 4, cape: 4 });
  const lunge = P(st, { hip: [h[0] + 6 * r, h[1] + 2.5], lean: (st.lean || 0) + 12, fn: [st.fn[0] + 9 * r, 0], ff: [st.ff[0] - 1, 0, 'tip'], hn: [st.hn[0] + 9 + (two ? 0 : 4), st.hn[1] - (two ? 6 : 4)], w: o.wHit ?? 2, cape: 26, streak: 1 });
  const hold = P(lunge, { hn: [lunge.hn[0] + 0.8, lunge.hn[1] + 0.5], streak: 0 });
  return { frames: [
    [5, P(st, { hip: [h[0] - 1, h[1] + 0.5], hn: [st.hn[0] - 3, st.hn[1]] })],
    [an, back, { tell: 1 }],
    [2, P(lunge, { hip: [h[0] + 3 * r, h[1] + 2], fn: [st.fn[0] + 5 * r, -2, 'heel'], hn: [st.hn[0] + 3, st.hn[1] - 3], streak: 0 })],
    [3, lunge, { hit: true }], [6, hold, { hit: true }],
    [5, P(st, { hip: [h[0] + 3, h[1] + 1.5], lean: (st.lean || 0) + 6, fn: [st.fn[0] + 5, 0], hn: [st.hn[0] + 3, st.hn[1] - 1] })],
    [6, P(st, { hip: [h[0] + 1, h[1] + 0.5] })],
  ] };
}
// ---- two hands, overhead: halberds, axes, great swords. Raised up and back over the head, brought over the top and
// down in front, the head biting low; a bounce; drawn back up
export function chop(st, o = {}) {
  const h = st.hip, k = o.heave ?? 1;
  return { frames: [
    [5, P(st, { hip: [h[0] - 1, h[1]], hn: [st.hn[0] - 3, st.hn[1] - 6], w: 95, lean: (st.lean || 0) - 3 })],
    [o.hold ?? 12, P(st, { hip: [h[0] - 3, h[1] - 0.5], lean: (st.lean || 0) - 10 * k, fn: [st.fn[0], 0], ff: [st.ff[0] - 2, 0], hn: [-3, -15], w: 140, cape: 2, eb: 1, ebf: 1 }), { tell: 1 }],
    [2, P(st, { hip: [h[0] + 2, h[1] + 1], lean: (st.lean || 0) + 8, fn: [st.fn[0] + 5, -2, 'heel'], hn: [9, -12], w: 60, smear: [140, 50], cape: 18 })],
    [2, P(st, { hip: [h[0] + 5, h[1] + 3], lean: (st.lean || 0) + 20, fn: [st.fn[0] + 8, 0], ff: [st.ff[0] - 2, 0, 'tip'], hn: [15, 0], w: -12, smear: [60, -12], cape: 30 }), { hit: true }],
    [7, P(st, { hip: [h[0] + 5, h[1] + 3.5], lean: (st.lean || 0) + 24, fn: [st.fn[0] + 8, 0], ff: [st.ff[0] - 2, 0, 'tip'], hn: [14.5, 3], w: -28, cape: 22 }), { hit: true, shake: 1 }],
    [4, P(st, { hip: [h[0] + 4, h[1] + 3], lean: (st.lean || 0) + 20, fn: [st.fn[0] + 8, 0], hn: [14, 2], w: -22 })],
    [7, P(st, { hip: [h[0] + 2, h[1] + 1.5], lean: (st.lean || 0) + 10, fn: [st.fn[0] + 4, 0], hn: [st.hn[0] + 3, st.hn[1] - 3], w: 20 })],
    [5, P(st, { hip: [h[0] + 1, h[1] + 0.5] })],
  ] };
}
// ---- one hand, over the shoulder (swords, maces, cudgels in one fist): wound up with the weapon raised over the
// shoulder behind the head, whipped over the top, the extreme HELD with the arm at full stretch and the weapon straight
// out level at chest height (a mace head a touch under), then back to guard
export function swing(st, o = {}) {
  const h = st.hip, hv = o.heavy ? 1 : 0, lv = o.level ?? 0;
  return { frames: [
    [4, P(st, { hip: [h[0] - 1, h[1]], hn: [1, -6], w: 100, lean: (st.lean || 0) - 3 })],
    [o.hold ?? 9, P(st, { hip: [h[0] - 2, h[1] - 0.5], lean: (st.lean || 0) - 7 - hv * 3, hn: [-4, -11], w: 138, hand: 'fist', hf: st.hf && [st.hf[0] + 3, st.hf[1] - 2], cape: 4, eb: 1 }), { tell: 1 }],
    [2, P(st, { hip: [h[0] - 1, h[1]], lean: (st.lean || 0) - 2, hn: [1, -13], w: 116 })],
    [2, P(st, { hip: [h[0] + 3, h[1] + 1], lean: (st.lean || 0) + 10, fn: [st.fn[0] + 4, -1.5, 'heel'], hn: [15, 1], w: 0 + lv, smear: [116, 0 + lv], cape: 20 }), { hit: true }],
    [o.held ?? 5, P(st, { hip: [h[0] + 4, h[1] + 1.5], lean: (st.lean || 0) + 13, fn: [st.fn[0] + 5, 0], ff: [st.ff[0] - 1, 0, 'tip'], hn: [15, 6], w: -4 - hv * 6 + lv, cape: 22 }), { hit: true }],
    [3, P(st, { hip: [h[0] + 4, h[1] + 1.5], lean: (st.lean || 0) + 14, fn: [st.fn[0] + 5, 0], ff: [st.ff[0] - 1, 0, 'tip'], hn: [14, 7.5], w: -10 - hv * 6 + lv, cape: 18 }), { hit: true }],
    [4, P(st, { hip: [h[0] + 3, h[1] + 1], lean: (st.lean || 0) + 10, fn: [st.fn[0] + 4, 0], hn: [11, 7.5], w: -6 + lv })],
    [5, P(st, { hip: [h[0] + 1, h[1] + 0.5], lean: (st.lean || 0) + 4, hn: [st.hn[0] + 2, st.hn[1] - 1] })],
  ] };
}
// ---- one hand, straight down overhead (a cudgel, a bone, a fist): raised high, brought down in front, bounced
export function smash(st, o = {}) {
  const h = st.hip;
  return { frames: [
    [5, P(st, { hip: [h[0] - 1, h[1]], hn: [0, -10], w: 115, lean: (st.lean || 0) - 4 })],
    [o.hold ?? 12, P(st, { hip: [h[0] - 3, h[1] - 1], lean: (st.lean || 0) - 12, hn: [-3, -17], w: 150, hf: st.hf && [st.hf[0] + 5, st.hf[1] - 6], cape: 2, eb: 1 }), { tell: 1 }],
    [2, P(st, { hip: [h[0] + 1, h[1] + 1], lean: (st.lean || 0) + 4, hn: [9, -12], w: 75, smear: [150, 75] })],
    [2, P(st, { hip: [h[0] + 4, h[1] + 4], lean: (st.lean || 0) + 22, fn: [st.fn[0] + 6, 0], ff: [st.ff[0] - 1, 0, 'tip'], hn: [14, 4], w: -40, smear: [75, -40], cape: 28 }), { hit: true }],
    [8, P(st, { hip: [h[0] + 4, h[1] + 4.5], lean: (st.lean || 0) + 26, fn: [st.fn[0] + 6, 0], ff: [st.ff[0] - 1, 0, 'tip'], hn: [13, 7], w: -62, cape: 22 }), { hit: true, shake: 1 }],
    [6, P(st, { hip: [h[0] + 2, h[1] + 2], lean: (st.lean || 0) + 12, fn: [st.fn[0] + 4, 0], hn: [9, 6], w: -20 })],
    [5, P(st, { hip: [h[0] + 1, h[1] + 0.5] })],
  ] };
}
// ---- overarm throw: the hand back behind the head, the step, released ahead, the arm follows through down
export function throwArm(st, o = {}) {
  const h = st.hip;
  return { frames: [
    [5, P(st, { hip: [h[0] - 1, h[1]], hn: [-2, -4], w: 120, lean: (st.lean || 0) - 4 })],
    [o.hold ?? 10, P(st, { hip: [h[0] - 3, h[1] - 0.5], lean: (st.lean || 0) - 12, fn: [st.fn[0] + 2, 0], ff: [st.ff[0] - 2, 0], hn: [-9, -10], w: 150, hf: [10, -2], handF: 'open', cape: 2 }), { tell: 1 }],
    [2, P(st, { hip: [h[0] + 1, h[1] + 1], lean: (st.lean || 0) + 4, fn: [st.fn[0] + 5, -1.5, 'heel'], hn: [4, -14], w: 70, hf: [4, 6], handF: 'open' })],
    [3, P(st, { hip: [h[0] + 4, h[1] + 2], lean: (st.lean || 0) + 16, fn: [st.fn[0] + 7, 0], ff: [st.ff[0] - 1, 0, 'tip'], hn: [16, -4], w: 10, hand: 'open', gone: true, hf: [-4, 12], cape: 24 }), { rel: 'hand' }],
    [6, P(st, { hip: [h[0] + 4, h[1] + 2.5], lean: (st.lean || 0) + 20, fn: [st.fn[0] + 7, 0], ff: [st.ff[0] - 1, 0, 'tip'], hn: [13, 8], w: -50, hand: 'open', gone: true, hf: [-5, 13] })],
    [6, P(st, { hip: [h[0] + 2, h[1] + 1], lean: (st.lean || 0) + 8, fn: [st.fn[0] + 4, 0], hn: [st.hn[0] + 2, st.hn[1]], gone: o.empty ?? false })],
  ] };
}
// ---- underhand lob (a pot of pitch): swung back low, forward and up, let go high
export function lob(st, o = {}) {
  const h = st.hip;
  return { frames: [
    [5, P(st, { hip: [h[0] - 1, h[1] + 1], hn: [-4, 14], w: -100, lean: (st.lean || 0) + 4 })],
    [o.hold ?? 10, P(st, { hip: [h[0] - 3, h[1] + 2], lean: (st.lean || 0) + 10, fn: [st.fn[0] + 3, 0], ff: [st.ff[0] - 2, 0], hn: [-11, 13], w: -140, hf: [8, 4], cape: 4 }), { tell: 1 }],
    [3, P(st, { hip: [h[0] + 1, h[1] + 1], lean: (st.lean || 0) + 2, hn: [6, 12], w: -60, hf: [-2, 12] })],
    [3, P(st, { hip: [h[0] + 3, h[1]], lean: (st.lean || 0) - 4, fn: [st.fn[0] + 5, 0], ff: [st.ff[0] - 1, 0, 'tip'], hn: [14, -4], w: 50, hand: 'open', gone: true, hf: [-5, 12] }), { rel: 'hand' }],
    [7, P(st, { hip: [h[0] + 3, h[1]], lean: (st.lean || 0) - 6, fn: [st.fn[0] + 5, 0], ff: [st.ff[0] - 1, 0, 'tip'], hn: [12, -9], w: 70, hand: 'open', gone: true, hf: [-5, 12] })],
    [6, P(st, { hip: [h[0] + 1, h[1] + 0.5], gone: o.empty ?? true })],
  ] };
}
// ---- casting: the hands drawn up and the light gathered (the tell), thrust forward and loosed, the recoil
export function cast(st, o = {}) {
  const h = st.hip, R0 = o.R, gl = (r, at = 'mid', off = [0, 0]) => ({ k: 'glow', at, r, R: R0, off });
  const gather = o.high
    ? P(st, { hip: [h[0] - 1, h[1] - 1], lean: (st.lean || 0) - 8, hn: [2, -18], hf: [0, -18], hand: 'open', handF: 'open', w: 95, cape: 10 })
    : P(st, { hip: [h[0] - 2, h[1]], lean: (st.lean || 0) - 6, hn: [3, -3], hf: [5, -5], hand: 'open', handF: 'open', w: 80, cape: 8 });
  const ax = o.high ? [1, -22] : [6, -6];
  return { frames: [
    [6, P(gather, { hn: [gather.hn[0] + 2, gather.hn[1] + 5], hf: [gather.hf[0] + 2, gather.hf[1] + 5], fx: [gl(3, 'mid')] })],
    [8, P(gather, { fx: [gl(4.5, 'mid')] }), { tell: 1 }],
    [o.hold ?? 10, P(gather, { hy: -0.5, fx: [gl(6.5, 'mid'), { k: 'ring', at: 'mid', r: 8, R: R0 }] }), { tell: 1 }],
    [3, P(st, { hip: [h[0] + 3, h[1] + 1], lean: (st.lean || 0) + 12, fn: [st.fn[0] + 4, 0], ff: [st.ff[0] - 1, 0, 'tip'], hn: [17, o.low ? 4 : -3], hf: [15, o.low ? 6 : -1], hand: 'open', handF: 'open', w: o.wRel ?? 5, cape: 22, fx: [gl(5, 'hand', [4, 0])] }), { rel: o.relAt || 'hand' }],
    [6, P(st, { hip: [h[0] + 3, h[1] + 1], lean: (st.lean || 0) + 10, fn: [st.fn[0] + 4, 0], hn: [16, -1], hf: [13, 2], hand: 'open', handF: 'open', w: o.wRel ?? 5, cape: 18 })],
    [8, P(st, { hip: [h[0] + 1, h[1] + 0.5], hn: [st.hn[0] + 3, st.hn[1] - 2] })],
  ], ax };
}
// ---- the crossbow: down on one knee, raised to the shoulder and aimed (held: the tell), loosed with a kick, and the
// slow work of spanning it again on his feet
export function crossbow(b, st, o = {}) {
  const k = -(b.sh + b.ank + 1.5), aim = { hip: [-1, k], lean: 6, fn: [8, 0], ff: [-13, 0, 'tip'], hn: [6, -2], w: 0, nod: 1, grip2: true };
  return { frames: [
    [6, P(st, { hip: [st.hip[0] - 1, st.hip[1] + 4], lean: 10, fn: [7, 0], ff: [-10, 0, 'tip'] })],
    [5, P(st, aim, { hn: [6, 3], w: -6 })],
    [o.hold ?? 22, P(st, aim), { tell: 1 }],
    [3, P(st, aim, { hip: [-2.5, k], lean: 2, hn: [4.5, -3], w: 6, loaded: false, drawn: false }), { rel: 'tip' }],
    [8, P(st, aim, { hn: [5, -2], w: 2, loaded: false, drawn: false })],
    [10, P(st, { hip: [0, st.hip[1] + 2], lean: 14, hn: [6, 10], w: -70, loaded: false, drawn: false, hf: [9, 13], grip2: false })],
    [10, P(st, { hip: [0, st.hip[1] + 2], lean: 16, hn: [5, 8], w: -70, loaded: false, drawn: true, hf: [5, 4], grip2: false, handF: 'fist' })],
    [6, P(st, {})],
  ] };
}
// ---- the bow: an arrow nocked, drawn to the cheek and held (the tell), loosed, the string hand flung back
export function bow(st, o = {}) {
  const a = o.up ?? 18, base = P(st, { hf: [15, -3 - a * 0.12], wf: a, draw: 0 });
  return { frames: [
    [6, P(base, { hn: [10, 0], draw: 0.1 })],
    [6, P(base, { hn: [4, -4], draw: 0.5, nod: 0 })],
    [o.hold ?? 18, P(base, { hn: [-1, -6], draw: 1, lean: (st.lean || 0) - 2 }), { tell: 1 }],
    [3, P(base, { hn: [-5, -7], hand: 'open', draw: 0, arrow: false }), { rel: 'handF' }],
    [8, P(base, { hn: [-6, -4], hand: 'open', draw: 0, arrow: false })],
    [6, P(st, {})],
  ] };
}

// ---- getting about: a jump in three drawn frames and the landing in two, for every body on this rig (the core plays
// them for each hop, ledge climb, gap jump, drop, vault and backstep: [0] while it gathers, [1] rising, [2] falling,
// then land). The feet stay the frame's anchor; the weapon keeps the stance's grip. o.k: how far the body gives (a man
// in plate 0.6 barely leaves the floor; a light runner 1.3), o.arms: the free hands swing for balance
export function jump(b, st, o = {}) {
  const h = st.hip, k = o.k ?? 1, ln = st.lean || 0, sh = (q, d) => q && [q[0] + d[0], q[1] + d[1]], free = o.arms ?? !st.grip2;
  const crouch = P(st, { hip: [h[0] - 1.5, h[1] + 7 * k], lean: ln + 14 * k, fn: [st.fn[0] + 1, 0], ff: [st.ff[0] - 1, 0, 'tip'],
    hn: sh(st.hn, free ? [-4, 3] : [-1, 2]), hf: st.hf && !st.grip2 ? sh(st.hf, free ? [-5, 4] : [-1, 2]) : st.hf, nod: 1, cape: 2, rise: 0 });   // rise 0: a staff's foot goes no deeper than the floor
  const rise = P(st, { hip: [h[0] + 1, h[1] - 1.5 * k], lean: ln + 6 * k, fn: [st.fn[0] + 3, -9 * k, 'air'], ff: [st.ff[0] - 2, -5 * k, 'air'],
    hn: sh(st.hn, free ? [3, -5] : [1, -2]), hf: st.hf && !st.grip2 ? sh(st.hf, free ? [4, -6] : [1, -2]) : st.hf, nod: -1, cape: 8 });
  const fall = P(st, { hip: [h[0], h[1] - 0.5 * k], lean: ln - 3 * k, fn: [st.fn[0] + 4, -2.5 * k, 'tip'], ff: [st.ff[0] - 3, -6 * k, 'air'],
    hn: sh(st.hn, free ? [2, -7] : [1, -3]), hf: st.hf && !st.grip2 ? sh(st.hf, free ? [-3, -8] : [0, -3]) : st.hf, nod: 0, cape: -14 });
  const map = o.map || ((q) => q);
  return { frames: [[6, map(crouch, 0)], [8, map(rise, 1)], [8, map(fall, 2)]] };
}
export function land(b, st, o = {}) {
  const h = st.hip, k = o.k ?? 1, ln = st.lean || 0, sh = (q, d) => q && [q[0] + d[0], q[1] + d[1]], free = o.arms ?? !st.grip2;
  const squash = P(st, { hip: [h[0] + 1, h[1] + 8 * k], lean: ln + 16 * k, fn: [st.fn[0] + 2, 0], ff: [st.ff[0] - 2, 0, 'tip'],
    hn: sh(st.hn, free ? [3, 4] : [1, 3]), hf: st.hf && !st.grip2 ? sh(st.hf, free ? [4, 5] : [1, 3]) : st.hf, nod: 1, cape: 12, rise: 0 });
  const rec = P(st, { hip: [h[0] + 0.5, h[1] + 3 * k], lean: ln + 6 * k, hn: sh(st.hn, [0, 1]), hf: st.hf && !st.grip2 ? sh(st.hf, [0, 1]) : st.hf, cape: 14, rise: 0 });
  const map = o.map || ((q) => q);
  return { frames: [[4, map(squash, 0)], [6, map(rec, 1)]] };
}
// every kind of a family that walks gets the pair, from its idle's first pose (its guard) unless it has its own;
// skip: kinds that never touch a floor, o[kind]: options
export function traverse(D, skip = [], o = {}) {
  for (const [id, K] of Object.entries(D)) {
    if (skip.includes(id) || !K.anims || !K.anims.idle || !K.look || !K.look.b) continue;
    const st = K.anims.idle.frames[0][1], q = o[id] || {};
    if (!K.anims.jump) K.anims.jump = jump(K.look.b, st, q);
    if (!K.anims.land) K.anims.land = land(K.look.b, st, q);
  }
  return D;
}
