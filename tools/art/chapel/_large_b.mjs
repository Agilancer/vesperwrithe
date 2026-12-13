// Chapel large pieces, part B: the organ case, the font with its lid on a crane, the abbess's tomb.
import { Img, Shape, render, idx, hash, E, Z, M, BZ, G, I, Wd, done, bx, cy, cH, ba, block, mblock, fluted, veins, moss, WX, stamp, bellG, linen, pointed, archMould, pinnacle, statuette, panelling, trefoilStrip, chainV, rod, pipe, ringF } from './_large_kit.mjs';

function organCase() {
  const W = 226, H = 214, img = new Img(W, H);
  // case: oak body with the console let in at the front
  block(img, 0, 150, 226, 64, Wd, 3); panelling(img, 2, 154, 66, 56, 20, 50, 3); panelling(img, 158, 154, 66, 56, 20, 50, 3);
  block(img, 0, 144, 226, 8, Wd, 5); img.hline(0, 225, 144, Wd[5]);
  const tower = (x0, w, hs, top) => { const n = hs.length, sp = w / n;
    block(img, x0 - 2, 138, w + 4, 6, Wd, 4);
    hs.forEach((h, k) => pipe(img, Math.round(x0 + k * sp + 1), 140 - h, Math.round(sp) - 2, h, { b: 5 + (k % 2 === 0 ? 0 : 0) }));
    for (let x = x0; x < x0 + w; x += 4) { img.px(x, 140 - hs[Math.min(n - 1, Math.floor((x - x0) / sp))] - 1, M[7]); }
    block(img, x0 - 3, top, w + 6, 4, Wd, 5); trefoilStrip(img, x0 - 2, top + 4, w + 4, Wd, 4); block(img, x0 - 3, 140 - 0 - 0, 3, 2, Wd, 3); };
  tower(8, 54, [58, 70, 82, 92, 82, 70, 58], 38); tower(164, 54, [58, 70, 82, 92, 82, 70, 58], 38); tower(76, 74, [56, 68, 80, 94, 104, 112, 104, 94, 80, 68, 56], 14);
  for (const x of [66, 150, 4, 216]) {}
  for (const [x0, w] of [[64, 12], [150, 12]]) for (let k = 0; k < 3; k++) pipe(img, x0 + k * 4, 140 - 40 - (k === 1 ? 6 : 0), 3, 40 + (k === 1 ? 6 : 0), { b: 4 });
  for (const x of [6, 60, 162, 216]) { block(img, x, 34, 4, 112, Wd, 4); } for (const x of [74, 148]) block(img, x, 14, 4, 132, Wd, 4);
  stamp(img, ['..x..', '.xXx.', 'xXXXx'], { x: Wd[4], X: Wd[5] }, 111, 8); statuette(img, 113, 12, 22, M, 6, { halo: true }); pinnacle(img, 10, 24, 10, 5, 10, Wd, 4); pinnacle(img, 216, 24, 10, 5, 10, Wd, 4);
  for (const [x, y] of [[40, 22], [186, 22]]) bellG(img, x, y, BZ, 4);
  // the console: a keydesk of two manuals, stop knobs either side, a music desk, a bench
  block(img, 72, 160, 82, 40, Wd, 2); block(img, 66, 176, 94, 6, Wd, 5); block(img, 70, 182, 86, 12, Wd, 3);
  for (let m = 0; m < 2; m++) { const y = 166 + m * 6; for (let x = 78; x < 148; x += 2) { img.px(x, y, Z.bone[5]); img.px(x + 1, y, Z.bone[4]); img.px(x, y + 1, Z.bone[3]); } for (let x = 79; x < 147; x += 2) if ((x - 79) % 14 < 9 && (x - 79) % 14 !== 4) { img.px(x, y, E.deep[0]); img.px(x, y + 1, E.deep[1]); } }
  for (const x0 of [60, 148]) for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { const x = x0 + c * 5, y = 158 + r * 5; img.px(x, y, Z.bone[4]); img.px(x + 1, y, Z.bone[3]); img.px(x, y + 1, Z.bone[2]); img.px(x + 1, y + 1, E.carpet[3]); }
  block(img, 82, 150, 62, 8, Wd, 4); stamp(img, ['WWWWWWWWWWWWWWWWWWWW', 'wWwWWWwWWWWwWWWwWWWW'], { W: WX[2], w: WX[1] }, 92, 150);
  block(img, 88, 200, 50, 6, Wd, 5); block(img, 92, 206, 5, 8, Wd, 2); block(img, 129, 206, 5, 8, Wd, 2); block(img, 76, 208, 74, 6, Wd, 2);
  return { img: done(img) };
}

