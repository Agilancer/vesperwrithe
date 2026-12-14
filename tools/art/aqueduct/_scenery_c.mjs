// Aqueduct scenery C (floor 3): chain, lantern, staff, lime, silt, pipe, planks, jar, valve, sandbags.
import { Img, Shape, render, idx, hash, E, St, DP, GR, LF, WA, IC, WD, BK, I, RS, DT, RG, GB, MB, WX, BZ, VG, FL, HR, HP, Z, OL, done, bx, cy, cH, ba, fl, mk, moss, mossBlob, bead, water, tide, ashlar, postV, beamH, oak, rod, ringF, rivets, blade, rust, cord, thread, lime } from './_scenery_kit.mjs';

// a pillow-shaped bag: filled ellipse banded top to bottom, lit on the upper right
function pillow(img, cx, cy0, rx, ry, R, b, seed = 1) {
  for (let y = Math.floor(cy0 - ry); y <= Math.ceil(cy0 + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy0) / ry; if (u * u + v * v > 1) continue;
    let t = b + (v < -0.45 ? 2 : v < 0 ? 1 : v < 0.55 ? 0 : -1) + (u > 0.55 ? 1 : u < -0.6 ? -1 : 0); if (hash(Math.floor((x + 3) / 4), y >> 1, seed) > 0.9) t -= 1; img.px(x, y, idx(R, t)); } }

function anchorChainHeap() { const img = new Img(40, 22);
  for (let y = 0; y < 22; y++) for (let x = 0; x < 40; x++) { const u = (x + 0.5 - 20) / 19.5, v = (y + 0.5 - 21) / 17; if (v > 0 || u * u + v * v > 1) continue; img.px(x, y, I[1]); }
  const links = []; for (let k = 0; k < 34; k++) { const t = hash(k, 3, 1), x = 3 + Math.floor(hash(k, 4, 2) * 32), top = 21 - Math.sqrt(Math.max(0, 1 - ((x - 20) / 19.5) ** 2)) * 17; links.push([x, Math.round(top + 1 + hash(k, 5, 3) * (21 - top - 3)), k % 2]); }
  links.sort((a, b) => a[1] - b[1]).reverse();
  for (const [x, y, o] of links.reverse().reverse()) { const w = o ? 5 : 3, h = o ? 3 : 5;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const edge = i === 0 || j === 0 || i === w - 1 || j === h - 1; if (!edge) continue; const rs = hash(x + i, y + j, 6) > 0.55; img.px(x + i, y + j, (j === 0 || i === w - 1) ? (rs ? RS[2] : I[4]) : (rs ? RS[1] : I[2])); } }
  for (let x = 2; x < 38; x++) if (img.a(x, 21)) img.px(x, 21, I[0]); rust(img, 14, 6, 9, 8, 4); return done(img); }

function stoneLantern() { const img = new Img(24, 42), sh = new Shape(24, 42);
  sh.rect(2, 30, 20, 12, 1); sh.rect(0, 38, 24, 4, 2); sh.rect(1, 29, 22, 2, 3);
  render(img, sh, { 1: bx(St, 3), 2: bx(St, 3), 3: bx(St, 4) });
  // the lantern: iron base, four bars round a dark glass, a flame core, a conical cap and a ring
  for (let x = 6; x < 18; x++) { img.px(x, 28, I[x > 12 ? 4 : 3]); img.px(x, 27, I[2]); }
  for (let y = 14; y < 27; y++) { img.px(6, y, I[3]); img.px(17, y, I[4]); img.px(11, y, I[2]); img.px(12, y, I[3]); for (let x = 7; x < 17; x++) if (x !== 11 && x !== 12) img.px(x, y, E.deep[y < 18 ? 2 : 1]); }
  for (let y = 19; y < 26; y++) for (let x = 8; x < 16; x++) { if (x === 11 || x === 12) continue; const d = Math.hypot(x - 11.5, y - 23); if (d < 2.2) img.px(x, y, FL[3]); else if (d < 3.4) img.px(x, y, FL[2]); else if (d < 4.6) img.px(x, y, FL[1]); }
  for (let x = 5; x < 19; x++) { img.px(x, 13, I[x > 12 ? 5 : 4]); img.px(x, 14, I[2]); }
  for (let j = 0; j < 5; j++) for (let x = 7 + j; x < 17 - j; x++) img.px(x, 12 - j, I[j === 0 ? 4 : x > 12 ? 4 : 3]);
  ringF(img, 12, 5, 3, I, 3, 1); img.px(12, 8, I[4]);
  moss(img, 1, 22, 28, 31, 2, 5); tide(img, 0, 23, 38); for (let y = 31; y < 38; y++) if (y % 6 < 3) img.px(21, y, GR[2]);
  return { img: done(img), flames: [[11, 22]] }; }

