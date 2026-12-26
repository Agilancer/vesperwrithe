// Bellmourn at night: the rooms of src/town.js, painted from the same grids. Each is set out by hand here from the town's
// own modules: its light and stuffs (town_light.mjs), houses and roofs (town_build.mjs), the street and its great houses
// (town_street.mjs), stalls and gear (town_goods.mjs), the yards, the inn, the stable and the gate (town_yards.mjs), the
// cathedral (town_minster.mjs) and the lodge (town_lodge.mjs). What stands behind it all is town_sky.mjs.
import { Img, hash } from './px.mjs';
import { ENV as E, FOLK as F, ARMS as A, HERO as H } from './palette.mjs';
import { TILE } from '../../src/rooms.js';
import { SMITHY } from '../../src/town.js';
import { MODE } from './bm_mat.mjs';
import * as SOIL from './woods_soil.mjs';
import { SUN, Town, M, OAK } from './town_light.mjs';
import { inRect, house as house2, lantern } from './town_build.mjs';
import { rect as quad } from './woods_works.mjs';
import * as T from './town_street.mjs';
import * as G from './town_goods.mjs';
import * as Y from './town_yards.mjs';
import * as C from './town_minster.mjs';
import * as Q from './town_court.mjs';
import { paintLodge as lodge } from './town_lodge.mjs';
const min2 = Math.min, open = (room) => dawned({ room, W: room.w * TILE, H: room.h * TILE, FLY: (room.h - 2) * TILE, back: new Img(room.w * TILE, room.h * TILE), tiles: new Img(room.w * TILE, room.h * TILE), front: new Img(room.w * TILE, room.h * TILE), lamps: [], lights: [], smoke: [], moon: room.inside ? 0 : 1 }), dawned = (P) => (SUN.on ? SUN.enter(P) : P), done = (P, pools = []) => ({ back: P.back, tiles: P.tiles, front: P.front, lights: P.lights, smoke: P.smoke, pools, ...(P.moths || P.canopy ? { air: { moths: P.moths || [], leaves: P.canopy || [] } } : {}) });




