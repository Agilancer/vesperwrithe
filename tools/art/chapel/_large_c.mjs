// Chapel large pieces, part C: the rood screen with its doorway, the bell in its frame on its wheel, a chantry altar under glass.
import { saintFig } from './_large_kit.mjs';
import { Img, Shape, render, idx, hash, E, Z, M, BZ, G, I, Wd, done, bx, cy, cH, ba, block, mblock, fluted, veins, WX, stamp, bellG, linen, taper, pointed, archMould, pinnacle, statuette, panelling, trefoilStrip, chainV, rod, ringF, lancet, glassSaint, GLS, GLR, GLG, cloth, ptw } from './_large_kit.mjs';

function roodScreen() {
  const W = 230, H = 200, img = new Img(W, H);
  // dado: oak panels each with a painted saint on a blue ground, a doorway in the middle
  block(img, 0, 190, 230, 10, Wd, 2); block(img, 0, 124, 230, 6, Wd, 5); img.hline(0, 229, 124, Wd[5]);
  for (let k = 0; k < 10; k++) { const x = 4 + k * 22.4 | 0; if (k === 4 || k === 5) continue; block(img, x, 130, 20, 60, Wd, 3);
    pointed(img, x + 2, 133, 16, 54, (i, j) => E.glass[1 + (i > 10 ? 1 : 0) + (hash(i >> 1, j >> 2, k) > 0.9 ? 1 : 0)], 8);
    statuette(img, x + 10, 184, 40, k % 2 ? E.carpet : M, k % 2 ? 3 : 6, { halo: true, wide: true }); }
  // doorway: an opening 44 wide with an ogee head, the gate leaves folded back against the jambs
  const dx = 93, dw = 44; for (let y = 98; y < 190; y++) { const hw = y < 124 ? Math.max(0, (dw / 2) * (1 - ((124 - y) / 26) ** 1.8)) : dw / 2; for (let x = Math.round(dx + dw / 2 - hw); x < Math.round(dx + dw / 2 + hw); x++) img.px(x, y, E.deep[(x > dx + 30 ? 1 : 0) + (y > 160 ? 1 : 0)]); }
  for (let x = dx; x < dx + dw; x++) img.px(x, 190, M[3 + ((x >> 1) & 1)]);
  for (const [x, f] of [[dx - 6, 0], [dx + dw, 1]]) { block(img, x, 126, 6, 64, Wd, 4); for (let y = 130; y < 188; y += 8) { img.hline(x + 1, x + 4, y, Wd[5]); } block(img, x + (f ? 1 : 0), 150, 4, 4, I, 3); }
  for (const f of [0, 1]) for (let j = 0; j < 26; j++) { const w = Math.round(3 + 2 * Math.sin(j / 26 * 3.1)); img.px(f ? dx + dw + 6 + j - 2 : dx - 6 - j, 124 + 0, 0); }
  // open tracery lights above the dado
  block(img, 0, 66, 230, 6, Wd, 5); block(img, 0, 118, 230, 6, Wd, 4);
  for (let k = 0; k < 9; k++) { const x = 6 + k * 25; for (let j = 72; j < 118; j++) for (let i = 0; i < 21; i++) { const jj = j - 72, hw = ptw(jj, 21, 14); if (Math.abs(i + 0.5 - 10.5) <= hw) img.px(x + i, j, jj < 3 ? Wd[2] : E.deep[(i > 13 ? 1 : 0) + (jj > 40 ? 1 : 0)]); }
    for (let j = 74; j < 90; j++) { const hh = ptw(j - 72, 21, 14); } for (const [cx, cy2] of [[x + 10, 82], [x + 6, 90], [x + 15, 90]]) for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j > 4 && i * i + j * j < 10) img.px(cx + i, cy2 + j, Wd[4 + (i > 0 ? 1 : 0)]);
    block(img, x - 2, 72, 3, 46, Wd, 4); }
  block(img, 227, 72, 3, 46, Wd, 4);
  // the rood loft: a carved beam, the cross with its two attendants and candle beams
  block(img, 0, 56, 230, 10, Wd, 4); for (let x = 3; x < 227; x += 6) { img.px(x, 60, Wd[5]); img.px(x + 1, 61, Wd[2]); img.px(x + 2, 60, Wd[5]); img.px(x + 1, 59, Wd[2]); }
  block(img, 0, 52, 230, 4, Wd, 5); img.hline(0, 229, 52, Wd[5]);
  block(img, 111, 4, 8, 48, Wd, 4); block(img, 95, 14, 40, 8, Wd, 4); for (const [x, y] of [[111, 4], [115, 4], [95, 14], [131, 14]]) { block(img, x, y, 4, 3, BZ, 3); } stamp(img, ['.c.', 'ccc', '.c.'], { c: E.carpet[3] }, 114, 16); bellG(img, 115, 34, BZ, 3);
  statuette(img, 78, 52, 44, M, 5, { halo: true, wide: true }); statuette(img, 152, 52, 44, E.carpet, 3, { halo: true, wide: true });
  for (const x of [26, 196]) { block(img, x - 18, 44, 36, 4, Wd, 4); for (let k = 0; k < 4; k++) { const cx = x - 12 + k * 8; block(img, cx - 1, 46, 3, 6, I, 3); for (let j = 0; j < 10; j++) { img.px(cx, 36 + j, WX[2]); img.px(cx - 1, 36 + j, WX[1]); } } }
  return { img: done(img) };
}

