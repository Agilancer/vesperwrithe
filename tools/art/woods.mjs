// The Gallowswood (src/woods.js): its tileset (tiles_woods: the earth he walks on, boughs, slopes, and every picture
// the room recipes stand in the rooms: great trees, the canopy, boulders, fallen trunks, the rope bridge, the camp,
// the hut, the shrine...), the cave and crypt under it (tiles_woodsc), and the layers of the night wood behind it all
// (sky/woods_*.png, drawn by src/world.js drawSky; woods_fore over everything, drawFore).
// Rules (docs/ART_BIBLE.md): master ramps only, one light (the moon, high in the east: upper right), no rotated or
// scaled bitmaps, texture in clusters, never single-pixel noise; the back is two or three steps under the walkables.
import { Img, Atlas, hash, rng, clamp, lerp, fbm, bayer } from './px.mjs';
import { ENV as E, FOES_BEASTS as FB, ZOMBIE as Z } from './palette.mjs';
import { idx, cylTone, sky as nightSky, moon } from './env.mjs';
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
// leaf clusters breaking the rim of a mass: small clumps (never single pixels) set round its edge, some just clear of it
function fringe(img, cx, cy, rx, ry, seed, o = {}) {
  const r = rng(seed), n = o.n ?? Math.round((rx + ry) / 2.5), R = o.R || FOL, b = o.b ?? 2;
  for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, d = 0.9 + r() * 0.24, x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d, s = (o.s ?? 2.4) + r() * 1.8, ca = Math.cos(a), sa = Math.sin(a);
    if (o.top === false && sa < -0.3) continue;
    img.ellipse(x, y, s, s * 0.72, (px, py, u, v) => { const l = (u + ca * 0.6) * LIGHT[0] + (v + sa * 0.6) * LIGHT[1]; return idx(R, b + (l > 0.55 ? 2 : l > 0.05 ? 1 : l < -0.6 ? -1 : 0) - (sa > 0.6 ? 1 : 0)); }); }
}
// ragged tips hung under whatever is painted: in clumps three wide, the column's lowest leaf carried down
function hang(img, seed, R = FOL, b = 0, len = 6) {
  for (let x = 0; x < img.w; x++) { let yb = -1; for (let y = img.h - 1; y >= 0; y--) if (img.a(x, y)) { yb = y; break; } if (yb < 0) continue;
    const h = Math.floor(hash(Math.floor(x / 3), 3, seed) * len); for (let j = 1; j <= h; j++) img.px(x, yb + j, idx(R, b - (j > h - 2 ? 1 : 0))); }
}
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
function fill(v = 0) {
  // earth under the grass, one of three: soil in hard bands and clods; 128 x 64 and seamless both ways
  const W = 128, H = 64, img = new Img(W, H), sd = 7 + v * 13;
  const f = (x, y) => fbm(x / 20, y / 13, sd, 3);
  const N = (x, y) => { const tx = x / W, ty = y / H; return f(x, y) * (1 - tx) * (1 - ty) + f(x - W, y) * tx * (1 - ty) + f(x, y - H) * (1 - tx) * ty + f(x - W, y - H) * tx * ty; };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const n = N(x, y); img.px(x, y, idx(EA, n > 0.6 ? 3 : n > 0.45 ? 2 : n > 0.3 ? 1 : 0)); }
  const r = rng(77 + v * 31), P = (x, y, c) => img.px(mod(x, W), mod(y, H), c);
  // clods: soft lumps of the lighter earth, lit on their upper right
  for (let i = 0; i < 6 + v; i++) { const sx = Math.floor(r() * W), sy = Math.floor(r() * H), w = 6 + Math.floor(r() * 8), h = 3 + Math.floor(r() * 3);
    for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const u = (k + 0.5) / w * 2 - 1, q = (j + 0.5) / h * 2 - 1; if (u * u + q * q > 1) continue; P(sx + k, sy + j, idx(EA, 3 + (q < -0.3 && u > -0.2 ? 1 : 0) - (q > 0.5 ? 1 : 0))); } }
  // (no stones or roots in the tile itself: a repeating tile sets them in rows; they are laid per room, each at its
  // own seeded place, by src/woods.js dress: frames es, ec, er)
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
  let eN = new Img(16, 16); const eS = new Img(16, 16), eW = new Img(16, 16), eE = new Img(16, 16);
  if (!cave) {
    // the grass lip: blades in clumps standing up to four pixels over the cell (eN hangs from y 4), the lit blade edge, a
    // body of turf, and under it a dark band of soil in its shadow, ragged, before the earth
    eN = new Img(16, 24);
    for (let x = 0; x < 16; x++) { const d = 4 + Math.floor(hash(x >> 1, 0, 3) * 2), up = [0, 1, 2, 1, 0, 0, 2, 3, 3, 1, 0, 1, 1, 0, 2, 2][x];
      for (let y = -up; y < d; y++) eN.px(x, y + 4, y < 0 ? (y === -up ? GR[x % 4 < 2 ? 5 : 4] : GR[3]) : y === 0 ? GR[up ? 4 : 5] : y === 1 ? GR[4] : y < d - 1 ? GR[3] : GR[2]);
      const sh = 2 + Math.floor(hash(x >> 1, 2, 5) * 2); for (let j = 0; j < sh; j++) eN.px(x, d + j + 4, j < sh - 1 ? EA[0] : EA[1]); }
  } else for (let x = 0; x < 16; x++) { const d = 3 + (hash(x >> 2, 0, 5) > 0.5 ? 1 : 0); for (let y = 0; y < d; y++) eN.px(x, y, y === 0 ? ST[4] : y === 1 ? ST[3] : ST[2]); eN.px(x, d, EA[3]); }
  // underside: the earth darkens, root tips hang
  for (let x = 0; x < 16; x++) { eS.px(x, 15, EA[0]); eS.px(x, 14, EA[1]); }
  for (const [x, h] of [[3, 3], [4, 2], [10, 4], [11, 2]]) for (let j = 0; j < h; j++) eS.px(x, 13 - j + h, RT[1]);
  for (let y = 0; y < 16; y++) { eW.px(0, y, EA[0]); eW.px(1, y, EA[1]); eE.px(15, y, EA[4]); eE.px(14, y, EA[3]); }
  const cNW = new Img(16, 16), cNE = new Img(16, 16), cSW = new Img(16, 16), cSE = new Img(16, 16);
  const oy = cave ? 0 : 4; for (let y = 0; y < 8; y++) for (let x = 0; x < 3; x++) { const c = eN.get(x, y + oy); if (c >>> 24) cNW.px(x, y, x === 0 ? (y < 2 ? GR[3] : GR[2]) : c); const c2 = eN.get(15 - x, y + oy); if (c2 >>> 24) cNE.px(15 - x, y, c2); }
  cNE.px(15, 0, cave ? ST[5] : GR[5]);
  for (let x = 0; x < 3; x++) { cSW.px(x, 15, EA[0]); cSE.px(15 - x, 15, EA[0]); }
  return { eN, eS, eW, eE, cNW, cNE, cSW, cSE };
}
// a bough: a branch you stand on, five pixels of wood with its top lit by the moon and a dark underside, leaves hung
// along it (16 x 24, the walk on the top row); a free end tapers into twigs and a spray of leaves
function boughs() {
  const mk = (l, r, seed) => { const img = new Img(16, 24);
    for (let x = 0; x < 16; x++) { const th = l && x < 5 ? 3 + Math.floor(x / 2) : r && x > 10 ? 3 + Math.floor((15 - x) / 2) : 5;
      for (let j = 0; j < th; j++) img.px(x, j, j === 0 ? (hash(x >> 1, 0, seed) > 0.55 ? BK[6] : BK[5]) : j === 1 ? BK[4] : j === th - 1 ? BK[1] : j === th - 2 ? BK[2] : BK[3]);
      img.px(x, th, BK[0]); }
    // bark plates: a darker run along the side, in clusters
    for (let x = 2; x < 14; x++) if (hash(x >> 2, 1, seed) > 0.55 && !(l && x < 5) && !(r && x > 10)) img.px(x, 3, BK[2]);
    // the leaves along it: clumps hung under the wood, and a few that lie over its far edge
    leaves(img, 4 + (seed % 3), 8, 4, 2.6, seed + 3, { n: 3, size: 2.6, b: 2 }); if (!l || !r) leaves(img, 12 - (seed % 2), 9, 3.6, 2.4, seed + 5, { n: 3, size: 2.4, b: 1 });
    if (l) { for (let k = 0; k < 4; k++) { img.px(k, 2 + (k >> 1), BK[3]); } leaves(img, 2, 5, 5, 4, seed + 7, { n: 6, size: 3, b: 2 }); fringe(img, 2, 5, 5, 4, seed + 8, { n: 4 }); }
    if (r) { leaves(img, 13, 5, 5, 4, seed + 9, { n: 6, size: 3, b: 2 }); fringe(img, 13, 5, 5, 4, seed + 10, { n: 4 }); }
    return img; };
  return { pl: mk(true, false, 21), pm: mk(false, false, 22), pr: mk(false, true, 23), p1: mk(true, true, 24) };
}
// slopes: the earth's own fill, the grass lip following the 45-degree line
function slopes(fillImg) {
  const mk = (rise) => { const img = new Img(16, 16);
    for (let x = 0; x < 16; x++) { const top = rise ? 15 - x : x; for (let y = top; y < 16; y++) { const d = y - top; img.px(x, y, d === 0 ? GR[5] : d === 1 ? GR[4] : d < 4 ? GR[3] : d < 5 ? GR[2] : d < 7 ? EA[0] : d === 7 ? EA[1] : fillImg.get(x, y)); } }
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
// crowns, in three shapes (a dome of lobes, shelves stepping in as they rise, a lopsided spread with sky through it), each
// at two sizes: crown0..5. Every rim is broken by clusters and the bellies hang in ragged tips.
function crownPic(shape, s, seed) {
  const W = Math.round(250 * s), H = Math.round(140 * s), img = new Img(W, H), cx = W / 2;
  const L = (x, y, rx, ry, k, b = 1) => { leaves(img, x, y, rx * s, ry * s, seed + k, { b }); fringe(img, x, y, rx * s, ry * s, seed + 40 + k, { b }); };
  if (shape === 0) { L(cx, 36 * s, 92, 30, 0); L(cx - 54 * s, 64 * s, 42, 22, 1); L(cx + 48 * s, 68 * s, 44, 20, 2); L(cx - 2 * s, 84 * s, 30, 14, 3, 0); }
  else if (shape === 1) { for (let k = 0; k < 3; k++) L(cx + (1 - k) * 8 * s, (28 + k * 26) * s, 54 + k * 30, 13 + k * 2, k, k === 2 ? 0 : 1); L(cx + 30 * s, 16 * s, 26, 10, 3); }
  else { L(cx + 30 * s, 34 * s, 68, 26, 0); L(cx - 62 * s, 58 * s, 46, 20, 1); L(cx + 76 * s, 70 * s, 32, 16, 2, 0); L(cx - 20 * s, 24 * s, 24, 12, 3); }
  hang(img, seed + 7, FOL, 0, Math.round(7 * s));
  return [img, Math.round(cx), 0];
}
for (let v = 0; v < 6; v++) F['crown' + v] = () => crownPic(v % 3, v < 3 ? 0.82 : 1.08, 40 + v * 11);
// saplings and young trees, further back and darker: a slender trunk, a few leaf clumps
// saplings choked in the shade of the great trees, further back and darker: a slender stem gone up bare, its twigs
// forking out and up, lit along their moon side; no leaf mass (the moon's sky runs behind them, src/world.js)
for (let v = 0; v < 3; v++) F['sap' + v] = () => { const h = 150 + v * 20, img = new Img(70, h);
  trunk(img, 35, 30, h, 8, { wb: 11, seed: 30 + v, b: 1 });
  const twig = (x, y, dx, n, th) => { for (let i = 0; i < n; i++) { const X = Math.round(x + dx * i), Y = Math.round(y - i * 0.9); for (let j = 0; j < th - (i > n * 0.6 ? 1 : 0); j++) img.px(X + j, Y, j === th - 1 && dx > 0 ? BK[3] : BK[1]); }
    return [Math.round(x + dx * n), Math.round(y - n * 0.9)]; };
  for (const [dy, dx, n] of [[30, -0.7, 22], [44, 0.8, 26], [70, -0.9, 18], [92, 0.7, 16]]) { const [ex, ey] = twig(35, dy + (v * 4), dx, n + v * 2, 2); twig(ex, ey, dx * 0.4, 8, 1); twig(ex, ey, -dx * 0.6, 6, 1); }
  { const [ex, ey] = twig(35, 32, 0.15, 24, 2); twig(ex, ey, 0.6, 8, 1); twig(ex, ey, -0.6, 7, 1); }
  outline(img, LF[0]); return [img, 35, h]; };
// the canopy along the top of a room (hangs from y 0): six masses of three widths, their rims broken, bellies ragged
function canopyPic(v) {
  const s = [0.8, 1, 1.25][v % 3], W = Math.round(180 * s), img = new Img(W, Math.round(100 * s)), cx = W / 2, sd = 100 + v * 9;
  const L = (x, y, rx, ry, k, b) => { leaves(img, x, y, rx, ry, sd + k, { b }); fringe(img, x, y, rx, ry, sd + 30 + k, { b, top: false }); };
  L(cx, 24 * s, 86 * s, 28 * s, 0, 0);
  if (v < 3) { L(cx - 36 * s, 50 * s, 38 * s, 18 * s, 1, 1); L(cx + 40 * s, 46 * s, 34 * s, 20 * s, 2, 0); }
  else { L(cx + 18 * s, 52 * s, 52 * s, 18 * s, 1, 1); L(cx - 58 * s, 40 * s, 24 * s, 14 * s, 2, 0); }
  hang(img, sd + 5, FOL, 0, 7);
  return [img, Math.round(cx), 0];
}
for (let v = 0; v < 6; v++) F['cn' + v] = () => canopyPic(v);
// what the lookout sees under it: the crowns' tops, lit
for (let v = 0; v < 3; v++) F['cnb' + v] = () => { const img = new Img(60, 40); leaves(img, 30, 26, 32, 18, 140 + v, { b: 2 }); return [img, 30, 40]; };
// a shaft of moonlight down through a gap in the canopy: a dithered veil of the moon's colour (transparency only)
for (let v = 0; v < 2; v++) F['shaft' + v] = () => { const h = 260 + v * 60, w = 90, img = new Img(w + h * 0.35 + 10, h);
  for (let y = 0; y < h; y++) { const x0 = Math.round(h * 0.35 - y * 0.35), ww = 18 + v * 10 + y * 0.12, fade = y / h; for (let x = 0; x < ww; x++) { const u = x / ww, dense = (1 - fade) * (u < 0.2 || u > 0.8 ? 0.5 : 1); const b = ((x * 2 + y * 3) % 4); if ((dense > 0.6 && (x + y) % 2 === 0) || (dense > 0.25 && b === 0 && y % 2 === 0)) img.px(x0 + x, y, (CL[4] & 0xffffff) | 0x46000000); } }
  return [img, Math.round(h * 0.35) + 10, 0]; };

// boulders: rk<w>x<h>, w columns by h rows, foot on its own bottom-left corner
for (let w = 2; w <= 4; w++) for (let h = 1; h <= 6; h++) F[`rk${w}x${h}`] = () => { const img = new Img(w * 16 + 4, h * 16 + 2); boulder(img, 1, 0, w * 16 + 2, h * 16 + 2, w * 10 + h); outline(img, ST[0]); return [img, 2, h * 16 + 1]; };
// stepping stones in a river: sk<w>x<h>, a boulder with a thick cap of moss (it grows where the spray keeps it wet) and
// a dark wet band low on its flanks; the water is drawn over its foot, so its base sinks into the river (src/enemies.js)
for (let w = 2; w <= 4; w++) for (let h = 1; h <= 6; h++) F[`sk${w}x${h}`] = () => { const img = new Img(w * 16 + 4, h * 16 + 2); boulder(img, 1, 0, w * 16 + 2, h * 16 + 2, w * 13 + h * 3, { moss: false, b: 2 });
  const A = (x, y) => img.a(x, y) > 0;
  for (let x = 0; x < img.w; x++) { let top = -1; for (let y = 0; y < img.h; y++) if (A(x, y)) { top = y; break; } if (top < 0) continue;
    const cap = 3 + Math.floor(hash(x >> 2, 1, w + h) * 3), u = x / img.w;
    for (let j = 0; j < cap; j++) img.px(x, top + j, idx(MO, j === 0 ? (u > 0.45 ? 6 : 5) : j < cap - 1 ? (u > 0.6 ? 4 : 3) : 2));
    if (hash(x >> 1, 2, w * h) > 0.78 && u > 0.1) for (let j = cap; j < cap + 3; j++) img.px(x, top + j, MO[2]);   // a beard of moss down the face
    for (let y = img.h - 7; y < img.h - 3; y++) if (A(x, y) && y > top + cap + 2) img.px(x, y, idx(ST, 1 + (u > 0.7 ? 1 : 0))); }   // wet
  outline(img, ST[0]); return [img, 2, h * 16 + 1]; };

// ---------------------------------------------------------------- what breaks up the ground (src/woods.js dress)
// laid over the earth on the tiles layer, each anchored on the surface (x its middle, y the top of the ground)
// grass tufts: blades in a clump, two pixels wide at the root and one at the tip, the lit ones leaning to the moon
for (let v = 0; v < 6; v++) F['tf' + v] = () => { const w = 8 + v * 3, h = 4 + ((v * 5) % 4) * 2, img = new Img(w + 4, h + 4), r = rng(500 + v);
  const n = Math.round(w / 1.6); for (let i = 0; i < n; i++) { const bx = 2 + Math.floor(r() * w), bh = Math.max(3, Math.round(h * (0.45 + r() * 0.55))), lean = r() < 0.6 ? 1 : -1, lit = lean > 0 && r() < 0.7;
    for (let j = 0; j < bh; j++) { const x = bx + Math.round(lean * (j / bh) * (j / bh) * 3), y = h + 1 - j, c = j > bh - 2 ? (lit ? GR[5] : GR[3]) : j > bh / 2 ? (lit ? GR[4] : GR[3]) : GR[2 + (lit ? 1 : 0)];
      img.px(x, y, c); if (j < bh / 2) img.px(x + 1, y, j < 2 ? GR[2] : c); } }
  for (let x = 2; x < w + 2; x++) { img.px(x, h + 2, GR[3]); img.px(x, h + 3, GR[2]); }
  return [img, (w >> 1) + 2, h + 2]; };
// a stone breaking the grass line, half in the ground
for (let v = 0; v < 3; v++) F['lr' + v] = () => { const w = 12 + v * 5, h = 9 + v * 2, img = new Img(w + 4, h + 4); boulder(img, 1, 1, w, h, 700 + v, { b: 2 });
  for (let x = 0; x < w + 4; x++) for (let y = Math.round(h * 0.62); y < h + 4; y++) if (img.a(x, y)) img.px(x, y, y < Math.round(h * 0.62) + 2 ? EA[0] : 0);   // its foot hidden in the soil
  outline(img, ST[0]); return [img, (w >> 1) + 2, Math.round(h * 0.62) + 1]; };
// a root arching up out of the ground and back in
for (let v = 0; v < 3; v++) F['lt' + v] = () => { const w = 22 + v * 9, a = 3 + v * 2, img = new Img(w + 4, a + 10);
  for (let i = 0; i < w; i++) { const t = i / (w - 1), y = Math.round(a + 4 - Math.sin(t * Math.PI) * (a + 2) - (v === 2 ? Math.sin(t * Math.PI * 3) : 0)), th = 3 - (t > 0.8 ? 1 : 0);
    for (let j = 0; j < th + 3; j++) { const yy = y + j; if (yy > a + 7) break; img.px(i + 2, yy, j === 0 ? RT[4] : j === 1 ? RT[3] : j < th ? RT[2] : RT[1]); } }
  outline(img, RT[0]); return [img, (w >> 1) + 2, a + 6]; };
// stones bedded in the earth below the grass, in clusters
for (let v = 0; v < 4; v++) F['ec' + v] = () => { const img = new Img(48, 22), r = rng(800 + v), n = 2 + (v % 3);
  for (let i = 0; i < n; i++) { const w = 6 + Math.floor(r() * (i ? 7 : 12)), h = 4 + Math.floor(r() * (i ? 3 : 6)), sx = 4 + Math.floor(r() * (40 - w)), sy = 3 + Math.floor(r() * (17 - h));
    for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const u = (k + 0.5) / w * 2 - 1, q = (j + 0.5) / h * 2 - 1; if (u * u + q * q > 1) continue; img.px(sx + k, sy + j, idx(v & 1 ? EA : ST, (v & 1 ? 4 : 2) + (q < -0.35 && u > -0.3 ? 1 : 0) - (q > 0.4 || u < -0.6 ? 1 : 0))); }
    for (let k = 1; k < w - 1; k++) if (!img.a(sx + k, sy + h)) img.px(sx + k, sy + h, EA[0]); }
  return [img, 24, 0]; };
// a stone or two in the earth, small: scattered thick by src/woods.js so no row of them repeats
for (let v = 0; v < 6; v++) F['es' + v] = () => { const img = new Img(24, 12), r = rng(900 + v), n = 1 + (v % 2);
  for (let i = 0; i < n; i++) { const w = 4 + Math.floor(r() * (i ? 4 : 8)), h = 3 + Math.floor(r() * (i ? 2 : 3)), sx = 2 + i * 9 + Math.floor(r() * 3), sy = 2 + Math.floor(r() * (8 - h));
    for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const u = (k + 0.5) / w * 2 - 1, q = (j + 0.5) / h * 2 - 1; if (u * u + q * q > 1) continue; img.px(sx + k, sy + j, idx(v > 3 ? EA : ST, (v > 3 ? 4 : 2) + (q < -0.35 && u > -0.3 ? 1 : 0) - (q > 0.45 || u < -0.6 ? 1 : 0))); }
    for (let k = 1; k < w - 1; k++) if (!img.a(sx + k, sy + h)) img.px(sx + k, sy + h, EA[0]); }
  return [img, 12, 0]; };
