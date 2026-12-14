// Aqueduct scenery E (wall 1): spouts, cracks, rings, gauges, taps, a mask, a net, a niche lamp, a cleat rail, a hatch.
import { Img, Shape, render, idx, hash, E, St, DP, GR, LF, WA, IC, MS, WD, BK, I, RS, DT, RG, GB, MB, WX, BZ, VG, FL, HR, HP, Z, OL, done, bx, cy, cH, ba, fl, mk, moss, mossBlob, bead, water, tide, ashlar, postV, beamH, oak, rod, ringF, rivets, blade, rust, cord, thread, lime, dn, up } from './_scenery_kit.mjs';

function dripSpoutBasin() { const img = new Img(26, 48), sh = new Shape(26, 48);
  sh.rect(5, 0, 16, 10, 1); sh.rect(9, 10, 8, 4, 2); sh.rect(2, 33, 22, 4, 3); sh.poly([[3, 37], [23, 37], [20, 47], [6, 47]], 4);
  render(img, sh, { 1: bx(St, 3), 2: cy(I, 3), 3: bx(St, 5), 4: cy(St, 3) });
  for (let x = 10; x < 16; x++) { img.px(x, 13, E.deep[0]); }
  thread(img, 12, 14, 31, { w: 2, seg: 5, gap: 2 });
  for (let x = 3; x < 23; x++) { img.px(x, 34, x < 5 || x > 20 ? St[3] : IC[x > 13 ? 4 : 3]); img.px(x, 35, x < 5 || x > 20 ? St[2] : IC[2]); } for (let x = 8; x < 12; x++) img.px(x, 34, IC[5]);
  for (let y = 10; y < 33; y++) if (y % 10 < 6) { img.px(10, y, GR[2]); }
  bead(img, 7, 44); moss(img, 5, 20, 0, 4, 2, 7); lime(img, 6, 19, 38, 46, 2); rust(img, 10, 10, 6, 5, 9);
  return done(img); }

function weepingCrack() { const img = new Img(20, 58);
  // the wet stain first (a darker tapering patch), then the crack itself with lime on its lit lip
  for (let y = 0; y < 58; y++) { const w = Math.max(2, Math.round(9 - Math.abs(y - 18) / 5 + (y > 30 ? (y - 30) * 0.05 : 0))), cx = 10 + Math.round(Math.sin(y / 9) * 2); for (let x = cx - w; x <= cx + w; x++) img.px(x, y, St[x > cx + w - 2 ? 3 : 2]); }
  let x = 10; for (let y = 0; y < 52; y++) { if (hash(y, 3, 1) > 0.7) x += hash(y, 4, 2) > 0.5 ? 1 : -1; x = Math.max(6, Math.min(14, x)); img.px(x, y, E.deep[0]); if (y % 3) img.px(x + 1, y, E.deep[1]); if (y % 5 < 3) img.px(x - 1, y, MB[4]); if (y % 7 < 2) img.px(x - 2, y, MB[5]); }
  for (let y = 30; y < 52; y += 1) if (y % 4 < 2) img.px(x + 2, y, IC[3]); bead(img, x, 53); img.px(x, 57, IC[3]);
  return done(img, { lift: 0 }); }

function ironRingStaple() { const img = new Img(22, 26), sh = new Shape(22, 26);
  sh.rect(1, 1, 20, 14, 1); render(img, sh, { 1: bx(St, 3) });
  for (let x = 1; x < 21; x++) { img.px(x, 1, St[5]); } for (let y = 2; y < 15; y++) img.px(10, y, St[1]);
  img.rect(8, 4, 5, 3, I[3]); img.hline(8, 12, 4, I[5]); img.rect(9, 7, 3, 2, I[2]);
  ringF(img, 10, 14, 5, I, 3, 2); rust(img, 8, 9, 6, 15, 3);
  for (let y = 15; y < 24; y++) if (y % 6 < 4) img.px(9, y, RS[1]); moss(img, 1, 20, 0, 5, 2, 4); tide(img, 1, 20, 11);
  return done(img); }

