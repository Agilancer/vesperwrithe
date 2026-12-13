// Oubliette scenery part B: the hung pieces (CEIL) and two more wall pieces. See _scenery_a.mjs for the roster.
import { Img, Shape, render, chainV, idx, hash, block, E, Z, HP, Wd, I, St, DP, Bn, Mo, Ru, Lt, Rg, Rp, Ea, W, FL, WA, MS, BR, S, Hy, Dt, Bk, OL, done, ct, box, cyl, ball, flat, over, ashlar, strap, rivets, rod, ringI, links, rust, glint, hookJ, wet, moss, skl, hollow, blk } from './_scenery_kit.mjs';

export const ropeV = (img, x, y0, y1, w = 2, R = Rg, b = 2) => { for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) img.px(x + i, y, idx(R, b + (i === w - 1 ? 1 : 0) + (((y + i) >> 1) % 2 ? 0 : -1))); };
const eye = (img, x, y) => { block(img, x - 3, y, 7, 4, I, 3); rivets(img, [[x - 2, y + 1], [x + 2, y + 1]]); };

function hungLantern() {
  const w = 18, h = 62, img = new Img(w, h), L = new Shape(w, h);
  eye(img, 9, 0); chainV(img, 9, 4, 26, I); ringI(img, 9, 27, 1.2, 3, I, 3);
  L.poly([[3, 36], [15, 36], [12, 31], [6, 31]], 1); L.rect(3, 36, 12, 14, 2); L.rect(3, 50, 12, 3, 3); L.rect(2, 36, 2, 14, 4); L.rect(14, 36, 2, 14, 4); L.rect(8, 36, 2, 14, 4);
  render(img, L, { 1: box(I, 3, { hi: 1 }), 2: flat(E.hall, 2), 3: box(I, 3), 4: box(I, 3) });
  for (let y = 37; y < 50; y++) { for (let x = 4; x < 8; x++) img.px(x, y, E.hall[y < 39 ? 3 : x < 6 ? 1 : 2]); for (let x = 10; x < 14; x++) img.px(x, y, E.hall[y < 39 ? 3 : x > 11 ? 3 : 2]); }
  img.px(4, 38, E.hall[5]); img.px(5, 38, E.hall[5]); img.px(10, 38, E.hall[5]);
  chainV(img, 9, 27, 31, I); for (const x of [8, 9, 10]) img.px(x, 30, I[4]); // the crown ring
  for (let x = 3; x < 15; x++) img.px(x, 35, I[4]); glint(img, 12, 32, 2, I[5]);
  return { img: done(img), flames: [[9, 43]] };
}
function noose() {
  const w = 16, h = 62, img = new Img(w, h); eye(img, 8, 0); ringI(img, 8, 6.5, 1, 2.6, I, 3);
  ropeV(img, 7, 8, 36, 2);
  for (let k = 0; k < 7; k++) { const y = 36 + k * 2; for (let x = 4; x < 11; x++) { const e = x === 4 || x === 10; if (e && k % 2) continue; img.px(x, y, idx(Rg, 3 + (x > 7 ? 1 : -1) + (k % 2 ? 0 : 0))); img.px(x, y + 1, Rg[x > 7 ? 2 : 1]); } }
  img.px(7, 35, Rg[2]); img.px(8, 35, Rg[3]);
  ringI(img, 8, 55, 3.5, 5.6, Rg, 3); img.hline(6, 10, 50, Rg[3]);
  for (let j = 0; j < 4; j++) { img.px(11 + (j >> 1), 49 + j, Rg[j % 2 ? 1 : 2]); } // the free tail
  return done(img);
}
function chainHoist() {
  const w = 26, h = 68, img = new Img(w, h); eye(img, 11, 0); ringI(img, 11, 6, 1.2, 3, I, 3);
  const bl = (x, y, ww, hh, sx) => { block(img, x, y, ww, hh, Wd, 3); ringI(img, x + ww / 2, y + hh / 2 + 0.5, 1.2, ww / 2 - 0.5, I, 3); img.px(x + ww / 2 - 1, y + hh / 2, I[5]); strap(img, x, y, ww, 2, 3); strap(img, x, y + hh - 2, ww, 2, 3); };
  bl(6, 9, 11, 14, 0);
  ropeV(img, 7, 23, 42, 1, Rg, 3); ropeV(img, 15, 23, 42, 1, Rg, 3); ropeV(img, 8, 23, 42, 1, Rg, 2);
  bl(7, 42, 9, 11, 0); chainV(img, 11, 53, 57, I);
  hookJ(img, 12, 56, 7, 4); ropeV(img, 20, 22, 56, 1, Rg, 3); ropeV(img, 21, 22, 56, 1, Rg, 2); for (let j = 0; j < 3; j++) img.px(19 + (j % 2) * 2, 57 + j, Rg[1]);
  ropeV(img, 18, 14, 23, 1, Rg, 3); rivets(img, [[10, 53]]);
  return done(img);
}
function larderSack() {
  const w = 22, h = 58, img = new Img(w, h); eye(img, 11, 0); ropeV(img, 10, 4, 16, 2);
  for (let j = 0; j < 7; j++) { const hw = 2 + j * 1.1; for (let x = Math.round(11 - hw); x < Math.round(11 + hw); x++) img.px(x, 11 + j, I[x > 11 ? 4 : 3 - (j === 6 ? 1 : 0)]); } img.hline(3, 18, 17, I[1]); // the tin guard
  for (let j = 0; j < 36; j++) { const v = j / 35, hw = j < 3 ? 3 + j : j < 24 ? 7 + Math.sin(j / 24 * Math.PI) * 2 : 9 * Math.cos((j - 24) / 12 * 1.45) + 0.5;
    for (let x = Math.round(11 - hw); x < Math.round(11 + hw); x++) { const u = (x - (11 - hw)) / (2 * hw); let t = 3 + (u > 0.72 ? 1 : u > 0.4 ? 0 : u > 0.2 ? -1 : -2); if (j > 31) t -= 1; if (j >= 3 && j % 9 === 5 && u > 0.3 && u < 0.7) t -= 1; img.px(x, 19 + j, idx(Hy, t - 1)); } }
  for (let x = 8; x < 15; x++) { img.px(x, 22, Rg[1]); img.px(x, 23, Rg[2]); } for (let j = 0; j < 8; j++) img.px(15, 26 + j, Hy[5]); // the tie and a pale lit seam
  for (let j = 0; j < 14; j++) img.px(5 + (j > 6 ? 1 : 0) + (j >> 2), 30 + j * 1.5 | 0, Hy[1]); // a stitched seam
  for (const [x, y] of [[13, 36], [14, 37], [13, 38]]) img.px(x, y, Rg[3]); img.px(10, 40, Rg[0]);
  return done(img);
}
function stalactites() {
  const w = 42, h = 46, img = new Img(w, h);
  for (let y = 0; y < 5; y++) for (let x = 0; x < w; x++) img.px(x, y, idx(DP, 2 + (y === 4 ? -1 : 0) + (hash(x >> 2, 1) > 0.7 ? 1 : 0)));
  for (const [cx, hw, l, tint] of [[6, 4, 24, 0], [16, 5.5, 41, 0], [26, 3.5, 18, 1], [34, 4.5, 31, 0]]) for (let y = 4; y < 4 + l; y++) { const v = (y - 4) / l, hh = Math.max(0.6, hw * Math.pow(1 - v, 0.9));
    for (let x = Math.round(cx - hh); x < Math.round(cx + hh); x++) { const u = (x + 0.5 - (cx - hh)) / (2 * hh); let t = 3 + (u > 0.68 ? 1 : u > 0.36 ? 0 : -1) - (v > 0.9 ? -1 : 0); if (hash(x, y >> 2, 3) > 0.9) t -= 1; img.px(x, y, idx(St, t)); } }
  for (const x of [15, 16]) over(img, x, 44, MS[2]), over(img, x, 45, MS[3]); img.px(16, 43, WA[3]);
  moss(img, 4, 14, 5, 5, 2); moss(img, 28, 9, 3, 2, 2); for (const [x, y, l] of [[14, 12, 8], [18, 22, 6]]) wet(img, x, y, l, St, 1);
  return done(img);
}
function cobweb() {
  const w = 30, h = 30, img = new Img(w, h), C = (x, y, c) => img.px(x, y, c);
  img.rect(0, 0, w, 2, DP[2]); img.rect(0, 0, 2, h, DP[2]); img.hline(0, w - 1, 2, DP[0]); for (let y = 0; y < h; y++) C(2, y, DP[0]);
  const P = MS[3], Q = MS[2];
  img.line(2, 2, 29, 2, P); img.line(2, 2, 2, 29, P); // anchor strands along ceiling and wall
  const R = [[28, 8], [24, 16], [16, 24], [8, 28]]; for (const [x, y] of R) img.line(2, 2, x, y, Q);
  const pt = (k, r) => [2 + (R[k][0] - 2) * r, 2 + (R[k][1] - 2) * r];
  for (const r of [0.4, 0.7, 1.0]) for (let k = 0; k + 1 < R.length; k++) { if (r === 1.0 && k === 2) continue; const [ax, ay] = pt(k, r), [bx, by] = pt(k + 1, r), mx = (ax + bx) / 2 - 2.5 * r, my = (ay + by) / 2 - 2.5 * r; for (let s = 0; s <= 12; s++) { const t = s / 12; C(Math.round((1 - t) * (1 - t) * ax + 2 * (1 - t) * t * mx + t * t * bx), Math.round((1 - t) * (1 - t) * ay + 2 * (1 - t) * t * by * 0 + 2 * (1 - t) * t * my + t * t * by), r > 0.5 ? Q : P); } }
  for (const [x, y] of [[5, 5], [6, 5], [5, 6]]) C(x, y, Bn[4]);
  return done(img);
}
function boneChime() {
  const w = 24, h = 62, img = new Img(w, h); eye(img, 12, 0); ringI(img, 12, 6.5, 1, 2.6, I, 3); chainV(img, 12, 8, 13, I);
  block(img, 3, 13, 18, 3, I, 3); rivets(img, [[4, 13], [19, 13]]);
  img.px(20, 17, Bn[6]); const D = [[5, 16, 12, 0], [9, 16, 22, 1], [12, 16, 30, 2], [15, 16, 20, 0], [19, 16, 11, 1]];
  for (const [x, y, l, k] of D) { for (let j = y; j < y + l; j++) img.px(x, j, Rg[j % 2 ? 2 : 3]); const by = y + l;
    if (k === 2) { skl(img, x - 3, by, 0, Bn, 2); } else { for (let j = 0; j < 8; j++) { img.px(x - 1, by + j, Bn[2]); img.px(x, by + j, Bn[j % 7 ? 3 : 4]); img.px(x + 1, by + j, Bn[1]); } for (const e of [0, 7]) { img.px(x - 2, by + e, Bn[2]); img.px(x + 2, by + e, Bn[1]); } } }
  return done(img);
}
function mossHang() {
  const w = 32, h = 48, img = new Img(w, h);
  for (let y = 0; y < 5; y++) for (let x = 0; x < w; x++) img.px(x, y, idx(DP, 2 - (y > 3 ? 2 : 0) + (hash(x >> 2, 4) > 0.6 ? 1 : 0)));
  for (let x = 2; x < 30; x++) { const l = 8 + Math.floor(hash(x >> 1, 6) * 24 * (1 - Math.abs(x - 15) / 20)), lit = (x & 1) === 1;
    for (let j = 0; j < l; j++) img.px(x, 5 + j, idx(Mo, 2 + (lit ? 1 : 0) + (j > l - 3 ? -1 : 0) + (j < 3 ? -1 : 0) + (hash(x, j >> 2, 5) > 0.82 ? 1 : 0))); }
  for (const [x, y] of [[13, 36], [21, 30]]) { img.px(x, y, WA[3]); img.px(x, y + 1, MS[2]); }
  return done(img);
}
function gibbetArm() {
  const w = 38, h = 38, img = new Img(w, h); ashlar(img, 0, 0, 10, 38, { R: St, b: 3, ch: 9, bw: 10, seed: 4 });
  blk(img, 6, 3, 8, 5, St, 4); for (let x = 7; x < 14; x++) img.px(x, 8, St[1]);
  block(img, 7, 5, 29, 3, I, 3); rod(img, 9, 20, 24, 8, I, 3, 2); block(img, 8, 17, 4, 5, I, 3); rivets(img, [[8, 6], [33, 6]]);
  block(img, 33, 4, 4, 5, I, 3); ringI(img, 33.5, 11, 1, 2.6, I, 3); chainV(img, 33, 13, 24, I); hookJ(img, 33, 24, 6, 3);
  rust(img, [[20, 6, 3, 2], [14, 12, 2, 2]]); glint(img, 12, 5, 10, I[5]); wet(img, 4, 20, 8, St, 1);
  return done(img);
}
function chainSwag() {
  const w = 44, h = 22, img = new Img(w, h);
  for (const x of [0, 38]) { blk(img, x, 0, 6, 8, St, 3); block(img, x + 1, 2, 4, 3, I, 3); ringI(img, x + 3, 5.5, 0.6, 2, I, 4); }
  links(img, 4, 5, 40, 5, I, { sag: 13, step: 3 }); rust(img, [[17, 15, 2, 2], [26, 15, 2, 2]]);
  return done(img);
}
export const ITEMS = [
  { k: 'hung_lantern', title: 'Horn lantern on a chain', at: 'ceil', paint: hungLantern },
  { k: 'noose', title: 'Hangman\'s noose', at: 'ceil', paint: noose },
  { k: 'chain_hoist', title: 'Block and tackle', at: 'ceil', paint: chainHoist },
  { k: 'larder_sack', title: 'Bread sack on a rat guard', at: 'ceil', paint: larderSack },
  { k: 'stalactites', title: 'Dripstone fangs', at: 'ceil', paint: stalactites },
  { k: 'cobweb', title: 'Corner cobweb', at: 'ceil', paint: cobweb },
  { k: 'bone_chime', title: 'Knucklebone chime', at: 'ceil', paint: boneChime },
  { k: 'moss_hang', title: 'Hanging moss', at: 'ceil', paint: mossHang },
  { k: 'gibbet_arm', title: 'Gibbet jib on a corbel', at: 'wall', paint: gibbetArm },
  { k: 'chain_swag', title: 'Chain between wall staples', at: 'wall', paint: chainSwag },
];
