// Rookeries large B: the laundry yard, the pump court, the fish-drying rack, the barrow market.
//  lg_laundry_yard  three forked wash-poles, two sagging lines hung with flat sheets and shirts (lowest hem 92+), a tub on a stool
//  lg_pump_court    a board wall corner with a drainpipe and rain butt, a street pump with a plank trough, queue-rail posts with a hand rope, tubs
//  lg_fish_rack     a timber rack with two rows of small silver fish hung by the tail (lowest 100), a salt barrel and a clean gutting board on trestles
//  lg_barrow_market two barrows (greens, sacks), a trestle table with baskets and onions, a rag-and-pole lean-to back cloth behind (no signs, no awning)
import { mk, lg, box, boards, rimOn, post, beam, bar, rod, rope, coil, barrel, crate, sack, basket, pail, heap, cloth, stoneBlock, moss, tarpaper, tin, bricks, clayPot, wheel, litPane, wallBB, eave, doorFrame, win, forkPole, fishSide, arc,
  H, idx, cl, cylTone, BK, WD, I, ST, EA, GR, LF, FL, HL, DP, GM, FB, SHR, RG, RU, SV, TAR, WT } from './_large_kit.mjs';

const laundryYard = () => mk(184, 152, (img) => {
  const FY = 151, P = [10, 88, 168];
  for (const x of P) forkPole(img, x, FY, 144);
  // two lines tied round the fork heads (both ends fixed to drawn poles): A 10 -> 88 at 128, B 88 -> 168 at 122; sag 6
  const tieA = FY - 136, tieB = FY - 132;
  rope(img, P[0] + 3, tieA, P[1] + 3, tieA, 6, { th: 2 }); rope(img, P[1] + 3, tieB + 0, P[2] + 3, tieB, 6, { th: 2 });
  const sagY = (x0, x1, y, x) => Math.round(y + 6 * 4 * ((x - x0) / (x1 - x0)) * (1 - (x - x0) / (x1 - x0)));
  const hang = (x0, x1, y, list) => { for (const [x, w, h, R, b, ph, st] of list) cloth(img, x, sagY(x0, x1, y, x + (w >> 1)) + 2, w, h, R, b, { ph, ...(st ? { stripe: st } : {}) }); };
  hang(P[0] + 3, P[1] + 3, tieA, [[17, 26, 32, GM, 1, 1], [47, 14, 20, FB, 1, 3], [64, 18, 26, SHR, 1, 0]]);
  hang(P[1] + 3, P[2] + 3, tieB, [[94, 16, 20, GM, 2, 2], [114, 28, 30, GM, 1, 5, [10, 14, SHR, 1]], [146, 12, 16, FB, 2, 1]]);
  // on the ground: a tub on a stool with a board, a pail, a coil of rope round the middle pole's foot
  box(img, 32, FY - 20, 26, 3, SV, 3, { hi: 2 }); post(img, 34, FY - 17, 4, 17, SV, 3, { grain: false }); post(img, 52, FY - 17, 4, 17, SV, 4, { grain: false });
  for (let j = 0; j < 12; j++) { const x0 = 33 + Math.round(j * 0.2), x1 = 59 - Math.round(j * 0.2); for (let X = x0; X < x1; X++) { const u = (X - x0 + 0.5) / (x1 - x0); let t = 3 + cylTone(u); if ((X - x0) % 6 === 5) t -= 1; if (j === 0) t += 1; img.px(X, FY - 32 + j, idx(WD, t - 1)); } }
  for (const hy of [FY - 29, FY - 22]) for (let X = 34; X < 58; X++) img.px(X, hy, I[2 + (X > 46 ? 1 : 0)]);
  pail(img, 130, FY, 14, 13, { R: SV }); coil(img, 74, FY, 22, 6);
  moss(img, 4, FY - 1, 14, 2, 3);
});

