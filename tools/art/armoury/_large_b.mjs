// Large scenery, batch B: floor pieces of the forge, the vault and the yard.
import { Img, Shape, render, stamp, cord, chainS, bellG, flame, sphere, idx, hash, block, E, Z, HP, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, FL, Pl, BR, DP, HL, Rp, Bn, done, mk, shp, bx, cy, cH, ba, fl, mail, postV, beamH, oak, ashlar, strap, rivets, rod, blade, swordV, cloth, wheel, barrel, suit, anvil, chain } from './_large_kit.mjs';
const WA = E.water, MI = E.mist, MA = E.marble;
// a horse in profile facing left, origin top-left, ~76 x 70; parts: body, legs, rear legs
export function horseShape(sh, ox, oy, s, pb, pl) { const P = (pts) => pts.map(([x, y]) => [ox + x * s, oy + y * s]);
  sh.poly(P([[28, 12], [20, 5], [13, 0], [9, 3], [2, 18], [4, 23], [10, 21], [13, 20], [15, 32], [18, 38], [32, 40], [54, 40], [62, 36], [72, 22], [72, 14], [66, 9]]), pb);
  sh.poly(P([[18, 34], [26, 34], [25, 52], [24, 70], [19, 70], [20, 52]]), pl); sh.poly(P([[28, 34], [34, 34], [33, 52], [32, 70], [28, 70], [28, 52]]), pl);
  sh.poly(P([[56, 30], [70, 26], [71, 46], [67, 54], [65, 70], [60, 70], [62, 54], [57, 44]]), pl); sh.poly(P([[48, 36], [56, 36], [55, 54], [53, 70], [49, 70], [50, 54]]), pl); }

function quenchTrough() { const w = 150, h = 108, img = new Img(w, h);
  // stone piers, an oak trough with iron hoops, the black water
  for (const x of [10, 104]) { block(img, x, 66, 32, 42, St, 3); ashlar(img, x + 1, 67, 30, 40, { seed: x, ch: 8, bw: 14 }); block(img, x - 2, 62, 36, 6, St, 5); }
  oak(img, 4, 44, 142, 22, 3, { vert: true, bs: 7, seed: 3 }); block(img, 2, 40, 146, 5, Wd, 5); block(img, 2, 66, 146, 4, Wd, 2);
  for (const x of [22, 52, 98, 126]) { block(img, x, 44, 4, 24, I, 3); rivets(img, [[x, 48], [x, 60]]); }
  for (let x = 6; x < 144; x++) { const b = Math.floor(x / 5) % 3; img.px(x, 43, idx(WA, 2 + (b === 0 ? 1 : 0))); }
  // water surface: bands and a few lit ripples
  for (let y = 40; y < 44; y++) for (let x = 8; x < 142; x++) img.px(x, y, idx(WA, 1 + (y - 40 > 2 ? 1 : 0) + ((x * 3 + y * 5) % 23 === 0 ? 1 : 0)));
  for (let x = 14; x < 136; x += 17) { img.hline(x, x + 6, 41, WA[3]); }
  // a crane: iron post and swinging arm with a hook and chain, a blade half-quenched
  postV(img, 126, 4, 6, 40, I, 3); block(img, 122, 0, 28, 4, I, 3); rod(img, 126, 4, 90, 6, I, 3, 3); chain(img, 94, 8, 34); block(img, 90, 34, 8, 4, I, 4);
  blade(img, 94, 34, 94, 46, 3, S); for (let y = 34; y < 41; y++) { img.px(93, y, FL[2 + (y > 37 ? 1 : 0)]); img.px(94, y, FL[3]); img.px(95, y, FL[4]); }
  // the steam: rising puffs in mist tones
  const puff = (cx, cy, r) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r) img.px(cx + x, cy + y, MI[(x * 2 + y * 3 + 99) % 5 < 1 ? 2 : x + y < -r * 0.5 ? 2 : 1]); };
  puff(92, 28, 5); puff(98, 21, 4); puff(88, 16, 6); puff(96, 8, 4); puff(84, 6, 3); puff(80, 24, 3);
  for (const [x, y] of [[96, 30], [90, 12], [86, 22]]) img.px(x, y, MI[0]);
  // a bucket, a rack of tongs on the near pier
  block(img, 16, 78, 14, 10, Wd, 3); block(img, 14, 78, 18, 2, I, 3); block(img, 14, 86, 18, 2, I, 3); for (let i = 0; i < 4; i++) rod(img, 112 + i * 5, 70, 114 + i * 5, 90, I, 3, 2); block(img, 108, 68, 24, 3, Wd, 4);
  return done(img); }

