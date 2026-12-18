// The Foundry scenery: WALL pieces, second part (roster in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
// Each shows how it is fixed: batten nails, rail brackets, pintle straps, staples, a bolted plate and hook.
import { mk, item, over, block, bar, bolt, nut, nail, rustRun, ring, chain, chainPath, hook, rope, twine, pole, board, solid, segD, circD, ellD, boxD, polyD,
  turned, bell, clapper, soot, shade, clump, step, H, idx, cl, OL, FB, LO, SA, BZ, VG, I, WD, DP, HM, RG, LT, ST, CW, TN, CU, CK, SN, LS } from './_scenery_kit2.mjs';
import * as K from './_large_kit.mjs';

// ------------------------------------------------------------ sw_calipers
// The founder's measuring things on an oak batten nailed to the wall, hung on its pegs: great outside calipers (two bowed legs riveted at the head,
// the tips turned in), inside calipers (straight legs, the tips turned out), an oak square shod with an iron edge, and the diameter rod, notched at
// uneven places for the bells it has measured, hung on a thong.
const calipers = () => mk(58, 52, (img) => {
  board(img, 1, 3, 56, 4, WD, 3, { seed: 4 }); for (const x of [5, 51]) nail(img, x, 4);
  // pegs seen end-on on the batten's face
  const peg = (x) => { img.px(x, 5, WD[2]); img.px(x + 1, 5, WD[5]); img.px(x, 6, WD[1]); img.px(x + 1, 6, WD[3]); };
  // the outside calipers: two legs bowing out and back in to the tips, the rivet head at the top over the peg
  const ox = 12; for (const f of [-1, 1]) rope(img, [[ox + 0.5, 8], [ox + 0.5 + f * 4.5, 14], [ox + 0.5 + f * 7.5, 24], [ox + 0.5 + f * 6.5, 34], [ox + 0.5 + f * 2.5, 40], [ox + 0.5 + f * 1.2, 40.5]], { w: 2, R: I, b: f > 0 ? 3 : 2, lay: 99 });
  solid(img, (X, Y) => circD(X, Y, ox + 0.5, 8, 2.4), I, 3, { box: [ox - 3, 5, ox + 4, 11], hw: 1.6, crown: 0.7 }); peg(ox, 5);
  img.px(ox - 1, 41, I[4]); img.px(ox + 2, 41, I[4]);
  // the inside calipers: straight legs splayed a little from the head, their tips turned out in small feet
  const ix = 25; for (const f of [-1, 1]) { pole(img, ix + 0.5, 9, ix + 0.5 + f * 3.5, 33, 2, I, f > 0 ? 3 : 2); img.px(ix + 0.5 + f * 3.5 + f, 33, I[3]); img.px(ix + 0.5 + f * 3.5 + f * 2, 32, I[4]); }
  solid(img, (X, Y) => circD(X, Y, ix + 0.5, 8.5, 2.1), I, 3, { box: [ix - 3, 5, ix + 4, 11], hw: 1.5, crown: 0.7 }); peg(ix, 5);
  // the square: an oak stock down from its peg hole, the blade out along the foot, an iron edge strip on the blade
  const sx = 34; board(img, sx, 8, 3, 36, WD, 3, { vert: true, seed: 9 }); board(img, sx, 41, 13, 3, WD, 3, { seed: 2, ends: false });
  for (let x = sx + 3; x < sx + 13; x++) img.px(x, 44, I[3]); img.px(sx + 12, 44, I[4]); img.px(sx + 1, 9, DP[0]); peg(sx + 1, 5);
  // the diameter rod on its thong, notched where bells were measured (uneven places), an iron ferrule at its foot
  const rx = 50; twine(img, [[rx + 0.5, 7], [rx - 0.5, 9], [rx + 0.5, 11]], LT, 2); peg(rx, 5);
  for (let y = 12; y <= 46; y++) { img.px(rx, y, WD[3]); img.px(rx + 1, y, WD[4]); }
  for (const y of [16, 19, 27, 31, 40]) { img.px(rx + 1, y, WD[1]); img.px(rx, y, WD[2]); }
  for (let y = 47; y <= 49; y++) { img.px(rx, y, I[2]); img.px(rx + 1, y, I[4]); }
  return []; });

