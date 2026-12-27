// The Drowned Aqueduct (src/areas/aqueduct.js), painted whole, room by room, on the mason out of the water works' own fabric
// (waterwork.mjs): pierced walls of pale arches with the works going on behind them, conduits along the walls, river gods, bronze
// gates and wheels, and deep water that is painted as what is seen through it. Each painter lights its room, lays what stands behind
// him, then the masonry he walks on, and says what is alive in it. The Leviathan's channel is not here (src/bosses).
import { small, chain, IR, OAK, E, F, A, M, Img, hash, clamp, vnoise, lerp, quad, disc, inRect, TILE } from '../mason.mjs';
import { ARMS, BOSSES_2 as B2 } from '../palette.mjs';
import { T as TI } from '../../../src/rooms.js';
import { banner as vBanner, relief } from '../heraldry.mjs';
import { cutFrom, HST, HW, HWD, HN, HT, HTD, HTL, WAX, IRO, litEdges, GIL, GILD, WAL, WALD, WALP, lineBox, mod, box, inBox } from './fabric.mjs';
import { flyer } from './marble.mjs';
import * as C from './cellars.mjs';
import * as L from './labwork.mjs';
import * as W from './waterwork.mjs';
import * as S from '../phobos/shipwork.mjs';
import { statueKnight, stand } from '../panels/_statue.mjs';
import * as LW from './lairstone.mjs';
import * as D from './divework.mjs';
const { sin, cos, abs, max, min, floor, ceil, round, sqrt, hypot, PI, atan2 } = Math;
const more = (B, f) => (B.more ||= []).push(f), cold = (P, x, y, r, k = 1.1, o = {}) => P.lamps.push({ x, y, z: 60, r, k, key: 3, rake: 1, free: 1, ...o });
const fin = (B, air = {}, o = {}) => { const { P } = B, r = B.r; B.back(); (o.after || (() => {}))(P.back); B.masonry(); litEdges(P, r); W.drown(P, r); return B.done({ air, ...o.done }); };
const stairs = (B, o = {}) => { for (const q of B.flights) { const k = q.x + ',' + q.y; if (o[k] === null || q.n < 6) continue; flyer(B, q, { soft: 1, ...(o[k] || (q.n > 14 ? { from: 96, p: 88 } : q.n > 10 && !q.high ? { at: [84, 150], end: false } : q.high ? { at: [40, 126], dep: 26 } : { at: [70], dep: 26 })) }); } };
// the wall of a hall: great arches on piers at xs, a cornice over them, a row of small arches over that
function works(B, xs, f, o = {}) { const { K } = B, tp = o.top ?? 32, x0 = o.x0 ?? xs[0], x1 = o.x1 ?? xs[xs.length - 1], cy = o.cor ?? tp + 92, Q = W.arcade(K, xs, f, { top: cy + 18, x0, x1, ...o, crown: max(o.crown ?? 0, cy + 13 + (o.vw ?? 14)), cap: cy + 4 });
  if (o.tier) { for (const [a, b, kind, q = {}] of o.tier) { if (typeof kind === 'number') { const U = Array.from({ length: kind + 1 }, (_, i) => a + ((b - a) * i) / kind); W.arcade(K, U, cy, { top: tp, x0: a, x1: b, spring: tp + 46, crown: tp + 16, pw: 22, deep: 9, kerb: 12, vw: 8, vd: 3, vl: 9, z: -2, plinth: 0, back: q.back || (() => 'open') }); } else { W.blocks(K, (x, y) => x >= a && x < b && y >= tp && y < cy, [a, tp, b, cy], { z: -2 }); if (kind === 'conchas') W.conchas(K, a + (q.in ?? 24), b - (q.in ?? 24), tp + 62, q.n ?? 4); if (kind === 'mosaic') { const w = q.w ?? b - a - 40, h = q.h ?? 48; W.mosaic(K, round((a + b - w) / 2), tp + 26, w, h, q.L || [], { z: 0, seed: a, hold: q.hold }); } } } }
  else if (o.upper !== 0) { const p = o.up || 58, n = max(1, round((x1 - x0) / p)), U = Array.from({ length: n + 1 }, (_, i) => x0 + ((x1 - x0) * i) / n); W.arcade(K, U, cy, { top: tp, x0, x1, spring: tp + 46, crown: tp + 16, pw: 22, deep: 9, kerb: o.ukerb ?? 12, vw: 8, vd: 3, vl: 9, z: -2, plinth: 0, back: o.uback || (() => 'open') }); } else W.blocks(K, (x, y) => x >= x0 && x < x1 && y >= tp && y < cy, [x0, tp, x1, cy], { z: -2 });
  let s = x0; for (const [a, b] of [...(o.gap || []), [x1, x1]]) { if (a > s) W.cornice(K, s, a, cy, { z: -1, ret: [s > 16 && !B.K.wide?.has(s), a < B.P.W - 16 && !B.K.wide?.has(a)] }); s = b; } return Q; }
// arches the whole height of a hall, no storey over them
const tall = (B, xs, f, o = {}) => W.arcade(B.K, xs, f, { top: 32, x0: xs[0], x1: xs[xs.length - 1], spring: 158, crown: 78, half: 9, vw: 16, cap: 36, deep: 20, ...o });

// a spout of the god's own: his mask in its roundel on the wall, the water falling from his mouth to y1
const god = (B, air, x, y, s, y1, w = 11, o = {}) => { const { K } = B, z = o.z ?? -10; if (o.plate !== 0) W.roundel(K, x, y + s * 0.35, s * 1.42, z - 8); const [mx, my] = W.godFace(K, x, y, s, { z, ...o }); if (y1) (air.falls ||= []).push([mx, my, y1, w, 'spring']); };
const vees = (B, L) => { (B.vees ||= []).push(...L); };
// the great blood banner of the house, hung before a wall: [middle, head, breadth, length]
const hang = (P, L) => { for (const [cx, y, w, len, o] of L || []) { const h = len + 14, I = new Img(w + 30, h + 16); vBanner(I, { w, len, livery: 'red', ...o }); P.back.blit(I, cx - (I.w >> 1), y); } };
const moths = (air, L) => { (air.moths ||= []).push(...L.map(([x, y]) => [x, y + 14])); };
const lamps = (B, air, L) => { for (const [x, y, o] of L) C.lamp(B, x, y, o || {}); moths(air, L); };

// a drain cut through a deck where a fall goes down through it: a slot in its face behind bars, the water on its way between them
const drainDeck = (T, x0, x1, y, h) => T.after.push((I) => { const B2 = E.bronze, Q = [E.water[0], E.water[1], F.slate[2]]; for (let x = x0; x < x1; x++) for (let b = y + 6; b < y + h; b++) { const u = mod(x - x0, 11), e = min(x - x0, x1 - 1 - x, b - y - 6); if (!I.a(x, b)) continue; if (e < 2) { I.px(x, b, e ? B2[2] : B2[3]); continue; } if (u < 4) { I.px(x, b, B2[u === 0 ? 0 : u === 3 ? 0 : u === 2 ? 2 : 1]); continue; } const n = vnoise(x / 1.8, b / 26, 4) - (e < 6 ? 0.25 : 0); I.px(x, b, n > 0.74 ? E.ice[4] : n > 0.5 ? E.ice[3] : n > 0.3 ? E.ice[2] : Q[1]); } W.foam(I, x0 + 6, x1 - 6, y + 1, { seed: 4, h: 1.2 }); });
// what the engine stands on: iron gone green, its light one long line down it whatever lamp is by
const PILL = { R: [E.leaf[0], E.leaf[1], E.verdigris[0], E.verdigris[1], E.verdigris[2], ARMS.jade[3]], b: 2, amp: 3.4, tex: 'none' };
// a wayring's closet: nothing stands behind him on the ring but the bare back of one wide arch. Of the three, one is where the mains
// come through, one is the boat-keeper's, one has a weir to either side
function ringRoom(r, o) { const B = W.mason(r), { K, P } = B, f = 368, air = { motes: [[40, 600, 60, 340, 10]], drips: [[o.low ? 120 : 520, 124, 366]] }, plain = !o.weir; cold(P, 320, 210, 270, 1.35);
  works(B, [16, 152, 488, 624], f, { spring: 230, pw: [30, 44, 44, 30], half: 9, vw: 17, tier: o.weir ? [[16, 152, 2], [152, 488, 5], [488, 624, 2]] : o.low ? [[16, 152, 'plain'], [152, 488, 'conchas', { n: 6 }], [488, 624, 'plain']] : [[16, 624, 'plain']], back: (i) => (i === 1 || plain ? 'wall' : 'open') });
  if (o.weir) for (const x of [84, 556]) { C.drain(K, x, 226, 17, -8, {}); (air.falls ||= []).push([x, 239, 340, 20, 'spring', 2]); }
  else if (o.low) { for (const x of [236, 404]) C.drain(K, x, 214, 17, -13, {}); S.boat(K, 500, 612, f - 34, 21, { z: 6, mt: { ...WAL, tex: 'wood', b: 2.6 } }); S.cradle(K, 500, 612, f - 12, f, 4); S.oar(K, 66, f, 10, 104, -6); S.oar(K, 78, f, 7, 98, -4); S.net(K, 84, 124, 236, 58, { z: -2 }); S.coil(K, 108, f, 13, 3); K.timber(40, 236, 128, 236, 4, WAL, { sq: 1, z: -6, wob: 0.2 }); }
  else { W.conduit(K, 16, 624, 64, { z: 4, p: 80, leaks: [[196, 30, 26], [470, 24, 22]] }); for (const x of [236, 404]) W.mosaic(K, x - 22, 188, 44, 32, [['fish', 8, 8, x > 320 ? 1 : 0]], { z: -16, seed: x }); W.main(K, [[70, 212], [70, 366]], 11, -2, { p: 70, into: [0] }); W.main(K, [[104, 250], [104, 366]], 7, -4, { p: 60, into: [0] }); W.hand(K, 70, 292, 17, 20, { n: 6 }); L.gauge(K, 104, 236, 9, 0.7, { z: 8 }); W.main(K, [[556, 206], [556, 366]], 13, -2, { p: 64, into: [0] }); W.hand(K, 556, 278, 21, 24, { n: 6, a: 0.1 }); L.gauge(K, 590, 250, 9, 0.35, { z: 2 }); W.turnX(K, 562, 584, 250, 5, W.BRONZE, -4, 0); air.steam = [[104, 224, 8]]; }
  lamps(B, air, [[130, 206, { hook: 1 }], [510, 206, { hook: -1 }]]); stairs(B); return fin(B, air); }
