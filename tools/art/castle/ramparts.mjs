// The Outer Ramparts (src/areas/ramparts.js), every room but the Wyvern's painted whole on the mason (tools/art/mason.mjs): the
// castle's stone and light (spirework.mjs) with a garrison's work in it (wallworks.mjs), and the storm behind every opening.
import { T as TI } from '../../../src/rooms.js';
import * as X from './wallworks.mjs';
import * as W2 from './wallgear.mjs';
import * as G2 from './gaol.mjs';
import * as C from './marble.mjs';
import * as K2 from './keepparts.mjs';
import * as S2 from './spireparts.mjs';
import * as BR from './bridework.mjs';
import { face, fin, clearOf, free, own, W } from './spire.mjs';
import { Mason, FB, within, recut, beam, kingHead, BAS, KST, KING, TRIMB, NEARB, DEEPB, WALLB, VEL, velv, thorn, GIL, GILD, jetWall, course, dado, dados, ribs, colonnade, shaft, pier, niche, king, chain, brazier, branch, cloths, mk, standStatue, stains, cracks, vee, M, E, F, A, GD, IR, Img, hash, clamp, vnoise, lerp, quad, disc, inRect, arch, ring, TILE, mod, box } from './spirework.mjs';
import { small } from '../mason.mjs';
import { ashlar as squared } from '../goods.mjs';
import { shield } from '../heraldry.mjs';
import { armsRack, hearth, ledgers, shot, treadwheel, ballista, pavise, strongbox } from '../phobos/barbican.mjs';
import { cauldron, chainDrum, greatEngine, bolts, cordwood, tower, machic, crenels, string } from '../phobos/approach.mjs';
import { scaffold, ladderOn, ropeTo, scree, basket } from '../phobos/crag.mjs';
import { coats, helm, drum, keg, kitbag } from '../phobos/barracks.mjs';
import { pan, ham } from '../phobos/dukes.mjs';
import { sackOn, cask } from '../town_goods.mjs';
const { sin, cos, abs, max, min, floor, ceil, round, sqrt, hypot, PI } = Math, f = 368;

// ---------------------------------------------------------------- how a room is begun
// out on the walls (basalt, the moon over it), or in a tower (the house's stone)
const night = (r, S = {}) => mk(r, { moon: 1, floor: 'flags', under: 'wall', plat: 'boards', ...S }), room = (r, S = {}) => mk(r, { floor: 'flags', plat: 'stone', under: 'corbels', fade: [8, 150], deep: 2.2, uch: [23, 26], ucl: [44, 84], ...S }), steel = { metal: { ...M.iron, b: 2.3 } }, rough = { ch: [22, 26], cl: [30, 74], tone: 1.1 };
const over = (B, fn) => (B.more ||= []).push(fn), HT = () => FB.HT;
const slope = 0.42;   // how far the rain is carried for each px it falls: this is the windward wall
const soaked = (B, D, x0, x1) => { W2.wet(B.P.tiles, B.r, x0, x1); return D; };
const storms = (B, o = {}) => ({ rain: [[0, B.P.W, 0, slope, 1]], gale: [[0, B.P.W, 20, B.P.H - 60]], ...o });
const fires = (B, o = {}) => ({ fires: [...B.hearths.filter((h) => !h.won).map((h) => [h.x, h.y - 6, 1]), ...B.P.lights.filter((l) => l.lamp === 2).map((l) => [l.x, l.y, 0])].slice(0, 9), ...o });
// a hearth of the castle's stone, his shield over it
const fire = (B, x, foot, w, h, o = {}) => { const n0 = B.P.lamps.length; B.late0 = []; hearth(B, x, foot, w, h, { near: { ...NEARB, b: 2.7 }, trim: TRIMB, r: 200, ...o }); for (const g of B.late0) g(); B.late0 = []; for (const l of B.P.lamps.slice(n0)) l.in ||= B.storey(x, foot - 20); (B.arms ||= []).push([x, (o.top ?? foot - h - 90) + 20, o.sh ?? 34]); };
const arms = (B, ...L) => { for (const [x, y, w, k] of [...(B.arms || []), ...L]) shield(B.P.back, x, y, { w, livery: k || 'red' }); };
// his war colours on a staff, out in the wind
const colours = (B, L) => { for (const [x, y, h, w = 34, l = 92] of L) { X.staff(B.K, x, y, h); (B.flags ||= []).push([x, y - h + 10, w, l]); } };
const flags = (B) => cloths(B.P, (B.flags || []).map(([x, y, w, l]) => [x, y, w, l, { livery: 'red' }]));
const steps = (B, k, st, o = {}) => { for (const q of B.flights) if (`${q.x},${q.y}` === k) Object.assign(q, { st }, o); };
const timbered = (B, of = () => true, o = {}) => { for (const q of B.flights) if (of(q)) Object.assign(q, { st: 'timber', rail: 'timber', under: 'posts' }, o); };

// ---------------------------------------------------------------- 88  the Hoarding: the west curtain, its gallery hung out over the walk, the West Tower at the end of it
const hoarding = (r) => { const B = night(r), K = B.K, P = B.P, G = f, F = 768, T = 576; timbered(B, (q) => q.x === 15, { under: 'none' });
  // the inner curtain under the gallery, buttressed; the putlogs out of its head
  jetWall(K, 16, 652, G + 8, F, { z: -16 }); K.slab(quad(646, G + 20, 12, F - G - 20), TRIMB, { z: -6, bev: 3, h: 4, t: (x, y) => (mod(F - y, 24) < 1 ? -1.3 : 0) }); for (const y of [G + 92, F - 118]) course(K, 16, 652, y); for (const x of [150, 330, 510]) { K.slab([[x - 17, F], [x - 13, G + 190], [x + 13, G + 190], [x + 17, F]], { ...NEARB, b: 2.7 }, { z: -4, bev: 4, h: 6, t: (a, b) => (mod(F - b, 20) < 1 ? -1.3 : 0) }); K.slab([[x - 15, G + 190], [x, G + 176], [x + 15, G + 190]], TRIMB, { z: 0, bev: 2, h: 3 }); }
  for (const [x, y] of [[90, G + 160], [240, G + 160], [592, G + 160]]) X.embrasure(K, x, y + 30, 30, 62, { kind: 'loop', trim: TRIMB, mt: DEEPB, r: 60 }); X.putlogs(K, 56, 640, G + 12, 73); X.hoarding(K, 16, 640, G, { bay: 78, open: (i) => [2, 1, 1, 0, 1, 1, 2, 1][i % 8] });
  dado(K, 16, 646, F, 44); W2.harpoons(K, 496, F, 4); shot(K, 580, F, 4, 7); brazier(K, 424, F, 58, { r: 190 });
  // the open wall between, and the tower with its terrace
  K2.parapet(K, 660, 864, F); K2.parapet(K, 864, 1064, T); W2.drumTower(K, 1174, 224, 92, T, { strings: [250, 420], z: -6 }); for (const [x, y] of [[1118, 300], [1206, 208], [1150, 474]]) W2.slitLamp(K, x, y);
  face(B, 864, 1264, T, 150, { l: 80 }); brazier(K, 744, F, 58, { r: 190 }); brazier(K, 930, T, 58, { r: 190 }); for (const x of [174, 410]) B.torch(x, G - 74, { r: 120 }); B.torch(74, F - 104).torch(592, F - 104); colours(B, [[1022, T, 214, 40, 118], [686, F, 214, 38, 108]]);
  B.back(); flags(B); arms(B, [1174, 152, 52]); return soaked(B, fin(B, storms(B, fires(B, { crows: [[1096, 74, 1], [664, F - 62, -1]], embers: [[700, 1000]], beast: [[70, 1700]], drips: [[1062, 100, T], [1286 - 30, 100, T], [652, G + 34, F], [700, F - 44, F], [812, F - 44, F]] })))); };

// a parapet broken off short: its last courses stepping down to nothing toward d, what fell from it lying under
const lipFall = (K, x, y, d) => { for (const [a, w, h] of [[0, 20, 40], [18, 18, 27], [34, 16, 14]]) K.stones(inRect(d > 0 ? x + a : x - a - w, y - h, w, h), [d > 0 ? x + a : x - a - w, y - h, d > 0 ? x + a + w : x - a, y], { ...NEARB, b: 2.8 }, { ch: [13, 13], cl: [14, 20], z: -10, seed: a + x, tone: 0.9, gone: 0, roll: 1 }); X.rubble(K, d > 0 ? x + 8 : x - 70, d > 0 ? x + 70 : x - 8, y, 13, { seed: x, peak: d > 0 ? 0.3 : 0.7, mt: { ...NEARB, b: 2.7 }, each: 130 }); };
// the floor's own edge torn off: stones left hanging out of it course by course, the ends of the timbers in it
const torn = (G, x, y, d) => { for (const [a, h, q] of [[0, 9, 5], [9, 11, 11], [20, 12, 6]]) for (const [b, w] of [[0, 18], [17, 14]]) G.slab(quad(d > 0 ? x - 14 - b + q : x + b - q, y + a, w, h), { ...NEARB, b: 2.5 + 0.4 * hash(a, b, x) }, { z: 16 + (b ? 0 : 3), bev: 2.2, h: 3 }); G.timber(x - d * 10, y + 14, x + d * 17, y + 17, 6, M.oak, { sq: 1, z: 24, wob: 0.6, rough: 0.12 }); };

