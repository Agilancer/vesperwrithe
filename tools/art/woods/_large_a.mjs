// Gallowswood large A: the fallen giant, the hollow oak with its lantern, the poachers' camp, the mill house front.
//  fallen_giant 230x142 | hollow_oak 112x172 (fire) | poachers_camp 230x122 (fire) | mill_house 170x226
import { Img, idx, H, E, LF, GR, BK, WD, EA, ST, WX, I, FL, GO, HL, WA, GL, DP, MS, CL, lump, foot, trunkV, logH, disc, limb, rope, blades, frond, mush, clump, rock, board, post, mossCrown, mossSide, shelfF, lantern, ringF, chainV, flame, rod, done, cylTone, fillPoly, stoneWall, logWall, shingleGable, boardGable, stake, CANV, waterBand } from './_large_kit.mjs';

export function fallenGiant() { const W = 230, Hh = 142, img = new Img(W, Hh), gy = 141;
  // the root plate: a tipped slab of earth and stone, roots fanning out of it
  lump(img, [[16, 141], [8, 112], [10, 80], [6, 56], [14, 32], [26, 14], [40, 8], [52, 20], [60, 44], [64, 80], [66, 112], [64, 141]], EA, 2, { band: 3, hi: 1, tone: (x, y, u, r, l) => (H(x >> 2, y >> 2, 3) > 0.78 ? 1 : H(x >> 2, y >> 2, 4) > 0.86 ? -1 : 0) + (l < 3 ? -1 : 0) });
  for (const [cx, cy, w, h, s] of [[24, 70, 10, 8, 2], [44, 48, 12, 9, 5], [18, 108, 14, 10, 7], [50, 96, 9, 7, 9]]) { rock(img, cx, cy + h / 2, w, h, s, { b: 2, bare: true }); }
  const root = (x0, y0, x1, y1, w0, w1) => { limb(img, x0, y0, x1, y1, w0, w1, BK, 3); };
  for (const [x1, y1, w] of [[0, 20, 7], [4, 8, 5], [22, 2, 6], [46, 1, 5], [0, 46, 6], [2, 74, 7], [0, 100, 6], [8, 128, 5], [30, 138, 5], [60, 6, 4]]) { const x0 = 58, y0 = 98 + (y1 < 98 ? -14 : 12); const mx = (x0 + x1) / 2 + (H(y1, 3, 1) - 0.5) * 16, my = (y0 + y1) / 2; root(x0, y0, mx, my, w + 4, w); root(mx, my, x1, y1, w, 2); }
  for (let x = 12; x < 62; x += 6) { const y = 141 - Math.round(H(x, 2, 3) * 4); for (let j = 0; j < 3 + Math.round(H(x, 3, 3) * 4); j++) img.px(x, 130 + j + (x % 12 ? 4 : 0), EA[3 - (j >> 1)]); }
  for (let x = 20; x < 56; x++) { let y = 0; while (y < 60 && !img.a(x, y)) y++; if (H(x >> 1, 6, 2) > 0.4) { img.px(x, y, GR[4]); img.px(x, y + 1, GR[3]); } }
  // the trunk: 54 thick, lying on its flank, bark plates, scars of peeled bark, snapped branch stubs, moss over the crown
  logH(img, 58, 86, 156, 55, { b: 2, seed: 11 });
  for (const [x, y, w, h] of [[92, 100, 26, 16], [150, 94, 20, 11], [118, 118, 30, 9]]) for (let j = 0; j < h; j++) for (let i = 0; i < w - Math.abs(j - h / 2) * 0.6; i++) img.px(x + i + (j & 1), y + j, WD[j < 2 ? 4 : j > h - 3 ? 1 : 2 + (i > w * 0.7 ? 1 : 0)]);
  for (let y = 92; y < 138; y += 6) for (let x = 64; x < 210; x += 1) { if (img.a(x, y) && H(x >> 3, y, 12) > 0.62 && (x % 15) < 9) img.px(x, y, BK[Math.max(0, (img.get(x, y) === BK[3] ? 3 : 1) - 1)]); }
  for (const [x, w, a] of [[100, 8, 14], [172, 7, 12]]) { limb(img, x, 90, x + a, 70, w, w - 2, BK, 3); for (let i = 0; i < w - 1; i++) img.px(x + a - 1 + i - 2, 70, WD[i % 2 ? 4 : 3]); }
  // the splintered end
  for (const [y0, y1, len] of [[86, 100, 14], [98, 112, 8], [110, 126, 15], [124, 140, 6]]) fillPoly(img, [[214, y0], [214 + len, y0 + (y1 - y0) * 0.35], [214, y1]], (x, y) => WD[(x - 214) < 3 ? 3 : y < (y0 + y1) / 2 ? 4 : 2]);
  for (let y = 100; y < 124; y++) for (let x = 205; x < 216; x++) if (img.a(x, y) && ((x - 205) + (y >> 2)) % 5 < 2) img.px(x, y, WD[x > 211 ? 3 : 2]);
  mossCrown(img, 62, 212, 21, 0.85, 3); mossSide(img, 66, 206, 130, 138, 5, 0.4, GR, 2);
  for (const [x, cw, sh] of [[124, 7, 4], [130, 5, 3], [184, 6, 3]]) { mush(img, x, 90, cw, sh, { b: 4 }); }
  for (const [x, h, l] of [[76, 22, -10], [82, 26, 8], [194, 20, -8], [200, 24, 10], [140, 15, 6]]) frond(img, x, 88, h, l, { b: 3, ll: 6, step: 2 });
  for (const x of [112, 146, 168]) clump(img, x, 85, 8, 3, GR, 3, x);
  shelfF(img, 128, 120, 10, 4, 4); shelfF(img, 138, 126, 8, 3, 3);
  foot(img, 0, W, Hh, 8, 2);
  return done(img); }

