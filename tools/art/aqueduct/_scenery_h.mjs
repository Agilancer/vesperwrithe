// Aqueduct scenery H (front layer 10): low things drawn over Straker, at most 40 px tall, dark and quiet so they never hide him.
import { Img, Shape, render, idx, hash, cylTone, E, St, DP, GR, LF, WA, IC, MS, WD, BK, I, RS, DT, RG, GB, MB, WX, BZ, VG, HP, Z, OL, done, bx, cy, cH, ba, fl, mk, moss, bead, water, tide, rod, ringF, blade, rust, cord, thread, dn, up } from './_scenery_kit.mjs';

function puddleFlat() { const img = new Img(56, 10);
  for (let x = 0; x < 56; x++) { const e = Math.min(x, 55 - x); if (e < 1) continue; const d = e < 3 ? 1 : 0;
    img.px(x, 4 + d, IC[3]); img.px(x, 5 + d, IC[2]); if (e > 2) img.px(x, 6, IC[1]); if (e > 4) img.px(x, 7, WA[2]); if (e > 3 && e < 52) img.px(x, 8, WA[1]); }
  for (let x = 0; x < 56; x++) { const e = Math.min(x, 55 - x); if (e < 6) { img.px(x, 6 + (e < 3 ? 1 : 0), DT[3]); img.px(x, 7 + (e < 3 ? 1 : 0), DT[2]); } }
  for (const [x, w, y] of [[8, 5, 4], [20, 7, 5], [34, 4, 4], [42, 5, 5], [14, 4, 6]]) for (let i = 0; i < w; i++) img.px(x + i, y, IC[5]);
  for (let x = 12; x < 44; x++) if (x % 9 < 3) img.px(x, 7, IC[1]);
  return done(img, { lift: 60 }); }

function reedBladesFront() { const img = new Img(40, 44);
  const bl = [[3, 22, -3], [6, 32, -4], [9, 26, -1], [12, 36, -2], [15, 30, 3], [18, 37, 1], [21, 28, 4], [24, 36, 4], [27, 24, 5], [30, 32, 6], [33, 20, 5], [36, 14, 4]];
  bl.forEach(([x, h, l], i) => { for (let j = 0; j < h; j++) { const t = j / h, xo = Math.round(l * t * t), y = 43 - j; img.px(x + xo, y, LF[t > 0.8 ? 3 : 3]); if (t < 0.7) img.px(x + xo + 1, y, GR[2]); if (t < 0.25) img.px(x + xo - 1, y, LF[2]); } });
  for (let x = 1; x < 39; x++) { img.px(x, 43, DT[1]); if (x % 3) img.px(x, 42, DT[2]); } return done(img); }

function shingleFront() { const img = new Img(44, 14), sh = new Shape(44, 14);
  [[6, 10, 5, 3], [14, 11, 5, 2.5], [22, 9, 6, 4], [30, 11, 4, 2.5], [37, 10, 5, 3], [10, 12, 4, 2], [27, 12, 5, 2]].forEach(([x, y, rx, ry], i) => sh.ell(x, y, rx, ry, 1 + (i % 2)));
  render(img, sh, { 1: ba(St, 3), 2: ba(St, 4) }); moss(img, 18, 27, 4, 9, 1, 2, 0.6); for (let x = 2; x < 42; x++) if (img.a(x, 13)) img.px(x, 13, St[1]); return done(img); }

function ropeFlakeFront() { const img = new Img(38, 14);
  for (const [off, ph, amp] of [[4, 0, 2.2], [9, 1.5, 2]]) for (let x = 2; x < 36; x++) { const y = off + Math.round(Math.sin(x * 0.42 + ph) * amp); for (let j = 0; j < 2; j++) img.px(x, y + j, GB[j === 0 ? (x % 4 < 2 ? 3 : 2) : 1]); }
  for (let x = 2; x < 36; x++) { img.px(x, 12, DT[1]); } for (let i = 0; i < 4; i++) { img.px(34 + i, 11 + (i > 1 ? 1 : 0), GB[1 + i % 2]); } return done(img); }

