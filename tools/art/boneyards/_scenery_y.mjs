// The Bone Yards scenery: CEILING pieces, hung from the top row (roster in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
// The Watch's pierced lantern, the lych bell on its beam, the sexton's lowering webs, rue and rosemary drying, a funeral pall, a yew bough out of the
// canopy, the Ashwardens' fire-pot. Every hung thing hangs from an eye, a hook or a bolted strap at the top row.
import { mk, item, over, Shape, render, block, bar, bolt, rustRun, rustSpot, ring, link, chain, ceilEye, hook, nail, path, rope, twine, pole, board, letters,
  yew, shade, step, folds, H, idx, cl, OL, FS, ST, DP, LM, CR, EA, GR, LF, WD, BK, I, CP, BZ, FL, LS, CL, MO, VG, HL, BN, DT, RU, FB, RG, RB, HR, SR, RT, HP } from './_scenery_kit2.mjs';
const turned = (img, cx, prof, R, b, o = {}) => { const sh = new Shape(img.w, img.h); sh.turn(cx, prof, 1); render(img, sh, { 1: { R, b, mode: 'cyl', hi: o.hi ?? 1, lo: o.lo ?? 1 } }); };
// a small ceiling plate with a forged hook under it at x (opening right), returns the y of the hook's bowl
const ceilHook = (img, x) => { block(img, x - 3, 0, 7, 2, I, 2, { hi: 1 }); bolt(img, x - 2, 0, I, 3); hook(img, x, 2, 2); return 7; };

// ------------------------------------------------------------ sc_watch_lantern
// a ceiling eye and a chain; the Watch's oxblood rag knotted on the lantern's ring; a pierced-iron drum lantern: finial, conical roof with vent slots,
// a rim, the drum pierced in staggered slits that let the light out, a horn door glowing round the flame, a dished base and a drip knob
const watchLanternHung = () => mk(24, 74, (img) => { const cx = 12;
  ceilEye(img, cx); chain(img, cx, 10, 38, { s: 6 });
  ring(img, cx, 40.5, 1, 2.4, I, 3);
  for (let j = 0; j < 2; j++) { img.px(cx - 1, 43 + j, I[2]); img.px(cx, 43 + j, I[4]); }
  for (let j = 0; j < 7; j++) { const hw = 1.5 + j * 0.95; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); img.px(x, 45 + j, idx(I, 2 + (u > 0.62 ? 1 : u < 0.25 ? -1 : 0) + (j === 0 ? 1 : 0))); } }
  for (const x of [cx - 4, cx - 1, cx + 2]) { img.px(x, 49, LS[4]); img.px(x, 50, LS[3]); }
  for (let x = cx - 8; x < cx + 8; x++) { img.px(x, 52, I[x > cx + 3 ? 4 : 3]); img.px(x, 53, I[1]); }
  // the drum: rounded across, pierced; the slits glow brighter toward the flame and are lost at the turned-away edges
  for (let y = 54; y <= 66; y++) for (let x = cx - 7; x < cx + 7; x++) { const u = (x + 0.5 - (cx - 7)) / 14; img.px(x, y, idx(I, 2 + (u > 0.72 ? 1 : u > 0.88 ? 2 : u < 0.18 ? -1 : 0))); }
  for (let r = 0; r < 4; r++) for (let k = 0; k < 5; k++) { const x = cx - 6 + k * 3 + (r % 2 ? 1 : 0), y = 55 + r * 3; if (x < cx - 6 || x > cx + 5) continue; const near = Math.abs(x + 0.5 - cx) < 4; img.px(x, y, near ? LS[5] : LS[3]); img.px(x, y + 1, near ? LS[4] : LS[2]); }
  // the horn door, its frame and hinge strap, the flame
  for (let y = 56; y <= 64; y++) for (let x = cx - 3; x <= cx + 2; x++) { const edge = x === cx - 3 || x === cx + 2 || y === 56 || y === 64; img.px(x, y, edge ? I[1] : Math.abs(x + 0.5 - cx) < 1.6 && y > 58 && y < 63 ? LS[6] : LS[5]); }
  img.px(cx - 1, 60, FL[3]); img.px(cx, 60, FL[4]); img.px(cx - 1, 61, FL[2]); img.px(cx, 61, FL[3]); img.px(cx, 59, FL[4]);
  for (let y = 57; y <= 63; y++) img.px(cx - 4, y, I[3]);
  // base, dish and knob
  for (let x = cx - 8; x < cx + 8; x++) { img.px(x, 67, I[x > cx + 3 ? 4 : 3]); img.px(x, 68, I[1]); }
  for (let x = cx - 5; x < cx + 5; x++) img.px(x, 69, x > cx + 1 ? I[3] : I[2]); for (let x = cx - 1; x < cx + 1; x++) { img.px(x, 70, I[x >= cx ? 3 : 2]); img.px(x, 71, I[2]); }
  // the Watch's rag on the ring: a knot and two ends lying down the roof
  block(img, cx + 1, 40, 3, 3, CP, 1, { hi: 1 }); rope(img, [[cx + 3, 43], [cx + 4.5, 46], [cx + 5.5, 49]], { w: 2, R: CP, b: 1, lay: 99 }); rope(img, [[cx + 2, 43], [cx + 2.5, 45.5]], { w: 2, R: CP, b: 0, lay: 99 });
  rustSpot(img, cx - 6, 63);
  return [[cx, 60]]; });

