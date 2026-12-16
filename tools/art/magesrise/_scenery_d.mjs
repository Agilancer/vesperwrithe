// Mages' Rise floor scenery D: the tall things of the Rise's lanes and the last of the ward-cutters' gear (roster in _scenery_a.mjs).
//  sf_staff_tub sf_halberd_rest sf_censer_stand sf_sigil_post sf_blue_standard sf_plumb_tripod sf_tessera_tray sf_slate_rack sf_seal_press
import { mk, item, shifted, Shape, render, box, cyl, flat, block, stoneSh, streaks, footGrime, glyph, etch, nail, prism, rock, limb, strap, post, timber, turned,
  chain, padlock, hangCloth, idx, cylTone, up, dn, H, cl, lerp, bay, PL, ST, DP, IR, BZ, GV, GL, IC, WD, BK, EA, GR, LF, MS, VB, OC, ROY, CRV, CRB, OAK, SLT, RB, RG, RK, VG,
  SH, FB, GB, HS, BN } from './_scenery_kit.mjs';
const ASH = [BK[1], RB[1], RB[2], GB[1], GB[2], GB[3]];                                           // pale ash wood (a staff)
const YEW = [BK[0], BK[1], BK[2], BK[3], WD[3], WD[4]];                                           // dark yew

// ---------------------------------------------------------------- 25 staves in a stand
const staffTub = () => mk(28, 78, (im) => { const img = shifted(im, 2);
  const yb = 75, tub = 62;
  // five staves (60..70 over the floor), each its own wood and head, fanned a little in the tub
  limb(img, 9, 72, 5, 9, 2, 2, YEW, 3);                                                             // a crook
  for (let k = 0; k <= 10; k++) { const a = Math.PI + k * Math.PI / 10, x = 8 + Math.cos(a) * 3.4, y = 9 + Math.sin(a) * 3.4; img.px(Math.round(x), Math.round(y), YEW[k > 5 ? 5 : 4]); img.px(Math.round(x), Math.round(y) + 1, YEW[2]); }
  img.px(11, 9, YEW[3]); img.px(11, 10, YEW[2]); img.px(11, 11, YEW[3]);
  limb(img, 12, 72, 11, 5, 2, 2, OAK, 3);                                                           // a crystal-tipped staff: brass prongs hold the point
  prism(img, 11, 6, -Math.PI / 2, 6, 3, CRV, 3, { free: true, tip: 2 }); for (const dx of [-2, 2]) { img.px(11 + dx, 5, BZ[dx > 0 ? 4 : 2]); img.px(11 + dx, 6, BZ[3]); img.px(11 + dx - (dx > 0 ? 1 : -1) * 0, 7, BZ[3]); }
  for (let x = 9; x < 14; x++) img.px(x, 8, BZ[x > 11 ? 4 : 3]);
  limb(img, 15, 72, 17, 14, 2, 2, ASH, 3);                                                          // a forked staff of ash
  limb(img, 17, 14, 14, 9, 1.6, 1.4, ASH, 3); limb(img, 17, 14, 20, 8, 1.6, 1.4, ASH, 3);
  limb(img, 18, 72, 21, 12, 2, 2, BK, 3);                                                           // a ringed staff: an iron ward-ring at its head
  for (let a = 0; a < Math.PI * 2; a += 0.2) { const x = 21.5 + Math.cos(a) * 3, y = 8 + Math.sin(a) * 3; img.px(Math.floor(x), Math.floor(y), IR[Math.cos(a) * 0.6 - Math.sin(a) * 0.8 > 0.2 ? 4 : 2]); }
  limb(img, 21, 72, 24, 20, 2, 2, OAK, 2);                                                          // a knobbed staff with a brass ferrule
  const kb = new Shape(28, 76); kb.ell(24.5, 18, 2.4, 2.4, 1); render(img, kb, { 1: { R: OAK, b: 3, mode: 'ball' } });
  for (let x = 23; x < 26; x++) img.px(x, 21, BZ[x > 23 ? 4 : 3]);
  // the stand: a stone tub bound with two iron hoops, its rim lit
  for (let j = 0; j < yb - tub + 1; j++) for (let i = 0; i < 20; i++) { const u = (i + 0.5) / 20; img.px(4 + i, tub + j, idx(PL, 3 + cylTone(u) + (j === 0 ? 2 : j === 1 ? 1 : 0) - (j === yb - tub ? 1 : 0))); }
  for (const y of [tub + 3, yb - 3]) for (let i = 0; i < 20; i++) { img.px(4 + i, y, idx(IR, 3 + cylTone((i + 0.5) / 20))); img.px(4 + i, y + 1, IR[1]); }
  for (let x = 6; x < 22; x++) img.px(x, tub, DP[1]);
  glyph(img, 11, tub + 5, 6, 0, { rows: [0, 1, 2, 3, 4, 6] });
});

