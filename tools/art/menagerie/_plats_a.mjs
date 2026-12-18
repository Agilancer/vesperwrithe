// The Menagerie's ledges, part a. Roster of the group (18 kinds, keys mnp_). Every held kind stands on its OWN support, drawn in the
// end frames (and the single frame) only and landing on the frame's bottom row; the middle frames carry the body alone, so a run
// repeats cleanly on 16 and the single frame is flat-bottomed.
//  held (13)
//   a  mnp_cage_roof         a cage row's roof: an iron-capped deck over a moulded iron cornice; the cage's corner posts on sole plates
//   a  mnp_tier_bench        a ring-tier bench: the seat, its painted apron; the bench's boarded ends closed down to a kick board
//   a  mnp_wagon_roof        a beast wagon's eave: tarred boards, a red fascia with its scroll, rafter feet, over the wagon's top rail
//   a  mnp_keeper_gallery    the keeper's gallery: oak deck and edge beam; oak brackets (arm and solid curved spandrel) on iron wall plates
//   a  mnp_pit_coping        a bear-pit coping: bullnose gritstone, clawed; boulder piers in clay on a levelling stone
//   a  mnp_perch_beam        an aviary perch: an ash pole squared on top; at its ends a lashed timber saddle on a stem in an iron socket
//   a  mnp_stockade_walk     the stockade walk: a muck-caked deck on a stringer; squared posts with pegged knee braces on a sill
//   b  mnp_feed_platform     a feeding platform: an iron-shod plank deck; at its ends three baulks stacked, stepping out
//   b  mnp_kennel_roof       a kennel-run roof: a gritstone flag; dressed ashlar piers of two courses at its ends
//   b  mnp_hayloft_edge      the hayloft's edge: loft boards, straw in the nosing, the bressummer; girder ends in dark wall mortises
//   b  mnp_pedestal_top      the tamer's pedestal: a moulded cap, gilt rolls, a painted drum; the drum carried down to a gilt base
//   b  mnp_trapeze_stand     the trapeze platform: a padded board on ash; at its ends an ash pole, a collar, one iron brace, a floor flange
//   b  mnp_bale_stack        a bale stack: straw bales end-on on a plank, the plank carried on bales stacked at its ends
//  on chains (5, ENV.iron chains to eye plates at x 2..5 and W-6..W-3)
//   c  mnp_chain_cage_floor      a hoisted cage's floor: iron flats framing a plank floor, corner irons, a riveted kerb
//   c  mnp_chain_trapeze_board   the trapeze bar's board: a padded ash board bound in leather, iron end caps
//   c  mnp_chain_feed_cradle     a feeding cradle: a slatted hay rack, rails top and bottom, hay showing between the slats
//   c  mnp_chain_lift            a chained lift platform: a thick plank deck on an iron frame, braces under it, a flat sole
//   c  mnp_chain_birdcage_gallery  a bird-cage gallery: a bronze walking ring over a pierced frieze of scrolls, a bronze rim
import { mk, hash, P, lift, alt, bevel, ends, boardFace, gritFace, rivet, band, endsT, span, upright, along, GR, LS, DP, IR, RU, WD, OC, GB, DT, BK, GL, GD, CP, OL } from './_plats_kit.mjs';

