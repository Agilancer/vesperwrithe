// light fixtures: see the roster in _extras_a.mjs. Flames are the game's: each piece gives the points where they stand.
import { Img, Shape, render, ST, DP, GR, LF, MS, IC, WX, MB, EA, IR, RS, BK, BZ, VG, WD, FL, hash, idx, block, run, runV, done, mk, bx, cy, cH, ba } from './_extras_kit.mjs';
import { E } from './_extras_kit.mjs';
const GD = E.gold;

const link = (img, x, y0, y1) => { for (let y = y0; y < y1; y++) { const k = (y - y0) % 4; if (k < 2) { img.px(x, y, IR[4]); img.px(x + 1, y, IR[2]); } else img.px(x + (k === 2 ? 0 : 1), y, IR[5 - (k === 3 ? 1 : 0)]); } };
const lineC = (img, x0, y0, x1, y1, A, B) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let s = 0; s <= n; s++) img.px(Math.round(x0 + (x1 - x0) * s / n), Math.round(y0 + (y1 - y0) * s / n), (s >> 1) & 1 ? A : B); };

function cresset() {
  const W = 26, H = 56, img = new Img(W, H), sh = new Shape(W, H), cx = 13;
  sh.turn(cx, [[10, 10], [12, 10], [14, 8.5], [19, 7], [24, 4.5], [27, 2]], 1);
  sh.rect(11, 27, 4, 22, 2); sh.rect(8, 27, 10, 2, 3); sh.rect(9, 21, 8, 2, 3);
  render(img, sh, { 1: cy(IR, 3), 2: cy(IR, 3), 3: bx(IR, 3, { hi: 2 }) });
  // staves of the basket: straps with the live coals showing between them
  for (let y = 14; y < 27; y++) { const hw = [8.5, 8, 8, 7.7, 7.4, 7, 6.7, 6.2, 5.6, 5.1, 4.5, 3.8, 3][y - 14] ?? 2; for (let x = Math.ceil(cx - hw); x < cx + hw; x++) { const k = (x - 5) % 4; if (!img.a(x, y)) continue; if (k === 1 || k === 2) img.px(x, y, k === 1 ? FL[0] : (y % 5 === 0 ? FL[1] : FL[0])); } }
  for (let x = 4; x < 22; x++) { img.px(x, 10, IR[5]); img.px(x, 11, IR[4]); }
  img.px(3, 10, IR[3]); img.px(22, 10, IR[4]); img.px(3, 11, IR[2]); img.px(22, 11, IR[3]);
  // the fuel heaped above the rim: pitch-black logs and red coals
  for (let x = 6; x < 20; x++) { const h = 3 - Math.floor(Math.abs(x - 13) / 3); for (let j = 0; j < h; j++) img.px(x, 9 - j, j === h - 1 ? (x % 3 ? FL[0] : FL[1]) : BK[1]); }
  for (const [x, y] of [[9, 7], [10, 7], [15, 6], [16, 6], [12, 6]]) img.px(x, y, FL[0]); for (const [x, y] of [[11, 7], [14, 6]]) img.px(x, y, FL[1]);
  // tripod legs
  for (const [x1, c] of [[3, IR[3]], [23, IR[4]]]) { const sx = x1 < 13 ? 12 : 14; for (let k = 0; k < 12; k++) { const x = Math.round(sx + (x1 - sx) * k / 11), y = 43 + k; img.px(x, y, c); img.px(x + (x1 < 13 ? 1 : -1), y, x1 < 13 ? IR[2] : IR[5]); } img.px(x1, 55, IR[2]); img.px(x1 + 1, 55, IR[2]); img.px(x1 - 1, 55, IR[2]); }
  for (let y = 49; y < 56; y++) { img.px(12, y, IR[3]); img.px(13, y, IR[4]); img.px(14, y, IR[5]); }
  for (let x = 11; x < 16; x++) img.px(x, 55, IR[1]);
  for (let y = 31; y < 41; y += 3) img.px(14, y, RS[0]); for (const y of [17, 14]) { img.px(8 + (y & 3), y - 6, ST[1]); }
  for (let y = 24; y < 40; y++) if (hash(y, 3, 4) > 0.8) img.px(11, y, RS[0]);
  return { img: done(img), flames: [[13, 6]] }; }

