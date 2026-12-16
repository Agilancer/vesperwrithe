// Tanners' Steps large C: the skein-dipping gantry, the Lantern Watch post and the currier's bench (roster in _large_a.mjs).
import { mk, lg, layer, overlay, rubble, kerb, flemish, timber, pole, rope, hide, skein, roll, run, bleed, soak, crust, tint, shift, box, peg, nail, bolt, strap, ring, hook,
  hl, vl, rc, over, H, cl, T, Shape, ST, LS, LM, BN, WD, BK, EA, I, DP, HL, FC, GB, LE, BT, MD, MP, WO, PO, WE, GD, WT, MS, HR, CU, VG, BZ, CR, OL } from './_large_kit.mjs';

// a sheave (pulley wheel in an iron block) hung under a beam: wheel centre (cx, cy), radius r
export function sheave(img, cx, cy, r) { box(img, cx - 1, cy - r - 4, 3, r + 3, I, 2, { hi: 1 }); for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r + 0.3) continue; const l = ((x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8) / (r + 0.01); img.px(x, y, d < 1.2 ? I[1] : d > r - 1 ? T(WD, 2 + (l > 0.3 ? 1 : l < -0.4 ? -1 : 0)) : T(WD, 3 + (l > 0.4 ? 1 : 0))); } bolt(img, cx - 1, cy - 1); }
// a skein's drip: a short run of dye under its foot
const drips = (img, x, y, R, n = 3) => { for (let j = 0; j < n; j++) img.px(x, y + j, T(R, 2 - (j === n - 1 ? 0 : 1))); };

