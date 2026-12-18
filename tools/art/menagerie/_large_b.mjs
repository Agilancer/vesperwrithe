// The Menagerie, LARGE builder, part B (roster in _large_a.mjs):
//  lg_trapeze_rig      floor 212x224  the flyers' rig: two round masts on iron shoes, guyed to stakes, a spreader beam across their heads;
//                                     a board platform at 136 on the west mast with its iron stay and a rope ladder up to it; two trapeze
//                                     bars (leather-bound grips) hung on hemp; the safety net slung between the masts at 30, an open
//                                     diamond lattice sagging to its foot rope. Story: a torn hole in the net, its broken twine hanging.
//  lg_tamer_pedestal   floor 124x82   the ring's tamer's furniture: a big cat's tub pedestal (34 tall: a turned rim of dull gilt, red
//                                     staves striped in ochre that crowd toward its edges as the drum turns away, an iron foot hoop)
//                                     and a lesser tub beside it with a gilt lozenge, and the hoop stand: an iron tripod and stem with a forked cradle holding
//                                     a 36 px fire hoop bound in tarred rag. Story: the rag charred black over the hoop's crown, cold;
//                                     claw scratches across the big tub's rim.
//  lg_hay_rack         floor 146x122  a hay rack and water trough for the big beasts: two oak posts and a head beam, a rack of oak staves
//                                     stuffed with hay that bulges through and heaps over its rail, a long hewn gritstone trough (water
//                                     level a row under its back rim, one cool sheen row) on two bearers. Story: one stave snapped, its
//                                     ends splintered, the hay spilling out of the break down over the trough; a chip bitten from the rim.
import { mk, lg, hl, vl, rc, on, clr, shade, dk, box, line, poly, atAngle, grain, timber, strut, barV, barH, strap, strapV, rivet, ring, rustRun, chain, hook,
  rope, swag, moved, wicker, net, grit, joint, claws, gnaw, straw, strew, wheel, bell, block, sheave, lantern, step, H, cl, idx, lerp, cylTone,
  GS, WD, I, RU, ST, RP, OC, LT, BZ, DG, WS, SD, DP, WT, FL, GL, HL, LS, CP, E, Z, Img, Shape, render } from './_large_kit.mjs';

// ---------------------------------------------------------------- the trapeze rig
// a round mast x..x+w from y0 to the floor, banded across its width, grain in streaks; iron shoe at the foot
function mast(img, x, y0, yb, w, seed) { for (let y = y0; y <= yb; y++) for (let i = 0; i < w; i++) { const t = 3 + cylTone((i + 0.5) / w) + (y === y0 ? 1 : 0) + grain(y, i, w, seed); img.px(x + i, y, idx(WD, t)); }
  box(img, x - 1, yb - 5, w + 2, 6, I, 2, { hi: 1 }); rivet(img, x, yb - 4, I, 3); }
