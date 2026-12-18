// The Gallery of Mirrors, LARGE builder, part c: the bridge balustrade, the girandole console (roster in _large_a.mjs).
import { mk, lg, hl, vl, rc, on, clr, stamp, box, shape, bx, cy, ba, step, shade, archMask, inset, mould, PROF, tarnish, glass, crackStar, runCrack,
  lacquer, cupCandle, drop, beads, turned, rod, rail, bell, H, idx, lerp, vnoise, SV, LQ, GL, CR, ST, BK, I, WX, FL, MO, DP, STL, FX, E, Z, Img } from './_large_kit.mjs';

// ---------------------------------------------------------------- the crumbling bridge's balustrade
const VG = E.verdigris;
// dressed stone over a rect: blocks of the given lengths (joints a dark line with a lit lip to their right), the top row lit, the right
// face of the run a step up, the foot a step down, a few chips taken out of the top arris; o.lichen adds grey-green crusts on the top
function dressed(img, x, y, w, h, joints, o = {}) { const b = o.b ?? 3, seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; let t = b + (vnoise(X / 7, Y / 5, seed) > 0.64 ? -1 : 0);
    if (j === 0) t = b + 2; else if (j === 1) t = b + 1; if (j === h - 1) t = b - 1; if (i === w - 1 && j > 0) t += 1; if (i === 0 && j > 0) t -= 1;
    if (joints.includes(i)) t = j === 0 ? b : b - 2; else if (joints.includes(i - 1) && j > 0) t = b + 1;
    img.px(X, Y, idx(ST, t)); }
  for (let k = 0; k < (o.chips ?? 2); k++) { const X = x + 3 + Math.floor(H(k, seed, 3) * (w - 6)); img.px(X, y, 0); img.px(X + 1, y, 0); img.px(X, y + 1, ST[b - 1]); img.px(X + 1, y + 1, ST[b]); img.px(X + 2, y, ST[b + 1]); }
  if (o.lichen) for (let k = 0; k < o.lichen; k++) { const X = x + 2 + Math.floor(H(k, seed, 5) * (w - 6)); for (let i = 0; i < 3 + (k & 1); i++) img.px(X + i, y + (i === 1 ? 1 : 0), VG[i === 1 ? 1 : 0]); } }
// one baluster: a square foot, a vase swelling low, a neck, a ring, a cap block; turned in stone and banded across its width. o.break
// stops it at that row with a jagged top (the rest gone); o.crack draws a crack up it; o.lean shifts its top by that many px
function baluster(img, cx, yt, yb, o = {}) { const L = yb - yt + 1, f = (v) => { // the half-width at v (0 top .. 1 foot)
    if (v < 0.1) return 4; if (v < 0.16) return 3; if (v < 0.22) return 2.2; if (v < 0.3) return 1.6; if (v < 0.36) return 2.6; if (v < 0.42) return 1.8; if (v < 0.75) return 1.8 + Math.sin((v - 0.42) / 0.33 * Math.PI * 0.9) * 2.6; if (v < 0.86) return 2.6; return 4; };
  for (let j = 0; j < L; j++) { const Y = yt + j, v = j / (L - 1); if (o.break !== undefined && Y < o.break + Math.round(H(cx, Math.round(v * 8), 3) * 3)) continue; const hw = f(v), sh = o.lean ? Math.round((1 - v) * o.lean) : 0;
    const x0 = Math.round(cx - hw) + sh, x1 = Math.round(cx + hw) + sh; for (let X = x0; X < x1; X++) { const u = (X + 0.5 - x0) / (x1 - x0); let t = 3 + (hw >= 3.9 ? (X === x1 - 1 ? 1 : X === x0 ? -1 : 0) : (u < 0.2 ? -1 : u > 0.62 && u < 0.86 ? 1 : 0));
      if ((v < 0.1 && j === 0) || (v > 0.86 && Y === yt + Math.ceil(0.86 * (L - 1)))) t += 2; if (j === L - 1) t -= 1; img.px(X, Y, idx(ST, t)); } }
  if (o.crack) { let X = cx + 1, Y = yb - 3; for (let k = 0; k < 9; k++) { if (img.a(X, Y)) img.px(X, Y, ST[0]); if (img.a(X + 1, Y)) img.px(X + 1, Y, ST[5]); Y -= 1; if (k % 3 === 1) X -= 1; } }
  if (o.chip) { img.px(cx + 2, yt + 1, 0); img.px(cx + 3, yt + 1, 0); img.px(cx + 3, yt + 2, 0); img.px(cx + 2, yt + 2, ST[2]); } }