// ---------------------------------------------------------------- 5. the skein-dipping gantry
const skeinGantry = () => mk(184, 128, (img) => {
  const F = 127, beamY = F - 118;
  // the stone dye vat between the sheerlegs: a dressed coping (22 over the floor), a rubble face, woad slopped down it
  const vx0 = 54, vx1 = 130, vt = F - 22;
  box(img, vx0 - 2, vt - 3, vx1 - vx0 + 4, 2, ST, 2, { hi: 1 });
  for (let x = vx0; x < vx1; x++) { img.px(x, vt - 1, T(WO, 1 + (H(x >> 2, 1, 3) > 0.7 ? 1 : 0))); }
  rubble(img, vx0 - 1, vt + 5, vx1 - vx0 + 2, F - vt - 4, { seed: 41, ch: 6, sw: 12 }); kerb(img, vx0 - 2, vt, vx1 - vx0 + 4, 5, { L: 26, seed: 9, b: 3 });
  for (const [x, l] of [[62, 12], [79, 9], [97, 14], [116, 10]]) run(img, x, vt + 1, l, PO, { w: 3, d: 0, seed: x });
  // the sheerlegs: an A of two oak legs at each end with a tie, the top beam laid across their crowns
  const A = (cx, b0) => { pole(img, cx - 15, F, cx - 1, beamY + 4, 5, WD, b0, { grain: true, seed: cx }); pole(img, cx + 15, F, cx + 1, beamY + 4, 5, WD, b0 - 1, { grain: true, seed: cx + 3 }); timber(img, cx - 11, F - 34, 23, 3, WD, b0 - 1, { seed: cx }); peg(img, cx - 10, F - 33, WD, 3); peg(img, cx + 9, F - 33, WD, 3); };
  A(30, 2); A(154, 2);
  timber(img, 18, beamY, 150, 6, WD, 2, { seed: 7, checks: 3, end: true }); for (const x of [26, 32, 150, 156]) peg(img, x, beamY + 2, WD, 3); strap(img, 25, beamY - 1, 11, 8, { nails: true }); strap(img, 149, beamY - 1, 11, 8, { nails: true });
  // a drying pole on two iron hooks under the beam with dry skeins: madder, weld, undyed
  for (const x of [106, 142]) { vl(img, x, beamY + 6, 8, I[3]); img.px(x + 1, beamY + 6, I[4]); }
  pole(img, 102, beamY + 15, 146, beamY + 15, 3, WD, 3, { cap: true });
  [[108, MD, 1], [115, WE, 2], [122, GB, 2], [129, MD, 1], [136, WE, 3], [142, GB, 3]].forEach(([x, R, b], i) => skein(img, x, beamY + 15, 20 + (i % 3) * 2, 5, R, b, { twist: 4, dir: i % 2 ? 1 : -1, tie: [GB[1], GB[2]] }));
  // the reel on the near A at 60: a spoked wheel (an iron-tyred oak rim, six spokes, an iron-bound hub) on an axle through the legs, the rope
  // drum behind it showing between the spokes with the rope wound on it; an iron crank off the hub with a turned oak grip
  const rx = 30, ry = F - 60, R0 = 11;
  for (let y = ry - R0 - 1; y <= ry + R0 + 1; y++) for (let x = rx - R0 - 1; x <= rx + R0 + 1; x++) { const dx = x + 0.5 - rx, dy = y + 0.5 - ry, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), l = (dx * 0.6 - dy * 0.8) / (d + 0.01);
    if (d > R0) continue; let c;
    const sa = ((a + Math.PI / 12) % (Math.PI / 3) + Math.PI / 3) % (Math.PI / 3), sd = Math.min(sa, Math.PI / 3 - sa) * d;
    if (d > R0 - 1) c = I[l > 0.3 ? 4 : l < -0.4 ? 1 : 2];
    else if (d > R0 - 3) c = T(WD, 2 + (l > 0.35 ? 1 : l < -0.4 ? -1 : 0) + (d > R0 - 2 ? 0 : -1));
    else if (d < 2.6) c = d < 1.3 ? I[1] : I[l > 0 ? 4 : 2];
    else if (sd < 1.1) c = T(WD, 4 + (l > 0.2 ? 1 : l < -0.5 ? -1 : 0));
    else if (d < 6.5) c = T(WE, 2 + ((Math.floor(d * 1.5 + a * 0.6) % 2) ? 1 : 0) - (l < -0.3 ? 1 : 0));
    else c = d < 7.5 ? WE[0] : DP[0];
    img.px(x, y, c); }
  pole(img, rx + 1, ry + 1, rx + 13, ry + 12, 2, I, 3); pole(img, rx + 14, ry + 9, rx + 14, ry + 17, 3, WD, 3, { cap: true }); img.px(rx + 13, ry + 12, I[5]);   // the crank and its grip
  // the rope: off the top of the drum, up to a sheave under the beam, along to a second over the vat, down to a ring and a bridle to the lift bar
  sheave(img, 42, beamY + 12, 4); sheave(img, 92, beamY + 12, 4);
  rope(img, 37, ry - 7, 38, beamY + 12, WE, 3); rope(img, 42, beamY + 8, 92, beamY + 8, WE, 3); rope(img, 96, beamY + 12, 96, F - 80, WE, 2);
  ring(img, 96, F - 77, 2, I, 3); rope(img, 95, F - 75, 70, F - 66, WE, 2); rope(img, 97, F - 75, 122, F - 66, WE, 3);
  // the lift bar and the wet skeins hung on it, dipped into the woad: darker and wetter toward the foot, dripping, their feet in the vat
  pole(img, 66, F - 64.5, 126, F - 64.5, 3, WD, 3, { cap: true });
  const fg = layer(img);
  [[73, PO, 3], [84, WO, 2], [95, PO, 4], [106, WO, 2], [117, PO, 3]].forEach(([x, R, b], i) => { skein(fg, x, F - 63, vt - (F - 63) + 3, 5, R, b, { twist: 5, dir: i % 2 ? 1 : -1 }); for (let y = F - 42; y < vt; y++) for (let xx = x - 3; xx <= x + 3; xx++) shift(fg, xx, y, -1); });
  for (const [x, y] of [[78, F - 40], [90, F - 33], [101, F - 44], [112, F - 36]]) for (let j = 0; j < 3; j++) fg.px(x, y + j, PO[j === 2 ? 3 : 2]);
  overlay(img, fg, { shadow: false });
  for (let x = vx0; x < vx1; x++) { if (img.get(x, vt - 2) === 0 || true) img.px(x, vt - 2, T(WO, 2 + (H(x >> 3, 2, 7) > 0.8 ? 1 : 0))); }      // the woad's surface over the skeins' feet
  for (const x of [74, 92, 110]) for (const k of [0, 2]) img.px(x + k, vt - 2, PO[5]);
  kerb(img, vx0 - 2, vt, vx1 - vx0 + 4, 2, { L: 26, seed: 9, b: 3 });
  return []; });

