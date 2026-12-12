// The doors: leaves of wood, metal and stone that the game turns in 3D on their hinges (src/doors.js), as the doors
// of the genre's PlayStation benchmark did. This file paints them flat, from the master ramps, the same way every
// other surface is painted; the game only maps them onto a slab and picks a band by how far the leaf has turned.
//
// A leaf is a slab D px wide, H px tall and T px thick (src/doorkinds.js says which kind hangs where, and how
// thick each is). Two pictures make it:
//   edge  T x H: the leaf seen edge-on. This IS the shut door: a flat 2D side view standing in its doorway.
//   face  D x H: the side that turns to us as it opens; u = 0 is the hinge side.
// Each comes in three light bands (0 deep shade, 1 shade, 2 as painted), every pixel moved along its OWN ramp, so a
// door turning in the light never leaves the palette. The light is the one light: upper front.
import { Img, Atlas } from './px.mjs';
import { ENV as E, FOES_DEAD as FD } from './palette.mjs';
import { idx, shifter, bellDevice } from './env.mjs';
import { KINDS } from '../../src/doorkinds.js';

const Wd = E.wood, I = E.iron, BZ = E.bronze, St = E.stone, M = E.marble, Hh = E.hall, GL = E.glass, G = E.gold, VG = E.verdigris, EB = FD.ebony, CP = E.carpet;
const RAMPS = [Wd, I, BZ, St, M, Hh, GL, G, VG, EB, CP];

// ---------------------------------------------------------------- furniture
// a dome rivet: two by two, lit corner up and to the west
const rivet = (img, x, y, R = I) => { img.px(x, y, idx(R, 5)); img.px(x + 1, y, idx(R, 4)); img.px(x, y + 1, idx(R, 3)); img.px(x + 1, y + 1, idx(R, 1)); };
// a block with a lit top and west arris and a shaded foot: R[b] in the middle
function slabOf(img, x, y, w, h, R, b, o = {}) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, j === 0 || i === 0 ? b + 1 : j === h - 1 || i === w - 1 ? b - 1 : b));
  if (o.line) for (let i = 0; i < w; i++) img.px(x + i, y + h, o.line);
}
// a sunk field: shaded under its top and west lips, lit along its foot
function sunk(img, x, y, w, h, R, b) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, j === 0 || i === 0 ? b - 2 : j === h - 1 || i === w - 1 ? b + 1 : b - 1));
}
// the one dark line round a leaf
const rim = (img, c) => { for (let x = 0; x < img.w; x++) { img.px(x, 0, c); img.px(x, img.h - 1, c); } for (let y = 0; y < img.h; y++) { img.px(0, y, c); img.px(img.w - 1, y, c); } };
// a strap hinge: a bar from the hinge edge that ends in a spear point
function strap(img, y, len, R = I) {
  for (let u = 0; u < len; u++) {
    const tip = u > len - 6, half = tip ? Math.max(0, 2 - (u - (len - 6)) / 2) : 2;   // the point narrows to one pixel
    for (let j = -2; j < 2; j++) { if (j < -half || j >= half) continue; img.px(u, y + j, idx(R, j === -2 ? 4 : j === 1 ? 1 : (u % 7 === 3 ? 4 : 3))); }
  }
  for (let j = -3; j < 3; j++) { img.px(len - 7, y + j, idx(R, j === -3 ? 4 : j === 2 ? 1 : 3)); img.px(len - 8, y + j, idx(R, j === 2 ? 1 : 2)); } // the collar before the point
  for (let u = 3; u < len - 9; u += 7) rivet(img, u, y - 1, R);
}
// a ring hanging from a boss, at the height of a hand
function ring(img, rx, ry, R = I) {
  for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) if ((i === 0 || i === 6 || j === 0 || j === 6) && !((i === 0 || i === 6) && (j === 0 || j === 6))) img.px(rx - 3 + i, ry + j, idx(R, j < 2 || i < 2 ? 5 : j > 4 || i > 4 ? 2 : 3));
  for (let j = -2; j < 1; j++) for (let i = -1; i < 2; i++) img.px(rx + i, ry + j - 1, idx(R, i < 0 || j < -1 ? 4 : 2));
}
// upright planks: a dark seam, then a lit edge, grain in short streaks (never single pixels)
function planks(img, x0, y0, x1, y1, R, b, PL = 6, seed = 0) {
  for (let y = y0; y < y1; y++) for (let u = x0; u < x1; u++) { const k = (u - x0) % PL; let c = k === PL - 1 ? b - 2 : k === 0 ? b + 1 : b;
    const g = (u * 13 + Math.floor((y + seed) / 9) * 7) % 23; if (k > 1 && k < PL - 2 && g < 3 && (y + u) % 9 < 4) c = b - 1;
    img.px(u, y, idx(R, c)); }
}
const hand = (H) => Math.round(H * 0.58);   // where a hand finds the ring or the latch

