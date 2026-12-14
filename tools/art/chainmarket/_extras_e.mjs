// light fixtures, each { img, flames: [[x, y]] } (roster in _extras_a.mjs). Fire is never baked in: the game puts its flame at the point.
// Lamps here are hooded lanterns and lit panes; the one open fire is a cresset of staves and split logs on a pole (not a grill).
import { D, Img, Shape, render, ST, HL, DP, IR, WD, BK, EA, GR, BZ, VD, WX, FL, GD, hash, idx, hl, vl, rc, over, lineC, lm, LT, stud, bolt, oak, peg, done, CL, bx, cy, ba, chainV, ring, dampFoot, rustRun, linkChain } from './_extras_kit.mjs';

// a lit lantern body: iron frame, warm panes (gold 2..4 only here, behind glass), a lit upper-right pane
const litBox = (img, x, y, w, h, frame = IR) => {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const b = i === 0 || i === w - 1 || i === Math.floor(w / 2); img.px(x + i, y + j, b ? frame[3] : i > w / 2 ? GD[3] : GD[2]); }
  for (let j = 0; j < Math.min(3, h); j++) for (let i = Math.floor(w / 2) + 1; i < w - 1; i++) img.px(x + i, y + j, GD[4]);
  hl(img, x, y, w, frame[4]); hl(img, x, y + h - 1, w, frame[1]); };

// ---------------------------------------------------------------- lantern_gatepost: a limestone gatepost with a brass-hooded lantern set on its cap (flame at 98 over the floor)
const gatepost = () => {
  const img = new Img(22, 122);
  // the post: dressed drums, a chamfered cap slab, a chain-staple at hand height
  for (let c = 0, y = 42; y < 122; c++) { const hh = Math.min(10, 122 - y); lm(img, 4, y, 14, hh, { alt: hash(c, 3, 3) > 0.88, b: 4 + (c % 2 ? 0 : 1) }); y += hh; }
  vl(img, 4, 42, 80, ST[1]); vl(img, 17, 42, 80, CL[3]);
  lm(img, 2, 38, 18, 4, { alt: false, b: 5, rim: true }); hl(img, 3, 41, 16, ST[2]);
  rc(img, 9, 78, 4, 2, IR[3]); hl(img, 9, 78, 4, IR[5]); vl(img, 9, 79, 4, IR[2]); vl(img, 12, 79, 4, IR[4]); rustRun(img, 10, 84, 14, 2, 9);
  dampFoot(img, 4, 17, 2, 6);
  // the lantern: an iron base plate, four lit panes in a brass frame, a brass hood, a ring
  rc(img, 5, 33, 12, 5, IR[3]); hl(img, 5, 33, 12, IR[5]); hl(img, 5, 37, 12, IR[1]);
  litBox(img, 6, 20, 10, 13, BZ);
  for (let j = 0; j < 8; j++) { const w = 2 + j * 1.0; for (let x = Math.round(11 - w); x < Math.round(11 + w); x++) img.px(x, 12 + j, x >= 11 ? (j > 5 ? BZ[5] : BZ[6]) : (j > 5 ? BZ[3] : BZ[4])); }
  hl(img, 3, 19, 16, BZ[4]); hl(img, 3, 20, 16, BZ[1]); hl(img, 7, 14, 3, VD[1]); hl(img, 5, 17, 2, VD[2]);
  rc(img, 9, 7, 4, 5, BZ[3]); hl(img, 9, 7, 4, BZ[5]); ring(img, 11, 4, 3, BZ);
  return { img: done(img), flames: [[11, 26]] }; };

