// Barbican surfaces, part A: dressed-stone walls.
//  bb_ashlar_rack (128) | bb_ashlar_flemish (128) | bb_ashlar_bracket_soot (128) | bb_granite_chipped | bb_slate_rubble | bb_passage_scraped (128)
import { P, G, idx, hash, lift, cloud, SN, DP, IR, EA, SK, mkI, courses, lay, dressed, soot, tint, chip, rect, fit, rivet, rust } from './_surfaces_kit.mjs';

const mixTone = (F, x, y, r, n, seed) => (F(x, y) > 0.5 ? 0.5 : F(x, y) < -0.5 ? -0.6 : 0) + (hash(r, n, seed) - 0.5) * 0.9;

export const PART_A = [
  // 1. RACK BOND: every course steps 8 px along from the one below, so the joints climb in diagonal stairs; 8 px courses of long soot-dark blocks
  { k: 'bb_ashlar_rack', title: 'Ashlar in rack bond, joints stepping up the wall', kind: 'wall', paint() {
    const S = 128, im = mkI(S, SN, 2), F = cloud(11, S, 7, 5), rows = courses(S, 16, 8, [32], (r) => (r * 8) % 32);
    lay(im, 0, rows, (r, n, x, w, y) => [SN, 2.7 + mixTone(F, x + 8, y + 3, r, n, 4), { draft: 1, cutR: hash(r, n, 9) < 0.16, cutL: hash(r, n, 10) < 0.1, cut: 3, face: 0.3 }]);
    for (const [x, y] of [[20, 14], [90, 50], [60, 100], [8, 76]]) soot(im, x, y, 30, 5, -1.1);
    for (let k = 0; k < 4; k++) chip(im, 14 + k * 33, 22 + k * 27, 3, 2, SN, 0.6);
    return im;
  } },
  // 2. FLEMISH COURSES: a long stretcher then a square header, 24 + 8, each course shifted half a period, the headers burnt dark
  { k: 'bb_ashlar_flemish', title: 'Stretcher-and-header ashlar, headers soot-burnt', kind: 'wall', paint() {
    const S = 128, im = mkI(S, SN, 2), F = cloud(13, S, 7, 5), rows = courses(S, 16, 8, [24, 8], (r) => (r % 2) * 16);
    lay(im, 0, rows, (r, n, x, w, y) => { const head = w <= 8; return [SN, (head ? 1.9 : 2.9) + mixTone(F, x, y, r, n, 5), { draft: head ? 0 : 1, face: 0.3, cutR: !head && hash(r, n, 3) < 0.12, cut: 3 }]; });
    for (const [x, y] of [[40, 20], [104, 66]]) soot(im, x, y, 26, 4, -1);
    return im;
  } },
  // 3. a lamp bracket stub with the soot fan it has thrown up the stone over years
  { k: 'bb_ashlar_bracket_soot', title: 'Ashlar with an iron lamp bracket and its soot fan', kind: 'wall', paint() {
    const S = 128, im = mkI(S, SN, 2), F = cloud(17, S, 7, 5), rows = courses(S, 16, 8, (k, q) => [24, 32, 40, 16, 32][Math.floor(q * 5)], (r) => Math.floor(hash(r, 3, 17) * 40));
    lay(im, 0, rows, (r, n, x, w, y) => [SN, 3 + mixTone(F, x, y, r, n, 6), { draft: 1, face: 0.3 }]);
    // the fan: a cone of dark rising from the bracket, three bands deepening towards the middle
    const bx = 64, by = 76;
    for (let y = by - 62; y < by - 3; y++) { const f = (by - 3 - y) / 59, hw = Math.round(5 + f * 22), core = Math.round(hw * 0.45); for (let x = -hw; x <= hw; x++) { const a = Math.abs(x), d = a < core * 0.6 ? -2.2 : a < core ? -1.6 : a < hw * 0.8 ? -1 : -0.5; if (f > 0.85 && a > hw * 0.5) continue; lift(im, bx + x, y, d * (1 - f * 0.35)); } }
    // the bracket: a plate on the stone, an arm out to the right with a hook for the lantern, its lit top row
    rect(im, bx - 3, by - 1, 6, 6, (i, j) => IR[(i === 0 || j === 5) ? 1 : (i === 5 || j === 0) ? 4 : 3]); rivet(im, bx - 2, by + 1, IR, 4); rivet(im, bx + 1, by + 1, IR, 4);
    rect(im, bx + 3, by + 1, 8, 3, (i, j) => IR[j === 0 ? 4 : j === 2 ? 1 : 3]); rect(im, bx + 9, by + 4, 2, 5, (i, j) => IR[i ? 2 : 3]); P(im, bx + 10, by + 9, IR[4]); P(im, bx + 9, by + 9, IR[2]);
    soot(im, bx, by + 8, 14, 4, -1.4);
    return im;
  } },
  // 4. granite: 8 px courses of squared blocks, the arrises chipped and the faces pecked into pale and dark patches
  { k: 'bb_granite_chipped', title: 'Coursed granite with chipped arrises', kind: 'wall', paint() {
    const S = 64, im = mkI(S, SN, 3), F = cloud(19, S, 6, 4), rows = courses(S, 8, 8, [16, 24, 12, 20, 28], (r) => (r * 11) % 17, 7);
    lay(im, 0, rows, (r, n, x, w, y) => [SN, 3.4 + mixTone(F, x, y, r, n, 8) * 1.2, { f: (i, j) => (F(x + i, y + j) > 0.55 ? 0.7 : F(x + i, y + j) < -0.55 ? -0.7 : 0), cut: 3, cutR: hash(r, n, 4) < 0.2, cutL: hash(r, n, 5) < 0.12 }]);
    for (const [x, y] of [[8, 4], [38, 28], [20, 44]]) chip(im, x, y, 4, 3, SN, 0.4);
    soot(im, 52, 6, 24, 4, -1);
    return im;
  } },
  // 5. slate-blue squared rubble: random-coursed blocks of two heights, never more than 16 tall, a pale lit bed
  { k: 'bb_slate_rubble', title: 'Slate-blue squared rubble, two heights', kind: 'wall', paint() {
    const S = 64, im = mkI(S, SN, 1), F = cloud(23, S, 6, 4);
    // each 16 px band is either one course of 16 or two of 8, with the blocks different in each
    const bands = [[16], [8, 8], [8, 8], [16]]; let y = 0;
    bands.forEach((hs, bi) => hs.forEach((h, ri) => { const w = fit(S, h === 16 ? [14, 20, 12, 18] : [18, 12, 22, 12], bi * 5 + ri + 3); let x = -((bi * 13 + ri * 7) % 11);
      w.forEach((ww, n) => { const hh = hash(bi, n + ri * 9, 2), R = hh < 0.4 ? SK : SN, b = R === SK ? 3.4 + (hash(n, bi, 8) - 0.5) : 3.4 + (hash(n, bi, 8) - 0.5) * 1.2;
        dressed(im, x, y, ww, h, R, b + (F(x, y) > 0.5 ? 0.5 : 0), { cut: 2, cutR: hash(n, bi, 3) < 0.3, f: (i, j) => (j > h - 4 ? -0.3 : 0) }); x += ww; });
      y += h; }));
    return im;
  } },
  // 6. a gate-passage wall: smooth ashlar rubbed by a century of hubs, scored in a band at axle height, the stone pale where the iron tyres rode
  { k: 'bb_passage_scraped', title: 'Gate-passage ashlar scored by cart hubs', kind: 'wall', paint() {
    const S = 128, im = mkI(S, SN, 2), F = cloud(29, S, 7, 5), rows = courses(S, 16, 8, [32, 40, 24, 32], (r) => Math.floor(hash(r, 5, 29) * 32));
    lay(im, 0, rows, (r, n, x, w, y) => [SN, 3 + mixTone(F, x, y, r, n, 9), { draft: 1, face: 0.3 }]);
    // the hub band, y 48..79: the blocks worn paler and scored by long scratches that carry on across joints
    for (let y = 48; y < 80; y++) { const d = Math.abs(y - 64) / 16; for (let x = 0; x < S; x++) lift(im, x, y, (1 - d) * 0.9 > 0.45 ? 1 : 0); }
    for (const [x0, y, len, dark] of [[6, 54, 40, 1], [30, 58, 52, 0], [70, 52, 36, 1], [14, 66, 60, 1], [88, 62, 34, 0], [48, 71, 42, 1], [100, 75, 26, 1], [2, 61, 22, 0]]) for (let k = 0; k < len; k++) { const c = G(im, x0 + k, y + (k > len * 0.6 ? 1 : 0)); lift(im, x0 + k, y + (k > len * 0.6 ? 1 : 0), dark ? -1.5 : 1.8); }
    chip(im, 50, 62, 4, 3, SN, 0.3); chip(im, 112, 56, 3, 3, SN, 0.3);
    soot(im, 30, 10, 32, 5, -0.9);
    return im;
  } },
];
