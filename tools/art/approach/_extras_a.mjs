// Castle Approach extras A: the ten decals (roster of all 21 extras in _large_a.mjs). The crag's weather and the road's wear: wind-combed lichen,
// rime in a frost crack, scorch, Velscour's red paint flaking, ruts worn into bedrock, a quarryman's drill holes, rust bled from a spike, the mark cut in
// stone, crows' lime under a roost crevice, a wet stain down the basalt. Clusters of 2 to 4 px, never single-pixel noise.
import { ex, blob, crack, Img, idx, hash, E, Z, ST, DP, I, WD, BK, CP, LF, GR, FB, BN, HM, BAS, CYC, IC, EA, H, cl, hl, vl, rc, over, flameHorns, incise, stone } from './_extras_kit.mjs';
const LI = Z.flesh, RU = Z.rust;

// lichen crust: the crag's grey-green map lichen in patches drawn out sideways by the wind, each with a pale growing rim and an older dark
// ring inside, small satellites strung out downwind to the left (never the Woods' leafy rosettes)
const lichen = (img) => { const P0 = [[30, 8, 7.5, 4.2], [20, 11, 4.8, 3.0], [34, 13.5, 3.6, 2.4], [12, 8, 3.0, 2.0], [6, 11, 2.0, 1.5], [24, 4.5, 2.6, 1.8], [15, 14, 2.0, 1.5]];
  P0.forEach(([cx, cy, rx, ry], k) => blob(img, cx, cy, rx, ry, k + 3, (x, y, d, u, v) => { if (d > 0.72) return img.px(x, y, u - v > 0.2 ? LI[3] : LI[2]); if (rx > 3 && d > 0.42 && d < 0.6) return img.px(x, y, LI[1]); img.px(x, y, H(x >> 1, y >> 1, k) > 0.78 ? LI[1] : LI[2]); }, 0.28)); };

// frost rime in a crack: the split dark with its lower lip lit; white rime grown out of the windward (right) lip in feathers pointing into
// the wind, a few crusts caught on the lee lip
const rime = (img) => { const pts = crack(img, 24, 1, 2.05, 34, 4, { wob: 0.6 }); const on = new Set(pts.map(([x, y]) => x + ',' + y));
  pts.forEach(([x, y], k) => { if (k % 3 !== 2 && !on.has(x + 1 + ',' + y)) img.px(x + 1, y, IC[k % 2 ? 4 : 5]); if (k % 3 === 1) { const L = 2 + Math.floor(H(k, 3, 5) * 3); for (let i = 1; i <= L; i++) img.px(x + 1 + i, y - (i >> 1), IC[i === L ? 6 : 5]); }
    if (k % 7 === 4) { img.px(x - 1, y + 1, IC[6]); img.px(x - 2, y + 1, IC[5]); } }); };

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
// rain standing in one with the moon in it
const ruts = (img) => { for (const [y0, sd, a, b] of [[0, 1, 1, 58], [4, 2, 3, 59]]) for (let x = a; x < b; x++) { const e = Math.min(x - a, b - 1 - x), y = y0 + (H((x + sd * 7) >> 4, sd, 3) > 0.7 ? 1 : 0), grit = H(x >> 1, sd, 5) > 0.72;
    if (e < 2) { img.px(x, y + 1, DP[1]); continue; } img.px(x, y, e < 5 ? DP[3] : BAS[4]); img.px(x, y + 1, DP[0]); img.px(x, y + 2, grit ? BAS[3] : DP[1]); }
  for (let x = 36; x < 44; x++) { img.px(x, 6, x === 36 || x === 43 ? DP[0] : IC[1]); } hl(img, 39, 6, 2, ST[5]); img.px(41, 6, IC[3]); };

