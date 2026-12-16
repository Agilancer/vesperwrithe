// The Ossuary Catacombs ledges, part a. Roster of the group (18 kinds, keys osp_):
//  held at the wall (13)
//   a  osp_loculus_lip        the lip of a loculus tier: pick-cut tufa shelf on rock piers, a child's loculus sealed with tiles
//   a  osp_arcosolium_lid     an arcosolium's mensa: limestone lid slab over the rock-cut chest, its plaster front painted in panels
//   a  osp_tufa_shelf         a shelf of bedrock tufa left by the diggers: grey ash crust, pick scars, its underside swelling back
//   a  osp_bone_cornice       tufa coping on a rail of femurs laid end to end, two courses of bone ends, corbels of ends
//   a  osp_ossuary_stack      limestone ossuary chests side by side on a rock shelf: lids, sunk panels, a carved wheel, a tabula
//   a  osp_skull_cornice      tufa coping, a course of skulls between two bone rails, stepped rock corbels
//   a  osp_pilgrim_landing    a worn limestone landing slab, pilgrims' scratched crosses and marks in its edge, stepped rock piers
//   b  osp_fallen_block       a fallen block of the vault wedged on a heap of rubble, its face split, a femur in the heap
//   b  osp_lamp_niche_shelf   a tufa shelf with small lamp niches in its face, unlit clay lamps, soot fans over them
//   b  osp_bone_balcony       a balcony of the brethren: tufa slab, a fascia of crossed femurs, corbels of bundled long bones
//   b  osp_shoring_deck       diggers' shoring: plank deck on a header, posts with knee braces to sole blocks in the rock
//   b  osp_sarcophagus_row    a strigillated limestone sarcophagus on rock corbels: lid, S-flutes, a tabula, corner pilasters
//   b  osp_jack_arch          a flat arch of splayed tufa voussoirs under a coping course (8 px courses), one slipped, on imposts
//  on chains (5, ENV.iron chains to eye plates at x 2..5 and W-6..W-3)
//   c  osp_chain_corona       a hanging corona: iron rims, a band of vertebrae strung between them, iron light-cups (empty)
//   c  osp_chain_lowering_board  the board the dead were let down on: two elm planks, iron end straps, cleats under
//   c  osp_chain_bier         a bier slung for lowering: boards, a rail, turned spindles, a bottom rail, corner irons
//   c  osp_chain_lamp_gantry  an iron lattice gantry, small unlit clay lamps hung on hooks under it
//   c  osp_chain_bone_cage    a lidded iron cage of gathered bones: plank lid, bars, a band, bones packed inside
import { mk, gl, rc, hash, idx, TF, TG, LM, CR, DP, HL, RU, OC, GF, BW, BB, BC, OL, P, lift, variant, sup, sx, ends, bevel, tufaFace, picks, sqCorbel, stepCorbel,
  boneEnd, femur, skull, marks } from './_plats_kit.mjs';

// a wheel rosette cut in a panel (8 x 7): its rim and spokes sunk, lit on their lower lips
const WHEEL = ['..ddd..', '.dl.ld.', 'd..l..d', 'dllmlld', 'd..l..d', '.dl.ld.', '..ddd..'];
// a small kantharos painted in ochre (7 x 6) and a palm branch in green earth (5 x 8)
const KANTH = ['.a...a.', 'aabbbaa', '.abbba.', '..bbb..', '...b...', '..bbb..'];
const PALM = ['..g..', '.gGg.', 'g.G.g', '.gGg.', 'g.G.g', '.gGg.', '..G..', '..G..'];

