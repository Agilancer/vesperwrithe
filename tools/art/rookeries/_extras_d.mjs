// columns and posts, 6 (at floor, 100..130 tall): a lashed pole, a rope-bridge anchor post, a timber post, a chimney stack foot, a lamp post (flame), a washing pole.
import { D, Img, ST, DP, IR, WD, BK, EA, FL, GR, LF, LM, MD, RP, SV, HL, hash, idx, hl, vl, rc, over, lineC, nail, nails, timber, lashing, ropeH, ropeV, band, moss, done } from './_extras_kit.mjs';

// a round pole, banded across its width: dark west, lit east; checks along it
const pole = (img, x, y, w, h, seed = 1, R = SV, b = 2) => {
  for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, t = u < 0.22 ? b - 1 : u < 0.5 ? b : u < 0.78 ? b + 1 : b + 2;
    for (let j = 0; j < h; j++) img.px(x + i, y + j, idx(R, i === w - 1 && w > 3 ? t + 1 : t)); }
  const n = Math.max(1, Math.round(h / 16));
  for (let k = 0; k < n; k++) { const L = 3 + Math.floor(hash(k, seed, 3) * 5), gx = 1 + Math.floor(hash(k, seed, 1) * Math.max(1, w - 3)), gy = Math.floor(hash(k, seed, 2) * Math.max(1, h - L)); vl(img, x + gx, y + gy, L, idx(R, b - 2)); }
  hl(img, x, y, w, idx(R, b + 2)); };
// a stone footing course under a post
const base = (img, x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, j === 0 ? LM[4] : i === w - 1 ? LM[3] : j === h - 1 ? LM[0] : i === 0 ? LM[1] : LM[2]); hl(img, x + 2, y + 2, w - 4, LM[1]); };

// ---------------------------------------------------------------- lashed_pole: an upright pole with a ledger lashed across it, the lashings crossed, the ends of rope left to hang; the foot wedged in a stone footing
const lashedPole = () => {
  const W = 20, H = 116, img = new Img(W, H);
  pole(img, 6, 0, 7, 110, 3); rc(img, 6, 0, 7, 2, SV[4]);
  pole(img, 0, 64, 20, 6, 5, SV, 2);                                  // placeholder replaced below
  for (let i = 0; i < 20; i++) for (let j = 64; j < 70; j++) img.px(i, j, idx(SV, j === 64 ? 4 : j === 69 ? 0 : j === 65 ? 3 : 2) );
  vl(img, 19, 65, 4, SV[5]); rc(img, 6, 62, 7, 10, SV[2]);            // the upright passes in front of the ledger
  for (let j = 62; j < 72; j++) { img.px(6, j, SV[1]); img.px(7, j, SV[2]); img.px(10, j, SV[3]); img.px(11, j, SV[4]); img.px(12, j, SV[5]); }
  // two crossed turns of rope over the join, and a frapping turn
  lashing(img, 5, 62, 9, 5); lineC(img, 5, 62, 13, 70, RP[2]); lineC(img, 13, 62, 5, 70, RP[4]);
  img.px(14, 70, RP[3]); vl(img, 14, 71, 8, RP[3]); vl(img, 15, 71, 5, RP[1]);                 // the tail
  lashing(img, 6, 20, 7, 3); lashing(img, 6, 36, 7, 3);                                         // a spare binding where a second ledger once was
  rc(img, 4, 108, 12, 8, LM[2]); hl(img, 4, 108, 12, LM[4]); vl(img, 15, 109, 7, LM[3]); hl(img, 5, 112, 8, LM[1]); hl(img, 4, 115, 12, LM[0]);
  rc(img, 2, 112, 5, 4, LM[1]); hl(img, 2, 112, 5, LM[3]);
  moss(img, 5, 113, 3, 1);
  return done(img); };

