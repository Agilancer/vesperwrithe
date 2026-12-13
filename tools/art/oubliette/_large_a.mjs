// The Oubliette: LARGE showpieces, part A.
//  cell_front  136x104  a stone cell front with its barred iron door shut (72 x 44 opening), a barred window beside it, straw and a pallet inside
//  guard_desk  184x112  the gaoler's desk (two pedestals, kneehole), the wall rack of numbered keys above it, a lantern, ledger, mug, bell, a stool
import { Img, Shape, render, chainV, idx, hash, block, E, Z, HP, Wd, I, St, DP, Bn, Mo, Ru, Lt, Rg, Rp, Ea, W, FL, WA, MS, BR, S, Hy, Dt, Bk, VD, OL, done, ct, box, cyl, cylH, ball, flat, over, ashlar, strap, rivets, rod, ringI, links, rust, glint, wet, moss, keyV, keyhole, padlock, bars, hollow, blk, oak, straw, bellMark, bigBell, skl, shade, hookJ } from './_scenery_kit.mjs';

function cellFront() {
  const w = 140, h = 106, img = new Img(w, h), FY = 102;
  ashlar(img, 0, 0, w, FY, { R: St, b: 3, ch: 9, bw: 20, seed: 21 });
  const X0 = 48, X1 = 92, Y0 = 30; // the opening: 44 wide, 72 tall (floor at FY)
  // the dim cell inside: back wall, a pallet and a straw heap, seen through the bars
  for (let y = Y0; y < FY; y++) for (let x = X0; x < X1; x++) img.px(x, y, DP[y < Y0 + 2 || x < X0 + 2 ? 0 : y > FY - 14 ? 1 : 0 + (hash(x >> 3, y >> 3, 4) > 0.8 ? 1 : 0)]);
  block(img, 66, 88, 24, 4, Wd, 2); block(img, 84, 92, 3, 10, Wd, 1); block(img, 67, 92, 3, 10, Wd, 1); // the pallet bed
  straw(img, 50, 72, FY - 2, 10, 5, Hy, 2); for (let x = 70; x < 90; x++) over(img, x, 86, Rp[0]);
  img.rect(80, 72, 8, 3, DP[2]); // a shape on the wall: a hook with a chain
  chainV(img, 56, Y0 + 1, Y0 + 14, I);
  // flat-arch lintel of voussoirs, jamb stones
  for (let i = 0; i < 9; i++) { const x = X0 - 6 + i * 6; block(img, x, Y0 - 12, 6, 12, St, i % 2 ? 4 : 3); }
  for (let x = X0 - 6; x < X1 + 6; x++) img.px(x, Y0 - 13, St[2]);
  for (let y = Y0; y < FY; y++) { img.px(X0 - 1, y, St[1]); img.px(X1, y, St[5]); }
  blk(img, X0 - 9, FY - 3, X1 - X0 + 18, 3, St, 5); for (let x = X0 - 8; x < X1 + 8; x++) img.px(x, FY - 1, St[2]);
  // the grille door
  const dx0 = X0 + 1, dx1 = X1 - 1;
  bars(img, dx0 + 5, dx1 - 8, Y0 + 3, FY - 5, 6, 3, 2);
  strap(img, dx0, Y0, 3, FY - 2 - Y0, 3, 7); strap(img, dx1 - 3, Y0, 3, FY - 2 - Y0, 3, 7);
  for (const y of [Y0, Y0 + 24, Y0 + 47, FY - 6]) strap(img, dx0, y, dx1 - dx0, 3, 3, 6);
  rivets(img, [[dx0 + 5, Y0 + 25], [dx0 + 17, Y0 + 25], [dx0 + 29, Y0 + 25], [dx0 + 11, Y0 + 48], [dx0 + 23, Y0 + 48], [dx0 + 35, Y0 + 48]]);
  for (let x = dx0; x < dx1; x++) { img.px(x, Y0, I[5]); } rust(img, [[dx0 + 14, Y0 + 34, 3, 4], [dx0 + 30, Y0 + 52, 3, 4], [dx0 + 9, Y0 + 10, 3, 3]]);
  // lock box on the closing stile, with the bell cast on its plate; a hasp
  block(img, dx1 - 15, Y0 + 30, 14, 15, I, 3); rivets(img, [[dx1 - 14, Y0 + 31], [dx1 - 5, Y0 + 31], [dx1 - 14, Y0 + 41], [dx1 - 5, Y0 + 41]]); bellMark(img, dx1 - 8, Y0 + 33, I, 5); keyhole(img, dx1 - 9, Y0 + 39);
  block(img, dx1 - 22, Y0 + 37, 8, 3, I, 3); glint(img, dx1 - 14, Y0 + 30, 12, I[6]);
  // great strap hinges, pinned deep into the left jamb
  for (const y of [Y0 + 7, Y0 + 33, FY - 22]) { block(img, X0 - 14, y, 22, 4, I, 3); for (let i = 0; i < 5; i++) img.px(X0 - 12 + i * 4, y + 1, I[5]); ringI(img, X0 - 13, y + 2, 0.4, 2.6, I, 3); img.px(X0 - 14, y + 1, I[1]); }
  // the cell number over the door and the window beside it
  block(img, 58, 6, 24, 12, I, 3); rivets(img, [[59, 7], [79, 7], [59, 15], [79, 15]]); for (const x of [64]) for (let j = 0; j < 7; j++) img.px(x, 8 + j, Bn[j % 6 ? 3 : 2]); for (let j = 0; j < 7; j++) { img.px(70 + (j >> 1), 8 + j, Bn[3]); img.px(77 - (j >> 1), 8 + j, Bn[2]); }
  hollow(img, 106, 36, 22, 28, 0, DP); for (let x = 106; x < 128; x++) { img.px(x, 35, St[1]); } for (let y = 36; y < 64; y++) { img.px(105, y, St[1]); img.px(128, y, St[5]); }
  bars(img, 109, 124, 36, 64, 5, 3, 2); for (const y of [44, 55]) { block(img, 106, y, 22, 2, I, 3); } blk(img, 103, 64, 28, 4, St, 5); for (let x = 104; x < 130; x++) img.px(x, 67, St[1]);
  for (let y = 38; y < 50; y++) for (let x = 107; x < 111; x++) over(img, x, y, MS[y < 42 ? 2 : 1]); // cold light on the near bars
  // tether ring, a cut chain, damp, moss
  block(img, 14, 56, 6, 6, I, 3); ringI(img, 17, 68, 4.5, 6.8, I, 3); chainV(img, 17, 75, 90, I); wet(img, 4, 30, 12, St, 1); wet(img, 128, 70, 20, St, 1); wet(img, 34, 46, 10, St, 1);
  moss(img, 6, FY - 1, 14, 4, 3); moss(img, 112, FY - 1, 18, 9, 3); moss(img, 40, FY - 1, 6, 3, 2);
  // straw spilt out over the sill
  straw(img, 34, 52, FY + 2, 7, 3, Hy, 2);
  return done(img);
}

