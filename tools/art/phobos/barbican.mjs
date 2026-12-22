// The Barbican of Phobos (src/areas/barbican.js), every room painted whole on the mason (tools/art/mason.mjs): soot-dark
// granite, pale oak and iron, warm where the watch keeps a fire and cold everywhere else. What ties it together is the
// gate's own machine: the grid in the passage, its chains and counterweights through every floor of the tower, and the
// treadwheel in the loft that raises it.
import * as Z from '../mason.mjs';
import { Mason, chain, pier, bay, vault, beams, Town, M, ST, OAK, IR, GD, BZ, E, F, A, Img, hash, rng, clamp, vnoise, lerp, inPoly, quad, disc, inRect, arch, ring, stand, TILE, C, string, quoins, loop, lancet } from '../mason.mjs';
import { cask, crate, sackOn, bucketOn, bench, stool, table, ladder, turn } from '../town_goods.mjs';
import { lantern } from '../town_build.mjs';
import { bell } from '../town_street.mjs';
import { banner as vBanner, shield } from '../heraldry.mjs';
import { statueKnight, stand as standStatue } from '../panels/_statue.mjs';
import { CLOTH } from '../cloth.mjs';
import { inLamp } from '../town_light.mjs';
const { sin, cos, abs, max, min, floor, ceil, round, sqrt, hypot, PI, atan2 } = Math, FL = E.flame, LS = E.lampstone;
// the walls a lit room has behind it
const IN = { ...C.shade, b: 2.05 }, LO = { ...C.shade, b: 1.8 };
const box = (cx, cy, r) => [cx - r, cy - r, cx + r, cy + r];

// ================================================================ the gate's machine
// a counterweight: dressed blocks bound in iron, on its chain from y0; its foot at y
function weight(K, cx, y0, y, w, h) { const x = cx - w / 2, z = 12; chain(K, cx, y0, y - h - 9, { big: 1 }); for (let j = 0, b = y; j < 3; j++, b -= h / 3) for (let i = 0; i < (j % 2 ? 2 : 1); i++) K.slab(quad(x + (i * w) / (j % 2 ? 2 : 1), b - h / 3, w / (j % 2 ? 2 : 1), h / 3), C.trim, { z, bev: 2.6, h: 3.4, t: (hash(j, i, cx) - 0.5) * 0.8 });
  for (const a of [x + 5, x + w - 11]) K.slab(quad(a, y - h - 2, 6, h + 4), M.iron, { z: z + 5, bev: 1.6, h: 2 }); K.slab(quad(x - 2, y - h - 4, w + 4, 6), M.iron, { z: z + 6, bev: 1.6 }); K.slab(quad(x - 2, y - 3, w + 4, 5), M.iron, { z: z + 6, bev: 1.6 }); K.slab((p, q) => { const d = hypot(p + 0.5 - cx, q + 0.5 - (y - h - 8)); return d < 6 && d > 3; }, M.iron, { box: box(cx, y - h - 8, 7), z: z + 7, bev: 1.3 }); }
// the grid, edge on in its guides, drawn up: oak on iron straps, its foot at y1
function grid(K, x, y0, y1, o = {}) { if (o.guide) for (const s of [-1, 1]) K.timber(x + s * 9, o.guide[0], x + s * 9, o.guide[1], 6, M.oak, { sq: 1, z: 6, wob: 0, rough: 0.02 }); K.timber(x, y0, x, y1, 9, M.pale, { sq: 1, z: 10, wob: 0, rough: 0.02 }); for (let y = y0 + 8; y < y1; y += 17) K.slab(quad(x - 6, y, 12, 5), M.iron, { z: 15, bev: 1.5, h: 2 }); if (o.teeth) K.slab([[x - 5, y1], [x + 5, y1], [x + 1.5, y1 + 15], [x - 1.5, y1 + 15]], M.iron, { z: 14, bev: 1.8, h: 2.4 }); }
// the treadwheel two men walk to raise it, seen from the side: rim in felloes, treads across it, compass arms, its axle
function treadwheel(K, cx, cy, r) { const z = 14; for (let k = 0; k < 4; k++) { const a = (k / 4) * PI + 0.3; for (const s of [-4, 4]) K.timber(cx + cos(a) * r - sin(a) * s, cy + sin(a) * r + cos(a) * s, cx - cos(a) * r - sin(a) * s, cy - sin(a) * r + cos(a) * s, 5, M.oak, { sq: 1, z: z - 6 + (k % 2) * 2, wob: 0, rough: 0.03 }); }
  const n = 30; for (let k = 0; k < n; k++) { const a = ((k + 0.5) / n) * PI * 2; K.timber(cx + cos(a) * (r - 13), cy + sin(a) * (r - 13), cx + cos(a) * (r - 2), cy + sin(a) * (r - 2), 5, M.pale, { sq: 1, z: z - 2, wob: 0, rough: 0, t: hash(k, 3) - 0.5 }); }
  for (const [a, b, zz, m] of [[r - 5, r + 3, z + 3, M.oak], [r - 17, r - 12, z + 1, M.oakD]]) K.slab((x, y) => { const d = hypot(x + 0.5 - cx, y + 0.5 - cy); return d < b && d >= a; }, m, { box: box(cx, cy, r + 5), z: zz, bev: 1.8, h: 2.6, uv: (x, y) => [atan2(y + 0.5 - cy, x + 0.5 - cx) * r, hypot(x + 0.5 - cx, y + 0.5 - cy)], t: (x, y) => { const q = ((atan2(y + 0.5 - cy, x + 0.5 - cx) / (PI * 2)) * 8 + 8.12) % 1; return q < 0.014 ? -1.8 : 0; } });
  for (let k = 0; k < 8; k++) { const a = (k / 8) * PI * 2 - 0.1; K.slab(disc(cx + cos(a) * (r - 1), cy + sin(a) * (r - 1), 2.2), M.iron, { box: box(cx + cos(a) * (r - 1), cy + sin(a) * (r - 1), 4), z: z + 7, bev: 1.6, h: 2 }); }
  K.slab(disc(cx, cy, 11), M.oak, { box: box(cx, cy, 12), z: z + 4, bev: 3, h: 4 }); K.slab((x, y) => { const d = hypot(x + 0.5 - cx, y + 0.5 - cy); return d < 11 && d > 8; }, M.iron, { box: box(cx, cy, 12), z: z + 9, bev: 1.3 }); K.slab(disc(cx, cy, 4), M.iron, { box: box(cx, cy, 5), z: z + 10, bev: 2, h: 3 }); }
