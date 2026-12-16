// Tanners' Steps large B: the dye boiler and the hide-stretching frame (roster in _large_a.mjs).
import { mk, lg, layer, overlay, rubble, kerb, flemish, timber, pole, rope, hide, run, bleed, soak, crust, tint, shift, box, peg, nail, bolt, strap, ring, roll,
  hl, vl, rc, over, H, cl, T, Shape, ST, LS, LM, BN, WD, BK, EA, I, DP, HL, FC, GB, LE, BT, MD, MP, WO, PO, WE, GD, WT, MS, HR, CU, VG, VE, FS, OL } from './_large_kit.mjs';
import { leatherBucket } from './_large_a.mjs';

// brick-on-edge coping: bricks stood on end (3 wide, h tall), lit tops, lime joints
export function edgeCourse(img, x, y, w, h = 5, b = 3) { for (let i = 0; i < w; i++) { const k = Math.floor(i / 4), p = i % 4, t0 = b + (H(k, y, 4) < 0.3 ? -1 : H(k, y, 4) > 0.8 ? 1 : 0);
  for (let j = 0; j < h; j++) img.px(x + i, y + j, p === 3 ? LM[0] : T(HL, t0 + (j === 0 ? 2 : j === 1 ? 1 : j === h - 1 ? -1 : 0) + (p === 2 ? 1 : p === 0 ? -1 : 0))); } }
// a stack of tan-cakes: spent bark pressed into turves and dried, burned under the boilers; rows of square cakes, lit tops
export function tanCakes(img, x, yb, cols, rows, o = {}) { for (let r = 0; r < rows; r++) { const off = r % 2 ? 3 : 0, n = cols - (r % 2 ? 1 : 0) - (r >= rows - 1 && o.ragged ? 1 : 0);
  for (let c = 0; c < n; c++) { const cx = x + off + c * 7, cy = yb - (r + 1) * 4, hh = H(c, r, 7); box(img, cx, cy, 6, 4, hh > 0.6 ? EA : WD, hh > 0.6 ? 4 : 2, { hi: 1 }); if (hh < 0.25) { img.px(cx + 2, cy + 2, WD[3]); img.px(cx + 3, cy + 2, WD[3]); } } } }

