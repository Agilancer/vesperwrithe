// Aqueduct large B: the waterwheel in its race, the pump-house beam engine, the river-god fountain, the lock gates.
import { Img, Shape, render, idx, hash, cylTone, E, cy, ba, bx, St, DP, GR, LF, WA, IC, MS, WD, BK, I, RS, DT, RG, GB, MB, WX, BZ, VG, FL, HR, dn, up, ashlar, moss, mossBlob, bead, thread, water, tide, lime, rust, rod, ringF, rivets, postV, beamH, oak, chainV, cord, done, archWall, rack, pool, brace, wheel } from './_large_kit.mjs';

function waterwheel() { const W = 176, H = 138, img = new Img(W, H), cx = 98, cy0 = 70, r1 = 40;
  // the pit: dark wall in courses, stone piers either side
  for (let y = 18; y < H; y++) for (let x = 0; x < W; x++) { const c = Math.floor(y / 8), jy = y % 8, jx = (x + (c % 2) * 9) % 18; img.px(x, y, jy === 7 || jx === 0 ? DP[0] : jy === 0 ? DP[3] : DP[y < 70 ? 1 : 2]); }
  ashlar(img, 0, 24, 20, H - 24, { ch: 8, seed: 5 }); ashlar(img, 160, 24, 16, H - 24, { ch: 8, seed: 6 });
  for (let x = 0; x < 20; x++) { img.px(x, 24, St[6]); img.px(x, 25, St[5]); } for (let x = 160; x < 176; x++) { img.px(x, 24, St[6]); img.px(x, 25, St[5]); }
  // the launder: a wooden trough on stilts bringing the water to the top of the wheel
  for (const x of [26, 52, 78]) { postV(img, x, 18, 6, 50, WD, 2); img.rect(x - 1, 17, 8, 2, I[3]); }
  for (const x of [28, 54]) { brace(img, x + 3, 44, x + 24, 24, 2, 2); }
  oak(img, 20, 8, 80, 10, 2, { vert: false, bs: 3, seed: 3 }); for (let x = 20; x < 100; x++) { img.px(x, 8, WD[5]); img.px(x, 17, WD[0]); } for (const x of [34, 62, 90]) { for (let y = 8; y < 18; y++) img.px(x, y, I[3]); img.px(x + 1, 9, I[1]); }
  for (let x = 20; x < 100; x++) { img.px(x, 6, IC[x % 11 < 7 ? 3 : 4]); img.px(x, 7, IC[2]); } for (const x of [28, 52, 76]) for (let i = 0; i < 5; i++) img.px(x + i, 6, IC[5]);
  for (let y = 7; y < 28; y++) { if (y < 22) img.px(98, y, IC[y % 5 < 4 ? 5 : 3]); img.px(99, y, IC[y % 5 < 4 ? 3 : 2]); } for (let x = 92; x < 106; x++) { img.px(x, 8, WD[4]); img.px(x, 9, WD[3]); }
  // the wheel itself: oak rim, eight spokes, twelve paddles, an iron-strapped hub
  wheel(img, cx, cy0, r1, { rim: 5, spokes: 8, paddles: 12, padLen: 10, hub: 9, R: WD, b: 3, iron: 1 });
  for (let a = 0; a < 24; a++) { const an = a / 24 * Math.PI * 2, X = Math.round(cx + Math.cos(an) * (r1 - 2)), Y = Math.round(cy0 + Math.sin(an) * (r1 - 2)); if (a % 2) { img.px(X, Y, I[an > -1.2 && an < 0.4 ? 5 : 3]); } }
  for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) if (x * x + y * y <= 14) img.px(cx + x, cy0 + y, I[x - y > 1 ? 5 : x - y > -2 ? 4 : 2]); img.px(cx, cy0, I[1]);
  // tail race: water over the wheel's foot, banded, foam at the paddles
  for (let y = 110; y < H; y++) for (let x = 20; x < 160; x++) img.px(x, y, DP[1]);
  water(img, 20, 159, 108, 30, 6); for (let x = 70; x < 130; x += 7) for (let k = 0; k < 3; k++) img.px(x + k, 110, IC[5]);
  for (const x of [72, 84, 112, 124]) for (let y = 104; y < 109; y++) img.px(x, y, IC[y % 2 ? 4 : 5]);
  for (let x = 20; x < 160; x++) if (x % 13 < 5) img.px(x, 113, IC[3]);
  moss(img, 0, 19, 22, 30, 2, 3, 0.7); moss(img, 160, 175, 22, 30, 2, 8, 0.6); tide(img, 0, 19, 104); tide(img, 160, 175, 104); for (let x = 0; x < 20; x += 1) if (x % 4 < 3 && img.a(x, 104)) img.px(x, 104, GR[2]);
  rust(img, cx - 40, cy0 - 3, 3, 8, 3); lime(img, 20, 38, 8, 18, 3);
  return done(img); }

