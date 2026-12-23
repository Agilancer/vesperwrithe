// The lantern slides of the prologue (src/prologue.js): what Gribb shows while Lord Velscour tells how Lord Straker came to
// Bellmourn. Each is a picture 288 x 160, painted with the town's own tools (tools/art/town_light.mjs: stones, slates and
// timbers laid as surfaces and lit by the moon and the lamps) and then brought down to a slide's few colours (src/tint.js). One of
// them keeps all of its own: the morning.
// The floor he stands on is at FLOOR in every slide with a man in it.
import { Img, C, clamp, lerp, hash, rng, vnoise, grid } from './px.mjs';
import { ENV as E, FOLK as F, ARMS as A, HERO as H, BOSSES_4 as Q, INK } from './palette.mjs';
import { Town, M, ST, OAK, GD, BZ, SLATE } from './town_light.mjs';
import { inRect, lantern as wallLamp } from './town_build.mjs';
import { rect as quad, disc, worn, inPoly, foot } from './woods_works.mjs';
import { house, tone, stuff, blank, NW, SKIES } from './town_sky.mjs';
import * as G from './town_goods.mjs';
import { fir, deadOak } from './town_yards.mjs';
import { paintTown } from './bellmourn.mjs';
import { shelves, wing, drape } from './town_lodge.mjs';
import { sky as nightSky, clouds, mountains, treeline, farCastle } from './env.mjs';
import { SKIES as PHOBOS } from './phobos/skyline.mjs';
import { parts as vista } from './packs/dawnvista.mjs';
import { Vol } from './straker/raster.mjs';
import { slideTone } from '../../src/tint.js';
import { ROOMS } from '../../src/rooms.js';
const { sin, cos, abs, max, min, floor, ceil, round, hypot, atan2, PI } = Math, turn = G.turn;
export const SW = 288, SH = 160, FLOOR = 138;
const SKY = E.sky, FL = E.flame;

const rgb = (c) => [c & 255, (c >> 8) & 255, (c >> 16) & 255], pack = ([r, g, b]) => (0xff000000 | (b << 16) | (g << 8) | r) >>> 0;
export const slide = (I, o = {}) => I.recolor((c) => pack(slideTone(...rgb(c), o)));
const pane = () => ({ W: SW, H: SH, FLY: FLOOR, back: new Img(SW, SH), tiles: new Img(SW, SH), front: new Img(SW, SH), lamps: [], lights: [], smoke: [], moon: 1 });
const over = (I, J, x = 0, y = 0) => { I.blit(J, round(x), round(y)); return I; };
// the night: the game's own, with the moon where the slide wants it
const night = (mx, my, r = 13, o = {}) => { const I = nightSky(SW, SH, { moonX: mx, moonY: my, moonR: r }); if (o.bars) over(I, clouds(SW, 60, o.bars, { lift: 1 }), 0, o.cy ?? 20); return I; };
// ground at the foot of a picture: turf over earth, its lip lit
function turf(I, y0, sd = 3, o = {}) { for (let x = 0; x < SW; x++) { const y = y0 + (o.roll ? round(sin(x / 31 + sd) * o.roll) : 0); for (let j = y; j < SH; j++) { const d = j - y, n = vnoise(x / 7, j / 3, sd); I.px(x, j, d < 1 ? E.grass[3] : d < 3 ? E.grass[n > 0.5 ? 2 : 1] : ST[n > 0.62 ? 2 : n > 0.35 ? 1 : 0]); } if (hash(x, sd) < 0.3) { const h = 1 + floor(hash(x, sd + 1) * 3); for (let j = 1; j <= h; j++) I.px(x, y - j, E.grass[j === h ? 3 : 2]); } } return I; }

