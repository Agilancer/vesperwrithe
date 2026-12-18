// The Gallery of Mirrors scenery, FLOOR builder, part b (roster in _scenery_a.mjs): the gallery's small silver and its fallen pieces.
import * as LK from './_large_kit.mjs';
import { mk, item, shape, cy, cH, bx, ba, box, post, beam, rod, curve, cord, ring, mirror, crack, frame, tarnish, drape, straw, shard, turnH, drop,
  on, off, run, grid, down, upc, H, cl, idx, lerp, Shape, render, Img,
  OL, DP, GL, MS, SK, ST, MB, IR, WD, BK, VV, MO, SV, LQ, CR, MR, LN, DL, HS, HI, ZH, HR, RB, RG, FB, DT, SH, RU, GB, SG } from './_scenery_kit.mjs';

// 11 hand mirrors on a side table: a black lacquer occasional table (top 28) with a silver bead, a shaped apron, slender cabriole legs
//    and an undershelf; on it a silver hand mirror stood up in its little easel (its glass dim, the ghost band, a glint), a second laid
//    face down (its chased back a low dome, the handle out), a silver-backed brush beside it; a dropped glove of black kid on the shelf
const handMirrors = () => mk(38, 46, (img) => {
  const yb = 45, ty = yb - 28;
  // the legs: slender cabrioles, knee out, a pad foot; the undershelf between them
  for (const [x, s] of [[4, -1], [31, 1]]) { curve(img, [[x, ty + 6], [x + s * 1.5, ty + 10], [x + s * 0.5, ty + 17], [x, yb - 2]], LQ, 2, 2); grid(img, x - 1, yb - 1, ['abc'], { a: SV[2], b: SV[3], c: SV[4] }); }
  box(img, 5, yb - 9, 28, 2, LQ, 2, { hi: 1 }); for (let i = 24; i < 33; i++) img.px(i, yb - 9, LQ[4]);
  grid(img, 12, yb - 12, ['..ab...', '.abbbc.', 'abbbbcc'], { a: CR[2], b: CR[3], c: CR[4] });                      // the glove
  // the apron: a shaped rail with a scalloped foot and a silver shell at its middle, the top a moulded slab with a silver bead
  shape(img, (s) => { s.rect(3, ty + 3, 32, 3, 1); for (let i = 3; i < 35; i++) { const d = Math.abs(i - 18.5); const k = d < 4 ? 3 : d < 9 ? 1 + Math.round(Math.sin(d / 2.2)) : 2; for (let j = 0; j < k; j++) s.set(i, ty + 6 + j, 1); } }, { 1: bx(LQ, 2, { hi: 1 }) });
  grid(img, 16, ty + 5, ['abbc', '.bc.', '..d.'], { a: SV[2], b: SV[3], c: SV[4], d: SV[2] });
  box(img, 1, ty, 36, 3, LQ, 2); for (let i = 2; i < 36; i++) img.px(i, ty + 2, (i % 2) ? SV[2] : SV[1]); for (let i = 24; i < 36; i++) img.px(i, ty, LQ[5]);
  // the standing mirror: an oval glass in a moulded silver rim with a scrolled cresting, its handle down into a little easel
  const mx = 9.5, my = 7.5;
  ring(img, mx, my, 6, 7.5, 2, SV, 3, { bead: false }); grid(img, Math.floor(mx) - 1, 0, ['abc'], { a: SV[3], b: SV[5], c: SV[4] });
  mirror(img, 5, 2, 9, 12, { mask: (i, j) => Math.hypot((i + 0.5 - 4.5) / 4.1, (j + 0.5 - 5.5) / 5.6) < 1, seed: 8, fox: 0.6, band: 0.28, pitch: 5, gx: 0.5, slope: 0.9 });
  for (let j = 15; j < ty; j++) { img.px(9, j, SV[3]); img.px(10, j, SV[4]); } grid(img, 8, 15, ['abbc'], { a: SV[2], b: SV[3], c: SV[4] });
  rod(img, 15, ty - 1, 12, 6, LQ, 3, 1); rod(img, 4, ty - 1, 7, 9, LQ, 3, 1);                                  // the easel's two legs
  // the mirror laid face down: its chased silver back a low dome, the handle out to the right
  for (let i = 0; i < 10; i++) { const hgt = i < 1 || i > 8 ? 1 : i < 3 || i > 6 ? 2 : 3; for (let j = 0; j < hgt; j++) img.px(17 + i, ty - 1 - j, idx(SV, 2 + (j === hgt - 1 ? 1 : 0) + (i > 5 && j === hgt - 1 ? 1 : 0))); }
  for (let i = 0; i < 6; i++) img.px(27 + i, ty - 1, idx(SV, 3 + (i === 5 ? 1 : 0))); img.px(32, ty - 2, SV[3]);
  // the brush: a silver back over a band of dark bristle, lying
  for (let i = 0; i < 7; i++) { img.px(27 + i, ty - 4, idx(SV, 3 + (i > 4 ? 1 : 0))); img.px(27 + i, ty - 3, (i % 2) ? DP[2] : DP[1]); } img.px(26, ty - 4, SV[2]);
  return []; });

