// The Gallery of Mirrors, LARGE builder. ROSTER (large 9, extras 23). Floor line = the last row; heights in px over it (Straker 64).
// LARGE (the showpieces: furniture and work of the silverers, black lacquer and silver leaf, every glass dim and cool):
//  lg_cheval_glass      floor 60x72   a cheval glass: an arched glass in a silver-leaf frame (mitred mouldings, a shell cresting) swung on
//                                     pivot screws between two black-lacquer uprights (silver collars, urn finials) on trestle toes with
//                                     castors and a turned stretcher; rubbed to the bole where hands tilt it; a crape bow on one upright
//  lg_catoptric_cabinet floor 78x98   a catoptric cabinet: a black-lacquer box on a turned stand, its doors folded open flat (mirror-lined),
//                                     the opening a tunnel of nested silver frames with a little silver column repeated smaller and flipped
//                                     at each depth; the back glass cracked so the tunnel breaks; a bell in the pediment's cartouche
//  lg_silvering_table   (a)  the silverers' bench: a slate bed in an oak frame with its mercury gutter, tin foil and a glass weighted
//                                     down on it, a screw jack tilting it, the mercury pot under the spout, a rack of finished plates behind
//  lg_pier_glass        (a)  a pier glass in two plates (the joint under a silver bead) over a pier table with a black top split across;
//                                     a crest with a crape bow, the lower plate star-cracked and a shard gone to the backing boards
//  lg_candle_stand      (b)  a silver gueridon with a three-light candlestick before a tall mirror that doubles its flames dimly
//  lg_veiled_easel      (b)  a great mirror on a tall easel veiled in black crape in heavy folds, a mourning card in the frame
//  lg_restorer_easel    (b)  a mirror turned on a restorer's easel, its backing boards off: the grey amalgam, losses, a folded letter
//                                     found in the rebate, the boards leant against the foot, the putty knife and pot on the tray
//  lg_bridge_balustrade (c)  a length of the crumbling bridge's balustrade on its broken deck: a pier with a bell finial, vase balusters,
//                                     one fallen and broken on the deck, the coping cracked over the gap, the deck crumbling away at the end
//  lg_girandole_console (c)  a console table on two scroll legs (a bell boss on its apron) bearing a crystal girandole: two tiers of arms,
//                                     drip pans hung with drops, candles in cups (flames)
// EXTRAS (_extras_a..d): decals 9, trims 6, columns 5, lights 3; roster in _extras_a.mjs.
import { bow, mk, lg, hl, vl, rc, on, clr, stamp, box, shape, bx, cy, cH, ba, step, shade, archMask, inset, mould, PROF, tarnish, glass, fox, crackStar, runCrack,
  lacquer, hang, cupCandle, drop, beads, turned, rod, rail, screw, bell, H, cl, idx, lerp, SV, LQ, GL, CR, BL, ST, WD, BK, I, VV, WX, FL, SK, MO, MI, DP, GV,
  STL, FX, E, Z, Img } from './_large_kit.mjs';

// ---------------------------------------------------------------- the cheval glass
// a scroll toe: the end of a trestle foot seen from the front, a block with a rounded top and a castor under it
function toe(img, cx, yb) { rc(img, cx - 5, yb - 7, 11, 4, LQ[3]); box(img, cx - 5, yb - 7, 11, 4, LQ, 3, { hi: 2 }); for (const [i, t] of [[-5, 0], [5, 0], [-4, 1]]) img.px(cx + i, yb - 7, 0);
  hl(img, cx - 3, yb - 4, 7, SV[4]); img.px(cx + 3, yb - 4, SV[6]);                                                  // the silver shoe band
  stamp(img, ['.ab.', 'acdb', '.cc.'], { a: I[3], b: I[4], c: I[1], d: I[2] }, cx - 2, yb - 3); }               // the castor wheel
