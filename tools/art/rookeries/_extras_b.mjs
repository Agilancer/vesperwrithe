// wall decals, 15. Stains, spalls, moss, scuffs and scraps on silvered board and lime-wash. Groups of 2 to 4 px, never single-pixel noise.
import { D, Img, ST, DP, IR, WD, BK, EA, FL, GR, LF, MS, WT, LM, MD, RB, RP, SV, WX, hash, idx, hl, vl, rc, over, lineC, blob, nail, nails, lath, ropeH, ropeV, done } from './_extras_kit.mjs';

// ---- rain streaks under a sill: a dark drip-line at the top (the sill's shadow), six runs of unequal length, wider where the water gathers
const rain = (img) => {
  hl(img, 0, 0, 26, SV[0]); hl(img, 1, 1, 24, SV[1]);
  for (const [x, len, w] of [[2, 12, 2], [6, 24, 2], [11, 17, 3], [16, 28, 2], [20, 14, 2], [23, 21, 2]]) {
    for (let j = 1; j < len; j++) { const taper = j > len - 4 ? 1 : w; for (let i = 0; i < taper; i++) img.px(x + i, j, i === taper - 1 && taper > 1 ? SV[2] : SV[1]); }
    hl(img, x, len, 2, SV[1]); }
  rc(img, 14, 14, 4, 3, SV[1]); hl(img, 14, 14, 4, SV[2]); hl(img, 4, 6, 3, SV[2]); };

// ---- a spall in lime-wash: the plaster fallen away in a ragged patch, lath showing, a thick lip of plaster round it, the upper right edge lit
const spall = (img) => {
  const cx = 17, cy0 = 14;
  blob(img, cx, cy0, 15.5, 12.5, 4, (x, y, d, u, v) => {
    if (d > 0.76) img.px(x, y, (u > 0.1 && v < 0.2) ? LM[4] : (u < -0.2 || v > 0.3) ? LM[0] : LM[2]);          // the broken lip: lit up-right, shadowed down-left
    else if (d > 0.68) img.px(x, y, DP[0]);
    else { const ly = (y + 1) % 4; img.px(x, y, ly < 2 ? (ly === 0 ? WD[3] : WD[2]) : DP[0]); } }, 0.4);
  // loose lime keys pressed through the lath gaps, a lump on the floor of the spall
  for (const [x, y] of [[12, 11], [20, 15], [15, 19], [24, 10]]) hl(img, x, y, 3, LM[1]);
  hl(img, 6, 8, 3, LM[3]); hl(img, 27, 20, 3, LM[0]); };

// ---- washing drips: a peg driven into the board with the line's cord knotted on it, stains under it where wet cloth hung
const drips = (img) => {
  rc(img, 2, 0, 6, 3, SV[3]); hl(img, 2, 0, 6, SV[5]); hl(img, 2, 2, 6, SV[0]); rc(img, 7, 1, 3, 2, SV[2]);                       // the peg on its pad
  ropeH(img, 8, 0, 6); img.px(13, 1, RP[2]); img.px(13, 2, RP[1]); img.px(13, 3, RP[1]);
  for (const [x, len] of [[3, 20], [7, 12], [12, 24], [16, 9]]) { vl(img, x, 3, len, SV[1]); vl(img, x + 1, 3, len - 3, SV[1]); hl(img, x - 1, 3 + len, 3, SV[1]); hl(img, x, 4 + len, 2, SV[0]); }
  hl(img, 3, 8, 3, SV[2]); hl(img, 12, 14, 3, SV[2]); };

