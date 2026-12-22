// The Castle Keep (src/areas/keep.js), every room but the Seneschal's painted whole on the mason (tools/art/mason.mjs): the
// castle's stone and light (spirework.mjs) with a household in it (keepparts.mjs): oak roofs, woven hunts, hounds, casks, hearths.
import * as K2 from './keepparts.mjs';
import * as S2 from './spireparts.mjs';
import { face, fin as fin0, clearOf, free, own, W, altar, stalls, votive } from './spire.mjs';
import { FB, within, recut, kingHead, BAS, KING, TRIMB, NEARB, DEEPB, WALLB, VEL, velv, thorn, GIL, GILD, jetWall, course, dado, dados, ribs, colonnade, wheel, shaft, pier, storm, niche, king, chain, corona, coronaLamp, branch, brazier, sconce, drape, cloths, mk, standStatue, stains, lineBox, vee, M, E, F, A, GD, BZ, IR, Img, hash, clamp, vnoise, lerp, quad, disc, inRect, arch, TILE, candle, mod, box } from './spirework.mjs';
import { small } from '../mason.mjs';
import { shield } from '../heraldry.mjs';
import { armsRack, hearth, ledgers } from '../phobos/barbican.mjs';
import { books, libLadder } from '../phobos/wardwork.mjs';
import { cauldron, chainDrum, cordwood, bolts } from '../phobos/approach.mjs';
import { pan, ham, flitch, plait, harp } from '../phobos/dukes.mjs';
import { coats, helm, drum } from '../phobos/barracks.mjs';
import { sackOn, cask } from '../town_goods.mjs';
import { bookcase, caseLadder, globe, readDesk, readingLamp, pile } from './books.mjs';
const fin = (B, a) => { strung(B); return fin0(B, a); };
const { sin, cos, abs, max, min, floor, ceil, round, sqrt, hypot, PI } = Math, f = 368;
// a hearth of the castle's own stone, his shield over it; its logs and irons here, its flames the game's
const fire = (B, x, foot, w, h, o = {}) => { const n0 = B.P.lamps.length; B.late0 = []; hearth(B, x, foot, w, h, { near: { ...NEARB, b: 2.7 }, trim: TRIMB, r: 200, ...o }); for (const g of B.late0) g(); B.late0 = []; for (const l of B.P.lamps.slice(n0)) l.in ||= B.storey(x, foot - 20); if (o.arms !== false) (B.arms ||= []).push([x, (o.top ?? foot - h - 90) + 20, o.sh ?? 34]); };
const strung = (B) => { if (process.env.STRUNG) for (const l of B.P.lights) if (!clearOf(B, l.x - 8, l.y - 8, l.x + 8, l.y + (l.lamp === 2 ? 24 : 6), 6)) console.log('  a light on a flight', B.r?.id || '', l.x, l.y, l.lamp); };
const arms = (B, ...L) => { for (const [x, y, w, k] of [...(B.arms || []), ...L]) shield(B.P.back, x, y, { w, livery: k || 'red' }); };
const flames = (B) => ({ embers: undefined, fires: B.hearths.map((h) => [h.x, h.y - 6, 1]) });
// what is laid on the layer he walks on: a carpet from wall to wall, the floors that are no floors
const over = (B, fn) => (B.more ||= []).push(fn), carpet = (B, x0, x1, y) => over(B, (G) => FB.carpet(G, x0, x1, y));
const lamp3 = (B, x, y, top = 32) => { readingLamp(B.K, x, y, top); B.P.lamps.push({ x, y: y - 4, z: 40, r: 150, k: 1.25, key: 1, rake: 1, in: B.storey(x, y) }); };
const crown = (B, x, y, t = 32, o = {}) => { corona(B.K, x, y, 44, t, { big: 1 }); coronaLamp(B.P, x, y, 44, { big: o.big }); };
const lancet = (K, x, foot, h = 150, o = {}) => storm(K, x, foot, 40, h, { r: 130, ...o });
const sacks = (K, x, y, n, sd = 0) => { for (let i = 0; i < n; i++) sackOn(K, x + i * 17, y, F.cream, { h: 20 + 5 * hash(i, sd), hw: 9, z: 6 + i }); };

// ---------------------------------------------------------------- 93  the gate passage, under its gate chamber
const passage = (r) => { const B = mk(r, { floor: 'runner' }), K = B.K, P = B.P; W(B, f - 58); dado(K, 16, 1264, f, 54);
  for (const xs of [[22, 164, 306, 448, 590], [690, 832, 974, 1116, 1258]]) colonnade(K, xs, 150, 90, f, { pier: { w: 18 } });
  // the gate tower's wall comes down through the vault, its portcullis drawn up in it; the horned king looks down off it
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) K.slab(quad(640 + s * 40 - 7, 32 + i * 66, 14, 58), TRIMB, { z: 8, bev: 2.6, h: 4 }); over(B, (G) => kingHead(G, 640, 172, 26, { z: 6 }));
  for (const x of [377, 1045]) niche(K, x, f, 60, 150); for (const x of [235, 903]) storm(K, x, f - 66, 62, 158, { n: 2 }); armsRack(K, 480, f, 7, 0); K2.hound(K, 760, f, 100, -1); K2.hound(K, 1186, f, 100, -1); crown(B, 519, 146, 62); crown(B, 761, 146, 62); B.torch(93, 214).torch(1187, 206);
  B.dusk(16, 1264, 32, 96, 1.2); B.back(); standStatue(P.back, king({ stance: 'halberd', mat: 'iron', crest: 'none', H: 104, seed: 12 }), 377, f, { sx: 5, sy: 3 }); standStatue(P.back, king({ stance: 'halberd', mat: 'iron', crest: 'none', side: -1, H: 104, seed: 14 }), 1045, f, { sx: 5, sy: 3 }); arms(B, [93, 150, 34], [1187, 150, 34]); return fin(B, { motes: [[100, 1180, 120, 340, 8]] }); };

// ---------------------------------------------------------------- 94  the grand stair: four flights a side, the king who built it standing the height of two of them
const grandStair = (r) => { const B = mk(r, { fade: [80, 300] }), K = B.K, P = B.P; W(B, 1568 - 58); dados(B, 46);
  storm(K, 500, 500, 116, 330, { n: 3, vee: 1, r: 260 }); storm(K, 480, 1306, 104, 240, { n: 3, r: 250 }); storm(K, 80, 700, 56, 210, { n: 2 }); storm(K, 80, 1500, 56, 210, { n: 2 });
  niche(K, 512, 976, 168, 340); drape(K, 440, 584, 716, 970, { rail: false, z: -12 }); branch(K, 420, 976, 96); branch(K, 606, 976, 96); branch(K, 96, 368, 92); brazier(K, 76, 1168, 60, { r: 170, soft: 1 }); niche(K, 584, 1376, 56, 146); branch(K, 412, 1376, 92); branch(K, 412, 576, 92); branch(K, 470, 1568, 92); armsRack(K, 524, 1568, 6, 0); branch(K, 114, 768, 92);
  B.dusk(16, 624, 32, 110, 1.2); B.back(); standStatue(P.back, king({ stance: 'sword', mat: 'bronze', H: 222, seed: 31, plinth: { h: 46 } }), 512, 976, { sx: 9, sy: 5 }); standStatue(P.back, king({ stance: 'sword', mat: 'iron', crest: 'none', side: -1, H: 100, seed: 33 }), 584, 1376, { sx: 5, sy: 3 }); arms(B, [560, 1450, 34]); cloths(P, [[80, 60, 60, 130], [80, 850, 60, 140]]); return fin(B, { motes: [[60, 580, 100, 1500, 14]] }); };