// a root running through the earth, a fork off it
for (let v = 0; v < 3; v++) F['er' + v] = () => { const w = 36 + v * 14, img = new Img(w, 18); let y = 6;
  for (let x = 0; x < w; x++) { if (hash(x >> 3, v, 61) > 0.62) y += hash(x, v, 62) > 0.5 ? 1 : -1; y = clamp(y, 3, 11); const th = x < 4 || x > w - 6 ? 2 : 3; for (let j = 0; j < th; j++) img.px(x, y + j, j === 0 ? RT[3] : j === th - 1 ? RT[0] : RT[1]); }
  let fx = 10 + v * 6, fy = 9; for (let k = 0; k < 10; k++) { fx++; fy += k % 2; img.px(fx, fy, RT[2]); img.px(fx, fy + 1, RT[0]); }
  return [img, w >> 1, 0]; };
// a spray of leaves along a bough: clumps hung under it and lapping over its front (anchored on the bough's top row)
for (let v = 0; v < 4; v++) F['bl' + v] = () => { const w = 22 + v * 6, img = new Img(w + 8, 18);
  leaves(img, (w >> 1) + 4, 9, w / 2, 4, 600 + v, { n: Math.round(w / 3), size: 3, b: 2 }); fringe(img, (w >> 1) + 4, 9, w / 2, 4, 610 + v, { n: Math.round(w / 4), top: false });
  for (let x = 0; x < img.w; x++) for (let y = 0; y < 4; y++) if (hash(x >> 2, 0, 620 + v) < 0.7) img.px(x, y, 0);   // the walk stays clear but for a few leaves over it
  return [img, (w >> 1) + 4, 2]; };

