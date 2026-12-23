// Duke Ormolu's garden (dukesrow_h), painted whole on the mason: the garden side of the house with the gilt capitals (the Row has its front:
// theRow in dukes.mjs), seen over a wall of clipped yew. The yew is cut open in the middle, and there is the lawn, mown in stripes, and the
// gravel up to his door. Four niches are cut in it, and before each a plinth: his hounds sit on those, but they are the lord's own
// (src/bosses/dukesrow.js: PLINTHS). Over the hedge at either hand is his grace in yew, in his wig. One of the two is not finished.
// The four ledges are laid by the lord: a stone terrace at each end, with what the gardeners put away under it, and a plinth that has had nothing
// on it yet. A pale edge along each says it is there to be stood on.
import { M, ST, clamp, vnoise, hash, quad, disc, arch, inRect, inPoly, TILE } from '../mason.mjs';
import * as D from './mansion.mjs';
import { STU, YW, LMG, STUC, TRI, TRID, GIL, GILD, WAL, SMO, sash, balcony, mansard, stack, houseDoor, column, cornice, band, scroll, steps, clipped, rustic, smooth, lampPost, vase, lineBox } from './mansion.mjs';
import { T as TT } from '../../../src/rooms.js';
import { PLINTHS } from '../../../src/bosses/dukesrow.js';
const { sin, cos, abs, max, min, floor, round, sqrt, PI, hypot } = Math, mod = (a, b) => ((a % b) + b) % b;
void mansard; void SMO; void balcony; void GIL; void ST; void YW; void disc; void sin; void cos; void PI; void scroll;

const TURF = { R: LMG, b: 2.2, amp: 1.6, tex: 'none' }, FAR = -64;
// mown turf over a kerb: a band the shears went one way to a band they went the other
export function turf(K, X0, X1, Y) {
  K.field([X0, Y, X1 - 1, Y + 6], () => true, (x, y) => 9 - (y - Y) * 0.3, TURF, { t: (x, y) => (y === Y ? 1.5 : y < Y + 2 ? 0.4 : -0.7 - (y - Y) * 0.2) + (mod(floor(x / 40), 2) ? 0.5 : -0.35) + (hash(floor(x / 2), y, 7) - 0.5) * 0.8 });
  for (let a = X0, i = 0; a < X1; i++) { let L = 30 + floor(hash(i, X0) * 22); if (X1 - a - L < 14) L = X1 - a; K.slab(quad(a, Y + 7, L, 8), TRID, { z: 8, bev: 1.6, h: 2.4, t: (hash(i, X0, 3) - 0.5) * 0.7 - 0.7 }); a += L; }
}
// his grace, in yew: the wig, the brow, the nose. done: 0, and the back half of him is still the block he is to be cut from
const PROFILE = inPoly([[-14, 74], [11, 74], [14, 66], [17, 63], [16, 59], [22, 56], [30, 51], [31, 46], [26, 43], [19, 43], [22, 39], [21, 36], [18, 34], [22, 30], [21, 25], [13, 22], [15, 16], [12, 10], [-14, 8]]), CALM = (x, y) => D.NAP(x, y) * 0.45;
function bust(K, x, foot, d, done = 1, S = 1.24) {
  const E = [[-9, 100, 10, 9], [-9, 88, 14, 9], [-9, 76, 17, 9], [-14, 63, 17, 10], [-17, 50, 17, 10], [-19, 37, 17, 10], [-21, 24, 17, 10], [-22, 12, 16, 10], [-2, 0, 40, 13]], z0 = -30, X = (a) => ((a + 0.5 - x) * d) / S, Y = (b) => (foot - b - 0.5) / S, r = (a, b, [cx, cy, rx, ry]) => 1 - (abs(a - cx) / rx) ** 2.6 - (abs(b - cy) / ry) ** 2.6, block = (a, b) => !done && a < -4 && a > -42 && b < 112;
  clipped(K, (p, q) => { const a = X(p), b = Y(q); return b >= 0 && (block(a, b) || PROFILE(a, b) || E.some((e) => r(a, b, e) > 0)); }, [x - 60, foot - 144, x + 60, foot], (p, q) => { const a = X(p), b = Y(q); if (block(a, b)) return z0 + 12 + min(5, min(112 - b, min(a + 42, -4 - a)) * 0.6); let m = PROFILE(a, b) ? 3 + 5 * clamp((24 - abs(a - 6)) / 18) : 0; for (const e of E) { const v = r(a, b, e); if (v > 0) m = max(m, 5 + sqrt(v) * 8); } return z0 + m; }, { sd: round(x), rag: 0.7, nap: CALM, t: (p, q) => { const a = X(p), b = Y(q); if (block(a, b)) return -0.3; let w = 0; for (const e of E) w = max(w, r(a, b, e)); if (w > 0) return w < 0.2 ? -1.6 : b < 13 ? -0.2 : 0.5; return (b > 55 && b < 63 && a > 5 ? -1.4 : 0) + (abs(b - 38.5) < 1.1 && a > 12 ? -1.8 : 0) + (b < 24 ? -0.9 : 0.1); } });
}
// what the gardeners put away: a barrow of clippings; the roller for the lawn
function barrow(K, x, f) {
  const z = -14, WD = { ...M.oak, b: 2.1 }; K.slab([[x - 24, f - 26], [x + 20, f - 26], [x + 12, f - 10], [x - 16, f - 10]], WD, { z, bev: 2, h: 3 }); K.timber(x + 16, f - 14, x + 34, f - 9, 3, WD, { sq: 1, z: z + 2, wob: 0 }); for (const s of [0, 1]) K.timber(x - 14 - s, f - 12, x - 38, f - 24 + s * 2, 3, WD, { sq: 1, z: z + 2 - s, wob: 0 }); K.timber(x - 12, f - 10, x - 14, f, 3, WD, { sq: 1, z: z + 2, wob: 0 });
  K.slab(disc(x + 30, f - 9, 9), { ...M.iron, b: 2 }, { box: [x + 20, f - 19, x + 40, f], z: z + 3, bev: 2, h: 2 }); K.slab(disc(x + 30, f - 9, 6), { ...M.oakD, b: 1.6 }, { box: [x + 22, f - 17, x + 38, f - 1], z: z + 4, bev: 1 }); D.leafBall(K, x - 6, f - 28, 13, { z: z - 4, sd: 5 }); D.leafBall(K, x + 9, f - 27, 9, { z: z - 5, sd: 9 }); K.timber(x - 26, f, x - 32, f - 62, 2.6, WD, { sq: 1, z: z - 2, wob: 0 }); for (let i = -2; i <= 2; i++) K.timber(x - 32 + i * 2, f - 62, x - 33 + i * 5, f - 74, 1.6, { ...M.iron, b: 2.2 }, { z: z - 1, wob: 0 });
}
function roller(K, x, f) {
  const z = -14, I = { ...M.iron, b: 2.2 }; K.slab(disc(x, f - 17, 17), { ...TRID, b: 2.3 }, { box: [x - 18, f - 35, x + 18, f], z, bev: 4, h: 6 }); K.slab(disc(x, f - 17, 4), I, { box: [x - 5, f - 22, x + 5, f - 12], z: z + 8, bev: 1.4 }); K.timber(x, f - 17, x + 40, f - 52, 3, I, { z: z + 8, wob: 0, rough: 0 }); K.timber(x + 34, f - 58, x + 46, f - 46, 4, { ...M.oak, b: 2.4 }, { z: z + 10, wob: 0 });
}
// a terrace: rough stone, an arch in it, a pale cope to stand on
function terrace(K, B, x0, x1, y, f) {
  const c = (x0 + x1) / 2, G = arch(c, f, 100, 74, 0.5); K.erase(G, [c - 51, f - 75, c + 51, f]); K.field([c - 51, f - 75, c + 51, f - 1], G, () => -30, { R: STU, b: 1.2, amp: 1.6, tex: 'cloth' }, { t: (x, y2) => -0.8 * clamp(1 - (y2 - f + 70) / 50) });
  rustic(K, (x, y2) => x >= x0 && x < x1 && y2 >= y + 8 && y2 < f && !G(x, y2), [x0, y + 8, x1, f], { h: 14, l: 34, z: -4, mt: { ...STUC, b: 2.7 }, seed: x0 }); void B;
}

