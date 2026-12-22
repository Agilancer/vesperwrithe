// The Mages' Rise of Phobos (src/areas/magesrise.js), every room painted whole on the mason (tools/art/mason.mjs) in the
// college's own stuffs (wardwork.mjs): marble the moon has got into, laid course about with night-blue; brass, green copper,
// star tiles, books to the vault; crystal where the hill's own rock is let be. Its light is cold: the wards'. Only the Watch,
// who are not mages, keep a fire.
import { Mason, chain, pier, M, ST, IR, E, F, A, Img, hash, rng, clamp, vnoise, lerp, inPoly, quad, disc, worn, inRect, arch, ring, TILE, C } from '../mason.mjs';
import { cask, crate, bench, stool, table } from '../town_goods.mjs';
import { tools as toolsOn } from '../town_yards.mjs';
import { CLOTH } from '../cloth.mjs';
import { PHOBOS as PH, BOSSES_3 as B3 } from '../palette.mjs';
import { lettering, staple } from './market.mjs';
import { pits } from './perch.mjs';
import { ledgers, strongbox, armsRack } from './barbican.mjs';
import { banner as vBanner, shield } from '../heraldry.mjs';
import * as D from './wardwork.mjs';
import { MAR, IND, ROCK, CUP, BRS, WAL, VIO, BLU, ROS, WL, PALE, NAVY, TRIMM, TRIMN, NEARM, NEARN, DEEPM, RAW, COP, BRA, BRAD, WALN, WALD, WALP, CRYS, ablaq, wall, ablArch, column, starTiles, lace, within, course, parapet, hoop, ball, rod, wardLamp, wardFire, rune, prism, cluster, menhir, pylon, wardRing, books, libLadder, lectern, desk, chair, bell, block, crag, rockCap, flask, armillary, dial, telescope } from './wardwork.mjs';
const { sin, cos, exp, abs, max, min, floor, ceil, round, sqrt, hypot, PI, atan2 } = Math, box = (cx, cy, r) => [cx - r, cy - r, cx + r, cy + r], mod = (a, b) => ((a % b) + b) % b;

