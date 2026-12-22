// Bellmourn's two rites of the road, in the town's own stone and light (town_light.mjs): the font before its gabled stele,
// and the way ring between two way-stones, each with a lantern of cold light. tools/art/shrines.mjs hands them to the bake
// with its runes; both stand where and as large as they always did.
import { Town, M, Img, E, ST, GD, clamp, hash, lerp, moss } from './town_light.mjs';
import { inRect } from './town_build.mjs';
import { turn } from './town_goods.mjs';
import { rect as quad } from './woods_works.mjs';
const HEWN = { ...M.stone, b: 3.5, amp: 2.6 }, FINE = { ...M.dressed, b: 4.1, amp: 2.7 }, FOOT = { ...M.mossy, b: 3.2, amp: 2.5 };   // (they stand clear of the houses' walls: a step nearer the moon)
const { sin, abs, max, min, floor, round, hypot, PI } = Math, B = E.blood, IC = E.ice, IR = E.iron;
const stage = (w, h, lamps = []) => ({ W: w, H: h, FLY: h, back: new Img(w, h), lamps, moon: 1 });
const step = (K, x, y, w, h, n, z, sd) => { const q = w / n; for (let i = 0; i < n; i++) K.slab(quad(x + i * q, y, q, h), i % 3 === sd % 3 ? FOOT : HEWN, { z, bev: 1.1, h: 2, t: 0.5 + (hash(i, sd, 7) - 0.5) * 0.9 }); };
// a thorned stem of iron from (x0, y0), curling in to its tip; its light down the moon's side
const thorn = (K, cx, s, r, y0, n, o) => { const at = (t) => [cx + s * (r + sin(t * PI) * 5 - t * 9), y0 - t * n]; for (let i = 0; i < 9; i++) { const [a, b] = at(i / 9), [c, d] = at((i + 1) / 9); K.timber(a, b, c, d + 0.4, lerp(2.7, 1.5, i / 9), M.iron, { z: o, wob: 0, rough: 0, t: 0.4 }); } for (const t of [0.2, 0.48, 0.74]) { const [a, b] = at(t); K.timber(a, b, a + s * 3.4, b - 2.4, 1.6, M.iron, { z: o + 0.4, wob: 0, rough: 0, r1: 0.5 }); } };

