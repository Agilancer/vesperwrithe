// The Gate of Phobos, seen from outside (room phobos_gate, src/phobos.js): the first sight of the city. The Long Road comes
// out of the burnt wood, paved again, past the last boundary piers, the gibbet and the sheriff's seized goods, to the moat;
// the drawbridge's seat and the stone pier it is let down from (the leaf itself moves: src/gatescene.js); the curtain of the
// twelve-sided wall running off along the Sill, its towers, the great drum that flanks the gate; and the gatehouse, cut open:
// the winch room over the vault, and under it the passage he walks through into the Barbican, one great leaf of the gate
// folded back on its wall and a knight in stone past it. Behind it all is the Gallowswood's last sky, so the road, the smoke
// and the burning glow run on from the wood without a seam (r.wsky in src/phobos.js).
//   Everything is built with the city's masonry (works.mjs) and lit by the moon and by the fires that burn here.
//   What the drawbridge's scene stands on must keep its place: the chains leave the gatehouse wall at (1370, 80), the sending
//   is thrown from the drum's lit loop at (1267, 105) and stands over the wall between x 902 and 1086.
import { GATE } from '../../../src/phobos.js';
import { CLOTH } from '../cloth.mjs';
import { banner as vBanner, shield } from '../heraldry.mjs';
import { statueKnight, stand as standStatue } from '../panels/_statue.mjs';
import { GROVE } from '../woods_grove.mjs';
import * as SOIL from '../woods_soil.mjs';
import { lantern } from '../town_build.mjs';
import { bell, plankOn } from '../town_street.mjs';
import { sackOn } from '../town_goods.mjs';
import { inLamp } from '../town_light.mjs';
import * as W from './works.mjs';
import { C, Town, M, ST, OAK, IR, BZ, E, F as FOLK, A, hash, rng, clamp, vnoise, lerp, cloth, inPoly, quad, disc, worn, inRect, arch, ring, stand, turn, wheel, TILE } from './works.mjs';
const { sin, cos, abs, max, min, floor, ceil, round, sqrt, hypot, PI, atan2 } = Math;
const FL = E.flame, WA = E.water, GR = E.grass, HL = E.hall;

const F = GATE.F * TILE, WL = F + GATE.water, MX0 = GATE.moat[0] * TILE, MX1 = (GATE.moat[1] + 1) * TILE, BX0 = GATE.bridge[0] * TILE;
const PR0 = GATE.pier[0] * TILE, PR1 = (GATE.pier[1] + 1) * TILE, PX0 = GATE.passage[0] * TILE, ROOF = GATE.roof * TILE;
const DRUM = { x: 1300, r: 84 }, WALL = { x0: 716, x1: 1250, top: 156 };
// the winch room over the vault, in room px
const ROOM = { x0: PX0 + 48, x1: PX0 + 330, y0: 14, y1: ROOF - 18 };
const LEAF = { x: PX0 + 58, w: 214, h: F - ROOF - 14 }, NICHE = { x: 1776, w: 128 };