function lampChain() {
  const W = 24, H = 56, img = new Img(W, H), sh = new Shape(W, H);
  sh.turn(12, [[34, 9], [36, 9.5], [38, 9], [41, 7.5], [44, 5], [46, 2.5], [47, 1]], 1);
  render(img, sh, { 1: cy(BZ, 2) });
  for (let x = 10; x < 15; x++) { img.px(x, 0, IR[3]); img.px(x, 1, IR[4]); } for (let x = 9; x < 16; x++) img.px(x, 2, IR[2]);
  link(img, 12, 3, 22);
  for (const [x, y, c] of [[10, 23, IR[4]], [11, 22, IR[5]], [12, 22, IR[5]], [13, 22, IR[4]], [14, 23, IR[3]], [10, 24, IR[3]], [14, 24, IR[2]], [11, 25, IR[2]], [13, 25, IR[2]], [12, 25, IR[1]]]) img.px(x, y, c);
  lineC(img, 11, 25, 3, 35, IR[4], IR[3]); lineC(img, 13, 25, 21, 35, IR[5], IR[4]); lineC(img, 12, 26, 12, 34, IR[4], IR[3]);
  for (const x of [2, 3, 4]) img.px(x, 35, IR[3]); for (const x of [20, 21, 22]) img.px(x, 35, IR[4]);
  for (let x = 3; x < 22; x++) { img.px(x, 33 + 0, 0); }
  for (let x = 2; x < 23; x++) { img.px(x, 34, BZ[x > 14 ? 5 : 4]); img.px(x, 35, BZ[x > 14 ? 4 : 3]); }
  // the spout and its wick, left; verdigris on the belly
  for (const [x, y, c] of [[0, 36, BZ[3]], [1, 36, BZ[4]], [0, 35, BZ[3]], [1, 35, BZ[5]], [2, 36, BZ[3]], [0, 37, BZ[2]], [1, 37, BZ[2]]]) img.px(x, y, c);
  img.px(0, 34, IR[1]); img.px(0, 33, IR[1]);
  for (let y = 39; y < 48; y++) for (let x = 6; x < 18; x++) if (img.a(x, y) && hash(x >> 1, y >> 1, 9) > 0.5 - (y - 39) * 0.03) img.px(x, y, VG[(x > 12 ? 2 : 1)]);
  for (const [x, y] of [[8, 38], [9, 38], [8, 37], [15, 38], [16, 38]]) img.px(x, y, VG[1]);
  for (let j = 0; j < 3; j++) img.px(12, 48 + j, j === 2 ? IC[5] : VG[2]);
  return { img: done(img), flames: [[0, 32]] }; }

function lanternPole() {
  const W = 24, H = 108, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(14, 18, 4, 80, 1); sh.rect(12, 98, 8, 2, 2); sh.rect(9, 100, 14, 8, 3);
  render(img, sh, { 1: cy(WD, 2), 2: bx(IR, 3, { hi: 2 }), 3: bx(ST, 3, { hi: 2 }) });
  for (let y = 100; y < 108; y++) if (y % 4 === 2) for (let x = 9; x < 23; x++) img.px(x, y, ST[1]);
  vv(img);
  for (const y of [28, 62, 88]) for (let x = 13; x < 19; x++) { img.px(x, y, IR[5]); img.px(x, y + 1, IR[3]); img.px(x, y + 2, IR[1]); }
  for (let y = 22; y < 96; y += 6) img.px(15, y, WD[1]);
  // the crook: up out of the post, over, and a hook above the lantern
  for (let i = 0; i < 3; i++) { img.px(14, 17 - i, IR[4]); img.px(15, 17 - i, IR[5]); img.px(16, 17 - i, IR[3]); }
  for (let x = 6; x < 17; x++) { const y = x > 13 ? 14 + (x - 13) : 14; img.px(x, y - 0, IR[5]); img.px(x, y + 1, IR[4]); if (x > 13) img.px(x, y + 2, IR[3]); }
  for (let x = 6; x < 14; x++) img.px(x, 16, IR[2]);
  img.px(5, 14, IR[4]); img.px(5, 15, IR[3]); img.px(5, 16, IR[2]); img.px(6, 17, IR[3]); img.px(6, 18, IR[4]);
  for (const [x, y] of [[8, 17], [9, 16], [10, 15]]) {}
  // brace from post to crook
  lineC(img, 14, 31, 9, 17, IR[3], IR[2]);
  // the lantern: cap, four iron posts, amber panes, a pan
  const lx = 1, ly = 19;
  for (let x = 0; x < 12; x++) { const c = x > 6 ? IR[5] : IR[4]; img.px(lx + x, ly + 2, c); img.px(lx + x, ly + 3, IR[3]); }
  for (let x = 2; x < 10; x++) { img.px(lx + x, ly + 1, IR[5]); } for (let x = 4; x < 8; x++) img.px(lx + x, ly, IR[4]);
  for (let y = ly + 4; y < ly + 17; y++) { for (let x = 1; x < 11; x++) img.px(lx + x, y, x < 6 ? GD[1] : GD[2]); for (const x of [0, 5, 11]) img.px(lx + x, y, x === 11 ? IR[4] : IR[3]); img.px(lx + 1, y, IR[2]); }
  for (let y = ly + 5; y < ly + 8; y++) for (let x = 7; x < 10; x++) img.px(lx + x, y, GD[3]);
  for (let x = 0; x < 12; x++) { img.px(lx + x, ly + 17, IR[3]); img.px(lx + x, ly + 18, x > 6 ? IR[4] : IR[2]); }
  for (let x = 2; x < 10; x++) img.px(lx + x, ly + 19, IR[2]);
  for (let y = 24; y < 34; y++) if (y % 3 === 0) img.px(15, y, RS[0]);
  return { img: done(img), flames: [[7, 33]] }; }
