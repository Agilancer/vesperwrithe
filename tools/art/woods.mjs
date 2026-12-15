// The Gallowswood (src/woods.js), painted. The trek has six stretches and each has its own ground, trees and set pieces:
//   tiles_woods     the ground of every stretch (earth fills, a lip and slopes and boughs per stretch: frames named
//                   with the stretch's suffix a..g), what breaks the ground up, boulders, fallen trunks, planks
//   tiles_woods1..6 a stretch's trees and authored set pieces (lazy: loaded when he nears a room that wants them)
//   tiles_woodsc    the sett, the barrow's chamber
//   sky/woods_*     the country behind, in three planes a stretch (tools/art/woods_sky.mjs)
// Painters: woods_kit.mjs (bark, limbs, leaves, stone, timber, warm light), woods_trees.mjs (the species),
// woods_props.mjs (the set pieces). Rules (docs/ART_BIBLE.md): master ramps only, one light (the moon, upper right),
// hard bands, clusters, nothing rotated or scaled, no blending. Warm light only at a fire or a lantern, and close to it.
import { Img, Atlas, hash, rng, clamp, lerp, fbm, bayer } from './px.mjs';
import { mod, idx, cylTone, trunk, knot, branch, leaves, fringe, hang, boulder, drystone, logSide, logEnd, outline, veilImg,
  EA, GR, ST, WD, IR, BK, LF, RT, MO, CL, MN, FOL, OLV, BIR, YEW, CHAR, ASH, GRAVE, AUT, ROPE, GROT, BONE, RAG, DIRT, FLAME, HEATH, OL, NW, E, Z } from './woods_kit.mjs';
import * as T from './woods_trees.mjs';
import { PROPS } from './woods_props.mjs';
import { leafMass } from './woods_flora.mjs';
export { bakeWoodsSky } from './woods_sky.mjs';

// ================================================================ the ground
// earth under the lip: soil in hard bands and clods, 256 x 128, seamless. kind: 0..2 plain earths; 'rock' the hill's
// (slabs of grey stone bedded in it); 'char' the blight's (black, lenses of ash); 'pave' packed hardcore under the setts
// value noise on a lattice that wraps (nx by ny cells of cw by ch px): the same grain all the way across, so a fill
// tiles with no seam and no flat band down its join
const pnoise = (x, y, cw, ch, nx, ny, sd) => { const fx = x / cw, fy = y / ch, i = Math.floor(fx), j = Math.floor(fy), sm = (t) => t * t * (3 - 2 * t), u = sm(fx - i), v = sm(fy - j), h = (a, b) => hash(mod(a, nx), mod(b, ny), sd);
  return lerp(lerp(h(i, j), h(i + 1, j), u), lerp(h(i, j + 1), h(i + 1, j + 1), u), v); };