function toolOf(img, x, y, k) { // little tools on the board, 12 tall
  const wd = (x0, y0, x1, y1) => rod(img, x0, y0, x1, y1, Wd, 3, 2);
  if (k === 0) { wd(x + 2, y + 4, x + 2, y + 14); block(img, x - 2, y, 9, 5, I, 3); }                      // hammer
  else if (k === 1) { rod(img, x, y, x + 5, y + 14, I, 3, 2); rod(img, x + 5, y, x, y + 14, I, 3, 2); block(img, x + 1, y + 5, 3, 3, I, 4); }  // tongs
  else if (k === 2) { for (let j = 0; j < 12; j++) { img.px(x + 1, y + j, I[3]); img.px(x + 2, y + j, I[4]); if (j % 2) img.px(x, y + j, I[2]); } block(img, x, y + 11, 4, 5, Lt, 3); } // file
  else if (k === 3) { wd(x + 2, y + 4, x + 2, y + 16); block(img, x - 3, y, 11, 3, S, 3); block(img, x - 3, y + 3, 4, 3, S, 2); }  // axe-ish adze
  else if (k === 4) { rod(img, x, y, x, y + 10, I, 3, 2); rod(img, x + 4, y, x + 4, y + 10, I, 3, 2); block(img, x - 1, y + 9, 7, 3, Lt, 3); } // pliers
  else { for (let j = 0; j < 8; j++) { img.px(x + 1, y + j, Wd[4]); img.px(x + 2, y + j, Wd[3]); } block(img, x - 2, y + 7, 8, 4, I, 3); img.hline(x - 2, x + 5, y + 7, I[5]); } // punch
}
function workbenchWall() { const w = 176, h = 126, img = new Img(w, h);
  oak(img, 0, 0, w, 84, 2, { vert: false, bs: 9, seed: 6 }); block(img, 0, 0, w, 4, Wd, 4); block(img, 0, 82, w, 4, Wd, 3);
  for (const x of [0, w - 5]) block(img, x, 0, 5, 86, Wd, 3);
  // tool boards: three panels with tools hung on pegs, a shelf with jars
  for (let k = 0; k < 4; k++) { const x0 = 8 + k * 42; block(img, x0, 8, 38, 40, Wd, 2); img.hline(x0 + 1, x0 + 36, 8, Wd[4]); for (let t = 0; t < 4; t++) toolOf(img, x0 + 5 + t * 9, 14 + ((t + k) % 2) * 2, (k * 2 + t) % 6); }
  block(img, 4, 52, 168, 4, Wd, 4); for (let i = 0; i < 8; i++) { const x = 10 + i * 20, hh = 8 + (i * 5) % 7; block(img, x, 52 - hh, 9, hh, i % 3 === 0 ? E.glass : i % 3 === 1 ? Ea : E.bronze, 3); block(img, x + 1, 52 - hh - 2, 7, 2, Wd, 4); }
  for (let i = 0; i < 3; i++) { const x = 18 + i * 56; sphere(img, x + 8, 66, 8, S, 1); img.hline(x + 2, x + 12, 66, S[1]); img.px(x + 8, 61, S[4]); } // helm skull-caps on pegs
  // the bench
  block(img, 0, 88, w, 8, Wd, 5); block(img, 0, 96, w, 4, Wd, 2); for (const x of [6, w - 14]) postV(img, x, 100, 8, 24, Wd, 3);
  block(img, 4, 100, w - 8, 14, Wd, 2); for (let x = 20; x < w - 20; x += 36) { block(img, x, 102, 30, 10, Wd, 3); img.hline(x + 11, x + 18, 106, I[4]); }
  // on the bench: a vise, a stake, a half-beaten pauldron, a leather mallet
  block(img, 20, 70, 14, 18, I, 3); block(img, 16, 72, 6, 8, I, 4); rod(img, 18, 84, 4, 96, I, 3, 2);
  block(img, 52, 78, 6, 10, I, 3); block(img, 48, 76, 14, 3, I, 5);
  const pd = new Shape(w, h); pd.ell(100, 82, 18, 8, 1); render(img, pd, { 1: cy(S, 1) }); for (let x = 86; x < 114; x += 4) img.px(x, 79 + ((x >> 2) % 2), S[4]);
  block(img, 130, 78, 9, 8, Lt, 3); rod(img, 134, 86, 134, 92, Wd, 3, 2); block(img, 150, 84, 14, 4, S, 3); img.hline(150, 163, 84, S[5]);
  return done(img); }

