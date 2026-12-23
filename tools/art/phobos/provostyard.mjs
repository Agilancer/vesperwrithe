// The Drying Yard (tanners_d), painted whole on the mason: the court at the foot of the Tanners' Steps, where the lofts of the Dye
// Works stand round on three sides and the street goes on up the hill between them to the castle. Along the lofts, over the heads of
// everybody, runs the gallery the vats are emptied from: a walk of boards with a rail to it, and over that an iron beam on its own
// posts. What hangs from the beam (a truck, a yoke and a vat) and who pushes it are the lord's own (src/bosses/tanners.js, whose light
// it is that says where it is to be emptied). It has been emptied here a good many times: the walls under it say so.
// What he may stand on is read from the grid, and is each a thing of the yard's with a flat top: two landings of dressed stone on
// their arches, a dipping stage over two vats, a stack of oak bark boarded over. One pale edge along all of them says so.
import { M, E, C, F, A, hash, clamp, lerp, vnoise, quad, disc, inRect, arch, ring, stand, TILE } from '../mason.mjs';
import { shield } from '../heraldry.mjs';
import { lettering, staple } from './market.mjs';
import * as D from './dyeworks.mjs';
import { HILL, TAN, WALLT, TRIMT, NEART, DEEPT, OAKT, OAKTD, OAKTL } from './dyeworks.mjs';
import { T as TT } from '../../../src/rooms.js';
const { sin, cos, abs, max, min, floor, round, sqrt } = Math, mod = (a, b) => ((a % b) + b) % b, LS = E.lampstone;
export const GALLERY = { y: 152, beam: 90, x0: 40, x1: 1240 };   // its boards, and the iron beam over them (src/bosses/tanners.js runs the vat along it)

const lit = (K, x0, x1, y) => K.after.push((I) => { for (let x = x0; x < x1; x++) if (I.a(x, y)) I.px(x, y, LS[hash(x >> 2, y) > 0.24 ? 7 : 6]); });
const shade = (K, x0, x1, y, h, k = 1) => K.tint((p, q) => (p >= x0 && p < x1 && q >= y && q < y + h ? -k * (1 - (q - y) / h) : 0));
// a top of boards end on to us over a beam
function boards(K, a, b, y, o = {}) { for (let x = a, i = 0; x < b; i++) { let L = 15 + floor(hash(i, a) * 5); if (b - x - L < 9) L = b - x; K.slab(quad(x, y, L - 0.4, 7), OAKTL, { z: 18, bev: 1.4, h: 2, uv: (p, q) => [q * 3 + i * 31, p - x], t: (hash(i, a, 3) - 0.5) * 0.9 }); x += L; } if (o.beam !== 0) K.timber(a + 3, y + 11, b - 3, y + 11, 8, OAKT, { sq: 1, z: 12, wob: 0, rough: 0.02 }); shade(K, a + 2, b - 2, y + 15, 14, 1.1); lit(K, a, b, y); }
// a landing of dressed stone on its arch: what it goes over is dark, with something in it
function landing(K, a, b, y, f, H, q, into) { const c = (a + b) / 2; K.stones((p, v) => p >= a + 3 && p < b - 3 && v >= y + 10 && v < f && !q.G(p, v), [a + 3, y + 10, b - 3, f], NEART, { ch: [12, 14], cl: [18, 32], z: 0, seed: a, gone: 0, tone: 1 }); H.dark(K, q, -34); into(); H.frame(K, q, { z: 2, sill: false, outer: false }); K.slab(quad(c - 7, q.foot - q.h - 14, 14, 17), TRIMT, { z: 16, bev: 2.4, h: 4 });
  for (let x = a, i = 0; x < b; i++) { let L = 22 + floor(hash(i, a, 5) * 9); if (b - x - L < 14) L = b - x; K.slab(quad(x, y, L - 0.6, 11), TRIMT, { z: 18, bev: 2.2, h: 3, t: (hash(i, a, 6) - 0.5) * 0.7 - 0.2 }); x += L; } for (let x = a + 8; x < b - 12; x += 21) K.slab(quad(x, y + 11, 10, 8), TRIMT, { z: 10, bev: 1.8, h: 2.4, t: -0.7 }); shade(K, a + 3, b - 3, y + 19, 16, 1.2); lit(K, a, b, y); }