// ---------------------------------------------------------------- 6. the Lantern Watch post
const watchPost = () => mk(106, 160, (img) => {
  const F = 159, bx0 = 8, bx1 = 54, wallTop = F - 86, apex = F - 101;
  // the stone plinth step the box stands on
  box(img, 4, F - 5, 54, 6, ST, 3, { hi: 2 }); for (const x of [16, 33, 47]) vl(img, x, F - 4, 5, ST[1]);
  // the box: tarred black boards, oxblood-painted corner posts, sill and head, iron studs; a gable end with oxblood bargeboards
  for (let y = wallTop; y < F - 5; y++) for (let x = bx0; x < bx1; x++) { const p = (x - bx0) % 6; img.px(x, y, T(I, 1 + (p === 5 ? -1 : p === 0 ? 1 : 0) + (H(x / 6 | 0, y >> 3, 5) > 0.8 ? 1 : 0))); }
  for (let y = apex; y < wallTop; y++) { const hw = (y - apex) / (wallTop - apex) * ((bx1 - bx0) / 2 + 3); for (let x = Math.round(31 - hw); x < Math.round(31 + hw); x++) { if (x < bx0 || x >= bx1) continue; const p = (x - bx0) % 6; img.px(x, y, T(I, 1 + (p === 5 ? -1 : p === 0 ? 1 : 0))); } }
  for (const [x, w] of [[bx0, 4], [bx1 - 4, 4]]) box(img, x, wallTop - 2, w, F - 5 - wallTop + 2, MD, 1, { hi: 1, rt: 0 });
  for (let k = 0; k < 3; k++) for (let s = -1; s <= 1; s += 2) for (let t = 0; t <= 30; t++) { const x = Math.round(31 + s * t * 0.86), y = apex - 1 + Math.round(t * 0.5) + k; img.px(x, y, k === 0 ? MD[2] : k === 2 ? MD[0] : MD[1]); }
  box(img, 29, apex - 4, 5, 4, MD, 1, { hi: 1 });
  // the opening (26 x 74) in an oxblood frame with iron studs, dark inside with a bench and a hook
  const ox = 18, ow = 26, oy = F - 5 - 74;
  rc(img, ox, oy, ow, 74, DP[0]); for (let y = oy + 3; y < F - 5; y++) { img.px(ox, y, DP[1]); img.px(ox + ow - 1, y, EA[0]); } hl(img, ox, oy + 2, ow, EA[0]);
  box(img, ox + 1, F - 33, ow - 2, 3, BK, 2, { hi: 1 }); for (const x of [ox + 3, ox + ow - 5]) vl(img, x, F - 30, 25, BK[1]); hook(img, ox + 6, oy + 12, I);
  box(img, ox - 3, oy - 4, ow + 6, 4, MD, 1, { hi: 1 }); box(img, ox - 3, oy, 3, 74, MD, 1, { hi: 0, rt: 0 }); box(img, ox + ow, oy, 3, 74, MD, 1, { hi: 0, rt: 1 });
  for (let y = oy + 6; y < F - 8; y += 12) { img.px(ox - 2, y, I[4]); img.px(ox + ow + 1, y, I[4]); } for (let x = ox; x < ox + ow; x += 7) img.px(x, oy - 3, I[4]);
  hl(img, bx0, F - 6, bx1 - bx0, MD[0]);
  // the bell-cote on the apex: two posts and a little gabled cap, the alarm bell in it, its rope down the right of the box to a cleat
  for (const x of [25, 36]) box(img, x, apex - 22, 3, 18, BK, 2, { hi: 1 });
  for (let t = 0; t < 10; t++) { hl(img, 31 - Math.round(t * 1.1), apex - 28 + t, 2 * Math.round(t * 1.1) + 1, t === 0 ? MD[2] : T(I, 1 + (t < 2 ? 1 : 0))); } hl(img, 21, apex - 18, 21, MD[0]);
  const bl = [[0, 2], [-1, 3], [-2, 4], [-2, 4], [-2, 4], [-3, 6], [-3, 6], [-4, 8]];
  bl.forEach(([dx, w], j) => { for (let i = 0; i < w + 1; i++) { const u = i / w; img.px(31 + dx + i, apex - 16 + j, T(BZ, 3 + (u > 0.7 ? 2 : u > 0.45 ? 1 : u < 0.2 ? -1 : 0) + (j === 7 ? -1 : 0))); } });
  img.px(31, apex - 8, BZ[2]); img.px(31, apex - 7, BZ[4]); vl(img, 31, apex - 18, 2, I[3]);
  rope(img, 32, apex - 7, 50, apex + 6, WE, 3); rope(img, 50, apex + 6, 57, wallTop + 10, WE, 2); vl(img, 57, wallTop + 10, 46, WE[2]); for (let y = wallTop + 12; y < wallTop + 56; y += 3) img.px(57, y, WE[3]);
  box(img, 55, F - 44, 3, 6, I, 2, { hi: 1 }); img.px(56, F - 47, I[4]);
  // the crook: an iron pole in a stone socket, strapped to the box, curling over at the top; the great lantern hangs from its tip on a chain
  box(img, 64, F - 8, 16, 9, ST, 3, { hi: 2 }); box(img, 69, F - 10, 6, 2, I, 3, { hi: 1 });
  pole(img, 72, F - 9, 72, F - 138, 4, I, 2);
  for (const y of [F - 38, F - 74]) { box(img, bx1, y, 18, 3, I, 2, { hi: 1 }); bolt(img, bx1 + 1, y); box(img, 69, y - 1, 7, 5, I, 3, { hi: 1 }); }
  for (let a = 0; a <= 32; a++) { const t = Math.PI - a / 32 * Math.PI * 1.05, x = 82 + Math.cos(t) * 10, y = F - 138 - Math.sin(t) * 10; pole(img, x, y, x + 0.6, y + 0.6, 4, I, 2); }
  for (let a = 0; a < 8; a++) { const t = a / 8 * Math.PI, x = 89 + Math.cos(t) * 2, y = F - 134 + Math.sin(t) * 2; img.px(Math.round(x), Math.round(y), I[4]); }
  for (let y = F - 131; y < F - 125; y += 2) { img.px(91, y, I[4]); img.px(91, y + 1, I[2]); }
  // the great lantern: a pyramid hood with a ring, an iron frame round two horn panes lit dull amber, a drip cone beneath
  const lx = 91, lt = F - 125;
  for (let j = 0; j < 7; j++) { const hw = 2 + j * 1.3; for (let x = Math.round(lx - hw); x < Math.round(lx + hw); x++) img.px(x, lt + j, T(I, 2 + (x >= lx ? 2 : 0) + (j === 6 ? -1 : 0))); }
  box(img, lx - 10, lt + 7, 20, 2, I, 3, { hi: 1 });
  for (let y = lt + 9; y < lt + 27; y++) for (let x = lx - 8; x < lx + 8; x++) { const fr = x === lx - 8 || x === lx + 7 || x === lx || x === lx - 1 || y === lt + 18; if (fr) { img.px(x, y, T(I, x >= lx ? 3 : 2)); continue; }
    const dx = Math.abs(x + 0.5 - (x < lx ? lx - 4.5 : lx + 3.5)), dy = Math.abs(y + 0.5 - (lt + 17)); img.px(x, y, dx + dy * 0.5 < 3.5 ? GD[2] : dx + dy * 0.6 < 6 ? GD[1] : HL[2]); }
  box(img, lx - 10, lt + 27, 20, 2, I, 2, { hi: 1 }); for (let j = 0; j < 4; j++) hl(img, lx - 4 + j, lt + 29 + j, 8 - 2 * j, I[j ? 2 : 3]);
  return [[lx, lt + 17]]; });