function pumpEngine() { const W = 154, H = 128, img = new Img(W, H);
  ashlar(img, 2, 104, 150, 24, { ch: 8, seed: 8, b: 3 }); for (let x = 2; x < 152; x++) { img.px(x, 104, St[6]); img.px(x, 105, St[5]); }
  // the cylinder, flanged, with the piston rod to the beam
  postV(img, 14, 66, 24, 38, I, 3); for (const y of [64, 98]) for (let x = 11; x < 41; x++) { img.px(x, y, I[x > 26 ? 5 : 4]); img.px(x, y + 1, I[3]); img.px(x, y + 2, I[2]); img.px(x, y + 3, I[1]); }
  rivets(img, [[13, 65], [35, 65], [13, 99], [35, 99]]); for (let j = 0; j < 4; j++) for (let x = 17 + j; x < 35 - j; x++) img.px(x, 63 - j, I[j === 0 ? 4 : x > 26 ? 5 : 3]);
  for (let y = 36; y < 60; y++) { img.px(24, y, I[3]); img.px(25, y, I[5]); img.px(26, y, I[4]); img.px(27, y, I[2]); }
  for (let y = 52; y < 62; y++) for (let x = 20; x < 32; x++) img.px(x, y, I[x > 28 ? 5 : x < 22 ? 2 : 4]); img.px(24, 55, I[1]);
  // the A-frame and the walking beam
  rod(img, 54, 104, 74, 34, WD, 2, 8); rod(img, 100, 104, 78, 34, WD, 3, 8); for (let x = 60; x < 94; x++) { img.px(x, 78, WD[4]); img.px(x, 79, WD[3]); img.px(x, 80, WD[3]); img.px(x, 81, WD[1]); } rivets(img, [[62, 79], [88, 79]], I);
  rod(img, 6, 36, 146, 22, WD, 3, 10);
  for (const x of [12, 138]) { for (let y = 0; y < 14; y++) img.px(x, 22 + y + Math.round((x - 6) * -0.1) + 4, I[3]); }
  for (const x of [16, 40, 112, 136]) { const yy = Math.round(36 - (x - 6) * 14 / 140); for (let j = -5; j < 5; j++) { img.px(x, yy + j, I[j < -3 ? 5 : 3]); img.px(x + 1, yy + j, I[2]); } }
  for (let y = 24; y < 42; y++) for (let x = 68; x < 84; x++) { img.px(x, y, WD[x > 78 ? 4 : 3]); } for (let x = 68; x < 84; x++) { img.px(x, 24, WD[5]); img.px(x, 41, WD[1]); }
  ringF(img, 76, 31, 4.5, VG, 2, 2); img.px(76, 31, BZ[5]); ringF(img, 24, 36, 4, I, 3, 2); ringF(img, 146, 22, 4, I, 3, 2);
  // the flywheel, lit on its upper right, and the connecting rod from the beam to its crank pin
  wheel(img, 118, 80, 22, { rim: 5, spokes: 8, paddles: 0, hub: 6, R: I, b: 3, rot: 0.5 }); for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) if (x * x + y * y <= 5) img.px(118 + x, 80 + y, BZ[x - y > 0 ? 5 : 3]);
  rod(img, 146, 22, 132, 70, I, 3, 3); ringF(img, 132, 70, 3, BZ, 4, 1.5);
  // a pipe out of the cylinder foot, a spout and its thread to a drain slot
  for (let y = 92; y < 98; y++) for (let x = 0; x < 14; x++) img.px(x, y, I[y === 92 ? 5 : y < 95 ? 4 : y === 97 ? 1 : 3]);
  thread(img, 2, 98, 103, { w: 2, seg: 4, gap: 1 }); for (let x = 0; x < 10; x++) img.px(x, 103, IC[x % 4 < 3 ? 3 : 5]);
  // wear: moss on the plinth, rust streaks, verdigris on the pivot, wet below the cylinder
  moss(img, 2, 150, 104, 110, 2, 4, 0.5); rust(img, 15, 66, 6, 30, 4); rust(img, 60, 36, 4, 12, 8); for (let y = 104; y < 128; y++) for (const x of [30, 78, 140]) if (hash(x, y >> 2, 4) > 0.6 && y % 10 < 6) img.px(x, y, dn(img.get(x, y), 1));
  return done(img); }

