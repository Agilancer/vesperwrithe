// The Castle Keep (src/areas/keep.js), every room but the Seneschal's painted whole on the mason (tools/art/mason.mjs): the
// castle's stone and light (spirework.mjs) with a household in it (keepparts.mjs): oak roofs, woven hunts, hounds, casks, hearths.
import * as K2 from './keepparts.mjs';
import * as S2 from './spireparts.mjs';
import { face, fin as fin0, clearOf, free, own, W, altar, stalls, votive } from './spire.mjs';
import { kingHead, KING, TRIMB, NEARB, DEEPB, WALLB, VEL, velv, thorn, GIL, GILD, jetWall, course, dado, dados, ribs, colonnade, wheel, shaft, pier, storm, niche, king, chain, corona, coronaLamp, branch, brazier, sconce, drape, cloths, mk, standStatue, stains, lineBox, vee, M, E, F, A, GD, BZ, IR, Img, hash, clamp, vnoise, lerp, quad, disc, inRect, arch, TILE, candle, mod, box } from './spirework.mjs';
import { small } from '../mason.mjs';
import { shield } from '../heraldry.mjs';
import { armsRack, hearth, ledgers } from '../phobos/barbican.mjs';
import { books, libLadder } from '../phobos/wardwork.mjs';
import { cauldron, chainDrum, cordwood, bolts } from '../phobos/approach.mjs';
import { pan, ham, flitch, plait, harp } from '../phobos/dukes.mjs';
import { coats, helm, drum } from '../phobos/barracks.mjs';
import { sackOn, cask } from '../town_goods.mjs';
const fin = (B, a) => { strung(B); return fin0(B, a); };
const { sin, cos, abs, max, min, floor, ceil, round, sqrt, hypot, PI } = Math, f = 368;
// a hearth of the castle's own stone, his shield over it; its logs and irons here, its flames the game's
const fire = (B, x, foot, w, h, o = {}) => { B.late0 = []; hearth(B, x, foot, w, h, { near: { ...NEARB, b: 2.7 }, trim: TRIMB, r: 200, ...o }); for (const g of B.late0) g(); B.late0 = []; if (o.arms !== false) (B.arms ||= []).push([x, (o.top ?? foot - h - 90) + 20, o.sh ?? 34]); };
const strung = (B) => { if (process.env.STRUNG) for (const l of B.P.lights) if (!clearOf(B, l.x - 8, l.y - 8, l.x + 8, l.y + (l.lamp === 2 ? 24 : 6), 6)) console.log('  a light on a flight', B.r?.id || '', l.x, l.y, l.lamp); };
const arms = (B, ...L) => { for (const [x, y, w, k] of [...(B.arms || []), ...L]) shield(B.P.back, x, y, { w, livery: k || 'red' }); };
const flames = (B) => ({ embers: undefined, fires: B.hearths.map((h) => [h.x, h.y - 6, 1]) });
const lancet = (K, x, foot, h = 150, o = {}) => storm(K, x, foot, 40, h, { r: 130, ...o });
const sacks = (K, x, y, n, sd = 0) => { for (let i = 0; i < n; i++) sackOn(K, x + i * 17, y, F.cream, { h: 20 + 5 * hash(i, sd), hw: 9, z: 6 + i }); };

// ---------------------------------------------------------------- 93  the gate passage, under its gate chamber
const passage = (r) => { const B = mk(r), K = B.K, P = B.P; W(B, f - 58); dado(K, 16, 1264, f, 54);
  for (const xs of [[22, 164, 306, 448, 590], [690, 832, 974, 1116, 1258]]) colonnade(K, xs, 150, 90, f, { pier: { w: 18 } });
  // the gate tower's wall comes down through the vault, its portcullis drawn up in it; the horned king looks down off it
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) K.slab(quad(640 + s * 40 - 7 + (s > 0 ? 0 : 0), 32 + i * 66, 14, 58), TRIMB, { z: 8, bev: 2.6, h: 4 }); (B.more ||= []).push((G) => kingHead(G, 640, 172, 26, { z: 6 }));
  for (const x of [377, 903]) niche(K, x, f, 60, 150); for (const x of [235, 1045]) lancet(K, x, f - 66, 150, { border: 0 }); armsRack(K, 480, f, 7, 0); K2.hound(K, 760, f, 100, -1); K2.hound(K, 1186, f, 100, -1); B.torch(93, 214).torch(519, 206).torch(761, 206).torch(1187, 206);
  B.dusk(16, 1264, 32, 96, 1.2); B.back(); standStatue(P.back, king({ stance: 'halberd', mat: 'iron', crest: 'none', H: 104, seed: 12 }), 377, f, { sx: 5, sy: 3 }); standStatue(P.back, king({ stance: 'halberd', mat: 'iron', crest: 'none', side: -1, H: 104, seed: 14 }), 903, f, { sx: 5, sy: 3 }); arms(B, [93, 150, 34], [1187, 150, 34]); return fin(B, { motes: [[100, 1180, 120, 340, 8]] }); };

// ---------------------------------------------------------------- 94  the grand stair: four flights a side, the hounds on its landings
const grandStair = (r) => { const B = mk(r, { fade: [80, 300] }), K = B.K, P = B.P; W(B, 1568 - 58); dados(B, 46);
  storm(K, 500, 500, 116, 330, { n: 3, vee: 1, r: 260 }); storm(K, 480, 1306, 104, 240, { n: 3, vee: 1, r: 250 }); storm(K, 80, 700, 56, 210, { n: 2 }); storm(K, 80, 1500, 56, 210, { n: 2 });
  K2.tapestry(K, 500, 672, 200, 172, 0); K2.hound(K, 580, 976, 104, -1); K2.hound(K, 66, 368, 104, 1); brazier(K, 76, 1168, 60, { r: 170, soft: 1 }); niche(K, 566, 1376, 62, 150); K2.hound(K, 560, 1568, 108, -1); branch(K, 416, 1376, 78); branch(K, 416, 576, 78); branch(K, 418, 976, 78);
  B.torch(120, 250).torch(120, 640).torch(120, 1050).torch(120, 1440).torch(480, 1478).torch(400, 1090);
  B.dusk(16, 624, 32, 110, 1.2); B.back(); standStatue(P.back, king({ stance: 'sword', mat: 'iron', crest: 'none', side: -1, H: 104, seed: 31 }), 566, 1376, { sx: 5, sy: 3 }); cloths(P, [[80, 60, 60, 130], [80, 850, 60, 140]]); return fin(B, { rain: [[0, 640, 1]], motes: [[60, 580, 100, 1500, 14]] }); };

