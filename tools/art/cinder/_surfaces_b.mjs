// Cinder surfaces, part B: more walls.
//  ci_halfbrick_slits (128) | ci_soot_fans (128) | ci_tarred_boards | ci_firebrick_lining | ci_spalled_render (128) | ci_strapped_shed (128) | ci_rubble_quoins (128) | ci_quench_wet
import { tone, P, G, idx, hash, lift, cloud, mkI, brickWall, blk, blister, soot, fan, plate, bolt, rust, chip, charBoard, rect, fit, DP, EA, BK, IR, HL, AS, OB, WD, WA, MI, E } from './_surfaces_kit.mjs';
import { ZOMBIE } from '../palette.mjs';

const FB = ZOMBIE.fleshB; // ash-grey render: the greyed violet of the master ramps

// an arched opening mask: x0 left, w wide, ytop of the arch crown, h total; returns true inside
const inArch = (x, y, x0, w, y0, h) => { const r = w / 2, dx = x - (x0 + r - 0.5), up = y - y0; if (y < y0 || y >= y0 + h || Math.abs(dx) > r) return false; if (up < r) return Math.abs(dx) <= Math.sqrt(Math.max(0, r * r - (r - up - 0.5) * (r - up - 0.5))) + 0.3; return true; };

export const PART_B = [
  // 9. a window long bricked up: the arched opening filled with a panel of smaller bricks laid flat to the wall, one slit left for light
  { k: 'ci_halfbrick_slits', title: 'Clinker wall with bricked-up windows, a slit left', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 2);
    brickWall(im, { R: EA, tones: [1.2, 1.9, 2.6], MR: AS, m: 1.6, rows: 8, bw: [16, 15, 16, 17], seed: 31, blister: 0.08 });
    for (const [wx, wy] of [[18, 6], [82, 6], [50, 70], [114, 70]]) {
      const W = 24, H = 48;
      for (let y = wy - 4; y < wy + H + 6; y++) for (let x = wx - 5; x < wx + W + 5; x++) {
        const ins = inArch(x, y, wx, W, wy, H), ring = inArch(x, y, wx - 3, W + 6, wy - 3, H + 3) && !ins;
        if (ring) { const lit = x > wx + W - 1 || y < wy - 1; P(im, x, y, idx(EA, 2.6 + (lit ? 0.8 : 0) + (((x + y) >> 2) % 2 ? -0.4 : 0))); }
        if (ins) { const row = Math.floor((y - wy) / 6), jy = (y - wy) % 6, bx = (x + (row % 2) * 5 + wx) % 10;
          P(im, x, y, jy === 5 || bx === 0 ? idx(EA, 0.4) : idx(EA, 1.1 + (hash(Math.floor((x + (row % 2) * 5) / 10), row, wx) < 0.3 ? 0.6 : 0) + (jy === 0 ? 0.4 : 0))); }
      }
      // the sill: a lit course of brick on edge below the opening
      for (let x = wx - 4; x < wx + W + 4; x++) { P(im, x, wy + H, idx(EA, 3.2)); P(im, x, wy + H + 1, idx(EA, 2.2)); P(im, x, wy + H + 2, idx(EA, 0.6)); }
      // the slit: 4 wide, 22 tall, dark, with the east jamb lit; the lowest rows hold a dull ember pane in alternate windows
      const sx = wx + 10, sy = wy + 10;
      for (let y = 0; y < 24; y++) for (let x = 0; x < 4; x++) P(im, sx + x, sy + y, idx(EA, x === 3 ? 1.6 : 0));
      if ((wx + wy) % 2 === 0) for (let y = 18; y < 23; y++) for (let x = 0; x < 3; x++) P(im, sx + x, sy + y, idx(E.hall, y > 20 ? 3 : 4 - (x === 0 ? 1 : 0)));
    }
    return im;
  } },
  // 10. soot fans: a brick wall with a row of small sash windows; above every window head a fan of soot where the heat came out and climbed
  { k: 'ci_soot_fans', title: 'Clinker brick with a soot fan above each window head', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 2);
    brickWall(im, { R: EA, tones: [1.4, 2.1, 2.8], MR: AS, m: 1.6, rows: 8, bw: [16, 14, 16, 16, 15], seed: 41 });
    for (const [wx, wy] of [[24, 56], [88, 56], [56, 120], [120, 120]]) { // wy = the window head row
      fan(im, wx + 7, wy - 4, 38, 13, -0.8);
      for (let y = 0; y < 18; y++) for (let x = 0; x < 14; x++) { const e = x === 13, w0 = x === 0; P(im, wx + x, wy + y, idx(DP, 0.6 + (e ? 1 : 0) + (y > 8 && y < 10 && x > 0 && x < 13 ? 1.2 : 0) + (x === 6 || x === 7 ? 0.7 : 0) - (w0 ? 0.3 : 0))); }
      for (let x = -3; x < 17; x++) { P(im, wx + x, wy - 3, idx(IR, 3.4)); P(im, wx + x, wy - 2, idx(IR, 2.2)); P(im, wx + x, wy - 1, idx(IR, 0.8)); }
      for (let x = -2; x < 16; x++) { P(im, wx + x, wy + 18, idx(EA, 3.4)); P(im, wx + x, wy + 19, idx(EA, 1)); }
    }
    return im;
  } },
  // 11. tarred weatherboard: boards 8 high lapped over one another, lit on the top edge, a black shadow under every lap
  { k: 'ci_tarred_boards', title: 'Tarred overlapping weatherboard, black', kind: 'wall', paint() {
    const S = 64, im = mkI(S, BK, 2);
    for (let r = 0; r < 8; r++) { const tone = [1.4, 2, 2.6][Math.floor(hash(r, 1, 55) * 3)], w = fit(S, [32, 24, 40, 28], r * 3 + 1); let x = -Math.floor(hash(r, 2, 55) * 20);
      w.forEach((ww) => { for (let j = 0; j < 8; j++) for (let i = 0; i < ww; i++) { let v = tone;
          if (j === 0) v = tone + 1.8; else if (j === 1) v = tone + 0.9; else if (j > 5) v = tone - 0.9; if (j === 7) v = 0.5;
          if (i === 0) v -= 1; else if (i === ww - 1) v += 0.5; P(im, x + i, r * 8 + j, idx(BK, v)); }
        x += ww; }); }
    return im;
  } },
  // 12. firebrick lining of a smelter: the warm pale blocks gone smoky dark, glazed along the crown courses, hair cracks
  { k: 'ci_firebrick_lining', title: 'Smoked firebrick lining, hair-cracked', kind: 'wall', paint() {
    const S = 64, FR = ZOMBIE.ragB, im = mkI(S, FR, 1);
    brickWall(im, { R: FR, tones: [0.4, 1, 1.6], MR: FR, m: 0.1, rows: 8, bw: [16, 16, 16, 16], off: (r) => (r % 2) * 8, seed: 61, lit: 0.6 });
    for (const [x, y] of [[10, 10], [42, 36]]) for (let k = 0; k < 16; k++) { P(im, x + [0, 0, 1, 1, 1, 2, 2, 1, 1, 0, 0, -1, -1, 0, 0, 1][k], y + k, idx(E.earth, 0.8)); }
    for (let x = 0; x < S; x++) if (x % 16 > 1) lift(im, x, 41, -0.8);
    return im;
  } },
  // 13. grey lime render over clinker, fallen away in spalls: the brick shows through in stepped patches, the render's edge a dark lip
  { k: 'ci_spalled_render', title: 'Ash-grey render spalled off to the brick', kind: 'wall', paint() {
    const S = 128, im = mkI(S, FB, 1), RC = cloud(77, S, 5, 3), spalls = [[6, 8, 38, 26], [60, 20, 14, 10], [84, 4, 30, 34], [10, 62, 18, 40], [50, 70, 44, 20], [102, 64, 20, 18], [34, 108, 22, 14], [76, 104, 36, 18]];
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(FB, 1 + (y % 32 === 0 ? -0.6 : 0)));
    const inS = (x, y) => { for (const [sx, sy, w, h] of spalls) { const jx = Math.floor(hash(Math.floor(y / 4), sx, 3) * 5) - 2, jx2 = Math.floor(hash(Math.floor(y / 4), sy, 4) * 5) - 2; if (y >= sy && y < sy + h && x >= sx + jx + ((y - sy) % 12 < 4 ? 2 : 0) && x < sx + w + jx2) return true; } return false; };
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (inS(x, y)) { const row = Math.floor(y / 8), jy = y % 8, bx = (x + (row % 2) * 8) % 16;
      P(im, x, y, jy === 7 || bx === 0 ? idx(AS, 1) : idx(EA, 1.4 + (hash(Math.floor((x + (row % 2) * 8) / 16), row, 72) < 0.4 ? 0.7 : 0) + (jy === 0 ? 0.6 : 0))); }
    // the lip: the render's own edge, dark where it overhangs the hole, lit on the top of what is left
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (inS(x, y)) continue; if (inS(x, y - 1) || inS(x - 1, y)) lift(im, x, y, 0.8); if (inS(x, y + 1) || inS(x + 1, y)) lift(im, x, y, -1.1); }
    return im;
  } },
  // 14. a shed's wall: upright oak boards that survived the char, two iron straps across with a nail at every board, a tie strap
  { k: 'ci_strapped_shed', title: 'Iron-strapped timber shed wall', kind: 'wall', paint() {
    const S = 128, im = mkI(S, WD, 2);
    for (let c = 0; c < 16; c++) { const tone = [0.9, 1.4, 1.9][Math.floor(hash(c, 7, 81) * 3)];
      charBoard(im, c * 8, 0, 8, S, WD, tone, { seed: c * 5 + 2, checks: 2 });
      for (let j = 0; j < S; j++) if (hash(c, j >> 3, 82) < 0.1) lift(im, c * 8 + 3, j, -0.6); }
    for (const y of [22, 86]) { plate(im, 0, y, S, 6, 3, IR); for (let c = 0; c < 16; c++) bolt(im, c * 8 + 3, y + 2, IR, 4.4); }
    for (const [x, y] of [[12, 28], [60, 92], [110, 30]]) rust(im, x, y, 12, 2);
    return im;
  } },
  // 15. blackened rubble between brick quoins: the quoin column is brick, long and short stones alternating; the infill is rough slag-black stone in uneven courses
  { k: 'ci_rubble_quoins', title: 'Blackened rubble infill between brick quoins', kind: 'wall', paint() {
    const S = 128, im = mkI(S, DP, 1);
    for (const qx of [0, 64]) { const hs = fit(S, [9, 9, 8, 10], 5);
      let y = 0; hs.forEach((h, r) => { const lw = r % 2 ? 16 : 24; blk(im, qx, y, lw, h, EA, [1.6, 2.2, 2.8][Math.floor(hash(r, qx, 91) * 3)], AS, 1.4, { lit: 0.9 }); y += h; }); }
    // the rubble fields x 24..64 and 88..128: strata of 12 or 10 high; a stone fills one stratum or two small ones stack in it
    for (const fx of [24, 88]) { const rows = fit(S, [12, 10, 13, 11, 12], fx * 3 + 1); let y = 0;
      rows.forEach((h, r) => { const w = fit(40, [11, 17, 9, 21, 13], fx + r * 7); let x = fx - 0;
        w.forEach((ww, n) => { const q = hash(n, r, fx + 92), t = q < 0.34 ? 1.2 : q < 0.7 ? 1.8 : 2.4;
          if (ww < 14 && q > 0.45) { const h1 = 4 + Math.floor(hash(n, r, 5) * (h - 8)); blk(im, x, y, ww, h1, DP, t, EA, 0.7, { lit: 0.7 }); blk(im, x, y + h1, ww, h - h1, DP, t + (q > 0.7 ? -0.5 : 0.5), EA, 0.7, { lit: 0.7 }); }
          else { blk(im, x, y, ww, h, DP, t, EA, 0.7, { lit: 0.7 }); for (const [cx, cy] of [[1, 0], [ww - 1, 0], [ww - 1, h - 1]]) if (hash(n, r, cx + 40) < 0.5) P(im, x + cx, y + cy, idx(EA, 0.7)); }
          x += ww; });
        y += h; }); }
    return im;
  } },
  // 16. quench-wet brick: brick that takes the water of the trough beside it; a ragged waterline, the wet courses black and glossed, drips from the line
  { k: 'ci_quench_wet', title: 'Clinker brick wet from the quench, a ragged waterline', kind: 'wall', paint() {
    const S = 64, im = mkI(S, EA, 2);
    brickWall(im, { R: EA, tones: [1.3, 2, 2.7], MR: AS, m: 1.6, rows: 8, bw: [16, 15, 16, 17], seed: 101 });
    for (let x = 0; x < S; x++) { const top = 26 + Math.floor(hash(Math.floor(x / 6), 1, 103) * 4);
      for (let y = top; y < 48; y++) { const c = G(im, x, y), e = tone(c); if (!e) continue; if (e[0] === EA) P(im, x, y, idx(DP, 0.6 + e[1] * 0.55)); else lift(im, x, y, -0.8); }
      if (Math.floor(x / 5) % 3 !== 2) P(im, x, top, idx(WA, 2)); }
    for (const x of [8, 26, 41, 55]) { const y0 = 28 + (x % 3); for (let k = 0; k < 14; k++) P(im, x, y0 + k, idx(WA, k % 5 === 4 ? 0.2 : 1)); P(im, x, y0 + 14, idx(MI, 1)); P(im, x + 1, y0 + 14, idx(MI, 0.4)); }
    return im;
  } },
];
function y8(v) { return v; }
