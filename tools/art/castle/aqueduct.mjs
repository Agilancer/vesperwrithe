// The Drowned Aqueduct (src/areas/aqueduct.js), painted whole, room by room, on the mason out of the water works' own fabric
// (waterwork.mjs): pierced walls of pale arches with the works going on behind them, conduits along the walls, river gods, bronze
// gates and wheels, and deep water that is painted as what is seen through it. Each painter lights its room, lays what stands behind
// him, then the masonry he walks on, and says what is alive in it. The Leviathan's channel is not here (src/bosses).
import { small, chain, IR, OAK, E, F, A, M, Img, hash, clamp, vnoise, lerp, quad, disc, inRect, TILE } from '../mason.mjs';
import { ARMS, BOSSES_2 as B2 } from '../palette.mjs';
import { T as TI } from '../../../src/rooms.js';
import { banner as vBanner } from '../heraldry.mjs';
import { cutFrom, HST, HW, HWD, HN, HT, HTD, HTL, WAX, IRO, litEdges, GIL, GILD, WAL, WALD, WALP, lineBox, mod, box, inBox } from './fabric.mjs';
import { flyer } from './marble.mjs';
import * as C from './cellars.mjs';
import * as L from './labwork.mjs';
import * as W from './waterwork.mjs';
const { sin, cos, abs, max, min, floor, ceil, round, sqrt, hypot, PI, atan2 } = Math;
const more = (B, f) => (B.more ||= []).push(f), cold = (P, x, y, r, k = 1.1, o = {}) => P.lamps.push({ x, y, z: 60, r, k, key: 3, rake: 1, free: 1, ...o });
const fin = (B, air = {}, o = {}) => { const { P } = B, r = B.r; B.back(); (o.after || (() => {}))(P.back); B.masonry(); litEdges(P, r); W.drown(P, r); return B.done({ air, ...o.done }); };
const stairs = (B, o = {}) => { for (const q of B.flights) { const k = q.x + ',' + q.y; if (o[k] === null || q.n < 6) continue; flyer(B, q, { soft: 1, ...(o[k] || (q.n > 14 ? { from: 96, p: 88 } : q.n > 10 && !q.high ? { at: [84, 150], end: false } : q.high ? { at: [40, 126], dep: 26 } : { at: [70], dep: 26 })) }); } };
// the wall of a hall: great arches on piers at xs, a cornice over them, a row of small arches over that
function works(B, xs, f, o = {}) { const { K } = B, tp = o.top ?? 32, x0 = o.x0 ?? xs[0], x1 = o.x1 ?? xs[xs.length - 1], cy = o.cor ?? tp + 92, Q = W.arcade(K, xs, f, { top: cy + 18, x0, x1, ...o, cap: cy + 4 });
  if (o.tier) { for (const [a, b, kind, q = {}] of o.tier) { if (typeof kind === 'number') { const U = Array.from({ length: kind + 1 }, (_, i) => a + ((b - a) * i) / kind); W.arcade(K, U, cy, { top: tp, x0: a, x1: b, spring: tp + 46, crown: tp + 16, pw: 22, deep: 9, kerb: 12, vw: 8, vd: 3, vl: 9, z: -2, plinth: 0, back: q.back || (() => 'open') }); } else { W.blocks(K, (x, y) => x >= a && x < b && y >= tp && y < cy, [a, tp, b, cy], { z: -2 }); if (kind === 'mosaic') { const w = q.w ?? b - a - 40, h = q.h ?? 48; W.mosaic(K, round((a + b - w) / 2), tp + 26, w, h, q.L || [], { z: 0, seed: a, hold: q.hold }); } } } }
  else if (o.upper !== 0) { const p = o.up || 58, n = max(1, round((x1 - x0) / p)), U = Array.from({ length: n + 1 }, (_, i) => x0 + ((x1 - x0) * i) / n); W.arcade(K, U, cy, { top: tp, x0, x1, spring: tp + 46, crown: tp + 16, pw: 22, deep: 9, kerb: o.ukerb ?? 12, vw: 8, vd: 3, vl: 9, z: -2, plinth: 0, back: o.uback || (() => 'open') }); } else W.blocks(K, (x, y) => x >= x0 && x < x1 && y >= tp && y < cy, [x0, tp, x1, cy], { z: -2 });
  W.cornice(K, x0, x1, cy, { z: -1 }); return Q; }

// a spout of the god's own: his mask in its roundel on the wall, the water falling from his mouth to y1
const god = (B, air, x, y, s, y1, w = 11, o = {}) => { const { K } = B, z = o.z ?? -10; if (o.plate !== 0) W.roundel(K, x, y + s * 0.35, s * 1.42, z - 8); const [mx, my] = W.godFace(K, x, y, s, { z, ...o }); if (y1) (air.falls ||= []).push([mx, my, y1, w, 'spring']); };
const vees = (B, L) => { (B.vees ||= []).push(...L); };
// the great blood banner of the house, hung before a wall: [middle, head, breadth, length]
const hang = (P, L) => { for (const [cx, y, w, len, o] of L || []) { const h = len + 14, I = new Img(w + 30, h + 16); vBanner(I, { w, len, livery: 'red', ...o }); P.back.blit(I, cx - (I.w >> 1), y); } };
const moths = (air, L) => { (air.moths ||= []).push(...L.map(([x, y]) => [x, y + 14])); };
const lamps = (B, air, L) => { for (const [x, y, o] of L) C.lamp(B, x, y, o || {}); moths(air, L); };