// ---------------------------------------------------------------- his house, on its lake
// (small, a good way off: ch the courses, everything at half a man's scale)
const HS = { wall: stuff([ST[0], ST[1], ST[2], ST[3], ST[4], ST[5]], 2.2, 2.4), roof: stuff([SLATE[0], SLATE[1], SLATE[2], SLATE[3], SLATE[4], SLATE[5]], 2.3, 2.8), wood: stuff([OAK[0], OAK[0], OAK[1], OAK[2]], 0.9, 1.6), trim: stuff([ST[2], ST[3], ST[4], ST[5], ST[6]], 2, 2.6) };
export const READ = { x: 151, y: 72, w: 13, h: 18 };   // the lit window he reads in, in the slide
export function manor(P, x, yb, lit = 1) {
  const w = 128, K = new Town(P, x - 8, 0, w + 24, yb + 2), X = 8, f = yb;
  if (lit) P.lamps.push({ x: x + 60, y: yb - 36, z: 20, r: 42, k: 0.9 });
  const win = (a, b, ww, hh, on, z = 3) => { K.slab(quad(a - 2, b - 2, ww + 4, hh + 4), HS.trim, { z, bev: 0.8 }); K.glow(inRect(a, b, ww, hh), [a, b, a + ww, b + hh], (p, q) => ((floor(p - a) % 5 === 4 || floor(q - b) % 6 === 5) ? (on ? OAK[2] : ST[0]) : on ? (q - b < hh * 0.3 ? FL[2] : FL[3]) : SKY[hash(p >> 1, q >> 1) > 0.7 ? 4 : 2]), z + 1); };
  // the long range, its slates, the porch end; a tower at the lake end with a cap on it
  K.stones(inRect(X, f - 44, 96, 44), [X, f - 44, X + 96, f], HS.wall, { ch: [4, 6], cl: [6, 12], seed: 4, z: 0, gone: 0 });
  K.rows((a, b) => { const v = (f - 43 - b) / 26; return v >= 0 && v < 1 && a >= X - 3 && a < X + 98; }, [X - 3, f - 69, X + 98, f - 43], HS.roof, { rh: 3, w: [4, 7], z: 3, ty: -0.2, tone: 1.1, seed: 9 }); K.timber(X - 3, f - 69, X + 98, f - 69, 2, HS.trim, { z: 5, wob: 0, rough: 0 }); K.slab(quad(X - 4, f - 44, 103, 2.6), HS.trim, { z: 6, bev: 0.8, t: -0.6 });
  for (const [a, h] of [[20, 18], [70, 22]]) { K.stones(inRect(X + a, f - 70 - h, 9, h + 8), [X + a, f - 70 - h, X + a + 9, f - 60], HS.wall, { ch: [3, 5], cl: [4, 8], seed: a, z: 6, gone: 0 }); K.slab(quad(X + a - 1, f - 72 - h, 11, 3), HS.trim, { z: 9, bev: 0.8 }); for (const c of [1, 5.4]) K.slab(quad(X + a + c, f - 76 - h, 3, 5), HS.trim, { z: 8, bev: 0.7, t: -0.4 }); }
  { const g = X + 46, hw = 17, e = f - 42; K.stones((a, b) => a > g - hw && a < g + hw && b < f && b > e - 27 * (1 - abs(a + 0.5 - g) / hw), [g - hw, e - 28, g + hw, f], HS.wall, { ch: [4, 6], cl: [6, 11], seed: 14, z: 5, gone: 0 }); for (const s of [-1, 1]) K.timber(g + s * (hw + 2.4), e + 3, g, e - 29, 3, HS.trim, { sq: 1, z: 10, wob: 0, rough: 0, t: s > 0 ? 0.6 : -0.6 }); }
  { const tx = X + 100, tw = 25, th = 80; K.stones(inRect(tx, f - th, tw, th), [tx, f - th, tx + tw, f], HS.wall, { ch: [4, 6], cl: [6, 11], seed: 21, z: 8, gone: 0 }); K.tint((a, b, z) => (a >= tx && a < tx + tw && b > f - th && z > 6 ? (a - tx > tw * 0.7 ? 0.8 : a - tx < tw * 0.3 ? -0.9 : 0) : 0)); K.rows((a, b) => { const v = (f - th - b) / 36; return v >= 0 && v < 1 && abs(a + 0.5 - tx - tw / 2) < (tw / 2 + 3) * (1 - v); }, [tx - 4, f - th - 36, tx + tw + 4, f - th], HS.roof, { rh: 3, w: [3, 6], z: 12, seed: 25, tone: 1 }); K.timber(tx + tw / 2, f - th - 43, tx + tw / 2, f - th - 33, 1.6, HS.trim, { z: 13, wob: 0 }); K.slab(quad(tx - 2, f - th - 1, tw + 4, 3), HS.trim, { z: 14, bev: 1 }); win(tx + 9, f - th + 12, 7, 11, 0, 10); win(tx + 9, f - 44, 7, 11, 0, 10); }
  // the windows: one burns
  win(X + 40, f - 36, 13, 18, lit, 7); for (const a of [6, 76]) win(X + a, f - 34, 9, 14, 0, 2); win(X + 42, f - 60, 8, 8, 0, 7); win(X + 24, f - 34, 5, 14, 0, 2);
  K.slab(quad(X + 62, f - 22, 11, 22), HS.wood, { z: 3, bev: 1 }); K.slab(quad(X + 60, f - 25, 15, 3), HS.trim, { z: 6, bev: 0.8 });
  K.put('back', { tidy: true }); return [x + 40, yb - 36];
}
export function lake() {
  const P = pane(), I = P.back, W0 = 112; over(I, night(236, 34, 14, { bars: [[4, 22, 90, 5, 8, 3], [40, 16, 52, 4, 6, 2], [150, 40, 120, 5, 8, 3], [196, 34, 60, 4, 6, 2]], cy: 12 }));
  over(I, mountains(SW, 62, 3), 0, 46); over(I, treeline(SW, 50, 17, { ramp: [SKY[1], SKY[2], SKY[3], SKY[4]], base: 1, gap: 9, hMin: 12, hVar: 12, ground: 8, roll: 3 }), 0, 66);
  for (let x = 0; x < SW; x++) { const y = 106 + round(sin(x / 37) * 2); for (let j = y; j < W0; j++) I.px(x, j, j === y ? E.grass[3] : ST[1]); }
  for (const [x, h] of [[92, 38], [80, 30], [68, 22], [254, 42], [268, 34], [280, 26]]) fir(I, x, 108, h, 3 + x, { far: 1 });
  manor(P, 111, 108);
  // the water: all of that upside down, broken into rows, darker, the lit window running down it
  const S = Img.from(I); for (let y = W0; y < SH; y++) for (let x = 0; x < SW; x++) { const d = y - W0, sy = W0 - 2 - floor(d * 1.5), w = floor(d / 2), off = round(sin(w * 1.9 + x / 60) * (0.6 + d * 0.06)) + ((w * 7) % 5 === 0 ? 2 : 0); let c = sy > 0 ? S.get(clamp(x + off, 0, SW - 1), sy) : SKY[1]; const [r, g, b] = rgb(c), l = r * 0.3 + g * 0.59 + b * 0.11, hot = r > 200 && b < 120; I.px(x, y, hot ? (w % 2 ? FL[1] : FL[2]) : l > 150 ? SKY[7] : l > 66 ? SKY[4] : l > 38 ? SKY[3] : SKY[d < 3 ? 1 : 2]); }
  for (let k = 0; k < 26; k++) { const y = W0 + 3 + floor(hash(k, 5) * 42), x = floor(hash(k, 6) * SW), L = 8 + floor(hash(k, 7) * 22 * (y - W0) / 30); for (let a = 0; a < L; a++) if (x + a < SW) I.px(x + a, y, SKY[a > L * 0.3 && a < L * 0.7 ? 6 : 5]); }
  // a jetty and a boat nobody has taken out
  { const K = new Town(P, 20, 100, 90, 40); for (const a of [8, 30, 52]) K.timber(a, 10, a, 28, 3, M.oakD, { z: 2, wob: 0 }); for (let a = 2; a < 66; a += 5) K.slab(quad(a, 12, 4.4, 3), M.plank, { z: 6, bev: 0.8 }); K.slab([[50, 24], [84, 22], [79, 32], [56, 32]], M.oak, { z: 8, bev: 2, h: 3 }); K.timber(50, 24, 85, 22, 1.6, M.pale, { z: 11, wob: 0 }); K.put(); }
  return I;
}
// ---------------------------------------------------------------- the bottom of the garden: three stones, one of them small
export const STONES = [150, 194, 232];
const stone = (P, x, h, w, sd) => { const K = new Town(P, x - 20, FLOOR - h - 6, 40, h + 8), c = 20, f = h + 6; K.slab(worn((a, b) => { const v = b - 6, r = w / 2, u = abs(a + 0.5 - c); return b < f && u < r && (v > r * 0.8 || (u / r) ** 2 + ((r * 0.8 - v) / (r * 0.8)) ** 2 < 1); }, sd, 0.5), M.dressed, { box: [c - w, 0, c + w, f], z: 4, bev: 2, h: 3 }); K.carve((a, b) => { const v = b - 6; return b < f - h * 0.35 && abs(a + 0.5 - c) < w / 2 - 4 && v > h * 0.3 && (b % 4) < 1.2 && hash(b, a >> 2, sd) > 0.25; }, 1, { box: [c - w, 0, c + w, f], t: -1 }); K.put('back', { tidy: false }); };
export function garden(fresh) {
  const P = pane(), I = P.back; over(I, night(46, 30, 12, { bars: [[90, 20, 120, 5, 8, 3], [140, 13, 60, 4, 6, 2], [0, 38, 70, 4, 7, 3]], cy: 14 }));
  over(I, treeline(SW, 66, 29, { ramp: [SKY[1], SKY[2], SKY[3], SKY[4]], base: 1, gap: 11, hMin: 18, hVar: 18, ground: 14, roll: 4 }), 0, 66);
  manor(P, -12, 124); turf(I, FLOOR - 12, 7, { roll: 2 });
  { const K = new Town(P, 96, FLOOR - 40, 200, 42), f = 34; K.stones((a, b) => b > f - 24 + sin(a / 9) * 1.4 && b < f && (a < 22 || a > 44), [0, 6, 200, f], M.mossy, { ch: [5, 8], cl: [8, 17], seed: 12, z: 0, tone: 0.6 }); for (const a of [20, 46]) K.slab(quad(a - 4, f - 31, 9, 31), M.dressed, { z: 6, bev: 2, h: 3 }); K.put(); }
  deadOak(P, 268, FLOOR - 2, 118); turf(I, FLOOR, 4);
  stone(P, STONES[0], 32, 22, 3); stone(P, STONES[1], 30, 20, 5); stone(P, STONES[2], 21, 15, 8);
  for (const [i, x] of STONES.entries()) { const w = i === 2 ? 12 : 17, h = fresh ? 7 : 2; for (let a = -w; a <= w; a++) { const y = round(FLOOR + 1 - h * Math.sqrt(max(0, 1 - (a / w) ** 2))); for (let j = y; j <= FLOOR + 1; j++) I.px(x + a, j, fresh ? E.wood[j === y ? 4 : vnoise((x + a) / 2.4, j / 2, 6) > 0.55 ? 3 : 2] : E.grass[j === y ? 3 : 2]); } }
  return I;
}
// ---------------------------------------------------------------- the hall: his chair, his fire, his books, his door
export const CHAIR = 86, DOOR = 236;
export function hall(books) {
  const P = pane(), I = P.back; P.moon = 0.34; P.lamps.push({ x: 40, y: FLOOR - 16, z: 20, r: 118, k: 1.5, key: 2 }, { x: 128, y: FLOOR - 42, z: 22, r: 70, k: 1 });
  { const K = new Town(P, 0, 0, SW, FLOOR); K.field([0, 0, SW, FLOOR], () => true, () => -12, M.oakD, { t: -0.6, uv: (a, b) => [b, a] }); for (let x = 0; x < SW; x += 34) { K.slab(quad(x, 0, 6, FLOOR), M.oak, { z: -4, bev: 1.6 }); } for (const y of [18, 74]) K.slab(quad(0, y, SW, 5), M.oak, { z: -2, bev: 1.4 });
    shelves(K, 118, 10, 62, FLOOR, 5, []); shelves(K, 180, 10, 34, FLOOR, 8, []);
    // the chimney-breast: stone, a black hood of an arch, the fire's own mouth left dark (it burns live)
    K.stones((a, b) => a < 74, [0, 0, 74, FLOOR], M.stone, { ch: [8, 12], cl: [13, 25], seed: 3, z: 2 }); K.slab(quad(-2, 78, 80, 7), M.dressed, { z: 14, bev: 2, h: 3 }); K.slab(quad(0, 84, 74, 3), M.oak, { z: 10, bev: 1 });
    K.glow((a, b) => b < FLOOR && b > 92 && a > 10 && a < 62 && (b > 104 || ((a - 36) / 26) ** 2 + ((104 - b) / 14) ** 2 < 1), [10, 90, 62, FLOOR], (a, b) => (b > 128 ? E.firestone[1] : ST[0]), -10);
    K.put(); }
  // over the shelf: a man, a woman and a small one, in oils (the ones in the garden)
  { const K = new Town(P, 12, 26, 52, 48); K.slab(quad(4, 4, 42, 36), { R: E.gold, b: 1.9, amp: 3, tex: 'none' }, { z: 20, bev: 3, h: 3 }); K.glow(inRect(9, 9, 32, 26), [9, 9, 41, 35], (a, b) => { const in1 = (cx, cy, r, R) => hypot(a + 0.5 - cx, (b + 0.5 - cy) * 0.9) < r, body = (cx, top, w) => b > top && abs(a + 0.5 - cx) < w * min(1, 0.55 + (b - top) / 9); if (in1(18, 17, 3)) return F.cream[a > 18 ? 3 : 2]; if (in1(30, 18, 3)) return F.cream[a > 30 ? 3 : 2]; if (in1(24.4, 25, 2.4)) return F.cream[a > 24 ? 3 : 2]; if (body(24.4, 27, 4)) return A.plum ? A.plum[3] : ST[3]; if (body(18, 20, 6)) return ST[2]; if (body(30, 21, 6)) return ST[4]; return ST[(a + b) % 9 < 2 ? 1 : 0]; }, 22); K.put('back', { tidy: false }); }
  // the door, with its iron
  { const K = new Town(P, DOOR - 24, FLOOR - 86, 50, 88), c = 24, f = 86; K.slab(quad(c - 20, f - 80, 40, 80), M.dressed, { z: 6, bev: 2 }); K.slab(quad(c - 14, f - 72, 28, 72), M.oak, { z: 9, bev: 1.4 }); for (let a = c - 14; a < c + 14; a += 7) K.carve(quad(a, f - 72, 1, 72), 1.2, { t: -0.8 }); for (const b of [f - 60, f - 16]) { K.slab(quad(c - 14, b, 22, 3.4), M.iron, { z: 13, bev: 1 }); } K.slab(disc(c + 9, f - 36, 2.8), M.iron, { box: [c + 5, f - 40, c + 13, f - 32], z: 14 }); K.put('back', { tidy: false }); }
  { const K = new Town(P, 0, FLOOR, SW, 22); for (let y = 0, i = 0; y < 22; i++) { const h = 5 + i * 2; for (let x = -20 + (i * 37) % 30; x < SW; x += 62) K.slab(quad(x, y, 61, h - 0.6), M.plank, { z: 2, bev: 0.9, h: 1, t: hash(x, i) * 0.8 - 0.4 }); y += h; } K.put(); }
  if (books) { const K = new Town(P, 96, 0, 140, FLOOR), r = rng(9), T = [H.leather, F.indigo, F.olive, F.ochre, A.crimson, F.cream].map((R) => ({ R, b: R === F.cream ? 2.4 : 1.7, amp: 2.6, tex: 'cloth' })); for (const [x, n] of [[14, 12], [36, 19], [58, 9], [70, 24], [92, 15], [108, 7]]) { let y = FLOOR; for (let i = 0; i < n; i++) { const h = 3 + floor(r() * 3), w = 15 + floor(r() * 7), dx = round((r() - 0.5) * 5); y -= h; K.slab(quad(x + dx - w / 2, y, w, h), T[floor(r() * T.length)], { z: 6 + r() * 3, bev: 1.2, h: 1.6 }); if (r() < 0.4) K.slab(quad(x + dx + w / 2 - 3, y + 1, 2.6, h - 2), T[5], { z: 11 }); } } K.put(); }
  return I;
}
// the wing chair by itself (he sits in it: its near wing goes over him)
export function chair() { const P = pane(); P.moon = 0.4; P.lamps.push({ x: 0, y: FLOOR - 16, z: 20, r: 110, k: 1.4, key: 2 }); wing(P, 60, FLOOR); const b = P.back.bounds(); return { img: P.back.crop(b.x, b.y, b.w, b.h).flipX(), ox: b.w >> 1, oy: FLOOR - b.y }; }
// ---------------------------------------------------------------- the road east: the far country, and the near ground, which goes by
export const ROADW = 576;
export function roadFar() { const I = night(210, 32, 15, { bars: [[20, 30, 110, 5, 8, 3], [60, 24, 50, 4, 6, 2], [180, 46, 100, 5, 8, 3]], cy: 10 }); over(I, mountains(SW, 74, 8), 0, 50); over(I, treeline(SW, 48, 41, { ramp: [SKY[1], SKY[2], SKY[3], SKY[4]], base: 1, gap: 8, hMin: 10, hVar: 12, ground: 14, roll: 5 }), 0, 86); for (let x = 0; x < SW; x++) for (let y = 128; y < SH; y++) I.px(x, y, ST[0]); return I; }
export function roadNear() {
  const P = { ...pane(), W: ROADW, back: new Img(ROADW, SH), tiles: new Img(ROADW, SH), front: new Img(ROADW, SH) }, I = P.back;
  deadOak(P, 86, FLOOR, 128); G.fence(P, 150, 246, FLOOR, { h: 28 }); G.milestone(P, 300, FLOOR, { h: 26 }); deadOak(P, 408, FLOOR, 104); G.fence(P, 452, 520, FLOOR, { h: 26 });
  for (let x = 0; x < ROADW; x++) for (let j = FLOOR; j < SH; j++) { const d = j - FLOOR, n = vnoise((x % ROADW) / 8, j / 2.6, 5); I.px(x, j, d < 1 ? E.earth ? E.earth[E.earth.length - 1] : E.wood[4] : d < 3 ? E.wood[3] : E.wood[n > 0.6 ? 2 : n > 0.3 ? 1 : 0]); }
  for (let k = 0; k < 40; k++) { const x = floor(hash(k, 3) * ROADW), y = FLOOR + 4 + floor(hash(k, 4) * 14), L = 5 + floor(hash(k, 5) * 16); for (let a = 0; a < L; a++) if (x + a < ROADW) I.px(x + a, y, E.wood[3]); }
  return I;
}
// ---------------------------------------------------------------- Bellmourn: the hill of roofs, the minster, the wall with one lamp lit
export const GATEX = 226;
export function town() {
  const P = pane(), I = P.back; over(I, night(60, 30, 15, { bars: [[96, 30, 100, 5, 8, 3], [140, 23, 60, 4, 6, 2], [0, 48, 60, 4, 7, 3]], cy: 8 }));
  over(I, SKIES.bm_minster(), 104, -6); over(I, SKIES.bm_hill().crop(330, 0, SW, 190), 0, 40);
  P.lamps.push({ x: GATEX - 30, y: FLOOR - 56, z: 22, r: 78, k: 1.4 });
  { const K = new Town(P, 0, 40, SW, FLOOR - 40), f = FLOOR - 40, wt = f - 46; K.stones((a, b) => b >= wt, [0, wt, SW, f], M.mossy, { ch: [7, 11], cl: [12, 23], seed: 6, z: 0, tone: 0.5 }); for (let a = 3; a < SW; a += 17) K.slab(quad(a, wt - 9, 11, 10), M.stone, { z: 2, bev: 1.8, h: 2 });
    // the gatehouse: two drums and the arch between them
    K.stones(inRect(GATEX - 24, wt - 30, 50, f - wt + 30), [GATEX - 24, wt - 30, GATEX + 26, f], M.stone, { ch: [7, 10], cl: [11, 20], seed: 16, z: 8 }); for (let a = GATEX - 25; a < GATEX + 24; a += 13) K.slab(quad(a, wt - 38, 9, 10), M.stone, { z: 11, bev: 1.8, h: 2 }); K.slab(quad(GATEX - 27, wt - 30, 56, 3.4), M.dressed, { z: 14, bev: 1.2 });
    // (through it: the dark of the arch, then the street beyond with two windows lit)
    const roofs = (a) => 11 + (a < GATEX - 1 ? 8 - abs(a - GATEX + 6) * 1.1 : 12 - abs(a - GATEX - 5) * 1.3);
    K.glow((a, b) => { const u = abs(a + 0.5 - GATEX - 1), v = f - b; return v > 0 && u < 15 && v < 40 + Math.sqrt(max(0, 225 - u * u)); }, [GATEX - 16, f - 58, GATEX + 18, f], (a, b) => { const u = abs(a + 0.5 - GATEX - 1), v = f - b; if (u > 11 || v > 34 + Math.sqrt(max(0, 121 - u * u))) return ST[u > 13 ? 1 : 0]; if (v <= 3) return ST[v < 2 ? 3 : 2]; if (((a - GATEX + 7) >>> 0 < 3 && v > 8 && v < 13) || ((a - GATEX - 4) >>> 0 < 3 && v > 10 && v < 16)) return FL[3]; return v < roofs(a) + 3 ? ST[1] : SKY[v > 32 ? 2 : 3]; }, 0); K.put(); }
  { const K = new Town(P, GATEX - 42, FLOOR - 72, 30, 40); wallLamp(K, 12, 10, {}); K.put('back', { tidy: false }); }
  turf(I, FLOOR, 11); return I;
}
// ---------------------------------------------------------------- his bed at the Tolling Bell: the room itself (he will wake in it)
export const BED = { x: 0, y: 42 };   // where the slide's corner lies in the room
export function bedroom() { const R = paintTown(ROOMS.bellmourn_lodge), I = new Img(SW, SH); for (const l of [R.back, R.tiles]) if (l) I.blit(l, -BED.x, -BED.y);
  for (let y = 0; y < SH; y++) for (let x = 250; x < SW; x++) { const c = I.get(x, y), a = c & 255, b = (c >> 8) & 255; if (a > 150 && a > b * 1.1) I.px(x, y, GREY[4]); } return I; }   // (the stair's lit rail, cut off by the edge, burned like a fuse)
