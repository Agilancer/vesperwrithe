// The Gallery of Mirrors ledges, part b (roster in _plats_a.mjs): six more held at the wall.
import { mkL, rows, walk, endShade, plate, taper, head, blot, m, hash, rng, DP, MIR, BLU, CLD, SV, TN, LQ, CRP, STN, MB, WD, IRN, BARK } from './_plats_kit.mjs';

const cxOf = (q) => q.x0 + (q.r === 'w' ? 7 : 8);

export const ITEMS = [
  // 8. glass blocks set in an iron frame (two blocks to a frame, the ribs between), an iron angle under them, then a moulded iron
  // underside the whole length (a lit roll, a dark hollow, a fillet); at the ends brackets of twin iron straps in a collar, their feet
  // splayed onto riveted foot plates on the bottom rows
  mkL('mip_glass_block_balcony', 'An iron-framed slab of glass blocks with a moulded underside on strap brackets', 27, (cv, L) => {
    const { W } = L; walk(cv, W, IRN, 4, 1);
    rows(cv, 0, W, 3, 10, CLD, (x, y) => { const i = x & 7; if (i === 0) return null; return y === 3 ? 3 : y === 9 ? 1 : 2 + (i === 7 ? 0.7 : i === 1 ? -0.5 : 0) + (i === 3 && y > 4 && y < 8 ? 0.6 : 0); });
    for (let x = 0; x < W; x += 8) for (let y = 3; y < 10; y++) cv.set(x, y, IRN, 1.6);
    rows(cv, 0, W, 10, 11, IRN, 2.6); rows(cv, 0, W, 11, 12, IRN, 1);
    rows(cv, 0, W, 12, 15, IRN, (x, y) => [3.4, 2.4, 0.6][y - 12]); rows(cv, 0, W, 15, 16, IRN, 2); rows(cv, 0, W, 16, 17, IRN, 0.4);   // the moulded underside
    for (const q of L.sup) { const cx = cxOf(q);
      plate(cv, cx, 24, 9, 3, IRN, 1.8);                                                                  // the foot plate, riveted
      for (let y = 17; y < 24; y++) { const sp = y >= 22 ? y - 21 : 0; cv.set(cx - 2 - sp, y, IRN, 1.4); cv.set(cx - 1 - sp, y, IRN, 2.4); cv.set(cx + 1 + sp, y, IRN, 2.8); cv.set(cx + 2 + sp, y, IRN, 3.8); }   // twin straps, their feet splayed
      for (let i = -3; i < 4; i++) { cv.set(cx + i, 19, IRN, i === 3 ? 4.2 : 3.2); cv.set(cx + i, 20, IRN, i === 3 ? 2.4 : 1.2); } }   // the collar
    endShade(cv, W, 3, 17);
  }),

  // 9. a mirror-maze partition's capping: a lacquer cap with a silver bead, and under it the partition itself, mirror panes between
  // lacquer stiles down to its bottom rail (lit top, a dark lip, the dark underside); each pane holds the darker stiles of the next
  // sheet, receding; heavy stiles at the ends with a silver clamp
  mkL('mip_maze_capping', 'A mirror-maze partition\'s lacquer capping, mirror panes between stiles under it', 32, (cv, L) => {
    const { W, T } = L; walk(cv, W, LQ, 5, 1);
    rows(cv, 0, W, 3, 4, LQ, 3); rows(cv, 0, W, 4, 5, SV, 2.4); rows(cv, 0, W, 5, 6, LQ, 0.6);
    rows(cv, 0, W, 6, 27, IRN, (x, y) => { const i = x & 15; if (i < 2) return null; let t = 2.2 - (y < 8 ? 0.6 : 0); if (i === 6 || i === 7 || i === 12) t -= 0.7; if (m(x + y, 16) < 3) t += 0.6; return y === 26 ? 1 : t; });
    for (let x = 0; x < W; x++) if ((x & 15) < 2) for (let y = 6; y < 27; y++) cv.set(x, y, LQ, (x & 15) ? 2.8 : 1.4);
    rows(cv, 0, W, 27, 32, LQ, (x, y) => [3.4, 2.4, 2, 0.8, 0.3][y - 27]);                              // the bottom rail: lit top, its dark lip, the underside
    for (const q of T) { const ends = []; if (q.r === 'w' || q.r === 's') ends.push(q.x0); if (q.r === 'e' || q.r === 's') ends.push(q.x0 + 12);
      for (const x0 of ends) { rows(cv, x0, x0 + 4, 6, 27, LQ, (x) => (x === x0 ? 1.2 : x === x0 + 3 ? 3.4 : 2.4)); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) cv.set(x0 + i, 13 + j, SV, j === 0 ? 4 : i === 3 ? 3.4 : 2.4 - j * 0.3); } }
    endShade(cv, W, 3, 32);
  }),

  // 10. a niche's stone sill: lit and worn on top, a plain front, a cyma under it (its hollow dark, its belly lit); under it a corbel
  // table: a band, then small stepped corbels two to a frame (each lit east, its shadow on the wall behind), springing from a course
  // flat on the bottom rows
  mkL('mip_niche_ledge', 'A niche\'s stone sill with a cyma, over a corbel table', 16, (cv, L) => {
    const { W } = L; walk(cv, W, STN, 4.6, 1.2);
    rows(cv, 0, W, 3, 5, STN, (x, y) => 2.8 - (y - 3) * 0.3 + ((x & 15) === 9 && y === 4 ? -0.6 : 0)); rows(cv, 0, W, 5, 6, STN, 1.2); rows(cv, 0, W, 6, 8, STN, (x, y) => (y === 6 ? 2.2 : 3.2)); rows(cv, 0, W, 8, 9, STN, 0.7);
    rows(cv, 0, W, 9, 10, STN, 2.6); rows(cv, 0, W, 10, 11, STN, 1.2);                                    // the band
    rows(cv, 0, W, 11, 14, DP, 0.4);                                                                     // the wall's shadow between the corbels
    for (let x = 0; x < W; x++) { const i = m(x - 2, 8);                                                 // the corbels, 5 wide, stepping in: 5, 4, 3
      for (let j = 0; j < 3; j++) { const a = Math.floor(j / 2), xa = a, xb = 5 - (j === 2 ? 1 : 0); if (i >= xa && i < xb) cv.set(x, 11 + j, STN, i === xb - 1 ? 3.4 : i === xa ? 1.6 : 2.4 - j * 0.3); } }
    rows(cv, 0, W, 14, 15, STN, 2.8); rows(cv, 0, W, 15, 16, STN, 1.4);                                  // the course they spring from
    endShade(cv, W, 3, 16);
  }),

  // 11. a fallen mirror frame lying on its back edge: the upper rail (tarnished silver) the walking line, the glass shattered where it
  // fell (pieces at their own tilts between pale cracks, the backing boards through a hole), the lower rail; resting at each end on a
  // heap of the ceiling that came down with it: plaster, lath and dull glass
  mkL('mip_fallen_frame', 'A fallen mirror frame, its glass shattered, resting on heaps of plaster, lath and glass', 34, (cv, L) => {
    const { W, T } = L; walk(cv, W, TN, 5, 1.4);
    rows(cv, 0, W, 3, 5, TN, (x, y) => (y === 3 ? 3 : 2.4)); rows(cv, 0, W, 5, 6, TN, 1);
    // the glass: dark, a faint glare across it; in the middle frame it is shattered where it struck (pale cracks from a point, the
    // pieces at their own tilts) and through one hole the backing boards show
    rows(cv, 0, W, 6, 22, CLD, (x, y) => (y === 6 ? 0.4 : 1.3 + (y === 7 ? 0.6 : 0) + (m(x - y, 16) < 2 ? 0.8 : 0)));
    for (const q of T) if (q.r === 'c') { const ox = q.x0 + 9, oy = 13;
      for (const [dx, dy, len] of [[-1, -1, 6], [1, -1, 5], [-1, 1, 7], [1, 0.6, 6], [0.2, 1, 6], [-1, 0.2, 7]]) for (let k = 1; k <= len; k++) { const x = Math.round(ox + dx * k), y = Math.round(oy + dy * k * 0.8); if (y > 6 && y < 21 && x > q.x0 && x < q.x0 + 15) cv.set(x, y, CLD, 3.2); }
      rows(cv, q.x0 + 3, q.x0 + 6, 9, 13, WD, (x, y) => (x === q.x0 + 3 || y === 9 ? 0.3 : 1)); cv.set(ox, oy, CLD, 4); }
    rows(cv, 0, W, 22, 23, TN, 1.4); rows(cv, 0, W, 23, 25, TN, (x, y) => (y === 23 ? 3 : 2.2)); rows(cv, 0, W, 25, 26, TN, 0.8);
    for (const q of T) { if (q.r === 'w' || q.r === 's') rows(cv, q.x0, q.x0 + 4, 3, 25, TN, (x) => (x === q.x0 ? 1.4 : x === q.x0 + 3 ? 3.4 : 2.4));
      if (q.r === 'e' || q.r === 's') rows(cv, q.x0 + 12, q.x0 + 16, 3, 25, TN, (x, y) => (y > 9 && y < 14 && x > q.x0 + 13 ? 1 : x === q.x0 + 12 ? 1.4 : 3)); }   // the east stile split
    // under each end a heap 8 px high, flat on the bottom row: broken plaster, lath and dull glass, each piece a cluster of three values
    // (lit top, body, dark foot), the heap's outline dark
    for (const q of L.sup) { const cx = cxOf(q) + (q.r === 'e' ? 1 : 0), r = rng(1121 + q.t);
      const hw = (j) => 3.5 + j * 0.75 + (j > 5 ? 0.5 : 0), inHeap = (x, y) => y >= 26 && y < 34 && x >= q.x0 + (q.r === 'e' ? 1 : 0) && x < q.x0 + (q.r === 'w' ? 15 : 16) && Math.abs(x + 0.5 - cx) < hw(y - 26);   // a px clear of the next frame (its outline)
      for (let y = 26; y < 34; y++) for (let x = q.x0; x < q.x0 + 16; x++) if (inHeap(x, y)) cv.set(x, y, DP, y === 33 ? 0.6 : 1);   // the dust it lies in
      for (let k = 0; k < 13; k++) { const y = 33 - Math.floor(r() * 7.5), j = y - 26, x = cx + (r() * 2 - 1) * (hw(j) - 1), mat = r(), rx = 1.4 + r() * 1.8, ry = 0.9 + r() * 0.8;   // the pieces, back to front
        const [R, lo, mid, hi] = mat < 0.45 ? [MB, 1.4, 2.2, 3] : mat < 0.75 ? [CLD, 1, 2, 3] : [BARK, 0.8, 1.8, 3];
        blot(x, y - (33 - y) * 0 , rx, ry, k + q.t * 17, (X, Y, e, dx, dy) => { if (!inHeap(X, Y)) return; cv.set(X, Y, R, dy < -ry * 0.3 ? hi : dy > ry * 0.3 ? lo : mid); }, 0.3); }
      for (let y = 26; y < 34; y++) for (let x = q.x0; x < q.x0 + 16; x++) if (inHeap(x, y) && (!inHeap(x - 1, y) || !inHeap(x + 1, y) || !inHeap(x, y - 1))) cv.add(x, y, -0.6); }   // the heap's edge
    endShade(cv, W, 3, 26);
  }),

  // 12. a timber bridge stub: deck boards seen end-on (two to a frame), the stringer side-on under them; at the west a post with a
  // curved knee brace up to the stringer, its foot sunk in a stone corbel of three courses stepping in, flat on the bottom row; the east
  // end broken off in splinters
  mkL('mip_bridge_stub', 'A timber bridge stub on a braced post sunk in a stone corbel, its east end broken off', 31, (cv, L) => {
    const { W, T } = L;
    for (let x = 0; x < W; x++) { const i = x & 7; cv.set(x, 0, WD, i === 7 ? 3.2 : 4); cv.set(x, 1, WD, i === 7 ? 0.6 : 3.2); cv.set(x, 2, WD, i === 7 ? 0.4 : 1.2); cv.set(x, 3, WD, i === 7 ? 0.4 : 2.2 + (i === 3 ? -0.6 : 0)); }
    rows(cv, 0, W, 4, 12, WD, (x, y) => (y === 4 ? 0.8 : y === 5 ? 3 : y === 11 ? 0.7 : 2.1 + ((x & 15) > 2 && (x & 15) < 12 && y === 8 ? 0.6 : 0) - ((x & 15) > 5 && (x & 15) < 14 && y === 9 ? 0.6 : 0)));
    for (const q of T) {
      if (q.r === 'w' || q.r === 's') { const cx = q.x0 + (q.r === 's' ? 7 : 6);
        rows(cv, cx - 2, cx + 2, 12, 23, WD, (x) => (x === cx - 2 ? 1 : x === cx + 1 ? 3 : 2.2));
        for (let k = 0; k < 6; k++) { const x = cx + 2 + k, y = 17 - k; cv.set(x, y, WD, 2.8); cv.set(x, y + 1, WD, 1.4); }   // the knee brace
        for (const [y, w, t] of [[23, 12, 3.2], [24, 12, 2.4], [25, 12, 1], [26, 10, 3], [27, 10, 2.2], [28, 10, 0.9], [29, 8, 2.8], [30, 8, 1.6]]) { const xa = cx - (w >> 1);   // the stone corbel: three courses stepping in
          for (let i = 0; i < w; i++) cv.set(xa + i, y, STN, t < 1.2 ? t : i === w - 1 ? t + 0.8 : i === 0 ? t - 0.8 : t); }
        cv.set(cx + 3, 23, STN, 1); cv.set(cx + 3, 24, STN, 1);                                         // a head joint in the top course
        cv.set(cx + 3, 23, STN, 1); cv.set(cx - 2, 23, DP, 0.4); cv.set(cx + 2, 23, DP, 0.4); rows(cv, cx - 1, cx + 2, 23, 24, BARK, (x) => (x === cx + 1 ? 2.4 : 1.6)); }   // the post's foot sunk in its socket
      if (q.r === 'e') { const prof = [0, 2, 1, 4, 2, 3]; for (let y = 4; y < 12; y++) { const cut = 10 + prof[(y - 4) % prof.length]; for (let x = q.x0 + cut; x < q.x0 + 16; x++) cv.clear(x, y); cv.set(q.x0 + cut - 1, y, WD, 3.4); }
        for (let y = 1; y < 4; y++) cv.set(q.x0 + 15, y, WD, 0.6); } }
    endShade(cv, W, 4, 12, -0.7, 0);
    cv.each((x, y) => { if (cv.ramp(x, y) === WD && y > 0) cv.add(x, y, -0.5); });                         // weathered dark
  }),

  // 13. a lacquer cornice hung with black crape: a swag to each frame gathered into a bow, and at the ends a lacquer console with the
  // crape's tail draped over it, hemmed straight, the console's foot seated on a plate on the bottom row
  mkL('mip_crape_cornice', 'A lacquer cornice hung with crape swags, the tails draped over its consoles', 34, (cv, L) => {
    const { W } = L; walk(cv, W, LQ, 5, 1);
    rows(cv, 0, W, 3, 4, LQ, 3.2); rows(cv, 0, W, 4, 5, SV, 3); rows(cv, 0, W, 5, 8, LQ, 2.2); rows(cv, 0, W, 8, 9, LQ, 1.4); rows(cv, 0, W, 9, 10, LQ, 0.6);
    for (let x = 0; x < W; x++) { const i = x & 15; if (i < 3) { for (let y = 10; y < 13; y++) cv.set(x, y, CRP, y === 10 ? 2 : i === 1 && y === 11 ? 1 : 4); continue; }   // the bow
      const f = (i - 2.5) / 13.5, low = 10 + Math.round(Math.sin(f * Math.PI) * 9);
      for (let y = 10; y <= low; y++) { const d = low - y; cv.set(x, y, CRP, d === 0 ? 1.6 : d === 1 ? 5 : d < 4 ? 3.6 + ((x + y) % 3 === 0 ? -1 : 0) : y < 12 ? 1 : 2.6 + ((y - Math.round(f * 3)) % 3 === 0 ? -1 : 0)); } }
    for (const q of L.sup) { const cx = cxOf(q);
      taper(cv, cx, 10, 18, 10, 6, LQ, 2.6);
      plate(cv, cx, 28, 9, 6, LQ, 2.2);
      for (let y = 10; y < 24; y++) for (let i = -3; i < 3; i++) cv.set(cx + i, y, CRP, y === 23 ? 1.4 : i === 2 ? 4.6 : i === -3 ? 1.6 : (i + y) % 3 === 0 ? 2 : 3.4); }   // the tail, hemmed straight
    endShade(cv, W, 3, 10);
  }),
];
