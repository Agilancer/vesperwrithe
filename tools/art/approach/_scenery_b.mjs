// The Castle Approach, floor scenery B: the guard's gear (roster in _scenery_a.mjs).
import { mk, item, pillow, spalls, rock, slab, post, beam, bar, rod, ringO, lash, cloth, horns, hornsW, chips, streak, nudge, skull,
  Shape, render, idx, H, cl, cylTone, BAS, CYC, DP, ST, I, WD, BK, CP, BL, EA, GA, RB, RG, LT, BN, DI, HM, GR } from './_scenery_kit.mjs';

// a crossbow bolt (a quarrel): a 1 px shaft from its tail (x, y) along ang, a square quarrel head at the far end, two vanes at the
// tail; d lifts or drops its tones (back of a heap -1, front +1); vane = the ramp of its fletching; cut: snapped short, no head
function bolt(img, x, y, ang, len, d = 0, vane = CP, cut = false) { const dx = Math.cos(ang), dy = Math.sin(ang), steep = Math.abs(dy) > Math.abs(dx), dd = cl(d, -1, 1);
  // shafts stay on wood 2..3, heads on dark iron 2..4, vanes on the two dull steps of their dye: nothing on the road reads as gold or a pickup
  for (let s = 0; s < len; s++) img.px(Math.round(x + dx * s), Math.round(y + dy * s), WD[dd > 0 || (s > len - 3 && cut) ? 3 : 2]);
  if (!cut) for (let s = 0; s < 3; s++) { const X = Math.round(x + dx * (len + s)), Y = Math.round(y + dy * (len + s)); img.px(X, Y, I[3 + (dd > 0 && s === 0 ? 1 : 0)]); if (s < 2) img.px(X + (steep ? 1 : 0), Y + (steep ? 0 : 1), I[2]); }
  const nx = steep ? 1 : 0, ny = steep ? 0 : 1; for (let s = 0; s < 3; s++) { const X = Math.round(x + dx * s), Y = Math.round(y + dy * s); img.px(X - nx, Y - ny, vane[s === 0 || dd < 0 ? 1 : 2]); img.px(X + nx, Y + ny, vane[1]); } }
const PARCH = [GA[0], GA[0], GA[1], GA[1]];   // dull parchment fletching (the gambeson's buff, darkened): no vane above luma 90

