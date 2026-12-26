// Bellmourn's one morning (the epilogue, docs/VELSCOUR.md): the same relief as the night's, stone for stone, lit by a sun
// just clear of the hills to the east (screen right) in the moon's place. Nothing is tinted. Every plane is lit again:
//   the sun     low and warm, from the right and a little before the fronts, so it rakes along them: whatever stands
//               proud (a jetty, a timber, an awning, a dormer) is gold down its right side and throws a long shadow down and
//               left over everything beside it (cast through one height map of the whole room, not piece by piece)
//   the shade   cool violet, by the open sky overhead: planes that look up a step lighter, planes that look down darker
//   the houses over the way (`over` of a scene) throw their own gables and chimneys on these fronts; through the gaps
//               between them the light comes right down to the setts
// The lamps are out, and the glass has the sky in it (`glaze`). Every colour is one of the master palette's own
// (palette.mjs): each stuff has two ramps here, by the sun and in the shade, eight steps each.
//
//   paintDawn('market' | 'gate') -> { back, tiles, front, smoke, air }   (no lights; painterOf: the same as a function; tools/bake_dawn.mjs writes it out)
//   dawnSkies() -> { name: Img }   the skies' pictures (src/town.js DAWN_SKY lays them)
// The night's painters ask SUN (town_light.mjs) at a handful of places; while it is off they paint what they always have.
import { C, Img } from './px.mjs';
import * as PAL from './palette.mjs';
import { sky, cloud, streak, star, mist, level } from './dawn_sky.mjs';
import { SKIES, T0, T1, T2, NW } from './town_sky.mjs';
import { SUN, M, ST, OAK, IR, BZ, GD, LIME, CREAM, SLATE, CLAY, MOSS, GR, E, F, A, hash, vnoise, clamp, lerp } from './town_light.mjs';
import { tidy } from './woods_works.mjs';
const H = PAL.HERO, { max, min, floor, ceil, round, sqrt, hypot, abs } = Math;

// ---------------------------------------------------------------- the master palette, to look colours up in
const lab = (c) => { let [r, g, b] = [c & 255, (c >> 8) & 255, (c >> 16) & 255].map((v) => v / 255).map((v) => (v > 0.04045 ? ((v + 0.055) / 1.055) ** 2.4 : v / 12.92)); let q = [(r * 0.4124 + g * 0.3576 + b * 0.1805) / 0.95047, r * 0.2126 + g * 0.7152 + b * 0.0722, (r * 0.0193 + g * 0.1192 + b * 0.9505) / 1.08883].map((v) => (v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116)); return [116 * q[1] - 16, 500 * (q[0] - q[1]), 200 * (q[1] - q[2])]; };
const MASTER = new Map(); { const walk = (v) => { if (typeof v === 'number') { if (!MASTER.has(v)) MASTER.set(v, lab(v)); } else if (v && typeof v === 'object') for (const k of Object.keys(v)) walk(v[k]); }; walk(PAL); }
const LIST = [...MASTER], snaps = new Map();
export const snap = (c) => { if (MASTER.has(c)) return c; let o = snaps.get(c); if (o === undefined) { const q = lab(c); let d = 1e9; for (const [k, l] of LIST) { const e = (l[0] - q[0]) ** 2 * 1.4 + (l[1] - q[1]) ** 2 + (l[2] - q[2]) ** 2; if (e < d) { d = e; o = k; } } snaps.set(c, o); } return o; };
const own = (s) => s.split(' ').map((h) => { const c = C('#' + h); if (!MASTER.has(c)) throw new Error('town_dawn: #' + h + ' is not of the master palette'); return c; });
export { own };

