// The Bone Yards of Phobos (src/areas/boneyards.js), every room painted whole on the mason (tools/art/mason.mjs) in the
// yards' own stuffs (graveyard.mjs): black flint and pale freestone, turf over grave earth, yews, and the dead put away in
// good order by people who took trouble over it. Two lights: green glass for the dead, a sexton's amber lantern for the living.
import * as Z from '../mason.mjs';
import { Mason, chain, pier, bay, vault, beams, M, ST, OAK, IR, GD, BZ, E, F, A, Img, hash, clamp, vnoise, lerp, quad, disc, worn, inRect, arch, ring, TILE, C } from '../mason.mjs';
import { inPoly } from '../woods_works.mjs';
import { warms } from '../town_light.mjs';
import { cask, crate, sackOn, bucketOn, bench, stool, table, turn, wheel, broom } from '../town_goods.mjs';
import { tools as toolsOn } from '../town_yards.mjs';
import { lantern } from '../town_build.mjs';
import { railing } from '../town_minster.mjs';
import { banner as vBanner, shield } from '../heraldry.mjs';
import { statueKnight, stand as standStatue } from '../panels/_statue.mjs';
import { CLOTH } from '../cloth.mjs';
import { PHOBOS as PH, PHOBOS_B2 as PB } from '../palette.mjs';
import { glassLamp, lettering, castBell, staple } from './market.mjs';
import { bole, limb, flare, pits } from './perch.mjs';
import { hearth, ledgers, strongbox } from './barbican.mjs';
import { FBRICK as SOOTED } from './ember.mjs';
import * as Y from './graveyard.mjs';
import { WALLF, TRIMF, NEARF, DEEPF, OLD, TOMB, FL, FLD, CLAY, FREE, GL } from './graveyard.mjs';
const { sin, cos, exp, abs, max, min, floor, ceil, round, sqrt, hypot, PI } = Math, LS = E.lampstone, FS = E.firestone, box = (cx, cy, r) => [cx - r, cy - r, cx + r, cy + r];

const S0 = { byRing: 1, floor: 'flags', stair: 'stone', under: 'arches', rail: 'iron', plat: 'slab', wall: WALLF, trim: TRIMF, near: NEARF, ch: [12, 15], cl: [18, 32], fade: [26, 70], calm: 0.6, tone: 0.7, moon: 0.4 };
const air = (B, o = {}) => ({ moths: B.P.lights.filter((l) => l.lamp === 1).map((l) => [l.x, l.y]), ...o });
const PALL = { R: F.black, b: 2.2, amp: 2.4, tex: 'cloth' }, LINEN = { R: A.linen, b: 2.7, amp: 2.2, tex: 'cloth' }, BLK = { R: PB.plate, b: 1.9, amp: 2.6, tex: 'wood' };
// ground: turf over grave earth, a path worn in it; what is under it shown where it is cut
const yard = (paths = [], o = {}) => ({ ...S0, floor: 'turf', caps: { turf: Y.turf({ paths }) }, moon: 1, ...o });
const soil = (B, y0, y1, o = {}) => { const x0 = o.x0 ?? 16, x1 = o.x1 ?? B.P.W - 16; (B.first ||= []).push((T) => Y.earth(T, (x, y) => x >= x0 && x < x1 && y >= y0 && y < y1 && B.sol(x >> 4, y >> 4), [x0, y0, x1, y1], o)); };
// a sexton's lantern on its chain; one on a bracket
const amber = (K, x, y0, y, o = {}) => { if (y0 != null) chain(K, x, y0, y - 4); lantern(K, x, y, { free: 1, r: o.r ?? 130, k: o.k ?? 1.1 }); };
// an opening in a wall, and the freestone round it: what is behind it is the night itself
const hole = (cx, foot, w, h, p = 0.6) => ({ cx, foot, w, h, p, G: arch(cx, foot, w, h, p) }), solidIn = (L) => (x, y) => !L.some((q) => q.G(x, y));
function frame(K, q, o = {}) { const z = o.z ?? 0; ring(K, q.cx, q.foot, q.w, q.h, q.p, 0, 8, z, 15, TRIMF); ring(K, q.cx, q.foot, q.w, q.h, q.p, 8, 12, z - 4, 15, TRIMF); if (o.sill !== false) K.slab(quad(q.cx - q.w / 2 - 11, q.foot, q.w + 22, 7), TRIMF, { z: z + 7, bev: 2, h: 3 });
  if (o.lights) { const n = o.lights, hw = q.w / 2, sp = round(q.foot - q.h * 0.52); for (let i = 1; i < n; i++) { const x = q.cx - hw + (q.w * i) / n; K.slab((a, b) => abs(a + 0.5 - x) < 2.6 && q.G(a, b) && b > sp - 14, TRIMF, { box: [x - 4, q.foot - q.h, x + 4, q.foot], z: z - 4, bev: 1.6, h: 2.2 }); }
    // (the head a plate of stone, a light cut through it over each light below, and a four-leaved one over them)
    const cy = sp - 4 - q.h * 0.2, r = min(q.w * 0.17, q.h * 0.13), H = []; for (let i = 0; i < n; i++) { const a = q.cx - hw + (q.w * i) / n + (i ? 2.6 : 0), b = q.cx - hw + (q.w * (i + 1)) / n - (i < n - 1 ? 2.6 : 0); H.push(arch((a + b) / 2, sp + 15, b - a, 31 + (n === 3 && i === 1 ? 0 : 6), 0.6)); } const leaf = (a, b) => { const X = abs(a + 0.5 - q.cx), W = abs(b + 0.5 - cy); return min(hypot(X - r * 0.52, W), hypot(X, W - r * 0.52)) < r * 0.56; };
    K.slab((a, b) => b < sp + 14 && q.G(a, b) && !leaf(a, b) && !H.some((g) => g(a, b)), TRIMF, { mid: Y.facet(11, q.cx), box: [q.cx - hw - 1, q.foot - q.h - 1, q.cx + hw + 1, sp + 15], z: z - 4, bev: 1.8, h: 2.6, t: -0.4 }); } }
// the dark behind an arch: black, and a shade less than black where a little of the night gets in
function dark(K, q, z = -40) { const N = arch(q.cx + 4, q.foot, q.w - 12, q.h - 14, q.p); K.erase(q.G, [q.cx - q.w / 2 - 1, q.foot - q.h - 1, q.cx + q.w / 2 + 1, q.foot]); K.stones(q.G, [round(q.cx - q.w / 2 - 1), round(q.foot - q.h - 1), round(q.cx + q.w / 2 + 1), q.foot], { ...DEEPF, b: 1.05 }, { ch: [11, 14], cl: [18, 30], z, seed: round(q.cx + q.foot), tone: 0.9, calm: 0.5, gone: 0 }); K.tint((a, b) => (q.G(a, b) ? (N(a, b) ? -0.25 : -1) - 0.8 * clamp(1 - (b - q.foot + q.h) / (q.h * 0.55)) : 0)); }
// a slab let into a wall with a name on it, or only the lines of one worn away
function tablet(K, cx, y, w, h, o = {}) { const z = o.z ?? -6, x0 = round(cx - w / 2); K.slab(quad(x0 - 4, y - 4, w + 8, h + 8), TRIMF, { z, bev: 2, h: 2.8 }); K.slab(quad(x0, y, w, h), { ...TOMB, b: 3.3 }, { z: z + 1, bev: 0.8 }); if (o.top) K.slab([[x0 - 7, y - 4], [cx, y - 4 - o.top], [x0 + w + 7, y - 4]], TRIMF, { z: z + 3, bev: 2.4, h: 3 }); if (o.word) for (const [i, s] of [].concat(o.word).entries()) lettering(K, s, round(cx - s.length * 3), y + 5 + i * 10, FREE[0], FREE[5]); else K.after.push((I) => { for (let j = 5; j < h - 4; j += 5) { const e = w - 14 - floor(hash(j, x0) * w * 0.3); for (let a = round(cx - e / 2), n = 0; a < cx + e / 2; n++) { const l = 4 + floor(hash(n, j, x0) * 9); for (let k = 0; k < l && a + k < cx + e / 2; k++) { I.px(a + k, y + j, FREE[1]); I.px(a + k, y + j + 1, FREE[4]); } a += l + 3; } } }); }
// a coffin on two trestles; o.pall the cloth over it
function bier(K, cx, f, w = 96, o = {}) { const y = f - (o.h ?? 26); for (const s of [-1, 1]) { const x = cx + s * w * 0.3; for (const q of [-1, 1]) K.timber(x + q * 8, f, x + q * 2, y + 2, 4, M.oak, { sq: 1, z: 6, wob: 0.1 }); K.slab(quad(x - 9, y, 18, 5), M.oak, { z: 9, bev: 1.6 }); } Y.coffinOn(K, cx - w / 2, y, w, 22, 0, { z: 12, ...o }); if (o.pall) K.field([cx - w * 0.2, y - 25, cx + w * 0.26, y + 12], (a, b) => b < y + 7 + 3 * sin(a / 4.3), (a, b) => 20 + 1.6 * sin(a * 0.52 + sin(b / 7)) + (b < y - 20 ? -2 : 0), PALL, { t: (a, b) => (b < y - 21 ? 1.2 : 0) + (abs(a + 0.5 - cx - w * 0.03) < 2 || abs(b - y + 9) < 2 ? 2.2 : 0) }); }
const spade = (K, x, f, l = 6, z = 8) => { K.timber(x, f - 16, x + l, f - 58, 2.8, M.pale, { z, wob: 0.2 }); K.slab([[x - 6, f - 17], [x + 5, f - 16], [x + 4, f - 5], [x - 1, f], [x - 5, f - 5]], M.iron, { z: z + 1, bev: 1.4, h: 2 }); K.timber(x + l - 4, f - 59, x + l + 4, f - 58, 3, M.pale, { z: z + 1, wob: 0 }); };
// the Lantern Watch's lamps on their shelf, clean and filled, waiting for somebody to pay for one
const lampShelf = (K, x0, x1, y, n, o = {}) => { K.timber(x0, y + 2, x1, y + 2, 4, M.oak, { sq: 1, z: 10, wob: 0, rough: 0 }); for (const a of [x0 + 7, x1 - 7]) { K.timber(a, y + 4, a, y + 13, 2, M.iron, { z: 3, wob: 0, rough: 0 }); K.timber(a, y + 13, a + 5, y + 4, 2, M.iron, { z: 4, wob: 0, rough: 0 }); } for (let i = 0; i < n; i++) { const x = round(x0 + ((x1 - x0) * (i + 0.5)) / n); if (hash(i, x0) < (o.gap ?? 0.12)) continue; dim(K, x, y - 10, i); } };
// one of them, unlit
const dim = (K, x, y, k = 0) => K.after.push((I) => { const R = k % 4 === 2 ? [PB.plate[1], PB.plate[2], PB.plate[4]] : [GL[1], GL[2], GL[3]]; for (let b = -9; b <= 9; b++) for (let a = -5; a <= 4; a++) { const u = (a + 0.5) / 5, v = b / 7; if (abs(b) > 6) { if (abs(a + 0.5) < (b < 0 ? 1.5 + (b + 9) * 0.8 : 4 - (b - 7) * 0.6)) I.px(x + a, y + b, GD[a < 0 ? 2 : 1]); } else if (hypot(u, v * 0.9) < 1) I.px(x + a, y + b, a === 2 && b < 0 && b > -4 ? R[2] : a > 1 || b < -3 ? R[1] : R[0]); } });
// what hangs in the yards: the war colours, black with a red V
function flag(P, layer, cx, y, w, h, o = {}) { if (CLOTH.bare && o.out) return; const I = new Img(w + 30, h + 16); vBanner(I, { w, len: h, ...o, livery: o.war ? 'war' : o.livery || 'red' }); P[layer].blit(I, round(cx - w / 2 - 15), y - 4); }
const cord = (K, x, y0, y1) => K.after.push((I) => { for (let y = round(y0); y < y1; y++) for (const d of [0, 1]) I.px(x + d, y, A.linen[y % 4 ? 3 - d : 1]); });
// the arches under a flight, where the room's own do not suit: { 'its foot x,y': [[middle, wide, high] ...] }
const holesUnder = (B, F = {}) => { for (const f of B.flights) { const L = F[f.x + ',' + f.y]; if (L) { B.unders[f.x + ',' + f.y] = 'wall'; f.holes = L.map((q) => [...q, 0.7]); } } };
// a bell-pull, a rope with a wool grip
const pull = (K, x, y0, y1) => K.after.push((I) => { for (let y = round(y0); y < y1; y++) for (const d of [0, 1]) I.px(x + d, y, y > y1 - 26 && y < y1 - 8 ? E.carpet[(y + d) % 5 < 1 ? 1 : d ? 2 : 3] : A.linen[y % 4 ? 3 - d : 1]); });

