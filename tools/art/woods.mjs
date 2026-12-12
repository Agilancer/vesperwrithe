// The Gallowswood (src/woods.js): its tileset (tiles_woods: the earth he walks on, boughs, slopes, and every picture
// the room recipes stand in the rooms: great trees, the canopy, boulders, fallen trunks, the rope bridge, the camp,
// the hut, the shrine...), the cave and crypt under it (tiles_woodsc), and the layers of the night wood behind it all
// (sky/woods_*.png, drawn by src/world.js drawSky; woods_fore over everything, drawFore).
// Rules (docs/ART_BIBLE.md): master ramps only, one light (the moon, high in the east: upper right), no rotated or
// scaled bitmaps, texture in clusters, never single-pixel noise; the back is two or three steps under the walkables.
import { Img, Atlas, hash, rng, clamp, lerp, fbm } from './px.mjs';
import { ENV as E, FOES_BEASTS as FB, ZOMBIE as Z } from './palette.mjs';
import { idx, cylTone } from './env.mjs';
import { LIGHT, OUTLINE } from './rig.mjs';

const mod = (a, n) => ((a % n) + n) % n;
const EA = E.earth, GR = E.grass, ST = E.stone, WD = E.wood, IR = E.iron, BK = FB.bark, LF = FB.leaf, RT = FB.root, MO = FB.mold, CL = E.cloud, MN = E.moon;
// the night's foliage: the deep leaf ramp, the moonlit grass greens on the lit side
const FOL = [LF[0], LF[1], LF[2], LF[3], LF[4], GR[4]];
const OL = BK[0];

// ================================================================ painting helpers
// a cylinder across its width, lit from the right (the moon); the last lit column takes a cold rim
function cylCol(R, b, u) { return idx(R, b + cylTone(u)); }
// a vertical trunk from y0 to y1, centred on cx, w wide (wb at the foot); bark furrows in vertical runs, knots
function trunk(img, cx, y0, y1, w, o = {}) {
  const R = o.R || BK, b = o.b ?? 2, seed = o.seed || 1, wb = o.wb ?? w;
  for (let y = y0; y < y1; y++) {
    const v = (y - y0) / Math.max(1, y1 - y0 - 1), ww = lerp(w, wb, Math.pow(v, 3)), lean = o.lean ? o.lean(v) : 0, x0 = Math.round(cx - ww / 2 + lean), x1 = Math.round(cx + ww / 2 + lean);
    for (let x = x0; x < x1; x++) {
      const u = (x - x0 + 0.5) / (x1 - x0); let t = b + cylTone(u);
      const col = Math.floor((x - x0) / 3), run = hash(col + Math.round(lean), Math.floor((y + hash(col, 2, seed) * 40) / 9), seed);
      if (u > 0.08 && u < 0.86 && run < 0.22) t -= 1;                       // a furrow: a run of dark down the bark
      if (u > 0.3 && u < 0.8 && run > 0.93) t += 1;                          // a ridge catching the moon
      let c = idx(R, t); if (x === x1 - 1 && o.rim !== false) c = (y + seed) % 7 < 5 ? CL[3] : CL[2];   // the moon rim
      if (x === x0) c = idx(R, b - 2);
      img.px(x, y, c);
    }
  }
}
// a knot: a dark eye, its lower lip lit
function knot(img, x, y, R = BK, b = 2) { for (const [i, j, t] of [[0, 0, -2], [1, 0, -2], [0, 1, -1], [1, 1, -2], [-1, 0, 0], [2, 0, 1], [0, 2, 1], [1, 2, 1], [0, -1, 0], [1, -1, 0]]) img.px(x + i, y + j, idx(R, b + t)); }
// a mass of leaves: clumps (small ellipses) around a centre, each lit on its upper right and dark at its foot
function leaves(img, cx, cy, rx, ry, seed, o = {}) {
  const r = rng(seed), n = o.n ?? Math.round((rx * ry) / 40), R = o.R || FOL, b = o.b ?? 2, clumps = [];
  for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()); clumps.push([cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d, 4 + r() * (o.size ?? 5), 3 + r() * (o.size ?? 5) * 0.7]); }
  clumps.sort((p, q) => p[1] - q[1] || p[0] - q[0]);
  for (const [x, y, ax, ay] of clumps) img.ellipse(x, y, ax, ay, (px, py, u, v) => {
    const l = u * LIGHT[0] + v * LIGHT[1], edge = u * u + v * v > 0.62;
    let t = b + (l > 0.45 ? 2 : l > 0.05 ? 1 : l < -0.5 ? -1 : 0) - (v > 0.55 ? 1 : 0);
    if (edge && l < 0) t -= 1; if (o.lift) t += o.lift((px - cx) / rx, (py - cy) / ry);
    return idx(R, t);
  });
}
// a jagged lower edge of a leaf mass: hanging tips
function tips(img, x0, x1, yb, seed, R = FOL, b = 1) { for (let x = x0; x < x1; x++) { const h = Math.floor(hash(Math.floor(x / 3), 3, seed) * 6); for (let j = 0; j < h; j++) img.px(x, yb + j, idx(R, b - (j > h - 2 ? 1 : 0))); } }
// a stone with a flat-faced, chipped silhouette (a hull), lit from the upper right; moss over its top
function boulder(img, x0, y0, w, h, seed, o = {}) {
  const r = rng(seed), pts = [], n = 9, R = o.R || ST, b = o.b ?? 3;
  for (let i = 0; i < n; i++) { const a = Math.PI + (i / (n - 1)) * Math.PI, k = 0.82 + r() * 0.18; pts.push([x0 + w / 2 + Math.cos(a) * (w / 2) * k, y0 + h * 0.55 + Math.sin(a) * h * 0.55 * k]); }
  pts.push([x0 + w, y0 + h], [x0, y0 + h]);
  const m = new Img(img.w, img.h); m.poly(pts, 1);
  const A = (x, y) => m.get(x, y);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!A(x, y)) continue;
    const u = (x - x0) / w, v = (y - y0) / h, face = Math.floor((u * 3 + hash(Math.floor(u * 3), 1, seed) * 0.6)); let t = b + (face >= 2 ? 1 : face === 0 ? -1 : 0) - (v > 0.7 ? 1 : 0);
    if (!A(x, y - 1)) t += 2; else if (!A(x + 1, y)) t += 1; else if (!A(x - 1, y)) t -= 1;
    if (hash(Math.floor(x / 4), Math.floor(y / 3), seed + 5) > 0.9 && v > 0.2) t -= 1;   // a pitted cluster
    let c = idx(R, t);
    if (o.moss !== false && (!A(x, y - 1) || !A(x, y - 2) || (!A(x, y - 3) && hash(x >> 1, 0, seed) > 0.4)) && u > 0.12) c = idx(MO, !A(x, y - 1) ? 5 : 3);
    img.px(x, y, c); }
}
// a log seen side-on, lying along x: bark top lit, a dark underside; ends cut (rings) or broken
function logSide(img, x0, x1, yt, d, o = {}) {
  for (let x = x0; x < x1; x++) for (let j = 0; j < d; j++) { const v = (j + 0.5) / d; let t = 3 + (v < 0.18 ? 1 : v < 0.45 ? 0 : v < 0.8 ? -1 : -2);
    if (hash(Math.floor(x / 5), j >> 1, 31) < 0.18 && v > 0.15 && v < 0.85) t -= 1;   // bark plates
    let c = idx(BK, t); if (j === 0 && o.moss && hash(x >> 2, 1, 8) > 0.35) c = idx(MO, 4); img.px(x, yt + j, c); }
}
function logEnd(img, cx, cy, r, o = {}) { img.ellipse(cx, cy, r * 0.7, r, (x, y, u, v) => { const d = Math.hypot(u, v); return d > 0.82 ? idx(BK, 1 + (u > 0 ? 1 : 0)) : idx(RT, (Math.floor(d * 4) % 2 ? 4 : 5) - (u < -0.3 ? 1 : 0)); }); }
const outline = (img, c = OL) => img.outline(c);

