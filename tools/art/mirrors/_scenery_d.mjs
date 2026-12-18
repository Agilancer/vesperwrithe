// The Gallery of Mirrors scenery, FLOOR builder, part d (roster in _scenery_a.mjs): water, mourning and the silverers' stores.
import * as LK from './_large_kit.mjs';
import { mk, item, shape, cy, cH, bx, ba, box, post, beam, rod, curve, cord, ring, mirror, crack, frame, tarnish, drape, straw, shard, turnH, drop,
  on, off, run, grid, down, upc, H, cl, idx, lerp, Shape, render, Img,
  OL, DP, GL, MS, SK, ST, MB, IR, WD, BK, VV, MO, SV, LQ, CR, MR, LN, DL, HS, HI, ZH, HR, RB, RG, FB, DT, SH, RU, GB, SG, WT, EA } from './_scenery_kit.mjs';
import { ZOMBIE as Z } from '../palette.mjs';

// 28 a silver ewer in its basin: a jug-bellied ewer (a round belly, a narrow neck, a flared lip drawn out into a spout at the front, a
//    high looped handle behind) stood in a wide round basin on a ring foot; the basin's rim seen a little from above, the water inside it
//    dark and level; a linen towel folded over the rim at the right, hanging down the basin's face
const ewerBasin = () => mk(34, 34, (img) => {
  const yb = 33, bc = 16.5, ry = yb - 11, ex = 12.5;
  // the basin: its bowl curving in to the ring foot, the rim an ellipse with the water inside it behind the ewer
  shape(img, (s) => { s.turn(bc, [[ry, 15.5], [ry + 3, 14.5], [ry + 6, 11], [ry + 8, 6], [ry + 9, 4.5], [ry + 10, 6], [yb, 6.5]], 1); }, { 1: cy(SV, 2) });
  for (let y = ry - 3; y <= ry + 1; y++) for (let x = 0; x < img.w; x++) { const u = (x + 0.5 - bc) / 15.5, v = (y + 0.5 - (ry - 1)) / 2.6, d = Math.hypot(u, v); if (d > 1) continue;
    const inner = Math.hypot((x + 0.5 - bc) / 13.8, (y + 0.5 - (ry - 1)) / 1.7) < 1; img.px(x, y, inner ? (y < ry - 1 ? WT[1] : WT[2]) : idx(SV, (v < 0 ? 3 : 4) + (u > 0.5 ? 1 : 0) - (u < -0.6 ? 1 : 0))); }
  for (let i = -6; i <= 6; i++) on(img, Math.floor(bc) + i, ry + 3, i > 2 ? SV[4] : SV[3]);                      // a bead round the bowl
  // the ewer: its belly sunk a little in the water, the neck, the lip and the spout drawn out to the right
  shape(img, (s) => { s.turn(ex, [[3, 3.5], [5, 2.5], [8, 2], [10, 3.5], [13, 5.5], [16, 6], [19, 5.5], [ry - 1, 4.5]], 1); s.poly([[ex + 1, 2], [ex + 2.5, 7], [ex + 5, 4.5], [ex + 8, 1.5], [ex + 8, 0], [ex + 4, 1.5]], 1); }, { 1: cy(SV, 2) });
  for (let i = -3; i <= 3; i++) img.px(Math.floor(ex) + i, 3, idx(SV, i > 0 ? 4 : 3)); img.px(Math.floor(ex) + 7, 0, SV[5]);
  for (let i = -4; i <= 4; i++) on(img, Math.floor(ex) + i, 12, idx(SV, i > 1 ? 4 : 1));                       // the raised girdle round the belly
  for (const [x, y] of [[-4, 14], [-4, 15], [-5, 16], [-4, 18]]) on(img, Math.floor(ex) + x, y, SV[1]);         // tarnish on the shaded side
  for (let i = -3; i <= 3; i++) if (img.a(Math.floor(ex) + i, ry - 1)) img.px(Math.floor(ex) + i, ry - 1, i > 1 ? MS[2] : WT[3]); // the water line on it
  // the handle: a high loop from the neck back and down to the belly
  curve(img, [[ex - 2, 6], [ex - 7, 4], [ex - 9, 8], [ex - 8, 13], [ex - 5, 16]], SV, 3, 2);
  // the towel folded over the rim at the right, hanging down the basin's face
  for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) { if (j > 6 && i > 4 - (j - 7) * 2) continue; img.px(24 + i, ry - 1 + j, idx(LN, 1 + (i >= 4 ? 1 : 0) + (j === 0 ? 1 : 0) - (i === 1 && j > 1 ? 1 : 0))); }
  return []; });

