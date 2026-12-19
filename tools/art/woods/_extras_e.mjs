// light fixtures, each { img, flames: [[x, y]] } (the game's flame stands at the point; nothing here is a baked glow bigger than a pane or a coal bed)
import { D, Img, E, idx, done, ST, DP, GR, WD, BK, IR, EA, FL, GD, GL, VG, WX, hash, blob, hl, vl, rc, over, lineC, hlog, fissures, mossCap, cylTone } from './_extras_kit.mjs';

const stone = (img, x, y, w, h, b = 3) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && (j === 0 || j === h - 1)) continue; img.px(x + i, y + j, ST[Math.max(1, Math.min(7, j === 0 ? b + 2 : i >= w - 2 ? b + 1 : j >= h - 2 ? b - 1 : i === 0 ? b - 1 : b))]); } };

const campfire = () => {                            // 42 x 28
  const img = new Img(42, 28);
  for (const [x, y, w, h] of [[4, 14, 8, 7], [14, 12, 7, 7], [24, 12, 8, 7], [32, 14, 8, 7]]) stone(img, x, y, w, h, 3);              // the far stones
  for (const [a, b] of [[[7, 22], [24, 5]], [[34, 22], [17, 6]]]) { for (let k = -2; k <= 2; k++) lineC(img, a[0], a[1] + k, b[0], b[1] + k, idx(BK, 2 + (k < 0 ? 2 : k > 1 ? -1 : 0) + (k === -2 ? 0 : 0))); }
  lineC(img, 7, 19, 24, 3, BK[4]); lineC(img, 34, 19, 17, 4, BK[3]);
  hlog(img, 11, 21, 20, 4, BK, 2, 5);                                                         // a third log lying across the front
  for (let x = 14; x < 28; x++) { const t = 20 - Math.round(2 * Math.sin(Math.PI * (x - 14) / 13)); for (let y = t; y < 21; y++) img.px(x, y, y === t ? FL[3] : y === t + 1 ? FL[2] : FL[1]); }    // the bed of coals
  for (const [x, y] of [[17, 18], [23, 17], [20, 19]]) { rc(img, x, y, 2, 2, FL[2]); img.px(x, y, FL[3]); }
  for (const x of [11, 29]) { rc(img, x, 20, 3, 5, FL[1]); img.px(x + 1, 21, FL[2]); }       // the log ends glowing
  for (const [x, y, w, h] of [[0, 20, 10, 8], [9, 23, 9, 5], [20, 23, 10, 5], [29, 20, 12, 8]]) stone(img, x, y, w, h, 3);        // the near stones
  hl(img, 1, 27, 40, EA[1]);
  return { img: done(img), flames: [[21, 14]] }; };

const hungLantern = () => {                         // 28 x 46, hangs from a bough stub
  const img = new Img(28, 46);
  hlog(img, 0, 0, 28, 6, BK, 3, 4); for (let j = 0; j < 6; j++) { over(img, 0, j, BK[1]); } rc(img, 1, 6, 4, 1, BK[0]);
  mossCap(img, 1, 26, 3, 1, 0.5);
  rc(img, 13, 5, 2, 4, IR[3]); hl(img, 12, 8, 4, IR[4]); img.px(12, 9, IR[3]); img.px(15, 9, IR[2]);           // an iron staple and the hook
  for (let y = 9; y < 20; y += 2) { rc(img, 13, y, 2, 1, IR[4]); vl(img, 14, y, 1, IR[2]); rc(img, 13, y + 1, 2, 1, 0); img.px(13, y + 1, IR[2]); img.px(14, y + 1, IR[3]); }
  rc(img, 12, 19, 4, 2, IR[3]); hl(img, 12, 19, 4, IR[5]);                                              // the ring
  for (let y = 0; y < 6; y++) { const w = 2 + y * 1.5; for (let x = Math.round(14 - w); x < Math.round(14 + w); x++) img.px(x, 21 + y, IR[x >= 14 ? 4 : 2 + (y > 3 ? 1 : 0)]); }   // the conical cap
  hl(img, 4, 27, 20, IR[5]); hl(img, 4, 28, 20, IR[2]);
  for (let y = 29; y < 41; y++) for (let x = 5; x < 23; x++) { const bar = x === 5 || x === 22 || x === 13 || x === 14; img.px(x, y, bar ? IR[2] : x > 18 ? FL[3] : x > 9 ? GD[3] : FL[2]); }
  rc(img, 15, 31, 3, 4, GD[4]);
  hl(img, 4, 41, 20, IR[4]); hl(img, 4, 42, 20, IR[2]); rc(img, 6, 43, 3, 2, IR[3]); rc(img, 19, 43, 3, 2, IR[3]);
  return { img: done(img), flames: [[14, 35]] }; };

