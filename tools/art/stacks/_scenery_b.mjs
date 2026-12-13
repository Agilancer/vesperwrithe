// Stacks scenery B: globes, stools, ladders, stands, benches, bins and a cask.
import { Img, Shape, render, idx, hash, E, Z, Wd, I, OL, done, block, bx, cy, cH, ba, rod, ringF, postV, beamH, rivets, hoop, OAK, BRS, BKS, spine1, bookRow, flatStack, brassH, globe, bandAt, CP } from './_scenery_kit.mjs';

function globeFloor() { const img = new Img(44, 74), sh = new Shape(44, 74), cx = 22;
  sh.turn(cx, [[38, 2], [42, 2.5], [48, 2], [50, 3.5], [54, 2.5], [58, 2.5], [60, 4]], 1);                        // the turned stem and its knops
  sh.poly([[20, 58], [5, 72], [2, 74], [8, 74], [21, 63]], 2); sh.poly([[24, 58], [39, 72], [42, 74], [36, 74], [23, 63]], 2);   // two splayed legs of the tripod
  sh.turn(cx, [[58, 2], [64, 3], [72, 4]], 3);
  render(img, sh, { 1: cy(OAK, 3), 2: cy(OAK, 3, { hi: 0 }), 3: cy(OAK, 3) });
  globe(img, cx, 22, 15);
  ringF(img, cx, 22, 18, BRS, 4, 2);                                                                              // the brass meridian ring
  for (let y = 4; y < 42; y++) { const dx = Math.round(Math.sqrt(Math.max(0, 18 * 18 - (y - 22) ** 2))); }
  img.px(cx - 1, 3, BRS[6]); img.px(cx, 3, BRS[6]); img.px(cx - 1, 40, BRS[3]); img.px(cx, 40, BRS[4]);
  // the wooden horizon ring seen edge-on, crossing the stem, graduated with ticks
  block(img, 4, 44, 36, 4, OAK, 4); for (let x = 6; x < 38; x += 3) img.px(x, 46, OAK[2]); img.hline(4, 39, 44, OAK[5]); for (let x = 7; x < 38; x += 6) img.px(x, 45, BRS[5]);
  img.rect(cx - 3, 49, 7, 2, OAK[2]); return done(img); }
function globeCelestial() { const img = new Img(40, 70), sh = new Shape(40, 70), cx = 20;
  sh.rect(11, 62, 18, 4, 1); sh.rect(8, 66, 24, 4, 2); sh.turn(cx, [[38, 3], [40, 4.5], [44, 3.5], [58, 4.5], [62, 6]], 3);
  render(img, sh, { 1: bx(OAK, 3), 2: bx(OAK, 4), 3: cy(OAK, 3) });
  // the night-blue sphere on a brass cup of four struts, a tilted hour ring, a few ink-gold stars and the ecliptic
  globe(img, cx, 22, 16, { sea: [E.sky, 2], land: [], land2: E.sky });
  for (let a = -0.9; a < 0.9; a += 0.05) { const x = cx + Math.round(Math.sin(a) * 15), y = 22 + Math.round(Math.sin(a * 1.0 + 0.35) * -5 + 2); if (img.a(x, y)) img.px(x, y, BRS[4]); }
  for (const [x, y] of [[14, 14], [24, 11], [27, 22], [12, 26], [20, 30], [17, 19], [29, 28]]) { img.px(x, y, E.gold[3]); if ((x + y) % 2) { img.px(x + 1, y, E.gold[2]); img.px(x, y + 1, E.gold[2]); } }
  ringF(img, cx, 22, 19, BRS, 4, 2); for (let y = 22; y < 40; y++) { img.px(cx - 2 - (y - 22) * 0.2, y, BRS[3]); }
  for (const x of [cx - 9, cx + 8]) { rod(img, x, 38, x + (x < cx ? 5 : -5), 38, BRS, 4, 2); }
  brassH(img, cx - 9, cx + 9, 36, 2); img.rect(cx - 3, 38, 7, 2, BRS[4]);
  return done(img); }