// a dipping stage: boards on posts, two vats under it, and hides let down into them off the beam
function dipping(K, a, b, y, f) { for (const [c, h, k] of [[a + 35, 40, 'madder'], [b - 35, 36, 'woad']]) D.vat(K, c, f - h, 27, h, k, { z: 4, ry: 5 }); for (const x of [a + 7, b - 7, (a + b) / 2]) { K.timber(x, f - 4, x, y + 12, 8, OAKT, { sq: 1, z: 9, wob: 0.3 }); K.slab(quad(x - 8, f - 6, 16, 6), TRIMT, { z: 12, bev: 2, h: 3 }); } for (const s of [0, 1]) K.timber(s ? b - 9 : a + 9, y + 34, s ? b - 25 : a + 25, y + 15, 5, OAKT, { sq: 1, z: 10, wob: 0.2 }); boards(K, a, b, y); D.hideOver(K, a + 20, y + 13, 26, 24, 'tan', { z: 14, shape: 1 }); D.hideOver(K, b - 50, y + 13, 24, 27, 'russet', { z: 14, shape: 2 }); }
// oak bark in bundles, a frame round it, boards on it
function bark(K, a, b, y, f) { D.barkStack(K, a + 9, b - 9, f, 5, { r: 6 }); for (const x of [a + 7, b - 7]) { K.timber(x, f - 4, x, y + 12, 8, OAKT, { sq: 1, z: 9 + 8, wob: 0.3 }); K.slab(quad(x - 8, f - 6, 16, 6), TRIMT, { z: 20, bev: 2, h: 3 }); } boards(K, a, b, y); }

// the street itself, going on up the hill in flights between its own low walls, a lamp to every landing: it narrows as it climbs
function street(K, cx, f, o) { const N = 26, w = (v) => lerp(104, 30, v ** 0.8), top = o.top, Y = (i) => f - (f - top) * (1 - (1 - i / N) ** 1.55), z = -58; const V = (y) => clamp((f - y) / (f - top));
  K.field([cx - 150, top - 8, cx + 150, f], (x, y) => { const v = V(y), e = abs(x + 0.5 - cx); return y >= top && e < w(v) + lerp(26, 9, v); }, () => z - 6, { ...DEEPT, b: 1.1 }, {});
  for (let i = N - 1; i >= 0; i--) { const y1 = Y(i), y0 = Y(i + 1), v = V((y0 + y1) / 2), W = w(v), land = i % 9 === 8, t = -v * 1.5; K.slab(quad(cx - W, y0, W * 2, max(1.6, y1 - y0)), { ...NEART, b: 2 }, { z: z + 2, bev: 0.6, h: 1, uv: (a, b) => [a / (1 - v * 0.6), b * 3 + i * 23], t: (a, b) => t - (b - y0 < 1 ? -1.5 : 0.35) - (land ? -0.3 : 0) + (abs(mod(a + i * 17, lerp(34, 14, v)) - 1) < 0.8 ? -0.5 : 0) }); }
  // its walls, stepped down with it
  for (const s of [-1, 1]) for (let i = N - 1; i >= 0; i -= 2) { const y1 = Y(max(0, i - 1)), v = V(y1), W = w(v), h = lerp(30, 9, v), t = -v * 1.6, x = s < 0 ? cx - W - lerp(20, 7, v) : cx + W; K.slab(quad(x, y1 - h, lerp(20, 7, v), h), { ...NEART, b: 2.2 }, { z: z + 6 + (N - i) * 0.3, bev: 1.2, h: 2, t }); K.slab(quad(x - 1, y1 - h - 2, lerp(22, 9, v), lerp(4, 2, v)), { ...TRIMT, rim: undefined, b: 3 }, { z: z + 9 + (N - i) * 0.3, bev: 1, t: t - 0.3 }); } }
