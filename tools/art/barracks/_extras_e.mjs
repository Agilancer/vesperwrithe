// light fixtures, each { img, flames: [[x, y]] } (fire is never baked in: the game puts its flame at the point). Roster in _extras_a.mjs.
// Wall pieces carry an `anchor` = [x, h + lift]: the foot sits `lift` px above the default mount (48). Hung lamps keep their lowest edge at 90 or more over the floor.
import { D, Img, ST, DP, IR, WD, BK, EA, GL, FL, LM, RB, RP, hash, hl, vl, rc, lineC, timber, nail, band, DL, done } from './_extras_kit.mjs';

const blk = (img, x, y, w, h, t = 4) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let c = ST[t];
  if (j === h - 1 || i === 0) c = ST[2]; else if (j === 0 || i === w - 1) c = ST[Math.min(6, t + 1)]; else if (j === h - 2) c = ST[t - 1]; img.px(x + i, y + j, c); } };
// a dark glazed body between iron uprights: the game's flame lights it. x0,y0 top-left, w x h; one moon glint
const glassBody = (img, x0, y0, w, h) => { rc(img, x0, y0, w, h, DP[0]); rc(img, x0 + 1, y0, w - 2, h, DP[1]); vl(img, x0, y0, h, IR[2]); vl(img, x0 + w - 1, y0, h, IR[4]); vl(img, x0 + (w >> 1), y0, h, IR[2]); hl(img, x0 + 1, y0 + 1, 2, ST[3]); };

// ---------------------------------------------------------------- lantern_post: a deal post on a slate footing, an iron crook, a HOODED tin lantern hung from it. Flame at 102 over the floor, lowest edge 93.
const lanternPost = () => {
  const W = 32, H = 128, img = new Img(W, H);
  timber(img, 5, 12, 7, 108, { seed: 3, b: 2 });
  rc(img, 4, 8, 9, 5, DL[3]); hl(img, 4, 8, 9, DL[4]); hl(img, 4, 12, 9, DL[0]);
  for (let x = 11; x < 25; x++) { const dy = x < 16 ? 0 : x < 20 ? 1 : 2; rc(img, x, 9 + dy, 1, 2, x % 5 === 0 ? IR[5] : IR[3]); }
  rc(img, 22, 11, 2, 2, IR[3]); rc(img, 23, 10, 2, 2, IR[4]);
  band(img, 5, 34, 7, 2); band(img, 5, 84, 7, 2); nail(img, 7, 56);
  // the lantern: ring, a conical tin hood, a glazed body, a pan foot
  const cx = 23; vl(img, cx, 12, 3, IR[4]);
  for (let k = 0; k < 5; k++) { rc(img, cx - 2 - k, 15 + k, 5 + 2 * k, 1, k > 2 ? IR[3] : IR[2]); img.px(cx + 2 + k, 15 + k, IR[5]); }
  hl(img, cx - 6, 20, 13, IR[1]);
  glassBody(img, cx - 4, 21, 9, 14); rc(img, cx - 5, 35, 11, 2, IR[2]); hl(img, cx - 5, 35, 11, IR[4]); hl(img, cx - 5, 36, 11, IR[0]);
  blk(img, 0, 118, 17, 10, 4); hl(img, 0, 117, 17, ST[5]); hl(img, 1, 123, 15, ST[2]); rc(img, 6, 114, 5, 3, IR[2]);
  return { img: done(img), flames: [[cx, 28]] }; };

// ---------------------------------------------------------------- bracket_lamp: an iron back strap nailed to the wall, a braced arm, and a domed ship-pattern lantern stood on its end plate. Lowest edge 90 (lift 42), flame at about 112.
const bracketLamp = () => {
  const W = 28, H = 44, img = new Img(W, H);
  rc(img, 1, 0, 4, 44, IR[2]); vl(img, 1, 0, 44, IR[1]); vl(img, 4, 0, 44, IR[4]); nail(img, 2, 4); nail(img, 2, 36);
  rc(img, 5, 14, 20, 3, IR[3]); hl(img, 5, 14, 20, IR[5]); hl(img, 5, 16, 20, IR[0]);
  for (let k = 0; k < 11; k++) rc(img, 5 + k, 17 + k, 2, 2, IR[2]);
  rc(img, 16, 12, 10, 3, IR[3]); hl(img, 16, 12, 10, IR[5]);
  const cx = 21; glassBody(img, cx - 4, 1, 9, 11);
  rc(img, cx - 5, 0, 11, 1, IR[3]); hl(img, cx - 5, 0, 11, IR[5]);
  return { img: done(img), flames: [[cx, 7]] }; };