const soil = (x, y, W, H, sd) => pnoise(x, y, 32, 16, W / 32, H / 16, sd) * 0.58 + pnoise(x, y, 16, 8, W / 16, H / 8, sd + 1) * 0.3 + pnoise(x, y, 8, 4, W / 8, H / 4, sd + 2) * 0.12;
function fill(kind = 0) {
  const W = 256, H = 128, img = new Img(W, H), v = typeof kind === 'number' ? kind : kind === 'rock' ? 3 : kind === 'char' ? 4 : 5, sd = 7 + v * 13, B = kind === 'char' ? CHAR : EA;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const n = soil(x, y, W, H, sd); img.px(x, y, idx(B, n > 0.6 ? 2 : n > 0.44 ? 1 : 0)); }
  const r = rng(77 + v * 31), P = (x, y, c) => img.px(mod(x, W), mod(y, H), c);
  const n = kind === 'rock' ? 22 : (4 + v) * 3, C = kind === 'rock' ? GROT : kind === 'char' ? ASH : EA, cb = kind === 'rock' ? 1 : kind === 'char' ? 1 : 2;
  for (let i = 0; i < n; i++) { const sx = Math.floor(r() * W), sy = Math.floor(r() * H), w = 6 + Math.floor(r() * 8), h = 3 + Math.floor(r() * 3);
    if (kind === 'rock') { const ww = 16 + Math.floor(r() * 22), hh = 5 + Math.floor(r() * 6), sk = (r() - 0.5) * 0.5;   // great slabs, each its own size, bedded at a slant
      for (let j = 0; j < hh; j++) for (let k = Math.round(j * 0.7); k < ww - Math.round((hh - j) * 0.5); k++) P(sx + k, sy + j + Math.round(k * sk), idx(GROT, j === 0 ? 2 : j === hh - 1 ? 0 : k > ww - 6 ? 1 : 0)); continue; }
    for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const u = (k + 0.5) / w * 2 - 1, q = (j + 0.5) / h * 2 - 1; if (u * u + q * q > 1) continue; P(sx + k, sy + j, idx(C, cb + (q < -0.3 && u > -0.2 ? 1 : 0) - (q > 0.5 ? 1 : 0))); } }
  return img;
}
// The lip of each stretch: lip(X, d) is the colour at depth d under the walking line (d < 0 stands over it) at column X
// (0..63: four variants of the tile, so no lip repeats every 16 px), or 0 for the earth beneath.
const H2 = (x, y, s) => hash(x, y, s);
const LIP = {
  // the Long Road at the wood's edge: a rutted earth track, turf along it in broken lengths, bare pale earth where the
  // wheels run, the edge of the turf ragged (never a made kerb)
  a(X, d) { const bare = H2(Math.floor((X + 3) / 11), 2, 5) > 0.62, up = bare ? 0 : [1, 3, 2, 0, 1, 4, 2, 1, 0, 2, 3, 1, 0, 1, 2, 0][(X * 3 + (X >> 4)) & 15], dep = 6 + Math.floor(H2(X >> 2, 4, 5) * 3);
    if (d < 0) return -d <= up ? GR[d === -up ? 5 : 4] : 0;
    if (bare) { if (d === 0) return EA[H2(X >> 1, 0, 5) > 0.5 ? 5 : 4]; if (d < 3) return EA[H2(X >> 2, d, 6) > 0.6 ? 4 : 3]; return d < dep ? EA[d < 5 ? 2 : 1] : 0; }
    if (d === 0) return GR[up ? 4 : 5]; if (d === 1) return GR[4]; if (d === 2) return GR[H2(X >> 1, 2, 5) > 0.4 ? 3 : 2]; if (d === 3) return H2(X >> 1, 3, 5) > 0.5 ? GR[2] : EA[3];
    return d < dep ? EA[d < 5 ? 2 : 1] : 0; },
  // the oakwood's floor: leaf litter and moss, a fern frond or an acorn cup standing out of it
  b(X, d) { const up = [1, 0, 2, 1, 0, 0, 1, 3, 2, 0, 1, 0, 0, 2, 1, 0][(X + (X >> 4)) & 15], moss = H2(X >> 3, 1, 7) > 0.55;
    if (d < 0) return -d <= up ? (moss ? MO[d === -up ? 5 : 4] : RT[d === -up ? 4 : 3]) : 0; if (d === 0) return moss ? MO[5] : RT[H2(X >> 1, 0, 7) > 0.5 ? 5 : 4]; if (d === 1) return moss ? MO[4] : RT[3];
    if (d < 4) return moss ? MO[3 - (d > 2 ? 1 : 0)] : RT[H2(X >> 2, d, 7) > 0.6 ? 3 : 2]; if (d === 4) return RT[1]; return d < 6 + (H2(X >> 1, 4, 7) > 0.5 ? 2 : 1) ? EA[d === 5 ? 0 : 1] : 0; },
  // the river's bank: deep wet grass, mud under it
  c(X, d) { const up = [2, 4, 6, 3, 1, 0, 3, 5, 7, 4, 2, 1, 0, 2, 5, 3][(X * 3 + (X >> 4)) & 15];
    if (d < 0) return -d <= up ? GR[d === -up ? 5 : -d > up - 3 ? 4 : 3] : 0; if (d === 0) return GR[up ? 4 : 5]; if (d === 1) return GR[4]; if (d < 5) return GR[3]; if (d === 5) return GR[2];
    return d < 9 ? DIRT[d === 6 ? 2 : H2(X >> 2, d, 9) > 0.6 ? 2 : 1] : d === 9 ? EA[0] : 0; },
  // Gallows Hill: thin dry turf over stony earth, its underside ragged; one stone of the hill bedded in it in every fourth tile
  d(X, d) { const up = [0, 1, 2, 1, 0, 0, 1, 3, 2, 0, 1, 0, 0, 2, 1, 0][(X + (X >> 3)) & 15], st = Math.floor(X / 12) === 3, i = X % 12, dep = 5 + Math.floor(H2(X >> 2, 4, 11) * 3);
    if (d < 0) return -d <= up ? OLV[d === -up ? 5 : 4] : 0; if (d === 0) return OLV[up ? 4 : 5]; if (d === 1) return OLV[H2(X >> 2, 1, 11) > 0.5 ? 4 : 3]; if (d === 2) return OLV[H2(X >> 1, 2, 11) > 0.45 ? 3 : 2];
    if (st && i > 1 && i < 11 && d >= 3 + (i < 4 || i > 8 ? 1 : 0) && d <= 7 - (i < 3 || i > 9 ? 1 : 0)) return GROT[d <= 4 ? 4 : d >= 7 ? 1 : i > 7 ? 3 : 2];
    if (d === 3) return H2(X >> 1, 3, 11) > 0.5 ? OLV[2] : EA[3]; return d < dep ? EA[d < 5 ? 2 : 1] : 0; },
  // the barrows: pale frosted turf, flecks of chalk in the soil under it
  e(X, d) { const up = [1, 3, 2, 0, 1, 4, 2, 1, 0, 2, 3, 1, 0, 1, 2, 0][(X * 5 + (X >> 4)) & 15];
    if (d < 0) return -d <= up ? GRAVE[d === -up ? 5 : 4] : 0; if (d === 0) return GRAVE[5]; if (d === 1) return GRAVE[4]; if (d < 4) return GRAVE[3]; if (d === 4) return GRAVE[2];
    if (d < 8) return H2(X >> 2, d >> 1, 13) > 0.8 ? BONE[1] : EA[d === 5 ? 0 : 1]; return 0; },
  // the blight: a crust of ash over charred soil, burnt stubble
  f(X, d) { const up = [0, 2, 0, 0, 3, 0, 1, 0][(X >> 1) & 7] * (H2(X >> 3, 1, 15) > 0.6 ? 1 : 0);
    if (d < 0) return -d <= up ? CHAR[d === -up ? 3 : 2] : 0; if (d === 0) return ASH[H2(X >> 2, 0, 15) > 0.7 ? 5 : 4]; if (d === 1) return ASH[3]; if (d === 2) return H2(X >> 2, 2, 15) > 0.5 ? ASH[2] : CHAR[3];
    if (d < 6) return CHAR[H2(X >> 2, d, 15) > 0.6 ? 2 : 1]; return d < 8 ? CHAR[0] : 0; },
  // the road paved again before Phobos: setts in two courses, grass in a joint here and there
  g(X, d) { const j1 = X % 9 === 0, j2 = (X + 4) % 9 === 0;
    if (d < 0) return d >= -2 && (X % 9 < 2) && H2(Math.floor(X / 9), 1, 17) > 0.66 ? GR[d === -2 ? 5 : 4] : 0; if (d === 0) return j1 ? ST[4] : ST[7 - (H2(Math.floor(X / 9), 0, 17) > 0.6 ? 1 : 0)]; if (d < 5) return j1 ? ST[2] : ST[H2(Math.floor(X / 9), 1, 17) > 0.5 ? 5 : 4]; if (d === 5) return ST[2];
    if (d < 11) return j2 ? ST[1] : ST[H2(Math.floor((X + 4) / 9), 2, 17) > 0.5 ? 4 : 3]; if (d === 11) return ST[1]; return d < 13 ? EA[0] : 0; },
};
const FILLOF = { a: 0, b: 1, c: 2, d: 'rock', e: 0, f: 'char', g: 2 };
function lipTile(s, n) { const img = new Img(16, 24); for (let x = 0; x < 16; x++) for (let d = -8; d < 16; d++) { const c = LIP[s](n * 16 + x, d); if (c) img.px(x, d + 8, c); } return img; }
function slopeTile(s, rise, fillImg) { const img = new Img(16, 24); for (let x = 0; x < 16; x++) { const top = rise ? 15 - x : x; for (let d = -8; top + d < 16; d++) { const c = LIP[s]((rise ? 64 : 80) + x, d) || (d >= 0 ? fillImg.get(x, top + d) : 0); if (c) img.px(x, top + d + 8, c); } } return img; }
function caveFill() {
  const W = 128, H = 128, img = new Img(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const n = soil(x, y, W, H, 21); img.px(x, y, idx(EA, n > 0.6 ? 2 : n > 0.44 ? 1 : 0)); }
  // stones in the earth: few, each its own size and place, the soil's own colour (two of them paler)
  const r = rng(5); for (let i = 0; i < 9; i++) { const sx = Math.floor(r() * W), sy = Math.floor(r() * H), w = 5 + Math.floor(r() * (i < 2 ? 12 : 8)), h = 3 + Math.floor(r() * (i < 2 ? 5 : 3)), R = EA, b = i < 2 ? 3 : 2; for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const u = (k + 0.5) / w * 2 - 1, v = (j + 0.5) / h * 2 - 1; if (u * u + v * v > 1) continue; img.px(mod(sx + k, W), mod(sy + j, H), idx(R, b + (v < -0.3 && u > -0.2 ? 1 : 0) - (v > 0.5 ? 1 : 0))); } }
  return img;
}
function caveBack() {
  const W = 128, H = 128, img = new Img(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const n = lerp(fbm(x / 20, y / 20, 33, 3), fbm((x + 128) / 20, y / 20, 33, 3), x / W); img.px(x, y, idx(EA, n > 0.58 ? 1 : 0)); }
  return img;   // (plain earth: the roots that come down through the sett are pictures hung from its roof, rootHang, never a pattern in the wall)
}
// the barrow chamber's wall (128 x 128, laid from the top of the room: the chamber's eight rows take its lower half
// first): great uprights shoulder to shoulder, dry-stone corbelling over them, all two steps under the floor
function chamberBack() { const W = 128, H = 128, img = new Img(W, H); img.rect(0, 0, W, H, EA[0]);
  drystone(img, 0, 64, W, 64, 9, { b: 2 });
  // the capstones the roof of earth lies on: one course of long slabs along the top of the walling
  for (let x = 0, k = 0; x < W; k++) { const w = Math.min(W - x, 22 + Math.floor(hash(k, 7, 4) * 16)); for (let i = 0; i < w; i++) for (let j = 0; j < 7; j++) img.px(x + i, 64 + j, i === w - 1 ? ST[0] : j === 0 ? ST[4] : j === 6 ? ST[0] : idx(ST, 3 - (i < 2 ? 1 : 0) - (hash((x + i) >> 3, k, 8) > 0.75 ? 1 : 0))); x += w; }
  let x = 0, k = 0; while (x < W) { const w = Math.min(W - x, 18 + Math.floor(hash(k, 1, 4) * 14)), top = Math.floor(hash(k, 2, 4) * 7); for (let y = top; y < 64; y++) for (let i = 0; i < w; i++) img.px(x + i, y, i === w - 1 ? ST[0] : idx(ST, 2 + (i > w - 5 ? 1 : i < 2 ? -1 : 0) + (y === top ? 1 : 0) - (hash((x + i) >> 2, y >> 3, 6) > 0.8 ? 1 : 0)));
    if (k % 3 === 1) for (let j = 0; j < 3; j++) img.ellipse(x + w / 2, 18 + j * 13, 5, 4, (px, py, u, v) => (Math.abs(Math.hypot(u, v) - 0.7) < 0.25 ? ST[1] : 0)); x += w; k++; }
  return img; }