function tideScaleBoard() { const img = new Img(20, 56), sh = new Shape(20, 56);
  sh.rect(2, 2, 16, 54, 1); sh.rect(0, 0, 20, 3, 2); render(img, sh, { 1: bx(St, 3), 2: bx(St, 5) });
  for (let y = 6; y < 52; y += 3) { const long = ((y - 6) / 3) % 4 === 0; for (let x = 12; x < (long ? 18 : 16); x++) img.px(x, y, St[1]); if (long) for (let k = 0; k < 3; k++) img.px(5 + k, y, St[1]); }
  for (let y = 6; y < 52; y += 12) for (let x = 5; x < 9; x++) img.px(x, y + 1, St[4]);
  for (let y = 30; y < 56; y++) for (let x = 2; x < 18; x++) if (img.a(x, y)) img.px(x, y, dn(img.get(x, y), y < 32 ? 0 : 1));
  for (let x = 2; x < 18; x++) { img.px(x, 30, GR[x > 10 ? 3 : 2]); if (x % 3) img.px(x, 31, GR[2]); }
  for (let y = 2; y < 30; y++) if (y % 8 < 3) img.px(3, y, GR[2]); moss(img, 2, 17, 2, 6, 1, 2, 0.4); for (const y of [8, 27, 46]) { img.px(4, y, I[4]); img.px(15, y, I[4]); }
  return done(img); }

function wallTap() { const img = new Img(26, 32), sh = new Shape(26, 32);
  sh.rect(1, 3, 8, 10, 1); sh.rect(8, 6, 12, 4, 2); sh.poly([[17, 6], [21, 6], [22, 14], [18, 14]], 2); sh.rect(12, 1, 3, 5, 3); sh.rect(8, 0, 11, 2, 3);
  render(img, sh, { 1: bx(BZ, 3), 2: cy(BZ, 3), 3: cy(BZ, 4) });
  for (const [x, y] of [[2, 4], [6, 4], [2, 10], [6, 10]]) { img.px(x, y, BZ[6]); img.px(x + 1, y + 1, BZ[1]); }
  for (let x = 1; x < 20; x++) for (let y = 0; y < 15; y++) if (img.a(x, y) && hash(x >> 1, y >> 1, 8) > 0.62 && y > 3) img.px(x, y, VG[x % 2 ? 2 : 1]);
  for (let y = 15; y < 32; y++) { if (y < 26) img.px(20, y, IC[y % 6 < 4 ? 4 : 2]); }
  bead(img, 20, 26); for (let y = 14; y < 31; y += 1) { img.px(18, y, St[1]); img.px(19, y, y > 20 ? St[2] : St[1]); } for (let y = 16; y < 28; y++) img.px(21, y, St[2]);
  img.px(17, 15, VG[2]); return done(img); }

function waterGodMask() { const img = new Img(36, 54), sh = new Shape(36, 54);
  sh.ell(18, 17, 14, 15, 1); sh.rect(4, 12, 28, 3, 2); sh.poly([[4, 22], [32, 22], [28, 36], [18, 40], [8, 36]], 3); sh.rect(6, 49, 24, 5, 4);
  render(img, sh, { 1: ba(St, 3), 2: bx(St, 4), 3: cy(St, 3, { tone: (i, y) => (y % 4 === 1 ? 1 : y % 4 === 3 ? -1 : 0) }), 4: bx(St, 4) });
  // brow, eyes, nose, a wide open mouth that pours
  for (let x = 7; x < 29; x++) { img.px(x, 11, St[1]); img.px(x, 12, St[5]); } for (const x0 of [8, 20]) for (let i = 0; i < 7; i++) { img.px(x0 + i, 15, E.deep[0]); img.px(x0 + i, 16, E.deep[1]); if (i > 0 && i < 6) img.px(x0 + i, 14, St[2]); }
  for (let y = 15; y < 25; y++) { img.px(17, y, St[5]); img.px(18, y, St[4]); img.px(16, y, St[2]); } img.rect(14, 24, 8, 2, St[1]);
  for (let y = 27; y < 31; y++) for (let x = 11; x < 25; x++) img.px(x, y, y === 27 ? St[1] : E.deep[0]);
  for (let x = 12; x < 24; x++) img.px(x, 31, St[5]);
  thread(img, 16, 30, 47, { w: 2, seg: 6, gap: 2 }); for (let x = 7; x < 29; x++) { img.px(x, 49, IC[x > 15 ? 4 : 3]); img.px(x, 50, IC[2]); } for (let x = 14; x < 19; x++) img.px(x, 49, IC[5]);
  for (const x of [4, 30]) for (let y = 14; y < 26; y += 2) img.px(x + (y % 4 ? 0 : 1), y, St[4]);
  moss(img, 6, 30, 4, 12, 2, 5); lime(img, 6, 20, 34, 38, 7);
  return done(img); }

