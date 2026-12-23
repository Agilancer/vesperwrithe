// What they hang from and turn on: head blocks, trolleys and their rails, yokes, beams from wall to wall, hubs, and the links of a chain.
import { make, flat, line, after, bar, knob, ball, rod, ring, turned, rivet, KIT, MT, RAMP, Img, E, ST, INK, quad, disc, inPoly, box, hash, vnoise, lerp, clamp, mod, TAU, sin, cos, abs, max, min, floor, ceil, round, sqrt, hypot, PI, atan2 } from './_kit.mjs';
const metal = (skin) => (skin === 'oak' || skin === 'stone' ? 'iron' : skin);
const FIT = { oak: MT.iron, stone: MT.iron, iron: MT.iron, brass: MT.brass, gilt: MT.gilt, green: MT.green }, FR = { oak: E.iron, stone: E.iron, iron: E.iron, brass: E.bronze, gilt: E.gold, green: RAMP.green };
// how far a wheel is dished between its spokes: n spokes at angle a
const spokes = (x, y, n, a, w) => (p, q) => { const t = atan2(q + 0.5 - y, p + 0.5 - x) - a, d = hypot(p + 0.5 - x, q + 0.5 - y), s = abs(mod(t + PI / n, TAU / n) - PI / n) * d; return s < w; };

// a head block: a plate bolted up to the vault, two cheeks, the sheave between them with the chain over it. Origin: the middle of the plate's top
export function pulley(skin, f) { const m = FIT[skin], R = FR[skin], cx = 14, y0 = 2, wood = skin === 'oak'; return make(28, 28, cx, y0, (K) => {
  bar(K, cx - 10, y0, 20, 4, m, 6, { bev: 1.2, h: 1.8 }); for (const s of [-8, 6]) { bar(K, cx + s, y0 + 3, 3, 3, m, 9, { bev: 0.9, h: 1.4, t: 0.4 }); }
  K.slab([[cx - 3, y0 + 3], [cx + 3, y0 + 3], [cx + 2.4, y0 + 8], [cx - 2.4, y0 + 8]], m, { z: 5, bev: 1.2, h: 1.6 });
  const wy = y0 + 13, wm = skin === 'gilt' ? MT.giltD : skin === 'iron' ? MT.ironD : skin === 'green' ? MT.brass : skin === 'brass' ? MT.brassD : MT.ironD;
  K.slab(disc(cx, wy, 7.6), wm, { box: box(cx, wy, 8), z: 7, bev: 1.6, h: 2 }); K.slab((p, q) => { const d = hypot(p + 0.5 - cx, q + 0.5 - wy); return d < 5.6 && d > 2 && !spokes(cx, wy, 4, (f * TAU) / 16, 1.1)(p, q); }, { ...MT.ironD, R: [INK, INK, INK, INK, INK, INK], b: 0, amp: 0 }, { box: box(cx, wy, 6), z: 9, bev: 1, h: 0 });
  // the cheek in front of it, and the pin
  K.slab([[cx - 3, y0 + 6], [cx + 3, y0 + 6], [cx + 3.6, wy], [cx + 2.2, wy + 7], [cx - 2.2, wy + 7], [cx - 3.6, wy]], wood ? MT.oakL : m, { z: 13, bev: 1.4, h: 2 }); knob(K, cx, wy, 2.2, wood ? MT.iron : skin === 'brass' ? MT.blued : MT.ironL, 17, { bev: 1.4, h: 1.6 });
}, { sd: 3 }); }