const cheval = () => mk(60, 72, (img) => {
  const yb = 71, L = 8, R = 52;
  // the uprights: black lacquer turned bars with silver collars, on their toes
  for (const x of [L, R]) { rod(img, x - 2, 8, yb - 7, 4, LQ, 3, []); for (const [y0, h] of [[12, 2], [54, 2], [yb - 9, 2]]) rod(img, x - 3, y0, y0 + h - 1, 6, SV, 4); toe(img, x, yb);
    turned(img, x, [[0, 1], [1, 2], [3, 2.5], [4, 2], [5, 1.2], [6, 2.4], [7, 3], [8, 3]], SV, 4); }                     // ball-and-cap finials
  // the stretcher: a turned rail between the uprights, a silver ring at its middle
  for (let X = L + 2; X <= R - 2; X++) { img.px(X, yb - 12, LQ[5]); img.px(X, yb - 11, LQ[3]); img.px(X, yb - 10, LQ[1]); }
  rc(img, 29, yb - 13, 2, 5, SV[5]); img.px(30, yb - 13, SV[6]); img.px(29, yb - 9, SV[2]); img.px(30, yb - 9, SV[2]);
  // the frame: an arched head, mitred silver-leaf mouldings, worn to the bole on the sides where hands tilt it
  const fx = 12, fy = 8, fw = 36, fh = 49, rise = 10, outer = archMask(fx, fy, fw, fh, rise), sight = inset(fx, fy, fw, fh, rise, 7);
  mould(img, outer, [fx, fy, fw, fh], PROF.slim, SV, 3, { wear: tarnish(5, { rub: [[fx + 1, 36, 3], [fx + fw - 2, 36, 3]] }) });
  const gr = glass(img, sight, [fx, fy, fw, fh], { win: [0.1, 0.16, 0.34, 0.44], pil: [0.68], floor: 0.83, glints: [[0.7, 0.32, 0.5], [0.3, 0.7, 0.22]], fox: 0.9, seed: 7 });
  // a mitre opened by age at the lower right: a dark hairline across the corner
  for (let k = 0; k < 5; k++) img.px(fx + fw - 1 - k, fy + fh - 1 - k, SV[1]);
  // the pivots: a silver rosette on each upright, the pin across the gap into the frame
  for (const x of [L, R]) { stamp(img, ['.aba.', 'acdbe', 'bdfde', 'acdbe', '.eee.'], { a: SV[4], b: SV[6], c: SV[5], d: SV[3], e: SV[2], f: SV[7] }, x - 2, 33); }
  for (const x of [10, 11, 49, 50]) { img.px(x, 35, SV[5]); img.px(x, 36, SV[2]); }
  // the cresting: a scallop shell over the arch's crown, its ribs fanning up from the hinge, a bead either side
  shape(img, (s) => { s.ell(30, 5, 5, 4.5, 1); s.rect(24, 5, 12, 4, 0); s.rect(28, 5, 4, 3, 1); }, { 1: bx(SV, 4, { hi: 2 }) });
  for (const x of [27, 30, 33]) { img.px(x - (x < 30 ? 0 : x > 30 ? 0 : 0), 2, SV[2]); img.px(x, 3, SV[2]); }
  img.px(30, 0, SV[6]); stamp(img, ['abc', '.d.'], { a: SV[3], b: SV[5], c: SV[6], d: SV[2] }, 29, 6);
  // the story: a mourning bow of black crape tied over the frame's upper left shoulder, its tails falling down the silver rail
  bow(img, fx + 6, fy + 5, 16);
});

// ---------------------------------------------------------------- the catoptric cabinet
// one depth of the mirror tunnel: a silver sight-frame round (x, y, w, h), a step dimmer for every two depths
function tunnelFrame(img, x, y, w, h, d) { for (let i = 0; i < w; i++) { img.px(x + i, y, idx(SV, 4 - d)); img.px(x + i, y + h - 1, idx(SV, 2 - d)); }
  for (let j = 1; j < h - 1; j++) { img.px(x, y + j, idx(SV, 2 - d)); img.px(x + w - 1, y + j, idx(SV, 5 - d)); } }