// ---------------------------------------------------------------- 7. the currier's bench
const currierBench = () => mk(200, 76, (img) => {
  const F = 75;
  // the perch: two oak posts on stone pads, a round perch pole in their notches at 64, a hide hung over it for shaving, clamped at the foot
  for (const x of [4, 50]) { box(img, x - 2, F - 3, 11, 4, ST, 3, { hi: 2 }); timber(img, x, F - 68, 6, 65, WD, 2, { vert: true, seed: x, checks: 2, wet: 4 }); }
  pole(img, 3, F - 65.5, 59, F - 65.5, 4, WD, 3, { grain: true, cap: true });
  const hp = [[14, F - 67], [46, F - 67], [48, F - 61], [47, F - 50], [49, F - 38], [51, F - 30], [53, F - 24], [50, F - 22], [46, F - 25], [40, F - 21], [30, F - 20], [21, F - 21], [15, F - 25], [11, F - 22], [8, F - 24], [10, F - 31], [12, F - 40], [11, F - 52], [12, F - 61]];
  hide(img, hp, FC, 2, { seed: 4, veins: 5, tone: (x, y) => (y < F - 64 ? 1 : 0) + (x > 23 && x < 41 && y < F - 28 ? 1 : 0) + (x < 16 ? -1 : 0) + (y > F - 26 ? -1 : 0) });
  for (const [x0, y0] of [[26, F - 58], [31, F - 52], [35, F - 46], [28, F - 42], [33, F - 36]]) for (let i = 0; i < 6; i++) img.px(x0 + i, y0 + (i >> 2), FC[3]);    // fresh-shaved strokes
  pole(img, 8, F - 19, 52, F - 19, 3, WD, 2, { cap: true }); for (const x of [14, 46]) { rope(img, x, F - 18, x, F - 4, WE, 2); box(img, x - 2, F - 5, 5, 5, ST, 2, { hi: 1 }); }
  // the moon knife on a peg on the near post: a round blade, a hole, a crossbar grip through it
  nail(img, 6, F - 44); for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const d = Math.hypot(x, y); if (d > 5.2 || d < 2) continue; img.px(7 + x, F - 37 + y, d > 4.4 ? I[x - y > 2 ? 5 : 3] : I[x - y > 1 ? 4 : 2]); } pole(img, 3, F - 37, 11, F - 37, 2, WD, 3, { cap: true });
  // the currying table: a slate slab (top 36) on an oak frame, a shelf of folded sides lying flat between its stretchers
  const tx0 = 66, tx1 = 136, tt = F - 36;
  for (const x of [tx0 + 2, tx1 - 7]) timber(img, x, tt + 8, 5, F - tt - 8, WD, 2, { vert: true, seed: x, wet: 3 });
  timber(img, tx0 + 2, tt + 4, tx1 - tx0 - 4, 4, WD, 2, { seed: 11 }); timber(img, tx0 + 7, F - 12, tx1 - tx0 - 14, 3, WD, 1, { seed: 13 });
  box(img, tx0, tt, tx1 - tx0, 4, ST, 1, { hi: 2 }); hl(img, tx0 + 4, tt, 20, ST[4]);
  [[BT, 3, 34, 0], [LE, 3, 31, 2], [FC, 2, 29, 1]].forEach(([R, b, w, s], k) => { const y0 = F - 16 - k * 4, x0 = 80 + k * 2 + s;
    for (let j = 0; j < 4; j++) for (let i = 0; i < w; i++) { const fold = i > w - 4, rag = i < 2 && H(k, j, 9 + i) > 0.5; if (rag || (fold && (j === 0 || j === 3) && i === w - 1)) continue;
      img.px(x0 + i, y0 + j, T(R, b + (j === 0 ? 1 : j === 3 ? -1 : 0) + (fold && j < 2 ? 1 : 0))); }
    hl(img, x0 + 2, y0 + 2, w - 6, T(R, b - 1)); });
  // a hide set out on the slab, its edge falling over the front in a fold; the slicker on it; a dubbin pot with its brush
  const sp = [[tx0 + 4, tt - 2], [tx1 - 16, tt - 2], [tx1 - 12, tt - 1], [tx1 - 14, tt + 1], [tx0 + 30, tt + 1], [tx0 + 26, tt + 7], [tx0 + 20, tt + 9], [tx0 + 15, tt + 7], [tx0 + 12, tt + 2], [tx0 + 4, tt + 1]];
  hide(img, sp, BT, 3, { seed: 6, mottle: false, tone: (x, y) => (y < tt - 1 ? 1 : 0) + (y > tt + 2 ? -1 : 0) });
  box(img, tx0 + 34, tt - 6, 12, 4, I, 3, { hi: 2 }); hl(img, tx0 + 34, tt - 3, 12, I[5]); box(img, tx0 + 37, tt - 9, 6, 3, WD, 3, { hi: 1 });
  for (let j = 0; j < 9; j++) { const hw = j < 1 ? 3 : j < 2 ? 2.5 : 3.5 - (j > 6 ? 0.5 : 0); for (let x = Math.round(tx1 - 9 - hw); x < Math.round(tx1 - 9 + hw); x++) img.px(x, tt - 9 + j, T(CR, 1 + (x > tx1 - 9 ? 1 : 0) + (j === 0 ? 1 : 0) - (j > 7 ? 1 : 0))); }
  hl(img, tx1 - 11, tt - 9, 4, EA[2]); pole(img, tx1 - 9, tt - 9, tx1 - 4, tt - 16, 2, WD, 3); box(img, tx1 - 11, tt - 10, 4, 2, HR, 2, { hi: 0 });
  // the staking post: a heavy block, a stout post, a blunt half-moon iron on top with a piece of leather drawn over it
  const kx = 160; box(img, kx - 8, F - 6, 20, 7, WD, 2, { hi: 2 }); for (const x of [kx - 6, kx + 8]) peg(img, x, F - 4, WD, 3);
  timber(img, kx - 1, F - 34, 7, 28, WD, 2, { vert: true, seed: 17, checks: 1 }); strap(img, kx - 2, F - 34, 9, 3);
  box(img, kx - 2, F - 37, 9, 3, I, 2, { hi: 1 }); for (let y = -7; y <= 0; y++) for (let x = -9; x <= 9; x++) { const d = Math.hypot(x, y * 1.25); if (d > 9) continue; img.px(kx + 2 + x, F - 38 + y, d > 7.8 ? I[x - y > 3 ? 5 : 3] : T(I, 2 + (x > 2 ? 1 : 0))); }
  hide(img, [[kx - 8, F - 46], [kx - 2, F - 47], [kx + 1, F - 46], [kx - 1, F - 42], [kx - 4, F - 36], [kx - 5, F - 28], [kx - 9, F - 27], [kx - 10, F - 34], [kx - 11, F - 41]], BT, 3, { mottle: false, tone: (x, y) => (y < F - 44 ? 1 : 0) + (x < kx - 8 ? -1 : 0) });
  // finished sides folded and stacked on a pallet of two battens and a board: each a folded edge (rounded, lit) at the right, the ragged
  // hide edge at the left, the top one's shank hanging over the front
  for (const x of [173, 191]) box(img, x, F - 2, 5, 3, WD, 1, { hi: 1 }); box(img, 171, F - 4, 28, 2, WD, 2, { hi: 1 });
  [[LE, 3, 26, 0], [BT, 2, 25, 2], [LE, 2, 26, 1], [BT, 3, 24, 3]].forEach(([R, b, w, s], k) => { const y0 = F - 8 - k * 4, x0 = 172 + (k % 2);
    for (let j = 0; j < 4; j++) for (let i = 0; i < w; i++) { const fold = i > w - 4, rag = i < 2 && H(k, j, 4 + i) > 0.5; if (rag || (fold && (j === 0 || j === 3) && i === w - 1)) continue;
      img.px(x0 + i, y0 + j, T(R, b + (j === 0 ? 1 : j === 3 ? -1 : 0) + (fold && j < 2 ? 1 : 0) + (i === w - 2 && j === 2 ? -1 : 0))); }
    hl(img, x0 + 2, y0 + 2, w - 6, T(R, b - 1)); });
  for (let j = 0; j < 7; j++) { const x = 176 + Math.round(j * 0.3); img.px(x, F - 20 + j, T(BT, j > 4 ? 2 : 3)); img.px(x + 1, F - 20 + j, T(BT, 4)); img.px(x + 2, F - 20 + j, T(BT, 3)); }
  return []; });

