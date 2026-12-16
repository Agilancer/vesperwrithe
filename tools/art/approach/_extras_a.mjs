// Castle Approach extras A: the ten decals (roster of all 21 extras in _large_a.mjs). The crag's weather and the road's wear: wind-combed lichen,
// rime in a frost crack, scorch, Velscour's red paint flaking, ruts worn into bedrock, a quarryman's drill holes, rust bled from a spike, the mark cut in
// stone, crows' lime under a roost crevice, a wet stain down the basalt. Clusters of 2 to 4 px, never single-pixel noise.
import { ex, blob, crack, Img, idx, hash, E, Z, ST, DP, I, WD, BK, CP, LF, GR, FB, BN, HM, BAS, CYC, IC, EA, H, cl, hl, vl, rc, over, flameHorns, incise, stone } from './_extras_kit.mjs';
const LI = Z.flesh, RU = Z.rust;

// wind-streaked lichen: thin grey-green streaks combed out to the left from a thicker head on the windward side; never the Woods' rosettes
const lichen = (img) => { const runs = [[30, 2, 18], [22, 6, 14], [34, 9, 22], [16, 12, 10], [28, 15, 16], [9, 4, 7], [37, 13, 9]];
  for (const [x, y, len] of runs) { for (let i = 0; i < len; i++) { const X = x - i, t = i / len; img.px(X, y, LI[t < 0.25 ? 3 : t < 0.7 ? 2 : 1]); if (i < 3) img.px(X, y + 1, LI[i === 0 ? 2 : 1]); if (i < 2) img.px(X + 1, y - 1, LI[3]); }
    if (len > 12) { const bx = x - Math.round(len * 0.55); img.px(bx, y - 1, LI[1]); img.px(bx - 1, y - 1, LI[1]); } } };

// frost rime in a crack: the split dark and deep, rime feathered out of both lips in white-blue clusters, thickest where the wind drives in from the right
const rime = (img) => { const pts = crack(img, 27, 1, 2.1, 30, 4, { lip: false }); for (const [x, y] of pts) { img.px(x + 1, y, DP[1]); }
  pts.forEach(([x, y], k) => { if (k % 3 !== 0) return; const n = 2 + (k % 2), side = k % 6 === 0 ? 1 : -1; for (let i = 0; i < n; i++) { img.px(x + side * (2 + i), y - i, IC[6 - (i > 0 ? 1 : 0)]); img.px(x + side * (2 + i), y - i + 1, IC[4]); } img.px(x + side, y, ST[7]); }); };

// scorch under a standing brazier: blackened setts in a ragged oval, a rim of pale ash, dead embers and a charred stick end
const scorch = (img) => { blob(img, 20, 4.5, 19, 3.6, 3, (x, y, d, u, v) => img.px(x, y, d > 0.82 ? FB[1] : d > 0.62 ? BK[1] : v < -0.3 ? BK[2] : DP[0]), 0.28);
  for (const [x, y] of [[9, 3], [26, 5], [17, 6], [31, 3]]) { img.px(x, y, EA[2]); img.px(x + 1, y, CP[0]); } for (const [x, y, w] of [[4, 5, 3], [33, 4, 3], [13, 1, 2]]) hl(img, x, y, w, FB[2]);
  hl(img, 20, 3, 7, BK[2]); hl(img, 20, 4, 7, BK[0]); img.px(26, 3, BK[3]); };

// Velscour's red paint flaking off a stone: a painted field breaking into islands, curled flake edges catching the light, two runs dripped down
const paint = (img) => { blob(img, 15, 10, 13, 9, 8, (x, y, d, u, v) => { const gap = hash(x >> 1, y >> 1, 12) > 0.7 && d > 0.25; if (gap) return; img.px(x, y, d > 0.85 ? CP[1] : v < -0.4 ? CP[3] : CP[2]); }, 0.35);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (img.a(x, y) && !img.a(x, y - 1) && img.a(x, y + 1)) img.px(x, y, CP[3]);
  for (const [x, y0, len] of [[9, 16, 8], [20, 17, 6]]) for (let j = 0; j < len; j++) { img.px(x, y0 + j, CP[j > len - 2 ? 1 : 2]); if (j < len - 2) img.px(x + 1, y0 + j, CP[1]); }
  for (const [x, y] of [[4, 6], [24, 4], [16, 14]]) { img.px(x, y, HM[2]); img.px(x + 1, y, HM[1]); } };

