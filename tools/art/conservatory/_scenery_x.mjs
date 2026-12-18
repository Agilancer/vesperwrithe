// The Thorn Conservatory scenery: WALL pieces, the second part (roster in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
//  sw_briar_fan     Briar fan on the wires     68x68 [0]  an old briar once fan-trained on three wall wires strung through vine-eyes: a black woody stool with
//                                                         pruned stubs, thick canes tied to the wires with bast, new canes broken free arching over and down,
//                                                         hooked thorns, dark leaves, a few dull hips high up; a zinc label still hung on the lowest wire
//  sw_cactus_pot    Christmas cactus on a bracket 44x48 [52] a terracotta pot held under its rim in the ring of a cast scroll bracket (painted, flaking);
//                                                         an old Christmas cactus in it, jointed flat stems arching out and hanging over the rim, dull madder buds
//  sw_glazier_shelf The glazier's shelf        52x38 [52] a deal shelf on two cast scroll brackets: spare panes leaning on the wall, a tin of putty with its lid
//                                                         off and the putty humped out of it, a putty knife, a tin of sprigs, a diamond cutter hung on a nail
//  sw_seed_rack     Seed-packet rack           44x38 [44] a deal rack of two sloping trays: paper packets leaning every way, flaps up, dull pictures and worn
//                                                         print (no letters); two round seed tins on its top, one lid off
//  sw_grafting_case Grafting knives and twine  42x42 [44] a leather knife roll hung open on a nail (horn, bone and ebony handles in its pockets, one gone),
//                                                         a ball of tarred twine in a cast holder, its end out through an eye, a hank of raffia on a peg
//  sw_shade_roll    Shade-cloth roller         72x34 [86] a canvas shading blind rolled on a wooden roller in two cast bearings high on the wall, tied with two
//                                                         cords; one tie has gone and the cloth has slipped into a sagging fold, its cord hanging with a toggle
import { mk, item, lift, over, step, shade, stepAt, block, bar, bolt, nut, ring, disc, path, cord, rod, bend, hook, board, flake, rustRun, rustSpot,
  weep, pane, leaf, cane, briarLeaf, frond, scrawl, lathe, Img, H, idx, cl, LX, LY, OL, PW, GZ, TC, BRI, BRS, I, RU, BZ, GD, WD, BK, LF, GR, ST, DP, MO,
  VG, FS, EA, CR, LM, IC, MS, NT, RB, RG, DT, BN, FB, RT, LE, HR, SH, E, Z } from './_scenery_kit2.mjs';
const BT = Z.boot, CQ = E.carpetPool;

