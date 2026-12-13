// More of the Undercroft (tools/art/deco/undercroft.mjs takes this list in): ten things the vintner's cellar still holds.
// Five stand on the flags (the wine press, the cooper's bench, a rack of amphorae, the cellarman's desk, a steelyard),
// three hang on the wall (a mask that spouts into a trough, a barrel-head with the house bell, a cresset of coals),
// two come from the vault (a hoist with a cask in its sling, cobwebs). Oak, hall stone, black iron, sacking, wine-dark
// carpet red. One light, upper right; master ramps only.
import { Img, Shape, render, outline, stamp, sphere, chainV, chainS, cord, candle, planks, block, idx, E, Z, hash } from './_brush.mjs';

const Ea = E.earth, Hh = E.hall, Wd = E.wood, I = E.iron, Rg = Z.ragB, WX = E.wax, CP = E.carpet, Bz = E.bronze, Lf = E.leaf, Gr = E.grass, GL = E.glass, OL = Ea[0];
const done = (img) => outline(img, OL);
const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o }), cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o }), cylH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
const dnW = (c) => Wd[Math.max(0, Wd.indexOf(c) - 1)];
const staveLines = (img, x0, x1, y0, y1, pitch = 4, ph = 3) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if ((x - x0) % pitch === ph && Wd.includes(img.get(x, y))) img.px(x, y, dnW(img.get(x, y))); };
// wine: the red of the carpet ramp, a bright rim where it catches the light
const wine = (img, x, y, w, lit = true) => { for (let i = 0; i < w; i++) img.px(x + i, y, CP[i > w * 0.55 && lit ? 3 : 2]); };