// ---------------------------------------------------------------- bridge_anchor_post: a stout post, its head notched with a saddle, two bridge ropes wrapped three turns and hitched, running off right; an iron ring and a cairn
const anchorPost = () => {
  const W = 24, H = 104, img = new Img(W, H);
  timber(img, 2, 6, 12, 90, { seed: 4, b: 2 });
  // the head: a step cut for the rope saddle and the stub of a through-tenon
  rc(img, 2, 0, 12, 6, SV[2]); rc(img, 6, 0, 4, 3, DP[0]); hl(img, 2, 0, 4, SV[4]); hl(img, 10, 0, 4, SV[4]); vl(img, 13, 0, 6, SV[5]); hl(img, 6, 3, 4, SV[0]);
  // the wraps: three turns each of two ropes on the post at 16 and 30, then each rope leaves to the right and sags a little (stepped runs)
  for (const y0 of [14, 30]) { for (let k = 0; k < 3; k++) { hl(img, 1, y0 + k * 2, 14, k % 2 ? RP[3] : RP[4]); hl(img, 1, y0 + k * 2 + 1, 14, RP[1]); img.px(14, y0 + k * 2, RP[4]); } }
  const run = (y0, y1) => { for (let x = 15; x < 24; x++) { const yy = y0 + Math.round((y1 - y0) * (x - 15) / 8); img.px(x, yy, RP[4]); img.px(x, yy + 1, RP[2]); } };
  run(15, 19); run(31, 35);
  // the rope that ties the two together and a hitch knot
  rc(img, 14, 22, 3, 3, RP[2]); hl(img, 14, 22, 3, RP[4]); vl(img, 8, 20, 10, RP[2]);
  // an iron ring on a staple for a hand-line
  rc(img, 6, 50, 3, 3, IR[2]); hl(img, 6, 50, 3, IR[4]);
  for (const [dx, dy] of [[1, 0], [2, 0], [3, 1], [3, 2], [3, 3], [2, 4], [1, 4], [0, 3], [0, 2], [0, 1]]) img.px(6 + dx, 53 + dy, dx > 1 ? IR[5] : IR[3]);
  band(img, 2, 70, 12, 2); nail(img, 5, 44); nail(img, 9, 80);
  // the cairn: three stones heaped round the foot
  rc(img, 0, 96, 22, 8, LM[2]); hl(img, 0, 97, 22, LM[4]); hl(img, 0, 96, 6, LM[3]);
  rc(img, 6, 92, 12, 5, LM[1]); hl(img, 6, 92, 12, LM[3]); hl(img, 12, 100, 8, LM[0]); vl(img, 11, 98, 6, LM[0]); vl(img, 21, 97, 7, LM[3]);
  moss(img, 3, 102, 4, 1);
  return done(img); };

// ---------------------------------------------------------------- timber_post: a squared post, a cap board with two stub knee braces, a stone pad, chamfered in the middle
const timberPost = () => {
  const W = 24, H = 112, img = new Img(W, H);
  timber(img, 6, 8, 12, 94, { seed: 7, b: 2 }); vl(img, 17, 10, 90, SV[5]);
  // the head: a 3 high cap board wider than the post, and two stub braces stepped down from it
  rc(img, 0, 0, 24, 4, SV[3]); hl(img, 0, 0, 24, SV[5]); hl(img, 0, 3, 24, SV[0]); vl(img, 23, 1, 3, SV[4]);
  rc(img, 4, 4, 16, 4, SV[1]); hl(img, 4, 4, 16, SV[3]);
  for (const x of [3, 18]) { rc(img, x, 8, 4, 6, SV[2]); hl(img, x, 8, 4, SV[4]); hl(img, x, 13, 4, SV[0]); vl(img, x + 3, 9, 5, x > 10 ? SV[5] : SV[3]); }
  nail(img, 8, 5); nail(img, 14, 5); nails(img, 2, 1, 2, 18);
  // a chamfered stop mid-post: the arris cut away between two stops
  for (const y of [40, 66]) { hl(img, 6, y, 12, SV[0]); hl(img, 6, y + 1, 12, SV[4]); }
  vl(img, 6, 42, 24, SV[2]);
  band(img, 6, 24, 12, 2); nail(img, 12, 90); hl(img, 9, 56, 3, SV[0]);
  rc(img, 2, 102, 20, 10, LM[2]); hl(img, 2, 102, 20, LM[4]); vl(img, 21, 103, 9, LM[3]); hl(img, 3, 106, 12, LM[1]); hl(img, 2, 111, 20, LM[0]); moss(img, 4, 109, 4, 1);
  return done(img); };

