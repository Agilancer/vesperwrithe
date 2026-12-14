// trim: door, window and arch frames, string course, eave boards, step edge, sill, sentry-box and stable frames. Roster in _extras_a.mjs.
// Every doorway has an opening 42 wide x 72 tall INSIDE the jambs AFTER the outline (the outline eats a pixel at each reveal, so the cut is 44 x 73 before it);
// the cut runs to the foot of the picture, where the floor is. Windows: cut 28 x 36, enclosed on all sides -> 26 x 34. Steps stand OUTSIDE the jambs.
import { D, Img, ST, DP, IR, WD, BK, EA, LM, MN, hash, idx, hl, vl, rc, over, lineC, sblocks, timber, boards, nail, band, DL, done } from './_extras_kit.mjs';

// one bevelled stone block: lit top and right, shaded left and foot
const blk = (img, x, y, w, h, t = 4) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let c = ST[t];
  if (j === h - 1 || i === 0) c = ST[2]; else if (j === 0 || i === w - 1) c = ST[Math.min(6, t + 1)]; else if (j === h - 2) c = ST[t - 1];
  img.px(x + i, y + j, c); } };
const tone = (a, b, s) => { const r = hash(a, b, s); return r < 0.3 ? 3 : r < 0.8 ? 4 : 5; };
// a jamb of quoins: 8 px courses, even courses 8 wide, odd courses `proj` wider outward (side 'L' or 'R')
const quoins = (img, x, y, w, h, seed, proj, side) => { for (let c = 0; c * 8 < h; c++) { const hh = Math.min(8, h - c * 8), p = c % 2 ? proj : 0, xx = side === 'L' ? x - p : x; blk(img, xx, y + c * 8, w + p, hh, tone(c, side === 'L' ? 1 : 2, seed)); } };
const clear = (img, x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, 0); };
// a long lintel of three stones, the middle one the keystone (lit)
const lintel = (img, x, y, w, h, cuts) => { let a = x; for (const [k, b] of cuts.map((c, i) => [i, x + c]).concat([[9, x + w]])) { blk(img, a, y, b - a, h, k === 1 ? 5 : 4); a = b; } };
const cap = (img, x, y, w) => { hl(img, x, y, w, ST[6]); hl(img, x, y + 1, w, ST[5]); hl(img, x, y + 2, w, ST[3]); };

// ---------------------------------------------------------------- door_lintel_stone: quoined jambs, a three-stone lintel, a plain cap course; cut 44 x 73 -> 42 x 72
const doorLintel = () => {
  const img = new Img(68, 87);
  quoins(img, 4, 14, 8, 73, 3, 3, 'L'); quoins(img, 56, 14, 8, 73, 5, 3, 'R');
  lintel(img, 1, 4, 66, 10, [20, 46]); cap(img, 0, 1, 68);
  vl(img, 67, 4, 10, ST[6]);
  return done(img); };

// ---------------------------------------------------------------- door_frame_timber: deal posts on stone footings, a heavy lintel beam with its end grain showing, a drip board
const doorTimber = () => {
  const img = new Img(66, 87);
  timber(img, 3, 14, 8, 67, { seed: 3, b: 2 }); timber(img, 55, 14, 8, 67, { seed: 5, b: 2 });
  timber(img, 1, 4, 64, 10, { vert: false, seed: 4, b: 2 });
  rc(img, 0, 4, 2, 10, DL[0]); rc(img, 64, 4, 2, 10, DL[0]); hl(img, 1, 6, 1, DL[2]); hl(img, 64, 9, 1, DL[2]);
  hl(img, 0, 1, 66, DL[4]); hl(img, 0, 2, 66, DL[3]); hl(img, 0, 3, 66, DL[0]);
  blk(img, 1, 81, 10, 6, 4); blk(img, 55, 81, 10, 6, 4);
  band(img, 3, 30, 8, 2); band(img, 55, 52, 8, 2); nail(img, 6, 44); nail(img, 58, 66);
  return done(img); };