// ================================================================ on the flags
// the wine press: a slatted basket under a screw, the must running out of the spout into a bucket
function winePress() {
  const W = 78, H = 76, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(2, 66, 74, 10, 1); sh.rect(6, 62, 66, 5, 2);                                   // the stone bed and its lip
  sh.rect(7, 4, 6, 60, 3); sh.rect(65, 4, 6, 60, 3);                                       // the two uprights
  sh.rect(3, 0, 72, 8, 4); sh.rect(7, 8, 64, 3, 5);                                       // the head beam, its shoulder
  sh.rect(19, 31, 40, 3, 6); sh.rect(19, 56, 40, 6, 6);                                    // the pressing board, the basket's foot
  render(img, sh, { 1: box(Hh, 3), 2: box(Hh, 4, { hi: 1 }), 3: box(Wd, 3, { hi: 1 }), 4: box(Wd, 4), 5: box(Wd, 3, { hi: 0 }), 6: box(Wd, 3, { hi: 1 }) });
  for (let y = 4; y < 62; y += 12) { img.px(7, y, I[4]); img.px(8, y, I[2]); img.px(70, y, I[4]); img.px(69, y, I[2]); }   // iron pins in the uprights
  for (let y = 67; y < 76; y++) for (let x = 2; x < 76; x++) if ((x + (y >> 2) * 7) % 14 === 0 && img.a(x, y)) img.px(x, y, Hh[1]);   // the joints in the stone
  for (let x = 2; x < 76; x++) { img.px(x, 66, Hh[5]); }
  // the basket: staves bound in two iron hoops, the must pressed out between them
  const bs = new Shape(W, H); for (let y = 34; y < 56; y++) { const v = (y - 34) / 21, b = Math.round(Math.sin(v * Math.PI) * 1.2); bs.rect(21 - b, y, 36 + b * 2, 1, y === 38 || y === 51 ? 2 : 1); }
  render(img, bs, { 1: cyl(Wd, 3), 2: cyl(I, 2) }); staveLines(img, 18, 60, 34, 56, 4, 2);
  for (let y = 35; y < 55; y += 5) for (let x = 24; x < 55; x += 7) img.px(x + (y % 2) * 3, y, CP[1]);      // wine-dark in the gaps
  // the screw: a turned shank with its thread, the lever through its head
  const sc = new Shape(W, H); sc.turn(39, [[10, 7], [12, 6.5], [14, 5.5], [30, 5.5]], 1); sc.rect(36, 30, 7, 3, 2);
  render(img, sc, { 1: cyl(I, 3), 2: box(I, 4) });
  for (let y = 15; y < 30; y += 3) for (let x = 34; x < 45; x++) if (img.a(x, y) && (x + y) % 3 !== 0) img.px(x, y, I[Math.max(1, I.indexOf(img.get(x, y)) - 1)]);
  const lv = new Shape(W, H); lv.line(14, 24, 63, 16, 1, 3); lv.rect(12, 22, 5, 5, 2); lv.rect(60, 14, 5, 5, 2);
  render(img, lv, { 1: cyl(Wd, 4, { hi: 1 }), 2: box(I, 3) });
  for (let x = 17; x < 60; x += 6) { const y = Math.round(24 - (x - 14) * 8 / 49); img.px(x, y + 1, I[3]); }
  // the spout, the stream, the bucket
  const sp = new Shape(W, H); sp.rect(0, 58, 12, 4, 1); sp.rect(0, 62, 4, 2, 1); render(img, sp, { 1: box(Hh, 4, { hi: 1 }) });
  for (let y = 62; y < 68; y++) img.px(2, y, CP[y % 2 ? 2 : 3]);
  const bk = new Shape(W, H); bk.poly([[0, 66], [11, 66], [10, 76], [1, 76]], 1); render(img, bk, { 1: cyl(Wd, 3) }); for (let x = 1; x < 11; x++) { img.px(x, 69, I[x > 6 ? 3 : 2]); img.px(x, 66, Wd[5]); } wine(img, 2, 67, 8);
  for (let x = 18; x < 60; x++) if (hash(x, 3, 8) < 0.5 && img.get(x, 62) === Hh[3]) img.px(x, 62, CP[0]);       // must in the lip
  for (let x = 8; x < 70; x += 2) if (hash(x, 5, 6) < 0.4) img.px(x, 63, CP[1]);                                   // stained
  return done(img);
}
// the cooper's bench: a barrel half raised, its staves held in a rope, hoops hung on the wall behind, a mallet and a drawknife
function coopersBench() {
  const W = 64, H = 56, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(2, 32, 60, 5, 1); sh.rect(4, 37, 4, 19, 2); sh.rect(56, 37, 4, 19, 2); sh.rect(8, 46, 48, 3, 3);                                  // the bench, its legs, a stretcher
  render(img, sh, { 1: box(Wd, 4), 2: box(Wd, 3, { hi: 1 }), 3: box(Wd, 3, { hi: 0 }) });
  for (let x = 6; x < 60; x += 9) img.px(x, 33, Wd[2]);
  // the barrel being raised: staves splayed at the top, a hoop at the foot, a rope girdle drawing them in
  const bs = new Shape(W, H);
  for (let k = 0; k < 7; k++) { const x0 = 19 + k * 3.4, bx = (k - 3) * 1.15; bs.line(x0, 31, x0 + bx, 3, 1, 3); }
  render(img, bs, { 1: cyl(Wd, 3, { side: 1 }) });
  for (let y = 3; y < 31; y++) for (let x = 12; x < 52; x++) if (Wd.includes(img.get(x, y)) && (y - 3) % 9 === 8) img.px(x, y, dnW(img.get(x, y)));
  for (let k = 0; k < 7; k++) { const x0 = 19 + k * 3.4, bx = (k - 3) * 1.15; img.px(Math.round(x0 + bx + 1), 3, Wd[5]); img.px(Math.round(x0 + bx), 3, Wd[4]); }
  const hp = new Shape(W, H); hp.rect(17, 25, 30, 3, 1); render(img, hp, { 1: cyl(I, 3) });
  for (let x = 14; x < 50; x++) { const y = 12 + Math.round(Math.sin((x - 14) / 36 * Math.PI) * -1); img.px(x, y, Rg[x % 3 ? 3 : 2]); img.px(x, y + 1, Rg[1]); }
  for (let y = 12; y < 26; y += 2) { img.px(34, y, Rg[3]); }
  // hoops on the wall peg behind, a mallet, a drawknife on the bench
  const wh = new Shape(W, H); wh.ring(55, 12, 5, 7, 1); wh.ring(55, 17, 5, 7, 1); render(img, wh, { 1: cyl(I, 3) }); img.px(55, 3, I[4]); img.px(55, 4, I[2]); img.px(54, 4, I[1]);
  const ml = new Shape(W, H); ml.rect(7, 25, 9, 6, 1); ml.line(11, 24, 6, 18, 2, 2); render(img, ml, { 1: box(Wd, 4, { hi: 1 }), 2: cyl(Wd, 3) });
  const dk = new Shape(W, H); dk.rect(42, 30, 12, 2, 1); dk.rect(40, 28, 2, 3, 2); dk.rect(54, 28, 2, 3, 2); render(img, dk, { 1: box(I, 5, { hi: 0 }), 2: cyl(Wd, 3) });
  // shavings on the flags
  return done(img);
}
// three amphorae leaning in a cradle of laths, their feet in sand
function amphoraRack() {
  const W = 54, H = 58, img = new Img(W, H), sh = new Shape(W, H);
  sh.ell(27, 54, 25, 4, 9);
  render(img, sh, { 9: cyl(Wd, 3, { hi: 0 }) });
  for (let x = 4; x < 51; x++) for (let y = 51; y < 58; y++) if (Math.hypot((x - 27) / 24, (y - 54) / 4.4) < 1) img.px(x, y, E.bronze[(x * 5 + y * 3) % 7 < 2 ? 3 : y < 53 ? 5 : 4]);   // sand
  for (let x = 6; x < 49; x += 3) img.px(x, 52 + (x % 2), E.bronze[2]);
  const js = [[11, 9, 0], [27, 6, 1], [43, 9, 2]];
  for (const [cx, top, k] of js) { const s = new Shape(W, H);
    s.turn(cx, [[top, 2], [top + 2, 3.5], [top + 4, 2.5], [top + 7, 3], [top + 10, 8], [top + 22, 9.5], [top + 33, 7], [top + 40, 3.5], [top + 44, 2]], 1);
    s.ring(cx - 5.5, top + 11, 2.2, 3.4, 2, -2.6, 0.6); s.ring(cx + 5.5, top + 11, 2.2, 3.4, 2, 2.5, -0.5 + Math.PI * 2);
    s.rect(cx - 8, top + 7, 3, 4, 2); s.rect(cx + 5, top + 7, 3, 4, 2);
    render(img, s, { 1: cyl(Wd, 3, { hi: 1 }), 2: cyl(Wd, 3) });
    for (let x = cx - 9; x <= cx + 9; x++) for (const dy of [14, 29]) if (Wd.includes(img.get(x, top + dy))) img.px(x, top + dy, Wd[Math.max(0, Wd.indexOf(img.get(x, top + dy)) - 2)]);   // the throwing lines
    for (let x = cx - 8; x <= cx + 8; x++) { const c = img.get(x, top + 20); if (Wd.includes(c) && (x + k) % 3 === 0) img.px(x, top + 20, Wd[Math.min(5, Wd.indexOf(c) + 1)]); }
    for (let x = cx - 3; x <= cx + 2; x++) img.px(x, top + 1, Rg[x > cx ? 3 : 2]);                                    // the seal: a twist of cloth
    img.px(cx - 1, top - 1, Rg[3]); img.px(cx, top - 1, Rg[2]); }
  const lath = new Shape(W, H); lath.rect(0, 28, 54, 2, 1); lath.rect(0, 47, 54, 2, 1); lath.rect(0, 28, 3, 28, 2); lath.rect(51, 28, 3, 28, 2);
  render(img, lath, { 1: box(Wd, 3, { hi: 1 }), 2: box(Wd, 4, { hi: 0 }) }); for (const [x, y] of [[1, 31], [52, 31], [1, 50], [52, 50]]) img.px(x, y, I[4]);
  return done(img);
}
// the cellarman's desk: a sloped lid, an open ledger, a quill in a pot, a stub of candle in a dish
function cellarDesk() {
  const W = 52, H = 54, img = new Img(W, H), sh = new Shape(W, H);
  sh.poly([[3, 20], [49, 16], [49, 24], [3, 28]], 1); sh.rect(5, 28, 42, 10, 2); sh.rect(4, 38, 4, 16, 3); sh.rect(40, 38, 4, 16, 3);   // the lid, the carcase, the legs
  sh.rect(8, 46, 36, 2, 3);
  render(img, sh, { 1: box(Wd, 4, { hi: 1 }), 2: box(Wd, 3, { hi: 1 }), 3: box(Wd, 3, { hi: 0 }) });
  for (let x = 8; x < 44; x += 12) { for (let y = 30; y < 37; y++) img.px(x, y, Wd[1]); }
  img.px(23, 33, Bz[5]); img.px(24, 33, Bz[3]); img.px(23, 34, Bz[2]);                                  // a drawer knob
  // the ledger: two pages, ruled, a ribbon, columns of figures as bars
  const lg = new Shape(W, H); lg.poly([[9, 18], [28, 16], [28, 24], [9, 26]], 1); lg.poly([[29, 16], [44, 14], [44, 22], [29, 24]], 2); render(img, lg, { 1: box(WX, 1, { hi: 1 }), 2: box(WX, 2, { hi: 1 }) });
  for (let r = 0; r < 3; r++) { for (const [a, b] of [[11, 15], [18, 24]]) for (let x = a; x < b; x++) img.px(x, 19 + Math.round(-(x - 9) * 0.1) + r * 2, WX[0]); for (const [a, b] of [[31, 36], [38, 42]]) for (let x = a; x < b; x++) img.px(x, 17 + Math.round(-(x - 29) * 0.13) + r * 2, WX[0]); }
  for (let y = 15; y < 25; y++) img.px(28, y - (y < 20 ? 0 : 0), WX[0]);                                          // the gutter
  for (let y = 24; y < 30; y++) img.px(14, y, CP[2]); img.px(14, 30, CP[1]);                               // the ribbon hanging over the edge
  // a pot with two quills
  const qp = new Shape(W, H); qp.rect(40, 10, 6, 7, 1); render(img, qp, { 1: cyl(Wd, 3) }); img.px(41, 10, I[2]); img.px(42, 10, I[3]);
  for (const [x0, x1] of [[41, 38], [44, 49]]) { for (let i = 0; i < 9; i++) img.px(Math.round(x0 + (x1 - x0) * i / 8), 9 - i, WX[i < 5 ? 2 : 1]); }
  // the candle in its dish
  const ds = new Shape(W, H); ds.ell(10, 16, 6, 2, 1); render(img, ds, { 1: cyl(Bz, 4) }); const f = candle(img, 8, 15, 6, WX);
  for (let y = 16; y < 19; y++) img.px(12 + (y & 1), y, WX[1]);
  return { img: done(img), flames: [f] };
}
// a steelyard on a gallows post: the beam balanced, a sack of flour on its hook, the poise weight run out
function steelyard() {
  const W = 56, H = 70, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(21, 14, 5, 52, 1); sh.rect(13, 64, 21, 6, 2); sh.rect(17, 60, 13, 4, 2); sh.line(23, 18, 7, 8, 3, 2); sh.line(23, 18, 38, 8, 3, 2);
  render(img, sh, { 1: box(Wd, 3, { hi: 1 }), 2: box(Hh, 3), 3: box(Wd, 3, { hi: 0 }) });
  for (let y = 16; y < 60; y += 5) { img.px(22, y, Wd[2]); }
  const bm = new Shape(W, H); bm.poly([[2, 15], [48, 10], [48, 14], [2, 19]], 1); bm.rect(20, 11, 7, 8, 2); render(img, bm, { 1: box(I, 4, { hi: 1 }), 2: box(I, 3) });
  for (let x = 6; x < 46; x += 5) { const y = Math.round(15.5 - (x - 2) * 0.1); img.px(x, y + 2, I[5]); }                   // the graduations
  img.px(22, 14, Bz[5]); img.px(23, 14, Bz[3]);
  // the hook and the sack (west), the weight (east)
  for (let y = 18; y < 24; y++) img.px(4, y, I[3]); img.px(3, 24, I[3]); img.px(2, 25, I[2]); img.px(3, 26, I[2]);
  const sk = new Shape(W, H); sk.poly([[-1, 28], [2, 24], [8, 24], [11, 29], [12, 40], [9, 51], [0, 51], [-3, 40]], 1); render(img, sk, { 1: cyl(Rg, 3) });
  for (let y = 28; y < 48; y++) img.px(10, y, Rg[4]);
  img.px(3, 28, Rg[1]); img.px(4, 29, Rg[1]); for (let i = 0; i < 6; i++) img.px(4 + i, 27, Rg[3]); for (let y = 30; y < 47; y += 4) img.px(3, y, Rg[1]);
  for (let y = 14; y < 24; y++) img.px(40, y, y < 17 ? I[4] : I[3]);
  const wt = new Shape(W, H); wt.rect(37, 20, 7, 3, 1); wt.poly([[35, 23], [46, 23], [49, 36], [32, 36]], 2); render(img, wt, { 1: box(I, 4, { hi: 1 }), 2: cyl(I, 4) });
  for (let y = 24; y < 35; y++) img.px(46 - (y - 23) * 0.2 | 0, y, I[5]);
  img.px(41, 28, I[5]); img.px(40, 28, I[4]); img.px(41, 29, I[5]);
  return done(img);
}

