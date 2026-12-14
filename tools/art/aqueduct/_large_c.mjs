// Aqueduct large C: the breached cistern with its ladder, the derelict barge, the weir cascade, the crane over a shaft, the lamp-lit quay, the eel-trap weir.
import { Img, Shape, render, idx, hash, cylTone, E, cy, cH, ba, bx, St, DP, GR, LF, WA, IC, MS, WD, BK, I, RS, DT, RG, GB, MB, WX, BZ, VG, FL, HR, dn, up, ashlar, moss, mossBlob, bead, thread, water, tide, lime, rust, rod, ringF, rivets, postV, beamH, oak, chainV, cord, done, rack, pool, brace, blade } from './_large_kit.mjs';

function cisternLadder() { const W = 132, H = 104, img = new Img(W, H);
  ashlar(img, 4, 30, 124, H - 30, { ch: 8, seed: 11, b: 3 });
  // coping around the rim
  for (let x = 0; x < W; x++) for (let y = 20; y < 31; y++) img.px(x, y, y === 20 ? St[7] : y === 21 ? St[6] : y === 30 ? St[1] : x % 24 === 12 ? St[3] : St[y < 24 ? 5 : 4]);
  // the breach: a jagged hole in the front wall, the water inside in bands, the back wall dark
  const top = (x) => 42 + Math.round(Math.sin(x * 0.45) * 4 + Math.sin(x * 0.17) * 6), L = (y) => 34 + Math.round(Math.sin(y * 0.5) * 3), R = (y) => 94 + Math.round(Math.sin(y * 0.4 + 2) * 3);
  for (let y = 31; y < 94; y++) for (let x = 30; x < 100; x++) { if (x > L(y) && x < R(y) && y > top(x)) { const c = Math.floor(y / 8), jy = y % 8, jx = (x + (c % 2) * 8) % 16; img.px(x, y, jy === 7 || jx === 0 ? DP[0] : jy === 0 ? DP[2] : DP[1]); } }
  for (let y = 31; y < 94; y++) for (let x = 30; x < 100; x++) { if (!(x > L(y) && x < R(y) && y > top(x))) continue; const edge = !(x - 1 > L(y)) || !(x + 1 < R(y)) || y - 1 <= top(x); if (edge) img.px(x, y, St[x < 64 ? 2 : 5]); }
  // the ladder: iron rails from above the rim down into the water, rungs every 8 px; it hooks over the coping
  for (const x of [56, 70]) for (let y = 6; y < 94; y++) { const sub = y > 66; img.px(x, y, sub ? I[1] : I[2]); img.px(x + 1, y, sub ? I[2] : I[5]); img.px(x + 2, y, sub ? I[1] : I[3]); }
  for (let y = 14; y < 90; y += 8) for (let x = 58; x < 70; x++) { const sub = y > 66; img.px(x, y, sub ? I[2] : I[4]); img.px(x, y + 1, sub ? I[1] : I[2]); }
  for (let k = 0; k < 4; k++) for (const x of [56, 70]) { img.px(x + 2 + (x === 70 ? 1 : 0), 6 - k + 0, I[4]); } for (const x of [57, 71]) { img.rect(x - 2, 6, 3, 2, I[3]); }
  for (let y = 22; y < 31; y++) for (const x of [55, 73]) { img.px(x, y, I[3]); } rivets(img, [[54, 24], [72, 24]]);
  // water, level inside the breach, a glint row and bands; a bright lip where it meets the broken edge
  for (let y = 64; y < 94; y++) for (let x = 30; x < 100; x++) if (x > L(y) + 1 && x < R(y) - 1 && y > top(x)) { const j = y - 64; img.px(x, y, j === 0 ? IC[4] : j < 3 ? IC[3] : j < 8 ? IC[2] : j < 16 ? IC[1] : WA[2]); }
  for (let x = 40; x < 94; x += 9) for (let k = 0; k < 4; k++) if (img.a(x + k, 66) && img.get(x + k, 66) === IC[3]) img.px(x + k, 66, IC[5]);
  for (const x of [58, 72]) for (let j = 2; j < 20; j += 4) { for (let i = 0; i < 3; i++) img.px(x + i, 66 + j, IC[j < 8 ? 4 : 2]); }
  // rubble from the breach at the foot, the broken edges chipped
  const rub = new Shape(W, H); [[36, 96, 8, 6], [50, 99, 7, 4], [86, 97, 8, 5], [98, 100, 6, 4], [62, 100, 5, 3]].forEach(([x, y, rx, ry], i) => rub.ell(x, y, rx, ry, 1 + i % 2)); render(img, rub, { 1: ba(St, 3), 2: ba(St, 4) });
  // an overflow spout on the right face, its thread to a drain
  img.rect(108, 46, 14, 6, I[3]); img.hline(108, 121, 46, I[5]); img.hline(108, 121, 51, I[1]); img.rect(120, 52, 3, 3, I[2]); thread(img, 120, 55, 99, { w: 2, seg: 8, gap: 1 }); for (let x = 112; x < 128; x++) { img.px(x, 100, IC[x % 5 < 3 ? 3 : 5]); img.px(x, 101, IC[2]); }
  // wear: moss on the coping and the broken top edge, lime and weep lines, a tide mark low down
  moss(img, 0, W - 1, 19, 26, 2, 3, 0.6); moss(img, 32, 98, 34, 52, 1, 5, 0.35); for (const x of [14, 22, 108, 126]) for (let y = 31; y < 100; y++) if (img.a(x, y) && hash(x, y >> 3, 9) > 0.55 && y % 11 < 6) img.px(x, y, dn(img.get(x, y), 1));
  lime(img, 100, 108, 34, 70, 4); tide(img, 4, 29, 84); tide(img, 100, 127, 84); for (let x = 4; x < 30; x++) if (img.a(x, 84) && x % 4 < 3) img.px(x, 84, GR[2]);
  return done(img); }