// 29 a dark reflecting bowl: a wide basin cut from black stone on a short fat baluster foot and a square plinth; the water lies level a
//    pixel under the lip, black, one cool sheen row with the moon's broken reflection; a silver dipper hooked over the rim
const scryingBowl = () => mk(44, 32, (img) => {
  const yb = 31, cx = 21.5;
  box(img, 9, yb - 3, 26, 4, ST, 1);
  shape(img, (s) => s.turn(cx, [[13, 4], [15, 3.5], [18, 5.5], [21, 6], [24, 4.5], [26, 6], [28, 8]], 1), { 1: cy(ST, 1) });
  // the bowl: a wide shallow cup, its moulded lip lit, the underside in shade, a bead round its foot
  shape(img, (s) => s.poly([[1, 4], [42, 4], [41, 7], [37, 11], [30, 13], [13, 13], [6, 11], [2, 7]], 1), { 1: cH(DP, 3) });
  for (let i = 1; i < 43; i++) { img.px(i, 3, idx(ST, 3 + (i > 30 ? 1 : 0))); img.px(i, 4, ST[1]); }
  for (let i = 13; i < 31; i++) img.px(i, 13, i % 2 ? ST[2] : ST[1]);
  // the water, level and black, one sheen row with the moon's reflection broken across it
  for (let i = 2; i < 42; i++) img.px(i, 4, WT[0]);
  for (const [x, n] of [[8, 3], [16, 2], [27, 4], [34, 2]]) for (let k = 0; k < n; k++) img.px(x + k, 4, k === 1 ? MS[2] : MS[1]);
  img.px(28, 4, MO[0]); img.px(29, 4, MS[2]);
  // the dipper hooked over the left rim, its bowl hanging outside
  grid(img, 3, 0, ['.ab', 'a..', 'a..'], { a: SV[3], b: SV[4] }); for (let j = 3; j < 9; j++) img.px(3, j, SV[3]);
  shape(img, (s) => s.turn(3.5, [[9, 2], [11, 2.5], [12, 1.5]], 1), { 1: cy(SV, 3) });
  return []; });

