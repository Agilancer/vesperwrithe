// The Menagerie, LARGE builder. ROSTER (large 9, extras 23). Floor line = the last row; heights in px over it (Straker 64, 1 m = 37 px).
// LARGE (the showpieces: each a working thing at real size, built as the real one is built, lit from the upper right):
//  lg_beast_wagon      floor 180x108  a circus beast wagon (106 tall, wheels 34 and 40): an oak undercarriage (reach, bolster and fifth
//                                     wheel, leaf springs, axle beds) on spoked wheels (tyre, felloes, spokes, nave hoops, linchpins), a
//                                     framed body in faded show red with ochre carving: a painted panel with the Chimera's emblem (dull),
//                                     the barred side (round bars 3 wide on an 8 pitch, a riveted cross-strap, rust collars) over a
//                                     strawed cage, a panel with a wreathed star; a moulded cornice, a scrolled crest with a bell finial,
//                                     the travel cover rolled and tied under the eave; the pole lowered to the floor, a bucket on its hook,
//                                     the rear step, a chock under the wheel. Story: three fresh claw furrows raked through the paint of
//                                     the sill from inside the bars.
//  lg_feeding_crane    floor 150x176  a post crane over a pit: an oak mast in a gritstone socket with raking spurs, a rising jib on a
//                                     brace, sheaves at the mast head and the jib head, a winch on the mast at a keeper's reach (cheeks,
//                                     drum wound with rope, crank, ratchet and pawl), the rope down to a swivel hook and a lidded meat
//                                     basket of iron-strapped wicker (its foot 90 over the floor). Story: claw furrows up the mast where
//                                     beasts leapt for the basket, the mast foot gnawed.
//  lg_weighing_frame   floor 164x118  a beast weighing frame: two oak posts on padstones with knee braces under a cross-beam, a forged
//                                     steelyard hung at its fulcrum (short arm to the load hook, a long notched arm with the sliding
//                                     poise), chains to a spreader and down to a railed oak cradle resting on its stop blocks.
//                                     Story: a slate on the post chalked with tallies (no letters), the cradle's boards hoof-worn.
//  lg_bell_post        floor 64x158   the keepers' feeding bell (the castle's BELL): an oak post on a two-step gritstone base, a swan-neck
//                                     iron bracket under a little pent hood, the bronze bell in its yoke with a lever, the rope down to a
//                                     cleat at 104 (out of the beasts' reach), its tail chewed ragged. Story: the post foot scored by claws.
//  (b) lg_trapeze_rig, lg_tamer_pedestal, lg_hay_rack; (c) lg_muzzle_rack, lg_broken_door: rosters in their parts.
// EXTRAS (_extras_a..d): decals 10, trims 6, columns 5, lights 2; roster in _extras_a.mjs.
import { mk, lg, hl, vl, rc, on, clr, shade, dk, box, line, poly, atAngle, grain, timber, strut, barV, barH, strap, strapV, rivet, ring, rustRun, chain, hook,
  rope, swag, moved, wicker, grit, joint, claws, gnaw, straw, strew, wheel, bell, block, sheave, lantern, step, H, cl, idx, lerp,
  GS, WD, I, RU, ST, RP, OC, LT, BZ, DG, WS, SD, DP, WT, FL, GL, HL, LS, CP, E, Z, Img, Shape, render } from './_large_kit.mjs';

