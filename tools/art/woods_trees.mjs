// The Gallowswood's trees, each species a designed shape (never one trunk repeated): the coppiced hazel and hedgerow of
// the wood's edge, the great oaks (buttressed, hollow, shelved with fungus), the alders and weeping willows of the
// river, the wind-bent thorn and the hanging tree of Gallows Hill, birch and yew among the barrows, the burnt pines
// before Phobos. Every picture is [img, ox, oy] with its foot on the ground line. They stand on a room's back layer
// (behind him), so a crown may come down as low as it likes; the moon is upper right.
import { Img, hash, rng, clamp, lerp, idx, cylTone, trunk, knot, branch, roots, mass, lobe, leaves, fringe, hang, withies, outline, noose, crow,
  BK, LF, RT, MO, CL, FOL, OLV, BIR, YEW, CHAR, AUT, EA, GR, FUNG, CAP, EMB, ST, OL, LICH } from './woods_kit.mjs';

const HAZ = [OLV[0], OLV[1], OLV[2], OLV[3], OLV[4], OLV[5]];
const WIL = [MO[0], MO[1], MO[2], MO[3], MO[4], MO[5]];
const BIRL = [AUT[0], AUT[1], AUT[2], AUT[3], AUT[4], AUT[5]];
// bracket fungus on a bole: shelves stepping up its lit side
function shelves(img, x, y, n, s = 1) { for (let k = 0; k < n; k++) { const w = 9 - k * 2 + (k & 1) * 3, yy = y - k * 8, xx = x + s * (k & 1) * 2; for (let i = 0; i < w; i++) { const X = xx + s * i; img.px(X, yy, FUNG[i > w - 3 ? 4 : 3]); img.px(X, yy + 1, FUNG[2]); if (i < w - 2) img.px(X, yy + 2, FUNG[0]); } } }

// ---------------------------------------------------------------- climbing trunks (a tree he goes up by its boughs)
// the foot with its roots (anchor on the ground), and 32 px rounds stacked to the top of the room
export function trunkSet(style, o = {}) {
  const F = {}, w = o.w ?? 34, wb = o.wb ?? 50;
  // tkB3: a foot that keeps its toes close (a trunk at the head of a slope: the room asks for it with v: 3)
  for (let v = 0; v < 4; v++) F['tkB' + v] = () => { const img = new Img(wb + 70, 48);
    trunk(img, img.w / 2, 0, 44, w, { wb, seed: 10 + v, style, b: o.b }); roots(img, img.w / 2, 44, wb, { seed: 10 + v, R: o.R, b: o.b, n: style === 'birch' ? 1 : 2, len: style === 'pine' || style === 'char' ? 14 : 24, ...(v === 3 ? { ext: [wb / 2 + 12, wb / 2 + 12] } : {}) });
    if (style === 'oak') knot(img, img.w / 2 - 6 + v * 3, 16 + v * 4); outline(img, o.ol ?? OL); return [img, img.w >> 1, 44]; };
  for (let v = 0; v < 3; v++) F['tkM' + v] = () => { const img = new Img(w + 26, 32), cx = img.w >> 1; trunk(img, cx, 0, 32, w, { seed: 20 + v, style, b: o.b });
    if (v === 1 && style === 'oak') knot(img, cx - 4, 12);
    if (v === 2 && style !== 'birch') branch(img, [[cx + w / 2 - 2, 18], [cx + w / 2 + 8, 12]], 6, 3, { R: o.R, b: o.b });   // a broken stub
    if (style === 'char' && v === 0) branch(img, [[cx - w / 2 + 2, 20], [cx - w / 2 - 9, 16]], 5, 2, { R: CHAR, b: 1 });
    const x0 = cx - Math.round(w / 2) - 1, x1 = cx + Math.round(w / 2); for (let y = 0; y < 32; y++) { if (!img.a(x0, y)) img.px(x0, y, o.ol ?? OL); if (!img.a(x1, y)) img.px(x1, y, o.ol ?? OL); } return [img, cx, 32]; };
  // a broken top, for a dead trunk that ends in the room
  F.tkT = () => { const img = new Img(w + 26, 40), cx = img.w >> 1; trunk(img, cx, 14, 40, w, { seed: 33, style, b: o.b }); for (let i = 0; i < w; i++) { const hh = Math.floor(hash(i >> 2, 3, 5) * 14); for (let j = 0; j < hh; j++) img.px(cx - Math.round(w / 2) + i, 13 - j, idx(o.R || BK, (o.b ?? 2) + (i > w * 0.6 ? 1 : -1))); } outline(img, o.ol ?? OL); return [img, cx, 40]; };
  // the limb that carries a bough: out of the bole and up to the bough's underside, 50 px out (the room lays it under a
  // bough that stands well clear of the ground, mirrored for a bough to the west: src/woods.js)
  F.br = () => { const img = new Img(56, 36); branch(img, [[2, 30], [22, 22], [38, 9], [51, 5]], 9, 5, { R: o.R, b: o.b }); outline(img, o.ol ?? OL); return [img, 0, 0]; };
  return F;
}
// a bole close to the eye, in front of him (14 px: narrower than a man, it never hides one), black against the wood, the moon down its
// east edge; its foot on the ground line, its head out of the top of the view. Only ever at the ends of a room.
export function foreBole(NT, rim, seed = 3) { const W = 18, H = 344, img = new Img(W, H);
  for (let y = 0; y < H; y++) { const fl = y > H - 14 ? Math.round(((y - (H - 14)) / 14) ** 2 * 2) : 0, x0 = 2 - fl, x1 = 16 + fl;
    for (let x = x0; x < x1; x++) { const k = x - x0, col = k >> 1, run = hash(col, Math.floor((y + hash(col, 1, seed) * 30) / 12), seed); img.px(x, y, x === x1 - 1 ? rim : x >= x1 - 3 ? NT[1] : run < 0.2 && k > 3 ? NT[1] : NT[0]); } }
  return [img, 9, H - 1]; }