// ================================================================ the Lych Gatehouse
function lychGate(r) {
  const f = 368, B = new Mason(r, { ...S0 }), K = B.K, P = B.P, H = [hole(208, 300, 116, 178, 0.5), hole(452, 300, 116, 178, 0.5)];
  Y.graveLight(K, 330, 80, 190, { r: 120, k: 1.2 }); amber(K, 690, 32, 190); amber(K, 1180, 112, 214);
  Y.yardWall(K, 0, 0, 1280, f, { in: solidIn(H), gap: 64 }); for (const h of H) frame(K, h, { lights: 2 });
  // the lych roof's own timbers, on posts worn by a great many shoulders
  beams(K, 16, 624, 80, [98, 562], { foot: f }); B.dusk(16, 624, 98, 150, 1); B.dusk(640, 1152, 32, 100, 1.1);
  // the coffin stone, where the bearers set down and wait for the watch to open; on it, somebody nobody has come out for
  Y.tomb(K, 262, 398, f, 34, { n: 4, face: 'flint' }); K.slab(quad(270, f - 42, 120, 8), M.oak, { z: 17, bev: 1.6 }); Y.coffinOn(K, 276, f - 42, 104, 23, 0, { z: 16 });
  K.field([318, f - 68, 356, f - 24], (a, b) => b < f - 30 + 3 * sin(a / 4), (a, b) => 24 + 1.5 * sin(a * 0.55 + b / 9), PALL, { t: (a, b) => (b < f - 64 ? 1.2 : 0) + (abs(a - 337) < 2 || abs(b - f + 48) < 2 ? 2.4 : 0) });
  bench2(K, 130, f, 70); spade(K, 548, f, -6); spade(K, 530, f, 5); Y.pilF(K, 632, 80, f, 18);
  // within: the watch's side of it, the board of what it costs, and their lamps
  Y.pilF(K, 1146, 112, f, 18); lampShelf(K, 1160, 1258, 290, 6); lampShelf(K, 1160, 1258, 256, 6, { gap: 0.3 }); tablet(K, 1000, 138, 112, 40, { word: ['KEEP THE ROWS', 'KEEP A LIGHT'], top: 16 }); crate(P, 660, f, 26, 24, 2); 
  B.back(); B.masonry(); return B.done({ air: air(B, { mist: [[60, 600, 356, 0.5]] }) });
}
const bench2 = (K, x, f, w) => { K.slab(quad(x, f - 20, w, 5), TRIMF, { z: 14, bev: 1.8, h: 2.4 }); for (const a of [x + 6, x + w - 14]) K.slab(quad(a, f - 15, 9, 15), TRIMF, { z: 9, bev: 1.8, h: 2.6, t: -0.4 }); };

// ================================================================ the Charnel Gate's lodge
function charnelGate(r) {
  const f = 368, B = new Mason(r, { ...S0 }), K = B.K, P = B.P; amber(K, 168, 116, 196, { r: 150, k: 1.3 }); Y.graveLight(K, 472, 116, 196, { r: 150, k: 1.4 });
  Y.yardWall(K, 0, 0, 640, f, { gap: 70 }); vault(K, 16, 320, 206, 116, 80, { mt: WALLF, trim: TRIMF }); vault(K, 320, 624, 206, 116, 80, { mt: WALLF, trim: TRIMF }); pier(K, 320, 204, f, 18, { mt: TRIMF });
  // two knights in stone have the gate between them. Each holds his sword as if he were asked for it daily
  bay(K, 200, f, 74, 122, { in: 'deep', mt: DEEPF, trim: TRIMF, z: -4 }); lampShelf(K, 58, 142, 300, 5, { gap: 0 }); lampShelf(K, 58, 142, 264, 5, { gap: 0.4 }); bay(K, 496, f, 104, 130, { in: 'deep', mt: DEEPF, trim: TRIMF, z: -4 }); tablet(K, 384, 246, 62, 34, {}); K.slab(quad(560, f - 58, 52, 5), M.oak, { z: 8, bev: 1.4 }); pits(B);
  B.back(); standStatue(P.back, statueKnight({ H: 92, R: FREE.slice(1), seed: 5, stance: 'sword', plinth: { h: 14, R: FREE.slice(0, 6) } }), 200, f); B.masonry(); return B.done({ air: air(B, { drips: [[260, 118, f]] }) });
}

// ================================================================ the Ashwardens' postern: the hearse arch
// the yards' own hearse: black, glazed with nothing, its canopy on turned posts, urns at its corners
function hearse(K, x, f) { const w = 168, y = f - 44; for (const [cx, R] of [[x + 34, 22], [x + 136, 26]]) wheel(K, cx, f - R, R, { z: 24, spokes: 10 }); K.slab(quad(x + 6, y - 10, w - 10, 13), BLK, { z: 14, bev: 2.4, h: 3 }); K.slab(quad(x + 2, y - 14, w - 2, 5), BLK, { z: 18, bev: 1.6, t: 1 }); K.timber(x + w - 8, y - 4, x + w + 40, f - 6, 4, M.oak, { sq: 1, z: 10, wob: 0 });
  K.glow(inRect(x + 12, y - 62, w - 22, 48), [x + 12, y - 62, x + w - 11, y - 15], (a, b) => PB.plate[b > y - 18 || a < x + 16 ? 0 : 1], -10); Y.coffinOn(K, x + 30, y - 16, 108, 22, 0, { z: 2 });
  for (let i = 0; i < 4; i++) { const X = x + 14 + ((w - 26) * i) / 3; turn(K, X, y - 62, y - 14, (v) => 2.6 + 1.3 * sin(v * 19), { ...BLK, b: 2.5 }, { z: 16 }); if (i < 3) K.field([X + 3, y - 62, X + 46, y - 34], (a, b) => { const u = (a - X - 3) / 44; return b < y - 62 + 9 + 13 * (2 * u - 1) ** 2; }, (a, b) => 14 + 1.2 * sin(a * 0.7), { R: E.carpet, b: 1.7, amp: 2.2, tex: 'cloth' }, {}); }
  K.slab(quad(x + 2, y - 70, w - 2, 9), BLK, { z: 20, bev: 2.2, h: 3, t: 0.6 }); K.slab([[x + 8, y - 70], [x + 26, y - 88], [x + w - 26, y - 88], [x + w - 8, y - 70]], BLK, { z: 16, bev: 3.4, h: 4 }); for (const X of [x + 10, x + w / 2, x + w - 12]) { turn(K, X, y - 84 - (X === x + w / 2 ? 18 : 0), y - 68 - (X === x + w / 2 ? 18 : 0), (v) => (v < 0.2 ? 1 + v * 6 : v < 0.7 ? 4.6 * sin(0.6 + v * 2.2) : 2.2), M.gilt, { z: 22 }); } K.after.push((I) => { for (let i = 0; i < 9; i++) for (const d of [0, 1]) I.px(x + 14 + i * 17 + d, y - 5, GD[d ? 2 : 4]); }); }
function hearseArch(r) {
  const f = 368, B = new Mason(r, { ...S0 }), K = B.K, P = B.P, H = [hole(944, 318, 142, 158, 0.5), hole(1124, 318, 110, 154, 0.5)];
  amber(K, 250, 96, 200, { r: 150, k: 1.3 }); amber(K, 700, 96, 200, { r: 140 }); Y.graveLight(K, 1036, 96, 214, { r: 120, k: 1.2 });
  Y.yardWall(K, 0, 0, 1280, f, { in: solidIn(H), gap: 66 }); beams(K, 16, 780, 96, [150, 400, 640], { foot: f }); vault(K, 796, 1264, 236, 116, 96, { mt: WALLF, trim: TRIMF }); Y.pilF(K, 788, 96, f, 18); for (const h of H) frame(K, h, { lights: h.w > 130 ? 3 : 2 }); B.dusk(16, 780, 114, 170, 1);
  hearse(K, 176, f); for (const [x, k] of [[432, 0], [446, 1]]) Y.coffinOn(K, x, f - 1 - k * 23, 118, 22, 0, { z: 8 + k * 2, t: k ? 0.2 : -0.2 }); for (let i = 0; i < 4; i++) spade(K, 660 + i * 17, f, 5 - (i % 2) * 9); toolsOn(K, 60, 280, 5, 4); sackOn(K, 48, f, F.cream, { h: 24, hw: 10 }); tablet(K, 720, 256, 74, 32, { word: ['ASH IN', 'ASH OUT'] });
  pits(B); B.back(); crate(P, 74, f, 26, 24, 3); B.masonry(); return B.done({ air: air(B, { mist: [[860, 1240, 356, 0.4]] }) });
}

// ================================================================ the postern yard: a corner of the grounds with its walls all round it
function posternYard(r) {
  const f = 368, B = new Mason(r, yard([[16, 150]])), K = B.K, P = B.P; Y.yew(P, 500, 250, 210, 12); Y.graveLight(K, 442, null, f - 52, { f, r: 110, k: 1.2 });
  // the retaining wall of the way above, full of people
  const top = (x) => 200 + 3 * sin(x / 40); Y.yardWall(K, 16, 206, 624, f, { gap: 0, dado: 24, z: -26 }); K.slab(quad(16, 198, 608, 8), TRIMF, { z: -18, bev: 2.2, h: 3, t: (a) => (a % 34 === 0 ? -1.4 : 0) }); Y.loculi(K, 330, 240, 3, 3, { w: 36, h: 28, z: -20 }); Y.loculi(K, 500, 240, 3, 2, { w: 36, h: 28, z: -20 }); Y.bank(K, 440, 624, (x) => 190 - 8 * sin((x - 440) / 60), 200, { z: -30 });
  Y.tomb(K, 512, 592, f, 48, { n: 3, lid: false }); Y.stone(K, 476, f, 3); Y.stone(K, 56, f, 0, { z: -4 }); Y.stone(K, 610, f, 6);
  // the corner of the lodge overhead, standing on the wall of the way above
  Y.pilF(K, 317, 32, 199, 26, { z: 2 }); K.slab([[304, 32], [396, 32], [372, 44], [330, 58], [304, 58]], TRIMF, { z: 1, bev: 2.4, h: 3 });
  soil(B, f, 400, { bones: [[300, 392, 5], [560, 394, 1]], roots: [[470, 372, 22]] }); B.back(); B.masonry(); return B.done({ air: air(B, { mist: [[16, 624, 358, 0.7]], wisps: [[400, 300]], crows: [[356, 198, 1]] }) });
}