// ---------------------------------------------------------------- 7z  the Bastion Top: the springald (live: src/engines.js), the breach the masons never closed, and their powder house on the far side of it
const bastion = (r) => { const B = night(r), K = B.K, P = B.P, Y = 320; own(B, '47,2', '63,21', '74,21');
  K2.parapet(K, 16, 330, f); K2.parapet(K, 330, 520, Y); K2.parapet(K, 520, 706, f); K2.parapet(K, 1184, 1264, f); lipFall(K, 706, f, 1); for (const [x, h] of [[156, 214], [604, 226]]) S2.pinnacle(K, x, f, h, 26, { z: 2 });
  armsRack(K, 230, f, 6, 6); shot(K, 556, f, 4, 7); 
  // the masons' gantry over the breach: two standards braced, the beam with the rings slung from it, their stone waiting
  const st = { sq: 1, wob: 0, rough: 0 }; for (const [x, d] of [[793, 1], [1032, -1]]) { K.timber(x, f, x, 34, 12, M.oak, { ...st, z: 8 }); if (d > 0) K.timber(x - d * 40, f, x, 210, 8, M.oak, { ...st, z: 5 }); K.timber(x, 120, x + d * 62, 44, 8, M.oak, { ...st, z: 10 }); for (const y of [118, 212, 300]) K.slab(quad(x - 8, y, 16, 9), X.IRON, { z: 15, bev: 1.6 }); }
  for (const x of [840, 904, 968]) chain(K, x, 44, 214, { z: 12 }); X.pulley(K, 832, 66, 11, 14); for (let i = 0; i < 4; i++) X.blockOn(K, 1031 + (i & 1 ? 12 : -12), f - (i >> 1) * 16, 23, 15, { z: 12 + (i >> 1), mt: { ...NEARB, tex: 'none', b: 3.1 } }); for (const i of [0, 1]) X.blockOn(K, 1200, f - i * 16, 31, 15, { z: 12 + i, mt: { ...NEARB, tex: 'none', b: 3.1 } }); X.blockOn(K, 692, f, 38, 20, { z: 8, mt: { ...NEARB, tex: 'none', b: 3.1 } });
  over(B, (G) => { K2.trap(G, 32, 128, f, f + 32); K2.trap(G, 688, 784, f, f + 32); torn(G, 800, f, 1); torn(G, 992, f, -1); G.slab(quad(748, 32, 292, 10), M.oak, { z: 18, bev: 2.4, h: 3.4, uv: (a, b) => [a, b] }); for (const x of [793, 840, 904, 968, 1028]) G.slab(quad(x - 6, 30, 12, 15), X.IRON, { z: 22, bev: 1.6 }); });
  face(B, 320, 528, Y, 24, { l: 52 }); brazier(K, 296, f, 58, { r: 180 }); K.stones(inRect(1050, 296, 124, f - 296), [1050, 296, 1174, f], { ...DEEPB, b: 2.6 }, { ch: [9, 11], cl: [15, 25], z: -6, seed: 8, tone: 0.7, gone: 0 }); for (const [x, y] of [[1096, f], [1112, f], [1104, f - 15]]) keg(K, x, y); B.torch(1152, f - 36, { r: 120 });  colours(B, [[646, f, 236, 42, 122], [80, f, 206, 36, 104]]);
  B.back(); flags(B); return soaked(B, fin(B, storms(B, fires(B, { crows: [[604, f - 228, 1], [900, 28, 1]], embers: [[200, 700]], beast: [[96, 1500, 1]], drips: [[840, 216, 398], [968, 216, 398], [120, f - 44, f], [540, f - 44, f]] })))); };

// ---------------------------------------------------------------- 7y  the Barbican: the outwork's yard, the great flight down its whole height on its arches, the king on horseless guard
const barbican = (r) => { const B = night(r, { under: 'arches' }), K = B.K, P = B.P, F = 768, G = f;
  // the bastion's inner face, that the gallery runs along; its arches over the yard
  jetWall(K, 16, 366, 32, F, { z: -18 }); K.slab(quad(360, 32, 14, F - 32), TRIMB, { z: -8, bev: 3, h: 4, t: (x, y) => (mod(F - y, 24) < 1 ? -1.3 : 0) }); for (const y of [196, G + 60, 590]) course(K, 16, 366, y); X.putlogs(K, 60, 350, G + 12, 72); for (const [x, y] of [[250, 330], [120, 540]]) X.embrasure(K, x, y, 34, 78, { kind: 'loop', trim: TRIMB, mt: DEEPB, r: 70 });
  K2.parapet(K, 374, 1264, F, { h: 60 }); 
  // the outer gate's two drums at the yard's far side, and the wall between them with his head on it
  W2.drumTower(K, 1186, 150, 380, F, { strings: [500, 640], z: -10 }); W2.drumTower(K, 936, 120, 420, F, { strings: [530, 650], z: -12 }); jetWall(K, 990, 1118, 470, F, { z: -20 }); crenels(K, 992, 1116, 470, { z: -14 }); kingHead(K, 1054, 600, 40, { z: -10, mt: W2.own(KING) }); for (const [x, y] of [[936, 562], [1186, 556], [1186, 684]]) W2.slitLamp(K, x, y, 26);
  brazier(K, 876, F, 60, { r: 200 }); brazier(K, 1130, F, 60, { r: 200 }); brazier(K, 92, F, 58, { r: 190 }); B.torch(76, G - 90, { r: 130 }); face(B, 672, 752, 704, 40, { l: 40 }); brazier(K, 712, 704, 54, { r: 170 }); W2.crate(K, 214, F, 58, 34, { open: 1 }); X.stacked(K, 420, F, [2, 1], 36, 19, { mt: { ...NEARB, b: 3 } });
  B.back(); cloths(P, [[936, 458, 44, 74]]); standStatue(P.back, king({ stance: 'sword', mat: 'iron', H: 150, seed: 5, plinth: { h: 24 } }), 808, F, { sx: 6, sy: 4 }); flags(B); return soaked(B, fin(B, storms(B, fires(B, { rain: [[640, 1280, 0, slope, 1]], crows: [[1186, 362, -1], [936, 402, 1]], embers: [[820, 1180]], drips: [[384, 700, F], [640, F - 60, F], [866, 470, F], [1106, 440, F]] })))); };

// ---------------------------------------------------------------- 82  the High Walk and the Alarm Loft
const highWalk = (r) => { const B = night(r), K = B.K, P = B.P, Y = 304; 
  K2.parapet(K, 16, 768, f); K2.parapet(K, 832, 1072, Y); K2.parapet(K, 1136, 1264, f); for (const [x, h] of [[132, 226], [560, 240], [734, 210], [1190, 226]]) S2.pinnacle(K, x, f, h, 26, { z: 2 });
  X.alarm(K, 360, f, 78, 112);
  // stone brought up for the walls and never laid: over it, in the wind
{ const mt = { ...HT(), R: KST, b: KST.length * 0.3 }; squared(K, 480, 528, f - 32, f, { mt, z: 24 }); squared(K, 528, 592, f - 64, f, { mt, z: 26 }); squared(K, 592, 624, f - 32, f, { mt, z: 24 }); }
  // the loft: four oak posts, braced, a steep roof of shingles over the great bell
  const st = { sq: 1, wob: 0, rough: 0 }; for (const x of [852, 1052]) { K.timber(x, Y, x, 110, 12, M.oak, { ...st, z: 8 }); K.timber(x + (x < 952 ? 6 : -6), 176, x + (x < 952 ? 58 : -58), 118, 7, M.oak, { ...st, z: 9 }); K.slab(quad(x - 11, Y - 9, 22, 9), TRIMB, { z: 14, bev: 2, h: 3 }); } for (const x of [900, 1004]) K.timber(x, Y - 4, x, 112, 7, M.oakD, { ...st, z: -2 }); K.slab(quad(832, 104, 240, 13), M.oak, { z: 18, bev: 2.4, h: 3.4, uv: (a, b) => [a, b] });
  K2.slates(K, 822, 1082, 106, 74, { z: 12 }); K.slab([[946, 34], [952, 2], [958, 34]], thorn, { z: 24, bev: 2 }); S2.bell(K, 952, 122, 92, 104, { z: 10, vee: 17, mt: { R: E.iron, b: 2.9, amp: 4.6, tex: 'none', rim: E.iron[5] } }); S2.rope(K, 1026, 118, Y - 30, { sally: Y - 92 }); K.timber(1026, 116, 994, 116, 4, X.IRON, { ...st, z: 22 });
  face(B, 832, 1072, Y, 40, { l: 60 }); brazier(K, 228, f, 58, { r: 190 }); brazier(K, 640, f, 58, { r: 190 }); brazier(K, 876, Y, 54, { r: 160 }); brazier(K, 1160, f, 58, { r: 170 }); colours(B, [[470, f, 230, 42, 120]]);
  B.back(); flags(B); return soaked(B, fin(B, storms(B, fires(B, { crows: [[560, f - 242, 1], [132, f - 228, -1]], embers: [[200, 700]], beast: [[84, 1600]], drips: [[824, 116, 304], [1080, 116, 304], [300, f - 44, f], [520, f - 44, f], [700, f - 44, f]] })))); };

// ---------------------------------------------------------------- 85  the Beacon Tower: a roof with a cage of fire on it, and the stair up to it round an open well
const beaconTower = (r) => { const B = night(r, { plat: 'boards', under: 'corbels' }), K = B.K, P = B.P, F = 768, R = f;
  jetWall(K, 16, 624, R + 8, F, { z: -16 }); machic(K, 16, 392, R + 14, -8); for (const y of [R + 96, F - 150]) course(K, 16, 624, y); K.stones((x, y) => x >= 392 && x < 624 && y > R - 44 && y < R + 10, [392, R - 44, 624, R + 10], { ...NEARB, b: 2.6 }, { ch: [14, 14], cl: [26, 40], z: -16, seed: 9, tone: 0.7, gone: 0 }); K2.parapet(K, 16, 624, R, { z: -14 }); for (const x of [44, 602]) S2.pinnacle(K, x, R - 10, 190, 26, { z: -4 });
  for (const [x, y] of [[104, 600], [250, 600]]) X.embrasure(K, x, y, 44, 104, { trim: TRIMB, mt: DEEPB, r: 96 }); X.beacon(B, 238, R, { r: 42 }); cordwood(K, 82, R, 62, 40); cordwood(K, 330, F, 90, 56);
  W2.harpoons(K, 186, F, 4); B.torch(424, F - 118); B.torch(60, F - 118); dado(K, 16, 624, F, 44); colours(B, [[352, R, 200, 36, 104]]); over(B, (G) => K2.trap(G, 48, 144, F, F + 32));
  B.back(); flags(B); return soaked(B, fin(B, storms(B, fires(B, { gale: [[0, 640, 20, R - 20]], crows: [[602, R - 202, -1], [44, R - 202, 1]], beast: [[90, 1400, 1]], drips: [[270, R + 20, F], [470, R + 104, F]] })))); };