// ------------------------------------------------------------ sc_bell_beam
// a short oak bell-beam strapped up to the vault with two iron stirrups; two hangers to plummer blocks; an oak headstock turning in them; a cast bronze
// bell under it (crown, shoulder, inscription band, waist with verdigris, sound bow, lip) and its clapper's ball; an iron lever off the headstock and the
// bell rope from its end, falling to a whipped tail
const bellBeam = () => mk(48, 76, (img) => { const cx = 22;
  board(img, 3, 2, 40, 6, WD, 2, { seed: 31 }); for (let x = 3; x <= 42; x++) img.px(x, 7, WD[0]);
  for (const sx of [6, 38]) { for (let y = 0; y <= 8; y++) { img.px(sx, y, I[2]); img.px(sx + 1, y, I[3]); img.px(sx + 2, y, I[2]); } for (let x = sx - 1; x <= sx + 3; x++) img.px(x, 0, I[3]); bolt(img, sx, 4, I, 3); }
  // hangers and bearings
  for (const hx of [10, 33]) { for (let y = 8; y <= 15; y++) { img.px(hx, y, I[2]); img.px(hx + 1, y, I[4]); } block(img, hx - 1, 15, 4, 4, I, 2, { hi: 1 }); }
  // the headstock
  block(img, 8, 17, 30, 5, WD, 2, { hi: 2 }); for (let x = 9; x < 37; x += 7) img.px(x, 19, WD[1]);
  bolt(img, 10, 18, I, 3); bolt(img, 34, 18, I, 3);
  // the crown's canons, the bell
  for (const [x, y] of [[cx - 2, 22], [cx + 1, 22]]) { img.px(x, y, BZ[3]); img.px(x + 1, y, BZ[4]); }
  turned(img, cx, [[23, 3.4], [24, 5.2], [25, 6], [27, 6.4], [30, 6.8], [32, 7.6], [34, 8.8], [35, 10], [36, 10.6], [37, 11]], BZ, 2);
  for (let x = cx - 6; x < cx + 6; x++) { img.px(x, 26, x > cx + 2 ? BZ[5] : BZ[4]); img.px(x, 29, x > cx + 2 ? BZ[4] : BZ[3]); }
  letters(img, cx - 5, 27, 10, 1, { ink: BZ[1], seed: 81, gh: 2 });
  for (let x = cx - 10; x < cx + 10; x++) img.px(x, 35, x > cx + 4 ? BZ[5] : x < cx - 6 ? BZ[2] : BZ[4]);
  for (const [x, y, n] of [[cx - 4, 30, 5], [cx + 3, 30, 3], [cx - 1, 30, 4]]) for (let j = 0; j < n; j++) over(img, x, y + j, j < n - 1 ? VG[1] : VG[0]);
  for (const [x, y, c] of [[cx - 1, 38, I[2]], [cx, 38, I[3]], [cx - 1, 39, I[1]], [cx, 39, I[2]]]) img.px(x, y, c);
  // the lever and the rope
  rope(img, [[37, 19], [40, 21], [43, 24]], { w: 2, R: I, b: 3, lay: 99 }); ring(img, 43.5, 25.5, 0.6, 1.8, I, 3);
  rope(img, [[43.5, 27], [43.7, 40], [43.3, 55], [43.5, 70]], { w: 2, R: RG, b: 2 });
  for (let k = 0; k < 2; k++) for (let i = 0; i < 2; i++) img.px(43 + i, 68 + k, k === 0 ? RB[3] : RB[2]);
  for (const [x, y, c] of [[42, 71, RG[2]], [43, 72, RG[3]], [44, 72, RG[2]], [45, 71, RG[1]], [43, 73, RG[1]]]) img.px(x, y, c);
  return []; });