function derelictBarge() { const W = 188, H = 78, img = new Img(W, H);
  const hull = new Shape(W, H); hull.poly([[6, 22], [34, 34], [148, 38], [182, 22], [176, 58], [150, 72], [30, 72], [10, 54]], 1);
  render(img, hull, { 1: bx(WD, 2, { hi: 1 }) });
  // lapstrake planking: strakes every 6 px, each lit on its upper lip, nail heads in rows
  for (let y = 20; y < 72; y++) for (let x = 4; x < 184; x++) { if (!hull.get(x, y)) continue; const k = (y - 20) % 6; let t = k === 0 ? 4 : k === 5 ? 1 : k === 4 ? 2 : 3; t += hash(Math.floor(x / 17) + Math.floor((y - 20) / 6) * 7, 3, 4) > 0.8 ? -1 : 0; if (x > 150) t -= 0; img.px(x, y, WD[Math.max(0, t - 1)]); }
  for (let y = 26; y < 66; y += 6) for (let x = 12; x < 176; x += 10) if (hull.get(x, y)) img.px(x, y + 2, I[2]);
  // the rotted-out middle: planking gone from the upper hull, ribs and a dark inside showing
  for (let y = 36; y < 56; y++) for (let x = 70 + Math.round(Math.sin(y * 0.6) * 3); x < 112 - Math.round(Math.sin(y * 0.4) * 3); x++) img.px(x, y, y < 40 ? DP[0] : DP[1]);
  for (let x = 74; x < 110; x += 9) { for (let y = 34; y < 58; y++) { img.px(x, y, WD[y < 40 ? 4 : 3]); img.px(x + 1, y, WD[2]); img.px(x + 2, y, WD[1]); } }
  for (let x = 72; x < 112; x++) { img.px(x, 38, WD[1]); } for (let x = 66; x < 76; x++) img.px(x, 36 + (x - 66) % 3, WD[3]);
  // the gunwale, a stern post and tiller stub, the mast stump with a broken head and a hanging stay
  for (let x = 6; x < 60; x++) { const y = 22 + Math.round((x - 6) * 12 / 28); if (x < 34) { img.px(x, y, WD[5]); img.px(x, y - 1, WD[4]); } }
  for (let x = 34; x < 148; x++) { img.px(x, 34, WD[5]); img.px(x, 33, WD[4]); } for (let x = 148; x < 182; x++) { const y = 38 - Math.round((x - 148) * 16 / 34); img.px(x, y, WD[5]); img.px(x, y - 1, WD[4]); }
  postV(img, 118, 8, 9, 31, WD, 3); for (const [x, y] of [[118, 8], [120, 6], [123, 9], [126, 7]]) { img.px(x, y, WD[5]); img.px(x + 1, y + 1, WD[3]); } for (let x = 118; x < 127; x++) { img.px(x, 9, WD[4]); } for (const y of [20, 30]) for (let x = 118; x < 127; x++) { img.px(x, y, I[x > 123 ? 4 : 3]); img.px(x, y + 1, I[1]); }
  rod(img, 6, 24, 0, 8, WD, 3, 3); cord(img, 121, 12, 172, 30, GB, 2, 9); for (let i = 0; i < 4; i++) img.px(172 + i % 2, 30 + i, GB[1]);
  // the water: banded, drowning the lower hull; weed streaming from the hull line; reeds at the bow
  water(img, 0, W - 1, 60, 18, 7); for (let x = 0; x < W; x++) if (x % 14 < 4) img.px(x, 59, IC[4]);
  for (const x of [20, 56, 100, 140, 168]) { for (let k = 0; k < 5; k++) img.px(x + k, 61, IC[5]); } for (let x = 8; x < 180; x += 17) { for (let j = 0; j < 7; j++) img.px(x + Math.round(Math.sin(j) * 1.3), 62 + j, GR[2 + (j % 2)]); }
  for (const [x, h, l] of [[178, 24, 4], [181, 18, 5], [184, 28, 3], [175, 16, 3], [186, 12, 3]]) blade(img, x, 62, h, l, 3);
  moss(img, 34, 148, 32, 38, 1, 3, 0.4); moss(img, 8, 34, 22, 36, 1, 5, 0.4); for (let x = 20; x < 150; x++) if (img.a(x, 59) && x % 9 < 3) img.px(x, 59, GR[2]);
  return done(img); }