const pumpCourt = () => mk(200, 128, (img) => {
  const FY = 127;
  // a board wall corner strip on the left, 96 tall, jettied 4, with a rain butt at a drainpipe and a shuttered window
  wallBB(img, 4, FY - 96, 52, 96, { seed: 31, patches: [[34, 50, 12, 18]], runs: [12, 40], runY: 52 });
  box(img, 56, FY - 96, 3, 96, SV, 2, { hi: 1 });
  box(img, 1, FY - 100, 56, 5, SV, 2, { hi: 1 }); rimOn(img, 1, FY - 100, 56, 1, SV, true, true);
  win(img, 16, FY - 80, 22, 30, { shut: 'left' });
  post(img, 44, FY - 94, 6, 70, I, 3, { grain: false }); for (const y of [FY - 80, FY - 56, FY - 34]) bar(img, 43, y, 8, 2, 3);
  barrel(img, 36, FY, 28, 36, { R: SV, b: 3, hoops: [3, 16, 30], seed: 3 }); rod(img, 47, FY - 38, 47, FY - 26, I, 3, 5);
  // the pump on a stone footing: iron body, spout left over the trough, long lever right
  const pX = 118; box(img, pX - 4, FY - 12, 24, 12, ST, 3, { hi: 2 }); rimOn(img, pX - 4, FY - 12, 24, 12, ST, true, true);
  post(img, pX + 2, FY - 62, 10, 50, I, 3, { grain: false }); box(img, pX - 1, FY - 70, 16, 10, I, 3, { hi: 2 }); bar(img, pX + 1, FY - 40, 12, 2, 3); bar(img, pX + 1, FY - 24, 12, 2, 3);
  rod(img, pX + 12, FY - 66, pX + 36, FY - 58, I, 3, 3); box(img, pX + 34, FY - 58, 4, 10, WD, 3, { hi: 1 });
  rod(img, pX + 2, FY - 34, pX - 12, FY - 30, I, 3, 3); rod(img, pX - 12, FY - 30, pX - 14, FY - 22, I, 3, 3);
  // the stone trough in front of the spout (left of the pump), 22 tall, with a dark water line
  boards(img, 68, FY - 20, 44, 14, { bw: 7, vert: false, seed: 4, nonail: true }); box(img, 66, FY - 24, 48, 4, SV, 4, { hi: 2 }); rimOn(img, 66, FY - 24, 48, 4, SV, true, true);
  for (const x of [72, 102]) { bar(img, x, FY - 20, 3, 15, 3); box(img, x - 1, FY - 8, 5, 8, SV, 2, { hi: 1 }); }
  moss(img, 72, FY - 1, 10, 2, 1);
  // queue-rail: three posts 34 tall with a hand rope at the top, to the right
  for (const x of [166, 181, 195]) { post(img, x, FY - 34, 5, 34, SV, 3); box(img, x - 1, FY - 36, 7, 3, SV, 4, { hi: 1 }); }
  rope(img, 148, FY - 31, 168, FY - 31, 2, { th: 2 }); rope(img, 168, FY - 31, 188, FY - 31, 2, { th: 2 });
  for (const [x, d] of [[134, 0], [150, 0]]) { }
  pail(img, 148, FY, 13, 13, { R: SV });
});

