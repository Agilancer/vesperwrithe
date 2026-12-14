// Aqueduct scenery B (floor 2): stone stumps, driftwood, silt, still water, a statue.
import { Img, Shape, render, idx, hash, E, St, DP, GR, LF, WA, IC, WD, BK, I, RS, DT, RG, GB, MB, WX, BZ, VG, HP, Z, OL, done, bx, cy, cH, ba, fl, mk, moss, mossBlob, bead, water, tide, ashlar, postV, beamH, oak, rod, ringF, rivets, blade, rust, cord, thread, lime } from './_scenery_kit.mjs';

function mooringStub() { const img = new Img(26, 34), sh = new Shape(26, 34);
  sh.rect(5, 6, 16, 26, 1); sh.rect(3, 28, 20, 6, 2); sh.rect(6, 4, 14, 3, 3);
  render(img, sh, { 1: cy(St, 3), 2: bx(St, 3), 3: cy(St, 4) });
  for (let j = 0; j < 4; j++) for (let x = 5; x < 21; x++) if (img.a(x, 9 + j * 2)) img.px(x, 9 + j * 2, j % 2 ? GB[x > 14 ? 2 : 1] : St[1]);
  for (const y of [13, 14]) for (let x = 5; x < 21; x++) if (hash(x >> 1, y, 2) > 0.3) img.px(x, y, GB[y === 13 ? 3 : 1]);
  ringF(img, 13, 21, 4, I, 3, 1); img.rect(12, 16, 3, 2, I[2]);
  tide(img, 3, 22, 25); moss(img, 6, 19, 3, 8, 2, 6); for (let y = 8; y < 24; y++) { if (y % 7 < 4) img.px(9, y, GR[2]); }
  for (let x = 3; x < 23; x++) img.px(x, 33, St[1]);
  return done(img); }

function driftwoodLog() { const img = new Img(50, 22), sh = new Shape(50, 22);
  sh.poly([[5, 8], [46, 6], [48, 11], [46, 18], [5, 19], [3, 13]], 1); sh.ell(5, 13, 3, 6, 2); sh.rect(16, 3, 3, 5, 3); sh.rect(33, 1, 2, 6, 3); sh.rect(34, 19, 8, 2, 4);
  render(img, sh, { 1: cH(BK, 3, { tone: (i, y, li) => (hash(li >> 3, y >> 1, 4) > 0.82 ? -1 : 0) }), 2: fl(WD, 4), 3: cy(BK, 2), 4: bx(DT, 2) });
  for (const [r, c] of [[1, 2], [3, 3]]) for (let a = 0; a < 14; a++) img.px(Math.round(5 + Math.cos(a) * r * 0.9), Math.round(13 + Math.sin(a) * r * 1.9), WD[c]);
  for (let x = 8; x < 46; x += 1) if (img.a(x, 18) && x % 9 < 6) img.px(x, 18, BK[1]);
  for (let x = 20; x < 30; x++) img.px(x, 12, BK[2]); for (let x = 36; x < 44; x++) img.px(x, 14, BK[2]); for (let x = 9; x < 14; x++) img.px(x, 9, BK[5]);
  for (let x = 17; x < 24; x++) { img.px(x, 20, GR[2]); } img.px(24, 21, GR[2]);
  return done(img); }

function drownedBarrel() { const img = new Img(34, 34), sh = new Shape(34, 34);
  sh.turn(15, [[10, 11], [16, 13], [30, 13]], 1); sh.rect(3, 4, 4, 6, 2); sh.rect(8, 1, 4, 9, 2); sh.rect(22, 6, 4, 4, 2); sh.rect(27, 8, 3, 3, 2);
  render(img, sh, { 1: cy(WD, 2, { tone: (i, y, li) => (li % 5 === 4 ? -1 : 0) }), 2: cy(WD, 3) });
  for (let y = 10; y < 12; y++) for (let x = 3; x < 31; x++) if (!img.a(x, y) && x > 6 && x < 27 && x !== 12) img.px(x, y, E.deep[0]);
  for (const y of [14, 25]) for (let x = 3; x < 28; x++) if (img.a(x, y)) { img.px(x, y, RS[x > 16 ? 2 : 1]); img.px(x, y + 1, I[1]); }
  for (let y = 12; y < 30; y++) if (img.a(4, y) && y % 6 < 3) img.px(4, y, GR[2]); moss(img, 8, 11, 0, 4, 1, 3);
  for (let y = 24; y < 34; y++) for (let x = 0; x < 34; x++) { const e = Math.abs(x - 16) / 17 + (33 - y) / 10; if (e < 1.05 && !(y === 33 && false)) img.px(x, y, y < 26 ? DT[3] : y < 29 ? DT[2] : DT[1]); }
  for (let x = 6; x < 26; x++) if (x % 7 < 4) img.px(x, 26, DT[4]); for (let j = 0; j < 8; j++) img.px(27, 12 + j, GR[2 + (j < 3 ? 1 : 0)]); img.px(28, 18, GR[2]); img.px(28, 19, GR[2]);
  return done(img); }

