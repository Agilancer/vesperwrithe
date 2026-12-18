// The Menagerie extras, part D: lights, 2 (roster in _extras_a.mjs). Each returns its flame point for the engine's light patch; nothing round
// them is lit in the picture (no baked glow). A keeper's horn lantern on a forged bracket (flame 80 over the floor) and a ring cresset of
// pitch-soaked rag on a pole (flame 112), both hung or set where a keeper would light them.
import { ex, grit, rustRun, ring, rivet, rope, lantern, hook, hl, vl, rc, on, H, idx, cylTone, lerp,
  GS, WD, I, ST, DG, DP, E } from './_extras_kit.mjs';
const FL = E.flame;

// ---- the keeper's lantern: a nailed back plate, a square-bar arm with a curled end, a C-scroll brace under it; a horn lantern hung from
// the arm's hook (its panes warm, its flame for the engine); the keeper's cage key on a nail under the plate (a round bow, a long
// shank, a toothed bit)
const keeperLantern = (img) => {
  rc(img, 1, 1, 4, 16, I[2]); vl(img, 4, 1, 16, I[3]); vl(img, 1, 1, 16, I[1]); hl(img, 1, 1, 4, I[3]);           // the back plate
  rivet(img, 2, 3, I, 3); rivet(img, 2, 13, I, 3); rustRun(img, 4, 17, 4, { b: 2, over: false, jog: 0 });
  const ay = 5, ax1 = 26; hl(img, 5, ay, ax1 - 5, I[3]); hl(img, 5, ay + 1, ax1 - 5, I[1]);                          // the arm
  for (const [x, y, c] of [[ax1, ay, I[3]], [ax1 + 1, ay - 1, I[4]], [ax1 + 1, ay - 2, I[3]], [ax1, ay - 3, I[3]], [ax1 - 1, ay - 2, I[2]], [ax1, ay + 1, I[1]]]) img.px(x, y, c);
  // the C-scroll brace: from the plate's foot up under the arm, its lower tail curled against the plate
  const pts = []; for (let s = 0; s <= 1; s += 0.02) { const a = Math.PI * (1 - s * 0.5); pts.push([5 + 13 + Math.cos(a) * 13, ay + 2 + 9 - Math.sin(a) * 9 + (1 - s) * 0]); }
  for (let k = 0; k + 1 < pts.length; k++) { const [x, y] = pts[k]; img.px(Math.round(x), Math.round(y) + 0, I[2]); img.px(Math.round(x), Math.round(y) + 1, I[1]); }
  // the lantern on its hook
  img.px(23, ay + 2, I[3]); img.px(23, ay + 3, I[2]);
  const f = lantern(img, 23.5, ay + 3, { w: 9, h: 13 });
  // the keeper's cage key, hung on a nail under the plate: a round bow, a long shank, a toothed bit
  img.px(2, 18, I[4]); img.px(2, 19, I[2]);
  ring(img, 2.5, 22, 2.2, I, 3, 1.2);
  for (let j = 24; j < 33; j++) { img.px(2, j, I[2]); img.px(3, j, I[3]); }
  for (const [x, y, c] of [[4, 29, I[3]], [5, 29, I[3]], [5, 30, I[2]], [4, 31, I[3]], [5, 31, I[3]], [5, 32, I[2]], [4, 32, I[2]]]) img.px(x, y, c);
  return [f];
};

