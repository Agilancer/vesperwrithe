// Tanners' Steps extras, part B: trims (outlined). See the roster at the top of _extras_a.mjs.
import { D, lift, H, T, hl, vl, rc, box, kerb, rubble, timber, peg, nail, bolt, strap, tint, shift, crust, tide, ST, LS, LM, BN, WD, BK, EA, I, DP, MD, MP, PO, WO, WT, OL } from './_extras_kit.mjs';

// ---- 1. the end of a stone flight: two treads (rise 16), each a slab whose rounded nosing overhangs the riser below it (a dark shadow
// line under the overhang), the tread tops worn hollow and polished where feet go, risers of dressed blocks over a rubble cheek, madder
// trodden down the lower riser. Climbs to the left (the engine flips it).
const nosingEnd = (img) => {
  const F = 34;
  rubble(img, 1, F - 30, 16, 30, { seed: 13, b: 2, ch: 6, sw: 8, warm: 0.35 }); rubble(img, 17, F - 14, 16, 14, { seed: 17, b: 2, ch: 6, sw: 8, warm: 0.35 });
  const tread = (x, y, w, seed) => { kerb(img, x, y, w, 5, { b: 3, L: w, seed });
    for (let i = 0; i < w - 2; i++) { const u = (i + 0.5) / (w - 2); if (u > 0.25 && u < 0.8) { img.px(x + i, y, H(i >> 1, seed, 3) > 0.3 ? 0 : T(ST, 6)); img.px(x + i, y + 1, T(ST, 5)); img.px(x + i, y + 2, T(ST, H(i >> 2, seed, 4) > 0.5 ? 6 : 5)); } }
    vl(img, x + w - 1, y + 1, 3, ST[6]); img.px(x + w - 1, y + 4, ST[3]); };
  tread(1, F - 32, 19, 5); tread(1, F - 16, 34, 3);
  for (let j = 0; j < 11; j++) { img.px(18, F - 27 + j, ST[1]); img.px(17, F - 27 + j, ST[2]); }
  for (let j = 0; j < 10; j++) { img.px(33, F - 11 + j, ST[1]); img.px(32, F - 11 + j, ST[2]); }
  for (let j = 0; j < 9; j++) { tint(img, 24 + (j > 5 ? 1 : 0), F - 11 + j, MD, 1, 2); tint(img, 25 + (j > 5 ? 1 : 0), F - 11 + j, MP, 0, 2); }
  crust(img, 8, F - 3, 6, 2, 7);
};

// ---- 2. a doorway frame: black oak posts on stone pads, an oxblood-painted lintel (worn back to the oak at its arris and chipped),
// pegged through its tenons; the opening 42 wide and 72 high over the floor. No leaf (the game hangs the door).
const doorFrame = (img) => {
  const F = 83;
  for (const x of [1, 51]) { box(img, x, F - 3, 10, 4, LS, 3, { hi: 2 }); img.px(x, F - 3, 0); img.px(x + 9, F - 3, 0); img.px(x, F - 2, LS[4]); img.px(x + 9, F - 2, LS[5]); hl(img, x, F, 10, LS[1]); }
  for (const [x, s] of [[2, 1], [52, 2]]) { timber(img, x, 11, 8, F - 3 - 11, WD, 1, { vert: true, seed: s, checks: 2, wet: 6 }); for (const y of [14, 22]) peg(img, x + 3, y, WD, 1); }
  box(img, 1, 1, 60, 10, MD, 1, { hi: 1 }); hl(img, 1, 10, 60, WD[0]);
  for (let x = 1; x < 61; x++) { if (H(x >> 2, 1, 4) > 0.55) img.px(x, 1, WD[2]); if (H(x >> 1, 9, 4) > 0.86) { img.px(x, 4 + (x % 3), WD[1]); img.px(x + 1, 4 + (x % 3), WD[1]); } }
  for (const x of [4, 7, 54, 57]) peg(img, x, 5, WD, 1);
  for (let x = 2; x < 61; x += 1) if (H(x >> 2, 3, 2) > 0.7) img.px(x, 9, MD[0]);
};

// ---- 3. a pit kerb's end cap: a dressed block bullnosed at its end, an iron cramp leaded into its top across the joint, a tide stain
// across its face and lime crust at its foot
const kerbEnd = (img) => {
  kerb(img, 1, 2, 20, 13, { b: 3, L: 30, seed: 4, round: false });
  for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { const dx = i + 0.5, dy = 6 - j - 0.5; if (Math.hypot(dx, dy) > 6) img.px(15 + i, 2 + j, 0); else if (Math.hypot(dx, dy) > 5) img.px(15 + i, 2 + j, ST[6]); }
  vl(img, 5, 3, 12, ST[1]); vl(img, 6, 3, 12, ST[4]);
  rc(img, 3, 1, 6, 1, I[3]); img.px(3, 2, I[1]); img.px(8, 2, I[1]); hl(img, 4, 2, 4, LM[0]);
  for (let y = 11; y < 15; y++) for (let x = 1; x < 21; x++) if (y > 11 || H(x >> 1, 4, 6) > 0.4) shift(img, x, y, -1);
  crust(img, 11, 14, 6, 1.5, 9);
};

