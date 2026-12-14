// light fixtures: see the roster in _extras_a.mjs. Each is { img, flames: [[x, y]] } (the game's flame stands at the point).
import { D, Img, Shape, render, ST, HL, DP, GR, WD, BK, IR, EA, FL, GD, BZ, WX, GL, hash, idx, hl, vl, rc, over, lineC, oak, peg, done, bx, cy, cH, ba } from './_extras_kit.mjs';

function streetLantern() {
  const img = new Img(26, 124), sh = new Shape(26, 124);
  sh.rect(11, 24, 4, 82, 1); sh.rect(8, 100, 10, 6, 2); sh.rect(6, 106, 14, 18, 3); sh.rect(8, 22, 10, 3, 2);
  render(img, sh, { 1: cy(IR, 3), 2: bx(IR, 3, { hi: 2 }), 3: bx(IR, 3, { hi: 2 }) });
  for (const y of [30, 62]) { rc(img, 9, y, 8, 3, IR[3]); hl(img, 9, y, 8, IR[5]); hl(img, 9, y + 2, 8, IR[1]); }
  for (let y = 108; y < 122; y++) { img.px(9, y, IR[2]); img.px(16, y, IR[4]); }
  hl(img, 6, 106, 14, IR[5]); hl(img, 6, 123, 14, IR[1]);
  // two scroll arms under the lantern
  for (let k = 0; k < 6; k++) { img.px(10 - k, 28 - Math.round(k * 0.9), IR[4]); img.px(16 + k, 28 - Math.round(k * 0.9), IR[5]); }
  rc(img, 3, 21, 2, 3, IR[3]); rc(img, 21, 21, 2, 3, IR[4]);
  // the lantern: bell-shaped cap, four glass faces, a pan
  for (let y = 0; y < 7; y++) { const w = [1, 2, 3, 4, 5.5, 6.5, 7][y]; for (let x = Math.round(13 - w); x < Math.round(13 + w); x++) img.px(x, 2 + y, IR[x >= 13 ? 5 : y > 4 ? 3 : 4]); }
  rc(img, 12, 0, 2, 3, IR[4]); img.px(12, 0, IR[5]);
  hl(img, 5, 9, 16, IR[5]); hl(img, 5, 10, 16, IR[2]);
  for (let y = 11; y < 20; y++) for (let x = 6; x < 20; x++) { const bar = x === 6 || x === 12 || x === 19; img.px(x, y, bar ? IR[3] : x > 14 ? FL[3] : x > 9 ? GD[4] : FL[2]); }
  for (let y = 11; y < 14; y++) for (let x = 14; x < 19; x++) img.px(x, y, GD[5]);
  rc(img, 5, 20, 16, 2, IR[3]); hl(img, 5, 20, 16, IR[5]);
  return { img: done(img), flames: [[13, 16]] }; }

function wallLantern() {
  const img = new Img(18, 30);
  rc(img, 0, 0, 4, 30, IR[3]); vl(img, 0, 0, 30, IR[2]); vl(img, 3, 0, 30, IR[5]); for (const y of [4, 24]) { img.px(1, y, IR[5]); img.px(2, y, IR[1]); }
  hl(img, 4, 3, 10, IR[5]); hl(img, 4, 4, 10, IR[3]); for (let k = 0; k < 6; k++) { img.px(4 + k, 18 - k * 2, IR[3]); img.px(4 + k, 19 - k * 2, IR[2]); }
  img.px(13, 4, IR[2]); rc(img, 14, 2, 2, 5, IR[4]);
  rc(img, 10, 5, 2, 3, IR[4]);
  for (let y = 0; y < 3; y++) { const w = 2 + y * 2; for (let x = 11 - w; x < 11 + w; x++) img.px(x, 8 + y, IR[x > 11 ? 5 : 3]); }
  for (let y = 11; y < 22; y++) for (let x = 7; x < 16; x++) img.px(x, y, x === 7 || x === 15 ? IR[3] : x === 11 ? IR[2] : x > 11 ? FL[3] : GD[3]);
  rc(img, 12, 11, 3, 3, GD[5]);
  rc(img, 6, 22, 10, 2, IR[3]); hl(img, 6, 22, 10, IR[5]); rc(img, 9, 24, 4, 2, IR[2]);
  return { img: done(img), flames: [[11, 17]] }; }

