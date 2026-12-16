// The Thorn Conservatory scenery: WALL pieces, the second part (roster in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
//  sw_briar_fan     Briar fan on the wires     68x68 [0]  an old briar once fan-trained on three wall wires strung through vine-eyes: a black woody stool with
//                                                         pruned stubs, thick canes tied to the wires with bast, new canes broken free arching over and down,
//                                                         hooked thorns, dark leaves, a few dull hips high up; a zinc label still hung on the lowest wire
//  sw_staghorn      Staghorn fern on a board   48x56 [50] a staghorn fern mounted on an oak slab hung by a wire from a nail: papery shield fronds clasping the
//                                                         board (the old ones brown, a fresh one green), grey-green antler fronds forking and drooping, spores
//  sw_glazier_shelf The glazier's shelf        52x38 [52] a deal shelf on two cast scroll brackets: spare panes leaning on the wall, a tin of putty with its lid
//                                                         off and the putty humped out of it, a putty knife, a tin of sprigs, a diamond cutter hung on a nail
//  sw_seed_rack     Seed-packet rack           44x40 [44] a deal rack of pigeon-holes under a little cornice: paper packets with dull pictures and worn print
//                                                         (no letters), a seed tin, one hole empty, one packet fallen; a bundle of new wooden labels on a nail
//  sw_grafting_case Grafting knives and twine  42x42 [44] a leather knife roll hung open on a nail (horn, bone and ebony handles in its pockets, one gone),
//                                                         a wooden twine reel on a forged spindle bracket with its end let down, a hank of raffia on a peg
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