// ---------------------------------------------------------------- polearms in a socket block
const polearmBlock = () => mk(32, 86, (img) => {
  const yb = 86, top = 72, sh = new Shape(32, 86);
  // shafts (dark oak, 2 px) and heads, part-mapped: 1 shaft, 2 iron head, 3 langet
  const shafts = [[8, 9], [15, 2], [23, 6]];
  for (const [x, t] of shafts) sh.rect(x, t + 13, 2, top - t - 13, 1);
  // the bill (west): a broad blade, a hook sweeping forward off its edge, a top spike and a back spur
  { const [x, t] = shafts[0]; sh.poly([[x + 0.5, t], [x + 2, t + 5], [x + 2, t + 16], [x - 1, t + 16], [x - 3, t + 11], [x - 3, t + 6], [x, t + 5]], 2); sh.poly([[x - 3, t + 6], [x - 6, t + 3], [x - 6, t + 5], [x - 3, t + 9]], 2); sh.poly([[x + 2, t + 9], [x + 5, t + 8], [x + 2, t + 11]], 2); }
  // the glaive (middle, the tallest): a long single-edged blade, its edge to the east, a back lug
  { const [x, t] = shafts[1]; sh.poly([[x + 1, t], [x + 4, t + 6], [x + 5, t + 12], [x + 3, t + 17], [x, t + 17], [x, t + 4]], 2); sh.poly([[x, t + 11], [x - 3, t + 12], [x, t + 14]], 2); }
  // the voulge (east): a tall cleaver blade lashed to the shaft at two sockets, its point running up into a spike
  { const [x, t] = shafts[2]; sh.poly([[x + 1, t], [x + 2, t + 4], [x + 6, t + 7], [x + 6, t + 15], [x + 2, t + 17], [x, t + 17], [x, t + 3]], 2); }
  for (const [x, t] of shafts) sh.rect(x, t + 17, 2, 6, 3);
  render(img, sh, { 1: { R: WD, b: 2, mode: 'cyl' }, 2: { R: I, b: 2, mode: 'box', hi: 2, rt: 2 }, 3: { R: I, b: 3, mode: 'box', hi: 1 } });
  // the cutting edges keep a thin bright line where the moon finds them; a fuller groove down each blade
  for (const [x, t] of shafts) { for (let y = t + 4; y < t + 15; y++) { const xs = []; for (let X = x - 7; X < x + 8; X++) if (sh.get(X, y) === 2) xs.push(X); if (xs.length > 3) img.px(xs[Math.floor(xs.length / 2)], y, I[1]); } }
  // blood-red tassels knotted under each head (three-tone cloth strands, falling)
  for (const [x, t] of shafts) { const y0 = t + 23; for (let j = 0; j < 6; j++) for (let i = -1; i < 3; i++) { if (j > 3 && (i === -1 || i === 2)) continue; if (j === 5 && i === 1) continue; img.px(x + i, y0 + j, CP[j === 0 ? 1 : i === 2 || (i === 1 && j < 3) ? 3 : i === -1 ? 1 : 2]); } img.px(x, y0 - 1, CP[1]); img.px(x + 1, y0 - 1, CP[2]); }
  // the socket block: one squared stone of the cyclopean grey, the shafts wedged in its drilled sockets with iron wedges
  pillow(img, [[3, 86], [3, 73], [5, 72], [27, 72], [29, 74], [29, 86]], CYC, 3, { m: 2 });
  for (const [x] of shafts) { img.px(x - 1, top, I[3]); img.px(x + 2, top, I[4]); img.px(x - 1, top + 1, DP[0]); img.px(x + 2, top + 1, DP[0]); img.px(x, top, DP[1]); img.px(x + 1, top, DP[1]); }
  chips(img, 5, 76, 22, 8, 4, -1, 3); streak(img, 5, 74, 9, -1, 2, 5); spalls(img, [[8, 77, 5], [18, 80, 6], [12, 83, 3]], CYC);
  for (let i = 4; i < 28; i++) if (i % 9 < 5) img.px(i, 85, CYC[1]);
});

// ---------------------------------------------------------------- spent bolts in a heap
const boltHeap = () => mk(38, 18, (img) => {
  // the heap is built from the back: dark bolts first, the lit ones on top; dull parchment vanes, a few dyed his red; five snapped; nothing above luma 140
  const R1 = CP;
  const B = [[2, 17, -0.05, 13, -1, PARCH], [13, 17, 0.02, 13, -1, PARCH], [23, 16, -0.12, 11, -1, R1], [6, 15, 0.25, 12, -1, PARCH, true], [17, 14, -0.32, 13, -1, PARCH],
    [26, 15, 0.12, 8, -1, PARCH, true], [3, 13, 0.12, 13, 0, R1], [12, 12, -0.15, 13, 0, PARCH], [21, 12, 0.3, 11, 0, PARCH], [9, 16, -0.55, 9, 0, PARCH, true],
    [7, 10, 0.08, 13, 1, PARCH], [16, 9, -0.22, 12, 1, R1], [20, 14, -0.04, 12, 1, PARCH], [25, 9, 0.5, 8, 1, PARCH], [14, 15, 0.7, 6, 1, PARCH, true], [11, 7, 0.35, 9, 1, PARCH]];
  for (const [x, y, a, l, d, v, c] of B) bolt(img, x, y, a, l, d, v, !!c);
});

