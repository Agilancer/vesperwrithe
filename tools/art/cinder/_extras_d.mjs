// columns and posts, at floor, 100..130 tall (roster in _extras_a.mjs). Cast-iron column, chimney foot, slag pier, gantry post, lamp post, timber post.
import { D, Img, Shape, render, ST, DP, IR, WD, BK, EA, FL, AS, DT, GL, up, dn, hash, idx, hl, vl, rc, over, lineC, bricks, slag, slagCourse, bolt, rustRun, char, done, CL, bx, ring, chainV } from './_extras_kit.mjs';

// ---------------------------------------------------------------- cast_iron_column: a plain cast shaft 14 wide with two flutes, collars with nuts, a flared capital, a slag plinth; 110 tall
const ironColumn = () => {
  const img = new Img(28, 110), T = [1, 1, 2, 2, 3, 3, 3, 4, 4, 4, 5, 5, 4, 2];
  for (let y = 12; y < 100; y++) for (let i = 0; i < 14; i++) img.px(7 + i, y, IR[T[i]]);
  vl(img, 11, 12, 88, IR[1]); vl(img, 16, 12, 88, IR[2]);                    // the two flutes
  for (const y of [32, 74]) { rc(img, 5, y, 18, 4, IR[3]); hl(img, 5, y, 18, IR[5]); vl(img, 22, y + 1, 3, IR[4]); hl(img, 5, y + 3, 18, IR[0]); bolt(img, 8, y + 1); bolt(img, 17, y + 1); }
  // capital: neck, flare, abacus
  rc(img, 6, 10, 16, 3, IR[2]); hl(img, 6, 10, 16, IR[5]); for (let j = 0; j < 6; j++) { const w = 8 + Math.round(j * 1.4); for (let x = 14 - w; x < 14 + w; x++) img.px(x, 4 + j, x > 14 ? IR[4 - (j > 3 ? 1 : 0)] : IR[2]); }
  rc(img, 2, 0, 24, 4, IR[3]); hl(img, 2, 0, 24, IR[5]); vl(img, 25, 1, 3, IR[4]); hl(img, 2, 3, 24, IR[0]); bolt(img, 6, 1); bolt(img, 20, 1);
  // plinth: two slag courses
  slag(img, 5, 100, 18, 4, { seed: 2 }); slag(img, 2, 104, 24, 6, { seed: 6 });
  rustRun(img, 8, 82, 14, 2, 4); rustRun(img, 19, 40, 10, 2, 9); hl(img, 7, 97, 14, EA[3]);
  return done(img); };

// ---------------------------------------------------------------- chimney_foot: the foot of a stack, a tapered banded brick shaft with iron hoops, a corbelled cap, a cast clean-out door; 120 tall
const chimneyFoot = () => {
  const W = 40, H = 120, img = new Img(W, H), cx = 20, hw = (y) => y < 4 ? 15 : y < 8 ? 14 : Math.round(12 + 5 * (y - 8) / (H - 8 - 8));
  const b = new Img(W, H); bricks(b, 0, 0, W, H, { L: 13, seed: 4, base: 0, blister: 0.07 });
  for (let y = 0; y < H - 8; y++) { const w = hw(y); for (let x = cx - w; x < cx + w; x++) { let c = b.get(x, y); const u = (x - (cx - w)) / (2 * w);
      if (u < 0.22) c = dn(c, 1); else if (u > 0.78) c = up(c, 1); img.px(x, y, c); } vl(img, cx + hw(y) - 1, y, 1, ST[4]); }
  // the corbelled cap: soot-black rim, a lit top
  hl(img, cx - 15, 0, 30, CL[3]); hl(img, cx - 15, 3, 30, DP[0]); hl(img, cx - 14, 7, 28, DP[0]);
  // hoops
  for (const y of [22, 50, 78, 104]) { const w = hw(y) + 1; rc(img, cx - w, y, 2 * w, 3, IR[3]); hl(img, cx - w, y, 2 * w, IR[5]); hl(img, cx - w, y + 2, 2 * w, IR[1]); rc(img, cx - w - 1, y - 1, 3, 5, IR[2]); hl(img, cx - w - 1, y - 1, 3, IR[4]); vl(img, cx + w - 1, y + 1, 2, IR[4]); }
  // a cast clean-out door, shut: frame, panel, a latch bar
  rc(img, 15, 88, 11, 15, IR[2]); hl(img, 15, 88, 11, IR[4]); vl(img, 25, 89, 14, IR[4]); hl(img, 15, 102, 11, IR[0]); rc(img, 17, 90, 7, 11, IR[1]); hl(img, 17, 90, 7, IR[3]); hl(img, 17, 95, 7, IR[3]); rc(img, 21, 94, 3, 2, IR[4]);
  // soot above the door and a rust run
  vl(img, 18, 70, 18, DP[0]); vl(img, 23, 62, 26, DP[0]); vl(img, 10, 30, 14, DP[0]); rustRun(img, 14, 103, 6, 2, 7);
  // plinth: a slag course 8 tall, wider than the shaft
  slagCourse(img, 1, 112, 38, 8, 13, 3);
  return done(img); };