// ---------------------------------------------------------------- 95  the guard hall
const guardHall = (r) => { const B = mk(r, { floor: 'flags', plat: 'stone' }), K = B.K, P = B.P; W(B, f - 58); dado(K, 256, 1264, f, 50); K2.roof(K, [300, 470, 640, 810, 980], 32);
  // one great fire; past it the mess table, as long as the watch is strong, under his colours
  fire(B, 385, f, 118, 78, { top: 150, r: 230, sh: 40 }); storm(K, 555, f - 66, 84, 178, { n: 3 }); storm(K, 895, f - 66, 84, 178, { n: 3, vee: 1 }); lancet(K, 1210, f - 76, 150);
  K2.laid(K, 616, 836, f, 34, [['jug', 632], ['cup', 648], ['dish', 668, 2], ['light', 690], ['cup', 706], ['dish', 726, 0], ['cup', 744], ['light', 762], ['dish', 782, 1], ['jug', 802], ['cup', 820]]); bolts(K, 1020, f, 5, 60); K.timber(474, 230, 508, 230, 5, K2.OAKL, { sq: 1, z: 4, wob: 0 }); for (const x of [482, 500]) helm(K, x, 227); drum(K, 494, f, 13, 26); drum(K, 520, f, 11, 20); armsRack(K, 966, f, 5, 0);  K2.coffer(K, 1184, f, 60, 34);
  // the murder hole over the east end: its irons, and what has been tipped down it
  stains(K, [[1040, 30, 230, 10], [1074, 30, 300, 14], [1106, 30, 200, 9]], 1.2); chain(K, 1058, 0, 196); K2.bucket(K, 1058, 214, 8); chain(K, 1094, 0, 140); K.slab((x, y) => { const d = hypot(x + 0.5 - 1094, y + 0.5 - 150); return d < 11 && d > 7 && !(x < 1094 && y < 150); }, thorn, { box: box(1094, 150, 12), z: 12, bev: 1.6, h: 2.4 }); over(B, (G) => G.tint((x, y) => { const u = abs(x - 1078) / 58; return u < 1 && y >= f && y < f + 26 ? -1.7 * (1 - u * u) * (0.55 + 0.6 * vnoise(x / 7, y / 6, 5)) : 0; }));
  crown(B, 725, 142); B.torch(286, 206).torch(1072, 262, { r: 130 });
  B.dusk(270, 1264, 32, 110, 1.3); B.back(); cloths(P, [[725, 206, 50, 104], [200, 134, 40, 60]]); arms(B); return fin(B, { ...flames(B), motes: [[300, 960, 130, 330, 8]] }); };

// ---------------------------------------------------------------- 9f  the oratory
const oratory = (r) => { const B = mk(r, { royal: 1, floor: 'runner' }), K = B.K, P = B.P; W(B, f - 58); dado(K, 16, 624, f, 54); colonnade(K, [24, 226, 430, 616], 150, 96, f, { pier: { w: 18 } });
  storm(K, 328, f - 72, 128, 210, { n: 3, story: 5, r: 250 }); niche(K, 125, f, 62, 150); niche(K, 523, f, 62, 150); votive(K, 190, f); votive(K, 462, f); B.torch(66, 214); 
  B.dusk(16, 624, 32, 96, 1.2); B.back(); for (const [x, s] of [[125, 'rest'], [523, 'sword']]) standStatue(P.back, king({ stance: s, mat: 'bronze', H: 104, seed: x }), x, f, { sx: 5, sy: 3 }); return fin(B, { motes: [[120, 540, 100, 330, 8]] }); };

// ---------------------------------------------------------------- 96  the newel turret, three floors of it
const turret = (r) => { const B = mk(r, { plat: 'stone' }), K = B.K, P = B.P; free(B); W(B, 1168 - 58); dados(B, 46); dado(K, 16, 624, f, 46); dado(K, 16, 624, 768, 46);
  // the newel it turns round, from the roof to the ground
  K2.newel(K, 312, 32, 1168, 23, 2); for (const y of [f, 768, 1168]) { FB.capital(K, 312, y - 400 < 0 ? 40 : y === 768 ? 404 : 804, 58, 26, { h: 16 }); FB.footing(K, 312, y, 29, 4); }
  for (const [a, b, y, F0] of [[338, 618, 150, f], [338, 618, 540, 768]]) { ribs(K, a, b, y, 96, { foot: F0 }); pier(K, b, y, F0, { w: 16 }); } ribs(K, 24, 288, 940, 110, { foot: 1168 }); pier(K, 24, 940, 1168, { w: 16 });
  storm(K, 478, f - 60, 100, 214, { n: 3, vee: 1 }); storm(K, 156, 1168 - 62, 74, 206, { n: 2 }); armsRack(K, 544, 768, 6, 0); armsRack(K, 530, 1168, 6, 0); K2.coffer(K, 440, 768, 66, 38); branch(K, 392, f, 92); branch(K, 254, 1168, 92); B.torch(420, 640).torch(530, 640); cask(K, 474, 1168, 26, 34, { z: 6 });
  B.dusk(16, 624, 32, 110, 1.2); B.back(); cloths(P, [[475, 560, 66, 138]]); arms(B, [560, 1050, 34]); return fin(B, { motes: [[60, 600, 80, 1120, 12]] }); };

// ---------------------------------------------------------------- 9h  the muniment room: the keep's charters
const muniments = (r) => { const B = mk(r, { floor: 'boards' }), K = B.K, P = B.P; own(B, '4,19'); own(B, '13,15'); W(B, f - 10); K2.roof(K, [24, 172, 320, 468, 616], 32, { post: 60, r: 40 });
  storm(K, 118, 250, 60, 130, { n: 2 }); bookcase(K, 352, 584, f - 196, f, { seed: 5, n: 3, t: 0.4, things: { '0,3': [[0.5, 'box']], '1,5': [[0.3, 'rolls']], '2,2': [[0.6, 'skull']] } }); caseLadder(K, 516, f - 176, f, [368, 570]); ledgers(K, 220, 150, 90, 3); 
  // the pigeonholes, and the ledger chests stacked on one another
  K.slab(quad(64, 306, 128, 62), K2.OAK, { z: 10, bev: 2, h: 3 }); for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) { const x = 70 + i * 17, y = 313 + j * 18; K.slab(quad(x, y, 14, 14), { ...K2.OAK, b: 0.2, tex: 'none' }, { z: 14, bev: 0.5, t: (a, b) => (b > y + 11 || a > x + 12 ? 1.6 : 0) }); for (let k = 0; k < floor(hash(i, j, 3) * 4); k++) K.slab(disc(x + 4 + (k % 2) * 6, y + 11 - floor(k / 2) * 6, 2.8), { R: E.creamH, b: 2.4, amp: 2.4, tex: 'none' }, { box: box(x + 4 + (k % 2) * 6, y + 11 - floor(k / 2) * 6, 4), z: 16, bev: 1.6 }); } K2.board(K, 60, 196, 303, 6, 20);
  K2.coffer(K, 210, f, 108, 44); K2.coffer(K, 216, f - 44, 98, 42); K2.coffer(K, 208, f - 86, 112, 42); K2.chair(K, 336, f, 60); candle(K, 80, 303, 10, 26); candle(K, 176, 303, 7, 26); P.lamps.push({ x: 128, y: 290, z: 30, r: 130, k: 1.1, key: 1, free: 1 }); B.torch(336, 210, { r: 110 }); lamp3(B, 262, 214);
  B.dusk(16, 624, 32, 90, 1.2); B.back(); return fin(B, { motes: [[80, 580, 100, 330, 8]] }); };