// fallen trunks: lg (two rows, lying on the ground) and lp (one row, laid across a gap): L / M0..2 / R pieces
const LOGP = (d, end, mid) => { const img = new Img(18, d + 2); logSide(img, end === 'R' ? 0 : end === 'L' ? 2 : 1, end === 'L' ? 18 : end === 'R' ? 17 : 17, 1, d, { moss: true });
  if (end === 'L') logEnd(img, 4, 1 + d / 2, d / 2); if (end === 'R') { for (let j = 0; j < d; j++) for (let i = 0; i < 4 - (j % 3); i++) img.px(14 + i, 1 + j, RT[4 - (i > 1 ? 1 : 0)]); }
  if (mid === 1) knot(img, 8, 1 + Math.floor(d / 2)); if (mid === 2) for (let i = 0; i < 6; i++) img.px(6 + i, 1 + Math.floor(d * 0.3), BK[1]);
  outline(img); return img; };
// (pieces are drawn side by side: a middle piece is exactly 16 wide; the ends lap out past their own cell, never inward)
const midLog = (d, m) => { const im = LOGP(d, null, m); return im.crop(1, 0, 16, d + 2); };
F.lgL = () => [LOGP(30, 'L'), 2, 32]; F.lgR = () => [LOGP(30, 'R'), 0, 32];
for (let m = 0; m < 3; m++) { F['lgM' + m] = () => [midLog(30, m), 0, 32]; F['lpM' + m] = () => [midLog(18, m), 0, 17]; }
F.lpL = () => [LOGP(18, 'L'), 2, 17]; F.lpR = () => [LOGP(18, 'R'), 0, 17];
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
// a hunter's lamp on a short pole, set on a perch only a relic reaches: seen from below, the hint that something is up there
F.plamp = () => { const img = new Img(14, 34); for (let y = 8; y < 34; y++) { img.px(6, y, WD[2]); img.px(7, y, WD[3]); }
  for (let y = 0; y < 9; y++) for (let x = 3; x < 11; x++) img.px(x, y, x === 3 || x === 10 || y === 0 || y === 8 ? IR[3] : E.flame[y < 4 ? 4 : 3]);
  for (let x = 4; x < 10; x++) img.px(x, -1 + 0, IR[4]); outline(img); return { img, ox: 7, oy: 34, light: [0, -30] }; };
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
  if (!cave) { put(a, 'fill1', fill(1)); put(a, 'fill2', fill(2)); }   // a room may take another earth (src/woods.js fillF)
  const e = edges(cave); for (const k of ['eN', 'eS', 'eW', 'eE', 'cNW', 'cNE', 'cSW', 'cSE']) put(a, k, e[k], 0, k === 'eN' && !cave ? 4 : 0);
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
// A line of trees, tiling across w: tapered trunks lit on the moon side, forking into crowns of three kinds (a dome of
// lobes, shelves, a lopsided spread) at scales from 0.7 to 1.4, rims broken by leaf clusters; mist over their feet.
function forestLine(w, h, seed, o) {
  const img = new Img(w, h), r = rng(seed), R = o.R, base = h - (o.ground ?? 20), b = o.b;
  const trees = []; for (let x = -10; x < w - 10; x += o.gap * (0.6 + r() * 0.8)) trees.push({ x, th: o.hMin + r() * o.hVar, tw: o.tw * (0.7 + r() * 0.6), s: 0.7 + r() * 0.7, kind: Math.floor(r() * 3), sd: Math.floor(r() * 1e6) });
  trees.sort((p, q) => p.s - q.s);
  const tone = (l, v) => b + (l > 0.45 && o.rim ? 1 : 0) - (v > 0.45 ? 1 : 0) - (l < -0.55 ? 1 : 0);
  const lobe = (cx, cy, rx, ry, sd) => {
    // a lobe of clumps, each lit on its own upper right, and clusters round its rim
    const rr = rng(sd), n = Math.max(4, Math.round((rx * ry) / 30));
    for (let i = 0; i < n; i++) { const a = rr() * Math.PI * 2, d = Math.sqrt(rr()) * 0.8, ex = cx + Math.cos(a) * rx * d, ey = cy + Math.sin(a) * ry * d, er = Math.max(2.5, rx * (0.3 + rr() * 0.25));
      for (const dx of [-w, 0, w]) img.ellipse(ex + dx, ey, er, er * 0.72, (px, py, u, v) => idx(R, tone(u * LIGHT[0] + v * LIGHT[1], (py - (cy - ry)) / (2 * ry) - 0.1 + v * 0.3))); }
    for (let i = 0; i < Math.round((rx + ry) / 3); i++) { const a = rr() * Math.PI * 2, x = cx + Math.cos(a) * rx * (0.95 + rr() * 0.2), y = cy + Math.sin(a) * ry * (0.95 + rr() * 0.2), er = 1.8 + rr() * 1.4;
      for (const dx of [-w, 0, w]) img.ellipse(x + dx, y, er, er * 0.75, (px, py, u, v) => idx(R, tone(Math.cos(a) * LIGHT[0] + Math.sin(a) * LIGHT[1] + u * 0.3, Math.sin(a) * 0.5 + 0.2))); }
  };
  // trunks first: tapering up, the left in shadow, a lit band and the rim on the right, forking where the crown begins
  for (const t of trees) for (const dx of [-w, 0, w]) {
    const cx = t.x + dx, top = base - t.th;
    for (let y = top; y < h; y++) { const v = (y - top) / Math.max(1, base - top), ww = t.tw * (0.6 + 0.4 * Math.min(1, v)) + (v > 0.85 ? (v - 0.85) * t.tw * 2 : 0);
      for (let i = 0; i < ww; i++) { const X = Math.round(cx - ww / 2 + i), u = i / ww; if (X < 0 || X >= w) continue; img.px(X, y, idx(R, b - 1 - (u < 0.35 ? 1 : 0) + (u > 0.78 && o.rim ? 1 : 0))); } }
    for (const sd of [-1, 1]) for (let k = 0; k < t.th * 0.3; k++) { const X = Math.round(cx + sd * k * 0.7), Y = Math.round(top + t.th * 0.22 - k); for (let j = 0; j < Math.max(2, Math.round(t.tw * 0.3)); j++) if (X + j >= 0 && X + j < w) img.px(X + j, Y, idx(R, b - 1 + (sd > 0 && o.rim ? 1 : 0))); }
  }
  for (let y = base; y < h; y++) for (let x = 0; x < w; x++) img.px(x, y, idx(R, b - 1));
  for (const t of trees) { const cx = t.x, cy = base - t.th - 4, rx = o.crown * t.s, ry = rx * 0.62, sd = t.sd;
    if (t.kind === 0) { lobe(cx, cy, rx, ry, sd); lobe(cx - rx * 0.55, cy + ry * 0.55, rx * 0.55, ry * 0.5, sd + 1); lobe(cx + rx * 0.6, cy + ry * 0.45, rx * 0.5, ry * 0.5, sd + 2); }
    else if (t.kind === 1) { for (let k = 0; k < 3; k++) lobe(cx + (1 - k) * 2, cy + ry * 0.6 - k * ry * 0.75, rx * (1 - k * 0.27), ry * 0.42, sd + k); }
    else { lobe(cx + rx * 0.35, cy - ry * 0.2, rx * 0.75, ry * 0.7, sd); lobe(cx - rx * 0.6, cy + ry * 0.35, rx * 0.5, ry * 0.45, sd + 1); }
  }
  if (o.mist) for (let y = h - o.mist; y < h; y++) for (let x = 0; x < w; x++) { const v = (y - (h - o.mist)) / o.mist; if (v > 0.55 || (v > 0.3 && (x + y) % 2 === 0) || (v > 0.15 && (x + 2 * y) % 4 === 0)) img.px(x, y, v > 0.75 ? E.mist[1] : E.mist[0]); }
  return img;
}
function mistBand(w, h, o = {}) { const img = new Img(w, h), k = o.k ?? 0, ph = o.ph ?? 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = y / h, wave = Math.sin((x / w) * Math.PI * 4 + ph) * 0.12 + Math.sin((x / w) * Math.PI * 10 + 1 + ph) * 0.05, d = 1 - Math.abs(v - 0.5 - wave) * (2.4 - k); if (d > 0.7 || (d > 0.4 && (x + y) % 2 === 0) || (d > 0.15 && (x + y * 3) % 4 === 0 && y % 2 === 0)) img.px(x, y, d > 0.8 ? E.mist[2] : E.mist[1]); } return img; }
// low fog that lies in the wood toward the city: dense at the foot, its top rolling, dithered out (mist, like the sky)
function fogBank(w, h, seed) { const img = new Img(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const top = h * 0.35 + Math.sin((x / w) * Math.PI * 6 + seed) * h * 0.12 + Math.sin((x / w) * Math.PI * 14 + seed * 2) * h * 0.05, v = (y - top) / (h - top);
    if (v < -0.25) continue; const L = bayer(x, y); if (v > 0.5 ? true : v > 0.15 ? L < 0.75 : v > 0 ? L < 0.5 : L < 0.25) img.px(x, y, v > 0.7 ? E.mist[1] : v > 0.2 ? E.mist[0] : E.sky[3]); }
  return img; }