// ---------------------------------------------------------------- slag_pier: a pier of cast slag blocks, 20 wide, glazed faces, an iron cap plate and a slag plinth; 104 tall
const slagPier = () => {
  const img = new Img(28, 104);
  for (let c = 0; c < 8; c++) { const y = 8 + c * 11; if (c % 2) { slag(img, 4, y, 10, 11, { seed: c * 2 }); slag(img, 14, y, 10, 11, { seed: c * 2 + 1 }); } else slag(img, 4, y, 20, 11, { seed: c * 3 }); }
  vl(img, 23, 8, 88, ST[3]);
  rc(img, 2, 4, 24, 4, IR[3]); hl(img, 2, 4, 24, IR[5]); vl(img, 25, 5, 3, IR[4]); hl(img, 2, 7, 24, IR[0]); bolt(img, 5, 5); bolt(img, 21, 5);
  rc(img, 3, 0, 22, 4, IR[2]); hl(img, 3, 0, 22, IR[4]); vl(img, 24, 1, 3, IR[3]);
  slag(img, 2, 96, 24, 8, { seed: 11 });
  rustRun(img, 6, 9, 12, 2, 5); hl(img, 8, 60, 4, AS[0]); hl(img, 17, 74, 4, AS[0]);
  return done(img); };

// ---------------------------------------------------------------- gantry_post: a charred oak post carrying a cap beam, with two knee braces, iron straps, a chain and pulley block hung from the beam (low edge 90); 128 tall
const gantryPost = () => {
  const W = 34, H = 128, img = new Img(W, H);
  char(img, 11, 12, 12, 106, { vert: true, seed: 7 });
  char(img, 0, 2, 34, 10, { vert: false, seed: 3 });
  const sh = new Shape(W, H);
  sh.line(11, 30, 2, 12, 1, 3); sh.line(23, 30, 32, 12, 1, 3);
  render(img, sh, { 1: bx_(BK) });
  for (const y of [46, 74, 100]) { rc(img, 10, y, 14, 3, IR[3]); hl(img, 10, y, 14, IR[5]); hl(img, 10, y + 2, 14, IR[1]); bolt(img, 12, y); bolt(img, 20, y); }
  rc(img, 9, 27, 16, 3, IR[3]); hl(img, 9, 27, 16, IR[5]); hl(img, 9, 29, 16, IR[1]);
  // pulley: an iron strap round the beam end, a short chain, a block 8 wide and 12 tall
  rc(img, 4, 2, 4, 12, IR[3]); hl(img, 4, 2, 4, IR[5]); vl(img, 7, 3, 11, IR[4]);
  chainV(img, 6, 14, 26, IR); rc(img, 3, 26, 7, 12, IR[2]); hl(img, 3, 26, 7, IR[4]); vl(img, 9, 27, 11, IR[3]); rc(img, 5, 29, 3, 5, DP[0]); hl(img, 4, 37, 5, IR[1]);
  slag(img, 7, 118, 20, 10, { seed: 13 });
  hl(img, 13, 70, 2, DP[0]);
  return done(img); };
const bx_ = (R) => ({ R, b: 3, mode: 'box', hi: 1 });