// ---------------------------------------------------------------- 95  the guard hall
const guardHall = (r) => { const B = mk(r, { floor: 'flags', plat: 'stone' }), K = B.K, P = B.P; W(B, f - 58); dado(K, 256, 1264, f, 50); K2.roof(K, [300, 470, 640, 810, 980], 32);
  fire(B, 404, f, 84, 62, { top: 176 }); fire(B, 726, f, 84, 62, { top: 176 }); lancet(K, 556, f - 66, 160); lancet(K, 884, f - 66, 160); lancet(K, 1210, f - 76, 150);
  K2.laid(K, 566, 672, f, 32, [['jug', 580], ['cup', 594], ['dish', 612, 2], ['light', 630], ['cup', 644], ['dish', 658, 0]], { runner: 0 }); armsRack(K, 842, f, 8, 0); coats(K, 300, 352, 262, 3); K.timber(478, 262, 536, 262, 5, K2.OAKL, { sq: 1, z: 4, wob: 0 }); for (const x of [486, 506, 526]) helm(K, x, 259); drum(K, 948, f, 13, 26); drum(K, 972, f, 11, 20); bolts(K, 508, f, 6, 66); K2.settle(K, 772, 832, f);
  K2.coffer(K, 1116, f, 60, 34);
  B.torch(640, 180).torch(1072, 296, { r: 150 }).torch(286, 200).torch(940, 230);
  // the murder hole over the east end: its irons, and what has been tipped down it
  stains(K, [[1040, 30, 230, 10], [1074, 30, 300, 14], [1106, 30, 200, 9]], 1.2); chain(K, 1058, 0, 196); chain(K, 1094, 0, 150);
  B.dusk(270, 1264, 32, 110, 1.3); B.back(); arms(B, [1210, 120, 0.1]); cloths(P, [[640, 206, 44, 96], [200, 134, 40, 60]]); return fin(B, { ...flames(B), motes: [[300, 960, 130, 330, 8]] }); };

// ---------------------------------------------------------------- 9f  the oratory
const oratory = (r) => { const B = mk(r, { royal: 1 }), K = B.K, P = B.P; W(B, f - 58); dado(K, 16, 624, f, 54); colonnade(K, [24, 226, 430, 616], 150, 96, f, { pier: { w: 18 } });
  storm(K, 328, f - 72, 128, 210, { n: 3, story: 5, r: 250 }); niche(K, 125, f, 62, 150); niche(K, 523, f, 62, 150); votive(K, 190, f); votive(K, 462, f); B.torch(66, 214); 
  B.dusk(16, 624, 32, 96, 1.2); B.back(); for (const [x, s] of [[125, 'rest'], [523, 'sword']]) standStatue(P.back, king({ stance: s, mat: 'bronze', H: 104, seed: x }), x, f, { sx: 5, sy: 3 }); return fin(B, { rain: [[0, 640, 1]], motes: [[120, 540, 100, 330, 8]] }); };

// ---------------------------------------------------------------- 96  the newel turret, three floors of it
const turret = (r) => { const B = mk(r, { plat: 'stone' }), K = B.K, P = B.P; free(B); W(B, 1168 - 58); dados(B, 46); dado(K, 16, 624, f, 46); dado(K, 16, 624, 768, 46);
  for (const [a, b, y, F0] of [[320, 616, 150, f], [320, 616, 540, 768]]) { ribs(K, a, b, y, 96, { foot: F0 }); pier(K, a, y, F0, { w: 18 }); pier(K, b, y, F0, { w: 16 }); } ribs(K, 24, 330, 940, 110, { foot: 1168 }); pier(K, 24, 940, 1168, { w: 16 }); pier(K, 330, 940, 1168, { w: 18 });
  storm(K, 468, f - 60, 96, 210, { n: 3, vee: 1 }); storm(K, 468, 768 - 60, 96, 210, { n: 3, vee: 1 }); lancet(K, 128, 1168 - 62, 170); lancet(K, 226, 1168 - 62, 170);
  K2.hound(K, 566, f, 104, -1); K2.hound(K, 566, 768, 104, -1); branch(K, 384, f, 78); branch(K, 46, 1168, 78); armsRack(K, 530, 1168, 6, 0); S2.gargoyle(K, 332, 900, -1, { z: 12 });
  B.torch(177, 1010).torch(300, 470).torch(60, 700, { r: 120 }).torch(360, 640, { r: 130 }).torch(540, 1060, { r: 130 }).torch(276, 120).torch(60, 330, { r: 110 }).torch(452, 960, { r: 120 });
  B.dusk(16, 624, 32, 110, 1.2); B.back(); return fin(B, { rain: [[0, 640, 1]], motes: [[60, 600, 80, 1120, 12]] }); };

// ---------------------------------------------------------------- 9h  the muniment room: the keep's charters
const muniments = (r) => { const B = mk(r, { floor: 'boards' }), K = B.K, P = B.P; own(B, '4,19'); own(B, '13,15'); W(B, f - 10); K2.roof(K, [24, 172, 320, 468, 616], 32, { post: 60, r: 40 });
  storm(K, 118, 250, 60, 130, { n: 2 }); books(K, 356, 580, f, 8, { seed: 5, z: -4, wood: K2.OAKL }); libLadder(K, 512, f - 186, f, 1, K2.OAKL); ledgers(K, 220, 150, 90, 3); 
  // the pigeonholes, and the ledger chests stacked on one another
  K.slab(quad(64, 306, 128, 62), K2.OAK, { z: 10, bev: 2, h: 3 }); for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) { const x = 70 + i * 17, y = 313 + j * 18; K.slab(quad(x, y, 14, 14), { ...K2.OAK, b: 0.2, tex: 'none' }, { z: 14, bev: 0.5, t: (a, b) => (b > y + 11 || a > x + 12 ? 1.6 : 0) }); for (let k = 0; k < floor(hash(i, j, 3) * 4); k++) K.slab(disc(x + 4 + (k % 2) * 6, y + 11 - floor(k / 2) * 6, 2.8), { R: E.creamH, b: 2.4, amp: 2.4, tex: 'none' }, { box: box(x + 4 + (k % 2) * 6, y + 11 - floor(k / 2) * 6, 4), z: 16, bev: 1.6 }); } K2.board(K, 60, 196, 303, 6, 20);
  K2.coffer(K, 210, f, 108, 44); K2.coffer(K, 216, f - 44, 98, 42); K2.coffer(K, 208, f - 86, 112, 42); K2.chair(K, 336, f, 60); candle(K, 80, 303, 10, 26); candle(K, 176, 303, 7, 26); P.lamps.push({ x: 128, y: 290, z: 30, r: 130, k: 1.1, key: 1, free: 1 }); B.torch(336, 190).torch(602, 200, { r: 120 }).torch(200, 200, { r: 110 });
  B.dusk(16, 624, 32, 90, 1.2); B.back(); return fin(B, { rain: [[0, 300, 1]], motes: [[80, 580, 100, 330, 8]] }); };

