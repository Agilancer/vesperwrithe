// Laboratory large C: the desk and lectern, the obsidian altar, the cauldron on its crane, the steam boiler.
import { HP, skull } from '../deco/_brush.mjs';
import { Img, Shape, render, idx, hash, E, I, Z, block, done, bx, cy, cH, ba, rod, postV, beamH, CU, VG, IR, OAK, SOOT, BRK, DK, vessel, flaskPts, bottlePts, beakerPts, cork, band, top, brick, tub, heap, prism, gauge, flame, chainV, cuTube, archOpen, rivRow } from './_large_kit.mjs';
// the alchemist's desk: a heavy oak writing desk with drawers, a sloped lectern holding a great grimoire, an inkwell, a lamp bottle and scales
function deskLectern() { const W = 150, H = 84, img = new Img(W, H), T = 44;
  block(img, 0, T, 98, 6, OAK, 4, { hi: 2 }); img.hline(0, 97, T, OAK[5]); img.hline(2, 96, T + 6, OAK[1]); for (const x of [4, 86]) { block(img, x, T + 6, 8, 34, OAK, 3, { hi: 1 }); img.hline(x + 1, x + 6, T + 24, OAK[1]); block(img, x - 1, 80, 10, 4, OAK, 3, { hi: 1 }); }
  block(img, 12, T + 6, 74, 14, OAK, 3, { hi: 1 }); for (const x of [14, 38, 62]) { block(img, x, T + 8, 22, 10, OAK, 4, { hi: 1 }); img.rect(x + 8, T + 12, 6, 2, CU[4]); img.hline(x + 8, x + 13, T + 12, CU[6]); } block(img, 12, 72, 74, 3, OAK, 3, { hi: 1 }); img.hline(12, 85, 72, OAK[1]);
  // the lectern: a turned pillar on a splayed foot with a tilted board and a ledge (board edge at the height of a man's elbow)
  const L = 14; postV(img, 124, 52 + 0, 6, 28, OAK, 3); for (const x1 of [112, 146]) rod(img, 126, 78, x1, 83, OAK, 3, 3); block(img, 112, 79, 36, 5, OAK, 3, { hi: 1 }); for (const y of [60, 70]) block(img, 121, y, 12, 3, OAK, 4, { hi: 1 });
  const sh = new Shape(W, H); sh.poly([[104, 46], [148, 32], [148, 40], [104, 54]], 1); sh.poly([[104, 50], [148, 38], [148, 44], [104, 56]], 2); render(img, sh, { 1: bx(OAK, 4, { hi: 1 }), 2: bx(OAK, 3, { hi: 1 }) });
  const g = new Shape(W, H); g.poly([[106, 43], [126, 38], [126, 46], [106, 51]], 1); g.poly([[126, 38], [146, 32], [146, 40], [126, 46]], 2); render(img, g, { 1: bx(E.wax, 1, { hi: 1 }), 2: bx(E.wax, 1, { hi: 1 }) });
  for (let k = 0; k < 4; k++) { img.hline(109 + k, 120 + k, 46 - k, E.earth[3 - (k % 2)]); img.hline(129 + k, 141 + k, 40 - k, E.earth[3 - (k % 2)]); } img.vline(126, 38, 46, E.earth[2]); img.line(106, 51, 126, 46, E.hall[2]); img.line(126, 46, 146, 40, E.hall[3]);
  for (let k = 0; k < 9; k++) img.px(125 - k, 60 + (k > 3 ? 1 : 0) + k % 2, IR[3 + (k % 2)]); img.px(124, 62, IR[4]);
  img.rect(10, T - 8, 7, 8, E.deep[2]); img.hline(10, 16, T - 8, E.deep[5]); img.rect(11, T - 11, 5, 3, CU[4]); rod(img, 14, T - 10, 22, T - 28, E.wax, 1, 2); img.px(22, T - 29, E.wax[2]);
  vessel(img, 32, flaskPts(T - 1, 6, 2, T - 14), 'amber', T - 7, { hl: false }); cork(img, 32, T - 15, 1.5, 2); rod(img, 52, T, 52, T - 8, CU, 3, 2); rod(img, 46, T - 8, 60, T - 8, CU, 4, 2); img.px(46, T - 7, CU[5]); img.px(60, T - 7, CU[5]); img.hline(44, 48, T - 5, CU[4]); img.hline(58, 62, T - 5, CU[4]);
  block(img, 68, T - 7, 16, 7, E.wax, 0, { hi: 1 }); img.hline(69, 82, T - 5, E.wax[1]); img.hline(69, 80, T - 3, E.wax[0]); skull(img, 88, T - 7, Z.bone, 3, 0); return done(img); }
