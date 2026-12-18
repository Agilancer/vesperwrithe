// The Gallery of Mirrors scenery: FRONT-layer pieces (sx_, layer 'front', standing on the walking line and drawn over him: at most 40 tall;
// nothing sharp pointing up, nothing bright or coin-like, nothing red). Kit: _scenery_kit2.mjs.
//  sx_tassel         Fallen curtain tassel       46x11  a mirror curtain's tie-back fallen: a tassel on its side, its head wound in silver thread, its black
//                                                        silk fringe splayed east over the floor, strands of uneven length; its laid cord trailing west to its loop
//  sx_drop_tangle    Fallen drops                39x11   a string of crystal buttons on its silver wire coiled on the floor with its pear drop, and a silver
//                                                        drip pan lying tipped; all dull
//  sx_crape_fold     Fallen crape                42x13  a length of black crape slid to the floor in a low heap, folds running down it, its hem flat out
//                                                        to the west, a silver pin still in it
//  sx_salver         Dropped salver and goblet   45x13  a silver salver on its three feet seen from low down (far rim lit, a dull tarnished dish with a
//                                                        cold band of the room), its goblet rolled off and lying on its side to the east, mouth west
//  sx_frame_corner   Frame corner                30x23  the mitred corner of a carved silver frame, broken off both rails: it rests on its foot rail, a
//                                                        wedge of mirror still in its rebate, the breaks showing the wood and the white gesso
//  sx_lath_fall      Fallen ceiling              47x10  a fall from the collapsed ceiling: plaster lumps (painted face, white breaks, the lath ridges on
//                                                        their backs), broken laths lying low across them, dust
//  sx_fallen_crest   Fallen crest of a pier glass 31x16 the carved silver crest of a pier glass broken off at its foot and fallen upright: a scallop
//                                                        shell's ribs fanning up, a C-scroll each side curling to a volute, the break showing gesso and wood
import * as LK from './_large_kit.mjs';
import { Img, mk, front, over, block, screw, ring, link, cord, path, solid, ball, lathe, moulding, profile, mirror,
  foldTone, crimp, segD, circD, ellD, boxD, vn, step, stepAt, shade, drop, button, H, idx, cl, frac, lerp, clamp, LX, LY,
  OL, SV, LQ, MG, CY, CR, FX, VL, ST, MB, I, WD, BK, DP, MS, LM, CRM, RB, RG, DT, HM } from './_scenery_kit2.mjs';

// a flat polygon piece: filled with fn(x, y) -> colour; its top edge (the pixels with no fill above) lit with top(x)
function piece(img, pts, fn, top) { const m = new Img(img.w, img.h); m.poly(pts, 0xff000000);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!m.a(x, y)) continue; img.px(x, y, !m.a(x, y - 1) && top ? top(x, y) : fn(x, y)); } return m; }