// ================================================================ the tileset: frames the composer needs
function fill() {
  // earth under the grass: clods and stones in a torus, roots wandering through
  const W = 64, H = 64, img = new Img(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const n = fbm(x / 16, y / 16, 7, 3), n2 = fbm((x + 64) / 16, y / 16, 7, 3), k = lerp(n, n2, x / W); img.px(x, y, idx(EA, k > 0.62 ? 3 : k > 0.42 ? 2 : 1)); }
  // stones: small boulders bedded in the earth, wrapped
  const r = rng(77);
  for (let i = 0; i < 7; i++) { const sx = Math.floor(r() * W), sy = Math.floor(r() * H), w = 5 + Math.floor(r() * 6), h = 4 + Math.floor(r() * 3);
    for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const u = (k + 0.5) / w * 2 - 1, v = (j + 0.5) / h * 2 - 1; if (u * u + v * v > 1) continue; const t = 2 + (v < -0.4 ? 1 : 0) + (u > 0.4 ? 1 : 0) - (v > 0.5 ? 1 : 0); img.px(mod(sx + k, W), mod(sy + j, H), idx(ST, t)); }
    for (let k = 1; k < w - 1; k++) img.px(mod(sx + k, W), mod(sy + h, H), EA[0]); }
  // roots: two wandering lines across the tile, wrapped, two pixels thick, lit on top
  for (const [y0, s] of [[14, 3], [44, 9]]) { let y = y0; for (let x = 0; x < W; x++) { y += Math.round((hash(x >> 2, s, 4) - 0.5) * 1.2); y = clamp(y, y0 - 5, y0 + 5); if (x === W - 1) y = y0; img.px(x, mod(y, H), RT[2]); img.px(x, mod(y + 1, H), RT[1]); } }
  return img;
}
function caveFill() {
  const W = 64, H = 64, img = new Img(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const n = lerp(fbm(x / 12, y / 12, 21, 3), fbm((x + 64) / 12, y / 12, 21, 3), x / W); img.px(x, y, idx(EA, n > 0.6 ? 2 : n > 0.4 ? 1 : 0)); }
  const r = rng(5); for (let i = 0; i < 9; i++) { const sx = Math.floor(r() * W), sy = Math.floor(r() * H), w = 6 + Math.floor(r() * 8), h = 4 + Math.floor(r() * 4); for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const u = (k + 0.5) / w * 2 - 1, v = (j + 0.5) / h * 2 - 1; if (u * u + v * v > 1) continue; img.px(mod(sx + k, W), mod(sy + j, H), idx(ST, 1 + (v < -0.3 ? 1 : 0) + (u > 0.5 ? 1 : 0))); } }
  return img;
}
function caveBack() {
  // the cave's far wall: packed earth and root curtains, two steps under the floor
  const W = 128, H = 128, img = new Img(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const n = lerp(fbm(x / 20, y / 20, 33, 3), fbm((x + 128) / 20, y / 20, 33, 3), x / W); img.px(x, y, idx(EA, n > 0.58 ? 1 : 0)); }
  for (let i = 0; i < 8; i++) { const x = Math.floor(hash(i, 0, 3) * W), len = 30 + Math.floor(hash(i, 1, 3) * 60), y0 = Math.floor(hash(i, 2, 3) * H); let xx = x; for (let j = 0; j < len; j++) { xx += hash(i, j >> 2, 9) > 0.8 ? 1 : hash(i, j >> 2, 9) < 0.2 ? -1 : 0; img.px(mod(xx, W), mod(y0 + j, H), RT[1]); if (j % 9 === 0) img.px(mod(xx + 1, W), mod(y0 + j, H), RT[1]); } }
  return img;
}
function edges(cave) {
  const eN = new Img(16, 16), eS = new Img(16, 16), eW = new Img(16, 16), eE = new Img(16, 16);
  if (!cave) {
    // the grass lip: a lit blade edge, a body of turf, its roots tucking into the earth, ragged
    for (let x = 0; x < 16; x++) { const d = 4 + Math.floor(hash(x >> 1, 0, 3) * 3); for (let y = 0; y < d; y++) eN.px(x, y, y === 0 ? GR[5] : y === 1 ? GR[4] : y < d - 1 ? GR[3] : GR[2]); eN.px(x, d, EA[4]); if (hash(x, 1, 3) > 0.5) eN.px(x, d + 1, EA[3]); }
    for (const x of [2, 3, 9, 13]) eN.px(x, 0, GR[5]);
  } else for (let x = 0; x < 16; x++) { const d = 3 + (hash(x >> 2, 0, 5) > 0.5 ? 1 : 0); for (let y = 0; y < d; y++) eN.px(x, y, y === 0 ? ST[4] : y === 1 ? ST[3] : ST[2]); eN.px(x, d, EA[3]); }
  // underside: the earth darkens, root tips hang
  for (let x = 0; x < 16; x++) { eS.px(x, 15, EA[0]); eS.px(x, 14, EA[1]); }
  for (const [x, h] of [[3, 3], [4, 2], [10, 4], [11, 2]]) for (let j = 0; j < h; j++) eS.px(x, 13 - j + h, RT[1]);
  for (let y = 0; y < 16; y++) { eW.px(0, y, EA[0]); eW.px(1, y, EA[1]); eE.px(15, y, EA[4]); eE.px(14, y, EA[3]); }
  const cNW = new Img(16, 16), cNE = new Img(16, 16), cSW = new Img(16, 16), cSE = new Img(16, 16);
  for (let y = 0; y < 6; y++) for (let x = 0; x < 3; x++) { const c = eN.get(x, y); if (c >>> 24) cNW.px(x, y, x === 0 ? (y < 2 ? GR[3] : GR[2]) : c); const c2 = eN.get(15 - x, y); if (c2 >>> 24) cNE.px(15 - x, y, c2); }
  cNE.px(15, 0, cave ? ST[5] : GR[5]);
  for (let x = 0; x < 3; x++) { cSW.px(x, 15, EA[0]); cSE.px(15 - x, 15, EA[0]); }
  return { eN, eS, eW, eE, cNW, cNE, cSW, cSE };
}
// a bough: a branch you stand on, its top lit by the moon; the ends taper into twigs and a leaf tuft
function boughs() {
  const mk = (l, r) => { const img = new Img(16, 16);
    for (let x = 0; x < 16; x++) { const th = l && x < 6 ? 3 + Math.floor(x / 2) : r && x > 9 ? 3 + Math.floor((15 - x) / 2) : 6; const sag = 0;
      for (let j = 0; j < th; j++) { const v = j / th; img.px(x, j + sag, j === 0 ? (x % 5 === 2 ? BK[5] : BK[4]) : v < 0.4 ? BK[3] : v < 0.75 ? BK[2] : BK[1]); } }
    if (l) { leavesTuft(img, 1, 7, 7); } if (r) leavesTuft(img, 13, 7, 11);
    if (!l && !r) { img.px(7, 6, BK[1]); img.px(8, 7, BK[1]); img.px(8, 8, BK[0]); }   // a snapped twig stub
    return img; };
  return { pl: mk(true, false), pm: mk(false, false), pr: mk(false, true), p1: mk(true, true) };
}
function leavesTuft(img, cx, cy, seed) { leaves(img, cx, cy, 4, 3, seed, { n: 4, size: 2.5, b: 2 }); }
// slopes: the earth's own fill, the grass lip following the 45-degree line
function slopes(fillImg) {
  const mk = (rise) => { const img = new Img(16, 16);
    for (let x = 0; x < 16; x++) { const top = rise ? 15 - x : x; for (let y = top; y < 16; y++) { const d = y - top; img.px(x, y, d === 0 ? GR[5] : d === 1 ? GR[4] : d < 4 ? GR[3] : d < 5 ? GR[2] : d === 5 ? EA[4] : fillImg.get(x, y)); } }
    return img; };
  return { up: mk(true), dn: mk(false) };
}
// door frames: the way on between two trunks, a bough arched over the path. 48 x 160, foot at (0, 160) on the west.
function doorFrame(east, cave) {
  const W = 48, H = 160, img = new Img(W, H), X = (x) => (east ? W - 1 - x : x);
  const tmp = new Img(W, H);
  if (!cave) {
    trunk(tmp, 9, 0, H, 16, { wb: 26, seed: east ? 3 : 4 });
    // the arching bough over the opening and its leaves
    for (let x = 12; x < 46; x++) { const y = Math.round(78 - Math.sin(((x - 12) / 34) * Math.PI * 0.5) * 14 + (x > 38 ? (x - 38) * 0.8 : 0)); for (let j = 0; j < 5 - Math.floor((x - 12) / 12); j++) tmp.px(x, y + j, j === 0 ? BK[4] : idx(BK, 3 - j)); }
    leaves(tmp, 36, 60, 13, 9, east ? 11 : 12, { b: 1 }); leaves(tmp, 20, 30, 12, 16, east ? 13 : 14, { b: 1 });
  } else {
    // a timber frame shoring the passage: a post and a lintel
    for (let y = 70; y < H; y++) for (let x = 14; x < 22; x++) tmp.px(x, y, idx(WD, 2 + cylTone((x - 14 + 0.5) / 8)));
    for (let y = 62; y < 70; y++) for (let x = 0; x < 30; x++) tmp.px(x, y, idx(WD, y === 62 ? 4 : y < 66 ? 3 : 2));
  }
  outline(tmp);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = tmp.get(x, y); if (c >>> 24) img.px(X(x), y, c); }
  return img;
}