// ---------------------------------------------------------------- wood
// framed oak: four planks in stiles and rails, two strap hinges, a barred grille, the house bell in bronze, a ring
function oak(D, H) {
  const img = new Img(D, H), F = 3;
  slabOf(img, 0, 0, D, H, Wd, 4); planks(img, F + 1, F + 1, D - F - 1, H - F - 1, Wd, 3);
  for (let u = F; u < D - F; u++) { img.px(u, F, Wd[2]); } for (let y = F; y < H - F; y++) img.px(F, y, Wd[2]);          // the frame's shadow on the planks
  const gx = Math.round(D / 2) - 6, gy = 14, gw = 12, gh = 13;
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const fr = i === 0 || j === 0 || i === gw - 1 || j === gh - 1; img.px(gx + i, gy + j, fr ? I[j === 0 || i === 0 ? 4 : 1] : j < 3 ? I[0] : Wd[0]); }
  for (const bx of [gx + 3, gx + 6, gx + 9]) for (let j = 1; j < gh - 1; j++) { img.px(bx, gy + j, I[j === 1 ? 5 : 3]); img.px(bx + 1, gy + j, I[1]); }
  bellDevice(img, Math.round(D / 2) - 2, gy + gh + 3, BZ, 4);
  strap(img, 8, D - 3); strap(img, H - 10, D - 3); ring(img, D - 7, hand(H) + 4);
  rim(img, Wd[0]); return img;
}
// rough planks, ledged and braced: three ledges, a brace between each pair with its foot at the hinge, a latch
function batten(D, H) {
  const img = new Img(D, H); planks(img, 0, 0, D, H, Wd, 2, 7, 4);
  const ledges = [6, Math.round(H / 2) - 3, H - 12];
  for (let s = 0; s < 2; s++) { const y0 = ledges[s] + 6, y1 = ledges[s + 1]; for (let y = y0; y < y1; y++) { const u = Math.round(D - 7 - ((y - y0) * (D - 9)) / (y1 - y0)); for (let i = 0; i < 4; i++) img.px(u + i, y, idx(Wd, i === 0 ? 4 : i === 3 ? 1 : 3)); img.px(u + 4, y, Wd[1]); } }
  for (const ly of ledges) { slabOf(img, 1, ly, D - 2, 6, Wd, 3, { line: Wd[1] }); for (const u of [3, Math.round(D / 2) - 1, D - 5]) rivet(img, u, ly + 2); }
  // a thumb latch on the free side: a bar across a plate
  const ly = hand(H) + 6; slabOf(img, D - 9, ly - 3, 5, 9, I, 2); for (let i = 0; i < 9; i++) { img.px(D - 12 + i, ly, I[4]); img.px(D - 12 + i, ly + 1, I[1]); }
  rim(img, Wd[0]); return img;
}
// black panelled wood: raised fields in a moulded frame, a bronze knob on its plate, bronze butts
function panel(D, H) {
  const img = new Img(D, H); slabOf(img, 0, 0, D, H, EB, 3);
  const rows = H > 88 ? 4 : 3, m = 4, gap = 3, pw = Math.floor((D - 2 * m - gap) / 2), ph = Math.floor((H - 2 * m - (rows - 1) * gap) / rows);
  for (let r = 0; r < rows; r++) for (let c = 0; c < 2; c++) { const x = m + c * (pw + gap), y = m + r * (ph + gap);
    sunk(img, x, y, pw, ph, EB, 3); slabOf(img, x + 2, y + 2, pw - 4, ph - 4, EB, r === 0 ? 4 : 3);
    for (let j = 5; j < ph - 5; j += 4) for (let i = 4; i < pw - 5; i++) if ((i + j + c * 3) % 7 < 3) img.px(x + i, y + j, idx(EB, r === 0 ? 3 : 2)); }   // the figure of the wood, in short streaks
  const ky = hand(H); slabOf(img, D - 6, ky - 5, 4, 12, BZ, 3); slabOf(img, D - 7, ky - 2, 5, 5, BZ, 5); img.px(D - 5, ky + 4, BZ[0]); img.px(D - 5, ky + 5, BZ[0]);   // plate, knob, keyhole
  for (const hy of [9, H - 15]) { slabOf(img, 0, hy, 3, 7, BZ, 4); img.px(1, hy + 3, BZ[1]); }
  rim(img, EB[0]); return img;
}
// iron-bound oak: dark planks in an iron border, a lattice of studs, a great ring on an iron rose
function studded(D, H) {
  const img = new Img(D, H); planks(img, 0, 0, D, H, Wd, 2, 6, 2);
  const bands = [1, H - 6, ...(H > 70 ? [Math.round(H * 0.36), Math.round(H * 0.68)] : [Math.round(H / 2) - 2])];
  for (const by of bands) slabOf(img, 1, by, D - 2, 5, I, 3, { line: Wd[0] });
  for (let y = 1; y < H - 1; y++) { img.px(1, y, I[4]); img.px(2, y, I[2]); img.px(D - 3, y, I[3]); img.px(D - 2, y, I[1]); }
  for (const by of bands) for (let u = 4; u < D - 4; u += 6) rivet(img, u, by + 1);
  const free = bands.slice().sort((a, b) => a - b);
  for (let k = 0; k < free.length - 1; k++) { const y0 = free[k] + 8, y1 = free[k + 1] - 4; for (let y = y0, r = 0; y < y1; y += 7, r++) for (let u = 6 + (r % 2) * 3; u < D - 6; u += 6) rivet(img, u, y); }
  const ry = hand(H) + 2, rx = D - 9; for (let j = -4; j < 4; j++) for (let i = -4; i < 4; i++) if (Math.abs(i + 0.5) + Math.abs(j + 0.5) < 5) img.px(rx + i, ry + j, idx(I, i + j < -2 ? 4 : i + j > 2 ? 1 : 3));
  ring(img, rx, ry);
  rim(img, Wd[0]); return img;
}

