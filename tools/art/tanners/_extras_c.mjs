// Tanners' Steps extras, part C: columns (floor, up to 126 tall, outlined). See the roster at the top of _extras_a.mjs.
import { D, H, T, hl, vl, rc, box, kerb, rubble, timber, peg, nail, bolt, strap, rope, ring, bleed, crust, tide, tint, ST, LS, LM, BN, WD, BK, EA, I, DP, MD, MP, PO, WO, GB, BT, GD, HL, OL } from './_extras_kit.mjs';
import { weep } from './_large_a.mjs';

// ---- 1. a terrace pier: mixed rubble under a dressed cap with a rounded nosing, a plinth of big blocks, two weep-holes bleeding madder and
// woad down its face, a tide line and lime at its foot
const pier = (img) => {
  const F = 119;
  rubble(img, 3, 8, 24, F - 8 - 9, { seed: 11, b: 2, ch: 7, sw: 10 });
  kerb(img, 1, 2, 28, 7, { b: 3, L: 28, seed: 3 }); kerb(img, 2, F - 9, 26, 10, { b: 2, L: 13, seed: 4 });
  weep(img, 9, 34); weep(img, 17, 70);
  bleed(img, 11, 38, 30, MP, { seed: 2, d: 0, max: 3, fan: 3, strands: [[0, 1, 2], [-2, 0.6, 1], [2, 0.8, 1]] });
  bleed(img, 19, 74, 24, PO, { seed: 5, d: 1, max: 3, fan: 2.5, strands: [[0, 1, 2], [2, 0.6, 1]] });
  for (let y = 36; y < 80; y++) for (let x = 3; x < 27; x++) if (img.get(x, y) === MP[0]) img.px(x, y, MP[1]);
  tide(img, 3, F - 18, 24, BN, 2); crust(img, 15, F - 11, 9, 2, 4);
};

// ---- 2. a drying-loft post: squared black oak on a stone pad, a jowled head carrying the end of the loft plate, an iron dog across the joint, empty brace mortises
// with their peg holes, a row of peg holes up its face for the hide poles, two pegs still in, a thong coil hung on one
const loftPost = (img) => {
  const F = 125, x = 5, w = 12;
  rubble(img, 1, F - 5, 20, 6, { seed: 21, ch: 6, sw: 10, b: 3, warm: 0.6 }); for (const [px, py] of [[1, F - 5], [2, F - 5], [1, F - 4], [20, F - 5], [19, F - 5]]) img.px(px, py, 0);
  timber(img, x, 18, w, F - 4 - 18, WD, 1, { vert: true, seed: 6, checks: 3, wet: 8 });
  for (let j = 0; j < 8; j++) { const ww = w + Math.round((8 - j) * 0.5); for (let i = 0; i < ww; i++) img.px(x - Math.round((8 - j) * 0.25) + i, 10 + j, WD[i === ww - 1 ? 2 : i === 0 ? 0 : 1]); }
  box(img, 2, 2, 18, 9, WD, 1, { hi: 1 }); hl(img, 4, 6, 10, WD[0]); hl(img, 5, 7, 8, WD[2]); vl(img, 16, 6, 9, I[2]); vl(img, 17, 6, 9, I[3]); img.px(16, 7, I[4]); img.px(16, 13, I[4]);
  for (const y of [26, 34]) { peg(img, x + 2, y, WD, 0); }
  rc(img, x + 4, 22, 3, 12, OL); vl(img, x + 6, 22, 12, WD[0]); hl(img, x + 4, 34, 3, WD[3]);
  for (let k = 0; k < 6; k++) { const y = 46 + k * 11; rc(img, x + 5, y, 2, 2, OL); img.px(x + 5, y + 2, WD[3]); }
  for (const k of [1, 3]) { const y = 46 + k * 11; hl(img, x + 7, y, 6, WD[3]); hl(img, x + 7, y + 1, 6, WD[1]); img.px(x + 12, y, WD[2]); }
  for (let a = 0; a < 28; a++) { const t = a / 28 * Math.PI * 2, X = Math.round(x + 13 + Math.cos(t) * 2.5), Y = Math.round(46 + 33 + 5 + Math.sin(t) * 4.5); img.px(X, Y, Math.cos(t) > 0.2 ? GB[3] : GB[1]); }
  vl(img, x + 12, 80, 2, GB[2]);
};

