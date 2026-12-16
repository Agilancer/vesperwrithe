// Tanners' Steps extras, part D: lights (flames, no glow baked; outlined). See the roster at the top of _extras_a.mjs.
import { D, H, T, hl, vl, rc, box, pole, rope, ring, bolt, I, WD, BK, EA, DP, MD, GD } from './_extras_kit.mjs';

// a small Watch lantern hung from its top ring at (cx, y): a pyramid hood with an oxblood band, an iron frame, horn panes (the warmth the
// Watch is allowed), a base and a drip cone. Returns the flame point.
function watchLantern(img, cx, y) {
  ring(img, cx, y + 1, 1.5, I, 3);
  for (let j = 0; j < 4; j++) { const w = 3 + j * 2; for (let i = 0; i < w; i++) img.px(cx - (w >> 1) + i, y + 3 + j, j === 3 ? (i > w - 4 ? MD[2] : MD[1]) : I[i > w / 2 ? 3 : 2]); }
  hl(img, cx - 5, y + 7, 11, I[3]); const b = y + 8;
  rc(img, cx - 4, b, 9, 9, I[1]);
  for (let j = 0; j < 7; j++) for (let i = 0; i < 3; i++) { img.px(cx - 3 + i, b + 1 + j, j < 2 ? GD[1] : GD[2]); img.px(cx + 1 + i, b + 1 + j, i === 2 || j < 2 ? GD[1] : GD[2]); }
  vl(img, cx, b + 1, 7, I[2]); vl(img, cx + 4, b, 9, I[3]);
  hl(img, cx - 4, b + 9, 9, I[3]); hl(img, cx - 3, b + 10, 7, I[1]); hl(img, cx - 1, b + 11, 3, I[2]);
  return [cx, b + 6];
}

// ---- 1. the Lantern Watch's crook lantern: a wall plate spiked into the joints, an arm out from it curled over into a crook, a scrolled
// brace under it, the lantern on a short chain from the crook's tip. Lowest edge 88 over the floor (lifted), flame about 94.
const crookPaint = (img) => {
  box(img, 2, 3, 5, 18, I, 1, { hi: 1 }); bolt(img, 3, 5); bolt(img, 3, 17); hl(img, 2, 21, 5, I[0]);
  for (let x = 7; x < 25; x++) { img.px(x, 7, I[3]); img.px(x, 8, I[2]); img.px(x, 9, I[1]); }
  const cr = [[25, 7], [26, 7], [27, 6], [28, 5], [29, 4], [29, 3], [29, 2], [28, 1], [27, 0], [26, 0], [25, 1], [24, 2], [24, 3]];
  for (const [x, y] of cr) { img.px(x, y + 2, I[3]); img.px(x + (x >= 28 ? -1 : 0), y + 3, I[2]); }
  img.px(25, 2, I[4]); img.px(26, 2, I[4]); img.px(28, 4, I[4]);
  for (let i = 0; i < 11; i++) { const x = 7 + i, y = 19 - i; img.px(x, y, I[2]); img.px(x, y + 1, I[1]); }
  for (const [x, y] of [[9, 14], [10, 13], [11, 13], [12, 14], [11, 15], [10, 15]]) img.px(x, y, I[3]);
  vl(img, 24, 6, 2, I[2]); rope(img, 24, 8, 24, 13, I, 2); img.px(23, 10, I[1]); img.px(25, 12, I[3]);
  return [watchLantern(img, 24, 12)];
};
function crookLantern() { const it = D('ex_crook_lantern', 'The Lantern Watch\'s crook lantern: a wall plate spiked into the joints, an iron arm curled over into a crook with a scrolled brace, a horn-paned lantern with an oxblood hood band on a short chain (lowest edge 88 over the floor, flame about 94)', 'wall', 32, 40, crookPaint, { ol: true });
  const r = it.paint(), b = r.img.bounds(); return { ...it, anchor: [4 - b.x, b.h + (88 - 48)] }; }