// what stands along it further up: gables one over another, dark, a window lit here and there
function upstreet(K, x, y, w, h, rise, d, wins) { const z = -74 + d, top = (a) => y - h - rise * (1 - abs(a + 0.5 - x) / (w / 2 + 3)); K.field([x - w / 2 - 4, y - h - rise - 2, x + w / 2 + 4, y], (a, b) => abs(a + 0.5 - x) < (b < y - h ? w / 2 + 4 : w / 2) && b >= top(a), () => z, { ...DEEPT, b: 1.15 }, { t: (a, b) => (b < y - h ? (b - top(a) < 3 ? 0.5 : mod(b, 5) < 1 ? -0.7 : -0.2) : mod(b - y, 7) < 1 ? -0.5 : 0.1) }); for (const [dx, dy] of wins) K.after.push((I) => { const R = E.firestone; for (let b = 0; b < 7; b++) for (let a = 0; a < 5; a++) I.px(round(x + dx) + a, round(y - dy) + b, a === 2 || b === 3 ? TAN[0] : R[b < 2 ? 4 : 5]); }); }

// the gallery: boards on brackets out of the lofts, a rail with its posts, and the beam over it on its own
function gallery(K, f, gaps) { const { y, beam, x0, x1 } = GALLERY, z = 22;
  for (let x = x0, i = 0; x < x1; i++) { let L = 26 + floor(hash(i, 3) * 12); if (x1 - x - L < 14) L = x1 - x; K.slab(quad(x, y, L - 0.6, 6), OAKTL, { z: z + 4, bev: 1.4, h: 2, uv: (p, q) => [p, q + i * 9], t: (hash(i, 7) - 0.5) * 0.8 - 0.7 }); x += L; } K.timber(x0, y + 11, x1, y + 11, 9, OAKT, { sq: 1, z: z + 1, wob: 0.2, rough: 0.02 }); shade(K, x0, x1, y + 16, 26, 1.1);
  for (let x = x0 + 22; x < x1 - 10; x += 60) if (!gaps.some(([a, b]) => x > a && x < b)) { K.timber(x, y + 44, x + 15, y + 17, 6, OAKT, { sq: 1, z: z - 6, wob: 0.2 }); K.slab(quad(x - 4, y + 38, 9, 13), TRIMT, { z: z - 9, bev: 1.8, h: 2.4 }); }
  for (let x = x0 + 5; x < x1; x += 30) K.timber(x, y, x, y - 23, 4, OAKT, { sq: 1, z: z + 2, wob: 0.2 }); K.timber(x0, y - 23, x1, y - 23, 4, OAKTL, { sq: 1, z: z + 5, wob: 0.3, rough: 0.04 }); K.timber(x0, y - 12, x1, y - 12, 2.6, OAKT, { sq: 1, z: z + 3, wob: 0.3 });
  // the beam: an iron rail on edge, its joints plated; posts behind it with a bracket each, to the wall or to the ground
  K.slab(quad(x0 + 6, beam, x1 - x0 - 12, 6), M.iron, { z: z + 10, bev: 1.8, h: 2.6, t: (a) => (mod(round(a), 96) < 1 ? -1.4 : 0) - 0.4 }); K.slab(quad(x0 + 6, beam + 6, x1 - x0 - 12, 2), { ...M.iron, b: 1.4 }, { z: z + 8, bev: 0.6 }); for (let x = x0 + 54; x < x1 - 30; x += 96) K.slab(quad(x, beam - 1, 14, 8), M.iron, { z: z + 13, bev: 1.4, h: 2 });
}
const post = (K, x, y0, y1, w, z) => { K.timber(x, y1, x, y0, w, OAKT, { sq: 1, z, wob: 0.3, rough: 0.05 }); const { beam } = GALLERY; for (const s of [-1, 1]) K.timber(x + s * 2, beam + 30, x + s * 20, beam + 7, 5, OAKT, { sq: 1, z: z + 2, wob: 0.2 }); K.slab(quad(x - 8, beam - 5, 16, 15), M.iron, { z: z + 9, bev: 1.8, h: 2.6 }); };

