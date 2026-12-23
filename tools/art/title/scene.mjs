// What stands behind the game's name on the title (src/title.js lays it out; tools/art/title.mjs bakes it into assets/title/).
// The night Lord Velscour made when he put out the sun: the sun itself, black, with a guttering cold ring; himself under it,
// the size of the sky, with the sun between his horns, the name hung before his crown and his eyes just under it (lord.mjs);
// Phobos on fire at the foot of him (the city's own houses and towers, tools/art/phobos/skyline.mjs, a good way off), its smoke
// going up on the wind; a sea of fog; and near to, on a broken crag, one man come to fetch the morning back (straker.mjs), with
// one of Velscour's war banners left standing across from him. There is no castle in it: what is behind the name is the lord of it.
// Everything is placed from the sun's middle (it hangs exactly round the bell in the name). Two lights: the ring's, cold, from
// above; the fires', from below. Master ramps, hard bands, no dither; a patch smaller than a cluster takes the tone beside it.
import { Img, clamp, vnoise, hash, rng, smooth } from '../px.mjs';
import { ENV as E, PHOBOS as PH, INK } from '../palette.mjs';
import { Town } from '../town_light.mjs';
import { blank, house, tone } from '../town_sky.mjs';
import { tower, burnt } from '../phobos/skyline.mjs';
import { hornedBanner, HORNED_LIVERY } from '../heraldry_horned.mjs';
import { lord, eyes, EYEN, POSES, FRONT, COLD } from './lord.mjs';
import { straker } from './straker.mjs';
import { hangRows, hangSwing } from '../../../src/wave.js';
const S = E.sky, ICE = E.ice, MO = E.moon, EM = E.firestone, FL = E.flame, BK = PH.black, HL = E.hall, GD = E.gold;
const { sin, cos, abs, max, min, floor, round, hypot, atan2, sqrt, exp, PI } = Math;
export const SUNR = 41, LORD_HEAD = { x: 228, y: 124, w: 184, h: 146 };   // (the part of him that turns, in his picture's pixels)

// clusters: any patch of one tone smaller than `n` pixels takes the tone beside it
export function clean(B, w, h, n) { for (let pass = 0; pass < 2; pass++) { const seen = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) { if (seen[i]) continue; const c = B[i], st = [i], cells = [], cnt = new Map(); seen[i] = 1;
    while (st.length) { const q = st.pop(); cells.push(q); const x = q % w; for (const j of [x ? q - 1 : -1, x < w - 1 ? q + 1 : -1, q - w, q + w]) { if (j < 0 || j >= w * h) continue; if (B[j] === c) { if (!seen[j]) { seen[j] = 1; st.push(j); } } else cnt.set(B[j], (cnt.get(B[j]) || 0) + 1); } }
    if (cells.length >= n || !cnt.size) continue; const to = [...cnt.entries()].sort((a, b) => b[1] - a[1])[0][0]; for (const q of cells) B[q] = to; } } return B; }
const lay = (B, w, h, R) => { const I = new Img(w, h); for (let i = 0; i < w * h; i++) if (B[i] >= 0) I.d[i] = R[B[i]]; return I; };

// ---- the night: a few wide bands closing on the ring, and stars where the ring does not drown them
export const SKY = { w: 720, h: 330, ox: 360, oy: 112 };
export function sky() { const { w, h, ox, oy } = SKY, B = new Int8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const dx = (x + 0.5 - ox) / 1.55, dy = y + 0.5 - oy, r = hypot(dx, dy), a = atan2(dy, dx), v = r + (vnoise(cos(a) * 3 + 9, sin(a) * 3 + 9, 5) - 0.5) * 34 + (vnoise(x / 46, y / 15, 8) - 0.5) * 26; B[y * w + x] = v < 122 ? 3 : v < 172 ? 2 : v < 216 ? 1 : 0; }
  const I = lay(clean(B, w, h, 60), w, h, [S[0], S[1], S[2], S[3]]), r = rng(77);
  for (let n = 0; n < 130; n++) { const x = 4 + floor(r() * (w - 8)), y = 4 + floor(r() * 220), big = r() < 0.14, q = B[y * w + x], d = hypot((x - ox) / 1.4, y - oy); if (d < 104) continue; if (big && q < 2) { I.px(x, y, MO[2]); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) I.px(x + i, y + j, S[5]); } else { I.px(x, y, r() < 0.4 ? S[7] : S[5]); } }
  return I; }