// ---------------------------------------------------------------- the bolt chest
const boltChest = () => mk(52, 21, (img) => {
  // bolts standing heads-down in it, a ragged row of dull vanes over the rim
  for (let k = 0; k < 14; k++) { const x = 4 + k * 3 + (k > 6 ? 1 : 0), h = 1 + (k % 3 === 1 ? 1 : 0) + (k % 5 === 3 ? 1 : 0), R = k % 4 === 1 ? CP : PARCH; for (let j = 0; j < h + 2; j++) img.px(x + 1, 5 - j, WD[2]); for (let j = 0; j < h; j++) { img.px(x, 4 - j, R[1]); img.px(x + 2, 4 - j, R[2]); } }
  // the crate: three long oak boards nailed to end battens, no lid; a rope handle through the west batten
  for (const [y, b, sd] of [[5, 3, 2], [9, 2, 3], [13, 2, 4]]) beam(img, 2, y, 48, 4, WD, b, { seed: sd, hi: y === 5 ? 2 : 1 });
  for (const x of [2, 47]) post(img, x, 5, 3, 12, WD, 2, { seed: x });
  for (const x of [3, 48]) for (const y of [7, 11, 15]) img.px(x, y, I[3]);
  for (let j = 0; j < 4; j++) img.px(1, 8 + j, RB[j === 0 || j === 3 ? 1 : 2]); img.px(0, 9, RB[2]); img.px(0, 10, RB[1]);
  // his flame horns stencilled in red paint off-centre across the planks: the board joints left bare where the stencil's bridges were
  { const x0 = 30, y0 = 7; horns({ px: (x, y, c) => { if (y === 8 || y === 12) return; if (img.a(x, y)) img.px(x, y, c); } }, x0, y0, 1, CP[2], CP[3], CP[2], CP[3]);
    for (const [x, y] of [[x0 + 1, 9], [x0 + 9, 13], [x0 + 4, 10]]) img.px(x, y, WD[2]); }
  // skids under its ends, scuffed; a dark seam between the crate and the road
  beam(img, 4, 17, 10, 3, WD, 2, { seed: 7 }); beam(img, 38, 17, 10, 3, WD, 2, { seed: 8 }); for (let i = 3; i < 49; i++) if (i < 14 || i > 37) img.px(i, 20, WD[1]);
  chips(img, 6, 10, 38, 6, 5, -1, 6);
});

// ---------------------------------------------------------------- two quivers
const quivers = () => mk(34, 22, (img) => {
  // brown hair-on hide over a wooden former, two or three dark patches, the hair's lie lit on the east; a 2 px rawhide binding at the mouth
  const hide = (x, y, w, h, vert, patches) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = vert ? i : j, u = (a + 0.5) / (vert ? w : h);
      const t = 2 + (vert ? cylTone(u) : (u < 0.3 ? 1 : u > 0.78 ? -1 : 0)), dark = patches.some(([px, py, rx, ry]) => Math.hypot((i + 0.5 - px) / rx, (j + 0.5 - py) / ry) < 1 + (H(i, j, x + y) - 0.5) * 0.7);
      img.px(x + i, y + j, idx(RG, dark ? Math.min(1, t - 1) : t)); } };
  // the standing quiver (15, about 40 cm): the bolts' shafts and dull vanes stand out of it
  for (let k = 0; k < 3; k++) { const x = 4 + k * 2, top = 1 + (k % 2) * 2; for (let j = top; j < 6; j++) img.px(x + 1, j, WD[2]); const R = k === 1 ? CP : PARCH; for (let j = 0; j < 3; j++) { img.px(x, top + j, R[1]); img.px(x + 2, top + j, R[j === 0 ? 2 : 1]); } }
  hide(3, 7, 8, 13, true, [[2.5, 3.5, 1.6, 2.4], [5.5, 9.5, 1.8, 1.4], [1, 11, 1, 1.3]]); for (let i = 3; i < 11; i++) { img.px(i, 5, GA[i > 7 ? 2 : 1]); img.px(i, 6, GA[i > 8 ? 1 : 0]); }
  beam(img, 3, 19, 8, 3, WD, 1, { hi: 1 });
  for (let j = 0; j < 7; j++) img.px(1 + (j > 0 && j < 6 ? 0 : 1), 9 + j, LT[j === 0 || j === 6 ? 2 : 3]); img.px(11, 10, I[3]); img.px(11, 11, I[2]);
  // the second, fallen on its side, mouth east: its bolts spilled out in a fan on the road
  hide(14, 16, 12, 6, false, [[4.5, 2, 2.6, 1.6], [9.5, 4.5, 1.6, 1.4]]); for (let j = 16; j < 22; j++) { img.px(26, j, GA[j < 18 ? 2 : 1]); img.px(27, j, GA[j < 18 ? 1 : 0]); } beam(img, 12, 16, 2, 6, WD, 1, { hi: 1, ends: false });
  bolt(img, 29, 18, -0.3, 3, 0, CP); bolt(img, 28, 20, 0.0, 3, 0, PARCH); bolt(img, 29, 21, 0.1, 2, -1, PARCH);
});