// ---------------------------------------------------------------- 3. the copper dye boiler
const dyeBoiler = () => mk(118, 162, (img) => {
  const F = 161, top = F - 42, sx0 = 14, sx1 = 94;
  // the flue stack at the back right, standing on the setting: Flemish brick, iron bands, a damper, an oversailing cap
  flemish(img, 72, F - 150, 20, 110, { seed: 9, b: 2 }); for (let j = F - 150; j < top; j++) { img.px(91, j, HL[4]); img.px(72, j, EA[1]); }
  for (const y of [F - 140, F - 112, F - 84, F - 58]) { box(img, 71, y, 22, 2, I, 2, { hi: 1 }); img.px(92, y, I[4]); }
  box(img, 69, F - 154, 26, 2, HL, 3, { hi: 1 }); box(img, 70, F - 152, 24, 2, HL, 2, { hi: 1 }); edgeCourse(img, 70, F - 158, 24, 4, 2); box(img, 68, F - 159, 28, 1, ST, 4, { hi: 0 });
  rc(img, 78, F - 72, 8, 3, DP[0]); box(img, 77, F - 70, 10, 2, I, 3, { hi: 1 }); ring(img, 82, F - 66, 2, I, 3);      // the damper plate in its slot, a ring to pull it
  soak(img, 82, F - 145, 8, 4, BK, 0, 3);                                                                                   // soot at the stack's lip
  // the brick setting: Flemish bond, a stone footing, a brick-on-edge coping round the copper
  flemish(img, sx0, top + 5, sx1 - sx0, F - top - 9, { seed: 4, b: 3 }); vl(img, sx1 - 1, top + 5, F - top - 9, HL[4]);
  for (let i = sx0 - 1; i < sx1 + 1; i += 13) box(img, i, F - 4, Math.min(13, sx1 + 1 - i), 5, ST, 3, { hi: 2 });
  edgeCourse(img, sx0 - 1, top, sx1 - sx0 + 2, 5, 3);
  // the copper: its shoulder rising out of the brickwork, a rolled rim, verdigris where the dye boils over
  for (let j = 0; j < 9; j++) { const hw = 26 - (8 - j) * 0.55, cx = 49; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); img.px(x, top - 9 + j, T(CU, 1 + (u > 0.84 ? 2 : u > 0.6 ? 1 : u < 0.14 ? -1 : 0) + (j < 2 ? 1 : 0) - (j > 6 ? 1 : 0))); } }
  for (let x = 26; x < 73; x++) { const u = (x - 26) / 46; img.px(x, top - 11, T(CU, 2 + (u > 0.7 ? 1 : 0))); img.px(x, top - 10, T(CU, 1 + (u > 0.75 ? 1 : 0))); img.px(x, top - 12, x > 30 && x < 70 ? T(DP, 1) : T(CU, 1)); }
  img.px(25, top - 11, CU[2]); img.px(73, top - 11, CU[3]); hl(img, 31, top - 12, 38, MP[1]); hl(img, 36, top - 12, 6, MP[2]);
  for (const [x, w] of [[28, 4], [43, 5], [58, 3], [65, 3]]) { hl(img, x, top - 10, w, VG[0]); hl(img, x + 1, top - 9, w - 2, VE[1]); img.px(x + w - 1, top - 10, VG[1]); }
  for (const [x, w] of [[29, 4], [47, 6], [61, 3]]) for (let j = 0; j < 2; j++) for (let i = j; i < w - j; i++) tint(img, x + i, top + 1 + j, MD, -1, 2);
  // the firebox: an arched mouth in an iron frame, its door swung open flat against the brick, tan-cakes burning low inside; the ash pit under it
  const mx = 44, mw = 20, my = F - 25, mb = F - 7;
  for (let y = my - 3; y < mb; y++) for (let x = mx - 2; x < mx + mw + 2; x++) { const dx = (x + 0.5 - (mx + mw / 2)) / (mw / 2 + 2), ah = my + 3 - Math.round(4 * Math.sqrt(Math.max(0, 1 - dx * dx))); if (y < ah - 2) continue;
    const inner = x >= mx && x < mx + mw && y >= ah; img.px(x, y, inner ? (y < ah + 3 ? DP[0] : y < mb - 6 ? EA[0] : EA[1]) : T(I, 2 + (x >= mx + mw ? 1 : 0) + (y <= ah - 1 ? 1 : 0))); }
  for (let c = 0; c < 3; c++) { const cx = mx + 2 + c * 6; box(img, cx, mb - 4, 5, 3, EA, 2, { hi: 1 }); hl(img, cx + 1, mb - 4, 3, MD[1]); img.px(cx + 2, mb - 3, MD[0]); }
  box(img, mx + 5, mb - 7, 5, 3, EA, 2, { hi: 1 }); hl(img, mx + 6, mb - 7, 3, MD[1]); box(img, mx + 11, mb - 7, 5, 3, EA, 1, { hi: 1 }); img.px(mx + 13, mb - 7, MD[0]);
  box(img, mx - 1, mb, mw + 2, 2, I, 2, { hi: 1 });
  rc(img, mx + 5, F - 4, 10, 3, DP[0]); hl(img, mx + 6, F - 2, 8, LM[1]); hl(img, mx + 8, F - 3, 4, LM[0]);
  const door = layer(img); box(door, mx - 15, my - 1, 12, 17, I, 2, { hi: 1 }); for (const y of [my + 2, my + 12]) { hl(door, mx - 4, y, 3, I[4]); door.px(mx - 2, y + 1, I[1]); } for (const [x, y] of [[mx - 13, my + 1], [mx - 6, my + 1], [mx - 13, my + 13], [mx - 6, my + 13]]) bolt(door, x, y); hl(door, mx - 14, my + 7, 3, I[4]); overlay(img, door);
  bleed(img, 52, my - 6, 4, BK, { fan: 5, strands: [[0, 1, 2], [-4, 0.8, 2], [4, 0.6, 1]], d: 0, max: 1 });
  const fg = layer(img);
  // the stirring paddle leant on the stack, its blade down in the dye, stained madder to above the rim
  pole(fg, 44, top - 10, 71, F - 98, 3, WD, 3, { grain: true, seed: 6 }); for (let k = 0; k < 7; k++) { const t = k / 30, x = Math.round(44 + 27 * t), y = Math.round(top - 10 - (top - 10 - (F - 98)) * t); tint(fg, x, y, MD, 0, 2); tint(fg, x + 1, y, MD, 0, 2); }
  box(fg, 69, F - 101, 3, 4, WD, 3, { hi: 1 });
  // tan-cakes stacked for fuel by the setting, and a stone step to reach the rim
  tanCakes(fg, 1, F + 1, 2, 6, { ragged: true });
  box(fg, 95, F - 6, 18, 7, ST, 3, { hi: 2 }); box(fg, 95, F - 12, 11, 6, ST, 3, { hi: 2 }); for (const x of [99, 104]) hl(fg, x, F - 6, 3, ST[6]);
  overlay(img, fg);
  return [[mx + 7, mb - 6], [mx + 14, mb - 5]]; });