const S0 = { byRing: 1, heads: 1, lift: 26, metal: BRA, floor: 'flags', stair: 'stone', under: 'arches', rail: 'iron', plat: 'stone', trim: TRIMM, near: NEARM, wall: { ...PALE, b: 2 }, moon: 0.34, ch: [16, 16], cl: [20, 34], fade: [20, 64], body: (K, IN) => ablaq(K, IN, [0, 0, K.w - 1, K.h - 1], { z: 0, h: 16, pat: '110', seed: 9, pale: NEARM, dark: NEARN, tone: 0.8, cl: [20, 34] }) }, OUT = { ...S0, moon: 1, under: 'wall' };
const mk = (r, S) => { const B = new Mason(r, S); B.tips = []; return B; }, air = (B, o = {}) => o, lamp = (K, x, y0, y, o = {}) => wardLamp(K, x, y0, y, o), hole = (cx, foot, w, h, p = 0.62) => ({ cx, foot, w, h, p, G: arch(cx, foot, w, h, p) }), solidIn = (L) => (x, y) => !L.some((q) => q.G(x, y));
// a fire in a basket: the Watch's, nobody else's
const basketFire = (K, x, f) => { for (const s of [-1, 0, 1]) K.timber(x + s * 5, f - 22, x + s * 9, f, 3, M.iron, { z: 8, wob: 0, rough: 0 }); K.slab([[x - 13, f - 34], [x + 13, f - 34], [x + 8, f - 21], [x - 8, f - 21]], M.iron, { z: 14, bev: 2, h: 3, t: (a, b) => (mod(round(a - x), 5) < 2 ? 0.4 : -1.3) }); K.slab(quad(x - 15, f - 36, 30, 3), M.iron, { z: 18, bev: 1.2 }); K.P.lamps.push({ x: K.ox + x, y: K.oy + f - 42, z: 26, r: 150, k: 1.35, key: 1, rake: 1 }); K.P.lights.push({ x: K.ox + x, y: K.oy + f - 40, lamp: 2 }); };
// the Watch's colours: Velscour's gold on black
function colours(P, cx, y, w, h, o = {}) { const I = new Img(w + 30, h + 16); vBanner(I, { w, len: h, ...o, livery: o.livery || 'black' }); P.back.blit(I, round(cx - w / 2 - 15), y - 4); }
// a rail of brass along a gallery: turned posts, a hand rail, a foot rail
function balustrade(K, x0, x1, y, o = {}) { const h = o.h ?? 30, z = o.z ?? 6; for (let x = x0 + 4; x < x1 - 2; x += 12) { rod(K, x, y, x, y - h, 2.2, BRA, z); K.slab(disc(x, y - h * 0.5, 2.6), BRA, { box: box(x, y - h * 0.5, 3), z: z + 2, bev: 1.6 }); } rod(K, x0, y - h, x1, y - h, 4, BRA, z + 5); rod(K, x0, y - 5, x1, y - 5, 2.6, BRA, z + 3); for (const x of o.posts || [x0 + 3, x1 - 3]) { K.slab(quad(x - 3, y - h - 4, 6, h + 4), BRA, { z: z + 8, bev: 1.8 }); ball(K, x, y - h - 7, 4, BRA, z + 9); } }
// columns under a flight, where it goes over an open floor. a: how far along
const props = (B, f, L) => { for (const a of L) { const x = f.d > 0 ? f.X + a : f.X - a, y = f.Y - a + 15; column(B.K, x, y + 6, B.floorUnder(x, y + 8), 9, { z: -2 }); } };
// a well-head of the wards: a kerb of the two stones with brass on its lip and runes round it; the light in it is the game's (`wells`)
function wellHead(K, cx, f, w = 96, h = 30) { const x0 = cx - w / 2, ry = 8; ablaq(K, (x, y) => x >= x0 && x < x0 + w && y >= f - h && y < f, [x0, f - h, x0 + w, f], { z: 14, h: 15, pat: '01', cl: [16, 24], seed: 5, pale: { ...TRIMM, b: 3.2 }, dark: { ...TRIMN, b: 2.4 } }); K.tint((x, y, z) => (z > 10 && x >= x0 && x < x0 + w && y >= f - h && y < f ? 0.6 - 1.7 * abs((x + 0.5 - cx) / (w / 2)) ** 2.4 : 0)); K.field([x0 - 4, f - h - ry, x0 + w + 4, f - h + ry], (x, y) => hypot((x + 0.5 - cx) / (w / 2 + 3), (y + 0.5 - f + h) / ry) < 1, () => 20, BRA, { t: (x, y) => { const v = (y + 0.5 - f + h) / ry; return v > 0 ? 0.4 : -0.6; } }); K.glow((x, y) => hypot((x + 0.5 - cx) / (w / 2 - 3), (y + 0.5 - f + h) / (ry - 2.4)) < 1, [x0, f - h - ry, x0 + w, f - h + ry], (x, y) => { const q = hypot((x + 0.5 - cx) / (w / 2 - 3), (y + 0.5 - f + h) / (ry - 2.4)); return WL[q < 0.4 ? 5 : q < 0.7 ? 4 : q < 0.88 ? 3 : 2]; }, 22); for (let i = 0; i < 7; i++) rune(K, cx - 38 + i * 12.4, f - h + 13, i * 5 + 2); K.P.lamps.push({ x: K.ox + cx, y: K.oy + f - h - 10, z: 34, r: 210, k: 1.6, key: 3 }); }
// a great vault over a hall: its ribs come down on the wall's own shafts
const shaft = (K, x, y0, f, w = 14) => { pier(K, x, y0, f, w, { mt: { ...NEARM, b: 2.8 }, z: -2, round: 1, base: true }); };

