// What is seen beyond a castle room's open arches, sliding by behind it (r.far in src/rooms.js, drawn by src/world.js drawSky):
// strips that run on without a seam, in the cold colours of a place no lamp has been carried into.
import { Town, E, hash, vnoise } from '../town_light.mjs';
import { blank } from '../town_sky.mjs';
import { quad, disc, inRect, arch, ring, clamp } from '../mason.mjs';
import { shaft, capital, footing, cluster, rib, stringer, greatLight, box } from './fabric.mjs';
const { sin, cos, abs, max, min, floor, round, PI } = Math;
const AR = [...E.deep, E.pool[4], E.pool[5]], AW = { R: AR, b: 1.6, amp: 2, tex: 'stone' }, AT = { R: AR, b: 3.1, amp: 2.8, tex: 'cloth' }, AD = { R: AR, b: 2, amp: 2.2, tex: 'cloth' }, AL = { R: AR, b: 4.6, amp: 3.4, tex: 'none' };
// the dead of the house asleep on their tombs, seen from the side: a chest with mourners in its niches, a lid, and the long low
// figure on it, head on a cushion, hands together, a hound at the feet. d which way the head lies; kind 0 a king, 1 a knight with
// his sword down him, 2 a hooded lady, whose lid has been pushed askew
function tomb(K, cx, f, d, kind) { const w = 112, y = f - 42; K.slab(quad(cx - w / 2 - 4, f - 6, w + 8, 6), AT, { z: 6, bev: 1.8, h: 2.6 }); K.slab(quad(cx - w / 2, y, w, 38), AD, { z: 0, bev: 1.6, h: 2.4 }); for (let i = 0; i < 6; i++) { const x = cx - w / 2 + 10 + i * 18.4, G = arch(x, f - 8, 12, 25, 0.6); K.carve(G, 4, { box: box(x, f - 20, 16), t: -1 }); K.slab((a, b) => Math.hypot((a + 0.5 - x) / 2.8, (b + 0.5 - f + 16) / 7) < 1 || Math.hypot(a + 0.5 - x, b + 0.5 - f + 25) < 2.4, AD, { box: box(x, f - 18, 12), z: -2, bev: 1.6, h: 2.6 }); }
  const tilt = kind === 2 ? 0.055 : 0, X0 = cx + (kind === 2 ? 7 : 0), V = (a, b) => { const x = d * a; return [X0 + x * cos(tilt) + b * -sin(tilt), y - 5 + b * cos(tilt) + x * sin(tilt)]; }, S = (L, mt, o) => K.slab(L.map(([a, b]) => V(a, b)), mt, o), D = (a, b, r, mt, o) => { const [p, q] = V(a, b); K.slab(disc(p, q, r), mt, { box: box(p, q, r + 2), ...o }); }, B = (a, b, c, e, r, o = {}) => K.timber(...V(a, b), ...V(c, e), r, AL, { z: 9, wob: 0, rough: 0, ...o });
  if (kind === 2) K.slab(quad(cx - w / 2 + 2, y - 2, w - 4, 6), AD, { z: 2, bev: 1, t: -1.8 }); S([[-60, 0], [60, 0], [60, 6], [-60, 6]], AT, { z: 7, bev: 1.8, h: 2.6 }); S([[-50, 0], [-49, -5], [-31, -5], [-29, 0]], AT, { z: 5, bev: 2.4, h: 3.4 });
  // the body: shoulders, the long fall of the cloth to the feet, which stand up out of it
  S([[-31, 0], [-32, -7], [-27, -11], [-14, -12], [0, -10], [18, -9], [34, -8], [37, -15], [41, -16], [42, 0]], AL, { z: 7, bev: 2.4, h: 4, t: (a, b) => (kind === 1 ? 0 : (((b - y) % 3) + 3) % 3 < 1 ? -0.9 : 0.1) }); D(-38, -10, 5, AL, { z: 8, bev: 3, h: 4.6 }); B(-39, -14, -38.6, -17, 1.8); B(-35, -13, -34.6, -14.6, 1.6);
  if (kind === 0) { S([[-41, -15], [-48, -16], [-45, -12], [-49, -10], [-45, -8], [-48, -4], [-42, -5]], AL, { z: 9, bev: 1.4, h: 2.4, t: 0.6 }); } else if (kind === 1) { S([[-43, -15], [-49, -19], [-50, -17], [-45, -11]], AL, { z: 9, bev: 1.2, h: 2, t: 0.4 }); for (const a of [6, 22]) B(a, -10, a + 1, -1, 2.6, { t: 0.6 }); B(-9, -13, 32, -11, 2.4, { z: 12, t: 0.8 }); B(-6, -17, -5, -9, 1.8, { z: 13, t: 0.8 }); } else S([[-33, -5], [-34, -14], [-39, -17], [-45, -14], [-45, -4], [-42, -4], [-42, -11], [-38, -14.5], [-36, -12], [-36, -4]], AT, { z: 10, bev: 1.6, h: 2.6 });
  B(-23, -10, -17, -17, 2.6); S([[-18.6, -16], [-17.4, -23], [-15.6, -23], [-15, -16]], AL, { z: 11, bev: 1, h: 1.8, t: 0.6 });
  // the hound
  if (kind < 2) { S([[44, 0], [44, -4], [47, -6], [53, -6], [55, 0]], AT, { z: 8, bev: 2, h: 3 }); D(45.5, -7, 2.6, AT, { z: 9, bev: 1.6, h: 2.4 }); B(47, -8, 48.4, -6, 1.6, { t: -0.4 }); } }
