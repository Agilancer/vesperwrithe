// Cloister large pieces, part C: the bronze aviary, the garden pulpit, the lily pool.
import { Img, Shape, render, idx, hash, E, Z, Wd, I, Ea, DP, done, bx, cy, cH, ba, rod, ringF, hoop, rivets, M, BZ, VG, GR, LV, WT, veins, moss, lf, blade, bloom, chainV, chainS, cord, mblock, fluted, capital, ringArch, falls, pool, block, bellS } from './_large_kit.mjs';

// an aviary: a domed bronze cage on a stone drum, bars bowed in a drum and drawn to a crown ring with a bell, a little door, perches, doves
function aviary() {
  const W = 120, H = 188, img = new Img(W, H), cx = 60;
  mblock(img, 18, 168, 84, 20, 5, { seed: 4, course: 10, jw: 26, moss: 0.4 }); mblock(img, 12, 160, 96, 8, 6, { veins: false }); img.hline(12, 107, 160, M[7]);
  // the cage's inside: dim, with a hint of a painted wall behind, a bough and a bath
  for (let y = 36; y < 160; y++) { const hw = y < 80 ? Math.sqrt(Math.max(0, 1 - Math.pow((80 - y) / 44, 2))) * 40 : 40; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) img.px(x, y, E.deep[1 + (y > 120 ? 1 : 0) + (hash(x >> 2, y >> 2, 3) > 0.9 ? 1 : 0)]); }
  rod(img, 24, 132, 94, 122, Wd, 3, 3); for (const [x, y] of [[40, 126], [52, 128], [76, 124]]) lf(img, x, y - 3, 4, GR);
  rod(img, 30, 98, 70, 96, Wd, 3, 2);
  for (let y = 150; y < 160; y++) for (let x = 40; x < 80; x++) { const hw = 20 - Math.max(0, y - 156) * 1.5; if (Math.abs(x - 60) > hw) continue; img.px(x, y, y < 153 ? WT[3] : BZ[3]); } img.hline(42, 78, 150, E.glass[4]);
  // doves on the perches: a plump body, a tail, a head with a dot of eye
  for (const [x, y, d] of [[52, 124, 1], [80, 118, -1], [44, 92, 1]]) { for (let j = -4; j <= 4; j++) for (let i = -7; i <= 6; i++) { if ((i * i) / 49 + (j * j) / 16 > 1) continue; img.px(x + i, y + j, M[Math.max(3, 6 + (j < -1 ? 1 : j > 2 ? -2 : 0))]); } for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) img.px(x - d * (7 + i), y - 1 + j, M[4 - (i > 3 ? 1 : 0)]); for (let j = -3; j <= 1; j++) for (let i = 0; i < 4; i++) img.px(x + d * (5 + i / 2 | 0) + (d < 0 ? -2 : 0), y - 5 + j + 3, M[7]); img.px(x + d * 7, y - 4, DP[0]); img.px(x + d * 9, y - 3, E.gold[3]); }
  // bars: bowed verticals from the foot ring to the crown, horizontal hoops, a crown ring
  for (let k = -9; k <= 9; k++) { const xo = k * 4.4; for (let y = 36; y < 160; y++) { const hw = y < 80 ? Math.sqrt(Math.max(0, 1 - Math.pow((80 - y) / 44, 2))) : 1, x = Math.round(cx + xo * hw); if (y < 80 && Math.abs(k) * 4.4 * hw < 1.5 && y < 40) continue; img.px(x, y, BZ[k > 3 ? 4 : 3]); img.px(x + 1, y, BZ[2]); } }
  for (const [y, hw] of [[160, 40], [120, 40], [80, 40], [58, 36]]) { img.hline(cx - hw, cx + hw, y, BZ[4]); img.hline(cx - hw, cx + hw, y + 1, BZ[2]); img.hline(cx - hw, cx + hw, y + 2, BZ[3]); }
  // the door: an arched frame on the front with a latch
  for (let y = 116; y < 156; y++) { const hw = y < 126 ? 6 + (y - 116) * 0.3 : 9; img.px(Math.round(cx + 18 - hw), y, BZ[5]); img.px(Math.round(cx + 18 + hw), y, BZ[2]); img.px(Math.round(cx + 18 - hw) + 1, y, BZ[3]); } img.hline(cx + 9, cx + 27, 156, BZ[6]); img.px(cx + 24, 138, BZ[7 - 1]); img.px(cx + 25, 138, VG[2]);
  // crown: a ring, a finial, a bell hung from it
  for (let i = -5; i <= 5; i++) { img.px(cx + i, 34, BZ[6]); img.px(cx + i, 35, BZ[3]); }
  for (let y = 24; y < 34; y++) { img.px(cx, y, BZ[5]); img.px(cx + 1, y, BZ[4]); } ringF(img, cx, 22, 4, BZ, 5, 1); img.px(cx, 17, BZ[6]); img.px(cx + 1, 17, BZ[5]); img.vline(cx, 18, 20, BZ[4]);
  for (let y = 4; y < 16; y++) { const hw = y < 7 ? 1.5 + (y - 4) * 0.6 : 3.5 + (y - 7) * 0.5; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) img.px(x, y, BZ[Math.max(1, 4 + (x > cx + 1 ? 2 : x < cx - 2 ? -1 : 1) - (y > 13 ? 1 : 0))]); } img.px(cx, 16, BZ[5]); img.px(cx - 1, 0, 0);
  for (let x = 14; x < 106; x += 14) { img.px(x, 163, VG[2]); }
  veins(img, 18, 168, 84, 20, 3, 2);
  return { img: done(img) };
}