// a barrel wound with chain, on an axle
function windDrum(K, cx, cy, w, r, z = 12) { K.field([cx - w / 2, cy - r, cx + w / 2, cy + r], inRect(cx - w / 2, cy - r, w, r * 2), (x, y) => z + r * 0.8 * sqrt(max(0, 1 - ((y + 0.5 - cy) / r) ** 2)), M.oak, { uv: (x, y) => [x, y], t: (x, y) => ((y + 40) % 7 < 1 ? -0.9 : 0) }); for (const s of [-1, 1]) K.slab(quad(cx + (s * w) / 2 - 4, cy - r - 5, 8, r * 2 + 10), M.oak, { z: z + 7, bev: 2, h: 3, uv: (x, y) => [y, x] });
  K.after.push((I) => { for (let x = cx - w / 2 + 6, i = 0; x < cx + w / 2 - 6; x += 5, i++) for (let y = cy - r + 1; y < cy + r - 1; y++) { const q = (y + i * 3) % 6, X = round(x + (y - cy) * 0.12); if (q < 3) { I.px(X, y, IR[y < cy - r * 0.3 ? 4 : 3]); I.px(X + 2, y, IR[y < cy ? 2 : 1]); } else I.px(X + 1, y, IR[y < cy - r * 0.3 ? 5 : 2]); } }); }

// ================================================================ what the watch lives with
// pikes, halberds and a sword or two in a rack on the wall; f the floor
function armsRack(K, x, f, n = 6, z = 0) { const w = n * 10 + 8; K.timber(x, f - 46, x + w, f - 46, 5, M.oak, { sq: 1, z: z + 8, wob: 0 }); K.timber(x, f - 14, x + w, f - 14, 6, M.oak, { sq: 1, z: z + 8, wob: 0 }); for (const a of [x + 2, x + w - 2]) K.timber(a, f - 56, a, f, 5, M.oak, { sq: 1, z: z + 6, wob: 0 });
  for (let i = 0; i < n; i++) { const a = x + 9 + i * 10, k = floor(hash(i, x) * 4), h = 76 + hash(i, x, 2) * 20, l = (hash(i, x, 3) - 0.5) * 3; K.timber(a, f - 6, a + l, f - h, 2.4, M.pale, { z: z + 13, wob: 0 }); const X = a + l, Y = f - h; if (k === 0) K.slab([[X - 2.4, Y], [X, Y - 14], [X + 2.4, Y]], M.iron, { z: z + 14, bev: 1.2, h: 2 }); else if (k === 1) { K.slab([[X - 1.5, Y + 2], [X, Y - 17], [X + 1.5, Y + 2]], M.iron, { z: z + 14, bev: 1 }); K.slab([[X + 1, Y + 1], [X + 9, Y - 4], [X + 10, Y + 9], [X + 1, Y + 8]], M.iron, { z: z + 15, bev: 1.4, h: 2 }); K.slab([[X - 1, Y + 2], [X - 7, Y + 4], [X - 1, Y + 7]], M.iron, { z: z + 14, bev: 1 }); } else if (k === 2) { K.slab(inPoly([[X - 2, Y - 12], [X + 2, Y - 12], [X + 2, Y + 3], [X - 2, Y + 3]]), M.iron, { box: [X - 3, Y - 13, X + 3, Y + 4], z: z + 14, bev: 1.6 }); for (const s of [-1, 1]) K.timber(X, Y + 1, X + s * 6, Y - 5, 2, M.iron, { z: z + 14, wob: 0, rough: 0 }); } else K.slab(disc(X, Y - 2, 3.6), M.iron, { box: box(X, Y - 2, 5), z: z + 14, bev: 2.4, h: 3 }); } }