function weirCascade() { const W = 184, H = 96, img = new Img(W, H);
  // stepped masonry in section: three steps down to the tail pool
  ashlar(img, 0, 22, 54, H - 22, { ch: 8, seed: 21, b: 3 }); ashlar(img, 54, 46, 48, H - 46, { ch: 8, seed: 22, b: 3 }); ashlar(img, 102, 70, 44, H - 70, { ch: 8, seed: 23, b: 3 });
  for (const [x0, x1, y] of [[0, 54, 22], [54, 102, 46], [102, 146, 70]]) for (let x = x0; x < x1; x++) { img.px(x, y, St[7]); img.px(x, y + 1, St[6]); img.px(x, y + 2, St[4]); }
  // the upstream pool held behind the crest
  water(img, 0, 53, 8, 14, 3); for (let x = 0; x < 54; x++) img.px(x, 22, x % 9 < 6 ? IC[3] : St[6]);
  // a thin sheet of water over each tread and a thread over each lip, landing in spray
  for (const [x0, x1, y] of [[54, 102, 46], [102, 146, 70]]) { for (let x = x0; x < x1; x++) { img.px(x, y - 1, IC[x % 8 < 5 ? 3 : 4]); img.px(x, y, IC[2]); } for (let k = 0; k < 4; k++) img.px(x0 + 6 + k * 11, y - 1, IC[5]); }
  for (const [lipX, y0, y1] of [[54, 22, 46], [102, 46, 70], [146, 70, 80]]) { for (const dx of [-5, 0, 5].map((d) => d + (lipX === 146 ? -2 : 3))) { thread(img, lipX + dx - 1, y0 + 1, y1 - 2, { w: 2, seg: 8, gap: 1 }); } for (let k = 0; k < 3; k++) for (let i = 0; i < 12 - k * 3; i++) img.px(lipX - 2 + i + k, y1 - 1 - k * 0 - (k ? 0 : 0) + 0, IC[k === 0 ? 5 : 4]); }
  // the tail pool, with a kerb and the reflection of the last threads broken into bands
  water(img, 146, 183, 80, 16, 9); ashlar(img, 172, 74, 12, 22, { ch: 8, seed: 5 }); for (let x = 172; x < 184; x++) { img.px(x, 74, St[6]); img.px(x, 75, St[5]); }
  for (const cx of [142, 147, 152]) for (let j = 3; j < 14; j += 3) for (let i = 0; i < 2 + (j % 3); i++) img.px(cx - 1 + i + (j % 2), 80 + j, IC[j < 7 ? 5 : 4]);
  // a hand-rail of two oak stakes and a sagging rope along the crest, and sedge at the foot
  for (const x of [8, 42]) { postV(img, x, 4, 5, 18, WD, 3); for (let y = 4; y < 6; y++) img.px(x + 1, y, WD[5]); } cord(img, 10, 7, 44, 7, GB, 2, 5);
  for (const [x, h, l] of [[150, 14, -4], [154, 18, -2], [158, 12, 3], [164, 16, 4], [168, 10, 3]]) blade(img, x, 82, h, l, 3);
  moss(img, 0, 53, 20, 26, 1, 4, 0.35); moss(img, 54, 101, 44, 50, 2, 8, 0.6); moss(img, 102, 145, 68, 74, 2, 2, 0.65);
  for (const x of [20, 70, 126]) for (let y = 30; y < 90; y++) if (img.a(x, y) && hash(x, y >> 3, 6) > 0.6 && y % 10 < 6) img.px(x, y, dn(img.get(x, y), 1)); tide(img, 0, 53, 80); tide(img, 54, 101, 84); for (let x = 54; x < 102; x++) if (img.a(x, 84) && x % 5 < 3) img.px(x, 84, GR[2]);
  lime(img, 56, 98, 52, 62, 4); lime(img, 104, 140, 76, 84, 7);
  return done(img); }