const trapeze = () => mk(212, 224, (img) => {
  const yb = 223, lx = 14, rx = 190, mw = 6, top = 8, beamY = 14;
  // guys from the mast heads to iron stakes driven into the floor, outboard
  for (const [x0, x1, s] of [[lx + 1, 2, 1], [rx + mw - 2, 209, -1]]) { rope(img, swag(x0, top + 6, x1, yb - 4, 2, 30), { b: 1 }); rope(img, swag(x0, 110, x1 + s * 2, yb - 4, 1, 14), { b: 1 });
    const sx = x1 - 1; for (let j = 0; j < 6; j++) { img.px(sx, yb - 5 + j, I[2]); img.px(sx + 1, yb - 5 + j, I[3]); } ring(img, sx + 1, yb - 6, 1.5, I, 3); }
  mast(img, lx, top, yb, mw, 3); mast(img, rx, top, yb, mw, 5);
  for (const x of [lx, rx]) { box(img, x - 1, top - 3, mw + 2, 3, I, 2, { hi: 2 }); ring(img, x + mw / 2, top - 5, 2, I, 3); }
  // the spreader beam across the mast heads, strapped to each; eyebolts for the trapeze ropes
  timber(img, lx - 4, beamY, rx - lx + mw + 8, 5, { seed: 7, b: 3, hi: 2, checks: 3, knots: 2 });
  for (const x of [lx - 1, rx - 1]) strap(img, x, beamY - 1, mw + 2, { h: 7, b: 2 });
  const eyes = [72, 88, 124, 140]; for (const x of eyes) { ring(img, x + 0.5, beamY + 6.5, 1.5, I, 3); }
  // the trapezes: hemp falls to oak bars with leather-bound grips and iron thimbles; one hangs lower than the other
  for (const [xa, xb, yy] of [[72, 88, 116], [124, 140, 98]]) { rope(img, [[xa, beamY + 8], [xa, yy]], { b: 2 }); rope(img, [[xb, beamY + 8], [xb, yy]], { b: 2 });
    for (let x = xa - 2; x <= xb + 2; x++) { img.px(x, yy + 1, WD[x > xb ? 5 : 4]); img.px(x, yy + 2, WD[3]); img.px(x, yy + 3, WD[2]); }
    for (const g of [xa + 3, xb - 6]) for (let i = 0; i < 4; i++) { img.px(g + i, yy + 1, LT[4]); img.px(g + i, yy + 2, LT[3]); img.px(g + i, yy + 3, LT[2]); if (i % 2) img.px(g + i, yy + 2, LT[2]); }
    for (const x of [xa, xb]) { img.px(x - 1, yy, I[2]); img.px(x + 1, yy, I[3]); img.px(x, yy, I[4]); } }
  // the flyers' platform at 136 on the west mast: an oak board on a forged stay, a hand-rope up to the beam, a rope ladder to the floor
  const py = yb - 136;
  timber(img, lx + mw, py, 26, 4, { seed: 9, b: 3, hi: 2, checks: 1, knots: 0 }); vl(img, lx + mw + 25, py, 4, WD[4]);
  strap(img, lx - 1, py - 1, mw + 4, { h: 6, b: 2, pitch: 3 });
  line(img, lx + mw, py + 16, lx + mw + 20, py + 4, I[3]); line(img, lx + mw, py + 17, lx + mw + 20, py + 5, I[1]); strapV(img, lx + mw - 1, py + 12, 7, { w: 2, b: 2 });
  rope(img, [[lx + mw + 24, py - 1], [lx + mw + 30, beamY + 6]], { b: 2 }); ring(img, lx + mw + 30.5, beamY + 6.5, 1.5, I, 3);
  const lad = [lx + mw + 6, lx + mw + 15]; for (const x of lad) rope(img, swag(x, py + 4, x + 2, yb - 1, 1, 40), { b: 2 });
  for (let y = py + 10, k = 0; y < yb - 4; y += 9, k++) { const dx = Math.round((y - py) / (yb - py) * 2); for (let x = lad[0] + dx + 1; x < lad[1] + dx; x++) { img.px(x, y, WD[x === lad[1] + dx - 1 ? 4 : 3]); img.px(x, y + 1, WD[2]); } }
  // the safety net slung between the masts at 30, its head rope lashed to each mast, the belly sagging to its foot rope; a torn hole
  const nTop = (x) => yb - 34 + Math.sin((x - lx - mw) / (rx - lx - mw) * Math.PI) * 6, nBot = (x) => yb - 30 + Math.sin((x - lx - mw) / (rx - lx - mw) * Math.PI) * 16;
  const hole = (x, y) => { const dx = (x - 128) / 9, dy = (y - (yb - 16)) / 6; return dx * dx + dy * dy < 1; };
  net(img, lx + mw, rx - 1, nTop, nBot, { p: 6, hole, depth: 14 });
  for (const x of [lx + mw, rx - 1]) for (let j = -1; j < 5; j++) img.px(x + (x < 100 ? 0 : 0), Math.round(nTop(x)) + j, ST[j % 2 ? 2 : 4]);
  for (const [x, y, L] of [[122, yb - 13, 6], [126, yb - 12, 9], [131, yb - 12, 5], [135, yb - 14, 7], [120, yb - 18, 3]]) for (let j = 0; j < L; j++) img.px(x + (j > L / 2 ? 1 : 0), y + j, ST[j < 2 ? 3 : 2]);
  strew(img, 30, 70, yb, 4, 51); strew(img, 150, 186, yb, 3, 52);
});

