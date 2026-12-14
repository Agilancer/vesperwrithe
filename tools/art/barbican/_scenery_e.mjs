// Barbican scenery E (wall 41..60): the wall's own furniture: slits, torch and lantern brackets, a banner, grilles, windows, rings and hooks, racks and boards.
//  arrow_slit_lit 20x44 | arrow_slit_pair 38x44 | cross_slit 30x46 | wall_torch 20x44 | wall_lantern 30x38 | banner_hung 34x66 | murder_grille 30x22 | barred_window 38x46 | shuttered_window 34x44 | ring_chain 16x42
//  chain_hook 18x36 | arms_rack 66x38 | notice_board 36x46 | alarm_bell 28x44 | drain_spout 20x46 | torch_bracket 30x46 | bar_cradles 62x26 | tally_board 34x42 | guard_hatch 36x36 | rope_peg 26x38
import { mk, item, ash, box, cylV, cylH, bar, boards, planksH, rod, rust, soot, lantern, torchHead, coals, cloth, chainDown, H, idx, E, ST, DP, I, WD, BK, EA, WX, GO, CP, FL } from './_scenery_kit.mjs';
const BZ = E.bronze;

// a dressed stone surround: outer rect with ashlar, an inner opening dark; returns nothing
function surround(img, x, y, w, h, ix, iy, iw, ih, seed = 1, o = {}) { ash(img, x, y, w, h, { ch: o.ch ?? 8, b: o.b ?? 3, seed, bw: 8 });
  for (let i = 0; i < w; i++) { img.px(x + i, y, ST[5]); img.px(x + i, y + 1, ST[4]); } for (let j = 0; j < h; j++) img.px(x + w - 1, y + j, ST[2]);
  for (let j = 0; j < ih; j++) for (let i = 0; i < iw; i++) img.px(ix + i, iy + j, i === 0 ? DP[0] : j === 0 ? DP[0] : DP[1]); }

const slitLit = () => mk(20, 44, (img) => { surround(img, 0, 0, 20, 44, 7, 4, 6, 34, 1); for (let j = 6; j < 18; j++) { img.px(8, 4 + j + 12, GO[2]); img.px(9, 4 + j + 12, GO[3]); } for (let j = 20; j < 30; j++) img.px(10, j + 4, GO[2]); });
const slitPair = () => mk(38, 44, (img) => { surround(img, 0, 0, 38, 44, 6, 4, 6, 34, 2); for (let j = 0; j < 38; j++) for (let i = 0; i < 38; i++) { } for (let j = 4; j < 38; j++) for (let i = 25; i < 31; i++) img.px(i, j, i === 25 || j === 4 ? DP[0] : DP[1]); for (let j = 0; j < 4; j++) { img.px(19, 40 + 0, ST[1]); } for (let j = 10; j < 30; j++) { img.px(19, j, ST[2]); } });
const crossSlit = () => mk(30, 46, (img) => { surround(img, 0, 0, 30, 46, 13, 4, 4, 38, 3); for (let j = 0; j < 3; j++) for (let i = 0; i < 20; i++) img.px(5 + i, 20 + j, j === 0 ? DP[0] : DP[1]); for (let j = 4; j < 8; j++) { img.px(14, 4 + j, DP[1]); } for (let k = 0; k < 4; k++) { img.px(15, 32 + k, GO[2]); } });

const wallTorch = () => mk(20, 44, (img) => {
  soot(img, 7, 0, 0);
  box(img, 4, 24, 12, 14, I, 3, { hi: 1 }); for (const [x, y] of [[6, 26], [13, 26], [6, 34], [13, 34]]) img.px(x, y, I[5]); // wall plate
  rod(img, 9, 22, 9, 38, I, 3, 3); for (let x = 5; x < 16; x++) { img.px(x, 24, I[x > 10 ? 5 : 3]); } // ring holding the shaft
  cylV(img, 8, 12, 4, 14, WD, 3);
  for (let x = 6; x < 15; x++) { img.px(x, 14, I[x > 10 ? 4 : 2]); img.px(x, 15, I[1]); }
  torchHead(img, 10, 3, 11, 8); coals(img, 10, 5, 6, 2); return [[10, 3]]; });

