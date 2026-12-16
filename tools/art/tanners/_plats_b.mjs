// Tanners' Steps ledges, part B: the timber ones (five). Roster in _plats_a.mjs.
//  tnp_loft_gallery | tnp_louvre_balcony | tnp_skein_rack_top | tnp_fleshing_beam | tnp_watch_porch
import { mk, fillR, rc, idx, hash, board, endGrain, upright, nail, strap, bolt, rake, WD, EA, IR, LS, FC, GM, LT, CP, MADDER, WOAD, WELD, OL } from './_plats_kit.mjs';

const alt = (t) => Math.floor(t / 2) % 2;
const UNDYED = [GM[0], GM[1], GM[2], GM[3]];
// a hide thrown over a timber: x..x+w-1 from row y0, hanging about `len`; its fold over the timber lit; the cut edge of a skin
// wanders in steps of a pixel or two (never points); two creases run down it; the hair lies in short strokes
function drape(img, x, y0, w, len, R, b, sd = 1) {
  const cr = [2 + (sd % 3), w - 4 - (sd % 2)];
  for (let i = 0; i < w; i++) { const L = len - (i === 0 || i === w - 1 ? 1 : 0) - Math.floor(hash(Math.floor((i + sd) / 3), 0, sd) * 2.4);
    for (let j = 0; j < L; j++) { let t = b + (j === 0 ? 1 : j === 1 ? 0.6 : j === 2 ? -0.5 : 0) + (i === w - 1 ? 0.6 : i === 0 ? -0.6 : 0) - (j === L - 1 ? 0.9 : 0);
      if (j > 3 && j < L - 1 && cr.includes(i)) t -= 0.7; if (j > 3 && j < L - 1 && cr.includes(i - 1)) t += 0.4;
      if (j > 3 && j < L - 2 && hash(i, j >> 1, sd + 7) < 0.1 && !cr.includes(i)) t -= 0.5;
      
      img.px(x + i, y0 + j, idx(R, t)); } }
}
// a hank of dyed wool looped over a timber from row y0: 4 wide, the twist running down to the left in three of the dye's values,
// its west edge darkest; its foot is the blunt round of the loop (the last row 4 wide in shadow, its corners the darkest value)
function hank(img, x, y0, len, D, k = 0) {
  for (let j = 0; j < len; j++) for (let i = 0; i < 4; i++) { const band = (i + j + k) % 3; let q = band === 0 ? 1 : band === 1 ? 2 : 3;
    if (i === 0) q = Math.max(0, q - 1); if (j === 0) q = 0; if (j === len - 2) q = Math.max(1, q - 1); if (j === len - 1) q = i === 0 || i === 3 ? 0 : 1;
    img.px(x + i, y0 + j, D[q]); }
}

