// The Heartfont, where his journey is written and he is made whole (src/heartfont.js draws and wakes it; baked by
// tools/art/packs/heartfont.mjs, one lazy pack a land and `bloodglass`, what is common).
//   A HEART of blood-glass, cut in facets, as big as his chest: hollow, with blood standing in it, and it beats. It hangs over a
//   font, and out of the font the blood goes UP to it, drop by drop. About it is a guard, shut while nobody is by, that opens
//   when he comes. The heart is the same everywhere. What keeps it is each land's own, and so is the way that opens:
//     castle   the RIBS: a spine of black iron stands up out of a carved font, and four pairs of ribs swing open like doors
//     city     the FIST: an iron gauntlet comes up out of a riveted cauldron with the heart shut in it, and opens its fingers
//     woods    the BRIAR: thorned stems as thick as his wrist grow out of an old hollowed stone and uncoil
//     town     the SPIRE: Bellmourn's own font of eight sides and, over it, a cover of wrought iron leaves that opens like a lily
//   body_<l>     the font, by the heart's own light, 0 (none) to 3
//   back_<k>, front_<k>   the guard, what of it is behind the heart and what is before it, k 0 (shut) to 7 (open)
//   apse         (castle) the chapel a rest room keeps it in
//   bloodglass:  heart_<f>_<b>   the heart, f how full it is (0 to 7), b its beat (0 at rest, 1 the swell, 2 the second, 3 the flash)
//                sign_<n>_<l>    the signs that are written round the font's lip, unlit, written and burning
// Every picture's origin is the middle of the font's foot, but for the heart's (its middle) and the signs' (their corner).
// Preview: node tools/art/heartfont.mjs <out.png> [land ...]
export { Img } from './px.mjs';
import { Town, M, Img, E, ST, IR, BZ, MOSS, hash, vnoise, lerp, clamp, still, reds } from './town_light.mjs';
import { rect as quad, inPoly, worn, disc } from './woods_works.mjs';
import { INK, GORE, HERO } from './palette.mjs';
const { sin, cos, abs, max, min, round, floor, sqrt, hypot, PI, atan2 } = Math;
const TAU = PI * 2, B = GORE.blood, rad = (d) => (d * PI) / 180;

// the measures the game reads too (src/heartfont.js). W, H the pictures; HEART the heart's middle over the floor; OPEN how many
// steps the guard opens in; LIP: per land, the blood's height over the floor and how far either way it reaches
export const FONT = { W: 132, H: 148, HEART: 70, OPEN: 8, FULL: 8, LIP: { castle: [38, 24], city: [36, 21], woods: [34, 17], town: [44, 24] },
  SIGN: { castle: [9, 5, 36], city: [9, 5, 33], woods: [5, 6, 29], town: [9, 5, 41] } };   // how many signs, their pitch, the height of their heads
const { W, H } = FONT, CX = W / 2, Y = (v) => H - v;

// ---------------------------------------------------------------- the stuffs. Ramps of their own arrays, so the red light the heart
// throws on them (key 5) is this painter's and nobody else's
const own = (R, red) => reds([...R], red), CR = E.carpet, HL = E.hall;
const STN = own(ST, [ST[0], ST[1], CR[0], CR[1], CR[1], CR[2], HL[5], HL[6]]), FE = own(IR, [IR[0], B[0], CR[0], B[1], CR[1], B[2], HL[6]].slice(0, IR.length)), BR = own(BZ, [BZ[0], CR[0], CR[1], CR[2], BZ[4], BZ[5], BZ[6]].slice(0, BZ.length));
const GRN = own(MOSS, [CR[0], CR[0], CR[1], CR[1], CR[2]]), WD = own(E.wood, [E.wood[0], CR[0], CR[1], CR[1], CR[2], E.wood[5]].slice(0, E.wood.length)), BKR = own(E.hall, [HL[0], HL[1], CR[0], CR[1], CR[1], CR[2], HL[5], HL[6]].slice(0, E.hall.length));
const cutS = { ...M.dressed, R: STN, b: 3.5, amp: 3.1, rim: ST[7] }, footS = { ...M.dressed, R: STN, b: 2.9, amp: 2.6 }, green = (cut, low = 0.1) => [{ R: GRN, b: 2.1, cut, up: 0.72, sc: 9, low }];
const oldS = { ...M.mossy, R: STN, b: 3.6, amp: 2.9, rim: ST[7], over: green(1.16) }, oldF = { ...M.mossy, R: STN, b: 3.1, amp: 2.6, over: green(1.04, 0.13) }, wildS = { ...M.mossy, R: STN, b: 3.1, amp: 3, rim: ST[6], over: green(1.13, 0.11) };
const PALM = { ...M.iron, R: [...IR], b: 2.2, amp: 3.6, rim: IR[5] }, iron = { ...M.iron, R: FE, b: 2.1, amp: 3.6, rim: IR[5] }, ironL = { ...iron, b: 2.9 }, bronze = { ...M.bronze, R: BR, b: 2.7, amp: 3.6 }, bark = { ...M.oak, R: WD, b: 2.3, amp: 3, rim: E.wood[5] }, brick = { ...M.brick, R: BKR, b: 3.1, amp: 2.7 };
const stage = (lamps = []) => ({ W, H, FLY: H, back: new Img(W, H), lamps, moon: 1 });
const heartLamp = (l) => (l ? [{ x: CX, y: Y(FONT.HEART - 4), z: 26, r: [0, 62, 74, 96][l], k: [0, 0.75, 1.15, 1.9][l], key: 5 }] : []);
// the dark line round what stands in the open, one px outside it
export function line(I, c = INK) { const O = Img.from(I); for (let y = 0; y < I.h; y++) for (let x = 0; x < I.w; x++) if (!(I.get(x, y) >>> 24) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const X = x + a, Z = y + b; return X >= 0 && Z >= 0 && X < I.w && Z < I.h && I.get(X, Z) >>> 24; })) O.px(x, y, c); return O; }
// a ring of n stones, or facets, seen from the side: narrow toward its ends, where it turns away
const ring = (K, hw, y, h, n, m, { z = 0, sd = 1, bev = 1.1, hh = 1.8, t = 0, worn: wr = 0, ends = 0, step = 1.5, taper = 0 }) => { const e = []; for (let i = 0; i <= n; i++) e.push(-cos((i / n) * PI));
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, a = CX + hw * e[i], b = CX + hw * e[i + 1], A = CX + (hw - taper) * e[i], Bx = CX + (hw - taper) * e[i + 1], chip = hash(i, sd, 8) < wr ? 1 + hash(i, sd, 9) * 1.4 : 0;
    K.slab([[a + (i ? 0 : ends) + chip, y], [b - (i === n - 1 ? ends : 0), y], [b, y + (i === n - 1 ? ends : 0)], [Bx, y + h], [A, y + h], [a, y + (i ? chip : ends)]], m, { z: z + sin(u * PI) * 3, bev, h: hh, t: (hash(i, sd, 7) - 0.5) * 0.7 + (u - 0.42) * step + t, seed: sd * 40 + i }); } };
// a body turned on a wheel: f(v) its half width from top (0) to foot (1)
const turned = (K, y0, y1, f, m, { z = 0, t = 0, d = 0.8, cx = CX, flute = 0 } = {}) => { const F = (y) => f(clamp((y + 0.5 - y0) / (y1 - y0))); let mw = 0; for (let y = y0; y < y1; y++) mw = max(mw, F(y));
  K.field([cx - mw - 1, y0, cx + mw + 1, y1 - 1], (x, y) => y >= y0 && y < y1 && abs(x + 0.5 - cx) < F(y), (x, y) => { const w = max(0.6, F(y)), u = clamp((x + 0.5 - cx) / w, -1, 1); return z + d * w * sqrt(max(0, 1 - u * u * 0.97)) + (flute ? 1.5 * abs(sin((Math.asin(u) / PI + 0.5) * PI * flute)) : 0); }, m, { t }); };