// ------------------------------------------------------------ sc_lowering_webs
// an S-hook from a ceiling eye; over its lower bowl, the sexton's canvas lowering webs folded in a hank of long loops (each its own length, the back ones
// darker, stitched edges), their oak toggles caught crosswise at the top; a coil of lowering rope hung in front; clay dried on the bights
const loweringWebs = () => mk(34, 84, (img) => { const cx = 17;
  ceilEye(img, cx);
  rope(img, [[cx, 9], [cx - 2, 11.5], [cx - 1.5, 14.5], [cx, 17], [cx, 21], [cx - 1, 24], [cx + 0.5, 26.5], [cx + 3, 26], [cx + 4, 23.5]], { w: 2, R: I, b: 3, lay: 99 });
  // the webs: U-shaped loops hung from the bowl, the back ones first
  const loop = (xl, xr, depth, b, seed) => { const yb = 27 + depth; const pts = []; for (let k = 0; k <= 20; k++) { const t = k / 20; if (t < 0.4) pts.push([xl, 27 + (yb - 27 - 4) * (t / 0.4)]); else if (t > 0.6) pts.push([xr, 27 + (yb - 27 - 4) * ((1 - t) / 0.4)]); else { const a = (t - 0.4) / 0.2 * Math.PI; pts.push([(xl + xr) / 2 - Math.cos(a) * (xr - xl) / 2, yb - 4 + Math.sin(a) * 4]); } }
    const P = path(pts, 0.3); for (const [x, y, s, tx, ty] of P) { let nx = -ty, ny = tx; if (nx * 0.6 - ny * 0.8 < 0) { nx = -nx; ny = -ny; }
      for (let k = 0; k < 3; k++) { const off = k - 1, X = Math.round(x + nx * off), Y = Math.round(y + ny * off); img.px(X, Y, idx(RB, b + (k === 2 ? 1 : k === 0 ? -1 : 0) + (Math.floor(s + seed) % 9 === 0 && k === 1 ? -1 : 0))); } }
    for (let k = 0; k < 3; k++) { const X = Math.round(xl + (H(k, seed, 2) - 0.5) * 2), Y = yb - 2 - k; over(img, X, Y, DT[2]); over(img, X + 1, Y, DT[3]); } };
  loop(cx - 3, cx + 7, 52, 1, 1); loop(cx - 6, cx + 5, 44, 2, 2); loop(cx - 4, cx + 3, 49, 2, 3); loop(cx - 1, cx + 9, 37, 2, 4);
  // the toggles caught across the top of the hank
  for (const [y, x0] of [[28, cx - 6], [31, cx - 2]]) { for (let i = 0; i < 9; i++) { img.px(x0 + i, y, i > 6 ? WD[4] : WD[3]); img.px(x0 + i, y + 1, WD[1]); } img.px(x0, y, WD[2]); }
  // the coiled rope in front: three turns hung on the bowl, a whipping round them near the top, the tail hanging
  for (let t = 0; t < 3; t++) { const w = 6.5 - t * 0.5, top = 29, bot = 58 - t * 3, mx = cx + 1 + t * 0.8, pts = [];
    for (let k = 0; k <= 24; k++) { const a = k / 24 * Math.PI * 2, X = mx + Math.sin(a) * w, Y = top + (bot - top) * (0.5 - Math.cos(a) * 0.5); pts.push([X, Y]); } rope(img, pts, { w: 2, R: RG, b: t === 1 ? 2 : 3 }); }
  for (let k = 0; k < 3; k++) for (let i = 0; i < 15; i++) { const X = cx - 6 + i; if (img.a(X, 36 + k) && (X < cx - 3 || X > cx + 3)) img.px(X, 36 + k, k === 1 ? RB[3] : RB[2]); }
  rope(img, [[cx + 7, 50], [cx + 8, 58], [cx + 7.5, 66], [cx + 8.5, 72]], { w: 2, R: RG, b: 2 }); for (const [x, y, c] of [[cx + 7, 73, RG[2]], [cx + 9, 73, RG[1]], [cx + 8, 74, RG[3]]]) img.px(x, y, c);
  return []; });

