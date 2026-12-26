// What each door is (src/doorkinds.js names them). x = 0 is the hinge, x = D the free edge; y = 0 the top. The light is upper
// right, which is the room's side. Each is made as such a door is made: what bears, what it is filled with, what holds it, what
// it has been through. Only castle and city bear his V; nothing of Bellmourn's does.
import { boards, strakes, rail, stile, panel, nail, nails, strap, barrel, pull, chainOn, lashing, ropeEnd, thread, circle, grime, glyph, flip, wood, stone, metal, stuff, IRON, BLACK, GILT, BRASS, BRONZE, STEEL, COPPER, Img, hash, vnoise, clamp, lerp, quad, disc, inRect, inPoly, arch, worn, seal, vee, veeAt, shield, OAK, IR, GD, BZ, ST, E, F, A, PH, FG, FB, FD, B1, B2, B3, B4, PB } from './kit.mjs';
const { sin, cos, abs, max, min, floor, ceil, round, sqrt, hypot, PI, atan2 } = Math;
export const LEAVES = {};
const leaf = (name, fn, mark) => { fn.mark = !!mark; LEAVES[name] = fn; };
const HAND = 41;   // the row a hand reaches for, on a leaf 72 tall
// his seal on a boss that stands off the leaf; o.flip: painted turned about, so that it reads right where the game turns the leaf
export function hisSeal(P, cx, cy, r, R, o = {}) { P.slab(disc(cx + 0.5, cy + 0.5, r), stuff(R, 2, 0), { z: o.z ?? 2, bev: 1, h: 0.6, box: [cx - r - 1, cy - r - 1, cx + r + 2, cy + r + 2] }); P.ink(({ over, img, dx, dy, dim }) => { const n = 2 * r + 5, T = new Img(n, n); seal(T, r + 2, r + 2, r, { R: dim(R), field: o.field && dim(o.field), metal: dim(o.metal || GD.slice(1, 6)), size: o.size }); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const c = T.get(x, y); if (c >>> 24) img.px(cx - r - 2 + (o.flip ? n - 1 - x : x) + dx, cy - r - 2 + y + dy, c); } }); return P; }
// his V alone, in a metal, laid on or cut in
export function hisV(P, cx, top, size, R, o = {}) { P.ink(({ img, dx, dy, dim }) => { const T = new Img(64, 64), q = vee(T, 32, 4, size, dim(R), { b: o.b, shadow: o.shadow }); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const c = T.get(x, y); if (c >>> 24) img.px(cx + (o.flip ? 31 - x : x - 32) + dx, top - 4 + y + dy, c); } }); return P; }

// ---------------------------------------------------------------- Bellmourn
// the lodge, the inn, the market: warm boards a joiner was proud of, a leaded pane with a lamp behind it, a string for the bell
leaf('lodge', (P, D, H) => { const W = wood(OAK, 2.8), W2 = wood(OAK, 2.3), h = H;
  boards(P, 0, 0, h, [7, 8, 7, 8], W, { seed: 5, vary: 0.9 });
  rail(P, 0, 0, D, 4, W2, 1.2); rail(P, 0, h - 8, D, 8, W2, 1.4);
  // the pane: four quarries in lead, warm from within
  const wy = 9; P.slab(quad(8, wy, 15, 19), wood(OAK, 3.1), { z: 1.6, bev: 1.4, h: 1 }); P.glow(inRect(10, wy + 2, 11, 15), [10, wy + 2, 20, wy + 16], E.lampstone, (x, y) => { const q = (x < 15 ? 0 : 1) + (y < wy + 10 ? 0 : 2); return 5 + (q === 1 ? 1 : 0) - (hypot(x - 17, y - wy - 7) > 7 ? 1 : 0) - (y > wy + 14 ? 1 : 0); }, -0.6);
  P.ink(({ px }) => { for (let y = wy + 2; y < wy + 17; y++) { px(15, y, IR, 1); } for (let x = 10; x < 21; x++) px(x, wy + 9, IR, 1); px(11, wy + 4, E.lampstone, 7); px(12, wy + 3, E.lampstone, 7); px(11, wy + 5, E.lampstone, 7); px(17, wy + 12, E.lampstone, 7); px(18, wy + 11, E.lampstone, 7); });
  P.slab(quad(7, wy + 18, 17, 3), wood(OAK, 3.2), { z: 2.4, bev: 1, h: 1 });
  strap(P, 6, 24, { end: 'leaf', w: 4 }); strap(P, h - 17, 24, { end: 'leaf', w: 4 });
  nails(P, [3, 11, 18, 25], [h - 5], IR);
  // a heart cut through the boards, for the cat's candle; the latch and its string
  glyph(P, 11, 37, ['11.11', '10011', '10001', '.101.', '..1..'], OAK, { z: -0.6 });
  pull(P, 25, h - 34, 3, BRASS, { plate: quad(23, h - 39, 5, 12) }); P.lock = { y: h - 33, R: FG.brass };
  P.tint((x, y) => (abs(x - 25) < 4 && y > h - 30 && y < h - 20 ? -0.5 : 0)); grime(P, D, h, { up: 7, k: 1 }); });

// one leaf of the town gate. A pair of them fill a pointed arch: each springs low from its OWN JAMB (the hinge) and stands
// full height where it meets the other, down the middle of the way
leaf('gate', (P, D, H) => { const W = wood(OAK, 2.2), W2 = wood(OAK, 2.6), top = (x) => { const a = clamp((D - 0.5 - x) / D, 0, 1); return round(34 * (1 - sqrt(max(0, 1 - a ** 1.9)))); };
  boards(P, 0, 0, H, [7, 8, 7, 8], W, { seed: 21, vary: 1 });
  // bound in iron all round its head and down the meeting edge, and barred across where the head is tallest
  const rib = (x, y) => y < top(x) + 5, Ib = metal(IR, 2.5, { tex: 'iron' }); P.field([0, 0, D, 42], (x, y) => rib(x, y) && x < D, (x, y) => 1.6 + min(1, (y - top(x)) * 0.5), Ib, {});
  stile(P, D - 5, 0, 5, H, Ib, 1.8); P.slab([[9, 20], [D, 20], [D, 25], [7, 25]], Ib, { z: 2, bev: 1.2, h: 1 }); nails(P, [11, 18], [21], IR, { z: 3.4 }); rail(P, 0, 49, D, 6, W2, 1.4); rail(P, 0, H - 10, D, 10, W2, 1.6);
  // a brace, foot at the hinge as it must be, to carry the free edge
  P.timber(3, H - 11, D - 4, 57, 5, W2, { z: 0.6, wob: 0.3, sq: 1 });
  strap(P, 40, 27, { end: 'fleur', w: 5, step: 6, z: 3 }); strap(P, 60, 24, { end: 'spear', w: 5, z: 3 }); strap(P, H - 15, 27, { end: 'fleur', w: 5, step: 6, z: 3.2 });
  nails(P, [4, 11, 18], [51], IR); nails(P, [3, 10, 17, 24], [H - 6], IR); nails(P, [D - 3], [8, 32, 44, 90, 102], IR, { z: 3.4 }); P.ink(({ px }) => { for (const x of [5, 11, 18]) { const y = top(x) + 2; px(x, y, IR, 5); px(x + 1, y, IR, 4); px(x, y + 1, IR, 1); px(x + 1, y + 1, IR, 1); } });
  // the bar's iron staple, and a ring
  P.slab(quad(D - 9, 69, 9, 5), IRON, { z: 2.6, bev: 1, h: 1 }); pull(P, D - 7, 78, 4, IRON); P.lock = { y: 80, R: IR };
  P.erase((x, y) => y < top(x), [0, 0, D, 40]); grime(P, D, H, { up: 12, k: 1.3 }); });

// ---------------------------------------------------------------- the castle
leaf('hall', (P, D, H, o) => { const W = wood(OAK, 2.2), W2 = wood(OAK, 2.7), Wd = wood(OAK, 1.7);
  P.slab(quad(0, 0, D, H), Wd, { z: -1, bev: 0.5, h: 0, uv: (x, y) => [y, x] });
  // cloth cut in wood: folds that hang from a scalloped hem
  const linen = (x0, y0, w, h, n, s) => { const u = (x) => ((x + 0.5 - x0) / w) * n, f = (x) => 1 - abs((u(x) % 1) * 2 - 1); P.field([x0, y0, x0 + w, y0 + h], (x, y) => x >= x0 && x < x0 + w && y >= y0 + 3 - round(2.4 * f(x)) && y < y0 + h - 3 + round(2.4 * f(x)), (x, y) => 0.2 + 1.9 * f(x), wood(OAK, 2.7, { amp: 3.2 }), { uv: (x, y) => [y, x], seed: s, t: (x) => (u(x) % 1 < 0.22 ? -0.9 : 0) }); };
  linen(5, 5, 20, 23, 4, 3); linen(5, 45, 20, 20, 4, 7);
  stile(P, 0, 0, 5, H, W2); stile(P, D - 5, 0, 5, H, W2); rail(P, 5, 0, D - 10, 5, W2, 1.2); rail(P, 5, 28, D - 10, 17, W2, 1.2); rail(P, 5, H - 7, D - 10, 7, W2, 1.2);
  hisSeal(P, 14, 36, 7, BZ, { flip: o.flip });
  strap(P, 9, 15, { end: 'fleur', w: 3, bh: 6, mt: IRON }); strap(P, H - 11, 15, { end: 'fleur', w: 3, bh: 6 });
  pull(P, 27, 38, 2, BRONZE, { plate: quad(25, 33, 4, 12) }); P.lock = { y: 40, R: BZ };
  P.tint((x, y) => (abs(x - 24) < 4 && y > 44 && y < 54 ? 0.5 : 0)); grime(P, D, H, { up: 6 }); }, true);

leaf('lab', (P, D, H) => { const Cu = metal(FG.copper, 2.7, { amp: 2.4 }), CuD = metal(FG.copper, 2.2), VD = [FG.copper[0], E.verdigris[0], E.verdigris[1], E.verdigris[2], F.teal[5], A.jade[4]], Gr = { ...Cu, over: [{ R: VD, b: 2.6, cut: 0.72, up: 0.4, sc: 9 }] };
  P.slab(quad(0, 0, D, H), Gr, { z: 0, bev: 1, h: 0.6 });
  for (const y of [22, 47]) P.slab(quad(0, y, D, 4), CuD, { z: 1, bev: 1, h: 0.8 });
  P.slab(quad(0, 0, D, 4), CuD, { z: 1, bev: 1, h: 0.8 }); P.slab(quad(0, H - 5, D, 5), CuD, { z: 1, bev: 1, h: 0.8 });
  // the porthole, a bright liquor standing in it
  const cx = 14.5, cy = 13; P.slab(disc(cx + 0.5, cy, 8.4), metal(FG.brass, 3), { box: [4, 3, 26, 23], z: 2.4, bev: 1.6, h: 1.4 });
  const LQ = B2.liquor; P.glow(disc(cx + 0.5, cy, 5.6), [8, 6, 21, 20], LQ, (x, y) => { const s = cy - 1 + round(sin(x / 2.2) * 0.6); return y < s ? 1 : y === s ? 6 : y > cy + 3 ? 3 : 4 + (hypot(x - 18, y - 13) < 2.4 ? 1 : 0); }, 0.4, { hot: 1 });
  P.ink(({ px }) => { px(12, 16, LQ, 6, 1); px(17, 14, LQ, 6, 1); px(17, 13, LQ, 6, 1); px(12, 9, LQ, 3); px(13, 8, LQ, 4); px(11, 10, LQ, 3); for (const [x, y] of [[14, 5], [21, 9], [21, 17], [14, 20], [8, 9], [8, 17]]) { px(x, y, FG.brass, 6); px(x + 1, y, FG.brass, 5); px(x, y + 1, FG.brass, 1); px(x + 1, y + 1, FG.brass, 1); } });
  // a gauge, well into the red
  P.slab(disc(10, 59, 5.4), BRASS, { box: [3, 52, 17, 66], z: 2.4, bev: 1.4, h: 1 }); P.field([5, 54, 15, 64], disc(10, 59, 3.7), 3.6, stuff(B3.enamel, 2.4, 0.6), {}); P.ink(({ px }) => { for (const [x, y] of [[10, 59], [11, 58], [12, 57]]) px(x, y, IR, 0); px(12, 59, PH.blood, 4); px(12, 60, PH.blood, 4); px(11, 61, PH.blood, 4); px(7, 58, IR, 3); px(8, 56, IR, 3); });
  nails(P, [2, 9, 16, 24], [23, 48], FG.copper); nails(P, [2, 9, 16, 24], [1, H - 4], FG.copper);
  strap(P, 30, 12, { end: 'round', w: 4, mt: BRASS }); strap(P, H - 13, 8, { end: 'blunt', w: 4, mt: BRASS }); barrel(P, 9, 7, BRASS);
  // a wheel to screw it shut
  const wx = 20, wy = 37; const on = (x, y) => { const d = hypot(x - wx, y - wy); return (d < 6.5 && d > 4.4) || d < 1.6 || (d < 5 && (abs(x - wx) < 1 || abs(y - wy) < 1)); }; P.field([wx - 7, wy - 7, wx + 7, wy + 7], on, 3.6, metal(IR, 3), {});
  P.ink(({ px }) => { for (let y = wy - 7; y <= wy + 7; y++) for (let x = wx - 7; x <= wx + 7; x++) if (on(x, y)) { const d = hypot(x - wx, y - wy); px(x, y, IR, d < 1.6 ? 5 : d > 4.4 ? (x - wx - (y - wy) > 2 ? 5 : x - wx - (y - wy) < -4 ? 2 : 4) : 3); } }); P.lock = { y: 38, R: FG.brass };
  // what has run down from the porthole
  P.tint((x, y) => (y > 21 && y < 46 && vnoise(x / 1.7, 2, 9) > 0.6 ? -0.8 * (1 - (y - 21) / 25) : 0)); grime(P, D, H, { up: 7 }); });

