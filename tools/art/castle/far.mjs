// What is seen beyond a castle room's open arches, sliding by behind it (r.far in src/rooms.js, drawn by src/world.js drawSky):
// strips that run on without a seam, in the cold colours of a place no lamp has been carried into.
import { Town, E, hash, vnoise } from '../town_light.mjs';
import { blank } from '../town_sky.mjs';
import { quad, disc, inRect, arch, ring, clamp } from '../mason.mjs';
import { shaft, capital, footing, cluster, rib, stringer, greatLight, box } from './fabric.mjs';
const { sin, cos, abs, max, min, floor, round, PI } = Math;
const AR = [...E.deep, E.pool[4], E.pool[5]], AW = { R: AR, b: 1.6, amp: 2, tex: 'stone' }, AT = { R: AR, b: 3.1, amp: 2.8, tex: 'cloth' }, AD = { R: AR, b: 2, amp: 2.2, tex: 'cloth' }, AL = { R: AR, b: 4.6, amp: 3.4, tex: 'none' };
// a king asleep on his tomb, seen from the side: the chest with its niches, the long low figure in his robe, hands together
function tomb(K, cx, f, d) { const w = 112, y = f - 42; K.slab(quad(cx - w / 2 - 4, f - 6, w + 8, 6), AT, { z: 6, bev: 1.8, h: 2.6 }); K.slab(quad(cx - w / 2, y, w, 38), AD, { z: 0, bev: 1.6, h: 2.4 }); for (let i = 0; i < 6; i++) { const x = cx - w / 2 + 10 + i * 18.4, G = arch(x, f - 8, 12, 25, 0.6); K.carve(G, 4, { box: box(x, f - 20, 16), t: -1 }); K.slab((a, b) => Math.hypot((a + 0.5 - x) / 2.8, (b + 0.5 - f + 16) / 7) < 1 || Math.hypot(a + 0.5 - x, b + 0.5 - f + 25) < 2.4, AD, { box: box(x, f - 18, 12), z: -2, bev: 1.6, h: 2.6 }); } K.slab(quad(cx - w / 2 - 4, y - 5, w + 8, 6), AT, { z: 7, bev: 1.8, h: 2.6 });
  const X = (a) => cx + d * a, L = [[-44, 0], [-44, -6], [-38, -11], [-32, -11], [-29, -7], [-24, -12], [-12, -15], [2, -14], [22, -11], [38, -10], [43, -16], [47, -15], [47, 0]].map(([a, b]) => [X(a), y - 5 + b]); K.slab(L, AL, { z: 8, bev: 3, h: 5.4, t: (a, b) => 0.5 * sin((a - cx) * 0.55 + (b - y) * 0.2) * (d * (a - cx) > -8 ? 1 : 0) }); K.slab([[X(-13), y - 18], [X(-9), y - 27], [X(-5), y - 18]], AL, { z: 7, bev: 1.6, h: 2.6 }); for (const a of [-42, -38, -34]) K.slab(quad(X(a) - 1, y - 20, 2, 5), AT, { z: 5, bev: 0.8 }); }
// the aisle of the Grand Entrance: three bays, a window to each with the moon behind it, the dead of the house along the wall
export function aisle() { const w = 720, h = 430, f = 388, P = blank(w, h), K = new Town(P, 0, 0, w, h), wrap = (g) => { for (const d of [-w, 0, w]) g(d); }; P.lamps = []; P.moon = 0.5;
  K.stones(inRect(0, 0, w, f), [0, 0, w, f], AW, { ch: [13, 16], cl: [24, 24], z: -12, seed: 5, tone: 0.6, calm: 0.6, gone: 0 }); K.slab(quad(0, f, w, h - f), AD, { z: 0, bev: 0.5, t: (x, y) => -0.8 - (y - f) / 20 + (((x + (((y - f) >> 3) % 2) * 20) % 40) < 1 || (y - f) % 8 < 1 ? -0.8 : 0) }); K.slab(quad(0, f - 7, w, 7), AT, { z: 3, bev: 1.6, t: -0.5 });
  const mt = [['v', 'helm', 'crown'], ['moon', 'v', 'sword'], ['crown', 'key', 'v']]; [120, 360, 600].forEach((c, i) => { greatLight(K, c, f - 84, 92, 226, { n: 2, p: 0.86, z: -6, dim: 0.5, marks: mt[i], seed: i * 7 + 2, stone: AT, stoneD: AD }); tomb(K, c, f - 4, i % 2 ? -1 : 1); }); stringer(K, 0, w, 62, -6, AT);
  wrap((d) => { for (const x of [0, 240, 480]) { if (x + d < -80 || x + d > w + 80) continue; for (const s of [-1, 1]) { shaft(K, x + d + s * 13, 40, f - 12, 5, 4, { mt: AD, rings: [150, 262] }); rib(K, x + d + s * 4, 44, x + d + s * 120, -40, 8, 4, { mt: AT }); } shaft(K, x + d, 40, f - 12, 9, 8, { mt: AT, rings: [150, 262] }); capital(K, x + d, 28, 36, 8, { mt: AT }); footing(K, x + d, f, 36, 8, { mt: AT }); } });
  // the moon's own light: a step up in a slant from every window to the floor
  K.tint((x, y, z) => { let t = -0.9 * clamp((60 - y) / 60); for (const c of [120, 360, 600]) for (const d of [-w, 0, w]) { const u = x - c - d + (y - 150) * 0.42; if (abs(u) < 36 && y > 120 && z > -40) t += 0.9 * clamp(1 - abs(y - 300) / 190); } return t; });
  K.put(); return P.back; }
export const FAR = { cs_aisle: aisle };