function stepStool() { const img = new Img(42, 38), sh = new Shape(42, 38);
  sh.poly([[2, 4], [14, 4], [14, 14], [24, 14], [24, 24], [36, 24], [36, 36], [32, 36], [32, 30], [8, 30], [8, 36], [4, 36], [4, 30], [2, 30]], 1);
  render(img, sh, { 1: bx(OAK, 3, { hi: 1 }) });
  // leather laid on each tread with a brass nosing, a hand-hole cut through the side, turned feet
  for (const [x, y, w] of [[2, 4, 12], [14, 14, 10], [24, 24, 12]]) { img.hline(x, x + w - 1, y, idx(E.hall, 5)); img.hline(x, x + w - 1, y + 1, idx(E.hall, 3)); img.hline(x, x + w - 1, y + 2, idx(Z.boot, 1)); for (let i = 2; i < w - 1; i += 4) img.px(x + i, y + 1, BRS[5]); }
  img.rect(15, 18, 7, 5, OAK[0]); img.hline(15, 21, 18, OAK[1]); img.rect(5, 12, 6, 12, OAK[2]); img.vline(5, 12, 23, OAK[1]); img.hline(5, 10, 12, OAK[4]);
  img.rect(10, 30, 22, 2, OAK[1]); img.hline(10, 31, 30, OAK[3]); return done(img); }
const HP5 = (t) => idx(E.hall, t);
function stepLadder() { const img = new Img(46, 70), sh = new Shape(46, 70);
  sh.poly([[14, 10], [18, 10], [8, 68], [4, 68]], 1); sh.poly([[24, 10], [28, 10], [42, 68], [38, 68]], 1);   // front rail and the rear leg splay from the platform
  sh.rect(7, 8, 24, 4, 2); sh.rect(30, 12, 3, 6, 3);
  render(img, sh, { 1: bx(OAK, 3, { hi: 1 }), 2: bx(OAK, 4), 3: bx(OAK, 3) });
  // three treads between the front rails (side view: slim), a hinge and a stay
  for (const y of [22, 37, 52]) { const xl = Math.round(14 - (y - 10) * 0.1034) - 1, xr = Math.round(18 - (y - 10) * 0.1034); img.hline(xl - 2, xr + 6, y, OAK[5]); img.hline(xl - 2, xr + 6, y + 1, OAK[4]); img.hline(xl - 2, xr + 6, y + 2, OAK[2]); }
  rod(img, 14, 36, 32, 20, I, 3, 1); img.rect(21, 7, 5, 2, BRS[5]);
  img.px(30, 9, BRS[6]); img.rect(25, 58, 10, 1, OAK[2]); rod(img, 10, 62, 40, 62, OAK, 3, 2); return done(img); }
function atlasStand() { const img = new Img(48, 52), sh = new Shape(48, 52);
  sh.poly([[1, 10], [41, 2], [43, 6], [3, 14]], 1); sh.rect(2, 14, 4, 36, 2); sh.rect(36, 6, 4, 4, 2); sh.poly([[36, 10], [47, 50], [43, 50], [34, 10]], 2); sh.rect(2, 36, 36, 2, 3); sh.rect(0, 48, 8, 4, 4); sh.rect(30, 48, 18, 4, 4);
  render(img, sh, { 1: bx(OAK, 4), 2: cy(OAK, 3), 3: bx(OAK, 3), 4: bx(OAK, 2) });
  // a great atlas lies open on the tilted tray: pages with a coast and a rhumb line
  for (let i = 0; i < 16; i++) { img.vline(5 + i, 2 + Math.round(-i * 0.19) + 1 + 2, 9 + Math.round(-i * 0.19), E.wax[1 + (i > 12 ? 0 : 0)]); }
  for (let i = 0; i < 16; i++) { img.vline(21 + i, 2 - Math.round(i * 0.19) + 1, 9 - Math.round(i * 0.19) - 3 + 3, E.wax[2]); }
  for (const [x, y] of [[8, 7], [9, 6], [10, 6], [11, 5], [24, 6], [25, 5], [26, 4], [27, 4]]) img.px(x, y, E.hall[3]); img.vline(20, 1, 9, E.earth[2]); img.line(30, 8, 36, 3, E.sky[5]);
  img.hline(1, 43, 10 - 0, OAK[1]); img.hline(2, 4, 11, OAK[5]); return done(img); }