// ---- lath hole: boards stripped from the wall back to the framing: a hole 14 x 14 in lime-wash where the lath snaps off, a post behind it
const lathHole = (img) => {
  for (let j = 0; j < 22; j++) for (let i = 0; i < 26; i++) {
    const inx = i >= 6 && i < 20 && j >= 4 && j < 18;
    if (inx) { const ly = j % 4; const snap = (j > 10 && i > 14) ? 3 : 0;
      if (i > 15 && j > 12) { img.px(i, j, DP[0]); continue; }
      img.px(i, j, ly < 2 ? (ly === 0 ? WD[3] : WD[2]) : DP[0]); }
    else if (i >= 4 && i < 22 && j >= 2 && j < 20) img.px(i, j, (i >= 20 || j <= 3) ? LM[3] : (i <= 5 || j >= 18) ? LM[0] : LM[2]);   // the thick edge of the plaster
  }
  vl(img, 6, 4, 14, DP[0]); vl(img, 7, 4, 14, WD[1]); rc(img, 15, 6, 4, 12, WD[2]); vl(img, 18, 6, 12, WD[4]); vl(img, 15, 6, 12, WD[1]);   // a stud behind
  hl(img, 8, 9, 6, DP[0]); nail(img, 16, 8); for (const x of [9, 12]) rc(img, x, 12, 2, 2, DP[0]);
  hl(img, 3, 15, 3, LM[1]); hl(img, 20, 4, 3, LM[3]); hl(img, 23, 18, 2, LM[1]); };

// ---- moss on old shingle: two courses of shingles (10 wide, 6 high, the lower edges lit), green gathered at the butts and in the joints
const mossShingle = (img) => {
  for (let c = 0; c < 2; c++) { const y0 = 1 + c * 6, off = c ? 5 : 0;
    for (let x = 0; x < 30; x++) { const k = Math.floor((x + off) / 10), lx = (x + off) % 10;
      for (let j = 0; j < 6; j++) { let col = BK[3 - (hash(k, c, 7) > 0.6 ? 1 : 0)]; if (j === 5) col = BK[1]; else if (j === 4) col = BK[4]; if (lx === 0) col = BK[0]; if (lx === 9) col = BK[4]; img.px(x, y0 + j, col); } } }
  hl(img, 2, 5, 5, GR[2]); hl(img, 1, 6, 4, LF[3]); hl(img, 3, 4, 3, GR[3]);
  hl(img, 14, 11, 7, GR[2]); hl(img, 13, 12, 5, LF[3]); hl(img, 15, 10, 4, GR[3]); hl(img, 23, 5, 5, GR[2]); hl(img, 24, 4, 3, GR[3]); hl(img, 7, 12, 3, GR[2]); };

// ---- rope marks on a post: a worn pale band where a rope has run, three rope-width grooves cut slantwise into it
const ropeMarks = (img) => {
  rc(img, 0, 6, 10, 16, SV[3]); rc(img, 0, 6, 1, 16, SV[1]); vl(img, 9, 6, 16, SV[5]);
  for (let k = 0; k < 3; k++) { const y = 8 + k * 5; for (let i = 1; i < 9; i++) { img.px(i, y + (i >> 2), SV[0]); img.px(i, y + 1 + (i >> 2), SV[1]); } hl(img, 2, y - 1, 5, SV[4]); }
  vl(img, 2, 0, 6, SV[2]); vl(img, 2, 22, 6, SV[2]); vl(img, 7, 0, 6, SV[4]); vl(img, 7, 22, 6, SV[3]);
  hl(img, 3, 15, 2, RP[3]); img.px(5, 16, RP[3]); };

// ---- chalk tallies: four strokes and a strike, three groups and a part-made fourth, scratched down the board in a line
const tallies = (img) => {
  const C = LM[3], c2 = LM[2];
  const grp = (x, y, n) => { for (let i = 0; i < Math.min(n, 4); i++) vl(img, x + i * 2, y, 6, i % 2 ? c2 : C); if (n >= 5) lineC(img, x - 1, y + 4, x + 7, y + 1, C); };
  grp(1, 1, 5); grp(11, 1, 5); grp(1, 8, 5); grp(11, 8, 2); hl(img, 18, 10, 2, c2); };

// ---- bird lime: a pale streak down a board from a ledge, one blob and a thin run, small
const lime = (img) => {
  rc(img, 2, 0, 6, 2, LM[4]); hl(img, 3, 2, 5, LM[3]); rc(img, 3, 3, 3, 2, LM[3]); vl(img, 4, 5, 5, LM[3]); vl(img, 5, 5, 3, LM[2]); rc(img, 3, 11, 3, 2, LM[3]); hl(img, 4, 13, 2, LM[2]); hl(img, 3, 2, 1, LM[2]); rc(img, 7, 3, 2, 1, LM[2]); };

