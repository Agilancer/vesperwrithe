// The Ossuary Catacombs ledges, part a. Roster of the group (18 kinds, keys osp_):
//  held at the wall (13)
//   a  osp_loculus_lip        the lip of a loculus tier: pick-cut tufa shelf on rock-cut corbels, a child's loculus tiled flush in its face
//   a  osp_arcosolium_lid     an arcosolium's mensa: limestone lid slab over the rock-cut chest, its plaster front painted in panels
//   a  osp_tufa_shelf         a shelf of bedrock tufa left by the diggers: grey ash crust, pick scars, its underside swelling back
//   a  osp_bone_cornice       tufa coping (lit bevel, dark lip) over a femur rail and two courses of ends held dark, laid-bone corbels
//   a  osp_ossuary_stack      limestone ossuary chests side by side on a rock shelf: overhanging lids, a palm, an anchor, a chi-rho
//   a  osp_skull_cornice      tufa coping (lit bevel, dark lip), a course of skulls held dark between bone rails, stepped corbels
//   a  osp_pilgrim_landing    a worn limestone landing slab, pilgrims' scratched crosses and marks in its edge, rock-cut corbels
//   b  osp_fallen_block       a fallen block of the vault lodged on the broken stubs of its springers, packing chips, a femur jammed in
//   b  osp_lamp_niche_shelf   a tufa shelf with small lamp niches in its face, cold clay lamps in soot-black niches, rock corbels
//   b  osp_bone_balcony       a balcony of the brethren: tufa slab, a fascia of crossed femurs, stepped corbels of bone ends
//   b  osp_shoring_deck       diggers' shoring: plank deck on a ledger pinned to the rock, raking struts seated in a mortised corbel
//   b  osp_sarcophagus_row    a strigillated peperino sarcophagus on rock corbels: lid, 3 px S-strigils, a tabula, corner pilasters
//   b  osp_jack_arch          a flat arch of tufa voussoirs radiating from its skewbacks, a flat soffit, the key flush, on impost corbels
//  on chains (5, ENV.iron chains to eye plates at x 2..5 and W-6..W-3)
//   c  osp_chain_corona       a hanging corona: iron rims, a continuous band of strung vertebrae, flat-bottomed iron light-cups
//   c  osp_chain_lowering_board  the board the dead were let down on: two elm planks, iron end straps, cleats under
//   c  osp_chain_bier         a bier slung for lowering: boards, a rail, turned spindles, a bottom rail, corner irons
//   c  osp_chain_lamp_gantry  a riveted iron plate gantry, cold clay lamps seated in flat iron cups within its depth
//   c  osp_chain_bone_basket  a woven bone hurdle basket: rails of laid femurs, crossed shafts woven between, lashed with cord
import { mk, gl, rc, hash, idx, TF, TG, LM, CR, DP, HL, RU, DT, OC, GF, BW, BB, BC, OL, P, lift, variant, sup, sx, ends, bevel, tufaFace, picks, sqCorbel, stepCorbel,
  corbelAt, corbelPicks, boneEnd, femur, skull, marks, strokes } from './_plats_kit.mjs';

