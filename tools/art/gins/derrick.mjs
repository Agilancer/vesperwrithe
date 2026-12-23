// The derrick: what a gin hangs from out of doors, or where there is no vault (`mast` in src/gins.js). A squared mast in a shoe, a jib across its head
// (the beam's own tiles, parts.mjs), a strut under it at forty-five degrees, a sheave at its end and another in the head, stones on the short arm to
// balance it, and a windlass at the foot for the tail of the rope. Every part is rigid and meets the next on a whole px; what points one way is
// painted both ways (s: 1 to the right, -1 to the left), so that the light stays where it is.
import { make, flat, bar, knob, rivet, after, disc, box, quad, hash, vnoise, clamp, mod, cos, sin, abs, max, min, round, hypot, atan2, TAU, KIT, MT, RAMP, E, ST, INK } from './_kit.mjs';
const V = { uv: (x, y) => [y, x] };   // (grain that runs up the post)
export const MASTS = ['oak', 'stone', 'iron', 'brass'], STRUTS = [2, 3, 4, 5];   // (gilt and green borrow brass and iron: MAST in src/gins.js)
const FIT = { oak: MT.iron, stone: MT.iron, iron: MT.ironL, brass: MT.brassL }, FR = { oak: E.iron, stone: E.iron, iron: E.iron, brass: E.bronze }, BODY = { oak: MT.oak, stone: MT.oak, iron: MT.iron, brass: MT.brass };
const wood = (s) => s === 'oak' || s === 'stone';

// a tile of the mast, 14 across; 2: bound with iron. Origin: its middle, its top
export function mast(skin, v) { const R = wood(skin) ? E.wood : FR[skin], n = R.length - 1; return flat(14, 16, 7, 0, (I) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 14; x++) { let c;
  if (wood(skin)) { const Y = y + v * 16, g = vnoise(x / 1.2, Y / 12, 71), k = x === 0 || x === 13 ? -1 : x === 12 ? 5 : x === 11 ? 4 : x > 6 ? 3 : x > 2 ? 2 : 1; c = k < 0 ? INK : R[clamp(k + (x > 1 && x < 11 ? (g > 0.68 ? 1 : g < 0.3 ? -1 : 0) : x === 12 && vnoise(3, Y / 5, 72) > 0.66 ? -1 : 0), 0, n)]; }
  else { const k = x === 0 || x === 13 ? -1 : x === 12 ? n : x === 11 ? n - 1 : x === 10 ? n - 3 : x === 9 ? 0 : x > 3 ? max(1, n - 4) : x === 3 ? n - 2 : x === 2 ? n - 3 : 1; c = k < 0 ? INK : R[max(0, k)]; } I.px(x, y, c); }
  if (!wood(skin)) { I.rect(6, v ? 10 : 3, 2, 2, R[n - 2]); I.px(7, v ? 10 : 3, R[n]); I.px(6, v ? 11 : 4, R[1]); if (v === 1) { I.hline(4, 8, 5, R[n - 1]); I.hline(4, 8, 6, R[0]); } }
  if (v === 2) { const Q = FR[skin], m = Q.length - 1; I.rect(0, 4, 14, 7, INK); for (let y = 5; y < 10; y++) for (let x = 1; x < 13; x++) I.px(x, y, Q[clamp((x > 10 ? m - 1 : x > 5 ? m - 2 : m - 3) + (y === 5 ? 1 : y === 9 ? -2 : 0), 1, m)]); I.rect(4, 6, 2, 2, Q[m]); I.px(5, 7, Q[1]); } }); }

