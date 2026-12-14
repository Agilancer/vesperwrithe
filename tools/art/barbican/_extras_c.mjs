// trim and frames (roster in _extras_a.mjs). A door frame is built so that the opening, AFTER the outline, is 44 wide and 72 tall.
// Raw layout of the door frames: width 66, left jamb x 1..9, opening x 10..55 (46 raw, outline takes one column a side), right jamb x 56..64.
import { D, Img, ST, DP, IR, WD, BK, EA, SK, CP, hash, hl, vl, rc, over, lineC, tint, bolt, blk, ashlar, sootRun, rustRun, bar, boards, oak, peg, done, idx, blob, cylTone } from './_extras_kit.mjs';
import { block } from './_extras_kit.mjs';

const OX0 = 10, OX1 = 55;            // raw opening columns of a 66-wide door frame

// the lit and shaded reveal (inside faces of the jambs): right-hand face of the left jamb is lit, left face of the right jamb in shade
const reveals = (img, y0, y1) => { vl(img, OX0 - 1, y0, y1 - y0 + 1, ST[5]); vl(img, OX1 + 1, y0, y1 - y0 + 1, ST[1]); };
const stoneChips = (img, list) => { for (const [x, y] of list) { rc(img, x, y, 3, 2, ST[1]); hl(img, x, y + 2, 3, ST[5]); } };

// ------------------------------------------------------------------ door_frame_stone: long-and-short jambs, one lintel block
const doorFrameStone = (img) => {
  const H = 86, tone = (s) => 3 + (hash(s, 4, 4) > 0.7 ? 1 : hash(s, 5, 4) < 0.25 ? -1 : 0);
  blk(img, 1, 1, 64, 12, 3, 2); hl(img, 1, 12, 64, ST[1]); vl(img, 33, 1, 11, ST[1]); vl(img, 34, 3, 8, ST[4]);   // lintel with a hairline flaw
  let y = 13, k = 0; for (const h of [18, 12, 16, 12, 15]) { const long = k % 2 === 0;
    blk(img, long ? 1 : 3, y, long ? 9 : 7, h, tone(k * 2)); blk(img, 56, y, long ? 9 : 7, h, tone(k * 2 + 1)); y += h; k++; }
  reveals(img, 13, H - 1);
  stoneChips(img, [[4, 34], [58, 22], [60, 60], [3, 70]]);
  sootRun(img, 14, 52, 14, 24, 3, 0.3); sootRun(img, 1, 9, 2, 12, 5, 0.35);
  hl(img, 1, 1, 64, ST[5]);
  return done(img); };

// ------------------------------------------------------------------ door_frame_strapped: dressed jambs under iron straps, a bar across the lintel
const doorFrameStrapped = (img) => {
  const H = 86;
  blk(img, 1, 1, 64, 12, 3, 2); blk(img, 1, 13, 9, 73, 3, 1); blk(img, 56, 13, 9, 73, 3, 1);
  for (const y of [30, 50, 70]) { vl(img, 1, y - 1, 1, ST[1]); hl(img, 10, y, 1, ST[1]); }   // coursing joints
  hl(img, 1, 29, 9, ST[1]); hl(img, 56, 29, 9, ST[1]); hl(img, 1, 49, 9, ST[1]); hl(img, 56, 49, 9, ST[1]); hl(img, 1, 69, 9, ST[1]); hl(img, 56, 69, 9, ST[1]);
  reveals(img, 13, H - 1);
  // iron straps wrapping each jamb at three heights, bolted
  for (const y of [18, 40, 62]) for (const x of [1, 56]) { bar(img, x, y, 9, 5, 3); bolt(img, x + 1, y + 1); bolt(img, x + 6, y + 1); hl(img, x, y + 4, 9, IR[1]); }
  // a long bar across the lintel, bolted, with a staple at each end
  bar(img, 1, 4, 64, 4, 3); for (const x of [6, 20, 44, 58]) bolt(img, x, 5); rc(img, 1, 2, 3, 9, IR[3]); hl(img, 1, 2, 3, IR[5]); rc(img, 62, 2, 3, 9, IR[2]);
  // hinge pintle plate on the left jamb face and a keeper plate on the right
  rc(img, 2, 30, 6, 3, IR[2]); hl(img, 2, 30, 6, IR[4]); rc(img, 2, 52, 6, 3, IR[2]); hl(img, 2, 52, 6, IR[4]);
  rc(img, 58, 40, 6, 6, IR[2]); hl(img, 58, 40, 6, IR[4]); rc(img, 60, 42, 2, 2, IR[0]);
  rustRun(img, 3, 23, 6, 1, 3); rustRun(img, 59, 45, 9, 2, 6); rustRun(img, 8, 9, 12, 1, 9);
  sootRun(img, 14, 52, 14, 22, 8, 0.3);
  return done(img); };