// ================================================================ on the wall
// a mask that spouts into a trough: the cistern's water, drip by drip
function spoutTrough() {
  const W = 40, H = 54, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(5, 0, 30, 24, 1); sh.rect(8, 6, 24, 15, 2);                                                       // a block, a face sunk into it
  sh.rect(1, 36, 38, 5, 3); sh.rect(2, 41, 36, 9, 4); sh.rect(4, 50, 32, 4, 5);                                  // the trough: its lip, its front, its foot
  render(img, sh, { 1: box(Hh, 3, { hi: 1 }), 2: box(Hh, 2, { hi: 0 }), 3: box(Hh, 4, { hi: 2 }), 4: box(Hh, 3, { hi: 0 }), 5: box(Hh, 2, { hi: 1 }) });
  // the mask: brow, eyes, a muzzle dropping into the spout
  for (const x of [12, 13, 14, 25, 26, 27]) { img.px(x, 10, Hh[6]); img.px(x, 11, Hh[1]); img.px(x + (x > 20 ? -1 : 1), 12, Hh[0]); }
  for (let x = 11; x < 29; x++) img.px(x, 8, Hh[x < 18 ? 3 : 5]);
  const mz = new Shape(W, H); mz.rect(15, 14, 10, 8, 1); mz.rect(17, 21, 6, 8, 2); render(img, mz, { 1: cyl(Hh, 4), 2: cyl(Hh, 3) });
  for (let x = 17; x < 23; x++) img.px(x, 22, Hh[0]); img.px(19, 23, Hh[0]); img.px(20, 23, Hh[0]);
  for (const [x, y] of [[16, 16], [23, 16]]) { img.px(x, y, Hh[0]); img.px(x + 1, y, Hh[1]); }
  // the stain it has laid down the wall, the moss in its lee, the water falling
  for (let y = 22; y < 40; y++) { const w = 1 + (y < 30 ? 1 : 0); for (let x = 19; x < 19 + w + 1; x++) img.px(x, y, GL[y % 5 === 0 ? 3 : y % 5 === 3 ? 2 : 3]); }
  for (let y = 24; y < 36; y++) img.px(18, y, Hh[1]), img.px(22, y + 1, Hh[2]);
  for (let x = 4; x < 36; x++) { img.px(x, 36, Hh[x > 20 ? 6 : 5]); if (x > 4 && x < 35) { img.px(x, 37, x % 7 < 3 ? Lf[3] : Gr[2]); img.px(x, 38, GL[x % 4 ? 1 : 2]); } }
  for (let x = 5; x < 35; x++) { img.px(x, 38, GL[x > 17 && x < 24 ? 4 : 2]); img.px(x, 39, GL[1]); }                  // the water standing in the trough
  for (const x of [17, 18, 21, 22]) img.px(x, 38, GL[5]);                                                    // the splash where it lands
  for (const x of [6, 29]) { img.px(x, 36, Gr[4]); img.px(x + 1, 36, Gr[3]); img.px(x, 35, Lf[3]); }
  for (let y = 41; y < 50; y += 4) for (let x = 3; x < 37; x++) if ((x + y) % 9 === 0) img.px(x, y, Hh[1]);
  return done(img);
}
// a barrel-head nailed up as a sign: the house bell in oxblood on oak, an iron boss, a rim of hoop
function barrelHead() {
  const W = 34, H = 34, img = new Img(W, H);
  for (let y = 0; y < 34; y++) for (let x = 0; x < 34; x++) { const dx = x + 0.5 - 17, dy = y + 0.5 - 17, d = Math.hypot(dx, dy); if (d > 16.5) continue;
    const ang = Math.atan2(-dy, dx), lit = ang > -0.5 && ang < 2.3;
    if (d > 14.2) img.px(x, y, I[lit ? 4 : 1]); else if (d > 13) img.px(x, y, Wd[lit ? 2 : 0]);
    else { const board = Math.floor((x + 2) / 6); let t = 3 + (lit && d > 11 ? 1 : 0); if ((x + 2) % 6 === 5) t = 1; if (d > 11.5 && !lit) t -= 1; if (hash(board, y >> 2, 6) < 0.15 && (x + 2) % 6 !== 5) t -= 1; img.px(x, y, Wd[Math.max(0, t)]); } }
  // the bell, painted
  const bl = new Shape(W, H); bl.poly([[17, 7], [20, 9], [21, 15], [24, 21], [26, 24], [8, 24], [10, 21], [13, 15], [14, 9]], 1); bl.rect(15, 5, 4, 3, 2); bl.rect(15, 24, 4, 3, 3);
  const c = new Img(W, H); render(c, bl, { 1: cyl(E.gold, 3), 2: box(E.gold, 2), 3: box(E.gold, 2) });
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (c.a(x, y)) img.px(x, y, c.get(x, y));
  for (let x = 9; x < 26; x++) img.px(x, 22, E.gold[1]);                                                         // the bell's lip
  for (const [x, y] of [[5, 17], [29, 17], [17, 3], [17, 31]]) { img.px(x, y, I[5]); img.px(x + 1, y, I[3]); img.px(x, y + 1, I[1]); }   // the nails
  img.px(11, 9, Wd[5]); img.px(12, 8, Wd[5]); img.px(22, 8, Wd[5]);
  return done(img);
}
// a cresset: an iron cage of coals on a bracket, its flame the game's
function cresset() {
  const W = 26, H = 42, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(11, 22, 4, 20, 1); sh.poly([[3, 14], [23, 14], [20, 24], [6, 24]], 2); sh.rect(2, 12, 22, 3, 3); sh.rect(8, 24, 10, 2, 3); sh.rect(9, 36, 8, 6, 3);
  render(img, sh, { 1: box(I, 4, { hi: 1 }), 2: cyl(I, 3), 3: box(I, 4, { hi: 2 }) });
  for (let x = 4; x < 22; x += 3) for (let y = 16; y < 24; y++) if (img.a(x, y)) img.px(x, y, I[1]);                        // the cage's gaps, black
  for (const x of [7, 12, 17]) for (let y = 15; y < 22; y++) img.px(x, y, I[x > 11 ? 5 : 3]);
  for (let x = 4; x < 22; x++) { img.px(x, 12, I[x > 12 ? 5 : 4]); }
  for (let i = 0; i < 6; i++) { const x = 5 + i * 3 + (i % 2), y = 11 - (i % 3); const R = E.flame; img.px(x, y, R[1]); img.px(x + 1, y, R[2]); img.px(x + 1, y - 1, R[2]); img.px(x, y - 1, R[3 - (i % 2)]); }   // coals
  const st = new Shape(W, H); st.line(4, 18, 12, 30, 1, 2); st.line(21, 18, 13, 30, 1, 2); st.rect(10, 28, 6, 3, 2); st.rect(8, 33, 10, 2, 2); render(img, st, { 1: cyl(I, 3), 2: box(I, 4, { hi: 2 }) });
  for (const x of [12, 13]) for (let y = 36; y < 41; y++) img.px(x, y, I[x > 12 ? 4 : 2]);
  return { img: done(img), flames: [[13, 10]] };
}

