// The Ossuary Catacombs ledges, part c (roster in _plats_a.mjs): the five that hang on chains (ENV.iron), eye plates at x 2..5 and
// W-6..W-3, iron hangers from them down the ends; everything hung under them is rounded or flat (nothing points down).
import { mk, gl, rc, hash, idx, LM, DP, HL, IR, WD, OC, BW, BB, OL, P, lift, variant, sup, sx, ends, bevel, boneEnd, skull, vertebra, clayLamp, eyes, strap, Z } from './_plats_kit.mjs';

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

  // C4 -- an iron gantry for the gallery's lamps: a deck of riveted iron plate (a lit top flange, plates butted at each tile line, a row
  // of rivets along each flange), and in the end and middle frames a flat iron cup riveted to the plate's face, a cold clay lamp seated
  // in it; cup and lamp lie wholly within the plate's depth, so the gantry's under edge runs straight (nothing hangs or points down)
  mk('osp_chain_lamp_gantry', 'riveted iron plate gantry: cold clay lamps seated in flat iron cups within its depth', 14, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15;
      [4.6, 3.8, 1, 3.4].forEach((t, y) => P(img, x, y, IR, t - (y && x === 0 ? 0.8 : 0)));
      for (let y = 4; y < 12; y++) P(img, x, y, IR, (i === 15 ? 2 : i === 0 && x > 0 ? 3.6 : 3) - (y === 11 ? 0.6 : 0) - (x === 0 ? 0.8 : 0));
      P(img, x, 12, IR, 3.6); P(img, x, 13, IR, 1.4); }
    for (let x = 0; x < W; x++) { const i = x & 15; if (i !== 3 && i !== 11) continue;                                           // the rivets, domed, lit upper right
      for (const y of [4]) { P(img, x, y, IR, 4); P(img, x + 1, y, IR, 4); P(img, x, y + 1, IR, 2); P(img, x + 1, y + 1, IR, 2); } }
    T((x0, r) => { if (!sup(r)) return; const cx = x0 + 8;
      for (let i = -5; i < 5; i++) { P(img, cx + i, 7, IR, i === 4 ? 5 : 4); P(img, cx + i, 11, IR, 1.4); }                      // the cup: lit rim, the shadow it casts
      for (let j = 8; j < 11; j++) { const hw = j < 10 ? 5 : 4; for (let i = -hw; i < hw; i++) P(img, cx + i, j, IR, i === -hw ? 1.4 : i === hw - 1 ? 3.6 : j === 10 ? 1.8 : 2.4); }
      gl(img, cx - 5, 4, '...aa....|.abbbbcc.|hbbbbbbbd', { a: idx(Z.dirt, 3), b: idx(Z.dirt, 2), c: idx(Z.dirt, 2.6), d: DP[0], h: idx(Z.dirt, 1) });   // the cold lamp in it
    });
    ends(img, W, 1, 13);
    eyes(img, W, 1);
  }, { chain: true }),

  // C5 -- a basket in which the bones of a cleared gallery are carried up, made as a hurdle is made: two rails of long bones laid end
  // to end (a knuckle at every tile line), between them long-bone shafts crossed on the slant and woven, one over and the next under,
  // lashed to the rails with cord where they meet; through the weave the gathered bones show in the dark; heaped level with its rim
  // (the walk). The bottom rail runs straight, so nothing hangs under it.
  mk('osp_chain_bone_basket', 'bone hurdle basket: rails of laid long bones, crossed shafts woven between them, cord lashings, bones heaped level', 21, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15;
      P(img, x, 0, BW, 3.6 + (hash(i >> 1, 0, 181) < 0.3 ? 0.6 : 0)); P(img, x, 1, BW, hash(i >> 1, 1, 182) < 0.25 ? 2 : 2.6);       // the heap, level
      for (let y = 2; y < 21; y++) img.px(x, y, HL[1]); }
    const rail = (y, b) => { for (let x = 0; x < W; x++) { const i = x & 15, kn = i < 2 || i > 13;                                    // a rail of laid long bones
      P(img, x, y, BW, kn ? b + 1 : b + 0.6); P(img, x, y + 1, BW, kn ? b + 0.2 : i === 2 || i === 13 ? b - 0.8 : b); P(img, x, y + 2, BW, b - 1.2); } };
    T((x0, r, t) => { const v = variant(t, n);
      for (const [i, y, k] of [[2, 8, 'ball'], [9, 6, 'shaft'], [5, 12, 'knee'], [11, 12, 'ball']]) boneEnd(img, x0 + ((i + v * 3) & 15), y, k, BB, 1.2);   // gathered bones, seen through
      // the shafts: steep (two rows to a px), one leaning each way every 8 px, a knuckle where each meets a rail; at a crossing the one
      // on top alternates, so the weave reads; lit on the east edge, the one behind a step down
      for (let y = 5; y < 18; y++) for (let i = 0; i < 16; i++) { const yy = y - 5, h2 = yy >> 1, a = (((i + h2) % 8) + 8) % 8, b = (((i - h2 + 6) % 8) + 8) % 8;
        const kn = yy === 0 || yy === 12, wA = kn ? 3 : 2, onA = a < wA, onB = b < wA; if (!onA && !onB) continue;
        const ca = Math.floor((i + h2) / 8), cb = Math.floor((i - h2 + 70) / 8), top = onA && onB ? ((ca + cb) & 1 ? 'A' : 'B') : onA ? 'A' : 'B';
        const e = top === 'A' ? a : b, lit = e === wA - 1, base = top === 'A' ? 3 : 2;
        P(img, x0 + i, y, BW, kn && lit ? base + 1 : lit && top === 'B' ? base + 0.6 : base); }
    });
    rail(2, 2.4); rail(18, 2.2);
    for (let x = 0; x < W; x++) { const i = x & 15; if (i === 5 || i === 13) for (let y = 2; y < 6; y++) P(img, x, y, OC, y === 2 ? 2.8 : 1.8); if (i === 1 || i === 9) for (let y = 17; y < 21; y++) P(img, x, y, OC, y === 17 ? 2.6 : 1.6); }   // cord lashings
    ends(img, W, 2, 21, -0.6, 0.4);
    eyes(img, W, 1);
  }, { chain: true }),
];