const roll = (K, y, hw, h, m, z, t = 0) => K.slab(quad(CX - hw, y, hw * 2, h), m, { z, bev: 1.2, h: 1.8, t, zf: (x) => 6 * sqrt(max(0, 1 - ((x + 0.5 - CX) / (hw + 0.5)) ** 2)) - 6 });
const rivet = (K, x, y, m, z) => K.slab(disc(x + 0.5, y + 0.5, 1.6), m, { box: [x - 2, y - 2, x + 3, y + 3], z, bev: 1.4, h: 1.5, t: 0.5 });
// the mouth of the font: the far lip, the blood standing in it, and the near lip, which comes last and is only an edge
function mouth(I, land, l) { const [h, r] = FONT.LIP[land], y = Y(h); for (let x = CX - r; x < CX + r; x++) { const u = (x + 0.5 - CX) / r, d = round(2.4 * sqrt(1 - u * u)); if (d < 1) { I.px(x, y, B[0]); continue; } for (let j = -d; j <= d - 1; j++) I.px(x, y + j, j === -d ? INK : j < 0 ? (abs(u) < 0.5 && l ? B[2] : B[1]) : u > 0.1 && u < 0.72 && j === 0 ? B[3 + (l > 2 ? 1 : 0)] : abs(u) < 0.4 + l * 0.12 ? B[3] : B[2]); } }

// ================================================================ the fonts
// castle: two steps, a cluster of shafts with a ring about them, a deep gadrooned bowl, and at either end of its lip a horned head
function bodyCastle(K) {
  ring(K, 38, Y(5), 5, 9, footS, { z: 4, sd: 3, bev: 1, hh: 1.6, t: -0.2, ends: 1 }); ring(K, 30, Y(10), 5, 7, cutS, { z: 10, sd: 5, bev: 1.2, hh: 2, t: 0.1, ends: 1 });
  turned(K, Y(14), Y(10), (v) => 17 + v * 3, cutS, { z: 12, t: 0.1 }); turned(K, Y(24), Y(14), (v) => 8 + (2 * v - 1) ** 2 * 3 + v * v * 5, footS, { z: 10 });
  for (const [x, z, t] of [[-9, 16, -0.4], [9, 16, 0.5], [-3.5, 22, 0], [3.5, 22, 0.3]]) { K.timber(CX + x, Y(25), CX + x, Y(12), 4.2, cutS, { z, wob: 0, rough: 0, t }); }
  for (const [x, w] of [[-13, 3], [-7.4, 4], [0, 4.6], [7.4, 4], [13, 3]]) K.carve((a, b) => { const X = (a + 0.5 - CX - x) / w, Z = (b + 0.5 - Y(12)) / 2.6; return X * X + Z * Z < 0.7; }, 1.2, { box: [CX + x - 6, Y(16), CX + x + 6, Y(9)], t: 0.9 });
  roll(K, Y(20), 12.5, 3, bronze, 30);
  turned(K, Y(36), Y(23), (v) => 28 - v * v * 17 - v * 1.5, { ...cutS, b: 4.4, still: 1 }, { z: 10, d: 0.7, flute: 11 });
  roll(K, Y(24.5), 11.5, 2, bronze, 34, 0.2);
  K.slab(quad(CX - 30, Y(38), 60, 5), cutS, { z: 38, bev: 1.3, h: 2, t: 0.35, zf: (x) => 10 * sqrt(max(0, 1 - ((x + 0.5 - CX) / 31) ** 2)) - 10 });
  for (const s of [-1, 1]) {   // a horned head with its jaw open, looking out from the lip's end; its nape is let into the stone
    const at = (a, b) => [CX + s * a, Y(b)]; K.slab([at(26, 40), at(33, 41), at(38, 37), at(39, 34), at(34, 33), at(31, 29), at(26, 28)], cutS, { z: 44, bev: 2.4, h: 3.4, dome: 1.5, t: s * 0.3 }); K.slab([at(26, 34), at(32, 33.2), at(38.4, 31.4), at(36.6, 28), at(30, 26.4), at(26, 27)], cutS, { z: 43, bev: 1.2, h: 2, t: s * 0.2 - 0.1 });
    K.slab([at(28, 40), at(33, 40), at(35, 44), at(39.4, 46.6), at(39, 48), at(33.6, 46.8), at(30, 43.6)], cutS, { z: 46, bev: 1.2, h: 2.2, t: 0.5 }); K.after.push((I) => { const [x, y] = at(33.5, 38); I.px(floor(x), y, INK); I.px(floor(x) - (s > 0 ? 0 : -0), y, B[3]); I.px(floor(x) + s, y, INK); }); } }
// city: a hearth of soot-black brick bound with iron, and on it a cauldron of riveted plate on three claw feet
function bodyCity(K) {
  K.stones(inPoly(quad(CX - 36, Y(8), 72, 8)), [CX - 36, Y(8), CX + 36, Y(0)], brick, { ch: [4, 4], cl: [7, 9], z: 4, seed: 9, tone: 0.9, gone: 0, jit: 1, roll: 0, bev: 1 });
  K.slab(quad(CX - 37, Y(9.5), 74, 2.5), iron, { z: 10, bev: 1, h: 1.6, t: 0.4 }); for (const x of [-34, 32]) K.slab(quad(CX + x, Y(9), 3, 9), iron, { z: 11, bev: 1, h: 1.6 });
  for (const [a, s] of [[-19, -1], [19, 1], [0, 0]]) { K.timber(CX + a * 0.86, Y(18), CX + a + s * 3, Y(11.5), 5, iron, { z: 16 + (s ? 0 : 14), wob: 0, rough: 0, r1: 0.8 }); K.slab([[CX + a + s * 3 - 4, Y(9)], [CX + a + s * 3 - 3, Y(12.5)], [CX + a + s * 3 + 3, Y(12.5)], [CX + a + s * 3 + 4, Y(9)]], iron, { z: 18 + (s ? 0 : 14), bev: 1.3, h: 2, t: 0.2 }); }
  turned(K, Y(33), Y(13), (v) => 25.5 * sqrt(max(0.05, 1 - (max(0, v - 0.18) / 0.95) ** 2.4)), ironL, { z: 6, d: 0.85, t: -0.2 });
  for (const x of [-15, 0.5, 16]) K.carve((a, b) => abs(a + 0.5 - (CX + x * (1 - 0.3 * max(0, (b - Y(26)) / 16)))) < 0.6 && b > Y(27) && b < Y(14), 1, { box: [CX + x - 4, Y(28), CX + x + 4, Y(13)], t: 1 });   // (the plates' seams)
  K.slab(quad(CX - 26, Y(30), 52, 4), iron, { z: 34, bev: 1.2, h: 2, t: 0.25, zf: (x) => 9 * sqrt(max(0, 1 - ((x + 0.5 - CX) / 27) ** 2)) - 9 }); for (let i = -3; i <= 3; i++) rivet(K, floor(CX + 25 * sin(i * 0.42)), Y(29), ironL, 37);
  K.slab(quad(CX - 27, Y(36), 54, 5), ironL, { z: 36, bev: 1.4, h: 2.2, t: 0.4, zf: (x) => 9 * sqrt(max(0, 1 - ((x + 0.5 - CX) / 28) ** 2)) - 9 });
  for (const s of [-1, 1]) { for (let i = 0; i < 9; i++) { const f = (t) => [CX + s * (28.5 + 4.6 * sin(t * PI)), Y(33) + 11 * t], [a, b] = f(i / 9), [c, d] = f((i + 1) / 9); K.timber(a, b, c, d + 0.3, 2.2, iron, { z: 20, wob: 0, rough: 0, t: s * 0.3 }); } K.slab(quad(CX + s * 27.5 - 2.5, Y(34.5), 5, 4), iron, { z: 38, bev: 1.2, h: 1.8, t: 0.3 }); } }