// 12 the silverer's leaf cushion: a small lacquer workstand (top 30) with a shelf; on it the leaf cushion (a padded board in brown calf)
//    behind its folding parchment wind-screen, a leaf laid ready, the knife, the tip (a wide thin brush of squirrel hair in a card) leant on
//    the screen, agate burnishers standing in a pot; on the shelf books of silver leaf and a water pot
const silvererStand = () => mk(34, 44, (img) => {
  const yb = 43, ty = yb - 30;
  // the stand: four square legs (two seen), a shelf low down, an apron
  post(img, 3, ty + 3, 3, yb - ty - 2, LQ, 2, { grain: false }); post(img, 28, ty + 3, 3, yb - ty - 2, LQ, 2, { grain: false });
  box(img, 3, yb - 10, 28, 2, LQ, 2, { hi: 1 }); box(img, 3, ty + 2, 28, 3, LQ, 1, { hi: 0 });
  box(img, 1, ty, 32, 2, LQ, 2, { hi: 1 }); for (let i = 22; i < 33; i++) img.px(i, ty, LQ[4]);
  // the shelf: books of silver leaf (thin, paper-edged, tied), a water pot
  for (const [x, w, h, k] of [[6, 9, 2, 0], [7, 8, 2, 1], [6, 9, 1, 2]]) { const y = yb - 11 - k * 2 - h + 1; for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) img.px(x + i, y + j, j === 0 ? GB[2] : GB[1]); img.px(x + w - 1, y, GB[3]); }
  img.px(10, yb - 16, RB[2]); img.px(10, yb - 15, RB[1]);
  shape(img, (s) => s.turn(23.5, [[yb - 17, 3], [yb - 16, 3.5], [yb - 12, 3.5], [yb - 11, 3]], 1), { 1: cy(ST, 3) });
  for (let i = 21; i < 26; i++) img.px(i, yb - 16, i > 23 ? MS[2] : MS[1]);
  // the cushion: a padded board in calf, its top lit, studs at its edge
  box(img, 6, ty - 4, 20, 4, RG, 2, { hi: 1 }); for (let i = 7; i < 25; i += 5) img.px(i, ty - 2, SV[3]);
  // a leaf laid on it, flat and bright at its lit end, curling at the left
  for (let i = 10; i < 20; i++) img.px(i, ty - 5, i > 15 ? SV[5] : SV[4]); img.px(9, ty - 6, SV[3]);
  // the parchment screen standing on the cushion's back edge, folded in two leaves (one faces the light)
  for (let j = ty - 15; j < ty - 4; j++) { for (let i = 4; i < 9; i++) img.px(i, j, idx(GB, 0 + (i === 8 ? 1 : 0))); for (let i = 9; i < 14; i++) img.px(i, j, idx(GB, 1 - (j === ty - 5 ? 1 : 0))); }
  for (let i = 4; i < 14; i++) img.px(i, ty - 15, i < 9 ? GB[1] : GB[2]); img.px(9, ty - 14, GB[1]);
  // the tip leant on the screen: a card spine and a fan of hair
  for (let j = 0; j < 9; j++) { const x = 15 + Math.round(j * 0.35); img.px(x, ty - 5 - j, GB[2]); img.px(x + 1, ty - 5 - j, GB[3]); }
  for (let i = 0; i < 5; i++) img.px(17 + i, ty - 14 - (i % 2), RG[1 + (i % 2)]);
  // the burnishers: three agate tips on turned handles, standing in a pot
  shape(img, (s) => s.turn(27.5, [[ty - 5, 3], [ty - 1, 3.5]], 1), { 1: cy(ST, 2) });
  for (const [x, h, c] of [[26, 9, ZH[3]], [28, 12, RU[3]], [30, 7, ZH[2]]]) { for (let j = 0; j < h; j++) img.px(x, ty - 5 - j, j > h - 3 ? c : DL[2]); img.px(x, ty - 5 - h, c); }
  // the knife laid across the cushion's front
  for (let i = 18; i < 26; i++) img.px(i, ty - 1, i < 21 ? DL[3] : SV[4]);
  return []; });

