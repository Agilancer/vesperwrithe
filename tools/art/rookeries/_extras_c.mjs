// trim, 12: door frames (timber, corbel, batten, limewash), window frames with shutters (2), eave board, corner post, rope cleat, stair stringer, step edge, sill board.
// Doorways: the cut is 44 x 73 before the outline, which eats a pixel at each reveal and under the lintel: 42 x 72 clear. The cut runs to the foot of the picture.
// Windows: pane 26 x 34 of dark interior inside the frame. Steps stand OUTSIDE the jambs (ex_step_edge).
import { D, Img, ST, DP, IR, WD, BK, EA, FL, GR, LF, MS, LM, SV, RP, hash, idx, hl, vl, rc, over, lineC, boards, lapped, timber, lime, lath, nail, nails, ropeH, ropeV, lashing, band, moss, done, OL } from './_extras_kit.mjs';

// a rough stone footing under a jamb: two blocks, lit on top
const footing = (img, x, y, w, h, seed) => { const hh = Math.ceil(h / 2);
  for (let k = 0; k < 2; k++) { const yy = y + k * hh, n = k ? h - hh : hh, t = 1 + (hash(k, seed, 1) > 0.5 ? 1 : 0);
    for (let j = 0; j < n; j++) for (let i = 0; i < w; i++) { let c = LM[t]; if (j === 0) c = LM[t + 2]; else if (i === w - 1) c = LM[t + 1]; else if (i === 0 || j === n - 1) c = LM[t - 1]; img.px(x + i, yy + j, c); } }
  hl(img, x + 1, y + hh - 1, w - 2, LM[0]); };
// a rain streak down timber: 1 wide, 8..14 long, a step darker
const streak = (img, x, y, len, c) => { vl(img, x, y, len, c); };

// ---------------------------------------------------------------- door_frame_timber: two squared posts on stone pads, a heavy lintel beam with a drip board over it. Cut 44 x 73 -> 42 x 72.
const doorTimber = () => {
  const W = 62, H = 87, img = new Img(W, H);
  timber(img, 1, 14, 8, 66, { seed: 3, b: 2 }); timber(img, 53, 14, 8, 66, { seed: 5, b: 2 });
  footing(img, 0, 80, 10, 7, 4); footing(img, 52, 80, 10, 7, 6);
  timber(img, 0, 3, 62, 11, { vert: false, seed: 8, b: 2 });
  // the drip board: thin, projecting, lit on top, shaded under
  rc(img, 0, 0, 62, 3, SV[3]); hl(img, 0, 0, 62, SV[5]); hl(img, 0, 2, 62, SV[0]);
  // lintel details: a mortise shadow where each post tenons in, pegs, a check in the beam
  for (const x of [9, 52]) { vl(img, x, 4, 10, SV[0]); } nail(img, 3, 8); nail(img, 56, 8); nail(img, 3, 30); nail(img, 56, 56);
  hl(img, 20, 8, 7, SV[1]); hl(img, 38, 6, 5, SV[1]);
  streak(img, 4, 36, 10, SV[1]); streak(img, 57, 20, 12, SV[1]); streak(img, 5, 52, 8, SV[4]);
  moss(img, 1, 78, 3);
  return done(img); };

// ---------------------------------------------------------------- door_frame_corbel: rubble jambs, a plank lintel carried on stepped stone corbels. Cut 44 x 73.
const rubble = (img, x, y0, w, h, seed) => { let y = y0; let k = 0;
  while (y < y0 + h) { const bh = 8 + Math.floor(hash(k, seed, 1) * 6), hh = Math.min(bh, y0 + h - y), t = 1 + (hash(k, seed, 3) > 0.6 ? 1 : 0);
    for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) { let c = LM[t]; if (j === 0) c = LM[t + 2]; else if (j === hh - 1) c = LM[t - 1]; else if (i === w - 1) c = LM[t + 1]; else if (i === 0) c = LM[t - 1];
      if (j > 1 && j < hh - 2 && hash(i >> 1, (j + k * 3) >> 1, seed) > 0.9) c = LM[t - 1]; img.px(x + i, y + j, c); }
    y += hh; k++; } };