function gaugeStaff() { const img = new Img(16, 66), sh = new Shape(16, 66);
  sh.rect(2, 52, 12, 14, 1); sh.rect(0, 62, 16, 4, 1); render(img, sh, { 1: bx(St, 3) });
  for (let y = 2; y < 54; y++) for (let x = 5; x < 11; x++) { const band = Math.floor((y - 2) / 4) % 2, e = x === 5 ? -1 : x === 10 ? 1 : 0; img.px(x, y, band ? idx(WX, 1 + (e > 0 ? 1 : 0) - (e < 0 ? 1 : 0)) : idx(E.earth, 2 + e)); }
  for (let y = 2; y < 54; y += 20) for (let x = 5; x < 11; x++) img.px(x, y, x === 10 ? WX[2] : E.earth[1]);
  for (let y = 36; y < 54; y++) for (let x = 5; x < 11; x++) if (img.a(x, y)) img.px(x, y, y < 38 ? img.get(x, y) : y % 4 < 2 ? GR[2] : E.earth[0]);
  for (let x = 5; x < 11; x++) { img.px(x, 1, I[4]); img.px(x, 0, I[3]); }
  img.px(7, 0, I[5]); for (let x = 4; x < 12; x++) { img.px(x, 50, I[x > 8 ? 4 : 3]); img.px(x, 51, I[1]); }
  moss(img, 0, 15, 50, 55, 1, 4); tide(img, 0, 15, 58); return done(img); }

function limeLump() { const img = new Img(32, 34), sh = new Shape(32, 34);
  sh.poly([[3, 33], [8, 18], [12, 10], [15, 14], [19, 33]], 1); sh.poly([[14, 33], [18, 22], [22, 20], [26, 24], [30, 33]], 2); sh.poly([[0, 33], [3, 28], [8, 28], [10, 33]], 3);
  render(img, sh, { 1: cy(MB, 5, { tone: (i, y) => ((y >> 2) % 2 ? 0 : -1) }), 2: cy(MB, 4, { tone: (i, y) => ((y >> 2) % 2 ? -1 : 0) }), 3: cy(MB, 4) });
  for (let y = 14; y < 33; y += 4) for (let x = 3; x < 31; x++) if (img.a(x, y) && img.a(x, y - 1)) { const c = img.get(x, y); if (hash(x, y, 2) > 0.2) img.px(x, y, St[4]); }
  bead(img, 12, 2); bead(img, 12, 6); for (let y = 8; y < 11; y++) img.px(12, y, MB[6]);
  tide(img, 0, 31, 28); for (let x = 0; x < 31; x++) if (img.a(x, 33)) img.px(x, 33, St[2]); return done(img); }

function siltFan() { const img = new Img(50, 16);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 50; x++) { const u = (x + 0.5 - 25) / 24.5, v = (y + 0.5 - 15.5) / 12; if (v > 0.05 || u * u + v * v > 1) continue; const l = u * 0.4 - v * 0.5; img.px(x, y, idx(DT, 2 + (l > 0.45 ? 2 : l > 0.15 ? 1 : l > -0.2 ? 0 : -1))); }
  for (const [x, y, w] of [[8, 13, 7], [20, 12, 9], [32, 13, 8], [13, 9, 6], [26, 8, 8], [36, 10, 5], [22, 5, 5]]) for (let i = 0; i < w; i++) { img.px(x + i, y, DT[1]); img.px(x + i, y - 1, DT[4]); }
  for (const [x, y] of [[9, 7], [30, 6], [40, 12]]) { img.px(x, y, St[4]); img.px(x + 1, y, St[3]); img.px(x, y + 1, St[2]); img.px(x + 1, y + 1, St[2]); }
  for (let x = 2; x < 48; x++) if (img.a(x, 15)) img.px(x, 15, x % 11 < 6 ? IC[2] : IC[1]); for (let x = 6; x < 44; x++) if (x % 13 < 4 && img.a(x, 14)) img.px(x, 14, IC[3]); return done(img); }