// ---------------------------------------------------------------- the stuffs by the sun and in the shade, dark to light (eight steps)
const BY = new Map(), by = (R, sun, shade, b = 4, s = 3) => BY.set(R, { sun: own(sun), shade: own(shade), b, s });   // b, s: the step a flat front has in each
by(ST, '321c30 4a2a3c 683f48 8a5a55 b07e66 d6aa80 e4c690 fff0b0', '17152a 24223f 3a3050 443c60 5e548e 786496 a894bc cabcd2', 3.9, 2.8);
by(OAK, '201224 321c30 5c2220 80482f a2653e c4875a eea468 f8e09a', '140a10 201224 321c30 3e2a30 4a2a3c 683f48 8a5a55 a8848a', 3.4, 2.7);
by(LIME, '4a2a3c 8a5a55 c88e62 ecb47a f4c097 efcda6 ffe8c0 fff6c4', '24223f 3a3050 4c4f76 5e548e 7a6e96 948ea8 bdb6c0 dfe1dc', 4.1, 3.4);
by(CREAM, '4a2a3c 704d3d 946642 c88e62 dcb478 eacc8a f8e09a fff0b0', '221c28 3b2e4a 534b65 6c667c 7a6c84 958ea0 bdb6c0 dfe1dc', 4.1, 3.4);
by(SLATE, '24223f 443c60 544760 86627a a8848a d0a49c f4c097 f8e09a', '141a2a 202a40 2e3c58 393a56 4c4f76 53528c 7375aa 999cc6', 3.1, 3.2);
by(IR, '141828 3a3450 5a4248 8a5a55 b07e66 e4c690 fff0b0 fff6c4', '090a14 141828 232a40 3a4560 5d6c88 8f98b5 b9c4d6 dfe1dc', 3, 2.6);
by(CLAY, '331a16 4e2a1c 80482f a2653e c4875a eea468 f8b07c ffe3c6', '1a0d0e 24121a 3e1f20 4a2a3c 683f48 86627a a8848a c4acb8'.replace('c4acb8', 'bdb6c0'), 3.6, 3);
by(BZ, '2b1919 48291c 6b4421 8f662a c08a2c e8be5a f8e09a fff6c4', '150b12 201224 321c30 4a2a3c 5a4258 86627a a8848a bdb6c0', 3.6, 3);
by(GD, '3b2010 6e4312 a8721c d9a633 e8be5a f7d868 fff0b0 fff6c4', '221c28 3e2a30 523a2e 7e603e 94805c a89ea8 bdb6c0 e2d6b2', 3.6, 3);
by(E.hall, '321c30 4a2a3c 5e3126 80482f a2653e c4875a eea468 f8b07c', '170d10 201224 321c30 4a2a3c 583c46 86627a a8848a bdb6c0', 3.6, 2.8);
by(MOSS, '232d18 34431f 4b5d2a 677a3a 8a9a58 b8aa5c e2c060 f8e09a', '0b2224 12372f 16504e 2f5a44 3c5444 466656 6a8a40 8a9a58'.replace('6a8a40', '6e843a'), 3.6, 3);
by(GR, '12372f 2f5a44 4b5d2a 6e843a 908642 b8aa5c e2c060 f8e09a', '06121a 0b2224 0e2e38 123e3a 16504e 2f5a44 46946a 8ac69a', 3.4, 3);
by(E.earth, '1a0d0e 24121a 3e1f20 5e3126 80482f a2653e c4875a eea468', '0c0911 171019 241720 321c30 3e2a30 4a2a3c 5a4258 86627a', 2.6, 2.6);
by(F.ochre, '47300e 6e4c16 987022 c08a2c e8be5a f7d868 f8e09a fff6c4', '221c28 3e2a30 523a2e 66563e 7e603e 94805c b4a066 dcbf6c', 3.8, 3.2);
by(A.crimson, '4c0c24 801830 801830 b8383c d2433a d2433a ea7a66 f8b07c', '22061a 36123a 4c0c24 5a1844 801830 9c4f6e a8608c cc8a9c', 3.2, 3.1);
by(F.cream, '66563e 946642 c4875a dcb478 eacc8a f8e09a fff0b0 fffbe6', '3a3050 4a3a58 5e5266 7a6c84 948ea8 bdb6c0 dfe1dc f4f2e8', 4.4, 3.8);
by(A.linen, '5a4e54 86627a b88e94 e2ae98 f7c3a7 ffe3c6 fff6c4 fffbe6', '3a3450 4c4f76 5e548e 7a6e96 948ea8 bdb6c0 c7bfcb dfe1dc', 4.2, 3.6);
by(F.indigo, '281f56 3a2e78 52449a 7262b8 896ea8 cc8a9c f7c3a7 ffe3c6', '0e0a20 1a1438 281f56 2e2460 3a2e78 52449a 7262b8 999cc6', 2.9, 3.3);
by(F.teal, '123e3a 1c5a52 2a7a6a 46a08a 56aa8e 8ac69a eacc8a f8e09a', '061614 0b2826 0e2e38 16504e 1c5a52 2a7a6c 46a08a 8ac69a', 2.7, 3.2);
by(A.jade, '123c36 22644e 3c8676 46946a 8ac69a b0c886 eacc8a fff0b0', '0a1c20 0e2e38 123c36 16504e 22644e 2a7a6c 46a08a 8ac69a', 3, 3.4);
by(A.plum, '36123a 562054 7c3a6e a8608c cc8a9c e2ae98 f7c3a7 ffe3c6', '1c0a1e 281f56 36123a 44205e 562054 663e72 7a5e8a a894bc', 3, 3.4);
by(F.black, '1a1826 282638 3c3a50 5a4258 86627a b88e94 f4c097 f8e09a', '07060c 0f0e18 1a1826 24232f 282638 3c3a50 4f4e62 6c6b80', 2.4, 3.2);
by(H.leather, '26101a 3e1620 5c2226 844030 b25e3c d88f6a f4c097 f8e09a', '14080e 26101a 2c1618 3e1620 4a2a3c 583c46 683f48 86627a', 3.2, 3.2);
by(A.silver, '4c4f76 86627a b88e94 d0c8c0 ece2cc fff0b0 fff6c4 fffbe6', '24223f 3a3450 55587a 7375aa 8e94b0 b9c4d6 c8d0de f6faff', 3.6, 3.6);
by(E.glass, '281f56 24408c 3d6cc0 74a8e8 8fb4ee c2e2ff fff6f0 fffbe6', '0c1030 16215a 1e2e88 24408c 3d6cc0 4e78d8 74a8e8 c2e2ff', 3.4, 3.4);
by(E.glassV, '350a42 581466 82248a ae46a8 da86c8 f8b4d4 ffd4c8 fff6c4', '1a0624 350a42 44205e 581466 82248a ae46a8 da86c8 f8b4d4', 3.4, 3.4);
by(E.sky, '1a1438 281f56 3a3050 5e548e 9e5a7e db897b f8b07c f8e09a', '0e0a20 1a1438 281f56 3a3454 5e548e 745a90 9e5a7e cc8a9c', 3.4, 3.4);
// raw paint (set by hand, never through the relief) is known by its colour: which ramp it is off, and how far up
const RAW = new Map(), raws = (R, o = BY.get(R)) => { R.forEach((c, i) => { if (!RAW.has(c)) RAW.set(c, { o, u: R.length > 1 ? i / (R.length - 1) : 0.5 }); }); };
// what is not lit by its own step: leaves and needles, by the step the wood's light gave them
const LEAFY = { sun: own('12372f 16504e 3c5444 4b5d2a 908642 c09634 e2c060 f8e09a'), shade: own('0b2224 0e2e38 12372f 123e3a 16504e 1c5a52 2f5a44 466656'), b: 4, s: 3 };
const NEEDLE = { sun: own('0e2e38 12372f 16504e 3c5444 677a3a 908642 c09634 e8be5a'), shade: own('0a1c20 0b2826 0e2e38 123c36 123e3a 16504e 1d434a 2f5a44'), b: 4, s: 3 };
const BARKY = { sun: own('201224 321c30 4a2a3c 683f48 a2653e d88f6a f4c097 f8e09a'), shade: own('100a10 15101a 231a24 362831 443c60 534b65 6c667c 958ea0'.replace('100a10', '0a0810')), b: 4, s: 3 };
const WATERY = { sun: own('443c60 5e548e 7a5e8a b67890 e2ae98 f7c3a7 f8b07c f8e09a'), shade: own('0e0a20 1a1438 281f56 2e2460 3a3454 443c60 5e548e 745a90'), b: 4, s: 3 };
raws(E.leaf, NEEDLE); raws(E.glass); raws(E.glassV); raws(A.silver); raws(H.leather); raws(F.slate, BY.get(SLATE)); raws(E.sky); raws(E.bark, BARKY); raws(OAK); raws(ST); raws(IR); raws(GD); raws(BZ); raws(GR, LEAFY); raws(F.olive, LEAFY); raws(F.cream); raws(A.linen); raws(A.crimson); raws(F.ochre); raws(F.indigo); raws(F.teal); raws(A.jade); raws(A.plum); raws(F.black, { sun: BY.get(F.black).shade, shade: BY.get(F.black).shade }); raws(CLAY); raws(E.water, WATERY); raws(E.earth); raws(E.hall); raws(E.creamH, BY.get(CREAM)); raws(E.limeH, BY.get(LIME));
// anything else: its own colour in warm light, or in the violet shade
const tintOf = (c, k, a) => { const v = [c & 255, (c >> 8) & 255, (c >> 16) & 255].map((q, i) => clamp(q * k[i] + a[i], 0, 255) | 0); return snap(((255 << 24) | (v[2] << 16) | (v[1] << 8) | v[0]) >>> 0); };
const warmOf = (c) => tintOf(c, [1.12, 1.01, 0.84], [18, 8, -2]), coolOf = (c) => tintOf(c, [0.7, 0.7, 0.92], [12, 9, 30]);
const LUMA = (c) => lab(c)[0];
const STUFF = new Map();   // a stuff whose steps are not its own (the skyline's, all cut from the sky's): its two ramps by the thing itself
const auto = (R) => { let o = BY.get(R); if (o) return o; const n = R.length, sun = [], shade = [], known = R.every((c) => RAW.has(c));   // a ramp made up of others' steps takes theirs; a strange one is graded colour by colour
  for (let i = 0; i < 8; i++) { const p = (i / 7) * (n - 1), k = min(n - 2, floor(p)), f = p - k; if (known && n > 1) { const a = RAW.get(R[k]), b = RAW.get(R[k + 1]), q = a.o === b.o ? { o: a.o, u: lerp(a.u, b.u, f) } : f < 0.5 ? a : b; sun.push(step(q.o.sun, q.u * 7)); shade.push(step(q.o.shade, q.u * 7)); } else { const at = (u) => R[clamp(round(u * (n - 1)), 0, n - 1)]; sun.push(warmOf(at(min(1, (i + 0.6) / 6)))); shade.push(coolOf(at(max(0, (i - 0.6) / 7)))); } }
  if (!known) for (const q of [sun, shade]) q.sort((a, b) => LUMA(a) - LUMA(b)); o = { sun, shade, b: 3.6, s: 3.4 }; BY.set(R, o); return o; };