function craneOverShaft() { const W = 132, H = 160, img = new Img(W, H);
  // the shaft-head: a stone curb with a coping, the mouth shuttered with black planks
  ashlar(img, 4, 128, 76, 32, { ch: 8, seed: 31, b: 3 }); for (let x = 2; x < 82; x++) for (let y = 120; y < 129; y++) img.px(x, y, y === 120 ? St[7] : y === 121 ? St[6] : y === 128 ? St[1] : x % 26 === 13 ? St[3] : St[y < 124 ? 5 : 4]);
  oak(img, 12, 112, 60, 8, 2, { vert: false, bs: 8, seed: 5 }); for (let x = 12; x < 72; x++) { img.px(x, 112, WD[5]); img.px(x, 119, WD[0]); } for (const x of [24, 54]) for (let y = 112; y < 120; y++) { img.px(x, y, I[3]); img.px(x + 1, y, I[1]); }
  // the crane: a post on a sill, a jib with a tie rod and a strut, a winch with a crank
  postV(img, 96, 12, 12, 146, WD, 2, { grain: (i, j) => (hash(i, j >> 3, 4) > 0.8 ? -1 : 0) }); for (let x = 86; x < 122; x++) for (let y = 150; y < 160; y++) img.px(x, y, y === 150 ? WD[4] : y > 157 ? WD[0] : WD[2 + (x > 112 ? 1 : 0)]);
  for (const y of [40, 120]) for (let x = 96; x < 108; x++) { img.px(x, y, I[x > 102 ? 5 : 4]); img.px(x, y + 1, I[3]); img.px(x, y + 2, I[1]); }
  rod(img, 102, 24, 28, 30, WD, 3, 8); rod(img, 100, 106, 62, 34, WD, 2, 6); rod(img, 102, 6, 29, 28, I, 3, 2);
  for (let y = 0; y < 8; y++) for (let x = 96; x < 108; x++) img.px(x, y + 8 + 0, I[y < 2 ? 5 : 3]);
  ringF(img, 29, 36, 5, I, 3, 2); for (let y = 31; y < 42; y++) img.px(29, y, I[2]); img.rect(26, 28, 8, 4, I[3]);
  for (let y = 80; y < 98; y++) for (let x = 78; x < 120; x++) { const v = (y - 80 + 0.5) / 18, t = v < 0.2 ? 5 : v < 0.45 ? 4 : v < 0.7 ? 3 : v < 0.9 ? 2 : 1; img.px(x, y, WD[t]); } for (let x = 84; x < 116; x += 7) for (let y = 80; y < 98; y++) { img.px(x, y, GB[(y + x) % 3 === 0 ? 3 : 1]); img.px(x + 1, y, GB[2]); }
  for (const x of [76, 120]) { img.rect(x, 76, 4, 26, I[3]); img.vline(x + 3, 76, 101, I[5]); }
  rod(img, 123, 88, 130, 100, I, 3, 2); rod(img, 129, 99, 130, 112, WD, 4, 3);
  cord(img, 99, 82, 99, 28, GB, 2, 0); cord(img, 99, 28, 30, 31, GB, 2, 2);
  // the load line down from the jib sheave: a chain, a hook, an oak bucket with iron hoops dripping
  chainV(img, 29, 42, 84, I); for (let j = 0; j < 8; j++) { img.px(27 + (j < 4 ? 0 : 1), 84 + j, I[3]); img.px(28 + (j < 4 ? 0 : 1), 84 + j, I[5]); } img.px(26, 92, I[3]); img.px(27, 93, I[3]); img.px(28, 93, I[4]); img.px(29, 92, I[4]);
  for (let y = 96; y < 118; y++) { const hw = 9 - (y - 96) * 0.12; for (let x = Math.round(29 - hw); x < Math.round(29 + hw); x++) { const u = (x - (29 - hw)) / (2 * hw); img.px(x, y, WD[u < 0.2 ? 1 : u < 0.5 ? 2 : u < 0.8 ? 3 : 4]); } }
  for (const y of [100, 112]) for (let x = 19; x < 39; x++) if (img.a(x, y)) { img.px(x, y, I[x > 30 ? 5 : 3]); img.px(x, y + 1, I[1]); } for (let x = 20; x < 38; x++) { img.px(x, 96, WD[5]); } ringF(img, 29, 93, 6, I, 3, 1);
  thread(img, 38, 100, 118, { w: 2, seg: 5, gap: 1 }); for (let x = 32; x < 46; x++) { img.px(x, 119, IC[x % 4 < 3 ? 3 : 5]); }
  moss(img, 2, 82, 119, 124, 2, 5, 0.6); rust(img, 99, 40, 4, 20, 5); rust(img, 30, 30, 3, 8, 3); tide(img, 4, 80, 148); for (let x = 4; x < 80; x++) if (img.a(x, 148) && x % 4 < 3) img.px(x, 148, GR[2]);
  return done(img); }

