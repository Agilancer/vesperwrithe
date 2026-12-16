// The Bone Yards ledges, part b (roster in _plats_a.mjs): six more ledges held at the wall.
import { mk, gl, hash, idx, LM, BN, EA, WD, IR, ST, DP, RU, BZ, GR, HL, DT, OL, variant, flintTile } from './_plats_kit.mjs';
import { P, stepCorbel } from './_plats_a.mjs';
import { Z } from './_plats_kit.mjs';
const E_FB = Z.fleshB;

const skull = (img, x, y, R, b) => gl(img, x, y, '..sbbh..|.sbbbhh.|sbbbbbhb|sddbbddb|sddsbdds|.sbbnbs.|..sbbs..', { h: idx(R, b + 0.7), b: idx(R, b), s: idx(R, b - 0.8), d: idx(EA, 0), n: idx(EA, 1) });
const knob = (img, x, y, b = 1.1) => gl(img, x, y, '.bh|sbb|.s.', { h: idx(BN, b + 0.7), b: idx(BN, b), s: idx(BN, b - 0.8) });
// a long bone from (xa, ya) to (xb, yb), 2 px thick, lit along its upper edge, a knuckle at each end
function bone(img, xa, ya, xb, yb) {
  const n = Math.max(Math.abs(xb - xa), Math.abs(yb - ya));
  for (let k = 0; k <= n; k++) { const x = Math.round(xa + ((xb - xa) * k) / n), y = Math.round(ya + ((yb - ya) * k) / n); P(img, x, y, BN, 1.6); P(img, x, y + 1, BN, 0.8); }
  for (const [x, y] of [[xa, ya], [xb, yb]]) { P(img, x - 1, y, BN, 1.4); P(img, x + 1, y, BN, 1.8); P(img, x - 1, y + 1, BN, 0.7); P(img, x + 1, y + 1, BN, 1.1); }
}