function shotMortar() { const w = 132, h = 104, img = new Img(w, h);
  // a frame of oak holding a pyramid of stone shot
  block(img, 4, 96, 76, 8, Wd, 3); for (const x of [4, 72]) postV(img, x, 24, 8, 74, Wd, 3);
  let row = 0; for (let n = 5; n >= 1; n--, row++) for (let i = 0; i < n; i++) { const cx = 41 + (i - (n - 1) / 2) * 13, cyy = 89 - row * 12; sphere(img, cx, cyy, 6.4, St, 4); img.px(Math.round(cx + 1), Math.round(cyy - 3), St[7]); }
  for (let y = 80; y < 98; y++) img.px(11, y, Wd[1]); block(img, 6, 92, 70, 5, Wd, 4); block(img, 10, 24, 66, 4, Wd, 4);
  // a bronze mortar on its oak bed
  const m = new Shape(w, h); m.turn(106, [[44, 12], [47, 15], [60, 17], [74, 21], [84, 20]], 1); m.ell(106, 44, 14, 5, 3); m.ell(106, 44, 9, 3, 4); render(img, m, { 1: cy(BR, 3), 3: bx(BR, 5), 4: fl(DP, 0) });
  for (const y of [58, 70]) for (let x = 90; x < 122; x++) if (img.a(x, y)) img.px(x, y, BR[1]); for (let x = 94; x < 118; x++) { img.px(x, 47, BR[2]); }
  block(img, 82, 62, 5, 5, BR, 5); block(img, 125, 62, 5, 5, BR, 5);
  block(img, 84, 82, 44, 12, Wd, 3); block(img, 80, 94, 52, 10, Wd, 2); block(img, 86, 80, 6, 18, Wd, 4); block(img, 120, 80, 6, 18, Wd, 4);
  for (let x = 90; x < 124; x += 3) img.px(x, 87, Wd[1]); strap(img, 96, 82, 20, 3, 3, 6);
  // a single ball beside, a ramrod
  sphere(img, 98, 96, 6.4, St, 4); rod(img, 126, 100, 130, 40, Wd, 3, 2); block(img, 126, 36, 6, 6, I, 3);
  return done(img); }