function edges(cave) {
  let eN = new Img(16, 16); const eS = new Img(16, 16), eW = new Img(16, 16), eE = new Img(16, 16);
  if (!cave) eN = lipTile('c', 0);
  else for (let x = 0; x < 16; x++) { const d = 3 + (hash(x >> 2, 0, 5) > 0.5 ? 1 : 0); for (let y = 0; y < d; y++) eN.px(x, y, y === 0 ? ST[4] : y === 1 ? ST[3] : ST[2]); eN.px(x, d, EA[3]); }
  for (let x = 0; x < 16; x++) { eS.px(x, 15, EA[0]); eS.px(x, 14, EA[1]); }
  if (cave) for (const [x, h] of [[3, 3], [4, 2], [10, 4], [11, 2]]) for (let j = 0; j < h; j++) eS.px(x, 13 - j + h, RT[1]);   // (out of doors the roots under an overhang are pictures of their own: rootHang)
  for (let y = 0; y < 16; y++) { eW.px(0, y, EA[0]); eW.px(1, y, EA[1]); eE.px(15, y, EA[4]); eE.px(14, y, EA[3]); }
  const cNW = new Img(16, 16), cNE = new Img(16, 16), cSW = new Img(16, 16), cSE = new Img(16, 16);
  if (cave) { for (let y = 0; y < 8; y++) for (let x = 0; x < 3; x++) { const c = eN.get(x, y); if (c >>> 24) cNW.px(x, y, c); const c2 = eN.get(15 - x, y); if (c2 >>> 24) cNE.px(15 - x, y, c2); } cNE.px(15, 0, ST[5]); }
  for (let x = 0; x < 3; x++) { cSW.px(x, 15, EA[0]); cSE.px(15 - x, 15, EA[0]); }
  return { eN, eS, eW, eE, cNW, cNE, cSW, cSE };
}
// A bough: a limb he stands on (16 x 24, the walk on its top row). Round in section: the moon along its top (moss on
// it where the trees are in leaf), the bark under it with its grain running along the limb, the shadow under its belly;
// a free end tapers. Leafy stretches hang a few small sprays under it (the sprays laid along it, `bl`, do the rest).
// Three middle rounds (pmv0..2: src/world.js takes them in turn along a bough) so its grain never repeats in 16 px.
function boughs(R = BK, leafy = true, LR = FOL) {
  const LL = [CL[0], LR[0], LR[1], LR[2], LR[3], LR[4], LR[5]];
  const mk = (l, r, seed) => { const img = new Img(16, 24), th = (x) => (l && x < 6 ? 3 + Math.floor(x * 0.75) : r && x > 9 ? 3 + Math.floor((15 - x) * 0.75) : 7);
    if (leafy) { const M = [], rr = rng(seed * 7 + 1); for (let k = 0; k < 2; k++) { const x = 4 + k * 7 + rr() * 2; M.push({ x, y: 9 + rr() * 3, rx: 2.6 + rr() * 1.2, ry: 3 + rr() * 1.5 }); }
      leafMass(img, M, { R: LL, b: 3, cell: 3.4, shape: 'spray', seed, holes: 0, tips: 2, ao: 0.5, global: 0.6, clip: (x, y) => x >= 1 && x <= 14 && y >= 6 }); }
    for (let x = 0; x < 16; x++) { const t = th(x);
      for (let j = 0; j < t; j++) { const v = j / (t - 1), dash = j >= 2 && j <= t - 3 && hash(Math.floor((x + j * 3 + seed) / 4), j, seed) > 0.64;
        let c = idx(R, v > 0.86 ? 1 : v > 0.62 ? 2 : dash ? 2 : j === 1 ? 4 : 3);
        if (j === 0) c = leafy ? (hash(x >> 1, 0, seed) > 0.42 ? MO[5] : CL[3]) : idx(R, hash(x >> 1, 0, seed) > 0.55 ? 6 : 5);
        else if (j === 1 && leafy && hash(Math.floor((x + 1) / 3), 1, seed) > 0.3) c = MO[4];
        else if (j === 2 && leafy && hash(Math.floor(x / 3), 2, seed) > 0.78) c = MO[3];   // moss gone down the side
        img.px(x, j, c); }
      img.px(x, t, R[0]); }
    if (!leafy && (l || r)) for (const x of l ? [0, 1] : [14, 15]) img.px(x, 1, idx(R, 6));   // the broken end, pale
    return img; };
  return { pl: mk(true, false, 21), pm: mk(false, false, 22), pr: mk(false, true, 23), p1: mk(true, true, 24), pmv0: mk(false, false, 22), pmv1: mk(false, false, 25), pmv2: mk(false, false, 26) };
}

// ================================================================ what the rooms stand, common to every stretch
const F = {};
// a shaft of moonlight down through a gap in the leaves: a dithered veil (transparency only)
for (let v = 0; v < 2; v++) F['shaft' + v] = () => { const h = 230 + v * 50, sl = 0.3, img = new Img(Math.ceil(h * sl) + 34, h), A = E.sky[4], B = E.sky[5];
  // narrow at the gap it comes through, a little wider below, thinning out to nothing before the ground: a core of one
  // step and an edge of the step under it, each a plain half-tone (never far-apart values in a checker)
  for (let y = 0; y < h; y++) { const q = y / h, x0 = Math.round((h - y) * sl), ww = Math.round(7 + v * 3 + q * 9), dens = q < 0.55 ? 1 : q < 0.8 ? 0.5 : 0.25;
    for (let x = 0; x < ww; x++) { const X = x0 + x, edge = x < 2 || x >= ww - 2, on = dens === 1 ? (X + y) % 2 === 0 : dens === 0.5 ? (X + y) % 2 === 0 && y % 2 === 0 : (X + 2 * y) % 4 === 0 && y % 2 === 0; if (on) img.px(X, y, edge ? A : B); } }
  return [img, Math.round(h * sl) + 6, 0]; };
// boulders: rk<w>x<h>, w columns by h rows, foot on its own bottom-left corner; sk: a stepping stone, capped with moss
for (let w = 2; w <= 4; w++) for (let h = 1; h <= 6; h++) F[`rk${w}x${h}`] = () => { const img = new Img(w * 16 + 4, h * 16 + 2); boulder(img, 1, 0, w * 16 + 2, h * 16 + 2, w * 10 + h); outline(img, ST[0]); return [img, 2, h * 16 + 1]; };
for (let w = 2; w <= 4; w++) for (let h = 1; h <= 6; h++) F[`sk${w}x${h}`] = () => { const img = new Img(w * 16 + 4, h * 16 + 2); boulder(img, 1, 0, w * 16 + 2, h * 16 + 2, w * 13 + h * 3, { moss: false, b: 2 });
  const A = (x, y) => img.a(x, y) > 0;
  for (let x = 0; x < img.w; x++) { let top = -1; for (let y = 0; y < img.h; y++) if (A(x, y)) { top = y; break; } if (top < 0) continue;
    const cap = 3 + Math.floor(hash(x >> 2, 1, w + h) * 3), u = x / img.w;
    for (let j = 0; j < cap; j++) img.px(x, top + j, idx(MO, j === 0 ? (u > 0.45 ? 6 : 5) : j < cap - 1 ? (u > 0.6 ? 4 : 3) : 2));
    if (hash(x >> 1, 2, w * h) > 0.78 && u > 0.1) for (let j = cap; j < cap + 3; j++) img.px(x, top + j, MO[2]);
    for (let y = img.h - 7; y < img.h - 3; y++) if (A(x, y) && y > top + cap + 2) img.px(x, y, idx(ST, 1 + (u > 0.7 ? 1 : 0))); }
  outline(img, ST[0]); return [img, 2, h * 16 + 1]; };
// a crag: the hill's rock standing out of the turf in ledges (cr<w>x<h>), its strata level, turf on its top
for (const [w, h] of [[3, 2], [4, 3], [5, 4], [3, 4], [2, 2], [6, 2]]) F[`cr${w}x${h}`] = () => { const W = w * 16 + 6, H = h * 16 + 4, img = new Img(W, H), sd = w * 7 + h;
  for (let y = 2; y < H; y++) { const band = Math.floor((y - 2) / 9), inset = Math.round(hash(band, 1, sd) * 5) + (y < 6 ? 2 : 0), inR = Math.round(hash(band, 2, sd) * 5) + (y < 6 ? 3 : 0);
    for (let x = 1 + inset; x < W - 1 - inR; x++) { const u = (x - 1 - inset) / (W - 2 - inset - inR), k = (y - 2) % 9; let t = 3 + (u > 0.72 ? 1 : u < 0.12 ? -1 : 0) + (k === 0 ? 1 : k === 8 ? -2 : 0); if (hash((x + band * 5) >> 3, band, sd) > 0.8) t -= 1; if ((x + band * 7) % 23 === 0 && k > 0) t = 1; img.px(x, y, idx(GROT, t)); } }
  for (let x = 4; x < W - 5; x++) if (img.a(x, 2)) { img.px(x, 1, OLV[4]); img.px(x, 2, OLV[3]); if (hash(x >> 1, 3, sd) > 0.6) img.px(x, 0, OLV[5]); }
  outline(img, GROT[0]); return [img, 3, H - 1]; };