// a crown over a climbing trunk (hangs from y 0): three shapes
export function crownPic(shape, s, seed, R = FOL) {
  const W = Math.round(260 * s), H = Math.round(150 * s), img = new Img(W, H), cx = W / 2;
  const L = (x, y, rx, ry, k, b = 1) => lobe(img, x, y, rx * s, ry * s, seed + k, { b, R, size: 6 });
  // the limbs that carry it, seen between the masses
  branch(img, [[cx, H - 4], [cx - 40 * s, 70 * s], [cx - 80 * s, 50 * s]], 12, 4, {}); branch(img, [[cx, H - 4], [cx + 44 * s, 76 * s], [cx + 90 * s, 58 * s]], 12, 4, {}); branch(img, [[cx, H - 4], [cx + 6 * s, 40 * s]], 14, 5, {});
  if (shape === 0) { L(cx, 38 * s, 96, 32, 0); L(cx - 60 * s, 70 * s, 46, 24, 1); L(cx + 54 * s, 74 * s, 48, 22, 2); L(cx - 4 * s, 92 * s, 30, 14, 3, 0); }
  else if (shape === 1) { for (let k = 0; k < 3; k++) L(cx + (1 - k) * 8 * s, (30 + k * 28) * s, 56 + k * 32, 14 + k * 3, k, k === 2 ? 0 : 1); L(cx + 30 * s, 18 * s, 28, 11, 3); }
  else { L(cx + 30 * s, 36 * s, 72, 28, 0); L(cx - 66 * s, 62 * s, 48, 22, 1); L(cx + 82 * s, 76 * s, 34, 17, 2, 0); L(cx - 22 * s, 26 * s, 26, 13, 3); }
  hang(img, seed + 7, R, 0, Math.round(7 * s));
  return [img, Math.round(cx), 0];
}
// the canopy along the top of a room in the deep wood (hangs from y 0): masses of three widths with a limb through them
export function canopyPic(v, R = FOL) {
  const s = [0.8, 1, 1.25][v % 3], W = Math.round(190 * s), img = new Img(W, Math.round(104 * s)), cx = W / 2, sd = 100 + v * 9;
  branch(img, [[4, 30 * s], [cx, 44 * s + (v & 1) * 8], [W - 6, 26 * s]], 9, 6, { b: 1 });
  const L = (x, y, rx, ry, k, b) => lobe(img, x, y, rx, ry, sd + k, { b, R, top: false, size: 6 });
  L(cx, 24 * s, 88 * s, 28 * s, 0, 0);
  if (v < 3) { L(cx - 38 * s, 52 * s, 40 * s, 18 * s, 1, 1); L(cx + 42 * s, 48 * s, 36 * s, 20 * s, 2, 0); }
  else { L(cx + 18 * s, 54 * s, 54 * s, 18 * s, 1, 1); L(cx - 60 * s, 42 * s, 26 * s, 14 * s, 2, 0); }
  hang(img, sd + 5, R, 0, 7);
  return [img, Math.round(cx), 0];
}