// 30 a mourning wreath on an easel: a lacquer easel (two raked front legs, a back leg, a peg rail) holding a wreath of dried bay: leaves
//    in notched clusters grown along a twisted withy ring, dulled grey-green and brown; a big crape bow at its foot with two tails
const wreathEasel = () => mk(34, 62, (img) => {
  const yb = 61, cx = 16.5, cyw = 24;
  // the easel: the back leg first, then the two front legs meeting at the top, a cross rail, the peg ledge
  rod(img, 17, 4, 26, yb, LQ, 1, 2);
  rod(img, 15, 2, 6, yb, LQ, 2, 2); rod(img, 18, 2, 27, yb, LQ, 2, 2); box(img, 13, 1, 7, 2, LQ, 2, { hi: 1 });
  box(img, 6, 40, 22, 2, LQ, 2, { hi: 1 }); for (const x of [10, 23]) grid(img, x, 38, ['ab', 'ab'], { a: SV[2], b: SV[3] });
  // the wreath: leaves set along the ring all pointing one way round (as they were bound), each leaf a notched lozenge in three tones
  const LG = [Z.flesh[0], Z.flesh[1], RB[1], Z.flesh[2], RB[2], Z.flesh[3]];
  for (let k = 0; k < 34; k++) { const a = k / 34 * Math.PI * 2, r = 10.5 + (k % 3) * 0.8, x = cx + Math.cos(a) * r, y = cyw + Math.sin(a) * r * 1.02, ta = a + Math.PI / 2, dx = Math.cos(ta), dy = Math.sin(ta);
    const lit = Math.cos(a) * 0.6 - Math.sin(a) * 0.8, b = 2 + (lit > 0.3 ? 1 : lit < -0.4 ? -1 : 0) + ((k % 5) === 0 ? 1 : 0);
    for (let s = 0; s < 5; s++) { const w = s === 0 || s === 4 ? 0 : 1, X = x + dx * (s - 2), Y = y + dy * (s - 2); img.px(Math.round(X), Math.round(Y), idx(LG, b + (s === 1 ? 1 : 0)));
      if (w) { img.px(Math.round(X - dy), Math.round(Y + dx), idx(LG, b - 1)); if (s === 2) img.px(Math.round(X + dy), Math.round(Y - dx), idx(LG, b + 1)); } } }
  // the withy showing between the leaves on the inner edge, and a few dead leaves fallen at the easel's foot
  for (let k = 0; k < 40; k++) { const a = k / 40 * Math.PI * 2, x = Math.round(cx + Math.cos(a) * 8.5), y = Math.round(cyw + Math.sin(a) * 8.7); if (!img.a(x, y)) img.px(x, y, (k % 4) < 2 ? RB[1] : RB[0]); }
  for (const [x, y] of [[9, yb], [10, yb], [21, yb], [22, yb - 1], [23, yb]]) img.px(x, y, RB[1]);
  // the crape bow at the wreath's foot: two loops, a knot, two tails falling past the peg ledge
  grid(img, Math.floor(cx) - 6, 32, ['.abb...bba.', 'abccb.bccba', 'abcccdcccba', '.abbcdcbba.', '...abdba...', '...ab.ab...'], { a: CR[1], b: CR[2], c: CR[3], d: CR[5] });
  for (const [x0, x1] of [[cx - 2, cx - 6], [cx + 1, cx + 5]]) for (let j = 0; j < 14; j++) { const x = Math.round(lerp(x0, x1, j / 14)); img.px(x, 38 + j, idx(CR, 2 + (j % 4 === 0 ? 1 : 0))); img.px(x + 1, 38 + j, idx(CR, 3)); }
  return []; });

// 31 (round 1, LARGE builder: the stacked bolts merged into one mass) bolts of crape on a cutting trestle: a deal trestle table with three
//    rolls of black crape laid on it end-on, each its own size, their wound ends spiralling round a pale board core and lit on their upper
//    right; a length run off the top roll across the table and spilling over the table's edge in folds to the floor; a yard rule laid by
const crapeBolts = () => LK.mk(52, 52, (img) => { const { CR, idx, drape, H } = LK, yb = 51, ty = yb - 30;
  for (const [x, s] of [[6, -1], [44, 1]]) { rod(img, x, ty + 3, x + s * 4, yb, DL, 2, 3); }
  beam(img, 5, yb - 12, 42, 2, DL, 1, { grain: false });
  beam(img, 1, ty, 46, 3, DL, 2, { seed: 5 });
  // a roll end-on: the cloth wound round a pale board core in a spiral, the turns' edges dark, the end lit to its upper right
  const roll = (cx, cy, r, ph) => { for (let Y = Math.floor(cy - r); Y <= cy + r; Y++) for (let X = Math.floor(cx - r); X <= cx + r; X++) { const dx = X + 0.5 - cx, dy = Y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r) continue;
      if (d < 1.3) { img.px(X, Y, d < 0.8 ? DL[1] : DL[3]); continue; }
      const a = (Math.atan2(dy, dx) / (Math.PI * 2) + 1 + ph) % 1, turn = ((d - 1.3 - a * 1.9) % 1.9 + 1.9) % 1.9, lit = (dx * 0.6 - dy * 0.8) / d;
      let t = 3 + (lit > 0.4 ? 1 : lit < -0.4 ? -1 : 0); if (turn < 0.55) t = 1; if (d > r - 0.8) t = Math.min(t, 2); img.px(X, Y, idx(CR, t)); } };
  roll(12, ty - 6.5, 6.5, 0.1); roll(26, ty - 5.5, 5.5, 0.6); roll(19, ty - 16, 5.5, 0.35);
  // the length run off the top roll's crown, across the table's top and over its right-hand edge, falling in folds to its cut end
  for (let X = 23; X <= 33; X++) { const Y = Math.round(ty - 20 + (X - 23) * 1.9); for (let j = 0; j < 2; j++) if (Y + j < ty) img.px(X, Y + j, idx(CR, j === 0 ? 4 : 2)); }
  for (let X = 32; X <= 46; X++) { img.px(X, ty - 1, CR[X > 40 ? 4 : 3]); img.px(X, ty - 2, CR[2]); }
  drape(img, 44, 51, (X) => ty - 2 + (X - 44) * 0.6, (X) => yb - 1 - (X > 49 ? 2 : 0) + (H(X, 1, 3) > 0.6 ? -1 : 0), [[46, ty - 3, 4, 1]], CR, 3, { seed: 9 });
  for (let X = 40; X < 52; X++) if (!img.a(X, yb)) { if (X > 41) img.px(X, yb, CR[1]); }
  for (let i = 2; i < 20; i++) img.px(i, ty - 1, idx(DL, 3 + (i > 16 ? 1 : 0)));                                                   // the yard rule
  return []; });

