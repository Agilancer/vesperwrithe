// The Foundry extras, part d: two signature lights for the walls (roster in _extras_a.mjs). Each is iron, open, and lit only by the flames
// it flags (nothing glows in the bitmap). Hung at the default 48 px, their flames burn about 78 px over the floor. (The crusie on a wall
// crane is scenery's, sw_crusie; the founder's light here is a pitch torch.)
import { ex, box, bar, rivet, nut, hl, vl, rc, on, sh1, shade, H, cl, idx, vn, DP, FB, BZ, I, WD, CH, FL, E, Z } from './_extras_kit.mjs';

// ---- a pitch torch in a forged wall sconce: a spiked back plate, a lower arm out to a cup and an upper arm out to a ring, an oak torch
// stave leant through the ring into the cup, its head of tow bound in an iron band and soaked in pitch (charred at the top where it burns).
// Pitch has run down the stave, filled the cup and overflowed it in a black runnel down the plate
const pitchTorch = (img) => {
  const W = img.w, yb = img.h - 1;
  // back plate with its two spikes, the lower arm (a bar bent out and up into the cup), the upper arm out to the ring
  box(img, 3, 12, 4, yb - 12 + 1, I, 2, { hi: 2 }); nut(img, 3, 13); nut(img, 3, yb - 3);
  bar(img, 7, yb - 6, 15, yb - 3, 2, I, 2); bar(img, 15, yb - 3, 18, yb - 4, 2, I, 2);
  bar(img, 7, 17, 17, 15, 2, I, 2);
  // the cup: a short iron socket, lit top rim, pitch brimming over its lip
  box(img, 15, yb - 8, 7, 5, I, 2, { hi: 2 }); img.px(21, yb - 8, I[5]);
  // the stave: oak, leaning a little out from the wall, from the cup up through the ring
  const at = (y) => 17 + (yb - 6 - y) * 0.12; for (let y = 10; y <= yb - 7; y++) { const X = Math.round(at(y)); img.px(X, y, WD[2]); img.px(X + 1, y, WD[3]); img.px(X + 2, y, WD[2]); }
  // pitch run down the stave's shadow side and over the cup into a runnel down the plate
  for (let y = 11; y < 24; y++) if (H(y >> 1, 5, 7) > 0.35) img.px(Math.round(at(y)), y, CH[0]);
  for (const [x, y] of [[15, yb - 8], [16, yb - 9], [14, yb - 8], [7, yb - 4], [6, yb - 2], [6, yb - 1]]) img.px(x, y, CH[0]); hl(img, 16, yb - 9, 4, CH[0]); img.px(18, yb - 9, CH[2]);
  // the ring round the stave (its near side in front), seen a little from above
  for (const [dx, dy, t] of [[-2, 0, 2], [-1, 1, 3], [0, 1, 3], [1, 1, 3], [2, 1, 4], [3, 1, 4], [4, 0, 4], [3, -1, 3], [-1, -1, 2]]) img.px(Math.round(at(15)) + dx, 15 + dy, I[t]);
  // the head: tow wound round the stave's top, black with pitch, its wraps showing as lit ridges on the right, charred at the crown;
  // an iron band binding its foot
  const hx = Math.round(at(6)); for (let y = 1; y < 10; y++) { const r = y < 2 ? 1 : y < 3 ? 2 : 3; for (let i = -r + 1; i <= r; i++) { const X = hx + 1 + i, ridge = (y + (i > 0 ? 1 : 0)) % 3 === 0; img.px(X, y, y < 3 ? CH[1] : ridge ? (i > 0 ? CH[3] : CH[2]) : i > 1 ? CH[2] : CH[1]); } }
  box(img, hx - 2, 9, 6, 2, I, 2, { hi: 1 }); img.px(hx + 3, 9, I[4]);
  return [[hx + 1, 1]];
};