function lampQuay() { const W = 188, H = 118, img = new Img(W, H), WL = 104;
  // the dry quay: flags laid in a floor line, a kerb stone at the edge
  for (let y = 104; y < H; y++) for (let x = 0; x < 112; x++) { const c = ((x - Math.floor(hash(Math.floor(y / 7), 4) * 12)) % 24 + 24) % 24; img.px(x, y, y === 104 ? St[6] : y === 105 ? St[5] : (y - 104) % 7 === 6 || c === 0 ? St[2] : St[3 + (hash(Math.floor((x + 5) / 24), Math.floor(y / 7), 4) > 0.65 ? 1 : 0)]); }
  ashlar(img, 100, 90, 14, 28, { ch: 7, seed: 41, b: 4 }); for (let x = 100; x < 114; x++) { img.px(x, 90, St[7]); img.px(x, 91, St[6]); } ringF(img, 107, 100, 3.5, I, 3, 1); rust(img, 104, 103, 3, 8, 3);
  // bollards: stone-footed iron posts with a mushroom head, a hawser turned round one
  for (const x of [26, 84]) { for (let y = 90; y < 104; y++) { const hw = y < 94 ? 6 : 4; for (let i = -hw; i < hw; i++) img.px(x + i, y, I[i < -hw + 2 ? 2 : i > hw - 3 ? 5 : 4]); } for (let i = -7; i < 7; i++) { img.px(x + i, 89, I[5]); } img.px(x - 7, 90, I[2]); img.px(x + 6, 90, I[3]); }
  for (let y = 95; y < 100; y += 2) for (let i = -4; i < 4; i++) img.px(26 + i, y + (i % 2 === 0 ? 0 : 1), GB[3 - (i > 0 ? 0 : 1)]); cord(img, 30, 98, 84 - 5, 98, GB, 2, 3);
  // a coil and a creel against the foot of the lamp
  for (let r = 0; r < 3; r++) for (let x = 44 + r; x < 62 - r; x++) { img.px(x, 99 + r, GB[((x + r) % 4 < 2) ? 3 : 2]); img.px(x, 102, GB[1]); }
  // the lamp: an iron post with a base, a scroll arm out over the water, a lantern on a ring
  for (let y = 22; y < 104; y++) for (let i = 0; i < 6; i++) img.px(114 + i, y, I[i < 1 ? 2 : i > 4 ? 5 : i > 2 ? 4 : 3]);
  for (let y = 94; y < 104; y++) for (let i = -2; i < 8; i++) if (i < 0 || i > 5) img.px(114 + i, y, I[i < 0 ? 2 : 4]); for (let x = 111; x < 123; x++) { img.px(x, 103, I[1]); } for (const y of [40, 64]) for (let i = -1; i < 7; i++) { img.px(114 + i, y, I[5]); img.px(114 + i, y + 1, I[2]); }
  for (let y = 14; y < 24; y++) for (let i = 0; i < 6; i++) img.px(114 + i, y, I[i < 1 ? 2 : i > 3 ? 5 : 4]); for (let x = 112; x < 122; x++) { img.px(x, 12, I[4]); img.px(x, 13, I[2]); }
  for (let k = 0; k <= 30; k++) { const t = k / 30, x = Math.round(118 + t * 22), y = Math.round(14 - Math.sin(t * Math.PI * 0.9) * 8 + t * 5); img.px(x, y, I[5]); img.px(x, y + 1, I[3]); img.px(x, y + 2, I[2]); }
  ringF(img, 141, 20, 3, I, 3, 1); for (let y = 22; y < 27; y++) img.px(141, y, I[3]);
  const lx = 141; for (let j = 0; j < 4; j++) for (let x = lx - 4 + j; x < lx + 6 - j; x++) img.px(x, 27 - j + 0, I[j === 0 ? 4 : x > lx ? 5 : 3]);
  for (let y = 28; y < 46; y++) for (let x = lx - 7; x < lx + 8; x++) { const e = x === lx - 7 || x === lx + 7, mid = x === lx; img.px(x, y, e || mid ? I[x < lx ? 2 : 4] : E.deep[y < 32 ? 2 : 1]); }
  for (let y = 31; y < 43; y++) for (let x = lx - 6; x < lx + 7; x++) { if (x === lx) continue; const d = Math.hypot(x - lx, y - 37); if (d < 2.2) img.px(x, y, FL[3]); else if (d < 3.6) img.px(x, y, FL[2]); else if (d < 5.2) img.px(x, y, FL[1]); }
  for (let x = lx - 8; x < lx + 9; x++) { img.px(x, 46, I[x > lx ? 5 : 4]); img.px(x, 47, I[2]); img.px(x, 48, I[1]); }
  // the water beyond the kerb: banded, the lamp's light broken into warm bands on it, the punt moored at the far end
  for (let y = WL; y < H; y++) for (let x = 114; x < W; x++) img.px(x, y, DP[1]);
  water(img, 114, W - 1, WL, H - WL, 6); for (let x = 114; x < W; x++) if (x % 13 < 4) img.px(x, WL - 1, IC[3]);
  for (let j = 0; j < 14; j += 3) { const w = 10 - j / 2 | 0; for (let i = 0; i < w; i++) img.px(lx - Math.floor(w / 2) + i + (j % 2), WL + 2 + j, FL[j < 4 ? 2 : 1]); }
  const pun = new Shape(W, H); pun.poly([[132, 92], [190, 92], [188, 104], [136, 104], [128, 98]], 1); render(img, pun, { 1: cH(WD, 2) });
  for (let y = 92; y < 104; y++) for (let x = 128; x < 188; x++) if (pun.get(x, y) && (y - 92) % 4 === 3) img.px(x, y, WD[0]); for (let x = 130; x < 188; x++) { img.px(x, 91, WD[5]); } rod(img, 129, 98, 114, 100, GB, 2, 1);
  img.rect(150, 88, 3, 4, I[4]); for (let x = 158; x < 182; x++) if (x % 3 < 2) img.px(x, 92, IC[3]); for (let y = 92; y < 104; y++) if (y % 4 < 2) img.px(131, y, GR[2]);
  moss(img, 100, 113, 88, 94, 2, 2, 0.8); tide(img, 100, 113, 100); for (let x = 0; x < 100; x++) if (img.a(x, 109) && x % 17 < 6) img.px(x, 109, GR[2]); rust(img, 26, 90, 4, 12, 4); rust(img, 84, 92, 4, 8, 8);
  return { img: done(img), flames: [[lx, 38]] }; }