// ---------------------------------------------------------------- the wood's edge
// a coppiced hazel: a stool of poles fanning from one root, a head of leaves in sprays (about 150 tall)
export function hazel(seed, sc = 1) { const W = Math.round(150 * sc), H = Math.round(160 * sc), img = new Img(W, H), r = rng(seed), cx = W / 2, n = 5 + (seed % 4);
  const tops = []; for (let k = 0; k < n; k++) { const a = (k - (n - 1) / 2) / n, h = (90 + r() * 50) * sc, tx = cx + a * 110 * sc + (r() - 0.5) * 10, ty = H - h; tops.push([tx, ty]);
    branch(img, [[cx + a * 22, H - 2], [cx + a * 60 * sc, H - h * 0.5], [tx, ty]], 5, 2, { b: 1 + (a > 0 ? 1 : 0) }); }
  tops.sort((p, q) => p[1] - q[1]); for (const [tx, ty] of tops) { lobe(img, tx, ty + 2, (15 + r() * 7) * sc, (10 + r() * 5) * sc, Math.floor(r() * 1e5), { R: HAZ, b: 1, size: 4 }); lobe(img, tx + (r() - 0.5) * 16, ty + 22, 11, 7, Math.floor(r() * 1e5), { R: HAZ, b: 1, size: 4 }); }
  img.ellipse(cx, H - 3, 15, 6, (x, y, u, v) => idx(BK, 2 + (u > 0.3 ? 1 : 0) - (v > 0.3 ? 1 : 0)));   // the stool
  outline(img, LF[0]); return [img, cx, H - 1]; }
// a length of hedgerow (96 wide): thorn laid and overgrown, a bank under it; v 1 has a stile in it
export function hedge(v) { const W = 96, H = 60, img = new Img(W, H);
  for (let x = 0; x < W; x++) for (let j = 0; j < 9; j++) img.px(x, H - 1 - j, idx(EA, j > 6 ? 3 : 2));
  for (let x = 4; x < W; x += 8) { if (v === 1 && x > 34 && x < 62) continue; lobe(img, x, H - 26 - hash(x, v) * 8, 10, 13 + hash(x, v + 1) * 5, x * 3 + v, { R: FOL, b: 1, size: 4 }); }
  if (v === 1) { for (const x of [38, 58]) for (let y = H - 38; y < H - 8; y++) { img.px(x, y, BK[3]); img.px(x + 1, y, BK[4]); img.px(x + 2, y, BK[2]); } for (const y of [H - 32, H - 22]) for (let x = 36; x < 63; x++) { img.px(x, y, BK[5]); img.px(x, y + 1, BK[3]); img.px(x, y + 2, BK[2]); } for (let x = 44; x < 56; x++) for (let j = 0; j < 3; j++) img.px(x, H - 14 + j, BK[j ? 3 : 5]); }
  if (v === 2) branch(img, [[40, H - 8], [44, H - 44], [58, H - 58]], 5, 2, {});   // a hedgerow sapling let grow
  return [img, W >> 1, H - 1]; }