export function saveTown(rune) {
  const P = stage(72, 104), K = new Town(P, 0, 0, 72, 104), cx = 36, L = (y) => (y < 24 ? (y - 5) * 0.86 : 16), body = (x, y) => y > 5 && y < 97 && abs(x + 0.5 - cx) < L(y);
  // the stele: courses of the town's grey stone, a dressed quoin up either side, the gable under its coping
  K.stones(body, [cx - 17, 5, cx + 17, 97], HEWN, { ch: [10, 12], cl: [11, 16], seed: 23, z: 0, jit: 1, tone: 0.8, gone: 0, roll: 0.6, bev: 1.4 });
  for (let y = 25, k = 0; y < 92; k++) { const h = k % 2 ? 9 : 12; for (const s of [-1, 1]) { const w = (k + (s > 0)) % 2 ? 6 : 8; K.slab(quad(s < 0 ? cx - 16 : cx + 16 - w, y, w, h), FINE, { z: 2, bev: 1.5, h: 1.6, t: hash(k, s + 3) - 0.6 }); } y += h; }
  for (const s of [-1, 1]) { K.timber(cx + s * 17.5, 24.5, cx, 4.5, 3.6, FINE, { sq: 1, z: 5, wob: 0, rough: 0.03, t: s > 0 ? 0.6 : -0.4 }); K.slab(quad(cx + s * 16 - 2.5, 22, 5, 4), FINE, { z: 6, bev: 1.2, h: 1.6 }); } K.slab([[cx - 3, 7], [cx, 0], [cx + 3, 7]], FINE, { z: 7, bev: 1.6, h: 2 });
  // the hollow cut for the shard: a roll round it, deep and dark within, the reveal on the side the moon reaches lit
  const arch = (r) => (x, y) => { const d = abs(x + 0.5 - cx); return y < 67 + (r - 9) && (y >= 40 ? d < r : hypot(d, (y + 0.5 - 40) * 0.86) < r); };
  K.slab((x, y) => arch(12)(x, y) && !arch(8.6)(x, y), FINE, { box: [cx - 13, 24, cx + 13, 70], z: 4, bev: 1.6, h: 2.2 });
  K.glow(arch(8.6), [cx - 9, 28, cx + 9, 67], (x, y) => (x < cx - 6 + (y < 36 ? 1 : 0) ? ST[3] : x < cx - 5 ? ST[2] : y < 34 || x > cx + 5 ? ST[0] : E.void?.[0] ?? ST[0]), -7);
  K.slab(quad(cx - 15, 66, 30, 4), FINE, { z: 8, bev: 1.4, h: 2, t: 0.3 });
  step(K, 6, 99, 60, 5, 5, 12, 1); step(K, 10, 95, 52, 5, 4, 10, 2);
  // the font: foot, stem and knop turned in one block, the dish deep under its lip
  K.slab(quad(cx - 13, 91, 26, 5), FINE, { z: 16, bev: 1.3, h: 2 }); turn(K, cx, 73, 92, (v) => (v < 0.2 ? 8 - v * 12 : v < 0.34 ? 5.4 : v < 0.5 ? 7.2 - abs(v - 0.42) * 16 : 5.2 + max(0, v - 0.76) * 17), FINE, { z: 14 });
  turn(K, cx, 63, 74, (v) => 19 - v * v * 11, FINE, { z: 14, d: 0.7 }); K.slab(quad(cx - 20, 61, 40, 3), FINE, { z: 28, bev: 1, h: 1.4, t: 0.6 }); for (const s of [-1, 1]) thorn(K, cx, s, 17, 62, 31, 26);
  K.after.push((I) => { for (let x = cx - 16; x < cx + 16; x++) { const d = abs(x + 0.5 - cx); I.px(x, 60, d > 14 ? B[1] : x > cx + 4 ? B[4] : x > cx - 8 ? B[3] : B[2]); if (d < 13) I.px(x, 59, x > cx - 2 && x < cx + 9 ? B[4] : B[2]); }
    rune(I, 2, cx - 1, 15, B[2], B[3]); rune(I, 0, cx - 1, 82, B[2], B[3]); for (const [k, x] of [[4, cx - 12], [5, cx + 9]]) { rune(I, k, x, 78, ST[1], ST[1]); }
    for (const [x, y] of [[cx - 15, 91], [cx - 14, 90], [cx - 13, 91], [cx + 13, 92], [cx + 14, 91]]) if (I.a(x, y)) I.px(x, y, E.grass[3]); });
  K.put(); return line(P.back); }

