// The Ossuary Catacombs' extras, part e: the open loculi (each laid once on a wall, each with its own dead) and the lucernarium's mouth
// (placed once in a vault: the shaft's mouth cut up through the soffit, its grate, no beam baked under it).
//   ex_open_loculus_a     60 x 22  an adult's loculus broken open: the skeleton laid out on its back, the skull rolled to face us, shroud
//                                  rags over the legs and one hanging over the lip, the closing tiles broken to a stub at the feet
//   ex_open_loculus_b     54 x 20  a robbed loculus: the bones swept into a heap at the head end, a skull on top, two long bones dragged out,
//                                  its marble closing slab cracked and broken to its right third, the broken corner fallen on the lip; a clay
//                                  lamp pressed into a daub of mortar beside it (a mourner's token)
//   ex_lucernarium_mouth  52 x 36  the mouth of a light shaft seen in the vault: the tufa soffit cut through, the jambs splayed out toward the
//                                  room (the west splay lit, a cool catch on its arris), an iron grate set a few px up the shaft silhouetted
//                                  against the paler shaft above, the moon only as thin bands on the shaft's upper walls; lime drips on the lip
import { Img, ex, hl, vl, rc, H, cl, idx, tufa, longBone, boneCurve, ivorySkull, knob, KNOB, boneGrid, IV, TF, DP, DT, PL, CY, I, ST, MO, RU, lamp, line } from './_extras_kit.mjs';

// ---- a loculus cut in the tufa: the opening (x0, y0, w, h) in a narrow ragged margin of the wall round it (1..2 px, eaten in 2 px lobes so it
// lies on any tufa wall without a frame); the lintel's shadow along the top, the west jamb lit (it faces the light), the east jamb dark, the
// niche's floor seen as a lit front arris over a receding strip; the back wall deep. Returns the floor line (the row the dead lie on)
function niche(img, x0, y0, w, h, seed) { const W = img.w, Hh = img.h, x1 = x0 + w - 1, y1 = y0 + h - 1;
  tufa(img, 0, 0, W, Hh, { b: 4, seed, band: 7, round: 0, top: false, foot: false, strokes: false });
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { const dx = x < x0 ? x0 - x : x > x1 ? x - x1 : 0, dy = y < y0 ? y0 - y : y > y1 ? y - y1 : 0;
    const reach = 1 + Math.floor(H(x >> 1, y >> 1, seed + 4) * 1.9) + (y > y1 ? 1 : 0); if (dx + dy > reach) img.px(x, y, 0); }
  // the cut's arrises: the lit lip under the sill (the floor's front edge, catching the light), the east side a step lit, a dark rim over the lintel
  for (let x = x0 - 1; x <= x1 + 1; x++) { if (img.a(x, y1 + 1)) img.px(x, y1 + 1, TF[6]); if (img.a(x, y1 + 2)) img.px(x, y1 + 2, TF[3]); if (img.a(x, y0 - 1)) img.px(x, y0 - 1, TF[2]); }
  for (let y = y0; y <= y1 + 1; y++) if (img.a(x1 + 1, y)) img.px(x1 + 1, y, TF[5]);
  // inside: the deep back wall (2 px clusters a step lighter low on the left, where the lip throws a little light back)
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const lo = y > y0 + h * 0.55 && x < x0 + w * 0.6 && H(x >> 1, y >> 1, seed + 9) > 0.55; img.px(x, y, lo ? DP[2] : DP[1]); }
  hl(img, x0, y0, w, DP[0]); hl(img, x0 + 2, y0 + 1, w - 3, DP[0]);                                      // the lintel's shadow
  for (let y = y0 + 1; y <= y1; y++) { img.px(x0, y, TF[y < y0 + 3 ? 3 : 5]); img.px(x0 + 1, y, y < y0 + 3 ? DP[1] : TF[4]); }   // the west jamb, lit
  for (let y = y0; y <= y1; y++) img.px(x1, y, TF[2]);                                                    // the east jamb, in shade
  hl(img, x0 + 1, y1, w - 2, TF[6]); hl(img, x0 + 2, y1 - 1, w - 4, TF[3]);                                // the floor: lit arris, the strip behind it
  return y1 - 1; }
// a bone as a line of pixels (a rib, a finger): the lit part where it faces up
const pts = (img, list, c) => { for (const [x, y] of list) img.px(x, y, c); };

