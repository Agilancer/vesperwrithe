// The Breaking Slip (wharf_d), painted whole on the mason: where barges past mending were hauled in off the river to be broken up,
// under three arches of the great sluice. One man worked it. It works itself now: the Slough Hermit came up the slip in the after
// half of the last of them, and the fore half lies where it left it, in the west arch, with the river going by behind.
// The middle arch is open to the water and the moon, and in it stands the staging the tide bell was hung from (the bell, its baulks
// and its chain are the lord's own, src/bosses/wharf.js, and so is the great wheel that turns in the east arch and the water that
// turns it: here there is only the dark they turn in). What he may stand on is read from the grid and is each a thing of the yard's
// with a flat top: two landing stages, two trestles, sawn baulks and packing cases. One pale edge along all of them says so.
import { M, E, hash, clamp, vnoise, lerp, quad, disc, inRect, TILE } from '../mason.mjs';
import { shield } from '../heraldry.mjs';
import { lettering } from './market.mjs';
import * as W from './shipwork.mjs';
import { WET, TAR, GREY, TRIMW, NEARW, TARB, TARD, PILE, DECKW, GREYB, COPPER, CORD, strakes } from './shipwork.mjs';
import { T as TT } from '../../../src/rooms.js';
const { sin, cos, abs, max, min, floor, round, sqrt } = Math, mod = (a, b) => ((a % b) + b) % b, box = (cx, cy, r) => [cx - r, cy - r, cx + r, cy + r];
export const WHEEL = { x: 944, y: 206, R: 90 };   // where the wheel's axle comes out of the wall (tools/art/bosses/_hermit_kit.mjs paints it, src/bosses/wharf.js turns it)

const lit = (K, x0, x1, y) => K.after.push((I) => { for (let x = x0; x < x1; x++) if (I.a(x, y)) I.px(x, y, GREY[hash(x >> 2, y) > 0.24 ? 6 : 5]); });
const shade = (K, x0, x1, y, h, k = 1) => K.tint((p, q) => (p >= x0 && p < x1 && q >= y && q < y + h ? -k * (1 - (q - y) / h) : 0));
// a top of boards end on to us, over a beam: every ledge has it
function top(K, a, b, y, o = {}) { for (let x = a, i = 0; x < b; i++) { let L = 15 + floor(hash(i, a) * 5); if (b - x - L < 9) L = b - x; K.slab(quad(x, y, L - 0.4, 7), DECKW, { z: 18, bev: 1.4, h: 2, uv: (p, q) => [q * 3 + i * 31, p - x], t: (hash(i, a, 3) - 0.5) * 0.9 }); x += L; } if (o.beam !== 0) K.timber(a + 3, y + 11, b - 3, y + 11, 8, TARB, { sq: 1, z: 12, wob: 0, rough: 0.02 }); shade(K, a + 2, b - 2, y + (o.beam !== 0 ? 15 : 7), 14, 1.1); lit(K, a, b, y); }

// a landing stage: two piles, a brace to each side, its boards
function stage(K, a, b, y, f, tide) { K.timber(a + 14, f - 6, b - 14, y + 26, 5, TARD, { sq: 1, z: 0, wob: 0.2 }); K.timber(b - 14, f - 6, a + 14, y + 26, 5, TARD, { sq: 1, z: -1, wob: 0.2 }); for (const [x, s] of [[a + 13, 1], [b - 13, -1]]) { W.pile(K, x, y + 12, f, 13, { z: 5, tide, hoops: [y + 34], cap: false }); K.timber(x + s * 4, y + 42, x + s * 27, y + 15, 6, TARB, { sq: 1, z: 8, wob: 0.2, bow: s * 3 }); } top(K, a, b, y); }
// the staging in the middle arch, high and long: what the bell was hung from
function gantry(K, a, b, y, f) { const c = (a + b) / 2; for (const [x, s] of [[a + 14, 1], [b - 14, -1]]) { W.pile(K, x, y + 14, f, 17, { z: 4, tide: 318, hoops: [y + 52], cap: false }); K.timber(x + s * 5, y + 60, x + s * 46, y + 16, 8, TARB, { sq: 1, z: 7, wob: 0.2, bow: s * 5 }); K.slab(quad(x - 13, f - 6, 26, 6), TRIMW, { z: 8, bev: 2, h: 3 }); }
  K.timber(a + 2, y + 13, b - 2, y + 13, 12, TARB, { sq: 1, z: 13, wob: 0.1, rough: 0.02 }); top(K, a, b, y, { beam: 0 }); shade(K, a + 4, b - 4, y + 19, 16, 1); K.slab(quad(c - 13, y + 5, 26, 17), M.iron, { z: 16, bev: 2, h: 3 }); for (const d of [-8, 8]) K.slab(disc(c + d, y + 13, 2.2), M.iron, { box: box(c + d, y + 13, 4), z: 22, bev: 1.4, h: 2 }); }