// ---------------------------------------------------------------- the beast wagon
// a moulded frame round a sunk panel (x, y, w, h outer), the carving in dull gilt lit on its top and east, a field of boards inside
function panel(img, x, y, w, h, field) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = Math.min(i, j, w - 1 - i, h - 1 - j); if (e > 2) continue;
    let t = 2; if (e === 0) t = (j === 0 || i === w - 1) && !(i === 0 || j === h - 1) ? 3 : 1; else if (e === 1) t = (j === 1 || i === w - 2) ? 3 : 2; else t = (j === h - 3 || i === 2) ? 1 : 2;
    img.px(x + i, y + j, idx(OC, t)); }
  for (const [cx, cy] of [[x + 1, y + 1], [x + w - 3, y + 1], [x + 1, y + h - 3], [x + w - 3, y + h - 3]]) { rc(img, cx, cy, 2, 2, OC[3]); img.px(cx, cy + 1, OC[1]); }   // corner bosses
  for (let j = 3; j < h - 3; j++) for (let i = 3; i < w - 3; i++) { const bd = (i - 3) % 7; img.px(x + i, y + j, bd === 6 ? field[0] : j === 3 ? field[0] : field[bd === 5 ? 2 : 1]); }
}
// a lion's mask, front on, in dull gilt (the show's beast): a scalloped mane lit on its upper right, the face an inverted egg, slit eyes,
// a broad nose and the muzzle pads; centred on (cx, cy), the mane r across
function lionMask(img, cx, cy, r = 9) {
  // the mane: a ring of pointed locks, ochre, each lock's west side in shade, the upper-right locks lit
  for (let y = Math.floor(cy - r - 2); y <= cy + r + 2; y++) for (let x = Math.floor(cx - r - 2); x <= cx + r + 2; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, a = Math.atan2(dy, dx), d = Math.hypot(dx, dy), ph = ((a * 11 / (Math.PI * 2) + 0.25) % 1 + 1) % 1, rim = r - 1.6 + 2.6 * (1 - Math.abs(ph - 0.5) * 2);
    if (d > rim) continue; const l = (dx * 0.6 - dy * 0.8) / Math.max(1, d); img.px(x, y, ph < 0.3 ? OC[1] : idx(OC, 2 + (l > 0.5 && ph > 0.55 ? 1 : 0))); }
  // the face: an inverted egg, lit on its east half, ringed by the ruff's shadow
  const HW = { '-5': 3, '-4': 4, '-3': 5, '-2': 5, '-1': 5, '0': 5, '1': 4, '2': 4, '3': 3, '4': 3, '5': 2 };
  for (let y = -6; y <= 6; y++) { const hw = HW[y] ?? (y < 0 ? 2 : 1); for (let x = -hw - 1; x <= hw; x++) img.px(cx + x, cy + y, OC[1]); }
  for (let y = -5; y <= 5; y++) { const hw = HW[y]; for (let x = -hw; x < hw; x++) img.px(cx + x, cy + y, x >= 0 ? OC[3] : x === -hw ? OC[1] : OC[2]); }
  for (const [ex, ey] of [[-6, -6], [4, -6]]) { rc(img, cx + ex, cy + ey, 2, 2, ex > 0 ? OC[3] : OC[2]); img.px(cx + ex + (ex > 0 ? 0 : 1), cy + ey + 1, RP[1]); }   // the ears
  hl(img, cx - 4, cy - 3, 3, OC[2]); hl(img, cx + 1, cy - 3, 3, OC[2]);                                                                         // the brows' shadow
  hl(img, cx - 3, cy - 2, 2, RP[1]); hl(img, cx + 1, cy - 2, 2, RP[1]);                                                                         // the eyes
  vl(img, cx - 1, cy - 1, 2, OC[2]);                                                                                                            // the nose bridge's shade
  hl(img, cx - 2, cy + 1, 4, RP[1]); hl(img, cx - 1, cy + 2, 2, RP[1]); img.px(cx, cy + 3, RP[1]);                                              // nose, philtrum
  poly(img, [[cx - 3, cy + 3], [cx - 2, cy + 4], [cx + 1, cy + 4], [cx + 2, cy + 3]], RP[1]);                                                  // the mouth
}
const wagon = () => mk(180, 112, (out) => { const img = moved(out, 0, 4);
  const yb = 107, fx = 38, fr = 17, rx = 140, rr = 20, fcy = yb + 0.5 - fr, rcy = yb + 0.5 - rr;
  // --- behind the wheels: the reach, the bolster and fifth wheel, the springs, the axle beds
  timber(img, 36, 83, 108, 4, { seed: 4, b: 2 });
  timber(img, 22, 75, 32, 4, { seed: 5, b: 2 }); strap(img, 20, 79, 36, { h: 2, b: 2 });
  box(img, 28, 88, 20, 4, WD, 2); box(img, 126, 85, 28, 4, WD, 2);
  for (let k = 0; k < 3; k++) for (let x = 118; x <= 162; x++) { const u = (x - 140) / 22, y = Math.round(80 + k + 4 * (1 - u * u) - (k ? 0 : 0)); if (Math.abs(u) * 22 > 22 - k * 5) continue; img.px(x, y, I[k === 0 ? 4 : 2]); }
  for (const x of [118, 162]) { vl(img, x, 76, 5, I[2]); vl(img, x + 1, 76, 5, I[3]); }
  // the pole, lowered: from the front hounds forward and down to the floor, an iron eye at its tip
  strut(img, 40, 92, 4, 104, 4, { seed: 8, b: 3, round: true }); box(img, 2, 102, 4, 4, I, 2, { hi: 1 }); ring(img, 2, 104, 2, I, 3);
  // --- the body: sill, corner and mid posts, top rail, panels, the barred cage
  const bx0 = 16, bx1 = 167, top = 25, sill = 69;
  // interior of the cage, behind the bars: dark boards, a slant of light from the upper right, straw on its floor
  for (let y = top + 6; y < sill; y++) for (let x = 57; x <= 125; x++) { const lane = (x - 57) % 9, lightBand = (x - 57) + (y - top) * 0.9 > 52 && (x - 57) + (y - top) * 0.9 < 74; img.px(x, y, lane === 0 ? DP[0] : lightBand ? WD[1] : DP[1]); }
  claws(img, 104, top + 12, { n: 4, len: 15, gap: 3, ang: 1.25, fan: 0.06, dark: DP[0], lip: WD[3], seed: 7, curve: 0.1 });
  straw(img, 57, 125, sill - 1, 6, { seed: 11, b: 1, proud: 3, spread: 0.5, density: 4, prof: (u) => 0.4 + 0.6 * Math.pow(Math.sin(Math.PI * (u * 0.8 + 0.1)), 0.6) });
  shade(img, 57, top + 6, 69, 4, -1);
  // posts and rails in faded show red, an ochre bead let into their faces
  const post = (x, w, seed) => { for (let j = top; j < sill; j++) for (let i = 0; i < w; i++) { let t = 3 + (i === w - 1 ? 1 : i === 0 ? -1 : 0) + grain(j, i, w, seed); img.px(x + i, j, idx(RP, t)); } vl(img, x + 2, top + 5, sill - top - 9, OC[2]); vl(img, x + w - 2, top + 5, sill - top - 9, OC[3]); };
  post(bx0, 6, 1); post(52, 5, 2); post(126, 5, 3); post(162, 6, 4);
  for (let y = top; y < top + 6; y++) for (let x = bx0; x <= bx1; x++) img.px(x, y, idx(RP, 3 + (y === top ? 1 : y === top + 5 ? -1 : 0) + grain(x, y - top, 6, 9)));
  hl(img, bx0 + 3, top + 3, bx1 - bx0 - 5, OC[2]);
  panel(img, 22, top + 6, 30, sill - top - 6, [RP[1], RP[2], RP[3]]); lionMask(img, 37, top + 25, 10);
  panel(img, 131, top + 6, 31, sill - top - 6, [RP[1], RP[2], RP[3]]);
  // the rear panel's wreathed star: leaf pairs round a five-point star, dull gilt
  { const cx = 146.5, cy = top + 24.5; for (let k = 0; k < 9; k++) { const a = Math.PI * (0.62 + k * 0.205), px = Math.round(cx + Math.cos(a) * 8), py = Math.round(cy + Math.sin(a) * 8), q = Math.PI * (0.38 - k * 0.205), qx = Math.round(cx + Math.cos(q) * 8), qy = Math.round(cy + Math.sin(q) * 8);
      img.px(px, py, OC[2]); img.px(px - 1, py, OC[1]); img.px(qx, qy, OC[3]); img.px(qx + 1, qy, OC[2]); }
    for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const a = Math.atan2(y + 0.5, x + 0.5) + Math.PI / 2, r = Math.hypot(x + 0.5, y + 0.5), k = ((a % (Math.PI * 2 / 5)) + Math.PI * 2 / 5) % (Math.PI * 2 / 5) / (Math.PI * 2 / 5), lim = 2 + 3.4 * Math.abs(1 - 2 * k) ** 1.6; if (r < lim) img.px(Math.round(cx + x), Math.round(cy + y), x + y < 0 ? OC[2] : OC[3]); } }
  // the sill: a heavy oak sill painted red, its top arris worn to the wood where the beasts' paws and the keepers' boots go
  for (let y = sill; y < sill + 7; y++) for (let x = bx0 - 2; x <= bx1 + 2; x++) { let t = 3 + (y === sill ? 1 : y >= sill + 5 ? -1 : 0) + grain(x, y - sill, 7, 13); img.px(x, y, idx(RP, t)); }
  hl(img, bx0 - 2, sill + 2, bx1 - bx0 + 5, OC[2]); hl(img, bx0 - 2, sill, bx1 - bx0 + 5, RP[4]);
  for (const [x0, x1] of [[60, 74], [92, 100], [112, 122]]) for (let x = x0; x < x1; x++) { img.px(x, sill, WD[4]); if (H(x, 3, 1) < 0.6) img.px(x, sill + 1, WD[3]); }
  // the bars: round iron 3 wide on an 8 pitch, from a top bar-rail into the sill, a riveted cross-strap, rust collars at the feet
  strap(img, 56, top + 6, 71, { h: 2, b: 2 });
  for (let k = 0; k < 9; k++) { const x = 59 + k * 8; barV(img, x, top + 8, sill - top - 8, 3); rc(img, x - 1, sill - 2, 5, 2, RU[1]); img.px(x + 3, sill - 2, RU[2]); img.px(x - 1, sill - 1, RU[0]); rustRun(img, x + 1, sill + 1, 3 + (k % 3)); }
  strap(img, 56, top + 22, 71, { h: 3, b: 2 }); for (let k = 0; k < 9; k++) rivet(img, 59 + k * 8 + 1, top + 23, I, 3);
  // --- the cornice, the roof, the crest with its bell finial
  for (let y = 16; y < top; y++) { const row = y - 16, ext = row < 2 ? 5 : row < 4 ? 4 : row < 6 ? 3 : 2; for (let x = bx0 - ext; x <= bx1 + ext; x++) { let c;
      if (row === 0) c = WD[4]; else if (row === 1) c = WD[3]; else if (row === 2) c = OC[3]; else if (row === 3) c = OC[1]; else if (row < 7) c = idx(RP, 3 + (row === 4 ? 1 : 0)); else c = RP[1];
      if (x === bx1 + ext && row > 1) c = step(c, 1); if (x === bx0 - ext) c = step(c, -1); img.px(x, y, c); } }
  for (let x = bx0 + 1; x <= bx1 - 2; x += 5) { img.px(x, 22, OC[1]); img.px(x + 1, 22, OC[2]); img.px(x + 2, 22, OC[2]); img.px(x, 23, RP[1]); img.px(x + 1, 23, RP[1]); img.px(x + 2, 23, OC[1]); }   // the bed mould's dentil blocks
  shade(img, bx0, top, bx1 - bx0 + 1, 2, -1);                                                                                    // the cornice's shadow on the top rail
  for (let y = 12; y < 16; y++) for (let x = bx0 - 3; x <= bx1 + 3; x++) img.px(x, y, idx(WD, (y === 12 ? 3 : 2) + (x === bx1 + 3 ? 1 : 0)));
  // the crest: a scrolled board with a cartouche, a turned bell finial on it
  { const cx = 91; for (let y = 3; y < 12; y++) for (let x = cx - 26; x <= cx + 26; x++) { const u = Math.abs(x - cx) / 26, prof = 9 - 9 * Math.pow(u, 1.6) - (u > 0.55 ? 2 * Math.sin((u - 0.55) * 14) : 0); if (12 - y > prof + 0.5) continue; img.px(x, y, idx(OC, 2 + (y === 12 - Math.round(prof) ? 1 : 0) + (x > cx + 20 ? 0 : 0))); }
    for (let y = 5; y < 12; y++) for (let x = cx - 5; x <= cx + 5; x++) { const e = Math.hypot((x + 0.5 - cx) / 5.5, (y + 0.5 - 8.5) / 3.6); if (e > 1) continue; img.px(x, y, e > 0.72 ? OC[x > cx ? 3 : 2] : e > 0.45 ? RP[2] : RP[1]); }
    bell(img, cx, -3, 9, 8, { clapper: 0, b: 3 }); }
  // the travel cover, rolled and tied under the eave over the bars: a canvas roll in three tones, its ties
  for (let y = top + 1; y < top + 6; y++) for (let x = 58; x <= 124; x++) { const v = (y - top - 1) / 5, sp = ((x - 58) + (y - top) * 2) % 11; img.px(x, y, idx(ST, (v < 0.25 ? 3 : v < 0.6 ? 2 : 1) - (sp === 0 ? 1 : 0))); }
  for (const x of [66, 91, 116]) { vl(img, x, top, 7, LT[2]); vl(img, x + 1, top, 7, LT[3]); img.px(x, top + 7, LT[1]); }
  // --- the wheels (in front of everything under the body)
  wheel(img, fx, fcy, fr, { n: 10, nave: 4, ph: 0.25, seed: 3 });
  wheel(img, rx, rcy, rr, { n: 12, nave: 5, ph: 0.1, seed: 5 });
  // the rear step hung under the sill, a bucket on its hook under the body, a chock under the rear wheel
  strapV(img, 164, sill + 7, 14, { b: 2 }); strapV(img, 170, sill + 7, 14, { b: 2 }); for (const y of [sill + 13, sill + 20]) strap(img, 163, y, 10, { h: 2, b: 2 });
  vl(img, 101, sill + 7, 6, I[2]); hook(img, 100, sill + 12, { len: 2 });
  { const x = 95, y = sill + 21; for (let a = 0; a < Math.PI; a += 0.1) img.px(Math.round(x + 6 + Math.cos(a) * 6), Math.round(y - Math.sin(a) * 5), I[2]);
    for (let j = 0; j < 10; j++) for (let i = 0; i < 13 - (j > 6 ? 1 : 0); i++) { const xx = x + i + (j > 6 ? 0 : 0), st = (i % 4 === 3); img.px(xx, y + j, idx(WD, 2 + (i === 12 ? 1 : i === 0 ? -1 : 0) + (st ? -1 : 0) + (j === 0 ? 1 : 0))); }
    strap(img, x, y + 2, 13, { h: 1, b: 3 }); strap(img, x, y + 7, 13, { h: 1, b: 2 }); }
  { const x = 118; for (let j = 0; j < 7; j++) for (let i = 0; i < 9; i++) { if (i > j + 2) continue; img.px(x + i, yb - 6 + j, idx(WD, 3 + (i === j + 2 ? 1 : 0) + (j === 6 ? -1 : 0))); } }
  // wear: the paint rubbed to the oak at hand height on the posts' arrises; the cover's shadow on the bars
  for (const [x, y0, n] of [[21, sill - 16, 6], [56, sill - 12, 4], [130, sill - 14, 5], [167, sill - 18, 7]]) for (let j = 0; j < n; j++) img.px(x, y0 + j, WD[j % 3 ? 3 : 4]);
  shade(img, 57, top + 8, 69, 1, -1);
  strew(img, 52, 70, yb, 4, 9); strew(img, 150, 172, yb, 3, 10);
});