// woods: a boulder older than any road, hollowed at the top, with a ring cut in its face; moss, a root or two, toadstools at its foot
function bodyWoods(K) {
  const P = [[-33, -9], [-36, 5], [-33, 15], [-28, 24], [-22, 31], [-19, 35], [19, 35], [24, 30], [31, 24], [34, 14], [37, 6], [35, -9]].map(([a, b]) => [CX + a, Y(b)]);
  K.slab(worn(inPoly(P), 21, 0.6, 7), wildS, { box: [CX - 38, Y(37), CX + 38, H + 9], z: 16, bev: 11, h: 11, dome: 2, zf: (x, y) => (vnoise(x / 17, y / 11, 31) - 0.5) * 7 });
  for (const [L, t] of [[[[-33, 14], [-27, 25], [-17, 22], [-20, 9], [-30, 4]], -0.4], [[[15, 24], [25, 28], [32, 17], [33, 5], [19, 7]], 0.5]]) K.slab(L.map(([a, b]) => [CX + a, Y(b)]), wildS, { z: 21, bev: 4, h: 4, t });   // (where the frost took a slab off either shoulder)
  for (const [a, b, c, d] of [[-14, 30, -20, 9], [16, 33, 11, 17], [11, 17, 15, 6]]) K.carve((x, y) => { const t = clamp((y - Y(b)) / (Y(d) - Y(b)), 0, 1), X = CX + lerp(a, c, t) + sin(t * 9) * 1.4; return y > Y(b) && y < Y(d) && abs(x + 0.5 - X) < 0.8; }, 2, { box: [CX - 24, Y(b), CX + 20, Y(d)] });   // (where the frost has got in)
  for (const r of [9.5, 5.5]) K.carve((x, y) => { const d = hypot(x + 0.5 - CX + 2, (y + 0.5 - Y(17)) * 1.08); return abs(d - r) < 0.9 && !(r > 7 && x > CX - 1 && y > Y(17) && x < CX + 3); }, 1.5, { box: [CX - 14, Y(29), CX + 12, Y(5)], t: 1.1 }); K.carve(disc(CX - 2, Y(17), 1.7), 1.6, { box: [CX - 5, Y(20), CX + 1, Y(14)], t: 1.2 });
  const root = (pts, w0, w1, z) => { for (let i = 0; i < pts.length - 1; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1]; K.timber(CX + a, Y(b), CX + c, Y(d), lerp(w0, w1, i / pts.length), bark, { z, wob: 0.5, rough: 0.1 }); } };
  root([[-23, 36], [-29, 27], [-31, 17], [-37, 7], [-43, 1]], 6, 2.5, 30); root([[-31, 17], [-27, 8], [-28, 1]], 3.4, 2, 31); root([[22, 35], [29, 27], [30, 16], [36, 8], [40, 1]], 5.4, 2.4, 30); root([[30, 16], [25, 9], [23, 1]], 3, 1.8, 31);
  K.after.push((I) => { const cap = (x, y, w) => { for (let i = -w; i <= w; i++) { const h = round(sqrt(max(0, 1 - (i / (w + 0.6)) ** 2)) * (w * 0.8 + 0.4)); for (let j = 0; j <= h; j++) I.px(x + i, y - j, j === h && i > 0 ? CR[3] ?? CR[2] : i < 0 || j === 0 ? CR[1] : CR[2]); } I.px(x, y + 1, ST[6]); I.px(x, y + 2, ST[5]); }; cap(CX - 20, H - 5, 3); cap(CX - 14, H - 3, 2); cap(CX + 18, H - 4, 2); }); }
// town: the parish font of any old church, only older: eight sides, a traceried panel to each, a panelled stem, two steps
function bodyTown(K) {
  ring(K, 38, Y(5), 5, 8, oldF, { z: 3, sd: 3, bev: 1, hh: 1.7, t: -0.2, worn: 0.6, ends: 1 }); ring(K, 30, Y(10), 5, 6, oldS, { z: 9, sd: 6, bev: 1.2, hh: 2, t: 0.1, worn: 0.5, ends: 1 });
  // the stem: three faces of the eight, a little niche to each; a spread foot and a corbelled neck
  const f8 = [-1, -0.42, 0.42, 1], faces = (y, h, r0, r1, m, z, o = {}) => { for (let i = 0; i < 3; i++) K.slab([[CX + f8[i] * r0, y], [CX + f8[i + 1] * r0, y], [CX + f8[i + 1] * r1, y + h], [CX + f8[i] * r1, y + h]], m, { z: z + (i === 1 ? 4 : 0), bev: o.bev ?? 1.4, h: o.h ?? 2, t: [-0.75, 0, 0.7][i] + (o.t || 0), seed: 90 + i }); };
  faces(Y(13), 3, 17, 20, oldS, 14, { t: 0.2 }); faces(Y(24.5), 11.5, 13, 13, oldS, 12); for (const [x, w] of [[-9.2, 2.6], [0, 4.4], [9.2, 2.6]]) K.carve((a, b) => { const d = abs(a + 0.5 - CX - x); return b < Y(14) && (b > Y(20) ? d < w : hypot(d, (b + 0.5 - Y(20)) * 0.8) < w); }, 2.4, { box: [CX + x - 6, Y(26), CX + x + 6, Y(13)], t: 1.2 });
  faces(Y(27), 3, 25, 14, oldS, 16, { t: -0.35 });
  // the bowl: its panels, each a quatrefoil sunk in a square frame, a shield of nobody's in the middle one
  faces(Y(38), 12, 28, 26.5, oldS, 22, { bev: 1.6, t: 0.25 }); for (const [x, sx] of [[-19.5, 0.62], [0, 1], [19.5, 0.62]]) { const q = (a, b) => [[-2.4, 0], [2.4, 0], [0, -2.4], [0, 2.4]].some(([i, j]) => hypot((a + 0.5 - CX - x) / sx - i, b + 0.5 - Y(31.6) - j) < 1.95); K.carve(q, 3, { box: [CX + x - 7, Y(38), CX + x + 7, Y(25)], t: 1.9 }); }
  for (const x of [-11.7, 11.7]) K.timber(CX + x, Y(39), CX + x, Y(26), 2.4, oldS, { sq: 1, z: 28, wob: 0, rough: 0, t: x > 0 ? 0.5 : 0 });
  faces(Y(46), 8, 30.5, 28.5, oldS, 30, { t: 0.45, bev: 1.4 });
  K.slab(quad(CX - 28.5, Y(38), 57, 1.8), bronze, { z: 37, bev: 0.9, h: 1.2, t: 0.1 }); }
const BODY = { castle: bodyCastle, city: bodyCity, woods: bodyWoods, town: bodyTown };
export function body(land, l) { const P = stage(heartLamp(l)), K = new Town(P, 0, 0, W, H); BODY[land](K); K.after.push((I) => { mouth(I, land, l); signs(I, land); }); K.put(); return line(P.back); }