function windowGlow() {
  const img = new Img(24, 34);
  for (let y = 0; y < 34; y++) for (let x = 0; x < 24; x++) { const gx = x % 6, gy = y % 7; if (gx === 5 || gy === 6) { img.px(x, y, IR[2]); continue; }
    const d = Math.hypot((x - 12) / 12, (y - 22) / 18); img.px(x, y, d < 0.35 ? GD[5] : d < 0.62 ? FL[4] : d < 0.92 ? FL[3] : FL[2]); }
  rc(img, 17, 0, 2, 34, IR[3]); vl(img, 18, 0, 34, IR[4]);
  // inside: a shelf, a jug and a candle on it
  rc(img, 2, 28, 20, 2, WD[1]); hl(img, 2, 28, 20, WD[2]);
  rc(img, 4, 21, 5, 7, BK[1]); rc(img, 5, 19, 3, 2, BK[1]); hl(img, 5, 19, 3, BK[2]);
  rc(img, 12, 21, 3, 7, WX[1]); rc(img, 14, 21, 1, 7, WX[2]); rc(img, 11, 27, 5, 1, IR[3]);
  vl(img, 13, 19, 2, BK[0]);
  return { img: done(img, { only: () => false }), flames: [[13, 18]] }; }

function forgeGlow() {
  const img = new Img(44, 46);
  for (let y = 0; y < 46; y++) for (let x = 0; x < 44; x++) { const c = Math.floor(y / 4), j = y % 4, i = (x + (c % 2) * 5) % 10; let t = HL[2];
    if (j === 3 || i === 9) t = DP[1]; else if (j === 0) t = HL[3]; else if (hash(Math.floor((x + (c % 2) * 5) / 10), c, 4) > 0.75) t = HL[1]; img.px(x, y, t); }
  for (let y = 0; y < 8; y++) for (let x = 0; x < 44; x++) img.px(x, y, ST[y === 0 ? 5 : y === 7 ? 2 : 3]);
  for (const x of [11, 22, 33]) vl(img, x, 1, 6, ST[1]);
  // the hearth mouth, an arch, black inside, with the coal bed
  for (let y = 10; y < 40; y++) for (let x = 7; x < 37; x++) { const dy = y - 20, dx = x - 21.5; if (y < 20 && Math.hypot(dx, dy) > 15) continue; img.px(x, y, DP[0]); }
  for (let y = 10; y < 40; y++) for (let x = 6; x < 38; x++) if (!img.a(x, y) || img.get(x, y) !== DP[0]) continue;
  for (let y = 30; y < 40; y++) for (let x = 7; x < 37; x++) { const n = hash(x >> 1, y >> 1, 3), top = y < 32; img.px(x, y, top ? (n > 0.5 ? FL[2] : FL[1]) : n > 0.78 ? FL[3] : n > 0.4 ? FL[2] : n > 0.15 ? FL[1] : FL[0]); }
  for (let x = 9; x < 35; x++) { const h = Math.round(1.2 * hash(x >> 2, 5, 3)); img.px(x, 29 - h, FL[1]); if (h) img.px(x, 28, FL[0]); }
  // the arch's stone ring and the iron tuyere from the bellows
  for (let y = 5; y < 40; y++) for (let x = 3; x < 41; x++) { const dy = y - 20, dx = x - 21.5, r = Math.hypot(dx, dy); if (y < 20 && r >= 15.5 && r < 19.5) img.px(x, y, ST[dx > 0 && dy < 0 ? 5 : 4]); }
  for (let y = 20; y < 40; y++) { rc(img, 3, y, 4, 1, ST[y % 10 === 0 ? 1 : 4]); rc(img, 37, y, 4, 1, ST[y % 10 === 0 ? 1 : 5]); }
  rc(img, 32, 32, 12, 4, IR[3]); hl(img, 32, 32, 12, IR[5]); hl(img, 32, 35, 12, IR[1]); rc(img, 30, 31, 3, 6, IR[4]);
  rc(img, 3, 40, 38, 3, ST[3]); hl(img, 3, 40, 38, ST[6]); hl(img, 3, 42, 38, ST[1]);
  return { img: done(img), flames: [[16, 29], [25, 28], [30, 30]] }; }