// ---------------------------------------------------------------- 9k  the turret's crown: up out of the stair on to the leads
const crownTop = (r) => { const B = mk(r, { moon: 1, floor: 'flags', plat: 'stone' }), K = B.K, P = B.P, Y = 768; free(B);
  within(() => { jetWall(K, 0, 640, Y + 8, 1200); dado(K, 16, 624, 1168, 46); ribs(K, 24, 330, 930, 104, { foot: 1168 }); pier(K, 24, 930, 1168, { w: 16 }); pier(K, 330, 930, 1168, { w: 18 }); storm(K, 177, 1168 - 62, 78, 190, { n: 2 }); armsRack(K, 280, 1168, 5, 0); branch(K, 92, 1168, 92); sconce(K, 420, 1000, { r: 130 }); });
  K2.gable(K, 250, Y, 170, 250, { z: -14 }); lancet(K, 250, Y - 66, 84, { z: -10, r: 90 }); K2.chimney(K, 118, Y - 208, Y, 40, 3, { z: -10 }); K2.chimney(K, 480, Y - 176, Y, 34, 2, { z: -10 }); K2.parapet(K, 16, 640, Y); S2.pinnacle(K, 380, Y, 236, 28, { z: 2 }); S2.pinnacle(K, 36, Y, 190, 26, { z: 2 }); brazier(K, 440, Y, 56, { r: 170 }); K.tint((x, y, z) => (y < Y - 46 && z < 0 ? -0.5 : 0));
  B.back(); const D = fin(B, { rain: [[0, 640, 0]], smoke: [[105, Y - 230], [131, Y - 230]], crows: [[380, Y - 238, 1], [36, Y - 192, 1]], embers: [[300, 620]] }); recut(P.tiles, Y + 20); recut(P.back, Y + 20); return D; };

// ---------------------------------------------------------------- the west battlement walk, and the roof leads
// what stands behind the leads: roofs of slate between their gables, stacks smoking over them
// a garret window with somebody up in it: amber panes behind their leads
const dimmed = (K) => K.tint((x, y, z) => (z < -5 ? -0.9 : z < 8 ? -0.35 : 0));
const lit = (B, x, y) => { const K = B.K, G = arch(x, y, 16, 32, 0.9); K.slab((a, b) => arch(x, y + 2, 24, 40, 0.9)(a, b) && !G(a, b), TRIMB, { box: [x - 13, y - 40, x + 13, y + 2], z: 0, bev: 1.6, h: 2.4 }); K.glow(G, [x - 9, y - 33, x + 9, y], (a, b) => (mod(a - round(x), 8) === 0 || mod(b - round(y), 9) === 0 ? BZ[0] : GD[b < y - 20 ? 1 : (a + b * 2 - round(x)) % 11 < 4 ? 3 : 2]), -2); B.P.lamps.push({ x, y: y - 12, z: 30, r: 64, k: 0.8, key: 1, free: 1 }); };
const roofs = (B, L, foot) => { const K = B.K, smoke = []; for (const [k, x, a, b, c] of L) { if (k === 'roof') { K2.slates(K, a, b, foot, c, { z: -16 }); for (const q of x || []) { K2.gable(K, q, foot - 34, 52, 74, { z: -8, n: 4 }); lit(B, q, foot - 46); } } if (k === 'gable') { K2.gable(K, x, foot, a, b, { z: -14 }); lancet(K, x, foot - 64, min(100, b * 0.4), { z: -10, r: 100 }); } if (k === 'stack') { K2.chimney(K, x, foot - a, foot, b, c, { z: -12 }); for (let i = 0; i < c; i++) if (i % 2 === 0) smoke.push([round(x + (i - (c - 1) / 2) * (b / c)), foot - a - 22]); } } return smoke; };
const westWalk = (r) => { const B = mk(r, { moon: 1, floor: 'flags', under: 'wall' }), K = B.K, P = B.P, H = 272; const smoke = roofs(B, [['roof', [620], 500, 740, 122], ['roof', [960, 1110], 830, 1230, 134], ['gable', 780, 170, 240], ['stack', 556, 206, 40, 3], ['stack', 1036, 220, 34, 2], ['gable', 210, 150, 266]], f);
  K2.parapet(K, 16, 392, H); K2.parapet(K, 500, 1280, f); for (const [x, y, h] of [[60, H, 210], [330, H, 200], [660, f, 236], [900, f, 236], [1160, f, 236]]) S2.pinnacle(K, x, y, h, 26, { z: 2 }); brazier(K, 250, H, 56, { r: 170 }); brazier(K, 704 + 80, f, 56, { r: 180 }); brazier(K, 1090, f, 56, { r: 170 });
  face(B, 16, 400, H, 46, { l: 64 }); dimmed(K); B.back(); return fin(B, { smoke, rain: [[0, 1280]], crows: [[660, f - 238, 1], [900, f - 238, -1], [60, H - 212, 1]], embers: [[480, 1240]] }); };
// the Throne Spire, seen whole for the first time from the end of the leads: it goes on up past the top of the sky, his windows alight in it
function farSpire(K, cx) { const T = 0, S = { R: BAS, b: 1.7, amp: 1.5, tex: 'none' }, N = { ...S, b: 1.15, amp: 1.1 }, sh = (x, y0, y1, w, z, m = S, k = 0) => K.field([x - w / 2 - 2, y0, x + w / 2 + 2, y1 - 1], (a, b) => abs(a + 0.5 - x) < w / 2 + k * ((b - y0) / (y1 - y0)), (a) => z + (w / 2) * 0.5 * sqrt(max(0, 1 - ((a + 0.5 - x) / (w / 2 + 2)) ** 2)), m, { t: (a, b) => (mod(b, 15) < 1 ? -0.7 : 0) });
  for (const s of [-1, 1]) { sh(cx + s * 74, 96, 340, 26, -60, N, 6); K.slab([[cx + s * 74 - 14, 97], [cx + s * 74 + 14, 97], [cx + s * 74, 8]], N, { z: -58, bev: 5, h: 6 }); for (const y of [108, 186, 262]) K.slab(quad(cx + s * 74 - 16, y, 32, 4), S, { z: -48, bev: 1.4, h: 2 }); for (const [y, h] of [[150, 7], [226, 7]]) far.push([cx + s * 74, y, 3, h]); K.field([min(cx + s * 26, cx + s * 74), 120, max(cx + s * 26, cx + s * 74), 200], (a, b) => { const u = clamp((abs(a + 0.5 - cx) - 26) / 48); return abs(b - (128 + 62 * u * u)) < 3.4; }, () => -64, N, {}); }
  sh(cx, T, 340, 84, -56, S, 10); for (const s of [-1, 1]) sh(cx + s * 40, T, 340, 11, -44, S, 2); for (const y of [38, 122, 214]) { K.slab(quad(cx - 50, y, 100, 6), S, { z: -34, bev: 1.8, h: 2.6 }); K.slab(quad(cx - 46, y + 6, 92, 3), N, { z: -40, bev: 1 }); for (let i = -4; i <= 4; i++) K.slab([[cx + i * 11 - 3, y], [cx + i * 11 + 3, y], [cx + i * 11, y - 9]], N, { z: -36, bev: 1.4 }); } for (const [y, h] of [[60, 34], [146, 40], [238, 34]]) for (const x of [-22, 0, 22]) far.push([cx + x, y + (x ? 5 : 0), 6, h]);
  for (const [x, y, w, h] of far.splice(0)) { const G = arch(x, y + h, w + 1, h, 0.9); K.glow(G, [x - w, y, x + w, y + h], (a, b) => (mod(b - y, 7) === 6 ? BZ[1] : b > y + h * 0.55 ? GD[3] : GD[2]), -30); } }
