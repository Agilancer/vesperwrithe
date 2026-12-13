// Cloister large pieces, part D: the canopied tomb, the calvary cross, the bellcote shrine.
import { Img, Shape, render, idx, hash, E, Z, Wd, I, Ea, DP, done, bx, cy, cH, ba, rod, ringF, hoop, rivets, M, BZ, VG, GR, LV, WT, veins, moss, lf, blade, bloom, chainV, chainS, cord, mblock, fluted, capital, ringArch, falls, pool, block, bellS } from './_large_kit.mjs';

// a pointed arch with a trefoil-cusped intrados: centre cx, spring y, half-span hs, rise
function pointed(img, cx, sy, hs, rise, t, b = 5) {
  for (let y = sy - rise - 2; y <= sy; y++) for (let x = cx - hs - t; x <= cx + hs + t; x++) { const yy = sy - y; const ox = x + 0.5 - cx, side = ox > 0 ? 1 : -1; const cxl = cx - side * (hs - rise * 0.0), r = hs * 2 * 0.95;
    const dOut = Math.hypot(x + 0.5 - (cx - side * hs * 0.0 - side * (hs - r)), yy) , dd = Math.hypot(ox + side * (r - hs - t), yy), dI = Math.hypot(ox + side * (r - hs), yy);
    if (dd <= r + t * 0 && dI >= r - t && yy >= 0) { const l = (ox - -(y - sy)) ; img.px(x, y, idx(M, b + (ox - (y - sy) > 5 ? 2 : ox > 0 ? 1 : -1))); } } }

// a canopied tomb: a chest with quatrefoil panels, a lady's effigy, and over it a Gothic canopy of three cusped ogee arches, pinnacles and crockets
function canopyTomb() {
  const W = 184, H = 196, img = new Img(W, H);
  mblock(img, 6, 186, 172, 10, 5, { veins: false, moss: 0.4 }); mblock(img, 10, 150, 164, 36, 5, { seed: 3, moss: 0.25 }); mblock(img, 6, 144, 172, 7, 6, { veins: false }); img.hline(6, 177, 144, M[7]);
  for (const cx of [32, 62, 92, 122, 152]) { for (const [dx, dy] of [[-4, 0], [4, 0], [0, -4], [0, 4]]) for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 9) img.px(cx + dx + i, 168 + dy + j, M[1]); for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 5) img.px(cx + i, 168 + j, M[i - j > 2 ? 6 : 4]); img.px(cx, 168, M[7]); }
  for (const x of [16, 47, 77, 107, 137, 167]) { img.vline(x, 152, 184, M[2]); img.vline(x + 1, 152, 184, M[6]); }
  // the lady: a long gown, hands folded, head on a cushion, a little dog at her feet
  const sh = new Shape(W, H); sh.rect(28, 134, 22, 6, 1); sh.ell(38, 131, 7.5, 6.5, 2); sh.rect(50, 132, 82, 12, 3); sh.ell(66, 130, 9, 3.4, 4); sh.ell(138, 138, 12, 6, 5); sh.ell(150, 134, 5, 4.5, 5);
  render(img, sh, { 1: bx(E.carpet, 2), 2: ba(M, 6), 3: cH(M, 5), 4: ba(M, 6), 5: cy(M, 4) });
  for (let x = 52; x < 130; x += 4) { img.vline(x, 133, 143, M[x % 8 ? 3 : 2]); } img.hline(50, 131, 133, M[7]);
  for (let y = 120; y < 130; y++) img.px(30 + (y - 120), y, M[7]); img.px(35, 130, M[1]); img.px(36, 130, M[1]); img.hline(34, 38, 128, M[3]);
  for (let x = 28; x < 50; x += 4) img.px(x, 139, E.gold[1]);
  // the canopy: two clustered piers and a central one, carrying three ogee arches with cusps, crockets, and a pinnacle on each pier
  for (const x of [8, 82, 160]) { for (const dx of [0, 6, 12]) fluted(img, x + dx, 40, 6, 104, 5); mblock(img, x - 2, 138, 22, 6, 5, { veins: false }); capital(img, x + 9, 32, 22, 5); }
  for (const [x0, x1] of [[20, 80], [96, 160]]) { const cx = (x0 + x1) / 2, hs = (x1 - x0) / 2;
    for (let x = x0; x < x1; x++) { const u = (x - cx) / hs, ay = 56 - Math.round(Math.sqrt(Math.max(0, 1 - u * u)) * 20 * 0.0 + (1 - Math.abs(u)) * 22); for (let t = 0; t < 7; t++) img.px(x, ay + t, M[Math.max(2, 6 - t + (u > 0 ? 0 : -1))]); img.px(x, ay + 7, M[1]);
      const cusp = Math.abs(((x - x0) % 20) - 10); if (cusp < 10 && ay + 8 < 80) for (let t = 0; t < Math.max(0, 5 - cusp * 0.6); t++) img.px(x, ay + 8 + t, M[Math.max(2, 5 - (t > 3 ? 1 : 0))]); }
    for (let x = x0; x < x1; x += 7) { const u = (x - cx) / hs, ay = 56 - Math.round((1 - Math.abs(u)) * 22); img.px(x, ay - 1, M[7]); img.px(x, ay - 2, M[6]); img.px(x + (u > 0 ? 1 : -1), ay - 3, M[6]); } }
  // the central arch's two bays are filled with a dim vault; top gable and pinnacles
  for (let y = 62; y < 138; y++) for (let x = 20; x < 160; x++) if (x < 80 || x > 96) { if (!img.a(x, y)) img.px(x, y, E.deep[y < 100 ? 2 : 1]); }
  img.hline(20, 159, 138, M[2]);
  for (const cx of [17, 89, 167]) { for (let y = 0; y < 36; y++) { const hw = 1 + y * 0.18 + (y > 30 ? 3 : 0); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) img.px(x, y, M[Math.max(2, 5 + (x > cx ? 2 : x < cx - 1 ? -1 : 1))]); } for (let k = 0; k < 4; k++) { img.px(cx - 3, 10 + k * 7, M[6]); img.px(cx + 3, 10 + k * 7, M[6]); } }
  img.px(89, 0, M[7]); mblock(img, 20, 40, 140, 4, 6, { veins: false }); img.hline(20, 159, 40, M[7]);
  veins(img, 10, 150, 164, 36, 6, 4); moss(img, 8, 170, 168, 26, 6, 0.5);
  return { img: done(img) };
}