const doorCorbel = () => {
  const W = 68, H = 92, img = new Img(W, H);
  rubble(img, 4, 20, 8, 72, 3); rubble(img, 56, 20, 8, 72, 7);
  // corbels: a top step reaching 3 beyond the jamb, a lower step 2, each a block
  for (const [x0, x1] of [[1, 11], [57, 67]]) { rc(img, x0, 12, x1 - x0 + 1, 4, LM[2]); hl(img, x0, 12, x1 - x0 + 1, LM[4]); hl(img, x0, 15, x1 - x0 + 1, LM[0]); rc(img, x0 + 1, 16, x1 - x0 - 1, 4, LM[1]); hl(img, x0 + 1, 16, x1 - x0 - 1, LM[3]); hl(img, x0 + 1, 19, x1 - x0 - 1, LM[0]); }
  vl(img, 11, 12, 8, LM[0]); vl(img, 67, 12, 8, LM[3]);
  // the lintel: one wide oak plank on edge, 11 high, grain along it, resting on the corbels
  lapped(img, 12, 12, 44, 7, { seed: 13, base: 2, bh: 7 });                  // the head board under the lintel between the corbels
  timber(img, 0, 2, 68, 10, { vert: false, seed: 11, b: 2 }); hl(img, 0, 11, 68, SV[0]);
  nails(img, 4, 6, 2, 3); nails(img, 58, 6, 2, 3); hl(img, 24, 5, 9, SV[1]); hl(img, 42, 8, 6, SV[1]);
  streak(img, 14, 13, 5, SV[1]);
  // stone feet
  rc(img, 4, 86, 8, 6, LM[2]); hl(img, 4, 86, 8, LM[4]); rc(img, 56, 86, 8, 6, LM[2]); hl(img, 56, 86, 8, LM[4]); vl(img, 63, 87, 5, LM[3]);
  moss(img, 5, 90, 3); moss(img, 58, 91, 3, 1);
  return done(img); };

// ---------------------------------------------------------------- door_frame_batten: a shack's surround: a pair of boards each side, a head of two lapped boards, a tarred drip board with a lip. Cut 44 x 73.
const doorBatten = () => {
  const W = 62, H = 88, img = new Img(W, H);
  for (const [x, s] of [[1, 2], [53, 4]]) { boards(img, x, 15, 8, 73, { seed: s, base: 2, batten: false, bw: 4 }); }
  // head: two lapped boards
  lapped(img, 0, 6, 62, 9, { seed: 6, base: 2, bh: 5, rim: true });
  // the drip board: tarred, black, a rolled lip
  rc(img, 0, 0, 62, 6, BK[0]); hl(img, 0, 0, 62, BK[3]); hl(img, 0, 1, 62, BK[2]); hl(img, 0, 4, 62, DP[0]); hl(img, 0, 5, 62, DP[1]);
  for (let x = 6; x < 62; x += 14) hl(img, x, 2, 5, BK[1]);
  // a tin patch over the left jamb head, rust at its nails
  rc(img, 1, 12, 8, 7, IR[2]); hl(img, 1, 12, 8, IR[4]); vl(img, 8, 13, 6, IR[3]); hl(img, 1, 18, 8, IR[0]); nail(img, 2, 14); nail(img, 6, 16); rc(img, 3, 17, 2, 2, EA[3]);
  // a stub of a batten across the right jamb and a rope tie round the left
  rc(img, 53, 36, 8, 3, SV[3]); hl(img, 53, 36, 8, SV[5]); nail(img, 56, 37);
  ropeH(img, 1, 46, 8); ropeH(img, 1, 49, 8);
  rc(img, 0, 83, 9, 5, SV[1]); hl(img, 0, 83, 9, SV[3]); rc(img, 53, 83, 9, 5, SV[1]); hl(img, 53, 83, 9, SV[3]);
  return done(img); };

