// Chapel large pieces, part D: the canopied sedilia, the saint's shrine, the royal pew.
import { Img, Shape, render, idx, hash, E, Z, M, BZ, G, I, Wd, done, bx, cy, cH, ba, block, mblock, fluted, veins, WX, stamp, bellG, linen, taper, pointed, archMould, pinnacle, statuette, panelling, trefoilStrip, chainV, rod, ringF, cloth, cord, ptw } from './_large_kit.mjs';

function sedilia() {
  const W = 210, H = 134, img = new Img(W, H);
  mblock(img, 0, 124, 210, 10, 5, { veins: false }); img.hline(0, 209, 124, M[7]);
  mblock(img, 4, 20, 202, 104, 5, { seed: 5, course: 13, jw: 28 });
  const seatTop = [104, 100, 96];
  for (let k = 0; k < 3; k++) { const x = 10 + k * 56, st = seatTop[k];
    pointed(img, x + 4, 34, 40, st - 34, (i, j) => (j < 3 ? M[2] : E.deep[(i > 26 ? 1 : 0) + (j > 50 ? 1 : 0)]), 30); archMould(img, x + 4, 34, 40, st - 34, 4, M, 6, 30);
    // ogee hood with crockets, a finial and a quatrefoil in the spandrel
    for (let i = -26; i <= 26; i++) { const y = 20 + Math.round(Math.abs(i) * 0.9 - (Math.abs(i) > 16 ? (Math.abs(i) - 16) * 0.3 : 0)); img.px(x + 24 + i, y, M[i > 0 ? 7 : 5]); img.px(x + 24 + i, y + 1, M[i > 0 ? 6 : 4]); if (Math.abs(i) % 7 === 3 && Math.abs(i) > 6) { img.px(x + 24 + i + (i > 0 ? 1 : -1), y - 1, M[7]); img.px(x + 24 + i, y - 2, M[6]); } }
    for (let j = 0; j < 9; j++) img.px(x + 24, 10 + j, M[6 + (j & 1)]); img.px(x + 23, 10, M[5]); img.px(x + 25, 11, M[7]);
    statuette(img, x + 7, 52, 14, M, 6, { halo: true }); statuette(img, x + 41, 52, 14, M, 6, { halo: true });
    block(img, x, st, 52, 4, M, 7); img.hline(x, x + 51, st, M[7]);
    block(img, x + 2, st + 4, 48, 120 - st - 4, M, 5); for (let q = 0; q < 3; q++) { const xx = x + 6 + q * 15; pointed(img, xx, st + 8, 12, 120 - st - 12, (i, j) => (j < 2 ? M[3] : E.deep[i > 7 ? 1 : 0]), 6); }
    if (k < 2) { fluted(img, x + 50, 30, 6, 94, 5); pinnacle(img, x + 53, 0, 22, 6, 14, M, 5); block(img, x + 48, st - 16, 10, 16, M, 6); } }
  fluted(img, 4, 30, 6, 94, 5); pinnacle(img, 7, 0, 22, 6, 14, M, 5); fluted(img, 170, 30, 6, 94, 5); pinnacle(img, 173, 0, 22, 6, 14, M, 5);
  // the piscina at the end: a small trefoil niche with a bowl
  const px = 180; pointed(img, px, 56, 22, 48, (i, j) => (j < 2 ? M[2] : E.deep[i > 14 ? 1 : 0]), 12); archMould(img, px, 56, 22, 48, 3, M, 6, 12); block(img, px - 2, 86, 26, 4, M, 7); stamp(img, ['.mmmmmmmmmmmm.', 'mMMMMMMMMMMMMm'], { m: M[4], M: M[6] }, px + 4 - 3, 82); img.hline(px + 1, px + 21, 82, E.glass[4]);
  veins(img, 4, 20, 202, 104, 3, 5);
  return { img: done(img) };
}