export const ITEMS = [
  // 1 -- a cage row's roof: the iron cap over the deck boards, a moulded iron cornice; at the ends the cage's corner posts, collared
  // under the cornice, standing on bolted sole plates
  mk('mnp_cage_roof', 'cage row roof: iron-capped deck over a moulded iron cornice, corner posts on bolted sole plates', 20, OL, (img, n, W, T) => {
    bevel(img, W, IR, 4.4, 1.4);
    boardFace(img, W, 3, 7, WD, 2.4, 11);
    for (let x = 0; x < W; x++) { [1, 3.4, 2.6, 2, 1].forEach((t, j) => P(img, x, 7 + j, IR, t)); P(img, x, 12, DP, 0); }
    T((x0, r, t) => { const a = alt(t, n); if (a < 2) rivet(img, x0 + (a ? 5 : 11), 9, IR, 3); if (a === 0) P(img, x0 + 3, 11, RU, 1.6); });
    endsT(T, (x0, r, cx) => { const [a, b] = span(x0, r); upright(img, cx - 3, 13, 17, 6, IR, 2.4);
      for (let i = -4; i < 4; i++) { P(img, cx + i, 13, IR, i === 3 ? 4 : 3.4); P(img, cx + i, 14, IR, i === 3 ? 2.4 : 1.4); }
      along(img, a, b, 17, 20, IR, 2.2); P(img, a + 2, 18, IR, 4.4); P(img, b - 3, 18, IR, 4.4); P(img, cx - 2, 16, RU, 1.4); });
    ends(img, W, 3, 12);
  }),

  // 2 -- a bench of the ring's tiers: the seat board, its apron painted in ochre and dull blue panels; the bench's ends boarded shut
  // down to a kick board, two boards and a ledge
  mk('mnp_tier_bench', 'ring tier bench: seat board, ochre and dull blue apron, the bench ends boarded down to a kick board', 18, OL, (img, n, W, T) => {
    bevel(img, W, WD, 4.4, 1.4);
    for (let x = 0; x < W; x++) { P(img, x, 3, WD, 3); P(img, x, 4, WD, 1); P(img, x, 10, DP, 0); }
    T((x0, r, t) => { const blue = (t % 2 === 1) !== (r === 'c'); for (let x = x0; x < x0 + 16; x++) for (let y = 5; y < 10; y++) { const i = x - x0, edge = i === 0 || i === 15 || y === 5 || y === 9;
        if (edge) P(img, x, y, WD, y === 5 ? 2.4 : 1.4); else if (y === 8 && hash(i, t, 21) < 0.4) P(img, x, y, WD, 2); else P(img, x, y, blue ? GL : OC, blue ? 0.8 : 1.8 + (i === 14 ? 0.6 : 0)); } });
    endsT(T, (x0, r, cx) => { const [a, b] = span(x0, r), jx = cx + (r === 'w' ? 1 : 0);
      for (let y = 10; y < 18; y++) for (let x = a; x < b; x++) P(img, x, y, WD, y >= 15 ? (y === 15 ? 2.4 : y === 17 ? 0.6 : 1.4) : x === jx ? 0.6 : x === jx + 1 || x === b - 1 ? 3 : x === a ? 1.4 : 2.2 - (hash(x, y >> 1, 23) < 0.2 ? 0.7 : 0));
      P(img, a + 2, 12, IR, 4); P(img, b - 3, 12, IR, 4); });
    ends(img, W, 3, 10);
  }),

  // 3 -- a beast wagon's eave: tarred boards with a lit drip edge, the fascia painted red with a running scroll in dull gold, the
  // rafter feet in the shadow of the eave, the wagon's top rail under them; at the ends the wagon's corner posts, iron-strapped
  mk('mnp_wagon_roof', "beast wagon eave: tarred boards, a red fascia with a gilt scroll, rafter feet, the wagon's top rail, corner posts", 18, OL, (img, n, W, T) => {
    bevel(img, W, DT, 3.6, 0.6);
    for (let x = 0; x < W; x++) { const i = x & 15, sy = 5 + Math.round(1.4 * Math.sin((6.2832 * i) / 16));
      for (let y = 3; y < 10; y++) P(img, x, y, CP, y === 3 ? 2.8 : y === 9 ? 1 : 2); P(img, x, sy + 1, GD, 2); if ((i & 7) === 3) P(img, x, sy + 1 + (sy > 5 ? -1 : 1), GD, 1.4); P(img, x, 10, DT, 0);
      P(img, x, 11, DP, 0); P(img, x, 12, DP, 0.6); [3.4, 2.6, 2.4, 1.6, 0].forEach((t, j) => P(img, x, 13 + j, j === 4 ? DP : WD, (j === 4 ? 1 : t) - (j > 0 && j < 4 && hash(x >> 2, j, 31) < 0.2 ? 0.7 : 0))); }
    T((x0) => { for (const i of [3, 11]) { P(img, x0 + i, 11, WD, 2); P(img, x0 + i + 1, 11, WD, 3); P(img, x0 + i, 12, WD, 1.4); P(img, x0 + i + 1, 12, WD, 2.4); } });
    endsT(T, (x0, r, cx) => { upright(img, cx - 2, 11, 18, 5, WD, 2.4); for (let y = 11; y < 18; y++) P(img, cx - 2, y, WD, 1); band(img, cx - 2, 14, 16, 5, IR, 2.4); P(img, cx, 14, IR, 4.4); });
    ends(img, W, 3, 18);
  }),

  // 4 -- the keeper's gallery: an oak deck, the edge beam with its long grain and a pegged scarf; at the ends oak brackets (an arm
  // under the beam and a solid curved spandrel) bolted to iron wall plates that run down to the frame's foot
  mk('mnp_keeper_gallery', "keeper's gallery: oak deck and edge beam on oak brackets bolted to iron wall plates", 22, OL, (img, n, W, T) => {
    bevel(img, W, WD, 4.8, 0.4); for (let x = 0; x < W; x++) P(img, x, 2, DP, 1);
    boardFace(img, W, 3, 9, WD, 3, 41, (x, y) => (y === 5 ? 0.6 : y === 8 ? -0.8 : 0));
    for (let x = 0; x < W; x++) P(img, x, 9, DP, 0);
    T((x0, r) => { if (r === 'c') { for (let y = 3; y < 9; y++) P(img, x0 + 7 + (y > 5 ? 1 : 0), y, WD, 1); P(img, x0 + 4, 5, WD, 4); P(img, x0 + 12, 6, WD, 4); } });
    endsT(T, (x0, r, cx, d) => { const dd = d || 1, px = r === 'w' ? x0 + 1 : r === 'e' ? x0 + 11 : x0 + 6;
      if (r === 's') along(img, x0, x0 + 16, 19, 22, IR, 2);
      upright(img, px, 10, r === 's' ? 19 : 22, 4, IR, 2); P(img, px + 1, 12, IR, 4.4); P(img, px + 1, 18, IR, 4.4);
      const root = dd > 0 ? px + 4 : px - 1, L = 10;
      for (let j = 0; j < 9; j++) { const len = Math.round(L * Math.sqrt(Math.max(0, 1 - (j / 9) ** 2)) * (j < 2 ? 1 : 0.95)); for (let k = 0; k < len; k++) { const x = root + dd * k, edge = k === len - 1;
          P(img, x, 10 + j, WD, j === 0 ? 3.4 : edge ? (dd > 0 ? 3.4 : 1.4) : j === 1 ? 2.6 : 2.2 - (k % 5 === 2 && j > 2 ? 0.6 : 0)); } }
      P(img, root + dd * 2, 12, IR, 4.4); });
    ends(img, W, 3, 10);
  }),

  // 5 -- a bear-pit coping: bullnose gritstone, a 2 px lit bevel and a dark lip, its face a step darker than the pit wall, clawed in
  // threes; at the ends rough boulder piers bedded in clay on one long levelling stone
  mk('mnp_pit_coping', 'bear-pit coping: bullnose gritstone, claw scores, boulder piers in clay on a levelling stone', 20, OL, (img, n, W, T) => {
    bevel(img, W, GR, 4.6, 1);
    gritFace(img, W, 3, 10, GR, 2.2, 3);
    for (let x = 0; x < W; x++) { P(img, x, 3, GR, 3); P(img, x, 9, GR, 1); P(img, x, 10, DP, 1); }
    T((x0, r) => { if (r === 'c' || r === 's') for (let y = 3; y < 10; y++) P(img, x0 + 15, y, GR, 0.6);
      if (r === 'w' || r === 'c') for (let k = 0; k < 3; k++) for (let j = 0; j < 4; j++) { const x = x0 + 5 + k * 2 + (j >> 1), y = 4 + j; lift(img, x, y, -2); lift(img, x + 1, y, 1); } });
    endsT(T, (x0, r, cx) => { const [a, b] = span(x0, r);
      for (let y = 11; y < 17; y++) for (let x = a; x < b; x++) P(img, x, y, DT, y === 11 ? 0.6 : 1.4);
      const stones = r === 'e' ? [[a + 4, 13.5, 4, 2.6, 2.4], [a + 11, 14, 3.6, 2.8, 2]] : [[a + 4, 14, 3.6, 2.8, 2], [a + 11, 13.5, 4.2, 2.6, 2.4]];
      for (const [sx0, sy0, rx, ry, t] of stones) for (let y = 11; y < 17; y++) for (let x = a; x < b; x++) { const u = (x + 0.5 - sx0) / rx, v = (y + 0.5 - sy0) / ry; if (u * u + v * v > 1) continue;
        P(img, x, y, GR, t + (v < -0.4 && u > -0.3 ? 1 : v > 0.5 || u < -0.7 ? -1 : 0)); }
      along(img, a, b, 17, 20, GR, 2.4); P(img, a + 6, 18, GR, 1.4); P(img, a + 7, 18, GR, 1.4); });
    ends(img, W, 3, 10);
  }),

  // 6 -- an aviary perch: an ash pole squared off on top for the walk, its round belly in bark; at the ends a timber saddle cupping the
  // pole, lashed over it with cord, on a stem let into an iron socket on a bolted plate
  mk('mnp_perch_beam', 'aviary perch: an ash pole on lashed timber saddles, their stems in iron sockets on bolted plates', 16, OL, (img, n, W, T) => {
    bevel(img, W, WD, 4.6, 2.4);
    for (let x = 0; x < W; x++) { const i = x & 15; P(img, x, 3, BK, 3); P(img, x, 4, BK, 2.4 - ((i * 5) % 11 < 2 ? 1 : 0)); P(img, x, 5, BK, 1.6); P(img, x, 6, BK, 0.6); }
    T((x0, r, t) => { if (alt(t, n) === 1) { P(img, x0 + 6, 4, BK, 0); P(img, x0 + 7, 4, BK, 3.4); } });
    endsT(T, (x0, r, cx) => { const [a, b] = span(x0, r);
      for (let j = 0; j < 3; j++) for (let i = -5 + j; i <= 4 - j; i++) P(img, cx + i, 5 + j, WD, j === 0 ? (i > 2 ? 3.4 : 2.6) : i === 4 - j ? 3 : i === -5 + j ? 1 : 2);
      for (let k = 0; k < 3; k++) for (let y = 2; y < 7; y++) P(img, cx - 2 + k * 2, y, OC, y === 2 ? 3 : 2 - (y === 6 ? 0.6 : 0));
      upright(img, cx - 1, 8, 12, 3, WD, 2.2);
      for (let i = -3; i <= 3; i++) for (let y = 11; y < 13; y++) P(img, cx + i, y, IR, y === 11 ? (i === 3 ? 4 : 3.4) : i === 3 ? 2.6 : 1.6);
      along(img, a, b, 13, 16, IR, 2); P(img, a + 2, 14, IR, 4.4); P(img, b - 3, 14, IR, 4.4); });
    ends(img, W, 3, 7);
  }),

  // 7 -- the stockade walk: deck planks caked with trodden muck on a stringer; at the ends squared posts under the stringer, an iron
  // strap at the head, a pegged knee brace into the run, the post's foot tenoned into a sill
  mk('mnp_stockade_walk', 'stockade walk: muck-caked plank deck on a stringer, squared posts with knee braces on a sill', 22, OL, (img, n, W, T) => {
    bevel(img, W, DT, 4.2, 0.4); for (let x = 0; x < W; x++) P(img, x, 2, WD, 0);
    boardFace(img, W, 3, 8, WD, 2.2, 71, (x, y) => (y === 6 ? -1.2 : 0));
    for (let x = 0; x < W; x++) P(img, x, 8, DP, 0);
    T((x0, r, t) => { if (alt(t, n) === 0) { P(img, x0 + 10, 4, IR, 3.4); P(img, x0 + 10, 6, IR, 3); } else if (alt(t, n) === 1) { P(img, x0 + 3, 5, IR, 3.4); } });
    endsT(T, (x0, r, cx, d) => { const [a, b] = span(x0, r), dd = d || 1;
      upright(img, cx - 2, 9, 19, 5, WD, 2.2); band(img, cx - 3, 9, 12, 7, IR, 2.2); P(img, cx, 10, IR, 4.4);
      for (let k = 0; k < 6; k++) { const x = cx + dd * (3 + k), y = 16 - k; P(img, x, y, WD, 2.6); P(img, x, y - 1, WD, dd > 0 ? 3.4 : 2.6); P(img, x, y + 1, WD, 1.2); }
      P(img, cx + dd * 4, 14, WD, 0.6);
      along(img, a, b, 19, 22, WD, 2); });
    ends(img, W, 3, 9);
  }),
];