function mudHeap() { const img = new Img(40, 18);
  for (let y = 0; y < 18; y++) for (let x = 0; x < 40; x++) { const u = (x + 0.5 - 20) / 19.5, v = (y + 0.5 - 17) / 15; if (v > 0 || u * u + v * v > 1) continue; const nz = Math.sqrt(1 - u * u - v * v), l = u * 0.5 - v * 0.55 + nz * 0.6; img.px(x, y, idx(DT, 2 + (l > 0.8 ? 2 : l > 0.45 ? 1 : l > 0.1 ? 0 : -1))); }
  for (const [x, y, w] of [[8, 13, 6], [17, 10, 7], [24, 14, 8], [12, 8, 4], [28, 11, 4]]) for (let i = 0; i < w; i++) { img.px(x + i, y, DT[1]); img.px(x + i, y - 1, DT[4]); }
  for (const x of [6, 28, 33]) { for (let j = 0; j < 5; j++) { img.px(x, 12 + (x > 20 ? 1 : 0) - j + 0, GR[3]); img.px(x + 1, 13 - j + (x > 20 ? 1 : 0), GR[4]); } }
  for (let x = 2; x < 38; x++) img.px(x, 17, DT[1]); return done(img); }

function snailShells() { const img = new Img(30, 16), sh = new Shape(30, 16);
  sh.poly([[1, 15], [3, 11], [27, 10], [29, 15]], 1); render(img, sh, { 1: bx(St, 3) });
  for (const [cx, cb, r, d] of [[7, 10, 3.5, 1], [16, 9, 4.5, -1], [24, 8, 3, 1]]) {
    for (let y = -6; y <= 0; y++) for (let x = -6; x <= 6; x++) { const u = x / r, v = (y + r * 0.2) / r; if (u * u + v * v > 1) continue; const l = u * 0.5 * d - v * 0.5; img.px(cx + x, cb + y, idx(WX, l > 0.2 ? 1 : 0)); }
    for (let a = 0; a < 12; a++) { const ang = a * 0.9, rr = a * r * 0.07 + 0.3; img.px(Math.round(cx + Math.cos(ang) * rr * d), Math.round(cb - r * 0.8 + Math.sin(ang) * rr), E.earth[3]); }
    for (let i = 0; i < 4; i++) img.px(cx + d * (Math.round(r) + 1 + i), cb + (i > 2 ? 0 : 0), Z.fleshB[2]); img.px(cx + d * (Math.round(r) + 4), cb - 1, Z.fleshB[3]); }
  for (let x = 3; x < 27; x += 5) img.px(x, 12, GR[3]); return done(img); }