// the signs cut in the ossuaries' fronts (9 x 8, x a cut): a palm branch, an anchor, a chi-rho
const SIGNS = {
  palm: ['....x....', '..x.x.x..', '...xxx...', '.x..x..x.', '..x.x.x..', '...xxx...', '....x....', '....x....'],
  anchor: ['....x....', '...x.x...', '..xxxxx..', '....x....', '....x....', 'x...x...x', '.x..x..x.', '..xxxxx..'],
  chirho: ['....xx...', '....x.x..', '....xx...', '.x..x..x.', '..x.x.x..', '...xxx...', '..x.x.x..', '.x..x..x.'],
};
// a long bone laid along, seen side-on (w px, rows y..y+2): the shaft lit on its top row, a knuckle at each end a px proud above and
// below the shaft's line (rounded: the tip column only its middle row), a notch of shadow where knuckle meets shaft
function laidBone(img, x, y, w, R, b) {
  for (let i = 0; i < w; i++) { const tip = i === 0 || i === w - 1, e = i < 2 || i >= w - 2;
    if (tip) { P(img, x + i, y + 1, R, i ? b + 0.4 : b - 0.6); continue; }
    P(img, x + i, y, R, e ? b + 1 : b + 0.5); P(img, x + i, y + 1, R, e ? b + 0.2 : i === 2 || i === w - 3 ? b - 0.8 : b); P(img, x + i, y + 2, R, b - 1); }
}
// a sign incised in a stone face: each cut a step into the dark, its lower lip lit where the stroke turns; worn: about one cut in five
// only a shallow scratch, so the sign is there but never crisp
function incise(img, x, y, rows, R, seed) {
  rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) { if (row[i] !== 'x') continue; const worn = hash(i, j, seed) < 0.2;
    if (worn) lift(img, x + i, y + j, -1); else img.px(x + i, y + j, DP[1]);
    if (!worn && rows[j + 1]?.[i] !== 'x' && hash(i, j, seed + 1) < 0.6) P(img, x + i, y + j + 1, R, 1.6); } });
}
// a small kantharos painted in ochre (7 x 6) and a palm branch in green earth (5 x 8)
const KANTH = ['.a...a.', 'aabbbaa', '.abbba.', '..bbb..', '...b...', '..bbb..'];
const PALM = ['..g..', '.gGg.', 'g.G.g', '.gGg.', 'g.G.g', '.gGg.', '..G..', '..G..'];

