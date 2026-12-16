// Tanners' Steps scenery: WALL pieces 7 to 11 (roster in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
import { mk, item, lift, over, redye, blob, Shape, board, pole, bar, block, bolt, ring, link, chain, hook, nail, path, rope, twine, drip, run, crust, hide, hidePoly, hank, skein, shade, step,
  H, idx, cl, OL, WD, EA, BK, I, CP, CPP, GL, PL, GD, ST, LS, LM, FL, GR, LF, HL, DP, FC, GB, RB, RG, BN, DT, ZR, LE, CU, MO, CL } from './_scenery_kit2.mjs';

// ------------------------------------------------------------ sw_watch_board
// the Lantern Watch's call-board: a round-headed board painted oxblood in a tarred black frame, the Watch's device (a crook with its great
// lantern hung from the curl) painted on it in lime white, flaked; the watchman's rattle hangs by its thong from a nail (handle up, the cog,
// the frame and its clapper), and a cow horn on a cord from another, to call the Watch out
const watchBoard = () => mk(28, 44, (img) => {
  const x0 = 3, y0 = 4, w = 21, h = 28, cx = x0 + 10;
  const inB = (x, y, m = 0) => { if (x < x0 + m || x >= x0 + w - m || y >= y0 + h - m) return false; if (y >= y0 + 6) return true; const dx = (x + 0.5 - cx - 0.5) / (w / 2 - m), dy = (y + 0.5 - (y0 + 6)) / (6 - m * 0.8); return dx * dx + dy * dy <= 1; };
  for (let y = y0 - 1; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { if (!inB(x, y)) continue; const fr = !inB(x, y, 2); let c;
    if (fr) c = BK[(!inB(x, y - 1) || !inB(x + 1, y)) ? 3 : !inB(x - 1, y) || !inB(x, y + 1) ? 1 : 2];
    else { const g = H(x, y >> 2, 5); c = CP[(!inB(x, y - 1, 2) || !inB(x + 1, y, 2)) ? 2 : g > 0.82 ? 0 : 1]; }
    img.px(x, y, c); }
  // the device: the crook (staff and curl), the lantern hung from it: hood, pane, base; painted lime white, flaked where the rain hits
  const paint = (x, y, c = LM[2]) => { if (H(x >> 1, y >> 1, 9) > 0.86) return; img.px(x, y, c); };
  for (let y = 12; y < 29; y++) paint(cx - 4, y, LM[y < 20 ? 2 : 1]);
  for (const [x, y] of [[cx - 4, 11], [cx - 3, 10], [cx - 2, 9], [cx - 1, 9], [cx, 9], [cx + 1, 10], [cx + 2, 11], [cx + 2, 12], [cx + 1, 13]]) paint(x, y, LM[3]);
  paint(cx + 1, 14, LM[2]); paint(cx + 1, 15, LM[2]);
  for (let i = -2; i <= 2; i++) paint(cx + 1 + i, 16 + (Math.abs(i) > 1 ? 1 : 0), LM[3]); for (let i = -3; i <= 3; i++) paint(cx + 1 + i, 18, LM[2]);
  for (let y = 19; y < 24; y++) { paint(cx - 2, y, LM[2]); paint(cx + 4, y, LM[2]); if (y > 19 && y < 23) { paint(cx, y, GD[3]); paint(cx + 1, y, GD[4]); paint(cx + 2, y, GD[3]); } }
  for (let i = -3; i <= 3; i++) paint(cx + 1 + i, 24, LM[2]);
  // the nails, the rattle on the east one (thong, turned handle, cog box, frame of two slats and the clapper between), the horn on the west one
  nail(img, x0 + 15, y0 + 18); nail(img, x0 + 3, y0 + 19);
  twine(img, [[x0 + 16, y0 + 19], [x0 + 15, y0 + 21], [x0 + 16, y0 + 23]], LE, 2);
  const rx = x0 + 16; block(img, rx - 1, y0 + 23, 3, 5, WD, 3, { hi: 1 }); block(img, rx - 2, y0 + 28, 5, 4, WD, 2, { hi: 1 }); img.px(rx - 2, y0 + 29, WD[4]); img.px(rx + 2, y0 + 30, WD[4]); img.px(rx - 2, y0 + 31, WD[4]);
  for (let y = y0 + 32; y < y0 + 40; y++) { img.px(rx - 2, y, WD[2]); img.px(rx + 2, y, WD[4]); img.px(rx, y, y < y0 + 38 ? WD[3] : WD[2]); img.px(rx - 1, y, EA[0]); img.px(rx + 1, y, EA[0]); }
  for (let i = -2; i <= 2; i++) img.px(rx + i, y0 + 40, WD[i > 0 ? 3 : 1]);
  // the horn: a cow horn curving down and round, banded at the mouth, hung by its cord
  twine(img, [[x0 + 4, y0 + 20], [x0 + 2, y0 + 24], [x0 + 3, y0 + 28]], LE, 2); twine(img, [[x0 + 4, y0 + 20], [x0 + 8, y0 + 25], [x0 + 9, y0 + 31]], LE, 2);
  const P = path([[x0 + 2, y0 + 28], [x0 + 3, y0 + 33], [x0 + 6, y0 + 36], [x0 + 10, y0 + 35], [x0 + 11, y0 + 32]]);
  for (const [x, y, s, tx, ty] of P) { const L = P[P.length - 1][2], r = 0.6 + (s / L) * 2.1; let nx = -ty, ny = tx; if (nx * 0.6 - ny * 0.8 < 0) { nx = -nx; ny = -ny; }
    for (let k = -r; k <= r; k += 0.5) { const u = (k + r) / (2 * r); img.px(Math.round(x + nx * k), Math.round(y + ny * k), BN[s > L - 2.5 ? 1 : u > 0.65 ? 3 : u < 0.3 ? 1 : 2]); } }
  for (const [x, y] of [[x0 + 9, y0 + 33], [x0 + 10, y0 + 33], [x0 + 11, y0 + 34]]) img.px(x, y, I[3]);
  return []; });

// ------------------------------------------------------------ sw_tally_slate
// a cracked roof slate reused as the pit-tally: hung on a nail through its old peg hole, the head chipped round and one corner broken off;
// chalked with three pit marks across the top and five-bar tallies of hides under each, one row rubbed out with a thumb; a stub of chalk
// hangs on a string from a second hole
const tallySlate = () => mk(28, 46, (img) => {
  const x0 = 2, y0 = 4, w = 22, h = 30;
  const inS = (x, y) => { if (x < x0 || x >= x0 + w || y < y0 || y >= y0 + h) return false; if (y < y0 + 3) { const dx = Math.abs(x + 0.5 - (x0 + w / 2)); if (dx > w / 2 - (3 - (y - y0)) * 1.6) return false; }
    if (x - x0 + (y0 + h - 1 - y) < 5) return false; if (x > x0 + w - 4 && y < y0 + 6 && (x - (x0 + w - 4)) + (y0 + 6 - y) > 5) return false; return true; };
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { if (!inS(x, y)) continue; let t = 2; if (!inS(x, y - 1)) t = 4; else if (!inS(x + 1, y)) t = 3; else if (!inS(x - 1, y) || !inS(x, y + 1)) t = 1;
    else { const g = H(x >> 2, (y + (x >> 3)) >> 1, 7); if (g > 0.85) t = 3; else if (g < 0.1) t = 1; } img.px(x, y, ST[t]); }
  // the crack, running from the broken corner up and across
  for (const [x, y] of path([[x0 + 4, y0 + h - 2], [x0 + 8, y0 + 21], [x0 + 11, y0 + 17], [x0 + 15, y0 + 15]]).map((p) => [Math.round(p[0]), Math.round(p[1])])) { over(img, x, y, ST[0]); over(img, x + 1, y, ST[3]); }
  // the nail through the head's peg hole; the string hole
  img.px(x0 + 10, y0 + 2, ST[0]); img.px(x0 + 11, y0 + 2, ST[0]); nail(img, x0 + 10, y0 + 1); img.px(x0 + 18, y0 + 8, ST[0]);
  // chalk: three pit marks (a ring, a ring with a bar, a ring with two bars), then the tallies: four strokes and a slash, in rows
  const ch = (x, y, c = BN[2]) => over(img, x, y, c);
  [x0 + 4, x0 + 10, x0 + 16].forEach((px, k) => { for (const [dx, dy] of [[0, 0], [1, 0], [2, 1], [2, 2], [1, 3], [0, 3], [-1, 2], [-1, 1]]) ch(px + dx, y0 + 6 + dy, BN[3]);
    for (let b = 0; b < k; b++) for (let j = 0; j < 4; j++) ch(px + 3 + b * 2, y0 + 6 + j); });
  const tally = (x, y, n) => { for (let s = 0; s < Math.min(4, n); s++) for (let j = 0; j < 5; j++) ch(x + s * 1 + s, y + j); if (n >= 5) for (let j = 0; j < 5; j++) ch(x - 1 + Math.round(j * 1.6), y + 4 - j, BN[3]); };
  tally(x0 + 3, y0 + 12, 5); tally(x0 + 9, y0 + 12, 5); tally(x0 + 15, y0 + 12, 3);
  tally(x0 + 3, y0 + 19, 5); tally(x0 + 9, y0 + 19, 2);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) if (H(i >> 1, j, 3) > 0.35) ch(x0 + 6 + i, y0 + 25 + j, j === 0 || j === 3 ? ST[3] : BN[0]);   // a rubbed-out row
  // the chalk on its string
  twine(img, [[x0 + 18, y0 + 8], [x0 + 21, y0 + 16], [x0 + 22, y0 + 28], [x0 + 22, y0 + 36]], RG, 3);
  block(img, x0 + 21, y0 + 36, 3, 5, BN, 2, { hi: 1 }); img.px(x0 + 21, y0 + 40, BN[1]);
  return []; });