// ------------------------------------------------------------ sw_fire_buckets
// Three leather fire buckets hung by their handles on S-hooks from an oak rail on two iron brackets: tall, stitched up one side, a rolled rim and a
// rawhide foot band, the bell painted on each in dull ochre (the foundry's own device); one's paint flaked half away, one patched, one hung lower on a
// longer handle. Every foundry kept them full by the door.
const fireBuckets = () => mk(48, 34, (img) => {
  board(img, 2, 3, 44, 4, WD, 3, { seed: 6 });
  for (const bx of [3, 41]) { for (let y = 7; y <= 12; y++) { img.px(bx, y, I[2]); img.px(bx + 1, y, I[3]); } for (let x = bx; x <= bx + 3; x++) img.px(x, 7, I[3]); bolt(img, bx, 11, I, 3); }
  // the painted bell: a small dull ochre bell (crown, flare, lip) with one lit step on its east side, part flaked where `flake` says
  const bellMark = (cx, y, flake) => { const rows = ['.xx.', '.xxx', 'xxxx', 'xxxx', 'xxxxx']; rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { if (r[i] !== 'x') continue; const X = cx - 2 + i, Y = y + j; if (flake && flake(X, Y)) continue; img.px(X, Y, i >= 3 ? LS[5] : LS[4]); } }); img.px(cx, y + 5, LS[3]); };
  const bucket = (cx, top, h, seed, o = {}) => { const wt = 4, wb = 5;
    for (let j = 0; j < h; j++) { const hw = wt + (wb - wt) * j / (h - 1); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let t = 2 + (u > 0.72 ? 1 : u < 0.2 ? -1 : 0); if (j < 2) t = j === 0 ? 4 : 3; if (j >= h - 2) t = j === h - 1 ? 1 : 2; img.px(x, top + j, LT[t]); } }
    // the seam up the west third, its stitches in pairs
    for (let j = 3; j < h - 2; j++) if ((j + seed) % 3 !== 0) img.px(Math.round(cx - 2), top + j, LT[1]);
    // the handle: a rawhide strap from the rim's sides up to the hook
    const hy = o.hy ?? top - 6; rope(img, [[cx - 4, top + 1], [cx - 3.5, hy + 3], [cx, hy], [cx + 3.5, hy + 3], [cx + 4, top + 1]], { w: 1, R: LT, b: 3, lay: 99 });
    // the S-hook from the rail
    for (let y = 7; y <= hy; y++) img.px(cx, y, I[3]); img.px(cx + 1, 7, I[4]); img.px(cx - 1, hy, I[2]);
    bellMark(cx, top + 4, o.flake); if (o.patch) { for (const [x, y] of o.patch) img.px(x, y, LT[1]); } };
  bucket(10, 12, 15, 1);
  bucket(24, 15, 14, 2, { flake: (x, y) => (x + y * 2) % 5 < 2 || x > 25, hy: 10 });
  bucket(37, 12, 15, 3, { patch: [[34, 20], [35, 20], [34, 21], [35, 21], [36, 21]] });
  return []; });