// ------------------------------------------------------------------ sally_arch: round-arched port, voussoirs over a flat-headed doorway
// 66 x 98; door rows 26..97 (72), springing line y 25, rise 10 over a 46 raw span, ring 9 deep
const sallyArch = (img) => {
  const W = 66, H = 98, YS = 25, rise = 10, half = 23, cx = 33, R = (rise * rise + half * half) / (2 * rise), cyc = YS + (R - rise), ring = 9;
  // lunette infill between the door top and the arch: dark
  for (let y = 12; y < YS; y++) for (let x = OX0; x <= OX1; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cyc); if (d < R) img.px(x, y, y < YS - 5 ? DP[1] : DP[2]); }
  const step = 0.2;
  for (let y = 0; y < YS; y++) for (let x = 0; x < W; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cyc); if (d < R || d > R + ring) continue;
    const th = Math.atan2(x + 0.5 - cx, cyc - (y + 0.5)), k = Math.floor((th + 1.6) / step), kk = Math.floor((th + 1.6 - 0.04) / step), edge = Math.floor((th + 1.6) / step) !== Math.floor((Math.atan2(x - 0.5 - cx, cyc - (y + 0.5)) + 1.6) / step);
    let t = 3 + (hash(k, 4, 3) > 0.6 ? 1 : hash(k, 5, 3) < 0.25 ? -1 : 0); if (d < R + 1) t -= 2; else if (d > R + ring - 1.2) t += 2; else if (edge) t -= 2; else if (th > 0.2) t += 1;
    img.px(x, y, idx(ST, t)); }
  // keystone: a taller block at the crown
  for (let y = 0; y < 5; y++) for (let x = cx - 3; x < cx + 3; x++) img.px(x, y + 1, y === 0 ? ST[5] : x === cx + 2 ? ST[4] : x === cx - 3 ? ST[2] : ST[3]);
  let y = YS, k = 0; for (const h of [10, 16, 10, 16, 10, 12]) { const long = k % 2 === 0, hh = Math.min(h, H - y); if (hh <= 0) break;
    blk(img, long ? 1 : 3, y, long ? 9 : 7, hh, 3 + (hash(k, 3, 3) > 0.7 ? 1 : 0)); blk(img, 56, y, long ? 9 : 7, hh, 3 + (hash(k, 4, 3) > 0.7 ? 1 : 0)); y += hh; k++; }
  reveals(img, YS, H - 1);
  // two iron staples that carry the bar across the port
  for (const x of [2, 57]) { bar(img, x, 56, 7, 3, 3); rc(img, x + 1, 59, 5, 4, IR[0]); hl(img, x + 1, 62, 5, IR[3]); bolt(img, x + 1, 56); }
  rustRun(img, 4, 63, 7, 1, 3);
  return done(img); };

// ------------------------------------------------------------------ tower_door_hood: a drip-mould hood over the lintel, its ends turned down as label stops
// 78 x 94; opening raw x 16..61; the frame inside is the 66-wide one shifted by 6
const towerHood = (img) => {
  const H = 94, sx = 6;
  blk(img, 1, 1, 76, 6, 4, 2); hl(img, 1, 6, 76, ST[1]);
  for (const x of [1, 71]) { blk(img, x, 7, 6, 12, 3, 2); hl(img, x + (x < 40 ? 1 : 0), 11, 4, ST[1]); hl(img, x, 18, 6, ST[0]); }
  hl(img, 7, 7, 64, ST[0]); hl(img, 7, 8, 64, ST[1]);
  blk(img, 1 + sx, 9, 64, 11, 3, 2); vl(img, 40, 10, 9, ST[1]);
  let y = 20, k = 0; for (const h of [14, 14, 14, 14, 17]) { const long = k % 2 === 0; blk(img, sx + (long ? 1 : 3), y, long ? 9 : 7, h, 3 + (hash(k, 6, 3) > 0.7 ? 1 : 0)); blk(img, sx + 56, y, long ? 9 : 7, h, 3 + (hash(k, 7, 3) > 0.7 ? 1 : 0)); y += h; k++; }
  vl(img, sx + OX0 - 1, 20, 74, ST[5]); vl(img, sx + OX1 + 1, 20, 74, ST[1]);
  // a lamp hook and soot above the lintel under the hood
  rc(img, 37, 22, 3, 4, IR[3]); hl(img, 37, 22, 3, IR[5]); sootRun(img, 24, 54, 20, 30, 4, 0.35); sootRun(img, 8, 20, 8, 20, 7, 0.4);
  stoneChips(img, [[10, 44], [66, 62], [12, 76]]);
  return done(img); };

