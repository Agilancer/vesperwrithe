// The Oubliette: LARGE showpieces, part B.
//  headsman_block  196x106  a plank scaffold (steps, deck, braced posts), the notched block, the headsman's axe, a basket, a rail with a black hood
//  iron_maiden     116x108  the iron maiden standing open on a stone dais: a bell-shaped iron body, two hinged doors swung wide, spiked within
//  pit_winch       164x112  a stone pit kerb, a raised trap hatch behind it, a timber winch frame: drum, ratchet and pawl, crank, rope and hook
import { Img, Shape, render, chainV, idx, hash, block, E, Z, HP, Wd, I, St, DP, Bn, Mo, Ru, Lt, Rg, Rp, Ea, W, FL, WA, MS, BR, S, Hy, Dt, Bk, VD, OL, done, ct, box, cyl, cylH, ball, flat, over, ashlar, strap, rivets, rod, ringI, links, rust, glint, wet, moss, keyV, padlock, hollow, blk, oak, straw, bellMark, postV, beamH, shade, hookJ } from './_scenery_kit.mjs';
import { ropeV } from './_scenery_b.mjs';

function headsmanBlock() {
  const w = 196, h = 108, img = new Img(w, h), FY = 106, DY = FY - 33; // the deck is 33 px up
  // the dark under-scaffold, posts, rails, braces
  hollow(img, 56, DY + 5, 136, FY - DY - 5, 0, DP);
  for (const x of [56, 92, 128, 166, 188]) { postV(img, x, DY + 4, 6, FY - DY - 4, Wd, 3, { grain: (i, j) => (hash(i, j >> 3, x) > 0.8 ? -1 : 0) }); rivets(img, [[x + 1, FY - 14]]); }
  for (const [x0, x1] of [[62, 92], [98, 128], [134, 166]]) { rod(img, x0, DY + 8, x1, FY - 6, Wd, 2, 3); rod(img, x0, FY - 6, x1, DY + 8, Wd, 2, 3); }
  for (let x = 56; x < 194; x++) { img.px(x, FY - 28 + 14, Wd[2]); }
  for (const y of [FY - 18]) beamH(img, 56, y, 138, 4, Wd, 3);
  // the steps up: three treads of oak with plank faces
  for (let i = 0; i < 3; i++) { const x = 8 + i * 16, top = FY - 11 * (i + 1); block(img, x, top, 18, 4, Wd, 4); for (let y = top + 4; y < FY; y += 3) { for (let xx = x + 1; xx < x + 16; xx++) img.px(xx, y, Wd[y % 2 ? 2 : 3 - (xx > x + 12 ? 0 : 0)]); } for (let y = top + 4; y < FY; y++) { img.px(x, y, Wd[1]); img.px(x + 15, y, Wd[4]); } img.hline(x, x + 17, top, Wd[6]); }
  block(img, 54, DY - 1, 4, 3, Wd, 4);
  // deck: a lit plank top over a front skirt with joints
  block(img, 54, DY, 140, 5, Wd, 4); for (let x = 54; x < 194; x++) { img.px(x, DY, Wd[6]); img.px(x, DY + 4, Wd[1]); } for (let x = 62; x < 190; x += 14) { img.px(x, DY + 2, Wd[0]); img.px(x, DY + 3, Wd[1]); } rivets(img, [[58, DY + 2], [188, DY + 2]]);
  // the block: a stump of oak, top dipped for the neck, stained
  const bx0 = 98, bx1 = 124, bt = DY - 18;
  for (let y = bt; y < DY; y++) for (let x = bx0; x < bx1; x++) { const u = (x - bx0) / (bx1 - bx0), top = bt + (x > bx0 + 6 && x < bx1 - 6 ? Math.round(3 * Math.sin((x - bx0 - 6) / (bx1 - bx0 - 12) * Math.PI)) : 0); if (y < top) continue;
    let t = 3 + (u > 0.72 ? 1 : u < 0.18 ? -1 : 0); if (y === top) t += 2; if ((x + y * 2) % 11 === 0 && y > bt + 3) t -= 1; img.px(x, y, idx(Wd, t)); }
  for (let y = bt + 3; y < DY; y++) { img.px(bx0 + 7, y, Wd[1]); img.px(bx1 - 4, y, Wd[2]); }
  for (const [x, y, l] of [[107, bt + 3, 6], [112, bt + 3, 9], [116, bt + 4, 4]]) for (let j = 0; j < l; j++) img.px(x, y + j, E.blood[j > l - 3 ? 0 : 1]); for (let x = 104; x < 116; x++) over(img, x, bt + 2 + Math.round(Math.sin((x - 104) / 12 * Math.PI) * 2), E.blood[0]);
  for (let k = 0; k < 5; k++) img.px(bx0 + 2 + k * 5, DY, Wd[0]);
  hoopLine(img, bx0, bx1, bt + 12);
  // sawdust and straw on the deck
  straw(img, 82, 134, DY, 3, 9, Hy, 2);
  // the axe stands against the block: a long ash handle, a broad curved head
  rod(img, 134, DY - 1, 128, DY - 52, Wd, 3, 3);
  const A = new Shape(w, h); A.poly([[127, DY - 56], [137, DY - 56], [137, DY - 51], [127, DY - 51]], 1); A.poly([[127, DY - 55], [118, DY - 60], [114, DY - 46], [119, DY - 34], [127, DY - 40]], 2); A.poly([[137, DY - 55], [143, DY - 53], [137, DY - 49]], 1);
  render(img, A, { 1: box(I, 3), 2: box(I, 3, { hi: 1 }) }); for (let y = DY - 58; y < DY - 36; y++) { const x = Math.round(118 - Math.sin((y - (DY - 58)) / 22 * Math.PI) * 4 + 1); over(img, x, y, I[6]); } rivets(img, [[130, DY - 55]]);
  // the basket, wicker, with a cloth over its mouth
  for (let j = 0; j < 14; j++) { const hw = 8 + j * 0.15 - (j < 2 ? 1 : 0); for (let x = Math.round(75 - hw); x < Math.round(75 + hw); x++) { const k = ((x >> 1) + (j >> 1)) % 2, u = (x - (75 - hw)) / (2 * hw); img.px(x, DY - 14 + j, idx(Ea, 2 + (k ? 1 : 0) + (u > 0.7 ? 1 : u < 0.15 ? -1 : 0) - (j % 4 === 3 ? 1 : 0))); } }
  for (let x = 66; x < 85; x++) { img.px(x, DY - 15, Ea[5]); img.px(x, DY - 14, Ea[1]); } for (let x = 68; x < 83; x++) { img.px(x, DY - 17, Rp[2 + (x > 77 ? 1 : 0)]); img.px(x, DY - 16, Rp[1]); } img.px(70, DY - 18, Rp[3]);
  // the rail and the black hood draped over it
  for (const x of [150, 178]) { postV(img, x, DY - 38, 5, 38, Wd, 3); block(img, x - 1, DY - 40, 7, 3, I, 3); }
  beamH(img, 148, DY - 36, 34, 4, Wd, 4); rivets(img, [[152, DY - 35], [178, DY - 35]]);
  for (let y = 0; y < 22; y++) for (let x = 156; x < 176; x++) { const f = Math.sin((x - 156) / 3.5 + y * 0.05), tt = f > 0.4 ? 2 : f < -0.4 ? 0 : 1; if (y > 18 && hash(x, 1, 4) > 0.5) continue; img.px(x, DY - 32 + y, idx(DP, tt + (y < 2 ? 1 : 0))); }
  for (let x = 156; x < 176; x += 7) { for (let y = 3; y < 19; y++) img.px(x + 1, DY - 32 + y, DP[3]); }
  for (let j = 0; j < 6; j++) { img.px(166 + (j > 2 ? 1 : 0), DY - 30 + j * 2, DP[0]); img.px(168, DY - 30 + j * 2, DP[0]); }
  for (let x = 54; x < 194; x++) over(img, x, FY, DP[1]);
  return done(img);
}
function hoopLine(img, x0, x1, y) { for (let x = x0; x < x1; x++) if (img.a(x, y)) { img.px(x, y, I[x > x1 - 8 ? 4 : 3]); img.px(x, y + 1, I[1]); } }