// ---------------------------------------------------------------- 9k  the turret's crown: up out of the stair on to the leads
const crownTop = (r) => { const B = mk(r, { moon: 1, floor: 'flags', plat: 'stone' }), K = B.K, P = B.P, Y = 768; free(B); jetWall(K, 0, 640, Y + 8, 1200, { foot: 1168 - 58 }); dado(K, 16, 624, 1168, 46); ribs(K, 24, 330, 930, 104, { foot: 1168 }); pier(K, 24, 930, 1168, { w: 16 }); pier(K, 330, 930, 1168, { w: 18 }); lancet(K, 176, 1168 - 62, 170); armsRack(K, 60, 1168, 6, 0);
  B.torch(100, 1000).torch(252, 1000).torch(430, 990, { r: 130 }).torch(530, 1090, { r: 120 });
  K2.gable(K, 250, Y, 170, 250, { z: -14 }); lancet(K, 250, Y - 66, 84, { z: -10, r: 90 }); K2.chimney(K, 118, Y - 208, Y, 40, 3, { z: -10 }); K2.chimney(K, 480, Y - 176, Y, 34, 2, { z: -10 }); K2.parapet(K, 16, 640, Y); S2.pinnacle(K, 380, Y, 236, 28, { z: 2 }); S2.pinnacle(K, 36, Y, 190, 26, { z: 2 }); brazier(K, 440, Y, 56, { r: 170 });
  B.back(); return fin(B, { rain: [[0, 640]], smoke: [[105, Y - 230], [131, Y - 230]], crows: [[380, Y - 238, 1], [36, Y - 192, 1]], embers: [[300, 620]] }); };

// ---------------------------------------------------------------- the west battlement walk, and the roof leads
// what stands behind the leads: roofs of slate between their gables, stacks smoking over them
// a garret window with somebody up in it: amber panes behind their leads
const lit = (B, x, y) => { const K = B.K, G = arch(x, y, 16, 32, 0.9); K.slab((a, b) => arch(x, y + 2, 24, 40, 0.9)(a, b) && !G(a, b), TRIMB, { box: [x - 13, y - 40, x + 13, y + 2], z: 0, bev: 1.6, h: 2.4 }); K.glow(G, [x - 9, y - 33, x + 9, y], (a, b) => (mod(a - round(x), 8) === 0 || mod(b - round(y), 9) === 0 ? BZ[0] : GD[b < y - 20 ? 1 : (a + b * 2 - round(x)) % 11 < 4 ? 3 : 2]), -2); B.P.lamps.push({ x, y: y - 12, z: 30, r: 64, k: 0.8, key: 1, free: 1 }); };
const roofs = (B, L, foot) => { const K = B.K, smoke = []; for (const [k, x, a, b, c] of L) { if (k === 'roof') { K2.slates(K, a, b, foot, c, { z: -16 }); for (const q of x || []) { K2.gable(K, q, foot - 34, 52, 74, { z: -8, n: 4 }); lit(B, q, foot - 46); } } if (k === 'gable') { K2.gable(K, x, foot, a, b, { z: -14 }); lancet(K, x, foot - 64, min(100, b * 0.4), { z: -10, r: 100 }); } if (k === 'stack') { K2.chimney(K, x, foot - a, foot, b, c, { z: -12 }); for (let i = 0; i < c; i++) if (i % 2 === 0) smoke.push([round(x + (i - (c - 1) / 2) * (b / c)), foot - a - 22]); } } return smoke; };
const westWalk = (r) => { const B = mk(r, { moon: 1, floor: 'flags', under: 'wall' }), K = B.K, P = B.P, H = 272; const smoke = roofs(B, [['roof', [620], 500, 740, 122], ['roof', [960, 1110], 830, 1230, 134], ['gable', 780, 170, 240], ['stack', 556, 206, 40, 3], ['stack', 1036, 220, 34, 2], ['gable', 210, 150, 266]], f);
  K2.parapet(K, 16, 392, H); K2.parapet(K, 500, 1280, f); for (const [x, y, h] of [[60, H, 210], [330, H, 200], [660, f, 236], [900, f, 236], [1160, f, 236]]) S2.pinnacle(K, x, y, h, 26, { z: 2 }); brazier(K, 250, H, 56, { r: 170 }); brazier(K, 704 + 80, f, 56, { r: 180 }); brazier(K, 1090, f, 56, { r: 170 });
  face(B, 16, 400, H, 46, { l: 64 }); B.back(); return fin(B, { smoke, rain: [[0, 1280]], crows: [[660, f - 238, 1], [900, f - 238, -1], [60, H - 212, 1]], embers: [[480, 1240]] }); };
const leads = (r) => { const B = mk(r, { moon: 1, floor: 'flags', under: 'wall' }), K = B.K, P = B.P; const smoke = roofs(B, [['roof', [150, 260], 84, 420, 124], ['gable', 480, 170, 250], ['stack', 206, 214, 40, 3], ['roof', [1060, 1190], 970, 1290, 136], ['gable', 1350, 180, 262], ['roof', [1610], 1410, 1700, 124], ['stack', 1124, 232, 44, 3], ['stack', 1540, 206, 34, 2], ['roof', [2420], 2190, 2500, 130], ['gable', 2280, 170, 244], ['stack', 2366, 222, 40, 3]], f);
  for (const [a, b, y] of [[16, 576, f], [672, 850, 272], [944, 1728, f], [1856, 2034, 240], [2160, 2560, f]]) K2.parapet(K, a, b, y); for (const [x, y, h] of [[60, f, 220], [340, f, 236], [680, 272, 210], [842, 272, 210], [1010, f, 236], [1250, f, 236], [1500, f, 220], [1866, 240, 190], [2024, 240, 190], [2200, f, 236], [2500, f, 220]]) S2.pinnacle(K, x, y, h, 26, { z: 2 });
  brazier(K, 400, f, 56, { r: 170 }); brazier(K, 1440, f, 56, { r: 170 }); face(B, 672, 848, 272, 44, { l: 58 }); face(B, 1856, 2032, 240, 52, { l: 58 });
  B.back(); return fin(B, { smoke, rain: [[0, 2560]], crows: [[340, f - 238, 1], [1010, f - 238, 1], [1250, f - 238, -1], [2200, f - 238, 1]], embers: [[300, 700], [1300, 1600]] }); };