// ---------------------------------------------------------------- guardroom_lamp: a joist stub, a short iron chain and ring, a tin reflector dish over a glass chimney and a round oil font with a drip pan; hangs from the ceiling
const guardLamp = () => {
  const W = 26, H = 54, img = new Img(W, H);
  timber(img, 1, 0, 24, 6, { vert: false, seed: 5, b: 2 }); rc(img, 12, 6, 2, 3, IR[3]); hl(img, 12, 6, 2, IR[5]);
  for (let y = 9, k = 0; y < 21; y += 2, k++) { img.px(12 + (k % 2), y, IR[4]); img.px(12 + (k % 2), y + 1, IR[2]); }
  rc(img, 11, 21, 4, 2, IR[3]); hl(img, 11, 21, 4, IR[5]);
  for (let k = 0; k < 4; k++) rc(img, 12 - 3 - 2 * k + 1, 23 + k, 8 + 4 * k, 1, k > 1 ? IR[3] : IR[2]); hl(img, 2, 26, 22, IR[1]); hl(img, 5, 23, 10, IR[4]);
  rc(img, 8, 27, 10, 12, DP[0]); rc(img, 9, 27, 8, 12, DP[1]); vl(img, 8, 27, 12, IR[2]); vl(img, 17, 27, 12, IR[4]); hl(img, 9, 28, 2, ST[3]);
  rc(img, 6, 39, 14, 5, IR[2]); hl(img, 6, 39, 14, IR[4]); hl(img, 6, 43, 14, IR[0]); hl(img, 12, 40, 4, IR[3]);
  rc(img, 10, 44, 6, 2, IR[3]); rc(img, 3, 46, 20, 3, IR[2]); hl(img, 3, 46, 20, IR[4]); hl(img, 3, 48, 20, IR[0]);
  return { img: done(img), flames: [[13, 32]] }; };

// ---------------------------------------------------------------- rush_post: a low iron rush-light stand: a weighted foot, a stem, a spring clip pinching a fat-dipped rush at a slant, a drip dish under it
const rushPost = () => {
  const W = 20, H = 48, img = new Img(W, H);
  rc(img, 3, 44, 14, 4, IR[2]); hl(img, 3, 44, 14, IR[4]); hl(img, 3, 47, 14, IR[0]); rc(img, 6, 42, 8, 2, IR[3]); hl(img, 6, 42, 8, IR[5]);
  rc(img, 9, 18, 3, 24, IR[2]); vl(img, 9, 18, 24, IR[1]); vl(img, 11, 18, 24, IR[4]); band(img, 8, 30, 5, 2);
  rc(img, 4, 17, 12, 2, IR[3]); hl(img, 4, 17, 12, IR[5]); hl(img, 4, 19, 12, IR[0]);
  rc(img, 9, 12, 3, 5, IR[2]); rc(img, 12, 11, 3, 3, IR[3]); hl(img, 12, 11, 3, IR[5]);
  for (let k = 0; k < 10; k++) { img.px(11 + (k >> 1), 11 - k, RB[2]); img.px(12 + (k >> 1), 11 - k, RB[1]); }
  img.px(16, 1, BK[2]); img.px(17, 1, BK[3]);
  return { img: done(img), flames: [[16, 1]] }; };