function eelWeir() { const W = 190, H = 88, img = new Img(W, H), WL = 52;
  // withy fence between the stakes, woven in rows; three gaps where the hoop-nets sit
  const gaps = [[36, 58], [92, 114], [148, 170]];
  for (let y = 26; y < WL + 8; y++) for (let x = 4; x < W - 4; x++) { if (gaps.some(([a, b]) => x >= a && x < b)) continue; const row = (y - 26) >> 1, off = (row % 2) * 3, t = ((x + off) % 6 < 3) ? 2 : 3; img.px(x, y, WD[(y % 2 ? t - 1 : t)]); }
  // the stakes: oak posts driven in, varied heights, with a plank catwalk lashed across them
  for (let x = 6, k = 0; x < W - 6; x += 11, k++) { const top = 14 + (hash(k, 2, 4) > 0.75 ? 8 : 0); postV(img, x, top, 5, H - top, WD, 2, { grain: (i, j) => (hash(i, j >> 3, k) > 0.8 ? -1 : 0) }); for (let i = 0; i < 5; i++) img.px(x + i, top, WD[5]); }
  oak(img, 0, 16, W, 7, 2, { vert: false, bs: 7, seed: 6 }); for (let x = 0; x < W; x++) { img.px(x, 16, WD[5]); img.px(x, 22, WD[0]); if (x % 17 === 8) for (let y = 17; y < 22; y++) img.px(x, y, WD[1]); }
  for (let x = 6; x < W - 6; x += 11) for (let y = 17; y < 22; y += 4) img.px(x + 2, y, I[4]);
  for (let x = 6; x < W - 6; x += 33) { for (let y = 2; y < 16; y++) img.px(x + 1, y, WD[y < 8 ? 4 : 3]); } cord(img, 7, 4, 40, 4, GB, 2, 4); cord(img, 40, 4, 73, 4, GB, 2, 4); cord(img, 73, 4, 106, 4, GB, 2, 4); cord(img, 106, 4, 139, 4, GB, 2, 4); cord(img, 139, 4, 172, 4, GB, 2, 4);
  // the hoop-nets: wide mouth at the fence, five hoops narrowing downstream, withy ribs along them, a tied tail
  for (const [a, b] of gaps) { const x0 = a + 2; for (let y = 26; y < WL + 6; y++) { img.px(a, y, WD[1]); img.px(b - 1, y, WD[1]); }
    const hoops = [[0, 26], [7, 22], [14, 18], [21, 14], [28, 9]];
    for (const dy of [-1, 1]) { for (let k = 0; k + 1 < hoops.length; k++) { const [xa, ha] = hoops[k], [xb, hb] = hoops[k + 1]; for (let x = xa; x <= xb; x++) { const t = (x - xa) / (xb - xa), h = ha + (hb - ha) * t, y = Math.round(40 + dy * h / 2); img.px(x0 + x, y, WD[dy < 0 ? 4 : 2]); img.px(x0 + x, y + (dy < 0 ? 1 : -1), WD[3]); } } }
    for (const [xo, h] of hoops) for (let y = Math.round(40 - h / 2); y <= Math.round(40 + h / 2); y++) { img.px(x0 + xo, y, WD[y < 40 ? 5 : 3]); img.px(x0 + xo + 1, y, WD[1]); }
    for (let x = 1; x < 28; x++) for (const dy of [-0.2, 0.25]) if (x % 3) img.px(x0 + x, Math.round(40 + dy * (26 - x * 0.6)), BK[2]);
    for (let i = 0; i < 6; i++) { img.px(x0 + 29 + i, 40 - (i > 3 ? 1 : 0), GB[2 + (i % 2)]); img.px(x0 + 29 + i, 41, GB[1]); } for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) img.px(x0 + 36 + i, 38 + j, WD[j === 0 ? 4 : 2]); }
  // water over the lower stakes, banded, with foam round each post and weed along the fence foot
  for (let y = WL; y < H; y++) for (let x = 0; x < W; x++) if (img.a(x, y)) img.px(x, y, dn(img.get(x, y), 2));
  const bands = new Img(W, H); water(bands, 0, W - 1, WL, H - WL, 4);
  for (let y = WL; y < H; y++) for (let x = 0; x < W; x++) { const c = bands.get(x, y); if (c && (!img.a(x, y) || (x + y * 3) % 5 < 3 || y < WL + 2 || y > H - 5)) img.px(x, y, (img.a(x, y) && y >= WL + 2 && y <= H - 5) ? (hash(x >> 1, y, 3) > 0.5 ? c : dn(img.get(x, y), 1)) : c); }
  for (let x = 6; x < W - 6; x += 11) for (let k = 0; k < 7; k++) { img.px(x - 1 + (k % 6), WL + 1, IC[5]); } for (let x = 0; x < W; x++) if (x % 15 < 5 && !img.a(x, WL - 1)) img.px(x, WL - 1, IC[3]);
  for (let x = 12; x < W - 6; x += 23) for (let j = 0; j < 8; j++) img.px(x + Math.round(Math.sin(j) * 1.2), WL - 6 + j, GR[2 + (j % 2)]);
  moss(img, 0, W - 1, 12, 18, 1, 6, 0.35); lime(img, 4, 30, 30, 44, 8); rust(img, 40, 17, 2, 4, 2);
  return done(img); }

export const ITEMS = [
  { k: 'cistern_ladder', title: 'Breached stone cistern with an iron ladder hooked over the rim and down into the water', at: 'floor', layer: 'back', paint: cisternLadder },
  { k: 'derelict_barge', title: 'Derelict barge with a rotted-open hull, a broken mast and the water to her chine', at: 'floor', layer: 'back', paint: derelictBarge },
  { k: 'weir_cascade', title: 'Stepped stone weir shedding three threads over each lip into a tail pool', at: 'floor', layer: 'back', paint: weirCascade },
  { k: 'crane_over_shaft', title: 'Oak crane with a tie rod, strut and winch over a shuttered shaft-head, a dripping bucket on its hook', at: 'floor', layer: 'back', paint: craneOverShaft },
  { k: 'lamp_quay', title: 'Lamp-lit mooring quay: bollards, a lamp on an arm over the water, a punt tied up', at: 'floor', layer: 'back', paint: lampQuay },
  { k: 'eel_weir', title: 'Stake weir of withy hurdles with three hoop-nets set in its gaps, a catwalk on top', at: 'floor', layer: 'back', paint: eelWeir },
];