export const ITEMS = [
  // 1 -- the lip of a loculus tier, walked along by the fossores: the shelf of rock over the graves, pick-cut, held on corbels left in
  // the rock that swell out of its soffit and round back into the wall; in the middle a child's loculus cut in the lip's own face,
  // sealed with two tiles bedded flush in lime (one cracked across): the face runs on over it, no slot, no frame
  mk('osp_loculus_lip', 'loculus tier lip: pick-cut tufa shelf on rock-cut corbels, a child\'s loculus tiled flush in its face', 22, OL, (img, n, W, T) => {
    bevel(img, W, TF, 5, 2);
    tufaFace(img, 0, W, 3, 12, 3, 11, { grey: 0.08 });
    for (let x = 0; x < W; x++) { P(img, x, 3, TF, 2.4); P(img, x, 11, TF, 1.4); }
    picks(img, 0, W, 4, 5, 1, 12, [4, 11]);
    T((x0, r, t) => { if (!sup(r)) return; const cx = sx(x0, r);
      if (r === 'c' || r === 's') { // two tiles, 5 x 6, in the plane of the face (no edge catches the light), the lime they were bedded
        // in squeezed out over their corners so the seal has no hard frame; the east tile cracked across
        for (const tx of [cx - 5, cx + 1]) for (let j = 0; j < 6; j++) for (let i = 0; i < 5; i++)
          img.px(tx + i, 4 + j, hash(i >> 1, j >> 1, 15 + (tx & 7)) < 0.3 ? idx(DT, 3) : idx(RU, 1));
        for (let j = 4; j < 10; j++) P(img, cx, j, LM, 0.2);                                                                    // the lime joint between
        for (const [i, j] of [[-5, 4], [-5, 9], [-4, 9], [5, 4], [5, 9], [-6, 6], [-6, 7], [6, 5], [6, 8], [-2, 10], [2, 3]]) P(img, cx + i, j, LM, 0.2);   // lime over the corners
        for (const [i, j] of [[2, 5], [3, 6], [3, 7], [4, 8]]) img.px(cx + i, j, idx(RU, 0));                                  // a crack across the east tile
      }
      corbelAt(img, x0, r, 12, 9, 12, 6, TF, 3, { cove: [2, 1], R2: TG, g: (dx, j) => j > 2 && j < 6 && dx > -4 && dx < 2 && hash(1, t, 17) < 0.6 });
      corbelPicks(img, cx, 12, 9, 13 + t);
    });
    ends(img, W, 1, 12);
  }),

  // 2 -- an arcosolium's mensa: a limestone lid slab over the chest cut in the rock, the chest's front plastered and painted in panels
  // (ochre frames, a dark red inner line), a kantharos in the middle panel, palm branches at the ends; rock corbels under
  mk('osp_arcosolium_lid', 'arcosolium mensa: limestone lid over a rock-cut chest, plaster front painted in panels', 28, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) [3, 1.4, 1, 0.6, 0.4, 0].forEach((t, y) => P(img, x, y, LM, t - (y && x === 0 ? 0.6 : 0)));
    for (let x = 0; x < W; x++) { const i = x & 15;
      for (let y = 6; y < 20; y++) { const flake = hash(i >> 1, y >> 1, 21) < 0.12 && y > 7;
        if (flake) { P(img, x, y, TF, 2.2); continue; }
        let c = idx(LM, hash(i >> 2, y >> 2, 22) < 0.3 ? 0.6 : 0.2);
        if ((i === 1 || i === 14) && y > 7 && y < 18) c = idx(OC, 2); else if ((y === 8 || y === 17) && i > 0 && i < 15) c = idx(OC, 2);
        else if ((i === 3 || i === 12) && y > 9 && y < 16) c = idx(RU, 1); else if ((y === 10 || y === 15) && i > 2 && i < 13) c = idx(RU, 1);
        if (y === 6) c = idx(LM, 0); img.px(x, y, c); }
      P(img, x, 20, TF, 2.6); P(img, x, 21, TF, 1.2); }
    ends(img, W, 6, 22);
    T((x0, r) => { if (!sup(r)) return;
      if (r === 'c' || r === 's') gl(img, x0 + 4, 10, KANTH.join('|'), { a: idx(OC, 2), b: idx(OC, 3) });
      else gl(img, x0 + 6, 9, PALM.join('|'), { g: idx(GF, 1), G: idx(GF, 2) });
      stepCorbel(img, sx(x0, r), 22, TF, 2.8, [12, 8], 3);
    });
  }),

  // 3 -- a shelf of the bedrock the diggers left standing: a grey crust of ash tuff on top, the tufa under it pick-scarred, its
  // underside swelling down in each bay and rounding back into the wall at the piers of rock that hold it
  mk('osp_tufa_shelf', 'bedrock tufa shelf: grey ash crust, pick scars, a swelling underside, rock piers', 18, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { P(img, x, 0, TG, 4); P(img, x, 1, TG, 3.4 - (x === 0 ? 1 : 0)); P(img, x, 2, TG, 2.2); }
    T((x0, r, t) => { const v = variant(t, n);
      for (let i = 0; i < 16; i++) { const x = x0 + i, bot = 10 + Math.round([1.4, 2.4, 1][v] * Math.sin((Math.PI * (i + 0.5)) / 16));
        tufaFace(img, x, x + 1, 3, bot, 3, 31, { grey: 0.12 }); P(img, x, bot - 1, TF, 2); P(img, x, bot, TF, 1.2); }
      picks(img, x0, x0 + 16, 3, 5, 1, 32 + v);
      if (!sup(r)) return; const cx = sx(x0, r);
      for (let j = 0; j < 7; j++) { const hw = j < 2 ? 6 : j < 4 ? 5 : 4; for (let i = -hw; i < hw; i++) { let tt = 2.8 + (i === hw - 1 ? 0.7 : i === -hw ? -0.7 : 0) - (j === 6 ? 1 : 0); P(img, cx + i, 11 + j, TF, tt); } }
      lift(img, cx - 2, 13, -2); lift(img, cx - 1, 13, -1); lift(img, cx - 2, 14, 1);
    });
    ends(img, W, 1, 18);
  }),

  // 4 -- a cornice the brethren built of bone: a tufa coping (the walk: a lit bevel, a black lip under it, a plain face), under it a
  // rail of femurs laid end to end, then two courses of long-bone ends in a black bed, all held a step darker than any bone wall it
  // runs along so the coping's light line and the lip carry it; a tufa bed course; corbelled out on courses of laid long bones
  mk('osp_bone_cornice', 'bone cornice: tufa coping with a lit bevel and a dark lip, a femur rail, two courses of ends, corbels of laid bones', 31, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { [6, 5, -1, 3.4, 2.8, 1.2].forEach((t, y) => (t < 0 ? img.px(x, y, HL[0]) : P(img, x, y, TF, t - (y && x === 0 ? 1 : 0))));
      for (let y = 6; y < 20; y++) img.px(x, y, HL[0]); }
    T((x0, r, t) => { const v = variant(t, n), R = v === 1 ? BB : BW;
      femur(img, x0, 6, 16, R, 1.7);
      [['knee', 0], ['ball', 6], ['shaft', 11]].forEach(([k, i]) => boneEnd(img, x0 + i, 12, k, R, 1.4));
      [['ball', 1], ['knee', 6], ['shaft', 12]].forEach(([k, i], q) => boneEnd(img, x0 + i, 16, k, q === 2 && v ? BB : BW, 1.2));
      for (let i = 0; i < 16; i++) { P(img, x0 + i, 20, TF, 2.8); P(img, x0 + i, 21, TF, 1.2); }
      if (!sup(r)) return; const cx = sx(x0, r);
      // corbelled out on three courses of long bones laid along the wall (seen side-on, so never like the ends of a bone wall), each
      // course shorter than the one above, in a black bed
      [[14, 0], [10, 3], [6, 6]].forEach(([w, dy], c) => { const xa = cx - (w >> 1), y = 22 + dy; rc(img, xa, y, w, 3, HL[0]); laidBone(img, xa, y, w, BW, 2.7 - c * 0.15); });
    });
    ends(img, W, 3, 22, -1, 0.4);
  }),

  // 5 -- limestone ossuary chests set side by side on a shelf of the rock, one to a tile: flat lids (the walk) a px proud of the chests
  // at both ends, a black slot between two chests; the end chests and the middle one bear a sign cut in their fronts (a palm, an
  // anchor, a chi-rho) in worn strokes, the others a plain sunk panel; rock-cut corbels swelling out of the shelf's soffit
  mk('osp_ossuary_stack', 'limestone ossuary chests on a rock shelf: overhanging lids, a palm, an anchor, a chi-rho, rock-cut corbels', 30, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15, gap = i === 15 || (i === 0 && x > 0);
      [3, 1.6, 1.2, 0.4].forEach((t, y) => P(img, x, y, LM, t - (y && x === 0 ? 0.6 : 0) - (y > 0 && i === 15 ? 1 : 0)));
      for (let y = 4; y < 16; y++) { if (gap) { img.px(x, y, y < 6 ? DP[0] : HL[1]); continue; }
        let t = 0.8 + (hash(i >> 2, y >> 2, 51) < 0.3 ? -0.4 : 0); if (y === 4) t = 0; else if (y === 15) t = 0.3; else if (i === 14) t += 0.6; else if (i === 1 || x === 0) t -= 0.4;
        P(img, x, y, LM, t); }
      P(img, x, 16, TF, 3.6); for (let y = 17; y < 21; y++) tufaFace(img, x, x + 1, y, y + 1, 2.6, 52); P(img, x, 21, TF, 1.2); }
    T((x0, r, t) => { const sign = r === 'w' ? 'palm' : r === 'e' ? 'anchor' : r === 'c' || r === 's' ? 'chirho' : null;
      if (sign) incise(img, x0 + 3, 6, SIGNS[sign], LM, 53 + t);
      else for (let y = 6; y < 14; y++) for (let i = 3; i < 13; i++) { const tt = y === 6 || i === 12 ? 0 : y === 13 || i === 3 ? 1.4 : 0.5; if (y === 6 || y === 13 || i === 3 || i === 12 || hash(i, y, 54 + t) < 0.9) P(img, x0 + i, y, LM, tt); }
      if (!sup(r)) return;
      corbelAt(img, x0, r, 22, 8, 12, 6, TF, 3, { cove: [2, 1] }); corbelPicks(img, sx(x0, r), 22, 8, 55 + t);
    });
    ends(img, W, 1, 22);
  }),

  // 6 -- a cornice with a course of skulls: a tufa coping (a lit bevel, a black lip, a plain face), a thin rail of long-bone shafts, the
  // skulls laid side by side as a course in a black bed, held a step under any skull band they run along (dim, the sockets black),
  // another rail, a bed of tufa; stepped rock corbels
  mk('osp_skull_cornice', 'skull cornice: tufa coping with a lit bevel and a dark lip, a course of skulls between bone rails, stepped corbels', 32, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15;
      [6, 5, -1, 3.2, 1.2].forEach((t, y) => (t < 0 ? img.px(x, y, HL[0]) : P(img, x, y, TF, t - (y && x === 0 ? 1 : 0))));
      for (const y of [5, 15]) { const knob = i === 15 || i === 0; P(img, x, y, BW, knob ? 1.8 : 2.4); P(img, x, y + 1, BW, knob ? 0.8 : 1.2); }
      for (let y = 7; y < 15; y++) img.px(x, y, HL[0]);
      P(img, x, 17, TF, 2.6); P(img, x, 18, TF, 1.2); }
    T((x0, r, t) => { const v = variant(t, n);
      skull(img, x0, 7, { b: 1.7, R: v === 1 ? BB : BW, crack: v === 0 && r === 'm' }); skull(img, x0 + 8, 7, { b: 1.4, R: v === 1 ? BW : BB, crack: r === 'c' });
      if (sup(r)) stepCorbel(img, sx(x0, r), 19, TF, 2.8, [12, 9, 6], 4);
    });
    ends(img, W, 3, 19, -1, 0.4);
  }),

  // 7 -- the landing at a stair's head, worn hollow by pilgrims' feet: a limestone slab, its edge scratched with their crosses and
  // marks (in the end and middle frames), a bed of tufa, corbels left in the rock when the stair was cut, rounding back into the wall
  mk('osp_pilgrim_landing', 'pilgrims\' landing: worn limestone slab, scratched crosses and marks, rock-cut corbels', 22, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15, worn = i > 3 && i < 11;
      [3, worn ? 1.4 : 1.2, 0.8, 0.6, 0.6, 0.6, 0.4, 0].forEach((t, y) => P(img, x, y, LM, t + (y > 2 && y < 7 && hash(i >> 2, y >> 1, 71) < 0.3 ? 0.6 : 0)));
      P(img, x, 8, TF, 2.4); P(img, x, 9, TF, 1.2); }
    ends(img, W, 1, 10);
    T((x0, r, t) => { if (!sup(r)) return; const S = (x, y) => img.px(x0 + x, y, DP[1]), L = (x, y) => P(img, x0 + x, y, LM, 1.2);
      if (r === 'c' || r === 's') { for (let y = 3; y < 8; y++) S(7, y); for (let x = 5; x < 10; x++) S(x, 4); L(8, 7); L(10, 5); S(3, 4); S(3, 5); S(2, 5); S(12, 3); S(12, 4); S(13, 5); }   // a cross, a tau, a stroke
      else strokes(img, x0 + (r === 'w' ? 2 : 3), 4, 10, 1, DP[1], idx(LM, 1), 72 + t);
      corbelAt(img, x0, r, 10, 11, 12, 5, TF, 3, { cove: [2, 1, 1], R2: TG, g: (dx, j) => j > 4 && j < 8 && dx >= 0 });
      corbelPicks(img, sx(x0, r), 10, 11, 73 + t);
    });
  }),
];