// ---------------------------------------------------------------- 4. the hide-stretching frame
const hideFrame = () => mk(124, 112, (img) => {
  const F = 111, L = 10, R = 104, topY = F - 104, botY = F - 22;
  // footings, posts, rails (tenoned and pegged), knee braces
  for (const x of [L - 4, R - 4]) { box(img, x, F - 8, 15, 9, ST, 3, { hi: 2 }); hl(img, x + 3, F - 8, 4, ST[6]); }
  for (const x of [L, R]) { timber(img, x, topY + 4, 7, F - 8 - topY - 4, WD, 2, { vert: true, seed: x, checks: 2 }); }
  timber(img, L - 4, topY, R + 11 - (L - 4), 6, WD, 2, { seed: 3, checks: 3, end: true }); for (const x of [L - 4, R + 10]) { img.px(x, topY, 0); }
  timber(img, L + 7, botY, R - L - 7, 5, WD, 2, { seed: 5, checks: 2 });
  for (const [x, y] of [[L + 2, topY + 2], [R + 2, topY + 2], [L + 2, botY + 1], [R + 2, botY + 1], [L + 2, botY + 5]]) peg(img, x, y, WD, 3);
  pole(img, L + 7, topY + 26, L + 24, topY + 6, 3, WD, 2, { grain: true }); pole(img, R, topY + 26, R - 17, topY + 6, 3, WD, 1, { grain: true });
  // the hide, flesh side out: neck up, forelegs to the top corners, hind legs to the bottom corners, the tail down; laced on rawhide thongs
  const hp = [[53, F - 96], [67, F - 96], [69, F - 91], [75, F - 88], [84, F - 91], [91, F - 96], [95, F - 97], [95, F - 93], [90, F - 86], [93, F - 79], [95, F - 67], [95, F - 53], [92, F - 44], [95, F - 38], [99, F - 31], [100, F - 27], [97, F - 27], [90, F - 33], [80, F - 35],
    [67, F - 33], [62, F - 26], [59, F - 26], [55, F - 33], [41, F - 35], [31, F - 33], [24, F - 27], [21, F - 27], [22, F - 31], [26, F - 38], [28, F - 44], [25, F - 53], [25, F - 67], [27, F - 79], [30, F - 86], [25, F - 93], [25, F - 97], [29, F - 96], [36, F - 91], [45, F - 88], [51, F - 91]];
  const msk = hide(img, hp, FC, 2, { seed: 9, veins: 7, tone: (x, y) => { const d = Math.abs(x + 0.5 - 60); return (d < 2 ? -1 : d < 4 ? 1 : 0) + (x > 84 ? 1 : 0) + (x < 32 ? -1 : 0); } });
  // the edge: thin and dark, the lacing holes in it; thongs from each hole to the rail or post nearest it
  const edge = []; for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (msk.get(x, y) && (!msk.get(x - 1, y) || !msk.get(x + 1, y) || !msk.get(x, y - 1) || !msk.get(x, y + 1))) edge.push([x, y]);
  const cxh = 60, cyh = F - 62; edge.sort((a, b) => Math.atan2(a[1] - cyh, a[0] - cxh) - Math.atan2(b[1] - cyh, b[0] - cxh));
  for (let k = 0; k < edge.length; k += 13) { const [ex, ey] = edge[k], ax = ex + 0.5 - cxh, ay = ey + 0.5 - cyh, hx = Math.round(ex - Math.sign(ax) * 2), hy = Math.round(ey - Math.sign(ay) * 2);
    if (!msk.get(hx, hy)) continue; img.px(hx, hy, FC[0]); img.px(hx + 1, hy, FC[1]); img.px(hx, hy + 1, FC[1]);
    let tx, ty; const dl = ex - (L + 7), dr = R - 1 - ex, dt = ey - (topY + 6), db = botY - ey, m = Math.min(dl, dr, dt, db);
    if (m === dt) { tx = ex + (k % 26 ? 2 : -2); ty = topY + 6; } else if (m === db) { tx = ex + (k % 26 ? 2 : -2); ty = botY - 1; } else if (m === dl) { tx = L + 7; ty = ey + (k % 26 ? 2 : -2); } else { tx = R - 1; ty = ey + (k % 26 ? 2 : -2); }
    rope(img, hx, hy, tx, ty, GB, 2); }
  // windlass toggles twisting the four shank cords tight
  for (const [x, y, s] of [[22, F - 98, 1], [97, F - 98, -1], [17, F - 27, 1], [100, F - 27, -1]]) { pole(img, x - 3, y - 2, x + 3, y + 2, 2, WD, 4); img.px(x, y, LE[4]); img.px(x + s, y + 1, LE[3]); }
  // a coil of spare thong on a peg on the left post, a wooden mallet for the pegs leant on the right footing
  nail(img, L + 3, F - 64); for (let a = 0; a < 26; a++) { const t = a / 26 * Math.PI * 2; img.px(Math.round(L + 4 + Math.cos(t) * 3), Math.round(F - 57 + Math.sin(t) * 5), LE[Math.cos(t) > 0.2 ? 4 : 2]); }
  const fg = layer(img); pole(fg, 119, F - 1, 113, F - 24, 2, WD, 3); box(fg, 109, F - 30, 9, 6, WD, 3, { hi: 1 }); hl(fg, 109, F - 26, 9, WD[1]); overlay(img, fg);
  return []; });

export const ITEMS = [
  lg('lg_dye_boiler', 'A copper dye boiler set in a Flemish-bond brick setting (brick-on-edge coping 42 over the floor): the copper\'s shoulder and rolled rim crusted with verdigris where the madder boils over, a firebox (arched mouth 18 tall in an iron frame, its door swung open flat, tan-cakes burning low: flames) over an ash pit, a banded brick flue stack with a damper, a stirring paddle leant on the stack, tan-cakes stacked for fuel, a stone step to the rim, steam rising', 'floor', dyeBoiler),
  lg('lg_hide_frame', 'A tall hide-stretching frame: oak posts in stone footings, a pegged top rail and bottom rail, knee braces; a whole cow hide laced into it flesh side out on rawhide thongs from holes along its edge, four windlass toggles twisting the shank cords tight; a coil of thong on a peg and a mallet leant on the footing', 'floor', hideFrame),
];