// the way ring: two round steps with a band of light let into the tread and runes down the riser, a horn of stone at
// either end to mark where to stand, a kerb stone, and the two way-stones with their cold lanterns. lit 0..3
export function warpTown(lit, rune) {
  const lamps = [-1, 1].map((s) => ({ x: 60 + s * 50, y: 11, z: 14, r: 46 + lit * 9, k: 0.55 + lit * 0.18, key: 3 })); lamps.push({ x: 60, y: 84, z: 30, r: 40, k: lit * 0.26, key: 3 });
  const P = stage(120, 100, lamps), K = new Town(P, 0, 0, 120, 100), cx = 60, y0 = 100;
  for (const s of [-1, 1]) { const c = cx + s * 50, w = (y) => (y < 27 ? 1.6 + (y - 18) * 0.38 : 5); K.slab((x, y) => y >= 18 && y < y0 && abs(x + 0.5 - c) < w(y) - (hash(floor(y / 5), s, 9) > 0.8 && x + 0.5 > c ? 1 : 0), FOOT, { box: [c - 6, 18, c + 6, y0], z: 2, bev: 2.2, h: 3, t: (x, y) => (y > 74 ? -0.5 : 0) }); for (const y of [48, 63]) K.carve(quad(c - 6, y, 12, 1.4), -1.3, { t: -1.4 }); K.slab(quad(c - 6, 92, 12, 9), HEWN, { z: 5, bev: 1.5, h: 2 }); K.slab(quad(c - 5.5, 27, 11, 3), FINE, { z: 6, bev: 1, h: 1.4 }); K.slab(quad(c - 2.5, 16, 5, 3), M.iron, { z: 7, bev: 1 });
    K.slab(quad(cx + s * 43 - 5, 87, 10, 14), FOOT, { z: 8, bev: 1.8, h: 2.6 }); K.slab(quad(cx + s * 43 - 6, 85, 12, 4), FINE, { z: 10, bev: 1.3, h: 1.6 });
    // the horn: a curl of stone, thick at the root
    const at = (t) => [cx + s * (31 + sin(t * PI * 0.92) * 5.4), 94 - t * 20]; for (let i = 0; i < 8; i++) { const [a, b] = at(i / 8), [d, e] = at((i + 1) / 8); K.timber(a, b, d, e - 0.3, lerp(6.6, 1.6, i / 8), FINE, { z: 13, wob: 0, rough: 0, t: 0.2 }); } }
  step(K, cx - 36, 97, 72, 4, 6, 14, 1); K.slab(quad(cx - 31, 92, 62, 5), FINE, { z: 14, bev: 1.4, h: 2 });
  K.after.push((I) => { const dim = IC[1 + lit], mid = IC[min(5, 2 + lit)], hot = IC[min(IC.length - 1, 3 + lit)];
    for (let x = cx - 23; x < cx + 23; x++) { const e = abs(x + 0.5 - cx); I.px(x, 92, e > 20 ? dim : lit > 1 && e < 14 ? hot : mid); if (lit) I.px(x, 93, e > 18 ? IC[lit] : dim); } for (let k = 0; k < 7; k++) rune(I, k, cx - 26 + k * 8, 96, mid, mid);
    for (const s of [-1, 1]) { const c = cx + s * 50; rune(I, s > 0 ? 1 : 3, c - 2, 38, mid, hot); rune(I, s > 0 ? 5 : 0, c - 2, 53, dim, mid); rune(I, s > 0 ? 6 : 2, c - 2, 68, IC[max(0, lit)], dim); for (const [k, t] of [[6, 0.35], [12, 0.66]]) rune(I, k, round(cx + s * (31 + sin(t * PI * 0.92) * 5.4)) - 1, round(94 - t * 20) - 1, dim, mid);
      // the lantern: a cage of iron on its pin, a cold light in it with a white heart
      const g = ['..k..', '.kIk.', 'kIIIk', 'iwwwi', 'iwYwi', 'iYYYi', 'iwYwi', 'iwwwi', 'kIIIk', '.kkk.'], C = { k: IR[1], I: IR[4], i: IR[2], w: IC[min(5, 3 + (lit > 1 ? 1 : 0))], Y: IC[IC.length - 1] }; g.forEach((r, j) => [...r].forEach((q, i) => { if (q !== '.') I.px(c - 3 + i, 6 + j, C[q]); })); I.px(c - 1, 5, IR[4]); I.px(c - 1, 4, IR[2]); } });
  K.put(); return line(P.back); }
// the dark line everything that stands in the open has round it
function line(I) { const O = Img.from(I); for (let y = 0; y < I.h; y++) for (let x = 0; x < I.w; x++) if (!(I.get(x, y) >>> 24) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const X = x + a, Y = y + b; return X >= 0 && Y >= 0 && X < I.w && Y < I.h && I.get(X, Y) >>> 24; })) O.px(x, y, ST[0]); return O; }
