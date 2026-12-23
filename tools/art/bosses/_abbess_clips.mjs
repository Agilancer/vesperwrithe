// The Hollow Abbess's movements, keyed on the figure of _abbess.mjs. Skipped by tools/bake_packs.mjs.
// A clip is a list of keys, [pose, ticks, pictures on the way to it, how it is eased, its name]; the pictures between two keys are made here (a name in
// place of a pose: that same picture again), and the names go into the atlas (`key`), so that the fight counts from names and never from numbers. What
// hangs on her is never keyed: _abbess_cloth.mjs works it out from these, so a clip says how fast she is going (v ahead, vy down) and how far off the floor is.
import { P, solve, HOVER } from './_abbess.mjs';
import { drape } from './_abbess_cloth.mjs';
const { sin, cos, max, min, abs, PI, round } = Math, rad = PI / 180;
const EASE = { '': (t) => t, in: (t) => t * t, out: (t) => 1 - (1 - t) * (1 - t), io: (t) => t * t * (3 - 2 * t) }, STEPS = /^(cro|hollow|mask|bell|gone|nh|smear|smw|tail|gN|gF|hN|hF|pN|dN|pF|dF|floor|ck)$/;
const mv = (x, y, t) => (typeof x === 'number' && typeof y === 'number' ? +(x + (y - x) * t).toFixed(2) : Array.isArray(x) && Array.isArray(y) && x.length === y.length ? x.map((v, i) => mv(v, y[i], t)) : y ?? null);
// a hand on its way from the haft to anywhere else goes there through the air
const HAND = [['gN', 'hN', 'aN'], ['gF', 'hF', 'aF']], has = (p, g) => p.cro && p[g] !== null && p[g] !== undefined;
export const mix = (a, b, t) => { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = STEPS.test(k) ? b[k] : mv(a[k], b[k], t); for (const k of ['pN', 'dN', 'pF', 'dF']) o[k] = a[k] && b[k] ? mv(a[k], b[k], t) : b[k];
  for (const [g, h, w] of HAND) { if (has(a, g) && has(b, g)) o[g] = mv(a[g], b[g], t); else { const at = (p) => { const q = solve(p)[w].wr; return [q[0], -q[1], q[2]]; }; o[g] = null; o[h] = mv(at(a), at(b), t); } } return o; };
export const half = (a, b, t = 0.5, o = {}) => P({ ...mix(a, b, t), smear: null, ...o });
export function clip(L, o = {}) {
  const d = [], p = [], key = {}, same = {}; let was = null;
  for (let [q, T, n = 1, ease = '', name] of L) { if (typeof q === 'string') { same[p.length] = key[q]; q = p[key[q]]; } for (let i = 1; i <= n; i++) { p.push(was && i < n ? half(was, q, EASE[ease](i / n)) : q); d.push(max(1, round((T * i) / n) - round((T * (i - 1)) / n))); } was = q; if (name) key[name] = p.length - 1; }
  const c = drape({ d, p, key, loop: !!o.loop }, o); for (const i in same) c.p[i] = c.p[same[i]]; return c;
}
const ring = (n, T, f, o = {}) => drape({ p: Array.from({ length: n }, (_, i) => f((i / n) * 2 * PI, i)), d: Array(n).fill(T), key: o.key || {}, loop: true }, o);

// ---------------------------------------------------------------- afloat
const at = (a, o) => P({ ...a, ...o }), up = (a, d) => ({ hip: [a.hip[0], a.hip[1] + d] }), sh = (q, x, y, z = 0) => q && [q[0] + x, q[1] + y, q[2] + z];
const I = P({}), float = (a, g, k = 2.2) => at(a, { hip: [a.hip[0] + 0.8 * cos(g), a.hip[1] + k * sin(g)], hN: sh(a.hN, 0.6 * cos(g), k * sin(g - 0.7) * 1.1), S: sh(a.S, 0.6 * cos(g), k * 0.8 * sin(g - 0.5)), hd: a.hd - 1.4 * sin(g - 0.9), breath: 1.4 * sin(g - 0.4) });
const G0 = P({ ...I, lean: 9, bend: 6, hd: 0, hip: [-6, 81], S: [52, 88, -12], sa: 82, hN: [6, 76, 38] });
// round, as a body turns: to face the eye, and from there the other way
const face = (a, t) => at(a, { yaw: a.yaw + (92 - a.yaw) * (1 - t), hy: a.hy * t, hN: a.hN && [a.hN[0] * t - 12 * (1 - t), a.hN[1], a.hN[2] + 4], S: [a.S[0] * t + 26 * (1 - t), a.S[1], a.S[2]], twist: 8 * (1 - t) });
const FL = P({ ...I, hip: [-9, 80], lean: -10, bend: -8, hd: -12, hr: 6, hN: [24, 104, 38], dN: [0.6, 0.8, 0.1], cN: 0, S: [44, 88, -12], sa: 96 });

