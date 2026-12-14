// Barbican large B: the muster brazier and its rack, the guard post with its door frame, the drawbridge chain works, the machicolated passage.
//  muster_brazier 190x100 (flames) | guard_post 168x118 | chain_works 160x200 | machicolation_passage 170x150 (flames)
import { Img, mk, ash, box, cylV, cylH, bar, boards, planksH, wheel, rod, soot, rust, lantern, torchHead, coals, basket, idx, H, ST, DP, I, WD, BK, EA, WX, GO, CP, wallFace, mouth, jambs, grid, bigChain, tarRoof, slab, flags } from './_large_kit.mjs';

const bench = (img, x, y, w, h = 22) => { box(img, x, y, w, 5, WD, 4, { hi: 2 }); for (const lx of [x + 4, x + w - 8]) box(img, lx, y + 5, 4, h - 5, WD, 3); box(img, x + 4, y + h - 8, w - 8, 3, WD, 2); for (const px of [x + 5, x + w - 7]) img.px(px, y + 2, I[3]); };

export function musterBrazier() { const fl = []; const img = mk(190, 100, (img) => {
  // the spear rack behind: two oak posts, two rails, six spears standing in it
  for (const x of [144, 164, 184]) { if (x === 164) continue; }
  for (const [x, top] of [[150, 10], [158, 4], [166, 8], [174, 2], [182, 12]]) { cylV(img, x, top + 10, 2, 88 - top, WD, 3); for (let j = 0; j < 10; j++) { const hw = j < 3 ? 0 : j < 7 ? 1 : 0; for (let i = -hw; i <= hw; i++) img.px(x + i + 1, top + j, I[i > 0 ? 5 : 4]); } img.px(x + 1, top - 1, I[5]); }
  box(img, 142, 36, 5, 64, WD, 3); box(img, 186, 36, 4, 64, WD, 3); box(img, 142, 52, 48, 5, WD, 3, { hi: 2 }); box(img, 142, 76, 48, 5, WD, 3, { hi: 2 }); for (const x of [150, 166, 178]) { img.px(x, 54, I[4]); img.px(x, 78, I[4]); }
  bench(img, 120, 78, 54); bench(img, 6, 78, 58);
  // the great brazier: basket, tripod legs, ring brace, handles; coals banked in the mouth
  rod(img, 80, 74, 70, 99, I, 3, 3); rod(img, 108, 74, 118, 99, I, 3, 3); rod(img, 93, 74, 93, 99, I, 2, 4); for (let x = 74; x < 114; x++) { img.px(x, 90, I[x > 93 ? 4 : 2]); img.px(x, 91, I[1]); }
  basket(img, 95, 60, 40, 14); for (const x of [74, 116]) { for (let j = 0; j < 3; j++) img.px(x, 62 + j, I[4]); img.px(x - (x < 95 ? 1 : -1), 62, I[3]); }
  coals(img, 95, 60, 36, 11); fl.push([95, 58]); rust(img, 85, 66, 6); rust(img, 105, 68, 5);
  }); return { img, flames: fl }; }