// ------------------------------------------------------------------ guardpost_frame_oak: pale-oak posts and head beam, pegged, on stone pads
const guardFrame = (img) => {
  const H = 86;
  // tenons of the posts poke through the head beam
  oak(img, 1, 2, 64, 11, { b: 4, vert: false, seed: 3 }); for (const x of [4, 57]) { rc(img, x, 0, 5, 3, idx(WD, 4)); hl(img, x, 0, 5, WD[5]); }
  hl(img, 1, 12, 64, WD[1]); hl(img, 1, 3, 64, WD[5]);
  oak(img, 1, 13, 9, 69, { b: 4, vert: true, seed: 4 }); oak(img, 56, 13, 9, 69, { b: 4, vert: true, seed: 5 });
  vl(img, 9, 13, 69, WD[5]); vl(img, 56, 13, 69, WD[2]); vl(img, 10, 13, 1, WD[1]);
  for (const [x, y] of [[4, 5], [58, 5], [4, 22], [59, 22], [4, 66], [59, 66]]) peg(img, x, y);
  // adze scoops on the posts and a hairline split
  for (const [x, y] of [[3, 36], [5, 48], [59, 38], [61, 52]]) { hl(img, x, y, 3, WD[2]); hl(img, x, y + 1, 3, WD[5]); }
  vl(img, 6, 28, 8, WD[1]); vl(img, 60, 40, 10, WD[1]);
  // stone pads under the posts, the one beside the right post sunk and worn
  blk(img, 0, 82, 11, 4, 3, 2); blk(img, 55, 82, 11, 4, 3, 2);
  return done(img); };

// ------------------------------------------------------------------ lintel_murder_slot: a long stone lintel on end corbels with a slot through its face
const lintelSlot = (img) => {
  blk(img, 0, 0, 84, 14, 3, 2); vl(img, 22, 1, 12, ST[1]); vl(img, 64, 1, 12, ST[1]); vl(img, 23, 2, 10, ST[4]); vl(img, 65, 2, 10, ST[4]);
  // the slot: dark throat, chamfered lit lower lip
  rc(img, 36, 3, 12, 8, DP[0]); rc(img, 37, 4, 10, 5, DP[1]); hl(img, 36, 11, 12, ST[5]); hl(img, 35, 12, 14, ST[4]); vl(img, 36, 3, 8, ST[1]); hl(img, 36, 3, 12, ST[0]); hl(img, 38, 9, 6, DP[2]);
  sootRun(img, 34, 50, 0, 3, 2, 0.5);
  for (let x = 37; x < 47; x += 1) if (hash(x >> 1, 5, 5) > 0.4) over(img, x, 2, ST[1]);
  // end corbels: three steps, each stepping in
  for (const [x0, dir] of [[0, 1], [74, -1]]) { blk(img, x0, 14, 10, 3, 3, 1); blk(img, x0 + (dir > 0 ? 0 : 1), 17, 9, 3, 3, 1); blk(img, x0 + (dir > 0 ? 0 : 3), 20, 7, 2, 3, 1); }
  rc(img, 0, 14, 10, 1, ST[1]); rc(img, 74, 14, 10, 1, ST[1]);
  stoneChips(img, [[6, 5], [76, 6], [54, 8]]);
  return done(img); };

