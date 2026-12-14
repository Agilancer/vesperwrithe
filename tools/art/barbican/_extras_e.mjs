// light fixtures, each { img, flames: [[x, y]] } (roster in _extras_a.mjs). Fire is never baked in: the game puts its flame at the point.
import { D, Img, Shape, render, ST, DP, IR, WD, BK, EA, FL, GD, SK, hash, hl, vl, rc, over, lineC, tint, bolt, blk, bar, oak, peg, done, idx, bx, cy, cH, ba, chainV, cylTone, sootRun } from './_extras_kit.mjs';

// ------------------------------------------------------------------ wall_torch_bracket: a pitch head wrapped in cord, in an iron cup on a bolted arm
const wallTorch = () => {
  const img = new Img(24, 46), sh = new Shape(24, 46);
  sh.rect(11, 26, 3, 8, 1);                                                                       // shaft in the cup
  sh.poly([[7, 27], [18, 27], [16, 35], [9, 35]], 2);                                              // the socket cup
  sh.rect(1, 24, 5, 21, 3); sh.rect(6, 36, 9, 3, 4); sh.rect(11, 35, 3, 9, 4);                   // back plate, the arm, a drop strut
  render(img, sh, { 1: cy(WD, 3), 2: bx(IR, 3, { hi: 2 }), 3: bx(IR, 3, { hi: 2 }), 4: bx(IR, 3, { hi: 1 }) });
  // the pitch head: a wrapped bundle, dark tar, cord turns, a charred crown
  for (let y = 8; y < 28; y++) { const w = y < 11 ? 3 + (y - 8) : y > 24 ? 5 - (y - 24) : 6; for (let i = 0; i < w * 2; i++) { const x = 12 - w + i, u = (i + 0.5) / (w * 2); img.px(x, y, BK[(u > 0.65 ? 3 : u > 0.3 ? 2 : 1)]); } }
  for (let y = 11; y < 25; y += 3) { hl(img, 7, y, 11, WD[2]); hl(img, 11, y + 1, 7, WD[1]); }
  hl(img, 9, 8, 6, BK[0]); hl(img, 10, 9, 4, BK[0]); rc(img, 16, 13, 2, 3, BK[4]); rc(img, 8, 19, 2, 2, BK[0]);
  // plate details: bolts, a lower bolt, rust drip
  bolt(img, 2, 27); bolt(img, 2, 40); hl(img, 1, 24, 5, IR[5]); vl(img, 1, 25, 20, IR[2]); vl(img, 5, 25, 20, IR[5]);
  for (let k = 0; k < 4; k++) { img.px(6 + k, 36 - Math.round(k * 0.3), IR[5]); }
  hl(img, 7, 27, 11, IR[5]); hl(img, 8, 34, 7, IR[1]);
  return { img: done(img), flames: [[12, 8]] }; };

// ------------------------------------------------------------------ fire_basket: a cage of iron bars on a post, open at the top, a bed of embers heaped in it
const brazier = () => {
  const img = new Img(30, 62), sh = new Shape(30, 62);
  sh.rect(13, 32, 4, 26, 1); sh.rect(11, 29, 8, 3, 2); sh.rect(7, 57, 16, 3, 2);                    // post, the cage seat, base plate
  sh.line(14, 54, 5, 61, 3, 1); sh.line(15, 54, 24, 61, 3, 1);                                       // two splayed feet
  render(img, sh, { 1: cy(IR, 3), 2: bx(IR, 3, { hi: 2 }) });
  // the cage: bars that bow out from a narrow foot to a wide mouth, two hoops, a rim
  for (let y = 14; y < 30; y++) { const t = (y - 14) / 15, hw = Math.round(11 - 5 * t);
    for (const k of [-1, -0.6, -0.2, 0.2, 0.6, 1]) { const x = Math.round(15 + k * hw); img.px(x, y, k > 0 ? IR[4] : IR[2]); }
    for (let x = 15 - hw + 1; x < 15 + hw; x++) if (!img.a(x, y)) img.px(x, y, DP[0]); }
  for (const y of [18, 25]) { const hw = Math.round(11 - 5 * (y - 14) / 15); hl(img, 15 - hw, y, hw * 2 + 1, IR[3]); hl(img, 15 - hw, y + 1, hw * 2 + 1, IR[1]); }
  hl(img, 3, 13, 25, IR[5]); hl(img, 3, 14, 25, IR[2]); rc(img, 9, 30, 12, 1, IR[1]);
  // embers heaped over the rim: ash over a dull red bed
  for (let x = 5; x < 26; x++) { const u = (x - 15.5) / 10.5, h = Math.round(7 * Math.sqrt(Math.max(0, 1 - u * u)) * (0.8 + 0.2 * hash(x >> 1, 2, 3))); for (let j = 0; j < h; j++) img.px(x, 12 - j, j === h - 1 ? ST[3] : j > h - 3 ? ST[2] : DP[1]); }
  for (const [x, y] of [[9, 10], [15, 9], [20, 11], [13, 6]]) { rc(img, x, y, 3, 2, EA[3]); hl(img, x, y, 3, FL[0]); }
  return { img: done(img), flames: [[15, 6]] }; };

