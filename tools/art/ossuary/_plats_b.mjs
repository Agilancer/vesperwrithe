// The Ossuary Catacombs ledges, part b (roster in _plats_a.mjs): six more held at the wall.
import { mk, gl, rc, hash, idx, TF, TG, LM, DP, HL, IR, WD, BW, BB, OL, P, lift, variant, sup, sx, ends, bevel, tufaFace, picks, sqCorbel, stepCorbel,
  corbelAt, corbelPicks, mortise, boneEnd, femur, clayLamp, marks, strokes, MB, Z } from './_plats_kit.mjs';
// peperino: the warm grey tuff with dark specks the best sarcophagi were cut from (Z.gambeson); the cool marble only on lit edges
const PE = Z.gambeson;

// a long bone laid on a slant from (xa, ya) to (xb, yb): 2 px thick, its top lit, a knuckle at each end
function slantBone(img, xa, ya, xb, yb, R, b) {
  const n = Math.max(Math.abs(xb - xa), Math.abs(yb - ya));
  for (let k = 0; k <= n; k++) { const x = Math.round(xa + ((xb - xa) * k) / n), y = Math.round(ya + ((yb - ya) * k) / n); P(img, x, y, R, b + 0.6); P(img, x, y + 1, R, b - 1); }
  for (const [x, y, s] of [[xa, ya, Math.sign(xb - xa)], [xb, yb, Math.sign(xa - xb)]]) { P(img, x - s, y - 1, R, b + 1); P(img, x, y - 1, R, b + 0.4); P(img, x - s, y, R, b); P(img, x - s, y + 1, R, b - 1); P(img, x - s, y + 2, R, b - 1.4); P(img, x, y + 2, R, b - 1); }
}
// a rubble lump (w x h): rounded, its top and east lit, its foot dark
function lump(img, x, y, w, h, b, sd) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((j === 0 || j === h - 1) && (i === 0 || i === w - 1)) continue;
    let t = b + (j === 0 || (i === w - 1 && j < h - 1) ? 1 : 0) - (j === h - 1 || i === 0 ? 1 : 0) + (hash(i, j, sd) < 0.12 ? -0.5 : 0); P(img, x + i, y + j, hash(sd, 1, 3) < 0.3 ? TG : TF, hash(sd, 1, 3) < 0.3 ? t - 1 : t); }
}