const step = (R, t) => R[clamp(round(t), 0, R.length - 1)];
export const rawTo = (c, lit, up = 0) => { const q = RAW.get(c); return q ? step(lit ? q.o.sun : q.o.shade, q.u * 7 + (lit ? 0.4 : 0) + up) : lit ? warmOf(c) : coolOf(c); };

// ---------------------------------------------------------------- glass: what a pane has in it (codes, told apart by their alpha of 1; coloured when the piece is lit)
const GLASS_SHADE = own('1a1438 281f56 3a3454 443c60 5e548e 745a90 9e5a7e cc8a9c'), GLASS_SUN = own('3a3050 5e548e 745a90 b67890 db897b f8b07c f8e09a fff6c4');
const code = (t) => ((1 << 24) | clamp(round(t * 8), 0, 63)) >>> 0;
SUN.glaze = (x, y, w, h, o = {}) => { const sd = o.seed ?? x * 3 + y, dia = o.dia, qs = o.q ?? 6, CU = o.curtain;
  const lead = (X, Y) => { if (o.leads === false) return [0, 0, false]; if (dia) { const a = X + Y * 0.72 + 400, b = X - Y * 0.72 + 400, k = qs + 1; return [floor(a / k), floor(b / k), a % k < 1 || b % k < 1]; } return [floor(X / qs), floor(Y / (qs + 1)), X % qs === qs - 1 || Y % (qs + 1) === qs]; };
  return (X, Y) => { const u = abs(X + 0.5 - x - w / 2) / (w / 2), v = (Y - y) / h, [qa, qb, ld] = lead(X - x, Y - y), j = hash(qa, qb, sd);
    if (CU && o.lit === 1 && u > (v < 0.7 ? 0.78 - 0.3 * Math.sin(v * 2.1 + 0.25) * (1 - v) * 1.5 : 0.84)) { const f = (X + (Y >> 4)) % 5; return CU[clamp(f === 0 ? 1 : 2, 0, CU.length - 1)]; }
    if (ld) return code(0.4);
    // the sky over the roofs across the way, paler toward its foot, broken from quarry to quarry; one hard glint across the lot
    const g = X - x + (Y - y) * 0.62, m = w * 0.3, glint = g > m && g < m + 6 ? 1.6 : g > m + 9 && g < m + 11 ? 0.9 : 0; return code(1.9 + v * 2.6 + (j - 0.5) * 1.9 + (Y - y < 2 ? -1.6 : 0) + (j > 0.2 ? glint : 0)); }; };