// stone shot in a pyramid
function shot(K, cx, f, n, r = 7) { for (let j = 0; j < n; j++) for (let i = 0; i < n - j; i++) { const x = cx + (i - (n - j - 1) / 2) * r * 2, y = f - r - j * r * 1.72; K.field([x - r, y - r, x + r, y + r], (a, b) => hypot(a + 0.5 - x, b + 0.5 - y) < r, (a, b) => 14 + sqrt(max(0, r * r - (a + 0.5 - x) ** 2 - (b + 0.5 - y) ** 2)), C.trim, { t: (hash(i, j, cx) - 0.5) * 0.7 - 0.3 }); } }
// the kettle over its fire-pan, tipped by a long handle over the holes in the floor
function kettle(K, x, f) { for (const s of [-1, 1]) { K.timber(x + s * 27, f, x + s * 22, f - 42, 5, M.iron, { sq: 1, z: 9, wob: 0 }); K.timber(x + s * 27, f - 4, x + s * 14, f - 4, 3, M.iron, { z: 8, wob: 0, rough: 0 }); } K.field([x - 21, f - 42, x + 21, f - 12], (a, b) => { const u = (a + 0.5 - x) / 20, v = (b + 0.5 - f + 40) / 27; return v >= 0 && u * u + v * v < 1; }, (a, b) => 10 + 18 * sqrt(max(0, 1 - ((a + 0.5 - x) / 20) ** 2 - ((b + 0.5 - f + 40) / 28) ** 2)), M.iron, {}); K.slab(quad(x - 24, f - 44, 48, 6), M.iron, { z: 24, bev: 1.8, h: 2.4 }); for (const a of [-16, 0, 16]) K.slab(disc(x + a, f - 41, 1.6), M.iron, { box: box(x + a, f - 41, 3), z: 27, bev: 1.4, t: 0.7 }); K.timber(x + 22, f - 41, x + 58, f - 68, 4, M.oak, { z: 16, wob: 0.2 }); }
// a bunk of two beds, blankets and a man's things
function bunk(K, x, f, w, o = {}) { const z = 8; for (const a of [x + 2, x + w - 2]) K.timber(a, f - (o.h ?? 58), a, f, 5, M.oak, { sq: 1, z: z + 8, wob: 0 }); for (const [y, R, sd] of o.beds || [[12, F.wine || A.crimson, 1], [40, A.linen, 2]]) { K.slab(quad(x, f - y, w, 5), M.oak, { z: z + 10, bev: 1.4 }); K.field([x + 4, f - y - 9, x + w - 4, f - y], (a, b) => b >= f - y - 6 - 2.5 * sin(((a - x) / w) * PI) - 1.4 * vnoise(a / 7, sd, 3) && a > x + 3 && a < x + w - 4, (a, b) => z + 6 + (b - f + y + 9) * 0.5 + 2 * sin(a * 0.35 + sd), { R, b: R.length * 0.42, amp: 2.4, tex: 'cloth' }); K.slab((a, b) => a >= x + w - 20 && a < x + w - 5 && b >= f - y - 11 && b < f - y - 4, { R: A.linen, b: 2.8, amp: 2.2, tex: 'cloth' }, { box: [x + w - 21, f - y - 12, x + w - 4, f - y - 3], z: z + 9, bev: 2.6, h: 3 }); } }
// a hearth in the wall: breast, hood on brackets, its back sooted, dogs and logs (the fire is the game's)
export function hearth(B, cx, f, w, h, o = {}) { const K = B.K, W = w + 44, top = o.top ?? f - h - 90, z = 0; B.lamp(cx, f - 14, { z: 30, r: o.r ?? 170, k: 1.55, key: 2 }); B.hearths.push({ x: cx, y: f - 5, w: round(w * 0.56), h: round(h * 0.42), rise: h });
  B.late0 = B.late0 || []; B.late0.push(() => { K.stones(inRect(cx - W / 2 + 8, top, W - 16, f - h - 16 - top), [cx - W / 2 + 8, top, cx + W / 2 - 8, f - h - 16], C.near, { ch: [10, 12], cl: [16, 26], z: z + 6, seed: cx, gone: 0, tone: 0.8 }); K.stones(inRect(cx - W / 2, f - h - 16, W, h + 16), [cx - W / 2, f - h - 16, cx + W / 2, f], C.near, { ch: [11, 12], cl: [14, 22], z: z + 8, seed: cx + 1, gone: 0, tone: 0.8, roll: 0 });
    const G = arch(cx, f, w, h, 0.3), Bx = [cx - w / 2 - 1, f - h - 1, cx + w / 2 + 1, f]; K.erase(G, Bx); K.stones(G, Bx, { ...C.deep, b: 0.7 }, { ch: [6, 7], cl: [10, 14], z: -10, seed: cx + 2, gone: 0 }); ring(K, cx, f, w, h, 0.3, 0, 7, z + 13, 11, C.trim); K.slab(quad(cx - W / 2 - 5, f - h - 24, W + 10, 8), C.trim, { z: z + 22, bev: 2.2, h: 3 }); K.slab(quad(cx - W / 2 - 1, f - h - 17, W + 2, 4), C.trim, { z: z + 16, bev: 1.4, t: -0.6 }); for (const s of [-1, 1]) K.slab([[cx + s * (W / 2 - 13), f - h - 13], [cx + s * (W / 2 + 1), f - h - 13], [cx + s * (W / 2 - 2), f - h + 4], [cx + s * (W / 2 - 11), f - h + 9]], C.trim, { z: z + 17, bev: 2, h: 3 });
    for (const s of [-1, 1]) { K.timber(cx + s * w * 0.33, f, cx + s * w * 0.33, f - 15, 3, M.iron, { z: 8, wob: 0, rough: 0 }); K.slab(disc(cx + s * w * 0.33, f - 16, 2.6), M.iron, { box: box(cx + s * w * 0.33, f - 16, 4), z: 10, bev: 2 }); } for (const [a, b, l] of [[-0.36, 4, 0.7], [-0.28, 9, 0.6]]) K.timber(cx + a * w, f - b, cx + (a + l) * w, f - b - 1, 6, M.oakD, { z: 3, wob: 0.6 }); }); }
