// The Warden's Yard (boneyards_f), painted whole on the mason: the oldest ground in the Bone Yards, where the Row Warden has been
// digging since before there was a wall round it. West, the great yew, and a rich family's vault in under it; east, his lodge,
// with the coffins he has ready stood in a rack against its wall; and between the two the rows go up over a low bank and there is
// nothing behind them but the hill of the dead and the moon, so that what stands there is seen against the sky.
// The fight is laid by src/bosses/boneyards.js: its four ledges are read from the grid, west to east, and each is a thing of the
// yard's with a flat top to it: the vault's roof, a table tomb, the pile of blank stones he has by him, the coffin rack.
// One lit edge says where a foot goes, the same along all of them. The turf between is his to dig, and is left bare for it.
import { M, E, hash, clamp, vnoise, lerp, quad, disc, inRect, arch, ring, TILE } from '../mason.mjs';
import * as Y from './graveyard.mjs';
import { WALLF, TRIMF, TOMB, FL, FREE } from './graveyard.mjs';
import { T } from '../../../src/rooms.js';
const { sin, cos, abs, max, min, floor, round } = Math, FLOOR = 768, box = (cx, cy, r) => [cx - r, cy - r, cx + r, cy + r];

// where a foot goes: one pale edge along the top of a thing
const lit = (K, x0, x1, y, R = FREE) => K.after.push((I) => { for (let x = x0; x < x1; x++) if (I.a(x, y)) { I.px(x, y, R[hash(x >> 2, y) > 0.24 ? R.length - 1 : R.length - 2]); } });