const ROOM = {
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
    W.main(K, [[640, 400], [640, 566], [900, 566], [900, 400]], 10, 4); W.hand(K, 770, 566, 15, 24); W.main(K, [[1120, 402], [1120, 760]], 8, 2, { off: 60 }); L.gauge(K, 700, 540, 8, 0.7, { z: 18 });
    lamps(B, air, [[96, 200], [408, 200], [1008, 190], [528, 560], [830, 640]]);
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
    works(B, [16, 176, 336, 496, 640, 864, 1008, 1200, 1264], f, { spring: 214, pw: [40, 40, 40, 44, 52, 52, 44, 40, 30], half: 8, tier: [[16, 176, 3], [176, 336, 3], [336, 496, 3], [496, 640, 2], [640, 864, 0.1], [864, 1008, 2], [1008, 1200, 3], [1200, 1264, 1]], back: (i) => (i === 4 ? 'dark' : i === 6 ? (q, n, In, b) => W.blocks(K, In, b, { mt: HWD, z: -30 }) : 'open') });
    W.sluice(K, 752, f, 172, 214, { z: 0, head: 118, jw: 26 }); for (const [x, y, w] of [[668, 216, 4], [837, 178, 5], [712, 352, 3]]) (air.falls ||= []).push([x, y, f, w, 'spring']); god(B, air, 1104, 176, 28, 326, 11, { z: -18 }); air.caustics = [[1034, 230, 140, 88, 2]];
    lamps(B, air, [[96, 150], [430, 200], [560, 170], [944, 170], [1232, 160]]);
    stairs(B); return fin(B, air); },

  // ---------------------------------------------------------------- the Channel Head: where the arcade's water is let in
  aqueduct_32(r) { const B = W.mason(r), { K, P } = B, f = 368, air = { drips: [[250, 124, 366], [700, 124, 270]], motes: [[60, 1220, 80, 330, 14]] }; B.ledges['47,17'] = 'timber';
    cold(P, 448, 310, 260, 1.3); cold(P, 976, 310, 210, 1.1);
    works(B, [16, 160, 304, 592, 736, 880, 1072, 1264], f, { spring: 230, crown: 146, pw: [40, 40, 48, 48, 40, 48, 48, 40], half: 9, tier: [[16, 160, 3], [160, 304, 3], [304, 592, 'mosaic', { w: 196, L: [['fish', 10, 18], ['trident', 44, 11], ['octopus', 66, 11], ['ship', 104, 11], ['trident', 150, 11], ['fish', 164, 18, 1]] }], [592, 736, 3], [736, 880, 3], [880, 1072, 3], [1072, 1264, 3]], back: (i) => (i === 2 ? 'dark' : i === 5 ? (q, n, In, b) => W.blocks(K, In, b, { mt: HWD, z: -30 }) : 'open') });
    // the tunnel mouth, its lip, and the broad fall off it
    W.weir(K, [[392, 504, 262]], 374, air, { z: -26, part: 0.24 }); for (const s of [-1, 1]) W.main(K, [[448 + s * 88, 200], [448 + s * 88, 360]], 7, -4); god(B, air, 976, 196, 30, 374, 11, { z: -18 }); air.caustics = [[340, 180, 216, 180, 2], [906, 250, 140, 110, 2]];
    W.windlass(K, 836, 272, 50, { z: 10 }); lamps(B, air, [[96, 190], [664, 196], [1168, 190]]);
    stairs(B); return fin(B, air); },

  // ---------------------------------------------------------------- the West Inlet: the first culvert, grated
  aqueduct_35(r) { const B = W.mason(r), { K, P } = B, f = 368, air = { drips: [[250, 34, 366], [430, 34, 366]], motes: [[180, 600, 90, 330, 9]], mist: [[230, 470, 352, 0.7]] };
    cold(P, 352, 290, 250, 1.4);
    const q = C.bow(256, 448, 214, 118); W.blocks(K, (x, y) => x >= 16 && x < 624 && y >= 32 && y < f && q.at(x, y)[0] > (y >= q.sp ? -1 : 8), [16, 32, 624, f], { z: -4 }); const q2 = W.reveal(K, q, 22, f, { z: -5 }), In = (x, y) => y < f && q2.at(x, y)[0] < 0, bx = [q2.a - 1, q2.cr - 1, q2.b + 1, f - 1]; K.erase(In, bx); K.opens.push([In, bx]); W.ring(K, q, { z: -2, w: 22, dw: 7, f });
    W.grate(K, In, bx, -20); W.parapet(K, q2.a, q2.b, f, 18, -14); for (const x of [214, 490]) W.column(K, x, 100, f, 10, 4); W.cornice(K, 160, 624, 80, { z: 0 }); air.caustics = [[276, 150, 152, 190, 1]];
    lamps(B, air, [[214, 210, { hook: -1 }], [556, 190]]); W.conduit(K, 500, 624, 232, { leaks: [[560, 26, 40]] });
    return fin(B, air); },
};
export const has = (r) => !!ROOM[r.id];
export const paint = (r) => { cutFrom('aqua'); return ROOM[r.id](r); };