// ---------------------------------------------------------------- the tamer's pedestal and hoop stand
// a painted tub: a drum w wide and h tall standing on yb at x: a turned rim (dull gilt), staves painted red with ochre stripes (spaced by
// the drum's turn, crowding at the edges), an iron foot hoop; banded across its width by the light
function tub(img, x, yb, w, h, o = {}) { const rim = o.rim ?? 4, n = o.stripes ?? 7, y0 = yb - h + 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, th = Math.acos(1 - 2 * u), band = cylTone(u), y = y0 + j;
    let c; if (j < rim) { c = idx(OC, 2 + band + (j === 0 ? 1 : j === rim - 1 ? -1 : 0)); }
    else if (j >= h - 3) { c = idx(I, 2 + band + (j === h - 3 ? 1 : 0)); }
    else { const s = n ? (th / Math.PI * n + (o.ph ?? 0.25)) % 1 : 1; c = s < 0.42 ? idx(OC, 2 + band - (j === rim ? 1 : 0)) : idx(RP, 3 + band - (j === rim ? 1 : 0)); }
    img.px(x + i, y, c); }
  if (o.star) { const cx = x + Math.round(w * 0.56), cy = y0 + Math.round(h * 0.55); for (let yy = -5; yy <= 5; yy++) for (let xx = -4; xx <= 4; xx++) { const e = Math.abs(xx) / 4.5 + Math.abs(yy) / 5.5; if (e > 1) continue; img.px(cx + xx, cy + yy, e > 0.62 ? (xx >= 0 ? OC[3] : OC[2]) : e > 0.3 ? RP[2] : (xx >= 0 ? OC[3] : OC[2])); } } }
const pedestal = () => mk(124, 82, (img) => {
  const yb = 81;
  // the big cat's tub on a low oak base board, and its lesser fellow
  box(img, 3, yb - 2, 42, 3, WD, 2, { hi: 1 }); tub(img, 6, yb - 3, 36, 31, { stripes: 8, ph: 0.2 });
  box(img, 47, yb - 2, 28, 3, WD, 2, { hi: 1 }); tub(img, 49, yb - 3, 24, 18, { stripes: 0, star: true, rim: 3 }); rustRun(img, 66, yb - 6, 3);
  // paint worn off the big tub's rim where the beasts land and turn; claws raked across its upper staves
  for (const [x0, x1] of [[14, 22], [27, 33]]) for (let x = x0; x < x1; x++) { img.px(x, yb - 33, WD[4]); img.px(x, yb - 32, WD[3]); }
  claws(img, 28, yb - 28, { n: 4, len: 14, gap: 3.2, ang: 1.15, fan: 0.05, lip: WD[4], seed: 14, curve: 0.1, w2: false });
  shade(img, 6, yb - 29, 36, 1, -1);
  // the hoop stand: an iron tripod (two legs seen, the third behind), a collar, the stem, a forked cradle holding the hoop
  const hx = 100, hc = 30, hr = 18;
  for (const [x0, s] of [[84, -1], [115, 1]]) { line(img, x0, yb, hx - s * 2, yb - 16, I[s > 0 ? 3 : 2]); line(img, x0 + 1, yb, hx - s * 2 + 1, yb - 16, I[s > 0 ? 4 : 1]); box(img, x0 - 1, yb - 1, 4, 2, I, 2, { hi: 1 }); }
  vl(img, hx, yb - 10, 10, I[1]);
  box(img, hx - 2, yb - 19, 5, 4, I, 2, { hi: 1 }); barV(img, hx - 1, hc + hr - 2, yb - 19 - (hc + hr - 2), 3, { b: 2 });
  box(img, hx - 3, hc + hr + 1, 7, 3, I, 2, { hi: 1 });
  // the fire hoop: an iron ring bound with tarred rag in wraps, charred black over its crown, ash-grey where it burnt through
  for (let y = hc - hr - 2; y <= hc + hr + 2; y++) for (let x = hx - hr - 2; x <= hx + hr + 2; x++) { const dx = x + 0.5 - hx - 0.5, dy = y + 0.5 - hc, d = Math.hypot(dx, dy); if (d > hr + 1.6 || d < hr - 1.6) continue;
    const a = Math.atan2(dy, dx), l = (dx * 0.6 - dy * 0.8) / d, wrap = ((a / (Math.PI * 2) * 34 + (d - hr) * 0.6) % 1 + 1) % 1, burnt = Math.sin(a) < -0.35 + 0.25 * Math.sin(a * 5);
    let c; if (burnt) c = wrap < 0.3 ? DP[0] : wrap < 0.75 ? DP[1] : (Math.sin(a * 9) > 0.6 ? E.limeH[0] : DP[2]); else c = wrap < 0.28 ? DG[1] : idx(ST, 1 + (l > 0.4 ? 1 : 0) + (d > hr + 0.6 && l > 0 ? 1 : 0));
    img.px(x, y, c); }
  // the cradle: a forged U that hugs the hoop's foot from outside, bolted to the stem's head
  for (let a = Math.PI / 2 - 0.62; a <= Math.PI / 2 + 0.62; a += 0.03) { const x = Math.round(hx + 0.5 + Math.cos(a) * (hr + 2.6) - 0.5), y = Math.round(hc + Math.sin(a) * (hr + 2.6)); img.px(x, y, Math.cos(a) > 0 ? I[3] : I[2]); img.px(x, y + 1, I[1]); }
  for (const s of [-1, 1]) { const a = Math.PI / 2 - s * 0.62, x = Math.round(hx + Math.cos(a) * (hr + 2.6)), y = Math.round(hc + Math.sin(a) * (hr + 2.6)); rivet(img, x - (s > 0 ? 1 : 0), y - 1, I, 3); }
  for (const [a, L] of [[0.3, 4], [2.6, 3], [1.2, 2]]) { const x = Math.round(hx + Math.cos(a) * (hr + 1)), y = Math.round(hc + Math.sin(a) * (hr + 1)); for (let j = 1; j <= L; j++) img.px(x + (j > 2 ? 1 : 0), y + j, ST[j < 2 ? 2 : 1]); }
  strew(img, 0, 80, yb, 4, 61); straw(img, 76, 86, yb, 3, { seed: 62, proud: 1 });
});