function pipeSection() { const img = new Img(46, 22), sh = new Shape(46, 22);
  sh.rect(12, 6, 32, 11, 1); sh.rect(2, 3, 12, 17, 2); sh.poly([[40, 6], [46, 8], [44, 11], [46, 14], [42, 17]], 1); sh.poly([[6, 20], [14, 20], [10, 22]], 3); sh.poly([[32, 22], [40, 22], [38, 17], [34, 17]], 3);
  render(img, sh, { 1: cH(I, 3), 2: cH(I, 3, { side: 1 }), 3: bx(St, 3) });
  for (let y = 3; y < 20; y++) { img.px(12, y, I[1]); img.px(13, y, I[4 - (y > 14 ? 1 : 0)]); } for (const x of [4, 9]) for (let y = 4; y < 19; y++) if (img.a(x, y)) img.px(x, y, I[x === 4 ? 2 : 4]);
  for (let y = 7; y < 16; y++) img.px(43, y, E.deep[0]); rust(img, 18, 7, 12, 9, 2); rust(img, 5, 12, 6, 6, 3); lime(img, 24, 40, 5, 8, 4);
  for (const x of [20, 29]) for (let y = 6; y < 17; y++) img.px(x, y, I[1]); bead(img, 34, 18); return done(img); }

function plankStack() { const img = new Img(46, 28);
  for (let r = 0; r < 5; r++) { const y = 4 + r * 4, x0 = 2 + (r * 7) % 5, x1 = 42 - (r * 11) % 6; oak(img, x0, y, x1 - x0, 3, 2, { vert: false, bs: 3, seed: r + 2 });
    for (let x = x0; x < x1; x++) { img.px(x, y, WD[r === 0 ? 4 : 3]); img.px(x, y + 2, WD[1]); } for (let j = 0; j < 3; j++) img.px(x0, y + j, WD[5 - j]); }
  for (const x of [8, 22, 36]) for (let r = 0; r < 4; r++) { img.rect(x, 7 + r * 4, 3, 1, E.deep[0]); }
  for (let y = 24; y < 28; y++) for (let x = 3; x < 42; x++) if (!img.a(x, y)) img.px(x, y, y === 24 ? WD[1] : DT[y === 25 ? 2 : 1]);
  for (let x = 4; x < 40; x++) if (x % 8 < 4) img.px(x, 23, GR[2]); moss(img, 2, 40, 3, 8, 1, 5, 0.5); for (let x = 3; x < 41; x++) if (img.a(x, 19)) img.px(x, 19, dnWet(img.get(x, 19)));
  return done(img); }
const dnWet = (c) => c;

function amphora() { const img = new Img(28, 46), sh = new Shape(28, 46);
  sh.turn(13, [[2, 4], [4, 6], [7, 3.5], [12, 5], [18, 9], [26, 10], [34, 7], [40, 3.5], [43, 2]], 1); sh.curve([[8, 8], [3, 8], [2, 16], [5, 21]], 2, 2); sh.curve([[19, 8], [24, 8], [25, 16], [21, 21]], 2, 2);
  render(img, sh, { 1: cy(HR, 3, { tone: (i, y) => (y > 26 ? -1 : 0) }), 2: cy(HR, 3) });
  for (const y of [15, 16, 22]) for (let x = 0; x < 28; x++) if (img.a(x, y) && sh.get(x, y) === 1) img.px(x, y, y === 15 ? HR[5] : HR[1]); lime(img, 6, 22, 24, 34, 3);
  for (let y = 2; y < 4; y++) for (let x = 9; x < 18; x++) if (img.a(x, y)) img.px(x, y, HR[5]); for (let x = 10; x < 17; x++) img.px(x, 4, E.deep[1]);
  for (let y = 36; y < 46; y++) for (let x = 0; x < 28; x++) { const e = Math.abs(x - 13) / 14 + (45 - y) / 9; if (e < 1) img.px(x, y, y < 38 ? DT[3] : y < 42 ? DT[2] : DT[1]); }
  for (let x = 6; x < 20; x++) if (x % 5 < 3) img.px(x, 37, DT[4]); return done(img); }