// ---- 4. a drying loft's gable: two black bargeboards to a turned finial (a pendant under the apex), the triangle closed with louvred
// boards so the air goes through the hides and the rain does not
const gable = (img) => {
  const ax = 44, ay = 6, base = 34, slope = (base - ay) / 40;
  for (let y = ay + 3; y < base; y++) { const hw = (y - ay) / slope; for (let x = Math.ceil(ax - hw) + 2; x < Math.floor(ax + hw) - 1; x++) { const k = (y - ay) % 4; img.px(x, y, k === 0 ? WD[3] : k === 1 ? WD[2] : k === 2 ? OL : DP[0]); } }
  for (let x = ax - 1; x <= ax; x++) for (let y = ay + 3; y < base; y++) if (img.a(x, y)) img.px(x, y, x === ax ? WD[2] : WD[1]);
  for (const s of [-1, 1]) for (let i = 0; i < 42; i++) { const x = ax + s * i, y0 = ay + Math.round(i * slope); for (let j = 0; j < 4; j++) { const t = j === 0 ? (s > 0 ? 3 : 2) : j === 3 ? 0 : 1; img.px(x, y0 + j - 1, WD[t]); }
    if (i % 13 === 7) img.px(x, y0, I[4]); }
  rc(img, ax - 1, ay - 5, 3, 6, WD[2]); img.px(ax + 1, ay - 5, WD[3]); img.px(ax, ay - 6, WD[3]); rc(img, ax - 2, ay - 2, 5, 1, WD[3]);
  rc(img, ax - 1, ay + 3, 3, 6, WD[1]); img.px(ax + 1, ay + 4, WD[2]); rc(img, ax - 2, ay + 6, 5, 1, WD[2]); img.px(ax, ay + 9, WD[1]);
};

// ---- 5. a lead gutter on iron brackets spiked into the wall, a hopper head at its end and a downpipe stub with a shoe; the wall under the
// joints is streaked dark where it has always leaked
const gutter = (img) => {
  box(img, 1, 3, 66, 6, I, 2, { hi: 2 }); hl(img, 1, 4, 66, I[5]); for (const x of [23, 49]) { vl(img, x, 4, 5, I[1]); img.px(x + 1, 4, I[4]); }
  for (const x of [8, 34, 60]) { vl(img, x - 1, 3, 7, I[1]); vl(img, x + 2, 3, 7, I[1]); hl(img, x - 1, 9, 4, I[1]); hl(img, x, 9, 2, I[2]); }
  for (let j = 0; j < 12; j++) { const w = 15 - Math.round(j * 0.35); for (let i = 0; i < w; i++) { const x = 66 + i - Math.round(j * 0.15) + (j > 9 ? 2 : 0); img.px(x, 1 + j, i === 0 ? I[1] : i === w - 1 ? I[3] : j === 0 ? I[5] : j === 1 ? I[4] : I[2]); } }
  hl(img, 67, 6, 12, I[4]); rc(img, 70, 4, 6, 1, I[1]); img.px(72, 8, I[4]); img.px(73, 8, I[4]);
  for (let j = 13; j < 25; j++) { vl(img, 69, j, 1, I[1]); rc(img, 70, j, 4, 1, I[2]); img.px(73, j, I[3]); img.px(74, j, I[1]); }
  hl(img, 68, 17, 8, I[3]); hl(img, 68, 18, 8, I[1]);
  for (let i = 0; i < 7; i++) { img.px(68 + i + (i > 4 ? 1 : 0), 25, I[2]); img.px(69 + i + 1, 26, i > 3 ? I[3] : I[1]); } img.px(77, 26, I[4]);
  for (let j = 0; j < 4; j++) img.px(78, 27 + j, j > 1 ? EA[1] : WT[3]);
};

export const ITEMS = [
  D('ex_nosing_end', 'The end of a stone flight: two treads (rise 16) under rounded nosings worn hollow where feet tread, dressed risers, madder trodden down the lower one', 'floor', 36, 35, nosingEnd, { ol: true }),
  D('ex_door_frame_oak', 'A doorway frame: black oak posts on stone pads, an oxblood-painted lintel worn back to the oak and pegged through its tenons; opening 42 wide, 72 high (no leaf)', 'floor', 62, 84, doorFrame, { ol: true }),
  D('ex_kerb_endcap', 'A pit kerb\'s end cap: a dressed block bullnosed at its end, an iron cramp leaded into its top across the joint, a tide stain, lime at its foot', 'floor', 22, 16, kerbEnd, { ol: true }),
  lift(D('ex_loft_gable_board', 'A drying loft\'s gable: two black bargeboards to a turned finial and pendant, louvred boards in the triangle (its foot 104 over the floor)', 'wall', 89, 37, gable, { ol: true }), 104),
  lift(D('ex_lead_gutter', 'A lead gutter on iron brackets spiked into the wall, a hopper head and a downpipe stub with its shoe; soldered joints (its foot 92 over the floor)', 'wall', 84, 32, gutter, { ol: true }), 92),
];
