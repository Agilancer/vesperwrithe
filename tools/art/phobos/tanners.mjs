// The Tanners' Steps of Phobos (src/areas/tanners.js), every room painted whole on the mason (tools/art/mason.mjs) in the
// hill's own stuffs (dyeworks.mjs): brown stone the dye has got into, tanned oak, clay tiles, slatted lofts with the night
// coming through them; madder, woad and weld in the vats, on the poles, down the walls and hung across the lanes. Two lights:
// a watchman's lantern, and the moon.
import { Mason, chain, pier, bay, vault, beams, Town, M, ST, OAK, IR, GD, E, F, A, Img, hash, rng, clamp, vnoise, lerp, inPoly, quad, disc, worn, inRect, arch, ring, stand, TILE, C } from '../mason.mjs';
import { cask, crate, sackOn, bucketOn, bench, stool, table, turn, cart } from '../town_goods.mjs';
import { tools as toolsOn } from '../town_yards.mjs';
import { lantern } from '../town_build.mjs';
import { CLOTH } from '../cloth.mjs';
import { PHOBOS as PH, PHOBOS_B2 as PB, ARMS } from '../palette.mjs';
import { lettering, staple, BRASS } from './market.mjs';
import { pits } from './perch.mjs';
import { ledgers, strongbox, armsRack } from './barbican.mjs';
import * as D from './dyeworks.mjs';
import { HILL, TAN, WALLT, TRIMT, NEART, DEEPT, OAKT, OAKTD, OAKTL, TILES, DYE, dyed, runs, soak, hillWall, louvres, deckT, vat, tun, copper, rail, skeins, hideFrame, hideOver, spout, casement, oakDoor, loftHouse, lengths, basket, card, fleshBeam, deadLamps, barkStack } from './dyeworks.mjs';
const { sin, cos, exp, abs, max, min, floor, ceil, round, sqrt, hypot, PI, atan2 } = Math, LS = E.lampstone, FS = E.firestone, box = (cx, cy, r) => [cx - r, cy - r, cx + r, cy + r], mod = (a, b) => ((a % b) + b) % b;

