// Aqueduct scenery D (floor 4): masonry rubble, tools, a hand windlass, flotsam, pipes, a stool, a boat's bones.
import { Img, Shape, render, idx, hash, E, St, DP, GR, LF, WA, IC, WD, BK, I, RS, DT, RG, GB, MB, WX, BZ, VG, FL, HR, HP, Z, OL, done, bx, cy, cH, ba, fl, mk, moss, mossBlob, bead, water, tide, ashlar, postV, beamH, oak, rod, ringF, rivets, blade, rust, cord, thread, lime } from './_scenery_kit.mjs';

function fallenVoussoir() { const img = new Img(34, 22), sh = new Shape(34, 22);
  sh.poly([[3, 20], [6, 6], [29, 4], [31, 20]], 1); sh.poly([[1, 21], [32, 21], [32, 22], [1, 22]], 2);
  render(img, sh, { 1: bx(St, 3, { hi: 2 }), 2: bx(St, 1) });
  for (let x = 6; x < 29; x++) { img.px(x, 6, St[5]); } for (let y = 7; y < 20; y++) { img.px(5 + (y < 12 ? 0 : 0), y, St[2]); }
  for (let x = 10; x < 28; x++) if (img.a(x, 12)) img.px(x, 12, St[2]); for (let y = 8; y < 13; y++) img.px(20, y, St[1]); for (let j = 0; j < 4; j++) img.px(21 + j, 13 + j, St[1]);
  for (let y = 7; y < 20; y += 2) for (let x = 8; x < 12; x++) if (img.a(x, y)) img.px(x, y, St[4]); // chisel drag marks
  moss(img, 6, 28, 3, 9, 2, 3); tide(img, 2, 32, 17); return done(img); }

function columnDrum() { const img = new Img(34, 30), sh = new Shape(34, 30);
  sh.rect(3, 4, 26, 26, 1); sh.poly([[3, 4], [6, 1], [26, 1], [29, 4]], 2);
  render(img, sh, { 1: cy(St, 3), 2: bx(St, 5) });
  for (let x = 6; x < 29; x += 4) for (let y = 4; y < 30; y++) if (img.a(x, y)) img.px(x, y, St[1]);
  for (let x = 7; x < 29; x += 4) for (let y = 4; y < 30; y++) if (img.a(x, y) && x > 14) img.px(x, y, St[5]);
  for (let y = 4; y < 11; y++) for (let x = 24; x < 29; x++) if ((x - 24) + (10 - y) < 5 - 2) img.px(x, y, 0);
  for (let x = 4; x < 28; x++) { img.px(x, 22, St[1]); }
  moss(img, 3, 22, 0, 6, 2, 8); tide(img, 3, 29, 24); for (let y = 8; y < 24; y++) if (y % 9 < 5) img.px(4, y, GR[2]); return done(img); }

function malletAndWedges() { const img = new Img(30, 20), sh = new Shape(30, 20);
  sh.rect(2, 11, 26, 9, 1); render(img, sh, { 1: bx(St, 3) });
  for (let y = 12; y < 20; y++) { img.px(15, y, St[1]); } tide(img, 2, 27, 17);
  for (let j = 0; j < 6; j++) for (let i = 0; i < 9; i++) img.px(3 + i, 5 + j, WD[j === 0 ? 4 : i > 6 ? 3 : 2]); for (let j = 0; j < 6; j++) { img.px(3, 5 + j, WD[1]); } for (let i = 0; i < 9; i++) img.px(3 + i, 10, WD[1]);
  for (let i = 0; i < 12; i++) { img.px(12 + i, 8, WD[3]); img.px(12 + i, 9, WD[2]); } img.px(24, 8, WD[4]);
  for (let i = 0; i < 9; i++) { img.px(17 + i, 10 - (i > 5 ? 0 : 0), I[i > 6 ? 5 : 4]); } for (let i = 0; i < 4; i++) img.px(26, 9, I[3]);
  for (let i = 0; i < 5; i++) { img.px(5 + i, 10, I[1]); } for (const x of [4, 10]) { img.px(x, 4, I[4]); }
  moss(img, 2, 27, 11, 14, 1, 5, 0.5); return done(img); }

function handWindlass() { const img = new Img(42, 34), sh = new Shape(42, 34);
  sh.rect(3, 6, 7, 28, 1); sh.rect(31, 6, 7, 28, 1); sh.rect(0, 30, 42, 4, 2); sh.rect(10, 11, 21, 10, 3);
  render(img, sh, { 1: cy(WD, 2), 2: bx(WD, 2), 3: cH(WD, 3) });
  for (let i = 0; i < 18; i += 2) for (let j = 0; j < 10; j++) if (i % 4 === 0) img.px(11 + i, 11 + j, GB[1 + ((j + i) % 3 === 0 ? 1 : 0)]); // rope wound on the drum
  for (let x = 10; x < 31; x++) { img.px(x, 11, GB[3]); img.px(x, 20, GB[0]); }
  for (let y = 8; y < 12; y++) { img.px(5, y, I[3]); img.px(8, y, I[4]); } for (let x = 3; x < 10; x++) { img.px(x, 8, I[3]); img.px(x, 9, I[1]); }
  for (let x = 31; x < 38; x++) { img.px(x, 8, I[4]); img.px(x, 9, I[2]); }
  for (let x = 38; x < 41; x++) img.px(x, 15, I[4]); rod(img, 38, 15, 40, 26, I, 3, 2); rod(img, 40, 25, 40, 30, WD, 3, 3);
  for (let y = 21; y < 34; y++) { if (y > 20) img.px(18 + (y > 27 ? 1 : 0), y, GB[y % 2 ? 2 : 1]); }
  moss(img, 0, 41, 30, 33, 1, 7, 0.4); for (let x = 3; x < 38; x++) if (img.a(x, 33)) img.px(x, 33, WD[0]); return done(img); }