function fontCrane() {
  const W = 118, H = 180, img = new Img(W, H);
  mblock(img, 4, 168, 82, 12, 5, { veins: false }); mblock(img, 12, 160, 66, 8, 6, { veins: false }); img.hline(12, 77, 160, M[7]);
  for (let y = 124; y < 160; y++) { const hw = 14 + (y - 124) * 0.15; for (let x = Math.round(45 - hw); x < Math.round(45 + hw); x++) { const u = (x - 45 + hw) / (2 * hw); img.px(x, y, idx(M, 5 + (u > 0.7 ? 2 : u > 0.4 ? 1 : u < 0.15 ? -2 : 0))); } }
  for (const x of [28, 36, 54, 62]) img.vline(x, 128, 158, M[3]); for (const x of [31, 59]) { pinnacle(img, x, 136, 18, 4, 0, M, 5); }
  mblock(img, 18, 116, 54, 8, 6, { veins: false });
  for (let y = 84; y < 116; y++) { const v = (y - 84) / 32, hw = 36 - v * 6; for (let x = Math.round(45 - hw); x < Math.round(45 + hw); x++) { const u = (x - 45 + hw) / (2 * hw); img.px(x, y, idx(M, 5 + (u > 0.75 ? 2 : u > 0.45 ? 1 : u < 0.12 ? -2 : 0))); } }
  for (let k = 0; k < 5; k++) { const x = 14 + k * 13; pointed(img, x, 92, 10, 20, (i, j) => (j < 2 ? M[3] : E.deep[i > 6 ? 1 : 0]), 6); archMould(img, x, 92, 10, 20, 1, M, 6, 6); statuette(img, x + 5, 111, 16, M, 5); }
  mblock(img, 6, 80, 78, 6, 7, { veins: false }); img.hline(6, 83, 80, M[7]); img.hline(9, 80, 85, M[3]);
  // the oak crane at the right: a post, a brace and an arm with a pulley, a chain to the lid
  block(img, 100, 18, 8, 154, Wd, 4); block(img, 96, 168, 18, 8, Wd, 3); block(img, 98, 14, 12, 5, Wd, 5);
  rod(img, 104, 110, 104, 150, Wd, 3, 2); rod(img, 104, 60, 80, 18, Wd, 3, 3); rod(img, 104, 20, 46, 14, Wd, 5, 4); block(img, 41, 12, 10, 5, I, 3); ringF(img, 45, 20, 3, I, 4, 1);
  chainV(img, 45, 20, 44, I);
  // the lid: an octagonal pyramid of ribbed oak with a finial, raised above the bowl
  for (let y = 44; y < 76; y++) { const v = (y - 44) / 32, hw = 3 + v * 30; for (let x = Math.round(45 - hw); x < Math.round(45 + hw); x++) { const u = (x - 45 + hw) / (2 * hw); img.px(x, y, idx(Wd, 3 + (u > 0.75 ? 2 : u > 0.5 ? 1 : u < 0.2 ? -1 : 0) + (Math.abs(((x - 45) * 7) % 11) < 1 ? -1 : 0))); } }
  block(img, 12, 76, 66, 5, Wd, 5); img.hline(12, 77, 77, Wd[5]); for (const x of [20, 32, 45, 58, 70]) img.vline(x, 47 + Math.abs(x - 45) / 2, 75, Wd[1]);
  block(img, 42, 40, 6, 5, BZ, 4); img.vline(45, 36, 40, BZ[4]); stamp(img, ['.b.', 'bBb', '.b.'], { b: BZ[3], B: BZ[5] }, 44, 33);
  for (let y = 84; y < 90; y++) img.hline(10 + (y - 84), 80 - (y - 84), y, E.glass[y === 84 ? 5 : 3]);
  return { img: done(img) };
}