// ---- cobweb corner: threads fanned from the upper-left corner, two sagging arcs between them, a dusty clump at the knot
const web = (img) => {
  const C = LM[3], c2 = LM[2];
  lineC(img, 0, 0, 23, 2, C); lineC(img, 0, 0, 21, 9, c2); lineC(img, 0, 0, 14, 16, C); lineC(img, 0, 0, 6, 22, c2); lineC(img, 0, 0, 2, 23, C);
  const arc = (r, col) => { let px = null; for (let a = 0; a <= 8; a++) { const t = a / 8 * 1.25, x = Math.round(Math.sin(t) * r) , y = Math.round(Math.cos(t) * r * 0.95); const sag = Math.round(Math.sin(t * 3.14 / 1.25) * 1.5); img.px(x, y + sag, col); } };
  arc(7, c2); arc(12, C); arc(18, c2);
  rc(img, 1, 1, 3, 2, LM[1]); hl(img, 2, 3, 2, LM[1]); };

// ---- boot scuffs at the foot of a wall by a door: pale scrapes where boots drag, a darker mud smear above them
const scuffs = (img) => {
  for (const [x, y, w] of [[1, 8, 8], [10, 5, 6], [6, 10, 9], [16, 8, 5]]) { hl(img, x, y, w, SV[4]); hl(img, x + 1, y + 1, w - 2, SV[1]); }
  rc(img, 3, 3, 4, 3, MD[2]); hl(img, 3, 3, 4, MD[3]); hl(img, 13, 1, 5, MD[2]); hl(img, 13, 2, 3, MD[1]); };

// ---- a torn notice: a paper bill nailed at two corners, a heading bar, ruled lines of print, the bottom torn away in a ragged edge, a curled corner
const bill = (img) => {
  for (let j = 0; j < 22; j++) for (let i = 0; i < 16; i++) { const tear = 18 + (hash(i >> 1, 5, 3) > 0.5 ? 2 : 0) - (i > 9 ? 1 : 0) + (i < 3 ? -2 : 0); if (j >= tear) continue; img.px(i, j, i === 15 || j === 0 ? LM[4] : LM[3]); }
  rc(img, 2, 2, 12, 3, LM[0]); hl(img, 3, 3, 8, LM[2]);
  for (const [x, y, w] of [[2, 7, 11], [2, 9, 9], [2, 11, 12], [2, 13, 7], [2, 15, 10]]) hl(img, x, y, w, LM[1]);
  rc(img, 12, 0, 4, 3, LM[2]); hl(img, 13, 1, 3, LM[3]);                           // the curled corner turns back
  nail(img, 3, 1); img.px(13, 5, IR[2]); };

// ---- a fresh patch of board in the silvered wall: three new boards, a step warmer, the ends cut ragged, battens nailed across
const patch = (img) => {
  for (const [x, top] of [[0, 3], [7, 0], [14, 5]]) for (let i = 0; i < 7; i++) for (let j = top; j < 30; j++) { let c = WD[i === 0 ? 1 : i === 6 ? 3 : 2]; if (i < 6 && i > 0) c = WD[2]; if (i === 6) c = WD[3]; if (j === top) c = WD[3]; if (hash(i, j >> 3, x + 3) > 0.9 && i > 0 && i < 6) c = WD[1]; img.px(x + i, j, c); }
  for (const y of [8, 22]) { rc(img, 0, y, 21, 3, WD[2]); hl(img, 0, y, 21, WD[3]); hl(img, 0, y + 2, 21, WD[1]); nail(img, 3, y + 1); nail(img, 15, y + 1); }
  hl(img, 8, 14, 3, WD[1]); hl(img, 16, 17, 3, WD[1]); };