leaf('menagerie', (P, D, H) => { const I1 = metal(IR, 2.7); const rust = { ...metal(IR, 1.9), over: [{ R: [IR[0], F.apron[0], F.apron[1], F.apron[2], F.apron[3], F.apron[4]], b: 2.4, cut: 0.74, up: 0.3, sc: 8 }] };
  P.slab(quad(0, 0, D, 5), rust, { z: 1, bev: 1.4, h: 1 }); P.slab(quad(0, H - 20, D, 20), rust, { z: 0, bev: 1.4, h: 0.8 }); P.slab(quad(0, 0, 5, H), rust, { z: 1, bev: 1.4, h: 1 }); P.slab(quad(D - 5, 0, 5, H), rust, { z: 1, bev: 1.4, h: 1 });
  // two bars as thick as a wrist, and something inside has pulled them apart
  const bar = (x, bow) => { const b = (y) => bow * sin(clamp((y - 5) / 46) * PI) ** 1.6; P.field([x - 4, 4, x + 8, H - 18], (a, y) => a >= round(x + b(y)) && a < round(x + b(y)) + 4 && y >= 4 && y < H - 18, 1.6, I1, {}); P.ink(({ px }) => { for (let y = 4; y < H - 19; y++) { const q = round(x + b(y)); px(q, y, IR, 1); px(q + 1, y, IR, 3); px(q + 2, y, IR, 4); px(q + 3, y, IR, vnoise(y / 5, x, 3) > 0.6 ? 4 : 5); } }); };
  bar(9, -2.4); bar(17, 2.4); for (const y of [4, H - 22]) for (const x of [8, 16]) P.slab(quad(x, y, 6, 3), rust, { z: 2.4, bev: 1, h: 0.6 });
  // the plate under them: a claw has been down it
  nails(P, [2, 9, 18, 26], [H - 18, H - 4], IR); P.ink(({ px }) => { for (const [x, y, n] of [[10, 57, 8], [14, 56, 10], [18, 57, 9]]) for (let k = 0; k < n; k++) { const X = x + round(k * 0.3); px(X, y + k, IR, 0); px(X + 1, y + k, IR, k < 2 ? 4 : 5); } });
  barrel(P, 9, 8, IRON); barrel(P, 45, 8, IRON); P.slab(quad(2, 42, 5, 6), IRON, { z: 2.4, bev: 1 });
  // a plain lock, too high for a paw
  P.slab(quad(D - 7, 31, 7, 14), IRON, { z: 3, bev: 1.4, h: 1 }); P.ink(({ px }) => { for (const [x, y] of [[26, 36], [27, 36], [26, 37], [27, 37], [26, 38], [26, 39], [27, 39]]) px(x, y, IR, 0); }); nails(P, [25], [32], IR, { z: 4.4 }); nails(P, [25], [42], IR, { z: 4.4 }); P.lock = { y: 38, R: IR };
  grime(P, D, H, { up: 8 }); });

leaf('wharf', (P, D, H) => { const TAR = wood(PH.drowned, 2.4), TARD = wood(PH.drowned, 1.7), n = [9, 9, 10, 9, 9, 9, 9, 8];
  strakes(P, 0, 0, D, n, TAR, { seed: 11, vary: 1 }); stile(P, 0, 0, 4, H, TARD, 1.6); stile(P, D - 4, 0, 4, H, TARD, 1.6);
  // clench nails, and tar run from the seams
  { let y = 0; for (const h of n) { y += h; if (y < H - 4) nails(P, y % 2 ? [7, 22] : [14], [y - 4], IR, { z: 1.6 }); } } P.tint((x, y) => (vnoise(x / 1.6, floor(y / 19), 7) > 0.66 && y % 19 < 12 ? -1 : 0));
  // the bullseye
  P.slab(disc(15, 16, 8), metal(FG.brass, 2.6), { box: [6, 7, 24, 25], z: 2.2, bev: 1.6, h: 1.4 }); P.glow(disc(15, 16, 5.2), [9, 10, 21, 22], E.glass, (x, y) => { const d = hypot(x - 16, y - 14.5); return d < 1.3 ? 4 : d < 3 ? 2 : 1; }, 0.4);
  P.ink(({ px }) => { for (const [x, y] of [[14, 9], [21, 15], [14, 22], [8, 15]]) { px(x, y, FG.brass, 6); px(x + 1, y, FG.brass, 5); px(x, y + 1, FG.brass, 1); } px(12, 18, E.glass, 4); px(13, 19, E.glass, 4); px(12, 17, E.glass, 3); });
  strap(P, 31, 23, { end: 'split', w: 4 }); strap(P, H - 17, 23, { end: 'split', w: 4 }); barrel(P, 6, 6);
  // a rope becket to haul it by
  const RP = PH.rope; P.field([21, 34, 30, 50], (x, y) => { const d = hypot((x - 25) / 1, (y - 41) / 1.6); return d < 4.4 && d > 2.4; }, 3, stuff(RP, 3, 0)); P.ink(({ px }) => { for (let y = 33; y < 50; y++) for (let x = 20; x < 30; x++) { const d = hypot(x - 25, (y - 41) / 1.6); if (d < 4.4 && d > 2.4) px(x, y, RP, ((x + y) % 3 === 0 ? 1 : 3) + (x > 25 ? 1 : 0)); } }); P.lock = { y: 40, R: IR };
  // the tide's line: weed and barnacles at the foot
  const WD = [PH.drowned[0], PH.forest[1], PH.grave[3], PH.grave[4], PH.grave[5]]; P.field([0, H - 15, D, H], (x, y) => y > H - 5 - 8 * vnoise(x / 3.2, 1, 5) && y < H, 2.2, stuff(WD, 1.6, 2, 'straw'), { uv: (x, y) => [y, x] });
  for (const [x, y] of [[4, H - 13], [7, H - 11], [5, H - 9], [23, H - 16], [25, H - 13], [22, H - 11], [15, H - 8]]) glyph(P, x, y, ['.4.', '324', '213'], PH.bone, { z: 2.4 }); });

// the castle's own door, from the road: black oak you can hardly see for iron
leaf('road', (P, D, H, o) => { const W = wood(OAK, 1.6), I = metal(IR, 2.6, { tex: 'iron' });
  boards(P, 0, 0, H, [7, 8, 8, 7], W, { seed: 31, vary: 0.8 });
  P.slab(quad(0, 0, D, 4), I, { z: 1.6, bev: 1.2, h: 1 }); P.slab(quad(0, H - 9, D, 9), I, { z: 1.6, bev: 1.2, h: 1 }); P.slab(quad(D - 4, 0, 4, H), I, { z: 1.8, bev: 1.2, h: 1 });
  for (const y of [18, 54]) { P.slab(quad(2, y - 3, D - 5, 6), I, { z: 2, bev: 1.2, h: 1 }); barrel(P, y, 9); nails(P, [6, 12, 18], [y - 1], IR, { z: 3.6 }); }
  // spikes for the shoulder that would break it in
  for (const [x, y] of [[7, 10], [15, 10], [22, 10], [7, 46], [22, 46], [7, 26], [22, 26]]) glyph(P, x - 1, y - 1, ['.45.', '3455', '2234', '.11.'], IR, { z: 3.4 });
  hisSeal(P, 14, 36, 8, IR, { flip: o.flip, field: PH.blood, z: 2.4 }); nails(P, [3, 11, 19, 25], [H - 6], IR, { z: 3 });
  pull(P, 25, 44, 3, IRON, { plate: false }); P.lock = { y: 46, R: IR }; grime(P, D, H, { up: 8 }); }, true);

leaf('library', (P, D, H) => { const W = wood(OAK, 1.9, { rim: 4 }), W2 = wood(OAK, 2.5), br = FG.brass;
  P.slab(quad(0, 0, D, H), wood(OAK, 1.2), { z: -1.4, bev: 0.5, h: 0, uv: (x, y) => [y, x] });
  stile(P, 0, 0, 4, H, W2); stile(P, D - 4, 0, 4, H, W2); rail(P, 4, 0, D - 8, 4, W2, 1.2); rail(P, 4, 43, D - 8, 5, W2, 1.2); rail(P, 4, H - 7, D - 8, 7, W2, 1.2);
  // over the hand: two lights and an oculus of tracery, a wire lattice in them and book spines behind
  const cx = 14.5, L = (c) => arch(c, 43, 9, 27, 0.6), O = (x, y) => hypot(x + 0.5 - cx - 0.5, y - 10.5) < 4.6, open = (x, y) => (x >= 4 && x < D - 4 && y >= 4 && y < 43) && (L(9.5)(x, y) || L(20.5)(x, y) || O(x, y));
  P.field([4, 4, D - 4, 43], (x, y) => x >= 4 && x < D - 4 && y >= 4 && y < 43 && !open(x, y), 0.8, W2, { uv: (x, y) => [y, x], t: (x, y) => (open(x - 1, y) || open(x, y + 1) ? 1.2 : open(x + 1, y) || open(x, y - 1) ? -0.9 : 0) });
  const SP = [PH.blood, FD.bookG, FG.clay, F.slate, PH.blood, OAK, FG.frock, FD.bookG]; P.field([4, 4, D - 4, 43], (x, y) => open(x, y), -1.2, stuff(OAK, 1, 0), {});
  P.ink(({ px }) => { for (let y = 6; y < 43; y++) for (let x = 5; x < D - 5; x++) if (open(x, y)) { const sh = y < 16 ? 0 : y < 31 ? 1 : 2, base = [15, 30, 43][sh], w = 3, a = floor((x + sh) / w), R = SP[(a * 3 + sh * 5) % SP.length], e = (x + sh) % w, tall = [12, 10, 13, 11, 12][(a + sh) % 5]; if (sh < 2 && y === base) px(x, y, OAK, 4); else if (sh < 2 && y === base - 0) px(x, y, OAK, 1); else if (base - y > tall) px(x, y, OAK, 0); else px(x, y, R, base - y === tall ? 4 : base - y === 4 || base - y === tall - 3 ? (e ? 4 : 3) : e === 0 ? 1 : e === 1 ? 2 : 3); } });
  // under it, one fielded panel and a brass foot, kicked bright by scholars with full arms
  panel(P, 5, 49, D - 10, 14, W2, { sink: -0.8, m: 2, rise: 0.8 }); P.slab(quad(0, H - 6, D, 6), BRASS, { z: 2, bev: 1, h: 0.6 }); nails(P, [2, 26], [H - 4], br, { z: 3 });
  for (const y of [9, 46, 62]) { P.slab(quad(2, y - 2, 4, 5), BRASS, { z: 2, bev: 0.8, h: 0.6 }); barrel(P, y, 7, BRASS); }
  P.slab(quad(D - 5, 39, 5, 13), BRASS, { z: 2.2, bev: 1, h: 0.8 }); glyph(P, D - 5, 42, ['.466.', '45566', '34455', '.223.'], br, { z: 4 }); P.ink(({ px }) => { px(D - 3, 48, br, 0); px(D - 3, 49, br, 0); }); P.lock = { y: 45, R: br }; });

leaf('cloister', (P, D, H) => { const Mb = stone(E.marble, 4.9, { amp: 3 }), Mr = stone(E.marble, 5.4), Md = stone(E.marble, 3.6);
  P.slab(quad(0, 0, D, H), Mb, { z: 0, bev: 1.6, h: 1.2 });
  // a sunk border; a quatrefoil let right through; under it a blind arcade
  P.carve((x, y) => { const m = min(x, D - 1 - x, y, H - 1 - y); return m >= 3 && m < 5; }, 1.6);
  const Q = (r, k) => (x, y) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([i, j]) => hypot(x - 14.5 - i * k, y - 18.5 - j * k) < r) || (abs(x - 14.5) < 2 && abs(y - 18.5) < 2); P.slab(disc(15, 19, 10.4), Mr, { z: 1, bev: 1.6, h: 1.4, box: [4, 8, 27, 31] }); P.erase(Q(3.1, 4), [4, 8, 26, 29]); P.carve((x, y) => Q(4.2, 4)(x, y) && !Q(3.1, 4)(x, y), 1.2, { t: 0.2 });
  P.slab(quad(5, 33, D - 10, 3), Mr, { z: 1.4, bev: 1.2, h: 1 }); P.slab(quad(5, 36, D - 10, H - 42), Md, { z: -1, bev: 0.6, h: 0 }); const col = [5, 11, 17, 23]; for (const x of col) P.slab(quad(x, 42, 2, H - 48), Mr, { z: 0.8, bev: 0.8, h: 0.6 }); P.field([5, 36, D - 5, 43], (x, y) => x >= 5 && x < D - 5 && y >= 36 && y < 43 && !col.slice(0, 3).some((c) => hypot(x + 0.5 - c - 4, (y + 0.5 - 44) / 1.4) < 2.6 && true), 0.8, Mb, {});
  // veins, on the flats alone
  P.ink(({ px }) => { const vein = (x, y, n, dx, s, i) => { for (let k = 0; k < n; k++) { x += dx + (hash(k, s) - 0.5) * 0.9; const z = P.z(round(x), y + k); if (z > 0.6 && z < 1.8) { px(round(x), y + k, E.marble, i); } } }; vein(5, 1, 30, 0.16, 3, 3); vein(26, 28, 36, -0.2, 5, 3); vein(24, 4, 14, 0.2, 7, 4); });
  for (const y of [11, 60]) { P.slab(quad(2, y - 3, 6, 6), BRONZE, { z: 2, bev: 1, h: 0.8 }); barrel(P, y, 9, BRONZE); } pull(P, 25, 38, 3, BRONZE, { z: 3.4, plate: disc(25.5, 38.5, 3) }); P.lock = { y: 41, R: BZ };
  P.tint((x, y) => (y > H - 6 ? -0.8 : 0)); });

leaf('undercroft', (P, D, H) => { const St = wood(FG.birch, 1.9, { rim: 4 }), Ho = metal(IR, 2.5, { tex: 'iron' });
  // staves, a barrel's, swelling to the middle
  boards(P, 0, 0, H, [5, 6, 6, 6, 7], St, { seed: 41, vary: 1.1, h: 1.6 });
  for (const y of [5, 20, 47, 63]) { P.slab([[0, y], [D, y], [D, y + 5], [0, y + 5]], Ho, { z: 1.9, bev: 1, h: 0.8 }); nails(P, [D - 4], [y + 1], IR, { z: 3 }); nails(P, [5], [y + 1], IR, { z: 3 }); }
  for (const y of [7, 65]) barrel(P, y, 8); barrel(P, 49, 8);
  // the cellarer's brand, burnt in: a grape; and a spigot some wit has let into it
  glyph(P, 11, 28, ['...11..', '..1....', '.11.11.', '1111111', '.11.11.', '..111..', '..1.1..', '...1...'], FG.birch, { z: 0.6 });
  P.slab(quad(9, 53, 9, 6), wood(OAK, 3), { z: 3, bev: 1.2, h: 1 }); glyph(P, 11, 50, ['.55..', '3455.', '.34..', '.34..'], FG.brass, { z: 4 }); P.tint((x, y) => (x > 11 && x < 16 && y > 58 ? -1.2 : 0));
  pull(P, 25, 38, 4, IRON); P.lock = { y: 41, R: IR }; grime(P, D, H, { up: 12, k: 1.4 }); });

