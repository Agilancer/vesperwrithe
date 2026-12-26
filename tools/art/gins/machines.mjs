// The castle's great machines, the parts of them that move (src/machines.js draws them; what stands still is in the room's own picture):
//   the orrery (Celestial Stacks): six worlds, each under a brass dish he can stand on, at the end of an arm that goes round its post; the sun on the post
//   the beam press (the Undercroft): a whole oak on a pin at its heel, at thirty-one angles from hauled up to come down, and the platen it drives into the cage
//   the drop hammer (the Cold Forge): an iron tup on an oak board, let fall between its posts
// Every angle of the beam is laid anew, no picture is turned. Look: node tools/art/packs/machines.mjs <out.png>
import { make, after, bar, rod, MT, E, box, quad, disc, cos, sin, abs, hypot, floor, round, PI, ARMS } from './_kit.mjs';
import { F } from '../mason.mjs';
const flat = { wob: 0, rough: 0 }, sq = { sq: 1, wob: 0, rough: 0.02 }, N0 = { tex: 'none' };
const noise = (x, y, s) => { const q = Math.sin(floor(x) * 127.1 + floor(y) * 311.7 + s * 74.7) * 43758.5453; return q - floor(q); };
const soft = (x, y, s) => { const a = floor(x), b = floor(y), u = x - a, v = y - b, f = (t) => t * t * (3 - 2 * t), m = (p, q, t) => p + (q - p) * t; return m(m(noise(a, b, s), noise(a + 1, b, s), f(u)), m(noise(a, b + 1, s), noise(a + 1, b + 1, s), f(u)), f(v)); };

// ---------------------------------------------------------------- the orrery
// the worlds, nearest the drum first: [its radius, its stuff, how its face is broken]
const LN = E.stone.slice(1, 7);
export const WORLDS = {
  earth: [14, { R: F.teal, b: 2.2, amp: 2.8, ...N0 }, (u, v, x, y) => (soft(x / 5 + 3, y / 4, 7) > 0.54 ? 1.3 : 0)],
  banded: [17, { R: F.ochre, b: 2.4, amp: 2.8, ...N0 }, (u, v) => 1.7 * [-0.5, 0.5, -0.9, 0.3, 0.7, -0.7, 0.2, -0.4][Math.max(0, Math.min(7, floor((v * 0.94 - u * 0.24 + u * u * 0.26 + 1.05) * 3.6)))]],
  red: [10, { R: E.carpet.slice(0, 6), b: 2.4, amp: 2.8, ...N0 }, (u, v, x, y) => (soft(x / 4, y / 3, 9) - 0.5) * 1.6],
  pale: [11, { R: LN, b: 3, amp: 2.8, ...N0 }, (u, v, x, y) => (soft(x / 5, y / 4, 4) > 0.62 ? -1 : 0)],
  small: [8, { R: E.iron.slice(1, 7), b: 2.6, amp: 2.8, ...N0 }, (u, v, x, y) => (soft(x / 3, y / 3, 2) - 0.5)],
  ringed: [13, { R: F.ochre, b: 2.8, amp: 2.6, ...N0 }, (u, v) => (abs(v - 0.1 + u * 0.24) < 0.12 ? -0.8 : 0)],
};
const W = 48;   // a dish, three tiles
// its origin is the left end of the dish's upper face
export const world = (k) => { const [r, mt, face] = WORLDS[k], H = r * 2 + 18; return make(W + 12, H + 8, 6, 4, (K) => { const x = 6, y = 4, cx = x + W / 2, cy = y + 13 + r;
  rod(K, cx, y + 6, cx, cy, 3, MT.brass, 3); K.field(box(cx, cy, r), disc(cx, cy, r), (a, b) => 6 + r * 0.95 * Math.sqrt(Math.max(0, 1 - ((a + 0.5 - cx) / r) ** 2 - ((b + 0.5 - cy) / r) ** 2)), mt, { t: (a, b) => face((a + 0.5 - cx) / r, (b + 0.5 - cy) / r, a - cx + 40, b - cy + 40) });
  if (k === 'ringed') K.slab((a, b) => { const e = (a + 0.5 - cx) * 0.96 + (b + 0.5 - cy) * 0.28, g = -(a + 0.5 - cx) * 0.28 + (b + 0.5 - cy) * 0.96, q = hypot(e / (r + 9), g / 5); return q < 1 && q > 0.7 && !(g < 0 && hypot(e, g) < r); }, MT.brassL, { box: box(cx, cy, r + 10), z: 24, bev: 0.9 });
  bar(K, cx - 3, y + 10, 6, 4, MT.brass, 12, { bev: 1.4 });
  // the dish: a tread, a rim under it, a boss where the arm comes in
  K.slab([[x + 3, y + 4], [x + W - 3, y + 4], [x + W - 13, y + 11], [x + 13, y + 11]], { ...MT.brass, b: 2.7 }, { z: 6, bev: 1.8, h: 2.4 }); bar(K, x, y, W, 5, MT.brass, 9, { bev: 1.6, h: 2 }); for (const s of [0, W - 5]) bar(K, x + s, y - 1, 5, 7, MT.brassL, 11, { bev: 1.4, h: 2 });
  after(K, (I) => { I.hline(x + 5, x + W - 6, y, E.bronze[6] || E.bronze[5]); for (let i = x + 9; i < x + W - 8; i += 6) { I.px(i, y + 2, E.bronze[1]); I.px(i + 1, y + 2, E.bronze[1]); } }); }, { sd: r }); };
