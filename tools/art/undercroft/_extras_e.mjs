// Undercroft extras, part E: six light fixtures (each returns { img, flames }; the game lights the flames live).
import { Img, Shape, render, idx, hash, E, Z, Wd, I, done, bx, cy, cH, ba, rod, rivets as rv, block, ringF, chainS, chainV, bellS, beamH, hoop, D, Wx, Gl } from './_extras_kit.mjs';
const S = E.stone, Ea = E.earth, Dp = E.deep, FL = E.flame, BR = E.bronze, RG = Z.ragB;

// a wrapped pitch torch: oak handle through an iron ring and cup on a wall bracket, a rag-and-cord-bound head dipped in black pitch
const torch_pitch = () => { const im = new Img(24, 44), sh = new Shape(24, 44);
  sh.rect(12, 16, 4, 28, 1); render(im, sh, { 1: cy(Wd, 3) });
  // head: fat bundle, wider at the belly, rope bound in a spiral
  const hd = new Shape(24, 44); hd.poly([[11, 6], [17, 6], [18, 10], [18, 17], [17, 21], [11, 21], [10, 17], [10, 10]], 1); render(im, hd, { 1: cy(Ea, 3) });
  for (let y = 9; y < 21; y += 3) for (let x = 10; x < 19; x++) { const yy = y + Math.floor((x - 10) / 3); if (im.a(x, yy)) im.px(x, yy, idx(RG, 2 + (x > 14 ? 1 : 0))); }
  for (let x = 11; x < 18; x++) { im.px(x, 6, Dp[0]); im.px(x, 7, x > 14 ? Ea[1] : Dp[1]); } im.px(15, 6, S[3]); im.px(16, 7, S[3]);
  for (let y = 18; y < 23; y++) im.px(18, y, Dp[1]); im.px(18, 23, Dp[0]);
  // the bracket: wall plate, an arm, a ring round the handle and a cup for its foot, a brace
  block(im, 0, 16, 5, 22, I, 3); rv(im, [[1, 19], [1, 33]]); block(im, 4, 29, 12, 3, I, 3, { hi: 1 });
  for (let x = 10; x < 19; x++) { im.px(x, 25, x > 15 ? I[5] : I[4]); im.px(x, 26, I[2]); } im.px(10, 26, I[1]); im.px(18, 26, I[1]); im.px(10, 24, I[1]);
  block(im, 10, 29, 8, 3, I, 4); im.px(9, 28, I[1]); im.px(18, 28, I[1]);
  im.line(4, 38, 10, 32, I[3]); im.line(4, 37, 10, 31, I[4]);
  return { img: done(im), flames: [[14, 5]] }; };
// an iron cresset: a caged fire-basket of rods with a drip cup, set on a heavy bracket with a diagonal stay
const cresset_basket = () => { const im = new Img(32, 46);
  block(im, 0, 20, 5, 26, I, 3); rv(im, [[1, 24], [1, 40]]); block(im, 4, 37, 22, 3, I, 3, { hi: 1 }); im.line(4, 45, 16, 40, I[3]); im.line(4, 44, 16, 39, I[4]);
  // basket: rim ring, bars drawn bowed, a bottom plate; the coals glow between the bars
  for (let y = 21; y < 36; y++) { const t = (y - 21) / 14, hw = 8 - Math.sin(t * Math.PI) * -1.5 - t * 2.5; for (let x = Math.round(16 - hw); x <= Math.round(16 + hw); x++) im.px(x, y, Dp[0]); }
  for (const x of [11, 14, 17, 20]) im.px(x, 33, FL[1]); for (const x of [12, 13, 18]) im.px(x, 31, FL[0]); im.px(15, 34, FL[2]); im.px(19, 35, FL[1]);
  for (const [x0, x1] of [[8, 11], [12, 13], [16, 16], [20, 19], [24, 21]]) for (let y = 20; y < 36; y++) { const t = (y - 20) / 15, x = Math.round(x0 + (x1 - x0) * t + Math.sin(t * Math.PI) * (x0 < 16 ? -1 : 1)); im.px(x, y, x > 17 ? I[5] : I[3]); im.px(x + 1, y, I[2]); }
  block(im, 6, 19, 20, 2, I, 4); block(im, 9, 35, 14, 3, I, 3); im.px(15, 38, I[2]);
  // a heap of pitch-soaked billets above the rim
  for (const [x, y, w, h, t] of [[9, 15, 6, 4, 2], [14, 13, 5, 5, 3], [18, 15, 6, 4, 2], [12, 17, 8, 3, 3]]) { block(im, x, y, w, h, Ea, t, { hi: 1 }); im.hline(x + 1, x + w - 2, y + 1, Dp[1]); im.px(x, y, 0); im.px(x + w - 1, y, 0); }
  for (const x of [11, 16, 21]) im.px(x, 18, FL[1]);
  return { img: done(im), flames: [[16, 12]] }; };
