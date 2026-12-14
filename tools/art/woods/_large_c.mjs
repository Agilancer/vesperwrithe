// Gallowswood large C: the woodcutter's cabin porch, the ferry landing, the barrow door, the last waystation.
//  woodcutter_porch 176x170 (fire) | ferry_landing 230x140 (fire) | barrow_door 180x152 | waystation 232x148 (fire)
import { Img, idx, H, E, LF, GR, BK, WD, EA, ST, WX, I, FL, GO, HL, WA, GL, DP, MS, CL, BZ, lump, foot, trunkV, logH, disc, limb, rope, blades, frond, mush, clump, rock, board, post, mossCrown, mossSide, shelfF, lantern, ringF, chainV, flame, rod, done, cylTone, fillPoly, stoneWall, logWall, shingleGable, turfGable, boardGable, stake, CANV, waterBand } from './_large_kit.mjs';

export function woodcutterPorch() { const W = 176, Hh = 170, img = new Img(W, Hh), gy = 169;
  // log wall: four 24 px courses, notched corners; an eave at 98, gable to the peak, a turf roof
  logWall(img, 12, 73, 138, 96, { d: 24, seed: 3, b: 2 });
  boardGable(img, 12, 150, 73, 30, { b: 2, seed: 6 });
  turfGable(img, 12, 150, 73, 28, { ov: 12, th: 12 });
  // door opening 40 x 72 cut in the wall: a squared frame, lintel log, dark inside, doorstone
  for (let y = 97; y < 169; y++) for (let x = 62; x < 102; x++) img.px(x, y, y < 104 ? LF[0] : x < 68 ? LF[0] : (y > 163 ? EA[1] : LF[1]));
  for (let y = 90; y < 169; y++) { for (let i = 0; i < 7; i++) { img.px(55 + i, y, idx(WD, 3 + cylTone((i + 0.5) / 7) * 0.7)); img.px(102 + i, y, idx(WD, 3 + cylTone((i + 0.5) / 7) * 0.7 + 1)); } }
  logH(img, 48, 82, 68, 12, { b: 3, seed: 8, endL: 'cut', endR: 'cut' });
  for (let x = 60; x < 104; x++) { img.px(x, 96, WD[1]); img.px(x, 95, WD[2]); }
  lump(img, [[50, gy + 1], [52, gy - 6], [112, gy - 6], [114, gy + 1]], ST, 4, { band: 2 }); for (let x = 54; x < 110; x += 9) img.px(x, gy - 2, ST[2]);
  // porch hood: two posts, a beam, a little gable roof of shingle over the door
  post(img, 46, 70, 7, 99, 3, { seed: 3 }); post(img, 110, 70, 7, 99, 4, { seed: 4 }); logH(img, 38, 70, 88, 12, { b: 3, seed: 11, endL: 'cut', endR: 'cut' });
  for (const x of [50, 113]) { limb(img, x, 110, x + (x < 80 ? 12 : -12), 84, 4, 4, WD, 3); }
  boardGable(img, 40, 124, 70, 50, { b: 2, seed: 8 }); shingleGable(img, 40, 124, 70, 48, { ov: 8, th: 8, R: WD, b: 2, seed: 5 });
  // a window right of the door: 24 x 30, a sill at 40, a pane lit gold, one shutter open; the wall is cut for it
  for (let y = 99; y < 129; y++) for (let x = 126; x < 150; x++) { const dx = Math.abs(x - 138), dy = Math.abs(y - 114), d = dx * 0.35 + dy * 0.3; img.px(x, y, GO[Math.max(1, Math.min(3, Math.round(3.5 - d)))]); }
  for (let y = 99; y < 129; y++) { img.px(137, y, WD[2]); img.px(138, y, WD[3]); } for (let x = 126; x < 150; x++) { img.px(x, 113, WD[2]); img.px(x, 114, WD[3]); }
  for (let x = 123; x < 153; x++) { img.px(x, 96, WD[5]); img.px(x, 97, WD[3]); img.px(x, 98, WD[1]); for (let j = 0; j < 3; j++) img.px(x, 129 + j, WD[j === 0 ? 5 : j === 1 ? 3 : 1]); }
  for (let y = 98; y < 130; y++) { img.px(124, y, WD[2]); img.px(125, y, WD[3]); img.px(150, y, WD[4]); img.px(151, y, WD[5]); }
  fillPoly(img, [[152, 98], [162, 100], [162, 128], [152, 130]], (x, y) => idx(WD, 2 + ((x + (y >> 3)) % 4 === 0 ? -1 : 0) + (x > 158 ? 1 : 0)));
  // a stone chimney against the left gable, narrowing as it rises past the eave
  stoneWall(img, 0, 6, 22, 163, { b: 3, seed: 12, ch: 9 }); for (let y = 6; y < 169; y++) { img.px(0, y, ST[1]); img.px(21, y, ST[5]); } for (let x = 0; x < 22; x++) { img.px(x, 6, ST[6]); img.px(x, 7, ST[5]); img.px(x, 8, ST[2]); }
  for (let y = 0; y < 6; y++) for (let x = 4; x < 18; x++) img.px(x, y, y < 2 ? ST[2] : ST[3]); for (let x = 5; x < 17; x++) { img.px(x, 0, LF[0]); }
  // firewood: end-on split rounds stacked against the wall's right-hand foot
  for (let r = 0; r < 4; r++) for (let k = 0; k < 5 - (r > 2 ? 1 : 0); k++) { const cx = 158 + k * 0 + 0, X = 120 + k * 11 + (r % 2) * 5, Y = gy - 5 - r * 9; if (X + 5 > 170) continue; disc(img, X, Y, 4.6, { b: 3 + ((k + r) % 3 === 0 ? 1 : 0), ring: 2 }); }
  for (const x of [112, 172]) post(img, x, gy - 40, 3, 40, 3, { seed: x });
  mossCrown(img, 12, 150, 2, 0.3, 1); mossSide(img, 14, 148, 160, 168, 9, 0.5, GR, 2);
  for (const [x, h, l] of [[4, 16, -4], [8, 12, 4], [172, 14, 4]]) frond(img, x, gy, h, l, { b: 3, ll: 5, step: 2 });
  foot(img, 0, W, Hh, 3, 2);
  return { img: done(img), flames: [[138, 114]] }; }