// ------------------------------------------------------------ sw_briar_fan
// an old briar fan-trained on three wall wires strung through vine-eyes, gone wild: from a black woody stool (pruned stubs cut slantwise) the old canes
// fan out thick and tied to the wires with bast; new canes have broken free and arch over and down outside the fan; hooked thorns on every cane, small
// dark leaves of five leaflets, a few dull hips high on the new wood; a zinc label still hangs from the lowest wire on a loop of copper wire
const briarFan = () => mk(68, 68, (img) => { const bx = 34, by = 65;
  const wires = [[17, 6, 62], [32, 4, 64], [47, 7, 61]], wy = (k, x) => wires[k][0] + Math.round(Math.sin((x - wires[k][1]) / (wires[k][2] - wires[k][1]) * Math.PI) * 1.2);
  for (const [k, [y, x0, x1]] of wires.entries()) { for (let x = x0; x <= x1; x++) img.px(x, wy(k, x), I[(x >> 2) % 3 === 0 ? 4 : 3]); for (const ex of [x0 - 2, x1 + 2]) ring(img, ex + 0.5, y + 0.5, 0.6, 1.9, I, 3); }
  // the old canes, fanned and tied
  const old = [[[bx - 2, by - 3], [bx - 10, by - 16], [bx - 20, by - 30], [bx - 27, by - 46], [bx - 29, by - 55]], [[bx - 1, by - 3], [bx - 5, by - 20], [bx - 10, by - 38], [bx - 13, by - 58]],
    [[bx, by - 3], [bx + 1, by - 22], [bx + 2, by - 44], [bx + 1, by - 62]], [[bx + 1, by - 3], [bx + 6, by - 20], [bx + 12, by - 40], [bx + 15, by - 56]], [[bx + 2, by - 3], [bx + 11, by - 15], [bx + 22, by - 29], [bx + 28, by - 44], [bx + 30, by - 52]]];
  const Ps = old.map((pts, i) => cane(img, pts, { w: 3, seed: 3 + i, gap: 7 }));
  // new canes broken free: up over the top of the fan and arching down outside it
  const wild = [[[bx - 9, by - 18], [bx - 22, by - 34], [bx - 31, by - 47], [bx - 33, by - 42], [bx - 32.5, by - 34]], [[bx + 12, by - 40], [bx + 22, by - 58], [bx + 29, by - 62], [bx + 32.5, by - 57], [bx + 32, by - 48]],
    [[bx + 2, by - 44], [bx - 4, by - 60], [bx - 12, by - 63.5], [bx - 18, by - 61]]];
  const Pw = wild.map((pts, i) => cane(img, pts, { w: 2, seed: 11 + i, gap: 6 }));
  // bast ties where the old canes cross the wires
  for (const P of Ps) for (let k = 0; k < 3; k++) { const hit = P.find(([x, y]) => Math.abs(y - wy(k, Math.round(x))) < 0.4); if (!hit) continue; const X = Math.round(hit[0]) - 1, Y = wy(k, X + 1) - 1; img.px(X, Y, RB[3]); img.px(X + 1, Y, RB[3]); img.px(X + 2, Y, RB[2]); img.px(X, Y + 1, RB[2]); img.px(X + 2, Y + 1, RB[1]); img.px(X + 2, Y + 2, RB[2]); }
  // the leaves: a stalk and five small leaflets, alternate along the canes, the stalk leaning out toward the tip
  const leafOn = (P, every, off, seed) => { const L = P[P.length - 1][2]; let k = 0; for (let s0 = off; s0 < L - 3; s0 += every + H(k, 1, seed) * 3, k++) { const p = P.find((q) => q[2] >= s0); if (!p) break; const [x, y, , tx, ty] = p, sg = k % 2 ? 1 : -1; briarLeaf(img, x, y, -ty * sg * 1.1 + tx * 0.7, tx * sg * 1.1 + ty * 0.7, { len: 2, sz: 3, five: H(k, 2, seed) > 0.5, b: H(k, 3, seed) > 0.8 ? 3 : 2 }); } };
  Ps.forEach((P, i) => leafOn(P, 13, 12 + i * 2, 20 + i)); Pw.forEach((P, i) => leafOn(P, 9, 6 + i, 40 + i));
  // dull hips high on the new wood (small, never near the floor)
  for (const [x, y] of [[1.5, 31], [65, 20], [15, 3]]) { img.px(Math.round(x), y, RT[1]); img.px(Math.round(x) + 1, y, RT[2]); img.px(Math.round(x), y + 1, RT[0]); img.px(Math.round(x) + 1, y + 1, RT[1]); img.px(Math.round(x), y + 2, BK[1]); }
  // the stool: a black woody knuckle, pruned stubs cut slantwise (the cuts pale), a dead cane snapped
  img.ellipse(bx + 0.5, by + 0.5, 7, 3.2, (x, y, u, v) => (y >= by + 2 ? BK[1] : u * 0.6 - v * 0.8 > 0.4 ? RT[1] : u * 0.6 - v * 0.8 > -0.2 ? BRI[2] : BK[1]));
  for (const [x, y, h, lean] of [[bx - 6, by - 1, 5, -1], [bx + 5, by - 1, 4, 1], [bx - 3, by - 2, 7, 0]]) { cane(img, [[x, y], [x + lean, y - h]], { w: 2, dead: true, thorns: false }); img.px(x + lean, y - h, RB[3]); img.px(x + lean + 1, y - h, RB[2]); }
  cane(img, [[bx + 4, by - 2], [bx + 9, by - 9], [bx + 13, by - 8]], { w: 2, dead: true, seed: 2, gap: 5 });
  // the zinc label on the lowest wire: a loop of copper wire through its hole, a dull tag with scratched strokes
  img.px(49, 48, BZ[3]); img.px(49, 49, BZ[2]); img.px(48, 50, BZ[3]);
  for (let y = 50; y <= 53; y++) for (let x = 46; x <= 54; x++) { if ((x === 54 && (y === 50 || y === 53))) continue; img.px(x, y, y === 50 ? ST[4] : x === 54 ? ST[4] : y === 53 ? ST[2] : ST[3]); }
  img.px(47, 51, ST[1]); scrawl(img, 49, 51, 5, 1, 3, ST[2], ST[3]); scrawl(img, 48, 52, 4, 1, 9, ST[2], ST[3]);
  return []; });