// ---------------------------------------------------------------- 97  the great chamber: his bed under the gallery, his private stair
const greatChamber = (r) => { const B = mk(r, { royal: 1, floor: 'boards', plat: 'timber' }), K = B.K, P = B.P, G = 208; free(B); W(B, f - 10); K2.panels(K, 208, 624, f, 96); K2.panels(K, 16, 400, G, 60); K2.joists(K, 208, 400, G + 16);
  K2.bed(K, 306, f, 134, 126); K2.tapestry(K, 546, 56, 132, 136, 0); lancet(K, 70, G - 66, 88, { r: 110 }); lancet(K, 160, G - 66, 88, { r: 110 }); sconce(K, 116, 100, { r: 130 }); branch(K, 226, f, 78); sconce(K, 600, 250, { r: 120 }); K2.chair(K, 398, f, 62, { gilt: 1 });
  face(B, 16, 208, G, 100, { l: 60 }); B.dusk(16, 624, 32, 80, 1); B.back(); return fin(B, { rain: [[0, 200, 1]], motes: [[220, 600, 120, 330, 7]] }); };

// ---------------------------------------------------------------- 9a  the chapel and its loft
const chapelLoft = (r) => { const B = mk(r, { royal: 1, plat: 'stone' }), K = B.K, P = B.P, Y = 768; W(B, Y - 58); dados(B, 50); dado(K, 16, 624, f, 50); free(B);
  storm(K, 540, Y - 78, 118, 270, { n: 3, story: 9, r: 260 }); altar(small(K, 540, Y, 0.86), 540, Y); stalls(K, 34, 142, Y);  votive(K, 300, Y); branch(K, 262, Y, 80);
  for (const xs of [[150, 316, 482, 616]]) colonnade(K, xs, 150, 92, f, { pier: { w: 18 } }); storm(K, 400, f - 64, 84, 190, { n: 3, vee: 1 }); K2.tapestry(K, 233, 180, 118, 122, 2); K2.tapestry(K, 550, 180, 96, 122, 0); branch(K, 330, f, 78); branch(K, 470, f, 78); lancet(K, 70, 250, 130);
  B.dusk(16, 624, 32, 100, 1.2); B.back(); cloths(P, [[402, 430, 46, 120], [112, 486, 40, 84]]); return fin(B, { rain: [[0, 640, 1]], motes: [[60, 600, 420, 740, 9]] }); };

// ---------------------------------------------------------------- 9d  the exchequer
const exchequer = (r) => { const B = mk(r, { floor: 'state' }), K = B.K, P = B.P; free(B); own(B, '28,19'); W(B, f - 58); K2.panels(K, 16, 672, f, 92); dado(K, 672, 1264, f, 56); K2.roof(K, [24, 212, 400, 672, 860], 32, { post: 62 });
  books(K, 44, 194, f, 9, { seed: 11, z: -4, wood: K2.OAKL }); libLadder(K, 150, f - 206, f, 1, K2.OAKL); storm(K, 306, f - 104, 78, 160, { n: 2, vee: 1 }); books(K, 426, 648, f - 70, 7, { seed: 23, z: -6, wood: K2.OAKL }); storm(K, 766, f - 104, 84, 160, { n: 3, vee: 1 });
  K2.chequer(K, 448, 624, f, 62); for (const [x, n, s] of [[462, 4, 1], [536, 3, 2], [590, 5, 3]]) K2.coins(K, x, 303, n, s, 20); K2.scales(K, 516, 303, 22); candle(K, 572, 303, 11, 24); candle(K, 456, 303, 7, 24); P.lamps.push({ x: 540, y: 286, z: 36, r: 190, k: 1.3, key: 1, free: 1 });
  K2.chair(K, 536, f - 24, 84, { gilt: 1, w: 30, z: -2 }); K2.coffer(K, 700, f, 60, 34); K2.coffer(K, 706, f - 34, 48, 28); K2.coffer(K, 790, f, 64, 38); sacks(K, 868, f, 3, 5); K2.tapestry(K, 1120, 236, 96, 104, 1); K2.coffer(K, 1090, f, 60, 32);
  B.torch(212, 170).torch(400, 170).torch(672, 170).torch(860, 170).torch(1214, 150).torch(944, 130, { r: 130 }).torch(1160, 104, { r: 120 }); 
  // the keys of the keep, every one on its peg
  K.slab(quad(220, 214, 34, 74), K2.OAKL, { z: 2, bev: 2, h: 3 }); for (let i = 0; i < 9; i++) { const x = 226 + (i % 3) * 10, y = 222 + floor(i / 3) * 22; K.slab(disc(x + 1, y + 2, 3), i % 4 ? thorn : GIL, { box: box(x + 1, y + 2, 4), z: 7, bev: 1.4 }); K.slab(quad(x, y + 4, 2, 10), i % 4 ? thorn : GIL, { z: 7, bev: 0.7 }); K.slab(quad(x + 2, y + 10, 3, 3), i % 4 ? thorn : GIL, { z: 7, bev: 0.7 }); }
  B.dusk(16, 1264, 32, 92, 1.2); B.back(); arms(B, [1214, 176, 34]); return fin(B, { rain: [[0, 900, 1]], motes: [[80, 860, 110, 330, 8]] }); };