// a wrought gallows hook with a scroll stay, and a horn lantern hung on a short chain
const lantern_hook = () => { const im = new Img(40, 54);
  block(im, 0, 4, 5, 20, I, 3); rv(im, [[1, 7], [1, 19]]); block(im, 4, 6, 26, 3, I, 3, { hi: 1 });
  for (let t = 0; t <= 18; t++) { const x = 5 + t, y = Math.round(22 - Math.sin(t / 18 * Math.PI / 2) * 13); im.px(x, y, I[4]); im.px(x, y + 1, I[2]); } for (const [x, y] of [[6, 21], [7, 22], [8, 22]]) im.px(x, y, I[3]);
  for (const [x, y] of [[3, 25], [4, 26], [5, 26], [6, 25]]) im.px(x, y, I[3]);
  for (let y = 9; y < 13; y++) { im.px(29, y, I[4]); im.px(30, y, I[2]); } im.px(28, 13, I[3]); im.px(27, 14, I[3]); im.px(26, 14, I[4]);
  chainV(im, 26, 14, 21, I); ringF(im, 26.5, 22, 2, I, 3, 1);
  // the lantern: a cone cap with a ring, four posts, amber horn panes, a mid rail, a base with a door catch
  im.poly([[26, 23], [30, 28], [22, 28]], (x, y) => (x > 26 ? I[4] : I[2])); block(im, 20, 28, 13, 2, I, 3);
  for (let y = 30; y < 44; y++) for (let x = 21; x < 32; x++) { const u = (x - 21) / 10; im.px(x, y, idx(Gl, u > 0.7 ? 3 : u > 0.25 ? 2 : 1)); }
  for (let y = 31; y < 43; y++) { im.px(25, y, Gl[4]); im.px(26, y, Gl[4]); }
  for (const x of [20, 25, 32]) for (let y = 30; y < 44; y++) im.px(x, y, I[x === 32 ? 4 : 2]); im.hline(20, 32, 37, I[3]); block(im, 19, 44, 15, 3, I, 3); im.px(33, 38, I[5]); im.px(26, 47, I[2]);
  return { img: done(im), flames: [[26, 40]] }; };
// a wall sconce: scrolled backplate, an arm, a drip dish and a socket cup that holds a tallow-wax candle by its foot
const sconce_candle = () => { const im = new Img(22, 34);
  block(im, 0, 6, 4, 24, I, 3); rv(im, [[1, 9], [1, 25]]); ringF(im, 2, 3.5, 3, I, 3, 1);
  for (let t = 0; t <= 8; t++) { const x = 4 + t, y = 24 - Math.round(Math.sin(t / 8 * Math.PI / 2) * 6); im.px(x, y, I[4]); im.px(x, y + 1, I[2]); } for (const [x, y] of [[5, 27], [6, 28], [7, 28], [8, 27]]) im.px(x, y, I[3]);
  block(im, 8, 18, 13, 2, I, 4, { hi: 1 }); im.px(8, 20, I[1]); im.px(20, 20, I[1]);
  // the socket: a cup with a rim, the candle going down into it; the candle drips onto the dish
  block(im, 11, 12, 7, 6, I, 3); im.hline(10, 18, 12, I[5]); im.hline(10, 11, 13, I[2]); im.vline(14, 13, 17, I[2]);
  for (let y = 4; y < 12; y++) { im.px(13, y, Wx[1]); im.px(14, y, Wx[2]); im.px(15, y, Wx[2]); } im.px(13, 4, Wx[0]); im.px(15, 4, Wx[1]); im.px(14, 3, I[1]);
  im.px(15, 7, Wx[2]); im.px(15, 8, Wx[2]); im.px(16, 8, Wx[1]); im.px(12, 17, Wx[1]); im.px(17, 17, Wx[2]); im.hline(16, 18, 19, Wx[1]);
  return { img: done(im), flames: [[14, 2]] }; };
