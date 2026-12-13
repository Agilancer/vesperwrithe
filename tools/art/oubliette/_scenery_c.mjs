// Oubliette scenery part C: low FRONT-layer floor pieces (all at most 40 px, drawn over Straker's feet).
import { Img, Shape, render, chainV, idx, hash, block, E, Z, HP, Wd, I, St, DP, Bn, Mo, Ru, Lt, Rg, Rp, Ea, W, FL, WA, MS, BR, S, Hy, Dt, Bk, OL, done, ct, box, cyl, ball, flat, over, strap, rivets, rod, ringI, links, rust, glint, shade, oak } from './_scenery_kit.mjs';

function legIrons() { // two cuffs on a short chain, lying open on the floor
  const w = 34, h = 11, img = new Img(w, h);
  for (const cx of [6, 27]) { ringI(img, cx, 5.5, 2.4, 4.8, I, 3, { a0: -2.6, a1: 2.6 }); img.px(cx + 4, 4, I[5]); img.px(cx + 4, 6, I[1]); block(img, cx + (cx < 10 ? 3 : -5), 3, 3, 5, I, 3); img.px(cx - 4, 5, I[0]); }
  links(img, 11, 6, 22, 6, I, { sag: 2, step: 3 }); rust(img, [[4, 3, 2, 2], [26, 7, 2, 2]]); glint(img, 5, 1, 3, I[5]);
  for (let x = 2; x < 32; x++) over(img, x, 10, DP[1]);
  return done(img);
}
function ballChain() {
  const w = 38, h = 16, img = new Img(w, h), sh = new Shape(w, h);
  sh.ell(29, 8, 6.5, 6.5, 1); render(img, sh, { 1: ball(I, 3) }); img.px(31, 4, I[6]); img.px(32, 4, I[5]); img.px(32, 5, I[5]);
  rust(img, [[25, 10, 3, 2]]); block(img, 22, 5, 3, 3, I, 3);
  links(img, 4, 12, 22, 7, I, { sag: 4, step: 3 }); ringI(img, 4, 11.5, 2, 4.2, I, 3, { a0: -2.8, a1: 2.8 }); img.px(8, 11, I[5]);
  for (let x = 0; x < 36; x++) over(img, x, 15, DP[1]);
  return done(img);
}
function brokenShackle() { // a cuff with its pin sprung and a link torn open
  const w = 22, h = 13, img = new Img(w, h);
  ringI(img, 7, 6.5, 3, 5.5, I, 3, { a0: -2.3, a1: 2.6 }); block(img, 11, 2, 4, 4, I, 3); img.px(12, 3, I[5]); rust(img, [[3, 8, 3, 2], [11, 6, 2, 2]]);
  ringI(img, 16, 8.5, 1.5, 3, I, 3, { a0: -2.2, a1: 1.2 }); ringI(img, 19, 5, 1.4, 2.8, I, 4, { a0: 0.3, a1: 5 });
  for (let x = 1; x < 21; x++) over(img, x, 12, DP[1]); glint(img, 5, 1, 3, I[5]);
  return done(img);
}
function chamberPot() { // a squat round clay pot, rim wider than the body, one loop handle
  const w = 22, h = 14, img = new Img(w, h);
  for (let y = 3; y < 13; y++) { const v = (y - 3) / 9, hw = 7.2 * Math.sqrt(1 - Math.pow((v - 0.45) / 0.62, 2)) + (y < 5 ? 0.3 : 0); for (let x = Math.round(9 - hw); x < Math.round(9 + hw); x++) { const u = (x - (9 - hw)) / (2 * hw); img.px(x, y, idx(Ea, 4 + (u > 0.68 ? 1 : u < 0.22 ? -1 : 0) - (y > 10 ? 1 : 0))); } }
  for (let x = 1; x < 17; x++) { img.px(x, 1, Ea[x > 9 ? 5 : 4]); img.px(x, 2, Ea[x > 9 ? 3 : 2]); } for (let x = 3; x < 15; x++) img.px(x, 0, DP[0]);
  for (let x = 4; x < 7; x++) over(img, x, 6, Ea[5]); ringI(img, 17.5, 7, 1.3, 3.4, Ea, 3, { a0: -2.0, a1: 2.0 });
  for (let x = 3; x < 15; x++) over(img, x, 12, Ea[1]);
  return done(img);
}
function breadTray() { // an oak tray with a heel of black bread, a tin cup of water, a spoon
  const w = 34, h = 16, img = new Img(w, h);
  block(img, 1, 11, 31, 3, Wd, 3); for (let x = 2; x < 31; x += 6) img.px(x, 12, Wd[1]); block(img, 0, 9, 3, 3, Wd, 4); block(img, 30, 9, 3, 3, Wd, 4);
  for (let j = 0; j < 6; j++) { const hw = 7 - Math.abs(j - 3) * 0.6 | 0; for (let x = 4; x < 4 + 10 - (j === 0 ? 3 : 0); x++) img.px(x, 4 + j, idx(Ea, 3 + (j === 0 ? 1 : 0) + (x > 11 ? 1 : x < 6 ? -1 : 0) - (j > 4 ? 1 : 0))); }
  for (const [x, y] of [[7, 6], [9, 7], [6, 8]]) img.px(x, y, Ea[1]); img.hline(5, 9, 4, Ea[5]);
  for (let j = 0; j < 8; j++) for (let x = 20; x < 27; x++) { const u = (x - 20) / 6, hw = j > 5 ? 0.5 : 0; img.px(x, 3 + j, I[u > 0.7 ? 3 : u > 0.35 ? 2 : 1]); } img.hline(20, 26, 3, I[4]); img.hline(21, 25, 4, WA[2]); img.hline(22, 24, 4, WA[3]);
  for (let y = 5; y < 9; y++) over(img, 27 + (y === 5 || y === 8 ? 0 : 1), y, I[2]);
  rod(img, 13, 9, 17, 6, Wd, 3, 1); img.px(18, 5, Wd[4]); img.px(19, 5, Wd[4]);
  return done(img);
}
function ropeCoil() {
  const w = 26, h = 13, img = new Img(w, h);
  for (let j = 0; j < 11; j++) { const hw = Math.min(12, 7 + j * 1.4 - (j > 8 ? (j - 8) * 1 : 0)) | 0; for (let x = 13 - hw; x < 13 + hw; x++) { const k = (x + j * 2) % 4; const u = (x - (13 - hw)) / (2 * hw); img.px(x, 1 + j, idx(Rg, 2 + (k < 2 ? 1 : 0) + (u > 0.72 ? 1 : u < 0.2 ? -1 : 0) + (j % 3 === 2 ? -1 : 0))); } }
  for (let j = 0; j < 4; j++) { img.px(22 + j, 10 + (j > 1 ? 1 : 0), Rg[j % 2 ? 2 : 3]); } img.px(26 - 1, 12, Rg[1]);
  for (let j = 0; j < 4; j++) img.px(10 + j, 0, Rg[3]);
  return done(img);
}
function puddle() {
  const w = 34, h = 8, img = new Img(w, h);
  for (let y = 0; y < 5; y++) { const hw = [11, 15, 16.5, 15, 10][y]; for (let x = Math.round(17 - hw); x < Math.round(17 + hw); x++) img.px(x, 3 + y, WA[y < 2 ? 2 : 1]); }
  for (let x = 6; x < 13; x++) img.px(x, 4, MS[2]); for (let x = 20; x < 24; x++) img.px(x, 5, MS[3]); for (let x = 25; x < 29; x++) img.px(x, 4, MS[1]);
  img.px(17, 5, MS[3]); img.px(16, 6, WA[3]); img.px(18, 6, WA[3]);
  return img;
}
function boot() { // one lone boot, stood on its sole, the leather split at the toe
  const w = 22, h = 18, img = new Img(w, h);
  for (let y = 0; y < 9; y++) for (let x = 11; x < 18; x++) img.px(x, y, idx(Lt, 2 + (x > 15 ? 1 : x < 13 ? -1 : 0) - (y > 6 ? 1 : 0)));
  img.hline(11, 17, 0, Lt[5]); img.hline(12, 16, 1, DP[0]);
  for (let y = 8; y < 15; y++) { const x0 = y < 10 ? 10 : y < 12 ? 4 : 1; for (let x = x0; x < 19; x++) { if (x > 17 && y < 12) continue; img.px(x, y, idx(Lt, 2 + (y < 10 ? 1 : 0) + (x > 14 ? 1 : x < 6 ? -1 : 0) - (y > 12 ? 1 : 0))); } }
  img.hline(1, 18, 15, Dt[0]); img.hline(2, 18, 16, Dt[1]); img.hline(12, 17, 15, Dt[2]);
  for (let x = 0; x < 4; x++) for (let y = 11; y < 14; y++) if (x + y > 11 && x < 3) img.px(x, y, y === 12 ? DP[0] : Lt[0]);
  img.px(8, 11, Bn[2]); img.px(9, 11, Bn[2]); img.px(14, 4, Rg[1]); img.px(15, 5, Rg[1]); img.hline(13, 16, 8, Lt[0]);
  return done(img);
}
function ragPile() {
  const w = 30, h = 13, img = new Img(w, h);
  for (let j = 0; j < 12; j++) { const hw = [5, 9, 12, 14, 15, 15, 15, 15, 15, 14, 14, 14][j]; for (let x = 15 - hw; x < 15 + hw; x++) { const f = Math.sin((x + j * 1.5) / 3.2); img.px(x, 1 + j, idx(Rp, 2 + (f > 0.4 ? 1 : f < -0.5 ? -1 : 0) + (j < 2 ? 1 : 0) - (j > 9 ? 1 : 0) + (x > 22 ? 0 : 0))); } }
  for (let j = 0; j < 5; j++) { img.px(9 + j, 6 + (j >> 1), Rp[0]); img.px(18 + (j >> 1), 3 + j, Rg[1]); } img.px(2, 12, Rp[2]); img.px(27, 12, Rp[2]); img.px(26, 11, Rp[3]);
  for (const [x, y] of [[21, 5], [22, 5], [22, 6]]) img.px(x, y, E.blood[1]);
  return done(img);
}
function chainHeap() {
  const w = 32, h = 15, img = new Img(w, h);
  for (let k = 0; k < 24; k++) { const x = 3 + Math.floor(hash(k, 3, 1) * 26), y = 4 + Math.floor(hash(k, 3, 2) * 9), edge = Math.abs(x - 16) / 14; if (y < 3 + edge * 8) continue;
    if (k % 2) ringI(img, x + 1.5, y + 1.5, 0.7, 2.1, I, 3); else { block(img, x, y, 4, 2, I, 3, { hi: 1 }); img.px(x + 3, y, I[5]); } }
  for (let x = 6; x < 27; x++) for (let y = 11; y < 14; y++) if (!img.a(x, y)) img.px(x, y, I[y === 13 ? 0 : 1]);
  links(img, 2, 12, 12, 6, I, { step: 3 }); ringI(img, 25, 6, 0.7, 2.3, I, 4); ringI(img, 17, 7.5, 0.7, 2.3, I, 4); glint(img, 15, 4, 2, I[5]);
  return done(img);
}
export const ITEMS = [
  { k: 'leg_irons', title: 'Leg irons', at: 'floor', layer: 'front', paint: legIrons },
  { k: 'ball_chain', title: 'Ball and chain', at: 'floor', layer: 'front', paint: ballChain },
  { k: 'broken_shackle', title: 'Broken shackle', at: 'floor', layer: 'front', paint: brokenShackle },
  { k: 'chamber_pot', title: 'Chamber pot', at: 'floor', layer: 'front', paint: chamberPot },
  { k: 'bread_tray', title: 'Bread-and-water tray', at: 'floor', layer: 'front', paint: breadTray },
  { k: 'rope_coil', title: 'Rope coil', at: 'floor', layer: 'front', paint: ropeCoil },
  { k: 'puddle', title: 'Puddle', at: 'floor', layer: 'front', paint: puddle },
  { k: 'boot', title: 'Lost boot', at: 'floor', layer: 'front', paint: boot },
  { k: 'rag_pile', title: 'Pile of rags', at: 'floor', layer: 'front', paint: ragPile },
  { k: 'chain_heap', title: 'Heap of chain', at: 'floor', layer: 'front', paint: chainHeap },
];