// ---------------------------------------------------------------- 98  the well shaft
const wellShaft = (r) => { const B = mk(r, { floor: 'flags', plat: 'timber' }), K = B.K, P = B.P; free(B); W(B, 1056 - 58); 
  // the well itself: a round shaft in the wall's thickness, wet all down
  K.stones(inRect(262, 32, 100, 1160), [262, 32, 362, 1192], { ...DEEPB, b: 1.5 }, { ch: [13, 14], cl: [18, 28], z: -30, seed: 3, tone: 0.8, gone: 0, roll: 0.4 }); for (const x of [256, 362]) K.slab(quad(x - 5, 32, 12, 1160), TRIMB, { z: -6, bev: 3, h: 4, t: (a, b) => (mod(b, 30) < 1 ? -1.5 : 0) }); K.tint((x, y) => (x > 262 && x < 361 ? -1.3 * (abs(x - 312) / 50) ** 2 - 0.4 : 0)); stains(K, [[284, 60, 500, 9], [326, 90, 640, 12], [304, 520, 480, 14], [344, 420, 560, 8], [276, 700, 360, 7]], 0.9);
  K2.wellHead(K, 250, 374, f, { h: 82, to: 880 }); K2.bucket(K, 313, 888, 6);
  // the well-head's floor: a hearth to warm the water; the pails
  fire(B, 502, f, 84, 62, { top: 150 }); K2.hooks(K, 396, 446, 190, (k, x, y, i) => pan(k, x, y, 7, i % 2), 24); K2.bucket(K, 402, f - 18, 8); K2.bucket(K, 588, f - 18, 8); lancet(K, 130, 200, 120); B.torch(200, 200);
  // the first floor: the buttery's overflow, hams and sacks
  K2.hooks(K, 386, 606, 480, (k, x, y, i) => (i % 3 === 0 ? ham(k, x, y, 1) : i % 3 === 1 ? flitch(k, x, y) : plait(k, x, y, 7, i)), 30); K2.cradle(K, 486, 614, 768, 27, 2); cask(K, 460, 768, 26, 34, { z: 6 }); sacks(K, 380, 768, 2, 7); B.torch(386, 580).torch(560, 560).torch(66, 700, { r: 130 }); sacks(K, 196, 768, 3, 2);
  // the foot: chains, and a grating over the water
  for (const [a, b] of [[60, 900], [120, 860], [200, 920]]) chain(K, a, 800, b); lancet(K, 160, 1056 - 80, 100); B.torch(80, 950).torch(236, 940, { r: 130 }).torch(420, 950); cask(K, 404, 1056, 26, 34, { z: 6 }); K2.bucket(K, 436, 1056 - 18, 10); K2.bucket(K, 226, 1056 - 18, 10);
  B.dusk(16, 624, 32, 110, 1.2); B.back(); return fin(B, { ...flames(B), drips: [[290, 780, 1060], [334, 380, 1060], [312, 905, 1060]], water: [[272, 352, 1066, 60]], motes: [[60, 600, 100, 340, 6]] }); };

// ---------------------------------------------------------------- 99  the garderobe stack
const stackRoom = (r) => { const B = mk(r, { floor: 'flags', plat: 'timber' }), K = B.K, P = B.P, Y = 768; free(B); W(B, Y - 58); K2.roof(K, [24, 172, 320, 468, 616], 32, { post: 60, r: 40 });
  K2.panels(K, 16, 624, f, 84); lancet(K, 98, f - 96, 130); lancet(K, 394, f - 96, 130); K2.privy(K, 330, f); K2.privy(K, 440, f); for (const [a, b] of [[276, 296], [484, 504]]) drape(K, a, b, f - 118, f - 4, { z: 12 }); K2.hooks(K, 500, 612, 150, (k, x, y, i) => plait(k, x, y, 6, i + 3), 24); K2.chair(K, 60, f, 60); K2.bucket(K, 130, f - 18, 8); sconce(K, 246, 200); sconce(K, 540, 250); B.torch(172, 170, { r: 130 });
  // its foot: the old kennels, where the grooms sleep now
  for (const x of [84, 434, 506]) { K.slab(arch(x, Y, 62, 60, 0.6), { ...DEEPB, b: 0.7 }, { box: [x - 32, Y - 62, x + 32, Y], z: -14, bev: 3 }); K.slab((a, b) => arch(x, Y, 74, 68, 0.6)(a, b) && !arch(x, Y, 60, 58, 0.6)(a, b), TRIMB, { box: [x - 38, Y - 70, x + 38, Y], z: 4, bev: 2, h: 3 }); K.field([x - 28, Y - 12, x + 28, Y], (a, b) => b > Y - 6 - 5 * sin((a - x + 28) / 56 * PI), (a, b) => -6 + 3 * vnoise(a / 3, b / 2, x), { R: A.ochre, b: 1.6, amp: 2.6, tex: 'cloth' }, { t: (a, b) => (vnoise(a / 6, b / 1.4, 4) - 0.5) * 2 }); for (let i = 0; i < 5; i++) K.timber(x - 26 + i * 13, Y - 1, x - 26 + i * 13, Y - 28, 3, thorn, { z: 2, wob: 0, rough: 0 }); K.timber(x - 30, Y - 28, x + 30, Y - 28, 3, thorn, { z: 3, wob: 0, rough: 0 }); } K2.hound(K, 580, Y, 100, -1); lancet(K, 250, Y - 210, 0 + 90); B.torch(150, 600).torch(470, 640).torch(590, 560, { r: 140 }); K2.bucket(K, 330, Y - 18, 8); lancet(K, 60, 560, 100); lancet(K, 556, 540, 100);
  B.dusk(16, 624, 32, 92, 1.2); B.back(); return fin(B, { rain: [[0, 640, 1]], drips: [[528, 392, Y]], motes: [[60, 600, 420, 740, 6]] }); };

