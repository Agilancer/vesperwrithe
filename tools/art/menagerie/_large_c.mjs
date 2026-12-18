// The Menagerie, LARGE builder, part C (roster in _large_a.mjs):
//  lg_muzzle_rack      floor 80x116   the keepers' muzzle-and-chain rack: an oak post with a turned knob in a gritstone socket, an arm
//                                     through it on two knee braces with stop pegs at its ends; hung from it a heavy chain in a loop, a
//                                     leather basket muzzle and an iron bear muzzle on hooks, a lead chain with its snap hook; a coiled
//                                     leather lunge line on a peg lower down. Story: a basket muzzle bitten through, thrown at the foot.
//  lg_broken_door      floor 104x88   a cage door torn from its hinges: the gritstone jamb pier it hung on (8 px courses), its upper
//                                     pintle ripped out of the stone with a rust bleed, the lower one still leaded in; the door (a flat-iron
//                                     frame, a mid rail, five round bars) fallen against the pier, two bars bowed apart by a beast's
//                                     claws, the hinge straps snapped. Story: the hasp's padlock still locked.
import { mk, lg, hl, vl, rc, on, clr, shade, dk, box, line, poly, atAngle, grain, timber, strut, barV, barH, strap, strapV, rivet, ring, rustRun, chain, hook,
  rope, swag, moved, wicker, net, grit, joint, claws, gnaw, straw, strew, step, H, cl, idx, lerp, cylTone,
  GS, WD, I, RU, ST, RP, OC, LT, BZ, DG, WS, SD, DP, WT, E, Z, Img, Shape, render } from './_large_kit.mjs';

// ---------------------------------------------------------------- the muzzle rack
// a basket muzzle hung by its head strap from (cx, y): a stiff rim band, straps running down to a rounded nose cap, two hoops round
// it, open between the straps; R the ramp (leather or iron), w x h its body
function muzzle(img, cx, y, w, h, R, o = {}) { const b = o.b ?? 3, x0 = Math.round(cx - w / 2), top = y + (o.loop ?? 6);
  // the head strap: a loop up to the hook, a buckle on its east leg
  for (let j = 0; j <= top - y; j++) { const dx = Math.round((top - y - j) * 0.5 * 0) ; const span = Math.round((j / (top - y)) * (w / 2 - 1)); img.px(cx - span, y + j, LT[2]); img.px(cx + span, y + j, LT[3]); }
  rc(img, cx + Math.round(w / 4) - 1, y + Math.round((top - y) / 2), 2, 2, I[4]); img.px(cx + Math.round(w / 4), y + Math.round((top - y) / 2) + 1, I[2]);
  for (let j = 0; j < h; j++) { const v = j / h, hw = (w / 2) * (v < 0.75 ? 1 : Math.sqrt(1 - ((v - 0.75) / 0.25) ** 2) * 0.9 + 0.1), a0 = Math.round(cx - hw), a1 = Math.round(cx + hw);
    for (let x = a0; x < a1; x++) { const i = x - a0, rim = j < 2, hoop = j === Math.round(h * 0.38) || j === Math.round(h * 0.68), cap = v > 0.82, strapX = (x - x0) % 3 === 0 || x === a1 - 1 || x === a0;
      if (!(rim || hoop || cap || strapX)) continue; const u = (x - a0 + 0.5) / (a1 - a0); img.px(x, top + j, idx(R, b + (rim && j === 0 ? 1 : 0) + (u > 0.7 ? 1 : u < 0.25 ? -1 : 0) - (cap && !rim ? 0 : 0))); } }
  if (o.rivets) for (const yy of [Math.round(h * 0.38), Math.round(h * 0.68)]) for (let x = x0 + 3; x < x0 + w - 1; x += 3) img.px(x, top + yy, I[4]); }