const torchStake = () => {                          // 18 x 76
  const img = new Img(18, 76);
  for (let y = 18; y < 76; y++) { const w = y > 66 ? 5 - (y - 66) * 0 : 6; for (let x = 0; x < 6; x++) img.px(6 + x, y, idx(WD, 2 + cylTone((x + 0.5) / 6))); }
  fissures(img, 7, 20, 11, 70, 3, WD[1], 6, 4, 9);
  // the head: a bundle of rag and tow, wrapped with cord, black with pitch, charred at its top
  for (let y = 4; y < 19; y++) { const hw = y < 7 ? 3 + (y - 4) : 5; for (let x = 9 - hw; x < 9 + hw; x++) { const u = (x - (9 - hw) + 0.5) / (2 * hw); img.px(x, y, idx(BK, 1 + cylTone(u) + (hash(x, y >> 1, 4) > 0.8 ? 1 : 0))); } }
  for (const y of [8, 12, 16]) { rc(img, 4, y, 10, 2, WD[3]); hl(img, 4, y, 10, WD[4]); hl(img, 4, y + 1, 10, WD[1]); }
  hl(img, 5, 4, 8, FL[1]); hl(img, 6, 4, 4, FL[2]); hl(img, 7, 3, 3, FL[1]);                          // the glowing char at the top
  rc(img, 3, 18, 12, 3, IR[3]); hl(img, 3, 18, 12, IR[5]); hl(img, 3, 20, 12, IR[1]); rc(img, 2, 19, 1, 3, IR[2]); rc(img, 15, 19, 1, 3, IR[4]);   // the iron collar that holds it to the stake
  for (const [x, y, w, h] of [[1, 68, 7, 7], [9, 70, 8, 5], [5, 72, 9, 4]]) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && (j === 0 || j === h - 1)) continue; img.px(x + i, y + j, ST[j === 0 ? 5 : i > w * 0.65 ? 4 : j > h - 2 ? 2 : 3]); } }
  hl(img, 0, 75, 18, EA[2]);
  return { img: done(img), flames: [[9, 5]] }; };

const windowGlow = () => {                          // 36 x 42, a cabin window, one shutter hung open
  const img = new Img(36, 42), X0 = 10;
  rc(img, 0, 3, 8, 34, WD[2]); for (const x of [2, 5]) vl(img, x, 3, 34, WD[1]); vl(img, 7, 3, 34, WD[3]); vl(img, 0, 3, 34, WD[1]); for (const y of [7, 31]) { rc(img, 0, y, 8, 2, WD[3]); hl(img, 0, y, 8, WD[4]); }
  rc(img, X0 - 1, 0, 27, 4, WD[3]); hl(img, X0 - 1, 0, 27, WD[5]); hl(img, X0 - 1, 3, 27, WD[1]);                 // the head board
  rc(img, X0 - 1, 4, 3, 32, WD[2]); rc(img, X0 + 23, 4, 3, 32, WD[3]); vl(img, X0 - 1, 4, 32, WD[1]); vl(img, X0 + 25, 4, 32, WD[4]);
  for (let y = 4; y < 36; y++) for (let x = X0 + 2; x < X0 + 23; x++) { const dx = (x - X0 - 12.5) / 11, dy = (y - 20) / 16, d = Math.hypot(dx, dy); img.px(x, y, d < 0.3 ? GD[4] : d < 0.55 ? GD[3] : d < 0.82 ? FL[3] : d < 1.05 ? FL[2] : FL[1]); }
  for (const x of [X0 + 12, X0 + 13]) vl(img, x, 4, 32, IR[1]); hl(img, X0 + 2, 19, 21, IR[1]); hl(img, X0 + 2, 20, 21, IR[1]);       // lead cames
  rc(img, X0 + 5, 26, 5, 10, BK[0]); rc(img, X0 + 6, 24, 3, 2, BK[0]);                         // a jug on a shelf against the light
  rc(img, X0 + 14, 31, 6, 5, BK[0]); hl(img, X0 + 15, 30, 4, BK[0]);
  rc(img, X0 + 2, 36, 21, 2, BK[0]);
  rc(img, X0 - 3, 36, 31, 3, WD[3]); hl(img, X0 - 3, 36, 31, WD[5]); hl(img, X0 - 3, 38, 31, WD[1]); rc(img, X0 - 1, 39, 27, 2, WD[1]); hl(img, X0 - 1, 40, 27, WD[0]);
  return { img: done(img), flames: [[X0 + 12, 20]] }; };

