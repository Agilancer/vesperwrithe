// Drowned Wharf ledges, part B: five more held from below or from the wall (roster in _plats_a.mjs).
//  whp_crane_catwalk | whp_crib_top | whp_fish_crates | whp_mooring_dolphin | whp_hull_plank
import { wetTop, mk, slab, fillR, rc, gl, idx, hash, P, h3, legRole, bolt, plate, brace, post, grain, endOn, ropeV, ropeH, barn, cylT,
  TAR, WD, GM, BL, RG, IR, RU, ST, LF, GR, SL, BN, WA, CL, CU, EA, OL } from './_plats_kit.mjs';

export const ITEMS = [];

// 6. a crane's catwalk: an iron grating (its bars end-on, the dark between them), the channel it sits in with a rivet row, and under the
// ends and the middle a triangular iron bracket: an upright leg on a wall plate, the strut raking up to the channel
ITEMS.push(mk('whp_crane_catwalk', 'Iron grating catwalk on triangular wall brackets', 30, OL, (img, n, W, T) => {
  fillR(img, 0, W, 0, [4.6], IR);
  for (let x = 0; x < W; x++) for (let y = 1; y < 4; y++) { const u = x % 4; if (u === 0 || u === 3) continue; P(img, x, y, IR, u === 2 ? 3.6 - (y - 1) * 0.6 : 2.4 - (y - 1) * 0.6); }
  fillR(img, 0, W, 4, [4, 3, 2.8, 2.6, 2.2, 1], IR);
  T((x0, role, t) => { bolt(img, x0 + 3, 6, IR, 3.4); bolt(img, x0 + 11, 6, IR, 3.4);
    if (!legRole(role)) return;
    // the bracket: the leg (3 wide) standing on a wall plate 9 wide (the plate shows past the leg on both sides, two bolts through it on
    // the side the strut leaves clear), the strut from the leg's foot to the channel, a gusset at the top corner
    const wall = (px, bx) => { plate(img, px, 9, 9, 21, IR, 1.3); for (const [x, y] of bx) bolt(img, x, y, IR, 3.2); };
    const upright = (lx) => { for (let y = 10; y < 26; y++) for (let i = 0; i < 3; i++) P(img, lx + i, y, IR, 2.8 + (i === 2 ? 1 : i === 0 ? -1 : 0)); };
    const gusset = (lx, dir) => { for (let j = 0; j < 3; j++) for (let i = 0; i < 3 - j; i++) P(img, lx + (dir > 0 ? 3 + i : -1 - i), 10 + j, IR, 2.6); };
    if (role === 'w') { wall(x0 + 1, [[x0 + 2, 12], [x0 + 2, 24]]); upright(x0 + 4); brace(img, x0 + 7, 22, x0 + 13, 10, 2, IR, 2.8); gusset(x0 + 4, 1); }
    else if (role === 'e') { wall(x0 + 6, [[x0 + 12, 12], [x0 + 12, 24]]); upright(x0 + 9); brace(img, x0 + 7, 22, x0 + 1, 10, 2, IR, 2.8); gusset(x0 + 9, -1); }
    else { wall(x0 + 3, [[x0 + 4, 24], [x0 + 9, 24]]); upright(x0 + 6);
      brace(img, x0 + 4, 20, x0 + 1, 10, 2, IR, 2.4); brace(img, x0 + 9, 20, x0 + 13, 10, 2, IR, 2.8); }
  });
}));

// 7. the top of a log crib: a squared stretcher log (adzed flat on top, the scallops of the adze along it), a course of header ends
// (end grain) with water-rounded rubble packed between them, the next stretcher under, its wane showing bark
ITEMS.push(mk('whp_crib_top', 'Log crib top: squared stretchers, header ends, rubble', 32, OL, (img, n, W, T) => {
  slab(img, n, [4.2, 3.2, 2.6, 2.4, 2.4, 2.2, 2.2, 2, 1.6, 0.8], WD);
  for (let x = 0; x < W; x++) for (let y = 21; y < 31; y++) { let t = y === 21 ? 3 : y === 22 ? 2.4 : y === 30 ? 0.8 : y === 29 ? 1.4 : 2.1; if (x === W - 1) t += 0.5; if (x === 0) t -= 0.7; P(img, x, y, y > 27 && (x + y) % 5 < 2 ? TAR : WD, y > 27 && (x + y) % 5 < 2 ? 2.4 : t); }
  fillR(img, 0, W, 31, [0.6], WD);
  T((x0, role, t) => {
    for (let k = 0; k < 3; k++) { const ax = x0 + 1 + k * 5; P(img, ax, 1, WD, 2.6); P(img, ax + 1, 1, WD, 2.6); P(img, ax + 2, 1, WD, 3.4); }      // adze scallops
    grain(img, x0, x0 + 16, 3, 8, WD, 2.4, t + 41, 2); grain(img, x0, x0 + 16, 23, 28, WD, 2.1, t + 43, 2);
    // the gap at the tile's edges packed with rubble, the header end in the middle
    for (let y = 10; y < 21; y++) for (let x = x0; x < x0 + 16; x++) P(img, x, y, EA, 0.6);
    const st = [[x0 + 1, 12, 2, 2], [x0 + 1, 17, 2, 2], [x0 + 14, 14, 2, 3], [x0 + 15, 19, 1, 1]];
    for (const [cx, cy, rx, ry] of st) for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) { const d = (i / (rx + 0.5)) ** 2 + (j / (ry + 0.5)) ** 2; if (d > 1) continue; P(img, cx + i, cy + j, ST, 2.6 + (i - j > 1 ? 1 : i - j < -1 ? -0.8 : 0.2)); }
    endOn(img, x0 + 3, 10, 11, 11, WD, 2.3, t + 7);
    if (role === 'w' || role === 's') for (let y = 0; y < 31; y++) if (y < 10 || y > 20) P(img, x0, y, WD, y === 0 ? 3.6 : 1.4);
    if (role === 'e' || role === 's') for (let y = 0; y < 31; y++) if (y < 10 || y > 20) P(img, x0 + 15, y, WD, y === 0 ? 4.2 : 3); });

  wetTop(img, W);
}));