// ---------------------------------------------------------------- metal
// riveted iron plate: three sheets lapped over each other, rivets down every seam, a bolt in its keeps
function iron(D, H) {
  const img = new Img(D, H), n = H > 88 ? 4 : 3, ph = Math.floor((H - 2) / n);
  for (let k = 0; k < n; k++) { const y = 1 + k * ph, h = k === n - 1 ? H - 1 - y : ph; slabOf(img, 1, y, D - 2, h, I, 2);
    for (let j = 6; j < h - 5; j += 5) for (let i = 5; i < D - 6; i++) if ((i * 3 + j + k * 5) % 11 < 4) img.px(1 + i, y + j, I[(i + k) % 9 < 4 ? 3 : 1]);   // the hammer's planishing, in streaks
    for (let u = 3; u < D - 3; u += 6) rivet(img, u, y + 2); }
  for (let y = 6; y < H - 5; y += 7) { rivet(img, 2, y); rivet(img, D - 4, y); }
  const by = hand(H); slabOf(img, D - 14, by, 13, 3, I, 4, { line: I[0] }); for (const kx of [D - 13, D - 6]) slabOf(img, kx, by - 2, 3, 7, I, 3); slabOf(img, D - 17, by - 1, 3, 5, BZ, 4);   // the bolt, its keeps, its bronze knob
  rim(img, I[0]); return img;
}
// a barred gate: uprights through two flat rails in a frame; you see the room through it. A lock box on the free side
function grille(D, H) {
  const img = new Img(D, H);
  for (let u = 4; u < D - 3; u += 5) for (let y = 1; y < H - 1; y++) { img.px(u, y, I[4]); img.px(u + 1, y, I[2]); }
  for (let y = 0; y < H; y++) { for (let i = 0; i < 3; i++) { img.px(i, y, I[i === 0 ? 0 : i === 1 ? 4 : 2]); img.px(D - 1 - i, y, I[i === 0 ? 0 : i === 1 ? 2 : 3]); } }
  for (let u = 0; u < D; u++) for (let i = 0; i < 3; i++) { img.px(u, i, I[i === 0 ? 0 : i === 1 ? 4 : 2]); img.px(u, H - 1 - i, I[i === 0 ? 0 : i === 1 ? 1 : 3]); }
  for (const ry of [Math.round(H * 0.3), Math.round(H * 0.72)]) { slabOf(img, 1, ry, D - 2, 4, I, 3, { line: I[0] }); for (let u = 4; u < D - 3; u += 5) { img.px(u, ry + 1, I[5]); img.px(u + 1, ry + 2, I[1]); } }
  for (let u = 4; u < D - 3; u += 5) { img.px(u, 3, I[5]); img.px(u + 1, 3, I[4]); }                                   // the bars' heads catch the light
  const ly = hand(H); slabOf(img, D - 10, ly - 4, 8, 10, I, 2, { line: I[0] }); img.px(D - 6, ly, I[0]); img.px(D - 6, ly + 1, I[0]); img.px(D - 7, ly, BZ[4]);
  for (const hy of [7, H - 12]) slabOf(img, 0, hy, 4, 6, I, 3);
  return img;
}
// cast bronze: a moulded border, the bell in a sunk field over two plain ones, bosses at the corners, and the green
// creeping up from the foot and down from every boss
function bronze(D, H) {
  const img = new Img(D, H); slabOf(img, 0, 0, D, H, BZ, 3);
  for (let y = 2; y < H - 2; y++) { img.px(2, y, BZ[1]); img.px(D - 3, y, BZ[4]); } for (let u = 2; u < D - 2; u++) { img.px(u, 2, BZ[1]); img.px(u, H - 3, BZ[4]); }
  const m = 5, top = Math.round(H * 0.34), rest = H - 2 * m - top - 3, fh = Math.floor((rest - 3) / 2);
  sunk(img, m, m, D - 2 * m, top, BZ, 3); bellDevice(img, D >> 1, m + Math.max(2, (top - 9) >> 1), BZ, 5);
  for (let k = 0; k < 2; k++) { const y = m + top + 3 + k * (fh + 3); sunk(img, m, y, D - 2 * m, fh, BZ, 3); slabOf(img, m + 3, y + 3, D - 2 * m - 6, fh - 6, BZ, 4); }
  for (const [bx, by] of [[2, 2], [D - 5, 2], [2, H - 5], [D - 5, H - 5]]) { slabOf(img, bx, by, 3, 3, BZ, 5); }
  // verdigris: clusters under the bosses and along the foot, never single pixels
  for (let u = 3; u < D - 3; u++) { const h = 2 + ((u * 7) % 5); for (let j = 0; j < h; j++) if ((u + j) % 4 !== 3) img.px(u, H - 3 - j - 1, VG[j === h - 1 ? 0 : j > 1 ? 1 : 2]); }
  for (const bx of [3, D - 5]) for (let j = 0; j < 7; j++) for (let i = 0; i < 2; i++) img.px(bx + i, 6 + j, VG[j > 4 ? 0 : 1]);
  ring(img, D - 8, hand(H) + 3, BZ);
  rim(img, BZ[0]); return img;
}
// an iron frame of leaded glass over a riveted kick plate: night-blue panes, a glint across each
function glazed(D, H) {
  const img = new Img(D, H); slabOf(img, 0, 0, D, H, I, 3);
  const kick = Math.round(H * 0.3), m = 3, gh = H - kick - m - 2, rows = Math.max(2, Math.round(gh / 16)), ph = Math.floor((gh - (rows - 1) * 2) / rows), pw = Math.floor((D - 2 * m - 2) / 2);
  for (let r = 0; r < rows; r++) for (let c = 0; c < 2; c++) { const x = m + c * (pw + 2), y = m + r * (ph + 2);
    for (let j = 0; j < ph; j++) for (let i = 0; i < pw; i++) { const d = i + j + c * 5 + r * 3; img.px(x + i, y + j, j === 0 || i === 0 ? GL[0] : d % 13 < 2 ? GL[3] : d % 13 < 4 ? GL[2] : GL[1]); }
    for (let i = 1; i < pw; i += 4) for (let j = 1; j < ph; j++) if (i > 1) img.px(x + i, y + j, I[1]); }                 // the leads
  const ky = H - kick; slabOf(img, 2, ky, D - 4, kick - 2, I, 2); for (let u = 4; u < D - 5; u += 6) { rivet(img, u, ky + 2); rivet(img, u, H - 6); }
  const ly = hand(H); slabOf(img, D - 5, ly - 4, 3, 10, BZ, 4); img.px(D - 4, ly + 3, BZ[0]);                             // a lever handle's plate
  for (let i = 0; i < 6; i++) { img.px(D - 9 + i, ly - 1, BZ[5]); img.px(D - 9 + i, ly, BZ[2]); }
  rim(img, I[0]); return img;
}
// black iron and blood-red: three crimson fields in a gilt border, the bell in gold, a spike at every crossing
function dread(D, H) {
  const img = new Img(D, H); slabOf(img, 0, 0, D, H, I, 2);
  for (let y = 2; y < H - 2; y++) { img.px(2, y, G[3]); img.px(D - 3, y, G[1]); } for (let u = 2; u < D - 2; u++) { img.px(u, 2, G[3]); img.px(u, H - 3, G[1]); }
  const m = 5, n = 3, gap = 4, fh = Math.floor((H - 2 * m - (n - 1) * gap) / n);
  for (let k = 0; k < n; k++) { const y = m + k * (fh + gap); sunk(img, m, y, D - 2 * m, fh, CP, 2);
    for (let j = 2; j < fh - 1; j += 3) for (let i = 2; i < D - 2 * m - 2; i++) if ((i + j * 2 + k) % 6 < 2) img.px(m + i, y + j, CP[0]);                // damask, in short dashes
    if (k < n - 1) for (let u = 4; u < D - 5; u += 7) rivet(img, u, y + fh + 1); }
  bellDevice(img, D >> 1, m + Math.max(1, (fh - 9) >> 1), G, 3);
  // the lord's lock: a gilt plate across the middle field, a dark keyhole
  const ly = m + fh + gap + (fh >> 1) - 3; slabOf(img, (D >> 1) - 5, ly, 10, 7, G, 2, { line: CP[0] }); img.px(D >> 1, ly + 2, I[0]); img.px(D >> 1, ly + 3, I[0]); img.px((D >> 1) - 1, ly + 2, I[0]); img.px(D >> 1, ly + 4, I[0]);
  for (const hy of [8, H - 14]) { slabOf(img, 0, hy, 9, 5, I, 4, { line: I[0] }); rivet(img, 2, hy + 1, G); rivet(img, 6, hy + 1, G); }
  rim(img, I[0]); return img;
}