// ---------------------------------------------------------------- 26 guard halberds at rest
// the head of a halberd, pixelled by hand: s the spike, a the axe-blade (to the east), b the beak (to the west), L the langets, w its edge
const HALB = ['...s.....', '...sS....', '...sS....', '...sS....', '...sSaa..', '..bsSaaa.', '.bbsSaaaw', 'b..sSaaaw', '...sSaaaw', '...sSaaw.', '...sSaa..', '...LL....', '...LL....', '...LL....'];
const halberdRest = () => mk(34, 84, (img) => {
  const cols = [9, 17, 25], foot = 74;
  // the iron stanchion up the middle of the block and its collar bar, ringing each shaft at 50
  for (const x of cols) limb(img, x, foot, x, 16, 2, 2, x === 17 ? YEW : OAK, 3);
  strap(img, 16, 34, 3, foot - 34, IR, 2);
  for (let x = 6; x < 29; x++) { img.px(x, 33, IR[x > 20 ? 4 : 3]); img.px(x, 34, IR[1]); }
  for (const x of cols) for (const [dx, dy] of [[-2, -1], [-1, -2], [2, -1], [1, -2], [-2, 0], [2, 0]]) img.px(x + dx, 34 + dy, IR[dx > 0 ? 4 : 2]);
  // the heads, blades UP, and a royal-blue pennon tied under each
  for (const x of cols) { HALB.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch === '.') continue; const c = ch === 's' ? IR[3] : ch === 'S' ? IR[5] : ch === 'a' ? IR[j < 6 ? 4 : 3] : ch === 'w' ? IR[5] : ch === 'b' ? IR[2] : IR[3]; img.px(x - 4 + i, 2 + j, c); } });
    for (let j = 0; j < 9; j++) for (let i = 0; i < 6 - Math.floor(j * 0.6); i++) img.px(x - 1 - i, 17 + j, idx(ROY, 3 + (i === 0 ? 1 : 0) - (j > 6 ? 1 : 0) + ((i + j) % 4 === 0 ? -1 : 0)));
    img.px(x - 1, 16, RB[3]); img.px(x - 2, 16, RB[2]); }
  // the block: a drilled stone with a lit arris, its socket mouths
  block(img, 3, foot, 28, 10, PL, 3, { seed: 4 });
  for (const x of cols) { img.px(x - 1, foot, DP[0]); img.px(x + 1, foot, PL[3]); }
  glyph(img, 15, foot + 2, 4, 0, { rows: [0, 2, 3, 4, 5, 6] });
  streaks(img, 4, 29, foot + 1, 5, 0.4, 3, PL);
});

