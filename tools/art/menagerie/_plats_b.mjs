// The Menagerie's ledges, part b (roster in _plats_a.mjs): six more held kinds, each on its own support in its end frames.
import { mk, hash, P, lift, alt, bevel, ends, boardFace, gritFace, rivet, band, endsT, span, upright, along, GR, DP, IR, WD, OC, GB, LT, GL, GD, OL } from './_plats_kit.mjs';

export const ITEMS = [
  // 8 -- a feeding platform: a plank deck shod along its edge with an iron flat (the keepers' forks and barrows wore it); at its ends
  // three baulks stacked, each a little longer than the one on it, spiked together, their sawn ends to the open side
  mk('mnp_feed_platform', 'feeding platform: iron-shod plank deck on stacked baulks at its ends', 20, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) [5, 4, 3, 1].forEach((tt, j) => P(img, x, j, IR, tt));
    boardFace(img, W, 4, 9, WD, 2.8, 81, (x, y) => (y === 6 ? -1 : y === 8 ? -0.8 : 0));
    for (let x = 0; x < W; x++) P(img, x, 9, DP, 0);
    T((x0, r, t) => { const a = alt(t, n); if (a < 2 || r === 'c') { P(img, x0 + (a ? 4 : 11), 5, IR, 3.6); P(img, x0 + (a ? 4 : 11), 7, IR, 3); } if (r === 'c') for (let y = 4; y < 9; y++) P(img, x0 + 15, y, WD, 0.6); });
    endsT(T, (x0, r, cx, d) => { const [a, b] = span(x0, r);
      // three baulks stacked, each a little longer than the one on it, their sawn ends to the open side
      [[10, 13, 4], [13, 16, 2], [16, 20, 0]].forEach(([y0, y1, inset]) => { const x0b = d > 0 ? a + inset : a, x1b = d < 0 ? b - inset : d > 0 ? b : b - inset;
        const xa = r === 's' ? a + (inset >> 1) : x0b, xb = r === 's' ? b - (inset >> 1) : x1b; along(img, xa, xb, y0, y1, WD, 2 + (y0 === 13 ? 0.4 : 0));
        const ex = d > 0 ? xa : xb - 1; for (let y = y0; y < y1; y++) { P(img, ex, y, WD, y === y0 ? 3.4 : 1.6); P(img, ex + (d > 0 ? 1 : -1), y, WD, y === y0 ? 3 : 2.6); } });
      P(img, cx, 11, IR, 4.4); P(img, cx - 2, 14, IR, 4.4); });
    ends(img, W, 4, 9);
  }),

  // 9 -- a kennel-run roof: one long gritstone flag, a 2 px lit bevel and a dark lip, its face a step darker than the walls; at its
  // ends dressed ashlar piers, two courses, the upper stone whole, the lower in two
  mk('mnp_kennel_roof', 'kennel-run roof: a gritstone flag with a lit bevel on dressed ashlar piers', 18, OL, (img, n, W, T) => {
    bevel(img, W, GR, 4.6, 1.2);
    gritFace(img, W, 3, 10, GR, 2, 7);
    for (let x = 0; x < W; x++) { P(img, x, 9, GR, 1); P(img, x, 10, DP, 0); }
    endsT(T, (x0, r, cx) => { const [a, b] = span(x0, r), jx = cx + (r === 'e' ? -2 : 1);
      for (let y = 11; y < 18; y++) for (let x = a; x < b; x++) { const course = y < 14 ? 0 : 1, top = y === 11 || y === 15, foot = y === 13 || y === 17, joint = y === 14 || (course === 1 && x === jx);
        P(img, x, y, GR, joint ? 1 : top ? 3.6 : foot ? 1.6 : x === b - 1 || (course === 1 && x === jx - 1) ? 3.2 : x === a || (course === 1 && x === jx + 1) ? 1.8 : 2.4); } });
    ends(img, W, 3, 10);
  }),

  // 10 -- the hayloft's edge: loft boards, the straw pressed into the joint along their nosing, the bressummer under them; at its ends
  // the girders that carry it, cut off square and seated in dark mortises in the wall, their end grain to us
  mk('mnp_hayloft_edge', 'hayloft edge: loft boards, straw in the nosing, the bressummer on girder ends in dark wall mortises', 22, OL, (img, n, W, T) => {
    bevel(img, W, WD, 4.2, 1.4);
    for (let x = 0; x < W; x++) { const i = x & 15; P(img, x, 3, OC, 2.4 + ((i * 7) % 5 < 2 ? 0.8 : 0)); P(img, x, 4, OC, (i * 3) % 7 < 3 ? 1.4 : 2); }
    boardFace(img, W, 5, 13, WD, 2.4, 101);
    for (let x = 0; x < W; x++) P(img, x, 13, DP, 0);
    T((x0, r, t) => { if (alt(t, n) === 1) { P(img, x0 + 6, 8, WD, 0.6); P(img, x0 + 7, 8, WD, 0.6); P(img, x0 + 7, 9, WD, 3.4); } });
    endsT(T, (x0, r, cx) => { const [a, b] = span(x0, r);
      for (let y = 14; y < 22; y++) for (let x = a + 1; x < b - 1; x++) P(img, x, y, DP, 0);
      const gx = a + 2, gw = b - a - 4, ox = gx + gw / 2 - 0.5, oy = 18;
      for (let y = 15; y < 22; y++) for (let x = gx; x < gx + gw; x++) { const rr = Math.hypot(x - ox, (y - oy) * 1.3), e = x === gx + gw - 1 || y === 15;
        P(img, x, y, WD, e ? 3.4 : x === gx || y === 21 ? 1.2 : rr < 1.2 ? 1.4 : Math.round(rr) % 2 ? 2.2 : 2.8); }
      for (let k = 0; k < 3; k++) P(img, Math.round(ox) + 1 + k, 18 - (k >> 1), WD, 0.6); });
    ends(img, W, 3, 13);
  }),

  // 11 -- the tamer's pedestal: a moulded cap, a dull gilt roll, the drum's band painted in ochre and dull blue widths, a lower gilt
  // roll; at its ends the drum is carried down, painted, to a gilt base moulding on the frame's foot
  mk('mnp_pedestal_top', "tamer's pedestal: moulded cap, gilt rolls, a painted drum band, the drum carried down to a gilt base", 20, OL, (img, n, W, T) => {
    bevel(img, W, WD, 4.4, 1.6);
    for (let x = 0; x < W; x++) { const i = x & 15; P(img, x, 3, GD, 1.6); P(img, x, 4, GD, 0.8);
      for (let y = 5; y < 11; y++) { const blue = ((i + 2) & 15) < 8; P(img, x, y, blue ? GL : OC, (blue ? 0.8 : 1.6) + (y === 5 ? 0.6 : y === 10 ? -0.6 : 0) + (((i + 2) & 7) === 7 ? 0.4 : 0)); }
      P(img, x, 11, GD, 1.4); P(img, x, 12, GD, 0.6); P(img, x, 13, DP, 0); }
    endsT(T, (x0, r) => { const [a, b] = span(x0, r);
      for (let y = 13; y < 18; y++) for (let x = a; x < b; x++) { const i = x - a; P(img, x, y, i < 2 || i > b - a - 3 ? WD : OC, i < 2 || i > b - a - 3 ? (i === 0 ? 1 : i === b - a - 1 ? 3 : 2) : 1.4 + (y === 13 ? -0.6 : 0) + (i === b - a - 4 ? 0.5 : 0)); }
      for (let x = a; x < b; x++) { P(img, x, 18, GD, x === b - 1 ? 2.4 : 1.6); P(img, x, 19, GD, 0.6); } });
    ends(img, W, 3, 13);
  }),

  // 12 -- the trapeze platform: a padded board (leather over horsehair, buttoned in a staggered line), the ash board under it; at
  // its ends an ash pole with an iron collar under the board, one iron brace from the pole into the run, its foot in a floor flange
  mk('mnp_trapeze_stand', 'trapeze platform: a padded board on ash, ash poles with one iron brace each, floor flanges', 20, OL, (img, n, W, T) => {
    bevel(img, W, LT, 4.2, 2);
    for (let x = 0; x < W; x++) { const i = x & 15; P(img, x, 3, LT, 3); P(img, x, 4, LT, 2.4); P(img, x, 5, LT, 1.4); if (i === 4) P(img, x, 3, LT, 1.4); if (i === 12) P(img, x, 4, LT, 1.4);
      [3.4, 2.6, 2.4, 1.2].forEach((tt, j) => P(img, x, 6 + j, WD, tt)); P(img, x, 10, DP, 0); }
    endsT(T, (x0, r, cx, d) => { const [a, b] = span(x0, r), dd = d || 1;
      upright(img, cx - 1, 11, 18, 3, WD, 2.4);
      for (let i = -2; i <= 2; i++) { P(img, cx + i, 11, IR, i === 2 ? 4 : 3); P(img, cx + i, 12, IR, 1.6); }
      for (let k = 0; k < 5; k++) { const x = cx + dd * (2 + k), y = 16 - k; P(img, x, y, IR, 3); P(img, x, y + 1, IR, 1.6); }
      along(img, a + 2, b - 2, 18, 20, IR, 2.2); P(img, a + 3, 19, IR, 4); P(img, b - 4, 19, IR, 4); });
    ends(img, W, 3, 10);
  }),

  // 13 -- a bale stack: straw bales end-on along a plank (one to a frame, each tied twice at its own places); at the ends the plank
  // rests on bales stacked to the floor of the frame
  mk('mnp_bale_stack', 'bale stack: straw bales end-on on a plank, the plank on bales stacked at its ends', 24, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { P(img, x, 0, OC, 3); P(img, x, 1, OC, 2.6); }
    const bale = (x0, y0, y1, a, sd) => { const ties = a === 1 ? [3, 11] : a === 0 ? [4, 10] : [5, 12];
      for (let y = y0; y < y1; y++) for (let i = 0; i < 16; i++) { const x = x0 + i, cut = hash(i >> 1, y, sd + a) < 0.3, gap = (i === 15 || i === 0) && y > y0 && y < y1 - 1;
        P(img, x, y, OC, gap ? 0.6 : y === y1 - 1 ? 1 : 2 - (cut ? 0.7 : 0) + (i === 14 ? 0.5 : 0) + (y === y0 ? 0.4 : 0)); }
      for (const tx of ties) for (let y = y0; y < y1; y++) P(img, x0 + tx, y, GB, y === y0 ? 1.6 : 1); };
    T((x0, r, t) => { bale(x0, 2, 14, alt(t, n), 131); for (let i = 0; i < 16; i++) { P(img, x0 + i, 14, WD, 3); P(img, x0 + i, 15, WD, (i & 7) === 7 ? 0.6 : 2); P(img, x0 + i, 16, WD, 1); } });
    endsT(T, (x0, r) => { bale(x0, 17, 24, r === 'e' ? 1 : 0, 151); });
    ends(img, W, 2, 17);
  }),
];
