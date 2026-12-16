// The Castle Approach, floor scenery C: the road's furniture (roster in _scenery_a.mjs).
import { mk, item, prism, pillow, spalls, rock, slab, post, beam, bar, rod, ringO, link, linkH, lash, cloth, horns, thornBranch, leaves, chips, streak, nudge, cord,
  Shape, render, idx, H, cl, cylTone, BAS, CYC, DP, ST, I, WD, BK, LF, GR, CP, EA, GA, RB, RG, LT, DI, LS, FL, WT, GL } from './_scenery_kit.mjs';

// ---------------------------------------------------------------- the gonfalon
const bannerPole = () => mk(30, 110, (img) => {
  // the socket stone, wedged with iron
  pillow(img, [[7, 110], [7, 99], [9, 97], [21, 97], [23, 99], [23, 110]], CYC, 3, { m: 2 });
  chips(img, 9, 101, 12, 7, 3, -1, 4); streak(img, 9, 99, 9, -1, 2, 3); spalls(img, [[11, 103, 4], [17, 100, 3]], CYC);
  // the pole, its iron bands and an iron finial (a flame-shaped spear, point up)
  post(img, 14, 8, 3, 90, WD, 2, { seed: 4, cap: false }); for (const y of [44, 76]) bar(img, 13, y, 5, 2, 3);
  img.px(13, 97, I[3]); img.px(17, 97, I[4]); img.px(12, 97, I[2]); img.px(18, 97, I[4]);
  for (let j = 0; j < 8; j++) { const hw = j < 2 ? 0.5 : j < 5 ? 1.5 : j < 7 ? 1 : 1.5; for (let x = Math.round(15.5 - hw - 0.5); x <= Math.round(15.5 + hw - 0.5); x++) img.px(x, j + (j === 0 ? 0 : 0), I[x >= 15 ? 4 : 2]); } img.px(15, 0, I[5]);
  bar(img, 13, 8, 5, 2, 3);
  // the crossbar, slung from the pole by two cords
  beam(img, 4, 12, 23, 2, WD, 2, { seed: 6, hi: 1 }); cord(img, 14, 10, 5, 12, RB, 2); cord(img, 17, 10, 25, 12, RB, 2);
  // the gonfalon: blood red, folds falling from the bar, three tails lifted a little in the wind; the black flame horns on it
  const foot = (i) => { const k = i % 7, tip = 3 - Math.abs(k - 3); return 50 + tip * 2.4 + (i > 14 ? -1 : 0); };
  cloth(img, 5, 14, 21, 58, CP, 2, { fw: 7, foot, sway: 1.6, seed: 3 });
  for (let i = 5; i < 26; i++) img.px(i, 14, CP[1]);                                                       // the hem rolled over the bar
  horns(img, 8, 22, 2, DP[0], DP[2], DP[1], DP[3]);
  for (const [x, y] of [[7, 46], [8, 47], [22, 50], [21, 51]]) nudge(img, x, y, -1);                           // weather stains low on the cloth
});

// ---------------------------------------------------------------- a lantern on a basalt pillar
const lampPillar = () => mk(18, 86, (img) => {
  // the pillar: one basalt prism set upright, a cross-joint, a chipped foot
  prism(img, 3, 86, 12, 62, { split: [0.28, 0.7], joints: [24], seed: 7 });
  // its iron cap plate and the lantern's foot ring
  bar(img, 2, 22, 14, 2, 3); bar(img, 4, 21, 10, 1, 4);
  // the horn lantern: iron corner posts and bands, four horn panes glowing dim amber from the wick inside, a cone hood and a ring
  for (let y = 7; y < 21; y++) for (let x = 4; x < 14; x++) { const post = x === 4 || x === 13 || x === 8 || x === 9, band = y === 7 || y === 20 || y === 13;
    let c; if (post || band) c = idx(I, 2 + (x >= 9 ? 2 : 0) + (y === 7 ? 1 : 0)); else { const near = Math.abs(x - 8.5) < 2.6 && y > 9 && y < 18; c = idx(LS, (near ? 5 : 4) + (x > 9 ? 1 : 0) - (y > 17 ? 1 : 0)); } img.px(x, y, c); }
  for (let j = 0; j < 3; j++) img.px(8, 15 - j, FL[j === 0 ? 3 : 4]); img.px(9, 14, FL[4]); img.px(9, 15, FL[3]);   // the flame behind the horn
  for (let j = 0; j < 4; j++) for (let x = 5 + j; x < 13 - j; x++) img.px(x, 6 - j, I[j === 3 ? 4 : x >= 9 ? 4 : 2]);
  ringO(img, 9, 1.5, 1.5, I, 3);
  chips(img, 5, 30, 8, 50, 3, 1, 8);
  return [[9, 14]];
});