// ================================================================ within the wall
// the wall of a tower or a casemate; o.drum: the inside of a round one, going away into the dark at both sides
// (the lamps of the wing: 'brass' the chambers' sconces, 'iron' a torch in an iron arm where the work is, each with a pool of light about it wide enough to work by)
const pool = (B, x, y, o = {}) => { B.P.lamps.push({ in: B.storey(x, y), x, y: y + 2, z: 40, r: o.r ?? 184, k: o.k ?? 2, rake: 1, free: 1 }); };
const walls = (B, o = {}) => { const brass = B.torch, iron = o.lamps === 'iron'; B.torch = (x, y, q = {}) => { if (iron) Mason.prototype.torch.call(B, x, y, { r: 196, k: 2.7, ...q }), B.P.lamps[B.P.lamps.length - 1].free = 1; else { brass.call(B, x, y, { z: q.z, r: 150 }); B.P.lamps[B.P.lamps.length - 1].free = 1; pool(B, x, y, q); } return B; }; W(B, 0); if (o.drum !== 0) B.K.tint((x, y, z) => { const u = abs(x + 0.5 - B.P.W / 2) / (B.P.W / 2); return z < 12 && u > 0.62 ? -1.5 * ((u - 0.62) / 0.38) ** 1.3 : 0; }); };
const strings = (K, x0, x1, ...L) => { for (const y of L) course(K, x0, x1, y); };
// the foot of a wall: a stone plinth, not the house's panelling
const plinth = (K, x0, x1, y) => { K.slab(quad(x0, y - 26, x1 - x0, 5), FB.HTL, { z: -4, bev: 1.8, h: 2.6 }); K.stones(inRect(x0, y - 21, x1 - x0, 21), [x0, y - 21, x1, y], FB.HT, { ch: [21, 21], cl: [34, 58], z: -8, seed: x0 + y, tone: 0.6, gone: 0, roll: 0.6 }); };
const beams = (K, x0, x1, y, step = 64, o = {}) => { for (let x = x0 + step / 2; x < x1; x += step) { K.slab(quad(x - 6, y, 12, 16), M.oak, { z: 8, bev: 2.4, h: 3, uv: () => [0, 0], t: -0.6 }); if (o.brace !== false) { K.timber(x, y + 14, x, y + 44, 5, M.oak, { sq: 1, wob: 0, rough: 0, z: 2, t: -0.6 }); } } K.tint((x, b, z) => (x >= x0 && x < x1 && b >= y && b < y + 54 && z < 14 ? -1.3 * (1 - (b - y) / 54) : 0)); };
const dusk = (B, L, k = 1.3) => { for (const [y0, y1] of L) B.dusk(16, B.P.W - 16, y0, y1, k); };
// a lantern on its chain from what is over it; and the arch a mason throws in a great thickness of wall to carry what stands on it
const lamp = (B, x, y, top, o = {}) => { C.lantern(B, x, y, top, { r: 150, ...o }); B.P.lamps[B.P.lamps.length - 1].free = 1; pool(B, x, y + 8, { r: 190, k: 2, ...o }); };
// the stones a beam's end is still held by: d the way the beam goes out of them
const bed = (K, x, y, d) => { for (const [a, b, w, h] of [[-26, -15, 26, 11], [-9, -17, 22, 12], [-30, -4, 24, 11], [-28, 7, 28, 12], [-3, 6, 17, 11]]) K.slab(quad(d > 0 ? x + a : x - a - w, y + b, w, h), { ...NEARB, b: 2.1 + 0.6 * hash(a, x) }, { z: 9, bev: 2.2, h: 3 }); };
const relief = (G, cx, foot, w, h) => { const r = w / 2, sp = foot - h + r, mt = { ...FB.HT, b: FB.HT.b - 0.7 }, n = round(PI * (r + 6) / 19), I = arch(cx, foot, w, h, 0.5); G.stones(I, [cx - r - 1, foot - h - 1, cx + r + 1, foot], { ...FB.HWD, b: FB.HWD.b + 0.1 }, { ch: [10, 13], cl: [16, 30], z: 5, seed: cx, gone: 0, tone: 1.3, roll: 1.2 });
  for (let i = 0; i < n; i++) { const a = PI * (i + 0.05) / n, b = PI * (i + 0.95) / n, P = (t, q) => [cx - cos(t) * q, sp - sin(t) * q], o = r + 13 + (i % 2) * 3; G.slab([P(a, r - 1), P(a, o), P((a + b) / 2, o + 1), P(b, o), P(b, r - 1)], mt, { z: 9, bev: 2.2, h: 3, t: (hash(i, cx) - 0.5) * 0.9 }); } for (const s of [-1, 1]) for (let y = sp + 1, k = 0; y < foot - 4; y += 17, k++) { const q = 12 + (k % 2) * 6; G.slab(quad(s > 0 ? cx + r - 1 : cx - r + 1 - q, y, q, 16), mt, { z: 9, bev: 2.2, h: 3, t: (hash(k, cx, s) - 0.5) * 0.9 }); } G.slab(quad(cx - r - 24, foot - 5, w + 48, 7), mt, { z: 11, bev: 2, h: 3, t: (a) => (mod(a - cx + 400, 34) < 1 ? -1.4 : 0) }); };
const barrels = (K, x, y, rows) => rows.forEach((n, j) => { for (let i = 0; i < n; i++) keg(K, x + (i - (n - 1) / 2) * 27, y - j * 29, 25, 29); });

// ---------------------------------------------------------------- 8e  the Sally Port, and the guard's chamber off its stair: ropes and grapnels, a scaling ladder, shields to carry out
const sallyPort = (r) => { const B = room(r, steel), K = B.K, P = B.P, C = 256; walls(B, { drum: 0, lamps: 'iron' });
  ribs(K, 336, 624, 122, 78, { foot: C }); pier(K, 343, 122, C, { w: 14 }); pier(K, 618, 122, C, { w: 14 }); X.embrasure(K, 480, C - 58, 62, 124, { r: 120, moon: 1 }); plinth(K, 336, 624, C);
  W2.grapnels(K, 364, 436, 146, 3); for (const [x, k] of [[534, 1], [556, 0], [578, 1]]) pavise(K, x, C, k, 5); drum(K, 596, C, 12, 22); for (const y of [f - 3, f - 19]) K.timber(134, y, 234, y, 4.4, M.oak, { sq: 1, wob: 0.2, z: 8 }); for (let x = 141; x < 232; x += 11) K.timber(x, f - 18, x, f - 4, 3, M.pale, { wob: 0, rough: 0, z: 7 }); W2.coil(K, 108, f, 40, 20); B.torch(343, C - 118, { z: 38 }).torch(564, C - 112).torch(44, f - 118).torch(262, 92);
  dusk(B, [[32, 92]]); B.back(); return fin(B, fires(B)); };

// ---------------------------------------------------------------- 87  the West Tower: four stages of the watch's work, numbered, one stair through them and one chain down past them all
const westTower = (r) => { const B = room(r), K = B.K, P = B.P, Y = [f, 768, 1168, 1568], H = 468; timbered(B, () => true, { under: 'corbels' }); free(B); walls(B); for (const y of Y) plinth(K, 16, 624, y); for (const y of Y.slice(0, 3)) beams(K, 16, 624, y + 16, 68);
  // the hoist: its drum under the roof, the chain down through every floor, and what it has on it at each
  chainDrum(K, H, 66, 78, 15, 6); chain(K, H, 82, 1412, { z: 2, big: 1 }); for (const y of Y.slice(0, 3)) { K.slab(quad(H - 16, y - 9, 32, 9), X.IRON, { z: 4, bev: 2 }); K.slab(quad(H - 16, y + 16, 32, 8), M.oak, { z: 12, bev: 2, uv: (a, b) => [a, b] }); } W2.load(K, H, 566, 'cask'); W2.load(K, H, 986, 'bolts'); W2.load(K, H, 1452, 'net');
  // IIII, the top: the lookout's lights, the sheaves of bolts under them
  W2.numeral(K, 66, 262, 4); X.embrasure(K, 144, f - 62, 66, 168, { r: 130 }); X.embrasure(K, 340, f - 62, 66, 168, { r: 130, moon: 1 }); X.embrasure(K, 560, f - 62, 58, 150, { r: 110 }); pier(K, 242, 60, f, { w: 16 }); bolts(K, 126, f, 7, 66); W2.sheaf(K, 542, f, 52, 13, 8, 1, 1); W2.sheaf(K, 548, f - 13, 46, 12, 9, -1, 0); B.torch(242, 226, { z: 40 }).torch(414, 232);
  // III: the cooper, for the tower's water
  W2.numeral(K, 62, 636, 3); X.embrasure(K, 160, 624, 54, 130); cask(K, 66, 768, 52, 66, { hoop: { ...M.iron, b: 2.4 } }); W2.cooper(K, 206, 768); lamp(B, 330, 664, 400); brazier(K, 392, 768, 58, { r: 190 });
  // II: where the hurt lie; clean linen on a line
  W2.numeral(K, 62, 1036, 2); X.embrasure(K, 160, 1010, 54, 140); for (const [x, y] of [[330, 1146], [560, 1146]]) cot(K, x, y); linenLine(K, 292, 430, 1064); K2.bucket(K, 412, 1158, 9); K2.settle(K, 428, 470, 1168); B.torch(560, 1064); branch(K, 74, 1168, 92);
  // I, the foot: its arsenal, his colours the height of the wall
  W2.numeral(K, 596, 1436, 1); X.embrasure(K, 128, 1380, 48, 116); X.embrasure(K, 560, 1366, 46, 110); armsRack(K, 120, 1568, 7, 0); shot(K, 210, 1568, 4, 7); for (const [x, l] of [[506, 5], [534, 7]]) pavise(K, x, 1568, l > 5 ? 0 : 1, l); brazier(K, 567, 1568, 58, { r: 200 }); B.torch(262, 1470); lamp(B, 400, 1440, 1200);
  dusk(B, [[32, 100]]); B.back(); cloths(P, [[338, 1232, 56, 150]]); return fin(B, fires(B)); };