// a calvary: three steps, a panelled socle, a tapering octagonal shaft and a cross with trefoil ends, a rose boss at the crossing, roses climbing from the foot
function calvary() {
  const W = 112, H = 212, img = new Img(W, H), cx = 56;
  for (let k = 0; k < 3; k++) { mblock(img, 4 + k * 10, H - 10 * (k + 1), 104 - k * 20, 10, 5 - (k === 2 ? 0 : 0), { seed: k, veins: false, moss: 0.4 }); img.hline(4 + k * 10, 107 - k * 10, H - 10 * (k + 1), M[7]); }
  mblock(img, 34, H - 66, 44, 36, 5, { seed: 4, moss: 0.4 }); mblock(img, 30, H - 36, 52, 6, 6, { veins: false });
  for (const x of [38, 52]) for (const [dx, dy] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) img.px(x + 4 + dx + i, H - 50 + dy + j, M[1]);
  mblock(img, 30, H - 70, 52, 5, 6, { veins: false }); img.hline(30, 81, H - 70, M[7]);
  for (let y = 48; y < H - 70; y++) { const hw = 6 + (y - 48) * 0.05, hwt = Math.round(hw); for (let x = cx - hwt; x < cx + hwt; x++) img.px(x, y, M[Math.max(1, 5 + (x >= cx + hwt - 3 ? 2 : x < cx - hwt + 2 ? -2 : x < cx ? -1 : 1) + (y % 14 < 1 ? -1 : 0))]); if (y % 14 === 0) img.hline(cx - hwt, cx + hwt - 1, y, M[2]); }
  // the cross head: a vertical arm and a crossbar, each ending in a trefoil
  for (let y = 4; y < 62; y++) for (let x = cx - 5; x < cx + 5; x++) img.px(x, y, M[x >= cx + 3 ? 7 : x < cx - 3 ? 3 : 5]);
  for (let y = 22; y < 34; y++) for (let x = 12; x < 100; x++) img.px(x, y, M[y < 24 ? 7 : y > 31 ? 3 : 5]);
  for (const [tx, ty] of [[cx, 4], [14, 28], [98, 28]]) for (const [dx, dy] of [[-4, 0], [4, 0], [0, -4]]) for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 9) { const X = tx + dx + i, Y = ty + dy + j; if (Y >= 0) img.px(X, Y, M[Math.max(2, 5 + (i - j > 2 ? 2 : i - j < -2 ? -2 : 0))]); }
  for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) if (i * i + j * j <= 36) img.px(cx + i, 28 + j, M[Math.max(1, 5 + (i - j > 4 ? 2 : i - j < -4 ? -2 : 0))]);
  for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5 - Math.PI / 2; for (let r = 1; r < 5; r++) img.px(Math.round(cx + Math.cos(a) * r), Math.round(28 + Math.sin(a) * r), M[2]); } img.px(cx, 28, M[7]);
  veins(img, cx - 6, 4, 12, H - 74, 3, 2); veins(img, 12, 22, 88, 12, 8, 2);
  // the roses: a bush at the foot with canes up the socle
  for (let k = 0; k < 40; k++) { const x = 14 + Math.round(hash(k, 3) * 84), y = H - 12 - Math.round(hash(k, 4) * hash(k, 5) * 36 * (1 - Math.abs(x - 56) / 60)); lf(img, x, y, 3 + (k % 3 === 0 ? 1 : 0), GR); }
  for (const [x, y] of [[20, H - 14], [32, H - 24], [74, H - 22], [90, H - 16], [60, H - 34], [44, H - 30]]) bloom(img, x, y, E.carpet, 3 + (x % 2), 2);
  moss(img, 4, H - 30, 104, 30, 8, 0.3);
  return { img: done(img) };
}