// ---------------------------------------------------------------- what breaks up the ground (src/woods.js dress)
// grass tufts (tf), ferns (fn), reeds (rd), heather (ht), frosted bents (dg), burnt stubble (cs): six of each, anchored
// on the surface at their middle
const tuft = (v, RR, o = {}) => { const w = 8 + v * 3, h = (o.h ?? 4) + ((v * 5) % 4) * (o.hs ?? 2), img = new Img(w + 6, h + 4), r = rng(500 + v + (o.seed || 0));
  const n = Math.round(w / (o.sp ?? 1.6)); for (let i = 0; i < n; i++) { const bx = 3 + Math.floor(r() * w), bh = Math.max(3, Math.round(h * (0.45 + r() * 0.55))), lean = r() < 0.6 ? 1 : -1, lit = lean > 0 && r() < 0.7;
    for (let j = 0; j < bh; j++) { const x = bx + Math.round(lean * (j / bh) * (j / bh) * 3), y = h + 1 - j, c = j > bh - 2 ? idx(RR, lit ? 5 : 3) : j > bh / 2 ? idx(RR, lit ? 4 : 3) : idx(RR, 2 + (lit ? 1 : 0));
      img.px(x, y, c); if (j < bh / 2) img.px(x + 1, y, j < 2 ? idx(RR, 2) : c); } }
  for (let x = 3; x < w + 3; x++) { img.px(x, h + 2, idx(RR, 3)); img.px(x, h + 3, idx(RR, 2)); }
  return [img, (w >> 1) + 3, h + 2]; };
for (let v = 0; v < 6; v++) { F['tf' + v] = () => tuft(v, GR); F['rd' + v] = () => tuft(v, GR, { h: 12, hs: 5, sp: 2.4, seed: 40 }); F['dg' + v] = () => tuft(v, GRAVE, { h: 5, hs: 3, seed: 80 }); F['cs' + v] = () => tuft(v, CHAR, { h: 3, hs: 2, sp: 3, seed: 120 }); F['og' + v] = () => tuft(v, OLV, { h: 3, hs: 2, seed: 160 }); }
// a fern: fronds arching from a crown, each a rib with leaflets in pairs
for (let v = 0; v < 6; v++) F['fn' + v] = () => { const n = 3 + (v % 3), L = 14 + v * 2, img = new Img(L * 2 + 8, L + 6), cx = L + 4;
  for (let k = 0; k < n; k++) { const a = -Math.PI * (0.12 + (k / (n - 1)) * 0.76), dx = Math.cos(a), lit = dx > 0.1; for (let i = 0; i < L; i++) { const q = i / L, x = cx + dx * i * 0.95, y = L + 3 + Math.sin(a) * i * 0.8 + q * q * L * 0.45, wv = Math.round((1 - q) * 3.2); img.px(x, y, FOL[lit ? 4 : 3]); if (i % 2 === 0) for (let j = 1; j <= wv; j++) { img.px(x, y - j, FOL[lit ? (j === wv ? 5 : 4) : 3]); img.px(x, y + j, FOL[2]); } } }
  return [img, cx, L + 4]; };
// heather: low cushions, purple along their crests
for (let v = 0; v < 6; v++) F['ht' + v] = () => { const w = 12 + v * 4, h = 6 + (v % 3) * 2, img = new Img(w + 4, h + 4); img.ellipse(2 + w / 2, h + 3, w / 2, h, (x, y, u, q) => (y > h + 2 ? 0 : q < -0.55 && hash(x >> 1, y >> 1, v) > 0.35 ? HEATH[u > 0 ? 5 : 4] : idx(OLV, 2 + (u > 0.3 ? 1 : 0) - (q > -0.2 ? 1 : 0)))); return [img, 2 + (w >> 1), h + 2]; };
// a stone breaking the lip, half in the ground
for (let v = 0; v < 3; v++) F['lr' + v] = () => { const w = 12 + v * 5, h = 9 + v * 2, img = new Img(w + 4, h + 4); boulder(img, 1, 1, w, h, 700 + v, { b: 2 });
  for (let x = 0; x < w + 4; x++) for (let y = Math.round(h * 0.62); y < h + 4; y++) if (img.a(x, y)) img.px(x, y, y < Math.round(h * 0.62) + 2 ? EA[0] : 0);
  outline(img, ST[0]); return [img, (w >> 1) + 2, Math.round(h * 0.62) + 1]; };
// a root arching up out of the ground and back in
for (let v = 0; v < 3; v++) F['lt' + v] = () => { const w = 22 + v * 9, a = 3 + v * 2, img = new Img(w + 4, a + 10);
  for (let i = 0; i < w; i++) { const t = i / (w - 1), y = Math.round(a + 4 - Math.sin(t * Math.PI) * (a + 2) - (v === 2 ? Math.sin(t * Math.PI * 3) : 0)), th = 3 - (t > 0.8 ? 1 : 0);
    for (let j = 0; j < th + 3; j++) { const yy = y + j; if (yy > a + 7) break; img.px(i + 2, yy, j === 0 ? RT[4] : j === 1 ? RT[3] : j < th ? RT[2] : RT[1]); } }
  outline(img, RT[0]); return [img, (w >> 1) + 2, a + 6]; };
// stones bedded in the earth below the lip, in clusters; small ones; a root running through
for (let v = 0; v < 4; v++) F['ec' + v] = () => { const img = new Img(48, 22), r = rng(800 + v), n = 2 + (v % 3);
  for (let i = 0; i < n; i++) { const w = 6 + Math.floor(r() * (i ? 7 : 12)), h = 4 + Math.floor(r() * (i ? 3 : 6)), sx = 4 + Math.floor(r() * (40 - w)), sy = 3 + Math.floor(r() * (17 - h));
    for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const u = (k + 0.5) / w * 2 - 1, q = (j + 0.5) / h * 2 - 1; if (u * u + q * q > 1) continue; img.px(sx + k, sy + j, idx(v & 1 ? EA : ST, (v & 1 ? 4 : 2) + (q < -0.35 && u > -0.3 ? 1 : 0) - (q > 0.4 || u < -0.6 ? 1 : 0))); }
    for (let k = 1; k < w - 1; k++) if (!img.a(sx + k, sy + h)) img.px(sx + k, sy + h, EA[0]); }
  return [img, 24, 0]; };
for (let v = 0; v < 6; v++) F['es' + v] = () => { const img = new Img(24, 12), r = rng(900 + v), n = 1 + (v % 2);
  for (let i = 0; i < n; i++) { const w = 4 + Math.floor(r() * (i ? 4 : 8)), h = 3 + Math.floor(r() * (i ? 2 : 3)), sx = 2 + i * 9 + Math.floor(r() * 3), sy = 2 + Math.floor(r() * (8 - h));
    for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const u = (k + 0.5) / w * 2 - 1, q = (j + 0.5) / h * 2 - 1; if (u * u + q * q > 1) continue; img.px(sx + k, sy + j, idx(v > 3 ? EA : ST, (v > 3 ? 4 : 2) + (q < -0.35 && u > -0.3 ? 1 : 0) - (q > 0.45 || u < -0.6 ? 1 : 0))); }
    for (let k = 1; k < w - 1; k++) if (!img.a(sx + k, sy + h)) img.px(sx + k, sy + h, EA[0]); }
  return [img, 12, 0]; };
for (let v = 0; v < 3; v++) F['er' + v] = () => { const w = 36 + v * 14, img = new Img(w, 18); let y = 6;
  for (let x = 0; x < w; x++) { if (hash(x >> 3, v, 61) > 0.62) y += hash(x, v, 62) > 0.5 ? 1 : -1; y = clamp(y, 3, 11); const th = x < 4 || x > w - 6 ? 2 : 3; for (let j = 0; j < th; j++) img.px(x, y + j, j === 0 ? RT[3] : j === th - 1 ? RT[0] : RT[1]); }
  let fx = 10 + v * 6, fy = 9; for (let k = 0; k < 10; k++) { fx++; fy += k % 2; img.px(fx, fy, RT[2]); img.px(fx, fy + 1, RT[0]); }
  return [img, w >> 1, 0]; };