// a font's: the alcove has the middle of the wall, water to one side of it, the works beyond on the other. One is a river god's; in the
// other the water comes down a stair of its own
function fontRoom(r, o) { const B = W.mason(r), { K, P } = B, f = 368, s = o.side, air = { motes: [[40, 600, 60, 340, 10]], drips: [[320, 124, 200]] }, gx = s ? 536 : 104; cold(P, gx, 260, 230, 1.35); cold(P, 640 - gx, 250, 190, 0.8);
  works(B, [16, 192, 448, 624], f, { spring: 230, pw: [34, 44, 44, 34], half: 9, tier: s ? [[16, 192, 3], [192, 448, 'mosaic', { w: 180, L: o.L.map((n, i) => [n, [12, 78, 130][i], 13, i === 2 ? 1 : 0]) }], [448, 624, 3]] : [[16, 192, 'conchas', { n: 3, in: 16 }], [192, 448, 'conchas', { n: 5, in: 16 }], [448, 624, 'conchas', { n: 3, in: 16 }]], back: (i) => (i === (s ? 2 : 0) ? (q, n, In, b) => W.blocks(K, In, b, { mt: HWD, z: -30 }) : i === 1 ? 'wall' : 'open') });
  if (s) { god(B, air, gx, 206, 28, 0, 0, { z: -18 }); air.falls = [[gx, 223, 311, 10, 'spring'], [gx - 24, 320, 364, 4, 'spring'], [gx + 24, 320, 364, 4, 'spring']]; W.shell(K, gx, 314, 70, { z: 0, f: f - 7 }); W.course(K, gx - 46, gx + 46, f - 8, 8, { z: 18, mt: HTL }); }
  else { W.weir(K, [[gx - 14, gx + 14, 236], [gx - 25, gx + 25, 278], [gx - 38, gx + 38, 320]], f - 9, air, { z: -30, lime: 0 }); W.concha(K, gx, 226, 26, -26); W.course(K, gx - 30, gx + 30, 226, 5, { z: -10, mt: HTL }); W.parapet(K, gx - 50, gx + 50, f, 8, 4); }
  air.caustics = [[gx - 52, 250, 104, 100, 1]]; lamps(B, air, [[s ? 104 : 536, 196]]); stairs(B); return fin(B, air); }

// a sluice's leaf stove in from behind about (x, y): a ragged hole through its planks, their ends splintered about it, its bands sprung, its chains hanging
function tornGate(K, x, y) { const In = (a, b) => { const u = (a + 0.5 - x) / 47, v = (b + 0.5 - y) / 41, k = floor((a - x + 67) / 15); return u * u + v * v < 0.86 + (hash(k, b < y ? 1 : 2, 5) - 0.5) * 0.62 + 0.1 * sin(a * 0.9 + k); }, bx = [x - 60, y - 58, x + 60, y + 58]; K.erase(In, bx); K.opens.push([In, bx]);
  for (const [a, b, c, d, t] of [[-50, -26, -31, -17, 5], [-47, 12, -26, 5, 4.4], [49, -14, 30, -4, 5], [44, 22, 27, 13, 4], [-24, -43, -19, -25, 5], [6, -46, 3, -29, 4.4], [27, -40, 20, -27, 4]]) K.timber(x + a, y + b, x + c, y + d, t, WAL, { sq: 1, z: 7, wob: 0.6 });
  K.timber(x - 66, y - 33, x - 35, y - 36, 6, W.BRONZE, { sq: 1, z: 9, wob: 0 }); K.timber(x - 35, y - 36, x - 23, y - 47, 5, W.BRONZE, { sq: 1, z: 11, wob: 0 }); K.timber(x + 66, y - 33, x + 40, y - 31, 6, W.BRONZE, { sq: 1, z: 9, wob: 0 }); K.timber(x + 40, y - 31, x + 29, y - 20, 5, W.BRONZE, { sq: 1, z: 11, wob: 0 }); for (const [a, b] of [[-36, 46], [36, 30]]) chain(K, x + a, y - 92, b); }