// ---------------------------------------------------------------- the hay rack and water trough
const hayRack = () => mk(146, 122, (img) => {
  const yb = 121, lx = 4, rx = 133, pw = 9, beam = 6, r0 = 30, r1 = 68;
  // the posts and head beam
  timber(img, lx, beam + 6, pw, yb - beam - 6, { seed: 21, b: 3, checks: 3, knots: 1, wear: [[60, 76]] }); timber(img, rx, beam + 6, pw, yb - beam - 6, { seed: 22, b: 3, checks: 3, knots: 1 });
  timber(img, 0, beam, 146, 6, { seed: 23, b: 3, hi: 2, checks: 2, knots: 2 }); vl(img, 0, beam, 6, WD[1]); vl(img, 145, beam, 6, WD[2]);
  shade(img, lx, beam + 6, pw, 2, -1); shade(img, rx, beam + 6, pw, 2, -1);
  for (const x of [lx, rx]) { strap(img, x - 1, r0 - 1, pw + 2, { h: 3, b: 2, pitch: 4 }); strap(img, x - 1, r1, pw + 2, { h: 3, b: 2, pitch: 4 }); }
  // the hay behind the staves: four big clumps stuffed in, each solid and banded (lit along its upper right, dark along its lower left, a dark seam
  // where it lies over the next), the dark of the rack between them; a few stalks laid along their tops
  for (let y = r0 + 2; y < r1; y++) for (let x = lx + pw; x < rx; x++) img.px(x, y, DP[1]);
  const clumps = [[30, 47, 24, 17, 1], [62, 52, 21, 16, 2], [95, 46, 24, 17, 3], [124, 51, 15, 15, 4]];
  for (const [cx, cy, rx2, ry2, sd] of clumps) for (let y = r0 + 2; y < r1; y++) for (let x = lx + pw; x < rx; x++) {
    const u = (x + 0.5 - cx) / rx2, v = (y + 0.5 - cy) / ry2, a = Math.atan2(v, u), rr = Math.hypot(u, v) / (0.86 + 0.14 * Math.sin(a * 3 + sd * 1.7)); if (rr > 1) continue;
    const lit = u * 0.6 - v * 0.8; let t = rr > 0.86 && lit < 0 ? 1 : lit > 0.42 ? 3 : lit < -0.48 ? 1 : 2; if (rr > 0.93 && lit < -0.2) t = 0; img.px(x, y, ST[t]); }
  for (let k = 0; k < 22; k++) { const [cx, cy, rx2, ry2] = clumps[k % 4], ang = -0.2 - H(k, 72, 1) * 1.3, x = Math.round(cx + Math.cos(ang) * rx2 * 0.6), y = Math.round(cy + Math.sin(ang) * ry2 * 0.62), d = (H(k, 72, 3) - 0.5) * 0.8, L = 4 + Math.floor(H(k, 72, 4) * 4);
    for (let s2 = 0; s2 < L; s2++) { const X = Math.round(x + s2), Y = Math.round(y + s2 * d); if (Y > r0 + 1 && Y < r1) img.px(X, Y, ST[s2 < L - 2 ? 4 : 3]); } }
  // hay, not sacks: stalk ends bristling out of each clump's rim into the dark, and a few darker stalks laid across its body
  clumps.forEach(([cx, cy, rx2, ry2, sd]) => { for (let k = 0; k < 11; k++) { const a = -Math.PI * (0.05 + 0.9 * H(k, sd, 76)) - (H(k, sd, 77) > 0.7 ? Math.PI * 0.4 : 0), rr = 0.86 + 0.14 * Math.sin(a * 3 + sd * 1.7);
      const x0 = cx + Math.cos(a) * rx2 * rr * 0.92, y0 = cy + Math.sin(a) * ry2 * rr * 0.92, L = 3 + Math.floor(H(k, sd, 78) * 3), da = (H(k, sd, 79) - 0.5) * 0.9;
      for (let j = 0; j < L; j++) { const X = Math.round(x0 + Math.cos(a + da) * j), Y = Math.round(y0 + Math.sin(a + da) * j); if (Y > r0 + 1 && Y < r1 && X >= lx + pw && X < rx) img.px(X, Y, ST[j < L - 1 ? 3 : 2]); } }
    for (let k = 0; k < 5; k++) { const x0 = cx + (H(k, sd, 81) - 0.5) * rx2 * 1.1, y0 = cy + (H(k, sd, 82) - 0.3) * ry2 * 0.9, L = 5 + Math.floor(H(k, sd, 83) * 4), d = 0.35 + H(k, sd, 84) * 0.3;
      for (let j = 0; j < L; j++) { const X = Math.round(x0 + j), Y = Math.round(y0 + j * d); if (img.get(X, Y) === ST[2] || img.get(X, Y) === ST[3]) img.px(X, Y, ST[1]); } } });
  // the staves: eight squared oak rods, 6 px, on a 14 px pitch (8 px of hay between), set in the top and bottom rails; the fifth snapped
  const sx = (i) => lx + pw + 8 + i * 14, brk = sx(4), stave = (x, y) => { for (let i = 0; i < 6; i++) img.px(x + i, y, idx(WD, 3 + cylTone((i + 0.5) / 6))); };
  for (let i = 0; i < 8; i++) { const x = sx(i); if (i === 4) continue; for (let y = r0 + 1; y < r1; y++) stave(x, y); }
  for (let y = r0 + 1; y < r0 + 13; y++) stave(brk + (y > r0 + 9 ? 1 : 0), y); for (let y = r1 - 9; y < r1; y++) stave(brk - (y < r1 - 6 ? 1 : 0), y);
  for (const [x, y, c] of [[brk + 2, r0 + 13, 5], [brk + 3, r0 + 13, 4], [brk + 5, r0 + 13, 3], [brk + 3, r0 + 14, 4], [brk, r1 - 10, 4], [brk + 2, r1 - 10, 5], [brk - 1, r1 - 10, 3]]) img.px(x, y, WD[c]);   // the splintered ends
  timber(img, lx + pw, r0 - 2, rx - lx - pw, 4, { seed: 24, b: 3, hi: 2, checks: 1 }); timber(img, lx + pw, r1, rx - lx - pw, 4, { seed: 25, b: 2, checks: 1 });
  straw(img, lx + pw, rx - 1, r0 - 2, 7, { seed: 73, proud: 10, prof: (u) => 0.55 + 0.45 * Math.sin(Math.PI * u) * (0.8 + 0.2 * Math.sin(u * 13)) });
  // the spill: hay tumbling from the break, over the bottom rail, down onto the trough's rim and the floor
  const tY = yb - 27;
  // the hay bulging out through the break in a lit mound over the broken ends, loose stalks falling from it to a heap on the trough
  for (let k = 0; k < 16; k++) { const y = r0 + 15 + Math.floor(H(k, 75, 1) * (r1 - r0 - 26)), side = k % 2 ? 1 : -1, a = Math.PI / 2 - side * (0.5 + H(k, 75, 2) * 0.7), L = 4 + Math.floor(H(k, 75, 3) * 4);
    for (let j = 0; j < L; j++) img.px(Math.round(brk + 1 + side * 0.5 + Math.cos(a) * j * side * side), Math.round(y + Math.sin(a) * j * 0.6), ST[j < L - 2 ? 3 : (k % 3 ? 4 : 2)]); }
  for (let k = 0; k < 5; k++) { const x = brk - 3 + Math.floor(H(k, 76, 1) * 9), y = r0 + 16 + Math.floor(H(k, 76, 2) * 18), a = (H(k, 76, 3) - 0.5) * 1.6, L = 3 + Math.floor(H(k, 76, 4) * 3); for (let j = 0; j < L; j++) img.px(Math.round(x + Math.cos(a) * j), Math.round(y + Math.sin(a) * j), ST[k % 3 ? 3 : 4]); }
  for (const [x, y, L, d] of [[brk - 1, r1 + 6, 4, 1], [brk + 4, r1 + 13, 3, -1], [brk + 1, r1 + 20, 4, 1]]) for (let j = 0; j < L; j++) img.px(x + (j > 1 ? d : 0), y + j, ST[j ? 2 : 3]);
  // the trough: one hewn gritstone block on two bearers; the back rim higher than the front, the water a row under it with a sheen
  grit(img, 14, yb - 4, 14, 5, { seed: 26, b: 3 }); grit(img, 114, yb - 4, 14, 5, { seed: 27, b: 3 });
  const tx0 = 10, tx1 = 132;
  for (let x = tx0 + 2; x < tx1 - 2; x++) { img.px(x, tY - 2, GS[6]); img.px(x, tY - 1, GS[4]); }
  for (let x = tx0 + 3; x < tx1 - 3; x++) { img.px(x, tY, (x >> 2) % 5 === 1 ? WT[3] : WT[2]); img.px(x, tY + 1, WT[1]); }
  grit(img, tx0, tY + 2, tx1 - tx0, yb - 4 - tY - 2, { seed: 28, b: 4, chips: { tl: 2, tr: 3, bl: 1 } });
  shade(img, tx0 + 1, tY + 3, tx1 - tx0 - 2, 1, -1);
  // a chip bitten out of the front rim, a crack running down from it, a damp foot
  clr(img, 52, tY + 2, 5, 2); clr(img, 53, tY + 4, 3, 1); on(img, 52, tY + 4, GS[6]); on(img, 56, tY + 4, GS[3]);
  poly(img, [[54, tY + 5], [55, tY + 9], [54, tY + 13], [56, tY + 18]], GS[1]);
  for (let x = tx0 + 1; x < tx1 - 1; x++) { const d = H(x >> 2, 3, 81) < 0.6 ? 2 : 1; for (let j = 0; j < d; j++) dk(img, x, yb - 5 - j, -1); }
  straw(img, brk - 10, brk + 14, tY - 2, 4, { seed: 79, proud: 4 }); straw(img, 32, 56, yb, 4, { seed: 80, proud: 2 }); strew(img, 70, 110, yb, 5, 81);
});

export const ITEMS = [
  lg('lg_trapeze_rig', 'The flyers\' trapeze rig: two guyed masts and a spreader beam, a board platform at 136 with a rope ladder, two trapezes with leather-bound bars, and the safety net slung at 30 with a torn hole in its belly', 'floor', trapeze),
  lg('lg_tamer_pedestal', 'The tamer\'s furniture: a big cat\'s tub pedestal striped red and ochre under a dull gilt rim, a lesser tub with a gilt lozenge, and the fire hoop on its iron tripod stand, its rag charred black over the crown; claw scratches across the big tub', 'floor', pedestal),
  lg('lg_hay_rack', 'A hay rack and water trough for the big beasts: oak posts and a head beam, a rack of staves stuffed with hay, a hewn gritstone trough with level water; one stave snapped and the hay spilling through the break, a chip bitten from the rim', 'floor', hayRack),
];
