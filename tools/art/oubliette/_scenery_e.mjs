// Oubliette scenery part E: the remaining floor props.
import { Img, Shape, render, chainV, idx, hash, block, E, Z, HP, Wd, I, St, DP, Bn, Mo, Ru, Lt, Rg, Rp, Ea, W, FL, WA, MS, BR, S, Hy, Dt, Bk, OL, done, ct, box, cyl, cylH, ball, flat, over, ashlar, strap, rivets, rod, ringI, links, rust, glint, wet, moss, barrel, oak } from './_scenery_kit.mjs';

function mopBucket() {
  const w = 28, h = 44, img = new Img(w, h);
  rod(img, 11, 28, 17, 1, Wd, 3, 2);
  for (let y = 0; y < 14; y++) { const hw = 7 - y * 0.12 + Math.sin(y / 14 * Math.PI) * 0.8; for (let x = Math.round(11 - hw); x < Math.round(11 + hw); x++) { const u = (x - (11 - hw)) / (2 * hw); let t = 3 + (u > 0.7 ? 1 : u < 0.15 ? -1 : 0); if (x % 4 === 0) t -= 1; if (y < 1) t += 1; img.px(x + 0, 28 + y, idx(Wd, t)); } }
  for (const y of [31, 38]) for (let x = 5; x < 19; x++) { if (img.a(x, y)) { img.px(x, y, I[x > 14 ? 4 : 3]); img.px(x, y + 1, I[1]); } }
  for (let k = 0; k < 7; k++) { const x = 6 + k * 2; for (let j = 0; j < 5 + (k % 3); j++) img.px(x - (k < 3 ? 1 : 0), 24 + j, idx(Rp, 2 + (k % 2) + (j > 4 ? -1 : 0))); }
  for (let j = 0; j < 4; j++) { img.px(4 - (j >> 1), 27 + j, Rp[1]); img.px(18 + (j >> 1), 27 + j, Rp[2]); }
  for (let j = 0; j < 8; j++) { img.px(5, 28 - j / 2 | 0, Rg[2]); }
  ringI(img, 11, 28, 6.5, 7.8, I, 3, { a0: -3.14, a1: 0 }); for (let x = 4; x < 19; x++) over(img, x, 40, DP[1]);
  return done(img);
}
function thumbscrewPress() {
  const w = 28, h = 26, img = new Img(w, h);
  block(img, 2, 14, 24, 12, Wd, 3); for (let x = 3; x < 25; x++) img.px(x, 25, Wd[1]); img.px(8, 20, Wd[1]); img.px(9, 20, Wd[1]); img.px(18, 18, Wd[5]);
  block(img, 4, 11, 16, 3, I, 3); rivets(img, [[5, 12], [17, 12]]);
  block(img, 4, 3, 4, 8, I, 3); block(img, 15, 3, 4, 8, I, 3); for (let y = 4; y < 10; y++) { img.px(8, y, I[1]); } // two jaws
  for (let x = 8; x < 15; x++) img.px(x, 5, I[2]);
  for (let x = 19; x < 25; x++) { img.px(x, 6, I[4]); img.px(x, 7, I[3]); } for (let x = 20; x < 25; x += 2) img.px(x, 8, I[1]); // the screw through the moving jaw
  block(img, 25, 1, 2, 11, I, 4); for (let y = 2; y < 11; y++) img.px(26, y, I[5]); // the T handle
  glint(img, 4, 3, 4, I[5]); rust(img, [[16, 5, 2, 3]]);
  return done(img);
}
function ledgerStand() {
  const w = 30, h = 44, img = new Img(w, h);
  for (const [x, l] of [[6, 1], [19, -1]]) rod(img, 14, 38, x, 43, Wd, 3, 2);
  block(img, 13, 14, 4, 26, Wd, 3); for (let y = 15; y < 38; y += 7) img.px(14, y, Wd[1]);
  block(img, 11, 33, 8, 2, Wd, 4);
  const sh = new Shape(w, h); sh.poly([[1, 12], [28, 5], [28, 9], [1, 16]], 1); render(img, sh, { 1: box(Wd, 3, { hi: 1 }) });
  for (let i = 0; i < 24; i++) { const x = 4 + i, y = Math.round(12 - i * 7 / 27) - 1; img.px(x, y, Bn[i % 6 === 5 ? 1 : 4]); img.px(x, y - 1, Lt[i < 2 ? 1 : 3]); }
  block(img, 2, 12, 2, 5, Wd, 4); img.px(24, 3, DP[0]); img.px(25, 3, DP[0]); rod(img, 25, 3, 27, 0, Bn, 4, 1);
  for (let x = 6; x < 22; x += 5) img.px(x, 8, Rg[0]);
  return done(img);
}
function saltCrock() {
  const w = 18, h = 18, img = new Img(w, h), sh = new Shape(w, h);
  sh.turn(8, [[5, 5.2], [7, 5.5], [8, 6.6], [13, 7.6], [17, 6.5], [18, 5.4]], 1); render(img, sh, { 1: cyl(St, 3) });
  for (let x = 2; x < 15; x++) { img.px(x, 8, St[6]); } for (let x = 3; x < 15; x++) over(img, x, 9, St[2]);
  for (let y = 0; y < 5; y++) for (let x = 3; x < 14; x++) { const hw = 5.5 - y * 0.1; if (Math.abs(x + 0.5 - 8.5) < hw) img.px(x, y + 2 + (y > 3 ? 1 : 0), idx(Wd, 3 + (x > 10 ? 1 : x < 6 ? -1 : 0))); }
  img.hline(3, 14, 6, Wd[1]); block(img, 6, 0, 5, 3, Wd, 4);
  for (const [x, y, l] of [[4, 10, 6], [11, 11, 5]]) for (let j = 0; j < l; j++) over(img, x, y + j, Bn[j % 2 ? 2 : 4]); img.px(12, 16, Bn[3]); img.px(13, 17, Bn[2]); img.px(4, 17, Bn[3]);
  return done(img);
}
function mossClump() {
  const w = 30, h = 16, img = new Img(w, h);
  for (let j = 0; j < 8; j++) { const hw = 6 + j * 1.1; for (let x = Math.round(15 - hw); x < Math.round(15 + hw); x++) { const u = (x - (15 - hw)) / (2 * hw); img.px(x, 8 + j, idx(St, 3 + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0) - (j > 6 ? 1 : 0))); } }
  for (let x = 4; x < 27; x += 3) img.px(x, 11 + (x % 2), St[1]); glint(img, 12, 8, 6, St[6]);
  moss(img, 5, 8, 20, 6, 5); moss(img, 8, 7, 12, 7, 5);
  for (const x of [8, 20]) { img.px(x, 14, Mo[2]); img.px(x, 15, Mo[1]); }
  return done(img);
}
function mushrooms() {
  const w = 26, h = 20, img = new Img(w, h);
  for (const [cx, base, r, st, hh] of [[6, 19, 5.5, 5, 6], [14, 19, 4, 11, 5], [20, 19, 3, 7, 4]]) {
    for (let j = 0; j < st; j++) for (let i = -1; i < 1; i++) img.px(cx + i, base - j, Bn[i ? 3 : 1]);
    const top = base - st - hh; for (let j = 0; j < hh; j++) { const hw = r * Math.sqrt(1 - Math.pow((hh - 1 - j) / hh, 2)) + 0.4; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x - (cx - hw)) / (2 * hw); img.px(x, top + j, idx(Ea, 2 + (u > 0.65 ? 1 : u < 0.25 ? -1 : 0) + (j === 0 ? 1 : 0) - (j === hh - 1 ? 2 : 0))); } }
    img.px(cx + 1, top + 1, Bn[4]); img.px(cx - 2, top + 2, Bn[3]); img.hline(Math.round(cx - r), Math.round(cx + r) - 1, top + hh - 1, Ea[0]); }
  for (let x = 1; x < 25; x++) if (hash(x, 4) > 0.45) img.px(x, 19, Mo[2]); img.px(3, 18, Mo[3]); img.px(11, 18, Mo[4]);
  return done(img);
}
function hotIronBucket() {
  const w = 28, h = 30, img = new Img(w, h);
  for (const [x, y, ex, ey] of [[11, 12, 3, 1], [14, 12, 15, 0], [16, 12, 24, 3]]) rod(img, x, y, ex, ey, I, 3, 2);
  block(img, 1, 0, 5, 3, I, 3); img.px(2, 1, DP[0]); // a brand head: a flat plate cut with a letter
  ringI(img, 15.5, 2, 0.7, 2.6, I, 4); block(img, 22, 1, 5, 4, I, 3); ringI(img, 24.5, 6, 1, 2.2, I, 4);
  barrel(img, 4, 12, 20, 17, I, 3, 0); for (const y of [15, 25]) for (let x = 5; x < 23; x++) { img.px(x, y, I[x > 17 ? 5 : 4]); img.px(x, y + 1, I[1]); }
  for (let x = 6; x < 22; x++) { img.px(x, 12, E.water[2]); img.px(x, 13, E.water[1]); } for (let x = 9; x < 14; x++) img.px(x, 12, MS[2]);
  ringI(img, 14, 13, 9.5, 10.6, I, 3, { a0: -3.14, a1: 0 }); rust(img, [[7, 18, 3, 3], [18, 22, 3, 3]]);
  return done(img);
}
function pincersBlock() {
  const w = 26, h = 26, img = new Img(w, h);
  block(img, 4, 8, 17, 17, Wd, 3); for (let y = 10; y < 24; y += 3) for (let x = 6; x < 19; x += 4) if (hash(x, y, 2) > 0.5) img.px(x, y, Wd[1]); img.hline(5, 20, 8, Wd[6]); for (let x = 4; x < 21; x++) img.px(x, 24, Wd[0]);
  for (let j = 0; j < 4; j++) { img.px(6 + j, 8 + (j > 1 ? 1 : 0), Wd[1]); } for (const [x, y] of [[14, 12], [15, 12], [15, 13], [9, 18]]) img.px(x, y, E.blood[0]);
  rod(img, 2, 2, 20, 6, I, 3, 2); rod(img, 2, 6, 20, 2, I, 3, 2); img.px(10, 4, I[5]); img.px(11, 4, I[0]); // two arms crossed at a rivet
  block(img, 0, 1, 4, 2, I, 4); block(img, 0, 5, 4, 2, I, 4); img.px(21, 0, I[5]); img.px(22, 1, I[4]); img.px(21, 7, I[1]); img.px(22, 7, I[3]);
  return done(img);
}
function limeSacks() {
  const w = 38, h = 26, img = new Img(w, h);
  const sack = (x0, x1, yb, hh, seed) => { for (let j = 0; j < hh; j++) { const v = j / hh, hw = (x1 - x0) / 2 * (0.78 + 0.22 * Math.sin(Math.min(1, v * 1.4) * Math.PI / 1.2 + 0.5)); const c = (x0 + x1) / 2; for (let x = Math.round(c - hw); x < Math.round(c + hw); x++) { const u = (x - (c - hw)) / (2 * hw); img.px(x, yb - hh + j, idx(Hy, 2 + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0) + (j === 0 ? 1 : 0) - (j > hh - 3 ? 1 : 0) + (hash(x >> 2, j >> 2, seed) > 0.85 ? -1 : 0))); } } img.px(x0 + 1, yb - hh + 2, Rg[1]); img.px(x0, yb - hh + 3, Rg[2]); };
  sack(1, 30, 26, 13, 3); sack(8, 28, 14, 11, 5);
  for (const [x, y] of [[0, 18], [0, 19], [1, 20], [30, 22], [31, 23]]) img.px(x, y, Hy[3]);
  for (let j = 0; j < 3; j++) img.px(3 + j, 17 + j, Rg[1]); for (let x = 6; x < 14; x++) over(img, x, 13, Hy[1]);
  for (let x = 30; x < 37; x++) { img.px(x, 25, Bn[3]); if (x < 35) img.px(x, 24, Bn[4]); if (x < 33 && x > 31) img.px(x, 23, Bn[4]); } img.px(14, 14, Bn[4]); img.px(15, 15, Bn[3]);
  return done(img);
}
function pitchPot() {
  const w = 24, h = 20, img = new Img(w, h), sh = new Shape(w, h);
  sh.turn(11, [[3, 6.5], [5, 8], [9, 9.8], [15, 8.4], [17, 6]], 1); render(img, sh, { 1: cyl(I, 3) });
  for (const x of [4, 10, 17]) { img.px(x, 17, I[x > 12 ? 4 : 2]); img.px(x, 18, I[2]); img.px(x, 19, I[1]); }
  for (let x = 3; x < 20; x++) { img.px(x, 3, I[5]); img.px(x, 4, Dt[0]); } for (let x = 5; x < 18; x++) img.px(x, 4, Dt[x > 12 ? 2 : 1]);
  for (const [x, y, l] of [[8, 5, 9], [14, 5, 6], [11, 5, 4]]) for (let j = 0; j < l; j++) { img.px(x, y + j, Dt[j > l - 2 ? 2 : 0]); } img.px(9, 15, Dt[1]); img.px(15, 11, Dt[1]);
  ringI(img, 11, 4, 7.6, 9, I, 3, { a0: -3.14, a1: 0 }); rod(img, 15, 4, 21, 0, Wd, 3, 2); rod(img, 15, 4, 19, 2, Dt, 0, 1);
  rust(img, [[6, 11, 3, 2]]);
  return done(img);
}
export const ITEMS = [
  { k: 'mop_bucket', title: 'Mop in a pail', at: 'floor', paint: mopBucket },
  { k: 'thumbscrew_press', title: 'Thumbscrew press on a block', at: 'floor', paint: thumbscrewPress },
  { k: 'ledger_stand', title: 'Gaoler\'s ledger stand', at: 'floor', paint: ledgerStand },
  { k: 'salt_crock', title: 'Salt crock', at: 'floor', paint: saltCrock },
  { k: 'moss_clump', title: 'Mossy rubble', at: 'floor', paint: mossClump },
  { k: 'mushrooms', title: 'Cellar mushrooms', at: 'floor', paint: mushrooms },
  { k: 'iron_bucket', title: 'Bucket of branding irons', at: 'floor', paint: hotIronBucket },
  { k: 'pincers_block', title: 'Pincers on a chopping block', at: 'floor', paint: pincersBlock },
  { k: 'lime_sacks', title: 'Sacks of lime', at: 'floor', paint: limeSacks },
  { k: 'pitch_pot', title: 'Pot of pitch', at: 'floor', paint: pitchPot },
];
