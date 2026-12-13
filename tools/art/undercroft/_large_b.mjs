// Undercroft LARGE, part B: cheese_press, cooper_bench, larder_wall, bread_oven.
import { Img, Shape, render, idx, hash, cylTone, E, Z, Wd, I, Ea, W, G, BR, GB, CP, Lt, St, HL, DP, FL, GS, done, bx, cy, cH, ba, block, cask, staved, bottle, crock, cheese, rope, ringF, rod, rivets, hoop, woven, beamH, postV, band, nail, peg, mug, candleAt, saucer, brick, bellG, bellS, ham, chainV, cord, strawHeap, boards } from './_scenery_kit.mjs';
import { L } from './_large_a.mjs';

// ---------------------------------------------------------------------------------------------------------------- the cheese press
function cheesePress() {
  const img = new Img(132, 126), F = 125;
  // two whey buckets and the sloped drain bed with its spout
  block(img, 8, 102, 116, 8, Wd, 4, { hi: 1 }); for (let x = 10; x < 122; x += 9) img.px(x, 104, Wd[3]); img.hline(8, 123, 102, Wd[5]);
  for (const x of [16, 104]) postV(img, x, 110, 8, 15, Wd, 3); block(img, 12, 120, 112, 3, Wd, 2);
  for (let x = 28; x < 100; x++) { img.px(x, 101, E.water[2]); img.px(x, 100, W[0]); }   // the whey channel along the bed
  block(img, 4, 98, 9, 5, Wd, 5); img.hline(4, 12, 99, E.water[3]); for (let y = 103; y < 112; y++) img.px(7, y, W[1 + (y % 2)]);
  staved(img, 8, 112, 125, 8, 7, { hoops: [0.3, 0.8], seed: 3, N: 4 }); img.hline(1, 15, 112, W[2]);
  // the uprights, tenoned into the bed, with braces to the cross beam
  postV(img, 24, 14, 10, 88, Wd, 3); postV(img, 98, 14, 10, 88, Wd, 3);
  rod(img, 24, 66, 38, 40, Wd, 3, 4); rod(img, 108, 66, 94, 40, Wd, 3, 4);
  beamH(img, 18, 24, 96, 14, Wd, 3, { grain: (i, j) => (hash(i >> 3, j, 5) > 0.8 ? -1 : 0) }); for (const x of [26, 100]) { img.px(x, 30, Wd[1]); img.px(x + 1, 30, Wd[1]); }
  // the screw: a stout wooden shaft turning in a boss in the beam, thread cut as diagonal bands
  for (let y = 8; y < 76; y++) for (let x = 54; x < 70; x++) { const u = (x - 54 + 0.5) / 16, th = ((y + Math.round((x - 54) * 0.5)) % 7); let t = 3 + Math.round(cylTone(u)) + (th < 2 ? 1 : th > 4 ? -2 : 0); if (y > 24 && y < 38 && false) t = 3; img.px(x, y, idx(Wd, t)); }
  block(img, 48, 22, 28, 4, Wd, 4); block(img, 48, 38, 28, 4, Wd, 3); // the nut's boss, above and below the beam
  // the lever bar through the screw head, with a stone weight roped at each end
  block(img, 52, 4, 20, 8, Wd, 4); beamH(img, 4, 6, 124, 5, Wd, 4); ringF(img, 62, 8, 0, Wd, 3, 1);
  for (const x of [8, 120]) { cord(img, x, 11, x, 34, Ea, 3); for (let j = 0; j < 16; j++) for (let i = 0; i < 17; i++) { const u = (i - 8) / 8.5, v = (j - 8) / 8.5; if (u * u + v * v > 1) continue; const l = u * 0.6 - v * 0.7; img.px(x - 8 + i, 32 + j, idx(St, 3 + (l > 0.5 ? 2 : l > 0.1 ? 1 : l < -0.4 ? -1 : 0) + (hash(i >> 1, j >> 1, 4) > 0.88 ? -1 : 0))); } }
  // the follower board and the cheese under it: a mould wrapped in linen, a pale rind swelling out between slats
  block(img, 36, 78, 52, 6, Wd, 4); img.hline(36, 87, 78, Wd[5]); for (let y = 76; y < 79; y++) img.px(61, y, Wd[2]);
  for (let j = 0; j < 18; j++) for (let i = 0; i < 44; i++) { const e = Math.abs((i + 0.5) / 44 * 2 - 1); const bulge = 1 - e * e * 0.03; let t = 3 + (i < 3 ? -1 : i > 38 ? 1 : 0); const slat = (i % 7 === 3); img.px(40 + i, 84 + j, slat ? idx(Wd, 2) : idx(GB, 3 + (j < 2 ? 1 : 0) + (i > 34 ? 1 : 0) - (j > 15 ? 1 : 0))); }
  for (const y of [86, 96]) for (let x = 40; x < 84; x++) img.px(x, y, Wd[2]);
  for (let x = 42; x < 82; x += 5) img.px(x, 94, GB[1]);
  img.px(60, 98, W[2]); img.px(61, 99, W[1]);
  // a stack of ripened cheeses on the bed, at the right
  cheese(img, 94, 90, 30, 11, { R: BR, b: 3 }); cheese(img, 98, 82, 24, 8, { R: Ea, b: 4, cut: 8, holes: [[7, 4]] });
  // a drip of whey from the follower
  for (let y = 84; y < 100; y += 6) img.px(40, y, W[2]);
  return done(img);
}

