// Tanners' Steps ledges, part B: the timber ones (five). Roster in _plats_a.mjs.
//  tnp_loft_gallery | tnp_louvre_balcony | tnp_skein_rack_top | tnp_fleshing_beam | tnp_watch_porch
import { mk, fillR, rc, idx, hash, board, endGrain, upright, nail, strap, WD, EA, IR, LS, FC, GM, LT, CP, MADDER, WOAD, WELD, OL } from './_plats_kit.mjs';

const alt = (t) => Math.floor(t / 2) % 2;
const UNDYED = [GM[0], GM[1], GM[2], GM[3]];
// a hide thrown over a timber: x..x+w-1 from row y0, hanging `len`; the hem is a straight cut edge that wanders a pixel, the
// corners eased; hair side out, shaded upper right, the fold over the timber lit, a crease or two running down
function drape(img, x, y0, w, len, R, b, sd = 1) {
  for (let i = 0; i < w; i++) { const L = len - (i === 0 || i === w - 1 ? 1 : 0) - (hash(i >> 2, 0, sd) < 0.4 ? 1 : 0);
    for (let j = 0; j < L; j++) { let t = b + (j === 0 ? 1 : j === 1 ? 0.5 : 0) + (i === w - 1 ? 0.6 : i === 0 ? -0.6 : 0) - (j === L - 1 ? 0.9 : 0);
      if (j > 2 && j < L - 1 && (i === (sd * 5) % (w - 4) + 2 || i === (sd * 5 + 6) % (w - 4) + 2)) t -= 0.7;
      img.px(x + i, y0 + j, idx(R, t)); } }
}
// a twisted hank of dyed wool from row y0: w wide where it loops over the timber, tapering as it hangs to a single tail; the twist
// runs down to the left in bands of the dye's three lit values, its west edge in the darkest
function hank(img, x, y0, w, len, D, k = 0) {
  for (let j = 0; j < len; j++) { const hw = Math.max(1, Math.round(w - (j / (len - 1)) * (w - 2))), xs = x + Math.floor((w - hw) / 2);
    for (let i = 0; i < hw; i++) { const band = (i + j + k) % 4; let q = band === 0 ? 1 : band === 3 ? 3 : 2;
      if (i === 0) q = Math.max(0, q - 1); if (i === hw - 1 && hw > 2) q = Math.min(3, q + 1); if (j === len - 1) q = Math.max(0, q - 1);
      img.px(xs + i, y0 + j, D[q]); } }
}

