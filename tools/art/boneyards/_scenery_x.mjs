// The Bone Yards scenery: WALL pieces, second part (roster in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
// An urn niche and a shelf of the Ashwardens' urns, the sexton's dead-bell, old man's beard on the wall, the grave-register desk, a chapel lancet.
import { mk, item, lift, over, Shape, render, block, bar, bolt, rustRun, rustSpot, ring, hook, nail, path, rope, twine, pole, board, freestone, flint, letters,
  yew, shade, step, folds, H, idx, cl, OL, FS, ST, DP, LM, CR, EA, GR, LF, WD, BK, I, CP, BZ, FL, LS, CL, MO, VG, HL, BN, DT, RU, FB, RG, RB, HR, SR, RT, HP } from './_scenery_kit2.mjs';
const LE = HP.leather;
// a turned vessel about cx: prof [[y, halfWidth], ...] from the top down, rendered rounded across its width (cylTone) under the moon
const turned = (img, cx, prof, R, b, o = {}) => { const sh = new Shape(img.w, img.h); sh.turn(cx, prof, 1); render(img, sh, { 1: { R, b, mode: 'cyl', hi: o.hi ?? 1, lo: o.lo ?? 1 } }); };

// ------------------------------------------------------------ sw_urn_niche
// a little freestone aedicule: a gable with a carved roundel, a cornice, two pilasters, an arched niche (lit west reveal, shadowed east, dark back) with
// one of the Ashwardens' urns standing in it; a sill, and a lettered slate plate under it held by four rosette nails
const urnNiche = () => mk(34, 58, (img) => { const L = FS, cx = 17;
  // the gable: raking copings and a tympanum with a roundel
  for (let x = 2; x <= 31; x++) { const yt = Math.round(13 - (13 - 2) * (1 - Math.abs(x + 0.5 - cx) / 15)); for (let y = yt; y <= 13; y++) img.px(x, y, y === yt ? (x >= cx ? L[4] : L[3]) : y === yt + 1 ? (x >= cx ? L[3] : L[2]) : y === yt + 2 ? L[0] : L[1]); }
  ring(img, cx, 9.5, 1.2, 2.6, L, 2);
  // the cornice
  for (let x = 1; x <= 32; x++) { img.px(x, 13, x > 26 ? L[4] : L[3]); img.px(x, 14, L[2]); img.px(x, 15, L[0]); }
  // the pilasters
  for (const px of [3, 27]) for (let y = 16; y <= 42; y++) { img.px(px, y, L[1]); img.px(px + 1, y, L[2]); img.px(px + 2, y, L[2]); img.px(px + 3, y, L[3]); if (y === 16) for (let i = 0; i < 4; i++) img.px(px + i, y, L[3]); }
  // the wall face between them, the niche cut in it
  for (let y = 16; y <= 42; y++) for (let x = 7; x <= 26; x++) img.px(x, y, L[1]);
  const inN = (x, y, g = 0) => { const X = x + 0.5, Y = y + 0.5; if (X < 9 + g || X > 25 - g || Y > 42.5) return false; return Y >= 25 || Math.hypot(X - cx, Y - 25) <= 8 - g; };
  for (let y = 16; y <= 42; y++) for (let x = 8; x <= 26; x++) { if (!inN(x, y)) continue; let c;
    if (!inN(x, y, 2)) c = x < cx - 3 ? (y < 25 ? L[2] : L[3]) : x > cx + 3 ? L[0] : y < 22 ? L[0] : L[1];   // the reveal: the west side catches the light
    else c = y < 24 ? DP[0] : x > cx + 3 ? DP[0] : DP[1];
    img.px(x, y, c); }
  // the urn: knob, lid, neck, shoulder, belly, foot; pale glazed stoneware, a dark band at the shoulder
  turned(img, cx, [[26, 0.8], [27, 1.2], [28, 3.4], [29, 3.6], [30, 2.6], [31, 3.8], [32, 4.8], [34, 5.4], [36, 5.4], [38, 4.4], [39, 3], [40, 2.6], [41, 3.6]], BN, 0, { hi: 1 });
  for (let x = cx - 4; x < cx + 4; x++) img.px(x, 32, x > cx + 1 ? BK[3] : BK[2]);
  for (const [x, y] of [[cx + 3, 34], [cx + 3, 35], [cx + 2, 28]]) img.px(x, y, BN[2]);
  // the sill: lit weathering, face, drip
  for (let x = 2; x <= 31; x++) { img.px(x, 43, x > 25 ? L[4] : L[3]); img.px(x, 44, L[2]); img.px(x, 45, L[2]); img.px(x, 46, L[0]); }
  // the lettered slate plate under it, four rosette nails
  for (let y = 47; y <= 55; y++) for (let x = 8; x <= 25; x++) img.px(x, y, y === 47 ? ST[3] : y === 55 ? ST[0] : x === 25 ? ST[2] : x === 8 ? ST[0] : ST[1]);
  letters(img, 11, 49, 12, 1, { ink: ST[3], seed: 31, gh: 2 }); letters(img, 12, 52, 10, 1, { ink: ST[3], seed: 32, gh: 2 });
  for (const [x, y] of [[9, 48], [24, 48], [9, 54], [24, 54]]) { img.px(x, y, BZ[2]); }
  // weathering: a damp run from the sill's end, a chip off the gable
  for (let j = 0; j < 7; j++) { over(img, 3, 47 + j, GR[1]); } for (const [x, y] of [[29, 10], [30, 11], [29, 11]]) img.px(x, y, 0);
  return []; });