// ------------------------------------------------------------ sw_green_banner
// the Steps' guard banner: a forest-green wool banner sleeved over a turned crossbar, hung on two cords from a forged arm with a scrolled brace
// off a wall plate; its foot cut in three tongues; the district's device worked on it in undyed wool: the tanner's two-handled fleshing knife over
// a pegged-out hide; folds in three tones, the dark of the creases deepening under the sleeve
const greenBanner = () => mk(46, 58, (img) => {
  block(img, 1, 0, 4, 17, I, 1, { hi: 1 }); bolt(img, 2, 2, I, 2); bolt(img, 2, 13, I, 2);
  for (let x = 5; x < 42; x++) { img.px(x, 2, I[4]); img.px(x, 3, I[2]); } img.px(42, 2, I[5]); img.px(42, 3, I[3]); img.px(43, 2, I[4]); img.px(43, 3, I[3]); img.px(42, 1, I[4]);
  rope(img, [[5, 14], [9, 10], [14, 7], [20, 5], [25, 4]], { w: 2, R: I, b: 3, lay: 99 }); rope(img, [[9, 9], [9, 7], [11, 6], [12, 8], [10.5, 9]], { w: 1, R: I, b: 4, lay: 99 });
  // the cords and the crossbar
  twine(img, [[13, 4], [12, 7], [11, 10]], RG, 3); twine(img, [[37, 4], [38, 7], [39, 10]], RG, 3);
  pole(img, 9, 11, 41, 11, 2, WD, 3); for (const x of [8, 42]) { img.px(x, 10, WD[4]); img.px(x, 11, WD[3]); img.px(x, 12, WD[2]); }
  // the banner: sleeve at the top, the cloth falling in folds, the foot in three tongues
  const x0 = 12, x1 = 38, top = 10, foot = 50, tongue = (x) => { const u = (x - x0) / (x1 - x0), k = (u * 3) % 1; return foot + 5 - Math.abs(k - 0.5) * 12; };
  for (let x = x0; x <= x1; x++) for (let y = top; y < tongue(x); y++) { const f = Math.sin((x - x0) * 2 * Math.PI / 8.5 + 0.8 + (y - top) * 0.015), u = (x - x0) / (x1 - x0);
    let t = 3 + (f > 0.45 ? 1 : f < -0.55 ? -1 : 0); if (y < top + 3) t = y === top ? 4 : 3; if (y === top + 3) t = 1; if (x === x1) t += 1; if (x === x0) t -= 1; if (y >= tongue(x) - 1) t -= 1;
    if (y < top + 8 && f < -0.55) t -= 1; img.px(x, y, GR[cl(t, 1, 4)]); }
  // the device in undyed wool, taking the folds: the hide pegged out (a lozenge with four shanks) and the fleshing knife over it
  const dev = (x, y, lit) => { if (!img.a(x, y)) return; const e = img.get(x, y), t = e === GR[4] ? 3 : e === GR[2] || e === GR[1] ? 1 : 2; img.px(x, y, GB[cl(t + (lit ? 1 : 0), 1, 4)]); };
  const hx = 25, hy = 31; for (let j = -6; j <= 6; j++) { const hw = Math.round((6 - Math.abs(j)) * 0.8 + 1); dev(hx - hw, hy + j); dev(hx + hw, hy + j, true); if (Math.abs(j) === 6) for (let i = -hw; i <= hw; i++) dev(hx + i, hy + j); }
  for (const [dx, dy] of [[-5, -4], [-6, -5], [5, -4], [6, -5], [-5, 4], [-6, 5], [5, 4], [6, 5]]) dev(hx + dx, hy + dy, dx > 0);
  for (let i = -8; i <= 8; i++) { const y = 21 + Math.round((i * i) / 22); dev(hx + i, y, i > 0); dev(hx + i, y + 1, false); }
  for (const s of [-1, 1]) for (let j = 0; j < 4; j++) { dev(hx + s * (9 + (j > 1 ? 1 : 0)), 22 - j, s > 0); }
  // a pale binding stripe above the tongues
  for (let x = x0 + 1; x < x1; x++) dev(x, 44, x > x1 - 8);
  return []; });