// ================================================================ the road out of the wood
// the wall of the city going off along the Sill: its next faces, stage below stage, small and quiet in the smoke
function farWall(P) {
  const x0 = 392, w = WALL.x0 + 40 - x0, h = 230, Q = { ...P, W: w, H: h, FLY: h, back: new W.Img(w, h), lamps: [], lights: [], city: false }, K = new Town(Q, 0, 0, w, h);
  const STAGE = [[0, 158], [62, 142], [124, 124], [186, 102], [250, 80], [312, 66]], top = (x) => STAGE.reduce((t, [a, y]) => (x >= a ? y : t), 158), foot = h - 4;
  K.slab((x, y) => y > top(x) && y < foot, { R: ST, b: 2.3, amp: 2, tex: 'cloth' }, { box: [0, 60, w, foot], z: 0, bev: 1, t: (x, y) => { const r = floor((y + 200) / 8), s = floor((x + (r % 2) * 9) / 19), on = vnoise(x / 26, y / 13, 41) > 0.5; return (vnoise(x / 44, y / 26, 47) > 0.62 ? 0.75 : vnoise(x / 40, y / 24, 48) > 0.66 ? -0.8 : 0) + (on && ((y + 200) % 8 === 0 || (x + (r % 2) * 9) % 19 === 0) ? -1.3 : hash(s, r, 5) > 0.86 ? 0.7 : 0); } });
  for (const [a, y] of STAGE) { const e = min(w, (STAGE.find(([q]) => q > a) || [w])[0]), s = lerp(5, 8, a / w); K.slab(quad(a, y, e - a, 3), C.trim, { z: 5, bev: 1 }); for (let x = a + 2; x < e - s; x += s * 1.75) K.slab(quad(x, y - s, s, s + 1), C.trim, { z: 4, bev: 1 }); }
  for (const [x, r, up, cone] of [[62, 12, 30, 28], [186, 16, 40, 36], [250, 21, 60, 0]]) { const y = top(x) - up; W.cylinder(K, x, y, foot, r, { ...C.tower, tex: 'cloth' }, { n: 4, ch: 9, z: 5 }); W.hoop(K, x, y - 2, 4, r + 2.4, 9, { arc: 1 }); if (cone) W.spire(K, x, y - cone, y - 1, r + 2, { z: 14, vane: false }); else for (let i = -2; i < 3; i++) K.slab(quad(x + i * 8 - 2.5, y - 9, 5, 9), C.trim, { z: 26 - abs(i) * 5, bev: 1.2 }); for (const [d, u] of [[2, 16], [-3, 44]]) K.glow(inRect(x + d, y + u, 2, 5), [x + d, y + u, x + d + 2, y + u + 5], () => FL[3], 30); }
  K.put('back', { line: false });
  W.faraway(Q.back, [HL[0], HL[1], HL[1], HL[1], HL[2], HL[2], HL[2], HL[3]], { top: 150, lit: [FL[1], FL[2]], foot: 84 });
  P.back.blit(Q.back, x0, F + 4 - h);
}
// a boundary pier of the Watch, its lamp still lit
function pier(P, x) {
  stand(P, x - 30, F, 70, 150, (K, f) => { const X = 28; K.stones(inRect(X - 13, f - 104, 26, 104), [X - 13, f - 104, X + 13, f], C.near, { ch: [11, 14], cl: [11, 17], z: 2, seed: x, tone: 1, gone: 0 });
    K.slab(worn(inPoly(quad(X - 18, f - 12, 36, 13)), x, 0.6), C.trim, { box: [X - 20, f - 14, X + 20, f + 1], z: 10, bev: 2.4, h: 3 }); K.slab(quad(X - 16, f - 20, 32, 8), C.trim, { z: 7, bev: 2.4, h: 3 }); K.slab(quad(X - 17, f - 110, 34, 6), C.trim, { z: 9, bev: 2, h: 3 }); K.slab([[X - 15, f - 110], [X - 9, f - 118], [X + 9, f - 118], [X + 15, f - 110]], C.trim, { z: 7, bev: 3, h: 4 });
    K.slab(worn(disc(X, f - 124, 7.6), 3, 0.6), C.trim, { box: [X - 9, f - 133, X + 9, f - 115], z: 8, bev: 7, h: 7 }); K.slab(quad(X - 9, f - 74, 18, 24), C.trim, { z: 7, bev: 2, h: 2.4 }); K.carve((a, b) => { const v = b - f + 70, u = abs(a + 0.5 - X); return v >= 0 && v < 15 && abs(u - (6.4 - v * 0.42)) < 1.5; }, 1.8, { box: [X - 9, f - 72, X + 9, f - 52], t: 1.2 }); lantern(K, X + 26, f - 92, { side: -1, r: 1, k: 0 }); P.lamps.pop(); P.lamps.push({ x: x - 30 + X + 27, y: F - 88, z: 13, r: 58, k: 2.3, rake: 1 }); });
}
// the gibbet: a squared post in a cairn, its arm braced out over the road, and the cage, whose door hangs open. Nobody is in it
function gibbet(P) {
  const x = 352; stand(P, x - 26, F, 130, 210, (K, f) => { const X = 26, T = f - 196, c = X + 66;
    for (const [d, r, u] of [[-13, 8, 0], [-3, 11, 0], [10, 10, 0], [20, 7, 0], [2, 8, 8]]) K.slab(worn(disc(X + d, f - r * 0.5 - u, r, r * 0.75), d + 30, 0.9), C.near, { box: [X + d - r - 2, f - 26, X + d + r + 2, f + 2], z: 10 + r * 0.3, bev: 4, h: 5 });
    K.timber(X + 3, f + 2, X + 2, T, 11, M.oak, { sq: 1, z: 2, wob: 0.8, rag: 3, rag0: false }); K.timber(X - 12, T + 9, X + 78, T + 8, 9, M.oak, { sq: 1, z: 6, wob: 0.6, rag: 2 }); K.timber(X + 4, T + 50, X + 42, T + 12, 7, M.oakD, { sq: 1, z: 4, wob: 0.5 });
    for (const [a, b] of [[X + 2, T + 8], [X + 40, T + 11], [X + 6, T + 46]]) K.slab(disc(a, b, 2.2), M.iron, { box: [a - 3, b - 3, a + 3, b + 3], z: 14, bev: 1.4 }); K.slab(quad(c - 3, T + 3, 6, 12), M.iron, { z: 13, bev: 1.4 });
    const y0 = T + 38, H = 50, half = (v) => 14 * (v < 0.22 ? sqrt(v / 0.22) * 0.9 : v < 0.86 ? 0.9 + 0.1 * sin((v - 0.22) * 4) : 1 - (v - 0.86) * 1.9);   // the cage: a man's height of iron hoops
    for (const k of [-1, -0.5, 0.5, 1]) for (let j = 0; j < H; j++) K.slab(quad(c + k * half((j + 0.5) / H) - 1, y0 + j, abs(k) === 1 ? 2.4 : 1.6, 1.2), M.iron, { z: 8 + (1 - abs(k)) * 9, bev: 0.8, t: k > 0 ? 0.7 : -0.4 });
    for (const v of [0.22, 0.52, 0.86]) { const hw = half(v); K.slab(quad(c - hw - 1, y0 + v * H, hw * 2 + 2, 2.6), M.iron, { z: 18, bev: 1 }); } K.timber(c, y0 + 1, c, y0 - 4, 4, M.iron, { z: 14, wob: 0 });
    { const dx = c + 14, dy = y0 + 14; for (const u of [0, 7]) K.timber(dx + 3 + u, dy + u * 0.3, dx + 3 + u, dy + 28 + u * 0.3, 1.8, M.iron, { z: 20, wob: 0, rough: 0, t: 0.6 }); for (const v of [0, 13, 27]) K.timber(dx, dy + v, dx + 11, dy + v + 3, 1.8, M.iron, { z: 21, wob: 0, rough: 0, t: 0.4 }); }   // its door
    K.after.push((I) => { for (let y = T + 14; y < y0 - 3; y++) { const o = (y - T) % 5; I.px(c - 1, y, IR[o < 3 ? 4 : 1]); I.px(c, y, IR[o < 3 ? 2 : 5]); if (o === 1) I.px(c + 1, y, IR[3]); } }); });
}
// the sheriff's seizure cart: what was taken from the hanged, roped down and never fetched. Its shaft's top is the row he can
// step up on, its load's top the next (src/phobos.js: plats 19-22 and 23-28)
function cart(P) {
  const x0 = 296, w = 184, h = 72, K = new Town(P, x0, F - h, w, h), f = h, L = 368 - x0, top = f - 64, sh = f - 32, wood = M.plank;
  // the shaft, and the prop that holds it level
  K.timber(304 - x0, sh + 2.4, L + 20, sh + 2.4, 4.8, M.pale, { sq: 1, z: 14, wob: 0, rough: 0 }); K.timber(306 - x0, sh + 8, L + 16, sh + 7, 3.4, M.oakD, { sq: 1, z: 6, wob: 0.3 }); K.timber(324 - x0, sh + 4, 317 - x0, f + 1, 4, M.oak, { sq: 1, z: 9, wob: 0.3 }); for (const a of [312, 334, 354]) K.slab(quad(a - x0, sh, 4, 9), M.iron, { z: 17, bev: 1.2 }); K.slab(disc(306 - x0, sh + 4, 3.4), M.iron, { box: [300 - x0, sh, 311 - x0, sh + 9], z: 18, bev: 1.8 });
  // three crates under one rail, each its own make: a cross-braced one, a long one, a sea-chest
  const cr = [[0, 25, 1], [25, 41, 2], [66, 30, 3]]; for (const [d, q, kind] of cr) { const a = L + d; K.slab(quad(a, top + 3, q, 36), M.oakD, { z: 4, bev: 1.4 }); const n = 5; for (let i = 0; i < n; i++) K.slab(quad(a + 1, top + 5 + i * 6.6, q - 2, 6.2), wood, { z: 7, bev: 1.1, h: 1.2, uv: (p, r) => [p + d * 9, r], t: (hash(d, i, 4) - 0.5) * 1.3 });
    for (const s of [a + 2.4, a + q - 2.6]) K.timber(s, top + 4, s, top + 38, 4.4, M.oak, { sq: 1, z: 10, wob: 0, t: 0.3 }); if (kind === 1) K.timber(a + 4, top + 35, a + q - 4, top + 8, 4, M.oak, { sq: 1, z: 9, wob: 0.2 }); if (kind === 2) { K.slab(quad(a + 13, top + 12, 15, 16), M.oakD, { z: 9, bev: 1.4 }); K.carve((p, r) => { const v = r - top - 14, u = abs(p + 0.5 - a - 20.5); return v >= 0 && v < 11 && abs(u - (5 - v * 0.44)) < 1.2; }, 2, { box: [a + 13, top + 12, a + 28, top + 28], t: -2.6 }); }
    if (kind === 3) for (const v of [11, 27]) K.slab(quad(a, top + v, q, 4), M.iron, { z: 12, bev: 1.2 }); }
  for (const u of [12, 58, 82]) { K.timber(L + u, top + 2, L + u + 1, top + 38, 3, M.sack, { z: 14, wob: 0.6 }); K.slab(disc(L + u + 0.5, top + 20, 2.8), M.sack, { box: [L + u - 4, top + 16, L + u + 5, top + 25], z: 17, bev: 2 }); }
  // the rail he stands on, the bed, its stakes
  for (let a = L - 1, i = 0; a < L + 97; i++) { const q = min(L + 97 - a, 28 + floor(hash(i, 8) * 12)); K.slab(quad(a, top, q, 5), M.pale, { z: 20, bev: 1.2, h: 1.6, t: (hash(i, 9) - 0.5) * 0.7 + 0.2, uv: (p, r) => [p, r + i * 9] }); a += q; } K.timber(L - 4, f - 27, L + 100, f - 27, 7, M.oak, { sq: 1, z: 18, wob: 0.3 }); for (const u of [1, 32, 64, 94]) { K.slab(quad(L + u - 2, f - 31, 5, 9), M.iron, { z: 22, bev: 1.4 }); K.slab(quad(L + u - 2, top, 5, 8), M.iron, { z: 23, bev: 1.4 }); }
  for (const c of [386, 446]) wheel(K, c - x0, f - 16.5, 16, { spokes: 8, z: 24 });
  K.put('tiles', { tidy: true });
  for (let x = 304; x < 368; x++) P.tiles.px(x, F - 32, OAK[hash(x >> 2, 1) > 0.25 ? 5 : 4]); for (let x = 367; x < 465; x++) P.tiles.px(x, F - 64, OAK[hash(x >> 2, 2) > 0.25 ? 5 : 4]);
  // a levy pennant caught under the last cleat: his gold V on red, torn (its cloth waves: tools/art/cloth.mjs)
  if (!CLOTH.bare) { const R = E.carpet, T = P.tiles, D = [0, 0, 1, 1, 0, 0, -1, -1, 0, 1, 1, 0, 0, -1, 0, 1, 0, 0]; for (let j = 0; j < 34; j++) for (let i = 0; i < 18; i++) { const hem = 33 - [0, 1, 1, 3, 6, 5, 3, 2, 5, 8, 7, 4, 2, 1, 3, 5, 4, 2][i]; if (j > hem) continue; const v = abs(i - 8.5), n = j - 6; T.px(441 + i, F - 58 + j, n >= 0 && n < 14 && abs(v - (6 - n * 0.46)) < 1.1 ? E.gold[i > 8 ? 3 : 2] : R[clamp(2 + D[i] - (j < 2 ? 1 : 0), 1, 3)]); } }
}
// the Sill's own edge behind the road: burnt turf, a field wall gone down, grave boards; his road is paved before it
function verge(P) {
  const b = P.back, top = (x) => F - 9 - 5 * sin(x / 63) - 3 * sin(x / 21 + 1) - (vnoise(x / 8, 4, 5) - 0.5) * 5, R = [HL[0], HL[0], HL[1], HL[1], HL[2]];
  for (let x = 0; x < MX0; x++) { const t = round(top(x)); for (let y = t; y < F + 2; y++) { const n = vnoise(x / 9, y / 3, 6); b.px(x, y, R[clamp(round(1.1 + (y - t < 1 ? 2.6 : y - t < 3 ? 1.2 : 0) + (n - 0.5) * 2.4), 0, 4)]); } if (hash(x >> 1, 3) > 0.6) for (let j = 1; j < 2 + hash(x, 5) * 5; j++) b.px(x + (j > 3 ? 1 : 0), t - j, HL[j > 2 ? 3 : 2]); }
  stand(P, 210, F, 130, 34, (K, f) => { const top2 = (x) => f - 26 + 16 * clamp((x - 74) / 40) + (vnoise(x / 6, 2, 9) - 0.5) * 6; K.stones((x, y) => y > top2(x) && x > 3, [2, 0, 118, f], C.near, { ch: [6, 8], cl: [9, 17], seed: 23, tone: 1.3, roll: 3 }); for (const [x, r] of [[106, 5], [118, 4], [125, 3]]) K.slab(worn(disc(x, f - r * 0.6, r * 1.3, r), x, 0.8), C.near, { box: [x - 9, f - 12, x + 9, f + 2], z: 8, bev: 3, h: 4 }); });
  stand(P, 560, F, 90, 40, (K, f) => { for (const [x, h, l] of [[8, 26, -2], [30, 31, 2], [53, 24, 3]]) { K.timber(x, f + 2, x + l, f - h, 5, M.oakD, { sq: 1, z: 4, wob: 0.4 }); K.timber(x + l * 0.6 - 7, f - h * 0.72, x + l * 0.6 + 7, f - h * 0.76, 4, M.oakD, { sq: 1, z: 6, wob: 0.3 }); } });
}