// a spray of leaves along a bough
for (let v = 0; v < 4; v++) F['bl' + v] = () => { const w = 22 + v * 6, img = new Img(w + 8, 20), r = rng(600 + v), M = [];
  for (let x = 6; x < w + 2; x += 7 + r() * 3) M.push({ x, y: 9 + r() * 3, rx: 4 + r() * 2.5, ry: 4 + r() * 2, z: (r() - 0.5) * 0.4 });
  leafMass(img, M, { R: [CL[0], FOL[0], FOL[1], FOL[2], FOL[3], FOL[4], FOL[5]], b: 3, cell: 4, shape: 'oak', seed: 600 + v, holes: 0, tips: 3, crest: FOL[5], ao: 0.6, global: 0.5, clip: (x, y) => y >= 5 });
  return [img, (w >> 1) + 4, 2]; };
// a root or a turf fillet easing the foot of a slope into the flat (laid over the tiles): v 0 rises east, 1 rises west
for (let v = 0; v < 2; v++) F['sf' + v] = () => { const img = new Img(14, 7); for (let x = 0; x < 14; x++) { const k = v ? x : 13 - x, h = Math.round((k / 13) * (k / 13) * 6); for (let j = 0; j < h; j++) img.px(x, 6 - j, j === h - 1 ? EA[4] : EA[2]); } return [img, v ? 14 : 0, 7]; };
// A bank's face, where the ground steps straight up or down two rows or more (src/woods.js dress lays one picture a
// bank, anchored on the brow's corner: no stamp is ever repeated down a face or along a room). Painted facing east and
// mirrored for a bank that faces west, which is then painted darker (the moon is in the east: a west face is in shade).
//   bank: roots out of the cut earth. Each is seen in the soil coming to the face, comes out of it, and gravity takes
//   it: a thick one is broken off short, a thin one hangs down the face and tapers out, one loops out and back in, and
//   one runs the whole way down to the lower ground and into it. Upper ones hang in front of lower ones; those close
//   under the brow are in its shadow. None stands more than nine pixels off the face.
//   cf: the hill's rock bedded in the face: level beds of different depth, some standing proud, seams of earth between,
//   the lowest bed footed on the lower ground with what has fallen from it.
// rows: the face's height; top: it begins at the brow (a sod of turf overhangs); foot: it ends on the lower ground.
function bankFace(kind, west, rows, seed, top, foot) {
  const FX = 26, AW = 14, OY = 4, h = rows * 16, img = new Img(FX + AW, h + OY + 4), r = rng(seed * 131 + rows * 17 + (west ? 53 : 0) + (top ? 7 : 0) + (foot ? 3 : 0) + (kind === 'cf' ? 900 : 0)), lit = !west;
  if (kind === 'bank') { const B = lit ? 2 : 1, R2 = (pts, w0, w1, b) => branch(img, pts.map(([x, y]) => [FX + x, OY + y]), w0, w1, { R: RT, b: Math.max(0, b) });
    const tornEnd = (x, y) => { x = Math.round(FX + x); y = Math.round(OY + y); img.px(x, y, RT[lit ? 5 : 4]); img.px(x, y + 1, RT[lit ? 4 : 3]); img.px(x - 1, y, RT[lit ? 4 : 3]); };
    if (top) { for (let i = 0; i < 4; i++) { const th = 5 - i - (hash(i, seed, 3) > 0.6 ? 1 : 0); for (let j = 0; j < th; j++) img.px(FX + i, OY + j, j === 0 ? EA[4] : j === th - 1 ? EA[1] : EA[lit ? 3 : 2]); }
      for (let j = 5; j < 12; j++) for (let i = 1; i <= 2; i++) img.px(FX - i, OY + j, EA[1]);                            // the brow's shadow on the face
      for (let i = 0; i < 3; i++) { const len = 3 + Math.floor(r() * 6), x = FX + i + (i ? 1 : 0); for (let j = 0; j < len; j++) img.px(x, OY + 4 - i + j, RT[j > len - 3 ? 1 : 2]); } }   // root hairs under the sod
    const run = foot && rows >= 3 && r() < 0.5, y0 = top ? 9 : 2, span = h - (foot ? 14 : 4) - y0, n = Math.max(2, rows - (run ? 1 : 0) - (rows > 4 ? 1 : 0) + (r() < 0.4 ? 1 : 0)), list = [];
    for (let i = 0; i < n; i++) list.push({ y: y0 + (i + 0.15 + r() * 0.7) * span / n, t: (i * 0.37 + r() * 0.5 + seed * 0.21) % 1, a: r(), c: r() });
    const inEarth = (y, a, c) => { if (a + c > 0.55) R2([[-5 - a * 7, y - 5 + c * 9], [-3, y - 1 + (c - 0.5) * 2], [-1, y]], 1.4, 2.6, 0); };   // seen in the cut, coming to the face: dark, each at its own slant
    if (run) { const ys = top ? 10 + r() * 6 : 0, bow = 2.5 + r() * 2, m = ys + (h - ys) * (0.4 + r() * 0.2); inEarth(ys, r(), 0.1);
      R2([[-1, ys], [2, ys + 2], [bow + 1, ys + (m - ys) * 0.6], [bow - 1.5, m], [bow + 0.5, m + (h - m) * 0.5], [3, h - 6], [6, h - 2], [10, h]], 4, 3, B - 1); }
    for (const q of list.reverse()) { const b = B - (top && q.y < 18 ? 1 : 0), room = h - q.y - (foot ? 5 : 1); inEarth(q.y, q.a, q.c);
      if (q.t < 0.3 || room < 14) { const e = [5 + q.a * 3, q.y + 3 + q.c * 3]; R2([[-1, q.y], [3, q.y + 0.6], e], 4.6, 3.2, b); tornEnd(e[0] + 1, e[1] - 1); }
      else if (q.t > 0.74 && room >= 26) R2([[-1, q.y], [4, q.y + 1], [7, q.y + 6], [6.5, q.y + 13], [2, q.y + 19], [-8, q.y + 23]], 4.2, 3, b);
      else { const L = Math.min(room - 2, 10 + q.a * 20), o = q.c * 3, curl = q.a > 0.5 ? -1.5 : 1.5; R2([[-1, q.y], [3 + o, q.y + 1], [5.5 + o, q.y + 5], [5 + o + curl * 0.4, q.y + L * 0.6], [4 + o + curl, q.y + L]], 3.6, 1.1, b);
        if (L > 17) R2([[5.4 + o, q.y + L * 0.4], [7.5 + o, q.y + L * 0.5], [8 + o, q.y + L * 0.5 + 5 + q.c * 5]], 1.6, 0.9, b); } }
    img.outline(RT[0], { only: (x) => x >= FX });
  } else { const base = lit ? 3 : 2; let y = top ? 3 + Math.floor(r() * 3) : 0, k = 0, prev = 0;
    while (y < h) { let bh = 6 + Math.floor(r() * 6); if (h - y - bh < 4) bh = h - y; const last = y + bh >= h, gap = !last && y > 4 && r() < 0.22;
      const out = gap ? 0 : Math.round(r() * r() * 6) + (last && foot ? 3 : 0), inn = gap ? 0 : 5 + Math.floor(r() * r() * 22), jx = -3 - Math.floor(r() * (inn - 4));
      for (let j = 0; j < bh && !gap; j++) { const o2 = out - (j === 0 && out > 1 ? 1 : 0) - (j === bh - 1 && out > 2 && !last ? 1 : 0), i2 = inn - (j === 0 || j === bh - 1 ? 2 : 0) - (hash(k, j >> 1, seed) > 0.7 ? 1 : 0);
        for (let x = -i2; x < o2; x++) { let t = base + (j === 0 ? (x >= prev ? 2 : 1) : j === bh - 1 ? -2 : j === 1 && x < prev ? -1 : 0) + (x >= o2 - 2 && j > 0 && j < bh - 1 ? (lit ? 1 : -1) : 0);
          if (hash((x + k * 5) >> 2, k, seed + 11) > 0.76 && j > 0) t -= 1; if (x === jx && j > 0) t = 1; img.px(FX + x, OY + y + j, idx(GROT, t)); } }
      prev = out; y += bh; k++; }
    if (foot) for (const [dx, rx, ry] of [[4 + r() * 3, 3.6, 2.6], [10 + r() * 2, 2.2, 1.6]]) img.ellipse(FX + prev + dx - 3, OY + h - ry + 0.5, rx, ry, (x, yy, u, v) => (yy >= OY + h ? 0 : idx(GROT, base + (v < -0.2 ? 1 : 0) - (v > 0.5 ? 1 : 0))));   // what has fallen from it
    img.outline(GROT[0], { only: (x, yy) => x >= FX && yy < OY + h });
  }
  return west ? [img.flipX(), AW, OY] : [img, FX, OY];
}
// every face a room may ask for: <kind><E|W><rows><t><f>_<variant> (t: from the brow; f: to the foot). A face up to six
// rows is one picture; a higher one is a top of four rows, middles of four, and a foot
export const FACES = { tf: [[2, 3, 4, 5, 6], 3], t: [[2, 3, 4, 5, 6], 2], '': [[4], 3], f: [[2, 3, 4, 5], 2] };
for (const kind of ['bank', 'cf']) for (const d of ['E', 'W']) for (const [tf, [rowsL, nv]] of Object.entries(FACES)) for (const rows of rowsL) for (let v = 0; v < nv; v++)
  F[`${kind}${d}${rows}${tf}_${v}`] = () => bankFace(kind, d === 'W', rows, v + 1, tf.includes('t'), tf.includes('f'));