function flotsamTangle() { const img = new Img(46, 20);
  for (const [x0, y0, x1, y1, w, R, b] of [[3, 16, 34, 6, 2, BK, 3], [8, 18, 40, 12, 2, WD, 2], [2, 10, 26, 17, 2, BK, 4], [20, 5, 44, 17, 2, BK, 2], [12, 9, 36, 16, 2, WD, 3], [30, 17, 44, 9, 1, BK, 3]]) rod(img, x0, y0, x1, y1, R, b, w);
  for (const [x, y, len] of [[6, 14, 9], [14, 10, 8], [24, 12, 10], [33, 13, 9]]) for (let i = 0; i < len; i++) { img.px(x + i, y + (i % 4 < 2 ? 0 : 1), GR[i % 5 < 3 ? 2 : 3]); img.px(x + i, y + 1 + (i % 4 < 2 ? 0 : 1), LF[3]); }
  for (let x = 2; x < 44; x++) img.px(x, 19, DT[1]); for (let x = 6; x < 40; x++) if (x % 7 < 4) img.px(x, 18, DT[2]);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 12; i++) img.px(26 + i, 13 + j, i === 11 ? WD[1] : WD[j === 0 ? 4 : j === 3 ? 1 : 2]); return done(img); }

function weedStone() { const img = new Img(32, 30), sh = new Shape(32, 30);
  sh.ell(16, 12, 14, 11, 1); sh.rect(2, 20, 28, 10, 1);
  render(img, sh, { 1: ba(St, 3) });
  for (const [x, len, off] of [[5, 16, 0], [9, 11, 1], [13, 19, -1], [20, 13, 1], [24, 17, 0], [27, 9, -1]]) for (let j = 0; j < len; j++) { const xo = Math.round(Math.sin(j * 0.4 + x) * 1.2 + off * j / 8); img.px(x + xo, 16 + j, j % 7 < 5 ? GR[j < 3 ? 3 : 2] : LF[3]); img.px(x + xo + 1, 16 + j, j % 3 === 0 ? LF[3] : GR[1]); }
  moss(img, 6, 26, 0, 14, 3, 4); tide(img, 0, 31, 23); for (let x = 1; x < 31; x++) img.px(x, 29, St[1]); return done(img); }

function clayPipeStack() { const img = new Img(46, 32);
  const ring = (cx, cy0) => { for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const d = Math.hypot(x, y); if (d > 5) continue; const l = (x - y) / (d * 1.41 + 0.01); if (d < 3) img.px(cx + x, cy0 + y, E.deep[y + x > 0 ? 0 : 1]); else img.px(cx + x, cy0 + y, idx(HR, 3 + (d > 4 ? (l > 0.2 ? 1 : -1) : l > 0.1 ? 2 : 0))); } };
  for (const [cx, cy0] of [[8, 26], [19, 26], [30, 26], [41, 26], [13, 17], [24, 17], [35, 17], [18, 8], [29, 8]]) ring(cx, cy0);
  for (const [x, y] of [[8, 26], [41, 26]]) { for (let i = 0; i < 6; i++) img.px(x + (x < 20 ? -6 - i + 0 : 6), y + 5 - i * 0, WD[3]); }
  img.px(2, 31, WD[3]); for (let i = 0; i < 5; i++) for (let j = 0; j < 5 - i; j++) { img.px(1 + i, 31 - j, WD[2 + (j === 0 ? 1 : 0)]); img.px(44 - i, 31 - j, WD[2]); }
  lime(img, 5, 38, 21, 29, 3); moss(img, 14, 34, 2, 12, 1, 4, 0.5); return done(img); }

function bailiffStool() { const img = new Img(26, 28), sh = new Shape(26, 28);
  sh.rect(3, 10, 20, 4, 1); sh.poly([[4, 14], [7, 14], [4, 27], [2, 27]], 2); sh.poly([[19, 14], [22, 14], [24, 27], [21, 27]], 2); sh.poly([[11, 14], [14, 14], [14, 26], [12, 26]], 3);
  render(img, sh, { 1: bx(WD, 3), 2: cy(WD, 2), 3: cy(WD, 1) });
  for (let x = 6; x < 20; x++) img.px(x, 17, WD[1]); for (let x = 5; x < 21; x++) if (x % 5 < 3) img.px(x, 19, WD[1]);
  // a tin dipper cup left on the seat
  for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) img.px(14 + i, 5 + j, I[j === 0 ? 5 : i > 4 ? 4 : i < 1 ? 2 : 3]); for (let i = 0; i < 5; i++) img.px(14 + i, 5, I[2]); img.px(20, 6, I[4]); img.px(21, 7, I[4]); img.px(21, 8, I[3]);
  for (let x = 14; x < 20; x++) img.px(x, 9, I[1]);
  moss(img, 3, 22, 9, 12, 1, 2, 0.4); for (let x = 1; x < 26; x++) img.px(x, 27, x % 6 < 4 ? IC[1] : DT[1]); return done(img); }