const ROOM = {
  // ---------------------------------------------------------------- THE LEVIATHAN'S CHANNEL (its fight: src/bosses/aqueduct.js): the great cistern under the city, the river god pouring into it in the middle, a sluice gate as high as a house at either end, and what the last keepers brought to hold the beast with
  aqueduct_3f(r) { const B = W.mason(r, { plat: 'planks' }), { K, P } = B, f = 368, cx = 960, WY = 262, air = { motes: [[60, 1860, 60, 250, 18]], drips: [[430, 60, WY], [724, 60, WY], [1210, 60, WY], [1500, 60, WY]] };
    cold(P, cx, 190, 300, 0.62); cold(P, 528, 180, 260, 1); cold(P, 1392, 180, 260, 1); cold(P, 90, 200, 160, 0.8); cold(P, 1830, 200, 160, 0.8);
    tall(B, [16, 240, 432, 624, 816, 1104, 1296, 1488, 1680, 1904], f, { spring: 150, pw: [36, 38, 38, 38, 46, 46, 38, 38, 38, 36], back: (i) => (i === 0 || i === 8 ? 'open' : i === 2 || i === 6 ? 'open' : 'wall') });
    god(B, air, cx, 132, 60, WY, 26, { b: 2.5 }); W.weir(K, [[cx - 34, cx + 34, 226], [cx - 54, cx + 54, 246]], WY, air, { z: -8, lime: 0 }); for (const q of air.falls) q[4] = 'deep'; K.after.push((I) => { for (let b = 210; b < WY + 4; b++) for (let a = cx - 76; a < cx + 76; a++) { const i = W.SPR.lastIndexOf(I.get(a, b)); if (i > 2) I.px(a, b, W.SPR[i - 1]); } });   // (a step darker than any other fall in the works: what it spits is seen against it)
    for (const x of [336, 1584]) W.sluice(K, x, f, 134, 226, { z: 0, head: 116, jw: 22 });
    tornGate(K, 336, 214);   // the leaf at the west end is stove in: it is the iron of that gate it wears for a jaw
    for (const x of [720, 1200]) W.mosaic(K, x - 58, 186, 116, 60, x < 960 ? [['ship', 12, 10], ['octopus', 70, 20]] : [['octopus', 14, 20], ['ship', 72, 10, 1]], { z: 0, seed: x, hold: 0.72 }); K.after.push((I) => { const T = W.TESS, D = [[E.marble[7], E.marble[4]], [E.marble[6], E.marble[3]], [E.marble[5], E.marble[2]], [T.r, E.carpet[1]], [T.G, T.g], [T.g, T.o], [T.B, T.b]]; for (const x of [720, 1200]) for (let b = 186; b < 246; b++) for (let a = x - 58; a < x + 58; a++) { const c = I.get(a, b), q = D.find((v) => v[0] === c); if (q) I.px(a, b, q[1]); } });   // (old glass, gone dull: nothing on this wall is to be brighter than what comes out of the water)
    for (const [x, s] of [[528, 1], [1392, -1]]) { K.timber(x - 90, 177, x + 90, 177, 15, WAL, { sq: 1, z: 2, wob: 0, rough: 0 }); for (const e of [-1, 1]) { K.slab([[x + e * 78 - 9, 185], [x + e * 78 + 9, 185], [x + e * 82 + 5, 200], [x + e * 82 - 5, 200]], HT, { z: 6, bev: 2.4, h: 4 }); } W.drum(K, x - 26, x + 26, 170, 15, { z: 6, wheel: 24 }); chain(K, x, 184, WY + 6, { z: 4 }); }
    LW.whaleRibs(K, 470, 590, 226, f, 5, 1); LW.whaleRibs(K, 1330, 1450, 226, f, 5, -1);
    lamps(B, air, [[192, 150], [1728, 150], [624, 120], [1296, 120], [816, 150], [1104, 150]]);
    return fin(B, air); },
  // ---------------------------------------------------------------- the Header Tank: the river god lets the water in
  aqueduct_2x(r) { const B = W.mason(r), { K, P } = B, f = 368, air = { drips: [[392, 124, 366], [540, 124, 366]], motes: [[40, 600, 90, 330, 10]] };
    cold(P, 464, 330, 230, 1.35); cold(P, 110, 250, 170, 0.8);
    works(B, [16, 208, 372, 556, 640], f, { x1: 624, spring: 236, half: 9, tier: [[16, 208, 3], [208, 372, 3], [372, 556, 'mosaic', { w: 148, L: [['dolphin', 6, 14], ['ship', 54, 10], ['dolphin', 98, 14, 1]] }], [556, 624, 1]], back: (i) => (i === 2 ? (q, n, In, b) => { W.blocks(K, In, b, { mt: HWD, z: -30 }); } : 'open') });
    god(B, air, 464, 212, 34, 374, 13, { z: -18 }); W.tide(K, 412, 516, 330, f); air.caustics = [[412, 300, 104, 66, 2], [412, 256, 104, 44, 1]];
    lamps(B, air, [[290, 190]]); more(B, (T) => { C.moss(T, 390, 540, f, 9, 3); });
    return fin(B, air); },

  // ---------------------------------------------------------------- the Distributing Basin: the fountain wall, the basin, the cellar under it
  aqueduct_2y(r) { const B = W.mason(r), { K, P } = B, f = 368, g = 768, air = { drips: [[300, 498, 766], [560, 402, 766]], motes: [[40, 1200, 60, 340, 16], [500, 960, 430, 740, 8]] };
    cold(P, 704, 300, 300, 1.35); cold(P, 288, 330, 230, 1.1); cold(P, 216, 720, 230, 1.2, { in: [400, 800] });
    works(B, [16, 176, 336, 480, 608, 800, 928, 1088, 1264], f, { spring: 236, half: 9, pw: [44, 40, 40, 40, 44, 44, 40, 40, 44], x1: 1264, tier: [[16, 176, 3], [176, 336, 3], [336, 480, 2], [480, 608, 2], [608, 800, 'mosaic', { w: 152, L: [['octopus', 8, 11], ['trident', 42, 11], ['ship', 57, 11], ['trident', 100, 11], ['octopus', 116, 11, 1]] }], [800, 928, 2], [928, 1088, 3], [1088, 1264, 3]], back: (i) => (i === 3 ? (q, n, In, b) => W.blocks(K, In, b, { mt: HWD, z: -30 }) : i === 7 ? 'wall' : 'open') });
    god(B, air, 704, 206, 40, 306, 17, { z: -16 }); for (const [x, y, w] of [[704, 312, 60], [704, 344, 112]]) W.shell(K, x, y, w, { z: 2 }); W.course(K, 628, 780, f - 11, 11, { z: 22, mt: HTL }); air.falls.push([680, 318, 340, 5, 'spring'], [728, 318, 340, 5, 'spring'], [656, 350, 364, 5, 'spring'], [752, 350, 364, 5, 'spring'], [704, 350, 364, 7, 'spring']); air.caustics = [[628, 252, 152, 104, 2], [140, 260, 296, 100, 1], [40, 650, 330, 110, 2]];
    // below: the outfall
    W.blocks(K, (x, y) => x >= 1008 && x < 1264 && y >= f && y < 420, [1008, f, 1264, 420], { z: -4 }); W.arcade(K, [16, 208, 400, 592, 784, 976, 1264], g, { top: 400, spring: 640, crown: 548, back: (i) => (i === 0 || i === 1 || i === 3 ? (q, n, In, b) => W.blocks(K, In, b, { mt: HWD, z: -30 }) : 'open'), half: 0 }); W.cornice(K, 16, 1264, 470, { z: -1 });
    for (const x of [112, 304]) { C.drain(K, x, 640, 30, -10, {}); air.falls.push([x, 664, 773, 26, 'spring']); W.lime(K, x, 676, 30, 24, { z: -4 }); } W.tide(K, 40, 376, 716, g);
    W.main(K, [[640, 400], [640, 566], [900, 566], [900, 400]], 10, 4); W.hand(K, 770, 566, 15, 24); W.main(K, [[1120, 402], [1120, 760]], 8, 2, { off: 60 }); W.turnY(K, 700, 540, 560, 5, W.BRONZE, 12, 0); L.gauge(K, 700, 536, 9, 0.7, { z: 22 });
    lamps(B, air, [[96, 200], [420, 160], [1008, 190], [528, 560], [830, 640]]);
    stairs(B); return fin(B, air, { after: () => hang(P, [[256, 60, 40, 92], [1008, 60, 40, 92]].slice(0, 0)) }); },

  // ---------------------------------------------------------------- the Settling Tank: three falls and a still tank
  aqueduct_30(r) { const B = W.mason(r), { K, P } = B, f = 368, air = { drips: [[140, 124, 366], [520, 124, 318]], motes: [[40, 600, 90, 330, 9]], mist: [[150, 460, 356, 0.6]] };
    cold(P, 290, 260, 260, 1.4); cold(P, 560, 270, 130, 0.7);
    works(B, [16, 136, 444, 624], f, { spring: 230, crown: 146, pw: [30, 40, 40, 30], tier: [[16, 136, 2], [136, 444, 'mosaic', { w: 214, L: [['fish', 10, 16], ['fish', 42, 24], ['dolphin', 78, 12], ['crab', 130, 14], ['fish', 164, 14, 1], ['fish', 184, 28, 1]] }], [444, 624, 3]], back: (i) => (i === 1 ? 'dark' : 'open') });
    W.weir(K, [[250, 330, 196], [216, 364, 250], [182, 398, 304]], 346, air, { z: -30 }); W.parapet(K, 160, 420, f, 20, 2); air.caustics = [[160, 170, 260, 170, 1]];
    W.gaugeBoard(K, 444, 262, 352, 16); lamps(B, air, [[76, 170], [536, 190]]); return fin(B, air); },

  // ---------------------------------------------------------------- the Sluice Gallery: the great sluice, shut across its pit
  aqueduct_31(r) { const B = W.mason(r), { K, P } = B, f = 368, F = 320, air = { drips: [[600, 124, 366], [900, 124, 366]], motes: [[60, 1220, 80, 300, 16]] };
    cold(P, 752, 300, 300, 1.2); cold(P, 1104, 300, 190, 1);
    works(B, [16, 176, 336, 496, 640, 864, 1008, 1200, 1264], f, { spring: 214, pw: [40, 40, 40, 44, 52, 52, 44, 40, 30], half: 8, skip: [4], gap: [[622, 882]], tier: [[16, 176, 3], [176, 336, 3], [336, 496, 3], [496, 640, 2], [640, 864, 'plain'], [864, 1008, 2], [1008, 1200, 3], [1200, 1264, 1]], back: (i) => (i === 4 ? 'dark' : i === 6 ? (q, n, In, b) => W.blocks(K, In, b, { mt: HWD, z: -30 }) : 'open') });
    W.sluice(K, 752, f, 172, 214, { z: 0, head: 118, jw: 26 }); for (const [x, y, w] of [[668, 216, 4], [837, 178, 5], [712, 352, 3]]) (air.falls ||= []).push([x, y, f, w, 'spring']); god(B, air, 1104, 212, 24, 326, 11, { z: -18 }); air.caustics = [[1034, 230, 140, 88, 2]];
    lamps(B, air, [[96, 150], [400, 160], [560, 170], [944, 170], [1232, 160]]);
    stairs(B); return fin(B, air); },

  // ---------------------------------------------------------------- the Channel Head: where the arcade's water is let in
  aqueduct_32(r) { const B = W.mason(r), { K, P } = B, f = 368, air = { drips: [[250, 124, 366], [700, 124, 270]], motes: [[60, 1220, 80, 330, 14]] }; B.ledges['47,17'] = 'timber';
    cold(P, 448, 310, 260, 1.3); cold(P, 976, 310, 210, 1.1);
    works(B, [16, 160, 304, 592, 736], f, { spring: 230, crown: 146, pw: [40, 40, 48, 48, 40], half: 9, tier: [[16, 160, 3], [160, 304, 3], [304, 592, 'mosaic', { w: 196, L: [['fish', 10, 18], ['trident', 44, 11], ['octopus', 66, 11], ['ship', 104, 11], ['trident', 150, 11], ['fish', 164, 18, 1]] }], [592, 736, 3]], back: (i) => (i === 2 ? 'dark' : 'open') }); tall(B, [736, 880, 1072, 1264], f, { pw: [40, 48, 48, 40], back: (i) => (i === 1 ? (q, n, In, b) => W.blocks(K, In, b, { mt: HWD, z: -30 }) : 'open') });
    // the tunnel mouth, its lip, and the broad fall off it
    W.weir(K, [[392, 504, 262]], 374, air, { z: -26, part: 0.24 }); for (const s of [-1, 1]) W.main(K, [[448 + s * 88, 214], [448 + s * 88, 384]], 7, -4, { into: [0] }); god(B, air, 976, 182, 34, 374, 13, { z: -18 }); air.caustics = [[340, 180, 216, 180, 2], [906, 250, 140, 110, 2]];
    W.windlass(K, 836, 272, 50, { z: 10 }); lamps(B, air, [[96, 190], [664, 196], [1168, 190]]);
    stairs(B); return fin(B, air); },

  // ---------------------------------------------------------------- the West Inlet: the first culvert, grated
  aqueduct_35(r) { const B = W.mason(r), { K, P } = B, f = 368, air = { drips: [[250, 34, 366], [430, 34, 366]], motes: [[180, 600, 90, 330, 9]], mist: [[230, 470, 352, 0.7]] };
    cold(P, 352, 290, 250, 1.4);
    const q = C.bow(256, 448, 214, 118); W.blocks(K, (x, y) => x >= 16 && x < 624 && y >= 32 && y < f && q.at(x, y)[0] > (y >= q.sp ? -1 : 8), [16, 32, 624, f], { z: -4 }); const q2 = W.reveal(K, q, 22, f, { z: -5 }), In = (x, y) => y < f && q2.at(x, y)[0] < 0, bx = [q2.a - 1, q2.cr - 1, q2.b + 1, f - 1]; K.erase(In, bx); K.opens.push([In, bx]); W.ring(K, q, { z: -2, w: 22, dw: 7, f });
    W.grate(K, In, bx, -20, { mt: W.GREEND, p: 17 }); W.parapet(K, q2.a, q2.b, f, 18, -14); for (const x of [214, 490]) W.column(K, x, 100, f, 10, 4); W.cornice(K, 160, 624, 80, { z: 0 }); 
    lamps(B, air, [[214, 210, { hook: -1 }], [556, 190]]); W.conduit(K, 500, 624, 232, {}); W.shell(K, 536, 334, 40, { z: 4, f }); (air.falls ||= []).push([536, 254, 331, 6, 'spring'], [521, 340, f, 3, 'spring'], [551, 340, f, 3, 'spring']);
    return fin(B, air); },

  // ---------------------------------------------------------------- the High Arcade: the aqueduct itself, open to the gorge
  aqueduct_2z(r) { const B = W.mason(r, { moon: 0.5 }), { K, P } = B, d = 240, f = 368, air = { drips: [[560, 124, 238], [1500, 124, 238]], motes: [[60, 2500, 40, 230, 26]] };
    cold(P, 300, 60, 420, 0.95); cold(P, 1010, 120, 460, 1.05); cold(P, 1620, 60, 420, 1.1); cold(P, 2200, 80, 420, 1.3);
    const small = (a, b, n) => W.arcade(K, Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n), 112, { top: 32, x0: a, x1: b, spring: 74, crown: 46, pw: 20, deep: 9, kerb: 10, vw: 8, vd: 3, vl: 9, z: -2, plinth: 0 });
    // the lower tier: he walks its deck; the great arches in the middle go down to the shaft's hall
    W.arcade(K, [16, 192], d, { top: 32, x0: 16, x1: 192, spring: 140, crown: 66, pw: [30, 40], kerb: 20 }); small(192, 768, 8); small(1264, 1776, 7); small(768, 1264, 7);
    W.arcade(K, [192, 336, 480, 624, 768], d, { top: 130, x0: 192, x1: 768, spring: 186, crown: 142, pw: [40, 40, 40, 40, 52], kerb: 20, cap: 116 }); W.arcade(K, [1264, 1392, 1520, 1648, 1776], d, { top: 130, x0: 1264, x1: 1776, spring: 186, crown: 142, pw: [52, 40, 40, 40, 44], kerb: 20, cap: 116 });
    W.arcade(K, [768, 1016, 1264], f, { top: 130, x0: 768, x1: 1264, spring: 250, crown: 146, pw: [52, 52, 52], vw: 18, vl: 15, kerb: 26, half: 0 }); W.column(K, 1016, 116, f, 11, 4);
    W.arcade(K, [1776, 1936, 2096, 2288, 2416, 2544], d, { top: 32, x0: 1776, x1: 2544, spring: 140, crown: 62, pw: [44, 40, 40, 40, 40, 30], kerb: 20, half: 8, cap: 36 }); W.cornice(K, 192, 1776, 112, { z: -1 });
    // under the deck: the reservoir's own arches, shut in stone
    for (const [a, b, xs] of [[16, 768, [16, 80, 304, 528, 768]], [1264, 2544, [1264, 1424, 1648, 1872, 2096, 2320, 2544]]]) W.arcade(K, xs, f, { top: 256, x0: a, x1: b, spring: 316, crown: 284, pw: 40, back: () => 'wall', deep: 12, plinth: 0, kerb: 0 });
    // the channel head's overflow, coming down by the grating onto the weir
    more(B, (T) => { C.moss(T, 2060, 2210, 192, 9, 5); C.moss(T, 420, 660, d, 7, 6); C.moss(T, 1400, 1700, d, 9, 7); }); air.falls = [[2084, 32, 192, 13, 'spring'], [2112, 32, 192, 9, 'spring']];
    W.gaugeBoard(K, 1016, 150, 226, 14); lamps(B, air, [[1016, 0]].slice(1));
    stairs(B); return fin(B, air); },

  // ---------------------------------------------------------------- the Overflow Shaft: what the arcade does not carry, falling through three storeys
  aqueduct_34(r) { const B = W.mason(r), { K, P } = B, G = 1168, air = { drips: [[90, 34, 760], [520, 34, 636]], motes: [[40, 600, 60, 620, 14], [40, 600, 700, 1150, 12]], mist: [[170, 480, 1160, 0.8]] };
    cold(P, 330, 150, 330, 1.35); cold(P, 330, 520, 300, 1.2); cold(P, 330, 960, 330, 1.35);
    // the slot it falls in: one tall recess, floor to roof, a round head on it
    const q = C.bow(222, 442, 150, 58), out = (x, y) => (y >= q.sp ? (x < q.a || x >= q.b ? 1 : -1) : q.at(x, y)[0]);
    const xs = (side) => (side ? [442, 624] : [16, 222]), T = [[32, 232, 98], [252, 440, 0], [460, 640, 0], [660, 900, 0], [920, G, 0]];
    T.forEach(([t, b], i) => { for (const s of [0, 1]) { const [x0, x1] = xs(s), open = [1, 0, 1, 0, 1][i] === s ? 'open' : 'wall'; W.arcade(K, [x0, x1], b, { top: t, x0, x1, in: (x, y) => i > 0 || out(x, y) > 6, spring: t + (b - t) * 0.46, crown: t + 24, pw: s ? [70, 40] : [40, 70], back: () => open, deep: 14, kerb: 22, plinth: i === 4 ? 1 : 0 }); if (i < 4) W.cornice(K, x0, x1, b, { z: -1 }); } });
    W.blocks(K, (x, y) => x >= 222 && x < 442 && y >= 32 && y < G && out(x, y) < 0, [222, 32, 442, G], { z: -34, mt: HWD, seed: 9, t: (x, y) => -0.55 * clamp((94 - abs(x - 332)) / 24) }); W.reveal(K, { ...q, sp: q.sp }, 14, G, { z: -5 }); W.ring(K, q, { z: 0, w: 17, dw: 6, f: G, l: 15 });
    K.after.push((I) => { W.sheet(I, 270, 394, 34, G + 4, { seed: 3, part: 0.36, dim: 0.15, rag: 16, long: 74 }); W.sheet(I, 304, 326, 34, 330, { seed: 5, part: 0.3, long: 90 }); W.sheet(I, 344, 356, 34, 820, { seed: 6, part: 0.5, long: 90 }); W.foam(I, 254, 410, G + 2, { seed: 2, h: 1.6 }); });
    air.behind = [[332, 36, 640, 116, 'spring', 1], [332, 660, G, 116, 'spring', 1]]; more(B, (T) => drainDeck(T, 268, 396, 640, 32));
    B.dusk && 0; for (const [x, y, L2] of [[121, 134, 'octopus'], [533, 350, 'trident'], [121, 560, 'ship'], [533, 790, 'crab'], [102, 1050, 'dolphin']]) { const w = L2 === 'trident' ? 36 : L2 === 'dolphin' ? 60 : 68; W.mosaic(K, x - w / 2, y - 26, w, 52, [[L2, L2 === 'trident' ? 12 : L2 === 'dolphin' ? 8 : 16, 12]], { z: -14, seed: x + y }); }
    lamps(B, air, [[540, 560], [86, 688], [560, 1040]]);
    stairs(B); return fin(B, air); },

  // ---------------------------------------------------------------- the Valve House: mains, wheels and gauges, and a slab that has cracked
  aqueduct_33(r) { const B = W.mason(r), { K, P } = B, f = 368, air = { drips: [[214, 236, 366], [330, 190, 300]], motes: [[40, 600, 130, 340, 8]] };
    cold(P, 80, 250, 200, 1.05); cold(P, 570, 250, 200, 1.05);
    W.arcade(K, [16, 152, 500, 624], f, { top: 112, x0: 16, x1: 624, spring: 226, crown: 160, pw: [30, 44, 44, 30], back: (i) => (i === 1 ? 'wall' : 'open'), deep: 16, skip: [1] }); W.course(K, 16, 624, 112, 8, { z: 6, mt: HTL });
    // three mains across the wall and what goes up and down out of them
    W.main(K, [[172, 176], [478, 176]], 15, 4, { p: 88, off: 52, into: [0, 1] }); W.main(K, [[176, 238], [176, 366]], 9, 8, { off: 40 }); W.main(K, [[152, 230], [500, 230]].map(([x, y], i) => [x + (i ? -18 : 14), y]), 10, 2, { p: 66, off: 44, into: [0, 1] }); W.main(K, [[326, 114], [326, 308]], 11, 12, { off: 30, p: 120, into: [1] }); W.main(K, [[454, 114], [454, 366]], 8, 10, { off: 150, p: 80 }); W.main(K, [[248, 178], [248, 366]], 7, 6, { off: 90 });
    W.hand(K, 326, 252, 24, 28, { n: 6 }); W.hand(K, 248, 280, 13, 20, { a: 0.8 }); W.hand(K, 454, 206, 14, 24, { a: 0.1 }); W.hand(K, 176, 300, 14, 24); W.turnY(K, 214, 200, 222, 5, W.BRONZE, 10, 0); L.gauge(K, 214, 204, 11, 0.86, { z: 24 }); L.gauge(K, 392, 176, 13, 0.94, { z: 30 }); W.turnY(K, 414, 236, 256, 5, W.BRONZE, 10, 0); L.gauge(K, 414, 262, 9, 0.3, { z: 16 }); 
    air.steam = [[392, 160, 10], [180, 226, 8]]; lamps(B, air, [[84, 180], [560, 180]]);
    stairs(B); return fin(B, air); },

  // ---------------------------------------------------------------- the Eel Weir: hurdles of withy across a cut, under the shaft's stair
  aqueduct_36(r) { const B = W.mason(r), { K, P } = B, f = 368, air = { drips: [[430, 34, 366], [560, 34, 366]], motes: [[40, 600, 60, 340, 10]], mist: [[380, 580, 360, 0.7]] };
    cold(P, 480, 270, 230, 1.35); cold(P, 90, 180, 170, 0.8);
    W.arcade(K, [16, 180, 344, 612], f, { top: 124, x0: 16, x1: 624, spring: 250, crown: 176, pw: [36, 44, 44, 24], back: (i) => (i === 2 ? (q, n, In, b) => { W.blocks(K, In, b, { mt: HWD, z: -30 }); } : i ? 'open' : 'wall') }); W.blocks(K, (x, y) => x >= 16 && x < 624 && y >= 32 && y < 124, [16, 32, 624, 124], { z: -2 }); W.cornice(K, 16, 624, 124, { z: -1 });
    C.drain(K, 478, 262, 42, -12, {}); air.falls = [[478, 292, 374, 40, 'spring', 2]]; W.tide(K, 366, 600, 322, f);
    // the weir: stakes, and withies woven through them; a gap with a basket trap set in it
    const hurdle = (x0, x1, h) => { const n = round((x1 - x0) / 9); for (let i = 0; i <= n; i++) { const x = lerp(x0, x1, i / n); K.timber(x, f + 16, x + (hash(i, x0) - 0.5) * 3, f - h - 4 - hash(i, 3) * 7, 3.4, S.PILE || WAL, { z: 10, wob: 0.4 }); } K.field([x0 - 2, f - h, x1 + 2, f + 14], (x, y) => x > x0 - 2 && x < x1 + 2, (x, y) => { const j = floor((y - f + h) / 4), u = (x - x0) / ((x1 - x0) / n); return 11 + 3.4 * cos(u * PI + j * PI) - 0.9 * abs(mod(y - f + h, 4) - 1.5); }, { R: S.ROPE, b: 2.1, amp: 2.8, tex: 'none' }, { t: (x, y) => (mod(y - f + h, 4) < 1 ? -1.5 : 0) + (hash(floor((y - f + h) / 4), x0) - 0.5) * 1.1 - clamp((y - f + h) / (h + 14)) * 0.6 }); }; hurdle(396, 450, 40); hurdle(506, 566, 44); S.pot(K, 462, f + 12, 34, 20, { z: 13 });
    K.timber(372, 206, 596, 206, 5, WAL, { sq: 1, z: 8, wob: 0.2 }); for (const x of [396, 566]) S.net(K, x - 16, x + 22, 208, 34, {}); S.fishes(K, 430, 520, 208, { kind: 'cod', rail: false });
    S.pot(K, 60, f, 30, 20, { z: 8 }); S.pot(K, 84, f, 26, 18, { z: 13 }); lamps(B, air, [[98, 210], [340, 220, { hook: 1 }]]);
    stairs(B); return fin(B, air); },

  // ---------------------------------------------------------------- the Mill Race: the wheel the overflow turns
  aqueduct_38(r) { const B = W.mason(r), { K, P } = B, f = 368, g = 768, cx = 178, cy = 612, air = { drips: [[560, 34, 556], [420, 34, 500]], motes: [[40, 620, 50, 340, 10], [330, 620, 420, 740, 8]], mist: [[60, 300, 760, 0.9]] };
    cold(P, 250, 500, 260, 1.3); cold(P, 150, 740, 230, 1.15, { rake: 0 }); cold(P, 520, 300, 230, 1); cold(P, 120, 180, 200, 0.9);
    works(B, [16, 176, 336, 480, 624], f, { spring: 236, half: 0, tier: [[16, 176, 3], [176, 336, 3], [336, 480, 2], [480, 624, 2]], back: (i) => (i === 1 || i === 3 ? 'open' : 'wall') });
    // the wheel's pit: one great arch over it, the shaft's bearing on its pier, the launder over its head
    const q = C.bow(16, 344, 560, 420), In = (x, y) => y < g && q.at(x, y)[0] < 0; W.blocks(K, (x, y) => x >= 16 && x < 624 && y >= 400 && y < g && q.at(x, y)[0] > 5, [16, 400, 624, g], { z: -4 }); W.blocks(K, In, [16, 400, 344, g], { z: -40, mt: HWD, seed: 11 }); W.ring(K, q, { z: 0, w: 20, dw: 6, l: 16 }); K.slab(quad(338, 558, 30, 5), HTL, { z: 8, bev: 1.4, h: 2.2 }); K.slab(quad(340, 563, 26, 5), HT, { z: 6, bev: 1.8, h: 2.6, t: -0.5 }); W.tide(K, 16, 344, 690, g, 0.6);
    W.arcade(K, [366, 500, 624], g, { top: 520, x0: 366, x1: 624, spring: 640, crown: 586, pw: [30, 40, 30], back: (i) => (i ? 'wall' : 'open') }); W.cornice(K, 366, 624, 508, { z: -1 });
    air.turns = [[cx, cy, 'aq_wheel', 6, 18, 6]]; air.behind = [[cx + 62, 418, 500, 34, 'spring', 0]]; air.under = [[cx + 101, 680, 773, 15, 'spring'], [cx + 74, 706, 773, 9, 'spring'], [cx + 122, 640, 773, 5, 'spring']];
    W.main(K, [[624, 442], [420, 442], [420, 510]].slice(0, 2), 11, 4, { into: [1] }); W.hand(K, 520, 442, 16, 24); lamps(B, air, [[256, 196], [440, 180], [554, 602]]);
    stairs(B); return fin(B, air); },

  // ---------------------------------------------------------------- the Great Cistern: two storeys on their columns, the bridge down
  aqueduct_37(r) { const B = W.mason(r), { K, P } = B, d = 368, g = 768, air = { drips: [[660, 60, 416], [1000, 60, 416], [1160, 60, 416], [1420, 60, 366]], motes: [[40, 820, 60, 340, 16], [840, 1260, 60, 420, 14], [1280, 1880, 60, 340, 14]] };
    cold(P, 1040, 180, 470, 1.5, { z: 90 }); cold(P, 330, 220, 330, 1); cold(P, 1690, 240, 300, 1); cold(P, 1040, 500, 300, 1.2);
    // the hall over the water: the great order, the tall arches going off into the dark, a gallery of small ones over them; the middle bay goes down to the water
    const top = (a, b, L, o = {}) => works(B, L, d, { x0: a, x1: b, spring: 226, crown: 146, pw: 46, half: 9, ...o });
    top(16, 768, [16, 208, 400, 592, 768], { tier: [[16, 208, 3], [208, 400, 3], [400, 592, 3], [592, 768, 'mosaic', { w: 136, L: [['crab', 4, 14], ['fish', 36, 20], ['ship', 60, 10], ['fish', 106, 20, 1]] }]], back: (i) => (i === 3 ? (q, n, In, b) => W.blocks(K, In, b, { mt: HWD, z: -30 }) : 'open') });
    top(1312, 1904, [1312, 1504, 1696, 1904], { tier: [[1312, 1504, 3], [1504, 1696, 'conchas'], [1696, 1904, 3]], back: (i) => (i === 0 ? (q, n, In, b) => W.blocks(K, In, b, { mt: HWD, z: -30 }) : 'open') });
    god(B, air, 680, 206, 32, 0, 0, { z: -18 }); god(B, air, 1408, 206, 32, 0, 0, { z: -18 }); for (const x of [680, 1408]) { W.shell(K, x, 316, 74, { z: 0, f: d - 8 }); air.falls ||= []; air.falls.push([x, 226, 313, 11, 'spring'], [x - 26, 322, 364, 4, 'spring'], [x + 26, 322, 364, 4, 'spring']); W.course(K, x - 52, x + 52, d - 9, 9, { z: 18, mt: HTL }); }
    // the middle: one arch the whole height of the hall, and the moon straight down through it
    W.arcade(K, [768, 1312], g, { top: 32, x0: 768, x1: 1312, spring: 300, crown: 74, pw: [72, 72], deep: 22, vw: 26, vd: 9, vl: 18, z: -4, kerb: 0, plinth: 0, back: 'open' && (() => 'open') }); for (const x of [790, 1290]) W.column(K, x, 60, 400, 12, 4, { foot: true }); air.beams = [[1090, 40, 430, 120, 4, 0.34], [960, 40, 430, 60, 2, 0.34]];
    // under the bridge: its piers, the bays between them, all of it drowned
    W.arcade(K, [16, 416, 800], g, { top: 384, x0: 16, x1: 768, spring: 560, crown: 420, pw: [40, 60, 60], deep: 18, kerb: 0, back: () => 'wall', vw: 18, vl: 16 }); W.arcade(K, [1312, 1536], g, { top: 384, x0: 1312, x1: 1536, spring: 540, crown: 430, pw: [60, 60], deep: 18, kerb: 0, back: () => 'wall', vw: 18, vl: 16 });
    W.arcade(K, [1568, 1736, 1904], 640, { top: 392, x0: 1568, x1: 1904, spring: 520, crown: 446, pw: 40, back: (i) => (i ? 'wall' : 'open'), half: 8, cap: 396 });
    // the culvert under the heap: the wet has the dark of it to itself
    W.blocks(K, inBox(768, 690, 1296, g), [768, 690, 1296, g], { z: 26, mt: HWD, seed: 8, t: -1.4 }); for (let x = 792; x < 1290; x += 62) { K.slab(quad(x - 4, 690, 22, g - 690), HTD, { z: 34, bev: 5, h: 7, t: (a) => (a > x + 9 ? -0.9 : -0.2) }); K.slab(quad(x - 8, 690, 30, 12), HTD, { z: 38, bev: 2.4, h: 3, t: 0.1 }); K.slab(quad(x - 7, g - 9, 28, 9), HTD, { z: 38, bev: 2.4, h: 3, t: -0.2 }); }
    // the barge that brought the span down with it, her ribs and her keel on the heap
    const hx = 846, hy = 526; K.timber(hx, hy - 2, hx + 210, hy - 8, 7, WAL, { sq: 1, z: 6, wob: 0.3 }); for (let i = 0; i < 9; i++) { const x = hx + 14 + i * 22, h = 24 + 30 * sin(((i + 0.7) / 9.4) * PI) * (hash(i, 5) < 0.2 ? 0.45 : 1); let px = x, py = hy - 6; for (let k = 1; k <= 5; k++) { const v = k / 5, X = x - 9 * v * v + 5 * v, Y = hy - 6 - h * v; K.timber(px, py, X, Y, 5 - v * 1.6, i % 3 ? WAL : WALD, { z: 9 - (i % 2) * 3, wob: 0 }); px = X; py = Y; } } K.timber(hx + 4, hy - 26, hx + 150, hy - 36, 4, WALD, { z: 12, wob: 0.6 });
    // (the fallen span is its own great blocks, all the way through)
    more(B, (T) => { W.blocks(T, (x, y) => x >= 776 && x < 1288 && y >= 541 && y < 698, [776, 541, 1288, 698], { z: 2, seed: 12, mt: HN, tone: 2, rust: 3, bev: 3.4, ch: [24, 27], cl: [38, 72] }); T.erase((x, y) => x >= 780 && x < 1284 && y >= 699 && y < 706, [780, 699, 1284, 706]); });
    more(B, (T) => { C.moss(T, 20, 760, d, 11, 3); C.moss(T, 1240, 1500, d, 7, 4); for (const x of [896, 1008, 1120]) C.moss(T, x, x + 48, 400, 4, x); }); lamps(B, air, [[112, 0]].slice(1));
    W.column(K, 456, 140, d, 9, 8, { foot: true }); lamps(B, air, [[304, 166], [1800, 190], [1646, 482]]);
    stairs(B); return fin(B, air); },

  // ---------------------------------------------------------------- the Drowned Well: the crane's landing, and the face at the bottom of it
  aqueduct_39(r) { const B = W.mason(r), { K, P } = B, f = 368, g = 1168, air = { drips: [[120, 34, 416], [250, 34, 416]], motes: [[40, 620, 60, 400, 14]] };
    cold(P, 170, 200, 330, 1.45); cold(P, 520, 230, 200, 0.8); cold(P, 300, 940, 330, 1.2);
    works(B, [16, 180, 344, 484, 624], f, { spring: 226, crown: 150, pw: [36, 44, 52, 40, 36], half: 0, tier: [[16, 344, 5], [344, 484, 2], [484, 624, 2]], back: (i) => (i ? 'open' : 'wall') });
    // the well's own side: a ring of long stones to every four courses, a rung let in up the middle
    for (let y = 476; y < g; y += 88) W.course(K, 16, 624, y, 9, { z: -30, mt: HT, w: 40, t: -0.2 }); W.blocks(K, inBox(16, f, 344, f + 52), [16, f, 344, f + 52], { z: -4 }); W.cornice(K, 16, 330, f, { z: 0 });
    // the crane
    const X = W.hoist(K, 400, f, 178, -196, 372); W.bucket(K, X, 372, 34, 28); W.windlass(K, 474, f, 46, { z: 10 }); S.hawser(K, 452, 340, 402, 200, 0, 2); C.lamp && lamps(B, air, [[560, 190]]);
    // drowned: niches, and the old river god that the water has come up over
    W.arcade(K, [170, 420, 624], 656, { top: 420, x0: 170, x1: 624, spring: 550, crown: 470, pw: 50, back: () => 'wall', kerb: 0, deep: 16 }); W.roundel(K, 420, 880, 126, -26); W.godFace(K, 420, 846, 92, { z: -14, b: 4.6 }); W.course(K, 240, 624, 1040, 12, { z: -10, mt: HTL }); W.arcade(K, [240, 366, 494, 624], g, { top: 1052, x0: 240, x1: 624, spring: 1120, crown: 1076, pw: 30, back: () => 'wall', kerb: 0, deep: 12 });
    stairs(B); return fin(B, air); },

  // ---------------------------------------------------------------- the Lock: two pounds, and the wall that comes down between them
  aqueduct_3a(r) { const B = W.mason(r), { K, P } = B, f = 368, air = { drips: [[470, 60, 300], [820, 60, 300]], motes: [[60, 580, 60, 300, 12], [650, 1220, 60, 300, 12]] };
    cold(P, 470, 220, 300, 1.3); cold(P, 780, 220, 300, 1.3);
    works(B, [16, 176, 352, 592], f, { x1: 592, spring: 210, crown: 146, pw: [36, 44, 44, 20], half: 9, tier: [[16, 176, 3], [176, 352, 3], [352, 592, 4]], back: (i) => (i === 2 ? 'dark' : 'open') }); works(B, [656, 896, 1072, 1264], f, { x0: 656, spring: 210, crown: 146, pw: [20, 44, 44, 36], half: 9, tier: [[656, 896, 4], [896, 1072, 3], [1072, 1264, 3]], back: (i) => (i === 0 ? 'dark' : i === 2 ? 'wall' : 'open') });
    // either pound's paddle gate, hung in its arch over its own water
    W.sluice(K, 474, f, 128, 176, { z: -10, head: 130, jw: 18 }); W.sluice(K, 774, f, 128, 150, { z: -10, head: 130, jw: 18, up: 30 }); for (const [x, y, w] of [[404, 232, 4], [846, 210, 5], [774, 336, 60]].slice(0, 2)) (air.falls ||= []).push([x, y, 304, w, 'spring']);
    more(B, (T) => { W.gaugeBoard(T, 624, 150, 268, 9); T.slab(quad(604, 120, 40, 8), HTL, { z: 12, bev: 2 }); C.moss(T, 596, 652, 300, 6, 4); }); air.caustics = [[372, 200, 200, 104, 2], [676, 200, 200, 104, 2]];
    lamps(B, air, [[222, 170], [1168, 160]]);
    stairs(B); return fin(B, air); },

  // ---------------------------------------------------------------- the Pump Cistern: the beam engine over its tank
  aqueduct_3b(r) { const B = W.mason(r), { K, P } = B, g = 768, air = { drips: [[60, 60, 654], [560, 60, 366]], motes: [[40, 620, 60, 640, 16]] };
    cold(P, 150, 560, 260, 1.3); cold(P, 420, 160, 330, 1.2); cold(P, 560, 640, 200, 0.8);
    works(B, [16, 168, 320, 472, 624], 332, { spring: 206, crown: 142, pw: 38, half: 0, back: (i) => (i % 2 ? 'open' : 'wall') }); W.arcade(K, [16, 232, 424, 624], g, { top: 352, x0: 16, x1: 624, spring: 560, crown: 420, pw: [36, 50, 50, 36], half: 0, back: (i) => (i === 1 ? 'open' : 'wall'), deep: 18 }); W.cornice(K, 16, 624, 332, { z: -1 });
    // the engine: two iron-bound columns, the entablature, the great beam on its trunnion; the pump rod down into the tank, the cylinder on the landing's other end
    const ex = 206, ey = 262, by = (x) => ey + (x - ex) * 0.12; for (const s of [-1, 1]) { W.column(K, ex + s * 34, 300, 640, 12, 14, { mt: PILL }); } K.slab(quad(ex - 62, 290, 124, 14), W.BRONZE, { z: 22, bev: 2.4, h: 4 }); K.slab(quad(ex - 54, 640, 108, 14), HTD, { z: 20, bev: 2.6, h: 4, t: -0.5 }); for (const s of [-1, 1]) { for (let y = 654, i = 0; y < g; y += 19, i++) K.slab(quad(ex + s * 34 - 15 - (i % 2) * 2, y, 30 + (i % 2) * 4, min(19, g - y)), HT, { z: 17, bev: 2, h: 3, t: (hash(i, s) - 0.5) * 0.7 - 0.5 }); } K.slab([[ex - 26, 291], [ex - 15, ey - 6], [ex + 15, ey - 6], [ex + 26, 291]], { ...IRO, b: 2.5 }, { z: 41, bev: 2.6, h: 4 }); W.bolts(K, ex - 19, ex + 19, 285, 12, 46); W.bolts(K, ex - 54, ex + 54, 297, 18, 28);
const BM = { ...IRO, b: 2.9, amp: 3.6 }, H = (u) => 10 + 20 * (1 - u * u) ** 0.8, U = (x) => (x + 0.5 - ex) / 150, D2 = (x, y) => (y + 0.5 - by(x)) / H(U(x)); K.field([40, 200, 380, 330], (x, y) => abs(U(x)) < 1 && abs(D2(x, y)) < 1, (x, y) => 32 + (abs(D2(x, y)) < 0.13 ? 2 : 0), { ...IRO, b: 1.9, amp: 2.4 }, { t: (x) => -0.4 }); K.field([40, 200, 380, 330], (x, y) => abs(U(x)) < 1 && abs(D2(x, y)) < 1.06 && H(U(x)) * (1.06 - abs(D2(x, y))) < 5.4, (x, y) => 38 - abs(H(U(x)) * (1.06 - abs(D2(x, y))) - 2.6) * 0.5, BM, { t: 0.4 }); for (let i = -4; i <= 4; i++) if (i) { const x = ex + i * 30, h = H(U(x)) - 2; K.slab(quad(x - 2, by(x) - h, 4, h * 2), BM, { z: 36, bev: 1.2, h: 2 }); } K.field([56, 220, 356, 310], (x, y) => abs(U(x)) < 0.97 && abs(y + 0.5 - by(x)) < 2.4, (x, y) => 38 - abs(y + 0.5 - by(x)) * 0.5, BM, {}); for (const s of [-1, 1]) W.bolt(K, ex + s * 138, by(ex + s * 138), 38, 6); K.slab(disc(ex, by(ex), 17), W.BRONZE, { box: box(ex, by(ex), 20), z: 44, bev: 4, h: 6 }); W.bolt(K, ex, by(ex), 52, 6, IRO);
    const px = ex - 138, cx = ex + 138; W.turnY(K, px, by(px) + 4, 700, 7, IRO, 34, 0); for (const y of [360, 470, 580]) K.slab(quad(px - 7, y, 14, 8), W.BRONZE, { z: 38, bev: 1.6 }); W.turnY(K, cx, by(cx) + 4, 430, 6, IRO, 34, 0.4); W.turnY(K, cx, 436, 576, 58, { ...IRO, b: 2.4, amp: 2.2, tex: 'none' }, 4, (a, b) => { const u = (a + 0.5 - cx) / 29; return 2.1 * Math.exp(-(((u - 0.42) / 0.2) ** 2)) + 0.6 * Math.exp(-(((u + 0.62) / 0.13) ** 2)) - 1.6 * abs(u) ** 5 - 0.5; }); W.turnY(K, cx, 420, 428, 18, W.BRONZE, 34, 0); W.turnY(K, cx, 414, 420, 26, W.BRONZE, 34, 0.3); W.turnY(K, cx, 428, 436, 70, W.BRONZE, 4, 0.3); W.bolts(K, cx - 28, cx + 28, 432, 11, 42); for (const y of [502, 566]) { K.field([cx - 34, y, cx + 34, y + 9], (x, yy) => abs(x + 0.5 - cx) < 33, (x) => 8 + sqrt(max(0, 33 ** 2 - (x + 0.5 - cx) ** 2)), W.BRONZE, {}); W.bolts(K, cx - 26, cx + 26, y + 4.5, 13, 42); } W.main(K, [[cx + 29, 540], [cx + 96, 540], [cx + 96, 420]].slice(0, 2), 7, 2); L.gauge(K, cx, 470, 9, 0.2, { z: 40 }); W.hand(K, cx + 62, 540, 12, 16);
    lamps(B, air, [[250, 0]].slice(1)); lamps(B, air, [[96, 150], [470, 200], [440, 588]]);
    stairs(B); return fin(B, air); },

  // ---------------------------------------------------------------- the Sluice Tower: the great sluice, its chains, and the drum that winds them
  aqueduct_3c(r) { const B = W.mason(r), { K, P } = B, f = 160, g = 768, air = { drips: [[250, 34, 158], [420, 34, 366]], motes: [[40, 620, 60, 740, 18]] };
    cold(P, 110, 440, 330, 1.2); cold(P, 130, 640, 190, 1.3); cold(P, 440, 180, 300, 1.05); cold(P, 480, 640, 230, 0.9);
    const T = [[32, 208], [228, 400], [420, 592], [612, g]]; T.forEach(([t, b], i) => { W.arcade(K, i ? [212, 420, 624] : [304, 464, 624], b, { top: t, x0: i ? 212 : 16, x1: 624, spring: t + (b - t) * 0.46, crown: t + 26, pw: i ? [56, 50, 40] : [40, 44, 40], back: (j) => ((i + j) % 2 ? 'open' : 'wall'), kerb: 20, deep: 14, plinth: i === 3 ? 1 : 0 }); if (i < 3) W.cornice(K, i ? 212 : 16, 624, b, { z: -1 }); });
    // the shaft the chains run in, and at its foot the sluice
    const q = C.bow(20, 192, 330, 236), In = (x, y) => y < g && q.at(x, y)[0] < 0; W.blocks(K, (x, y) => x >= 16 && x < 212 && y >= 192 && y < g && q.at(x, y)[0] > 5, [16, 192, 212, g], { z: -4 }); W.blocks(K, In, [16, 200, 212, g], { z: -34, mt: HWD, seed: 6 }); W.ring(K, q, { z: 0, w: 16, dw: 6 }); W.sluice(K, 106, g, 116, 172, { z: -12, head: 540, jw: 14, up: 0 }); air.falls = [[58, 640, g, 5, 'spring'], [160, 676, g, 4, 'spring']]; W.tide(K, 30, 182, 690, g);
    for (const x of [75, 137]) chain(K, x, 192, 512, { big: 1 }); for (const x of [75, 137]) K.slab(quad(x - 7, 186, 14, 12), W.BRONZE, { z: 12, bev: 2 });
    W.drum(K, 46, 170, f, 21, { z: 4, wound: [[62, 90], [124, 152]], at: 194, wheel: 36 }); lamps(B, air, [[250, 60], [520, 288], [602, 660]]);
    stairs(B); return fin(B, air); },

  // ---------------------------------------------------------------- the Sluice-Keeper's Stair: the calm before the lord
  aqueduct_3d(r) { const B = W.mason(r), { K, P } = B, f = 368, g = 768, air = { drips: [[250, 34, 478], [390, 34, 478]], motes: [[40, 620, 60, 350, 14]] };
    cold(P, 320, 200, 300, 1.35); cold(P, 320, 560, 330, 1.2);
    works(B, [16, 208, 432, 624], f, { spring: 226, crown: 140, pw: [40, 48, 48, 40], half: 9, tier: [[16, 208, 3], [208, 432, 'conchas', { n: 5 }], [432, 624, 3]], back: (i) => (i === 1 ? 'dark' : 'open') });
    // the lock gate to the lord's channel, shut, his master's mark on it; the keeper's gauge going down from the hall into the deep
    W.sluice(K, 320, f, 134, 196, { z: -10, head: 156, beam: false, bands: 4 }); K.after.push((I) => relief(I, 320, 226, 38, E.gold, 3, { raised: true })); W.blocks(K, (x, y) => x >= 192 && x < 448 && y >= f && y < 420, [192, f, 448, 420], { z: -6 }); W.arcade(K, [16, 208, 432, 624], g, { top: 400, x0: 16, x1: 624, spring: 590, crown: 470, pw: [40, 54, 54, 40], back: (i) => 'wall', kerb: 0, deep: 18, vw: 18, vl: 16 }); W.gaugeBoard(K, 208, 404, 740, 8);
    lamps(B, air, [[112, 200], [528, 200]]); stairs(B);
    return fin(B, air, { after: () => { hang(P, [[208, 150, 34, 96], [432, 150, 34, 96]]); stand(P.back, statueKnight({ H: 150, R: E.bronze, helm: 'horned', stance: 'spear', cape: true, weather: 0.8, seed: 4, plinth: { h: 30, R: E.marble, vee: false } }), 528, g, {}); } }); },

  // ---------------------------------------------------------------- the Drowned Culvert: a barrel drowned to its crown, and one bell of air in it
  aqueduct_3e(r) { const B = W.mason(r), { K, P } = B, d = 192, f = 368, air = { drips: [[430, 34, 206], [900, 34, 206], [650, 100, 206]], motes: [[40, 480, 50, 180, 9], [860, 1240, 50, 180, 9]] };
    cold(P, 440, 120, 230, 1.35); cold(P, 900, 120, 230, 1.35); cold(P, 660, 170, 150, 1.4); cold(P, 640, 330, 460, 0.9);
    W.arcade(K, [16, 160, 304, 496], d, { top: 32, x0: 16, x1: 496, spring: 118, crown: 62, pw: 38, kerb: 20, back: (i) => (i === 1 ? 'wall' : 'open') }); W.arcade(K, [864, 1056, 1168, 1264], d, { top: 32, x0: 864, x1: 1264, spring: 118, crown: 62, pw: 38, kerb: 20, back: (i) => (i === 1 ? 'wall' : 'open') });
    // the barrel: a rib to every four paces, the wall going round behind them
    W.arcade(K, [400, 560, 720, 880, 1040, 1264], f, { top: 192, x0: 400, x1: 1264, spring: 292, crown: 226, pw: 34, kerb: 0, back: (i) => (i % 2 ? 'dark' : 'wall'), deep: 20, vw: 18, vl: 15 });
    K.field([592, 96, 720, 246], (x, y) => { const u = (x + 0.5 - 656) / 64; return abs(u) < 1 && y >= 96; }, () => -20, { ...HWD, b: 1.5 }, {}); for (const [x, w, l] of [[616, 30, 26], [660, 40, 38], [700, 24, 22]]) W.lime(K, x, 97, w, l, { z: -2 }); more(B, (T) => { for (const [x, w, l] of [[606, 20, 14], [640, 22, 22], [684, 22, 16]]) W.lime(T, x, 97, w, l, { z: 14 }); C.moss(T, 660, 716, 176, 5, 2); C.moss(T, 300, 398, d, 5, 5); C.moss(T, 868, 990, d, 5, 6); }); air.caustics = [[592, 112, 128, 92, 2], [420, 40, 76, 160, 1], [866, 40, 100, 160, 1]];
    lamps(B, air, [[88, 80], [1216, 80]]); stairs(B); return fin(B, air); },

  // ---------------------------------------------------------------- the salvage men's landing: six bells up, the shear legs over the middle of the hall, and three men at the windlass who were told not to stop. The Bell Diver's (divework.mjs, src/bosses/diver.js: SHEAVE, CHALK, DRAINS)
  aqueduct_2w(r) { const B = W.mason(r), { K, P } = B, f = 368, air = { drips: [[470, 124, 366], [1120, 124, 366]], motes: [[60, 590, 80, 330, 12], [690, 1240, 80, 330, 12]] };
    cold(P, 310, 230, 300, 1.35); cold(P, 1060, 250, 260, 1.1);
    works(B, [16, 208, 416, 608], f, { x0: 16, x1: 608, spring: 236, half: 10, pw: [40, 50, 50, 40], tier: [[16, 208, 3], [208, 416, 1], [416, 608, 3]], back: (i) => (i === 1 ? (q, n, In, b) => D.lowerTown(K, In, b, 306) : (q, n, In, b) => W.blocks(K, In, b, { mt: HWD, z: -30, seed: 5 + i })) });
    [[48, 26, 34], [112, 34, 42], [176, 22, 28], [448, 30, 30], [512, 24, 40], [576, 36, 38]].forEach(([x, w, h], i) => { chain(K, x, 48, 60); D.bell(K, x, 64, w, h, { z: -2, side: i % 2 ? -1 : 1, seed: i * 7 + 3 }); });
    D.wardrobe(K, 44, 184, 226, f); D.slate(K, 208, 244); D.shears(K, 312, f, 76); D.pump(K, 582, f); D.crew(K, 492, f); D.sitter(K, 596, f); D.line(K, 328, 78, 488, 322, 14); D.line(K, 304, 92, 574, 330, 54, { R: [E.bronze[0], E.bronze[1], E.bronze[1], E.bronze[2], E.bronze[3]] });
    tall(B, [672, 864, 1056, 1264], f, { pw: [44, 48, 48, 44], back: (i) => (i === 1 ? 'wall' : 'open') });
    S.boat(K, 1100, 1216, f - 34, 22, { z: 6, mt: { ...WAL, tex: 'wood', b: 2.6 } }); S.cradle(K, 1100, 1216, f - 12, f, 4); S.coil(K, 1052, f, 14, 3); C.barrel(K, 1000, f, 26, 32); S.oar(K, 1076, f, -7, 104, -6);
    more(B, (G) => { for (const x of [88, 200, 312, 424, 536]) D.drain(G, x, f); D.limit(G, 122, f); D.limit(G, 502, f); });
    W.column(K, 748, 268, f, 9, 8, { foot: true }); lamps(B, air, [[216, 192, { hook: -1 }], [408, 192, { hook: 1 }], [708, 176], [1160, 200]]); stairs(B); return fin(B, air); },

  // ---------------------------------------------------------------- the Relic's own cistern: a shell over it, the water let down either side
  aqueduct_3g(r) { const B = W.mason(r), { K, P } = B, f = 368, air = { motes: [[180, 460, 60, 340, 16]], drips: [[90, 124, 366]] };
    cold(P, 320, 270, 270, 1.15); works(B, [16, 176, 464, 624], f, { spring: 226, crown: 140, pw: [36, 50, 50, 36], half: 10, vw: 17, tier: [[16, 176, 2], [176, 464, 'mosaic', { w: 210, L: [['trident', 8, 11], ['dolphin', 32, 14], ['ship', 86, 10], ['dolphin', 132, 14, 1], ['trident', 190, 11]] }], [464, 624, 'plain']].map((q) => (q[0] === 16 ? [16, 176, 'plain'] : q)), back: (i) => (q, n, In, b) => W.blocks(K, In, b, { mt: HWD, z: -30, seed: i === 1 ? 7 : 4 }) }); W.conduit(K, 16, 176, 72, { z: 2, p: 80 }); W.conduit(K, 464, 624, 72, { z: 2, p: 80 });
    // the shell: a half dome fluted from its hinge, set in the head of the arch
    const sx = 320, sy = 236, R = 84; W.concha(K, sx, sy, R, -30); W.roundel(K, sx, sy - 8, 10, -16); W.course(K, sx - R - 8, sx + R + 8, sy, 8, { z: -8, mt: HTL }); for (const s of [-1, 1]) W.column(K, sx + s * 74, sy + 8, f, 8, -10);
    for (const x of [96, 544]) { god(B, air, x, 206, 24, 0, 0, { z: -18 }); (air.falls ||= []).push([x, 221, 313, 9, 'spring'], [x - 20, 322, 364, 4, 'spring'], [x + 20, 322, 364, 4, 'spring']); W.shell(K, x, 316, 60, { z: 0, f: f - 7 }); W.course(K, x - 40, x + 40, f - 8, 8, { z: 18, mt: HTL }); } air.caustics = [[240, 250, 160, 110, 1]]; air.beams = [[340, 60, 366, 70, 3, 0.2]];
    lamps(B, air, [[182, 200, { hook: -1 }], [458, 200, { hook: 1 }]]); stairs(B); return fin(B, air); },

  // ---------------------------------------------------------------- the closets: three wayrings, two fonts, three things worth the finding
  aqueduct_be(r) { return ringRoom(r, {}); }, aqueduct_bf(r) { return ringRoom(r, { low: 1 }); }, aqueduct_dr(r) { return ringRoom(r, { weir: 1 }); },
  aqueduct_bg(r) { return fontRoom(r, { side: 1, L: ['fish', 'crab', 'fish'] }); }, aqueduct_bh(r) { return fontRoom(r, { side: 0, L: ['dolphin', 'trident', 'dolphin'] }); },
  // the high shelf: an old launder still running over the store
  aqueduct_bi(r) { const B = W.mason(r), { K, P } = B, f = 368, air = { drips: [[180, 150, 366], [470, 150, 366]], motes: [[40, 600, 60, 340, 9]] }; cold(P, 320, 180, 260, 1.35);
    W.arcade(K, [16, 208, 432, 624], f, { top: 32, x0: 16, x1: 624, spring: 236, crown: 164, pw: [40, 48, 48, 40], back: (i) => (i === 1 ? (q, n, In, b) => W.blocks(K, In, b, { mt: HWD, z: -30 }) : 'wall'), half: 9, cap: 40 }); W.conduit(K, 16, 624, 116, { z: 6, leaks: [[150, 34, 46], [492, 26, 34]], off: 24, p: 74 }); (air.falls ||= []).push([98, 136, 366, 9, 'spring'], [548, 136, 366, 7, 'spring']); for (const x of [98, 548]) W.shell(K, x, 326, 56, { z: 6, f }); air.falls[0][2] = air.falls[1][2] = 323;
    W.stump(K, 154, f, 26, 22); W.stump(K, 488, f, 20, 15); W.tide(K, 16, 624, 330, f); stairs(B); return fin(B, air); },
  // the valve-man's store
  aqueduct_bj(r) { const B = W.mason(r), { K, P } = B, f = 368, air = { drips: [[250, 124, 366]], motes: [[40, 440, 80, 330, 8]] }; cold(P, 260, 230, 240, 1.2);
    works(B, [16, 232, 448], f, { x0: 16, x1: 448, spring: 226, half: 9, pw: [36, 48, 36], back: (i) => (i ? 'open' : 'wall') }); W.arcade(K, [512, 624], f, { top: 32, x0: 512, x1: 624, spring: 200, crown: 120, pw: 24, back: () => 'wall' });
    W.main(K, [[56, 232], [56, 366]], 8, 0, { into: [0] }); W.main(K, [[56, 270], [190, 270]], 7, -2, { p: 48, into: [1] }); W.hand(K, 120, 270, 13, 12); for (const [x, y, s] of [[150, f, 13], [182, f, 11]]) W.hand(K, x, f - s - 2, s, 8, { a: x }); C.barrel(K, 418, f, 26, 32); S.coil(K, 300, f, 14, 3); lamps(B, air, [[232, 190, { hook: 1 }], [568, 190]]); stairs(B); return fin(B, air); },
  // the lock-up: what was taken off boatmen who would not pay
  aqueduct_bk(r) { const B = W.mason(r), { K, P } = B, f = 368, air = { drips: [[400, 124, 366]], motes: [[200, 600, 80, 330, 8]] }; cold(P, 410, 240, 240, 1.2); W.arcade(K, [16, 128], f, { top: 32, x0: 16, x1: 128, spring: 200, crown: 120, pw: 24, back: () => 'wall' });
    works(B, [192, 408, 624], f, { x0: 192, x1: 624, spring: 226, half: 9, pw: [36, 48, 36], back: (i) => (i ? 'wall' : 'open') }); S.anchor(K, 470, f, 1, { l: 8, z: 0 }); S.oar(K, 584, f, -9, 104, -6); S.oar(K, 596, f, -5, 98, -4); S.coil(K, 440, f, 14, 3); C.barrel(K, 226, f, 26, 32); S.net(K, 470, 560, 236, 40, { z: 0 }); lamps(B, air, [[408, 190, { hook: -1 }], [72, 190]]); stairs(B); return fin(B, air); },
};
export const has = (r) => !!ROOM[r.id];
export const paint = (r) => { cutFrom('aqua'); return ROOM[r.id](r); };