// ------------------------------------------------------------------ crook_lantern: a street pole with a hooked crook, the lantern hung from it (flame at 97 px, lowest edge at 88)
const crookLantern = () => {
  const img = new Img(40, 122), sh = new Shape(40, 122);
  sh.rect(8, 12, 4, 102, 1);                                                                       // pole
  sh.curve([[10, 18], [12, 8], [20, 4], [28, 6], [30, 12]], 2, 3);                                 // the crook
  sh.rect(5, 108, 10, 4, 3); sh.rect(3, 112, 14, 10, 4);                                           // foot, plinth
  render(img, sh, { 1: cy(IR, 3), 2: bx(IR, 3, { hi: 2 }), 3: bx(IR, 3, { hi: 2 }), 4: bx(ST, 3, { hi: 2 }) });
  for (const y of [30, 66, 100]) { rc(img, 6, y, 8, 3, IR[3]); hl(img, 6, y, 8, IR[5]); hl(img, 6, y + 2, 8, IR[1]); }
  hl(img, 3, 112, 14, ST[5]); hl(img, 3, 121, 14, ST[1]); vl(img, 10, 113, 8, ST[1]);
  // a scroll under the crook, a hook, the lantern: cap, ring, four panes, a dip pan
  for (let k = 0; k < 7; k++) img.px(12 + k, 36 - Math.round(k * 0.9), IR[4]);
  rc(img, 29, 14, 2, 3, IR[4]); rc(img, 29, 17, 2, 2, IR[3]);
  for (let j = 0; j < 4; j++) { const w = 1 + j * 1.5; for (let x = Math.round(30 - w); x < Math.round(30 + w); x++) img.px(x, 19 + j, x >= 30 ? IR[5] : IR[3]); }
  hl(img, 25, 23, 10, IR[5]); hl(img, 25, 24, 10, IR[1]);
  for (let y = 25; y < 33; y++) for (let x = 26; x < 35; x++) { const b = x === 26 || x === 30 || x === 34; img.px(x, y, b ? IR[3] : x > 30 ? GD[3] : GD[2]); }
  for (let y = 25; y < 28; y++) for (let x = 31; x < 34; x++) img.px(x, y, GD[4]);
  hl(img, 25, 33, 10, IR[4]); rc(img, 26, 34, 8, 1, IR[2]); img.px(29, 35, IR[3]); img.px(30, 35, IR[2]);
  return { img: done(img), flames: [[30, 29]] }; };
const ST_R = () => ST;

// ------------------------------------------------------------------ hanging_lamp (at ceil): a ring in the vault, a chain, an iron cage lamp
const hangingLamp = () => {
  const img = new Img(22, 58);
  bar(img, 5, 0, 12, 3, 3); bolt(img, 7, 0); bolt(img, 13, 0); rc(img, 9, 3, 4, 3, IR[3]); hl(img, 9, 3, 4, IR[5]);
  chainV(img, 11, 6, 28, IR); rc(img, 9, 28, 4, 2, IR[3]); hl(img, 9, 28, 4, IR[5]);
  // the cage: domed cap, ribs, glass between, a base cup and spike
  for (let j = 0; j < 6; j++) { const w = 2 + j * 1.6; for (let x = Math.round(11 - w); x < Math.round(11 + w); x++) img.px(x, 30 + j, x >= 11 ? (j === 5 ? IR[4] : IR[5]) : IR[3]); }
  hl(img, 2, 36, 18, IR[5]); hl(img, 2, 37, 18, IR[1]);
  for (let y = 38; y < 50; y++) { const t = (y - 38) / 12, hw = Math.round(8 - 2 * Math.max(0, t - 0.6) / 0.4); for (let x = 11 - hw; x < 11 + hw; x++) { const rib = x === 11 - hw || x === 11 + hw - 1 || x === 11 || x === 11 - Math.round(hw / 2) || x === 11 + Math.round(hw / 2); img.px(x, y, rib ? IR[3] : x > 11 ? GD[3] : GD[2]); } }
  for (let y = 38; y < 41; y++) for (let x = 13; x < 18; x++) if (img.a(x, y) && img.get(x, y) !== IR[3]) img.px(x, y, GD[4]);
  hl(img, 5, 50, 12, IR[4]); rc(img, 6, 51, 10, 2, IR[2]); rc(img, 9, 53, 4, 3, IR[3]); img.px(10, 56, IR[2]); img.px(11, 56, IR[3]);
  return { img: done(img), flames: [[11, 44]] }; };