// ------------------------------------------------------------ sw_waste_spout
// a salt-glazed stoneware waste pipe: out of a lime-pointed hole in the wall, down in two socketed lengths held by iron holdfasts, into a shoe
// that kicks the dye-waste clear of the wall; leaks at the sockets stain the glaze, lime has bearded the lip, a bead of madder hangs there,
// and below it the wall is stained where it splashes back
const wasteSpout = () => mk(26, 64, (img) => {
  const cx = 9, wd = 7;
  // the wall hole, pointed round with lime mortar
  for (let j = 0; j < 6; j++) for (let i = -6; i <= 6; i++) { if (Math.abs(i) + Math.abs(j - 2.5) * 1.2 > 7.5) continue; img.px(cx + i, j + 1, LM[(j === 0 || i === 6) ? 2 : j > 4 ? 0 : 1]); }
  // the pipe lengths, the sockets standing proud
  const pipe = (y0, y1) => { for (let y = y0; y < y1; y++) for (let i = 0; i < wd; i++) { const u = (i + 0.5) / wd; let t = 3 + (u < 0.15 ? -2 : u < 0.35 ? -1 : u > 0.7 && u < 0.86 ? 1 : u >= 0.86 ? 0 : 0); if (u > 0.55 && u < 0.72 && H(y >> 2, 1, 3) > 0.5) t += 1; img.px(cx - 3 + i, y, LS[cl(t, 0, 6)]); } };
  const sock = (y) => { for (let j = 0; j < 4; j++) for (let i = -1; i <= wd; i++) { const u = (i + 1.5) / (wd + 2); img.px(cx - 3 + i, y + j, LS[cl(3 + (u < 0.15 ? -2 : u < 0.35 ? -1 : u > 0.7 ? 1 : 0) + (j === 0 ? 1 : j === 3 ? -1 : 0), 0, 6)]); } };
  pipe(3, 46); sock(3); sock(24);
  // leaks under the socket: the glaze darkened in a run
  shade(img, cx - 1, 28, 3, 9, 1); shade(img, cx, 37, 2, 4, 1); crust(img, cx - 3, 27, 7, 2, 2, 0.5, LM);
  // holdfasts: an iron band round the pipe, its ears nailed to the wall
  for (const y of [14, 35]) { for (let i = -2; i <= wd + 1; i++) { img.px(cx - 3 + i, y, I[i > wd - 2 ? 4 : 3]); img.px(cx - 3 + i, y + 1, I[1]); } bolt(img, cx - 6, y, I, 2); bolt(img, cx + 5, y, I, 2); }
  // the shoe: the last length bends out and down to the east, its lip cut square
  pole(img, cx + 0.5, 45, cx + 7.5, 51, wd, LS, 3);
  for (let k = 0; k < 6; k++) { const X = cx + 9 + Math.round(k * 0.55) - 2, Y = 49 + k - 3; img.px(X, Y, LS[1]); img.px(X + 1, Y, LS[0]); }
  crust(img, cx + 3, 50, 9, 4, 7, 0.55, LM); crust(img, cx + 9, 48, 4, 4, 3, 0.6, LM);
  // a bead of madder at the lip; the wall stained below where it splashes back
  img.px(cx + 9, 55, CP[1]); img.px(cx + 10, 55, CP[2]); img.px(cx + 9, 56, CP[0]); img.px(cx + 10, 56, CP[1]);
  for (let j = 0; j < 6; j++) { const w = 2 + (j > 2 ? 1 : 0); for (let i = 0; i < w; i++) if (H(i, j, 4) > 0.25) img.px(cx + 8 + i - (j >> 2), 58 + j, j < 3 ? CP[0] : CPP[1]); }
  return []; });