const far = [];
const leads = (r) => { const B = mk(r, { moon: 1, floor: 'flags', under: 'wall' }), K = B.K, P = B.P; const smoke = roofs(B, [['roof', [150, 260], 84, 420, 124], ['gable', 480, 170, 250], ['stack', 206, 214, 40, 3], ['roof', [1060, 1190], 970, 1290, 136], ['gable', 1350, 180, 262], ['roof', [1610], 1410, 1700, 124], ['stack', 1124, 232, 44, 3], ['stack', 1540, 206, 34, 2], ['roof', [2420], 2190, 2500, 130], ['gable', 2280, 170, 244], ['stack', 2366, 222, 40, 3]], f);
  for (const [a, b, y] of [[16, 576, f], [672, 850, 272], [944, 1728, f], [1856, 2034, 240], [2160, 2560, f]]) K2.parapet(K, a, b, y); for (const [x, y, h] of [[60, f, 220], [340, f, 236], [680, 272, 210], [842, 272, 210], [1010, f, 236], [1250, f, 236], [1500, f, 220], [1866, 240, 190], [2024, 240, 190], [2200, f, 236], [2500, f, 220]]) S2.pinnacle(K, x, y, h, 26, { z: 2 });
  brazier(K, 400, f, 56, { r: 170 }); brazier(K, 1440, f, 56, { r: 170 }); face(B, 672, 848, 272, 44, { l: 58 }); face(B, 1856, 2032, 240, 52, { l: 58 });
  dimmed(K); farSpire(K, 2098); B.back(); return fin(B, { smoke, rain: [[0, 2560]], crows: [[340, f - 238, 1], [1010, f - 238, 1], [1250, f - 238, -1], [2200, f - 238, 1]], embers: [[300, 700], [1300, 1600]] }); };

// ---------------------------------------------------------------- 97  the great chamber: his bed under the gallery, his private stair
const greatChamber = (r) => { const B = mk(r, { royal: 1, floor: 'boards', plat: 'timber' }), K = B.K, P = B.P, G = 208; free(B); W(B, f - 10); K2.panels(K, 208, 624, f, 96); K2.panels(K, 16, 400, G, 60); K2.joists(K, 208, 400, G + 16);
  K2.bed(K, 294, f, 134, 126); K2.tapestry(K, 546, 56, 132, 136, 2); storm(K, 116, G - 66, 72, 108, { n: 2 }); sconce(K, 52, 110, { r: 110 }); sconce(K, 180, 110, { r: 110 }); branch(K, 392, f, 92); K2.chair(K, 446, f, 66, { gilt: 1 }); K2.coffer(K, 560, f, 54, 32);
  face(B, 16, 208, G, 100, { l: 60 }); B.dusk(16, 624, 32, 80, 1); B.back(); return fin(B, { motes: [[220, 600, 120, 330, 7]] }); };

// ---------------------------------------------------------------- 9a  the chapel and its loft
const chapelLoft = (r) => { const B = mk(r, { royal: 1, plat: 'stone', floorAt: (x, y) => (y > 40 ? 'runner' : 'state') }), K = B.K, P = B.P, Y = 768; W(B, Y - 58); dados(B, 50); dado(K, 16, 624, f, 50); free(B);
  storm(K, 540, Y - 78, 118, 270, { n: 3, story: 9, r: 260 }); altar(small(K, 540, Y, 0.86), 540, Y); stalls(K, 34, 142, Y); votive(K, 250, Y); branch(K, 186, Y, 92); storm(K, 188, 664, 62, 112, { n: 2, lin: [540, 690] });
  colonnade(K, [150, 316, 482, 616], 150, 92, f, { pier: { w: 18 } }); storm(K, 399, f - 64, 88, 194, { n: 3, vee: 1 }); niche(K, 233, f, 60, 150); niche(K, 549, f, 60, 150); branch(K, 316, f, 92); branch(K, 482, f, 92); lancet(K, 70, 250, 130);
  B.dusk(16, 624, 32, 100, 1.2); B.back(); for (const [x, s, d] of [[233, 'rest', 1], [549, 'sword', -1]]) standStatue(P.back, king({ stance: s, mat: 'bronze', side: d, H: 104, seed: x }), x, f, { sx: 5, sy: 3 }); cloths(P, [[414, 430, 46, 120], [84, 440, 46, 110]]); return fin(B, { motes: [[60, 600, 420, 740, 9]] }); };

// ---------------------------------------------------------------- 9d  the exchequer
const exchequer = (r) => { const B = mk(r, { floor: 'state' }), K = B.K, P = B.P; free(B); own(B, '28,19'); own(B, '17,23'); W(B, f - 58); K2.panels(K, 16, 672, f, 92); dado(K, 672, 1264, f, 56); K2.roof(K, [24, 212, 400, 672, 860], 32, { post: 62 });
  bookcase(K, 40, 196, 132, f, { seed: 11, n: 2, t: 0.35, things: { '0,4': [[0.4, 'box']], '1,2': [[0.5, 'jarB']] } }); caseLadder(K, 148, 154, f, [54, 184]); storm(K, 306, f - 104, 84, 170, { n: 3, vee: 1 }); bookcase(K, 420, 652, 120, f, { seed: 23, n: 3, t: 0.35, things: { '0,3': [[0.5, 'orb']], '2,4': [[0.4, 'box']], '1,6': [[0.5, 'skull']] } }); storm(K, 766, f - 104, 84, 170, { n: 3 });
  K2.chequer(K, 448, 624, f, 62); for (const [x, n, s] of [[462, 4, 1], [536, 3, 2], [590, 5, 3]]) K2.coins(K, x, 303, n, s, 20); K2.scales(K, 516, 303, 22); candle(K, 572, 303, 11, 24); candle(K, 456, 303, 7, 24); lamp3(B, 536, 226);
  K2.chair(K, 536, f - 24, 84, { gilt: 1, w: 30, z: -2 }); K2.coffer(K, 700, f, 60, 34); K2.coffer(K, 706, f - 34, 48, 28); K2.coffer(K, 784, f, 64, 38); sacks(K, 868, f, 2, 5); B.torch(690, 190, { r: 120 }).torch(936, 132, { r: 120 });
  // the strong-room: a barred vault, and what is behind the bars
  { const c = 1136, w = 118, h = 104, G = arch(c, f, w, h, 0.62), bx = [c - w / 2 - 1, f - h - 1, c + w / 2 + 1, f]; K.erase(G, bx); K.stones(G, bx, FB.HWD, { ch: [9, 11], cl: [14, 24], z: -40, seed: 4, tone: 0.8, gone: 0 }); K2.coffer(K, c - 52, f - 2, 56, 34, { z: -34 }); K2.coffer(K, c + 2, f - 2, 50, 30, { z: -36 }); K2.coffer(K, c - 40, f - 36, 44, 26, { z: -36 }); for (const [x, y, n, d] of [[c + 6, f - 33, 4, 2], [c + 30, f - 33, 3, 7], [c - 36, f - 63, 3, 5]]) K2.coins(K, x, y, n, d, -30); P.lamps.push({ x: c + 10, y: f - 66, z: 6, r: 84, k: 1.35, key: 1, rake: 1, in: [f - h - 4, f + 4] }); K.slab(quad(c + 8, f - h + 14, 2, 14), thorn, { z: -26, bev: 0.7 }); FB.flame(K, c + 9, f - 72, 1);
    for (const [a, b, z, m] of [[0, 7, -10, FB.HTD], [7, 13, -5, FB.HT]]) { const X = arch(c, f, w + a * 2, h + a * 1.1, 0.62), Z = arch(c, f, w + b * 2, h + b * 1.1, 0.62); K.slab((x, y) => Z(x, y) && !X(x, y), m, { box: [c - w / 2 - b - 2, f - h - b * 1.1 - 2, c + w / 2 + b + 2, f], z, bev: 2, h: 3 }); } for (let x = c - 54; x <= c + 54; x += 9) K.field([x - 2, f - h, x + 2, f - 1], (a, b) => abs(a + 0.5 - x) < 1.6 && G(a, b), (a) => -14 + sqrt(max(0, 2.6 - (a + 0.5 - x) ** 2)), FB.IRO, {}); for (const y of [f - 80, f - 46, f - 12]) K.field([c - 60, y, c + 60, y + 4], (a, b) => b < y + 4 && G(a, b), (a, b) => -11 - abs(b - y - 1.5) * 0.6, FB.IRO, {}); K.slab(quad(c - 5, f - 58, 11, 24), FB.IRO, { z: -8, bev: 1.6, h: 2.6 }); K.slab(disc(c + 0.5, f - 50, 3), GIL, { box: box(c, f - 50, 4), z: -4, bev: 1.4 }); }
  // the keys of the keep, every one on its peg
  K.slab(quad(218, 214, 34, 74), FB.WAL, { z: 2, bev: 2, h: 3 }); for (let i = 0; i < 9; i++) { const x = 224 + (i % 3) * 10, y = 222 + floor(i / 3) * 22; K.slab(disc(x + 1, y + 2, 3), i % 4 ? thorn : GIL, { box: box(x + 1, y + 2, 4), z: 7, bev: 1.4 }); K.slab(quad(x, y + 4, 2, 10), i % 4 ? thorn : GIL, { z: 7, bev: 0.7 }); K.slab(quad(x + 2, y + 10, 3, 3), i % 4 ? thorn : GIL, { z: 7, bev: 0.7 }); }
  over(B, (G) => K2.trap(G, 272, 368, f)); B.dusk(16, 1264, 32, 92, 1.2); B.back(); arms(B, [1216, 176, 34]); return fin(B, { motes: [[80, 860, 110, 330, 8]] }); };

