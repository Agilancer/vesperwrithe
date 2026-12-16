// Castle Approach extras A: the ten decals (roster of all 21 extras in _large_a.mjs). The crag's weather and the road's wear: wind-combed lichen,
// rime in a frost crack, scorch, Velscour's red paint flaking, ruts worn into bedrock, a quarryman's drill holes, rust bled from a spike, the mark cut in
// stone, crows' lime under a roost crevice, a wet stain down the basalt. Clusters of 2 to 4 px, never single-pixel noise.
import { ex, blob, crack, Img, idx, hash, E, Z, ST, DP, I, WD, BK, CP, LF, GR, FB, BN, HM, BAS, CYC, IC, EA, H, cl, hl, vl, rc, over, flameHorns, incise, stone } from './_extras_kit.mjs';
const LI = Z.flesh, RU = Z.rust;

// wind-streaked lichen: thin grey-green streaks drawn out along the wind (not the Woods' rosettes), each a lens two pixels at its thickest
// and one at its ends, lit along its top edge, laid in an overlapping drift that follows the stone's grain down to the left
const lichen = (img) => { const S = [[22, 3, 16], [30, 6, 12], [14, 7, 13], [25, 10, 18], [8, 12, 10], [33, 13, 8], [17, 15, 14], [4, 17, 7], [27, 17, 9]];
  for (const [x0, y0, len] of S) for (let i = 0; i < len; i++) { const x = x0 + len - 1 - i, y = y0 + Math.round(i * 0.12), mid = i > len * 0.2 && i < len * 0.75;
    img.px(x, y, i < 2 ? LI[2] : mid ? LI[3] : LI[2]); if (mid || (i > 1 && i < len - 2 && H(x, y0, 3) > 0.5)) img.px(x, y + 1, mid && H(x >> 2, y0, 5) > 0.6 ? LI[2] : LI[1]); } };

// frost rime in a crack: the split dark with its lower lip lit; rime grown out of the windward (right) lip in feathers pointing into the
// wind (blue-grey, pale only at the feather tips, the top value on a few crests), a few crusts caught on the lee lip
const rime = (img) => { const pts = crack(img, 24, 1, 2.05, 34, 4, { wob: 0.6 }); const on = new Set(pts.map(([x, y]) => x + ',' + y));
  pts.forEach(([x, y], k) => { if (k % 3 !== 2 && !on.has(x + 1 + ',' + y)) img.px(x + 1, y, IC[k % 2 ? 3 : 4]); if (k % 3 === 1) { const L = 2 + Math.floor(H(k, 3, 5) * 3); for (let i = 1; i <= L; i++) img.px(x + 1 + i, y - (i >> 1), IC[i === L ? (k % 6 === 1 && L > 2 ? 6 : 5) : 4]); }
    if (k % 7 === 4) { img.px(x - 1, y + 1, IC[4]); img.px(x - 2, y + 1, IC[3]); } }); };

// scorch under a standing brazier: blackened setts in a ragged oval, a rim of pale ash, dead embers and a charred stick end
const scorch = (img) => { blob(img, 20, 4.5, 19, 3.6, 3, (x, y, d, u, v) => img.px(x, y, d > 0.82 ? FB[1] : d > 0.62 ? BK[1] : v < -0.3 ? BK[2] : DP[0]), 0.28);
  for (const [x, y] of [[9, 3], [26, 5], [17, 6], [31, 3]]) { img.px(x, y, EA[2]); img.px(x + 1, y, CP[0]); } for (const [x, y, w] of [[4, 5, 3], [33, 4, 3], [13, 1, 2]]) hl(img, x, y, w, FB[2]);
  hl(img, 20, 3, 7, BK[2]); hl(img, 20, 4, 7, BK[0]); img.px(26, 3, BK[3]); };