// ================================================================ the pictures the rooms stand (feats)
// Each returns [img, ox, oy]: the anchor is where the recipe puts it (see src/woods.js kit).
const F = {};
// great trees: the foot with its root flare (48 x 40), the trunk in 32 px rounds, the crown (hangs from y 0)
for (let v = 0; v < 3; v++) F['tkB' + v] = () => { const img = new Img(72, 44);
  trunk(img, 36, 0, 40, 30, { wb: 44, seed: 10 + v });
  // roots running out over the ground on both sides
  for (const s of [-1, 1]) for (let k = 0; k < 2; k++) { const len = 14 + k * 6 + v * 2; for (let i = 0; i < len; i++) { const x = 36 + s * (16 + i), y = 30 + Math.round(i * 0.42) + k * 3; for (let j = 0; j < 4 - Math.floor(i / 7); j++) img.px(x, y + j, j === 0 ? (s > 0 ? BK[4] : BK[3]) : BK[2 - (j > 1 ? 1 : 0)]); } }
  knot(img, 30 + v * 3, 16 + v * 4); outline(img); return [img, 36, 42]; };
for (let v = 0; v < 3; v++) F['tkM' + v] = () => { const img = new Img(44, 32); trunk(img, 22, 0, 32, 30, { seed: 20 + v });
  if (v === 1) knot(img, 18, 12); if (v === 2) { for (let j = 0; j < 7; j++) for (let i = 0; i < 9 - j; i++) img.px(36 + i, 10 + j, idx(BK, j ? 2 : 4)); }   // a sawn-off limb stub
  for (let y = 0; y < 32; y++) { img.px(6, y, OL); img.px(37, y, OL); } return [img, 22, 32]; };
for (let v = 0; v < 3; v++) F['crown' + v] = () => { const img = new Img(220, 120);
  leaves(img, 110, 30, 100, 34, 40 + v, { b: 1 }); leaves(img, 70 + v * 20, 58, 50, 24, 50 + v, { b: 1 }); leaves(img, 150 - v * 10, 64, 48, 22, 60 + v, { b: 1 });
  tips(img, 30, 190, 80, 70 + v); return [img, 110, 0]; };
// saplings and young trees, further back and darker: a slender trunk, a few leaf clumps
for (let v = 0; v < 3; v++) F['sap' + v] = () => { const h = 150 + v * 20, img = new Img(70, h);
  trunk(img, 35, 30, h, 8, { wb: 11, seed: 30 + v, b: 1 });
  for (const [dx, dy, s] of [[-14, 34, 1], [12, 50, 2], [-8, 74, 3]]) { const x0 = 35, y0 = dy + 12; for (let i = 0; i < Math.abs(dx); i++) img.px(x0 + Math.sign(dx) * i, y0 - Math.round(i * 0.6), BK[2]); leaves(img, 35 + dx, dy, 13, 9, 80 + v * 7 + s, { b: 0, n: 7 }); }
  leaves(img, 35, 22, 20, 18, 90 + v, { b: 0 }); outline(img, LF[0]); return [img, 35, h]; };
// the canopy along the top of a room (hangs from y 0): wide, deep masses, their bellies ragged
for (let v = 0; v < 4; v++) F['cn' + v] = () => { const img = new Img(170, 96);
  leaves(img, 85, 26, 84, 30, 100 + v, { b: 0 }); leaves(img, 50 + v * 15, 52, 40, 20, 110 + v, { b: 1 }); leaves(img, 120 - v * 8, 50, 38, 22, 120 + v, { b: 0 });
  tips(img, 12, 160, 66, 130 + v, FOL, 0); return [img, 85, 0]; };