// a cot: a frame of oak on short legs, a straw tick, the blanket thrown back
function cot(K, x, y, o = {}) { const w = o.w ?? 96, z = 6; for (const s of [-1, 1]) K.timber(x + s * (w / 2 - 3), y - (s < 0 ? 26 : 16), x + s * (w / 2 - 3), y + 22, 6, M.oak, { sq: 1, wob: 0, rough: 0, z: z + 8 }); K.slab(quad(x - w / 2, y - 2, w, 8), M.oak, { z: z + 6, bev: 2, h: 3, uv: (a, b) => [a, b] }); K.slab([[x - w / 2 + 5, y - 2], [x - w / 2 + 7, y - 11], [x + w / 2 - 7, y - 11], [x + w / 2 - 5, y - 2]], { R: A.linen, b: 2, amp: 2.4, tex: 'cloth' }, { z: z + 4, bev: 3, h: 5 }); K.slab([[x - w / 2 + 8, y - 10], [x - w / 2 + 12, y - 17], [x - w / 2 + 28, y - 17], [x - w / 2 + 31, y - 10]], { R: A.linen, b: 2.8, amp: 2.4, tex: 'cloth' }, { z: z + 7, bev: 3, h: 5 }); const R = o.red ? VEL : [E.stone[1], E.stone[2], E.stone[3], E.stone[4]]; K.field([x - 14, y - 16, x + w / 2, y + 9], (a, b) => a > x - 10 + 3 * sin(b * 0.6) && a < x + w / 2 - 6 && b > y - 14 + 2 * vnoise(a / 9, x) && b < y + 3 + 4 * vnoise(a / 7, 3, x), (a, b) => z + 9 + 2 * vnoise(a / 6, b / 9, x), { R, b: 1.7, amp: 2.6, tex: 'cloth' }, {}); }
// strips of linen drying on a line
const linenLine = (K, x0, x1, y) => { ropeTo(K, x0, y, x1, y, 5); for (const x of [x0, x1]) K.slab(quad(x - 3, y - 4, 6, 9), X.IRON, { z: 4, bev: 1.4 }); for (let i = 0; i < 7; i++) { const x = x0 + 12 + i * (x1 - x0 - 24) / 6.4, h = 26 + 20 * hash(i, 5), Y = y + 4 * sin((x - x0) / (x1 - x0) * PI); K.field([x - 6, Y, x + 6, Y + h], (a, b) => abs(a + 0.5 - x - sin(b / 7 + i)) < 4.6 && b < Y + h - 2 * hash(a, i), (a, b) => 3 + 1.4 * sin(a * 0.9 + i), { R: A.linen, b: i % 3 === 1 ? 1.9 : 2.5, amp: 2.4, tex: 'cloth' }, {}); } };

// ---------------------------------------------------------------- 7w  the Postern Head, its trap over the leap shaft
const posternHead = (r) => { const B = room(r, { ...steel, under: 'wall' }), K = B.K, P = B.P; walls(B, { drum: 0, lamps: 'iron' }); colonnade(K, [176, 338, 500, 662], 158, 104, f, { pier: { w: 18 } }); ribs(K, 16, 176, 158, 104, { foot: 304 }); plinth(K, 176, 624, f);
  X.embrasure(K, 257, f - 70, 56, 140, { r: 120, moon: 1 }); X.embrasure(K, 562, f - 82, 56, 130, { r: 110 }); armsRack(K, 419, f, 7, 0);
  // sand and water, hung ready along the wall
  for (let i = 0; i < 5; i++) K2.bucket(K, 384 + i * 18, 196, 8); K.slab(quad(374, 186, 92, 5), M.oak, { z: 2, bev: 1.6, uv: (a, b) => [a, b] }); B.torch(96, 212).torch(338, 220, { z: 40 }).torch(500, 220, { z: 40 });
  over(B, (G) => K2.trap(G, 512, 608, f, f + 32)); dusk(B, [[32, 110]]); B.back(); return fin(B, fires(B)); };

// ---------------------------------------------------------------- 7v  the leap shaft's head: the way up is the lit hole in the vault with the chain hanging in it; one bay has come down, and the Siege Bride has come in by it, and set the hall out (bridework.mjs)
const posternFoot = (r) => { const B = room(r), K = B.K, P = B.P, Y = 240; walls(B, { drum: 0 }); colonnade(K, [16, 176, 336], 128, 80, Y, { pier: { w: 16 } }); ribs(K, 336, 496, 128, 80, { foot: Y }); pier(K, 496, 128, Y, { w: 16 }); pier(K, 640, 128, Y, { w: 16 }); ribs(K, 1056, 1264, 128, 80, { foot: Y }); pier(K, 1056, 128, Y, { w: 16 }); plinth(K, 16, 1008, Y); plinth(K, 1136, 1264, Y);
  for (const x of [96, 416]) X.embrasure(K, x, Y - 58, 58, 106, { r: 110, moon: x < 200 ? 1 : 0 }); X.embrasure(K, 1160, Y - 58, 58, 106, { r: 110, moon: 1 });
  // the fallen bay: the wall open behind it, the springers left on the piers, its ribs and its webbing on the floor; and dressed for a church door
  X.breach(K, [[704, 150], [728, 96], [712, 60], [820, 52], [852, 84], [866, 150], [838, 196], [760, 206]], { r: 190, seed: 14, k: 1.1 }); X.rubble(K, 676, 868, Y, 34, { seed: 5, peak: 0.45 }); pier(K, 890, 176, Y, { w: 16 }); cracks(K, [[866, 130, -0.3, 60], [704, 120, 3, 40], [886, 176, -1.4, 40]], 6);
  BR.door(K, [[712, 150], [716, 106], [724, 70], [744, 52], [782, 46], [818, 50], [842, 72], [852, 104], [858, 148]], [790, 196]);
  // the leap: light down it, the chain, the iron collar round the hole
  chain(K, 544, 4, 132, { z: 8, big: 1 }); K.timber(542, 131, 540, 138, 2.4, X.IRONL, { z: 9, wob: 0, rough: 0 }); K.P.lamps.push({ x: 544, y: 22, z: 60, r: 170, k: 1.25, key: 3 }); for (const x of [494, 594]) K.slab(quad(x - 5, 32, 10, 26), X.IRON, { z: 12, bev: 2 });
  // the altar and whoever is to be at it, the guests on their benches, the cake, the board, what people have brought
  BR.altar(K, 256, Y); BR.priest(K, 226, Y); BR.lectern(K, 226, Y); BR.guests(K, 402, Y, [0, 1, 2]); BR.guests(K, 508, Y, [3, 4, 5]); BR.cake(K, 596, Y); BR.board(K, 594, 112); BR.paint(K, 652, Y); BR.presents(K, 970, Y); BR.butt(K, 40, Y, 1); BR.butt(K, 878, Y, -1);
  for (const [a, b] of [[16, 176], [336, 496], [496, 640]]) BR.swag(K, a + 10, 140, b - 10, 140, 20, { from: 5 }); BR.strewn(K, 330, 690, Y, 26);
  for (const x of [176, 336, 640, 1056]) B.torch(x, Y - 96, { z: 38, r: 150 }); for (const x of [256, 440]) P.lamps.push({ x, y: Y - 60, z: 60, r: 120, k: 0.8, key: 1 });
  // the vault under the walk, where the Menagerie's stair comes up: a lamp, the keepers' hooks, straw off their boots
  B.torch(796, 316, { z: 30, r: 150 }); W2.crate(K, 822, f, 40, 26); G2.straw(K, 776, 860, f, 5, 8); over(B, (G) => FB.carpet(G, 306, 676, Y));
  dusk(B, [[32, 70]]); B.back(); return fin(B, fires(B, { gale: [[690, 1000, 60, 200]] })); };

// ---------------------------------------------------------------- 7x  the Casemates: an engine at its port, laid on the city; the one beside it has been hit
const casemates = (r) => { const B = room(r, { ...steel, under: 'corbels' }), K = B.K, P = B.P, xs = [272, 472, 672, 872, 1024]; walls(B, { drum: 0, lamps: 'iron' }); colonnade(K, xs, 166, 120, f, { pier: { w: 22 } }); ribs(K, 1024, 1264, 166, 120, { foot: 304 }); pier(K, 1258, 166, 304, { w: 16 }); plinth(K, 272, 1024, f);
  for (const x of [372, 772]) X.embrasure(K, x, f - 58, 136, 124, { kind: 'port', r: 170, splay: 12 }); X.embrasure(K, 572, f - 78, 60, 152, { r: 130, moon: 1 }); X.embrasure(K, 948, f - 78, 60, 152, { r: 130 }); X.embrasure(K, 1144, 226, 60, 130, { r: 120, moon: 1 });
  W2.springald(K, 372, f); W2.wreck(K, 778, f); cracks(K, [[712, 262, 2.6, 60], [832, 232, -0.5, 60]], 4); X.scorch(K, 772, 190, 80, 1.1); X.rubble(K, 806, 858, f, 14, { seed: 4 }); shot(K, 448, f, 3, 7); cauldron(K, 948, f, { r: 18, up: 22 }); W2.coil(K, 648, f, 36, 18);
  for (const x of xs.slice(0, 5)) B.torch(x, 226, { z: 44, r: 160 }); B.torch(66, 304 - 102).torch(1214, 304 - 102);
  dusk(B, [[32, 110]]); B.back(); return fin(B, fires(B)); };