// ================================================================ what keeps the heart. Each is a set of bars laid in the round: a bar is a
// run of points [x, h, z] (z toward us, the heart's middle at 0) with a thickness; what lies behind the heart is one picture, what lies before it the other
const seg = (K, side, a, b, wa, wb, m, o = {}) => { const z = (a[2] + b[2]) / 2; if (side < 0 ? z >= 0 : z < 0) return; const L = hypot(b[0] - a[0], b[1] - a[1]), Z = 30 + z * 0.8;
  if (L < 0.7) { const w = max(wa, wb) / 2; K.slab(disc(CX + a[0], Y(a[1]), w + 0.3), m, { box: [CX + a[0] - w - 2, Y(a[1]) - w - 2, CX + a[0] + w + 2, Y(a[1]) + w + 2], z: Z + w, bev: w, h: w, t: o.t || 0 }); return; }
  K.timber(CX + a[0], Y(a[1]), CX + b[0] + ((b[0] - a[0]) / L) * 0.5, Y(b[1]) - ((b[1] - a[1]) / L) * 0.5, wa, m, { z: Z, wob: 0, rough: 0, r1: wb / wa, t: (o.t || 0) + clamp(z * 0.02, -0.7, 0.4) }); };
const bar = (K, side, pts, w0, w1, m, o = {}) => { const n = pts.length - 1; const w = (i) => lerp(w0, w1, i / n) * (o.thin ? o.thin(pts[i]) : 1); for (let i = 0; i < n; i++) seg(K, side, pts[i], pts[i + 1], w(i), w(i + 1), m, o); };
// a spine from a point on a bar outward: a thorn, a crocket
const spur = (K, side, p, dx, dh, w, m, o = {}) => seg(K, side, p, [p[0] + dx, p[1] + dh, p[2]], w, 0.8, m, o);

function guardCastle(K, side, u) {
  const zs = -13, phi = rad(lerp(0, 74, u));
  if (side < 0) { K.timber(CX, Y(40), CX, Y(108), 5, iron, { z: 8, wob: 0, rough: 0, t: 0.4 });   // the spine: knuckle over knuckle up out of the font, a spur to either side of each; at its head a crown of three thorns
    for (let i = 0; i < 9; i++) { const h = 40 + i * 7.6, w = lerp(6.6, 4.2, i / 9); K.slab([[CX - w, Y(h + 6.4)], [CX + w, Y(h + 6.4)], [CX + w * 0.62, Y(h + 3)], [CX + w, Y(h)], [CX - w, Y(h)], [CX - w * 0.62, Y(h + 3)]], ironL, { z: 12, bev: 2, h: 3, dome: 1.2, t: 0.3 }); for (const s of [-1, 1]) K.slab([[CX + s * w * 0.8, Y(h + 5)], [CX + s * (w + 4.4), Y(h + 2.2)], [CX + s * w * 0.8, Y(h + 1.4)]], ironL, { z: 10, bev: 1, h: 1.6, t: s * 0.3 }); }
    K.slab(quad(CX - 8, Y(43), 16, 4), bronze, { z: 16, bev: 1.3, h: 2 }); K.slab(quad(CX - 6, Y(110), 12, 3), bronze, { z: 16, bev: 1.2, h: 1.8, t: 0.2 });
    K.timber(CX, Y(109), CX, Y(124), 5, iron, { z: 14, wob: 0, rough: 0, r1: 0.22 }); for (const s of [-1, 1]) { K.timber(CX + s * 3, Y(110), CX + s * 8, Y(114), 3.4, iron, { z: 13, wob: 0, rough: 0, r1: 0.85 }); K.timber(CX + s * 8, Y(114), CX + s * 8.6, Y(120), 2.8, iron, { z: 13, wob: 0, rough: 0, r1: 0.3 }); } }
  const RIBS = [[104, 14, 13, 12, 0.94], [93, 18.5, 14.5, 14, 0.98], [81, 21, 15, 15, 0.98], [69, 20, 15, 14, 0.94]];
  RIBS.forEach(([h, rx, rz, drop, len], r) => { const late = clamp(u * 1.35 - r * 0.07), ph = phi * (late * late * (3 - 2 * late)) / max(0.001, u || 1) * (u ? 1 : 0); for (const s of [-1, 1]) { const pts = []; for (let i = 0; i <= 12; i++) { const q = i / 12, th = q * rad(171) * len, x0 = rx * sin(th), z0 = rz * (1 - cos(th)), x = x0 * cos(ph) + z0 * sin(ph), z = zs + z0 * cos(ph) - x0 * sin(ph) * 0.8; pts.push([s * (1.5 + x), h + (2 + 7 * late) * sin(q * PI) - drop * (1 - cos(q * PI)) / 2 + 2.5 * max(0, q - 0.8) * 5, z]); }
    bar(K, side, pts, 6.2, 2.6, iron, { t: s * 0.25 }); } }); }

function guardCity(K, side, u) {
  // the forearm, up out of the cauldron: a flared cuff, a banded wrist, the plated back of the palm behind the heart
  const lame = (x0, x1, h0, h1, z, m, t = 0, o = {}) => K.slab([[CX + x0 + (o.in || 0), Y(h1)], [CX + x1 - (o.in || 0), Y(h1)], [CX + x1, Y(h0)], [CX + x0, Y(h0)]], m, { z, bev: 1.5, h: 2.2, dome: 1.5, t });
  if (side < 0) { lame(-12, 12, 35, 41, 14, ironL, 0, { in: 2 }); lame(-10.5, 10.5, 40, 45, 12, ironL, -0.1, { in: 1 }); K.slab(quad(CX - 12, Y(46.5), 24, 3), bronze, { z: 17, bev: 1.2, h: 1.8 }); for (const x of [-9, -3, 3, 9]) rivet(K, CX + x - 0.5, Y(45), bronze, 20);
    [[46, 55, 11.5, 17.5], [53, 63, 17, 19.5], [61, 72, 19.5, 20], [70, 83, 20, 17.5]].forEach(([h0, h1, w0, w1], i) => K.slab([[-w0, h0], [-w1, h1 - 2], [-w1 * 0.55, h1], [w1 * 0.55, h1], [w1, h1 - 2], [w0, h0]].map(([a, b]) => [CX + a, Y(b)]), PALM, { z: 5 + i * 1.6, bev: 1.8, h: 3, dome: 3, t: 0.1 }));   // (the palm: four lames, each over the one below; its iron takes none of the heart's red, and is darkest close behind it)
    K.tint((x, y, z) => (z < 18 && y < Y(48) ? -1.5 * clamp(1.7 - hypot((x + 0.5 - CX) / 15.5, (y - Y(68)) / 17) * 1.15) : 0)); }
  const D = (a) => rad(a), e = u * u * (3 - 2 * u);
  // four fingers: three plates each and a knuckle to every joint; the last plate runs out to a claw
  [[-14.5, 74, 0.93, -13], [-5, 77, 1.04, -4], [4.8, 77.5, 1.02, 4.5], [14.2, 74.5, 0.9, 13.5]].forEach(([x0, h0, k, splay], f) => { const g = clamp(e * 1.25 - f * 0.08), J = [lerp(14, 4, g), lerp(74, 9, g), lerp(76, 9, g), lerp(12, 7, g)], Lq = [16 * k, 13 * k, 12 * k, 13 * k]; let a = 0, p = [x0, h0, -9]; const sp = D(splay * (0.12 + 1.2 * g));
    for (let j = 0; j < 4; j++) { a += D(J[j]); const q = [p[0] + sin(sp) * cos(a) * Lq[j], p[1] + cos(a) * Lq[j] * cos(sp), p[2] + sin(a) * Lq[j]]; seg(K, side, p, q, [8.6, 8, 7.2, 5.8][j], [7.8, 7.2, 6, 1.4][j], ironL, { t: x0 > 0 ? 0.15 : -0.1 }); const m = [p[0], p[1], p[2] + 0.8]; if (j < 3 && (side < 0 ? m[2] < 0 : m[2] >= 0)) K.slab(disc(CX + m[0], Y(m[1]), 4.7 - j * 0.4, 3.3 - j * 0.3), bronze, { box: [CX + m[0] - 6, Y(m[1]) - 5, CX + m[0] + 6, Y(m[1]) + 5], z: 36 + m[2] * 0.8, bev: 2, h: 2.4, t: 0 }); p = q; } });
  // the thumb, from the ball of the palm on the right, across the front of the heart and off it
  { const g = clamp(e * 1.3), P0 = [17, 57, -6], a0 = lerp(12, 62, g), P1 = [P0[0] + 11 * sin(D(a0)) * 0.9, P0[1] + 9, lerp(5, -3, g)], P2 = [lerp(14, 31, g), lerp(63, 76, g), lerp(13, 0.5, g)], P3 = [lerp(1, 33.5, g), lerp(60, 90, g), lerp(17, 1, g)];
    [[P0, P1, 9, 8], [P1, P2, 8, 6.6], [P2, P3, 6.4, 1.6]].forEach(([a, b, w0, w1], j) => { seg(K, side, a, b, w0, w1, j ? ironL : PALM, { t: j ? 0.15 : 0.4 }); if (j && (side < 0 ? a[2] < 0 : a[2] >= 0)) K.slab(disc(CX + a[0], Y(a[1]), 3.7, 3.2), bronze, { box: [CX + a[0] - 6, Y(a[1]) - 5, CX + a[0] + 6, Y(a[1]) + 5], z: 37 + a[2] * 0.8, bev: 2, h: 2.4 }); }); } }