// a trolley: two flanged wheels on the rail, a frame hung from them, an eye under it. Origin: the middle, at the top of the rail
export function trolley(skin, f = 0) { const m = FIT[skin], cx = 14, y = 9; return make(28, 28, cx, y, (K) => {
  bar(K, cx - 10, y - 1, 20, 5, m, 9, { bev: 1.4, h: 2 }); K.slab([[cx - 5, y + 3], [cx + 5, y + 3], [cx + 2.6, y + 10], [cx - 2.6, y + 10]], m, { z: 8, bev: 1.4, h: 2, t: -0.2 });
  for (const s of [-1, 1]) { K.slab(disc(cx + s * 6, y - 3, 4.6), skin === 'green' ? MT.brass : m, { box: box(cx + s * 6, y - 3, 5), z: 13, bev: 1.4, h: 2 }); knob(K, cx + s * 6, y - 3, 1.6, MT.ironD, 15, { bev: 1, h: 0.6 }); }
  ring(K, cx, y + 11.5, 3.2, 1.7, m, 12);
}, { sd: 4 }); }
// the rail itself, a tile of it (two hands of it), its foot where it is let into a wall, and the rod it hangs by
export function rail(skin, v) { const R = FR[skin], wood = skin === 'oak', W = wood ? E.wood : R; return flat(16, 11, 0, 1, (I) => { const n = R.length - 1; for (let x = 0; x < 16; x++) { const j = x === (v ? 5 : 11);
  I.px(x, 0, INK); I.px(x, 1, R[hash(x >> 2, v, 5) > 0.75 ? n - 1 : n]); I.px(x, 2, R[n - 2]); I.px(x, 3, INK); const w = vnoise(x / 6, v, 7); I.px(x, 4, W[wood ? (w > 0.5 ? 4 : 3) : n - 2]); I.px(x, 5, W[wood ? (w > 0.62 ? 3 : 2) : max(1, n - 3)]); I.px(x, 6, W[wood ? 2 : max(1, n - 3)]); I.px(x, 7, W[wood ? 1 : n - 2]); I.px(x, 8, W[wood ? 1 : 1]); I.px(x, 9, INK); if (j && wood) for (let y = 4; y < 9; y++) I.px(x, y, W[1]); }
  const b = v ? 12 : 3; I.rect(b - 1, 4, 4, 5, R[1]); I.rect(b, 4, 2, 4, R[n - 2]); I.px(b + 1, 5, R[n]); I.px(b, 5, R[n - 1]); }); }
export const railend = (skin) => { const m = FIT[skin]; return make(14, 22, 2, 7, (K) => { K.slab([[2, 1], [6, 2], [6, 5], [12, 5.5], [12, 16], [6, 17], [6, 20], [2, 21]], m, { z: 9, bev: 1.6, h: 2.4 }); rivet(K, FR[skin], 3, 4); rivet(K, FR[skin], 3, 16); }, { sd: 5 }); };   // (the shoe at its left end)
export const hanger = (skin) => { const m = FIT[skin], R = FR[skin], n = R.length - 1; return flat(7, 16, 3, 0, (I) => { for (let y = 0; y < 16; y++) { I.px(1, y, INK); I.px(2, y, R[max(1, n - 3)]); I.px(3, y, R[n - 2]); I.px(4, y, R[n - 1]); I.px(5, y, INK); } for (const y of [7]) { I.rect(0, y - 1, 7, 5, INK); I.rect(1, y, 5, 3, R[n - 2]); I.hline(1, 5, y, R[n]); I.hline(1, 5, y + 2, R[1]); } }); };
export const hangtop = (skin) => { const m = FIT[skin]; return make(20, 12, 10, 1, (K) => { bar(K, 2, 1, 16, 4, m, 5, { bev: 1.2 }); K.slab([[6, 4], [14, 4], [12, 10], [8, 10]], m, { z: 7, bev: 1.2, h: 1.6 }); rivet(K, FR[skin], 3, 2); rivet(K, FR[skin], 15, 2); }, { sd: 6, only: (x, y) => y > 0 }); };
export const hangfoot = (skin) => { const m = FIT[skin]; return make(18, 18, 9, 4, (K) => { bar(K, 4, 2, 10, 13, m, 6, { bev: 1.4, h: 2 }); rivet(K, FR[skin], 5, 9); rivet(K, FR[skin], 11, 9); knob(K, 9, 4.5, 2.6, m, 9, { bev: 1.4 }); }, { sd: 7 }); };   // (the clip about the rail)

// the beam a swing's chains hang from: turned pins at either end, a bearing in the middle. Origin: its middle, its top
export const reach = (w) => (w > 2 ? w * 8 - 6 : w * 8 - 4);
export function yoke(skin, w) { const h = reach(w), cx = h + 10, y = 5, k = KIT[skin], m = FIT[skin], R = FR[skin]; return make(cx * 2, 24, cx, y, (K) => {
  bar(K, cx - h - 5, y, h * 2 + 10, 7, skin === 'stone' ? MT.oak : k.body, 5, { bev: 1.8, h: 2.6 }); if (h > 9) for (const s of [-1, 1]) K.slab([[cx + s * 5, y - 2], [cx + s * 9, y - 2], [cx + s * 9, y + 9], [cx + s * 5, y + 9]].sort((a, b) => 0), m, { z: 8, bev: 1, h: 1.4 });
  bar(K, cx - 6, y - 3, 12, 13, m, 9, { bev: 1.6, h: 2.4 }); knob(K, cx, y + 3.5, 3.6, skin === 'brass' ? MT.blued : skin === 'gilt' ? MT.giltL : MT.ironL, 13, { bev: 1.6, h: 2 });
  for (const s of [-1, 1]) { bar(K, cx + s * h - 3, y - 1, 6, 9, m, 9, { bev: 1.2, h: 1.8 }); ring(K, cx + s * h, y + 8.5, 3.2, 1.7, m, 10); }
}, { sd: w + 8 }); }