// ---------------------------------------------------------------- 8c  the East Breach: the storm comes in where the wall was
const eastBreach = (r) => { const B = room(r, { ...steel, under: 'corbels' }), K = B.K, P = B.P; walls(B, { drum: 0, lamps: 'iron' }); plinth(K, 16, 624, f); pier(K, 44, 60, f, { w: 16 });
  X.breach(K, [[84, 176], [126, 96], [176, 98], [206, 58], [318, 66], [334, 128], [384, 168], [370, 262], [392, 330], [300, 352], [150, 352], [92, 322], [112, 250]], { r: 260, k: 1.1, seed: 4 }); cracks(K, [[384, 150, -0.5, 70], [92, 250, 2.6, 50], [318, 70, -1.2, 40], [380, 300, 0.7, 60]], 5);
  K.timber(84, 136, 372, 98, 10, M.oak, { sq: 1, z: -4, wob: 0.6, rough: 0.12 }); bed(K, 92, 135, 1); bed(K, 362, 99, -1); X.rubble(K, 84, 380, f, 52, { peak: 0.6, seed: 4 }); X.shore(K, 128, f, 176, -1, 14); B.torch(470, f - 152).torch(580, 100);
  B.back(); return soaked(B, fin(B, fires(B, { rain: [[96, 372, 1, slope, 1]], gale: [[80, 620, 90, 320]], drips: [[210, 142, f - 40], [330, 128, f - 40]] })), 90, 420); };

// ---------------------------------------------------------------- 8b  the East Tower: rough core masonry, a stair of solid stone, loops; the fletcher's bench at its foot
const eastTower = (r) => { const B = room(r, { ...steel, ...rough }), K = B.K, P = B.P, F = 768; free(B, (q) => q.x === 12); walls(B, { lamps: 'iron' }); plinth(K, 408, 624, f); beams(K, 16, 624, f + 18, 68);
  X.embrasure(K, 512, f - 62, 62, 160, { r: 130, moon: 1 }); for (const [x, y] of [[96, 580], [232, 560]]) X.embrasure(K, x, y, 44, 116, { kind: 'loop', r: 100 });
  pavise(K, 492, f, 0, 5); pavise(K, 520, f, 1, 6); W2.fletcher(K, 566, F, { wheel: false }); shot(K, 60, F, 3, 7); W2.sheaf(K, 128, F, 50, 13, 8, 1, 1); W2.sheaf(K, 150, F, 48, 13, 6, -1, 0); W2.sheaf(K, 138, F - 13, 46, 12, 9, 1, 0); B.torch(592, f - 140).torch(166, F - 128).torch(420, F - 190); brazier(K, 330, F, 58, { r: 190 });
  over(B, (G) => { K2.trap(G, 368, 464, F, F + 32); relief(G, 128, 348, 150, 128); }); dusk(B, [[32, 100]]); B.back(); return fin(B, fires(B)); };

// ---------------------------------------------------------------- 84  the Winch House: the great portcullis drawn up into its slot, the wheel that lifts it, the windlasses that hold it
const winchHouse = (r) => { const B = room(r, { ...steel, under: 'wall' }), K = B.K, P = B.P, Y = 320, C0 = 648; walls(B, { drum: 0, lamps: 'iron' }); K2.roof(K, [170, 330, 480, 816, 966, 1126], 32); plinth(K, 16, 480, f); plinth(K, 816, 1264, f);
  { const G = arch(C0, Y, 176, 262, 0.6), bx = [C0 - 89, Y - 263, C0 + 89, Y]; K.erase(G, bx); K.stones(G, bx, FB.HWD, { ch: [15, 17], cl: [26, 44], z: -30, seed: 3, gone: 0, tone: 0.6 }); K.tint((x, y, z) => (z < -20 && G(x, y) && y < Y && x > bx[0] && x < bx[2] ? -0.6 : 0)); ring(K, C0, Y, 176, 262, 0.6, 0, 7, -6, 16, FB.HTD); ring(K, C0, Y, 176, 262, 0.6, 7, 16, -2, 16, FB.HT); X.portcullis(K, C0, 64, 152, 132, { z: -20 });
    for (const s of [-1, 1]) K.slab(quad(C0 + s * 62 - 6, 150, 12, Y - 150), M.oak, { z: -14, bev: 2, h: 3, uv: (a, b) => [b, a] }); K.slab(quad(C0 - 74, 224, 148, 10), M.oak, { z: -12, bev: 2, h: 3, uv: (a, b) => [a, b] }); G2.cog(K, C0 - 14, 230, 46, 18, { z: -8 }); G2.cog(K, C0 + 44, 270, 20, 9, { z: -4, a: 0.2 }); K.slab(disc(C0 - 14, 230, 9), X.IRONL, { box: box(C0 - 14, 230, 10), z: 2, bev: 3 }); }
  for (const s of [-1, 1]) { const cx = C0 + s * 104, cy = X.windlass(K, cx, Y, 74, 15, { chain: 1, z: 10 }); X.pulley(K, C0 + s * 52, 74, 13, 4); for (const q of [-9, 9]) chain(K, C0 + s * 52 + q, 78, q * s < 0 ? 86 : cy - 14, { z: q * s < 0 ? -12 : 6, big: 1 }); }
  // the wheel two men walked, and its rope to the hoist over the west hole; the winch crew's fire
  for (const q of [-1, 1]) { K.timber(1000 + q * 46, f, 1000 + q * 5, f - 78, 9, M.oak, { sq: 1, wob: 0, z: 2 }); K.slab(quad(1000 + q * 46 - 13, f - 7, 26, 7), M.oak, { z: 8, bev: 2, uv: (a, b) => [a, b] }); } treadwheel(K, 1000, f - 76, 62); K.slab(disc(1000, f - 76, 8), X.IRONL, { box: box(1000, f - 76, 9), z: 34, bev: 3 });
  fire(B, 318, f, 92, 62, { top: 168, r: 210, sh: 36 }); K2.laid(K, 176, 248, f, 32, [['cup', 190], ['jug', 206], ['dish', 226, 2]], {}); for (const [x, m] of [[206, 0], [424, 0], [890, 1], [1122, 0]]) X.embrasure(K, x, f - 80, 50, 126, { r: 110, moon: m });
  X.pulley(K, 80, 74, 13, 10); K.timber(80, 86, 80, 280, 2.4, X.ROPE, { z: 10, wob: 0, rough: 0 }); W2.load(K, 80, 286 + 24, 'net'); armsRack(K, 1106, f, 5, 0); W2.coil(K, 842, f, 40, 18); B.torch(496, f - 160).torch(800, f - 160).torch(948, f - 214).torch(1196, f - 130).torch(140, f - 170); face(B, 480, 816, Y, 28, { l: 56 }); over(B, (G) => K2.trap(G, 32, 128, f, f + 32));
  dusk(B, [[32, 84]]); B.back(); arms(B); return fin(B, fires(B)); };

// ---------------------------------------------------------------- 83  the Gate Passage: loops on him from both sides, holes over him, the king in iron to watch it done
const gatePassage = (r) => { const B = room(r, steel), K = B.K, P = B.P, V = 160; walls(B, { drum: 0, lamps: 'iron' }); colonnade(K, [150, 306, 462, 618], 244, 74, f, { pier: { w: 20 } }); plinth(K, 150, 624, f);
  niche(K, 384, f, 58, 116); for (const x of [228, 384, 540]) { if (x !== 384) X.embrasure(K, x, f - 62, 48, 104, { kind: 'loop', r: 90 }); K.slab(quad(x - 24, V, 48, 16), FB.HTL, { z: 10, bev: 2.4, h: 4 }); K.slab(quad(x - 14, V, 28, 11), { ...FB.HTD, b: 0.4 }, { z: 12, bev: 1 }); for (const q of [-7, 0, 7]) K.slab(quad(x + q - 1, V, 3, 13), X.IRON, { z: 14, bev: 1 }); }
  stains(K, [[56, 60, 250, 9], [86, 40, 300, 14], [112, 70, 240, 8], [228, V + 14, 60, 9], [540, V + 14, 70, 10]], 1.3); shot(K, 270, f, 2, 6); brazier(K, 178, f, 54, { r: 170 }); brazier(K, 562, f, 54, { r: 170 });
  B.torch(306, 262, { z: 40, k: 1.7 }).torch(462, 262, { z: 40, k: 1.7 }); dusk(B, [[V, 210]]); B.back(); standStatue(P.back, king({ stance: 'halberd', mat: 'iron', crest: 'none', H: 88, seed: 12 }), 384, f, { sx: 5, sy: 3 }); return fin(B, fires(B, { drips: [[86, 170, f], [228, V + 16, f]] })); };

// ---------------------------------------------------------------- 8a  the Inner Gate: brought down on itself; only the head of its arch shows over the fall
const innerGate = (r) => { const B = room(r, { ...steel, under: 'none' }), K = B.K, P = B.P; walls(B, { drum: 0, lamps: 'iron' }); free(B); plinth(K, 16, 560, f); X.embrasure(K, 96, 206, 60, 136, { r: 130, moon: 1 });
  const C0 = 404, w = 164, h = 150, G = arch(C0, f, w, h, 0.62), bx = [C0 - w / 2 - 1, f - h - 1, C0 + w / 2 + 1, f]; K.erase(G, bx); K.stones(G, bx, { ...FB.HWD, b: FB.HWD.b + 0.3 }, { ch: [12, 15], cl: [18, 32], z: -20, seed: 5, gone: 0, tone: 1, roll: 1.6 }); ring(K, C0, f, w, h, 0.62, 0, 7, -4, 16, FB.HTD); ring(K, C0, f, w, h, 0.62, 7, 17, 0, 16, FB.HT); cracks(K, [[420, f - 164, -1.2, 60], [486, f - 90, -0.4, 50], [330, f - 120, 2.4, 40]], 8);
  for (const [a, b, c, d] of [[334, f - 30, 372, f - 108], [452, f - 26, 470, f - 98], [396, f - 60, 440, f - 92]]) K.timber(a, b, c, d, 11, M.oak, { sq: 1, z: 0, wob: 0.5, rough: 0.12 }); X.rubble(K, C0 - 116, C0 + 116, f, 92, { seed: 9, peak: 0.55, each: 150 }); X.rubble(K, C0 - 66, C0 + 70, f, 74, { seed: 3, peak: 0.5, each: 130, z: 12 }); X.stacked(K, 40, f, [2, 1], 34, 18, { mt: FB.HT });
  B.torch(44, f - 118).torch(530, f - 140); pool(B, 404, f - 130); brazier(K, 140, f, 58, { r: 190 }); dusk(B, [[32, 100]]); B.back(); cloths(P, [[190, 70, 46, 116]]); return fin(B, fires(B)); };