// the post from the drum to the walk over it, five collars, and the sun on it (SUN px over the drum). Its origin is its foot
export const POST = 322, SUN = 262, COLLARS = [48, 96, 144, 192, 240, 288];   // (px over the drum: the six arms' own heights)
export const post = () => make(76, POST + 8, 38, POST + 4, (K) => { const x = 38, f = POST + 4;
  rod(K, x, 3, x, f, 6, MT.brass, 4, { r1: 1.35 }); for (const v of [4, ...COLLARS]) { const z = 9; K.slab(disc(x, f - v + 7, 8, 4.6), MT.brass, { box: box(x, f - v + 7, 10), z, bev: 2.4, h: 3.4 }); K.slab(quad(x - 6, f - v + 12, 12, 3), MT.brassD, { z: 8, bev: 1 }); }
  K.field(box(x, 7, 7), disc(x, 7, 5), (a, b) => 12 + 4 * Math.sqrt(Math.max(0, 1 - ((a + 0.5 - x) / 6) ** 2 - ((b + 0.5 - 7) / 6) ** 2)), MT.brass, {});   // the knob it ends in
  // the sun: a face, as it is painted over the maps; sixteen rays, long and short
  const y = f - SUN, R = 19, G = { ...MT.gilt, b: 2.7, amp: 1.5 }, GL = { ...MT.gilt, b: 2.9 }; for (let i = 0; i < 16; i++) { const a = (i * PI) / 8, q = i % 2 ? 6 : 11; K.slab([[x + cos(a - 0.15) * R, y + sin(a - 0.15) * R], [x + cos(a) * (R + q), y + sin(a) * (R + q)], [x + cos(a + 0.15) * R, y + sin(a + 0.15) * R]], GL, { z: 12, bev: 1, h: 1.6 }); }
  K.field(box(x, y, R), disc(x, y, R), (a, b) => 13 + R * 0.8 * Math.sqrt(Math.max(0, 1 - ((a + 0.5 - x) / (R + 1)) ** 2 - ((b + 0.5 - y) / (R + 1)) ** 2)), { ...G, ...N0 }, {}); K.slab((a, b) => { const d = hypot(a + 0.5 - x, b + 0.5 - y); return d < R && d > R - 2.6; }, MT.brass, { box: box(x, y, R + 1), z: 22, bev: 1.2 });
  after(K, (I) => { const D = E.gold[1], M = E.gold[2], L = E.gold[5] || E.gold[4], X = round(x), Y = round(y), row = (Q, c) => { for (const [a, b, n] of Q) for (let i = 0; i < n; i++) I.px(X + a + i, Y + b, c); };   // heavy lids, a long nose, a mouth that does not mean to smile
    row([[-11, -5, 8], [3, -5, 8], [-12, -4, 3], [10, -4, 3], [-9, -1, 5], [4, -1, 5], [-10, 0, 1], [9, 0, 1], [-2, 6, 5], [-6, 10, 12], [-7, 9, 2], [6, 9, 2], [-3, 13, 6]], D); row([[-9, 0, 6], [4, 0, 5], [-2, -4, 1], [-3, 4, 1], [3, 4, 1], [-13, 3, 1], [13, 3, 1]], M); row([[-9, -2, 5], [4, -2, 5], [0, -4, 1], [0, -3, 1], [0, -2, 1], [0, -1, 1], [0, 0, 2], [0, 1, 2], [0, 2, 2], [-1, 3, 3], [-1, 4, 3], [-11, 5, 4], [8, 5, 4], [-3, 11, 6]], L); }); }, { sd: 5 });