// Velscour's red paint flaking off a stone: a field brushed on with a straight top and left edge and a dragged right edge, his mark in black
// on it; the weather has lifted it in sheets (bare stone in ragged holes, one taking a horn tip) and in flakes along the edges, never specks;
// the curled edges lit, the lower ones a hair of shadow
const paint = (img) => { const m = new Img(30, 26), ON = 0xffffffff;
  for (let y = 1; y <= 21; y++) { const xe = 27 - Math.floor(H(0, y >> 1, 3) * 3) - (y > 17 ? 2 : 0); for (let x = 1; x <= xe; x++) if (!(y === 21 && H(x >> 1, 0, 4) > 0.55)) m.px(x, y, ON); }
  for (const [cx, cy, rx, ry, sd] of [[24, 9, 3.6, 5.5, 1], [19, 19.5, 5, 2.8, 2], [26.5, 17.5, 2.5, 3, 3], [4, 19, 2.6, 2.2, 4], [18.5, 5.5, 2.4, 2, 5], [9, 9.5, 1.6, 1.5, 6], [14, 1.5, 2, 1.2, 7]])
    blob(m, cx, cy, rx, ry, sd, (x, y) => m.px(x, y, 0), 0.35);
  for (let y = 0; y < 26; y++) for (let x = 0; x < 30; x++) { const n = [m.a(x - 1, y), m.a(x + 1, y), m.a(x, y - 1), m.a(x, y + 1)].filter(Boolean).length; if (m.a(x, y) && n < 2) m.px(x, y, 0); }
  const keep = (x, y) => m.a(x, y), dev = flameHorns(new Img(30, 26), 12, 17, 13, () => {});
  for (let y = 0; y < 26; y++) for (let x = 0; x < 30; x++) if (keep(x, y)) { const top = !keep(x, y - 1), bot = !keep(x, y + 1), rt = !keep(x + 1, y), d = dev.get(x, y);
    img.px(x, y, d ? (top || rt ? DP[2] : DP[0]) : top || rt ? CP[3] : bot ? CP[0] : (y % 4 === 2 && H(x >> 2, y, 8) > 0.5) ? CP[1] : CP[2]); } };

// cart ruts worn into bedrock: two grooves (a lit far lip, the dark trough, a grit floor) tapering out at either end, grit in the bottoms,
// rain standing dark in one with a dull gleam
const ruts = (img) => { for (const [y0, sd, a, b] of [[0, 1, 1, 46], [4, 2, 3, 47]]) for (let x = a; x < b; x++) { const e = Math.min(x - a, b - 1 - x), y = y0 + (H((x + sd * 7) >> 4, sd, 3) > 0.7 ? 1 : 0), grit = H(x >> 1, sd, 5) > 0.72;
    if (e < 2) { img.px(x, y + 1, DP[1]); continue; } img.px(x, y, e < 5 ? DP[3] : BAS[4]); img.px(x, y + 1, DP[0]); img.px(x, y + 2, grit ? BAS[3] : DP[1]); }
  for (let x = 28; x < 36; x++) { img.px(x, 6, x === 28 || x === 35 ? DP[0] : DP[2]); } hl(img, 31, 6, 2, ST[4]); };

// a quarryman's drill-hole row on a split face: half-round channels left by plug-and-feather, each rounded at both ends (the inner wall facing
// the moon lit, the far one dark), set at a slight stagger as they were drilled; one iron plug still between its feathers, sunk flush in its
// hole, rust run from it. No ledge over them, so nothing reads as teeth under a rail.
const drill = (img) => { const xs = [2, 10, 19, 27, 36], tops = [2, 1, 3, 1, 2], lens = [11, 12, 10, 13, 11];
  xs.forEach((x, k) => { const y0 = tops[k], L = lens[k]; for (let j = 0; j < L; j++) { const end = j === 0 || j === L - 1; img.px(x, y0 + j, end ? DP[1] : BAS[5]); img.px(x + 1, y0 + j, end ? DP[0] : BAS[3]); img.px(x + 2, y0 + j, end ? DP[1] : DP[0]); if (!end) img.px(x + 3, y0 + j, DP[1]); }
    hl(img, x, y0 + L, 3, BAS[5]); });
  const wx = 27, wy = 3; rc(img, wx, wy, 3, 5, I[2]); hl(img, wx, wy, 3, I[4]); vl(img, wx + 2, wy + 1, 4, I[3]); vl(img, wx - 1, wy + 1, 4, I[1]); vl(img, wx + 3, wy + 1, 4, I[3]); img.px(wx + 1, wy + 2, I[1]);
  for (let j = 0; j < 7; j++) { img.px(wx + 1, wy + 5 + j, j < 3 ? RU[1] : RU[0]); if (j < 2) img.px(wx + 2, wy + 5 + j, RU[0]); } };