// ------------------------------------------------------------ sw_staghorn
// a staghorn fern grown on a slab of oak hung by a wire from a nail: round shield fronds clasp the board in layers (the old ones gone papery brown, a
// fresh one green and veined), and from their crown the antler fronds spring up and droop, grey-green and felted, forking twice, the brown spore
// patches under their tips; sphagnum packed at the board's foot
const staghorn = () => mk(48, 56, (img) => { const cx = 23;
  // the wire and the nail
  cord(img, [[cx, 1.5], [16, 7]], { w: 1, R: I, b: 3 }); cord(img, [[cx, 1.5], [30, 7]], { w: 1, R: I, b: 3 }); img.px(cx - 1, 0, I[3]); img.px(cx, 0, I[4]); img.px(cx - 1, 1, I[2]); img.px(cx, 1, I[3]);
  // the oak slab: grain along it, a waney edge
  board(img, 15, 7, 16, 22, WD, 1, { vert: true, seed: 7 }); for (let y = 7; y <= 28; y++) { img.px(15, y, BK[2]); img.px(30, y, (y >> 2) % 2 ? BK[3] : WD[2]); }
  // the shield fronds clasp the board: lobed tops, veins fanning from the base; an old papery one behind, a fresh one in front later
  const shield = (sx, sy, rx, ry, R, b, seed, lobes = 0.16) => { for (let y = Math.floor(sy - ry - 3); y <= sy + ry; y++) for (let x = Math.floor(sx - rx - 1); x <= sx + rx + 1; x++) { const u = (x + 0.5 - sx) / rx, v = (y + 0.5 - sy) / ry, a = Math.atan2(v, u), lob = v < 0.1 ? lobes * Math.abs(Math.sin(a * 3.5 + seed)) : 0, d = Math.hypot(u, v); if (d > 1 + lob) continue;
      const l = u * 0.6 - v * 0.8; let t = b + (l > 0.5 ? 1 : l < -0.45 ? -1 : 0); if (d > 0.9 + lob) t -= 1; const va = Math.atan2(y + 0.5 - (sy + ry), x + 0.5 - sx); if (Math.abs(Math.sin(va * 9 + seed)) < 0.14 && d > 0.3) t -= 1; img.px(x, y, idx(R, t)); } };
  shield(23, 14, 10, 9, RB, 1, 1, 0.5);
  // the antler fronds: broad felted wedges hanging down and out from under the shield, widening to shallow forks with rounded palms; a vein down
  // each, lit along its up-right edge, the felted underside a step darker where a frond twists; brown spore patches under the forks
  const wedge = (x0, y0, dx, dy, len, w0, w1, droop, lobes, twist) => { const pts = []; for (let k = 0; k <= 8; k++) { const t = k / 8; pts.push([x0 + dx * len * t, y0 + dy * len * t + droop * t * t]); } const P = path(pts, 0.3), L = P[P.length - 1][2];
    for (const [x, y, s, tx, ty] of P) { let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; } const w = w0 + (w1 - w0) * Math.pow(s / L, 0.8), under = twist && s > L * 0.45;
      for (let k = -w / 2; k <= w / 2; k += 0.5) { const f = k / (w / 2); let t = 2 + (f > 0.5 ? 1 : f < -0.6 ? -1 : 0); if (Math.abs(k) < 0.4 && s < L * 0.8) t = 1; if (under) t = f > 0.5 ? 2 : 1; img.px(Math.round(x + nx * k), Math.round(y + ny * k), NT[t]); } }
    const [ex, ey, , tx, ty] = P[P.length - 1], a0 = Math.atan2(ty, tx);
    lobes.forEach(([da, ll]) => { const a = a0 + da, lx = Math.cos(a), ly = Math.sin(a); for (let s = 0; s <= ll; s += 0.3) { const w = Math.max(1.5, (w1 * 0.55) * Math.cos((s / ll) * Math.PI * 0.45)), cxp = ex + lx * s, cyp = ey + ly * s + s * s * 0.05; let nx = -ly, ny = lx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
      for (let k = -w / 2; k <= w / 2; k += 0.5) img.px(Math.round(cxp + nx * k), Math.round(cyp + ny * k), NT[(twist ? 1 : 2) + (k > w / 4 ? 1 : k < -w / 4 ? -1 : 0)]); } });
    const sp = P[Math.floor(P.length * 0.86)]; let nx = -sp[4], ny = sp[3]; if (nx * LX + ny * LY > 0) { nx = -nx; ny = -ny; } for (const [a, b2] of [[1, 0], [1, 1], [2, 0], [2, 1], [1, 2]]) img.px(Math.round(sp[0] + nx * (w1 / 2 - a + 1)), Math.round(sp[1] + ny * (w1 / 2 - a + 1) + b2), a === 1 ? RG[2] : RG[1]); };
  // each frond forks twice: a broad strap to the first fork, two narrower ones on to the second, rounded palms at the tips
  const antler = (x0, y0, a, len, w, twist) => { wedge(x0, y0, Math.cos(a), Math.sin(a), len, 2.5, w, len * 0.2, [], twist);
    const ex = x0 + Math.cos(a) * len, ey = y0 + Math.sin(a) * len + len * 0.2;
    for (const da of [-0.38, 0.38]) { const b = a + da * (a > Math.PI * 0.5 ? -1 : 1) * 0 + da, l2 = len * 0.55; wedge(ex, ey, Math.cos(b), Math.sin(b), l2, w * 0.6, w * 0.75, l2 * 0.25, [[-0.32, 3], [0.32, 3]], twist); } };
  antler(29, 18, 0.35, 9, 5, false); antler(16, 18, Math.PI - 0.3, 8, 5, true); antler(20, 23, Math.PI * 0.62, 11, 5, false); antler(26, 23, Math.PI * 0.4, 13, 6, false); antler(23, 25, Math.PI * 0.5, 7, 4, true);
  // the fresh shield in front: a flat green fan clasping the board low down, its top edge lobed and a little curled, pleated from its base
  for (let y = 12; y <= 27; y++) for (let x = 13; x <= 33; x++) { const u = (x + 0.5 - 23) / 10, v = (27.5 - y - 0.5) / 14, a = Math.atan2(v, u), top = 0.86 + 0.14 * Math.abs(Math.sin(a * 4.5 + 0.6)), d = Math.hypot(u, v); if (v < 0 || d > top) continue;
    let t = 2 + (Math.sin(a * 9) > 0.2 ? 1 : 0) + (u < -0.5 ? -1 : 0); if (d > top - 0.1) t = u > -0.1 ? 4 : 3; img.px(x, y, GR[cl(t, 1, 4)]); }
  for (let x = 15; x <= 31; x++) { const h = 1 + Math.round(H(x >> 1, 4, 3) * 1.6); for (let j = 0; j < h; j++) img.px(x, 28 - j, j === h - 1 ? NT[3] : NT[1]); }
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
    for (let y = sy - h; y < sy; y++) { let xr = -1; for (let x = 0; x < 30; x++) if (inP(x, y)) xr = x; if (xr > 0 && y < sy - h * 0.4) img.px(xr, y, GZ[5]); } }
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
// a deal rack of pigeon-holes under a little cornice, nailed to the wall: paper packets standing in the holes (cream, buff and drab, each with a small
// dull picture and worn print, never letters), their tops folded; a seed tin in one hole, one hole empty with a packet fallen flat; a bundle of new
// pointed wooden labels tied with bast hangs on a nail at its side
const PK = [[CR, 1], [RB, 2], [NT, 2], [CR, 0], [RB, 3], [BT, 3]], PIC = [CQ[2], E.gold[1], GR[3], RT[1], CQ[3], VG[1]];
const seedRack = () => mk(44, 40, (img) => { const x0 = 2, x1 = 35, y0 = 4, y1 = 33, cw = 10, ch = 8;
  // the back of the holes, in shadow
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) img.px(x, y, (x + y) % 7 === 0 && H(x, y, 3) > 0.6 ? EA[2] : EA[1]);
  // the packets and the tin, in the holes
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const hx = x0 + 2 + c * (cw + 1), hy = y0 + 2 + r * (ch + 2) + ch, k = r * 3 + c;
    if (k === 4) { lathe(img, hx + 4.5, hy - 7, [[0, 3], [7, 3]], I, 3); for (let x = hx + 2; x <= hx + 7; x++) img.px(x, hy - 7, I[x > hx + 5 ? 5 : 4]); block(img, hx + 3, hy - 4, 3, 2, CR, 1, { hi: 0 }); continue; }
    if (k === 7) { block(img, hx + 1, hy - 2, 8, 2, RB, 3, { hi: 0 }); img.px(hx + 3, hy - 2, PIC[2]); continue; }
    const n = 2 + (H(k, 1, 5) > 0.5 ? 1 : 0); let x = hx;
    for (let i = 0; i < n && x < hx + cw - 2; i++) { const pw = 3 + Math.floor(H(k, i, 7) * 2), ph = 6 + Math.floor(H(k, i, 9) * 2), [R, b] = PK[(k * 2 + i) % PK.length], lean = i === n - 1 && H(k, 4, 3) > 0.5 ? 1 : 0;
      for (let j = 0; j < ph; j++) for (let q = 0; q < pw; q++) { const X = x + q + (j < ph / 2 ? lean : 0), Y = hy - ph + j; img.px(X, Y, idx(R, b + (j === 0 ? 1 : q === pw - 1 ? 1 : q === 0 ? -1 : 0))); }
      img.px(x + 1 + lean, hy - ph + 3, PIC[(k + i) % PIC.length]); if (pw > 3) img.px(x + 2 + lean, hy - ph + 3, PIC[(k + i) % PIC.length]); for (let q = 0; q < pw - 1; q++) if ((q + k) % 3) img.px(x + q + lean, hy - ph + 5, idx(R, b - 2));
      x += pw + 0; } }
  // the frame: sides, shelves and the cornice, deal gone grey-brown
  for (let r = 0; r <= 3; r++) board(img, x0, y0 + r * (ch + 2) - (r === 0 ? 0 : 0), x1 - x0 + 1, 2, WD, 2, { seed: r + 3, hi: 2 });
  for (let c = 0; c <= 3; c++) board(img, x0 + c * (cw + 1), y0, 1 + (c === 0 || c === 3 ? 1 : 0), y1 - y0 + 2, WD, c === 3 ? 3 : 1, { vert: true, seed: c + 9 });
  for (let x = x0 - 1; x <= x1 + 2; x++) { img.px(x, y0 - 2, x > x1 - 6 ? WD[5] : WD[4]); img.px(x, y0 - 1, WD[2]); }
  img.px(x0 + 3, y0 + 1, I[4]); img.px(x1 - 3, y0 + 1, I[4]);
  // the bundle of new labels on a nail: five pointed deal sticks tied with bast, hung on a loop
  img.px(40, 3, I[3]); img.px(41, 3, I[4]); cord(img, [[40.5, 4], [39, 7.5], [40.5, 10], [42, 7.5], [40.5, 4]], { w: 1, R: RB, b: 3 });
  for (let i = 0; i < 5; i++) { const sx = 38 + i, top = 10 + (i % 2), len = 18 - (i === 2 ? 0 : i % 2); for (let j = 0; j < len; j++) { const y = top + j, pt = j >= len - 2; if (pt && i % 2 === 0 && j === len - 1) continue; img.px(sx, y, i === 4 ? RB[3] : i === 0 ? RB[1] : j < 2 ? RB[3] : RB[2]); } }
  for (let x = 37; x <= 43; x++) { img.px(x, 14, RB[3]); img.px(x, 15, RB[1]); }
  return []; });