export const ITEMS = [
  // 8 -- the wall-top of the old charnel yard: a clunch coping, two courses of tile creasing, a clunch corbel table of round arches
  mk('byp_tile_creasing', 'clunch coping, two courses of tile creasing, round-arched clunch corbel table', 22, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15, end = x === 0 ? -0.6 : x === W - 1 ? 0.4 : 0;
      [2, 1.6, 1.4, 0.5].forEach((t, y) => P(img, x, y, BN, t + (y ? end : 0)));
      const a = x & 7, b2 = (x + 4) & 7;
      [[HL, a === 7 ? 3 : 5.4], [HL, 3.2], [LM, 0.9], [HL, b2 === 7 ? 3 : 5], [HL, 2.8]].forEach(([R, t], j) => P(img, x, 4 + j, R, t + end));
      for (let y = 9; y < 15; y++) P(img, x, y, BN, (y === 9 ? 0.6 : y === 14 ? 0.9 : 1.3) + (i === 15 && y > 9 ? -0.6 : 0) + ((i * 3 + y * 5) % 11 === 0 ? -0.2 : 0) + end);
    }
    // the corbel table: round arches 8 wide spring from corbels 8 wide that sit across each tile line; voussoirs with radial joints
    for (let x = 0; x < W; x++) for (let y = 15; y < 22; y++) { const i = x & 15, d = Math.hypot(i + 0.5 - 8, y + 0.5 - 19), ang = Math.atan2(19 - (y + 0.5), i + 0.5 - 8);
      if (i >= 4 && i <= 11) { if (d < 3.6 || y >= 19) continue;                                         // under the arch: open air
        if (d < 5.6) { const q = (ang / Math.PI) * 5; let t = 1.6 + (d > 4.8 ? -0.3 : 0.1); if (Math.abs(q - Math.round(q)) < 0.14 && d > 3.9) t = 0.8; P(img, x, y, BN, t); continue; }
        P(img, x, y, BN, 1.25); continue; }
      const k = i >= 12 ? i - 12 : i + 4;                                                                    // 0..7 across the corbel
      let t = k === 0 ? 1 : k === 7 ? 1.9 : 1.45; if (y === 19) t -= 0.5; if (y === 21) t = k === 0 || k === 7 ? 0.8 : 1.1; if (y === 20 && (k === 0)) t -= 0.3;
      P(img, x, y, BN, t); }
    for (let y = 15; y < 22; y++) { if (img.get(0, y)) P(img, 0, y, BN, 0.9); if (img.get(W - 1, y)) P(img, W - 1, y, BN, 1.8); }   // the returns at the ends
  }),

  // 9 -- the thatched hood over a vault door: a block-cut sedge ridge pinned with hazel liggers, a weathered reed coat, a rounded cut
  // eave, carried on oak spurs
  mk('byp_thatch_hood', 'reed thatch hood: block-cut sedge ridge with hazel liggers, rounded cut eave, oak spurs', 27, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15, end = x === 0 ? -0.7 : 0, sc = Math.abs(((x + 4) & 7) - 3.5);
      for (let y = 0; y < 20; y++) { let R = BZ, t;
        if (y === 0) t = 4.1; else if (y < 7) t = [0, 3.3, 2.8, 2.9, 2.7, 2.5, 2.3][y];                        // the ridge: sedge, darker than the coat
        else if (y === 7 || y === 8) t = y - 6 > (3.5 - sc) * 0.9 ? 1.4 : 2.2;                                    // the ridge's scalloped foot casts onto the coat
        else if (y < 17) { R = DT; t = 3.3 - (y > 14 ? 0.3 : 0) + (y === 9 ? -0.6 : 0); }                                   // the coat, weathered grey
        else { R = DT; t = [3.4, 2.4, 1.4][y - 17]; }
        if (y >= 10 && y < 17 && hash(i, y >> 2, 83) < 0.14) { R = BZ; t = 3.2; }                                   // newer straw showing through
        P(img, x, y, R, t + end); } }
    T((x0, r, t) => { const v = variant(t, n);
      for (let i = 0; i < 16; i++) { P(img, x0 + i, 2, BZ, 4.6); P(img, x0 + i, 3, BZ, 2); P(img, x0 + i, 5, BZ, 4.4); }   // two liggers
      for (const s of [3, 11]) { P(img, x0 + s, 4, BZ, 4.4); P(img, x0 + s + 1, 4, BZ, 1.8); }                       // spar heads between them
      // the coat: stems drawn down in uneven runs, a dark east-side shadow on each so they read as strands, not a hatch
      for (let k = 0; k < 7; k++) { const sx = x0 + 1 + Math.floor(hash(k, t + v * 5, 31) * 13), sy = 9 + Math.floor(hash(k, t, 32) * 4), len = 3 + Math.floor(hash(k, t, 33) * 4);
        for (let j = 0; j < len && sy + j < 17; j++) { P(img, sx, sy + j, DT, 4); P(img, sx + 1, sy + j, DT, 2.3); } }
      for (let i = 0; i < 16; i += 2 + (i % 3 === 0 ? 1 : 0)) { P(img, x0 + i, 17, DT, 2.2); P(img, x0 + i + 1, 17, DT, 3.8); }                     // butt ends in the cut eave
      if (v === 1 || r === 'c') { const mx = x0 + 3 + Math.floor(hash(t, 2, 35) * 7); gl(img, mx, 12, '.hh..|bbbbh|.sbs.', { h: idx(GR, 3), b: idx(GR, 2), s: idx(GR, 1) }); }
      // the eave is rounded off at the ends
      if (r === 'w' || r === 's') for (const [i, y] of [[0, 19], [1, 19], [0, 18]]) img.px(x0 + i, y, 0);
      if (r === 'e' || r === 's') for (const [i, y] of [[15, 19], [14, 19], [15, 18]]) img.px(x0 + i, y, 0);
      // the oak spurs: a pegged wall piece and a solid curved web under the eave
      const spur = (x, dir) => { for (let j = 0; j < 7; j++) { P(img, x, 20 + j, WD, 1.8); P(img, x + dir, 20 + j, WD, dir > 0 ? 3 : 1.5); }
        for (let j = 0; j < 6; j++) for (let k = 2; k < 8; k++) { const e = 1 - (k - 1) / 7 - (j / 6) ** 1.6; if (e < 0) continue; P(img, x + dir * k, 20 + j, WD, j === 0 ? 1.4 : e < 0.15 ? (dir > 0 ? 3.2 : 2.6) : 2.3); }
        P(img, x, 22, WD, 4); P(img, x, 25, WD, 4); };
      if (r === 'w') spur(x0 + 2, 1); if (r === 'e') spur(x0 + 13, -1); if (r === 'c' || r === 's') spur(x0 + 5, 1);
    });
  }),

  // 10 -- the ossuary chapel's shelf: limewashed, its frieze set with skulls and crossed long bones, carried on corbels of bone ends
  mk('byp_bone_frieze', 'limewashed ossuary shelf, skulls and crossed bones in its frieze, bone-end corbels', 25, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const end = x === 0 ? -0.6 : x === W - 1 ? 0.4 : 0;
      [2.6, 2.1, 0.8].forEach((t, y) => P(img, x, y, LM, t + (y ? end : 0)));
      for (let y = 3; y < 14; y++) P(img, x, y, LM, 1.5 + end + (y === 3 ? -0.4 : 0));
      P(img, x, 14, LM, 1.9 + end); P(img, x, 15, LM, 0.7); }
    T((x0, r, t) => { const v = variant(t, n);
      if (r === 'c' || r === 's' || v === 1) { if (r === 'c' || r === 's') { bone(img, x0 + 2, 5, x0 + 13, 11); bone(img, x0 + 13, 5, x0 + 2, 11); } skull(img, x0 + 4, 5, BN, 1.3); }
      else { bone(img, x0 + 3, 5, x0 + 12, 11); bone(img, x0 + 12, 5, x0 + 3, 11); }
      if (r === 'w' || r === 'e' || r === 'c' || r === 's') { const cx = r === 'w' ? x0 + 7 : r === 'e' ? x0 + 9 : x0 + 8;
        [[13, 16], [10, 19], [7, 22]].forEach(([w, y], q) => { const xa = cx - (w >> 1); for (let j = 0; j < 3; j++) for (let i = 0; i < w; i++) P(img, xa + i, y + j, LM, j === 0 ? (q ? 0.7 : 0.5) : i === w - 1 ? 1.6 : i === 0 ? 0.8 : 1.15);
          for (let i = 1; i < w - 1; i++) { P(img, xa + i, y + 1, BN, 1.5); P(img, xa + i, y + 2, BN, 0.7); }          // a long bone laid along each course
          for (const ex of [xa, xa + w - 1]) { P(img, ex, y + 1, BN, ex === xa ? 1.1 : 1.9); P(img, ex, y + 2, BN, ex === xa ? 0.6 : 1.2); } }); }
    });
  }),

  // 11 -- the gallery of the Gothic catacomb: a cast-iron deck edge, a fascia pierced with quatrefoils, openwork scrolled brackets
  mk('byp_cast_balcony', 'cast-iron catacomb gallery, pierced quatrefoil fascia, openwork scroll brackets', 21, OL, (img, n, W, T) => {
    const hole = (i, j) => [[3.5, 1.9], [1.9, 3.5], [5.1, 3.5], [3.5, 5.1]].some(([cx, cy]) => Math.hypot(i + 0.5 - cx, j + 0.5 - cy) < 1.55) || (Math.abs(i - 3) < 1 && Math.abs(j - 3) < 1);
    for (let x = 0; x < W; x++) { const end = x === 0 ? -0.8 : x === W - 1 ? 0.5 : 0, a = (x + 4) & 7;
      [4, 3, 1.2].forEach((t, y) => P(img, x, y, IR, t + (y ? end : 0)));
      for (let y = 3; y < 11; y++) { const j = y - 4, inH = a >= 0 && a < 7 && j >= 0 && j < 7 && hole(a, j);
        if (inH && x > 1 && x < W - 2) { img.px(x, y, 0); continue; }
        let t = 2.1 + end; if (j >= 0 && j < 7 && a < 7 && hole(a, j - 1) && !inH) t = 3.1; else if (j >= -1 && j < 6 && a < 7 && hole(a, j + 1)) t = 1.2;
        if (y === 3) t = 1.6; P(img, x, y, IR, t); }
      [3.2, 2.2, 1].forEach((t, j) => P(img, x, 11 + j, IR, t + end));
      if ((x & 7) === 4) { P(img, x, 6, IR, 3.6); P(img, x + 1, 6, IR, 4); P(img, x, 7, IR, 1.4); P(img, x + 1, 7, IR, 2.4); } }
    // the openwork bracket: a wall plate, an arm, a quarter-round strut and a scroll curled inside it
    const br = (x, dir) => { for (let j = 0; j < 8; j++) { P(img, x, 13 + j, IR, 2.4); P(img, x + dir, 13 + j, IR, dir > 0 ? 3.2 : 1.6); }
      P(img, x, 15, IR, 4); P(img, x, 19, IR, 4);
      for (let k = 0; k < 9; k++) P(img, x + dir * k, 13, IR, 3.4);
      for (let k = 0; k <= 12; k++) { const a = (k / 12) * Math.PI / 2, xx = x + dir * Math.round(1 + 7 * Math.sin(a)), yy = 13 + Math.round(7 - 7 * Math.cos(a)) ; P(img, xx, 20 - (yy - 13), IR, 3); }
      for (const [dx, dy, tt] of [[2, 2, 3.6], [3, 2, 3], [4, 3, 2.4], [3, 4, 2.2], [2, 4, 1.6], [2, 3, 1]]) P(img, x + dir * dx, 13 + dy, IR, tt); };
    T((x0, r) => { if (r === 'w') br(x0 + 2, 1); if (r === 'e') br(x0 + 13, -1); if (r === 'c' || r === 's') br(x0 + 4, 1); });
  }),

  // 12 -- the old way to carry a wall walk out over a drop: three courses of knapped flint, each oversailing the one below, a freestone capping
  mk('byp_flint_corbelling', 'worn freestone capping over three oversailing courses of knapped flint', 24, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) [2.7, 2.2, 1.9, 0.7].forEach((t, y) => P(img, x, y, LM, t + (y > 0 && x === 0 ? -0.7 : y > 0 && x === W - 1 ? 0.5 : 0) + (y === 1 && hash((x & 15) >> 2, 1, 7) < 0.25 ? -0.3 : 0)));
    T((x0, r, t) => { const v = variant(t, n);
      [[4, 11, 0], [11, 17, 3], [17, 23, 6]].forEach(([y0, y1, ins], c) => { flintTile(img, x0, y0, y1, (v + c) % 3, 3 + c);
        for (let i = 0; i < 16; i++) P(img, x0 + i, y0, LM, c ? 0.5 : 0.8);                                     // the shadow under the course above
        if (c && (r === 'w' || r === 's')) for (let y = y0; y < y1; y++) for (let i = 0; i < ins; i++) img.px(x0 + i, y, 0);
        if (c && (r === 'e' || r === 's')) for (let y = y0; y < y1; y++) for (let i = 16 - ins; i < 16; i++) img.px(x0 + i, y, 0); });
    });
  }),

  // 13 -- a shelf of the bedrock chalk the deep graves are cut through: blocky joints, a seam of black flint nodules, a stepped underside
  mk('byp_chalk_shelf', 'bedrock chalk shelf in a grave cut, seam of flint nodules, blocky underside', 22, OL, (img, n, W, T) => {
    T((x0, r, t) => { const v = variant(t, n), D = [[17, 17, 17, 19, 19, 19, 19, 20, 20, 20, 20, 18, 18, 18, 17, 17], [17, 17, 17, 16, 16, 16, 19, 19, 19, 19, 21, 21, 21, 21, 17, 17], [17, 17, 17, 18, 18, 18, 18, 21, 21, 21, 21, 19, 19, 19, 17, 17]][v];
      const depth = (i) => { let d = D[i]; if (r === 's') return i < 2 || i > 13 ? 9 : i < 4 || i > 11 ? 13 : 16; if (r === 'w') d = Math.min(d, 8 + Math.floor(i * 0.9) + (i < 3 ? 0 : 1)); if (r === 'e') d = Math.min(d, 8 + Math.floor((15 - i) * 0.9) + (i > 12 ? 0 : 1)); return d; };
      const jx = [5 + v * 2, 11 - v]; // vertical joints of the blocks in this tile
      for (let i = 0; i < 16; i++) { const d = depth(i);
        for (let y = 0; y < d; y++) { let tt = 2.2; if (y === 0) tt = 2.9; else if (y === 1) tt = 2.5; else if (y === d - 1) tt = 1.1; else if (y === d - 2) tt = 1.7;
          if (y === 6 || y === 13) tt = 1.2; if (y === 7 || y === 14) tt += 0.4;                              // the bedding planes
          if (jx.includes(i) && y > 1 && y < d - 1 && ((y < 6) !== (i === jx[1]))) tt = 1.1; if (jx.includes(i - 1) && y > 1 && y < d - 1 && ((y < 6) !== (i - 1 === jx[1]))) tt += 0.4;
          if ((r === 'w' || r === 's') && i === 0) tt -= 0.6; P(img, x0 + i, y, LM, tt); } }
      // the flint seam: black nodules with a white rind, an iron stain run down from the worst of them
      const nods = [[1 + v, 8, 7, 5], [9 - v, 9, 6, 4]];
      for (const [nx, ny, nw, nh] of nods) { if (nx + nw > 15 || ny + nh >= depth(nx + 2) - 1) continue;
        for (let j = 0; j < nh; j++) for (let i = 0; i < nw; i++) { const u = (i + 0.5) / nw * 2 - 1, w2 = (j + 0.5) / nh * 2 - 1, rr = 1 + (hash(nx + i, ny, 91) - 0.5) * 0.35;
          if (u * u + w2 * w2 > rr) continue; const top = (j === 0 || ((j - 1 + 0.5) / nh * 2 - 1) ** 2 + u * u > rr), sh = u * 0.6 - w2 * 0.7;
          if (top && u > -0.6) P(img, x0 + nx + i, ny + j, BN, 1.6); else P(img, x0 + nx + i, ny + j, DP, sh > 0.4 ? 3 : sh > 0 ? 2 : 1); }
        P(img, x0 + nx + nw - 3, ny + 1, ST, 5); }
      if (v !== 2) { const sx = x0 + nods[0][0] + 2; for (let y = 13; y < Math.min(16, depth(sx - x0) - 2); y++) { P(img, sx, y, LM, 1.4); P(img, sx + 1, y, LM, 1.7); } }   // a damp run from the seam
    });
  }),
];
