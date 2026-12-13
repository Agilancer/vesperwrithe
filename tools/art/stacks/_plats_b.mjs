// The Long Library's ledges, part B (10 standing, iron, stone and timber).
import { mk, oak, slab, fillR, rc, idx, hash, E, WD, BZ, WX, IR, HL, ST, LE, GR, TW, bk, tileBooks, flatI, brassStud, pull, plate, rng, BOOKS } from './_plats_kit.mjs';
const rivet = (img, x, y) => { img.px(x, y, IR[5]); img.px(x + 1, y, IR[3]); img.px(x, y + 1, IR[1]); };
const disc = (img, cx, cy, r, f) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i + 0.5, j + 0.5); if (d <= r + 0.3) img.px(cx + i, cy + j, f(i, j, d)); } };
export function partB() {
  const K = [];
  // 11. a cast-iron gallery front: riveted fascia, then a run of arched openings under the plate, each ringed with a moulding
  K.push(mk('iron_spandrels', 'Cast-iron arches under a gallery plate', 26, IR[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 4, 3, 1], IR); fillR(img, 0, W, 5, [4, 3, 3, 2, 1], IR);
    for (let y = 10; y < 25; y++) for (let x = 0; x < W; x++) img.px(x, y, IR[x % 16 === 0 ? 2 : 3]);
    T((x0) => { for (let y = 10; y < 25; y++) for (let x = 2; x < 14; x++) { const dy = y - 15, d = Math.hypot(x + 0.5 - 8, dy); if ((y <= 15 ? d < 5.4 : Math.abs(x + 0.5 - 8) < 5.4)) img.px(x0 + x, y, IR[0]); else if ((y <= 15 ? d < 7.2 : Math.abs(x + 0.5 - 8) < 7)) img.px(x0 + x, y, x < 8 ? IR[2] : IR[5]); } rivet(img, x0 + 2, 6); rivet(img, x0 + 12, 6); });
    fillR(img, 0, W, 25, [1], IR);
  }));
  // 12. a catwalk: oak planking over a riveted Warren girder, the diagonals in a V to every tile
  K.push(mk('iron_truss_walk', 'Planked catwalk on a Warren girder', 24, IR[0], (img, n, W, T) => {
    oak(img, n, { rows: [5, 4, 3, 1] }); fillR(img, 0, W, 4, [4, 3, 2], IR); fillR(img, 0, W, 21, [4, 3, 2], IR);
    T((x0) => { for (let i = 0; i < 8; i++) { for (const k of [0, 1]) { img.px(x0 + i + k, 7 + Math.round(i * 1.75), IR[k ? 2 : 5]); img.px(x0 + 15 - i - k, 7 + Math.round(i * 1.75), IR[k ? 5 : 3]); } } for (let y = 7; y < 21; y++) { img.px(x0, y, IR[4]); img.px(x0 + 1, y, IR[2]); } rivet(img, x0 + 3, 4); rivet(img, x0 + 3, 21); });
  }));
  // 13. a stair landing: diamond-plate iron on a riveted flange, gusset triangles beneath
  K.push(mk('spiral_landing', 'Diamond-plate landing, flange and gussets', 20, IR[0], (img, n, W, T) => {
    for (let x = 0; x < W; x++) { img.px(x, 0, IR[5]); img.px(x, 1, (x % 8 < 4) ? IR[4] : IR[3]); img.px(x, 2, IR[4]); img.px(x, 3, IR[3]); img.px(x, 4, IR[1]); }
    fillR(img, 0, W, 5, [4, 3, 3, 2], IR);
    T((x0) => { for (let i = 0; i < 3; i++) rivet(img, x0 + 2 + i * 5, 7); for (let j = 0; j < 11; j++) for (let i = 0; i <= 11 - j; i++) { if (i < 1 + (10 - j) && i > 0) img.px(x0 + 2 + i, 10 + j, i === 1 ? IR[5] : IR[2 + (i > 6 ? 0 : 1)]); } for (let j = 0; j < 11; j++) img.px(x0 + 2, 10 + j, IR[4]); });
    fillR(img, 0, W, 9, [1], IR);
  }));
  // 14. a stone corbel course: ashlar fascia in 8 px courses over three-stepped corbels
  K.push(mk('stone_corbel_course', 'Ashlar fascia on stepped corbels', 26, ST[0], (img, n, W, T) => {
    slab(img, n, [7, 6, 5, 4, 2], ST); for (let y = 5; y < 13; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(ST, y === 5 ? 5 : y === 12 ? 2 : x % 16 === 15 ? 2 : (x % 16 === 14 ? 5 : 4)));
    T((x0, role, t) => { for (let k = 0; k < 3; k++) for (let j = 0; j < 4; j++) { const w = 12 - k * 2; rc(img, x0 + 8 - Math.ceil(w / 2), 13 + k * 4 + j, w, 1, (i) => (j === 0 ? ST[6] : i === 0 ? ST[3] : i === w - 1 ? ST[5] : ST[4])); } });
    fillR(img, 0, W, 25, [1], ST);
  }));
  // 15. a shelf of stone on brick arches: segmental arches of brick between piers, soot in the soffit
  K.push(mk('brick_arch_shelf', 'Stone slab on brick arches', 24, HL[0], (img, n, W, T) => {
    slab(img, n, [7, 6, 5, 4, 2], ST); for (let y = 5; y < 24; y++) for (let x = 0; x < W; x++) { const lx = x % 16, e = lx < 3 || lx > 12, brickRow = Math.floor((y - 5) / 3) % 2; img.px(x, y, idx(HL, e ? ((y - 5) % 3 === 2 ? 2 : (hash(Math.floor((x + brickRow * 4) / 8), y / 3 | 0, 3) < 0.3 ? 3 : 4)) : 0)); }
    T((x0) => { for (let y = 5; y < 24; y++) for (let x = 3; x < 13; x++) { const top = 7 + Math.round(2.2 - Math.sqrt(Math.max(0, 30 - (x + 0.5 - 8) ** 2)) * 0.45 * 2 + 4); if (y < top + 3 && y >= top) img.px(x0 + x, y, (y - top) % 2 ? HL[4] : HL[5]); if (y >= top + 3) img.px(x0 + x, y, y < top + 5 ? HL[0] : DK); } });
  }));
  // 16. a plinth: a moulded cap, a die with an open book carved in relief at the middle of the run
  K.push(mk('plinth_open_book', 'Plinth with an open book in relief', 30, ST[0], (img, n, W, T) => {
    slab(img, n, [7, 6, 5, 4, 2], ST); fillR(img, 0, W, 5, [6, 3, 4], ST);
    for (let y = 8; y < 26; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(ST, x % 16 === 0 ? 2 : x % 16 === 15 ? 5 : 4));
    T((x0, role) => { if (role === 'c' || role === 's') { for (let j = 0; j < 10; j++) for (let i = 0; i < 14; i++) { const m = Math.abs(i - 6.5); img.px(x0 + 1 + i, 11 + j + (m * 0.2 | 0), m < 0.8 ? ST[1] : j === 0 || i === 0 ? ST[7] : i === 13 || j === 9 ? ST[3] : (j % 3 === 2 && m > 2 ? ST[4] : ST[6])); } } else { rc(img, x0 + 3, 11, 10, 11, (i, j) => (j === 0 || i === 0 ? ST[2] : j === 10 || i === 9 ? ST[6] : ST[3])); } });
    fillR(img, 0, W, 26, [6, 4, 3, 1], ST);
  }));
  // 17. a shelf that has come down: the plank rests on a heap of fallen books, one upright snapped off at its end
  K.push(mk('collapsed_shelf', 'Shelf plank on a heap of fallen books', 26, WD[0], (img, n, W, T) => {
    oak(img, n); rc(img, 0, 5, W, 20, WD[0]);
    T((x0, role, t) => { const r = rng(t * 13 + n * 3 + 8); let y = 24; const h = 3 + (t % 3); for (let k = 0; k < 4 + (t % 2); k++) { const c = BOOKS[Math.floor(r() * BOOKS.length)], w = 11 + Math.floor(r() * 5), sh = Math.floor(r() * 4), th = 3 + Math.floor(r() * 3); for (let j = 0; j < th; j++) for (let i = 0; i < w; i++) { const pg = (i >= w - 2 && k % 2) || (i < 2 && k % 2 === 0); img.px(x0 + sh + i, y - j, j === 0 ? idx(c.R, c.b + 1) : j === th - 1 ? idx(c.R, c.b - 1) : pg ? WX[j === 1 ? 2 : 1] : idx(c.R, c.b)); } y -= th; } });
    fillR(img, 0, W, 23, [3, 2, 1], WD);
    T((x0, role) => { if (role === 'w' || role === 's') for (let y = 5; y < 15; y++) { img.px(x0, y, WD[3]); img.px(x0 + 1, y, WD[4]); } });
  }));
  // 18. a reading bench: a seat with a scalloped apron, end boards cut in an arch
  K.push(mk('reading_bench', 'Reading bench on end boards', 26, WD[0], (img, n, W, T) => {
    oak(img, n); fillR(img, 0, W, 5, [3, 3, 2, 1], WD);
    T((x0, role) => { for (let x = 1; x < 15; x++) { const d = Math.abs(x - 7.5), dy = Math.round(7 - d * d * 0.09); for (let y = 9; y < 9 + dy; y++) img.px(x0 + x, y, x < 8 ? WD[2] : WD[4]); }
      if (role !== 'm' && role !== 'c') { for (const sx of (role === 'w' ? [0] : role === 'e' ? [10] : [0, 10])) for (let y = 5; y < 26; y++) for (let x = 0; x < 6; x++) { const arch = y > 13 && y < 24 && x > 0 && x < 5 && (y > 16 || Math.abs(x - 2.5) < 2.4 - (16 - y) * 0.0); if (!(y > 15 && x > 0 && x < 5)) img.px(x0 + sx + x, y, x === 0 ? WD[2] : x === 5 ? WD[5] : WD[3]); } } });
  }));
  // 19. a sorting rack: small cells, each stuffed with folded letters, a few sealed with wax
  K.push(mk('pigeonhole_sorter', 'Letter pigeonholes', 28, WD[0], (img, n, W, T) => {
    oak(img, n); rc(img, 0, 5, W, 23, WD[2]);
    T((x0, role, t) => { const r = rng(t * 19 + n * 7); for (let row = 0; row < 3; row++) for (let c = 0; c < 4; c++) { const x = x0 + c * 4, y = 6 + row * 7; rc(img, x, y, 4, 7, (i, j) => (j === 0 || i === 0 ? WD[0] : WD[1])); if (r() < 0.8) { const h = 3 + Math.floor(r() * 3); rc(img, x + 1, y + 7 - h, 3, h, (i, j) => (j === 0 ? WX[2] : i === 2 ? WX[0] : WX[1])); if (r() < 0.3) img.px(x + 2, y + 7 - h + 1, LE[3]); } } });
    fillR(img, 0, W, 27, [1], WD);
  }));
  // 20. reams of paper: wrapped bundles stacked in bond, a string tied round each
  K.push(mk('paper_reams', 'Stacked wrapped reams of paper', 26, WD[0], (img, n, W, T) => {
    slab(img, n, [2, 1, 1, 0, 0], WX);
    for (let y = 5; y < 26; y++) for (let x = 0; x < W; x++) { const row = Math.floor((y - 5) / 7), lx = (x + (row % 2 ? 8 : 0)) % 16, ly = (y - 5) % 7; let c = ly === 0 ? WX[2] : ly === 6 ? WX[0] : lx === 15 ? WX[0] : lx === 0 ? WX[2] : WX[1]; if (lx === 7 || lx === 8) c = lx === 7 ? BZ[3] : BZ[2]; if ((lx === 7) && ly === 3) c = LE[3]; img.px(x, y, c); }
    for (let x = 0; x < W; x++) img.px(x, 25, WX[0]);
  }));
  return K;
}
const DK = HL[0];