// ---------------------------------------------------------------- a hitching rail
const hitchingRail = () => mk(48, 40, (img) => {
  // two squared posts of the grey stone, their heads chamfered, an iron rail leaded through them a metre up
  pillow(img, [[3, 40], [3, 4], [5, 2], [10, 2], [12, 4], [12, 40]], CYC, 3, { m: 2 });
  pillow(img, [[35, 40], [35, 5], [37, 3], [42, 3], [44, 5], [44, 40]], CYC, 3, { m: 2 });
  bar(img, 12, 6, 23, 2, 3); for (const x of [11, 35]) { img.px(x, 5, I[2]); img.px(x, 8, I[2]); }
  streak(img, 11, 8, 9, -1, 1, 4); for (const [x, y] of [[36, 9], [36, 10], [37, 11]]) img.px(x, y, EA[3]);     // rust run from the leading
  // tether rings hung from the rail, a frayed rope end left knotted in one; the rail worn bright where the reins run
  ringO(img, 19, 11, 2.5, I, 3); ringO(img, 29, 11, 2.5, I, 3); for (const x of [19, 29]) img.px(x, 8, I[3]);
  cord(img, 29, 14, 27, 23, RB, 2); cord(img, 27, 23, 28, 27, RB, 2); img.px(26, 27, RB[3]); img.px(29, 28, RB[2]);
  for (let x = 15; x < 33; x += 1) if (x % 7 < 3) img.px(x, 6, I[5]);
  for (const x0 of [4, 36]) { chips(img, x0, 18, 7, 18, 4, -1, x0); for (let y = 6; y < 10; y++) nudge(img, x0 + 6, y, 1); }
  spalls(img, [[6, 15, 4], [5, 26, 3], [38, 18, 4], [39, 31, 3]], CYC);
  rock(img, [[14, 40], [16, 38], [20, 38], [21, 40]], BAS, 3, { n: 1, seed: 3 });
});

// ---------------------------------------------------------------- a counterweight and its chain
const chainWeight = () => mk(40, 28, (img) => {
  // the weight: a tapered basalt block, rough-dressed, an iron staple leaded into its top and a shackle
  pillow(img, [[4, 28], [6, 10], [19, 9], [22, 28]], BAS, 3, { m: 2 });
  chips(img, 7, 13, 13, 13, 5, -1, 3); streak(img, 6, 11, 14, -1, 2, 6);
  for (const x of [10, 15]) { for (let y = 5; y < 10; y++) img.px(x, y, I[x > 12 ? 4 : 3]); } for (let x = 10; x < 16; x++) img.px(x, 4, I[x > 12 ? 5 : 4]); for (let x = 9; x < 17; x++) img.px(x, 9, DP[1]);
  ringO(img, 13, 3, 2, I, 3);
  // the chain: from the shackle over the block's shoulder and down its east face, then heaped link on link on the road
  const path = [[15, 3], [21, 6], [23, 12], [24, 18], [26, 22]]; let k = 0;
  for (let i = 0; i + 1 < path.length; i++) { const [x0, y0] = path[i], [x1, y1] = path[i + 1], n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 4)); for (let s = 0; s < n; s++, k++) { const x = x0 + (x1 - x0) * s / n, y = y0 + (y1 - y0) * s / n; if (Math.abs(x1 - x0) > Math.abs(y1 - y0)) linkH(img, x, y, k % 2 === 0, 5, 3); else link(img, x, y, k % 2 === 0, 5, 3); } }
  // the heap: rows of links lying, the lower rows in shadow
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4 - r; c++) { const x = 27 + c * 4 + r * 2, y = 26 - r * 3; linkH(img, x, y, (c + r) % 2 === 0, 5, 2 + (r > 0 ? 1 : 0)); }
  linkH(img, 35, 26, false, 5, 2); linkH(img, 23, 26, true, 5, 2);
});