// ---------------------------------------------------------------------------------------------------------------- the cooper's bench
function cooperBench() {
  const img = new Img(166, 104), F = 103;
  // the bench: a thick top 8 high at 38, with a front vice and a tail vice, trestle-braced legs, a low shelf of staves
  for (const x of [10, 102]) { postV(img, x, 52, 9, 50, Wd, 3); postV(img, x + 18, 52, 9, 50, Wd, 3); }
  block(img, 8, 88, 118, 4, Wd, 3); for (let k = 0; k < 14; k++) { const x = 16 + k * 7; block(img, x, 80, 5, 8, Wd, 3 + (k % 3 === 0 ? 1 : 0)); }   // staves racked on the lower shelf
  for (let x = 14; x < 120; x += 8) { img.px(x, 83, Wd[1]); }
  beamH(img, 2, 40, 132, 12, Wd, 3, { grain: (i, j) => (hash(i >> 3, j, 4) > 0.84 ? -1 : 0) }); img.hline(2, 133, 40, Wd[5]); for (const x of [30, 62, 98]) { img.px(x, 44, Wd[1]); img.px(x + 1, 44, Wd[1]); }
  block(img, 4, 52, 128, 5, Wd, 3);
  // the front vice at the left: a jaw and a big screw with a tommy bar
  block(img, 12, 44, 8, 18, Wd, 4); block(img, 20, 54, 13, 5, Wd, 3); block(img, 33, 52, 4, 9, Wd, 5); rod(img, 36, 56, 52, 56, Wd, 4, 3); block(img, 52, 50, 3, 13, Wd, 4); img.px(53, 56, I[4]);
  // on the bench: a jointer plane, an adze, a croze, a bung mallet, an iron driver, a pile of shaved staves
  block(img, 46, 33, 40, 7, Wd, 4, { hi: 1 }); block(img, 52, 29, 5, 5, Wd, 3); block(img, 52, 38, 28, 2, I, 4); img.px(76, 34, I[5]);
  for (let j = 0; j < 10; j++) for (let i = 0; i < 12; i++) { const d = j; img.px(96 + i, 26 + j - (i > 6 ? 0 : 0), j > 6 ? I[1] : I[3 + (j < 2 ? 2 : j < 4 ? 1 : 0)]); } rod(img, 100, 38, 128, 30, Wd, 4, 3); block(img, 92, 36, 10, 4, I, 4);
  block(img, 104, 14, 12, 12, Wd, 4); img.hline(104, 115, 14, Wd[5]); img.hline(104, 115, 18, Wd[2]); img.hline(104, 115, 22, Wd[2]); rod(img, 110, 26, 110, 39, Wd, 3, 3);
  // the half-staved cask beside the bench: staves splayed from the truss hoop at the foot, a rope windlass drawing the top together
  const cx = 146, yb = 102;
  img.px(0, 0, 0);
  const stv = 8;
  for (let j = 0; j < 58; j++) { const t = j / 57, hw = 12 + 10 * t; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) img.px(x, yb - j, E.deep[1 + (x > cx ? 1 : 0)]); }
  for (let s = 0; s < stv; s++) { const f = (s + 0.5) / stv * 2 - 1;
    for (let j = 0; j < 58; j++) { const t = j / 57, hw = 12 + 10 * t, xc = cx + f * hw, x0 = Math.round(xc - 2), y = yb - j; for (let q = 0; q < 4; q++) img.px(x0 + q, y, idx(Wd, 3 + (q === 3 ? 1 : q === 0 ? -1 : 0) + (f > 0.3 ? 1 : 0) + (j > 56 ? 1 : 0) + (s % 3 === 1 ? 1 : 0))); } }
  for (const [y, w, hb] of [[96, 14, 3], [97, 14, 4]]) for (let x = cx - w; x < cx + w; x++) img.px(x, y, I[hb + (x > cx ? 1 : 0)]);
  for (let x = cx - 14; x < cx + 14; x++) { img.px(x, 74, Ea[3 + (x % 2)]); img.px(x, 75, Ea[2]); }   // the rope windlass round the top
  block(img, cx + 12, 66, 4, 14, Wd, 5); rod(img, cx + 14, 68, cx + 24, 60, Wd, 4, 2);
  // fire in an iron basket inside: glowing coals between the staves at the foot
  for (let x = cx - 6; x < cx + 6; x++) { img.px(x, 92, FL[x % 3 === 0 ? 2 : 1]); img.px(x, 93, FL[0]); }
  // shavings around
  for (const [x, y] of [[46, 102], [62, 101], [76, 102], [126, 102]]) { img.px(x, y, Wd[5]); img.px(x + 1, y - 1, Wd[4]); img.px(x + 2, y, Wd[5]); }
  return { img: done(img), flames: [[cx, 91]] };
}