const wallLantern = () => mk(30, 38, (img) => {
  box(img, 2, 4, 5, 30, I, 3, { hi: 1 }); for (const y of [7, 29]) img.px(4, y, I[5]); // wall strap
  rod(img, 6, 10, 20, 10, I, 3, 2); rod(img, 6, 24, 18, 11, I, 2, 2); // arm and brace
  for (let j = 0; j < 4; j++) img.px(21, 12 + j, I[3]);
  const f = lantern(img, 21, 15, 9, 16); return [f]; });

const bannerHung = () => mk(34, 66, (img) => {
  rod(img, 1, 2, 32, 2, WD, 3, 3); for (const x of [0, 31]) { img.px(x, 1, I[5]); img.px(x, 2, I[4]); img.px(x + 1, 2, I[4]); }
  for (const x of [3, 27]) for (let j = 0; j < 4; j++) img.px(x, 5 + j, BK[3]); // loops
  cloth(img, 5, 5, 24, 58, CP, 2, { per: 6, tail: 10 });
  // a portcullis device in dark iron-grey: a grid of bars over a short base, drawn straight
  for (let i = 0; i < 4; i++) for (let j = 12; j < 38; j++) img.px(10 + i * 5, j, CP[0]); for (let k = 0; k < 4; k++) for (let i = 10; i < 26; i++) img.px(i, 14 + k * 8, CP[0]);
  for (let i = 10; i < 26; i++) { img.px(i, 12, CP[1]); } });

const murderGrille = () => mk(30, 22, (img) => { surround(img, 0, 0, 30, 22, 4, 4, 22, 14, 4, { ch: 7 }); for (let x = 7; x < 26; x += 5) for (let j = 4; j < 18; j++) { img.px(x, j, I[3]); img.px(x + 1, j, I[4]); } for (let x = 4; x < 26; x++) { img.px(x, 10, I[4]); img.px(x, 11, I[2]); } });

const barredWindow = () => mk(38, 46, (img) => { surround(img, 0, 0, 38, 46, 8, 7, 22, 32, 5, { ch: 9 }); box(img, 4, 39, 30, 5, ST, 4, { hi: 1 }); for (let x = 12; x < 28; x += 5) for (let j = 7; j < 39; j++) { img.px(x, j, I[3]); img.px(x + 1, j, I[4]); } for (let x = 8; x < 30; x++) { img.px(x, 20, I[4]); img.px(x, 21, I[2]); } });

const shutteredWindow = () => mk(34, 44, (img) => { surround(img, 0, 0, 34, 44, 6, 6, 22, 32, 6, { ch: 9 }); boards(img, 7, 7, 20, 30, { bw: 5, b: 3, seed: 3 }); boards(img, 27, 7, 0, 30);
  for (const y of [11, 28]) { bar(img, 7, y, 20, 3, 3); for (const x of [9, 24]) img.px(x, y + 1, I[5]); } for (let j = 7; j < 36; j++) { img.px(16, j, DP[1]); img.px(17, j, DP[0]); } for (let j = 18; j < 27; j++) img.px(16, j, GO[2]); });

const ringChain = () => mk(16, 42, (img) => { box(img, 4, 2, 8, 8, I, 3, { hi: 1 }); img.px(6, 4, I[5]); img.px(9, 7, I[5]);
  for (let a = 0; a < 36; a++) { const t = a / 36 * Math.PI * 2; img.px(Math.round(8 + Math.cos(t) * 5), Math.round(15 + Math.sin(t) * 5), I[Math.cos(t) - Math.sin(t) > 0.5 ? 5 : 3]); }
  img.px(8, 9, I[3]); chainDown(img, 8, 21, 41); });