// ================================================================ from the vault
// a hoist: a beam and sheave under the vault, the rope down to a cask in a net of rope
function hoist() {
  const W = 46, H = 92, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(1, 0, 44, 7, 1); sh.rect(15, 7, 16, 8, 2); sh.poly([[3, 7], [14, 7], [3, 17]], 3); sh.poly([[43, 7], [32, 7], [43, 17]], 3);
  render(img, sh, { 1: box(Wd, 4, { hi: 1 }), 2: box(I, 3, { hi: 1 }), 3: box(Wd, 3, { hi: 1 }) });
  for (let x = 3; x < 43; x += 5) img.px(x, 2, Wd[2]); for (const x of [4, 41]) { img.px(x, 3, I[4]); img.px(x + 1, 3, I[2]); }
  const wh = new Shape(W, H); wh.ring(23, 22, 5, 8.2, 1); wh.ell(23, 22, 2, 2, 2); render(img, wh, { 1: cyl(I, 3, { hi: 1 }), 2: box(Bz, 4) });
  for (const [dx, dy] of [[0, -5], [4, 0], [0, 5], [-4, 0]]) { img.px(23 + dx / 2, 22 + dy / 2, I[2]); img.px(23 + dx, 22 + dy, I[4]); }
  for (let y = 15; y < 18; y++) { img.px(22, y, I[4]); img.px(24, y, I[2]); }
  for (let y = 29; y < 52; y++) { img.px(22, y, Rg[(y >> 1) % 2 ? 3 : 2]); img.px(23, y, Rg[1]); }                    // the fall of the rope
  for (let y = 24; y < 52; y++) { img.px(30, y, Rg[(y >> 1) % 2 ? 4 : 3]); img.px(31, y, Rg[1]); }                  // the hauling part
  for (const [x, y] of [[22, 52], [23, 52], [22, 53]]) img.px(x, y, I[4]);
  // the sling: two slings from the ring to the cask, tied beneath
  const ck = new Shape(W, H); for (let j = 0; j < 30; j++) { const v = j / 29, b = Math.round(Math.sin(v * Math.PI) * 2); ck.rect(6 - b, 58 + j, 32 + b * 2, 1, j === 4 || j === 25 || j === 15 ? 2 : 1); }
  render(img, ck, { 1: cyl(Wd, 3), 2: cyl(I, 2) }); staveLines(img, 2, 42, 58, 88, 4, 1);
  for (let y = 62; y < 86; y += 4) for (let x = 8; x < 38; x++) if (img.a(x, y) && hash(x, y, 4) < 0.1) img.px(x, y, Wd[1]);
  const cap = new Shape(W, H); cap.ell(38, 73, 3, 13, 3); render(img, cap, { 3: cylH(Wd, 4) });
  for (let y = 62; y < 85; y++) img.px(38, y, Wd[y % 3 ? 5 : 4]);
  for (const [x0, x1] of [[22, 9], [24, 37]]) for (let i = 0; i <= 28; i++) { const t = i / 28, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(53 + (59 - 53 + 12) * t * (0.6 + 0.4 * t)); if (y < 70) img.px(x, y, Rg[(i >> 1) % 2 ? 3 : 2]); }
  for (const x of [14, 28]) for (let y = 62; y < 88; y++) if (img.a(x, y) && img.get(x, y) !== OL) img.px(x, y, Rg[(y >> 1) % 2 ? 4 : 2]);        // the girth ropes
  for (const y of [61, 85]) for (let x = 7; x < 38; x += 4) { img.px(x, y, Rg[3]); }
  for (let y = 88; y < 91; y++) { img.px(20, y, Wd[3]); }
  // wine seeping from the bung, a drip falling
  img.px(18, 73, I[4]); img.px(19, 73, I[3]); img.px(18, 74, CP[2]); img.px(18, 88, CP[2]); img.px(18, 90, CP[3]);
  return done(img);
}
// cobwebs in the angle of the vault: guy lines, sagging spirals, a fly, the spider on its thread
function cobweb() {
  const W = 46, H = 44, img = new Img(W, H), B = [Ea[4], Hh[4], Hh[5], Hh[6]], T = (x, y, k) => img.px(x, y, B[k]);
  // radial guy lines from the corner at (0, 0)
  const rays = [[44, 2], [42, 14], [36, 26], [26, 36], [14, 42], [2, 44]];
  for (const [x1, y1] of rays) { const n = Math.max(x1, y1); for (let i = 0; i <= n; i++) { const x = Math.round(i * x1 / n), y = Math.round(i * y1 / n); T(x, y, 2); T(x + (x1 > y1 ? 0 : 1), y + (x1 > y1 ? 1 : 0), 1); } }
  // sagging arcs between the rays
  for (let r = 1; r <= 4; r++) { const d = r * 9; for (let k = 0; k + 1 < rays.length; k++) { const a = rays[k], b = rays[k + 1], la = Math.hypot(...a), lb = Math.hypot(...b);
      const ax = a[0] * d / la, ay = a[1] * d / la, bx = b[0] * d / lb, by = b[1] * d / lb, n = 14;
      for (let i = 0; i <= n; i++) { const t = i / n, x = ax + (bx - ax) * t, y = ay + (by - ay) * t, s = Math.sin(t * Math.PI) * -1.8; const m = Math.hypot(x, y) || 1; const px = Math.round(x + (x / m) * s), py = Math.round(y + (y / m) * s); if (px < W && py < H) T(px, py, r === 1 ? 2 : (i + k) % 3 ? 1 : 2); } } }
  for (const [x, y] of [[18, 17], [19, 17], [18, 18], [20, 18]]) T(x, y, 3);                                       // a fly, wrapped
  T(17, 17, 2); T(19, 19, 2);
  // the spider, hung on a line from the rim
  for (let y = 30; y < 38; y++) T(37, y, 2);
  const sp = Img.from(new Img(9, 8)); stamp(sp, ['.k...k.', 'k.kkk.k', '.kBBBk.', 'kkBBBkk', '.k.kk.k', 'k.....k'], { k: E.deep ? E.deep[1] : Ea[1], B: Ea[3] }, 0, 0);
  img.blit(sp, 33, 37);
  return img;
}

export const MORE = [
  { k: 'winePress', at: 'floor', paint: winePress, weight: 0.6 },
  { k: 'coopersBench', at: 'floor', paint: coopersBench, weight: 0.8 },
  { k: 'amphoraRack', at: 'floor', paint: amphoraRack, weight: 0.9 },
  { k: 'cellarDesk', at: 'floor', paint: cellarDesk, weight: 0.7 },
  { k: 'steelyard', at: 'floor', paint: steelyard, weight: 0.8 },
  { k: 'spoutTrough', at: 'wall', paint: spoutTrough, lift: [2, 4], weight: 0.9 },
  { k: 'barrelHead', at: 'wall', paint: barrelHead, lift: [10, 18], weight: 1 },
  { k: 'cresset', at: 'wall', paint: cresset, lift: [14, 22], weight: 1.3 },
  { k: 'hoist', at: 'ceil', paint: hoist, weight: 0.8 },
  { k: 'cobweb', at: 'ceil', layer: 'front', paint: cobweb, weight: 1.2, ox: 0 },
];
