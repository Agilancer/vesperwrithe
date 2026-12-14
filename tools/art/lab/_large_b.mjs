// Laboratory large B: the retort gantry, the glassblower's furnace, the homunculus tank, the distilling arcade.
import { Img, Shape, render, idx, hash, E, I, Z, block, done, bx, cy, cH, ba, rod, postV, beamH, CU, VG, IR, OAK, SOOT, BRK, DK, vessel, flaskPts, bottlePts, cork, band, top, brick, tub, heap, prism, gauge, flame, chainV, cuTube, archOpen, rivRow } from './_large_kit.mjs';
// a big retort in side view: round belly of dark glass, neck rising right and bending down to a receiver; liquid in belly
function retort(img, cx, cyb, r, neckLen, liq, fillA) { const sh = new Shape(img.w, img.h); sh.ell(cx, cyb, r, r, 1); sh.curve([[cx + r * 0.5, cyb - r * 0.8], [cx + r + 6, cyb - r - 4], [cx + r + neckLen * 0.6, cyb - r + 4], [cx + r + neckLen, cyb + r * 0.4]], 1, 4);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (sh.get(x, y)) { const u = (x - cx) / r, v = (y - cyb) / r, inb = u * u + v * v <= 1; const edge = !sh.get(x - 1, y) || !sh.get(x + 1, y) || !sh.get(x, y - 1) || !sh.get(x, y + 1); let c = E.glass[0];
    if (inb && v > fillA) c = edge ? E[liq === 'amber' ? 'glassG' : liq === 'teal' ? 'ice' : 'verdigris'][0] : (E[liq === 'amber' ? 'glassG' : liq === 'teal' ? 'ice' : 'verdigris'])[(v < fillA + 0.12 ? 2 : u > 0.35 ? 2 : 1)]; else if (edge) c = E.glass[(x > cx || y < cyb - r * 0.5) ? 3 : 1]; else if (inb && u > 0.35 && u < 0.7 && v < -0.2 && v > -0.75) c = E.glass[2]; img.px(x, y, c); }
  img.px(Math.round(cx + r * 0.45), Math.round(cyb - r * 0.75), E.glass[5]); img.px(Math.round(cx + r * 0.5), Math.round(cyb - r * 0.7), E.glass[4]); }
// three retorts in an iron gantry over spirit burners: frame of angle-iron, clamps, receivers on a bench shelf
function retortGantry() { const W = 176, H = 132, img = new Img(W, H);
  for (const x of [6, 168]) postV(img, x - 3, 10, 6, 118, IR, 3); block(img, 0, 8, 176, 7, IR, 3, { hi: 2 }); img.hline(0, 175, 8, IR[5]); rivRow(img, 4, 170, 11, 12, IR); block(img, 0, 124, 176, 8, OAK, 3, { hi: 1 }); img.hline(0, 175, 124, OAK[5]);
  for (const x of [8, 62, 116]) block(img, x, 30, 56, 4, IR, 3, { hi: 1 });
  for (const [x, liq, f] of [[34, 'green', 0.2], [88, 'amber', 0.35], [142, 'teal', 0.05]]) { retort(img, x - 8, 66, 20, 26, liq, f); for (const dx of [-14, -2]) { rod(img, x + dx - 8, 14, x + dx - 8, 52, IR, 3, 2); } img.rect(x - 22, 48, 28, 3, IR[4]); img.hline(x - 22, x + 5, 48, IR[5]);
    for (let a = 0; a < 3; a++) img.px(x - 20 + a * 3, 50, CU[1 + a]); block(img, x - 3, 14, 4, 8, CU, 4); const rx = x + 25; vessel(img, rx, [[96, 5], [98, 8], [112, 10], [114, 8]], liq === 'amber' ? 'amber' : liq, 106 - (f * 10), { hl: false }); block(img, rx - 4, 94, 8, 2, CU, 3);
    // spirit burner under the belly: cold, a brass lamp on an iron ring-stand
    block(img, x - 14, 112, 12, 12, CU, 3, { hi: 1 }); img.rect(x - 11, 104, 6, 8, CU[3]); img.hline(x - 11, x - 6, 104, CU[6]); img.px(x - 9, 103, E.wax[1]); rod(img, x - 22, 100, x - 22, 124, IR, 3, 3); rod(img, x + 8, 100, x + 8, 124, IR, 3, 3); img.rect(x - 24, 98, 36, 3, IR[4]); img.hline(x - 24, x + 11, 98, IR[5]); }
  block(img, 44, 118, 90, 4, OAK, 4, { hi: 1 }); for (let x = 50; x < 130; x += 14) img.px(x, 120, CU[4]);
  return { img: done(img) }; }