function valveStub() { const img = new Img(36, 40), sh = new Shape(36, 40);
  sh.rect(5, 18, 12, 22, 1); sh.rect(2, 36, 18, 4, 2); sh.rect(3, 15, 16, 4, 2); sh.rect(7, 8, 8, 8, 3); sh.rect(10, 1, 2, 8, 4); sh.rect(17, 25, 16, 8, 1); sh.rect(30, 22, 5, 14, 2);
  render(img, sh, { 1: cy(I, 3), 2: bx(I, 3), 3: cy(BZ, 3), 4: cy(BZ, 4) });
  for (let x = 0; x < 20; x++) { if (img.a(x, 1)) {} } for (let x = 3; x < 19; x++) { img.px(x, 1, VG[2]); }
  for (let x = 2; x < 20; x++) { img.px(x, 1, x > 8 && x < 15 ? 0 : img.get(x, 1)); } for (let x = 4; x <= 17; x++) { img.px(x, 0, x > 11 ? VG[2] : VG[1]); img.px(x, 1, x > 11 ? BZ[4] : BZ[3]); img.px(x, 2, BZ[2]); }
  img.px(3, 0, VG[0]); img.px(18, 0, VG[0]);
  for (let y = 9; y < 16; y++) if (img.a(11, y)) img.px(10, y, VG[1]);
  for (let y = 19; y < 36; y += 1) img.px(9, y, y % 6 < 3 ? RS[1] : I[2]); rust(img, 18, 25, 12, 8, 5); lime(img, 6, 18, 18, 36, 5);
  bead(img, 33, 35); for (let y = 36; y < 40; y++) img.px(33, y, IC[3]); thread(img, 33, 30, 35, { w: 1, seg: 4, gap: 1 });
  return done(img); }

function sandbagStack() { const img = new Img(46, 30);
  const rows = [[4, 12.5, 6.5, 23, 0], [3, 12.5, 6.5, 23, 1], [2, 12, 6, 23, 2]];
  const lay = [[[6, 25], [18, 25], [30, 25], [41, 26]], [[12, 19], [24, 18], [35, 19]], [[18, 12], [30, 12]]];
  lay.forEach((row, r) => row.forEach(([x, y], k) => { pillow(img, x, y, 7, 3.7, RG, 2 + (r === 0 ? 0 : 0), r * 5 + k); }));
  for (const [x, y] of [[6, 25], [18, 25], [30, 25], [41, 26], [12, 19], [24, 18], [35, 19], [18, 12], [30, 12]]) { for (let i = -6; i <= 6; i++) if (img.a(x + i, y + 3)) img.px(x + i, y + 3, RG[0]); img.px(x - 1, y - 1, RG[1]); img.px(x - 1, y, RG[1]); }
  moss(img, 14, 36, 6, 24, 1, 2, 0.5); for (let x = 2; x < 44; x++) if (img.a(x, 28)) img.px(x, 28, DT[1]);
  for (let x = 4; x < 44; x++) if (x % 9 < 3 && img.a(x, 27)) img.px(x, 27, GR[2]); return done(img); }

export const ITEMS = [
  { k: 'anchor_chain_heap', title: 'Rusted anchor chain in a heap of links', at: 'floor', paint: anchorChainHeap },
  { k: 'stone_lantern', title: 'Iron lantern with a lit wick set on a stone block', at: 'floor', paint: stoneLantern },
  { k: 'gauge_staff', title: 'Tide-gauge staff banded black and chalk, set in a stone footing', at: 'floor', paint: gaugeStaff },
  { k: 'lime_lump', title: 'Lumps of lime crust grown up from a drip', at: 'floor', paint: limeLump },
  { k: 'silt_fan', title: 'Fan of silt spread from a drain mouth, ripple-marked', at: 'floor', paint: siltFan },
  { k: 'pipe_section', title: 'Spare socketed iron pipe section on two chocks', at: 'floor', paint: pipeSection },
  { k: 'plank_stack', title: 'Stack of black-oak sluice planks with stickers between', at: 'floor', paint: plankStack },
  { k: 'silted_amphora', title: 'Two-handled clay jar silted up to the belly', at: 'floor', paint: amphora },
  { k: 'valve_stub', title: 'Cast-iron pipe stub with a bronze handwheel valve and a side spout', at: 'floor', paint: valveStub },
  { k: 'sandbag_stack', title: 'Pyramid of sandbags stacked against the flood', at: 'floor', paint: sandbagStack },
];