// ---------------------------------------------------------------- door_frame_limewash: plastered reveals, thick and lime-washed, flaking to lath at the corners; a plain oak head beam. Cut 44 x 73.
const doorLime = () => {
  const W = 64, H = 88, img = new Img(W, H);
  lime(img, 1, 14, 9, 74, { seed: 2, base: 2, rim: false }); lime(img, 54, 14, 9, 74, { seed: 5, base: 2 });
  vl(img, 9, 15, 73, LM[4]); vl(img, 62, 15, 73, LM[4]);                    // the lit right reveal of each
  vl(img, 1, 15, 73, LM[1]); vl(img, 54, 15, 73, LM[1]);
  // spalls: lath through the plaster at the foot of the left jamb and the head of the right
  lath(img, 2, 62, 6, 12, { seed: 3 }); lath(img, 56, 20, 6, 10, { seed: 4 });
  hl(img, 2, 61, 6, LM[1]); hl(img, 56, 19, 6, LM[1]); hl(img, 2, 74, 6, LM[1]); hl(img, 56, 30, 6, LM[1]);
  // a stone pad foot
  rc(img, 0, 83, 10, 5, LM[1]); hl(img, 0, 83, 10, LM[3]); rc(img, 54, 83, 10, 5, LM[1]); hl(img, 54, 83, 10, LM[3]);
  // the head beam, wider than the jambs
  timber(img, 0, 3, 64, 12, { vert: false, seed: 14, b: 2 }); hl(img, 0, 2, 64, SV[1]); hl(img, 1, 1, 62, SV[0]);
  nail(img, 4, 8); nail(img, 58, 8); hl(img, 26, 7, 8, SV[1]);
  return done(img); };

// ---------------------------------------------------------------- window_shuttered_open: a board frame, pane of dark with a rag across its lower half, one shutter leaf hooked open beside it. Pane 26 x 34.
const shutterLeaf = (img, x, y, w, h, seed, open = true) => {
  boards(img, x, y, w, h, { seed, base: 2, batten: false, bw: Math.ceil(w / 2) });
  // two cross battens and a strap hinge each, a latch
  for (const by of [y + 4, y + h - 8]) { rc(img, x, by, w, 4, SV[3]); hl(img, x, by, w, SV[5]); hl(img, x, by + 3, w, SV[0]); nail(img, x + 2, by + 1); nail(img, x + w - 4, by + 1); }
  for (const hy of [y + 5, y + h - 7]) { rc(img, open ? x + w - 6 : x, hy, 6, 2, IR[2]); hl(img, open ? x + w - 6 : x, hy, 6, IR[4]); }
  vl(img, x + w - 1, y, h, SV[4]); };
const winOpen = () => {
  const W = 56, H = 48, img = new Img(W, H), px0 = 17, py0 = 5;                     // pane at 17..42 x 5..38
  shutterLeaf(img, 1, 3, 13, 40, 5, true);
  // the frame
  rc(img, px0 - 4, py0 - 4, 34, 4, SV[3]); hl(img, px0 - 4, py0 - 4, 34, SV[5]); hl(img, px0 - 4, py0 - 1, 34, SV[0]);
  rc(img, px0 - 4, py0, 4, 34, SV[2]); rc(img, px0 + 26, py0, 4, 34, SV[3]); vl(img, px0 + 29, py0, 34, SV[5]); vl(img, px0 - 4, py0, 34, SV[1]);
  rc(img, px0 - 4, py0 + 34, 36, 4, SV[3]); hl(img, px0 - 4, py0 + 34, 36, SV[5]); hl(img, px0 - 4, py0 + 37, 36, SV[0]);   // the sill, projecting 2 beyond
  // the pane: dark room, a sagging rag curtain over the lower half, a cross glazing bar
  rc(img, px0, py0, 26, 34, DP[0]); rc(img, px0 + 3, py0 + 20, 8, 10, DP[1]); rc(img, px0 + 15, py0 + 20, 8, 10, DP[1]);
  // a rag swagged from a rod across the head of the pane: a sagging hem, two soft folds
  for (let i = 0; i < 26; i++) { const hem = 7 + Math.round(5 * Math.sin(Math.PI * (i + 0.5) / 26)), f = (i + 2) % 12;
    for (let j = 0; j <= hem; j++) img.px(px0 + i, py0 + j, j === hem ? LM[0] : f < 2 ? LM[0] : f > 8 ? LM[3] : LM[2]); }
  hl(img, px0, py0, 26, LM[3]);
  rc(img, px0, py0 + 17, 26, 2, SV[2]); hl(img, px0, py0 + 17, 26, SV[4]);          // the transom bar
  vl(img, px0 + 12, py0 + 19, 15, SV[2]); vl(img, px0 + 13, py0 + 19, 15, SV[4]);
  // a hook for the open leaf on the wall at its foot, rain run under the sill
  rc(img, 12, 20, 3, 2, IR[3]); streak(img, px0 + 5, py0 + 38, 5, SV[1]); streak(img, px0 + 20, py0 + 38, 7, SV[1]);
  return done(img); };