// ------------------------------------------------------------ sx_tassel
// the tie-back of a mirror's curtain, fallen: a heavy tassel lying on its side, its turned head wound in silver thread (a neck, a ball, a
// collar), its skirt of black silk fringe splayed out east over the floor, the strands each their own length; its laid cord trails west in a
// loose curve to the loop that went over the hook
const tassel = () => mk(46, 12, (img) => { const fy = 10;
  // the cord: a laid rope of violet-black and silver, its loop at the west end
  cord(img, [[16, fy - 4], [12, fy - 2], [8, fy - 1], [5, fy - 2]], { w: 2, R: [CR[0], VL[0], VL[1], VL[2]], b: 1, lay: 3 });
  for (const [x, y, t] of [[4, fy - 3], [3, fy - 4], [2, fy - 4], [1, fy - 3], [1, fy - 2], [2, fy - 1], [3, fy - 1], [4, fy - 1]].map(([x, y], i) => [x, y, i < 3 ? 1 : 0])) img.px(x, y, VL[t]);
  // the head on its side: the neck, a bead, the bell of the head widening to its rim, all wound in silver thread (fine diagonal lay, lit above)
  const hy = fy - 4;
  for (const [x0, r] of [[16, 1.0], [17, 1.6], [18, 1.4], [19, 1.9], [20, 2.4], [21, 2.8], [22, 3.1], [23, 3.4], [24, 3.6], [25, 3.6], [26, 3.0]]) {
    for (let y = Math.round(hy - r); y <= Math.round(hy + r) - 1; y++) { const v = (y + 0.5 - (hy - r)) / (2 * r); let t = v < 0.25 ? 5 : v < 0.5 ? 4 : v > 0.8 ? 1 : 3; if ((x0 + y) % 3 === 0 && t > 1) t -= 1; if (y + 1 > fy) continue; img.px(x0, y, SV[t]); } }
  // the skirt: strands of black silk fanning from the collar out over the floor, each its own length and its own droop, lit on the top strands;
  // the strands a tone apart where they part, a few strays out beyond the rest
  const L = [11, 15, 13, 17, 16, 19, 14, 18, 16, 12], T = [4, 3, 4, 2, 3, 2, 1, 2, 1, 0];
  for (let k = 0; k < L.length; k++) { const y0 = hy - 3.4 + k * 0.78, y1 = fy - 1 - Math.max(0, 4 - k) * 1.5 + (k > 6 ? 1 : 0); for (let i = 0; i <= L[k]; i++) { const u = i / L[k], x = 27 + i, y = Math.round(y0 + (y1 - y0) * Math.sin(Math.min(1, u * 1.4) * Math.PI / 2));
      if (y > fy) continue; img.px(x, y, CR[i >= L[k] - 1 ? Math.max(0, T[k] - 1) : T[k]]); } }
  for (const [x, y, t] of [[44, fy - 2, 2], [45, fy - 1, 1], [42, fy - 4, 3], [43, fy - 4, 2]]) img.px(x, y, CR[t]);
  for (let y = hy - 3; y <= hy + 3; y++) img.px(27, y, SV[y < hy ? 3 : 1]);
  return []; });

// ------------------------------------------------------------ sx_drop_tangle
const dropTangle = () => mk(40, 11, (img) => { const fy = 9;
  // the wire lying in a loose loop on the floor, the buttons strung along it
  const P = path([[2, fy - 1], [8, fy - 2], [14, fy - 1], [19, fy - 4], [16, fy - 7], [12, fy - 5], [15, fy - 1], [22, fy - 1], [26, fy]], 0.3);
  for (const [x, y] of P) img.px(Math.round(x), Math.round(y), SV[3]);
  let next = 2, k = 0; for (const [x, y, s] of P) { if (s < next) continue; button(img, Math.round(x), Math.round(y) - 1, 2); next = s + 5 + (k % 2); k++; }
  // the pear drop lying on its side at the wire's end, its broad end to the east
  for (const [x, y, t] of [[27, fy - 1, 3], [28, fy - 2, 3], [29, fy - 2, 4], [30, fy - 3, 4], [31, fy - 3, 5], [32, fy - 2, 4], [28, fy - 1, 2], [29, fy - 1, 3], [30, fy - 2, 3], [31, fy - 2, 3], [32, fy - 1, 2], [30, fy - 1, 2], [31, fy - 1, 2], [29, fy, 1], [30, fy, 1], [31, fy, 1]]) img.px(x, y, CY[t]);
  // the drip pan lying tipped on its rim: a shallow silver dish seen from the side, its rim lit, the cup stub on its face
  for (let i = 0; i < 8; i++) { const x = 32 + i, y = fy - 1 - Math.round(i * 0.45); img.px(x, y, SV[i > 4 ? 5 : 4]); img.px(x, y + 1, SV[2]); if (i > 0 && i < 7) img.px(x, y + 2, SV[1]); }
  img.px(35, fy - 4, SV[3]); img.px(36, fy - 4, SV[4]); img.px(36, fy - 5, SV[3]);
  return []; });

