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

// the abbess's tomb: a chest at waist height with seven weeping nuns under pointed arches, a veiled abbess lying on the lid
function abbessTomb() {
  const W = 214, H = 65, img = new Img(W, H);
  mblock(img, 2, 60, 210, 5, 5, { veins: false }); img.hline(2, 211, 60, M[7]);
  mblock(img, 6, 18, 202, 42, 5, { seed: 8 });
  for (let k = 0; k < 7; k++) { const x = 12 + k * 28;
    pointed(img, x, 22, 20, 35, (i, j) => (j < 2 ? M[3] : E.deep[i > 13 ? 1 : 0]), 9); archMould(img, x, 22, 20, 35, 2, M, 6, 9);
    statuette(img, x + 10, 56, 26, M, 5, { wide: true }); for (let j = 0; j < 4; j++) img.px(x + 12, 36 + j, M[7]); img.px(x + 11, 36, M[6]); }
  for (let x = 8; x < 208; x += 28) fluted(img, x - 2, 24, 3, 33, 5);
  mblock(img, 0, 14, 214, 4, 6, { veins: false }); img.hline(0, 213, 14, M[7]);
  // the effigy, 11 px high: pillow, veiled head with wimple, joined hands, rosary, habit with diagonal folds, crozier, hound, book
  block(img, 12, 8, 32, 6, E.carpet, 3); img.hline(12, 43, 8, E.carpet[4]); for (const x of [12, 43]) { img.px(x, 14, G[3]); img.px(x, 15, G[2]); }
  const sh = new Shape(W, H); sh.ell(28, 8, 7, 4.5, 1); sh.poly([[22, 4], [30, 2], [38, 5], [38, 11], [22, 11]], 2); sh.poly([[36, 6], [176, 6], [180, 8], [180, 14], [36, 14]], 3); sh.ell(190, 10, 8, 3.5, 4); sh.ell(199, 7, 3.5, 3.5, 4); sh.rect(168, 7, 8, 4, 5);
  render(img, sh, { 1: ba(M, 7), 2: cH(M, 5), 3: cH(M, 5), 4: cH(M, 5), 5: bx(Wd, 4) });
  img.hline(22, 38, 4, M[3]); img.px(32, 4, M[1]); img.px(24, 5, M[2]); img.px(23, 6, M[7]); for (let x = 27; x < 32; x++) img.px(x, 11, M[2]);          // wimple band, brow, nose, chin line
  img.px(26, 6, M[1]); img.px(27, 6, M[1]); img.px(30, 6, M[2]); img.px(28, 3, M[7]); img.px(29, 3, M[7]);
  for (let x = 40; x < 176; x++) { const d = (x + 40) % 9; img.px(x, 7 + (d > 4 ? 0 : 0) + Math.round(((x - 40) % 9) * 6 / 9), M[d < 2 ? 2 : 6]); }
  for (let x = 44; x < 176; x += 9) { img.line(x, 7, x + 3, 13, M[3]); }
  stamp(img, ['.hhhhh.', 'hHhHhHh'], { h: M[7], H: M[5] }, 52, 5); for (let k = 0; k < 4; k++) img.vline(53 + k, 5, 6, M[3]);
  for (let k = 0; k < 14; k++) { const x = 58 + k * 2, y = 8 + Math.round(Math.sin(k * 0.4) * 1.5 + k * 0.3); img.px(x, y + 2, BZ[3 + (k & 1)]); }
  for (let x = 62; x < 164; x++) img.px(x, 14, BZ[3 + (x > 120 ? 1 : 0)]); for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) if (Math.abs(Math.hypot(i - 2.5, j - 2.5) - 2.5) < 0.8 && !(i < 2 && j > 3)) img.px(164 + i, 8 + j, BZ[4 + (i > 3 ? 1 : 0)]);
  img.px(200, 5, M[1]); img.px(202, 6, M[2]); img.px(196, 4, M[7]); img.hline(184, 196, 13, M[2]); veins(img, 6, 18, 202, 42, 7, 3);
  return { img: done(img) };
}

export const ITEMS = [
  { k: 'organ_case', title: 'Organ case: three pipe towers, console and bench', at: 'floor', layer: 'back', paint: organCase },
  { k: 'font_crane', title: 'Octagonal stone font, its lid raised on an oak crane', at: 'floor', layer: 'back', paint: fontCrane },
  { k: 'abbess_tomb', title: 'Tomb of an abbess with crozier, hound and seven weepers', at: 'floor', paint: abbessTomb },
];