function lilyPool() { const img = new Img(52, 20);
  for (let x = 0; x < 6; x++) for (let y = 4; y < 20; y++) { img.px(x, y, St[y === 4 ? 5 : x === 5 ? 4 : 3]); img.px(51 - x, y, St[y === 4 ? 5 : x === 5 ? 2 : 3]); }
  for (let x = 6; x < 46; x++) for (let y = 7; y < 20; y++) { const j = y - 7; img.px(x, y, j === 0 ? IC[1] : j < 2 ? IC[2] : j < 10 ? ((j + (x >> 4)) % 3 === 0 ? IC[2] : IC[1]) : WA[2]); }
  for (const [x, w, y] of [[10, 6, 7], [22, 4, 8], [33, 7, 7], [14, 3, 11], [28, 5, 12], [38, 4, 10]]) for (let i = 0; i < w; i++) img.px(x + i, y, IC[3]);
  for (const [x, w] of [[12, 7], [26, 6], [36, 8]]) { for (let i = 0; i < w; i++) { img.px(x + i, 6, GR[i > w - 3 ? 4 : 3]); if (i > 0 && i < w - 1) img.px(x + i, 7, GR[2]); } }
  for (const x of [15, 29]) { img.px(x, 5, MB[6]); img.px(x + 1, 5, MB[7]); img.px(x, 4, MB[5]); img.px(x + 1, 6, GR[3]); }
  for (let x = 1; x < 5; x++) for (let y = 6; y < 20; y++) if (y % 8 < 3 && hash(x, y, 2) > 0.3) img.px(x, y, GR[2]); moss(img, 0, 5, 3, 8, 2, 8); moss(img, 46, 51, 3, 8, 2, 3);
  for (let y = 7; y < 20; y++) { img.px(6, y, St[1]); img.px(45, y, St[2]); }
  return done(img); }

function frogOnStone() { const img = new Img(26, 18), sh = new Shape(26, 18);
  sh.ell(13, 14, 12, 5, 1); sh.rect(1, 15, 24, 3, 1); sh.ell(12, 8, 5, 3.5, 2); sh.ell(17, 10, 3, 2.5, 2); sh.ell(8, 11, 3, 2, 2); sh.rect(7, 12, 5, 2, 2);
  render(img, sh, { 1: ba(St, 3), 2: ba(GR, 3) });
  img.px(12, 5, GR[5]); img.px(13, 5, GR[5]); img.px(15, 5, GR[5]); img.px(12, 6, WX[2]); img.px(15, 6, WX[2]); img.px(13, 6, E.deep[0]);
  for (let x = 9; x < 17; x++) if (img.a(x, 9)) img.px(x, 9, GR[2]); for (let x = 7; x < 12; x++) if (img.a(x, 13)) img.px(x, 13, GR[2]);
  moss(img, 2, 8, 9, 15, 1, 4); tide(img, 1, 24, 16); return done(img); }

function cormorantPost() { const img = new Img(34, 60), sh = new Shape(34, 60);
  sh.rect(10, 36, 14, 24, 1); sh.rect(8, 33, 18, 4, 2);
  // the bird: a bronze cormorant on the post head, wings half spread to dry, a hooked beak
  sh.ell(17, 24, 5, 9, 3); sh.poly([[12, 18], [4, 22], [1, 32], [6, 36], [11, 30]], 4); sh.poly([[22, 18], [30, 22], [33, 32], [28, 36], [23, 30]], 4);
  sh.poly([[14, 31], [11, 38], [17, 34]], 3); sh.curve([[19, 18], [21, 12], [18, 8], [20, 5]], 5, 3); sh.ell(21, 5, 3, 2.5, 3); sh.poly([[23, 4], [28, 5], [27, 8], [25, 6]], 6);
  render(img, sh, { 1: cy(St, 3), 2: bx(St, 5), 3: cy(BZ, 3), 4: cy(BZ, 2), 5: cy(BZ, 3), 6: bx(BZ, 4) });
  for (const [x0, y0, x1, y1] of [[10, 22, 4, 30], [24, 22, 30, 30]]) for (let i = 0; i <= 8; i++) { const x = Math.round(x0 + (x1 - x0) * i / 8), y = Math.round(y0 + (y1 - y0) * i / 8); if (img.a(x, y)) img.px(x, y, BZ[1]); if (img.a(x, y + 3)) img.px(x, y + 3, BZ[1]); }
  for (let y = 16; y < 30; y += 2) for (let x = 14; x < 20; x++) if (img.a(x, y) && x > 16) img.px(x, y, VG[1 + (y % 4 ? 0 : 1)]);
  for (let x = 4; x < 31; x++) { if (img.a(x, 19) && x % 3 < 2) img.px(x, 19, VG[2]); } img.px(22, 4, WX[2]); img.px(23, 4, BZ[1]);
  for (let y = 40; y < 56; y++) for (let x = 10; x < 24; x++) if (img.a(x, y) && (y % 8 === 5)) img.px(x, y, GB[x > 16 ? 3 : 2]);
  ringF(img, 17, 46, 3, I, 3, 1); moss(img, 8, 25, 32, 37, 2, 3, 0.6); tide(img, 8, 25, 52); for (let y = 36; y < 52; y++) if (y % 9 < 4) img.px(11, y, GR[2]);
  for (let x = 6; x < 28; x++) if (img.a(x, 59)) img.px(x, 59, St[1]); return done(img); }

