// Where the Gallowswood's rivers meet the ground. The water itself is drawn by the game (src/enemies.js drawLiquids); these
// lie in front of it, so that no river ends in a ruled line: ws<E|W><h> the bank under water, h tiles deep (E: the earth is
// to its west), slumped into a slope of mud and stones with sedge let down over the waterline; wb0-5 the bed, 32 px
// lengths of silt and pebbles that join in any order, wbh a half length; ww0-3 waterweed combed by the stream.
import { Img, hash, rng, clamp } from './px.mjs';
import { idx, EA, GR, RT, MO, OLV, CHAR, ASH, GRAVE, GROT, E as ENV } from './woods_kit.mjs';
import { stone } from './woods_ground.mjs';
import { tidy, vnoise } from './woods_forge.mjs';
const { sin, abs, max, min, floor, round, sqrt, PI } = Math, WA = ENV.water;
// under water everything goes to the river's own dark: a tone t of a thing d px down
const DEEP = [WA[0], WA[0], WA[1], WA[1], WA[2], WA[3]];
const SOIL = { 2: EA, 3: [EA[0], EA[1], EA[2], RT[1], EA[4], RT[2]], 5: GROT, 6: [CHAR[0], CHAR[1], ASH[0], ASH[1], ASH[2], ASH[3]] }, SEDGE = { 2: MO, 3: GR, 5: GRAVE, 6: null };
export const drowned = (R, t, d) => (d < 5 + (t & 1) * 3 ? idx(R, clamp(t, 0, 3)) : d < 22 ? (t > 2 ? WA[2] : t > 1 ? idx(R, 1) : t > 0 ? WA[1] : idx(R, 0)) : DEEP[clamp(t + (t > 1 ? 1 : 0), 0, 5)]);
function bank(st, h, dir) { const H = h * 16, up = 7, W = 48, LD = 14, I = new Img(W, H + up + 6), LAND = [], R = SOIL[st], lit = dir === 'E' ? 1 : 0, sd = st * 31 + h * 7 + lit * 3, r = rng(900 + sd), D = (y) => { const t = y / H, sl = h === 1 ? 3 + 7 * t : 3 + 4 * t + 13 * max(0, t - 0.62) / 0.38; return round(sl + (vnoise(y / 9, sd, 3) - 0.5) * (h === 1 ? 3 : 7) + (vnoise(y / 3, sd, 4) - 0.5) * 2.4); };
  for (let y = 0; y < H + 4; y++) for (let x = 0; x < D(min(y, H)); x++) { const e = D(min(y, H)) - x, n = vnoise(x / 5, y / 4, sd), led = D(max(0, y - 2)) < x; I.px(x, up + y, x < 1.5 + vnoise(y / 7, sd, 15) * 7 && e > 2 ? idx(R, n > 0.55 ? 1 : 0) : drowned(R, 1 + (n > 0.62 ? 1 : n < 0.36 ? -1 : 0) + (led ? 2 : 0) + (lit && e < 3 ? 1 : 0), y)); }
  const F = { set: (x, y, c) => { if (y < H + up + 4 && x >= 0) I.px(round(x), round(y), c); }, kind: () => 0 };
  // and back into the earth it has wetted: a dark seep whose edge wanders, a stone or two lying across the line of it
  for (let y = 0; y < H + 4; y++) { const L = round(4 + (vnoise(y / 11, sd, 13) - 0.3) * 13 + (vnoise(y / 3, sd, 14) - 0.5) * 3); for (let x = 1; x <= clamp(L, 2, LD - 1); x++) { const n = vnoise((40 - x) / 5, y / 4, sd); LAND.push([-x, up + y, idx(R, x > L - 2 ? 1 : n > 0.62 ? 1 : 0)]); } }
  if (h > 1) for (let k = 0, y = 12 + r() * 12; y < H - 6; y += 22 + r() * 22, k++) { const rx = 4 + r() * 4; stone({ set: (x, yy, c) => { x = round(x); if (x < 0 && x > -LD && yy < H + up) LAND.push([x, round(yy), c]); else F.set(x, yy, c); }, kind: () => 0 }, -1 + (r() - 0.5) * 4, up + y, rx, rx * 0.64, sd * 23 + k, { R: GROT, b: 1, max: 3, sh: R[0], round: true }); }
  let y = 8 + r() * 5; while (h > 1 && y < H - 8) { const rx = 3 + r() * r() * 7, deep = y > 20; stone(F, D(round(y)) - rx * (0.3 + r() * 0.5), up + y, rx, rx * 0.66, sd * 9 + round(y), { R: deep ? DEEP : GROT, b: deep ? 2 : 1, max: deep ? 5 : 3, sh: WA[0], round: true }); y += 13 + r() * 20; }
  for (let k = 0; k < (h === 1 ? 2 : 5); k++) { const rx = 2.4 + r() * 4; stone(F, 3 + r() * D(H) * 1.15, up + H + 1 - rx * 0.4, rx, rx * 0.66, sd * 13 + k, { R: h === 1 ? GROT : DEEP, b: 2, max: h === 1 ? 3 : 5, sh: WA[0], round: true }); }
  // root hairs let down in the water
  if (st !== 5) for (let k = 0; k < (h === 1 ? 1 : 4); k++) { const y0 = 4 + r() * min(H * 0.5, 34), L = h === 1 ? 6 : 9 + r() * 16, x0 = D(round(y0)) - 2; for (let j = 0; j < L; j++) { const x = x0 + sin(j / 6 + k) * 1.6 + j * 0.25; I.px(round(x), round(up + y0 + j), y0 + j < 18 ? RT[j < L * 0.5 ? 1 : 0] : WA[j < L * 0.6 ? 2 : 1]); } }
  // the waterline: wet earth, its lip of light, and what hangs over it
  for (let x = 0; x < D(0) + 1; x++) { I.px(x, up, idx(R, 0)); I.px(x, up + 1, WA[0]); } for (let i = 0; i < 6; i++) if (hash(i, sd, 2) > 0.3) I.px(D(1) + i, up + (i > 3 ? 1 : 0), WA[3]);
  const S = SEDGE[st]; if (S) for (let k = 0; k < 13; k++) { const q = r(), L = 5 + r() * 9, dx = 3 + r() * 9; for (let j = 0; j < L; j++) { const t = j / L; I.px(round(q * 5 - 2 + dx * t), round(up - 3 - sin(t * PI * 0.75) * 4 + t * t * 9), idx(S, (q > 0.5 ? 2 : 1) + (t > 0.35 && t < 0.8 ? 1 : 0) + lit)); } }
  const J = new Img(W + LD, I.h); J.blit(I, LD, 0); for (const [x, y, c] of LAND) if (y < J.h && y >= up) J.px(LD + x, y, c); const O = dir === 'E' ? J : J.flipX(), b = tidy(O).bounds(); return [O.crop(b.x, b.y, b.w, b.h), (dir === 'E' ? LD : W) - b.x, up - b.y]; }