// ---------------------------------------------------------------- lamp_post (flames): a cast-iron lamp post: a flared foot, a slim shaft with collars, a caged lantern under a hood; flame at 98; 126 tall
const lampPost = () => {
  const img = new Img(30, 126);
  // foot and shaft
  rc(img, 8, 118, 14, 8, IR[2]); hl(img, 8, 118, 14, IR[5]); vl(img, 21, 119, 7, IR[4]); hl(img, 8, 125, 14, IR[0]);
  for (let j = 0; j < 18; j++) { const w = 3 + Math.round((17 - j) * 0.4); for (let x = 15 - w; x < 15 + w; x++) img.px(x, 100 + j, x >= 15 ? IR[4] : IR[2]); }
  for (let y = 40; y < 100; y++) { img.px(12, y, IR[1]); img.px(13, y, IR[2]); img.px(14, y, IR[3]); img.px(15, y, IR[4]); img.px(16, y, IR[5]); img.px(17, y, IR[3]); }
  for (const y of [58, 92]) { rc(img, 10, y, 10, 3, IR[3]); hl(img, 10, y, 10, IR[5]); hl(img, 10, y + 2, 10, IR[1]); }
  // scroll brackets under the lantern
  for (const [dx, s] of [[-1, 0], [1, 1]]) for (let k = 0; k < 7; k++) img.px(15 + dx * (4 + k), 40 - Math.round(k * 0.6) + (k > 4 ? 1 : 0), s ? IR[4] : IR[2]);
  rc(img, 6, 37, 18, 3, IR[3]); hl(img, 6, 37, 18, IR[5]); vl(img, 23, 38, 2, IR[4]); hl(img, 6, 39, 18, IR[0]);
  // the cage: four bars round a dark open body, a hood, a finial
  rc(img, 8, 17, 14, 20, DP[0]); hl(img, 8, 17, 14, DP[1]);
  for (const x of [8, 13, 18, 21]) { vl(img, x, 16, 21, x > 14 ? IR[4] : IR[2]); }
  hl(img, 8, 26, 14, IR[2]); hl(img, 8, 27, 14, IR[4]); hl(img, 8, 33, 14, IR[2]);
  for (let j = 0; j < 11; j++) { const w = 3 + Math.round(j * 0.95); for (let x = 15 - w; x < 15 + w; x++) img.px(x, 5 + j, x >= 15 ? (j > 8 ? IR[4] : IR[5]) : (j > 8 ? IR[2] : IR[3])); }
  hl(img, 4, 15, 22, IR[4]); hl(img, 4, 16, 22, IR[1]); rc(img, 13, 1, 4, 4, IR[3]); hl(img, 13, 1, 4, IR[5]); img.px(14, 0, IR[4]); img.px(15, 0, IR[4]);
  rustRun(img, 11, 62, 18, 2, 3);
  return { img: done(img), flames: [[15, 28]] }; };

// ---------------------------------------------------------------- timber_post: a charred shed post with an iron strap cap, a burnt joist pocket, and a slag stump foot; 108 tall
const timberPost = () => {
  const img = new Img(24, 108);
  char(img, 6, 10, 12, 90, { vert: true, seed: 11 });
  rc(img, 5, 3, 14, 8, IR[3]); hl(img, 5, 3, 14, IR[5]); vl(img, 18, 4, 7, IR[4]); hl(img, 5, 10, 14, IR[1]); bolt(img, 7, 5); bolt(img, 14, 5);
  rc(img, 4, 0, 16, 3, IR[2]); hl(img, 4, 0, 16, IR[4]);
  // a joist pocket burnt out and a strap lower down
  rc(img, 12, 30, 6, 10, DP[0]); hl(img, 12, 30, 6, BK[0]); hl(img, 13, 40, 5, BK[3]); rc(img, 9, 34, 3, 3, BK[1]);
  rc(img, 5, 60, 14, 3, IR[2]); hl(img, 5, 60, 14, IR[4]); hl(img, 5, 62, 14, IR[0]); bolt(img, 7, 60);
  hl(img, 7, 78, 3, BK[3]); hl(img, 13, 86, 3, BK[3]);
  slag(img, 2, 100, 20, 8, { seed: 8 });
  rustRun(img, 8, 63, 9, 2, 2);
  return done(img); };

export const ITEMS_D = [
  D('ex_cast_iron_column', 'Cast-iron column: fluted shaft, bolted collars, flared capital, slag plinth (110 tall)', 'floor', 28, 110, ironColumn),
  D('ex_chimney_foot', 'Foot of a stack: tapered banded brick, iron hoops, corbelled cap, cast clean-out door (120 tall)', 'floor', 40, 120, chimneyFoot),
  D('ex_slag_pier', 'Pier of cast slag blocks with glazed faces, iron cap plate and slag plinth (104 tall)', 'floor', 28, 104, slagPier),
  D('ex_gantry_post', 'Charred oak gantry post with a cap beam, two knee braces, straps and a hung pulley block (128 tall)', 'floor', 34, 128, gantryPost),
  D('ex_lamp_post', 'Cast-iron lamp post with a caged lantern under a hood (flame at 98; 126 tall)', 'floor', 30, 126, lampPost),
  D('ex_timber_post', 'Charred shed post with an iron strap cap and a burnt joist pocket on a slag stump (108 tall)', 'floor', 24, 108, timberPost),
];