// ---- the ring: a halo close in, and tongues of it standing out, long to the east and west and short over the poles.
// It gutters like a candle he has pinched and not quite put out: four phases, the tongues longer and shorter by turns
export const RING = { w: 300, h: 216, ox: 150, oy: 104 }, PHASES = 4;
const RINGR = [S[4], ICE[1], ICE[2], ICE[3], ICE[4], ICE[5], ICE[6]], DAWNR = [EM[2], EM[3], EM[4], FL[2], FL[3], FL[4], FL[5]];   // (the second: the same ring when the sun behind it catches)
const at2 = (a, k, p, s) => vnoise(cos(a) * k + 40, sin(a) * k + 40 + p, s);
export function corona(ph = 0, dawn = 0, flare = 0) { const { w, h, ox, oy } = RING, B = new Int8Array(w * h).fill(-1), c = cos(ph * PI / 2) * 0.16, s = sin(ph * PI / 2) * 0.16;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const dx = x + 0.5 - ox, dy = y + 0.5 - oy, r = hypot(dx, dy), a = atan2(dy, dx); if (r < SUNR - 1) continue; const u = (r - SUNR) / SUNR;
    // (the tongues bend as they go out; the phase walks a small circle through the noise, so the fourth runs into the first)
    const bend = a + 0.16 * sin(a * 3 + 0.7) * u, eq = abs(cos(a)) ** 1.6, n = 0.4 * at2(bend + c * 0.3, 1.9, s, 3) + 0.36 * at2(bend, 5.2, c, 5) + 0.24 * at2(bend, 12, s * 1.6, 9);
    const reach = (0.5 + flare * 0.9 + 2.1 * smooth(clamp((n - 0.3) / 0.36))) * (0.72 + 0.68 * eq), v = 1 / (1 + (u / reach) * 1.9) ** 1.4 * clamp((2.55 - hypot(dx, dy < 0 ? dy * 0.9 : dy * 1.35) / SUNR + 0.5 * (at2(bend, 4, c, 11) - 0.5)) / 0.7);   // (and none of it gets out past his horns)
    const q = floor((v - 0.2) / 0.8 * 7.6 + flare * (1.7 - 0.5 * u)); if (q >= 0) B[y * w + x] = min(6, q); }
  return lay(clean(B, w, h, 12), w, h, dawn ? DAWNR : RINGR); }
// the sun put out: a disc of night with a breath of cold light round its limb
export function disc() { const R = SUNR + 3, n = R * 2 + 1, I = new Img(n, n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const dx = x - R, dy = y - R, r = hypot(dx, dy), a = atan2(dy, dx); if (r > SUNR + 1.5) continue;
    const t = vnoise(cos(a) * 2.2 + 40, sin(a) * 2.2 + 40, 21); if (r > SUNR - 1.1) { I.px(x, y, r > SUNR + 0.4 && t < 0.42 ? ICE[5] : t > 0.6 ? MO[3] : ICE[6]); continue; }
    const m = vnoise(x / 11, y / 9, 31) * 0.6 + vnoise(x / 5, y / 4, 33) * 0.4, limb = r > SUNR - 5; I.px(x, y, limb ? (m > 0.56 ? S[2] : S[1]) : m > 0.62 ? S[1] : S[0]); }
  return I; }