// 32 (round 1, LARGE builder: the one laid on its side read as a cannon; now both stand) the silverers' quicksilver: two wrought-iron
//    mercury flasks standing (heavy bottles, a domed shoulder, a forged girth seam each at its own height), the taller with its screw plug
//    in, the shorter unstoppered, its plug on the floor at its foot; a long iron ladle leant against the taller
const mercuryFlasks = () => mk(40, 30, (img) => {
  const yb = 29;
  shape(img, (s) => s.turn(9, [[4, 1.5], [6, 2], [7, 4], [9, 5.5], [11, 6], [yb - 1, 6], [yb, 5.5]], 1), { 1: cy(IR, 2) });
  for (let i = 3; i < 15; i++) { if (!img.a(i, 18)) continue; img.px(i, 18, idx(IR, 1)); img.px(i, 19, idx(IR, 3 + (i > 10 ? 1 : 0))); }
  grid(img, 7, 1, ['abbc', '.dd.'], { a: IR[3], b: IR[4], c: IR[2], d: IR[1] });
  for (const [x, y] of [[12, 10], [13, 11], [12, 12]]) on(img, x, y, RU[1]);                                     // a rust bloom where a drip stood
  rod(img, 1, 3, 3, yb - 3, IR, 3, 1); shape(img, (s) => s.turn(3.5, [[yb - 3, 2.5], [yb - 1, 2.5], [yb, 1.5]], 1), { 1: cy(IR, 3) });
  // the shorter flask, standing, its neck open, a dark mouth; its girth seam lower; the plug on the floor at its foot
  shape(img, (s) => s.turn(27, [[6, 2.2], [7, 2.2], [8, 1.5], [10, 1.5], [11, 3], [13, 4.8], [15, 5.5], [yb - 1, 5.5], [yb, 5]], 1), { 1: cy(IR, 2) });
  for (let i = 21; i < 34; i++) { if (!img.a(i, 22)) continue; img.px(i, 22, idx(IR, 1)); img.px(i, 23, idx(IR, 3 + (i > 29 ? 1 : 0))); }
  img.px(26, 6, DP[0]); img.px(27, 6, DP[0]); img.px(28, 6, IR[3]); img.px(25, 6, IR[2]);
  grid(img, 35, yb - 2, ['abbc', 'dddd', '.ee.'], { a: IR[3], b: IR[4], c: IR[2], d: IR[2], e: IR[1] });
  for (const [x, y] of [[30, 16], [31, 17]]) on(img, x, y, RU[1]);
  return []; });