// ---------------------------------------------------------------- a shield of the Gate on a stake
const shieldStake = () => mk(28, 68, (img) => {
  // the stake: squared, cut to a point, driven into a collar of stones
  post(img, 12, 5, 4, 56, WD, 2, { seed: 5, cap: false }); img.px(13, 3, WD[3]); img.px(14, 3, WD[4]); img.px(12, 4, WD[2]); img.px(13, 4, WD[3]); img.px(14, 4, WD[3]); img.px(15, 4, WD[4]); img.px(13, 2, WD[4]);
  // the peg and the shield's guige strap over it
  bar(img, 16, 12, 4, 2, 3); for (const [x0, y0, x1, y1] of [[17, 12, 5, 18], [18, 12, 22, 18]]) { const n = 14; for (let s = 0; s <= n; s++) img.px(Math.round(x0 + (x1 - x0) * s / n), Math.round(y0 + (y1 - y0) * s / n), LT[s % 3 === 0 ? 3 : 2]); }
  // the heater: a convex board, black, iron-rimmed, the red flame horns on it; a gouge in its west edge, a bolt in it
  const sx = 3, sy = 17, sw = 22, shh = 26, shape = (i, j) => { const v = j / shh; if (v < 0.45) return true; const hw = (sw / 2) * Math.cos(((v - 0.45) / 0.55) * Math.PI * 0.5) ** 0.7; return Math.abs(i + 0.5 - sw / 2) <= hw; };
  for (let j = 0; j < shh; j++) for (let i = 0; i < sw; i++) { if (!shape(i, j)) continue; const edge = !shape(i - 1, j) || !shape(i + 1, j) || j === 0 || !shape(i, j + 1); const u = (i + 0.5) / sw;
    img.px(sx + i, sy + j, edge ? idx(I, 2 + (u > 0.6 || j === 0 ? 2 : 0)) : idx(DP, 2 + cylTone(u) * 0.8 + (j < 2 ? 1 : 0))); }
  horns(img, sx + 3, sy + 5, 2, CP[2], CP[3], CP[3], CP[4]);
  for (const [x, y] of [[sx, sy + 9], [sx, sy + 10], [sx + 1, sy + 10], [sx, sy + 11]]) img.px(x, y, 0); for (const [x, y] of [[sx + 1, sy + 9], [sx + 2, sy + 10], [sx + 1, sy + 11]]) img.px(x, y, WD[3]);
  bolt(img, sx + 20, sy + 13, -2.55, 7, 0, PARCH, false);
  for (const [x, y] of [[sx + 15, sy + 15], [sx + 16, sy + 15]]) img.px(x, y, CP[1]);
  // the collar of stones
  pillow(img, [[3, 67], [4, 62], [8, 60], [12, 61], [12, 67]], BAS, 3, { m: 2 }); pillow(img, [[15, 67], [15, 61], [19, 59], [24, 61], [25, 67]], CYC, 3, { m: 2 }); pillow(img, [[10, 67], [11, 63], [16, 63], [17, 67]], BAS, 4, { m: 2 });
});