// ---- cloud: heads of it piled up on either hand, soft in themselves, and along the shoulder each head turns to the ring one
// unbroken lit edge
export const CLOUD = { w: 720, h: 230, ox: 360, oy: 60 };
export function clouds(rank) { const { w, h, ox, oy } = CLOUD, L = [], r = rng(rank ? 61 : 29), R = rank ? [S[0], S[1], S[2], S[3], ICE[1], ICE[2]] : [S[1], S[2], S[3], S[4], ICE[2], ICE[3]];
  const top = (u, s) => (rank ? 128 - 96 * u ** 1.2 : 104 - 122 * u ** 1.05) + (s > 0 ? 8 : 0);
  for (const s of [-1, 1]) { let x = rank ? 112 : 124; while (x < 400) { const u = (x - 90) / 270, q = (rank ? 27 : 20) * (0.75 + 0.6 * r()) * (0.85 + u * 0.5), y = oy + top(u, s) + (r() - 0.5) * 12; L.push([ox + s * x, y, q * 1.3, q]); for (let k = 0; k < 3; k++) { const a = -PI * (0.18 + 0.28 * k + r() * 0.1), p = q * (0.46 + 0.16 * r()); L.push([ox + s * x + cos(a) * q * 1.1, y + sin(a) * q * 0.66, p * 1.25, p]); } x += q * (1.2 + r() * 0.4); } }
  const Z = new Float32Array(w * h), foot = (x) => { const u = (abs(x - ox) - 104) / 256; return u > 0 ? oy + top(u, x > ox ? 1 : -1) + 10 : 999; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let z = 0; for (const c of L) { const d = ((x - c[0]) / c[2]) ** 2 + ((y - c[1]) / c[3]) ** 2; if (d < 1) z = max(z, sqrt(1 - d) * c[3] + (c[1] - oy) * 0.16 + 24); } if (y > foot(x)) z = max(z, 20 + (y - oy) * 0.16); Z[y * w + x] = z; }
  const at = (x, y) => Z[clamp(round(y), 0, h - 1) * w + clamp(round(x), 0, w - 1)], B = new Int8Array(w * h).fill(-1), V = new Float32Array(w * h), T = new Float32Array(w * h);
  // how it lies to the light, as a whole: the pile's own slope, much smoothed, so that no head is a stone
  const blur = (A, O, q) => { for (let y = 0; y < h; y++) { let a = 0; for (let x = -q; x <= q; x++) a += A[y * w + clamp(x, 0, w - 1)]; for (let x = 0; x < w; x++) { O[y * w + x] = a / (2 * q + 1); a += A[y * w + min(w - 1, x + q + 1)] - A[y * w + max(0, x - q)]; } } for (let x = 0; x < w; x++) { let a = 0; for (let y = -q; y <= q; y++) a += O[clamp(y, 0, h - 1) * w + x]; for (let y = 0; y < h; y++) { V[y * w + x] = a / (2 * q + 1); a += O[min(h - 1, y + q + 1) * w + x] - O[max(0, y - q) * w + x]; } } O.set(V); };
  blur(Z, T, 5); blur(Float32Array.from(T), T, 4); const tt = (x, y) => T[clamp(round(y), 0, h - 1) * w + clamp(round(x), 0, w - 1)];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const z = Z[y * w + x]; if (!z) continue; const dx = ox - x, dy = oy - 22 - y, d = hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, low = y > foot(x) - 2;
    let e = 99; if (!low) for (let k = 1; k < 9; k++) if (at(x + ux * k, y + uy * k) < z - 5 - k * 0.9) { e = k; break; } const f = d / 300, n = (tt(x - ux * 3, y - uy * 3) - tt(x + ux * 3, y + uy * 3)) / 6 - max(0, y - foot(x)) / 46;
    B[y * w + x] = e <= 1 + 1.6 * clamp(1.25 - f) ? 5 : e <= 3.4 * clamp(1.4 - f) + 1 ? 4 : n > 0.62 ? 3 : n > 0.1 ? 2 : n > -0.55 ? 1 : 0; }
  return lay(clean(B, w, h, 18), w, h, R); }