// mist lying on the ford (laid in FRONT of him, a dither a few rows deep: his boots are in it)
F.mistf = () => { const W = 224, H = 36, img = new Img(W, H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const u = Math.abs(x - W / 2) / (W / 2), d = (1 - u * u) * (0.95 - Math.abs(y - 20) / 20) + Math.sin(x / 17 + y / 9) * 0.1; if (d > 0 && bayer(x, y) < d) img.px(x, y, y > 22 ? E.mist[1] : y > 10 ? E.mist[2] : CL[4]); } return [img, 0, H]; };
// fallen trunks: lg (two rows, lying on the ground), lp (one row, a way across a gap), fg (the fallen giant: one row to
// walk, 40 deep): pieces L / M0..2 / R
const LOGP = (d, end, mid, o = {}) => { const img = new Img(18, d + 2); logSide(img, end === 'R' ? 0 : end === 'L' ? 2 : 1, end === 'L' ? 18 : end === 'R' ? 17 : 17, 1, d, { moss: true, seed: o.seed });
  if (end === 'L') logEnd(img, 4, 1 + d / 2, d / 2, { k: d > 34 ? 0.34 : 0.7 }); if (end === 'R') { for (let j = 0; j < d; j++) for (let i = 0; i < 4 - (j % 3); i++) img.px(14 + i, 1 + j, RT[4 - (i > 1 ? 1 : 0)]); }
  if (mid === 1) knot(img, 8, 1 + Math.floor(d / 2)); if (mid === 2) for (let i = 0; i < 6; i++) img.px(6 + i, 1 + Math.floor(d * 0.3), BK[1]);
  if (d > 34 && mid === 0) { for (let i = 0; i < 7; i++) { img.px(5 + i, d - 9, E.verdigris ? MO[3] : MO[3]); img.px(5 + i, d - 8, MO[2]); } }
  outline(img); return img; };
const midLog = (d, m) => { const im = LOGP(d, null, m); return im.crop(1, 0, 16, d + 2); };
F.lgL = () => [LOGP(30, 'L'), 2, 32]; F.lgR = () => [LOGP(30, 'R'), 0, 32]; F.lpL = () => [LOGP(18, 'L'), 2, 17]; F.lpR = () => [LOGP(18, 'R'), 0, 17]; F.fgL = () => [LOGP(40, 'L'), 2, 17]; F.fgR = () => [LOGP(40, 'R'), 0, 17];
for (let m = 0; m < 3; m++) { F['lgM' + m] = () => [midLog(30, m), 0, 32]; F['lpM' + m] = () => [midLog(18, m), 0, 17]; F['fgM' + m] = () => [midLog(40, m), 0, 17]; }
// planks (16 wide, the deck on the top row): the lookout's boards; the lodge's porch roof (eave: shingles on a fascia)
const plank = (v, eave) => { const img = new Img(16, 16);
  if (eave) { for (let x = 0; x < 16; x++) for (let j = 0; j < 9; j++) img.px(x, j, j === 0 ? NW[5] : j < 3 ? NW[(x + v * 3) % 8 === 0 ? 2 : 4] : j === 3 ? NW[1] : j < 8 ? NW[(x + v * 5 + 4) % 8 === 0 ? 1 : 3] : NW[1]); return img; }
  for (let x = 0; x < 16; x++) { if (x === 7 + v || (v === 2 && x === 2)) continue; for (let j = 0; j < 5; j++) img.px(x, j, j === 0 ? NW[5] : j === 4 ? NW[1] : NW[3 - (j > 2 ? 1 : 0)]); }
  for (let j = 5; j < 9; j++) { img.px(3, j, NW[1]); img.px(12, j, NW[1]); }
  for (let x = 0; x < 16; x++) img.px(x, 5, x % 3 === 0 ? ROPE[3] : ROPE[2]);
  return img; };
for (let v = 0; v < 3; v++) { F['pk' + v] = () => { const i = plank(v); outline(i); return [i, 0, 16]; }; F['eave' + v] = () => [plank(v, true), 0, 16]; }
// a ledge of stone jutting from a rock face (the way up out of the ravine): L / M / R
for (const e of ['L', 'M', 'R']) F['ld' + e] = () => { const img = new Img(16, 12); for (let x = 0; x < 16; x++) { const th = e === 'L' ? Math.min(9, 4 + x) : e === 'R' ? Math.min(9, 4 + (15 - x)) : 9 - (hash(x >> 2, 1, 4) > 0.6 ? 1 : 0); for (let j = 0; j < th; j++) img.px(x, j, idx(GROT, j === 0 ? 6 : j === 1 ? 5 : j === th - 1 ? 1 : 3 - (hash(x >> 2, j >> 1, 9) > 0.7 ? 1 : 0))); } return [img, 0, 0]; };
// the dark behind a hole in the ground (the sett's crawl, the barrow's passage): packed earth, two steps under
F.ub = () => { const img = new Img(64, 64); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) img.px(x, y, fbm(x / 14, y / 14, 33, 3) > 0.56 ? EA[1] : EA[0]); return [img, 0, 0]; };   // (no roots drawn in it: it is laid in rows, and a root would come round every 64 px)
// roots hanging from an earth roof (a crawl under a bank, the sett): a few to a picture, each its own length and
// thickness, tapering, pulled straight by its own weight with a kink or a hooked end, a hair or two beside them; hung
// from the picture's top middle. `long`: a curtain of them (the sett's), down to 60 px
function rootHang(v, long) { const r = rng(300 + v * 17 + (long ? 99 : 0)), n = long ? 9 : 2 + (v % 3), W = long ? 56 : 26, img = new Img(W, long ? 66 : 26), xs = [];
  for (let i = 0; i < n; i++) xs.push(3 + (i + 0.2 + r() * 0.6) * (W - 6) / n);
  for (let i = 0; i < n; i++) { const x = xs[(i * 3) % n], thick = r() < (long ? 0.45 : 0.4), L = (long ? 18 + r() * 44 : 6 + r() * (thick ? 9 : 14)), k = (r() - 0.5) * 5, hook = r() < 0.3 ? (r() < 0.5 ? -3 : 3) : 0;
    branch(img, [[x, -1], [x + k * 0.3, L * 0.35], [x + k, L * 0.7], [x + k + hook * 0.4, L - 2], [x + k + hook, L - (hook ? 3 : 0)]], thick ? (long ? 4.6 : 3.6) : 2, thick ? 1.4 : 0.9, { R: RT, b: thick ? 2 : 1 });
    if (thick && L > 14) branch(img, [[x + k * 0.4, L * 0.45], [x + k * 0.4 + (k > 0 ? -3 : 3), L * 0.6], [x + k * 0.4 + (k > 0 ? -3.5 : 3.5), L * 0.6 + 4 + r() * 5]], 1.5, 0.9, { R: RT, b: 1 }); }
  return [img, W >> 1, 0]; }

// warm light on the ground by a fire: the lip and a little of the earth under it in the fire's colours, its ends
// dithered out (laid over the tiles of whatever stretch; a patch, never a glow in the air)
F.fglow = () => { const W = 120, img = new Img(W, 12); for (let x = 0; x < W; x++) { const u = Math.abs(x - W / 2) / (W / 2); for (let d = 0; d < 10; d++) { const dens = 1.15 - u * 1.1 - d * 0.05; if (bayer(x, d) >= dens) continue; img.px(x, d + 1, d === 0 ? (u < 0.4 ? WD[5] : WD[4]) : d < 3 ? WD[u < 0.4 ? 4 : 3] : d < 6 ? WD[2] : WD[1]); } } return [img, W >> 1, 1]; };