// ---------------------------------------------------------------- hanging_shop_lamp (ceil): a hooked ring in a beam, a short chain, a tin-hooded lamp with a drip pan
const hangingShopLamp = () => {
  const img = new Img(22, 56);
  rc(img, 6, 0, 10, 3, WD[3]); hl(img, 6, 0, 10, WD[5]); rc(img, 9, 3, 4, 3, IR[3]); hl(img, 9, 3, 4, IR[5]); bolt(img, 10, 0);
  chainV(img, 11, 6, 22, IR); rc(img, 9, 22, 4, 2, IR[3]); hl(img, 9, 22, 4, IR[5]);
  // the hood: a tin cone with a vent, a soot lip
  for (let j = 0; j < 7; j++) { const w = 3 + j * 1.3; for (let x = Math.round(11 - w); x < Math.round(11 + w); x++) img.px(x, 24 + j, x >= 11 ? (j > 4 ? IR[4] : IR[5]) : IR[3]); }
  hl(img, 1, 31, 20, IR[5]); hl(img, 1, 32, 20, IR[1]); img.px(11, 25, IR[0]); img.px(12, 25, IR[0]);
  litBox(img, 4, 33, 14, 14);
  hl(img, 2, 47, 18, IR[4]); rc(img, 3, 48, 16, 2, IR[2]); hl(img, 3, 50, 16, IR[1]); rc(img, 9, 50, 4, 3, IR[3]); img.px(10, 53, IR[2]); img.px(11, 53, IR[3]);
  return { img: done(img), flames: [[11, 40]] }; };

// ---------------------------------------------------------------- wall_bracket_lamp: a goose-neck iron crane from a wall plate; a brass lantern hangs on a hook from its tip
const bracketLamp = () => {
  const img = new Img(28, 36), sh = new Shape(28, 36);
  sh.rect(0, 0, 4, 26, 1); sh.curve([[3, 8], [16, 0], [22, 5]], 2, 2); sh.line(4, 22, 12, 6, 3, 1);
  render(img, sh, { 1: bx(IR, 3, { hi: 2 }), 2: bx(IR, 3, { hi: 2 }), 3: bx(IR, 3, { hi: 1 }) });
  bolt(img, 1, 3); bolt(img, 1, 20); vl(img, 3, 1, 24, IR[5]);
  // hook and the lantern: a brass dome, four panes, a cup base
  rc(img, 20, 5, 2, 3, IR[4]); rc(img, 19, 8, 4, 2, IR[3]);
  for (let j = 0; j < 4; j++) { const w = 3 + j * 1.2; for (let x = Math.round(21 - w); x < Math.round(21 + w); x++) img.px(x, 10 + j, x >= 21 ? BZ[5] : BZ[3]); }
  hl(img, 15, 14, 12, BZ[6]); hl(img, 15, 15, 12, BZ[1]);
  litBox(img, 16, 16, 10, 12, BZ);
  hl(img, 15, 28, 12, BZ[4]); rc(img, 16, 29, 10, 2, BZ[2]); rc(img, 19, 31, 4, 2, BZ[3]); hl(img, 16, 33, 0, BZ[1]); hl(img, 17, 17, 2, VD[1]);
  return { img: done(img), flames: [[21, 22]] }; };