const chainHook = () => mk(18, 36, (img) => { box(img, 4, 1, 10, 7, I, 3, { hi: 1 }); img.px(6, 3, I[5]); img.px(11, 5, I[5]);
  for (let j = 8; j < 14; j++) { img.px(8, j, I[4]); img.px(9, j, I[2]); } chainDown(img, 8, 12, 26);
  for (let a = 0; a < 18; a++) { const t = Math.PI * (0.1 + 1.3 * a / 17); img.px(Math.round(9 + Math.cos(t) * 4), Math.round(29 + Math.sin(t) * 4), I[a > 6 && a < 12 ? 5 : 3]); } img.px(13, 31, I[5]); img.px(12, 24, 0); });

const armsRack = () => mk(66, 38, (img) => {
  boards(img, 0, 2, 66, 36, { bw: 11, b: 2, seed: 4 }); for (let x = 0; x < 66; x++) { img.px(x, 2, WD[4]); img.px(x, 37, WD[1]); }
  for (const [y, len, kind] of [[8, 60, 0], [18, 56, 1], [28, 62, 2]]) { cylH(img, 2, y, len, 3, WD, 4);
    for (const x of [10, 44]) { box(img, x, y - 3, 5, 9, I, 3, { hi: 1 }); img.px(x + 1, y + 1, DP[0]); }
    const hx = 2 + len; for (let k = 0; k < 9; k++) { const hh = kind === 1 ? (k < 5 ? 5 : 3) : 3 - (k > 5 ? 1 : 0); for (let j = 0; j < hh; j++) img.px(hx + k, y + 1 - Math.floor(hh / 2) + j, I[j === 0 ? 5 : 4 - (j > 1 ? 1 : 0)]); } }
  });

const noticeBoard = () => mk(36, 46, (img) => { box(img, 0, 0, 36, 46, WD, 3, { hi: 2 }); for (let j = 3; j < 43; j++) for (let i = 3; i < 33; i++) img.px(i, j, BK[j % 8 < 1 ? 1 : 2]);
  const sheet = (x, y, w, h, n) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, WX[i === w - 1 ? 0 : j === 0 ? 2 : 1]); for (let k = 0; k < n; k++) for (let i = 2; i < w - 3 - (k % 2) * 2; i++) img.px(x + i, y + 4 + k * 3, WX[0]); for (let i = 3; i < w - 3; i++) img.px(x + i, y + 2, BK[3]); img.px(x + (w >> 1), y, I[3]); img.px(x + (w >> 1), y - 0, I[5]); };
  sheet(5, 5, 14, 18, 4); sheet(21, 6, 11, 12, 2); sheet(8, 26, 16, 14, 3); sheet(26, 22, 7, 17, 4); });

const alarmBell = () => mk(28, 44, (img) => { box(img, 2, 2, 5, 22, I, 3, { hi: 1 }); rod(img, 6, 6, 18, 6, I, 3, 2); rod(img, 6, 16, 16, 7, I, 2, 2);
  for (let j = 0; j < 14; j++) { const hw = Math.round(2 + (j < 3 ? j : j < 9 ? 3 + (j - 3) * 0.5 : 6 + (j - 9) * 0.9)); for (let i = -hw; i <= hw; i++) { const u = (i + hw + 0.5) / (2 * hw + 1); img.px(18 + i, 8 + j, idx(BZ, 2 + cylTone2(u) + (j > 11 ? 1 : 0) - (j === 13 ? 2 : 0))); } }
  for (let i = -3; i <= 3; i++) img.px(18 + i, 21, I[i > 0 ? 4 : 2]); img.px(18, 22, I[3]); img.px(19, 22, I[3]); // clapper
  for (let j = 0; j < 20; j++) { img.px(24, 24 + j, BK[4 - (j % 4 > 1 ? 1 : 0)]); } box(img, 22, 40, 5, 4, WD, 3); });