// ---------------------------------------------------------------- window_shuttered_shut: both leaves closed over a window, a lit slit between them (the light is the game's flame point). Pane 26 x 34.
const winShut = () => {
  const W = 38, H = 46, img = new Img(W, H);
  rc(img, 0, 0, 38, 4, SV[3]); hl(img, 0, 0, 38, SV[5]); hl(img, 0, 3, 38, SV[0]);
  rc(img, 0, 4, 5, 34, SV[2]); rc(img, 33, 4, 5, 34, SV[3]); vl(img, 37, 4, 34, SV[5]); vl(img, 0, 4, 34, SV[1]);
  rc(img, 0, 38, 38, 5, SV[3]); hl(img, 0, 38, 38, SV[5]); hl(img, 0, 42, 38, SV[0]);
  // two leaves, 13 wide, a slit of 0..2 between them, the right one a hair proud
  shutterLeaf(img, 5, 4, 13, 34, 9, false); shutterLeaf(img, 20, 4, 13, 34, 11, true);
  rc(img, 18, 4, 2, 34, DP[0]); vl(img, 18, 15, 9, FL[0]); vl(img, 19, 17, 5, FL[1]);   // the lit slit, dim ember
  // a wooden latch bar across both
  rc(img, 12, 20, 14, 2, SV[4]); hl(img, 12, 20, 14, SV[5]); nail(img, 14, 21); nail(img, 23, 21);
  rc(img, 6, 40, 3, 2, GR[1]); streak(img, 24, 43, 3, SV[1]);
  return done(img); };

// ---------------------------------------------------------------- eave_board: a bargeboard / eave board, a tarred drip lip and a lead gutter with two brackets
const eaveBoard = () => {
  const W = 72, H = 16, img = new Img(W, H);
  rc(img, 0, 0, W, 3, BK[0]); hl(img, 0, 0, W, BK[3]); hl(img, 0, 2, W, DP[0]);                // tarpaper edge
  lapped(img, 0, 3, W, 7, { seed: 2, base: 2, bh: 7, rim: false }); nails(img, 4, 5, 12, 6);
  for (let i = 0; i < W; i++) { img.px(i, 10, i % 3 === 0 ? IR[5] : IR[4]); img.px(i, 11, IR[3]); img.px(i, 12, IR[2]); img.px(i, 13, IR[1]); }
  for (const x of [12, 40, 62]) { rc(img, x, 11, 2, 4, IR[3]); hl(img, x, 11, 2, IR[5]); }
  moss(img, 24, 13, 5, 1); moss(img, 50, 13, 3, 1); streak(img, 30, 14, 2, SV[1]);
  return done(img); };