// ------------------------------------------------------------------ portcullis_groove_frame: jambs cut with a lined groove, a head slot over the opening
// 76 x 96; opening raw x 15..60 (46), jambs 14; groove 6 wide, iron-lined, at x 4..9 and 66..71
const grooveFrame = (img) => {
  const H = 96, O0 = 15, O1 = 60;
  blk(img, 1, 1, 74, 21, 3, 2); vl(img, 38, 1, 20, ST[1]); vl(img, 39, 2, 18, ST[4]);
  // the head slot: a dark band across, where the grid rides up, iron-lipped at the ends
  rc(img, 4, 8, 68, 7, DP[0]); rc(img, 5, 9, 66, 5, DP[1]); hl(img, 4, 15, 68, ST[5]); hl(img, 3, 16, 70, ST[4]); hl(img, 4, 8, 68, ST[0]); hl(img, 6, 13, 62, DP[2]);
  for (const x of [3, 68]) { bar(img, x, 6, 5, 11, 3); bolt(img, x + 1, 8); bolt(img, x + 1, 12); }
  let y = 22, k = 0; for (const h of [18, 14, 14, 14, 14]) { const hh = Math.min(h, H - y); blk(img, 1, y, 14, hh, 3 + (hash(k, 3, 3) > 0.7 ? 1 : 0), 1); blk(img, 61, y, 14, hh, 3 + (hash(k, 4, 3) > 0.7 ? 1 : 0), 1); y += hh; k++; }
  for (const gx of [4, 66]) { rc(img, gx, 22, 6, H - 22, DP[0]); vl(img, gx + 1, 22, H - 22, DP[1]); vl(img, gx + 4, 22, H - 22, DP[1]); vl(img, gx - 1, 22, H - 22, ST[0]);
    vl(img, gx + 5, 22, H - 22, IR[3]); vl(img, gx + 6, 22, H - 22, IR[5]); vl(img, gx - 2, 22, H - 22, ST[1]); }
  for (const yy of [30, 50, 72]) for (const gx of [3, 64]) { bar(img, gx, yy, 11 - (gx > 30 ? 0 : 1), 3, 3); }
  for (const yy of [30, 50, 72]) for (const bx of [4, 67]) bolt(img, bx + 4, yy);
  vl(img, O0 - 1, 22, H - 22, ST[5]); vl(img, O1 + 1, 22, H - 22, ST[1]);
  rustRun(img, 9, 34, 14, 2, 4); rustRun(img, 70, 55, 10, 2, 7);
  sootRun(img, 17, 58, 22, 30, 6, 0.3);
  return done(img); };

// ------------------------------------------------------------------ arrow_slit_frame: an embrasure seen from inside, splayed, with a cill
const slitFrame = (img) => {
  blk(img, 0, 0, 22, 46, 3, 1); hl(img, 0, 9, 22, ST[1]); hl(img, 0, 24, 22, ST[1]); hl(img, 0, 38, 22, ST[1]); vl(img, 10, 0, 9, ST[1]);
  // the splay: a tall recess, darker on the left reveal, lit on the right, narrowing to the slit
  for (let y = 4; y < 42; y++) { const t = (y - 4) / 38, w = 13 - Math.round(2 * Math.abs(t - 0.5) * 2 * 0), x0 = 5, x1 = 16;
    for (let x = x0; x <= x1; x++) img.px(x, y, x - x0 < 3 ? ST[1] : x1 - x < 2 ? ST[4] : ST[2]); }
  for (let y = 6; y < 36; y++) { for (let x = 9; x <= 12; x++) img.px(x, y, y < 12 ? SK[3] : y < 22 ? SK[2] : SK[1]); img.px(8, y, DP[0]); img.px(13, y, ST[3]); }
  for (let x = 5; x <= 16; x++) { img.px(x, 4, ST[0]); img.px(x, 42, ST[5]); img.px(x, 43, ST[4]); img.px(x, 41, ST[3]); }
  hl(img, 4, 44, 14, ST[1]);
  sootRun(img, 7, 14, 43, 46, 3, 0.6);
  return done(img); };

// ------------------------------------------------------------------ corbel_row: a parapet course over stepped corbels, the machicolation gaps between
const corbelRow = (img) => {
  blk(img, 0, 0, 84, 10, 4, 2); hl(img, 0, 9, 84, ST[0]); for (const x of [20, 44, 66]) vl(img, x, 1, 8, ST[1]);
  hl(img, 0, 10, 84, ST[0]);
  for (const x0 of [2, 26, 50, 74]) { blk(img, x0, 11, 10, 5, 3, 1); blk(img, x0 + 1, 16, 8, 4, 3, 1); blk(img, x0 + 2, 20, 6, 4, 3, 1); hl(img, x0, 11, 10, ST[1]); hl(img, x0 + 1, 15, 8, ST[0]); }
  for (const x of [12, 36, 60]) for (let i = 0; i < 14; i++) if (hash(x + i, 2, 2) > 0.5) over(img, x + i, 11, ST[1]);
  sootRun(img, 14, 24, 11, 24, 4, 0.7); sootRun(img, 38, 48, 11, 24, 5, 0.7); sootRun(img, 62, 72, 11, 24, 6, 0.7);
  return done(img); };