// the aisle of the Grand Entrance: three bays, a window to each with the moon behind it, the dead of the house along the wall
export function aisle() { const w = 720, h = 430, f = 388, P = blank(w, h), K = new Town(P, 0, 0, w, h), wrap = (g) => { for (const d of [-w, 0, w]) g(d); }; P.lamps = []; P.moon = 0.5;
  K.stones(inRect(0, 0, w, f), [0, 0, w, f], AW, { ch: [13, 16], cl: [24, 24], z: -12, seed: 5, tone: 0.6, calm: 0.6, gone: 0 }); K.slab(quad(0, f, w, h - f), AD, { z: 0, bev: 0.5, t: (x, y) => -0.8 - (y - f) / 20 + (((x + (((y - f) >> 3) % 2) * 20) % 40) < 1 || (y - f) % 8 < 1 ? -0.8 : 0) }); K.slab(quad(0, f - 7, w, 7), AT, { z: 3, bev: 1.6, t: -0.5 });
  const lay = [[[[0.7, 9, 'crown'], [0.34, 5]], [[0.7, 9, 'bell'], [0.34, 5]]], [{ fig: 'knight', y: 0.3 }, { fig: 'king', y: 0.3 }], [[[0.62, 9, 'key'], [0.84, 5]], [[0.36, 9, 'moon'], [0.84, 5]]]]; [120, 360, 600].forEach((c, i) => { greatLight(K, c, f - 84, 92, 226, { n: 2, p: 0.86, z: -6, dim: 0.5, lay: lay[i], seed: i * 7 + 2, stone: AT, stoneD: AD }); tomb(K, c, f - 4, i % 2 ? -1 : 1, i); }); stringer(K, 0, w, 62, -6, AT);
  wrap((d) => { for (const x of [0, 240, 480]) { if (x + d < -80 || x + d > w + 80) continue; for (const s of [-1, 1]) { shaft(K, x + d + s * 13, 40, f - 12, 5, 4, { mt: AD, rings: [150, 262] }); rib(K, x + d + s * 4, 44, x + d + s * 120, -40, 8, 4, { mt: AT }); } shaft(K, x + d, 40, f - 12, 9, 8, { mt: AT, rings: [150, 262] }); capital(K, x + d, 28, 36, 8, { mt: AT }); footing(K, x + d, f, 36, 8, { mt: AT }); } });
  // the moon's own light: a step up in a slant from every window to the floor
  K.tint((x, y, z) => { let t = -0.9 * clamp((60 - y) / 60); for (const c of [120, 360, 600]) for (const d of [-w, 0, w]) { const u = x - c - d + (y - 150) * 0.42; if (abs(u) < 36 && y > 120 && z > -40) t += 0.9 * clamp(1 - abs(y - 300) / 190); } return t; });
  K.put(); const I = P.back; for (let y = 0; y < h; y++) I.d[y * w] = I.d[y * w + 1]; return I; }   // (no ink down the join where it wraps)
export const FAR = { cs_aisle: aisle };