// ---- a nail row and a rusted strap: a flat iron strap on the board, nails along it, rust running below the nails in short ochre-brown runs
const strap = (img) => {
  rc(img, 0, 0, 24, 3, IR[2]); hl(img, 0, 0, 24, IR[4]); hl(img, 0, 2, 24, IR[0]); img.px(23, 0, IR[5]);
  for (const x of [2, 7, 12, 17, 21]) { img.px(x, 1, IR[5]); img.px(x + 1, 1, IR[1]); }
  for (const [x, len] of [[3, 6], [8, 9], [13, 4], [18, 8], [22, 5]]) { vl(img, x, 3, len, EA[4]); vl(img, x + 1, 3, len - 2, EA[3]); }
  hl(img, 10, 1, 3, EA[4]); };

// ---- a rush-lamp scar: the smoke fan above where a rush holder was pinched in the beam, a charred nick and sooted grain
const scar = (img) => {
  for (let j = 0; j < 10; j++) { const w = 2 + Math.round(j * 1.1); for (let i = 0; i < w; i++) img.px(7 + Math.round(i - w / 2 + 0.5), 9 - j, j > 6 ? BK[3] : j > 3 ? BK[2] : BK[1]); }
  rc(img, 5, 10, 5, 2, DP[0]); hl(img, 6, 10, 3, IR[3]); };

// ---- a child's chalk house: a square with a pitched head, a door, one window, a chimney with a curl of smoke
const house = (img) => {
  const C = LM[3], c2 = LM[2];
  hl(img, 3, 8, 11, C); hl(img, 3, 16, 11, C); vl(img, 3, 8, 9, C); vl(img, 13, 8, 9, c2);
  lineC(img, 2, 8, 8, 3, C); lineC(img, 8, 3, 14, 8, c2); vl(img, 11, 3, 3, C); hl(img, 10, 2, 3, C);
  vl(img, 5, 12, 5, C); vl(img, 8, 12, 5, c2); hl(img, 5, 12, 4, C); hl(img, 10, 10, 3, c2); hl(img, 10, 12, 3, c2); vl(img, 10, 10, 3, c2); vl(img, 12, 10, 3, c2);
  img.px(12, 1, LM[2]); img.px(13, 0, LM[2]); img.px(14, 0, LM[2]); hl(img, 1, 17, 16, c2); };

export const ITEMS_B = [
  D('ex_rain_streaks_sill', 'Rain runs down silvered boards beneath a sill, a dark drip line at the top', 'wall', 26, 30, rain),
  D('ex_limewash_spall', 'A ragged spall in the lime-wash: lath showing, a thick plaster lip, lit on its upper right', 'wall', 34, 28, spall),
  D('ex_washing_drips', 'A peg with the washing line\'s cord knotted on it and drip stains below where wet cloth hung', 'wall', 20, 26, drips),
  D('ex_lath_hole', 'A square hole in lime-wash where the lath shows and a stud runs behind', 'wall', 26, 22, lathHole),
  D('ex_moss_shingle', 'Two courses of old shingle with moss gathered at the butts', 'wall', 30, 14, mossShingle),
  D('ex_rope_marks_post', 'A worn pale band on a post with three rope grooves cut across it', 'wall', 10, 28, ropeMarks),
  D('ex_chalk_tallies', 'Chalk tally groups scratched down a board', 'wall', 22, 14, tallies),
  D('ex_bird_lime', 'A small pale streak of bird lime below a ledge', 'wall', 10, 16, lime),
  D('ex_cobweb_corner', 'A dusty cobweb across an upper corner, two sagging arcs on its spokes', 'wall', 24, 24, web),
  D('ex_boot_scuffs', 'Pale boot scrapes and a mud smear at a wall foot beside a door', 'wall', 22, 12, scuffs),
  D('ex_notice_bill', 'A torn paper bill nailed at two corners, a heading and ruled print, one corner curled', 'wall', 16, 22, bill),
  D('ex_fresh_board_patch', 'Three new boards let into the silvered wall, a step warmer, battened across', 'wall', 22, 30, patch),
  D('ex_nail_strap_rust', 'A flat iron strap nailed to a board with rust running from the nails', 'wall', 24, 10, strap),
  D('ex_rush_scar', 'A smoke scar on a beam where a rush light was pinched in', 'wall', 14, 12, scar),
  D('ex_child_chalk_house', 'A child\'s chalk house with a door, a window and a chimney curl', 'wall', 18, 18, house),
];