function readingBench() { const img = new Img(66, 52), sh = new Shape(66, 52);
  sh.rect(2, 22, 62, 4, 1); sh.rect(4, 26, 6, 24, 2); sh.rect(56, 26, 6, 24, 2); sh.rect(10, 38, 46, 2, 3); sh.rect(2, 48, 10, 4, 3); sh.rect(54, 48, 10, 4, 3);
  sh.rect(3, 4, 4, 18, 2); sh.rect(59, 4, 4, 18, 2); sh.rect(7, 5, 52, 4, 1); for (const x of [14, 26, 38, 50]) sh.rect(x, 9, 3, 13, 3);
  render(img, sh, { 1: bx(OAK, 4), 2: cy(OAK, 3), 3: bx(OAK, 3) });
  // a pad of worn plum leather on the seat, tacked with brass; pierced ends
  img.rect(8, 19, 50, 3, idx(CP, 1)); img.hline(8, 57, 19, idx(CP, 3)); for (let x = 10; x < 56; x += 5) img.px(x, 21, BRS[5]);
  for (const x of [6, 56]) { img.rect(x, 30, 4, 6, OAK[0]); img.px(x + 1, 31, OAK[1]); } img.px(5, 4, OAK[5]); img.px(61, 4, OAK[5]); return done(img); }
function roundStool() { const img = new Img(28, 30), sh = new Shape(28, 30);
  sh.ell(14, 6, 13, 5, 1); sh.rect(5, 10, 4, 18, 2); sh.rect(19, 10, 4, 18, 2); sh.rect(12, 11, 4, 14, 2); sh.rect(5, 21, 18, 2, 3); sh.rect(3, 27, 6, 3, 3); sh.rect(19, 27, 6, 3, 3);
  render(img, sh, { 1: ba(Z.boot, 3), 2: cy(OAK, 3), 3: bx(OAK, 2) });
  img.hline(4, 24, 9, idx(Z.boot, 1)); for (let x = 5; x < 24; x += 4) img.px(x, 9, BRS[5]); for (let y = 4; y < 8; y++) img.px(21, y, idx(Z.boot, 4)); return done(img); }
function mapBin() { const img = new Img(34, 56), sh = new Shape(34, 56);
  sh.poly([[5, 24], [29, 24], [27, 54], [7, 54]], 1); render(img, sh, { 1: cy(OAK, 3, { tone: (x) => (x % 5 === 0 ? -1 : 0) }) });
  hoop(img, 28, 5, 29, I, 3, 2); hoop(img, 48, 7, 28, I, 3, 2); img.hline(5, 28, 24, OAK[5]); img.hline(6, 27, 25, OAK[1]);
  // tubes and rolls standing in it, heads at three heights, tied with tape and sealed
  for (const [x, top, w, t] of [[8, 6, 5, 4], [14, 2, 4, 3], [19, 9, 5, 4], [24, 12, 4, 3], [11, 14, 3, 3]]) { for (let y = top; y < 26; y++) for (let i = 0; i < w; i++) img.px(x + i, y, E.wax[i === w - 1 ? 1 : i === 0 ? 0 : 1 + (y % 11 === 0 ? 0 : 0)]);
    img.hline(x, x + w - 1, top, E.wax[2]); img.hline(x, x + w - 1, top + 1, E.wax[0]); img.px(x + 1, top, E.earth[3]); img.px(x + 2, top, E.earth[3]); img.hline(x, x + w - 1, top + 5 + t, idx(E.carpet, 2)); }
  img.px(17, 6, E.carpet[3]); img.px(18, 6, E.carpet[3]); img.px(17, 7, E.carpet[2]); return done(img); }
