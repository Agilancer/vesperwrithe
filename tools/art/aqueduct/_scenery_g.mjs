// Aqueduct scenery G (ceiling 10): hung from the vault; the engine keeps 96 px clear under them.
import { Img, Shape, render, idx, hash, cylTone, E, St, DP, GR, LF, WA, IC, MS, WD, BK, I, RS, DT, RG, GB, MB, WX, BZ, VG, FL, HR, HP, Z, OL, done, bx, cy, cH, ba, fl, mk, moss, mossBlob, bead, water, tide, ashlar, postV, beamH, oak, rod, ringF, rivets, blade, rust, cord, thread, lime, dn, up, chainV } from './_scenery_kit.mjs';

// a crust of lime and stone fixed to the vault: the top rows of a hung piece
function cap(img, x0, x1, h = 4, seed = 1) { for (let x = x0; x <= x1; x++) { const hh = h - (x - x0 < 2 || x1 - x < 2 ? 2 : 0) + (hash(x >> 2, seed, 3) > 0.7 ? 1 : 0); for (let y = 0; y < hh; y++) img.px(x, y, y === hh - 1 ? MB[3] : y === 0 ? St[3] : MB[4 + (x > (x0 + x1) / 2 ? 1 : 0)]); } }

function dripstoneCluster() { const img = new Img(38, 48); cap(img, 2, 35, 5, 3);
  for (const [cx, w0, len, b] of [[8, 4.5, 26, 3], [18, 6, 44, 4], [28, 4, 32, 3], [13, 3, 16, 3], [24, 3, 18, 4], [33, 2.5, 14, 3]]) for (let y = 3; y < 3 + len; y++) { const t = (y - 3) / len, half = Math.max(0.5, w0 * (1 - Math.pow(t, 0.85))), a = Math.round(cx - half), c = Math.round(cx + half);
    for (let x = a; x < Math.max(c, a + 1); x++) { const u = (x + 0.5 - a) / Math.max(1, c - a); img.px(x, y, idx(MB, b + (u < 0.25 ? -2 : u < 0.5 ? -1 : u < 0.8 ? 0 : 1) + (y % 7 === 6 ? -1 : 0))); } }
  bead(img, 18, 47); for (let y = 44; y < 47; y++) img.px(18, y, IC[3]); for (let y = 3; y < 12; y++) if (y % 4 < 2) img.px(1, y, GR[2]); return done(img); }

function rootHangCeil() { const img = new Img(34, 54), sh = new Shape(34, 54);
  sh.poly([[3, 0], [31, 0], [29, 4], [22, 7], [15, 5], [8, 7]], 4);
  sh.curve([[8, 4], [5, 16], [10, 30], [6, 44], [9, 52]], 1, 3); sh.curve([[17, 5], [19, 18], [15, 30], [20, 40], [18, 52]], 2, 4); sh.curve([[26, 4], [28, 16], [24, 28], [28, 40]], 3, 3);
  render(img, sh, { 1: cy(BK, 3), 2: cy(BK, 4), 3: cy(BK, 3), 4: bx(St, 2) });
  for (let y = 1; y < 7; y++) for (let x = 5; x < 28; x++) if (sh.get(x, y) === 4 && y > 2) img.px(x, y, E.deep[0]);
  for (const [x, y, dx] of [[7, 22, -3], [12, 30, 3], [8, 38, -2], [20, 32, 3], [25, 22, 3], [17, 26, -3], [19, 44, -3]]) for (let i = 0; i < 7; i++) img.px(x + Math.round(dx * i / 6), y + i, BK[i < 4 ? 3 : 2]);
  for (const [x, y] of [[9, 53], [18, 53], [28, 41]]) { img.px(x, y, BK[2]); img.px(x - 1, y + 1, BK[1]); } return done(img); }