// ---- Phobos: the city's own houses and towers (tools/art/phobos/skyline.mjs) at half their distance again, terrace under
// terrace, lower in the middle, where he stands behind it. Three great fires and a small one stand behind the rooflines; they and
// their smoke are not painted but burn live (src/blaze.js): here are the red air about them (`haze`), the city in front of them, and
// what they light of it, dull (in the city's own picture) and at a leap (`lit`, laid over it when a fire flares). A fire: [x, half its width, its height, seed]
export const CITY = { w: 640, h: 150, ox: 320, foot: 128 }, BLAZE = [[196, 54, 52, 3], [458, 36, 60, 8], [596, 40, 34, 5], [44, 42, 38, 11]];
const T0 = tone([S[2], S[2], S[3], S[4], S[5], S[6]], 1.3, 2.4), T1 = tone([S[0], S[1], S[2], S[3], S[4], S[5]], 1.3, 2.4), T2 = tone([S[0], S[0], S[1], S[2], S[3], S[4]], 1.1, 2.4);
const crest = (x) => 86 + 15 * exp(-(((x - 320) / 96) ** 2)) - 7 * cos((x - 320) / 640 * PI * 2 - PI) - 4 * sin(x / 41 + 1);
// how near its light a place is: 1 at the fire's own foot, 0 out of reach, and which way the fire lies
const near = (x, y) => { let k = 0, side = 1; for (const [c, R, T] of BLAZE) { const q = 1 - hypot(max(0, abs(x - c) - R * 0.55), max(0, y - crest(c)) * 1.5) / (T * 0.95); if (q > k) { k = q; side = x < c ? 1 : -1; } } return [k, side]; };
export function haze() { const { w, h } = CITY, B = new Int8Array(w * h).fill(-1);
  for (const [cx, R, T, sd] of BLAZE) for (let x = max(0, cx - R * 2); x < min(w, cx + R * 2); x++) for (let y = 0; y < crest(x) + 24; y++) { const off = clamp((abs(x - 320) - 60 - 22 * vnoise(x / 9, 4, sd)) / 70) ** 0.6, g = off - hypot((x - cx) / R / 1.7, (crest(cx) + 18 - y) / (T * 1.55)) + (vnoise(x / 13, y / 9, sd) - 0.5) * 0.4 + (vnoise(x / 6, y / 5, sd + 1) - 0.5) * 0.14, k = g > 0.5 ? 2 : g > 0.28 ? 1 : g > 0.08 ? 0 : -1; if (k > B[y * w + x]) B[y * w + x] = k; }
  return lay(clean(B, w, h, 14), w, h, [HL[1], EM[1], EM[2]]); }