// ---- A: the skeleton laid out (head to the left): the skull rolled to face us, the spine along the floor, the ribs a cage of hooked arcs
// (each rising from the spine and bending toward the feet at the top, dark between), the forearm laid across to the hands on the pelvis, the
// near leg straight (femur, knee, shin), the far one a darker line behind; shroud rags over the shins, one hanging over the lip, a rotted
// scrap under the ribs; the closing tiles (roof tiles set on edge) broken to an angular stub across the feet
function loculusA(img) { const x0 = 4, y0 = 4, w = 52, h = 14, fl = niche(img, x0, y0, w, h, 21);
  for (let x = 15; x < 31; x += 2) { img.px(x, fl - 1, IV[3]); img.px(x + 1, fl - 1, IV[2]); }                  // the spine
  for (let x = 17; x < 27; x++) if (H(x >> 1, 1, 3) > 0.35) img.px(x, fl, PL[0]);                             // a rotted scrap of the shroud
  const RIB = [6, 6, 6, 5, 4];
  for (let k = 0; k < RIB.length; k++) { const xs = 16 + k * 3, ht = RIB[k];
    for (let t = 2; t < ht; t++) img.px(xs, fl - t, t > ht - 2 ? IV[4] : IV[3]); img.px(xs + 1, fl - ht, IV[4]); img.px(xs + 2, fl - ht, k < 3 ? IV[5] : IV[4]); img.px(xs + 1, fl - ht + 1, IV[2]); }
  line(img, 26, fl - 2, 32, fl - 4, IV[4]); line(img, 27, fl - 2, 32, fl - 3, IV[2]);                        // the forearm, down across the hip
  boneGrid(img, ['..soxx.', '.sohkxx', 'sooksox', '.ssoos.'], 31, fl - 4, { R: IV, d: -1 });                // the pelvis
  pts(img, [[33, fl - 5], [34, fl - 5]], IV[5]);                                                           // the hands folded on it
  line(img, 38, fl - 1, 52, fl - 1, IV[2]);                                                                // the far leg, behind
  longBone(img, 38, fl - 2.5, 45, fl - 2.5, { b: 3, w: 2, R: IV }); longBone(img, 47, fl - 2.5, 52, fl - 2.5, { b: 3, w: 2, R: IV });
  ivorySkull(img, 6, fl - 8, 3, -1);
  // the shroud: grey linen rags over the shins (a lit top, folds), a torn edge, a strip hanging over the lip
  for (let x = 41; x < 48; x++) { const top = fl - 4 - (x > 42 && x < 46 ? 1 : 0); for (let y = top; y <= fl - 1; y++) img.px(x, y, y === top ? PL[3] : x === 44 ? PL[0] : PL[1]); }
  pts(img, [[40, fl - 2], [40, fl - 1], [48, fl - 3]], PL[1]);
  for (let j = 0; j < 6; j++) { const x = 44 + (j > 3 ? 1 : 0); img.px(x, fl + 2 + j, j < 1 ? PL[3] : PL[1]); if (j < 4) img.px(x + 1, fl + 2 + j, j < 3 ? PL[0] : PL[1]); }
  // the closing tiles: two roof tiles on edge across the feet end, broken to an angular stub (each step a fresh lit break), a mortar joint
  const brk = [3, 5, 7, 7, 4, 4, 6, 8, 8, 5];
  for (let i = 0; i < brk.length; i++) { const x = x0 + w - 2 - brk.length + i, top = fl + 2 - brk[i];
    for (let y = top; y <= fl + 2; y++) img.px(x, y, i === 4 ? PL[1] : y === top || (y === top + 1 && brk[i + 1] < brk[i]) ? CY[4] : y >= fl + 1 ? CY[1] : i === 0 || i === 5 ? CY[2] : CY[3]); }
  pts(img, [[30, fl + 3], [31, fl + 3]], CY[3]); pts(img, [[31, fl + 2]], CY[4]); }                      // a shard of tile fallen on the lip

