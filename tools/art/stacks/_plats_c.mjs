// The Long Library's ledges, part C (10 standing: workshop, cabinet and measure).
import { mk, oak, slab, fillR, rc, idx, hash, E, WD, BZ, WX, IR, HL, ST, LE, GR, GL, DP, TW, bk, tileBooks, brassStud, pull, plate, rng, BOOKS } from './_plats_kit.mjs';
const disc = (img, cx, cy, r, f) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i + 0.5, j + 0.5); if (d <= r + 0.3) img.px(cx + i, cy + j, f(i, j, d)); } };
export function partC() {
  const K = [];
  // 21. a screw press for books: top beam, two iron screws with cross-handles, a stack of pages under the platen, a bed beneath
  K.push(mk('book_press', 'Book press: beam, screws and bed', 30, WD[0], (img, n, W, T) => {
    oak(img, n); fillR(img, 0, W, 5, [3, 2, 1], WD); fillR(img, 0, W, 8, [2, 4, 3, 3, 2, 1], WD);   // beam, then the platen
    rc(img, 0, 14, W, 9, WD[0]);
    T((x0, role, t) => { const r = rng(t * 5 + n); let y = 22; for (let k = 0; k < 3; k++) { const c = BOOKS[Math.floor(r() * BOOKS.length)], h = 3; for (let j = 0; j < h; j++) rc(img, x0 + 1, y - j, 14, 1, j === 0 ? idx(c.R, c.b + 1) : j === 2 ? idx(c.R, c.b - 1) : WX[1]); y -= h; }
      if (role !== 'm' && role !== 'c' && role !== 'a') for (const sx of (role === 'w' ? [4] : role === 'e' ? [10] : [4, 10])) { for (let y2 = 5; y2 < 24; y2++) { img.px(x0 + sx, y2, y2 % 2 ? IR[4] : IR[3]); img.px(x0 + sx + 1, y2, IR[2]); } rc(img, x0 + sx - 2, 7, 6, 1, IR[5]); } });
    fillR(img, 0, W, 23, [4, 3, 2, 1, 1, 1], WD);
  }));
  // 22. scrolled corbels: a block with a volute at each shoulder, a bronze book-end boss on the face, a leaf dropping from the foot
  K.push(mk('carved_corbels', 'Volute corbels with book-end bosses', 26, WD[0], (img, n, W, T) => {
    oak(img, n); fillR(img, 0, W, 5, [4, 3, 3, 2, 1], WD);
    T((x0) => { for (let j = 0; j < 12; j++) { const hw = 6 - Math.floor(j / 4); rc(img, x0 + 8 - hw, 10 + j, hw * 2, 1, (i) => (i === 0 ? WD[2] : i >= hw * 2 - 1 ? WD[5] : WD[4 - (j > 8 ? 1 : 0)])); }
      for (const sx of [3, 12]) { disc(img, x0 + sx, 14, 3, (i, j, d) => (d > 2.2 ? WD[2] : d < 1 ? WD[0] : WD[i > 0 ? 5 : 3])); }
      disc(img, x0 + 8, 14, 2, (i, j, d) => BZ[d > 1.5 ? 2 : i > 0 && j < 0 ? 5 : 4]);
      for (let j = 0; j < 5; j++) { img.px(x0 + 8, 22 + j - 0, WD[3]); } for (const [dx, dy] of [[-2, 23], [-1, 24], [1, 24], [2, 23], [-1, 22], [1, 22]]) img.px(x0 + 8 + dx, dy, WD[dx < 0 ? 3 : 5]); });
  }));
  // 23. a row of lecterns: under the slab, each tile has a sloped reading board on a side cheek, a book lying open on it, a brass bar to hold the page
  K.push(mk('lectern_row', 'Sloped reading boards on cheeks', 28, WD[0], (img, n, W, T) => {
    oak(img, n); rc(img, 0, 5, W, 20, WD[0]);
    T((x0, role, t) => { for (let i = 1; i < 15; i++) { const top = 8 + Math.round((i - 1) * 0.8); for (let y = top; y < 25; y++) img.px(x0 + i, y, y < top + 3 ? WD[y === top ? 5 : 4] : y > 23 ? WD[1] : WD[2 + (i > 11 ? 0 : 0)]); }
      for (let i = 3; i < 13; i++) { const top = 8 + Math.round((i - 1) * 0.8); rc(img, x0 + i, top - 0, 1, 2, i % 5 === 3 ? IR[2] : WX[1 + (i < 8 ? 0 : 0)]); }
      for (let i = 2; i < 14; i++) { const top = 8 + Math.round((i - 1) * 0.8); img.px(x0 + i, top + 3, WD[1]); } rc(img, x0 + 12, 14, 3, 1, BZ[4]); });
    fillR(img, 0, W, 25, [3, 1, 0], WD);
  }));
  // 24. a specimen cabinet: glazed doors in oak, two shelves with stoppered jars, shells and a pale fossil
  K.push(mk('specimen_cabinet', 'Glazed specimen cabinet', 32, WD[0], (img, n, W, T) => {
    oak(img, n); rc(img, 0, 5, W, 24, WD[2]);
    T((x0, role, t) => { rc(img, x0 + 1, 6, 14, 21, (i, j) => (j === 0 || i === 0 ? GL[1] : GL[2 + ((i + j) % 9 < 2 ? 1 : 0)])); const r = rng(t * 3 + n);
      for (const sy of [15, 25]) { rc(img, x0 + 1, sy, 14, 2, WD[4]); for (let k = 0; k < 3; k++) { const x = x0 + 2 + k * 4 + (r() < 0.5 ? 0 : 1), h = 4 + Math.floor(r() * 4); if (r() < 0.65) { rc(img, x, sy - h, 3, h, (i, j) => (j === 0 ? BZ[4] : i === 0 ? E.verdigris[1] : E.verdigris[2])); } else disc(img, x + 1, sy - 3, 2, (i, j, d) => WX[d > 1.6 ? 0 : 1]); } }
      for (let y = 6; y < 27; y++) { img.px(x0 + 8, y, WD[3]); } });
    fillR(img, 0, W, 29, [3, 1, 0], WD);
  }));
  // 25. a globe rack: globes in wooden cradles, a brass meridian ring round each, land and sea in muted colour
  K.push(mk('globe_rack', 'Terrestrial globes in cradles', 30, WD[0], (img, n, W, T) => {
    oak(img, n); rc(img, 0, 5, W, 21, WD[0]);
    T((x0, role, t) => { const r = rng(t * 11 + n * 3); const cx = x0 + 8, cy = 14, sea = r() < 0.5 ? [E.stone, 3] : [E.deep, 4];
      for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) { const d = Math.hypot(i + 0.5, j + 0.5); if (d > 8) continue; const land = hash(Math.floor((i + 8) / 3), Math.floor((j + 8) / 3), t + n) < 0.38, lt = (i * 0.5 - j * 0.6) / 8; img.px(cx + i, cy + j, land ? idx(E.earth, 4 + (lt > 0.3 ? 1 : lt < -0.4 ? -1 : 0)) : idx(sea[0], sea[1] + (lt > 0.35 ? 1 : lt < -0.4 ? -1 : 0))); if (d > 7) img.px(cx + i, cy + j, i > 0 ? BZ[4] : BZ[2]); }
      for (let y = 5; y < 22; y++) { img.px(cx - 1, y, y > 5 && y < 6 ? BZ[0] : BZ[3]); } for (let y = 22; y < 26; y++) rc(img, cx - 4 + (y - 22) * -1, y, 8 + (y - 22) * 2, 1, (i) => (i < 2 ? WD[2] : i > 6 ? WD[5] : WD[4])); });
    fillR(img, 0, W, 26, [3, 2, 1, 0], WD);
  }));
  // 26. a leaded window under the sill: diamond lights set in lead, a pale pane or two cracked, an iron saddle bar across
  K.push(mk('lead_light_sill', 'Stone sill over a leaded window', 28, ST[0], (img, n, W, T) => {
    slab(img, n, [7, 6, 5, 4, 2], ST); fillR(img, 0, W, 5, [6, 3], ST);
    for (let y = 7; y < 26; y++) for (let x = 0; x < W; x++) { const a = (x + y) % 8, b = (x - y + 64) % 8, lead = a === 0 || b === 0; img.px(x, y, lead ? IR[1] : idx(GL, (hash(Math.floor((x + y) / 8), Math.floor((x - y + 64) / 8), 5) < 0.3 ? 1 : 0) + ((a < 3 && b > 4) ? 1 : 0))); }
    for (let x = 0; x < W; x++) { img.px(x, 15, IR[4]); img.px(x, 16, IR[2]); } fillR(img, 0, W, 26, [5, 3], ST);
    for (let x = 0; x < W; x += 16) for (let y = 7; y < 26; y++) { img.px(x, y, ST[2]); img.px(x + 1, y, ST[5]); }
  }));
  // 27. a bookbinder's bench: a stout top, a tool drawer in every tile, a standing press (screw and jaws) at the middle of the run
  K.push(mk('bindery_bench', 'Bookbinder\'s bench with a nipping press', 28, WD[0], (img, n, W, T) => {
    oak(img, n, { rows: [5, 4, 4, 4, 3, 1] }); fillR(img, 0, W, 6, [3, 3, 3, 3, 3, 2, 1], WD);
    T((x0, role) => { rc(img, x0 + 2, 7, 12, 6, (i, j) => (j === 0 ? WD[2] : i === 0 ? WD[2] : j === 5 ? WD[5] : i === 11 ? WD[5] : WD[4])); pull(img, x0 + 8, 9);
      if (role === 'c' || role === 's') { rc(img, x0 + 3, 14, 10, 3, IR[3]); rc(img, x0 + 7, 17, 2, 8, (i) => IR[i ? 2 : 4]); rc(img, x0 + 4, 25, 8, 2, IR[3]); }
      if (role === 'w' || role === 's') rc(img, x0 + 1, 14, 3, 14, (i) => WD[3 + i - 1]); if (role === 'e' || role === 's') rc(img, x0 + 12, 14, 3, 14, (i) => WD[3 + i - 1]); });
  }));
  // 28. a pegged rail: a stout board studded with turned pegs (heads seen end-on, brass-capped), a strap and a satchel hanging from two
  K.push(mk('pegged_rail', 'Peg rail with hanging straps', 28, WD[0], (img, n, W, T) => {
    oak(img, n); fillR(img, 0, W, 5, [3, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1], WD);
    T((x0, role, t) => { for (const px of [4, 12]) disc(img, x0 + px, 9, 2, (i, j, d) => (d > 1.6 ? WD[1] : i > 0 && j < 0 ? BZ[5] : BZ[3])); if (t % 2 === 0) { for (let y = 11; y < 19; y++) { img.px(x0 + 4, y, LE[3]); img.px(x0 + 5, y, LE[1]); } rc(img, x0 + 1, 19, 8, 7, (i, j) => (j === 0 ? LE[4] : i === 0 ? LE[2] : i === 7 ? LE[3] : LE[2])); rc(img, x0 + 3, 21, 4, 1, BZ[4]); } else { for (let y = 11; y < 16; y++) { img.px(x0 + 12, y, WX[1]); img.px(x0 + 13, y, WX[0]); } } });
    fillR(img, 0, W, 17, [2, 1], WD);
  }));
  // 29. a table edged in leather: a green leather band under the walking row, a carved apron, a cabriole foot at each end
  K.push(mk('leather_top_table', 'Leather-edged library table', 30, WD[0], (img, n, W, T) => {
    slab(img, n, [3, 3, 2, 3, 4, 3, 2, 1], GR); for (let x = 0; x < W; x++) { img.px(x, 3, BZ[3]); } fillR(img, 0, W, 8, [5, 4, 3, 3, 2, 2, 1], WD);
    T((x0, role) => { for (let k = 0; k < 4; k++) { disc(img, x0 + 3 + k * 4 - 1, 13, 1, () => WD[3]); } for (let x = 1; x < 15; x += 4) img.px(x0 + x, 14, WD[1]);
      const leg = (lx) => { for (let y = 15; y < 30; y++) { const w = y < 22 ? 3 : y < 26 ? 2 : 3; rc(img, lx - (y > 24 ? (y - 24) : 0), y, w + (y > 24 ? y - 24 : 0), 1, (i) => (i === 0 ? WD[2] : WD[4])); } };
      if (role === 'w' || role === 's') leg(x0 + 2); if (role === 'e' || role === 's') leg(x0 + 11); });
  }));
  // 30. a measure slab: stone with a brass yard rule let into its face, divided in inches, a foot and a fathom mark
  K.push(mk('measure_slab', 'Stone slab with a brass rule let in', 20, ST[0], (img, n, W, T) => {
    slab(img, n, [7, 6, 5, 4, 2], ST); for (let y = 5; y < 19; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(ST, y === 5 ? 5 : y === 18 ? 2 : x % 16 === 15 ? 3 : (x % 16 === 14 ? 5 : 4)));
    for (let x = 0; x < W; x++) { const tick = x % 4 === 0, foot = x % 16 === 0; img.px(x, 9, BZ[4]); img.px(x, 10, BZ[3]); img.px(x, 11, BZ[3]); img.px(x, 12, BZ[2]); if (tick) img.px(x, 8, foot ? BZ[1] : BZ[1]); if (tick) img.px(x, 13, BZ[1]); if (foot) { img.px(x, 14, BZ[1]); img.px(x, 15, BZ[1]); } }
    fillR(img, 0, W, 19, [1], ST);
  }));
  return K;
}