// ---------------------------------------------------------------- mess_window_glow: the dim leaded pane of the mess hall, six lights; a small ember burns in one, a pale moon glint on another. 26 x 34
const messGlow = () => {
  const img = new Img(26, 34);
  for (let y = 0; y < 34; y++) for (let x = 0; x < 26; x++) { const cell = Math.floor(x / 13) + 2 * Math.floor(y / 11.4); img.px(x, y, hash(cell, 3, 1) > 0.5 ? GL[0] : DP[1]); }
  for (const [x, y, w, h] of [[0, 23, 13, 11], [13, 12, 13, 11]]) rc(img, x, y, w, h, DP[1]);
  // a faint warm haze round the ember, dithered, in the lower left light
  for (let y = 24; y < 33; y++) for (let x = 1; x < 12; x++) if ((x + y) % 2 === 0 && Math.hypot(x - 6.5, y - 28) < 4.5) img.px(x, y, WD[0]);
  rc(img, 6, 28, 2, 2, FL[0]); img.px(6, 28, FL[1]);
  hl(img, 18, 14, 4, ST[3]); hl(img, 19, 15, 3, ST[2]);
  // glazing bars and frame, the moon on the right edges
  rc(img, 12, 0, 2, 34, IR[1]); rc(img, 0, 11, 26, 2, IR[1]); rc(img, 0, 22, 26, 2, IR[1]); vl(img, 13, 0, 34, IR[2]); hl(img, 0, 11, 26, IR[2]); hl(img, 0, 22, 26, IR[2]);
  rc(img, 0, 0, 26, 1, IR[2]); rc(img, 0, 33, 26, 1, IR[0]); vl(img, 0, 0, 34, IR[0]); vl(img, 25, 0, 34, IR[3]);
  return { img, flames: [[7, 29]] }; };

// ---------------------------------------------------------------- stable_lantern: a barn lantern of pierced tin hung by its ring from a hook on a timber arm braced from a wall board. Lowest edge 90 (lift 42), flame about 110.
const stableLantern = () => {
  const W = 26, H = 34, img = new Img(W, H);
  rc(img, 0, 0, 5, 20, DL[2]); vl(img, 0, 0, 20, DL[0]); vl(img, 4, 0, 20, DL[4]); nail(img, 1, 3);
  timber(img, 4, 2, 19, 4, { vert: false, seed: 4, b: 2 });
  for (let k = 0; k < 8; k++) rc(img, 4 + k, 6 + k, 2, 2, DL[1]);
  vl(img, 20, 6, 3, IR[4]); rc(img, 19, 9, 3, 1, IR[3]);
  // the lantern: a cone cap, a pierced cylinder (dark slits), a pan base
  const cx = 20; rc(img, cx - 1, 10, 3, 1, IR[5]); rc(img, cx - 3, 11, 7, 1, IR[3]); rc(img, cx - 5, 12, 11, 1, IR[2]); hl(img, cx - 5, 12, 11, IR[3]);
  rc(img, cx - 4, 13, 9, 16, IR[2]); vl(img, cx - 4, 13, 16, IR[1]); vl(img, cx + 4, 13, 16, IR[4]);
  for (const x of [cx - 2, cx, cx + 2]) for (const y of [15, 21]) rc(img, x, y, 1, 4, DP[0]);
  rc(img, cx - 5, 29, 11, 3, IR[3]); hl(img, cx - 5, 29, 11, IR[5]); hl(img, cx - 5, 31, 11, IR[0]);
  return { img: done(img), flames: [[cx, 22]] }; };

export const ITEMS_E = [
  D('ex_lantern_post', 'A hooded tin lantern hung from an iron crook on a deal post on a slate footing; flame at 102 over the floor', 'floor', 32, 128, lanternPost),
  D('ex_bracket_lamp', 'A ship-pattern lantern stood on an iron arm braced from a nailed back strap (lowest edge 90, lifted)', 'wall', 28, 44, bracketLamp, { anchor: [14, 44 + 42] }),
  D('ex_guardroom_lamp', 'A guardroom oil lamp on a chain from a joist: reflector dish, glass chimney, font and drip pan', 'ceil', 26, 54, guardLamp),
  D('ex_rush_post', 'A low iron rush-light stand: weighted foot, stem, spring clip pinching a fat-dipped rush, drip dish', 'floor', 20, 48, rushPost),
  D('ex_mess_window_glow', 'The dim leaded pane of the mess hall with one small ember behind it, for a window opening 26 x 34', 'wall', 26, 34, messGlow),
  D('ex_stable_lantern', 'A pierced-tin barn lantern hung from a braced timber arm on a wall board (lowest edge 90, lifted)', 'wall', 26, 34, stableLantern, { anchor: [20, 34 + 42] }),
];