// ---------------------------------------------------------------- corner_post: a tenement corner post, 12 wide, with a stone footing, a strap, a chamfered top and the board ends butted to it on the left
const cornerPost = () => {
  const W = 16, H = 72, img = new Img(W, H);
  boards(img, 0, 6, 4, 60, { seed: 3, base: 1, batten: false, bw: 4 });
  timber(img, 3, 0, 12, 72, { seed: 6, b: 2 }); vl(img, 3, 0, 72, SV[0]);
  // chamfers: a lit arris down the right and a stop at the foot and head
  vl(img, 13, 1, 70, SV[5]); hl(img, 4, 1, 9, SV[4]);
  for (const y of [14, 50]) band(img, 3, y, 12, 3);
  nail(img, 6, 26); nail(img, 6, 36); hl(img, 8, 30, 3, SV[1]); streak(img, 9, 40, 9, SV[1]); streak(img, 6, 56, 6, SV[1]);
  footing(img, 1, 64, 14, 8, 2); moss(img, 3, 70, 4, 1);
  return done(img); };

// ---------------------------------------------------------------- rope_cleat: a wooden cleat bolted to a wall board, a rope made fast to it in a figure of eight, the end hanging in a coil
const ropeCleat = () => {
  const W = 24, H = 28, img = new Img(W, H);
  rc(img, 3, 2, 18, 4, SV[3]); hl(img, 3, 2, 18, SV[5]); hl(img, 3, 5, 18, SV[0]); rc(img, 1, 3, 3, 2, SV[2]); rc(img, 20, 3, 3, 2, SV[2]);   // horn-ended cleat
  rc(img, 10, 6, 5, 2, IR[2]); hl(img, 10, 6, 5, IR[4]);
  // the rope comes down from the left, crosses over the cleat twice in a figure of eight and falls in a loose coil
  const rp = (x0, y0, x1, y1, c) => { lineC(img, x0, y0, x1, y1, c, 2); };
  rp(6, 0, 6, 3, RP[3]); rp(6, 3, 18, 7, RP[4]); rp(18, 3, 6, 7, RP[2]); rp(6, 7, 6, 9, RP[3]);
  rp(6, 9, 10, 16, RP[3]); rp(10, 16, 8, 24, RP[2]);
  for (let k = 0; k < 4; k++) hl(img, 9 - (k & 1), 10 + k * 4, 5, RP[k % 2 ? 1 : 4]);
  rc(img, 8, 20, 10, 6, RP[1]); hl(img, 8, 20, 10, RP[4]); hl(img, 9, 22, 8, RP[3]); hl(img, 8, 24, 10, RP[0]); rc(img, 11, 22, 4, 2, RP[0]);
  return done(img); };

// ---------------------------------------------------------------- stair_stringer: the cut stringer of an outside stair, three treads on lashed posts, rise 16 per step
const stringer = () => {
  const W = 56, H = 52, img = new Img(W, H);
  timber(img, 1, 0, 5, 52, { seed: 2, b: 2 }); timber(img, 51, 4, 5, 48, { seed: 3, b: 2 });
  for (let s = 0; s < 3; s++) { const x0 = 6 + s * 15, y0 = 36 - s * 16, xe = s === 2 ? 51 : x0 + 15;
    // the stringer board under the treads: a stepped ribbon 8 deep, its cut ends dark, its edge lit
    for (let x = x0; x < xe; x++) for (let j = 0; j < 9; j++) img.px(x, y0 + 3 + j, j === 0 ? SV[4] : j === 8 ? SV[0] : x === x0 ? SV[1] : SV[2]);
    // the riser board, 2 thick, in shade, from the tread of this step down to the tread below
    if (s > 0) for (let j = 0; j < 16; j++) { img.px(x0, y0 + 3 + j, SV[1]); img.px(x0 + 1, y0 + 3 + j, SV[0]); }
    // the tread plank, 3 thick, proud of the riser by 2, lit on top
    rc(img, x0 - 1, y0, xe - x0 + 2 - (s === 2 ? 1 : 0), 3, SV[3]); hl(img, x0 - 1, y0, xe - x0 + 2 - (s === 2 ? 1 : 0), SV[5]); hl(img, x0 - 1, y0 + 2, xe - x0 + 2 - (s === 2 ? 1 : 0), SV[0]); nail(img, x0 + 3, y0 + 1); }
  // the stringer ties down to the post foot
  for (let x = 6; x < 10; x++) for (let j = 12; j < 20; j++) img.px(x, 36 + j, SV[1]);
  lashing(img, 1, 44, 5, 3); lashing(img, 51, 30, 5, 3);
  vl(img, 5, 1, 50, SV[5]);
  return done(img); };