// ---------------------------------------------------------------- door_frame_studded: oak jambs faced with strap iron and nail studs in pairs, a studded lintel
const doorStudded = () => {
  const img = new Img(66, 87);
  timber(img, 2, 14, 9, 73, { seed: 8, b: 1 }); timber(img, 55, 14, 9, 73, { seed: 9, b: 1 });
  timber(img, 1, 3, 64, 11, { vert: false, seed: 6, b: 1 });
  for (const x of [4, 57]) { rc(img, x, 14, 2, 73, IR[2]); vl(img, x, 14, 73, IR[4]); vl(img, x + 1, 14, 73, IR[1]); }
  for (let y = 20; y < 84; y += 12) { nail(img, 7, y); nail(img, 60, y + 4); }
  for (const x of [5, 15, 25, 35, 45, 55]) nail(img, x, 6); hl(img, 1, 11, 64, IR[1]); hl(img, 1, 10, 64, IR[3]);
  blk(img, 1, 81, 10, 6, 3); blk(img, 55, 81, 10, 6, 3);
  return done(img); };

// ---------------------------------------------------------------- door_arch_segmental: a stone segmental arch, voussoirs alternating, springing at 64 and crowning at 72
const doorArch = () => {
  const W = 62, H = 87, img = new Img(W, H), yt = 14, cx = 31, R = (22 * 22 + 8 * 8) / 16, cyc = yt + R;
  sblocks(img, 1, 4, 60, H - 4, { seed: 5 });
  quoins(img, 1, 22, 8, 65, 2, 0, 'L'); quoins(img, 53, 22, 8, 65, 4, 0, 'R');
  for (let y = 4; y < 30; y++) for (let x = 1; x < 61; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cyc);
    if (d >= R && d < R + 9) { const a = Math.atan2(x + 0.5 - cx, cyc - (y + 0.5)), k = Math.floor((a + 2) / 0.2), f = ((a + 2) / 0.2) % 1, t = k % 2 ? 5 : 4;
      img.px(x, y, f < 0.14 ? ST[2] : d < R + 1 ? ST[t - 1] : d >= R + 8 ? ST[6] : ST[t]); } }
  for (let y = 0; y < H; y++) for (let x = 9; x < 53; x++) { const dx = x + 0.5 - cx; if (y + 0.5 > cyc - Math.sqrt(R * R - dx * dx)) img.px(x, y, 0); }
  cap(img, 1, 1, 60); vl(img, 60, 4, H - 4, ST[6]);
  return done(img); };

// shutter leaf: deal boards 6 wide, two iron straps from the hinge edge, nails
const leaf = (img, x, y, w, h, hingeRight, seed) => { boards(img, x, y, w, h, { seed, base: 2, bw: 6 }); for (const yy of [y + 5, y + h - 8]) { const sx = hingeRight ? x + w - 9 : x; rc(img, sx, yy, 9, 3, IR[2]); hl(img, sx, yy, 9, IR[4]); hl(img, sx, yy + 2, 9, IR[0]); nail(img, hingeRight ? sx + 2 : sx + 5, yy); } };
const surround = (img, x, y, jw) => { // stone jambs, a lintel above and a projecting sill below a cut at (x,y) 28 x 36
  quoins(img, x - jw, y, jw, 36, 3, 0, 'L'); quoins(img, x + 28, y, jw, 36, 4, 0, 'R'); lintel(img, x - jw - 1, y - 7, 28 + 2 * jw + 2, 7, [10, 22]); cap(img, x - jw - 1, y - 10, 28 + 2 * jw + 2);
  blk(img, x - jw - 2, y + 36, 28 + 2 * jw + 4, 5, 5); hl(img, x - jw - 1, y + 41, 28 + 2 * jw + 2, DP[1]); clear(img, x, y, 28, 36); };

// ---------------------------------------------------------------- window_shutters_open: a stone surround and sill, both plank shutters folded back flat against the wall; cut 28 x 36 -> 26 x 34
const winOpen = () => {
  const img = new Img(68, 54); leaf(img, 1, 7, 12, 40, false, 2); leaf(img, 55, 7, 12, 40, true, 6); surround(img, 20, 11, 5); return done(img); };