const balustrade = () => mk(204, 78, (img) => {
  const yb = 77, ct = 32, cb = 40, pt = 63;                                              // coping top, coping bottom, plinth top
  // the plinth course the balusters stand on, its far end crumbled away in steps, rubble lying at the break
  dressed(img, 28, pt, 146, yb - pt + 1, [31, 70, 104, 137], { b: 3, seed: 2, chips: 3 });
  for (const [x, w, d] of [[174, 6, 3], [180, 5, 6], [185, 4, 9]]) dressed(img, x, pt + d, w, yb - pt - d + 1, [], { b: 3, seed: x, chips: 0 });
  for (const [x, w, h] of [[189, 7, 4], [197, 5, 3], [178, 4, 2]]) { for (let j = 0; j < h; j++) for (let i = 0; i < w - (j === 0 ? 2 : 0); i++) img.px(x + i + (j === 0 ? 1 : 0), yb - h + 1 + j, idx(ST, 3 + (j === 0 ? 2 : 0) + (i === w - 1 ? 1 : 0) - (j === h - 1 ? 1 : 0))); }
  for (let X = 28; X < 174; X++) { img.px(X, pt + 2, ST[1]); }                                                         // the plinth's moulded top: a sunk line under its lit lip
  // the balusters, each its own: whole, chipped, cracked, one gone (only its stump), one leaning where the coping broke, the last snapped
  const xs = [36, 50, 64, 78, 92, 106, 120, 134, 148, 162];
  xs.forEach((cx, k) => { if (k === 4) { baluster(img, cx, cb + 1, pt - 1, { break: pt - 5 }); return; }
    if (k === 2) { // a later repair: a plain square baluster of a paler stone, a block cap and foot, its joints raw
      for (let Y = cb + 1; Y < pt; Y++) { const blk = Y < cb + 4 || Y > pt - 4, hw = blk ? 4 : 2; for (let X = cx - hw; X < cx + hw; X++) { let t = 4 + (X === cx + hw - 1 ? 1 : X === cx - hw ? -1 : 0); if (Y === cb + 1 || Y === pt - 3) t += 1; if (Y === cb + 3 || Y === pt - 1) t -= 1; img.px(X, Y, idx(E.marble, t)); } } return; }
    baluster(img, cx, cb + 1, pt - 1, { chip: k === 1, crack: k === 6, lean: k === 8 ? 1 : 0, break: k === 9 ? cb + 9 : undefined });
    if (k === 0) shade(img, cx - 4, pt - 9, 9, 8, -1);                                                    // damp darkening its foot
    if (k === 7) { for (const [X, Y] of [[cx + 1, cb + 14], [cx + 2, cb + 14], [cx + 2, cb + 15], [cx + 3, cb + 15], [cx + 2, cb + 16]]) img.px(X, Y, 0); img.px(cx + 1, cb + 15, ST[2]); img.px(cx + 1, cb + 16, ST[5]); }
    if (k === 5) { img.px(cx - 2, cb + 12, VG[0]); img.px(cx - 2, cb + 13, VG[1]); img.px(cx - 1, cb + 13, VG[0]); } });
  // the coping: a moulded rail of long blocks, a lit bevel, a flat face, a drip throated under; cracked over the gap and dropped a pixel
  // beyond it; its far end broken off raggedly over the eighth baluster
  const end = (Y) => 152 + Math.round(H(Y, 0, 9) * 4) - (Y - ct);
  for (let X = 28; X <= 158; X++) for (let Y = ct; Y < cb; Y++) { if (X > end(Y)) continue; const drop = X > 93 ? 1 : 0, j = Y - ct; let t = j === 0 ? 6 : j === 1 ? 5 : j < 5 ? 3 : j === 5 ? 4 : j === 6 ? 2 : 1;
    if ([58, 93, 126].includes(X)) t = j < 2 ? 4 : 1; if (X === end(Y)) t = 2; if (vnoise(X / 6, Y / 3, 4) > 0.7 && j > 1 && j < 5) t -= 1; img.px(X, Y + drop, idx(ST, t)); }
  for (let Y = ct + 1; Y < cb + 1; Y++) { img.px(93 + ((Y - ct) >> 2), Y, ST[0]); }                                    // the crack over the gap
  for (const X of [44, 67, 112, 140]) for (let k = 0; k < 2 + (X & 1); k++) img.px(X + k, ct + (k === 1 ? 1 : 0), VG[k === 1 ? 1 : 0]);   // lichen on the coping
  // streaks run down from the coping's drip onto the balusters' caps
  for (const X of [49, 77, 119]) for (let j = 0; j < 5; j++) if (img.a(X, cb + 1 + j)) img.px(X, cb + 1 + j, step(img.get(X, cb + 1 + j), -1));
  // the pier at the bridge's end: a die with a sunk panel on a moulded base, a cap, a plinth block and the castle's bell as its finial
  dressed(img, 4, pt - 1, 24, yb - pt + 2, [], { b: 3, seed: 7, chips: 1 });
  for (let Y = 40; Y < pt - 1; Y++) for (let X = 6; X < 26; X++) { const j = Y - 40; let t = 3; if (X === 25) t = 4; if (X === 6) t = 2; img.px(X, Y, idx(ST, t)); }
  for (let Y = 44; Y < pt - 5; Y++) for (let X = 10; X < 22; X++) { let t = 2; if (Y === 44 || X === 21) t = 1; if (Y === pt - 6) t = 4; if (X === 10) t = 3; img.px(X, Y, idx(ST, t)); }
  for (let X = 2; X < 30; X++) { img.px(X, 33, ST[6]); img.px(X, 34, ST[5]); img.px(X, 35, ST[3]); img.px(X, 36, ST[4]); img.px(X, 37, ST[2]); img.px(X, 38, ST[3]); img.px(X, 39, ST[1]); }
  img.px(29, 34, ST[6]); img.px(2, 35, ST[2]);
  box(img, 9, 25, 14, 8, ST, 3, { hi: 2 });
  // the bell finial: crown, waist and flared lip turned in stone, a ball on its crown, a rim moulding at its lip
  turned(img, 16, [[1, 1], [2, 2], [4, 2], [5, 1.2], [6, 3], [7, 4.2], [9, 4.6], [14, 4.6], [17, 5.4], [20, 6.6], [22, 7.4], [24, 7.4]], ST, 4, { hi: 1 });
  for (let X = 9; X < 24; X++) img.px(X, 21, X > 18 ? ST[6] : ST[5]); for (let X = 10; X < 23; X++) img.px(X, 11, X > 18 ? ST[5] : ST[4]);
  for (const [X, Y] of [[11, 16], [12, 17], [13, 19], [20, 13]]) img.px(X, Y, VG[0]);                                     // lichen on the bell's shade side
  // the fallen baluster, lying on the floor in front of the gap, broken in two: on its own layer, parted from the plinth by a dark line
  const F = new Img(img.w, img.h), fy = yb;
  for (let i = 0; i < 24; i++) { const X = 82 + i + (i > 13 ? 2 : 0), v = i / 23, hw = v < 0.1 || v > 0.9 ? 3.5 : v > 0.78 ? 2.4 : 1.6 + Math.sin((v - 0.1) / 0.68 * Math.PI * 0.85) * 1.9, n = Math.round(hw * 2);
    const ax = fy - 3; for (let j = 0; j < n; j++) { const t = j === 0 ? 6 : j < n * 0.45 ? 5 : j < n - 1 ? 4 : 2; F.px(X, ax - Math.round(hw) + 1 + j, idx(ST, t)); } }
  F.px(96, fy - 4, ST[3]); F.px(97, fy, ST[4]); F.px(98, fy, ST[3]);
  F.outline(DP[0], { only: (X, Y) => Y <= fy }); img.blit(F, 0, 0);
});