const WARMG = new Map([...[E.flame[0], GD[1], GD[2], GD[3], E.flame[3], GD[4], E.flame[4]].map((c, i) => [c, code(1 + i * 0.55)]), [E.flame[5], code(4)], [E.glassG[3], code(4.4)]]);   // a light that burned within: only a pane now

// ---------------------------------------------------------------- the sun
const N3 = (x, y, z) => { const l = hypot(x, y, z); return [x / l, y / l, z / l]; }, DAYBREAK = [0.84, -0.3, 0.5]; let LX, LY, LZ, DX, DY, RISE, BACK = 0, AX = 0;
// where it stands: in the street to the right of him; over the wall (packs/dawnvista.mjs) behind all that is seen, so only the edges of things take it
export const stand = (x = DAYBREAK[0], y = DAYBREAK[1], z = DAYBREAK[2], at = 0) => { AX = at;   // (at: where along the picture it stands behind things, so what is left of it is lit on its right side and the other way about)
  [LX, LY, LZ] = N3(x, y, z); const f = hypot(LX, LY); DX = LX / f; DY = LY / f; RISE = max(0.3, LZ / f); BACK = z < 0 ? 1 : 0; }; stand();
let scene = null;   // the room in hand: { P, pass, hz (the height map), over }
// how high the shadow of the houses over the way stands on the fronts at x (px over the ground), 0 where they part
export const overAt = (L, x) => { let h = 0; for (const [a, b, eave, top, kind] of L) { if (x < a || x >= b) continue; const c = (a + b) / 2, u = kind === 'g' ? 1 - abs(x - c) / ((b - a) / 2) : min(1, (x - a) / 9, (b - x) / 9); h = max(h, eave + (top - eave) * u); } return h; };
// does the sun reach (x, y) of the room, z before the fronts?
const reaches = (x, y, z) => { const S = scene; if (!S || !S.over) return true; const k = S.lean ?? 0.6; return S.FLY - (y + z * k * 0.6) > overAt(S.over, x - z * k * 1.5) || (S.open && S.open(x, y, z)); };
// and onto the street itself, between their shadows
const shines = (x) => !scene.over || overAt(scene.over, x - 3) <= 0;
const casts = (at, x, y, Z, far) => { for (let k = 1.5, d = 1; k < far; k += d) { if (at(round(x + k * DX), round(y + k * DY)) > Z + k * RISE + 1.1) return k; if (k > 24) d = 2; } return 0; };

