// Gallowswood large B: the ruined bridge span, the gibbet signpost, the standing-stone ring, the shrine of the antlered saint.
//  ruined_bridge 228x112 | gibbet_signpost 150x216 | stone_ring 230x112 | antlered_shrine 112x134 (fire)
import { Img, idx, H, E, LF, GR, BK, WD, EA, ST, WX, I, FL, GO, HL, WA, GL, DP, MS, CL, BZ, lump, foot, trunkV, logH, disc, limb, rope, blades, frond, mush, clump, rock, board, post, mossCrown, mossSide, shelfF, lantern, ringF, chainV, flame, rod, done, cylTone, fillPoly, stoneWall, logWall, shingleGable, boardGable, stake, CANV, waterBand } from './_large_kit.mjs';

export function ruinedBridge() { const W = 228, Hh = 112, img = new Img(W, Hh), yD = 44, wy = 92;
  const pier = (x0, x1, top) => { stoneWall(img, x0, top, x1 - x0, wy + 6 - top, { b: 3, seed: x0 + 3, ch: 10 }); for (let x = x0; x < x1; x++) { img.px(x, top, ST[6]); img.px(x, top + 1, ST[5]); img.px(x, top + 2, ST[3]); } for (let y = top; y < wy; y++) { img.px(x0, y, ST[1]); img.px(x1 - 1, y, ST[5]); } mossCrown(img, x0, x1, x0, 0.7, 2); mossSide(img, x0 + 2, x1 - 3, wy - 18, wy, x0 + 9, 0.5, GR, 2); };
  pier(0, 40, yD + 2); pier(100, 136, yD + 2); pier(196, 228, yD + 6);
  const planks = (x0, x1, y, seed) => { for (let x = x0; x < x1; x++) { const p = (x - x0) % 14; for (let j = 0; j < 6; j++) { let t = 3 + (j === 0 ? 2 : j === 5 ? -2 : 0) + (H(Math.floor((x - x0) / 14), seed, 2) > 0.6 ? -1 : 0); if (p === 0) t = 0; else if (p === 13) t -= 1; if (H(x >> 2, j, seed) > 0.9) t -= 1; img.px(x, y + j, idx(WD, t)); } } for (let x = x0 + 5; x < x1; x += 14) { img.px(x, y + 1, I[3]); img.px(x + 5, y + 1, I[2]); } };
  // intact span: planks, two stringers beneath, rail posts and two rails
  planks(40, 100, yD, 1); for (const y of [yD + 6]) { limb(img, 40, y + 3, 100, y + 3, 6, 6, WD, 2); }
  for (const x of [48, 70, 92]) { post(img, x, 8, 5, yD - 8, 3, { seed: x }); for (let k = 0; k < 4; k++) img.px(x + k, 8, WD[5]); }
  for (const y of [14, 28]) limb(img, 40, y, 100, y + 1, 4, 4, WD, 3);
  // the mid pier carries a stub of deck and rail that stops where the bridge fell
  planks(136, 160, yD, 4); limb(img, 136, yD + 9, 172, yD + 14, 6, 4, WD, 2); limb(img, 136, yD + 18, 160, yD + 18, 3, 3, WD, 1);
  for (const x of [140, 154]) post(img, x, 12, 5, yD - 12, 3, { seed: x + 2 });
  limb(img, 140, 18, 158, 17, 4, 4, WD, 3); limb(img, 158, 17, 168, 36, 4, 3, WD, 3);
  // snapped planks hanging by a rope, and a rope end swinging free
  for (const [x, y, dx, dy] of [[160, yD + 1, 14, 22], [160, yD + 8, 6, 18]]) { limb(img, x, y, x + dx, y + dy, 5, 5, WD, 3); for (let i = 0; i < 4; i++) img.px(x + dx + (i & 1), y + dy + 2, WD[5]); }
  rope(img, 152, 18, 152, 54, 2, 3); rope(img, 152, 54, 150, 62, 0, 4); img.px(149, 63, WD[5]); img.px(151, 64, WD[4]);
  // the far side: a torn lip of deck, a leaning rail post, planks fallen against the pier and into the water
  rope(img, 204, 22, 203, 58, 2, 3); rope(img, 203, 58, 205, 66, 0, 4); img.px(204, 67, WD[5]);
  planks(196, 210, yD + 4, 7); limb(img, 196, yD + 14, 208, yD + 14, 4, 4, WD, 1); post(img, 202, 18, 5, yD - 14, 3, { seed: 9 }); limb(img, 198, 22, 192, 36, 3, 2, WD, 3);
  for (const [x0, y0, x1, y1] of [[196, yD + 6, 180, 86], [196, yD + 10, 186, 90]]) limb(img, x0, y0, x1, y1, 5, 5, WD, 2);
  waterBand(img, 0, W, wy, 20, 5); for (let x = 0; x < W; x++) { if ((x > 38 && x < 102) || (x > 134 && x < 198)) { } } for (const [x0, x1] of [[0, 40], [100, 136], [196, 228]]) for (let x = x0 - 4; x < x1 + 4; x++) { img.px(x, wy, GL[3]); if (x % 3 === 0) img.px(x, wy + 1, GL[4]); }
  for (let x = 40; x < 100; x += 1) { if (H(x >> 2, 3, 3) > 0.5) img.px(x, wy + 4, WA[0]); }
  foot(img, 0, 0, 0);
  return done(img); }