const cylTone2 = (u) => (u < 0.1 ? -2 : u < 0.26 ? -1 : u < 0.56 ? 0 : u < 0.8 ? 1 : u < 0.92 ? 2 : 0);

const drainSpout = () => mk(20, 46, (img) => { box(img, 2, 2, 16, 14, ST, 3, { hi: 2 }); box(img, 5, 16, 10, 10, ST, 3, { hi: 2 }); for (let j = 6; j < 14; j++) for (let i = 7; i < 13; i++) img.px(i, j, j < 8 || i < 8 ? DP[0] : DP[1]);
  for (let j = 14; j < 24; j++) { img.px(8, j, DP[2]); img.px(9, j, DP[1]); } for (let j = 26; j < 46; j++) { const w = j < 38 ? 4 : 3; for (let i = 0; i < w; i++) img.px(8 + i - 1, j, ST[1 + (j > 40 ? 0 : 1)]); } for (let i = 5; i < 14; i++) img.px(i, 25, ST[1]); });

const torchBracket = () => mk(30, 46, (img) => { box(img, 2, 12, 26, 6, I, 3, { hi: 1 }); for (const x of [5, 24]) img.px(x, 14, I[5]);
  for (const x of [7, 15, 23]) { cylV(img, x - 1, 20, 3, 26, WD, 3); torchHead(img, x, 4, 10, 7); for (let i = -3; i <= 3; i++) img.px(x + i, 20, I[i > 0 ? 4 : 2]); for (let j = 18; j < 22; j++) { } }
  for (const x of [7, 15, 23]) { for (let i = -2; i <= 2; i++) { img.px(x + i, 13, I[i > 0 ? 5 : 3]); } } box(img, 2, 36, 26, 4, I, 3, { hi: 1 }); });

const barCradles = () => mk(62, 26, (img) => { for (const x of [2, 46]) { box(img, x, 0, 14, 26, I, 3, { hi: 1 }); for (let j = 6; j < 20; j++) for (let i = 4; i < 10; i++) img.px(x + i, j, i === 4 ? DP[0] : DP[1]); img.px(x + 2, 2, I[5]); img.px(x + 11, 23, I[5]); }
  box(img, 6, 8, 52, 10, WD, 3, { hi: 2 }); for (let x = 10; x < 54; x += 11) { img.px(x, 11, WD[1]); img.px(x + 1, 11, WD[1]); } for (let x = 7; x < 57; x++) img.px(x, 12, WD[4] ); bar(img, 18, 7, 3, 12, 3); bar(img, 41, 7, 3, 12, 3); });

const tallyBoard = () => mk(34, 42, (img) => { box(img, 0, 0, 34, 42, WD, 3, { hi: 2 }); for (let j = 3; j < 39; j++) for (let i = 3; i < 31; i++) img.px(i, j, j === 3 ? ST[0] : ST[1] + 0 ? DP[2] : DP[2]);
  for (let r = 0; r < 4; r++) for (let g = 0; g < 3; g++) { const x = 5 + g * 9, y = 7 + r * 8; for (let k = 0; k < 4; k++) for (let j = 0; j < 5; j++) img.px(x + k * 2, y + j, WX[1]); if ((r + g) % 3 !== 0) for (let i = 0; i < 7; i++) img.px(x + i, y + 4 - (i >> 1), WX[0]); } for (let x = 4; x < 30; x++) img.px(x, 37, WX[0]); });

const guardHatch = () => mk(36, 36, (img) => { surround(img, 0, 0, 36, 36, 5, 5, 26, 20, 7, { ch: 8 }); box(img, 3, 25, 30, 5, ST, 4, { hi: 1 });
  for (let j = 0; j < 4; j++) for (let i = 0; i < 28; i++) img.px(4 + i, 5 + j, WD[j === 0 ? 4 : 3]); for (let j = 8; j < 25; j++) for (let i = 5; i < 31; i++) img.px(i, j, j < 10 ? DP[0] : DP[2]);
  box(img, 3, 3, 30, 4, WD, 4, { hi: 2 }); for (const x of [6, 28]) { bar(img, x, 2, 3, 6, 3); } rod(img, 30, 7, 28, 24, WD, 2, 2); img.px(3, 32, 0); });