// ------------------------------------------------------------ sw_urn_shelf
// a slate shelf on two forged knee brackets: five urns of the Ashwardens, each its own: a salt-glazed jar with lugs and a lid, a lead canister with a
// scratched band, a red clay pot with a cloth tied over its mouth and a paper tag on the string, a dark bronze urn on a foot with verdigris, a small
// pale child's urn; a little ash spilt on the slate
const urnShelf = () => mk(64, 42, (img) => {
  // two freestone corbels under the shelf, rounded beneath, their joints with the wall shadowed
  for (const bx of [8, 50]) for (let y = 31; y <= 36; y++) { const w = y < 34 ? 6 : y === 34 ? 5 : y === 35 ? 4 : 2, x0 = bx + Math.floor((6 - w) / 2); for (let i = 0; i < w; i++) img.px(x0 + i, y, y === 31 ? FS[1] : i === w - 1 ? FS[3] : i === 0 ? FS[1] : FS[2]); }
  // the shelf
  for (let x = 2; x <= 61; x++) { img.px(x, 27, x > 50 ? ST[5] : ST[4]); img.px(x, 28, ST[3]); img.px(x, 29, x === 61 ? ST[3] : ST[2]); img.px(x, 30, ST[1]); }
  for (const [x, y] of [[2, 27], [3, 27], [2, 28]]) img.px(x, y, 0);
  // 1 the salt-glazed storage jar: squat and wide-shouldered, a short neck, a flat lid with a knob, the glaze runs dark at its foot
  turned(img, 10, [[13, 1], [14, 1.6], [15, 3.6], [16, 3.2], [17, 3.6], [18, 6], [20, 6.6], [23, 6], [25, 5], [26, 5]], DT, 3);
  for (const [x, y] of [[12, 19], [13, 19], [13, 20], [14, 21]]) img.px(x, y, DT[4]); for (let x = 5; x <= 15; x++) over(img, x, 24, x > 12 ? DT[2] : DT[1]);
  // 2 the lead canister: a flat lid with a ring, a scratched band of letters
  for (let y = 16; y <= 26; y++) for (let x = 18; x <= 28; x++) { const u = (x - 18 + 0.5) / 11; img.px(x, y, idx(ST, 3 + (u > 0.75 ? 1 : u < 0.2 ? -1 : 0) + (y === 26 ? -1 : 0))); }
  for (let x = 17; x <= 29; x++) { img.px(x, 15, x > 25 ? ST[5] : ST[4]); img.px(x, 16, ST[2]); }
  ring(img, 23.5, 13.5, 0.6, 1.9, ST, 4);
  letters(img, 19, 20, 9, 1, { ink: ST[2], seed: 51, gh: 2 });
  // 3 the clay pot with a cloth tied flat over its mouth, the cloth's corners hanging down its shoulders, twine round the neck; a paper tag on the twine
  turned(img, 36, [[18, 4.4], [19, 4], [20, 4.6], [22, 5.6], [24, 5.2], [26, 4]], HL, 3);
  for (let x = 31; x <= 40; x++) { img.px(x, 16, x > 37 ? RB[3] : RB[2]); img.px(x, 17, RB[1]); }
  for (const [x, y, c] of [[30, 17, RB[2]], [30, 18, RB[1]], [30, 19, RB[1]], [31, 18, RB[2]], [41, 17, RB[3]], [41, 18, RB[2]], [41, 19, RB[2]], [40, 18, RB[2]], [35, 18, RB[1]], [36, 18, RB[2]], [36, 19, RB[1]]]) img.px(x, y, c);
  for (let x = 31; x <= 40; x++) img.px(x, 18, x === 35 || x === 36 ? RB[2] : CR[0]);
  twine(img, [[40.5, 18.5], [41.5, 22.5], [42, 27], [42.5, 31]], CR, 0);
  for (let y = 31; y <= 34; y++) for (let x = 41; x <= 43; x++) img.px(x, y, y === 31 ? CR[2] : x === 43 ? CR[2] : CR[1]);
  // 4 the bronze urn on a foot: finial, domed lid, a rim, a full belly, a stem and a spreading foot; verdigris in the hollows
  turned(img, 48, [[8, 0.8], [9, 1.4], [10, 2.6], [11, 3.4], [12, 4], [13, 3.4], [14, 4.4], [16, 5], [19, 4.4], [21, 2.4], [22, 1.6], [23, 2.4], [24, 3.4], [26, 4]], BZ, 2);
  for (const [x, y] of [[45, 18], [45, 19], [46, 20], [44, 17]]) over(img, x, y, VG[1]); for (const [x, y] of [[49, 22], [50, 23]]) over(img, x, y, VG[2]);
  // 5 a small pale urn
  turned(img, 57, [[17, 0.8], [18, 2.2], [19, 2.6], [20, 2], [21, 2.8], [23, 3.2], [25, 2.2], [26, 2.8]], BN, 0, { hi: 1 });
  // ash spilt from the lead canister's lid, a pale drift on the slate
  for (const [x, y, c] of [[29, 26, FB[2]], [30, 26, FB[3]], [31, 26, FB[2]], [30, 25, FB[2]], [42, 26, FB[2]], [43, 26, FB[2]]]) img.px(x, y, c);
  return []; });