// a sawyer's trestle, high as his chest over the stack beside it: splayed legs, a rail between
function trestle(K, a, b, y, f) { K.slab(quad(a + 9, y + 12, b - a - 18, f - y - 12), { ...TARD, b: 0.7 }, { z: -8, bev: 1, uv: (p, q) => [q, p] }); for (const [u, v] of [[a + 14, a + 5], [b - 14, b - 5]]) { K.timber(v, f, u, y + 8, 8, TARB, { sq: 1, z: 6, wob: 0.2 }); K.slab(quad(v - 8, f - 5, 16, 5), TRIMW, { z: 9, bev: 1.6, h: 2 }); } for (const q of [0.42, 0.78]) K.timber(lerp(a + 14, a + 5, q), lerp(y + 8, f, q), lerp(b - 14, b - 5, q), lerp(y + 8, f, q), 5, TARB, { sq: 1, z: 8, wob: 0.2 }); top(K, a, b, y); }
// sawn baulks, their ends to us
function baulks(K, a, b, y, f, sd) { K.slab(quad(a + 3, y + 6, b - a - 6, f - y - 6), { ...TARD, b: 0.4 }, { z: -4, bev: 1 }); const rows = 3, h = (f - y - 9) / rows; for (let j = 0; j < rows; j++) for (let x = a + (j & 1 ? 3 : 1), i = 0; x < b - 8; i++) { let w = 15 + floor(hash(i, j, sd) * 8); if (b - 2 - x - w < 11) w = b - 2 - x; const q = f - (j + 1) * h, cx = x + w * (0.3 + 0.4 * hash(i, j, sd + 1)), cy = q + h * 0.5; K.slab(quad(x, q + 0.5, w - 1.4, h - 1.2), { ...GREYB, b: 2.35 }, { z: 6 - floor(hash(i, j, sd + 2) * 4), bev: 1.8, h: 2.6, uv: () => [0, 0], t: (p, v) => { const d = Math.hypot(p - cx, (v - cy) * 1.2); return (hash(i, j, sd + 3) - 0.5) * 0.9 + (mod(d, 3.6) < 1 ? -0.7 : 0) + (abs(p - cx - (v - cy) * 0.4) < 0.6 ? -0.9 : 0); } }); x += w; }
  top(K, a, b, y, { beam: 0 }); }
// packing cases, two by two and one across; straps, and a mark burnt on
function cases(K, a, b, y, f, sd) { const m = round((a + b) / 2 + (sd & 1 ? 5 : -5)), h = round((f - y - 7) / 2), one = (x0, x1, q, k) => { const w = x1 - x0; K.slab(quad(x0, q, w, h), { ...TARB, b: 2.6 }, { z: 4 + k, bev: 1.4, h: 2, uv: (p, v) => [p, v + sd * 7], t: (p, v) => (mod(v - q, 7) === 6 ? -1.6 : 0) }); for (const x of [x0, x1 - 6]) K.slab(quad(x, q, 6, h), { ...GREYB, b: 2.7 }, { z: 9 + k, bev: 1.6, h: 2, uv: (p, v) => [v, p] }); K.slab(quad(x0 + 6, q + h / 2 - 3, w - 12, 5), { ...GREYB, b: 2.4 }, { z: 7 + k, bev: 1.4, uv: (p, v) => [p, v] }); };
  one(a + 2, m, f - h, 0); one(m, b - 2, f - h, 1); one(a + 5, b - 6, y + 7, 2); top(K, a, b, y, { beam: 0 }); }