function bellFrame() {
  const W = 206, H = 200, img = new Img(W, H), ax = 103, ay = 52;
  // the frame: sill, two leaning posts with bearings, braces, a headtree and a stay
  block(img, 4, 188, 198, 12, Wd, 3); block(img, 8, 182, 190, 6, Wd, 4);
  for (const [x0, x1] of [[16, 30], [190, 176]]) { const s = new Shape(W, H); s.poly([[x0 - 8, 184], [x0 + 8, 184], [x1 + 8, 16], [x1 - 8, 16]], 1); render(img, s, { 1: bx(Wd, 4) }); }
  for (const x of [20, 170]) for (let y = 30; y < 180; y += 18) block(img, Math.round(x + (y - 30) * (x < 100 ? -0.04 : 0.04)), y, 16, 3, I, 3);
  block(img, 18, 10, 170, 12, Wd, 5); img.hline(18, 187, 10, Wd[5]); for (let x = 22; x < 186; x += 14) { img.px(x, 16, Wd[2]); }
  rod(img, 22, 150, 70, 60, Wd, 3, 5); rod(img, 184, 150, 136, 60, Wd, 3, 5);
  for (const x of [32, 160]) { block(img, x - 8, ay - 10, 22, 20, I, 3); ringF(img, x + 3, ay, 6, I, 4, 3); }
  // the bell on its headstock, mouth down, with the great wheel in front on the same axle
  const sh = new Shape(W, H); sh.turn(ax, [[ay + 4, 8], [ay + 10, 14], [ay + 22, 17], [ay + 36, 22], [ay + 50, 29], [ay + 62, 37], [ay + 70, 41], [ay + 74, 42]], 1); sh.rect(ax - 26, ay - 6, 52, 14, 2);
  render(img, sh, { 1: cy(BZ, 3), 2: bx(Wd, 3) });
  for (const [y, a] of [[ay + 36, 5], [ay + 42, 3], [ay + 60, 6]]) for (let x = ax - 34; x < ax + 34; x++) if (img.a(x, y + 0)) img.px(x, y, BZ[x > ax ? a : 1]);
  for (let x = ax - 41; x < ax + 42; x++) if (img.a(x, ay + 74)) img.px(x, ay + 74, BZ[x > ax ? 6 : 2]);
  for (let y = ay + 46; y < ay + 60; y++) img.px(ax + 1, y, BZ[2]); img.hline(ax - 4, ax + 6, ay + 52, BZ[2]);
  const R = 42; ringF(img, ax, ay, R, Wd, 4, 7); ringF(img, ax, ay, R - 8, I, 3, 1); ringF(img, ax, ay, R + 0.0, I, 4, 1);
  for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6 + 0.2; for (let r = 8; r < R - 6; r++) { const x = ax + Math.round(Math.cos(a) * r), y = ay + Math.round(Math.sin(a) * r); img.px(x, y, Wd[3 + (k & 1)]); img.px(x + 1, y, Wd[2]); } }
  for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) if (i * i + j * j < 38) img.px(ax + i, ay + j, i - j > 2 ? I[5] : i - j > -3 ? I[4] : I[2]); img.px(ax, ay, I[1]);
  // the rope in the wheel's groove down to a sally, and the stay and slider above
  for (let y = ay; y < 186; y++) { const x = ax + R - 2 + Math.round(Math.sin(y * 0.08) * 1); if (y > ay + 2) { img.px(x, y, E.wood[3 + (y & 1)]); img.px(x + 1, y, E.wood[2]); } }
  for (let j = 0; j < 18; j++) for (let i = -2; i <= 3; i++) img.px(ax + R - 2 + i, 124 + j, j % 6 < 3 ? E.carpet[3] : M[6]);
  block(img, ax - 3, 22, 6, 24, Wd, 4); block(img, ax - 18, 20, 36, 4, Wd, 3); img.vline(ax, 46, ay - 8, I[3]);
  stamp(img, ['bb', 'bb'], { b: BZ[5] }, ax - 1, 17);
  return { img: done(img) };
}