// ---- B: robbed: the bones swept into a heap at the head end, a skull with a broken crown on top, two long bones dragged toward the middle;
// the marble slab that closed it cracked and broken off to its east third (its broken edge stepping down in fresh lit breaks), the broken
// corner fallen against the lip; a clay lamp pressed into a daub of mortar on the wall beside the opening (a mourner's token, unlit)
function loculusB(img) { const x0 = 13, y0 = 4, w = 38, h = 13, fl = niche(img, x0, y0, w, h, 33);
  const hp = [[0, 2], [4, 0], [9, 1], [2, 4], [7, 3]];
  for (let k = 0; k < hp.length; k++) { const [dx, kind] = hp[k], g = KNOB[kind], yy = k < 3 ? fl - g.length + 1 : fl - g.length - 2; boneGrid(img, g, x0 + 2 + dx, yy, { R: IV, d: k < 3 ? -2 : -1, dim: true }); }
  ivorySkull(img, x0 + 5, fl - 11, 4, -1);
  longBone(img, x0 + 13, fl - 1.5, x0 + 23, fl - 1, { b: 3, w: 2, R: IV }); line(img, x0 + 15, fl - 4, x0 + 21, fl - 3, IV[3]);
  // the slab's stub: pale marble standing in the front plane, its broken edge stepping down to the west; veins in 2 px clusters; a crack
  const sx = x0 + w - 13, top = [10, 9, 9, 7, 6, 6, 4, 3, 3, 2, 1, 1, 1];
  for (let i = 0; i < top.length; i++) { const t0 = y0 + top[i]; for (let y = t0; y <= fl + 1; y++) { let c = y === fl + 1 ? PL[1] : y === t0 ? (i < 9 ? PL[4] : PL[5]) : i === top.length - 1 ? PL[4] : i === 0 ? PL[1] : PL[3];
    if (y > t0 && y < fl + 1 && i > 0 && i < top.length - 1 && H(i >> 1, y >> 1, 35) > 0.8) c = PL[4]; img.px(sx + i, y, c); } }
  pts(img, [[sx + 8, y0 + 4], [sx + 8, y0 + 5], [sx + 7, y0 + 6], [sx + 7, y0 + 7], [sx + 8, y0 + 8], [sx + 8, y0 + 9]], PL[1]);
  pts(img, [[x0 + 20, fl + 1], [x0 + 22, fl + 1], [x0 + 22, fl]], PL[3]); pts(img, [[x0 + 21, fl + 1], [x0 + 21, fl]], PL[4]); pts(img, [[x0 + 20, fl + 2], [x0 + 21, fl + 2], [x0 + 22, fl + 2]], PL[1]);
  // the mortar daub with the lamp pressed into it, left of the opening
  for (let y = 8; y < 14; y++) for (let x = 1; x < 11; x++) { const u = (x - 5.5) / 5, v = (y - 11) / 3; if (u * u + v * v <= 1 + (H(x >> 1, y >> 1, 5) - 0.5) * 0.5) img.px(x, y, v < -0.4 ? PL[3] : PL[1]); }
  lamp(img, 1, 12, { dir: 1, lit: false, b: 3 }); }