// ---------------------------------------------------------------- 27 censer on a crook stand
const censerStand = () => mk(34, 78, (img) => {
  // the tripod foot, the upright, the crook over to the east ending in a hook
  limb(img, 9, 70, 2, 77, 2, 2, IR, 3); limb(img, 9, 70, 16, 77, 2, 2, IR, 3); strap(img, 8, 71, 2, 7, IR, 2);
  strap(img, 8, 10, 2, 62, IR, 3);
  for (const y of [40, 60]) { img.px(7, y, IR[2]); img.px(8, y, IR[4]); img.px(9, y, IR[4]); img.px(10, y, IR[3]); }
  for (let k = 0; k <= 14; k++) { const a = Math.PI + k * Math.PI / 14, x = 15 + Math.cos(a) * 6, y = 10 + Math.sin(a) * 6; img.px(Math.round(x), Math.round(y), IR[k > 7 ? 4 : 3]); img.px(Math.round(x), Math.round(y) + 1, IR[2]); }
  for (let j = 0; j < 4; j++) img.px(21, 10 + j, IR[3]); img.px(20, 14, IR[3]); img.px(19, 13, IR[2]);
  // three chains down to the censer, converging on the hook
  for (const x1 of [15, 21, 27]) { const n = 16; for (let k = 0; k <= n; k++) { const x = Math.round(lerp(20.5, x1, k / n)), y = Math.round(lerp(15, 30, k / n)); img.px(x, y, IR[k % 2 ? 2 : 4]); } }
  // the censer: a pierced domed lid over a bowl on a short foot, dull brass; its foot at 44 over the floor
  turned(img, 21, [[27, 1], [28, 2], [29, 4], [31, 5.5], [33, 6]], BZ, 3);
  for (const [x, y] of [[18, 31], [21, 30], [24, 31], [19, 33], [23, 33]]) { img.px(x, y, DP[1]); }
  turned(img, 21, [[34, 6.5], [35, 6], [37, 5], [39, 3.5], [40, 2], [41, 2], [42, 3.5]], BZ, 2);
  for (let x = 14; x < 29; x++) if (img.a(x, 34)) img.px(x, 34, BZ[x > 21 ? 4 : 2]);
  // the thread of its smoke: thin, wavering, thinning to a haze (mist only)
  for (let j = 0; j < 18; j++) { const y = 28 - j, x = Math.round(21 + Math.sin(j * 0.45) * 1.6 + j * 0.08); if (y < 16 && bay(x, y) > (16 - y) / 12) continue; if (!img.a(x, y)) img.px(x, y, j < 6 ? MS[2] : MS[1]); }
});

// ---------------------------------------------------------------- 28 sigil signpost
const sigilPost = () => mk(48, 110, (img) => {
  const cx = 23;
  // plinth and the square stone post, a slate cap with a brass knop
  block(img, 16, 102, 15, 8, PL, 2, { seed: 3 }); block(img, 18, 98, 11, 4, PL, 3, { hi: 1, bevel: false });
  block(img, 20, 10, 7, 88, PL, 3, { hi: 0, bevel: false });
  const cap = new Shape(48, 110); cap.poly([[18.5, 10.5], [cx + 0.5, 4.5], [28.5, 10.5]], 1); render(img, cap, { 1: { R: SLT, b: 3, mode: 'flat', tone: (x) => (x > cx ? 1 : 0) } });
  img.px(cx, 3, BZ[4]); img.px(cx + 1, 3, BZ[5]); img.px(cx, 2, BZ[3]);
  for (let y = 12; y < 98; y += 14) for (let x = 20; x < 27; x++) img.px(x, y, PL[2]);                  // the drum joints
  glyph(img, 21, 60, 7, 1, { cols: [0, 1, 2, 3, 4] }); glyph(img, 21, 74, 2, 1, { cols: [0, 1, 2, 3, 4] });
  streaks(img, 21, 26, 12, 30, 0.5, 6, PL);
  // two iron arms on collars, each carrying a glyph board hung on rings (their lowest edges 88 and 94 over the floor)
  const arm = (y, dir, len) => { for (let x = 20; x < 27; x++) { img.px(x, y - 1, IR[3]); img.px(x, y, IR[x > 24 ? 4 : 2]); } const x0 = dir > 0 ? 27 : 19; for (let k = 0; k < len; k++) { img.px(x0 + dir * k, y, IR[3]); img.px(x0 + dir * k, y + 1, IR[1]); }
    for (let k = 1; k < 6; k++) img.px(x0 + dir * k, y + 1 + k, IR[2]); };
  const board = (x, y, w, dir, g) => { // a finger-board: square at the post end, pointed at the far end
    const sh = new Shape(48, 110); const tip = dir > 0 ? x + w : x; sh.poly(dir > 0 ? [[x, y], [x + w - 4, y], [x + w, y + 4], [x + w - 4, y + 8], [x, y + 8]] : [[x + w, y], [x + 4, y], [x, y + 4], [x + 4, y + 8], [x + w, y + 8]], 1);
    render(img, sh, { 1: { R: SLT, b: 2, mode: 'box', hi: 2 } }); void tip;
    for (let i = 1; i < w - 1; i += 5) { const X = dir > 0 ? x + 1 + i : x + w - 2 - i; if (img.a(X, y + 4)) img.px(X, y + 4, GV[2]); if (img.a(X + 1, y + 4)) img.px(X + 1, y + 4, GV[2]); if (img.a(X, y + 3)) img.px(X, y + 3, SLT[1]); }
    glyph(img, dir > 0 ? x + 2 : x + w - 7, y + 1, g, 1, { rows: [0, 1, 3, 5, 6], lip: false }); };
  arm(14, 1, 18); board(29, 16, 17, 1, 0);
  arm(9 + 0, -1, 0);
  arm(20, -1, 17); board(1, 22, 17, -1, 3);
  for (const [x, y] of [[30, 15], [43, 15], [4, 21], [16, 21]]) { img.px(x, y, IR[4]); }
  // a tiny ward-bell under the east arm's end
  turned(img, 44, [[16, 0.5], [17, 1.5], [19, 2], [20, 2.5]], BZ, 3); void 0;
});