// ------------------------------------------------------------ sw_pit_tools
// the handlers' tools racked on two forked wall hooks: the pit-hook (a long ash pole with a forged spike and back-hook in a ferrule) on the
// upper crooks, the plunger (a pierced oak head on its pole, for stirring the liquor) on the lower; between them the wooden hide tongs hang
// from a nail by their strap, jaws down
const pitTools = () => mk(72, 36, (img) => {
  // the tongs first (behind the poles): two oak arms pivoted on an iron pin, a leather strap at the head
  twine(img, [[35, 3], [34, 6], [35, 9]], LE, 2); nail(img, 34, 2);
  for (let y = 9; y < 34; y++) { const s = y < 14 ? 0 : Math.round((y - 14) / 9); img.px(33 - s, y, WD[y < 13 ? 3 : 2]); img.px(34 - s, y, WD[3]); img.px(36 + s, y, WD[3]); img.px(37 + s, y, WD[4]); }
  for (const x of [32, 38]) { img.px(x + (x < 35 ? -1 : 1), 33, WD[1]); img.px(x + (x < 35 ? -1 : 1), 34, WD[1]); }
  bolt(img, 34, 12, I, 3); img.px(35, 12, I[3]); img.px(36, 12, I[4]);
  // the hooks: a spiked plate, an upper and a lower crook
  for (const hx of [16, 56]) { block(img, hx - 1, 2, 4, 15, I, 1, { hi: 1 }); bolt(img, hx, 4, I, 2); bolt(img, hx, 13, I, 2);
    for (const y of [6, 18]) { for (let i = 0; i < 4; i++) { img.px(hx + 3 + i, y + 1, I[3]); img.px(hx + 3 + i, y + 2, I[1]); } img.px(hx + 6, y, I[4]); img.px(hx + 6, y - 1, I[3]); } }
  // the pit-hook: ash pole across the upper crooks, iron ferrule, a spike forward and a back-hook curling up
  pole(img, 10, 5, 70, 5, 3, WD, 3, { grain: true, seed: 3 }); img.px(70, 4, WD[3]); img.px(70, 5, WD[2]); img.px(70, 6, WD[1]);
  block(img, 6, 4, 5, 3, I, 2, { hi: 1 }); for (let x = 1; x < 6; x++) { img.px(x, 5, I[x < 3 ? 3 : 4]); } img.px(1, 6, I[1]); img.px(0, 5, I[3]);
  for (const [x, y, c] of [[6, 7, 2], [5, 8, 3], [5, 9, 3], [6, 10, 3], [7, 10, 4], [8, 9, 4], [8, 8, 5]]) img.px(x, y, I[c]);
  // the plunger: a shorter pole across the lower crooks, a pierced oak head hanging off its west end
  pole(img, 12, 17, 66, 17, 3, WD, 2, { grain: true, seed: 8 }); img.px(66, 16, WD[2]); img.px(66, 17, WD[1]);
  block(img, 2, 13, 11, 10, WD, 2, { hi: 2 }); for (let j = 0; j < 10; j++) img.px(7, 13 + j, WD[j === 0 ? 4 : 1]);
  for (const [x, y] of [[4, 16], [9, 16], [4, 20], [9, 20]]) { img.px(x, y, EA[0]); img.px(x + 1, y, EA[0]); img.px(x, y + 1, EA[0]); img.px(x + 1, y + 1, EA[1]); }
  bar(img, 11, 15, 3, 5, 2); crust(img, 2, 19, 11, 4, 5, 0.5, LM); shade(img, 2, 21, 11, 2, 1);
  return []; });

