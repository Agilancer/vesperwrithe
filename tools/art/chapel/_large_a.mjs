// Chapel large pieces, part A: the high altar with its reredos, the pulpit with its stair, the choir stalls.
import { Img, Shape, render, idx, hash, E, Z, M, BZ, G, I, Wd, done, bx, cy, cH, ba, block, mblock, fluted, veins, WX, stamp, GLS, GLR, GLG, bellG, linen, taper, cup, pointed, archMould, pinnacle, statuette, panelling, trefoilStrip, cloth, chainV, rod, head, hand, ptw } from './_large_kit.mjs';

function highAltar() {
  const W = 214, H = 204, img = new Img(W, H), fl = [];
  mblock(img, 0, 194, 214, 10, 5, { veins: false }); mblock(img, 10, 186, 194, 8, 6, { veins: false }); img.hline(10, 203, 186, M[7]);
  // the reredos: a carved stone screen of three tiers
  mblock(img, 12, 120, 190, 14, 6, { veins: false }); img.hline(12, 201, 120, M[7]);
  for (let k = 0; k < 13; k++) { const x = 16 + k * 14.5 | 0; img.vline(x, 124, 132, M[3]); img.hline(x + 2, x + 9, 126, M[7]); }
  mblock(img, 12, 40, 190, 80, 5, { seed: 3, course: 10, jw: 30 });
  // side tiers: 3 niches each side in two storeys, each with a statuette
  for (const side of [0, 1]) for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) { const x = side ? 144 + c * 19 : 18 + c * 19, y = 48 + r * 34;
    pointed(img, x, y, 15, 30, (i, j) => (j > 26 ? M[2] : E.deep[i > 9 ? 1 : 0]), 8); archMould(img, x, y, 15, 30, 2, M, 6, 8);
    statuette(img, x + 7, y + 28, 20, M, 5 + ((c + r) & 1), { halo: true, mitre: (c + r) % 2 === 0, book: c === 1 }); block(img, x + 1, y + 28, 13, 2, M, 4); }
  for (const x of [74, 137]) { fluted(img, x, 40, 4, 80, 5); }
  // the centrepiece: a tall pointed field of blue glass-blue with gold stars and a crucifixion in white stone
  const cx = 107; mblock(img, 76, 40, 62, 80, 5, { veins: false });
  pointed(img, 80, 40, 54, 80, (i, j) => { const hh = hash(i >> 2, j >> 2, 3); return (i + j) % 11 === 0 && hh > 0.2 ? G[3] : E.glass[1 + (i > 30 ? 1 : 0) + (hh > 0.8 ? 1 : 0)]; }, 30); archMould(img, 80, 40, 54, 80, 4, M, 6, 30);
  img.vline(cx, 62, 108, M[6]); img.vline(cx + 1, 62, 108, M[4]); img.hline(cx - 12, cx + 13, 74, M[6]); img.hline(cx - 12, cx + 13, 75, M[4]); statuette(img, cx - 20, 110, 30, M, 5); statuette(img, cx + 22, 110, 30, M, 5, { halo: true });
  for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (i * i + j * j < 17) img.px(cx + i, 66 + j, M[5 + (i - j > 2 ? 2 : 0)]); img.px(cx + 1, 66, M[2]); img.px(cx + 2, 67, M[3]);
  for (let j = 0; j < 8; j++) img.px(cx, 76 + j, M[7]);
  bellG(img, cx, 50, BZ, 4);
  // pinnacles and the cresting
  mblock(img, 12, 36, 190, 5, 6, { veins: false }); for (let x = 14; x < 200; x += 6) { img.px(x, 34, M[6]); img.px(x + 1, 35, M[7]); }
  // the altar table with its oxblood frontal and gold orphreys
  mblock(img, 24, 146, 166, 6, 7, { veins: false }); img.hline(24, 189, 146, M[7]);
  cloth(img, 28, 152, 158, 34, E.carpet, 3, { tails: 'flat', per: 11, trim: G });
  for (const x of [28, 68, 144, 184]) for (let j = 0; j < 34; j++) { img.px(x + 1, 152 + j, G[3]); img.px(x + 2, 152 + j, G[2]); }
  bellG(img, 107, 162, G, 3); for (let x = 84; x < 132; x += 2) img.px(x, 174, G[2]);
  for (let x = 28; x < 186; x += 3) img.px(x, 185, G[2]);
  // cross and four candlesticks on the altar
  block(img, 103, 124, 8, 22, BZ, 4); block(img, 98, 130, 18, 6, BZ, 4); block(img, 100, 143, 14, 3, BZ, 3);
  for (const x of [44, 72, 142, 170]) { block(img, x - 3, 140, 7, 6, BZ, 3); img.vline(x, 128, 140, BZ[4]); const f = taper(img, x, 130, 16, 3); fl.push(f); }
  return { img: done(img).crop(0, 32, W, H - 32), flames: fl.map(([x, y]) => [x, y - 32]) };
}