// ------------------------------------------------------------ sc_herb_bunches
// a lath slung on two cords from ceiling hooks; five bunches hung head down by twine loops, each tied tight at the stalks (the cut ends above the tie),
// full under it and tapering to one tail: rosemary silver-green and needled, rue blue-green in small rounded leaves with its dry yellow flower heads
const herbBunches = () => mk(64, 48, (img) => {
  ceilHook(img, 6); ceilHook(img, 57);
  twine(img, [[8, 7], [6.5, 10], [5, 12]], RB, 2); twine(img, [[59, 7], [59.5, 10], [59, 12]], RB, 2);
  for (let x = 3; x <= 61; x++) { img.px(x, 12, x > 50 ? RB[3] : RB[2]); img.px(x, 13, RB[1]); }
  const bunch = (cx, len, hw0, kind, seed) => { const y0 = 16;
    // the loop over the lath and the tie
    twine(img, [[cx - 1, 15], [cx - 1, 12.5], [cx + 1, 11], [cx + 1, 15]], CR, 0);
    for (const dx of [-1, 0, 1]) { img.px(cx + dx, 14, RB[2]); img.px(cx + dx, 15, RB[3]); }
    for (let i = 0; i < 3; i++) { img.px(cx - 1 + i, y0, CR[1]); img.px(cx - 1 + i, y0 + 1, CR[0]); }
    // the body: full just under the tie, tapering to one tail; strands run down it
    for (let y = y0 + 2; y < y0 + 2 + len; y++) { const t = (y - y0 - 2) / len, hw = hw0 * Math.sin(Math.PI * Math.min(1, 0.18 + t * 0.95)) * (1 - t * 0.35) + 0.6, sway = Math.sin(t * 3 + seed) * 0.8;
      for (let x = Math.round(cx + sway - hw); x <= Math.round(cx + sway + hw); x++) { const u = (x + 0.5 - (cx + sway - hw)) / (2 * hw + 1), strand = Math.floor((x - cx + seed * 3 + y * 0.18) / 1.5) % 3;
        let c; if (kind === 'rosemary') c = u > 0.68 ? (strand === 0 ? FB[2] : GR[3]) : u < 0.25 ? LF[2] : strand === 0 ? FB[1] : strand === 1 ? GR[2] : LF[3];
        else { const lobe = ((x + (y >> 1)) & 1) === 0 && ((y >> 1) & 1) === 0; c = u > 0.68 ? (lobe ? CL[3] : VG[2]) : u < 0.25 ? VG[0] : lobe ? VG[2] : VG[1]; }
        img.px(x, y, c); }
      // needle tips standing out at the edges (rosemary), lobes (rue), in pairs
      if (kind === 'rosemary' && y % 3 === 0 && hw > 1.5) { img.px(Math.round(cx + sway - hw) - 1, y + 1, LF[3]); img.px(Math.round(cx + sway + hw) + 1, y, GR[3]); } }
    // rue: dry yellow flower heads gathered at the tail
    if (kind === 'rue') for (const [dx, dy] of [[-1, 0], [0, 1], [1, 0], [0, -1], [-2, -2], [1, -3]]) { const X = cx + dx + Math.round(Math.sin(1 * 3 + seed) * 0.8), Y = y0 + len - 1 + dy; img.px(X, Y, dy < 0 ? BZ[3] : RB[3]); } };
  bunch(12, 24, 3.6, 'rosemary', 1); bunch(22, 19, 4, 'rue', 2); bunch(32, 28, 3.8, 'rosemary', 3); bunch(42, 17, 3.6, 'rue', 4); bunch(52, 22, 3.4, 'rosemary', 5);
  return []; });