// ------------------------------------------------------------------ guardpost_lamp: a hooded horn lamp on a bolted bracket, soot-black above the hood
const guardLamp = () => {
  const img = new Img(28, 30), sh = new Shape(28, 30);
  sh.rect(0, 2, 4, 28, 1); sh.rect(4, 20, 6, 3, 2); sh.poly([[9, 4], [26, 4], [24, 11], [11, 11]], 3);  // plate, arm, the hood (a sloped tin plate)
  render(img, sh, { 1: bx(IR, 3, { hi: 2 }), 2: bx(IR, 3, { hi: 1 }), 3: cH(IR, 3) });
  hl(img, 8, 11, 18, IR[1]); hl(img, 10, 12, 14, DP[0]); hl(img, 9, 3, 18, IR[4]); bolt(img, 1, 5); bolt(img, 1, 24); vl(img, 3, 3, 26, IR[5]);
  // the horn-paned lamp box, lit warm behind its panes, hung from the hood
  rc(img, 10, 12, 2, 2, IR[3]); rc(img, 22, 12, 2, 2, IR[4]);
  for (let y = 14; y < 24; y++) for (let x = 9; x < 25; x++) { const b = x === 9 || x === 24 || x === 16; img.px(x, y, b ? IR[3] : x > 16 ? GD[3] : GD[2]); }
  for (let y = 14; y < 17; y++) for (let x = 18; x < 24; x++) img.px(x, y, GD[4]); hl(img, 9, 14, 16, IR[4]);
  hl(img, 8, 24, 18, IR[5]); rc(img, 9, 25, 16, 2, IR[2]); hl(img, 11, 27, 12, IR[1]);
  return { img: done(img), flames: [[17, 19]] }; };

// ------------------------------------------------------------------ guardroom_pane_glow: a barred guardroom window lit from within; a stone surround and a sill
const paneGlow = () => {
  const img = new Img(30, 42);
  blk(img, 0, 0, 30, 36, 3, 2); blk(img, 0, 0, 30, 5, 4, 2); blk(img, 0, 5, 4, 31, 3, 1); blk(img, 26, 5, 4, 31, 3, 1);
  // the opening 22 wide and 30 tall: dim glow at the edges, brighter near the middle, leaded panes
  for (let y = 5; y < 35; y++) for (let x = 4; x < 26; x++) { const d = Math.hypot((x - 15) / 11, (y - 22) / 15), pane = ((x - 4) % 7 === 6) || ((y - 5) % 8 === 7);
    img.px(x, y, pane ? IR[1] : d < 0.38 ? GD[4] : d < 0.65 ? GD[3] : d < 0.9 ? GD[2] : GD[1]); }
  // the iron bars over it, thick enough to read: three uprights and a crossbar, lit on the right
  for (const x of [9, 14, 19]) { vl(img, x, 5, 30, IR[3]); vl(img, x + 1, 5, 30, IR[5]); }
  rc(img, 4, 19, 22, 2, IR[3]); hl(img, 4, 19, 22, IR[5]);
  // a dark shape inside: the edge of a table and a hung cloak
  rc(img, 4, 31, 10, 2, DP[0]); rc(img, 6, 27, 3, 4, DP[1]);
  // sill, projecting, with a drip nose
  blk(img, 0, 36, 30, 3, 4, 2); hl(img, 0, 38, 30, ST[0]); blk(img, 2, 39, 26, 2, 3, 1);
  sootRun(img, 6, 22, 36, 42, 2, 0.5);
  return { img: done(img), flames: [[15, 22]] }; };

export const ITEMS_E = [
  D('wall_torch_bracket', 'Pitch torch wrapped in cord, in an iron cup on a bolted wall bracket', 'wall', 24, 46, wallTorch),
  D('fire_basket', 'Iron fire basket: a cage of bars on a post, open top, embers heaped', 'floor', 30, 62, brazier),
  D('crook_lantern', 'Street pole with a hooked crook and a hung lantern (flame at 97)', 'floor', 40, 122, crookLantern),
  D('hanging_lamp', 'Iron cage lamp on a chain from a ring in the vault', 'ceil', 22, 58, hangingLamp),
  D('guardpost_lamp', 'Hooded horn lamp on a bolted bracket', 'wall', 28, 30, guardLamp),
  D('guardroom_pane_glow', 'Barred guardroom window lit from within, a sill below', 'wall', 30, 42, paneGlow),
];