// ------------------------------------------------------------ sw_cactus_pot
// a terracotta pot held under its rim in the ring of a cast scroll bracket screwed to the wall (painted, flaking); in it an old Christmas cactus, its
// jointed flat stems arching up out of the pot and hanging over the rim in chains of notched segments, a few dull madder buds at the tips
const cactusPot = () => mk(44, 48, (img) => { const px = 18;
  // the plant's back stems (behind the pot)
  // one flat stem joint: a narrow waist at its base, widening to a squared tip with a tooth at each corner; the lit edge light, the far edge dark
  const pad = (x, y, tx, ty, len, b) => { const [nx, ny] = (-ty * LX + tx * LY) >= 0 ? [-ty, tx] : [ty, -tx], r = Math.ceil(len + 3);
    for (let Y = Math.floor(y - r); Y <= Math.ceil(y + r); Y++) for (let X = Math.floor(x - r); X <= Math.ceil(x + r); X++) { const rx = X + 0.5 - x, ry = Y + 0.5 - y, v = rx * tx + ry * ty, u = rx * nx + ry * ny;
      if (v < 0 || v > len) continue; const f = v / len; let hw = f < 0.22 ? 0.75 : 1.25 + f * 0.9; if (f > 0.78 && Math.abs(u) < hw - 0.9) hw = f > 0.9 ? 0 : hw; if (Math.abs(u) > hw) continue;
      let t = b + (u > hw - 1.0 ? 1 : u < -hw + 0.9 ? -1 : 0); if (f < 0.22) t = b - 1; img.px(X, Y, GR[cl(t, 0, 4)]); } };
  const chain = (pts, seed, bud) => { const P = path(pts, 0.3), L = P[P.length - 1][2]; let k = 0, last = null;
    for (let s0 = 0; s0 < L - 1; s0 += 4.6, k++) { const p = P.find((q) => q[2] >= s0) || P[P.length - 1], [x, y, , tx, ty] = p; pad(x, y, tx, ty, 4.8, k % 3 === 2 ? 2 : 3); last = [x + tx * 4.8, y + ty * 4.8, tx, ty]; }
    if (bud && last) { const [x, y, tx, ty] = last; for (let q = 0; q < 3; q++) { const X = Math.round(x + tx * q), Y = Math.round(y + ty * q); img.px(X, Y, q === 2 ? CQ[3] : CQ[2]); img.px(X + 1, Y, q === 2 ? CQ[2] : CQ[1]); } } };
  chain([[px - 2, 12], [px - 6, 5], [px - 11, 3], [px - 15, 6]], 1, true); chain([[px + 2, 12], [px + 5, 4], [px + 10, 1.5]], 2, false);
  // the pot: a rim band, a tapering body, the light on its east flank; old salts and a crack
  for (let y = 9; y <= 26; y++) { const rim = y <= 11, hw = rim ? 7.5 : 6.5 - (y - 12) * 0.16, x0 = Math.round(px + 0.5 - hw), x1 = Math.round(px + 0.5 + hw) - 1;
    for (let x = x0; x <= x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0 + 1); let t = 2 + (u > 0.66 ? 1 : u < 0.2 ? -1 : 0); if (rim && y === 9) t = u > 0.5 ? 4 : 3; if (rim && y === 11) t -= 1; if (!rim && y > 24) t -= 1; img.px(x, y, TC[cl(t, 0, 5)]); } }
  for (const [x, y] of [[px - 4, 15], [px - 3, 16], [px - 4, 17], [px - 5, 22], [px - 4, 23]]) img.px(x, y, LM[0]);
  for (const [x, y] of [[px + 3, 13], [px + 3, 14], [px + 4, 15], [px + 4, 16]]) img.px(x, y, TC[0]);
  // the cast bracket: a wall plate, an S-scroll arm, a brace, and the ring round the pot under its rim (seen side-on, a band)
  block(img, 1, 6, 4, 14, PW, 2, { hi: 1 }); bolt(img, 2, 7, I, 3); bolt(img, 2, 17, I, 3);
  cord(img, [[4.5, 10], [7, 10.5], [9.5, 12.5], [11, 13]], { w: 2, R: PW, b: 2 }); cord(img, [[4.5, 18], [6.5, 17], [7.5, 15], [9.5, 13.5]], { w: 2, R: PW, b: 2 }); ring(img, 7.5, 16.4, 0.5, 1.6, PW, 2);
  for (let x = px - 7; x <= px + 8; x++) { const dy = Math.round(1.6 * (1 - Math.pow((x - px - 0.5) / 7.5, 2))); img.px(x, 12 + dy, x > px + 3 ? PW[4] : PW[3]); img.px(x, 13 + dy, PW[1]); }
  flake(img, 1, 6, 26, 14, 8, 0.3);
  // the front stems over the rim and down, the lit side's longest
  chain([[px + 3, 10], [px + 9, 8], [px + 15, 11], [px + 19, 18], [px + 20, 26]], 3, true); chain([[px + 1, 10], [px + 7, 12], [px + 11, 19], [px + 12, 28], [px + 10, 35]], 4, false);
  chain([[px - 2, 10], [px - 7, 9.5], [px - 12, 13], [px - 14, 21], [px - 13.5, 28]], 5, true); chain([[px + 5, 10], [px + 13, 5], [px + 19, 6], [px + 23, 11]], 6, true);
  chain([[px, 10], [px - 3, 8], [px - 8, 7], [px - 12, 9]], 7, false);
  return []; });