// 33 a gallery lantern let down: a hexagonal hall lantern lowered for cleaning, set on two blocks (its pendant finial between them): three of
//    its six faces seen (the middle full, the sides foreshortened), silver ribs, smoked-glass panes with the mirror plate at its back
//    showing through, a domed crown with a smoke-bell and the suspension ring; cold (its candle gone); its chain coiled on the floor beside
const lanternDown = () => mk(36, 48, (img) => {
  const yb = 47, cx = 13;
  box(img, 3, yb - 3, 5, 4, DL, 2); box(img, 18, yb - 3, 5, 4, DL, 2);
  shape(img, (s) => s.turn(cx, [[yb - 6, 1.5], [yb - 4, 2.5], [yb - 1, 1]], 1), { 1: cy(SV, 2) });
  // the base ring and the crown, a domed roof with the smoke-bell and the ring on top
  shape(img, (s) => { s.turn(cx, [[yb - 9, 10], [yb - 7, 9], [yb - 6, 5]], 1); s.turn(cx, [[9, 3], [10, 8], [12, 10], [14, 11]], 2); s.turn(cx, [[5, 2], [7, 3], [9, 3]], 3); }, { 1: cH(SV, 2), 2: cH(SV, 2), 3: cy(SV, 3) });
  ring(img, cx, 2.5, 2.5, 2.5, 1, SV, 3, { bead: false });
  // the body between: three faces, the middle full, the sides narrow; panes of smoked glass framed by ribs
  const y0 = 14, y1 = yb - 10;
  for (let j = y0; j <= y1; j++) for (let i = cx - 10; i <= cx + 9; i++) { const side = i < cx - 5 ? -1 : i > cx + 4 ? 1 : 0;
    let c = side ? (side < 0 ? SK[2] : SK[3]) : SK[3]; if ((j - y0) < 4 && side >= 0 && i > cx - 2) c = MS[1];
    img.px(i, j, c); }
  // the mirror plate at the back, seen through the middle panes as a dim, flipped band
  for (let i = cx - 4; i <= cx + 3; i++) { img.px(i, y0 + 7, MS[0]); img.px(i, y0 + 8, MS[0]); }
  for (let j = y0 + 2; j < y1 - 2; j++) img.px(cx + 2, j, j < y0 + 12 ? MS[2] : MS[1]);                      // the sheen on the front pane
  // ribs at the corners and a mid rail, silver
  for (const [x, t] of [[cx - 10, 2], [cx - 5, 2], [cx + 4, 4], [cx + 9, 3]]) for (let j = y0; j <= y1; j++) img.px(x, j, SV[t]);
  for (let i = cx - 10; i <= cx + 9; i++) { img.px(i, y0 + 12, idx(SV, i > cx + 4 ? 3 : 2)); img.px(i, y0, idx(SV, 3)); }
  // the empty candle socket inside, dark, on its bracket
  for (let j = y1 - 5; j <= y1; j++) img.px(cx - 1, j, IR[2]); box(img, cx - 2, y1 - 7, 3, 2, IR, 2, { hi: 1 });
  // the chain coiled on the floor beside it: links in loose overlapping turns, lit on top
  for (let k = 0; k < 3; k++) for (let i = 0; i < 11 - k * 2; i += 2) { const x = 24 + k + i, y = yb - k * 2; img.px(x, y, SV[(i + k) % 4 === 0 ? 4 : 3]); img.px(x + 1, y, SV[2]); img.px(x, y - 1, SV[2]); }
  for (let k = 0; k < 9; k++) { const x = 23 + Math.round(Math.sin(k / 9 * Math.PI) * 3) + (k > 4 ? 2 : 0), y = yb - 6 + Math.round(k * 0.6); if (k % 2) { img.px(x, y, SV[3]); img.px(x + 1, y, SV[2]); } else { img.px(x, y, SV[4]); img.px(x, y + 1, SV[2]); } }
  return []; });

export const ITEMS = [
  item('sf_ewer_basin', 'a silver ewer in its basin', ewerBasin),
  item('sf_scrying_bowl', 'a dark reflecting bowl', scryingBowl),
  item('sf_wreath_easel', 'a mourning wreath on an easel', wreathEasel),
  item('sf_crape_bolts', 'bolts of crape on a cutting trestle', crapeBolts),
  item('sf_mercury_flasks', 'the silverers\' quicksilver', mercuryFlasks),
  item('sf_lantern_down', 'a gallery lantern let down', lanternDown),
];