// ---------------------------------------------------------------- 98  the well shaft
const wellShaft = (r) => { const B = mk(r, { floor: 'flags', plat: 'timber' }), K = B.K, P = B.P; free(B); W(B, 1056 - 58); 
  // the well itself: a round shaft in the wall's thickness, wet all down
  K.stones(inRect(262, 32, 100, 1160), [262, 32, 362, 1192], { ...DEEPB, b: 1.5 }, { ch: [13, 14], cl: [18, 28], z: -30, seed: 3, tone: 0.8, gone: 0, roll: 0.4 }); for (const x of [256, 362]) K.slab(quad(x - 5, 32, 12, 1160), TRIMB, { z: -6, bev: 3, h: 4, t: (a, b) => (mod(b, 30) < 1 ? -1.5 : 0) }); K.tint((x, y) => (x > 262 && x < 361 ? -1.3 * (abs(x - 312) / 50) ** 2 - 0.4 : 0)); stains(K, [[284, 60, 500, 9], [326, 90, 640, 12], [304, 520, 480, 14], [344, 420, 560, 8], [276, 700, 360, 7]], 0.9);
  K2.wellHead(K, 250, 374, f, { h: 82, to: 880 }); K2.bucket(K, 313, 888, 6);
  // the well-head's floor: a hearth to warm the water; the pails
  fire(B, 502, f, 84, 62, { top: 150 }); K2.hooks(K, 396, 446, 190, (k, x, y, i) => pan(k, x, y, 7, i % 2), 24); K2.bucket(K, 402, f - 18, 8); K2.bucket(K, 588, f - 18, 8); storm(K, 130, 214, 62, 140, { n: 2 }); B.torch(66, 196, { r: 110 });
  // (the hearth stands on boards: a stone under it, let into the wall on corbels)
  K.slab(quad(440, f + 13, 124, 9), FB.HTL, { z: 12, bev: 2, h: 3 }); for (const x of [458, 502, 546]) for (let j = 0; j < 3; j++) K.slab(quad(x - 10 + j * 2, f + 22 + j * 7, 20 - j * 4, 7), FB.HT, { z: 9 - j * 3, bev: 2, h: 3 });
  // the first floor: the buttery's overflow, hams and sacks
  K2.hooks(K, 386, 606, 480, (k, x, y, i) => (i % 3 === 0 ? ham(k, x, y, 1) : i % 3 === 1 ? flitch(k, x, y) : plait(k, x, y, 7, i)), 30); K2.cradle(K, 486, 614, 768, 27, 2); cask(K, 460, 768, 26, 34, { z: 6 }); sacks(K, 380, 768, 2, 7); B.torch(420, 590).torch(580, 590); sacks(K, 196, 768, 3, 2);
  // the foot: a grating over the water
  storm(K, 146, 1056 - 70, 66, 130, { n: 2 }); B.torch(220, 930, { r: 120 }).torch(420, 930); over(B, (G) => K2.grate(G, 272, 352, 1056, 1072)); cask(K, 404, 1056, 26, 34, { z: 6 }); K2.bucket(K, 436, 1056 - 18, 10); K2.bucket(K, 226, 1056 - 18, 10);
  B.dusk(16, 624, 32, 110, 1.2); B.back(); return fin(B, { ...flames(B), drips: [[290, 780, 1060], [334, 380, 1060], [312, 905, 1060]], water: [[272, 352, 1066, 60]], motes: [[60, 600, 100, 340, 6]] }); };

// ---------------------------------------------------------------- 99  the garderobe stack
const stackRoom = (r) => { const B = mk(r, { floor: 'flags', plat: 'timber' }), K = B.K, P = B.P, Y = 768; free(B); W(B, Y - 58); K2.roof(K, [24, 172, 320, 468, 616], 32, { post: 60, r: 40 });
  dado(K, 16, 624, f, 50); storm(K, 98, f - 84, 66, 146, { n: 2 }); storm(K, 246, f - 84, 66, 146, { n: 2 }); for (const [x, s] of [[394, 1], [470, -1], [560, 1]]) K2.garderobe(K, x, f, s); K2.settle(K, 296, 350, f); K2.bucket(K, 66, f - 18, 8); B.torch(172, 206).torch(432, 206, { r: 130 }).torch(516, 206, { r: 130 });
  // what is under them: the chutes down the wall, and the drain
  K2.chute(K, 530, 392, 690, Y); K2.chute(K, 594, 392, 690, Y);
  // the old kennels, where the grooms sleep now
  for (const x of [84, 420]) { K.erase(arch(x, Y, 62, 60, 0.6), [x - 32, Y - 62, x + 32, Y]); K.slab(arch(x, Y, 62, 60, 0.6), { ...FB.HWD, b: 0.7 }, { box: [x - 32, Y - 62, x + 32, Y], z: -14, bev: 3 }); K.slab((a, b) => arch(x, Y, 74, 68, 0.6)(a, b) && !arch(x, Y, 60, 58, 0.6)(a, b), FB.HT, { box: [x - 38, Y - 70, x + 38, Y], z: 4, bev: 2, h: 3 }); K.field([x - 28, Y - 14, x + 28, Y], (a, b) => b > Y - 7 - 5 * sin((a - x + 28) / 56 * PI), (a, b) => -6 + 3 * vnoise(a / 3, b / 2, x), { R: A.ochre, b: 1.9, amp: 2.6, tex: 'cloth' }, { t: (a, b) => (vnoise(a / 6, b / 1.4, 4) - 0.5) * 2 }); K.field([x - 22, Y - 17, x + 16, Y - 8], (a, b) => b > Y - 16 + 3 * abs((a - x + 3) / 19) ** 3, (a, b) => 2 + 1.4 * sin(a * 0.5 + b * 0.2), { ...velv, b: 1.8 }, {}); K.slab(disc(x + 18, Y - 12, 6, 4), K2.LINEN, { box: box(x + 18, Y - 12, 8), z: 4, bev: 2.4, h: 3 }); }
  lancet(K, 250, Y - 210, 100); lancet(K, 60, 560, 110); B.torch(150, 610).torch(462, 640, { r: 130 }); K2.bucket(K, 344, Y - 18, 8);
  B.dusk(16, 624, 32, 92, 1.2); B.back(); return fin(B, { drips: [[530, 690, Y], [594, 690, Y]], motes: [[60, 600, 420, 740, 6]] }); };

