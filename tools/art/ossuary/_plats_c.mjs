// The Ossuary Catacombs ledges, part c (roster in _plats_a.mjs): the five that hang on chains (ENV.iron), eye plates at x 2..5 and
// W-6..W-3, iron hangers from them down the ends; everything hung under them is rounded or flat (nothing points down).
import { mk, gl, rc, hash, idx, LM, DP, HL, IR, WD, OC, BW, BB, OL, P, lift, variant, sup, sx, ends, bevel, boneEnd, skull, vertebra, clayLamp, eyes, strap } from './_plats_kit.mjs';

// the hangers down the run's ends from the eye plates to row y1 (2 px iron straps, lit east)
const hangers = (img, W, y1) => { for (const x of [3, W - 5]) strap(img, x, 4, y1); };

export const ITEMS = [
  // C1 -- a corona hung in the chapel of the brethren: two iron rims, between them a band of vertebrae strung on the iron, under it
  // iron light-cups on short stems (empty, the lights long gone)
  mk('osp_chain_corona', 'hanging corona: iron rims, a continuous band of strung vertebrae, flat-bottomed iron light-cups', 16, OL, (img, n, W, T) => {
    bevel(img, W, IR, 4.6, 1.4);
    for (let x = 0; x < W; x++) { P(img, x, 3, IR, 3); P(img, x, 8, IR, 3.4); P(img, x, 9, IR, 1.6); }
    for (let x = 0; x < W; x++) { const a = x & 3;                                                                     // the band: vertebrae strung tight, body to body
      P(img, x, 4, BW, a === 3 ? 2 : 3); P(img, x, 5, BW, a === 3 ? 1.4 : a === 2 ? 3 : 2.6); P(img, x, 6, BW, a === 3 ? 1.4 : 2.2); P(img, x, 7, BW, a === 3 || a === 0 ? 1.2 : 2); }
    T((x0, r) => { if (!sup(r)) return; const cx = sx(x0, r);
      P(img, cx, 10, IR, 2.6); P(img, cx + 1, 10, IR, 3.4); P(img, cx, 11, IR, 2.6); P(img, cx + 1, 11, IR, 3.4);
      gl(img, cx - 3, 12, 'hhhhhhhh|dbbbbbbl|dbbbbbbl|dssssssl', { h: idx(IR, 3.6), b: idx(IR, 2.4), d: idx(IR, 1.2), l: idx(IR, 3), s: idx(IR, 1.6) });
    });
    eyes(img, W, 1);
  }, { chain: true }),

  // C2 -- the board the dead were let down on into the lower galleries: two elm planks edge to edge, iron straps wrapped round the
  // ends (the chains' eyes on them), cleats across the underside at the ends and the middle
  mk('osp_chain_lowering_board', 'lowering board: two elm planks, iron end straps, cleats under', 13, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15;
      [4.2, 3.6, 1.4, 2.6, 2.4, 2.4, 1.2, 2.4, 2.2, 1.4].forEach((t, y) => P(img, x, y, WD, t - (y && x === 0 ? 0.8 : 0) + (y > 2 && x === W - 1 ? 0.5 : 0) - (y > 2 && y !== 6 && hash(i >> 2, y, 141) < 0.2 ? 0.5 : 0))); }
    T((x0, r) => { if (!sup(r)) return; const cx = sx(x0, r); for (let j = 0; j < 3; j++) for (let i = -4; i < 4; i++) P(img, cx + i, 10 + j, WD, j === 0 ? 1.4 : j === 2 ? 1 : 2.2 + (i === 3 ? 0.6 : 0)); });
    for (const x of [1, W - 7]) for (let y = 0; y < 11; y++) for (let i = 0; i < 6; i++) if (y === 0 || i === 0 || i === 5 || y >= 9) P(img, x + i, y, IR, y === 0 ? 4.4 : i === 5 ? 3.4 : y === 10 ? 1.4 : 2.4);
    eyes(img, W, 1);
  }, { chain: true }),

  // C3 -- a bier slung for lowering: its boards the walk, a moulded rail under them, a gallery of turned spindles, a bottom rail;
  // iron corner plates at the ends carry the chains' eyes
  mk('osp_chain_bier', 'bier slung for lowering: boards, a rail, turned spindles, a bottom rail, corner irons', 18, OL, (img, n, W, T) => {
    bevel(img, W, WD, 4.4, 1.4);
    for (let x = 0; x < W; x++) { [2.8, 2.2, 1.2].forEach((t, j) => P(img, x, 3 + j, WD, t - (x === 0 ? 0.8 : 0))); [2.8, 2.2, 1.2].forEach((t, j) => P(img, x, 15 + j, WD, t - (x === 0 ? 0.8 : 0))); }
    T((x0) => { for (const s of [1, 5, 9, 13]) for (let y = 6; y < 15; y++) { const bulge = y === 9 || y === 10; if (bulge) P(img, x0 + s - 1, y, WD, 1.6); P(img, x0 + s, y, WD, bulge ? 2.8 : 2); P(img, x0 + s + 1, y, WD, bulge ? 3.4 : 2.6); if (bulge) P(img, x0 + s + 2, y, WD, 2.2); } });
    for (const x of [0, W - 8]) for (let y = 3; y < 18; y++) for (let i = 0; i < 8; i++) if (y < 6 || y > 14 || i === (x ? 7 : 0)) P(img, x + i, y, IR, y === 3 ? 3.6 : i === 7 ? 3 : 2);
    hangers(img, W, 6); eyes(img, W, 1);
  }, { chain: true }),

  // C4 -- an iron gantry for the gallery's lamps: a deck of flat bar over a lattice of crossed straps, a bottom bar; small round clay
  // lamps hang under it on hooks (cold; nothing burns)
  mk('osp_chain_lamp_gantry', 'iron lattice gantry with small unlit clay lamps hung on hooks under it', 20, OL, (img, n, W, T) => {
    bevel(img, W, IR, 4.4, 1.4);
    for (let x = 0; x < W; x++) { const a = x & 7; P(img, x, 3, IR, 2.6);
      for (let y = 4; y < 8; y++) { const d1 = (a - (y - 4) * 2 + 8) & 7, on = d1 < 2 || ((a + (y - 4) * 2) & 7) < 2; if (on) P(img, x, y, IR, d1 < 2 ? 3.4 : 2.2); }
      P(img, x, 8, IR, 3); P(img, x, 9, IR, 1.4); }
    T((x0, r) => { if (!sup(r)) return; const cx = sx(x0, r);
      P(img, cx, 10, IR, 3); P(img, cx, 11, IR, 2); P(img, cx - 1, 12, IR, 3); P(img, cx + 1, 12, IR, 3.6); P(img, cx - 1, 13, IR, 2); P(img, cx + 1, 13, IR, 2.6);
      clayLamp(img, cx - 4, 14, 2.4); P(img, cx - 4, 18, IR, 1.6);
    });
    ends(img, W, 1, 10);
    eyes(img, W, 1);
  }, { chain: true }),

  // C5 -- a basket of long bones lashed with cord, in which the bones of a cleared gallery are carried up: the bones it carries are
  // heaped level with its rim (the walk), some ends lying over the rim band; its sides upright long bones, knuckled top and foot, bound
  // with two bands of cord; a laid femur at its foot, lashed, the bottom flat
  mk('osp_chain_bone_basket', 'basket of lashed long bones: heaped bones level with the rim, cord bands, knuckled uprights', 24, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15; P(img, x, 0, BW, 3.6 + (hash(i >> 1, 0, 181) < 0.3 ? 0.6 : 0)); P(img, x, 1, BW, 2.6); P(img, x, 2, HL, 2);
      for (let y = 3; y < 21; y++) img.px(x, y, HL[1]); [2.2, 1.4].forEach((t, j) => P(img, x, 4 + j, OC, t + 0.6)); }
    T((x0, r, t) => { const v = variant(t, n);
      // the heap: ends of the gathered bones crowding the top, two lying out over the rim band
      ['ball', 'shaft', 'knee'].forEach((k, q) => boneEnd(img, x0 + [0, 6, 10][q], 1, (v === 1 ? ['shaft', 'ball', 'knee'] : ['ball', 'shaft', 'knee'])[q], q === 1 ? BB : BW, 2.2));
      // the uprights: a long bone every 4, knuckled at top and foot (the knuckles a px wider), lit on the east
      for (const s2 of [1, 5, 9, 13]) for (let y = 6; y < 21; y++) { const knob = y < 8 || y > 18; if (knob) P(img, x0 + s2 - 1, y, BW, 1.6); P(img, x0 + s2, y, BW, knob ? 2.6 : 2.2); P(img, x0 + s2 + 1, y, BW, knob ? 3.2 : 2.8); }
      for (let i = 0; i < 16; i++) { P(img, x0 + i, 12, OC, 2.8); P(img, x0 + i, 13, OC, 1.6); }                                    // the cord band
      for (const s2 of [3, 11]) { P(img, x0 + s2, 9, BB, 2); P(img, x0 + s2, 15, BW, 1.8); P(img, x0 + s2 + 1, 15, BW, 2.2); }        // bones packed behind
    });
    for (let x = 0; x < W; x++) { const i = x & 15, knob = i < 2 || i > 13; P(img, x, 21, BW, knob ? 3 : 2.8); P(img, x, 22, BW, knob ? 2.2 : 1.8); P(img, x, 23, BW, knob ? 1.4 : 1); if ((i === 4 || i === 11)) { P(img, x, 21, OC, 2.6); P(img, x, 22, OC, 1.6); } }
    ends(img, W, 3, 24, -0.6, 0.4);
    eyes(img, W, 1);
  }, { chain: true }),
];