// ---------------------------------------------------------------- 9b  the buttery and the pantry
function buffet(K, x, foot, w = 150) { for (let j = 0; j < 4; j++) { const W = w - j * 32, y = foot - 40 - j * 26, y1 = j ? y + 26 : foot; K.field([x - W / 2, y, x + W / 2 - 1, y1 - 1], () => true, (a) => 10 - j * 3 + 0.9 * sin(a * 0.33), { ...velv, b: 2.1 }, { t: (a, b) => 0.7 * sin(a * 0.33 + 0.9) + (b < y + 2 ? 0.8 : 0) }); K.slab(quad(x - W / 2, y, W, 3), GILD, { z: 14 - j * 3, bev: 1 }); const n = floor((W - 8) / 19); for (let i = 0; i < n; i++) { const X = x - (n - 1) * 9.5 + i * 19; if ((i + j) % 2) K2.cup(K, X, y, 16 - j * 3); else K.slab(disc(X, y - 8, 7), GIL, { box: box(X, y - 8, 8), z: 9 - j * 3, bev: 3, h: 3, t: (a, b) => (hypot(a + 0.5 - X, b + 0.5 - y + 8) < 4 ? -0.8 : 0.3) }); } } }
const buttery = (r) => { const B = mk(r, { floor: 'flags', plat: 'timber' }), K = B.K, P = B.P; own(B, '12,19'); own(B, '40,19'); W(B, f - 58); K2.roof(K, [24, 186, 348, 510, 672, 834, 996, 1258], 32);
  lancet(K, 104, f - 80, 160); K2.cradle(K, 340, 470, f, 26, 3);
  // the bread and the plate in the dresser under the window; the great tuns he can stand on
  K.slab(quad(194, 308, 108, 60), K2.OAK, { z: 8, bev: 2, h: 3 }); for (const [y, k] of [[328, 0], [352, 1]]) { K2.board(K, 196, 300, y, 4, 13, K2.OAKL); for (let i = 0; i < 4; i++) k ? K2.jug(K, 212 + i * 25, y, 13) : K2.dish(K, 212 + i * 25, y, i + 1, 13); } K2.board(K, 188, 308, 303, 6, 22); storm(K, 248, 280, 60, 130, { n: 2 });
  K2.cradle(K, 640, 816, f, 24, 1); for (const x of [652, 700, 760]) K2.cup(K, x, 304, 20); K2.hooks(K, 520, 830, 156, (k, x, y, i) => (i % 4 === 0 ? ham(k, x, y, 1) : i % 4 === 1 ? pan(k, x, y, 8, 1) : i % 4 === 2 ? plait(k, x, y, 7, i) : flitch(k, x, y)), 31); sacks(K, 588, f, 3, 4); cask(K, 850, f, 26, 34, { z: 6 });
  K2.panels(K, 880, 1264, f, 128); buffet(K, 1000, f); K2.tapestry(K, 1156, 116, 150, 110, 1); 
  B.torch(186, 170).torch(510, 176).torch(672, 226).torch(834, 176).torch(560, 262, { r: 120 }).torch(1090, 262).torch(904, 210).torch(1222, 262, { r: 130 }).torch(400, 150, { r: 120 }); B.dusk(16, 1264, 32, 100, 1.2); B.back(); return fin(B, { rain: [[0, 320, 1]], drips: [[728, 330, f]], motes: [[100, 1200, 120, 330, 9]] }); };

// ---------------------------------------------------------------- 9c  the great hall
const greatHall = (r) => { const B = mk(r, { royal: 1, floor: 'state', plat: 'timber', fade: [80, 200] }), K = B.K, P = B.P, Y = 768, D = 720, HX = 1128; own(B, '110,33'); W(B, Y - 58); dado(K, 430, 1904, Y, 60);
  // the roof: oak on oak, the length of the hall
  const xs = [440, 676, 912, 1344, 1580, 1896]; K2.roof(K, [440, 676, 912, 1128, 1344, 1580, 1816, 1896], 32, { r: 92, post: 150 }); K2.roof(K, [24, 160, 296, 432], 32, { r: 40, post: 64 });
  for (const x of [558, 794, 1000, 1256, 1462, 1698]) storm(K, x, 500, 104, 280, { n: 3, vee: 1, r: 260 }); course(K, 432, 1904, 516);
  // the hearth, as wide as a cart, the hounds each side of it, his arms over it
  fire(B, HX, Y, 150, 96, { top: 520, arms: false, r: 300 }); kingHead(K, HX, 582, 24, { z: 12 }); K2.hound(K, HX - 156, Y, 128, 1, { plinth: 26 }); K2.hound(K, HX + 156, Y, 128, -1, { plinth: 26 });
  // the table below the salt
  K2.laid(K, 846, 922, Y, 34, [['jug', 860], ['dish', 878, 2], ['light', 894], ['cup', 908]]); K2.settle(K, 838, 930, Y, 14);
  // the high table under the cloth of estate
  drape(K, 1500, 1652, 526, D - 6, { z: -2 }); K.slab(quad(1486, 512, 180, 12), GIL, { z: 16, bev: 2.6, h: 4 }); K.field([1488, 524, 1664, 552], (a, b) => b < 538 + 8 * abs(sin((a - 1488) / 22 * PI / 2 * 1.0)), (a) => 14 + sin(a * 0.4), { ...velv, b: 2.7 }, { t: (a) => 0.5 * sin(a * 0.4 + 0.8) }); K.after.push((I) => vee(I, 1576, 566, 31, GD, { ink: VEL[0] })); K2.chair(K, 1576, D, 108, { gilt: 1, w: 34, vee: 0, z: 4 }); for (const x of [1520, 1632]) K2.chair(K, x, D, 78, { w: 26, z: 3 });
  K2.laid(K, 1474, 1678, D, 36, [['cup', 1486], ['dish', 1504, 0], ['light', 1526, 3], ['dish', 1546, 1], ['cup', 1562], ['cup', 1590], ['dish', 1606, 2], ['light', 1628, 3], ['jug', 1646], ['cup', 1664]]);
  face(B, 1440, 1712, D, 14, { l: 54 });
  // the cornice over the throne door, on its king's head
  K.slab(quad(1756, 528, 120, 7), TRIMB, { z: 16, bev: 2.4, h: 3 }); K.slab(quad(1760, 535, 112, 4), GILD, { z: 14, bev: 1.2 }); for (let i = 0; i < 3; i++) K.slab(quad(1766 + i * 9, 539 + i * 7, 100 - i * 18, 7), TRIMB, { z: 12 - i * 3, bev: 2, h: 3 }); kingHead(K, 1816, 596, 24, { z: 6 }); niche(K, 1752, Y, 56, 140);
  // the screens under the minstrels' gallery: oak, two ways through to the kitchens, both shut
  K2.panels(K, 16, 432, Y, 210, { b: 1.2 }); for (const x of [176, 330]) { K.slab((a, b) => arch(x, Y, 72, 104, 0.7)(a, b) && !arch(x, Y, 54, 92, 0.7)(a, b), TRIMB, { box: [x - 37, Y - 106, x + 37, Y], z: 6, bev: 2.4, h: 3.4 }); K.slab(arch(x, Y, 54, 92, 0.7), { ...K2.OAKL, b: 1.5 }, { box: [x - 28, Y - 94, x + 28, Y], z: -2, bev: 2, uv: (a, b) => [b, a], t: (a) => (mod(a - x + 90, 11) < 1 ? -1.3 : 0) }); for (const y of [Y - 70, Y - 24]) K.slab(quad(x - 25, y, 40, 5), thorn, { z: 4, bev: 1.4 }); K.slab(disc(x + 17, Y - 44, 4), thorn, { box: box(x + 17, Y - 44, 5), z: 5, bev: 1.6 }); } K2.joists(K, 16, 432, f + 16); K2.panels(K, 16, 432, f, 70);
  for (const x of [92, 228, 364]) lancet(K, x, f - 90, 130); harp(K, 150, f); K2.chair(K, 260, f, 60); drum(K, 330, f, 13, 24);
  for (const x of [1128, 1384, 1640]) { corona(K, x, 500, 50, 32, { n: 9, big: 1 }); coronaLamp(P, x, 500, 58, { r: 250 }); }
  B.torch(440, 610).torch(792, 620).torch(1344, 600).torch(1440, 610).torch(1712, 640).torch(108, 660).torch(254, 660).torch(400, 660).torch(160, 200).torch(296, 200); branch(K, 1460, D, 90); branch(K, 1692, D, 90); branch(K, 1050, Y, 84); branch(K, 1206, Y, 84);
  B.dusk(16, 1904, 32, 190, 1.4); B.back(); standStatue(P.back, king({ stance: 'sword', mat: 'iron', crest: 'none', H: 100, seed: 8 }), 1752, Y, { sx: 5, sy: 3 }); cloths(P, [[676, 236, 60, 170], [912, 236, 60, 170], [1344, 236, 60, 170], [1580, 236, 60, 170], [1816, 236, 56, 160]]); return fin(B, { ...flames(B), rain: [[432, 1920, 1]], motes: [[460, 1860, 120, 720, 14]] }); };