// a quarryman's drill-hole row on a split face: under the block's lit top arris, half-round channels left by plug-and-feather (the inner wall
// facing the moon lit, the far one dark, the round of the drill tip at each foot), one iron plug still driven between its feathers, its head
// mushroomed by the hammer, rust run down under it
const drill = (img) => { for (let x = 1; x < 41; x++) { const e = x < 3 || x > 38; img.px(x, 0, DP[0]); img.px(x, 1, e ? BAS[5] : BAS[6]); if (!e) img.px(x, 2, BAS[4]); }
  const xs = [3, 11, 19, 28, 35], lens = [11, 11, 12, 10, 11];
  xs.forEach((x, k) => { const L = lens[k], y0 = 2; for (let j = 0; j < L; j++) { const end = j === L - 1; img.px(x, y0 + j, end ? DP[0] : j === 0 ? BAS[6] : BAS[5]); img.px(x + 1, y0 + j, end ? DP[1] : BAS[4]); img.px(x + 2, y0 + j, end ? DP[0] : BAS[2]); if (!end) img.px(x + 3, y0 + j, DP[0]); }
    img.px(x + 1, y0 + L, BAS[5]); img.px(x + 2, y0 + L, BAS[5]); });
  const wx = 28; rc(img, wx - 1, 0, 6, 2, I[2]); hl(img, wx - 1, 0, 6, I[4]); img.px(wx + 4, 1, I[3]); hl(img, wx - 1, 2, 6, DP[0]);
  vl(img, wx, 3, 4, I[1]); vl(img, wx + 3, 3, 4, I[3]); rc(img, wx + 1, 3, 2, 3, I[2]); vl(img, wx + 2, 3, 3, I[3]); img.px(wx + 1, 6, I[1]);
  for (let j = 0; j < 9; j++) { img.px(wx + 1, 7 + j, j < 4 ? RU[1] : RU[0]); if (j < 3) img.px(wx + 2, 7 + j, RU[0]); } };

// rust bled from an iron spike: a square head driven in, fresh rust round it, the stain run down the stone in a broad fan that thins and breaks
// as it goes, darker streaks where the water ran most
const spikeRust = (img) => { const prof = [4, 5, 5, 6, 6, 6, 5, 6, 5, 5, 4, 5, 4, 4, 3, 4, 3, 3, 2, 3, 2, 2, 2, 1, 1];
  prof.forEach((w, j) => { const y = 7 + j, x0 = 6 - (w >> 1) + (j > 12 ? 1 : 0); for (let i = 0; i < w; i++) { if (j > 8 && (i === 0 || i === w - 1) && H(x0 + i, y >> 1, 9) > 0.6) continue; const core = x0 + i === 6 + (j > 12 ? 1 : 0); img.px(x0 + i, y, core ? (j < 10 ? RU[2] : RU[1]) : i === 1 && j < 16 ? RU[1] : RU[0]); } });
  for (let j = 0; j < 5; j++) img.px(3, 14 + j, RU[0]); for (let j = 0; j < 4; j++) img.px(9, 12 + j, RU[0]);
  rc(img, 3, 1, 6, 6, DP[0]); rc(img, 4, 2, 4, 4, I[2]); hl(img, 4, 2, 4, I[4]); vl(img, 7, 3, 3, I[3]); hl(img, 4, 5, 3, I[1]); img.px(5, 3, I[1]); img.px(2, 5, RU[1]); img.px(2, 6, RU[0]); img.px(9, 4, RU[1]); img.px(9, 5, RU[1]); };

// Velscour's mark cut in stone: the two flame horns incised in a ring (the cut's top and right walls in shadow, its bottom and left lit)
const mark = (img) => { const dev = flameHorns(new Img(24, 24), 12, 17, 12, () => {}), m = (x, y) => { const d = Math.hypot(x + 0.5 - 12, y + 0.5 - 12); return (d > 9.6 && d < 11.4) || !!dev.get(x, y); };
  for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) if (m(x, y)) { const top = !m(x, y - 1), rt = !m(x + 1, y), bot = !m(x, y + 1), lf = !m(x - 1, y); img.px(x, y, top || rt ? DP[0] : bot || lf ? BAS[5] : DP[2]); } };

// crows' lime under a roost crevice: the crevice dark over a lit lip crusted white, the splash broad under it and running down in uneven
// streaks that end in drops, a black feather caught in the crevice
const lime = (img) => { hl(img, 3, 2, 10, DP[0]); hl(img, 4, 1, 8, DP[1]); hl(img, 3, 3, 10, BAS[5]);
  blob(img, 7.5, 6, 4.5, 2.4, 6, (x, y, d, u, v) => img.px(x, y, d > 0.75 ? (u > 0.2 ? BN[2] : FB[2]) : u + -v > 0.3 ? BN[2] : BN[1]), 0.3);
  for (const [x, y0, len, w] of [[6, 8, 12, 2], [10, 8, 7, 1], [4, 8, 4, 1]]) for (let j = 0; j < len; j++) { const ww = j > len * 0.6 ? 1 : w; for (let i = 0; i < ww; i++) img.px(x + i, y0 + j, i === ww - 1 && ww > 1 ? BN[2] : BN[1]); if (j === len - 1) { img.px(x, y0 + j + 1, BN[1]); img.px(x, y0 + j + 2, FB[2]); } }
  for (const [x, y] of [[12, 13], [3, 15]]) { img.px(x, y, BN[1]); img.px(x + 1, y, BN[2]); img.px(x, y + 1, FB[2]); }
  for (let i = 0; i < 5; i++) { img.px(12 + i, 1 + (i >> 1), i === 0 ? DP[3] : DP[1]); if (i > 0 && i < 4) img.px(12 + i, (i >> 1), DP[3]); } };

