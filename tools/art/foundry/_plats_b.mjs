// The Foundry's ledges, part B (roster in _plats_a.mjs): the sand bin, the charging platform, the cooling bench, the vent ledge, the
// mould-drying stage, the lathe gantry, the scrap heap's crown.
import { mk, OL, P, lift, sup, sx, variant, bevel, body, ends, corbel, stepCorbel, bolt, oakGrain, pad, rc, hash, E, Z, H, IR, BZ, OK, GS } from './_plats_kit.mjs';
import { FR, JT, GR, LW, MS, CU, OKG, TT, SO } from './_surfaces_kit.mjs';
const DS = [E.bronze[0], H.leather[1], H.buzz[0], H.buzz[1], H.buzz[2]];   // the stage's tarred pine
const MI = [E.deep[0], E.marble[0], E.marble[1], E.marble[2], E.marble[3], E.marble[4]];   // wrought iron, cold grey
const ix = (R, t) => R[Math.max(0, Math.min(R.length - 1, Math.round(t)))];

export const ITEMS = [
  // a sand bin: moulding sand struck level with the bin's edge (a lit crust, grains), the bin's front of silvered oak boards down to its
  // foot (the bin is its own support: flat-bottomed), a corner post with an iron corner strap at each end of the run, a draw hatch in the
  // middle frame where the sand is shovelled out
  mk('fop_sand_bin', 'Sand bin: moulding sand struck level, the boarded front down to its foot, corner posts with nailed iron bands, a draw hatch', 29, OL, (img, n, W, T) => {
    bevel(img, W, MS, 5.4, { lip: 2 });
    body(img, 0, W, 3, 5, MS, (x, y) => 3.6 - (y - 3) * 0.6 + ((x * 7 + y * 3) % 11 === 0 ? 1 : (x * 5 + y) % 13 === 0 ? -1 : 0));
    body(img, 0, W, 5, 29, OKG, (x, y) => { const k = (y - 5) % 8; return 2.6 + (k === 0 ? 0.8 : k === 7 ? -1.2 : 0) - (y === 28 ? 0.6 : 0); }); oakGrain(img, 0, W, 6, 28, 71, -0.7);
    T((x0, r, t) => { const v = variant(t, n); P(img, x0 + [6, 11, 2][v], 9 + v * 8, OKG, 1.2); P(img, x0 + [6, 11, 2][v] + 1, 9 + v * 8, OKG, 1.6);
      if (r === 'c') { rc(img, x0 + 3, 19, 10, 8, (i, j) => ix(OKG, 1.6 + (j === 0 ? -0.6 : 0) + (i === 9 ? 0.8 : 0))); rc(img, x0 + 4, 20, 8, 6, (i, j) => ix(OKG, 2.4 + (j === 0 ? 0.8 : 0) + (i === 7 ? 0.6 : 0))); for (let i = 0; i < 4; i++) P(img, x0 + 6 + i, 22, IR, i === 0 || i === 3 ? 2 : 3.4); }
      const posts = r === 'w' ? [x0] : r === 'e' ? [x0 + 12] : r === 's' ? [x0, x0 + 12] : [];
      for (const px of posts) { body(img, px, px + 4, 5, 29, OKG, (x, y) => 2.2 + (x === px + 3 ? 1 : x === px ? -0.8 : 0) - (y === 28 ? 0.8 : 0));
        // a thin iron band nailed round the corner near the head and near the foot, running a little way onto the boards
        const sx0 = px === x0 ? px : px - 3; for (const y of [7, 24]) { rc(img, sx0, y, 7, 2, (i, j) => ix(IR, j === 0 ? 2.8 : 1.4)); P(img, sx0 + (px === x0 ? 5 : 1), y, IR, 4); } } });
    ends(img, W, 5, 29);
  }),

  // the charging platform: iron plates (a lapped joint in each frame at its own place) laid on firebrick, the brick corbelled out under
  // the ends and the middle in two long courses, the upper course's bricks laid as headers
  mk('fop_charging_platform', 'Charging platform: iron plates on firebrick, corbelled out in two long courses', 31, OL, (img, n, W, T) => {
    const ST = [E.deep[0], H.steel[0], H.steel[1], H.steel[2], H.steel[3], H.steel[4]];
    bevel(img, W, ST, 4.4, { lip: 1.2 }); body(img, 0, W, 3, 5, ST, (x, y) => (y === 3 ? 2.4 : 1.6));
    T((x0, r, t) => { const v = variant(t, n), lap = x0 + [9, 4, 12][v]; for (let y = 0; y < 5; y++) P(img, lap, y, ST, y === 0 ? 3.4 : 1); P(img, lap + 1, 1, ST, 4); bolt(img, lap - 3, 3, ST, 2.4);
      const j1 = [3, 11, 7][v];
      for (let y = 5; y < 21; y++) for (let i = 0; i < 16; i++) { const x = x0 + i, row = y < 13 ? 0 : 1, jy = y === 12 || y === 20, jx = row === 0 ? i === j1 : i === (j1 + 8) % 16;
        if (jy || jx) { P(img, x, y, JT, 1.2); continue; } P(img, x, y, GR, 2.6 + (y === 5 || y === 13 ? 0.8 : 0) - (y === 11 || y === 19 ? 0.6 : 0)); }
      if (!sup(r)) return; const cx = sx(x0, r);
      stepCorbel(img, cx, 21, GR, 2.6, r === 's' ? [16, 14] : [14, 10], 5, { JR: JT, jt: 1.2, joint: (i, s, j) => j === 4 || (s === 0 && (i === 4 || i === 10)) || (s === 1 && i === 5) }); });
    ends(img, W, 3, 21);
  }),

  // the cooling bench: a gritstone slab with a bullnosed front (lit round its nose) and a drip groove under it, castings were set out on
  // it to cool; under the slab a moulded corbel table runs its whole length (a cove in shadow, a lit fillet, a bed course), flat-bottomed;
  // its joints fall at each frame's own place
  mk('fop_cooling_bench', 'Cooling bench: a bullnosed gritstone slab with a drip groove on two coursed gritstone piers at its ends', 30, OL, (img, n, W, T) => {
    const SL = [E.bronze[0], E.earth[1], Z.rag[1], Z.rag[2], Z.rag[3], Z.rag[4]];
    bevel(img, W, SL, 4.2, { lip: 3.2 });
    body(img, 0, W, 3, 11, SL, (x, y) => [3.6, 3, 2.8, 2.6, 2.4, 1.8, 1.2, 2.6][y - 3]);
    T((x0, r, t) => { const v = variant(t, n); for (const [i, j] of [[[4, 5], [11, 6]], [[8, 4]], [[2, 6], [13, 5]]][v]) { lift(img, x0 + i, j, -1); lift(img, x0 + i + 1, j, -1); lift(img, x0 + i, j + 1, 1); }
      // the piers: under each end of the run (alone, one under the middle), a cap course just under the slab, three courses of
      // gritstone, a plinth a px wider on the floor (the bottom row); lit on the east, the joints dark
      const piers = r === 'w' ? [x0 + 1] : r === 'e' ? [x0 + 7] : r === 's' ? [x0 + 4] : [];
      for (const px of piers) for (let y = 11; y < 30; y++) { const cap = y < 13, plinth = y > 26, x1 = cap || plinth ? px - 1 : px, x2 = cap || plinth ? px + 9 : px + 8, k = (y - 13) % 5;
        for (let x = x1; x < x2; x++) { let tn = cap ? (y === 11 ? 1.4 : 3) : plinth ? (y === 27 ? 3.2 : 2.2) : k === 4 ? 0.8 : 2.4 + (k === 0 ? 0.6 : 0);
          if (x === x2 - 1) tn += 0.8; else if (x === x1) tn -= 0.8; if (!cap && !plinth && k !== 4 && x === px + 3 + ((y - 13) / 5 | 0) % 2 * 2) tn = 0.8;
          P(img, x, y, SL, tn); } } });
    ends(img, W, 3, 11);
  }),

  // a vent sill: a limewashed stone sill, its top weathered to fall outward (a second lit step), a drip groove under the nose, the lead
  // flashing turned down over its back edge in the end frames; under each end the square end of an iron bearer let into the wall, in a
  // dark pocket, a wedge driven over it (alone, the sill runs down to the bottom row)
  mk('fop_vent_ledge', 'Vent sill: a limewashed stone sill with a drip groove and lead flashing, on two iron bearers let into the wall', 16, OL, (img, n, W, T) => {
    bevel(img, W, LW, 5, { lip: 3.4 });
    body(img, 0, W, 3, 12, LW, (x, y) => [4.6, 4.2, 4, 4, 3.8, 3.6, 2.8, 2, 3.6][y - 3]);
    T((x0, r, t) => { const v = variant(t, n); for (let y = 5; y < 9; y++) lift(img, x0 + [3, 10, 6][v], y, -1);
      if (r === 'w' || r === 'e' || r === 's') { const lx = r === 'e' ? x0 + 11 : x0 + 1; rc(img, lx, 0, 4, 6, (i, j) => ix(E.marble, (j === 0 ? 3 : 2) + (i === 3 ? 0.6 : 0) - (j === 5 ? 1 : 0))); }
      if (r === 's') { body(img, x0, x0 + 16, 12, 16, LW, (x, y) => [3, 3.4, 3.2, 2.4][y - 12]); return; }
      if (r !== 'w' && r !== 'e') return; const bx = r === 'w' ? x0 + 4 : x0 + 7;
      rc(img, bx - 1, 12, 7, 4, (i, j) => ix(E.deep, j === 3 ? 0 : 1));
      rc(img, bx, 12, 5, 4, (i, j) => ix(IR, 2.4 + (j === 0 ? 1 : 0) + (i === 4 ? 0.8 : i === 0 ? -0.6 : 0) - (j === 3 ? 0.8 : 0)));
      P(img, bx + 1, 13, IR, 1.2); P(img, bx + 2, 13, IR, 1.2); });
    ends(img, W, 3, 12);
  }),

  // the mould-drying stage: a board deck (a butt joint in each frame at its own place) on joists seen end-on, a bearer under them, and
  // under the ends and the middle a raking oak brace from a small gritstone corbel up into the bearer
  mk('fop_drying_stage', 'Mould-drying stage: a board deck on end-on joists and a bearer, on timber knees (wall post and raking brace)', 28, OL, (img, n, W, T) => {
    bevel(img, W, DS, 4.6, { lip: 1 }); body(img, 0, W, 3, 5, DS, (x, y) => (y === 3 ? 2.8 : 2));
    body(img, 0, W, 5, 9, DS, 1);
    body(img, 0, W, 9, 14, DS, (x, y) => 2.6 + (y === 9 ? 0.8 : y === 13 ? -1.2 : 0)); oakGrain(img, 0, W, 10, 13, 81, -0.7);
    T((x0, r, t) => { const v = variant(t, n), bj = x0 + [7, 13, 3][v]; for (let y = 0; y < 5; y++) P(img, bj, y, DS, y === 0 ? 2.6 : 1);
      for (const jx of [[2, 10], [5, 13], [1, 9]][v]) for (let y = 5; y < 9; y++) for (let i = 0; i < 4; i++) P(img, x0 + jx + i, y, DS, 2.4 + (y === 5 ? -0.6 : 0) + (i === 3 ? 0.8 : i === 0 ? -0.6 : 0) + ((i + y) % 3 === 0 ? -0.5 : 0));
      if (!sup(r)) return; const cx = sx(x0, r), px = cx - 6;
      for (let y = 14; y < 27; y++) for (let i = 0; i < 4; i++) P(img, px + i, y, DS, 2.2 + (i === 3 ? 0.8 : i === 0 ? -0.6 : 0) - (y === 26 ? 0.8 : 0));
      bolt(img, px + 1, 16, IR, 2.4); bolt(img, px + 1, 23, IR, 2.4);
      for (let k = 0; k < 10; k++) for (let w = 0; w < 3; w++) P(img, px + 3 + Math.round(k * 0.8) + w, 24 - k, DS, 2.6 + (w === 2 ? 0.8 : w === 0 ? -0.6 : 0)); });
    ends(img, W, 9, 14);
  }),

  // the tuning lathe's gantry: a riveted I-girder (a top flange lit along its edge, the web, a flat bottom flange), a stiffener in the
  // middle frame; under each end a wall plate down to the bottom row with a riveted knee plate (a triangle: one leg along the flange, one
  // down the wall plate), so nothing hangs below the flange but the plates (alone, the wall plate's foot runs the frame's width)
  mk('fop_lathe_gantry', 'Lathe gantry: a riveted I-girder with a flat flange on wall plates with riveted knee plates', 30, OL, (img, n, W, T) => {
    bevel(img, W, MI, 4, { lip: 1.6 }); body(img, 0, W, 3, 4, MI, 2.6);
    body(img, 0, W, 4, 13, MI, (x, y) => 1.8 + (y === 4 ? -0.6 : 0)); body(img, 0, W, 13, 16, MI, (x, y) => (y === 13 ? 3 : y === 14 ? 2.2 : 1.2));
    T((x0, r, t) => { const v = variant(t, n); for (const i of [[5], [12], [8]][v]) { P(img, x0 + i, 3, MI, 3.6); P(img, x0 + i, 14, MI, 3.6); }
      if (r === 'c') { body(img, x0 + 7, x0 + 10, 4, 13, MI, (x, y) => (x === x0 + 9 ? 3 : x === x0 + 7 ? 1 : 2.4)); return; }
      if (r !== 'w' && r !== 'e' && r !== 's') return;
      for (const east of r === 's' ? [false, true] : [r === 'e']) { const px = east ? x0 + 11 : x0 + 1, reach = r === 's' ? 4 : 10, drop = r === 's' ? 5 : 11;
        // the wall plate
        body(img, px, px + 4, 16, 30, MI, (x, y) => 2.2 + (x === px + 3 ? 0.9 : x === px ? -0.8 : 0) - (y === 29 ? 0.8 : 0));
        for (const y of [18, 26]) { P(img, px + 1, y, MI, 4); P(img, px + 1, y + 1, MI, 1); }
        // the knee plate: legs `reach` along the flange and `drop` down the plate
        for (let j = 0; j < drop; j++) { const L = Math.round(reach * (1 - j / drop)); for (let k = 0; k < L; k++) { const x = east ? px - 1 - k : px + 4 + k; P(img, x, 16 + j, MI, 2 + (k === L - 1 ? (east ? -0.6 : 0.9) : 0) + (j === 0 ? -0.8 : 0)); } }
        if (r !== 's') for (const [k, j] of [[2, 2], [5, 2], [2, 6]]) { const x = east ? px - 1 - k : px + 4 + k; P(img, x, 16 + j, MI, 3.8); P(img, x, 17 + j, MI, 1.2); } } });
    ends(img, W, 3, 16);
  }),

  // a scrap heap: an oak plank laid across its crown (the walking line), and under it the heap: broken bell pieces (curved sherds with
  // bright fresh fractures, green old faces) and pigs (side-on and end-on) piled at their own angles, packed so the black is only in
  // chinks; its flanks slope out to the foot in the end frames (the plank's ends stand over the slope), flat-bottomed
  mk('fop_scrap_crown', 'Scrap heap: a plank across its crown, broken bell pieces and pigs piled under it, its flanks sloped', 40, OL, (img, n, W, T) => {
    const PK = [E.bronze[0], E.wood[1], E.wood[2], E.wood[3], E.wood[4], Z.ragB[3]], VG = [E.deep[1], E.verdigris[0], E.verdigris[1], E.verdigris[2]];
    bevel(img, W, PK, 4.4, { lip: 1 }); body(img, 0, W, 3, 6, PK, (x, y) => (y === 5 ? 1.2 : 2.6)); oakGrain(img, 0, W, 3, 5, 91, -0.6);
    T((x0, r, t) => { const v = variant(t, n) + (r === 'w' ? 3 : r === 'e' ? 6 : r === 's' ? 9 : 0);
      // the heap's outline in this frame: its flank slopes out from under the plank to the foot at the run's ends
      const fl = (y) => (r === 's' ? Math.max(0, Math.round(5 * (1 - (y - 6) / 33))) : Math.max(0, Math.round(9 - (y - 6) * 0.3)));
      const inL = (y) => (r === 'w' || r === 's' ? fl(y) : 0), inR = (y) => (r === 'e' || r === 's' ? fl(y) : 0);
      // the bed the pieces lie in: dross and cinder, mottled, never black but in the chinks next to a piece
      for (let y = 6; y < 40; y++) for (let i = inL(y); i < 16 - inR(y); i++) P(img, x0 + i, y, SO, 1.7 + (hash(x0 + i, y, 92) < 0.3 ? 0.6 : 0) + (hash((x0 + i) >> 1, y >> 1, 91) < 0.25 ? -0.6 : 0));
      const inside = (i, y) => y >= 6 && y < 40 && i >= inL(y) && i < 16 - inR(y);
      // the pieces, laid from the foot up: each a pig (side-on bar, end-on trapezoid) or a sherd (a curved slab), at its own place
      for (let k = 0; k < 18; k++) { const q = hash(k, v, 93), cy = 37 - Math.floor(hash(k, v, 94) * 30), cx = Math.floor(hash(k, v, 95) * 16), R = hash(k, v, 96) < 0.45 ? CU : BZ;
        if (q < 0.35) { const L = 7 + Math.floor(hash(k, v, 97) * 5), lean = hash(k, v, 98) < 0.5 ? 0 : 1;
          for (let i = 0; i < L; i++) for (let j = 0; j < 4; j++) { const ii = cx - (L >> 1) + i, y = cy + j - (lean && i > L / 2 ? 1 : 0); if (!inside(ii, y)) continue; P(img, x0 + ii, y, R, 2 + (j === 0 ? 1.2 : j === 3 ? -0.8 : 0) + (i === L - 1 ? 0.6 : i === 0 ? -0.5 : 0)); } }
        else if (q < 0.55) { for (let j = 0; j < 5; j++) for (let i = (j < 1 ? 1 : 0); i < 6 - (j < 1 ? 1 : 0); i++) { const ii = cx - 3 + i, y = cy + j; if (!inside(ii, y)) continue; P(img, x0 + ii, y, R, 1.8 + (j === 0 ? 1 : j === 4 ? -0.8 : 0) + (i === 5 ? 0.7 : i === 0 ? -0.6 : 0)); } }
        else { const L = 8 + Math.floor(hash(k, v, 99) * 6), bow = hash(k, v, 100) < 0.5 ? 1.5 : -1.5, tilt = (hash(k, v, 101) - 0.5) * 0.5, old = hash(k, v, 102) < 0.3;
          for (let i = 0; i < L; i++) { const u = i / (L - 1), c = Math.round(bow * 4 * u * (1 - u) + tilt * (i - L / 2)); for (let j = 0; j < 3; j++) { const ii = cx - (L >> 1) + i, y = cy + j - c; if (!inside(ii, y)) continue;
            const end = i === 0 || i === L - 1; P(img, x0 + ii, y, end ? BZ : old && j === 0 ? VG : BZ, end ? 3.6 : old && j === 0 ? 1.6 : 2 + (j === 0 ? 1 : j === 2 ? -0.8 : 0)); } } } }
      for (let y = 7; y < 40; y++) { const a = inL(y), b = 15 - inR(y); if (r === 'w' || r === 's') lift(img, x0 + a, y, -1); if (r === 'e' || r === 's') lift(img, x0 + b, y, 0.8); }
      if (r === 'w' || r === 's') for (let y = 0; y < 6; y++) P(img, x0, y, PK, y === 0 ? 2.6 : 1.2);
      if (r === 'e' || r === 's') for (let y = 1; y < 6; y++) P(img, x0 + 15, y, PK, 3.6); });
    for (let x = 0; x < W; x++) lift(img, x, 6, -1);
  }),
];