// 13 a silver urn in mourning: a tall lidded urn (a classical vase on a square stepped foot), a gadrooned lower body under fluting, a
//    smooth shoulder with a blank cartouche, ring handles hanging from bosses, a domed lid with a pine-cone finial; tarnished in the flutes;
//    a band of crape knotted round the neck, its tails falling
const silverUrn = () => mk(28, 44, (img) => {
  const yb = 43, cx = 13.5;
  box(img, 6, yb - 3, 16, 4, LQ, 2); box(img, 8, yb - 6, 12, 3, SV, 2, { hi: 1 });
  shape(img, (s) => s.turn(cx, [[yb - 10, 2], [yb - 8, 2], [yb - 7, 3.5]], 1), { 1: cy(SV, 3) });
  // the body: the belly swelling from the stem to the shoulder, a neck, a lip
  const body = shape(img, (s) => s.turn(cx, [[13, 4], [15, 5], [18, 7], [22, 8.5], [27, 8.5], [31, 7], [33, 4]], 1), { 1: cy(SV, 3) });
  // the gadroons below: short convex lobes, lit on their upper right
  for (let x = 0; x < img.w; x++) for (let y = 28; y < 34; y++) if (body.get(x, y)) { const k = ((x - 5) % 3 + 3) % 3; img.px(x, y, idx(SV, 3 + (k === 2 ? 1 : k === 0 ? -1 : 0) + (y === 28 ? 1 : 0) - (y === 33 ? 1 : 0) + (x > cx + 4 ? 1 : x < cx - 5 ? -1 : 0))); }
  // the flutes over the belly, tarnished in their hollows
  for (let x = 0; x < img.w; x++) for (let y = 21; y < 28; y++) if (body.get(x, y) && (x % 2 === 0)) img.px(x, y, down(img.get(x, y), 1 + (x < cx - 2 ? 1 : 0)));
  for (let i = -8; i <= 8; i++) { on(img, Math.floor(cx) + i, 20, idx(SV, i > 3 ? 4 : i < -4 ? 2 : 3)); on(img, Math.floor(cx) + i, 28, SV[1]); }
  // the blank cartouche on the shoulder
  grid(img, 11, 15, ['.abb.', 'abccb', '.bbd.'], { a: SV[2], b: SV[3], c: SV[4], d: SV[2] });
  // the neck, the lip, the lid and finial
  shape(img, (s) => { s.turn(cx, [[9, 3], [12, 3.5]], 1); s.turn(cx, [[8, 5], [9, 5]], 2); s.turn(cx, [[5, 2.5], [6, 4], [8, 4.5]], 2); s.turn(cx, [[1, 1], [2, 1.5], [4, 1.5], [5, 1]], 2); }, { 1: cy(SV, 2), 2: cy(SV, 3) });
  // ring handles hanging from bosses at the shoulder, seen face-on
  for (const [bx0, s] of [[4, -1], [22, 1]]) { ring(img, bx0 + 0.5, 21.5, 2.6, 3.2, 1, SV, 3, { bead: false }); img.px(bx0 + (s > 0 ? -1 : 1), 18, SV[4]); img.px(bx0, 18, SV[3]); }
  // the crape round the neck, knotted on the right, two tails falling over the shoulder
  for (let i = 9; i < 19; i++) { img.px(i, 10, idx(CR, i > 15 ? 4 : 3)); img.px(i, 11, CR[2]); }
  grid(img, 17, 9, ['ab', 'cb'], { a: CR[4], b: CR[3], c: CR[5] });
  for (const [x, n] of [[18, 9], [20, 7]]) for (let j = 0; j < n; j++) { img.px(x + Math.round(j * 0.25), 12 + j, idx(CR, 2 + (j % 3 === 0 ? 1 : 0))); img.px(x + 1 + Math.round(j * 0.25), 12 + j, CR[3]); }
  return []; });