const S0 = { byRing: 1, heads: 1, floor: 'setts', stair: 'timber', under: 'posts', rail: 'timber', plat: 'timber', trim: TRIMT, near: NEART, wall: { ...WALLT, b: 2 }, wood: { oak: OAKT, dark: OAKTD, pale: OAKTL }, calm: 0.45, moon: 0.3, ch: [11, 14], cl: [18, 32] }, OUT = { ...S0, moon: 1, stair: 'stone', under: 'wall', rail: 'stone' };
const air = (B, o = {}) => ({ moths: B.P.lights.filter((l) => l.lamp === 1).slice(0, 4).map((l) => [l.x, l.y]), ...o });
const lamp = (K, x, y0, y, o = {}) => { if (y0 != null) chain(K, x, y0, y - 4); lantern(K, x, y, { free: 1, r: o.r ?? 134, k: o.k ?? 1.2 }); };
// a lantern on an iron arm out of a wall
const armLamp = (K, x, y, d = 1, o = {}) => { K.timber(x, y - 9, x + d * 22, y - 9, 3, M.iron, { sq: 1, z: 13, wob: 0, rough: 0 }); K.timber(x, y + 3, x + d * 14, y - 8, 2.4, M.iron, { z: 12, wob: 0, rough: 0 }); K.slab(quad(x - 3, y - 14, 6, 22), M.iron, { z: 11, bev: 1.4 }); lantern(K, x + d * 20, y, { free: 1, r: o.r ?? 118, k: o.k ?? 1.15 }); };
const hole = (cx, foot, w, h, p = 0.5) => ({ cx, foot, w, h, p, G: arch(cx, foot, w, h, p) }), solidIn = (L) => (x, y) => !L.some((q) => q.G(x, y));
function frame(K, q, o = {}) { const z = o.z ?? -2; ring(K, q.cx, q.foot, q.w, q.h, q.p, 0, 9, z, 13, TRIMT); if (o.outer !== false) ring(K, q.cx, q.foot, q.w, q.h, q.p, 9, 13, z - 4, 15, TRIMT); if (o.sill !== false) K.slab(quad(q.cx - q.w / 2 - 12, q.foot, q.w + 24, 8), TRIMT, { z: z + 7, bev: 2, h: 3 }); }
// the dark a hole goes back into: coursed stone, further off
function dark(K, q, z = -40, mt = { ...DEEPT, b: 1 }) { const B = [q.cx - q.w / 2 - 1, q.foot - q.h - 1, q.cx + q.w / 2 + 1, q.foot]; K.erase(q.G, B); K.stones(q.G, B.map(round), mt, { ch: [10, 13], cl: [17, 30], z, seed: round(q.cx + q.foot), tone: 0.9, calm: 0.5, gone: 0 }); K.tint((a, b, zz) => (zz < z + 14 && q.G(a, b) ? -0.8 * clamp(1 - (b - q.foot + q.h) / (q.h * 0.55)) - (a < q.cx - q.w / 2 + 8 ? 0.6 : 0) : 0)); }
// a low wall at the edge of the hill, capped; between it and the sky there is nothing
function parapet(K, x0, x1, f, h = 40, o = {}) { hillWall(K, x0, x1, f - h, f, { z: -20, mt: { ...WALLT, b: 1.9 }, seed: round(x0), ...o }); K.slab(quad(x0 - 3, f - h - 6, x1 - x0 + 6, 8), TRIMT, { z: -12, bev: 2.2, h: 3.2, t: (a) => (mod(round(a - x0), 41) < 1 ? -1.6 : -0.6) }); }
// quoins up an edge of masonry on the back wall
const quoin = (K, x, y0, y1, d, z = -6) => { for (let y = y1, k = 0; y > y0 + 4; k++) { const L = k % 2 ? 12 : 20; K.slab(quad(d > 0 ? x : x - L, y - 14, L, 13.4), TRIMT, { z, bev: 2, h: 3, t: (hash(k, x) - 0.5) * 0.9 - 0.4 }); y -= 14; } };
// a carved board
function board(K, cx, y, w, h, word, o = {}) { const x0 = round(cx - w / 2), z = o.z ?? 4; K.slab(quad(x0, y, w, h), OAKTL, { z, bev: 1.8, h: 2.4, uv: (a, b) => [a, b] }); if (o.hang) for (const s of [-1, 1]) chain(K, cx + s * (w / 2 - 8), o.hang, y); lettering(K, word, round(cx - word.length * 3), round(y + h / 2) - (o.face === 'title' ? 7 : 3), LS[7], TAN[0], o.face || 'plain'); }
// the hill's face under a terrace, where the vats over it have been emptied for a hundred years. L: [[x, w, L, dye], ...] down from y
const stained = (B, y, L) => (B.more ||= []).push((T) => { for (const [x, w, l, k] of L) runs(T, x, x + w, y + 3, l, k, { z: 99, seed: x }); });