// rust bled from an iron spike: a square head driven in, fresh rust round it, the stain run down the stone in a broad fan that thins and breaks
// as it goes, darker streaks where the water ran most
const spikeRust = (img) => { const prof = [4, 5, 5, 6, 6, 6, 5, 6, 5, 5, 4, 5, 4, 4, 3, 4, 3, 3, 2, 3, 2, 2, 2, 1, 1];
  prof.forEach((w, j) => { const y = 7 + j, x0 = 6 - (w >> 1) + (j > 12 ? 1 : 0); for (let i = 0; i < w; i++) { if (j > 8 && (i === 0 || i === w - 1) && H(x0 + i, y >> 1, 9) > 0.6) continue; const core = x0 + i === 6 + (j > 12 ? 1 : 0); img.px(x0 + i, y, core ? (j < 10 ? RU[2] : RU[1]) : i === 1 && j < 16 ? RU[1] : RU[0]); } });
  for (let j = 0; j < 5; j++) img.px(3, 14 + j, RU[0]); for (let j = 0; j < 4; j++) img.px(9, 12 + j, RU[0]);
  rc(img, 3, 1, 6, 6, DP[0]); rc(img, 4, 2, 4, 4, I[2]); hl(img, 4, 2, 4, I[4]); vl(img, 7, 3, 3, I[3]); hl(img, 4, 5, 3, I[1]); img.px(5, 3, I[1]); img.px(2, 5, RU[1]); img.px(2, 6, RU[0]); img.px(9, 4, RU[1]); img.px(9, 5, RU[1]); };

// Velscour's mark cut in stone: the two flame horns incised in a ring (the cut's top and right walls in shadow, its bottom and left lit)
const mark = (img) => { const dev = flameHorns(new Img(24, 24), 12, 17, 12, () => {}), m = (x, y) => { const d = Math.hypot(x + 0.5 - 12, y + 0.5 - 12); return (d > 9.6 && d < 11.4) || !!dev.get(x, y); };
  for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) if (m(x, y)) { const top = !m(x, y - 1), rt = !m(x + 1, y), bot = !m(x, y + 1), lf = !m(x - 1, y); img.px(x, y, top || rt ? DP[0] : bot || lf ? BAS[5] : DP[2]); } };

// crows' lime under a roost crevice: the crevice a dark slot with a lit lower lip, the lime caked thick along the lip and smeared down the
// face below it in one uneven run with splashes thrown wide of it (never two legs under a head), chalk-white only where it is thickest,
// a black feather caught at the lip
const lime = (img) => { for (let x = 1; x < 14; x++) { const e = x < 3 || x > 11; img.px(x, 2, e ? DP[1] : DP[0]); if (!e) img.px(x, 1, DP[1]); }
  for (let x = 2; x < 13; x++) { img.px(x, 3, x > 9 ? BN[2] : x > 4 ? BN[1] : BAS[5]); if (x > 4 && x < 12) img.px(x, 4, x > 8 ? BN[1] : FB[2]); if (x > 6 && x < 11) img.px(x, 5, x > 8 ? BN[2] : BN[1]); }
  for (let j = 0; j < 14; j++) { const x = 8 + (j > 4 ? 1 : 0) - (j > 10 ? 1 : 0), w = j < 6 ? 2 : 1; for (let i = 0; i < w; i++) img.px(x + i, 6 + j, i === w - 1 && w > 1 && j < 5 ? BN[2] : BN[1]); }
  img.px(8, 20, FB[2]); img.px(9, 20, FB[2]);
  for (const [x, y] of [[3, 7], [12, 9], [5, 13], [12, 15]]) { img.px(x, y, BN[1]); img.px(x + 1, y, BN[1]); img.px(x, y + 1, FB[2]); img.px(x + 1, y + 1, FB[2]); }
  for (let i = 0; i < 5; i++) img.px(1 + i, 1 - (i >> 2) + (i === 0 ? 1 : 0), i === 4 ? DP[3] : DP[2]); };