// ---------------------------------------------------------------- 81  the Gate Tower: the machine of the great portcullis up under its roof, its weights hanging the tower's whole height
const gateTower = (r) => { const B = room(r, steel), K = B.K, P = B.P, F = 768; walls(B, { lamps: 'iron' }); plinth(K, 330, 624, F); plinth(K, 16, 190, f); free(B, (q) => q.x === 2);
  X.embrasure(K, 300, 288, 52, 118, { r: 120 }); X.embrasure(K, 584, 288, 48, 118, { r: 120, moon: 0 }); X.embrasure(K, 470, 650, 74, 150, { r: 160, moon: 0 }); X.embrasure(K, 96, f - 60, 46, 130, { r: 100, moon: 1 });
  // the drum on its beams, the train of wheels that turns it; two weights of iron down in the dark on their chains
  for (const y of [98, 112]) K.slab(quad(250, y, 374, 11), M.oak, { z: y < 100 ? -2 : 4, bev: 2.4, h: 3, uv: (a, b) => [a, b] }); for (const x of [262, 612]) K.slab([[x - 9, 122], [x + 9, 122], [x + 6, 142], [x - 6, 142]], FB.HTL, { z: 6, bev: 2.4, h: 4 }); chainDrum(K, 458, 80, 150, 22, 10); G2.cog(K, 346, 84, 40, 15, { z: 12 }); G2.cog(K, 288, 72, 18, 8, { z: 10, a: 0.2 }); for (const x of [346, 288]) K.slab(disc(x, x > 300 ? 84 : 72, 6), X.IRONL, { box: box(x, x > 300 ? 84 : 72, 7), z: 22, bev: 2.4 });
  for (const [x, y] of [[412, 520], [508, 356]]) { chain(K, x, 100, y - 112, { big: 1, z: 2 }); weight(K, x, y); } B.torch(236, 250).torch(388, F - 132).torch(596, F - 128).torch(596, 420); W2.coil(K, 560, F, 56, 26); barrels(K, 352, F, [2]); K.timber(600, F - 2, 612, F - 74, 5, M.pale, { wob: 0.2, z: 4 });
  over(B, (G) => { K2.trap(G, 416, 512, F, F + 32); relief(G, 74, 750, 84, 84); }); dusk(B, [[32, 70]]); B.back(); return fin(B, fires(B)); };
// a weight: a bar of cast iron as long as a man and no wider than his shoulders
const weight = (K, x, y) => { K.slab(quad(x - 11, y - 100, 22, 100), { ...M.iron, b: 1.5 }, { z: 2, bev: 4, h: 6, t: (a, b) => ((y - b) % 25 < 2 ? -0.9 : 0) }); K.slab(quad(x - 13, y - 104, 26, 7), X.IRON, { z: 5, bev: 2, h: 3 }); K.slab(quad(x - 13, y - 5, 26, 6), X.IRON, { z: 5, bev: 2, h: 3 }); K.field([x - 6, y - 118, x + 6, y - 102], (a, b) => abs(hypot(a + 0.5 - x, b + 0.5 - y + 110) - 5) < 1.5, () => 5, X.IRON, {}); };

// ---------------------------------------------------------------- 80  the Fallen Inner Stair: its sockets and its handhold go on down the wall; what it was lies at the bottom, and a timber flight has been set up over it
const fallenStair = (r) => { const B = room(r, { under: 'corbels' }), K = B.K, P = B.P, F = 768; timbered(B, () => true, { under: 'corbels' }); walls(B, { lamps: 'iron' }); plinth(K, 16, 624, f); plinth(K, 330, 624, F);
  X.breach(K, [[190, 190], [214, 128], [262, 116], [280, 62], [372, 58], [388, 120], [436, 156], [412, 232], [424, 300], [330, 330], [240, 318], [232, 250]], { r: 220, seed: 31 }); X.breach(K, [[440, 486], [474, 440], [560, 428], [574, 486], [610, 530], [594, 640], [604, 716], [520, 730], [506, 640], [470, 580]], { r: 210, seed: 11 }); cracks(K, [[430, 150, -0.2, 90], [196, 200, 2.8, 80], [600, 560, 0.4, 20], [440, 470, -2, 70], [262, 330, 2, 40]], 7);
  W2.scars(K, 40, 506, 15, 1); X.rubble(K, 204, 420, f, 36, { seed: 2 }); X.rubble(K, 520, 622, F, 74, { seed: 6, peak: 0.8 }); X.rubble(K, 266, 430, F, 42, { seed: 8, peak: 0.3 }); X.rubble(K, 24, 150, F, 40, { seed: 12, peak: 0.4 }); X.shore(K, 452, f, 150, 1, 12); B.torch(560, f - 126).torch(120, f - 132).torch(64, F - 124); B.torch(420, F - 176); over(B, (G) => K2.trap(G, 160, 256, F, F + 32));
  dusk(B, [[32, 70]]); B.back(); return soaked(B, fin(B, fires(B, { rain: [[190, 440, 1, slope, 1], [430, 612, 1, slope, 1]], gale: [[180, 620, 110, 300], [380, 620, 470, 660]] })), 200, 470); };

// ---------------------------------------------------------------- 86  the Bolt Store: sheaves by the shelf, and the burnt engine kept for its iron
const boltStore = (r) => { const B = room(r, steel), K = B.K, P = B.P, D = 320; walls(B, { drum: 0 }); K2.roof(K, [130, 292, 454, 610], 32); plinth(K, 16, 352, f); plinth(K, 352, 624, D);
  W2.sheaves(K, 372, 612, [198, 244, 290], D, ['31b3', '3 13', 'j3 1']); W2.wreck(K, 240, f, { char: 1 }); X.embrasure(K, 206, f - 108, 60, 130, { r: 130 }); W2.crate(K, 96, f, 64, 32); W2.crate(K, 96, f - 32, 32, 32);
  lamp(B, 66, 216, 48); lamp(B, 318, 200, 48); B.torch(532, 104); face(B, 352, 624, D, 28, { l: 54 }); dusk(B, [[32, 84]]); B.back(); arms(B, [124, 116, 32]); return fin(B, fires(B)); };

// ---------------------------------------------------------------- 8f  the Masons' Loft: the crane with its last block still hanging, the drawing it was cut for on the wall over it
const masonsLoft = (r) => { const B = room(r, { plat: 'boards' }), K = B.K, P = B.P, F = 768, LIME = { R: E.stone, b: 3.5, amp: 3, tex: 'none' }; timbered(B); walls(B); plinth(K, 16, 624, F); X.embrasure(K, 574, 590, 56, 140, { r: 110 }); X.embrasure(K, 230, 580, 48, 120, { r: 110, moon: 0 }); X.embrasure(K, 90, 430, 50, 120, { r: 110 });
  for (const x of [300, 470, 604]) { K.timber(x, F, x, f + 12, 10, M.oak, { sq: 1, z: -2, wob: 0.3 }); K.timber(x, f + 60, x + (x > 500 ? -44 : 44), f + 14, 7, M.oak, { sq: 1, z: 0, wob: 0.2 }); } K.slab(quad(232, f + 12, 392, 11), M.oak, { z: 6, bev: 2.2, h: 3, uv: (a, b) => [a, b] });
  X.crane(K, 420, F, 300, 104, 1, { hang: 616, bw: 48, bh: 30, load: false }); ashlar(K, 533, 646, 50, 30, LIME); for (const [x, y] of [[482, F], [524, F], [504, F - 24]]) ashlar(K, x + 14, y, 40, 24, LIME, 0); ashlar(K, 336, F, 42, 24, LIME, 0);
  // over it the drawing floor: windows, the setting-out on the wall, a pinnacle half cut on its banker
  X.embrasure(K, 302, f - 66, 58, 150, { r: 130, moon: 1 }); X.embrasure(K, 536, f - 66, 58, 150, { r: 130 }); W2.chart(K, 419, f - 84, 92, 112, W2.windowPlan); W2.bench(K, 419, f, 70, { h: 30 }); S2.pinnacle(K, 408, f - 30, 48, 20, { z: 14, mt: LIME }); K.timber(436, f - 32, 452, f - 34, 3, M.pale, { z: 20, wob: 0 }); K.slab(quad(429, f - 38, 9, 8), M.oak, { z: 21, bev: 2 });
  B.torch(238, f - 120).torch(594, f - 128).torch(44, 560 - 96); lamp(B, 372, F - 190, 404); lamp(B, 160, 520, 32, { r: 120 }); dusk(B, [[32, 96]]); B.back(); return fin(B, fires(B)); };
// a block squared and tooled: its drafted margin, the chisel's strokes across its face; the lewis in its head where it hangs
const ashlar = (K, x, y, w, h, mt, hung = 1) => { K.slab(quad(x - w / 2, y - h, w, h), mt, { z: 14, bev: 3, h: 5, t: (a, b) => { const e = min(a - x + w / 2, x + w / 2 - 1 - a, b - y + h, y - 1 - b); return e < 4 ? 0.3 : e < 5 ? -1.1 : (mod(a * 2 + b, 7) < 1.4 ? -0.8 : 0) + (vnoise(a / 9, b / 7, x) - 0.5) * 0.7; } }); if (hung) { K.slab(quad(x - 4, y - h - 6, 8, 9), X.IRON, { z: 22, bev: 1.6 }); } };

