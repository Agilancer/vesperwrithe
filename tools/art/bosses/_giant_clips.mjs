// The Unburied Giant's hand and what it does, keyed on the figure of _giant.mjs. Skipped by tools/bake_packs.mjs.
// A clip is a list of keys, [pose, ticks, pictures on the way to it, how it is eased, its name]; the pictures between two keys are made here, and the names go into the atlas (`key`), so that the fight
// counts from names and never from numbers. His hand is never only a hand: it is a little man who has shoes, and walks with his weight on them, and looks where he is going; it is a goose, all neck.
// Between one and the next it goes back into the dark and changes. (He thinks that nobody can see that part.)
import { BASE, tipOf } from './_giant.mjs';
import { rad } from './_solid.mjs';
const { sin, cos, max, PI, round } = Math, EASE = { '': (t) => t, in: (t) => t * t, in3: (t) => t ** 3, out: (t) => 1 - (1 - t) * (1 - t), io: (t) => t * t * (3 - 2 * t) }, STEPS = /^(sI|sM|loose|crown|smear|streak)$/;
const mv = (x, y, t) => (typeof x === 'number' && typeof y === 'number' ? +(x + (y - x) * t).toFixed(2) : Array.isArray(x) && Array.isArray(y) && x.length === y.length ? x.map((v, i) => mv(v, y[i], t)) : t < 0.5 ? x : y ?? null);
const FIN = /^[IMRL]$/, tipFor = (p, k) => { const m = tipOf(p)['tip' + k]; return [+m[0].toFixed(1), +(-m[1]).toFixed(1), +m[2].toFixed(1)]; };
// a finger that is set down in one pose and bent in the other goes between them by where its end is
const mix = (a, b, t) => { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { if (STEPS.test(k)) { o[k] = t < 0.5 ? a[k] : b[k]; continue; } if (FIN.test(k)) { const p = a[k], q = b[k], A = Array.isArray(p), B = Array.isArray(q); if (A && B) { o[k] = mv(p.concat(0).slice(0, 4), q.concat(0).slice(0, 4), t); continue; } const x = A ? { to: tipFor(a, k), b: p[2] } : p, y = B ? { to: tipFor(b, k), b: q[2] } : q; o[k] = { to: mv(x.to, y.to, t), b: mv(x.b || 0, y.b || 0, t) }; continue; } o[k] = mv(a[k], b[k], t); } return o; };
function clip(L, o = {}) {
  const d = [], p = [], key = {}; let was = o.from || null;
  for (const [q, T, n = 1, ease = '', name] of L) { for (let i = 1; i <= n; i++) { p.push(was && i < n ? { ...mix(was, q, EASE[ease](i / n)), smear: null, streak: null } : q); d.push(max(1, round((T * i) / n) - round((T * (i - 1)) / n))); } was = q; if (name) key[name] = p.length - 1; }
  return { d, p, key, loop: !!o.loop };
}
const path = (a, b, k, e = 'in', n = 9, from = 0) => Array.from({ length: n + 1 }, (_, i) => { const t = from + (1 - from) * i / n, m = tipOf(mix(a, b, EASE[e](t)))[k]; return m ? [+m[0].toFixed(1), +(-m[1]).toFixed(1)] : null; }).filter(Boolean);
const swept = (a, b, k, w, side = 1, o = {}) => ({ ...b, smear: [[path(a, b, k, o.e, 9, o.from || 0), w, side]] });