// the obsidian altar: stepped black stone, a slab with thin green fissures, a chalked ring of dashes on the step and a basin of dark water
function obsidianAltar() { const W = 150, H = 92, img = new Img(W, H);
  block(img, 2, 80, 146, 12, E.deep, 2, { hi: 1 }); block(img, 12, 66, 126, 14, E.deep, 3, { hi: 1 }); block(img, 24, 28, 102, 38, E.deep, 2, { hi: 1 }); block(img, 16, 18, 118, 12, E.deep, 3, { hi: 2 }); img.hline(16, 133, 18, E.deep[5]);
  // faceted black sheen: lit upper right
  for (let y = 30; y < 66; y++) for (let x = 26; x < 124; x++) { const u = (x - 26) / 98; if (u > 0.78 && y % 12 < 9) img.px(x, y, E.deep[3]); else if (u > 0.55 && u < 0.62) img.px(x, y, E.deep[3]); } for (let y = 68; y < 80; y++) for (let x = 14; x < 136; x++) if (x > 100 && x < 112) img.px(x, y, E.deep[4]);
  // fissures: thin green cracks inside the stone only
  const crack = (pts) => { for (let i = 0; i + 1 < pts.length; i++) img.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], E.verdigris[1]); for (const [x, y] of pts) img.px(x, y, E.verdigris[2]); };
  crack([[40, 34], [43, 41], [41, 48], [46, 56], [45, 64]]); crack([[98, 32], [95, 40], [100, 47], [97, 55]]); crack([[70, 70], [74, 74], [72, 79]]); crack([[32, 22], [36, 25], [35, 28]]);
  // the sigil: a chalked ring of dashes and a central stroke carved into the front face (shapes, never text)
  for (let k = 0; k < 24; k++) { const t = k / 24 * Math.PI * 2; if (k % 3 !== 2) img.px(Math.round(75 + Math.cos(t) * 17), Math.round(47 + Math.sin(t) * 13), E.wax[0]); } for (let k = 0; k < 5; k++) { const t = -Math.PI / 2 + k * 1.2566, t2 = t + 2.5133; img.line(Math.round(75 + Math.cos(t) * 11), Math.round(47 + Math.sin(t) * 8), Math.round(75 + Math.cos(t2) * 11), Math.round(47 + Math.sin(t2) * 8), E.wax[0]); }
  // top: a stone basin of still dark water and two blunt iron spikes holding unlit black chunks? no: two iron pricket stands
  block(img, 54, 8, 42, 10, E.deep, 4, { hi: 1 }); img.rect(58, 6, 34, 3, E.deep[5]); for (let x = 60; x < 90; x++) img.px(x, 7, E.ice[x % 9 < 6 ? 0 : 1]); img.hline(60, 66, 6, E.ice[2]);
  for (const x of [26, 118]) { postV(img, x, 2, 6, 17, IR, 3); block(img, x - 1, 0, 8, 3, IR, 4, { hi: 1 }); img.px(x + 2, 0, IR[5]); } return done(img); }
// cauldron on a crane: an iron post and a swinging arm with a brace; the cauldron hangs by a chain over a low log fire; flames
function cauldronCrane() { const W = 152, H = 150, img = new Img(W, H);
  block(img, 8, 142, 38, 8, OAK, 3, { hi: 1 }); postV(img, 20, 12, 8, 132, OAK, 3); for (const y of [30, 70, 110]) block(img, 18, y, 12, 3, IR, 3); rod(img, 22, 20, 104, 20, OAK, 3, 7); img.hline(26, 100, 17, OAK[5]); rod(img, 24, 62, 70, 22, OAK, 3, 4); img.rect(14, 18, 20, 4, IR[3]); img.hline(14, 33, 18, IR[5]); rivRow(img, 16, 30, 19, 5, IR); band(img, 98, 108, 14, 10, IR); img.px(101, 16, IR[5]); img.px(104, 18, IR[1]);
  chainV(img, 102, 24, 56, IR); img.rect(98, 54, 9, 4, IR[4]); img.hline(98, 106, 54, IR[5]);
  const sh = new Shape(W, H); sh.ell(102, 86, 34, 26, 1); sh.rect(66, 58, 72, 5, 2); render(img, sh, { 1: ba(IR, 3), 2: cH(IR, 3) }); img.hline(66, 137, 58, IR[5]); for (let x = 70; x < 134; x++) img.px(x, 63, IR[0]); for (const x of [68, 135]) { img.rect(x, 58, 3, 12, IR[3]); } for (const y of [75, 92]) for (let x = 76; x < 128; x++) img.px(x, y, IR[x > 108 ? 3 : 1]);
  for (const [x, y] of [[84, 70], [92, 82], [108, 98]]) { img.px(x, y, E.verdigris[1]); img.px(x + 1, y, E.verdigris[0]); } for (let k = 0; k < 10; k++) img.px(110 + k, 64 + (k % 3) * 0, E.verdigris[1]);
  // the fire: logs crossed on a hearth ring, flame patches under the belly
  block(img, 58, 134, 90, 10, E.earth, 3, { hi: 1 }); brick(img, 59, 135, 88, 8, 5, E.earth, 3); rod(img, 66, 132, 134, 128, OAK, 2, 6); rod(img, 74, 124, 128, 134, OAK, 3, 6); rod(img, 70, 130, 112, 122, OAK, 2, 5);
  for (let x = 68; x < 134; x++) { img.px(x, 129 + (x % 5 === 0 ? 1 : 0), E.flame[x % 3 === 0 ? 2 : 1]); } flame(img, 82, 126, 20, E.flame); flame(img, 100, 128, 28, E.flame); flame(img, 118, 127, 22, E.flame);
  return { img: done(img), flames: [[100, 112], [84, 116], [118, 116]] }; }