// ------------------------------------------------------------ sw_glazier_shelf
// a deal shelf on two cast scroll brackets: three spare panes of old glass leaning on the wall (green, their top edges catching the light), a round tin
// of linseed putty with the putty humped out of it and its lid leaned against it, a tin of glazing sprigs, a putty knife; under the shelf's end a
// diamond glass-cutter hangs on a nail by its loop
const glazierShelf = () => mk(52, 38, (img) => { const sy = 21;
  // the brackets: a wall leg, a top arm under the shelf, a scroll between them
  for (const bx of [7, 41]) { block(img, bx, sy + 2, 2, 13, PW, 2, { hi: 0 }); bar(img, bx, sy + 2, 9, 2, 2, PW);
    cord(img, [[bx + 1.5, sy + 13], [bx + 4, sy + 9], [bx + 7, sy + 5.5], [bx + 9, sy + 4]], { w: 2, R: PW, b: 2 }); ring(img, bx + 5, sy + 11, 0.6, 2, PW, 2); }
  flake(img, 5, sy + 2, 46, 14, 4, 0.25);
  // the shelf board
  board(img, 2, sy, 48, 3, WD, 2, { seed: 5, hi: 2 });
  // the spare panes leaning on the wall (rasterised at their lean), back to front
  for (const [x0, w, h, lean, seed] of [[4, 12, 16, 3, 3], [6, 11, 14, 3, 7], [9, 11, 13, 2, 11]]) {
    const inP = (x, y) => { const v = (sy - 1 - y) / h; if (v < 0 || v > 1) return false; const xl = x0 - lean * v; return x >= Math.round(xl) && x < Math.round(xl) + w; };
    pane(img, 0, sy - h - 1, 30, h + 1, { seed, test: inP, runs: 1, edge: false });
    for (let x = 0; x < 30; x++) for (let y = sy - h - 1; y < sy; y++) if (inP(x, y) && !inP(x, y - 1)) img.px(x, y, x > x0 + w * 0.4 - lean ? GZ[6] : GZ[5]);
    for (let y = sy - h; y < sy; y++) { let xr = -1; for (let x = 0; x < 30; x++) if (inP(x, y)) xr = x; if (xr > 0 && y < sy - h * 0.4) img.px(xr, y, GZ[5]); }
    for (let x = 0; x < 30; x++) for (let y = sy - h; y < sy - 2; y++) if (inP(x, y) && inP(x + 1, y) && inP(x - 1, y)) { const d = (x + y + seed) % 11; if (d === 0) img.px(x, y, GZ[5]); else if (d === 1 && y < sy - h * 0.5) img.px(x, y, GZ[4]); } }
  // the putty tin: a turned tin, its lid leaned on it, the putty humped over the rim with knife marks
  lathe(img, 25.5, sy - 6, [[0, 4.5], [5, 4.5]], ST, 3); for (let x = 21; x <= 29; x++) { img.px(x, sy - 6, x > 26 ? ST[5] : ST[4]); img.px(x, sy - 1, ST[2]); }
  img.ellipse(25.5, sy - 7, 4.2, 2.6, (x, y, u, v) => (y >= sy - 6 ? 0 : u * 0.6 - v * 0.8 > 0.4 ? CR[2] : u * 0.6 - v * 0.8 > -0.3 ? CR[1] : CR[0]));
  for (const [x, y] of [[24, sy - 8], [25, sy - 8], [26, sy - 9]]) img.px(x, y, CR[0]);
  for (let k = 0; k < 8; k++) { const X = 30 + Math.round(k * 0.25), Y = sy - 1 - k; img.px(X, Y, ST[3]); img.px(X + 1, Y, k > 5 ? ST[5] : ST[4]); }
  // the sprig tin and two sprigs spilled; the putty knife on the shelf's front
  block(img, 34, sy - 4, 5, 4, I, 3, { hi: 1 }); img.px(35, sy - 5, I[4]); img.px(36, sy - 5, I[3]); img.px(41, sy - 1, I[4]); img.px(42, sy - 1, I[3]); img.px(44, sy - 2, I[3]); img.px(44, sy - 1, I[2]);
  for (let x = 13; x <= 20; x++) img.px(x, sy - 1, x < 16 ? WD[3] : x === 16 ? BRS[3] : I[x > 18 ? 5 : 4]); img.px(13, sy - 1, WD[2]);
  // the diamond cutter on its loop from a nail under the shelf's end
  img.px(46, sy + 3, I[3]); img.px(47, sy + 3, I[4]); cord(img, [[46.5, sy + 4], [45.5, sy + 6.5], [46.5, sy + 8], [47.5, sy + 6.5], [46.5, sy + 4]], { w: 1, R: LE, b: 3 });
  for (let y = sy + 9; y <= sy + 14; y++) { img.px(46, y, WD[2]); img.px(47, y, WD[4]); } bar(img, 45, sy + 15, 4, 2, 3, I); img.px(46, sy + 17, MO[0]);
  return []; });