export function guardPost() { const img = mk(168, 118, (img) => {
  boards(img, 6, 28, 156, 90, { bw: 8, b: 4, seed: 12 });
  tarRoof(img, 0, 4, 168, 16); box(img, 0, 20, 168, 8, WD, 4, { hi: 2 }); for (let x = 6; x < 164; x += 18) { img.px(x, 25, WD[1]); img.px(x + 1, 25, WD[1]); }
  box(img, 0, 28, 8, 90, WD, 3, { hi: 1 }); box(img, 160, 28, 8, 90, WD, 3, { hi: 1 });
  // the door frame: oak jambs and lintel round a 42 x 72 opening, a stone stoop, a sliver of light on the left reveal
  mouth(img, 60, 46, 42, 72); box(img, 53, 36, 7, 82, WD, 4, { hi: 1 }); box(img, 102, 36, 7, 82, WD, 3, { hi: 1 }); box(img, 53, 36, 56, 10, WD, 4, { hi: 2 });
  for (const y of [42, 60, 94]) for (const x of [56, 105]) img.px(x, y, I[4]); for (let j = 58; j < 108; j++) { img.px(63, j, GO[1]); img.px(64, j, j > 70 && j < 98 ? GO[2] : GO[1]); }
  slab(img, 52, 112, 58, 6, 3);
  // barred window with a lit pane
  for (let j = 58; j < 90; j++) for (let i = 118; i < 144; i++) { const d = Math.hypot((i - 131) / 13, (j - 74) / 16); img.px(i, j, d < 1 ? GO[d < 0.35 ? 3 : d < 0.65 ? 2 : 1] : DP[1]); }
  for (const x of [124, 130, 136]) for (let j = 58; j < 90; j++) { img.px(x, j, I[3]); img.px(x + 1, j, I[4]); } bar(img, 118, 72, 26, 3, 3);
  box(img, 113, 52, 36, 6, WD, 4, { hi: 2 }); box(img, 113, 58, 5, 32, WD, 3); box(img, 144, 58, 5, 32, WD, 3); box(img, 111, 90, 40, 5, WD, 5, { hi: 2 });
  bench(img, 120, 98, 42, 20);
  // halberd rack on the left
  for (const x of [16, 25, 34, 43]) { cylV(img, x, 46, 2, 72, WD, 3); for (let j = 0; j < 9; j++) img.px(x, 38 + j, I[4]); img.px(x, 37, I[5]); for (let j = 0; j < 8; j++) { const w = j < 2 ? 4 : j < 6 ? 5 - (j - 2) : 2; for (let i = 1; i <= w; i++) img.px(x + 1 + i - 1, 45 + j - 6 + (j > 5 ? 0 : 0), I[i > 2 ? 5 : 4]); } }
  box(img, 10, 62, 40, 5, WD, 3, { hi: 2 }); box(img, 10, 96, 40, 5, WD, 3, { hi: 2 }); box(img, 9, 56, 4, 62, WD, 3); box(img, 47, 56, 4, 62, WD, 3);
  rust(img, 28, 98, 0);
  }); return img; }

function hChain(img, x0, x1, y, s = 8, h = 6) { for (let x = x0, k = 0; x < x1; x += s - 2, k++) { if (k % 2 === 0) { for (let i = 0; i < s; i++) for (let j = 0; j < h; j++) { const edge = j < 2 || j >= h - 2 || i < 2 || i >= s - 2; if (!edge) continue; img.px(x + i, y + j, I[j < 2 ? 5 : i >= s - 2 ? 4 : j >= h - 2 ? 2 : 3]); } } else { for (let i = 0; i < s; i++) for (let j = 0; j < 3; j++) img.px(x + i, y + 1 + j, I[j === 0 ? 5 : j === 1 ? 4 : 2]); } } }