function weedWrackFront() { const img = new Img(46, 18);
  for (let y = 0; y < 18; y++) for (let x = 0; x < 46; x++) { const u = (x + 0.5 - 23) / 22.5, v = (y + 0.5 - 17) / 12; if (v > 0 || u * u + v * v > 1) continue; img.px(x, y, (x + y * 2) % 7 < 3 ? GR[2] : (y < 8 ? GR[3] : LF[3])); }
  for (const [x, y, len] of [[6, 11, 12], [18, 5, 14], [28, 7, 10], [34, 10, 10]]) for (let i = 0; i < len; i++) { img.px(x + i, y + Math.round(Math.sin(i * 0.5) * 1.5), GR[i % 6 < 4 ? 4 : 3]); img.px(x + i, y + 1 + Math.round(Math.sin(i * 0.5) * 1.5), LF[3]); }
  for (let x = 2; x < 44; x++) if (img.a(x, 17)) img.px(x, 17, DT[1]); return done(img); }

function netScrapFront() { const img = new Img(40, 14);
  for (let y = 3; y < 12; y++) for (let x = 2; x < 38; x++) { const e = Math.abs(x - 20) / 18 + Math.abs(y - 8) / 6; if (e > 1.1) continue; if ((x + y) % 4 === 0 || (x - y + 40) % 4 === 0) img.px(x, y, BK[(x >> 2) % 2 ? 3 : 4]); }
  for (let x = 4; x < 36; x++) if (img.a(x, 6)) img.px(x, 6, BK[2]);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) img.px(8 + i, 5 + j, WD[j === 0 ? 4 : i > 2 ? 3 : 2]); cord(img, 12, 7, 18, 9, GB, 2, 1);
  for (let x = 2; x < 38; x++) img.px(x, 12, DT[1]); return done(img); }

function bucketTipped() { const a = bucketRaw(), o = new Img(44, 30); o.blit(a, 0, 4); return o; }
function bucketRaw() { const img = new Img(44, 26), sh = new Shape(44, 26);
  sh.poly([[4, 6], [26, 3], [26, 19], [4, 16]], 1);
  render(img, sh, { 1: cH(WD, 3, { tone: (i, y, li) => 0 }) });
  for (let y = 5; y < 19; y++) for (const x of [9, 21]) if (img.a(x, y)) { img.px(x, y, I[3]); img.px(x + 1, y, I[1]); }
  for (let y = 2; y < 20; y++) { const hw = 8; const dx = Math.round(Math.sqrt(Math.max(0, 1 - ((y - 11) / 9) ** 2)) * 2.5); for (let x = 26; x < 26 + dx; x++) if (y > 3 && y < 19) img.px(x, y, x === 26 ? WD[5] : E.deep[x === 27 ? 0 : 1]); }
  for (let y = 3; y < 20; y += 1) { img.px(26, y, y < 11 ? WD[5] : WD[3]); }
  for (let i = 0; i <= 8; i++) { const a = Math.sin(i / 8 * Math.PI); img.px(30 + i, 20 + Math.round(a * 2) - 1, I[i > 4 ? 4 : 3]); }
  for (let x = 29; x < 44; x++) { const d = x - 29; img.px(x, 21, IC[3]); if (d > 1) img.px(x, 22, IC[2]); if (d > 3 && d < 12) img.px(x, 23, IC[1]); if (d > 5 && d < 10) img.px(x, 24, WA[2]); }
  for (const x of [32, 36, 40]) img.px(x, 21, IC[5]); for (let x = 2; x < 28; x++) img.px(x, 22, DT[1]);
  return done(img, { lift: 60 }); }

