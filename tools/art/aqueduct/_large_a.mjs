// Aqueduct large A: the three-thread arch (the signature), the great sluice with its windlass.
import { Img, Shape, render, idx, hash, E, St, DP, GR, LF, WA, IC, MS, WD, BK, I, RS, DT, RG, GB, MB, WX, BZ, VG, FL, HR, dn, up, ashlar, moss, bead, thread, water, tide, lime, rust, rod, ringF, rivets, postV, beamH, oak, chainV, cord, done, archWall, rack, pool, brace } from './_large_kit.mjs';

function threeThreadArch() { const W = 160, H = 144, img = new Img(W, H), cx = 80, sp = 74, r = 35, t = 10;
  archWall(img, 0, 6, W, H - 6, cx, sp, r, t, 7);
  // coping along the top of the wall
  for (let x = 0; x < W; x++) { img.px(x, 0, St[6]); img.px(x, 1, St[5]); img.px(x, 2, St[4]); img.px(x, 3, St[3]); img.px(x, 4, St[3]); img.px(x, 5, St[1]); if (x % 22 === 11) { for (let y = 1; y < 5; y++) img.px(x, y, St[2]); } }
  // the depth behind the arch: dark back wall in faint courses
  for (let y = 6; y < H; y++) for (let x = 0; x < W; x++) { if (img.get(x, y) !== 0 || img.a(x, y)) continue; }
  for (let y = 6; y < H; y++) for (let x = 0; x < W; x++) { const inside = y >= sp ? Math.abs(x + 0.5 - cx) < r : Math.hypot(x + 0.5 - cx, y + 0.5 - sp) < r; if (!inside) continue;
    const course = Math.floor((y - 6) / 8), jy = (y - 6) % 8, jx = (x + (course % 2) * 9) % 18; let c = DP[y < 60 ? 1 : 2]; if (jy === 7 || jx === 0) c = DP[0]; else if (jy === 0) c = DP[3]; img.px(x, y, c); }
  // reflected ripple light on the soffit: short cool bands following the curve, a few rings deep
  for (let k = 0; k < 4; k++) { const rr = r - 3 - k * 4; for (let a = 0; a < 44; a++) { const an = Math.PI + (a + 0.5) / 44 * Math.PI; if (((a + k * 5) % 9) > 3) continue; const x = Math.round(cx + Math.cos(an) * rr), y = Math.round(sp + Math.sin(an) * rr); if (y < sp - 2) img.px(x, y, IC[k < 1 ? 2 : 1]); } }
  // three spouts under the crown and three threads down to the water
  const WL = 122;
  for (const x of [cx - 16, cx, cx + 16]) { const top = Math.round(sp - Math.sqrt(r * r - (x - cx) * (x - cx))) + 1;
    img.rect(x - 3, top, 7, 4, I[3]); img.hline(x - 3, x + 3, top, I[5]); img.hline(x - 3, x + 3, top + 3, I[1]); img.px(x - 1, top + 4, E.deep[0]); img.px(x, top + 4, E.deep[0]);
    thread(img, x - 1, top + 5, WL - 1, { w: 2, seg: 9, gap: 1 });
    for (let k = 0; k < 3; k++) { const w = 7 - k * 2; for (let i = 0; i < w; i++) img.px(x - Math.floor(w / 2) + i, WL - 1 - k, IC[k === 0 ? 5 : 4]); } }
  // the water in the channel, feet at the waterline; the reflection of each thread broken into short bands
  pool(img, 45, 114, WL, H - WL, [cx - 15, cx + 1, cx + 17], 5);
  for (let x = 45; x < 115; x++) { img.px(x, WL - 1, x % 10 < 6 ? IC[3] : DP[3]); }
  // the keystone, carved with a bell
  img.rect(cx - 7, 24, 15, 20, St[5]); for (let y = 24; y < 44; y++) { img.px(cx - 7, y, St[3]); img.px(cx + 7, y, St[6]); } for (let x = cx - 7; x <= cx + 7; x++) { img.px(x, 24, St[7]); img.px(x, 43, St[3]); }
  const BELL = ['...xx...', '..xXXx..', '.xxxXXx.', '.xxxxXx.', '.xxxxXx.', 'xxxxxxXx', 'xXXXXXXx'];
  BELL.forEach((row, j) => { for (let i = 0; i < 8; i++) { if (row[i] === '.') continue; img.px(cx - 4 + i, 28 + j * 2, St[row[i] === 'X' ? 6 : 3]); img.px(cx - 4 + i, 29 + j * 2, St[row[i] === 'X' ? 6 : 3]); } }); img.px(cx - 1, 43 - 2, St[2]); img.px(cx, 43 - 2, St[2]);
  // wear: moss on the lit upper faces, lime at the springers, weep lines below the coping, a tide-stain on the lower piers
  moss(img, 0, W - 1, 4, 14, 2, 3, 0.55); moss(img, 18, 142, 20, 58, 1, 8, 0.28);
  for (const x of [14, 33, 120, 144]) for (let y = 8; y < 100; y += 1) if (img.a(x, y) && hash(x, y >> 3, 3) > 0.55 && y % 12 < 7) img.px(x, y, dn(img.get(x, y), 1));
  for (let y = sp; y < sp + 18; y++) for (const x of [cx - r - 1, cx + r]) if (img.a(x, y) && y % 3 === 0) img.px(x, y, MB[4]);
  lime(img, cx - r - 6, cx - r + 1, sp - 6, sp + 20, 4); lime(img, cx + r - 1, cx + r + 6, sp - 6, sp + 20, 6);
  tide(img, 0, 44, 110); tide(img, 115, W - 1, 110); for (let x = 0; x < 45; x++) if (img.a(x, 110)) img.px(x, 110, x % 4 < 3 ? GR[2] : img.get(x, 110)); for (let x = 115; x < W; x++) if (img.a(x, 110)) img.px(x, 110, x % 5 < 3 ? GR[2] : img.get(x, 110));
  return done(img); }