// ---------------------------------------------------------------- stone
// what a stone leaf is cut like: a chamfered border, weathering in patches, chips out of the arris
function stoneLeaf(D, H, R, b, seed) {
  const img = new Img(D, H); slabOf(img, 0, 0, D, H, R, b);
  // weathering: worn patches two rows deep and a few pixels long, a lighter fleck under some of them
  for (let y = 4; y < H - 5; y += 5) for (let u = 3; u < D - 7; u += 4) { const h = (u * 7 + y * 13 + seed * 5 + ((u >> 2) * (y / 5 | 0)) % 5) % 19; if (h > 4) continue; const w = 3 + (h % 3), ox = (y * 3 + h) % 3;
    for (let i = 0; i < w && u + ox + i < D - 3; i++) { img.px(u + ox + i, y, idx(R, b - 1)); if (i > 0 && i < w - 1) img.px(u + ox + i, y + 1, idx(R, b - 1)); else if (h < 2) img.px(u + ox + i, y + 2, idx(R, b + 1)); } }
  for (let y = 1; y < H - 1; y++) { img.px(1, y, idx(R, b + 2)); img.px(D - 2, y, idx(R, b - 2)); } for (let u = 1; u < D - 1; u++) { img.px(u, 1, idx(R, b + 2)); img.px(u, H - 2, idx(R, b - 2)); }
  for (const [cx, cy, w, h] of [[D - 4, 9 + seed, 3, 3], [1, H - 16 - seed, 2, 4], [9 + seed, H - 4, 4, 3]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(cx + i, cy + j, idx(R, b - 2 + (j === h - 1 ? 2 : 0)));   // chips
  return img;
}
// a cut stone slab: a pointed arch incised in it, an iron ring let into the stone, iron pivots top and bottom
function slab(D, H) {
  const img = stoneLeaf(D, H, St, 4, 1), cx = (D - 1) / 2, ay = 7, r = (D - 12) / 2, foot = H - 9;
  for (let y = ay; y <= foot; y++) for (let u = 5; u < D - 5; u++) { const dy = Math.max(0, ay + r * 1.5 - y) / 1.5, d = Math.hypot(u - cx, dy), inside = d < r && y < foot; if (!inside) continue;
    const edge = d > r - 1.3 || u === 5 || u === D - 6 || y === foot - 1; if (edge) img.px(u, y, St[u < cx && y < foot - 1 ? 2 : y === foot - 1 || u > cx ? 6 : 2]); }
  for (let y = ay + Math.round(r * 1.5); y < foot - 1; y += 14) for (let u = 7; u < D - 7; u++) img.px(u, y, St[3]);                                  // the courses cut across the field
  ring(img, D - 9, hand(H) + 2);
  for (const hy of [3, H - 8]) slabOf(img, 0, hy, 5, 5, I, 3);
  rim(img, St[0]); return img;
}
// pale marble: two tall sunk fields, a vein wandering through each, bronze pivots and a bronze ring
function marble(D, H) {
  const img = stoneLeaf(D, H, M, 5, 0), m = 4, gap = 3, pw = Math.floor((D - 2 * m - gap) / 2);
  for (let c = 0; c < 2; c++) { const x = m + c * (pw + gap); sunk(img, x, m + 1, pw, H - 2 * m - 2, M, 5);
    for (let y = m + 4; y < H - m - 5; y++) { const v = x + 3 + Math.round((pw - 7) * (0.5 + 0.5 * Math.sin(y / 9 + c * 2.1))); if ((y + c * 4) % 11 < 8) { img.px(v, y, M[3]); if (y % 3 === 0) img.px(v + 1, y, M[3]); } } }
  for (const hy of [6, H - 12]) slabOf(img, 0, hy, 4, 6, BZ, 4);
  ring(img, D - 8, hand(H) + 2, BZ);
  rim(img, M[0]); return img;
}
// warm tomb stone: a cross with spread ends cut in relief, a row of dentils over it, an iron ring
function crypt(D, H) {
  const img = stoneLeaf(D, H, Hh, 4, 2), cx = D >> 1, top = 12, arm = Math.round(H * 0.3), foot = H - 10, half = Math.min(9, (D >> 1) - 4);
  for (let u = 4; u < D - 4; u += 4) slabOf(img, u, 4, 2, 3, Hh, 5);
  const bar = (x, y, w, h) => { slabOf(img, x, y, w, h, Hh, 5); for (let i = 0; i < w; i++) img.px(x + i, y + h, Hh[2]); for (let j = 0; j < h; j++) img.px(x + w, y + j, Hh[2]); };
  bar(cx - 2, top, 4, foot - top); bar(cx - half, arm, half * 2, 4);
  bar(cx - 4, top, 8, 2); bar(cx - 4, foot - 2, 8, 2); bar(cx - half, arm - 2, 2, 8); bar(cx + half - 2, arm - 2, 2, 8);
  ring(img, D - 7, hand(H) + 6);
  for (const hy of [3, H - 8]) slabOf(img, 0, hy, 5, 5, I, 3);
  rim(img, Hh[0]); return img;
}

// ---------------------------------------------------------------- the edge: the shut door, seen from the side
// End grain (or the plate's edge, or the stone's) between two dark arrises, lit down its room-side corner, with the
// leaf's ironwork wrapping round it where a hinge or a band comes to the edge.
const EDGE = {
  oak: { R: Wd, b: 3, bands: (H) => [[6, 4, I], [H - 12, 4, I]] },
  batten: { R: Wd, b: 2, bands: (H) => [[6, 6, Wd], [Math.round(H / 2) - 3, 6, Wd], [H - 12, 6, Wd]] },
  panel: { R: EB, b: 3, bands: (H) => [[9, 7, BZ], [H - 15, 7, BZ]] },
  studded: { R: Wd, b: 2, bands: (H) => [[1, 5, I], [H - 6, 5, I], ...(H > 70 ? [[Math.round(H * 0.36), 5, I], [Math.round(H * 0.68), 5, I]] : [[Math.round(H / 2) - 2, 5, I]])] },
  iron: { R: I, b: 2, bands: (H) => { const n = H > 88 ? 4 : 3, ph = Math.floor((H - 2) / n); return Array.from({ length: n - 1 }, (_, k) => [ph * (k + 1) - 1, 3, I]); } },
  grille: { R: I, b: 3, bands: (H) => [[7, 6, I], [H - 12, 6, I], [Math.round(H * 0.3), 4, I], [Math.round(H * 0.72), 4, I]] },
  bronze: { R: BZ, b: 3, bands: (H) => [[8, 6, BZ], [H - 14, 6, BZ]], foot: VG },
  glazed: { R: I, b: 3, bands: (H) => [[8, 5, BZ], [H - 13, 5, BZ]] },
  dread: { R: I, b: 2, bands: (H) => [[8, 5, G], [H - 14, 5, G], [Math.round(H / 2) - 2, 4, CP]] },
  slab: { R: St, b: 4, bands: (H) => [[3, 5, I], [H - 8, 5, I]], stone: 1 },
  marble: { R: M, b: 5, bands: (H) => [[6, 6, BZ], [H - 12, 6, BZ]], stone: 1 },
  crypt: { R: Hh, b: 4, bands: (H) => [[3, 5, I], [H - 8, 5, I]], stone: 1 },
};
function edge(kind, T, H) {
  const img = new Img(T, H), s = EDGE[kind], { R, b } = s;
  for (let y = 0; y < H; y++) for (let i = 0; i < T; i++) { let c = i === 1 ? b + 1 : i === T - 2 ? b - 1 : b;
    if (s.stone) { if (((y + 5) >> 2) % 6 === 0 && i > 1 && i < T - 2) c = b - 1; }                                // bedding lines in the stone, as short runs
    else if (i > 1 && i < T - 2 && (y >> 2) % 5 === 4) c = b - 1;                                                  // the grain's rings, or the hammer's laps
    img.px(i, y, idx(R, c)); }
  for (const [by, bh, BR] of s.bands(H)) for (let j = 0; j < bh; j++) for (let i = 1; i < T - 1; i++) img.px(i, by + j, idx(BR, BR === R ? (j === 0 ? b + 2 : j === bh - 1 ? b - 1 : b + 1) : j === 0 ? 4 : j === bh - 1 ? 1 : i === 1 ? 4 : 3));
  if (s.foot) for (let j = 0; j < 5; j++) for (let i = 1; i < T - 1; i++) if ((i + j) % 3) img.px(i, H - 2 - j, s.foot[j > 3 ? 0 : 1]);
  rim(img, R[0]); return img;
}

const FACE = { oak, batten, panel, studded, iron, grille, bronze, glazed, dread, slab, marble, crypt };
const shift = shifter(RAMPS);
const banded = (img, d) => { const o = new Img(img.w, img.h); for (let i = 0; i < img.d.length; i++) { const c = img.d[i]; o.d[i] = c >>> 24 ? shift(c, d) : 0; } return o; };
export const paintLeaf = (kind, D, H) => ({ face: FACE[kind](D, H), edge: edge(kind, KINDS[kind].T, H) });

// Every leaf the game can ask for: `leaves` is a list of { kind, D, H } (tools/bake.mjs gathers it from every doorway
// of every room with src/doorkinds.js leafOf). Frames <kind>_<D>x<H>_<face|edge>_<band>; meta.sizes lists the keys.
export function bakeDoors(leaves, atlas = new Atlas(1024)) {
  const sizes = [];
  for (const { kind, D, H } of leaves) { const key = `${kind}_${D}x${H}`; if (sizes.includes(key)) continue; sizes.push(key);
    for (const [p, img] of Object.entries(paintLeaf(kind, D, H))) for (let b = 0; b < 3; b++) atlas.add(`${key}_${p}_${b}`, banded(img, b - 2), { ox: 0, oy: 0 }); }
  return { atlas, meta: { sizes } };
}

// preview: node tools/art/door.mjs [out.png] [H] [D]   (every kind: its edge, then its face in each band, x4)
if (import.meta.url === `file://${process.argv[1]}`) {
  const H = +process.argv[3] || 64, D = +process.argv[4] || 28, S = 4, kinds = Object.keys(FACE), cell = D * 3 + 14 + 12, out = new Img(Math.ceil(kinds.length / 2) * cell * S, (H + 6) * 2 * S).clear(E.deep[2]);
  kinds.forEach((k, n) => { const { face, edge: ed } = paintLeaf(k, D, H); let x0 = (n >> 1) * cell + 3; const y0 = (n & 1) * (H + 6) + 3;
    for (const im of [ed, banded(face, -2), banded(face, -1), face]) { for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) { const c = im.get(x, y); if (c >>> 24) out.rect((x0 + x) * S, (y0 + y) * S, S, S, c); } x0 += im.w + 3; } });
  out.save(process.argv[2] || '/tmp/door.png'); console.log('wrote', process.argv[2] || '/tmp/door.png', kinds.join(' '));
}