export function ormoluGarden(r, H) {
  const { mk, OUT, CAPS, fin, pits, front, brickWall, creeper, shieldOn, pedestal, yewWall, solidCypress, pots, edge } = H, W = r.w * TILE, f = 768, c = W / 2, h = f - 62;
  const B = mk(r, { ...OUT, floor: 'turf', caps: { ...CAPS, turf } }), K = B.K, P = B.P, L = B.runs((x, y) => B.at(x, y) === TT.PLAT).map(([y, a, b]) => [a * TILE, (b + 1) * TILE, y * TILE]); for (const [a, , y] of L) B.ledges[a / TILE + ',' + y / TILE] = 'own';
  // the house: a lawn's length off, most of it asleep. Somebody has come to a window to watch
  for (const x of [452, 828]) stack(K, x - 28, 352, 408, 44, 3, FAR + 2); front(K, 400, 880, { z: FAR, f: h, eave: 456, band: 582, roof: 50, bays: [436, 506, 774, 844], lit: (i, s) => (s ? i === 0 || i === 3 : 0), sil: [0, 0, 0, 1], dormers: [[470, 0], [538, 0, 1], [742, 1, 1], [810, 0]], w: 30 });
  { const x0 = c - 84, x1 = c + 84, z = FAR + 3; smooth(K, inRect(x0, 456, x1 - x0, h - 456), [x0, 456, x1, h], { z }); for (const x of [c - 52, c, c + 52]) sash(K, x, 562, 26, 78, { z: z + 2, lit: x === c, arch: 1, sil: x === c ? 3 : 0 }); band(K, x0, x1, 578, 6, z + 1); houseDoor(K, c, h - 4, 44, 80, { z: z + 2 });
    for (const x of [c - 74, c - 28, c + 28, c + 74]) column(K, x, 468, h - 6, 15, { z: z + 6, cap: GIL, plain: 1 }); cornice(K, x0 - 4, x1 + 4, 460, { z: z + 12, freeze: 0 }); K.slab([[x0 - 8, 448], [c, 404], [x1 + 8, 448]], TRID, { z: z + 10, bev: 1.4, t: -0.5 }); for (const s of [-1, 1]) K.timber(c + s * 91, 447, c, 403, 8, TRI, { sq: 1, z: z + 17, wob: 0, rough: 0, t: s > 0 ? 0.5 : -0.1 }); shieldOn(K, c, 414, 22); steps(K, c - 44, c + 44, h, 1, { z }); }
  K.tint((x, y, z) => (z < -36 && y < h + 2 ? -0.95 - 0.5 * clamp((y - 560) / 130) : 0));
  // the lawn up to it, striped by the roller, and the gravel
  { const u = (x, y) => (x + 0.5 - c) / (y - h + 16), G = inRect(c - 60, h, 120, f - h); K.field([c - 60, h, c + 59, f - 1], (x, y) => G(x, y) && abs(u(x, y)) >= 0.5, () => FAR - 2, { ...TURF, b: 1.6 }, { t: (x, y) => (mod(floor(u(x, y) * 2.4 + 60), 2) ? 0.35 : -0.55) + (hash(x >> 1, y, 3) - 0.5) * 0.5 - 0.3 * clamp((y - h) / 60) }); K.field([c - 60, h, c + 59, f - 1], (x, y) => G(x, y) && abs(u(x, y)) < 0.5, () => FAR - 2, { ...STUC, b: 1.7, tex: 'none' }, { t: (x, y) => (abs(u(x, y)) > 0.42 ? -0.9 : 0) + (hash(x >> 1, y >> 1, 5) - 0.5) * 0.7 }); }
  // the yew: a wall of it either hand, stepped up where it ends, a niche for each hound; over it his grace, twice
  for (const s of [-1, 1]) { const at = (a, b) => (s < 0 ? [c - b, c - a] : [c + a, c + b]), [x0, x1] = at(52, 414), [u0, u1] = at(52, 80), [v0, v1] = at(378, 414); for (const [dx, y, k] of [[596, 470, 0.95], [528, 436, 1.15], [452, 462, 0.9], [404, 486, 0.8]]) solidCypress(K, c + s * dx, y, 640, k); bust(K, c + s * 314, 576, -s, s < 0 ? 1 : 0); yewWall(K, x0, x1, 566, f, { up: [[u0, u1, 22], [v0, v1, 22]], niches: PLINTHS.filter((x) => (x - c) * s > 0).map((x) => [x, 66, 132]) }); }
  K.tint((x, y, z) => (z > -24 && z < 2 && y > 630 && x > 226 && x < W - 226 ? -1.1 * clamp((y - 630) / 90) : 0));
  // the ends of it: the garden wall and its creeper, a terrace before it, a plinth with nothing on it; two lamps
  brickWall(K, 0, 226, 596, f); brickWall(K, W - 226, W, 596, f); creeper(K, 20, 190, 588, 690, 4); creeper(K, W - 170, W - 30, 588, 700, 12); K.tint((x, y, z) => ((x < 226 || x >= W - 226) && z < -6 && y > 590 ? -0.8 : 0));
  for (const [a, b, y] of L) { if (y < f - 60) terrace(K, B, a, b, y, f); else { const m = (a + b) / 2, w = b - a; K.slab(quad(a + 3, y + 6, w - 6, f - y - 12), { ...TRID, b: 2.8 }, { z: 6, bev: 2, h: 3 }); lineBox(K, a + 11, y + 14, w - 22, f - y - 26, 1.4, TRID, 8, { t: -0.6 }); K.slab(quad(a, f - 8, w, 8), TRID, { z: 10, bev: 1.8, h: 2.6 }); K.slab(quad(m - 13, y + 19, 26, 9), GILD, { z: 9, bev: 1.2, h: 1.6, t: -0.4 }); } }
  barrow(K, 132, f); roller(K, W - 144, f); for (const x of [246, W - 246]) lampPost(K, x, f, 150, { r: 150, k: 1.1, z: 2 });
  for (const x of PLINTHS) pedestal(K, x, f, 46, 37, 6, { ...TRI, b: 3.5 }); for (const x of [c - 66, c + 66]) { pedestal(K, x, f, 26, 48, 6, { ...TRI, b: 3.3 }); vase(K, x, f - 51, 12); }
  pits(B); B.back(); (B.more ||= []).push((T) => { for (const [a, b, y] of L) { T.slab(quad(a - 3, y, b - a + 6, 7), TRI, { z: 14, bev: 1.8, h: 2.6 }); T.slab(quad(a, y + 7, b - a, 3), TRID, { z: 9, bev: 1, t: -0.9 }); edge(T, a - 3, b + 3, y, [STU]); } });
  return fin(B, { moths: [[246, f - 136], [W - 246, f - 136]] }, { smoke: pots([[446, 346], [808, 346]]) });
}
void P0; function P0() { return [vnoise, inPoly, WAL, hypot]; }