// ------------------------------------------------------------ sw_grafting_case
// a leather knife roll hung open by its tie on a nail: a stitched pocket band holding grafting and budding knives (horn, bone and ebony handles; one
// pocket empty), the ties let down; beside it a wooden twine reel turning on a forged spindle bracket, its tarred twine wound in bands and the end let
// down; under the reel a hank of raffia folded over a peg, hanging to one frayed tail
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
  // the twine reel on its forged spindle bracket
  block(img, 37, 3, 3, 12, I, 2, { hi: 1 }); bolt(img, 37, 4, I, 3); bolt(img, 37, 12, I, 3); bar(img, 25, 6, 13, 2, 3, I); bar(img, 25, 6, 2, 6, 3, I);
  for (const fx of [26, 35]) block(img, fx, 3, 2, 12, WD, 2, { hi: 2 });
  for (let x = 28; x <= 34; x++) for (let y = 5; y <= 12; y++) { const band = ((x + (y >> 1)) % 3 === 0); img.px(x, y, y === 5 ? DT[3] : y === 12 ? DT[1] : band ? DT[1] : x > 32 ? DT[3] : DT[2]); }
  cord(img, [[31.5, 13], [31, 18], [32, 21]], { w: 1, R: DT, b: 2 });
  // the raffia hank on a peg, folded over and hanging to one frayed tail
  block(img, 29, 22, 4, 2, WD, 2, { hi: 1 });
  for (let y = 24; y <= 40; y++) { const v = (y - 24) / 16, hw = v < 0.2 ? 2.5 : 2.6 - v * 1.6; for (let x = Math.round(31 - hw); x <= Math.round(31 + hw); x++) { const strand = (x + (y >> 2)) % 2 === 0; img.px(x, y, x >= 31 + hw - 1 ? CR[2] : strand ? CR[1] : RB[3]); } }
  for (const [x, y] of [[29, 41], [31, 41], [33, 40]]) img.px(x, y, RB[3]);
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
  for (let x = x0; x <= x1; x++) { const dp = depth(x); for (let y = ry + 3; y <= ry + 3 + dp; y++) { const v = (y - ry - 3) / dp, f = Math.sin((x - x0) / 4.2 * Math.PI * 2 * (0.6 + v * 0.4) + v * 1.5); let t = 2 + (f > 0.55 ? 1 : f < -0.45 ? -1 : 0); if (y >= ry + 2 + dp) t = f > 0 ? 3 : 1; if (v > 0.8 && f < -0.2) t = 0; img.px(x, y, RB[cl(t, 0, 3)]); } }
  // the roll: wound canvas round the roller, lit along its top, the edge of the outer turn along its foot
  for (let x = 8; x <= 63; x++) for (let y = ry - 4; y <= ry + 4; y++) { const u = 1 - (y - (ry - 4) + 0.5) / 9; let t = 2 + (u > 0.8 ? 1 : u < 0.25 ? -1 : 0); if (y === ry + 3 && (x < x0 || x > x1)) t = 0; if (H(x >> 2, y, 7) > 0.9) t -= 1; img.px(x, y, RB[cl(t, 0, 3)]); }
  for (const ex of [8, 63]) for (let y = ry - 4; y <= ry + 4; y++) img.px(ex, y, RB[ex === 63 ? 3 : 1]);
  // the cord that holds (wrapped round, a knot and two short ends) and the one that has let go
  for (let y = ry - 5; y <= ry + 5; y++) img.px(19, y, RG[y < ry ? 4 : 2]); block(img, 18, ry + 5, 3, 2, RG, 2, { hi: 1 }); cord(img, [[19, ry + 7], [18.5, ry + 10]], { w: 1, R: RG, b: 2 }); cord(img, [[20, ry + 7], [21, ry + 9.5]], { w: 1, R: RG, b: 3 });
  cord(img, [[56, ry - 3], [57, ry + 4], [55.5, ry + 12], [56.5, ry + 20]], { w: 1, R: RG, b: 3 }); block(img, 55, ry + 20, 3, 4, WD, 2, { hi: 1 });
  return []; });