// ---------------------------------------------------------------- the girandole on its console
// an S-scroll console leg from (x, y0) (its volute under the apron) down to its scrolled foot at yb; dir +1 if it bows out to the right
function scrollLeg(img, x, y0, yb, dir) { const L = yb - y0, pts = [];
  for (let j = 0; j <= L; j++) { const v = j / L, X = x + dir * Math.round(Math.sin(v * Math.PI * 1.05) * 5 - v * 4); pts.push([X, y0 + j]); }
  for (const [X, Y] of pts) { const v = (Y - y0) / L, w = Math.round(5 - Math.sin(v * Math.PI) * 2); for (let i = 0; i < w; i++) { const xx = X - (w >> 1) + i; img.px(xx, Y, idx(LQ, 3 + (i === w - 1 ? 2 : i === 0 ? -1 : 0))); }
    img.px(X + dir * Math.ceil(w / 2) - (dir < 0 ? 1 : 0), Y, SV[dir > 0 ? 5 : 3]); }
  // the volute under the apron and the curled toe
  stamp(img, dir > 0 ? ['.abb.', 'acdeb', 'bdfeb', '.cee.'] : ['.bba.', 'bedca', 'befdb', '.eec.'], { a: SV[3], b: SV[5], c: SV[2], d: LQ[1], e: SV[6], f: SV[4] }, x - 2 + dir, y0 - 1);
  const [tx] = pts[pts.length - 1]; stamp(img, dir > 0 ? ['.ab..', 'abccb', 'deeef'] : ['..ba.', 'bccba', 'feeed'], { a: SV[3], b: SV[5], c: LQ[2], d: LQ[1], e: LQ[3], f: LQ[4] }, tx - 2, yb - 2); }
