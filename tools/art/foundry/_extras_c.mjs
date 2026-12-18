// The Foundry extras, part c: five columns and piers standing on the floor (roster in _extras_a.mjs), each a real support built as one,
// outlined, lit from the upper right, a contact shadow at its foot and one sign of use.
import { ex, bell, box, oak, endGrain, bricks, glaze, strap, rivet, nut, bar, hl, vl, rc, on, sh1, shade, contact, metalTone, H, cl, idx, vn,
  DP, FB, GZ, BZ, VG, LM, I, WD, ST, CH, E, Z } from './_extras_kit.mjs';

// buff firebrick (lampstone and flesh lights) for the pier, set against the olive of the older kit ramp; the buttress keeps the old olive
// (the kit's FB), so that it, the pier and the fire doors are three different bricks
const FBB = [E.bronze[0], E.lampstone[2], E.lampstone[3], Z.fleshC[2], E.lampstone[4], Z.fleshC[3], E.lampstone[5], E.lampstone[6]];
// a turned round body: rows y0..y1, half-width hw(j) about cx, banded across its width (metalTone), o.lit(j) adds per row (a fillet's top)
function turned(img, cx, y0, y1, hw, R, b, o = {}) { for (let y = y0; y <= y1; y++) { const r = hw(y - y0), x0 = Math.round(cx - r), x1 = Math.round(cx + r), d = o.row ? o.row(y - y0) : 0;
  for (let X = x0; X < x1; X++) { const u = (X + 0.5 - x0) / Math.max(1, x1 - x0); img.px(X, y, idx(R, b + metalTone(u) + d)); } } }

// ---- a firebrick pier: two plinth courses stepping out, a shaft of firebrick with two iron bands (each closed by a bolted lug on its right),
// corbelled out at the head under a coping; the heat has glazed it under the corbel; its left arris knocked away at barrow height
const firebrickPier = (img) => {
  const W = img.w, yb = img.h - 1, sx = 3, sw = W - 6;
  bricks(img, sx, 10, sw, yb - 19, { seed: 71, b: 2.6, oy: 2, R: FBB });
  shade(img, sx, 10, 2, yb - 19, -1); for (let y = 10; y < yb - 9; y++) sh1(img, sx + sw - 1, y, 1);
  // the knocked arris: a bite out of the left edge with the brick's paler body showing and its shadow under
  for (let j = 0; j < 9; j++) { const d = j < 2 ? j + 1 : j > 6 ? 9 - j : 3; for (let i = 0; i < d; i++) img.px(sx + i, yb - 34 + j, 0); img.px(sx + d, yb - 34 + j, FBB[j > 6 ? 2 : 5]); }
  // plinth: two courses of on-bed bricks stepping out, lit tops
  box(img, 1, yb - 9, W - 2, 5, FBB, 3, { hi: 2 }); box(img, 0, yb - 4, W, 5, FBB, 3, { hi: 2 }); for (const [x, y] of [[9, yb - 8], [21, yb - 8], [5, yb - 3], [17, yb - 3], [28, yb - 3]]) vl(img, x, y, 3, FBB[1]);
  // head: a corbel course stepping out and a coping over it, lit tops; glaze runs under the corbel where the furnace's breath comes round
  box(img, 1, 5, W - 2, 5, FBB, 3, { hi: 2 }); box(img, 0, 0, W, 5, FBB, 3, { hi: 2 }); for (const [x, y] of [[8, 6], [20, 6], [13, 1], [26, 1]]) vl(img, x, y, 3, FBB[1]);
  glaze(img, sx + 3, 10, sw - 6, 16, { seed: 13, n: 2 });
  // two iron bands at their own heights, each with its bolted lug standing off the right side
  for (const y of [34, 77]) { strap(img, sx - 1, y, sw + 2, 3, { b: 2 }); box(img, sx + sw + 1, y - 1, 2, 5, I, 2, { hi: 1 }); nut(img, sx + sw - 2, y, I, 3); img.px(sx + 4, y + 3, Z.rust[1]); }
  contact(img, 0, W - 1, yb + 1, { run: 3 });
};