// a horizontal steam boiler: copper drum on brick cradles, a dome with a safety valve, sight glass, a pressure gauge and a stack of rivet bands
function steamBoiler() { const W = 184, H = 120, img = new Img(W, H);
  for (const x of [14, 126]) { block(img, x, 94, 44, 26, E.earth, 3, { hi: 1 }); brick(img, x + 1, 95, 42, 24, 3 + (x >> 5), E.earth, 3); } block(img, 4, 114, 176, 6, E.earth, 3, { hi: 1 });
  cuTube(img, 6, 40, 160, 58, CU, 3, 20); const sh = new Shape(W, H); sh.ell(168, 69, 10, 29, 1); render(img, sh, { 1: { R: CU, b: 3, mode: 'cyl', hi: 1 } }); img.vline(167, 42, 96, CU[6]);
  // the dome and safety valve
  const d = new Shape(W, H); d.ell(56, 44, 20, 14, 1); d.rect(50, 20, 12, 22, 2); d.rect(46, 16, 20, 5, 3); render(img, d, { 1: ba(CU, 3), 2: cy(CU, 3, { hi: 1 }), 3: bx(CU, 4, { hi: 1 }) }); for (let y = 8; y < 16; y++) img.px(54 + (y % 2), y, IR[4]); block(img, 50, 5, 10, 4, IR, 4, { hi: 1 }); rod(img, 62, 8, 76, 4, IR, 4, 2); img.rect(74, 1, 4, 8, IR[3]); img.hline(74, 77, 1, IR[5]);
  // the stack at the rear: riveted sheet flue on a collar with a rain cap
  block(img, 128, 12, 20, 34, IR, 3, { hi: 1 }); rivRow(img, 130, 144, 16, 6, IR); rivRow(img, 130, 144, 30, 6, IR); block(img, 124, 6, 28, 6, IR, 4, { hi: 2 }); block(img, 130, 0, 16, 6, IR, 3, { hi: 1 }); block(img, 124, 44, 28, 4, IR, 3, { hi: 1 });
  // gauges and a sight glass up the front face
  gauge(img, 24, 56, 10, 0.55, E.wax); gauge(img, 44, 56, 8, 0.7, E.wax); block(img, 20, 66, 8, 4, CU, 4); block(img, 41, 64, 6, 4, CU, 4);
  band(img, 80, 84, 52, 3, CU); for (let y = 55; y < 90; y++) { img.px(82, y, E.glass[1]); img.px(83, y, y > 70 ? E.ice[3] : E.glass[0]); img.px(84, y, E.glass[3]); } band(img, 78, 88, 54, 2, CU); band(img, 78, 88, 90, 2, CU);
  for (const x of [50, 100, 148]) { band(img, x, x + 3, 40, 58, CU); img.vline(x, 40, 97, CU[1]); } for (const [x, y] of [[40, 84], [68, 62], [100, 90], [136, 52], [30, 92]]) { img.px(x, y, VG[1]); img.px(x + 1, y + 1, VG[0]); }
  // the firebox door and ash door on the left cradle front, a feed pipe in at the rear
  block(img, 18, 100, 16, 12, IR, 3, { hi: 1 }); img.rect(21, 103, 10, 6, E.flame[0]); img.hline(21, 30, 103, E.flame[1]); img.px(26, 106, E.flame[2]); img.rect(33, 104, 3, 5, IR[5]); rod(img, 170, 96, 170, 112, CU, 3, 5); rod(img, 172, 110, 183, 110, CU, 4, 3);
  return { img: done(img) }; }
export const ITEMS = [
  { k: 'desk_lectern', title: "The alchemist's desk with drawers, a lectern carrying a chained grimoire, ink and scales", at: 'floor', paint: deskLectern },
  { k: 'obsidian_altar', title: 'Stepped obsidian altar: green fissures, a chalked sigil ring, a basin of still water', at: 'floor', paint: obsidianAltar },
  { k: 'cauldron_crane', title: 'Iron cauldron on a swinging oak crane over a log fire', at: 'floor', paint: cauldronCrane },
  { k: 'steam_boiler', title: 'Riveted copper boiler on brick cradles with a dome, safety valve, gauges and a sight glass', at: 'floor', paint: steamBoiler },
];
