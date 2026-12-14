// Chainmarket surfaces, part A: limestone, shutter, grille, oak and ledger walls (8).
//  cm_arcade_pinned | cm_drafted_marked | cm_plinth_damp | cm_shutter_barred | cm_barred_slits | cm_grille_changer | cm_oak_panelled | cm_pigeonhole_ledger
import { P, G, idx, hash, mkI, rect, LS, OAK, BRK, IRN, BRZ, VRD, DPR, GRS, WXR, fit, blk, lay, courseRows, plaque, stud, strip, dim, cl } from './_surfaces_kit.mjs';

// a block's base tone: mostly its course's, now and then the neighbouring step (warm swaps with grey-lilac); `lo`/`hi` bound the odds
const course = () => 4; // one limestone family per wall: a single face tone, lit rim and shadow come from the block itself

export const PART_A = [
  // 1. the arcade stone: 11 and 12 px courses of one long stretcher (44) and a short (20) in turn, the short block under the middle of the long one:
  //    a "pier bond" of its own. Brass-pin plaques (the stone-mason's mark of the guild) set in three blocks, a verdigris tear under each.
  { k: 'cm_arcade_pinned', title: 'Arcade limestone in pier bond with brass-pin plaques', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LS, 4);
    const rows = courseRows(S, [12, 11], (k) => [44, 20][k % 2], (r) => (r % 2 ? 32 : 0));
    lay(im, 0, rows, (r, n, x, w, y) => [course(r, n, 3, r % 2 ? 4 : 5), { cut: hash(r, n, 7) < 0.08 ? 3 : 0, draft: 0 }]);
    // plaques: (row, block) chosen so each sits wholly inside a long block
    let y = 0; const ys = []; rows.forEach((row) => { ys.push(y); y += row.h; });
    for (const [r, n] of [[2, 0], [6, 2], [9, 0]]) { let x = rows[r].off; for (let k = 0; k < n; k++) x += rows[r].w[k]; const w = rows[r].w[n]; if (w < 40) continue; const px = x + ((w - 12) >> 1) + 1, py = ys[r] + 1; plaque(im, px, py, 12, 9, 4); for (let j = 0; j < 4; j++) { P(im, px + 4, py + 9 + j, idx(VRD, 1 - (j > 2 ? 1 : 0))); P(im, px + 5, py + 9 + j, idx(VRD, 1 - (j > 2 ? 1 : 0))); } }
    return im;
  } },
  // 2. dressed limestone with a chisel margin on every face, big 24-28 blocks in 12 px courses; one guild mark per 128, painted dull ochre on a block:
  //    a pair of scales (beam, post, two pans on hangers)
  { k: 'cm_drafted_marked', title: 'Chisel-drafted limestone with a painted guild mark', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LS, 4);
    const rows = courseRows(S, [16], [56, 40, 32], (r) => (r * 24) % 56, 5);
    lay(im, 0, rows, (r, n, x, w, y) => [4, { draft: 2 }]);
    // the mark on the block that starts nearest (50, 24)
    const R = rows[2]; let bx = R.off, bn = 0; for (let k = 0; k < R.w.length; k++) { if (bx + R.w[k] > 48) { bn = k; break; } bx += R.w[k]; }
    const mx = bx + ((R.w[bn] - 14) >> 1), my = 32 + 3;
    const ink = (x, y, t = 3.4) => P(im, mx + x, my + y, idx(BRZ, t));
    for (let x = 0; x < 14; x++) { ink(x, 2, 4); ink(x, 3, 3); }          // the beam
    for (let y = 0; y < 10; y++) { ink(6, y, 3.6); ink(7, y, 3); }       // the post
    for (const cx of [0, 12]) { for (let y = 4; y < 8; y++) { ink(cx, y, 3.6); } for (let x = -1; x < 4; x++) { ink(cx + x, 8, 3.6); ink(cx + x, 9, 2.6); } } // hangers and pans
    for (let x = 4; x < 10; x++) ink(x, 10, 3);
    return im;
  } },
  // 3. the plinth of an old arcade: the same coursing, but below a waterline the stone darkens a step at a time and the joints go green (moss runs in the
  //    joints, never as blobs); above the line it is clean. The waterline is the picture's own seam at row 64, so the rest wraps.
  { k: 'cm_plinth_damp', title: 'Limestone stained and mossed below its waterline', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LS, 4);
    const rows = courseRows(S, [11, 12, 11, 12, 11, 12, 11, 12, 11, 12, 11], [32], (r) => (r % 2 ? 16 : 0));
    // courses must meet the waterline at a joint: rows laid from y=0 so the line is cut by a roll below
    lay(im, 0, rows, (r, n, x, w, y) => [course(r, n, 11, r % 2 ? 4 : 5), { cut: hash(r, n, 3) < 0.07 ? 3 : 0 }]);
    const out = mkI(S, LS, 4), F = cl(23, S, 6, 4);
    const wl = 64; // roll so the waterline (row 0 of `wet`) falls at row 64: wet(y) = distance below it
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const yy = (y - wl + S) % S, wet = yy < 2 ? 0 : Math.min(1, yy / 84) + F(x, y) * 0.08;
      let c = G(im, x, y); out.d[y * S + x] = c;
      const d = wet > 0.82 ? -2 : wet > 0.34 ? -1 : 0; if (d) { const i = LS.indexOf(c); if (i >= 0) out.d[y * S + x] = idx(LS, i + d); }
      // moss in the joints (the dark west column and foot row), in runs of six
      if (wet > 0.28 && (LS.indexOf(c) <= 2) && hash(Math.floor(x / 6), Math.floor(y / 4), 5) < 0.30 + wet * 0.5) out.d[y * S + x] = idx(GRS, 1 + (wet > 0.7 ? 1 : 0) + (hash(x >> 3, y, 2) < 0.2 ? 0.8 : 0));
    }
    // the waterline lip: a short green fringe on top of the first wet course, in runs
    for (let x = 0; x < S; x++) { const run = hash(Math.floor(x / 10), 1, 6); if (run < 0.55) for (let j = 0; j < 2; j++) { const y = wl + j; P(out, x, y, idx(GRS, 2 + (j ? -0.6 : 0.8))); } }
    return out;
  } },
  // 4. a barred-shutter wall: two leaves of five 6 px slats, each with two iron straps (hinge eyes at the free ends) and, where the leaves meet,
  //    a hasp plate with a hanging brass padlock. The repeat is the pair.
  { k: 'cm_shutter_barred', title: 'Closed slatted shutters with iron straps and a padlocked hasp', kind: 'wall', paint() {
    const S = 64, im = mkI(S, DPR, 1);
    for (const lx of [0, 32]) {
      for (let s = 0; s < 5; s++) { const x0 = lx + 2 + s * 6, tone = [3, 2.6, 3.3, 2.8, 3.1][s];
        for (let j = 0; j < S; j++) for (let i = 0; i < 6; i++) { let t = tone; if (i === 0) t = 1.3; else if (i === 5) t += 0.9; else if (i === 1) t -= 0.0; if (hash(s + lx, Math.floor(j / 7) + (i >> 1), 4) < 0.12 && i > 1 && i < 5) t -= 0.7; if (j === S - 1 && false) t = 1; P(im, x0 + i, j, idx(OAK, t)); } }
      for (const sy of [10, 42]) { // the strap, 4 high, from the hinge end to near the middle, with a tongue eye at the free end
        const x0 = lx + 2, len = 26; for (let j = 0; j < 4; j++) for (let i = 0; i < len; i++) P(im, x0 + i, sy + j, idx(IRN, j === 0 ? 4.4 : j === 3 ? 1.8 : 3));
        for (let n of [3, 10, 17, 24]) { P(im, lx + 2 + n, sy + 1, idx(IRN, 5)); P(im, lx + 3 + n, sy + 1, idx(IRN, 5)); P(im, lx + 2 + n, sy + 2, idx(IRN, 1.6)); P(im, lx + 3 + n, sy + 2, idx(IRN, 1.6)); }
      }
    }
    // the hasp: a plate over the leaf-gap (the gap at x 32 runs down the middle), 8 wide, 12 tall; a staple loop; the padlock hangs below it
    const hx = 28, hy = 22; for (let j = 0; j < 12; j++) for (let i = 0; i < 8; i++) P(im, hx + i, hy + j, idx(IRN, (i === 0 || j === 11) ? 1.4 : (i === 7 || j === 0) ? 4.6 : 3));
    P(im, hx + 3, hy + 2, IRN[5]); P(im, hx + 4, hy + 2, IRN[5]); P(im, hx + 3, hy + 3, IRN[1]); P(im, hx + 4, hy + 3, IRN[1]);
    for (const [i, j] of [[3, 5], [4, 5], [3, 6], [4, 6]]) P(im, hx + i, hy + j, IRN[0]);
    // padlock: shackle (an iron loop 4 wide), body 7 wide, 6 tall, a dark keyhole
    for (let j = 0; j < 3; j++) { P(im, hx + 2, hy + 12 + j, IRN[4]); P(im, hx + 5, hy + 12 + j, IRN[3]); } P(im, hx + 3, hy + 12, IRN[5]); P(im, hx + 4, hy + 12, IRN[4]);
    for (let j = 0; j < 6; j++) for (let i = 0; i < 7; i++) P(im, hx + 0 + i, hy + 15 + j, idx(BRZ, (i === 0 || j === 5) ? 2.2 : (i === 6 || j === 0) ? 5 : 3.8));
    P(im, hx + 3, hy + 17, IRN[0]); P(im, hx + 3, hy + 18, IRN[0]);
    return im;
  } },
  // 5. a limestone wall pierced by a row of barred lights (12 wide, 20 tall: three bars and a crossbar), each under a lintel stone and over a sill that
  //    stands proud; two rows 64 apart, one 16 along from the other
  { k: 'cm_barred_slits', title: 'Limestone wall with rows of barred lights', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LS, 4);
    const rows = courseRows(S, [11, 12], [36, 28, 32, 32], (r) => (r * 19) % 32, 8);
    lay(im, 0, rows, (r, n, x, w, y) => [course(r, n, 13, r % 2 ? 4 : 5, 0.12), { draft: 0 }]);
    for (const [row, ox] of [[0, 18], [1, 2]]) for (let k = 0; k < 4; k++) {
      const wx = ox + k * 32, wy = 20 + row * 64;
      blk(im, wx - 4, wy - 7, 20, 7, 5, { J: 1.2 });            // lintel
      for (let j = 0; j < 20; j++) for (let i = 0; i < 12; i++) { // the opening: dark, its top two rows darker, jamb shadow on the west
        let t = j < 2 ? 0 : 1 + (i < 2 ? 0 : 0.6); P(im, wx + i, wy + j, idx(DPR, t)); }
      for (const bx of [3, 7]) for (let j = 0; j < 20; j++) { P(im, wx + bx, wy + j, idx(IRN, 2.4)); P(im, wx + bx + 1, wy + j, idx(IRN, 4.4)); }
      for (let i = 0; i < 12; i++) { P(im, wx + i, wy + 9, idx(IRN, 4.4)); P(im, wx + i, wy + 10, idx(IRN, 2.2)); }
      blk(im, wx - 4, wy + 20, 20, 6, 6, { J: 2 });            // sill, lit
    }
    return im;
  } },
  // 6. the money-changer's grille: two grille panels per 128 set in limestone piers; each panel a brass frame 4 wide round dark, iron bars 4 wide on an 8 pitch, and two brass rails
  //     4 tall with a boss at every bar
  { k: 'cm_grille_changer', title: 'Two framed brass-and-iron grille panels in limestone', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LS, 4);
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const pi = (i - 4 + S) % 64; if (i < 4 || (i >= 60 && i < 68) || i >= 124) { P(im, i, j, idx(LS, (i === 60 || i === 124 || i === 0) ? 3 : (i === 67 || i === 3 || i === 63 && false) ? 6 : 4)); } }
    for (const px of [4, 68]) {
      for (let j = 0; j < S; j++) for (let i = 0; i < 56; i++) { let c;
        if (i < 4 || i >= 52) c = idx(BRZ, i === 0 || i === 52 ? 2 : i === 3 || i === 55 ? 5 : 3.6); else c = idx(DPR, 0.6);
        if (j < 4 && i >= 0) c = idx(BRZ, j === 0 ? 5 : j === 3 ? 2 : 3.6); if (j >= 124) c = idx(BRZ, j === 124 ? 5 : j === 127 ? 2 : 3.6); P(im, px + i, j, c); }
      for (let b = 0; b < 6; b++) for (let j = 4; j < 124; j++) for (let i = 0; i < 4; i++) P(im, px + 6 + b * 8 + i, j, idx(IRN, i === 0 ? 2 : i === 3 ? 4.6 : 3.2));
      for (const ry of [40, 84]) { for (let j = 0; j < 4; j++) for (let i = 4; i < 52; i++) P(im, px + i, ry + j, idx(BRZ, j === 0 ? 5 : j === 3 ? 1.8 : 3.8)); for (let b = 0; b < 6; b++) for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) P(im, px + 7 + b * 8 + i, ry + 1 + j, idx(BRZ, i && !j ? 5.8 : 4.4)); }
    }
    return im;
  } },
  // 7. counting-house oak on a 256: three columns of raised panels (88, 72, 96 wide) in two rows (132, 124 tall), each moulded in a 4 px frame; a brass drop pull on the lower panels
  { k: 'cm_oak_panelled', title: 'Panelled counting-house oak with brass pulls', kind: 'wall', paint() {
    const S = 256, im = mkI(S, OAK, 2.4), cols = [88, 72, 96], rowsH = [132, 124];
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) P(im, i, j, idx(OAK, 2.2 + (hash(Math.floor(j / 11), i, 2) < 0.08 ? -0.5 : 0)));
    let py = 0; rowsH.forEach((rh, ry) => { let px = 0; cols.forEach((cw, cx) => {
      const x0 = px + 6, y0 = py + 6, w = cw - 12, h = rh - 12;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = 3; const bev = 4;
        if (i < bev || j < bev || i >= w - bev || j >= h - bev) { if (j < bev && i >= j && i < w - j) t = 3.9; else if (i >= w - bev && j >= w - i - 1 && j < h - (w - 1 - i)) t = 3.3; else if (i < bev && j > i) t = 1.6; else t = 1.0; if (j >= h - bev && i >= h - 1 - j && i < w - (h - 1 - j)) t = 0.8; }
        else if (hash(Math.floor(j / 9) + cx * 7, (i >> 1) + ry * 3, 3) < 0.08) t = 2.4;
        P(im, x0 + i, y0 + j, idx(OAK, t)); }
      if (ry === 1) { const mx = x0 + (w >> 1), my = y0 + 14; for (let j = 0; j < 4; j++) for (let i = 0; i < 12; i++) P(im, mx - 6 + i, my + j, idx(BRZ, (j === 0 || i === 11) ? 5 : (j === 3 || i === 0) ? 2 : 3.6));
        for (let j = 0; j < 6; j++) { P(im, mx - 3, my + 4 + j, idx(BRZ, 3)); P(im, mx + 2, my + 4 + j, idx(BRZ, 5)); } for (let i = -3; i < 3; i++) P(im, mx + i, my + 10, idx(BRZ, 4.4)); }
      px += cw; }); py += rh; });
    return im;
  } },
  // 8. a pigeonhole wall: eight rows of eight cubbies, 13 x 12, divided by oak shelves; about every third cubby holds a hanging tag on a brass tack
  { k: 'cm_pigeonhole_ledger', title: 'Pigeonhole wall of cubbies with hanging tags', kind: 'wall', paint() {
    const S = 128, im = mkI(S, OAK, 2);
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const cx = i % 16, ry = j % 16;
      if (cx >= 13 && ry < 12) { P(im, i, j, idx(OAK, cx === 13 ? 1.6 : cx === 15 ? 3.4 : 2.6)); continue; }       // the divider upright
      if (ry >= 12) { P(im, i, j, idx(OAK, ry === 12 ? 4 : ry === 15 ? 0.8 : 2.8)); continue; }                    // the shelf board
      let t = 0.5; if (ry < 2) t = 0; else if (cx < 2) t = 0.2; P(im, i, j, idx(OAK, t)); }
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { if (hash(c, r, 21) > 0.4) continue;
      const x = c * 16 + 2 + Math.floor(hash(c, r, 22) * 6), y = r * 16 + 2; P(im, x, y, idx(BRZ, 5));        // the tack
      for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) P(im, x - 1 + i, y + 1 + j, idx(WXR, (i === 3 || j === 0) ? 1.2 : i === 0 ? 0.2 : 0.8)); for (let i = 0; i < 2; i++) { P(im, x + i, y + 3, idx(OAK, 1)); P(im, x - 0 + i, y + 5, idx(OAK, 1)); } }
    return im;
  } },
];