function plankScrap() { const img = new Img(44, 14);
  for (let j = 0; j < 4; j++) for (let x = 3 + (j === 3 ? 2 : 0); x < 40 - (j === 0 ? 3 : 0); x++) img.px(x, 5 + j, WD[j === 0 ? 4 : j === 3 ? 1 : (x % 11 < 3 ? 1 : 2)]);
  for (let j = 0; j < 4; j++) { img.px(40 + (j % 2), 6 + j, WD[2]); } for (let i = 0; i < 4; i++) img.px(38 + i, 4 - (i > 1 ? 1 : 0) + 0, WD[3]);
  for (let y = 2; y < 6; y++) img.px(14, y, I[y === 2 ? 5 : 4]); img.px(15, 2, I[3]); for (let x = 22; x < 26; x++) img.px(x, 4, WD[1]);
  for (let x = 6; x < 36; x += 1) if (x % 8 < 3) img.px(x, 9, IC[2]); for (let x = 2; x < 42; x++) img.px(x, 11, DT[1]); moss(img, 6, 18, 4, 6, 1, 4, 0.7); return done(img); }

function mossCobble() { const img = new Img(40, 24), sh = new Shape(40, 24);
  sh.ell(13, 14, 11, 9, 1); sh.ell(30, 18, 6, 5, 2); sh.ell(24, 20, 4, 3, 3); sh.rect(2, 20, 36, 4, 4);
  render(img, sh, { 1: ba(St, 3), 2: ba(St, 2), 3: ba(St, 4), 4: bx(DT, 2) });
  for (let y = 0; y < 24; y++) for (let x = 0; x < 40; x++) if (sh.get(x, y) === 4 && !(img.a(x, y - 1) && sh.get(x, y - 1) !== 4)) { }
  moss(img, 3, 24, 4, 14, 3, 3); moss(img, 26, 36, 12, 18, 2, 6, 0.8); for (let x = 2; x < 38; x++) if (img.a(x, 23)) img.px(x, 23, DT[1]); return done(img); }

function stickBundle() { const img = new Img(44, 16);
  for (const [y0, y1, R, b, x0, x1] of [[5, 6, BK, 3, 3, 40], [8, 7, WD, 2, 2, 41], [10, 11, BK, 4, 4, 39], [7, 9, BK, 2, 3, 40], [11, 13, WD, 3, 3, 38]]) rod(img, x0, y0 + 0, x1, y1, R, b, 2);
  for (const x of [12, 30]) for (let y = 4; y < 15; y++) img.px(x + (y % 2 ? 0 : 1), y, GB[y % 3 ? 2 : 3]); for (const x of [12, 30]) { img.px(x + 2, 8, GB[1]); img.px(x + 2, 9, GB[2]); img.px(x + 3, 10, GB[1]); }
  for (let x = 4; x < 40; x++) img.px(x, 15, DT[1]); return done(img); }

export const ITEMS = [
  { k: 'puddle_flat', title: 'Shallow puddle on the flags, banded and glinting, silt at its edges', at: 'floor', layer: 'front', paint: puddleFlat },
  { k: 'reed_blades_front', title: 'Dark foreground reed blades rising from mud', at: 'floor', layer: 'front', paint: reedBladesFront },
  { k: 'shingle_front', title: 'Row of flat river pebbles', at: 'floor', layer: 'front', paint: shingleFront },
  { k: 'rope_flake_front', title: 'Rope flaked in loose S-turns on the floor', at: 'floor', layer: 'front', paint: ropeFlakeFront },
  { k: 'weed_wrack_front', title: 'Mound of washed-up weed with long ribbons', at: 'floor', layer: 'front', paint: weedWrackFront },
  { k: 'net_scrap_front', title: 'Scrap of torn net with a cork, flat on the floor', at: 'floor', layer: 'front', paint: netScrapFront },
  { k: 'bucket_tipped', title: 'Tipped bucket with water running out of its mouth', at: 'floor', layer: 'front', paint: bucketTipped },
  { k: 'plank_scrap', title: 'Broken plank with a bent nail, wet along its top', at: 'floor', layer: 'front', paint: plankScrap },
  { k: 'moss_cobble', title: 'Mossy cobbles half sunk in silt', at: 'floor', layer: 'front', paint: mossCobble },
  { k: 'stick_bundle_front', title: 'Faggot of sticks tied with two lashings', at: 'floor', layer: 'front', paint: stickBundle },
];