// lamplight out of a window on the ground under it: the lip in the lamp's colours, two hard bands, its ends stepped
F.fglowW = () => { const W = 56, img = new Img(W, 6); for (let x = 0; x < W; x++) { const u = Math.abs(((x >> 2) * 4 + 2) - W / 2), core = u < 14; if (u > 26) continue; for (let d = 0; d < (core ? 4 : 3); d++) img.px(x, d + 1, d === 0 ? WD[core ? 5 : 4] : d < 2 ? WD[core ? 4 : 3] : WD[core ? 3 : 2]); } return [img, W >> 1, 1]; };

// ================================================================ assembly
const hex = (c) => '#' + [c & 255, (c >> 8) & 255, (c >> 16) & 255].map((v) => v.toString(16).padStart(2, '0')).join('');
const put = (a, name, img, ox = 0, oy = 0) => { a.items.push({ name, img, ox, oy, meta: {} }); };
const blank = () => new Img(1, 1);
function baseSet(a, cave) {
  const fi = cave ? caveFill() : fill(0); put(a, 'fill', fi); put(a, 'back', cave ? caveBack() : new Img(16, 16));
  const e = edges(cave); for (const k of ['eN', 'eS', 'eW', 'eE', 'cNW', 'cNE', 'cSW', 'cSE']) put(a, k, e[k], 0, k === 'eN' && !cave ? 8 : 0);
  const b = boughs(); for (const k of ['pl', 'pm', 'pr', 'p1', 'pmv0', 'pmv1', 'pmv2']) put(a, k, b[k]);
  if (cave) { put(a, 'backS', chamberBack()); put(a, 'eNs', lipTile('g', 0), 0, 8);
    const mk = (rise) => { const img = new Img(16, 16); for (let x = 0; x < 16; x++) { const top = rise ? 15 - x : x; for (let y = top; y < 16; y++) img.px(x, y, y - top < 2 ? ST[3] : fi.get(x, y)); } return img; }; put(a, 'up', mk(true)); put(a, 'dn', mk(false)); return; }
  // each stretch's earth, lip (four variants), slopes and boughs
  const fills = {}; for (const k of [1, 2, 'rock', 'char']) { fills[k] = fill(k); put(a, 'fill' + k, fills[k]); } fills[0] = fi;
  put(a, 'up', slopeTile('c', true, fi), 0, 8); put(a, 'dn', slopeTile('c', false, fi), 0, 8);
  for (const s of Object.keys(LIP)) { const f = fills[FILLOF[s]];
    for (let n = 0; n < 4; n++) put(a, 'eN' + s + n, lipTile(s, n), 0, 8); put(a, 'eN' + s, lipTile(s, 0), 0, 8);
    put(a, 'up' + s, slopeTile(s, true, f), 0, 8); put(a, 'dn' + s, slopeTile(s, false, f), 0, 8); put(a, 'cNW' + s, blank()); put(a, 'cNE' + s, blank()); }
  for (const [s, R, leafy, LR] of [['d', BK, false], ['f', CHAR, false], ['e', BK, true, [AUT[0], AUT[1], AUT[2], AUT[3], AUT[4], AUT[5]]]]) { const bb = boughs(R, leafy, LR); for (const k of ['pl', 'pm', 'pr', 'p1']) put(a, k + s, bb[k]); for (const v of [0, 1, 2]) put(a, 'pm' + s + 'v' + v, bb['pmv' + v]); }
}
const addAll = (a, pics) => { for (const [k, f] of Object.entries(pics)) { const r = typeof f === 'function' ? f() : f; a.add(k, r[0], { ox: r[1], oy: r[2] }); } };
// the cave's own pictures: the sett's bones and root curtain, the barrow chamber's tomb
const CF = {
  // the lintel over the chamber's grate: one great stone on two short jambs, the walling broken off either side of it
  lintel: () => { const img = new Img(64, 48); drystone(img, 0, 0, 64, 48, 9, { b: 2 });
    for (let y = 0; y < 48; y++) for (const [x0, s] of [[0, 1], [63, -1]]) { const n = 2 + Math.floor(hash(y >> 3, s, 12) * 5); for (let i = 0; i < n; i++) img.px(x0 + s * i, y, 0); }   // broken ends, toothed course by course
    for (let y = 26; y < 44; y++) for (let x = 5; x < 59; x++) img.px(x, y, y === 26 ? ST[6] : y === 27 ? ST[5] : y > 41 ? ST[1] : idx(ST, 4 - (x < 9 ? 1 : 0) - (hash(x >> 3, y >> 2, 3) > 0.75 ? 1 : 0) + (x > 52 ? 1 : 0)));
    for (let y = 44; y < 48; y++) for (const x0 of [8, 42]) for (let x = x0; x < x0 + 14; x++) img.px(x, y, idx(ST, x === x0 ? 2 : 3)); outline(img, ST[0]); return [img, 0, 48]; },
  beam: () => { const img = new Img(80, 12); for (let y = 0; y < 12; y++) for (let x = 0; x < 80; x++) img.px(x, y, idx(NW, 2 + (y < 3 ? 1 : y > 9 ? -1 : 0))); outline(img); return [img, 40, 0]; },
  bones: () => { const img = new Img(40, 14); for (const [x, y, n] of [[4, 10, 10], [16, 12, 12], [26, 9, 8]]) for (let i = 0; i < n; i++) { img.px(x + i, y, BONE[3]); img.px(x + i, y + 1, BONE[1]); }
    img.ellipse(12, 6, 5, 4, (x, y, u, v) => (u < -0.2 && v > -0.2 && v < 0.3 && Math.abs(u + 0.5) < 0.2 ? BONE[0] : idx(BONE, 2 + (u > 0.3 ? 1 : 0)))); outline(img); return [img, 20, 14]; },
  rootcurtain: () => rootHang(1, true), ...Object.fromEntries(Array.from({ length: 6 }, (_, v) => ['rooth' + v, () => rootHang(v)])),
  tomb: () => { const img = new Img(100, 40); for (let y = 8; y < 40; y++) for (let x = 2; x < 98; x++) img.px(x, y, y === 8 ? ST[6] : y < 11 ? ST[5] : y === 39 ? ST[1] : x > 94 ? ST[5] : (x % 24 === 1 ? ST[2] : ST[4 - (hash(x >> 3, y >> 3, 3) > 0.7 ? 1 : 0)]));
    for (let x = 0; x < 100; x++) for (let j = 0; j < 4; j++) img.px(x, 4 + j, j === 0 ? ST[6] : j === 3 ? ST[2] : ST[5]);   // the lid, overhanging
    for (let k = 0; k < 3; k++) img.ellipse(26 + k * 24, 24, 6, 6, (x, y, u, v) => (Math.abs(Math.hypot(u, v) - 0.7) < 0.22 ? ST[2] : 0)); outline(img, ST[0]); return [img, 2, 40]; },
};
const many = (name, n, f) => Object.fromEntries(Array.from({ length: n }, (_, v) => [name + v, () => f(v)]));
const crowns = (R, o) => many('crown', 6, (v) => T.crownPic(v % 3, v < 3 ? 0.82 : 1.08, 40 + v * 11, R, o));
const YEWL = [YEW[0], YEW[1], YEW[2], YEW[3], YEW[4], YEW[5]], AUTL = [AUT[0], AUT[1], AUT[2], AUT[3], AUT[4], AUT[5]];
// what the lookout sees under it (the crowns' tops, lit), and its seat
const LOOK = {
  ...many('cnb', 3, (v) => { const img = new Img(60, 40), r = rng(140 + v); leafMass(img, [{ x: 16 + r() * 6, y: 26, rx: 15, ry: 12 }, { x: 42 + r() * 6, y: 24, rx: 16, ry: 13, z: 0.2 }, { x: 30, y: 32, rx: 20, ry: 9, z: -0.3 }], { R: [CL[0], FOL[0], FOL[1], FOL[2], FOL[3], FOL[4], FOL[5]], b: 3, cell: 7, shape: 'oak', seed: 140 + v, holes: 0, tips: 0, crest: FOL[5], ao: 0.3, global: 0.6, form: { x: 30, y: 30, rx: 40, ry: 20 } }); return [img, 30, 40]; }),
  lookout: () => { const img = new Img(96, 72); for (const x of [4, 90]) for (let y = 0; y < 72; y++) { img.px(x, y, NW[2]); img.px(x + 1, y, NW[3]); } for (let x = 2; x < 94; x++) { img.px(x, 46, NW[3]); img.px(x, 47, NW[1]); }
    for (let y = 0; y < 14; y++) for (let x = 2 + y; x < 94 - y; x++) img.px(x, y + 2, y === 0 ? BK[4] : idx(BK, 3 - (y > 8 ? 1 : 0))); for (let y = 54; y < 72; y++) for (let x = 60; x < 70; x++) img.px(x, y, idx(NW, 2 + (x > 66 ? 1 : 0))); outline(img); return [img, 48, 72]; },
  plamp: () => { const img = new Img(14, 34); for (let y = 8; y < 34; y++) { img.px(6, y, NW[2]); img.px(7, y, NW[3]); } for (let y = 0; y < 9; y++) for (let x = 3; x < 11; x++) img.px(x, y, x === 3 || x === 10 || y === 0 || y === 8 ? IR[3] : FLAME[y < 4 ? 4 : 3]); outline(img); return [img, 7, 34]; },
};
const STRETCH = {
  1: () => ({ ...T.trunkSet('oak'), ...crowns(FOL), ...many('hazel', 3, (v) => T.hazel(11 + v * 7, [1, 0.74, 1.24][v])), ...many('hedge', 3, (v) => T.hedge(v)), oakA: () => T.oak(3), oakB: () => T.oak(8, { h: 300, bw: 46, ext: [78, 78] }), plamp: LOOK.plamp,
    cross: PROPS[1].cross, gate5: PROPS[1].gate5, scarecrow: PROPS[1].scarecrow, stook: PROPS[1].stook, waystone: PROPS[1].waystone }),
  2: () => ({ ...T.trunkSet('oak', { w: 40, wb: 58 }), ...crowns(FOL), ...many('cn', 6, (v) => T.canopyPic(v)), oakA: () => T.oak(3), oakH: () => T.oak(5, { hollow: true, fungus: true, bw: 66 }), rootplate: T.rootplate, fbole: () => T.foreBole([BK[0], BK[1]], CL[2]), stump0: () => T.stump(0), stump2: () => T.stump(2),
    woodpile: () => { const img = new Img(82, 50); for (let row = 0; row < 4; row++) for (let i = 0; i < 6 - (row > 1 ? 1 : 0); i++) logEnd(img, 9 + i * 13 + (row & 1) * 6, 43 - row * 11, 6.5, { k: 1 }); for (let y = 6; y < 50; y++) { img.px(1, y, NW[2]); img.px(2, y, NW[3]); img.px(79, y, NW[3]); img.px(80, y, NW[4]); } outline(img); return [img, 1, 49]; },
    leanto: PROPS[2].leanto, firering: PROPS[2].firering, gamepole: PROPS[2].gamepole, snare: PROPS[2].snare, hideframe: PROPS[2].hideframe, bender: PROPS[2].bender, chop: PROPS[2].chop, trap: PROPS[2].trap }),
  // (the hollow is all banks: its oak stands at the brow of the first slope and sends a root down it, alderF the same on
  // its ledge, alder1 keeps its west toes on its own ground)
  3: () => ({ ...T.trunkSet('alder', { w: 30, wb: 44 }), ...crowns(FOL), ...many('rooth', 6, (v) => rootHang(v)), oakA: () => T.oak(3, { ext: [999, 44], fall: [{ s: 1, at: 44, run: 36 }], deep: 40 }), alder0: () => T.alder(4), alder1: () => T.alder(5, { ext: [22, 999] }), alderF: () => T.alder(4, { ext: [999, 16], fall: [{ s: 1, at: 16, run: 24 }], deep: 28 }), ...many('willow', 2, (v) => T.willow(2 + v * 5)), ...many('pollard', 2, (v) => T.pollard(3 + v * 4)),
    mill: PROPS[3].mill, millwheel: PROPS[3].millwheel, abut: PROPS[3].abut, abutE: () => { const [im, ox, oy] = PROPS[3].abut(); return [im.flipX(), im.w - ox, oy]; }, parapet: PROPS[3].parapet, parapetE: () => { const [im, ox, oy] = PROPS[3].parapet(); return [im.flipX(), im.w - ox, oy]; },
    pier: PROPS[3].pier, weir: PROPS[3].weir, punt: PROPS[3].punt, ...many('rush', 3, (v) => PROPS[3].rush(v)) }),
  4: () => ({ ...T.trunkSet('oak', { w: 36, wb: 52 }), tkT: T.trunkSet('oak', { w: 36 }).tkT, hangTree: T.hangTree, ...many('thorn', 2, (v) => T.thorn(2 + v * 3)), ...LOOK, ...crowns(FOL, { free: true }),   // (the hill's only crowns are the lookout's, hung between its trunks)
    barrels: () => { const img = new Img(34, 34); for (const [x, y] of [[1, 3], [17, 5]]) for (let j = 0; j < 31 - y + 2; j++) for (let i = 0; i < 15; i++) { const u = (i + 0.5) / 15; img.px(x + i, y + j, j === 4 || j === 22 ? IR[2 + (u > 0.6 ? 2 : 0)] : j === 0 ? NW[5] : idx(NW, 2 + cylTone(u) - (i % 4 === 0 ? 1 : 0))); } outline(img); return [img, 1, 33]; },
    crook: PROPS[6].crook,
    gibbet: PROPS[4].gibbet, gallows: PROPS[4].gallows, lodge: PROPS[4].lodge, porchpost: PROPS[4].porchpost, trophy: PROPS[4].trophy, shrine: PROPS[4].shrine, plinth: PROPS[4].plinth, cairn: PROPS[4].cairn, peltrack: PROPS[4].peltrack }),
  5: () => ({ ...T.trunkSet('yew', { w: 40, wb: 58, R: RT, b: 1 }), ...crowns(YEWL), ...many('birch', 3, (v) => T.birch(3 + v * 4, [300, 250, 340][v])), yew0: () => T.yew(4),
    ...many('men', 4, (v) => PROPS[5].men(v)), trili: PROPS[5].trili, recum: PROPS[5].recum, portal: PROPS[5].portal, ortho: PROPS[5].ortho, cap: PROPS[5].cap, mound: PROPS[5].mound, offer: PROPS[5].offer }),
  6: () => ({ ...T.trunkSet('char', { w: 26, wb: 36, R: CHAR, b: 1, ol: CHAR[0] }), ...many('burnt', 4, (v) => T.burntPine(5 + v * 3, [300, 240, 340, 190][v], { ember: v === 1 })), ...many('stump', 3, (v) => T.stump(v)), willowD: () => T.willow(9, { dead: true }), fbole: () => T.foreBole([CHAR[0], CHAR[1]], E.hall[3], 7),
    clamp: PROPS[6].clamp, burnhut: PROPS[6].burnhut, cord: PROPS[6].cord, sacks: PROPS[6].sacks, ferrypost: PROPS[6].ferrypost, raft: PROPS[6].raft, crook: PROPS[6].crook, ...many('ringst', 3, (v) => PROPS[6].ringst(v)),
    pier6: PROPS[6].pier6, milestone: PROPS[6].milestone, cart: PROPS[6].cart, tollbar: PROPS[6].tollbar, ...many('men', 4, (v) => PROPS[5].men(v)), trili: PROPS[5].trili, recum: PROPS[5].recum }),
};
export function bakeWoods() {
  const out = {};
  for (const [id, cave] of [['woods', false], ['woodsc', true]]) {
    const a = new Atlas(1024); baseSet(a, cave);
    if (!cave) addAll(a, F); else addAll(a, CF);
    out[id] = { atlas: a, meta: { outdoor: !cave, fog: hex(cave ? EA[0] : E.sky[1]), lit: hex(cave ? FLAME[3] : MN[2]), feats: 0, hangs: 0 } };
  }
  for (const [n, f] of Object.entries(STRETCH)) { const a = new Atlas(1024); addAll(a, f()); out['woods' + n] = { atlas: a, meta: { lazy: true } }; }
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const out = process.argv[2] || '/tmp/woods';
  const t = bakeWoods(); for (const [id, v] of Object.entries(t)) { const b = v.atlas.build(); b.img.save(`${out}_${id}.png`, 1); console.log(id, b.img.w, 'x', b.img.h, Object.keys(b.frames).length); }
}