const ropePeg = () => mk(26, 38, (img) => { box(img, 3, 0, 20, 5, WD, 3, { hi: 2 }); cylH(img, 10, 2, 9, 3, WD, 5);
  for (let k = 0; k < 3; k++) { const x0 = 5 + k * 3; for (let j = 5; j < 33 - k * 3; j++) for (let i = 0; i < 3; i++) img.px(x0 + i + Math.round(Math.sin(j / 5 + k) * 1.2), j, idx(BK, 3 + (i === 2 ? 1 : i === 0 ? -1 : 0) - (j % 5 === 4 ? 1 : 0))); }
  for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) { if (Math.hypot(i - 3.5, j - 0) < 4.4 && j > 0) img.px(6 + i, 28 + j, idx(BK, 3 - (j > 4 ? 1 : 0))); } });

export const ITEMS = [
  item('arrow_slit_lit', 'Arrow slit in a dressed stone surround, a thin warm sliver of guardroom light low inside it', 'wall', slitLit),
  item('arrow_slit_pair', 'Two arrow slits side by side in one stone surround with a mullion pier between', 'wall', slitPair),
  item('cross_slit', 'Cross-shaped arrow slit (tall slot with a wide arm) in a stone surround', 'wall', crossSlit),
  item('wall_torch', 'Wall torch in an iron ring on a bolted plate: a pitch-wrapped, iron-banded head on a shaft', 'wall', wallTorch),
  item('wall_lantern', 'Horn lantern hung from an iron wall arm with a brace', 'wall', wallLantern),
  item('banner_hung', 'Red banner hung from a pole by two loops with a straight dark portcullis grid on it, swallow tail', 'wall', bannerHung),
  item('murder_grille', 'Iron-barred murder-hole grille: a low barred slot in a stone surround, the dark of the passage beyond', 'wall', murderGrille),
  item('barred_window', 'Guard-room window: dark glass behind two cross bars in a stone surround with a sill', 'wall', barredWindow),
  item('shuttered_window', 'Guard-room window shuttered with strapped oak boards, a thin warm light along the closing gap', 'wall', shutteredWindow),
  item('ring_chain', 'Iron tether ring on a bolted plate with a short chain hanging from it', 'wall', ringChain),
  item('chain_hook', 'Chain falling from a bolted eye-plate to a swivel hook', 'wall', chainHook),
  item('arms_rack', 'Plain oak wall rack: three horizontal polearms (pike, bill, spear) on iron peg brackets, heads to the right', 'wall', armsRack),
  item('notice_board', 'Oak notice board of the watch with four pinned paper orders, ruled lines of text', 'wall', noticeBoard),
  item('alarm_bell', 'Alarm bell: a bronze bell hung from an iron wall arm with a rope pull ending in a wooden toggle', 'wall', alarmBell),
  item('drain_spout', 'Plain stone water spout on a block with its channel and a damp streak running down below', 'wall', drainSpout),
  item('torch_bracket', 'Iron wall bracket holding three spare unlit pitch torches upright in loops', 'wall', torchBracket),
  item('bar_cradles', 'Pair of iron cradles bolted either side of a passage with the oak drop-bar lying in them', 'wall', barCradles),
  item('tally_board', 'Slate-dark tally board in an oak frame with chalk five-bar tallies', 'wall', tallyBoard),
  item('guard_hatch', 'Guard hatch: a small shuttered window in a stone surround, its plank flap propped open on a stick over a stone sill', 'wall', guardHatch),
  item('rope_peg', 'Oak peg on a wall board with a hank of tarred rope hung from it in loops and a coil at its foot', 'wall', ropePeg),
];