function paintMarket(room) {
  const P = open(room), y0 = P.FLY, TEAL = F.teal, RED = A.crimson;
  const ST7 = [[13, RED, F.cream, 'blades', 'sword', 'BLADES'], [29, F.indigo, E.gold, 'armour', 'shield', 'ARMOUR'], [71, A.plum, F.cream, 'crystals', 'star', 'CHARMS'], [87, A.jade, F.cream, 'potions', 'potion', 'PHYSIC'], [106, TEAL, F.ochre, 'gems', 'gem', 'GEMS'], [122, H.leather, E.gold, 'curios', 'ring', 'CURIOS'], [136, RED, F.black, 'cards', 'dice', 'CHANCE']];
  const LAMPS = [150, 1226, 1820, 2090];   // none in the court: the way-stones carry their own cold lanterns, and the heart is red
  T.lampsAt(P, LAMPS); for (const [tx] of ST7) G.stallLamp(P, tx * TILE - 24); Q.courtLights(P);
  // ---- the street behind this one, seen in the gaps and over the low roofs
  T.backRow(P, 180, 250, { seed: 3, lo: 200, hi: 230 }); T.backHouse(P, 586, 700); T.backRow(P, 1230, 1350, { seed: 7, lo: 150, hi: 230, dark: 1 }); T.backRow(P, 1800, 1890, { seed: 9, lo: 170, hi: 240 }); T.backRow(P, 2050, 2112, { seed: 11, lo: 210, hi: 240 });
  T.alley(P, 186, 240, { h: 78 }); T.alley(P, 624, 694, { h: 90 }); T.alley(P, 1234, 1344, { h: 70 }); T.alley(P, 1814, 1884, { h: 84, gate: false }); T.alley(P, 2052, 2108, { h: 76 }); T.backRow(P, 2236, 2280, { seed: 14, lo: 170, hi: 230 }); T.alley(P, 2246, 2274, { h: 88, gate: false });
  // the lodge's end wall at the west door (he comes out of it): stone, then the jetty of the room he slept in
  { const K = new Town(P, 0, 0, 46, 18 * TILE + 4), f = 18 * TILE + 2; K.stones(inRect(0, 0, 35, f), [0, 0, 35, f], M.mossy, { ch: [8, 11], cl: [12, 22], seed: 2, tone: 1.2 }); for (let y = 0, k = 0; y < f - 10; k++) { const L = k % 2 ? 10 : 15, e = k % 2 ? 11 : 14; K.slab(quad(36 - L, y, L, e), M.dressed, { z: 4, bev: 1.8, h: 2, t: hash(k, 4) - 0.4 }); y += e; } K.timber(0, f - 5, 42, f - 5, 9, M.oak, { sq: 1, z: 12, wob: 0.3 }); K.put(); }
  // ---- the Pilgrims' Court, between the alley and the charm-seller's house: the way ring and the first Heartfont (tools/art/town_court.mjs)
  Q.court(P);
  // ---- the houses, west to east
  house2(P, 40, 148, { g: 'sdl', up: ['LD.'], roof: 'eave', dorm: [[60, 1]], chim: [[18, 30, 1]], shut: TEAL, pipe: 143, cat: 1 });
  house2(P, 240, 164, { g: 'lSd', up: ['DPx'], roof: 'gable', attic: 1, hue: F.cream, chim: [[128, 44, 0]], shut: RED, shop: 1 });
  house2(P, 424, 204, { g: 'w.dw', up: ['D.CL'], roof: 'eave', dorm: [[30, 0], [140, 1]], chim: [[170, 34, 1]], shut: OAK, pipe: 2 });
  house2(P, 1094, 142, { g: 'c.d', up: ['LD', 'BC'], roof: 'gable', attic: 0, chim: [[10, 40, 1]], shut: TEAL, sh: 76 });
  house2(P, 1344, 118, { g: '.w', up: ['lS'], roof: 'gable', attic: 1, hue: F.cream, shut: RED, chim: [[86, 40, 0]] });
  T.guildhall(P, 1468, 192);
  house2(P, 1676, 140, { g: '.wd', up: ['SL.'], roof: 'eave', dorm: [[52, 0]], chim: [[8, 30, 0]], hue: F.cream, shut: TEAL, pipe: 135 });
  house2(P, 1884, 172, { g: 'd.S.', up: ['xCDL'], roof: 'gable', attic: 0, shut: OAK, chim: [[20, 46, 1]], shop: 2 });
  house2(P, 2108, 146, { g: 'd.l', up: ['LD.', 'DPB'], roof: 'eave', chim: [[112, 32, 1]], shut: RED, sh: 76, cat: 2, lantern: 1 });
  house2(P, 2266, 120, { g: 'wd', up: ['DL'], roof: 'eave', hue: F.cream, shut: TEAL, dorm: [[20, 1]] });
  G.washing(P, 190, 240, y0 - 168); G.washing(P, 632, 692, y0 - 190); G.washing(P, 1820, 1882, y0 - 176);
  G.hangSign(P, 38, y0 - 150, 'bell'); G.crow(P, 500, y0 - 236); G.crow(P, 1730, y0 - 236, 1);
  // ---- the cloth merchant's balcony (a platform): brackets, bolts of cloth over the rail
  { const x0 = 33 * TILE, x1 = 39 * TILE, by = 17 * TILE; for (const [bx, d] of [[x0 + 9, 1], [x1 - 9, -1]]) T.bracket(P, bx, by + 6, d); T.boards(P, 33, 38, 17); T.rail(P, x0, x1, by);
    const K = new Town(P, x0, by - 28, x1 - x0, 32); for (const [k, R, w, hh] of [[14, RED, 16, 22], [40, F.indigo, 16, 18], [62, A.jade, 17, 23]]) G.hung(K, k, 2, w, hh, R, { z: 20, n: 3.5, rag: 2 }); K.put('front', { tidy: false }); }
  { const K = new Town(P, 520, y0 - 100, 40, 40); lantern(K, 20, 14, { free: 1 }); K.put('tiles', { tidy: false }); (P.moths ||= []).push([540, y0 - 78]); }   // (and the lamp hung under it)
  // crates (solid) and the cart beside them: its bed is exactly the platform, and the merchant's cloth hangs over its near side
  for (const [cx, cy] of [[560, 0], [584, 0], [560, 16], [584, 16]]) G.crate(P, cx, y0 - cy, 24, 16, cx + cy, { layer: 'tiles' });
  G.cart(P, 38 * TILE, y0, { w: 48, bed: 21 * TILE, flat: true, layer: 'tiles', drape: (K, x, bed) => { G.hung(K, x + 1, bed, 13, 19, RED, { n: 3 }); G.hung(K, x + 33, bed, 12, 16, F.indigo, { n: 3 }); } });
  // the guildhall's gallery (a platform of stone) and its balustrade; the tun stood before the arcade (solid)
  T.boards(P, 92, 103, 17, { stone: 1 }); T.balustrade(P, 92 * TILE - 2, 104 * TILE + 2, 17 * TILE); G.barrel(P, 95 * TILE + 2, y0, { w: 28, h: 32, tap: 1, layer: 'tiles' });
  // ---- the street's furniture: nothing shorter than a man stands nearer than him; what is on the cobbles is against the walls
  G.notice(P, 46, y0); G.sack(P, 530, y0); G.sack(P, 546, y0, F.ochre, { h: 15 });
  G.well(P, 1256); G.barrel(P, 1336, y0); G.bucket(P, 1326, y0); G.tree(P, 1847, { h: 205 }); G.bench(P, 1862, y0, { w: 48 });
  G.barrel(P, 2036, y0); G.barrel(P, 2058, y0, { h: 24, w: 18 }); G.crate(P, 2036, y0 - 28, 20, 16, 4); G.crate(P, 1998, y0, 24, 18, 3); G.pump(P, 2272, y0);
  G.sack(P, 1580, y0, F.cream); G.sack(P, 1596, y0, F.ochre, { h: 15 });
  for (const x of LAMPS) T.lamp(P, x);
  // ---- the stalls, each with its trader before it (src/town.js)
  for (const [tx, a, c, g, ic, name] of ST7) G.stall(P, tx * TILE - 24, { a, b: c, goods: G.GOODS[g], back: G.GOODS[g + 'Back'], icon: ic, name });
  T.street(P, 0, P.W, { puddles: [[506, 26], [1691, 34]], drains: [1100, 1780], lie: [[470, 60, 1], [600, 40, 1], [2010, 70, 1]] });
  Q.flags(P);   // (the court's own paving, over the street's)
  return done(P);
}