function boatRibs() { const img = new Img(64, 36), sh = new Shape(64, 36);
  sh.rect(3, 27, 56, 4, 1); sh.curve([[58, 27], [60, 20], [58, 11], [54, 4]], 2, 3);
  for (const [x, h] of [[8, 14], [16, 20], [24, 23], [32, 24], [40, 20], [48, 12]]) { sh.curve([[x, 27], [x - 3, 27 - h * 0.45], [x - 4, 27 - h]], 3, 2); }
  sh.rect(4, 22, 14, 3, 4); sh.rect(22, 16, 10, 3, 4);
  render(img, sh, { 1: cH(WD, 1), 2: cy(WD, 2), 3: cy(BK, 2), 4: cH(WD, 2) });
  for (let y = 4; y < 27; y += 5) for (let x = 54; x < 61; x++) if (img.a(x, y) && sh.get(x, y) === 2) img.px(x, y, WD[1]);
  for (let y = 27; y < 36; y++) for (let x = 0; x < 64; x++) { const e = Math.abs(x - 31) / 32 + (35 - y) / 9; if (e < 1) img.px(x, y, y < 29 ? DT[3] : y < 32 ? DT[2] : DT[1]); }
  for (let x = 6; x < 56; x++) if (x % 9 < 5) img.px(x, 29, DT[4]); for (let x = 8; x < 40; x += 11) { for (let j = 0; j < 7; j++) img.px(x, 18 + j * 0, GR[2]); }
  moss(img, 4, 58, 20, 28, 1, 9, 0.35); return done(img); }

function pitchKettle() { const img = new Img(32, 28), sh = new Shape(32, 28);
  sh.turn(15, [[9, 10], [12, 12.5], [20, 12], [23, 8]], 1); sh.rect(2, 22, 8, 6, 2); sh.rect(22, 22, 8, 6, 2); sh.rect(10, 24, 12, 4, 2); sh.rect(3, 8, 26, 2, 3);
  render(img, sh, { 1: cy(I, 3), 2: bx(St, 3), 3: cy(I, 4) });
  for (let x = 6; x < 26; x++) { img.px(x, 9, x < 9 || x > 22 ? img.get(x, 9) : E.deep[0]); }
  for (let x = 7; x < 25; x++) if (img.a(x, 8)) img.px(x, 8, x % 4 < 2 ? DT[1] : EA0());
  for (let i = 0; i <= 10; i++) { const a = Math.sin(i / 10 * Math.PI); img.px(4 + i * 2.4 | 0, 6 - Math.round(a * 5), I[i > 5 ? 4 : 3]); }
  for (let y = 12; y < 22; y += 1) if (y % 5 < 2) img.px(10 + (y % 3), y, E.deep[1]); rust(img, 8, 11, 12, 10, 6);
  for (let x = 6; x < 26; x++) if (x % 4 < 3 && img.a(x, 10)) img.px(x, 10, E.earth[2]);
  moss(img, 2, 9, 21, 25, 1, 3, 0.5); return done(img); }
const EA0 = () => E.earth[2];

export const ITEMS = [
  { k: 'fallen_voussoir', title: 'Fallen arch voussoir, chisel-marked and mossed', at: 'floor', paint: fallenVoussoir },
  { k: 'column_drum', title: 'Fluted column drum with a chipped edge', at: 'floor', paint: columnDrum },
  { k: 'mallet_and_wedges', title: "Caulker's mallet and chisel left on a stone block", at: 'floor', paint: malletAndWedges },
  { k: 'hand_windlass', title: 'Hand windlass on two oak posts, rope wound on the drum', at: 'floor', paint: handWindlass },
  { k: 'flotsam_tangle', title: 'Tangle of sticks, weed and a split plank left by the flood', at: 'floor', paint: flotsamTangle },
  { k: 'weed_stone', title: 'Boulder trailing slimed weed', at: 'floor', paint: weedStone },
  { k: 'clay_pipe_stack', title: 'Clay drain pipes stacked end-on and chocked', at: 'floor', paint: clayPipeStack },
  { k: 'bailiff_stool', title: "Water bailiff's three-legged stool with a tin cup", at: 'floor', paint: bailiffStool },
  { k: 'boat_ribs', title: 'Ribs and keel of a rotted boat in the silt', at: 'floor', paint: boatRibs },
  { k: 'pitch_kettle', title: 'Cold iron pitch kettle on two stones, tar-crusted', at: 'floor', paint: pitchKettle },
];