function torchBracket() {
  const img = new Img(20, 40), sh = new Shape(20, 40);
  sh.rect(10, 9, 3, 28, 1); sh.ell(11.5, 7, 4.5, 6, 2);
  render(img, sh, { 1: cy(WD, 2), 2: ba(BK, 3) });
  for (const y of [5, 8, 11]) for (let x = 7; x < 16; x++) if (img.a(x, y)) img.px(x, y, (x + y) % 2 ? BK[1] : EA[1]);
  for (let x = 8; x < 15; x++) if (img.a(x, 2)) img.px(x, 2, EA[2]);
  for (let j = 0; j < 4; j++) img.px(10, 13 + j, BK[0]);
  // the plate with two nails, two arms to the ring and the socket that grip the shaft
  rc(img, 0, 14, 4, 24, IR[3]); vl(img, 0, 14, 24, IR[2]); vl(img, 3, 14, 24, IR[5]); for (const y of [17, 34]) { img.px(1, y, IR[5]); img.px(2, y, IR[1]); }
  for (const y of [21, 31]) { hl(img, 4, y, 4, IR[4]); hl(img, 4, y + 1, 4, IR[2]); }
  for (let y = 19; y < 25; y++) { img.px(8, y, y === 19 || y === 24 ? IR[5] : IR[3]); img.px(14, y, y === 19 || y === 24 ? IR[5] : IR[4]); }
  hl(img, 8, 19, 7, IR[5]); hl(img, 8, 24, 7, IR[2]);
  rc(img, 8, 29, 7, 5, IR[3]); hl(img, 8, 29, 7, IR[5]); hl(img, 8, 33, 7, IR[1]); rc(img, 14, 29, 1, 5, IR[4]);
  return { img: done(img), flames: [[11, 1]] }; }

function innLamp() {
  const img = new Img(24, 46), sh = new Shape(24, 46);
  sh.turn(12, [[9, 2], [11, 3], [14, 5], [17, 8], [19, 10], [20, 11]], 1);
  sh.rect(7, 32, 10, 4, 2); sh.ell(12, 40, 2.6, 3, 3);
  render(img, sh, { 1: cy(BZ, 4), 2: bx(BZ, 3, { hi: 2 }), 3: ba(BZ, 4) });
  for (let y = 0; y < 9; y++) { img.px(11, y, y % 3 === 0 ? IR[4] : IR[3]); img.px(12, y, y % 3 === 0 ? IR[2] : IR[5]); }
  hl(img, 3, 18, 18, BZ[2]); hl(img, 4, 19, 16, BZ[5]); hl(img, 2, 20, 20, BZ[1]);
  // the lamp: a glass chimney in iron ribs
  for (let y = 21; y < 32; y++) for (let x = 6; x < 18; x++) { const bar = x === 6 || x === 11 || x === 17; img.px(x, y, bar ? IR[3] : x > 13 ? FL[3] : x > 8 ? GD[3] : FL[2]); }
  rc(img, 13, 22, 3, 3, GD[5]);
  hl(img, 7, 36, 10, BZ[1]);
  // a small clapper bell at the foot, as the sign of the Tolling Bell
  for (let y = 38; y < 43; y++) for (let x = 10; x < 15; x++) { const w = y < 40 ? 1 : y < 42 ? 2 : 2.5; if (Math.abs(x + 0.5 - 12.5) < w) img.px(x, y, BZ[x > 12 ? 5 : 3]); }
  hl(img, 10, 43, 5, BZ[2]); rc(img, 12, 44, 2, 2, BZ[4]);
  return { img: done(img), flames: [[12, 27]] }; }

export const ITEMS_E = [
  D('street_lantern', 'Street lantern on an iron post with a ladder-bar and bell-shaped cap', 'floor', 26, 124, streetLantern),
  D('wall_lantern', 'Wall lantern on a plate bracket', 'wall', 18, 30, wallLantern),
  D('window_glow', 'Lit window panes with a shelf, jug and candle; mounts in a frame', 'wall', 24, 34, windowGlow),
  D('forge_glow', 'Forge mouth in sooted brick with the coal bed alight and the bellows pipe', 'wall', 44, 46, forgeGlow),
  D('torch_bracket', 'Pitch-wrapped torch held in an iron ring and socket on a wall plate', 'wall', 20, 40, torchBracket),
  D('inn_lamp_bell', 'Hanging inn lamp with a bronze bell hood and clapper', 'ceil', 24, 46, innLamp),
];