// ================================================================ Lych Row
// the charnel house: flint and freestone in chequers, four bays between buttresses, every one of them stacked to the arch, a slate
// roof with a lantern on it where the bell used to be; its porch is what he climbs to
function charnelHouse(K, P, x0, x1, f) { const y0 = 116, n = 4, bw = (x1 - x0) / n, G = [...Array(n)].map((_, i) => hole(round(x0 + bw * (i + 0.5)), f, round(bw - 40), 152, 0.55)), cx = (x0 + x1) / 2;
  Y.yardWall(K, x0, y0, x1, f, { in: solidIn(G), gap: 0, dado: 0, z: -8 }); chequerBand(K, x0, y0 + 10, x1, y0 + 42, -7, solidIn(G)); Y.lace(K, x0, x1, 214, { z: -8, in: solidIn(G) }); Y.lace(K, x0, x1, 262, { z: -8, in: solidIn(G) });
  G.forEach((q, i) => { dark(K, q); const top = q.foot - [104, 118, 118, 92][i]; Y.ossuary(K, q.G, [round(q.cx - q.w / 2), top - 8, round(q.cx + q.w / 2), q.foot], { heap: (a, b) => b >= top + 6 * sin(a / 19 + i), z: -24, seed: 11 + i, rows: ['kkskks', 'kskkks', 'kkskks', 'skkskk'][i] }); K.tint((a, b) => (q.G(a, b) ? -0.9 * clamp(1 - (b - q.foot + q.h) / 60) - (a < q.cx - q.w / 2 + 8 ? 1 : 0) : 0)); frame(K, q, { sill: false, z: 0 }); });
  for (let i = 0; i <= n; i++) { const x = round(x0 + bw * i); K.stones(inRect(x - 9, y0 + 8, 18, f - y0 - 8), [x - 9, y0 + 8, x + 9, f], TRIMF, { ch: [12, 18], cl: [18, 18], z: 2, seed: x, tone: 0.5, calm: 0.7, gone: 0, jit: 0, roll: 1.4 }); K.slab([[x - 12, y0 + 96], [x + 12, y0 + 96], [x + 12, y0 + 100], [x - 12, y0 + 100]], TRIMF, { z: 8, bev: 1.6 }); K.slab(quad(x - 12, y0 + 100, 24, f - y0 - 100), TRIMF, { z: 6, bev: 2.4, h: 3.4, t: (a, b) => ((f - b) % 17 === 0 ? -1.4 : 0) }); K.slab(quad(x - 14, f - 12, 28, 12), TRIMF, { z: 11, bev: 2, h: 3 });
    K.slab([[x - 8, y0 + 4], [x, y0 - 40], [x + 8, y0 + 4]], TRIMF, { z: 6, bev: 3, h: 4 }); K.slab(disc(x, y0 - 42, 3), TRIMF, { box: box(x, y0 - 42, 5), z: 8, bev: 2, h: 3 }); K.slab(quad(x - 11, y0 + 2, 22, 7), TRIMF, { z: 9, bev: 2, h: 2.8 }); }
  // the roof, its ridge crested, one lantern astride of it
  const r = y0 - 68; K.rows((a, b) => b >= r && b < y0 && a > x0 + 6 - (b - y0) * 0.36 - 18 && a < x1 - 6 + (b - y0) * 0.36 + 18, [x0 - 12, r, x1 + 12, y0], M.slate, { rh: 7, w: [8, 13], z: -12, seed: 4, sag: (a) => 1.2 * vnoise(a / 40, 1, 3), lost: 0.03, rag: 1.2 }); K.slab(quad(x0 - 10, y0 - 3, x1 - x0 + 20, 7), TRIMF, { z: 3, bev: 2, h: 3, t: (a) => (a % 32 === 0 ? -1.4 : 0) }); for (let a = x0 + 40; a < x1 - 30; a += 15) if (abs(a - cx) > 26) { K.slab([[a - 4, r + 2], [a, r - 9], [a + 4, r + 2]], M.iron, { z: 0, bev: 1.2 }); } K.slab(quad(x0 + 18, r - 1, x1 - x0 - 36, 4), TRIMF, { z: -2, bev: 1.4 });
  K.stones(inRect(cx - 19, r - 38, 38, 46), [cx - 19, r - 38, cx + 19, r + 8], TRIMF, { ch: [11, 12], cl: [14, 20], z: 0, seed: 3, gone: 0, tone: 0.5 }); const L = arch(cx, r + 2, 18, 30, 0.55); K.erase(L, [cx - 10, r - 30, cx + 10, r + 2]); K.glow(L, [cx - 10, r - 30, cx + 10, r + 1], (a, b) => PB.cold[b > r - 12 ? 1 : 0], -12); Y.graveLight(K, cx, r - 28, r - 12, { r: 50, k: 1.1 }); K.slab([[cx - 26, r - 37], [cx, r - 76], [cx + 26, r - 37]], M.slate, { z: 6, bev: 3, h: 4, uv: (a, b) => [a, b] }); K.slab(quad(cx - 27, r - 39, 54, 5), TRIMF, { z: 9, bev: 1.8 }); }
const chequerBand = (K, x0, y0, x1, y1, z, IN) => { Y.chequer(K, x0, y0, x1, y1, { s: 16, z, in: IN, b: 2.8 }); for (const y of [y0 - 4, y1]) K.slab((a, b) => a >= x0 && a < x1 && b >= y && b < y + 4 && (!IN || IN(a, b)), TRIMF, { box: [x0, y, x1, y + 4], z: z + 5, bev: 1.4 }); };
// the foot of the sexton's tower: flint to the clouds, long-and-short work at its corners, his door under a pent of boards
function towerFoot(K, x0, x1, y0, f) { const DW = (x0 + x1) / 2; Y.yardWall(K, x0, y0, x1, f, { gap: 58, dado: 48, z: -2 }); for (const [x, s] of [[x0, -1], [x1, 1]]) { K.stones(inRect(s < 0 ? x - 4 : x - 22, y0, 26, f - y0), [s < 0 ? x - 4 : x - 22, y0, s < 0 ? x + 22 : x + 4, f], TRIMF, { ch: [13, 19], cl: [14, 26], z: 5, seed: x, tone: 0.6, calm: 0.7, gone: 0, jit: 0, roll: 1.4 }); K.slab(quad(s < 0 ? x - 9 : x - 22, f - 14, 31, 14), TRIMF, { z: 10, bev: 2.2, h: 3 }); } }
function lychRow(r) {
  const f = 368, W = 2560, B = new Mason(r, yard([[16, 200], [700, 1720], [1980, 2230], [2430, 2544]])), K = B.K, P = B.P; const crest = (x) => 306 - 10 * sin(x / 210) - 6 * sin(x / 77 + 1), PF = 320;
  for (const [x, h, sd] of [[130, 250, 9], [520, 300, 4], [716, 190, 12], [1716, 230, 12], [2440, 300, 9], [2330, 210, 4]]) Y.yew(P, x, crest(x) + 12, h, sd);
  for (const [x, y] of [[250, 300], [664, 304], [1800, 306]]) Y.graveLight(K, x, null, y - 36, { f: y + 6, r: 92, k: 1.1, z: 2 }); amber(K, 2136, 290, 308, { r: 120, k: 1.2 });
  // the bank behind the path, and the rows on it: the far one on its crest, the nearer below
  Y.bank(K, 16, 1040, crest, f, { z: -44 }); Y.bank(K, 1560, 2544, crest, f, { z: -44 }); for (const [a, b] of [[30, 1010], [1600, 1890], [2320, 2540]]) for (let x = a, i = 0; x < b; x += 26 + 22 * hash(i, a), i++) if (hash(i, a, 3) > 0.18 && abs(x - 848) > 90) Y.stone(K, round(x), crest(x) + 4, floor(hash(i, a, 1) * 8), { z: -34, s: 0.86, seed: i + a, t: -0.3 });
  K.tint((x, y, z) => (z < -24 ? -0.35 - 0.4 * clamp((y - 300) / 50) : 0)); Y.house(K, 420, 338, 104, 150, 0, { z: -30, b: 2.3 }); Y.stoop(K, 420, 338, f, 122); Y.house(K, 1812, 338, 92, 120, 2, { z: -30, b: 2.3 }); Y.stoop(K, 1812, 338, f, 112);
  for (const [a, b, sd] of [[190, 330, 1], [360, 640, 2], [1650, 1880, 5], [2330, 2500, 6]]) Y.rowOf(K, a, b, f, sd, { z: -8, step: 38, gap: 0.24 }); Y.tomb(K, 556, 650, f, 38, { n: 3, face: 'arch', z: -2 });
  charnelHouse(K, P, 1056, 1552, PF); towerFoot(K, 1912, 2296, 0, f);
  // the bone-hole: its stair goes down under a hood at the charnel house's end
  { const q = hole(848, f, 128, 116, 0.55), X0 = 762, X1 = 1040; Y.yardWall(K, X0, 214, X1, f, { in: solidIn([q]), gap: 0, dado: 32, z: -10 }); chequerBand(K, X0, 220, X1, 236, -9, solidIn([q])); dark(K, q, -30); Y.ossuary(K, q.G, [782, 290, 914, f], { heap: (a, b) => b > f - 22 - 0.021 * abs(a - 848) ** 1.9 + 14 * (hash(floor(a / 9), 4) - 0.5), z: -26, seed: 3, dim: 0.9 }); frame(K, q, { sill: false }); K.rows((a, b) => b >= 176 && b < 212 && a > X0 - 8 && a < X1, [X0 - 8, 176, X1, 212], M.slate, { rh: 7, w: [8, 13], z: -12, seed: 9, sag: (a) => 1.2 * vnoise(a / 40, 1, 3), lost: 0.03, rag: 1.2 }); K.slab(quad(X0 - 10, 208, X1 - X0 + 10, 7), TRIMF, { z: 1, bev: 2, h: 3 }); Y.pilF(K, X0 + 6, 214, f, 14); Y.skull(K, 848, 246, 0, 8); tablet(K, 984, 276, 64, 34, { word: ['SORTED', 'WITH CARE'] }); }
  // the ringers' door, and the pent roof over it that he can stand on
  { const cx = 2104, q = arch(cx, f, 44, 78, 0.55); K.erase(q, [cx - 23, f - 79, cx + 23, f]); K.slab(q, M.oak, { box: [cx - 23, f - 79, cx + 23, f], z: -4, bev: 1.4, uv: (a, b) => [b, a], t: (a) => (((a - cx + 60) % 9) === 8 ? -1.5 : 0) }); for (const y of [f - 60, f - 24]) K.slab(quad(cx - 20, y, 34, 4), M.iron, { z: 0, bev: 1.2 }); ring(K, cx, f, 44, 78, 0.55, 0, 8, 6, 13, TRIMF);
    K.rows((a, b) => b >= 272 && b < 292 && a > 1984 - (b - 272) * 0.6 && a < 2224 + (b - 272) * 0.6, [1970, 272, 2238, 292], M.slate, { rh: 6, w: [8, 13], z: 14, seed: 7, sag: () => 0, lost: 0.02, rag: 1 }); K.slab(quad(1980, 268, 248, 6), M.oak, { z: 18, bev: 1.6 }); for (const x of [1996, 2212]) { K.timber(x, 288, x, 334, 7, M.oak, { sq: 1, z: 6, wob: 0 }); K.timber(x, 330, x + (x < cx ? 26 : -26), 292, 6, M.oak, { sq: 1, z: 9, wob: 0 }); } }
  B.ledges['124,17'] = 'own'; B.ledges['119,20'] = 'slab'; Y.tomb(K, 1908, 1964, f, 48, { n: 2, lid: false, z: 14 });
  const slit = (x, y) => { K.glow(inRect(x - 3, y, 6, 38), [x - 3, y, x + 2, y + 37], () => PB.plate[0], -8); K.slab((a, b) => inRect(x - 9, y - 6, 18, 50)(a, b) && !inRect(x - 3, y, 6, 38)(a, b), TRIMF, { box: [x - 9, y - 6, x + 9, y + 44], z: 2, bev: 1.6 }); }; slit(2000, 150); slit(2208, 150);
  soil(B, f, 400, { bones: [[260, 390, 5], [612, 392, 1], [1700, 391, 6], [2380, 392, 2]], roots: [[128, 372, 24], [500, 372, 24, -1], [540, 372, 22], [2440, 372, 24], [1716, 372, 20, -1]] }); pits(B);
  B.back(); flag(P, 'back', 2104, 44, 56, 156, { war: 1, out: 1, tail: 'swallow' }); for (const [x, y, w, sd] of [[90, 0, 200, 21], [300, -4, 150, 22], [2440, 0, 190, 23]]) Y.needles(P.front, x, y, w, sd, { lv: -1.2 });
  B.masonry(); return B.done({ air: air(B, { mist: [[16, 760, 356, 0.7], [1560, 1910, 356, 0.6], [2300, 2544, 356, 0.8]], wisps: [[700, 300], [1770, 300], [2400, 296]], crows: [[420, 176, 1], [1056, 60, -1], [1428, 62, 1], [2000, 268, 1]] }) });
}