// what the lookout sees under it: the crowns' tops, lit
for (let v = 0; v < 3; v++) F['cnb' + v] = () => { const img = new Img(60, 40); leaves(img, 30, 26, 32, 18, 140 + v, { b: 2 }); return [img, 30, 40]; };
// a shaft of moonlight down through a gap in the canopy: a dithered veil of the moon's colour (transparency only)
for (let v = 0; v < 2; v++) F['shaft' + v] = () => { const h = 260 + v * 60, w = 90, img = new Img(w + h * 0.35 + 10, h);
  for (let y = 0; y < h; y++) { const x0 = Math.round(h * 0.35 - y * 0.35), ww = 18 + v * 10 + y * 0.12, fade = y / h; for (let x = 0; x < ww; x++) { const u = x / ww, dense = (1 - fade) * (u < 0.2 || u > 0.8 ? 0.5 : 1); const b = ((x * 2 + y * 3) % 4); if ((dense > 0.6 && (x + y) % 2 === 0) || (dense > 0.25 && b === 0 && y % 2 === 0)) img.px(x0 + x, y, (CL[4] & 0xffffff) | 0x46000000); } }
  return [img, Math.round(h * 0.35) + 10, 0]; };

// boulders: rk<w>x<h>, w columns by h rows, foot on its own bottom-left corner
for (let w = 2; w <= 4; w++) for (let h = 1; h <= 6; h++) F[`rk${w}x${h}`] = () => { const img = new Img(w * 16 + 4, h * 16 + 2); boulder(img, 1, 0, w * 16 + 2, h * 16 + 2, w * 10 + h); outline(img, ST[0]); return [img, 2, h * 16 + 1]; };
// fallen trunks: lg (two rows, lying on the ground) and lp (one row, laid across a gap): L / M0..2 / R pieces
const LOGP = (d, end, mid) => { const img = new Img(18, d + 2); logSide(img, end === 'R' ? 0 : 1, end === 'L' ? 18 : 17, 1, d, { moss: true });
  if (end === 'L') logEnd(img, 4, 1 + d / 2, d / 2); if (end === 'R') { for (let j = 0; j < d; j++) for (let i = 0; i < 4 - (j % 3); i++) img.px(14 + i, 1 + j, RT[4 - (i > 1 ? 1 : 0)]); }
  if (mid === 1) knot(img, 8, 1 + Math.floor(d / 2)); if (mid === 2) for (let i = 0; i < 6; i++) img.px(6 + i, 1 + Math.floor(d * 0.3), BK[1]);
  outline(img); return img; };
F.lgL = () => [LOGP(30, 'L'), 1, 32]; F.lgR = () => [LOGP(30, 'R'), 1, 32];
for (let m = 0; m < 3; m++) { F['lgM' + m] = () => [LOGP(30, null, m), 1, 32]; F['lpM' + m] = () => [LOGP(18, null, m), 1, 17]; }
F.lpL = () => [LOGP(18, 'L'), 1, 17]; F.lpR = () => [LOGP(18, 'R'), 1, 17];
// bridge planks (16 wide, the deck on the top row of the tile): rope-tied boards, a gap between some
const plank = (v, eave) => { const img = new Img(16, 16);
  if (eave) { for (let x = 0; x < 16; x++) for (let j = 0; j < 7; j++) img.px(x, j, j === 0 ? WD[4] : j < 3 ? WD[3] : (x + v * 5) % 6 === 0 ? WD[0] : j < 6 ? WD[2] : WD[1]); for (let x = 0; x < 16; x += 4) img.px(x + (v & 1), 6, WD[0]); return img; }
  for (let x = 0; x < 16; x++) { if (x === 7 + v || (v === 2 && x === 2)) continue; for (let j = 0; j < 5; j++) img.px(x, j, j === 0 ? WD[4] : j === 4 ? WD[1] : WD[3 - (j > 2 ? 1 : 0)]); }
  for (let j = 5; j < 9; j++) { img.px(3, j, WD[1]); img.px(12, j, WD[1]); }   // the stringer ropes' lashings under the deck
  for (let x = 0; x < 16; x++) img.px(x, 5, x % 3 === 0 ? RT[3] : RT[2]);
  return img; };
for (let v = 0; v < 3; v++) { F['pk' + v] = () => { const i = plank(v); outline(i); return [i, 0, 16]; }; F['eave' + v] = () => [plank(v, true), 0, 16]; }
// the broken ends of the bridge: boards hanging off their ropes
F.pkbrR = () => { const img = new Img(26, 60); for (let k = 0; k < 3; k++) { const x = 3 + k * 7, len = 18 + k * 12; for (let j = 0; j < len; j++) img.px(x, j, RT[2]); for (let j = 0; j < 14; j++) for (let i = 0; i < 5; i++) img.px(x - 2 + i, len + j - 2, j === 0 ? WD[4] : i === 4 ? WD[3] : i === 0 ? WD[1] : WD[2]); } outline(img); return [img, 0, 16]; };
F.pkbrL = () => { const [img] = F.pkbrR(); return [img.flipX(), 26, 16]; };
// the rope handrail
for (let v = 0; v < 2; v++) F['rope' + v] = () => { const img = new Img(16, v ? 34 : 3); for (let x = 0; x < 16; x++) { img.px(x, 0, RT[3]); img.px(x, 1, RT[1]); } if (v) for (let j = 2; j < 34; j++) img.px(8, j, j % 4 === 0 ? RT[3] : RT[2]); return [img, 0, 0]; };
// a bridge post, driven into the bank
F.post = () => { const img = new Img(12, 64); for (let y = 2; y < 64; y++) for (let x = 2; x < 10; x++) img.px(x, y, idx(WD, 2 + cylTone((x - 2 + 0.5) / 8))); for (let x = 2; x < 10; x++) img.px(x, 1, WD[4]); for (const y of [8, 14]) for (let x = 1; x < 11; x++) img.px(x, y, RT[3]); outline(img); return [img, 6, 64]; };

// ---------------------------------------------------------------- the road and its stones
F.waystone = () => { const img = new Img(26, 52); boulder(img, 1, 6, 24, 46, 7, { moss: true, b: 3 });
  // a carved road-mark: the Long Road's two-barred cross, worn
  for (let y = 16; y < 36; y++) img.px(12, y, ST[1]); for (const y of [20, 26]) for (let x = 7; x < 18; x++) img.px(x, y, ST[1]); for (let y = 17; y < 35; y++) img.px(13, y, ST[5]);
  outline(img, ST[0]); return [img, 13, 52]; };