// a seep frozen down the basalt: water out of a joint glazed to a sheet of dark ice that widens as it goes (the moon along its right edge and
// on its bulges), a beard of icicles under the joint's lip, a frozen boss where it gathers at the foot
const seep = (img) => { hl(img, 2, 0, 14, DP[0]); hl(img, 2, 1, 14, BAS[5]);
  for (let y = 2; y < 40; y++) { const t = (y - 2) / 38, w = Math.round(3 + t * 5 + Math.sin(y * 0.35) * 0.8), x0 = Math.round(8.5 - w / 2 + Math.sin(y * 0.12) * 1.2);
    for (let i = 0; i < w; i++) { if (i > 0 && i < w - 1 && (x0 + i) % 3 === 0 && H(x0 + i, y >> 2, 3) > 0.45) { img.px(x0 + i, y, DP[2]); continue; } img.px(x0 + i, y, i === 0 ? IC[0] : (x0 + i) % 3 === 1 ? IC[2] : IC[1]); }
    img.px(x0 + w, y, (y % 9 < 2 && y > 4) ? IC[5] : IC[3]); }
  for (const [x, len] of [[4, 4], [6, 7], [11, 5], [13, 3]]) for (let j = 0; j < len; j++) { const w = j < len - 2 ? 2 : 1; for (let i = 0; i < w; i++) img.px(x + i, 2 + j, i === w - 1 ? IC[4] : IC[2]); }
  for (let y = 39; y < 43; y++) { const w = y === 39 ? 9 : y < 42 ? 11 : 9, x0 = Math.round(9 - w / 2); for (let i = 0; i < w; i++) img.px(x0 + i, y, y === 39 ? IC[3] : i === w - 1 ? IC[3] : y === 42 ? IC[0] : IC[1]); }
  img.px(8, 39, IC[5]); img.px(9, 39, IC[5]); };

export const ITEMS = [
  ex('ex_lichen_crust', 'Lichen crust: grey-green map lichen in wind-drawn patches with pale rims and dark inner rings, satellites strung out downwind', 'wall', 42, 20, lichen, { ol: false }),
  ex('ex_frost_rime', 'Frost rime in a crack: a deep split with white-blue rime feathered out of both lips', 'wall', 32, 32, rime, { ol: false }),
  ex('ex_brazier_scorch', 'Scorch under a standing brazier: blackened setts, a rim of pale ash, dead embers and a charred stick end', 'floor', 40, 9, scorch, { ol: false }),
  ex('ex_paint_flaking', 'Velscour\'s blood-red paint flaking off a stone in islands, curled edges lit, two runs dripped down', 'wall', 30, 26, paint, { ol: false }),
  ex('ex_cart_ruts', 'Cart ruts worn into bedrock: two grooves with a lit far lip and grit in the trough, tyre-polished runs', 'floor', 60, 8, ruts, { ol: false }),
  ex('ex_drill_holes', 'A quarryman\'s drill-hole row on a split face: half-round plug-and-feather channels over the split line, one iron wedge still in its hole', 'wall', 42, 18, drill, { ol: false }),
  ex('ex_spike_rust', 'Rust bled from an iron spike driven into the stone: a square head and a stain running down, pooled on a ledge', 'wall', 12, 34, spikeRust, { ol: false }),
  ex('ex_flamehorn_mark', 'Velscour\'s mark cut in stone: the two flame horns incised in a ring', 'wall', 24, 24, mark, { ol: false }),
  ex('ex_bird_lime', 'Crows\' lime under a roost crevice: chalky splashes and runs, a black feather caught at the lip', 'wall', 16, 28, lime, { ol: false }),
  ex('ex_ice_seep', 'A seep frozen down the basalt: a sheet of dark ice out of a joint, a beard of icicles under its lip, a frozen boss at the foot', 'wall', 18, 44, seep, { ol: false }),
];