// the fore half of the barge, stem to the west: her strakes, her blue rail gone pale, her name, and the end of her where she parted
function foreHalf(K, f) {
  const x0 = 254, x1 = 452, bot = f - 12, g = (x) => 236 - 26 * clamp((330 - x) / 78) ** 2 + 4 * clamp((x - 330) / 120), stem = (y) => x0 + 2 + 40 * clamp((y - 208) / (bot - 208)) ** 2.2, N = 11, V = (x, y) => (y - g(x)) / (bot - g(x)), rag = (i) => 406 + 30 * hash(i, 71) - 14 * sin(i / N * 3.1);
  // inside her, and the ribs the planks have come off
  K.field([384, 226, x1, bot], (x, y) => V(x, y) > 0.05 && V(x, y) < 0.97 && x < 424 - 10 * V(x, y), () => -8, { ...TARD, b: 0.35 }, { uv: (x, y) => [x, y] });
  for (const [i, X] of [398, 415, 431, 445].entries()) K.timber(X - 7 + i, bot + 1, X + 5, g(X) - 2 + [0, 26, -4, 44][i], 7, { ...TARB, b: 2.1 }, { sq: 1, z: -4 - i, wob: 0.4, bow: 5 });
  strakes(K, (x, y) => { const v = V(x, y); return v >= 0 && v < 1 && x > stem(y) && x < rag(floor(v * N)); }, [x0, 204, x1, bot], (x, y) => V(x, y) * N, { z: 0, w: 11, len: 96, nails: 15, mt: { ...TARB, b: 2.35 }, seed: 41, tone: 0.9, form: (x, y) => 8 * sqrt(max(0, 1 - (V(x, y) * 1.05 - 0.36) ** 2 * 1.6)) + 3 * clamp((x - x0) / 60), t: (x, y) => (V(x, y) > 0.66 ? -0.5 : 0) + (V(x, y) < 0.09 ? 0.2 : 0) });
  K.field([x0, 204, x1, 262], (x, y) => { const d = y - g(x); return d >= 7 && d < 19 && x > stem(y) + 2 && x < rag(1); }, (x, y) => 11 + 0.2 * mod(y, 3), { ...COPPER, b: 1.9 }, { t: (x, y) => (vnoise(x / 9, y / 3, 12) > 0.62 ? -1 : 0) });
  K.field([x0 - 3, 200, x1, 256], (x, y) => { const d = y - g(x); return d >= -4 && d < 3 && x > x0 - 2 && x < 428; }, (x, y) => 14, { ...GREYB, b: 2.4 }, { uv: (x, y) => [x, y] });
  K.timber(x0 + 1, 200, x0 + 5, 252, 8, TARB, { sq: 1, z: 14, wob: 0 }); K.timber(x0 + 5, 250, x0 + 24, 318, 8, TARB, { sq: 1, z: 14, wob: 0 }); K.timber(x0 + 24, 316, x0 + 48, bot + 2, 8, TARB, { sq: 1, z: 13, wob: 0 }); K.timber(x0 + 44, bot + 2, 412, bot + 2, 7, TARB, { sq: 1, z: 11, wob: 0.2 });
  for (const x of [288, 352, 404]) K.timber(x, g(x) - 2, x + 1, g(x) - 21, 6, GREYB, { sq: 1, z: 10, wob: 0.2 }); K.timber(276, g(276) - 10, 306, g(300) - 13, 4, M.iron, { sq: 1, z: 13, wob: 0 });
  W.hawser(K, 288, g(288) - 14, 352, g(352) - 15, 9, 3); W.weed(K, 300, 408, bot - 16, bot + 8, 5, { gap: 0.5 }); for (const x of [322, 392]) { K.timber(x - 12, f - 1, x, bot - 4, 8, TARB, { sq: 1, z: 15, wob: 0 }); K.slab(quad(x - 18, f - 6, 30, 6), TARB, { z: 17, bev: 1.8 }); }
  [...'QUIET LIFE'].forEach((c, i) => { const x = 294 + i * 6; if (c !== ' ') lettering(K, c, x, 246 + round(g(x + 3) - g(324)), GREY[5], TAR[0], 'plain'); });   // (her name, along her sheer)
}
// the race under the wheel: a trough of dressed stone brimful, and the launder that brings the water in over its shoulder
function race(K, q, f) { K.stones(inRect(q.cx - q.w / 2 - 12, q.foot, q.w + 24, f - q.foot), [q.cx - q.w / 2 - 12, q.foot, q.cx + q.w / 2 + 12, f], NEARW, { ch: [14, 17], cl: [24, 40], z: 2, seed: 15, tone: 0.8, gone: 0 }); K.slab(quad(q.cx - q.w / 2 - 16, q.foot - 8, q.w + 32, 10), TRIMW, { z: 12, bev: 2.4, h: 4, t: (x) => ((round(x) - 7) % 38 === 0 ? -1.4 : 0) }); shade(K, q.cx - q.w / 2 - 12, q.cx + q.w / 2 + 12, q.foot + 2, 10);
  const x1 = q.cx + q.w / 2, y = WHEEL.y - WHEEL.R - 22; for (const s of [0, 1]) K.timber(x1 + 6, y + s * 9 - 2, x1 - 58, y + s * 9 + 2, 5, { ...TARB, b: 2.6 }, { sq: 1, z: 6 + s, wob: 0.1 }); K.timber(x1 - 6, y + 40, x1 - 40, y + 13, 6, TARB, { sq: 1, z: 2, wob: 0 }); }