// ---------------------------------------------------------------- window_shutters_shut: the same surround with the leaves closed and barred across; the pane is the leaves
const winShut = () => {
  const img = new Img(44, 54); surround(img, 8, 11, 5); rc(img, 8, 11, 28, 36, DP[0]); boards(img, 9, 12, 13, 34, { seed: 3, base: 2, bw: 6 }); boards(img, 23, 12, 12, 34, { seed: 8, base: 2, bw: 6 });
  rc(img, 9, 20, 26, 3, IR[2]); hl(img, 9, 20, 26, IR[4]); hl(img, 9, 22, 26, IR[0]); rc(img, 9, 36, 26, 3, IR[2]); hl(img, 9, 36, 26, IR[4]); hl(img, 9, 38, 26, IR[0]);
  rc(img, 20, 27, 4, 3, IR[3]); hl(img, 20, 27, 4, IR[5]); nail(img, 12, 21); nail(img, 30, 37); vl(img, 22, 12, 34, DP[0]);
  return done(img); };

// ---------------------------------------------------------------- string_course: a projecting cap and one course of stretchers and headers
const stringCourse = () => { const img = new Img(64, 11); sblocks(img, 0, 3, 64, 8, { seed: 9, rim: true }); cap(img, 0, 0, 64); return img; };

// ---------------------------------------------------------------- eave_boards: a scrubbed deal fascia in two lengths, a drip bead, and blunt rafter tails under it
const eave = () => {
  const img = new Img(64, 14); timber(img, 0, 0, 64, 8, { vert: false, seed: 11, b: 2 }); vl(img, 31, 1, 7, DL[0]); vl(img, 32, 1, 7, DL[3]);
  hl(img, 0, 8, 64, DL[0]); hl(img, 0, 9, 64, DL[1]);
  for (const x of [4, 20, 36, 52]) { timber(img, x, 9, 6, 4, { seed: x, b: 2 }); }
  nail(img, 12, 3); nail(img, 46, 3); return done(img); };

// ---------------------------------------------------------------- step_edge: the nosing of a worn stone step, a lit tread, a shallow dip worn by boots, a chipped corner
const stepEdge = () => {
  const img = new Img(40, 10); blk(img, 0, 2, 22, 8, 4); blk(img, 22, 2, 18, 8, 4);
  hl(img, 0, 0, 40, ST[6]); hl(img, 0, 1, 40, ST[5]); hl(img, 12, 1, 14, ST[4]); hl(img, 14, 2, 10, ST[5]); hl(img, 16, 3, 6, ST[5]);
  rc(img, 0, 0, 2, 2, 0); img.px(2, 0, ST[4]); hl(img, 0, 9, 40, ST[1]); return img; };

// ---------------------------------------------------------------- sill_corbelled: a stone sill slab with a drip groove under it, on two stepped blunt corbels
const sill = () => {
  const img = new Img(38, 13); blk(img, 0, 0, 38, 5, 5); hl(img, 0, 5, 38, DP[1]);
  for (const x of [3, 27]) { blk(img, x, 6, 8, 3, 4); blk(img, x + 1, 9, 6, 2, 3); blk(img, x + 2, 11, 4, 2, 3); } return done(img); };

// ---------------------------------------------------------------- sentry_box_trim: the front of a deal sentry box: two posts, a flat boarded roof with a drip board, an open front onto dark back boards (nobody inside)
const sentry = () => {
  const img = new Img(50, 90); rc(img, 0, 9, 50, 81, 0);
  timber(img, 8, 9, 34, 77, { vert: true, seed: 2, b: 0 }); boards(img, 8, 9, 34, 77, { seed: 2, base: 0, bw: 6 });
  vl(img, 8, 9, 77, DP[0]); vl(img, 9, 9, 77, DP[1]); vl(img, 10, 9, 77, DP[1]);
  timber(img, 2, 9, 6, 81, { seed: 3, b: 2 }); timber(img, 42, 9, 6, 81, { seed: 4, b: 2 });
  timber(img, 0, 4, 50, 5, { vert: false, seed: 5, b: 2 }); hl(img, 0, 0, 50, DL[4]); hl(img, 0, 1, 50, DL[3]); hl(img, 0, 2, 50, DL[2]); hl(img, 0, 3, 50, DL[0]);
  rc(img, 8, 86, 34, 4, DL[1]); hl(img, 8, 86, 34, DL[3]); hl(img, 8, 89, 34, DL[0]); vl(img, 24, 86, 4, DL[0]);
  for (let k = 0; k < 4; k++) { hl(img, 8, 9 + k, 4 - k, DL[2]); hl(img, 38 + k, 9 + k, 4 - k, DL[2]); }
  blk(img, 0, 84, 8, 6, 4); blk(img, 42, 84, 8, 6, 4); band(img, 2, 40, 6, 2); band(img, 42, 62, 6, 2);
  return done(img); };

