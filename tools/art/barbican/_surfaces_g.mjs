// Barbican surfaces, round two (critic A): replacements for the first-round bodies of the same slots (surfaces.mjs swaps them in by key / `replaces`).
//  bb_ashlar_rack (small blocks) | bb_ashlar_flemish (big blocks) | bb_ashlar_bracket_soot (rubble, through-stones) | bb_granite_chipped (banded granite) | bb_passage_scraped (smooth ashlar on battered plinth)
//  bb_whitewash_peeling | bb_machicolation_course | bb_carriageway_setts (replaces bb_fan_setts) | bb_iron_grate_walk (one drain grate) | bb_guardroom_boots | bb_earth_straw | bb_machicolation_underside | bb_portcullis_roof_slots | bb_stair_rope_rail
import { P, G, idx, hash, lift, cloud, SN, DP, IR, EA, WD, BK, mkI, dressed, soot, chip, rect, fit, rivet, rust, bar, board, lay } from './_surfaces_kit.mjs';

const dr = (im, x, y, w, h, b, o = {}) => dressed(im, x, y, w, h, SN, b, { draft: 2, face: 0.9, ...o });
const tone = (F, x, y, r, n, seed) => (F(x, y) > 0.5 ? 0.5 : F(x, y) < -0.5 ? -0.5 : 0) + (hash(r, n, seed) - 0.5) * 1.1;
// courses of alternating 12 and 10 px (heights list), each course a list of widths and a start offset
const courseRows = (hs, pat, off) => hs.map((h, r) => ({ h, w: fit(pat.S, pat.w(r), r + 3), off: off(r) }));
// a vertical stain: starts w0 wide at (x, y0) and widens to w1 over len, ragged-edged columns of different length, two tones deeper at the core
function stain(im, x, y0, len, w0, w1, d = -1.6) {
  for (let j = 0; j < len; j++) { const f = j / len, w = w0 + (w1 - w0) * f, h = Math.ceil(w / 2);
    for (let i = -h; i <= h; i++) { const col = hash(i + 50, 3, 7), reach = len * (0.55 + col * 0.45); if (j > reach) continue; const core = Math.abs(i) < w / 4; lift(im, x + i, y0 + j, (core ? d : d * 0.55) * (1 - f * 0.4)); } }
}