function armsChest() { const w = 138, h = 100, img = new Img(w, h);
  // lid propped open behind, lined in red cloth
  const lid = new Shape(w, h); lid.poly([[16, 12], [122, 12], [118, 46], [20, 46]], 1); render(img, lid, { 1: bx(CP, 2, { hi: 1 }) });
  for (let y = 14; y < 44; y++) for (let x = 20; x < 118; x++) if (img.a(x, y) && ((x + y * 2) % 11 < 1)) img.px(x, y, CP[1]);
  block(img, 12, 6, 114, 7, Wd, 4); block(img, 14, 12, 4, 34, Wd, 3); block(img, 120, 12, 4, 34, Wd, 3); strap(img, 40, 6, 3, 8, 3); strap(img, 96, 6, 3, 8, 3);
  oak(img, 10, 14, 4, 4, 3);
  // the chest body
  block(img, 4, 46, 130, 8, Wd, 5); oak(img, 6, 54, 126, 40, 3, { vert: true, bs: 8, seed: 2 }); block(img, 2, 90, 134, 8, Wd, 2);
  for (const x of [8, 34, 76, 100, 122]) { block(img, x, 46, 5, 52, I, 3); rivets(img, [[x + 1, 60], [x + 1, 80]]); }
  block(img, 58, 52, 20, 14, I, 4); block(img, 64, 56, 8, 8, BR, 5); img.px(68, 60, DP[0]);
  // spilled mail: a heap over the lip pouring down the front, rings in rows
  const ml = new Shape(w, h); ml.poly([[14, 40], [40, 32], [70, 30], [100, 34], [126, 42], [130, 52], [120, 70], [108, 86], [96, 94], [84, 84], [80, 62], [70, 58], [60, 72], [48, 90], [36, 96], [24, 88], [26, 66], [14, 56]], 1); render(img, ml, { 1: cy(S, 1.4, { tone: mail }) });
  for (let x = 26; x < 112; x += 4) { const y = 36 + Math.round(Math.sin(x / 9) * 2); img.px(x, y, S[4]); img.px(x + 1, y + 1, S[4]); }
  // a helm, a gauntlet, a buckler at the foot
  const hm = new Shape(w, h); hm.ell(112, 84, 12, 10, 1); hm.rect(100, 84, 24, 6, 1); render(img, hm, { 1: cy(Hm, 3) }); for (let x = 104; x < 122; x++) img.px(x, 86, DP[0]); img.px(112, 79, Hm[5]); block(img, 109, 78, 6, 2, Hm, 4);
  const sb = new Shape(w, h); sb.ell(18, 90, 11, 7, 1); render(img, sb, { 1: ba(Wd, 3) }); sphere(img, 18, 90, 3, S, 3); img.hline(8, 28, 90, I[2]);
  rod(img, 92, 98, 130, 94, S, 2, 3); block(img, 84, 94, 6, 5, G, 3);
  return done(img); }

function bardingStand() { const w = 170, h = 140, img = new Img(w, h), s = 1.5, ox = 14, oy = 26, T = (x, y) => [Math.round(ox + x * s), Math.round(oy + y * s)], PT = (pts) => pts.map(([x, y]) => T(x, y));
  block(img, 4, 130, 162, 10, Wd, 3); block(img, 0, 128, 170, 3, Wd, 5); for (const x of [14, 150]) block(img, x, 118, 8, 12, Wd, 2);
  const sh = new Shape(w, h); horseShape(sh, ox, oy, s, 1, 2); render(img, sh, { 1: cy(S, 1), 2: cH(Wd, 3) });
  // the crinet: lames down the neck; the chamfron over the face with a spike and gold boss
  const cr = new Shape(w, h); cr.poly(PT([[28, 12], [20, 5], [13, 0], [15, 14], [18, 28], [30, 30]]), 1); render(img, cr, { 1: bx(S, 2, { hi: 1 }) });
  for (let k = 0; k < 6; k++) { const [x0, y0] = T(14 + k * 3.2, 4 + k * 3.6), [x1, y1] = T(26 + k * 0.6, 8 + k * 4.2); img.line(x0, y0, x1, y1, S[0]); img.line(x0, y0 - 1, x1, y1 - 1, S[4]); }
  const fa = new Shape(w, h); fa.poly(PT([[9, 3], [13, 0], [14, 6], [11, 18], [4, 23], [2, 18]]), 1); render(img, fa, { 1: bx(S, 3, { hi: 2 }) }); const [ex, ey] = T(8, 9); img.px(ex, ey, DP[0]); img.px(ex + 1, ey, DP[0]); sphere(img, ex + 1, ey - 5, 2.2, G, 4);
  for (let j = 0; j < 9; j++) img.px(ex - 1 - Math.round(j * 0.5), ey - 6 - j, S[3 + (j > 6 ? 1 : 0)]); img.px(ex - 6, ey - 15, S[5]);
  // the peytral at the chest, studs in gold
  const pe = new Shape(w, h); pe.poly(PT([[14, 24], [24, 26], [28, 38], [24, 46], [16, 42], [12, 32]]), 1); render(img, pe, { 1: bx(S, 3, { hi: 2 }) }); for (const [x, y] of [[17, 30], [22, 34], [17, 38]]) { const [X, Y] = T(x, y); img.px(X, Y, G[4]); img.px(X + 1, Y + 1, G[2]); }
  // the caparison over the barrel and croup: oxblood with a gold hem, scalloped
  const cp = new Shape(w, h); cp.poly(PT([[34, 16], [60, 14], [70, 20], [70, 40], [60, 46], [34, 44]]), 1); render(img, cp, { 1: cy(CP, 3) });
  const hemY = (x) => T(0, 44 + ((Math.floor((x - ox) / 6)) % 2) * 2)[1];
  for (let x = T(34, 0)[0]; x < T(70, 0)[0]; x += 1) { const y = hemY(x); if (img.a(x, y - 1)) { img.px(x, y - 1, G[3]); img.px(x, y - 2, G[2]); } }
  const [bx0, by0] = T(48, 28); bellG(img, bx0, by0 - 8, G, 3);
  for (let x = T(36, 0)[0]; x < T(68, 0)[0]; x++) img.px(x, T(0, 17)[1] + 2, CP[1]);
  // the saddle and the crupper plates
  const [sx0, sy0] = T(36, 10); block(img, sx0, sy0 - 4, 34, 6, Lt, 3); block(img, sx0 + 2, sy0 - 8, 12, 5, Lt, 4); img.px(sx0 + 8, sy0 - 3, G[4]);
  const cu = new Shape(w, h); cu.poly(PT([[62, 10], [72, 12], [74, 24], [68, 28], [62, 18]]), 1); render(img, cu, { 1: bx(S, 3, { hi: 2 }) });
  for (let i = 0; i < 4; i++) { const [x, y] = T(64 + i * 2, 12 + i * 3); img.hline(x, x + 6, y, S[1]); }
  // the tail of black hair
  for (let y = T(0, 12)[1]; y < T(0, 44)[1]; y++) { const x = T(73, 0)[0] + Math.round(Math.sin(y / 6) * 1.6); img.px(x, y, Z.hair[2]); img.px(x + 1, y, Z.hair[1]); img.px(x + 2, y, Z.hair[0]); }
  return done(img); }