// a family's vault: flint and freestone, one door of green bronze, a flat roof of slabs you may stand on
function vaultHouse(K, a, b, y, f) {
  const cx = (a + b) / 2, G = arch(cx, f - 10, 40, 56, 0.5), D = (x, q) => !G(x, q);
  Y.flint(K, (x, q) => x >= a + 4 && x < b - 4 && q >= y + 14 && q < f && D(x, q), [a + 4, y + 14, b - 4, f], { z: 0, seed: 61, mt: { ...FL, b: 1.55 } });
  Y.chequer(K, a + 4, f - 26, b - 4, f - 10, { s: 8, z: 1, b: 2.6, in: D }); K.slab(quad(a - 2, f - 10, b - a + 4, 10), TRIMF, { z: 8, bev: 2, h: 3, t: (x) => ((x - a) % 33 === 0 ? -1.4 : 0) });
  for (const x of [a + 8, b - 8]) Y.pilF(K, x, y + 12, f - 9, 15, { z: 6 });
  K.erase(G, [cx - 21, f - 67, cx + 21, f - 10]); K.field([cx - 21, f - 67, cx + 21, f - 11], G, (x, q) => -8 + (abs(x + 0.5 - cx) < 1 ? -2 : 0) + (abs(abs(x + 0.5 - cx) - 9.5) < 6 && (f - q) % 22 > 4 && (f - q) % 22 < 18 ? -1.2 : 0), { ...Y.BRONZE, b: 1.8 }, {});
  for (const s of [-1, 1]) K.slab((p, q) => { const d = Math.hypot(p + 0.5 - cx - s * 5, q + 0.5 - f + 32); return d < 3.4 && d > 1.8; }, M.gilt, { box: box(cx + s * 5, f - 32, 5), z: -4, bev: 1, t: -0.4 }); ring(K, cx, f - 10, 40, 56, 0.5, 0, 8, 6, 11, TRIMF);
  for (const x of [a + 30, b - 30]) { K.slab(quad(x - 9, y + 24, 18, 26), { ...TOMB, b: 2.7 }, { z: 4, bev: 1.4, h: 2 }); K.tint((p, q) => (p > x - 6 && p < x + 6 && q > y + 28 && q < y + 46 && (q - y) % 4 === 1 && hash(p >> 1, q) > 0.2 ? -1.2 : 0)); }
  K.slab(quad(a + 1, y + 10, b - a - 2, 6), TRIMF, { z: 11, bev: 2, h: 3 }); for (let x = a - 3, i = 0; x < b + 3; i++) { let L = 28 + floor(hash(i, a) * 12); if (b + 3 - x - L < 16) L = b + 3 - x; K.slab(quad(x, y, L, 10), TRIMF, { z: 15, bev: 2, h: 3, t: (hash(i, a, 3) - 0.5) * 0.5 }); x += L; }
  K.tint((p, q) => (p > a && p < b && q >= y + 16 && q < y + 27 ? -1 * (1 - (q - y - 16) / 11) : 0)); lit(K, a - 3, b + 3, y); Y.tufts(K, a - 10, b + 10, f, 5, 8);
}
// a table tomb, three arches to a side, its lid broad enough for a man
function tableTomb(K, a, b, y, f) { Y.tomb(K, a + 3, b - 3, f, f - y, { n: 3, face: 'arch', z: 2, mt: { ...TOMB, b: 2.75 } }); K.tint((p, q) => (p > a && p < b && q >= y + 10 && q < y + 20 ? -0.9 * (1 - (q - y - 10) / 10) : 0)); lit(K, a - 1, b + 1, y); }
// the stones he has by him, blank: one good slab on top, and under it what it lies on, close and in its shadow: a long one, two
// short, thick and thin, a kerb on its edge; no two courses alike, and all of it darker than a man
function blanks(K, a, b, y, f) {
  const rows = [], D = { ...TOMB, b: 1.35 }, hs = [11, 16, 10, 18, 9]; K.slab(quad(a + 8, y + 8, b - a - 16, f - y - 8), { ...TOMB, b: 0.3 }, { z: -4, bev: 1 });
  for (let q = y + 11, i = 0; q < f - 3; i++) { const h = min(hs[i % 5], f - q); rows.push([q, f - q - h < 7 ? f - q : h, i]); q += h; }
  for (const [q, h, i] of rows) { let x = a + 5 + round(hash(i, 7) * 10); const end = b - 5 - round(hash(i, 8) * 12), cut = [[0.62], [0.3, 0.74], [1], [0.44], [0.24, 0.6]][i % 5].concat(1);
    for (let k = 0; k < cut.length && x < end - 6; k++) { const e = k === cut.length - 1 || cut[k] === 1 ? end : round(lerp(a + 5, b - 5, cut[k])), tone = (hash(i, k, 3) - 0.5) * 0.5 - 0.1 * i; if (e - x < 10) continue;
      K.slab(quad(x, q, e - x - 1, h - 1), { ...D, b: D.b + tone }, { z: 7 - (hash(i, k, 5) * 4 | 0), bev: 2, h: 2.6, t: (p, v) => (hash(floor(p / 7), floor(v / 5), i + 4) > 0.9 ? -0.7 : 0) }); x = e; } }
  K.slab(quad(a + 2, y, b - a - 4, 10), { ...TOMB, b: 2.35 }, { z: 13, bev: 2, h: 3, t: (p, v) => (hash(floor(p / 9), 4) > 0.88 && v > y + 5 ? -0.8 : 0) }); K.tint((p, q) => (p > a && p < b && q >= y + 10 && q < y + 24 ? -0.9 * (1 - (q - y - 10) / 14) : 0));
  lit(K, a + 2, b - 2, y);
  for (const [x, w, hh, k] of [[b + 11, 22, 40, 0.16], [b + 25, 20, 33, 0.24]]) { const c = cos(k), s = sin(k), at = (u, v) => [x + u * c - v * s, f - 1 + u * s + v * c], uv = (p, q) => [(p - x) * c + (q - f) * s, (q - f) * c - (p - x) * s]; K.slab([at(-w / 2, 0), at(-w / 2, -hh + 7), at(-w / 4, -hh + 1), at(w / 4, -hh + 1), at(w / 2, -hh + 7), at(w / 2, 0)], { ...TOMB, b: 2.7 }, { z: 16 - (x > b + 20 ? 4 : 0), bev: 2, h: 3, uv }); }
  Y.tufts(K, a - 8, b + 38, f, 8, 7);
}
// a coffin stood on its foot, its lid to us: shoulders a fifth of the way down, a moulding round it, a plate for the name with none on it
function stood(K, cx, f, w, h, b, o = {}) { const y = f - h, s = y + h * 0.24, P = (q) => [[cx - w * 0.29 + q * 0.6, y + q], [cx + w * 0.29 - q * 0.6, y + q], [cx + w / 2 - q, s], [cx + w * 0.3 - q * 0.8, f - q], [cx - w * 0.3 + q * 0.8, f - q], [cx - w / 2 + q, s]], mt = { ...M.oak, b, tex: 'wood' }, uv = (p, q) => [q, p + cx * 3];
  K.slab(P(0), mt, { z: 0, bev: 2, h: 3, uv }); K.slab(P(3.2), { ...mt, b: b + 0.5 }, { z: 3, bev: 1.6, h: 2.2, uv, t: (p) => (abs(p + 0.5 - cx) < 0.6 ? -1.3 : 0) }); K.slab(quad(cx - w * 0.15, s + 3, w * 0.3, 7), M.gilt, { z: 7, bev: 1, t: -0.8 }); for (const q of [0.5, 0.74]) for (const d of [-1, 1]) K.slab(disc(cx + d * w * 0.3, y + h * q, 2), M.gilt, { box: box(cx + d * w * 0.3, y + h * q, 4), z: 7, bev: 1, t: -1 }); }