function guardWoods(K, side, u) {
  const e = u * u * (3 - 2 * u);
  [[0.35, 1, 5.4, 104, 0.02, 1], [2.8, -1, 5, 97, 0.02, 0.86], [4.4, 1, 4.4, 110, 0.27, 1.12], [5.6, -1, 4, 90, 0.33, 0.94]].forEach(([a0, way, w, top, tw, k], n) => { const g = clamp(e * 1.24 - n * 0.08), N = 26, pts = [];
    for (let i = 0; i <= N; i++) { const q = i / N, th = a0 + way * 1.05 * TAU * q, to = a0 + way * tw * TAU * q, r0 = lerp(16, 19, q) + sin(q * PI) * 3 - 18 * max(0, q - 0.75), r1 = 15 + 29 * k * q ** 1.8, h0 = lerp(31, top, q ** 0.95), h1 = 31 + 56 * k * sin(q * PI * 0.68);   // shut they wind up round it; open, each arches over and away to its own side, and between the two its coils are drawn out straight: no cane goes round the heart again on its way
      pts.push([lerp(r0 * cos(th), r1 * cos(to), g), lerp(h0, h1, g), lerp(r0 * sin(th), r1 * sin(to), g) * 0.75]); }
    const thin = side > 0 && u > 0.2 ? ([x, h, z]) => (abs(x) < 15 && h > 50 && h < 98 ? clamp(z / 5, 0.25, 1) : 1) : null; bar(K, side, pts, w, 1.5, bark, { t: n % 2 ? -0.15 : 0.15, thin });   // (where a cane goes behind the heart on its way, it runs out to a point and is not cut off square)
    for (let i = 3; i < N - 1; i += 3) { const p = pts[i], d = [pts[i + 1][0] - pts[i - 1][0], pts[i + 1][1] - pts[i - 1][1]], L = hypot(...d) || 1, s = i % 2 ? 1 : -1, len = lerp(4.6, 3, i / N); if (L < 1.4) continue; spur(K, side, p, (-d[1] / L) * s * len - (d[0] / L) * 1.5, (d[0] / L) * s * len - (d[1] / L) * 1.5, 2.2, bark, { t: 0.3 }); } }); }

function guardTown(K, side, u) {
  const e = u * u * (3 - 2 * u), LEN = 13, prof = [[0, 0], [2.6, 10], [2.8, 20], [-0.4, 31], [-6.5, 41], [-13.5, 50], [-19, 60], [-21.6, 70]];
  for (const a0 of [-60, -120, 0, 180, 60, 120]) { const az = a0 === 60 ? lerp(60, 34, e) : a0 === 120 ? lerp(120, 146, e) : a0, A = rad(az), ca = cos(A), sa = sin(A), lag = az > 0 && az < 180 ? 0.07 : 0, g = clamp(e * 1.12 - lag), r0 = 21.5;
    // the leaf's rib, its lengths kept as it leans out: each length of it turned a little further than the one below
    const P = [[r0, 45]]; for (let i = 1; i < prof.length; i++) { const dr = prof[i][0] - prof[i - 1][0], dh = prof[i][1] - prof[i - 1][1], q = i / (prof.length - 1), t = rad(g * (16 + 40 * q + 34 * q * q) + 44 * q ** 4 * sin(min(1, g * 1.25) ** 0.6 * PI)), L = hypot(dr, dh), a = atan2(dr, dh) + t, s = lerp(1, 0.8, g); P.push([P[i - 1][0] + sin(a) * L * s, P[i - 1][1] + cos(a) * L * s]); }
    const fine = []; for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < 3; j++) fine.push([lerp(P[i][0], P[i + 1][0], j / 3), lerp(P[i][1], P[i + 1][1], j / 3)]); fine.push(P[P.length - 1]);
    const n = fine.length - 1, at = (i, w) => [fine[i][0] * ca - sa * w, fine[i][1], fine[i][0] * sa * 0.7 + ca * w * 0.7], wide = (q) => 8.6 * sin(min(1, q * 1.16) * PI) ** 0.8;
    for (const s of [-1, 1]) bar(K, side, fine.map((_, i) => at(i, s * wide(i / n))).slice(0, round(n * 0.88) + 1), 1.9, 1.5, iron, { t: -0.1 }); bar(K, side, fine.map((_, i) => at(i, 0)), 3.2, 1.9, bronze, { t: ca * 0.25 });   // (its tip turns out first, as a petal's does)
    for (const i of [5, 9, 13, 17]) { const p = at(i, 0), out = [ca, 0]; if (abs(ca) > 0.4) { spur(K, side, p, Math.sign(ca) * 3.6, 2.2, 2.6, bronze, { t: 0.2 }); } for (const s of [-1, 1]) { const q = at(max(0, i - 2), 0), w = at(i, s * wide(i / n)); seg(K, side, q, w, 1.5, 1.3, iron, { t: -0.1 }); } } } }
const GUARD = { castle: guardCastle, city: guardCity, woods: guardWoods, town: guardTown };
export function guard(land, k, side) { const u = k / (FONT.OPEN - 1), P = stage(side < 0 ? heartLamp(u < 0.3 ? 1 : 2) : []), K = new Town(P, 0, 0, W, H); GUARD[land](K, side, u);
  if (land === 'city' || land === 'woods') { const [h, r] = FONT.LIP[land]; K.erase((x, y) => y > Y(h) + (abs(x + 0.5 - CX) < r ? round(2.4 * sqrt(1 - ((x + 0.5 - CX) / r) ** 2)) - 2 : -1)); }   // (it stands in the blood)
  K.put(); return line(P.back); }