// cart ruts worn into bedrock: two grooves (a lit far lip, the dark trough, a grit floor), tyre-polished runs on the near lip
const ruts = (img) => { for (const [y0, sd] of [[0, 1], [4, 2]]) for (let x = 0; x < 60; x++) { const e = Math.min(x, 59 - x); if (e < 1) continue; const y = y0 + (H(x >> 4, sd, 3) > 0.7 ? 1 : 0);
    img.px(x, y, BAS[5]); img.px(x, y + 1, DP[0]); img.px(x, y + 2, e > 3 && H(x >> 1, sd, 5) > 0.75 ? BAS[3] : DP[1]); }
  for (const [x, y] of [[10, 3], [33, 3], [47, 7], [21, 7]]) hl(img, x, y, 4, ST[6]); for (const [x, y] of [[15, 2], [40, 6]]) { img.px(x, y, BAS[4]); img.px(x + 1, y, BAS[3]); } };

// a quarryman's drill-hole row on a split face: half-round channels left by plug-and-feather, the split line beneath, one iron wedge still in its hole
const drill = (img) => { for (let k = 0; k < 5; k++) { const x = 3 + k * 9; for (let y = 1; y < 13; y++) { img.px(x, y, BAS[5]); img.px(x + 1, y, DP[1]); img.px(x + 2, y, DP[0]); img.px(x + 3, y, BAS[2]); } img.px(x + 1, 0, DP[0]); img.px(x + 2, 0, DP[1]); }
  for (let x = 0; x < 44; x++) { const y = 13 + (H(x >> 3, 2, 7) > 0.6 ? 1 : 0); img.px(x, y, DP[0]); img.px(x, y + 1, BAS[5]); }
  const wx = 30; rc(img, wx, 3, 4, 9, I[2]); vl(img, wx + 3, 3, 9, I[4]); hl(img, wx - 1, 2, 6, I[4]); hl(img, wx - 1, 1, 6, I[3]); vl(img, wx + 1, 4, 7, I[1]);
  for (let j = 0; j < 5; j++) { img.px(wx + 1, 12 + j, RU[2]); img.px(wx + 2, 12 + j, RU[1]); } };

// rust bled from an iron spike: a square head driven in, a stain running down, widening and thinning in clusters, darker where it pooled on a ledge
const spikeRust = (img) => { rc(img, 4, 2, 5, 5, I[2]); hl(img, 4, 2, 5, I[4]); vl(img, 8, 3, 4, I[3]); hl(img, 4, 6, 5, I[1]); img.px(6, 4, I[1]);
  for (let j = 0; j < 26; j++) { const w = j < 4 ? 3 : j < 14 ? 4 - ((j >> 2) & 1) : j < 21 ? 2 : 1, x0 = 5 + (j > 10 ? 1 : 0) - (j > 18 ? 1 : 0); for (let i = 0; i < w; i++) img.px(x0 + i, 7 + j, RU[i === 0 ? 1 : j < 8 ? 3 : 2]); }
  hl(img, 3, 19, 5, RU[1]); hl(img, 2, 20, 4, RU[0]); };

// Velscour's mark cut in stone: the two flame horns in a ring, incised (the walls facing up and right lit, the others in shade)
const mark = (img) => { const m = flameHorns(new Img(22, 22), 11, 16, 11, () => {}); const ring = (x, y) => { const d = Math.hypot(x + 0.5 - 11, y + 0.5 - 11); return d > 9 && d < 10.6; };
  for (let y = 0; y < 22; y++) for (let x = 0; x < 22; x++) if (Math.hypot(x + 0.5 - 11, y + 0.5 - 11) < 10.6) img.px(x, y, BAS[3]);
  incise(img, (x, y) => ring(x, y) || !!m.get(x, y), BAS, 3); };