// ---------------------------------------------------------------- a spare cart wheel
const cartWheel = () => mk(42, 38, (img) => {
  // the chock stone it leans on
  pillow(img, [[27, 38], [28, 27], [33, 24], [39, 25], [41, 30], [41, 38]], BAS, 3, { m: 2 });
  // the wheel: iron tyre, ash felloes in six segments, twelve spokes (two snapped), a banded elm hub
  const cx = 17.5, cy = 20, r = 17, lit = (x, y) => (x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8, broken = [3, 4], N = 12;
  const ang = (k) => (k / N) * Math.PI * 2 + 0.13;
  for (let k = 0; k < N; k++) { const a = ang(k), len = broken.includes(k) ? 6 : r - 4; for (let s = 4; s < len; s += 0.5) { const x = Math.round(cx + Math.cos(a) * s - 0.5), y = Math.round(cy + Math.sin(a) * s - 0.5); img.px(x, y, WD[3]); img.px(x + (Math.abs(Math.sin(a)) > 0.7 ? 1 : 0), y + (Math.abs(Math.sin(a)) > 0.7 ? 0 : 1), WD[2]); }
    if (broken.includes(k)) { const x = Math.round(cx + Math.cos(a) * len - 0.5), y = Math.round(cy + Math.sin(a) * len - 0.5); img.px(x, y, WD[5]); } }
  // the broken spokes' outer stubs, still in the felloe
  for (const k of broken) { const a = ang(k); for (let s = r - 6; s < r - 3; s += 0.5) img.px(Math.round(cx + Math.cos(a) * s - 0.5), Math.round(cy + Math.sin(a) * s - 0.5), WD[3]); }
  const gap = (a) => { const d = ((a - 2.4) + Math.PI * 4) % (Math.PI * 2); return d < 0.09; };                 // a crack between two felloes
  const sprung = (a) => { const d = ((a + 2.35) + Math.PI * 4) % (Math.PI * 2); return d < 0.75; };            // the tyre sprung off the felloe (upper west)
  for (let y = 0; y < 38; y++) for (let x = 0; x < 42; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), a = Math.atan2(y + 0.5 - cy, x + 0.5 - cx), l = lit(x, y);
    const tr = sprung(a) ? 1.2 : 0; if (d <= r + tr && d > r - 1.6 + tr) { img.px(x, y, I[cl(2 + (l > r * 0.45 ? 2 : l > 0 ? 1 : l < -r * 0.5 ? -1 : 0), 0, 5)]); continue; }
    if (d <= r - 1.6 && d > r - 4.2) { if (gap(a)) { img.px(x, y, DP[0]); continue; } img.px(x, y, idx(WD, 2 + (l > r * 0.4 ? 2 : l > 0 ? 1 : l < -r * 0.45 ? -1 : 0) + (d > r - 2.4 ? 0 : 0))); }
    if (d <= 4.2) img.px(x, y, d < 1.4 ? DP[0] : d > 3.2 ? I[cl(2 + (l > 0 ? 2 : 0), 0, 5)] : idx(WD, 3 + (l > 0 ? 1 : -1))); }
  // the felloe joints (dowelled), dark lines across the rim
  for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2 + 0.45; for (let s = r - 4; s < r - 1.6; s += 0.5) img.px(Math.round(cx + Math.cos(a) * s - 0.5), Math.round(cy + Math.sin(a) * s - 0.5), WD[1]); }
});

// ---------------------------------------------------------------- a water cask in a stone cradle
const waterCask = () => mk(44, 28, (img) => {
  // the cradle: two grey stones hollowed to a saddle
  for (const x0 of [6, 27]) pillow(img, [[x0, 28], [x0, 21], [x0 + 2, 20], [x0 + 9, 20], [x0 + 11, 21], [x0 + 11, 28]], CYC, 3, { m: 2 });
  // the cask on its side: oak staves running along it, bilged, banded round (lit on top, dark beneath); the chimes at either end
  const x0 = 3, x1 = 39, cy = 13;
  for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0), hh = 8 + 2.2 * Math.sin(u * Math.PI); for (let y = Math.round(cy - hh); y < Math.round(cy + hh); y++) { const v = (y - (cy - hh)) / (2 * hh); let t = 2 + (v < 0.12 ? 2 : v < 0.35 ? 1 : v < 0.7 ? 0 : v < 0.9 ? -1 : -2);
    if (Math.round((y - cy + 30) * 10) % 35 < 4 && v > 0.1 && v < 0.92) t -= 1; if (x === x0 || x === x1) t = x === x1 ? 3 : 1; if (H(x >> 2, y, 5) > 0.9) t -= 1; img.px(x, y, idx(WD, t)); } }
  // hoops: two iron at the chimes, two of split withy at the quarters
  for (const [hx, R, b] of [[5, I, 2], [12, RB, 2], [30, RB, 2], [36, I, 2]]) { const u = (hx - x0) / (x1 - x0), hh = 8 + 2.2 * Math.sin(u * Math.PI); for (let y = Math.round(cy - hh); y < Math.round(cy + hh); y++) { const v = (y - (cy - hh)) / (2 * hh); for (let i = 0; i < 2; i++) img.px(hx + i, y, idx(R, b + (v < 0.2 ? 2 : v < 0.5 ? 1 : v > 0.85 ? -1 : 0) + (i === 1 ? 1 : 0))); } }
  // the bung on top, the spigot in the east head with its tap, a horn cup hung on a cord from it, the drip and a level wet patch
  bar(img, 20, 2, 4, 2, 2, WD); img.px(21, 1, WD[4]); img.px(22, 1, WD[4]);
  bar(img, 40, 14, 3, 2, 3, WD); img.px(41, 12, WD[4]); img.px(41, 13, WD[3]);
  img.px(41, 16, RB[2]); img.px(41, 17, RB[2]); for (let j = 0; j < 4; j++) for (let i = 0; i < 3 - (j === 3 ? 1 : 0); i++) img.px(40 + i + (j === 3 ? 1 : 0), 18 + j, idx(GA, 2 + (i === 2 ? 1 : 0) - (j === 3 ? 1 : 0)));
  img.px(42, 24, GL[4]); for (let i = 0; i < 9; i++) img.px(34 + i, 27, i > 5 ? WT[3] : WT[2]);
});