// ------------------------------------------------------------ sw_wall_jib
// A small oak jib crane on the wall for lifting moulds and boxes: the post turns in two iron pintle straps (each a bolted plate with an eye), the arm
// is tenoned into its head and carried by a raking strut, all the joints strapped and bolted; at the arm's tip a sheave in iron cheeks, the rope over
// it down to a hook with a thimble, its fall run back to a cleat on the post and made fast there.
const wallJib = () => mk(64, 70, (img) => { const px0 = 4, ay = 8;
  // the post and the pintle plates
  board(img, px0, 4, 5, 63, WD, 3, { vert: true, seed: 5 }); for (let x = px0; x < px0 + 5; x++) img.px(x, 4, WD[x === px0 + 4 ? 5 : 4]);
  for (const sy of [10, 58]) { block(img, 1, sy, 3, 7, I, 2, { hi: 1 }); bolt(img, 1, sy + 1, I, 3); for (let x = px0 - 1; x <= px0 + 5; x++) { img.px(x, sy + 2, I[x === px0 + 5 ? 4 : 3]); img.px(x, sy + 3, I[1]); } }
  // the arm: tenoned through the post's head (its end shows past the post), a bevelled tip
  board(img, px0 - 2, ay, 58, 4, WD, 3, { seed: 2 }); for (let j = 0; j < 4; j++) img.px(px0 - 2, ay + j, WD[1]);
  for (let j = 0; j < 4; j++) img.px(px0 + 56, ay + j, WD[j === 0 ? 4 : 3]);
  // the strut: from the post low down up to the arm's middle, its ends cut to the joints
  pole(img, px0 + 5, 48, 38, ay + 4, 3, WD, 3, { grain: true, seed: 3 });
  // iron straps and bolts at the joints
  for (const [x, y] of [[px0 + 1, ay - 1], [px0 + 5, 45], [35, ay + 1]]) { block(img, x, y, 4, 6, I, 2, { hi: 1 }); bolt(img, x + 1, y + 2, I, 3); }
  // the sheave at the tip in its cheek strap
  const sx = 56, sy = ay + 7; for (let y = ay + 2; y <= sy + 3; y++) { img.px(sx - 4, y, I[2]); img.px(sx + 4, y, I[4]); } ring(img, sx, sy, 1.2, 3.6, I, 3); img.px(sx, sy, I[4]);
  // the rope: down from the sheave's east side to the thimble and hook; the fall from its west side back to the cleat on the post
  rope(img, [[sx + 3.5, sy], [sx + 3.5, 30], [sx + 3.5, 37]], { w: 2, R: HM, b: 2 });
  ring(img, sx + 3.5, 39, 0.8, 2.3, I, 3);
  solid(img, (X, Y) => { const a = Math.min(segD(X, Y, sx + 3.5, 41, sx + 3.5, 44) - 1.3, Math.max(circD(X, Y, sx + 1.5, 46, 3.3), -circD(X, Y, sx + 1.5, 46, 1.3))); return X < sx + 1.5 && Y < 46 ? Math.max(a, sx + 1.5 - X - 2.5) : a; }, I, 3, { box: [sx - 4, 40, sx + 7, 51], hw: 1.2, crown: 0.75 });
  rope(img, [[sx - 3.5, sy], [36, 22], [20, 30], [px0 + 6, 36]], { w: 2, R: HM, b: 2 });
  // the cleat on the post and the fall made fast, its tail hanging
  for (let x = px0 - 1; x <= px0 + 7; x++) { img.px(x, 36, WD[x > px0 + 4 ? 5 : 4]); img.px(x, 37, WD[2]); }
  rope(img, [[px0 + 6, 35], [px0 + 3, 37], [px0 + 1, 35.5]], { w: 2, R: HM, b: 3 });
  rope(img, [[px0 + 1, 37], [px0 + 0.5, 42], [px0 + 1.5, 47]], { w: 2, R: HM, b: 2 });
  return []; });

// ------------------------------------------------------------ sw_moulder_tools
// The loam moulder's finishing tools on an oak board nailed to the wall, held in loops of a leather strap tacked along it, blades up: a pointed
// trowel, a square-ended one, a spoon slick, a bead sleeker with its round end, a long lifter with its foot turned, and a little flat rammer hung
// from a nail by its thong. The handles are dark with use, the blades dull with dried loam at their roots.
const moulderTools = () => mk(42, 26, (img) => { const by = 13;
  board(img, 2, by, 38, 5, WD, 2, { seed: 8 }); for (let x = 2; x < 40; x++) img.px(x, by, WD[x > 34 ? 4 : 3]); for (const x of [4, 36]) nail(img, x, by + 2);
  // a handle in the strap: a short dark grip down from the strap, its ferrule above the board
  const grip = (x, len) => { for (let y = by + 1; y < by + 1 + len; y++) { img.px(x, y, WD[1]); img.px(x + 1, y, WD[2]); } img.px(x, by - 1, I[3]); img.px(x + 1, by - 1, I[4]); };
  // a pointed trowel: a leaf blade on a short cranked shank
  grip(7, 8); solid(img, (X, Y) => polyD(X, Y, [[8, by - 2], [5, by - 5], [6, by - 9], [8, by - 11.5], [10, by - 9], [11, by - 5]]), I, 3, { box: [4, by - 12, 12, by - 1], hw: 1.2, crown: 0.7 });
  // a square-ended trowel
  grip(14, 7); solid(img, (X, Y) => boxD(X, Y, 13, by - 9, 17, by - 2.5), I, 3, { box: [12, by - 10, 18, by - 2], hw: 1, crown: 0.7 });
  // a spoon slick: a thin shank, an oval spoon at its tip
  grip(21, 8); for (let y = by - 6; y <= by - 2; y++) { img.px(21, y, I[2]); img.px(22, y, I[4]); } solid(img, (X, Y) => ellD(X, Y, 22, by - 8.5, 1.7, 2.6), I, 3, { box: [19, by - 12, 25, by - 5], hw: 1.2, crown: 0.75 });
  // a bead sleeker: a shank bent to a round bead
  grip(27, 7); rope(img, [[27.5, by - 2], [27.5, by - 6], [29, by - 8]], { w: 2, R: I, b: 3, lay: 99 }); solid(img, (X, Y) => circD(X, Y, 30.5, by - 8.5, 1.6), I, 3, { box: [28, by - 11, 33, by - 6], hw: 1.2, crown: 0.7 });
  // a long lifter: a thin flat bar standing past the board's top, its foot turned to the east
  grip(33, 8); for (let y = by - 12; y <= by - 2; y++) { img.px(33, y, I[2]); img.px(34, y, I[4]); } for (let x = 34; x <= 36; x++) { img.px(x, by - 12, I[4]); img.px(x, by - 11, I[2]); }
  // the strap: a leather band tacked across the grips in loops
  for (let x = 3; x <= 38; x++) { const loop = [7, 8, 14, 15, 21, 22, 27, 28, 33, 34].includes(x); img.px(x, by + 2, LT[loop ? 3 : 2]); img.px(x, by + 3, LT[loop ? 2 : 1]); }
  for (const x of [11, 19, 25, 31]) img.px(x, by + 2, I[4]);
  // dried loam at the blades' roots
  for (const [x, y] of [[7, by - 3], [8, by - 4], [14, by - 3], [15, by - 3]]) over(img, x, y, LO[3]);
  return []; });