const fishRack = () => mk(190, 150, (img) => {
  const FY = 149, rail = FY - 124;
  // three posts 132 tall with a top rail and a lower rail for the cords to hang from; fish hang tails-up from loops on the top rail (hung fish bottom 100 over the floor)
  for (const x of [8, 88, 170]) { post(img, x, FY - 136, 8, 136, SV, 3); box(img, x - 3, FY - 3, 14, 3, SV, 2, { hi: 1 }); }
  beam(img, 8, rail, 170, 5, SV, 3); for (const x of [8, 88, 170]) rope(img, x - 1, rail + 1, x + 9, rail + 1, 0, { th: 3 }); rod(img, 16, rail + 20, 8, rail + 5, SV, 3, 2); rod(img, 168, rail + 20, 178, rail + 5, SV, 3, 2);
  // fish hung side-on on gill cords from the rail, in uneven pairs and singles, facing either way, 16 long; the lowest hangs 19 under the rail
  const units = [[22, 2, 1], [40, 1, -1], [57, 2, -1], [74, 2, 1], [104, 1, 1], [121, 2, -1], [139, 2, 1], [156, 1, -1]];
  for (const [x, n, d] of units) { rope(img, x, rail + 5, x, rail + 5 + 5 + (n - 1) * 8, 0, { th: 1 }); for (let q = 0; q < n; q++) fishSide(img, x, rail + 9 + q * 8, 16 - q * 2, q % 2 ? -d : d); }
  // below: a drying tray rack at 44 (a slatted frame of lath on two crossbeams) with flat fish laid on it
  box(img, 24, FY - 46, 60, 3, SV, 3, { hi: 2 }); for (const x of [32, 76]) post(img, x, FY - 43, 4, 43, SV, 3, { grain: false }); for (let i = 0; i < 60; i += 6) img.px(24 + i, FY - 47, SV[1]);
  for (let k = 0; k < 4; k++) { const fx = 28 + k * 14; for (let i = 0; i < 12; i++) { const hw = 1 + 2 * Math.sin((i / 11) * Math.PI); for (let j = 0; j < Math.round(hw); j++) img.px(fx + i, FY - 48 - j, idx(ST, 4 + (j === 0 ? 1 : 0) + (i > 8 ? 1 : 0) - (i < 2 ? 1 : 0))); } }
  // a salt barrel with a board lid, and a gutting board on trestles at 34 (clean boards, a knife laid flat)
  barrel(img, 108, FY, 28, 34, { R: SV, b: 3, hoops: [3, 15, 28], seed: 5 }); box(img, 107, FY - 36, 30, 3, SV, 4, { hi: 2 });
  box(img, 142, FY - 34, 40, 3, SV, 3, { hi: 2 }); rimOn(img, 142, FY - 34, 40, 3, SV, true, true); for (const x of [146, 174]) { post(img, x, FY - 31, 4, 31, SV, 3, { grain: false }); } rod(img, 148, FY - 6, 174, FY - 6, SV, 2, 1);
  box(img, 150, FY - 37, 14, 3, I, 3, { hi: 1 }); box(img, 164, FY - 37, 5, 3, WD, 3, { hi: 1 });
  moss(img, 100, FY - 1, 50, 3, 7);
});