// ------------------------------------------------------------ sw_hand_bell
// a forged wall hook on a bolted plate; a leather loop from it through the eye of a turned oak handle; a black crape bow tied on the collar; a cast
// bronze hand-bell with a raised band and an inscription band, verdigris in the waist, the clapper resting at the lip
const handBell = () => mk(24, 42, (img) => { const cx = 12;
  block(img, 8, 1, 6, 7, I, 2, { hi: 1 }); bolt(img, 9, 2, I, 3); bolt(img, 9, 5, I, 3);
  for (let y = 4; y <= 9; y++) { img.px(13, y, I[3]); img.px(14, y, I[4]); } for (const [x, y, c] of [[14, 10, I[3]], [15, 11, I[3]], [16, 11, I[4]], [17, 10, I[4]], [17, 9, I[4]], [13, 10, I[2]], [14, 11, I[2]]]) img.px(x, y, c);
  // the leather loop over the hook, down to the handle's eye
  rope(img, [[14.5, 11.5], [13.5, 14], [12.5, 17]], { w: 1, R: LE, b: 3, lay: 99 }); rope(img, [[16, 11.5], [15, 14.5], [13, 17]], { w: 1, R: LE, b: 2, lay: 99 });
  // the handle
  turned(img, cx, [[17, 1.4], [18, 2], [19, 1.6], [20, 1.2], [21, 1.6], [24, 2], [25, 2.6], [26, 3]], WD, 2);
  // a band of black crape knotted round the leather loop, its two short ends
  for (const [x, y, c] of [[13, 13, HR[2]], [14, 13, FB[1]], [15, 13, HR[2]], [16, 13, HR[1]], [13, 14, HR[1]], [14, 14, HR[1]], [15, 14, HR[0]], [16, 14, HR[1]], [17, 14, HR[1]], [17, 15, HR[0]], [12, 15, HR[1]]]) img.px(x, y, c);
  // the bell
  turned(img, cx, [[27, 3.2], [28, 4], [29, 4.6], [31, 4.8], [33, 5], [35, 5.6], [36, 6.2], [37, 6.8], [38, 7.2]], BZ, 3);
  for (let x = cx - 5; x < cx + 5; x++) { img.px(x, 30, x > cx + 1 ? BZ[5] : BZ[4]); img.px(x, 31, BZ[2]); }
  letters(img, cx - 4, 32, 8, 1, { ink: BZ[2], seed: 61, gh: 2 });
  for (let x = cx - 7; x < cx + 7; x++) img.px(x, 38, x > cx + 2 ? BZ[5] : x < cx - 4 ? BZ[2] : BZ[4]);
  for (const [x, y] of [[cx - 4, 35], [cx - 3, 35], [cx - 4, 36]]) over(img, x, y, VG[1]); over(img, cx + 3, 34, VG[2]);
  // the clapper's ball showing under the lip
  for (const [x, y, c] of [[cx - 1, 39, I[2]], [cx, 39, I[3]], [cx - 1, 40, I[1]], [cx, 40, I[2]]]) img.px(x, y, c);
  return []; });