// ------------------------------------------------------------ sw_vent_grate
// A cast-iron LOUVRED vent let into the brick to draw the foundry's fumes: a heavy moulded frame (a lit outer bead, a sunk fillet) bolted
// to the wall through its sides, and in it five cast louvre blades sloping down and out, each showing its lit upper face and the dark gap
// under it, soot and moulding sand lying on the blades' upper faces, the frame's bead rusted in patches; the fourth blade cracked and dropped at one end. Soot has gathered over the frame's head where the draught pulls into it;
// rust bleeds from the lower lug. (No round boss: a disc in a square on a wall reads as a clock.)
const ventGrate = () => K.mk(34, 30, (img) => { const x0 = 1, y0 = 1, w = 32, h = 28;
  // the lugs either side, bolted
  // the frame: a 3 px moulding round the opening, lit top and east, the sunk fillet inside it
  K.box(img, x0, y0, w, h, I, 1, { hi: 3, rt: 2, lf: 0, lo: 0 }); for (let x = x0; x < x0 + w; x++) for (let y = y0; y < y0 + h; y++) { const e = Math.min(x - x0, y - y0, x0 + w - 1 - x, y0 + h - 1 - y); if (e < 2 && K.vn(x * 0.4, y * 0.4, 13) > 0.56) img.px(x, y, K.Z.rust[e === 0 && y === y0 ? 2 : 1]); } K.hl(img, x0, y0 + h - 1, w, DP[1]); for (let x = x0 + 2; x < x0 + w - 2; x++) { img.px(x, y0 + 2, DP[0]); img.px(x, y0 + h - 3, I[4]); } for (let y = y0 + 2; y < y0 + h - 2; y++) { img.px(x0 + 2, y, DP[0]); img.px(x0 + w - 3, y, I[4]); }
  // the opening, dark, and the louvres across it: each blade 2 px of lit upper face over 1 px of its lower edge, the gap under it dark
  K.rc(img, x0 + 3, y0 + 3, w - 6, h - 6, DP[1]);
  const blades = [y0 + 4, y0 + 8, y0 + 12, y0 + 16, y0 + 20, y0 + 24].slice(0, 5).map((v, k) => v + (k > 2 ? 1 : 0));
  blades.forEach((by, k) => { for (let x = x0 + 3; x < x0 + w - 3; x++) { const drop = k === 3 && x > x0 + 17 ? Math.round((x - x0 - 17) * 0.35) : 0; if (k === 3 && x === x0 + 17) continue;
    const dust = K.vn(x * 0.3, by, 9) > 0.45; img.px(x, by + drop, dust ? K.SD[x > x0 + w - 12 ? 3 : 2] : I[x > x0 + w - 12 ? 5 : 4]); img.px(x, by + 1 + drop, dust ? K.SD[1] : I[3]); img.px(x, by + 2 + drop, DP[2]); } });
  // soot over the head of the frame, in two soft bands, and rust run from the lower east lug
  for (let x = x0 + 2; x < x0 + w - 2; x++) { const hgt = 1 + Math.round(K.vn(x * 0.2, 1, 5) * 2); for (let j = 0; j < hgt; j++) K.sh1(img, x, y0 + j, -1); }
  for (const [bx, by] of [[x0, y0 + 12], [x0 + w - 3, y0 + 12]]) K.nut(img, bx, by, I, 3); for (let j = 0; j < 4; j++) img.px(x0 + w - 2, y0 + 15 + j, K.Z.rust[j < 2 ? 1 : 0]);
});