export function hollowOak() { const W = 112, Hh = 172, img = new Img(W, Hh), cx = 56;
  trunkV(img, cx, 4, 172, 62, 74, { b: 2, seed: 4, flare: 0.5, scar: true });
  // the broken crown: jagged rim, dark heart-hollow showing above the splinters
  const jag = [[0, 30], [30, 30], [36, 14], [43, 24], [50, 6], [57, 20], [64, 2], [70, 17], [78, 9], [84, 24], [90, 30], [W, 30]];
  for (let x = 0; x < W; x++) { let k = 0; while (k < jag.length - 2 && jag[k + 1][0] < x) k++; const [xa, ya] = jag[k], [xb, yb2] = jag[k + 1], jy = Math.round(ya + (yb2 - ya) * (x - xa) / Math.max(1, xb - xa));
    for (let y = 0; y < jy + 3; y++) if (img.a(x, y)) { if (y < jy) img.px(x, y, 0); else img.px(x, y, y === jy ? WD[4] : y === jy + 1 ? WD[3] : WD[1]); } }
  for (let y = 6; y < 30; y++) for (let x = 44; x < 70; x++) { if (img.a(x, y) && img.a(x, y - 1) === 0 && false) img.px(x, y, LF[0]); }
  limb(img, 24, 46, 8, 26, 9, 5, BK, 3); limb(img, 8, 26, 3, 18, 5, 3, BK, 3); limb(img, 90, 74, 106, 58, 8, 5, BK, 3); limb(img, 106, 58, 110, 50, 4, 3, BK, 3);
  for (const [x, y] of [[3, 17], [110, 49]]) { img.px(x, y, WD[4]); img.px(x + 1, y, WD[3]); }
  // the doorway: a pointed hollow, 42 wide and 76 tall, wood rim on three sides, dark inside
  const top = (x) => 96 + Math.round(Math.pow(Math.abs(x - 57) / 21, 1.7) * 16);
  for (let y = 90; y < 172; y++) for (let x = 30; x < 86; x++) { const inside = Math.abs(x - 57) < 21 && y >= top(x), rim = Math.abs(x - 57) < 26 && y >= top(x) - 5 && !inside; if (rim && Math.abs(x - 57) < 26 && img.a(x, y)) img.px(x, y, WD[x > 57 ? 4 : y < 104 ? 3 : 2 - (x < 40 ? 1 : 0)]); }
  for (let y = 90; y < 172; y++) for (let x = 36; x < 79; x++) { if (Math.abs(x - 57) < 21 && y >= top(x)) { const dy = y - top(x); img.px(x, y, dy < 3 || x < 40 ? LF[0] : (y > 163 ? EA[1] : LF[1])); } }
  for (let y = 140; y < 172; y++) for (const x of [40, 41]) img.px(x, y, LF[0]);
  for (let x = 37; x < 78; x++) { img.px(x, 163, EA[2]); img.px(x, 164, EA[3]); img.px(x, 165, EA[2]); }
  chainV(img, 57, 101, 118, I); ringF(img, 57, 100, 2.5, I, 3, 1); const f = lantern(img, 57, 118, 9, 16);
  // an offering bowl on a stone, acorns and a small bone, a feather quill laid by it
  lump(img, [[46, 172], [47, 164], [53, 160], [65, 160], [70, 164], [71, 172]], ST, 3, { band: 2 }); for (let k = 0; k < 4; k++) clump(img, 52 + k * 4, 159, 2, 1.5, EA, 4, k);
  for (let x = 68; x < 75; x++) img.px(x, 168, WX[x % 2 ? 2 : 1]);
  for (const [x, h, l, b] of [[8, 22, -6, 2], [15, 18, 5, 3], [100, 20, 6, 3], [106, 16, -4, 2]]) frond(img, x, 171, h, l, { b, ll: 6, step: 2 });
  mossSide(img, 22, 34, 110, 168, 5, 0.6, GR, 2); mossCrown(img, 10, 40, 3, 0.7, 2);
  shelfF(img, 83, 60, 14, 6, 4); shelfF(img, 84, 70, 10, 5, 3); shelfF(img, 29, 78, 11, 5, 3, -1);
  foot(img, 0, W, Hh, 4, 2);
  return { img: done(img), flames: [[f[0], f[1]]] }; }