function netOnPegs() { const img = new Img(42, 44);
  for (const x of [4, 36]) { img.rect(x - 1, 2, 4, 3, I[3]); img.px(x + 1, 2, I[5]); img.px(x + 2, 3, I[1]); img.px(x, 5, E.deep[1]); }
  cord(img, 5, 3, 37, 3, RG, 2, 5);
  for (let x = 6; x < 37; x += 4) { const sag = Math.round(Math.sin((x - 5) / 32 * Math.PI) * 5), len = 18 + ((x * 7) % 6) - Math.abs(x - 21) / 4; for (let y = 4 + sag; y < 4 + sag + len; y++) img.px(x, y, BK[y % 8 < 4 ? 3 : 2]); }
  for (let y = 7; y < 34; y += 5) for (let x = 6; x < 37; x++) { const sag = Math.round(Math.sin((x - 5) / 32 * Math.PI) * 5), yy = y + sag, len = 18 + ((Math.floor((x - 6) / 4) * 4 + 6) * 7 % 6) - Math.abs(Math.floor((x - 6) / 4) * 4 + 6 - 21) / 4; if (yy < 4 + sag + len && img.a(Math.floor((x - 6) / 4) * 4 + 6, yy)) img.px(x, yy, BK[x % 4 < 2 ? 3 : 2]); }
  for (let x = 6; x < 37; x += 4) { const sag = Math.round(Math.sin((x - 5) / 32 * Math.PI) * 5), len = 18 + ((x * 7) % 6) - Math.abs(x - 21) / 4, yb = Math.round(4 + sag + len); for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) img.px(x - 1 + i, yb + j, WD[j === 0 ? 4 : i > 1 ? 3 : 2]); }
  return done(img); }

function oilDishNiche() { const img = new Img(26, 30), sh = new Shape(26, 30);
  sh.rect(1, 1, 24, 29, 1); render(img, sh, { 1: bx(St, 3) });
  ashlar(img, 1, 1, 24, 29, { ch: 8, seed: 5 });
  for (let y = 8; y < 24; y++) for (let x = 7; x < 19; x++) { const dy = y - 14, inside = y >= 14 || Math.hypot(x + 0.5 - 13, y + 0.5 - 14) < 6; if (inside) img.px(x, y, y > 22 ? St[5] : E.deep[y < 12 ? 0 : 1]); }
  for (let a = 0; a <= 30; a++) { const t = Math.PI + a / 30 * Math.PI, X = Math.round(13 + Math.cos(t) * 7), Y = Math.round(14 + Math.sin(t) * 7); img.px(X, Y, St[a > 15 ? 5 : 2]); }
  for (let y = 0; y < 8; y++) for (let x = 8; x < 18; x++) if (hash(x >> 1, y, 2) > 0.45 && y > 1) img.px(x, y, dn(img.get(x, y), 1));
  for (let x = 7; x < 19; x++) { img.px(x, 23, St[5]); img.px(x, 24, St[2]); }
  for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) { if (j === 0 && (i === 0 || i === 7)) continue; img.px(9 + i, 20 + j, HR[j === 0 ? 4 : i > 5 ? 3 : 2]); }
  img.px(13, 19, E.earth[3]); img.px(13, 18, WX[1]); moss(img, 1, 24, 0, 4, 2, 3, 0.6); tide(img, 1, 24, 26);
  return { img: done(img), flames: [[13, 17]] }; }