// ================================================================ the heart. Cut like a stone, hollow like a flask: every facet has its own
// tone, the arrises between them catch the moon, and what light goes in at the upper right comes out at the lower left
export const HEART = { W: 40, H: 50, X: 20, Y: 27 };
const GL = [INK, B[0], B[1], CR[1], B[2], E.glassR[2], B[3], E.glassR[3], B[4], HERO.skin[4]], TOP = GL.length - 1, GOLD = E.gold;
const OUT = [[-1.5, -12], [-7.5, -14.5], [-13, -10.5], [-14.5, -3], [-11.5, 5], [-5, 12.5], [3.5, 19], [8.5, 13.5], [13, 5], [14.5, -4], [12, -11], [5, -13.5]], INN = { P: [-7, -6.5, 8], Q: [5.5, -7, 9], R: [-5, 2.5, 9], S: [6.5, 2, 10], T: [2, 10, 7] };
const FAC = [[1, 2, 'P'], [0, 1, 'P'], [2, 3, 'P'], [3, 'R', 'P'], [3, 4, 'R'], [4, 5, 'R'], [5, 'T', 'R'], [5, 6, 'T'], [6, 7, 'T'], [7, 'S', 'T'], [7, 8, 'S'], [8, 9, 'S'], [9, 'Q', 'S'], [9, 10, 'Q'], [10, 11, 'Q'], [11, 0, 'Q'], [0, 'P', 'Q'], ['P', 'Q', 'R'], ['Q', 'S', 'R'], ['R', 'S', 'T']];
const GRAIN = [0, 0.5, -0.4, 0.3, -0.6, 0.2, -0.3, 0.4, -0.5, 0.6, -0.2, 0.5, -0.4, 0.3, 0.7, -0.3, 0.2, 0.5, -0.5, 0.1];   // (no two panes of blown glass are of a thickness)
export function heart(f, b) {
  const { W: w, H: h, X, Y: Yo } = HEART, I = new Img(w, h), sw = [1, 1.08, 1.03, 1.08][b], v3 = (q) => { const p = typeof q === 'number' ? [...OUT[q], 0] : INN[q]; return [p[0] * sw, p[1] * sw, p[2]]; }, ix = (t) => GL[clamp(round(t), 0, TOP)];
  // how high the blood stands in it (over its foot), and how bright each beat makes it
  const lev = lerp(16, -13, f / (FONT.FULL - 1)) * sw, hot = [0, 0.9, 0.4, 2.6][b];
  // the great vessels, cut off short: a tube of the same glass, its cut end a ring with the dark in it
  const tube = (pts, r, tn) => { for (let i = 0; i < pts.length - 1; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], L = hypot(bx - ax, by - ay), nx = -(by - ay) / L, ny = (bx - ax) / L, sg = nx > 0 ? 1 : -1; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const dx = x + 0.5 - X - ax, dy = y + 0.5 - Yo - ay, s = (dx * (bx - ax) + dy * (by - ay)) / L; if (s < -0.8 || s > L + 0.4) continue; const a = ((dx * nx + dy * ny) / r) * sg; if (abs(a) > 1) continue; I.px(x, y, ix(tn + (a > 0.3 ? 2 : a < -0.45 ? -1.4 : 0) + hot * 0.4)); } }
    const [ex, ey] = pts[pts.length - 1], y = round(ey + Yo), n = round(r); for (let x = -n; x <= n; x++) { const Xx = round(ex + X) + x; I.px(Xx, y - 1, abs(x) < n ? ix(x > 0 ? 8 : 5) : 0); I.px(Xx, y, abs(x) < n ? GL[1] : ix(x > 0 ? 7 : 4)); I.px(Xx, y + 1, ix(x > 0 ? 6 : 3)); } };
  tube([[-4.5 * sw, -11 * sw], [-7, -16.5], [-8, -20]], 2.4, 3.4); tube([[9 * sw, -11 * sw], [11, -16], [11.5, -18]], 1.8, 3.8); tube([[1.5 * sw, -11 * sw], [1.5, -18], [3.5, -23.5]], 3.2, 4);
  const polys = FAC.map((F, i) => { const V = F.map(v3), [a, b2, c] = V, n = [(b2[1] - a[1]) * (c[2] - a[2]) - (b2[2] - a[2]) * (c[1] - a[1]), (b2[2] - a[2]) * (c[0] - a[0]) - (b2[0] - a[0]) * (c[2] - a[2]), (b2[0] - a[0]) * (c[1] - a[1]) - (b2[1] - a[1]) * (c[0] - a[0])], L = hypot(...n) * (n[2] < 0 ? -1 : 1), N = n.map((q) => q / L); return { V, lit: N[0] * 0.55 - N[1] * 0.62 + N[2] * 0.3 + GRAIN[i] * 0.3, through: max(0, -(N[0] * 0.6 - N[1] * 0.5)) }; });
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const px = x + 0.5 - X, py = y + 0.5 - Yo; let hit = null; for (const P of polys) { const V = P.V; let ins = true, sg = 0; for (let i = 0; i < V.length; i++) { const [ax, ay] = V[i], [bx, by] = V[(i + 1) % V.length], c = (bx - ax) * (py - ay) - (by - ay) * (px - ax); if (c) { if (!sg) sg = Math.sign(c); else if (Math.sign(c) !== sg) { ins = false; break; } } } if (ins) { hit = P; break; } }
    if (!hit) continue; const wet = py > lev + 0.6 * sin(px * 0.5), deep = clamp((py - lev) / 30);
    I.px(x, y, ix(wet ? 4.1 + hit.lit * 2.5 + hit.through * 1.5 - deep * 0.7 + hot : 1.5 + hit.lit * 1.9 + hit.through * 0.6 + hot * 0.5)); }
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) if (!I.a(x, y) && y > Yo - 12 * sw && [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, c]) => I.a(x + a, y + c)).length > 2) I.px(x, y, I.get(x, y + 1) >>> 24 ? I.get(x, y + 1) : I.get(x - 1, y));   // (a hair between two panes)
  // the arrises: lit where they face the moon, drawn whole from corner to corner
  const put = (x, y, c) => { if (I.a(x, y)) I.px(x, y, c); }, ln = (a, c, tn) => { const n = round(max(abs(c[0] - a[0]), abs(c[1] - a[1]))); for (let i = 0; i <= n; i++) { const x = floor(lerp(a[0], c[0], i / n) + X), y = floor(lerp(a[1], c[1], i / n) + Yo); put(x, y, ix(tn + (y - Yo > lev ? 1 : 0) + hot * 0.6)); } }, V = v3;
  ln(V('P'), V('Q'), 5.4); ln(V('Q'), V('S'), 5.6); ln(V('P'), V('R'), 3.2); ln(V('Q'), V('R'), 4.2); ln(V('R'), V('S'), 3.4); ln(V('S'), V('T'), 4); ln(V('Q'), V(10), 6.4); ln(V('Q'), V(9), 5); ln(V('P'), V(1), 4.8); ln(V('S'), V(8), 4.4); ln(V('T'), V(6), 4.2); ln(V('R'), V(3), 2.8); ln(V('T'), V(5), 3);
  // the blood's face in it: a bright line and the thin far edge over it
  if (f > 0) { const y = round(lev + Yo); for (let x = 0; x < w; x++) if (I.a(x, y) && I.a(x - 1, y) && I.a(x + 1, y)) { put(x, y, ix(7 + hot * 0.5)); if (abs(x + 0.5 - X) < 8) put(x, y - 1, ix(4)); } }
  // it was broken once and is mended with gold: one seam from its crown to its foot, and two that leave it
  const seam = (L) => { for (let k = 0; k < L.length - 1; k++) { const [ax, ay] = L[k], [bx, by] = L[k + 1], n = max(abs(bx - ax), abs(by - ay)); for (let i = 0; i <= n; i++) { const x = round(lerp(ax, bx, i / n) * sw + X), y = round(lerp(ay, by, i / n) * sw + Yo); put(x, y, GOLD[b === 3 ? 4 : ay + by < -6 ? 3 : 2]); } } };
  seam([[-2, -11], [-1, -7], [-3, -2], [-1, 3], [-3, 8], [0, 13], [2, 17]]); seam([[-3, -2], [-8, 0], [-10, 3]]); seam([[-1, 3], [4, 5], [8, 4], [10, 7]]);
  // where the moon lies on it: one hard pane on the upper right, broken by the arris, and low on the left where it goes out
  for (const [x, y, n, c] of [[6, -11, 3, TOP - 1], [6, -10, 5, TOP], [7, -9, 5, TOP], [9, -8, 4, TOP - 1], [11, -6, 1, TOP], [11, -5, 1, TOP], [11, -4, 1, TOP - 1]]) for (let i = 0; i < n; i++) put(round(x * sw) + X + i, round(y * sw) + Yo, GL[c]);
  for (const [x, y] of [[-9, 5], [-8, 6], [-7, 7], [-6, 8]]) put(round(x * sw) + X, round(y * sw) + Yo, ix(6 + hot * 0.5));
  return line(I, INK); }