// ---------------------------------------------------------------- a broken pavise
const brokenPavise = () => mk(46, 42, (img) => {
  // the stone it fell back against
  pillow(img, [[29, 41], [30, 28], [35, 24], [41, 25], [44, 31], [44, 41]], BAS, 3, { m: 2 });
  // the pavise: a tall board shield (46 whole, 24 wide), round-shouldered, iron-shod, a raised keel down its middle, leaning back 24 degrees;
  // its upper east corner split away along the grain and across. Painted blood red with the black flame horns, flaking at the edges
  const a = 0.42, ux = Math.sin(a), uy = -Math.cos(a), vx = Math.cos(a), vy = Math.sin(a), ox = 6, oy = 40, W = 24, L = 44, c0 = W / 2, dc = 26;
  for (let y = 0; y < 42; y++) for (let x = 0; x < 46; x++) { const px = x + 0.5 - ox, py = y + 0.5 - oy, s = px * vx + py * vy, t = px * ux + py * uy; if (s < 0 || s >= W || t < 0 || t >= L) continue;
    const sr = Math.min(s, W - s), tr = L - t; if (sr < 4 && tr < 4 && Math.hypot(4 - sr, 4 - tr) > 4) continue;                       // round shoulders
    if (s > c0 + 1.5 && t > 30 - (s - c0) * 0.55 + ((Math.floor(s) % 3) === 0 ? 1 : 0)) continue;                                    // the split
    const keel = Math.abs(s - c0) < 1.2, rim = sr < 1.3 || tr < 1.3 || t < 1.3, brk = s > c0 + 1.5 && t > 28.5 - (s - c0) * 0.55;
    const d = Math.hypot(s - c0, t - dc), hornD = d > 5.4 && d < 7.8 && t < dc + 0.6 && Math.abs(s - c0) > 1.4, flameD = Math.abs(s - c0) < 2.2 - Math.max(0, t - (dc - 3)) * 0.5 && t > dc - 7 && t < dc + 1;
    const flake = (H(Math.floor(s / 4), Math.floor(t / 4), 5) > 0.84 && (sr < 5 || t < 8)) || (t < 4 && H(Math.floor(s / 3), 1, 9) > 0.5);
    let c; if (rim) c = idx(I, 2 + (s >= W - 1.3 || tr < 1.3 ? 2 : 0)); else if (brk) c = WD[4]; else if (keel) c = idx(CP, 3 + (s > c0 ? 1 : 0));
    else if (flake) c = H(Math.floor(s / 2), Math.floor(t / 2), 3) > 0.5 ? GA[2] : WD[3]; else if (hornD || flameD) c = DP[1 + (flameD ? 1 : 0)];
    else c = idx(CP, 2 + (s > W * 0.66 ? 1 : s < W * 0.2 ? -1 : 0));
    img.px(x, y, c); }
  // the bolt that split it, still in the board, and the snapped prop-leg on the ground
  bolt(img, 3, 22, -0.45, 9, 0, PARCH); rod(img, 14, 41, 28, 39, WD, 2, 2); for (const [x, y] of [[28, 38], [29, 38], [29, 37]]) img.px(x, y, WD[4]);
});

// ---------------------------------------------------------------- a helm tree
const helmTree = () => mk(36, 58, (img) => {
  // the post on a cross foot, braced; pegs left and right
  post(img, 16, 3, 4, 50, WD, 2, { seed: 6 }); beam(img, 6, 52, 24, 4, WD, 2, { seed: 2 }); rod(img, 11, 51, 16, 45, WD, 2, 2); rod(img, 25, 51, 20, 45, WD, 3, 2);
  for (const [x, y] of [[12, 8], [20, 20], [12, 31]]) { beam(img, x, y, 4, 2, WD, 3, { hi: 1 }); }
  // a kettle hat hung by its strap from the top-left peg: a round crown, a broad brim
  const dome = (cx, y, w, h, b) => { for (let j = 0; j < h; j++) { const hw = (w / 2) * Math.sqrt(1 - ((h - j - 0.5) / h) ** 2); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); img.px(x, y + j, idx(I, b + cylTone(u) + (j === 0 ? 1 : 0))); } } };
  dome(8, 12, 10, 6, 2); for (let i = 1; i < 16; i++) img.px(i, 18, I[i > 10 ? 4 : 3]); for (let i = 2; i < 15; i++) img.px(i, 19, I[1]); img.px(13, 9, LT[2]); img.px(12, 10, LT[3]); img.px(11, 11, LT[2]);
  // a sallet on the right peg: a deep bowl swept back into a long tail, the sight cut across its brow
  for (let j = 0; j < 9; j++) { const hw = j < 2 ? 3 + j : j < 6 ? 5 : 5 + (j - 5) * 0.8; for (let x = Math.round(26 - hw); x < Math.round(26 + hw + (j > 5 ? (j - 5) * 1.2 : 0)); x++) { const u = (x - (26 - hw)) / (2 * hw); img.px(x, 22 + j, idx(I, 2 + cylTone(Math.min(0.99, u)) + (j === 0 ? 1 : 0))); } }
  for (let i = 21; i < 27; i++) img.px(i, 26, DP[0]); for (let i = 21; i < 27; i++) img.px(i, 27, I[3]); img.px(24, 21, I[4]); img.px(25, 21, I[3]);
  // a great helm on the low peg: flat-topped, barrel-sided, two sights and a cross of breaths
  for (let j = 0; j < 13; j++) for (let i = 0; i < 11; i++) { if ((j === 0 || j === 12) && (i === 0 || i === 10)) continue; const u = (i + 0.5) / 11; img.px(3 + i, 33 + j, idx(I, 2 + cylTone(u) + (j === 0 ? 2 : 0) - (j === 12 ? 1 : 0))); }
  for (const i of [4, 5, 6, 8, 9, 10, 11]) img.px(i, 38, DP[0]); for (let i = 4; i < 13; i++) img.px(i, 39, I[3]); for (let j = 40; j < 45; j++) img.px(8, j, I[4]);
  for (const [x, y] of [[5, 42], [11, 42], [5, 44], [11, 44]]) img.px(x, y, DP[0]);
  for (let i = 3; i < 14; i++) if (i % 2) img.px(i, 34, I[4]);
});

