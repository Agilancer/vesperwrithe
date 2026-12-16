// The Bone Yards ledges, part b (roster in _plats_a.mjs): six more ledges held at the wall.
import { mk, gl, hash, idx, LM, BN, EA, IR, ST, DP, DT, HL, OL, variant, flintTile, sqCorbel, bevel, shade } from './_plats_kit.mjs';
import { P } from './_plats_a.mjs';

export const ITEMS = [
  // 8 -- the wall-top of the old charnel yard: a clunch coping, two courses of tile creasing, a CLOSED corbel table: little round arches
  // in relief, their tympana filled, springing from square corbels that stand out under the band on level soffits
  mk('byp_tile_creasing', 'clunch coping, two courses of tile creasing, closed corbel table on square corbels', 23, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const end = x === 0 ? -0.5 : x === W - 1 ? 0.4 : 0;
      [2, 1, 0.6, 0.1].forEach((t, y) => P(img, x, y, BN, t + (y ? end : 0)));
      const a = x & 7, b2 = (x + 4) & 7;
      [[HL, a === 7 ? 3 : 5], [HL, 3.2], [LM, 0.2], [HL, b2 === 7 ? 3 : 4.6], [HL, 2.8]].forEach(([R, t], j) => P(img, x, 4 + j, R, t + end));
      for (let y = 9; y < 20; y++) { const i = x & 15, d = Math.hypot(i + 0.5 - 8, y + 0.5 - 19); let t = 0.4;
        if (y === 9) t = 0.1; else if (d < 5.5 && y < 19) t = d < 4.2 ? -0.2 : 1.1;                                                  // the arch ring, and the filled tympanum in it
        else if (d < 6.5 && y < 19) t = 0.1; if (y === 19) t = 0.1; if (x === 0) t -= 0.4; P(img, x, y, BN, t); } }
    // the corbels the arches spring from, across each tile line: 6 wide, standing 3 below the band, a level soffit
    for (let k = 0; k <= n; k++) { const cx = k * 16; for (let j = 0; j < 3; j++) for (let i = -3; i < 3; i++) { const x = cx + i; if (x < 0 || x >= W) continue;
      P(img, x, 20 + j, BN, j === 2 ? 0 : i === 2 || x === W - 1 ? 1 : i === -3 || x === 0 ? 0 : 0.4); } }
  }),

  // 9 -- a fragment of an old cross-shaft, its plait of interlace still sharp, built into the yard wall as a lintel on square corbels
  mk('byp_interlace_lintel', 'reused cross-shaft lintel with a two-strand interlace, on square corbels', 22, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15, end = x === 0 ? -0.5 : 0;
      [2, 1, 0.1].forEach((t, y) => P(img, x, y, BN, t + (y ? end : 0)));
      [0.1, 0.7, 0].forEach((t, j) => P(img, x, 13 + j, BN, t + end));
      for (let y = 3; y < 13; y++) P(img, x, y, EA, y === 3 ? 2 : 3);                                                            // the sunk ground of the panel
      const s1 = 7.5 + 3 * Math.sin((i / 16) * 6.283), s2 = 7.5 - 3 * Math.sin((i / 16) * 6.283), over1 = i < 4 || i >= 12;
      for (const [sy, first] of [[s1, true], [s2, false]]) { const near = Math.abs(i - 8) < 2.5 || i < 2 || i > 13, under = near && (first ? !over1 : over1);
        if (under) continue; const y0 = Math.round(sy - 1); P(img, x, y0, BN, 1.2); P(img, x, y0 + 1, BN, 0.4); P(img, x, y0 + 2, EA, 1.5); }
      if (x === 0 || x === W - 1) for (let y = 3; y < 13; y++) P(img, x, y, BN, x ? 0.9 : 0); }
    T((x0, r) => { if (r === 'm' || r === 'a') return; sqCorbel(img, r === 'w' ? x0 + 6 : r === 'e' ? x0 + 9 : x0 + 8, 16, 10, 6, BN, 0.6); });
  }),

  // 10 -- the limewashed shelf of the bone-house chapel: a frieze carved with winged hourglasses between sunk roundels, square corbels
  mk('byp_hourglass_frieze', 'limewashed shelf, frieze of winged hourglasses and sunk roundels, square corbels', 23, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const end = x === 0 ? -0.5 : x === W - 1 ? 0.4 : 0;
      [3, 1.3, 0.2].forEach((t, y) => P(img, x, y, LM, t + (y ? end : 0)));
      for (let y = 3; y < 14; y++) P(img, x, y, LM, 0.4 + end + (y === 3 ? -0.3 : 0));
      P(img, x, 14, LM, 1 + end); P(img, x, 15, LM, 0.1); }
    T((x0, r, t) => { const v = variant(t, n);
      if (r === 'c' || r === 's' || v === 1) {                                                                                     // a winged hourglass
        gl(img, x0 + 5, 4, 'hhhhhh|.b..h.|..bh..|..sh..|.b..h.|hhhhhh|ssssss', { h: idx(LM, 1.7), b: idx(LM, 1), s: idx(LM, 0) });
        for (const s of [-1, 1]) for (let k = 0; k < 3; k++) for (let q = 0; q < 4 - k; q++) { const xx = s < 0 ? x0 + 4 - q : x0 + 11 + q, yy = 5 + k * 2; P(img, xx, yy, LM, s > 0 ? 1.6 : 1.2); P(img, xx, yy + 1, LM, 0); } }
      else gl(img, x0 + 4, 4, '..ssss..|.s....h.|s......h|s......h|s......h|s......h|.s....h.|..hhhh..', { s: idx(LM, 0), h: idx(LM, 1.3) });   // a sunk roundel
      if (r === 'w' || r === 'e' || r === 'c' || r === 's') sqCorbel(img, r === 'w' ? x0 + 6 : r === 'e' ? x0 + 9 : x0 + 8, 16, 8, 7, LM, 1);
    });
  }),

  // 11 -- the gallery of the Gothic catacomb: a lit cast-iron deck edge, a fascia pierced with quatrefoils, openwork scrolled brackets
  mk('byp_cast_balcony', 'cast-iron catacomb gallery, lit deck edge, pierced quatrefoil fascia, openwork scroll brackets', 21, OL, (img, n, W, T) => {
    const hole = (i, j) => [[3.5, 1.9], [1.9, 3.5], [5.1, 3.5], [3.5, 5.1]].some(([cx, cy]) => Math.hypot(i + 0.5 - cx, j + 0.5 - cy) < 1.55) || (Math.abs(i - 3) < 1 && Math.abs(j - 3) < 1);
    bevel(img, W, IR, 5, 1);
    for (let x = 0; x < W; x++) { const end = x === 0 ? -0.8 : x === W - 1 ? 0.5 : 0, a = (x + 4) & 7;
      for (let y = 3; y < 11; y++) { const j = y - 4, inH = a < 7 && j >= 0 && j < 7 && hole(a, j);
        if (inH && x > 1 && x < W - 2) { img.px(x, y, 0); continue; }
        let t = 2.6 + end; if (j >= 0 && j < 7 && a < 7 && hole(a, j - 1) && !inH) t = 3.6; else if (j >= -1 && j < 6 && a < 7 && hole(a, j + 1)) t = 1.4;
        if (y === 3) t = 1.8; P(img, x, y, IR, t); }
      [3.6, 2.4, 1].forEach((t, j) => P(img, x, 11 + j, IR, t + end));
      if ((x & 7) === 4) { P(img, x, 6, IR, 3.8); P(img, x + 1, 6, IR, 4.4); P(img, x, 7, IR, 1.6); P(img, x + 1, 7, IR, 2.6); } }
    const br = (x, dir) => { for (let j = 0; j < 8; j++) { P(img, x, 13 + j, IR, 2.6); P(img, x + dir, 13 + j, IR, dir > 0 ? 3.4 : 1.6); }
      P(img, x, 15, IR, 4.4); P(img, x, 19, IR, 4.4);
      for (let k = 0; k < 9; k++) P(img, x + dir * k, 13, IR, 3.6);
      for (let k = 0; k <= 12; k++) { const a = (k / 12) * Math.PI / 2, xx = x + dir * Math.round(1 + 7 * Math.sin(a)), yy = 13 + Math.round(7 - 7 * Math.cos(a)); P(img, xx, 20 - (yy - 13), IR, 3.2); }
      for (const [dx, dy, tt] of [[2, 2, 3.8], [3, 2, 3.2], [4, 3, 2.6], [3, 4, 2.4], [2, 4, 1.6], [2, 3, 1]]) P(img, x + dir * dx, 13 + dy, IR, tt); };
    T((x0, r) => { if (r === 'w') br(x0 + 2, 1); if (r === 'e') br(x0 + 13, -1); if (r === 'c' || r === 's') br(x0 + 4, 1); });
  }),

  // 12 -- the old way to carry a wall walk out over a drop: three courses of knapped flint, each oversailing the one below, a freestone capping
  mk('byp_flint_corbelling', 'worn freestone capping over three oversailing courses of knapped flint', 24, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) [3, 1.4, 1, 0.2].forEach((t, y) => P(img, x, y, LM, t + (y > 0 && x === 0 ? -0.5 : y > 0 && x === W - 1 ? 0.5 : 0)));
    T((x0, r, t) => { const v = variant(t, n);
      [[4, 11, 0], [11, 17, r === 's' ? 2 : 3], [17, 23, r === 's' ? 4 : 6]].forEach(([y0, y1, ins], c) => { flintTile(img, x0, y0, y1, (v + c) % 3, 3 + c);
        for (let i = 0; i < 16; i++) P(img, x0 + i, y0, LM, 0.1);
        if (c && (r === 'w' || r === 's')) for (let y = y0; y < y1; y++) for (let i = 0; i < ins; i++) img.px(x0 + i, y, 0);
        if (c && (r === 'e' || r === 's')) for (let y = y0; y < y1; y++) for (let i = 16 - ins; i < 16; i++) img.px(x0 + i, y, 0); });
    });
    shade(img, (x, y) => { const c = img.get(x, y); return c === idx(LM, 1) || c === idx(LM, 0.6) ? -1 : 0; }, 4, 24);                 // the lime a step down
  }),

  // 13 -- a ledge of the bedrock chalk the deep graves are cut through, the grave earth under it cut back square: a seam of black flint
  // nodules in the chalk, a straight underside, a dark lip
  mk('byp_chalk_shelf', 'bedrock chalk over a band of grave earth: flint seam, straight underside, dark lip', 19, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15, end = x === 0 ? -0.6 : x === W - 1 ? 0.5 : 0;
      for (let y = 0; y < 11; y++) { let t = y === 0 ? 3 : y === 1 ? 1.6 : y === 10 ? 0.1 : 0.7; if (y === 5) t = 0.2; if (y === 6) t = 1;          // a bedding plane
        if (y > 1 && y < 10 && (i === 5 || i === 12) && (y < 5) !== (i === 12)) t = 0.1; P(img, x, y, LM, t + (y ? end : 0)); }
      for (let y = 11; y < 18; y++) P(img, x, y, DT, (y === 11 ? 3.2 : y === 17 ? 1 : 2.4) + end + (y > 12 && y < 17 && hash(i >> 1, y >> 1, 7) < 0.25 ? -0.6 : 0)); }
    T((x0, r, t) => { const v = variant(t, n);
      for (const [nx, ny, nw, nh] of [[1 + v, 7, 6, 3], [9 - v, 7, 5, 3]]) for (let j = 0; j < nh; j++) for (let i = 0; i < nw; i++) { if ((j === 0 || j === nh - 1) && (i === 0 || i === nw - 1)) continue;
        P(img, x0 + nx + i, ny + j, j === 0 ? BN : DP, j === 0 ? 1 : i > nw / 2 && j < 2 ? 2.4 : 1.2); }
      for (const [px, py] of [[3 + v * 3, 13], [11 - v, 15]]) gl(img, x0 + px, py, 'hb|bs', { h: idx(LM, 1), b: idx(LM, 0.4), s: idx(DT, 1) });         // chalk lumps in the earth
    });
  }),
];