// ================================================================ the Yew Walk
function yewWalk(r) {
  const f = 368, d = 272, W = 1920, B = new Mason(r, yard([[16, 190], [290, 420], [1690, 1904]])), K = B.K, P = B.P; const crest = (x) => 300 - 12 * sin(x / 170 + 1) - 5 * sin(x / 61), up = (x) => d - 46 - 8 * sin(x / 120);
  for (const [x, h, sd] of [[560, 300, 4], [786, 230, 9], [1700, 280, 12]]) Y.yew(P, x, crest(x) + 12, h, sd); for (const [x, h, sd] of [[1010, 170, 12], [1540, 190, 4]]) Y.yew(P, x, up(x) + 8, h, sd); for (const [x, y, h, sd] of [[120, 250, 230, 9], [372, 240, 236, 12], [240, 210, 240, 4]]) Y.yew(P, x, y, h, sd);
  Y.graveLight(K, 452, null, f - 52, { f, r: 110, k: 1.2 }); Y.graveLight(K, 960, null, d - 48, { f: d, r: 100, k: 1.2 }); Y.graveLight(K, 1766, null, f - 52, { f, r: 110, k: 1.2 });
  const far = (x) => { const u = clamp((x - 380) / 260); return lerp(246 + 5 * sin(x / 40), crest(x), u * u * (3 - 2 * u)); }; Y.bank(K, 16, 864, far, f, { z: -48 }); Y.bank(K, 1690, 1904, crest, f, { z: -44 }); Y.bank(K, 864, 1616, up, d, { z: -44 }); for (const [a, b, c] of [[34, 850, far], [880, 1600, up], [1700, 1890, crest]]) for (let x = a, i = 0; x < b; x += 26 + 24 * hash(i, a), i++) if (hash(i, a, 3) > 0.2) Y.stone(K, round(x), c(x) + 4, floor(hash(i, a, 1) * 8), { z: -34, s: 0.86, seed: i + a, t: -0.3 }); K.tint((x, y, z) => (z < -24 ? -0.4 : 0));
  // the terrace overhead, on two arches of its own; the stair goes up through it
  { const Q = [hole(1300, d, 108, 200, 0.6), hole(1610, f, 96, 268, 0.6)], IN = (x, y) => (x >= 1230 && x < 1368) || (x >= 1552 && x < 1672); Y.yardWall(K, 1230, 0, 1368, d, { gap: 60, dado: 24, z: -20, in: solidIn(Q) }); Y.yardWall(K, 1500, 0, 1672, f, { gap: 60, dado: 0, z: -20, in: solidIn(Q) }); for (const q of Q) frame(K, q, { sill: false, z: -10 }); for (const x of [1236, 1362, 1506, 1666]) Y.pilF(K, x, 32, x < 1616 ? d : f, 14, { z: -8 }); }
  // the tiers' own dead, and the walk's
  Y.rowOf(K, 884, 1220, d, 3, { z: -6, step: 40, gap: 0.2 }); Y.tomb(K, 1080, 1176, d, 40, { face: 'flint', n: 3 }); Y.rowOf(K, 470, 640, f, 7, { z: -6, step: 40 }); Y.rowOf(K, 1712, 1880, f, 8, { z: -6, step: 44 });
  hollowYew(K, 240, f); soil(B, f, 400, { x0: 16, x1: 850, bones: [[620, 392, 5], [700, 390, 1]], roots: [[330, 370, 26], [380, 370, 22], [150, 370, 26, -1], [560, 372, 24]] });
  // the tiers' face: a wall to keep them where they were put. It has had to be built up twice
  B.first.push((T) => { const x0 = 864, x1 = 1616, y1 = 400; T.erase((x, y) => x >= x0 && x < x1 && y >= d && y < y1, [x0, d, x1, y1]); Y.flint(T, (x, y) => x >= x0 && x < x1 && y >= d && y < y1 && (x < 1600), [x0, d, x1, y1], { z: 0, seed: 77, mt: { ...FL, b: 1.9 } }); Y.lace(T, x0, x1, 318, { z: 0 }); Y.chequer(T, x0, 352, x1, 384, { z: 0.6, b: 2.7 }); T.slab(quad(x0, 346, x1 - x0, 6), TRIMF, { z: 6, bev: 2, h: 3, t: (a) => (a % 34 === 0 ? -1.4 : 0) }); for (let x = x0 + 9; x < x1; x += 122) { T.stones(inRect(x - 9, d, 18, y1 - d), [x - 9, d, x + 9, y1], TRIMF, { ch: [12, 18], cl: [18, 18], z: 4, seed: x, tone: 0.6, calm: 0.7, gone: 0, jit: 0 }); } Y.loculi(T, 1010, 300, 3, 1, { w: 32, h: 28, z: 2 }); Y.loculi(T, 1376, 300, 3, 1, { w: 32, h: 28, z: 2 }); T.tint((x, y) => (x >= x0 && x < x1 && y > 384 ? -1 : 0)); });
  pits(B); B.back(); const I = P.back; for (const [x, y, w, sd] of [[24, 50, 120, 1], [70, 84, 90, 2], [130, 30, 130, 3], [176, 92, 66, 4], [470, 34, 130, 5], [420, 74, 90, 6], [346, 26, 120, 7], [306, 88, 60, 8], [240, 14, 150, 9]]) Y.needles(I, x, y, w, sd);
  for (const [x, y, w, sd] of [[700, 4, 190, 11], [560, -2, 150, 12], [1800, 2, 200, 13]]) Y.needles(P.front, x, y, w, sd, { lv: -1.2 });
  B.masonry(); return B.done({ air: air(B, { mist: [[330, 860, 356, 0.7], [870, 1240, 262, 0.5], [1680, 1904, 356, 0.7]], wisps: [[640, 296], [1150, 200], [1820, 300]], crows: [[884, 224, 1], [600, 330, -1]] }) });
}
// the oldest yew in the walk, and hollow; the stair to the Range is inside it
function hollowYew(K, cx, f) { const cut = (x, y) => { const u = (x - cx - 4) / 56, v = (f - y) / 128; return v < 1 && abs(u) < sqrt(max(0, 1 - v * v)) * (0.86 + 0.1 * sin(y / 17)); }; K.erase(cut, [cx - 70, f - 132, cx + 74, f]); K.glow(cut, [cx - 70, f - 132, cx + 74, f - 1], (x, y) => (vnoise(x / 3, y / 26, 6) > 0.62 && y > f - 96 ? PB.grave[1] : PB.grave[0]), -40);
  bole(K, (y) => cx + 7 * sin(y / 57), (y) => 74 + 9 * sin(y / 31) + flare(y, f - 100, 1.3) - 26 * clamp((66 - y) / 66) ** 1.4, -4, f, { mt: Y.YB, seed: 5, d: 0.5, strip: 0.72, cut }); for (const p of [[[cx - 20, 132, 24], [cx - 88, 82, 15], [cx - 144, 70, 9], [cx - 206, 44, 2.4]], [[cx + 22, 116, 24], [cx + 100, 66, 14], [cx + 160, 56, 8], [cx + 226, 26, 2.4]], [[cx - 20, 58, 34], [cx - 50, 8, 26], [cx - 80, -24, 20]], [[cx + 20, 54, 32], [cx + 52, 6, 24], [cx + 96, -24, 18]]]) limb(K, p, { mt: Y.YB, z: 22, sink: 26 });
  Y.tufts(K, cx - 130, cx + 130, f, 3, 9); }

// ================================================================ the Charnel Range
// a temple with a flat head, for somebody whose name was worth bronze: he walks on its roof. (yt the roof, f the ground)
function greatTomb(K, x0, x1, yt, f) { const w = x1 - x0, cx = (x0 + x1) / 2, mt = { ...TRIMF, b: 3 }, g = f - 10, e = yt + 26; for (let i = 0; i < 2; i++) K.slab(quad(x0 - 14 + i * 7, f - 5 * (i + 1), w + 28 - i * 14, 5), mt, { z: 16 - i * 2, bev: 1.8, h: 2.6 });
  K.stones(inRect(x0 + 8, e, w - 16, g - e), [x0 + 8, e, x1 - 8, g], { ...WALLF, b: 2.2 }, { ch: [11, 13], cl: [22, 34], z: -16, seed: 5, tone: 0.6, calm: 0.7, gone: 0 }); K.tint((x, y, z) => (x > x0 + 8 && x < x1 - 8 && y >= e && y < g && z < -8 ? -0.7 - 0.8 * clamp(1 - (y - e) / 26) : 0));
  const D = inRect(cx - 19, g - 70, 38, 70); K.erase(D, [cx - 19, g - 70, cx + 19, g]); K.slab(D, Y.BRONZE, { box: [cx - 19, g - 70, cx + 19, g], z: -20, bev: 1.4, t: (a, b) => (abs(a + 0.5 - cx) < 1 ? -2 : (g - b) % 23 < 2 ? 0.7 : 0) }); K.slab((a, b) => inRect(cx - 25, g - 76, 50, 76)(a, b) && !D(a, b), mt, { box: [cx - 26, g - 77, cx + 26, g], z: -12, bev: 1.6 }); for (const s of [-1, 1]) K.slab(disc(cx + s * 5, g - 32, 2.4), M.gilt, { box: box(cx + s * 5, g - 32, 4), z: -14, bev: 1.2 });
  for (let i = 0; i < 6; i++) { const x = x0 + 18 + ((w - 36) * i) / 5; K.field([x - 10, e + 6, x + 10, g], (a, b) => abs(a + 0.5 - x) < 7 + (b - e) * 0.014, (a) => { const u = (a + 0.5 - x) / 8.6; return 6 * sqrt(max(0, 1 - u * u)) + 0.7 * cos(u * 14); }, mt, {}); K.slab(quad(x - 11, e, 22, 7), mt, { z: 10, bev: 2, h: 2.6 }); K.slab(quad(x - 11, g - 7, 22, 7), mt, { z: 10, bev: 2, h: 2.6 }); }
  K.slab(quad(x0 - 2, yt + 12, w + 4, 14), mt, { z: 9, bev: 1.8, h: 2.4 }); lettering(K, 'WHO WAS MUCH LOVED', round(cx - 54), yt + 15, GD[2], GD[0]); for (let a = x0 + 4; a < x1 - 6; a += 11) K.slab(quad(a, yt + 26, 5, 3), mt, { z: 9, bev: 0.9 }); }