leaf('chapel', (P, D, H) => { const W = wood(OAK, 1.8), W2 = wood(OAK, 2.4), L = (c) => arch(c, 40, 9, 32, 0.62);
  P.slab(quad(0, 0, D, H), W, { z: 0, bev: 1, h: 0.6, uv: (x, y) => [y, x] });
  for (const c of [8.5, 20.5]) { P.slab(arch(c, 42, 13, 37, 0.62), W2, { box: [c - 7, 4, c + 7, 42], z: 1.8, bev: 1.4, h: 1 }); }
  // the glass: a red one and a violet, their leads, a saint in neither (he had them taken out), only the colour left
  const G1 = E.glassR, G2 = E.glassV; [[8.5, G1, G2], [20.5, G2, G1]].forEach(([c, R, R2]) => P.glow(L(c), [c - 5, 7, c + 5, 40], R, (x, y) => { const d = abs(x + 0.5 - c) + abs(((y - 6) % 11) - 5.5); return (d < 3 ? 4 : 2) + (hash(floor((x + 20 - c) / 4), floor(y / 5), 7) > 0.6 ? 1 : 0) - (y > 34 ? 1 : 0); }, -0.6));
  P.ink(({ px }) => { for (const c of [8.5, 20.5]) for (let y = 7; y < 40; y++) for (let x = floor(c - 5); x < c + 5; x++) if (L(c)(x, y)) { const a = x + 0.5 - c, b = ((y - 6) % 11) - 5.5; if (abs(abs(a) + abs(b) - 3.5) < 0.5 || (y - 6) % 11 === 0) px(x, y, IR, 1); } });
  rail(P, 0, 42, D, 5, W2, 1.8); // pierced quatrefoils along the foot
  for (const x of [3, 16]) { P.slab(quad(x, 50, 11, 16), wood(OAK, 2.9), { z: 1.2, bev: 1.4, h: 0.6 }); P.carve((a, b) => [[0, -2.5], [0, 2.5], [2.5, 0], [-2.5, 0]].some(([i, j]) => hypot(a - x - 5 - i, b - 57.5 - j) < 2.1), 2.4, { t: 2.6 }); }
  strap(P, 44, 13, { end: 'fleur', w: 3, bh: 7 }); barrel(P, 8, 8); barrel(P, H - 7, 8); P.slab(quad(1, 6, 2, 5), IRON, { z: 2, bev: 1 }); P.slab(quad(2, H - 9, 6, 5), IRON, { z: 2, bev: 1 });
  pull(P, 25, 43, 3, IRON, { plate: false }); P.lock = { y: 45, R: IR }; grime(P, D, H, { up: 5 }); });

leaf('stacks', (P, D, H) => { const Lt = stuff(PH.blood, 1.9, 3, 'cloth', 3), W = wood(OAK, 1.7), br = FG.brass, b = (x, y) => { const u = (x - 4) / 11, v = (y - 5) / 13, a = u + v + 40, c = u - v + 40; return [a % 1, c % 1]; };
  stile(P, 0, 0, 4, H, W, 1); stile(P, D - 4, 0, 4, H, W, 1); rail(P, 0, 0, D, 4, W, 1); rail(P, 0, H - 7, D, 7, W, 1);
  // hide stuffed and buttoned down in lozenges
  P.field([4, 4, D - 4, H - 7], inRect(4, 4, D - 8, H - 11), (x, y) => { const [p, q] = b(x, y), e = min(p, 1 - p, q, 1 - q); return 0.2 + 2 * sqrt(min(1, e * 2.4)); }, Lt, { t: (x, y) => { const [p, q] = b(x, y); return min(p, 1 - p) < 0.055 || min(q, 1 - q) < 0.055 ? -1.5 : 0; } });
  P.ink(({ px }) => { for (let j = -8; j < 9; j++) for (let i = 0; i < 9; i++) { const u = (i + j) / 2, v = (i - j) / 2, x = round(4 + u * 11), y = round(5 + v * 13); if (x > 4 && x < D - 6 && y > 6 && y < H - 9) { px(x, y, br, 5); px(x + 1, y, br, 3); px(x, y + 1, br, 1); px(x + 1, y + 1, br, 1); } } });
  for (let y = 5; y < H - 8; y += 5) { nail(P, 1, y, br, { z: 2 }); nail(P, D - 3, y, br, { z: 2 }); } for (let x = 6; x < D - 6; x += 5) { nail(P, x, 1, br, { z: 2 }); nail(P, x, H - 5, br, { z: 2 }); }
  for (const y of [10, 60]) { P.slab(quad(2, y - 3, 7, 7), BRASS, { z: 2.4, bev: 1, h: 0.8 }); barrel(P, y, 9, BRASS); }
  // chained, like everything here that is worth reading
  chainOn(P, 2, 33, D - 3, 37, { sag: 5, z: 3.4 }); P.slab(quad(D - 10, 36, 10, 11), BRASS, { z: 4, bev: 1.2, h: 0.8 }); P.ink(({ px }) => { px(D - 5, 40, br, 0); px(D - 6, 40, br, 0); px(D - 5, 41, br, 0); px(D - 6, 41, br, 0); px(D - 5, 42, br, 0); px(D - 5, 43, br, 0); }); P.lock = { y: 41, R: br }; });

leaf('aqueduct', (P, D, H) => { const Pl = metal(PH.drowned, 2.5, { tex: 'iron' }), Pd = metal(PH.drowned, 2.1, { tex: 'iron' }), G = { ...Pl, over: [{ R: [PH.drowned[0], F.teal[1], F.teal[2], F.teal[3], F.teal[4], F.teal[5]], b: 2.2, cut: 0.74, up: 0.2, sc: 9 }] };
  P.slab(quad(0, 0, D, H), G, { z: 0, bev: 1.4, h: 1 });
  // ribs to hold the river back
  for (const x of [5, 14, 23]) P.slab(quad(x - 1.5, 3, 4, H - 6), Pd, { z: 2, bev: 1.2, h: 1 }); for (const y of [4, 25, 52, H - 8]) P.slab(quad(0, y, D, 5), Pl, { z: 2.4, bev: 1.2, h: 1 }); for (const y of [6, 27, 54, H - 6]) nails(P, [2, 9, 18, 26], [y - 1], PH.plate, { z: 3.6 });
  for (const y of [15, 60]) { P.slab(quad(1, y - 4, 7, 8), IRON, { z: 3, bev: 1.2, h: 1 }); barrel(P, y, 10); }
  // the wheel that draws its bolts: bronze, a rim, a hub and four straight spokes; what is left of the red it was painted
  const wx = 15, wy = 40, on = (x, y) => { const X = abs(x - wx), Y = abs(y - wy), d = hypot(X, Y); return (d < 9.6 && d > 7) || d < 3 || (d < 8 && (X < 1 || Y < 1)); }; P.field([wx - 10, wy - 10, wx + 11, wy + 11], on, 4.4, BRONZE, {});
  P.ink(({ px }) => { for (let y = wy - 10; y <= wy + 10; y++) for (let x = wx - 10; x <= wx + 10; x++) if (on(x, y)) { const d = hypot(x - wx, y - wy), l = x - wx - (y - wy), t = BZ.length - 1; if (d > 7) { if (vnoise(x / 2.6, y / 2.6, 17) > 0.7) px(x, y, PH.blood, l > 0 ? 2 : 1); else px(x, y, BZ, (l > 7 ? t : l > 0 ? t - 1 : l > -7 ? t - 2 : 1) - (d < 7.8 ? 1 : 0)); } else px(x, y, BZ, d < 1 ? 0 : d < 3 ? (l > 1 ? t : l < -1 ? 1 : t - 2) : t - 2); } }); P.lock = { y: 40, R: BZ };
  P.tint((x, y) => (vnoise(x / 1.5, 4, 11) > 0.62 && y > 30 ? -0.9 : 0) - (y > H - 12 ? 0.6 : 0)); });

leaf('ossuary', (P, D, H) => { const S = stone(B2.vellum, 3), Sd = stone(B2.vellum, 2), Bn = { ...metal(FD.boneOld, 3.3, { amp: 3 }), still: 1 };
  P.slab(quad(0, 0, D, H), S, { z: 0, bev: 1.8, h: 1.2 }); P.slab(quad(4, 5, D - 8, H - 11), Sd, { z: -1.4, bev: 0.6, h: 0 });
  // long bones laid as a border and a St Andrew's cross; a skull where they meet
  const bone = (x0, y0, x1, y1, w = 3) => { P.timber(x0, y0, x1, y1, w, Bn, { z: 0.6, sq: 0, wob: 0.3, rough: 0.05, t: x1 < x0 ? 0.7 : 0 }); const L = hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L; for (const [x, y] of [[x0, y0], [x1, y1]]) for (const s of [-1, 1]) P.slab(disc(x - uy * s * 1.5, y + ux * s * 1.5, 1.9), Bn, { box: [x - 4, y - 4, x + 4, y + 4], z: 1, bev: 1.4, h: 1 }); };
  bone(7, 9, 23, 26); bone(23, 9, 7, 26); bone(7, 46, 23, 63); bone(23, 46, 7, 63); bone(7, 30, 7, 42); bone(23, 30, 23, 42);
  glyph(P, 10, 30, ['..34444..', '.3444555.', '344455555', '344455555', '3300.3005', '320004005', '.330.0044', '..34044..', '..3.3.4..', '..3.3.4..'], FD.boneOld, { z: 3 }); P.ink(({ px }) => { for (const [x, y] of [[12, 34], [13, 34], [16, 34], [17, 34], [12, 35], [13, 35], [16, 35], [17, 35], [14, 37]]) px(x, y, FD.marrow, 1); });
  for (const y of [11, 60]) { P.slab(quad(1, y - 3, 6, 7), BRONZE, { z: 1.8, bev: 1, h: 0.8 }); barrel(P, y, 9, BRONZE); }
  pull(P, 26, 37, 3, BRONZE, { z: 3 }); P.lock = { y: 40, R: BZ }; grime(P, D, H, { up: 8 }); });

leaf('armoury', (P, D, H, o) => { const Sx = metal(FG.steel, 3, { amp: 3 }), Sd = metal(FG.steel, 2.4);
  P.slab(quad(0, 0, D, H), Sx, { z: 0, bev: 1.4, h: 1 }); for (const y of [23, 49]) P.slab(quad(0, y, D, 4), Sd, { z: 1.2, bev: 1, h: 0.8 });
  P.slab(quad(0, 0, D, 4), Sd, { z: 1.4, bev: 1, h: 0.8 }); P.slab(quad(0, H - 6, D, 6), Sd, { z: 1.4, bev: 1, h: 0.8 }); P.slab(quad(D - 4, 0, 4, H), Sd, { z: 1.6, bev: 1, h: 0.8 });
  // two halberds crossed behind a shield
  const Wd = wood(OAK, 2.6); P.timber(5, 62, 22, 9, 2.4, Wd, { z: 1.4, wob: 0, sq: 0 }); P.timber(24, 62, 7, 9, 2.4, Wd, { z: 1.4, wob: 0, sq: 0 });
  glyph(P, 19, 4, ['....5.', '...55.', '.4.5..', '455566', '445566', '.4556.', '..35..'], FG.steel, { z: 3 }); glyph(P, 4, 4, ['.5....', '.55...', '..5.5.', '344566', '334566', '.3455.', '..34..'], FG.steel, { z: 3 });
  P.slab([[6, 24], [23, 24], [23, 37], [20, 44], [14.5, 50], [9, 44], [6, 37]], metal(PH.blood, 2.4), { z: 3, bev: 2, h: 1.6 }); P.ink(({ px }) => { const S = [[6, 24], [23, 24], [23, 37], [20, 44], [14.5, 50], [9, 44], [6, 37]]; }); hisV(P, 14, 27, 15, GD.slice(1), { flip: o.flip });
  for (const y of [12, 58]) { P.slab(quad(1, y - 3, 6, 7), BLACK, { z: 2.2, bev: 1, h: 0.8 }); barrel(P, y, 9, BLACK); } nails(P, [3, 10, 18], [H - 4], FG.steel, { z: 2.6 }); nails(P, [12, 16], [1], FG.steel, { z: 2.6 }); pull(P, 26, 45, 3, BLACK, { plate: false, z: 4 }); P.lock = { y: 46, R: IR };
  P.ink(({ px }) => { for (const [x, y, n, s] of [[18, 55, 5, 1], [3, 39, 4, -1], [9, 20, 3, 1]]) for (let k = 0; k < n; k++) { px(x + k, y + k * s, FG.steel, 5); px(x + k, y + k * s + 1, FG.steel, 1); } }); }, true);

leaf('conservatory', (P, D, H) => { const V = [F.teal[0], E.verdigris[0], F.teal[2], E.verdigris[1], E.verdigris[2], F.teal[5], A.jade[4]], I = metal(V, 3.4, { amp: 3 }), GL = [B2.vessel[0], B2.vessel[1], B2.vessel[2], B2.vessel[3], B2.vessel[4], B2.vessel[5]];
  P.glow(inRect(3, 3, D - 6, H - 22), [3, 3, D - 4, H - 20], GL, (x, y) => { const p = floor((x - 3) / 8) * 3 + floor((y - 4) / 15), s = (x + y * 0.6 + p * 5) % 19; return s < 2.6 ? 4 : s < 4 ? 3 : 1 + (hash(p, 4) > 0.55 ? 1 : 0); }, -1);
  // a pane out, its splinters still in the leads
  const gone = (x, y) => x >= 12 && x < 18 && y >= 20 && y < 33 && !(y > 32 - max(0, 4 - (x - 12) * 1.6)) && !(y < 20 + max(0, (x - 13) * 1.1)); P.erase(gone, [12, 20, 18, 33]); P.ink(({ px }) => { for (let y = 20; y < 33; y++) for (let x = 12; x < 18; x++) if (!gone(x, y) && (gone(x, y + 1) || gone(x + 1, y) || gone(x - 1, y) || gone(x, y - 1))) px(x, y, GL, 5); });
  P.slab(quad(0, H - 20, D, 20), metal(V, 2.6), { z: 0, bev: 1, h: 0.6 }); stile(P, 0, 0, 4, H, I, 1.2); stile(P, D - 7, 0, 7, H, I, 1.2); rail(P, 0, 0, D, 4, I, 1.2); rail(P, 0, H - 22, D, 4, I, 1.6); rail(P, 0, H - 5, D, 5, I, 1.6);
  P.slab(quad(10, 3, 2, H - 24), I, { z: 1, bev: 0.7, h: 0.6 }); P.slab(quad(18, 3, 2, H - 24), I, { z: 1, bev: 0.7, h: 0.6 }); for (const y of [18, 33]) P.slab(quad(3, y, D - 6, 2), I, { z: 1, bev: 0.7, h: 0.6 });
  // scrolls in the foot
  for (const s of [0, 1]) { const c = s ? 20 : 9, on = (x, y) => { const d = hypot(x + 0.5 - c, y + 0.5 - 59.5); return (d < 5 && d > 3.4) || d < 1.4; }; P.field([c - 6, 53, c + 6, 66], on, 1.8, I, {}); }
  for (const y of [10, 48]) { P.slab(quad(2, y - 2, 4, 5), I, { z: 2.4, bev: 0.8 }); barrel(P, y, 8, metal(V, 4)); }
  pull(P, 26, 41, 2, BRASS, { z: 3.4, plate: quad(24, 37, 5, 10) }); P.lock = { y: 44, R: FG.brass };
  // ivy, up the hinge side and over the head
  const LF = FB.leaf, vine = [[2, H - 1], [4, 62], [2, 54], [6, 46], [3, 37], [7, 28], [4, 19], [9, 12], [8, 5], [16, 2], [22, 4]]; for (let k = 0; k < vine.length - 1; k++) P.timber(...vine[k], ...vine[k + 1], 1.6, stuff(FB.stem, 2, 2), { z: 2.6, wob: 0.6, sq: 0 });
  const lv = ['.45..', '34555', '23445', '.233.', '..2..'], l2 = ['.44.', '3455', '2344', '.23.']; for (const [x, y, k] of [[3, 60, 0], [0, 53, 1], [6, 47, 0], [0, 38, 1], [7, 29, 0], [2, 24, 1], [3, 17, 0], [9, 13, 1], [6, 5, 0], [13, 1, 0], [20, 3, 1], [24, 5, 1], [8, 38, 1]]) glyph(P, x, y, k ? l2 : lv, LF, { z: 3.4 }); });