// ------------------------------------------------------------ sw_bramble
// a bramble at the foot of the wall: a crown of old stumps and dead canes, five canes arching up and over (dark wine-red bark, lit on the moon side,
// short thorns on their backs), one tip-rooted back into the ground; three-leaflet leaves along them, the old ones turned purple for the winter,
// a few clusters of withered berries; nothing at head height but the high arc against the wall
const bramble = () => mk(66, 66, (img) => {
  const cane = (pts, w = 2, b = 2) => { const P = rope(img, pts, { w, R: HL, b, lay: 99 }); P.forEach(([x, y, s, tx, ty], i) => { if (i % 22 !== 11) return; let nx = ty, ny = -tx; if (ny > 0) { nx = -nx; ny = -ny; } img.px(Math.round(x + nx * 1.6), Math.round(y + ny * 1.6), HL[1]); }); return P; };
  // dead grey canes and stumps in the crown
  rope(img, [[15, 65], [13, 58], [9, 52], [6, 49]], { w: 2, R: RB, b: 1, lay: 99 }); rope(img, [[22, 65], [24, 59], [27, 57]], { w: 2, R: RB, b: 1, lay: 99 });
  for (const x of [17, 19, 25]) for (let y = 61; y <= 65; y++) { img.px(x, y, RB[1]); img.px(x + 1, y, RB[2]); }
  // the live canes: up, over, and down
  const C = [cane([[18, 65], [17, 52], [19, 38], [25, 26], [34, 18], [44, 16], [52, 20], [57, 28], [59, 36]]),
    cane([[20, 65], [22, 55], [27, 46], [36, 40], [45, 41], [52, 47], [56, 55], [60, 64]]),
    cane([[16, 65], [12, 54], [8, 44], [6, 34], [8, 26], [13, 22], [18, 23]]),
    cane([[21, 64], [27, 50], [33, 33], [39, 25], [46, 24]], 2, 1),
    cane([[14, 65], [9, 59], [4, 56], [2, 59]], 2, 1)];
  // its rooted tip at the right: a little tuft of new roots in the earth
  for (const [x, y] of [[59, 64], [61, 64], [60, 63]]) img.px(x, y, RB[1]);
  // leaves: three leaflets at a node, the end one largest, lit on the moon side; winter ones purple
  const leaf = (x, y, dx, dy, purple, big) => { const R0 = purple ? HL : GR, b = purple ? 2 : 1, L = big ? 4 : 3, n = Math.hypot(dx, dy) || 1, ux = dx / n, uy = dy / n;
    for (let s = 0; s < L; s++) for (let k = -1; k <= 1; k++) { if (Math.abs(k) === 1 && (s === 0 || s === L - 1)) continue; const X = Math.round(x + ux * s - uy * k), Y = Math.round(y + uy * s + ux * k), lit = (-uy * k) * 0.6 - (ux * k) * 0.8;
      img.px(X, Y, k === 0 && s > 0 ? idx(R0, b - (purple ? 1 : 0)) : idx(R0, b + (lit > 0.2 ? (purple ? 1 : 2) : lit < -0.2 ? -1 : 0))); } };
  C.forEach((P, ci) => { P.forEach(([x, y, s, tx, ty], i) => { if (i % 26 !== 13 || s < 6) return; const side = (i / 26 | 0) % 2 ? 1 : -1, nx = -ty * side, ny = tx * side, purple = H(ci, i, 3) > 0.62;
    leaf(x + nx * 1.5, y + ny * 1.5, nx + tx * 0.4, ny + ty * 0.4 + 0.3, purple, true); leaf(x + nx * 1.5, y + ny * 1.5, tx + nx * 0.2, ty + ny * 0.2 + 0.4, purple, false); leaf(x + nx * 1.5, y + ny * 1.5, nx * 0.3 - tx, ny * 0.3 - ty + 0.4, purple, false); }); });
  // withered berries in small clusters, dull
  for (const [x, y] of [[44, 18], [27, 28], [52, 49], [9, 30]]) { img.px(x, y, DP[2]); img.px(x + 1, y, HL[2]); img.px(x, y + 1, DP[1]); img.px(x + 1, y + 1, DP[2]); img.px(x + 1, y - 1, HL[1]); }
  // a skirt of dead leaves and grass at the crown
  for (const [x, y] of [[11, 64], [24, 64], [28, 65], [8, 65]]) { img.px(x, y, RG[2]); img.px(x + 1, y, RG[3]); img.px(x + 2, y, RG[1]); }
  return []; });