// the bed: his feet are on row 6; silt drifts to five px over it
function bed(st, v, w = 32) { const I = new Img(w, 20), R = SOIL[st], sd = st * 17 + v * 5, r = rng(700 + sd), top = (x) => { const u = x / w; return 5 - round(sin(u * PI) * (1.5 + 2.2 * vnoise(x / 8, sd, 3)) * (v % 3 === 2 ? 0.4 : 1)); };
  for (let x = 0; x < w; x++) for (let y = top(x); y < 13 + round(3 * hash(x >> 2, st, 5)); y++) { const d = y - top(x), n = vnoise(x / 4, y / 2, sd); I.px(x, y, d === 0 ? (hash(x >> 1, sd, 6) > 0.35 ? WA[2] : WA[1]) : d < 3 ? (n > 0.55 ? idx(R, 1) : WA[1]) : d < 6 ? idx(R, n > 0.5 ? 1 : 0) : idx(R, 0)); }
  const F = { set: (x, y, c) => { if (x >= 1 && x < w - 1) I.px(round(x), round(y), c); }, kind: () => 0 }; for (let k = 0; k < (w > 16 ? 2 + (v & 1) * 2 : 1); k++) { const rx = 1.6 + r() * 3.2, x = 5 + r() * (w - 10); stone(F, x, top(floor(x)) + 1, rx, rx * 0.62, sd * 11 + k, { R: DEEP, b: 2, max: 5, sh: WA[0], round: true }); }
  return [I, 0, 6]; }