function netHang() { const img = new Img(46, 40);
  for (const x of [4, 22, 40]) { img.rect(x - 2, 0, 5, 3, I[3]); img.hline(x - 2, x + 2, 0, I[5]); ringF(img, x, 5, 2.5, I, 3, 1); }
  cord(img, 4, 6, 22, 7, RG, 2, 4); cord(img, 22, 7, 40, 6, RG, 2, 4);
  for (let x = 6; x < 40; x += 4) { const top = 7 + Math.round(Math.sin(((x - 4) % 18) / 18 * Math.PI) * 3.5), len = 20 + ((x * 5) % 7) - Math.abs(x - 22) / 5; for (let y = top; y < top + len; y++) img.px(x, y, BK[y % 8 < 4 ? 3 : 2]); const yb = Math.round(top + len); for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) img.px(x + i - 0, yb + j, I[j === 0 ? 4 : i ? 3 : 2]); }
  for (let y = 11; y < 32; y += 4) for (let x = 6; x < 40; x++) { const col = Math.round((x - 6) / 4) * 4 + 6, top = 7 + Math.round(Math.sin(((col - 4) % 18) / 18 * Math.PI) * 3.5), len = 20 + ((col * 5) % 7) - Math.abs(col - 22) / 5; if (y > top && y < top + len && !img.a(x, y)) img.px(x, y, BK[x % 4 < 2 ? 3 : 2]); }
  return done(img); }

function hurricaneLamp() { const img = new Img(22, 50);
  img.rect(7, 0, 8, 3, I[3]); img.hline(7, 14, 0, I[5]); ringF(img, 11, 5, 2.5, I, 3, 1); chainV(img, 11, 8, 17, I);
  for (let j = 0; j < 4; j++) for (let x = 6 + j; x < 17 - j; x++) img.px(x, 20 - j, I[j === 0 ? 4 : x > 11 ? 5 : 3]); for (let x = 9; x < 14; x++) img.px(x, 16, I[4]); img.px(11, 15, I[5]);
  for (let x = 5; x < 18; x++) { img.px(x, 21, I[x > 11 ? 5 : 4]); img.px(x, 22, I[2]); }
  for (let y = 23; y < 38; y++) { const t = (y - 23) / 14, hw = 6 + Math.round(Math.sin(t * Math.PI) * 1.4); for (let x = 11 - hw; x < 11 + hw; x++) { const e = x === 11 - hw || x === 11 + hw - 1; img.px(x, y, e ? I[x < 11 ? 2 : 4] : E.deep[y < 27 ? 2 : 1]); } }
  for (let y = 25; y < 37; y++) img.px(11, y, I[3]); for (let y = 25; y < 36; y++) for (let x = 6; x < 17; x++) { if (x === 11) continue; const d = Math.hypot(x - 11, y - 31.5); if (d < 1.8) img.px(x, y, FL[3]); else if (d < 3) img.px(x, y, FL[2]); else if (d < 4.4) img.px(x, y, FL[1]); }
  for (let y = 25; y < 31; y++) img.px(15, y, E.glass[1]);
  for (let x = 5; x < 18; x++) { img.px(x, 38, I[4]); img.px(x, 39, I[2]); img.px(x, 40, I[1]); } for (let x = 8; x < 14; x++) img.px(x, 41, I[2]); return { img: done(img), flames: [[11, 32]] }; }

function guanoRoost() { const img = new Img(40, 32); cap(img, 1, 38, 6, 7);
  // a pale lime-and-guano stain spreading below the crust, hung with sticky droppings and drip-pellets
  for (let y = 6; y < 14; y++) for (let x = 3; x < 37; x++) { const e = Math.abs(x - 20) / 17 + (y - 6) / 9; if (e < 1 && hash(x >> 1, y >> 1, 4) > 0.2) img.px(x, y, e < 0.5 ? MB[4] : e < 0.8 ? WX[1] : MB[3]); }
  for (let x = 6; x < 34; x++) if (x % 4 < 3 && img.a(x, 11)) img.px(x, 11, WX[0]);
  for (const [x, len] of [[6, 7], [11, 14], [16, 9], [21, 18], [26, 11], [31, 8], [34, 5]]) for (let j = 0; j < len; j++) { const hw = j < 3 ? 1 : 0; for (let i = -hw; i <= 0; i++) img.px(x + i, 8 + j, j > len - 3 ? MB[5] : DT[j % 5 < 3 ? 3 : 2]); if (hw && j < 2) img.px(x + 1, 8 + j, WX[1]); }
  for (const [x, y] of [[9, 12], [14, 18], [19, 14], [24, 24], [29, 16], [33, 13], [13, 25], [18, 28], [27, 21]]) { img.px(x, y, DT[3]); img.px(x + 1, y, DT[2]); img.px(x, y + 1, DT[1]); img.px(x + 1, y + 1, DT[1]); }
  for (const [x, y] of [[21, 27], [11, 22], [26, 17]]) { img.px(x, y, WX[1]); img.px(x, y + 1, MB[4]); }
  return done(img); }