// ---------------------------------------------------------------- the old oakwood
// A great oak whole (about 340 tall): a bole a man could hide behind, buttress roots, heavy limbs that leave it low and
// level before they climb, a crown in masses with sky between. o.hollow: a dark hollow at its foot; o.fungus: shelves.
// o.ext, o.fall (and o.deep, the rows the picture goes on under its foot): an oak at the brow of a bank (woods_kit roots).
export function oak(seed, o = {}) { const W = 420, H = o.h ?? 340, img = new Img(W, H + (o.deep ?? 0)), cx = W / 2, r = rng(seed), bw = o.bw ?? 58, fork = Math.round(H * 0.44);
  // limbs first (the bole and the crown go over their roots and ends)
  const limbs = [[-1, fork + 26, 120, 56], [1, fork + 14, 136, 70], [-1, fork - 6, 70, 96], [1, fork - 14, 60, 110]];
  for (const [s, y0, dx, up] of limbs) { const ex = cx + s * dx, ey = y0 - up; branch(img, [[cx + s * bw * 0.3, y0], [cx + s * dx * 0.5, y0 - up * 0.18], [cx + s * dx * 0.8, y0 - up * 0.55], [ex, ey]], 20 - Math.abs(dx) * 0.03, 6, { rim: s > 0 });
    branch(img, [[cx + s * dx * 0.5, y0 - up * 0.18], [cx + s * dx * 0.66, y0 - up * 0.6 - 18]], 8, 3, {}); }
  trunk(img, cx, fork - 30, H - 2, bw * 0.84, { wf: (v) => bw * (0.84 + 0.16 * v) + (v > 0.78 ? Math.pow((v - 0.78) / 0.22, 2) * bw * 0.5 : 0), seed, lean: (v) => Math.sin(v * 2 + seed) * 3 });
  roots(img, cx, H - 2, bw * 1.5, { seed, n: 3, len: 34, rise: 30, ext: o.ext, fall: o.fall });
  knot(img, cx - 12, fork + 40); knot(img, cx + 9, fork + 86);
  if (o.hollow) { img.ellipse(cx - 4, H - 30, 13, 26, (x, y, u, v) => (y > H - 8 ? 0 : Math.hypot(u, v) > 0.8 ? idx(BK, u > 0 ? 4 : 1) : EA[0])); for (let k = 0; k < 4; k++) img.px(cx - 14 + k * 2, H - 56 - (k & 1), BK[4]); }
  if (o.fungus) { shelves(img, cx + Math.round(bw * 0.36), H - 70, 3, 1); shelves(img, cx - Math.round(bw * 0.4) - 6, H - 120, 2, -1); }
  // the crown: big masses high, smaller ones out on the limbs, gaps left between them
  const L = (x, y, rx, ry, k, b = 1) => lobe(img, x, y, rx, ry, seed * 13 + k, { b, size: 7 });
  L(cx, fork - 34, 60, 26, 9, 0); L(cx - 20, 54, 120, 46, 0); L(cx + 96, 80, 86, 38, 1); L(cx - 122, 100, 70, 34, 2); L(cx + 30, 30, 70, 24, 3, 2);
  L(cx - 150, fork - 30, 44, 20, 4, 0); L(cx + 160, fork - 46, 46, 20, 5, 0); L(cx - 60, fork - 70, 40, 18, 6, 0);
  hang(img, seed + 7, FOL, 0, 7, H - 44);
  outline(img, OL); return [img, cx, H - 2]; }
// The fallen giant's root plate at the bank where it stood (the room lays the trunk on from it: the picture's column 50
// is the bank's edge, its row 60 the ground): the plate of earth torn up on edge, the butt of the bole coming out of it
// and running down into the trunk that lies across the brook, the roots broken short and thick, earth still between them
export function rootplate() { const W = 86, H = 102, img = new Img(W, H), cx = 24, cy = 34, G = 60;
  // the roots first: short, thick, broken off; the earth goes over their feet
  for (const [x0, y0, x1, y1, w] of [[cx - 4, 10, cx - 15, 3, 8], [cx + 3, 7, cx + 9, 0, 7], [cx - 8, 22, cx - 21, 17, 8], [cx - 9, 38, cx - 22, 40, 8], [cx - 6, 52, cx - 19, 57, 7], [cx + 8, 12, cx + 18, 6, 6]]) branch(img, [[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2 - 1], [x1, y1]], w, 4, { R: RT, b: 2 });
  // the butt of the bole: out of the plate, down to the trunk lying at the ground line and on across the water
  for (let x = cx; x < W; x++) { const top = Math.round(26 + Math.max(0, x - cx - 6) * 0.62); if (top >= G) break; for (let y = top; y < G; y++) { const j = y - top; let t = j === 0 ? 5 : j < 3 ? 4 : 3; if (j > 2 && hash(Math.floor(x / 5), y >> 1, 31) < 0.18) t -= 1; img.px(x, y, idx(BK, t)); } }
  for (let x = 50; x < W; x++) for (let j = 0; j < 40; j++) { const v = (j + 0.5) / 40; let t = 3 + (v < 0.18 ? 1 : v < 0.45 ? 0 : v < 0.8 ? -1 : -2); if (hash(Math.floor(x / 5), j >> 1, 31) < 0.18 && v > 0.15 && v < 0.85) t -= 1; img.px(x, G + j, idx(BK, t)); }
  // the plate: earth and clods, lit on its east edge, stones still gripped in it
  img.ellipse(cx, cy, 13, 31, (x, y, u, v) => (y > G + 1 ? 0 : idx(EA, 2 + (u > 0.25 ? 1 : 0) + (v < -0.6 ? 1 : 0) - (v > 0.55 ? 1 : 0) - (hash(x >> 2, y >> 2, 4) > 0.78 ? 1 : 0))));
  for (const [dx, dy, rx, ry] of [[-11, -20, 6, 5], [-13, -3, 6, 6], [-12, 14, 6, 5], [2, -29, 6, 4], [-9, 24, 5, 4]]) img.ellipse(cx + dx, cy + dy, rx, ry, (x, y, u, v) => (y > G + 1 ? 0 : idx(EA, 2 + (v < -0.3 ? 1 : 0) - (v > 0.4 ? 1 : 0))));   // earth clinging between the roots
  for (const [dx, dy] of [[-4, -8], [5, -20], [2, 14]]) img.ellipse(cx + dx, cy + dy, 4, 3, (x, y, u, v) => idx(ST, 2 + (v < -0.2 ? 1 : 0)));
  outline(img, OL); return [img, 40, G + 2]; }