// ---------------------------------------------------------------- a road-grit bin
const gritBin = () => mk(46, 32, (img) => {
  // the bin seen from its end: a wedge of boards, tall at the back (west), its lid sloping east to shed the rain, corner posts, an iron hinge
  for (let x = 3; x < 26; x++) { const top = Math.round(8 + (x - 3) * 0.34); for (let y = top; y < 31; y++) { const plank = Math.floor((x - 3) / 5), p = (x - 3) % 5; let t = 2 + (H(plank, 2, 3) > 0.5 ? 1 : 0); if (p === 4) t = 1; if (p === 0) t += 1; if (y === top) t += 1; if (H(x, y >> 2, 4) > 0.9 && p > 0 && p < 4) t -= 1; img.px(x, y, idx(WD, t)); } }
  for (const x of [3, 24]) post(img, x, x === 3 ? 7 : 14, 3, x === 3 ? 25 : 18, WD, 2, { seed: x });
  for (let x = 1; x < 29; x++) { const y = Math.round(6 + (x - 1) * 0.34); img.px(x, y, WD[5]); img.px(x, y + 1, WD[3]); img.px(x, y + 2, WD[1]); }                            // the lid, edge-on, overhanging
  for (let x = 2; x < 9; x++) { const y = Math.round(6 + (x - 1) * 0.34) + 1; img.px(x, y, I[x > 6 ? 4 : 3]); } bar(img, 3, 18, 24, 2, 2);
  // a shovel leaned on its east end, its iron blade on the road
  rod(img, 37, 3, 29, 26, WD, 3, 2); for (let i = -2; i < 3; i++) img.px(37 + i, 2, WD[i > 0 ? 4 : 3]);
  for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { if (j > 3 && (i === 0 || i === 5)) continue; img.px(25 + i, 26 + j - (i > 3 ? 0 : 0), I[cl(2 + (i > 3 ? 1 : 0) + (j === 0 ? 1 : 0), 0, 5)]); }
  // a grit sack slumped against it, slit, its grit run out in a little cone of grey
  for (let j = 0; j < 12; j++) { const hw = j < 3 ? 2 + j : 5 + (j > 8 ? 0.5 : 0); for (let x = Math.round(38 - hw); x < Math.round(38 + hw); x++) { const u = (x - (38 - hw)) / (2 * hw); img.px(x, 20 + j, idx(RB, 2 + cylTone(u) * 0.8 + (j === 3 ? -1 : 0) - (j === 11 ? 1 : 0))); } }
  for (let j = 0; j < 3; j++) img.px(38, 17 + j, RB[1]); img.px(37, 17, RB[2]); img.px(39, 17, RB[3]);
  for (let i = 0; i < 10; i++) { const h = Math.round(3 * Math.sin((i + 0.5) / 10 * Math.PI)); for (let j = 0; j < h; j++) img.px(29 + i, 31 - j, (i + j) % 3 === 0 ? CYC[4] : CYC[3 + (j === h - 1 ? 1 : 0)]); }
  img.px(35, 27, RB[1]); img.px(35, 28, CYC[4]);
});