// ---------------------------------------------------------------- 9b  the buttery and the pantry
function buffet(K, x, foot, w = 150) { for (let j = 0; j < 4; j++) { const W = w - j * 32, y = foot - 40 - j * 26, y1 = j ? y + 26 : foot; K.field([x - W / 2, y, x + W / 2 - 1, y1 - 1], () => true, (a) => 10 - j * 3 + 0.9 * sin(a * 0.33), { ...velv, b: 2.1 }, { t: (a, b) => 0.7 * sin(a * 0.33 + 0.9) + (b < y + 2 ? 0.8 : 0) }); K.slab(quad(x - W / 2, y, W, 3), GILD, { z: 14 - j * 3, bev: 1 }); const n = floor((W - 8) / 19); for (let i = 0; i < n; i++) { const X = x - (n - 1) * 9.5 + i * 19; if ((i + j) % 2) K2.cup(K, X, y, 16 - j * 3); else K.slab(disc(X, y - 8, 7), GIL, { box: box(X, y - 8, 8), z: 9 - j * 3, bev: 3, h: 3, t: (a, b) => (hypot(a + 0.5 - X, b + 0.5 - y + 8) < 4 ? -0.8 : 0.3) }); } } }
const buttery = (r) => { const B = mk(r, { floor: 'flags', plat: 'timber' }), K = B.K, P = B.P; own(B, '12,19'); own(B, '40,19'); W(B, f - 58); K2.roof(K, [24, 186, 348, 510, 672, 834, 996, 1258], 32);
  storm(K, 104, f - 80, 66, 170, { n: 2 }); K2.cradle(K, 340, 470, f, 26, 3);
  // the bread and the plate in the dresser under the window; the great tuns he can stand on
  K.slab(quad(194, 308, 108, 60), K2.OAK, { z: 8, bev: 2, h: 3 }); for (const [y, k] of [[328, 0], [352, 1]]) { K2.board(K, 196, 300, y, 4, 13, K2.OAKL); for (let i = 0; i < 4; i++) k ? K2.jug(K, 212 + i * 25, y, 13) : K2.dish(K, 212 + i * 25, y, i + 1, 13); } K2.board(K, 188, 308, 303, 6, 22); for (const [x, k] of [[204, 0], [226, 1], [270, 1], [290, 0]]) k ? K2.jug(K, x, 303, 24) : K2.cup(K, x, 303, 24);
  K2.cradle(K, 640, 816, f, 24, 1); K2.board(K, 636, 820, 304, 8, 26, FB.WALP); for (const x of [652, 708, 794]) K2.cup(K, x, 304, 28); K2.hooks(K, 520, 830, 156, (k, x, y, i) => (i % 4 === 0 ? ham(k, x, y, 1) : i % 4 === 1 ? pan(k, x, y, 8, 1) : i % 4 === 2 ? plait(k, x, y, 7, i) : flitch(k, x, y)), 31); sacks(K, 590, f, 2, 4); cask(K, 850, f, 26, 34, { z: 6 });
  K2.panels(K, 880, 1264, f, 128); buffet(K, 1000, f); K2.tapestry(K, 1156, 116, 150, 110, 1); 
  crown(B, 1000, 148); B.torch(186, 196).torch(490, 196).torch(862, 196).torch(1222, 262, { r: 130 }); over(B, (G) => K2.sagging(G, 480, 576, f, 400, 5)); FB.ashlar(K, 470, f, 9, 5, 0.2, { z: 20, d: 2, seed: 4 });
  B.dusk(16, 1264, 32, 100, 1.2); B.back(); return fin(B, { drips: [[728, 330, f]], motes: [[100, 1200, 120, 330, 9]] }); };

// ---------------------------------------------------------------- 9c  the great hall
const greatHall = (r) => { const B = mk(r, { royal: 1, floorAt: (x, y) => (y === 23 ? 'boards' : 'runner'), plat: 'timber', fade: [80, 200] }), K = B.K, P = B.P, Y = 768, D = 720, HX = 1128; own(B, '110,33'); W(B, Y - 58); dado(K, 430, 1904, Y, 60);
  // the roof: oak on oak, the length of the hall, its posts on great piers; where the hearth and the high table stand, on shafts let into the wall
  K2.roof(K, [440, 676, 912, 1128, 1344, 1580, 1816, 1896], 32, { r: 92, post: 150 }); K2.roof(K, [24, 160, 296, 432], 32, { r: 40, post: 64 });
  for (const x of [558, 794, 1020, 1236, 1462, 1698]) storm(K, x, 500, 108, 288, { n: 3, vee: 1, r: 260, lay: LIGHTS[x], lin: [212, x < 600 ? 504 : 560] }); course(K, 432, 1904, 516); for (const x of [440, 676, 912, 1344]) pier(K, x, 192, Y); for (const x of [1128, 1580, 1816]) K2.wshaft(K, x, 192, x === 1128 ? 470 : 466);
  // the hearth, as wide as a cart, the hounds each side of it, his arms over it
  fire(B, HX, Y, 150, 96, { top: 526, arms: false, r: 300 }); kingHead(K, HX, 588, 24, { z: 12 }); K2.hound(K, HX - 152, Y, 128, 1, { plinth: 26 }); K2.hound(K, HX + 152, Y, 128, -1, { plinth: 26 }); branch(K, 912, Y, 100); branch(K, 1344, Y, 100);
  // the high table under the cloth of estate
  drape(K, 1500, 1652, 526, D - 6, { z: -2 }); K.slab(quad(1486, 512, 180, 12), GIL, { z: 16, bev: 2.6, h: 4 }); K.field([1488, 524, 1664, 552], (a, b) => b < 538 + 8 * abs(sin((a - 1488) / 22 * PI / 2 * 1.0)), (a) => 14 + sin(a * 0.4), { ...velv, b: 2.7 }, { t: (a) => 0.5 * sin(a * 0.4 + 0.8) }); K.after.push((I) => vee(I, 1576, 566, 31, GD, { ink: VEL[0] })); K2.chair(K, 1576, D, 108, { gilt: 1, w: 34, vee: 0, z: 4 }); for (const x of [1520, 1632]) K2.chair(K, x, D, 78, { w: 26, z: 3 });
  K2.laid(K, 1474, 1678, D, 36, [['cup', 1486], ['dish', 1504, 0], ['light', 1526, 3], ['dish', 1546, 1], ['cup', 1562], ['cup', 1590], ['dish', 1606, 2], ['light', 1628, 3], ['jug', 1646], ['cup', 1664]]);
  face(B, 1440, 1712, D, 14, { l: 54 }); branch(K, 1456, D, 94); branch(K, 1698, D, 94);
  // the cornice over the throne door, on its king's head; a knight of the house under it
  K.slab(quad(1756, 528, 120, 7), TRIMB, { z: 16, bev: 2.4, h: 3 }); K.slab(quad(1760, 535, 112, 4), GILD, { z: 14, bev: 1.2 }); for (let i = 0; i < 3; i++) K.slab(quad(1766 + i * 9, 539 + i * 7, 100 - i * 18, 7), TRIMB, { z: 12 - i * 3, bev: 2, h: 3 }); kingHead(K, 1816, 588, 22, { z: 6 }); niche(K, 1816, Y, 54, 116);
  // the screens under the minstrels' gallery: walnut, and two hatches through to the kitchens, the next course standing ready on them
  K2.panels(K, 16, 432, Y, 210); for (const [x, sd] of [[262, 1], [366, 4]]) K2.hatch(K, x, Y - 44, 74, 72, sd, (k, a, b, i) => (i % 3 === 0 ? pan(k, a, b, 6, 1) : i % 3 === 1 ? ham(k, a, b, 1) : plait(k, a, b, 5, i))); K2.joists(K, 16, 432, f + 16); K2.panels(K, 16, 432, f, 70); B.torch(314, 650, { r: 100 }).torch(212, 650, { r: 100 }).torch(92, 650, { r: 110 });
  for (const x of [92, 228, 364]) lancet(K, x, f - 90, 130); harp(K, 150, f); K2.chair(K, 260, f, 60); drum(K, 330, f, 13, 24); B.torch(160, 200).torch(296, 200);
  for (const x of [794, 1020, 1236]) crown(B, x, 556, 32, { big: 1 });
  B.dusk(16, 1904, 32, 190, 1.4); B.back(); standStatue(P.back, king({ stance: 'sword', mat: 'iron', crest: 'none', H: 84, seed: 8, plinth: { h: 18 } }), 1816, Y, { sx: 5, sy: 3 }); cloths(P, [[676, 244, 60, 170], [912, 244, 60, 170], [1128, 244, 60, 170], [1344, 244, 60, 170], [1580, 244, 60, 170], [1816, 244, 60, 170]]); arms(B, [1400, 606, 36], [92, 460, 40], [228, 460, 40, 'black'], [364, 460, 40]); return fin(B, { ...flames(B), motes: [[460, 1860, 120, 720, 14]] }); };