function sluiceBoard() { const img = new Img(38, 42), sh = new Shape(38, 42);
  sh.rect(1, 2, 8, 40, 1); sh.rect(29, 2, 8, 40, 1); sh.rect(0, 0, 10, 3, 2); sh.rect(28, 0, 10, 3, 2);
  render(img, sh, { 1: bx(St, 3), 2: bx(St, 4) });
  oak(img, 9, 20, 20, 5, 2, { vert: false, bs: 5, seed: 2 }); oak(img, 9, 25, 20, 5, 2, { vert: false, bs: 5, seed: 5 }); oak(img, 9, 30, 20, 5, 1, { vert: false, bs: 5, seed: 7 }); oak(img, 9, 35, 20, 7, 1, { vert: false, bs: 7, seed: 9 });
  for (let x = 9; x < 29; x++) img.px(x, 20, WD[4]);
  for (let y = 3; y < 42; y++) { img.px(9, y, y > 19 ? I[1] : St[1]); img.px(28, y, St[1]); }
  for (const y of [22, 33]) for (let x = 10; x < 28; x++) if (x % 9 === 3) { img.px(x, y, I[4]); img.px(x + 1, y + 1, I[1]); }
  for (let y = 3; y < 20; y++) { img.px(29 + 0, y, y % 6 < 4 ? St[3] : St[2]); }
  for (let y = 20; y < 42; y++) img.px(8, y, y % 9 < 5 ? GR[2] : St[2]);
  thread(img, 22, 14, 19, { w: 2, seg: 5, gap: 1 }); for (let x = 20; x < 25; x++) img.px(x, 20, IC[4]);
  moss(img, 1, 8, 2, 8, 2, 3); tide(img, 1, 8, 28); tide(img, 29, 36, 28);
  return done(img); }

function toppledCairn() { const img = new Img(42, 26), sh = new Shape(42, 26);
  const S = [[7, 21, 6, 4], [14, 22, 5, 3.5], [22, 20, 7, 5], [33, 22, 5, 3.5], [10, 15, 4.5, 3.5], [8, 10, 3.5, 3], [28, 16, 4, 3]];
  S.forEach(([x, y, rx, ry], i) => sh.ell(x, y, rx, ry, 1 + (i % 3)));
  render(img, sh, { 1: ba(St, 3), 2: ba(St, 4), 3: ba(St, 2) });
  moss(img, 4, 14, 5, 14, 2, 2, 0.5); moss(img, 18, 30, 14, 18, 1, 6, 0.6);
  for (let x = 2; x < 40; x++) if (img.a(x, 25)) img.px(x, 25, St[1]); return done(img); }

export const ITEMS = [
  { k: 'mooring_stub', title: 'Stone mooring stub with an iron ring and hawser scars', at: 'floor', paint: mooringStub },
  { k: 'driftwood_log', title: 'Bleached driftwood log with snapped branch stubs', at: 'floor', paint: driftwoodLog },
  { k: 'drowned_barrel', title: 'Staved barrel half buried in silt, weed streaming off it', at: 'floor', paint: drownedBarrel },
  { k: 'mud_heap', title: 'Heap of dredged mud with sprouting reed stubs', at: 'floor', paint: mudHeap },
  { k: 'snail_shells', title: 'Three snails creeping across a flat stone', at: 'floor', paint: snailShells },
  { k: 'lily_pool', title: 'Kerbed shallow pool, banded water and lily pads', at: 'floor', paint: lilyPool },
  { k: 'frog_on_stone', title: 'Green frog sitting on a wet stone', at: 'floor', paint: frogOnStone },
  { k: 'cormorant_post', title: 'Bronze cormorant, greened, drying its wings on a stone mooring post', at: 'floor', paint: cormorantPost },
  { k: 'sluice_board', title: 'Stop-boards slotted between two stone posts, a thread spilling over', at: 'floor', paint: sluiceBoard },
  { k: 'toppled_cairn', title: 'Toppled cairn of river stones', at: 'floor', paint: toppledCairn },
];
