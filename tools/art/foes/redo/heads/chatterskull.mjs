// The Chattering Skull, remade: an old brown-white skull that gets about on its own jaw. The braincase, the cheeks and the jaw are
// modelled; the sutures, teeth and the cold sparks in its sockets are set in by hand.
import { clay, lathe3, egg, ball, bar, box, join, cut, pair, slab, set, STUFF, PAL, bakeTable, S, TAU, lerp, R } from './_heads.mjs';
const { FOES_DEAD: FD } = PAL, BONE = FD.boneOld, SOUL = FD.soul, DARK = FD.marrow;
export const K = { w: 6, h: 14 };
// ---- the skull: its origin is the hinge of the jaw. x ahead, y down
const cran = join(2.4, egg([-1.6, -7.4, 0], [7.2, 6.3, 6.1]), egg([3.4, -4.6, 0], [3.6, 4.4, 4.6]));
const cheek = pair(join(1, bar([-1, -1.6, 4.6], [4.6, -2.2, 3.4], 0.9, 1.2)));
const muzzle = join(1.6, box([5, -0.9, 0], [2.6, 2, 2.6], 1.4));
const brow = pair(bar([5.6, -7.2, 0.8], [3, -7, 4.6], 1.2, 1));
export const skull = cut(0.5, join(1.2, cran, cheek, muzzle, brow), pair(egg([5.7, -4.5, 2.7], [3, 2.6, 2.15])), set(slab([[-1, 1.4], [0, -1.6], [1, 1.4]], 3, 0.3), [8.4, -2.4, 0], [90]));
export const jaw = join(1.2, pair(bar([0, 0, 4], [0.6, 3, 3.8], 1.2, 1.3)), pair(bar([0.6, 3, 3.8], [6, 3.6, 1.6], 1.3, 1.4)), bar([6, 3.7, -1.6], [6, 3.7, 1.6], 1.5), box([5.6, 2.4, 0], [1.6, 1, 2.4], 0.8));
const TOP = lathe3([[-13.6, 0.1], [-13, 3], [-11.4, 5.6], [-9, 7], [-6.4, 7.3], [-4.6, 6.6], [-2.6, 6.8], [-0.6, 5.9], [1.2, 5.2], [3.4, 5], [4.7, 4.1], [5, 0.1]]);
// p: [x, y] the hinge from the feet; nod, yaw, lean; open: the jaw, degrees; eye 0 dark .. 3 blazing; pr: the pair of them pressed
export function paint(st, f, p) {
  const c = clay(st), T = [p.yaw ?? 50, p.nod ?? 0, p.lean ?? 6], at = [p.x || 0, -(p.y ?? 4.6), 0], e = p.eye ?? 1;
  // spun fast there is no face to see: the skull is a top, its sockets one dark band with the cold light run out along it, its teeth another
  if (p.sm) {
    c.body({ f: TOP, at, turn: [0, (p.nod || 0) * 1.6, p.lean ?? 6], mid: [0, -4.6, 0], r: 11, R: BONE, th: STUFF.bone, id: 1, ramps: [DARK, SOUL], tone: ({ x, y, z }) => { const w = Math.atan2(z, x) + p.sm * 2.4;
      if (y > -6.1 && y < -3) return Math.abs(y + 4.6) < 0.62 && S(w) > -0.35 ? { c: SOUL[S(w) > 0.6 ? 5 : S(w) > 0.1 ? 4 : 2] } : { R: DARK, d: -1 }; if (y > 0.5 && y < 1.6) return { R: DARK, d: -1 };
      const q = S(w + y * 0.9); return Math.abs(((y + 40) % 2.6) - 1.3) < 0.55 && q > 0.1 ? (q > 0.7 ? -2 : -1) : 0; } });
    const { box } = c.bake({ gap: 2.6 }); return { body: box, keep: (q) => SOUL.includes(q) };
  }
  const suture = ({ x, y, z, v }) => { if (x > 6.4 && y > -3.9 && y < -1.2 && Math.abs(z) < 1.1) return { R: DARK, d: -1 }; if (Math.hypot((x - 5.7) / 3, (y + 4.5) / 2.6, (Math.abs(z) - 2.7) / 2.15) < 1.04) return { R: DARK, d: -1 }; const w = -2.6 + S(y * 2.1) * 0.7; return Math.abs(x - w) < 0.4 && y < -5 ? -1 : 0; };
  const b = c.body({ f: skull, at, turn: T, mid: [0.6, -5.6, 0], r: 10.6, R: BONE, th: STUFF.bone, tone: suture, id: 1, ramps: [DARK] });
  const j = c.body({ f: jaw, at: p.off ? [p.off[0], -p.off[1], 0] : at, turn: p.off ? [44, p.off[2], 0] : [T[0], T[1] + (p.open || 0), T[2]], mid: [3, 2.4, 0], r: 7.4, R: BONE, th: STUFF.bone, d: -1, id: 2 });
  for (const z of [-3.2, -1.9, -0.6, 0.7, 2, 3.2]) { c.dot(b, [7.5 - Math.abs(z) * 0.35, 0.3, z], (z * 10 + 40) % 2 < 1 ? BONE[5] : BONE[5], 1.2); c.dot(b, [7.6 - Math.abs(z) * 0.35, 0.3, z + 0.65], BONE[1], 1.2); }
  if (e) for (const z of (p.nod || 0) < -20 ? [2.7] : [2.7, -2.7]) c.dot(b, [4.6, -4.3, z], e > 2 ? [[0, 0, SOUL[5]], [-1, 0, SOUL[3]], [1, 0, SOUL[4]], [0, -1, SOUL[3]], [0, 1, SOUL[2]]] : e > 1 ? [[0, 0, SOUL[5]], [1, 0, SOUL[5]], [0, 1, SOUL[4]], [1, 1, SOUL[3]], [-1, 0, SOUL[2]]] : [[0, 0, SOUL[5]], [1, 0, SOUL[4]], [0, 1, SOUL[3]], [1, 1, SOUL[2]]], 0.9);
  // the dark behind the teeth, and the teeth: five above, set apart
  if (!p.off && (p.open || 0) > 6) c.body({ f: egg([4.6, 0.9 + p.open * 0.022, 0], [2.6, 1.1 + p.open * 0.03, 2.5]), at, turn: [T[0], T[1] + p.open * 0.5, T[2]], mid: [4.6, 1.4, 0], r: 4.6, R: [DARK[0], DARK[0], DARK[0], DARK[0], DARK[0], DARK[1]], ghost: 1, id: 3 });
  for (const z of [-2.5, -1.25, 0, 1.25, 2.5]) c.dot(b, [7.3 - Math.abs(z) * 0.35, 1.05, z], [[0, 0, BONE[5]]], 1.5);
  const { box } = c.bake({ gap: 2.6 });
  return { body: box, keep: (q) => SOUL.includes(q) };
}
const F0 = 50;
// a hop: squash, push, up with the jaw trailing open, over, down, shut
const HOP = [[3, { y: 3.9, nod: 8, open: -2 }], [3, { y: 5.4, nod: -8, open: 14 }], [5, { y: 5.8, nod: -12, open: 26 }], [5, { y: 5.6, nod: 2, open: 20 }], [3, { y: 5, nod: 12, open: 8 }], [3, { y: 3.8, nod: 7, open: -3 }]];
const SPIN = (i, o = {}) => ({ yaw: F0 + i * 45, lean: 10, nod: i & 1 ? 2 : -2, y: 4.4, eye: 2, open: -2, ...o });
const TABLE = {
  idle: { loop: true, keys: [[4, { open: 25, nod: -3 }], [4, { open: -1 }], [4, { open: 22, nod: -2 }], [4, { open: -2, nod: 1 }], [4, { open: 25, nod: -4 }], [6, { nod: -1 }], [18, { nod: 1, yaw: 53 }], [12, { nod: 3, yaw: 46 }]] },
  walk: { loop: true, keys: HOP },
  leap: { keys: [[3, { nod: -10, open: 16, x: -1, eye: 2 }], [3, { nod: -24, open: 40, x: -2, eye: 3 }], [7, { nod: -31, open: 66, x: -3, eye: 3, y: 5.4 }], [4, { nod: -14, open: 48, y: 6, eye: 3 }], [4, { nod: 4, open: 50, y: 6, eye: 3 }], [4, { nod: 16, open: 22, y: 6, eye: 2 }], [6, { nod: 14, open: -4, y: 3.7 }], [5, { nod: 4, open: 4 }]] },
  whirl: { ev: {}, sfx: { 0: 'tick', 3: 'tick', 5: 'tick', 7: 'tick', 9: 'dash' }, tell: [2, 'glint', 20, [6, -14, 6, 6]],
    keys: [[5, { nod: 10, open: -3, y: 4, eye: 2 }], ...[1, 2, 3, 4, 5, 6, 7].map((i) => [[6, 5, 4, 3, 3, 2, 2][i - 1], SPIN(i, i > 3 ? { sm: i } : {})]), ...Array.from({ length: 16 }, (_, i) => [2, SPIN(i, { y: 4.4 + (i % 4 < 2 ? 0 : 0.8), lean: 12, x: 0, sm: i + 9 })]),
      [6, { yaw: 30, nod: -14, lean: 18, open: 10, eye: 1 }], [7, { yaw: 64, nod: 12, lean: -6, open: 14, eye: 1 }], [7, { yaw: 36, nod: -10, lean: 14, open: 6, eye: 1 }], [7, { yaw: 60, nod: 7, lean: 0, open: 9, eye: 1 }], [6, { yaw: 50, nod: 0, open: 0 }]],
    go: Object.fromEntries(Array.from({ length: 16 }, (_, i) => [8 + i, i > 13 ? 1.6 : 3])), hit: Object.fromEntries(Array.from({ length: 15 }, (_, i) => [8 + i, [-7, -16, 15, 16]])) },
  guard: { sfx: { 1: 'tick' }, keys: [[3, { nod: 22, open: -3, y: 4.2 }], [4, { nod: 46, open: -4, y: 5.4, x: -1, eye: 0 }], [26, { nod: 52, open: -4, y: 6, x: -1, eye: 0 }], [4, { nod: 30, open: 0, y: 5 }], [4, { nod: 8 }]] },
  jolt: { keys: [[3, { nod: 60, open: -4, y: 7, x: -3, eye: 0 }], [4, { nod: 40, open: 6, y: 5.6, x: -2, eye: 1 }], [5, { nod: 10, open: 12 }]] },
  hurt: { keys: [[3, { nod: -24, open: 34, x: -2, eye: 3 }], [4, { nod: -12, open: 20, x: -1, yaw: 38 }], [4, { nod: 6, open: 4 }]] },
  jump: { keys: [HOP[0], [6, HOP[2][1]], [6, { y: 5.6, nod: 8, open: 24 }]].map(([d, q], i) => [i ? 6 : 4, q]) },
  land: { keys: [[4, HOP[5][1]], [6, { nod: 3, open: 2 }]] },
  // struck, it spins up off its jaw, comes down on its side, and the jaw rolls clear of it: all of it lies there
  death: { sfx: { 4: 'knock' }, keys: [[4, { nod: -30, open: 44, y: 6, eye: 3 }], [4, { nod: -70, open: 60, y: 12, x: -3, eye: 2, yaw: 40 }], [5, { nod: -108, open: 50, y: 12, x: -5, eye: 1, yaw: 40 }], [5, { nod: -78, y: 5.4, x: -5, eye: 0, yaw: 46, lean: -8, off: [8, 5.2, -20] }], [6, { nod: -34, y: 2.2, x: -5, eye: 0, yaw: 52, lean: -16, off: [10, 5, 10] }], [5, { nod: -12, y: 1.4, x: -4, eye: 0, yaw: 54, lean: -18, off: [11, 4.9, -6] }], [40, { nod: -20, y: 1.7, x: -4, eye: 0, yaw: 53, lean: -18, off: [11, 4.9, 0] }]] },
};
export const bakeKind = (only) => bakeTable(K, paint, TABLE, only);
