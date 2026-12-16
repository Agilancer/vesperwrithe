// Tanners' Steps ledges, part B: the timber ones (five). Roster in _plats_a.mjs.
//  tnp_loft_gallery | tnp_louvre_balcony | tnp_skein_rack_top | tnp_fleshing_beam | tnp_watch_porch
import { mk, fillR, rc, idx, hash, board, endGrain, upright, nail, strap, WD, EA, IR, LS, FC, GM, LT, CP, MADDER, WOAD, WELD, OL } from './_plats_kit.mjs';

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
      // the lower east corner turned back on itself: the pale flesh side showing, a dark crease along the turn
      const u = (i - (w - 5)) + (j - (L - 5)); if (u === 3) t = b - 1.2; else if (u > 3 && j < L - 1) t = b + 1.4 + (i === w - 1 ? 0.4 : 0);
      img.px(x + i, y0 + j, idx(R, t)); } }
}
// a hank of dyed wool looped over a timber from row y0: 4 wide, the twist running down to the left in three of the dye's values,
// its west edge darkest, the foot of the loop narrowing to 2 (one tail, no knot)
function hank(img, x, y0, len, D, k = 0) {
  for (let j = 0; j < len; j++) { const hw = j >= len - 2 ? 2 : 4, xs = x + (hw === 2 ? 1 : 0);
    for (let i = 0; i < hw; i++) { const band = (i + j + k) % 3; let q = band === 0 ? 1 : band === 1 ? 2 : 3;
      if (i === 0) q = Math.max(0, q - 1); if (j === 0) q = 0; if (j === len - 1) q = Math.max(0, q - 1);
      img.px(xs + i, y0 + j, D[q]); } }
}