// ================================================================ the undercroft
function undercroft(r) {
  const W = 1280, f = 368, t = 32, B = mk(r, S0), K = B.K, P = B.P; for (const [x, y] of [[103, 176], [451, 176], [1190, 196]]) lamp(K, x, x > 1000 ? t : 100, y, { r: 140, k: 1.3 });
  wall(K, 0, W, 0, f, { pat: '110', pale: { ...PALE, b: 2.2 } }); D.arcade(K, [16, 190, 364, 538, 712], f, 220, 104, 72, { wa: 1, pat: '110' }); course(K, 16, W, 62);
  // what is brought in and what goes out: blocks for the yard, crystal in its crates, stones that want their runes cut
  block(K, 108, f, 58, 34, { runes: 3 }); block(K, 118, f - 34, 42, 26, { dark: 1, rough: 1 }); for (const [x, s] of [[232, 0], [286, 4]]) cluster(K, x + 14, f - 22, 26, { n: 5, seed: x, foot: false, R: s ? BLU : VIO, tips: B.tips }); menhir(K, 410, f, 22, 88, { dead: 1 }); menhir(K, 452, f, 20, 74, { dead: 1, lean: 3 }); menhir(K, 494, f, 24, 92, { lamp: 70 }); for (const [x, y] of [[572, f], [598, f], [585, f - 27], [634, f]]) cask(K, x, y, 23, 28, { z: 3 });
  starTiles(K, 1130, 1246, 262, 3); wardRing(K, 1190, 118, 40, { lit: false });
  B.dusk(16, 1264, t, t + 60, 0.7); pits(B); B.back(); crate(P, 230, f, 34, 26, 3); crate(P, 284, f, 34, 26, 6); B.masonry(); return B.done({ air: air(B, { motes: [[1100, 1260, 60, 360, 5]], glints: B.tips }) });
}
// ================================================================ the Watch's post over the warded gate
function gatePost(r) {
  const f = 368, t = 80, B = mk(r, S0), K = B.K, P = B.P; lamp(K, 117, t, 186, { r: 130, k: 1.25 }); lamp(K, 523, t, 186, { r: 130, k: 1.25 });
  wall(K, 0, 640, 0, f, { pat: '110', pale: { ...PALE, b: 2.2 } }); D.arcade(K, [16, 218, 422, 624], f, 230, 134, 98, { wa: 1, wb: 1, pat: '110' }); armsRack(K, 66, f, 6, -4, 106); armsRack(K, 470, f, 6, -4, 106); basketFire(K, 392, f); K.slab(quad(244, f - 20, 78, 5), WALP, { z: 8, bev: 1.4 }); for (const x of [252, 314]) K.timber(x, f - 15, x, f, 5, WALN, { sq: 1, z: 6, wob: 0, rough: 0 });
  B.dusk(16, 624, t, t + 50, 0.7); pits(B); B.back(); colours(P, 320, 168, 48, 104); B.masonry(); return B.done({ air: air(B) });
}
// ================================================================ the Loggia
function loggia(r) {
  const W = 1280, f = 368, t = 32, B = mk(r, { ...S0, under: 'none' }), K = B.K, P = B.P, X = [16, 196, 376, 556, 736, 916, 1096]; for (const [x, y] of [[106, 178], [646, 116], [826, 178], [1006, 178]]) lamp(K, x, x === 646 ? t : 96, y, { r: 130, k: 1.25 });
  wall(K, 0, W, 0, 64, { pat: '110', seed: 4 }); parapet(K, 16, 1096, f, 40); D.arcade(K, X, f - 46, 212, 98, 58, { wa: 1, pat: '110', cw: 8 }); course(K, 16, 1100, 50);
  // the bell's bay: a wall behind it, and the frame it hangs in, where the Duke's chain holds it dumb
  wall(K, 1100, W, 0, f, { seed: 9, pale: { ...PALE, b: 1.9 }, dark: { ...NAVY, b: 1.3 } }); for (const x of [1116, 1252]) K.timber(x, f, x, 74, 13, WALN, { sq: 1, z: 2, wob: 0.2 }); K.timber(1106, 84, 1262, 84, 16, WALN, { sq: 1, z: 6, wob: 0.2 }); for (const s of [-1, 1]) K.timber(1184 + s * 62, 134, 1184 + s * 30, 92, 8, WALN, { sq: 1, z: 4, wob: 0.2 }); bell(K, 1184, 112, 46, { chained: 1 }); starTiles(K, 1124, 1244, 290, 2);
  props(B, B.flights.find((q) => q.x === 25), [70, 160, 250]); telescope(K, 300, f, 78, 1); chair(K, 246, f, 1); D.desk(K, 1010, 1076, f); D.armillary(K, 1058, f - 26, 11, { foot: f - 26 }); flask(K, 1024, f - 26, 1, BLU, 0); flask(K, 1038, f - 26, 1.1, VIO, 1);
  B.dusk(16, 1264, t, t + 40, 0.6); pits(B); B.back(); B.masonry(); return B.done({ air: air(B, { motes: [[60, 1090, 60, 340, 8]] }) });
}
// ================================================================ the Hall of Glyphs
function hallOfGlyphs(r) {
  const W = 1920, f = 768, g = 512, e = 368, t = 32, cx = 1168, cy = 300, B = mk(r, S0), K = B.K, P = B.P, Wn = hole(cx, 560, 316, 470); B.ledges['19,32'] = B.ledges['90,23'] = 'slab';
  for (const [x, y0, y] of [[408, 96, 210], [824, 96, 210], [1556, 80, 176], [1788, 80, 176], [408, 580, 640], [824, 580, 640], [1518, 460, 566], [1826, 460, 566], [150, t, 330]]) lamp(K, x, y0, y, { r: 150, k: 1.3 });
  wall(K, 0, W, 0, f, { in: solidIn([Wn]), pat: '110', pale: { ...PALE, b: 2.1 } }); lace(K, Wn, { s: 30, t: 16 });
  // the reading gallery on its arcade, books in every bay under it and over it
  D.arcade(K, [304, 460, 616, 772, 928], f, 632, 556, 524, { h: 14, pat: '10' }); D.arcade(K, [304, 512, 720, 928], g, 176, 78, t, { pat: '110' }); D.arcade(K, [1440, 1594, 1750, 1904], f, 540, 430, 380, { wb: 1, pat: '10' }); D.arcade(K, [1440, 1672, 1904], e, 158, 74, t, { wb: 1, pat: '110' });
  for (const [a, b, y, n] of [[330, 434, f, 5], [486, 590, f, 5], [642, 746, f, 5], [798, 902, f, 5], [334, 486, g, 9], [540, 694, g, 11], [748, 900, g, 9], [1468, 1568, f, 9], [1622, 1724, f, 9], [1778, 1878, f, 9], [1470, 1642, e, 6], [1702, 1860, e, 6]]) books(K, a, b, y, n, { seed: a + y }); libLadder(K, 566, 268, g, 1); libLadder(K, 1650, 570, f, -1); libLadder(K, 1500, 226, e, 1);
  balustrade(K, 304, 928, g, { posts: [307, 512, 720, 925] }); balustrade(K, 1440, 1904, e, { posts: [1443, 1672] });
  // the orrery: its great hoops, and its sun; what goes round on them is the game's
  rod(K, cx, t, cx, cy, 6, BRA, 20); for (const y of [60, 120]) ball(K, cx, y, 7, BRA, 20); hoop(K, cx, cy, 172, 172, 6, { z: 12, deep: 0, ticks: 48 }); hoop(K, cx, cy, 160, 160, 2.4, { z: 11, deep: 0 }); for (const [rx, w] of [[150, 4], [116, 3.4], [84, 3], [54, 2.6]]) hoop(K, cx, cy, rx, rx * 0.3, w, { tilt: -0.14, z: 18, deep: 8 }); hoop(K, cx, cy, 48, 162, 3, { tilt: 0.4, z: 14 }); ball(K, cx, cy, 17, { ...M.gilt, R: E.gold, b: 4.2, amp: 2.4 }, 26); P.lamps.push({ x: cx, y: cy, z: 40, r: 190, k: 1.2, key: 1 });
  lectern(K, cx + 8, 736); wardRing(K, cx, 650, 40, {}); for (const x of [1000, 1340]) wardFire(K, x, f, { h: 44 }); D.desk(K, 1366, 1430, f); flask(K, 1380, f - 26, 1, ROS, 2); D.armillary(K, 1412, f - 26, 11, { foot: f - 26 }); D.desk(K, 950, 976, f);
  dial(K, 150, 150, 46, { a: 0.7 }); lace(K, { cx: 150, foot: 470, w: 60, h: 110 }, { lit: 1 });
  B.dusk(16, 1904, t, t + 70, 0.8); pits(B); B.back(); B.masonry(); return B.done({ air: air(B, { orrery: [[cx, cy, 150, -0.14]], motes: [[960, 1400, 120, 720, 14], [320, 920, 540, 760, 6]] }) });
}
// ================================================================ the Ward Court
function wardCourt(r) {
  const W = 1920, f = 368, t = 32, B = mk(r, { ...S0, moon: 0.8 }), K = B.K, P = B.P, cx = 1496, q = 336, X = [820, 966, 1112, 1258]; for (const [x, y] of [[100, 180], [420, 180], [1039, 176], [1185, 176]]) lamp(K, x, 96, y, { r: 134, k: 1.25 });
  wall(K, 0, 820, 0, f, { pat: '110', pale: { ...PALE, b: 2.2 } }); D.arcade(K, [16, 186, 336, 500], f, 218, 108, 74, { wa: 1, pat: '110' }); course(K, 16, 820, 62); wall(K, 820, 1280, 0, 60, { pat: '110', seed: 11 }); D.arcade(K, X, f - 44, 214, 100, 54, { pat: '10' }); parapet(K, 820, 1262, f, 38); parapet(K, 1276, 1732, f, 38); course(K, 820, 1270, 46);
  books(K, 208, 316, f, 5, { seed: 3 }); menhir(K, 366, f, 22, 84, { lamp: 70 }); block(K, 420, f, 52, 32, { runes: 3 });
  // the well, and the pylons that keep it
  wellHead(K, cx, q); for (const x of [1330, 1664]) pylon(K, x, f, 150, { R: BLU, tips: B.tips }); for (const x of [1398, 1594]) menhir(K, x, q, 18, 62, { lamp: 50 });
  // the drum of the Ward Tower, going up out of the picture
  { const x0 = 1716, D0 = (x) => clamp((x + 0.5 - x0) / 150), IN = (x, y) => x >= x0 && y < f; ablaq(K, IN, [x0, 0, W, f], { z: 4, h: 16, pat: '10', seed: 21, pale: { ...PALE, b: 3 }, dark: { ...NAVY, b: 2.2 } }); K.tint((x, y, z) => (IN(x, y) && z > 0 ? -1.6 * (1 - D0(x)) ** 2.2 : 0)); for (const y of [96, 236]) { K.slab(quad(x0 - 4, y, W - x0 + 4, 7), TRIMM, { z: 14, bev: 2.2, h: 3 }); } K.slab(quad(x0 - 7, f - 26, W - x0 + 7, 26), TRIMM, { z: 12, bev: 3, h: 4 }); lace(K, { cx: 1812, foot: 210, w: 44, h: 88 }, { lit: 1, z: 6 }); starTiles(K, x0, W, 112 - 90, 3, { z: 6 }); }
  B.dusk(16, 1264, t, t + 50, 0.6); pits(B); B.back(); B.masonry(); return B.done({ air: air(B, { wells: [[cx, q - 30, 78, 0]], motes: [[1300, 1700, 60, 330, 10]], glints: B.tips }) });
}
const ROOM = { magesrise_1: undercroft, magesrise_2: wardCourt, magesrise_3: gatePost, magesrise_5: loggia, magesrise_6: hallOfGlyphs };
export const has = (r) => !!ROOM[r.id], paint = (r) => ROOM[r.id](r);