// the little strut under an arm where it leaves the post; its origin the post's middle at the arm's height, reaching right
export const strut = () => make(34, 22, 3, 5, (K) => { rod(K, 5, 19, 28, 7, 3, MT.brassD, 3, { bow: 3 }); });

// ---------------------------------------------------------------- the beam press: in px about its pin. The room's own numbers: the pin at ARM px from the middle of the cage
export const ANGLES = 31, ARM = 146, FAR = 262, DROP = 88, LOW = 20;   // (LOW: how far under the pin the beam's middle lies over the cage when it is down)
export const slope = (i) => Math.asin((DROP * (1 - i / (ANGLES - 1)) - LOW) / ARM);   // up is plus; i 0 hauled up, the last one down
export const beam = (i) => { const a = slope(i), c = cos(a), s = sin(a), up = round(Math.max(0, s) * FAR) + 34, dn = round(Math.max(0, -s) * FAR) + 34, ox = FAR + 12, w = ox + 34;
  return make(w, up + dn, ox, up, (K) => { const at = (u, v) => [ox - c * u + s * v, up - s * u - c * v];   // u along it to the far end, v over its middle
    const wide = (u) => 38 - ((u + 20) / (FAR + 20)) * 13, inv = (x, y) => { const X = ox - x - 0.5, Y = up - y - 0.5; return [c * X + s * Y, -s * X + c * Y]; };
    K.field([0, 0, w, up + dn], (x, y) => { const [u, v] = inv(x, y); return u > -22 && u < FAR && abs(v + soft(u / 30, 1, 3) * 1.6 - 0.8) < wide(u) / 2; }, (x, y) => { const [u, v] = inv(x, y), q = (v / wide(u)) * 2; return 18 + 12 * Math.sqrt(Math.max(0, 1 - q * q * 0.8)); }, MT.oak, { uv: (x, y) => { const [u, v] = inv(x, y); return [u, v * 1.2]; }, t: (x, y) => { const [u, v] = inv(x, y); return (soft(u / 26 + 9, v / 5 + 9, 9) - 0.5) * 1.5 + (abs(soft(u / 60, 2, 5) * 14 - 7 - v) < 0.6 ? -1.2 : 0); } });
    for (const u of [-14, 40, 96, ARM, 200, FAR - 10]) { const h = wide(u) / 2 + 1.4; K.timber(...at(u, h), ...at(u, -h), 7, MT.iron, { ...flat, sq: 1, z: 33 }); for (const v of [-h + 5, h - 5]) { const [x, y] = at(u, v); after(K, (I) => { I.px(round(x), round(y), E.iron[5]); I.px(round(x) + 1, round(y), E.iron[4]); I.px(round(x), round(y) + 1, E.iron[3]); }); } }
    K.slab(disc(ox, up, 7), MT.ironL, { box: box(ox, up, 8), z: 44, bev: 2.4, h: 3 }); K.slab(disc(ox, up, 2.6), MT.ironD, { box: box(ox, up, 4), z: 49, bev: 1 });
    const [ex, ey] = at(FAR - 10, wide(FAR) / 2 + 5); K.slab((x, y) => { const d = hypot(x + 0.5 - ex, y + 0.5 - ey); return d < 5 && d > 2.4; }, MT.iron, { box: box(ex, ey, 6), z: 30, bev: 1 }); }, { sd: 11 }); };
