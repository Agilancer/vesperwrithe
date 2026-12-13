// Cloister large pieces, part A: the tomb, the fountain, the statue in its niche.
import { Img, Shape, render, idx, hash, E, Z, Wd, I, Ea, DP, done, bx, cy, cH, ba, rod, ringF, hoop, rivets, M, BZ, VG, GR, LV, WT, veins, moss, lf, blade, bloom, chainV, mblock, fluted, capital, ringArch, falls, pool, block } from './_large_kit.mjs';

// the knight's tomb: a marble chest on paw feet, a frieze of niches with weeping monks, a moulded lid and the effigy lying on it
function sarcophagus() {
  const W = 184, H = 84, img = new Img(W, H);
  // chest on four lion-paw feet
  for (const x of [8, 40, 132, 164]) { mblock(img, x, 76, 12, 8, 4, { veins: false }); img.hline(x + 1, x + 10, 83, M[2]); img.px(x + 2, 80, M[2]); img.px(x + 5, 80, M[2]); img.px(x + 8, 80, M[2]); }
  mblock(img, 4, 70, 176, 7, 5, { veins: false }); img.hline(4, 179, 70, M[7]);
  mblock(img, 6, 28, 172, 42, 5, { seed: 5, moss: 0.25 });
  // arcade of seven niches with a hooded weeper in each; columns between them
  for (let k = 0; k < 7; k++) { const x = 12 + k * 23; for (let y = 36; y < 66; y++) for (let xx = x; xx < x + 15; xx++) { const top = 36 + (Math.abs(xx - x - 7) > 5 ? 4 : Math.abs(xx - x - 7) > 3 ? 2 : 0); if (y >= top) img.px(xx, y, M[1 + (xx > x + 9 ? 0 : 0)]); }
    for (let y = 40; y < 66; y++) { const hw = y < 46 ? 2.6 + (y - 40) * 0.1 : 3 + (y - 46) * 0.25; for (let xx = Math.round(x + 7.5 - hw); xx < Math.round(x + 7.5 + hw); xx++) img.px(xx, y, M[Math.max(2, 4 + (xx > x + 8 ? 2 : xx < x + 6 ? -1 : 0) + ((xx + y) % 9 === 0 ? -1 : 0))]); }
    for (let j = -3; j < 3; j++) for (let i = -3; i < 3; i++) if (i * i + j * j < 9) img.px(x + 7 + i, 43 + j, M[i > 0 ? 5 : 4]); img.hline(x + 5, x + 9, 44, M[1]); img.px(x + 5, 46, M[2]); img.px(x + 9, 52, M[2]);
    fluted(img, x + 16, 38, 5, 28, 5); capital(img, x + 18, 34, 7, 5); }
  fluted(img, 6, 38, 5, 28, 5); capital(img, 8, 34, 7, 5);
  // lid: a heavy moulded slab overhanging the chest
  mblock(img, 0, 22, 184, 6, 6, { veins: false }); img.hline(0, 183, 22, M[7]); mblock(img, 2, 28, 180, 2, 4, { veins: false });
  // the effigy: a knight in plate lying on his back, head left on a cushion, hands together on the breast, sword at his side, a hound at his feet
  const sh = new Shape(W, H);
  sh.rect(16, 15, 24, 7, 1);                                                    // the tasselled cushion
  sh.ell(24, 11, 8, 6.5, 2); sh.poly([[22, 5], [26, 3], [30, 6]], 3);          // head and hair
  sh.rect(38, 11, 50, 11, 4); sh.poly([[38, 11], [44, 7], [60, 8], [66, 11]], 5); // breastplate
  sh.rect(88, 13, 50, 9, 6); sh.rect(138, 15, 7, 7, 7);                         // legs and sabatons
  sh.ell(60, 8, 10, 3.5, 8); sh.rect(56, 6, 10, 3, 9);                          // folded hands and forearms
  sh.ell(152, 15, 12, 7, 10); sh.ell(165, 11, 6, 5.5, 10); sh.poly([[162, 5], [168, 5], [170, 11], [165, 9]], 11);   // the hound
  render(img, sh, { 1: bx(E.carpet, 2), 2: ba(M, 5), 3: cy(M, 5), 4: cH(M, 5), 5: cH(M, 6), 6: cH(M, 5), 7: bx(M, 5), 8: ba(M, 6), 9: cH(M, 5), 10: cH(M, 5), 11: cy(M, 4) });
  for (let x = 17; x < 39; x += 4) img.px(x, 18, E.gold[1]);
  img.hline(41, 85, 14, M[7]); for (let x = 44; x < 85; x += 9) { img.vline(x, 12, 20, M[3]); } img.hline(40, 86, 19, M[2]);        // plate bands
  for (let x = 90; x < 136; x += 12) { img.vline(x, 14, 21, M[2]); } img.hline(90, 136, 15, M[7]); img.hline(90, 136, 20, M[2]);          // thigh and shin plates
  img.px(21, 10, M[1]); img.px(22, 10, M[1]); img.hline(26, 30, 11, M[3]); img.hline(18, 22, 8, M[7]);                                    // the face turned up, closed eye, nose, hair
  for (let x = 43; x < 86; x += 6) img.px(x, 22, M[1]);
  rod(img, 36, 24, 148, 24, E.iron, 3, 2); img.hline(34, 38, 23, BZ[4]); img.hline(36, 36, 21, BZ[5]);  // the sword's long edge laid along the lid
  img.hline(150, 156, 12, M[7]); img.px(168, 9, M[1]); img.px(165, 12, M[2]);
  veins(img, 40, 6, 100, 16, 3, 3); moss(img, 0, 22, 184, 8, 3, 0.4);
  return { img: done(img) };
}