// ---- 2. a boiler-house cresset: an open cage of strap iron on a pole, heaped with tan-cakes (spent bark pressed into bricks, the boiler's
// fuel), the pole socketed in a tripod of splayed legs that stands in an iron drip pan; a rake hangs on a hook from the pole. Flame ~72.
const cressetPaint = (img) => {
  const F = 75, cx = 13;
  for (let i = 0; i < 22; i++) { const x = 2 + i; img.px(x, F, I[1]); img.px(x, F - 1, i === 0 || i === 21 ? I[2] : I[3]); } hl(img, 5, F - 1, 16, DP[1]);
  pole(img, cx, F - 18, 4, F - 2, 2, I, 2); pole(img, cx, F - 18, 22, F - 2, 2, I, 2); pole(img, cx, F - 18, cx + 1, F - 3, 2, I, 1);
  rc(img, cx - 2, F - 21, 5, 4, I[2]); hl(img, cx - 2, F - 21, 5, I[4]); vl(img, cx + 2, F - 20, 3, I[3]);
  for (let y = 14; y < F - 21; y++) { img.px(cx - 1, y, I[1]); img.px(cx, y, I[3]); img.px(cx + 1, y, I[2]); }
  hl(img, cx + 2, 36, 3, I[3]); vl(img, cx + 4, 37, 2, I[3]); img.px(cx + 3, 38, I[2]);
  for (let j = 0; j < 22; j++) img.px(cx + 4, 38 + j, j % 4 === 0 ? WD[2] : WD[3]);
  for (let i = 0; i < 5; i++) { img.px(cx + 2 + i, 60, I[3]); if (i % 2 === 0) img.px(cx + 2 + i, 61, I[2]); }
  const top = 3, bw = 16; for (let j = 0; j < 12; j++) { const w = bw - Math.round(j * 0.7), x0 = cx - (w >> 1);
    for (let i = 0; i < w; i++) { const row = Math.floor(j / 3), col = Math.floor((i + (row % 2) * 2) / 4), p = (i + (row % 2) * 2) % 4, q = j % 3; let c;
      if (q === 2 || p === 3) c = EA[1]; else { const hh = H(col, row, 3); c = T(hh > 0.6 ? WD : BK, (hh > 0.6 ? 1 : 2) + (q === 0 ? 1 : 0) + (i > w - 4 ? 1 : 0)); }
      img.px(x0 + i, top + 1 + j, c); } }
  for (const s of [-1, 1]) for (let j = 0; j < 13; j++) { const x = cx + s * ((bw >> 1) - Math.round(j * 0.35)) + (s > 0 ? -1 : 0); img.px(x, top + j, s > 0 ? I[3] : I[2]); }
  for (const dx of [-3, 2]) for (let j = 0; j < 12; j++) img.px(cx + dx + (dx < 0 ? Math.round(j * 0.1) : -Math.round(j * 0.1)), top + 1 + j, I[2]);
  hl(img, cx - 8, top, 16, I[3]); img.px(cx + 7, top, I[4]); hl(img, cx - 4, top + 13, 9, I[2]); hl(img, cx - 3, top + 14, 7, I[1]);
  for (const [x, y] of [[cx - 4, top - 1], [cx - 3, top - 1], [cx + 1, top - 2], [cx + 2, top - 2], [cx + 3, top - 1]]) img.px(x, y, BK[1]);
  return [[cx - 3, top - 1], [cx + 2, top - 2]];
};

export const ITEMS = [
  crookLantern(),
  D('ex_boiler_cresset', 'A boiler-house cresset: an open strap-iron cage heaped with tan-cakes (spent bark pressed into bricks) on a pole in a splayed tripod over an iron drip pan, a rake hung on its hook (flame about 72 over the floor)', 'floor', 26, 76, cressetPaint, { ol: true }),
];