// the little silver column that stands in the box, as each reflection shows it: on that depth's floor, flipped at every reflection
function tunnelColumn(img, x, y, w, h, d, side) { if (w < 9) return; const ch = Math.max(4, Math.round(h * 0.62)), cw = Math.max(2, Math.round(w * 0.08)), cx = side > 0 ? x + Math.round(w * 0.74) - cw : x + Math.round(w * 0.26);
  for (let j = 1; j < ch; j++) { for (let i = 0; i < cw; i++) img.px(cx + i, y + h - 2 - j, idx(SV, 5 - d + (i === cw - 1 ? 1 : i === 0 && cw > 2 ? -1 : 0))); img.px(cx - 1, y + h - 2 - j, GL[1]); }
  for (let i = -1; i <= cw; i++) { img.px(cx + i, y + h - 2, idx(SV, 4 - d)); img.px(cx + i, y + h - 1 - ch, idx(SV, 6 - d)); } }
// a swan-neck scroll rising from (x, y) to the cartouche, dir +1 to the right, ending in a curled volute
function swan(img, x, y, dir, L = 15) { for (let k = 0; k <= L; k++) { const v = k / L, X = x + dir * k, Y = y - Math.round(8 * (v < 0.5 ? 2 * v * v : 1 - 2 * (1 - v) * (1 - v))); for (let j = 0; j < 3; j++) img.px(X, Y + j, idx(LQ, j === 0 ? 6 : j === 1 ? 4 : 1)); }
  const vx = x + dir * L, vy = y - 9; stamp(img, dir > 0 ? ['.ab.', 'acdb', 'adeb', '.cc.'] : ['.ba.', 'bdca', 'bedA'.replace('A', 'a'), '.cc.'], { a: SV[3], b: SV[6], c: SV[2], d: SV[5], e: DP[0] }, vx - 2 + dir, vy - 1); }