// 14 a velvet footstool: a low lacquer stool (top 14) on four short cabriole legs (two seen) with silver pad feet, a buttoned top of
//    violet-black velvet domed over its rail, silver nails along the rail, a fringe of crape tassels hung for the mourning at one end
const footstool = () => mk(30, 16, (img) => {
  const yb = 15;
  for (const [x, s] of [[3, -1], [24, 1]]) { curve(img, [[x + 1, 8], [x + 1 + s, 10], [x + 1, 13], [x + 1, yb - 1]], LQ, 2, 2); grid(img, x, yb, ['abc'], { a: SV[2], b: SV[3], c: SV[4] }); }
  box(img, 2, 6, 26, 4, LQ, 2, { hi: 1 }); for (let i = 4; i < 27; i += 3) img.px(i, 7, SV[3]);
  // the velvet top domed over the rail: buttons sunk in it, the nap lit on the crown
  for (let i = 2; i < 28; i++) { const d = Math.abs(i - 14.5) / 13, hgt = d > 0.92 ? 2 : d > 0.7 ? 3 : 4; for (let j = 0; j < hgt; j++) { let t = 0 + (j === hgt - 1 ? 1 : 0) + (i > 21 && j === hgt - 1 ? 1 : 0) - (j === 0 ? 1 : 0); img.px(i, 6 - 1 - j + 0, idx(VV, t)); } }
  for (const x of [8, 14, 20]) { img.px(x, 3, VV[0]); img.px(x + 1, 3, VV[1]); }
  // the crape tassels at the right end
  for (const x of [26, 28]) { img.px(x, 8, CR[3]); for (let j = 9; j < 12; j++) img.px(x, j, CR[2]); img.px(x - 1, 11, CR[1]); img.px(x + 1, 11, CR[3]); }
  return []; });

