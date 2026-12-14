// Barbican surfaces, part F: stairs. Every tile is four 16 px steps stacked: the tread (lit top) over its riser, the rise being the one 16 px step the game climbs.
//  bb_stair_tower_worn | bb_stair_walk_rail | bb_stair_winch_timber | bb_stair_rope_rail | bb_stair_newel_post | bb_stair_cart_ramp
import { P, idx, hash, lift, SN, DP, IR, WD, WX, mkI, chip, rect, rivet, rust, bar } from './_surfaces_kit.mjs';

const steps = (f) => { for (let n = 0; n < 4; n++) f(n * 16, n); };
// a stone step at y0: 6 rows of tread (a lit nosing, the tread dipped by wear) and 10 of riser with its own joints and a dark foot
function stoneStep(im, y0, n, o = {}) {
  const S = im.w, R = o.R || SN, dip = o.dip ?? 0.7, jw = o.jw || 32;
  for (let j = 0; j < 16; j++) for (let x = 0; x < S; x++) {
    let t;
    if (j < 6) { const d = Math.max(0, 1 - Math.abs(((x + n * 13) % 32) - 16) / 12); t = (o.top ?? 4.4) + (j === 0 ? 1.4 : j === 1 ? 0.5 : j > 3 ? -0.8 : 0) + d * dip * (j > 0 && j < 5 ? 1 : 0) + (hash(x >> 3, y0 + j, 4) < 0.14 ? -0.4 : 0); }
    else if (j === 6) t = 0.6;
    else { const jx = (x + n * 11) % jw; t = (o.rise ?? 2.8) + (j === 7 ? 0.3 : 0) + (j > 13 ? -0.8 : 0) + (jx === 0 ? -2 : jx === jw - 1 ? 0.6 : 0); if (j === 15) t = 0.5; }
    P(im, x, y0 + j, idx(R, t));
  }
}