// ------------------------------------------------------------ sw_bellows
// A pair of hand bellows hung on a wall nail by a thong through one handle, seen SIDE-ON (the way they work): two elm boards hinged at the
// nozzle block, opened a little into a wedge, the leather gusset between them folded in pleats that stand proud of the boards' edges in
// a zigzag, brass tacks along the boards where the leather is nailed; the boards run on past the leather into two handles (the thong
// through the upper one, worn pale where gripped); the iron nozzle out of the block, pointing down
const bellows = () => K.mk(30, 46, (img) => { const hx = 15, hy = 33;
  // the nail and thong
  K.rc(img, 9, 1, 2, 2, I[4]); img.px(10, 1, I[5]); for (const [x, y] of [[10, 3], [11, 4], [12, 5], [12, 6], [13, 7]]) img.px(x, y, K.HP.leather[2]);
  // the boards: from the nozzle block up and out to the handles (left board to (6, 8), right to (24, 9)), 2 px of elm each
  const L0 = [hx - 2, hy], L1 = [6, 10], R0 = [hx + 2, hy], R1 = [24, 11];
  // the leather between them: pleats across the wedge, each fold a lit row over a dark one, standing out past the boards in points
  for (let y = 12; y < hy - 1; y++) { const t = (y - L1[1]) / (L0[1] - L1[1]), xl = Math.round(L1[0] + (L0[0] - L1[0]) * t), xr = Math.round(R1[0] + (R0[0] - R1[0]) * ((y - R1[1]) / (R0[1] - R1[1]))), f = (y - 12) % 3, out = f === 1 ? 1 : 0;
    const LE2 = [K.Z.dirt[0], K.Z.dirt[1], K.Z.dirt[2], K.Z.dirt[3]]; for (let x = xl + 1 - out * 2; x <= xr - 1 + out * 2; x++) img.px(x, y, LE2[f === 0 ? 2 : f === 1 ? 3 : 1]); }
  K.bar(img, L1[0], L1[1], L0[0], L0[1], 2, WD, 2); K.bar(img, R1[0], R1[1], R0[0], R0[1], 2, WD, 3);
  // brass tacks along each board's edge, a few, not evenly
  for (const [x, y] of [[8, 15], [10, 22], [12, 28], [22, 16], [20, 23], [19, 27]]) img.px(x, y, BZ[4]);
  // handles: each board run on past the leather, rounded at the end; the upper one with its hole and the thong through it, worn pale
  K.bar(img, L1[0], L1[1], 4, 4, 3, WD, 3); img.px(4, 5, DP[0]); K.bar(img, R1[0], R1[1], 26, 6, 3, WD, 4); img.px(26, 7, WD[5]); img.px(5, 7, WD[5]);
  // the nozzle block (where the boards hinge) and the iron nozzle pointing down
  K.box(img, hx - 3, hy - 1, 7, 5, WD, 3, { hi: 1 }); for (let y = hy + 4; y < 44; y++) { const w = y < hy + 7 ? 3 : 2; for (let i = 0; i < w; i++) img.px(hx - 1 + i, y, I[i === w - 1 ? 4 : 2]); }
  K.rc(img, hx - 2, hy + 4, 5, 1, I[3]);
});

export const ITEMS = [
  item('sw_calipers', 'Calipers and gauges', 'wall', calipers),
  item('sw_fire_buckets', 'Leather fire buckets', 'wall', fireBuckets),
  item('sw_wall_jib', 'Wall jib', 'wall', wallJib),
  item('sw_moulder_tools', "The moulder's tools", 'wall', moulderTools),
  item('sw_vent_grate', 'Louvred cast-iron vent', 'wall', ventGrate),
  item('sw_bellows', 'Hand bellows', 'wall', bellows),
];