export const ITEMS = [
  // 6. a drying loft's gallery: a deck plank along the front, a fascia beam under it, and under the fascia the loft's floor joists
  //    running out, their sawn ends small squares of end grain in the shadowed soffit; one straight lower edge
  mk('tnp_loft_gallery', 'Loft gallery: deck, fascia beam, joist ends in the soffit', 15, OL, (img, n, W, T) => {
    T((x0, role, t) => board(img, x0, x0 + 16, 0, 4, { b: 3.3, seed: 3, butts: role === 'm' ? (alt(t) ? [9] : [4]) : role === 'c' ? [12] : [], west: role === 'w' || role === 's', east: role === 'e' || role === 's' }));
    board(img, 0, W, 4, 5, { b: 2.4, seed: 8, west: true, east: true });
    fillR(img, 0, W, 9, [0.6, 0.8, 0.8, 0.8, 0.8, 1.2], EA);                                        // the soffit in shadow, its lip
    T((x0, role, t) => { for (const jx of [2, 10]) endGrain(img, x0 + jx, 9, 5, 5, { b: 2.2, check: false }); if (role === 'm' && alt(t)) { bolt(img, x0 + 3, 6); bolt(img, x0 + 11, 6); } });
  }),
  // 7. a louvred loft's balcony: the deck plank, then a louvred apron in 16 px bays between muntins (each blade tilted, dropping a row
  //    every 2 px: its lit top edge, its face going dark, its lip, two rows of dark gap under it) between a top and a bottom rail;
  //    raking brackets into the wall at the ends
  mk('tnp_louvre_balcony', 'Louvred balcony apron on raking brackets', 34, OL, (img, n, W, T) => {
    T((x0, role, t) => board(img, x0, x0 + 16, 0, 4, { b: 3.3, seed: 4, butts: role === 'm' ? (alt(t) ? [11] : [5]) : role === 'c' ? [8] : [], west: role === 'w' || role === 's', east: role === 'e' || role === 's' }));
    board(img, 0, W, 4, 2, { b: 2.6, seed: 2, west: true, east: true });
    // the blades, tilted: between muntins 2 wide at each 16 px bay, each blade drops a row every 2 px toward the east (its lit top edge,
    // two rows of face going dark, its lower lip), then the 2 px dark gap under it; the drop starts afresh behind each muntin
    T((x0, role) => { for (let i = 0; i < 16; i++) for (let y = 6; y < 21; y++) { const x = x0 + i;
      if (i < 2) { img.px(x, y, idx(WD, i === 0 ? 1.6 : 3 + (y === 6 ? 0.6 : 0))); continue; }
      if ((role === 'e' || role === 's') && i >= 14) { img.px(x, y, idx(WD, i === 15 ? 3 : 2)); continue; }
      const u = ((y - 6 - ((i - 2) >> 1)) % 6 + 6) % 6; img.px(x, y, [idx(WD, 3.8), idx(WD, 2.8), idx(WD, 2.2), idx(WD, 1.2), EA[0], idx(EA, 0.6)][u]); } });
    board(img, 0, W, 21, 2, { b: 2.2, seed: 6, west: true, east: true });
    T((x0, role) => { const r = role === 's' ? 5 : 11; if (role === 'w' || role === 's') rake(img, x0, 23, false, { h: 11, reach: r }); if (role === 'e' || role === 's') rake(img, x0, 23, true, { h: 11, reach: r }); });
  }),
  // 8. a skein rack: its top beam (lit top, a dark lip under it), the hanks looped over it in threes, each dye its own (madder,
  //    woad, weld, undyed), each twisted, its foot the blunt round of the loop clear of the bottom rail; posts at the ends
  mk('tnp_skein_rack_top', 'Skein rack: dyed hanks over the top beam, a bottom rail', 26, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { img.px(x, 0, idx(WD, 4)); img.px(x, 1, idx(WD, 1)); }
    board(img, 0, W, 2, 4, { b: 2.8, seed: 9, west: true, east: true });
    for (let x = 0; x < W; x++) [3, 2.2, 1.2].forEach((t, j) => img.px(x, 23 + j, idx(WD, t + (x === 0 ? -0.6 : x === W - 1 ? 0.6 : 0))));
    T((x0, role, t) => {
      const H = role === 'm' ? (alt(t) ? [[0, WELD, 12], [5, UNDYED, 13], [10, WELD, 11]] : [[0, MADDER, 13], [5, WOAD, 11], [10, MADDER, 12]]) : role === 'c' ? [[0, WOAD, 13], [5, MADDER, 12], [10, WOAD, 11]]
        : role === 'w' ? [[4, WELD, 12], [9, MADDER, 11]] : role === 'e' ? [[2, UNDYED, 11], [7, WOAD, 13]] : [[4, MADDER, 13], [9, WOAD, 11]];
      for (const [i, D, len] of H) hank(img, x0 + i + 1, 4, len, D, i);
      if (role === 'w' || role === 's') upright(img, x0, 2, 26, 3, 2.6, WD);
      if (role === 'e' || role === 's') upright(img, x0 + 13, 2, 26, 3, 2.6, WD);
    });
  }),
  // 9. a fleshing beam's trestle: the beam's upper face (a half-round, greasy-bright along its crown), splayed legs at the ends
  //    and a stretcher between them; a hide over the beam in the middle, hanging as a long flat tongue, its edge cut straight
  mk('tnp_fleshing_beam', 'Fleshing-beam trestle, a hide over the half-round beam', 36, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let j = 0; j < 8; j++) { let t = [4.2, 3.9, 3.6, 3.2, 2.8, 2.3, 1.8, 1.2][j]; if (j === 1 && hash((x % 16) >> 2, 1, 7) < 0.35) t += 0.5; if (j > 2 && j < 6 && hash((x % 16) >> 1, j, 3) < 0.12) t -= 0.6; if ((x === 0 || x === W - 1) && j > 0) t -= x === 0 ? 1 : -0.4; img.px(x, j, idx(WD, t)); }
    for (let x = 3; x < W - 3; x++) for (let j = 0; j < 3; j++) img.px(x, 23 + j, idx(WD, [3, 2.2, 1.2][j] + (x === W - 4 ? 0.6 : 0)));
    const leg = (xt, xb) => { for (let y = 8; y < 36; y++) { const x = Math.round(xt + ((xb - xt) * (y - 8)) / 27); for (let i = 0; i < 3; i++) img.px(x + i, y, idx(WD, 2.6 + (i === 2 ? 0.8 : i === 0 ? -0.8 : 0) - (y === 35 ? 0.8 : 0))); } };
    T((x0, role) => { if (role === 'w' || role === 's') leg(x0 + 6, x0 + 1); if (role === 'e' || role === 's') leg(x0 + 7, x0 + 12);
      if (role === 'c' || role === 's') drape(img, x0 + 1, 2, 14, 22, FC, 2, 3);
    });
  }),
  // 10. the Lantern Watch's door hood: a lead top dressed over rolls, a tarred fascia, an oxblood moulding, a black bead for its
  //     straight lower edge; at each end a black raking bracket with an oxblood chamfer takes it back into the wall
  mk('tnp_watch_porch', "Watch-house door hood: lead, tarred fascia, oxblood moulding, raking brackets", 26, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { [4.2, 3.6, 3].forEach((t, j) => img.px(x, j, idx(IR, t + (x % 16 === 8 && j > 0 ? 0.8 : x % 16 === 7 && j > 0 ? -0.8 : 0) + (x === 0 && j > 0 ? -0.8 : 0)))); img.px(x, 3, idx(IR, 1.6)); }
    for (let x = 0; x < W; x++) for (let j = 0; j < 6; j++) img.px(x, 4 + j, idx(IR, [2.4, 1.8, 1.6, 1.6, 1.4, 1][j] + (j > 0 && j < 5 && hash((x % 16) >> 2, j >> 1, 13) < 0.14 ? 0.7 : 0) + (x === W - 1 ? 0.6 : 0)));
    fillR(img, 0, W, 10, [1.4, 0.6], CP); fillR(img, 0, W, 12, [1.2, 0.6], IR);
    T((x0, role) => { const br = (east) => { rake(img, x0, 14, east, { R: IR, b: 1.8, h: 12, reach: role === 's' ? 5 : 12 }); const wx = east ? x0 + 13 : x0; for (let y = 16; y < 24; y++) img.px(east ? wx : wx + 2, y, CP[1]); };
      if (role === 'w' || role === 's') br(false); if (role === 'e' || role === 's') br(true); });
  }),
];