export function city() { const { w, h } = CITY, P = blank(w, h), I = P.back, lit = new Img(w, h);
  const ranks = [[T0, 0, 3, 8, 8, 8, 0.22, 0], [T1, 18, 8, 11, 10, 11, 0.24, 0.1], [T2, 37, 14, 15, 13, 14, 0.2, 0]];
  ranks.forEach(([m, dy, sd, w0, wv, wh, lt, bn], q) => { const J = blank(w, h), K = new Town(J, 0, 0, w, h), r = rng(sd * 91 + 5);
    if (!q) for (const [x, b, t, head] of [[18, 6, 30, 'cone'], [96, 7, 40, 'cone'], [106, 5, 27, 'cone'], [158, 8, 23, 'crown'], [262, 5, 24, 'cone'], [384, 6, 27, 'lantern'], [506, 8, 44, 'cone'], [518, 5, 30, 'cone'], [552, 8, 22, 'crown'], [624, 6, 34, 'cone']]) tower(K, x, crest(x) + 12, b, t, m, (x % 3) * 4, { head, lit: 0.4, cone: head === 'cone' ? b * 2.3 : undefined });
    let x = -6; while (x < w) { const c = w0 + floor(r() * wv), yb = crest(x + c / 2) + 10 + dy + (r() - 0.5) * 7, rh = 6 + r() * 6 + q; if (hash(floor(x), sd, 4) < bn) burnt(K, x, yb, c, wh, rh, m, (floor(x) % 3) * 3); else house(K, x, yb, c, wh, rh, m, (floor(x) % 3) * 3, { slate: 1, lit: lt * 0.7, gable: hash(floor(x), sd) < 0.66 }); x += c - 1 + (r() < 0.16 ? 3 + r() * 6 : 0); }
    K.tint((x) => -0.8 * near(x, crest(x))[0]); K.put(); const M = J.back;
    // the light: on the planes that look at a fire and nowhere else, deepest at the edge that turns to it, a tone for every step off; the
    // last rank of roofs, nearest to us, is only a shape against all that. What is on the far side of a ridge stays black
    const reach = [4, 5, 0][q]; if (reach) { const A = new Int8Array(w * h).fill(-1), C = new Int8Array(w * h).fill(-1), sky = (x, y) => y < 0 || (y < crest(x) + dy + 14 && !M.get(x, y));
      for (let x = 2; x < w - 2; x++) for (let y = 1; y < h; y++) { if (!M.get(x, y)) continue; const [k0, sd2] = near(x, y), k = k0 - q * 0.2; if (k < 0.06) continue; let d = 0; for (let s = 1; s <= reach && !d; s++) if (sky(x + sd2 * s, y - (s >> 1)) && sky(x + sd2 * s, y)) d = s; const flat = !d && sky(x, y - 1) && sky(x + sd2, y - 1) ? 1 : 0; if (!d && !flat) continue; const v = k * 5.2 - (d || 1.4) * 0.72 + 0.4; if (v > 0.5) A[y * w + x] = min(4, floor(v)); if (v > -0.5) C[y * w + x] = min(5, floor(v + 1.2)); }
      const tones = [EM[1], EM[2], EM[3], EM[4], FL[2], FL[3]], ok = (B) => { clean(B, w, h, 4); return lay(B, w, h, tones); }; for (let i = 0; i < w * h; i++) if (M.d[i]) lit.d[i] = 0; const a = ok(A), c = ok(C); for (let i = 0; i < w * h; i++) { if (!M.d[i]) continue; if (c.d[i]) lit.d[i] = c.d[i]; if (a.d[i]) M.d[i] = a.d[i]; } }
    else for (let i = 0; i < w * h; i++) if (M.d[i]) lit.d[i] = 0;
    // at the foot of it all, down by the fog, no window is lit
    if (q === 2) { const hot = new Set([...EM.slice(3), ...FL]); for (let y = h - 34; y < h; y++) for (let x = 0; x < w; x++) if (hot.has(M.get(x, y))) M.px(x, y, S[1]); }
    I.blit(M, 0, 0); });
  return { city: I, lit }; }
// the fires on the fog before them: long flat streaks of it, the widest nearest the roofs
export const GLOW = { w: 640, h: 30 };
export function glowOn() { const { w, h } = GLOW, B = new Int8Array(w * h).fill(-1); for (const [cx, R, T, sd] of BLAZE) for (let y = 0; y < h; y++) for (let x = max(0, cx - R * 2); x < min(w, cx + R * 2); x++) { const u = (x - cx) / (R * (1.5 - y / h * 0.5)), v = y / h, n = vnoise(x / 26, y / 2.2, sd), q = (1 - u * u) * (1 - v * 0.9) * (T / 58) + (n - 0.62) * 1.1; const k = q > 0.66 ? 2 : q > 0.46 ? 1 : q > 0.3 ? 0 : -1; if (k > B[y * w + x]) B[y * w + x] = k; }
  return lay(clean(B, w, h, 9), w, h, [EM[0], EM[1], EM[2]]); }

// ---- the sea of fog: rank behind rank of long low heads, wrapping, lit along their tops by the ring
function seaOf(w, h, ranks, seed) { const B = new Int8Array(w * h).fill(-1), n = 5, tone = new Int8Array(w * h);
  ranks.forEach(([y0, T, L], k) => { const H = [], N = round(w / L), r = rng(seed + k * 7); for (let i = 0; i < N; i++) { const s = 0.6 + 0.6 * r(), x = (i + 0.25 + 0.5 * r()) * L, y = y0 + T * (1 - s); H.push([x, y, L * (0.7 + 0.3 * s), T * s]); for (let j = 0; j < 5; j++) { const u = (j - 2) / 2.4 + (r() - 0.5) * 0.2, q = 0.24 + 0.16 * r(); H.push([x + u * L * 0.7, y - T * s * sqrt(max(0, 1 - u * u)) * 0.6, L * q, T * q * 1.3]); } }
    for (let y = max(0, floor(y0 - T * 1.4)); y < h; y++) for (let x = 0; x < w; x++) { let b = null, v = 1, ex = 0; for (const c of H) { let d0 = x - c[0]; if (d0 > w / 2) d0 -= w; if (d0 < -w / 2) d0 += w; const d = (d0 / c[2]) ** 2 + (y > c[1] ? 0 : ((y - c[1]) / c[3]) ** 2); if (d < 1 && (!b || c[1] - c[3] * 0.2 > b[1] - b[3] * 0.2)) { b = c; v = d; ex = d0; } } if (!b) continue;
      const ny = (y - b[1]) / b[3], l = -min(ny, 0.4) * 1.0 + ex / b[2] * 0.12 - max(0, y - y0) / (T * 2.6) + (vnoise((x % w) / 21, y / 6, seed) - 0.5) * 0.22; B[y * w + x] = k; tone[y * w + x] = l > 0.86 && v > 0.62 ? n - 1 : l > 0.6 && v > 0.36 ? 3 : l > 0.26 ? 2 : l > -0.1 ? 1 : 0; } });
  return { B, tone }; }