function range(r) {
  const f = 768, t0 = 368, v0 = 608, B = new Mason(r, yard([[1090, 1300], [1610, 1700], [2440, 2544], [16, 110], [540, 660]], { moon: 1 })), K = B.K, P = B.P; const crest = (x) => 694 - 9 * sin(x / 190) - 5 * sin(x / 67);
  B.S.floorAt = (x, y) => (y === 35 || (y === 48 && x < 69) ? 'flags' : null);
  for (const [x, h, sd] of [[1500, 330, 4], [1740, 280, 9], [2080, 380, 12], [2440, 320, 4]]) Y.yew(P, x, crest(x) + 12, h, sd); Y.yew(P, 1040, t0 + 6, 200, 12);
  Y.graveLight(K, 1700, null, f - 52, { f, r: 110, k: 1.2 }); Y.graveLight(K, 2288, null, f - 60, { f, r: 110, k: 1.2 }); Y.graveLight(K, 600, null, t0 - 48, { f: t0, r: 120, k: 1.2 }); Y.graveLight(K, 424, 640, 700, { r: 120, k: 1.2 }); amber(K, 696, 640, 690, { r: 120 });
  // ---- above, under the walk: the oldest rows, cut into the hill itself and shored with what there was
  { const IN = (x, y) => y < t0 && y >= 32 && x < 700 + 26 * vnoise(y / 31, 2, 5) - 60 * clamp((y - 200) / 168) ** 2; Y.earth(K, IN, [16, 32, 730, t0], { seed: 8, z: -30, top: () => 10, fade: 330, graves: [[108, 214, 0, 1], [246, 254, 4, 2], [382, 198, 3, 3], [516, 262, 5, 4]], bones: [[170, 300, 5], [596, 186, 2]], roots: [[620, 34, 150, -1], [470, 34, 90], [280, 82, 60], [690, 34, 190, -1]] }); for (const x of [40, 178, 316, 448]) { const c = x < 432 ? 80 : 32; K.timber(x, c, x, t0, 9, M.oak, { sq: 1, z: -14, wob: 0.4 }); K.timber(x - 24, c + 8, x + 24, c + 8, 8, M.oak, { sq: 1, z: -12, wob: 0.3 }); } Y.rowOf(K, 40, 420, t0, 4, { z: -4, step: 46, gap: 0.3 }); }
  // the hollow yew's roots, come down through the walk and spread on the floor of it as if it were earth
  for (const p of [[[842, 0, 24], [806, 90, 19], [770, 210, 15], [716, 330, 10], [640, 374, 5]], [[920, 0, 26], [962, 110, 20], [978, 230, 15], [1030, 340, 9], [1084, 376, 4]], [[828, 20, 14], [760, 80, 10], [724, 170, 7], [690, 260, 4]], [[934, 16, 16], [1010, 70, 11], [1050, 150, 7], [1070, 240, 3]]]) limb(K, p, { mt: Y.YB, z: -38 });
  // ---- the vaults under the terrace
  Y.yardWall(K, 0, v0, 1104, f, { gap: 0, dado: 32 }); for (let i = 0; i < 4; i++) { vault(K, 16 + i * 272, 288 + i * 272, 706, 640, v0, { mt: WALLF, trim: TRIMF, stop: 10 }); if (i) pier(K, 16 + i * 272, 704, f, 20, { mt: TRIMF }); } Y.loculi(K, 100, 676, 3, 2, { w: 34, h: 26 }); Y.loculi(K, 380, 676, 4, 2, { w: 34, h: 26 }); bay(K, 968, f, 80, 104, { in: 'deep', mt: DEEPF, trim: TRIMF, z: -4 }); Y.tomb(K, 640, 752, f, 36, { n: 3, tufts: false }); Y.effigy(K, 696, f - 36, 90, 1, 0); bier(K, 858, f, 78);
  // ---- below, the new rows: mounds and crosses, one grave open; the old bank behind them, and a temple
  Y.bank(K, 1104, 2544, crest, f, { z: -44 }); for (let x = 1440, i = 0; x < 2540; x += 26 + 24 * hash(i, 4), i++) if (hash(i, 9, 3) > 0.2 && (x < 1930 || x > 2290)) Y.stone(K, round(x), crest(x) + 4, floor(hash(i, 9, 1) * 8), { z: -34, s: 0.9, seed: i, t: -0.3 }); K.tint((x, y, z) => (z < -24 && y > 600 ? -0.4 : 0)); Y.house(K, 1800, 732, 110, 170, 0, { z: -30, b: 2.3 }); Y.stoop(K, 1800, 732, f, 130);
  greatTomb(K, 1952, 2272, 656, f); Y.tomb(K, 2310, 2394, f, 64, { n: 3, lid: false }); for (const [x, w, h] of [[1660, 52, 34], [2464, 52, 36]]) Y.mound(K, x, f, w, 11, { h, z: 6 }); Y.mound(K, 1908, f, 58, 19, { cross: 0, z: 8 });
  spade(K, 1912, f - 8, 6, 12);
  // the landing's own arch
  { const q = hole(1352, f, 92, 128, 0.55); Y.yardWall(K, 1296, 592, 1408, f, { in: solidIn([q]), gap: 0, dado: 0, z: -2 }); frame(K, q, { sill: false }); for (const x of [1292, 1412]) Y.pilF(K, x, 592, f, 14, { z: 2 }); }
  // the terrace's face: the hill cut straight down, and everybody who was in the way of the cut
  B.first = [(T) => { const x0 = 16, x1 = 1104; Y.earth(T, (x, y) => x >= x0 && x < x1 && y >= t0 && y < 592 && B.sol(x >> 4, y >> 4), [x0, t0, x1, 592], { seed: 31, fade: 150, z: 2, graves: [[96, 478, 0, 11], [250, 528, 4, 12], [388, 470, 2, 13], [532, 546, 5, 15], [656, 482, 1, 14], [800, 536, 3, 16], [922, 474, 0, 17], [1042, 532, 4, 19]], bones: [[176, 560, 5], [452, 566, 1], [728, 424, 5]], roots: [[700, 370, 90, -1], [650, 372, 60], [1020, 372, 110, -1], [1060, 372, 70], [780, 372, 46], [300, 372, 30]] });
    T.slab(quad(x0, 586, x1 - x0, 8), M.oak, { z: 9, bev: 2, h: 2.6 }); for (const x of [180, 452, 724, 996]) { T.timber(x, t0 + 12, x, 590, 10, M.oak, { sq: 1, z: 10, wob: 0.3, rough: 0.05 }); T.slab(quad(x - 14, t0 + 14, 28, 7), M.oak, { z: 14, bev: 1.8 }); } }];
  soil(B, f, 800, { x0: 1104, x1: 2544, bones: [[1500, 792, 5], [1980, 794, 1], [2230, 790, 5]], roots: [[1500, 772, 24], [2080, 772, 24, -1], [2440, 772, 22]] });
  B.back(); for (const [x, y, w, sd] of [[1080, 36, 150, 31], [980, 26, 120, 32]]) Y.needles(P.back, x, y, w, sd); B.masonry(); return B.done({ air: air(B, { mist: [[1110, 1940, 756, 0.8], [2280, 2544, 756, 0.7], [640, 1100, 358, 0.4]], wisps: [[1580, 690], [1880, 700], [2420, 690], [500, 300]], crows: [[1960, 656, -1], [2240, 656, 1], [1800, 556, 1]], drips: [[240, 642, f], [520, 648, f]] }) });
}

// ================================================================ the Terrace of Mausolea
function stepTomb(K, f) { const block = (x0, x1, y0, y1, n) => { Y.tomb(K, x0 + 4, x1 - 4, y1, y1 - y0, { n, lid: false, face: 'arch', tufts: false, z: 2 }); }; block(384, 576, 304, f, 5); block(416, 544, 240, 304, 3); for (const x of [392, 568]) Y.urn(K, x, 304, 1, 4); Y.skull(K, 480, 292, 2, 14); }
function terrace(r) {
  const f = 368, s = 320, B = new Mason(r, { ...S0, floor: 'flags', moon: 1, near: { ...NEARF, b: 2.3 } }), K = B.K, P = B.P; for (const [x, h, sd] of [[250, 210, 12], [1290, 230, 9], [1790, 260, 4]]) Y.yew(P, x, 350, h, sd);
  Y.graveLight(K, 338, null, f - 52, { f, r: 110, k: 1.2 }); Y.graveLight(K, 1138, null, f - 52, { f, r: 110, k: 1.2 }); Y.graveLight(K, 1712, null, f - 52, { f, r: 110, k: 1.2 }); 
  // the parapet at the terrace's edge, and what it is there to stop you falling into
  for (const [a, b] of [[16, 384], [576, 768], [1072, 1904]]) { K.slab(quad(a, f - 40, b - a, 7), TRIMF, { z: -12, bev: 2.2, h: 3, t: (x) => (x % 40 === 0 ? -1.4 : 0) }); K.slab(quad(a, f - 8, b - a, 8), TRIMF, { z: -14, bev: 2, h: 2.6 }); for (let x = a + 8; x < b - 4; x += 15) turn(K, x, f - 33, f - 8, (v) => 2.2 + 2.6 * sin(v * 3.1) ** 2 * (1.2 - v * 0.5), TRIMF, { z: -18 }); for (let x = a + 60; x < b; x += 160) { K.slab(quad(x - 10, f - 46, 20, 46), TRIMF, { z: -8, bev: 2.2, h: 3 }); Y.urn(K, x, f - 45, 0.9, -6); } }
  Y.house(K, 176, f, 128, 190, 1, { steps: 2 }); stepTomb(K, f); Y.house(K, 672, f, 104, 196, 0); Y.house(K, 1206, f, 104, 168, 2); Y.house(K, 1602, f, 132, 212, 0); Y.house(K, 1830, f, 96, 150, 3);
  // herself, on her steps
  { const cx = 920; K.slab(quad(cx - 56, s - 10, 112, 10), TRIMF, { z: 10, bev: 2.2, h: 3 }); K.stones(inRect(cx - 44, s - 44, 88, 34), [cx - 44, s - 44, cx + 44, s - 10], TRIMF, { ch: [34, 34], cl: [88, 88], z: 6, seed: 3, gone: 0, tone: 0 }); K.slab(quad(cx - 50, s - 51, 100, 8), TRIMF, { z: 12, bev: 2.2, h: 3 }); lettering(K, 'WAIT', cx - 12, s - 32, FREE[0], FREE[5], 'plain'); const [ax, ay] = Y.angel(K, cx, s - 50, 186, { side: 1 }); Y.graveLight(K, round(ax), ay, round(ay) + 24, { r: 150, k: 1.4 }); }
  pits(B); B.back(); B.masonry(); return B.done({ air: air(B, { mist: [[16, 760, 358, 0.4], [1080, 1904, 358, 0.4]], ash: [[16, 1904]], embers: [[1100, 1900, 330]], crows: [[416, 240, 1], [736, 322, -1], [1500, 322, 1]] }) });
}