export const ITEMS = [
  lift(item('sw_watch_board', 'The Lantern Watch\'s call-board: a round-headed oxblood board in a tarred black frame, the Watch\'s crook-and-lantern device painted on it in flaking lime white; the watchman\'s rattle hung by its thong from a nail, a cow horn on a cord from another', 'wall', watchBoard), 48),
  lift(item('sw_tally_slate', 'A cracked roof slate reused as the pit-tally, hung on a nail through its peg hole, head chipped round, a corner broken off: three pit marks and five-bar tallies of hides in chalk, a row rubbed out, a stub of chalk on a string', 'wall', tallySlate), 50),
  lift(item('sw_green_banner', 'The Steps\' guard banner: forest-green wool sleeved over a turned crossbar, hung on two cords from a forged arm with a scrolled brace, its foot in three tongues; the tanner\'s two-handled fleshing knife over a pegged-out hide in undyed wool', 'wall', greenBanner), 72),
  lift(item('sw_waste_spout', 'A salt-glazed stoneware waste pipe out of a lime-pointed wall hole, two socketed lengths in iron holdfasts, a shoe kicking the waste clear; leak stains at the socket, lime bearding the lip, a bead of madder, the wall stained below', 'wall', wasteSpout), 8),
  lift(item('sw_pit_tools', 'The handlers\' tools racked on two forked wall hooks: the pit-hook (an ash pole with a forged spike and back-hook) and the plunger (a pierced oak head on a pole, limed), with the wooden hide tongs hung jaws-down from a nail between', 'wall', pitTools), 50),
];