// ---------------------------------------------------------------- the river
// an alder leaning out over the water (about 320 tall): a slim dark stem, mossed on the moon side, small tiers of leaf
export function alder(seed, o = {}) { const W = 200, H = 330, img = new Img(W, H + (o.deep ?? 0)), s = seed % 2 ? 1 : -1, cx = W / 2 - s * 30, lean = (v) => s * (1 - v) * (1 - v) * 56;
  trunk(img, cx, 30, H - 2, 12, { wb: 22, seed, style: 'alder', lean }); roots(img, cx, H - 2, 22, { seed, n: 2, len: 16, rise: 14, b: 1, ext: o.ext, fall: o.fall });
  for (let k = 0; k < 7; k++) { const v = 0.04 + k * 0.1, x = cx + lean(v), y = 30 + (H - 32) * v, sd = k % 2 ? 1 : -1, len = 44 - k * 3;
    branch(img, [[x, y], [x + sd * len * 0.6, y - 6], [x + sd * len, y - 2]], 4, 2, { b: 1 }); lobe(img, x + sd * len * 0.8, y - 8, 26 - k, 9, seed * 7 + k, { R: FOL, b: 1, size: 4 }); }
  lobe(img, cx + lean(0), 22, 28, 14, seed * 7 + 9, { R: FOL, b: 2, size: 4 });
  outline(img, LF[0]); return [img, cx, H - 2]; }
// a weeping willow (about 250 tall, 280 wide): a thick leaning bole, limbs arching out, the withies hung to the ground
export function willow(seed, o = {}) { const W = 290, H = 256, img = new Img(W, H), cx = 130, r = rng(seed);
  const arcs = [[-1, 110, 70], [1, 130, 60], [-1, 60, 96], [1, 76, 100], [1, 30, 116]];
  for (const [s, dx, up] of arcs) branch(img, [[cx + 10, 120], [cx + 10 + s * dx * 0.45, 120 - up * 0.8], [cx + 10 + s * dx, 120 - up * 0.72]], 10, 3, { b: 2 });
  trunk(img, cx, 110, H - 2, 26, { wb: 40, seed, style: 'alder', lean: (v) => (1 - v) * 12 }); roots(img, cx, H - 2, 40, { seed, n: 2, len: 20, rise: 16 });
  knot(img, cx - 2, 180);
  const top = (x) => { const u = (x - 12) / (W - 24); return Math.round(26 + Math.pow(Math.abs(u - 0.5) * 2, 2) * 34 + Math.sin(x / 13) * 5); };
  if (!o.dead) { for (let x = 16; x < W - 16; x += 30) lobe(img, x + r() * 10, top(x) + 6, 24, 12, seed + x, { R: WIL, b: 2, size: 4 });
    withies(img, 14, W - 14, (x) => top(x) + 8, (x) => { const u = Math.abs((x - W / 2) / (W / 2)); return 120 + u * 70; }, seed, { R: WIL, b: 2, gap: 0.14 }); }
  else withies(img, 30, W - 30, (x) => top(x) + 14, () => 70, seed, { R: [BK[1], BK[1], BK[2], BK[3], BK[3]], b: 2, gap: 0.5 });
  outline(img, LF[0]); return [img, cx, H - 2]; }