// ---------------------------------------------------------------- the signs round the lip: cut in the stone, and filled with blood one by one
const SIGNS = [['x.x', '.x.', 'x.x', '.x.'], ['xxx', '..x', '.x.', 'x..'], ['.x.', 'xxx', '.x.', '.x.'], ['x.x', 'xxx', 'x.x', 'x.x'], ['xx.', '.xx', 'xx.', '.xx'], ['x..', 'xxx', '..x', 'xxx'], ['.xx', 'x..', '.x.', 'xx.'], ['x.x', 'x.x', '.x.', '.x.'], ['xxx', 'x..', 'xx.', 'x..']];
export const signs = (I, land) => { const [n, pitch, y] = FONT.SIGN[land]; for (let k = 0; k < n; k++) SIGNS[k].forEach((r, j) => { for (let i = 0; i < 3; i++) if (r[i] === 'x') { const x = CX + round((k - (n - 1) / 2) * pitch) - 1 + i, Z = Y(y) + j; if (I.a(x, Z)) I.px(x, Z, INK); } }); };
export function sign(k, l) { const I = new Img(5, 6), c = [[B[2], B[3]], [B[3], B[4]], [B[4], GL[TOP]]][l]; if (l > 1) SIGNS[k].forEach((r, j) => { for (let i = 0; i < 3; i++) if (r[i] === 'x') for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) I.px(i + 1 + a, j + 1 + b, B[2]); }); SIGNS[k].forEach((r, j) => { for (let i = 0; i < 3; i++) if (r[i] === 'x') I.px(i + 1, j + 1, c[j < 2 ? 1 : 0]); }); return I; }

// ---------------------------------------------------------------- the chapel a rest room of the castle keeps it in: a pointed arch of two orders on
// shafts, its hood set with leaves; within, the wall goes back in a half round of cut stone, blind arches along its foot, ribs
// drawn up to a boss; oxblood hangings looped back, and the heart's own light on all of it
export const APSE = { W: 184, H: 204 };
export function apse() {
  const { W: w, H: h } = APSE, cx = w / 2, Q = (v) => h - v, P = { W: w, H: h, FLY: h, back: new Img(w, h), lamps: [{ x: cx, y: Q(70), z: 22, r: 92, k: 1.5, key: 5 }], moon: 0.55 }, R0 = 56, SP = 92;
  const arc = (r) => (x, y) => { const d = abs(x + 0.5 - cx), v = h - y - 0.5; return v < SP ? d < r : hypot(d + R0 * 0.42, v - SP) < r + R0 * 0.42; }, top = (r) => SP + sqrt((r + R0 * 0.42) ** 2 - (R0 * 0.42) ** 2), K = new Town(P, 0, 0, w, h), deep = { ...M.dressed, R: STN, b: 2.2, amp: 2.4 }, frame = { ...cutS, b: 3 }, mould = { ...M.dressed, R: STN, b: 3.4, amp: 3.2, still: 1 };
  // the half round within: courses that bow, darker the deeper; the vault over the springing, its ribs and their boss
  K.stones(arc(R0), [cx - R0, 0, cx + R0, h], deep, { ch: [11, 12], cl: [15, 22], z: -26, seed: 77, tone: 0.7, gone: 0, jit: 0.8, roll: 0, bev: 1.2 });
  K.tint((x, y) => { const d = (x + 0.5 - cx) / R0, v = h - y; return (abs(d) > 0.97 ? -0.6 : -1.1 * (1 - abs(d)) * 0.35) + d * 0.7 - (v > SP ? 0.2 + (v - SP) / 90 : 0) - (v < 10 ? 0.4 : 0); });
  const bossY = Q(SP + 46); for (const a of [-52, -30, 0, 30, 52]) { const n = 8, f = (t) => [cx + a * cos(t * PI / 2) ** 0.8, lerp(Q(SP), bossY, sin(t * PI / 2))]; for (let i = 0; i < n; i++) { const [x0, y0] = f(i / n), [x1, y1] = f((i + 1) / n); if (hypot(x1 - x0, y1 - y0) > 0.6) K.timber(x0, y0, x1, y1 - 0.3, 4, frame, { z: -20, wob: 0, rough: 0, t: a > 0 ? 0.3 : -0.4 }); } }
  K.slab(quad(cx - R0, Q(SP + 2), R0 * 2, 4), mould, { z: -17, bev: 1.4, h: 2 }); K.slab(disc(cx, bossY, 6.5), frame, { box: [cx - 8, bossY - 8, cx + 8, bossY + 8], z: -14, bev: 3, h: 4 });
  // blind arches along its foot, and the bench they stand on
  for (const [x, r] of [[-46, 6], [-28, 9], [28, 9], [46, 6]]) { const arch = (q) => (a, b) => { const d = abs(a + 0.5 - cx - x), v = h - b - 0.5; return v > 12 && (v < 50 ? d < q : hypot(d + q * 0.5, v - 50) < q * 1.5); }; K.slab((a, b) => arch(r)(a, b) && !arch(r - 2.4)(a, b), mould, { box: [cx + x - r - 1, Q(66), cx + x + r + 1, Q(11)], z: -19, bev: 1.2, h: 2, t: x > 0 ? 0.3 : -0.2 }); K.carve(arch(r - 2.4), 3, { box: [cx + x - r, Q(66), cx + x + r, Q(11)], t: 0.8 }); }
  K.slab(quad(cx - R0, Q(12), R0 * 2, 12), deep, { z: -14, bev: 1.6, h: 2.4, t: 0.3 });
  // the arch: two orders of cut stones, each with its roll; shafts with their bases and leafed heads under them
  const orders = [[R0, R0 + 7, 2, 0], [R0 + 7, R0 + 14, 8, 1]]; for (const [a, b, z, k] of orders) { const A = arc(a), Bb = arc(b); for (let n = -8; n <= 8; n++) { const ang = (n / 7.5) * 1.32, inA = (x, y) => { const t = atan2(x + 0.5 - cx, (h - y) - SP + 8); return (t >= ang - 0.088 || n === -8) && (t < ang + 0.088 || n === 8); }; K.slab((x, y) => Q(SP) > y && Bb(x, y) && !A(x, y) && inA(x, y), n === 0 ? frame : frame, { box: [cx - b - 2, Q(top(b)) - 3, cx + b + 2, Q(SP)], z, bev: 1.5, h: 2.4, t: (hash(n + 9, k, 5) - 0.5) * 0.8 + (n > 0 ? 0.35 : -0.25) }); }
    for (const s of [-1, 1]) { const x = cx + s * ((a + b) / 2); K.stones(inPoly(quad(min(cx + s * a, cx + s * b), Q(SP), b - a, SP)), [min(cx + s * a, cx + s * b), Q(SP), max(cx + s * a, cx + s * b), h], frame, { ch: [13, 16], cl: [9, 9], z: z - 3, seed: 5 + k, tone: 0.8, gone: 0, jit: 0.4, roll: 0 });
      K.timber(x, Q(SP - 8), x, Q(12), 5.4, mould, { z: z, wob: 0, rough: 0, t: s * 0.35 }); K.slab(quad(x - 4, Q(12), 8, 4), mould, { z: z + 4, bev: 1.3, h: 2 }); K.slab(quad(x - 5, Q(8), 10, 8), mould, { z: z + 5, bev: 1.6, h: 2.4, t: 0.2 });
      K.slab([[x - 3, Q(SP - 9)], [x + 3, Q(SP - 9)], [x + 5, Q(SP - 1)], [x - 5, Q(SP - 1)]], mould, { z: z + 4, bev: 1.4, h: 2.4 }); for (const q of [-2.6, 2.6]) K.slab(disc(x + q, Q(SP - 4), 2.4, 2), mould, { box: [x + q - 4, Q(SP), x + q + 4, Q(SP - 8)], z: z + 7, bev: 1.6, h: 2, t: 0.3 }); K.slab(quad(x - 5.5, Q(SP + 1), 11, 3), mould, { z: z + 8, bev: 1, h: 1.6, t: 0.4 }); } }
  // the hood over it, leaves along its back, and what it all runs up to: an iron thorn-crown about a drop of blood-glass
  { const a = R0 + 14, b = a + 3.4; K.slab((x, y) => y < Q(SP - 1) && arc(b)(x, y) && !arc(a)(x, y), mould, { box: [cx - b - 2, 0, cx + b + 2, Q(SP - 1)], z: 13, bev: 1.4, h: 2.4 });
    for (const s of [-1, 1]) { for (const t of [0.3, 0.58, 0.86, 1.12]) { const r = b - 1 + R0 * 0.42, x = cx + s * (r * sin(t) - R0 * 0.42), y = Q(SP + r * cos(t)); if (x * s < cx * s + 6) continue; K.slab([[x - 4, y + 2.5], [x + 4, y + 2.5], [x + s * 6, y - 1.5], [x + s * 5, y - 5], [x + s * 1.5, y - 5.5], [x - s * 2, y - 2.5]], mould, { z: 15, bev: 1.8, h: 2.6, t: s * 0.3 }); } K.slab([[cx + s * (b + 1), Q(SP - 3)], [cx + s * (a - 2), Q(SP - 3)], [cx + s * (a - 1), Q(SP + 3)], [cx + s * (b + 2), Q(SP + 3)]], mould, { z: 16, bev: 1.4, h: 2.2 }); }
    const ty = Q(top(b)); K.slab(quad(cx - 5, ty - 3, 10, 7), mould, { z: 17, bev: 1.6, h: 2.6, t: 0.3 }); K.slab(quad(cx - 6.5, ty - 6, 13, 3), mould, { z: 18, bev: 1, h: 1.6, t: 0.4 }); for (const [dx, dy, u] of [[-6, -13, 0], [6, -13, 0], [0, -18, 1]]) K.timber(cx + dx * 0.55, ty - 6, cx + dx, ty + dy, 3, iron, { z: 18, wob: 0, rough: 0, r1: 0.3 });
    K.after.push((I) => { for (let j = 0; j < 9; j++) { const m = [0, 1, 1, 2, 2, 3, 3, 2, 1][j]; for (let i = -m; i <= m; i++) I.px(cx - 1 + i, Q(top(R0 + 7)) - 6 + j, i > 0 ? B[3] : j > 6 ? B[1] : B[2]); } I.px(cx, Q(top(R0 + 7)) - 2, GL[TOP]); }); }
  // the hangings, gathered to a cord at either jamb: folds that hang plumb under it and are drawn in above it
  const red = { R: [CR[0], CR[0], CR[1], CR[2], CR[3] ?? B[3], E.glassR[3]], b: 2.3, amp: 2.6, tex: 'cloth', soft: 1 };
  { const y = Q(SP + 35); K.timber(cx - 50, y, cx + 50, y, 2.6, iron, { z: -2, wob: 0, rough: 0, t: 0.5 }); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) K.slab(disc(cx + s * (18 + i * 6), y + 0.5, 2, 2.6), bronze, { box: [cx + s * (18 + i * 6) - 3, y - 3, cx + s * (18 + i * 6) + 3, y + 4], z: 1, bev: 1, h: 1.4 }); }   // (the rod they run on)
  for (const s of [-1, 1]) { const x0 = cx + s * (R0 - 0.5), y0 = Q(SP + 33), yT = Q(52), wd = (y) => (y < yT ? lerp(31, 7.5, clamp((y - y0) / (yT - y0)) ** 0.75) : lerp(7.5, 15, clamp((y - yT) / 34) ** 0.7)); K.field([cx - R0, y0, cx + R0, h - 1], (x, y) => { const k = s * (x0 - x - 0.5); return y >= y0 && k >= 0 && k < wd(y) + sin(y / 5) * 0.4 && arc(R0)(x, y) && y < h - 2 - (k % 5 < 1.4 ? 1 : 0); }, (x, y) => { const k = s * (x0 - x - 0.5) / wd(y); return -6 + 2.6 * cos(k * TAU * 2.6 + (y < yT ? (yT - y) * 0.012 : 0)) + 2 * sin(k * PI); }, red, {});
    K.slab(quad(min(x0, x0 - s * 9), yT - 1.5, 9, 3), { ...M.gilt, R: GOLD }, { z: 0, bev: 1, h: 1.6, t: 0.2 }); K.timber(x0 - s * 6, yT + 1, x0 - s * 6.5, yT + 9, 2.4, { ...M.gilt, R: GOLD }, { z: 0, wob: 0, rough: 0, r1: 1.5 }); }
  K.put(); return line(P.back); }