export const PART_G = [
  // RACK BOND, SMALL BLOCKS: 20-22 wide, courses of 12 and 10 px, each course stepped 7 along; margins drafted 2 px, bossed faces
  { k: 'bb_ashlar_rack', title: 'Small ashlar blocks in rack bond, drafted margins', kind: 'wall', paint() {
    const S = 64, im = mkI(S, SN, 2), F = cloud(11, S, 5, 4), hs = [12, 10, 12, 10, 10, 10];
    lay(im, 0, hs.map((h, r) => ({ h, w: [20, 22, 22], off: (r * 7) % 64 })), (r, n, x, w, y) => [SN, 3.2 + tone(F, x, y, r, n, 4), { draft: 2, face: 0.9 }]);
    soot(im, 14, 6, 26, 5, -0.9);
    return im;
  } },
  // FLEMISH, BIG BLOCKS: stretchers 48 long and 12/10 high, a square header 16 between them, each course half a period over
  { k: 'bb_ashlar_flemish', title: 'Big-block Flemish ashlar, long stretchers and headers', kind: 'wall', paint() {
    const S = 128, im = mkI(S, SN, 2), F = cloud(13, S, 6, 5), hs = [12, 10, 12, 10, 10, 10, 12, 10, 12, 10, 10, 10];
    lay(im, 0, hs.map((h, r) => ({ h, w: [48, 16, 48, 16], off: (r % 2) * 32 })), (r, n, x, w, y) => { const head = w <= 16; return [SN, (head ? 2.4 : 3.3) + tone(F, x, y, r, n, 5), { draft: 2, face: 1, cutR: !head && hash(r, n, 3) < 0.15, cut: 3 }]; });
    soot(im, 70, 30, 40, 6, -0.9);
    return im;
  } },
  // RUBBLE WITH THROUGH-STONES, an iron lamp bracket, and a stain run down from it that widens
  { k: 'bb_ashlar_bracket_soot', title: 'Rubble with through-stones, lamp bracket and its soot run', kind: 'wall', paint() {
    const S = 128, im = mkI(S, SN, 2), F = cloud(17, S, 7, 5), hs = [12, 10, 14, 10, 12, 10, 14, 10, 12, 10, 14]; let y = 0;
    hs.forEach((h, r) => { let x = -Math.floor(hash(r, 4, 17) * 40); fit(S, (k, q) => [14, 22, 18, 26][Math.floor(q * 4)], r + 31).forEach((w, n) => {
      const through = hash(r, n, 6) < 0.2; dressed(im, x, y, through ? 14 : w, h, SN, (through ? 3.3 : 2.7) + tone(F, x, y, r, n, 8), { cut: 2, cutR: true, draft: through ? 1 : 0, face: 0.5, m: 0 }); if (through) x += 14; else x += w; });
      y += h; });
    const bx = 62, by = 48;
    rect(im, bx - 3, by - 1, 7, 7, (i, j) => IR[(i === 0 || j === 6) ? 1 : (i === 6 || j === 0) ? 4 : 3]); rivet(im, bx - 2, by + 1, IR, 5); rivet(im, bx + 2, by + 1, IR, 5);
    rect(im, bx + 4, by + 1, 9, 3, (i, j) => IR[j === 0 ? 4 : j === 2 ? 1 : 3]); rect(im, bx + 11, by + 4, 2, 4, (i, j) => IR[i ? 2 : 3]);
    stain(im, bx, by + 8, 64, 6, 14, -2.6);
    return im;
  } },
  // BANDED GRANITE: courses of pale pecked granite 12 high alternating with 6 px bands of darker stone; coarse blocks, chipped edges
  { k: 'bb_granite_chipped', title: 'Banded granite: pale courses between dark bands', kind: 'wall', paint() {
    const S = 64, im = mkI(S, SN, 3), F = cloud(19, S, 6, 4), rows = [[12, 0], [6, 1], [12, 0], [6, 1], [12, 0], [6, 1], [10, 0]]; let y = 0;
    rows.forEach(([h, band], r) => { let x = -((r * 13) % 31); fit(S, band ? [32, 32] : [28, 36, 24, 40], r + 9).forEach((w, n) => {
      dressed(im, x, y, w, h, SN, band ? 1.8 + (hash(r, n, 2) - 0.5) * 0.5 : 4.2 + tone(F, x, y, r, n, 6) * 0.8, { cut: 3, cutR: !band && hash(r, n, 4) < 0.3, f: (i, j) => (band ? 0 : (hash(i >> 2, j >> 1, r + n) < 0.12 ? -0.7 : 0)) }); x += w; }); y += h; });
    return im;
  } },
  // SMOOTH DRESSED ASHLAR ON A BATTERED PLINTH: big plain blocks above (hub-scored at axle height), a lit sloping weathering, a darker plinth of larger blocks below
  { k: 'bb_passage_scraped', title: 'Smooth ashlar scored by hubs over a battered plinth', kind: 'wall', paint() {
    const S = 128, im = mkI(S, SN, 2), F = cloud(29, S, 6, 4);
    lay(im, 0, [12, 10, 12, 10, 12, 10, 10].map((h, r) => ({ h, w: [40, 32, 56], off: (r * 29) % 128 })), (r, n, x, w, y) => [SN, 3.4 + tone(F, x, y, r, n, 9) * 0.8, { face: 0.3 }]);
    for (const [x0, yy, len, dark] of [[6, 50, 36, 1], [40, 54, 50, 0], [76, 49, 34, 1], [14, 60, 56, 1], [90, 58, 30, 0], [52, 66, 40, 1]]) for (let k = 0; k < len; k++) lift(im, x0 + k, yy, dark ? -1.5 : 1.6);
    for (let j = 0; j < 6; j++) for (let x = 0; x < S; x++) P(im, x, 76 + j, idx(SN, [5.4, 4.8, 4.2, 3.6, 3, 1.4][j]));
    lay(im, 82, [12, 12, 10, 12].map((h, r) => ({ h, w: [48, 40, 40], off: (r * 31) % 128 })), (r, n, x, w, y) => [SN, 2.3 + tone(F, x, y, r, n, 3) * 0.6, { draft: 2, face: 0.5 }]);
    soot(im, 20, 8, 40, 6, -0.8);
    return im;
  } },
  // LIME WASH over rubble: it has flaked off in RECTANGLES at the course lines, the bare stones showing; the edges stepped, no outlines
  { k: 'bb_whitewash_peeling', title: 'Lime wash flaked in rectangles off squared rubble', kind: 'wall', paint() {
    const S = 128, im = mkI(S, SN, 2), hs = [14, 20, 14, 16, 12, 18, 14, 20]; let y = 0; const ys = [];
    hs.forEach((h, b) => { ys.push(y); let x = -((b * 17) % 13); fit(S, [14, 20, 12, 18, 24], b + 9).forEach((w, n) => { dressed(im, x, y, w, h, SN, 2.6 + (hash(n, b, 4) - 0.5) * 1, { cut: 2 }); x += w; }); y += h; });
    for (let yy = 0; yy < S; yy++) for (let x = 0; x < S; x++) P(im, x, yy, idx(SN, 5.2 + (hash(x >> 4, yy >> 3, 4) < 0.2 ? -0.5 : 0) + (yy > 108 ? -1 - (yy - 108) / 12 : 0)));
    // peeled rectangles: bare rubble re-laid inside them (the wash edge is a one-row lit lip along the top and the east side only)
    const peel = [[6, 14, 22, 14], [50, 34, 30, 12], [92, 12, 24, 18], [20, 60, 16, 10], [64, 70, 34, 14], [106, 58, 18, 12], [34, 100, 26, 10], [96, 96, 22, 14], [4, 36, 10, 8]];
    for (const [px, py, pw, ph] of peel) for (let j = 0; j < ph; j++) for (let i = 0; i < pw; i++) { const jag = (j === 0 || j === ph - 1) && hash(i >> 1, j, px) < 0.3 || ((i === 0 || i === pw - 1) && hash(j >> 1, i, py) < 0.3); if (jag) continue;
      const x = px + i, yy = py + j, st = 2.6 + (hash((x >> 4), (yy >> 3), 6) - 0.5) * 1 + (((x + 3) % 14 === 0) || (yy % 10 === 0) ? -2 : 0) + (j === 0 ? 0.6 : 0); P(im, x, yy, idx(SN, st)); }
    for (const [px, py, pw, ph] of peel) { for (let j = 0; j < ph; j++) lift(im, px + pw, py + j, 1); for (let i = 0; i < pw; i++) lift(im, px + i, py + ph, -1); }
    return im;
  } },
  // MACHICOLATION: three-step corbels (10, 8, 6 wide) with the wall's own infill between them, ashlar above and below
  { k: 'bb_machicolation_course', title: 'Machicolation: stepped corbels with infilled wall between', kind: 'wall', paint() {
    const S = 64, im = mkI(S, SN, 2), F = cloud(31, S, 5, 3);
    const wall = (y0, hs) => lay(im, y0, hs.map((h, r) => ({ h, w: [32, 32], off: (r * 14) % 32 })), (r, n, x, w, y) => [SN, 3.2 + (F(x, y) > 0.4 ? 0.4 : 0), { draft: 1, face: 0.3 }]);
    wall(0, [8, 8]);
    // between corbels: the recessed wall face, jointed ashlar, set darker; a lit string line across the foot of the corbel block
    lay(im, 16, [8, 8, 8].map((h, r) => ({ h, w: [16, 16, 16, 16], off: (r % 2) * 8 })), (r, n, x, w, y) => [SN, 1.2 + (hash(r, n, 4) - 0.5) * 0.4, { face: 0 }]);
    for (const cx of [3, 24, 45]) [[0, 10, 4.9], [1, 8, 4.5], [2, 6, 4.1]].forEach(([k, w, b], s) => { const x0 = cx + k, y0 = 16 + s * 8; for (let j = 0; j < 8; j++) for (let i = 0; i < w; i++) P(im, x0 + i, y0 + j, idx(SN, b + (j === 0 ? 0.9 : j === 7 ? -1.4 : 0) + (i === w - 1 ? 0.8 : i === 0 ? -0.7 : 0))); });
    for (const cx of [3, 24, 45]) for (let j = 16; j < 40; j++) lift(im, cx + 10 + (j > 23 ? -2 : 0) + (j > 31 ? -2 : 0) + 1, j, -1);
    wall(40, [8, 8, 8]);
    for (const cx of [3, 24, 45]) soot(im, cx + 4, 40, 22, 4, -0.9);
    return im;
  } },
  // CARRIAGEWAY SETTS: long granite setts 24 x 8 in running courses, two wheel grooves sunk across them 48 apart
  { k: 'bb_carriageway_setts', replaces: 'bb_fan_setts', title: 'Long granite setts in running courses, two sunk wheel grooves', kind: 'floor', paint() {
    const S = 128, im = mkI(S, SN, 1), F = cloud(101, S, 7, 5);
    lay(im, 0, Array.from({ length: 16 }, (_, r) => ({ h: 8, w: fit(128, [24]), off: (r % 2) * 12 + (r >> 2) * 5 })), (r, n, x, w, y) => [SN, 3.3 + tone(F, x, y, r, n, 5) * 1.1, { face: 0.3, cutR: hash(r, n, 6) < 0.1, cut: 2 }]);
    for (const y0 of [28, 76]) for (let x = 0; x < S; x++) for (let j = 0; j < 8; j++) lift(im, x, y0 + j, [-1, -1.6, -1.8, -1.8, -1.4, -0.8, 0.8, 0.8][j] + (hash(x >> 3, y0, 3) < 0.2 ? 0.5 : 0));
    return im;
  } },
  // ONE DRAIN GRATE set in flagstone: four heavy 6 px bars in an iron frame over the dark of the drain
  { k: 'bb_iron_grate_walk', title: 'Flagstone with a single heavy drain grate', kind: 'floor', paint() {
    const S = 128, im = mkI(S, SN, 2), F = cloud(113, S, 6, 4);
    lay(im, 0, Array.from({ length: 8 }, () => 16).map((h, r) => ({ h, w: fit(128, [24, 40, 32, 32]), off: (r * 17) % 64 })), (r, n, x, w, y) => [SN, 3.2 + tone(F, x, y, r, n, 5) * 0.8, { face: 0.2 }]);
    const gx = 46, gy = 50, gw = 36, gh = 28;
    rect(im, gx, gy, gw, gh, (i, j) => idx(IR, (i === 0 || j === 0) ? 1.4 : (i === gw - 1 || j === gh - 1) ? 4.4 : 3 ));
    rect(im, gx + 3, gy + 3, gw - 6, gh - 6, (i, j) => idx(DP, 0.3));
    for (let b = 0; b < 4; b++) bar(im, gx + 4 + b * 8, gy + 3, gh - 6, 6, true, IR, 3.4);
    rust(im, gx + 6, gy + gh, 8, 2); rust(im, gx + 28, gy + gh, 6, 2);
    for (const [x, y] of [[gx + 1, gy + 1], [gx + gw - 3, gy + 1], [gx + 1, gy + gh - 3], [gx + gw - 3, gy + gh - 3]]) rivet(im, x, y, IR, 5);
    return im;
  } },
  // GUARDROOM BOARDS, 128: random-length planks, scuffs and two polished patches placed by hash, a nailed repair, no ring
  { k: 'bb_guardroom_boots', title: 'Guardroom planks scuffed by boots, patched', kind: 'floor', paint() {
    const S = 128, im = mkI(S, WD, 2);
    for (let r = 0; r < 16; r++) { let x = -Math.floor(hash(r, 1, 5) * 60); fit(S, (k, q) => [28, 44, 60, 36, 76][Math.floor(q * 5)], r + 40).forEach((w, n) => { board(im, x, r * 8, w, 8, WD, 2 + (hash(n, r, 5) - 0.5) * 0.8, { seed: 110 + r * 7 + n }); x += w; }); }
    for (let k = 0; k < 26; k++) { const x = Math.floor(hash(k, 1, 31) * S), y = Math.floor(hash(k, 2, 31) * S), l = 4 + Math.floor(hash(k, 3, 31) * 5); for (let i = 0; i < l; i++) { lift(im, x + i, y, 1.4); lift(im, x + i + 1, y + 1, -0.8); } }
    for (const [px, py, pw, ph] of [[18, 30, 30, 5], [84, 92, 26, 6], [60, 60, 14, 4]]) for (let j = 0; j < ph; j++) for (let i = 0; i < pw; i++) lift(im, px + i, py + j, 0.7);
    for (let j = 0; j < 8; j++) for (let i = 0; i < 20; i++) P(im, 100 + i, 36 + j, idx(WD, 3 + (j === 0 ? 0.8 : j === 7 ? -1.2 : 0) + (hash(i >> 2, 3, 3) < 0.2 ? -0.5 : 0))); // a newer board let in
    for (const [x, y] of [[102, 38], [116, 38], [102, 42], [116, 42]]) { P(im, x, y, IR[2]); P(im, x + 1, y, IR[4]); }
    return im;
  } },
  // EARTH AND STRAW, 128: stamped earth, two worn patches, straw strewn by hash in clumps of varied length and slope
  { k: 'bb_earth_straw', title: 'Packed earth with irregular straw clumps', kind: 'floor', paint() {
    const S = 128, im = mkI(S, EA, 2), F = cloud(113, S, 6, 4);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(EA, 2.2 + (F(x, y) > 0.6 ? 0.4 : F(x, y) < -0.6 ? -0.3 : 0)));
    for (let c = 0; c < 12; c++) { const cx = hash(c, 1, 44) * S, cy = hash(c, 2, 44) * S, m = 3 + Math.floor(hash(c, 3, 44) * 5);
      for (let k = 0; k < m; k++) { const x = Math.floor(cx + (hash(c, k, 45) - 0.5) * 24), y = Math.floor(cy + (hash(c, k, 46) - 0.5) * 12), l = 4 + Math.floor(hash(c, k, 47) * 6), sl = Math.floor(hash(c, k, 48) * 3) - 1, sg = hash(c, k, 49) < 0.5 ? 1 : -1;
        for (let i = 0; i < l; i++) { const yy = y + Math.round((i * sl * sg) / 3); P(im, x + i, yy, idx(WD, 3.8 + (i === l - 1 ? 0.6 : 0))); P(im, x + i, yy + 1, idx(WD, 1.6)); } } }
    for (const [x0, y0, l] of [[10, 40, 44], [60, 100, 50]]) for (let i = 0; i < l; i++) lift(im, x0 + i, y0 + Math.round(Math.sin(i * 0.15 + x0) * 2), -0.8);
    return im;
  } },
  // MACHICOLATION SOFFIT: slab ceiling in two rows of open slots of different widths, a stone rib between the rows, spacing broken
  { k: 'bb_machicolation_underside', title: 'Machicolation soffit: two uneven rows of open slots', kind: 'ceiling', paint() {
    const S = 64, im = mkI(S, SN, 1), F = cloud(219, S, 5, 3);
    lay(im, 0, [8, 8, 8, 8, 8, 8, 8, 8].map((h, r) => ({ h, w: [32, 24, 16], off: (r * 9) % 32 })), (r, n, x, w, y) => [SN, 2.4 + (hash(r, n, 3) - 0.5) * 0.7 + (F(x, y) > 0.45 ? 0.3 : 0), { draft: 1, face: 0.1 }]);
    const slot = (sx, sy, w, h) => { rect(im, sx - 2, sy - 2, w + 4, h + 4, (i, j) => idx(SN, (i < 2 || j < 2) ? 1 : 4.4)); rect(im, sx, sy, w, h, (i, j) => idx(DP, j < 3 ? 0 : 0.3 + (i > w - 4 ? 0.5 : 0))); };
    slot(4, 6, 12, 20); slot(26, 7, 8, 20); slot(44, 6, 10, 20);
    for (let x = 0; x < S; x++) for (let j = 0; j < 6; j++) P(im, x, 29 + j, idx(SN, [4.6, 3.8, 3.2, 2.8, 2.2, 1][j])); // the rib between the rows
    slot(12, 38, 10, 18); slot(34, 37, 14, 20); slot(56, 38, 8, 18);
    return im;
  } },
  // PORTCULLIS-CHAMBER ROOF: slabs with chain slots in two rows of uneven spacing, an oak beam with bolt plates between the rows
  { k: 'bb_portcullis_roof_slots', title: 'Chamber roof: chain slots in two uneven rows, beam between', kind: 'ceiling', paint() {
    const S = 64, im = mkI(S, SN, 1), F = cloud(217, S, 5, 3);
    lay(im, 0, [16, 16, 16, 16].map((h, r) => ({ h, w: [32, 32], off: (r % 2) * 16 })), (r, n, x, w, y) => [SN, 2.2 + (hash(r, n, 3) - 0.5) * 0.7 + (F(x, y) > 0.45 ? 0.3 : 0), { face: 0.1 }]);
    const slot = (sx, sy) => { rect(im, sx - 1, sy - 1, 8, 22, (i, j) => idx(IR, i === 7 ? 4.2 : (i === 0 || j === 0) ? 2 : 1.6)); rect(im, sx, sy, 6, 20, (i, j) => idx(DP, j < 3 ? 0 : 0.3 + (i === 5 ? 0.6 : 0))); for (let j = 4; j < 18; j += 5) { P(im, sx + 2, sy + j, idx(IR, 4)); P(im, sx + 3, sy + j, idx(IR, 5)); } };
    slot(3, 4); slot(23, 3); slot(47, 5);
    board(im, 0, 27, S, 9, WD, 2.6, { seed: 5, seam: false }); for (let x = 5; x < S; x += 17) rivet(im, x, 30, IR, 4.6);
    slot(10, 40); slot(33, 41); slot(53, 39);
    return im;
  } },
  // STONE STEPS WITH ONE ROPE RAIL on iron posts every 32: a single straight rope per step, no swags
  { k: 'bb_stair_rope_rail', title: 'Stone steps with one straight rope rail on posts', kind: 'stair', paint() {
    const im = mkI(64, SN, 2);
    for (let n = 0; n < 4; n++) { const y0 = n * 16;
      for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { let t; if (j < 6) t = 4.6 + (j === 0 ? 1.4 : j > 3 ? -0.8 : 0); else if (j === 6) t = 0.6; else { const jx = (x + n * 11) % 24; t = 2.6 + (jx === 0 ? -2 : jx === 23 ? 0.6 : 0) + (j > 13 ? -0.8 : 0); if (j === 15) t = 0.5; } P(im, x, y0 + j, idx(SN, t)); }
      const yr = y0 - 8;
      for (const x of [6, 38]) { for (let y = yr; y < y0 + 2; y++) { P(im, x, y, IR[2]); P(im, x + 1, y, IR[4]); } rect(im, x - 1, y0 + 2, 4, 2, (i, j) => IR[j === 0 ? 4 : 1]); }
      for (let x = 0; x < 64; x++) { P(im, x, yr, idx(WD, (x >> 1) % 2 ? 4 : 3)); P(im, x, yr + 1, idx(WD, 1.6)); } }
    return im;
  } },
];