// ---------------------------------------------------------------- iron_cresset: a basket of bowed staves and three hoops holding stacked split logs, on an iron pole in a stone stump. Not a grate: no flat bars, no legs.
const cresset = () => {
  const img = new Img(30, 92), sh = new Shape(30, 92);
  sh.rect(13, 38, 4, 40, 1); sh.rect(10, 34, 10, 4, 2); sh.rect(9, 76, 12, 3, 2);
  render(img, sh, { 1: cy(IR, 3), 2: bx(IR, 3, { hi: 2 }) });
  for (const y of [50, 66]) { rc(img, 11, y, 8, 3, IR[3]); hl(img, 11, y, 8, IR[5]); hl(img, 11, y + 2, 8, IR[1]); }
  // the stump: limestone 22 wide
  lm(img, 4, 79, 22, 13, { alt: false, b: 4, rim: true }); hl(img, 5, 84, 20, ST[2]); vl(img, 15, 85, 6, ST[1]); dampFoot(img, 4, 25, 2, 7);
  // the basket: staves bowing out of the socket (y 36) to a belly (y 22) and in to a rim (y 12); three hoops
  const prof = (y) => { const t = (y - 12) / 24; return Math.round(7 + 4 * Math.sin(Math.min(1, t * 1.15) * Math.PI) * (1 - t * 0.7) + 1.5 * (1 - t) * 0 - (t > 0.8 ? (t - 0.8) * 22 : 0)); };
  for (let y = 12; y < 37; y++) { const hw = Math.max(2, prof(y)); for (let x = 15 - hw; x <= 15 + hw; x++) { const k = (x - (15 - hw)) / (2 * hw), stave = Math.round(k * 6) , on = Math.abs(k * 6 - stave) < 0.3;
      if (on) img.px(x, y, stave >= 4 ? IR[5] : stave >= 3 ? IR[4] : IR[3]); else if (y > 14) img.px(x, y, x > 15 ? BK[1] : DP[0]); } }
  for (const y of [14, 25, 34]) { const hw = Math.max(2, prof(y)); hl(img, 15 - hw - 1, y, 2 * hw + 3, IR[4]); hl(img, 15 - hw - 1, y + 1, 2 * hw + 3, IR[1]); img.px(15 + hw + 1, y, IR[5]); }
  // split logs stacked in the cage, their ends round above the rim: pale rings, dark bark, a charred crown
  for (const [x, y, w] of [[8, 7, 6], [14, 5, 6], [20, 8, 5], [11, 11, 5], [17, 11, 5]]) { rc(img, x, y, w, 5, WD[3]); hl(img, x, y, w, WD[5]); vl(img, x + w - 1, y + 1, 4, WD[4]); hl(img, x, y + 4, w, WD[1]); rc(img, x + 1, y + 1, 2, 2, WD[4]); img.px(x + 2, y + 2, WD[2]); rc(img, x, y, w, 1, BK[0]); }
  rc(img, 12, 3, 4, 2, BK[1]); hl(img, 12, 2, 4, DP[0]);
  return { img: done(img), flames: [[15, 4]] }; };

// ---------------------------------------------------------------- counter_window_glow: a money-changer's lit window: stone surround, a 26 x 34 glass lit from within, fine iron grille, a brass dish on the sill
const counterGlow = () => {
  const W = 46, H = 56, img = new Img(W, H);
  lm(img, 1, 1, 44, 10, { alt: false, b: 5, rim: true }); hl(img, 2, 9, 42, ST[2]); for (const x of [14, 30]) { vl(img, x, 2, 6, ST[1]); vl(img, x + 1, 2, 6, ST[6]); }
  for (const [x, fl] of [[3, 1], [36, 0]]) for (let c = 0, y = 11; y < 45; c++) { const hh = Math.min(11, 45 - y); lm(img, x, y, 7, hh, { alt: false, b: 5 }); y += hh; }
  // the glass 26 x 34, glow brightest near the lamp (x 13, y 24), banded not dithered
  for (let y = 11; y < 45; y++) for (let x = 10; x < 36; x++) { const d = Math.hypot((x - 17) / 13, (y - 26) / 17);
    img.px(x, y, d < 0.3 ? GD[4] : d < 0.55 ? GD[3] : d < 0.85 ? GD[2] : GD[1]); }
  hl(img, 10, 11, 26, GD[0]); hl(img, 10, 12, 26, GD[0]);
  // inside: a hung beam balance's silhouette, a stack of ledgers on the counter, the lamp's own dark body
  rc(img, 25, 17, 2, 14, DP[1]); hl(img, 18, 17, 16, DP[1]); vl(img, 19, 18, 8, DP[2]); vl(img, 33, 18, 8, DP[2]); hl(img, 16, 26, 6, DP[1]); hl(img, 30, 26, 6, DP[1]);
  rc(img, 10, 38, 26, 7, DP[1]); hl(img, 10, 38, 26, DP[2]); rc(img, 24, 34, 8, 4, DP[1]); hl(img, 24, 34, 8, WD[1]); rc(img, 14, 35, 4, 3, DP[1]); hl(img, 14, 35, 4, WD[2]);
  // fine grille: bars 2 wide, 4 apart, two rails
  for (let x = 11; x < 36; x += 6) { vl(img, x, 11, 34, IR[3]); vl(img, x + 1, 11, 34, IR[5]); }
  for (const y of [22, 33]) { hl(img, 10, y, 26, IR[2]); hl(img, 10, y + 1, 26, IR[4]); }
  // the sill with a brass dish and three small dull coins
  lm(img, 1, 45, 44, 6, { alt: false, b: 5, rim: true }); hl(img, 2, 49, 42, ST[2]); hl(img, 3, 51, 40, ST[1]);
  rc(img, 15, 43, 12, 3, BZ[3]); hl(img, 15, 43, 12, BZ[5]); hl(img, 16, 45, 10, BZ[1]); rc(img, 18, 41, 2, 2, GD[2]); img.px(18, 41, GD[3]); rc(img, 22, 42, 2, 1, GD[2]);
  return { img: done(img), flames: [[17, 26]] }; };