// a beam from wall to wall, a tile of it at a time (four hands), and the corbel that takes its end. Origin: the top left, y its foot
export function beamtile(skin, v) { const wood = skin === 'oak' || skin === 'stone' || skin === 'gilt', R = wood ? E.wood : FR[skin], n = R.length - 1; return flat(16, 14, 0, 14, (I) => { for (let x = 0; x < 16; x++) for (let y = 0; y < 14; y++) { let c;
  if (wood) { const X = x + v * 16, g = vnoise(X / 11, y / 1.15, 61), k = y === 0 || y === 13 ? -1 : y === 1 ? 5 : y === 2 ? 4 : y < 6 ? 3 : y < 11 ? 2 : 1; c = k < 0 ? INK : R[clamp(k + (y > 2 && y < 12 ? (g > 0.68 ? 1 : g < 0.3 ? -1 : 0) : y === 1 && vnoise(X / 5, 3, 62) > 0.66 ? -1 : 0), 0, n)]; }
  else { const k = y === 0 || y === 13 ? -1 : y === 1 ? n : y === 2 ? n - 1 : y === 3 ? n - 3 : y === 4 ? 0 : y < 10 ? max(1, n - 4) : y === 10 ? n - 1 : y === 11 ? n - 2 : n - 3; c = k < 0 ? INK : R[max(0, k)]; } I.px(x, y, c); }
  if (!wood) { const b = v & 1 ? 10 : 4; I.rect(b, 6, 2, 2, R[n - 1]); I.px(b, 6, R[n]); I.px(b + 1, 7, R[1]); if (v & 1) { I.vline(2, 5, 9, R[n - 2]); I.vline(3, 5, 9, R[0]); } }
  else if (v === 2) { I.rect(6, 0, 5, 14, INK); I.rect(7, 1, 3, 12, E.iron[3]); I.hline(7, 9, 1, E.iron[5]); I.vline(9, 2, 12, E.iron[4]); I.vline(7, 3, 12, E.iron[2]); I.rect(8, 6, 1, 2, E.iron[5]); } }); }
export const corbel = (skin) => { const warm = skin === 'gilt' || skin === 'brass'; return make(24, 26, 1, 14, (K) => { const m = { ...MT.stone, R: warm ? E.hall : ST }; K.slab([[1, 12], [18, 12], [18, 16], [13, 18], [9, 23], [5, 25], [1, 25]], m, { z: 8, bev: 1.8, h: 2.6 }); K.slab([[1, 0], [5, 0], [5, 14], [1, 14]], m, { z: 10, bev: 1.4, h: 2 }); }, { sd: 9 }); };   // (at its left end)

// a hub, eight bolts round it, a place on being an eighth of a bolt's way to the next. Origin: its middle
export function hub(skin, f) { const c = 17, m = skin === 'oak' || skin === 'stone' ? MT.iron : KIT[skin].body, R = FR[skin], a = (f * TAU) / 32; return make(34, 34, c, c, (K) => {
  K.slab(disc(c, c, 13.4), skin === 'oak' || skin === 'stone' ? MT.oak : KIT[skin].low, { box: box(c, c, 14), z: 5, bev: 2, h: 2.6, uv: (x, y) => { const X = x - c, Y = y - c; return [X * cos(a) + Y * sin(a), -X * sin(a) + Y * cos(a)]; } }); ring(K, c, c, 13.8, 3, m, 8);
  for (let i = 0; i < 8; i++) { const q = a + (i * TAU) / 8; knob(K, c + cos(q) * 9.1, c + sin(q) * 9.1, 1.7, skin === 'brass' ? MT.blued : skin === 'green' ? MT.brass : m, 11, { bev: 1.1, h: 1.6, t: 0.3 }); }
  K.slab(disc(c, c, 6.4), m, { box: box(c, c, 7), z: 11, bev: 2, h: 3 }); K.slab([0, 1, 2, 3].map((i) => [c + cos(a * 1 + (i * TAU) / 4 + TAU / 8) * 3.6, c + sin(a + (i * TAU) / 4 + TAU / 8) * 3.6]), skin === 'brass' ? MT.blued : skin === 'gilt' ? { ...MT.red, b: 3 } : MT.ironL, { z: 15, bev: 1.4, h: 2 });
}, { sd: 11 }); }
// the hoop that ties a wheel's arms together, 44 px out
export function rim(skin) { const r = 46, c = r + 3, m = skin === 'stone' ? MT.oak : skin === 'oak' ? MT.oak : KIT[skin].body; return make(c * 2, c * 2, c, c, (K) => { K.field(box(c, c, r), (x, y) => { const d = hypot(x + 0.5 - c, y + 0.5 - c); return d < r && d >= r - 5; }, (x, y) => { const d = hypot(x + 0.5 - c, y + 0.5 - c); return 4 + 2.2 * min(1, (r - d) / 1.4, (d - r + 5) / 1.4); }, m, { uv: (x, y) => [atan2(y + 0.5 - c, x + 0.5 - c) * r, hypot(x + 0.5 - c, y + 0.5 - c)] }); }, { sd: 12 }); }