leaf('mirrors', (P, D, H) => { const bole = [PH.blood[0], PH.blood[1], PH.blood[1], PH.blood[2], GD[2], GD[3]], G = { ...metal(GD.slice(0, -1), 1.9, { amp: 2.6 }), over: [{ R: bole, b: 2, cut: 0.8, up: 0, sc: 6 }] }, Gd = { ...metal(GD.slice(0, -1), 1.1, { amp: 2 }), over: [{ R: bole, b: 1.6, cut: 0.72, up: 0, sc: 7 }] }, GL = B3.mirror;
  P.slab(quad(0, 0, D, H), Gd, { z: 0, bev: 1.4, h: 1 });
  const O = (g) => { const a = arch(14.5, H - 18 - g, 20 - 2 * g, 45 - 2 * g, 0.5); return a; }; P.slab(O(-2), G, { box: [2, 5, 28, H - 15], z: 1.8, bev: 1.6, h: 1.2 });
  P.glow(O(1), [5, 8, 25, H - 19], GL, (x, y) => { const s = x * 0.8 + y; return s > 34 && s < 40 ? 5 : s > 42 && s < 44 ? 4 : s < 24 ? 3 : y > 46 ? 1 : 2; }, 0.2);
  // cracked, from the inside
  const cr = [[17, 30, 9, 13], [17, 30, 23, 17], [17, 30, 24, 36], [17, 30, 12, 50], [17, 30, 7, 34]]; for (const [a, b, c, d] of cr) thread(P, [[a, b], [c, d]], GL, 0); P.ink(({ px }) => { for (const [a, b, c, d] of cr) { const n = 12; for (let k = 2; k < n; k += 3) { const x = round(lerp(a, c, k / n)) + 1, y = round(lerp(b, d, k / n)); if (O(1)(x, y)) px(x, y, GL, 5); } } px(17, 30, GL, 6); px(18, 30, GL, 6); px(17, 31, GL, 6); });
  // the frame: gilt acanthus at the corners, a shell over, a swag under
  const ac = ['4.44...', '4345.4.', '.34545.', '4.3345.', '444334.', '.4.4.3.', '....3..']; glyph(P, 1, 1, ac, GD, { z: 2.6 }); glyph(P, D - 8, 1, flip(ac), GD, { z: 2.6 }); glyph(P, 10, 1, ['..4.5.4..', '.3435434.', '334354344', '.2334332.', '...343...'], GD, { z: 3 });
  glyph(P, 5, H - 14, ['44..............45..', '345..4454..4455.345.', '.34444334444334445..', '..333433333343334...', '.....23322233......', '.......2332.........'], GD, { z: 2.4 }); P.slab(quad(0, H - 5, D, 5), G, { z: 1.8, bev: 1, h: 0.8 });
  for (const y of [14, 58]) barrel(P, y, 8, GILT); P.slab(quad(2, 12, 2, 5), GILT, { z: 2 }); P.slab(quad(2, 56, 2, 5), GILT, { z: 2 }); pull(P, 26, 38, 3, GILT, { z: 3.6 }); P.lock = { y: 41, R: GD }; });

leaf('foundry', (P, D, H) => { const Pl = metal(IR, 2.3, { tex: 'iron' }), Ph = { ...Pl, over: [{ R: [IR[0], F.apron[1], F.apron[2], F.apron[3], F.apron[4], F.apron[5]], b: 1.9, cut: 0.8, up: 0.2, sc: 8 }] }, FL = [B3.heat[1], B3.heat[2], B3.heat[3], B3.molten[1], B3.molten[2], B3.molten[3], B3.molten[4]];
  P.slab(quad(0, 0, D, H), Ph, { z: 0, bev: 2, h: 1.6 });
  // the mouth: slits in a thick cast frame, the fire standing behind them
  P.slab(quad(4, 6, D - 8, 25), metal(IR, 2.7, { tex: 'iron' }), { z: 2.4, bev: 2, h: 1.6 }); for (const y of [10, 15, 20, 25]) P.glow(inRect(8, y, D - 16, 3), [8, y, D - 9, y + 2], FL, (x, yy) => 6 - (yy - y) - (y < 14 ? 4 : y > 24 ? 2 : 0) - (abs(x - 14.5) > 4.6 ? 1.6 : 0) - (hash(floor(x / 3), y, 5) > 0.7 ? 1 : 0), -0.5, { hot: 1 });
  P.ink(({ px }) => { for (const y of [13, 18, 23, 28]) for (let x = 8; x < D - 8; x++) px(x, y, FL, hash(x >> 1, y, 3) > 0.4 ? 1 : 0, 1); });
  // a bar across it on two staples, and the lower plate cast with a hammer and tongs
  P.slab(quad(0, 38, D, 6), metal(IR, 3), { z: 3.4, bev: 1.2, h: 1 }); P.slab(quad(7, 36, 4, 10), IRON, { z: 4.2, bev: 1.2, h: 1 }); P.slab(quad(19, 36, 4, 10), IRON, { z: 4.2, bev: 1.2, h: 1 }); P.lock = { y: 41, R: IR };
  P.timber(8, 66, 21, 51, 3, metal(IR, 3.9), { z: 2, sq: 0, wob: 0 }); P.timber(8, 51, 21, 66, 3, metal(IR, 3.9), { z: 2, sq: 0, wob: 0 }); P.slab([[18, 47], [25, 53], [22, 57], [15, 51]], metal(IR, 4.2), { z: 3, bev: 1.2, h: 1 }); P.slab(disc(7, 50, 2.6), metal(IR, 4.2), { box: [3, 46, 11, 54], z: 3, bev: 1.2 });
  nails(P, [1, 14, 26], [1], IR, { n: 3, z: 2.4 }); nails(P, [1, 26], [H - 5, 32], IR, { n: 3, z: 2.4 });
  for (const y of [14, 60]) { P.slab(quad(1, y - 5, 5, 10), IRON, { z: 3, bev: 1.2, h: 1 }); barrel(P, y, 11); } P.tint((x, y) => (y > 5 && y < 11 ? -0.9 : 0)); });

leaf('clock', (P, D, H) => { const br = FG.brass, B = metal(br, 2.7, { amp: 2.6 }), Bd = metal(br, 1.7), Bl = B3.blued;
  P.slab(quad(0, 0, D, H), Bd, { z: -1.6, bev: 0.5, h: 0 }); stile(P, 0, 0, 4, H, B, 1.2); stile(P, D - 4, 0, 4, H, B, 1.2); rail(P, 0, 0, D, 4, B, 1.2); rail(P, 0, H - 6, D, 6, B, 1.2); rail(P, 4, 29, D - 8, 3, B, 1);
  // the works, in the lower half: three wheels in mesh
  const gear = (cx, cy, r, n, a0, mt, z) => { const R = mt.R, on = (x, y) => { const X = x + 0.5 - cx, Y = y + 0.5 - cy, d = hypot(X, Y), a = atan2(Y, X) + a0, tooth = ((a / (2 * PI)) * n + 40) % 1 < 0.52; return d < r - (tooth ? 0 : 1.7) && (d > r - 3.8 || d < 2 || abs(sin(a * (r > 7 ? 2.5 : 2))) < 1.3 / max(1, d)); }; P.field([cx - r - 1, cy - r - 1, cx + r + 1, cy + r + 1], (x, y) => x >= 4 && x < D - 4 && y >= 32 && y < H - 6 && on(x, y), z, mt, { t: (x, y) => { const X = x + 0.5 - cx, Y = y + 0.5 - cy, d = hypot(X, Y); return (d > r - 2 ? (X - Y > 0 ? 1.1 : -0.6) : 0) + (d < 2 ? 1.5 : 0); } }); };
  gear(17.5, 55, 9.8, 14, 0, metal(br, 3.7), -0.4); gear(9.5, 40, 6.6, 10, 0.3, metal(FG.copper, 3.4), 0.4);
  // the dial over them, and the hands stopped at five to twelve
  P.slab(disc(14.5, 16.5, 11.4), B, { box: [2, 4, 27, 29], z: 1.8, bev: 1.6, h: 1.2 }); P.field([4, 6, 25, 27], disc(14.5, 16.5, 9), 3.2, stuff(B3.enamel, 2.2, 1), { t: (x, y) => (hypot(x - 14.5, y - 16.5) > 7.8 ? -0.8 : x + y < 24 ? -0.5 : 0) });
  P.ink(({ px }) => { for (let k = 0; k < 12; k++) { const a = (k * PI) / 6, x = 14 + 7.2 * sin(a), y = 16 - 7.2 * cos(a); px(round(x), round(y), Bl, 1); if (k % 3 === 0) px(round(14 + 6.2 * sin(a)), round(16 - 6.2 * cos(a)), Bl, 1); } for (let k = 1; k < 7; k++) { const x = round(14 - k * 0.55); px(x - 1, 16 - k, Bl, 1); px(x, 16 - k, Bl, 0); } for (let k = 0; k < 5; k++) { px(14, 16 - k, Bl, 0); px(15, 16 - k, Bl, 1); } px(14, 16, Bl, 3); px(15, 16, Bl, 2); px(14, 17, Bl, 1); px(15, 17, Bl, 1); });
  for (const y of [10, 46, 62]) barrel(P, y, 8, BRASS); nails(P, [1, 27], [1, H - 4], br, { z: 2.6 }); pull(P, 25, 36, 3, metal(Bl, 3), { z: 3.4, pm: BRASS }); P.lock = { y: 39, R: br }; });

leaf('observatory', (P, D, H) => { const N = PH.storm, S = metal(N, 1.7, { tex: 'cloth', amp: 2 }), Ag = metal(A.silver, 1.9, { amp: 2.6 }), ag = A.silver;
  P.slab(quad(0, 0, D, H), S, { z: 0, bev: 1, h: 0.4 }); stile(P, 0, 0, 3, H, Ag, 1.4); stile(P, D - 3, 0, 3, H, Ag, 1.4); rail(P, 0, 0, D, 3, Ag, 1.4); rail(P, 0, H - 5, D, 5, Ag, 1.4);
  // the armillary: two rings and an axis about a gilt globe, and the sky it was made to measure
  const R1 = (x, y) => abs(hypot(x - 14.5, y - 23.5) - 10) < 0.9, R2 = (x, y) => abs(hypot((x - 14.5) * cos(0.6) + (y - 23.5) * sin(0.6), (-(x - 14.5) * sin(0.6) + (y - 23.5) * cos(0.6)) * 2.6) - 9.6) < 1.2;
  P.field([3, 12, 27, 36], (x, y) => R1(x, y) || R2(x, y), 1.8, stuff(ag, 2, 0), {}); P.ink(({ px }) => { for (let y = 12; y < 36; y++) for (let x = 3; x < 27; x++) { const l = x - 14.5 - (y - 23.5); if (R2(x, y)) px(x, y, ag, l > 3 ? 3 : 2); if (R1(x, y)) px(x, y, ag, l > 6 ? 4 : l < -8 ? 1 : 2 + (l > 0 ? 1 : 0)); } });
  P.slab(quad(14, 11, 1, 25), stuff(ag, 3, 0), { z: 1.8, bev: 0.5 }); P.slab(disc(14.5, 23.5, 3.4), metal(GD, 2.2), { box: [10, 19, 19, 28], z: 3, bev: 2, h: 1.4 });
  const st = (x, y, big) => P.ink(({ px }) => { px(x, y, ag, big ? 4 : 3); if (big) { px(x - 1, y, ag, 2); px(x + 1, y, ag, 2); px(x, y - 1, ag, 2); px(x, y + 1, ag, 2); } else px(x + 1, y, ag, 1); }); for (const [x, y, b] of [[7, 7, 1], [21, 9, 0], [14, 6, 0], [6, 42, 0], [11, 47, 1], [19, 51, 0], [22, 60, 1], [9, 60, 0], [15, 57, 0], [24, 41, 0]]) st(x, y, b);
  thread(P, [[11, 47], [19, 51], [22, 60]], N, 4); thread(P, [[11, 47], [9, 60]], N, 4); P.ink(({ px }) => { for (const [x, y] of [[11, 47], [19, 51], [22, 60], [9, 60]]) px(x, y, ag, 4); });
  rail(P, 3, 37, D - 6, 2, Ag, 1.2); for (const y of [9, 60]) { P.slab(quad(1, y - 2, 5, 5), Ag, { z: 2, bev: 0.8 }); barrel(P, y, 8, STEEL); } glyph(P, 23, 40, ['.44.', '4..4', '3...', '3..3', '.23.'], ag, { z: 3 }); P.lock = { y: 42, R: ag }; P.seam = 1; });