function inkCask() { const img = new Img(48, 46), sh = new Shape(48, 46);
  sh.poly([[4, 12], [10, 6], [34, 6], [40, 12], [40, 26], [34, 32], [10, 32], [4, 26]], 1); sh.poly([[8, 32], [2, 44], [6, 44], [14, 32]], 2); sh.poly([[34, 32], [42, 44], [46, 44], [40, 32]], 2); sh.rect(4, 40, 42, 2, 3);
  render(img, sh, { 1: { R: OAK, b: 3, mode: 'cylH' }, 2: bx(OAK, 3), 3: bx(OAK, 2) });
  for (const x of [11, 33]) for (let y = 6; y < 33; y++) img.px(x, y, I[y % 6 < 3 ? 3 : 2]); for (const x of [12, 34]) for (let y = 7; y < 32; y++) if (img.a(x, y)) img.px(x, y, I[4]);
  // the tap at the foot of the belly, a drip pan, an ink-black stain running down the staves
  img.rect(40, 24, 5, 2, BRS[4]); img.px(44, 26, BRS[5]); img.px(45, 26, BRS[3]); img.vline(44, 27, 30, BRS[4]); img.rect(38, 33, 9, 2, I[3]); img.hline(38, 46, 33, I[5]);
  for (let y = 24; y < 33; y++) { img.px(41, y + 2, E.sky[0]); } img.rect(41, 31, 3, 2, E.sky[0]);
  img.rect(17, 14, 8, 8, E.wax[1]); img.hline(17, 24, 14, E.wax[2]); img.vline(24, 15, 21, E.wax[0]); for (let y = 16; y < 21; y += 2) img.hline(18, 22, y, E.earth[3]);
  img.px(21, 6, OAK[0]); img.px(22, 6, OAK[0]); return done(img); }
function wasteBasket() { const img = new Img(28, 30); const sh = new Shape(28, 30);
  sh.poly([[3, 12], [25, 12], [22, 29], [6, 29]], 1); render(img, sh, { 1: cy(E.bronze, 3) });
  for (let y = 14; y < 29; y += 2) for (let x = 3; x < 26; x++) if (img.a(x, y)) img.px(x, y, E.earth[((x >> 1) + (y >> 1)) % 2 ? 3 : 4]); img.hline(3, 24, 12, E.bronze[5]); img.hline(4, 24, 13, E.earth[2]);
  for (const [x, y, r] of [[8, 9, 4], [14, 6, 5], [20, 9, 4], [11, 4, 3]]) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r) img.px(x + i, y + j, E.wax[i > 0 && j < 1 ? 2 : j > r - 2 || i < -1 ? 0 : 1]);
  img.line(6, 7, 9, 9, E.wax[0]); img.line(14, 4, 16, 8, E.wax[0]); img.px(18, 7, E.earth[3]); img.px(19, 7, E.earth[3]); return done(img); }
export const ITEMS = [
  { k: 'globe_floor', title: 'Terrestrial globe in a brass meridian ring on a turned tripod', at: 'floor', paint: globeFloor },
  { k: 'globe_celestial', title: 'Celestial globe on a brass cup and oak column', at: 'floor', paint: globeCelestial },
  { k: 'step_stool', title: 'Three-tread library step stool, leather treads', at: 'floor', paint: stepStool },
  { k: 'step_ladder', title: 'A-frame library step ladder with a hinged stay', at: 'floor', paint: stepLadder },
  { k: 'atlas_stand', title: 'Tilted atlas stand with a huge open atlas', at: 'floor', paint: atlasStand },
  { k: 'reading_bench', title: 'Settle bench with a plum leather pad', at: 'floor', paint: readingBench },
  { k: 'round_stool', title: 'Round leather stool on turned legs', at: 'floor', paint: roundStool },
  { k: 'map_bin', title: 'Hooped oak bin of rolled maps', at: 'floor', paint: mapBin },
  { k: 'ink_cask', title: 'Ink cask on a trestle with a brass tap', at: 'floor', paint: inkCask },
  { k: 'waste_basket', title: 'Wicker basket of crumpled drafts', at: 'floor', paint: wasteBasket },
];
