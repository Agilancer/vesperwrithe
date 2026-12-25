// What goes with Vargan and is not himself: his crown (lying on the boards, sent spinning, rolling on its rim), the locks that come off him, what his
// claws leave in the floor, and the moon he howls to, in the colour of the wolf that answers. Every angle is modelled again; nothing here is a turned or
// scaled picture. Skipped by tools/bake_packs.mjs.
import { V, Pic, frameOf, ell, cone, hash, settle, ink, INK, C } from '../foes/redo/lycans/_beast.mjs';
import * as PAL from '../palette.mjs';
import { crownOn, COAT, MANE, GOLD, RED, LINING } from './_vargan.mjs';
import { drape, fallen } from './_vargan_cloth.mjs';
const { sin, cos, abs, PI, max, min, hypot } = Math, CG = [0.08, 0.22, 0.38, 0.56, 0.76, 0.96];
const cast = (W, H, OX, OY, G, floor) => { const Q = new Pic(W, H, OX, OY).cast(G).shade().tidy(2).seams(1.6), L = Q.bake(); if (floor) for (let k = OY * W; k < L.d.length; k++) L.d[k] = 0; settle(L); ink(L); if (floor) for (let k = (OY + 1) * W; k < L.d.length; k++) L.d[k] = 0; return { L, Q, ox: OX, oy: OY }; };
// the crown with its axis along U and one of its points along F
function crown(o, F, U) { const f = { o, F, U, N: V.unit(V.cross(F, U)), k: 1 }; f.at = (a, b, r = 0) => V.add(V.add(V.add(o, f.F, a), f.U, b), f.N, r); f.dirOf = (a, b, r) => V.add(V.add(V.mul(f.F, a), f.U, b), f.N, r); const c = crownOn(f, { cwn: [-3.2, -13] }); return [{ name: 'crown', solids: c.O, R: GOLD, cuts: CG, eps: 0.4, ao: 0.4, cast: 0.1, dv: 0.06, selfSeam: 3 }, { name: 'balls', solids: c.B, R: GOLD, cuts: CG, eps: 0.4, ao: 0.2, dv: 0.16 }]; }
const rot = (a, b, g) => [V.unit(V.add(V.mul(a, cos(g)), b, sin(g))), V.unit(V.add(V.mul(b, cos(g)), a, -sin(g)))];
const DOWN = -7;
export const CAPE = [0, 5, 10, 15, 20, 26, 32, 36, 40, 44, 60];   // the ticks its pictures are of (CAPE in src/bosses/alpha.js is the same)
export function kit(pk, net) {
  const put = (n, q, row) => pk.put(n, q.L, q.ox, q.oy, row);
  // standing where it came to rest, on its rim, and tipped a little on its way there
  { const [F, U] = rot([0.8, 0, 0.6], [0, -0.96, 0.26], 0.27); put('crown_down', cast(60, 50, 30, 40, crown([0, DOWN, 0], F, U), 1), 'crown'); }
  { const [F, U] = rot([0.8, 0, 0.6], [0, -0.96, 0.26], 0.0); put('crown_rock', cast(60, 50, 30, 40, crown([1, DOWN - 1.6, 0], F, U), 1), 'crown'); }
  // sent spinning: over and over
  for (let k = 0; k < 8; k++) { const g = (k * PI) / 4, U0 = V.unit([sin(g), -cos(g), 0.35]), F0 = V.unit(V.cross(U0, V.unit([0.2, 0.1, 1]))); put('crown_spin_' + k, cast(60, 60, 30, 30, crown(V.mul(U0, -5), F0, U0)), 'crown'); }
  // rolling on its rim: its points toward the eye; a sixth of a turn brings it round to itself
  for (let k = 0; k < 6; k++) { const g = (k * PI) / 18, U = V.unit([0.16, -0.24, 0.95]), F0 = V.unit(V.cross(U, [0, 1, 0])), N0 = V.unit(V.cross(U, F0)), F = V.unit(V.add(V.mul(F0, cos(g)), N0, sin(g))); put('crown_roll_' + k, cast(60, 60, 30, 46, crown([0, -12.4, 0], F, U)), 'crown'); }
  // the lower half of his mantle, torn off when he took the crown off: down through the air, and a heap of red on the boards
  if (net) fallen(net, CAPE).forEach((cl, k) => { const Q = new Pic(260, 190, 150, 160).cast([]); drape(Q, cl, { mant: 1, piece: 1 }, { RED, LINING, CR: [0.12, 0.3, 0.5, 0.74, 1.0], GILT: [GOLD[1], GOLD[2], GOLD[3], GOLD[4], GOLD[5]] }); Q.shade().tidy(2).seams(1.6); const L = Q.bake(); for (let j = 160 * 260; j < L.d.length; j++) L.d[j] = 0; settle(L); ink(L); for (let j = 161 * 260; j < L.d.length; j++) L.d[j] = 0; put('cape_' + k, { L, ox: 150, oy: 160 }, 'cape'); });
  // locks of him, let go
  for (let k = 0; k < 8; k++) { const Q = new Pic(40, 40, 20, 20), L = Q.bake(), flat = k > 5, a = flat ? (k - 6) * PI : (k / 6) * 2 * PI, l = 9 + 3 * hash(k, 2), M = flat ? k === 7 : k % 3 === 0;
    Q.lock(L, [-cos(a) * l / 2, -sin(a) * l / 2 + (flat ? -2 : 0), 0], cos(a), sin(a) + (flat ? 0.12 : 0), l, 4.6 + 1.2 * hash(k, 5), M ? MANE : COAT, M ? 5 : 4, { up: 1, curl: (hash(k, 7) - 0.5) * 1.4 });
    ink(L); put('tuft_' + k, { L, ox: 20, oy: flat ? 21 : 20 }, 'tuft'); }
  // what his claws leave in the planks: four furrows, the near ones long
  { const Q = new Pic(80, 20, 40, 14), L = Q.bake(), W = 80, S = PAL.ENV.stone || COAT; for (const [x, l] of [[-24, 11], [-9, 15], [7, 14], [22, 10]]) for (let i = 0; i < l; i++) { const y = 14 + min(3, (i / 4) | 0), w = i < 2 || i > l - 3 ? 1 : 2; for (let j = 0; j < w; j++) L.d[(y + j) * W + 40 + x + i] = INK; if (w > 1) L.d[(y + 2) * W + 40 + x + i] = S[4]; } put('gouge', { L, ox: 40, oy: 14 }, 'gouge'); }
  // the moon he howls to: a hollow ring, a crescent in it, and the mark of three claws across it, in the pack's three colours
  const BE = PAL.FOES_BEASTS, FG = PAL.FOES_GARRISON; [BE.vamp, FG.frost, FG.starfire].forEach((R0, i) => { const R = R0.map((c) => (typeof c === 'number' ? c : C(c))), n = R.length - 1, W = 64, L = new Pic(W, W, 32, 32).bake(), px = (x, y, v) => { L.d[(y + 32) * W + x + 32] = R[max(0, min(n, Math.round(v * n)))]; };
    for (let y = -26; y <= 26; y++) for (let x = -26; x <= 26; x++) { const d = hypot(x + 0.5, y + 0.5), a = Math.atan2(y, x), l = (x * 0.5 - y * 0.8) / 24, notch = abs(((a / (PI / 6)) % 1 + 1) % 1 - 0.5) < 0.07;
      const e = hypot(x + 0.5 - 6, y + 0.5 + 4), cres = d < 18.4 && e > 15.4; if (d < 24.6 && d > 21.4 && !notch) px(x, y, 0.62 + l * 0.34); else if (cres) px(x, y, d > 16.6 ? 0.92 : 0.56 + l * 0.3); }
    const Q = new Pic(W, W, 32, 32); for (const [x, l] of [[-1, 15], [5, 17], [11, 13]]) Q.spike(L, [[x + 3, -9, 0], [x + 0.6, 0, 0], [x - 4, l - 6, 0]], 3.6, [R[1], R[n - 1], R[n], R[n]], { base: 1, up: 9, noLine: true }); ink(L); put('seal_' + i, { L, ox: 32, oy: 32 }, 'seal'); });
  void ell; void cone; void frameOf; void hash;
}