// ---------------------------------------------------------------- at prayer; and somebody has come in
const PR = P({ ...I, hd: 13, bend: 12, lean: 4, hy: 6, S: [44, 76, -26], sa: 90, gF: null, gN: null, hN: [27, 97, 7], hF: [29, 97, -4], dN: [0.45, 0.9, 0], dF: [0.45, 0.9, 0], pN: [0.5, 0, -1], pF: [0.5, 0, 1], cN: 0, cF: 0, eN: [-0.6, -1, 0.5], eF: [-0.2, -1, -0.6] });
const W1 = P({ ...PR, hd: 2, hy: 20, bend: 4, lean: -2 }), W2 = P({ ...I, gF: null, hd: -6, lean: -7, bend: -6, S: [44, 76, -26], sa: 90, hN: [-26, 124, 44], dN: [-0.6, 0.8, 0.2], pN: [0.8, 0.2, 0.3], cN: 0, hF: [70, 128, -26], dF: [0.8, 0.6, 0], pF: [-0.6, 0.6, 0.5], cF: 0, eN: [-0.4, -1, 0.2], eF: [0.2, -1, -0.4], hip: [-4, 84] }), W3 = P({ ...W2, hip: [-4, 85], hd: -9, hN: [-29, 128, 44], hF: [73, 132, -26] });

// ---------------------------------------------------------------- the sweep: up over her shoulder in one hand, the other telling him where; and down, the crook skimming the floor
const S1 = P({ ...I, hip: [-6, 78], lean: 6, bend: 8, S: [34, 92, 26], sa: 100, gN: -4, gF: null, hF: [40, 96, -20], dF: null, cF: 0.4, hN: null, cN: 1, eN: [-0.7, -0.7, 0.6] });
const S2 = P({ ...S1, hip: [-10, 81], lean: -7, bend: -4, hd: 10, yaw: 46, hy: 6, S: [-34, 118, 40], sa: 122, gN: 0, eN: [-1, -0.5, 0.4], hF: [58, 74, -20], dF: [0.85, -0.55, 0], pF: [-0.4, -0.8, 0.3], cF: 0, eF: [0.1, -0.9, -0.5] }), S2B = P({ ...S2, hip: [-12, 81.6], lean: -9, S: [-37, 119, 40], sa: 124.5, hF: [59, 72, -20] });
// and through, low: down behind her and along the floor under her own hem, and out
const S3 = P({ ...S2, hip: [-8, 77], lean: 3, bend: 10, hd: 12, yaw: 44, twist: 8, hy: 4, S: [-6, 74, 42], sa: 224, gN: 0, gF: -30, hF: null, cF: 1, eN: [-1, -0.2, 0.5], eF: [0.3, -0.8, -0.6], smear: [[-86, 176], [-112, 140], [-118, 96], [-104, 54], [-80, 22]], smw: 8 });
const S4 = P({ ...S3, hip: [10, 70], lean: 30, bend: 22, twist: 0, yaw: 30, hd: 2, hy: 16, S: [68, 43, 20], sa: -25, gF: -36, eN: [-0.4, -0.7, 0.8], eF: [0.2, -0.8, -0.8], smear: [[-60, 14], [-6, -2], [56, -7], [112, -4], [150, 6]], smw: 11, tail: 0.12 }), S4B = P({ ...S4, smear: null, hip: [8, 69], bend: 25, S: [66, 41, 20], sa: -24, hd: 6 });
const S5 = P({ ...S4, smear: null, hip: [2, 72], lean: 24, bend: 18, S: [60, 42, 22], sa: -20, hd: 0 }), S6 = P({ ...S5, hip: [-4, 78], lean: 10, bend: 8, S: [54, 74, 16], sa: 40, gF: -14, gN: null, hN: [30, 84, 36], dN: null, cN: 0.4, eF: [-0.2, -0.9, -0.5] });