// ---- a crane post: a squared oak post in an iron shoe bolted to a firebrick pad, two iron bands, a bolster across its head carried on iron
// knee braces, and over it the end of the crane's runway beam (end grain, a rail spiked on it). A ring stapled to it at hip height where
// the hand-line is made fast: the oak round it rubbed pale
const cranePost = (img) => {
  const W = img.w, yb = img.h - 1, px = 8, pw = 14;
  oak(img, px, 15, pw, yb - 28, { seed: 17, b: 3, knots: 2 });
  // runway beam end and rail on the bolster; the bolster; knee braces from post to bolster
  endGrain(img, 7, 3, 16, 8); box(img, 9, 0, 12, 3, I, 2, { hi: 2 }); vl(img, 7, 3, 8, WD[1]);
  oak(img, 1, 11, W - 2, 4, { seed: 5, b: 3, vert: false, knots: 0, check: false });
  // oak knees under the bolster's ends, pinned to the post: each a triangle, its sloped face looking up and out (lit on the right one)
  for (const dir of [-1, 1]) { const x0 = dir < 0 ? px - 1 : px + pw, span = 6; for (let j = 0; j < 10; j++) { const reach = Math.round(((10 - j) / 10) * span); for (let i = 0; i < reach; i++) img.px(x0 + dir * i, 15 + j, WD[i === reach - 1 ? (dir > 0 ? 4 : 2) : j === 0 ? 1 : 2]); } }
  img.px(px - 2, 17, I[4]); img.px(px + pw + 1, 17, I[4]);
  // bands
  for (const y of [42, 80]) { strap(img, px - 1, y, pw + 2, 3, { b: 2 }); rivet(img, px + 3, y, I, 2); rivet(img, px + pw - 4, y, I, 2); }
  // the hand-line ring on its staple, the oak rubbed pale round it
  const ry = yb - 30; for (let j = -3; j <= 4; j++) for (let i = -2; i <= 3; i++) { const X = px + 6 + i, Y = ry + j; if (Math.hypot(i - 0.5, j - 0.5) < 3.6) on(img, X, Y, WD[4]); }
  box(img, px + 5, ry - 1, 3, 2, I, 2, { hi: 1 }); for (const [i, j, t] of [[-1, 1, 3], [-2, 2, 2], [-2, 3, 2], [-2, 4, 1], [-1, 5, 1], [0, 6, 1], [1, 6, 2], [2, 5, 3], [3, 4, 4], [3, 3, 4], [3, 2, 3], [2, 1, 3]]) img.px(px + 5 + i, ry + j, I[t]);
  // the shoe and the pad
  box(img, px - 3, yb - 14, pw + 6, 9, I, 2, { hi: 2 }); nut(img, px - 1, yb - 11); nut(img, px + pw - 1, yb - 11); for (const x of [px - 3, px + pw + 2]) img.px(x, yb - 6, Z.rust[0]);
  bricks(img, 1, yb - 5, W - 2, 5, { seed: 23, b: 2.6, top: true }); img.px(px + 2, yb - 5, Z.rust[1]); img.px(px + 3, yb - 5, Z.rust[1]);
  contact(img, 1, W - 2, yb + 1, { run: 3 });
};