// ------------------------------------------------------------ sx_crape_fold
const crapeFold = () => mk(42, 15, (img) => { const fy = 13;
  const top = (x) => x < 6 ? fy - 1 : x < 14 ? fy - 1 - (x - 6) * 0.35 : x < 30 ? fy - 4 - Math.sin((x - 14) / 16 * Math.PI) * 6 : fy - 4 - (x - 30) * 0.5 + (x > 36 ? (x - 36) * 1.2 : 0);
  for (let x = 1; x < 41; x++) { const t0 = Math.round(top(x)); for (let y = t0; y <= fy; y++) { const ph = (x + (fy - y) * 1.3) / 5.2 + vn(x / 6, y / 4, 3) * 0.6; let t = 2 + foldTone(ph, 1); if (y === t0) t = Math.max(t, x > 20 ? 3 : 2) + (x > 22 && x < 30 ? 1 : 0); if (y === fy) t = 1; if (x < 6) t = y === t0 ? 3 : 1; img.px(x, y, idx(CR, t)); } }
  crimp(img, (x, y) => img.a(x, y) > 0, 1, 2, 40, fy, CR, 7);
  // the hem's turned edge along the flat tail, the pin
  for (let x = 1; x < 9; x++) img.px(x, fy - 1, CR[x % 3 === 0 ? 2 : 3]);
  for (let k = 0; k < 4; k++) img.px(25 + k, fy - 9 + Math.round(k * 0.5), SV[k === 0 ? 5 : 3]);
  return []; });

// ------------------------------------------------------------ sx_salver
// a silver salver dropped where the last viewing ended, and the goblet that was on it: the tray lies flat on its three feet, seen from low
// down (its far rim a lit line, the dish a dull tarnished oval showing a cold band of the room, its near rim and side band in front); the
// goblet has rolled off and lies on its side to the east, mouth to the west, its bowl and foot both on the floor and its stem held clear
const salver = () => mk(46, 16, (img) => { const fy = 14, cx = 15, cy = fy - 5, rx = 13.5, ry = 4.6;
  const inE = (x, y, r1, r2) => ((x + 0.5 - cx) / r1) ** 2 + ((y + 0.5 - cy) / r2) ** 2 <= 1;
  // the side band under the near rim and the feet
  for (let x = cx - 13; x <= cx + 12; x++) { const u = (x + 0.5 - cx) / rx, yb = Math.round(cy + ry * Math.sqrt(Math.max(0, 1 - u * u))); img.px(x, yb + 1, SV[u > 0.4 ? 3 : 2]); img.px(x, yb + 2, SV[1]); }
  for (const fx of [cx - 10, cx - 1, cx + 9]) { img.px(fx, fy, SV[2]); img.px(fx + 1, fy, SV[fx > cx ? 4 : 3]); }
  // the dish and its rims
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!inE(x, y, rx, ry)) continue; const inner = inE(x, y, rx - 1.6, ry - 0.9), u = (x + 0.5 - cx) / rx;
    if (!inner) { const far = y + 0.5 < cy; img.px(x, y, SV[far ? (u > 0.3 ? 5 : u > -0.4 ? 4 : 3) : (u > 0.2 ? 5 : 4)]); continue; }
    const v = (y + 0.5 - (cy - ry)) / (2 * ry); img.px(x, y, v < 0.32 ? SV[1] : v < 0.6 ? (u > 0.25 ? MG[2] : SV[1]) : SV[u > 0.3 ? 3 : 2]); }
  // the dish's dull reflection: the window caught small at its upper right, tarnish clouding its west side
  for (const [x, y, t] of [[cx + 5, cy - 2, 5], [cx + 6, cy - 2, 4], [cx + 5, cy - 1, 4]]) img.px(x, y, MG[t]);
  for (const [x, y] of [[cx - 7, cy], [cx - 6, cy], [cx - 6, cy + 1], [cx - 3, cy + 2]]) img.px(x, y, FX[0]);
  // the goblet lying on its side: the mouth (a dark oval edge-on, its upper lip lit), the bowl narrowing to the knop, the stem, the round foot
  const gy = fy - 3.5, mx = 33;
  for (let i = 0; i <= 7; i++) { const x = mx + i, r = 3.5 - i * 0.36; for (let y = Math.round(gy - r); y <= Math.round(gy + r) - 1; y++) { const v = (y + 0.5 - (gy - r)) / (2 * r); img.px(x, y, SV[v < 0.25 ? 5 : v < 0.5 ? 4 : v > 0.8 ? 1 : 2]); } }
  for (let y = Math.round(gy - 3.5); y < Math.round(gy + 3.5); y++) { img.px(mx, y, y < gy - 2 ? SV[6] : SV[0]); img.px(mx - 1, y, y < gy - 1 ? SV[4] : SV[2]); }
  img.px(mx, Math.round(gy + 3.5) - 1, SV[2]);
  for (let x = mx + 8; x <= mx + 10; x++) { img.px(x, Math.round(gy) - 1, SV[x === mx + 8 ? 5 : 4]); img.px(x, Math.round(gy), SV[2]); }
  for (let y = Math.round(gy - 3.5); y < Math.round(gy + 3.5); y++) { img.px(mx + 11, y, SV[y < gy - 1 ? 5 : 3]); img.px(mx + 12, y, SV[y < gy ? 3 : 1]); }
  return []; });