export function chainWorks() { const img = mk(160, 200, (img) => {
  wallFace(img, 0, 0, 160, 200, { seed: 31, ch: 10, bw: 20, soot: [24, 130], sootLen: 16 });
  // two channels cut down the wall face for the counterweights
  for (const cx of [40, 120]) { for (let j = 60; j < 200; j++) for (let i = -19; i <= 19; i++) img.px(cx + i, j, i < -16 ? DP[2] : i > 16 ? DP[0] : DP[1]); for (let i = -20; i <= 20; i++) { img.px(cx + i, 59, ST[1]); img.px(cx + i, 58, ST[5]); } }
  // iron axle on two stone corbels with two sheaves; the chains come out of slots at either edge, run over the sheaves and drop into the channels
  box(img, 0, 22, 18, 12, ST, 3, { hi: 2 }); box(img, 142, 22, 18, 12, ST, 3, { hi: 2 }); for (let j = 14; j < 24; j++) for (let i = 0; i < 8; i++) { img.px(i, j, DP[1]); img.px(152 + i, j, DP[1]); }
  bar(img, 4, 36, 152, 5, 3); box(img, 66, 30, 28, 16, ST, 3, { hi: 2 }); rod(img, 66, 46, 60, 60, ST, 2, 3); rod(img, 93, 46, 98, 60, ST, 2, 3);
  hChain(img, 0, 30, 18, 8, 6); hChain(img, 128, 160, 18, 8, 6);
  for (const cx of [40, 120]) { wheel(img, cx, 40, 19, { R: I, b: 3, rt: 5, n: 8, hub: 5, hubR: WD, rot: 0.3 }); for (let j = 0; j < 24; j++) for (let i = -2; i <= 2; i++) if (!img.a(cx + i, 59 + j - 24)) { } bigChain(img, cx - 19 + 3, 36, 80, 8, 6); }
  // counterweights: a stone block on an iron strap, a rusting yoke
  for (const cx of [40, 120]) { bigChain(img, cx - 16, 80, 140, 8, 6); box(img, cx - 14, 140, 28, 48, ST, 3, { hi: 2 }); for (let j = 146; j < 184; j += 12) for (let i = cx - 12; i < cx + 12; i++) img.px(i, j, ST[2]); bar(img, cx - 14, 140, 28, 4, 3); bar(img, cx - 14, 184, 28, 4, 2); bar(img, cx - 3, 120, 6, 24, 3); rust(img, cx - 8, 148, 12); rust(img, cx + 6, 158, 10); }
  flags(img, 0, 195, 160, 5);
  }); return img; }

export function machicolationPassage() { const fl = []; const img = mk(170, 150, (img) => {
  wallFace(img, 0, 0, 170, 150, { seed: 41, ch: 10, bw: 18, b: 2 });
  for (let x = 0; x < 170; x += 23) { for (let j = 14; j < 40; j++) for (let i = 0; i < 13; i++) { if (x + i < 170) img.px(x + i, j, j < 17 ? DP[0] : DP[1]); }
    for (let j = 0; j < 26; j++) { const ins = Math.round(Math.pow(j / 26, 1.6) * 3); for (let i = ins; i < 10 - ins * 0; i++) if (x + 13 + i < 170) img.px(x + 13 + i, 14 + j, idx(ST, 3 + (j < 2 ? 2 : 0) + (i > 7 ? 1 : 0) - (i < ins + 1 ? 1 : 0) - (j > 23 ? 1 : 0))); } }
  ash(img, 0, 0, 170, 14, { ch: 14, b: 4, seed: 9, bw: 30 }); for (let i = 0; i < 170; i++) { img.px(i, 0, ST[5]); img.px(i, 1, ST[4]); img.px(i, 13, ST[1]); }
  for (const x of [36, 132]) { soot(img, x, 42, 24, 9); soot(img, x, 42, 14, 5); box(img, x - 5, 84, 10, 14, I, 3, { hi: 1 }); torchHead(img, x, 70, 11, 8); coals(img, x, 71, 6, x); fl.push([x, 69]); rod(img, x, 80, x, 98, WD, 3, 3); for (const y of [86, 94]) img.px(x - 3, y, I[5]); }
  // a splayed arrow slit between the torches
  ash(img, 76, 56, 22, 48, { ch: 8, b: 4, seed: 6, bw: 8 }); for (let i = 76; i < 98; i++) { img.px(i, 56, ST[5]); img.px(i, 57, ST[4]); } for (let j = 62; j < 98; j++) for (let i = 84; i < 90; i++) img.px(i, j, i === 84 || j === 62 ? DP[0] : DP[1]); for (let j = 84; j < 96; j++) img.px(88, j, GO[2]);
  soot(img, 87, 104, 16, 5);
  flags(img, 0, 145, 170, 5);
  }); return { img, flames: fl }; }