// a sheave between its cheeks, on edge to him: the groove, the rim and the pin
const sheave = (K, x, y, r, skin, z) => { const m = skin === 'brass' ? MT.brassD : MT.ironD; K.slab(disc(x, y, r), m, { box: box(x, y, r + 0.5), z, bev: 1.5, h: 2 }); K.slab(disc(x, y, r - 2.4), FIT[skin], { box: box(x, y, r - 2), z: z + 2, bev: 1.2, h: 1.6 }); knob(K, x, y, 1.5, skin === 'brass' ? MT.blued : MT.ironL, z + 5, { bev: 1, h: 1.2 }); };
// the head: the mast carried up through the jib, an iron strap about the joint, the cap and the sheave the rope turns down over. Origin: its middle, the jib's foot
export function head(skin, s) { const cx = 20, y0 = 48, m = FIT[skin], R = FR[skin]; return make(40, 60, cx, y0, (K) => {
  bar(K, cx - 6, y0 - 38, 12, 46, BODY[skin], 6, { bev: 1.8, h: 2.8, ...V });
  bar(K, cx - 10, y0 - 15, 20, 4, m, 11, { bev: 1.2, h: 1.8 }); bar(K, cx - 10, y0 - 3, 20, 4, m, 11, { bev: 1.2, h: 1.8 }); for (const q of [-10, 6]) bar(K, cx + q, y0 - 15, 4, 16, m, 12, { bev: 1.2, h: 1.8 });
  for (const q of [-9, 7]) for (const p of [-13, -2]) rivet(K, R, cx + q, y0 + p);
  K.slab([[cx - 5, y0 - 44], [cx + 5, y0 - 44], [cx + 8, y0 - 40], [cx + 8, y0 - 37], [cx - 8, y0 - 37], [cx - 8, y0 - 40]], m, { z: 11, bev: 1.4, h: 2.2 });
  sheave(K, cx + s * 4, y0 - 28, 6.4, skin, 12); bar(K, cx + s * 4 - 2, y0 - 37, 4, 8, m, 18, { bev: 1.2, h: 1.6 });
}, { sd: 41 }); }
// the end of the jib: a shoe over its nose, a sheave in it. Origin: the nose, its foot
export function end(skin, s) { const cx = 18, y0 = 28, m = FIT[skin], X = (v) => cx + s * v, Q = (a, b, y, h, mt, z, o) => bar(K0, min(X(a), X(b)), y, abs(b - a), h, mt, z, o); let K0; return make(36, 34, cx, y0, (K) => { K0 = K;
  Q(-13, 1, y0 - 14, 14, m, 7, { bev: 1.6, h: 2.4 }); Q(-13, -10, y0 - 15, 16, m, 10, { bev: 1, h: 1.4 }); K.slab([[X(1), y0 - 13], [X(5), y0 - 11], [X(5), y0 - 3], [X(1), y0 - 1]], m, { z: 8, bev: 1.2, h: 1.8 });
  K.slab([[X(-9), y0 - 13], [X(-1), y0 - 13], [X(-3), y0 - 22], [X(-7), y0 - 22]], m, { z: 8, bev: 1.2, h: 1.8 }); sheave(K, X(-5), y0 - 18, 6.4, skin, 12); for (const q of [-8, -2]) rivet(K, FR[skin], X(q) - (s < 0 ? 1 : 0), y0 - 7);
}, { sd: 42 }); }
// the short arm's load: two courses of dressed stone in iron straps. Origin: the mast's middle, the jib's foot; it lies on the side s
export function load(skin, s) { const cx = 50, y0 = 44, m = FIT[skin], X = (v) => cx + s * v, W = { ...MT.stone, R: skin === 'brass' ? E.hall : ST, b: 3.7 }, Wl = { ...W, b: 4.5 }; return make(100, 52, cx, y0, (K) => {
  const B = (a, b, y, h, mt, z, o) => bar(K, min(X(a), X(b)), y, abs(b - a), h, mt, z, o);
  B(11, 24, y0 - 27, 13, W, 5, { bev: 2, h: 3.4 }); B(25, 40, y0 - 27, 13, Wl, 5, { bev: 2, h: 3.4 }); B(15, 36, y0 - 38, 10, Wl, 5, { bev: 2, h: 3.4 });
  after(K, (I) => { for (let v = 15; v < 36; v++) I.px(X(v) - (s < 0 ? 1 : 0), y0 - 28, INK); for (let y = y0 - 27; y < y0 - 14; y++) I.px(X(24) - (s < 0 ? 1 : 0), y, INK); });
  B(38, 43, y0 - 14, 14, m, 7, { bev: 1.4, h: 2 }); for (const q of [17, 31]) { B(q, q + 3, y0 - 39, 40, m, 10, { bev: 1, h: 1.6 }); B(q - 1, q + 4, y0 - 1, 4, m, 11, { bev: 1, h: 1.4 }); } B(16, 35, y0 - 40, 3, m, 11, { bev: 1, h: 1.4 });
}, { sd: 43 }); }
// a strut under the jib, n tiles down the mast and n out. Origin: the mast's middle, the jib's foot
export function strut(skin, n, s) { const L = n * 16, W = L + 14, cx = s > 0 ? 6 : W + 2, m = FIT[skin], X = (v) => cx + s * v; return make(W + 8, L + 14, cx, 0, (K) => {
  const h = wood(skin) ? 5.2 : 3.8, P = [[X(4), L - h], [X(L - h), 0], [X(L + h), 0], [X(4), L + h]], a = [X(4), L], d = [s * Math.SQRT1_2, -Math.SQRT1_2];
  K.slab(P, BODY[skin], { z: 3, bev: 1.7, h: 2.6, uv: (x, y) => [(x - a[0]) * d[0] + (y - a[1]) * d[1], (x - a[0]) * -d[1] + (y - a[1]) * d[0]] });
  bar(K, min(X(L - 9), X(L + 9)), 0, 18, 4, m, 7, { bev: 1.2, h: 1.8 }); bar(K, min(X(6), X(11)), L - 9, 5, 18, m, 7, { bev: 1.2, h: 1.8 }); rivet(K, FR[skin], X(L - 6) - (s < 0 ? 1 : 0), 1); rivet(K, FR[skin], X(L + 6) - (s < 0 ? 1 : 0), 1); rivet(K, FR[skin], X(8), L - 6); rivet(K, FR[skin], X(8), L + 5);
}, { sd: 44 + n, only: (x, y) => y > 0 }); }
// what it stands in: a sole of oak with a raker either side, a block of stone, a bolted plate, a stepped plinth. Origin: the mast's middle, the floor
export function foot(skin) { const cx = 28, y = 34, m = FIT[skin], R = FR[skin]; return make(56, 36, cx, y, (K) => {
  if (skin === 'oak') { bar(K, cx - 6, y - 30, 12, 24, MT.oak, 6, { bev: 1.8, h: 2.6, ...V }); for (const s of [-1, 1]) K.slab([[cx + s * 5, y - 25], [cx + s * 5, y - 18], [cx + s * 16, y - 7], [cx + s * 23, y - 7]], MT.oak, { z: 5, bev: 1.5, h: 2.2 });
    bar(K, cx - 26, y - 8, 52, 8, MT.oakD, 8, { bev: 1.8, h: 2.8 }); for (const s of [-1, 1]) { bar(K, cx + s * 20 - 2.5, y - 9, 5, 9, m, 12, { bev: 1, h: 1.6 }); } bar(K, cx - 9, y - 11, 18, 4, m, 12, { bev: 1.2, h: 1.8 }); }
  else if (skin === 'stone') { bar(K, cx - 6, y - 30, 12, 16, MT.oak, 6, { bev: 1.8, h: 2.6, ...V }); K.slab([[cx - 13, y - 19], [cx + 13, y - 19], [cx + 16, y - 15], [cx + 16, y - 8], [cx - 16, y - 8], [cx - 16, y - 15]], MT.stone, { z: 7, bev: 2.2, h: 3.4 }); bar(K, cx - 20, y - 8, 40, 8, MT.stoneD, 8, { bev: 2, h: 3 }); bar(K, cx - 9, y - 22, 18, 5, m, 12, { bev: 1.3, h: 2 }); rivet(K, R, cx - 7, y - 20); rivet(K, R, cx + 5, y - 20); }
  else if (skin === 'iron') { bar(K, cx - 6, y - 30, 12, 26, MT.iron, 6, { bev: 1.6, h: 2.4 }); for (const s of [-1, 1]) K.slab([[cx + s * 5, y - 20], [cx + s * 8, y - 20], [cx + s * 19, y - 5], [cx + s * 5, y - 5]], MT.ironD, { z: 5, bev: 1.4, h: 2 }); bar(K, cx - 22, y - 6, 44, 6, MT.iron, 9, { bev: 1.5, h: 2.2 }); for (const q of [-18, 17]) knob(K, cx + q, y - 6.5, 2.4, MT.ironL, 13, { bev: 1.2 }); }
  else { bar(K, cx - 6, y - 30, 12, 18, MT.brass, 6, { bev: 1.6, h: 2.4 }); K.slab([[cx - 10, y - 18], [cx + 10, y - 18], [cx + 15, y - 9], [cx - 15, y - 9]], MT.brass, { z: 7, bev: 1.8, h: 2.8 }); bar(K, cx - 19, y - 10, 38, 5, MT.brassL, 9, { bev: 1.4, h: 2 }); bar(K, cx - 23, y - 5, 46, 5, MT.brassD, 10, { bev: 1.4, h: 2 }); bar(K, cx - 9, y - 21, 18, 4, MT.brassL, 11, { bev: 1.2, h: 1.8 }); }
}, { sd: 51, only: (x, py) => py < y }); }
// the windlass on the mast: a drum with the rope (or the chain) laid on it, a toothed wheel, a crank; f: an eighth of a turn each. Origin: its axle
export function windlass(skin, f) { const c = 18, a = (f * TAU) / 8, m = FIT[skin], teeth = (x, y) => { const d = hypot(x + 0.5 - c, y + 0.5 - c), t = mod((atan2(y + 0.5 - c, x + 0.5 - c) - a) / (TAU / 10), 1); return d < 9.4 && (d < 7.6 || t < 0.55); }; return make(36, 36, c, c, (K) => {
  bar(K, c - 7, c - 9, 14, 18, wood(skin) ? MT.oakD : MT.ironD, 2, { bev: 1.4, h: 2 }); K.slab(disc(c, c, 10.4), wood(skin) ? MT.rope : skin === 'brass' ? MT.brassL : MT.ironL, { box: box(c, c, 11), z: 4, bev: 1.6, h: 2, uv: (x, y) => [atan2(y - c, x - c) * 10, hypot(x - c, y - c)] });
  K.slab(teeth, skin === 'brass' ? MT.brassD : MT.iron, { box: box(c, c, 10), z: 8, bev: 1.3, h: 2 }); knob(K, c, c, 3.2, m, 12, { bev: 1.6, h: 2 });
  const ex = c + cos(a) * 11.5, ey = c + sin(a) * 11.5, nx = -sin(a) * 1.7, ny = cos(a) * 1.7; K.slab([[c + nx, c + ny], [ex + nx, ey + ny], [ex - nx, ey - ny], [c - nx, c - ny]], m, { z: 15, bev: 1, h: 1.6 }); knob(K, ex, ey, 2.7, MT.oakL, 18, { bev: 1.5, h: 2 }); knob(K, c, c, 1.7, MT.ironL, 18, { bev: 1, h: 1.4 });
}, { sd: 52 }); }