// ---------------------------------------------------------------- where he means to go
// One tall picture, looked UP while it is told: the woods at its foot, the city burning behind them, the castle on its crag over it all.
// (the city is painted for colour: blue roofs, wine-red smoke. On a slide they were all one brown, and the fire hung in the air. Its roofs are laid black
// against the smoke, their edges lit, the nearest houses a step up again so that the firs stand before them. Greys, each in the middle of a slide's step)
const GREY = [5, 17, 30, 48, 70, 100].map((v) => (0xff000000 | (v << 16) | (v << 8) | v) >>> 0);
function skylineOf(I) {
  const O = Img.from(I), rgb = (h) => (0xff000000 | (parseInt(h.slice(4), 16) << 16) | (parseInt(h.slice(2, 4), 16) << 8) | parseInt(h.slice(0, 2), 16)) >>> 0, smoke = new Set(['201224', '321c30', '461a16', '6a2818', '92401c'].map(rgb)), air = new Uint8Array(I.w * I.h), q = [];
  for (let x = 0; x < I.w; x++) q.push([x, 0]); while (q.length) { const [x, y] = q.pop(); if (x < 0 || y < 0 || x >= I.w || y > 176 || air[y * I.w + x]) continue; const c = I.get(x, y) >>> 0; if (c && !(smoke.has(c) && (y < 150 || (c !== rgb('321c30') && c !== rgb('201224'))))) continue; air[y * I.w + x] = 1; q.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); }
  const TO = new Map(Object.entries({ 201224: 2, '24223f': 1, '321c30': 2, '14173a': 0, '120a16': 1, 353558: 2, '4a2a3c': 3, '4c4f76': 4, '683f48': 4, '6a7095': 5 }).map(([h, i]) => [rgb(h), GREY[i]])), dim = rgb('321c30');
  for (let y = 0; y < I.h; y++) for (let x = 0; x < I.w; x++) { const c = I.get(x, y) >>> 0; if (!c) continue; if (air[y * I.w + x]) { if (c === dim) O.px(x, y, GREY[3]); else if (c === rgb('201224')) O.px(x, y, GREY[2]); } else if (TO.has(c)) O.px(x, y, TO.get(c)); } return O;
}
export const CLIMBH = 470, CLIMB = { woods: CLIMBH - SH, city: 226, castle: 24 };
export function climb() {
  const I = new Img(SW, CLIMBH), N = nightSky(SW, 260, { moonX: 44, moonY: 34, moonR: 15 }); over(I, N, 0, 0); for (let y = 260; y < CLIMBH; y++) for (let x = 0; x < SW; x++) I.px(x, y, N.get(x, 259));
  over(I, clouds(SW, 60, [[150, 26, 100, 5, 8, 3], [0, 40, 80, 4, 7, 3], [200, 44, 88, 5, 8, 3]], { lift: 1 }), 0, 12);
  over(I, PHOBOS.ph_velscour(), -124, 24); over(I, skylineOf(PHOBOS.ph_city().crop(520, 0, SW, 286)), 0, 184);
  over(I, treeline(SW, 92, 23, { ramp: E.leaf, base: 1, gap: 13, hMin: 30, hVar: 26, ground: 20, roll: 5 }), 0, CLIMBH - 92); return I;
}
// ---------------------------------------------------------------- the morning (the only slide in all its colours), and the same place put out
const CUT = { x: -150, y: -198 };
export const SUNAT = [84 - CUT.x, -104 - CUT.y];
export function morning(day) {
  const V = vista(), I = new Img(SW, SH), put = (n, sx = 0) => { const p = V[n]; if (p) I.blit(p.img, -CUT.x - p.ox + sx, -CUT.y - p.oy); };
  if (day) { put('sky3'); for (const n of ['halo2', 'halo1', 'halo0', 'sun1']) if (V[n]) I.blit(V[n].img, SUNAT[0] - V[n].ox, SUNAT[1] - V[n].oy); put('far'); put('mid'); } else { put('sky0'); put('far0'); put('mid0'); }
  return I;
}
// ---------------------------------------------------------------- the sun, put out: his hand comes down out of the top of the slide
// k: how far his finger and thumb have closed on it (0 apart, 1 shut). Origin: the point where they meet
export function hand(k) {
  const w = 150, h = 150, ox = 78, oy = 118, V = new Vol(w, h, ox, oy), SK = [Q.velSkin[1], Q.velSkin[2], Q.velSkin[3], Q.velSkin[4], A.ivory[4]], CL = F.black, RD = A.crimson, sh = (R, b, cut = [0.02, 0.36, 0.74]) => (q) => { const v = q.nx * 0.42 - q.ny * 0.5 + q.nz * 0.52; return R[clamp(b - 1 + (v > cut[0] ? 1 : 0) + (v > cut[1] ? 1 : 0) + (v > cut[2] ? 1 : 0), 0, R.length - 1)]; };
  const g = 31 * (1 - k), skin = sh(SK, 2), far = sh(SK, 1);
  // the sleeve and its cuff, the wrist, the back of the hand
  V.tube([[34, -122, -6], [27, -92, -4]], [25, 22], sh(CL, 1), 1); V.tube([[28, -95, -3], [25, -85, -2]], [24, 23], (q) => (q.q > 0.72 ? E.gold[3] : q.q < 0.2 ? E.gold[2] : RD[clamp(2 + (q.nx * 0.4 - q.ny * 0.5 + q.nz * 0.5 > 0.4 ? 1 : 0), 0, 4)]), 2);
  V.tube([[24, -90, 0], [19, -72, 0]], [15, 16], skin, 3); V.tube([[20, -74, 0], [12, -58, 2]], [19, 17], skin, 3);
  // the three fingers he is not using, held out of the way as a man does with something hot
  for (const [i, a] of [[0, [[24, -62, -4], [43, -47, -6], [49, -29, -8], [47, -17, -9]]], [1, [[27, -68, -7], [50, -58, -10], [60, -42, -12], [60, -30, -13]]], [2, [[28, -74, -10], [52, -70, -13], [66, -59, -15], [69, -49, -16]]]]) { V.tube(a, [8.4 - i * 0.7, 7.4 - i * 0.7, 6.4 - i * 0.6, 4.4 - i * 0.5], i ? far : skin, 4 + i); const e = a[3], d = a[2]; V.tube([[lerp(d[0], e[0], 0.75), lerp(d[1], e[1], 0.75), e[2] + 5], [e[0], e[1] + 6, e[2] + 5]], [3, 1.6], (q) => A.ivory[q.nx > 0 ? 4 : 3], 4 + i); }
  // the finger and the thumb
  const tip = (s) => [s * g * 0.62 + (s > 0 ? 3.4 : -3.4), -1 - g * 0.1];
  { const [tx, ty] = tip(1); V.tube([[16, -58, 5], [27 + g * 0.25, -36, 7], [lerp(23, 32, 1 - k) * 0.75 + tx * 0.25, -17, 7], [tx, ty - 3, 6]], [9, 8.2, 6.8, 4.6], skin, 8); V.tube([[tx + 3, ty - 9, 11], [tx + 1, ty + 5, 10]], [3.2, 1.8], (q) => A.ivory[q.nx > 0 ? 4 : 3], 8); }
  { const [tx, ty] = tip(-1); V.tube([[6, -64, 6], [-12 - g * 0.3, -44, 9], [-16 - g * 0.42, -24, 9], [tx, ty - 3, 7]], [10.5, 9.2, 8.2, 5.4], skin, 9); V.tube([[tx - 5, ty - 11, 13], [tx - 1, ty + 4, 12]], [3.6, 2], (q) => A.ivory[q.nx > 0 ? 4 : 3], 9);
    // his ring, with the stone in it
    V.tube([[24, -40, 13], [31, -42, 13]], [3, 3], (q) => E.gold[q.ny < -0.2 ? 4 : 3], 10); V.tube([[27.4, -41, 16], [27.6, -41, 16]], [2.6, 2.6], (q) => FL[q.ny < -0.1 ? 3 : 1], 10); }
  const R = V.resolve().img, O = new Img(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = R.get(x, y); if (c) O.px(x, y, c); else if (R.get(x - 1, y) || R.get(x + 1, y) || R.get(x, y - 1) || R.get(x, y + 1)) O.px(x, y, INK); }
  return { img: O, ox, oy };
}
// ---------------------------------------------------------------- the great and terrible sorcerer, as he had himself painted
export const BOXH = 13;   // the box under him (he stands on it: his soles are this much over FLOOR)
export function portrait() {
  const P = pane(), I = P.back; over(I, night(188, 32, 17, { bars: [[60, 34, 120, 6, 9, 3], [180, 40, 108, 6, 9, 3], [120, 22, 70, 4, 7, 2]], cy: 6 })); P.moon = 0.8; P.lamps.push({ x: 120, y: 96, z: 30, r: 96, k: 1.1 });
  over(I, mountains(SW, 90, 12), 0, 58);
  { const K = new Town(P, 0, 0, SW, FLOOR + 1), RB = { R: E.banner && E.banner.length > 4 ? E.banner : F.crimson || A.crimson, b: 1.8, amp: 3, tex: 'cloth' };
    // a column that holds up nothing, and a curtain in the open air
    turn(K, 252, 0, FLOOR - 12, () => 13, M.dressed, { z: 4 }); for (let a = 242; a < 264; a += 5) K.carve(quad(a, 0, 1.4, FLOOR - 14), 1.2, { t: -0.7 }); K.slab(quad(234, FLOOR - 14, 37, 6), M.dressed, { z: 20, bev: 1.6 }); K.slab(quad(230, FLOOR - 8, 45, 8), M.dressed, { z: 22, bev: 1.6 });
    drape(K, 2, 0, FLOOR - 2, 78, 1, 74, RB, 14); K.slab(quad(0, 0, SW, 5), { ...M.gilt, b: 1.7 }, { z: 30, bev: 1.6 }); K.put(); }
  { const K = new Town(P, 0, FLOOR - 1, SW, 24); for (let y = 0, i = 0; y < 23; i++) { const h = 5 + i * 2; for (let x = -20 + (i * 41) % 34; x < SW; x += 44) K.slab(quad(x, y, 43, h - 0.8), M.dressed, { z: 2, bev: 1, h: 1, t: hash(x, i, 3) * 0.8 - 0.4 }); y += h; } K.put(); }
  // the box: a plain crate, its slats, its nails, THIS WAY UP
  { const K = new Town(P, 122, FLOOR - BOXH - 1, 48, BOXH + 2), f = BOXH + 1; for (let i = 0; i < 3; i++) K.slab(quad(4, f - BOXH + i * 4.4, 40, 4), M.pale, { z: 20, bev: 1, t: i === 1 ? -0.3 : 0.2 }); for (const a of [4, 38]) K.slab(quad(a, f - BOXH, 6, BOXH), M.pale, { z: 23, bev: 1 }); K.put();
    for (const [a, b] of [[128, 3], [128, 10], [163, 3], [163, 10]]) I.px(a, FLOOR - BOXH + b, E.iron[1]); for (const x of [139, 151]) for (const [a, b] of [[0, 0], [-1, 1], [0, 1], [1, 1], [-2, 2], [0, 2], [2, 2], [0, 3], [0, 4], [0, 5], [0, 6]]) I.px(x + a, FLOOR - BOXH + 3 + b, OAK[0]); }
  return I;
}
// ---------------------------------------------------------------- page nine hundred and four, with an illustration. man: the picture of him that was engraved
export function page(man) {
  const I = new Img(SW, SH), PC = F.cream, ink = OAK[0], mid = OAK[2]; const edge = (y) => round(sin(y / 23) * 1.4 + sin(y / 7) * 0.6);
  for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) { const l = 22 + edge(y), g = 144 + round(sin(y / 50) * 1), r = SW - 22 + edge(y + 40); if (x < l || x > r || y < 8) { I.px(x, y, H.leather[x < l - 8 || x > r + 8 ? 0 : 1]); continue; } const d = Math.min(abs(x - g), 40), n = vnoise(x / 22, y / 17, 4); I.px(x, y, PC[clamp((d < 3 ? 1 : d < 8 ? 2 : d < 18 ? 3 : 4) - (n > 0.78 ? 1 : 0) - (y < 11 || x < l + 3 || x > r - 3 ? 1 : 0), 0, PC.length - 1)]); }
  // lines of print: words, not rules
  const lines = (x0, x1, y0, n, sd) => { for (let i = 0; i < n; i++) { let x = x0; const end = i === n - 1 ? x0 + (x1 - x0) * 0.55 : x1; let k = 0; while (x < end - 2) { const w = min(3 + floor(hash(k, i, sd) * 9), end - x); for (let a = 0; a < w; a++) { if (hash(x + a, i, sd + 1) < 0.86) I.px(x + a, y0 + i * 6, ink); if (hash(x + a, i, sd + 2) < 0.7) I.px(x + a, y0 + i * 6 + 1, mid); if (hash(x + a, i, sd + 3) < 0.16) I.px(x + a, y0 + i * 6 - 1, ink); if (hash(x + a, i, sd + 4) < 0.1) I.px(x + a, y0 + i * 6 + 2, mid); } x += w + 3; k++; } } };
  lines(56, 130, 24, 4, 1); lines(34, 130, 48, 17, 2);
  // a great initial at the head of it, in red
  { const r = A.crimson, G0 = ['######..', '.##..##.', '.##...##', '.##...##', '.##...##', '.##...##', '.##...##', '.##..##.', '######..']; I.rect(33, 20, 20, 22, r[1]); I.rect(34, 21, 18, 20, r[2]); G0.forEach((row, j) => [...row].forEach((c, i) => { if (c === '#') { I.px(35 + i * 2, 22 + j * 2, PC[4]); I.px(36 + i * 2, 22 + j * 2, PC[4]); I.px(35 + i * 2, 23 + j * 2, PC[4]); I.px(36 + i * 2, 23 + j * 2, PC[3]); } })); }
  // the plate: a ruled frame, a sky of hatching, rays, and him
  const x0 = 160, y0 = 18, w = 98, h = 104; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const e = min(x, y, w - 1 - x, h - 1 - y); if (e === 0 || e === 2) { I.px(x0 + x, y0 + y, ink); continue; } if (e < 4) continue; const a = atan2(y - 54, x - 49), d = hypot(x - 49, y - 54), ray = ((a / PI) * 12 + 24) % 2 < 0.8; if (y > 92) { if (y === 93 || (x + y * 3) % 7 < 3) I.px(x0 + x, y0 + y, y === 93 ? ink : mid); } else if (!ray && d > 28 && (y + (x >> 3)) % 3 === 0) I.px(x0 + x, y0 + y, mid); }
  if (man) { const fx = x0 + 47, fy = y0 + 84; for (let y = 0; y < man.img.h; y++) for (let x = 0; x < man.img.w; x++) { const c = man.img.get(x, y); if (!c) continue; const [r, g, b] = rgb(c), l = r * 0.3 + g * 0.59 + b * 0.11, X = fx + x - man.ox, Y = fy + y - man.oy; if (X < x0 + 4 || X > x0 + w - 5 || Y < y0 + 4) continue; I.px(X, Y, l > 118 ? PC[4] : l > 62 ? ((X + Y) % 2 ? ink : PC[4]) : l > 30 ? (Y % 2 ? ink : mid) : ink); }
    for (let y = 0; y < 9; y++) for (let x = -16; x <= 16; x++) I.px(fx + x, fy + y, y === 0 || y === 8 || abs(x) === 16 || y === 4 ? ink : (x + y) % 5 === 0 ? mid : PC[4]); }
  lines(168, 250, 129, 2, 5);
  // 904
  { const D = { 9: ['###', '#.#', '###', '..#', '###'], 0: ['###', '#.#', '#.#', '#.#', '###'], 4: ['#.#', '#.#', '###', '..#', '..#'] }; [...'904'].forEach((d, i) => D[d].forEach((r, j) => [...r].forEach((c, k) => { if (c === '#') I.px(203 + i * 4 + k, 146 + j, ink); }))); }
  return I;
}
// ---------------------------------------------------------------- somebody reading, in the one lit window: 0 at his page, 1 turning it
export function reader(i) {
  const D = ST[0], d = OAK[1], g = ['....###......', '...#####.....', '...####......', '...#####.....', '....###...ab.', '...####..aab.', '..######.aab.', '..#######aab.', '..########b..', '..########...', '..#######....', '..#######....'], t = ['....###......', '...#####.....', '...####......', '...#####.....', '....###..a.b.', '...####.a..b.', '..######a.ab.', '..#######aab.', '..########b..', '..########...', '..#######....', '..#######....'];
  return { img: grid(i ? t : g, { '#': D, a: F.cream[4], b: d }), ox: 0, oy: 12 };
}
// ---------------------------------------------------------------- Gribb's own machine: a magic lantern in brass and black iron on three legs, a chimney on it, a crank, its eye to the right
// on: its eye lit and light in its seams; slide: the frame of the next picture half in. Origin: the floor between its feet; its eye is at EYE from there
export const EYE = [25, -44];
export function machine(on, slidein) {
  const w = 74, h = 84, P = { W: w, H: h, FLY: h, back: new Img(w, h), tiles: new Img(w, h), front: new Img(w, h), lamps: on ? [{ x: 60, y: h - 44, z: 26, r: 34, k: 1.5 }] : [], moon: 0.8 }, c = 34, f = h - 1, K = new Town(P, 0, 0, w, h), IRN = { ...M.iron, b: 1.9 }, y0 = f - 57;
  for (const [a, b, z] of [[c - 4, c - 17, 0], [c + 4, c + 17, 2], [c, c + 2, 8]]) K.timber(a, f - 28, b, f - 1, 3, M.oak, { sq: 1, z, wob: 0 }); for (const b of [c - 17, c + 17, c + 2]) K.slab(quad(b - 2.4, f - 2.4, 5, 2.4), M.bronze, { z: 10, bev: 1 }); K.slab(quad(c - 13, f - 31, 27, 4), M.oak, { z: 10, bev: 1.4 });
  // the lamp-house, its door with a vent in it, the brass at its corners; a cowl, a chimney bent back
  K.slab(quad(c - 15, y0, 28, 27), IRN, { z: 12, bev: 2, h: 3 }); K.slab(quad(c - 10, y0 + 6, 17, 16), IRN, { z: 15, bev: 1.4, h: 1.4, t: 0.5 }); for (const a of [c - 15, c + 10]) K.slab(quad(a, y0, 3, 27), M.bronze, { z: 17, bev: 1 }); for (const b of [y0 - 1, y0 + 25]) K.slab(quad(c - 16, b, 30, 3), M.bronze, { z: 19, bev: 1 });
  turn(K, c - 2, y0 - 7, y0 - 1, (v) => 7 + v * 6, M.bronze, { z: 8 }); turn(K, c - 2, y0 - 20, y0 - 6, () => 4.4, IRN, { z: 8 }); turn(K, c - 2, y0 - 25, y0 - 19, (v) => 8 - v * 3, M.bronze, { z: 10 }); for (const b of [y0 - 12]) K.slab(quad(c - 7, b, 11, 2), M.bronze, { z: 15, bev: 0.8 });
  // the slot for the slides, and its barrel: three draws of brass, a flare at the eye
  if (slidein) { K.slab(quad(c + 13, y0 - 12 , 4, 34), M.oak, { z: 14, bev: 1 }); } else K.slab(quad(c + 13, y0 + 1, 4, 25), M.oak, { z: 14, bev: 1 });
  const tube = (x0, x1, r, mt, z) => K.field([x0, y0, x1, y0 + 28], (a, b) => a >= x0 && a < x1 && abs(b + 0.5 - (y0 + 13)) < r, (a, b) => z + r * Math.sqrt(max(0, 1 - ((b + 0.5 - (y0 + 13)) / r) ** 2)), mt, {}); tube(c + 17, c + 21, 7.4, M.bronze, 10); tube(c + 20, c + 26, 5.6, M.bronze, 9); tube(c + 22, c + 24, 7, M.gilt, 10); tube(c + 25, c + 28, 7.8, M.gilt, 11);
  // the crank
  K.timber(c - 16, y0 + 14, c - 21, y0 + (slidein ? 6 : 20), 2, M.bronze, { z: 14, wob: 0 }); K.slab(disc(c - 21, y0 + (slidein ? 5 : 21), 2.6, 2.6), M.oak, { box: [c - 25, y0, c - 17, y0 + 26], z: 18, bev: 1.4 }); K.put();
  const I = P.back; if (on) { for (const [a, b] of [[0, 0], [0, 4], [0, 8]]) for (let i = 0; i < 9; i++) I.px(c - 6 + i + a, y0 + 9 + b, FL[i > 1 && i < 7 ? 4 : 2]); for (let j = -5; j <= 5; j++) I.px(c + 28, y0 + 13 + j, FL[abs(j) < 3 ? 5 : 4] ?? FL[FL.length - 1]); } else for (const b of [0, 4, 8]) for (let i = 0; i < 9; i++) I.px(c - 6 + i, y0 + 9 + b, E.iron[0]);
  const O = new Img(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = I.get(x, y); if (q) O.px(x, y, q); else if (I.get(x - 1, y) || I.get(x + 1, y) || I.get(x, y - 1) || I.get(x, y + 1)) O.px(x, y, INK); }
  return { img: O, ox: c, oy: h };
}