// 15 a dull crystal ball: a ball of clouded rock crystal in a silver claw tripod (three bird claws gripping it from below) on a black
//    stone block with a moulded cap and base and a sunk panel. The ball turns the room upside down (the dark floor band rides high in it),
//    a milky veil clouds its left, one window glint at its upper right
const crystalBall = () => mk(22, 44, (img) => {
  const yb = 43, cx = 10.5, cyb = 11;
  // the block: a moulded base, a shaft with a sunk panel, a cap
  box(img, 2, yb - 3, 18, 4, ST, 1); box(img, 3, 22, 16, 18, ST, 0, { hi: 1 }); box(img, 1, 19, 20, 3, ST, 1);
  for (let j = 25; j < 37; j++) for (let i = 6; i < 16; i++) img.px(i, j, idx(ST, (j === 25 || i === 15) ? -1 + 1 : i === 6 || j === 36 ? 2 : 0));
  for (let j = 26; j < 36; j++) for (let i = 7; i < 15; i++) img.px(i, j, ST[0]);
  for (const [x, y] of [[4, 23], [5, 23], [17, 30], [17, 31]]) img.px(x, y, ST[2]);
  // the claws: three curved silver talons rising from a little base round the ball's foot
  box(img, 6, 17, 10, 2, SV, 2, { hi: 1 });
  for (const [x0, x1, s] of [[6, 3, -1], [15, 18, 1]]) curve(img, [[x0, 17], [x0 + s, 15], [x1, 12], [x1 - s * 0.5, 9]], SV, 3, 2);
  // the ball: rock crystal, dark at its rim, the room turned upside down in it
  for (let y = 0; y < 20; y++) for (let x = 0; x < 22; x++) { const u = (x + 0.5 - cx) / 7.5, v = (y + 0.5 - cyb) / 7.5, d = Math.hypot(u, v); if (d > 1) continue;
    let t = 3; if (v < -0.15 && v > -0.5) t = 2; if (d > 0.84) t = (u > 0.2 && v < 0) ? 4 : 2; if (u < -0.3 && v > -0.3 && v < 0.6 && d < 0.84) t = Math.max(t, 4) - (Math.abs(u + 0.55) < 0.12 ? 0 : 1);
    if (Math.hypot(u - 0.38, v + 0.42) < 0.2) t = 5; img.px(x, y, idx(MR, t)); }
  img.px(14, 6, MR[6]); img.px(13, 7, MR[5]);
  // the claws' tips over the ball's lower rim
  for (const [x, y] of [[3, 10], [4, 9], [18, 10], [17, 9]]) img.px(x, y, SV[4]);
  return []; });

// 16 a cold silver brazier: an athénienne, a deep bowl carried in three tall concave legs (two seen at the sides, the third toward us)
//    that end in paws, tied by a ring stretcher at the knee and a little bowl-shelf below; dead coals in grey ash heaped over the bowl's
//    lip, a poker stood in it. Nothing burns (the room's light is elsewhere)
const coldBrazier = () => mk(32, 50, (img) => {
  const yb = 49, cx = 15.5;
  // the legs: concave sweeps from the bowl's rim down to paws splayed out on the floor, the middle one straight down
  curve(img, [[5, 12], [4, 20], [6, 30], [5, 40], [3, yb - 2]], SV, 2, 2); curve(img, [[26, 12], [27, 20], [25, 30], [26, 40], [28, yb - 2]], SV, 2, 2);
  rod(img, 15, 22, 15, yb - 2, SV, 2, 2);
  for (const x of [1, 14, 27]) grid(img, x, yb - 1, ['.ab.', 'abbc'], { a: SV[2], b: SV[3], c: SV[4] });
  for (const [x, y] of [[4, 10], [26, 10]]) grid(img, x, y, ['abc', '.b.'], { a: SV[3], b: SV[4], c: SV[5] });    // the finials over the legs
  // the ring stretcher at the knee (seen as a band) and the little shelf dish under the bowl
  for (let i = 5; i < 27; i++) { img.px(i, 32, idx(SV, 3 + (i > 21 ? 1 : 0))); img.px(i, 33, SV[1]); }
  for (let i = -4; i <= 4; i++) { img.px(Math.floor(cx) + i, 40, idx(SV, 3 + (i > 1 ? 1 : 0))); if (Math.abs(i) < 4) img.px(Math.floor(cx) + i, 41, SV[1]); }
  // the ash and coals heaped over the bowl's lip
  const heap = new Shape(img.w, img.h); for (let i = 7; i < 25; i++) { const h = Math.round(3 * Math.sin((i - 6.5) / 18.5 * Math.PI) + (H(i >> 1, 3, 4) - 0.5) * 1.4); for (let j = 0; j <= h; j++) heap.set(i, 12 - j, 1); }
  for (let y = 0; y < 13; y++) for (let x = 0; x < img.w; x++) if (heap.get(x, y)) { const n = H(x >> 1, (y + 1) >> 1, 7); img.px(x, y, n < 0.35 ? DT[1] : n < 0.62 ? LN[0] : n < 0.82 ? ZH[1] : DP[2]); if (!heap.get(x, y - 1) && n >= 0.35) img.px(x, y, ZH[2]); }
  // the bowl: a deep round bowl with a gadrooned lower half and a lit lip, a boss where each leg meets it
  const bowl = shape(img, (s) => s.turn(cx, [[12, 10], [15, 10], [18, 9], [21, 7], [23, 4]], 1), { 1: cy(SV, 2) });
  for (let x = 0; x < img.w; x++) for (let y = 17; y < 23; y++) if (bowl.get(x, y) && ((x + 1) % 3 === 0)) img.px(x, y, down(img.get(x, y), 1));
  for (let i = -10; i < 10; i++) { img.px(Math.floor(cx) + i + 1, 12, idx(SV, 3 + (i > 4 ? 1 : 0))); img.px(Math.floor(cx) + i + 1, 13, SV[2]); }
  for (const [x, y] of [[8, 16], [9, 18], [10, 20], [11, 21]]) on(img, x, y, SV[1]);                            // tarnish on its shaded side
  // the poker stood in the ash, leant out to the right
  rod(img, 19, 10, 27, 0, IR, 3, 1); grid(img, 27, 0, ['ab', 'b.'], { a: IR[4], b: IR[3] });
  return []; });