export const ITEMS = [
  lg('lg_skein_gantry', 'A skein-dipping gantry: oak sheerlegs at each end carrying a top beam over a stone vat of woad (coping 22); on the near legs a reel at 60 (a spoked wheel with an iron-bound hub and the rope drum behind it, an iron crank with its grip); the rope runs over two sheaves to a ring and bridle that lift a bar of six wet skeins dipped in the woad, dripping; dry madder, weld and undyed skeins on a pole hung under the beam', 'floor', skeinGantry),
  lg('lg_watch_post', 'The Lantern Watch post: a sentry box (gable 100 over the floor) of tarred black boards with oxblood corner posts, bargeboards and door frame studded with iron, a 26 x 74 opening onto a dark bench; the alarm bell in a little cote on the gable, its rope down to a cleat; beside it an iron crook in a stone socket, strapped to the box, with the Watch\'s great lantern (horn panes lit dull amber) hung from its tip, its lowest edge 92 over the floor (flames)', 'floor', watchPost),
  lg('lg_currier_bench', 'A currier\'s shop: a perch (oak posts, the pole at 64) with a hide hung over it for shaving, clamped at the foot by a weighted bar, and the moon knife on its post; a slate-topped currying table (top 36) with a hide set out on it, the slicker and a dubbin pot with its brush, folded sides lying flat on the shelf below; a staking post with a blunt half-moon iron and a piece of leather drawn over it; finished sides folded and stacked on a pallet', 'floor', currierBench),
];