SUN.enter = (P) => { const deaf = () => Object.assign([], { push: () => 1 }); P.lamps = deaf(); P.lights = deaf(); if (scene && !scene.P) { scene.P = P; scene.FLY = P.FLY; scene.W = P.W; scene.H = P.H; scene.lit = { back: new Img(P.W, P.H), tiles: new Img(P.W, P.H), front: new Img(P.W, P.H) }; if (scene.pass === 1) { scene.hz = new Float32Array(P.W * P.H).fill(-1e6); } } return P; };
const mine = (K) => scene && scene.P && (K.P.back === scene.P.back);
SUN.shine = (K, o = {}) => { const { w, h, z, m, ox, oy, P } = K, I = new Img(w, h), home = mine(K), W = scene ? scene.W : 0, H = scene ? scene.H : 0, hz = home && scene.pass === 2 ? scene.hz : null;
  const at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h || !m[y * w + x] ? -1e6 : z[y * w + x]), far = hz ? (x, y) => { const X = x + ox, Y = y + oy; return X < 0 || Y < 0 || X >= W || Y >= H ? -1e6 : hz[Y * W + X]; } : at, LIT = new Uint8Array(w * h), out = -5e5, ground = K.ground;
  if (scene && home && scene.pass === 1) return I;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = y * w + x; if (!m[q]) { LIT[q] = home && !reaches(x + ox, y + oy, 12) ? 0 : 1; continue; } const mt = K.mats[m[q]], Z = z[q] + (ground !== undefined ? 15 : 0), big = !home || (ground === undefined ? reaches(x + ox, y + oy, max(0, Z)) : shines(x + ox + y * 1.6)), cut = !big ? 1 : BACK ? 0 : casts(far, x, y, Z, hz ? 96 : 40); if (big && !cut) LIT[q] = 1; if (K.lum.has(q)) continue;
    const nx = K.nx[q], ny = K.ny[q], nz = sqrt(max(0, 1 - nx * nx - ny * ny)), lx = BACK ? clamp((AX - x - ox) / 150, -1, 1) * 0.9 : LX, nl = nx * lx + ny * LY + nz * LZ, gr = K.t[q] + (P.city ? 0 : 0) + SUN.tex(mt, x + ox, y + oy, K.u[q], K.v[q], K.s[q]), up = at(x, y - 1), rt = at(lx < 0 ? x - 1 : x + 1, y), dn = at(x, y + 1), lf = at(lx < 0 ? x + 1 : x - 1, y), deep = ground !== undefined && y > ground + 1;
    let R = mt.R, mb = 0; for (const v of mt.over || []) { const n = vnoise((x + ox) / v.sc, (y + oy) / (v.sc * 0.8), 700) + (vnoise((x + ox) / 2.6, (y + oy) / 2.2, 701) - 0.5) * 0.3 - ny * v.up + (v.low ? max(0, 1 - (P.FLY - oy - y) / 40) * v.low * 4 : 0); if (n > v.cut) { R = v.R; mb = n > v.cut + 0.12 ? 0.3 : -0.4; break; } }
    const S0 = (R === mt.R && STUFF.get(mt)) || auto(R), S = SUN.dull && !STUFF.has(mt) ? { sun: S0.shade, shade: S0.shade, b: S0.s + 0.3, s: S0.s - 0.5 } : S0, own2 = (mt.b / R.length - 0.38) * 3.2, dry = mt.tex === 'none' ? 0.5 : mt === M.slate ? 0.46 : 0.7; let c, t;
    if (LIT[q] && nl > (BACK ? (mt.shut ?? 0.4) : 0.1) && !deep) { t = S.b + own2 * 0.5 + (ground !== undefined ? 0.9 : 0) + (BACK ? nl * 5 - 0.6 : (nl - LZ) * (nl > LZ ? 6.2 : 7.4)) + gr * dry + mb; const Z0 = z[q]; if (Z0 - rt > 1.1) t += 1.5; else if (Z0 - up > 1.1) t += 0.8; if (Z0 - dn > 1.1 || Z0 - lf > 1.1) t -= 0.8; c = step(S.sun, t); }
    else { const sky = -ny * 0.9 + nx * 0.3; t = S.s + own2 * 0.7 + sky * 2.6 + gr * dry + mb; const Z0 = z[q]; if (Z0 - up > 1.1) t += 0.8; else if (Z0 - rt > 1.1) t += 0.5; if (Z0 - dn > 1.1 || Z0 - lf > 1.1) t -= 0.7; if (deep) t -= 0.5; c = step(S.shade, t); }
    if (o.line !== false && ((dn < out && y < h - 1) || lf < out)) c = (LIT[q] && S.sun[0]) || S.shade[0]; I.px(x, y, c); }
  const T = o.tidy === false ? I : tidy(I); for (const [q, c0] of K.lum) { const c = WARMG.get(c0) ?? c0; T.d[q] = c >>> 24 === 1 ? step(LIT[q] ? GLASS_SUN : GLASS_SHADE, (c & 63) / 8) : rawTo(c, 0); }
  const was = T.d.slice(); for (const f of K.after) f(T, ox, oy); for (let q = 0; q < was.length; q++) if (T.d[q] !== was[q] && T.d[q] >>> 24) T.d[q] = rawTo(T.d[q], LIT[q]);
  return T; };