// what is leaded into the hall's six windows: his fathers and their knights by turns
const KING3 = [[[0.72, 9, 'crown'], [0.5, 5], [0.3, 9, 'key'], [0.14, 5]], { fig: 'king', y: 0.26, also: [[0.12, 9, 'v']] }, [[0.72, 9, 'moon'], [0.5, 5], [0.3, 9, 'sword'], [0.14, 5]]], KNIGHT3 = [{ fig: 'knight', y: 0.22 }, [[0.72, 9, 'helm'], [0.5, 9, 'v'], [0.3, 5], [0.14, 5]], { fig: 'knight', y: 0.22, face: -1 }], ARMS3 = [[[0.7, 9, 'sword'], [0.44, 5], [0.2, 9, 'bell']], [[0.76, 5], [0.54, 9, 'crown'], [0.32, 9, 'v'], [0.12, 5]], [[0.7, 9, 'key'], [0.44, 5], [0.2, 9, 'bell']]], LIGHTS = { 558: ARMS3, 794: KNIGHT3, 1020: ARMS3, 1236: KNIGHT3, 1462: KING3, 1698: ARMS3 };

// ---------------------------------------------------------------- 9i  the solar
const solar = (r) => { const B = mk(r, { royal: 1, floor: 'boards' }), K = B.K, P = B.P; free(B); W(B, f - 10); K2.panels(K, 16, 1264, f, 100); K2.roof(K, [300, 432, 624, 912, 1100, 1258], 32, { post: 62 });
  fire(B, 528, f, 92, 66, { top: 120, sh: 40 }); storm(K, 768, f - 74, 132, 212, { n: 3, story: 2, r: 280 }); K2.tapestry(K, 366, 122, 104, 128, 0); K2.tapestry(K, 1006, 122, 150, 128, 1);
  K2.spinning(K, 694, f); harp(K, 868, f); K2.chair(K, 616, f, 66, { gilt: 1 }); K2.chair(K, 440, f, 62); S2.press(K, 1156, f, 70, 128); K2.coffer(K, 226, f, 72, 34); K2.jug(K, 262, f - 34, 22); branch(K, 912, f, 96); branch(K, 336, f, 96); crown(B, 660, 128); sconce(K, 1128, 216, { r: 120 }); sconce(K, 236, 190, { r: 120 }); globe(K, 1028, f - 50, 30, f);
  over(B, (G) => K2.trap(G, 960, 1056, f)); B.dusk(16, 1264, 32, 92, 1.1); B.back(); arms(B); return fin(B, { ...flames(B), motes: [[260, 1200, 120, 330, 9]] }); };

// ---------------------------------------------------------------- 9j  the murder-hole chamber
const murderHole = (r) => { const B = mk(r, { floor: 'flags' }), K = B.K, P = B.P; W(B, f - 58); K2.roof(K, [24, 172, 320, 468, 616], 32, { post: 60, r: 40 });
  // the drum that lifts the gate, its chain up over a sheave and down through the floor
  chainDrum(K, 176, f - 46, 78, 26); for (const x of [128, 224]) { K.timber(x - 16, f, x, f - 78, 9, K2.OAKL, { sq: 1, z: 8, wob: 0 }); K.timber(x + 16, f, x, f - 78, 9, K2.OAKL, { sq: 1, z: 8, wob: 0 }); } chain(K, 176, 60, f - 72, { big: 1 }); K.timber(110, 74, 440, 74, 10, K2.OAK, { sq: 1, z: 6, wob: 0 }); for (const x of [176, 432]) { K.slab(disc(x, 84, 13), thorn, { box: box(x, 84, 14), z: 12, bev: 3 }); K.slab(disc(x, 84, 4), GIL, { box: box(x, 84, 5), z: 18, bev: 2 }); } chain(K, 432, 92, f - 32, { big: 1 });
  cauldron(K, 326, f, { r: 24, up: 34 }); cauldron(K, 534, f, { r: 24, up: 30 }); P.lamps.push({ x: 326, y: f - 12, z: 20, r: 120, k: 1.2, key: 2, rake: 1, in: [32, f + 7] }); P.lights.push({ x: 326, y: f - 11, lamp: 2 }); cordwood(K, 252, f, 38, 30); bolts(K, 40, f, 6, 70); armsRack(K, 572, f, 4, 0); storm(K, 306, f - 90, 84, 160, { n: 3 }); over(B, (G) => K2.grate(G, 384, 480, f, 400)); for (const s of [-1, 1]) K.timber(432, f - 34, 432 + s * 34, f - 2, 2.4, thorn, { z: 12, wob: 0, rough: 0 });
  B.torch(98, 206).torch(376, 206, { r: 120 }).torch(534, 206); stains(K, [[326, f - 64, 60, 8]], 0.8); B.dusk(16, 624, 32, 92, 1.3); B.back(); arms(B); return fin(B, { fires: [[326, f - 8, 0]], embers: undefined,  }); };