export const ITEMS = [
  // 6. a drying loft's gallery: a deck plank along the front, a bearer under it, and the loft's floor joists running out under
  //    both, one to a tile, their sawn ends pinned with an oak peg; a hide thrown over the bearer to dry in the middle of a run
  mk('tnp_loft_gallery', 'Loft gallery on joist ends, a hide over the bearer', 17, OL, (img, n, W, T) => {
    T((x0, role, t) => board(img, x0, x0 + 16, 0, 4, { b: 3.3, seed: 3, butts: role === 'm' ? (alt(t) ? [9] : [4]) : role === 'c' ? [12] : [], west: role === 'w' || role === 's', east: role === 'e' || role === 's' }));
    board(img, 0, W, 4, 3, { b: 2.2, seed: 8, west: true, east: true });
    T((x0, role, t) => { endGrain(img, x0 + 5, 7, 6, 10, { b: 2.4 }); rc(img, x0 + 7, 9, 2, 2, (i, j) => idx(WD, 3.4 - j + (i ? 0.6 : 0)));
      if (role === 'c' || role === 's') drape(img, x0 + 1, 4, 14, 11, FC, 1.6, 5);
      if (role === 'm' && alt(t)) strap(img, x0 + 5, 4, 6, 2, { nail: false }); });
  }),
  // 7. a louvred loft's balcony: the deck plank, then a louvred apron (blades sloping out to throw the rain, dark between) between
  //    a top and a bottom rail, a drip under the bottom rail; the louvres run unbroken the whole length
  mk('tnp_louvre_balcony', 'Louvred balcony apron under the deck plank', 21, OL, (img, n, W, T) => {
    T((x0, role, t) => board(img, x0, x0 + 16, 0, 4, { b: 3.3, seed: 4, butts: role === 'm' ? (alt(t) ? [11] : [5]) : role === 'c' ? [8] : [], west: role === 'w' || role === 's', east: role === 'e' || role === 's' }));
    board(img, 0, W, 4, 2, { b: 2.6, seed: 2, west: true, east: true });
    for (let y = 6; y < 18; y++) for (let x = 0; x < W; x++) { const j = (y - 6) % 4; img.px(x, y, x === 0 ? idx(WD, 1.6) : x === W - 1 ? idx(WD, 3) : j === 0 ? idx(WD, 3.2) : j === 1 ? idx(WD, 2.4) : j === 2 ? idx(WD, 1.4) : idx(EA, 0.4)); }
    board(img, 0, W, 18, 2, { b: 2.2, seed: 6, west: true, east: true });
    fillR(img, 0, W, 20, [0.8], WD);
  }),
  // 8. the top of a skein rack: a beam on posts at the ends, the hanks looped over it in pairs, each dye its own (madder, woad,
  //    weld, undyed), each hank twisted and tapering to its tail
  mk('tnp_skein_rack_top', 'Skein rack top beam, dyed hanks looped over it', 26, OL, (img, n, W, T) => {
    board(img, 0, W, 0, 5, { b: 3.2, seed: 9, west: true, east: true });
    T((x0, role, t) => {
      const H = role === 'm' ? (alt(t) ? [[0, WELD, 17], [5, UNDYED, 20], [10, WELD, 15]] : [[0, MADDER, 19], [5, WOAD, 16], [10, MADDER, 21]]) : role === 'c' ? [[0, WOAD, 20], [5, MADDER, 18], [10, WOAD, 16]]
        : role === 'w' ? [[4, WELD, 18], [9, MADDER, 15]] : role === 'e' ? [[2, UNDYED, 16], [7, WOAD, 19]] : [[4, MADDER, 18], [9, WOAD, 15]];
      for (const [i, D, len] of H) hank(img, x0 + i + 1, 3, len, D, i);
      if (role === 'w' || role === 's') { upright(img, x0, 5, 26, 3, 2.6, WD); rc(img, x0, 24, 4, 2, (i, j) => idx(WD, 2.2 - j * 0.9 + (i === 3 ? 0.6 : 0))); }
      if (role === 'e' || role === 's') { upright(img, x0 + 13, 5, 26, 3, 2.6, WD); rc(img, x0 + 12, 24, 4, 2, (i, j) => idx(WD, 2.2 - j * 0.9 + (i === 3 ? 0.8 : 0))); }
    });
  }),
  // 9. a fleshing beam's trestle: the beam's upper face (a half-round, greasy-bright along its crown), splayed legs at the ends
  //    and a stretcher between them; a hide over the beam in the middle, its edge cut straight
  mk('tnp_fleshing_beam', 'Fleshing-beam trestle, a hide over the half-round beam', 36, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let j = 0; j < 8; j++) { let t = [4.2, 3.9, 3.6, 3.2, 2.8, 2.3, 1.8, 1.2][j]; if (j === 1 && hash((x % 16) >> 2, 1, 7) < 0.35) t += 0.5; if (j > 2 && j < 6 && hash((x % 16) >> 1, j, 3) < 0.12) t -= 0.6; if ((x === 0 || x === W - 1) && j > 0) t -= x === 0 ? 1 : -0.4; img.px(x, j, idx(WD, t)); }
    for (let x = 3; x < W - 3; x++) for (let j = 0; j < 3; j++) img.px(x, 23 + j, idx(WD, [3, 2.2, 1.2][j] + (x === W - 4 ? 0.6 : 0)));
    const leg = (xt, xb) => { for (let y = 8; y < 36; y++) { const x = Math.round(xt + ((xb - xt) * (y - 8)) / 27); for (let i = 0; i < 3; i++) img.px(x + i, y, idx(WD, 2.6 + (i === 2 ? 0.8 : i === 0 ? -0.8 : 0) - (y === 35 ? 0.8 : 0))); } };
    T((x0, role) => { if (role === 'w' || role === 's') leg(x0 + 6, x0 + 1); if (role === 'e' || role === 's') leg(x0 + 7, x0 + 12);
      if (role === 'c' || role === 's') drape(img, x0 + 1, 2, 14, 13, FC, 1.6, 3);
    });
  }),
  // 10. the Lantern Watch's porch roof: a lead top dressed over rolls, a tarred fascia with an oxblood moulding, black brackets
  //     with an oxblood chamfer under it, and at the ends black posts with oxblood stop-chamfers standing on stone pads
  mk('tnp_watch_porch', 'Watch-house porch roof: lead, tarred fascia, oxblood moulding', 30, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { [4.2, 3.6, 3].forEach((t, j) => img.px(x, j, idx(IR, t + (x % 16 === 8 && j > 0 ? 0.8 : x % 16 === 7 && j > 0 ? -0.8 : 0) + (x === 0 && j > 0 ? -0.8 : 0)))); img.px(x, 3, idx(IR, 1.6)); }
    for (let x = 0; x < W; x++) for (let j = 0; j < 6; j++) img.px(x, 4 + j, idx(IR, [2.4, 1.8, 1.6, 1.6, 1.4, 1][j] + (j > 0 && j < 5 && hash((x % 16) >> 2, j >> 1, 13) < 0.14 ? 0.7 : 0) + (x === W - 1 ? 0.6 : 0)));
    fillR(img, 0, W, 10, [1.4, 0.6], CP); fillR(img, 0, W, 12, [1], IR);
    const bracket = (x) => { for (let j = 0; j < 6; j++) { const w = j < 3 ? 7 : 5, xs = x + (j < 3 ? 0 : 1); for (let i = 0; i < w; i++) img.px(xs + i, 13 + j, i === w - 1 && j > 0 && j < 5 ? CP[1] : idx(IR, 1.8 + (i === 0 ? -0.6 : 0) + (j === 0 || j === 3 ? 0.6 : 0) - (j === 5 || j === 2 ? 0.6 : 0))); } };
    const post = (x) => { for (let y = 13; y < 27; y++) for (let i = 0; i < 4; i++) img.px(x + i, y, i === 3 && y > 15 && y < 24 ? (y === 16 || y === 23 ? idx(IR, 2.6) : CP[1]) : idx(IR, 1.8 + (i === 0 ? -0.6 : 0) + (i === 3 ? 0.8 : 0)));
      rc(img, x - 1, 27, 6, 3, (i, j) => idx(LS, 3.4 + (j === 0 ? 0.9 : 0) + (i === 5 ? 0.6 : i === 0 ? -0.6 : 0) - (j === 2 ? 1 : 0))); };
    T((x0, role) => { if (role === 'w' || role === 's') post(x0 + 2); if (role === 'e' || role === 's') post(x0 + 10); if (role === 'm' || role === 'c') bracket(x0 + 5); });
  }),
];