// the light of Phobos low in the east, over the last of the wood: warm bands out of the horizon, dithered (a glow),
// strongest to the right; at its strongest, the city's walls and towers stand black in it. 640 wide, right-anchored.
function cityGlow(w, h, lvl) {
  const img = new Img(w, h), GL = [E.hall[2], E.hall[3], E.hall[4], E.bronze[3], E.bronze[4]], top = [3, 4, 5][lvl - 1];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const hx = 1 - clamp(Math.abs(x - w * 0.74) / (w * 0.62)), I = Math.pow(y / h, 1.7) * (0.3 + 0.7 * hx) * (0.72 + lvl * 0.14) * top - 0.2 + (bayer(x, y) - 0.5) * 0.9;
    if (I < 0.35) continue; img.px(x, y, GL[clamp(Math.floor(I), 0, top - 1)]); }
  return img;
}
// the City State of Phobos over the last of the wood (woods_end): its wall along a rise, drum towers, the roofs inside, the
// castle's keep and spire over all, black against the glow, a few windows lit; the right edge of each mass takes a rim
function cityLine(w, h) {
  const img = new Img(w, h), K = E.sky[1], RIM = E.hall[2], WIN = [E.flame[2], E.flame[3]], base = h;
  const box = (x0, x1, y0) => { for (let y = y0; y < base; y++) for (let x = x0; x < x1; x++) img.px(x, y, x === x1 - 1 ? RIM : K); };
  const merlons = (x0, x1, y) => { for (let x = x0; x < x1 - 1; x += 4) for (let j = 1; j <= 3; j++) { img.px(x, y - j, K); img.px(x + 1, y - j, x + 1 === x1 - 1 ? RIM : K); } };
  const roof = (cx, y, hw, hh) => { for (let j = 0; j < hh; j++) { const ww = Math.round(hw * (j / hh)); for (let x = cx - ww; x <= cx + ww; x++) img.px(x, y - hh + j, x === cx + ww ? RIM : K); } };
  // roofs of the city, over the wall
  for (const [x, y, hw, hh] of [[60, 58, 14, 12], [96, 54, 10, 14], [150, 60, 16, 10], [230, 56, 12, 14], [300, 58, 18, 12], [350, 52, 10, 16]]) { box(x - hw, x + hw + 1, y); roof(x, y, hw, hh); }
  // the keep and its spire, the bell's tower of Phobos
  box(176, 206, 30); merlons(176, 206, 30); box(186, 196, 14); roof(191, 14, 6, 22);
  // the wall and its drum towers
  const wall = h - 40; box(0, w, wall); merlons(0, w, wall);
  for (const [x, tw, th] of [[20, 16, 26], [120, 18, 34], [258, 16, 24], [330, 20, 38], [400, 14, 22]]) { box(x, x + tw, wall - th); merlons(x, x + tw, wall - th); }
  // windows, a few lit: two-by-two
  for (const [x, y] of [[124, 60], [130, 74], [184, 44], [196, 56], [336, 62], [342, 76], [262, 70], [56, 66], [300, 70]]) { for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) img.px(x + i, y + j, WIN[j]); }
  return img;
}
// the night over the wood: the shared sky without its moon or the cloud across it (the wood's moon is its own sprite,
// woods_moon, laid over the far trees so no crown or cloud ever eats into the disc), and the moon with its glare in three
// flat bands, hard-edged, stepping out into the sky
function woodsMoon(r = 27) { const G = [E.sky[6], E.sky[5], E.sky[4]], R2 = r + 14, img = new Img(R2 * 2, R2 * 2);
  img.ellipse(R2, R2, R2, R2, (x, y) => { const d = Math.hypot(x + 0.5 - R2, y + 0.5 - R2) - r; return d <= 0 ? 0 : G[d <= 4 ? 0 : d <= 8 ? 1 : 2]; });
  img.blit(moon(r), R2 - r, R2 - r); return img; }