// ---------------------------------------------------------------- 9e  the long gallery of the state apartments, and the guard chamber under it
const longGallery = (r) => { const B = mk(r, { royal: 1, floorAt: (x, y) => (y === 23 ? 'runner' : 'state'), plat: 'stone' }), K = B.K, P = B.P, Y = 768; free(B); W(B, f - 58, {}); dado(K, 16, 1904, f, 56); dado(K, 16, 1904, Y, 56);
  const xs = [400, 552, 704, 856, 1008, 1160, 1312, 1464, 1616, 1768, 1890]; colonnade(K, xs, 128, 80, f, { pier: { w: 18 } }); const bay = xs.slice(0, -1).map((x, i) => (x + xs[i + 1]) / 2);
  bay.forEach((x, i) => { if (i % 2 === 0) storm(K, x, f - 62, 92, 196, { n: 3, vee: i % 4 === 0 ? 1 : 0, r: 230 }); else niche(K, x, f, 62, i < 9 ? 146 : 160); }); for (const x of [552, 856, 1160, 1616, 1768]) branch(K, x, f, 96);
  K.timber(1786, 156, 1874, 156, 4, FB.GIL, { z: 18, wob: 0, rough: 0 }); drape(K, 1788, 1808, 156, f - 4, { tie: -1, rail: false, z: 10 }); drape(K, 1850, 1872, 156, f - 4, { tie: 1, rail: false, z: 10 }); lancet(K, 350, f - 66, 130); sconce(K, 100, 90, { r: 120 }); K2.tapestry(K, 250, 200, 120, 104, 2);
  // the guard chamber: low vaults, the table where the war is laid out under its map, the horns he has taken
  const ys = [24, 212, 400, 588, 776, 964, 1152, 1312]; colonnade(K, ys, 580, 100, Y, { pier: { w: 20 } }); K2.warMap(K, 426, 578, 136, 104); K2.laid(K, 424, 566, Y, 36, [['light', 438, 2], ['cup', 456], ['dish', 494, 3], ['light', 534, 2], ['jug', 552]]);
  for (const x of [118, 682, 1058]) storm(K, x, Y - 66, 100, 200, { n: 3, r: 220 }); niche(K, 306, Y, 62, 150); niche(K, 870, Y, 62, 150); fire(B, 1770, Y, 110, 74, { top: 560, sh: 40, r: 220 }); K2.chair(K, 1858, Y, 66); K2.settle(K, 1650, 1694, Y); armsRack(K, 1572, Y, 7, 0); armsRack(K, 1236, Y, 8, 0); for (const x of [400, 588, 776, 1152, 1312]) B.torch(x, 652, { z: 30 }); branch(K, 212, Y, 96); branch(K, 964, Y, 96); B.torch(1664, 640, { r: 120 }).torch(1878, 640, { r: 120 });
  carpet(B, 1312, 1904, f); B.dusk(16, 1904, 32, 100, 1.2); B.dusk(16, 1904, 408, 470, 1); B.back(); const ST = ['sword', 'rest', 'halberd', 'spear']; [1, 3, 5, 7].forEach((i, k) => standStatue(P.back, king({ stance: ST[k], mat: k % 2 ? 'jet' : 'bronze', side: k % 2 ? -1 : 1, H: 104, seed: 50 + k }), bay[i], f, { sx: 5, sy: 3 })); standStatue(P.back, king({ stance: 'sword', mat: 'bronze', side: -1, H: 116, seed: 61 }), bay[9], f, { sx: 6, sy: 3 }); for (const [x, k] of [[306, 0], [870, 1]]) standStatue(P.back, king({ stance: 'halberd', mat: 'iron', crest: 'none', side: k ? -1 : 1, H: 104, seed: 70 + k }), x, Y, { sx: 5, sy: 3 }); cloths(P, [[1232, 590, 50, 120], [1364, 470, 44, 112]]); arms(B); return fin(B, { ...flames(B), motes: [[400, 1860, 100, 330, 10]] }); };

// ---------------------------------------------------------------- the small rooms: the fonts, the wayrings, the relic's cell, the secrets
const cell = (S, fn, air = {}) => (r) => { const B = mk(r, S), K = B.K, P = B.P; W(B, f - 58); fn(B, K, P); B.dusk(16, 624, 32, 96, 1.1); B.back(); if (B.last) B.last(P); arms(B); return fin(B, air); };
const bays3 = (K, o = {}) => { colonnade(K, [22, 206, 434, 618], 150, 92, f, { pier: { w: 18 }, ...o }); };
const font = (kind) => cell({ floor: 'runner' }, (B, K, P) => { dado(K, 16, 624, f, 54); bays3(K); if (kind) for (const x of [88, 140, 500, 552]) lancet(K, x, f - 66, 170); else for (const x of [114, 526]) storm(K, x, f - 66, 100, 196, { n: 3 }); branch(K, 206, f, 96); branch(K, 434, f, 96); }, { motes: [[100, 540, 110, 330, 7]] });
const ringRoom = (kind) => cell({ floor: 'runner' }, (B, K, P) => { dado(K, 16, 624, f, 54); bays3(K); for (const x of [114, 526]) niche(K, x, f, 62, 148); branch(K, 206, f, 96); branch(K, 434, f, 96); B.last = (Q) => { for (const [x, s] of [[114, 'halberd'], [526, 'rest']]) standStatue(Q.back, king({ stance: s, mat: kind ? 'jet' : 'bronze', side: x > 300 ? -1 : 1, H: 102, seed: x + kind }), x, f, { sx: 5, sy: 3 }); }; }, { motes: [[100, 540, 110, 330, 7]] });
const relicCell = cell({ royal: 1, floor: 'runner' }, (B, K, P) => { dado(K, 16, 624, f, 54); bays3(K); storm(K, 320, f - 66, 128, 210, { n: 3, story: 3, r: 260 }); drape(K, 212, 246, 168, f - 4, { tie: -1 }); drape(K, 394, 428, 168, f - 4, { tie: 1 }); K2.hound(K, 116, f, 116, 1); K2.hound(K, 524, f, 116, -1); branch(K, 206, f, 96); branch(K, 434, f, 96); }, { motes: [[160, 480, 100, 330, 9]] });
const secret = (k) => cell({ floor: 'flags' }, (B, K, P) => { K2.roof(K, [24, 172, 320, 468, 616], 32, { post: 60, r: 40 }); if (k === 0) { K2.cradle(K, 210, 380, f, 25, 3); cask(K, 404, f, 26, 34, { z: 6 }); B.torch(172, 196).torch(414, 196); } else if (k === 1) { bookcase(K, 192, 390, f - 190, f, { seed: 71, n: 3, things: { '1,3': [[0.5, 'skull']], '0,5': [[0.3, 'orb']] } }); K2.coffer(K, 70, f, 70, 40); B.torch(428, 200).torch(560, 200); } else { K2.coffer(K, 180, f, 84, 44); K2.coffer(K, 190, f - 44, 64, 32); K2.coffer(K, 300, f, 70, 38); sacks(K, 392, f, 3, 1); K2.coins(K, 306, f - 38, 5, 4, 20); B.torch(250, 196).torch(430, 196); K2.coffer(K, 470, f, 60, 34); } storm(K, k === 1 ? 484 : 96, f - 70, 66, 150, { n: 2 }); });

const ROOM = { keep_93: passage, keep_94: grandStair, keep_95: guardHall, keep_9f: oratory, keep_96: turret, keep_9h: muniments, keep_9k: crownTop, keep_walk: westWalk, keep_9g: leads, keep_97: greatChamber, keep_9a: chapelLoft, keep_9d: exchequer, keep_98: wellShaft, keep_99: stackRoom, keep_9b: buttery, keep_9c: greatHall, keep_9i: solar, keep_9j: murderHole, keep_9e: longGallery, keep_9m: relicCell, keep_dg: ringRoom(0), keep_dh: ringRoom(1), keep_di: font(0), keep_dj: font(1), keep_dk: secret(0), keep_dl: secret(1), keep_dm: secret(2) };
export const has = (r) => !!ROOM[r.id], paint = (r) => ROOM[r.id](r);