// the glassblower's furnace: a squat brick dome with a glory hole glowing, a long blowpipe rack, a steel marver and a bench
function glassFurnace() { const W = 168, H = 112, img = new Img(W, H);
  brick(img, 6, 40, 96, 70, 3, E.earth, 3); block(img, 2, 104, 104, 8, E.earth, 3, { hi: 1 }); const sh = new Shape(W, H); sh.ell(54, 44, 50, 36, 1); render(img, sh, { 1: { R: E.earth, b: 3, mode: 'ball' } });
  for (let y = 10; y < 60; y++) for (let x = 6; x < 102; x++) if (sh.get(x, y) === 1) { const row = Math.floor(y / 4), off = (row % 2) * 4, jx = (x + off) % 8, jy = y % 4; if (jy === 3 || jx === 7) img.px(x, y, E.earth[1]); }
  archOpen(img, 6, 74, 96, 36, 54, 90, 14, 104, 3); img.rect(36, 66, 36, 4, E.deep[0]);
  // the glory hole: a round window of white-orange in the dome
  for (let y = -12; y <= 12; y++) for (let x = -12; x <= 12; x++) { const d = Math.hypot(x, y); if (d > 12) continue; img.px(54 + x, 36 + y, d > 10 ? IR[x - y > 0 ? 4 : 2] : d < 3 ? E.flame[4] : d < 6 ? E.flame[3] : d < 8.5 ? E.flame[2] : E.flame[1]); }
  for (let y = 86; y < 104; y++) for (let x = 40; x < 68; x++) if (img.get(x, y) === E.deep[0]) { const d = Math.hypot(x - 54, (y - 104) * 1.2); img.px(x, y, d < 6 ? E.flame[3] : d < 12 ? E.flame[2] : d < 18 ? E.flame[1] : E.flame[0]); }
  band(img, 8, 99, 70, 3, IR); rivRow(img, 10, 96, 71, 8, IR); for (const x of [10, 94]) { block(img, x, 46, 4, 58, IR, 3, { hi: 1 }); }
  // the flue on the dome and a ring of iron
  block(img, 46, 2, 16, 16, E.earth, 3, { hi: 1 }); brick(img, 47, 4, 14, 12, 8, E.earth, 3); block(img, 43, 0, 22, 4, IR, 3, { hi: 1 });
  // blowpipe rack on posts to the right, a marver table with a steel slab, a bucket of water
  postV(img, 118, 40, 4, 70, OAK, 3); postV(img, 160, 40, 4, 70, OAK, 3); block(img, 114, 38, 54, 4, OAK, 4, { hi: 1 }); for (const [dy, c] of [[0, 0], [5, 1], [10, 2]]) { rod(img, 114, 52 + dy, 168, 52 + dy, IR, 3, 2); img.rect(112, 51 + dy, 3, 3, OAK[4]); img.hline(166, 167, 52 + dy, IR[5]); }
  block(img, 110, 90, 56, 4, OAK, 4, { hi: 1 }); block(img, 113, 94, 4, 17, OAK, 3); block(img, 160, 94, 4, 17, OAK, 3); block(img, 124, 85, 28, 5, IR, 3, { hi: 2 }); img.hline(124, 151, 85, IR[5]); vessel(img, 134, [[74, 2], [76, 4], [84, 6], [85, 5]], 'teal', 78, { hl: false });
  return { img: done(img), flames: [[54, 36], [54, 98]] }; }