function abbessTomb() {
  const W = 214, H = 104, img = new Img(W, H);
  mblock(img, 2, 94, 210, 10, 5, { veins: false }); img.hline(2, 211, 94, M[7]);
  mblock(img, 6, 40, 202, 54, 5, { seed: 8 });
  for (let k = 0; k < 7; k++) { const x = 12 + k * 28;
    pointed(img, x, 48, 20, 42, (i, j) => (j < 2 ? M[3] : E.deep[i > 13 ? 1 : 0]), 11); archMould(img, x, 48, 20, 42, 2, M, 6, 11);
    // a hooded weeper: robe, bowed head, a hand to the face
    const cx = x + 10, base = 88; for (let y = 58; y < base; y++) { const hw = 3 + (y - 58) * 0.2; for (let i = -Math.round(hw); i <= Math.round(hw); i++) img.px(cx + i, y, idx(M, 4 + (i > 1 ? 1 : i < -2 ? -1 : 0) + ((i + y) % 5 === 0 ? -1 : 0))); }
    for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (i * i + j * j < 17) img.px(cx + i + 1, 56 + j, idx(M, 4 + (i > 1 ? 1 : 0) - (j > 1 ? 1 : 0)));
    img.px(cx + 3, 57, M[1]); img.px(cx + 4, 58, M[3]); img.hline(cx + 2, cx + 4, 62, M[7]); img.vline(cx + 3, 62, 66, M[7]); }
  for (let x = 8; x < 208; x += 28) { fluted(img, x - 2 + 0, 50, 4, 40, 5); }
  mblock(img, 0, 30, 214, 10, 6, { veins: false }); img.hline(0, 213, 30, M[7]); for (let x = 4; x < 210; x += 8) { img.px(x, 34, M[3]); img.px(x + 1, 34, M[3]); }
  // the effigy: an abbess lying with veil, wimple and cowl, hands at prayer, a crozier at her side, a little dog at the feet
  const sh = new Shape(W, H);
  sh.rect(14, 22, 36, 8, 1); sh.rect(22, 26, 2, 2, 2);
  sh.ell(32, 19, 10, 7.5, 3); sh.poly([[22, 14], [30, 10], [44, 15], [44, 24], [22, 24]], 4);
  sh.poly([[42, 18], [150, 20], [180, 22], [180, 30], [42, 30]], 5); sh.poly([[48, 14], [62, 11], [76, 13], [76, 22], [48, 22]], 6);
  sh.ell(188, 24, 11, 5.5, 7); sh.ell(200, 19, 5, 4.5, 7); sh.poly([[198, 13], [204, 11], [205, 17]], 7);
  render(img, sh, { 1: bx(E.carpet, 2), 2: ba(G, 3), 3: ba(M, 6), 4: cH(M, 5), 5: cH(M, 5), 6: cH(M, 6), 7: cH(M, 5) });
  for (let x = 14; x < 50; x += 4) img.px(x, 29, G[2]);
  // face in profile looking up: brow, nose, lips, chin
  img.px(28, 14, M[2]); img.px(29, 13, M[7]); for (let k = 0; k < 3; k++) img.px(36 + k, 12 - (k === 1 ? 1 : 0), M[7]); img.px(30, 15, M[1]); img.px(31, 15, M[1]); img.hline(33, 36, 21, M[2]); img.hline(38, 41, 24, M[3]); img.px(24, 17, M[2]);
  for (let x = 44; x < 178; x += 5) { img.vline(x, 21, 30, M[3]); img.px(x + 1, 20 + (x % 3), M[7]); }
  for (let x = 44; x < 178; x += 10) img.hline(x, x + 3, 25, M[2]);
  for (let x = 60; x < 77; x++) img.px(x, 14 + (x - 60 > 8 ? 0 : 0), M[6]); for (let k = 0; k < 4; k++) img.vline(52 + k * 3, 14, 17, M[3]);
  img.line(52, 12, 78, 12, M[7]); for (let k = 0; k < 4; k++) { img.px(62 + k, 9 + (k === 3 ? 1 : 0), M[6]); }
  rod(img, 34, 31, 170, 31, E.bronze, 3, 2); for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) if (Math.abs(Math.hypot(i - 3, j - 3) - 3) < 0.7 && !(i < 2 && j > 4)) img.px(170 + i - 1, 24 + j, BZ[4 + (i > 3 ? 1 : 0)]);
  img.px(199, 17, M[1]); img.px(204, 18, M[2]); img.hline(194, 206, 29, M[2]); stamp(img, ['.dd', 'dd.'], { d: M[3] }, 194, 12);
  stamp(img, ['.W.W.', 'WWWWW'], { W: M[7] }, 24, 16); veins(img, 6, 40, 202, 54, 7, 4); moss(img, 2, 80, 210, 24, 4, 0.5);
  return { img: done(img) };
}

export const ITEMS = [
  { k: 'organ_case', title: 'Organ case: three pipe towers, console and bench', at: 'floor', layer: 'back', paint: organCase },
  { k: 'font_crane', title: 'Octagonal stone font, its lid raised on an oak crane', at: 'floor', layer: 'back', paint: fontCrane },
  { k: 'abbess_tomb', title: 'Tomb of an abbess with crozier, hound and seven weepers', at: 'floor', paint: abbessTomb },
];