F.milestone = () => { const img = new Img(22, 40); boulder(img, 1, 2, 20, 38, 17, { b: 3 }); for (const [y, n] of [[12, 3], [20, 2]]) for (let k = 0; k < n; k++) for (let j = 0; j < 5; j++) img.px(6 + k * 4, y + j, ST[1]); outline(img, ST[0]); return [img, 11, 40]; };
for (let v = 0; v < 2; v++) F['standing' + v] = () => { const h = 70 + v * 14, img = new Img(30, h); boulder(img, 2, 0, 26 - v * 4, h, 300 + v, { b: 2 });
  for (let k = 0; k < 4; k++) { const y = 16 + k * 12; for (let i = 0; i < 6; i++) img.px(10 + i, y + (i % 2), ST[1]); }   // ring-marks
  outline(img, ST[0]); return [img, 15, h]; };
// the gibbet at the road's edge: a tall post, an arm, a cage high over the road with what is left in it
F.gibbet = () => { const img = new Img(60, 180);
  for (let y = 10; y < 180; y++) for (let x = 6; x < 14; x++) img.px(x, y, idx(WD, 1 + cylTone((x - 6 + 0.5) / 8)));
  for (let x = 6; x < 50; x++) for (let j = 0; j < 6; j++) img.px(x, 10 + j, j === 0 ? WD[3] : WD[2 - (j > 3 ? 1 : 0)]);
  for (let k = 0; k < 18; k++) { const x = 14 + k, y = 16 + k; img.px(x, y, WD[2]); img.px(x, y + 1, WD[1]); }   // the brace
  for (let y = 16; y < 34; y += 3) { img.px(42, y, IR[3]); img.px(42, y + 1, IR[2]); }                       // chain
  for (let y = 34; y < 74; y++) { const k = (y - 34) / 40, hw = 9 * Math.sin(Math.min(1, k * 2 + 0.3) * Math.PI * 0.5) * (k > 0.85 ? 1 - (k - 0.85) * 3 : 1); for (let x = -Math.round(hw); x <= Math.round(hw); x++) if (Math.abs(x) % 4 === 0 || y === 34 || y === 54 || y === 73) img.px(42 + x, y, IR[x > 0 ? 3 : 2]); }
  for (const [x, y, c] of [[40, 44, Z.bone[2]], [41, 44, Z.bone[3]], [43, 44, Z.bone[2]], [40, 45, Z.bone[1]], [42, 45, Z.bone[0]], [41, 46, Z.bone[2]], [42, 46, Z.bone[2]], [41, 50, Z.rag[2]], [42, 50, Z.rag[3]], [43, 51, Z.rag[2]], [40, 52, Z.rag[1]], [41, 52, Z.rag[2]], [42, 53, Z.rag[2]], [43, 54, Z.rag[3]], [41, 56, Z.bone[2]], [43, 58, Z.bone[3]], [41, 64, Z.bone[2]], [43, 66, Z.bone[2]]]) img.px(x, y, c);
  outline(img); return [img, 10, 180]; };
// the gallows on the grove's edge, Hangman's Cross: two posts and a beam, a cut rope high up
F.gallows = () => { const img = new Img(96, 190);
  for (const x0 of [8, 78]) for (let y = 12; y < 190; y++) for (let x = x0; x < x0 + 10; x++) img.px(x, y, idx(WD, 1 + cylTone((x - x0 + 0.5) / 10)));
  for (let x = 2; x < 94; x++) for (let j = 0; j < 8; j++) img.px(x, 6 + j, j === 0 ? WD[3] : WD[2 - (j > 5 ? 1 : 0)]);
  for (const [a, b] of [[18, 1], [77, -1]]) for (let k = 0; k < 20; k++) { img.px(a + b * k, 14 + k, WD[2]); img.px(a + b * k, 15 + k, WD[1]); }
  for (let y = 14; y < 58; y++) img.px(48 + ((y >> 3) & 1), y, RT[3]); for (let j = 0; j < 4; j++) img.px(47 + j, 58 + (j & 1), RT[2]);   // the rope, its end frayed
  outline(img); return [img, 48, 190]; };

// ---------------------------------------------------------------- the camp
F.tent = () => { const img = new Img(76, 50);
  img.poly([[4, 50], [38, 4], [72, 50]], (x, y) => { const u = (x - (38 - (y - 4) * 0.74)) / ((y - 4) * 1.48 + 1); return idx(Z.ragB, u > 0.55 ? 3 : u > 0.25 ? 2 : 1) ; });
  img.poly([[28, 50], [38, 22], [48, 50]], () => Z.dirt[0]);   // the flap open on the dark
  for (let k = 0; k < 46; k++) { img.px(38 - Math.round(k * 0.74), 4 + k, Z.ragB[0]); }
  for (let y = 0; y < 8; y++) img.px(38, y, WD[3]); outline(img); return [img, 38, 50]; };
F.fire = () => { const img = new Img(40, 18); for (let k = 0; k < 5; k++) { const x = 6 + k * 6; for (let j = 0; j < 5; j++) img.px(x + j, 13 + (j >> 1) - (k & 1), idx(WD, 2 + (j < 2 ? 1 : 0))); }
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI; img.ellipse(20 + Math.cos(a) * 16, 15, 3, 2.4, idx(ST, 3 + (Math.cos(a) > 0 ? 1 : 0))); }
  outline(img); return { img, ox: 20, oy: 18, light: [0, -10], flame: true }; };
F.stump = () => { const img = new Img(40, 30); trunk(img, 20, 6, 30, 26, { wb: 34, seed: 9 }); img.ellipse(20, 6, 13, 4, (x, y, u, v) => idx(RT, Math.hypot(u, v) > 0.85 ? 2 : (Math.floor(Math.hypot(u, v) * 5) % 2 ? 4 : 5)));
  for (let i = 0; i < 4; i++) img.px(26 + i, 4 - i, IR[4]);   // the axe still in it
  for (let y = 0; y < 6; y++) img.px(30 + y, 1 + y, WD[3]); outline(img); return [img, 20, 30]; };
F.sawbuck = () => { const img = new Img(48, 34); for (const x0 of [8, 34]) for (let k = 0; k < 26; k++) { img.px(x0 - 7 + Math.round(k * 0.55), 33 - k, WD[3]); img.px(x0 + 7 - Math.round(k * 0.55), 33 - k, WD[2]); }
  logSide(img, 0, 48, 6, 10); logEnd(img, 3, 11, 5); outline(img); return [img, 24, 34]; };
F.woodpile = () => { const img = new Img(80, 48); for (let row = 0; row < 3; row++) for (let i = 0; i < 6 - row; i++) logEnd(img, 8 + i * 13 + row * 6, 40 - row * 13, 7);
  for (let y = 0; y < 48; y++) { if (y < 20) continue; img.px(0, y, WD[2]); img.px(79, y, WD[3]); } outline(img); return [img, 0, 48]; };