// ---------------------------------------------------------------- the wring: drawn back level, the whole habit winding with it; and once right round
const lay = (g, r, h, o = {}) => ({ S: [cos(g * rad) * r, h, sin(g * rad) * r], sa: 0, cs: g, ...o });
const R1 = P({ ...I, hip: [-4, 73], lean: 4, yaw: 60, gF: null, hF: [26, 92, -22], dF: null, cF: 0.3, hN: null, gN: 0, cN: 1, ...lay(166, 26, 60), eN: [-0.8, -0.6, 0.7] });
const R2 = P({ ...R1, hip: [-4, 67], lean: 3, bend: 4, yaw: 86, twist: 22, hy: -34, hd: 6, ...lay(186, 34, 50), hF: [34, 82, 30], dF: [-0.6, 0.2, 0.7], pF: [0.4, -0.6, 0.3], cF: 0, eF: [0.8, -0.4, 0.4], eN: [-0.9, -0.5, 0.3] }), R2B = P({ ...R2, yaw: 91, ...lay(190, 34, 49.5), hip: [-5, 66.4] });
const flat = (a, b, ry, h, n = 7) => Array.from({ length: n }, (_, i) => { const g = (a + ((b - a) * i) / (n - 1)) * rad; return [cos(g) * 138, h - sin(g) * ry]; });
const spin = (yaw, g, o = {}) => P({ ...R1, hip: [-2, 66], lean: 4, bend: 4, twist: 0, hy: 0, hd: 4, yaw, ...lay(g, 34, 44), eN: [0, -0.4, 0.4], hF: [cos((yaw - 130) * rad) * 34, 84, sin((yaw - 130) * rad) * 34], dF: null, cF: 0.2, eF: [0, -1, 0], ...o });
const R3 = spin(40, 96), R4 = spin(-34, 8, { smear: flat(150, 6, 12, 37), smw: 11, tail: 0.1 }), R5 = spin(-128, -86), R6 = spin(-214, -172, { smear: flat(-20, -172, 12, 45), smw: 10, tail: 0.1 }), R7 = spin(-290, -258), R8 = P({ ...I, yaw: -326, hy: 14, hip: [-4, 78], gF: null, gN: 0, hN: null, S: [40, 74, 26], sa: 60, cs: 20, hF: [40, 88, -18], cF: 0.6, dF: null });

// ---------------------------------------------------------------- the votive in her palm, and the fan of them
const F1 = P({ ...I, hN: [26, 104, 40], dN: [0.5, 0.8, 0.1], pN: [0, 1, -0.2], cN: 0.1, eN: [-0.6, -1, 0.4], hd: 4, lean: -2 }), F2 = P({ ...F1, hN: [40, 130, 38], dN: [0.9, 0.35, 0.2], pN: [-0.3, 1, -0.1], hd: -8, hy: 20, lean: -5, bend: -2, hip: [-6, 82], S: [48, 82, -20], sa: 96 }), F2B = P({ ...F2, hN: [40, 133, 38], hip: [-6, 83] });
const F3 = P({ ...F2, hip: [-10, 80], lean: -9, hN: [-28, 116, 48], dN: [-0.5, 0.9, 0.1], hd: 2 }), F4 = P({ ...F2, hip: [4, 78], lean: 13, bend: 8, hN: [62, 112, 34], dN: [1, 0.1, 0.1], pN: [0, -0.4, -0.9], cN: 0, eN: [-0.3, -0.8, 0.8], hd: -2 }), F5 = P({ ...F4, hN: [58, 90, 36], dN: [0.9, -0.4, 0.1], lean: 11, hip: [2, 77] });