// a pollard willow on the bank (about 130 tall): a fat stub, a head of knuckles, shoots straight up
export function pollard(seed) { const W = 120, H = 140, img = new Img(W, H), cx = 60;
  for (let k = 0; k < 15; k++) { const a = -Math.PI * (0.16 + (k / 14) * 0.68), len = 62 + hash(seed, k) * 34, ex = cx + Math.cos(a) * len * 0.8, ey = 70 + Math.sin(a) * len; branch(img, [[cx + Math.cos(a) * 12, 72], [ex, ey]], 3, 1, { R: WIL, b: 2 + (k % 3 ? 0 : 1) });
    for (let j = 0.4; j < 1; j += 0.17) { const x = cx + Math.cos(a) * len * 0.8 * j, y = 70 + Math.sin(a) * len * j; for (let i = 0; i < 4; i++) { img.px(x + (k % 2 ? i : -i), y + (i >> 1), WIL[3 + (i === 0 ? 1 : 0)]); img.px(x + (k % 2 ? i : -i), y + (i >> 1) + 1, WIL[2]); } } }
  trunk(img, cx, 70, H - 2, 30, { wb: 36, seed, style: 'alder' }); img.ellipse(cx, 72, 20, 12, (x, y, u, v) => idx(BK, 2 + (u > 0.3 ? 1 : 0) + (v < -0.4 ? 1 : 0) - (hash(x >> 2, y >> 2, seed) > 0.7 ? 1 : 0)));
  roots(img, cx, H - 2, 36, { seed, n: 1, len: 14, rise: 12 }); outline(img, LF[0]); return [img, cx, H - 2]; }

// ---------------------------------------------------------------- Gallows Hill
// a thorn bent east by the wind (about 120 tall)
export function thorn(seed) { const W = 170, H = 130, img = new Img(W, H);
  branch(img, [[40, H - 2], [46, H - 40], [70, H - 76], [110, H - 92]], 12, 4, { b: 2 }); branch(img, [[62, H - 66], [96, H - 70], [140, H - 82]], 5, 2, {}); branch(img, [[52, H - 50], [34, H - 78]], 4, 2, {});
  lobe(img, 104, H - 100, 50, 15, seed, { b: 1, size: 4 }); lobe(img, 140, H - 86, 26, 9, seed + 1, { b: 1, size: 4 }); lobe(img, 60, H - 92, 26, 10, seed + 2, { b: 0, size: 4 });
  outline(img, OL); return [img, 42, H - 2]; }