export const FOGW = 512;
export function fog() { const [h, ranks, inks, seed] = [92, [[16, 13, 128], [40, 19, 170]], [[S[1], S[1], S[2], S[3], S[4]], [S[0], S[0], S[1], S[2], S[3]]], 23], w = FOGW, { B, tone } = seaOf(w, h, ranks, seed), Q = new Int8Array(w * h); for (let i = 0; i < w * h; i++) Q[i] = B[i] < 0 ? -1 : B[i] * 5 + tone[i]; clean(Q, w, h, 14); return lay(Q, w, h, inks.flat()); }

// ---- near to: broken rock, in slabs that lie over one another at a slant, chipped along the lip. The ring lights what looks
// up at it, and the fires below, dully, the faces turned to the city
export const CRAG = { l: { w: 210, h: 100, ox: 118, top: 30 }, r: { w: 180, h: 84, ox: 82, top: 24 } };
export function crag(side) { const { w, h, ox, top } = CRAG[side], I = new Img(w, h), s = side === 'l' ? 1 : -1, sd = side === 'l' ? 3 : 17, stand = side === 'l' ? 19 : 10, ca = cos(0.27 * s), sa = sin(0.27 * s), Z = new Float32Array(w * h), D = new Float32Array(w * h), N = new Int32Array(w * h).fill(-1);
  // the line of its top: level under his feet, stepping up behind him, broken away before him
  const line = (x) => { const u = (x - ox) * s; return abs(u) <= stand ? top : u > 0 ? top + 4 + (u - stand) * 0.9 + 9 * smooth(clamp((u - stand - 14) / 6)) : top - 3 - 6 * smooth(clamp((-u - stand - 9) / 5)) - 8 * smooth(clamp((-u - stand - 38) / 6)) + (-u - stand) * 0.05; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = (x * ca + y * sa) / 23, q = (-x * sa + y * ca) / 11.5, i0 = floor(p), j0 = floor(q); let a = 9, b = 9, id = 0, cy = 0, cx = 0; for (let j = -1; j <= 1; j++) for (let i = -2; i <= 2; i++) { const I0 = i0 + i, J0 = j0 + j, X = I0 + 0.15 + 0.7 * hash(I0, J0, sd) + (J0 & 1) * 0.5, Y = J0 + 0.24 + 0.52 * hash(I0, J0, sd + 1), d = hypot((X - p) * 1.1, Y - q); if (d < a) { b = a; a = d; id = I0 * 97 + J0 * 1013; cx = X; cy = Y; } else if (d < b) b = d; }
    const wx = cx * 23 * ca - cy * 11.5 * sa, wy = cx * 23 * sa + cy * 11.5 * ca, u = abs(x - ox) <= stand, on = u ? y >= top : wy > line(wx) - 1 && y > line(x) - 7 && !(abs(wx - ox) <= stand && y < top); if (!on) continue; const e = (b - a) * 11; Z[y * w + x] = 6 * hash(id, 1, sd) + min(3.4, e * 0.8) + (hash(id, 2, sd) - 0.5) * 0.5 * (x - wx) + (hash(id, 3, sd) - 0.62) * 0.7 * (y - wy) + 1.1 * vnoise(x / 6, y / 4, sd); D[y * w + x] = e; N[y * w + x] = id; }
  const z = (x, y) => Z[clamp(y, 0, h - 1) * w + clamp(x, 0, w - 1)], R = [BK[0], S[0], S[1], S[2], S[3], S[4], EM[0], EM[1], EM[2]], B = new Int8Array(w * h).fill(-1);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (N[i] === -1) continue; const gx = clamp(z(x - 1, y) - z(x + 1, y), -4, 4), gy = clamp(z(x, y - 1) - z(x, y + 1), -4, 4), m = hypot(gx, gy, 1.7), dep = clamp((y - top) / 60), l = (gx * 0.42 * s - gy * 0.7 + 0.62 * 1.7) / m - dep * 0.62, f = (gx * 0.9 * s + gy * 0.2) / m; B[i] = D[i] < 0.9 ? 0 : f > 0.62 && y < top + 44 && !(abs(x - ox) < stand + 8 && y < top + 26) ? (f > 0.82 ? 8 : 7) : l > 0.9 ? 5 : l > 0.7 ? 4 : l > 0.42 ? 3 : l > 0.14 ? 2 : l > -0.2 ? 1 : 0; }
  I.blit(lay(clean(B, w, h, 7), w, h, R), 0, 0);
  // (no fire on the stones right under him: it read as his boots, mirrored)
  // the lip, all along, in the ring's light: two rows of it where he stands, one behind
  for (let x = 0; x < w; x++) { let y = 0; while (y < h && !I.get(x, y)) y++; if (y >= h) continue; const u = (x - ox) * s, near = u > -stand - 8; I.px(x, y, near ? ICE[3] : ICE[1]); if (I.get(x, y + 1)) I.px(x, y + 1, near ? ICE[1] : S[4]); }
  return I; }