// ---------------------------------------------------------------- 9i  the solar
const solar = (r) => { const B = mk(r, { royal: 1, floor: 'boards' }), K = B.K, P = B.P; free(B); W(B, f - 10); K2.panels(K, 16, 1264, f, 100); K2.roof(K, [300, 432, 624, 912, 1100, 1258], 32, { post: 62 });
  fire(B, 528, f, 92, 66, { top: 120, sh: 40 }); storm(K, 768, f - 74, 132, 208, { n: 3, story: 2, r: 280 }); K2.tapestry(K, 366, 122, 104, 128, 0); K2.tapestry(K, 1006, 122, 150, 128, 1);
  K2.spinning(K, 694, f); harp(K, 868, f); K2.chair(K, 616, f, 66, { gilt: 1 }); K2.chair(K, 440, f, 62); S2.press(K, 1156, f, 70, 128); K2.hound(K, 250, f, 92, 1, { plinth: 16 }); branch(K, 910, f, 80); branch(K, 330, f, 80); sconce(K, 1090, 280); sconce(K, 624, 210); sconce(K, 236, 170);
  B.dusk(16, 1264, 32, 92, 1.1); B.back(); arms(B); return fin(B, { ...flames(B), rain: [[640, 900, 1]], motes: [[260, 1200, 120, 330, 9]] }); };

// ---------------------------------------------------------------- 9j  the murder-hole chamber
const murderHole = (r) => { const B = mk(r, { floor: 'flags' }), K = B.K, P = B.P; W(B, f - 58); K2.roof(K, [24, 172, 320, 468, 616], 32, { post: 60, r: 40 });
  // the drum that lifts the gate, its chain up over a sheave and down through the floor
  chainDrum(K, 176, f - 46, 78, 26); for (const x of [128, 224]) { K.timber(x - 16, f, x, f - 78, 9, K2.OAKL, { sq: 1, z: 8, wob: 0 }); K.timber(x + 16, f, x, f - 78, 9, K2.OAKL, { sq: 1, z: 8, wob: 0 }); } chain(K, 176, 60, f - 72, { big: 1 }); K.timber(110, 74, 440, 74, 10, K2.OAK, { sq: 1, z: 6, wob: 0 }); for (const x of [176, 432]) { K.slab(disc(x, 84, 13), thorn, { box: box(x, 84, 14), z: 12, bev: 3 }); K.slab(disc(x, 84, 4), GIL, { box: box(x, 84, 5), z: 18, bev: 2 }); } chain(K, 432, 92, f, { big: 1 });
  cauldron(K, 326, f, { r: 24, up: 30 }); cauldron(K, 540, f, { r: 24, up: 30 }); P.lamps.push({ x: 326, y: f - 6, z: 20, r: 120, k: 1.2, key: 2, free: 1 }); P.lights.push({ x: 326, y: f - 4, lamp: 2 }); cordwood(K, 252, f, 38, 30); bolts(K, 40, f, 6, 70); armsRack(K, 566, f, 4, 0); lancet(K, 246, f - 90, 150); lancet(K, 388, f - 90, 150);
  B.torch(98, 200).torch(320, 180).torch(480, 200).torch(600, 190, { r: 120 }); stains(K, [[326, f - 64, 60, 8]], 0.8); B.dusk(16, 624, 32, 92, 1.3); B.back(); arms(B); return fin(B, { fires: [[326, f - 8, 0]], embers: undefined, rain: [[200, 440, 1]] }); };