// ------------------------------------------------------------ sw_seed_rack
// a deal seed rack nailed to the wall: a back board with two sloping trays across it (a front lip on side cheeks cut on the slant), paper packets leaning
// every way in them and overlapping like a hand of cards, their flaps up (the paper's pale inside showing), each with a small dull picture and a line of
// worn print (never letters); two round seed tins with lids stand on its top, one with its lid off and leaning on it
const PK = [[CR, 1], [RB, 2], [NT, 2], [CR, 0], [RB, 3], [BT, 3]], PIC = [CQ[2], E.gold[1], GR[3], RT[1], CQ[3], VG[1]];
// a packet standing on (bx, by) (its foot's middle), w x h, leaning a (rad, + to the east): a picture, a line of worn print under it, and its back flap
// standing up off the top (an envelope flap, corners clipped, a dark fold line under it, the flap the paper's pale inside)
function packet(img, bx, by, w, h, a, R, b, pic) { const ca = Math.cos(a), sa = Math.sin(a), fh = 3;
  for (let y = Math.floor(by - h - fh - 4); y <= by; y++) for (let x = Math.floor(bx - w - 6); x <= Math.ceil(bx + w + 6); x++) { const dx = x + 0.5 - bx, dy = by - (y + 0.5);
    const u = dx * ca - dy * sa + w / 2, v = dx * sa + dy * ca; if (u < 0 || u >= w || v < 0) continue;
    if (v < h) { let t = b; if (u >= w - 1) t += 1; else if (u < 1) t -= 1;
      if (v >= h - 1) { img.px(x, y, idx(R, b - 2)); continue; }
      if (v > h * 0.42 && v < h * 0.42 + 3 && u > 1 && u < w - 1.2) { img.px(x, y, pic); continue; }
      if (v > h * 0.22 && v < h * 0.22 + 1 && u > 1 && u < w - 1.5) t -= 1;
      img.px(x, y, idx(R, t)); continue; }
    if (v < h + fh && u > (v - h) * 0.7 && u < w - (v - h) * 0.7) img.px(x, y, u > w / 2 ? idx(CR, 3) : idx(CR, 2)); } }
