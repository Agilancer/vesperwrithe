// Barbican large A: the winch alcove, the raised portcullis head, the lowered portcullis with its postern, the toll yard.
//  winch_set 140x124 (flames) | portcullis_raised 150x200 (flames) | portcullis_lowered 200x150 | toll_yard 212x112 (flames)
import { Img, mk, ash, box, cylV, cylH, bar, boards, rod, soot, rust, lantern, torchHead, coals, idx, H, ST, DP, I, WD, BK, EA, WX, GO, CP, wallFace, mouth, jambs, grid, bigChain, tarRoof, slab, flags, bigWheel } from './_large_kit.mjs';

export function winchSet() { const flamesL = []; const img = mk(140, 124, (img) => {
  for (let y = 16; y < 124; y++) for (let x = 16; x < 124; x++) img.px(x, y, y < 24 ? DP[0] : x < 20 ? DP[2] : x > 118 ? DP[0] : DP[1]); // the alcove, dark
  wallFace(img, 0, 0, 16, 124, { seed: 2, cap: false, soot: [3], sootLen: 12 }); wallFace(img, 124, 0, 16, 124, { seed: 5, cap: false });
  ash(img, 0, 0, 140, 16, { ch: 16, b: 4, seed: 7, bw: 24 }); for (let i = 0; i < 140; i++) { img.px(i, 0, ST[5]); img.px(i, 1, ST[4]); } for (let j = 0; j < 16; j++) img.px(139, j, ST[2]);
  for (let j = 10; j < 18; j++) for (let i = 82; i < 94; i++) img.px(i, j, DP[0]); soot(img, 88, 18, 20, 9); // the chain slot in the lintel, a soot fan under it
  bigChain(img, 88, 12, 74, 9, 6);
  box(img, 56, 100, 12, 14, WD, 3); box(img, 40, 112, 44, 12, ST, 3, { hi: 2 }); for (let i = 41; i < 83; i += 11) img.px(i, 118, ST[1]); // bearing post on a footing
  bigWheel(img, 62, 74, 26, { rt: 5, n: 8, b: 3, hub: 6, tyre: true, rot: 0.4 });
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + 0.4 + 0.39; img.px(Math.round(62 + Math.cos(a) * 26), Math.round(74 + Math.sin(a) * 26), I[5]); }
  for (const a of [Math.PI * 0.8, Math.PI * 1.8]) { const x0 = 62 + Math.cos(a) * 26, y0 = 74 + Math.sin(a) * 26; rod(img, x0, y0, x0 + Math.cos(a) * 11, y0 + Math.sin(a) * 11, WD, 4, 3); } // two crank handles
  for (let a = 0; a < 48; a++) { const t = a / 48 * Math.PI * 2, r = a % 4 < 2 ? 11 : 8; for (let rr = r - 2; rr <= r; rr++) img.px(Math.round(62 + Math.cos(t) * rr), Math.round(74 + Math.sin(t) * rr), I[Math.cos(t) - Math.sin(t) > 0.5 ? 5 : 3]); } // ratchet teeth
  for (let y = 70; y < 79; y++) for (let x = 58; x < 67; x++) { const d = Math.hypot(x + 0.5 - 62, y + 0.5 - 74); if (d < 4.5) img.px(x, y, I[d < 1.6 ? 1 : 4]); }
  rod(img, 44, 54, 53, 63, I, 3, 2); box(img, 40, 50, 6, 6, I, 4, { hi: 1 }); // the pawl and its pivot block
  box(img, 100, 106, 20, 4, WD, 4, { hi: 2 }); for (const x of [102, 114]) box(img, x, 110, 4, 14, WD, 3); box(img, 102, 116, 16, 3, WD, 2); // guard's stool
  box(img, 124, 16, 6, 28, I, 3, { hi: 1 }); rod(img, 126, 22, 112, 22, I, 3, 2); for (let j = 22; j < 26; j++) img.px(112, j, I[3]);
  const f = lantern(img, 112, 26, 9, 15); flamesL.push(f);
  flags(img, 16, 119, 108, 5);
  }); return { img, flames: flamesL }; }