function weed(st, v) { const h = [26, 44, 18, 34][v], W = 46, I = new Img(W, h + 4), r = rng(800 + v + st), G = st === 6 ? [WA[1], WA[1], WA[2]] : [WA[1], WA[2], idx(st === 3 ? OLV : MO, 1)];
  for (let k = 0; k < 7; k++) { const x0 = 10 + k * 2 + r() * 2, L = h * (0.5 + r() * 0.5), lean = 8 + r() * 12; for (let j = 0; j < L; j++) { const t = j / L, x = x0 + lean * t * t + sin(j / 5 + k) * 1.4; I.px(round(x), h - j, G[k % 3 === 0 ? 0 : t > 0.7 ? 2 : 1]); if (t > 0.15 && t < 0.85) I.px(round(x) + 1, h - j, G[k % 3 === 0 ? 0 : t > 0.4 ? 2 : 1]); if (j % 5 === k % 5 && t > 0.2) { I.px(round(x) - 1, h - j, G[1]); I.px(round(x) + 2, h - j - 1, G[1]); } } }
  const b = I.bounds(); return [I.crop(b.x, b.y, b.w, b.h), 14 - b.x, h - b.y]; }
// solid ground that stands in a river, seen through the water: earth between its two sides (xl, xr by the depth y), stones in
// it, its east side lit a little; what he walks into or stands on must show
function under(st, w, H, xl, xr, sd) { const E = 22, I = new Img(w + E * 2, H + 8), R = SOIL[st], r = rng(sd * 77), at = (f, y, s) => f(y) + s * ((vnoise(y / 8, sd, s + 5) - 0.4) * 5 + (vnoise(y / 2.6, sd, s + 9) - 0.5) * 2.2 + max(0, y / H - 0.7) * 34 * (xl(H) === xl(0) ? 1 : 0.3)), L = (y) => at(xl, y, xl(H) < xl(0) ? -1 : -0.5), Q = (y) => at(xr, y, xr(H) > xr(0) ? 1 : 0.5), inn = (x, y) => y >= 0 && y < H + 5 && x >= L(y) && x <= Q(y);
  for (let y = 0; y < H + 5; y++) for (let x = floor(L(y)); x <= Q(y); x++) { const n = vnoise(x / 9, y / 5, sd) * 0.6 + vnoise(x / 3.5, y / 2.5, sd + 1) * 0.4, top = !inn(x, y - 2) && y > 1, e = min(x - L(y), 9), d = Q(y) - x; I.px(E + x, y, drowned(R, clamp(1 + (n > 0.6 ? 1 : n < 0.38 ? -1 : 0) + (top ? 2 : 0) + (d < 3 ? 1 : 0) - (e < 2 ? 1 : 0), 0, 4), y)); }
  const F = { set: (x, y, c) => { x = round(x); y = round(y); if (inn(x, y) || (y > H - 8 && y < H + 5)) I.px(E + x, y, c); }, kind: () => 0 }; for (let y = 9 + r() * 6; y < H - 2; y += 5 + r() * 7) { const a = L(y), b = Q(y), x = a + (b - a) * (0.06 + 0.88 * r()), rx = 3 + r() * r() * 8, deep = y > 20; stone(F, x, y, rx, rx * 0.64, sd * 5 + round(y), { R: deep ? DEEP : GROT, b: deep ? 2 : 1, max: deep ? 5 : 3, sh: WA[0], round: true }); }
  return [tidy(I), E, 0]; }
const SHELF = 64, MOUNDS = { 5: {}, 3: { isle: () => under(3, 144, 64, () => 0, () => 143, 7) }, 6: { shelfE: () => under(6, SHELF, SHELF, () => 7, (y) => y, 11), shelfW: () => under(6, SHELF, SHELF, (y) => 63 - y, () => 56, 13) } };
const DEPTHS = { 2: [5], 3: [4], 5: [1], 6: [1, 4] };
export const WATER = Object.fromEntries(Object.entries(DEPTHS).map(([st, hs]) => { st = +st; const F = {}; for (const h of hs) for (const d of ['E', 'W']) F['ws' + d + h] = () => bank(st, h, d); for (let v = 0; v < 6; v++) F['wb' + v] = () => bed(st, v); F.wbh = () => bed(st, 1, 16); if (hs.some((h) => h > 1)) for (let v = 0; v < 4; v++) F['ww' + v] = () => weed(st, v); return [st, { ...F, ...MOUNDS[st] }]; }));