// ---------------------------------------------------------------- a warning post
const warningPost = () => mk(32, 52, (img) => {
  // a pointed stake driven into a heaped mound of earth, packed with two stones
  post(img, 14, 3, 4, 47, WD, 1, { seed: 3, cap: false }); for (let i = 0; i < 4; i++) img.px(14 + i, 2, WD[i === 3 ? 3 : 2]); img.px(15, 1, WD[2]); img.px(16, 1, WD[3]); img.px(16, 0, WD[3]);
  for (let i = 0; i < 20; i++) { const h = Math.round(4 * Math.sin((i + 0.5) / 20 * Math.PI)); for (let j = 0; j < h; j++) img.px(6 + i, 51 - j, idx(DI, 2 + (j === h - 1 ? 1 : 0) - (i < 4 ? 1 : 0))); }
  for (const [x, w] of [[11, 3], [18, 4]]) for (let i = 0; i < w; i++) { img.px(x + i, 48, idx(BAS, 3 + (i === w - 1 ? 1 : 0))); img.px(x + i, 49, idx(BAS, 2)); }
  // a board of two planks nailed straight onto the post, 30 to 44 px up: painted blood red with the black flame horns, chipped to the grain
  beam(img, 6, 7, 20, 7, WD, 2, { seed: 7, hi: 1 }); beam(img, 7, 14, 20, 8, WD, 2, { seed: 8, hi: 1 });
  for (let j = 7; j < 22; j++) for (let i = 7; i < 26; i++) { if (j === 13 || j === 21 || (j > 13 && i < 8)) continue; if (H(i >> 1, j >> 1, 4) > 0.82) continue; img.px(i, j, CP[(j < 9 || j === 14 ? 3 : 2) + (i > 23 ? 1 : 0) - (i < 9 ? 1 : 0)]); }
  horns(img, 11, 10, 1, DP[0], DP[2], DP[1], DP[3]);
  for (const [x, y] of [[15, 8], [16, 19]]) { img.px(x, y, I[3]); img.px(x + 1, y, I[2]); }
  // the skull set low on a stub of iron in the mound, dulled bone, dark sockets
  for (let j = 45; j < 49; j++) img.px(22, j, I[j === 45 ? 3 : 2]);
  skull(img, 19, 39, BN, 0, 0);
});

export const ITEMS = [
  item('sf_polearm_block', 'A squared cyclopean socket block holding three polearms upright with iron wedges: a bill, a glaive (84) and a voulge, blood-red tassels under the heads', polearmBlock),
  item('sf_bolt_heap', 'Spent and snapped crossbow bolts swept into a heap: quarrel heads, parchment and blood-red vanes (bolts 13 long)', boltHeap),
  item('sf_bolt_chest', 'A long lidless oak bolt crate (48 x 18) on skids, three boards on end battens, bolts standing heads-down in it, the flame horns stencilled off-centre across its planks', boltChest),
  item('sf_quivers', 'Two brown hair-on hide bolt quivers (about 40 cm) with rawhide mouth bindings: one standing full, one fallen on its side spilling its bolts', quivers),
  item('sf_shield_stake', 'A black heater shield of the Gate with the red flame horns hung by its strap on a pointed stake (66) in a collar of stones, a bolt in it', shieldStake),
  item('sf_broken_pavise', 'A split pavise (46 whole) fallen back against a basalt stone, its red paint flaking to gesso and grain, the bolt that broke it still in it', brokenPavise),
  item('sf_helm_tree', 'A peg post on a braced foot (53) hung with a kettle hat, a sallet and a great helm, blackened iron', helmTree),
  item('sf_warning_post', 'A pointed stake in a mound with a red board of the black flame horns nailed to it (30 to 44 px up), a dulled skull set low on an iron stub in the mound', warningPost),
];