// ---------------------------------------------------------------- the feeding crane
const crane = () => mk(158, 178, (img) => {
  const yb = 177, mx = 21, mw = 9, mTop = 14;
  // the socket: a gritstone plinth and a socket block, the mast set into it, packed with iron wedges
  grit(img, 5, yb - 7, 42, 8, { seed: 2, b: 4, chips: { tl: 2, br: 1 } }); joint(img, 24, yb - 6, 6, true);
  grit(img, 12, yb - 15, 27, 8, { seed: 3, b: 4, chips: { tr: 2 } });
  // the raking spurs, their feet on the plinth, their heads strapped to the mast
  strut(img, mx + 1, yb - 33, 8, yb - 8, 4, { seed: 6, b: 2 }); strut(img, mx + mw - 1, yb - 33, 44, yb - 8, 4, { seed: 7, b: 3 });
  // the mast
  timber(img, mx, mTop, mw, yb - 15 - mTop, { seed: 11, b: 3, checks: 4, knots: 2, wear: [[yb - 70 - mTop, yb - 52 - mTop]] });
  for (const y of [yb - 33, yb - 17]) { strap(img, mx - 1, y, mw + 2, { h: 3, b: 2, pitch: 5, p0: 2 }); }
  rc(img, mx - 1, yb - 16, 2, 2, I[2]); rc(img, mx + mw - 1, yb - 16, 2, 2, I[3]);
  box(img, mx - 1, mTop - 3, mw + 2, 3, I, 2, { hi: 2 });                                                     // the iron cap on the mast head
  // the brace and the jib, the stay from the mast head to the jib head
  strut(img, mx + mw, 104, 80, 40, 4, { seed: 9, b: 3 });
  strut(img, mx + mw, 52, 134, 24, 5, { seed: 12, b: 3, ext0: -1 });
  strapV(img, mx + mw - 1, 44, 14, { w: 3, b: 2, pitch: 6 }); strapV(img, mx + mw - 1, 99, 10, { w: 3, b: 2, pitch: 5 });
  for (const [x, y] of [[76, 36], [79, 35]]) { img.px(x, y, I[3]); img.px(x, y + 1, I[2]); img.px(x, y + 2, I[1]); }
  line(img, mx + 6, mTop - 4, 133, 21, I[3]); line(img, mx + 6, mTop - 3, 133, 22, I[1]);
  box(img, 76, 15, 5, 3, I, 2, { hi: 1 });                                                                    // the turnbuckle on the stay
  // the jib head: forged straps holding the sheave; the mast-head sheave on its own bracket
  for (const dy of [-1, 3]) line(img, 128, 23 + dy, 139, 26 + dy, I[2]);
  sheave(img, 139, 27, 4.5); sheave(img, 36, 12, 4.5);
  strap(img, mx + mw - 1, 14, 9, { h: 2, b: 2 }); line(img, 30, 16, 36, 12, I[2]);
  // the winch at a keeper's reach (drum 49 over the floor): the drum side-on, wound with rope, between the mast and a forged hanger;
  // the ratchet's rim edge-on with the pawl dropped on it; the crank hanging from the axle, its oak grip
  const wy = yb - 49;
  for (let j = -5; j <= 5; j++) for (let x = mx + mw + 2; x <= mx + mw + 17; x++) { const v = (j + 5.5) / 11, wrap = ((x - (mx + mw + 2)) * 2 + j + 40) % 5; img.px(x, wy + j, idx(ST, (v < 0.3 ? 3 : v < 0.7 ? 2 : 1) + (wrap === 0 ? -1 : 0) + (x === mx + mw + 17 ? 1 : 0))); }
  for (const x of [mx + mw, mx + mw + 18]) for (let j = -7; j <= 7; j++) { img.px(x, wy + j, idx(WD, 2 + (Math.abs(j) === 7 ? -1 : 0))); img.px(x + 1, wy + j, idx(WD, 3 + (j < -3 ? 1 : 0))); }
  for (let j = -7; j <= 7; j++) { const tooth = ((j + 70) % 3) === 0; img.px(mx + mw + 20, wy + j, I[2]); img.px(mx + mw + 21, wy + j, I[3]); if (Math.abs(j) === 7 || tooth) img.px(mx + mw + 22, wy + j, I[tooth ? 4 : 2]); }
  barV(img, mx + mw + 25, wy - 15, 25, 2, { b: 2 }); strap(img, mx + mw, wy - 16, 27, { h: 2, b: 2 }); strap(img, mx + mw, wy + 9, 27, { h: 2, b: 2 });
  rivet(img, mx + mw + 1, wy - 16); rivet(img, mx + mw + 1, wy + 9);
  line(img, mx + mw + 24, wy - 12, mx + mw + 22, wy - 8, I[4]); img.px(mx + mw + 21, wy - 7, I[3]); rivet(img, mx + mw + 24, wy - 13, I, 3);   // the pawl
  rc(img, mx + mw + 19, wy - 1, 10, 2, I[3]); hl(img, mx + mw + 19, wy - 1, 10, I[4]);                        // the axle through the hanger
  vl(img, mx + mw + 28, wy, 12, I[3]); vl(img, mx + mw + 29, wy, 12, I[2]);                                  // the crank
  for (let i = 0; i < 6; i++) { img.px(mx + mw + 30 + i, wy + 10, WD[i < 5 ? 4 : 3]); img.px(mx + mw + 30 + i, wy + 11, WD[3]); img.px(mx + mw + 30 + i, wy + 12, WD[2]); }
  // the rope: off the top of the drum, up beside the mast, over the mast-head sheave, along to the jib head, over it and down
  rope(img, [[mx + mw + 3, wy - 6], [mx + mw + 3, 13]], { b: 2 });
  rope(img, [[36, 7], [139, 22]], { b: 2 }); rope(img, [[143, 27], [143, 58]], { b: 2 });
  // the swivel and hook, the basket's bail on it
  ring(img, 143, 60, 1.6, I, 3); const [hx, hy] = hook(img, 142, 61, { len: 4 });
  // the meat basket: a bellied hamper of buff willow on two iron straps and a rim band, its wicker lid lashed down with cord, a beef bone
  // poking out under the lid; the bail from the hook to the rim
  const bx = 132, by = 79, bw = 22, bh = 15;
  for (let a = 0.18; a < Math.PI - 0.18; a += 0.05) { const X = Math.round(hx + Math.cos(a) * 10), Y = Math.round(hy + (by - 2 - hy) * (1 - Math.sin(a)) * 0.15 + (by - 2 - hy) * (Math.abs(Math.cos(a)) * 0.95)); img.px(X, Y, Math.cos(a) > 0 ? I[3] : I[2]); }
  wicker(img, bx, by, bw, bh, { R: ST, b: 2, pitch: 4, prof: (j) => { const e = j < 1 ? 1 : j > bh - 2 ? 4 : j > bh - 4 ? 2 : j > bh - 6 ? 1 : 0; return [e, bw - e]; } });
  for (let j = 0; j < 4; j++) for (let i = 1 + (3 - j); i < bw - 1 - (3 - j); i++) { const ph = (i + (j % 2) * 2) % 4; img.px(bx + i, by - 4 + j, idx(ST, (j === 0 ? 3 : 2) + (ph === 0 ? -1 : 0) + (i > bw - 6 ? 1 : 0))); }
  strap(img, bx, by, bw, { h: 2, b: 2 }); for (const i of [6, 15]) strapV(img, bx + i, by + 2, bh - 3 - (i > 10 ? 0 : 0), { b: 2 });
  for (const i of [3, 18]) { vl(img, bx + i, by - 3, 4, ST[4]); img.px(bx + i + 1, by - 3, ST[2]); }
  for (let i = 0; i < 6; i++) { img.px(bx - 3 + i, by - 2, i < 2 ? Z.bone[1] : Z.bone[0]); img.px(bx - 3 + i, by - 1, Z.bone[0]); } rc(img, bx - 5, by - 3, 2, 4, Z.bone[0]); img.px(bx - 4, by - 3, Z.bone[1]); img.px(bx - 5, by - 1, E.hall[3]);
  // the beasts' marks: claw furrows up the mast where they leapt for the basket, the mast foot gnawed; straw blown against the socket
  claws(img, mx + 4, yb - 84, { n: 3, len: 17, gap: 3, ang: 1.4, fan: 0.03, lip: WD[5], seed: 4, curve: 0.04 });
  claws(img, mx + 5, yb - 62, { n: 2, len: 9, gap: 3, ang: 1.32, fan: 0.03, lip: WD[4], seed: 6, curve: 0.04, w2: false });
  gnaw(img, mx, yb - 21, 2.5, { dir: -2, seed: 3 });
  straw(img, 0, 16, yb, 5, { seed: 21, proud: 2 }); straw(img, 38, 56, yb, 4, { seed: 22, proud: 2 }); strew(img, 60, 100, yb, 5, 23);
});