export function gibbetSignpost() { const W = 150, Hh = 216, img = new Img(W, Hh), gy = 215, px = 72;
  // a cairn of earth and stones holds the post; the post is a split oak trunk, grey with weather
  lump(img, [[34, 216], [42, 208], [54, 202], [90, 202], [104, 208], [112, 216]], ST, 3, { band: 2, tone: (x, y) => (H(x >> 2, y >> 2, 8) > 0.7 ? -1 : 0) + (H(x >> 1, y, 3) > 0.9 ? 1 : 0) });
  for (const [cx, w, h, s] of [[44, 14, 9, 2], [60, 12, 8, 5], [88, 14, 9, 7], [102, 12, 8, 3]]) rock(img, cx, 216, w, h, s, { b: 3, bare: true });
  post(img, px, 12, 10, 190, 3, { seed: 5, R: WD }); for (let y = 16; y < 200; y++) { if (H(y >> 3, 5, 2) > 0.82) { img.px(px + 4, y, WD[1]); img.px(px + 5, y + 1, WD[1]); } }
  for (let x = px - 1; x < px + 11; x++) { img.px(x, 11, WD[5]); img.px(x, 12, WD[3]); } for (let k = 0; k < 5; k++) for (let x = px + k; x < px + 10 - k; x++) img.px(x, 10 - k, WD[4 - (k > 2 ? 1 : 0)]);
  // the gibbet arm: a squared beam out to the left, braced, two man-shaped iron cages on chains
  limb(img, 4, 20, px + 2, 20, 8, 8, WD, 3); for (let x = 4; x < px; x++) { img.px(x, 16, WD[5]); } limb(img, px - 2, 60, 28, 26, 5, 5, WD, 2);
  const cage = (cx, top, h) => { const hwAt = (j) => (j < 9 ? 3.5 : j < 12 ? 2 : j < 26 ? 8.5 : j < 30 ? 6.5 : 5);
    for (let j = 0; j < h; j++) { const hw = hwAt(j); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const edge = x === Math.round(cx - hw) || x === Math.round(cx + hw) - 1; img.px(x, top + j, edge ? I[x > cx ? 4 : 2] : ((x - Math.round(cx - hw)) % 3 === 1 ? I[3] : (j < 14 ? LF[0] : LF[1]))); } }
    for (const j of [8, 12, 20, 28, 38]) { const hw = hwAt(j); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { img.px(x, top + j, I[x > cx ? 5 : 3]); img.px(x, top + j + 1, I[2]); } }
    for (let x = cx - 5; x < cx + 5; x++) { img.px(x, top + h, I[3]); img.px(x, top + h + 1, I[1]); } for (let j = 18; j < 28; j++) for (let x = cx - 3; x < cx + 3; x++) if (H(x, j, 2) > 0.45) img.px(x, top + j, EA[2 + (x > cx ? 1 : 0)]);
    ringF(img, cx, top - 3, 3, I, 3, 1); };
  chainV(img, 20, 28, 56, I); ringF(img, 20, 27, 2.5, I, 3, 1); cage(20, 60, 46);
  chainV(img, 48, 28, 70, I); ringF(img, 48, 27, 2.5, I, 3, 1); cage(48, 74, 42);
  // three finger boards: pointed ends, nailed on, the lowest 74 above the ground, clear of his head
  const bd = (y, dir, len, seed) => { const x0 = dir > 0 ? px + 10 : px - len, x1 = dir > 0 ? px + 10 + len : px;
    fillPoly(img, dir > 0 ? [[x0, y], [x1 - 9, y], [x1, y + 6], [x1 - 9, y + 13], [x0, y + 13]] : [[x1, y], [x0 + 9, y], [x0, y + 6], [x0 + 9, y + 13], [x1, y + 13]], (x, yy) => { const j = yy - y; let t = 3 + (j < 2 ? 1 : j > 10 ? -2 : 0); if (H(x >> 3, j >> 2, seed) > 0.8) t -= 1; return idx(WD, t); });
    for (let k = 0; k < 4; k++) { const x = (dir > 0 ? x0 + 6 : x1 - 6) + dir * k * 4; for (let j = 4; j < 10; j++) { img.px(x, y + j, WD[1]); img.px(x + 1, y + j, WD[2]); } }
    img.px(dir > 0 ? x0 + 2 : x1 - 3, y + 6, I[5]); img.px(dir > 0 ? x0 + 2 : x1 - 3, y + 7, I[2]); };
  bd(98, 1, 38, 1); bd(113, 1, 40, 3); bd(128, -1, 34, 2);
  // crows: one on the arm's end, one on the top board
  const crow = (x, y) => { lump(img, [[x, y], [x + 1, y - 5], [x + 6, y - 7], [x + 11, y - 5], [x + 14, y - 3], [x + 10, y]], LF, 2, { band: 1, hi: 1 }); img.px(x + 12, y - 5, I[2]); img.px(x + 13, y - 4, I[3]); img.px(x + 14, y - 5, WX[0]); lump(img, [[x, y - 1], [x - 5, y + 3], [x - 3, y]], LF, 1, { band: 1, hi: 0 }); };
  rope(img, 34, 20, 34, 24, 0, 3); foot(img, 30, 116, 216, 7, 2);
  return done(img); }