// ---------------------------------------------------------------- preview
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const [out = 'heartfont.png', ...ls] = process.argv.slice(2), lands = ls.length ? ls : ['castle', 'city', 'woods', 'town'], ks = [0, 3, 7], hero = await heroStanding();
  const O = new Img(ks.length * (W + 24) + 40, lands.length * (H + 8)); O.rect(0, 0, O.w, O.h, ST[1]);
  lands.forEach((l, j) => ks.forEach((k, i) => { const x = 40 + i * (W + 24), y = j * (H + 8) + 6; O.blit(body(l, [1, 1, 2][i]), x, y); O.blit(guard(l, k, -1), x, y); O.blit(heart([2, 3, 7][i], [0, 0, 1][i]), x + CX - HEART.X, y + Y(FONT.HEART) - HEART.Y); O.blit(guard(l, k, 1), x, y); if (hero) O.blit(hero.img, x + CX - 58 - hero.ox, y + H - hero.oy); }));
  if (process.env.APSE) { const A = apse(), Z = new Img(APSE.W + 80, APSE.H + 10); Z.rect(0, 0, Z.w, Z.h, E.hall[2]); const x = 40, y = 6; Z.blit(A, x, y); const X = x + APSE.W / 2 - CX, V = y + APSE.H - H; Z.blit(body('castle', 1), X, V); Z.blit(guard('castle', 0, -1), X, V); Z.blit(heart(2, 0), X + CX - HEART.X, V + Y(FONT.HEART) - HEART.Y); Z.blit(guard('castle', 0, 1), X, V); if (hero) Z.blit(hero.img, x + 30 - hero.ox, y + APSE.H - hero.oy); Z.save(process.env.APSE, 1); }
  O.save(out, 1); console.log(out, O.w, O.h); }
async function heroStanding() { try { const fs = await import('node:fs'), { readPng } = await import('./arealib/png.mjs'), D = JSON.parse(fs.readFileSync('assets/art.json', 'utf8')).atlases.hero, n = Object.keys(D.frames).find((q) => /^idle/.test(q)), F = D.frames[n], I = readPng('assets/' + D.src), o = new Img(F.w ?? F[2], F.h ?? F[3]), [fx, fy, fw, fh, ox, oy] = Array.isArray(F) ? F : [F.x, F.y, F.w, F.h, F.ox, F.oy]; for (let y = 0; y < fh; y++) for (let x = 0; x < fw; x++) { const c = I.get(fx + x, fy + y); if (c >>> 24) o.px(x, y, c); } return { img: o, ox, oy }; } catch (e) { console.log('(no hero in the preview: ' + e.message + ')'); return null; } }