// a bellcote shrine: a gabled stone front with a blind pointed arch holding an altar, a candle and a small stone icon, a bellcote over the gable with two bells
function bellcoteShrine() {
  const W = 140, H = 208, img = new Img(W, H);
  mblock(img, 4, 196, 132, 12, 5, { seed: 2, moss: 0.4 }); mblock(img, 12, 188, 116, 8, 5, { seed: 3, moss: 0.3 });
  // the front wall with a gable
  mblock(img, 16, 84, 108, 104, 4, { seed: 5, course: 8, jw: 28, moss: 0.35 });
  for (let y = 58; y < 84; y++) { const hw = 54 - (84 - y) * 0 - Math.max(0, (84 - y)) * 1.6; if (hw <= 0) continue; for (let x = Math.round(70 - hw); x < Math.round(70 + hw); x++) { const e = Math.round(70 + hw) - 1; img.px(x, y, M[Math.max(1, 4 + (x > 70 ? 1 : 0) + (x === e || y === Math.round(84 - (54 - Math.abs(x - 70)) / 1.6) ? 2 : 0))]); } }
  for (let y = 56; y < 84; y++) for (let x = 16; x < 124; x++) { const lim = 84 - (54 - Math.abs(x - 70)) / 1.6 * 1.0; if (y < 58 + (Math.abs(x - 70)) * 0.0 && false) img.px(x, y, 0); }
  // the bellcote: a small pier pierced by two pointed openings, each hung with a bell, a pitched cap with a cross
  mblock(img, 44, 20, 52, 38, 5, { seed: 6, course: 8, jw: 26 }); mblock(img, 40, 56, 60, 5, 6, { veins: false }); 
  for (const bx0 of [52, 76]) { for (let y = 26; y < 56; y++) for (let x = bx0; x < bx0 + 12; x++) { const top = 26 + (Math.abs(x - bx0 - 6) > 4 ? 4 : Math.abs(x - bx0 - 6) > 2 ? 2 : 0); if (y >= top) img.px(x, y, E.deep[1]); }
    for (let j = 0; j < 20; j++) { const hw = j < 4 ? 1.6 + j * 0.5 : 3.6 + (j - 4) * 0.28 + (j > 16 ? (j - 16) * 0.8 : 0); for (let i = Math.round(-hw); i < Math.round(hw); i++) img.px(bx0 + 6 + i, 32 + j, BZ[Math.max(1, 4 + (i > 0 ? 2 : i < -2 ? -1 : 1) - (j > 17 ? 1 : 0))]); } img.hline(bx0 + 1, bx0 + 11, 32, I[3]); img.px(bx0 + 6, 52, BZ[3]); }
  for (let y = 4; y < 20; y++) { const hw = (y - 4) * 1.4 + 2; for (let x = Math.round(70 - hw); x < Math.round(70 + hw); x++) img.px(x, y, M[Math.max(2, 6 - (x < 70 ? 2 : 0) - (y % 6 === 5 ? 1 : 0))]); } 
  for (let y = 0; y < 10; y++) { img.px(70, y, M[6]); img.px(71, y, M[4]); } img.hline(66, 75, 3, M[6]);
  // the shrine niche: a tall pointed recess in the wall, an altar slab, a small icon, a candle in a brass stick
  for (let y = 104; y < 188; y++) for (let x = 44; x < 96; x++) { const hs = 26, dy = y - 126, ok = dy >= 0 || (Math.abs(x - 70) <= hs - (-dy) * 0.0 && Math.hypot(Math.abs(x - 70) + 0 - (hs - 30), dy) * 0 + 0 < 1) ; const top = 108 + Math.round(Math.pow(Math.abs(x - 70) / 26, 2.2) * 20); if (y >= top) img.px(x, y, E.deep[y > 170 ? 2 : 1 + (x > 90 ? 0 : 0)]); }
  for (let x = 44; x < 96; x++) { const top = 108 + Math.round(Math.pow(Math.abs(x - 70) / 26, 2.2) * 20); img.px(x, top - 1, M[x > 70 ? 7 : 6]); img.px(x, top - 2, M[x > 70 ? 6 : 3]); img.px(x, top - 3, M[x > 70 ? 5 : 3]); }
  for (let y = 108; y < 188; y++) { img.px(43, y > 130 ? y : 0, M[3]); img.px(96, y > 130 ? y : 0, M[6]); }
  mblock(img, 46, 168, 48, 20, 5, { seed: 9, veins: false }); mblock(img, 42, 164, 56, 5, 6, { veins: false }); img.hline(42, 97, 164, M[7]);
  for (let x = 50; x < 92; x += 6) img.vline(x, 172, 186, M[3]);
  // the icon: a little carved stone Virgin in a tabernacle on the altar
  for (let y = 136; y < 164; y++) for (let x = 62; x < 79; x++) { const top = 136 + Math.round(Math.pow(Math.abs(x - 70.5) / 8.5, 2) * 6); if (y >= top) img.px(x, y, M[2 + (x > 72 ? 1 : 0)]); }
  for (let y = 142; y < 162; y++) { const hw = 3 + (y - 142) * 0.2; for (let x = Math.round(70.5 - hw); x < Math.round(70.5 + hw); x++) img.px(x, y, M[Math.max(3, 5 + (x > 71 ? 2 : x < 68 ? -1 : 0) + ((x + y) % 6 === 0 ? -1 : 0))]); }
  for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 9) img.px(70 + i, 140 + j, M[i > 0 ? 7 : 5]); img.px(69, 140, M[1]); img.px(72, 140, M[1]);
  // a candle on each side of the altar in a brass stick, wax run on the slab
  const fl = []; for (const x of [50, 88]) { for (let y = 154; y < 162; y++) { img.px(x, y, BZ[y % 7 < 1 ? 6 : 4]); img.px(x + 1, y, BZ[5]); } img.hline(x - 2, x + 3, 162, BZ[5]); img.hline(x - 3, x + 4, 163, BZ[3]); for (let j = 0; j < 9; j++) { img.px(x, 153 - j, E.wax[1]); img.px(x + 1, 153 - j, E.wax[2]); } img.px(x, 143, I[1]); fl.push([x + 1, 143]); }
  // steps at the foot and a base course
  for (let x = 20; x < 120; x++) img.px(x, 187, M[x % 11 === 0 ? 2 : 6]);
  veins(img, 16, 84, 108, 104, 4, 4);
  for (let x = 16; x < 124; x += 2) img.px(x, 83 + Math.round((54 - Math.abs(x - 70)) / 1.6 * 0), M[7]);
  return { img: done(img), flames: fl };
}
export const ITEMS = [
  { k: 'canopy_tomb', title: 'Canopied altar tomb of a lady, with cusped arches and pinnacles', at: 'floor', layer: 'back', paint: canopyTomb },
  { k: 'calvary_cross', title: 'Stone calvary cross on three steps with climbing roses', at: 'floor', layer: 'back', paint: calvary },
  { k: 'bellcote_shrine', title: 'Gabled shrine wall with an altar niche, candles and a two-bell bellcote', at: 'floor', layer: 'back', paint: bellcoteShrine },
];