F.barrels = () => { const img = new Img(32, 32); for (const [x, y] of [[1, 6], [16, 6]]) for (let j = 0; j < 26; j++) for (let i = 0; i < 15; i++) { const u = (i + 0.5) / 15; img.px(x + i, y + j, j === 3 || j === 21 ? IR[2 + (u > 0.6 ? 1 : 0)] : idx(WD, 2 + cylTone(u))); }
  for (let i = 0; i < 15; i++) img.px(1 + i, 6, WD[4]); outline(img); return [img, 0, 32]; };
F.rack = () => { const img = new Img(44, 60); for (const x of [4, 38]) for (let y = 4; y < 60; y++) { img.px(x, y, WD[2]); img.px(x + 1, y, WD[3]); } for (let x = 2; x < 42; x++) img.px(x, 6, WD[3]);
  // pelts stretched to dry: two hides on the frame
  for (const [cx, R] of [[14, FB.wolf], [30, FB.boar]]) img.poly([[cx - 6, 8], [cx + 6, 8], [cx + 8, 20], [cx + 5, 40], [cx, 44], [cx - 5, 40], [cx - 8, 20]], (x, y) => idx(R, 2 + (x > cx + 2 ? 1 : x < cx - 3 ? -1 : 0)));
  outline(img); return [img, 22, 60]; };
F.lantern = () => { const img = new Img(16, 82); for (let y = 10; y < 82; y++) { img.px(7, y, WD[2]); img.px(8, y, WD[3]); } for (let x = 4; x < 13; x++) img.px(x, 10, WD[3]);
  for (let y = 0; y < 10; y++) for (let x = 4; x < 12; x++) img.px(x, y, x === 4 || x === 11 || y === 0 || y === 9 ? IR[3] : E.flame[y < 5 ? 3 : 2]);
  outline(img); return { img, ox: 8, oy: 82, light: [0, -77] }; };

// ---------------------------------------------------------------- the hunter's hut and his lookout
F.hut = () => { const W = 128, H = 82, img = new Img(W, H);
  // log walls, the door, a shuttered window; the roof edge is the 'eave' planks he can stand on (src/woods.js)
  for (let row = 0; row < 7; row++) logSide(img, 6, W - 6, 26 + row * 8, 8);
  for (const x of [6, W - 10]) for (let y = 22; y < H; y++) for (let i = 0; i < 4; i++) img.px(x + i, y, idx(BK, 2 + (i > 1 ? 1 : 0)));
  for (let y = 44; y < H; y++) for (let x = 54; x < 74; x++) img.px(x, y, x === 54 || x === 73 ? WD[1] : (x - 54) % 5 === 0 ? WD[1] : WD[2]);   // the door
  for (let y = 38; y < 52; y++) for (let x = 90; x < 106; x++) img.px(x, y, (y === 38 || x === 90 || x === 105) ? WD[3] : E.flame[y < 44 ? 3 : 2]);   // lamplight at the window
  for (let x = 97; x < 99; x++) for (let y = 38; y < 52; y++) img.px(x, y, WD[2]);
  // the roof under the eave: shingles in rows
  for (let y = 0; y < 22; y++) for (let x = 2 + Math.floor(y * 0.3); x < W - 2 - Math.floor(y * 0.3); x++) img.px(x, y + 4, ((x + (y >> 2) * 3) % 6 === 0 || y % 4 === 3) ? WD[1] : idx(WD, 3 - (y > 14 ? 1 : 0)));
  // antlers over the door
  for (const s of [-1, 1]) for (let k = 0; k < 9; k++) { img.px(64 + s * (2 + k), 34 - Math.round(k * 0.5), Z.bone[2]); if (k === 4) for (let j = 0; j < 3; j++) img.px(64 + s * (6), 31 - j, Z.bone[3]); }
  outline(img); return { img, ox: W >> 1, oy: H, light: [34, -37] }; };
F.lookout = () => { const img = new Img(96, 72);
  // the platform's rail and a lean-to roof of bark over the hunter's seat
  for (const x of [4, 90]) for (let y = 0; y < 72; y++) { img.px(x, y, WD[2]); img.px(x + 1, y, WD[3]); }
  for (let x = 2; x < 94; x++) { img.px(x, 46, WD[3]); img.px(x, 47, WD[1]); }
  for (let y = 0; y < 14; y++) for (let x = 2 + y; x < 94 - y; x++) img.px(x, y + 2, y === 0 ? BK[4] : idx(BK, 3 - (y > 8 ? 1 : 0)));
  for (let y = 54; y < 72; y++) for (let x = 60; x < 70; x++) img.px(x, y, idx(WD, 2 + (x > 66 ? 1 : 0)));   // a stool
  outline(img); return [img, 48, 72]; };
// willow on the islet: a dead weeping willow, its strands down to the water
F.willow = () => { const img = new Img(120, 150); trunk(img, 60, 40, 150, 14, { wb: 24, seed: 41, lean: (v) => (1 - v) * 8 });
  for (let k = 0; k < 14; k++) { const x0 = 18 + k * 6.5, top = 30 + Math.abs(k - 7) * 3, len = 50 + Math.floor(hash(k, 0, 41) * 40); for (let j = 0; j < len; j++) img.px(Math.round(x0 + Math.sin(j / 12) * 2), top + j, idx(MO, j < 6 ? 4 : 3 - (j > len - 10 ? 1 : 0))); }
  leaves(img, 64, 30, 44, 16, 42, { R: [MO[1], MO[2], MO[3], MO[4], MO[5], MO[6]], b: 1 });
  outline(img, LF[0]); return [img, 60, 150]; };
// tangled roots shouldering out of the hollow's wall
F.roots = () => { const img = new Img(70, 60); for (let k = 0; k < 7; k++) { let x = 6 + k * 9, y = 0; for (let j = 0; j < 60; j++) { x += hash(k, j >> 3, 2) > 0.6 ? 1 : hash(k, j >> 3, 2) < 0.3 ? -1 : 0; for (let i = 0; i < 4 - (j >> 4); i++) img.px(x + i, y + j, idx(RT, 2 + (i === 0 ? 1 : 0))); } } outline(img); return [img, 35, 60]; };
F.rootcurtain = () => { const img = new Img(50, 70); for (let k = 0; k < 10; k++) { const x = 3 + k * 5, len = 30 + Math.floor(hash(k, 4, 6) * 40); for (let j = 0; j < len; j++) img.px(x + (j >> 4 & 1), j, idx(RT, 2 - (j > len - 6 ? 1 : 0))); } return [img, 25, 0]; };
F.cave = () => { const img = new Img(48, 80);
  // the mouth of the passage under the ravine wall: shoring timbers over the dark
  for (let y = 8; y < 80; y++) for (let x = 36; x < 44; x++) img.px(x, y, idx(WD, 1 + cylTone((x - 36 + 0.5) / 8)));
  for (let y = 0; y < 8; y++) for (let x = 0; x < 48; x++) img.px(x, y, y === 0 ? WD[3] : WD[2 - (y > 5 ? 1 : 0)]);
  outline(img); return [img, 0, 80]; };