// ---- his banner left standing on the other crag, his horned V on it (tools/art/heraldry_horned.mjs): its cloth goes on the wind
export const FLAG = { w: 92, h: 112, ox: 52, oy: 108, n: 6 };
export function flag() { const { w, h, ox, oy } = FLAG, base = new Img(w, h), cl = new Img(w, h), W = E.wood, I0 = E.iron, bar = 14; hornedBanner(cl, { cx: ox - 6, top: bar - 1, w: 46, len: 80, size: 31, band: 5, rag: 9, folds: 2.4, rod: false, edge: false, seed: 5, livery: { ...HORNED_LIVERY.blood, band: I0.slice(1, 4) } });
  // the fires catch the edge of it that is turned to them
  for (let y = bar + 3; y < h; y++) { let x = 0; while (x < ox && !cl.get(x, y)) x++; if (x < ox && hash(y >> 2, 5, 2) > 0.22) { cl.px(x, y, EM[4]); if (hash(y >> 2, 7, 2) > 0.5) cl.px(x + 1, y, EM[2]); } }
  for (let y = 6; y < oy; y++) { const x = ox - 6; base.px(x, y, W[3]); base.px(x + 1, y, W[1]); base.px(x - 1, y, INK); base.px(x + 2, y, INK); }
  for (const [i, j, c] of [[0, 2, FL[3]], [1, 2, GD[2]], [0, 3, GD[4]], [1, 3, GD[2]], [-1, 4, GD[3]], [0, 4, GD[4]], [1, 4, GD[2]], [2, 4, GD[1]], [0, 5, GD[2]], [1, 5, GD[1]]]) base.px(ox - 6 + i, j, c);
  for (let x = ox - 33; x < ox + 21; x++) { base.px(x, bar, I0[4]); base.px(x, bar + 1, I0[2]); base.px(x, bar - 1, INK); base.px(x, bar + 2, INK); } for (const x of [ox - 36, ox + 20]) for (const [i, j, c] of [[1, -2, 3], [1, -1, 4], [0, 0, 4], [1, 0, 5], [2, 0, 4], [1, 1, 3], [1, 2, 2], [-1, 0, 3], [3, 0, 3]]) base.px(x + i, bar + j, I0[c]); const sw = hangSwing(80), F = []; FLAG.n = sw.n;
  for (let f = 0; f < sw.n; f++) { const I = Img.from(base), R = hangRows(84, f, 1); for (let y = 0; y < h; y++) { const d = R[clamp(y - bar, 0, 84)]; for (let x = 0; x < w; x++) { const c = cl.get(x, y); if (c) I.px(x - d - round(max(0, y - bar) * 0.1), y, c); } } F.push(I); } return F; }