// 17 a broken baluster: a baluster of the bridge's silvered stone (marble grey under flaking silver paint) snapped through the vase; the
//    stump on its plinth block (base torus, the lower swell, a slanting break), the top lying beside it (the upper swell, the neck, its
//    collar and the square cap), the breaks rough and pale, chips on the floor
const brokenBaluster = () => mk(46, 32, (img) => {
  const yb = 31, cx = 9;
  box(img, 1, yb - 6, 17, 7, MB, 2); for (const [x, y] of [[3, yb - 4], [4, yb - 4], [12, yb - 2], [13, yb - 3]]) img.px(x, y, MB[1]);
  // the stump: the base torus and the swell of the vase, broken off on the slant
  shape(img, (s) => { s.turn(cx + 0.5, [[yb - 9, 5], [yb - 7, 6]], 1); s.turn(cx + 0.5, [[8, 3.5], [11, 4.5], [14, 5.5], [18, 6], [21, 5], [23, 3.5]], 1); }, { 1: cy(MB, 3) });
  for (let i = 2; i < 17; i++) { const top = 8 + Math.round((i - 2) * 0.42) + (i % 4 === 1 ? 1 : 0); for (let j = 0; j < top; j++) img.px(i, j, 0); if (img.a(i, top)) img.px(i, top, MB[5]); if (img.a(i, top + 1)) img.px(i, top + 1, i % 3 ? MB[4] : MB[3]); }
  // the silver paint over the marble, flaking off in patches (the grey showing)
  for (let y = 0; y < yb - 6; y++) for (let x = 0; x < 18; x++) { const c = img.get(x, y), e = MB.indexOf(c); if (e < 2 || e > 4) continue; if (vnoise2(x, y) > 0.45) img.px(x, y, idx(SV, e)); }
  // the top lying beside it: broken end to the left, the upper swell, the neck, a collar, the square cap at the right
  const prof = (x) => { const u = x - 21; return u < 0 ? 0 : u < 5 ? 5 - u * 0.15 : u < 8 ? 4.2 - (u - 5) * 0.55 : u < 13 ? 2.4 : u < 15 ? 3.6 : 0; };
  turnH(img, 21, 35, yb - 5.5, prof, MB, 2);
  box(img, 36, yb - 10, 8, 11, MB, 2);
  for (let y = yb - 10; y < yb; y++) { const k = Math.round(H(y, 9, 3) * 1.4); for (let s2 = 0; s2 < k; s2++) img.px(21 + s2, y, 0); if (img.a(21 + k, y)) img.px(21 + k, y, MB[5]); }
  for (let y = 0; y < img.h; y++) for (let x = 22; x < 44; x++) { const c = img.get(x, y), e = MB.indexOf(c); if (e >= 2 && e <= 4 && vnoise2(x + 9, y) > 0.42) img.px(x, y, idx(SV, e)); }
  // chips on the floor
  for (const [x, w] of [[18, 2], [44, 2]]) for (let i = 0; i < w; i++) { img.px(x + i, yb, MB[3]); if (i) img.px(x + i, yb - 1, MB[5]); }
  return []; });