// ---------------------------------------------------------------- 9e  the long gallery of the state apartments, and the guard chamber under it
const longGallery = (r) => { const B = mk(r, { royal: 1, floorAt: (x, y) => (y === 23 ? 'runner' : 'state'), plat: 'stone' }), K = B.K, P = B.P, Y = 768; free(B, (q) => q.Y <= f); for (const q of B.flights) q.under = 'none'; W(B, f - 58, {}); dado(K, 16, 1904, f, 56); dado(K, 16, 1904, Y, 56);
  const xs = [400, 552, 704, 856, 1008, 1160, 1312, 1464, 1616, 1768, 1890]; colonnade(K, xs, 128, 80, f, { pier: { w: 18 } }); const bay = xs.slice(0, -1).map((x, i) => (x + xs[i + 1]) / 2);
  bay.forEach((x, i) => { if (i % 2 === 0) storm(K, x, f - 62, 84, 184, { n: 3, vee: i % 4 === 0 ? 1 : 0, r: 230 }); else if (i < 9) niche(K, x, f, 62, 146); }); branch(K, 590, f, 78); branch(K, 816, f, 78); branch(K, 1122, f, 78); branch(K, 1500, f, 78); branch(K, 1262, f, 78); branch(K, 1734, f, 78);
  lancet(K, 350, f - 66, 130); sconce(K, 100, 84, { r: 130 }); K2.tapestry(K, 250, 200, 120, 104, 2);
  // the guard chamber: low vaults, the table where the war is laid out, the hounds' heads he has taken for horns
  const ys = [24, 212, 400, 588, 776, 964, 1152, 1312]; colonnade(K, ys, 580, 100, Y, { pier: { w: 20 } }); K2.laid(K, 430, 560, Y, 36, [['light', 444, 2], ['cup', 470], ['jug', 540]]);
  for (const x of [118, 494 + 188, 870 + 188]) storm(K, x, Y - 66, 84, 190, { n: 2, r: 220 }); niche(K, 306, Y, 62, 150); niche(K, 870, Y, 62, 150); K2.tapestry(K, 494, 594, 132, 116, 1); K2.tapestry(K, 1232, 600, 110, 112, 0); K2.hound(K, 616, Y, 84, 1, { plinth: 16 }); K2.hound(K, 750, Y, 84, -1, { plinth: 16 }); fire(B, 1770, Y, 110, 74, { top: 560, sh: 40, r: 220 }); K2.settle(K, 1660, 1706, Y); K2.chair(K, 1850, Y, 66); K2.tapestry(K, 1650, 470, 120, 110, 2); armsRack(K, 1572, Y, 7, 0); B.torch(212, 640).torch(400, 640).torch(588, 640).torch(776, 640).torch(964, 640).torch(1152, 640).torch(1330, 600).torch(1660, 640).torch(1880, 640, { r: 130 }); branch(K, 1010, Y, 80); branch(K, 170, Y, 80);
  B.dusk(16, 1904, 32, 100, 1.2); B.back(); const ST = ['sword', 'rest', 'halberd', 'spear']; [1, 3, 5, 7].forEach((i, k) => standStatue(P.back, king({ stance: ST[k], mat: k % 2 ? 'jet' : 'bronze', side: k % 2 ? -1 : 1, H: 104, seed: 50 + k }), bay[i], f, { sx: 5, sy: 3 })); for (const [x, k] of [[306, 0], [870, 1]]) standStatue(P.back, king({ stance: 'halberd', mat: 'iron', crest: 'none', side: k ? -1 : 1, H: 104, seed: 70 + k }), x, Y, { sx: 5, sy: 3 }); arms(B); return fin(B, { ...flames(B), rain: [[330, 1904, 1]], motes: [[400, 1860, 100, 330, 10]] }); };

// ---------------------------------------------------------------- the small rooms: the fonts, the wayrings, the relic's cell, the secrets
const cell = (S, fn, air = {}) => (r) => { const B = mk(r, S), K = B.K, P = B.P; W(B, f - 58); fn(B, K, P); B.dusk(16, 624, 32, 96, 1.1); B.back(); if (B.last) B.last(P); arms(B); return fin(B, air); };
const bays3 = (K, o = {}) => { colonnade(K, [22, 206, 434, 618], 150, 92, f, { pier: { w: 18 }, ...o }); };
const font = (kind) => cell({}, (B, K, P) => { dado(K, 16, 624, f, 54); bays3(K); if (kind) for (const x of [114, 526]) lancet(K, x, f - 66, 170); else for (const x of [114, 526]) K2.tapestry(K, x, 132, 116, 108, x > 300 ? 0 : 2); branch(K, 186, f, 78); branch(K, 454, f, 78); K2.hound(K, 96, f, 88, 1); K2.hound(K, 544, f, 88, -1); }, { motes: [[100, 540, 110, 330, 7]] });
const ringRoom = (kind) => cell({}, (B, K, P) => { dado(K, 16, 624, f, 54); bays3(K); for (const x of [114, 526]) niche(K, x, f, 62, 148); branch(K, 190, f, 78); branch(K, 450, f, 78); B.last = (Q) => { for (const [x, s] of [[114, 'halberd'], [526, 'rest']]) standStatue(Q.back, king({ stance: s, mat: kind ? 'jet' : 'bronze', side: x > 300 ? -1 : 1, H: 102, seed: x + kind }), x, f, { sx: 5, sy: 3 }); }; }, { motes: [[100, 540, 110, 330, 7]] });
const relicCell = cell({ royal: 1 }, (B, K, P) => { dado(K, 16, 624, f, 54); bays3(K); storm(K, 320, f - 66, 128, 210, { n: 3, story: 3, r: 260 }); drape(K, 212, 246, 168, f - 4, { tie: -1 }); drape(K, 394, 428, 168, f - 4, { tie: 1 }); K2.hound(K, 116, f, 116, 1); K2.hound(K, 524, f, 116, -1); branch(K, 186, f, 80); branch(K, 454, f, 80); }, { rain: [[180, 460, 1]], motes: [[160, 480, 100, 330, 9]] });
const secret = (k) => cell({ floor: 'flags' }, (B, K, P) => { K2.roof(K, [24, 172, 320, 468, 616], 32, { post: 60, r: 40 }); if (k === 0) { K2.cradle(K, 210, 380, f, 25, 3); cask(K, 404, f, 26, 34, { z: 6 }); B.torch(172, 190); } else if (k === 1) { books(K, 190, 390, f, 8, { seed: 71, wood: K2.OAKL }); K2.coffer(K, 70, f, 70, 40); B.torch(320 + 110, 200).torch(160, 200); } else { K2.coffer(K, 180, f, 84, 44); K2.coffer(K, 190, f - 44, 64, 32); K2.coffer(K, 300, f, 70, 38); sacks(K, 392, f, 3, 1); K2.coins(K, 306, f - 38, 5, 4, 20); B.torch(280, 190); } lancet(K, k === 1 ? 480 : 100, f - 70, 140); });

const ROOM = { keep_93: passage, keep_94: grandStair, keep_95: guardHall, keep_9f: oratory, keep_96: turret, keep_9h: muniments, keep_9k: crownTop, keep_walk: westWalk, keep_9g: leads, keep_97: greatChamber, keep_9a: chapelLoft, keep_9d: exchequer, keep_98: wellShaft, keep_99: stackRoom, keep_9b: buttery, keep_9c: greatHall, keep_9i: solar, keep_9j: murderHole, keep_9e: longGallery, keep_9m: relicCell, keep_dg: ringRoom(0), keep_dh: ringRoom(1), keep_di: font(0), keep_dj: font(1), keep_dk: secret(0), keep_dl: secret(1), keep_dm: secret(2) };
export const has = (r) => !!ROOM[r.id], paint = (r) => ROOM[r.id](r);