// ---------------------------------------------------------------------------------------------------------------- the larder wall
function larderWall() {
  const img = new Img(144, 156), F = 155;
  // the carcase: planked back, two stiles, three shelves, a cupboard below with two doors and two drawers
  boards(img, 8, 14, 128, 104); block(img, 4, 8, 6, 148, Wd, 3, { hi: 1 }); block(img, 134, 8, 6, 148, Wd, 3, { hi: 1 });
  for (let x = 12; x < 134; x += 12) for (let y = 16; y < 116; y++) if (hash(x, y >> 3, 3) > 0.45) img.px(x, y, Wd[2]);
  block(img, 0, 2, 144, 8, Wd, 4); img.hline(0, 143, 2, Wd[5]); for (let x = 4; x < 140; x += 5) img.px(x, 6, Wd[2]); block(img, 6, 10, 132, 4, Wd, 3);
  bellG(img, 71, 0, Wd, 6);
  const shelfY = [50, 84, 118];
  for (const y of shelfY) { block(img, 4, y, 136, 5, Wd, 4); img.hline(4, 139, y, Wd[5]); for (let x = 10; x < 136; x += 22) img.px(x, y + 3, Wd[2]); }
  // row 1: five crocks, linen tied on two, a skimming bowl, onions hung from the cornice
  const c1 = [[18, 24, 9, Ea, 4], [38, 28, 11, E.hall, 3], [60, 20, 8, Ea, 3], [82, 30, 12, Ea, 4], [108, 24, 10, E.hall, 3]];
  for (const [cx, h, hw, R, b] of c1) crock(img, cx, 50 - h, h, hw, { R, b, lip: 0 });
  for (const x of [38, 108]) { for (let xx = x - 10; xx < x + 10; xx++) { const e = Math.abs(xx - x) / 10; const y0 = 50 - (x === 38 ? 28 : 24) - 2 + Math.round(e * e * 2); for (let y = y0; y < y0 + 5; y++) img.px(xx, y, GB[(xx + y) % 5 < 2 ? 3 : 2 + (xx > x ? 1 : 0)]); } }
  for (let x = 120; x < 134; x++) { const e = Math.abs(x - 127) / 7, h = Math.round(5 * (1 - e * e)); for (let y = 49 - h; y < 50; y++) img.px(x, y, idx(BR, 3 + (x > 127 ? 1 : 0) - (y > 47 ? 1 : 0))); }
  for (let k = 0; k < 4; k++) { const x = 66 + k * 4; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const u = i - 1.5, v = j - 1.5; if (u * u + v * v > 3) continue; img.px(x + i, 14 + j, idx(E.bronze, 3 + (u > 0 && v < 0 ? 1 : 0))); } img.px(x + 2, 13, Ea[3]); }
  // row 2: glass jars of preserves, red, amber and green, cloth caps tied; a ham hung on a hook at the right edge
  for (let k = 0; k < 6; k++) { const x = 11 + k * 14, h = 14 - (k % 3) * 2, R = [CP, E.bronze, GS, CP, E.bronze, GS][k], b = [3, 4, 3, 2, 3, 3][k];
    for (let j = 0; j < h; j++) for (let i = 0; i < 11; i++) { const e = (i + 0.5) / 11; const u = e * 2 - 1; img.px(x + i, 84 - h + j, j < 3 ? idx(E.glass, 3 + (u > 0.3 ? 1 : 0)) : idx(R, b + (u > 0.35 ? 1 : u < -0.5 ? -1 : 0) + (hash(i, j >> 1, k) > 0.85 ? 1 : 0))); }
    for (let i = 0; i < 11; i++) { img.px(x + i, 84 - h - 1 + 0, GB[3]); img.px(x + i, 84 - h + 1, i % 3 ? GB[2] : GB[4]); } img.px(x + 1, 84 - h + 4, E.glass[5]); img.px(x + 1, 84 - h + 5, E.glass[4]); }
  // row 3: three cheeses in a pile, a loaf on a board, a butter crock with a wooden paddle, a bowl of eggs
  cheese(img, 10, 105, 32, 13, { R: BR, b: 3, cut: 9, holes: [[8, 5], [14, 8]] }); cheese(img, 14, 94, 26, 11, { R: Ea, b: 4 });
  block(img, 52, 112, 30, 6, Wd, 4); for (let j = 0; j < 9; j++) for (let i = 0; i < 24; i++) { const u = (i - 11.5) / 12.5, v = (j - 8) / 9; if (u * u + v * v > 1) continue; img.px(55 + i, 103 + j, idx(BR, 4 + (u > 0.2 && v < -0.1 ? 1 : 0) - (v > 0.55 ? 1 : 0))); } for (const x of [60, 66, 72]) img.px(x, 106, BR[2]);
  crock(img, 98, 96, 22, 10, { R: E.hall, b: 3, lip: 0 }); rod(img, 109, 112, 116, 100, Wd, 4, 2); block(img, 112, 96, 8, 5, Wd, 4);
  for (const x of [124, 130, 127]) { for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const u = (i - 2) / 2.5, v = (j - 2) / 2.5; if (u * u + v * v > 1) continue; img.px(x + i - 3, 113 - (x === 127 ? 4 : 0) + j - 2, W[1 + (u > 0.2 && v < 0.2 ? 1 : 0)]); } }
  // the cupboard: double doors with iron strap hinges and a latch, two drawers above, a plinth
  block(img, 8, 123, 128, 4, Wd, 3);
  for (let k = 0; k < 2; k++) { const x = 8 + k * 64; block(img, x, 128, 62, 24, Wd, 3, { hi: 1 }); block(img, x + 4, 131, 54, 18, Wd, 4, { hi: 1 }); for (let i = 6; i < 56; i += 4) img.vline ? 0 : 0; for (let y = 133; y < 148; y++) for (let i = 8; i < 58; i += 8) img.px(x + i, y, Wd[3]); for (const hy of [133, 144]) { block(img, x + (k ? 38 : 4), hy, 20, 2, I, 3); } block(img, x + (k ? 6 : 52), 138, 3, 6, I, 4); }
  for (let x = 6; x < 138; x++) img.px(x, 152, Wd[1]); block(img, 6, 152, 132, 4, Wd, 2);
  return done(img);
}