// the V on a cloth of blood red, hung from its rod
function redBanner(P, layer, cx, y, w, h, o = {}) { if (CLOTH.bare && o.out) return; const I = new Img(w + 12, h + 16); vBanner(I, { x: 6, y: 4, w, h, ...o }); P[layer].blit(I, round(cx - w / 2 - 6), y - 4); }

// ================================================================ the Gate Tower
function tower(r) {
  const S = [23, 48, 73, 98].map((y) => y * TILE), B = new Mason(r, { stair: 'stone', under: 'arches', plat: 'iron', moon: 0.42, }), K = B.K, W = 640;
  for (const f of B.flights) if (f.y < 48) Object.assign(f, { st: 'timber', under: 'posts', rail: 'timber' }); B.ledges['18,36'] = 'boards'; for (const f of B.flights) if (f.y > 80) f.under = 'corbels';
  // ---- the lights, storey by storey
  B.torch(236, S[3] - 78).torch(560, S[3] - 78).torch(80, 85 * TILE - 58, { r: 100, k: 1.2 }); B.torch(96, S[2] - 96, { r: 120 }).torch(424, S[2] - 74).torch(590, S[2] - 100, { r: 110, k: 1.2 });
  hearth(B, 350, S[1], 56, 44, { top: 25 * TILE, r: 190 }); B.torch(36, S[1] - 112, { r: 90, k: 1.1 }).lamp(500, 36 * TILE - 60, { r: 90, k: 1.1 }); B.torch(560, S[0] - 84, { r: 150 }).torch(210, S[0] - 92, { r: 130, k: 1.25 });
  // ---- the passage: a vaulted way, two bays and the turn of the stair
  B.wall(0, 73, 39, 99, { seed: 71, mt: IN }); for (const [a, b] of [[8, 232], [232, 438], [438, 632]]) vault(K, a, b, S[3] - 176, S[3] - 292, 75 * TILE, { z: 0 }); for (const x of [232, 438]) pier(K, x, S[3] - 178, S[3], 15);
  bay(K, 336, S[3], 118, 150, { in: 'deep' }); bay(K, 548, S[3], 104, 160, { in: 'deep' }); B.dusk(0, W, 75 * TILE, 75 * TILE + 70, 1);
  // ---- the murder room: deep embrasures, the counterweights, the kettle over the pouring floor
  B.wall(0, 48, 39, 72, { seed: 72, tone: 1.1, mt: LO }); for (const x of [150, 336, 520]) { bay(K, x, 58 * TILE + 60, 58, 92, { in: 'deep', ring: 5, outer: false, p: 0.5 }); loop(K, x, 58 * TILE - 2, 38, -4, { lit: 0 }); K.slab(quad(x - 36, 58 * TILE + 60, 72, 6), C.trim, { z: 6, bev: 2 }); } string(K, 16, W - 16, 57 * TILE - 40, 0); B.dusk(0, W, 50 * TILE, 50 * TILE + 60, 1);
  // ---- the guardroom: stone to a man's height, boards over it, a timber ceiling
  B.wall(0, 23, 39, 47, { seed: 73, tone: 1, mt: IN }); beams(K, 16, W - 16, 25 * TILE, [204, 470], { foot: S[1] });
  // ---- the loft: a framed gable, boarded between its timbers, two lights to the night
  B.wall(0, 2, 39, 22, { seed: 74, tone: 1, mt: C.deep }); for (let x = 16, i = 0; x < W - 16; i++) { const w = 13 + floor(hash(i, 74) * 9); K.slab(quad(x, 96, w - 1, S[0] - 96), M.oakD, { z: -5, bev: 1.2, h: 1.4, uv: (a, b) => [b + i * 37, a], t: hash(i, 75) * 0.9 - 1.1 }); x += w; }
  for (const x of [300, 520]) lancet(K, x, 210, 22, 62, -10, { lit: 0 });
  for (const [a, b, h] of [[8, 632, 100]]) { K.timber(a, h, b, h, 15, M.oak, { sq: 1, z: 2, wob: 0.3 }); K.timber(320, h, 320, 34, 12, M.oak, { sq: 1, z: 0, wob: 0.2 }); for (const s of [-1, 1]) { K.timber(320 + s * 310, h - 2, 320, 26, 13, M.oak, { sq: 1, z: 1, wob: 0.3 }); K.timber(320 + s * 6, h - 10, 320 + s * 130, h - 44, 8, M.oak, { sq: 1, z: -1, wob: 0.2 }); } } for (const x of [24, 616, 452]) { K.timber(x, 104, x, S[0], 11, M.oak, { sq: 1, z: 0, wob: 0.2 }); for (const s of x === 452 ? [-1, 1] : [x < 320 ? 1 : -1]) K.timber(x + s * 3, 146, x + s * 40, 108, 7, M.oak, { sq: 1, z: 1, wob: 0.2, bow: s * 3 }); } B.dusk(0, W, 32, 130, 1.2);
  for (const f of B.late0) f();
  // ---- the machine through it all
  treadwheel(K, 372, S[0] - 92, 78); for (const s of [-1, 1]) { K.timber(372 + s * 46, S[0], 372 + s * 8, S[0] - 92, 9, M.oak, { sq: 1, z: 22, wob: 0.2 }); } K.timber(372 - 40, S[0] - 14, 372 + 40, S[0] - 14, 7, M.oak, { sq: 1, z: 20, wob: 0 }); K.slab(disc(372, S[0] - 92, 7), M.iron, { box: box(372, S[0] - 92, 8), z: 30, bev: 2.4, h: 3 });
  windDrum(K, 258, S[0] - 92, 78, 19, 10); K.timber(300, S[0] - 92, 372, S[0] - 92, 8, M.iron, { z: 4, wob: 0, rough: 0 }); for (const x of [216, 300]) K.timber(x, S[0], x, S[0] - 88, 8, M.oak, { sq: 1, z: 2, wob: 0 });
  for (const [x, y0] of [[52, 118], [150, 118], [246, 118]]) { K.slab(disc(x + 8, y0, 9), M.oak, { box: box(x + 8, y0, 10), z: 10, bev: 2.2, h: 3 }); K.slab(disc(x + 8, y0, 3), M.iron, { box: box(x + 8, y0, 4), z: 14, bev: 1.4 }); }
  for (const y of [118]) K.after.push((I) => { for (let x = 62; x < 250; x++) if (x % 5) { I.px(x, y - 9, IR[4]); I.px(x, y - 8, IR[x % 5 === 1 ? 1 : 2]); } });
  for (const [a, b] of [[118, S[0]], [25 * TILE, S[1]], [50 * TILE, S[2] - 196]]) for (const x of [48, 56]) chain(K, x, a, b); for (const x of [150, 246]) { chain(K, x, 118, S[0], { big: 1 }); chain(K, x, 25 * TILE, S[1], { big: 1 }); } weight(K, 150, 50 * TILE, 50 * TILE + 128, 50, 56); weight(K, 246, 50 * TILE, 50 * TILE + 72, 50, 56);
  grid(K, 52, S[2] - 196, S[2], { guide: [S[2] - 210, S[2]] }); grid(K, 52, 75 * TILE, 75 * TILE + 34, { teeth: 1 });
  // ---- what the watch keeps there
  armsRack(K, 236, S[1], 0); armsRack(K, 88, S[1], 7); bunk(K, 392, 36 * TILE, 84); bunk(K, 508, 36 * TILE, 84, { beds: [[12, A.linen, 3], [40, F.moss || A.crimson, 4]] });
  shot(K, 566, S[2], 4); kettle(K, 500, S[2]); cask(K, 606, S[2], 24, 32);
  cask(K, 566, S[1], 24, 32); cask(K, 594, S[1], 24, 32); cask(K, 580, S[1] - 32, 22, 28); sackOn(K, 548, S[0], F.cream); 
  B.back(); { const Q = statueKnight({ H: 128, R: ST, helm: 'horned', stance: 'rest', cape: true, weather: 0.3, seed: 5, plinth: { h: 28, vee: true } }); standStatue(B.P.back, Q, 336, S[3], { sx: 10, sy: 4 }); }
  redBanner(B.P, 'back', 548, S[3] - 262, 44, 104);
  B.masonry(); return B.done({ air: { fires: B.P.lights.filter((l) => l.lamp === 2).map((l) => [l.x, l.y, 0]) } });
}

