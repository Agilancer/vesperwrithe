// The Long Library's kinds of ledge (see ../plats.mjs): oak boards, brass and iron, and the books themselves.
// A hanging bookshelf, a moulded cornice with pendants, an iron lattice walk on chains, a plank across piles of books,
// a reading table, a bank of card drawers, a beam with the house's bell under it, great tomes laid flat, a chart on
// its brass rail, a board with a velvet valance. Row 0 is always the walking line: lit, whole, nothing over it.
import { Img, Shape, render, sphere, flatBook, spine, BOOKS, idx, E, box, cyl, slab, fin } from './_kit.mjs';

const Wd = E.wood, G = E.gold, Hh = E.hall, I = E.iron, WX = E.wax, Bz = E.bronze, Cp = E.carpet, OL = Wd[0];
const TOP = [5, 4, 3, 1], grain = (x, y) => (y === 2 && x % 16 > 4 && x % 16 < 8 ? -1 : y === 1 && x % 16 > 10 && x % 16 < 14 ? -1 : 0);
const bk = (k) => BOOKS[k % BOOKS.length];
const mids = (n, t) => n === 1 || (n >= 3 && n % 2 === 1 && t === (n - 1) / 2);   // the one-tile piece, or the centre tile of an odd run

export default function stacksPlats() {
  const kinds = [];
  // 1. a hanging bookshelf: the top board walked on, a row of books standing in the case under it
  kinds.push({ k: 'bookshelf', h: 20, run(n) { const W = n * 16, img = new Img(W, 20); slab(img, n, TOP, Wd, grain);
    for (let x = 1; x < W - 1; x++) { for (let y = 4; y < 16; y++) img.px(x, y, Wd[y === 4 ? 0 : 1]); img.px(x, 16, Wd[4]); img.px(x, 17, Wd[3]); img.px(x, 18, Wd[1]); }
    const ws = [3, 3, 2, 3, 3, 2], hs = [10, 9, 11, 8, 10, 9];
    for (let t = 0; t < n; t++) { let x = t * 16; for (let k = 0; k < 6; k++) { if (!(mids(n, t) && k === 3)) spine(img, x, 16, ws[k], hs[(k + (t >> 1)) % 6], bk(k * 2 + (t >> 1) * 3 + (mids(n, t) ? 1 : 0)), ws[k] > 2 ? 1 : 0); x += ws[k]; } }
    for (const e of [0, 1]) { const x = e ? W - 2 : 0; for (let y = 4; y < 20; y++) { img.px(x, y, Wd[e ? 4 : 2]); img.px(x + 1, y, Wd[e ? 5 : 3]); } img.px(e ? x : x + 1, 19, 0); }
    return fin(img, OL); } });
  // 2. a length of oak cornice: a gilt bead under the board, a turned pendant under each end
  kinds.push({ k: 'cornice', h: 17, run(n) { const W = n * 16, img = new Img(W, 17); slab(img, n, TOP, Wd, grain);
    for (let x = 2; x < W - 2; x++) { img.px(x, 4, Wd[3]); img.px(x, 5, Wd[4]); img.px(x, 6, Wd[3]); img.px(x, 7, x % 4 < 2 ? G[2] : Wd[1]); img.px(x, 8, x % 4 < 2 ? G[1] : Wd[1]); img.px(x, 9, Wd[2]); }
    for (const cx of n === 1 ? [8] : [5, W - 5]) { const sh = new Shape(W, 17); sh.rect(cx - 4, 4, 8, 6, 2); sh.turn(cx, [[10, 2], [11, 3.5], [13, 3], [14, 1.5], [15, 1.5], [16, 1]], 1); render(img, sh, { 1: cyl(Wd, 4, { hi: 0 }), 2: box(Wd, 4, { hi: 0 }) }); img.px(cx - 1, 6, G[2]); img.px(cx, 6, G[3]); img.px(cx - 1, 7, G[1]); img.px(cx, 7, G[2]); }
    return fin(img, OL); } });
  // 3. an iron lattice walk hung from the vault on chains, capped with brass at its ends
  kinds.push({ k: 'catwalk', h: 9, chain: true, run(n) { const W = n * 16, img = new Img(W, 9);
    for (let x = 0; x < W; x++) { const cap = x < 3 || x >= W - 3, R = cap ? Bz : I, top = cap ? 6 : 5; img.px(x, 0, R[top]); img.px(x, 1, R[top - 1]); img.px(x, 2, R[cap ? 3 : 2]); img.px(x, 7, R[cap ? 4 : 3]); img.px(x, 8, R[1]);
      for (let y = 3; y < 7; y++) { const j = y - 3, bar = cap || (((x - j) % 8) + 8) % 8 < 2 || (x + j) % 8 < 2; img.px(x, y, bar ? R[cap ? (x === W - 1 ? 5 : 4) : (x + j) % 8 < 2 ? 4 : 3] : I[0]); } }
    return fin(img, OL); } });
  // 4. a plank laid across two piles of books
  kinds.push({ k: 'bookpile', h: 23, run(n) { const W = n * 16, img = new Img(W, 23); slab(img, n, TOP, Wd, grain);
    const pile = (x0, s) => { let y = 23; [[1, 13, 4], [2, 12, 4], [0, 14, 4], [2, 11, 3], [1, 13, 4]].forEach(([dx, w, h], k) => { flatBook(img, x0 + dx, y, w, bk(k * 2 + s), h); y -= h; }); };
    if (n === 1) pile(1, 1); else { pile(1, 0); pile(W - 15, 3); }
    return fin(img, OL); } });
  // 5. a reading table: a thick top, a drawer with its brass pull in every bay of the apron, turned legs cut short
  kinds.push({ k: 'table', h: 22, run(n) { const W = n * 16, img = new Img(W, 22); slab(img, n, [5, 4, 3, 1], Wd, grain);
    for (let x = 2; x < W - 2; x++) { for (let y = 4; y < 12; y++) img.px(x, y, Wd[y === 4 ? 1 : y === 11 ? 1 : 3]); }
    for (let t = 0; t < n; t++) { const x0 = t * 16 + 2; for (let y = 6; y < 11; y++) for (let i = 0; i < 12; i++) img.px(x0 + i, y, Wd[y === 6 ? 4 : y === 10 || i === 0 ? 2 : i === 11 ? 4 : 3]); img.px(x0 + 5, 8, G[2]); img.px(x0 + 6, 8, G[3]); img.px(x0 + 5, 9, G[1]); img.px(x0 + 6, 9, G[2]); }
    for (const cx of n === 1 ? [8] : [6, W - 6]) { const sh = new Shape(W, 22); sh.rect(cx - 3, 4, 6, 8, 2); sh.turn(cx, [[12, 2.5], [13, 2.5], [14, 1.5], [15, 2.5], [18, 2], [20, 1.5], [22, 1]], 1); render(img, sh, { 1: cyl(Wd, 4, { hi: 0 }), 2: box(Wd, 4, { hi: 0 }) }); }
    return fin(img, OL); } });
  // 6. a bank of card drawers, two rows: a label and a pull on each
  kinds.push({ k: 'drawers', h: 17, run(n) { const W = n * 16, img = new Img(W, 17); slab(img, n, TOP, Wd, grain);
    for (let x = 0; x < W; x++) for (let y = 4; y < 15; y++) { const cx = x % 8, cy = (y - 5) % 5, fr = y === 4 || y === 14 || cx === 0 || cx === 7;
      img.px(x, y, fr ? Wd[cx === 7 && y > 4 && y < 14 ? 2 : 1] : cy === 0 ? Wd[4] : cy === 4 ? Wd[2] : (cx === 3 || cx === 4) && cy === 1 ? WX[cx === 4 ? 2 : 1] : (cx === 3 || cx === 4) && cy === 3 ? G[cx === 4 ? 3 : 2] : Wd[3]); }
    for (let y = 4; y < 15; y++) { img.px(0, y, Wd[2]); img.px(W - 1, y, Wd[5]); }
    for (let x = 1; x < W - 1; x++) { img.px(x, 15, Wd[3]); img.px(x, 16, Wd[1]); }
    return fin(img, OL); } });
  // 7. an oak beam strapped with iron, on a brace at each end; the house's bell hung under its middle
  kinds.push({ k: 'bellbeam', h: 24, run(n) { const W = n * 16, img = new Img(W, 24);
    slab(img, n, [5, 4, 3, 3, 2, 1], Wd, (x, y) => (y === 3 && x % 16 > 2 && x % 16 < 7 ? -1 : y === 2 && x % 16 > 9 && x % 16 < 13 ? 1 : 0));
    if (n > 1) for (const e of [0, 1]) { const X = (i) => (e ? W - 1 - i : i), sh = new Shape(W, 24); for (let i = 0; i < 11; i++) for (let y = 6; y < 17 - i; y++) sh.set(X(i), y, 1); render(img, sh, { 1: box(Wd, 3, { hi: 0 }) });
      for (let k = 0; k < 9; k++) { img.px(X(k + 1), 15 - k, Wd[e ? 5 : 2]); } for (let y = 1; y < 6; y++) { img.px(X(4), y, I[3]); img.px(X(5), y, I[e ? 5 : 4]); } img.px(X(4), 6, I[2]); img.px(X(5), 6, I[2]); }
    for (let t = 0; t < n; t++) if (mids(n, t)) { const cx = t * 16 + 8, sh = new Shape(W, 24); sh.rect(cx - 1, 6, 2, 3, 1); sh.turn(cx, [[9, 1.5], [10, 2.6], [14, 3.4], [17, 4.4], [19, 6], [20, 6]], 2); render(img, sh, { 1: box(I, 3), 2: cyl(Bz, 4, { hi: 0, lo: 0 }) });
      for (let x = cx - 5; x < cx + 5; x++) if (sh.get(x, 18) === 2) img.px(x, 18, Bz[2]); sphere(img, cx, 21.5, 1.5, Bz, 3); }
    return fin(img, OL); } });
  // 8. great tomes laid flat in a row, their spines to us (raised bands, gilt), here and there one turned to show its fore-edge (the leaves between the boards)
  kinds.push({ k: 'tomes', h: 12, run(n) { const W = n * 16, img = new Img(W, 12), sets = [[Cp, 1], [E.sky, 5], [Bz, 3], [E.grass, 3], [Hh, 3]];
    for (let t = 0; t < n; t++) { const [R, b] = sets[n === 1 ? 2 : t % 5], x0 = t * 16, fore = t === 1 && n > 2, hh = fore ? 10 : 12;
      for (let y = 0; y < hh; y++) for (let i = 0; i < 16; i++) { const band = (i === 3 || i === 4 || i === 11 || i === 12) && y > 1 && y < hh - 2, board = y < 2 || y >= hh - 2; let c;
        if (board) c = idx(R, b + (y === 0 ? 2 : y === 1 ? 1 : y === hh - 1 ? -2 : -1));
        else if (fore) c = i === 0 || i === 15 ? 0 : i === 1 ? Hh[4] : (y - 2) % 3 === 2 ? Hh[5] : i === 14 ? WX[1] : Hh[6];
        else c = band ? G[i === 4 || i === 12 ? 2 : 1] : i === 15 ? idx(R, b - 2) : i === 0 ? idx(R, b - 1) : idx(R, b);
        if (c) img.px(x0 + i, y, c); }
      if (!fore) for (const [i, y] of [[0, hh - 1], [15, hh - 1]]) img.px(x0 + i, y, 0);
      if (mids(n, t)) for (const [i, y, c] of [[7, 4, G[2]], [8, 4, G[3]], [7, 5, G[2]], [8, 5, G[2]], [6, 6, G[1]], [7, 6, G[2]], [8, 6, G[2]], [9, 6, G[2]]]) img.px(x0 + i, y, c); }
    return fin(img, OL); } });
  // 9. a chart let down from a brass rail: the coasts inked on its parchment, a roller of oak at its foot
  kinds.push({ k: 'chart', h: 23, run(n) { const W = n * 16, img = new Img(W, 23); slab(img, n, [6, 5, 3, 1], Bz);
    const a = n === 1 ? 2 : 5, b = n === 1 ? 14 : W - 5;
    for (let x = a; x < b; x++) { for (let y = 4; y < 19; y++) img.px(x, y, y === 4 ? Hh[4] : x === a ? Hh[5] : x === b - 1 ? Hh[7] : Hh[6]); img.px(x, 19, Wd[5]); img.px(x, 20, Wd[4]); img.px(x, 21, Wd[2]); }
    for (let x = a + 1; x < b - 1; x++) { if (x % 16 === 8) for (let y = 6; y < 18; y++) img.px(x, y, Hh[5]); img.px(x, 10, Hh[5]); img.px(x, 16, Hh[5]); }                                  // its ruled lines
    for (let t = 0; t < n; t++) { const x0 = t * 16, v = (t >> 1) % 2;
      if (mids(n, t) && n > 1) { for (const [i, y] of [[7, 8], [8, 8], [7, 9], [8, 9], [7, 12], [8, 12], [7, 13], [8, 13], [5, 10], [5, 11], [4, 10], [4, 11], [10, 10], [10, 11], [11, 10], [11, 11]]) img.px(x0 + i, y, Cp[2]); img.px(x0 + 7, 10, Hh[4]); img.px(x0 + 8, 10, Hh[4]); img.px(x0 + 7, 11, Hh[4]); img.px(x0 + 8, 11, Hh[4]); continue; }   // the compass on it
      for (const [i, y, w] of v ? [[2, 6, 4], [1, 7, 6], [2, 8, 5], [10, 12, 4], [9, 13, 6], [10, 14, 5]] : [[10, 6, 4], [9, 7, 6], [10, 8, 5], [2, 12, 4], [1, 13, 6], [2, 14, 5]]) for (let k = 0; k < w; k++) if (x0 + i + k >= a + 1 && x0 + i + k < b - 1) img.px(x0 + i + k, y, k === 0 || k === w - 1 ? Hh[3] : Hh[4]); }
    for (const e of n === 1 ? [] : [0, 1]) { const x0 = e ? W - 4 : 0, sh = new Shape(W, 23); sh.rect(x0, 1, 4, 5, 1); render(img, sh, { 1: box(Bz, 4, { hi: 1 }) }); for (let i = 0; i < 4; i++) img.px(x0 + i, 0, Bz[6]); const k = e ? b : a - 2; for (let y = 19; y < 22; y++) { img.px(k, y, Wd[y === 19 ? 4 : 2]); img.px(k + 1, y, Wd[y === 19 ? 5 : 3]); } }
    return fin(img, OL); } });
  // 10. a board with a valance of wine velvet under it, caught up in falls; a gold fringe, a tassel at each end
  kinds.push({ k: 'valance', h: 20, run(n) { const W = n * 16, img = new Img(W, 20); slab(img, n, TOP, Wd, grain);
    for (let x = 1; x < W - 1; x++) { const u = (x % 16 + 0.5) / 16, bot = Math.round(8 + Math.sin(u * Math.PI) * 7);
      for (let y = 4; y <= bot; y++) { const v = (y - 4) / (bot - 3); img.px(x, y, y === bot ? G[2] : y === 4 ? Cp[0] : Cp[v < 0.3 ? 1 : v < 0.55 ? 2 : v < 0.8 ? 1 : 0]); } if (x % 4 < 2) img.px(x, bot + 1, G[1]); }
    for (const e of [0, 1]) { const x = e ? W - 3 : 1; for (let y = 4; y < 19; y++) { img.px(x, y, y < 14 ? Cp[1] : G[y === 14 ? 3 : 2]); img.px(x + 1, y, y < 14 ? Cp[2] : G[y === 14 ? 3 : y > 16 ? 1 : 2]); } }
    return fin(img, OL); } });
  return kinds;
}