const muzzleRack = () => mk(80, 116, (img) => {
  const yb = 115, px = 35, pw = 10, armY = 22;
  grit(img, 25, yb - 11, 30, 12, { seed: 31, b: 4, chips: { tl: 2, tr: 1 } }); joint(img, 39, yb - 5, 5, true);
  timber(img, px, 12, pw, yb - 11 - 12, { seed: 32, b: 3, checks: 3, knots: 1, wear: [[40, 56]] });
  for (const x of [px - 2, px + pw]) { rc(img, x, yb - 13, 2, 3, I[2]); img.px(x + 1, yb - 13, I[4]); }
  // the knob: a turned ball of oak on a neck, an iron ferrule
  { const sh = new Shape(img.w, img.h); sh.turn(px + pw / 2, [[2, 2], [3, 3.5], [5, 4.5], [7, 4.5], [8, 3], [9, 2.5], [10, 3]], 1); render(img, sh, { 1: { R: WD, b: 3, mode: 'cyl' } }); }
  box(img, px - 1, 10, pw + 2, 3, I, 2, { hi: 2 });
  // the arm through the post, stop pegs at its ends, knee braces under it
  timber(img, 6, armY, 68, 5, { seed: 33, b: 3, hi: 2, checks: 1, knots: 1, end: 1 }); vl(img, 6, armY, 5, WD[1]);
  for (const x of [7, 70]) { rc(img, x, armY - 4, 3, 4, WD[3]); img.px(x + 2, armY - 4, WD[4]); img.px(x, armY - 4, WD[2]); }
  strut(img, px, armY + 22, 18, armY + 5, 4, { seed: 34, b: 2 }); strut(img, px + pw, armY + 22, 62, armY + 5, 4, { seed: 35, b: 3 });
  shade(img, px, armY + 5, pw, 2, -1);
  // a heavy chain thrown over the arm's west end and hanging in a loop
  chain(img, 10, armY + 5, 16, armY + 5, { s: 6, sag: 40 });
  // the leather basket muzzle and the iron bear muzzle on their hooks
  for (const x of [26, 55]) { vl(img, x, armY + 5, 2, I[2]); img.px(x + 1, armY + 6, I[3]); img.px(x - 1, armY + 7, I[3]); }
  muzzle(img, 26, armY + 7, 11, 15, LT, { b: 3 }); muzzle(img, 55, armY + 7, 13, 17, I, { b: 2, rivets: true, loop: 5 });
  // the lead chain on the east peg with its snap hook, the leather handle loop at its head
  for (let j = 0; j < 6; j++) { img.px(67 - Math.round(Math.sin(j / 5 * Math.PI) * 2), armY + 5 + j, LT[3]); img.px(69 + Math.round(Math.sin(j / 5 * Math.PI) * 1), armY + 5 + j, LT[2]); }
  chain(img, 68, armY + 11, 68, armY + 46, { s: 4 }); vl(img, 68, armY + 46, 4, I[3]); vl(img, 67, armY + 47, 3, I[1]); img.px(69, armY + 50, I[4]); img.px(68, armY + 51, I[3]); img.px(67, armY + 50, I[2]);
  // a coiled leather lunge line on a peg on the post's face
  box(img, px + pw, 58, 4, 2, WD, 3, { hi: 1 });
  for (const [dx, h, w] of [[0, 16, 7], [2, 19, 8], [-1, 14, 6]]) { for (let a = 0; a < Math.PI * 2; a += 0.05) { const x = Math.round(px + pw + 2 + dx + Math.sin(a) * w / 2), y = Math.round(60 + (1 - Math.cos(a)) * h / 2); if (y < 60) continue; img.px(x, y, Math.sin(a) > 0.2 ? LT[4] : LT[2]); img.px(x, y + 1, LT[2]); } }
  // the bitten muzzle thrown at the foot: its basket torn open, straps splayed on the floor
  // the bitten muzzle at the foot, lying on its side: the rim band and head strap west, the straps running east to where the nose end
  // was bitten through, two strap ends sprung up from the tear
  { const x0 = 57, y0 = yb - 8; for (let j = 0; j < 9; j++) { img.px(x0, y0 + j, LT[2]); img.px(x0 + 1, y0 + j, LT[3]); }
    for (const [dy, L] of [[0, 11], [3, 9], [6, 12], [8, 10]]) for (let i = 2; i < L; i++) img.px(x0 + i, y0 + dy + (i > 7 && dy === 0 ? 1 : 0), LT[dy === 0 ? 3 : 2]);
    for (let j = 0; j < 9; j++) img.px(x0 + 6, y0 + j, LT[j < 2 ? 3 : 1]);
    for (const [x, y, d] of [[x0 + 11, y0 - 1, 1], [x0 + 12, y0 + 5, 1]]) { for (let k = 0; k < 4; k++) img.px(x + Math.round(k * 0.6 * d), y - k, LT[k < 2 ? 2 : 3]); }
    for (let k = 0; k < 6; k++) { img.px(x0 - 1 - k, y0 + 2 + Math.round(k * 0.9), LT[2]); } rc(img, x0 - 4, y0 + 4, 2, 2, I[4]); img.px(x0 - 3, y0 + 5, I[2]); }
  claws(img, px + 4, yb - 46, { n: 3, len: 12, gap: 3, ang: 1.42, fan: 0.03, lip: WD[5], seed: 36, curve: 0.03, w2: false });
  straw(img, 4, 24, yb, 4, { seed: 37, proud: 2 }); strew(img, 70, 79, yb, 2, 38);
});