const seedRack = () => mk(44, 38, (img) => { const x0 = 3, x1 = 38, y0 = 6, y1 = 36;
  // the back board, deal gone grey-brown, a nail head at each top corner
  board(img, x0, y0, x1 - x0 + 1, y1 - y0 + 1, WD, 1, { seed: 3 }); img.px(x0 + 2, y0 + 2, I[4]); img.px(x1 - 2, y0 + 2, I[4]);
  // the top: a ledge, two seed tins (a lid off one, leaning on it)
  board(img, x0 - 1, y0 - 2, x1 - x0 + 3, 2, WD, 2, { hi: 2 });
  lathe(img, 10.5, y0 - 8, [[0, 3], [5, 3]], I, 3); for (let x = 8; x <= 13; x++) img.px(x, y0 - 8, I[x > 11 ? 5 : 4]); block(img, 9, y0 - 6, 4, 2, CR, 1, { hi: 0 }); img.px(11, y0 - 6, PIC[1]);
  lathe(img, 19.5, y0 - 7, [[0, 2.5], [4, 2.5]], RT, 1); img.px(21, y0 - 6, RT[2]); for (let j = 0; j < 4; j++) { img.px(23 + (j >> 1), y0 - 6 + j, I[j < 2 ? 4 : 3]); img.px(24 + (j >> 1), y0 - 6 + j, I[2]); }
  // two sloping trays: the packets first (back to front), then the lip in front of them and its cheeks cut on the slant
  const TRAYS = [[y0 + 13, 1], [y0 + 27, 2]];
  for (const [ly, sd] of TRAYS) { const leans = [-0.55, 0.32, -0.28, 0.6, -0.12, 0.48, -0.42], xs = [7, 11, 16, 20, 25, 29, 33];
    xs.forEach((x, i) => { if (H(i, sd, 61) < 0.14) return; const [R, b] = PK[(i * 2 + sd) % PK.length], w = 5 + (H(i, sd, 63) > 0.5 ? 1 : 0), h = 8 + Math.floor(H(i, sd, 65) * 3);
      packet(img, x + 0.5, ly + 1, w, h, leans[(i + sd * 3) % leans.length] * (0.8 + H(i, sd, 67) * 0.3), R, b, PIC[(i + sd) % PIC.length]); }); }
  for (const [ly] of TRAYS) { board(img, x0 - 1, ly, x1 - x0 + 3, 3, WD, 2, { hi: 2 }); for (let x = x0; x <= x1; x++) img.px(x, ly + 3, EA[1]);
    for (const cx of [x0 - 1, x1 + 1]) for (let j = 0; j < 6; j++) for (let i = 0; i < 2; i++) if (j > 2 - i * 0) img.px(cx + (cx > x0 ? i - 1 : i), ly - 5 + j, WD[cx > x0 ? 3 : 1]); }
  return []; });