function vnoise2(x, y) { return (Math.sin(x * 1.7 + y * 0.9) + Math.sin(x * 0.6 - y * 1.9 + 2) + 2) / 4 * 0.6 + H(x >> 1, y >> 1, 41) * 0.4; }

// 18 (round 1, LARGE builder: the arm was a 1 px wire) a fallen chandelier arm: one silver S-scroll arm, three px thick and lit along its
//    upper edge, snapped from its socket at the root (the broken tenon ragged), its long arch resting on the floor at the root and at its
//    dip, its end curling up to the drip pan and the tulip cup; a cluster of drops still pinned under the arch, another loose on the floor
const chandelierArm = () => LK.mk(54, 22, (img) => { const { SV, idx, drop, turned, stamp } = LK, yb = 21;
  // the collar at the root, its tenon snapped off ragged
  for (let j = 0; j < 6; j++) for (let i = 0; i < 5; i++) img.px(2 + i, 15 + j, idx(SV, (j === 0 ? 5 : j === 1 ? 4 : j === 5 ? 1 : 3) + (i === 4 ? 1 : 0)));
  for (const [x, y, c] of [[1, 16, 6], [0, 17, 5], [1, 18, 4], [0, 19, 3], [1, 20, 2]]) img.px(x, y, SV[c]);
  // the arm: a stroke three px thick along a smooth S, its upper edge lit, its under edge dark
  const P = [[6, 17], [9, 11], [15, 6], [22, 5], [28, 8], [32, 13], [35, 18], [39, 19], [43, 16], [45, 12], [46, 10]], pts = [];
  for (let i = 0; i + 1 < P.length; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    for (let s = 0; s < 1; s += 0.05) { const t = s, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      pts.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } }
  for (let k = 1; k < pts.length; k++) { const [x0, y0] = pts[k - 1], [x1, y1] = pts[k], tx = x1 - x0, ty = y1 - y0, L = Math.hypot(tx, ty) || 1, nx = -ty / L, ny = tx / L, up = ny < 0 ? 1 : -1;
    const crown = Math.abs(ty) < 0.25 * L && y1 < 8; for (const o of [-1, 0, 1]) { const X = Math.round(x1 + nx * o), Y = Math.round(y1 + ny * o), side = o * up; img.px(X, Y, SV[side > 0 ? (crown ? 6 : 5) : side < 0 ? 2 : 4]); } }
  stamp(img, ['.ab.', 'acdb', '.cc.'], { a: SV[3], b: SV[6], c: SV[2], d: SV[5] }, 20, 2);                                          // the leaf collar at the crown
  // the drip pan and the tulip cup at the end of the curl
  for (let i = 0; i < 8; i++) { img.px(43 + i, 9, SV[i > 5 ? 7 : 5]); img.px(43 + i, 10, SV[2]); }
  turned(img, 47, [[3, 3.2], [4, 3], [5, 2.4], [6, 1.6], [7, 1.1], [8, 1.6]], SV, 4); for (let i = -2; i <= 2; i++) img.px(47 + i, 3, LK.E.deep[1]);
  // a cluster of drops pinned under the arch: a pin, then a button and pears on short wires, each its own length
  for (const [x, y, ks] of [[16, 9, [2, 0]], [19, 8, [1]], [22, 8, [0, 2]]]) { let yy = y; for (const k of ks) yy += drop(img, x, yy, k); }
  // and one lying loose on the floor, three drops spilled together
  drop(img, 12, yb - 3, 0); drop(img, 26, yb - 2, 2); drop(img, 29, yb - 2, 2);
  return []; });