// 8. a stack of fish crates: rough deal, slats with dark gaps, corner posts, a hand-hole in each end board; a crate to each tile, two high,
// the catch showing through the gaps (a silver flank, a tail), weed packed in with it
ITEMS.push(mk('whp_fish_crates', 'Stack of slatted fish crates, the catch in the gaps', 32, OL, (img, n, W, T) => {
  fillR(img, 0, W, 0, [3], BL);
  T((x0, role, t) => { for (let c = 0; c < 2; c++) { const y0 = c * 16, dx = c === 1 && h3(t, 1, 51) < 0.5 ? 1 : 0, b = 2.2 + (h3(t, c, 52) - 0.5) * 0.5;
      for (let y = y0 + (c ? 0 : 1); y < y0 + 16; y++) for (let i = 0; i < 16; i++) { const x = x0 + i, j = y - y0, post = i < 2 + dx || i > 13 - (dx ? 0 : 0) - 0 && i > 13;
        let R = BL, tt; const slat = j % 5; // slats 4 high, a gap of 1
        if (i === 0 + dx) tt = b - 1.1; else if (i < 2 + dx || i > 13) tt = b - 0.3 + (i === 15 ? 0.6 : 0); else if (slat === 4) { R = TAR; tt = 0.4; } else tt = b + (slat === 0 ? 0.7 : slat === 3 ? -0.5 : 0);
        if (j === 15) { R = TAR; tt = 0.6; } if (c === 0 && j === 0) continue; P(img, x, y, R, tt); }
      // the catch in a gap: a silver flank with its dark back, or a tail, or a strand of weed packed in
      const kind = Math.floor(h3(t, c + 3, 53) * 3), gy = y0 + 4 + 5 * Math.floor(h3(t, c + 5, 53) * 2), gx = x0 + 4 + Math.floor(h3(t, c + 6, 53) * 6);
      if (kind === 0) { for (let i = 0; i < 5; i++) P(img, gx + i, gy, BN, i === 4 ? 2.6 : 1.6); }
      else if (kind === 1) { gl(img, gx, gy - 1, 'a.a|bcb', { a: idx(BN, 1), b: idx(BN, 1.6), c: idx(BN, 2.4) }); }
      else { for (let i = 0; i < 4; i++) P(img, gx + i, gy, GR, 2.4); P(img, gx + 1, gy + 1, GR, 1.6); P(img, gx + 2, gy + 1, GR, 1.6); }
      rc(img, x0 + 6 + dx, y0 + 2 + (c ? 0 : 0), 4, 2, (i, j) => idx(TAR, j === 0 ? 0.4 : 1));                // the hand-hole
    }
    if (role === 'e' || role === 's') for (let y = 0; y < 31; y++) if (y % 16 !== 15) { P(img, x0 + 15, y, GM, 3.2); P(img, x0 + 14, y, GM, 2.4); } });
}));