// ---------------------------------------------------------------- gabions
const gabions = () => mk(42, 34, (img) => {
  // a wicker gabion: oak stakes 5 apart, withies woven over and under them in 2 px courses: each span between two stakes bellies out
  // toward us where it passes in front (lit along its top, shadowed where it bends round the stake) and the stake shows where it passes behind
  const gabion = (x, y, w, h, seed) => {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, cyl = cylTone(u), row = j >> 1, k = Math.floor(i / 5), p = i % 5, front = (row + k) % 2 === 0;
      let c; if (p === 0 && !front) c = idx(WD, 1 + (cyl > 0 ? 1 : 0)); else if (p === 0) c = idx(RB, 1 + cyl);
      else { let t = 2 + cyl + (j % 2 === 0 ? 1 : -1); if (p === 1 || p === 4) t -= 1; if (!front) t -= 1; c = idx(RB, t); }
      if (j === h - 1) c = idx(RB, 0); img.px(x + i, y + j, c); }
    for (let i = 0; i < w; i += 5) { for (let j = 1; j < 4; j++) { img.px(x + i, y - j, WD[2]); img.px(x + i + 1, y - j, WD[3]); } img.px(x + i + 1, y - 4, WD[3]); }
    // the earth fill heaped above the rim, with stones in it
    for (let i = 1; i < w - 1; i++) { const hh = Math.round(3 * Math.sin((i + 0.5) / w * Math.PI) + H(i >> 1, 1, seed) * 1.5); for (let j = 0; j < hh; j++) if (!img.a(x + i, y - 1 - j)) img.px(x + i, y - 1 - j, idx(DI, 2 + (j === hh - 1 ? 1 : 0) + (i > w * 0.6 ? 0 : -1))); }
    for (const [dx, dy] of [[3, -2], [w - 7, -2]]) { img.px(x + dx, y + dy, BAS[4]); img.px(x + dx + 1, y + dy, BAS[5]); img.px(x + dx, y + dy + 1, BAS[2]); img.px(x + dx + 1, y + dy + 1, BAS[3]); } };
  gabion(2, 8, 20, 26, 3); gabion(19, 14, 21, 20, 7);
  for (let y = 14; y < 34; y++) img.px(19, y, RB[0]);                                                     // where the near one stands before the far
  thornBranch(img, [[10, 5], [8, 2], [5, 1]], 1, { seed: 2, thorns: false, b: 3 }); leaves(img, 6, 1, 3, 2);
});

// ---------------------------------------------------------------- the guard's stool and signal drum
const drumStool = () => mk(38, 26, (img) => {
  // a three-legged stool: a thick round seat seen side-on, three splayed legs (the third behind)
  rod(img, 6, 12, 2, 25, WD, 2, 2); rod(img, 15, 12, 18, 25, WD, 3, 2); rod(img, 10, 12, 10, 24, WD, 1, 2);
  beam(img, 2, 9, 17, 4, WD, 3, { seed: 4 });
  // two drumsticks laid across the seat, knobbed
  for (let i = 0; i < 12; i++) { img.px(3 + i, 8, WD[4]); img.px(6 + i, 7, WD[5]); } img.px(14, 7, WD[5]); img.px(15, 7, WD[4]); img.px(17, 6, WD[5]); img.px(18, 6, WD[4]); img.px(18, 7, WD[3]);
  // the drum: an oak shell, blood-red counter-hoops, buff rope zig-zagged through leather tugs, the vellum head's edge on top
  const dx = 21, dy = 11, dw = 15, dh = 15;
  for (let j = 0; j < dh; j++) for (let i = 0; i < dw; i++) { const u = (i + 0.5) / dw; let c = idx(WD, 2 + cylTone(u)); if (j < 3 || j >= dh - 3) c = idx(CP, 1 + cylTone(u) * 0.8 + (j === 0 ? 1 : 0)); img.px(dx + i, dy + j, c); }
  for (let i = 1; i < dw - 1; i++) img.px(dx + i, dy - 1, GA[i > dw * 0.6 ? 3 : 2]);
  for (let k = 0; k < 4; k++) { const xa = dx + 1 + k * 4, xb = xa + 2; for (let s = 0; s <= 8; s++) { const y = dy + 3 + s, x1 = Math.round(xa + s * 2 / 8), x2 = Math.round(xb + 2 - s * 2 / 8); img.px(x1, y, GA[2]); if (xb + 2 < dx + dw) img.px(x2, y, GA[3]); } img.px(xa + 1, dy + 7, LT[3]); img.px(xa + 2, dy + 7, LT[3]); img.px(xa + 1, dy + 8, LT[2]); }
  // the sling, loose to the ground
  cord(img, dx + dw - 1, dy + 4, dx + dw + 1, dy + 14, LT, 2);
});