// the homunculus tank: a tall glass tank in a brass frame, murky liquid, a curled pale form (no face) at the bottom, valves and a pipe coil
function homTank() { const W = 92, H = 160, img = new Img(W, H);
  block(img, 2, 148, 88, 12, E.deep, 3, { hi: 1 }); block(img, 8, 138, 76, 12, CU, 3, { hi: 1 }); band(img, 8, 83, 141, 2, CU); for (let x = 14; x < 80; x += 12) { img.px(x, 145, CU[6]); img.px(x + 1, 146, CU[1]); }
  block(img, 8, 10, 76, 128, E.deep, 1, { hi: 0 }); for (let y = 14; y < 138; y++) for (let x = 12; x < 80; x++) { const w = y < 34 ? E.glass[0] : null; let c; const lv = 40; if (y < lv) c = E.glass[0]; else { const t = (x - 12) / 68; c = t > 0.8 ? E.verdigris[2] : t > 0.55 ? E.verdigris[1] : E.verdigris[0]; if (y === lv) c = E.verdigris[2]; } img.px(x, y, c); }
  for (let y = 14; y < 138; y++) { img.px(12, y, E.glass[1]); img.px(79, y, E.glass[3]); } for (let y = 18; y < 36; y++) img.px(72, y, E.glass[4]); for (let y = 50; y < 70; y++) img.px(73, y, E.verdigris[2]); img.px(72, 40, E.glass[5]);
  // the specimen: a small preserved foetal figure, grey-pink and inert: round head with closed eyes, a curled back, folded arms and drawn-up knees
  const f = new Shape(W, H); f.ell(34, 108, 8, 8, 1); f.ell(47, 116, 12, 10, 2); f.ell(58, 124, 9, 6, 3); f.ell(40, 120, 6, 4, 3); f.ell(52, 108, 5, 4, 3); render(img, f, { 1: ba(E.hall, 4), 2: ba(E.hall, 4), 3: ba(E.hall, 3) });
  img.hline(30, 33, 107, E.hall[1]); img.hline(36, 38, 107, E.hall[1]); img.px(34, 111, E.hall[2]); img.hline(33, 35, 112, E.hall[2]); img.px(32, 109, E.hall[2]); img.line(40, 113, 50, 113, E.hall[2]); img.line(41, 120, 48, 122, E.hall[2]); img.line(56, 122, 62, 126, E.hall[2]); for (let k = 0; k < 5; k++) img.px(43 + k * 3, 108 + (k % 2) * 2 - 1, E.hall[5]); img.px(37, 105, E.hall[5]); img.px(36, 104, E.hall[6]);
  for (let k = 0; k < 6; k++) img.px(36 + k * 3, 114 + (k % 3) * 5, E.verdigris[2]);
  for (let y = 56; y < 130; y += 7) img.px(26 + ((y * 5) % 40), y, E.verdigris[2]); for (let k = 0; k < 5; k++) { img.px(20 + k * 12, 60 + (k * 13) % 30, E.verdigris[2]); }
  // brass frame uprights and top plate with a filler pipe and gauges
  for (const x of [8, 78]) { block(img, x, 10, 6, 128, CU, 3, { hi: 1 }); img.vline(x + 1, 14, 136, CU[5]); for (let y = 20; y < 136; y += 14) { img.px(x + 3, y, CU[6]); img.px(x + 4, y + 1, CU[1]); } }
  block(img, 4, 4, 84, 8, CU, 4, { hi: 2 }); img.hline(4, 87, 4, CU[6]); rod(img, 20, 4, 20, 0, CU, 4, 4); gauge(img, 66, 3, 3, 0.4, E.wax);
  rod(img, 88, 100, 91, 100, CU, 3, 3); block(img, 84, 96, 8, 10, CU, 4, { hi: 1 }); img.rect(88, 106, 3, 14, CU[3]); img.px(89, 122, E.verdigris[2]); img.px(89, 126, E.verdigris[1]);
  return { img: done(img) }; }