// ------------------------------------------------------------ sw_grafting_case
// a leather knife roll hung open by its tie on a nail: a stitched pocket band holding grafting and budding knives (horn, bone and ebony handles; one
// pocket empty), the ties let down; beside it a ball of tarred twine in a cast holder on the wall (a hoop and two ribs round it), its end fed out
// through an eye; beside it a narrow skein of raffia on its own hook, hanging as one twisted bundle tapering to a loose tail
const graftingCase = () => mk(42, 42, (img) => {
  // the knife roll: hung by its tie loop from the nail
  img.px(10, 0, I[3]); img.px(11, 0, I[4]); cord(img, [[10.5, 1], [6, 5], [10.5, 1], [15, 5]], { w: 1, R: BT, b: 2 });
  for (let y = 5; y <= 30; y++) for (let x = 3; x <= 18; x++) { const ed = x === 3 || x === 18 || y === 5 || y === 30; let t = 2; if (ed) t = x === 18 || y === 5 ? 3 : 1; else if (H(x >> 1, y >> 2, 6) > 0.84) t = 1; if (y > 26 && x < 9 && H(x, y >> 1, 2) > 0.5) t = 1; img.px(x, y, BT[t]); }
  // the knives' handles standing out of the pocket band
  const HD = [[BN, 1, 9], [HR, 1, 8], [BN, 0, 10], null, [Z.helm, 1, 7]];
  HD.forEach((hd, i) => { const x = 5 + i * 3; if (!hd) return; const [R, b, len] = hd; for (let j = 0; j < len; j++) { img.px(x, 18 - j, idx(R, b - (j === len - 1 ? 0 : 0))); img.px(x + 1, 18 - j, idx(R, b + (j > len - 3 ? 2 : 1))); } img.px(x, 18 - len, idx(R, b)); bolt(img, x, 13, BRS, 2); });
  for (let x = 4; x <= 17; x++) for (let y = 17; y <= 24; y++) { img.px(x, y, BT[y === 17 ? 4 : x % 3 === 1 ? 1 : 3]); } for (let x = 4; x <= 17; x += 3) for (let y = 18; y <= 24; y++) img.px(x, y, BT[1]);
  for (let x = 4; x <= 17; x++) if (x % 2) img.px(x, 25, BT[0]);
  // its ties let down
  cord(img, [[16, 30], [16.5, 34], [15.5, 38]], { w: 1, R: BT, b: 3 }); cord(img, [[17.5, 30], [18.5, 33], [19, 36]], { w: 1, R: BT, b: 2 });
  // a ball of tarred twine in a cast holder: a wall plate, an arm, a hoop and two ribs round the ball, the end fed out through an eye under it
  const tx = 30, ty = 12;
  block(img, 37, 3, 3, 13, PW, 2, { hi: 1 }); bolt(img, 37, 4, I, 3); bolt(img, 37, 13, I, 3); bar(img, tx, 4, 8, 2, 2, PW);
  for (let y = ty - 5; y <= ty + 5; y++) for (let x = tx - 5; x <= tx + 5; x++) { const dx = x + 0.5 - tx, dy = y + 0.5 - ty, d = Math.hypot(dx, dy); if (d > 5.2) continue;
    const l = (dx * LX + dy * LY) / 5.2; let t = 2 + (l > 0.35 ? 1 : l < -0.35 ? -1 : 0); if ((x + y) % 4 === 0 || (x - y + 40) % 4 === 0) t -= 1; img.px(x, y, DT[cl(t, 0, 4)]); }
  for (let x = tx - 6; x <= tx + 5; x++) { const u = (x + 0.5 - tx) / 6; img.px(x, ty + 1 + Math.round(1.2 * Math.sqrt(Math.max(0, 1 - u * u))), u > 0.2 ? PW[4] : PW[2]); }
  for (const sg of [-1, 1]) cord(img, [[tx, ty - 6.5], [tx + sg * 3.2, ty - 4.5], [tx + sg * 4.4, ty - 1], [tx + sg * 4.4, ty + 2]], { w: 1, R: PW, b: sg > 0 ? 3 : 2 });
  for (let y = 5; y <= ty - 6; y++) img.px(tx, y, PW[3]); ring(img, tx, ty + 7, 0.6, 1.9, PW, 2);
  cord(img, [[tx, ty + 8.5], [tx - 0.5, ty + 11], [tx + 0.5, ty + 13]], { w: 1, R: DT, b: 3 });
  flake(img, 25, 3, 16, 14, 3, 0.3);
  // the raffia hank on its own hook beside the twine: a narrow twisted skein hung by its fold, swinging a little east and tapering to a loose tail
  // (3 px at the fold, then 2, then single strands a little apart; no knot and no waist)
  img.px(33, 22, I[3]); img.px(34, 22, I[4]); img.px(34, 23, I[2]);
  cord(img, [[34.5, 24], [35.4, 28], [35.8, 31]], { w: 3, R: CR, b: 2, lay: 3 }); cord(img, [[35.8, 31], [35.9, 34], [35.4, 36]], { w: 2, R: CR, b: 2, lay: 3 });
  for (const [dx, l, c] of [[-0.6, 3, CR[1]], [0.4, 4, CR[2]], [1.2, 2, CR[3]]]) for (let j = 1; j <= l; j++) img.px(Math.round(35.4 + dx * j * 0.6), 36 + j, c);
  return []; });