// ================================================================ the Toll House
// pigeonholes of tally sticks and rolled bills; lit by what stands before them
function pigeonholes(K, x, y, w, h, o = {}) { const cw = 15, ch = 13, z = o.z ?? 2, n = round(w / cw), m = round(h / ch); K.slab(quad(x - 4, y - 4, n * cw + 8, m * ch + 8), M.oak, { z, bev: 2, h: 3, uv: (a, b) => [a, b] });
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const X = x + i * cw, Y = y + j * ch, k = hash(i, j, x); K.glow(inRect(X + 1, Y + 1, cw - 2, ch - 2), [X + 1, Y + 1, X + cw - 2, Y + ch - 2], () => OAK[0], z - 6); if (k < 0.2) continue; if (k < 0.55) for (let q = 0; q < 3 + k * 6; q++) K.slab(quad(X + 2 + q * 2.1, Y + 4 + hash(q, i, j) * 4, 1.7, ch), M.pale, { z: z - 2, bev: 0.7, t: hash(q, i) - 0.6 }); else for (let q = 0; q < 3; q++) K.slab(disc(X + 4 + (q % 2) * 5 + (q > 1 ? 2.4 : 0), Y + ch - 4 - (q > 1 ? 4 : 0), 2.4), { R: A.linen, b: 2.4, amp: 2, tex: 'none' }, { box: box(X + 4 + (q % 2) * 5 + (q > 1 ? 2.4 : 0), Y + ch - 4 - (q > 1 ? 4 : 0), 4), z: z - 1, bev: 1.4 }); K.slab(quad(X, Y + ch - 2, cw, 2), M.oak, { z: z + 1, bev: 0.8 }); } }
// a balance on its post, two pans on chains
function scales(K, x, f) { K.timber(x, f, x, f - 30, 3, M.bronze, { z: 20, wob: 0, rough: 0 }); K.slab(quad(x - 8, f - 3, 16, 4), M.bronze, { z: 21, bev: 1.4 }); K.timber(x - 17, f - 27, x + 17, f - 31, 2.4, M.bronze, { z: 22, wob: 0, rough: 0 }); for (const [s, y] of [[-17, f - 27], [17, f - 31]]) { K.slab((a, b) => b >= y + 15 && b < y + 19 && abs(a + 0.5 - x - s) < 8 - (b - y - 15) * 1.2, M.bronze, { box: [x + s - 9, y + 14, x + s + 9, y + 20], z: 22, bev: 1.4 }); K.after.push((I) => { for (let j = 1; j < 15; j++) for (const q of [-1, 1]) I.px(round(x + s + q * (j / 15) * 7), y + j, BZ[3]); }); } K.slab(disc(x, f - 31, 3), M.bronze, { box: box(x, f - 31, 4), z: 24, bev: 2 }); }
// a shelf of ledgers on brackets
function ledgers(K, x, y, w, sd = 1, z = 4) { K.slab(quad(x, y, w, 4), M.oak, { z: z + 6, bev: 1.2, uv: (a, b) => [a, b] }); const R = [A.crimson, F.leather || OAK, A.linen, E.wood]; for (let a = x + 2, i = 0; a < x + w - 8; i++) { const bw = 4 + floor(hash(i, sd) * 4), h = 14 + floor(hash(i, sd, 2) * 8), k = hash(i, sd, 3); if (k > 0.9) { a += 9; continue; } const Q = R[floor(k * 4.4) % 4]; K.slab(quad(a, y - h, bw - 0.5, h), { R: Q, b: Q.length * 0.4, amp: 2, tex: 'cloth' }, { z: z + 4, bev: 1.4, h: 2 }); K.after.push((I) => { for (const v of [3, h - 5]) for (let q = 0; q < bw - 1; q++) if (I.a(a + q, y - h + v)) I.px(a + q, y - h + v, GD[2]); }); a += bw; } }
// a strongbox, iron bound
function strongbox(K, x, f, w, h) { K.slab(quad(x, f - h, w, h), M.oak, { z: 14, bev: 2, h: 3, uv: (a, b) => [a, b] }); K.slab([[x - 2, f - h], [x + 2, f - h - 8], [x + w - 2, f - h - 8], [x + w + 2, f - h]], M.oak, { z: 15, bev: 2, h: 3, uv: (a, b) => [a, b] }); for (const a of [x + 3, x + w / 2 - 3, x + w - 9]) K.slab(quad(a, f - h - 8, 6, h + 8), M.iron, { z: 19, bev: 1.4 }); K.slab(quad(x + w / 2 - 6, f - h - 1, 12, 11), M.iron, { z: 22, bev: 1.6, h: 2 }); K.after.push((I) => { for (let j = 0; j < 4; j++) I.px(round(x + w / 2), f - h + 3 + j, IR[0]); }); }
function tollhouse(r) {
  const Fl = 368, L = 208, W = 640, B = new Mason(r, { stair: 'timber', under: 'posts', rail: 'timber', plat: 'boards', moon: 0.42, floor: 'flags', near: { ...C.near } }), K = B.K;
  for (const f of B.flights) if (f.y < 14) f.under = 'none';
  B.torch(222, 236).torch(606, 262, { r: 110 }).torch(338, 116, { r: 120 }).lamp(446, 250, { z: 30, r: 120, k: 1.5 });
  B.wall(0, 0, 39, 24, { seed: 80, mt: IN, tone: 1.1 }); beams(K, 16, W - 16, 32, [], {}); B.dusk(0, W, 32, 84, 1);
  // the loft's bearers: three posts, their braces, the girder under the boards
  K.timber(300, L + 13, 624, L + 13, 9, M.oak, { sq: 1, z: 10, wob: 0 }); for (const x of [312, 356, 536]) { K.timber(x, L + 14, x, Fl, 10, M.oak, { sq: 1, z: 8, wob: 0.2, rough: 0.03 }); K.slab(quad(x - 8, Fl - 7, 16, 7), C.trim, { z: 12, bev: 2 }); } for (const [x, s] of [[312, -1], [356, 1], [536, -1], [536, 1]]) K.timber(x + s * 3, L + 46, x + s * 26, L + 16, 6, M.oak, { sq: 1, z: 9, wob: 0.2, bow: s * 2 });
  // the toll-keepers' window: the counter, the grille over it, their pigeonholes behind it
  pigeonholes(K, 374, L + 34, 148, 66, { z: -6 }); for (let x = 370; x < 530; x += 13) K.timber(x, L + 26, x, Fl - 46, 2.6, M.iron, { z: 16, wob: 0, rough: 0 }); for (const y of [L + 30, L + 76]) K.timber(364, y, 532, y, 3, M.iron, { z: 17, wob: 0, rough: 0 }); K.erase(inRect(422, Fl - 74, 40, 28), [422, Fl - 74, 462, Fl - 46]); K.glow(inRect(422, Fl - 74, 40, 28), [422, Fl - 74, 461, Fl - 47], (x, y) => OAK[(x + y) % 9 === 0 ? 1 : 0], 6); K.slab((a, b) => inRect(418, Fl - 78, 48, 34)(a, b) && !inRect(422, Fl - 74, 40, 30)(a, b), M.iron, { box: [417, Fl - 79, 467, Fl - 43], z: 19, bev: 1.6 });
  K.slab(quad(362, Fl - 40, 172, 40), M.oak, { z: 16, bev: 2, uv: (a, b) => [a, b], t: -0.2 }); for (let i = 0; i < 6; i++) K.slab(quad(368 + i * 27.6, Fl - 34, 22, 27), M.plank, { z: 18, bev: 2.4, h: 2.4, uv: (a, b) => [b, a], t: (hash(i, 8) - 0.5) * 0.6 }); K.slab(quad(356, Fl - 46, 184, 7), M.pale, { z: 24, bev: 1.8, h: 2.6, uv: (a, b) => [a, b] }); scales(K, 498, Fl - 46); for (const [x, n] of [[386, 4], [393, 6], [401, 3]]) for (let i = 0; i < n; i++) K.slab(quad(x, Fl - 48 - i * 2, 6, 2), M.gilt, { z: 26, bev: 0.8 });
  lantern(K, 446, L + 24, { free: 1, r: 60, k: 0.5 });
  // what was taken for the toll: his side of the counter
  cask(K, 40, Fl, 26, 36); cask(K, 68, Fl, 26, 36); cask(K, 54, Fl - 36, 26, 34); for (const [x, q] of [[104, F.cream], [122, F.cream]]) sackOn(K, x, Fl, q, { h: 26, hw: 11 }); strongbox(K, 562, Fl, 52, 26); sackOn(K, 548, Fl, F.cream, { h: 16, hw: 7 });
  // the loft: a desk under the lantern, the ledgers of forty years
  table(K, 338, L, 54, 28); K.slab([[318, L - 28], [340, L - 32], [341, L - 28]], { R: A.linen, b: 3, amp: 2, tex: 'none' }, { z: 26, bev: 1 }); K.slab([[342, L - 28], [343, L - 32], [362, L - 28]], { R: A.linen, b: 3.3, amp: 2, tex: 'none' }, { z: 26, bev: 1 }); for (const [y, s] of [[L - 22, 1], [L - 52, 2], [L - 82, 3], [L - 112, 4]]) ledgers(K, 470, y, 134, s); for (const x of [468, 536, 604]) K.timber(x, L - 134, x, L, 5, M.oak, { sq: 1, z: 6, wob: 0 });
  // the tariff cut in stone by the door, under the lord's sign
  K.slab(quad(150, 214, 46, 74), C.trim, { z: 2, bev: 2.6, h: 3 }); for (let j = 0; j < 7; j++) K.carve(quad(157, 250 + j * 5, 10 + floor(hash(j, 3) * 22), 1.4), 1.4, { t: -1 });
  B.back(); shield(B.P.back, 173, 220, { w: 24, h: 26 }); B.masonry(); return B.done({ air: air(B) });
}
const air = (B, o = {}) => ({ fires: B.P.lights.filter((l) => l.lamp === 2).map((l) => [l.x, l.y, 0]), ...o });