// ---------------------------------------------------------------- up into the vault; over him; and the whole empty weight of her down on the spike
const U1 = P({ ...I, lean: 3, bend: 3, hd: -10, S: [36, 92, 10], sa: 88, gN: 20, gF: -14, hN: null, cN: 1, eN: [-0.6, -0.8, 0.6], hip: [-5, 82] }), U2 = P({ ...U1, hip: [-6, 84], lean: 5, bend: 10, hd: 22, S: [40, 104, 8], gN: 16, gF: -20, under: 0.42, eN: [-0.7, -0.4, 0.8], eF: [0.3, -0.6, -0.8] });
const U3 = P({ ...U2, hip: [-6, 86], lean: 4, bend: 14, hd: 26, S: [42, 66, 8], gN: 30, gF: -4, under: 0.5 });
const L1 = P({ ...U3, hip: [-6, 50], lean: 18, bend: 26, hd: 10, S: [42, 78, 8], sa: 90, gN: -2, gF: -28, under: 0, len: 0.84, eN: [-0.8, -0.2, 0.8], eF: [0.4, -0.3, -0.9] }), L2 = P({ ...L1, len: 0.74, hip: [-8, 44], lean: 24, bend: 30, hd: 14 }), L3 = P({ ...L1, hip: [-10, 56], lean: 18, bend: 24, hd: 8 });
const K1 = P({ ...L3, len: 0.78, hip: [-14, 50], lean: 12, bend: 26, hd: 6, gN: -2, gF: -30, S: [40, 78, 8] }), K2 = P({ ...L3, len: 0.72, hip: [-9, 43], lean: 27, bend: 32, hd: 20 });
const Q1 = P({ ...K1, hip: [-20, 66], lean: -12, bend: 8, hd: -4, S: [36, 88, 10], sa: 94 }), Q2 = P({ ...I, hip: [-8, 76], lean: -3, S: [38, 92, 4], sa: 96, gN: 8, gF: -20, hN: null, cN: 1 });

// ---------------------------------------------------------------- her guard: hands drawn into the sleeves, the veil drawn down before her face
const V1 = P({ ...I, yaw: 44, hd: 14, bend: 8, hN: [26, 88, 26], hF: null, gF: 6, S: [38, 80, -6], cN: 0.4, shut: 0.45 }), V2 = P({ ...V1, nh: 1, shut: 1, yaw: 58, hy: -2, hd: 18, bend: 14, lean: 4, hip: [-4, 74], gF: null, gN: null, hN: [27, 84, 20], hF: [22, 90, 14], dN: [0.4, 0.2, -0.9], dF: [-0.3, 0.2, 0.9], eN: [-0.8, -0.6, 0.6], eF: [0.9, -0.5, 0.2], S: [47, 76, -12], sa: 90 }), V3 = P({ ...V2, hip: [-4, 72], hd: 21 });
const VR = P({ ...V2, hip: [-4, 78], hd: 2, lean: -4, bend: 4, shut: 1 }), VB1 = P({ ...FL, hip: [-14, 76], lean: -18, bend: -10, hd: -18, hr: 12, hN: [-20, 128, 46], hF: null, gF: 20, S: [42, 92, -18], sa: 108 }), VB2 = P({ ...VB1, hip: [-10, 72], lean: 10, bend: 22, hd: 24, hr: -6, hN: [16, 66, 42], dN: [0.5, -0.9, 0.1], S: [44, 82, -14], sa: 92 });