// near trunks: great dark boles, tapering up from a root flare, lit along their right edges, streaked with bark, a branch
// stub or two; their tops are lost in the crowns' undersides (a dark leaf mass across the top of the band, its edges broken)
function bgTrunk(img, cx, tw, y0, y1, seed) {
  const W = img.w, r = rng(seed), NT = [BK[0], BK[1], BK[2], BK[3]], rim = E.sky[5];
  for (let y = y0; y < y1; y++) {
    const v = (y - y0) / (y1 - y0), flare = v > 0.8 ? Math.pow((v - 0.8) / 0.2, 2) * tw * 1.3 : 0, ww = tw * (0.62 + 0.38 * v) + flare, lean = Math.sin(v * 2.2 + seed) * 3;
    const x0 = Math.round(cx - ww / 2 + lean), x1 = Math.round(cx + ww / 2 + lean);
    for (let x = x0; x < x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0); let t = u < 0.24 ? 0 : u < 0.7 ? 1 : 2;
      const col = Math.floor((x - x0) / 2), run = hash(col, Math.floor((y + hash(col, 1, seed) * 30) / 12), seed);
      if (u > 0.12 && u < 0.86 && run < 0.22) t -= 1; else if (u > 0.45 && u < 0.88 && run > 0.88) t += 1;   // bark: dark furrows, lit ridges
      let c = NT[clamp(t, 0, 3)]; if (x === x1 - 1 && v < 0.92) c = rim; else if (x === x1 - 2) c = NT[2];
      img.px(mod(x, W), y, c); } }
  // two or three long streaks down every bole: a lit ridge or a dark furrow, two pixels wide, so none reads as a flat slab
  for (let k = 0, n = 2 + Math.floor(r() * 2); k < n; k++) { const u0 = 0.3 + r() * 0.5, ya = Math.round(y0 + (y1 - y0) * r() * 0.5), len = Math.round((y1 - y0) * (0.25 + r() * 0.35)), lit = u0 > 0.55 && k !== 1;
    for (let y = ya; y < Math.min(y1, ya + len); y++) { const v = (y - y0) / (y1 - y0), flare = v > 0.8 ? Math.pow((v - 0.8) / 0.2, 2) * tw * 1.3 : 0, ww = tw * (0.62 + 0.38 * v) + flare, lean = Math.sin(v * 2.2 + seed) * 3, x = Math.round(cx - ww / 2 + lean + ww * u0 + Math.sin(y / 23 + k) * 1.5);
      for (let i = 0; i < 2; i++) img.px(mod(x + i, W), y, lit ? NT[i ? 2 : 3] : NT[0]); } }
  // branch stubs: short limbs reaching up and out, lit along their tops
  for (let k = 0; k < 1 + Math.floor(r() * 2); k++) { const sd = r() < 0.55 ? 1 : -1, ys = Math.round(y0 + (y1 - y0) * (0.12 + r() * 0.35)), len = 12 + Math.floor(r() * 10), ex = cx + sd * tw * (0.28 + 0.19 * ((ys - y0) / (y1 - y0)));
    for (let i = 0; i < len; i++) { const th = Math.max(3, Math.round(7 - (i / len) * 4)), x = Math.round(ex + sd * i), y = Math.round(ys - i * 0.55); for (let j = 0; j < th; j++) img.px(mod(x, W), y + j, j === 0 ? (sd > 0 ? NT[3] : NT[2]) : j === th - 1 ? NT[0] : NT[1]); }
    r(); }   // (no leaf tuft on a stub: the moon rides behind these boles, and nothing leafy may cross its disc)
}
function nearTrunks(w, h, seed) { const img = new Img(w, h), r = rng(seed), top = 46;
  for (let x = 10; x < w; x += 90 + Math.floor(r() * 90)) { const tw = 26 + Math.floor(r() * 22), sd = seed * 31 + x; bgTrunk(img, x, tw, top - 4, h, sd); bgTrunk(img, x - w, tw, top - 4, h, sd); bgTrunk(img, x + w, tw, top - 4, h, sd); }
  // the crowns' undersides along the top: dark masses, ragged above and below, wrapping round the band
  const NR = [LF[0], LF[0], LF[0], LF[1], LF[1], LF[2]];
  for (let x = -20, k = 0; x < w + 20; x += 40 + Math.floor(r() * 34), k++) { const ry = 16 + Math.floor(r() * 12), cy = top - 8 + Math.floor(r() * 18), rx = 42 + Math.floor(r() * 24);
    for (const dx of [-w, 0, w]) { leaves(img, x + dx, cy, rx, ry, seed + k * 7, { R: NR, b: 2, n: Math.round(rx * ry / 12) }); fringe(img, x + dx, cy, rx, ry, seed + k * 7 + 3, { R: NR, b: 2 }); } }
  // a few low boughs with leaves crossing between the boles, low, under the moon's sky
  for (let k = 0; k < 3; k++) { const cx = Math.floor(r() * w), cy = 200 + Math.floor(r() * 40); for (const dx of [-w, 0, w]) { leaves(img, cx + dx, cy, 34, 11, seed + 50 + k, { R: NR, b: 2, n: 30 }); fringe(img, cx + dx, cy, 34, 11, seed + 60 + k, { R: NR, b: 2 }); } }
  return img; }