// ------------------------------------------------------------ sc_pall_pole
// two ceiling hooks and cords; a turned oak pole with knob ends; a black velvet funeral pall thrown over it: the rounded fold over the pole, the front
// falling in folds of three tones, a great bone-white cross on it, a bone border at the hem and a dull bullion fringe
const pallPole = () => mk(70, 62, (img) => {
  ceilHook(img, 7); ceilHook(img, 62);
  twine(img, [[9, 7], [6, 9.5], [4.5, 11]], RG, 2); twine(img, [[64, 7], [65, 9.5], [65.5, 11]], RG, 2);
  pole(img, 3, 12, 66, 12, 3, WD, 2); for (const x of [1, 67]) block(img, x, 10, 2, 5, WD, 2, { hi: 1 });
  const hem = (x) => 53 + Math.round(1.6 * Math.sin((x + 2) / 7 * Math.PI * 2) + Math.sin(x / 13));
  for (let x = 7; x <= 62; x++) { const yb = hem(x), edgeL = x === 7, edgeR = x === 62;
    for (let y = 9; y <= yb; y++) { if (y < 11 && (x < 9 || x > 60)) continue; const f = folds(x, y, 7, 2), top = y < 12;
      let c = top ? (y === 9 ? FB[1] : HR[2]) : idx(HR, 1 + f); if (edgeL) c = HR[0]; if (edgeR) c = HR[2];
      // the cross: an upright and a crossbar, folded with the cloth
      const inCross = (x >= 32 && x <= 36 && y >= 17 && y <= 46) || (y >= 24 && y <= 27 && x >= 21 && x <= 47); if (inCross && !top) c = idx(BN, 1 + f);
      // the border at the hem
      if (y > yb - 5 && y <= yb - 1) c = idx(BN, (y === yb - 4 ? 1 : 0) + f); if (y === yb) c = HR[0];
      img.px(x, y, c); }
    // the fringe: bullion threads in pairs
    if (x % 3 !== 2) for (let k = 1; k <= 3; k++) img.px(x, yb + k, k === 3 ? BZ[1] : BZ[2]); }
  return []; });

