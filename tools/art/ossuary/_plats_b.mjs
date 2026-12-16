// The Ossuary Catacombs ledges, part b (roster in _plats_a.mjs): six more held at the wall.
import { mk, gl, rc, hash, idx, TF, TG, LM, DP, HL, IR, WD, BW, BB, OL, P, lift, variant, sup, sx, ends, bevel, tufaFace, picks, sqCorbel, stepCorbel,
  boneEnd, femur, clayLamp, marks } from './_plats_kit.mjs';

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
  // 8 -- where the vault gave way: a great block of the tufa fell and lodged on the heap of its own rubble. Its face is split, the
  // blocks of it tight against each other; the heap under it is the support, a femur from the grave it broke into showing in the heap
  mk('osp_fallen_block', 'a fallen block of the vault lodged on its rubble: split face, a femur in the heap', 26, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { P(img, x, 0, TF, 4.4); P(img, x, 1, TF, 3.8 - (x === 0 ? 1 : 0)); P(img, x, 2, TF, 2.2); }
    tufaFace(img, 0, W, 3, 16, 3, 81, { grey: 0.15 });
    for (let x = 0; x < W; x++) { P(img, x, 16, TF, 1.6); P(img, x, 17, TF, 0.8); }
    T((x0, r, t) => { const v = variant(t, n);
      for (let y = 2; y < 17; y++) { const i = y < 7 ? 15 : y < 12 ? 14 : 15; P(img, x0 + i, y, TF, 0.8); if (i === 14) P(img, x0 + 15, y, TF, 3.6); }   // the split between two blocks
      const cr = v === 1 ? [[5, 3], [6, 5], [6, 7], [8, 9], [8, 11], [9, 13]] : [[9, 4], [9, 6], [8, 8], [8, 10]];
      for (const [i, y] of cr) { lift(img, x0 + i, y, -2); lift(img, x0 + i, y + 1, -2); lift(img, x0 + i + 1, y, 1); }
      for (let i = 0; i < 16; i++) if (hash(i >> 2, 1, 82 + v) < 0.5) lift(img, x0 + i, 9, -1);                                       // a bedding line in the block
      if (!sup(r)) return; const cx = sx(x0, r);
      rc(img, cx - 6, 18, 12, 8, HL[1]);
      [[cx - 6, 21, 5, 5], [cx - 1, 22, 4, 4], [cx + 3, 21, 4, 5], [cx - 5, 18, 5, 4], [cx, 18, 6, 4]].forEach(([x, y, w, h], k) => lump(img, x, y, w, h, 2.8, 83 + k + t * 7));
      if (r === 'c' || r === 's') femur(img, cx - 6, 20, 10, BB, 2.6);
    });
    ends(img, W, 1, 18);
  }),

  // 9 -- a shelf along the gallery with small round-headed niches cut in its face for the lamps (all cold now): each holds a clay
  // lamp, its nozzle to the east; over each the soot of centuries fans up the face; square rock corbels under
  mk('osp_lamp_niche_shelf', 'tufa shelf with lamp niches in its face: unlit clay lamps, soot fanned over them', 22, OL, (img, n, W, T) => {
    bevel(img, W, TF, 5, 2);
    tufaFace(img, 0, W, 3, 13, 2.8, 91);
    for (let x = 0; x < W; x++) { P(img, x, 3, TF, 2.2); P(img, x, 13, TF, 1.2); }
    picks(img, 0, W, 4, 4, 1, 92, [3, 12]);
    T((x0, r) => { if (!sup(r)) return; const cx = sx(x0, r);
      for (let j = 0; j < 7; j++) { const hw = j === 0 ? 2 : j === 1 ? 4 : 5; for (let i = -hw; i < hw; i++) P(img, cx + i, 5 + j, DP, j < 2 ? 0 : 0.6 + (i === -hw ? 0.6 : 0)); }
      for (let i = -5; i < 5; i++) { P(img, cx + i, 12, TF, 3.6); }
      for (let j = 6; j < 12; j++) P(img, cx + 5, j, TF, 3.8);                                                                     // the niche's east cheek, to the light
      clayLamp(img, cx - 4, 8, 2.2);
      [[3, 2], [4, 3]].forEach(([y, hw]) => { for (let i = -hw; i < hw; i++) lift(img, cx + i, y, -1 - (Math.abs(i + 0.5) < hw - 1 ? 1 : 0)); });   // the soot fan
      lift(img, cx - 1, 2, -1); lift(img, cx, 2, -1);
      sqCorbel(img, cx, 14, 10, 8, TF, 2.8);
    });
    ends(img, W, 1, 14);
  }),

  // 10 -- a balcony of the brethren's chapel: a tufa slab on a fascia of femurs crossed in saltires (one pair to a tile, the front
  // bone lit, the back one a step down), on corbels of long bones bundled upright and bound with an iron band
  mk('osp_bone_balcony', 'bone balcony: tufa slab, a fascia of crossed femurs, corbels of bundled long bones bound in iron', 30, OL, (img, n, W, T) => {
    bevel(img, W, TF, 5, 1.6);
    for (let x = 0; x < W; x++) { P(img, x, 3, TF, 2.8); P(img, x, 4, TF, 1.2); for (let y = 5; y < 16; y++) img.px(x, y, HL[1]); P(img, x, 15, HL, 2); P(img, x, 16, TF, 2.6); P(img, x, 17, TF, 1.2); }
    T((x0, r, t) => { const v = variant(t, n);
      slantBone(img, x0 + 2, 6, x0 + 13, 12, BW, v === 1 ? 2 : 2.2); slantBone(img, x0 + 13, 6, x0 + 2, 12, BW, 2.8);
      if (!sup(r)) return; const cx = sx(x0, r);
      for (let y = 18; y < 30; y++) for (let i = -6; i < 6; i++) img.px(cx + i, y, HL[1]);
      for (let k = 0; k < 3; k++) { const bx = cx - 6 + k * 4, b = 2.6 + (k === 2 ? 0.3 : k === 0 ? -0.3 : 0);   // three long bones upright, knuckled at both ends
        for (let y = 18; y < 30; y++) { const knob = y < 20 || y > 27;
          if (knob) { P(img, bx, y, BW, b - 1); P(img, bx + 1, y, BW, b + (y === 18 ? 1.4 : 0)); P(img, bx + 2, y, BW, b + (y === 18 ? 1 : 0.6)); P(img, bx + 3, y, BW, b - (y === 29 ? 1.4 : 0.4)); if (y === 29) P(img, bx + 1, y, BW, b - 1.4); }
          else { P(img, bx + 1, y, BW, b - 0.6); P(img, bx + 2, y, BW, b + 0.6); } } }
      for (let i = -6; i < 6; i++) { P(img, cx + i, 23, IR, i === -6 ? 1.6 : 3); P(img, cx + i, 24, IR, i === -6 ? 1 : 1.6); }
      P(img, cx + 4, 23, IR, 4.4);
    });
    ends(img, W, 1, 18, -1, 0.4);
  }),

  // 11 -- the diggers' shoring where the rock is rotten: a deck of planks on a heavy header, held by posts with a knee brace each
  // side, each post standing on a sole block let into the rock; iron dogs where brace meets post
  mk('osp_shoring_deck', 'diggers\' shoring: plank deck on a header, posts with knee braces on sole blocks', 30, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15;
      [4.4, 3.8, 1.4, 2.6, 2.4, 1.6].forEach((t, y) => P(img, x, y, WD, t - (y && x === 0 ? 1 : 0) - (y && y < 6 && i === 15 ? 1.6 : 0)));
      [2.8, 2.2, 2.2, 2.1, 2, 1.2].forEach((t, j) => P(img, x, 6 + j, WD, t - (j > 0 && j < 5 && hash(i >> 2, j, 111) < 0.3 ? 0.6 : 0) - (x === 0 ? 0.8 : 0))); }
    T((x0, r, t) => { if (!sup(r)) return; const cx = sx(x0, r);
      const brace = (xa, xb) => { const s = Math.sign(xb - xa); for (let k = 0; k <= 6; k++) { const x = xa + s * k, y = 18 - k; P(img, x, y, WD, 2.8); P(img, x, y + 1, WD, 1.6); if (k < 6) P(img, x + s, y, WD, 2.2); } };
      brace(cx - 3, cx - 8); brace(cx + 2, cx + 7);
      for (let y = 12; y < 27; y++) [1.4, 2.2, 2.8, 3.2].forEach((tt, i) => P(img, cx - 2 + i, y, WD, tt - (hash(i, y >> 2, 112 + t) < 0.15 ? 0.6 : 0)));
      for (const [x, y] of [[cx - 3, 17], [cx + 2, 17]]) { P(img, x, y, IR, 3.6); P(img, x, y + 1, IR, 1.6); }
      for (let j = 0; j < 4; j++) for (let i = -5; i < 5; i++) P(img, cx + i, 26 + j, TF, (j === 0 ? 3.6 : j === 3 ? 1.4 : 2.8) + (i === 4 && j && j < 3 ? 0.6 : i === -5 && j ? -0.6 : 0));
    });
  }),

  // 12 -- a strigillated sarcophagus lodged on rock corbels: its lid the walk, its chest fluted in S-curves, a tabula ansata with a
  // worn name in the middle, corner pilasters at the ends, a moulded plinth; limestone held to a middle tone
  mk('osp_sarcophagus_row', 'strigillated limestone sarcophagus on rock corbels: lid, S-flutes, tabula ansata, pilasters', 40, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15;
      [3, 2.4, 1.6, 1.2, 0.6, 0.2, 1.6, 0.4].forEach((t, y) => P(img, x, y, LM, t));
      for (let y = 8; y < 26; y++) { const sh = Math.round(1.4 * Math.sin((6.2832 * (y - 8)) / 18)), u = (((i + sh) % 4) + 4) % 4; P(img, x, y, LM, [0.2, 0.6, 0.9, y < 16 ? 1.6 : 1.2][u] - (y > 21 ? 0.4 : 0)); }
      [0.4, 1.4, 1, 0.8, 0.8, 0.2].forEach((t, j) => P(img, x, 26 + j, LM, t)); }
    ends(img, W, 1, 32);
    T((x0, r, t) => { if (!sup(r)) return; const cx = sx(x0, r);
      if (r === 'c' || r === 's') { for (let y = 11; y < 22; y++) for (let x = 2; x < 14; x++) P(img, x0 + x, y, LM, y === 11 || x === 2 ? 0.2 : y === 21 || x === 13 ? 1.6 : 1);
        gl(img, x0, 14, '.hh|hhh|.hh', { h: idx(LM, 1) }); gl(img, x0 + 13, 14, 'hh.|hhh|hh.', { h: idx(LM, 1) }); lift(img, x0, 16, -1); lift(img, x0 + 15, 16, -1);
        marks(img, x0 + 4, 13, 8, idx(LM, 0), undefined, 121 + t); marks(img, x0 + 4, 17, 6, idx(LM, 0), undefined, 122 + t); }
      else { const px = r === 'w' ? x0 + 1 : x0 + 11; for (let y = 6; y < 28; y++) [0.2, 1.6, 1.2, 0.8].forEach((tt, i) => P(img, px + i, y, LM, y === 6 ? 2 : y === 27 ? 0.4 : tt)); }
      sqCorbel(img, cx, 32, 12, 8, TF, 2.8);
    });
  }),

  // 13 -- a flat arch of splayed tufa voussoirs (one arch to a tile, the skewbacks shared) under a coping course, all in the castle's
  // 8 px courses; in the middle arch the keystone has slipped, its bed open; impost corbels under the springings
  mk('osp_jack_arch', 'flat arch of splayed tufa voussoirs under a coping course, a slipped keystone, impost corbels', 31, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15;
      for (let y = 0; y < 8; y++) { let t = y === 0 ? 4.4 : y === 1 ? 3.6 : y === 7 ? 1.2 : 3 + (hash(i >> 2, y >> 1, 131) < 0.2 ? -0.5 : 0); if ((i === 7) && y > 0 && y < 7) t = 1.2; else if (i === 6 && y > 1 && y < 7) t += 0.5; P(img, x, y, TF, t); } }
    const B = [0, 5, 11, 16], at = (j, y) => B[j] + (8 + (B[j] - 8) * 0.72 - B[j]) * ((y - 8) / 15);
    for (let x = 0; x < W; x++) { const i = x & 15;
      for (let y = 8; y < 24; y++) { const u = i + 0.5; let k = -1, joint = false;
        let lit = false; for (let j = 0; j < 4; j++) { const d = u - at(j, y); if (Math.abs(d) < 0.5) joint = true; else if (d <= -0.5 && d > -1.5) lit = true; } for (let j = 0; j < 3; j++) if (u > at(j, y) && u < at(j + 1, y)) k = j;
        let t = 3 + (k < 0 ? 0.2 : (hash(k, 0, 132) - 0.5) * 0.9) + (k === 1 ? 0.3 : 0); if (y === 8) t += 0.4; if (y === 23) t = 1.6; if (joint && y < 23) t = 1.2; else if (lit && y < 23) t += 0.6;
        P(img, x, y, TF, t); }
      P(img, x, 24, TF, 0.8); }
    ends(img, W, 1, 25);
    T((x0, r) => { if (!sup(r)) return;
      if (r === 'c' || r === 's') for (let y = 8; y < 23; y++) for (let i = 0; i < 16; i++) { const u = i + 0.5; if (u > at(1, y) + 0.5 && u < at(2, y) - 0.5) { if (y === 8) P(img, x0 + i, y, DP, 0.6); else if (y === 9) lift(img, x0 + i, y, 1); } else if (Math.abs(u - at(1, y)) < 0.6 || Math.abs(u - at(2, y)) < 0.6) P(img, x0 + i, y, DP, 1); }
      stepCorbel(img, sx(x0, r), 25, TF, 2.8, [12, 8], 3);
    });
  }),
];
