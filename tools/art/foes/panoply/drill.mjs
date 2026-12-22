// The drill every armour shares, given over his own stance: the breath of an idle, the recoil, the fall. Each is told how
// heavy he is and which way he goes; what makes a knight himself (his blows) is keyed in his own file.
import { f, collapse } from './rig.mjs';
const off = (a, d) => a && [a[0] + d[0], a[1] + d[1], a[2]];
// breath: the plate settles from the top down and lifts; the hands a beat behind it
export function breath(P, dur, o = {}) { const S = P(), dn = (n) => ({ ...(S.hn ? { hn: off(S.hn, [0, -n]) } : {}), ...(S.hf ? { hf: off(S.hf, [0, -n]) } : {}) }), k = o.keys || [{}, { hy: -1 }, { hy: -1, eye: 1, ha: (S.ha || 0) + 9, hyaw: 58, ...dn(1) }, dn(1)]; return { loop: true, frames: dur.map((d, i) => f(d, P({ ...k[i % k.length], ...(o.each ? o.each(i) : {}) }))) }; }
// struck: thrown open and back, a stagger, his feet under him again. h: how far it moves him (1 a man, 0.6 a great armour)
export function recoil(P, dur, o = {}) {
  const h = o.h ?? 1, S = P(), hn = S.hn || [9, 30, 10], w = S.w ?? 90, two = S.both !== undefined, pole = w > 150 ? 7 : 0, armF = two ? {} : { hf: o.hf || [15 * h + 2, 43, -8], handF: o.handF || 'open' };
  const a = { hip: [-4 * h, 32.2], lean: -15 * h, curl: -9 * h, yaw: (S.yaw ?? 32) + 26 * h, hn: o.hn ? [o.hn[0] + pole, o.hn[1], o.hn[2]] : [hn[0] - 13 * h + pole, hn[1] + 8 * h, (hn[2] ?? 9) + 3], w: w + (o.dw ?? 34) * h, ha: -10 * h, fn: [9, 3 * h, -20 * h], ff: [-7, 0, 0], ...armF, ...(o.a || {}) };
  const b = { hip: [-4 * h, 31], lean: 7 * h, curl: 4 * h, yaw: (S.yaw ?? 32) + 12, hn: [hn[0] - 7 * h + pole, hn[1] - 4, hn[2]], w: w + (o.dw ?? 34) * 0.5, ha: 10 * h, fn: [3, 0, 0], ff: [-11, 1.4, 20], ...(two ? {} : { hf: [11, 30, -9] }), ...(o.b || {}) };
  const c = { hip: [-1, 33], lean: (S.lean || 0) + 2, ...(o.c || {}) }; return { loop: false, frames: [a, b, c].slice(0, dur.length).map((p, i) => f(dur[i], P(p))) };
}
// the fall. o: way 'fore' (on his face) or 'back' (over on his back), drop [x, h, angle] where his weapon comes to lie, thin (extra pose fields kept throughout), roll (px the helm goes)
export function fall(P, o = {}) {
  const S = P(), h = o.h ?? 1, back = o.way === 'back', D = o.drop || [16, 1.6, 88], nil = { wn: null, both: undefined, handN: 'open', handF: 'open', shield: null, ...(o.keep || {}) }, gone = { ...nil, floorW: D }, r = recoil(P, [4, 7, 5], o.hurt || {}).frames, roll = o.roll ?? 1, HF = (x, y) => ({ hn: [x, y, 10], hf: [x - 2, y, -9] });
  const reel = { ...r[0].p, lean: r[0].p.lean - 5, eye: 1 }, stagger = P({ hip: [-6, 31], lean: 6, curl: 8, yaw: 30, ...(S.both !== undefined ? {} : { hf: [6, 22, -9] }), hn: [7, 23, 10], w: S.w > 120 ? 130 : 70, ha: 14, fn: [2, 0, 0], ff: [-12, 0, 0], eye: 2, ...(o.stagger || {}) });
  const buckle = P({ ...gone, floorW: [D[0] - 3, D[1] + 9, D[2] > 90 ? D[2] + 24 : D[2] - 26], hip: [-4, 24], lean: 14, curl: 14, yaw: 28, ...HF(8, 18), ha: 18, fn: [6, 0, 0], ff: [-10, 2, 34], eye: 2 });
  if (back) {
    const kneel = P({ ...gone, hip: [-5, 17], lean: 2, curl: 10, yaw: 30, ...HF(4, 8), ha: 18, fn: [8, 0, 0], ff: [-15, 1, 62], eye: 3 });
    const s0 = P({ ...gone, hip: [-7, 13], lean: -26, curl: 2, yaw: 34, ...HF(-8, 16), fn: [9, 0, 0], ff: [-1, 0, 40] }), s1 = P({ ...gone, hip: [-8, 9], lean: -58, curl: -4, yaw: 36, ...HF(-22, 10), fn: [12, 0.5, -10], ff: [4, 0, 30] }), heap = P({ ...gone, hip: [-9, 6.4], lean: -86, curl: -4, yaw: 38, hn: [-34, 2.5, 12], hf: [-14, 2, -11], fn: [22, 1.4, -62], ff: [19, 1, -70] });
    return collapse({ reel, stagger, buckle, kneel, sink: [s0, s1], heap, path: [[-6, 30, -40], [2, 18, 20], [12, 7, 80], [19, 9, 140], [26 * roll, 5.6, 196]], wisp: [-14, 26], pts: [[-6, -20], [-28, -6]], oath: o.oath });
  }
  const kneel = P({ ...gone, hip: [-5, 15.5], lean: 12, curl: 16, yaw: 28, ...HF(6, 6), ha: 24, fn: [9, 0, 0], ff: [-17, 1, 66], eye: 3 }), s0 = P({ ...gone, hip: [-5, 14], lean: 24, curl: 18, ...HF(10, 4), fn: [9, 0, 0], ff: [-18, 1, 68] }), s1 = P({ ...gone, hip: [-4, 11], lean: 52, curl: 16, yaw: 20, ...HF(21, 3), fn: [6, 0, 10], ff: [-19, 1, 70] });
  const heap = P({ ...gone, hip: [-3, 6.5], lean: 86, curl: 4, yaw: 8, hn: [28, 2, 9], hf: [24, 2, -10], pn: [0, -1, 0.6], fn: [-31, 1, 74], ff: [-34, 1, 74], fnz: 6 });
  return collapse({ reel, stagger, buckle, kneel, sink: [s0, s1], heap, path: [[14, 26, 60], [24, 12, 120], [33, 7, 170], [40, 9, 220], [44 * roll, 5.5, 262]], wisp: [10, 36], pts: [[16, -14], [30, -4]], oath: o.oath });
}
// a run: both feet off the floor between strides. n keys, adv px a key
export const sprint = (P, n, adv, dur, each) => { const foot = (i) => { i = ((i % n) + n) % n; const pl = n / 3, X0 = 13; if (i < pl) return [X0 - adv * i, i >= pl - 1 ? 2 : 0, i >= pl - 1 ? 26 : 0]; const t = (i - pl + 1) / (n - pl + 1), xe = X0 - adv * (pl - 1); return [xe + (X0 - xe) * (t * t * (3 - 2 * t)) - Math.sin(t * Math.PI) * 5, Math.sin(Math.min(1, t * 1.15) * Math.PI) * 9 + 1.5, 58 * (1 - t) - 16 * t]; };
  return { loop: true, frames: Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 4; return f(dur, P({ hip: [2, 32.4 + Math.sin(a) * 1.2], fn: foot(i), ff: foot(i + n / 2), ...each(i, Math.sin(a), Math.cos(a / 2)) }), { adv }); }) }; };

// the same fall told in fewer keys, for the families whose dead were given fewer: which keys of the fourteen, and their ticks
export const fallIn = (P, o, ix, dur) => { const F = fall(P, o).frames; return { loop: false, frames: ix.map((i, j) => { const q = { ...F[i], dur: dur[j] }; delete q.ev; delete q.pt; return q; }) }; };