// ================================================================ the Keepers' Font
function font(r) {
  const Fl = 368, T0 = 112, W = 640, B = new Mason(r, { stair: 'stone', under: 'none', moon: 0.45, floor: 'flags' }), K = B.K; for (const x of [222, 446]) B.torch(x, 236, { r: 150, k: 1.45 });
  B.lamp(120, 300, { z: 34, r: 110, k: 1.1 }); B.wall(0, 0, 39, 24, { seed: 81, mt: IN, tone: 0.9, calm: 0.7 });
  for (const [a, b] of [[16, 222], [222, 446], [446, 624]]) vault(K, a, b, 210, 126, T0 - 4, { z: 0, rib: 9 }); for (const x of [222, 446]) pier(K, x, 208, Fl, 16); for (const [x, s] of [[16, 1], [624, -1]]) { K.slab([[x, 204], [x + s * 16, 204], [x + s * 6, 222], [x, 222]], C.trim, { z: 8, bev: 2, h: 3 }); }
  bay(K, 119, Fl, 112, 168, { in: 'deep', ring: 6 }); bay(K, 535, Fl, 104, 166, { in: 'deep', ring: 6 });
  // three lights to the night over the stair
  for (const [x, h] of [[300, 78], [334, 96], [368, 78]]) lancet(K, x, 316, 20, h, -8, { lit: 0 }); string(K, 236, 432, 326, -6);
  // the altar the font stands before: a table of dressed stone, a cloth on it, the lord's mark over it
  K.slab(quad(74, Fl - 34, 90, 34), C.trim, { z: 2, bev: 2.6, h: 3 }); K.slab(quad(68, Fl - 41, 102, 8), C.trim, { z: 9, bev: 2.2, h: 3 }); for (let i = 0; i < 3; i++) K.carve(quad(82 + i * 27, Fl - 27, 20, 20), 2, { t: -0.6 });
  B.back(); { const Q = statueKnight({ H: 116, R: ST, helm: 'horned', stance: 'sword', cape: true, weather: 0.35, seed: 12, plinth: { h: 26, vee: true } }); standStatue(B.P.back, Q, 535, Fl, { sx: 9, sy: 4 }); } redBanner(B.P, 'back', 119, 214, 40, 96);
  B.masonry(); return B.done({ air: air(B) });
}