// ------------------------------------------------------------ sw_shade_roll
// a canvas shading blind rolled on a wooden roller between two cast bearings high on the wall; two cords tie the roll; one has gone, and the east end
// of the cloth has slipped into a sagging fold (three-tone folds, a hem), its loose cord hanging with a wooden toggle
const shadeRoll = () => mk(72, 34, (img) => { const ry = 8;
  // the bearings: a wall plate and a cup each
  for (const bx of [1, 66]) { block(img, bx, 2, 5, 12, PW, 2, { hi: 1 }); bolt(img, bx + 1, 3, I, 3); bolt(img, bx + 1, 11, I, 3); disc(img, bx + 2.5, ry + 0.5, 2.2, I, 2); }
  rod(img, 5, ry, 66, ry, 3, WD, 2);
  // the slipped fold: hung from the roll's underside, deepest toward the east, its hem lit at the crests
  const x0 = 34, x1 = 63, depth = (x) => { const u = (x - x0) / (x1 - x0); return 2 + Math.sin(Math.min(1, u) * Math.PI * 0.85) * 15 * (0.5 + u * 0.5); };
  for (let x = x0; x <= x1; x++) { const dp = depth(x); for (let y = ry + 3; y <= ry + 3 + dp; y++) { const v = (y - ry - 3) / dp, f = Math.sin((x - x0) / 4.6 * Math.PI * 2); let t = 2 + (f > 0.55 ? 1 : f < -0.45 ? -1 : 0); if (y >= ry + 2 + dp) t = f > 0 ? 3 : 1; if (v > 0.8 && f < -0.2) t = 0; img.px(x, y, RB[cl(t, 0, 3)]); } }
  // the roll: wound canvas round the roller, lit along its top, the edge of the outer turn along its foot
  for (let x = 8; x <= 63; x++) for (let y = ry - 4; y <= ry + 4; y++) { const u = 1 - (y - (ry - 4) + 0.5) / 9; let t = 2 + (u > 0.8 ? 1 : u < 0.25 ? -1 : 0); if (y === ry + 3 && (x < x0 || x > x1)) t = 0; if (y === ry - 1 && (x % 13) > 2 && (x % 13) < 9) t -= 1; img.px(x, y, RB[cl(t, 0, 3)]); }
  for (const ex of [8, 63]) for (let y = ry - 4; y <= ry + 4; y++) img.px(ex, y, RB[ex === 63 ? 3 : 1]);
  // the cord that holds (wrapped round, a knot and two short ends) and the one that has let go
  for (let y = ry - 5; y <= ry + 5; y++) img.px(19, y, RG[y < ry ? 4 : 2]); block(img, 18, ry + 5, 3, 2, RG, 2, { hi: 1 }); cord(img, [[19, ry + 7], [18.5, ry + 10]], { w: 1, R: RG, b: 2 }); cord(img, [[20, ry + 7], [21, ry + 9.5]], { w: 1, R: RG, b: 3 });
  cord(img, [[56, ry - 3], [57, ry + 4], [55.5, ry + 12], [56.5, ry + 20]], { w: 1, R: RG, b: 3 }); block(img, 55, ry + 20, 3, 4, WD, 2, { hi: 1 });
  return []; });

export const ITEMS = [
  lift(item('sw_briar_fan', 'An old briar once fan-trained on three wall wires through vine-eyes, gone wild: a black stool with pruned stubs, thick canes tied with bast, new canes arching free, hooked thorns, dark leaves, a few dull hips; a zinc label on the lowest wire', 'wall', briarFan), 0),
  lift(item('sw_cactus_pot', 'A terracotta pot held in the ring of a cast scroll bracket on the wall, an old Christmas cactus in it: jointed flat stems arching out and hanging over the rim in chains of notched segments, a few dull madder buds', 'wall', cactusPot), 52),
  lift(item('sw_glazier_shelf', 'The glazier\'s shelf: a deal shelf on cast scroll brackets, spare panes of old glass leaning on the wall, a tin of putty with its lid off, a tin of sprigs, a putty knife, a diamond cutter hung by its loop', 'wall', glazierShelf), 52),
  lift(item('sw_seed_rack', 'A deal seed rack on the wall: two sloping trays of paper packets leaning every way and overlapping, their flaps up, dull pictures and worn print (no letters); two round seed tins on its top, one lid off', 'wall', seedRack), 44),
  lift(item('sw_grafting_case', 'A leather knife roll hung open on a nail, grafting and budding knives in its pockets (one gone); a ball of tarred twine in a cast holder, its end out through an eye; a hank of raffia on a peg', 'wall', graftingCase), 44),
  lift(item('sw_shade_roll', 'A canvas shading blind rolled on a wooden roller in two cast bearings high on the wall, tied with cords; one tie gone and the cloth slipped into a sagging fold, its cord hanging with a toggle', 'wall', shadeRoll), 86),
];
