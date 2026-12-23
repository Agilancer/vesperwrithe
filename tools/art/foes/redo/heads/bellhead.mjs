// The Bell-Head, remade: a bronze bell cast with a scowling face, green where the rain has run, its tongue an iron clapper that hangs out
// of its mouth and swings behind the bell. One model, swung from its crown.
import { clay, egg, ball, bar, box, ring, lathe3, join, cut, pair, set, bump, slab, STUFF, PAL, stage, bakeTable, S, TAU, lerp, clamp, turn3, go } from './_heads.mjs';
const { ENV } = PAL, BR = ENV.bronze, VD = [ENV.verdigris[0], ENV.verdigris[0], ENV.verdigris[1], ENV.verdigris[2], PAL.HERO.verdigris[1], PAL.HERO.verdigris[2]], IRON = ENV.iron, FIRE = ENV.flame;
export const K = { w: 10, h: 28 };
// its origin is where the crown hangs; it stands 33 px from there to its lip
const out = lathe3([[1, 0.1], [1.4, 4], [3, 6.2], [5, 7], [12, 7.4], [18, 8.2], [23, 9.8], [26, 11.6], [28, 13], [29.4, 13.2]]);
const inn = lathe3([[8, 0.1], [9, 5], [18, 6.6], [24, 8.6], [28, 11.2], [31, 12]]);
const hoop = (y, r, w) => ring([0, y, 0], r, w), eyes = pair(egg([7, 11.6, 3.5], [3.4, 1.7, 2], [0, 0, 22]));
const face = join(0.8, pair(bar([8.6, 10.2, 0.9], [6.4, 7.8, 5.6], 1.25, 1.05)), bar([8, 9.6, 0], [10, 16, 0], 0.9, 1.5), pair(egg([6.8, 16.6, 4.2], [1.6, 1.5, 1.9])));
const mouth = join(0.5, box([8.6, 20.4, 0], [3, 1.5, 3.4], 0.7), pair(box([7.6, 21.4, 3.2], [3, 1.2, 1.4], 0.5)));
export const bell = cut(0.4, join(0.7, out, hoop(4.4, 6.9, 0.8), hoop(24.6, 10.9, 0.7), hoop(29, 13, 1), face), inn, eyes, mouth);
const crown = join(0.6, ring([0, -1.4, 0], 2.6, 1, [0, 90, 0]), pair(rope3()));
function rope3() { return join(0.5, bar([0.4, 3, 5], [0.6, -0.6, 8.4], 1.7, 1.5), bar([0.6, -0.6, 8.4], [0.4, 3.6, 9.6], 1.5, 1.1)); }
// p: [x, y] the crown from the feet; sw: the swing, degrees (+ the lip goes back, the face leans to him); cl: the clapper's; eye 0..2; yaw
export function paint(st, f, p) {
  const c = clay(st), T = [p.yaw ?? 44, p.sw || 0, p.lean ?? 4], at = [p.x || 0, -(p.y ?? 38), 0], e = p.eye ?? 1;
  const rust = ({ x, y, z, v }) => { if (y > 6 && Math.hypot(x, z) < 6 + Math.max(0, y - 16) * 0.42 && y < 29) return e > 1 && y > 19.4 && y < 22.6 && Math.abs(z) < 1.5 && x < 6.6 ? { c: FIRE[y > 20.6 ? 3 : 2] } : { R: BR, d: -4 };
    const a = Math.atan2(z, x), n = S(a * 5 + 1) * 1.1 + S(a * 11) * 0.8; if ((y > 28.6 && S(a * 3 + 0.6) > -0.2) || (y > 25.4 + n * 1.5 && S(a * 3 + 0.6) > 0.35)) return { R: VD, th: STUFF.matte }; if (y > 4 && y < 5.4) return 1; return 0; };
  const b = c.body({ f: bell, at, turn: T, mid: [0, 15, 0], r: 21, R: BR, th: STUFF.metal, tone: rust, id: 1, ramps: [VD] });
  c.body({ f: crown, at, turn: T, mid: [0, 1, 0], r: 13, R: VD, th: STUFF.matte, id: 2 });
  const M = turn3([0, p.sw || 0, 0]), q = go(M, [0, 10, 0], at), a = ((p.cl ?? p.sw ?? 0) * Math.PI) / 180, cn = p.cn ?? 25, tip = [q[0] - S(a) * cn, q[1] + Math.cos(a) * cn, 0];
  c.body({ f: join(0.6, bar([0, 0, 0], [tip[0] - q[0], tip[1] - q[1], 0], 0.9), ball([tip[0] - q[0], tip[1] - q[1], 0], 2.9), bar([tip[0] - q[0], tip[1] - q[1], 0], [(tip[0] - q[0]) * 1.17, (tip[1] - q[1]) * 1.17, 0], 1.3, 1.1)), ghost: 1, at: q, turn: [0, 0, 0], mid: [(tip[0] - q[0]) / 2, (tip[1] - q[1]) / 2, 0], r: 18, R: IRON, th: STUFF.metal, id: 3 });
  if (e) for (const z of [3.4, -3.4]) c.dot(b, [6, 11.8, z], e > 1 ? [[0, 0, FIRE[5]], [-1, 0, FIRE[3]], [1, 0, FIRE[3]]] : [[0, 0, FIRE[3]], [-1, 0, FIRE[1]]], 2.4);
  const { box } = c.bake({ gap: 3.5 });
  return { back: -90, body: box, keep: (q) => FIRE.includes(q) };
}
const sway = (n, a, dur) => Array.from({ length: n }, (_, i) => [dur, { sw: a * S((i * TAU) / n), cl: a * 1.5 * S((i * TAU) / n - 1), y: 38 + 0.8 * Math.cos((2 * i * TAU) / n) }]);
const TABLE = {
  idle: { loop: true, keys: sway(8, 5, 6) },
  walk: { loop: true, keys: sway(8, 11, 4) },
  // swings right back, hangs there, and tolls
  toll: { tell: [2, 'heavy', 13], ev: { 4: 'toll' }, pt: { 4: [0, -14] }, sfx: { 0: 'grind' }, keys: [[4, { sw: -14, cl: -4, eye: 2 }], [4, { sw: -30, cl: -18, eye: 2 }], [13, { sw: -39, cl: -30, eye: 2, x: 1 }], [2, { sw: 4, cl: -34, eye: 2 }], [4, { sw: 36, cl: 2, eye: 2, x: -1 }], [5, { sw: 26, cl: 40, eye: 2 }], [5, { sw: -12, cl: 6 }], [6, { sw: -8, cl: -14 }], [6, { sw: 3, cl: -4 }]] },
  climb: { loop: true, keys: [0, 1, 2, 3].map((i) => [5, { sw: 3 * S((i * TAU) / 4), cl: 0, cn: 21, eye: 2 }]) },
  poise: { keys: [[5, { sw: 7, cl: 2, cn: 18, eye: 2, y: 40 }], ...[0, 1, 2, 3, 4].map((i) => [5, { sw: i & 1 ? 14 : 10, cl: 4, cn: 15, eye: 2, y: 41, x: i & 1 ? 0 : -1 }]), [4, { sw: 3, cn: 15, eye: 2, y: 44 }]] },
  fall: { loop: true, keys: [[3, { sw: 0, cn: 12, eye: 2, y: 34 }], [3, { sw: 1, cn: 12, eye: 2, y: 34 }]] },
  clang: { keys: [[3, { sw: 0, cn: 12, eye: 2, y: 30, tilt: 0 }], [4, { sw: -5, cn: 14, eye: 1, y: 31 }], [4, { sw: 4, cn: 14, eye: 1, y: 31 }], [5, { sw: -3, cn: 14, eye: 0, y: 30 }], [6, { sw: 2, cn: 14, eye: 0, y: 30 }], [16, { sw: 0, cn: 14, eye: 0, y: 30 }], [6, { sw: -4, cn: 16, eye: 1, y: 31 }], [6, { sw: 3, cn: 20, eye: 1, y: 34 }]] },
  guard: { sfx: { 0: 'grind' }, keys: [[3, { sw: 20, cl: 4, eye: 0 }], [3, { sw: 44, cl: 14, eye: 0, x: -4, y: 35 }], [30, { sw: 54, cl: 22, eye: 0, x: -6, y: 34 }], [4, { sw: 26, cl: 30 }], [4, { sw: 6, cl: 10 }]] },
  jolt: { keys: [[3, { sw: 66, cl: 20, eye: 0, x: -10, y: 33 }], [4, { sw: 30, cl: 46, eye: 0, x: -7 }], [5, { sw: -8, cl: 10, x: -3 }], [5, { sw: 4, cl: -8 }]] },
  hurt: { keys: [[3, { sw: -26, cl: 10, eye: 2, x: -3 }], [4, { sw: -8, cl: -30, eye: 1, x: -2 }], [5, { sw: 12, cl: -6 }], [4, { sw: 2, cl: 6 }]] },
  // it drops, stands a moment on its lip, and goes over on its side
  death: { sfx: { 5: 'clang' }, keys: [[4, { sw: -30, cl: 12, eye: 2, y: 36 }], [5, { sw: 16, cl: -26, eye: 1, y: 34 }], [4, { sw: 0, cn: 14, eye: 0, y: 30 }], [5, { sw: -22, cl: -8, cn: 15, eye: 0, y: 31, x: 4 }], [4, { sw: -58, cl: -40, cn: 18, eye: 0, y: 26, x: 12 }], [5, { sw: -106, cl: -74, cn: 21, eye: 0, y: 7.6, x: 16 }], [4, { sw: -98, cl: -70, cn: 21, eye: 0, y: 10.4, x: 16 }], [40, { sw: -105, cl: -73, cn: 21, eye: 0, y: 7.8, x: 16 }]] },
};
// the ring of it: a hoop of sound that widens (8 px and 6.4 more a frame), cut where it thins
function ringAt(i) { const st = stage({ w: 8, h: 8, n: 7 }, { name: 's', j: i }), r = 8 + i * 6.4, G = ENV.gold, [cx, cy] = st.P([0, -60]), L = st.frame.img, w = [3, 2.8, 2.6, 2.2, 1.7, 1.3][i];
  for (let y = -46; y <= 46; y++) for (let x = -46; x <= 46; x++) { const d = Math.hypot(x, y / 0.8), a = Math.atan2(y / 0.8, x); if (d > r + 0.6 || d < r - w) continue; if (i > 1 && S(a * 4 + i) > (i > 3 ? 0.55 : 0.8)) continue; L.px(cx + x, cy + y, G[d > r - 0.8 ? (i > 3 ? 3 : 4) : i < 2 ? 5 : 3]); }
  return { img: L, ox: cx, oy: cy }; }
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { toll: [0, 1, 2, 3, 4, 5].map(ringAt) } });