// the wash-out the cart was left at: the road's culvert has fallen in, and four tiles of paving with it (src/encounters/ways.js: the page's grid).
// Its two banks are the road's own courses broken off over earth, the old culvert's ring stands in the back of it, and the blocks lie where they fell
const WASH = [31 * TILE, 35 * TILE, F + 2 * TILE];
function washout(P) {
  const [x0, x1, y1] = WASH, X = x0 - 24, w = x1 - x0 + 48, h = y1 - F, bank = (y, s) => (y < 9 ? -1 : y < 16 ? 3 : 5) + round(4 * vnoise(y / 5, s, 3)) - (y > 22 ? floor((y - 22) / 2) : 0), open = (x, y) => y >= F && y < y1 && x >= x0 + max(-1, 3 - bank(y - F, 1)) - 3 && x < x1 - max(-1, 3 - bank(y - F, 2)) + 3;
  for (let y = F - 2; y < y1; y++) for (let x = x0 - 6; x < x1 + 6; x++) if (open(x, max(F, y)) && x >= x0 - 3 && x < x1 + 3) { P.tiles.px(x, y, 0); if (y >= F) { const n = vnoise(x / 11, y / 4, 13), d = (y - F) / h; P.tiles.px(x, y, HL[clamp(round(0.9 - d * 0.9 + (n - 0.5) * 1.7), 0, 1)]); } }
  for (let x = x0 - 3; x < x1 + 3; x++) { const n = vnoise(x / 7, 3, 8); P.tiles.px(x, y1, HL[n > 0.42 ? 4 : 3]); P.tiles.px(x, y1 + 1, HL[n > 0.6 ? 3 : 2]); if (n > 0.5) P.tiles.px(x, y1 + 2, HL[2]); }
  const K = new Town(P, X, F - 6, w, h + 10), L = (x) => x - X, f = 6, g = f + h, c = L((x0 + x1) / 2) + 5;
  // the culvert's mouth
  K.slab((a, b) => { const r = hypot(a + 0.5 - c, b + 0.5 - (g - 5)); return r < 17 && r > 10 && b < g; }, C.near, { box: [c - 18, f, c + 18, g], z: -4, bev: 2, h: 2.6, t: (a, b) => { const q = (atan2(g - 5 - b, a + 0.5 - c) / PI) * 7; return (q + 20) % 1 < 0.17 ? -1.5 : (hash(floor(q), 6) - 0.5) * 0.7 - 0.7; } });
  K.glow((a, b) => hypot(a + 0.5 - c, b + 0.5 - (g - 5)) < 10.4 && b < g, [c - 11, g - 16, c + 11, g], (a, b) => (b > g - 4 ? WA[b === g - 3 ? 2 : 1] : ST[0]), -8);
  // the banks: the paving's two courses, broken off unevenly, each side its own way
  for (const [s, e] of [[1, L(x0)], [-1, L(x1)]]) { const q = (u, v) => [e + s * u, f + v], r = (k) => hash(k, e, 5);
    K.slab([q(-15 - 5 * r(1), 0), q(1.6, 0), q(0.6 - 2 * r(2), 4), q(-2, 9), q(-17, 9)], C.trim, { z: 9, bev: 1.6, h: 2.4, t: (r(3) - 0.5) * 0.6 }); K.slab([q(-20, 9), q(3 + 2 * r(4), 10), q(4 + 2 * r(5), 16), q(-18, 17)], C.near, { z: 7, bev: 2, h: 2.6, t: -0.4 });
    for (const [u, v, R] of [[-1, 22, 5], [2, 28, 4.4]]) K.slab(worn(disc(e + s * u, f + v, R * 1.3, R), e + v, 0.9), C.near, { box: [e - 14, f + v - 7, e + 14, f + v + 7], z: 4, bev: 3, h: 3.4, t: -0.8 }); }
  // what fell: three paving blocks, one of them on its end against the bank
  K.slab([[L(x0) + 5, g - 13], [L(x0) + 13, g - 15], [L(x0) + 17, g], [L(x0) + 7, g]], C.trim, { z: 8, bev: 2, h: 2.8, t: -0.4 }); for (const [a, b, u, v] of [[18, 15, 6, 5], [49, 12, 5, 4]]) K.slab([[L(x0) + a, g - u], [L(x0) + a + b, g - v], [L(x0) + a + b + 1, g + 1], [L(x0) + a - 1, g + 1]], C.trim, { z: 10, bev: 1.8, h: 2.6, t: -0.3 });
  K.put('tiles', { line: false, tidy: true });
}