// ---------------------------------------------------------------- 29 the Rise's royal-blue standard
const blueStandard = () => mk(36, 110, (im) => { const img = shifted(im, 1);
  const px = 17;
  // the pole in its weighted base: a stone drum with an iron hoop, wedges round the pole's foot
  limb(img, px, 100, px, 6, 2.6, 2.2, YEW, 3);
  for (let j = 0; j < 8; j++) for (let i = 0; i < 18; i++) img.px(8 + i, 100 + j, idx(PL, 3 + cylTone((i + 0.5) / 18) + (j === 0 ? 2 : j === 1 ? 1 : 0) - (j === 7 ? 1 : 0)));
  for (let i = 0; i < 18; i++) { img.px(8 + i, 104, idx(IR, 3 + cylTone((i + 0.5) / 18))); img.px(8 + i, 105, IR[1]); }
  for (const [x, s] of [[px - 2, -1], [px + 2, 1]]) for (let j = 0; j < 3; j++) img.px(x + s * (j === 2 ? 1 : 0), 97 + j, OAK[s > 0 ? 4 : 2]);
  // the finial: an iron ward-ring on a spike; the crossbar and its cords
  for (let a = 0; a < Math.PI * 2; a += 0.25) { const x = px + 0.5 + Math.cos(a) * 2.6, y = 3.5 + Math.sin(a) * 2.6; img.px(Math.floor(x), Math.floor(y), IR[Math.cos(a) * 0.6 - Math.sin(a) * 0.8 > 0 ? 5 : 3]); }
  limb(img, 4, 11.5, 31, 11.5, 2, 2, YEW, 3);
  for (const x of [4, 30]) { img.px(x, 11, BZ[3]); img.px(x + 1, 11, BZ[4]); }
  // the standard: royal-blue cloth falling from the bar, swallowtailed, a slate-grey ward-key worked on it, a darker lining showing at the cut
  hangCloth(img, 5, 29, 13, 46, ROY, 2, { fold: 7, seed: 4, swallow: 10, slant: 3 });
  for (let x = 5; x < 30; x++) { img.px(x, 13, GL[3]); img.px(x, 14, GL[2]); }                    // the sleeve over the bar
  const key = ['..xxx..', '.x...x.', '.x...x.', '..xxx..', '...x...', '...x...', '...x...', '...xxx.', '...x...', '...xx..', '...x...'];
  key.forEach((row, j) => { for (let i = 0; i < 7; i++) if (row[i] === 'x') img.px(14 + i, 22 + j, i > 3 ? SLT[5] : SLT[4]); });
  for (let x = 6; x < 29; x++) { let y = 14; while (img.a(x, y + 1) && y < 70) y++; img.px(x, y, GL[1]); }
});