leaf('ramparts', (P, D, H) => { const W = wood(PH.ash, 2.6, { rim: 4 }), W2 = wood(PH.ash, 2.2);   // oak the weather has turned grey
  boards(P, 0, 0, H, [6, 8, 8, 8], W, { seed: 61, vary: 1.3, foot: [0, 2, 0, 1] });
  for (const y of [6, 34, 60]) rail(P, 0, y, D, 6, W2, 1.5);
  // the slit, and its shutter pushed aside
  P.slab(quad(11, 13, 8, 19), IRON, { z: 1.8, bev: 1.2, h: 0.8 }); P.erase(inRect(14, 15, 2, 15), [14, 15, 16, 30]); P.erase(inRect(12, 21, 6, 2), [12, 21, 18, 23]);
  strap(P, 9, 25, { end: 'claw', w: 4 }); strap(P, 63, 25, { end: 'claw', w: 4 }); barrel(P, 37, 8); nails(P, [8, 14, 22], [36], IR, { z: 3 });
  // two arrows that did not come through: the wood sprung up round the head, the feathers still on them
  for (const [x, y] of [[17, 32], [6, 57]]) { const sh = [[0, 0], [1, -1], [2, -2], [3, -3], [4, -4], [5, -4], [6, -5], [7, -6], [8, -7]], fl = [[4, -5], [5, -5], [6, -6], [7, -7], [8, -8]], fr = [[5, -3], [6, -4], [7, -5], [8, -6], [9, -6]], on = [...sh, ...fl, ...fr];
    P.field([x, y - 8, x + 10, y + 1], (a, b) => on.some(([u, v]) => a === x + u && b === y + v), 3.4, stuff(OAK, 3, 0), {}); P.ink(({ px }) => { for (const [a, b, i] of [[-1, 0, 0], [0, 1, 0], [-1, 1, 0], [-2, 1, 4], [-2, 0, 4], [0, 2, 4], [1, 2, 3], [-3, 2, 3]]) px(x + a, y + b, PH.ash, i); for (const [a, b] of sh) px(x + a, y + b, OAK, a > 3 ? 1 : 4); for (const [a, b] of fl) px(x + a, y + b, PH.bone, 4); for (const [a, b] of fr) px(x + a, y + b, PH.bone, 3); }); }
  pull(P, 25, 43, 4, IRON); P.lock = { y: 45, R: IR }; grime(P, D, H, { up: 9, k: 1.3 }); P.tint((x, y) => (y > 40 && y < 58 && vnoise(x / 1.6, 3, 3) > 0.6 ? -0.7 : 0)); });

leaf('oubliette', (P, D, H) => { const RU = [IR[0], F.apron[0], F.apron[1], F.apron[2], F.apron[3], F.apron[4]], I = { ...metal(IR, 2.2, { tex: 'iron' }), over: [{ R: RU, b: 2.4, cut: 0.6, up: 0.3, sc: 8 }] };
  P.slab(quad(0, 0, D, H), I, { z: 0, bev: 1.6, h: 1.2 }); for (const y of [0, 32, H - 7]) P.slab(quad(0, y, D, 6), I, { z: 1.8, bev: 1.2, h: 0.8 }); for (const y of [2, 34, H - 5]) nails(P, [4, 11, 18, 25], [y], IR, { z: 3 });
  // the judas: three bars and a shutter
  P.slab(quad(7, 10, 16, 12), IRON, { z: 2, bev: 1.2, h: 1 }); P.erase(inRect(9, 12, 12, 8), [9, 12, 21, 20]); for (const x of [11, 14, 17]) P.slab(quad(x, 11, 2, 10), metal(IR, 3.2), { z: 1.2, bev: 0.8, h: 0.6 });
  // the count of somebody's days
  P.ink(({ px }) => { const tally = (x, y, n) => { for (let k = 0; k < min(4, n); k++) for (let j = 0; j < 5; j++) { px(x + k * 2, y + j, IR, 5); px(x + k * 2 + 1, y + j, IR, 0); } if (n > 4) for (let j = 0; j < 9; j++) px(x - 1 + j, y + 4 - round(j / 2.2), IR, 5); }; tally(6, 24, 5); tally(17, 25, 3); });
  // the food hatch, on hinges of its own, and what has been spilt from it
  P.slab(quad(6, 47, 17, 13), metal(IR, 2.8, { tex: 'iron' }), { z: 2, bev: 1.4, h: 1 }); P.slab(quad(9, 58, 3, 3), IRON, { z: 3 }); P.slab(quad(17, 58, 3, 3), IRON, { z: 3 }); P.slab(quad(12, 49, 5, 3), metal(IR, 3.4), { z: 3.4, bev: 1 }); P.tint((x, y) => (y > 60 && x > 7 && x < 20 && vnoise(x / 1.4, 1, 5) > 0.45 ? -1.2 : 0));
  // three bolts: they were taking no chances
  for (const y of [28, 42, 63]) { P.slab(quad(D - 11, y, 11, 3), metal(IR, 3.4), { z: 3.2, bev: 1, h: 0.6 }); P.slab(quad(D - 8, y - 1, 2, 5), IRON, { z: 4 }); } P.lock = { y: 43, R: IR };
  for (const y of [15, 54]) { P.slab(quad(1, y - 4, 5, 8), IRON, { z: 2.6, bev: 1 }); barrel(P, y, 10); } });

leaf('keep', (P, D, H, o) => { const L = stuff(PH.black, 2, 3, 'cloth', 4), L2 = stuff(PH.black, 2.7, 3, 'none', 5), g = GD;
  P.slab(quad(0, 0, D, H), L, { z: 0, bev: 1, h: 0.6 }); stile(P, 0, 0, 4, H, L2, 1.4); stile(P, D - 4, 0, 4, H, L2, 1.4); rail(P, 0, 0, D, 4, L2, 1.4); rail(P, 0, H - 7, D, 7, L2, 1.4);
  // gilt mouldings round two red panels
  const gp = (x, y, w, h) => { P.slab(quad(x, y, w, h), GILT, { z: 1.6, bev: 0.8, h: 0.6 }); P.slab(quad(x + 1, y + 1, w - 2, h - 2), stuff(PH.blood, 1.6, 2.4, 'cloth'), { z: 2.4, bev: 1, h: 0.2 }); }; gp(5, 5, 20, 16); gp(5, 50, 20, 14);
  // a crown, over; a damask lily, under; his seal between
  glyph(P, 9, 8, ['.4...5...4.', '.3.4.5.4.4.', '43.34444.44', '43433533434', '33334444344', '.333333333.', '.244444443.', '.222222222.'], g, { z: 3 }); glyph(P, 11, 52, ['...5...', '..454..', '4.343.4', '34.4.43', '.34443.', '..343..', '.44344.', '..2.2..'], g, { z: 3 });
  hisSeal(P, 14, 35, 10, GD, { flip: o.flip, field: PH.blood, z: 2.6 }); for (const [x, y] of [[4, 24], [23, 24], [4, 45], [23, 45]]) glyph(P, x, y, ['.4.', '454', '.3.'], g, { z: 1.8 });
  for (const y of [12, 58]) { strap(P, y, 9, { end: 'fleur', w: 3, mt: GILT, bh: 9, n0: 40 }); } pull(P, 26, 37, 3, GILT, { z: 4, plate: false }); P.lock = { y: 39, R: GD }; }, true);

leaf('spire', (P, D, H, o) => { const Ob = stuff(B4.obsidian, 2.4, 4.4, 'none', 6), VF = B4.violetFire;
  // black glass, broken in planes as it breaks; each looks its own way
  P.slab(quad(0, 0, D, H), stuff(B4.obsidian, 1.6, 2), { z: -1, bev: 0.5, h: 0 }); const pl = [[[0, 0], [16, 0], [11, 19], [0, 26]], [[16, 0], [30, 0], [30, 15], [11, 19]], [[0, 26], [11, 19], [14, 34], [0, 48]], [[30, 15], [30, 40], [14, 34], [11, 19]], [[0, 48], [14, 34], [18, 55], [0, 60]], [[14, 34], [30, 40], [30, 58], [18, 55]], [[0, 60], [18, 55], [13, 72], [0, 72]], [[18, 55], [30, 58], [30, 72], [13, 72]]];
  pl.forEach((p, i) => { const a = hash(i, 5) * 6.3; P.slab(p, Ob, { z: 0.4 + hash(i, 2) * 1, bev: 1.2, h: 0.8, t: (hash(i, 8) - 0.5) * 2.6 + cos(a) * 0.4 }); });
  // the seam it was mended by, alight
  const seam = [[16, 0], [11, 19], [14, 34], [18, 55], [13, 71]]; P.ink(({ px }) => { for (let k = 0; k < seam.length - 1; k++) { const [a, b] = seam[k], [c, d] = seam[k + 1]; for (let y = b; y <= d; y++) { const x = round(lerp(a, c, (y - b) / (d - b))); if (P.z(x, y) > 1.9) continue; px(x, y, VF, y > 20 && y < 56 ? 4 : 3, 1); px(x + 1, y, VF, 2, 1); px(x - 1, y, VF, 1, 1); } } for (const s of [[[14, 34], [22, 37]], [[11, 19], [5, 23]], [[18, 55], [25, 57]]]) for (let k = 1; k < 8; k++) if (P.z(round(lerp(s[0][0], s[1][0], k / 8)), round(lerp(s[0][1], s[1][1], k / 8))) < 1.9) px(round(lerp(s[0][0], s[1][0], k / 8)), round(lerp(s[0][1], s[1][1], k / 8)), VF, 2, 1); });
  // where the planes meet the glass is chipped: a scoop out of the arris here and there, its edge bright
  P.ink(({ px }) => { const O = B4.obsidian, t = O.length - 1; pl.forEach((p, i) => p.forEach(([a, b], n) => { const [c, d] = p[(n + 1) % p.length], q = round(hypot(c - a, d - b)); for (let m = 2; m < q - 1; m++) { const x = round(lerp(a, c, m / q)), y = round(lerp(b, d, m / q)), v = hash(floor(m / 3), i, n); if (x < 1 || y < 1 || x > D - 2 || y > H - 2 || P.z(x, y) > 1.9) continue; if (v > 0.62) { px(x, y, O, t); if (v > 0.8) { px(x + 1, y + 1, O, t - 1); px(x, y + 1, O, 0); } } } })); for (const [x, y, n] of [[21, 5, 6], [4, 31, 5], [22, 62, 5]]) for (let m = 0; m < n; m++) px(x + m, y + (m >> 1), O, m === 0 || m === n - 1 ? t - 1 : t); });
  // the lozenge that holds it together, whole, his V within it
  const Lz = (g) => [[15, 17 + g * 1.7], [27 - g, 37], [15, 57 - g * 1.7], [3 + g, 37]], Gt = metal(GD, 1.9); P.slab(Lz(0), Gt, { z: 2.4, bev: 1.3, h: 1.2 }); P.slab(Lz(2.4), stuff(B4.obsidian, 1.2, 1.4), { z: 4.2, bev: 0.6, h: 0 }); hisV(P, 14, 31, 11, GD.slice(1), { flip: o.flip });
  for (const y of [9, 62]) { P.slab(quad(1, y - 3, 6, 7), metal(GD, 1.4), { z: 2, bev: 1, h: 0.8 }); barrel(P, y, 9, metal(GD.slice(0, -1), 2)); } glyph(P, 27, 33, ['.4', '.4', '.3', '44', '33', '.3', '.3', '.2'], GD, { z: 4.6 }); P.lock = { y: 38, R: GD }; }, true);

// ---------------------------------------------------------------- the city
leaf('barbican', (P, D, H, o) => { const W = wood(OAK, 1.9), I = metal(IR, 2.5, { tex: 'iron' });
  // two thicknesses of oak laid across each other on the slant, a stud at every crossing
  P.field([0, 0, D, H], () => true, (x, y) => ((x + y) % 10 < 1 ? -1 : 0), W, { uv: (x, y) => [y - x, x + y], t: (x, y) => ((x + y) % 10 < 1 ? -1.6 : (x + y) % 10 < 2 ? 0.6 : (hash(floor((x + y) / 10), 7) - 0.5) * 1.1) });
  P.ink(({ px }) => { for (let y = 5; y < H - 8; y++) for (let x = 4; x < D - 4; x++) if ((x - y + 200) % 10 === 0 && P.z(x, y) < 0.5) px(x, y, OAK, 1); });
  P.slab(quad(0, 0, D, 4), I, { z: 1.6, bev: 1.2, h: 1 }); P.slab(quad(0, H - 7, D, 7), I, { z: 1.6, bev: 1.2, h: 1 }); P.slab(quad(0, 0, 3, H), I, { z: 1.4, bev: 1, h: 0.8 }); P.slab(quad(D - 4, 0, 4, H), I, { z: 1.6, bev: 1, h: 0.8 });
  for (let j = 0; j < 14; j++) for (let i = 0; i < 6; i++) { const x = i * 10 + (j % 2) * 5 - 1, y = 5 + j * 5; if (x > 3 && x < D - 6 && y > 5 && y < H - 11 && (y < 26 || y > 47)) nail(P, x, y, IR, { n: 3, z: 2.2 }); }
  // the bar, dropped in its brackets, and his seal in iron over it
  P.slab(quad(1, 32, D - 1, 8), wood(OAK, 2.7), { z: 2.6, bev: 1.6, h: 1.2, uv: (x, y) => [x, y] }); for (const x of [4, 21]) P.slab(quad(x, 30, 4, 12), I, { z: 4, bev: 1.2, h: 0.8 }); hisSeal(P, 14, 18, 7, IR, { flip: o.flip, z: 2.6 });
  for (const y of [11, 58]) { P.slab(quad(1, y - 4, 8, 8), I, { z: 2.4, bev: 1.2, h: 0.8 }); barrel(P, y, 10); } pull(P, 25, 46, 3, IRON, { plate: false, z: 3.6 }); P.lock = { y: 48, R: IR }; grime(P, D, H, { up: 8 }); }, true);