export const ITEMS = [
  lift(item('sw_briar_fan', 'An old briar once fan-trained on three wall wires through vine-eyes, gone wild: a black stool with pruned stubs, thick canes tied with bast, new canes arching free, hooked thorns, dark leaves, a few dull hips; a zinc label on the lowest wire', 'wall', briarFan), 0),
  lift(item('sw_staghorn', 'A staghorn fern grown on an oak slab hung by a wire from a nail: papery shield fronds clasping the board, broad grey-green antler fronds hanging and forking, spores under the forks, sphagnum at the foot', 'wall', staghorn), 50),
  lift(item('sw_glazier_shelf', 'The glazier\'s shelf: a deal shelf on cast scroll brackets, spare panes of old glass leaning on the wall, a tin of putty with its lid off, a tin of sprigs, a putty knife, a diamond cutter hung by its loop', 'wall', glazierShelf), 52),
  lift(item('sw_seed_rack', 'A deal seed-packet rack of pigeon-holes under a little cornice: paper packets with dull pictures and worn print, a seed tin, one hole empty and a packet fallen; a bundle of new wooden labels on a nail', 'wall', seedRack), 44),
  lift(item('sw_grafting_case', 'A leather knife roll hung open on a nail, grafting and budding knives in its pockets (one gone); a wooden twine reel on a forged spindle bracket with its end let down; a hank of raffia on a peg', 'wall', graftingCase), 44),
  lift(item('sw_shade_roll', 'A canvas shading blind rolled on a wooden roller in two cast bearings high on the wall, tied with cords; one tie gone and the cloth slipped into a sagging fold, its cord hanging with a toggle', 'wall', shadeRoll), 86),
];