// ================================================================ the Bone-Hole
function boneHole(r) {
  const f = 368, B = new Mason(r, { ...S0, plat: 'boards', under: 'arches', ch: [12, 14] }), K = B.K, P = B.P; holesUnder(B, { '33,22': [[644, 60, 61], [720, 60, 137], [796, 60, 213]] }); Y.boneLight(K, 1008, 32, 132, { r: 38, R: 190, k: 1.35 }); Y.boneLight(K, 1250, 32, 122, { r: 38, R: 180, k: 1.3 }); Y.boneLight(K, 470, 32, 132, { r: 34, R: 170, k: 1.3 }); Y.graveLight(K, 292, 128, 206, { r: 120, k: 1.2 }); Y.graveLight(K, 1752, 144, 206, { r: 120, k: 1.2 });
  Y.yardWall(K, 0, 0, 1920, f, { gap: 0, dado: 0, mt: FLD }); K.tint((x, y, z) => (z < -10 ? -0.5 : 0));
  // the high part: bays between piers made of what is kept here, vaulted over
  const X = [408, 648, 888, 1128, 1368, 1592]; for (let i = 0; i < X.length - 1; i++) { vault(K, i ? X[i] : 396, i === 4 ? 1604 : X[i + 1], 146, 62, 32, { mt: WALLF, trim: TRIMF, stop: 0 }); }
  const heap = (a) => 236 - 60 * sin(a / 131 + 0.6) ** 2 + 16 * (hash(floor(a / 9), 6) - 0.5) + 74 * exp(-(((a - 470) / 44) ** 4)); Y.ossuary(K, (x, y) => (x < 400 && y >= 128) || (x >= 400 && x < 1600 && y >= 100) || (x >= 1600 && y >= 144), [16, 150, 1904, f], { heap: (a, b) => (a < 400 || a > 1600 ? b > 250 + 10 * sin(a / 40) : b > heap(a)), z: -11, seed: 5, rows: 'kkskkkskks', dim: 0.5 });
  for (const x of X) Y.bonePier(K, x, 150, f, 26, { springer: 1 }); Y.boneWheel(K, 1010, 238, 28, { z: 4, ground: 1 });
  // the wall is broken where a bay came down and has not been put back, and by a course of the long bones the whole way
  Y.longs(K, (x, y) => x < 392 ? y >= 318 : x > 414 && x < 1590, 16, 1590, 333, 3, { z: -9.5, dim: 0.5 }); for (const [x, y, k] of [[436, f, 0], [452, f, 2], [468, f, 1], [445, f - 7, 1], [461, f - 7, 0], [492, f, 2], [503, f, 0], [516, f, 1]]) Y.skull(K, x, y, k, 6); for (const [a, b, c, d] of [[478, f - 3, 498, f - 5], [420, f - 2, 440, f - 3], [500, f - 2, 524, f - 3]]) Y.femur(K, a, b, c, d, 5);
  { const q = hole(118, 336, 56, 66, 0.55); dark(K, q, -22); frame(K, q, { z: -2 }); Y.skull(K, 104, 336, 0, -6); Y.skull(K, 118, 336, 2, -5); Y.skull(K, 132, 336, 1, -6); }
  // low and west: the first who were moved, in their own places in the wall; a bench for whoever is doing the sorting
  Y.loculi(K, 60, 176, 5, 2, { w: 34, h: 28, z: 0 }); bier(K, 330, f, 88); Y.pilF(K, 398, 128, f, 16, { z: 8 });
  // the coffin loft: posts, and the boxes they came in, which are perfectly good boxes
  for (const x of [1160, 1306, 1450]) { K.timber(x, 262, x, f, 9, M.oak, { sq: 1, z: 14, wob: 0.2 }); K.slab(quad(x - 7, f - 6, 14, 6), TRIMF, { z: 18, bev: 1.8 }); for (const s of [-1, 1]) if (x + s * 26 > 1156 && x + s * 26 < 1456) K.timber(x, 296, x + s * 28, 268, 6, M.oak, { sq: 1, z: 15, wob: 0.1 }); } K.timber(1152, 268, 1456, 268, 8, M.oak, { sq: 1, z: 12, wob: 0 }); K.tint((x, y) => (x > 1152 && x < 1456 && y > 266 && y < 300 ? -0.9 * (1 - (y - 266) / 34) : 0));
  for (const [x, y, w, t] of [[1262, 256, 92, 0], [1358, 256, 90, -0.3], [1276, 234, 90, 0.2], [1364, 234, 86, 0], [1314, 212, 92, -0.2]]) Y.coffinOn(K, x, y, w, 21, 0, { z: 12, t }); for (let i = 0; i < 3; i++) Y.coffinOn(K, 1184 + i * 3, f - i * 22, 96, 21, 0, { z: 16, t: i % 2 ? 0.2 : -0.1 });
  { const q = hole(1392, f, 104, 88, 0.55); dark(K, q, -20); frame(K, q, { sill: false, z: 8 }); }
  // low and east: racks of what is still to be done
  for (const y of [f - 8, f - 40, f - 72]) { K.timber(1640, y, 1866, y, 5, M.oak, { sq: 1, z: 10, wob: 0 }); for (let i = 0; i < 2; i++) if (hash(i, y) > 0.2) Y.coffinOn(K, 1646 + i * 110 + 6 * hash(y, i), y - 2, 98, 20, 0, { z: 8, t: hash(i, y, 2) - 0.5 }); } for (const x of [1640, 1754, 1866]) K.timber(x, f - 104, x, f, 7, M.oak, { sq: 1, z: 13, wob: 0.1 }); Y.pilF(K, 1604, 144, f, 16, { z: 8 });
  B.dusk(400, 1600, 32, 70, 0.8); pits(B); B.back(); stool(P, 262, f); B.masonry(); return B.done({ air: air(B, { drips: [[600, 92, f], [1690, 146, f]] }) });
}

// ================================================================ the Old Crypt: the founders
function oldCrypt(r) {
  const f = 368, d = 320, B = new Mason(r, { ...S0, ch: [15, 18], cl: [26, 44] }), K = B.K, P = B.P; const C3 = [[384, 1, 0], [768, -1, 1], [1120, -1, 0]];
  for (const [x] of C3.slice(0, 2)) Y.graveLight(K, x, 130, 196, { r: 150, k: 1.4 }); chain(K, 1120, 130, 186); dim(K, 1120, 196, 0); Y.graveLight(K, 1640, 32, 150, { r: 140, k: 1.2 });
  // the oldest walling in the city: big stones, dry-laid, the damp in them
  const big = (x0, y0, x1, y1, z = -14) => K.stones(inRect(x0, y0, x1 - x0, y1 - y0), [x0, y0, x1, y1], { ...WALLF, b: 1.95, over: [{ ...Y.OLD.over[0], b: 1.5, cut: 1.12, up: 0.4 }] }, { ch: [18, 24], cl: [30, 58], z, seed: 71, tone: 1, calm: 0.4, gone: 0, roll: 2 }); big(0, 0, 1920, f);
  const X = [16, 200, 568, 952, 1288]; for (let i = 0; i < 4; i++) vault(K, X[i], X[i + 1], 222, 134, 112, { mt: WALLF, trim: TRIMF, rib: 16, round: 1, stop: 20 }); for (const x of X.slice(1)) { pier(K, x, 220, f, 26, { mt: TRIMF, round: 1 }); }
  for (const [x, dir, kind] of C3) { bay(K, x, 306, 150, 126, { in: 'deep', mt: DEEPF, trim: TRIMF, z: -6, p: 0.5 }); Y.tomb(K, x - 60, x + 60, f, 48, { n: 4, lid: false, z: 6, face: kind ? 'arch' : null, tufts: false }); Y.effigy(K, x, d, 104, dir, kind, { z: 16 }); K.slab(quad(x - 72, 306, 144, 6), TRIMF, { z: 2, bev: 1.8 }); }
  Y.loculi(K, 44, 250, 4, 2, { w: 32, h: 26 }); for (const x of [250, 516, 634, 888, 1016, 1236]) { K.slab(quad(x - 11, 272, 22, 30), { ...TOMB, b: 3 }, { z: -8, bev: 1.6 }); K.slab([[x - 14, 272], [x, 260], [x + 14, 272]], TRIMF, { z: -5, bev: 1.8 }); for (let j = 0; j < 4; j++) K.carve(inRect(x - 7, 279 + j * 5, 14 - floor(hash(x, j) * 5), 1), 1.4, { box: [x - 9, 276, x + 9, 300], t: 1 }); }
  // where the roof goes up: the stair, and the names of everybody since
  Y.loculi(K, 1736, 180, 4, 5, { w: 36, h: 30 }); Y.pilF(K, 1722, 32, f, 14); B.dusk(1304, 1904, 32, 110, 1.2); Y.columbarium(K, 1500, 60, 7, 3, { w: 28, h: 34, z: -8 });
  B.back(); standStatue(P.back, statueKnight({ H: 88, R: FREE.slice(1), seed: 8, stance: 'sword', plinth: { h: 12, R: FREE.slice(0, 6) } }), 1320, f); shield(P.back, 384, 218, { w: 30, h: 34 }); shield(P.back, 1120, 218, { w: 30, h: 34 }); B.masonry(); return B.done({ air: air(B, { mist: [[16, 1290, 358, 0.6]], drips: [[288, 176, f], [676, 170, f], [1050, 170, f]], wisps: [[560, 300], [960, 304]] }) });
}