const catoptric = () => mk(104, 100, (img) => {
  const yb = 99, bx0 = 28, bw = 48, by0 = 24, bh = 36, mid = bx0 + bw / 2;
  // the stand: turned lacquer legs with silver collars on bun feet, a shaped stretcher with a silver ball finial, an apron with a moulding
  for (const x of [bx0 + 3, bx0 + bw - 7]) { rod(img, x, by0 + bh + 6, yb - 5, 4, LQ, 3, [[by0 + bh + 9, 2], [yb - 20, 3]]);
    turned(img, x + 2, [[yb - 5, 2.5], [yb - 4, 3.2], [yb - 2, 3.4], [yb, 2.6]], LQ, 3); }
  for (let X = bx0 + 7; X < bx0 + bw - 7; X++) { const s = Math.round(2 * Math.sin((X - bx0 - 7) / (bw - 14) * Math.PI)); img.px(X, yb - 14 - s, LQ[5]); img.px(X, yb - 13 - s, LQ[3]); img.px(X, yb - 12 - s, LQ[1]); }
  turned(img, mid, [[yb - 22, 1], [yb - 21, 2], [yb - 19, 2.5], [yb - 18, 2], [yb - 17, 1.2], [yb - 16, 2.2], [yb - 15, 2.2]], SV, 4);
  lacquer(img, bx0 - 1, by0 + bh, bw + 2, 6, { b: 2, seed: 9, craq: false, period: 30 });
  hl(img, bx0 + 1, by0 + bh + 2, bw - 2, SV[4]); hl(img, bx0 + 1, by0 + bh + 3, bw - 2, SV[2]); img.px(bx0 + bw - 2, by0 + bh + 2, SV[6]);
  stamp(img, ['.abca.', 'abddcb', '.eeee.'], { a: SV[3], b: SV[5], c: SV[6], d: SV[4], e: SV[1] }, mid - 3, by0 + bh + 1);
  // the doors, each half the front, folded open flat to the sides on their hinges: lacquer leaves with a glass panel in a silver bead.
  // The story: the right door's glass is lost, its bare oak backing and the glazing pins that held it showing
  const dw = bw / 2 - 1;
  for (const [dx, side] of [[bx0 - dw - 1, -1], [bx0 + bw + 1, 1]]) {
    lacquer(img, dx, by0 + 1, dw, bh - 2, { b: 2, seed: 4 + side, craq: side < 0, period: 26, band: side > 0 ? 6 : 14 });
    const px = dx + 4, py = by0 + 5, pw = dw - 8, ph = bh - 10;
    mould(img, archMask(px, py, pw, ph, 3, 'round'), [px, py, pw, ph], PROF.bead, SV, 3, { wear: tarnish(7 + side) });
    const gm = inset(px, py, pw, ph, 3, 4, 'round');
    if (side < 0) glass(img, gm, [px, py, pw, ph], { win: [0.2, 0.15, 0.4, 0.5], pil: [], floor: 0.8, cornice: 0.12, glints: [[0.62, 0.38, 0.5]], fox: 0.8, seed: 12, dim: 1 });
    else { for (let Y = py; Y < py + ph; Y++) for (let X = px; X < px + pw; X++) if (gm(X, Y)) img.px(X, Y, idx(BK, 2 + ((X - px) % 5 === 0 ? -1 : (X - px) % 5 === 4 ? 1 : 0) + (gm(X, Y - 1) ? 0 : -1)));
      for (const [X, Y] of [[px + 4, py + 6], [px + pw - 5, py + 12], [px + 4, py + ph - 7], [px + pw - 5, py + ph - 6]]) { img.px(X, Y, SV[4]); img.px(X + 1, Y, SV[2]); }
      for (const [X, Y, n] of [[px + 5, py + ph - 6, 3], [px + pw - 6, py + ph - 7, 2]]) for (let k = 0; k < n; k++) img.px(X + k, Y + (k & 1), GL[5]); }   // a sliver of glass left in the rebate
    for (const y of [by0 + 6, by0 + bh - 9]) { const hx = side < 0 ? bx0 - 1 : bx0 + bw; rc(img, hx, y, 1, 4, SV[5]); img.px(hx, y, SV[6]); img.px(hx, y + 3, SV[2]); } }
  // the box: lacquer body, a moulded cornice over it
  lacquer(img, bx0, by0, bw, bh, { b: 2, seed: 3, period: 46, band: 10 });
  box(img, bx0 - 3, by0 - 4, bw + 6, 2, LQ, 4, { hi: 2 }); box(img, bx0 - 2, by0 - 2, bw + 4, 2, SV, 3, { hi: 2 }); hl(img, bx0 - 1, by0, bw + 2, LQ[1]);
  // the sight-frame round the opening and the tunnel of reflections inside it: filled outer to inner, framed inner to outer
  const ox = bx0 + 6, oy = by0 + 4, ow = bw - 12, oh = bh - 9;
  mould(img, archMask(ox - 3, oy - 3, ow + 6, oh + 6), [ox - 3, oy - 3, ow + 6, oh + 6], PROF.bead, SV, 3, { wear: tarnish(3) });
  const lv = []; let x = ox + 1, y = oy + 1, w = ow - 2, h = oh - 2;
  while (w > 3 && h > 3 && lv.length < 8) { lv.push([x, y, w, h]); const sx = Math.max(2, Math.round(w * 0.13)), sy = Math.max(2, Math.round(h * 0.13)); x += sx; y += sy; w -= 2 * sx; h -= 2 * sy; }
  rc(img, x, y, Math.max(1, w), Math.max(1, h), GL[0]);
  lv.forEach(([X, Y, W, Hh], i) => { if (i === 0) rc(img, X, Y, W, Hh, GL[3]); else rc(img, X, Y, W, Hh, idx(GL, 3 - Math.ceil(i / 2))); });
  rc(img, x, y, Math.max(1, w), Math.max(1, h), GL[0]);
  for (let i = lv.length - 1; i >= 0; i--) { const [X, Y, W, Hh] = lv[i], d = Math.min(3, i >> 1); tunnelFrame(img, X, Y, W, Hh, d); tunnelColumn(img, X, Y, W, Hh, d, i % 2 ? -1 : 1); }
  // a moon glint across the front glass
  for (let k = 0; k < 6; k++) img.px(ox + ow - 9 + k, oy + 8 - k, k > 1 && k < 4 ? STL[3] : MO[0]);
  // the keyhole escutcheon under the opening
  stamp(img, ['.ab.', 'acdb', '.cd.', '.cd.'], { a: SV[4], b: SV[6], c: SV[2], d: DP[0] }, mid - 2, by0 + bh - 4);
  // the pediment: a swan-neck pediment in lacquer and silver, curled volutes, a cartouche holding the castle's bell, a ball finial
  swan(img, bx0 + 2, by0 - 6, 1, 14); swan(img, bx0 + bw - 3, by0 - 6, -1, 14);
  mould(img, archMask(mid - 7, by0 - 21, 14, 16, 5, 'round'), [mid - 7, by0 - 21, 14, 16], PROF.bead, SV, 3, {}); rc(img, mid - 3, by0 - 16, 6, 8, LQ[1]);
  bell(img, mid, by0 - 16, SV, 4);
  turned(img, mid, [[by0 - 24, 1], [by0 - 23, 1.8], [by0 - 22, 1.5], [by0 - 21, 0.8]], SV, 5);
});