// ------------------------------------------------------------ sx_frame_corner
// (round 1: redrawn by the LARGE builder; the glass wedge in the corner made a set square of it) the mitred corner of a silver frame broken off
// both rails: its foot rail lying along the floor, the stub of its side rail standing from the west end, the mitre a dark line across the
// corner; the moulding's lit torus, its tarnished hollow, its lit sight edge; both ends splintered to the raw wood and its gesso
const frameCorner = () => LK.mk(32, 24, (img) => { const { SV, BL, E, idx, H } = LK, fy = 22, x0 = 2, T = 6, top = 9, end = 28;
  const prof = [[2, 'o'], [4, 'l'], [5, 'l'], [2, 'h'], [3, 'f'], [6, 's']];
  for (let y = top; y <= fy; y++) for (let x = x0; x <= end + 2; x++) { const dF = fy - y, dS = x - x0, inF = dF < T, inS = dS < T;
    if (!inF && !inS) continue; const brokeS = y < top + 1 + Math.round(H(x, 1, 3) * 2), brokeF = x > end - Math.round(H(y, 2, 3) * 2.5) + (y === fy - 2 ? 2 : 0);
    if (inS && !inF && brokeS) continue; if (inF && !inS && brokeF) continue;
    const side = inS && (!inF || dS < dF) ? 'L' : 'B', d = side === 'L' ? dS : dF, [b, kind] = prof[d];
    let t = b; if (kind === 's') t += side === 'L' ? 0 : 1; if (kind === 'o') t -= 1; if (kind === 'h' && H(side === 'L' ? y >> 2 : x >> 2, d, 7) > 0.6) t -= 1;
    if (dS === dF && dS < T) t = 1;                                                                                                   // the mitre
    img.px(x, y, idx(SV, t)); }
  // the splintered ends: the gesso a pale skin over the raw wood, splinters standing out of the break
  const ends = []; for (let x = x0; x < x0 + T; x++) for (let y = top; y < fy; y++) if (img.a(x, y)) { ends.push([x, y]); break; }
  for (const [x, y] of ends) { img.px(x, y, (x & 1) ? E.wood[3] : E.marble[5]); img.px(x, y + 1, E.wood[2]); }
  img.px(x0 + 1, top - 1, E.wood[3]); img.px(x0 + 4, top, E.wood[4]);
  for (let y = fy - T + 1; y <= fy; y++) { let x = end + 3; while (x > end - 4 && !img.a(x, y)) x--; img.px(x, y, (y & 1) ? E.marble[5] : E.wood[3]); img.px(x - 1, y, E.wood[2]); }
  img.px(end + 3, fy - 2, E.wood[3]); img.px(end + 4, fy - 2, E.wood[2]);
  for (const [x, y] of [[x0 + 4, fy - 11], [x0 + 3, fy - 10], [x0 + 15, fy - 3], [x0 + 16, fy - 3]]) img.px(x, y, BL[1]);         // rubbed to the bole
  return []; });