// 19 a rolled carpet: a long gallery runner rolled pile-out (a violet-black field with a silver-grey border and a lozenge run, curving
//    round the roll) and corded in three places, its fringe brushing out of the left end; a short rug rolled and leant up against its end
const rolledCarpet = () => mk(62, 28, (img) => {
  const yb = 27, cyr = yb - 7;
  // the long roll: a cylinder lying, the pattern banded along it
  const CV = [DP[0], VV[0], DP[2], VV[1], VV[1], VV[2]];
  turnH(img, 3, 50, cyr, () => 7, CV, 0, { tone: (x, y, v) => { const band = Math.floor(v * 14); if (band === 1 || band === 12) return 1; if (band === 2 || band === 11) return -1;
    if (band >= 5 && band <= 8) { const ph = ((x + (band - 5) * 2) % 8 + 8) % 8, dd = Math.abs(ph - 4) + Math.abs(band - 6.5) * 1.6; return dd < 2 ? 1 : dd < 3 ? -1 : 0; } return 0; } });
  for (let x = 3; x <= 50; x++) for (let y = cyr - 7; y < cyr + 7; y++) { const v = (y - cyr + 7 + 0.5) / 14, band = Math.floor(v * 14); if (band === 1 || band === 12) img.px(x, y, idx(ZH, 1 + (v < 0.5 ? 1 : 0))); }
  // the ends: the spiral's edge seen as a dark line, the fringe brushing out of the left end
  for (let y = cyr - 7; y < cyr + 7; y++) { img.px(3, y, VV[0]); img.px(50, y, VV[(y + 1) % 3 === 0 ? 0 : 2]); }
  for (let y = cyr - 6; y < cyr + 7; y += 2) { img.px(2, y, GB[1]); img.px(1, y + 1, GB[1]); img.px(1, y, GB[2]); }
  // the cords: three ties, each crossing the roll with a knot on top
  for (const x of [12, 27, 42]) { for (let y = cyr - 7; y < cyr + 7; y++) img.px(x, y, idx(RB, 1 + ((y >> 1) % 2) + (y < cyr - 3 ? 1 : 0))); grid(img, x - 1, cyr - 8, ['aba'], { a: RB[2], b: RB[3] }); }
  // the short rug leant up against the right end at a slant
  for (let k = 0; k < 24; k++) { const x0 = 51 + Math.round(k * 0.3), y = yb - k; for (let i = 0; i < 7; i++) { const u = (i + 0.5) / 7; let t = 1 + (u < 0.15 ? -1 : u < 0.4 ? 0 : u < 0.75 ? 1 : u < 0.9 ? 2 : 0); if ((k + i) % 6 === 0 && u > 0.2 && u < 0.8) t -= 1; img.px(x0 + i, y, idx(RG, t + 1)); } }
  for (let i = 0; i < 7; i++) img.px(58 + i - 1, yb - 24, RG[1]); for (let i = 0; i < 7; i += 2) img.px(58 + i - 1, yb - 25, GB[1]);
  return []; });

export const ITEMS = [
  item('sf_hand_mirrors', 'hand mirrors on a side table', handMirrors),
  item('sf_silverer_stand', 'the silverer\'s leaf cushion', silvererStand),
  item('sf_silver_urn', 'a silver urn in mourning', silverUrn),
  item('sf_footstool', 'a velvet footstool', footstool),
  item('sf_crystal_ball', 'a dull crystal ball on a claw stand', crystalBall),
  item('sf_cold_brazier', 'a cold silver brazier', coldBrazier),
  item('sf_broken_baluster', 'a broken baluster', brokenBaluster),
  item('sf_chandelier_arm', 'a fallen chandelier arm', chandelierArm),
  item('sf_rolled_carpet', 'a rolled carpet', rolledCarpet),
];