// ---------------------------------------------------------------- the broken cage door
const brokenDoor = () => mk(104, 88, (img) => {
  const yb = 87, f = 0.66, cf = Math.cos(f), sf = Math.sin(f), Rx = cf, Ry = -sf, Ux = -sf, Uy = -cf, BLx = 63, BLy = yb + 0.5;
  // the jamb pier: gritstone in 8 px courses, blocks breaking joint, a plinth; the upper pintle torn out with its stone, the lower still leaded
  grit(img, 1, yb - 7, 19, 8, { seed: 41, b: 4, chips: { tl: 1 } });
  for (let c = 0, y = yb - 15; y > 6; y -= 8, c++) { const split = c % 2 ? 9 : 6; grit(img, 3, y, split, 8, { seed: 42 + c, b: 4, top: false }); grit(img, 3 + split, y, 15 - split, 8, { seed: 52 + c, b: 4, top: false }); joint(img, 3 + split, y, 8, true); hl(img, 3, y + 7, 15, GS[2]); }
  grit(img, 2, 3, 17, 5, { seed: 61, b: 4, chips: { tr: 2 } });
  // the torn socket: a ragged hole where the pintle was ripped out, a rust bleed down the face
  for (const [x, y] of [[14, 20], [15, 20], [16, 20], [17, 20], [13, 21], [14, 21], [15, 21], [16, 21], [17, 21], [14, 22], [15, 22], [16, 22], [17, 22], [15, 23], [16, 23], [17, 19]]) img.px(x, y, 0);
  for (const [x, y] of [[13, 20], [13, 22], [14, 23], [16, 19]]) on(img, x, y, GS[6]); for (const [x, y] of [[12, 21], [14, 24], [15, 24]]) on(img, x, y, GS[2]);
  rustRun(img, 15, 25, 9, { b: 2, w2: true }); rustRun(img, 13, 64, 6, { b: 2 });
  rc(img, 18, 61, 4, 2, I[3]); hl(img, 18, 61, 4, I[4]); vl(img, 21, 57, 5, I[3]); vl(img, 22, 57, 5, I[2]); hl(img, 16, 60, 2, GS[3]);       // the lower pintle
  // the door, rasterised at its angle: flat-iron frame, a mid rail, five round bars (two bowed apart), the hinge straps snapped
  const bars = [9.5, 16.5, 23.5, 30.5, 37.5];
  const bow = (k, v) => (v > 40 && v < 68 ? Math.sin((v - 40) / 28 * Math.PI) * (k === 1 ? -3.2 : k === 2 ? 3.6 : 0) : 0);
  atAngle(img, BLx, BLy, 0, 0, 0, 103, 87, (dxu, dyv) => { const u = dxu * Rx + dyv * Ry, v = dxu * Ux + dyv * Uy; if (u < -3.5 || u > 44 || v < 0 || v > 74) return 0;
    const inFrame = u >= 0 && (u < 4 || u > 40 || v < 4 || v > 70), rail = u >= 0 && v > 35 && v < 39;
    if (inFrame || rail) { let t = 2; if (u > 43 || v > 73) t = 4; else if (u > 40 && u < 41.2) t = 1; else if (v > 70 && v < 71.2) t = 1; else if (u < 1 || v < 1) t = 1; else if (rail && v > 38) t = 1; else if (rail && v < 36) t = 3; return I[t]; }
    for (let k = 0; k < 5; k++) { const c = bars[k] + bow(k, v), o = u - c; if (Math.abs(o) < 1.6 && u > 3 && u < 41) return idx(I, 2 + (o > 0.6 ? 2 : o > -0.4 ? 1 : 0)); }
    const hinge = (v > 12 && v < 16) || (v > 58 && v < 62); if (hinge && u < 15 && u > (v > 50 ? -0.5 : -3.5)) return idx(I, 2 + (v > 58 ? (v > 61 ? 1 : 0) : (v > 15 ? 1 : 0)) + (u < 0 ? -1 : 0));
    return 0; });
  // the bent bars' rust where the scale cracked off, rivets at the rail
  for (const [u, v] of [[16.5, 46], [23.5, 52]]) { const x = Math.round(BLx + u * Rx + v * Ux), y = Math.round(BLy + u * Ry + v * Uy); on(img, x, y, RU[2]); on(img, x, y + 1, RU[1]); }
  for (const u of [2, 13, 27, 42]) { const x = Math.round(BLx + u * Rx + 37 * Ux), y = Math.round(BLy + u * Ry + 37 * Uy); on(img, x, y, I[4]); }
  // the hasp on the door's lock stile and the padlock hanging from it, still locked
  { const hx = Math.round(BLx + 43 * Rx + 30 * Ux), hy = Math.round(BLy + 43 * Ry + 30 * Uy); rc(img, hx, hy - 1, 3, 3, I[3]); img.px(hx + 2, hy - 1, I[4]);
    for (let a = Math.PI; a <= Math.PI * 2; a += 0.2) img.px(Math.round(hx + 3 + Math.cos(a) * 2), Math.round(hy + 3 + Math.sin(a) * 2.2), I[4]); vl(img, hx + 1, hy + 3, 2, I[3]); vl(img, hx + 5, hy + 3, 2, I[3]);
    box(img, hx, hy + 5, 7, 7, I, 2, { hi: 2 }); img.px(hx + 3, hy + 8, DP[0]); img.px(hx + 3, hy + 9, DP[0]); }
  // a lump of the pier's stone lying where it fell, straw at the foot
  grit(img, 76, yb - 5, 9, 6, { seed: 66, b: 4, chips: { tl: 2, tr: 1 } }); img.px(80, yb - 3, I[3]); img.px(81, yb - 3, I[2]);
  straw(img, 22, 44, yb, 4, { seed: 67, proud: 2 }); strew(img, 86, 103, yb, 3, 68);
});

export const ITEMS = [
  lg('lg_muzzle_rack', 'The keepers\' muzzle-and-chain rack: an oak post with a turned knob in a gritstone socket, a braced arm with stop pegs, a heavy chain in a loop, a leather basket muzzle and an iron bear muzzle, a lead chain with its snap hook, a coiled lunge line; a bitten-through muzzle thrown at the foot', 'floor', muzzleRack),
  lg('lg_broken_door', 'A cage door torn from its hinges: the gritstone jamb pier with its upper pintle ripped out and bleeding rust, the barred door fallen against it, two bars bowed apart by claws, the hinge straps snapped, the padlock on its hasp still locked', 'floor', brokenDoor),
];