// a crow for its head (the Gallowswood's: src/woodair.js), sitting, and going
const CROWS = { sit: ['.....mm..', '....mkkkk', '...mkkk..', '..mkkk...', '.mkkkk...', 'mkkkk....', 'kk.k.....'], up: ['..k....k..', '..kk..kk..', '...kkkm...', '.kkkkkmkk.', 'kk.kkk....', '..........'], mid: ['..........', '..........', 'kkkkkmmkkk', '.kkkkkmkk.', 'kk.kkk....', '..........'], down: ['..........', '..........', '...kkkmkk.', 'kkkkkkkm..', '..kk..kk..', '..k....k..'] };
export function crows() { const O = {}; for (const [k, G] of Object.entries(CROWS)) { const I = new Img(G[0].length, G.length); G.forEach((r, y) => [...r].forEach((c, x) => { if (c !== '.') I.px(x, y, c === 'k' ? BK[3] : ICE[3]); })); O[k] = I; } return O; }
const strip = (F) => { const w = F[0].w, I = new Img(w * F.length, F[0].h); F.forEach((f, i) => I.blit(f, i * w, 0)); return I; };
// every picture of it, by the name src/title.js asks for
export function bakeScene() { const L0 = lord(0, FRONT), F = LORD_HEAD, dark = L0.img, head = new Img(F.w * POSES.length, F.h * 6), him = straker();
  const rim = new Set(COLD.slice(2));
  // his head apart from the rest of him, for each way he looks (POSES): in the dark; by his own eyes, half open and open; muttering,
  // by the half light, his mouth a little and a good deal open; and the edge of him where the name hangs before it. The rest has a hole where it goes
  [[0, 0], [0.42, 0], [1, 0], [0.42, 7], [0.42, 15]].forEach(([k, jaw], r) => POSES.forEach((_, p) => { const L = lord(k, p, jaw); if (r) { const A = lord(0, p).img, I = L.img; for (let q = 0; q < I.d.length; q++) if (rim.has(I.d[q]) || rim.has(A.d[q])) I.d[q] = A.d[q]; }   // (the ring's cold edge is the same whatever his eyes do)
    for (let y = 0; y < F.h; y++) for (let x = 0; x < F.w; x++) { const c = L.img.get(x + F.x, y + F.y); if (c >>> 24) head.d[(r * F.h + y) * head.w + p * F.w + x] = c; if (!r) { const e = L.dim.get(x + F.x, y + F.y); if (e >>> 24) head.d[(5 * F.h + y) * head.w + p * F.w + x] = e; } } }));
  for (const im of [dark, L0.dim]) for (let y = 0; y < F.h; y++) im.d.fill(0, (y + F.y) * im.w + F.x, (y + F.y) * im.w + F.x + F.w);
  const O = { sky: sky(), sun: disc(), cloud0: clouds(0), cloud1: clouds(1), lord: dark, lord_gold: L0.gold, lord_dim: L0.dim, head, eyes: strip(POSES.flatMap((_, p) => Array.from({ length: EYEN }, (_, i) => eyes(i, p)))), sea1: fog(), crag_l: crag('l'), crag_r: crag('r'), flag: strip(flag()), straker: strip(him.frames), straker_dawn: strip(him.dawn), glow_on: glowOn(), ring_dawn: corona(0, 1, 0.6), ring_flare: corona(1, 0, 1) };
  for (let i = 0; i < PHASES; i++) O['ring' + i] = corona(i); { const c = city(); O.haze = haze(); O.phobos = c.city; O.phobos_lit = c.lit; } for (const [k, im] of Object.entries(crows())) O['crow_' + k] = im; return O; }