// crows' lime under a roost crevice: the dark crevice, chalky splashes and runs, a feather caught at the lip
const lime = (img) => { hl(img, 3, 1, 9, DP[0]); hl(img, 2, 2, 11, DP[1]); hl(img, 3, 3, 9, BAS[5]);
  for (const [x, y0, len, w] of [[4, 4, 14, 2], [8, 4, 22, 2], [11, 4, 9, 1], [6, 15, 6, 1]]) for (let j = 0; j < len; j++) { const ww = j > len - 4 ? 1 : w; for (let i = 0; i < ww; i++) img.px(x + i, y0 + j, j === 0 ? BN[3] : i === ww - 1 && ww > 1 ? FB[2] : BN[2]); }
  for (const [x, y] of [[3, 5], [10, 6], [7, 9]]) { img.px(x, y, BN[3]); img.px(x + 1, y, BN[2]); img.px(x, y + 1, FB[2]); }
  for (let i = 0; i < 5; i++) img.px(10 + i, 2 - (i > 2 ? 1 : 0), DP[i === 4 ? 2 : 1]); };

// a water stain down the basalt: the wet face darker, a sheen on its right edge where the moon catches the film, a fringe of black-green at the foot
const wet = (img) => { for (let y = 0; y < 52; y++) { const w = 4 + Math.round(Math.sin(y * 0.19) * 1.5 + (y / 52) * 6), x0 = 6 - Math.round(w / 2) + Math.round(Math.sin(y * 0.08) * 2); for (let i = 0; i < w; i++) img.px(x0 + i, y, i === 0 ? DP[2] : DP[1]);
    if (y % 9 < 3 && y > 4) img.px(x0 + w - 1, y, ST[5]); else img.px(x0 + w - 1, y, DP[3]); }
  for (let i = 0; i < 16; i++) { const x = 1 + i; if (H(i >> 1, 3, 5) > 0.3) { img.px(x, 50, LF[2]); img.px(x, 51, GR[1]); } if (H(i >> 1, 5, 5) > 0.6) img.px(x, 49, LF[3]); } };

export const ITEMS = [
  ex('ex_lichen_streaks', 'Wind-streaked lichen: thin grey-green streaks combed out to the left from thicker heads on the windward side', 'wall', 40, 18, lichen, { ol: false }),
  ex('ex_frost_rime', 'Frost rime in a crack: a deep split with white-blue rime feathered out of both lips', 'wall', 30, 30, rime, { ol: false }),
  ex('ex_brazier_scorch', 'Scorch under a standing brazier: blackened setts, a rim of pale ash, dead embers and a charred stick end', 'floor', 40, 9, scorch, { ol: false }),
  ex('ex_paint_flaking', 'Velscour\'s blood-red paint flaking off a stone in islands, curled edges lit, two runs dripped down', 'wall', 30, 26, paint),
  ex('ex_cart_ruts', 'Cart ruts worn into bedrock: two grooves with a lit far lip and grit in the trough, tyre-polished runs', 'floor', 60, 8, ruts, { ol: false }),
  ex('ex_drill_holes', 'A quarryman\'s drill-hole row on a split face: half-round plug-and-feather channels over the split line, one iron wedge still in its hole', 'wall', 44, 18, drill, { ol: false }),
  ex('ex_spike_rust', 'Rust bled from an iron spike driven into the stone: a square head and a stain running down, pooled on a ledge', 'wall', 12, 34, spikeRust),
  ex('ex_flamehorn_mark', 'Velscour\'s mark cut in stone: the two flame horns incised in a ring', 'wall', 22, 22, mark),
  ex('ex_bird_lime', 'Crows\' lime under a roost crevice: chalky splashes and runs, a black feather caught at the lip', 'wall', 16, 28, lime, { ol: false }),
  ex('ex_water_stain', 'A water stain down the basalt: the wet face darker, a moonlit sheen on its edge, black-green at the foot', 'wall', 18, 52, wet, { ol: false }),
];