function shrine() {
  const W = 176, H = 168, img = new Img(W, H);
  mblock(img, 0, 158, 176, 10, 5, { veins: false }); mblock(img, 8, 148, 160, 10, 6, { veins: false });
  mblock(img, 12, 92, 152, 56, 5, { seed: 9, veins: true });
  for (let k = 0; k < 3; k++) { const x = 24 + k * 48; pointed(img, x, 104, 32, 44, (i, j) => (j < 2 ? M[3] : E.deep[(i > 20 ? 1 : 0) + (j > 30 ? 1 : 0)]), 18); archMould(img, x, 104, 32, 44, 3, M, 6, 18); for (let q = 0; q < 3; q++) { img.px(x + 12 + q * 4, 140, E.candle ? 0 : WX[2]); } }
  for (const x of [20, 68, 116, 156]) fluted(img, x - 2, 98, 5, 50, 5);
  for (const [cx] of [[40], [88], [136]]) for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (Math.abs(i) + Math.abs(j) < 6 && Math.abs(i) + Math.abs(j) > 2) img.px(cx + i, 98 + j - 0, M[i > 0 ? 7 : 3]);
  mblock(img, 4, 84, 168, 10, 7, { veins: false }); img.hline(4, 171, 84, M[7]);
  // the chest: a bronze house on the slab, arcaded sides with enamel and little saints, a scaled roof with a crest of bells
  block(img, 20, 48, 136, 36, BZ, 3);
  for (let k = 0; k < 6; k++) { const x = 26 + k * 21; pointed(img, x, 52, 16, 30, (i, j) => (j < 1 ? BZ[2] : E.glass[1 + (k % 2 ? 0 : 0) + (i > 10 ? 1 : 0)] ), 9); if (k % 2) pointed(img, x, 52, 16, 30, (i, j) => E.glassR[1 + (i > 10 ? 1 : 0)], 9); statuette(img, x + 8, 81, 22, M, 5, { halo: true }); archMould(img, x, 52, 16, 30, 1, BZ, 5, 9); }
  for (let k = 0; k < 7; k++) { block(img, 20 + k * 21 - 1 + (k === 6 ? -1 : 0), 52, 3, 32, BZ, 4); }
  for (const [x, y] of [[24, 86], [150, 86]]) {}
  const sh = new Shape(W, H); sh.poly([[14, 50], [44, 14], [132, 14], [162, 50]], 1); render(img, sh, { 1: bx(BZ, 3) });
  for (let y = 14; y < 50; y++) for (let x = 14; x < 162; x++) if (img.a(x, y)) { const r = Math.floor((y - 14) / 5), sx = (x + (r & 1) * 3) % 6; img.px(x, y, idx(BZ, 3 + (sx < 1 ? -1 : sx > 4 ? 1 : 0) + (y % 5 === 0 ? -1 : 0) + (x > 100 ? 1 : 0))); }
  mblock(img, 14, 46, 148, 5, 5, { veins: false }); for (let x = 40; x < 136; x += 8) { block(img, x, 8, 4, 6, BZ, 5); bellG(img, x + 2, 2, BZ, 4); }
  for (let x = 48; x < 132; x += 8) {} block(img, 44, 10, 88, 4, BZ, 5); img.hline(44, 131, 10, BZ[6]);
  for (const x of [20, 150]) { block(img, x, 40, 6, 8, BZ, 5); }
  for (const [x, y] of [[34, 70], [66, 70], [98, 70], [130, 70]]) {}
  const fl = []; for (const x of [10, 162]) { block(img, x, 134, 4, 14, I, 3); block(img, x - 4, 130, 12, 4, I, 3); fl.push(taper(img, x + 2, 130, 14, 3)); }
  for (const [x, y] of [[48, 56], [88, 56], [128, 56]]) { img.px(x, y, E.carpet[4]); img.px(x + 1, y, E.carpet[3]); }
  veins(img, 12, 92, 152, 56, 6, 3);
  return { img: done(img), flames: fl };
}