// ---------------------------------------------------------------- she calls the sisters: the spike on the stone, the bell in the crook; and beats time
const C0 = P({ ...I, hip: [-6, 79], lean: 5, bend: 6, hd: 8, S: [44, 88, 6], sa: 90, gN: -4, gF: 20, hN: null, cN: 1, eN: [-0.6, -0.9, 0.6] }), C1 = P({ ...C0, hip: [-9, 83], lean: -7, bend: -4, hd: -10, S: [42, 109, 6], sa: 91, gN: -12, gF: 14 }), C1B = P({ ...C1, hip: [-9, 84], hd: -11, S: [42, 110.5, 6] }), C1C = P({ ...C1, hip: [-5, 72], lean: 12, bend: 12, hd: 14, S: [48, 75.5, 2], sa: 90, gN: -4, gF: 22 }), C2 = P({ ...I, hip: [-6, 78], lean: 3, bend: 4, hd: 4, S: [50, 75.5, -10], sa: 90, gF: 14, hN: [28, 122, 42], dN: [0.4, 0.9, 0], pN: [-0.8, 0.2, -0.3], cN: 0, eN: [-0.5, -1, 0.4] });
const beat = (g) => P({ ...C2, hip: [-6, 78 + 1.4 * sin(g)], hN: [30 + 13 * sin(g), 114 + 9 * cos(g * 2) + 4 * cos(g), 42], dN: [0.5 + 0.3 * sin(g), 0.8, 0], hd: 8 + 4 * cos(g), hr: 4 * sin(g), twist: 5 * sin(g) });

// ---------------------------------------------------------------- alight: down off her height, beating at it with her sleeves; and wrung out
const burn = (g) => P({ ...I, cro: 0, gF: null, gN: null, hip: [-6 + 5 * sin(g), 66 + 3 * sin(g * 2)], lean: 12 + 14 * sin(g), bend: 14 + 8 * sin(g + 0.6), hd: 8 + 16 * sin(g + 1), hr: 12 * cos(g), twist: 14 * cos(g), yaw: 44 + 12 * sin(g), hN: [22 - 34 * sin(g), 52 + 30 * max(0, cos(g)), 44], dN: [0.3 * cos(g), -0.8 + 1.4 * max(0, cos(g)), 0.2], hF: [30 + 26 * sin(g), 54 + 34 * max(0, -cos(g)), -26], dF: [0.5, -0.8 + 1.4 * max(0, -cos(g)), 0], cN: 0.1, cF: 0.1, eN: [-1, 0.1, 0.6], eF: [0.6, 0.2, -0.8] });
const M1 = P({ ...I, cro: 0, gF: null, hip: [-5, 60], lean: 26, bend: 24, hd: 14, yaw: 60, hN: [18, 34, 40], dN: [0.4, -0.9, 0], hF: [36, 38, -20], dF: [0.4, -0.9, 0], cN: 0.7, cF: 0.7, eN: [-1, -0.2, 0.6], eF: [0.7, -0.2, -0.7] }), M2 = P({ ...M1, yaw: 116, twist: 30, hip: [-4, 66], lean: 10, bend: 10, hd: 8 }), M3 = P({ ...I, hip: [-5, 74], yaw: 40, lean: 6, bend: 10, hd: 14, S: [48, 86, -12], hN: [14, 66, 40] });

// ---------------------------------------------------------------- the face breaks along its gold
const X1 = P({ ...I, hd: -14, lean: -9, bend: -6, crack: 0.3, hN: [30, 118, 38], dN: [0.2, 1, 0], cN: 0.1, hip: [-8, 80] }), X2 = P({ ...X1, hd: 20, bend: 14, lean: 2, hr: -8, crack: 0.8, hN: [36, 122, 26], dN: [-0.1, 0.9, -0.3], pN: [-0.8, 0, -0.4], cN: 0.25, eN: [-0.3, -1, 0.6] }), X2B = P({ ...X2, hr: 7, hd: 24, hip: [-7, 78] });
export const HOL = (p, o = {}) => P({ ...p, hollow: 1, mask: 0, crack: 0, slit: p.slit || 1, ...o });
const X3 = HOL({ ...X1, hd: -12, lean: -10, bend: -5, hip: [-10, 84], hN: [-28, 130, 44], dN: [-0.7, 0.7, 0.1] }, { slit: 0.6 }), X4 = HOL(X3, { hd: -8, slit: 1, hip: [-9, 83] });