const vv = () => {};

function torchBracket() {
  const W = 18, H = 36, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(9, 9, 3, 25, 1); sh.ell(10.5, 8, 4.2, 5.5, 2);
  render(img, sh, { 1: cy(WD, 2), 2: ba(EA, 3) });
  // wrap bands of cord and a drip of pitch on the head
  for (const y of [5, 8, 11]) for (let x = 7; x < 15; x++) if (img.a(x, y)) img.px(x, y, (x + y) % 2 ? BK[1] : BK[2]);
  for (let x = 8; x < 14; x++) if (img.a(x, 3)) img.px(x, 3, EA[1]);
  img.px(12, 6, EA[5]); img.px(13, 6, EA[4]); img.px(12, 7, EA[4]);
  for (let j = 0; j < 4; j++) img.px(9, 14 + j, BK[0]); img.px(9, 18, BK[1]);
  // wall plate with two rivets, the arm, the clamp ring and the brace
  for (let y = 12; y < 34; y++) { img.px(0, y, IR[2]); img.px(1, y, IR[3]); img.px(2, y, IR[4]); img.px(3, y, IR[5]); }
  for (let x = 0; x < 4; x++) { img.px(x, 11, IR[4]); img.px(x, 34, IR[1]); }
  for (const y of [15, 29]) { img.px(1, y, IR[5]); img.px(2, y, IR[3]); img.px(1, y + 1, IR[1]); }
  // the arm runs from the plate into a clamp ring that closes round the shaft, with a bolt through it
  for (let x = 4; x < 9; x++) { img.px(x, 22, IR[5]); img.px(x, 23, IR[4]); img.px(x, 24, IR[2]); }
  for (let y = 21; y < 27; y++) { img.px(8, y, y === 21 ? IR[5] : IR[3]); img.px(12, y, y === 21 ? IR[5] : IR[4]); }
  for (let x = 8; x < 13; x++) { img.px(x, 21, IR[5]); img.px(x, 26, IR[2]); }
  for (let x = 9; x < 12; x++) { img.px(x, 22, IR[4]); img.px(x, 25, IR[3]); }
  img.px(13, 23, IR[5]); img.px(13, 24, IR[3]); img.px(10, 23, IR[5]); img.px(11, 23, IR[1]);
  lineC(img, 3, 31, 9, 27, IR[3], IR[2]); for (let x = 4; x < 9; x++) img.px(x, 27, IR[1]);
  return { img: done(img), flames: [[10, 3]] }; }