// ---------------------------------------------------------------- the weighing frame and steelyard
const weighing = () => mk(164, 118, (img) => {
  const yb = 117, lx = 5, rx = 149, pw = 8, beamY = 8;
  grit(img, 1, yb - 5, 16, 6, { seed: 4, b: 4, chips: { tl: 1 } }); grit(img, 145, yb - 5, 16, 6, { seed: 5, b: 4, chips: { tr: 2 } });
  timber(img, lx, beamY + 8, pw, yb - 5 - beamY - 8, { seed: 2, b: 3, checks: 2 }); timber(img, rx, beamY + 8, pw, yb - 5 - beamY - 8, { seed: 3, b: 3, checks: 3 });
  timber(img, 0, beamY, 162, 8, { seed: 4, b: 3, checks: 3, knots: 2, hi: 2 }); vl(img, 0, beamY, 8, WD[1]); vl(img, 161, beamY, 8, WD[2]);
  shade(img, lx, beamY + 8, pw, 2, -1); shade(img, rx, beamY + 8, pw, 2, -1);
  strut(img, lx + pw, 44, 32, beamY + 8, 4, { seed: 5, b: 3 }); strut(img, rx, 44, 130, beamY + 8, 4, { seed: 6, b: 3 });
  for (const [x, y] of [[lx + pw - 1, 41], [rx - 1, 41]]) rivet(img, x, y);
  // the steelyard: a shackle from the beam to the fulcrum, a forged lever (short arm west to the load clevis, long arm east, notched), the poise
  const fx = 62, sy = 27;
  strapV(img, fx - 2, beamY + 8, sy - beamY - 7, { w: 2, b: 2 }); strapV(img, fx + 2, beamY + 8, sy - beamY - 7, { w: 2, b: 2 }); rc(img, fx - 3, beamY + 7, 8, 2, I[2]); hl(img, fx - 3, beamY + 7, 8, I[3]);
  for (let x = 44; x <= 141; x++) { const th = x < fx ? 4 : Math.max(2, Math.round(4 - (x - fx) / 40)); for (let j = 0; j < th; j++) img.px(x, sy + j, I[j === 0 ? 4 : j === th - 1 ? 1 : 2 + (x > fx ? 0 : 0)]); }
  for (let x = fx + 8; x < 138; x += 7) img.px(x, sy, I[3]);
  rc(img, fx - 1, sy - 1, 3, 6, I[3]); rivet(img, fx - 1, sy + 1, I, 4);
  rc(img, 140, sy - 2, 3, 6, I[2]); img.px(142, sy - 2, I[4]);                                                  // the end knob
  // the poise: a stirrup on the long arm, a pear of iron hung from it
  const px0 = 118; ring(img, px0 + 0.5, sy + 1.5, 2.2, I, 3); vl(img, px0, sy + 4, 3, I[2]);
  { const sh = new Shape(img.w, img.h); sh.turn(px0 + 0.5, [[sy + 7, 1], [sy + 8, 2], [sy + 10, 3], [sy + 12, 4], [sy + 14, 4.5], [sy + 16, 4], [sy + 17, 3], [sy + 18, 1.5]], 1); render(img, sh, { 1: { R: I, b: 2, mode: 'ball' } }); }
  // the load: a clevis and hook on the short arm, a chain to the spreader, chains to the cradle's corner posts
  rc(img, 45, sy + 4, 3, 4, I[2]); img.px(47, sy + 4, I[3]); chain(img, 46.5, sy + 8, 46.5, 54, { s: 5 });
  timber(img, 16, 54, 64, 4, { seed: 8, b: 3, checks: 1, hi: 2 }); rivet(img, 45, 55, I, 3);
  chain(img, 18.5, 58, 18.5, 79, { s: 5 }); chain(img, 77.5, 58, 77.5, 79, { s: 5 });
  // the cradle: a railed oak deck resting on its stop blocks (the steelyard lifts it clear when a beast is weighed)
  const cx0 = 15, cx1 = 81, deck = yb - 17;
  grit(img, 20, deck + 8, 12, yb - deck - 7, { seed: 6, b: 4 }); grit(img, 64, deck + 8, 12, yb - deck - 7, { seed: 7, b: 4, chips: { tr: 1 } });
  for (const x of [cx0, cx1 - 4]) timber(img, x, 79, 4, deck - 79, { seed: x, b: 3, checks: 0, knots: 0 });
  for (const x of [cx0 + 21, cx0 + 43]) timber(img, x, 80, 3, deck - 80, { seed: x, b: 2, checks: 0, knots: 0 });
  timber(img, cx0, 79, cx1 - cx0, 3, { seed: 9, b: 3, hi: 2, checks: 0 }); timber(img, cx0, 89, cx1 - cx0, 3, { seed: 10, b: 3, checks: 0 });
  for (let y = deck; y < deck + 8; y++) for (let x = cx0 - 1; x <= cx1; x++) { const board = y - deck < 3 ? 0 : 1; let t = 3 + (y === deck ? 2 : y === deck + 2 ? -1 : y === deck + 7 ? -1 : 0) + grain(x, y - deck, 8, 14); if (x === cx1) t += 1; img.px(x, y, idx(WD, t)); }
  for (const [x0, x1] of [[24, 34], [44, 50], [60, 70]]) for (let x = x0; x < x1; x++) img.px(x, deck, WD[5]);  // hoof-worn
  for (const x of [cx0 + 2, cx1 - 3]) { rivet(img, x, 80, I, 3); rivet(img, x, deck + 1, I, 3); }
  // the slate on the post, chalked with tallies in fives
  box(img, rx - 2, 56, 12, 16, WD, 3, { hi: 1 }); rc(img, rx, 58, 8, 12, DP[2]); rc(img, rx, 58, 8, 1, DP[1]); vl(img, rx + 3, 54, 2, I[2]);
  for (const [x, y, n] of [[rx + 1, 59, 4], [rx + 1, 64, 3]]) { for (let k = 0; k < n; k++) vl(img, x + k * 2 - (k > 2 ? 1 : 0), y + (k % 2), 3, E.limeH[1]); if (n === 4) line(img, x - 1, y + 3, x + 6, y, E.limeH[2]); }
  claws(img, rx + 2, 80, { n: 2, len: 13, gap: 3, ang: 1.46, fan: 0.02, lip: WD[5], seed: 9, curve: 0.02, w2: false });
  strew(img, 30, 70, yb, 5, 31); straw(img, 82, 100, yb, 3, { seed: 32, proud: 1 });
});