// ================================================================ the smithy
// Homunculus's house, the open-fronted workshop built against it (forge, bellows, anvil, trough, rack: where src/town.js
// SMITHY says his hands go), then the yard: the grindstone, the apprentice's bench, the yard gate, the fuel store.
function paintSmithy(room) {
  const P = open(room), y0 = P.FLY, S0 = SMITHY, OLV = F.olive;
  T.lampsAt(P, [648, 1144]); P.lamps.push({ x: 606, y: y0 - 74, z: 16, r: 90, k: 1.1 });
  // ---- what stands behind the yard: the next street's houses, a lime over the wall
  T.backRow(P, 640, 1150, { seed: 21, lo: 120, hi: 210, sink: 14 }); G.tree(P, 912, { h: 215, ring: false });
  house2(P, 20, 212, { g: 'ldw.', up: ['L.DB'], roof: 'eave', dorm: [[40, 0], [150, 1]], chim: [[14, 30, 1]], shut: OLV, cat: 1, lantern: 1 });
  G.hangSign(P, 236, y0 - 152, 'anvil');
  // ---- the workshop: its back wall in its own shade, what stands in it, then its posts, roof and stack before all of that
  Y.shed(P, S0); Y.forge(P, S0); Y.bellowsFrame(P, S0); Y.anvil(P, S0.anvilTop[0], -S0.anvilTop[1]); G.bucket(P, S0.anvilTop[0] - 34, y0); Y.quench(P, S0); Y.rackFrame(P, S0); Y.shedFront(P, S0);
  // ---- the yard: its wall and gate, the grindstone, the apprentice's bench under a pent roof, a cart wheel and its tyre
  G.lowWall(P, 632, 1150, y0, 62); Y.yardGate(P, 836, 60, 78);
  Y.grindstone(P, 664); Y.bench2(P); G.stool(P, 800, y0, 17); Y.tyre(P, 924);
  Y.store(P); G.woodpile(P, 1078, y0, 54, 4); G.woodpile(P, 62 * TILE, y0 - 1, 32, 4, 7, { layer: 'tiles' }); T.plankOn(P, 62 * TILE, 21 * TILE, 32);
  // ---- the street's end towards the cathedral
  house2(P, 1156, 150, { g: 'dw', up: ['DL'], roof: 'gable', attic: 1, hue: F.cream, shut: A.crimson, pipe: 4, chim: [[100, 40, 0]] });
  G.barrel(P, 1162, y0, { h: 30, w: 20 }); T.lamp(P, 648); T.lamp(P, 1144); G.hitch(P, 1122, y0); G.bucket(P, 612, y0, { water: 1 });
  T.street(P, 0, P.W, { seed: 3, drains: [770], lie: [[352, 16, 2], [424, 22, 2], [452, 12, 2], [500, 18, 2]] });
  return done(P);
}