// ================================================================ the Corner Turret
function turret(r) {
  const Fl = 368, B = new Mason(r, { plat: 'boards', moon: 0.5, near: C.near }), K = B.K, cx = 408, R0 = 226;
  B.torch(236, 214, { r: 140 }).torch(610, 236, { r: 100, k: 1.2 }); B.lamp(296, 330, { r: 80, k: 0.5 });
  B.wall(0, 0, 39, 24, { seed: 82, mt: { ...C.shade, b: 2.2 }, tone: 1, ch: [13, 16], cl: [20, 34] }); K.tint((x, y) => { const u = (x - cx) / R0; return x < 190 ? -0.5 : u > 0.2 ? -(u - 0.2) * 1.2 : -abs(u + 0.1) * 1.1; });
  for (const y of [150, 262]) string(K, 190, 624, y, -8);
  // the stair that went up round it: what is left of its treads, built into the wall, and the newel broken off short
  for (let i = 0; i < 11; i++) { const x = 352 + i * 23, y = 330 - i * 27, gone = hash(i, 82) < 0.28 || i === 5 || i === 6; if (y < 10) break; K.slab(gone ? Z.worn(inPoly([[x, y], [x + 12, y], [x + 9, y + 9], [x + 2, y + 10]]), i, 1.6) : quad(x - 3, y, 34, 9), C.trim, { box: [x - 6, y - 3, x + 34, y + 14], z: 6, bev: 2, h: 3 }); if (!gone) K.slab([[x, y + 9], [x + 26, y + 9], [x + 16, y + 20], [x + 6, y + 20]], C.trim, { z: 2, bev: 2, t: -0.6 }); }
  loop(K, 300, 92, 30, -8); loop(K, 470, 172, 30, -8); bay(K, 296, Fl, 92, 122, { in: 'deep', ring: 6, p: 0.5 });
  for (let y = 40; y < 200; y += 1) if (y === 40) chain(K, 588, 32, 212, { big: 1 });
  // what the ward walled up: a man's store, his bedroll, a broken stool
  sackOn(K, 34, Fl, F.cream, { h: 20, hw: 9 }); crate(B.P, 100, Fl, 26, 22, 3);
  B.back(); B.masonry(); return B.done({ air: air(B) });
}