// ---------------------------------------------------------------- the silvering table
// a cast iron weight with a bail handle, w wide, h tall, standing on yb (its foot row); worn bright on its handle
function weight(img, x, yb, w = 9, h = 6) { box(img, x, yb - h + 1, w, h, I, 2, { hi: 2 }); hl(img, x + 1, yb - h + 2, w - 2, I[2]); img.px(x + w - 2, yb - h + 2, I[4]);
  for (let i = 2; i < w - 2; i++) img.px(x + i, yb - h - 2, I[i > w / 2 ? 4 : 3]); for (const X of [x + 1, x + w - 2]) { img.px(X, yb - h - 1, I[X > x + w / 2 ? 4 : 2]); img.px(X, yb - h, I[X > x + w / 2 ? 3 : 1]); } }
const silvering = () => mk(164, 82, (img) => {
  const yb = 81, x0 = 16, x1 = 120;                                                    // the bed spans x0..x1; its top falls 3 px to the spout end
  const topAt = (X) => 40 + Math.round(3 * (x1 - X) / (x1 - x0));
  // the drying rack behind on the right: two posts with a rail across, a grooved sill with pegs; finished plates stood in the sill on edge
  // and leant back on the rail to drain, of different sizes, overlapping
  for (const X of [119, 157]) box(img, X, 30, 4, yb - 30, BK, 2, { hi: 2 });
  box(img, 117, 34, 44, 4, BK, 2, { hi: 2 });
  const plates = [[123, 18, 16, 56, 21], [136, 24, 15, 50, 22], [146, 31, 11, 43, 23]];
  for (const [px, py, pw, ph, sd] of plates) { for (let j = 0; j < ph; j++) { img.px(px, py + j, SV[2]); img.px(px + pw - 1, py + j, SV[5]); } hl(img, px, py, pw, SV[6]); hl(img, px, py + ph - 1, pw, SV[1]);
    glass(img, archMask(px + 1, py + 1, pw - 2, ph - 2), [px + 1, py + 1, pw - 2, ph - 2], { win: sd === 21 ? [0.15, 0.12, 0.5, 0.36] : null, pil: [0.5], floor: 0.86, cornice: 0.08, glints: [[0.6, 0.3, 0.5]], fox: 0, seed: sd, dim: sd === 23 ? 1 : 0 }); }
  box(img, 117, yb - 6, 44, 6, BK, 2, { hi: 2 }); hl(img, 118, yb - 5, 42, BK[1]);
  for (const X of [121, 134, 144, 158]) { rc(img, X, yb - 11, 2, 5, BK[3]); img.px(X + 1, yb - 11, BK[4]); }
  // the story: the smallest plate slipped in the rack and cracked across
  runCrack(img, 147, 52, 1, 0.5, 10, { seed: 6 }); runCrack(img, 151, 54, 0.6, -1, 5, { seed: 8 });
  // the bench frame: square oak legs, a deep rail under the bed, a low stretcher
  for (const X of [x0 + 4, x1 - 10]) { box(img, X, 46, 7, yb - 46 + 1, BK, 3, { hi: 1 }); img.px(X + 2, 58, BK[2]); img.px(X + 2, 59, BK[2]); img.px(X + 4, 69, BK[2]); }
  box(img, x0 + 2, 46, x1 - x0 - 4, 6, BK, 3, { hi: 1 }); for (const X of [x0 + 30, x0 + 64]) vl(img, X, 47, 4, BK[1]);
  box(img, x0 + 4, yb - 10, x1 - x0 - 8, 4, BK, 3, { hi: 1 });
  // the screw jack under the bed's right end: an iron screw from the rail up to the bed, threads in lit and dark rows, a tommy bar through it
  for (let Y = 41; Y < 46; Y++) for (let i = 0; i < 3; i++) img.px(x1 - 8 + i, Y, (Y & 1) ? I[1] : I[3 + (i === 2 ? 1 : 0)]);
  hl(img, x1 - 13, 44, 13, I[3]); img.px(x1 - 1, 44, I[4]); img.px(x1 - 13, 44, I[2]);
  // the slate bed: a heavy slab, its top tilting to the spout, a groove along its front where the mercury runs off, the lead spout
  for (let X = x0; X <= x1; X++) { const t = topAt(X); for (let Y = t; Y < t + 6; Y++) { let c = Y === t ? ST[4] : Y === t + 1 ? ST[3] : Y === t + 2 ? ST[0] : Y === t + 5 ? ST[1] : ST[2]; if (X === x1) c = step(c, 1); if (X === x0) c = step(c, -1); img.px(X, Y, c); } }
  for (let k = 0; k < 6; k++) { img.px(x0 - 1 - k, topAt(x0) + 2 + (k >> 1), I[3]); img.px(x0 - 1 - k, topAt(x0) + 3 + (k >> 1), I[1]); }
  // the tin foil laid on the bed, its left edge curled; the mercury flooded on it, one level line; the glass slid over it
  for (let X = x0 + 3; X <= x1 - 4; X++) img.px(X, topAt(X) - 1, X < x0 + 6 ? FX[3] : FX[2]);
  img.px(x0 + 3, topAt(x0 + 3) - 2, FX[3]); img.px(x0 + 4, topAt(x0 + 4) - 2, FX[4]);
  for (let X = x0 + 6; X <= x1 - 6; X++) img.px(X, topAt(X) - 2, X % 11 === 3 ? STL[3] : STL[2]);
  for (let X = x0 + 14; X <= x1 - 12; X++) { const t = topAt(X) - 3; img.px(X, t, X > x1 - 20 ? GL[7] : GL[6]); img.px(X, t - 1, GL[4]); }
  // the weights on the glass, cast in different sizes; one gone from the row
  for (const [X, w, h] of [[x0 + 16, 9, 6], [x0 + 27, 8, 7], [x0 + 37, 10, 5], [x0 + 61, 9, 6], [x0 + 72, 7, 5], [x0 + 81, 9, 7]]) weight(img, X, topAt(X + 4) - 5, w, h);
  // the rake that draws off the surplus mercury, laid on the bed's high end: a wooden head and its handle
  box(img, x1 - 18, topAt(x1 - 18) - 4, 4, 3, BK, 3, { hi: 1 }); rail(img, x1 - 14, topAt(x1 - 14) - 3, x1 + 2, topAt(x1) - 8, 2, BK, 3);
  // the mercury pot under the spout: a squat iron pot on the floor, the metal in it lying level, a thread falling into it
  turned(img, x0 - 7, [[yb - 8, 7], [yb - 7, 7.5], [yb - 5, 7], [yb - 2, 6], [yb, 5]], I, 2); hl(img, x0 - 14, yb - 8, 15, I[4]); img.px(x0, yb - 8, I[5]);
  hl(img, x0 - 12, yb - 7, 11, STL[2]); img.px(x0 - 5, yb - 7, STL[3]); img.px(x0 - 4, yb - 7, STL[3]);
  img.px(x0 - 7, topAt(x0) + 5, STL[1]); img.px(x0 - 7, topAt(x0) + 6, STL[1]);
});