// the foreground, over everything: a bole at the left of a 640 wide band, tall enough to leave the top of any view, fern
// sprays along its foot
function fore(w, h) { const img = new Img(w, h);
  for (let y = 0; y < h; y++) for (let i = 0; i < 40; i++) { const u = i / 40; img.px(30 + i, y, u > 0.9 ? BK[1] : (hash(i >> 1, y >> 3, 9) < 0.2 && u > 0.2 ? BK[1] : BK[0])); }
  // (no leaf mass on it: the bole goes up out of the top of the view, so nothing leafy crosses the moon's disc)
  // ferns: fronds as arcs of leaflets from the bottom edge
  for (const [x0, s, len] of [[6, 1, 46], [90, -1, 40], [100, 1, 52], [380, 1, 44], [410, -1, 38]]) for (let k = 0; k < len; k++) { const x = x0 + s * k, y = h - 2 - Math.round(Math.sin((k / len) * Math.PI * 0.9) * len * 0.55); img.px(x, y, LF[1]); if (k % 3 === 0) for (let j = 1; j < 6 - k / 12; j++) { img.px(x + s * Math.round(j * 0.4), y + j, LF[0]); img.px(x - s * Math.round(j * 0.2), y - j, LF[1]); } }
  return img; }
export function bakeWoodsSky() {
  return {
    woods_far: forestLine(512, 150, 3, { R: E.sky, b: 3, gap: 18, hMin: 22, hVar: 34, tw: 5, crown: 17, ground: 18, rim: true, mist: 34 }),
    woods_mist: mistBand(512, 40),
    woods_mist2: mistBand(512, 56, { k: 0.5, ph: 2 }),
    woods_fog: fogBank(512, 90, 1),
    woods_mid: forestLine(512, 190, 7, { R: [LF[0], LF[0], LF[1], LF[2], E.sky[4], E.sky[5]], b: 2, gap: 34, hMin: 40, hVar: 56, tw: 10, crown: 32, ground: 16, rim: true, mist: 22 }),
    woods_near: nearTrunks(512, 300, 11),
    woods_fore: fore(640, 420),
    woods_night: nightSky(512, 288, { moonY: -400 }), woods_moon: woodsMoon(), woods_city: cityLine(420, 120),
    woods_glow1: cityGlow(640, 150, 1), woods_glow2: cityGlow(640, 150, 2), woods_glow3: cityGlow(640, 150, 3),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const out = process.argv[2] || '/tmp/woods';
  const t = bakeWoods(); for (const [id, v] of Object.entries(t)) { const b = v.atlas.build(); b.img.save(`${out}_${id}.png`, 2); console.log(id, b.img.w, 'x', b.img.h, Object.keys(b.frames).length); }
  for (const [k, im] of Object.entries(bakeWoodsSky())) im.save(`${out}_${k}.png`, 2);
}
