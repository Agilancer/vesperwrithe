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

// the abbess's tomb: a waist-high chest with seven weeping nuns under pointed arches, a veiled abbess lying on the lid (17 px)
function abbessTomb() {
  const W = 216, H = 64, img = new Img(W, H);
  mblock(img, 2, 60, 212, 4, 5, { veins: false }); img.hline(2, 213, 60, M[7]);
  mblock(img, 6, 21, 204, 39, 5, { seed: 8 });
  for (let k = 0; k < 7; k++) { const x = 13 + k * 28;
    pointed(img, x, 25, 20, 33, (i, j) => (j < 2 ? M[3] : E.deep[i > 13 ? 1 : 0]), 9); archMould(img, x, 25, 20, 33, 2, M, 6, 9);
    statuette(img, x + 10, 57, 26, M, 5, { wide: true }); for (let j = 0; j < 4; j++) img.px(x + 12, 39 + j, M[7]); img.px(x + 11, 39, M[6]); }
  for (let x = 9; x < 210; x += 28) fluted(img, x - 2, 27, 3, 31, 5);
  mblock(img, 0, 17, 216, 4, 6, { veins: false }); img.hline(0, 215, 17, M[7]); for (let x = 3; x < 213; x += 6) img.px(x, 19, M[3]);
  // pillow, with tassels
  block(img, 12, 8, 34, 9, E.carpet, 3); img.hline(12, 45, 8, E.carpet[4]); img.hline(13, 44, 12, E.carpet[2]); for (const x of [12, 45]) { img.px(x, 16, G[3]); img.px(x, 17, G[2]); }
  const sh = new Shape(W, H);
  sh.ell(29, 7, 9, 6.5, 1);                                                  // wimple and veil about the head
  sh.poly([[20, 4], [28, 0], [38, 3], [41, 9], [41, 16], [22, 16]], 2);      // the veil falling to the pillow
  sh.poly([[42, 9], [60, 6], [80, 5], [100, 7], [180, 8], [184, 11], [184, 17], [42, 17]], 3);   // the habit
  sh.ell(190, 14, 7, 3.5, 4); sh.ell(201, 12, 7, 4, 4); sh.ell(208, 9, 3.5, 3.5, 4);              // the hound
  sh.poly([[177, 11], [188, 8], [190, 11], [180, 16]], 5);
  render(img, sh, { 1: ba(M, 7), 2: cH(M, 5), 3: cH(M, 5), 4: cH(M, 5), 5: cH(M, 4) });
  for (let x = 20; x < 41; x++) img.px(x, 13, M[3]); img.hline(22, 38, 14, M[2]);                    // veil edge
  for (let j = 4; j < 11; j++) img.px(22, j, M[3]); img.px(23, 8, M[6]);
  // the face turned up: brow, closed eye, nose standing proud, lips, chin
  img.hline(30, 33, 3, M[2]); img.px(34, 3, M[6]); img.px(35, 2, M[7]); img.px(36, 1, M[7]); img.px(36, 2, M[6]); img.px(31, 4, M[1]); img.px(32, 4, M[1]); img.px(36, 5, M[2]); img.px(37, 6, M[1]); img.px(37, 7, M[6]); img.px(36, 9, M[2]);
  img.hline(31, 38, 3, M[3]); for (let x = 28; x < 33; x++) img.px(x, 1, M[3]);
  // joined hands with fingers, rosary and cross
  stamp(img, ['.hhhhhhhhh.', 'hHhHhHhHhHh', 'hhhhhhhhhhh', '.ddddddddd.'], { h: M[7], H: M[5], d: M[3] }, 58, 3); for (let k = 0; k < 4; k++) img.vline(61 + k * 2, 4, 5, M[2]);
  for (let k = 0; k < 9; k++) { const x = 70 + k, y = 8 + Math.round(k * 0.9); img.px(x, y, BZ[4 + (k & 1)]); } for (let j = 0; j < 4; j++) img.px(80, 16 + j - 4 + 4, BZ[4]); stamp(img, ['.c.', 'ccc', '.c.'], { c: BZ[5] }, 79, 15);
  // diagonal folds of the habit and the crozier at her side
  for (let x = 84; x < 180; x += 7) { img.line(x, 8, x + 5, 16, M[3]); img.line(x + 1, 8, x + 6, 16, M[2]); img.line(x + 3, 7, x + 4, 7, M[7]); }
  for (let x = 46; x < 58; x += 4) img.line(x, 9, x + 2, 16, M[3]);
  rod(img, 52, 16, 168, 16, E.bronze, 3, 2); for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) if (Math.abs(Math.hypot(i - 4, j - 4) - 4) < 0.8 && !(i > 4 && j > 4)) img.px(166 + i, 6 + j + 1, BZ[4 + (i > 4 ? 1 : 0)]);
  // feet in shoes, the hound's face
  stamp(img, ['.hh.', 'hHHh', 'hhhh'], { h: M[6], H: M[7] }, 178, 8); stamp(img, ['.hh.', 'hHHh'], { h: M[5], H: M[7] }, 181, 10);
  img.px(210, 8, M[1]); img.px(211, 9, M[2]); img.px(207, 4, M[3]); img.px(206, 5, M[3]); img.hline(194, 206, 17, M[2]); img.px(213, 10, M[2]);
  veins(img, 6, 21, 204, 39, 7, 3);
  return { img: done(img) };
}

export const ITEMS = [
  { k: 'organ_case', title: 'Organ case: three pipe towers, console and bench', at: 'floor', layer: 'back', paint: organCase },
  { k: 'font_crane', title: 'Octagonal stone font, its lid raised on an oak crane', at: 'floor', layer: 'back', paint: fontCrane },
  { k: 'abbess_tomb', title: 'Tomb of an abbess with crozier, hound and seven weepers', at: 'floor', paint: abbessTomb },
];