// the court fountain: a wide basin on a moulded foot, a baluster rising to a second bowl, a third, and a bronze lily spout; water curtains fall from each rim
function fountain() {
  const W = 168, H = 176, img = new Img(W, H), sh = new Shape(W, H), cx = 84;
  sh.turn(cx, [[150, 14], [153, 22], [160, 22], [164, 36], [168, 36], [171, 40], [176, 40]], 1);              // pedestal and foot (lower)
  sh.turn(cx, [[100, 3], [104, 5], [112, 4.5], [120, 6.5], [128, 5], [140, 5.5], [146, 9], [150, 14]], 2);   // stem with knops
  sh.turn(cx, [[76, 6], [80, 26], [86, 30], [92, 24], [98, 12], [100, 4]], 3);                                // the middle bowl
  sh.turn(cx, [[52, 3], [56, 4], [64, 3], [70, 6], [76, 8]], 2);                                            // upper stem
  sh.turn(cx, [[34, 4], [38, 16], [42, 18], [46, 14], [50, 7], [52, 3]], 3);                                  // the upper bowl
  render(img, sh, { 1: cy(M, 5), 2: cy(M, 5), 3: cy(M, 6) });
  // the great basin: an octagonal ring wall seen from the side, coping, a deep moulded body
  mblock(img, 4, 140, 160, 8, 6, { veins: false }); img.hline(4, 163, 140, M[7]); mblock(img, 8, 148, 152, 18, 5, { seed: 2, course: 9, jw: 38, moss: 0.25 }); mblock(img, 4, 166, 160, 10, 5, { veins: false }); img.hline(4, 163, 166, M[7]);
  pool(img, 10, 158, 141, 146, 3); for (let x = 12; x < 158; x += 22) { img.hline(x, x + 12, 143, E.glass[5]); }
  // the middle bowl wall is drawn over, lilies float on the basin
  for (const x of [20, 34, 118, 134, 146]) { for (let i = -5; i <= 5; i++) { const w = Math.round(Math.sqrt(Math.max(0, 25 - i * i)) * 0.5); if (w > 0) img.hline(x + i, x + i, 142, GR[3 + (i > 0 ? 1 : 0)]); } img.hline(x - 5, x + 5, 142, GR[3]); img.hline(x - 3, x + 4, 141, GR[4]); }
  bloom(img, 34, 140, E.wax, 1, 2); bloom(img, 134, 140, E.wax, 1, 2);
  // water: curtains over the middle bowl's rim into the basin and from the upper bowl to the middle one; a jet from the lily
  falls(img, 66, 102, 99, 140, 3, 2); falls(img, 62, 106, 98, 100, 2, 7); falls(img, 72, 96, 77, 98, 3, 5);
  for (let y = 4; y < 36; y++) { img.px(cx - 1, y, WT[3]); img.px(cx, y, E.glass[5 - (y % 5 > 3 ? 1 : 0)]); img.px(cx + 1, y, WT[3]); if (y < 12) { img.px(cx - 2 - (12 - y) / 3 | 0, y + 4, E.glass[4]); img.px(cx + 3 + (12 - y) / 3 | 0, y + 4, E.glass[4]); } }
  // the bronze lily atop the upper bowl: a stem and three petals curving, a bud
  for (let y = 22; y < 36; y++) { img.px(cx, y, BZ[4]); img.px(cx + 1, y, BZ[5]); }
  for (const [dx, k] of [[-4, 4], [4, 5], [0, 6]]) for (let j = 0; j < 9; j++) img.px(cx + dx + Math.round(dx * j * 0.1), 24 - j + (dx === 0 ? -3 : 0), BZ[Math.min(6, k - (j > 6 ? 1 : 0))]);
  // flutes and bands on the bowls, veins and moss on the stone
  for (const [y0, y1, w] of [[80, 96, 24], [38, 48, 14]]) for (let x = cx - w + 4; x < cx + w - 3; x += 4) { img.line(x, y0, cx + Math.round((x - cx) * 0.4), y1, M[3]); }
  veins(img, 66, 78, 36, 20, 4, 2); moss(img, 56, 90, 56, 12, 5, 0.5); moss(img, 74, 104, 20, 40, 3, 0.5);
  for (const [x0, x1, y] of [[66, 102, 77], [72, 96, 35]]) img.hline(x0, x1, y, M[7]);
  return { img: done(img) };
}