// ---------------------------------------------------------------- 30 ward-setter's plumb tripod
const plumbTripod = () => mk(40, 62, (img) => {
  const hx = 19, hy = 6;
  // three oak legs from the brass head, iron-shod feet (the third leg seen between the two)
  limb(img, hx - 1, hy + 2, 4, 59, 2.6, 2, OAK, 3); limb(img, hx + 1, hy + 2, 35, 59, 2.6, 2, OAK, 3); limb(img, hx, hy + 2, 21, 57, 2.4, 1.8, OAK, 1);
  for (const [x, y] of [[3, 59], [34, 59], [20, 57]]) { img.px(x, y, IR[3]); img.px(x + 1, y, IR[4]); img.px(x, y + 1, IR[2]); img.px(x + 1, y + 1, IR[3]); }
  // the head: a brass plate with a clamp screw and its hook
  block(img, hx - 5, hy, 11, 3, BZ, 3, { hi: 1, bevel: false });
  for (const [dx, dy, t] of [[0, -2, 4], [1, -2, 5], [0, -1, 3], [1, -1, 4]]) img.px(hx + dx, hy + dy, BZ[t]);
  img.px(hx, hy + 3, IR[3]); img.px(hx, hy + 4, IR[4]);
  // the cord, and on it the crystal bob: a double point, hung clear of the setting-out stone
  for (let y = hy + 5; y < 42; y++) img.px(hx, y, y % 3 === 0 ? RB[2] : RB[3]);
  for (let j = 0; j < 10; j++) { const hw = j < 4 ? j * 0.9 + 0.6 : (10 - j) * 0.55; for (let i = Math.round(-hw); i <= Math.round(hw); i++) { const u = (i + hw) / (2 * hw + 0.01); img.px(hx + i, 42 + j, idx(CRV, 3 + (u < 0.3 ? -1 : u > 0.62 ? 1 : 0) + (j < 3 ? 1 : 0))); } }
  img.px(hx, 41, BZ[3]); img.px(hx + 1, 46, GV[5]);
  // the setting-out stone under it: a low disc of ward-stone with a cut cross
  block(img, hx - 7, 58, 15, 3, PL, 3, { hi: 1, bevel: false }); for (let x = hx - 5; x <= hx + 5; x++) if (x !== hx) img.px(x, 59, GV[2]); img.px(hx, 58, GV[3]); img.px(hx, 59, GV[3]);
});

// ---------------------------------------------------------------- 31 mosaic offcut stack
// the mosaic-cutter's stock: three slabs of the three stones (pale ward-stone, violet-black, black) stacked on chocks, a few cut rhombs
// lying by them, and the sample panel of the tumbling-block floor stood on its edge against the stack (true rhombille: every block
// a pale top, a violet east face, a black west face, nothing between them)
const tumbling = (img, x0, y0, w, h, ox = 0, oy = 0) => {
  const A = 6, S = 6, PW = 2 * A, PH = 2 * (3 + S);          // a block 12 wide; rows every 9, every other row stepped half a block
  const inQ = (px, py, q) => { let s0 = 0; for (let i = 0; i < 4; i++) { const [ax, ay] = q[i], [bx, by] = q[(i + 1) % 4], c = (bx - ax) * (py - ay) - (by - ay) * (px - ax); if (c === 0) continue; if (s0 === 0) s0 = Math.sign(c); else if (Math.sign(c) !== s0) return false; } return true; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const px = x + 0.5 + ox, py = y + 0.5 + oy; let face = -1;
    for (let r = Math.floor(py / (PH / 2)) - 2; r <= Math.floor(py / (PH / 2)) + 1 && face < 0; r++) for (let c = Math.floor(px / PW) - 1; c <= Math.floor(px / PW) + 1 && face < 0; c++) {
      const hx = c * PW + (r & 1 ? A : 0), hy = r * (PH / 2);
      const q = A / 2, top = [[hx + A, hy], [hx + 2 * A, hy + q], [hx + A, hy + 2 * q], [hx, hy + q]], west = [[hx, hy + q], [hx + A, hy + 2 * q], [hx + A, hy + 2 * q + S], [hx, hy + q + S]], east = [[hx + A, hy + 2 * q], [hx + 2 * A, hy + q], [hx + 2 * A, hy + q + S], [hx + A, hy + 2 * q + S]];
      if (inQ(px, py, top)) face = 0; else if (inQ(px, py, east)) face = 1; else if (inQ(px, py, west)) face = 2; }
    img.px(x0 + x, y0 + y, face === 0 ? PL[5] : face === 1 ? VB[4] : face === 2 ? DP[1] : PL[3]); } };