// ------------------------------------------------------------ sc_yew_bough
// a limb of an old yew coming down out of the canopy at the top left: red-brown flaking bark, lit along its back; branchlets drooping from it, each
// with flat two-ranked needle sprays, the back layer darker; dull red arils under a few sprays
const yewBough = () => mk(62, 64, (img) => {
  const sprays = [];
  const twig = (pts, w = 3, back = false) => sprays.push({ pts, w, back });
  // the branchlets (sprays are laid along them later)
  twig([[14, 6], [10, 14], [8, 23], [9, 31]], 3, true); twig([[26, 10], [24, 20], [25, 30], [23, 38]], 3, true); twig([[40, 13], [42, 24], [41, 34]], 3, true); twig([[52, 19], [55, 30], [53, 40]], 3, true);
  twig([[20, 8], [17, 16], [15, 26], [16, 34], [14, 42]], 3); twig([[33, 12], [32, 22], [34, 33], [32, 44]], 3); twig([[46, 15], [47, 26], [49, 38], [47, 48]], 3); twig([[56, 24], [59, 34], [58, 44], [59, 54]], 3);
  twig([[30, 12], [36, 18], [38, 28], [37, 36]], 2); twig([[8, 3], [4, 10], [3, 18]], 2); twig([[49, 18], [52, 26], [51, 31]], 2);
  for (const s of sprays.filter((s) => s.back)) { yew(img, s.pts, { w: s.w, seed: s.pts[0][0] }); const xs = s.pts.map((p) => p[0]), ys = s.pts.map((p) => p[1]); shade(img, Math.min(...xs) - 4, Math.min(...ys) - 4, Math.max(...xs) - Math.min(...xs) + 9, Math.max(...ys) - Math.min(...ys) + 9, 1); }
  // the limb
  rope(img, [[1, 1], [10, 5], [20, 8.5], [31, 11.5], [42, 14], [50, 18], [56, 23]], { w: 4, R: RU, b: 1, lay: 7, to: 30 });
  rope(img, [[1, 1], [10, 5], [20, 8.5], [31, 11.5], [42, 14], [50, 18], [56, 23]], { w: 3, R: RU, b: 1, lay: 7, from: 30 });
  for (const [x, y] of [[8, 4], [17, 8], [29, 11], [39, 14]]) { over(img, x, y + 1, BK[2]); over(img, x + 1, y + 1, BK[3]); over(img, x + 2, y, RU[2]); }
  for (const s of sprays.filter((s) => !s.back)) yew(img, s.pts, { w: s.w, seed: s.pts[0][0] + 7, dry: s.pts[0][0] === 8 ? 0.3 : 0 });
  // arils: little dull red cups, a dark seed at the mouth
  for (const [x, y] of [[18, 30], [36, 39], [50, 43], [11, 27]]) { img.px(x, y, RT[1]); img.px(x + 1, y, RT[2]); img.px(x, y + 1, RT[1]); img.px(x + 1, y + 1, RT[1]); img.px(x, y + 2, RT[0]); img.px(x + 1, y - 1, LF[1]); }
  return []; });