function glowWeed() {
  const W = 26, H = 34, img = new Img(W, H);
  // a stone it grows on
  for (let y = 24; y < 34; y++) for (let x = 0; x < 26; x++) { const u = (x + 0.5 - 13) / 13.5, top = 24 + Math.round(3 * (u * u)); if (y < top) continue; img.px(x, y, y === top ? ST[5] : y < top + 3 ? (x > 14 ? ST[4] : ST[3]) : ST[2]); }
  for (let x = 6; x < 20; x++) if (hash(x >> 1, 3, 6) > 0.4) img.px(x, 31, ST[1]);
  const frond = (pts, w, bulb) => { for (let i = 0; i + 1 < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); for (let k = 0; k < w; k++) img.px(x + k, y, k === w - 1 ? GR[3] : LF[3]); } }
    const [bx0, by0] = pts[pts.length - 1];
    for (let j = -bulb; j <= bulb; j++) for (let i = -bulb; i <= bulb; i++) { const d = Math.hypot(i + 0.2, j + 0.2); if (d > bulb + 0.4) continue; img.px(bx0 + i, by0 + j, d > bulb - 0.6 ? IC[3] : IC[4]); }
    img.px(bx0 + 1, by0 - 1, IC[6]); img.px(bx0, by0 - 1, IC[5]); img.px(bx0 + 1, by0, IC[5]); };
  frond([[10, 28], [9, 22], [6, 15], [5, 9]], 2, 2); frond([[13, 28], [13, 20], [15, 12], [14, 5]], 2, 2); frond([[16, 28], [18, 22], [21, 16], [20, 11]], 2, 2);
  frond([[8, 28], [4, 25], [2, 20]], 1, 1); frond([[18, 28], [22, 26], [24, 22]], 1, 1); frond([[12, 28], [11, 17], [10, 14]], 1, 1);
  for (const [x, y] of [[9, 20], [15, 15], [19, 20], [6, 13]]) { img.px(x, y, IC[4]); img.px(x + 1, y, IC[3]); img.px(x, y + 1, IC[3]); }
  const o = done(img); return { img: o, flames: [] }; }

const BAY = [[0, 1], [1, 0], [0, 0.5]];
function moonShaft() {
  const W = 46, H = 96, img = new Img(W, H), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  // the grate: a slab with a hole across which iron bars run
  for (let y = 0; y < 8; y++) for (let x = 16; x < 46; x++) img.px(x, y, y < 2 ? ST[4] : y > 5 ? ST[2] : ST[3]);
  for (let y = 1; y < 8; y++) for (let x = 22; x < 38; x++) img.px(x, y, DP[0]);
  for (const x of [24, 28, 32, 36]) for (let y = 1; y < 8; y++) img.px(x, y, y === 1 ? IR[5] : IR[3]);
  for (let x = 22; x < 38; x++) { img.px(x, 4, IR[4]); img.px(x, 5, IR[2]); }
  for (let x = 16; x < 46; x += 9) for (let y = 2; y < 6; y++) img.px(x, y, ST[2]);
  // the shaft of moon: sheared down to the left, thinner and fainter the farther it falls, a dithered haze
  for (let y = 8; y < 96; y++) { const t = (y - 8) / 88, x0 = 22 - 0.34 * (y - 8), x1 = 38 - 0.34 * (y - 8) - 4 * t;
    for (let x = Math.floor(x0); x <= Math.ceil(x1); x++) { if (x < 0) continue; const u = (x + 0.5 - x0) / (x1 - x0 + 1), edge = Math.min(u, 1 - u) * 2, dens = Math.min(1, edge * 2.2) * (0.95 - 0.8 * t);
      if (dens > (B[((y & 3) << 2) | (x & 3)] + 0.5) / 16) img.px(x, y, dens > 0.62 ? MS[2] : MS[1]); } }
  for (const [x, y] of [[20, 26], [14, 44], [18, 52], [9, 68], [15, 36]]) { img.px(x, y, IC[3]); img.px(x + 1, y, IC[2]); }
  return { img, flames: [] }; }

export const ITEMS_E = [
  { k: 'cresset_basket', title: 'an iron cresset basket of coals on a tripod', at: 'floor', layer: 'back', paint: cresset },
  { k: 'lamp_chain', title: 'a bronze oil lamp hung on three chains', at: 'ceil', layer: 'back', paint: lampChain },
  { k: 'lantern_pole', title: 'a lantern hung from the crook of an oak pole', at: 'floor', layer: 'back', paint: lanternPole },
  { k: 'torch_bracket', title: 'a pitch torch in an iron wall bracket', at: 'wall', layer: 'back', paint: torchBracket },
  { k: 'glow_weed', title: 'a cluster of glow-weed bladders on a stone', at: 'floor', layer: 'back', paint: glowWeed },
  { k: 'moon_shaft', title: 'a shaft of moonlight falling through a grate', at: 'ceil', layer: 'back', paint: moonShaft },
];