leaf('approach', (P, D, H, o) => { const S = stone(ST, 2.9), S2 = stone(ST, 3.5), Sd = stone(ST, 1.9);
  P.slab(quad(0, 0, D, H), S, { z: 0, bev: 1.8, h: 1.4 });
  // a sunk field with a pointed head, a sword standing in it, its hilt his V
  P.slab(arch(14.5, H - 9, 21, H - 14, 0.6), Sd, { z: -1, bev: 0.6, h: 0, box: [3, 3, 27, H - 8] }); P.field([3, 3, 27, H - 8], (x, y) => { const G = arch(14.5, H - 9, 21, H - 14, 0.6), g = arch(14.5, H - 10, 18, H - 17, 0.6); return G(x, y) && !g(x, y); }, 0.6, S2, {});
  P.slab([[13, 36], [17, 36], [17, H - 17], [15, H - 12], [13, H - 17]], S2, { z: 0.8, bev: 1.8, h: 1.4 }); P.slab(quad(8, 33, 14, 4), S2, { z: 1.4, bev: 1.4, h: 1 });
  P.ink(({ img, dx, dy, dim }) => { const T = new Img(48, 48), q = veeRelief(T, dim(ST)); for (let y = 0; y < 48; y++) for (let x = 0; x < 48; x++) { const c = T.get(x, y); if (c >>> 24) img.px((o.flip ? 14 + 23 - x : 14 + x - 24) + dx, 10 - 4 + y + dy, c); } });
  // lichen in the lee of it, and a corner gone
  const LI = [ST[1], PH.grave[3], PH.grave[4], PH.grave[5]]; for (const [x, y, g] of [[4, 55, ['.22..', '2332.', '.233.', '..2..']], [22, 7, ['.33.', '2333', '.22.']], [21, 60, ['.232.', '23332', '.222.']], [4, 20, ['.2.', '232', '.2.']]]) P.ink(({ px }) => g.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') px(x + i, y + j, LI, +c); }))); P.erase((x, y) => x - y * 0.8 > D - 3.5 && y < 5, [22, 0, D, 6]);
  for (const y of [13, 59]) { P.slab(quad(1, y - 4, 5, 8), IRON, { z: 1.8, bev: 1.2, h: 1 }); barrel(P, y, 10); } pull(P, 26, 38, 3, IRON, { z: 3 }); P.lock = { y: 41, R: IR }; }, true);
const veeRelief = (T, R) => { const at = veeAt(23, 24, 4), g = (i, j) => at(at.x0 + i, 4 + j); for (let j = -1; j <= at.h; j++) for (let i = -1; i <= at.w; i++) { const m = g(i, j), X = at.x0 + i, Y = 4 + j; if (m) T.px(X, Y, R[!g(i + 1, j) || !g(i, j - 1) ? 6 : m === '-' ? 3 : 4]); else if (g(i + 1, j) || g(i, j - 1) || g(i + 1, j - 1)) T.px(X, Y, R[1]); } };

leaf('chainmarket', (P, D, H) => { const W = wood(FG.birch, 1.9), G = [FG.birch[0], ...PH.ochre.slice(1)], Pt = { R: PH.ochre, b: 2.5, amp: 2, tex: 'wood' };
  boards(P, 0, 0, H, [8, 7, 8, 7], Pt, { seed: 71, vary: 0.7 });
  // the paint is letting go of the boards: where it has, the old wood; the flakes stand off
  const gone = (x, y) => vnoise(x / 4.2, y / 7, 77) * 0.75 + (y > H - 22 ? (y - H + 22) * 0.022 : 0) + (x > 22 && y > 30 && y < 50 ? 0.12 : 0) > 0.52; P.field([0, 0, D, H], (x, y) => gone(x, y), (x, y) => max(-0.6, P.z(x, y) + 0.01), W, { uv: (x, y) => [y, x], t: (x, y) => (!gone(x, y - 1) || !gone(x + 1, y) ? -1.1 : 0) + ([8, 15, 23].includes(x) ? -1.5 : 0) });
  // the sign of the house, stencilled: three links
  P.ink(({ px }) => { for (const [cx, cy] of [[9, 20], [15, 20], [21, 20]]) for (let y = cy - 4; y <= cy + 4; y++) for (let x = cx - 5; x <= cx + 5; x++) { const d = hypot((x - cx) / 1.3, y - cy); if (d < 3.4 && d > 1.9 && !gone(x, y)) px(x, y, PH.ochre, 0); } });
  P.timber(0, 9, D, 9, 6, W, { z: 1.4, sq: 1, wob: 0.4 }); P.timber(0, 62, D, 62, 6, W, { z: 1.4, sq: 1, wob: 0.4 }); strap(P, 9, 20, { end: 'round', w: 3, bh: 7, z: 3 }); strap(P, 62, 20, { end: 'round', w: 3, bh: 7, z: 3 });
  // two turns of chain and the biggest lock in the market
  chainOn(P, 1, 31, D - 3, 41, { z: 3 }); chainOn(P, 1, 48, D - 3, 38, { z: 3.4 }); P.slab([[17, 38], [28, 38], [28, 48], [26, 50], [19, 50], [17, 48]], metal(IR, 3), { z: 4, bev: 1.4, h: 0.8 }); glyph(P, 18, 31, ['..4455..', '.44..45.', '.4....5.', '34....45', '34....45', '34....45', '34....45'], IR, { z: 4 }); P.ink(({ px }) => { const b = IR; for (const [x, y] of [[22, 42], [23, 42], [22, 43], [23, 43], [22, 44], [22, 45], [23, 44], [23, 45]]) px(x, y, b, 0); px(19, 40, b, 5); px(20, 40, b, 5); }); P.lock = { y: 43, R: IR }; grime(P, D, H, { up: 8 }); });

leaf('cinder', (P, D, H) => { const mk = (b, c) => ({ ...metal(PH.char, b, { tex: 'iron', rim: 5 }), over: [{ R: [PH.char[0], F.apron[1], F.apron[2], F.apron[3], F.apron[4], F.apron[5]], b: 2.4, cut: c, up: 0.2, sc: 7 }] });
  P.slab(quad(0, 0, D, H), mk(2.2, 0.8), { z: -1, bev: 0.6, h: 0 });
  // plates cut from whatever burnt last, laid over each other and never square
  const pl = [[[0, 0], [17, 0], [16, 27], [0, 25]], [[14, 0], [30, 0], [30, 20], [15, 18]], [[0, 22], [13, 24], [12, 50], [0, 52]], [[11, 17], [30, 19], [30, 46], [12, 44]], [[0, 48], [19, 45], [20, 72], [0, 72]], [[17, 43], [30, 42], [30, 72], [18, 72]]]; pl.forEach((p, i) => { P.slab(p, mk([2.4, 3.4, 3.2, 2.5, 2.7, 3.5][i], 0.84), { z: [0.2, 1.2, 1.4, 0, 0.4, 1.6][i], bev: 1.2, h: 0.8 }); });
  const Z = [[2, 2], [13, 4], [2, 21], [18, 2], [26, 3], [26, 14], [2, 45], [26, 23], [2, 52], [2, 67], [16, 67], [26, 47], [26, 67]]; for (const [x, y] of Z) nail(P, x, y, IR, { z: 2.4 });
  // split from the seam at the hinge down to the foot, and still too hot to touch: widest in the middle, scorched along both lips
  P.ink(({ px }) => { const HT = B3.heat, C = [[27, 20], [24, 26], [25, 29], [19, 37], [21, 41], [14, 47], [15, 51], [11, 56]]; let len = 0; const at = []; for (let k = 0; k < C.length - 1; k++) { const [a, b] = C[k], [c, d] = C[k + 1]; for (let y = b; y < d; y++) at.push([round(lerp(a, c, (y - b) / (d - b))), y]); } len = at.length;
    at.forEach(([x, y], n) => { if (P.z(x, y) > 2.6) return; const m = min(n, len - n) / (len / 2), w = m > 0.6 ? 1 : 0; px(x - 1, y, PH.char, 0); px(x + 1 + w, y, PH.char, 0); if (m > 0.25) px(x - 2, y, PH.char, 1); if (w) px(x + 1, y, HT, 2, 1); px(x, y, HT, m > 0.7 ? 4 : m > 0.4 ? 3 : m > 0.18 ? 2 : 1, 1); }); });
  // a bar that drops into a keeper, turning on a pin at the hinge side
  const Ir = metal(IR, 2.6, { tex: 'iron' }); P.slab([[6, 33], [28, 33], [28, 37], [6, 37]], Ir, { z: 3, bev: 1.2, h: 0.8 }); P.slab(disc(7.5, 35, 3.6), IRON, { box: [3, 31, 12, 39], z: 3.6, bev: 1.4, h: 0.8 }); nail(P, 7, 34, IR, { z: 4.6 }); P.slab(quad(23, 29, 3, 13), IRON, { z: 4.4, bev: 1.2, h: 0.4 }); nails(P, [23], [30, 39], IR, { z: 5 }); P.lock = { y: 36, R: IR };
  strap(P, 11, 14, { end: 'blunt', w: 5 }); strap(P, 60, 14, { end: 'blunt', w: 5 }); });

leaf('rookeries', (P, D, H, o) => { const A1 = wood(OAK, 2.6), B = wood(PH.ash, 2.9), C = wood(FG.birch, 2.7), T = { ...wood(F.teal, 2.1), over: [{ R: OAK, b: 2, cut: 0.62, up: 0, sc: 5 }] };
  P.glow(inRect(0, 2, D, H - 3), [0, 2, D - 1, H - 2], ST, () => 0, -2);
  // a shutter, half of a bed, a floorboard and a coffin lid, more or less upright
  P.timber(4, H, 3, 0, 8, A1, { z: 0, sq: 1, wob: 0.8 }); P.timber(11, H, 11.5, 1, 7, B, { z: 0.4, sq: 1, wob: 0.8 }); P.timber(18.5, H - 2, 18, 0, 7, T, { z: 0, sq: 1, wob: 0.6 }); P.timber(26, H, 26.5, 2, 8, C, { z: 0.3, sq: 1, wob: 0.8 });
  // battens, one from a barrel; a patch over the hole the cat used
  P.timber(0, 12, D, 10, 6, B, { z: 1.8, sq: 1, wob: 0.8 }); P.timber(0, 59, D, 62, 6, A1, { z: 1.8, sq: 1, wob: 0.8 }); P.slab([[9, 45], [22, 43], [23, 54], [10, 55]], wood(OAK, 3.4), { z: 3.4, bev: 1.2, h: 0.6, uv: (x, y) => [x, y] }); nails(P, [11, 20], [47], IR, { z: 4.6 }); nails(P, [12, 20], [51], IR, { z: 4.6 }); nails(P, [3, 11, 18, 25], [10, 60], IR, { z: 3.4 });
  // a tin sign, somebody else's
  P.slab([[6, 21], [8, 18], [10, 20], [13, 17], [16, 20], [19, 18], [21, 20], [24, 18], [25, 30], [7, 32]], metal(PH.grey, 3.4), { z: 3.2, bev: 1, h: 0.6 }); P.ink(({ px }) => { for (const [x, y] of [[8, 18], [9, 19], [13, 17], [14, 18], [15, 19], [19, 18], [20, 19], [24, 18]]) px(x, y, PH.grey, PH.grey.length - 1); for (const x of [10, 12, 17, 22]) px(x, 20, PH.grey, 1); }); P.ink(({ px }) => { const q = ['111.1.1.111', '1.1.1.1..1.', '1.1.1.1..1.', '1.1.1.1..1.', '111.111..1.']; q.forEach((r, j) => [...r].forEach((c, i) => { if (c === '1') px(o.flip ? 20 - i : 10 + i, 22 + j, PH.grey, 0); })); });   // (OUT; what it said before that has been torn off)
  // hinges off a chest, and leather where there was no third
  for (const y of [11, 60]) strap(P, y, 13, { end: 'round', w: 3, bh: 7, z: 3 }); P.slab(quad(0, 34, 7, 6), stuff(F.apron, 2.6, 3), { z: 2, bev: 1 }); barrel(P, 37, 7, metal(F.apron, 3), 2.6);
  // a rope to pull it by, knotted
  ropeEnd(P, 25, 32, 21, 3.2); P.lock = { y: 45, R: IR }; }, true);

leaf('barracks', (P, D, H, o) => { const Rd = { R: PH.blood, b: 2.1, amp: 2, tex: 'wood' }, Bk = { R: PH.black, b: 2.4, amp: 2.4, tex: 'wood' }, I = metal(PH.plate, 2.5, { tex: 'iron' });
  // halved black and red, as his companies are
  P.slab(quad(0, 0, D, H), Bk, { z: 0, bev: 1, h: 0.6, uv: (x, y) => [y, x] }); P.field([0, 0, D, H], (x, y) => x * 1.7 + y > 58, 0.8, Rd, { uv: (x, y) => [y, x], t: (x, y) => (x * 1.7 + y < 60 ? 0.8 : 0) + ([7, 15, 22].includes(x) ? -1.5 : 0) }); P.tint((x, y) => ([7, 15, 22].includes(x) && x * 1.7 + y <= 58 ? -1.4 : 0));
  stile(P, 0, 0, 4, H, I, 1.4); stile(P, D - 4, 0, 4, H, I, 1.4); rail(P, 0, 0, D, 4, I, 1.6); rail(P, 0, H - 9, D, 9, I, 1.6); rail(P, 0, 45, D, 5, I, 1.8); nails(P, [1, 9, 18, 27], [1, 46, H - 6], PH.plate, { z: 3.2 });
  P.slab([[7, 9], [23, 9], [23, 22], [20, 29], [15, 34], [10, 29], [7, 22]], I, { z: 2, bev: 1.6, h: 1 }); P.slab([[8.6, 10.6], [21.4, 10.6], [21.4, 22], [18.8, 28], [15, 32], [11.2, 28], [8.6, 22]], stuff(PH.black, 2, 2), { z: 3.2, bev: 1, h: 0.2 }); hisV(P, 14, 13, 15, GD.slice(1), { flip: o.flip });
  // the company's number, stencilled, and the boots' work at the foot of it
  P.ink(({ px }) => { const g = ['1.1.111.111', '1.1..1...1.', '1.1..1...1.', '.1...1...1.', '.1..111.111'], w = 11; g.forEach((r, j) => [...r].forEach((c, i) => { if (c === '1') px(o.flip ? 20 - i : 10 + i, 54 + j, PH.bone, 4); })); for (const [x, y, n] of [[6, H - 7, 4], [13, H - 4, 5], [20, H - 7, 3]]) for (let k = 0; k < n; k++) px(x + k, y + (k >> 1), PH.plate, 1); });
  for (const y of [12, 60]) { P.slab(quad(1, y - 4, 7, 8), I, { z: 2.8, bev: 1.2 }); barrel(P, y, 10, metal(PH.plate, 3)); } pull(P, 25, 39, 3, I, { z: 3.6 }); P.lock = { y: 41, R: PH.plate }; grime(P, D, H, { up: 6 }); }, true);

leaf('boneyards', (P, D, H) => { const S = stone(PH.ash, 3), S2 = stone(PH.ash, 3.7), MS = [PH.ash[0], PH.grave[2], PH.grave[3], PH.grave[4], PH.grave[5]], Sm = { ...S, over: [{ R: MS, b: 2.2, cut: 0.78, up: 0.5, sc: 9 }] };
  P.slab(quad(0, 0, D, H), Sm, { z: 0, bev: 2, h: 1.4 }); P.field([2, 2, D - 2, H - 2], (x, y) => { const m = min(x, D - 1 - x, y, H - 1 - y); return m === 3; }, 0.6, stone(PH.ash, 1.8), {});
  // the sleeper, cut in low relief in a niche: a lady, a veil about her head, her hands together, a pillow for her feet
  const nd = stone(PH.ash, 1.3), lit = stone(PH.ash, 4.4); P.slab(arch(15, 66, 20, 60, 0.6), nd, { box: [4, 5, 26, 66], z: -0.6, bev: 0.8, h: 0 });
  P.slab([[11, 24], [19, 24], [22, 29], [21, 58], [9, 58], [8, 29]], S2, { z: 0.8, bev: 2.6, h: 2 }); P.slab(disc(15, 17, 6.2), S, { box: [8, 10, 22, 24], z: 1, bev: 2, h: 0.8 }); P.slab((x, y) => ((x + 0.5 - 15) / 3.8) ** 2 + ((y + 0.5 - 17.5) / 4.8) ** 2 < 1, lit, { box: [10, 12, 20, 23], z: 2.4, bev: 1.8, h: 1.4 });
  P.slab([[9, 26], [21, 26], [22, 31], [18, 34], [12, 34], [8, 31]], lit, { z: 1.4, bev: 2, h: 1.6 }); P.slab([[13.4, 30], [16.6, 30], [17, 38], [15, 41], [13, 38]], lit, { z: 3.4, bev: 1.2, h: 1 }); P.slab([[13, 20], [17, 20], [18, 27], [12, 27]], lit, { z: 1.8, bev: 1, h: 0.6 }); P.slab([[9, 58], [21, 58], [23, 65], [7, 65]], S2, { z: 1, bev: 1.6, h: 1.4 });
  P.ink(({ px }) => { const R = PH.ash; for (const [x, y, i] of [[13, 17, 1], [16, 17, 1], [12, 17, 2], [17, 17, 2], [14, 20, 2], [15, 20, 2], [15, 31, 2], [15, 33, 2], [15, 35, 2], [15, 37, 2]]) px(x, y, R, i); for (let y = 42; y < 57; y++) { px(12, y, R, 2); px(13, y, R, 5); px(17, y, R, 2); px(18, y, R, 5); } });
  // cracked across, and held with two lead cramps let into the stone
  P.ink(({ px }) => { let y = 47; for (let x = 1; x < D - 1; x++) { y += round((hash(x, 8) - 0.42) * 2); px(x, y, PH.ash, 0); if (P.z(x, y + 1) < 2) px(x, y + 1, PH.ash, 4); } }); for (const [x, y] of [[2, 46], [24, 51]]) P.slab([[x, y - 5], [x + 5, y - 5], [x + 3.4, y], [x + 5, y + 5], [x, y + 5], [x + 1.6, y]], stuff(PH.grey, 1.4, 1.4), { z: 2, bev: 0.8, h: 0.3 });
  for (const y of [12, 60]) { P.slab(quad(1, y - 3, 5, 7), BRONZE, { z: 1.8, bev: 1 }); barrel(P, y, 9, BRONZE); } pull(P, 26, 36, 3, BRONZE, { z: 3 }); P.lock = { y: 38, R: BZ }; P.tint((x, y) => (y > H - 10 ? -0.5 : 0)); });

leaf('tanners', (P, D, H) => { const Pl = wood(FB.root, 3), HD = { R: FD.sack, b: 3.4, amp: 3, tex: 'cloth' }, RP = PH.rope;
  P.glow(inRect(3, 3, D - 6, H - 6), [3, 3, D - 4, H - 4], ST, () => 0, -2);
  // the hide, drawn tight between the poles: neck at the top, a leg pulled out to each corner, the back's dark stripe down it
  const HW = [[5, 3], [8, 4], [10, 10.5], [15, 10.5], [20, 8], [28, 8.4], [38, 9], [46, 8.6], [51, 10.5], [57, 10.5], [60, 6], [64, 3.4], [67, 1.4]], wide = (y) => { for (let k = 1; k < HW.length; k++) if (y <= HW[k][0]) { const [a, p] = HW[k - 1], [b, q] = HW[k], v = clamp((y - a) / (b - a)); return lerp(p, q, v * v * (3 - 2 * v)); } return 0; };
  P.field([3, 5, D - 3, H - 5], (x, y) => abs(x + 0.5 - 14.7) < wide(y), (x, y) => 0.6 + 1.6 * (1 - abs(x - 14.5) / 11), HD, { t: (x, y) => { const d = abs(x + 0.5 - 14.7), m = wide(y) - d; return (m < 1.4 ? (x < 14 ? 1.1 : -1) : 0) + (d < 1.2 ? -1.1 : d < 2.6 && vnoise(x / 2, y / 5, 7) > 0.5 ? -0.8 : 0) + (vnoise(x / 4, y / 7, 91) > 0.72 ? -0.8 : 0); } });
  P.timber(3, H, 3, 0, 5, Pl, { z: 1.4, sq: 0.2, wob: 0.5 }); P.timber(D - 3, H, D - 3, 0, 5, Pl, { z: 1.4, sq: 0.2, wob: 0.5 }); P.timber(0, 3, D, 3, 5, Pl, { z: 2, sq: 0.2, wob: 0.4 }); P.timber(0, H - 4, D, H - 4, 5, Pl, { z: 2, sq: 0.2, wob: 0.4 }); 
  for (const y of [12, 24, 33, 42, 54]) for (const e of [0, 1]) P.timber(e ? D - 1 : 1, y - 2, 14.7 + (e ? 1 : -1) * (wide(y) - 0.6), y, 1.7, stuff(RP, 3, 0), { z: 3, sq: 0, wob: 0 });
  for (const [x, y] of [[1, 1], [D - 6, 1], [1, H - 7], [D - 6, H - 7]]) P.field([x, y, x + 5, y + 5], (a, b) => (a - x + b - y) % 9 < 2 || (a - x - b + y + 9) % 9 < 2, 3.4, stuff(RP, 3, 0), {});
  // the tanner's mark, branded low on the flank
  glyph(P, 16, 43, ['.111.', '1...1', '1.1.1', '1...1', '.111.'], F.apron, { z: 3 });
  for (const y of [14, 56]) { P.slab(quad(0, y - 3, 7, 7), stuff(F.apron, 2.8, 3), { z: 3, bev: 1 }); barrel(P, y, 9, metal(F.apron, 3)); nail(P, 4, y - 2, IR, { z: 4 }); nail(P, 4, y + 1, IR, { z: 4 }); }
  P.timber(D - 8, 47, D - 6, 34, 3.4, stuff(FB.tusk, 2.4, 2.4), { z: 4, sq: 0, wob: 0, bow: 1.6 }); P.lock = { y: 41, R: IR }; });

// the mages' signs: nobody else can read them (tools/art/doors/frames.mjs cuts them over the door)
export const SIGNS = [['..1..', '.1.1.', '1.1.1', '.1.1.', '..1..'], ['1...1', '.111.', '..1..', '.111.', '1...1'], ['..1..', '1.1.1', '.111.', '1.1.1', '..1..'], ['1.1.1', '1.1.1', '.111.', '..1..', '.111.'], ['..1..', '.111.', '1.1.1', '..1..', '11.11']];
leaf('magesrise', (P, D, H) => { const W = { R: PH.violet, b: 1.9, amp: 2.2, tex: 'wood', rim: PH.violet[4] }, W2 = { ...W, b: 2.5 }, ag = A.silver, RU = PH.rune;
  P.slab(quad(0, 0, D, H), W, { z: 0, bev: 1, h: 0.4, uv: (x, y) => [y, x] }); stile(P, 0, 0, 4, H, W2, 1.2); stile(P, D - 4, 0, 4, H, W2, 1.2); rail(P, 0, 0, D, 4, W2, 1.2); rail(P, 0, H - 7, D, 7, W2, 1.2); rail(P, 4, 47, D - 8, 4, W2, 1.2);
  // the circle: two rings, a seven-pointed star between them, an eye that is awake in the middle
  const cx = 14, cy = 26, pts = Array.from({ length: 7 }, (_, k) => [cx + 8 * sin((k * 3 * 2 * PI) / 7), cy - 8 * cos((k * 3 * 2 * PI) / 7)]); P.slab(disc(cx + 0.5, cy + 0.5, 11), { R: PH.black, b: 1.6, amp: 1.6, tex: 'none' }, { box: [2, 14, 27, 39], z: 0.8, bev: 1, h: 0.2 });
  for (let k = 0; k < 7; k++) thread(P, [pts[k], pts[(k + 1) % 7]], ag, 2); circle(P, cx, cy, 10, ag, (x, y) => (x - y > 5 ? 4 : x - y < -8 ? 1 : 3), { w: 0.5 }); circle(P, cx, cy, 8, ag, 1, { w: 0.4 });
  P.ink(({ px }) => { for (const [x, y, i] of [[-2, 0, 2], [-1, -1, 2], [0, -1, 3], [1, -1, 3], [2, 0, 2], [-1, 1, 2], [0, 1, 2], [1, 1, 2], [-1, 0, 3], [0, 0, 4], [1, 0, 3]]) px(cx + x, cy + y, RU, i, 1); });
  // runes down the lower panel, one of them lit
  SIGNS.slice(1).forEach((g, n) => P.ink(({ px }) => g.forEach((r, j) => [...r].forEach((c, i) => { if (c === '1') px(10 + (n % 2) * 8 + i, 52 + floor(n / 2) * 7 + j, n === 2 ? RU : ag, n === 2 ? 3 : 2, n === 2); }))));
  const Ag = metal(ag, 2.2); for (const y of [9, 49, 64]) { P.slab(quad(1, y - 2, 6, 5), Ag, { z: 2, bev: 1 }); barrel(P, y, 7, STEEL); } glyph(P, 23, 38, ['.444.', '4...4', '3.4.4', '3...3', '.333.', '..2..'], ag, { z: 3.4 }); P.lock = { y: 41, R: ag }; });

leaf('dukesrow', (P, D, H) => { const G = { R: PH.forest, b: 1.9, amp: 3, tex: 'none', rim: PH.forest[4] }, G2 = { ...G, b: 2.4 }, br = FG.brass;
  P.slab(quad(0, 0, D, H), G2, { z: 0.6, bev: 1.2, h: 0.6 });
  // six panels, sharp and glossy: the light runs down the right of each
  const pn = (x, y, w, h) => { P.slab(quad(x, y, w, h), { ...G, b: 0.9 }, { z: 1.4, bev: 0.4, h: 0 }); P.slab(quad(x + 1, y + 1, w - 2, h - 2), G, { z: 2, bev: 1.8, h: 1.6 }); }; for (const x of [4, 16]) { pn(x, 17, 10, 19); pn(x, 45, 10, 18); }
  // a fan of glass over them, the hall's lamp behind it
  P.glow((x, y) => hypot(x + 0.5 - 15, y + 0.5 - 15) < 10.5 && y < 14, [3, 3, 26, 14], E.lampstone, (x, y) => { const d = hypot(x - 15, y - 13); return (d < 5 ? 4 : d < 8 ? 3 : 2) - (y < 6 ? 1 : 0); }, 0); P.ink(({ px }) => { for (let y = 3; y < 15; y++) for (let x = 3; x < 27; x++) { const d = hypot(x + 0.5 - 15, y + 0.5 - 15), a = (atan2(14.5 - y, x + 0.5 - 15) / PI) * 5; if ((d >= 10.5 && d < 11.8 && y < 15) || (y === 14 && d < 11.8) || (d < 10.5 && d > 3 && abs(a - round(a)) < 0.32 / max(0.6, d / 5)) || (d <= 3 && y < 14)) px(x, y, PH.grey, d >= 10.5 ? (x > 15 ? 4 : 3) : y === 14 ? 4 : d <= 3 ? 3 : 2); } });
  // the knocker: a ring in a horned mask's teeth; a kick plate
  glyph(P, 10, 34, ['5.......5', '45.....54', '.4455544.', '.4505054.', '..45554..', '..34443..', '.5.343.5.', '.4.....4.', '.34...43.', '..34443..'], br, { z: 4 }); P.slab(quad(1, H - 7, D - 2, 6), BRASS, { z: 2, bev: 1, h: 0.4 });
  for (const y of [9, 40, 62]) { P.slab(quad(1, y - 2, 3, 5), BRASS, { z: 2, bev: 0.8 }); barrel(P, y, 7, BRASS); } P.slab(disc(27, 40, 2.4), BRASS, { box: [23, 36, 30, 44], z: 4, bev: 1.6, h: 1.2 }); P.ink(({ px }) => { px(27, 38, br, 6); px(28, 39, br, 6); }); P.lock = { y: 40, R: br }; });

// the Drowned Quarter's: a flood door. Copper plates gone green over oak, ribbed and riveted, a brass port at his eye, a wheel to draw its bolts
leaf('sunken', (P, D, H) => { const C = metal(PH.grave, 2.7), C2 = metal(PH.grave, 3.4), CD = metal(PH.grave, 1.7), br = FG.brass; P.slab(quad(0, 0, D, H), CD, { z: -1, bev: 0.6, h: 0 });
  for (const [y, h] of [[4, 27], [35, 20], [59, H - 64]]) P.slab(quad(4, y, D - 8, h), C, { z: 0.6, bev: 1.4, h: 0.6, t: (x, q) => (vnoise(x / 5, q / 7, 5) - 0.5) * 2 }); stile(P, 0, 0, 4, H, C2, 1.8); stile(P, D - 4, 0, 4, H, C2, 1.8); for (const y of [0, 31, 55, H - 5]) rail(P, 0, y, D, y ? 5 : 4, C2, 1.8);
  nails(P, [2, 9, 15, 21, 27], [2, 33, 57, H - 3], br, { z: 3 }); nails(P, [2, 27], [12, 22, 44, 65], br, { z: 3 });
  P.slab(disc(15, 18, 8.4), metal(br, 2.8), { box: [5, 8, 25, 28], z: 2.4, bev: 1.6, h: 1.4 }); P.glow(disc(15, 18, 5.4), [9, 12, 21, 24], E.lampstone, (x, y) => { const d = hypot(x - 16.5, y - 16); return d < 1.6 ? 7 : d < 4 ? 6 : 5; }, 0.4); P.ink(({ px }) => { for (let k = 0; k < 6; k++) { const a = (k / 6) * PI * 2 + 0.3; px(round(14.5 + 7 * cos(a)), round(17.5 + 7 * sin(a)), br, 6); } for (let x = 10; x < 21; x++) px(x, 18, br, 1); });
  P.slab((x, y) => { const d = hypot(x + 0.5 - 18, y + 0.5 - 45); return d < 7 && d > 4.6; }, metal(br, 3), { box: [10, 37, 26, 53], z: 4, bev: 1.2, h: 1 }); for (const a of [0.4, 1.45, 2.5]) P.timber(18 - cos(a) * 6, 45 - sin(a) * 6, 18 + cos(a) * 6, 45 + sin(a) * 6, 2, metal(br, 2.6), { z: 3.6, wob: 0 }); P.slab(disc(18, 45, 2.2), metal(br, 3.4), { box: [15, 42, 21, 48], z: 4.6, bev: 1, h: 0.4 });
  barrel(P, 8, 8, BRASS); barrel(P, H - 16, 8, BRASS); P.lock = { y: 45, R: br };
  // the foot of it has been under longest
  const WD = [PH.drowned[0], PH.forest[1], PH.grave[3], PH.grave[4], PH.grave[5]]; P.field([0, H - 12, D, H], (x, y) => y > H - 3 - 7 * vnoise(x / 3, 1, 9) && y < H, 2.4, stuff(WD, 1.6, 2, 'straw'), { uv: (x, y) => [y, x] }); for (const [x, y] of [[6, H - 19], [22, H - 13], [11, H - 10]]) glyph(P, x, y, ['.4.', '324', '213'], PH.bone, { z: 3 }); });

// the Hanging Gardens': boards painted garden green under a lattice, a rose grown through it that nobody has had the heart to cut
// the Whispering Mines: an air door. Pit boards, no two from the one tree; sacking tacked over every crack, for it is the draught it is there to stop; a lump of ore on a cord that draws it to
leaf('mines', (P, D, H) => { const W1 = wood(OAK, 2.7), W2 = wood(PH.ash, 2.7), HD = { R: FD.sack, b: 2.9, amp: 3, tex: 'cloth' }, RP = stuff(PH.rope, 3, 0);
  P.glow(inRect(1, 1, D - 2, H - 2), [1, 1, D - 2, H - 2], ST, () => 0, -2); let x = 0; [8, 6, 7, 9].forEach((w, i) => { const L = min(w, D - x), top = [0, 1, 0, 2][i], ft = [0, 0, 2, 0][i]; if (L > 1) P.slab(quad(x, top, L - 0.6, H - top - ft), i === 1 ? W2 : W1, { z: 0.6 + (i % 2) * 0.5, bev: 1, h: 1, uv: (a, b) => [b, a], t: [0, 0.3, -0.5, 0.2][i] }); x += w; });
  for (const y of [8, 57]) { P.slab(quad(0, y, D, 7), W1, { z: 2.4, bev: 1.4, h: 1.4, t: 0.3 }); for (const a of [4, 14, D - 5]) nail(P, a, y + 3, IR, { z: 4 }); } P.timber(3, 56, D - 4, 16, 5.4, W1, { z: 2.2, sq: 1, wob: 0 });
  // the sacking: a strip down one crack, a patch over the knot somebody used to look through
  P.field([10, 15, 18, 57], (a, b) => b >= 16 && b < 56 && abs(a + 0.5 - 14) < 2.6 + 0.8 * sin(b * 0.6), (a, b) => 3 + 0.5 * sin(b * 0.9), HD, { t: (a, b) => (b % 9 === 4 ? -1 : 0) }); P.slab([[17, 27], [D - 2, 25], [D - 1, 36], [18, 37]], HD, { z: 3.4, bev: 1, h: 0.8 }); for (const [a, b] of [[14, 19], [14, 31], [14, 45], [14, 53], [19, 29], [D - 4, 27], [D - 4, 34], [20, 35]]) nail(P, a, b, IR, { z: 5 });
  for (const y of [12, 60]) { P.slab(quad(0, y - 3, 8, 6), stuff(F.apron, 2.6, 3), { z: 3.6, bev: 1 }); barrel(P, y, 8, metal(F.apron, 3)); nail(P, 5, y, IR, { z: 5 }); } glyph(P, 20, 45, ['1.1.1', '1.1.1', '1.1.1', '1.1.1'], F.cream, { z: 3 }); P.timber(D - 6, 47, D - 6, 37, 3, IRON, { z: 4.4, sq: 0, wob: 0 }); P.timber(D - 3, 2, D - 3, 6, 1.6, RP, { z: 4, sq: 0, wob: 0 }); P.lock = { y: 41, R: IR }; });
leaf('carnival', (P, D, H) => { const ST0 = [stuff(PH.blood, 2.3, 2.6), stuff(F.cream, 2.4, 2.6)], G = metal(F.cream, 3), BR = stuff(BZ, 2.8, 3);
  // six boards off the side of a booth, red and cream by turns, one of them from some other booth; the foot of it burnt
  P.glow(inRect(1, 1, D - 2, H - 2), [1, 1, D - 2, H - 2], ST, () => 0, -2); let x = 0; for (let i = 0; x < D; i++) { const w = min([6, 5, 6, 5, 6, 6][i % 6], D - x), ft = [0, 2, 1, 0, 3, 1][i % 6]; if (w > 1) P.slab(quad(x, i % 3 === 1 ? 1 : 0, w - 0.5, H - ft - (i % 3 === 1 ? 1 : 0)), { ...ST0[i & 1], tex: 'wood' }, { z: 0.6 + (i % 2) * 0.4, bev: 0.9, h: 0.9, uv: (a, b) => [b, a], t: (a, b) => (b > H - 13 + 5 * vnoise(a / 4, 3) ? -1.8 : 0) }); x += w; }
  for (const y of [6, 57]) { P.slab(quad(0, y, D, 6), wood(OAK, 2.8), { z: 2.4, bev: 1.4, h: 1.4 }); for (const a of [4, 14, D - 5]) nail(P, a, y + 3, BZ, { z: 4 }); }
  // the paybox window, shut up with a slide, its shelf under it, and a ticket somebody left
  P.slab(quad(6, 18, D - 11, 20), wood(OAK, 2.2), { z: 2.4, bev: 1.6, h: 1.6 }); P.glow(inRect(9, 21, D - 17, 13), [9, 21, D - 8, 34], ST, () => 0, 3); for (let a = 11; a < D - 9; a += 3) P.slab(quad(a, 21, 1.2, 13), BR, { z: 3.6, bev: 0.5 }); P.slab(quad(4, 37, D - 7, 3.4), wood(OAK, 3.2), { z: 4.4, bev: 1.2, h: 1 }); P.slab(quad(10, 34, 6, 3.4), stuff(F.cream, 3.4, 1), { z: 5, bev: 0.5, h: 0.4 });
  for (const y of [12, 50]) { P.slab(quad(0, y - 2, 9, 5), BR, { z: 3.4, bev: 1.1 }); barrel(P, y, 7, BR); } P.timber(D - 4, 47, D - 4, 42, 2.6, BR, { z: 4.4, sq: 0, wob: 0 }); P.lock = { y: 45, R: BZ }; });
// a hall door hung as the water shows it: its fanlight at its foot with the water in it, its kicking plate over his head, its ring standing up
leaf('inverted', (P, D, H) => { const W = wood(OAK, 1.9), W2 = wood(OAK, 2.5), S = metal(E.ice.slice(0, -1), 2.1, { amp: 2.6 }), W3 = B3.mirror;
  P.slab(quad(0, 0, D, H), wood(OAK, 1.2), { z: -1, bev: 0.5, h: 0, uv: (x, y) => [y, x] }); stile(P, 0, 0, 5, H, W2); stile(P, D - 5, 0, 5, H, W2); rail(P, 5, 9, D - 10, 5, W2, 1.2); rail(P, 5, 31, D - 10, 7, W2, 1.2); rail(P, 5, H - 5, D - 10, 5, W2, 1.2);
  P.slab(quad(0, 0, D, 9), S, { z: 1.6, bev: 1.4, h: 1 }); nails(P, [3, 11, 19, 26], [4], IR); P.slab(quad(7, 16, 7, 13), W, { z: 1, bev: 1.6, h: 1.2, uv: (x, y) => [y, x] }); P.slab(quad(16, 16, 7, 13), W, { z: 1, bev: 1.6, h: 1.2, uv: (x, y) => [y, x] });
  const O = (g) => { const a = arch(15, 27 - g, 19 - 2 * g, 26 - 2 * g, 0.5); return (x, y) => a(x, 40 + 26 - y); }; P.slab(O(-1.6), S, { box: [3, 38, 27, H - 3], z: 1.8, bev: 1.4, h: 1.2 });
  P.glow(O(1), [5, 39, 25, H - 5], W3, (x, y) => { const s = (y - 40) + 1.4 * sin(x * 0.7); return s < 2 ? 5 : floor(s) % 6 === 1 && x % 7 > 2 ? 4 : s < 9 ? 3 : s < 16 ? 2 : 1; }, 0.2); for (const x of [11.4, 17.4]) P.slab(quad(x, 39, 1.6, H - 44), S, { z: 2.6, bev: 0.6 }); P.erase((x, y) => y >= 40 && y < H - 5 && !O(-1.6)(x, y) && x > 11 && x < 19 && y > 62, [0, 0, 1, 1]);
  // one window lit, a long way down in it
  P.ink(({ px }) => { for (const [x, y, k] of [[14, 51, 5], [15, 51, 4], [14, 52, 4], [15, 52, 4], [14, 53, 3], [15, 53, 3]]) px(x, y, E.flame, k); });
  strap(P, 20, 16, { end: 'leaf', w: 3, mt: BLACK }); strap(P, 60, 9, { end: 'leaf', w: 3, mt: BLACK }); P.slab(quad(22, 37, 6, 7), S, { z: 3, bev: 1 }); P.field([19, 28, 31, 40], (x, y) => { const d = hypot(x + 0.5 - 25, y + 0.5 - 34); return d < 4.6 && d > 2.6; }, () => 5, S, {}); P.lock = { y: 41, R: IR }; });
leaf('gardens', (P, D, H) => { const V = { R: PH.forest, b: 3.1, amp: 3, tex: 'none', rim: PH.forest[4] }, V2 = { ...V, b: 3.7 }, LF = E.leaf, RS = [PH.blood[1], PH.blood[3], FB.rose ? FB.rose[4] : PH.blood[5], F.cream[3]];
  P.slab(quad(0, 0, D, H), { ...V, b: 0.4 }, { z: -1.4, bev: 0.5, h: 0 }); boards(P, 2, 36, H - 38, [7, 6, 7, 6], { ...V, tex: 'wood' }, { seed: 9, vary: 0.8 });
  for (let k = -5; k < 9; k++) { P.timber(k * 7, 34, k * 7 + 30, 4, 1.7, V, { z: -0.2, wob: 0, sq: 1 }); P.timber(k * 7, 4, k * 7 + 30, 34, 1.7, V2, { z: 0.4, wob: 0, sq: 1 }); }
  P.erase((x, y) => x < 0 || x >= D, [-40, 0, 70, 40]); stile(P, 0, 0, 4, H, V2, 1.6); stile(P, D - 4, 0, 4, H, V2, 1.6); rail(P, 0, 0, D, 4, V2, 1.6); rail(P, 0, 33, D, 5, V2, 1.6); rail(P, 0, H - 7, D, 7, V2, 1.6); P.timber(4, H - 8, D - 5, 40, 3.4, V2, { z: 1.4, wob: 0.2, sq: 1 });
  strap(P, 12, 14, { end: 'leaf', w: 3, mt: BLACK }); strap(P, H - 15, 18, { end: 'leaf', w: 4, mt: BLACK }); nails(P, [2, 27], [35, H - 4], IR);
  // the rose: up out of the foot of the hinge side, in and out of the lattice, over the top rail
  P.ink(({ px }) => { let x = 6; for (let y = H - 9; y > 3; y--) { x += sin(y / 6) * 0.55 + (y < 40 ? 0.28 : 0.02); const X = round(x); px(X, y, E.bark || LF, 2); px(X + 1, y, LF, 3); if (y % 4 === 1) { const s = y % 8 === 1 ? 1 : -1; for (const [a, b, c] of [[1, 0, 2], [2, 0, 3], [2, -1, 3], [3, -1, 2], [1, 1, 1]]) if (X + s * a + (s > 0 ? 1 : 0) >= 0 && X + s * a + 1 < D) px(X + s * a + (s > 0 ? 1 : 0), y + b, LF, c); } } });
  for (const [x, y] of [[8, 45], [5, 28], [13, 22], [19, 9], [23, 17]]) glyph(P, x, y, ['.23.', '2343', '1232', '.11.'], [PH.blood[0], PH.blood[1], PH.blood[3], PH.blood[4], PH.blood[5] || PH.blood[4]], { z: 3 });
  pull(P, 26, 42, 3, BLACK, { plate: quad(24, 38, 5, 11) }); P.lock = { y: 44, R: IR }; grime(P, D, H, { up: 6 }); });

// ---------------------------------------------------------------- a lord's
leaf('dread', (P, D, H, o) => { const I = metal(PH.black, 2.6, { tex: 'iron', rim: 5 }), I2 = metal(PH.black, 3.1), Bd = stuff(PH.blood, 1.8, 3, 'cloth');
  P.slab(quad(0, 0, D, H), I, { z: 0, bev: 1.6, h: 1 }); P.slab(quad(4, 5, D - 8, H - 12), Bd, { z: 1.2, bev: 1, h: 0.2 });
  // ribs like a cage of blades closing on the seal
  for (const s of [0, 1]) { const X = (x) => (s ? D - x : x); for (const [a, b, c, d] of [[3, 4, 12, 24], [3, 17, 8, 30], [3, H - 8, 12, 51], [3, H - 21, 8, 45]]) P.timber(X(a), b, X(c), d, 4.4, I2, { z: 2.6, sq: 0, r1: 0.25, wob: 0, bow: (s ? -1 : 1) * (b < 36 ? -1.6 : 1.6) }); }
  stile(P, 0, 0, 4, H, I2, 2); stile(P, D - 4, 0, 4, H, I2, 2); rail(P, 0, 0, D, 5, I2, 2.2); rail(P, 0, H - 7, D, 7, I2, 2.2); for (const y of [1, H - 5]) nails(P, [2, 10, 18, 26], [y], GD, { z: 3.6 });
  hisSeal(P, 14, 37, 10, GD, { flip: o.flip, field: PH.blood, z: 3.4, size: 15 });
  for (const y of [13, 60]) { P.slab(quad(0, y - 5, 7, 10), I2, { z: 3, bev: 1.2 }); barrel(P, y, 12, metal(PH.black, 3)); } P.slab(quad(26, 34, 4, 11), metal(PH.plate, 2.4), { z: 4, bev: 1, h: 0.6 }); P.ink(({ px }) => { px(28, 38, PH.plate, 0); px(28, 39, PH.plate, 0); px(27, 36, GD, 4); px(27, 42, GD, 4); }); P.lock = { y: 39, R: PH.plate }; }, true);