export function portcullisRaised() { const fl = []; const img = mk(150, 200, (img) => {
  wallFace(img, 0, 0, 150, 200, { seed: 11, ch: 10, bw: 20, soot: [60, 94], sootLen: 22 });
  // machicolation corbel course along the top
  for (let x = 0; x < 150; x += 23) { for (let j = 6; j < 16; j++) for (let i = 0; i < 13; i++) { if (x + i >= 150) continue; img.px(x + i, j, DP[j < 8 ? 0 : 1]); } box(img, x + 13, 4, 10, 12, ST, 3, { hi: 2 }); }
  // above the passage: an open slot in the wall face, the raised grid standing in it (bar tops showing), two chains up to the sheave hood
  for (let j = 30; j < 80; j++) for (let i = 36; i < 115; i++) img.px(i, j, j < 33 ? DP[0] : i < 40 ? DP[2] : i > 111 ? DP[0] : DP[1]);
  for (let i = 34; i < 117; i++) { img.px(i, 29, ST[5]); img.px(i, 28, ST[4]); }
  for (let bx = 41; bx + 5 <= 113; bx += 15) for (let j = 38; j < 80; j++) { img.px(bx, j, I[2]); img.px(bx + 1, j, I[3]); img.px(bx + 2, j, I[3]); img.px(bx + 3, j, I[4]); img.px(bx + 4, j, I[4]); }
  for (const y of [40, 56]) for (let i = 38; i < 113; i++) { img.px(i, y, I[5]); img.px(i, y + 1, I[4]); img.px(i, y + 2, I[3]); img.px(i, y + 3, I[1]); }
  for (let i = 38; i < 113; i++) { img.px(i, 66, I[5]); img.px(i, 67, I[4]); img.px(i, 68, I[3]); img.px(i, 69, I[2]); img.px(i, 70, I[1]); }
  for (let bx = 41; bx + 5 <= 113; bx += 15) for (let j = 0; j < 9; j++) { const w = Math.max(1, 5 - Math.floor(j * 0.6)); for (let i = 0; i < w; i++) img.px(bx + Math.round((5 - w) / 2) + i, 71 + j, I[i === 0 && w > 2 ? 2 : i === w - 1 ? 4 : 3]); }
  for (const cx of [60, 90]) bigChain(img, cx, 14, 40, 8, 6);
  box(img, 40, 8, 70, 10, ST, 3, { hi: 2 }); for (let i = 41; i < 109; i += 10) img.px(i, 12, ST[1]);
  // the passage: dark mouth, dressed jambs, a plain lintel
  mouth(img, 36, 92, 79, 108); jambs(img, 36, 92, 79, 108, 10, 12, 5);
  flags(img, 36, 195, 79, 5); slab(img, 30, 192, 91, 8, 3); for (let i = 36; i < 115; i++) { img.px(i, 192, ST[3]); }
  // spoor of use: wheel grooves out of the mouth, a soot fan over each torch
  for (const x of [20, 130]) { box(img, x - 5, 104, 10, 12, I, 3, { hi: 1 }); torchHead(img, x, 94, 10, 8); coals(img, x, 95, 6, x); fl.push([x, 93]); soot(img, x, 82, 11, 5); rod(img, x, 104, x, 126, WD, 3, 3); }
  for (const x of [16, 24, 126, 134]) img.px(x, 108, I[5]);
  rust(img, 70, 100, 0);
  }); return { img, flames: fl }; }

export function portcullisLowered() { const img = mk(200, 150, (img) => {
  wallFace(img, 0, 0, 200, 150, { seed: 21, ch: 10, bw: 20, soot: [28, 70, 156], sootLen: 18 });
  mouth(img, 22, 42, 79, 108); jambs(img, 22, 42, 79, 108, 10, 12, 8);
  for (const cx of [40, 82]) { for (let j = 32; j < 42; j++) for (let i = -6; i <= 6; i++) img.px(cx + i, j, i < -4 ? DP[2] : DP[0]); bigChain(img, cx, 30, 52, 7, 6); } // chains coming out of the lintel slots
  flags(img, 22, 145, 79, 5); slab(img, 16, 142, 91, 8, 3);
  grid(img, 24, 44, 75, 104, { bs: 15, bw: 6, cs: 17, teeth: 6, c0: 4, rusty: true });
  for (let k = 0; k < 4; k++) rust(img, 33 + k * 15, 60 + k * 9, 14);
  // the postern in the next bay: frame only, dark mouth, a sliver of guardroom light low inside
  mouth(img, 134, 78, 44, 72); jambs(img, 134, 78, 44, 72, 8, 10, 14);
  for (let j = 86; j < 136; j++) { img.px(138, j, GO[1]); img.px(139, j, GO[2]); } for (let j = 96; j < 126; j++) img.px(139, j, GO[3]);
  slab(img, 128, 144, 56, 6, 3);
  ash(img, 150, 18, 14, 36, { ch: 9, b: 4, seed: 4, bw: 9 }); for (let j = 22; j < 50; j++) for (let i = 154; i < 160; i++) img.px(i, j, i === 154 || j === 22 ? DP[0] : DP[1]); for (let j = 40; j < 48; j++) img.px(157, j, GO[2]); soot(img, 157, 54, 18, 5);
  for (let i = 148; i < 166; i++) { img.px(i, 18, ST[5]); img.px(i, 19, ST[4]); } });
  return img; }