function ironMaiden() {
  const w = 120, h = 110, img = new Img(w, h), FY = 108, CX = 60, BT = 94, TY = 14;
  // the dais of ashlar, a drain slot in its front
  ashlar(img, 6, BT, 108, FY - BT, { R: St, b: 3, ch: 7, bw: 26, seed: 31 }); for (let x = 6; x < 114; x++) { img.px(x, BT, St[6]); img.px(x, BT + 1, St[5]); } for (let x = 6; x < 114; x++) img.px(x, FY - 1, St[1]);
  block(img, 50, BT + 4, 20, 6, I, 3); bellMark(img, 60, BT + 4, I, 5); rivets(img, [[51, BT + 5], [67, BT + 5]]);
  const hwAt = (y) => (y < TY + 14 ? 3.5 + (y - TY) * 0.3 : y < TY + 20 ? 6.5 : y < TY + 30 ? 6.5 + (y - TY - 20) * 0.75 : 14 + (y - TY - 30) * 0.07);
  // the open body: dark inside, an iron rim of the shell around it
  for (let y = TY; y < BT; y++) { const hw = hwAt(y); for (let x = Math.round(CX - hw); x < Math.round(CX + hw); x++) { const edge = x < CX - hw + 2 || x >= CX + hw - 2 || y < TY + 2; const u = (x - (CX - hw)) / (2 * hw); img.px(x, y, edge ? idx(I, 2 + (u > 0.5 ? 2 : 0) + (y === TY ? 2 : 0)) : idx(DP, 1 + (u > 0.55 ? 1 : 0) + (hash(x >> 2, y >> 3, 6) > 0.8 ? 1 : 0))); } }
  // spikes: rows of short iron points, staggered, a glint at each tip
  let row = 0; for (let y = TY + 8; y < BT - 6; y += 6, row++) { const hw = hwAt(y) - 5; for (let x = Math.round(CX - hw) + (row % 2) * 2; x < CX + hw - 1; x += 5) { img.px(x, y, I[6]); img.px(x, y + 1, I[5]); img.px(x + 1, y + 1, I[3]); img.px(x, y + 2, I[2]); img.px(x + 1, y + 2, I[1]); } }
  // doors swung wide, seen from inside; trapezoids foreshortened with hinge straps on the body edge
  for (const side of [-1, 1]) { const hx = (y) => CX + side * hwAt(y), fx = (y) => hx(y) + side * (19 + (y - TY) * 0.03);
    for (let y = TY - 2; y < BT + 2; y++) { const x0 = hx(y), x1 = fx(y), lo = Math.min(x0, x1), hi = Math.max(x0, x1); for (let x = Math.round(lo); x < Math.round(hi); x++) { const u = (x - lo) / (hi - lo), nearEdge = side < 0 ? x < lo + 2 : x >= hi - 2, hingeEdge = side < 0 ? x >= hi - 2 : x < lo + 2; const top = y < TY + 1; img.px(x, y, idx(I, 1 + (nearEdge ? 3 : hingeEdge ? -1 : 0) + (top ? 2 : 0) + (hash(x >> 1, y >> 3, 9) > 0.85 ? 1 : 0))); } }
    let rr = 0; for (let y = TY + 8; y < BT - 4; y += 7, rr++) { const x0 = hx(y), x1 = fx(y); for (let k = 0; k < 3; k++) { const x = Math.round(x0 + side * (3.5 + k * 5)); img.px(x, y, I[6]); img.px(x, y + 1, I[3]); img.px(x + 1, y + 1, I[1]); } }
    for (const y of [TY + 22, TY + 46, BT - 10]) { const x0 = hx(y); block(img, Math.round(side < 0 ? x0 - 2 : x0 - 4), y, 6, 4, I, 4); img.px(Math.round(x0 - side * 0.5), y + 1, I[6]); }
    rust(img, [[Math.round(hx(60) + side * 6), 60, 2, 4], [Math.round(hx(40) + side * 3), 40, 2, 3]]);
  }
  // the hasp and padlock where the doors meet, on the right leaf's edge
  block(img, CX + 11, TY + 36, 6, 3, I, 4); padlock(img, CX + 16, TY + 38, 7, 8); ringI(img, CX, TY - 1, 0.6, 2.2, I, 4); block(img, CX - 3, TY - 3, 7, 3, I, 3);
  // stains and wet
  for (const [x, y, l] of [[CX - 8, BT - 12, 12], [CX + 6, BT - 18, 16]]) for (let j = 0; j < l; j++) over(img, x, y + j, E.blood[j > l - 3 ? 0 : 1]);
  for (let x = 24; x < 96; x += 7) wet(img, x, BT + 1, 3 + ((x * 3) % 5), St, 1);
  moss(img, 8, BT, 10, 5, 2); moss(img, 98, BT, 10, 8, 2);
  return done(img);
}
function pitWinch() {
  const w = 164, h = 114, img = new Img(w, h), FY = 112, KT = 90;
  // the raised hatch leaf behind the mouth: planks, battens, bolt, hinge straps, a chain stay to the right post
  oak(img, 58, 44, 44, KT - 44, 3, { bs: 7, seed: 14 }); for (let y = 44; y < KT; y++) { img.px(58, y, Wd[0]); img.px(101, y, Wd[5]); } for (let x = 58; x < 102; x++) { img.px(x, 44, Wd[6]); }
  for (const y of [50, 68]) { block(img, 58, y, 44, 4, Wd, 2); rivets(img, [[60, y + 1], [80, y + 1], [98, y + 1]]); }
  for (const x of [62, 90]) { strap(img, x, KT - 12, 10, 3, 3, 5); block(img, x, KT - 12, 3, 12, I, 3); } block(img, 76, 58, 10, 3, I, 4); block(img, 84, 56, 3, 7, I, 3); rust(img, [[64, 54, 3, 3], [92, 72, 3, 3]]);
  // the stone kerb of the pit: dressed, coped, mossy, wet
  ashlar(img, 24, KT, 116, FY - KT, { R: St, b: 3, ch: 9, bw: 24, seed: 41 }); blk(img, 20, KT - 3, 124, 5, St, 5); for (let x = 20; x < 144; x++) { img.px(x, KT - 3, St[6]); img.px(x, KT + 1, St[2]); } for (let x = 24; x < 140; x++) img.px(x, FY - 1, St[1]);
  for (const x of [48, 76, 104, 126]) wet(img, x, KT + 2, 6 + (x % 7), St, 1); moss(img, 22, KT - 3, 16, 3, 3); moss(img, 112, KT - 3, 18, 6, 3);
  // the two oak posts with foot braces and iron shoes, and the cross-beam
  for (const x of [44, 108]) { postV(img, x, 6, 9, KT - 6, Wd, 3, { grain: (i, j) => (hash(i, j >> 3, x) > 0.78 ? -1 : 0) }); block(img, x - 1, KT - 10, 11, 8, I, 3); rivets(img, [[x + 1, KT - 8], [x + 7, KT - 8]]); block(img, x - 1, 24, 11, 3, I, 3); block(img, x - 1, 42, 11, 3, I, 3); }
  rod(img, 44, 54, 28, KT - 3, Wd, 3, 3); rod(img, 116, 54, 133, KT - 3, Wd, 3, 3);
  beamH(img, 38, 2, 88, 6, Wd, 4); strap(img, 38, 2, 5, 6, 3, 3); strap(img, 121, 2, 5, 6, 3, 3); for (let x = 38; x < 126; x++) img.px(x, 2, Wd[6]);
  // the drum: a turned log between the posts, the rope wound in turns between two flanges
  const cy = 34; for (let x = 53; x < 107; x++) for (let y = cy - 8; y < cy + 8; y++) { const v = (y - (cy - 8)) / 16, k = ((x + (y >> 1)) % 4), t = v < 0.2 ? 5 : v < 0.45 ? 4 : v < 0.7 ? 3 : v < 0.88 ? 2 : 1; img.px(x, y, idx(Rg, t - 1 + (k < 2 ? 1 : 0) - (x % 9 === 0 ? 2 : 0))); }
  for (const x of [53, 104]) { for (let y = cy - 11; y < cy + 11; y++) for (let i = 0; i < 3; i++) img.px(x + i, y, idx(Wd, 3 + (i === 2 ? 1 : 0) - (y > cy + 7 ? 1 : 0) + (y < cy - 8 ? 1 : 0))); }
  for (let x = 38; x < 116; x++) { /* the axle through both posts */ if (x < 53 || x > 106) { img.px(x, cy - 1, I[4]); img.px(x, cy, I[3]); img.px(x, cy + 1, I[1]); } }
  // ratchet wheel at the left end and the pawl on its own arm off the post
  { const rcx = 36, rcy = cy; ringI(img, rcx, rcy, 5, 8.4, I, 3); ringI(img, rcx, rcy, 0, 2.2, I, 4);
    for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2, tx = Math.round(rcx + Math.cos(a) * 9.2), ty = Math.round(rcy + Math.sin(a) * 9.2); img.px(tx, ty, I[k % 2 ? 4 : 3]); img.px(Math.round(rcx + Math.cos(a + 0.12) * 8.6), Math.round(rcy + Math.sin(a + 0.12) * 8.6), I[5]); }
    for (let a = 0; a < 3; a++) { const an = a * 2.09 + 0.4; rod(img, rcx, rcy, rcx + Math.cos(an) * 6, rcy + Math.sin(an) * 6, I, 2, 1); }
    block(img, 27, 14, 17, 3, I, 3); rivets(img, [[40, 15]]); ringI(img, 29, 18, 0.5, 2, I, 4); rod(img, 29, 18, 33, cy - 8, I, 4, 2); img.px(33, cy - 8, I[6]); }
  // the crank on the right end: a long arm, a wooden grip
  rod(img, 119, cy, 123, cy + 22, I, 3, 3); block(img, 117, cy - 4, 9, 8, I, 4); rivets(img, [[120, cy - 2]]); block(img, 120, cy + 21, 11, 5, Wd, 4); for (let x = 121; x < 130; x += 3) img.px(x, cy + 22, Wd[2]); img.hline(120, 130, cy + 21, Wd[6]);
  // rope down from the drum to a chain and hook, hanging before the leaf above the kerb
  ropeV(img, 78, cy + 8, 62, 3, Rg, 3); for (let j = 0; j < 4; j++) img.px(77 + (j % 2) * 4, cy + 10 + j * 5, Rg[1]); ringI(img, 79.5, 64, 1, 3.1, I, 4); chainV(img, 79, 66, 74, I); block(img, 77, 74, 5, 4, I, 3); hookJ(img, 80, 78, 7, 4);
  chainV(img, 103, 58, 40, I); // the leaf's stay, from its top edge up to the post (drawn short)
  for (let y = 44; y < 58; y++) { img.px(102, y, I[3]); } ringI(img, 102, 44, 0.8, 2.2, I, 4);
  rod(img, 102, 46, 108, 38, I, 3, 1);
  // a hung lantern on the right post, burning
  rod(img, 117, 58, 128, 58, I, 3, 2); chainV(img, 128, 60, 65, I); const L = new Shape(w, h); L.poly([[124, 71], [134, 71], [132, 66], [126, 66]], 1); L.rect(124, 71, 10, 11, 2); L.rect(124, 82, 10, 2, 3);
  render(img, L, { 1: box(I, 3, { hi: 1 }), 2: flat(E.hall, 2), 3: box(I, 3) }); for (let y = 72; y < 82; y++) for (let x = 125; x < 133; x++) img.px(x, y, E.hall[y < 74 ? 3 : x > 130 ? 3 : x < 127 ? 1 : 2]); img.hline(124, 133, 71, I[5]);
  return { img: done(img), flames: [[129, 78]] };
}
export const ITEMS = [
  { k: 'headsman_block', title: 'Headsman\'s block on its scaffold', at: 'floor', paint: headsmanBlock },
  { k: 'iron_maiden', title: 'Iron maiden standing open', at: 'floor', paint: ironMaiden },
  { k: 'pit_winch', title: 'Pit kerb, trap hatch and winch', at: 'floor', paint: pitWinch },
];