export function poachersCamp() { const W = 230, Hh = 122, img = new Img(W, Hh), gy = 121;
  // a corner of the stockade: five stakes of split oak, adzed to points, two lashed rails
  for (let k = 0; k < 5; k++) stake(img, 1 + k * 10, 12 + (k === 4 ? 30 : 0) + ((k * 7) % 5), gy + 1, 11, k + 2, BK, 3);
  for (const y of [58, 96]) { limb(img, 0, y, 52, y + 1, 6, 6, WD, 3); for (const x of [6, 16, 26, 36, 46]) { img.px(x, y + 1, WD[1]); img.px(x + 1, y + 2, WD[1]); rope(img, x - 1, y - 1, x + 3, y + 5, 0, 4, WD); } }
  // the tent: front of a canvas A-frame, patched, tied-back flaps and the dark inside; ridge pole end at the top
  const ax = 102, apex = 36, bl = 54, br = 150;
  fillPoly(img, [[ax, apex], [br, gy], [bl, gy]], (x, y) => { const left = x < ax, fold = Math.floor((x - bl) / 9) % 2; let t = left ? 1 + (fold ? 1 : 0) : 2 + (fold ? 0 : 1) ; if (y > gy - 7) t -= 1; if (!left && x > br - ((br - ax) * (y - apex)) / (gy - apex) - 3) t = 4; if (((y - apex) % 26) === 25 && Math.abs(x - ax) < (y - apex) * 0.52) t = 0; if (Math.abs(x - ax) < 2 && y < gy - 4) t = 2; return CANV[Math.max(0, Math.min(4, t))]; });
  for (const [x, y, w, h, t] of [[66, 96, 12, 10, 0], [128, 80, 11, 12, 1], [78, 74, 8, 8, 1]]) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (img.a(x + i, y + j)) img.px(x + i, y + j, CANV[Math.max(0, (img.get(x + i, y + j) === CANV[3] ? 3 : 2) - 2 + t)]); for (let i = 0; i < w; i += 2) { img.px(x + i, y, CANV[0]); img.px(x + i, y + h - 1, CANV[0]); } }
  fillPoly(img, [[ax, 62], [ax + 22, gy - 1], [ax - 22, gy - 1]], (x, y) => (y < 66 ? LF[0] : (y > gy - 6 ? EA[1] : LF[y > 100 ? 1 : 0])));
  for (const s of [-1, 1]) { for (let k = 0; k < 50; k++) { const t = k / 50, x = Math.round(ax + s * (3 + t * 22 + (s > 0 ? 3 : 0))), y = Math.round(62 + t * 56); img.px(x, y, CANV[s > 0 ? 4 : 1]); img.px(x + s, y, CANV[s > 0 ? 3 : 0]); } rope(img, ax + s * 12, 98, ax + s * 34, 82, 0, 3); }
  lump(img, [[ax - 14, gy], [ax - 14, 112], [ax - 4, 108], [ax + 8, 112], [ax + 16, 116], [ax + 16, gy]], EA, 3, { band: 1, tone: (x, y) => ((x + y) % 8 === 0 ? -1 : 0) });
  for (let x = bl - 10; x < br + 12; x++) if (H(x >> 1, 9, 1) > 0.5) img.px(x, gy - 1, EA[2]);
  for (const [x, dy] of [[bl - 12, 0], [br + 14, 0]]) { rope(img, x < bl ? bl + 4 : br - 4, 106, x, gy - 2, 0, 3); for (let j = 0; j < 5; j++) img.px(x, gy - 4 + j, WD[j < 1 ? 5 : 3]); img.px(x + 1, gy - 4, WD[4]); }
  // the fire: a ring of fieldstone, crossed logs, embers and a spit between two forked posts with a kettle
  const fx = 190;
  for (const x of [fx - 25, fx + 20]) { limb(img, x, gy, x, 70, 5, 4, BK, 3); limb(img, x, 74, x - 4, 64, 3, 2, BK, 3); limb(img, x, 74, x + 4, 64, 3, 2, BK, 3); }
  limb(img, fx - 29, 68, fx + 26, 70, 3, 3, WD, 3);
  for (const [dx, w, h, s] of [[-20, 11, 9, 1], [-9, 9, 7, 2], [3, 10, 8, 3], [14, 12, 9, 4]]) rock(img, fx + dx, gy, w, h, s, { b: 3, moss: 0.2 });
  limb(img, fx - 16, 116, fx + 10, 106, 6, 5, BK, 1); limb(img, fx + 16, 116, fx - 8, 104, 6, 5, BK, 2);
  for (let x = fx - 14; x < fx + 12; x++) img.px(x, 111, FL[x % 4 < 2 ? 1 : 2]);
  flame(img, fx, 112, 30, FL); flame(img, fx - 9, 113, 16, FL); flame(img, fx + 10, 113, 13, FL);
  for (let j = 0; j < 8; j++) img.px(fx - 6, 70 + j, I[3]); for (let j = 0; j < 8; j++) img.px(fx - 5, 70 + j, I[4]);
  lump(img, [[fx - 14, 90], [fx - 12, 80], [fx + 0, 78], [fx + 2, 90], [fx - 2, 96], [fx - 11, 96]], I, 3, { band: 1, hi: 2 }); for (let x = fx - 13; x < fx + 2; x++) img.px(x, 78, I[4]);
  // a log seat at the right with two splayed legs, and a skin bundle on it
  logH(img, 208, 104, 22, 10, { b: 2, seed: 5, endL: 'cut', endR: 'cut' }); limb(img, 212, 113, 210, gy, 4, 3, BK, 2); limb(img, 226, 113, 228, gy, 4, 3, BK, 3);
  foot(img, 0, W, Hh, 6, 2);
  return { img: done(img), flames: [[fx, 98]] }; }