function knightStatue() { const w = 150, h = 198, img = new Img(w, h), R = MA;
  // the plinth: stepped stone, a carved bell on the face
  block(img, 4, 176, 142, 22, St, 3); ashlar(img, 5, 177, 140, 21, { seed: 8, ch: 7, bw: 22 }); block(img, 12, 156, 126, 22, St, 4); ashlar(img, 13, 160, 124, 17, { seed: 9, ch: 8, bw: 24, b: 4 }); block(img, 8, 152, 134, 6, St, 5);
  bellG(img, 75, 162, St, 6);
  // horse, in marble, walking
  const sh = new Shape(w, h); horseShape(sh, 36, 86, 1.0, 1, 2); render(img, sh, { 1: cy(R, 3), 2: cH(R, 3) });
  for (let y = 100; y < 126; y++) for (let x = 40; x < 100; x++) if (img.a(x, y) && ((x * 7 + y * 3) % 31 === 0)) img.px(x, y, R[2]);
  // saddle cloth, a tail, a mane in ridges
  const cl = new Shape(w, h); cl.poly([[66, 96], [96, 94], [102, 118], [94, 130], [90, 124], [86, 130], [80, 122], [74, 130], [68, 118]], 1); render(img, cl, { 1: cy(R, 2) });
  for (let k = 0; k < 7; k++) { const x = 52 + k * 2, y = 92 + k * 2 - 4; img.hline(x, x + 3, y, R[2]); img.hline(x, x + 3, y + 1, R[1]); }
  rod(img, 108, 104, 112, 140, R, 3, 3); for (let y = 104; y < 138; y += 4) img.px(110, y, R[2]);
  img.px(41, 106, DP[1]); img.px(42, 106, DP[1]);
  // the knight: armoured, plumed, cloaked, lance raised
  const kn = new Shape(w, h); kn.ell(76, 60, 6, 7, 1); kn.rect(70, 66, 12, 3, 2); kn.poly([[68, 69], [84, 69], [86, 90], [66, 92]], 1); kn.rect(60, 70, 9, 8, 2); kn.rect(60, 78, 6, 8, 1); kn.poly([[66, 88], [90, 86], [98, 102], [92, 112], [84, 100], [76, 100], [74, 112], [66, 112]], 2);
  render(img, kn, { 1: cy(R, 3), 2: bx(R, 3, { hi: 1 }) }); for (let i = -3; i <= 3; i++) img.px(76 + i, 61, R[1]); for (let j = 54; j > 46; j--) img.px(77 + (j > 51 ? 0 : 1), j, R[5]); for (let j = 0; j < 3; j++) { img.px(76 + j, 44 + j, R[4]); img.px(79 + j, 46 + j * 1, R[3]); }
  for (let j = 70; j < 90; j++) { img.px(76, j, R[5]); img.px(77, j, R[4]); } for (let i = 0; i < 8; i++) { img.px(69 + i, 77 + (i % 3), R[2]); }
  // the cloak, hanging behind him
  const ck = new Shape(w, h); ck.poly([[84, 70], [96, 76], [110, 100], [112, 126], [102, 120], [96, 128], [90, 114], [86, 92]], 1); render(img, ck, { 1: cy(R, 2) });
  for (const x of [96, 100, 104]) img.vline(x, 84 + (x - 96), 112 + (x - 96), R[1]);
  // the lance: a long staff rising and a pennon with the bell
  rod(img, 62, 80, 44, 8, R, 3, 3); rod(img, 44, 8, 40, 0, R, 4, 2); const pn = new Shape(w, h); pn.poly([[42, 14], [14, 18], [22, 26], [14, 34], [46, 28]], 1); render(img, pn, { 1: cy(R, 3) }); for (let y = 16; y < 32; y += 4) img.hline(16, 40, y, R[2]); img.px(44, 12, R[6]);
  return done(img); }