function limeCurtain() { const img = new Img(42, 46);
  for (let x = 2; x < 40; x++) { const fold = Math.floor((x - 2) / 7), u = ((x - 2) % 7 + 0.5) / 7, hem = 22 + Math.round(Math.sin(fold * 2.1 + 1) * 7 + Math.sin(x * 0.7) * 1.5) + (fold % 2 ? 6 : 0);
    for (let y = 0; y < hem; y++) { let t = 3 + (u < 0.15 ? -2 : u < 0.35 ? -1 : u < 0.65 ? 0 : u < 0.88 ? 1 : 2); if (y < 4) t = Math.max(t, 4); if (y > hem - 3) t += 1; if (y % 11 === 10) t -= 1; img.px(x, y, idx(MB, t)); } }
  for (let y = 0; y < 3; y++) for (let x = 0; x < 42; x++) if (img.a(x, y)) img.px(x, y, y === 0 ? St[3] : MB[3]);
  bead(img, 13, 41); for (let y = 37; y < 41; y++) img.px(13, y, IC[3]); bead(img, 31, 36); for (let y = 6; y < 20; y++) if (y % 6 < 3) img.px(1, y, GR[2]);
  return done(img); }

function hookAndRope() { const img = new Img(18, 48);
  img.rect(3, 0, 12, 3, I[3]); img.hline(3, 14, 0, I[5]); rivets(img, [[4, 1], [11, 1]]);
  ringF(img, 9, 7, 3, I, 3, 1); for (let y = 10; y < 22; y++) { const x = 9 + Math.round(Math.sin((y - 10) / 12 * Math.PI) * 3); img.px(x, y, I[4]); img.px(x - 1, y, I[2]); } for (let y = 19; y < 23; y++) img.px(6 + (y - 19), y + 0, I[3]);
  for (let y = 22; y < 44; y++) { const x = 8 + Math.round(Math.sin(y * 0.18) * 1); for (let i = 0; i < 3; i++) img.px(x + i, y, GB[((y >> 1) + i) % 2 ? 3 : 1]); }
  for (let i = 0; i < 4; i++) { img.px(7, 44 + i, GB[2]); img.px(9, 44 + i + (i % 2), GB[1]); img.px(11, 44 + (i > 1 ? 1 : 0) + i % 2, GB[2]); }
  for (let x = 7; x < 13; x++) img.px(x, 28, GB[0]); for (let x = 7; x < 13; x++) img.px(x, 29, GB[3]); rust(img, 5, 5, 4, 6, 4); return done(img); }

function danglingWeed() { const img = new Img(32, 50); for (let x = 2; x < 30; x++) { img.px(x, 0, LF[3]); img.px(x, 1, x % 3 ? GR[2] : LF[3]); }
  for (const [x, len, ph] of [[4, 26, 0], [8, 38, 1], [12, 30, 2], [16, 46, 3], [20, 34, 4], [24, 40, 5], [28, 24, 6]]) for (let y = 2; y < len; y++) { const xo = Math.round(Math.sin(y * 0.28 + ph) * 1.6), t = y > len - 6 ? 1 : y % 11 < 7 ? 3 : 2; img.px(x + xo, y, GR[t]); img.px(x + xo + 1, y, y % 5 === 0 ? LF[3] : GR[t === 3 ? 4 : t]); if (y % 9 === 4) img.px(x + xo - 1, y, GR[2]); }
  for (const [x, y] of [[8, 38], [16, 46], [24, 40]]) { img.px(x + 1, y + 1, IC[3]); } return done(img); }