export function ferryLanding() { const W = 230, Hh = 140, img = new Img(W, Hh), dy = 108, wy = 118;
  waterBand(img, 0, W, wy, Hh - wy, 4);
  // the bank: earth with reeds, a timber landing on piles, the ferry post with its lantern arm
  lump(img, [[0, 126], [0, dy - 6], [18, dy - 8], [38, dy - 2], [46, dy], [48, 126]], EA, 3, { band: 2, hi: 1, tone: (x, y) => (H(x >> 2, y >> 2, 4) > 0.8 ? 1 : 0) }); mossCrown(img, 2, 44, 3, 0.7, 2);
  for (const x of [50, 62, 76]) { post(img, x, dy, 6, 28, 2, { seed: x }); for (let j = 0; j < 4; j++) img.px(x + 1, wy + j, WA[3]); }
  for (let x = 40; x < 88; x++) { for (let j = 0; j < 6; j++) { const p = (x - 40) % 12; let t = 3 + (j === 0 ? 2 : j === 5 ? -2 : 0) + (H(Math.floor((x - 40) / 12), 3, 2) > 0.6 ? -1 : 0); if (p === 0) t = 0; img.px(x, dy + j, idx(WD, t)); } }
  post(img, 72, 8, 9, dy - 8, 3, { seed: 8 }); for (let x = 70; x < 83; x++) { img.px(x, 7, WD[5]); img.px(x, 6, WD[4]); }
  limb(img, 80, 20, 100, 20, 4, 4, I, 3); limb(img, 80, 36, 96, 22, 3, 3, I, 3); chainV(img, 98, 21, 28, I); const f = lantern(img, 98, 26, 9, 16);
  limb(img, 50, dy - 2, 74, dy - 8, 3, 3, WD, 3);
  // the raft: four lashed logs under a plank deck, a pole rail, a long punting pole leaning on the rail, a mooring line to the post
  for (let k = 0; k < 4; k++) logH(img, 96, 106 + k * 3, 130, 6 - (k === 3 ? 0 : 0), { b: 1 + (k % 2), seed: k + 4, endL: 'round', endR: 'round' });
  for (let x = 96; x < 226; x++) { for (let j = 0; j < 5; j++) { const p = (x - 96) % 16; let t = 3 + (j === 0 ? 2 : j === 4 ? -2 : 0) + (H(Math.floor((x - 96) / 16), 6, 2) > 0.6 ? -1 : 0); if (p === 0) t = 0; img.px(x, dy - 2 + j, idx(WD, t)); } }
  for (const x of [122, 160, 198]) { rope(img, x, dy + 3, x + 3, dy + 12, 0, 3); rope(img, x + 3, dy + 3, x, dy + 12, 0, 3); }
  for (const x of [100, 140, 180, 222]) { post(img, x, 70, 4, dy - 68, 3, { seed: x }); }
  limb(img, 98, 76, 226, 77, 4, 4, WD, 3); limb(img, 98, 90, 226, 91, 3, 3, WD, 2);
  limb(img, 196, dy - 6, 214, 14, 3, 2, WD, 4); rope(img, 196, 78, 200, 82, 0, 3); rope(img, 205, 70, 208, 76, 0, 3);
  limb(img, 84, dy - 4, 100, dy - 2, 8, 6, WD, 3);
  rope(img, 79, 96, 100, 100, 6, 3); limb(img, 99, 98, 103, 101, 3, 3, WD, 4);
  for (let x = 96; x < 226; x += 1) { if (H(x >> 2, 9, 3) > 0.4) img.px(x, 124, WA[0]); }
  for (const x of [8, 20, 33]) blades(img, x, dy - 4, 6, 40, 8, { seed: x, b: 3, fan: 7 });
  for (let x = 0; x < W; x++) { if (img.a(x, wy)) continue; }
  foot(img, 0, 0, 0);
  return { img: done(img), flames: [[f[0], f[1]]] }; }

