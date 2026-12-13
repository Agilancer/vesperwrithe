// The Chapel's ledges, part B: ten in oak and timber (stalls, pews, the rood beam, the organ gallery, the belfry).
import { mk, slab, fillR, fn, bx, idx, hash, MB, ST, BZ, IR, WD, GD, CP, GL, GRd, BK, TOPW, rnd, bellS, rc } from './_plats_kit.mjs';
const OL = WD[0], mark = (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1 : y === 2 && x % 16 === 7 ? -1 : 0);
const grain = (x, y, s = 3) => (hash(x >> 2, y, s) < 0.16 ? -1 : 0);

export function partB() {
  const kinds = [];
  // 11. a choir stall front: moulded top rail, ogee-headed blind panels with a trefoil in each, a kick plate
  kinds.push(mk('choir_stall_ogee', 'Choir stall front with ogee panels', 32, OL, (img, n, W, T) => {
    slab(img, n, TOPW, WD, mark); fillR(img, 0, W, 6, [5, 3, 2], WD);
    fn(img, 0, 9, W, 28, (x, y, i, j) => { const lx = x % 16, u = lx - 7.5; if (lx < 2 || lx > 13) return idx(WD, lx === 0 ? 5 : lx === 15 ? 2 : 4);
      const open = Math.abs(u) < 4.6 && (y >= 16 || Math.abs(u) < 4.6 - (16 - y) * 0.45); if (!open) return idx(WD, 4 + grain(x, y));
      const tr = [[0, 15], [-1.8, 18], [1.8, 18]].some(([a, b]) => Math.hypot(u - a, y - b) < 1.7); return idx(WD, tr ? 4 : u < -1.5 ? 1 : 2 - (y > 24 ? 0 : 0)); });
    fillR(img, 0, W, 28, [5, 3, 2, 1], WD);
  }));

  // 12. a pew: a seat board over a front panel pierced with quatrefoils, bracketed under the seat
  kinds.push(mk('pew_quatrefoil', 'Pew with pierced quatrefoils', 28, OL, (img, n, W, T) => {
    slab(img, n, [5, 5, 4, 3, 2], WD, mark); fillR(img, 0, W, 5, [3, 1], WD);
    fn(img, 0, 7, W, 25, (x, y, i, j) => { const lx = x % 16, u = lx - 7.5, v = y - 15; if (lx === 0 || lx === 15) return idx(WD, lx ? 2 : 5);
      const q = [[0, -2.6], [0, 2.6], [-2.6, 0], [2.6, 0]].some(([a, b]) => Math.hypot(u - a, v - b) < 2.5) || Math.hypot(u, v) < 2; if (q && Math.abs(u) < 5.6 && Math.abs(v) < 5.6) return idx(DPx, 0); return idx(WD, 3 + grain(x, y, 5) + (j === 0 ? 1 : 0)); });
    fillR(img, 0, W, 25, [4, 2, 1], WD);
  }));

  // 13. the rood beam: an oak beam carved with a running vine, set on two stout posts with curved braces
  kinds.push(mk('rood_beam_vine', 'Rood beam with carved vine', 30, OL, (img, n, W, T) => {
    slab(img, n, TOPW, WD, mark); fillR(img, 0, W, 6, [3, 2], WD);
    fn(img, 0, 8, W, 17, (x, y, i, j) => { const w = 12 + Math.sin(x * 0.42) * 2.6; if (Math.abs(y - w + 4) < 0.8) return idx(WD, 5); if ((x + 3) % 9 < 3 && Math.abs(y - (12 + Math.sin(x * 0.42) * 2.6) - (((x + 3) % 18 < 9) ? -3 : 3)) < 1.6) return idx(WD, 5 + (x % 2)); return idx(WD, 2 + (j === 0 ? 1 : 0)); });
    fillR(img, 0, W, 17, [3, 2, 1], WD);
    const post = (x0) => { for (let y = 20; y < 30; y++) for (let x = x0; x < x0 + 5; x++) img.px(x, y, idx(WD, 3 + (x === x0 + 4 ? 1 : x === x0 ? -1 : 0))); for (let k = 0; k < 7; k++) for (const s of [0, 1]) { img.px(x0 + 5 + k, 18 + Math.floor(k * 1.3) - 0, idx(WD, 4 - (s ? 1 : 0) + (k < 3 ? 0 : 0))); img.px(x0 - 1 - k, 18 + Math.floor(k * 1.3), idx(WD, 3)); } };
    post(2); post(W - 7);
  }));

  // 14. the organ gallery's front: a top rail over a case of flat tin pipes, mouths cut, rounded tops, standing on a plinth rail
  kinds.push(mk('organ_gallery_pipes', 'Organ gallery with flat pipework', 36, OL, (img, n, W, T) => {
    slab(img, n, TOPW, WD, mark); fillR(img, 0, W, 6, [5, 3, 2], WD);
    fn(img, 0, 9, W, 31, (x, y, i, j) => idx(WD, 1));
    for (let x = 0; x < W; x += 4) { const tall = 9 + ((Math.floor(x / 4) * 5 + Math.floor(x / 16)) % 4) * 3, top = 31 - tall - 4; for (let y = Math.max(9, top); y < 31; y++) { const cap = y < top + 2; for (let k = 0; k < 3; k++) { const c = k === 0 ? 4 : k === 1 ? 6 : 3; if (cap && (k === 0)) continue; img.px(x + k, y, idx(MB, c - (y > 27 ? 1 : 0))); } }
      const my = Math.max(top + 5, 17); if (my < 28) { img.px(x + 1, my, MB[1]); img.px(x + 1, my + 1, MB[2]); } }
    fillR(img, 0, W, 31, [5, 4, 2, 1], WD);
  }));

  // 15. a bell-frame: a heavy beam on two posts braced to the wall, a headstock, and a bell hung from it with its clapper
  kinds.push(mk('bell_frame_beam', 'Bell frame with a hung bell', 42, OL, (img, n, W, T) => {
    slab(img, n, TOPW, WD, mark); fillR(img, 0, W, 6, [3, 2], WD);
    fn(img, 0, 8, W, 10, (x, y, i, j) => idx(IR, j ? 2 : 3));
    const mid = Math.floor(W / 2); for (let x = 2; x < W - 2; x += 16) { rc(img, x, 6, 2, 4, idx(IR, 3)); }
    for (let y = 10; y < 14; y++) for (let x = mid - 7; x < mid + 7; x++) img.px(x, y, idx(WD, 3 + (y === 10 ? 1 : 0)));
    bellS(img, mid, 14, BZ, 3); for (let k = 0; k < 2; k++) { img.px(mid - 1 + k, 24, BZ[2]); } rc(img, mid - 1, 25, 2, 3, idx(IR, 3));
    for (const x0 of [0, W - 4]) for (let y = 10; y < 42; y++) for (let k = 0; k < 4; k++) img.px(x0 + k, y, idx(WD, 3 + (k === 3 ? 1 : k === 0 ? -1 : 0)));
  }));

  // 16. a belfry landing: floorboards over two joists, posts at the ends, a diagonal brace each side
  kinds.push(mk('belfry_landing', 'Belfry landing on joists and posts', 32, OL, (img, n, W, T) => {
    slab(img, n, [5, 4, 4, 3, 3, 2], WD, (x, y) => (x % 8 === 7 && y > 0 && y < 5 ? -1 : 0));
    fn(img, 0, 6, W, 12, (x, y, i, j) => idx(WD, 3 + (j === 0 ? 1 : j > 4 ? -1 : 0) + (x % 16 === 15 ? -1 : 0)));
    for (let x = 6; x < W - 6; x += 16) { rc(img, x + 5, 7, 2, 2, IR[3]); }
    for (const x0 of [0, W - 5]) for (let y = 12; y < 32; y++) for (let k = 0; k < 5; k++) img.px(x0 + k, y, idx(WD, 3 + (k === 4 ? 1 : k === 0 ? -1 : 0)));
    for (let k = 0; k < 14; k++) for (const [x, dx] of [[5, 1], [W - 6, -1]]) { const px = x + dx * k, py = 12 + Math.floor(k * 1.0); for (let t = 0; t < 3; t++) img.px(px, py + t, idx(WD, 3 + (t === 0 ? 1 : t === 2 ? -1 : 0))); }
    for (let x = 8; x < W - 8; x += 8) img.px(x, 12, WD[1]);
  }));

  // 17. the top of a confessional: a dentilled cornice, a central door with a lattice window, a side panel each way
  kinds.push(mk('confessional_cornice', 'Confessional box and cornice', 34, OL, (img, n, W, T) => {
    slab(img, n, TOPW, WD, mark); fillR(img, 0, W, 6, [5, 3], WD);
    fn(img, 0, 8, W, 12, (x, y, i, j) => (x % 4 < 2 ? idx(WD, j === 0 ? 5 : 3) : idx(WD, 1)));
    fn(img, 0, 12, W, 33, (x, y, i, j) => { const lx = x % 24, door = lx >= 4 && lx < 20 && (Math.floor(x / 24) % 2 === 0 || n < 3);
      if (lx === 0 || lx === 23) return idx(WD, lx ? 5 : 2); if (!door) return idx(WD, 3 + grain(x, y, 7) + (j === 0 ? 1 : 0));
      const edge = lx === 4 || lx === 19 || j === 0; if (edge) return idx(WD, lx === 4 ? 5 : 2); if (j > 2 && j < 11 && lx > 6 && lx < 17) { const lat = (lx + j) % 3 === 0 || (lx - j + 30) % 3 === 0; return lat ? idx(WD, 4) : idx(IR, 0); } return idx(WD, 2 + (j > 14 ? 0 : 0)); });
    fillR(img, 0, W, 32, [3], WD);
  }));

  // 18. vestment chests: iron-strapped oak chests, a strap and a hasp, bracket feet
  kinds.push(mk('vestment_chests', 'Iron-strapped vestment chests', 26, OL, (img, n, W, T) => {
    slab(img, n, [5, 4, 4, 3, 3], WD, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    fn(img, 0, 5, W, 23, (x, y, i, j) => { const lx = x % 16; if (lx === 0 || lx === 15) return idx(WD, lx ? 3 : 1); if (lx === 4 || lx === 5 || lx === 10 || lx === 11) return idx(IR, lx % 6 === 4 ? 4 : 2); return idx(WD, 3 + grain(x, y, 2) + (j === 0 ? 1 : j > 15 ? -1 : 0)); });
    T((x0) => { rc(img, x0 + 6, 12, 4, 5, IR[3]); img.px(x0 + 7, 14, IR[0]); img.px(x0 + 8, 14, IR[0]); rc(img, x0 + 6, 12, 4, 1, IR[4]); });
    for (let x = 0; x < W; x += 16) { rc(img, x + 1, 23, 3, 3, idx(WD, 2)); rc(img, x + 12, 23, 3, 3, idx(WD, 2)); }
  }));

  // 19. a shelf of the choir's books: a plank over a row of leather-bound volumes standing and leaning, a bookend
  kinds.push(mk('choir_book_shelf', 'Shelf of leather choir books', 28, OL, (img, n, W, T) => {
    slab(img, n, TOPW, WD, mark); fillR(img, 0, W, 6, [3, 2], WD);
    fn(img, 0, 8, W, 26, (x, y) => idx(WD, 0));
    let x = 1; let k = 0; while (x < W - 2) { const w = 3 + Math.floor(hash(x, 1, 6) * 3), h = 13 + Math.floor(hash(x, 2, 6) * 5), c = [[CP, 1], [WD, 3], [GL, 1], [BK, 3], [CP, 2], [WD, 2]][k % 6];
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, 25 - j, idx(c[0], c[1] + (i === w - 1 ? 1 : i === 0 ? -1 : 0) + (j === h - 1 ? 1 : 0))); if (h > 14) { img.px(x + 1, 25 - h + 4, GD[3]); img.px(x + 1, 25 - h + 10, GD[3]); } x += w; k++; }
    fillR(img, 0, W, 26, [4, 2], WD);
  }));

  // 20. a kneeling bench with a plain hassock under the rail: an oak rail on posts, a dark blue cushion, brass-pinned
  kinds.push(mk('hassock_bench', 'Kneeling bench with a blue hassock', 24, OL, (img, n, W, T) => {
    slab(img, n, TOPW, WD, mark); fillR(img, 0, W, 6, [3, 2], WD);
    T((x0) => { for (let y = 8; y < 21; y++) for (let x = x0 + 2; x < x0 + 14; x++) { const e = y < 10 ? 1 : y > 18 ? -1 : 0, f = x > x0 + 11 ? 1 : x < x0 + 4 ? -1 : 0; img.px(x, y, idx(GL, 2 + e + f)); }
      for (const dx of [2, 13]) { img.px(x0 + dx, 14, BZ[4]); img.px(x0 + dx + (dx > 8 ? -1 : 1), 14, BZ[2]); } for (let x = x0 + 3; x < x0 + 13; x++) img.px(x, 14, idx(GL, 4)); });
    for (const x of [0, W - 3]) for (let y = 8; y < 24; y++) for (let k = 0; k < 3; k++) img.px(x + k, y, idx(WD, 3 + (k === 2 ? 1 : k === 0 ? -1 : 0)));
    fillR(img, 0, W, 21, [3, 2, 1], WD);
  }));
  return kinds;
}
const DPx = [0];
