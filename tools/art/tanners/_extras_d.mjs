// Tanners' Steps extras, part D: lights (flames, no glow baked; outlined). See the roster at the top of _extras_a.mjs.
import { D, H, T, hl, vl, rc, box, pole, rope, ring, bolt, I, WD, BK, EA, DP, MD, GD } from './_extras_kit.mjs';

// the Watch's great lantern hung from its top ring at (cx, y): a vent cap, an iron pyramid hood with an oxblood band, a brim, three horn
// panes between iron posts (the side panes in shadow, the front one quartered by a bar), a base and a drip cone. Returns [flame, lowest y]
function greatLantern(img, cx, y) {
  ring(img, cx, y + 1, 1.5, I, 3); rc(img, cx - 2, y + 3, 5, 2, I[2]); hl(img, cx - 2, y + 3, 5, I[3]); img.px(cx + 2, y + 4, I[3]);
  for (let j = 0; j < 5; j++) { const w = 7 + j * 2; for (let i = 0; i < w; i++) img.px(cx - (w >> 1) + i, y + 5 + j, j === 4 ? (i > w - 5 ? MD[2] : MD[1]) : I[i > w * 0.6 ? 3 : i < 2 ? 1 : 2]); }
  hl(img, cx - 8, y + 10, 17, I[3]); img.px(cx + 8, y + 10, I[4]); const b = y + 11, h = 12;
  rc(img, cx - 7, b, 15, h, I[1]);
  for (let j = 1; j < h - 1; j++) { for (let i = 0; i < 3; i++) { img.px(cx - 6 + i, b + j, j < 3 ? GD[0] : GD[1]); img.px(cx + 4 + i, b + j, j < 3 ? GD[1] : i === 2 ? GD[1] : GD[2]); }
    for (let i = 0; i < 5; i++) img.px(cx - 2 + i, b + j, j < 3 ? GD[1] : GD[2]); }
  hl(img, cx - 2, b + 6, 5, I[2]); for (const x of [cx - 3, cx + 3]) vl(img, x, b, h, I[2]); vl(img, cx + 7, b, h, I[3]);
  hl(img, cx - 7, b + h, 15, I[3]); hl(img, cx - 6, b + h + 1, 13, I[1]);
  for (let j = 0; j < 3; j++) { const w = 7 - j * 2; for (let i = 0; i < w; i++) img.px(cx - (w >> 1) + i, b + h + 2 + j, I[i === w - 1 ? 3 : 2]); }
  return [[cx, b + 8], b + h + 4];
}

// ---- 1. the Lantern Watch's crook lantern: a tall iron crook clamped to the wall by a plate, its staff rising and curling over in a big
// hook with a scroll inside it, the great lantern on a short chain from the hook's tip. Lowest edge 88 over the floor (lifted).
let crookLow = 0;
const crookPaint = (img) => {
  box(img, 3, 30, 6, 33, I, 1, { hi: 1 }); for (const y of [32, 46, 60]) bolt(img, 5, y);
  pole(img, 11, 62, 11, 20, 3, I, 2, { cap: true });
  const cx = 22, cy = 20, r = 10;
  for (let y = cy - r - 2; y <= cy + r + 2; y++) for (let x = cx - r - 2; x <= cx + r + 2; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy), a = Math.atan2(-dy, dx);
    if (Math.abs(d - r) > 1.5) continue; if (dy > 0 && dx < 0) continue; if (dy > 0 && a < -0.62) continue;
    const l = (dx * 0.62 - dy * 0.78) / d; img.px(x, y, I[Math.abs(d - r) > 0.8 ? (d > r ? (l > 0.2 ? 4 : 2) : 1) : (l > 0.3 ? 3 : 2)]); }
  for (let t = 0; t < 26; t++) { const a = t / 26 * Math.PI * 1.6, rr = 4.5 - t * 0.13, x = Math.round(15 + Math.cos(a + 1.2) * rr), y = Math.round(18 - Math.sin(a + 1.2) * rr); img.px(x, y, I[t < 13 ? 3 : 2]); }
  for (let j = 0; j < 4; j++) img.px(13, 20 + j, I[2]);
  for (const y of [34, 56]) { rc(img, 8, y, 6, 2, I[3]); hl(img, 8, y + 2, 6, I[1]); }
  const tx = 30, ty = 27; for (let j = 0; j < 3; j++) { img.px(tx, ty + j * 2, I[3]); img.px(tx, ty + j * 2 + 1, I[1]); }
  const [fl, low] = greatLantern(img, tx, ty + 5); crookLow = low;
  return [fl];
};
function crookLantern() { const it = D('ex_crook_lantern', 'The Lantern Watch\'s crook lantern: a tall iron crook clamped to the wall by a bolted plate, curling over into a big hook with a scroll inside, the great lantern (iron hood with an oxblood band, three horn panes, a drip cone) on a short chain from its tip (lowest edge 88 over the floor, flame about 98)', 'wall', 54, 66, crookPaint, { ol: true });
  const r = it.paint(), b = r.img.bounds(); return { ...it, anchor: [8 - b.x, crookLow - b.y + 1 + 40] }; }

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