// ---------------------------------------------------------------- step_edge: the worn nosing of a plank step, dished in the middle, nails, a bevel of wet
const stepEdge = () => {
  const W = 34, H = 9, img = new Img(W, H);
  for (let i = 0; i < W; i++) { const dish = Math.round(1.4 * Math.sin(Math.PI * (i + 1) / (W + 1))); for (let j = 0; j < H; j++) { let t = 2; if (j <= dish) continue; if (j === dish + 1) t = 5; else if (j === dish + 2) t = 4; else if (j === H - 1) t = 0; else if (j > H - 3) t = 1;
    img.px(i, j, SV[Math.min(5, t)]); } }
  nails(img, 3, 4, 2, 24); hl(img, 10, 5, 8, SV[1]); hl(img, 22, 6, 5, SV[1]); hl(img, 13, 3, 6, SV[3]);
  return done(img); };

// ---------------------------------------------------------------- sill_board: a window sill, a weathered board on two small corbel blocks, drip groove, rain runs, a pot ring stain
const sillBoard = () => {
  const W = 38, H = 12, img = new Img(W, H);
  rc(img, 0, 0, W, 4, SV[3]); hl(img, 0, 0, W, SV[5]); hl(img, 0, 1, W, SV[4]); hl(img, 0, 3, W, SV[0]);
  for (const x of [4, 28]) { rc(img, x, 4, 6, 6, SV[2]); hl(img, x, 4, 6, SV[1]); vl(img, x + 5, 5, 5, SV[4]); hl(img, x + 1, 9, 5, SV[0]); }
  hl(img, 14, 6, 10, SV[0]); hl(img, 14, 7, 10, SV[1]); streak(img, 12, 4, 6, SV[1]); streak(img, 26, 4, 7, SV[1]);
  moss(img, 16, 3, 3, 1);
  return done(img); };

export const ITEMS_C = [
  D('ex_door_frame_timber', 'Tenement door frame: two squared posts on stone pads, a heavy lintel beam, a drip board; opening 42 x 72', 'wall', 62, 87, doorTimber),
  D('ex_door_frame_corbel', 'Door frame of rubble jambs with stepped stone corbels carrying an oak plank lintel; opening 42 x 72', 'wall', 68, 92, doorCorbel),
  D('ex_door_frame_batten', 'Shack door surround of rough boards, lapped head, tarred drip board and a tin patch; opening 42 x 72', 'wall', 62, 88, doorBatten),
  D('ex_door_frame_limewash', 'Door frame of thick lime-washed reveals flaking to lath, an oak head beam; opening 42 x 72', 'wall', 64, 88, doorLime),
  D('ex_window_shuttered_open', 'Board window frame with a sill, a rag across the pane and one shutter leaf hooked open at its side; pane 26 x 34', 'wall', 56, 48, winOpen),
  D('ex_window_shuttered_shut', 'Window frame with both shutter leaves barred shut, a dim slit of light between them; pane 26 x 34', 'wall', 38, 46, winShut),
  D('ex_eave_board', 'Eave board: tarred edge, lapped fascia, a half-round lead gutter on three brackets', 'wall', 72, 16, eaveBoard),
  D('ex_corner_post', 'Tenement corner post on a stone footing, strapped, with the wall boards butting to it', 'wall', 16, 72, cornerPost),
  D('ex_rope_cleat', 'Horned wooden cleat bolted to a board, a rope made fast to it and the end coiled', 'wall', 24, 28, ropeCleat),
  D('ex_stair_stringer', 'Stringer of an outside stair: three notched treads between lashed posts, rise 16', 'floor', 56, 52, stringer),
  D('ex_step_edge', 'Worn plank step nosing, dished in the middle, nailed', 'floor', 34, 9, stepEdge),
  D('ex_sill_board', 'Window sill board on two corbel blocks with a drip groove and rain runs', 'wall', 38, 12, sillBoard),
];