// one arm of the girandole: an S-scroll from the stem (x0, y0) to its drip pan at (x1, y1), drops hung under the pan; returns the flame
function arm(img, x0, y0, x1, y1, o = {}) { const n = 24; let px = -1, py = -1;
  for (let s = 0; s <= n; s++) { const t = s / n, X = Math.round(lerp(x0, x1, t)), Y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI * 1.6) * 3); if (X === px && Y === py) continue; img.px(X, Y, SV[5]); img.px(X, Y + 1, SV[2]); px = X; py = Y; }
  const dir = x1 > x0 ? 1 : -1; for (let k = 0; k < 3; k++) drop(img, x1 - 3 + k * 2 + (k === 1 ? 0 : 0), y1 + 2 + (k === 1 ? 1 : 0), k === 1 ? 1 : 0);
  return cupCandle(img, x1, y1, o.h ?? 5, { pan: 7, lit: o.lit }); }
const girandole = () => mk(70, 100, (img) => {
  const yb = 99, ty = yb - 34, cx = 35, fl = [];
  // the console: two S-scroll legs on a serpentine stretcher, a lacquer apron with silver scrolls and a bell boss, the top with a silver edge
  scrollLeg(img, 8, ty + 11, yb, -1); scrollLeg(img, 61, ty + 11, yb, 1);
  for (let X = 9; X <= 60; X++) { const s = Math.round(Math.sin((X - 9) / 51 * Math.PI) * 3); img.px(X, yb - 7 - s, LQ[5]); img.px(X, yb - 6 - s, LQ[3]); img.px(X, yb - 5 - s, LQ[1]); }
  turned(img, cx, [[yb - 17, 1], [yb - 16, 2], [yb - 14, 2.6], [yb - 12, 1.4], [yb - 11, 2.6], [yb - 10, 2.6]], SV, 4);
  lacquer(img, 4, ty + 4, 62, 8, { b: 2, seed: 5, craq: false, period: 28 });
  for (const s of [-1, 1]) for (let k = 0; k < 12; k++) { const X = cx + s * (7 + k), Y = ty + 7 + Math.round(Math.sin(k / 11 * Math.PI * 1.6) * 2); img.px(X, Y, SV[s > 0 ? 5 : 4]); img.px(X, Y + 1, SV[2]); }
  rc(img, cx - 5, ty + 4, 11, 8, LQ[2]); mould(img, archMask(cx - 6, ty + 3, 13, 9, 3, 'round'), [cx - 6, ty + 3, 13, 9], [[0, 1], [-2, 0]], SV, 4, {}); bell(img, cx + 1, ty + 4, SV, 4);
  for (let X = 2; X < 68; X++) { img.px(X, ty, LQ[6]); img.px(X, ty + 1, SV[X > 60 ? 6 : 5]); img.px(X, ty + 2, SV[3]); img.px(X, ty + 3, LQ[1]); } img.px(67, ty, LQ[7]);
  // the girandole: a domed foot, a baluster stem with knops, a drip ring hung with drops at mid-height, two lower arms and two upper ones
  // in silver, the central candle on the crown, beads festooned between the lower arms
  turned(img, cx, [[ty - 5, 2], [ty - 4, 4], [ty - 2, 6], [ty - 1, 7], [ty, 7]], SV, 4);
  rod(img, cx - 1, ty - 34, ty - 5, 3, SV, 4, [[ty - 9, 2], [ty - 27, 2]]);
  turned(img, cx, [[ty - 20, 2], [ty - 18, 3.4], [ty - 15, 3.4], [ty - 13, 2]], SV, 4);
  for (let X = cx - 7; X <= cx + 7; X++) { img.px(X, ty - 22, X > cx + 3 ? SV[6] : SV[5]); img.px(X, ty - 21, SV[2]); }
  for (const [k, X] of [[0, cx - 7], [1, cx - 4], [2, cx - 1], [0, cx + 2], [1, cx + 5]]) drop(img, X, ty - 20, k);
  fl.push(arm(img, cx - 1, ty - 26, cx - 15, ty - 30)); fl.push(arm(img, cx + 1, ty - 26, cx + 15, ty - 30));
  beads(img, cx - 13, ty - 27, cx - 2, ty - 24, 4); beads(img, cx + 2, ty - 24, cx + 13, ty - 27, 4);
  fl.push(arm(img, cx - 1, ty - 33, cx - 8, ty - 39, { h: 4 }));
  arm(img, cx + 1, ty - 33, cx + 8, ty - 39, { h: 3, lit: false });                     // the story: this one snuffed, its wick black
  turned(img, cx, [[ty - 37, 1.5], [ty - 35, 2.5], [ty - 34, 2]], SV, 5); fl.push(cupCandle(img, cx, ty - 37, 6, { pan: 9 }));
  for (const [k, X] of [[2, cx - 4], [1, cx + 3]]) drop(img, X, ty - 36, k);
  // and a drop that fell lies on the console top by the foot
  stamp(img, ['ab', 'cd'], { a: GL[6], b: MO[0], c: GL[3], d: GL[4] }, cx + 14, ty - 2);
  return fl.filter(Boolean); });

export const ITEMS = [
  lg('lg_bridge_balustrade', 'A length of the crumbling bridge\u2019s balustrade: an end pier (sunk panel, moulded cap) crowned with the castle\u2019s bell turned in stone, vase balusters each their own (chipped, cracked, one leaning, one snapped, one gone to its stump and lying broken in two on the floor), the coping cracked over the gap and broken off at its far end, the plinth crumbling away in steps; lichen, drip streaks', 'floor', balustrade),
  lg('lg_girandole_console', 'A crystal girandole on a console table: the console of black lacquer on two S-scroll legs and a serpentine stretcher, its apron with silver scrolls and a bell boss; the girandole in silver with a drip ring of drops, two tiers of arms hung with drops and festooned beads, candles in cups (flames 68..82 over the floor), one arm snuffed; a fallen drop on the top', 'floor', girandole),
];