export function millHouse() { const W = 170, Hh = 226, img = new Img(W, Hh), gy = 225;
  // ground storey of rough stone, 99 high; the door 42 x 72; a barred window; a millstone leaning by the door
  stoneWall(img, 8, 126, 154, 99, { b: 3, seed: 7, ch: 11 });
  for (let y = 126; y < 225; y++) { img.px(8, y, ST[1]); img.px(161, y, ST[5]); }
  for (let x = 8; x < 162; x++) { for (let y = 214; y < 225; y++) if (H(x >> 2, y >> 2, 3) > 0.35) img.px(x, y, idx(ST, (img.get(x, y) === ST[4] ? 3 : 2))); }
  fillPoly(img, [[30, 225], [30, 153], [72, 153], [72, 225]], (x, y) => (y < 160 ? LF[0] : x < 36 ? LF[0] : (y > 218 ? EA[1] : LF[1])));
  for (let y = 153; y < 225; y++) { for (let i = 0; i < 8; i++) { img.px(22 + i, y, ST[(i < 2 ? 2 : i < 6 ? 4 : 5) - (((y - 153) % 12) < 1 ? 2 : 0)]); img.px(72 + i, y, ST[(i < 2 ? 3 : i < 6 ? 5 : 6) - (((y - 153) % 12) < 1 ? 2 : 0)]); } }
  for (let x = 20; x < 82; x++) { for (let j = 0; j < 12; j++) img.px(x, 141 + j, ST[j < 2 ? 6 : j < 9 ? 4 : 2] ); img.px(x, 152, ST[1]); }
  for (const x of [34, 52, 66]) for (let j = 142; j < 152; j++) img.px(x, j, ST[1]);
  for (let x = 24; x < 80; x++) { img.px(x, 224, ST[x % 9 < 6 ? 4 : 3]); img.px(x, 223, ST[5]); }
  for (let y = 170; y < 198; y++) for (let x = 102; x < 126; x++) img.px(x, y, (x - 102) % 6 === 2 || (x - 102) % 6 === 3 ? ST[3] : LF[y < 176 ? 0 : 1]);
  for (let x = 98; x < 130; x++) { img.px(x, 168, ST[6]); img.px(x, 169, ST[4]); img.px(x, 198, ST[5]); img.px(x, 199, ST[3]); } for (let y = 170; y < 198; y++) { img.px(100, y, ST[3]); img.px(101, y, ST[2]); img.px(126, y, ST[5]); img.px(127, y, ST[6]); }
  const mc = [146, 208];
  for (let y = 194; y < 225; y++) for (let x = 130; x < 162; x++) { const d = Math.hypot(x + 0.5 - mc[0], y + 0.5 - mc[1]); if (d > 15.5) continue; const l = ((x + 0.5 - mc[0]) - (y + 0.5 - mc[1])) / (d * 1.41 + 0.01); let t = 4 + (l > 0.45 ? 1 : l < -0.4 ? -1 : 0); if (d > 14) t = l > 0 ? 5 : 2; const a = Math.atan2(y + 0.5 - mc[1], x + 0.5 - mc[0]); if (d > 4 && d < 14 && Math.abs(Math.sin(a * 6 + d * 0.3)) < 0.18) t -= 1; if (d < 3.5) t = 1; img.px(x, y, ST[Math.max(0, t)]); }
  // the upper storey: weatherboard 80 high, jettied 4 px over the stone, a hoist door with its beam and pulley
  for (let x = 6; x < 164; x++) { board(img, x, 120, 1, 7, 3, { flat: true, seed: 2 }); img.px(x, 120, WD[x % 13 < 8 ? 4 : 3]); img.px(x, 126, WD[1]); }
  for (let y = 46; y < 120; y++) for (let x = 12; x < 158; x++) { const row = Math.floor((y - 46) / 8), p = (y - 46) % 8; let t = 2 + (H(row, x >> 4, 3) > 0.6 ? 1 : 0) - (p === 7 ? 2 : p === 0 ? 0 : p === 1 ? 1 : 0); if (H(x >> 1, row, 5) > 0.9) t -= 1; if (x > 150) t += 1; img.px(x, y, idx(WD, t)); }
  for (let y = 46; y < 120; y++) { img.px(12, y, WD[1]); img.px(13, y, WD[2]); img.px(157, y, WD[4]); img.px(156, y, WD[3]); }
  for (let y = 62; y < 110; y++) for (let x = 64; x < 102; x++) { const k = (x - 64) < 19 ? 0 : 1, p = (x - 64) % 19; let t = 1 + (p < 1 || p > 17 ? -1 : 0) + (p > 14 ? 1 : 0); if (y === 62 || y === 109) t = 0; img.px(x, y, idx(WD, t)); }
  for (const y of [70, 100]) for (let x = 66; x < 100; x++) { img.px(x, y, I[x > 90 ? 4 : 3]); img.px(x, y + 1, I[2]); }
  for (let y = 62; y < 110; y++) { img.px(64, y, WD[4]); img.px(65, y, WD[3]); img.px(101, y, WD[5]); } for (let x = 62; x < 104; x++) { img.px(x, 60, WD[5]); img.px(x, 61, WD[3]); img.px(x, 110, WD[1]); }
  for (let x = 66; x < 114; x++) { img.px(x, 46 + 2, WD[4]); } limb(img, 100, 54, 118, 54, 5, 5, WD, 3); for (let y = 49; y < 60; y++) for (let x = 112; x < 124; x++) { const d = Math.hypot(x - 118, y - 55); if (d < 5.2) img.px(x, y, d < 1.6 ? I[5] : d > 4 ? I[3] : WD[d < 3 ? 3 : 2]); }
  for (let y = 56; y < 96; y++) { img.px(118, y, WD[y % 3 ? 4 : 3]); img.px(119, y, WD[2]); } for (let k = 0; k < 6; k++) { img.px(116 + (k < 3 ? 0 : 5), 98 + (k % 3), I[k % 2 ? 3 : 4]); } img.px(118, 96, I[4]); img.px(119, 97, I[4]);
  for (let y = 76; y < 98; y++) for (let x = 122; x < 142; x++) img.px(x, y, x < 124 || x > 139 || y < 78 || y > 95 ? WD[x > 139 ? 5 : 2] : LF[y < 84 ? 0 : 1]);
  for (let y = 76; y < 98; y++) { for (let i = 0; i < 3; i++) img.px(112 + i, y, WD[3 + (i === 2 ? 1 : 0) - (i === 0 ? 1 : 0)]); }
  // gable and roof: vertical boarding up to the peak, a shingled roof with a thick overhang, moss on the north slope
  boardGable(img, 8, 162, 46, 6, { b: 2, seed: 4 });
  shingleGable(img, 8, 162, 46, 4, { ov: 11, th: 11, R: WD, b: 2, seed: 9 });
  for (let x = 4; x < 166; x++) { let y = 0; while (y < 60 && !img.a(x, y)) y++; if (y < 60 && H(x >> 2, 2, 7) > 0.55) { img.px(x, y, GR[4]); img.px(x, y + 1, GR[3]); } }
  for (let y = 50; y < 118; y += 1) if (H(14, y >> 2, 3) > 0.55) img.px(14, y, GR[2]);
  mossSide(img, 14, 156, 213, 224, 5, 0.5, GR, 2);
  for (let x = 8; x < 162; x++) { if (H(x >> 1, 1, 8) > 0.82) img.px(x, 125, GR[3]); }
  foot(img, 0, W, Hh, 3, 2);
  return done(img); }