export function standingStoneRing() { const W = 230, Hh = 112, img = new Img(W, Hh), gy = 111;
  // a low turf rim under the stones
  for (let x = 0; x < W; x++) { const h = 6 + Math.round(Math.sin(x / 17) * 2 + Math.sin(x / 7) * 1); for (let j = 0; j < h; j++) img.px(x, gy - j, j === h - 1 ? GR[4] : j === h - 2 ? GR[3] : j < 2 ? EA[2] : GR[2]); }
  const stone = (cx, w, h, seed, lean = 0, kind = 'point') => { const x0 = cx - w / 2, x1 = cx + w / 2, L = lean;
    const tops = { point: [[x0 + 3 + L, gy - h * 0.9], [cx - w * 0.1 + L, gy - h], [cx + w * 0.22 + L, gy - h * 0.93]], slant: [[x0 + 2 + L, gy - h], [x1 - 2 + L, gy - h * 0.78]], flat: [[x0 + 1 + L, gy - h * 0.96], [cx + L, gy - h], [x1 - 1 + L, gy - h * 0.93]], notch: [[x0 + 2 + L, gy - h * 0.92], [x0 + w * 0.32 + L, gy - h], [cx + L, gy - h * 0.8], [x1 - 3 + L, gy - h * 0.96]] };
    const pts = [[x0, gy], [x0 + 1 + L * 0.1, gy - h * 0.55], ...tops[kind], [x1 - 1 + L * 0.9, gy - h * 0.62], [x1, gy - h * 0.25], [x1, gy]];
    lump(img, pts, ST, 3, { band: 3, tone: (x, y, u, r, l) => (H(x >> 3, y >> 4, seed) > 0.78 ? -1 : 0) + (l < 4 ? -1 : 0) + (r < 3 && y < gy - h * 0.2 ? 1 : 0) });
    for (let k = 0; k < 2; k++) { let x = Math.round(cx - w * 0.2 + k * w * 0.3 + L * 0.5), y = Math.round(gy - h * (0.62 - k * 0.2)); for (let j = 0; j < 12 + k * 4; j++) { if (img.a(x + (j >> 3), y + j)) img.px(x + (j >> 3), y + j, ST[1]); } }
    for (const [fx, fy, r] of [[0.32, 0.66, 5], [0.62, 0.4, 4], [0.4, 0.18, 5]]) { const X = Math.round(x0 + w * fx + L * (1 - fy)), Y = Math.round(gy - h * fy); for (let y = Y - r; y <= Y + r; y += 1) for (let x = X - r; x <= X + r; x += 1) { if (!img.a(x, y)) continue; const d = Math.hypot(x - X, y - Y), hh = H(x >> 1, y >> 1, seed + 9); if (d > r * (0.55 + hh * 0.6)) continue; img.px(x, y, hh > 0.55 ? GR[3] : ST[6]); } }
    mossCrown(img, x0, x1 + L, seed, 0.6, 2); mossSide(img, x0 + 1, x0 + 6, gy - 22, gy - 3, seed + 3, 0.7, GR, 2); };
  stone(14, 26, 94, 1, -2, 'slant'); stone(54, 34, 62, 2, 0, 'flat'); stone(98, 36, 108, 3, 4, 'notch');
  // an altar slab on two stumps of stone
  lump(img, [[124, gy], [124, gy - 22], [136, gy - 22], [136, gy]], ST, 2, { band: 2 }); lump(img, [[164, gy], [164, gy - 22], [176, gy - 22], [176, gy]], ST, 3, { band: 2 }); lump(img, [[118, gy - 22], [120, gy - 31], [180, gy - 33], [182, gy - 24], [178, gy - 21]], ST, 4, { band: 3, hi: 2 }); mossCrown(img, 120, 180, 7, 0.55, 2);
  for (let x = 130; x < 170; x += 8) img.px(x, gy - 27, ST[2]);
  stone(198, 28, 60, 5, 9, 'slant'); stone(222, 24, 86, 6, -2, 'point');
  for (const [x, h] of [[30, 12], [78, 9], [118, 8], [150, 10], [184, 11], [210, 9]]) blades(img, x, gy - 2, 5, h, 8, { b: 3, seed: x, fan: 5 });
  foot(img, 0, W, Hh, 3, 1);
  return done(img); }