// the ferry: its post on the bank, the old raft sunk to the gunwales mid-ford
F.ferrypost = () => { const img = new Img(20, 90); for (let y = 10; y < 90; y++) for (let x = 6; x < 14; x++) img.px(x, y, idx(WD, 1 + cylTone((x - 6 + 0.5) / 8)));
  for (let k = 0; k < 4; k++) for (let x = 3; x < 17; x++) img.px(x, 18 + k * 3, RT[3 - (k & 1)]); for (let x = 4; x < 16; x++) img.px(x, 9, WD[4]); outline(img); return [img, 10, 90]; };
F.raft = () => { const img = new Img(90, 16); for (let k = 0; k < 9; k++) logSide(img, 2 + k * 10, 11 + k * 10, 4 + (k % 2), 8); for (let x = 2; x < 88; x++) img.px(x, 8, RT[2]); outline(img); return [img, 45, 12]; };
// a broken cart on the road out: a wheel off, the bed tipped
F.cart = () => { const img = new Img(96, 48);
  for (let k = 0; k < 64; k++) for (let j = 0; j < 8; j++) img.px(20 + k, 16 + Math.round(k * 0.18) + j, j === 0 ? WD[4] : idx(WD, 3 - (j > 4 ? 1 : 0)));
  img.ellipse(30, 36, 11, 11, (x, y, u, v) => { const d = Math.hypot(u, v); return d > 0.8 ? WD[u > 0 ? 3 : 2] : d < 0.22 ? WD[1] : (Math.abs(u) < 0.12 || Math.abs(v) < 0.12) ? WD[2] : 0; });
  img.ellipse(80, 44, 11, 4, (x, y, u, v) => (Math.hypot(u, v) > 0.7 ? WD[2] : 0));   // the other wheel, flat in the grass
  for (let k = 0; k < 20; k++) img.px(84 + k * 0.5, 28 + k, WD[2]); outline(img); return [img, 48, 48]; };
F.bones = () => { const img = new Img(40, 14); for (const [x, y, n] of [[4, 10, 10], [16, 12, 12], [26, 9, 8]]) for (let i = 0; i < n; i++) { img.px(x + i, y, Z.bone[3]); img.px(x + i, y + 1, Z.bone[1]); }
  img.ellipse(12, 6, 5, 4, (x, y, u, v) => (u < -0.2 && v > -0.2 && v < 0.3 && Math.abs(u + 0.5) < 0.2 ? Z.bone[0] : idx(Z.bone, 2 + (u > 0.3 ? 1 : 0)))); outline(img); return [img, 20, 14]; };
// the shrine of the Four Watches: a bell-cote of grey stone on its plinth, the bell green and silent
F.shrine = () => { const img = new Img(110, 120);
  for (let y = 40; y < 120; y++) for (let x = 20; x < 90; x++) { const pier = x < 34 || x > 75 || y < 54; if (!pier) continue; const u = x < 34 ? (x - 20) / 14 : x > 75 ? (x - 76) / 14 : 0.5; img.px(x, y, idx(ST, 3 + cylTone(u) * 0.5 + ((y >> 3) % 2 && (x >> 3) % 2 ? -1 : 0))); }
  img.poly([[12, 42], [55, 6], [98, 42]], (x, y) => idx(ST, x > 55 ? 4 : 3)); for (let k = 0; k < 44; k++) { img.px(12 + k, 42 - Math.round(k * 0.82), ST[5]); img.px(55 + k, 6 + Math.round(k * 0.82), ST[2]); }
  // the bell hung in the arch: verdigris bronze, its clapper bound with cloth so it cannot ring
  img.poly([[46, 58], [64, 58], [68, 88], [42, 88]], (x, y) => idx(E.verdigris, x > 58 ? 2 : x > 50 ? 1 : 0)); for (let x = 40; x < 70; x++) img.px(x, 88, E.verdigris[2]);
  for (let y = 54; y < 58; y++) img.px(55, y, IR[3]); for (let y = 86; y < 94; y++) img.px(55, y, IR[2]); for (let x = 52; x < 59; x++) img.px(x, 92, Z.ragB[2]);
  // four watch-marks over the arch, worn: four short bars
  for (let k = 0; k < 4; k++) for (let j = 0; j < 6; j++) img.px(47 + k * 5, 30 + j, ST[1]);
  outline(img, ST[0]); return [img, 55, 120]; };
F.plinth = () => { const img = new Img(160, 16); for (let y = 0; y < 16; y++) for (let x = 0; x < 160; x++) img.px(x, y, y === 0 ? ST[5] : y === 15 ? ST[1] : (x % 32 === 31 || y === 8) ? ST[2] : ST[3]); return [img, 0, 16]; };
F.tomb = () => { const img = new Img(96, 32); for (let y = 0; y < 32; y++) for (let x = 0; x < 96; x++) img.px(x, y, y === 0 ? ST[5] : y < 3 ? ST[4] : y === 31 ? ST[1] : (x % 24 === 23 ? ST[2] : ST[3]));
  // the founder's effigy, worn smooth, on the lid
  img.ellipse(48, 0, 30, 4, (x, y, u, v) => (v < 0 ? idx(ST, 4 + (u > 0.4 ? 1 : 0)) : 0)); outline(img, ST[0]); return [img, 0, 32]; };

// ================================================================ the cave theme's own pictures
const CF = {
  beam: () => { const img = new Img(80, 12); for (let y = 0; y < 12; y++) for (let x = 0; x < 80; x++) img.px(x, y, idx(WD, 2 + (y < 3 ? 1 : y > 9 ? -1 : 0))); outline(img); return [img, 40, 0]; },
};

// ================================================================ assembly
const hex = (c) => '#' + [c & 255, (c >> 8) & 255, (c >> 16) & 255].map((v) => v.toString(16).padStart(2, '0')).join('');
const put = (a, name, img, ox = 0, oy = 0) => { a.items.push({ name, img, ox, oy, meta: {} }); };
function baseSet(a, cave) {
  const fi = cave ? caveFill() : fill(); put(a, 'fill', fi); put(a, 'back', cave ? caveBack() : new Img(16, 16));
  const e = edges(cave); for (const k of ['eN', 'eS', 'eW', 'eE', 'cNW', 'cNE', 'cSW', 'cSE']) put(a, k, e[k]);
  const b = boughs(); for (const k of ['pl', 'pm', 'pr', 'p1']) put(a, k, b[k]);
  const s = slopes(fi); put(a, 'up', s.up); put(a, 'dn', s.dn);
  put(a, 'doorW', doorFrame(false, cave), 16, 160); put(a, 'doorE', doorFrame(true, cave), 32, 160);
}
export function bakeWoods() {
  const out = {};
  for (const [id, cave] of [['woods', false], ['woodsc', true]]) {
    const a = new Atlas(1024); baseSet(a, cave);
    const lights = {};
    for (const [k, f] of Object.entries(F)) { const r = f(), img = Array.isArray(r) ? r[0] : r.img, ox = Array.isArray(r) ? r[1] : r.ox, oy = Array.isArray(r) ? r[2] : r.oy; a.add(k, img, { ox, oy, ...(r.light ? { light: r.light } : {}) }); }
    for (const [k, f] of Object.entries(CF)) { const [img, ox, oy] = f(); a.add(k, img, { ox, oy }); }
    out[id] = { atlas: a, meta: { outdoor: !cave, fog: hex(cave ? EA[0] : E.sky[1]), lit: hex(cave ? E.flame[3] : MN[2]), feats: 0, hangs: 0 } };
  }
  return out;
}