// ------------------------------------------------------------ sw_register_box
// the grave-register desk on the wall: two tapered oak brackets; a panelled box with an iron lock-plate; its slope at belt height with the register open
// on it (ruled columns, a ribbon marker over the edge); the lid swung up against the wall (battens, two iron strap hinges, a pasted rule-paper, a hasp);
// an inkhorn on a cord from a nail with a quill in it
const registerBox = () => mk(44, 54, (img) => {
  // the lid, standing up: three boards with grain, two battens, the paper, the strap hinges, the hasp
  board(img, 3, 2, 34, 7, WD, 2, { seed: 21 }); board(img, 3, 9, 34, 7, WD, 2, { seed: 22 }); board(img, 3, 16, 34, 7, WD, 2, { seed: 23 });
  for (const y of [4, 19]) for (let x = 3; x <= 36; x++) { img.px(x, y, WD[3]); img.px(x, y + 1, WD[1]); }
  for (let y = 7; y <= 17; y++) for (let x = 11; x <= 28; x++) img.px(x, y, y === 7 ? CR[2] : x === 28 ? CR[1] : x === 11 ? CR[0] : CR[1]);
  letters(img, 13, 9, 14, 1, { ink: BK[3], seed: 71, gh: 2 }); for (let r = 0; r < 2; r++) letters(img, 13, 12 + r * 3, 14, 1, { ink: RB[1], seed: 72 + r, gh: 1 });
  for (const hx of [6, 32]) { for (let y = 13; y <= 23; y++) { img.px(hx, y, I[2]); img.px(hx + 1, y, I[3]); } bolt(img, hx, 15, I, 4); bolt(img, hx, 20, I, 4); }
  for (let y = 2; y <= 6; y++) { img.px(19, y, I[2]); img.px(20, y, I[3]); } ring(img, 19.5, 6.5, 0.6, 1.6, I, 3);
  // the slope: the register open on it, foreshortened, its pages ruled, the leather cover's edges, a ribbon marker
  for (let x = 3; x <= 36; x++) img.px(x, 23, WD[1]);
  for (let y = 24; y <= 28; y++) for (let x = 3; x <= 36; x++) img.px(x, y, x < 6 || x > 33 ? (y === 24 ? WD[3] : WD[2]) : x < 7 || x > 32 ? LE[2] : (x === 19 || x === 20) ? CR[0] : y === 28 ? CR[1] : x > 20 ? (y === 24 ? CR[3] : CR[2]) : CR[1]);
  for (const y of [25, 27]) { for (let x = 8; x <= 17; x++) if (x % 5) img.px(x, y, CR[0]); for (let x = 22; x <= 31; x++) if (x % 5) img.px(x, y, CR[1]); }
  rope(img, [[26, 28], [26.2, 31], [25.8, 34]], { w: 1, R: CP, b: 2, lay: 99 });
  // the box front: a frame and a fielded panel, the lock-plate with its keyhole
  board(img, 3, 29, 34, 12, WD, 1, { seed: 24 }); for (let x = 3; x <= 36; x++) img.px(x, 29, WD[3]);
  for (let y = 31; y <= 38; y++) for (let x = 7; x <= 32; x++) img.px(x, y, y === 31 ? WD[0] : y === 38 ? WD[3] : x === 7 ? WD[0] : x === 32 ? WD[3] : (y > 32 && y < 37 && x > 9 && x < 30) ? WD[2] : WD[1]);
  block(img, 18, 30, 4, 5, I, 2, { hi: 1 }); img.px(19, 32, DP[0]); img.px(20, 32, DP[0]); img.px(19, 33, DP[0]);
  // the brackets
  for (const bx of [6, 30]) { for (let y = 41; y <= 46; y++) { const t = (y - 41) / 5, w = Math.max(2, Math.round(5 - t * t * 3)); for (let i = 0; i < w; i++) img.px(bx + i, y, y === 41 ? WD[3] : i === w - 1 ? WD[3] : i === 0 ? WD[1] : WD[2]); }
    for (const [x, y, c] of [[bx + 1, 44, WD[0]], [bx + 2, 43, WD[0]], [bx, 47, WD[1]], [bx + 1, 47, WD[2]]]) img.px(x, y, c); }
  // the inkhorn on its cord, the quill standing in it
  nail(img, 38, 27); twine(img, [[38.5, 29], [39, 31.5]], LE, 2);
  for (let y = 32; y <= 38; y++) { const hw = y < 34 ? 1.6 : 1.6 - (y - 34) * 0.3; for (let x = Math.round(39.5 - hw); x < Math.round(39.5 + hw); x++) img.px(x, y, x >= 39 ? LS[3] : LS[2]); }
  for (let x = 37; x <= 41; x++) img.px(x, 32, x > 39 ? HL[4] : HL[3]);
  for (const [x, y, c] of [[40, 31, CR[1]], [40, 30, CR[2]], [41, 29, CR[2]], [41, 28, CR[2]], [42, 27, CR[1]], [42, 26, CR[2]], [41, 27, CR[0]]]) img.px(x, y, c);
  return []; });