const tesseraTray = () => mk(48, 30, (img) => {
  // the stock, west: three sawn slabs of the three stones on two chocks, each a little longer or shorter than the next
  for (const x of [4, 20]) block(img, x, 26, 4, 3, OAK, 2, { hi: 1, bevel: false });
  block(img, 2, 22, 27, 4, IR, 1, { hi: 1, bevel: false });                       // black
  block(img, 4, 18, 24, 4, VB, 3, { hi: 1, bevel: false });                       // violet-black
  block(img, 3, 14, 25, 4, PL, 3, { hi: 2, bevel: false, seed: 4 });             // pale ward-stone
  for (const [x, y] of [[9, 21], [10, 21], [19, 25], [20, 25], [14, 17], [15, 17]]) img.px(x, y, DP[1]);    // saw-marks at the slabs' ends
  // cut rhombs lying at the foot, flat: three, one of each stone
  for (const [x, R, b] of [[5, PL, 4], [11, VB, 3], [30, IR, 2]]) { for (let i = 0; i < 6; i++) img.px(x + i, 29, idx(R, b - (i === 0 ? 1 : 0))); for (let i = 1; i < 5; i++) img.px(x + i + 1, 28, idx(R, b + 1)); }
  // the sample panel, stood on its edge on the floor against the stack's east end, framed in oak
  block(img, 20, 1, 27, 28, OAK, 3, { hi: 1, bevel: false });
  tumbling(img, 22, 3, 23, 24, 2, 1);
  for (let y = 3; y < 27; y++) img.px(45, y, OAK[4]);
});

// ---------------------------------------------------------------- 32 slater's stack
// lozenge-cut slates stacked flat on an oak pallet (thin laminations, the ends uneven), one stood against it face-out to show the cut;
// the slater's hammer on top and his ripper leant by it
const slateRack = () => mk(46, 32, (img) => {
  timber(img, 4, 28, 34, 4, OAK, 3, { seed: 4 });
  for (const x of [6, 19, 32]) block(img, x, 26, 4, 2, OAK, 2, { hi: 1, bevel: false });
  // the stack in bundles: slates of a size laid in courses, each course's ends ragged where the slates lie unevenly, a dark bed line
  // under each course; two bundles tied with cord round them; its top course lit by the moon
  let y = 25;
  for (let k = 0; k < 6; k++) { const th = k === 2 || k === 4 ? 3 : 2, a = Math.round((H(k, 1, 7) - 0.5) * 7), b = Math.round((H(k, 2, 7) - 0.5) * 7);
    for (let r = 0; r < th; r++, y--) for (let x = 5 + a; x < 36 + b; x++) { const jag = H(x >> 1, k, 9); let c = r === 0 ? SLT[1] : r === th - 1 ? SLT[3] : SLT[2];
      if ((x < 7 + a || x > 33 + b) && jag > 0.55 && r < th - 1) continue;
      if (x >= 34 + b && r > 0) c = SLT[4]; if (k === 5 && r === th - 1) c = x > 26 + b ? SLT[5] : SLT[4]; if (x === 5 + a && r > 0) c = SLT[2]; img.px(x, y, c); } }
  // the cord ties, over the top and down both faces
  for (const x of [13, 27]) for (let yy = y + 1; yy < 26; yy++) if (img.a(x, yy)) { img.px(x, yy, (yy + x) % 3 === 0 ? RB[1] : RB[2]); }
  // one lozenge slate stood face-out against the west end: a long diamond with its nail hole
  const lz = new Shape(46, 32); lz.poly([[6, 9], [11, 19], [6.5, 31], [1, 20]], 1); render(img, lz, { 1: { R: SLT, b: 3, mode: 'box', hi: 1 } });
  for (let y = 11; y < 29; y++) { const xs = []; for (let x = 0; x < 13; x++) if (lz.get ? lz.get(x, y) === 1 : false) xs.push(x); if (xs.length > 2) img.px(xs[xs.length - 1], y, SLT[5]); }
  img.px(6, 14, DP[0]); img.px(6, 15, SLT[1]);
  // the hammer lying on the stack (claw west, pick east, the haft toward us) and the ripper leant on the east end
  for (let i = 0; i < 9; i++) img.px(17 + i, 10, IR[i > 5 ? 4 : 3]); img.px(17, 9, IR[3]); img.px(16, 9, IR[2]); img.px(25, 11, IR[3]);
  limb(img, 21, 11, 21.5, 11, 2, 2, ASH, 3); limb(img, 21, 11, 30, 10.5, 2, 2, ASH, 3);
  limb(img, 38, 31, 43, 10, 2, 2, IR, 3); for (const [x, y] of [[42, 9], [43, 9], [44, 8], [44, 10]]) img.px(x, y, IR[4]);
});