// the rack against his wall: three posts, planks along the top, and under it the ones he has made ready, a long one, a wide one and the common run
function rack(K, a, b, y, f) {
  const WD = { ...M.oak, b: 2.5 }; K.slab(quad(a + 4, y + 10, b - a - 8, f - y - 10), { ...M.oak, b: 0.7 }, { z: -8, bev: 1, uv: (p, q) => [q, p], t: (p) => ((p - a) % 13 === 0 ? -1 : 0) });
  stood(K, a + 25, f - 4, 27, 80, 1.9); stood(K, a + 53, f - 4, 25, 66, 2.3); stood(K, a + 86, f - 4, 36, 68, 1.7); stood(K, a + 112, f - 4, 24, 58, 2.2);
  K.slab(quad(a - 1, f - 5, b - a + 2, 5), WD, { z: 10, bev: 1.6, h: 2 }); for (const x of [a + 5, b - 5]) { K.timber(x, y + 6, x, f, 9, WD, { sq: 1, z: 14, wob: 0.3, rough: 0.05 }); K.slab(quad(x - 8, f - 5, 16, 5), TRIMF, { z: 16, bev: 1.6, h: 2 }); } K.timber(a + 5, y + 26, a + 22, y + 8, 5, WD, { sq: 1, z: 12, wob: 0.2 }); K.timber(b - 5, y + 26, b - 22, y + 8, 5, WD, { sq: 1, z: 12, wob: 0.2 });
  for (let x = a - 4, i = 0; x < b + 4; i++) { let L = 34 + floor(hash(i, 91) * 22); if (b + 4 - x - L < 18) L = b + 4 - x; K.slab(quad(x, y, L - 0.4, 8), { ...M.oak, b: 2.9 }, { z: 20, bev: 1.6, h: 2.2, uv: (p, q) => [q, p + i * 9], t: (hash(i, 92) - 0.5) * 0.8 }); x += L; }
  K.tint((p, q) => (p > a && p < b && q >= y + 8 && q < y + 20 ? -1.1 * (1 - (q - y - 8) / 12) : 0)); lit(K, a - 4, b + 4, y, M.oak.R);
}
// his lodge: flint, freestone at the corners, one window with his fire behind it, a slate roof with its chimney
function lodge(K, P, x0, x1, eave, f, wr) {
  const ys = eave + 8, W = { cx: 1048, foot: 652, w: 46, h: 78, p: 0.5 }, G = arch(W.cx, W.foot, W.w, W.h, W.p), D = (x, q) => !G(x, q);
  Y.yardWall(K, x0, ys, x1, f, { gap: 0, dado: 26, z: -22, in: D, mt: { ...FL, b: 1.35 } }); for (let x = x0 + 24, i = 0; x < x1 - 8; x += 26, i++) { K.slab([[x - 5, eave + 7], [x + 5, eave + 7], [x + 5, eave + 13], [x + 2.5, eave + 20], [x - 2.5, eave + 20], [x - 5, eave + 13]], { ...WALLF, b: 2.2 }, { z: -6, bev: 2, h: 3.4, t: (hash(i, 44) - 0.5) * 0.6 }); } K.tint((p, q) => (p > x0 && q >= eave + 8 && q < eave + 26 ? -1.2 * (1 - (q - eave - 8) / 18) : 0)); Y.pilF(K, x0 + 8, ys, f, 17, { z: -14 });
  K.glow(G, [W.cx - 24, W.foot - 79, W.cx + 24, W.foot], (x, q) => { const u = clamp((W.foot - q) / W.h), k = 0.5 + 0.35 * sin(x * 0.21 + 1) - u * 0.4; return E.firestone[clamp(round(2 + 3 * k), 1, 5)]; }, -36); for (const x of [-11.5, 0, 11.5]) K.timber(W.cx + x, W.foot - W.h, W.cx + x, W.foot, 1.8, M.iron, { sq: 1, z: -26, wob: 0, rough: 0 }); for (const q of [18, 38, 58]) K.timber(W.cx - 23, W.foot - q, W.cx + 23, W.foot - q, 1.8, M.iron, { sq: 1, z: -26, wob: 0, rough: 0 });
  ring(K, W.cx, W.foot, W.w, W.h, W.p, 0, 9, -16, 12, TRIMF); K.slab(quad(W.cx - 34, W.foot, 68, 8), TRIMF, { z: -8, bev: 2, h: 3 });
  P.lamps.push({ x: W.cx, y: W.foot - 34, z: 26, r: 120, k: 0.8, fire: 1 });
  K.slab(quad(x0 - 12, eave, x1 - x0 + 12, 8), M.oak, { z: -4, bev: 1.6, h: 2.4 }); const top = eave - 74, R = (q) => x0 - 14 + (eave + 2 - q) * 0.42; K.rows((x, q) => q >= top && q < eave + 3 && x > R(q) && x < x1, [x0 - 16, top, x1, eave + 3], { ...M.slate, b: (M.slate.b ?? 2) - 0.4 }, { rh: 8, w: [9, 14], z: -10, seed: 23, sag: (a) => 1.6 * vnoise(a / 40, 1, 3), lost: 0.03, rag: 1.2 }); K.slab(quad(R(top) - 2, top - 5, x1 - R(top) + 2, 7), TRIMF, { z: -4, bev: 2, h: 3 });
  K.stones(inRect(1168, top - 44, 30, 60), [1168, top - 44, 1198, top + 16], { ...WALLF, b: 1.9 }, { ch: [8, 10], cl: [12, 18], z: -12, seed: 8, gone: 0 }); K.slab(quad(1163, top - 50, 40, 8), TRIMF, { z: -6, bev: 2, h: 3 });
}