export function antleredShrine() { const W = 112, Hh = 134, img = new Img(W, Hh), gy = 133, cx = 56;
  // two stone steps, an oak post, a gabled shingle house on top holding the carved saint, a shelf with two clay lamps
  lump(img, [[16, gy + 1], [16, gy - 8], [96, gy - 8], [96, gy + 1]], ST, 3, { band: 2 }); lump(img, [[26, gy - 8], [26, gy - 16], [86, gy - 16], [86, gy - 8]], ST, 4, { band: 2 });
  for (const x of [38, 52, 68, 80]) { img.px(x, gy - 5, ST[1]); img.px(x + 1, gy - 12, ST[2]); } mossCrown(img, 16, 96, 3, 0.5, 2);
  post(img, 47, 82, 18, gy - 16 - 82, 3, { seed: 6 }); for (let y = 96; y < 112; y += 3) { img.px(48 + (y % 3), y, WD[1]); }
  limb(img, 36, 117, 47, 108, 5, 4, WD, 3); limb(img, 76, 117, 65, 108, 5, 4, WD, 3);
  // the house: back board, a pointed niche, side posts, a shelf, a roof
  fillPoly(img, [[26, 82], [26, 30], [86, 30], [86, 82]], (x, y) => { const k = Math.floor((x - 26) / 6), p = (x - 26) % 6; let t = 2 + (H(k, 4, 2) > 0.5 ? 0 : 1) - (p === 0 ? 2 : 0) + (p === 1 ? 1 : 0); return idx(WD, t); });
  for (let y = 30; y < 82; y++) for (let x = 38; x < 74; x++) { const dx = Math.abs(x - 56), top = 38 + Math.round(Math.pow(dx / 18, 2) * 12); if (dx < 18 && y >= top && y < 76) img.px(x, y, idx(WD, 2 - (y < 44 ? 1 : 0) + (((x - 38) % 7 === 0) ? -1 : 0))); }
  for (let y = 36; y < 76; y++) for (let x = 36; x < 76; x++) { const dx = Math.abs(x - 56), top = 38 + Math.round(Math.pow(dx / 18, 2) * 12); if (dx >= 18 && dx < 20 && y >= top - 1 && y < 76) img.px(x, y, WD[x > 56 ? 4 : 2]); if (dx < 18 && y >= top - 2 && y < top) img.px(x, y, WD[x > 56 ? 5 : 3]); }
  post(img, 22, 30, 5, 56, 3, { seed: 2 }); post(img, 85, 30, 5, 56, 4, { seed: 3 });
  // the saint: a carved long robe in pale wood, arms raised, a bearded face under a pair of antlers
  lump(img, [[46, 77], [47, 73], [65, 73], [66, 77]], WD, 3, { band: 1, hi: 1 }); lump(img, [[49, 73], [50, 56], [52, 47], [60, 47], [62, 56], [63, 73]], WX, 1, { band: 2, hi: 1 }); for (let y = 58; y < 73; y += 1) { img.px(54, y, WX[0]); img.px(58, y, WX[0]); }
  lump(img, [[52, 48], [53, 41], [57, 39], [60, 41], [60, 48], [56, 51]], WX, 1, { band: 1, hi: 1 }); img.px(54, 44, LF[0]); img.px(58, 44, LF[0]); for (let x = 54; x < 59; x++) img.px(x, 49, WX[0]);
  limb(img, 52, 52, 44, 45, 3, 3, WX, 1); limb(img, 62, 52, 70, 45, 3, 3, WX, 1);
  const ant = (pts, w) => { for (let i = 0; i + 1 < pts.length; i++) limb(img, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, w - 1, WD, 5); };
  ant([[53, 41], [49, 34], [46, 31]], 2); ant([[49, 34], [45, 35]], 1); ant([[48, 33], [49, 29]], 1); ant([[60, 41], [64, 34], [67, 31]], 2); ant([[64, 34], [68, 35]], 1); ant([[65, 33], [64, 29]], 1);
  for (let x = 22; x < 90; x++) { img.px(x, 78, WD[x > 70 ? 5 : 4]); img.px(x, 79, WD[3]); img.px(x, 80, WD[1]); } for (let x = 20; x < 92; x++) img.px(x, 81, WD[2]);
  // clay lamps on the shelf
  const lamp = (x) => { lump(img, [[x - 5, 78], [x - 4, 74], [x + 4, 74], [x + 6, 78]], EA, 4, { band: 1, hi: 1 }); for (let j = 0; j < 2; j++) img.px(x + 5 + j, 75, EA[3]); img.px(x - 1, 72, I[1]); img.px(x, 72, I[2]); };
  lamp(34); lamp(78);
  // roof: shingles in two edge bands over a boarded pediment
  boardGable(img, 26, 86, 30, 6, { b: 2, seed: 2 }); shingleGable(img, 26, 86, 30, 5, { ov: 9, th: 8, R: WD, b: 2, seed: 4 });
  // ribbons and offerings
  for (const [x, c] of [[24, HL[4]], [30, HL[3]], [88, HL[4]]]) for (let j = 0; j < 14; j++) { img.px(x, 82 + j, c); img.px(x + (j > 8 ? 1 : 0), 82 + j, c); }
  lump(img, [[30, gy - 16], [31, gy - 21], [40, gy - 21], [41, gy - 16]], EA, 4, { band: 1, hi: 1 }); for (let k = 0; k < 4; k++) clump(img, 33 + k * 2, gy - 22, 1.5, 1.2, EA, 5, k);
  limb(img, 70, gy - 16, 78, gy - 36, 3, 2, WX, 1); limb(img, 76, gy - 29, 82, gy - 33, 2, 1, WX, 1); for (const [x, y] of [[48, gy - 17], [54, gy - 18], [60, gy - 17]]) { img.px(x, y, WX[2]); img.px(x + 1, y, WX[1]); }
  mossSide(img, 48, 64, 118, 132 - 16, 5, 0.6, GR, 2); foot(img, 10, 100, Hh, 2, 1);
  return { img: done(img), flames: [[34, 72], [78, 72]] }; }