export const ITEMS = [
  // 6. a drying loft's gallery: a deck plank along the front, a bearer under it, and the loft's floor joists running out under
  //    both, one to a tile, their sawn ends pinned with an oak peg; a hide thrown over the bearer to dry in the middle of a run
  mk('tnp_loft_gallery', 'Loft gallery on joist ends, a hide over the bearer', 17, OL, (img, n, W, T) => {
    T((x0, role, t) => board(img, x0, x0 + 16, 0, 4, { b: 3.3, seed: 3, butts: role === 'm' ? (alt(t) ? [9] : [4]) : role === 'c' ? [12] : [], west: role === 'w' || role === 's', east: role === 'e' || role === 's' }));
    board(img, 0, W, 4, 3, { b: 2.2, seed: 8, west: true, east: true });
    T((x0, role, t) => { endGrain(img, x0 + 5, 7, 6, 10, { b: 2.4 }); rc(img, x0 + 7, 9, 2, 2, (i, j) => idx(WD, 3.4 - j + (i ? 0.6 : 0)));
      if (role === 'c' || role === 's') drape(img, x0 + 1, 4, 14, 11, FC, 2.2, 5);
      if (role === 'm' && alt(t)) strap(img, x0 + 5, 4, 6, 2, { nail: false }); });
  }),
  // 7. a louvred loft's balcony: the deck plank, then a louvred apron (blades sloping out to throw the rain, dark between) framed by
  //    rails and stiles, carried on square-footed timber brackets at the ends and the middle
  mk('tnp_louvre_balcony', 'Louvred balcony apron on timber brackets', 27, OL, (img, n, W, T) => {
    T((x0, role, t) => board(img, x0, x0 + 16, 0, 4, { b: 3.3, seed: 4, butts: role === 'm' ? (alt(t) ? [11] : [5]) : role === 'c' ? [8] : [], west: role === 'w' || role === 's', east: role === 'e' || role === 's' }));
    board(img, 0, W, 4, 2, { b: 2.6, seed: 2, west: true, east: true });
    for (let y = 6; y < 18; y++) for (let x = 0; x < W; x++) { const j = (y - 6) % 3; img.px(x, y, j === 0 ? idx(WD, 3.2 + (x % 16 > 10 ? 0.5 : 0)) : j === 1 ? idx(WD, 2) : idx(EA, 0.6)); }
    T((x0) => { for (let y = 6; y < 18; y++) { img.px(x0, y, idx(WD, 1.6)); img.px(x0 + 15, y, idx(WD, 3)); } });
    board(img, 0, W, 18, 2, { b: 2.2, seed: 6, west: true, east: true });
    // a bracket: a square timber, a shoulder cut back halfway down, the foot square; an iron strap round its neck
    const bracket = (x) => { for (let j = 0; j < 7; j++) { const w = j < 3 ? 5 : 4; for (let i = 0; i < w; i++) img.px(x + i, 20 + j, idx(WD, 2.4 + (i === w - 1 ? 0.9 : i === 0 ? -0.8 : 0) + (j === 3 ? 0.5 : 0) - (j === 6 ? 0.9 : 0))); }
      rc(img, x, 21, 5, 1, (i) => idx(IR, i === 4 ? 3.4 : 2.2)); };
    T((x0, role) => { if (role === 'w' || role === 's') bracket(x0 + 2); if (role === 'e' || role === 's') bracket(x0 + 9); if (role === 'c') bracket(x0 + 6); });
  }),
  // 8. the top of a skein rack: a beam on posts at the ends, the hanks looped over it in pairs, each dye its own (madder, woad,
  //    weld, undyed), each hank twisted and tapering to its tail
  mk('tnp_skein_rack_top', 'Skein rack top beam, dyed hanks looped over it', 26, OL, (img, n, W, T) => {
    board(img, 0, W, 0, 5, { b: 3.2, seed: 9, west: true, east: true });
    T((x0, role, t) => {
      const H = role === 'm' ? (alt(t) ? [[1, WELD, 17], [8, UNDYED, 20]] : [[1, MADDER, 19], [8, WOAD, 16]]) : role === 'c' ? [[1, WOAD, 20], [8, MADDER, 18]]
        : role === 'w' ? [[4, WELD, 18], [10, MADDER, 15]] : role === 'e' ? [[1, UNDYED, 16], [7, WOAD, 19]] : [[5, MADDER, 18]];
      for (const [i, D, len] of H) hank(img, x0 + i, 3, 6, len, D, i);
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
      if (role === 'c' || role === 's') drape(img, x0 + 1, 2, 14, 13, FC, 2.4, 3);
    });
  }),
  // 10. the Lantern Watch's porch roof: a lead top dressed over rolls, a tarred fascia with an oxblood moulding, black brackets
  //     with an oxblood chamfer under it, and at the ends black posts with oxblood stop-chamfers standing on stone pads
  mk('tnp_watch_porch', 'Watch-house porch roof: lead, tarred fascia, oxblood moulding', 30, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { [4.2, 3.6, 3].forEach((t, j) => img.px(x, j, idx(IR, t + (x % 16 === 8 && j > 0 ? 0.8 : x % 16 === 7 && j > 0 ? -0.8 : 0) + (x === 0 && j > 0 ? -0.8 : 0)))); img.px(x, 3, idx(IR, 1.6)); }
    for (let x = 0; x < W; x++) for (let j = 0; j < 6; j++) img.px(x, 4 + j, idx(IR, [2.4, 1.8, 1.6, 1.6, 1.4, 1][j] + (j > 0 && j < 5 && hash((x % 16) >> 2, j >> 1, 13) < 0.14 ? 0.7 : 0) + (x === W - 1 ? 0.6 : 0)));
    fillR(img, 0, W, 10, [1.4, 0.6], CP); fillR(img, 0, W, 12, [1], IR);
    const bracket = (x) => { for (let j = 0; j < 8; j++) { const w = j < 4 ? 5 : 4; for (let i = 0; i < w; i++) img.px(x + i, 13 + j, i === w - 1 && j > 0 && j < 7 ? CP[1] : idx(IR, 1.8 + (i === 0 ? -0.6 : 0) + (j === 0 ? 0.6 : 0) - (j === 7 ? 0.6 : 0))); } };
    const post = (x) => { for (let y = 13; y < 27; y++) for (let i = 0; i < 4; i++) img.px(x + i, y, i === 3 && y > 15 && y < 24 ? (y === 16 || y === 23 ? idx(IR, 2.6) : CP[1]) : idx(IR, 1.8 + (i === 0 ? -0.6 : 0) + (i === 3 ? 0.8 : 0)));
      rc(img, x - 1, 27, 6, 3, (i, j) => idx(LS, 3.4 + (j === 0 ? 0.9 : 0) + (i === 5 ? 0.6 : i === 0 ? -0.6 : 0) - (j === 2 ? 1 : 0))); };
    T((x0, role) => { if (role === 'w' || role === 's') post(x0 + 2); if (role === 'e' || role === 's') post(x0 + 10); if (role === 'm' || role === 'c') bracket(x0 + 6); });
  }),
];