// ---------------------------------------------------------------- 89  the Watch Tower: what has moved into its head, and how far down it can reach; the watch's harpoons, and their drawing of it
const watchTower = (r) => { const B = room(r, { under: 'corbels' }), K = B.K, P = B.P, F = 768; timbered(B, () => true, { under: 'corbels' }); walls(B, { lamps: 'iron' }); plinth(K, 16, 480, F); free(B, (q) => q.x === 6); beams(K, 16, 624, f + 16, 68, { brace: false });
  X.breach(K, [[50, 170], [84, 96], [70, 24], [440, 22], [452, 92], [490, 128], [456, 190], [382, 206], [340, 252], [262, 218], [196, 262], [120, 232]], { r: 280, k: 1.2, seed: 5 }); X.breach(K, [[470, 520], [512, 446], [600, 424], [622, 500], [600, 588], [622, 652], [540, 676], [486, 610]], { r: 200, seed: 23 }); cracks(K, [[470, 110, 0.2, 90], [66, 160, 2.6, 40], [360, 214, 1.4, 90], [170, 244, 1.8, 60], [480, 560, 2.7, 90]], 3); K.timber(40, 96, 500, 62, 10, M.oak, { sq: 1, z: -2, wob: 0.8, rough: 0.12 });
  bed(K, 52, 96, 1); bed(K, 488, 63, -1); X.scorch(K, 330, 300, 130, 1.3); X.claws(K, 490, 190, 110, -1); X.claws(K, 380, 236, 76, 1); X.nest(K, 128, 330, f, 62, { seed: 4, spears: [[0.72, 54, -1.1]] }); for (const [x, s, k] of [[196, 1, 1], [226, 1.1, 0], [252, 0.9, 1]]) X.egg(K, x, f - 26, s, 14, k); W2.carcass(K, 366, f, { n: 3, h: 46, seed: 5, gone: 1 });
  X.embrasure(K, 108, 596, 56, 140, { r: 130 }); X.embrasure(K, 562, f - 64, 48, 140, { r: 110 }); X.claws(K, 420, 560, 190, 1); X.claws(K, 226, 556, 120, 1); X.scorch(K, 440, 640, 100, 1.2); W2.harpoons(K, 418 - 14, F, 2, 104); W2.chart(K, 344, 640, 92, 78, W2.wyvernPlan); X.rubble(K, 484, 600, 704, 26, { seed: 3 }); B.torch(126, F - 112).torch(272, F - 100).torch(508, f - 130); over(B, (G) => K2.trap(G, 224, 320, F, F + 32));
  B.back(); return soaked(B, fin(B, fires(B, { rain: [[60, 480, 1, slope, 1], [470, 624, 1, slope, 1]], gale: [[40, 620, 50, 230], [460, 620, 440, 640]] })), 60, 520); };

// ---------------------------------------------------------------- 8g  the Guard Room: the one warm room on the wall
const guardRoom = (r) => { const B = room(r), K = B.K, P = B.P, D = 320; walls(B, { drum: 0 }); K2.roof(K, [60, 200, 344, 488, 616], 32); plinth(K, 16, 448, f); plinth(K, 448, 624, D);
  fire(B, 372, f, 92, 62, { top: 166, r: 240, sh: 38 }); K2.laid(K, 144, 288, f, 32, [['jug', 160], ['cup', 178], ['dish', 198, 2], ['light', 218], ['cup', 234], ['dish', 254, 1], ['cup', 274]]); K2.settle(K, 84, 138, f); coats(K, 52, 124, f - 84, 5); K.slab(quad(46, f - 96, 84, 6), M.oak, { z: 18, bev: 2, h: 3, uv: (a, b) => [a, b] }); for (const x of [56, 114]) { K.slab(quad(x, f - 90, 5, 14), M.oak, { z: 14, bev: 1.4 }); } X.embrasure(K, 222, f - 96, 54, 118, { r: 110 }); X.embrasure(K, 556, D - 104, 48, 104, { r: 100 });
  cot(K, 520, D - 20, { red: 1, w: 104 }); kitbag(K, 594, D, '', 8); helm(K, 462, D); W2.crate(K, 592, D, 40, 24); lamp(B, 150, 206, 48); B.torch(474, D - 110); face(B, 448, 624, D, 28, { l: 58 });
  dusk(B, [[32, 84]]); B.back(); arms(B); return fin(B, fires(B)); };

// ---------------------------------------------------------------- 8d  the way up to the Wyvern: what it did to the last ones who tried
const lastApproach = (r) => { const B = room(r, { under: 'corbels' }), K = B.K, P = B.P, F = 768, L = 576; walls(B, { lamps: 'iron' }); plinth(K, 336, 624, F); plinth(K, 16, 320, L);
  X.breach(K, [[244, 206], [296, 138], [320, 60], [420, 52], [456, 26], [588, 40], [616, 150], [596, 236], [622, 330], [560, 410], [506, 396], [462, 452], [380, 430], [348, 350], [284, 330], [300, 262]], { r: 330, k: 1.25, seed: 9 }); cracks(K, [[262, 214, 2.8, 90], [388, 424, 2, 90], [560, 400, 1.1, 90], [300, 116, -2.2, 50]], 13); X.scorch(K, 200, 380, 150, 1.5); X.scorch(K, 500, 620, 130, 1.2); X.claws(K, 226, 420, 118, 1); X.claws(K, 596, 470, 120, -1); X.claws(K, 130, 210, 100, 1);
  X.rubble(K, 344, 500, F, 40, { seed: 3 }); W2.carcass(K, 86, L, { n: 6, h: 60, seed: 11, gone: 3 }); X.rubble(K, 150, 236, L, 22, { seed: 7, z: 20 }); W2.harpoon(K, 398, F - 16, 432, F - 84, 14); W2.harpoon(K, 258, L - 4, 286, L - 52, 14); X.lostHelm(K, 268, L); X.embrasure(K, 566, 650, 54, 120, { r: 130 }); B.torch(492, F - 178).torch(60, L - 112).torch(58, f - 112).torch(584, F - 110);
  over(B, (G) => relief(G, 168, 750, 150, 112)); B.back(); return soaked(B, fin(B, fires(B, { rain: [[256, 620, 1, slope, 1]], gale: [[240, 620, 80, 420]], beast: [[150, 1100]], embers: [[330, 600]] })), 300, 624); };

// ---------------------------------------------------------------- 8i  the Roost: what the Wyvern kept, in the hollow of its nest
const roost = (r) => { const B = room(r), K = B.K, P = B.P; walls(B, { lamps: 'iron' }); X.breach(K, [[182, 170], [222, 132], [236, 62], [330, 58], [356, 36], [420, 74], [430, 140], [470, 182], [436, 256], [440, 322], [220, 326], [214, 250]], { r: 300, k: 1.3, seed: 21 }); cracks(K, [[446, 150, -0.3, 80], [196, 160, 2.9, 70], [430, 300, 0.8, 60]], 9); X.scorch(K, 92, 250, 110, 1.4); X.scorch(K, 560, 240, 110, 1.4); X.claws(K, 100, 120, 120, 1); X.claws(K, 548, 130, 110, -1);
  X.nest(K, 268, 386, f, 50, { seed: 8 }); K.tint((x, y, z) => { const u = (x + 0.5 - 328) / 34, v = (y - f + 2) / 40, q = u * u + v * v; return q < 1 && y < f && z > 0 ? -2.8 * min(1, (1 - q) * 2.2) : 0; }); for (const [x, s0, k] of [[286, 1.1, 1], [302, 0.9, 0], [364, 1.2, 1]]) X.egg(K, x, f - 20, s0, 14, k); W2.carcass(K, 96, f, { n: 4, h: 54, seed: 3, gone: 2 }); W2.carcass(K, 556, f, { d: -1, n: 2, h: 34, seed: 9, gone: 9 }); X.rubble(K, 556, 616, f, 18, { seed: 5, z: 20 }); X.lostHelm(K, 466, f, 12, -1); X.rubble(K, 416, 470, f, 20, { seed: 6 }); W2.harpoon(K, 462, f - 6, 488, f - 58, 8); B.torch(56, f - 118).torch(584, f - 118);
  B.back(); return soaked(B, fin(B, fires(B, { rain: [[190, 450, 1, slope, 1]], gale: [[180, 620, 80, 300]], beast: [[120, 900, 1]] })), 150, 500); };