// ---- a bronze column the founders cast for their own hall: a stone plinth, a turned torus base, a shaft with a little swell, and for its
// capital a bell turned mouth up (its waist, sound bow and lip, the wires cast round it) under a square abacus. Old bronze: verdigris crusted on the faces that look up and run down from them; at hip height a patch
// rubbed bright by every hand that touches it for luck on the way to a pour
const bronzeColumn = (img) => {
  const W = img.w, yb = img.h - 1, cx = W / 2;
  box(img, 0, yb - 6, W, 7, ST, 3, { hi: 2 });
  turned(img, cx, yb - 12, yb - 7, (j) => [10, 12, 13, 13, 12, 11][j], BZ, 3, { row: (j) => (j === 0 ? 1 : j > 3 ? -1 : 0) });
  turned(img, cx, yb - 15, yb - 13, () => 8.5, BZ, 3, { row: (j) => (j === 0 ? 1 : 0) });
  const s0 = 23, s1 = yb - 16; turned(img, cx, s0, s1, (j) => 7.5 + 0.8 * Math.sin((j / (s1 - s0)) * Math.PI * 0.9 + 0.3), BZ, 3);
  turned(img, cx, s0 - 3, s0 - 1, () => 8.5, BZ, 3, { row: (j) => (j === 0 ? 1 : j === 2 ? -1 : 0) });
  bell(img, cx, 5, W - 2, 15, { inv: true, b: 3, max: 4, text: false, wires: [0.16, 0.2, 0.84, 0.88] });
  box(img, 0, 0, W, 5, BZ, 3, { hi: 2 });
  // verdigris: crust on the abacus top and the torus; runs down the shaft from the necking, fading; mottle on the left. The bell capital is
  // left clean so its flare and wires read
  for (let y = 0; y < yb - 6; y++) for (let x = 0; x < W; x++) { if (!img.a(x, y)) continue; const c = img.get(x, y); if (!BZ.includes(c)) continue;
    const u = x / W, run = vn(x * 0.9, y * 0.05, 31) > 0.6 && y > s0 - 4 && y < s0 + vn(x * 0.4, 2, 32) ** 1.5 * 34, crust = (y < 2 || (y > yb - 13 && y < yb - 9)) && vn(x * 0.4, y * 0.6, 33) > 0.4, mott = vn(x * 0.25, y * 0.12, 34) > 0.68 && u < 0.5;
    if (run || crust || mott) img.px(x, y, VG[cl((u > 0.55 && u < 0.9 ? 1 : 0) + (crust ? 1 : 0) + (y < 5 && crust ? 1 : 0) - (u < 0.3 ? 1 : 0), 0, 3)]); }
  // the bright patch at hip height: clean bronze, worn into the shaft's lit side, its edge ragged
  for (let y = yb - 44; y < yb - 30; y++) for (let x = Math.round(cx - 2); x < cx + 7; x++) { if (!img.a(x, y)) continue; const d = Math.hypot((x - cx - 2) / 3.6, (y - (yb - 37)) / 5.5) + (vn(x * 0.7, y * 0.7, 35) - 0.5) * 0.4; if (d < 1) img.px(x, y, BZ[d < 0.55 && x > cx ? 5 : 4]); }
  contact(img, 0, W - 1, yb + 1, { run: 3 });
};

// ---- a cast-iron column: a bolted base plate, a flared foot, a round shaft with the casting's parting line up it and a collar where the
// gallery beam once bolted on (its bolt holes empty), a flared cap under a square top plate. Barrows have scraped it bright low down
const ironColumn = (img) => {
  const W = img.w, yb = img.h - 1, cx = W / 2;
  box(img, 0, yb - 3, W, 4, I, 2, { hi: 2 }); nut(img, 2, yb - 5); nut(img, W - 5, yb - 5);
  turned(img, cx, yb - 13, yb - 4, (j) => 5.5 + (j / 9) ** 2 * 6, I, 2, { row: (j) => (j > 6 ? 1 : 0) });
  const s0 = 18, s1 = yb - 14; turned(img, cx, s0, s1, () => 5.5, I, 2);
  for (let y = s0 + 2; y < s1 - 2; y++) if (H(y >> 3, 2, 71) > 0.25) img.px(Math.round(cx - 2), y, I[1]);
  // the collar and its empty bolt holes
  turned(img, cx, 62, 66, (j) => [7.5, 8, 8, 8, 7.5][j], I, 2, { row: (j) => (j === 0 ? 2 : j === 4 ? -1 : 0) }); img.px(cx - 4, 64, DP[0]); img.px(cx + 3, 64, DP[0]);
  // the cap: a flare out to the top plate, the plate lit
  turned(img, cx, 8, s0 - 1, (j) => 5.5 + ((s0 - 9 - j) / 9) ** 2 * 6, I, 2, { row: (j) => (j < 2 ? 1 : 0) }); box(img, 0, 3, W, 5, I, 2, { hi: 2 }); box(img, 2, 0, W - 4, 3, I, 2, { hi: 1 });
  // barrow scrapes: short bright strokes, rising left to right, on the shaft and the flare, and rust where wet floors stand against the plate
  for (const [x, y, n] of [[cx - 3, yb - 19, 4], [cx - 1, yb - 23, 3], [cx + 1, yb - 15, 3]]) for (let k = 0; k < n; k++) on(img, Math.round(x + k), y - (k >> 1), I[5]);
  for (const x of [1, 6, 7, W - 9, W - 8, W - 2]) img.px(x, yb - 1, Z.rust[x % 2]);
  contact(img, 0, W - 1, yb + 1, { run: 3 });
};