export const PART_F = [
  // 31. the newel stair of a tower: wedge-cut stone steps worn to a pale dip, the risers jointed where each step is bedded into the wall
  { k: 'bb_stair_tower_worn', title: 'Tower stair of worn stone steps', kind: 'stair', paint() {
    const im = mkI(64, SN, 2);
    steps((y0, n) => stoneStep(im, y0, n, { dip: 1.2, jw: 32 }));
    for (const [x, y] of [[10, 0], [44, 17]]) chip(im, x, y + 6, 3, 2, SN, 0.4);
    return im;
  } },
  // 32. the wall-walk stair: ashlar steps behind a flat iron rail on square posts every 32, the posts bolted to the tread and the rail a hand's width of bar
  { k: 'bb_stair_walk_rail', title: 'Wall-walk steps behind a flat iron rail', kind: 'stair', paint() {
    const im = mkI(64, SN, 2);
    steps((y0, n) => stoneStep(im, y0, n, { top: 4, jw: 24 }));
    for (let n = 0; n < 4; n++) { const y0 = n * 16, yr = y0 - 10; // each step's rail run: a bar 3 high at 10 above its tread (it runs on into the next step's tile)
      bar(im, 0, yr, 64, 3, false, IR, 3.6);
      for (const x of [6, 38]) { for (let y = yr + 3; y < y0 + 2; y++) { P(im, x, y, IR[2]); P(im, x + 1, y, IR[3]); P(im, x + 2, y, IR[4]); P(im, x + 3, y, IR[1]); } rect(im, x - 1, y0 + 2, 6, 2, (i, j) => IR[j === 0 ? 4 : 1]); rivet(im, x, y0 + 2, IR, 5); }
      rust(im, 7, y0 + 4, 3, 2); }
    return im;
  } },
  // 33. winch-house timber stair: pale oak treads 6 thick with a bullnose, boarded risers, a heavy stringer at each edge showing its pegs
  { k: 'bb_stair_winch_timber', title: 'Oak treads and boarded risers, pegged stringer', kind: 'stair', paint() {
    const im = mkI(64, WD, 2);
    steps((y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { const g = hash((x + n * 5) >> 3, y0 + j, 6 + n); let t;
      if (j < 6) t = 3.8 + (j === 0 ? 1.1 : j > 3 ? -0.9 : 0) + (g < 0.2 ? -0.6 : 0); else if (j === 6) t = 0.8; else if (j < 15) t = 2.2 + (g < 0.2 ? -0.5 : 0) + ((x + n * 9) % 16 === 0 ? -1 : 0) + (j === 7 ? 0.5 : 0); else t = 0.6; P(im, x, y0 + j, idx(WD, t)); } });
    for (const x0 of [0, 58]) { for (let y = 0; y < 64; y++) for (let i = 0; i < 6; i++) P(im, x0 + i, y, idx(WD, [1.2, 2.4, 2.8, 2.8, 3.4, 1][i] + (hash(i, y >> 3, 8) < 0.14 ? -0.5 : 0))); for (let y = 3; y < 64; y += 16) { P(im, x0 + 2, y, IR[2]); P(im, x0 + 3, y, IR[4]); } }
    return im;
  } },
  // 34. stone steps with a rope hand-line: iron stanchions at each end of a 32 run, the rope sagging between them, a post at each knot
  { k: 'bb_stair_rope_rail', title: 'Stone steps with a sagging rope handline', kind: 'stair', paint() {
    const im = mkI(64, SN, 2);
    steps((y0, n) => stoneStep(im, y0, n, { rise: 2.6, jw: 20 }));
    for (let n = 0; n < 4; n++) { const y0 = n * 16, yr = y0 - 10;
      for (const x of [2, 34]) { for (let y = yr; y < y0 + 2; y++) { P(im, x, y, IR[2]); P(im, x + 1, y, IR[4]); } rect(im, x - 1, y0 + 2, 4, 2, (i, j) => IR[j === 0 ? 4 : 1]); rect(im, x - 1, yr - 1, 4, 2, (i, j) => IR[j === 0 ? 5 : 3]); }
      for (const x0 of [4, 36]) for (let i = 0; i < 29; i++) { const sag = Math.round(Math.sin((i / 28) * Math.PI) * 3), x = x0 + i, lit = (i >> 1) % 2; P(im, x, yr + sag, idx(WX, lit ? 1 : 0)); P(im, x, yr + sag + 1, idx(WX, 0)); } }
    return im;
  } },
  // 35. spiral-post steps in flat side profile: a stone newel 10 wide up the middle, a tread 22 wide and 6 thick stepping out left or right at each 16, the dark of the well behind
  { k: 'bb_stair_newel_post', title: 'Newel post with treads stepping out alternately', kind: 'stair', paint() {
    const im = mkI(64, DP, 0);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) P(im, x, y, idx(DP, 0.5 + (((x >> 3) + (y >> 3)) % 2 ? 0.3 : 0)));
    steps((y0, n) => { const right = n % 2 === 0, x0 = right ? 32 : 10, w = 22;
      for (let j = 0; j < 6; j++) for (let i = 0; i < w; i++) P(im, x0 + i, y0 + 8 + j, idx(SN, [5, 4.4, 4, 3.6, 3, 1.4][j] + (i === w - 1 ? 0.6 : 0) - (i === 0 ? 0.8 : 0)));
      for (let i = 0; i < w; i++) P(im, x0 + i, y0 + 14, idx(DP, 0)); });
    for (let y = 0; y < 64; y++) for (let i = 0; i < 10; i++) { const t = [1, 2.4, 3.4, 4, 4.4, 4.6, 4.2, 3.4, 2.4, 0.8][i] + (y % 16 === 0 ? -1.4 : 0); P(im, 27 + i, y, idx(SN, t)); }
    for (let y = 8; y < 64; y += 16) rect(im, 26, y + 5, 12, 2, (i, j) => idx(IR, j === 0 ? 4.4 : 1.4));
    return im;
  } },
  // 36. the gate ramp: long low steps of granite, cart ruts 12 wide worn down the middle of each, a kerb at each side
  { k: 'bb_stair_cart_ramp', title: 'Gate-ramp steps with worn cart ruts', kind: 'stair', paint() {
    const im = mkI(64, SN, 2);
    steps((y0, n) => stoneStep(im, y0, n, { top: 4.2, jw: 28, dip: 0.5 }));
    for (const x0 of [10, 42]) for (let n = 0; n < 4; n++) { const y0 = n * 16; for (let j = 0; j < 6; j++) for (let i = 0; i < 12; i++) lift(im, x0 + i, y0 + j, (i < 2 || i > 9 ? -0.6 : -1.4) + (j === 0 ? 0.6 : 0)); for (let j = 7; j < 14; j++) for (let i = 1; i < 11; i++) lift(im, x0 + i, y0 + j, 0.8); }
    for (let n = 0; n < 4; n++) for (const x of [0, 62]) rect(im, x, n * 16, 2, 16, (i, j) => idx(SN, 1.4 + (j < 6 ? 0.8 : 0)));
    return im;
  } },
];