// The hanging tree (about 340 tall): a dead oak, its crown long gone. Two heavy limbs are the pack's perches (the room
// lays its ledges on them: one west, 80 px up (clear of his head); one east, 128 px up), and a third, higher, is held out over the road
// with the ropes still on it.
export function hangTree() { const W = 400, H = 346, img = new Img(W, H), cx = 150, bw = 56, G = H - 2;
  branch(img, [[cx + 8, G - 196], [cx + 70, G - 214], [cx + 150, G - 206], [cx + 226, G - 214]], 20, 7, { rim: true });      // the gallows limb
  branch(img, [[cx + 150, G - 206], [cx + 176, G - 250], [cx + 168, G - 290]], 8, 2, {}); branch(img, [[cx + 84, G - 212], [cx + 100, G - 262], [cx + 126, G - 292]], 7, 2, {});
  branch(img, [[cx - 4, G - 240], [cx - 50, G - 270], [cx - 104, G - 280]], 15, 4, {}); branch(img, [[cx - 50, G - 270], [cx - 62, G - 312], [cx - 46, G - 338]], 7, 2, {}); branch(img, [[cx - 88, G - 278], [cx - 124, G - 304]], 5, 2, {});
  branch(img, [[cx, G - 250], [cx + 12, G - 300], [cx + 2, G - 340]], 18, 4, {}); branch(img, [[cx + 10, G - 296], [cx + 44, G - 326]], 6, 2, {}); branch(img, [[cx + 6, G - 280], [cx - 24, G - 322]], 6, 2, {});
  // the perches: thick, nearly level, each with an elbow down to the bole
  branch(img, [[cx - 6, G - 56], [cx - 40, G - 72], [cx - 90, G - 72], [cx - 134, G - 74]], 18, 9, {}); branch(img, [[cx - 100, G - 72], [cx - 122, G - 100]], 5, 2, {});
  branch(img, [[cx + 6, G - 100], [cx + 36, G - 120], [cx + 80, G - 120], [cx + 116, G - 122]], 18, 9, {}); branch(img, [[cx + 90, G - 120], [cx + 110, G - 150]], 5, 2, {});
  trunk(img, cx, G - 256, G, bw * 0.78, { wf: (v) => bw * (0.78 + 0.22 * v) + (v > 0.82 ? Math.pow((v - 0.82) / 0.18, 2) * bw * 0.5 : 0), seed: 5, lean: (v) => Math.sin(v * 3) * 4 });
  roots(img, cx, G, bw * 1.4, { seed: 5, n: 3, len: 30, rise: 28 });
  img.ellipse(cx + 2, G - 150, 9, 15, (x, y, u, v) => (Math.hypot(u, v) > 0.76 ? idx(BK, u > 0 ? 4 : 1) : EA[0]));   // a hollow like a mouth
  knot(img, cx - 10, G - 80); knot(img, cx + 8, G - 210);
  for (const [x, len] of [[cx + 110, 56], [cx + 160, 84], [cx + 206, 44]]) noose(img, x, G - 202, G - 202 + len);
  for (let y = G - 204; y < G - 180; y++) { img.px(cx + 62, y, RT[3]); img.px(cx + 63, y, RT[1]); }   // one rope cut short
  crow(img, cx + 190, G - 218, true); crow(img, cx - 80, G - 288);
  outline(img, OL); return [img, cx, G]; }

// ---------------------------------------------------------------- the barrows
// a birch (h tall): a white stem with its black marks, a dark foot, drooping sprays of yellowed leaf, sky through them
export function birch(seed, h = 300) { const W = 150, img = new Img(W, h), cx = W / 2, lean = (v) => Math.sin(seed + v * 1.6) * 10 * (1 - v);
  for (let k = 0; k < 9; k++) { const v = 0.03 + k * 0.075 + hash(seed, k) * 0.02, x = cx + lean(v), y = 16 + (h - 18) * v, s = k % 2 ? 1 : -1, len = 34 + hash(seed, k + 20) * 26 - k;
    branch(img, [[x, y], [x + s * len * 0.5, y - 12], [x + s * len, y + 2]], 3, 1, { R: BIR, b: 1 });
    for (let i = 0.3; i < 1.05; i += 0.18) { const X = Math.round(x + s * len * i), Y = Math.round(y - 12 + Math.abs(i - 0.5) * 22), L = 10 + Math.floor(hash(k, Math.round(i * 10), seed) * 22);
      for (let j = 0; j < L; j++) { if (j % 5 === 4) continue; img.px(X + (j >> 3) * s, Y + j, BIRL[j % 10 < 5 ? 3 : 2]); if (j % 5 < 2) img.px(X + (j >> 3) * s + 1, Y + j, BIRL[4]); if (j % 5 === 2) img.px(X + (j >> 3) * s - 1, Y + j, BIRL[2]); } } }
  trunk(img, cx, 10, h - 2, 9, { wb: 15, seed, style: 'birch', lean });
  roots(img, cx, h - 2, 15, { seed, n: 1, len: 10, rise: 9, R: BIR, b: 1 });
  outline(img, BIR[0]); return [img, cx, h - 2]; }