// ---- 3. a stepped buttress: three stages, each set back at a sloped weathering stone (its slope catching the moon, a drip under it),
// long-and-short dressed quoins up both edges, mixed rubble between
const buttress = (img) => {
  const F = 119, st = [[1, 34, F - 40, F], [4, 28, F - 80, F - 40], [7, 22, 6, F - 80]];
  for (const [x, w, y0, y1] of st) { rubble(img, x, y0, w, y1 - y0, { seed: x * 3, b: 2, ch: 7, sw: 9 });
    for (let y = y0, k = 0; y < y1; y += 8, k++) { const qw = k % 2 ? 4 : 7, qh = Math.min(8, y1 - y); box(img, x, y, qw, qh, ST, 3, { hi: 1, rt: 0 }); box(img, x + w - qw, y, qw, qh, ST, 3, { hi: 1, rt: 1 }); hl(img, x, y + qh - 1, w, EA[1]); } }
  for (const [x, w, y] of [[1, 34, F - 40], [4, 28, F - 80]]) { for (let j = 0; j < 5; j++) { const inset = Math.round((4 - j) * 0.75) + 3; for (let i = inset; i < w - inset; i++) img.px(x + i, y - 5 + j, ST[j === 0 ? 6 : j < 3 ? 5 : 4]); } hl(img, x, y, w, ST[1]); hl(img, x + 1, y + 1, w - 2, EA[1]); }
  kerb(img, 6, 2, 24, 5, { b: 3, L: 24, seed: 8 }); for (let i = 0; i < 6; i++) { img.px(6 + i, 1, 0); }
  tide(img, 2, F - 12, 32, BN, 5); crust(img, 20, F - 4, 10, 2, 6);
};

// ---- 4. a cast-iron handrail standard: a foot bolted to a stone, a fluted shaft with a collar socket at 36 holding the stub of the rail
// both ways, a ball, then a small Watch lamp on top (horn panes, a hood with a ring); its flame is about 94 over the floor
const railStandard = (img) => {
  const F = 103, cx = 11;
  kerb(img, 3, F - 5, 16, 6, { b: 3, L: 16, seed: 9 });
  for (let j = 0; j < 4; j++) { const w = 10 - j * 2; for (let i = 0; i < w; i++) img.px(cx - (w >> 1) + i, F - 5 - j, I[i === w - 1 ? 3 : i === 0 ? 1 : j === 3 ? 4 : 2]); } bolt(img, cx - 5, F - 6); bolt(img, cx + 3, F - 6);
  for (let y = 20; y < F - 8; y++) { img.px(cx - 2, y, I[1]); img.px(cx - 1, y, I[2]); img.px(cx, y, I[4]); img.px(cx + 1, y, I[2]); img.px(cx + 2, y, I[3]); }
  for (const y of [F - 36, F - 60]) { rc(img, cx - 3, y - 2, 7, 4, I[2]); hl(img, cx - 3, y - 2, 7, I[4]); vl(img, cx + 3, y - 1, 3, I[3]); }
  for (const s of [-1, 1]) for (let i = 4; i < 10; i++) { img.px(cx + s * i, F - 37, I[4]); img.px(cx + s * i, F - 36, I[2]); img.px(cx + s * i, F - 35, I[1]); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const d = Math.hypot(i - 1.5, j - 1.5); if (d < 2.1) img.px(cx - 2 + i, 16 + j, I[d < 1 && i > 1 ? 4 : 2]); }
  const lt = 3; rc(img, cx - 4, lt + 3, 9, 9, I[1]);
  for (let j = 0; j < 7; j++) for (let i = 0; i < 3; i++) { img.px(cx - 3 + i, lt + 4 + j, j < 2 ? GD[1] : GD[2]); img.px(cx + 1 + i, lt + 4 + j, i === 2 ? GD[1] : GD[2]); } vl(img, cx, lt + 4, 7, I[2]);
  for (let i = 0; i < 11; i++) img.px(cx - 5 + i, lt + 2, I[i > 7 ? 4 : 3]); for (let i = 0; i < 7; i++) img.px(cx - 3 + i, lt + 1, I[3]); for (let i = 0; i < 3; i++) img.px(cx - 1 + i, lt, I[4]);
  ring(img, cx, lt - 2, 1.5, I, 3); hl(img, cx - 4, lt + 12, 9, I[3]); rc(img, cx - 2, lt + 13, 5, 1, I[1]); vl(img, cx, 17, 3, I[2]);
  return [[cx, lt + 8]];
};

export const ITEMS = [
  D('ex_terrace_pier', 'A terrace pier of mixed rubble under a dressed cap, big blocks for its plinth, two lime-lipped weep-holes bleeding madder and woad, a tide line and lime at its foot', 'floor', 30, 120, pier, { ol: true }),
  D('ex_loft_post', 'A drying-loft post: black oak on a stone pad, a jowled head under the end of the loft plate (an iron dog across the joint), empty brace mortises, peg holes for the hide poles (two pegs in, a thong coil on one)', 'floor', 22, 126, loftPost, { ol: true }),
  D('ex_buttress_col', 'A stepped buttress: three stages set back at sloped weathering stones, long-and-short dressed quoins, mixed rubble, a tide line and lime at its foot', 'floor', 36, 120, buttress, { ol: true }),
  D('ex_rail_standard', 'A cast-iron handrail standard bolted to a stone, its collar at 36 holding the rail stub both ways, a small Watch lamp on top (flame about 94 over the floor)', 'floor', 22, 104, railStandard, { ol: true }),
];