// ------------------------------------------------------------ sx_lath_fall
const lathFall = () => mk(48, 15, (img) => { const fy = 13;
  // broken laths first, lying low and crossing (none pointing up more than a few degrees)
  for (const [xa, ya, xb, yb] of [[2, fy - 1, 24, fy - 3], [10, fy - 6, 40, fy - 2], [26, fy, 46, fy - 1]]) { const n = Math.ceil(Math.abs(xb - xa)); for (let i = 0; i <= n; i++) { const x = Math.round(lerp(xa, xb, i / n)), y = Math.round(lerp(ya, yb, i / n)); img.px(x, y, RB[(i >> 2) % 3 === 0 ? 2 : 3]); img.px(x, y + 1, RB[1]); } }
  // the plaster lumps: a painted face (the ceiling's grey-blue), white breaks, lath ridges on their backs
  const L = [[[4, fy + 1], [6, fy - 5], [12, fy - 7], [17, fy - 4], [18, fy + 1]], [[[20, fy + 1], [22, fy - 4], [29, fy - 5], [31, fy + 1]]], [[33, fy + 1], [35, fy - 3], [40, fy - 4], [43, fy + 1]]];
  piece(img, L[0], (x, y) => (y > fy - 2 ? MB[2] : (x + y) % 5 === 0 ? LM[0] : MB[3]), (x) => (x < 10 ? MB[4] : LM[1]));
  piece(img, L[1][0], (x, y) => (y === fy - 2 || y === fy - 4 ? LM[0] : y > fy - 1 ? DT[1] : CRM[0]), (x) => LM[1]);
  piece(img, L[2], (x, y) => (y > fy - 1 ? MB[1] : MB[3]), (x) => MB[5]);
  for (let x = 1; x < 47; x++) if (vn(x / 2.5, 3, 8) > 0.5 && !img.a(x, fy)) img.px(x, fy, LM[0]);
  for (const [x, y] of [[19, fy], [32, fy - 1], [32, fy], [44, fy]]) img.px(x, y, LM[1]);
  return []; });

// ------------------------------------------------------------ sx_fallen_crest
// the carved crest of a pier glass, broken off at its foot where it was pinned to the frame and fallen upright on that broken edge: a scallop
// shell of silver leaf with its ribs fanning up, a C-scroll curling out and down on each side (the west one broken short), rocaille at the
// shell's lip; the foot's break shows the pale gesso and the dark wood under the leaf
const fallenCrest = () => mk(34, 18, (img) => { const fy = 16, cx = 17;
  // the scrolls, out of the shell's foot each side, curling down into volutes
  cord(img, [[cx - 4, fy - 2], [cx - 8, fy - 5], [cx - 11, fy - 5], [cx - 12.5, fy - 3], [cx - 11.4, fy - 1.4]], { w: 2, R: SV, b: 4 });
  cord(img, [[cx + 4, fy - 2], [cx + 8, fy - 5.5], [cx + 12, fy - 5.6], [cx + 14, fy - 3.4], [cx + 13.2, fy - 1.2], [cx + 11.6, fy - 1.8], [cx + 12, fy - 3]], { w: 2, R: SV, b: 4 });
  // the shell: a fan of ribs from its hinge at the foot, scalloped where each rib ends, lit on the east ribs
  for (let y = fy - 13; y <= fy - 1; y++) for (let x = cx - 8; x <= cx + 8; x++) { const dx = x + 0.5 - cx, dy = fy - (y + 0.5), r = Math.hypot(dx, dy * 0.92), a = Math.atan2(dy, dx), rib = frac(a * 9 / Math.PI + 0.25);
    if (dy < 0.5 || r > 12.2 + (rib < 0.5 ? 0.8 : -0.2) || r < 1.5) continue; let t = rib < 0.22 ? 2 : rib < 0.55 ? 3 : 4; if (dx > 2 && rib >= 0.55) t = 5; if (r > 11.4 && rib < 0.55 && dx > -3) t = 5; img.px(x, y, SV[t]); }
  ball(img, cx, fy - 1.6, 2.0, SV, 3);
  // the broken foot: the leaf gone along the break, gesso and wood showing in a ragged line on the floor
  for (let x = cx - 6; x <= cx + 6; x++) { img.px(x, fy, (x * 7) % 5 < 2 ? LM[1] : WD[1]); if ((x * 3) % 4 === 0) img.px(x, fy - 1, LM[0]); }
  return []; });

export const ITEMS = [
  front('sx_tassel', 'Fallen curtain tassel', tassel),
  front('sx_drop_tangle', 'Fallen drops', dropTangle),
  front('sx_crape_fold', 'Fallen crape', crapeFold),
  front('sx_salver', 'Dropped salver and goblet', salver),
  front('sx_frame_corner', 'Frame corner', frameCorner),
  front('sx_lath_fall', 'Fallen ceiling', lathFall),
  front('sx_fallen_crest', 'Fallen crest of a pier glass', fallenCrest),
];