export function barrowDoor() { const W = 180, Hh = 152, img = new Img(W, Hh), gy = 151;
  // the mound: turf over earth, rooted, stones breaking out of it
  lump(img, [[0, gy], [8, 112], [30, 64], [66, 26], [108, 8], [148, 24], [168, 62], [179, 104], [179, gy]], GR, 2, { band: 4, hi: 1, tone: (x, y, u, r, l) => (u > 4 ? (H(x >> 2, y >> 2, 3) > 0.65 ? -1 : 0) - 0 : 0) + (u > 6 ? -1 : 0) + (u < 3 && H(x >> 1, y, 9) > 0.5 ? 1 : 0) });
  for (let y = 20; y < gy; y++) for (let x = 0; x < W; x++) if (img.a(x, y) && H(x >> 3, y >> 3, 5) > 0.82 && y > 50) img.px(x, y, EA[y > 100 ? 2 : 3]);
  for (const [x, y, x1, y1] of [[26, 70, 10, 120], [150, 66, 168, 110], [88, 14, 60, 26], [120, 14, 150, 40]]) limb(img, x, y, x1, y1, 4, 2, BK, 3);
  for (const [cx, w, h, s] of [[14, 14, 10, 2], [168, 16, 10, 6], [36, 12, 9, 4]]) rock(img, cx, gy, w, h, s, { b: 3, moss: 0.3 });
  // the trilithon: two jambs 24 wide and 108 tall, a lintel 144 x 26 carved with a branching root; the opening 76 wide
  const jamb = (x0, seed) => lump(img, [[x0, gy], [x0 + 1, 52], [x0 + 6, 46], [x0 + 24, 48], [x0 + 25, 62], [x0 + 24, gy]], ST, 3, { band: 3, tone: (x, y, u, r, l) => (H(x >> 3, y >> 4, seed) > 0.75 ? -1 : 0) + (l < 4 ? -1 : 0) });
  jamb(34, 3); jamb(134, 7);
  fillPoly(img, [[58, gy], [58, 54], [134, 54], [134, gy]], (x, y) => (y < 58 ? LF[0] : x < 64 ? LF[0] : (y > 146 ? EA[1] : LF[1])));
  for (let k = 0; k < 6; k++) { const y = 140 + k * 2; for (let x = 60 + k * 2; x < 130 - k * 2; x++) if (img.get(x, y) === LF[1]) img.px(x, y, LF[0]); }
  lump(img, [[24, 56], [26, 34], [34, 28], [150, 28], [158, 34], [160, 56]], ST, 4, { band: 3, hi: 2, tone: (x, y, u, r, l) => (H(x >> 3, y >> 3, 2) > 0.78 ? -1 : 0) + (u > 8 ? -1 : 0) });
  // roots cut into the lintel: a trunk line from the centre, branches curving out and down
  const cut = (pts) => { for (let i = 0; i + 1 < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5); for (let k = 0; k <= n; k++) { const x = Math.round(x0 + (x1 - x0) * k / n), y = Math.round(y0 + (y1 - y0) * k / n); img.px(x, y, ST[1]); img.px(x + 1, y + 1, ST[5]); } } };
  cut([[92, 31], [92, 44], [92, 53]]); for (const s of [-1, 1]) { cut([[92, 38], [92 + s * 14, 40], [92 + s * 28, 46], [92 + s * 38, 52]]); cut([[92, 44], [92 + s * 8, 47], [92 + s * 14, 52]]); cut([[92 + s * 22, 43], [92 + s * 26, 38], [92 + s * 34, 36]]); cut([[92 + s * 30, 47], [92 + s * 30, 53]]); }
  for (let x = 24; x < 160; x++) { img.px(x, 28, ST[6]); img.px(x, 29, ST[5]); }
  // a door of stone: one slab standing in the right half of the opening, a cap of fresh turf on the lintel
  lump(img, [[92, gy], [93, 66], [96, 62], [130, 64], [133, 70], [133, gy]], ST, 3, { band: 2, hi: 2, tone: (x, y, u, r, l) => (H(x >> 2, y >> 3, 8) > 0.82 ? -1 : 0) + (l < 3 ? -1 : 0) });
  for (let y = 70; y < gy - 6; y++) { img.px(110, y, ST[2]); } for (let x = 98; x < 128; x++) { img.px(x, 92, ST[2]); img.px(x, 93, ST[5]); }
  for (let y = 78; y < 110; y += 8) img.px(100 + (y % 5), y, ST[6]);
  lump(img, [[50, gy + 1], [50, gy - 4], [140, gy - 4], [140, gy + 1]], ST, 3, { band: 1 });
  for (let x = 24; x < 160; x++) { let y = 0; while (y < 60 && !img.a(x, y)) y++; }
  mossCrown(img, 26, 158, 4, 0.5, 2); mossSide(img, 36, 56, 100, 148, 3, 0.6, GR, 2); mossSide(img, 136, 156, 100, 148, 8, 0.6, GR, 2);
  blades(img, 14, gy - 8, 6, 18, 14, { seed: 2, b: 3, fan: 6 }); blades(img, 168, gy - 8, 6, 16, 14, { seed: 5, b: 3, fan: 6 });
  foot(img, 0, W, Hh, 4, 2);
  return done(img); }