// ---------------------------------------------------------------- the keepers' bell post
const bellPost = () => mk(64, 160, (img) => {
  const yb = 159, px = 20, pw = 10, top = 22;
  grit(img, 9, yb - 7, 32, 8, { seed: 7, b: 4, chips: { tl: 2, tr: 1 } }); joint(img, 26, yb - 6, 6, true);
  grit(img, 13, yb - 14, 24, 7, { seed: 8, b: 4, chips: { tr: 2 } });
  // the post with stopped chamfers on its arrises (a keeper's carpentry), an iron shoe at its foot
  timber(img, px, top, pw, yb - 14 - top, { seed: 5, b: 3, checks: 4, knots: 1 });
  for (let y = 50; y < 122; y++) { img.px(px + 1, y, WD[2]); img.px(px + pw - 2, y, WD[5]); } for (const y of [50, 121]) { img.px(px + 1, y, WD[1]); img.px(px + pw - 2, y, WD[3]); }
  strap(img, px - 1, yb - 20, pw + 2, { h: 3, b: 2, pitch: 4 });
  // the arm: an oak beam tenoned through the post head (its pegged tenon showing west), a curved oak knee under it, an iron strap
  // over the joint; on it a pent hood of two boards, its eaves clear of the bell
  const ay = top + 6;
  timber(img, px - 3, ay, 50, 6, { seed: 13, b: 3, hi: 2, checks: 1, knots: 1 }); vl(img, px - 3, ay, 6, WD[1]); vl(img, px + 46, ay, 6, WD[4]); rc(img, px - 3, ay + 2, 1, 2, WD[0]);
  for (let k = 0; k < 18; k++) { const t = k / 17, x0 = px + pw + Math.round(Math.sin(t * Math.PI / 2) * 0) , yy = ay + 6 + k; const w = Math.max(0, Math.round(18 * (1 - Math.sin(t * Math.PI / 2)))) ; for (let i = 0; i < w; i++) { const e = i === w - 1; img.px(x0 + i, yy, idx(WD, 3 + (e ? -1 : 0) + (k === 0 ? 0 : 0) + grain(i, k, 18, 17))); } if (w > 0) img.px(x0 + w, yy, WD[1]); }
  strapV(img, px + pw - 1, ay - 2, 10, { w: 3, b: 2 }); strap(img, px + pw - 1, ay - 2, 12, { h: 2, b: 2 });
  box(img, px - 2, top - 2, pw + 4, 3, WD, 3, { hi: 2 });
  for (let j = 0; j < 4; j++) for (let i = -2 * j - 2; i <= 2 * j + 1; i++) img.px(px + pw / 2 + i, top - 6 + j, i >= 0 ? (j === 0 ? I[4] : I[3]) : I[2]);   // a lead weather-cap on the post head
  for (let i = -7; i < 7; i++) img.px(px + pw / 2 + i, top - 2, I[1]);
  // the bell hung from the arm's end in an iron stirrup and an oak headstock, a lever out of the headstock toward the post, the clapper
  const bcx = 52 - 4, by = ay + 13;
  for (const dx of [-5, 5]) { vl(img, bcx + dx, ay + 6, 6, dx > 0 ? I[3] : I[2]); }
  box(img, bcx - 6, by - 4, 13, 4, WD, 3, { hi: 2 }); rivet(img, bcx - 5, by - 3); rivet(img, bcx + 4, by - 3);
  bell(img, bcx, by, 18, 17, { b: 3, clapper: 3 });
  line(img, bcx - 6, by - 2, px + pw + 6, by - 2, I[3]); line(img, bcx - 6, by - 1, px + pw + 6, by - 1, I[1]); ring(img, px + pw + 5, by, 1.5, I, 3);
  // the rope: down from the lever to the cleat at 104, belayed in turns, its chewed tail hanging (it ends 92 over the floor)
  const cy = yb - 104; rope(img, [[px + pw + 5, by + 2], [px + pw + 4, cy - 2]], { b: 2 });
  box(img, px + pw, cy - 2, 3, 7, WD, 3, { hi: 1 }); box(img, px + pw + 3, cy - 3, 2, 2, WD, 3, { hi: 1 }); box(img, px + pw + 3, cy + 4, 2, 2, WD, 2, { hi: 0 });
  for (let k = 0; k < 3; k++) { line(img, px + pw + 1, cy - 1 + k * 2, px + pw + 5, cy + 1 + k * 2 - 1, ST[3 - (k % 2)]); }
  rope(img, [[px + pw + 3, cy + 6], [px + pw + 4, yb - 93]], { b: 2 }); for (const [dx, dy, c] of [[3, 1, ST[1]], [5, 1, ST[2]], [4, 2, ST[3]], [6, 0, ST[1]]]) img.px(px + pw + dx, yb - 93 + dy, c);
  // the beasts at the post's foot: claws scored up it, the gnawed arris
  claws(img, px + 4, yb - 58, { n: 3, len: 20, gap: 3, ang: 1.44, fan: 0.03, lip: WD[5], seed: 12, curve: 0.03 });
  gnaw(img, px + pw - 1, yb - 28, 2.2, { dir: 2, seed: 5 });
  straw(img, 4, 18, yb, 4, { seed: 41, proud: 2 }); straw(img, 38, 58, yb, 5, { seed: 42, proud: 2 });
});

