// The great ballista he can man (`engine` in src/gins.js), after the one that has always stood on the Bastion: a trestle on skids, the stock hung on it at the
// aim, two iron-bound boxes of twisted sinew with an arm in each, a crank on a post behind it. Every aim is laid anew at its own slope, no picture is turned.
// In px about the foot of the trestle, the muzzle to the right. STEP degrees between one aim and the next.
import { make, after, MT, box, quad, cos, sin, hypot, PI, FOES_DEAD } from './_kit.mjs';
export const PIVOT = 62, AIMS = [-10, -5, 0, 5, 10, 15, 20, 25, 30, 35, 40], STATES = ['set', 'half', 'shot'], WHEEL = [-96, -47];
const LIN = (b, amp = 1.6) => ({ ...MT.bone, b, amp, tex: 'none' }), flat = { wob: 0, rough: 0 }, sq = { sq: 1, wob: 0, rough: 0.02 };
export function stand() {
  return make(172, 80, 92, 74, (K) => { const f = 74, x = 92, cy = f - PIVOT;
    K.timber(x - 78, f - 5, x + 66, f - 5, 9, MT.oak, { ...sq, z: 14 }); for (const a of [-66, 54]) K.slab(quad(x + a - 3, f - 11, 7, 12), MT.iron, { z: 19, bev: 1.4, h: 2 });
    for (const s of [-1, 1]) { K.timber(x + s * 50, f - 8, x + s * 5, cy + 6, 9, MT.oak, { ...sq, z: 18 }); K.timber(x + s * 24, f - 9, x + s * 40, f - 23, 6, MT.oakD, { ...sq, z: 12 }); } K.timber(x, f - 8, x, cy + 8, 10, MT.oakD, { ...sq, z: 10 }); K.timber(x - 36, f - 24, x + 36, f - 24, 6, MT.oak, { ...sq, z: 22 }); for (const a of [-28, 28]) K.slab(quad(x + a - 2, f - 27, 4, 6), MT.ironL, { z: 27, bev: 1 });
    K.slab(quad(x - 11, cy - 2, 22, 13), MT.iron, { z: 24, bev: 2, h: 3 }); });
}
// the crank on its post, a sixteenth of a turn at a time: a rim, eight spokes that run out past it to be gripped, the drum its rope winds on
export function crank(k) {
  return make(56, 78, 28, 72, (K) => { const f = 72, x = 28, y = f + WHEEL[1], a0 = (k * PI) / 16 + 0.1; for (const s of [-1, 1]) K.timber(x + s * 13 + 4, f, x + 4, y + 5, 6, MT.oakD, { ...sq, z: 6 }); K.timber(x - 6, f - 11, x + 14, f - 11, 5, MT.oak, { ...sq, z: 9 }); K.slab((a, b) => hypot(a + 0.5 - x, b + 0.5 - y) < 6, MT.oak, { box: box(x, y, 7), z: 12, bev: 2, h: 3 });
    K.slab((a, b) => { const q = hypot(a + 0.5 - x, b + 0.5 - y); return q < 15 && q > 10.6; }, MT.iron, { box: box(x, y, 16), z: 17, bev: 1.6, h: 2.4 }); for (let i = 0; i < 4; i++) { const c = cos(a0 + (i * PI) / 4), s = sin(a0 + (i * PI) / 4); K.timber(x + c * 20, y + s * 20, x - c * 20, y - s * 20, 3, MT.oakL, { z: 19, ...flat }); } K.slab((a, b) => hypot(a + 0.5 - x, b + 0.5 - y) < 3.4, MT.ironL, { box: box(x, y, 4), z: 24, bev: 1.4 }); });
}
const frameAt = (deg, x, y) => { const a = (-deg * PI) / 180, c = cos(a), s = sin(a); return (u, v) => [x + c * u - s * v, y + s * u + c * v]; };
// the bolt in its groove, or in the air: a shaft, an iron head with its two barbs, a pair of red vanes
function bolt(K, p, z, tail = -46) {
  K.timber(...p(tail, -9), ...p(106, -9), 5, MT.oakL, { z, ...flat }); K.slab([p(95, -17), p(124, -9), p(95, -1), p(101, -9)], MT.ironL, { z: z + 3, bev: 2, h: 3 });
  for (const s of [-1, 1]) K.slab([p(tail, -9), p(tail + 6, -9 + s * 8), p(tail + 22, -9 + s * 8), p(tail + 28, -9)], MT.red, { z: z - 1 + s, bev: 1 });
}
export function stock(deg, st) {
  return make(230, 210, 86, 128, (K) => { const p = frameAt(deg, 86, 128), T = (a, b, c, d, w, mt, z, q) => K.timber(...p(a, b), ...p(c, d), w, mt, { ...sq, z, ...q });
    T(-68, 4, 86, 4, 13, MT.oak, 22); T(-68, -5, 88, -5, 5, MT.oakD, 24); T(-70, -4.5, 90, -4.5, 5, MT.oakL, 26); for (const a of [-60, -26, 14, 74]) T(a, -4, a, 11, 6, MT.iron, 28); K.slab((a, b) => hypot(a + 0.5 - p(0, 4)[0], b + 0.5 - p(0, 4)[1]) < 5, MT.ironL, { box: box(...p(0, 4), 6), z: 31, bev: 2, h: 3 });
    // the spring frame
    T(58, -48, 58, 46, 7, MT.oak, 24); for (const [v, z] of [[-34, 27], [30, 29]]) { T(58, v - 14, 58, v + 16, 26, MT.oakD, z); for (const q of [-13, 15]) T(43, v + q, 73, v + q, 5, MT.ironL, z + 5); for (let i = -2; i < 3; i++) T(58 + i * 4, v - 10, 58 + i * 4 + 1.6, v + 12, 2.8, LIN(2.8, 2.4), z + 5, flat); }
    // the arms and the string: drawn back, half wound, or flown home
    const at = st === 'set' ? [[14, -72], [20, 42], -50] : st === 'half' ? [[30, -70], [35, 43], -16] : [[80, -70], [80, 46], 80], [A, B, s] = at; T(56, -32, ...A, 6, MT.ironL, 38, { sq: 0, r1: 0.5, ...flat, bow: st === 'shot' ? 2 : 5 }); T(56, 32, ...B, 6, MT.iron, 26, { sq: 0, r1: 0.5, ...flat });
    if (st === 'shot') { T(...A, 80, -8, 2.2, LIN(3.4, 1), 40, { sq: 0, ...flat, bow: 3 }); T(...B, 80, -8, 2, LIN(1.8, 1), 25, { sq: 0, ...flat, bow: -3 }); } else { T(...A, s, -8, 2.2, LIN(3.4, 1), 40, { sq: 0, ...flat }); T(...B, s, -6, 2, LIN(1.8, 1), 21, { sq: 0, ...flat }); T(s - 6, -9, s + 5, -9, 6, MT.iron, 41); }
    if (st === 'set') bolt(K, p, 34); });
}
export const flying = (deg) => make(210, 170, 60, 120, (K) => bolt(K, frameAt(deg, 60, 120), 10, -24), {});
// where the point of the bolt leaves it, from the foot of the trestle, muzzle to the right
export const muzzle = (deg) => { const [x, y] = frameAt(deg, 0, -PIVOT)(100, -9); return [x, y]; };
// a hole in a wall stopped up in a hurry, two tiles by four: what lay about, packed dry, two boards spiked across it and a gunner's ring in chalk; and what lies there when a bolt has been through it.
// The origin is the hole's upper left corner
const ROUGH = { ...MT.stone, b: 3 }, inside = (x, y) => x >= 0 && x < 32 && y >= 0 && y < 64;
export function stopped() {
  return make(32, 64, 0, 0, (K) => { K.stones(inside, [0, 0, 32, 64], ROUGH, { ch: [7, 11], cl: [8, 15], z: 0, seed: 12, tone: 1.5, gone: 0.05, roll: 3.4, jit: 2.4 }); K.tint((x, y) => (x < 2 || x > 29 || y < 3 ? -1.4 : x < 4 || y < 5 ? -0.6 : 0));
    for (const [a, b] of [[11, 14], [54, 49]]) { K.timber(-1, a, 33, b, 8, MT.oak, { sq: 1, z: 9, wob: 0.5, rough: 0.1 }); for (const x of [4, 27]) K.slab(quad(x - 1, a + ((b - a) * x) / 32 - 1, 3, 3), MT.ironL, { z: 15, bev: 1 }); }
    after(K, (I) => { const C = FOES_DEAD.bone, c = [C[C.length - 1], C[C.length - 2]]; for (let y = 20; y < 46; y++) for (let x = 3; x < 29; x++) { const q = hypot(x - 15.5, y - 32.5), n = (x * 7 + y * 13) % 11; if (q > 8.2 && q < 10.2 && n) I.px(x, y, c[n % 3 ? 0 : 1]); if (q < 2.2) I.px(x, y, c[0]); } }); }, { line: false });
}
export function fallen() {
  return make(60, 64, 14, 0, (K) => { const Q = [[3, 11, 7], [13, 13, 9], [25, 12, 11], [36, 14, 8], [48, 9, 6], [18, 10, 17], [30, 9, 18]]; Q.forEach(([x, w, h], i) => K.slab([[x, 64 - (i > 4 ? 8 : 0)], [x + 1, 64 - h], [x + w - 3, 63 - h], [x + w, 66 - h], [x + w, 64 - (i > 4 ? 8 : 0)]], ROUGH, { z: 4 + (i % 3), bev: 2, h: 3 })); K.timber(6, 60, 33, 44, 6, MT.oak, { sq: 1, z: 14, wob: 0.6, rough: 0.2, rag: 4 }); });
}