function pulleyBlock() { const img = new Img(28, 56), sh = new Shape(28, 56);
  img.rect(8, 0, 12, 3, I[3]); img.hline(8, 19, 0, I[5]); ringF(img, 14, 6, 3, I, 3, 1); chainV(img, 14, 9, 18, I);
  sh.rect(8, 18, 12, 18, 1); sh.rect(12, 36, 4, 4, 2); render(img, sh, { 1: bx(WD, 3), 2: bx(I, 3) });
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { if ((i - 2) ** 2 + (j - 2) ** 2 <= 5) img.px(12 + i, 23 + j, I[(i + j) % 2 ? 4 : 3]); } img.px(14, 25, I[1]);
  for (let y = 18; y < 36; y++) { img.px(8, y, WD[1]); img.px(19, y, WD[4]); } for (let x = 9; x < 19; x++) img.px(x, 18, WD[4]);
  for (const x of [8, 18]) for (let y = 19; y < 34; y++) { }
  for (let y = 20; y < 40; y++) { img.px(6, y, GB[y % 3 ? 3 : 1]); img.px(7, y, GB[y % 3 ? 2 : 1]); } for (let y = 20; y < 52; y++) { img.px(21, y, GB[y % 3 ? 3 : 1]); img.px(22, y, GB[y % 3 ? 2 : 1]); }
  for (let y = 40; y < 46; y++) img.px(14, y, I[y % 2 ? 4 : 3]); for (let i = 0; i < 4; i++) { img.px(12 + i, 46, I[3 + (i > 2 ? 1 : 0)]); } img.px(12, 47, I[3]); img.px(12, 48, I[2]); img.px(13, 49, I[4]);
  for (let x = 4; x < 9; x++) img.px(x, 19, GB[2]); for (let x = 20; x < 24; x++) img.px(x, 19, GB[2]);
  for (let y = 46; y < 50; y++) img.px(6, y, GB[y % 2 ? 2 : 1]); rust(img, 9, 36, 5, 5, 6); return done(img); }

function leakThreads() { const img = new Img(34, 54); cap(img, 2, 31, 4, 9);
  for (let x = 6; x < 28; x++) img.px(x, 4, E.deep[x % 3 ? 0 : 1]); for (let x = 5; x < 29; x++) if (x % 5 < 3) img.px(x, 5, St[2]);
  for (const [x, top, len] of [[8, 5, 28], [16, 5, 42], [24, 5, 20]]) { for (let y = top; y < top + len; y++) if ((y - top) % 11 < 9) img.px(x, y, MB[(y - top) % 11 < 4 ? 5 : 4]); img.px(x, top + len, MB[6]); img.px(x, top + len + 1, MB[5]); img.px(x - 1, top + len + 1, MB[3]); }
  return done(img); }

export const ITEMS = [
  { k: 'dripstone_cluster', title: 'Cluster of lime stalactites, the longest bearing a drop', at: 'ceil', paint: dripstoneCluster },
  { k: 'root_hang_ceil', title: 'Roots forced through the vault and hanging in three ropes', at: 'ceil', paint: rootHangCeil },
  { k: 'net_hang', title: 'Fishing net strung from three vault hooks, leaded along the hem', at: 'ceil', paint: netHang },
  { k: 'hurricane_lamp', title: 'Hurricane lamp on a chain from a ring plate, wick alight', at: 'ceil', paint: hurricaneLamp },
  { k: 'guano_roost', title: 'Old bat roost: a pale guano and lime stain on the vault, hung with droppings', at: 'ceil', paint: guanoRoost },
  { k: 'lime_curtain', title: 'Fluted curtain of flowstone hanging from the vault', at: 'ceil', paint: limeCurtain },
  { k: 'hook_and_rope', title: 'Iron S hook on a ring plate with a frayed rope hanging', at: 'ceil', paint: hookAndRope },
  { k: 'dangling_weed', title: 'River weed hung in strands from a vault crack', at: 'ceil', paint: danglingWeed },
  { k: 'pulley_block', title: 'Oak pulley block on a chain, rope running through its sheave', at: 'ceil', paint: pulleyBlock },
  { k: 'vault_leak', title: 'Vault leak: three threads breaking into drops under a lime lip', at: 'ceil', paint: leakThreads },
];