function pellRow() { const w = 196, h = 100, img = new Img(w, h);
  // a footing and a rail behind
  block(img, 0, 92, w, 8, Ea, 3); for (let x = 2; x < w - 4; x += 12) block(img, x, 94, 8, 3, Ea, 2); 
  block(img, 4, 36, 188, 4, Wd, 3); for (const x of [6, 66, 126, 188]) postV(img, x, 36, 4, 56, Wd, 2);
  // five pells
  const post = (x, top, w0) => { postV(img, x, top, w0, 92 - top, Wd, 3, { grain: (i, j) => ((j + i * 4) % 13 === 0 ? -1 : 0) }); for (let k = 0; k < 5; k++) { const y = top + 6 + k * 7 + (x % 5); if (y < 90) { img.hline(x + 1, x + w0 - 2, y, Wd[1]); img.hline(x + 1, x + 3, y + 1, Wd[5]); } } block(img, x - 1, 82, w0 + 2, 10, Wd, 2); block(img, x - 2, 90, w0 + 4, 3, I, 3); };
  post(14, 24, 10); // plain, hacked
  post(52, 10, 10); block(img, 36, 36, 42, 6, Wd, 4); // with a cross-bar for a padded arm
  for (let i = 0; i < 4; i++) { const x = 38 + i * 10; block(img, x, 34, 8, 10, Lt, 2 + (i % 2)); img.hline(x, x + 7, 38, Lt[1]); } // straw-stuffed leather
  post(96, 28, 10); sphere(img, 101, 20, 9, Rg, 3); img.hline(94, 108, 20, Rg[1]); img.px(98, 17, DP[0]); img.px(104, 17, DP[0]); for (let k = 0; k < 5; k++) { img.px(94 + k * 3, 29, Rg[2]); }
  post(140, 18, 10); const sd = new Shape(w, h); sd.poly([[124, 38], [158, 38], [156, 62], [141, 76], [126, 62]], 1); render(img, sd, { 1: bx(Wd, 3, { hi: 1 }) }); for (let y = 40; y < 70; y++) img.px(141, y, Wd[1]); block(img, 124, 38, 35, 3, I, 3); sphere(img, 141, 50, 4, I, 4);
  for (let i = 0; i < 3; i++) { img.px(130 + i * 2, 44 + i, I[1]); img.px(147 + i, 58 + i, I[1]); } 
  post(176, 22, 10); for (let k = 0; k < 14; k++) { const y = 36 + k * 2; img.hline(170, 186 + (k % 3), y, Rg[1 + (k % 2) * 2]); } // a bundle of reeds lashed on
  // wooden practice swords leaning at the rail
  rod(img, 24, 90, 30, 52, Wd, 4, 3); rod(img, 84, 90, 78, 56, Wd, 4, 3); block(img, 26, 70, 8, 2, Wd, 5);
  return done(img); }