// a water stain down the basalt, frozen as it runs: the seep out of a short joint glazed to a sheet of dark ice under it, parting into three runs
// that meander down and stop at different heights, each with a frozen bead at its end; the moon in small sheens along their right edges
const seep = (img) => { for (let x = 4; x < 13; x++) { img.px(x, 0, DP[0]); if (x > 4 && x < 12) img.px(x, 1, x < 9 ? BAS[5] : DP[1]); }
  const run = (x0, y0, len, w0, sd) => { for (let j = 0; j < len; j++) { const y = y0 + j, w = Math.max(1, Math.round(w0 - (j / len) * (w0 - 1.4))), x = x0 + Math.round(Math.sin((y + sd * 5) * 0.21) * 1.2);
      for (let i = 0; i < w; i++) img.px(x + i, y, i === 0 ? DP[1] : (i === 1 && (y >> 2) % 3 === sd % 3) ? DP[0] : DP[2]); const sh = (y + sd * 4) % 11; img.px(x + w, y, sh < 2 ? IC[4] : sh < 4 ? IC[2] : DP[3]);
      if (j === len - 1) { hl(img, x - 1, y + 1, w + 2, DP[2]); img.px(x + w, y + 1, IC[3]); hl(img, x, y + 2, w, DP[1]); } } };
  for (let y = 2; y < 12; y++) { const w = 8 - (y > 8 ? 1 : 0), x0 = 4 + (y > 6 ? 1 : 0); for (let i = 0; i < w; i++) img.px(x0 + i, y, i === 0 ? DP[1] : i === 3 && y > 3 ? DP[1] : DP[2]); img.px(x0 + w, y, y === 4 || y === 5 ? IC[4] : y === 6 ? IC[2] : DP[3]); }
  run(4, 12, 15, 3, 1); run(8, 12, 29, 3, 2); run(11, 11, 9, 2, 3); };

export const ITEMS = [
  ex('ex_lichen_streaks', 'Wind-streaked lichen: thin grey-green streaks drawn out along the wind in an overlapping drift, lit along their tops (not rosettes)', 'wall', 44, 20, lichen, { ol: false }),
  ex('ex_frost_rime', 'Frost rime in a crack: a deep split with white-blue rime feathered out of both lips', 'wall', 32, 32, rime, { ol: false }),
  ex('ex_brazier_scorch', 'Scorch under a standing brazier: blackened setts, a rim of pale ash, dead embers and a charred stick end', 'floor', 40, 9, scorch, { ol: false }),
  ex('ex_paint_flaking', 'Velscour\'s blood-red paint flaking off a stone in islands, curled edges lit, two runs dripped down', 'wall', 30, 26, paint, { ol: false }),
  ex('ex_cart_ruts', 'Cart ruts worn into bedrock: two grooves with a lit far lip and grit in the trough, tyre-polished runs', 'floor', 48, 8, ruts, { ol: false }),
  ex('ex_drill_holes', 'A quarryman\'s drill-hole row on a split face: half-round plug-and-feather channels over the split line, one iron wedge still in its hole', 'wall', 42, 18, drill, { ol: false }),
  ex('ex_spike_rust', 'Rust bled from an iron spike driven into the stone: a square head and a stain running down, pooled on a ledge', 'wall', 12, 34, spikeRust, { ol: false }),
  ex('ex_flamehorn_mark', 'Velscour\'s mark cut in stone: the two flame horns incised in a ring', 'wall', 24, 24, mark, { ol: false }),
  ex('ex_bird_lime', 'Crows\' lime under a roost crevice: caked thick along the lip, smeared down in one uneven run with splashes thrown wide, a black feather caught at the lip', 'wall', 16, 22, lime, { ol: false }),
  ex('ex_water_stain', 'A water stain down the basalt, frozen: the seep out of a joint glazed to dark ice, parting into three runs that stop in frozen beads, the moon in small sheens', 'wall', 18, 46, seep, { ol: false }),
];