// a statue in a niche: a pedestalled woman in robes holding an urn, framed by fluted pilasters, a scallop-shell head and a pediment
function nicheStatue() {
  const W = 128, H = 198, img = new Img(W, H);
  mblock(img, 2, 186, 124, 12, 5, { seed: 3, moss: 0.6 }); mblock(img, 8, 178, 112, 8, 5, { veins: false });
  mblock(img, 14, 36, 100, 142, 4, { seed: 4, course: 12, jw: 34, moss: 0.4 });
  // the niche: a deep dark recess with a round head
  for (let y = 40; y < 178; y++) for (let x = 30; x < 98; x++) { const dx = x - 64, top = 66 - Math.sqrt(Math.max(0, 34 * 34 - dx * dx)); if (y >= top) img.px(x, y, M[x > 90 ? 0 : x < 36 ? 1 : (y > 150 ? 1 : 1)] ); }
  for (let y = 40; y < 178; y++) for (let x = 30; x < 98; x++) if (img.get(x, y) === M[1] && (x - 30 > 3 && x < 94)) img.px(x, y, M[(x < 40 || y > 170) ? 1 : 2 - (y < 60 ? 0 : 0)] );
  ringArch(img, 64, 66, 38, 5, 5); ringArch(img, 64, 66, 33, 3, 4);
  // the scallop in the head of the niche: ribs from the spring point
  for (let k = -6; k <= 6; k++) { img.line(64, 66, 64 + k * 4, 40, M[3]); img.line(65, 66, 65 + k * 4, 40, M[4]); } img.hline(40, 88, 40, M[1]);
  // pilasters either side, capitals and bases
  for (const x of [4, 108]) { fluted(img, x, 52, 16, 128, 5); capital(img, x + 8, 44, 22, 5); mblock(img, x - 2, 178, 20, 8, 5, { veins: false }); }
  // entablature and a triangular pediment with a bell in its tympanum
  mblock(img, 0, 30, 128, 8, 6, { veins: false }); img.hline(0, 127, 30, M[7]); mblock(img, 2, 22, 124, 8, 5, { veins: false });
  for (let y = 0; y < 22; y++) { const hw = 2 + y * 2.9; for (let x = Math.round(64 - hw); x < Math.round(64 + hw); x++) { let t = 5 + (x > 64 ? 1 : 0); if (y === 0 || x === Math.round(64 + hw) - 1 || x === Math.round(64 - hw)) t = x > 64 ? 7 : 3; img.px(x, y, M[Math.min(7, t)]); } }
  for (const [dx, dy, t] of [[0, 0, 6], [-1, 1, 5], [0, 1, 6], [1, 1, 5], [-2, 2, 5], [-1, 2, 6], [0, 2, 6], [1, 2, 5], [2, 2, 3], [-2, 3, 4], [-1, 3, 5], [0, 3, 5], [1, 3, 4], [2, 3, 3]]) { img.px(64 + dx, 11 + dy, M[t]); }
  img.px(64, 16, M[2]);
  // the statue on its plinth in the niche
  mblock(img, 40, 150, 48, 28, 5, { seed: 6 }); mblock(img, 36, 146, 56, 6, 6, { veins: false }); img.hline(36, 91, 146, M[7]);
  const sh = new Shape(W, H);
  sh.ell(64, 78, 6, 8, 1); sh.rect(61, 85, 6, 6, 2); sh.poly([[56, 91], [72, 91], [77, 96], [78, 110], [86, 146], [42, 146], [50, 110], [51, 96]], 2);
  sh.poly([[76, 96], [82, 104], [88, 114], [86, 118], [78, 110]], 3);
  sh.turn(90, [[110, 3], [114, 6], [120, 7], [128, 5.5], [133, 3], [136, 4], [138, 5]], 4); sh.ring(90, 120, 5, 7, 4, -3.4, 0.2);
  render(img, sh, { 1: ba(M, 5), 2: cy(M, 5), 3: cy(M, 5), 4: cy(M, 6) });
  for (let k = 0; k < 8; k++) { const x = 46 + k * 5; img.vline(x, 112, 145, M[k % 2 ? 3 : 6]); }
  img.hline(54, 74, 98, M[2]); img.hline(54, 74, 99, M[7]); img.hline(46, 82, 124, M[2]);
  for (const [x, y] of [[61, 80], [67, 80]]) img.px(x, y, M[1]); img.px(64, 84, M[2]); img.hline(62, 66, 87, M[3]);
  for (let y = 72; y < 86; y++) { img.px(57, y, M[6]); img.px(71, y, M[3]); } img.hline(58, 70, 71, M[7]); img.hline(57, 71, 72, M[6]); img.hline(56, 72, 91, M[7]);
  veins(img, 40, 80, 48, 70, 7, 2); moss(img, 38, 152, 52, 26, 5, 0.9);
  return { img: done(img) };
}
export const ITEMS = [
  { k: 'knight_sarcophagus', title: 'Marble tomb chest with weeping monks and a knight effigy', at: 'floor', paint: sarcophagus },
  { k: 'tiered_fountain', title: 'Three-tier court fountain with a bronze lily', at: 'floor', paint: fountain },
  { k: 'niche_statue', title: 'Statue of a woman with an urn in a scallop-headed aedicule', at: 'floor', layer: 'back', paint: nicheStatue },
];