function cleatRail() { const img = new Img(36, 28), sh = new Shape(36, 28);
  sh.rect(1, 4, 34, 6, 1); sh.rect(3, 2, 4, 12, 2); sh.rect(29, 2, 4, 12, 2); for (const x of [8, 17, 26]) sh.rect(x, 9, 3, 7, 3);
  render(img, sh, { 1: cH(WD, 2), 2: bx(I, 3), 3: cy(WD, 3) });
  for (const x of [8, 17, 26]) { img.px(x + 1, 6, WD[1]); img.hline(x - 1, x + 3, 15, WD[4]); img.px(x + 3, 16, WD[3]); }
  for (let y = 7; y < 26; y++) { const x = 17; if (y < 24) { for (let i = 0; i < 3; i++) img.px(x - 1 + i, y, GB[(y + i) % 3 === 0 ? 3 : y % 4 < 2 ? 2 : 1]); } }
  for (let x = 14; x < 21; x++) { img.px(x, 22, GB[2]); img.px(x, 25, GB[1]); } for (let i = 0; i < 5; i++) img.px(14 + i, 23 + (i % 2), GB[2]);
  rivets(img, [[4, 4], [30, 4]]); rust(img, 3, 10, 5, 8, 2); rust(img, 29, 10, 5, 6, 8); return done(img); }

function culvertHatch() { const img = new Img(34, 38), sh = new Shape(34, 38);
  sh.rect(1, 6, 32, 32, 1); sh.poly([[1, 6], [4, 1], [30, 1], [33, 6]], 2); render(img, sh, { 1: bx(St, 3), 2: bx(St, 4) });
  ashlar(img, 1, 6, 32, 32, { ch: 8, seed: 9 }); for (let x = 4; x < 30; x++) { img.px(x, 1, St[5]); img.px(x, 2, St[4]); }
  for (let y = 10; y < 38; y++) for (let x = 8; x < 26; x++) { const inside = y >= 18 || Math.hypot(x + 0.5 - 17, y + 0.5 - 18) < 9; if (inside) img.px(x, y, I[x < 10 ? 2 : x > 23 ? 4 : 3]); }
  for (let x = 8; x < 26; x += 4) for (let y = 10; y < 38; y++) if (img.a(x, y) && (y >= 18 || Math.hypot(x - 17, y - 18) < 8)) img.px(x, y, I[1]);
  for (const y of [20, 30]) for (let x = 8; x < 26; x++) { img.px(x, y, I[x > 17 ? 5 : 4]); img.px(x, y + 1, I[1]); } rivets(img, [[10, 21], [22, 21], [10, 31], [22, 31]]);
  ringF(img, 17, 25, 3, I, 3, 1); for (let x = 7; x < 27; x++) { img.px(x, 37, E.deep[0]); }
  rust(img, 12, 21, 4, 8, 4); for (let y = 25; y < 36; y += 2) img.px(24, y, IC[3]);
  moss(img, 4, 30, 1, 5, 2, 6); lime(img, 2, 8, 22, 36, 3); return done(img); }

export const ITEMS = [
  { k: 'drip_spout_basin', title: 'Lead spout dropping a thread into a bracketed stone basin', at: 'wall', paint: dripSpoutBasin },
  { k: 'weeping_crack', title: 'Wall crack weeping a dark stain with a lime lip', at: 'wall', paint: weepingCrack },
  { k: 'iron_ring_staple', title: 'Iron ring on a rusted staple leaded into a stone', at: 'wall', paint: ironRingStaple },
  { k: 'tide_scale_board', title: 'Carved stone tide scale, slimed below the old waterline', at: 'wall', paint: tideScaleBoard },
  { k: 'wall_tap', title: 'Bronze wall tap with a cross handle, greened and dripping', at: 'wall', paint: wallTap },
  { k: 'water_god_mask', title: 'Carved river-god mask pouring water into a lip', at: 'wall', paint: waterGodMask },
  { k: 'net_on_pegs', title: 'Fishing net hung over two iron pegs, corks along the foot', at: 'wall', paint: netOnPegs },
  { k: 'oil_dish_niche', title: 'Soot-topped niche holding a clay oil dish with a wick alight', at: 'wall', paint: oilDishNiche },
  { k: 'cleat_rail', title: 'Oak belaying rail with three pins and a hawser hung on one', at: 'wall', paint: cleatRail },
  { k: 'culvert_hatch', title: 'Arched iron hatch in a stone frame with a ring pull', at: 'wall', paint: culvertHatch },
];