// ---------------------------------------------------------------- the small rooms: the fonts, the wayrings, the strong rooms
const chamber = (fn, o = {}) => (r) => { const B = room(r, o.S), K = B.K, P = B.P; walls(B, { drum: 0 }); if (!o.bare) { ribs(K, 16, 176, 160, 100, { foot: f }); ribs(K, 176, 464, 160, 118, { foot: f }); ribs(K, 464, 624, 160, 100, { foot: f }); for (const x of [176, 464]) pier(K, x, 160, f, { w: 20 }); plinth(K, 16, 624, f); } const D = fn(B, K, P) || {}; dusk(B, [[32, 100]]); B.back(); (B.then || []).forEach((g) => g(P)); arms(B); return fin(B, fires(B, { ...D })); };
const lampsAt = (B, ...L) => { for (const x of L) B.torch(x, 230, { z: 32 }); };
// (the blood font's own booth stands in the middle bay, 110 wide and 200 high: everything else keeps clear of it)
const watchFont = chamber((B, K) => { X.embrasure(K, 96, f - 66, 58, 150, { moon: 1 }); X.embrasure(K, 544, f - 66, 58, 150); (B.then ||= []).push((P) => { for (const s of [-1, 1]) standStatue(P.back, king({ stance: 'rest', mat: 'iron', crest: 'none', side: s, H: 92, seed: 7 + s }), 320 + s * 96, f, { sx: 5, sy: 3 }); shield(P.back, 320, 92, { w: 40, livery: 'red' }); }); lampsAt(B, 176, 464); });
const hoardFont = chamber((B, K) => { X.embrasure(K, 320, 166, 104, 104, { splay: 12, r: 170 }); X.embrasure(K, 96, f - 80, 40, 90, { kind: 'loop' }); X.embrasure(K, 544, f - 80, 40, 90, { kind: 'loop' }); lampsAt(B, 176, 464); barrels(K, 96, f, [3, 2]); bolts(K, 514, f, 6, 62); hideRack(K, 232, f); hideRack(K, 408, f); });
// a wet hide stretched on its frame, ready to be hung over the hoarding
const hideRack = (K, x, f) => { for (const s of [-1, 1]) K.timber(x + s * 23, f, x + s * 19, f - 78, 6, M.oak, { sq: 1, wob: 0.2, z: 6 }); for (const y of [f - 74, f - 14]) K.timber(x - 25, y, x + 25, y, 5, M.oak, { sq: 1, wob: 0, z: 9 }); X.hide(K, x - 17, f - 71, 34, 52, 12); };
const eastFont = chamber((B, K) => { X.embrasure(K, 96, f - 72, 60, 160); X.embrasure(K, 544, f - 72, 60, 160, { moon: 1 }); (B.then ||= []).push((P) => { for (const s of [-1, 1]) standStatue(P.back, king({ stance: 'halberd', mat: 'bronze', crest: 'none', side: -s, H: 100, seed: 18 + s }), 320 + s * 96, f, { sx: 5, sy: 3 }); cloths(P, [[320, 58, 44, 104, { livery: 'black' }]]); }); lampsAt(B, 176, 464); });
// the west ring: the watch's warming room, a fire and its colours; the east ring: a gun bay, an engine at its port
const ringWest = chamber((B, K) => { K2.roof(K, [60, 216, 424, 580], 32); fire(B, 104, f, 92, 62, { top: 168, r: 220, sh: 36 }); K2.settle(K, 178, 232, f); coats(K, 412, 492, f - 128, 5); X.embrasure(K, 552, f - 72, 60, 150, { r: 130, moon: 1 }); (B.then ||= []).push((P) => cloths(P, [[320, 62, 62, 128]])); B.torch(236, f - 146).torch(392, f - 146); }, { bare: 1 });
const ringEast = chamber((B, K) => { X.embrasure(K, 546, f - 62, 116, 116, { kind: 'port', r: 160, splay: 10 }); W2.springald(K, 546, f); shot(K, 606, f, 2, 7); X.embrasure(K, 320, 176, 104, 108, { splay: 12, r: 190 }); X.embrasure(K, 100, f - 72, 60, 150); lampsAt(B, 176, 464); barrels(K, 112, f, [2, 1]); });
// the paymaster's hole in the wall: the garrison's silver, and a ledge nobody looks up at
const payChest = chamber((B, K) => { W2.crate(K, 96, f, 62, 36, { open: 1 }); W2.crate(K, 544, f, 64, 32); strongbox(K, 270, f, 44, 26); strongbox(K, 326, f, 36, 22); ledgers(K, 60, f - 112, 76, 1, 2); X.embrasure(K, 544, f - 110, 40, 90, { kind: 'loop' }); lampsAt(B, 176, 464); });
const tower8 = (B, K) => { X.embrasure(K, 96, f - 96, 40, 90, { kind: 'loop' }); lampsAt(B, 176, 400); };
const gaolHole = chamber((B, K) => { tower8(B, K); W2.crate(K, 224, f, 54, 32, { open: 1 }); cot(K, 332, f - 22, {}); });
const darkHole = chamber((B, K) => { tower8(B, K); X.stacked(K, 150, f, [3, 2, 1], 36, 20, { mt: { ...FB.HT, b: 3 } }); pavise(K, 300, f, 0, 5); pavise(K, 340, f, 1, 6); bolts(K, 392, f, 5, 60); });

// ---------------------------------------------------------------- 8h  the Wyvern's Walk: two drum towers and the wall between them under the open sky; what it has burnt, what it has carried up there to eat, and its nest on the taller head
// (the room keeps its unseen ceiling: only the sky is painted there)
const wyvernsWalk = (r0) => { const r = Object.create(r0), g = (r0.at(0, 0), r0.g.slice()); for (let y = 0; y < 2; y++) for (let x = 1; x < r0.w - 1; x++) g[y * r0.w + x] = TI.AIR; r.g = g; const B = night(r), K = B.K, P = B.P, T = 320, post = (x, y0, y1, mt = M.oak, o = {}) => K.timber(x, y1, x, y0, 9, mt, { sq: 1, wob: 0, rough: 0, z: 6, ...o }), CH = { ...M.oakD, R: E.hall.slice(0, 5), b: 1.5 };
  W2.drumTower(K, 448, 236, 96, T, { strings: [190, 268], z: -10 }); W2.drumTower(K, 1472, 236, 132, T, { strings: [214, 276], z: -10 }); for (const [x, y] of [[404, 150], [488, 216], [1430, 176], [1512, 238]]) W2.slitLamp(K, x, y); X.nest(K, 1346, 1598, 122, 66, { seed: 4, z: 8, spears: [[0.72, 54, -1.1], [-0.7, 40, -2]] }); for (const [x, q] of [[1440, 1], [1462, 1.15], [1488, 0.95]]) X.egg(K, x, 86, q, 4, 0); X.claws(K, 1534, 150, 110, -1); X.claws(K, 366, 168, 100, 1); X.scorch(K, 500, 200, 110, 1.5); X.scorch(K, 1390, 260, 90, 1.3);
  for (const [a, b] of [[16, 384], [512, 1408], [1536, 1904]]) K2.parapet(K, a, b, f); K2.parapet(K, 384, 512, T); K2.parapet(K, 1408, 1536, T); K.tint((a, b, z) => (b > T - 38 && b < T && ((a >= 384 && a < 512) || (a >= 1408 && a < 1536)) && z > -4 && z < 12 ? -1.5 : 0)); for (const [x, h] of [[96, 226], [246, 206], [1676, 210], [1828, 232]]) S2.pinnacle(K, x, f, h, 26, { z: 2 });
  // the hoardings' frames, up from the walk: what the ledges are laid on, half of it charcoal already
  for (const [a, b, y, c] of [[576, 672, 144, 0], [688, 832, 256, 1], [896, 1024, 192, 0], [1088, 1232, 256, 1], [1248, 1344, 144, 0]]) { const mt = c ? CH : M.oak; for (const x of [a + 10, b - 10]) post(x, y + 7, f, mt); K.timber(a + 10, f - 60, b - 10, y + 40, 6, mt, { sq: 1, wob: 0, rough: 0, z: 3 }); if (y < 200) K.timber(b - 10, f - 60, a + 10, y + 40, 6, mt, { sq: 1, wob: 0, rough: 0, z: 3 }); K.timber(a + 4, f - 58, b - 4, f - 58, 7, mt, { sq: 1, wob: 0, rough: 0, z: 8 }); for (const [x, d] of [[a + 10, 1], [b - 10, -1]]) K.timber(a + 2, y + 9, b - 2, y + 9, 6, mt, { sq: 1, wob: 0, rough: 0, z: 5 }), K.timber(x, y + 46, x + d * 28, y + 12, 6, mt, { sq: 1, wob: 0, rough: 0, z: 7 }); if (c) X.scorch(K, (a + b) / 2, f - 30, 90, 1.4); }
  // its table: what it brought up, and what came up after it
  W2.carcass(K, 160, f, { n: 6, h: 60, seed: 11, gone: 3 }); W2.carcass(K, 1748, f, { d: -1, n: 5, h: 54, seed: 6, gone: 2 }); X.rubble(K, 536, 590, f, 24, { seed: 3 }); X.rubble(K, 1348, 1404, f, 26, { seed: 8 }); for (const [x, d] of [[330, 1], [866, 1], [1064, -1], [1620, -1]]) W2.harpoon(K, x, f - 8, x + d * 26, f - 70, 14); X.lostHelm(K, 880, f); X.lostHelm(K, 1388, T, 12, -1); W2.harpoons(K, 1842, f, 2); shot(K, 1044, f, 4, 7);
  brazier(K, 300, f, 58, { r: 190 }); brazier(K, 1640, f, 58, { r: 190 }); brazier(K, 960, f, 58, { r: 200 }); brazier(K, 420, T, 52, { r: 170 }); colours(B, [[208, f, 236, 42, 122], [1716, f, 226, 42, 112]]);
  face(B, 384, 512, T, 48, { l: 52 }); face(B, 1408, 1536, T, 48, { l: 52 }); B.back(); flags(B); return soaked(B, fin(B, storms(B, fires(B, { gale: [[0, P.W, 20, 340]], crows: [[96, f - 238, 1], [1828, f - 244, -1]], embers: [[700, 830], [1100, 1230]] })))); };

const ROOM = { ramparts_8h: wyvernsWalk, ramparts_88: hoarding, ramparts_7z: bastion, ramparts_7y: barbican, ramparts_82: highWalk, ramparts_85: beaconTower, ramparts_8e: sallyPort, ramparts_87: westTower, ramparts_7w: posternHead, ramparts_7v: posternFoot, ramparts_7x: casemates, ramparts_8c: eastBreach, ramparts_8b: eastTower, ramparts_84: winchHouse, ramparts_83: gatePassage, ramparts_8a: innerGate, ramparts_81: gateTower, ramparts_80: fallenStair, ramparts_86: boltStore, ramparts_8f: masonsLoft, ramparts_89: watchTower, ramparts_8g: guardRoom, ramparts_8d: lastApproach, ramparts_8i: roost,
  ramparts_d2: ringWest, ramparts_d3: ringEast, ramparts_d4: watchFont, ramparts_d5: hoardFont, ramparts_d6: eastFont, ramparts_d7: payChest, ramparts_d8: gaolHole, ramparts_dark: darkHole };
export const has = (r) => !!ROOM[r.id], paint = (r) => ROOM[r.id](r);