// ---------------------------------------------------------------- 33 ward-seal press
const sealPress = () => mk(46, 50, (im) => { const img = shifted(im, 2);
  const cx = 22;
  // the stone base block, the iron bed plate, a brass ward-plate on it under the platen
  block(img, 8, 38, 28, 10, PL, 3, { seed: 3 });
  block(img, 10, 35, 24, 3, IR, 3, { hi: 1, bevel: false });
  for (let x = cx - 4; x < cx + 5; x++) img.px(x, 34, BZ[x > cx ? 5 : 4]);
  // the frame: an iron arch (two cheeks and a crown), riveted to the bed
  for (const x of [12, 29]) strap(img, x, 14, 4, 21, IR, 3);
  const cr = new Shape(46, 48); cr.poly([[11, 17], [12, 13], [16, 10], [28, 10], [32, 13], [33, 17], [29, 17], [28, 14], [16, 14], [16, 17]], 1); render(img, cr, { 1: { R: IR, b: 3, mode: 'box', hi: 2 } });
  for (const [x, y] of [[13, 33], [31, 33], [13, 19], [31, 19]]) { img.px(x, y, IR[5]); img.px(x, y + 1, IR[1]); }
  // the screw through the crown, its thread in diagonal ticks; the platen at its foot
  for (let y = 4; y < 29; y++) { img.px(cx - 1, y, IR[2]); img.px(cx, y, IR[3]); img.px(cx + 1, y, IR[4]); if (y > 14 && y % 2 === 0) { img.px(cx - 1, y, IR[1]); img.px(cx, y, IR[2]); img.px(cx + 1, y + 1, IR[2]); } }
  block(img, cx - 4, 29, 9, 3, IR, 3, { hi: 1, bevel: false });
  // the fly-bar across the screw's head with a ball at each end
  for (let x = 3; x < 42; x++) { img.px(x, 4, IR[x > cx ? 4 : 3]); img.px(x, 5, IR[1]); }
  for (const bx of [4, 40]) { const b = new Shape(46, 48); b.ell(bx, 4.5, 3.4, 3.4, 1); render(img, b, { 1: { R: IR, b: 3, mode: 'ball' } }); }
  for (const [dx, dy] of [[-2, -1], [-1, -1], [0, -1], [1, -1], [2, -1], [-2, 0], [2, 0]]) img.px(cx + dx, 3 + dy, IR[dx > 0 ? 4 : 3]);
  glyph(img, 19, 40, 0, 0, { rows: [0, 1, 2, 3, 4, 5] });
  streaks(img, 9, 34, 39, 5, 0.4, 2, PL);
});

export const ITEMS = [
  item('sf_staff_tub', 'staves in a stand', staffTub),
  item('sf_halberd_rest', 'guard halberds at rest', halberdRest),
  item('sf_censer_stand', 'censer on a crook stand', censerStand),
  item('sf_sigil_post', 'sigil signpost', sigilPost),
  item('sf_blue_standard', "the Rise's royal-blue standard", blueStandard),
  item('sf_plumb_tripod', "ward-setter's plumb tripod", plumbTripod),
  item('sf_tessera_tray', 'mosaic offcut stack', tesseraTray),
  item('sf_slate_rack', "slater's stack", slateRack),
  item('sf_seal_press', 'ward-seal press', sealPress),
];