// ================================================================ Skein Lane
function skeinLane(r) {
  const f = 368, g = 320, B = new Mason(r, OUT), K = B.K, P = B.P; armLamp(K, 292, 262, 1); armLamp(K, 700, 220, -1); armLamp(K, 1086, 220, 1); armLamp(K, 1598, 200, -1, { r: 130 });
  parapet(K, 16, 608, f, 44); parapet(K, 608, 1232, g, 40); parapet(K, 1232, 1904, f, 44);
  const a = loftHouse(K, 40, f, 240, { g: 116, l: 82, rise: 50, chim: 196, n: 6, bays: [1, 4], arch: [[70, 66, 84]], door: [178, 34, 72], win: [[122, 15, 22, 1, -10]], hang: ['weld', 'raw', 'madder', 'woad'] }); { const q = a.holes[0]; dark(K, { ...q, foot: f }, -44); vat(K, 98, f - 34, 26, 34, 'woad', { z: -34 }); vat(K, 134, f - 20, 24, 20, 'weld', { z: -30 }); }
  const b = loftHouse(K, 712, g, 362, { g: 104, l: 74, roof: 'gable', rise: 108, n: 8, bays: [1, 2, 5, 6], arch: [[70, 74, 78], [182, 74, 78], [294, 74, 78]], loft: 1 }); for (const [i, k, k2] of [[0, 'madder', 'weld'], [1, 'woad', 'madder'], [2, 'weld', 'woad']]) { const q = b.holes[i]; dark(K, { ...q, foot: g }, -44); vat(K, q.cx - 14, g - 36, 24, 36, k2, { z: -40 }); vat(K, q.cx + 10, g - 18, 28, 18, k, { z: -34 }); }
  const c = loftHouse(K, 1622, f, 250, { g: 98, l: 88, rise: 52, chim: 60, n: 6, bays: [0, 2, 3], door: [206, 34, 72], win: [[60, 15, 22, 0, 6], [130, 15, 22, 1, 6]] });
  const L1 = lengths(K, P, a.x1 - 2, 206, b.x0 + 4, 176, 24, [['madder', 26, 88], ['weld', 24, 70], null, ['woad', 30, 96, 'raw'], ['raw', 24, 74, 'madder'], ['crimson', 24, 66], null, ['weld', 26, 92, 'green'], ['woad', 24, 68]], { seed: 3 }), L2 = lengths(K, P, b.x1 - 4, 168, c.x0 + 4, 194, 26, [['green', 24, 70], ['madder', 30, 100, 'weld'], null, ['raw', 26, 76, 'woad'], ['woad', 24, 92], ['weld', 26, 66], ['crimson', 26, 84, 'raw'], null, ['madder', 24, 72]], { seed: 8 });
  skeins(K, 1262, 1372, f - 64, ['madder', 'madder', 'weld', 'weld', 'woad', 'raw'], { h: 34 }); for (const x of [1264, 1370]) K.timber(x, f, x, f - 70, 6, OAKT, { sq: 1, z: 4, wob: 0.3 }); tun(K, 470, f, 46, 34, 'madder', { paddle: 9 }); tun(K, 524, f, 38, 30, 'raw'); basket(K, 336, f, 'madder'); tun(K, 1500, f, 44, 33, 'woad', { paddle: -8 }); basket(K, 660, g, 'weld'); basket(K, 1106, g, 'woad'); basket(K, 1132, g, 'woad', { h: 13 });
  stained(B, g, [[640, 34, 34, 'madder'], [742, 60, 46, 'woad'], [860, 44, 38, 'weld'], [968, 70, 46, 'madder'], [1120, 40, 40, 'woad']]); pits(B); B.back(); L1(); L2(); cart(P, 1180, f - 48, { w: 1 }); B.masonry();
  return B.done({ air: air(B, { smoke: [a.chim, c.chim], doves: undefined }) });
}
// ================================================================ the currier's shop, the Watch's now
function curriers(r) {
  const f = 368, t = 32, B = new Mason(r, S0), K = B.K, P = B.P; lamp(K, 250, t + 20, 118, { r: 120 }); lamp(K, 452, t + 20, 150, { r: 140, k: 1.3 }); lamp(K, 70, t + 20, 208, { r: 110 }); const q = hole(540, 232, 74, 96, 0.4);
  hillWall(K, 0, 640, 0, f, {}); soak(K, 300, 624, f, 26, 'madder'); casement(K, 540, 196, 46, 66, { z: -8 }); deckT(K, 16, 624, t, [320, [604, f]], f);
  // the Watch's end: arms, a row of lanterns, the watch bill; the currier's: hides on the rail, one in the frame, his table and his oil
  armsRack(K, 32, f, 6, -4, 104); deadLamps(K, 126, 216, 262, 4); rail(K, 356, 596, 226, [['tan', 48, 66], ['madder', 44, 58], ['weld', 46, 70], ['tan', 42, 56]], { y0: t + 20 }); hideFrame(K, 402, f, 74, 92, 'tan', { z: -6 }); table(K, 466, f, 70, 32); K.slab(quad(474, f - 38, 40, 6), D.OAKTL, { z: 12, bev: 1.4 }); hideOver(K, 512, f - 34, 22, 26, 'crimson', { z: 14 }); cask(K, 566, f, 24, 30, { z: 4 }); cask(K, 590, f, 22, 28, { z: 5 }); card(K, 452, 246, 5, 2);
  B.dusk(16, 624, t, t + 60, 0.7); pits(B); B.back(); stool(P, 440, f); B.masonry(); return B.done({ air: air(B) });
}
// ================================================================ the Great Steps
function greatSteps(r) {
  const W = 1280, f = 368, g = 560, h = 768, B = new Mason(r, { ...OUT, under: 'none' }), K = B.K, P = B.P; armLamp(K, 354, 470, 1); armLamp(K, 872, 254, -1, { r: 130 }); lamp(K, 700, 622, 672, { r: 130 }); lamp(K, 960, 622, 668, { r: 130 }); armLamp(K, 60, 664, 1);
  parapet(K, 608, W, f, 42);
  const a = loftHouse(K, 884, f, 330, { g: 112, l: 84, rise: 54, n: 7, chim: 290, bays: [1, 3, 5], arch: [[66, 70, 82]], door: [170, 34, 72], win: [[120, 15, 22, 0, 0], [250, 15, 22, 1, 0]] }); dark(K, { ...a.holes[0], foot: f }, -44); vat(K, 940, f - 26, 26, 26, 'weld', { z: -36 });
  const b = loftHouse(K, 70, g, 270, { g: 104, l: 80, roof: 'gable', rise: 92, n: 6, bays: [1, 4], arch: [[78, 78, 80]], door: [204, 34, 72], loft: 1 }); dark(K, { ...b.holes[0], foot: g }, -44); vat(K, 132, g - 36, 24, 36, 'madder', { z: -40 }); vat(K, 162, g - 18, 26, 18, 'woad', { z: -34 }); parapet(K, 16, 70, g, 40); parapet(K, 340, 448, g, 40);
  // the hill's face behind the lower flight: arches that hold it up, the dye let out of them
  hillWall(K, 16, 608, g + 16, h, { mt: { ...WALLT, b: 2.1 } }); hillWall(K, 448, 608, g - 60, g + 16, { mt: { ...WALLT, b: 2.1 }, seed: 9 }); K.slab(quad(444, g - 66, 166, 8), TRIMT, { z: -8, bev: 2.2, h: 3 }); const Q = [hole(96, h, 96, 120), hole(520, h, 116, 150)]; for (const q of Q) { dark(K, q); frame(K, q, { sill: false }); } vat(K, 74, h - 30, 24, 30, 'raw', { z: -30 }); vat(K, 118, h - 22, 24, 22, 'madder', { z: -26 });
  const s1 = spout(K, 300, 640, 'madder', 110, { z: -8 }), s2 = spout(K, 372, 640, 'weld', 110, { z: -8 }); K.slab(quad(262, h - 9, 150, 9), TRIMT, { z: -4, bev: 2.2, h: 3 });
  // the store in the hill: vault on vault, what is waiting to be dyed and what has been
  hillWall(K, 608, 1136, 608, h, { mt: { ...WALLT, b: 1.8 }, seed: 4 }); for (const x of [612, 790, 968, 1132]) pier(K, x, 640, h, 20, { mt: NEART, cap: 0, base: 0, z: -4 }); for (const [x0, x1] of [[622, 780], [800, 958], [978, 1126]]) vault(K, x0, x1, 664, 626, 610, { mt: WALLT, trim: TRIMT, rib: 8 });
  tun(K, 660, h, 54, 46, 'madder'); tun(K, 720, h, 50, 42, null); for (const [x, y, k] of [[836, h, 'madder'], [864, h, 'weld'], [892, h, 'woad'], [850, h - 17, 'weld'], [878, h - 17, 'madder']]) basket(K, x, y, k); rail(K, 806, 950, 684, [['madder', 30, 40, 1], ['weld', 28, 44, 1], ['woad', 30, 38, 1]], { y0: null }); for (const x of [806, 950]) staple(K, x, 684);
  const L1 = lengths(K, P, 300, 372, 608, 300, 20, [['woad', 26, 78, 'raw'], ['madder', 28, 92], null, ['weld', 26, 70], ['crimson', 24, 82], ['raw', 26, 64, 'woad']], { seed: 5 }), L2 = lengths(K, P, 16, 150, 706, 224, 40, [['weld', 26, 84], null, ['woad', 30, 104], ['madder', 26, 80, 'weld'], ['raw', 26, 72], null, ['green', 24, 88], ['woad', 26, 70, 'raw'], ['madder', 30, 98], null, ['weld', 24, 66]], { seed: 11 }); K.timber(706, f, 706, 214, 9, OAKT, { sq: 1, z: -2, wob: 0.4 }); K.slab(quad(698, f - 10, 16, 10), TRIMT, { z: 4, bev: 2, h: 3 });
  tun(K, 420, g, 40, 30, 'woad', { paddle: 8 }); basket(K, 48, g, 'madder'); tun(K, 1240, f, 44, 34, 'crimson', { paddle: -8 });
  stained(B, f, [[640, 50, 120, 'woad'], [760, 36, 90, 'weld'], [900, 70, 150, 'madder'], [1040, 40, 80, 'woad'], [1150, 60, 110, 'weld']]); stained(B, g, [[60, 40, 30, 'madder'], [200, 60, 34, 'woad'], [330, 40, 30, 'weld']]); pits(B); B.back(); L1(); L2(); B.masonry();
  return B.done({ air: air(B, { smoke: [a.chim], falls: [[...s1, h - 8, 7, 'madder'], [...s2, h - 8, 7, 'weld']], mist: [[230, 460, h - 14, 0.35]] }) });
}
// ================================================================ the drying lofts
function dryingLofts(r) {
  const W = 1280, f = 368, t = 32, B = new Mason(r, { ...S0, floor: 'boards' }), K = B.K, P = B.P, X = [16, 176, 336, 496, 656, 816, 976, 1136, 1264], y0 = 92, y1 = 296; for (const [x, y] of [[258, 122], [256, 254], [578, 150], [900, 128], [1186, 150]]) lamp(K, x, x === 256 ? 222 : t + 20, y, { r: 126 });
  // slats from the sill to the plate, the night through them; over them the roof's own dark
  hillWall(K, 0, W, y1, f, { mt: { ...WALLT, b: 2.1 } }); K.slab(quad(0, y1 - 4, W, 8), OAKTL, { z: 0, bev: 2, h: 3, uv: (a, b) => [a, b] }); for (let i = 0; i < X.length - 1; i++) louvres(K, X[i], X[i + 1], y0, y1 - 4, { open: 1, z: -12, pitch: 8, posts: [(X[i] + X[i + 1]) / 2], seed: i * 7, w: 6 }); K.field([0, 0, W, y0], inRect(0, 0, W, y0), (x, y) => -14 + mod(y, 11) * 0.3, OAKTD, { uv: (x, y) => [x + floor(y / 11) * 71, y], t: (x, y) => (mod(y, 11) < 1 ? -1.4 : 0) + (hash(floor(y / 11), floor((x + floor(y / 11) * 37) / 88)) - 0.5) * 1.1 });
  K.timber(0, y0 - 2, W, y0 - 2, 12, OAKT, { sq: 1, z: 3, wob: 0.3, rough: 0.03 }); deckT(K, 16, 1264, t, X.slice(1, -1).map((x) => [x, B.floorUnder(x, 100)]), f, { w: 12 });
  // the poles: rank on rank of what is drying
  rail(K, 32, 168, 112, [['tan', 50, 70], ['pale', 54, 76]], { y0: t + 20 }); rail(K, 344, 488, 112, [['madder', 46, 72], ['tan', 50, 66], ['weld', 0, 0]].slice(0, 2), { y0: t + 20 }); rail(K, 664, 808, 120, [['weld', 48, 78], ['madder', 50, 72]], { y0: t + 20 }); rail(K, 984, 1128, 112, [['tan', 48, 74], ['woad', 50, 80]], { y0: t + 20 }); rail(K, 1144, 1256, 214, [['madder', 44, 70], ['tan', 40, 62]], { y0: t + 20, z: 6 }); rail(K, 824, 968, 206, [['pale', 52, 72], ['tan', 46, 66]], { y0: t + 20, z: 5 });
  skeins(K, 40, 170, 240, ['madder', 'madder', 'weld', 'weld', 'woad', 'woad', 'raw'], { y0: 222, h: 44 }); skeins(K, 344, 480, 240, ['weld', 'crimson', 'crimson', 'raw', 'woad', 'green', 'green'], { y0: 222, h: 44 }); hideFrame(K, 112, f, 78, 90, 'pale', { z: 4 }); hideFrame(K, 560, f, 76, 92, 'tan', { z: 2 }); hideFrame(K, 1050, f, 80, 94, 'madder', { z: 2 }); basket(K, 420, f, 'weld'); basket(K, 448, f, 'madder'); tun(K, 1210, f, 46, 36, null);
  B.dusk(16, 1264, t, t + 56, 0.6); pits(B); B.back(); B.masonry(); return B.done({ air: air(B) });
}

const ROOM = { tanners_2: skeinLane, tanners_3: curriers, tanners_4: greatSteps, tanners_5: dryingLofts };
export const has = (r) => !!ROOM[r.id], paint = (r) => ROOM[r.id](r);