function pulpit() {
  const W = 134, H = 190, img = new Img(W, H);
  // the stair rising to the left, eight treads, with newels and a ramped rail
  for (let k = 0; k < 8; k++) { const y = 180 - k * 10, x = 2 + k * 7; block(img, x, y, 12, 3, Wd, 5); block(img, x, y + 3, 7, 7, Wd, 3); linen(img, x + 1, y + 4, 5, 5, 3); }
  block(img, 0, 184, 14, 6, Wd, 2);
  for (const [x, y] of [[0, 100], [56, 100]]) {}
  rod(img, 2, 112, 58, 28, Wd, 5, 3); for (let k = 0; k < 7; k++) { const x = 8 + k * 8; img.vline(x, 112 - Math.round((x - 2) * 0.5) + 30 - 0 + 0, 168 - k * 10 - 0, Wd[3]); }
  block(img, 0, 100, 5, 84, Wd, 4); block(img, 55, 78, 5, 36, Wd, 4); stamp(img, ['bb', 'bb'], { b: BZ[4] }, 0, 98);
  // the stem, tapering, with ribs
  for (let y = 150; y < 190; y++) { const hw = 15 + (y - 150) * 0.2; for (let x = Math.round(90 - hw); x < Math.round(90 + hw); x++) { const u = (x - 90 + hw) / (2 * hw); img.px(x, y, idx(M, 4 + (u > 0.7 ? 2 : u > 0.4 ? 1 : u < 0.15 ? -1 : 0) - (y > 186 ? 1 : 0))); } }
  mblock(img, 60, 186, 62, 4, 5, { veins: false }); for (const x of [78, 90, 102]) img.vline(x, 152, 185, M[3]);
  // the body: an octagonal drum of carved panels with pointed tracery, a moulded cornice
  mblock(img, 58, 144, 66, 8, 6, { veins: false }); img.hline(58, 123, 144, M[7]);
  block(img, 60, 108, 62, 36, M, 5);
  for (let k = 0; k < 4; k++) { const x = 63 + k * 15; pointed(img, x, 112, 12, 28, (i, j) => (j < 2 ? M[3] : E.deep[i > 7 ? 1 : 0]), 7); archMould(img, x, 112, 12, 28, 2, M, 6, 7); statuette(img, x + 6, 139, 20, M, 5 + (k & 1), { halo: k % 2 === 0 }); }
  mblock(img, 56, 102, 70, 7, 6, { veins: false }); img.hline(56, 125, 102, M[7]);
  // book desk with a cushion and an open book, the back panel and the sounding board
  block(img, 76, 96, 30, 6, E.carpet, 3); stamp(img, ['WWWWWWW.WWWWWWW', 'wWWWWWWwWWWWWWw'], { W: WX[2], w: WX[1] }, 82, 93);
  panelling(img, 104, 34, 22, 68, 16, 30, 3); block(img, 102, 34, 26, 4, Wd, 5);
  block(img, 54, 26, 78, 8, Wd, 4); block(img, 48, 20, 90, 6, Wd, 5); img.hline(48, 137, 20, Wd[5]);
  for (let x = 54; x < 132; x += 5) { img.px(x, 33, Wd[2]); img.px(x + 1, 34, Wd[2]); }
  for (let y = 4; y < 20; y++) { const hw = 2 + (20 - y) * 0.15 + (y < 8 ? -1 : 0); for (let x = Math.round(93 - hw * 5); x < Math.round(93 + hw * 5); x++) if (y > 9 + Math.abs(x - 93) * 0.35) img.px(x, y, Wd[3 + (x > 93 ? 1 : 0)]); }
  bellG(img, 93, 6, BZ, 4); img.vline(93, 0, 5, BZ[4]);
  chainV(img, 112, 0, 20, I);
  return { img: done(img) };
}