// ================================================================ the wayring at the foot of the sump stair
function ringroom(r) {
  const Fl = 368, B = new Mason(r, { stair: 'timber', under: 'posts', rail: 'timber', plat: 'boards', moon: 0.42 }), K = B.K; B.torch(248, 236, { r: 150 }).torch(596, 262, { r: 100 }).lamp(152, 320, { r: 110, k: 0.8 });
  B.wall(0, 0, 39, 24, { seed: 83, mt: IN, tone: 1.3, ch: [8, 15], cl: [12, 30] }); vault(K, 16, 330, 230, 84, 32, { z: 0, rib: 9 }); vault(K, 330, 624, 230, 84, 32, { z: 0, rib: 9 }); pier(K, 330, 228, Fl, 18); bay(K, 152, Fl, 128, 150, { in: 'deep', ring: 7, p: 0.5 }); B.dusk(0, 640, 32, 90, 1);
  cask(K, 450, Fl, 26, 34); cask(K, 478, Fl, 26, 34); crate(B.P, 540, Fl, 30, 26, 5); sackOn(K, 524, Fl, F.cream, { h: 18, hw: 8 });
  B.back(); B.masonry(); return B.done({ air: air(B) });
}

const ROOM = { barbican_5: tower, barbican_2: tollhouse, barbican_f: font, barbican_e: turret, barbican_g: ringroom };
export const has = (r) => !!ROOM[r.id];
export const paint = (r) => ROOM[r.id](r);