// what the breaker kept: the boards with their names on, nailed up
function named(K, x, y, w, word, o = {}) { const k = o.k ?? 0; K.slab([[x, y + k], [x + w, y - k], [x + w - 1, y + 15 - k], [x + 2, y + 15 + k]], o.mt || { ...GREYB, b: 1.9 }, { z: 0, bev: 1.8, h: 2.4, uv: (a, b) => [a, b] }); for (const d of [5, w - 6]) K.slab(disc(x + d, y + 7, 1.6), M.iron, { box: box(x + d, y + 7, 3), z: 4, bev: 1 }); lettering(K, word, round(x + w / 2 - word.length * 3), y + 4, o.c || GREY[5], TAR[0], 'plain'); }

export function hermitSlip(r, { Mason, S0, lamp, hole, frame, dark, deckOver, solidIn, loftFloor, air, pits }) {
  const f = 368, B = new Mason(r, S0), K = B.K, P = B.P, west = hole(352, f, 208, 256, 0.5), mid = hole(640, f, 288, 270, 0.5), east = hole(WHEEL.x, 336, 236, 262, 0.5);
  const L = B.runs((x, y) => B.at(x, y) === TT.PLAT).map(([y, a, b]) => [a * TILE, (b + 1) * TILE, y * TILE]).sort((p, q) => p[0] - q[0]); for (const [a, , y] of L) B.ledges[a / TILE + ',' + y / TILE] = 'own';
  for (const [x, y] of [[74, 178], [476, 158], [804, 158], [1206, 178]]) lamp(K, x, 32, y, { r: 126, k: 1.15 });
  W.riverWall(K, 0, r.w * TILE, 0, f, { tide: 292, in: solidIn([west, mid]) }); frame(K, west, { z: -3, sill: false }); frame(K, mid, { z: -1, sill: false }); dark(K, east, -44); frame(K, east, { z: -4, sill: false }); race(K, east, f);
  // the slip's own edge at the river, across the two open arches
  for (const q of [west, mid]) { K.slab(quad(q.cx - q.w / 2, f - 9, q.w, 9), DECKW, { z: -20, bev: 1.6, uv: (a, b) => [a, b], t: -1 }); }
  loftFloor(B, 0, r.w * TILE); deckOver(K, 0, r.w * TILE, 32, [], f); B.dusk(16, r.w * TILE - 16, 32, 104, 0.9);
  foreHalf(K, f);
  named(K, 112, 206, 86, 'BACK BY NOON', { k: 1 }); named(K, 134, 176, 66, 'GOOD HOPE', { k: -1, mt: { ...COPPER, b: 1.4 } }); named(K, 1092, 196, 74, 'SURE THING', { k: -1 }); named(K, 1110, 226, 92, 'NEVER SINKS', { k: 1, mt: { ...TARB, b: 2.4 } });
  const things = [(a, b, y) => stage(K, a, b, y, f, 318), (a, b, y) => baulks(K, a, b, y, f, 3), (a, b, y) => cases(K, a, b, y, f, 5), (a, b, y) => trestle(K, a, b, y, f), (a, b, y) => gantry(K, a, b, y, f), (a, b, y) => trestle(K, a, b, y, f), (a, b, y) => baulks(K, a, b, y, f, 8), (a, b, y) => cases(K, a, b, y, f, 2), (a, b, y) => stage(K, a, b, y, f, 318)]; L.forEach((q, i) => things[i](...q));
  // what lies about: nothing between him and it that he could take for a step
  W.pot(K, 130, f, 28, 19); W.pot(K, 160, f, 26, 18); W.coil(K, 60, f, 12, 3); for (let i = 0; i < 3; i++) W.oar(K, 196 + i * 8, f, 6, 88 - i * 7, -4); W.anchor(K, 1138, f, 1.2, { l: -9, z: -2 }); W.coil(K, 1222, f, 12, 4);
  pits(B); B.back(); shield(P.back, 640, 78, { w: 32, h: 38 }); B.masonry();
  return B.done({ air: air(B, { water: [[248, 456, 338, 30, 1], [496, 784, 338, 30, 1]], drips: [[224, 56, f], [1088, 56, f]], mist: [[230, 800, 356, 0.7]] }) });
}