// ------------------------------------------------------------ sw_lancet
// a mortuary chapel lancet in freestone: a hood mould on label stops, a chamfered ring and jambs (the west chamfer lit), diamond quarries of night glass
// in lead with the moon caught on the upper panes, two saddle bars run into the jambs, one quarry broken out; a weathered sill with a drip
const lancet = () => mk(30, 66, (img) => { const L = FS, ys = 25, cL = 26, cR = 5, r = 17;
  const inside = (x, y, g) => { const X = x + 0.5, Y = y + 0.5; if (X < 9 - g || X > 22 + g) return false; if (Y >= ys) return true; return Math.hypot(X - cL, Y - ys) <= r + g && Math.hypot(X - cR, Y - ys) <= r + g; };
  for (let y = 1; y <= 59; y++) for (let x = 1; x <= 29; x++) { const X = x + 0.5; let c = 0;
    if (inside(x, y, 0)) { // glass: lead diamonds, each quarry its own tone, the moon on the upper panes
      const a = ((x + y) % 6 + 6) % 6, b = ((x - y) % 6 + 6) % 6; if (a === 0 || b === 0) c = I[1];
      else { const q = Math.floor((x + y) / 6) * 7 + Math.floor((x - y + 60) / 6), up = y < 34, glint = (a === 1 || b === 5) && up && X > 14; c = glint ? (H(q, 1, 3) > 0.45 ? CL[4] : CL[3]) : H(q, 2, 3) > 0.7 ? CL[2] : y > 44 ? ST[1] : CL[1]; } }
    else if (inside(x, y, 2)) c = X < 15.5 ? L[3] : L[0];                                  // the chamfer
    else if (inside(x, y, 4)) c = X < 15.5 ? L[1] : (y < ys ? L[2] : L[2]);              // the face of the ring and jambs
    else if (y <= ys + 1 && inside(x, y, 6)) c = y === ys + 1 ? L[0] : X > 15.5 ? L[3] : L[2];   // the hood mould
    if (c) img.px(x, y, c); }
  // the arris lit along the east side of the ring's outer edge; joints between the voussoirs and jamb stones
  for (let y = 1; y <= 58; y++) for (let x = 1; x <= 29; x++) { if (!inside(x, y, 4) || inside(x, y, 2)) continue; if (!inside(x + 1, y, 4) && x > 15) img.px(x, y, L[3]); }
  for (const y of [34, 44, 52]) for (const [x0, x1] of [[5, 8], [23, 26]]) for (let x = x0; x <= x1; x++) if (!inside(x, y, 2)) img.px(x, y, L[0]);
  // the label stops
  for (const [x0, lit] of [[1, 0], [26, 1]]) for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) img.px(x0 + i, ys + 1 + j, j === 0 ? L[3] : i === 2 ? (lit ? L[3] : L[2]) : j === 2 ? L[0] : L[1]);
  // the saddle bars
  for (const y of [33, 45]) for (let x = 7; x <= 24; x++) { img.px(x, y, I[3]); img.px(x, y + 1, I[1]); }
  // one quarry broken out, the dark of the chapel behind
  for (const [x, y] of [[11, 48], [12, 48], [11, 49], [12, 49], [13, 49], [12, 50], [10, 49]]) img.px(x, y, DP[0]);
  // the sill
  for (let x = 3; x <= 27; x++) { img.px(x, 56, x > 20 ? L[4] : L[3]); img.px(x, 57, L[2]); img.px(x, 58, L[2]); img.px(x, 59, L[0]); }
  for (let j = 0; j < 5; j++) over(img, 4, 57 + j, GR[1]);
  return []; });