export const ITEMS = [
  lg('lg_beast_wagon', 'A circus beast wagon: a framed body in faded show red with ochre carving, the Chimera on a painted panel, a barred side over a strawed cage, a moulded cornice and a crest with a bell finial, on spoked wheels; the pole lowered, the cover rolled under the eave, the sill clawed from inside the bars', 'floor', wagon),
  lg('lg_feeding_crane', 'A feeding crane over a pit: an oak mast in a gritstone socket with raking spurs, a jib on a brace stayed from the mast head, sheaves, a winch with its rope-wound drum, ratchet, pawl and crank, the hook and a lidded meat basket of strapped wicker (90 over the floor); claws scored up the mast', 'floor', crane),
  lg('lg_weighing_frame', 'A beast weighing frame: two oak posts and a braced cross-beam, a forged steelyard hung at its fulcrum with a notched long arm and its poise, chains to a spreader and a railed oak cradle resting on stop blocks; a slate of chalked tallies on the post', 'floor', weighing),
  lg('lg_bell_post', 'The keepers\' feeding bell: an oak post with stopped chamfers on a stepped gritstone base, a swan-neck iron bracket under a pent hood, the bronze bell in its yoke with a lever, the rope belayed high on a cleat, its tail chewed ragged; claws scored up the foot', 'floor', bellPost),
];