// ================================================================ the Sunken Way: down through them, the newest first
function sunkenWay(r) {
  const F = [368, 768, 1168], B = new Mason(r, { ...S0 }), K = B.K, P = B.P; amber(K, 250, 32, 150, { r: 150, k: 1.3 }); amber(K, 80, 32, 220, { r: 120 }); Y.graveLight(K, 480, 400, 510, { r: 150, k: 1.4 }); Y.graveLight(K, 104, null, F[1] - 52, { f: F[1], r: 120, k: 1.2 }); Y.graveLight(K, 150, 800, 910, { r: 160, k: 1.4 }); Y.graveLight(K, 500, null, 1052, { f: 1104, r: 120, k: 1.2 });
  // the first storey: earth, shored, between two walls
  Y.yardWall(K, 0, 0, 640, F[0], { gap: 64 }); { const IN = (x, y) => (x > 330 && x < 600 && y > 60 && y < 336) || (x > 40 && x < 170 && y > 120 && y < 336); Y.earth(K, IN, [40, 60, 600, 336], { seed: 6, z: -22, top: () => 40, fade: 320, graves: [[106, 214, 0, 1], [106, 312, 3, 5], [404, 190, 5, 3], [536, 262, 4, 2]], bones: [[440, 300, 1]], roots: [[420, 62, 70], [560, 62, 60, -1], [100, 122, 50]] }); for (const [a, b, c] of [[330, 600, 60], [40, 170, 120]]) { K.slab((x, y) => inRect(a - 8, c - 8, b - a + 16, 344 - c)(x, y) && !inRect(a, c, b - a, 336 - c)(x, y), M.oak, { box: [a - 9, c - 9, b + 9, 345], z: -4, bev: 2, h: 2.8 }); for (let x = a + 68; x < b - 20; x += 68) K.timber(x, c, x, 336, 8, M.oak, { sq: 1, z: -10, wob: 0.2 }); } }
  // the second: they had stopped burying and begun to build
  Y.yardWall(K, 0, 384, 640, F[1], { gap: 68, seed: 9 }); Y.loculi(K, 392, 548, 6, 4, { w: 34, h: 30, seed: 3 }); Y.columbarium(K, 380, 430, 8, 2, { w: 28, h: 36 }); 
  // the third: older than the city. Stones nobody now could lift, stood on end with others laid across them
  K.stones(inRect(0, 784, 640, 384), [0, 784, 640, F[2]], { ...WALLF, b: 1.7, over: [Y.OLD.over[0]] }, { ch: [20, 28], cl: [34, 70], z: -20, seed: 33, tone: 1, calm: 0.4, gone: 0, roll: 2.4 }); for (const [x, w, y] of [[60, 34, 968], [236, 38, 960]]) K.slab(worn(inPoly([[x - w / 2 - 3, F[2]], [x - w / 2 + 2, y], [x + w / 2 - 1, y], [x + w / 2 + 4, F[2]]]), x, 1.4), Y.OLD, { mid: Y.facet(14, x), box: [x - w, y - 4, x + w, F[2]], z: 2, bev: 6, h: 6 }); for (const [a, b, y] of [[30, 274, 962]]) K.slab(worn(inPoly([[a, y - 30], [b - 8, y - 34], [b, y - 4], [a + 6, y + 4]]), a, 1.6), Y.OLD, { mid: Y.facet(14, a), box: [a - 4, y - 40, b + 4, y + 8], z: 10, bev: 6, h: 6 }); K.tint((x, y, z) => (z < -14 && y > 970 && ((x > 78 && x < 216)) ? -1.2 : 0)); Y.ossuary(K, (x, y) => x > 82 && x < 212 && y > 1060, [82, 1060, 212, F[2]], { heap: (a, b) => b > 1106 + 20 * sin(a / 30), z: -10, seed: 4, dim: 0.8 });
  for (const [y0, y1] of [[32, 90], [400, 450], [800, 860]]) B.dusk(16, 624, y0, y1, 1);
  B.ledges['30,69'] = 'stone'; pits(B); B.back(); B.masonry(); return B.done({ air: air(B, { drips: [[330, 402, F[1]], [250, 802, F[2]]], mist: [[16, 624, F[2] - 10, 0.7]], wisps: [[330, 1100]] }) });
}

// ================================================================ the Pyre House
const FBRICK = { ...SOOTED, R: warms([...LS.slice(0, 7)], [FS[0], FS[1], FS[2], FS[3], FS[4], FS[5], FS[6]], [FS[0], FS[1], FS[2], FS[3], FS[4], FS[5], FS[6]]), b: 1.5, amp: 2.4 };
function pyreHouse(r) {
  const f = 768, h0 = 736, g = 368, B = new Mason(r, { ...S0, plat: 'iron', stair: 'iron', under: 'none' }), K = B.K, P = B.P, W = hole(504, 300, 150, 210, 0.55); B.ledges['32,37'] = 'iron'; B.lamp(200, h0 - 22, { r: 150, k: 0.9, key: 2, z: 26 }); amber(K, 568, 600, 654, { r: 130, k: 1.2 }); amber(K, 60, 32, 200, { r: 120 });
  Y.yardWall(K, 0, 0, 640, f, { in: solidIn([W]), gap: 68 }); frame(K, W, { lights: 3 });
  // soot on everything over the fire, thinning as it goes up
  K.tint((x, y) => (y < h0 && y > 400 ? -1.5 * exp(-(((x - 208) / 120) ** 2)) * clamp((h0 + 40 - y) / 160) : 0));
  // the burning floor: a wall of fire-brick under an arch, four iron posts, the pyre laid ready on last night's ash
  { const q = hole(208, h0, 176, 236, 0.5); K.erase(q.G, [119, 499, 297, h0]); K.stones(q.G, [119, 499, 297, h0], FBRICK, { ch: [7, 8], cl: [14, 18], z: -16, seed: 4, tone: 1.2, calm: 0.5, gone: 0, roll: 0.7 }); K.tint((x, y) => (q.G(x, y) ? -0.4 - 1.1 * clamp(1 - (y - 500) / 150) : 0)); frame(K, q, { sill: false, z: 0 });
    K.field([136, h0 - 14, 280, h0 - 1], (x, y) => y > h0 - 5 - 8 * sin(((x - 136) / 144) * PI) - 2 * vnoise(x / 5, 1, 2), (x, y) => 4 + 1.5 * vnoise(x / 4, y / 3, 3), { R: PH.ash, b: 2.6, amp: 1.8, tex: 'none' }, {}); const log = (x0, y0, x1, y1, w, z) => K.timber(x0, y0, x1, y1, w, { R: OAK, b: 1.5, amp: 2.6, tex: 'wood' }, { z, wob: 0.6, rough: 0.1 });
    for (let j = 0; j < 4; j++) { const y = h0 - 12 - j * 13, w = 62 - j * 8; if (j % 2) for (let i = 0; i < 5; i++) { const x = 208 - w + 8 + ((w * 2 - 16) * i) / 4; K.slab(disc(x, y, 6), { R: OAK, b: 2.4, amp: 2.6, tex: 'wood' }, { box: box(x, y, 8), z: 12, bev: 2.4, h: 3, t: (a, b) => (hypot(a + 0.5 - x, b + 0.5 - y) % 2.6 < 0.9 ? -0.8 : 0) }); } else log(208 - w, y + 1, 208 + w, y - 1, 12, 10); } K.glow((x, y) => y > h0 - 8 && y < h0 - 2 && x > 158 && x < 262 && vnoise(x / 4, y / 2, 8) > 0.62, [158, h0 - 8, 262, h0 - 3], (x, y) => FS[vnoise(x / 3, y, 4) > 0.55 ? 6 : 4], 14);
    { const top = (x) => { const u = (x - 166) / 86; return h0 - 58 - (u < 0.13 ? 13 * sqrt(max(0, 1 - ((u - 0.075) / 0.075) ** 2)) : u < 0.17 ? 7 : u < 0.5 ? 9 + 5 * sin(((u - 0.17) / 0.33) * PI * 0.9) : u < 0.93 ? lerp(10, 6, (u - 0.5) / 0.43) : 9); }, bot = (x) => h0 - 55 + 1.6 * sin(x / 5); K.field([166, h0 - 76, 252, h0 - 52], (x, y) => y >= top(x) && y < bot(x), (x, y) => 18 + (y - top(x)) * 0.5 + 0.9 * sin(x * 0.42 + y * 0.6), LINEN, { t: (x, y) => (y < top(x) + 1.6 ? 0.7 : 0) - ((x - 166) % 17 < 1.2 && x > 182 ? 1.6 : 0) }); } }
  // the floor's own gear: rakes, barrows of ash, jars waiting to be filled; a shelf of the week's
  for (let i = 0; i < 4; i++) { const x = 420 + i * 13; K.timber(x, f, x + 9, f - 112, 2.8, M.pale, { z: 4, wob: 0.2 }); if (i % 2) for (let k = -2; k < 3; k++) K.timber(x + 9 + k * 4, f - 112, x + 9 + k * 4, f - 120, 1.6, M.iron, { z: 6, wob: 0, rough: 0 }); else K.slab(quad(x + 2, f - 122, 14, 11), M.iron, { z: 6, bev: 1.6 }); } Y.columbarium(K, 474, 470, 4, 3, { w: 30, h: 38 }); for (const [x, s] of [[596, 1.1], [574, 0.9], [612, 0.8]]) Y.urn(K, x, f, s, 6); sackOn(K, 330, f, F.cream, { h: 24, hw: 11 }); sackOn(K, 352, f, F.cream, { h: 20, hw: 9 }); toolsOn(K, 40, 660, 5, 4);
  // the ash gallery: the hood that takes the smoke, on its four posts over the grating, and the niches the jars go to
  for (const x of [140, 308]) { K.timber(x, 180, x, g, 9, M.iron, { sq: 1, z: 6, wob: 0, rough: 0.02 }); K.slab(quad(x - 8, g - 7, 16, 7), M.iron, { z: 10, bev: 1.8 }); } K.stones((x, y) => y >= 32 && y < 172 && abs(x + 0.5 - 224) < 40 + 62 * clamp((y - 70) / 100) ** 1.4, [118, 32, 330, 172], FBRICK, { ch: [7, 8], cl: [14, 18], z: 2, seed: 9, tone: 1.1, calm: 0.5, gone: 0, roll: 0.8 }); K.tint((x, y) => (y < 172 && y >= 32 && abs(x - 224) < 102 ? (x < 190 ? -0.6 : 0) - clamp((60 - y) / 30) : 0)); K.slab(quad(116, 170, 216, 11), M.iron, { z: 14, bev: 2.4, h: 3 }); K.slab(quad(120, 164, 208, 6), TRIMF, { z: 9, bev: 1.8 }); for (let x = 128; x < 326; x += 14) K.slab(disc(x, 175.5, 2), M.iron, { box: box(x, 175, 3), z: 18, bev: 1.4, t: 0.8 }); Y.columbarium(K, 20, 226, 3, 3, { w: 28, h: 38 }); 
  K.tint((x, y) => (y >= 180 && y < g && abs(x - 224) < 80 ? -0.9 * clamp(1 - (y - 180) / 90) : 0)); B.dusk(334, 624, 32, 80, 1); B.dusk(16, 384, 400, 440, 0.7);
  B.back(); crate(P, 540, f, 26, 24, 2); B.masonry(); return B.done({ air: air(B, { steam: [[208, h0 - 50, 60], [224, 300, 70]], embers: [[150, 268, h0 - 16]] }) });
}