export const ITEMS = [
  lift(item('sw_urn_niche', 'An urn niche: a little freestone aedicule (gable with a roundel, cornice, pilasters, sill), one of the Ashwardens\' urns standing in its dark arched niche, a lettered slate plate under the sill on rosette nails', 'wall', urnNiche), 40),
  lift(item('sw_urn_shelf', 'A shelf of ash urns: a slate shelf on two freestone corbels, a squat salt-glazed jar, a lead canister with a scratched band, a clay pot with a cloth tied over it and a paper tag, a bronze urn on a foot, a small pale urn; ash spilt', 'wall', urnShelf), 48),
  lift(item('sw_hand_bell', 'The sexton\'s dead-bell: a bronze hand-bell with an inscription band and a turned oak handle, hung by a leather loop from a forged wall hook, a black crape bow on its collar, the clapper at the lip', 'wall', handBell), 52),
  lift(item('sw_bramble', 'A bramble at the foot of the wall: dead canes and stumps in its crown, five wine-red canes arching up and over with thorns on their backs, one tip-rooted in the earth, three-leaflet leaves (the old ones purple for winter), withered berries', 'wall', bramble), 0),
  lift(item('sw_register_box', 'The grave-register desk: an oak wall desk on two brackets, the register open on its slope at belt height with a ribbon marker, the lid swung up against the wall with strap hinges and a pasted rule-paper, an inkhorn and quill on a nail', 'wall', registerBox), 14),
  lift(item('sw_lancet', 'A mortuary chapel lancet in freestone: hood mould on label stops, chamfered ring and jambs, diamond quarries of night glass in lead with the moon on the upper panes, two saddle bars, a broken quarry; sill at 44', 'wall', lancet), 40),
];