// ---------------------------------------------------------------------------------------------------------------- the bread oven
function breadOven() {
  const W0 = 156, H0 = 124, img = new Img(W0, H0);
  const cx = 78, base = 74;
  // the hearth base: brick, an arched wood store beneath holding faggots, a sill projecting at the oven's mouth level
  brick(img, 6, base, 144, 46, { R: HL, b: 3, ch: 5, bw: 11, seed: 3 });
  for (let y = 82; y < 120; y++) for (let x = 24; x < 132; x++) { const dx = x + 0.5 - 78, top = 94 - Math.sqrt(Math.max(0, 54 * 54 - dx * dx)) * 0.36; if (y > top && y < 120) img.px(x, y, y < top + 3 ? E.deep[0] : E.deep[1]); }
  for (let k = 0; k < 6; k++) for (let q = 0; q < 16; q++) { const x = 25 + q * 7 + (k % 2) * 3.5, y = 114 - k * 5.6; if (y < 95 + Math.abs(x - 78) * 0.25 - 1 || x > 128 || x < 26) continue;
    for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const d = Math.hypot(i, j); if (d > 3.3) continue; const l = (i - j) / (d * 1.4 + 0.01); img.px(Math.round(x) + i, Math.round(y) + j, d > 2.5 ? idx(Wd, 1 + (l > 0.3 ? 1 : 0)) : d < 1 ? Wd[3] : idx(Wd, 4 + (l > 0.3 ? 1 : 0) - (d > 1.6 && d < 2.1 ? 1 : 0) + ((q + k) % 4 === 0 ? 1 : 0))); } }
  for (const y of [101, 108]) for (let x = 27; x < 129; x += 1) if (img.a(x, y) && (x % 9) < 2) img.px(x, y, Ea[3]);
  for (let x = 20; x < 136; x++) { const dx = x + 0.5 - 78, top = 94 - Math.sqrt(Math.max(0, 54 * 54 - dx * dx)) * 0.36; if (Math.abs(dx) < 54) { img.px(x, Math.round(top) - 1, HL[6]); img.px(x, Math.round(top) - 2, HL[4]); } }
  block(img, 2, 70, 152, 6, HL, 5); img.hline(2, 153, 70, HL[7]); for (let x = 6; x < 150; x += 14) img.px(x, 73, HL[3]);
  block(img, 2, 119, 152, 5, HL, 3);
  // the dome: brick courses curving over, lit from the upper right, soot above the mouth
  for (let y = 4; y < base; y++) for (let x = 0; x < W0; x++) { const dx = (x + 0.5 - cx) / 66, dy = (y + 0.5 - base) / 70; const r2 = dx * dx + dy * dy; if (r2 > 1) continue; const course = Math.floor((base - y) / 5), off = (course % 2) * 6, bi = Math.floor((x + off) / 12), pi = (x + off) - bi * 12, inC = (base - y) % 5;
    let t = 3 + (dx > 0.4 ? 2 : dx > 0 ? 1 : dx < -0.55 ? -1 : 0) + (dy < -0.7 ? 1 : 0) + (hash(bi, course, 9) > 0.72 ? 1 : hash(bi, course, 10) < 0.2 ? -1 : 0); if (inC === 0 || pi === 0) t = 1 + (dx > 0.3 ? 1 : 0); else if (inC === 4) t += 1; if (r2 > 0.93) t -= 1; img.px(x, y, idx(HL, t)); }
  // chimney crown
  block(img, 70, 0, 16, 8, HL, 4); block(img, 68, 6, 20, 3, HL, 5);
  // the mouth: a round-headed opening, a deep black well with a bed of embers and ash, soot above it
  for (let y = 36; y < 71; y++) for (let x = 52; x < 106; x++) { const dx = x + 0.5 - 78, ty = 54 - Math.sqrt(Math.max(0, 26 * 26 - dx * dx)) * 0.9; if (Math.abs(dx) >= 26 || y < ty) continue; img.px(x, y, y < 46 ? E.deep[0] : y < 64 ? E.deep[1] : E.earth[0]); }
  for (let x = 54; x < 104; x++) { const k = hash(x >> 1, 4); img.px(x, 69, FL[k > 0.6 ? 2 : 1]); img.px(x, 68, k > 0.7 ? FL[1] : FL[0]); img.px(x, 70, FL[0]); } for (let x = 58; x < 100; x += 6) { img.px(x, 67, FL[2]); img.px(x + 1, 67, FL[1]); }
  for (let y = 26; y < 40; y++) for (let x = 56; x < 100; x++) { const dx = x + 0.5 - 78; if (hash(x >> 1, y >> 1, 3) > 0.7 - (36 - Math.abs(y - 36)) * 0.01 && Math.abs(dx) < 24 - (y - 26) * 0.2) img.px(x, y, E.earth[1]); }
  // arch ring of dressed stone
  for (let y = 24; y < 72; y++) for (let x = 44; x < 112; x++) { const dx = x + 0.5 - 78, ty = 54 - Math.sqrt(Math.max(0, 26 * 26 - dx * dx)) * 0.9, ty2 = 54 - Math.sqrt(Math.max(0, 33 * 33 - dx * dx)) * 0.9 - 2; if (y >= ty - 0.5 && Math.abs(dx) < 26.5) continue; if (Math.abs(dx) < 33 && y >= ty2 && (y < ty || Math.abs(dx) >= 26)) { if (y < 71) { const k = Math.floor((Math.atan2(y - 54, dx)) * 5); img.px(x, y, idx(HL, 5 + (k % 2 ? 0 : 1) - (Math.abs(dx) > 30 ? 1 : 0) + (dx > 12 ? 1 : 0))); } } }
  for (let x = 46; x < 110; x++) { img.px(x, 71, HL[1]); }
  // an iron oven door standing at the side, with a ring handle and a sliding vent
  block(img, 112, 40, 26, 30, I, 3, { hi: 1 }); for (let y = 42; y < 68; y += 6) img.hline(114, 135, y, I[4]); ringF(img, 125, 56, 4, I, 4, 1); block(img, 118, 46, 14, 2, I, 2); rivets(img, [[115, 43], [134, 43], [115, 65], [134, 65]]);
  // loaves cooling on the sill at the left, a wooden peel leaning at the right with a bread paddle head
  for (const [x, w] of [[10, 14], [26, 12], [41, 14]]) for (let j = 0; j < 8; j++) for (let i = 0; i < w; i++) { const u = (i - w / 2 + 0.5) / (w / 2), v = (j - 7) / 8; if (u * u + v * v > 1) continue; img.px(x + i, 62 + j, idx(BR, 4 + (u > 0.2 && v < -0.2 ? 1 : 0) - (v > 0.5 ? 1 : 0))); }
  for (const x of [14, 30, 46]) { img.px(x, 64, BR[2]); img.px(x + 3, 65, BR[2]); }
  rod(img, 146, 118, 138, 6, Wd, 4, 3); for (let j = 0; j < 16; j++) for (let i = 0; i < 14; i++) { const x0 = 130 + Math.round((15 - j) * 0.3); img.px(x0 + i, 0 + j + 0, idx(Wd, 4 + (j < 2 ? 1 : 0) + (i > 11 ? 1 : 0))); }
  const pc = [78, 64];
  return { img: done(img), flames: [pc] };
}

export const ITEMS = [
  L('cheese_press', 'Screw cheese press with weighted lever', 'floor', cheesePress),
  L('cooper_bench', 'Cooper\'s bench with a half-staved cask', 'floor', cooperBench),
  L('larder_wall', 'Larder dresser of crocks, jars and cheeses', 'floor', larderWall),
  L('bread_oven', 'Beehive bread oven with a faggot store', 'floor', breadOven),
];