function choirStalls() {
  const W = 230, H = 150, img = new Img(W, H);
  block(img, 0, 142, 230, 8, Wd, 2);
  const X = [0, 55, 110, 165, 220];
  for (let k = 0; k < 4; k++) { const x = X[k] + 5, w = 50;
    block(img, x, 64, w, 54, Wd, 3); panelling(img, x + 2, 66, w - 4, 50, 14, 46, 3);
    block(img, x, 58, w, 8, Wd, 5); trefoilStrip(img, x + 2, 60, w - 4, Wd, 4);
    for (let y = 18; y < 58; y++) { const hw = y < 40 ? 4 + (y - 18) * 1.0 : 22 + 0; for (let i = x + 3; i < x + w - 2; i++) { const d = Math.abs(i + 0.5 - (x + w / 2)); if (d < (y < 44 ? hw : 23) && (y > 20 + (d > 4 ? Math.abs(d - 4) * 0.55 : 0) * -0 )) { const e = d > (y < 44 ? hw : 23) - 2; img.px(i, y, idx(Wd, 3 + (i > x + w / 2 ? 1 : 0) + (e ? 1 : 0) - ((y + i) % 7 === 0 ? 1 : 0))); } } }
    for (let i = -20; i <= 20; i++) { const yy = 22 + Math.round(Math.abs(i) * 0.7 - (Math.abs(i) > 12 ? (Math.abs(i) - 12) * 0.25 : 0)); img.px(x + w / 2 + i, yy, Wd[i > 0 ? 5 : 3]); img.px(x + w / 2 + i, yy + 1, Wd[i > 0 ? 4 : 2]); if (Math.abs(i) % 6 === 3 && Math.abs(i) > 5) { img.px(x + w / 2 + i + (i > 0 ? 1 : -1), yy - 1, Wd[5]); img.px(x + w / 2 + i, yy - 2, Wd[4]); } }
    for (let y = 30; y < 54; y++) for (let i = -12; i <= 12; i++) if (y > 34 + Math.abs(i) * 0.3) img.px(x + w / 2 + i, y, Wd[2 + (i > 3 ? 1 : 0) + ((i + y) % 7 === 0 ? 1 : 0)]);
    for (let q = -1; q <= 1; q += 2) for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j >= 5 && i * i + j * j < 10) img.px(x + w / 2 + q * 11 + i, 44 + j, Wd[4 + (i > 0 ? 1 : 0)]);
    head(img, x + w / 2 - 5, 28, Wd, 4, { hair: 0 }); img.hline(x + w / 2 - 7, x + w / 2 + 7, 40, Wd[5]);
    pinnacle(img, x + w / 2, 0, 6, 5, 14, Wd, 4);
    block(img, x, 118, w, 4, Wd, 5); block(img, x + 1, 122, w - 2, 10, Wd, 3); linen(img, x + 4, 124, w - 8, 7, 3);
    block(img, x + 8, 132, w - 16, 3, Wd, 4); img.hline(x + 6, x + w - 7, 128, Wd[1]);
    block(img, x + 4, 108, w - 8, 4, Wd, 4); for (let i = x + 6; i < x + w - 6; i += 7) { img.px(i, 111, Wd[2]); } }
  for (const x of X) { const px = x + (x === 220 ? 2 : x === 0 ? 0 : -2);
    block(img, px, 70, 8, 72, Wd, 4); block(img, px - 1, 70, 10, 4, Wd, 5); block(img, px - 2, 98, 12, 4, Wd, 5); block(img, px - 3, 100, 6, 3, Wd, 3);
    stamp(img, ['..x..', '.xXx.', 'xXXXx', '.xXx.', '..X..'], { x: Wd[4], X: Wd[5] }, px + 1, 62);
    stamp(img, ['.aA.', 'aAAa', 'aAAa'], { a: Wd[3], A: Wd[5] }, px + 2, 86); img.vline(px + 3, 112, 140, Wd[2]); }
  return { img: done(img) };
}

export const ITEMS = [
  { k: 'high_altar', title: 'High altar with a carved stone reredos, cross and four tapers', at: 'floor', layer: 'back', paint: highAltar },
  { k: 'pulpit_stair', title: 'Stone pulpit with saints, oak stair and sounding board', at: 'floor', layer: 'back', paint: pulpit },
  { k: 'choir_stalls', title: 'Bank of four oak choir stalls with canopies', at: 'floor', layer: 'back', paint: choirStalls },
];