// ------------------------------------------------------------ sc_ember_pot
// a ceiling eye, a chain and an S-hook; an iron bail on two lugs; a cauldron-bellied pot with a pierced domed lid: the embers kept for the pyres glow
// through the piercings and in the gap under the lid; three stub feet; soot on its shoulder, pale ash runs on its belly; a thread of smoke from a vent
const emberPot = () => mk(30, 68, (img) => { const cx = 14;
  ceilEye(img, cx); chain(img, cx, 10, 30, { s: 6, ph: 1 });
  rope(img, [[cx, 29], [cx - 1.5, 31], [cx - 1, 33.5], [cx, 36], [cx + 1, 38.5], [cx, 40.5], [cx - 1.5, 40]], { w: 2, R: I, b: 3, lay: 99 });
  // the bail
  const bail = []; for (let k = 0; k <= 16; k++) { const a = Math.PI + k / 16 * Math.PI; bail.push([cx + Math.cos(a) * 10, 51 + Math.sin(a) * 10.5]); } rope(img, bail, { w: 2, R: I, b: 2, lay: 99 });
  // the lid: domed, a knob, two rows of piercings glowing
  turned(img, cx, [[43, 1.2], [44, 1.6], [45, 3.6], [46, 5.6], [47, 7], [48, 7.8], [49, 8.4]], I, 2);
  for (const [y, xs] of [[46, [-4, -1, 2]], [48, [-6, -3, 0, 3, 5]]]) for (const dx of xs) { const near = Math.abs(dx) < 4; img.px(cx + dx, y, near ? FL[3] : FL[2]); img.px(cx + dx + 1, y, near ? FL[2] : FL[1]); }
  // the rim and the ember line under the lid
  for (let x = cx - 10; x < cx + 10; x++) { img.px(x, 50, x > cx + 4 ? I[4] : I[3]); img.px(x, 51, Math.abs(x + 0.5 - cx) < 6 ? (H(x >> 1, 1, 4) > 0.5 ? FL[2] : FL[1]) : I[1]); }
  // the belly
  turned(img, cx, [[52, 9.4], [54, 10.2], [57, 10.2], [59, 9.2], [61, 7.6], [62, 6.4]], I, 2);
  for (let x = cx - 9; x < cx + 9; x++) { over(img, x, 52, BK[2]); if (x & 1) over(img, x, 53, BK[3]); }
  for (const [x, y, n] of [[cx - 6, 54, 5], [cx + 3, 55, 4], [cx - 2, 56, 3]]) for (let j = 0; j < n; j++) { over(img, x, y + j, FB[2]); if (j < n - 1) over(img, x + 1, y + j, FB[3]); }
  // lugs and feet
  for (const lx of [cx - 11, cx + 10]) block(img, lx, 49, 2, 4, I, 2, { hi: 1 });
  for (const fx of [cx - 6, cx - 1, cx + 4]) for (let y = 63; y <= 65; y++) { img.px(fx, y, I[2]); img.px(fx + 1, y, I[3]); }
  // a thread of smoke out of the lid's east vent, rising and drifting
  twine(img, [[cx + 6, 47], [cx + 8, 45], [cx + 8, 42], [cx + 10, 39], [cx + 10, 35]], FB, 1);
  return [[cx, 48]]; });

export const ITEMS = [
  item('sc_watch_lantern', 'The Lantern Watch\'s hung lantern: a pierced-iron drum lantern with a conical roof on a chain from a ceiling eye, light through its slits, a horn door glowing round the flame, the Watch\'s oxblood rag on its ring (flames)', 'ceil', watchLanternHung),
  item('sc_bell_beam', 'A lych bell on its beam: an oak bell-beam strapped to the vault, hangers and bearings, an oak headstock, a cast bronze bell with an inscription band and verdigris, the clapper, a lever and the bell rope to a whipped tail', 'ceil', bellBeam),
  item('sc_lowering_webs', 'The sexton\'s lowering webs on an S-hook from a ceiling eye: canvas webs folded in a hank of long loops with their oak toggles, a coil of lowering rope in front, clay dried on the bights', 'ceil', loweringWebs),
  item('sc_herb_bunches', 'Rue and rosemary drying: a lath slung on two cords from ceiling hooks, five bunches hung head down by twine, each tapering to one tail: silver-green rosemary, blue-green rue with dry yellow heads', 'ceil', herbBunches),
  item('sc_pall_pole', 'A funeral pall on a pole: black velvet thrown over a turned oak pole slung on cords from two hooks, a great bone-white cross, a bone border at the hem, a dull bullion fringe, folds in three tones', 'ceil', pallPole),
  item('sc_yew_bough', 'A yew bough coming down out of the canopy: a red-brown flaking limb, drooping branchlets with flat two-ranked needle sprays in two layers, a few dull red arils', 'ceil', yewBough),
  item('sc_ember_pot', 'The Ashwardens\' fire-pot: a cauldron-bellied iron pot on its bail from an S-hook and chain, embers for the pyres glowing through its pierced domed lid (flames), soot and ash on it, a thread of smoke', 'ceil', emberPot),
];