const shrineCandle = () => {                        // 26 x 30
  const img = new Img(26, 30);
  for (const [x, y, w, h, b] of [[1, 20, 24, 10, 3], [3, 14, 20, 7, 3], [4, 10, 18, 5, 4]]) stone(img, x, y, w, h, b);
  for (let x = 3; x < 22; x += 5) hl(img, x, 20, 2, ST[1]);
  mossCap(img, 1, 24, 6, 2, 0.5);
  for (let j = 0; j < 5; j++) { const w = 10 - j * 1; hl(img, 12 - (w >> 1) + (j === 0 ? 0 : 0), 5 + j, w, j === 0 ? IR[5] : j > 3 ? IR[1] : IR[3]); } vl(img, 7, 5, 2, IR[4]); vl(img, 16, 5, 2, IR[4]);                  // the iron dish and its prick
  rc(img, 10, 1, 4, 5, WX[1]); vl(img, 13, 1, 5, WX[2]); vl(img, 10, 2, 4, WX[0]); img.px(11, 0, IR[1]); img.px(12, 0, IR[2]);            // a stub of tallow candle
  hl(img, 14, 7, 2, WX[1]); img.px(15, 8, WX[0]); img.px(9, 8, WX[0]);
  rc(img, 17, 9, 3, 2, EA[4]); hl(img, 17, 9, 3, EA[5]); rc(img, 19, 7, 2, 3, BK[4]);                                           // a hazel nut and a dried twig left as offerings
  return { img: done(img), flames: [[12, 0]] }; };

const wispStake = () => {                           // 22 x 62
  const img = new Img(22, 62);
  for (let y = 4; y < 62; y++) { const x0 = 3 + Math.round((62 - y) * 0.04); for (let x = 0; x < 5; x++) img.px(x0 + x, y, idx(WD, 2 + cylTone((x + 0.5) / 5))); }
  for (let y = 4; y < 62; y++) over(img, 3 + Math.round((62 - y) * 0.04), y, WD[1]);
  rc(img, 3, 2, 2, 3, WD[3]); rc(img, 6, 3, 2, 2, WD[4]);                                                  // a split top
  rc(img, 3, 6, 6, 3, WX[0]); hl(img, 3, 6, 6, WX[1]);                                                    // a reed lashing
  rc(img, 8, 9, 10, 3, IR[3]); hl(img, 8, 9, 10, IR[5]); hl(img, 8, 11, 10, IR[1]); rc(img, 17, 9, 2, 5, IR[3]);                // an iron arm with a hook
  rc(img, 17, 14, 1, 3, IR[4]); rc(img, 15, 16, 5, 1, IR[3]);
  for (let y = 17; y < 31; y++) { const t = (y - 17) / 13, hw = y < 19 ? 2 : 4.5 - (t > 0.9 ? 1 : 0); for (let x = Math.round(17.5 - hw); x < Math.round(17.5 + hw); x++) { const d = Math.hypot((x + 0.5 - 17.5) / 4.5, (y + 0.5 - 24) / 6.5); img.px(x, y, d < 0.35 ? E.ice[6] : d < 0.6 ? E.ice[5] : d < 0.85 ? E.ice[4] : E.ice[2]); } }   // cold moon-teal light, never amber
  vl(img, 13, 19, 10, IR[3]); vl(img, 22 - 1, 19, 10, IR[1]);
  for (const y of [18, 31]) hl(img, 14, y, 8, IR[4]);
  for (let j = 0; j < 14; j++) { const w = 3 - (j > 8 ? 1 : 0) - (j > 11 ? 1 : 0); hl(img, 8 - Math.round(j * 0.25), 50 - j, w, j % 3 ? WX[1] : WX[0]); }
  for (let j = 0; j < 5; j++) img.px(11 + (j >> 1) - 1, 44 - j, WX[1]);  // an antler tine wired to the stake below, a ward against what the light leads to
  hl(img, 4, 38, 7, IR[2]);
  for (const [x, y, w, h] of [[0, 56, 9, 6], [9, 58, 10, 4]]) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && (j === 0 || j === h - 1)) continue; img.px(x + i, y + j, ST[j === 0 ? 5 : i > w * 0.65 ? 4 : j > h - 2 ? 2 : 3]); } }
  hl(img, 0, 61, 22, EA[2]);
  // no `flames` point: the game draws a warm flame at one, and this light is cold (a teal glow needs its own light kind in the engine)
  return done(img); };

export const ITEMS_E = [
  D('campfire', 'Campfire: a stone ring, leaning logs and a bed of coals', 'floor', 42, 28, campfire),
  D('hung_lantern', 'Iron lantern hung on a chain from a bough stub', 'ceil', 28, 46, hungLantern),
  D('torch_stake', 'Pitch torch collared to a stake driven into a cairn', 'floor', 18, 76, torchStake),
  D('cabin_window_glow', 'Cabin window lit from inside, one shutter open', 'wall', 36, 42, windowGlow),
  D('shrine_candle', 'Tallow stub on an iron prick, on a stack of flat stones', 'floor', 26, 30, shrineCandle),
  D('wisp_stake', 'Marsh stake with a jar of cold moon-teal light hung from an iron arm (no flame point)', 'floor', 22, 62, wispStake),
];