// ---------------------------------------------------------------- chimney_stack_foot: a brick stack rising from a stepped base, courses of 6, a corbelled neck, a cast iron clean-out door, a patch of repair in lime
const brick = (img, x, y, w, h, o = {}) => {
  const L = o.L ?? 13, ch = 6, seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const c = Math.floor((y0 => j)(0) / ch), jy = j % ch, off = (c % 2) * Math.floor(L / 2), u = i + off + L * 4, bx0 = Math.floor(u / L), jx = u % L, r = hash(bx0, c, seed), t = r < 0.3 ? 1 : r < 0.75 ? 2 : 3;
    let col; if (jy === ch - 1 || jx === 0) col = HL[1]; else if (jy === 0) col = idx(EA, t + 1); else col = idx(EA, t);
    if (i === w - 1 && jy !== ch - 1) col = idx(EA, 5); img.px(x + i, y + j, col); } };
const chimney = () => {
  const W = 36, H = 122, img = new Img(W, H);
  brick(img, 7, 0, 22, 78, { seed: 3 });                           // the shaft, 22 wide
  // corbel steps: 22 -> 26 -> 30 -> 34 at the neck, each a course of headers
  for (const [x0, w, y0] of [[5, 26, 78], [3, 30, 84], [1, 34, 90]]) { brick(img, x0, y0, w, 6, { seed: y0 }); hl(img, x0, y0, w, EA[5]); hl(img, x0, y0 + 5, w, DP[0]); }
  brick(img, 1, 96, 34, 26, { seed: 9 });                           // the base
  hl(img, 1, 96, 34, EA[5]); hl(img, 1, 121, 34, DP[0]); hl(img, 0, 90, 1, DP[0]);
  // a cast iron clean-out door set in the base: a plate, a hinge strap and a latch
  rc(img, 11, 104, 12, 14, IR[2]); hl(img, 11, 104, 12, IR[4]); vl(img, 22, 105, 13, IR[3]); hl(img, 11, 117, 12, IR[0]); vl(img, 11, 105, 13, IR[1]);
  rc(img, 13, 107, 8, 2, IR[3]); nail(img, 14, 112); nail(img, 18, 112); rc(img, 19, 110, 2, 3, IR[5]);
  // soot above the door and a small lime repair on the shaft, ragged at its edges
  rc(img, 10, 99, 14, 4, DP[1]); hl(img, 12, 98, 10, EA[0]);
  for (const [x, y, w, h] of [[10, 40, 9, 8], [12, 38, 5, 2], [14, 48, 4, 2]]) { rc(img, x, y, w, h, LM[2]); hl(img, x, y, w, LM[3]); vl(img, x + w - 1, y + 1, h - 1, LM[3]); hl(img, x, y + h - 1, w, LM[0]); }
  vl(img, 29, 0, 78, EA[5]);
  return done(img); };

// ---------------------------------------------------------------- lamp_post: a slim iron post on a stone plinth, a ladder-rest crossbar, a glazed lantern box on top with a cap; flame inside. Lowest edge of the lantern 94 over the floor.
const lampPost = () => {
  const W = 28, H = 128, img = new Img(W, H), cx = 14;
  // plinth and post (6 wide iron)
  rc(img, 6, 116, 16, 12, LM[2]); hl(img, 6, 116, 16, LM[4]); vl(img, 21, 117, 11, LM[3]); hl(img, 7, 121, 12, LM[1]); hl(img, 6, 127, 16, LM[0]);
  rc(img, 10, 112, 8, 4, IR[2]); hl(img, 10, 112, 8, IR[4]);
  for (let j = 34; j < 112; j++) { img.px(11, j, IR[1]); img.px(12, j, IR[2]); img.px(13, j, IR[3]); img.px(14, j, IR[3]); img.px(15, j, IR[4]); img.px(16, j, IR[5]); }
  for (const y of [60, 92, 108]) band(img, 10, y, 8, 3);
  // the ladder rest: a crossbar with a knob at each end, through the post
  rc(img, 4, 44, 20, 2, IR[3]); hl(img, 4, 44, 20, IR[5]); for (const x of [2, 24]) { rc(img, x, 43, 3, 4, IR[4]); hl(img, x, 43, 3, IR[5]); }
  // a collar and the lantern cradle at 34
  rc(img, 8, 32, 12, 3, IR[3]); hl(img, 8, 32, 12, IR[5]); hl(img, 8, 34, 12, IR[0]);
  // the lantern: an iron frame 12 wide, glazed on all four panes (dark glass reading as a pane), a pyramid cap and a ring
  rc(img, 8, 18, 12, 14, DP[0]); rc(img, 9, 19, 10, 12, DP[1]); vl(img, 8, 18, 14, IR[2]); vl(img, 19, 18, 14, IR[4]); vl(img, 14, 18, 14, IR[2]); hl(img, 8, 18, 12, IR[4]); hl(img, 8, 31, 12, IR[1]);
  hl(img, 9, 19, 5, ST[3]); vl(img, 17, 20, 4, ST[3]);
  for (let k = 0; k < 6; k++) { rc(img, 7 + k, 12 + k, 14 - 2 * k, 1, k < 2 ? IR[5] : IR[4]); }
  for (let k = 0; k < 6; k++) { rc(img, 7 + k, 12 + k, 1, 1, IR[2]); rc(img, 20 - k, 12 + k, 1, 1, IR[5]); }
  rc(img, 13, 6, 2, 6, IR[3]); hl(img, 12, 4, 4, IR[4]); hl(img, 13, 3, 2, IR[5]);
  rc(img, 6, 31, 16, 2, IR[3]); hl(img, 6, 31, 16, IR[4]);
  return { img: done(img), flames: [[14, 26]] }; };