export function tollYard() { const fl = []; const img = mk(212, 112, (img) => {
  const gy = 112;
  // the booth: pale-oak planked, a tarred roof, a counter window with a lamp lit inside
  boards(img, 6, 20, 76, 92, { bw: 7, b: 4, seed: 7 });
  box(img, 2, 20, 6, 92, WD, 3, { hi: 1 }); box(img, 80, 20, 6, 92, WD, 3, { hi: 1 }); box(img, 2, 16, 84, 4, WD, 4, { hi: 2 });
  tarRoof(img, 0, 5, 90, 11);
  for (let j = 42; j < 77; j++) for (let i = 14; i < 58; i++) { const d = Math.abs(i - 36) * 0.07 + Math.abs(j - 62) * 0.06; img.px(i, j, d < 0.5 ? GO[1] : DP[1]); }
  for (let j = 48; j < 74; j++) for (let i = 22; i < 50; i++) { const d = Math.hypot((i - 36) / 14, (j - 64) / 12); if (d < 1) img.px(i, j, GO[d < 0.4 ? 3 : d < 0.7 ? 2 : 1]); }
  box(img, 11, 38, 51, 5, WD, 3, { hi: 2 }); box(img, 11, 42, 5, 36, WD, 3); box(img, 57, 42, 5, 36, WD, 3); box(img, 6, 76, 62, 6, WD, 5, { hi: 2 }); for (let i = 8; i < 66; i += 12) img.px(i, 79, WD[3]);
  // the toll scale on the counter, tally bundle beside it
  bar(img, 28, 62, 3, 14, 3); bar(img, 18, 60, 22, 2, 4); for (const x of [18, 38]) { for (let j = 62; j < 71; j++) img.px(x, j, I[3]); for (let i = 0; i < 6; i++) { img.px(x - 2 + i, 71, I[i > 3 ? 5 : 4]); img.px(x - 2 + i, 72, I[3]); } }
  for (let k = 0; k < 4; k++) { cylV(img, 46 + k * 3, 66, 2, 10, WD, 5); } img.px(48, 69, WD[1]); img.px(51, 71, WD[1]);
  boards(img, 66, 46, 14, 20, { bw: 7, b: 3, seed: 3 }); // a board-pinned writ
  for (let j = 50; j < 62; j++) for (let i = 68; i < 78; i++) img.px(i, j, WX[i === 77 ? 0 : 1]); for (const y of [53, 56, 59]) for (let i = 70; i < 76; i++) img.px(i, y, WX[0]);
  box(img, 86, 10, 12, 4, I, 3, { hi: 1 }); rod(img, 87, 14, 96, 14, I, 3, 2); for (let j = 16; j < 19; j++) img.px(97, j, I[3]); const f = lantern(img, 97, 18, 9, 15); fl.push(f); // lantern on a wall arm
  // the toll chest
  box(img, 100, 88, 38, 24, WD, 3, { hi: 1 }); for (let j = 0; j < 10; j++) { const ins = Math.round(Math.pow(1 - j / 10, 2) * 4); for (let i = ins; i < 38 - ins; i++) img.px(100 + i, 78 + j, idx(WD, 3 + (j < 2 ? 2 : 0) + (i > 34 ? 1 : 0))); }
  for (const x of [105, 116, 128]) { bar(img, x, 78, 4, 34, 3); } bar(img, 100, 88, 38, 2, 3); bar(img, 100, 110, 38, 2, 2); box(img, 116, 86, 6, 9, I, 3, { hi: 1 }); img.px(118, 90, DP[1]); img.px(119, 90, DP[1]);
  // the toll bar: post, a pale-and-tarred arm counterweighted with stone, resting on a fork
  box(img, 150, 54, 9, 58, WD, 3, { hi: 1 }); box(img, 147, 106, 15, 6, ST, 3, { hi: 2 }); for (const y of [58, 66]) { img.px(152, y, I[5]); img.px(156, y, I[5]); }
  for (let x = 156; x < 208; x++) for (let j = 0; j < 6; j++) { const k = Math.floor((x - 156) / 9) % 2; img.px(x, 62 + j + Math.round((x - 156) / 10), idx(k ? BK : WD, k ? 2 + (j === 0 ? 1 : 0) : 4 + (j === 0 ? 1 : j === 5 ? -2 : 0))); }
  box(img, 140, 56, 12, 14, ST, 3, { hi: 2 }); for (let j = 0; j < 5; j++) img.px(146, 70 + j, I[3]); box(img, 142, 74, 8, 8, ST, 2);
  box(img, 204, 74, 8, 38, WD, 3, { hi: 1 }); img.px(204, 73, WD[4]); img.px(211, 73, WD[4]); img.px(204, 72, WD[4]); img.px(211, 72, WD[4]);
  flags(img, 90, 107, 56, 5);
  }); return { img, flames: fl }; }