// ---------------------------------------------------------------- thorn bent by the wind
const thornBush = () => mk(50, 44, (img) => {
  // the two stones it splits
  pillow(img, [[26, 44], [26, 38], [29, 35], [34, 35], [35, 44]], BAS, 3, { m: 2 }); pillow(img, [[36, 44], [37, 37], [41, 36], [46, 38], [47, 44]], CYC, 3, { m: 2 });
  // the trunk out of the crack, bent hard west by the east wind; four limbs with air between them, the windward one short and turned back
  const o = { b: 3 };
  thornBranch(img, [[35, 42], [34, 35], [31, 30], [25, 27]], 3, { ...o, seed: 1, thorns: false });
  thornBranch(img, [[31, 30], [30, 22], [25, 15], [16, 10], [6, 8], [2, 9]], 2, { ...o, seed: 2 });
  thornBranch(img, [[25, 27], [17, 25], [8, 24], [2, 25]], 2, { ...o, seed: 3 });
  thornBranch(img, [[28, 29], [21, 33], [12, 36], [5, 39]], 1, { ...o, seed: 4 });
  thornBranch(img, [[34, 35], [38, 29], [39, 21], [36, 14], [30, 10]], 2, { ...o, seed: 5 });
  // twigs
  thornBranch(img, [[20, 12], [17, 6], [12, 3]], 1, { ...o, seed: 6 }); thornBranch(img, [[26, 16], [20, 18], [14, 18]], 1, { ...o, seed: 7 });
  thornBranch(img, [[13, 24], [9, 29]], 1, { ...o, seed: 8, thorns: false }); thornBranch(img, [[39, 23], [43, 19]], 1, { ...o, seed: 9, thorns: false });
  thornBranch(img, [[37, 16], [40, 11]], 1, { ...o, seed: 10, thorns: false });
  // a few dark leaves at the lee tips, and sloes (blue-black) in 2 px clusters
  for (const [x, y, sd] of [[4, 8, 1], [3, 24, 2], [12, 3, 3], [6, 38, 4], [29, 9, 5]]) leaves(img, x, y, sd, 2);
  for (const [x, y] of [[16, 11], [11, 25], [22, 19]]) { img.px(x, y + 2, DP[3]); img.px(x + 1, y + 2, DP[4]); img.px(x, y + 3, DP[2]); img.px(x + 1, y + 3, DP[3]); }
});

export const ITEMS = [
  item('sf_banner_pole', "A blood-red gonfalon with the black flame horns, three tails lifting, slung from a crossbar on a 3 m pole (110) with an iron finial, in a wedged socket stone", bannerPole),
  item('sf_lamp_pillar', 'A basalt prism pillar (62) with an iron cap and a horn lantern on it, its panes glowing dim amber; flame at ~72 over the road', lampPillar),
  item('sf_hitching_rail', 'Two squared grey stone posts (39) with an iron rail leaded through them at 34 (a metre), two tether rings, a frayed rope end', hitchingRail),
  item('sf_chain_weight', "A tapered basalt counterweight for the lifting bridge, an iron staple and shackle in its top, its heavy chain draped over and heaped", chainWeight),
  item('sf_cart_wheel', 'A spare cart wheel (34) leaned on a chock stone: iron tyre sprung off one felloe, a felloe cracked, two of its twelve spokes snapped', cartWheel),
  item('sf_water_cask', 'An oak water cask on its side in a two-stone cradle, iron and withy hoops, a bung, a spigot with a horn cup on a cord, a wet patch', waterCask),
  item('sf_grit_bin', 'A plank road-grit bin seen from its end (sloped lid, 25 at the back), a shovel leaned on it, a slit grit sack run out in a grey cone', gritBin),
  item('sf_gabions', 'Two wicker gabions (26, 20) woven on oak stakes and filled with earth and stones, a thorn seedling in one', gabions),
  item('sf_drum_stool', "A guard's three-legged stool (17) with drumsticks on it and a rope-tensioned signal drum (16) with blood-red hoops", drumStool),
  item('sf_thorn_bush', 'Black thorn bent flat west by the wind out of a crack between two stones, long lee branches, sloes and a few dark leaves', thornBush),
];