// ---------------------------------------------------------------- hollow: she bows until the bell hangs at his head, and throws herself open, and it rings
const T0 = HOL({ ...I, hip: [-8, 76], lean: 14, bend: 14, hd: 8, S: [52, 84, -22], hN: [2, 70, 40] }), T1 = HOL({ ...I, hip: [-14, 68], lean: 34, bend: 32, hd: 12, S: [64, 76, -30], sa: 88, gF: 38, eF: [-0.1, 0.4, -0.9], hN: [-12, 60, 42], dN: [-0.4, -0.9, 0.2], eN: [-1, 0.2, 0.5] }), T1B = P({ ...T1, hip: [-14, 67], bend: 33.5 });
const T2 = HOL({ ...I, hip: [-6, 86], lean: -10, bend: -10, hd: -6, S: [56, 100, -18], sa: 78, hN: [-34, 126, 44], dN: [-0.7, 0.7, 0.2], pN: [0.7, 0.3, 0.4], cN: 0, eN: [-0.4, -1, 0.2] }, { slit: 1.25 }), T3 = P({ ...T2, hip: [-6, 80], lean: 6, bend: 8, hd: 10, hN: [-20, 104, 44] }), T4 = P({ ...T2, hip: [-6, 87], lean: -12, hd: -9, hr: 4 });
const E1 = HOL({ ...I, cro: 0, gF: null, hip: [-18, 72], lean: -12, bend: -4, hd: -12, hr: 10, hN: [-44, 104, 44], hF: [44, 112, -34], cN: 0.1, cF: 0.1, dN: [-0.8, 0.5, 0.2], dF: [0.6, 0.7, 0], eN: [-0.4, -1, 0.2], eF: [0.4, -0.9, -0.5] }), E2 = HOL({ ...I, cro: 0, gF: null, hip: [-16, 60], lean: 40, bend: 40, hd: 34, hr: -8, hN: [26, 34, 34], dN: [0.1, -1, 0], hF: [44, 32, -22], dF: [0.1, -1, 0], cN: 0.25, cF: 0.25, eN: [-0.5, 0, 0.8], eF: [0.5, 0, -0.8] }), E2B = P({ ...E2, hip: [-14, 58], hr: 7, bend: 43, hN: [22, 31, 34], hF: [49, 30, -22] });
// the bell let down out of the hood on its cord (it and the cord are drawn live, from `hood`), and swung with her whole weight
const N1 = HOL({ ...I, bell: 0, hip: [-10, 76], lean: 16, bend: 20, hd: 16, S: [30, 84, -34], sa: 94, hN: [4, 74, 40] }), N2 = HOL({ ...N1, hip: [2, 80], lean: 24, bend: 16, hd: 14, hN: [30, 78, 40] }), N3 = HOL({ ...N1, hip: [-20, 78], lean: -8, bend: -2, hd: -4, hr: 6, hN: [-24, 92, 44] }), N0 = P({ ...N1, bell: 1 });

// ---------------------------------------------------------------- her end: the cord parts; and then there is nothing to hold any of it up
const D1 = HOL({ ...I, hip: [-14, 78], lean: -12, bend: -8, hd: -14, hr: 9, hN: [-46, 106, 44], dN: [-0.8, 0.5, 0.2], pN: [0.4, 0.4, -0.8], eN: [-0.4, -1, 0.2], cN: 0, S: [48, 88, -16], sa: 101 }), D2 = P({ ...D1, bell: 0, hip: [-10, 80], lean: 4, bend: 12, hd: 24, hr: -6, hN: [18, 100, 40], S: [50, 82, -16], sa: 88 }), D3 = P({ ...D2, cro: 0, nh: 1, gF: null, hip: [-8, 80], hd: 30, hN: [0, 66, 38], hF: [16, 70, -26], eN: [-0.8, -0.4, 0.5], eF: [0, -0.6, -0.8] });
const D4 = P({ ...D3, hip: [-8, 60], tk: 0.86, len: 0.88, lean: 8, bend: 14, hd: 14, hN: [2, 42, 40], hF: [18, 44, -28], slit: 1.2 }), D5 = P({ ...D4, hip: [-8, 34], tk: 0.62, len: 0.56, lean: 5, bend: 10, hd: 10, hN: [-14, 18, 44], hF: [26, 20, -30] }), D6 = P({ ...D5, hip: [-8, 13], tk: 0.4, len: 0.27, lean: 2, bend: 4, hd: 4, hr: -6, hN: [-28, 7, 42], hF: [32, 8, -28] }), D7 = P({ ...D6, hip: [-8, 7], tk: 0.25, len: 0.16, hd: 8, hr: -8 }), D8 = P({ ...D7, tk: 0.12, lean: 14, bend: 10, hd: 16, hy: 34, hr: 48 }), D9 = P({ ...D8, tk: 0.08, hip: [-8, 5], hd: 14, hr: 58 });