export function provostYard(r, H) {
  const { Mason, OUT, armLamp, air, stained, board, pits, hole, parapet } = H, W = r.w * TILE, f = 368, B = new Mason(r, { ...OUT, moon: 0.8 }), K = B.K, P = B.P, G = GALLERY;
  const L = B.runs((x, y) => B.at(x, y) === TT.PLAT).map(([y, a, b]) => [a * TILE, (b + 1) * TILE, y * TILE]).sort((p, q) => p[0] - q[0]); for (const [a, , y] of L) B.ledges[a / TILE + ',' + y / TILE] = 'own';
  for (const [x, y, d] of [[46, 268, 1], [452, 262, 1], [828, 262, -1], [1234, 268, -1]]) armLamp(K, x, y, d, { r: 138, k: 1.25 });
  // the hill beyond, and the street
  parapet(K, 470, 536, f, 60, { z: -40 }); parapet(K, 744, 812, f, 60, { z: -40 });
  for (const q of [[548, 262, 60, 62, 30, 2, [[-12, 40], [8, 20]]], [592, 216, 34, 34, 20, 0, [[-3, 22]]], [736, 268, 64, 70, 34, 3, [[6, 48], [-16, 30]]], [690, 218, 32, 38, 18, 1, [[-2, 24]]], [668, 190, 22, 24, 13, 0, [[-3, 15]]]]) upstreet(K, ...q);
  street(K, 640, f, { top: 188 });
  // the lofts: two to each side, a wide roof and a gable
  const a = D.loftHouse(K, 30, f, 236, { z: -14, g: 112, l: 88, rise: 44, n: 6, bays: [4], seed: 5, chim: 150, stack: 34, win: [[208, 15, 22, 1, 4]], hang: ['madder', 'raw', 'weld', 'woad'] }), b = D.loftHouse(K, 290, f, 186, { z: -10, g: 104, l: 96, roof: 'gable', rise: 84, n: 4, bays: [0], seed: 8, loft: 1, door: [96, 36, 74], win: [[40, 15, 22, 0, 2], [152, 15, 22, 1, 2]] });
  const c = D.loftHouse(K, 804, f, 186, { z: -10, g: 104, l: 96, roof: 'gable', rise: 84, n: 4, bays: [3], seed: 12, loft: 0, arch: [[128, 66, 84]], win: [[34, 15, 22, 1, 2]] }), d = D.loftHouse(K, 1014, f, 236, { z: -14, g: 112, l: 88, rise: 44, n: 6, bays: [1], seed: 15, chim: 96, stack: 34, win: [[26, 15, 22, 1, 4]], hang: ['woad', 'weld', 'raw', 'madder'] });
  { const q = c.holes[0]; H.dark(K, { ...q, foot: f }, -44); D.vat(K, q.cx - 13, f - 36, 24, 36, 'weld', { z: -40 }); D.vat(K, q.cx + 12, f - 19, 26, 19, 'madder', { z: -34 }); }
  // the gallery along all of it, on two towers of timber where it crosses the street
  for (const x of [506, 774]) { post(K, x, G.beam - 2, f - 8, 13, 6); K.slab(quad(x - 12, f - 12, 24, 12), TRIMT, { z: 14, bev: 2.4, h: 4 }); for (const s of [-1, 1]) K.timber(x + s * 3, G.y + 58, x + s * 38, G.y + 16, 8, OAKT, { sq: 1, z: 12, wob: 0.2, bow: s * 5 }); } gallery(K, f, [[480, 800]]); for (const x of [70, 190, 330, 420, 640, 860, 950, 1090, 1210]) post(K, x, G.beam - 2, G.y, 7, 16);
  board(K, 640, G.y + 5, 92, 15, 'DRYING YARD', { z: 34, ink: 5 });
  // the yard: what stands about, all of it lower than a man and against the wall
  D.hideFrame(K, 398 + 78, f, 58, 82, 'tan', { z: -2, b: 1.6 }); D.hideFrame(K, 804 + 24, f, 58, 82, 'russet', { z: -2 }); D.skeins(K, 206, 286, 212, ['weld', 'weld', 'raw'], { z: 8, h: 30 }); for (const x of [208, 284]) K.timber(x, 212, x, G.y + 15, 2.4, M.iron, { z: 6, wob: 0, rough: 0 }); D.skeins(K, 996, 1074, 212, ['woad', 'woad', 'green'], { z: 8, h: 30 }); for (const x of [998, 1072]) K.timber(x, 212, x, G.y + 15, 2.4, M.iron, { z: 6, wob: 0, rough: 0 });
  const wq = hole(128, f, 84, 96, 0.5), eq = hole(1152, f, 84, 96, 0.5), DO = { dark: H.dark, frame: H.frame };
  const things = [(p, q, y) => landing(K, p, q, y, f, DO, wq, () => { D.tun(K, 108, f, 38, 32, 'woad', { z: -20 }); D.tun(K, 146, f, 34, 27, null, { z: -16 }); }), (p, q, y) => dipping(K, p, q, y, f), (p, q, y) => bark(K, p, q, y, f), (p, q, y) => landing(K, p, q, y, f, DO, eq, () => { D.basket(K, 1130, f, 'madder', { z: -14 }); D.basket(K, 1160, f, 'weld', { z: -16 }); D.basket(K, 1146, f - 16, 'woad', { z: -18 }); D.tun(K, 1178, f, 28, 30, null, { z: -22 }); })]; L.forEach((q, i) => things[i](...q));
  // what has come down off the gallery: lime down the west wall, woad down the east, and the floor under them the colour of both
  for (const [x0, x1, y, l, k] of [[60, 104, G.y + 18, 60, 'lime'], [352, 384, G.y + 18, 88, 'lime'], [436, 458, G.y + 18, 40, 'woad'], [858, 886, G.y + 18, 56, 'woad'], [1104, 1130, G.y + 18, 44, 'woad'], [958, 984, G.y + 18, 54, 'lime']]) D.runs(K, x0, x1, y, l, k, { z: 40, seed: x0 });
  stained(B, f, [[344, 70, 12, 'lime'], [586, 34, 9, 'wet'], [700, 60, 12, 'lime'], [874, 40, 9, 'wet'], [30, 60, 12, 'lime']]);
  // the watch's orders by the door, and what somebody has chalked under them
  { const x = 398, y = 296; K.slab(quad(x - 58, y - 12, 34, 28), OAKTL, { z: 0, bev: 1.6, uv: (p, q) => [p, q] }); K.slab(quad(x - 55, y - 9, 28, 22), { ...M.lime, b: 2.6 }, { z: 4, bev: 0.8 }); K.after.push((I) => { for (let i = 0; i < 6; i++) for (let j = 0; j < 22 - (i % 3) * 5; j++) if (hash(i, j >> 1, 4) > 0.2) I.px(x - 52 + j, y - 6 + i * 3, TAN[1]); }); }
  pits(B); B.back(); shield(P.back, 640, 118, { w: 26, h: 31 }); B.masonry();
  return B.done({ air: air(B, { smoke: [a.chim, d.chim], steam: [[242, f - 42, 30], [302, f - 38, 30]] }) });
}