export const ITEMS = [
  // 1 -- the lip of a loculus tier, walked along by the fossores: the shelf of rock over the graves, pick-cut, standing on piers left in
  // the rock; in the middle pier a child's loculus, sealed with two tiles in lime, one cracked
  mk('osp_loculus_lip', 'loculus tier lip: pick-cut tufa shelf on rock piers, a child loculus sealed with tiles', 22, OL, (img, n, W, T) => {
    bevel(img, W, TF, 5, 2);
    tufaFace(img, 0, W, 3, 12, 3, 11, { grey: 0.08 });
    for (let x = 0; x < W; x++) { P(img, x, 3, TF, 2.4); P(img, x, 11, TF, 1.4); }
    picks(img, 0, W, 4, 5, 1, 12, [4, 11]);
    ends(img, W, 1, 12);
    T((x0, r, t) => { if (!sup(r)) return; const cx = sx(x0, r);
      sqCorbel(img, cx, 12, 12, 10, TF, 2.8, { f: (i, j) => (hash(i >> 1, j >> 1, 13 + t) < 0.15 ? -0.6 : 0) });
      if (r === 'c' || r === 's') {
        for (let j = 13; j < 20; j++) for (let i = -5; i < 5; i++) P(img, cx + i, j, LM, j === 19 || i === -5 ? 0.6 : 1);           // the lime round the seal
        for (const [tx, tw] of [[cx - 4, 4], [cx, 4]]) for (let j = 0; j < 5; j++) for (let i = 0; i < tw; i++) P(img, tx + i, 14 + j, RU, 2.2 + (j === 0 ? 0.8 : j === 4 ? -0.8 : 0) + (i === tw - 1 ? 0.4 : i === 0 ? -0.5 : 0));
        P(img, cx + 1, 15, RU, 0.6); P(img, cx + 2, 16, RU, 0.6); P(img, cx + 2, 17, RU, 0.6); P(img, cx + 3, 16, RU, 3.4);              // a crack across one tile
      } else picks(img, cx - 5, cx + 6, 14, 4, 1, 14 + t, [(cx - 3) & 15, (cx + 2) & 15]);
    });
  }),

  // 2 -- an arcosolium's mensa: a limestone lid slab over the chest cut in the rock, the chest's front plastered and painted in panels
  // (ochre frames, a dark red inner line), a kantharos in the middle panel, palm branches at the ends; rock corbels under
  mk('osp_arcosolium_lid', 'arcosolium mensa: limestone lid over a rock-cut chest, plaster front painted in panels', 28, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) [3, 2.4, 1.6, 1.2, 0.8, 0.2].forEach((t, y) => P(img, x, y, LM, t - (y && x === 0 ? 0.6 : 0)));
    for (let x = 0; x < W; x++) { const i = x & 15;
      for (let y = 6; y < 20; y++) { const flake = hash(i >> 1, y >> 1, 21) < 0.12 && y > 7;
        if (flake) { P(img, x, y, TF, 2.2); continue; }
        let c = idx(LM, hash(i >> 2, y >> 2, 22) < 0.3 ? 0.4 : 1);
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

  // 4 -- a cornice the brethren built of bone: a tufa coping, under it a rail of femurs laid end to end, then two courses of long-bone
  // ends in a dark bed, the whole corbelled out at the wall on courses of ends
  mk('osp_bone_cornice', 'bone cornice: tufa coping, a femur rail, two courses of bone ends, corbels of ends', 26, OL, (img, n, W, T) => {
    bevel(img, W, TF, 5, 1.6);
    rc(img, 0, 3, W, 16, HL[1]);
    T((x0, r, t) => { const v = variant(t, n), R = v === 1 ? BB : BW;
      femur(img, x0, 3, 16, R, 2.8);
      [['knee', 0], ['ball', 6], ['shaft', 11]].forEach(([k, i], q) => boneEnd(img, x0 + i, 10, k, q === 1 && v === 1 ? BW : R, 2.6));
      [['ball', 1], ['knee', 6], ['shaft', 12]].forEach(([k, i], q) => boneEnd(img, x0 + i, 15, k, q === 2 && v ? BB : BW, 2.3));
      for (let i = 0; i < 16; i++) { P(img, x0 + i, 19, TF, 2.6); P(img, x0 + i, 20, TF, 1.2); }
      if (!sup(r)) return; const cx = sx(x0, r);
      rc(img, cx - 7, 21, 14, 3, HL[1]); rc(img, cx - 4, 24, 8, 2, HL[1]);
      boneEnd(img, cx - 7, 21, 'ball', BW, 2.5); boneEnd(img, cx - 2, 21, 'shaft', BB, 2.5); boneEnd(img, cx + 2, 21, 'ball', BW, 2.5);
      boneEnd(img, cx - 4, 23, 'shaft', BW, 2.2); boneEnd(img, cx, 23, 'shaft', BB, 2.2);
    });
    ends(img, W, 1, 21, -1, 0.4);
  }),

  // 5 -- limestone ossuary chests set side by side on a shelf of the rock, one to a tile: flat lids (the walk), each chest's front a
  // sunk panel; a carved wheel on the middle chest, tabulae of worn names on the end ones; square rock corbels under the shelf
  mk('osp_ossuary_stack', 'limestone ossuary chests on a rock shelf: lids, sunk panels, a carved wheel, tabulae', 30, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15;
      [3, 2.2, 1.4, 0.4].forEach((t, y) => P(img, x, y, LM, t - (y && x === 0 ? 0.6 : 0) - (y > 1 && i === 15 ? 1 : 0)));
      for (let y = 4; y < 16; y++) { let t = 1 + (hash(i >> 2, y >> 2, 51) < 0.3 ? -0.6 : 0); if (y === 4) t = 0.3; else if (y === 15) t = 0.4; if (i === 15) t = 0; else if (i === 14) t += 0.5; else if (i === 0) t -= 0.5;
        if (i >= 2 && i <= 12 && y >= 6 && y <= 13) { if (y === 6 || i === 12) t = 0.2; else if (y === 13 || i === 2) t = 1.6; else t = 0.8; }
        P(img, x, y, LM, t); }
      P(img, x, 16, TF, 3.6); for (let y = 17; y < 21; y++) tufaFace(img, x, x + 1, y, y + 1, 2.6, 52); P(img, x, 21, TF, 1.2); }
    ends(img, W, 2, 22);
    T((x0, r, t) => { if (!sup(r)) return;
      if (r === 'c' || r === 's') gl(img, x0 + 4, 7, WHEEL.join('|'), { d: idx(LM, 0), l: idx(LM, 1.6), m: idx(LM, 0) });
      else { marks(img, x0 + 3, 7, 9, idx(LM, 0), idx(LM, 1.6), 53 + t); marks(img, x0 + 3, 10, 7, idx(LM, 0), undefined, 54 + t); }
      sqCorbel(img, sx(x0, r), 22, 10, 8, TF, 2.8);
    });
  }),

  // 6 -- a cornice with a course of skulls: tufa coping, a thin rail of long-bone shafts, the skulls laid side by side as a course
  // (held down: dim, the sockets black), another rail, a bed of tufa; stepped rock corbels
  mk('osp_skull_cornice', 'skull cornice: tufa coping, a course of skulls between bone rails, stepped rock corbels', 30, OL, (img, n, W, T) => {
    bevel(img, W, TF, 5, 1.6);
    for (let x = 0; x < W; x++) { const i = x & 15;
      for (const y of [3, 13]) { const knob = i === 15 || i === 0; P(img, x, y, knob ? BW : BW, knob ? 2.6 : 3.4); P(img, x, y + 1, BW, knob ? 1.4 : 2); }
      for (let y = 5; y < 13; y++) img.px(x, y, HL[1]);
      P(img, x, 15, TF, 2.6); P(img, x, 16, TF, 1.2); }
    T((x0, r, t) => { const v = variant(t, n);
      skull(img, x0, 5, { b: 2.6, R: v === 1 ? BB : BW, crack: v === 0 && r === 'm' }); skull(img, x0 + 8, 5, { b: 2.4, R: v === 1 ? BW : BB, crack: r === 'c' });
      if (sup(r)) stepCorbel(img, sx(x0, r), 17, TF, 2.8, [12, 9, 6], 4);
    });
    ends(img, W, 1, 17, -1, 0.4);
  }),

  // 7 -- the landing at a stair's head, worn hollow by pilgrims' feet: a limestone slab, its edge scratched with their crosses and
  // marks (in the end and middle frames), a bed of tufa, stepped rock piers
  mk('osp_pilgrim_landing', 'pilgrims\' landing: worn limestone slab, scratched crosses and marks, stepped rock piers', 24, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15, worn = i > 3 && i < 11;
      [3, worn ? 2.6 : 2.2, 1.2, 1, 1, 1, 0.8, 0.3].forEach((t, y) => P(img, x, y, LM, t + (y > 2 && y < 7 && hash(i >> 2, y >> 1, 71) < 0.3 ? -0.6 : 0)));
      P(img, x, 8, TF, 2.4); P(img, x, 9, TF, 1.2); }
    ends(img, W, 1, 10);
    T((x0, r, t) => { if (!sup(r)) return; const S = (x, y) => P(img, x0 + x, y, LM, 0), L = (x, y) => P(img, x0 + x, y, LM, 1.6);
      if (r === 'c' || r === 's') { for (let y = 3; y < 8; y++) S(7, y); for (let x = 5; x < 10; x++) S(x, 4); L(8, 7); L(10, 5); S(3, 4); S(3, 5); S(2, 5); S(12, 3); S(12, 4); S(13, 5); }   // a cross, a tau, a stroke
      else marks(img, x0 + (r === 'w' ? 2 : 3), 3, 10, idx(LM, 0), idx(LM, 1.6), 72 + t);
      stepCorbel(img, sx(x0, r), 10, TF, 2.8, [12, 10, 8], 4, { f: (x, y) => (hash(x >> 1, y >> 1, 73) < 0.12 ? -0.6 : 0) });
    });
  }),
];