// a yew (about 230 tall, 320 wide): a short bole of many stems grown together, a black crown in flat-bottomed pads
export function yew(seed) { const W = 330, H = 236, img = new Img(W, H), cx = W / 2, Y = [YEW[0], YEW[1], YEW[2], YEW[3], YEW[4], YEW[5]];
  for (const [s, dx, y] of [[-1, 110, 96], [1, 120, 90], [-1, 60, 60], [1, 50, 56]]) branch(img, [[cx, 150], [cx + s * dx * 0.5, y + 26], [cx + s * dx, y]], 14, 5, { R: RT, b: 2 });
  trunk(img, cx, 110, H - 2, 44, { wf: (v) => 44 + v * v * 30, seed, style: 'yew' }); roots(img, cx, H - 2, 66, { seed, n: 3, len: 26, rise: 22, R: RT, b: 2 });
  img.ellipse(cx - 6, H - 40, 6, 13, (x, y, u, v) => (Math.hypot(u, v) > 0.7 ? RT[1] : EA[0]));
  const P = (x, y, rx, ry, k, b = 1) => { mass(img, x, y, rx, ry, seed * 9 + k, { R: Y, b, size: 4.5, flat: true }); fringe(img, x, y, rx, ry * 0.7, seed * 9 + k + 50, { R: Y, b, top: true, n: 8 }); };
  P(cx, 84, 120, 44, 8, 1); P(cx - 106, 108, 54, 20, 0); P(cx + 112, 100, 58, 22, 1); P(cx - 50, 70, 60, 22, 2, 2); P(cx + 46, 62, 62, 24, 3, 2); P(cx, 32, 70, 24, 4, 2); P(cx - 130, 140, 30, 12, 5, 0); P(cx + 140, 134, 28, 12, 6, 0); P(cx, 96, 40, 14, 7, 0);
  outline(img, YEW[0]); return [img, cx, H - 2]; }

// ---------------------------------------------------------------- the blighted wood
// a burnt pine (h tall): a black pole, plated, its limbs burnt back to stubs, the top snapped
export function burntPine(seed, h = 300, o = {}) { const W = 130, img = new Img(W, h), cx = W / 2, r = rng(seed), top = 20 + Math.floor(r() * 20);
  for (let k = 0; k < 7; k++) { const v = 0.12 + k * 0.1 + r() * 0.04, y = top + (h - top) * v, s = k % 2 ? 1 : -1, len = 16 + r() * 30; branch(img, [[cx, y], [cx + s * len * 0.6, y + 2], [cx + s * len, y + 8 + r() * 6]], 5, 2, { R: CHAR, b: 1 + (s > 0 ? 1 : 0) }); }
  trunk(img, cx, top, h - 2, 16, { wb: 26, seed, style: 'char', rim: o.rim });
  for (let i = -8; i < 8; i++) { const hh = Math.floor(hash(i >> 1, 2, seed) * 16); for (let j = 0; j < hh; j++) img.px(cx + i, top - j, CHAR[i > 3 ? 2 : 1]); }
  roots(img, cx, h - 2, 26, { seed, n: 1, len: 14, rise: 12, R: CHAR, b: 1 });
  // a seam still alight low on the bole: a cluster, never a spark
  if (o.ember) for (const [i, j, c] of [[0, 0, 1], [1, 0, 2], [0, 1, 2], [1, 1, 3], [0, 2, 1], [1, 2, 2], [1, 3, 1]]) img.px(cx - 3 + i, h - 60 + j, EMB[c]);
  outline(img, CHAR[0]); return [img, cx, h - 2]; }
// a stump, cut or burnt: v 0 sawn (rings), 1 broken and charred, 2 a wide old oak stump with a sprout
export function stump(v) { const W = 70, H = 46, img = new Img(W, H), cx = W / 2, st = v === 1 ? 'char' : 'oak', w = v === 2 ? 40 : 26, hh = v === 2 ? 22 : 28;
  trunk(img, cx, H - hh, H - 2, w, { wb: w + 10, seed: 9 + v, style: st }); roots(img, cx, H - 2, w + 10, { seed: v + 2, n: 1, len: 14, rise: 12, R: st === 'char' ? CHAR : BK, b: st === 'char' ? 1 : 2 });
  if (v === 1) for (let i = 0; i < w; i++) { const k = Math.floor(hash(i >> 1, 1, 3) * 12); for (let j = 0; j < k; j++) img.px(cx - w / 2 + i, H - hh - j, CHAR[i > w * 0.6 ? 2 : 1]); }
  else img.ellipse(cx, H - hh, w / 2, 4, (x, y, u, v2) => idx(RT, Math.hypot(u, v2) > 0.85 ? 2 : (Math.floor(Math.hypot(u, v2) * 5) % 2 ? 4 : 5)));
  if (v === 2) { branch(img, [[cx + 12, H - hh], [cx + 16, H - hh - 16]], 2, 1, {}); leaves(img, cx + 17, H - hh - 18, 6, 4, 3, { n: 4, size: 2.4 }); }
  outline(img, st === 'char' ? CHAR[0] : OL); return [img, cx, H - 2]; }