// ---------------------------------------------------------------- the pier glass over its pier table
const pierGlass = () => mk(76, 202, (img) => {
  const yb = 201, ty = yb - 33, cx = 38;
  // the table: two tapering lacquer legs with silver capitals and toupie feet, an undertier with an urn, a fluted apron
  for (const X of [9, 61]) { for (let Y = ty + 12; Y < yb - 4; Y++) { const v = (Y - ty - 12) / (yb - 4 - ty - 12), w = Math.round(5 - v * 2), x = X + Math.round((5 - w) / 2); for (let i = 0; i < w; i++) img.px(x + i, Y, idx(LQ, 3 + (i === w - 1 ? 2 : i === 0 ? -1 : (i === 1 && w > 3 ? 1 : 0)))); }
    box(img, X - 1, ty + 7, 7, 5, SV, 3, { hi: 2 }); turned(img, X + 2, [[yb - 4, 1.6], [yb - 3, 2.6], [yb - 1, 2], [yb, 1.5]], SV, 3); }
  box(img, 10, yb - 14, 56, 3, LQ, 3, { hi: 2 }); hl(img, 11, yb - 14, 54, SV[4]);
  turned(img, cx, [[yb - 26, 0.6], [yb - 25, 1.6], [yb - 24, 1.2], [yb - 23, 2.6], [yb - 21, 3.6], [yb - 18, 3.4], [yb - 16, 2], [yb - 15, 3]], SV, 3);
  lacquer(img, 6, ty + 4, 64, 8, { b: 2, seed: 7, craq: false, period: 34 });
  hl(img, 6, ty + 11, 64, SV[2]); shape(img, (s) => { s.ell(cx, ty + 7.5, 6, 3, 1); s.ell(cx - 10, ty + 7.5, 3, 2, 2); s.ell(cx + 10, ty + 7.5, 3, 2, 2); }, { 1: ba(SV, 4), 2: ba(SV, 3) });
  for (const [a, b] of [[10, 25], [51, 66]]) { hl(img, a, ty + 6, b - a, SV[3]); hl(img, a, ty + 9, b - a, SV[2]); }
  // the black stone top: polished, a thin moulded edge; the story: split across, its right half sunk a pixel
  const split = (Y) => 44 + Math.round((Y - ty) * 0.8);
  for (let X = 3; X < 73; X++) for (let Y = ty; Y < ty + 4; Y++) { const sunk = X > split(Y) ? 1 : 0; let t = Y === ty ? 5 : Y === ty + 1 ? 3 : Y === ty + 3 ? 1 : 2; if (X === 72) t += 1; img.px(X, Y + sunk, idx(LQ, t)); }
  for (let Y = ty; Y < ty + 5; Y++) { img.px(split(Y), Y, DP[0]); img.px(split(Y) + 1, Y + 1, LQ[1]); } img.px(split(ty) + 2, ty + 1, LQ[6]);
  // the frame: a tall silver-leaf frame on the table, two plates of glass (an arched upper one, the lower one large), the joint between
  // them hidden under a silver bead; a cresting over it with a crape swag across it
  const fx = 7, fy = 12, fw = 62, fh = ty - 12, outer = archMask(fx, fy, fw, fh, 12), sight = inset(fx, fy, fw, fh, 12, 9), jy = fy + 52;
  mould(img, outer, [fx, fy, fw, fh], PROF.silver, SV, 3, { wear: tarnish(11, { rub: [[fx + fw / 2, fy + fh - 2, 5]] }) });
  const upper = (X, Y) => sight(X, Y) && Y < jy - 1, lower = (X, Y) => sight(X, Y) && Y > jy + 2;
  glass(img, upper, [fx, fy, fw, fh], { win: [0.2, 0.25, 0.32, 0.7], pil: [0.68], floor: 0.99, cornice: 0.2, glints: [[0.7, 0.45, 0.5]], fox: 0.9, seed: 21 });
  glass(img, lower, [fx, fy, fw, fh], { win: null, pil: [0.12, 0.62], floor: 0.62, cornice: 0, glints: [[0.72, 0.2, 0.3], [0.25, 0.75, 0.2]], fox: 1.2, seed: 22 });
  for (let X = fx + 8; X < fx + fw - 8; X++) { img.px(X, jy - 1, SV[3]); img.px(X, jy, SV[5]); img.px(X, jy + 1, SV[4]); img.px(X, jy + 2, SV[1]); }
  // the lower plate's story: a blow struck it; a star of cracks, the shards round it offset, one shard gone to the backing boards
  const kx = 46, ky = 116; crackStar(img, kx, ky, 19, { seed: 9, rays: 8, shift: true, inside: lower });
  const hole = [[kx - 1, ky - 3], [kx + 7, ky - 8], [kx + 9, ky + 2], [kx + 2, ky + 5]];
  img.poly(hole, (X, Y) => (lower(X, Y) ? idx(BK, 3 + ((X + 1) % 6 === 0 ? -2 : (X + 1) % 6 === 5 ? 1 : 0)) : 0));
  for (const [a, b] of [[0, 1], [1, 2]]) { const [xa, ya] = hole[a], [xb, yb2] = hole[b]; for (let k = 0; k <= 10; k++) { const X = Math.round(lerp(xa, xb, k / 10)), Y = Math.round(lerp(ya, yb2, k / 10)); if (lower(X, Y)) img.px(X, Y, MO[0]); } }
  // the cresting: a pierced silver cartouche with C-scrolls, the castle's bell in its heart, a crape swag drooping across it from two rosettes
  shape(img, (s) => { s.ell(cx, 10, 9, 8, 1); s.ell(cx - 12, 13, 4, 3, 2); s.ell(cx + 12, 13, 4, 3, 2); s.ell(cx, 2.5, 3.5, 2.5, 2); }, { 1: ba(SV, 4), 2: ba(SV, 3) });
  shape(img, (s) => s.ell(cx, 10, 5, 4.5, 1), { 1: { R: LQ, b: 1, mode: 'flat', c: LQ[1] } }); bell(img, cx, 6, SV, 3);
  for (let X = cx - 17; X <= cx + 17; X++) { const v = (X - cx + 17) / 34, sag = Math.round(Math.sin(v * Math.PI) * 6); for (let j = 0; j < 3; j++) img.px(X, 15 + sag + j, idx(CR, j === 0 ? 4 : j === 1 ? 2 : 1)); }
  for (const X of [cx - 9, cx - 2, cx + 6, cx + 12]) { const v = (X - cx + 17) / 34, sag = Math.round(Math.sin(v * Math.PI) * 6); img.px(X, 16 + sag, CR[0]); img.px(X + 1, 17 + sag, CR[0]); }
  for (const X of [cx - 18, cx + 17]) { stamp(img, ['.ab.', 'acdb', '.cd.'], { a: SV[4], b: SV[6], c: SV[2], d: SV[3] }, X - 1, 13); for (let j = 0; j < (X < cx ? 13 : 10); j++) { img.px(X, 17 + j, CR[1]); img.px(X + 1, 17 + j, CR[3]); } }
});