export const ITEMS = [
  // 8 -- where the vault gave way: a great block of the tufa fell and lodged on the broken stubs of the springers it fell past, still
  // standing out of the wall as corbels (a fracture across each, the break's lower lip lit); chips of the fall are wedged in the joint
  // between block and stub, and in the middle a femur from the grave it broke into is jammed there with them. Its face is split.
  mk('osp_fallen_block', 'a fallen block of the vault lodged on broken springer stubs: split face, packing chips, a femur jammed in', 26, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { P(img, x, 0, TF, 5); P(img, x, 1, TF, 5 - (x === 0 ? 1 : 0)); P(img, x, 2, TF, 2); }
    tufaFace(img, 0, W, 3, 16, 3, 81, { grey: 0.15, pores: 0 });
    for (let x = 0; x < W; x++) { P(img, x, 16, TF, 1.6); P(img, x, 17, TF, 0.8); }
    T((x0, r, t) => { const v = variant(t, n);
      for (let y = 2; y < 17; y++) { const i = y < 7 ? 15 : y < 12 ? 14 : 15; P(img, x0 + i, y, TF, 0.8); if (i === 14) P(img, x0 + 15, y, TF, 3.6); }   // the split between two blocks
      const cr = v === 1 ? [[5, 3], [6, 5], [6, 7], [8, 9], [8, 11], [9, 13]] : [[9, 4], [9, 6], [8, 8], [8, 10]];
      for (const [i, y] of cr) { lift(img, x0 + i, y, -2); lift(img, x0 + i, y + 1, -2); lift(img, x0 + i + 1, y, 1); }
      for (let i = 0; i < 14; i++) lift(img, x0 + i, (i >> 3) + 9 + v, -1);                                                         // a bedding line in the block
      if (!sup(r)) return; const cx = sx(x0, r);
      corbelAt(img, x0, r, 18, 8, 12, 6, TF, 2.9, { cove: [2, 1], R2: TG, g: (dx, j) => j < 3 && dx < -1 });
      for (let k = -4; k < 4; k++) { const y = 21 + (k > -3 ? 1 : 0) + (k > 1 ? 1 : 0); lift(img, cx + k, y, -2); lift(img, cx + k, y + 1, 1); }   // the fracture across the stub
      if (r === 'c' || r === 's') { // a femur jammed in the joint, its knuckle out to the east
        for (let i = -5; i < 4; i++) { P(img, cx + i, 18, BB, 2.8); P(img, cx + i, 19, BB, 1.6); }
        for (const [i, j, tt] of [[4, 17, 3], [5, 17, 2.4], [4, 18, 2.6], [5, 18, 2], [4, 19, 1.8], [-6, 18, 2], [-6, 19, 1.4]]) P(img, cx + i, j, BB, tt);
      } else for (const [i, w] of [[-5, 3], [-1, 2], [2, 3]]) for (let k = 0; k < w; k++) { P(img, cx + i + k, 18, TF, k === w - 1 ? 4 : 3.4); P(img, cx + i + k, 19, TF, 1.6); }   // packing chips
    });
    ends(img, W, 1, 18);
  }),

  // 9 -- a shelf along the gallery with small round-headed niches cut in its face for the lamps, all cold now: each holds a clay lamp
  // gone dark with soot, its nozzle to the east; the niche itself soot-black, its sill lit only as any sill is, from above; over each
  // the soot of centuries fans up the face; corbels left in the rock under the niches
  mk('osp_lamp_niche_shelf', 'tufa shelf with lamp niches in its face: cold sooted clay lamps, black niches, soot fans, rock corbels', 22, OL, (img, n, W, T) => {
    bevel(img, W, TF, 5, 2);
    tufaFace(img, 0, W, 3, 13, 2.8, 91);
    for (let x = 0; x < W; x++) { P(img, x, 3, TF, 2.2); P(img, x, 13, TF, 1.2); }
    picks(img, 0, W, 4, 4, 1, 92, [3, 12]);
    T((x0, r, t) => { if (!sup(r)) return; const cx = sx(x0, r);
      for (let j = 0; j < 7; j++) { const hw = j === 0 ? 2 : j === 1 ? 4 : 5; for (let i = -hw; i < hw; i++) img.px(cx + i, 5 + j, j < 3 || i > 2 ? DP[0] : DP[1]); }
      for (let i = -5; i < 5; i++) P(img, cx + i, 12, TF, i < 4 ? 2.6 : 3);                                                     // the sill, lit from above
      gl(img, cx - 4, 9, '..abb...|.bbbbbcd|hbbbbbbe', { a: idx(Z.dirt, 2), b: idx(Z.dirt, 1), c: idx(Z.dirt, 2), d: DP[0], e: idx(Z.dirt, 0.6), h: idx(Z.dirt, 0.6) });   // the cold lamp, sooted
      [[2, 2], [3, 3], [4, 4], [5, 4]].forEach(([y, hw]) => { for (let i = -hw; i < hw; i++) lift(img, cx + i, y, -1 - (Math.abs(i + 0.5) < hw - 1 ? 1 : 0)); });   // the soot fan
      corbelAt(img, x0, r, 14, 8, 10, 5, TF, 2.9, { cove: [2, 1] }); corbelPicks(img, cx, 14, 8, 93 + t);
    });
    ends(img, W, 1, 14);
  }),

  // 10 -- a balcony of the brethren's chapel: a tufa slab on a fascia of femurs crossed in saltires (one pair to a tile, the front
  // bone lit, the back one a step down), on corbels of long bones bundled upright and bound with an iron band
  mk('osp_bone_balcony', 'bone balcony: tufa slab, a fascia of crossed femurs, stepped corbels of bone ends', 30, OL, (img, n, W, T) => {
    bevel(img, W, TF, 6, 1.6);
    for (let x = 0; x < W; x++) { P(img, x, 3, TF, 2.8); P(img, x, 4, TF, 1.2); for (let y = 5; y < 16; y++) img.px(x, y, HL[1]); P(img, x, 15, HL, 2); P(img, x, 16, TF, 2.6); P(img, x, 17, TF, 1.2); }
    T((x0, r, t) => { const v = variant(t, n);
      slantBone(img, x0 + 2, 6, x0 + 13, 12, BW, v === 1 ? 2 : 2.2); slantBone(img, x0 + 13, 6, x0 + 2, 12, BW, 2.8);
      if (!sup(r)) return; const cx = sx(x0, r);
      // corbelled out on three courses of bone ends, each two px shorter than the one above, in a dark bed
      [[12, ['knee', 'knee']], [10, ['ball', 'ball']], [8, ['shaft', 'shaft']]].forEach(([w, ks], c) => { const x0c = cx - (w >> 1), y = 18 + c * 4;
        for (let j = 0; j < 4; j++) for (let i = 0; i < w; i++) img.px(x0c + i, y + j, HL[1]);
        let xx = x0c; ks.forEach((k, q) => { boneEnd(img, xx, y, k, q ? BW : BB, 2.2 - c * 0.15); xx += w >> 1; }); });
    });
    ends(img, W, 1, 18, -1, 0.4);
  }),

  // 11 -- the diggers' shoring where the rock is rotten: a deck of planks on a heavy ledger pinned to the rock, carried by raking
  // struts in pairs whose feet are seated in a mortise cut in the top of a corbel left in the rock; the corbel rounds back into the wall
  mk('osp_shoring_deck', 'diggers\' shoring: plank deck on a ledger pinned to the rock, raking struts seated in a mortised rock corbel', 28, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15;
      [4.4, 3.8, 1.4, 2.6, 2.4, 1.6].forEach((t, y) => P(img, x, y, WD, t - (y && x === 0 ? 1 : 0) - (y && y < 6 && i === 15 ? 1.6 : 0)));
      [2.8, 2.2, 2.2, 2.1, 2, 1.2].forEach((t, j) => P(img, x, 6 + j, WD, t - (j > 0 && j < 5 && hash(i >> 2, j, 111) < 0.3 ? 0.6 : 0) - (x === 0 ? 0.8 : 0))); }
    T((x0, r, t) => { if (!sup(r)) return; const cx = sx(x0, r);
      for (const bx of [cx - 5, cx + 4]) { P(img, bx, 8, IR, 3.8); P(img, bx, 9, IR, 1.6); }                                   // the pins that hold the ledger to the rock
      corbelAt(img, x0, r, 20, 8, 12, 6, TF, 2.9, { cove: [1], R2: TG, g: (dx, j) => j > 3 && dx > 1 });
      mortise(img, cx - 4, 20, 8, 3);                                                                                          // the mortise the struts stand in
      const strut = (xa, xb) => { const s2 = Math.sign(xb - xa), d = Math.abs(xb - xa); for (let k = 0; k <= 9; k++) { const x = Math.round(xa + (s2 * d * k) / 9), y = 12 + k; P(img, x, y, WD, 2.8); P(img, x + s2, y, WD, 1.8); } };
      strut(cx - 7, cx - 3); strut(cx + 6, cx + 2);
      corbelPicks(img, cx, 21, 7, 112 + t);
    });
  }),

  // 12 -- a strigillated sarcophagus lodged on rock corbels, cut in peperino (a warm grey tuff, dark-specked): its lid the walk, its
  // chest fluted in S-curved strigils (each a 3 px channel: its west wall to the light, its floor, its east wall in shadow, a broad
  // flat between), a raised tabula ansata in the middle, its name worn quite away (left blank: marks on it read as a face), corner pilasters at the ends, a moulded plinth.
  // The marble's cool grey only where an edge takes the light.
  mk('osp_sarcophagus_row', 'strigillated peperino sarcophagus on rock corbels: lid, 3 px S-strigils, a worn tabula ansata, pilasters', 40, OL, (img, n, W, T) => {
    const pe = (x, y, t) => P(img, x, y, PE, t), cool = (x, y, t = 5) => P(img, x, y, MB, t);
    for (let x = 0; x < W; x++) { const i = x & 15;
      cool(x, 0, 5); P(img, x, 1, LM, x === 0 ? 0.4 : 1.4); [1.4, 1.2, 1, 0.4, -1, 0].forEach((t, j) => (t < 0 ? cool(x, 2 + j, 4) : pe(x, 2 + j, t - (x === 0 ? 0.6 : 0))));            // the lid and its fillet
      for (let y = 8; y < 26; y++) { const sh = 2.4 * Math.sin((6.2832 * (y - 8)) / 18), u = ((((i + sh) * 3) / 16) % 1 + 1) % 1;
        let c = u < 0.19 ? (y < 16 ? idx(PE, 2) : idx(LM, 1)) : u < 0.38 ? idx(LM, 0) : u < 0.56 ? idx(PE, 0) : idx(PE, 1);
        if (y === 8) c = idx(PE, 0); else if (y > 21) c = c === idx(PE, 1) ? idx(LM, 0) : c === idx(PE, 2) ? idx(PE, 1) : c;     // the foot of the chest in its own shade
        else if (c === idx(PE, 1) && hash(i >> 1, y >> 1, 120) < 0.06) c = idx(PE, 0);                                         // the tuff's dark specks
        img.px(x, y, c); }
      [0.4, -1, 1.4, 1, 1, 0.4].forEach((t, j) => (t < 0 ? P(img, x, 26 + j, LM, 1) : pe(x, 26 + j, t))); }                                                     // the plinth, its fillet lit
    ends(img, W, 1, 32);
    T((x0, r, t) => { if (!sup(r)) return;
      if (r === 'c' || r === 's') { // the raised tabula: its top and east edges to the light, the name worn to a few scratches
        for (let y = 11; y < 22; y++) for (let x = 3; x < 13; x++) { const top = y === 11, east = x === 12, bot = y === 21, west = x === 3;
          if (top || east) cool(x0 + x, y, 4); else if (bot || west) pe(x0 + x, y, 0); else pe(x0 + x, y, 1.4); }
        gl(img, x0, 14, '.hh|hhh|.dd', { h: idx(LM, 1), d: idx(PE, 0) }); gl(img, x0 + 13, 14, 'hh.|hhh|dd.', { h: idx(LM, 1), d: idx(PE, 0) }); P(img, x0 + 15, 15, MB, 4);
        for (const [x, y] of [[9, 18], [10, 18], [10, 19], [11, 19], [4, 12], [5, 12]]) lift(img, x0 + x, y, y > 15 ? 1 : -1);   // the name worn quite away: a spall
      } else { const px = r === 'w' ? x0 + 1 : x0 + 11; for (let y = 6; y < 28; y++) [0, 1.4, 1.6, -1].forEach((tt, i) => (tt < 0 && y > 6 && y < 27 ? cool(px + i, y, 4) : pe(px + i, y, y === 27 ? 0.4 : y === 6 ? 2.2 : tt < 0 ? 2.4 : tt))); }
      corbelAt(img, x0, r, 32, 8, 12, 6, TF, 3, { cove: [2, 1] }); corbelPicks(img, sx(x0, r), 32, 8, 121 + t);
    });
  }),

  // 13 -- a flat (jack) arch of tufa voussoirs under a coping course, all in the castle's 8 px courses: at each end of the run the arch
  // springs from a skewback, the inclined bed of the springer block (coursed, a bed joint across it) set on an impost corbel; the
  // voussoirs' joints radiate from a centre far below, so they lean out at the ends and stand upright in the middle; the soffit is
  // one straight line; the key, in the middle frame, is flush with its neighbours. A single tile is one lintel arch of two voussoirs.
  mk('osp_jack_arch', 'flat arch of tufa voussoirs radiating from skewbacks, a flat soffit, the key flush, under a coping course, on impost corbels', 32, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15;
      for (let y = 0; y < 8; y++) { let t = y < 2 ? 5 : y === 2 ? 2 : y === 7 ? 0.6 : 3 + (hash(i >> 2, y >> 1, 131) < 0.2 ? -0.5 : 0) + (y === 3 ? 0.4 : 0);
        if (i === 11 && y > 2 && y < 7) t = 0.6; else if (i === 10 && y > 2 && y < 7) t += 0.6; if (x === 0 && y > 0) t -= 0.6; P(img, x, y, TF, t); } }
    // each frame's joints as [x at the soffit (row 22), x at the top (row 8)]; ab: the springer's side of the skewback ('w' west, 'e' east)
    const JOINTS = { w: [[5, 1.5], [10, 7.5]], e: [[0, 0], [5, 8], [10, 14]], m: [[0, 0], [8, 8]], c: [[0, 0], [4, 4], [12, 12]], s: [[4, 1.5], [8, 8], [11, 14]] };
    const SKEW = { w: [0, 'w'], e: [2, 'e'], s: [[0, 'w'], [2, 'e']] };
    T((x0, r, t) => { const v = variant(t, n), J = JOINTS[r] || JOINTS.m, at = (jt, y) => Math.floor(jt[0] + ((jt[1] - jt[0]) * (22 - y)) / 14 + 0.001);
      const sk = r === 's' ? SKEW.s : SKEW[r] ? [SKEW[r]] : [];
      for (let y = 8; y < 23; y++) { const cols = J.map((jt) => at(jt, y));
        for (let i = 0; i < 16; i++) { const x = x0 + i; let k = 0; for (const c of cols) if (i > c) k++;
          const joint = cols.includes(i), litE = cols.includes(i + 1) || (i === 15 && r !== 'w' && r !== 's');
          let spring = false; for (const [ji, side] of sk) { const c = cols[ji]; if ((side === 'w' && i < c) || (side === 'e' && i > c)) spring = true; }
          let tt;
          if (spring) tt = 2.7 + (y === 15 ? -2 : y === 16 ? 0.6 : 0) + (hash(i >> 1, y >> 2, 132 + t) < 0.15 ? -0.5 : 0);      // the springer, coursed
          else { const f = Math.cos((6.2832 * i) / 16 + y * 0.45 + k * 2.1 + v);
            tt = [3, 3.3, 2.8, 3.1][(k + v * 2 + (r === 'c' && k === 2 ? 1 : 0)) & 3] + (f > 0.85 ? 0.5 : f < -0.9 ? -0.5 : 0) + (hash(i >> 1, y >> 1, 133 + k + t * 5) < 0.1 ? -0.6 : 0);
            if (litE) tt += 0.7; else if (cols.includes(i - 1)) tt -= 0.4; if (joint) tt = 0.4; }
          if (y === 8) tt -= 0.6; if (y === 22 && !joint) tt -= 0.6;
          P(img, x, y, TF, tt); } }
      for (let i = 0; i < 16; i++) P(img, x0 + i, 23, TF, 1.2);                                                                 // the soffit, one straight line
      if (r === 'm') picks(img, x0, x0 + 16, 10 + v * 3, 4, 1, 134 + t, v ? [2, 13] : [5, 10]);                        // pick dressing on a few voussoirs
      if (r === 'w' || r === 'e' || r === 's') stepCorbel(img, sx(x0, r), 24, TF, 2.8, [12, 9, 6], 3);                        // the imposts
    });
    ends(img, W, 1, 24);
  }),
];