// ---- the lucernarium's mouth, cut up through the soffit (only the cut is painted: the vault it is laid on shows round it). Above, the straight
// shaft: its far wall paler toward the sky, the moon in two thin cool bands on its upper wall; its west face (the moon falls on it) lit, the
// east face dark. The grate a few px up, seen from below: a near rail and a far rail with the bars between, set into sockets in the rock,
// rust run from the west socket. Under it the mouth splays out to the room, the west splay a step lit with a cool catch at its head, the east
// one dark; the hollow between them dim. The lip a rounded arris lit on the west, lime drips hanging from it. Its lip is 31 px under its top
// (two tiles: set it where the soffit is two tiles deep)
function lucernariumMouth(img) { const sx0 = 18, sx1 = 31, gy = 14, my = 31;
  const jag = (y, s) => (H(y >> 1, s, 45) > 0.6 ? 1 : 0), left = (y) => y <= gy + 1 ? sx0 : Math.round(sx0 - (y - gy - 1) * 0.5) - jag(y, 1), right = (y) => y <= gy + 1 ? sx1 : Math.round(sx1 + (y - gy - 1) * 0.5) + jag(y, 2);
  // the far wall above the grate: pick-cut tufa, palest toward the sky; under the grate the mouth's hollow, deep (the vault's shade)
  const tf = new Img(img.w, img.h); tufa(tf, 0, 0, img.w, img.h, { b: 4, seed: 41, band: 6, round: 0, top: false, foot: false, pits: 60 });
  for (let y = 0; y < my; y++) for (let x = left(y); x <= right(y); x++) { if (y > gy + 1) { const e = Math.min(x - left(y), right(y) - x); img.px(x, y, y < gy + 5 || e < 2 || H(x >> 1, y >> 1, 44) < 0.75 ? TF[1] : TF[2]); continue; }
    const d = y < 5 ? 3 : y < 10 ? 2 : 1; img.px(x, y, idx(TF, Math.min(7, TF.indexOf(tf.get(x, y)) + d))); }
  // the moon: thin cool bands down the shaft's upper walls (the west face and a sliver on the far wall beside it), a pale catch at the top
  for (let y = 0; y < 6; y++) img.px(sx0, y, y < 2 ? ST[5] : ST[4]); for (let y = 0; y < 3; y++) img.px(sx0 + 5, y, ST[4]);
  // the shaft's faces in section: the west lit (cool at the top, where the moon falls), the east dark
  for (let y = 0; y <= gy + 1; y++) { img.px(sx0 - 1, y, y < 10 ? ST[4] : TF[6]); img.px(sx0 - 2, y, TF[4]); img.px(sx1 + 1, y, TF[2]); img.px(sx1 + 2, y, TF[1]); }
  // the splays: 3 px of face each, the west a step lit (a cool catch at its head under the grate), the east in shade
  for (let y = gy + 2; y < my; y++) { const l = left(y), r = right(y);
    for (let i = 0; i < 3; i++) { img.px(l - 1 - i, y, i === 0 ? (y < gy + 6 ? ST[4] : TF[6]) : TF[5 - i]); img.px(r + 1 + i, y, i === 0 ? TF[3] : TF[2 - (i >> 1)]); } }
  // the lip: the rounded arris where the mouth meets the soffit, lit on the west, dark under the east, tapering out into the vault
  const lx0 = left(my - 1) - 7, lx1 = right(my - 1) + 7;
  for (let x = lx0; x <= lx1; x++) { const u = (x - lx0) / (lx1 - lx0), e = Math.min(x - lx0, lx1 - x); img.px(x, my, u < 0.5 ? TF[6] : TF[4]); if (e > 1) img.px(x, my + 1, u < 0.5 ? TF[4] : TF[2]); if (e > 3) img.px(x, my - 1, u < 0.5 ? TF[5] : TF[3]); }
  for (let x = lx0 + 2; x < left(my - 1) - 3; x++) img.px(x, my - 1, TF[5]); for (let x = right(my - 1) + 4; x < lx1 - 2; x++) img.px(x, my - 1, TF[3]);
  for (const [x, n] of [[lx0 + 6, 4], [lx0 + 10, 2], [lx1 - 7, 3]]) for (let j = 0; j < n; j++) { img.px(x, my + 1 + j, j < n - 1 ? PL[4] : PL[3]); if (j < n - 2) img.px(x + 1, my + 1 + j, PL[3]); }
  // the grate: an iron lattice seen from below: the far rail high, the near rail at the splay's head (lit on top), the bars between leaning in
  hl(img, sx0, gy - 2, sx1 - sx0 + 1, I[1]); hl(img, sx0 - 2, gy, sx1 - sx0 + 5, I[3]); hl(img, sx0 - 2, gy + 1, sx1 - sx0 + 5, I[1]);
  for (let x = sx0 + 1; x < sx1; x += 3) img.px(x, gy - 1, I[1]);
  for (const x of [sx0 - 3, sx1 + 3]) { img.px(x, gy, I[1]); img.px(x, gy + 1, DT[0]); }
  for (let j = 0; j < 6; j++) img.px(sx0 - 3 - Math.round(j * 0.62), gy + 2 + j, j < 2 ? RU[2] : RU[1]); }

export const ITEMS = [
  ex('ex_open_loculus_a', 'An open loculus (laid once on a wall): an adult\u2019s niche cut in the tufa and broken open, the skeleton laid out on its back with the skull rolled to face us, shroud rags over the shins and one hanging over the lit lip, the closing tiles broken to a jagged stub across the feet', 'wall', 60, 22, loculusA, { ol: false }),
  ex('ex_open_loculus_b', 'A robbed loculus (laid once on a wall): the bones swept into a heap at the head end with a broken skull on top and two long bones dragged out, the marble slab that closed it cracked and broken to its east third in stepped breaks, its corner fallen on the lit lip; a clay lamp pressed into a daub of mortar beside it', 'wall', 54, 20, loculusB, { ol: false }),
  ex('ex_lucernarium_mouth', 'The mouth of a lucernarium (placed once in a vault): the tufa soffit cut through, the jambs splayed out toward the room (the west splay lit), an iron grate a few px up the shaft dark against the paler shaft above, the moon only as two thin bands on the shaft\u2019s upper wall (no beam), lime drips on the lip; its lip 31 px under its top, for a soffit two tiles deep', 'ceil', 52, 36, lucernariumMouth, { ol: false }),
];