// a garden pulpit: four steps up to a stone bowl on a stem, a balustrade of quatrefoil panels, an arched back panel with a bell above, a book on the desk
function pulpit() {
  const W = 132, H = 172, img = new Img(W, H);
  for (let k = 0; k < 4; k++) { mblock(img, k * 13, H - 16 * (k + 1), 58 - k * 13, 16 * (k + 1), 5, { seed: k, veins: false, moss: 0.25 }); img.hline(k * 13, 57, H - 16 * (k + 1), M[7]); }
  // stem and bowl
  const sh = new Shape(W, H); sh.turn(84, [[H - 58, 24], [H - 52, 18], [H - 44, 12], [H - 36, 8], [H - 24, 7], [H - 16, 10], [H - 6, 10], [H, 16]], 1); render(img, sh, { 1: cy(M, 5) });
  for (let y = H - 58; y < H - 40; y += 4) img.hline(66, 102, y, M[3]); img.hline(60, 108, H - 58, M[7]); img.hline(76, 92, H - 24, M[7]);
  mblock(img, 56, H - 66, 56, 8, 6, { veins: false }); img.hline(56, 111, H - 66, M[7]);
  // balustrade panels with quatrefoils and a coping
  mblock(img, 56, H - 106, 56, 4, 6, { veins: false }); mblock(img, 56, H - 102, 56, 36, 5, { seed: 5 });
  for (const cx of [90, 104]) { for (const [dx, dy] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) img.px(cx + dx + i, H - 84 + dy + j, M[1]); img.px(cx, H - 84, M[2]); }
  for (const x of [60, 76, 92, 108]) { img.vline(x, H - 100, H - 68, M[2]); img.vline(x + 1, H - 100, H - 68, M[6]); }
  // a door-width opening in the pulpit's side at the stair head: 22 px wide, 38 tall, with a lintel
  for (let y = H - 104; y < H - 66; y++) for (let x = 57; x < 79; x++) img.px(x, y, E.deep[y < H - 90 ? 2 : 1]);
  mblock(img, 55, H - 110, 26, 6, 6, { veins: false }); for (const x of [55, 79]) img.vline(x, H - 104, H - 67, M[3]);
  // the back panel: an arched slab rising behind, tracery trefoil head, a bell on top
  mblock(img, 76, 36, 36, 60, 5, { seed: 7, course: 12, jw: 20 }); mblock(img, 72, H - 118, 44, 12, 5, { veins: false });
  for (let y = 18; y < 36; y++) { const hw = Math.sqrt(Math.max(0, 18 * 18 - (36 - y) * (36 - y))); for (let x = Math.round(94 - hw); x < Math.round(94 + hw); x++) img.px(x, y, M[x > 94 ? 6 : 4]); }
  mblock(img, 76, 36, 36, H - 36 - 118 + 12, 5, { seed: 8, course: 12, jw: 20, moss: 0.3 });
  for (const [cx, cyy] of [[88, 44], [100, 44], [94, 36]]) for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j < 9) img.px(cx + i, cyy + j + 4, M[1]);
  for (let y = 56; y < H - 118; y++) { img.vline(94, y, y, M[2]); } for (let y = 58; y < 62; y++) img.hline(86, 102, y, M[3]);
  for (let j = 0; j < 8; j++) { const hw = j < 3 ? 2 + j * 0.7 : 4 + (j - 3) * 0.5; for (let i = Math.round(-hw); i < Math.round(hw); i++) img.px(94 + i, 8 + j, BZ[Math.max(1, 4 + (i > 0 ? 1 : i < -1 ? -1 : 0))]); } img.vline(94, 2, 8, E.iron[3]); img.px(94, 16, BZ[5]);
  // the book: open on the desk with a ribbon, held by a brass clasp
  for (let x = 60; x < 104; x++) { img.px(x, H - 111, E.wax[x < 82 ? 1 : 2]); img.px(x, H - 110, E.wax[x < 82 ? 0 : 1]); img.px(x, H - 112, E.hall[x % 4 < 2 ? 3 : 2]); } img.vline(82, H - 113, H - 108, E.hall[1]); img.vline(78, H - 109, H - 98, E.glassV[3]); img.hline(62, 78, H - 111, E.wax[0]);
  moss(img, 56, H - 70, 60, 70, 4, 0.5);
  return { img: done(img) };
}