// ================================================================ the wall, its towers, the moat
function walls(P) {
  const X0 = WALL.x0 - 24, w = PX0 + 10 - X0, H = WL + 2, K = new Town(P, X0, 0, w, H), L = (x) => x - X0;
  // the fires of this side: one on the square tower, one on the drum by the bridge, and what the watch has lit along the walk
  W.curtain(K, L(732), L(WALL.x1), WALL.top, H, { seed: 41, batter: 72, parapet: { h: 15 } });
  W.string(K, L(732), L(WALL.x1), WALL.top + 84, 1); for (const [x, lit] of [[846, 1], [928, 0], [1120, 0]]) W.loop(K, L(x), WALL.top + 38, 26, 2, { lit });
  // the shadows the square tower and the drum throw along it, away from the moon
  for (const [x, w2, top] of [[998, 30, 70], [DRUM.x - DRUM.r, 40, 0]]) K.tint((a, b) => { const d = L(x) - a - 0.5, r = floor(b / 13), near = hypot(a - L(1178), (b - WALL.top - 92) * 0.8), w = w2 - (vnoise(r, 4, x) > 0.5 ? 4 : 0) - (near < 74 ? 60 : near < 96 ? 26 : near < 118 ? 12 : 0); return d > 0 && d < w && b > top + d ? -1.15 : 0; });   // (and give way, course by course, to the fire there)
  for (const x of [884, 1148]) W.cresset(K, L(x), WALL.top - 54, 0, 16, { r: 74, k: 1.1, pole: 39 });
  W.cresset(K, L(1178), WALL.top + 92, 1, 0, { r: 128, k: 1.7 });
  // the round tower the wall turns on, under its slates
  W.roundTower(K, L(760), 37, 112, H, { z: 8, strings: [196], loops: [[-15, 254, 20], [14, 244, 20, 2]], head: 'cone', rise: 34, foot: 64, flare: 6 });
  // the square tower: a plain face, for the sending is thrown across it (src/gatescene.js)
  W.squareTower(K, L(1040), 42, 84, H, { z: 16, strings: [222], loops: [[0, 142, 28], [-26, 238, 20], [26, 238, 20], [0, 296, 14]] });
  W.cresset(K, L(1040), 246, 0, 20, { r: 104, k: 1.6 });
  // the great drum of the gate, going up out of sight
  W.roundTower(K, L(DRUM.x), DRUM.r, 0, H, { z: 6, n: 11, ch: [12, 19], strings: [54, 198], flare: 13, foot: 76, loops: [[-33, 84, 26, 1], [25, 104, 24], [50, 232, 22], [-46, 222, 22]] });
  K.tint((a, b) => { const d = L(PX0) - a - 0.5; return d > 0 && d < 9 + (vnoise(b / 11, 2, 7) > 0.5 ? 5 : 0) ? -1.3 : 0; });   // (the gatehouse stands before it)
  K.put('back');
  shieldOn(P, DRUM.x + 4, 210);
  // the city's colours, where the road comes up under them
  vBanner(P.back, { cx: 761, top: 130, w: 44, len: 100, livery: 'red', tail: 'point', crown: false, seed: 5, lean: 0.05 });
}
// his arms in stone on the drum's face, a hood-mould over them and the shadow they throw
function shieldOn(P, cx, top) {
  const w = 46, h = 58, T = new W.Img(w + 30, h + 30); shield(T, w / 2 + 15, 8, { w, h, mono: ST, base: 0.52, rim: ST }); const sh = (x, y) => x >= 0 && y >= 0 && x < T.w && y < T.h && T.a(x, y), X = cx - w / 2 - 15;
  for (let y = 0; y < T.h; y++) for (let x = 0; x < T.w; x++) if (!sh(x, y) && (sh(x + 3, y - 3) || sh(x + 1, y - 1))) { const i = ST.indexOf(P.back.get(X + x, top - 8 + y)); if (i > 0) P.back.px(X + x, top - 8 + y, ST[max(0, i - 2)]); }
  P.back.blit(T, X, top - 8);
}
function moat(P) {
  W.water(P, MX0, PX0, WL);
  // the bank's wall, the pier the leaf is let down from, the gate's own footing: coursed, kerbed, green where the water has stood
  const wall = (x0, x1, seed, o = {}) => { const w = x1 - x0, tooth = o.tooth || 0, K = new Town(P, x0 - tooth, F, w + tooth, P.H - F), h = P.H - F, T = tooth;
    for (let y = 8, k = 0; y < h; k++) { const q = 12 + floor(hash(k, seed, 2) * 4), a = T - (T ? floor(hash(k, seed, 7) * T) : 0); K.stones(inRect(a, y, w + T - a, q), [a, y, w + T, y + q], C.near, { ch: [q, q], cl: [17, 32], z: 0, seed: seed + k * 13, roll: 0, tone: 0.9, calm: 0.5, gone: 0 }); y += q; }
    for (let x = T, i = 0; x < w + T; i++) { let q = 24 + floor(hash(i, seed) * 14); if (w + T - x - q < 14) q = w + T - x; K.slab(quad(x, 0, q, 8), C.trim, { z: 7, bev: 1.8, h: 2.6, t: (hash(i, seed, 3) - 0.5) * 0.8 }); x += q; } if (o.more) o.more(K, w, h);
    K.tint((x, y) => -clamp((y - 14) / 34, 0, 1) * 0.9 + (o.wet ? o.wet.reduce((t, s) => { const d = s > 0 ? w + T - x : x - T; return y > GATE.water - 6 && d < 7 + vnoise(y / 5, 2, seed) * 9 ? t - 0.9 : t; }, 0) : 0)); K.put('tiles', { tidy: true }); for (let x = 0; x < w; x++) P.tiles.px(x0 + x, F, ST[hash(x >> 2, seed) > 0.9 ? 5 : 6]);
    // weed hung from its joints: clumps, their tips let down in points
    for (const [cx, y, cw, cl] of o.weed || []) { let l = 0; for (let i = -4; i < cw + 5; i++) { const run = i < 0 || i >= cw, e = min(i + 1, cw - i) / 3; if (i % 2 === 0 || run) l = run ? (hash(i, cx, 9) > 0.35 ? 1 : 0) : max(1, round(cl * min(1, e) * (0.25 + 0.95 * hash(i, cx, 4) ** 1.4))); for (let j = 0; j < l; j++) if (P.tiles.a(cx + i, y + j)) P.tiles.px(cx + i, y + j, E.leaf[j === 0 ? (hash(i >> 1, cx, 6) > 0.4 ? 3 : 2) : j > l - 2 ? 0 : hash(i >> 1, cx) > 0.55 ? 2 : 1]); } } };   // (it runs on along the joint either side)
  const cx = PR0 + 66, cy = WL + 4, oval = (x, y, a, b) => ((x + 0.5 - cx) / a) ** 2 + (min(0, y + 0.5 - cy) / b) ** 2 < 1, G = (x, y) => oval(x, y, 27, 17);
  wall(MX0, MX0 + 4 * TILE, 63, { tooth: 18, wet: [1], weed: [[812, F + 8, 7, 5], [838, F + 22, 21, 15], [853, F + 8, 11, 6]] });
  wall(PR0, PR1, 67, { wet: [-1], weed: [[1121, F + 22, 10, 14], [1135, F + 8, 6, 4], [1221, F + 8, 19, 9]], more: (K, w, h) => { const X = cx - PR0, Y = cy - F, O = (a, b) => oval(a + PR0, b + F, 34, 23);
    K.slab((a, b) => O(a, b) && !G(a + PR0, b + F), C.trim, { box: [X - 35, 4, X + 35, h], z: 5, bev: 1.6, h: 2.4, t: (a, b) => { const q = b > Y ? b / 9 : (atan2(Y - b, a + 0.5 - X) / PI) * 11; return q % 1 < 0.13 ? -1.6 : (hash(floor(q), 3, 6) - 0.5) * 0.9; } }); K.slab([[X - 5, Y - 25], [X + 5, Y - 25], [X + 3, Y - 15], [X - 3, Y - 15]], C.trim, { z: 9, bev: 2, h: 3 }); K.erase((a, b) => G(a + PR0, b + F), [X - 28, 0, X + 28, h]);
    // the way through it, for the water: its bars, and the water lying in it
    K.glow((a, b) => G(a + PR0, b + F), [X - 28, 0, X + 28, h - 1], (a, b) => { const y = b + F; if (y === WL) return WA[3]; if (y > WL) return WA[hash(floor((a + (y >> 1) * 13) / 21), y >> 1, 3) > 0.62 ? 2 : hash(floor((a + (y >> 1) * 13) / 21), y >> 1, 3) > 0.3 ? 1 : 0]; return a > X + 14 && b < Y - 4 ? ST[1] : ST[0]; }); for (const u of [-18, -9, 0, 9, 18]) K.timber(X + u, Y - 17 * sqrt(1 - (u / 27) ** 2), X + u, GATE.water + 5, 2.2, M.iron, { z: -3, wob: 0, rough: 0 }); } });
  // the leaf's seat on the bank: two corbels stepped out of the wall under its nose
  stand(P, BX0 - 4, F + 34, 22, 20, (K) => { K.slab(quad(0, 2, 17, 7), { ...C.trim, rim: undefined }, { z: 8, bev: 1.8, h: 2.6, t: -1.7 }); K.slab([[0, 9], [12, 9], [9, 16], [0, 16]], C.trim, { z: 4, bev: 1.8, h: 2.6, t: -1.4 }); }, 'tiles');
}