// ---------------------------------------------------------------- a chain, link by link, at eight leans (0 plumb, by twenty-two and a half degrees); 0 a link seen flat, 1 on edge.
// Set by hand at each lean, 6 px from one to the next; a rope the same way, by its twist
export function link(mt, a, k) { const th = (a * PI) / 8, c = cos(th), s = sin(th), R = RAMP[mt], n = R.length - 1, X = 6, Y = 6, rope = mt === 'rope'; return flat(13, 13, X, Y, (I) => {
  // (u along the chain, v across it)
  const uv = (x, y) => { const p = x - X, q = y - Y; return [p * s + q * c, p * c - q * s]; }, on = (x, y) => { const [u, v] = uv(x, y); if (rope) return abs(u) < 2.6 && abs(v) < 1.6 ? 1 : 0; if (k) return abs(u) < 4.1 && abs(v) < 0.8 ? 1 : 0; const o = (abs(u) / 4.4) ** 2.6 + (abs(v) / 2.45) ** 2.6; return o < 1 ? ((abs(u) / 2.5) ** 2 + (abs(v) / 0.75) ** 2 < 1 ? 2 : 1) : 0; };
  for (let y = 0; y < 13; y++) for (let x = 0; x < 13; x++) { const o = on(x, y); if (!o) { if (on(x - 1, y) === 1 || on(x + 1, y) === 1 || on(x, y - 1) === 1 || on(x, y + 1) === 1) I.px(x, y, INK); continue; } if (o === 2) { I.px(x, y, INK); continue; }
    const [u, v] = uv(x, y), l = (x - X) * 0.7 - (y - Y) * 0.5; I.px(x, y, rope ? R[mod(round(u + v * 1.4 + (k ? 2.5 : 0)), 5) < 2 ? 1 : v * c - 0 > 0.3 ? 4 : 3] : k ? R[l > 0.4 ? n - 1 : n - 2] : R[l > 1.1 ? n : l > -1 ? n - 1 : max(1, n - 3)]); } }); }
export const LINKS = ['iron', 'brass', 'gilt', 'green', 'rope'];

// the ring three chains meet in, and three turns of rope thrown over a bough. Origins: its middle; the bough's foot
export const shackle = (skin) => make(16, 16, 8, 8, (K) => { ring(K, 8, 8, 4.6, 2.2, FIT[skin], 12); knob(K, 8, 4.4, 2, FIT[skin], 15, { bev: 1.2 }); }, { sd: 13 });
export const knot = () => flat(18, 24, 9, 15, (I) => { const Q = RAMP.rope; for (let y = 1; y < 16; y++) for (let x = 4; x < 14; x++) { const u = mod(x - floor(y / 5), 3), end = y === 1 || y === 15; if ((x === 4 && y > 12) || (x === 13 && y < 3)) continue; I.px(x, y, Q[end ? (y === 1 ? 4 : 1) : u === 0 ? 1 : u === 1 ? 2 : x > 9 ? 4 : 3]); } I.rect(7, 16, 5, 4, Q[2]); I.vline(10, 16, 19, Q[4]); I.vline(11, 16, 19, Q[3]); I.hline(7, 11, 17, Q[1]); I.vline(6, 16, 21, Q[2]); I.vline(5, 17, 22, Q[3]); I.px(5, 23, Q[1]); }, { line: true });