function riverGodFountain() { const W = 124, H = 120, img = new Img(W, H);
  // the pool: kerbs at each end, banded water, the plinth standing in it
  for (const x0 of [0, 112]) { ashlar(img, x0, 92, 12, 28, { ch: 8, seed: x0 + 1 }); for (let x = x0; x < x0 + 12; x++) { img.px(x, 92, St[6]); img.px(x, 93, St[5]); } }
  water(img, 12, 111, 96, 24, 3); for (let x = 12; x < 112; x++) img.px(x, 95, x % 12 < 8 ? DP[3] : IC[3]);
  ashlar(img, 46, 78, 32, 42, { ch: 8, seed: 3, b: 4 }); for (let x = 42; x < 82; x++) { for (let y = 72; y < 78; y++) img.px(x, y, St[y === 72 ? 7 : y === 77 ? 2 : x > 70 ? 5 : 4]); }
  for (let y = 104; y < 120; y++) for (let x = 46; x < 78; x++) if (y % 6 < 3) img.px(x, y, dn(img.get(x, y), 1)); for (let x = 44; x < 80; x++) { img.px(x, 111, IC[2]); } for (let x = 46; x < 78; x += 5) img.px(x, 112, IC[5]);
  // the god: drapery below, a broad chest, an arm bent down to the urn on his hip, the other at his side
  const sh = new Shape(W, H);
  sh.poly([[50, 72], [52, 48], [72, 48], [76, 72]], 1); sh.poly([[48, 24], [76, 24], [78, 34], [74, 50], [52, 50], [46, 34]], 2); sh.ell(62, 14, 9, 11, 3);
  sh.poly([[47, 26], [53, 26], [50, 40], [44, 48], [38, 44], [43, 36]], 5); sh.poly([[74, 26], [80, 28], [83, 50], [78, 52]], 5); sh.ell(81, 54, 3.5, 3.5, 5);
  sh.poly([[26, 44], [40, 42], [45, 50], [40, 59], [28, 58], [24, 51]], 6); sh.poly([[26, 50], [29, 58], [18, 64], [12, 60]], 6); sh.ell(13, 62, 3.5, 4, 7);
  render(img, sh, { 1: cy(St, 3), 2: cy(St, 4), 3: ba(St, 4), 5: cy(St, 4), 6: ba(St, 3), 7: cy(DP, 1) });
  for (let y = 50; y < 72; y++) for (let x = 53; x < 74; x++) if (img.a(x, y) && ((x - 53) % 5 === 1 || (x + y) % 11 === 0) && y < 70) img.px(x, y, St[2]);
  for (const y of [32, 38]) for (let x = 52; x < 72; x++) if (img.a(x, y) && x % 11 > 3) img.px(x, y, St[2]); for (let y = 28; y < 46; y++) img.px(62, y, St[2]);
  for (let y = 44; y < 58; y += 5) for (let x = 27; x < 43; x++) if (sh.get(x, y) === 6) img.px(x, y, St[2]); for (let x = 12; x < 16; x++) for (let y = 59; y < 66; y++) if (sh.get(x, y) === 7) img.px(x, y, DP[x < 13 ? 0 : 1]);
  for (let x = 14; x < 20; x++) { img.px(x, 58, St[6]); }
  // the face: reed crown, brow, deep eyes, a straight nose, moustache, a beard in wave bands, hair swept back
  for (let k = 0; k < 5; k++) { const x = 55 + k * 3; for (let j = 0; j < 5 + (k % 2) * 2; j++) { img.px(x, 4 - j, St[k > 2 ? 6 : 5]); img.px(x + 1, 4 - j, St[3]); } }
  for (let x = 53; x < 71; x++) { img.px(x, 4, St[6]); img.px(x, 5, St[5]); img.px(x, 6, St[3]); }
  for (let y = 6; y < 22; y++) for (const [x0, x1] of [[52, 55], [69, 72]]) for (let x = x0; x < x1; x++) if (img.a(x, y)) img.px(x, y, (y + x) % 4 < 2 ? St[5] : St[3]);
  for (const x of [57, 64]) { for (let i = 0; i < 5; i++) img.px(x + i - 1, 12, St[2]); for (let i = 0; i < 4; i++) img.px(x + i, 11, St[6]); }
  for (const x of [57, 64]) { for (let i = 0; i < 4; i++) { img.px(x + i, 13, DP[0]); img.px(x + i, 14, DP[1]); } img.px(x + 1, 15, St[3]); }
  for (let y = 13; y < 21; y++) { img.px(62, y, St[6]); img.px(63, y, St[5]); img.px(61, y, St[2]); } for (let x = 57; x < 69; x++) { img.px(x, 20, St[5]); img.px(x, 21, St[2]); } for (let x = 59; x < 66; x++) img.px(x, 22, DP[0]);
  for (let y = 22; y < 40; y++) { const hw = Math.round(9 - Math.max(0, y - 26) * 0.5); for (let x = 62 - hw; x < 62 + hw; x++) { const wave = Math.sin(x * 0.7 + y * 0.5); img.px(x, y, St[wave > 0.35 ? 5 : wave > -0.35 ? 4 : 2]); } }
  // the pour: a thread from the urn mouth to the pool, its reflection in bands below
  thread(img, 12, 66, 94, { w: 2, seg: 9, gap: 1 }); for (let k = 0; k < 3; k++) for (let i = 0; i < 8 - k * 2; i++) img.px(8 + k + i, 95 - k, IC[5 - (k > 1 ? 1 : 0)]); for (let j = 3; j < 22; j += 3) for (let i = 0; i < 2 + (j % 3); i++) img.px(11 + i + (j % 2), 96 + j, IC[4]);
  moss(img, 42, 82, 70, 76, 2, 4, 0.8); moss(img, 46, 78, 22, 28, 2, 7, 0.6); moss(img, 53, 71, 3, 9, 1, 2, 0.6); lime(img, 26, 44, 44, 58, 3);
  return done(img); }