// ================================================================ the inn, the plaza of the bell, the east gate
function paintInn(room) {
  const P = open(room), y0 = P.FLY, gx = 66 * TILE, pt = 16 * TILE, RED = A.crimson, LAMPS = [14, 620, 880, 1040];
  T.lampsAt(P, LAMPS); P.lamps.push({ x: gx + 94, y: pt + 48, z: 18, r: 110, k: 1.15 });
  // ---- behind everything: the next street, seen between the houses
  T.backRow(P, 290, 640, { seed: 31, lo: 150, hi: 230 }); T.backRow(P, 760, 900, { seed: 33, lo: 180, hi: 240 });
  // ---- the Tolling Bell: three storeys, the door under its lantern, its sign on a post in the street, hung clear of any head
  house2(P, 24, 276, { g: 'llaSl', up: ['LDCLl', 'DLPDL'], roof: 'eave', dorm: [[40, 1], [130, 0], [214, 1]], chim: [[30, 34, 1], [226, 34, 1]], shut: F.teal, lantern: 1, cat: 2, pipe: 270, sh: 76, shop: 3 });
  G.stand(P, 226, y0, 28, 156, (K, f) => { K.timber(14, f - 146, 14, f, 7, M.oak, { sq: 1, z: 8, wob: 0.3 }); K.slab(quad(8, f - 150, 12, 5), M.pale, { z: 14, bev: 1.6 }); K.slab(quad(7, f - 9, 14, 9), M.dressed, { z: 14, bev: 2 }); }); G.hangSign(P, 243, y0 - 138, 'bell', { fieldR: F.indigo });
  G.bench(P, 34, y0, { w: 44 }); G.mountingBlock(P, 92, y0); G.barrel(P, 262, y0, { tap: 1 }); G.barrel(P, 284, y0, { h: 24, w: 18 });
  // ---- the stable beside it; hay bales (solid) to climb by; Malakor's wagon, he stands at its tail
  Y.stable(P, 308, 100); for (const [bx, by] of [[304, 0], [304, 16]]) G.bale(P, bx, y0 - by, 32, 16, { layer: 'tiles' });
  G.wagon(P, 458);
  // ---- the houses behind the plaza, an alley between them
  T.alley(P, 596, 640, { h: 80 }); T.alley(P, 770, 804, { h: 88, gate: false });
  house2(P, 636, 136, { g: 'w.d', up: ['LDx'], roof: 'gable', attic: 1, hue: F.cream, shut: RED, chim: [[104, 42, 1]] });
  G.washing(P, 600, 640, y0 - 170);
  // ---- the town wall: the curtain with its walk and merlons, a stair turret, the watch's fire, the town's banner
  const wt = y0 - 196; Y.curtain(P, 800, gx); Y.turret(P, 808, wt); Y.banner(P, 'back', 900, wt + 24, 18, 58);
  // ---- the gatehouse (solid over the passage), the passage under it, the great grille drawn up in its slot
  Y.passage(P, gx, P.W, pt, { piers: [gx + 30, gx + 104, gx + 178], door: gx + 144, loops: [gx + 74, gx + 214], lantern: gx + 94 });
  Y.gatehouse(P, gx, P.W, pt, 1, { strings: [58, 150], loops: [[gx + 60, 84], [gx + 170, 84]], window: gx + 104 });
  for (const bx of [gx + 54, gx + 157]) Y.banner(P, 'tiles', bx, 166, 20, 62); Y.portcullis(P, gx + 16, pt);
  Y.jamb(P, gx, pt, 1); { const hx = P.W - 30; Y.doorframe(P, hx, pt, 1); }
  // ---- the plaza: the bell on its stone, a bench under the window beside it, lamps; Jory's corner by the gate
  G.bench(P, 644, y0, { w: 52 }); G.lowWall(P, 786, 814, y0, 26); Y.bellMonument(P, 744);
  G.ladder(P, 1000, y0, 1018, y0 - 96); G.bucket(P, 1030, y0); Y.sentryBox(P, 926); for (const x of LAMPS) T.lamp(P, x);
  G.barrel(P, 124, y0, { h: 26 }); G.sack(P, 148, y0, F.cream); G.crate(P, 572, y0, 22, 18, 5);
  T.street(P, 0, P.W, { seed: 5, puddles: [[214, 22], [1058, 30]], drains: [590], lie: [[296, 128, 1]] });
  return done(P);
}