// ---------------------------------------------------------------- stable_halfdoor_frame: a full 42 x 72 doorway framed in deal posts with boarded cladding at each side and a heavy lintel; a latch keeper and a hook on the jambs for the leaf
const stable = () => {
  const img = new Img(72, 87);
  boards(img, 1, 15, 5, 72, { seed: 4, base: 2, bw: 5 }); boards(img, 66, 15, 5, 72, { seed: 7, base: 2, bw: 5 });
  timber(img, 6, 14, 8, 73, { seed: 2, b: 2 }); timber(img, 58, 14, 8, 73, { seed: 3, b: 2 });
  timber(img, 1, 3, 70, 11, { vert: false, seed: 5, b: 2 }); hl(img, 0, 0, 72, DL[4]); hl(img, 0, 1, 72, DL[3]); hl(img, 0, 2, 72, DL[0]);
  rc(img, 12, 50, 2, 8, IR[3]); hl(img, 12, 50, 2, IR[5]); rc(img, 58, 36, 3, 4, IR[2]); hl(img, 58, 36, 3, IR[4]); rc(img, 58, 56, 4, 2, IR[3]);
  blk(img, 1, 81, 13, 6, 3); blk(img, 58, 81, 13, 6, 3); nail(img, 9, 30); nail(img, 61, 70);
  return done(img); };

export const ITEMS_C = [
  D('ex_door_lintel_stone', 'Barrack door frame: quoined slate jambs, a three-stone lintel and cap; opening 42 x 72', 'wall', 68, 87, doorLintel),
  D('ex_door_frame_timber', 'Guardroom door frame: deal posts on stone footings, a beam lintel with end grain; opening 42 x 72', 'wall', 66, 87, doorTimber),
  D('ex_door_frame_studded', 'Gate-lodge door frame: oak jambs strapped in iron and studded, studded lintel; opening 42 x 72', 'wall', 66, 87, doorStudded),
  D('ex_door_arch_segmental', 'Stone segmental arch head springing at 64, crowning at 72; opening 42 wide', 'wall', 62, 87, doorArch),
  D('ex_window_shutters_open', 'Window surround and sill with both plank shutters folded back; opening 26 x 34', 'wall', 68, 54, winOpen),
  D('ex_window_shutters_shut', 'Window surround and sill with the shutters closed and barred; 26 x 34', 'wall', 44, 54, winShut),
  D('ex_string_course', 'A projecting string course of stretchers and headers with a cap', 'wall', 64, 11, stringCourse),
  D('ex_eave_boards', 'Scrubbed deal eave fascia with a drip bead and blunt rafter tails', 'wall', 64, 14, eave),
  D('ex_step_edge', 'The worn nosing of a stone step, set outside a jamb (10 high)', 'floor', 40, 10, stepEdge),
  D('ex_sill_corbelled', 'A stone window sill on two stepped corbels with a drip groove', 'wall', 38, 13, sill),
  D('ex_sentry_box_trim', 'Front of a deal sentry box: posts, boarded roof, open front onto back boards (empty)', 'floor', 50, 90, sentry),
  D('ex_stable_halfdoor_frame', 'Stable doorway frame in deal posts with boarded cladding, latch keeper and hook; opening 42 x 72', 'wall', 72, 87, stable),
];