export const STRIDE = 46;
const step = (u, S, up, st = 0.58) => { const t = ((u % 1) + 1) % 1; if (t < st) return [S * (0.5 - t / st), 0]; const k = (t - st) / (1 - st); return [S * (-0.5 + k * k * (3 - 2 * k)), up * sin(k * PI) ** 0.8]; };
const T = (o = {}) => ({ ...BASE, ...o }), A = 12;   // (A: how high the end of a finger is that has a shoe on it, and the shoe on the floor)
const man = ({ w = BASE.w, ...o } = {}, i = [22, 0], m = [-10, 0], bi = 8, bm = 8) => T({ I: { to: [i[0], A + i[1], 16], b: bi }, M: { to: [m[0], A + m[1], 2], b: bm }, w: [w[0], w[1] + 7, w[2]], ...o });
// the shapes: hands that are other things
const NECK = [-36, 17, -30], FLAT = { I: [4, 6, 6, 8], M: [2, 6, 6, 1], R: [4, 6, 6, -5], L: [8, 8, 8, -14], T: [22, 40, 8, 6] }, SHUT = { I: [80, 98, 56, 0], M: [82, 98, 56, 0], R: [84, 98, 56, 0], L: [86, 98, 56, 0], T: [36, 4, -24, 12] }, NONE = { sI: 0, sM: 0 };
const BILL = (g) => ({ I: [13 - g * 0.6, 15, 7, 1], M: [14 - g * 0.6, 14, 7, 0], R: [16 - g * 0.6, 14, 7, 0], L: [19 - g * 0.6, 15, 9, -1], T: [3 + g * 0.8, 10 + g * 0.3, 6 - g * 0.1, 6] });   // g: how far its beak is open
const goose = (o = {}, g = 0) => T({ ...NONE, neck: 0.62, w: [-6, 108, 8], y: 24, t: 2, r: 14, el: NECK, ...BILL(g), ...o });
const palm = (o = {}) => T({ ...NONE, w: [-46, 104, 0], y: 26, t: 2, r: 24, el: [-92, 58, -66], ...FLAT, ...o }), fist = (o = {}) => T({ ...NONE, w: [-34, 38, 0], y: 26, t: 14, r: 18, el: [-88, 46, -58], ...SHUT, ...o });
const DISH = (k) => ({ I: [6 + 66 * k, 22 + 54 * k, 22 + 22 * k, 6 - 5 * k], M: [4 + 70 * k, 22 + 54 * k, 22 + 22 * k, 1], R: [4 + 72 * k, 24 + 54 * k, 24 + 20 * k, -5 + 4 * k], L: [8 + 68 * k, 26 + 54 * k, 24 + 20 * k, -13 + 10 * k], T: [6 + 36 * k, 12 - 2 * k, 14 + 22 * k, 10 + 24 * k] });   // his palm turned up, and his fingers with it: a dish. k: how far they are shut over it
const cup = (o = {}) => T({ ...NONE, neck: 0.6, w: [-52, 14, 0], y: 14, t: -2, r: 208, el: [-126, 17, -30], ...DISH(0), ...o });
const dark = (p, k, dx = -14, dh = -20) => ({ ...p, w: [p.w[0] + dx * k, p.w[1] + dh * k, p.w[2] - 30 * k], tuck: 0.3 * k, ...Object.fromEntries(['I', 'M'].filter((q) => !Array.isArray(p[q])).map((q) => [q, { ...p[q], to: [p[q].to[0] + dx * k, p[q].to[1], p[q].to[2] - 20 * k] }])) });
const away = (p) => [[dark(p, 1), 4, 1, 'in'], [dark(p, 2), 4], [dark(p, 3), 4, 1, '', 'gone']], out = (p) => [[dark(p, 3), 4], [dark(p, 2), 4, 1, '', 'out'], [dark(p, 1), 4], [p, 5, 1, 'out']];