// 9. a mooring dolphin, down to the tide line: a cluster of piles driven together, their cut heads weathered grey, no two alike (one split,
// one leaning, the grey running down them unevenly), bound round with two turns of chain; at the waterline a band of slime and barnacle
ITEMS.push(mk('whp_mooring_dolphin', 'Mooring dolphin: piles bound with chain, down to the tide line', 26, OL, (img, n, W, T) => {
  T((x0, role, t) => { rc(img, x0, 1, 16, 25, idx(TAR, 0.4));
    const split = h3(t, 1, 62) < 0.5 ? 0 : 1, lean = 1 - split;
    for (let p = 0; p < 2; p++) { const px = x0 + p * 8, sd = t * 2 + p, grey = 3 + Math.floor(h3(sd, 2, 61) * 5), bev = h3(sd, 3, 61) < 0.5;
      for (let y = 1; y < 26; y++) { const off = p === lean ? Math.round((y - 1) * 0.06) * (t % 2 ? 1 : -1) : 0;
        for (let i = 0; i < 8; i++) { if ((off > 0 && i === 7) || (off < 0 && i === 0)) continue; const c = cylT(i, 8), gr = y <= grey + (h3(i >> 1, sd, 63) < 0.5 ? 1 : -1);
          let R = gr ? GM : WD, b = gr ? 1.6 : 1.8; if (y === 1 && bev && (i === 0 || i === 7)) { R = TAR; b = 1; }
          if (y >= 22) { R = y < 24 ? SL : TAR; b = y < 24 ? (y === 22 ? 1.8 : 1.2) : 1.2; } if (y === 25) b = 0.6;
          P(img, px + i + off, y, R, b + c); } }
      if (p === split) for (let y = 1; y < 8; y++) { P(img, px + 3 + (y > 4 ? 1 : 0), y, TAR, 0.3); if (y < 6) P(img, px + 4 + (y > 4 ? 1 : 0), y, GM, 2.6); }
      barn(img, px + 1 + (sd % 3), 23, 0.9); }
    for (let x = x0; x < x0 + 16; x++) P(img, x, 0, GM, (x - x0) % 8 >= 5 ? 3 : 2.3);
    // two turns of chain round the cluster: links along it, every other one end-on
    for (const cy of [6, 15]) for (let i = 0; i < 16; i += 8) { gl(img, x0 + i, cy, '.abbc.|d....e|.ffff.', { a: IR[3], b: IR[4], c: IR[4], d: IR[2], e: IR[3], f: IR[1] }); gl(img, x0 + i + 5, cy + 1, 'abc', { a: IR[2], b: IR[4], c: IR[3] }); }
    for (let i = 0; i < 16; i += 5) P(img, x0 + i + 2, 18, RU, 1); });
}));

// 10. a salvaged hull plank: two clinker strakes still clenched together, laid along as a shelf, the land's lap and its nail row
// showing, on iron hanging knees (an upright arm bolted to the wall, an arm under the plank, the throat filled)
ITEMS.push(mk('whp_hull_plank', 'Salvaged clinker strakes on iron hanging knees', 26, OL, (img, n, W, T) => {
  slab(img, n, [4, 3, 2.4, 2.2, 2, 0.6, 2.6, 2, 1.8, 1.6, 0.8], WD);
  for (let x = 0; x < W; x++) { P(img, x, 2, TAR, 2.6); P(img, x, 3, TAR, 2.2); P(img, x, 4, TAR, 2); }
  T((x0, role, t) => { for (const nx of [x0 + 3, x0 + 11]) gl(img, nx, 3, 'ab', { a: RU[1], b: RU[2] });
    grain(img, x0, x0 + 16, 7, 10, WD, 1.9, t + 71, 2);
    if (h3(t, 1, 72) < 0.4) { const sx = x0 + 4 + Math.floor(h3(t, 2, 72) * 6); for (let y = 6; y < 11; y++) { P(img, sx + (y - 6), y, WD, 0.6); P(img, sx + (y - 6) + 1, y, WD, 2.8); } }   // a scarf
    if (!legRole(role)) return;
    const knee = (ax, dir) => { for (let y = 11; y < 26; y++) for (let i = 0; i < 3; i++) P(img, ax + dir * i, y, IR, 2.6 + (dir > 0 ? (i === 2 ? 0.9 : i === 0 ? -1 : 0) : (i === 0 ? 0.9 : i === 2 ? -1 : 0)));
      for (let i = 0; i < 12; i++) for (let j = 0; j < 2; j++) P(img, ax + dir * i, 11 + j, IR, j === 0 ? 3.6 : 2);
      for (let j = 0; j < 6; j++) { const w = Math.round(6 * (1 - Math.sqrt(1 - ((5.5 - j) / 6) ** 2))); for (let i = 0; i < w; i++) P(img, ax + dir * (3 + i), 13 + j, IR, 2.2); }
      bolt(img, ax + (dir > 0 ? 0 : -1), 17, IR, 3.4); bolt(img, ax + (dir > 0 ? 0 : -1), 22, IR, 3.4); bolt(img, ax + dir * 8 - (dir < 0 ? 1 : 0), 11, IR, 3.6);
      for (let j = 0; j < 4; j++) P(img, ax + dir * 1, 26 - 1 - j + 0, RU, 1.2); };
    if (role === 'w') knee(x0 + 2, 1); else if (role === 'e') knee(x0 + 13, -1); else { knee(x0 + 8, 1); knee(x0 + 7, -1); } });

  wetTop(img, W);
}));