export const ITEMS = [
  lg('lg_cheval_glass', 'A cheval glass: an arched glass in a mitred silver-leaf frame with a shell cresting, swung on pivot screws between black-lacquer uprights with urn finials, on trestle toes and castors; rubbed to the bole where hands tilt it, a crape mourning bow knotted on one upright', 'floor', cheval),
  lg('lg_catoptric_cabinet', 'A catoptric cabinet on a turned stand: a black-lacquer box with its mirror-lined doors folded open flat, the opening a tunnel of silver frames with a little column repeated smaller and flipped at each depth; the back glass cracked so the tunnel breaks; the castle\u2019s bell in the pediment', 'floor', catoptric),
  lg('lg_silvering_table', 'The silverers\u2019 bench: a slate bed in an oak frame tilted by a screw jack to its lead spout, tin foil and mercury on it under a sheet of glass pressed down by iron weights (one gone), a rake, the mercury pot under the spout; a rack of finished plates draining behind, the last one slipped and cracked', 'floor', silvering),
  lg('lg_pier_glass', 'A pier glass over its pier table: a tall silver-leaf frame of two plates (the joint under a silver bead), a pierced cresting with the castle\u2019s bell and a crape swag across it; the lower plate star-cracked with a shard gone to the backing boards; the table\u2019s black stone top split across', 'floor', pierGlass),
];