function guardDesk() {
  const w = 190, h = 114, img = new Img(w, h), FY = 112;
  // the key rack: a framed oak board hung with three hook-rails
  oak(img, 14, 2, 150, 66, 3, { bs: 15, seed: 3 }); block(img, 12, 0, 154, 4, Wd, 4); block(img, 12, 66, 154, 3, Wd, 3); block(img, 12, 0, 3, 69, Wd, 3); block(img, 163, 0, 3, 69, Wd, 4);
  for (let y = 4; y < 66; y++) { img.px(15, y, Wd[1]); } rivets(img, [[14, 2], [162, 2], [14, 64], [162, 64]]);
  let n = 0;
  for (const ry of [8, 28, 48]) { block(img, 16, ry, 146, 3, Wd, 2); for (let x = 16; x < 162; x++) img.px(x, ry + 2, Wd[0]);
    for (let k = 0; k < 13; k++) { const x = 21 + k * 11; img.px(x, ry + 1, I[5]); img.px(x, ry + 2, I[3]); n++; if ((n * 7) % 11 === 3) continue;
      const len = 8 + ((n * 5) % 4), ring = (n % 5 === 0); keyV(img, x - 1, ry + 3, len, { teeth: len > 9 ? [len - 3, len - 1] : [len - 2], b: 4 }); if (ring) { ringI(img, x + 3, ry + 5, 1, 2.2, I, 3); } }
    for (let k = 0; k < 13; k += 3) { const x = 21 + k * 11; block(img, x - 1, ry + 14, 5, 4, Bn, 2); img.px(x + 1, ry + 15, DP[0]); } }
  for (let y = 5; y < 66; y += 20) img.hline(16, 161, y + 18 - 18 + 0, Wd[1]);
  // the gaol bell on its bracket, top left outside the rack
  block(img, 168, 2, 4, 36, I, 3); rod(img, 171, 12, 186, 6, I, 3, 2); block(img, 170, 4, 18, 3, I, 3); bigBell(img, 181, 14, 22, 8, BR, { b: 3 }); for (let y = 36; y < 46; y++) { img.px(181, y, Rg[3]); img.px(182, y, Rg[2]); } block(img, 179, 46, 5, 4, Wd, 3);
  // the desk: top, two pedestals of drawers, a dark kneehole between
  const TY = 74; // top of the desk: 38 px over the floor
  hollow(img, 58, TY + 8, 74, FY - TY - 8, 0, DP);
  for (const [x0, x1, kind] of [[16, 58, 0], [132, 174, 1]]) { block(img, x0, TY + 5, x1 - x0, FY - TY - 5, Wd, 3); for (let y = TY + 6; y < FY; y++) { img.px(x0 + 1, y, Wd[1]); img.px(x1 - 2, y, Wd[5]); }
    if (kind === 0) for (const y0 of [TY + 8, TY + 22]) { block(img, x0 + 4, y0, x1 - x0 - 8, 13, Wd, 3); for (let x = x0 + 5; x < x1 - 4; x++) img.px(x, y0 + 12, Wd[1]); block(img, x0 + 15, y0 + 4, 12, 3, I, 3); ringI(img, x0 + 21, y0 + 8, 1.3, 2.6, I, 3); }
    else { block(img, x0 + 4, TY + 8, x1 - x0 - 8, FY - TY - 12, Wd, 3); for (let x = x0 + 6; x < x1 - 6; x += 7) for (let y = TY + 9; y < FY - 6; y++) img.px(x, y, Wd[1]); strap(img, x0 + 4, TY + 14, x1 - x0 - 8, 3, 3, 6); strap(img, x0 + 4, FY - 18, x1 - x0 - 8, 3, 3, 6); padlock(img, x1 - 18, TY + 24, 8, 9); ringI(img, x0 + 10, TY + 38, 1, 2.5, I, 3); } }
  block(img, 12, TY, 166, 5, Wd, 5); for (let x = 12; x < 178; x++) { img.px(x, TY, Wd[6]); img.px(x, TY + 4, Wd[1]); } for (let x = 20; x < 170; x += 31) img.px(x, TY + 2, Wd[2]);
  for (let x = 58; x < 132; x++) img.px(x, FY - 2, Wd[1]);
  block(img, 62, FY - 6, 66, 4, Wd, 3); // a footrail across the kneehole
  // on the desk: a horn lantern (it burns), the ledger and ink, a tin mug, a loaf, a ring of keys
  const lx = 140, ly = TY - 20; const L = new Shape(w, h); L.poly([[lx + 1, ly + 5], [lx + 13, ly + 5], [lx + 10, ly + 1], [lx + 4, ly + 1]], 1); L.rect(lx + 1, ly + 5, 12, 12, 2); L.rect(lx, ly + 17, 14, 3, 3); L.rect(lx, ly + 5, 2, 12, 4); L.rect(lx + 12, ly + 5, 2, 12, 4);
  render(img, L, { 1: box(I, 3, { hi: 1 }), 2: flat(E.hall, 2), 3: box(I, 3), 4: box(I, 3) }); for (let y = ly + 6; y < ly + 17; y++) for (let x = lx + 2; x < lx + 12; x++) img.px(x, y, E.hall[y < ly + 8 ? 3 : x > lx + 9 ? 3 : x < lx + 5 ? 1 : 2]); ringI(img, lx + 7, ly - 1, 1.2, 2.6, I, 3); img.hline(lx + 2, lx + 11, ly + 5, I[4]);
  block(img, 30, TY - 5, 30, 5, Lt, 3); block(img, 30, TY - 7, 14, 3, Bn, 4); block(img, 46, TY - 7, 14, 3, Bn, 3); for (let x = 32; x < 43; x += 3) img.px(x, TY - 6, Rg[0]); for (let x = 48; x < 58; x += 3) img.px(x, TY - 6, Rg[0]); img.px(45, TY - 6, DP[0]); img.px(45, TY - 5, DP[1]);
  block(img, 68, TY - 7, 5, 7, S[0] ? I : I, 4); img.px(69, TY - 7, I[6]); rod(img, 70, TY - 8, 74, TY - 19, Bn, 4, 1); img.px(75, TY - 20, Bn[5]);
  block(img, 82, TY - 9, 8, 9, I, 4); for (let y = TY - 9; y < TY; y++) img.px(83, y, I[6]); ringI(img, 91, TY - 5, 1, 2.6, I, 4, { a0: -1.9, a1: 1.9 }); for (let x = 83; x < 89; x++) img.px(x, TY - 9, MS[2]);
  for (let j = 0; j < 5; j++) { const hw = 6 - Math.abs(j - 2) * 0.7 | 0; for (let x = 100 - hw; x < 100 + hw + 1; x++) img.px(x, TY - 5 + j, Ea[j === 0 ? 4 : x > 100 ? 3 : 2]); } for (let x = 96; x < 104; x += 3) img.px(x, TY - 4, Ea[1]);
  ringI(img, 113, TY - 6, 3.5, 5.8, I, 3); for (const [x, y, l] of [[111, TY - 3, 6], [115, TY - 3, 5]]) for (let j = 0; j < l; j++) img.px(x, y + j - 4, I[j % 2 ? 3 : 4]); keyV(img, 111, TY - 12, 9, { b: 4 });
  // the guard's stool beside the desk
  block(img, 180, FY - 22, 9, 4, Wd, 4); for (const x of [181, 186]) for (let y = FY - 18; y < FY; y++) img.px(x, y, Wd[x > 183 ? 4 : 2]); img.px(182, FY - 18, Wd[1]);
  for (let x = 4; x < 186; x++) over(img, x, FY, DP[1]);
  return { img: done(img), flames: [[lx + 7, ly + 13]] };
}
export const ITEMS = [
  { k: 'cell_front', title: 'Barred cell front and door', at: 'floor', paint: cellFront },
  { k: 'guard_desk', title: 'Guard desk and key rack', at: 'floor', paint: guardDesk },
];