// ---------------------------------------------------------------- washing_pole: a slim pole with a forked head (a natural Y), a cord's end tied round one prong and the loop left hanging, the foot wedged in a heap of stones
const washPole = () => {
  const W = 22, H = 120, img = new Img(W, H);
  pole(img, 8, 14, 5, 94, 6);
  // the fork: two prongs splayed from the head of the pole, each 3 wide, in stepped runs
  for (let k = 0; k < 14; k++) { const j = 14 - k, lx = 8 - Math.round(k * 0.38), rx = 10 + Math.round(k * 0.5);
    rc(img, lx, j, 3, 1, k % 4 === 0 ? SV[0] : SV[1]); rc(img, rx, j, 3, 1, SV[3]); img.px(rx + 2, j, SV[5]); }
  rc(img, 2, 0, 4, 2, SV[2]); hl(img, 2, 0, 4, SV[4]); rc(img, 15, 0, 4, 2, SV[4]); hl(img, 15, 0, 4, SV[5]);
  // cord tied round the right prong: three turns, the line running off to the right in a gentle sag
  for (let k = 0; k < 3; k++) hl(img, 15, 4 + k * 2, 5, k % 2 ? RP[3] : RP[4]);
  for (let i = 20; i < 22; i++) { img.px(i, 6 + (i - 20), RP[4]); img.px(i, 7 + (i - 20), RP[2]); }
  // a peg whittled into the pole as a rope hook at 50
  rc(img, 13, 48, 4, 2, SV[3]); hl(img, 13, 48, 4, SV[5]);
  lashing(img, 8, 62, 5, 3);
  // the stone heap holding the foot
  rc(img, 1, 108, 20, 12, LM[2]); hl(img, 4, 106, 14, LM[3]); hl(img, 1, 108, 20, LM[4]); hl(img, 6, 104, 8, LM[3]);
  rc(img, 6, 106, 4, 2, LM[1]); hl(img, 3, 113, 14, LM[1]); vl(img, 20, 109, 11, LM[3]); hl(img, 1, 119, 20, LM[0]); vl(img, 9, 114, 6, LM[0]); vl(img, 14, 110, 6, LM[0]);
  return done(img); };

export const ITEMS_D = [
  D('ex_lashed_pole', 'Scaffold pole with a ledger lashed across it in crossed turns, rope tails hanging, footed in stone', 'floor', 20, 116, lashedPole),
  D('ex_bridge_anchor_post', 'Rope-bridge anchor post: notched head, two bridge ropes wrapped and hitched and leaving to the right, iron ring, a cairn at the foot', 'floor', 24, 104, anchorPost),
  D('ex_timber_post', 'Squared timber post with a cap board, stub knee braces, a chamfer stop and a stone pad', 'floor', 24, 112, timberPost),
  D('ex_chimney_stack_foot', 'Brick chimney stack rising from a stepped base with an iron clean-out door and a lime patch repair', 'floor', 36, 122, chimney),
  D('ex_lamp_post', 'Iron lamp post on a stone plinth, a ladder-rest bar, a glazed lantern with a pyramid cap (lowest edge 94 over the floor)', 'floor', 28, 128, lampPost),
  D('ex_washing_pole', 'Forked washing pole, a cord tied round one prong, foot wedged in a heap of stones', 'floor', 22, 120, washPole),
];