export function clips() {
  const C = {}, B = {};
  // ---------------------------------------------------------------- the little man
  C.idle = clip([[man(), 14], [man({ w: [-4, 110.6, 0] }), 12], [man({ w: [-5, 111, 0], t: 82 }, [23, 5], [-10, 0], -8), 5, 1, '', 'tap'], [man({ w: [-5, 111, 0], t: 82 }), 6], [man({ w: [-5, 111, 0], t: 82 }, [23, 5], [-10, 0], -8), 5], [man({ w: [-4, 112, 0], y: 34 }), 16], [man({ w: [-3, 111, 0], y: 26, T: [30, 26, 22, 18] }), 14]], { loop: 1 });
  C.walk = clip(Array.from({ length: 8 }, (_, i) => { const u = i / 8, a = step(u, STRIDE * 0.58, 15), b = step(u + 0.5, STRIDE * 0.58, 15), s = sin(u * 2 * PI), c = cos(u * 4 * PI + 0.6); return [man({ w: [1, 111 + 2.6 * c, 0], t: 86, y: 30 + 7 * s, r: 5 * s, T: [34 - 12 * s, 24, 24, 20] }, [5 + a[0], a[1]], [3 + b[0], b[1]], a[1] > 1 ? 22 : 8, b[1] > 1 ? 22 : 8), 6]; }), { loop: 1 });
  C.turn = clip([[man({ y: 52, w: [-2, 106, 0], T: [46, 20, 26, 20] }, [14, 0], [-6, 0], 16, 16), 4], [man({ y: 78, w: [0, 120, 0] }, [6, 12], [-3, 12], 16, 16), 4], [man({ y: 88, w: [0, 122, 0] }, [4, 14], [-4, 14], 16, 16), 4, 1, '', 'half'], [man({ y: 60, w: [0, 116, 0] }, [10, 6], [-4, 8], 12, 12), 4], [man({ y: 34, w: [-3, 105, 0] }, [20, 0], [-10, 0], 16, 16), 5]]);
  // a kick, with a run at it, and his boot goes too
  const K0 = man({ w: [0, 105, 0], t: 98, y: 36, T: [10, 40, 16, 20] }, [-30, 26], [6, 0], 30, 14), K1 = man({ w: [-2, 107, 0], t: 102, y: 38, T: [4, 46, 14, 18] }, [-38, 34], [7, 0], 34, 14), K2 = man({ w: [-10, 112, 0], t: 66, y: 22, T: [56, 10, 26, 26] }, [58, 34], [2, 0], -6, 4), KM = man({ w: [-2, 108, 0], t: 84, y: 28 }, [18, 4], [5, 0], 4, 10);
  C.kickWind = clip([[man({ w: [-2, 104, 0], t: 88 }, [12, 0], [2, 0], 14, 14), 6], [K0, 10, 2, 'out'], [K1, 6]], { from: man() });
  C.kickHold = clip([[K1, 5], [man({ w: [-3, 106, 0], t: 102, y: 38, T: [4, 48, 14, 18] }, [-39, 36], [7, 0], 34, 14), 5]], { loop: 1 });
  C.kick = clip([[{ ...KM, smear: null }, 2], [{ ...K2, smear: [[path(K1, KM, 'tipI', '', 5, 0.35).concat(path(KM, K2, 'tipI', '', 6).slice(1)), 15, -1]] }, 4, 1, '', 'hit'], [{ ...K2, sI: 0, w: [-14, 114, 0], t: 60, smear: null }, 6, 1, '', 'off'], [man({ sI: 0, w: [-10, 104, 0], t: 70, y: 30 }, [44, 26], [2, 0], 10, 16), 7, 1, '', 'land'], [man({ sI: 0, w: [-4, 110, 0], t: 80 }, [26, 24], [0, 0], 30, 8), 7]]);
  const HP = (h, k = 0, o = {}) => man({ sI: 0, w: [-3, 107 + h, 0], t: 80 + k * 5, y: 32, T: [30 + k * 14, 34 - k * 10, 20, 20], ...o }, [24, 28 + h * 0.8], [0, h], 38, h > 3 ? 20 : 12);
  C.hop = clip([[HP(-4), 5], [HP(8, 1), 5], [HP(15, 1), 6], [HP(6), 5], [HP(-5), 5, 1, '', 'thud'], [HP(0, -1), 10]], { loop: 1 });
  C.bootOn = clip([[HP(2, 0, { t: 84 }), 6], [man({ sI: 0, w: [-2, 116, 0], t: 82 }, [26, 30], [0, 2], 0, 4), 7], [man({ sI: 0, w: [-2, 112, 0], t: 82 }, [26, 14], [0, 0], 0, 6), 5], [man({ w: [-2, 106, 0], t: 82 }, [26, 0], [0, 0], 4, 12), 6, 1, '', 'in'], [man({ w: [-3, 112, 0], t: 82 }, [26, 12], [-4, 0], 0, 8), 6], [man({ w: [-4, 107, 0], t: 82 }, [24, 0], [-8, 0], 8, 12), 6, 1, '', 'stamp'], [man(), 6]]);
  C.sink = clip(away(man())); C.rise = clip(out(man()));

  // ---------------------------------------------------------------- the goose
  const G0 = goose(), GB = goose({ w: [-46, 116, 4], t: -12, el: [-52, 17, -30] }, 44), GS = goose({ w: [54, 66, 16], t: 0, y: 14, r: 10, el: [-26, 17, -30] }, 0), GM = goose({ w: [14, 82, 12], t: -4, y: 18, el: [-34, 17, -30] }, 40);
  C.gooseUp = clip([[dark(goose({ w: [-14, 40, 0], t: -60 }), 2, 0, 0), 5], [goose({ w: [-10, 78, 4], t: -34, tuck: 0.2 }), 5], [goose({ w: [-6, 112, 8], t: -14 }), 6, 1, 'out'], [goose({ t: 6 }, 10), 6], [goose({ w: [-6, 110, 8], t: -8 }, 46), 7, 1, '', 'honk'], [G0, 6]]);
  C.goose = clip([[G0, 12], [goose({ w: [-7, 107, 8], t: 5, y: 32 }), 10], [goose({ w: [-5, 109, 8], t: -3, y: 18 }, 8), 12]], { loop: 1 });
  C.snapWind = clip([[goose({ w: [-22, 114, 6], t: -6 }, 26), 6], [GB, 8, 2, 'out']], { from: G0 });
  C.snapHold = clip([[GB, 5], [{ ...GB, w: [-48, 115, 4], t: -14, ...BILL(47) }, 5]], { loop: 1 });
  C.snap = clip([[GM, 2], [{ ...GS, streak: [[-24, 84, 34, 80, 3], [-34, 66, 40, 64, 4], [-14, 48, 60, 48, 3]] }, 4, 1, '', 'hit'], [{ ...GS, w: [48, 68, 16], ...BILL(2), streak: null }, 5], [goose({ w: [22, 88, 12], t: 8, el: [-32, 17, -30] }, 6), 6], [G0, 7]]);
  const PB = goose({ w: [-14, 128, 8], t: 26, el: [-36, 17, -30] }, 26), PD = goose({ w: [44, 86, 14], t: 58, y: 14, r: 10, el: [-26, 17, -30] }, 4);
  C.peckWind = clip([[goose({ w: [-10, 120, 8], t: 0 }, 40), 7], [PB, 8, 2, 'out']], { from: G0 });
  C.peckHold = clip([[PB, 5], [{ ...PB, w: [-16, 130, 8], t: 24 }, 5]], { loop: 1 });
  C.peck = clip([[goose({ w: [14, 112, 12], t: 46, y: 18, el: [-32, 17, -30] }, 24), 2], [swept(PB, PD, 'tipM', 14, 1, { from: 0.15 }), 4, 1, '', 'hit'], [{ ...PD, w: [42, 82, 14], smear: null }, 10], [goose({ w: [34, 88, 14], t: 44, el: [-30, 17, -30] }, 12), 6]]);
  const CH = (g, t, y, o = {}) => goose({ w: [22, 84, 12], t, y, el: [-30, 17, -30], ...o }, g);   // it has found something, and is thinking about it
  C.chew = clip([[CH(16, 26, 16), 6], [CH(2, 24, 14), 6], [CH(18, 26, 16), 6], [CH(2, 24, 18), 6], [CH(16, 20, 30, { w: [18, 92, 12] }), 7, 1, '', 'look'], [CH(2, 18, 40, { w: [18, 94, 12] }), 12], [CH(14, 20, 34, { w: [18, 92, 12] }), 6], [CH(2, 22, 20), 7]], { loop: 1 });
  C.gooseDown = clip([[goose({ w: [-4, 100, 6], t: -10 }, 30), 6, 1, '', 'honk'], [goose({ w: [-8, 72, 0], t: -30, tuck: 0.25 }), 5], [goose({ w: [-14, 40, -10], t: -50, tuck: 0.55 }), 5], [goose({ w: [-18, 26, -20], t: -60, tuck: 0.85 }), 4]]);

  // ---------------------------------------------------------------- there, there
  const TK = [6, 12, 10, 10], P0 = palm({ T: TK, lit: 0.1 }), P1 = palm({ w: [-46, 108, 0], t: 1, r: 30, I: [0, 5, 4, 9], M: [-2, 5, 4, 2], R: [0, 5, 4, -6], L: [4, 7, 6, -15], T: TK, lit: 0.12 }), PF = palm({ w: [-46, 15, 0], t: 2, el: [-92, 38, -62] });
  C.palmUp = clip([[dark(palm({ w: [-50, 60, 0] }), 2, 0, 0), 5], [palm({ w: [-48, 88, 0], tuck: 0.2 }), 5], [P0, 7, 1, 'out']]);
  C.patHold = clip([[P1, 6], [{ ...P1, w: [-46, 110, 0], t: 0 }, 6]], { loop: 1 });
  C.pat = clip([[palm({ w: [-46, 74, 0], t: 4, I: [-10, 4, 4, 10], M: [-12, 4, 4, 2], R: [-10, 4, 4, -6], L: [-6, 6, 6, -16] }), 2], [{ ...PF, smear: null }, 4, 1, '', 'hit'], [{ ...PF, w: [-46, 17, 0] }, 5]]);
  C.patUp = clip([[palm({ w: [-46, 40, 0], t: 10, el: [-92, 46, -62] }), 5], [palm({ w: [-46, 84, 0], t: 6 }), 6], [P1, 6, 1, 'out']]);
  const DR = (i, m, r, l) => ({ ...PF, w: [-46, 16, 0], t: 4, I: [4 - i, 6 + i, 6, 8], M: [2 - m, 6 + m, 6, 1], R: [4 - r, 6 + r, 6, -5], L: [8 - l, 8 + l, 8, -14] });
  C.lie = clip([[DR(0, 0, 0, 0), 20], [DR(0, 0, 0, 22), 4], [DR(0, 0, 22, 0), 4, 1, '', 'drum'], [DR(0, 22, 0, 0), 4], [DR(22, 0, 0, 0), 4], [DR(0, 0, 0, 0), 12], [DR(0, 0, 0, 22), 4], [DR(0, 0, 22, 0), 4], [DR(0, 22, 0, 0), 4], [DR(22, 0, 0, 0), 4]], { loop: 1 });
  C.lieOff = clip([[palm({ w: [-50, 24, -10], t: 6, el: [-92, 38, -62], tuck: 0.2 }), 5], [palm({ w: [-58, 30, -20], t: 8, el: [-92, 38, -62], tuck: 0.5 }), 5], [palm({ w: [-66, 34, -30], t: 8, el: [-92, 38, -62], tuck: 0.85 }), 4]]);

  // ---------------------------------------------------------------- a marble, off the end of a finger: along the floor, or at the height of a man's hat
  const FK = (h, o = {}) => T({ ...NONE, w: [-40, h, 0], y: h > 50 ? 16 : 24, t: h > 50 ? -20 : 12, r: h > 50 ? 26 : 4, el: [-88, h > 50 ? 30 : 48, -58], I: [46, 86, 40, 6], M: [70, 84, 36, 0], R: [82, 98, 50, 0], L: [84, 98, 54, 0], T: h > 50 ? [16, 12, 30, 40] : [30, 26, 36, 34], ...o }), GO = { I: [30, 30, 14, 8], M: [2, 4, 4, 0], T: [38, 12, 30, 30] };
  for (const [n, h] of [['lo', 28], ['hi', 62]]) {
    C[n + 'Wind'] = clip([[dark(FK(h, { I: [30, 40, 20, 6], M: [36, 50, 20, 0] }), 2, 0, 0), 5], [FK(h, { tuck: 0.2, I: [36, 60, 30, 6], M: [50, 60, 24, 0] }), 5], [FK(h), 7, 1, 'out']]);
    C[n + 'Hold'] = clip([[FK(h), 5], [FK(h, { w: [-41, h + 0.6, 0], M: [72, 86, 36, 0] }), 5]], { loop: 1 });
    C[n + 'Go'] = clip([[swept(FK(h), FK(h, GO), 'tipM', 10, 1), 4, 1, '', 'hit'], [FK(h, { ...GO, w: [-44, h + 3, 0] }), 8], [FK(h, { I: [36, 60, 30, 6], M: [40, 50, 24, 0] }), 6]]);
  }

  // ---------------------------------------------------------------- shut
  const S0 = fist(); C.fistIn = clip([[dark(fist({ I: [40, 60, 30, 0], M: [42, 60, 30, 0], R: [44, 62, 30, 0], L: [46, 64, 30, 0] }), 2, 0, 0), 5], [fist({ tuck: 0.2, w: [-36, 44, 0], I: [60, 80, 40, 0], M: [62, 80, 40, 0], R: [64, 82, 44, 0], L: [66, 84, 44, 0] }), 5], [S0, 7, 1, '', 'shut']]);
  C.fist = clip([[S0, 16], [fist({ w: [-34, 39, 0], T: [66, 10, 40, 40] }), 12], [fist({ w: [-34, 46, 0], t: 8 }), 5], [fist({ w: [-34, 37, 0], t: 16 }), 6, 1, '', 'knock'], [fist({ w: [-34, 46, 0], t: 8 }), 5], [fist({ w: [-34, 37, 0], t: 16 }), 8, 1, '', 'knock2']], { loop: 1 });
  C.thumpWind = clip([[fist({ w: [-34, 34, 0], t: 18 }), 6], [fist({ w: [-32, 78, 0], t: 2, el: [-84, 40, -58] }), 6], [fist({ w: [-30, 108, 0], t: -10, el: [-80, 44, -58] }), 8, 1, 'out']], { from: S0 });
  C.thumpHold = clip([[fist({ w: [-30, 108, 0], t: -10, el: [-80, 44, -58] }), 5], [fist({ w: [-31, 110, 0], t: -12, el: [-80, 44, -58] }), 5]], { loop: 1 });
  C.thump = clip([[fist({ w: [-32, 72, 0], t: 8 }), 2], [fist({ w: [-34, 34, 0], t: 18 }), 5, 1, '', 'hit'], [fist({ w: [-34, 38, 0], t: 14 }), 9]]);
  // struck on the knuckles: it flies open; and then it is all sting
  const O0 = { I: [-14, 10, 8, 16], M: [-18, 8, 8, 4], R: [-14, 10, 8, -9], L: [-8, 14, 10, -24], T: [4, 62, 4, 4] }, ST = (a, h, y, f) => T({ ...NONE, w: [-34, h, 0], y, t: a, r: 40, el: [-80, 34, -58], I: [20 + f, 30, 14, 8], M: [24 - f, 32, 14, 1], R: [24 + f, 34, 14, -5], L: [28 - f, 34, 14, -14], T: [30 + f, 30, 16, 14] });
  C.sprung = clip([[T({ ...NONE, w: [-38, 62, 0], y: 34, t: -24, r: 50, el: [-84, 40, -58], ...O0 }), 5, 1, '', 'open'], [T({ ...NONE, w: [-40, 82, 0], y: 40, t: -40, r: 60, el: [-84, 40, -58], ...O0 }), 12], [ST(0, 76, 34, 0), 6]]);
  C.sting = clip([[ST(28, 74, 24, 12), 4], [ST(6, 80, 40, -8), 4, 1, '', 'shake'], [ST(30, 74, 22, 10), 4], [ST(4, 80, 42, -10), 4], [ST(26, 76, 26, 8), 4], [ST(10, 78, 36, -4), 5], [ST(44, 82, 30, 0), 18, 1, 'out', 'look'], [ST(40, 82, 30, 6), 8]], { loop: 1 });
  C.stingOff = clip(away(ST(20, 74, 30, 0)));

  // ---------------------------------------------------------------- he is asleep, and the shoes have been put by for the night. Somebody has come in at the door
  const Z = [[0, 60, 0], [1, 36, 0]], LZ = (o = {}) => palm({ w: [-66, 15, -6], t: 3, r: 20, el: [-112, 30, -60], loose: Z, I: [16, 26, 16, 6], M: [16, 28, 16, 0], R: [18, 30, 16, -4], L: [20, 32, 18, -12], T: [22, 30, 14, 10], ...o });
  C.listen = clip([[LZ(), 44], [LZ({ w: [-66, 16.4, -6] }), 34], [LZ({ L: [10, 20, 12, -12] }), 5, 1, '', 'twitch'], [LZ(), 26], [LZ({ w: [-66, 16.4, -6] }), 30]], { loop: 1 });
  const RS = (o) => T({ ...NONE, loose: Z, w: [-26, 84, 0], y: 28, t: 54, el: [-60, 60, -66], ...o });
  C.wake = clip([[LZ({ I: [-6, 10, 6, 6], M: [16, 28, 16, 0] }), 8, 1, '', 'hears'], [LZ({ I: [-10, 8, 4, 8], M: [-8, 10, 6, 0], R: [-4, 12, 8, -5], L: [2, 14, 10, -14] }), 22], [LZ({ w: [-60, 40, -4], t: 14, y: 40 }), 7], [RS({ I: [12, 20, 10, 4], M: [30, 30, 14, 0] }), 8, 1, 'io', 'up'],
    [RS({ w: [-14, 98, 0], t: 70, I: { to: [44, 34, 14], b: 6 }, M: { to: [18, 38, 2], b: 10 } }), 9], [RS({ w: [-12, 96, 0], t: 72, I: { to: [58, 30, 14], b: 2 }, M: { to: [20, 40, 2], b: 10 } }), 8], [RS({ w: [6, 100, 0], t: 74, sI: 1, loose: [[1, 36, 0]], I: { to: [58, 12, 14], b: 6 }, M: { to: [28, 40, 2], b: 10 } }), 7, 1, '', 'boot'],
    [RS({ w: [16, 108, 0], t: 78, sI: 1, loose: [[1, 36, 0]], I: { to: [58, 12, 14], b: 6 }, M: { to: [34, 34, 2], b: 4 } }), 8], [RS({ w: [18, 104, 0], t: 78, sI: 1, sM: 1, loose: null, I: { to: [58, 12, 14], b: 6 }, M: { to: [36, 12, 2], b: 8 } }), 8, 1, '', 'shoe'], [man({ w: [38, 104, 0], t: 82 }, [60, 0], [34, 0], 14, 14), 8], [man({ w: [36, 118, 0], t: 76, T: [10, 44, 10, 10] }, [58, 0], [34, 0], -4, 0), 12, 1, 'out', 'tall'], [man({ w: [38, 104, 0], t: 90, T: [40, 14, 30, 26] }, [58, 0], [34, 0], 14, 14), 10, 1, '', 'bow'], [man({ w: [36, 112, 0] }, [60, 0], [32, 0]), 10]]);

  // ================================================================ after half his life: two of them, and he can see
  // the crown of the arch, taken hold of from under
  const GR = (h, o = {}) => T({ ...NONE, neck: 0.6, w: [0, h, -10], y: -80, t: -76, r: 0, el: [-16, 17, -40], I: [20, 24, 20, 5], M: [18, 24, 20, 1], R: [20, 26, 20, -4], L: [24, 28, 22, -9], T: [20, 40, 20, 20], ...o });
  B.gripUp = clip([[dark(GR(40), 2, 0, 0), 5], [GR(64, { tuck: 0.2 }), 5], [GR(84), 6, 1, '', 'has']]); B.grip = clip([[GR(83), 5], [GR(81, { y: -76 }), 5]], { loop: 1 }); const PL = (h, k, o = {}) => GR(h, { t: -76 + k, el: [-16 - k * 0.6, 17, -40], I: [20 + k, 24 + k * 1.6, 20 + k, 5], M: [18 + k, 24 + k * 1.6, 20 + k, 1], R: [20 + k, 26 + k * 1.6, 20 + k, -4], L: [24 + k, 28 + k * 1.6, 22 + k, -9], ...o });
  B.pull = clip([[PL(84, 0), 3], [PL(81, 10), 3, 1, 'in'], [PL(79, 14), 3, 1, '', 'tug'], [PL(80, 13, { y: -77 }), 3], [PL(79, 15, { y: -82 }), 3], [PL(80, 13, { y: -78 }), 3], [PL(80, 10), 4], [PL(83, 4), 6]]); B.torn = clip([[PL(78, 16), 4], [PL(76, 18, { y: -74 }), 8]]);
  // rock, paper, scissors
  const GF = (h, t, o = {}) => T({ ...NONE, w: [-38, h, 0], y: 24, t, r: 30, el: [-92, 40, -58], ...SHUT, ...o });
  B.count = clip([[GF(64, -4), 7], [GF(86, -24), 7], [GF(50, 8), 6, 1, '', 'beat'], [GF(56, 2), 6]], { loop: 1 });
  B.rock = clip([[GF(62, 0), 4], [GF(58, 4), 8]], { loop: 0 }); const SC = (g, o = {}) => GF(60, 0, { I: [6 + g, 4, 4, 0], M: [2 - g, 4, 4, 0], T: [30, -40, 14, 10], r: 40, ...o });
  B.scissors = clip([[SC(12), 6], [SC(3), 5, 1, '', 'snip'], [SC(12), 6], [SC(12), 8]], { loop: 1 }); B.paper = clip([[palm({ w: [-44, 62, 0], y: 24, t: 0, r: 66, T: [4, 40, 2, 2], el: [-94, 40, -58] }), 8], [palm({ w: [-44, 64, 0], y: 24, t: -4, r: 66, T: [4, 40, 2, 2], el: [-94, 40, -58] }), 8]], { loop: 1 });
  B.rockRun = clip([[fist({ w: [-34, 36, 0], t: 12, r: 30 }), 4], [fist({ w: [-34, 40, 0], t: 6, r: 30 }), 4]], { loop: 1 }); B.scisRun = clip([[SC(16), 3], [SC(8), 2], [SC(1), 3, 1, '', 'snip'], [SC(8), 2]], { loop: 1 });
  const LS = (t, h, f = 0) => T({ ...NONE, w: [-22, h, 0], y: 30, t, r: 10, el: [-72, 34, -62], I: [24 + f, 34, 18, 5], M: [26, 36, 18, 0], R: [28, 38, 18, -4], L: [30, 40, 18, -9], T: [34, 24, 20, 20] }); B.lose = clip([[LS(62, 88), 14], [LS(66, 85, 4), 12, 1, '', 'sigh'], [LS(70, 84, 6), 16], [LS(66, 86, 2), 12]], { loop: 1 });
  B.handOff = clip(away(LS(60, 84)));
  // his hand, held out
  const UP = (h, o = {}) => cup({ w: [-52, 14 + h, 0], ...o }), CU = DISH;
  B.offer = clip([[dark(UP(4), 2, 0, 0), 5], [UP(6, { tuck: 0.2, ...CU(0.4) }), 6], [UP(0), 8, 1, 'out', 'laid']]);
  B.held = clip([[UP(0), 18], [UP(0, { I: [30, 34, 24, 10], M: [26, 32, 24, 2] }), 7, 1, '', 'beckon'], [UP(0), 7], [UP(0, { I: [30, 34, 24, 10], M: [26, 32, 24, 2] }), 7], [UP(0), 14]], { loop: 1 });
  B.lift = clip([[UP(-3, CU(0.1)), 5], [UP(12), 5], [UP(28), 5], [UP(44), 5], [UP(58), 5], [UP(68), 6], [UP(72), 8, 1, '', 'top']]); B.aloft = clip([[UP(72), 12], [UP(74, CU(0.06)), 12]], { loop: 1 });
  B.closeWind = clip([[UP(73, CU(0.14)), 5], [UP(74, CU(0.24)), 5], [UP(73, CU(0.2)), 5], [UP(74, CU(0.3)), 5], [UP(73, CU(0.26)), 5], [UP(74, CU(0.36)), 7]]);
  B.close = clip([[UP(74, CU(0.5)), 4], [UP(73, CU(0.74)), 3], [UP(72, CU(1)), 14, 1, '', 'hit'], [UP(66, CU(0.4)), 6]]); B.lower = clip([[UP(50), 5], [UP(28), 5], [UP(8), 5], [UP(0), 6]]);
  B.cupOff = clip(away(UP(0))); B.scoopWind = clip([[UP(0, CU(-0.2)), 8], [cup({ w: [-76, 14, 0], el: [-140, 17, -30], ...CU(-0.2) }), 8, 1, 'out']]); B.scoop = clip([[cup({ w: [-20, 16, 0], ...CU(0.1) }), 3], [cup({ w: [16, 20, 0], el: [-70, 17, -30], ...CU(0.5) }), 5, 1, '', 'hit'], [cup({ w: [6, 36, 0], el: [-72, 17, -30], ...CU(0.9) }), 10], [cup({ w: [-30, 26, 0], el: [-96, 17, -30], ...CU(0.5) }), 7]]);
  // both of them over his face, and he is not there
  const CV = (o = {}) => T({ ...NONE, neck: 0.6, w: [-10, 66, 40], y: -70, t: -74, r: 0, el: [-30, 17, 0], I: [4, 6, 6, 3], M: [2, 6, 6, 1], R: [4, 6, 6, -2], L: [8, 8, 8, -6], T: [6, 30, 8, 6], ...o }), WD = (o) => CV({ y: 112, r: 0, ...o });
  B.cover = clip([[CV({ w: [-20, 40, 40], t: -60, tuck: 0.2 }), 5], [CV({ w: [-10, 60, 40] }), 6], [CV(), 8, 1, 'out', 'on']]); B.hid = clip([[CV(), 24], [CV({ w: [-8, 65, 40] }), 20], [CV({ I: [2, 6, 6, 14], M: [0, 6, 6, -5] }), 26, 1, '', 'peep'], [CV(), 16]], { loop: 1 });
  B.flung = clip([[WD({ w: [-34, 70, 40], y: 100, t: -62, I: [-6, 4, 4, 14], M: [-8, 4, 4, 3], R: [-6, 4, 4, -9], L: [-2, 6, 6, -22], T: [0, 66, 4, 4] }), 4], [WD({ w: [-58, 74, 40], y: 118, t: -50, I: [-6, 4, 4, 16], M: [-8, 4, 4, 4], R: [-6, 4, 4, -10], L: [-2, 6, 6, -24], T: [0, 68, 4, 4] }), 12, 1, '', 'wide'], [WD({ w: [-50, 60, 30], y: 110, t: -50 }), 7], [WD({ w: [-50, 40, 0], y: 104, t: -40, tuck: 0.5 }), 6]]);

  // ---------------------------------------------------------------- the end of him. The little man thinks that he will go for a walk; as far as the door, anyway
  const D = (x, i, m, o = {}, bi, bm) => man({ ...o, w: [x + (o.dw || 0), o.h ?? 110, 0], el: [x - 44, 60, -74] }, [x + 24 + i[0], i[1]], [x - 6 + m[0], m[1]], bi, bm), LO = [[0, 106, 0], [1, 84, 0]], OP = (k, o = {}) => cup({ w: [-52, 18, 0], loose: LO, ...CU(k), ...o });
  const REST = { I: [2, 24, 22, 7], M: [6, 30, 24, 1], R: [10, 34, 26, -6], L: [18, 36, 28, -15], T: [2, 10, 12, 10] }, UPW = [62, -70, -50];   // (a hand with nothing to do: each finger a little more curled than the one before it)
  B.death = clip([[man({ w: [-12, 102, 0], t: 70, y: 40, T: [6, 50, 10, 10] }, [26, 0], [-8, 0], 4, 14), 8, 1, '', 'reel'], [man({ w: [0, 104, 0], t: 96, y: 22 }, [20, 0], [-12, 0], 12, 12), 10], [man({ w: [-6, 106, 0], t: 74, y: 36 }, [22, 0], [-10, 0]), 14], [man({ w: [-4, 112, 0], t: 82 }), 22, 1, 'io', 'still'],
    [D(4, [-4, 10], [0, 0], { t: 86 }, 20), 7], [D(10, [6, 0], [-8, 0], { t: 84, h: 107 }), 9, 1, '', 'step'], [D(18, [-4, 0], [-4, 10], { t: 86 }, 8, 20), 8], [D(24, [-8, 0], [8, 0], { t: 84, h: 106 }), 12, 1, '', 'step2'], [D(26, [-6, 0], [4, 0], { t: 78, y: 48, h: 108 }), 26, 1, 'io', 'looks'], [D(26, [-6, 0], [4, 0], { t: 96, h: 101, dw: 6 }, 16, 16), 12],
    [T({ w: [-2, 70, 0], y: 30, t: 40, el: [-50, 50, -70], I: { to: [66, 12, 16], b: 4 }, M: { to: [44, 12, 2], b: 4 } }), 9, 1, 'in', 'sits'], [T({ w: [-26, 40, 0], y: 28, t: 14, el: [-76, 40, -66], I: { to: [70, 12, 16], b: 0 }, M: { to: [50, 12, 2], b: 0 } }), 12, 1, 'out', 'down'], [palm({ w: [-44, 20, 0], t: 4, el: [-92, 34, -62], loose: LO, I: [6, 14, 8, 6], M: [6, 14, 8, 0], R: [8, 16, 10, -5], L: [12, 18, 12, -13] }), 22, 1, 'io', 'shoes'],
    [cup({ up: UPW, w: [-48, 30, 0], r: 72, el: [-104, 30, -46], loose: LO, ...CU(0.36) }), 7], [cup({ up: UPW, w: [-50, 34, 0], r: 140, el: [-116, 22, -36], loose: LO, ...CU(0.5) }), 7], [OP(0.5, { up: UPW }), 10, 1, 'out', 'over'], [OP(0.12, { up: UPW }), 16, 1, 'io'], [OP(0, { ...REST, up: UPW }), 30, 1, 'io', 'open']]);
  return { one: C, two: B };
}
void cos; void rad;