SUN.put = (K, layer, o) => { const I = K.shine(o); if (mine(K) && scene.pass === 1) { const { W, H, hz } = scene, { w, h, z, m, ox, oy } = K; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = y * w + x, X = x + ox, Y = y + oy; if (m[q] && X >= 0 && Y >= 0 && X < W && Y < H) hz[Y * W + X] = max(hz[Y * W + X], z[q]); } } else { K.P[layer].blit(I, K.ox, K.oy); if (mine(K)) scene.lit[layer].blit(I, K.ox, K.oy); } return I; };
SUN.blit = (P, I, x, y) => { P.back.blit(I, x, y); if (scene && P.back === scene.P.back) scene.lit.back.blit(I, x, y); };
// what stands a street away or more (backRow, farWall): brought into the morning's haze, its sunlit planes rose, the rest violet
const FARS = own('3a3454 443c60 5e548e 7a5e8a 896ea8'), FARL = own('9e5a7e b67890 cc8a9c e2ae98 f7c3a7'), lum = (c) => (c & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + ((c >> 16) & 255) * 0.11;
SUN.far = (img, o = {}) => { const S = o.S || FARS, L = o.L || FARL; for (let i = 0; i < img.d.length; i++) { const c = img.d[i]; if (!(c >>> 24)) continue; const v = lum(c), hot = (c & 255) > ((c >> 16) & 255) + 30 && v > 96; img.d[i] = hot ? L[clamp(floor((v - 96) / 30), 0, L.length - 1)] : S[clamp(floor(v / 26), 0, S.length - 1)]; } return img; };

// ---------------------------------------------------------------- the two rooms
export const SCENES = {
  // the houses over the way, as they fall on the market's fronts (nothing stands over against the Pilgrims' Court: it has the sun): [from, to, eaves, ridge, g a gable to us or s its long slope]
  market: { room: 'bellmourn_market', crowns: [[1847, 90, 232]], over: [[-60, 60, 96, 122, 's'], [60, 180, 80, 172, 'g'], [180, 292, 92, 116, 's'], [196, 212, 116, 140, 's'], [292, 384, 84, 178, 'g'], [560, 690, 90, 116, 's'], [590, 606, 110, 138, 's'], [1106, 1246, 80, 162, 'g'], [1346, 1496, 84, 166, 'g'], [1496, 1700, 88, 112, 's'], [1530, 1546, 110, 134, 's'], [1662, 1678, 110, 130, 's'], [1772, 1800, 84, 96, 's'], [1912, 2050, 82, 156, 'g'], [2050, 2144, 90, 112, 's'], [2100, 2114, 110, 132, 's'], [2226, 2360, 92, 120, 's']] },
  gate: { room: 'bellmourn_gate', over: null, crowns: [[586, 80, 250]] },
};
export const paintDawn = async (which) => (await painterOf(which))();
// (the painting itself, to be run as often as is wanted: tools/art/cloth.mjs paints a room twice to cut its flags out)
export async function painterOf(which) {
  const { ROOMS } = await import('../../src/rooms.js'); await import('../../src/town.js'); const { paintTown } = await import('./bellmourn.mjs'), S = SCENES[which], room = ROOMS[S.room]; return () => { let P, hz = null;
  SUN.on = true; try { for (const pass of [1, 2]) { scene = { ...S, P: null, pass, hz }; const Q = paintTown(room); hz = scene.hz; if (pass === 2) { P = Q; P.crowns = S.crowns; S.after && S.after(P, scene); finish(P); } } } finally { SUN.on = false; scene = null; }
  delete P.air?.moths; P.lights = []; P.pools = []; { const T = P.tiles, B = P.back, dk = own('24223f')[0]; for (let y = P.FLY; y < P.FLY + 8; y++) for (let x = 0; x < P.W; x++) if (!(T.get(x, y) >>> 24) && !(B.get(x, y) >>> 24)) T.px(x, y, dk); }   // (the joints of the setts were left open to the night)
  if (P.air && !P.air.leaves?.length) delete P.air; return P; }; }
// what was laid by hand past the relief (boughs, turf, bark, water) is still in the night's colours: brought over by its colour, by
// whether the sun reaches it, and by its own edge: the side of a trunk or a bough that is turned to the east takes the light
const GREEN = new Set([...E.leaf, ...GR, ...F.olive]), WOODY = new Set([...E.bark, ...E.wood]);
function finish(P) { for (const k of ['back', 'tiles', 'front']) { const I = P[k], L = scene.lit[k], w = I.w, raw = new Uint8Array(I.d.length), src = I.d.slice(); for (let i = 0; i < raw.length; i++) raw[i] = src[i] >>> 24 && src[i] !== L.d[i] ? 1 : 0;
  for (let i = 0; i < raw.length; i++) { if (!raw[i]) continue; const c = src[i], x = i % w, y = (i / w) | 0, gr = GREEN.has(c), wd = WOODY.has(c); let up = 0, lit = k !== 'front' && y < P.back.h - 30 && reaches(x, y, 6); const open = (dx, dy) => { const X = x + dx, Y = y + dy; return X >= 0 && Y >= 0 && X < w && Y < I.h && !raw[Y * w + X]; };
    if (gr && k !== 'front') { const tr = P.crowns && P.crowns.find((q) => abs(x - q[0]) < q[1]); if (tr) up = clamp((x - tr[0]) / tr[1] + (tr[2] - y) / 70, -1, 1) * 1.5; } if (wd) { const l = open(-1, 0) || open(-2, 0), r = open(1, 0) || open(2, 0); up = l && r ? 0 : open(1, 0) ? 2.6 : open(2, 0) ? 1.6 : open(3, 0) || open(4, 0) ? 0.5 : l ? -1.6 : -0.5; } I.d[i] = rawTo(c, lit, up); } } }

// ---------------------------------------------------------------- the skies' pictures
// the town's own skyline, cut in the same relief and lit by the same sun, paler and rosier the farther off
const far = (m, sun, shade, b, s) => STUFF.set(m, { sun: own(sun), shade: own(shade), b, s });
{ const S0 = '5e548e 5e548e 745a90 7a5e8a 896ea8 a894bc cabcd2 eac2c6', S1 = '443c60 5e548e 5e548e 745a90 7a5e8a 896ea8 a894bc cabcd2', S2 = '3a3050 443c60 463a76 5e548e 5e548e 745a90 7a5e8a 896ea8';
  far(T0.wall, '745a90 896ea8 b67890 cc8a9c e2ae98 f7c3a7 ffe3c6 fff0b0', S0, 3.6, 2.6); far(T0.roof, '745a90 86627a a8608c b67890 cc8a9c e2ae98 f7c3a7 ffe3c6', S0, 3.2, 2.2); far(T0.wood, '5e548e 745a90 7a5e8a 86627a b67890 cc8a9c e2ae98 f7c3a7', S0, 2.6, 1.4); far(T0.trim, '745a90 896ea8 b67890 cc8a9c f7c3a7 ffe3c6 fff0b0 fff6c4', S0, 4, 3);
  far(T1.wall, '5e548e 745a90 9e5a7e b88e94 e2ae98 f4c097 f8e09a fff0b0', S1, 3.7, 2.7); far(T1.roof, '5e548e 745a90 86627a a8608c cc8a9c e2ae98 f7c3a7 ffe3c6', S1, 3, 2.3); far(T1.wood, '443c60 5e548e 745a90 86627a b67890 d0a49c f4c097 f8e09a', S1, 2.4, 1.4); far(T1.trim, '5e548e 745a90 b67890 d0a49c f4c097 f8e09a fff0b0 fff6c4', S1, 4, 3);
  far(T2.wall, '443c60 5e548e 86627a c88e62 ecb47a f4c097 f8e09a fff0b0', S2, 3.7, 2.7); far(T2.roof, '443c60 5e548e 745a90 86627a b88e94 e2ae98 f4c097 f8e09a', S2, 3, 2.3); far(T2.wood, '3a3050 443c60 5a4258 86627a a2727a c88e62 ecb47a f8e09a', S2, 2.4, 1.4); far(T2.trim, '443c60 86627a b88e94 e2ae98 f4c097 f8e09a fff0b0 fff6c4', S2, 4, 3);
  far(NW.wall, '3a3050 443c60 5e548e 86627a b67890 cc8a9c e2ae98 f4c097', S2, 3.5, 2.6); far(NW.roof, '3a3050 443c60 5a4258 745a90 86627a b88e94 e2ae98 f4c097', S2, 3, 2.3); far(NW.wood, '24223f 3a3050 443c60 5a4258 86627a a2727a c88e62 f4c097', S2, 2.4, 1); far(NW.trim, '443c60 5a4258 86627a b88e94 e2ae98 f4c097 f8e09a fff0b0', S2, 3.6, 3); }
export { STUFF, far as tones };
SUN.known = (sh, sp, dk) => { STUFF.set(sh, STUFF.get(T0.trim)); STUFF.set(sp, STUFF.get(T1.roof)); STUFF.set(dk, STUFF.get(T1.wood)); };
export const DAWN = own('1c1a4a 281f56 2e2460 46387a 5e548e 745a90 896ea8 b67890 cc8a9c e89a88 f8b07c f0cc7a f8e09a fff0b0 fff6c4'), CLOUD = own('46387a 5e548e 745a90 9e5a7e cc8296 ee8466 ffaf6f f8e09a');
// over the roofs only the head of the sky is seen, so it comes down through all its colours in the first two hundred and forty
// pixels; brighter toward the east, where the sun is, just past the end of the street
function overTown() { const I = sky(960, 420, DAWN, [[0, 2.3], [40, 4.1], [84, 6.1], [126, 8], [170, 9.4], [225, 10.8], [300, 11.8], [420, 12]], { seed: 21, sun: { x: 690, y: 220, ax: 520, ay: 230, k: 3 } }), a = own('fff6c4')[0], d = own('896ea8')[0], e = own('7064a8')[0];
  star(I, 92, 22, a, e, 1); star(I, 322, 16, a, e); star(I, 508, 34, a, d);
  const mx = 226, my = 40, lit = own('fff6c4 eac2c6'); for (let y = -9; y <= 9; y++) for (let x = -9; x <= 9; x++) { const p = hypot(x, y), q = hypot(x + 4.6, y + 2.4); if (p < 8.6 && q > 8.8) I.px(mx + x, my + y, lit[p < 7.6 && q > 9.6 ? 0 : 1]); }   // the old moon, a paring of it, going out
  return I; }
const banks = () => { const w = 1280, I = new Img(w, 170), c = (x, y, L, T, seed, head, R = CLOUD) => cloud(I, { x, y, L, T, seed, head, R, wrap: w }); c(250, 58, 420, 54, 3, -0.3); c(700, 34, 300, 34, 11, 0.1); c(1040, 74, 380, 48, 8, 0.4); c(520, 112, 260, 22, 4); c(60, 126, 210, 17, 9); c(860, 134, 240, 17, 15); return I; };
// the wood's own country past the gate, by day: the night's drawing (woods_vista.mjs) tone for tone in the haze, the light along
// every edge that is turned to it. `tones` night -> dawn, dark to light; `rim` what an edge takes
const NIGHTS = own('080818 0d0e28 171a3e 232a55 283264 38467c 4f6094 56628c c99f5e');
function byDay(I, tones, rim, o = {}) { const T = own(tones), m = new Map(NIGHTS.map((c, i) => [c, T[min(i, T.length - 1)]])), src = I.d.slice(), w = I.w, a = (x, y) => (y < 0 ? 0 : y >= I.h ? 1 : src[y * w + (((x % w) + w) % w)] >>> 24), R = own(rim); o.first && o.first(I, src); for (let y = 0; y < I.h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!(src[i] >>> 24)) { I.d[i] = 0; continue; } let c = m.get(src[i]) ?? snap(src[i]); if (R.length && !a(x + 1, y) + !a(x + 2, y - 1) + !a(x + 4, y - 2) + !a(x + 7, y - 3) > 3) c = R[0]; else if (R.length && y > 0 && !a(x, y - 1) && !a(x + 3, y - 3) && !a(x + 6, y - 4)) c = R[min(1, R.length - 1)]; I.d[i] = c; } return level(I); }
// the castle on its crag, as the night left it: no light in it, and the head of its tallest spire gone
const broken = (I, src) => { const w = I.w; for (let y = 0; y < 46; y++) for (let x = 496; x < 534; x++) if (y < 33 + ((x * 7) % 5) - (x > 516 ? (x - 516) * 0.8 : 0) && x > 503 && x < 524) src[y * w + x] = 0; };
export async function dawnSkies() { const { VISTA } = await import('./woods_vista.mjs'), O = {}; SUN.on = true; try { O.dawn_hill = SKIES.bm_hill(); O.dawn_minster = SKIES.bm_minster(); O.dawn_roofs = SKIES.bm_roofs(); } finally { SUN.on = false; }
  O.dawn_night = overTown(); O.dawn_clouds = banks(); O.dawn_mist = mist(1104, 60, own('f7c3a7 e2ae98 cc8a9c'), { seed: 3, edge: 0.3 });
  O.dawn_s1far = byDay(VISTA.woods_s1far(), '5e548e 5e548e 745a90 7a5e8a 896ea8 b67890 cc8a9c e89a88 b67890', 'f7c3a7 e89a88', { first: broken }); O.dawn_s1mid = byDay(VISTA.woods_s1mid(), '3a3050 443c60 463a76 5e548e 745a90 9e5a7e cc8a9c e89a88', 'f8b07c cc8a9c'); return O; }