function royalPew() {
  const W = 196, H = 176, img = new Img(W, H);
  // box: raised floor, panelled front wall and back wall, the canopy on four barley-twist posts
  block(img, 0, 168, 196, 8, Wd, 2); block(img, 4, 160, 188, 8, Wd, 3);
  panelling(img, 10, 40, 176, 94, 40, 88, 2); for (let y = 40; y < 134; y++) for (let x = 12; x < 184; x++) if (img.a(x, y)) { img.px(x, y, idx(E.carpet, 1 + (((x + (y >> 4)) % 9 < 1) ? 0 : (((x * 2) % 7 > 4) ? 1 : 0)))); }
  block(img, 10, 40, 176, 3, G, 2); for (let x = 12; x < 184; x += 5) img.px(x, 44, G[2]); bellG(img, 98, 64, G, 3); bellG(img, 62, 80, G, 3); bellG(img, 134, 80, G, 3);
  // two high-backed chairs with oxblood seats and a prayer desk between them
  for (const x of [34, 126]) { block(img, x, 98, 36, 56, Wd, 3); block(img, x + 3, 102, 30, 34, E.carpet, 3); for (let k = 0; k < 4; k++) img.vline(x + 8 + k * 7, 104, 134, E.carpet[2 + (k & 1)]); block(img, x - 2, 94, 40, 6, Wd, 5); stamp(img, ['..x..', '.xXx.', 'xXXXx'], { x: Wd[4], X: Wd[5] }, x + 16, 90); block(img, x, 138, 36, 6, E.carpet, 3); block(img, x + 2, 144, 4, 16, Wd, 2); block(img, x + 30, 144, 4, 16, Wd, 2); }
  block(img, 78, 124, 40, 6, Wd, 5); block(img, 82, 130, 32, 30, Wd, 3); stamp(img, ['WWWWWWW.WWWWWWW', 'wWWWwWWwWWWwWWW'], { W: WX[2], w: WX[1] }, 82, 119); block(img, 84, 134, 28, 22, Wd, 2); linen(img, 86, 136, 24, 18, 3);
  // front wall: low panelled bar with the royal arms carved and gilt: a shield with a bell and a lily under a crown
  block(img, 0, 126, 196, 8, Wd, 5); block(img, 0, 134, 196, 34, Wd, 3);
  for (let k = 0; k < 9; k++) { if (k === 4) continue; linen(img, 4 + k * 21.4 | 0, 138, 18, 26, 3); }
  block(img, 76, 138, 44, 28, Wd, 2);
  for (let j = 0; j < 22; j++) { const hw = j < 16 ? 9 : 9 - (j - 15) * 1.6; for (let i = Math.round(-hw); i < Math.round(hw); i++) img.px(98 + i, 142 + j, i < 0 ? E.carpet[3 - (j > 14 ? 1 : 0)] : GLSb(i, j)); }
  bellG(img, 94, 146, G, 3); stamp(img, ['.W.', 'WWW', '.W.', '.W.'], { W: M[7] }, 99, 146);
  stamp(img, ['g.g.g', 'ggggg', 'GGGGG'], { g: G[3], G: G[2] }, 95, 135); for (let i = 0; i < 3; i++) img.px(96 + i * 2, 134, G[4]);
  // the canopy: four twisted posts, a cornice, a scalloped oxblood valance and curtains tied back with gold cords
  for (const x of [4, 60, 128, 184]) { block(img, x, 12, 8, 120, Wd, 4); for (let y = 16; y < 130; y += 4) { img.px(x + 1 + ((y >> 2) & 1) * 3, y, Wd[5]); img.px(x + 2 + ((y >> 2) & 1) * 3, y + 1, Wd[2]); img.px(x + 5 - ((y >> 2) & 1) * 3, y + 2, Wd[2]); } block(img, x - 1, 126, 10, 4, Wd, 5); }
  block(img, 0, 4, 196, 8, Wd, 5); img.hline(0, 195, 4, Wd[5]); trefoilStrip(img, 2, 12, 192, Wd, 4);
  cloth(img, 6, 20, 184, 22, E.carpet, 3, { tails: 'scallop', sw: 10, per: 10, trim: G });
  for (const x of [0, 188]) { const s = x ? -1 : 1; for (let j = 0; j < 100; j++) { const w = 14 - Math.round(j * 0.06) + (j > 80 ? 2 : 0); for (let i = 0; i < w; i++) { const X = x ? 188 + i - 0 - (w - 8) * 0 : 2 + i; const f = Math.sin((i + (j >> 4)) * 1.2); img.px(x ? 192 - i : 4 + i, 42 + j * (1 - 0.0) - (i * 0.0), idx(E.carpet, 3 + (f > 0.5 ? 1 : f < -0.5 ? -1 : 0))); } } cord(img, x ? 180 : 14, 80, x ? 192 : 4, 92, G, 3, 2); stamp(img, ['.g.', 'ggg', '.g.'], { g: G[3] }, (x ? 186 : 6) - 1, 90); }
  return { img: done(img) };
}
function GLSb(i, j) { return E.glass[2 + (i > 3 ? 1 : 0) + (j < 1 ? 1 : 0)]; }

export const ITEMS = [
  { k: 'sedilia_canopies', title: 'Three graded stone sedilia under ogee canopies, with a piscina', at: 'floor', layer: 'back', paint: sedilia },
  { k: 'saint_shrine', title: "Saint's shrine: bronze house on a pilgrim-arcaded plinth", at: 'floor', layer: 'back', paint: shrine },
  { k: 'royal_pew', title: 'Royal pew: canopied box with curtains, chairs and the arms', at: 'floor', layer: 'back', paint: royalPew },
];