// ---- a drying brazier hung on the wall: a half-round basket of iron bars (no stem, no stand) slung between two flat iron straps spiked
// into the brick; a hook forged out of each strap takes the basket's rim ring. The basket is
// heaped with charcoal for drying moulds; the coals are dark (the flames light them, not the bitmap). One bar is burnt through and sprung
const dryingBrazier = (img) => {
  const W = img.w, cx = W >> 1, rimY = 17, hw = 15, dep = 12;
  // the straps: flat bars down the wall past the basket, two spikes each, a hook forged out of each at the rim to take the rim ring
  for (const s of [-1, 1]) { const sx = cx + s * (hw + 1) - (s > 0 ? 1 : 0); box(img, sx - 1, 1, 3, rimY + dep + 7, I, 2, { hi: 1 }); nut(img, sx - 1, 3); nut(img, sx - 1, rimY + dep + 3);
    for (const [dx, dy, t] of [[-2 * s, rimY + 2, 3], [-2 * s, rimY + 3, 3], [-3 * s, rimY + 3, 3], [-3 * s, rimY + 2, 4]]) img.px(sx + dx, dy, I[t]); }
  // coals: the basket full and heaped above its rim in lumps (2..3 px), a few upper-right faces catching the room's light
  for (let y = rimY - 6; y <= rimY + dep; y++) { const v = (y - rimY) / dep, r = y < rimY ? hw - 3 - (rimY - y) * 1.6 + (H(y, 3, 97) > 0.5 ? 1 : 0) : hw * Math.sqrt(Math.max(0, 1 - v * v)); for (let X = Math.round(cx - r); X < cx + r; X++) { const q = H((X + (y >> 1)) >> 1, y >> 1, 98); img.px(X, y, q > 0.84 ? CH[3] : q > 0.5 ? CH[2] : q > 0.18 ? CH[1] : DP[0]); } }
  // the bars, bowed to the half-round, in front of the coals; one burnt through near the rim and sprung outward
  for (const f of [-0.9, -0.58, -0.25, 0.08, 0.4, 0.7, 0.93]) for (let y = rimY; y <= rimY + dep; y++) { const v = (y - rimY) / dep, r = hw * Math.sqrt(Math.max(0, 1 - v * v)); if (f === 0.4 && y < rimY + 5) continue; img.px(Math.round(cx + f * r) + (f === 0.4 && y < rimY + 7 ? 1 : 0), y, I[f > 0.1 ? 4 : f > -0.4 ? 3 : 2]); }
  { const r = hw * 0.4; img.px(Math.round(cx + r) + 1, rimY + 4, I[3]); img.px(Math.round(cx + r) + 2, rimY + 3, I[2]); }
  // the rim ring and the bottom ring the bars are forged into
  hl(img, cx - hw, rimY, 2 * hw, I[4]); hl(img, cx - hw, rimY + 1, 2 * hw, I[2]); img.px(cx + hw - 1, rimY, I[5]); hl(img, cx - 4, rimY + dep, 9, I[2]); hl(img, cx - 3, rimY + dep + 1, 7, I[1]);
  // ash fallen through the bars, furred on the bottom ring
  for (const [x, y] of [[cx - 2, rimY + dep - 1], [cx - 1, rimY + dep - 1], [cx + 2, rimY + dep - 1]]) on(img, x, y, E.stone[4]);
  return [[cx - 6, rimY - 6], [cx + 5, rimY - 7]];
};

export const ITEMS = [
  ex('ex_pitch_torch', 'A pitch torch in a forged wall sconce: a spiked back plate, an arm to a cup and an arm to a ring, an oak stave leant through them, its head of tow bound in iron and black with pitch; pitch run down the stave, over the cup and down the plate', 'wall', 30, 34, pitchTorch),
  ex('ex_drying_brazier', 'A drying brazier hung on the wall: a stemless half-round basket of iron bars slung between two flat straps spiked into the brick, hooks on them taking its rim ring; heaped with dark charcoal for drying moulds, one bar burnt through and sprung', 'wall', 36, 38, dryingBrazier),
];