// ---- a buttress against the furnace wall, seen face-on: three stages of firebrick stepping in, each offset weathered by a sloped course
// lit on its top; a round cast pattress plate on the middle stage, the end of the tie that carries the furnace's thrust into it. The heat once split
// the lowest stage: the crack follows the joints, and the founders packed it with loam
const buttress = (img) => {
  const W = img.w, yb = img.h - 1, st = [[0, W, yb - 42, yb], [4, W - 8, yb - 82, yb - 47], [8, W - 16, 0, yb - 87]];
  for (const [k, [x, w, y0, y1]] of st.entries()) { bricks(img, x, y0, w, y1 - y0 + 1, { seed: 81 + k, b: 2.6, oy: k, R: FB }); shade(img, x, y0, 1, y1 - y0 + 1, -1); for (let y = y0; y <= y1; y++) sh1(img, x + w - 1, y, 1); }
  // the weathering offsets: sloped courses from one stage's face back to the next (seen face-on, a band lit on its top, darker under)
  for (const [x, w, y] of [[0, W, yb - 46], [4, W - 8, yb - 86]]) for (let j = 0; j < 4; j++) { const ins = Math.round((j / 3) * 4); box(img, x + 4 - ins, y + j, w - 8 + 2 * ins, 1, FB, 3 + (j === 0 ? 2 : j === 1 ? 1 : 0), { hi: 0, lo: 0 }); }
  box(img, 8, 0, W - 16, 3, FB, 3, { hi: 2 });
  // the pattress plate: a round cast plate with a raised rim, lit on its upper right, its shadow on the brick below left, the tie's nut
  const pcx = W >> 1, pcy = yb - 66; for (let j = -5; j <= 6; j++) for (let i = -6; i <= 5; i++) { const d = Math.hypot(i + 0.5, j + 0.5); if (d < 5.6 && Math.hypot(i + 1.5, j - 0.5) >= 5.6) on(img, pcx + i, pcy + j, FB[1]); }
  for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const d = Math.hypot(i + 0.5, j + 0.5); if (d >= 5.6) continue; const l = (i + 0.5) * 0.6 - (j + 0.5) * 0.8; img.px(pcx + i, pcy + j, I[d > 4.4 ? (l > 0.5 ? 4 : l < -1 ? 1 : 3) : 2]); }
  nut(img, pcx - 1, pcy - 1);
  // the loam-packed crack: stepping along the bed and head joints of the lowest stage
  let x = 9, y = yb - 4; for (let k = 0; k < 9 && y > yb - 40; k++) { const run = 3 + Math.floor(H(k, 1, 83) * 5); for (let i = 0; i < run; i++) img.px(x + i, y, LM[k % 3 === 0 ? 3 : 2]); x += run; for (let j = 0; j < 5; j++) img.px(x, y - j, LM[2]); y -= 5; }
  glaze(img, 6, yb - 42, 26, 12, { seed: 17, n: 2 });
  contact(img, 0, W - 1, yb + 1, { run: 3 });
};

export const ITEMS = [
  ex('ex_firebrick_pier', 'A firebrick pier: two plinth courses stepping out, a banded shaft (each band closed by a bolted lug), a corbel course and coping at its head, heat glaze under the corbel, its left arris knocked away at barrow height', 'floor', 32, 126, firebrickPier),
  ex('ex_crane_post', 'A crane post: a squared oak post in a bolted iron shoe on a firebrick pad, two bands, a bolster on iron knee braces carrying the runway beam\'s end and rail; a hand-line ring stapled at hip height, the oak rubbed pale round it', 'floor', 30, 130, cranePost),
  ex('ex_bronze_column', 'A bronze column the founders cast for their hall: stone plinth, torus base, swelling shaft, a capital cast as a bell turned mouth up under the abacus; verdigris crusted on its upward faces and run down from them, a patch at hip height rubbed bright by hands touched to it for luck', 'floor', 30, 128, bronzeColumn),
  ex('ex_iron_column', 'A cast-iron column: bolted base plate, flared foot, round shaft with its casting seam, a collar with empty bolt holes where a gallery beam was, flared cap and top plate; scraped bright low down by barrows, rust at the plate', 'floor', 26, 130, ironColumn),
  ex('ex_furnace_buttress', 'A firebrick buttress against the furnace wall, face-on: three stages stepping in on weathered offsets, a round pattress plate holding the furnace tie, a heat crack in the lowest stage packed with loam along its joints', 'floor', 40, 124, buttress),
];