// ------------------------------------------------------------------ merlon_caps: two merlons with coping, a crenel between over the parapet top
const merlonCaps = (img) => {
  for (const x of [2, 40]) { blk(img, x + 1, 5, 22, 11, 3, 1); vl(img, x + 12, 6, 9, ST[1]); hl(img, x + 1, 10, 22, ST[1]); blk(img, x, 0, 24, 5, 5, 2); hl(img, x, 4, 24, ST[1]); hl(img, x + 3, 0, 18, ST[6]); sootRun(img, x + 4, x + 20, 5, 16, x, 0.2); }
  blk(img, 0, 16, 66, 4, 3, 2); hl(img, 0, 19, 66, ST[0]); vl(img, 33, 16, 3, ST[1]);
  hl(img, 26, 16, 14, ST[5]); stoneChips(img, [[8, 8], [52, 12]]);
  return done(img); };

// ------------------------------------------------------------------ string_course_sill: a moulded band with a window sill block and drip nose
const stringCourse = (img) => {
  blk(img, 0, 1, 84, 4, 5, 2); hl(img, 0, 1, 84, ST[6]);                // bevelled top
  blk(img, 0, 5, 84, 5, 3, 1); hl(img, 0, 5, 84, ST[1]); hl(img, 0, 9, 84, ST[0]);  // the face
  blk(img, 0, 10, 84, 2, 2, 1);                                      // the cove, in shade
  for (const x of [13, 31, 55, 73]) vl(img, x, 2, 8, ST[1]);
  blk(img, 25, 10, 34, 4, 4, 2); hl(img, 25, 13, 34, ST[0]); hl(img, 26, 11, 32, ST[1]); rc(img, 24, 14, 36, 1, ST[1]);
  for (const x of [28, 40, 52]) vl(img, x, 10, 4, ST[1]);
  sootRun(img, 28, 54, 14, 16, 3, 0.4); stoneChips(img, [[66, 6]]);
  return done(img); };

// ------------------------------------------------------------------ step_edge: a worn stone tread nosing: a polished dip where boots and wheels go
const stepEdge = (img) => {
  for (let x = 0; x < 56; x++) { const e = Math.min(x, 55 - x), dip = Math.round(1.4 * Math.sin(Math.PI * x / 56));
    for (let y = 0; y < 3; y++) img.px(x, y + dip, y === 0 ? ST[6] : ST[5]); img.px(x, 3 + dip, ST[4]);
    for (let y = 4 + dip; y < 10; y++) img.px(x, y, y === 4 + dip ? ST[3] : y > 8 ? ST[1] : ST[3]); img.px(x, 10, ST[0]); }
  for (const x of [13, 27, 42]) vl(img, x, 4, 6, ST[1]);
  hl(img, 10, 2, 30, ST[4]); hl(img, 16, 1, 18, ST[5]); hl(img, 0, 3, 7, ST[3]); rc(img, 47, 5, 4, 3, ST[2]); hl(img, 47, 5, 4, ST[4]);
  return done(img, { only: (x, y) => y > 8 }); };

export const ITEMS_C = [
  D('door_frame_stone', 'Stone door frame: long-and-short jambs, one lintel block (72 x 44 opening)', 'floor', 66, 86, doorFrameStone),
  D('door_frame_strapped', 'Iron-strapped door frame: bolted straps, bar across the lintel, pintle and keeper plates', 'floor', 66, 86, doorFrameStrapped),
  D('sally_arch', 'Sally-port frame: voussoir arch over a flat-headed port, bar staples', 'floor', 66, 98, sallyArch),
  D('tower_door_hood', 'Tower door frame under a drip-mould hood with label stops', 'floor', 78, 94, towerHood),
  D('guardpost_frame_oak', 'Guard-post door frame of pale oak posts and head beam, pegged', 'floor', 66, 86, guardFrame),
  D('lintel_murder_slot', 'Long stone lintel on end corbels with a murder-slot through its face', 'wall', 84, 22, lintelSlot),
  D('portcullis_groove_frame', 'Passage frame: iron-lined portcullis grooves in the jambs and a head slot', 'floor', 76, 96, grooveFrame),
  D('arrow_slit_frame', 'Arrow-slit embrasure seen from inside: splay, slit and cill', 'wall', 22, 46, slitFrame),
  D('corbel_row', 'Machicolation: parapet course over stepped corbels with open gaps', 'wall', 84, 24, corbelRow),
  D('merlon_caps', 'Two coped merlons with a crenel over the parapet top', 'wall', 66, 20, merlonCaps),
  D('string_course_sill', 'String course with a window sill block and drip nose', 'wall', 84, 16, stringCourse),
  D('step_edge', 'Worn stone step nosing with a polished dip', 'floor', 56, 12, stepEdge),
];