const barrowMarket = () => mk(222, 106, (img) => {
  const FY = 105;
  // a rag-and-pole lean-to behind the table: two tall poles, a ridge cord and a back cloth of patched rags (large patches, flat), no awning over his head
  for (const sx of [152, 216]) post(img, sx, FY - 100, 4, 100, SV, 3, { grain: false });
  rope(img, 150, FY - 98, 222 - 1, FY - 98, 2, { th: 2 });
  const P = [GM, FB, SHR, GM, FB, GM]; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const w = 16, h = 16, x0 = 156 + c * 15 + (r % 2) * 3, y0 = FY - 94 + r * 15 + (c % 2); if (x0 + w > 216) continue; const R = P[(r * 3 + c * 2) % P.length]; cloth(img, x0, y0, w, h, R, 1 + ((r + c) % 2), { pegs: false, ph: c * 3 + r }); }
  for (const sx of [152, 216]) rod(img, sx + 2, FY - 20, sx + (sx < 180 ? -12 : 10), FY - 2, SV, 3, 2);
  const bw = (x0, fill) => { for (let j = 0; j < 12; j++) { const xa = x0 + 6 + Math.round(j * 0.7), xb = x0 + 44 - Math.round(j * 0.3); for (let X = xa; X < xb; X++) { const u = (X - xa) / (xb - xa); img.px(X, FY - 28 + j, idx(SV, (j % 5 === 4 ? 2 : 3) + (u > 0.9 ? 1 : 0) + (j === 0 ? 1 : 0))); } } bar(img, x0 + 5, FY - 29, 40, 2, 3); fill(x0); rod(img, x0 + 42, FY - 20, x0 + 62, FY - 22, SV, 3, 3); rod(img, x0 + 40, FY - 16, x0 + 44, FY - 3, SV, 3, 3); rod(img, x0 + 50, FY - 19, x0 + 56, FY - 2, SV, 3, 3); wheel(img, x0 + 6, FY - 8, 7, { R: SV, spokes: 6 }); rod(img, x0 + 6, FY - 12, x0 + 14, FY - 18, SV, 3, 2); };
  bw(2, (x0) => { for (const [cx, cy, r] of [[x0 + 12, FY - 33, 5], [x0 + 22, FY - 34, 6], [x0 + 33, FY - 33, 5], [x0 + 17, FY - 41, 5], [x0 + 28, FY - 41, 5]]) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j); if (d > r + 0.3) continue; img.px(cx + i, cy + j, idx(GR, 2 + (i > 0 && j < 1 ? 1 : 0) - (d > r - 1.5 && i < 0 ? 1 : 0))); } });
  bw(76, (x0) => { sack(img, x0 + 8, FY - 25, 18, 16, { R: GM, b: 1 }); sack(img, x0 + 24, FY - 25, 18, 14, { R: GM, b: 0 }); });
  const tX = 156; box(img, tX, FY - 38, 64, 4, SV, 3, { hi: 2 }); rimOn(img, tX, FY - 38, 64, 4, SV, true, true);
  cloth(img, tX + 2, FY - 34, 60, 10, GM, 1, { pegs: false, ph: 2 }); for (const x of [tX + 6, tX + 52]) { post(img, x, FY - 24, 5, 24, SV, 3, { grain: false }); } rod(img, tX + 11, FY - 8, tX + 52, FY - 8, SV, 2, 1);
  basket(img, tX + 6, FY - 38, 20, 12, { taper: 1 }); for (const [x, h, w] of [[tX + 8, 8, 6], [tX + 13, 10, 6], [tX + 18, 7, 5]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const hw = (w / 2) * (1 - 0.4 * j / h); if (Math.abs(i + 0.5 - w / 2) <= hw + 0.4) img.px(x + i, FY - 50 - j, GR[1 + (i > w / 2 ? 1 : 0) + (j % 4 === 3 ? 1 : 0)]); }
  basket(img, tX + 32, FY - 38, 20, 12, { taper: 1 }); for (const [cx, cy] of [[tX + 37, FY - 44], [tX + 43, FY - 45], [tX + 48, FY - 43], [tX + 40, FY - 49], [tX + 46, FY - 50]]) for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { if (Math.hypot(i, j) > 3.2) continue; img.px(cx + i, cy + j, idx(RU, 1 + (i > 0 && j < 1 ? 1 : 0) - (j > 1 ? 1 : 0))); }
  moss(img, 2, FY - 1, 30, 2, 8);
});

export const ITEMS = [
  lg('lg_laundry_yard', 'A laundry yard: three forked wash-poles, two sagging lines of flat sheets and shirts, a tub on a stool', 'floor', laundryYard),
  lg('lg_pump_court', 'A pump court: a board wall corner with a drainpipe and rain butt, a street pump, a plank trough and queue rail posts', 'floor', pumpCourt),
  lg('lg_fish_rack', 'A fish-drying rack of hung silver fish with a drying tray, a salt barrel and a gutting board', 'floor', fishRack),
  lg('lg_barrow_market', 'A barrow market: two barrows of greens and sacks, a trestle table of baskets, a rag-and-pole lean-to back cloth', 'floor', barrowMarket),
];
