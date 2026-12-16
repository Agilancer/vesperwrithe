// The Ossuary Catacombs ledges, part b (roster in _plats_a.mjs): six more held at the wall.
import { mk, gl, rc, hash, idx, TF, TG, LM, DP, HL, IR, WD, BW, BB, OL, P, lift, variant, sup, sx, ends, bevel, tufaFace, picks, sqCorbel, stepCorbel,
  boneEnd, femur, clayLamp, marks, strokes, MB } from './_plats_kit.mjs';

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
    for (let x = 0; x < W; x++) { P(img, x, 0, TF, 5); P(img, x, 1, TF, 5 - (x === 0 ? 1 : 0)); P(img, x, 2, TF, 2); }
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

  // 11 -- the diggers' shoring where the rock is rotten: a deck of planks on a heavy header, held by posts with a knee brace each
  // side, each post standing on a sole block let into the rock; iron dogs where brace meets post
  mk('osp_shoring_deck', 'diggers\' shoring: plank deck on a ledger pinned to the rock, raking struts to rock-cut corbels', 30, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15;
      [4.4, 3.8, 1.4, 2.6, 2.4, 1.6].forEach((t, y) => P(img, x, y, WD, t - (y && x === 0 ? 1 : 0) - (y && y < 6 && i === 15 ? 1.6 : 0)));
      [2.8, 2.2, 2.2, 2.1, 2, 1.2].forEach((t, j) => P(img, x, 6 + j, WD, t - (j > 0 && j < 5 && hash(i >> 2, j, 111) < 0.3 ? 0.6 : 0) - (x === 0 ? 0.8 : 0))); }
    T((x0, r, t) => { if (!sup(r)) return; const cx = sx(x0, r);
      for (const bx of [cx - 5, cx + 4]) { P(img, bx, 8, IR, 3.8); P(img, bx, 9, IR, 1.6); }                                   // the pins that hold the ledger to the rock
      const strut = (xa, xb) => { const s2 = Math.sign(xb - xa), n = Math.abs(xb - xa); for (let k = 0; k <= 10; k++) { const x = Math.round(xa + (s2 * n * k) / 10), y = 12 + k; P(img, x, y, WD, 2.8); P(img, x + s2, y, WD, 1.8); } };
      strut(cx - 7, cx - 3); strut(cx + 6, cx + 2);
      sqCorbel(img, cx, 22, 10, 8, TF, 2.8, { f: (i, j) => (hash(i >> 1, j >> 1, 112 + t) < 0.15 ? -0.6 : 0) });             // the corbel left in the rock
      for (const [x, y] of [[cx - 3, 22], [cx + 2, 22]]) { P(img, x, y, IR, 3.4); P(img, x + 1, y, IR, 2); }
    });
  }),

  // 12 -- a strigillated sarcophagus lodged on rock corbels: its lid the walk, its chest fluted in S-curves, a tabula ansata with a
  // worn name in the middle, corner pilasters at the ends, a moulded plinth; limestone held to a middle tone
  mk('osp_sarcophagus_row', 'strigillated limestone sarcophagus on rock corbels: lid, S-flutes, tabula ansata, pilasters', 40, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15;
      [6, 4, 3.4, 3, 2.4, 1.6, 3.4, 1.4].forEach((t, y) => P(img, x, y, MB, t));
      for (let y = 8; y < 26; y++) { const sh = Math.round(1.4 * Math.sin((6.2832 * (y - 8)) / 18)), u = (((i + sh) % 4) + 4) % 4; P(img, x, y, MB, [1.2, 2.2, 3, y < 16 ? 4 : 3.4][u] - (y > 21 ? 0.6 : 0)); }
      [1.4, 3.6, 3, 2.6, 2.4, 1.4].forEach((t, j) => P(img, x, 26 + j, MB, t)); }
    ends(img, W, 1, 32);
    T((x0, r, t) => { if (!sup(r)) return; const cx = sx(x0, r);
      if (r === 'c' || r === 's') { for (let y = 11; y < 22; y++) for (let x = 2; x < 14; x++) P(img, x0 + x, y, MB, y === 11 || x === 2 ? 1.4 : y === 21 || x === 13 ? 4 : 3);
        gl(img, x0, 14, '.hh|hhh|.hh', { h: idx(MB, 3) }); gl(img, x0 + 13, 14, 'hh.|hhh|hh.', { h: idx(MB, 3) }); lift(img, x0, 16, -1); lift(img, x0 + 15, 16, -1);
        strokes(img, x0 + 4, 14, 8, 2, idx(MB, 1), idx(MB, 4), 121 + t); }
      else { const px = r === 'w' ? x0 + 1 : x0 + 11; for (let y = 6; y < 28; y++) [1.2, 4, 3.4, 2.6].forEach((tt, i) => P(img, px + i, y, MB, y === 6 ? 4.4 : y === 27 ? 1.6 : tt)); }
      sqCorbel(img, cx, 32, 12, 8, TF, 2.8);
    });
  }),

  // 13 -- a flat arch of splayed tufa voussoirs (one arch to a tile, the skewbacks shared) under a coping course, all in the castle's
  // 8 px courses; in the middle arch the keystone has slipped, its bed open; impost corbels under the springings
  mk('osp_jack_arch', 'flat arch of tufa voussoirs leaning out from the key under a coping course, a slipped key, impost corbels', 31, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15;
      for (let y = 0; y < 8; y++) { let t = y < 2 ? 5 : y === 2 ? 2 : y === 7 ? 0.6 : 3 + (hash(i >> 2, y >> 1, 131) < 0.2 ? -0.5 : 0) + (y === 3 ? 0.4 : 0);
        if (i === 7 && y > 2 && y < 7) t = 0.6; else if (i === 6 && y > 2 && y < 7) t += 0.6; if (x === 0 && y > 0) t -= 0.6; P(img, x, y, TF, t); } }
    // the joints lean outward from the key a px every 4 rows; the outer two meet the next arch's at the tile line, above which one
    // upright joint parts the arches; voussoir k: 0 / 4 the shared skewback, 1 / 3 the haunches, 2 the key
    const J = (y) => { const s2 = (23 - y) / 4; return [Math.max(0, 3 - s2), 6.5 - s2, 9.5 + s2, Math.min(16, 13 + s2)]; };
    const vk = (u, y) => { const j = J(y); let k = 0; for (const v of j) if (u > v) k++; return k; };
    const TONE = [3, 3.1, 3.3, 2.9, 3];
    for (let x = 0; x < W; x++) { const i = x & 15, u = i + 0.5;
      for (let y = 8; y < 24; y++) { const j = J(y), joint = j.some((v) => Math.abs(u - v) < 0.5) || (i === 0 && j[0] <= 0.5), k = vk(u, y), litE = j.some((v) => v - u >= 0.5 && v - u < 1.5);
        let t = TONE[k] + (y === 8 ? 0.6 : 0) + (litE ? 0.7 : 0); if (y === 23) t = 1.4; if (joint && y < 23) t = 0.4; P(img, x, y, TF, t); }
      P(img, x, 24, TF, 0.6); }
    ends(img, W, 1, 25);
    T((x0, r) => { if (!sup(r)) return;
      if (r === 'c' || r === 's') { // the key has slipped 2 px: its bed open over it, its foot hanging under the soffit
        const key = []; for (let y = 8; y < 24; y++) for (let i = 0; i < 16; i++) if (vk(i + 0.5, y) === 2 && !J(y).some((v) => Math.abs(i + 0.5 - v) < 0.5)) key.push([i, y, img.get(x0 + i, y)]);
        for (const [i, y] of key) if (y < 10) img.px(x0 + i, y, DP[0]);
        for (const [i, y, c] of key) if (y + 2 < 26) img.px(x0 + i, y + 2, c);
        for (const [i, y] of key) if (y === 23) { P(img, x0 + i, 25, TF, 1.2); } }
      stepCorbel(img, sx(x0, r), 25, TF, 2.8, [12, 8], 3);
    });
  }),
];