// ================================================================ the gatehouse
// the winch room, seen through the wall that was never closed behind it: the windlass and its chains, the bell, the
// kettle over the murder holes, the watch's fire
function winchRoom(P) {
  const X0 = ROOM.x0 - 4, w = ROOM.x1 - ROOM.x0 + 8, K = new Town(P, X0, ROOM.y0 - 4, w, ROOM.y1 - ROOM.y0 + 6), f = ROOM.y1 - ROOM.y0 + 4, X = (x) => x - X0, cx = X(ROOM.x0 + 92), cy = f - 36, r = 23;
  P.lamps.push({ x: ROOM.x0 + 176, y: ROOM.y1 - 26, z: 26, r: 150, k: 1.3, rake: 1 }, { x: ROOM.x0 + 176, y: ROOM.y1 - 26, z: 22, r: 62, k: 1.5, key: 2 }, { x: ROOM.x0 + 26, y: ROOM.y1 - 52, z: 14, r: 74, k: 1.1 });
  K.stones(inRect(0, 0, w, f), [0, 0, w, f], C.shade, { ch: [8, 11], cl: [14, 24], z: -26, seed: 88, tone: 1 }); for (let a = 18; a < w; a += 66) { K.timber(a, 0, a, f, 9, M.oakD, { sq: 1, z: -22, wob: 0.2 }); K.timber(a, 34, a + 20, 14, 5, M.oakD, { sq: 1, z: -20, wob: 0.2 }); K.timber(a, 34, a - 20, 14, 5, M.oakD, { sq: 1, z: -20, wob: 0.2 }); } K.timber(0, 9, w, 9, 11, M.oak, { sq: 1, z: -16, wob: 0.3 });
  W.lancet(K, X(ROOM.x0 + 214), f - 32, 15, 36, -22, { lit: 0 });
  // pikes in a rack, a shield under them, a bench with a jug
  for (let i = 0; i < 4; i++) { const a = X(ROOM.x0 + 14 + i * 7); K.timber(a, 16, a + 1, f, 2, M.pale, { z: -14, wob: 0 }); K.slab([[a - 2, 17], [a + 0.5, 6], [a + 3, 17]], M.iron, { z: -13, bev: 1 }); } K.timber(X(ROOM.x0 + 8), 34, X(ROOM.x0 + 42), 34, 3, M.oak, { sq: 1, z: -11, wob: 0 });
  // the windlass: the great barrel on its trestles, the chains wound on it, the capstan wheel the men walk
  for (const s of [-1, 1]) { K.timber(cx + s * 24, f + 2, cx + s * 6, cy, 7, M.oak, { sq: 1, z: -8, wob: 0.2 }); K.timber(cx + s * 22, f - 8, cx - s * 22, f - 8, 5, M.oakD, { sq: 1, z: -10, wob: 0.2 }); }
  for (let k = 0; k < 6; k++) { const a = (k / 6) * PI * 2 + 0.36; K.timber(cx, cy, cx + cos(a) * (r + 15), cy + sin(a) * (r + 15), 4.6, M.pale, { sq: 1, z: 0, wob: 0, r1: 0.7 }); }
  K.slab(disc(cx, cy, r), M.oak, { box: [cx - r - 1, cy - r - 1, cx + r + 1, cy + r + 1], z: 5, bev: 2.4, h: 3, uv: (a, b) => [b * 0.8, a * 0.8], t: (a) => (floor((a - cx + 60) / 9) % 2 ? -0.35 : 0.2) }); for (const v of [-9, 9]) K.slab(quad(cx - r * 0.86, cy + v - 2, r * 1.72, 4), M.iron, { z: 9, bev: 1.3 }); K.slab(disc(cx, cy, 6), M.iron, { box: [cx - 7, cy - 7, cx + 7, cy + 7], z: 13, bev: 2.6, h: 3.4 }); K.slab(quad(cx - 2, cy - 2, 4, 4), M.oakD, { z: 17, bev: 1 });
  // the chain, two turns of it lying on the wood: dark links on end and side by turns, their shadow under them
  K.after.push((I) => { const D = (x, y, c) => { if (I.a(x, y)) I.px(x, y, c); }; for (const R of [r - 1.5, r - 6]) { const n = round((2 * PI * R) / 4); for (let i = 0; i < n * 3; i++) { const a = (i / (n * 3)) * PI * 2; D(round(cx + cos(a) * R - 0.6), round(cy + sin(a) * R + 1.2), OAK[0]); } for (let i = 0; i < n; i++) { const a = (i / n) * PI * 2, x = round(cx + cos(a) * R), y = round(cy + sin(a) * R), lit = cos(a) * 0.5 - sin(a) > 0.2 ? 1 : 0; if (i % 2) { D(x, y, IR[2 + lit]); } else { const h = abs(cos(a)) > 0.7; D(x, y, IR[2 + lit]); D(x + (h ? 0 : 1), y + (h ? 1 : 0), IR[1 + lit]); D(x - (h ? 0 : 1), y - (h ? 1 : 0), IR[3 + lit]); } } } });
  K.timber(cx - r - 3, cy + 20, cx - r + 9, cy + 9, 3.4, M.iron, { z: 16, wob: 0, rough: 0, t: 0.5 });
  // the kettle on its trunnions, tipped by a long handle, over the holes in the floor; the coals under it
  { const kx = X(ROOM.x0 + 244), ky = f - 24; for (const s of [-1, 1]) K.timber(kx + s * 17, f + 1, kx + s * 14, ky - 6, 4, M.iron, { sq: 1, z: -2, wob: 0 }); K.field([kx - 14, ky - 8, kx + 14, ky + 10], (a, b) => { const u = (a + 0.5 - kx) / 13, v = (b + 0.5 - ky + 7) / 16; return v >= 0 && u * u + v * v * 0.9 < 1; }, (a, b) => 13 * sqrt(max(0, 1 - ((a + 0.5 - kx) / 13) ** 2 - ((b + 0.5 - ky + 7) / 17) ** 2)), M.iron, {}); K.timber(kx - 15, ky - 7, kx + 15, ky - 7, 3, M.iron, { z: 12, wob: 0, rough: 0 }); K.timber(kx + 12, ky - 8, kx + 32, ky - 26, 3, M.oak, { z: 8, wob: 0 }); }
  // the bell they ring when the bridge goes up, its rope
  { const bx = X(ROOM.x0 + 196); K.timber(bx - 9, 17, bx + 9, 17, 4, M.oak, { sq: 1, z: -10, wob: 0 }); bell(K, bx, 18, 17, -8, M.bronze); K.after.push((I) => { for (let y = 36; y < f - 14; y++) I.px(bx + (y > f - 30 ? 1 : 0), y, A.linen[y % 3 ? 3 : 1]); }); }
  // the brazier on its three legs
  { const bx = X(ROOM.x0 + 176), by = f - 17; for (const s of [-1, 0, 1]) K.timber(bx + s * 4, by + 6, bx + s * 8, f + 1, 2, M.iron, { z: 3 + (s ? 0 : 2), wob: 0, rough: 0 }); W.cresset(K, bx, by - 3, 0, -4, { r: 30, k: 0.6 }); P.lamps.pop(); }
  lantern(K, X(ROOM.x0 + 26) + 24, 22, { free: 1, r: 1, k: 0 }); P.lamps.pop();
  // the floor: planks on edge
  for (let a = 0, i = 0; a < w; i++) { const L = min(w - a, 26 + floor(hash(i, 5) * 22)); K.slab(quad(a, f - 1, L, 4), M.pale, { z: 6, bev: 1, t: hash(i, 6) - 0.6 }); a += L; }
  // the chains off the barrel and out by their two holes in the west wall
  const ax = PX0 - 2 - X0, ay = 5 * TILE - (ROOM.y0 - 4); K.after.push((I) => { for (const [dy, o] of [[8, 1], [0, 0]]) { const n = round((cx - r - ax) / 3.4); for (let i = 0; i <= n; i++) { const t = i / n, x = round(lerp(ax, cx - r + 3, t)), y = round(lerp(ay + dy, cy - 9 + dy, t) + sin(t * PI) * 3); if (x < 4) continue; if (i % 2) { I.px(x, y - 1, IR[5 - o]); I.px(x, y, IR[4 - o]); I.px(x + 1, y, IR[1]); I.px(x, y + 1, IR[1]); } else { I.px(x - 1, y, IR[5 - o]); I.px(x, y, IR[4 - o]); I.px(x + 1, y, IR[3 - o]); I.px(x - 1, y + 1, IR[1]); I.px(x, y + 1, IR[1]); } } } });
  K.put('tiles', { moon: 0.12 });
}
// the mass of the gatehouse over the vault, broken through on the winch room; the portcullis drawn up in its slot
function gatehouse(P) {
  const w = P.W - PX0, K = new Town(P, PX0, 0, w, ROOF + 34), X = (x) => x - PX0, inRoom = (x, y) => x >= X(ROOM.x0) && x < X(ROOM.x1) && y >= ROOM.y0 && y < ROOM.y1 + 2;
  K.stones((x, y) => y < ROOF && !inRoom(x, y), [0, 0, w, ROOF], C.near, { ch: [13, 15], cl: [22, 36], seed: 65, z: 0, tone: 0.9, jit: 1.2, roll: 1, calm: 0.55, gone: 0 });
  // the break: long and short stones round the room, its lintel; the vault's crown in voussoirs; the holes through it
  W.quoins(K, X(ROOM.x0), ROOM.y0, ROOM.y1 + 2, 1, 4); W.quoins(K, X(ROOM.x1), ROOM.y0, ROOM.y1 + 2, -1, 4); K.slab(quad(X(ROOM.x0) - 12, ROOM.y0 - 10, ROOM.x1 - ROOM.x0 + 24, 10), C.trim, { z: 6, bev: 2, h: 2.6, t: (a) => (a % 34 === 33 ? -1.6 : 0) });
  for (let a = 0, i = 0; a < w; i++) { const L = min(w - a, 13); K.slab(quad(a, ROOF - 16, L, 16), C.trim, { z: 5, bev: 1.9, h: 2.4, t: (hash(i, 6) - 0.5) * 0.9 - 0.2 }); a += L; } K.slab(quad(0, ROOF - 4, w, 4), C.trim, { z: 9, bev: 1.6 });
  for (const x of [ROOM.x0 + 204, ROOM.x0 + 240, ROOM.x0 + 276]) { K.slab(quad(X(x) - 3, ROOF - 17, 15, 17), C.trim, { z: 9, bev: 2 }); K.glow(inRect(X(x), ROOF - 18, 9, 18), [X(x), ROOF - 18, X(x) + 8, ROOF - 1], (a, b) => (a - X(x) > 7 ? ST[1] : ST[0])); }
  // the outer wall: strings, loops, the chains' two iron-shod holes, the edge the moon finds
  for (const y of [40]) W.string(K, -2, 48, y, 3); W.loop(K, 38, 58, 24, 1); K.slab(quad(0, 5 * TILE - 7, 7, 22), M.iron, { z: 6, bev: 1.6 }); for (const d of [0, 8]) K.glow(inRect(0, 5 * TILE - 2 + d, 5, 4), [0, 5 * TILE - 2 + d, 4, 5 * TILE + 2 + d], () => ST[0]);
  // the guardroom past the winch: two lights under one arch, barred
  for (const x of [1796, 1822]) W.lancet(K, X(x), ROOF - 28, 15, 50, 1, { lit: 1 }); K.timber(X(1782), ROOF - 46, X(1836), ROOF - 46, 2.4, M.iron, { z: 7, wob: 0, rough: 0 });
  // the slot, the grid in it edge on, its teeth just under the vault
  const px = 16; K.glow(inRect(px, 0, 14, ROOF), [px, 0, px + 13, ROOF - 1], () => ST[0]); K.timber(px + 7, -4, px + 7, ROOF + 18, 8, M.oak, { sq: 1, z: 4, wob: 0, rough: 0 }); for (let y = 8; y < ROOF + 18; y += 15) K.slab(quad(px + 2, y, 10, 5), M.iron, { z: 9, bev: 1.4, h: 1.8 }); K.slab([[px + 2, ROOF + 16], [px + 12, ROOF + 16], [px + 9, ROOF + 30], [px + 5, ROOF + 30]], M.iron, { z: 9, bev: 1.8, h: 2.4 });
  K.slab(quad(X(P.W) - 26, ROOF - 30, 26, 30), C.trim, { z: 9, bev: 2.4, h: 3 });
  K.put('tiles');
}
// the passage under it: the tunnel's far wall in blind bays between the vault's ribs, the gate's one leaf folded back on
// it, the knight in his niche, two torches
function passage(P) {
  const w = P.W - PX0, h = F - ROOF, X = (x) => x - PX0; P.lamps.push({ x: LEAF.x + LEAF.w + 22, y: ROOF + 84, z: 26, r: 168, k: 1.5, rake: 1 }, { x: 1868, y: ROOF + 84, z: 26, r: 140, k: 1.4, rake: 1 });
  stand(P, PX0, F, w, h, (K, f) => {
    K.stones(inRect(0, 0, w, f), [0, 0, w, f], C.shade, { ch: [11, 13], cl: [18, 32], z: -12, seed: 62, tone: 0.9, calm: 0.55, gone: 0 });
    // the bays: an arch over the leaf, one over the knight, one to the way out
    const bays = [[X(LEAF.x) - 14, X(LEAF.x + LEAF.w) + 4], [X(NICHE.x - NICHE.w / 2) - 6, X(NICHE.x + NICHE.w / 2) + 6], [X(NICHE.x + NICHE.w / 2) + 26, w + 60]];
    for (const [a, b] of bays.slice(1)) { const c = (a + b) / 2, sw = b - a; ring(K, c, f, sw, h - 17, 0.62, 0, 6, -4, 17, C.trim); ring(K, c, f, sw, h - 17, 0.62, 6, 11, -8, 15, C.trim); }
    for (const p of [X(LEAF.x + LEAF.w) + 18, X(NICHE.x + NICHE.w / 2) + 16]) { K.timber(p, 26, p, f - 14, 11, C.trim, { z: 2, wob: 0, rough: 0, t: (a, b) => (b % 28 === 27 ? -1.6 : 0) }); K.slab([[p - 13, 14], [p + 13, 14], [p + 7, 28], [p - 7, 28]], C.trim, { z: 8, bev: 2.4, h: 3 }); K.slab(quad(p - 14, 9, 28, 6), C.trim, { z: 10, bev: 1.8 }); K.slab(quad(p - 11, f - 15, 22, 15), C.trim, { z: 8, bev: 2.6, h: 3.4 }); K.slab(quad(p - 8, f - 20, 16, 6), C.trim, { z: 6, bev: 2 }); }
    W.quoins(K, 0, 0, f, -1, 5, { h: 14 });
    // the niche behind the knight, deeper and darker, a shell of ribs at its head
    { const c = X(NICHE.x), G = arch(c, f, NICHE.w - 4, h - 19, 0.62); K.stones(G, [c - 64, 0, c + 64, f], C.deep, { ch: [10, 12], cl: [16, 26], z: -8, seed: 77, tone: 0.7, calm: 0.5, gone: 0 }); K.tint((a, b) => (G(a, b) ? (a < c ? -0.5 : 0.1) : 0)); }
    // the stop the leaves shut against
    for (let y = f, k = 0; y > 6; k++) { K.slab(quad(X(LEAF.x) - 34, y - 16, k % 2 ? 22 : 28, 16), C.trim, { z: 4, bev: 2.2, h: 3, t: (hash(k, 4) - 0.5) * 0.8 - 0.4 }); y -= 16; }
  }, 'back', { moon: 0.3 });
  greatLeaf(P);
  // the bar of the gate, let down along the wall's foot on two blocks, behind the knight's plinth
  stand(P, 1650, F, 250, 30, (K, f) => { for (const a of [36, 196]) { K.slab(quad(a, f - 9, 20, 10), C.trim, { z: 9, bev: 2, h: 2.6 }); K.slab(quad(a + 3, f - 2, 14, 3), C.trim, { z: 10, bev: 1 }); } K.timber(12, f - 15, 238, f - 15, 12, M.oak, { sq: 1, z: 12, wob: 0.3, rough: 0.05 }); for (const a of [14, 72, 178, 230]) K.slab(quad(a - 1, f - 22, 8, 15), M.iron, { z: 20, bev: 1.8, h: 2.4 }); }, 'back', { moon: 0.3 });
  { const S = statueKnight({ H: 142, R: ST, helm: 'horned', crest: 'crown', stance: 'rest', cape: true, weather: 0.35, seed: 9, plinth: { h: 34, vee: true } }); torchlit(S.img); standStatue(P.back, S, NICHE.x, F, { sx: 11, sy: 4 }); }
  for (const x of [LEAF.x + LEAF.w + 18, 1856]) torch(P, x, ROOF + 92);
}
// the two torches on a thing of stone between them: its edges warm, its face left to the moon's cold
function torchlit(I) {
  const src = I.crop(0, 0, I.w, I.h), WM = inLamp(ST), on = (x, y) => x >= 0 && x < I.w && src.a(x, y);
  for (let y = 0; y < I.h; y++) for (let x = 0; x < I.w; x++) { const i = ST.indexOf(src.get(x, y)); if (!on(x, y) || i < 0) continue; let d = 9; for (const s of [-1, 1]) for (let k = 1; k < 9; k++) if (!on(x + s * k, y)) { d = min(d, k); break; }
    if (d < 4 && i > 0 || d < 7 && i > 3) I.px(x, y, WM[clamp(i + (d < 3 ? 1 : 0), 0, WM.length - 1)]); }
}
// a torch in an iron sconce on a pier (its flame is the game's)
function torch(P, x, y) { stand({ ...P, lamps: [] }, x - 12, y + 34, 24, 44, (K) => { K.slab(quad(9, 18, 7, 16), M.iron, { z: 14, bev: 1.6 }); K.timber(12, 32, 12, 10, 4.4, M.oak, { z: 20, wob: 0, r1: 1.3 }); K.slab(quad(8, 17, 9, 4), M.iron, { z: 25, bev: 1.4 }); K.slab([[7, 10], [17, 10], [15, 17], [9, 17]], M.iron, { z: 24, bev: 1.8 }); }, 'back', { moon: 0.4 }); P.lights.push({ x, y: y - 6, lamp: 2 }); }
const GATEOAK = { R: OAK, b: 2.05, amp: 2.2, tex: 'wood' };
// one of the two great leaves of the gate, folded back against the wall: half of the gateway's pointed head, three times a
// man. Upright oak, a second skin of ledges behind it showing at the edge, four strap hinges on their pintles, studs in
// ranks between, the wicket with its own frame, lock and ring, the staples for the bar
function greatLeaf(P) {
  const { x, w, h } = LEAF, pad = 26; stand(P, x - pad, F, w + pad + 10, h + 6, (K, f) => {
    const X = pad, top = (a) => { const u = clamp((X + w - a) / w); return f - h * (0.7 + 0.3 * sqrt(1 - u * u)); }, IN = (a, b) => a >= X && a < X + w && b >= top(a) && b < f - 1, pw = 17.9;
    K.slab((a, b) => IN(a - 5, b + 2) || IN(a - 2, b), M.oakD, { box: [X, 0, X + w + 8, f], z: 2, bev: 1.6, h: 2 });
    for (let i = 0; i < 12; i++) { const a = X + i * pw, L = f - h; K.slab((p, q) => p >= a && p < a + pw - 0.4 && IN(p, q), GATEOAK, { box: [a - 1, L - 2, a + pw + 1, f], z: 10, bev: 1.6, h: 2.2, uv: (p, q) => [(q + i * 57) * 0.7, (p - a) * 0.42 + i * 9], t: (p, q) => (hash(i, 3) - 0.5) * 1.1 - (q > f - 26 ? 0.7 * hash(p >> 1, 5) + 0.2 : 0) }); }
    for (const [i, u] of [[1, 86], [4, 150], [6, 52], [9, 118], [10, 172]]) { const a = X + i * pw + 9, b = f - u; if (IN(a - 4, b - 4)) K.slab(disc(a, b, 3.6, 5), M.oakD, { box: [a - 5, b - 6, a + 5, b + 6], z: 11, bev: 2, h: -1.4, uv: () => [0, 0], t: (p, q) => (hypot(p - a, (q - b) * 0.7) < 1.6 ? -1 : 0.4) }); }
    K.slab((p, q) => IN(p, q) && !IN(p - 3, q - 5), { ...M.iron, rim: undefined }, { box: [X - 1, 0, X + w + 1, f], z: 15, bev: 1.8, h: 2.4 }); for (let i = 0; i < 9; i++) { const a = X + 10 + i * 24, b = top(a) + 3; K.slab(disc(a, b + 0.5, 1.5), M.iron, { box: [a - 3, b - 3, a + 3, b + 4], z: 19, bev: 1.3, t: 0.7 }); }
    K.after.push((I) => { for (let a = X + 2; a < X + w - 2; a++) { const b = round(top(a)); if (vnoise(a / 7, 2, 12) > 0.42) for (let q = b - 1; q < b + 3; q++) if (I.a(a, q)) { I.px(a, q, IR[vnoise(a / 7, 2, 12) > 0.62 ? 4 : 3]); break; } } });
    // the studs, in ranks between the straps
    for (const u of [44, 82, 118]) for (let i = 0; i < 12; i++) { const a = X + i * pw + 9, b = f - u; if (IN(a, b - 3)) K.slab(disc(a, b, 1.9), M.iron, { box: [a - 3, b - 3, a + 3, b + 3], z: 13, bev: 1.6, h: 2 }); }
    // the straps: each tapers to a split and curled end, and turns round its pintle on the stop
    for (const [u, sh] of [[22, 10], [62, 9], [100, 9], [135, 10]]) { const b = f - u; K.slab((p, q) => { const s = clamp((p - X) / (w - 16)), hw = lerp(sh / 2, sh / 3.4, s); return p > X - 13 && p < X + w - 14 && abs(q + 0.5 - b) < hw && q > top(p) + 1; }, M.iron, { box: [X - 14, b - 8, X + w, b + 8], z: 16, bev: 1.8, h: 2.6 }); for (const s of [-1, 1]) K.timber(X + w - 18, b + s, X + w - 8, b + s * 6, 3, M.iron, { z: 14, wob: 0, r1: 0.6 }); for (let i = 0; i < 11; i++) K.slab(disc(X + i * pw + 9, b, 1.7), M.iron, { box: [X + i * pw + 5, b - 3, X + i * pw + 13, b + 3], z: 20, bev: 1.5, h: 2, t: 0.6 }); K.timber(X - 9, b - 8, X - 9, b + 8, 8, M.iron, { z: 14, wob: 0, rough: 0 }); K.slab(quad(X - 22, b - 10, 10, 20), M.iron, { z: 9, bev: 2, h: 2.4 }); }
    // the wicket: a man's door in the foot of it, a grille in it, its lock and its ring
    { const a = X + 122, ww = 46, wh = 82, b = f - wh; K.slab((p, q) => p >= a - 5 && p < a + ww + 5 && q >= b - 5 && q < f && !(p >= a && p < a + ww && q >= b), M.oak, { box: [a - 6, b - 6, a + ww + 6, f], z: 21, bev: 1.8, h: 2.6, t: 0.3 }); for (let i = 0; i < 4; i++) K.slab(quad(a + 1 + i * 11, b + 1, 10.6, wh - 2), M.plank, { z: 17, bev: 1.4, h: 1.8, uv: (p, q) => [q + i * 31, p], t: (hash(i, 9) - 0.5) * 0.9 - 0.4 }); for (const v of [12, 60]) { K.slab(quad(a, b + v, ww - 9, 5), M.iron, { z: 20, bev: 1.4 }); for (const u of [6, 17, 28]) K.slab(disc(a + u, b + v + 2.5, 1.4), M.iron, { box: [a + u - 3, b + v, a + u + 3, b + v + 5], z: 22, bev: 1.4, t: 0.6 }); }
      K.slab(quad(a + 14, b + 21, 18, 15), M.iron, { z: 21, bev: 1.6 }); K.glow(inRect(a + 16, b + 23, 14, 11), [a + 16, b + 23, a + 29, b + 33], (p) => ((p - a) % 5 === 3 ? IR[4] : (p - a) % 5 === 4 ? IR[1] : ST[0])); K.slab(quad(a + 34, b + 40, 9, 14), M.iron, { z: 22, bev: 1.8, h: 2.2 }); K.after.push((I) => { for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [0, 3], [1, 3]]) I.px(a + 38 + i, b + 45 + j, IR[0]); }); K.slab((p, q) => { const d = hypot(p + 0.5 - a - 32, q + 0.5 - b - 62); return d < 5.4 && d > 3; }, M.iron, { box: [a + 26, b + 55, a + 39, b + 69], z: 22, bev: 1.2, h: 1.6 }); }
    // the staples for the bar, the drag ring at a man's chest
    for (const u of [116]) K.slab((p, q) => inRect(X + w - 38, f - u - 12, 18, 24)(p, q) && !inRect(X + w - 34, f - u - 7, 10, 14)(p, q), M.iron, { box: [X + w - 39, f - u - 13, X + w - 19, f - u + 13], z: 24, bev: 1.8, h: 2.6 }); { const a = X + 92, b = f - 44; K.slab(quad(a - 4, b - 13, 8, 8), M.iron, { z: 22, bev: 1.8 }); K.slab((p, q) => { const d = hypot(p + 0.5 - a, q + 0.5 - b); return d < 10.4 && d > 7.2; }, M.iron, { box: [a - 12, b - 12, a + 12, b + 12], z: 21, bev: 1.5, h: 2.2 }); }
  }, 'back', { moon: 0.32 });
}