// ================================================================ the Sexton's Bell Tower
function bellTower(r) {
  const F = [368, 768, 1168], B = new Mason(r, { ...S0 }), K = B.K, P = B.P, H = [hole(444, 300, 220, 236, 0.5), hole(96, 300, 96, 190, 0.5), hole(506, 606, 60, 130, 0.5), hole(500, 990, 76, 130, 0.5)]; amber(K, 440, 400, 520, { r: 150, k: 1.3 }); amber(K, 120, 400, 640, { r: 120 }); amber(K, 400, 800, 910, { r: 150, k: 1.3 }); amber(K, 300, 32, 120, { r: 110, k: 1 });
  Y.yardWall(K, 0, 0, 640, F[0], { in: solidIn(H), gap: 70 }); Y.yardWall(K, 0, 384, 640, F[1], { in: solidIn(H), gap: 70, seed: 5 }); Y.yardWall(K, 0, 784, 640, F[2], { in: solidIn(H), gap: 70, seed: 7 }); frame(K, H[0], {}); frame(K, H[1], { lights: 2 }); frame(K, H[2], { lights: 2 }); frame(K, H[3], { lights: 2 });
  // the ringers' floor: the passing bell in its frame, against the night
  K.timber(316, 62, 572, 62, 15, M.oak, { sq: 1, z: 12, wob: 0.1 }); for (const x of [324, 564]) { K.timber(x, 62, x, F[0], 13, M.oak, { sq: 1, z: 8, wob: 0.1 }); K.timber(x, 116, x + (x < 400 ? 42 : -42), 72, 8, M.oak, { sq: 1, z: 10, wob: 0 }); } K.slab(quad(416, 50, 56, 18), M.oak, { z: 19, bev: 2.4, h: 3 }); for (const s of [-1, 1]) K.slab(quad(444 + s * 20 - 3, 46, 7, 34), M.iron, { z: 22, bev: 1.4 }); castBell(K, 444, 78, 128, 14, {}); for (const s of [-1, 1]) K.timber(316, 268, 572, 268, 5, M.iron, { z: -2, wob: 0, rough: 0 }); for (let x = 340; x < 556; x += 12) K.timber(x, 268, x, 302, 2, M.iron, { z: -3, wob: 0, rough: 0 }); 
  // the bell's rope goes down by every floor; whoever is on watch lives at the end of it
  K.timber(566, 63, 604, 63, 6, M.iron, { sq: 1, z: 20, wob: 0, rough: 0 }); K.slab(quad(589, 34, 13, 62), M.oak, { z: 22, bev: 2.2, h: 3, uv: (a, b) => [b, a] }); for (const y of [40, 88]) K.slab(quad(588, y, 15, 3), M.iron, { z: 26, bev: 1 }); cord(K, 596, 92, F[0]); cord(K, 596, 400, F[1]); cord(K, 596, 800, 1034); pull(K, 596, 1034, 1068); for (const y of [F[0] - 5, 398, F[1] - 5, 798]) K.slab(quad(588, y, 18, 7), M.oak, { z: 10, bev: 1.6 });
  for (let i = 0; i < 4; i++) spade(K, 40 + i * 17, F[2], 5 - (i % 2) * 9); lampShelf(K, 40, 150, 1040, 6, { gap: 0.2 }); lampShelf(K, 40, 150, 1006, 6, { gap: 0.5 }); Y.coffinOn(K, 300, F[2], 96, 22, 0, { z: 10 }); tablet(K, 96, 906, 88, 34, { word: ['ONE FOR EACH', 'NO MORE'] }); toolsOn(K, 38, 556, 5, 2); table(K, 60, F[1], 78, 30); ledgers(K, 70, F[1] - 31, 40, 3, 14); tablet(K, 72, 490, 72, 38, {});
  for (const y of [368, 768]) K.stones(inRect(160, y, 128, 32), [160, y, 288, y + 32], DEEPF, { ch: [16, 16], cl: [20, 34], z: -24, gone: 0 }); for (const [y0, y1] of [[32, 80], [400, 450], [800, 850]]) B.dusk(16, 624, y0, y1, 1); pits(B); B.back(); stool(P, 146, F[1]); crate(P, 560, F[1], 28, 26, 2); crate(P, 566, F[1] - 26, 22, 20, 5); B.masonry(); return B.done({ air: air(B, { crows: [[470, 300, 1], [380, 300, -1]] }) });
}

// ================================================================ the small rooms
// o.top where its ceiling is; light, wall, goods, last as they are wanted
const cell = (o) => (r) => { const f = 368, B = new Mason(r, { ...S0, ...o.S }), K = B.K; holesUnder(B, o.S?.flights); const P = B.P, top = o.top, H = o.holes || []; o.light(B, K, P, f); Y.yardWall(K, 0, 0, 640, f, { in: solidIn(H), gap: o.gap ?? 66, mt: o.dark ? FLD : undefined }); for (const h of H) frame(K, h, { lights: h.n }); o.wall(B, K, P, f, top); B.dusk(16, 624, top, top + 50, 1); pits(B); B.back(); o.goods?.(B, K, P, f); B.masonry(); return B.done({ air: air(B, o.air?.(B, f) || {}) }); };
const vaults = (K, top, xs, spring = 214) => { for (let i = 0; i < xs.length - 1; i++) vault(K, xs[i], xs[i + 1], spring, top + 28, top, { mt: WALLF, trim: TRIMF, stop: 10 }); for (const x of xs.slice(1, -1)) pier(K, x, spring - 2, 368, 18, { mt: TRIMF }); };
const Q = (cx, foot, w, h, n, p = 0.5) => ({ ...hole(cx, foot, w, h, p), n });

const ROOM = { boneyards_1: lychGate, boneyards_2: lychRow, boneyards_3: charnelGate, boneyards_4: hearseArch, boneyards_5: posternYard, boneyards_6: yewWalk, boneyards_7: boneHole, boneyards_8: oldCrypt, boneyards_9: range, boneyards_a: sunkenWay, boneyards_b: terrace, boneyards_c: pyreHouse, boneyards_d: bellTower,
  // the Warden's lodge: a fire, his tools, the book of the rows, one chair
  boneyards_e: cell({ top: 32, light: (B, K) => { amber(K, 150, 86, 236, { r: 140, k: 1.2 }); }, wall: (B, K, P, f) => { hearth(B, 562, f, 58, 54, { top: 240, r: 150, near: NEARF, trim: TRIMF }); for (const g of B.late0) g(); K.slab([[513, 238], [532, 216], [592, 216], [611, 238]], TRIMF, { z: 7, bev: 3, h: 4, t: (a, b) => ((b - 216) % 9 === 8 ? -1 : 0) }); K.slab(quad(509, 236, 106, 6), TRIMF, { z: 12, bev: 2, h: 3 }); K.slab(quad(530, 212, 64, 5), TRIMF, { z: 10, bev: 1.6 }); for (let i = 0; i < 4; i++) spade(K, 34 + i * 14, f, 4 - (i % 2) * 7); lampShelf(K, 26, 90, 262, 3, { gap: 0 }); Y.columbarium(K, 330, 70, 9, 2, { w: 28, h: 36, z: -8 }); table(K, 196, f, 84, 30); ledgers(K, 208, f - 31, 44, 3, 14); tablet(K, 560, 162, 84, 22, { word: ['ROW BY ROW'] }); }, goods: (B, K, P, f) => { stool(P, 176, f); } }),
  // his strongroom: every lantern the watch ever handed in, and the thing he took from the last of them
  boneyards_g: cell({ top: 96, light: (B, K) => { Y.graveLight(K, 456, 96, 160, { r: 170, k: 1.5 }); amber(K, 90, 96, 214, { r: 120 }); }, wall: (B, K, P, f) => { vaults(K, 96, [16, 328, 624], 210); bay(K, 456, f, 150, 150, { in: 'deep', mt: DEEPF, trim: TRIMF, z: -4 }); for (const y of [246, 280, 314]) lampShelf(K, 40, 150, y, 6, { gap: 0.15 }); strongbox(K, 566, f, 44, 30); Y.urn(K, 372, f, 1, 6); Y.urn(K, 540, f, 1, 6); }, goods: (B, K, P) => { shield(P.back, 456, 252, { w: 34, h: 40 }); } }),
  boneyards_h: cell({ top: 32, holes: [Q(488, 196, 100, 134, 2)], light: (B, K) => { Y.graveLight(K, 60, 32, 180, { r: 130, k: 1.3 }); amber(K, 592, 32, 170, { r: 120 }); }, wall: (B, K, P, f) => { lampShelf(K, 30, 104, 300, 4, { gap: 0.2 }); bench2(K, 120, f, 76); tablet(K, 104, 232, 84, 22, { word: ['WATCH LOFT'] }); Y.gateHead(K, 352, 384, 288, f); }, S: { flights: { '36,22': [[246, 60, 291], [318, 46, 218], [426, 58, 110], [500, 44, 46]] } } }),
  boneyards_i: cell({ top: 80, light: (B, K) => { Y.boneLight(K, 320, 80, 146, { r: 30, R: 170, k: 1.3 }); }, wall: (B, K, P, f) => { vaults(K, 80, [16, 624], 236); Y.loculi(K, 58, 250, 4, 3, { w: 34, h: 28 }); Y.loculi(K, 446, 250, 4, 3, { w: 34, h: 28 }); bay(K, 320, f, 120, 150, { in: 'deep', mt: DEEPF, trim: TRIMF, z: -4 }); }, air: (B, f) => ({ drips: [[500, 150, f]] }) }),
  boneyards_j: cell({ top: 112, light: (B, K) => { Y.graveLight(K, 120, 112, 196, { r: 130, k: 1.3 }); Y.graveLight(K, 520, 112, 196, { r: 130, k: 1.3 }); }, wall: (B, K, P, f) => { vaults(K, 112, [16, 220, 420, 624], 222); Y.tomb(K, 60, 170, f, 36, { n: 3, tufts: false }); Y.effigy(K, 115, f - 36, 88, -1, 1); Y.loculi(K, 446, 262, 3, 3, { w: 34, h: 28 }); }, air: (B, f) => ({ drips: [[270, 150, f]], mist: [[16, 624, f - 10, 0.5]] }) }),
  boneyards_k: cell({ top: 80, holes: [Q(320, 262, 120, 150, 2)], light: (B, K) => { amber(K, 140, 80, 200, { r: 130 }); amber(K, 500, 80, 200, { r: 130 }); }, wall: (B, K, P, f) => { beams(K, 16, 624, 80, [100, 540], { foot: f }); Y.columbarium(K, 424, 236, 3, 3, { w: 28, h: 36 }); } }),
  boneyards_l: cell({ dark: 1, top: 112, light: (B, K) => { Y.graveLight(K, 130, 112, 206, { r: 150, k: 1.3 }); }, wall: (B, K, P, f) => { vaults(K, 112, [16, 240, 448], 222); Y.ossuary(K, (x, y) => x > 16 && x < 440 && y > 240, [16, 230, 440, f], { heap: (a, b) => b > 296 + 34 * sin(a / 70), z: -8, seed: 9, dim: 0.4 }); Y.boneWheel(K, 128, 260, 22, { n: 12, z: 2 }); }, air: (B, f) => ({ drips: [[360, 150, f]] }) }),
  boneyards_m: cell({ dark: 1, top: 80, light: (B, K) => { amber(K, 470, 80, 200, { r: 130 }); }, wall: (B, K, P, f) => { beams(K, 16, 624, 80, [], {}); for (const x of [262, 378]) K.timber(x, 232, x, f, 9, M.oak, { sq: 1, z: 8, wob: 0.1 }); for (const [x, y] of [[420, f], [426, f - 22], [520, f]]) Y.coffinOn(K, x, y, 92, 21, 0, { z: 8 }); castBell(K, 100, f - 74, 68, 6, {}); K.slab(quad(56, f - 6, 88, 6), M.oak, { z: 4, bev: 1.8 }); } }),
  boneyards_n: cell({ dark: 1, top: 112, light: (B, K) => { amber(K, 200, 112, 220, { r: 130, k: 0.9 }); }, wall: (B, K, P, f) => { Y.columbarium(K, 40, 170, 13, 5, { w: 28, h: 36, seed: 5 }); Y.gateHead(K, 448, 512, 288, f); }, goods: (B, K, P, f) => { crate(P, 380, f, 28, 26, 4); } }),
};
export const has = (r) => !!ROOM[r.id], paint = (r) => ROOM[r.id](r);