// ================================================================ the night wood behind it all (sky/woods_*.png)
// Layers from far to near; each tiles across (512 wide). The far crowns are cold and pale with the moon behind them;
// each nearer layer is darker and bigger; mist lies between. woods_fore is drawn OVER the room (src/world.js drawFore).
function crownLine(w, h, seed, o) {
  const img = new Img(w, h), r = rng(seed), R = o.R, base = h - (o.ground ?? 20);
  // trunks first, then the crowns over them
  const trees = []; for (let x = -20; x < w + 20; x += o.gap * (0.7 + r() * 0.6)) trees.push([x, o.hMin + r() * o.hVar, o.tw * (0.7 + r() * 0.6)]);
  for (const [x, th, tw] of trees) for (const dx of [-w, 0, w]) { const cx = x + dx; for (let y = base - th; y < h; y++) for (let i = 0; i < tw; i++) { const X = Math.round(cx - tw / 2 + i); if (X >= 0 && X < w) img.px(X, y, idx(R, o.b - (i < tw * 0.3 ? 1 : 0) + (i > tw * 0.82 && o.rim ? 1 : 0))); } }
  for (let y = base; y < h; y++) for (let x = 0; x < w; x++) img.px(x, y, idx(R, o.b - 1));
  for (const [x, th] of trees) for (const dx of [-w, 0, w]) { const cx = x + dx, cy = base - th - 4, rx = o.crown * (0.8 + hash(Math.round(x), 1, seed) * 0.5), ry = rx * 0.6;
    for (let k = 0; k < 9; k++) { const a = hash(Math.round(x), k, seed + 1) * Math.PI * 2, d = hash(Math.round(x), k + 9, seed + 1); const ex = cx + Math.cos(a) * rx * d * 0.8, ey = cy + Math.sin(a) * ry * d * 0.8, er = rx * (0.35 + hash(Math.round(x), k + 20, seed) * 0.3);
      img.ellipse(ex, ey, er, er * 0.75, (px, py, u, v) => { if (px < 0 || px >= w) return 0; const l = u * LIGHT[0] + v * LIGHT[1]; return idx(R, o.b + (l > 0.5 && o.rim ? 1 : 0) - (v > 0.5 ? 1 : 0)); }); } }
  if (o.mist) for (let y = h - o.mist; y < h; y++) for (let x = 0; x < w; x++) { const v = (y - (h - o.mist)) / o.mist; if (v > 0.55 || (v > 0.3 && (x + y) % 2 === 0) || (v > 0.15 && (x + 2 * y) % 4 === 0)) img.px(x, y, v > 0.75 ? E.mist[1] : E.mist[0]); }
  return img;
}
function mistBand(w, h) { const img = new Img(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = y / h, wave = Math.sin((x / w) * Math.PI * 4) * 0.12 + Math.sin((x / w) * Math.PI * 10 + 1) * 0.05, d = 1 - Math.abs(v - 0.5 - wave) * 2.4; if (d > 0.7 || (d > 0.4 && (x + y) % 2 === 0) || (d > 0.15 && (x + y * 3) % 4 === 0 && y % 2 === 0)) img.px(x, y, d > 0.8 ? E.mist[2] : E.mist[1]); } return img; }
// near trunks: great dark columns with gaps of moonlit mist between, their roots at the bottom of the band
function nearTrunks(w, h, seed) { const img = new Img(w, h), r = rng(seed);
  for (let x = 10; x < w; x += 90 + Math.floor(r() * 90)) { const tw = 26 + Math.floor(r() * 22); for (let y = 0; y < h; y++) { const v = y / h, ww = tw + (v > 0.85 ? (v - 0.85) * 120 : 0); for (let i = 0; i < ww; i++) { const X = mod(Math.round(x - ww / 2 + i), w), u = i / ww; img.px(X, y, u > 0.9 ? BK[2] : u < 0.3 ? BK[0] : BK[1]); } } }
  // low boughs with leaves crossing between them
  for (let k = 0; k < 4; k++) { const cx = Math.floor(r() * w), cy = 20 + Math.floor(r() * 50); leaves(img, cx, cy, 40, 14, seed + k, { R: [LF[0], LF[0], LF[1], LF[1], LF[2], LF[2]], b: 2 }); }
  return img; }
// the foreground, over everything: a trunk at the left of a 640 wide band, fern sprays along its foot, leaves hanging at the top
function fore(w, h) { const img = new Img(w, h);
  for (let y = 0; y < h; y++) for (let i = 0; i < 40; i++) { const u = i / 40; img.px(30 + i, y, u > 0.88 ? BK[1] : BK[0]); }
  leaves(img, 50, 14, 70, 24, 901, { R: [LF[0], LF[0], LF[0], LF[1], LF[1], LF[1]], b: 2 });
  // ferns: fronds as arcs of leaflets from the bottom edge
  for (const [x0, s, len] of [[6, 1, 46], [90, -1, 40], [100, 1, 52], [380, 1, 44], [410, -1, 38]]) for (let k = 0; k < len; k++) { const x = x0 + s * k, y = h - 2 - Math.round(Math.sin((k / len) * Math.PI * 0.9) * len * 0.55); img.px(x, y, LF[1]); if (k % 3 === 0) for (let j = 1; j < 6 - k / 12; j++) { img.px(x + s * Math.round(j * 0.4), y + j, LF[0]); img.px(x - s * Math.round(j * 0.2), y - j, LF[1]); } }
  return img; }
export function bakeWoodsSky() {
  return {
    woods_far: crownLine(512, 150, 3, { R: E.sky, b: 3, gap: 26, hMin: 30, hVar: 30, tw: 5, crown: 16, ground: 18, rim: true, mist: 34 }),
    woods_mist: mistBand(512, 40),
    woods_mid: crownLine(512, 190, 7, { R: [LF[0], LF[0], LF[1], LF[2], E.sky[4], E.sky[5]], b: 2, gap: 54, hMin: 60, hVar: 50, tw: 10, crown: 28, ground: 16, rim: true, mist: 22 }),
    woods_near: nearTrunks(512, 260, 11),
    woods_fore: fore(640, 200),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const out = process.argv[2] || '/tmp/woods';
  const t = bakeWoods(); for (const [id, v] of Object.entries(t)) { const b = v.atlas.build(); b.img.save(`${out}_${id}.png`, 2); console.log(id, b.img.w, 'x', b.img.h, Object.keys(b.frames).length); }
  for (const [k, im] of Object.entries(bakeWoodsSky())) im.save(`${out}_${k}.png`, 2);
}