// a tallow-dip tray: an iron tray with rim and ring handle, on an oak shelf and two stays; three rushy dips stuck in a spill of old tallow, one a burnt stub
const dip_tray = () => { const im = new Img(34, 30);
  block(im, 0, 6, 4, 24, Wd, 3); block(im, 2, 20, 32, 3, Wd, 4, { hi: 1 }); im.line(3, 29, 14, 23, I[3]); im.line(3, 28, 14, 22, I[4]); im.line(3, 24, 8, 23, I[3]); rv(im, [[1, 10], [1, 24]]);
  block(im, 6, 17, 25, 3, I, 3, { hi: 1 }); block(im, 5, 15, 2, 5, I, 3); block(im, 30, 15, 2, 5, I, 4); ringF(im, 33, 12, 3, I, 3, 1);
  for (let x = 8; x < 29; x++) { im.px(x, 16, x % 7 < 5 ? Wx[1] : Wx[0]); } im.hline(10, 14, 15, Wx[0]); im.hline(21, 25, 15, Wx[1]);
  for (const [x, h] of [[10, 9], [18, 12], [25, 3]]) { for (let y = 15 - h; y < 15; y++) { im.px(x, y, Wx[y % 4 === 1 ? 0 : 1]); im.px(x + 1, y, Wx[y % 5 === 2 ? 1 : 2]); } im.px(x, 15 - h - 1, I[1]); }
  im.px(12, 9, Wx[1]); im.px(19, 5, Wx[2]); im.px(19, 6, Wx[1]);
  return { img: done(im), flames: [[10, 5], [18, 2]] }; };
// a hanging iron ring of candles, seen edge-on: a hoop with a cup for each candle, three chains up to a ring and hook, a little bell below
const candle_ring = () => { const im = new Img(48, 52);
  ringF(im, 24, 5, 3, I, 3, 1); im.px(24, 0, I[3]); im.px(23, 1, I[3]); im.px(25, 1, I[4]);
  chainS(im, 22, 8, 4, 34, I, 0); chainS(im, 26, 8, 43, 34, I, 0); chainV(im, 24, 8, 34, I);
  block(im, 2, 34, 44, 3, I, 3, { hi: 1 }); im.px(2, 34, I[1]); im.px(45, 34, I[1]); im.hline(3, 44, 37, I[1]);
  const fl = []; for (const [x, h] of [[7, 7], [15, 5], [23, 8], [32, 6], [40, 7]]) { block(im, x - 1, 32, 6, 3, I, 3); for (let y = 33 - h; y < 32; y++) { im.px(x, y, Wx[1]); im.px(x + 1, y, Wx[2]); im.px(x + 2, y, Wx[2]); } im.px(x, 33 - h, Wx[0]); im.px(x + 1, 32 - h, I[1]); im.px(x + 2, 32 - h, Wx[1]); if (h > 6) { im.px(x + 2, 36 - h + 2, Wx[1]); } fl.push([x + 1, 31 - h]); }
  chainV(im, 24, 37, 41, I); bellS(im, 24, 41, BR, 4);
  return { img: done(im), flames: fl }; };

const L = (k, title, at, paint) => ({ k, title, at, layer: 'back', paint });
export const ITEMS = [
  L('torch_pitch', 'Pitch-wrapped torch in an iron ring bracket', 'wall', torch_pitch),
  L('cresset_basket', 'Caged iron cresset with pitch billets', 'wall', cresset_basket),
  L('lantern_hook', 'Gallows hook with a horn lantern', 'wall', lantern_hook),
  L('sconce_candle', 'Candle in a socket-cup wall sconce', 'wall', sconce_candle),
  L('dip_tray', 'Tallow dips on an iron tray and oak shelf', 'wall', dip_tray),
  L('candle_ring', 'Hanging iron candle ring edge-on, small bell', 'ceil', candle_ring),
];