export function waystation() { const W = 230, Hh = 148, img = new Img(W, Hh), gy = 147;
  // left: the save shrine, a dressed pillar on two steps carrying an iron post with a bell-shaped lamp, the castle's device
  lump(img, [[8, gy + 1], [8, gy - 9], [104, gy - 9], [104, gy + 1]], ST, 3, { band: 2 }); lump(img, [[20, gy - 9], [20, gy - 18], [92, gy - 18], [92, gy - 9]], ST, 4, { band: 2 });
  for (const x of [30, 52, 74, 96]) { img.px(x, gy - 4, ST[1]); } for (const x of [34, 64]) img.px(x, gy - 13, ST[2]);
  lump(img, [[34, gy - 18], [36, 58], [78, 58], [80, gy - 18]], ST, 4, { band: 2, hi: 2, tone: (x, y, u, r, l) => (((x - 36) % 10 === 0) && y > 60 ? -1 : 0) + (((x - 36) % 10 === 9) && y > 60 ? 1 : 0) + (l < 3 ? -1 : 0) });
  lump(img, [[30, 62], [32, 52], [82, 52], [84, 62]], ST, 5, { band: 2, hi: 1 }); for (let x = 32; x < 83; x++) { img.px(x, 52, ST[7]); img.px(x, 53, ST[6]); }
  // a bell carved in relief on the shaft, and a worn step
  const bell = ['....XX....', '...XXXX...', '..XXXXXX..', '..XXXXXX..', '.XXXXXXXX.', '.XXXXXXXX.', 'XXXXXXXXXX', '..........', '....XX....']; bell.forEach((row, j) => { for (let i = 0; i < 10; i++) if (row[i] === 'X') { img.px(52 + i, 84 + j * 2, ST[6]); img.px(52 + i, 85 + j * 2, i > 6 ? ST[5] : ST[2]); } });
  for (let y = 66; y < 130; y++) for (let x = 36; x < 40; x++) if (img.a(x, y)) img.px(x, y, ST[x === 36 ? 2 : 3]);
  post(img, 52, 14, 6, 38, 3, { R: I, seed: 2 }); for (let j = 14; j < 52; j++) { img.px(52, j, I[2]); img.px(57, j, I[5]); }
  limb(img, 56, 18, 82, 18, 3, 3, I, 3); limb(img, 56, 30, 76, 19, 2, 2, I, 3); for (let j = 0; j < 3; j++) img.px(80, 19 + j, I[4]);
  // the bell lamp: a bronze bell hung mouth-down, two arched lights glowing, its flame inside
  for (let j = 0; j < 26; j++) { const t = j / 26, hw = 3 + 11 * Math.pow(t, 0.62) * (t > 0.9 ? 1.08 : 1); for (let x = Math.round(81 - hw); x < Math.round(81 + hw); x++) { const u = (x + 0.5 - (81 - hw)) / (2 * hw); let tn = 4 + cylTone(u) + (j === 0 ? 1 : 0) - (t > 0.86 ? 1 : 0) - (t > 0.8 && t < 0.86 ? 1 : 0); img.px(x, 22 + j, idx(BZ, tn)); } }
  for (let j = 30; j < 42; j++) for (let x = 73; x < 90; x++) { if (img.a(x, j) && ((x - 81) * (x - 81) < 20 - Math.abs(j - 36) * 2)) { const d = Math.abs(x - 81) + Math.abs(j - 36) * 0.7; img.px(x, j, FL[d < 1.6 ? 4 : d < 3.4 ? 3 : 2]); } }
  for (let x = 66; x < 97; x++) { img.px(x, 48, BZ[x > 82 ? 4 : 3]); img.px(x, 49, BZ[2]); }
  for (let j = 0; j < 4; j++) { img.px(80, 18 + j, I[4]); img.px(81, 18 + j, I[2]); } ringF(img, 81, 21, 2, I, 3, 1);
  mossSide(img, 34, 48, 100, 128, 4, 0.7, GR, 2); mossCrown(img, 10, 104, 6, 0.5, 2);
  // right: the old stone circle seen side-on, four stones and a carved paving strip, bowls of fire on two
  for (let x = 112; x < 229; x++) { for (let j = 0; j < 6; j++) img.px(x, gy - j, idx(ST, 4 + (j === 0 ? 2 : j === 1 ? 1 : j > 3 ? -2 : 0) - ((x - 112) % 17 === 0 ? 2 : 0))); }
  for (let x = 116; x < 226; x += 17) { for (let k = 0; k < 6; k++) { img.px(x + 3 + (k % 3), gy - 4 + (k >> 1), ST[7]); } img.px(x + 8, gy - 5, ST[7]); img.px(x + 9, gy - 3, ST[7]); }
  const stone = (cx, w, h, seed, bowl) => { lump(img, [[cx - w / 2, gy - 5], [cx - w / 2 + 1, gy - h * 0.6], [cx - w / 2 + 2, gy - h], [cx + w / 2 - 2, gy - h * 0.96], [cx + w / 2, gy - h * 0.5], [cx + w / 2, gy - 5]], ST, 3, { band: 3, tone: (x, y, u, r, l) => (H(x >> 3, y >> 4, seed) > 0.78 ? -1 : 0) + (l < 3 ? -1 : 0) });
    for (let k = 0; k < 7; k++) { const X = cx - 3 + (k % 2) * 4, Y = gy - h * 0.7 + k * 5; for (let j = 0; j < 4; j++) img.px(Math.round(X), Math.round(Y) + j, ST[7]); if (k % 3 === 1) for (let i = 0; i < 4; i++) img.px(Math.round(X) + i - 2, Math.round(Y) + 1, ST[7]); }
    mossCrown(img, cx - w / 2, cx + w / 2, seed, 0.4, 1);
    if (bowl) { lump(img, [[cx - 8, gy - h + 1], [cx - 9, gy - h - 6], [cx + 9, gy - h - 6], [cx + 8, gy - h + 1]], ST, 4, { band: 1, hi: 2 }); for (let x = cx - 6; x < cx + 6; x++) img.px(x, gy - h - 6, LF[0]); } };
  stone(124, 22, 88, 3, true); stone(158, 24, 62, 4, false); stone(192, 24, 96, 5, true); stone(219, 20, 68, 6, false);
  flame(img, 124, gy - 88 - 5, 14, FL); flame(img, 192, gy - 96 - 5, 15, FL);
  foot(img, 0, W, Hh, 5, 1);
  return { img: done(img), flames: [[81, 36], [124, gy - 100], [192, gy - 108]] }; }