// three brick arches shouldering a row of copper pot stills and shelves of glass; a mantel and a copper hood
function distillArcade() { const W = 216, H = 142, img = new Img(W, H);
  brick(img, 0, 0, 216, 142, 4, E.earth, 3); block(img, 0, 0, 216, 8, E.earth, 4, { hi: 2 }); block(img, 0, 134, 216, 8, E.earth, 3, { hi: 1 });
  for (const cx of [36, 108, 180]) { archOpen(img, cx - 34, 16, 68, 118, cx, 56, 30, 134, 4 + (cx >> 6)); block(img, cx - 36, 58, 4, 76, E.earth, 4, { hi: 1 }); block(img, cx + 32, 58, 4, 76, E.earth, 4, { hi: 1 });
    // each bay: a bench slab with a copper pot still, a head, a lap line
    block(img, cx - 28, 100, 56, 6, OAK, 4, { hi: 1 }); img.hline(cx - 28, cx + 27, 100, OAK[5]); block(img, cx - 24, 106, 5, 28, OAK, 3); block(img, cx + 20, 106, 5, 28, OAK, 3); const s = new Shape(W, H); s.ell(cx, 80, 14, 16, 1); s.rect(cx - 8, 94, 16, 6, 2); s.poly([[cx - 5, 66], [cx + 5, 66], [cx + 3, 54], [cx - 3, 54]], 3); s.ell(cx, 52, 6, 5, 1); render(img, s, { 1: ba(CU, 3), 2: cH(CU, 3), 3: cy(CU, 3) }); band(img, cx - 6, cx + 6, 67, 2, CU); for (const [dx, dy] of [[-8, 82], [6, 88]]) { img.px(cx + dx, dy, VG[1]); img.px(cx + dx + 1, dy, VG[0]); }
    rod(img, cx + 5, 50, cx + 22, 56, CU, 3, 3); vessel(img, cx + 24, [[80, 2], [82, 5], [97, 5], [98, 4]], ['teal', 'amber', 'green'][(cx >> 5) % 3], 90, { hl: false }); }
  // shelves of reagent bottles between the arches and across the top
  for (const [x0, x1] of [[72, 76], [144, 148]]) { }
  for (const [x, w] of [[68, 4], [140, 4]]) { for (let y = 20; y < 130; y += 22) { block(img, x - 1, y, w + 2, 2, OAK, 4, { hi: 1 }); } }
  for (const x of [76, 148]) for (const [y, c] of [[28, 'green'], [50, 'amber'], [72, null]]) { vessel(img, x + 0, [[y - 9, 1], [y - 5, 2.5], [y - 1, 2.5]], c, y - 5, { hl: false }); }
  for (let x = 4; x < 212; x += 6) img.px(x, 12 + (x % 12 === 4 ? 1 : 0), E.earth[1]); band(img, 0, 215, 8, 3, IR); rivRow(img, 4, 210, 9, 9, IR);
  return done(img); }
export const ITEMS = [
  { k: 'retort_gantry', title: 'Three great retorts in an iron gantry over spirit burners, receivers beneath their necks', at: 'floor', paint: retortGantry },
  { k: 'glassblower_furnace', title: "The glassblower's furnace: a brick dome with a glory hole, a blowpipe rack and a marver", at: 'floor', paint: glassFurnace },
  { k: 'homunculus_tank', title: 'The homunculus tank: brass-framed glass vat of murky liquor holding a curled pale form', at: 'floor', paint: homTank },
  { k: 'distilling_arcade', title: 'Distilling arcade: three brick bays each with a copper pot still and bottle shelves between', at: 'floor', paint: distillArcade },
];