// ================================================================ the room
export function paintGate(room) {
  const P = W.open(room, F), b = P.back, burnt = GROVE[6](), dead = (k, x, y, layer = 'back') => { const [I, ox, oy] = burnt[k](); P[layer].blit(I, round(x - ox), round(y - oy)); };
  // ---- the road
  farWall(P); W.snag(P, 36, 268, { seed: 4, sink: -2 }); W.snag(P, 262, 150, { seed: 9, limbs: 4, w: 15, sink: -2 }); W.snag(P, 590, 214, { seed: 14, sink: -2 }); verge(P); { const [I, ox, oy] = burnt.stump1(), HM = W.E.hall, J = new W.Img(I.w, I.h); J.blit(I, 0, 0); W.faraway(J, [HM[0], HM[0], HM[1], HM[1], HM[2], HM[2], HM[3], HM[4]], { top: 150 }); b.blit(J, round(500 - ox), round(F - oy)); } gibbet(P); for (const x of [150, 660]) pier(P, x);
  walls(P); moat(P); cart(P);
  { const WE = SOIL.fill(2), TF = SOIL.turf('g'), ph = 256; for (let x = 0; x < MX0; x++) { for (let j = 0; j < P.H - F; j++) if (!P.tiles.a(x, F + j)) P.tiles.px(x, F + j, WE.get((x + ph) % WE.w, 40 + j)); for (let j = -SOIL.G; j < P.H - F && j < TF.h - SOIL.G; j++) { const c = TF.get((x + ph) % TF.w, SOIL.G + j); if (c >>> 24) (j < 0 ? b : P.tiles).px(x, F + j, c); } } }
  washout(P);
  // ---- the gate
  passage(P); winchRoom(P); gatehouse(P); W.flags(P, PR1, P.W, { seed: 21, drains: [1480, 1720] });
  // ---- before him: rushes at the water's edge, the near jamb of the way out
  for (let x = MX0 - 54, i = 0; x < MX0 - 2; x += 3 + floor(hash(i++, 2) * 4)) { const h = 9 + hash(x, 3) * 17, l = (hash(x, 4) - 0.35) * 6; for (let j = 0; j < h; j++) { const X = round(x + l * (j / h) ** 2); P.front.px(X, F + 5 - j, GR[j > h * 0.6 ? 2 : 1]); if (j < h * 0.5) P.front.px(X + 1, F + 5 - j, GR[0]); } if (h > 20) for (let j = 0; j < 5; j++) { P.front.px(round(x + l), F + 4 - round(h) - j, OAK[j > 3 ? 3 : 1]); P.front.px(round(x + l) + 1, F + 4 - round(h) - j, OAK[2]); } }
  stand(P, P.W - 30, F, 30, F - ROOF, (K, f) => { for (let y = f, k = 0; y > 0; k++) { K.slab(quad(k % 2 ? 12 : 8, y - 15, 24, 15), C.trim, { z: 6, bev: 2.2, h: 3, t: (hash(k, 3) - 0.5) - 0.5 }); y -= 15; } K.slab([[12, 0], [-6, 0], [2, 7], [12, 20]], C.trim, { z: 5, bev: 2, h: 3 }); K.slab(quad(5, f - 7, 26, 7), C.trim, { z: 12, bev: 2 }); }, 'front', { moon: 0.35 });
  // what moves in it (src/cityair.js): every fire of the wall and the gate, the lamps, the crows of the gibbet, the moat
  const fires = P.lights.filter((l) => l.lamp === 2), out = (l) => l.x < PX0;
  return { back: P.back, tiles: P.tiles, front: P.front, lights: P.lights, pools: [], smoke: fires.filter((l) => l.y < WALL.top).filter(out).map((l) => [l.x, l.y - 12]),
    air: { fires: fires.map((l) => [l.x, l.y, out(l) ? 1 : 0]), moths: P.lights.filter((l) => l.lamp === 1 && out(l)).map((l) => [l.x, l.y]), crows: [[372, F - 192, -1], [394, F - 192, 1], [148, F - 131, 1], [1002, 48, -1]], ash: [[0, BX0, F], [BX0, PR0, WL], [PR0, PX0 - 4, F]], embers: [[0, MX0 - 40, F]],
      water: [[BX0, PR0, WL]], mist: [[BX0, PR0, WL + 2, 0.34]] } };
}