function lockGates() { const W = 172, H = 118, img = new Img(W, H);
  for (let y = 24; y < H; y++) for (let x = 0; x < W; x++) { const c = Math.floor(y / 8), jy = y % 8, jx = (x + (c % 2) * 9) % 18; img.px(x, y, jy === 7 || jx === 0 ? DP[0] : jy === 0 ? DP[3] : DP[1]); }
  ashlar(img, 0, 22, 26, H - 22, { ch: 8, seed: 2 }); ashlar(img, 146, 22, 26, H - 22, { ch: 8, seed: 3 });
  for (const [a, b] of [[0, 26], [146, 172]]) for (let x = a; x < b; x++) { img.px(x, 22, St[7]); img.px(x, 23, St[6]); img.px(x, 24, St[5]); }
  // two leaves, hung on heel posts and meeting on the mitre post, each of black-oak planking with rails and a brace
  const leaf = (x0, x1, flip) => { oak(img, x0, 40, x1 - x0, 70, 2, { vert: false, bs: 7, seed: flip ? 4 : 9 });
    for (let x = x0; x < x1; x++) { img.px(x, 40, WD[5]); img.px(x, 109, WD[0]); }
    for (const y of [46, 72, 96]) for (let x = x0; x < x1; x++) { img.px(x, y, WD[4]); img.px(x, y + 1, WD[4]); img.px(x, y + 2, WD[3]); img.px(x, y + 3, WD[1]); }
    postV(img, flip ? x1 - 7 : x0, 36, 7, 76, WD, 3); postV(img, flip ? x0 : x1 - 7, 36, 7, 76, WD, 2);
    if (flip) brace(img, x1 - 6, 44, x0 + 8, 104, 5, 2); else brace(img, x0 + 6, 44, x1 - 8, 104, 5, 2);
    for (const y of [48, 98]) { const sx = flip ? x1 - 22 : x0; for (let x = sx; x < sx + 22; x++) { img.px(x, y, I[x > sx + 11 ? 5 : 4]); img.px(x, y + 1, I[3]); img.px(x, y + 2, I[1]); } rivets(img, [[sx + 4, y], [sx + 12, y]]); }
    const px = flip ? x0 + 14 : x1 - 28; img.rect(px, 82, 14, 9, I[2]); img.rect(px + 1, 83, 12, 7, WD[2]); for (let x = px; x < px + 14; x++) img.px(x, 82, I[4]);
    rack(img, px + 5, 58, 82); for (let y = 56; y < 62; y++) for (let x = px + 1; x < px + 12; x++) img.px(x, y, I[x > px + 6 ? 4 : 3]); rod(img, px + 12, 58, px + 18, 64, I, 3, 2); };
  leaf(26, 83, false); leaf(89, 146, true);
  for (let y = 38; y < 112; y++) { img.px(83, y, DP[0]); img.px(84, y, DP[1]); img.px(85, y, DP[0]); img.px(86, y, DP[1]); img.px(87, y, DP[0]); img.px(88, y, DP[0]); }
  thread(img, 84, 40, 102, { w: 2, seg: 8, gap: 1 }); for (let k = 0; k < 3; k++) for (let i = 0; i < 6 - k; i++) img.px(82 + i + k / 2 | 0, 108 - k, IC[5]);
  // balance beams over the walls, each with a lashed grip
  rod(img, 84, 33, 3, 28, WD, 3, 8); rod(img, 88, 33, 169, 28, WD, 3, 8);
  for (const x of [12, 40, 132, 160]) { const yy = Math.round(33 - Math.abs(x - 86) * 5 / 84); for (let j = -5; j < 5; j++) { img.px(x, yy + j, I[j < -3 ? 5 : 3]); img.px(x + 1, yy + j, I[2]); } }
  for (const x of [4, 166]) { for (let y = 4; y < 24; y++) img.px(x, y, WD[y < 10 ? 3 : 2]); img.px(x + 1, 8, WD[4]); }
  for (let x = 20; x < 152; x++) { }
  // water: the flooded chamber at the foot, banded, the wet line on walls and gates
  for (let y = 104; y < H; y++) for (let x = 26; x < 146; x++) img.px(x, y, DP[1]);
  pool(img, 26, 145, 108, 10, [50, 120], 8); for (let x = 26; x < 146; x++) if (x % 17 < 5) img.px(x, 106, IC[3]);
  for (const [a, b] of [[0, 25], [146, 171]]) { tide(img, a, b, 100); for (let x = a; x <= b; x++) if (img.a(x, 100) && x % 4 < 3) img.px(x, 100, GR[2]); moss(img, a, b, 22, 30, 2, a + 3, 0.65); }
  for (const x of [10, 160]) { for (let y = 12; y < 22; y++) { img.px(x, y, I[y < 14 ? 5 : 3]); img.px(x + 1, y, I[2]); img.px(x - 1, y, I[3]); } }
  rust(img, 30, 48, 8, 6, 2); rust(img, 128, 48, 8, 6, 5); lime(img, 86, 88, 50, 104, 2); for (let y = 42; y < 100; y++) for (const x of [32, 138]) if (hash(x, y >> 3, 4) > 0.65 && y % 9 < 5) img.px(x, y, GR[2]);
  return done(img); }

export const ITEMS = [
  { k: 'waterwheel_race', title: 'Oak waterwheel turned by a timber launder, standing in its stone pit and tail race', at: 'floor', layer: 'back', paint: waterwheel },
  { k: 'pump_engine', title: 'Pump-house beam engine: rocking beam on an A-frame, cylinder, flywheel and crank rod', at: 'floor', layer: 'back', paint: pumpEngine },
  { k: 'river_god_fountain', title: 'Standing river-god fountain pouring from an urn into a kerbed pool', at: 'floor', layer: 'back', paint: riverGodFountain },
  { k: 'lock_gates', title: 'Pair of black-oak lock gates with balance beams, paddles and seeping seam', at: 'floor', layer: 'back', paint: lockGates },
];