// a lily pool: a long pool at the level of the flags, edge stones at both ends, lily pads flat on the water and flowers rising; reeds and irises at one end, a stone frog on a rock
function lilyPool() {
  const W = 216, H = 100, img = new Img(W, H);
  mblock(img, 0, 78, 20, 22, 5, { seed: 2, moss: 0.4 }); mblock(img, 196, 78, 20, 22, 5, { seed: 3, moss: 0.4 }); img.hline(0, 19, 78, M[7]); img.hline(196, 215, 78, M[7]);
  // the water seen across the surface: a thin lit band edge-on, the dark pool below it, glints
  for (let y = 80; y < 100; y++) for (let x = 20; x < 196; x++) { const v = (y - 80) / 20, h = hash(x >> 2, y, 5); img.px(x, y, v < 0.15 ? (h > 0.55 ? E.glass[4] : WT[3]) : v < 0.45 ? WT[2] : v < 0.8 ? WT[1] : WT[0]); }
  for (let x = 24; x < 192; x += 11 + (x % 4)) img.hline(x, x + 3 + (x % 3), 82 + (x % 2), E.glass[5]);
  // pads: flat lenses on the water with a notch, lit on the right
  for (const [x, w] of [[30, 16], [54, 20], [86, 14], [108, 22], [138, 18], [162, 16], [176, 12]]) { for (let i = 0; i < w; i++) { const h = Math.round(Math.sin((i + 0.5) / w * Math.PI) * 3); for (let j = 0; j < h; j++) img.px(x + i, 80 - j, GR[3 + (i > w * 0.6 ? 1 : 0) + (j === h - 1 ? 1 : 0)]); img.px(x + i, 80, GR[2]); } img.px(x + (w >> 1), 79, LV[3]); }
  // lilies: a stalk, a cup of white petals fanned open, a gold heart
  for (const [x, hgt, s] of [[46, 14, 1], [80, 20, 2], [116, 12, 3], [130, 18, 4], [152, 10, 5], [170, 16, 6]]) { img.vline(x, 80 - hgt, 79, GR[2]); for (const d of [-1, 0, 1]) for (let j = 0; j < 7; j++) { const hw = (j < 4 ? j * 0.7 + 1 : 3 - (j - 4) * 0.5) * (d === 0 ? 1 : 0.8), px0 = x + d * (j > 2 ? 2 : 0); for (let i = Math.round(-hw); i <= Math.round(hw); i++) img.px(px0 + i, 80 - hgt - j + 3, E.wax[i > 0 ? 2 : j > 4 ? 0 : 1]); } img.px(x, 80 - hgt + 1, E.gold[3]); img.px(x + 1, 80 - hgt + 1, E.gold[2]); }
  // the reeds and irises at the left end: tall blades, brown cattail heads
  for (let k = 0; k < 18; k++) { const x = 4 + k * 3 + (k % 2), len = 38 + Math.round(hash(k, 1) * 46); blade(img, x, 78, len, (k % 2 ? 1 : -1) * 0.5, GR, 3 + (k % 3 === 0 ? 1 : 0), 2); if (k % 4 === 1) { for (let j = 0; j < 7; j++) { img.px(x, 78 - len - j + 2, Ea[3]); img.px(x + 1, 78 - len - j + 2, Ea[4]); } } }
  for (const [x, c] of [[9, 3], [18, 4]]) { for (let j = 0; j < 5; j++) img.hline(x - 2, x + 2, 24 + j, 0); for (let j = -2; j <= 2; j++) for (let i = -3; i <= 3; i++) if (i * i / 9 + j * j / 4 <= 1) img.px(x + i, 12 + j, E.glassV[c + (i > 0 ? 1 : 0) - (j > 0 ? 1 : 0)]); }
  // a stone frog on a rock near the right end, watching
  mblock(img, 184, 64, 22, 14, 4, { seed: 9, moss: 0.8 }); for (let j = -3; j <= 3; j++) for (let i = -5; i <= 5; i++) if (i * i / 25 + j * j / 10 <= 1) img.px(192 + i, 60 + j, M[Math.max(3, 5 + (j < 0 ? 1 : 0) + (i > 1 ? 1 : 0))]); img.px(190, 56, M[7]); img.px(194, 56, M[7]); img.px(190, 57, DP[0]); img.px(194, 57, DP[0]); img.hline(188, 196, 61, M[2]);
  veins(img, 0, 78, 216, 22, 4, 3);
  return { img: done(img) };
}
export const ITEMS = [
  { k: 'bronze_aviary', title: 'Domed bronze aviary with doves on a stone drum', at: 'floor', layer: 'back', paint: aviary },
  { k: 'garden_pulpit', title: 'Stone garden pulpit with steps, balustrade and a belfry panel', at: 'floor', layer: 'back', paint: pulpit },
  { k: 'lily_pool', title: 'Pool of lilies with reeds, irises and a stone frog', at: 'floor', layer: 'back', paint: lilyPool },
];