// ---------------------------------------------------------------- belltower_lamp: an iron crane from the tower wall and a lantern hung under a bell-shaped bronze hood
const belltowerLamp = () => {
  const W = 34, H = 48, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(0, 0, 5, 30, 1); sh.rect(5, 4, 22, 3, 2); sh.line(5, 26, 22, 6, 3, 1);
  render(img, sh, { 1: bx(IR, 3, { hi: 2 }), 2: bx(IR, 3, { hi: 2 }), 3: bx(IR, 3, { hi: 1 }) });
  bolt(img, 1, 4); bolt(img, 1, 25); vl(img, 4, 1, 28, IR[5]); rc(img, 24, 7, 2, 4, IR[3]);
  // the bell hood: profile widths from the crown to the flared lip, banded left dark, middle, right lit, a green stain
  const prof = [3, 5, 6, 7, 7, 8, 8, 9, 11, 13], cx = 25, y0 = 11;
  for (let j = 0; j < prof.length; j++) { const w = prof[j]; for (let i = -w; i < w; i++) { const u = (i + 0.5) / w; img.px(cx + i, y0 + j, BZ[u > 0.45 ? 6 : u > 0.0 ? 5 : u > -0.5 ? 4 : 3]); } }
  hl(img, cx - 13, y0 + 10, 26, BZ[5]); hl(img, cx - 13, y0 + 11, 26, BZ[1]); hl(img, cx - 11, y0 + 3, 3, VD[1]); hl(img, cx - 10, y0 + 6, 2, VD[2]);
  litBox(img, cx - 6, 23, 12, 13, BZ); vl(img, cx - 6, 22, 1, BZ[3]); vl(img, cx + 5, 22, 1, BZ[4]);
  hl(img, cx - 8, 36, 16, BZ[4]); rc(img, cx - 7, 37, 14, 2, BZ[2]); rc(img, cx - 2, 39, 4, 3, BZ[3]); img.px(cx, 42, BZ[2]);
  return { img: done(img), flames: [[cx, 29]] }; };

export const ITEMS_E = [
  D('lantern_gatepost', 'Limestone gatepost with a brass-hooded lantern on its cap (flame at 98)', 'floor', 22, 122, gatepost),
  D('hanging_shop_lamp', 'Tin-hooded shop lamp on a short chain from a beam hook', 'ceil', 22, 56, hangingShopLamp),
  D('wall_bracket_lamp', 'Goose-neck iron crane carrying a hung brass lantern', 'wall', 28, 36, bracketLamp),
  D('iron_cresset', 'Cresset: a stave basket of split logs on an iron pole in a stone stump', 'floor', 30, 92, cresset),
  D('counter_window_glow', 'Money-changer window lit from within: grille, balance silhouette, brass dish; glass 26 x 34', 'wall', 46, 56, counterGlow),
  D('belltower_lamp', 'Iron crane from the bell tower carrying a lantern under a bell-shaped bronze hood', 'wall', 34, 48, belltowerLamp),
];