export const tipOf = (i) => { const a = slope(i), u = FAR - 10; return [round(-cos(a) * u), round(-sin(a) * u)]; };   // where its rope is made fast, about the pin
// the platen: boards on the must (`wet`: on bilge water, in the mine), two blocks of oak on them, the bolster the beam bears on. Its origin: the middle of its foot
export const PLATEN = 46;
export const platen = (wet = 0) => make(116, PLATEN + 8, 58, PLATEN + 4, (K) => { const x = 58, f = PLATEN + 4, gr = { uv: (a, b) => [a, b] };
  K.slab(quad(x - 51, f - 9, 102, 9), MT.oak, { z: 12, bev: 1.8, h: 2.6, ...gr }); for (const q of [-40, 0, 40]) { bar(K, x + q - 4, f - 10, 8, 11, MT.iron, 16, { bev: 1.3 }); }
  K.slab(quad(x - 38, f - 21, 76, 12), MT.oakD, { z: 11, bev: 1.8, h: 2.4, ...gr }); K.slab(quad(x - 29, f - 33, 58, 12), MT.oak, { z: 12, bev: 1.8, h: 2.4, ...gr }); K.slab(quad(x - 17, f - PLATEN, 34, 13), MT.oakL, { z: 13, bev: 2, h: 3, ...gr });
  after(K, (I) => { const R = wet ? [0, 0, 0].map((_, i) => MT.oakD.R[i]) : ARMS.crimson; for (let a = -49; a < 49; a++) if (noise(a, 1, 4) > 0.3) I.px(x + a, f - 1, R[noise(a, 2, 4) > 0.5 ? 2 : 1]); }); }, { sd: 8 });
// the stone hung on the beam's end, to bring it down
export const stone = () => make(44, 56, 22, 3, (K) => { const x = 22; bar(K, x - 3, 1, 6, 32, MT.iron, 14, { bev: 1.4 }); K.slab([[x - 15, 30], [x + 15, 30], [x + 19, 34], [x + 19, 46], [x + 15, 50], [x - 15, 50], [x - 19, 46], [x - 19, 34]], MT.stoneD, { z: 6, bev: 3, h: 4.4 }); K.slab(quad(x - 20, 38, 40, 5), MT.iron, { z: 16, bev: 1.2 }); }, { sd: 4 });

// ---------------------------------------------------------------- the drop hammer. The tup's origin: the middle of its face
export const TUP = [64, 46];
export const tup = (hot) => make(TUP[0] + 10, TUP[1] + 8, 37, TUP[1] + 4, (K) => { const x = 37, f = TUP[1] + 4, w = TUP[0] / 2;
  K.slab([[x - w, f - 38], [x - w + 7, f - 44], [x + w - 7, f - 44], [x + w, f - 38], [x + w, f - 13], [x + w - 8, f - 9], [x - w + 8, f - 9], [x - w, f - 13]], MT.iron, { z: 8, bev: 3, h: 4.4 }); K.slab([[x - w + 6, f - 10], [x + w - 6, f - 10], [x + w - 9, f], [x - w + 9, f]], MT.ironL, { z: 9, bev: 1.8, h: 2.6 });
  for (const s of [-1, 1]) { bar(K, x + s * (w - 4) - 4, f - 36, 8, 20, MT.ironD, 12, { bev: 1.6 }); } K.slab(quad(x - 13, f - TUP[1], 26, 15), MT.ironD, { z: 12, bev: 2, h: 3 }); K.slab([[x - 11, f - 28], [x + 11, f - 28], [x + 8, f - 22], [x - 8, f - 22]], MT.ironL, { z: 13, bev: 1.4 });
  if (hot) after(K, (I) => { const F = E.flame; for (let a = -w + 10; a < w - 9; a++) { I.px(round(x + a), f - 1, F[Math.min(F.length - 1, 4 + (noise(a, 3, 1) > 0.5 ? 1 : 0))]); if (abs(a) < 15) I.px(round(x + a), f - 2, F[3]); } }); }, { sd: 6 });
export const board = () => make(18, 64, 9, 0, (K) => K.slab(quad(2, -4, 14, 72), MT.oakL, { z: 4, bev: 1.8, h: 2.4, uv: (a, b) => [b * 0.5, a], t: () => 0 }), { sd: 3, only: (x, y) => x === 1 || x === 16 });