function greatSluice() { const W = 156, H = 146, img = new Img(W, H), L = 28, R = 128, gT = 54, gB = 108, sill = 124;
  // back of the channel
  for (let y = 36; y < sill; y++) for (let x = L; x < R; x++) { const course = Math.floor(y / 8), jy = y % 8, jx = (x + (course % 2) * 8) % 16; img.px(x, y, jy === 7 || jx === 0 ? DP[0] : jy === 0 ? DP[3] : DP[y < 80 ? 1 : 2]); }
  for (let y = 36; y < 60; y++) for (const x of [44, 70, 102]) if (y % 5 < 3) img.px(x, y, IC[1]);
  // piers and lintel
  ashlar(img, 0, 36, L, H - 36, { ch: 8, seed: 3 }); ashlar(img, R, 36, W - R, H - 36, { ch: 8, seed: 4 }); ashlar(img, 0, 22, W, 14, { ch: 7, seed: 9, b: 4 });
  for (let x = 0; x < W; x++) { img.px(x, 22, St[6]); img.px(x, 23, St[5]); img.px(x, 35, St[2]); }
  for (let y = 36; y < sill; y++) { img.px(L - 1, y, St[1]); img.px(L - 2, y, St[2]); img.px(R, y, St[1]); img.px(R + 1, y, St[3]); img.px(L, y, DP[0]); img.px(R - 1, y, DP[0]); }
  // the gate: oak boards with iron straps, raised on two chains
  oak(img, L + 2, gT, R - L - 4, gB - gT, 2, { bs: 7, seed: 4 });
  for (const y of [gT + 6, gT + 28, gB - 8]) { for (let x = L + 2; x < R - 2; x++) { img.px(x, y, I[x > 80 ? 5 : 4]); img.px(x, y + 1, I[3]); img.px(x, y + 2, I[1]); } for (let x = L + 6; x < R - 4; x += 11) { img.px(x, y, I[5]); img.px(x + 1, y + 1, I[1]); } }
  for (let y = gT; y < gB; y++) { img.px(L + 2, y, WD[0]); img.px(R - 3, y, WD[1]); } for (let x = L + 2; x < R - 2; x++) { img.px(x, gT, WD[5]); img.px(x, gB - 1, WD[0]); }
  for (const x of [56, 98]) { ringF(img, x, gT - 3, 3.5, I, 3, 1); img.rect(x - 1, gT, 3, 2, I[3]); }
  for (let y = gT + 8; y < gB - 6; y += 1) { if (y % 9 < 3) { img.px(40, y, GR[2]); img.px(41, y, GR[2]); img.px(115, y, GR[2]); } }
  tide(img, L + 2, R - 3, gB - 18);
  // the lift: the windlass drum and the chains, its crank and ratchet
  img.rect(40, 6, 78, 3, WD[1]); // timber cradle under the drum
  for (let y = 6; y < 22; y++) for (let x = 36; x < 120; x++) { const v = (y - 6 + 0.5) / 16, t = v < 0.2 ? 5 : v < 0.45 ? 4 : v < 0.7 ? 3 : v < 0.88 ? 2 : 1; img.px(x, y, WD[t - (x % 14 === 0 ? 1 : 0)]); }
  for (let x = 46; x < 112; x += 14) for (let y = 6; y < 22; y++) { img.px(x, y, I[3]); img.px(x + 1, y, I[2]); }
  for (const x of [30, 120]) { img.rect(x, 4, 8, 20, WD[2]); img.hline(x, x + 7, 4, WD[4]); img.rect(x, 12, 8, 3, I[3]); img.px(x + 5, 12, I[5]); }
  // ratchet wheel at the left end with a pawl, a crank arm at the right end
  for (let a = 0; a < 12; a++) { const an = a * Math.PI / 6, X = Math.round(22 + Math.cos(an) * 8), Y = Math.round(14 + Math.sin(an) * 8); img.px(X, Y, I[4]); img.px(Math.round(22 + Math.cos(an) * 6), Math.round(14 + Math.sin(an) * 6), I[3]); }
  for (let y = 8; y < 21; y++) for (let x = 16; x < 29; x++) { const d = Math.hypot(x - 22, y - 14); if (d < 5.5 && d > 2) img.px(x, y, I[x - y > 6 ? 4 : 3]); if (d <= 2) img.px(x, y, I[5]); } rod(img, 28, 4, 19, 8, I, 3, 2);
  rod(img, 128, 14, 146, 24, I, 3, 3); rod(img, 144, 22, 147, 34, WD, 4, 3); rivets(img, [[130, 14]]);
  for (const x of [56, 98]) { for (let y = 22; y < gT - 6; y++) { if (y < 36) { img.px(x, y, DP[0]); img.px(x + 1, y, DP[0]); } } chainV(img, x, 22, gT - 6, I); for (let k = 0; k < 4; k++) img.px(x - 1, 6 + k * 4, GB[2]); }
  // water running out under the raised gate onto the sill, and the sill coping
  for (let y = gB; y < sill; y++) for (let x = L + 1; x < R - 1; x++) img.px(x, y, DP[1]);
  water(img, L + 1, R - 2, gB + 2, sill - gB - 2, 4);
  for (let x = L + 3; x < R - 4; x += 9) { for (let k = 0; k < 4; k++) img.px(x + k, gB + 3, IC[5]); }
  for (let x = 0; x < W; x++) for (let y = sill; y < H; y++) { const c = ((x - Math.floor(hash(Math.floor(y / 8), 2) * 10)) % 22 + 22) % 22; img.px(x, y, y === sill ? St[6] : y === sill + 1 ? St[5] : (y - sill) % 8 === 7 || c === 0 ? St[2] : St[3 + (hash(Math.floor((x + 3) / 22), Math.floor(y / 8), 5) > 0.6 ? 1 : 0)]); }
  for (let x = L + 6; x < R - 6; x++) if (x % 3 !== 1) img.px(x, sill + 2, IC[3]);
  moss(img, 0, L, 34, 42, 2, 4, 0.7); moss(img, R, W - 1, 34, 42, 2, 9, 0.6); moss(img, 0, W - 1, 21, 26, 1, 7, 0.4);
  tide(img, 0, L - 1, 100, sill - 1); tide(img, R, W - 1, 100, sill - 1); rust(img, 56, 24, 3, 14, 4); rust(img, 98, 24, 3, 12, 5);
  for (let y = 38; y < 100; y++) for (const x of [10, 142]) if (img.a(x, y) && hash(x, y >> 2, 2) > 0.7 && y % 9 < 5) img.px(x, y, dn(img.get(x, y), 1));
  return done(img); }

export const ITEMS = [
  { k: 'three_thread_arch', title: 'Stone arch with three falling threads, a clear gap between, reflections broken above the water', at: 'floor', layer: 'back', paint: threeThreadArch },
  { k: 'great_sluice', title: 'Great sluice: oak gate raised on chains by a windlass between stone piers', at: 'floor', layer: 'back', paint: greatSluice },
];