function doorSconces() { const w = 132, h = 156, img = new Img(w, h), flames = [];
  // a stone frame and arch, a deep dark passage, an iron-bound lintel
  ashlar(img, 0, 0, w, h, { seed: 14, ch: 10, bw: 20 }); block(img, 0, h - 6, w, 6, St, 4);
  const hole = (x, y) => { const u = x - 66, v = y - 56; return Math.abs(u) < 26 && y > 56 || u * u + v * v < 26 * 26 && y <= 56 && y > 30; };
  for (let y = 28; y < h - 6; y++) for (let x = 38; x < 94; x++) if (hole(x, y)) img.px(x, y, DP[y > 120 ? 2 : y > 88 ? 1 : 0]);
  // the archivolt: voussoirs round the opening
  for (let a = Math.PI; a <= Math.PI * 2 + 0.01; a += 0.18) { const cx = 66, cyy = 56; for (let r = 26; r < 34; r += 1) { const x = Math.round(cx + Math.cos(a) * r), y = Math.round(cyy + Math.sin(a) * r); img.px(x, y, idx(St, 4 + (Math.cos(a) > 0.3 ? 1 : 0) + (r > 31 ? 1 : 0) - ((Math.round(a * 6) % 2 && r === 29) ? 1 : 0))); } }
  for (let y = 56; y < h - 6; y++) { img.px(37, y, St[1]); img.px(38, y, St[2]); img.px(94, y, St[5]); img.px(95, y, St[4]); }
  for (let y = 124; y < 150; y += 8) for (let x = 38; x < 94; x++) img.px(x, y + ((x >> 3) & 1), DP[2]); // stairs going down
  block(img, 30, 56, 8, 94, St, 5); block(img, 94, 56, 8, 94, St, 5); for (const y of [64, 86, 108, 130]) { img.hline(30, 37, y, St[2]); img.hline(94, 101, y, St[3]); }
  block(img, 22, 22, 88, 8, I, 3); for (const x of [30, 52, 74, 96]) { block(img, x, 22, 4, 8, I, 4); rivets(img, [[x, 25]]); } bellG(img, 66, 6, G, 3);
  // a sconce each side: an iron arm, a bowl of flame
  for (const sx of [12, 104]) { block(img, sx + 3, 56, 4, 40, I, 3); rod(img, sx + 5, 84, sx + 5, 98, I, 3, 3); const bw = new Shape(w, h); bw.turn(sx + 5, [[44, 8], [48, 8], [52, 5], [58, 3]], 1); render(img, bw, { 1: cy(I, 3) }); block(img, sx - 1, 48, 12, 3, I, 5); for (let k = 0; k < 5; k++) { block(img, sx + k * 2 - 1, 38, 2, 10, W, 2); }
    flame(img, sx + 5, 40, 12, FL); flames.push([sx + 5, 34]); for (let y = 18; y < 46; y++) for (let x = sx - 6; x < sx + 16; x++) {} rivets(img, [[sx + 4, 62], [sx + 4, 80]]); }
  return { img: done(img), flames }; }

export const B = [
  { k: 'quench_trough', title: 'Quench trough with steam', at: 'floor', paint: quenchTrough },
  { k: 'workbench_wall', title: 'Armourer\'s bench and tool boards', at: 'floor', paint: workbenchWall },
  { k: 'shot_and_mortar', title: 'Pyramid of shot and a mortar', at: 'floor', paint: shotMortar },
  { k: 'arms_chest_vault', title: 'Open arms-chest spilling mail', at: 'floor', paint: armsChest },
  { k: 'barding_stand', title: 'Barding stand with horse armour', at: 'floor', paint: bardingStand },
  { k: 'knight_statue', title: 'Mounted knight in marble', at: 'floor', paint: knightStatue },
  { k: 'pell_row', title: 'Drill-yard pell row', at: 'floor', paint: pellRow },
  { k: 'door_sconces', title: 'Stone doorway with a sconce each side', at: 'floor', paint: doorSconces },
];