// ================================================================ where he wakes: the Tolling Bell, his rooms over the market (tools/art/town_lodge.mjs)
function paintLodge(room) {
  const P = lodge(room), pools = room.ents.filter((e) => e.type === 'candle').map((e) => { const Q = lodge(room, e), out = { x: 0, y: 0, layers: {} }; let x0 = P.W, y0 = P.H, x1 = -1, y1 = -1;   // each standing candle's own light is a patch: the room painted again with that one lit
    for (const k of ['back', 'tiles']) for (let y = 0; y < P.H; y++) for (let x = 0; x < P.W; x++) if (Q[k].d[y * P.W + x] !== P[k].d[y * P.W + x]) { x0 = min2(x0, x); y0 = min2(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    out.x = x0; out.y = y0; for (const k of ['back', 'tiles']) { const im = new Img(x1 - x0 + 1, y1 - y0 + 1); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const c = Q[k].d[y * P.W + x]; if (c !== P[k].d[y * P.W + x]) im.d[(y - y0) * im.w + x - x0] = c; } out.layers[k] = im; }
    return out; });
  return done(P, pools);
}

// ================================================================ the cathedral: the west front and its scaffolded tower (tools/art/town_minster.mjs)
function paintCathedral(room) {
  const P = open(room), y0 = P.FLY, cx = 20 * TILE;
  T.lampsAt(P, [2 * TILE + 8, 37 * TILE + 8]);
  C.westFront(P); C.scaffold(P); C.tarpaulin(P, 34 * TILE - 34);
  // ---- the churchyard on the left: a yew, old stones, railings; Silas's yard on the right
  G.tree(P, 62, { h: 158, ring: false, kind: 'yew', tw: 16, y0: y0 }); C.graves(P, [[50, 27, 0], [86, 35, 1], [116, 25, 0]]); C.railing(P, 22, 148, y0);
  C.undertaker(P); G.wheelbarrow(P, 372, y0); T.lamp(P, 2 * TILE + 8); T.lamp(P, 37 * TILE + 8);
  T.street(P, 0, P.W, { seed: 7, drains: [412], lie: [[474, 70, 1]] });
  return done(P);
}

// ================================================================ outside the walls: the gate behind him, the ditch, the road east
function paintGate(room) {
  const P = open(room), y0 = P.FLY, gx = 6 * TILE, pt = 16 * TILE, bx0 = 104, bx1 = 252, b = P.back, PIERS = [108, 248];
  for (const x of PIERS) P.lamps.push({ x, y: y0 - 98, z: 26, r: 116, k: 1.4, rake: 1 }, { x, y: y0 - 26, z: 30, r: 60, k: 0.35 }); P.lamps.push({ x: 356, y: y0 - 66, z: 14, r: 64, k: 1.1 });
  // ---- the town wall beyond the ditch: far off and blue (its square tower, then the breach where it goes down into the
  // meadow), then the near run and the drum tower that ends it; the ditch along their feet with the moon lying in it
  Y.farWall(P, 214, 400); Y.nearWall(P, gx, 214); Y.ditch(P, gx, 400, bx1);
  // ---- the gatehouse's outer face (solid over the passage), and the passage he came out of
  Y.passage(P, 0, gx, pt, { piers: [30], seed: 43 }); Y.gatehouse(P, 0, gx, pt, -1, { strings: [70, 168], loops: [[24, 96], [64, 96]], seed: 41 }); Y.banner(P, 'tiles', 36, 182, 20, 62); Y.jamb(P, gx, pt, -1);
  // ---- the bridge over the ditch: a parapet behind him with a lamp at each end, the last lamps there are
  G.lowWall(P, bx0, bx1, y0, 22); for (const x of PIERS) { G.stand(P, x - 9, y0, 18, 42, (K, f) => { for (let y = f, k = 0; y > f - 34; k++) { const h = min2(9, y - f + 34); K.slab(quad(3, y - h, 12, h), M.dressed, { z: 12, bev: 1.8, h: 2.2, t: hash(k, x) - 0.5 }); y -= h; } K.slab(quad(0, f - 39, 18, 5), M.dressed, { z: 18, bev: 2, h: 2.6 }); }); T.lamp(P, x, { y0: y0 - 38, h: 70 }); }
  // ---- the Long Road: the way-post and its milestone, a cart wheel, a shrine with a light kept in it, a fence gone to ruin, the dead oak
  G.stand(P, 300, y0, 36, 32, (K, f) => G.wheel(K, 18, f - 11, 13, { spokes: 6, z: 4 })); G.signpost(P, 264, y0, { arms: [[-68, 1, 46], [-54, -1, 38]] }); G.milestone(P, 286, y0); Y.shrine(P, 356);
  Y.deadOak(P, 470, y0 + 3, 158); Y.ruinedFence(P); G.crow(P, 427, y0 - 27); G.crow(P, 504, y0 - 118, 1);
  // ---- the wood's edge: firs closing over the road, mist lying between their feet; one nearer than him at the picture's edge
  for (const [x, h, sd, n] of [[520, 158, 5, 1], [576, 146, 11, 1], [558, 200, 3, 0], [634, 214, 9, 0], [602, 246, 7, 0]]) Y.fir(b, x, y0 + 3, h, sd, { far: n }); Y.fir(P.front, 652, y0 + 10, 320, 13, { near: 1 });
  // ---- the ground: setts under the gate, the bridge's deck and arches over the water, then the Gallowswood's own earth and turf
  T.street(P, 0, bx0, { seed: 9 }); Y.bridge(P, bx0, bx1);
  { const WE = SOIL.fill(0), TF = SOIL.turf('a'); for (let x = bx1; x < P.W; x++) { for (let j = 0; j < 2 * TILE; j++) P.tiles.px(x, y0 + j, WE.get(x % WE.w, 40 + j)); for (let j = -SOIL.G; j < 2 * TILE; j++) { const c = TF.get(x % TF.w, SOIL.G + j); if (c >>> 24) (j < 0 ? b : P.tiles).px(x, y0 + j, c); } } }
  return done(P);
}


const PAINT = { bellmourn_market: paintMarket, bellmourn_smithy: paintSmithy, bellmourn_inn: paintInn, bellmourn_lodge: paintLodge, bellmourn_cathedral: paintCathedral, bellmourn_gate: paintGate };
// the town's own materials (bm_mat.mjs) are on while its rooms are painted, and off again for anyone borrowing a prop
export function paintTown(room) {
  MODE.town = true; MODE.cen = new Map(); MODE.lime = new Map(); MODE.glows = 0;
  try { const out = PAINT[room.id](room); return out; }
  finally { MODE.town = false; MODE.cen = null; MODE.lime = null; MODE.glows = 0; }
}