function chantryAltar() {
  const W = 176, H = 216, img = new Img(W, H);
  mblock(img, 0, 206, 176, 10, 5, { veins: false }); mblock(img, 8, 198, 160, 8, 6, { veins: false });
  // back wall with three lancets under a two-centred head with quatrefoil tracery
  mblock(img, 14, 24, 148, 174, 5, { seed: 2, course: 12, jw: 30 });
  const xs = [34, 70, 106];
  for (const [k, x] of xs.entries()) { lancet(img, x + 2, 66, 28, 104, { pad: 3, ap: 34, seed: 4 + k, pal: [GLS, k === 1 ? GLR : GLS, GLG], field: true }); saintFig(img, x + 16, 84, 76, { robe: k === 1 ? E.carpet : E.glass, mantle: k === 1 ? E.glass : E.carpet, rb: 3, mb: 3, sf: 0.1, gf: 0.05, emblem: ['key', 'lily', 'palm'][k] }); }
  for (const cx of [60, 88, 116]) {}
  for (const [cx, cy2, r] of [[88, 40, 14], [64, 52, 7], [112, 52, 7]]) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j); if (d > r) continue; const q = Math.abs(i) + Math.abs(j) < r * 1.2 ? 1 : 0; const sec = (Math.atan2(j, i) + Math.PI) / (Math.PI / 2) | 0; img.px(cx + i, cy2 + j, d > r - 1 ? M[i > 0 ? 6 : 3] : Math.abs(Math.hypot(i, j) - r * 0.5) < 0.6 || i === 0 || j === 0 ? I[2] : idx([GLR, GLS, GLG, GLS][sec], 3 + (i - j > 3 ? 1 : 0))); }
  // buttress shafts with pinnacles, and canopy cresting
  for (const x of [2, 160]) { mblock(img, x, 40, 14, 160, 5, { veins: false }); fluted(img, x + 4, 44, 6, 150, 5); pinnacle(img, x + 7, 4, 28, 10, 18, M, 5); }
  mblock(img, 12, 20, 152, 6, 7, { veins: false }); for (let x = 20; x < 158; x += 8) pinnacle(img, x, 4, 12, 4, 8, M, 6);
  for (let j = 0; j < 18; j++) { const hw = 60 - j * 3.2; for (let x = Math.round(88 - hw); x < Math.round(88 + hw); x++) if (j < 14 || Math.abs(x - 88) < 8) img.px(x, 4 + j, M[6 - (j % 5 === 4 ? 2 : 0) + (x > 88 ? 1 : 0) - (j === 17 ? 3 : 0)]); }
  // the altar: stone table with an oxblood frontal, a retable of niches, two tapers, a small cross
  mblock(img, 22, 176, 132, 6, 7, { veins: false }); img.hline(22, 153, 176, M[7]); cloth(img, 26, 182, 124, 16, E.carpet, 3, { per: 9, trim: G }); bellG(img, 88, 186, G, 3);
  mblock(img, 26, 168, 124, 8, 6, { veins: false }); for (let k = 0; k < 7; k++) { const x = 34 + k * 17; block(img, x, 160, 12, 7, E.carpet, 2); img.hline(x + 1, x + 10, 161, G[3]); img.vline(x + 5, 160, 166, G[2]); }
  block(img, 84, 140, 8, 20, BZ, 4); block(img, 78, 146, 20, 5, BZ, 4);
  const fl = []; for (const x of [40, 136]) { block(img, x - 3, 164, 7, 3, BZ, 3); img.vline(x, 154, 164, BZ[4]); fl.push(taper(img, x, 156, 16, 3)); }
  return { img: done(img), flames: fl };
}

export const ITEMS = [
  { k: 'rood_screen', title: 'Oak rood screen with painted saints, a doorway and the rood', at: 'floor', layer: 'back', paint: roodScreen },
  { k: 'bell_frame', title: 'Great bell on its headstock and wheel in an oak frame', at: 'floor', layer: 'back', paint: bellFrame },
  { k: 'chantry_altar', title: 'Chantry altar under a three-light window with a quatrefoil head', at: 'floor', layer: 'back', paint: chantryAltar },
];