// ---- the ring cresset: a timber pole in an iron collar on a gritstone base, an iron bracket at its head (an arm and a stay) carrying an open
// basket of forged straps and two hoops, packed with pitch-soaked rag (a few coals showing between the straps; the flame is the engine's);
// pitch dripped down the stay; a pitch pot hung on the pole at hand height with its ladle, for the rag's next soaking
const ringCresset = (img) => {
  const yb = img.h - 1, px0 = 5, pw = 6, ptop = 14;
  grit(img, 1, yb - 7, 16, 8, { b: 3, seed: 201, chips: { tr: 2 } });
  for (let j = 0; j < 3; j++) for (let i = 0; i < pw + 2; i++) img.px(px0 - 1 + i, yb - 10 + j, idx(I, 2 + cylTone((i + 0.5) / (pw + 2)) + (j === 0 ? 1 : 0)));
  for (let y = ptop; y < yb - 10; y++) for (let i = 0; i < pw; i++) img.px(px0 + i, y, idx(WD, 3 + cylTone((i + 0.5) / pw) + (H(i, Math.floor((y + i * 7) / 12), 202) < 0.15 ? -1 : 0)));
  for (let i = 0; i < pw; i++) img.px(px0 + i, ptop, WD[5]);
  // the bracket: a strap round the pole, the arm out to the basket's socket, the stay up to it
  for (let j = 0; j < 3; j++) for (let i = -1; i <= pw; i++) img.px(px0 + i, 17 + j, idx(I, 2 + cylTone((i + 1.5) / (pw + 2)) + (j === 0 ? 1 : 0)));
  hl(img, px0 + pw + 1, 18, 15, I[3]); hl(img, px0 + pw + 1, 19, 15, I[1]);
  for (let s = 0; s <= 12; s++) { const x = px0 + pw + s, y = 32 - s; img.px(x, y, I[2]); img.px(x, y + 1, I[1]); }
  for (let j = 0; j < 3; j++) for (let i = -1; i <= pw; i++) img.px(px0 + i, 31 + j, idx(I, 2 + cylTone((i + 1.5) / (pw + 2)) + (j === 0 ? 1 : 0)));
  // the basket: the rag heaped in it and above its rim (tarry, crusted on top, two coals glowing in it), the straps bowed out over it, two hoops
  const bx = 24, top = 8, bh = 10, bw = 13;
  for (let y = top - 3; y < top + bh; y++) { const v = (y - top) / (bh - 1), hw = y < top ? bw / 2 - 1.2 - (top - y) * 1.3 : lerp(bw / 2, 2, Math.pow(v, 1.6));
    for (let x = Math.round(bx - hw); x < Math.round(bx + hw); x++) { const lump = H(x >> 1, (y + (x & 1)) >> 1, 204); img.px(x, y, y < top ? (y === top - 3 || lump > 0.6 ? DG[2] : DG[1]) : lump < 0.3 ? DP[0] : DG[1]); } }
  for (const [x, y] of [[bx - 3, top - 2], [bx + 2, top - 1]]) { img.px(x, y, E.flame[2]); img.px(x + 1, y, E.flame[1]); img.px(x, y + 1, E.flame[0]); }
  for (let k = 0; k < 5; k++) { const u = (k + 0.5) / 5 * 2 - 1; for (let y = top - 1; y < top + bh; y++) { const v = (y - top) / (bh - 1), hw = lerp(bw / 2, 2, Math.pow(cl01(v), 1.6)), x = Math.round(bx + u * hw - 0.5); img.px(x, y, idx(I, 2 + (u > 0.3 ? 2 : u < -0.3 ? 0 : 1))); } }
  for (const y of [top, top + 5]) { const v = (y - top) / (bh - 1), hw = lerp(bw / 2, 2, Math.pow(v, 1.6)) + 0.6; for (let x = Math.round(bx - hw); x < Math.round(bx + hw); x++) img.px(x, y, x > bx ? I[4] : I[3]); }
  for (const x of [Math.round(bx - bw / 2) + 1, Math.round(bx + bw / 2) - 2]) { img.px(x, top - 2, I[3]); }
  vl(img, bx - 1, top + bh, 2, I[2]); vl(img, bx, top + bh, 2, I[3]);                                              // its socket on the arm
  for (const [x, y0, L] of [[bx - 2, top + bh, 4], [px0 + pw + 6, 27, 4]]) for (let j = 0; j < L; j++) img.px(x, y0 + j, j === L - 1 ? DP[1] : DP[0]);   // pitch drips
  // the pitch pot and its ladle, on a hook at hand height
  const hy = yb - 46; img.px(px0 + pw, hy, I[3]); img.px(px0 + pw + 1, hy, I[3]); img.px(px0 + pw + 1, hy + 1, I[2]);
  for (let s = 0; s <= 8; s++) { const a = Math.PI * s / 8, x = Math.round(px0 + pw + 5 - Math.cos(a) * 4), y = Math.round(hy + 6 - Math.sin(a) * 4); img.px(x, y, I[2]); }
  for (let j = 0; j < 6; j++) { const w = [9, 9, 9, 8, 7, 5][j], x0 = px0 + pw + 1 + ((9 - w) >> 1); for (let i = 0; i < w; i++) img.px(x0 + i, hy + 6 + j, idx(I, 1 + cylTone((i + 0.5) / w) + (j === 0 ? 1 : 0))); }
  hl(img, px0 + pw + 2, hy + 6, 7, DP[0]); img.px(px0 + pw + 3, hy + 7, DP[1]); img.px(px0 + pw + 3, hy + 8, DP[0]);
  for (let s = 0; s < 7; s++) img.px(px0 + pw + 7 + Math.floor(s * 0.6), hy + 6 - s, WD[s > 4 ? 4 : 3]);
  return [[bx, top - 3]];
};
const cl01 = (v) => Math.max(0, Math.min(1, v));

export const ITEMS = [
  ex('ex_keeper_lantern', 'The keeper\'s lantern: a horn lantern hung from a forged arm on a nailed back plate, a C-scroll brace under it, the keeper\'s cage key on a nail under it (flame 80)', 'wall', 32, 34, keeperLantern, { flameAt: 80 }),
  ex('ex_ring_cresset', 'A ring cresset: a forged basket of pitch-soaked rag on a pole\'s bracket, the pole in an iron collar on a gritstone base, pitch dripped down the stay, a pitch pot and its ladle hung at hand height (flame 112)', 'floor', 34, 118, ringCresset),
];