export function wardensYard(r, { Mason, yard, soil, air, amber, spade, pits, tablet }) {
  const f = FLOOR, B = new Mason(r, yard([[16, 58], [1222, 1264]])), K = B.K, P = B.P, W = P.W;
  const L = B.runs((x, y) => B.at(x, y) === T.PLAT).map(([y, a, b]) => [a * TILE, (b + 1) * TILE, y * TILE]).sort((p, q) => p[0] - q[0]); for (const [a, , y] of L) B.ledges[a / TILE + ',' + y / TILE] = 'own';
  // the bank: low in the middle, where he stands, and up to the trees either side
  const crest = (x) => { const u = clamp(abs(x - 650) / 560); return 716 - 58 * u * u * (3 - 2 * u) + 4 * sin(x / 47) + 3 * sin(x / 23 + 2); };
  Y.yew(P, 268, crest(268) + 16, 360, 3, { tw: 24 }); Y.yew(P, 934, crest(934) + 12, 210, 12); Y.yew(P, 40, crest(40) + 10, 250, 4);
  Y.bank(K, 16, W - 16, crest, f, { z: -44 });
  for (let x = 30, i = 0; x < 1000; x += 28 + 26 * hash(i, 31), i++) if (hash(i, 31, 3) > (abs(x - 650) < 190 ? 0.36 : 0.2) && abs(x - 268) > 40 && abs(x - 934) > 24) Y.stone(K, round(x), crest(x) + 4, floor(hash(i, 31, 1) * 8), { z: -34, s: 0.86, seed: i + 31, t: -0.3 });
  K.tint((x, y, z) => (z < -24 ? -0.45 - 0.35 * clamp((y - 700) / 60) : 0));
  Y.graveLight(K, 372, null, f - 52, { f, r: 104, k: 1.1 }); Y.graveLight(K, 906, null, f - 52, { f, r: 104, k: 1.1 });
  // the near row, in twos and threes, and nothing where he digs
  for (const [x, k] of [[222, 3], [252, 0], [306, 5], [340, 1], [560, 6], [588, 0], [706, 1], [968, 2]]) Y.stone(K, x, f, k, { z: -8, seed: x, t: -0.2 });
  lodge(K, P, 1006, W, 494, f); amber(K, 1034, null, 700, { r: 90, k: 0.8 }); K.timber(1014, 690, 1034, 690, 3, M.iron, { sq: 1, z: -2, wob: 0, rough: 0 });
  const things = [vaultHouse, tableTomb, blanks, rack]; L.forEach(([a, b, y], i) => things[i](K, a, b, y, f));
  tablet(K, 1152, 634, 74, 18, { z: -14, word: ['ALL SIZES'] }); for (let i = 0; i < 3; i++) spade(K, 1034 + i * 14, f, 6 - (i % 2) * 9, -2);
  soil(B, f, 800, { bones: [[330, 792, 5], [700, 791, 1], [980, 793, 6]], roots: [[240, 772, 26], [296, 772, 24, -1], [930, 772, 20]] }); pits(B); B.back();
  for (const [x, y, w, sd] of [[60, 402, 190, 21], [190, 384, 170, 22], [340, 392, 130, 23], [24, 452, 120, 24]]) Y.needles(P.back, x, y, w, sd);
  B.masonry(); return B.done({ air: air(B, { mist: [[16, 1264, 756, 0.6]], wisps: [[330, 690], [840, 700]], crows: [[150, 672, 1], [1120, 494, -1]] }), smoke: [[1183, 366]] });
}