// what she does whole and hollow alike: the same keys, m making a pose of the one body or of the other
const GND = { floor: 2 }, gnd = (L) => L.map(([q, ...r]) => [P({ ...q, floor: 2 }), ...r]);
const common = (m) => { const L = (a, o) => clip(a.map(([q, ...r]) => [typeof q === 'string' ? q : m(q), ...r]), o), loop = (n, T, f, o) => ring(n, T, (g, i) => m(f(g, i)), o); return {
  hover: loop(8, 9, (g) => float(I, g)), drift: loop(6, 8, (g) => float(G0, g, 1.6), { v: 1.7 }), turn: L([[face(I, 0.72), 4], [face(I, 0.3), 4], [face(I, 0), 4, 1, '', 'half'], [face(I, 0.36), 4], [face(I, 0.8), 4]]), flinch: L([[FL, 4, 1, '', 'back'], [P({ ...FL, lean: -7, hd: -6 }), 5], [half(FL, I), 5]]),
  sweepUp: L([[S1, 8, 2, 'io'], [S2, 14, 3, 'out', 'up']]), sweepHold: loop(2, 5, (g, i) => [S2, S2B][i]), sweep: L([[S3, 4, 1, '', 'behind'], [S4, 5, 1, '', 'down'], [S4B, 4], [S4B, 6, 1, '', 'low'], [S5, 6], [S6, 9, 2, 'io'], [I, 7, 2, 'io']]),
  wringUp: L([[R1, 9, 2, 'io'], [R2, 13, 3, 'out', 'back']]), wringHold: loop(2, 5, (g, i) => [R2, R2B][i]), wring: L([[R3, 2, 1, '', 'round'], [R4, 6, 1, '', 'front'], [R5, 2], [R6, 6, 1, '', 'behind'], [R7, 3], [R8, 4], [P({ ...R8, S: [46, 80, 8], sa: 80, cs: 0, gN: 6, gF: -8, hF: null }), 6, 1, '', 'end'], [P({ ...I, yaw: -326 }), 7]]),
  fanUp: L([[F1, 8, 2, 'io', 'palm'], [F2, 10, 2, 'out', 'lit'], [F2B, 8]]), fan: L([[F3, 4], [F4, 3, 1, '', 'cast'], [F4, 5], [F5, 7], [I, 9, 2, 'io']]),
  rise: loop(4, 5, (g) => at(U1, { hip: [-5, 82 + sin(g)], hd: -10 + 2 * cos(g) }), { v: 0.4, vy: -2.6, floor: 200 }), hang: loop(2, 4, (g, i) => at(U2, { hip: [-6, 84 + i * 1.4], S: [40, 104 + i * 2, 8] }), { floor: 200 }), plunge: loop(2, 3, (g, i) => at(U3, { hip: [-6, 86 - i] }), { vy: 9, floor: 200 }),
  land: L(gnd([[L1, 4, 1, '', 'hit'], [L2, 7], [half(L2, K1, 0.5), 7]]), { ...GND, vy: (t) => max(0, 7 - t * 1.4) }), stuck: loop(4, 7, (g, i) => P({ ...[K2, half(K2, K1, 0.7), K1, half(K1, K2, 0.6)][i], floor: 2 }), GND), pull: L([...gnd([[K2, 5], [K1, 5]]), [Q1, 5, 1, '', 'free'], [Q2, 5, 2, 'io'], [I, 6, 2, 'io']]),
  guard: L([[V1, 5], [V2, 5, 1, '', 'shut'], [V3, 8, 1, '', 'hold'], [VR, 5, 1, '', 'ring'], [V2, 7], [half(V2, I, 0.5, { shut: 0.5 }), 6], [I, 5]]), guardBreak: L([[VB1, 6, 1, '', 'burst'], [VB1, 6], [VB2, 12, 2, 'io', 'bent'], [VB2, 14], [half(VB2, I), 7], [I, 5]]),
  call: L([[C0, 6, 1, 'io'], [C1, 9, 2, 'out', 'up'], [C1B, 11, 1, '', 'held'], [C1C, 5, 1, '', 'strike'], [C1C, 5], [half(C1C, C2, 0.6), 5], [C2, 5], [beat(0), 6, 1, 'io']]), conduct: loop(8, 6, beat), callEnd: L([[half(C2, I), 7], [I, 7]]),
  burn: loop(6, 5, (g) => P({ ...burn(g), floor: 3 }), { floor: 3 }), smother: L([[M1, 8, 2, 'io'], [M2, 7, 1, '', 'wrung'], [M3, 8, 2, 'io'], [I, 6]]),
}; };
export const CLIPS = {
  pray: ring(6, 11, (g) => float(PR, g, 1.4)), wake: clip([[W1, 10, 2, 'io'], [W2, 10, 3, 'out', 'open'], [W3, 20, 2, 'io', 'cry'], [I, 14, 3, 'io']]), ...common((p) => p),
  crack: clip([[X1, 7, 1, '', 'hit'], [X1, 6], [X2, 9, 2, 'io', 'hold'], [X2B, 9], [X3, 5, 1, '', 'gone'], [X3, 9], [X4, 14, 2, 'io', 'roar'], [HOL(I), 10, 2, 'io']]),
};
export const CLIPS2 = {
  ...Object.fromEntries(Object.entries(common(HOL)).map(([n, c]) => [n + '2', c])),
  tollUp: clip([[T0, 8, 2, 'io'], [T1, 10, 2, 'out', 'low']]), tollHold: ring(4, 6, (g, i) => P({ ...(i % 2 ? T1B : T1), ring: 12 * sin(g) })), toll: clip([[P({ ...T3, ring: -20 }), 4], [P({ ...T2, ring: 44 }), 7, 1, '', 'ring1'], [P({ ...T3, ring: -38 }), 8], [P({ ...T4, ring: 46 }), 7, 1, '', 'ring2'], [P({ ...T2, ring: -26 }), 8], [HOL(I), 10, 2, 'io']]),
  reel: clip([[P({ ...E1, ring: -44 }), 6, 1, '', 'struck'], [P({ ...E1, ring: 40 }), 5], [P({ ...E2, ring: -20 }), 10, 2, 'io', 'fold'], [E2B, 9], [E2, 9], [E2B, 9, 1, '', 'hang'], [half(E2, HOL(I)), 9, 1, '', 'up'], [HOL(I), 8]]),
  bellDown: clip([[N0, 10, 2, 'io', 'bow'], [N1, 5, 1, '', 'loose'], [N1, 11]]), bellBack: clip([[N2, 12, 2, 'io'], [N2, 10, 1, '', 'wound']]), bellGo: clip([[N1, 5], [N3, 8, 2, 'out', 'full'], [N3, 9]]), bellRet: clip([[N1, 8, 2, 'io'], [N2, 14, 2, 'out', 'wound']]), bellIn: clip([[N1, 10, 2, 'io'], [N1, 8], [N0, 4, 1, '', 'home'], [HOL(I), 10, 2, 'io']]),
  death: clip([[P({ ...D1, ring: 50 }), 8, 1, '', 'struck'], [P({ ...D1, ring: -40 }), 8], [D2, 6, 1, '', 'parts'], [D2, 10], [D3, 8, 2, 'io', 'hands'], [D3, 12, 1, '', 'stands'], [D4, 10, 2, 'in'], [D5, 9, 2, '', 'falls'], [D6, 8, 2, '', 'down'], [D7, 12, 2, 'out', 'heap'], [D8, 7, 2, 'in', 'hood'], [D9, 8], [D9, 40]].map(([q, ...r], i) => [P({ ...q, floor: HOVER }), ...r]), { floor: HOVER }),
};
